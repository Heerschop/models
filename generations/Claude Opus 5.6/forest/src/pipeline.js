// pipeline.js: from scene to picture. HDR render, ray-marched mist, lens blur, god-rays, bloom, grade.
(function (M) {
  'use strict';
  const { U, V3 } = M;
  const HF = THREE.HalfFloatType;
  const rt = (w, h, o = {}) => new THREE.WebGLRenderTarget(Math.max(1, w | 0), Math.max(1, h | 0), { type: HF, minFilter: THREE.LinearFilter, magFilter: THREE.LinearFilter, depthBuffer: false, ...o });
  const VS = `varying vec2 vUv; void main(){ vUv=uv; gl_Position=vec4(position.xy,0.,1.); }`;
  const cam0 = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1), quad = new THREE.Mesh(new THREE.PlaneGeometry(2, 2)), qs = new THREE.Scene(); quad.frustumCulled = false; qs.add(quad);
  const pass = (fs, uniforms) => new THREE.ShaderMaterial({ vertexShader: VS, fragmentShader: 'precision highp float; varying vec2 vUv;\n' + fs, uniforms, depthTest: false, depthWrite: false, toneMapped: false });

  M.look = { // everything a shot can ask of the lens, the air and the lab
    fog: { value: new THREE.Vector4(0.03, 0.3, 0, 1) },       // density, height falloff, base height, noisiness
    fogTint: { value: V3(1, 0.97, 0.94) }, fogAmb: { value: V3(0.004, 0.009, 0.012) }, volMax: { value: 60 }, shaft: { value: 1 }, moonAir: { value: 1.35 },
    focus: { value: 6 }, aperture: { value: 0.5 }, exposure: { value: 1 }, bloom: { value: 0.12 }, rays: { value: 0 }, bars: { value: 0 }, fade: { value: 0 }, white: { value: 0 }, sat: { value: 1 }, warm: { value: 0 }, vig: { value: 1 },
  };

  M.Pipeline = class {
    constructor(renderer) {
      this.r = renderer; const L = M.look, dep = `uniform sampler2D tDepth; uniform mat4 uInvP; uniform vec2 uRes; float viewZ(vec2 uv){ float d=texture2D(tDepth,uv).r; vec4 p=uInvP*vec4(uv*2.-1.,d*2.-1.,1.); return p.z/p.w; }\n`;
      this.shared = { tDepth: { value: null }, uInvP: { value: new THREE.Matrix4() }, uCamW: { value: new THREE.Matrix4() }, uRes: { value: new THREE.Vector2() }, uFrame: { value: 0 } }; const S = this.shared;

      this.vol = new THREE.ShaderMaterial({
        vertexShader: VS, depthTest: false, depthWrite: false, uniforms: { ...U, ...S, ...L },
        fragmentShader: M.GLSL + dep + /* glsl */ `
        varying vec2 vUv; uniform mat4 uCamW; uniform vec4 fog; uniform vec3 fogTint,fogAmb; uniform float volMax,shaft,moonAir;
        float den(vec3 p){ float n=textureLod(uNoise,p*.045+vec3(uClock*.010,-uClock*.004,uClock*.006),0.).r*.65+textureLod(uNoise,p*.15+vec3(-uClock*.016,0.,uClock*.012),0.).g*.35; return fog.x*exp(-max(0.,p.y-fog.z)*fog.y)*mix(1.,smoothstep(.28,.74,n)*2.,fog.w); }
        float hg(float c,float g){ return (1.-g*g)/pow(1.+g*g-2.*g*c,1.5); }
        void main(){
          vec4 q=uInvP*vec4(vUv*2.-1.,1.,1.); vec3 rd=normalize((uCamW*vec4(q.xyz/q.w,0.)).xyz), ro=cameraPosition; float z=-viewZ(vUv); vec3 vd=q.xyz/q.w; float dist=z*length(vd)/-vd.z, tm=min(dist,volMax);
          float jit=fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))));
          vec3 sum=vec3(0.); float md=dot(rd,uMoonD), phM=.3+.7*hg(md,.62)*.45;
          // the antlers' light: samples bunched around its nearest point, so shafts stay clean
          float dl=dot(uAntP-ro,rd), D=max(.12,length(ro+dl*rd-uAntP)), a0=atan(-dl,D), a1=atan(tm-dl,D); const int N=26;
          for(int i=0;i<N;i++){ float u=(float(i)+jit)/float(N), t=dl+D*tan(mix(a0,a1,u)); vec3 p=ro+rd*t; float w=(D*D+(t-dl)*(t-dl))/D*(a1-a0)/float(N); vec3 L=uAntP-p; float r2=dot(L,L); float ph=.55+.45*hg(dot(rd,L)*-inversesqrt(r2)*-1.,.45); sum+=antlerLight(r2)*(den(p)*w*ph*exp(-t*fog.x*.55)*antlerShadow(p))*shaft; }
          // moonlight, ambient glow and the passing wave
          float tr=1.; const int K=22; float pt=0.; for(int i=0;i<K;i++){ float u=(float(i)+jit)/float(K), t=tm*u*u*(.35+.65*u); float dt=max(0.,t-pt); pt=t; vec3 p=ro+rd*t; float d=den(p); float od=d*dt; sum+=tr*od*(fogAmb+(uMoonC.x+uMoonC.y>.001?uMoonC*moonGobo(p)*phM*moonAir:vec3(0.))+uWaveC*waveAt(p)*1.1); tr*=exp(-od); }
          gl_FragColor=vec4(sum*fogTint,tr);
        }`,
      });

      this.comp = pass(dep + /* glsl */ `uniform sampler2D tScene,tVol,tRays; uniform vec2 uHalf; uniform float rays;
        void main(){ vec3 c=min(texture2D(tScene,vUv).rgb,vec3(60.)); float z=viewZ(vUv); vec4 v=vec4(0.); float w=0.; for(int x=-1;x<=2;x++) for(int y=-1;y<=2;y++){ vec2 o=vUv+(vec2(x,y)-.5)*uHalf; float k=exp(-abs(viewZ(o)-z)/(.06*abs(z)+.05))+1e-4; v+=texture2D(tVol,o)*k; w+=k; } v/=w; c=c*v.a+v.rgb; if(rays>.001) c+=texture2D(tRays,vUv).rgb*rays; gl_FragColor=vec4(max(c,0.),1.); }`,
        { ...S, tScene: { value: null }, tVol: { value: null }, tRays: { value: null }, uHalf: { value: new THREE.Vector2() }, rays: L.rays });

      this.rayP = pass(/* glsl */ `uniform sampler2D tScene,tDepth; uniform vec2 uSun; float h(vec2 p){ return fract(52.9829189*fract(dot(p,vec2(.06711056,.00583715)))); }
        void main(){ vec2 d=(uSun-vUv)*.62/36.; vec2 p=vUv+d*h(gl_FragCoord.xy); vec3 s=vec3(0.); float w=1.,tw=0.; for(int i=0;i<36;i++){ float sky=step(.99999,texture2D(tDepth,p).r); vec3 c=texture2D(tScene,p).rgb; s+=min(c,vec3(3.))*sky*smoothstep(.15,.9,c.r)*w; tw+=w; w*=.965; p+=d; } gl_FragColor=vec4(s/tw,1.); }`,
        { tScene: { value: null }, tDepth: S.tDepth, uSun: { value: new THREE.Vector2(0.5, 0.5) } });

      const coc = `uniform float focus,aperture,uPxH; float CoC(float z){ return clamp(abs(1./focus-1./max(z,.05))*aperture*uPxH*.05,0.,uPxH*.018); }\n`;
      this.dof = pass(dep + coc + /* glsl */ `uniform sampler2D tC; void main(){ vec2 px=1./uRes; float cz=-viewZ(vUv), cs=CoC(cz); vec3 col=min(texture2D(tC,vUv).rgb,vec3(30.)); float tot=1., acc=cs; float R=uPxH*.018, r=.9, a=6.2831*fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715)))); 
        for(int i=0;i<64;i++){ if(r>R) break; vec2 o=vUv+vec2(cos(a),sin(a))*px*r; float sz=-viewZ(o), ss=CoC(sz); if(sz>cz) ss=min(ss,cs*2.); float m=smoothstep(r-1.,r+1.,ss); vec3 s=min(texture2D(tC,o).rgb,vec3(30.)); s*=1.+smoothstep(.6,4.,dot(s,vec3(.33)))*.4; col+=mix(col/tot,s,m); acc+=mix(acc/tot,ss,m); tot+=1.; a+=2.39996323; r+=R*R/(2.*62.)/r; } gl_FragColor=vec4(col/tot,acc/tot); }`,
        { ...S, tC: { value: null }, focus: L.focus, aperture: L.aperture, uPxH: { value: 1 } });
      this.dofMix = pass(dep + coc + `uniform sampler2D tC,tD; uniform vec2 uFull; void main(){ vec3 c=texture2D(tC,vUv).rgb; vec2 h=2./uFull; vec4 d=texture2D(tD,vUv)*.28; for(int i=0;i<6;i++){ float a=float(i)*1.0472; d+=texture2D(tD,vUv+vec2(cos(a),sin(a))*h*1.25)*.12; } float s=CoC(-viewZ(vUv)); gl_FragColor=vec4(mix(c,d.rgb,smoothstep(.7,2.2,max(s,d.a*.9))),1.); }`, { ...S, tC: { value: null }, tD: { value: null }, uFull: { value: new THREE.Vector2(1, 1) }, focus: L.focus, aperture: L.aperture, uPxH: this.dof.uniforms.uPxH });

      this.down = pass(`uniform sampler2D tC; uniform vec2 px; uniform float first; vec3 s(float x,float y){ vec3 c=min(texture2D(tC,vUv+vec2(x,y)*px).rgb,vec3(40.)); return first>.5?c/(1.+max(c.r,max(c.g,c.b))*.10):c; }
        void main(){ vec3 a=s(-2.,2.),b=s(0.,2.),c=s(2.,2.),d=s(-2.,0.),e=s(0.,0.),f=s(2.,0.),g=s(-2.,-2.),h=s(0.,-2.),i=s(2.,-2.),j=s(-1.,1.),k=s(1.,1.),l=s(-1.,-1.),m=s(1.,-1.); gl_FragColor=vec4(e*.125+(a+c+g+i)*.03125+(b+d+f+h)*.0625+(j+k+l+m)*.125,1.); }`, { tC: { value: null }, px: { value: new THREE.Vector2() }, first: { value: 0 } });
      this.up = pass(`uniform sampler2D tC,tB; uniform vec2 px; uniform float w; vec3 s(float x,float y){ return texture2D(tC,vUv+vec2(x,y)*px).rgb; } void main(){ vec3 c=s(0.,0.)*4.+(s(-1.,0.)+s(1.,0.)+s(0.,1.)+s(0.,-1.))*2.+s(-1.,1.)+s(1.,1.)+s(-1.,-1.)+s(1.,-1.); gl_FragColor=vec4(texture2D(tB,vUv).rgb+c/16.*w,1.); }`, { tC: { value: null }, tB: { value: null }, px: { value: new THREE.Vector2() }, w: { value: 1 } });

      this.final = pass(/* glsl */ `uniform sampler2D tC,tB; uniform float exposure,bloom,bars,fade,white,sat,warm,vig,uFrame; uniform vec2 uOut;
        vec3 aces(vec3 v){ v=mat3(.59719,.07600,.02840,.35458,.90834,.13383,.04823,.01566,.83777)*v; vec3 a=v*(v+.0245786)-.000090537,b=v*(.983729*v+.4329510)+.238081; return clamp(mat3(1.60475,-.10208,-.00327,-.53108,1.10813,-.07276,-.07367,-.00605,1.07602)*(a/b),0.,1.); }
        float h(vec2 p){ vec3 q=fract(vec3(p.xyx)*.1031); q+=dot(q,q.yzx+33.33); return fract((q.x+q.y)*q.z); }
        void main(){
          vec2 q=vUv-.5; float r2=dot(q*vec2(1.,uOut.y/uOut.x*1.35),q*vec2(1.,uOut.y/uOut.x*1.35)); vec2 ca=q*r2*.0026; 
          vec3 c=vec3(texture2D(tC,vUv+ca).r,texture2D(tC,vUv).g,texture2D(tC,vUv-ca).b); vec3 b=texture2D(tB,vUv).rgb; c=c+b*bloom; c*=exposure*(1.-vig*smoothstep(.04,.42,r2)*.62); c+=white*vec3(1.6,1.42,1.12);
          c=aces(c*1.55); c=mix(c,c*c*(3.-2.*c),.38); float l=dot(c,vec3(.2126,.7152,.0722)); c=mix(vec3(l),c,sat); 
          c=mix(c,c*vec3(1.04,1.,.93)+vec3(.004,.001,0.),warm); c+=vec3(-.002,.0035,.0075)*(1.-smoothstep(0.,.35,l)); 
          c=pow(clamp(c,0.,1.),vec3(1./2.2)); c+=(h(gl_FragCoord.xy+fract(uFrame*.618)*311.)-.5)*(.030*(1.-.6*l)+.004); c*=1.-fade;
          float e=abs(vUv.y-.5)*2.; c*=1.-smoothstep(0.,2.5/uOut.y,e-(1.-bars*2.)); gl_FragColor=vec4(c,1.); }`,
        { tC: { value: null }, tB: { value: null }, uOut: { value: new THREE.Vector2(1, 1) }, uFrame: S.uFrame, exposure: L.exposure, bloom: L.bloom, bars: L.bars, fade: L.fade, white: L.white, sat: L.sat, warm: L.warm, vig: L.vig });
    }
    size(w, h, ow, oh) {
      w |= 0; h |= 0; if (this.w === w && this.h === h) return; this.w = w; this.h = h;
      for (const k of ['scene', 'refl', 'volT', 'rayT', 'compT', 'dofT', 'mixT']) this[k]?.dispose(); (this.mips || []).forEach((m) => m.dispose()); (this.ups || []).forEach((m) => m.dispose());
      const dt = new THREE.DepthTexture(w, h, THREE.UnsignedIntType); this.scene = rt(w, h, { depthBuffer: true, depthTexture: dt, samples: 4 }); this.refl = rt(w * 0.6, h * 0.6, { depthBuffer: true, samples: 4 });
      this.volT = rt(w / 2, h / 2); this.rayT = rt(w / 4, h / 4); this.compT = rt(w, h); this.dofT = rt(w / 2, h / 2); this.mixT = rt(w, h); this.mips = []; this.ups = [];
      let a = w / 2, b = h / 2; for (let i = 0; i < 7 && Math.min(a, b) > 6; i++) { this.mips.push(rt(a, b)); this.ups.push(rt(a, b)); a /= 2; b /= 2; }
      this.final.uniforms.uOut.value.set(ow, oh); this.dofMix.uniforms.uFull.value.set(w, h);
    }
    blit(mat, target) { quad.material = mat; this.r.setRenderTarget(target); this.r.render(qs, cam0); }
    render(scene, cam, o) { // o: { mirror: fn(before)/(after), sun: Vector3|null }
      const r = this.r, S = this.shared, u = (m) => m.uniforms; S.tDepth.value = this.scene.depthTexture; S.uInvP.value.copy(cam.projectionMatrixInverse); S.uCamW.value.copy(cam.matrixWorld); S.uFrame.value = (S.uFrame.value + 1) % 997;
      if (o.mirror) { o.mirror(true); r.setRenderTarget(this.refl); r.clear(); r.render(scene, M.mirrorCamera(cam)); o.mirror(false); M.waterU.tRefl.value = this.refl.texture; }
      r.setRenderTarget(this.scene); r.clear(); r.render(scene, cam);
      // full-screen passes that need the scene camera read it from these
      cam0.position.copy(cam.position); cam0.updateMatrixWorld();
      S.uRes.value.set(this.w / 2, this.h / 2); this.blit(this.vol, this.volT);
      if (M.look.rays.value > 0.001 && o.sun) { const p = o.sun.clone().multiplyScalar(500).add(cam.position).project(cam); u(this.rayP).uSun.value.set(p.x * 0.5 + 0.5, p.y * 0.5 + 0.5); u(this.rayP).tScene.value = this.scene.texture; this.blit(this.rayP, this.rayT); u(this.comp).tRays.value = this.rayT.texture; }
      u(this.comp).tScene.value = this.scene.texture; u(this.comp).tVol.value = this.volT.texture; u(this.comp).uHalf.value.set(2 / this.w, 2 / this.h); this.blit(this.comp, this.compT);
      let img = this.compT;
      if (M.look.aperture.value > 0.001) { u(this.dof).tC.value = img.texture; u(this.dof).uPxH.value = this.h / 2; this.blit(this.dof, this.dofT); u(this.dofMix).tC.value = img.texture; u(this.dofMix).tD.value = this.dofT.texture; this.blit(this.dofMix, this.mixT); img = this.mixT; }
      let src = img; this.mips.forEach((m, i) => { u(this.down).tC.value = src.texture; u(this.down).px.value.set(1 / src.width, 1 / src.height); u(this.down).first.value = i ? 0 : 1; this.blit(this.down, m); src = m; });
      const n = this.mips.length, W = [0.55, 0.75, 0.95, 1.0, 1.05, 1.1]; let up = this.mips[n - 1]; for (let i = n - 2; i >= 0; i--) { u(this.up).tC.value = up.texture; u(this.up).tB.value = this.mips[i].texture; u(this.up).px.value.set(1 / up.width, 1 / up.height); u(this.up).w.value = W[i] ?? 1; this.blit(this.up, this.ups[i]); up = this.ups[i]; }
      u(this.final).tC.value = img.texture; u(this.final).tB.value = up.texture; this.blit(this.final, null);
    }
  };
})(window.MS);
