/* ───────────────────────────────────────────────────────────────────────────
   post.js: the lens and the lab.
   scene (HDR, MSAA) → light shafts → depth of field → sprites → bloom → grade
   ─────────────────────────────────────────────────────────────────────────── */

class Post {
  constructor(renderer) {
    this.r = renderer; this.scene = new THREE.Scene(); this.cam = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);
    this.quad = new THREE.Mesh(new THREE.PlaneGeometry(2, 2)); this.quad.frustumCulled = false; this.scene.add(this.quad);
    const vs = `varying vec2 vUv; void main(){ vUv=uv; gl_Position=vec4(position.xy,0.,1.); }`;
    const pass = (fs, uniforms = {}, common = false) => new THREE.ShaderMaterial({ depthTest: false, depthWrite: false, uniforms: common ? { ...U, ...uniforms } : uniforms, vertexShader: vs, fragmentShader: (common ? GLSL_COMMON.replace('uniform vec3 uStagP', 'uniform vec3 uCamP, uStagP').replaceAll('cameraPosition', 'uCamP') : '') + 'varying vec2 vUv;\n' + fs });
    const t = () => ({ value: null }), v2 = () => ({ value: new THREE.Vector2() });
    const DEPTH = `uniform sampler2D tDepth; uniform vec2 uNF; float lin(vec2 u){ float z=texture2D(tDepth,u).x*2.-1.; return 2.*uNF.x*uNF.y/(uNF.y+uNF.x-z*(uNF.y-uNF.x)); }\n`;
    this.nf = { value: new THREE.Vector2(0.1, 600) }; this.depth = t(); this.lens = { value: new THREE.Vector4(10, 0.01, 0, 0) };

    // light shafts: march through the mist, asking the polar rows who stands in the way
    this.shaftU = { tDepth: this.depth, uNF: this.nf, uInv: { value: new THREE.Matrix4() }, uCamP: { value: new THREE.Vector3() }, uCamD: { value: new THREE.Vector3() }, uShaft: { value: new THREE.Vector4(1, 1, 0, 0) } };
    this.shafts = pass(DEPTH + /* glsl */`uniform mat4 uInv; uniform vec3 uCamD; uniform vec4 uShaft;
      float density(vec3 P){ float y=max(P.y,-.5), n=texture2D(uNoise,P.xz*.028+vec2(uTime*.006+P.y*.03,P.y*.05)).r*1.5+texture2D(uNoise,P.xz*.11-vec2(uTime*.012,P.y*.12)).r*.8-.72;
        return uFog.x*exp(-y*uFog.y)*(.25+1.7*sat(n))+uFog.z*exp(-y*1.25)*sat(n*1.5-.25); }
      void main(){
        vec4 f=uInv*vec4(vUv*2.-1.,1.,1.); vec3 rd=normalize(f.xyz/f.w-uCamP); float tm=min(lin(vUv)/max(dot(rd,uCamD),.05),95.);
        float j=fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715)))); vec3 s=vec3(0.);
        // antlers: equiangular samples, dense where the ray passes close to the light
        if(uStagC.x>.001){
          vec3 q=uStagP-uCamP; float b=dot(q,rd), h=sqrt(max(dot(q,q)-b*b,.02)), a0=atan(-b/h), a1=atan((tm-b)/h);
          for(int i=0;i<16;i++){ float t=h*tan(mix(a0,a1,(float(i)+j)/16.)); vec3 P=uCamP+rd*(t+b); float d2=h*h+t*t; if(d2>2600.) continue;
            float w=(a1-a0)/16.*d2/h; s+=uStagC*vec3(1.05,.86,.66)*stagTint(d2*1.5)*stagFall(d2)*polarShadow1(P,uStagP,.25)*density(P)*w*exp(-uFog.x*(t+b)*.6)*uShaft.x*.40; }
        }
        // moon: even steps
        if(uMoonC.x+uMoonC.z>.001){ float T=1., tM=min(tm,85.);
          for(int i=0;i<18;i++){ float u=(float(i)+j)/18., t=tM*u*(.4+.6*u), dt=tM*(.4+1.2*u)/18.; vec3 P=uCamP+rd*t, L=normalize(uMoonP-P); float den=density(P);
            s+=uMoonC*vec3(.60,.88,1.16)*moonFall(P)*polarShadow1(P,uMoonP,.75)*(.10+.95*pow(sat(dot(rd,L)),7.))*uShaft.y*den*dt*T; T*=exp(-den*dt*.8); }
        }
        gl_FragColor=vec4(s,1.);
      }`, this.shaftU, true);
    this.blurU = { tMap: t(), tDepth: this.depth, uNF: this.nf, uDir: v2() };
    this.blur = pass(DEPTH + `uniform sampler2D tMap; uniform vec2 uDir; void main(){ float z=lin(vUv), w=0.; vec3 c=vec3(0.); for(int i=-3;i<=3;i++){ vec2 u=vUv+uDir*float(i)*1.25; float k=exp(-float(i*i)*.16)*exp(-abs(lin(u)-z)/(z*.06+.05)); c+=texture2D(tMap,u).rgb*k; w+=k; } gl_FragColor=vec4(c/w,1.); }`, this.blurU);
    this.mergeU = { tMap: t(), tAdd: t() };
    this.merge = pass(`uniform sampler2D tMap,tAdd; void main(){ gl_FragColor=vec4(min(texture2D(tMap,vUv).rgb+texture2D(tAdd,vUv).rgb,vec3(60.)),1.); }`, this.mergeU);

    // depth of field: golden-angle gather, near blur spills over what is behind it
    this.dofU = { tMap: t(), tDepth: this.depth, uNF: this.nf, uLens: this.lens, uTexel: v2(), uH: { value: 1 } };
    this.dof = pass(DEPTH + /* glsl */`uniform sampler2D tMap; uniform vec4 uLens; uniform vec2 uTexel; uniform float uH;
      float coc(float z){ return min(uLens.y*abs(z-uLens.x)/z*uH,uH*.030); }
      void main(){ float z=lin(vUv), c0=coc(z), tot=1., r=1.4, cov=c0; vec3 c=texture2D(tMap,vUv).rgb; float R=uH*.030;
        for(int i=0;i<46;i++){ if(r>=R) break; float a=float(i)*2.39996323+fract(52.98*fract(dot(gl_FragCoord.xy,vec2(.0671,.00584))))*6.28; vec2 u=vUv+vec2(cos(a),sin(a))*uTexel*r;
          float zs=lin(u), cs=coc(zs); if(zs>z) cs=min(cs,c0*2.); float m=smoothstep(r-1.,r+1.,cs); vec3 s=min(texture2D(tMap,u).rgb,vec3(14.)); c+=mix(c/tot,s,m); cov+=mix(cov/tot,cs,m); tot+=1.; r+=2.1/r*max(R*R/95.,1.); }
        gl_FragColor=vec4(c/tot,cov/tot); }`, this.dofU);

    this.focusU = { tMap: t(), tDof: t(), tDepth: this.depth, uNF: this.nf, uLens: this.lens, uH: { value: 1 } };
    this.focus = pass(DEPTH + `uniform sampler2D tMap,tDof; uniform vec4 uLens; uniform float uH; void main(){ vec3 a=texture2D(tMap,vUv).rgb; vec4 b=texture2D(tDof,vUv); float z=lin(vUv), c=max(min(uLens.y*abs(z-uLens.x)/z*uH,uH*.03),b.a*.9); gl_FragColor=vec4(mix(a,b.rgb,smoothstep(.55,2.,c)),1.); }`, this.focusU);

    this.downU = { tMap: t(), uTexel: v2(), uFirst: { value: 0 } };
    this.down = pass(/* glsl */`uniform sampler2D tMap; uniform vec2 uTexel; uniform float uFirst; vec3 s(float x,float y){ vec3 c=texture2D(tMap,vUv+uTexel*vec2(x,y)).rgb; if(uFirst>.5){ float l=max(c.r,max(c.g,c.b)); c=min(c,vec3(24.)); c*=smoothstep(.45,1.5,l)*.92+.08; c/=1.+l*.12; } return c; }
      void main(){ vec3 c=s(0.,0.)*.125+(s(-1.,-1.)+s(1.,-1.)+s(-1.,1.)+s(1.,1.))*.125+(s(-2.,0.)+s(2.,0.)+s(0.,-2.)+s(0.,2.))*.0625+(s(-2.,-2.)+s(2.,-2.)+s(-2.,2.)+s(2.,2.))*.03125; gl_FragColor=vec4(c,1.); }`, this.downU);
    this.upU = { tMap: t(), tAdd: t(), uTexel: v2(), uMix: { value: 1 } };
    this.up = pass(`uniform sampler2D tMap,tAdd; uniform vec2 uTexel; uniform float uMix; void main(){ vec3 c=vec3(0.); for(int x=-1;x<=1;x++)for(int y=-1;y<=1;y++) c+=texture2D(tMap,vUv+uTexel*vec2(x,y)).rgb*(x==0?2.:1.)*(y==0?2.:1.); gl_FragColor=vec4(texture2D(tAdd,vUv).rgb+c/16.*uMix,1.); }`, this.upU);

    this.gradeU = {
      tMap: t(), tBloom: t(), uExp: { value: 1 }, uBloom: { value: 0.6 }, uFade: { value: 1 }, uTime: U.uTime, uAspect: { value: 2.39 }, uTintLo: { value: new THREE.Vector3(0.90, 1.0, 1.10) }, uTintHi: { value: new THREE.Vector3(1.04, 1.0, 0.94) }, uSat: { value: 1.05 },
    };
    this.grade = pass(/* glsl */`uniform sampler2D tMap,tBloom; uniform float uExp,uBloom,uFade,uTime,uAspect,uSat; uniform vec3 uTintLo,uTintHi;
      vec3 film(vec3 x){ // ACES fit (Hill)
        x=mat3(.59719,.07600,.02840,.35458,.90834,.13383,.04823,.01566,.83777)*x; x=(x*(x+.0245786)-.000090537)/(x*(.983729*x+.4329510)+.238081);
        return clamp(mat3(1.60475,-.10208,-.00327,-.53108,1.10813,-.07276,-.07367,-.00605,1.07602)*x,0.,1.); }
      float h(vec2 p){ p=fract(p*vec2(123.34,456.21)); p+=dot(p,p+45.32); return fract(p.x*p.y); }
      void main(){
        vec2 q=vUv-.5, ca=q*dot(q,q)*.0075; vec3 c=vec3(texture2D(tMap,vUv-ca).r,texture2D(tMap,vUv).g,texture2D(tMap,vUv+ca).b);
        vec3 bl=texture2D(tBloom,vUv).rgb; c+=bl*uBloom*vec3(1.06,.98,.96);
        c*=uExp; float v=length(q*vec2(uAspect*.52,1.)); c*=mix(1.,.30,smoothstep(.38,1.15,v));
        float l=dot(c,vec3(.2126,.7152,.0722)); c=max(mix(vec3(l),c,uSat),0.); c*=mix(uTintLo,uTintHi,smoothstep(.02,.9,l));
        c=film(c*1.25); c=pow(c,vec3(1./2.2)); c=mix(vec3(.010,.016,.021),vec3(1.),c);
        float g=h(vUv*vec2(1920.,803.)+fract(uTime*7.3)*91.)+h(vUv*vec2(1920.,803.)+fract(uTime*5.1)*37.)-1.; c+=g*.022*(1.-l*.4);
        gl_FragColor=vec4(c*uFade,1.); }`, this.gradeU);
  }
  size(w, h, samples) {
    if (this.w === w && this.h === h && this.samples === samples) return;
    Object.assign(this, { w, h, samples }); this.dispose();
    const rt = (a, b, o = {}) => new THREE.WebGLRenderTarget(Math.max(1, a | 0), Math.max(1, b | 0), { type: THREE.HalfFloatType, depthBuffer: false, minFilter: THREE.LinearFilter, magFilter: THREE.LinearFilter, ...o });
    const hw = Math.ceil(w / 2), hh = Math.ceil(h / 2);
    this.main = rt(w, h, { depthBuffer: true, samples, depthTexture: new THREE.DepthTexture(w, h, THREE.UnsignedIntType) });
    this.full = rt(w, h); this.pic = rt(w, h); this.halfA = rt(hw, hh); this.halfB = rt(hw, hh); this.dofT = rt(hw, hh);
    this.chain = []; for (let i = 0, a = hw, b = hh; i < 7 && b > 4; i++, a /= 2, b /= 2) this.chain.push([rt(a, b), rt(a, b)]);
    this.all = [this.main, this.full, this.pic, this.halfA, this.halfB, this.dofT, ...this.chain.flat()];
    this.depth.value = SCENE_DEPTH.tDepth.value = this.main.depthTexture; U.uPxH.value = h;
  }
  dispose() { (this.all || []).forEach(t => { t.depthTexture?.dispose(); t.dispose(); }); this.all = []; }
  run(mat, target) { this.quad.material = mat; this.r.setRenderTarget(target); this.r.render(this.scene, this.cam); }
  render(scene, sprites, camera, look) {
    const { r, w, h } = this; this.nf.value.set(camera.near, camera.far); this.lens.value.set(U.uFocus.value.x, U.uFocus.value.y, 0, 0);
    r.setRenderTarget(this.main); r.clear(); r.render(scene, camera);
    const s = this.shaftU; s.uInv.value.copy(camera.projectionMatrixInverse).premultiply(camera.matrixWorld); s.uCamP.value.setFromMatrixPosition(camera.matrixWorld); camera.getWorldDirection(s.uCamD.value);
    this.run(this.shafts, this.halfA);
    this.blurU.tMap.value = this.halfA.texture; this.blurU.uDir.value.set(2 / w, 0); this.run(this.blur, this.halfB);
    this.blurU.tMap.value = this.halfB.texture; this.blurU.uDir.value.set(0, 2 / h); this.run(this.blur, this.halfA);
    this.mergeU.tMap.value = this.main.texture; this.mergeU.tAdd.value = this.halfA.texture; this.run(this.merge, this.full);
    this.dofU.tMap.value = this.full.texture; this.dofU.uTexel.value.set(1 / w, 1 / h); this.dofU.uH.value = h; this.run(this.dof, this.dofT);
    const o = this.focusU; o.tMap.value = this.full.texture; o.tDof.value = this.dofT.texture; o.uH.value = h; this.run(this.focus, this.pic);
    r.render(sprites, camera);
    let src = this.pic, sw = w, sh = h;
    this.chain.forEach(([d], i) => { this.downU.tMap.value = src.texture; this.downU.uTexel.value.set(1 / sw, 1 / sh); this.downU.uFirst.value = i ? 0 : 1; this.run(this.down, d); src = d; sw = d.width; sh = d.height; });
    let last = this.chain[this.chain.length - 1][0];
    for (let i = this.chain.length - 2; i >= 1; i--) { const [d, u] = this.chain[i]; this.upU.tMap.value = last.texture; this.upU.tAdd.value = d.texture; this.upU.uTexel.value.set(1 / last.width, 1 / last.height); this.upU.uMix.value = 0.95; this.run(this.up, u); last = u; }
    const g = this.gradeU; g.tMap.value = this.pic.texture; g.tBloom.value = last.texture; g.uAspect.value = w / h;
    g.uExp.value = look.exposure; g.uBloom.value = look.bloom / this.chain.length; g.uFade.value = look.fade; g.uSat.value = look.sat; g.uTintLo.value.fromArray(look.lo); g.uTintHi.value.fromArray(look.hi);
    this.run(this.grade, null);
  }
}

/* A flat mirror for the lake (after three.js' Reflector, trimmed to y = 0). */
class Mirror {
  constructor() { this.rt = null; this.cam = new THREE.PerspectiveCamera(); this.cam.layers.set(1); this.m = new THREE.Matrix4(); }
  size(w, h) { if (this.rt && this.rt.width === w && this.rt.height === h) return; this.rt?.dispose(); this.rt = new THREE.WebGLRenderTarget(w, h, { type: THREE.HalfFloatType, minFilter: THREE.LinearFilter, magFilter: THREE.LinearFilter }); }
  render(r, scene, sprites, camera) {
    const c = this.cam, p = new THREE.Vector3().setFromMatrixPosition(camera.matrixWorld), d = camera.getWorldDirection(new THREE.Vector3()), up = new THREE.Vector3(0, 1, 0).applyQuaternion(camera.quaternion);
    c.position.set(p.x, -p.y, p.z); c.up.set(up.x, -up.y, up.z); c.lookAt(p.x + d.x, -p.y - d.y, p.z + d.z);
    c.projectionMatrix.copy(camera.projectionMatrix); c.projectionMatrixInverse.copy(camera.projectionMatrixInverse); c.near = camera.near; c.far = camera.far; c.updateMatrixWorld(true);
    this.m.set(0.5, 0, 0, 0.5, 0, 0.5, 0, 0.5, 0, 0, 0.5, 0.5, 0, 0, 0, 1).multiply(c.projectionMatrix).multiply(c.matrixWorldInverse);
    U.uClip.value = 1; r.setRenderTarget(this.rt); r.clear(); r.render(scene, c); r.render(sprites, c); U.uClip.value = 0;
  }
}
