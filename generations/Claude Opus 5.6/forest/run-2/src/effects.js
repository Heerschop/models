/* ───────────────────────────────────────────────────────────────────────────
   effects.js: everything made of light or water drops.

   Motes      fireflies that wrap around the camera, so any shot has them
   Sparks     a ring buffer: motes shed by the antlers, breath, hoof sparks
   Cascade    the lake pouring off the moon (pure function of time on the GPU)
   Threads    the light drawn from antler to moon

   Sprites out of focus are widened and thinned by their own circle of
   confusion, which turns them into true bokeh instead of smeared dots.
   ─────────────────────────────────────────────────────────────────────────── */

const BOKEH_GLSL = /* glsl */`
varying vec2 vQ; varying float vSoft;
// place a camera-facing sprite; returns the energy left after defocus
float sprite(vec3 w, float size, vec2 corner){
  vec4 v=viewMatrix*vec4(w,1.); float z=max(-v.z,.02), px=2./(uPxH*projectionMatrix[1][1])*z;
  float r=max(size,px*.75), coc=uFocus.y*abs(z-uFocus.x)/z*uPxH*px, R=r+min(coc,.22*z);
  v.xy+=corner*R; vQ=corner; vSoft=sat(coc/R*1.3); gl_Position=projectionMatrix*v;
  return (size*size)/(R*R)*smoothstep(uFocus.z,uFocus.z*2.2+.2,z)*mix(1.,2.6,vSoft);
}`;
const HIDE_GLSL = /* glsl */`
uniform sampler2D tDepth;
float eyeZ(float z){ return 144./(600.12-(2.*z-1.)*599.88); } // near .12, far 600
float seen(float soft){ if(uClip>.5) return 1.; return smoothstep(0.,soft,eyeZ(texelFetch(tDepth,ivec2(gl_FragCoord.xy),0).x)-eyeZ(gl_FragCoord.z)); }`;
const DISC_GLSL = HIDE_GLSL + /* glsl */`
varying vec2 vQ; varying float vSoft;
float disc(){ float d=length(vQ); float dot_=exp(-d*d*5.)*smoothstep(1.,.6,d), bok=smoothstep(1.,.90,d)*(.75+.35*smoothstep(.55,.95,d)); return mix(dot_,bok*.55,vSoft); }`;
const quadGeometry = n => {
  const g = new THREE.InstancedBufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute([-1, -1, 0, 1, -1, 0, 1, 1, 0, -1, 1, 0], 3)); g.setIndex([0, 1, 2, 0, 2, 3]); g.instanceCount = n;
  return g;
};
const ADD = () => ({ side: THREE.DoubleSide, transparent: true, depthWrite: false, blending: THREE.CustomBlending, blendSrc: THREE.OneFactor, blendDst: THREE.OneFactor });
const instanced = (a, n) => new THREE.InstancedBufferAttribute(a, n);

const SCENE_DEPTH = { tDepth: { value: null } };
function buildMotes(n, moteU) {
  const r = makeRng(99), g = quadGeometry(n);
  g.setAttribute('aS', instanced(Float32Array.from({ length: n * 4 }, () => r()), 4));
  const m = new THREE.Mesh(g, filmMaterial({
    ...ADD(), uniforms: { ...moteU, ...SCENE_DEPTH },
    vs: BOKEH_GLSL + /* glsl */`attribute vec4 aS; uniform float uMotes,uLift,uFloor; varying vec3 vC;
    void main(){
      vec3 B=vec3(44.,9.,44.), s=aS.xyz*B; float t=uTime, k=aS.w;
      s+=vec3(sin(t*.31+k*50.)+sin(t*.73+k*20.)*.4,sin(t*.42+k*70.)*.5+uLift*t*(.5+k),cos(t*.27+k*90.)+cos(t*.61+k*30.)*.4)*.9;
      vec3 c=vec3(cameraPosition.x,0.,cameraPosition.z), p=mod(s-c,B)-B*vec3(.5,0.,.5)+c; p.y=mod(s.y,B.y)*mod(k*7.,1.)+.25+uFloor;
      float fr,w=wakeAt(p,fr), blink=pow(.5+.5*sin(t*(.6+k*1.1)+k*120.),3.), rare=.15+1.6*pow(fract(k*53.),6.), on=(uMotes*step(k,.40)*blink+w*(.3+.7*blink)*step(k,.7)+fr*1.4)*rare;
      float edge=smoothstep(.5,.40,length((p.xz-c.xz)/B.xz));
      float e=sprite(p,.012+.012*fract(k*13.),position.xy*step(.004,on));
      vC=mix(mix(vec3(.95,1.,.62),vec3(.55,.92,1.),w),vec3(1.,.62,.82),step(.8,fract(k*37.))*w)*on*e*edge*6.;
    }`,
    fs: DISC_GLSL + `varying vec3 vC; void main(){ gl_FragColor=vec4(vC*disc()*seen(.4),0.); }` }));
  m.frustumCulled = false; m.renderOrder = 8;
  return m;
}

/* kinds: 0 antler mote · 1 breath · 2 hoof spark · 3 burst when the threads let go */
class Sparks {
  constructor(n = 1400) {
    this.n = n; this.i = 0; const g = this.g = quadGeometry(n);
    this.a = ['aP', 'aV', 'aL'].map(k => { const b = instanced(new Float32Array(n * 4), 4); b.setUsage(THREE.DynamicDrawUsage); g.setAttribute(k, b); return b; });
    this.mesh = new THREE.Mesh(g, filmMaterial({
      ...ADD(), uniforms: { ...SCENE_DEPTH },
      vs: BOKEH_GLSL + /* glsl */`attribute vec4 aP,aV,aL; varying vec3 vC; varying float vKind; // aP: origin, birth · aV: velocity, seed · aL: life, size, kind, gain
      void main(){
        float a=uTime-aP.w, u=a/aL.x, k=aL.z, s=aV.w; vec3 p=aP.xyz; float e=0.; vC=vec3(0.); vKind=k;
        if(a<0.||u>=1.||aL.x<=0.){ gl_Position=vec4(9.,9.,9.,1.); return; }
        float drag=k<.5?1.1:k<1.5?1.7:1.3; p+=aV.xyz*(1.-exp(-a*drag))/drag;
        p+=vec3(sin(a*1.7+s*60.),sin(a*1.3+s*90.),cos(a*1.5+s*70.))*.10*a*(k<1.5&&k>.5?.35:1.);
        if(k<.5) p.y+=a*a*.02-a*.05; else if(k<1.5) p.y+=a*.10; else p.y-=a*a*.10;
        float size=aL.y*(k>.5&&k<1.5?.35+u*3.2:1.-.6*u); e=sprite(p,size,position.xy);
        float fade=smoothstep(0.,.08,u)*pow(1.-u,1.6);
        vec3 tint=k<.5?mix(vec3(1.,.84,.58),vec3(.60,.78,1.),u):k<1.5?vec3(.75,.85,1.):mix(vec3(.85,.95,1.),vec3(.35,.75,1.),u);
        float tw=k>.5&&k<1.5?1.:.65+.35*sin(a*9.+s*80.);
        if(k>.5&&k<1.5){ vec3 L=uStagP-p; tint*=(uStagC*stagFall(dot(L,L))+uMoonC*.35+uAmbT)*.35; e=1.; }
        vC=tint*fade*tw*aL.w*e;
      }`,
      fs: DISC_GLSL + `varying vec3 vC; varying float vKind; void main(){ float d=length(vQ), k=vKind>.5&&vKind<1.5?exp(-d*d*2.6)*smoothstep(1.,.3,d)*.22:disc(); gl_FragColor=vec4(vC*k*seen(.12),0.); }` }));
    this.mesh.frustumCulled = false; this.mesh.renderOrder = 9; this.clear();
  }
  clear() { this.a[2].array.fill(0); this.a[2].needsUpdate = true; this.i = 0; }
  emit(p, v, { life = 3, size = 0.012, kind = 0, gain = 1, seed = Math.random() } = {}) {
    const k = this.i * 4; this.i = (this.i + 1) % this.n;
    this.a[0].array.set([p.x, p.y, p.z, U.uTime.value], k); this.a[1].array.set([v.x, v.y, v.z, seed], k); this.a[2].array.set([life, size, kind, gain], k);
    this.a.forEach(b => { b.needsUpdate = true; });
  }
}

/* The moon's height is a formula shared by JS and GLSL so the falling water can follow it. */
const RISE = { t0: { value: 1e4 }, y0: -19.5, hold: 7.4, y1: 18.0 };
const moonRiseY = t => { // t: seconds since the rise began: a heave, a held breath, then release
  const a = (1 - Math.pow(1 - clamp(t / 10.8), 1.75)) * sstep(-0.4, 1.6, t), b = smoother(13.2, 21.5, t);
  return RISE.y0 + (RISE.hold - RISE.y0) * a + 0.9 * sstep(9, 14, t) + (RISE.y1 - RISE.hold - 0.9) * b;
};
const RISE_GLSL = /* glsl */`uniform float uRise0;
float sm5(float a,float b,float x){ float t=clamp((x-a)/(b-a),0.,1.); return t*t*t*(t*(t*6.-15.)+10.); }
float moonY(float t){ float a=(1.-pow(1.-clamp(t/10.8,0.,1.),1.75))*smoothstep(-.4,1.6,t);
  return ${RISE.y0.toFixed(2)}+${(RISE.hold - RISE.y0).toFixed(2)}*a+.9*smoothstep(9.,14.,t)+${(RISE.y1 - RISE.hold - 0.9).toFixed(2)}*sm5(13.2,21.5,t); }`;

function buildCascade(n, moonU) {
  const r = makeRng(5150), g = quadGeometry(n);
  g.setAttribute('aS', instanced(Float32Array.from({ length: n * 4 }, () => r()), 4));
  g.setAttribute('aK', instanced(Float32Array.from({ length: n }, (_, i) => (i < 260 ? 2 : i < n * 0.34 ? 1 : 0)), 1));
  const m = new THREE.Mesh(g, filmMaterial({
    ...ADD(), uniforms: { ...moonU, ...SCENE_DEPTH, uRise0: RISE.t0 },
    vs: BOKEH_GLSL + RISE_GLSL + /* glsl */`uniform vec3 uMoonE; attribute vec4 aS; attribute float aK; varying vec3 vC; varying float vKind;
    void main(){
      float T=uTime-uRise0, R=uMoonR; vC=vec3(0.); vKind=aK; gl_Position=vec4(9.,9.,9.,1.); if(T<0.||T>30.) return;
      float ph=aS.x*6.2832, life=aK<.5?2.6:aK<1.5?2.4:6.5, start=aK<.5?2.6:1.9, end=aK<.5?24.:aK<1.5?10.5:20., cyc=life*1.04;
      // each drop is born again and again until the lake has finished falling
      float born=start+aS.y*cyc+cyc*floor((T-start-aS.y*cyc)/cyc), a=T-born; if(born<start||born>end) return;
      float yc=moonY(born), vy=(moonY(born+.05)-yc)/.05; vec3 C=vec3(uMoonP.x,yc,uMoonP.z), p, v, dir=vec3(cos(ph),0.,sin(ph));
      float soak=exp(-max(born-14.5,0.)*.20);
      if(aK<.5){            // sheets letting go of the underside
        float la=-.05-1.15*aS.z*aS.z; vec3 n=vec3(dir.x*cos(la),sin(la),dir.z*cos(la)); p=C+n*R*1.004; if(p.y<.35) return;
        float clump=.35+.9*smoothstep(.40,.72,texture2D(uNoise,vec2(ph*.55,born*.035)).r); if(aS.w>clump*soak) return;
        v=vec3(dir.x*.5,vy*.75-.3,dir.z*.5); v.y-=5.2*a; p+=vec3(v.x*a,(vy*.75-.3)*a-2.6*a*a,v.z*a);
      } else {              // spray and mist thrown from the waterline
        if(abs(yc)>R*.995) return; float rc=sqrt(R*R-yc*yc)+.1; p=vec3(C.x,.05,C.z)+dir*rc;
        float power=exp(-max(born-3.,0.)*.22);
        if(aK<1.5){ v=dir*(1.2+3.6*aS.z)*power+vec3(0.,(2.5+6.2*aS.w*aS.w)*power,0.); p+=v*a-vec3(0.,2.7*a*a,0.); v.y-=5.4*a; }
        else { v=dir*(.35+.8*aS.z); p+=v*a+vec3(0.,.2+a*(.25+.4*aS.w),0.); }
      }
      if(p.y<0.) return;
      vec3 V=normalize(cameraPosition-p); float limb=mix(.16,1.,smoothstep(.55,.98,length(cross(normalize(cameraPosition-C),p-C))/R)); float back=pow(max(dot(-V,normalize(C-p)),0.),2.);
      if(aK>1.5){ float u=a/life; vec4 q=viewMatrix*vec4(p,1.); q.xy+=position.xy*(1.2+3.4*u); vQ=position.xy; vSoft=0.; gl_Position=projectionMatrix*q; vC=uMoonE*.017*smoothstep(0.,.2,u)*(1.-u)*soak; return; }
      // streak along the direction of fall
      vec4 q=viewMatrix*vec4(p,1.); vec3 vv=mat3(viewMatrix)*v; float z=-q.z, px=2./(uPxH*projectionMatrix[1][1])*z; vec2 d=normalize(vv.xy+1e-4);
      float w=max(.018+.030*aS.w,px*.7), l=w+length(vv.xy)*(aK<.5?.075:.030); q.xy+=d*position.y*l+vec2(-d.y,d.x)*position.x*w; vQ=position.xy; vSoft=0.;
      gl_Position=projectionMatrix*q; vC=uMoonE*(.22+1.1*back)*smoothstep(life,life*.6,a)*(aK<.5?1.15:.9)*limb;
    }`,
    fs: DISC_GLSL + `varying vec3 vC; varying float vKind; void main(){ float d=length(vQ); gl_FragColor=vec4(vC*(vKind>1.5?exp(-d*d*2.4)*smoothstep(1.,.2,d):exp(-dot(vQ*vec2(1.6,1.2),vQ*vec2(1.6,1.2))*1.6))*seen(.1),0.); }` }));
  m.frustumCulled = false; m.renderOrder = 7; m.layers.enable(1);
  return m;
}

function buildThreads(tips, threadU) {
  const n = tips.length * 3, seg = 44, p = [], idx = [];
  for (let i = 0; i < n; i++) for (let k = 0; k <= seg; k++) for (const s of [-1, 1]) p.push(k / seg, s, i);
  for (let i = 0; i < n; i++) for (let k = 0; k < seg; k++) { const a = (i * (seg + 1) + k) * 2; idx.push(a, a + 1, a + 3, a, a + 3, a + 2); }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(p, 3)); g.setIndex(idx);
  const m = new THREE.Mesh(g, filmMaterial({
    ...ADD(), uniforms: { ...threadU, ...SCENE_DEPTH, uTips: { value: tips } },
    vs: /* glsl */`uniform vec3 uTips[${tips.length}]; uniform vec4 uThread; varying vec2 vT; varying float vSeed; // uThread: strength, reach, slack, release
    vec3 at(float t, vec3 a, vec3 b, float s){ vec3 m=mix(a,b,.5)+vec3(sin(s*50.)*1.8,1.4+2.4*fract(s*7.),cos(s*34.)*1.2)*uThread.z; m+=uThread.z*vec3(sin(uTime*.9+s*20.),cos(uTime*.7+s*31.),0.)*.45;
      vec3 q=mix(mix(a,m,t),mix(m,b,t),t); return q+vec3(sin(t*19.+uTime*3.+s*60.),cos(t*23.-uTime*2.6+s*40.),sin(t*17.+uTime*2.2))*.04*uThread.z*sin(t*3.1416)*(1.+uThread.w*14.); }
    void main(){ int id=int(mod(position.z,${tips.length}.)); float s=hash1(position.z+3.), t=position.x; vec3 a=uTips[id];
      float ph=(hash1(position.z*1.7)-.5)*2.3, el=.25+1.0*hash1(position.z*2.3); vec3 n=vec3(sin(ph)*cos(el),sin(el),cos(ph)*cos(el)), b=uMoonP+n*uMoonR;
      vec3 w=at(t,a,b,s), w2=at(t+.01,a,b,s); vec4 v=viewMatrix*vec4(w,1.), v2=viewMatrix*vec4(w2,1.); vec2 d=normalize(v2.xy/-v2.z-v.xy/-v.z+1e-6);
      float px=2./(uPxH*projectionMatrix[1][1])*-v.z; v.xy+=vec2(-d.y,d.x)*position.y*max(.020,px*1.25); vT=vec2(t,position.y); vSeed=s; gl_Position=projectionMatrix*v; }`,
    fs: HIDE_GLSL + /* glsl */`uniform vec4 uThread; varying vec2 vT; varying float vSeed;
    void main(){ float core=exp(-vT.y*vT.y*5.), tip=smoothstep(uThread.y,uThread.y-.06,vT.x), head=exp(-abs(vT.x-uThread.y)*40.)*step(uThread.y,.99);
      float flow=pow(.5+.5*sin(vT.x*26.-uTime*(7.+4.*vSeed)+vSeed*40.),5.); float gone=smoothstep(uThread.w*1.3-.3,uThread.w*1.3,fract(vT.x*3.+vSeed)+.001);
      vec3 c=mix(vec3(1.,.86,.60),vec3(.80,.90,1.),vT.x)*(.16+1.2*flow+head*2.)*core*tip*mix(.25,1.,smoothstep(0.,.22,vT.x))*uThread.x*(uThread.w>0.?gone*(1.-uThread.w):1.);
      gl_FragColor=vec4(c*(.4+.6*vSeed)*seen(.01),0.); }` }));
  m.frustumCulled = false; m.renderOrder = 10; m.layers.enable(1);
  return m;
}
