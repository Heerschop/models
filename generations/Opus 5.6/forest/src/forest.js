// forest.js: the old wood. Everything grows from seeds: trunks, boughs, ferns, windflowers, foxfire.
(function (M) {
  'use strict';
  const { clamp, lerp, smooth, V3, U } = M, TAU = Math.PI * 2;

  M.pathZ = (x) => 2.4 * Math.sin(x * 0.062) + 1.1 * Math.sin(x * 0.027 + 1.0);
  M.forestY = (x, z) => {
    const d = Math.abs(z - M.pathZ(x)), away = smooth(1.2, 9, d);
    return M.fbm(x * 0.05, z * 0.05, 3.1, 3) * 3.4 * away + away * 0.35 + M.noise(x * 0.35, z * 0.35, 8) * 0.12 * (0.25 + away);
  };

  // ---------- geometry ----------
  function trunkGeo(seed, foliageHeight = 36) {
    const r = M.rng(seed), R = 30, H = 40, P = [], N = [], Q = [], I = [], lobes = 5 + Math.floor(r() * 3), ph = r() * TAU;
    const cx = (y) => M.noise(y * 0.08, seed) * 0.55 * smooth(0, 14, y), cz = (y) => M.noise(y * 0.08, seed + 50) * 0.55 * smooth(0, 14, y);
    const rad = (a, y) => {
      const flare = Math.exp(-Math.max(0, y) / 0.62), l = Math.pow(0.5 + 0.5 * Math.cos(a * lobes + ph + Math.sin(a * 2 + seed) * 0.9), 2.2);
      return (1 - (y / foliageHeight) * 0.75) * (1 + flare * (0.18 + 1.35 * l) + 0.1 * M.noise(Math.cos(a) * 1.7, Math.sin(a) * 1.7, y * 0.35 + seed) + 0.05 * Math.sin(a * lobes * 2 + y * 0.5));
    };
    const pos = (i, j) => { const t = j / H, y = -0.9 + (foliageHeight + 0.9) * Math.pow(t, 2.1), a = (i / R) * TAU, q = rad(a, y); return V3(cx(y) + Math.cos(a) * q, y, cz(y) + Math.sin(a) * q); };
    for (let j = 0; j <= H; j++) for (let i = 0; i <= R; i++) {
      const p = pos(i, j), du = pos(i + 0.5, j).sub(pos(i - 0.5, j)), dv = pos(i, Math.min(H, j + 0.5)).sub(pos(i, Math.max(0, j - 0.5))), n = dv.cross(du).normalize();
      P.push(p.x, p.y, p.z); N.push(n.x, n.y, n.z); Q.push(0, 1);
    }
    for (let j = 0; j < H; j++) for (let i = 0; i < R; i++) { const a = j * (R + 1) + i, b = a + R + 1; I.push(a, b, a + 1, b, b + 1, a + 1); }
    // broken lower limbs
    const s = new M.TubeSink();
    for (let k = 0; k < 11; k++) {
      const y = 2.6 + r() * 11, a = r() * TAU, L = 0.9 + r() * 3.4, o = V3(cx(y) + Math.cos(a) * 0.7, y, cz(y) + Math.sin(a) * 0.7), pts = [o];
      for (let q = 1; q <= 4; q++) pts.push(V3(o.x + Math.cos(a + (r() - 0.5) * 0.5) * L * q / 4, y + (r() - 0.35) * 0.35 * q - 0.02 * q * q * L * 0.5, o.z + Math.sin(a + (r() - 0.5) * 0.5) * L * q / 4));
      const c = M.curve(pts, 12), w = 0.055 + r() * 0.075; s.add(c, c.map((_, i) => w * lerp(1.5, 0.18, Math.pow(i / 12, 0.7))), c.map(() => 1), 6);
      for (let q = 0; q < 3; q++) { const st = c[4 + q * 2], d = V3(Math.cos(a + (r() - 0.5) * 2.4), (r() - 0.6) * 0.8, Math.sin(a + (r() - 0.5) * 2.4)), e = M.curve([st, st.clone().addScaledVector(d, L * 0.16), st.clone().addScaledVector(d, L * 0.3).add(V3(0, -0.08, 0))], 5); s.add(e, e.map((_, i) => w * lerp(0.4, 0.08, i / 5)), e.map(() => 1), 4); }
    }
    const base = P.length / 3; for (const v of s.p) P.push(v); for (const v of s.n) N.push(v); for (const v of s.g) Q.push(v); for (const v of s.i) I.push(v + base);
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); g.setAttribute('normal', new THREE.Float32BufferAttribute(N, 3)); g.setIndex(I); return g;
  }

  function boughTexture() {
    const c = document.createElement('canvas'); c.width = 512; c.height = 256; const g = c.getContext('2d'), r = M.rng(5); g.lineCap = 'round';
    const twig = (x, y, a, L, w) => {
      g.strokeStyle = 'rgb(120,120,120)'; g.lineWidth = w; g.beginPath(); g.moveTo(x, y); const ex = x + Math.cos(a) * L, ey = y + Math.sin(a) * L; g.lineTo(ex, ey); g.stroke();
      for (let d = 2; d < L; d += 1.7) for (const s of [-1, 1]) {
        const q = d / L, nl = 13 * (1 - 0.55 * q) * (0.7 + r() * 0.5), na = a + s * (0.75 + r() * 0.35), v = 110 + r() * 145;
        g.strokeStyle = `rgb(${v},${v},${v})`; g.lineWidth = 1.5; const px = x + Math.cos(a) * d, py = y + Math.sin(a) * d; g.beginPath(); g.moveTo(px, py); g.lineTo(px + Math.cos(na) * nl, py + Math.sin(na) * nl); g.stroke();
      }
    };
    twig(6, 128, 0, 496, 5);
    for (let x = 26; x < 480; x += 17) for (const s of [-1, 1]) { const q = x / 500; if (r() > 0.08) twig(x, 128, s * (0.62 + r() * 0.28), 112 * Math.pow(1 - q, 0.6) * (0.65 + r() * 0.5) + 14, 2.4); }
    const t = new THREE.CanvasTexture(c); t.anisotropy = 4; t.generateMipmaps = true; return t;
  }
  function boughGeo() { // a drooping spray, folded slightly along its spine
    const P = [], N = [], UV = [], I = [], S = 6;
    for (let i = 0; i <= S; i++) for (let j = 0; j <= 2; j++) {
      const u = i / S, v = j - 1; P.push(v * 0.5, 0.14 * u - 0.55 * u * u - Math.abs(v) * 0.13 * (0.4 + u), u); const n = V3(v * 0.35, 1, 0.55 * u).normalize(); N.push(n.x, n.y, n.z); UV.push(u, j / 2);
    }
    for (let i = 0; i < S; i++) for (let j = 0; j < 2; j++) { const a = i * 3 + j; I.push(a, a + 3, a + 1, a + 1, a + 3, a + 4); }
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); g.setAttribute('normal', new THREE.Float32BufferAttribute(N, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(UV, 2)); g.setIndex(I); return g;
  }

  function fernGeo(seed) {
    const r = M.rng(seed), P = [], N = [], W = [], fr = 9 + Math.floor(r() * 3);
    const tri = (a, b, c, n, w) => { for (const v of [a, b, c]) { P.push(v.x, v.y, v.z); N.push(n.x, n.y, n.z); W.push(w); } };
    for (let f = 0; f < fr; f++) {
      const a = (f / fr) * TAU + r() * 0.5, L = 0.55 + r() * 0.35, up = 0.95 + r() * 0.4, dir = V3(Math.cos(a), 0, Math.sin(a)), side = V3(-dir.z, 0, dir.x), S = 15;
      const pt = (t) => V3(dir.x * L * t, up * 0.62 * Math.sin(t * 2.15) * L * 1.15, dir.z * L * t);
      for (let i = 0; i < S; i++) {
        const t = (i + 0.6) / S, p = pt(t), q = pt(t + 0.035), tan = q.clone().sub(p).normalize(), n = V3().crossVectors(side, tan).normalize(); if (n.y < 0) n.negate();
        const ll = L * 0.36 * Math.sin(Math.PI * Math.pow(lerp(0.16, 1, t), 0.8)) + 0.012, w = L * 0.036;
        for (const s of [-1, 1]) {
          const tip = p.clone().addScaledVector(side, s * ll).addScaledVector(tan, ll * 0.38).addScaledVector(n, -ll * 0.22), m1 = p.clone().addScaledVector(side, s * ll * 0.4).addScaledVector(tan, ll * 0.15 + w), m2 = p.clone().addScaledVector(side, s * ll * 0.4).addScaledVector(tan, ll * 0.15 - w * 0.8), nn = n.clone().addScaledVector(side, s * 0.25).normalize();
          tri(p, m1, m2, nn, t); tri(m1, tip, m2, nn, t);
        }
        tri(p.clone().addScaledVector(side, 0.004), p.clone().addScaledVector(side, -0.004), pt(Math.min(1, t + 1 / S)), n, t);
      }
    }
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); g.setAttribute('normal', new THREE.Float32BufferAttribute(N, 3)); g.setAttribute('aW', new THREE.Float32BufferAttribute(W, 1)); return g;
  }
  function grassGeo(seed) {
    const r = M.rng(seed), P = [], N = [], W = [];
    for (let b = 0; b < 11; b++) {
      const a = r() * TAU, d = r() * 0.16, h = 0.12 + r() * 0.24, lean = 0.08 + r() * 0.16, w = 0.0055 + r() * 0.004, o = V3(Math.cos(a) * d, 0, Math.sin(a) * d), dir = V3(Math.cos(a + r()), 0, Math.sin(a + r())), s = V3(-dir.z, 0, dir.x);
      const at = (t, k) => o.clone().addScaledVector(dir, lean * t * t).add(V3(0, h * t * (1 - 0.2 * t), 0)).addScaledVector(s, k * w * (1 - t)), n = V3(dir.x * -0.4, 0.8, dir.z * -0.4).normalize();
      for (let i = 0; i < 3; i++) { const t0 = i / 3, t1 = (i + 1) / 3; for (const [t, k] of [[t0, -1], [t0, 1], [t1, 1], [t0, -1], [t1, 1], [t1, -1]]) { const p = at(t, k); P.push(p.x, p.y, p.z); N.push(n.x, n.y, n.z); W.push(t); } }
    }
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); g.setAttribute('normal', new THREE.Float32BufferAttribute(N, 3)); g.setAttribute('aW', new THREE.Float32BufferAttribute(W, 1)); return g;
  }

  // ---------- windflowers: they open where he steps, and everywhere once the moon returns ----------
  // list: [{x,y,z,t (time of opening),s}]
  M.flowers = (list, o = {}) => {
    const P = [], K = [], petals = 7, NU = 4;
    const vert = (kind, a, u, v) => { P.push(kind, a, u); K.push(v); };
    for (let p = 0; p < petals; p++) { const a = (p / petals) * TAU; for (let i = 0; i < NU; i++) for (const [du, v] of [[0, -1], [0, 1], [1, 1], [0, -1], [1, 1], [1, -1]]) vert(0, a, (i + du) / NU, v); }
    for (let i = 0; i < 4; i++) for (const [du, v] of [[0, -1], [0, 1], [1, 1], [0, -1], [1, 1], [1, -1]]) vert(1, 0, (i + du) / 4, v); // stem
    for (let i = 0; i < 6; i++) { vert(2, (i / 6) * TAU, 1, 0); vert(2, ((i + 1) / 6) * TAU, 1, 0); vert(2, 0, 0, 0); }                 // heart
    for (let l = 0; l < 3; l++) for (let i = 0; i < 3; i++) for (const [du, v] of [[0, -1], [0, 1], [1, 1], [0, -1], [1, 1], [1, -1]]) vert(3, l * 2.1 + 0.4, (i + du) / 3, v); // leaves
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); g.setAttribute('aV', new THREE.Float32BufferAttribute(K, 1));
    const n = list.length, A = new Float32Array(n * 4), Bb = new Float32Array(n * 4), r = M.rng(o.seed || 12);
    list.forEach((f, i) => { A.set([f.x, f.y, f.z, f.t], i * 4); Bb.set([r() * TAU, f.s || 1, r(), r()], i * 4); });
    const mat = M.mat({
      side: THREE.DoubleSide, uniforms: { uGlowF: { value: o.glow ?? 1 }, uGrow: { value: o.grow ?? 1.5 } },
      vs: /* glsl */ `attribute float aV; attribute vec4 aA,aB; uniform float uGrow; varying vec3 vP,vN; varying vec4 vK; varying float vAge;
      void main(){
        float age=uT-aA.w, k=smoothstep(0.,uGrow,age); float up=smoothstep(0.,uGrow*.55,age)*(1.+.12*sin(sat(age/uGrow)*9.)*(1.-sat(age/uGrow))), open=smoothstep(uGrow*.35,uGrow*1.15,age);
        float s=aB.y, h=(.13+.11*aB.z)*s*up, kind=position.x, a=position.y+aB.x, u=position.z; vec3 p,n;
        vec2 tilt=vec2(cos(aB.x*3.),sin(aB.x*3.))*.25+vec2(sin(uClock*1.3+aA.x*2.),cos(uClock*1.1+aA.z*2.))*.07;
        vec3 head=vec3(tilt.x*h*.8,h,tilt.y*h*.8); float sz=(.036+.02*aB.w)*s;
        if(kind<.5){ float th=mix(.12,1.22+.25*u-.12*sin(aB.w*9.),open), w=sz*.42*sin(PI*pow(mix(.08,1.,u),.75))*(.35+.65*open);
          vec3 d=vec3(cos(a),0.,sin(a)), sd=vec3(-d.z,0.,d.x); p=head+(d*sin(th)+vec3(0.,cos(th),0.))*u*sz*(.55+.45*open)+sd*aV*w; n=normalize(vec3(0.,sin(th),0.)-d*cos(th)+sd*aV*.35); }
        else if(kind<1.5){ p=head*u*vec3(u,1.,u)+vec3(cos(aB.x),0.,sin(aB.x))*aV*.0022*s; n=vec3(-sin(aB.x),.3,cos(aB.x)); }
        else if(kind<2.5){ p=head+vec3(cos(a)*u,.35*(1.-u)+.2,sin(a)*u)*sz*.19*open; n=vec3(cos(a)*u,.8,sin(a)*u); }
        else { vec3 d=vec3(cos(a),0.,sin(a)), sd=vec3(-d.z,0.,d.x); float L=.09*s*up; p=vec3(0.,h*.28,0.)+d*u*L+vec3(0.,sin(u*2.2)*L*.35,0.)+sd*aV*L*.3*sin(PI*pow(mix(.05,1.,u),.8)); n=normalize(vec3(0.,1.,0.)-d*.3); }
        vec4 w4=vec4(p*step(0.,age)+aA.xyz,1.); vP=w4.xyz; vN=normalize(n); vK=vec4(kind,u,aV,aB.w); vAge=age; gl_Position=projectionMatrix*viewMatrix*w4;
      }`,
      fs: /* glsl */ `uniform float uGlowF,uGrow; varying vec3 vP,vN; varying vec4 vK; varying float vAge;
      void main(){ vec3 N=normalize(vN),V=normalize(cameraPosition-vP); if(dot(N,V)<0.) N=-N;
        float flash=exp(-max(0.,vAge-uGrow*.4)*.55)*smoothstep(0.,uGrow*.6,vAge), em=(.16+1.5*flash)*uGlowF; vec3 c;
        vec3 warm=vec3(1.,.8,.52), pale=mix(vec3(.93,.94,1.),vec3(1.,.86,.84),vK.w);
        if(vK.x<.5){ float vein=.86+.14*sin(vK.z*13.); c=shade(vP,N,V,pale*.8*vein,.5,.9,1.)+mix(warm,pale,vK.y)*em*(.18+.42*(1.-vK.y))*vein; }
        else if(vK.x<1.5||vK.x>2.5) c=shade(vP,N,V,vec3(.07,.13,.05),.4,.5,.7)+warm*em*.02;
        else c=shade(vP,N,V,vec3(.8,.6,.2),.4,.3,1.)+warm*em*1.3;
        gl_FragColor=vec4(aerial(c,vP),1.); }`,
    });
    const mesh = M.mesh(M.instanced(g, n, { aA: A, aB: Bb }), mat); mesh.userData.mat = mat; return mesh;
  };

  // Flowers sown around every hoofbeat of a take.
  M.trailFlowers = (take, per, spread, seed, ground) => {
    const r = M.rng(seed), L = [];
    for (const b of take.beats) for (let i = 0; i < per; i++) { const a = r() * TAU, d = 0.05 + Math.pow(r(), 0.7) * spread, x = b.p.x + Math.cos(a) * d, z = b.p.z + Math.sin(a) * d; L.push({ x, z, y: ground(x, z) - 0.01, t: b.t + 0.05 + d * 0.9 + r() * 0.25, s: 0.75 + r() * 0.75 }); }
    return M.flowers(L, { seed });
  };

  // ---------- materials ----------
  const TRUNK_VS = /* glsl */ `attribute vec4 aA,aB; varying vec3 vP,vN,vB; varying float vS;
    void main(){ float c=cos(aA.w),s=sin(aA.w); mat3 R=mat3(c,0.,-s,0.,1.,0.,s,0.,c); vec3 p=position*vec3(aB.x,aB.y,aB.x); vB=position*vec3(aB.x,1.,aB.x)+aB.z*17.; vS=position.y*aB.y;
      vec4 w=vec4(R*p+aA.xyz,1.); vP=w.xyz; vN=normalize(R*(normal/vec3(aB.x,aB.y,aB.x))); gl_Position=projectionMatrix*viewMatrix*w; }`;
  M.barkFS = /* glsl */ `varying vec3 vP,vN,vB; varying float vS; uniform float uMoss;
    float bark(vec3 p){ vec3 w=vec3(texture(uNoise,p*.22).rg-.5,0.)*.55; vec3 q=vec3(p.x,p.y*.17,p.z)*.8+w; float a=abs(texture(uNoise,q).r-.5)*2.6, b=abs(texture(uNoise,q*2.7+.3).g-.5)*2.; return sat(a)*.7+sat(b)*.22+texture(uNoise,p*vec3(3.,1.1,3.)).a*.16; }
    void main(){ vec3 N=normalize(vN),V=normalize(cameraPosition-vP); float h=bark(vB); vec3 dx=dFdx(vB),dy=dFdy(vB);
      float far=sat(length(vP-cameraPosition)/30.); vec3 Nb=bumpN(vP,N,h,bark(vB+dx),bark(vB+dy),mix(.17,.05,far));
      float mn=texture(uNoise,vP*.21).r*.6+texture(uNoise,vP*.9).g*.4; float moss=smoothstep(.42,.6,mn+N.y*.5+uMoss*exp(-max(vS,0.)*.5)*.3+Nb.y*.12-.02);
      vec3 alb=mix(vec3(.028,.022,.019),vec3(.145,.12,.105),smoothstep(.1,.75,h)); vec3 ma=mix(vec3(.02,.035,.012),vec3(.085,.12,.035),texture(uNoise,vP*2.6).a);
      alb=mix(alb,ma,moss); Nb=normalize(mix(Nb,N+(vec3(texture(uNoise,vP*3.1).a,texture(uNoise,vP*2.7).r,texture(uNoise,vP*3.3).g)-.5)*1.1,moss*.7));
      vec3 c=shade(vP,Nb,V,alb,.12,moss*.25,smoothstep(0.,.35,h)*smoothstep(-.4,1.2,vS)); vec3 L=normalize(uAntP-vP),d=uAntP-vP;
      c+=antlerLight(dot(d,d))*specTerm(Nb,V,L,18.)*.03*antlerShadow(vP)*(1.-moss);
      gl_FragColor=vec4(aerial(c,vP),1.); }`;
  const leafMat = (alb, o = {}) => M.mat({
    side: THREE.DoubleSide,
    vs: /* glsl */ `attribute float aW; attribute vec4 aA,aB; varying vec3 vP,vN; varying vec2 vW;
    void main(){ float c=cos(aA.w),s=sin(aA.w); mat3 R=mat3(c,0.,-s,0.,1.,0.,s,0.,c); vec3 p=R*position*aB.x; float g=sin(uClock*1.1+aA.x*.7+aA.z*.5)*.5+sin(uClock*2.3+aA.x*1.9)*.25; p.xz+=vec2(.8,.5)*g*aW*aW*aB.x*${(o.sway ?? 0.05).toFixed(3)};
      vec4 w=vec4(p+aA.xyz,1.); vP=w.xyz; vN=R*normal; vW=vec2(aW,aB.y); gl_Position=projectionMatrix*viewMatrix*w; }`,
    fs: /* glsl */ `varying vec3 vP,vN; varying vec2 vW; void main(){ vec3 N=normalize(vN),V=normalize(cameraPosition-vP); if(dot(N,V)<0.) N=mix(-N,N,.35);
      vec3 a=mix(vec3(${alb[0]}),vec3(${alb[1]}),vW.y)*(.55+.7*vW.x); vec3 c=shade(vP,N,V,a,.45,.95,.25+.75*vW.x); vec3 L=normalize(uAntP-vP),d=uAntP-vP; c+=antlerLight(dot(d,d))*specTerm(N,V,L,24.)*.018*antlerShadow(vP);
      gl_FragColor=vec4(aerial(c,vP),1.); }`,
  });

  M.boughMat = (tex) => M.mat({
    side: THREE.DoubleSide, a2c: true, uniforms: { tB: { value: tex } },
    vs: /* glsl */ `attribute vec4 aA,aB; varying vec3 vP,vN; varying vec2 vUv; varying float vR;
    void main(){ float c=cos(aA.w),s=sin(aA.w); mat3 R=mat3(c,0.,-s,0.,1.,0.,s,0.,c); float q=cos(aB.y),e=sin(aB.y); vec3 p=position*vec3(aB.x*.55,aB.x,aB.x); p.yz=vec2(p.y*q+p.z*e,p.z*q-p.y*e); vec3 n=normal; n.yz=vec2(n.y*q+n.z*e,n.z*q-n.y*e);
      p=R*p; p+=vec3(sin(uClock*.7+aA.x+position.z*2.),sin(uClock*.9+aA.z),cos(uClock*.6+aA.x))*.05*position.z*aB.x*.35; vec4 w=vec4(p+aA.xyz,1.); vP=w.xyz; vN=R*n; vUv=uv; vR=aB.z; gl_Position=projectionMatrix*viewMatrix*w; }`,
    fs: /* glsl */ `uniform sampler2D tB; varying vec3 vP,vN; varying vec2 vUv; varying float vR; void main(){ vec4 t=texture2D(tB,vUv); float thr=mix(.38,.15,smoothstep(.004,.03,length(fwidth(vUv)))); float a=sat((t.a-thr)/max(fwidth(t.a),.08)+.5); if(a<.05) discard;
      vec3 N=normalize(vN),V=normalize(cameraPosition-vP); if(dot(N,V)<0.) N=mix(-N,N,.5); vec3 alb=mix(vec3(.016,.034,.022),vec3(.035,.055,.03),vR)*(.4+1.1*t.r);
      vec3 c=shade(vP,N,V,alb,.5,.7,.55); gl_FragColor=vec4(aerial(c,vP),a); }`,
  });
  M.makeBoughs = (trees, o, seed, tex) => {
    const r = M.rng(seed), A = [], Bb = [];
    for (const t of trees) {
      const n = o.per(t);
      for (let i = 0; i < n; i++) { const q = Math.pow((i + r()) / n, o.bias ?? 1), y = lerp(o.y0(t), o.y1(t), q), a = i * 2.399 + r() * 0.8, L = o.len(t, q) * (0.75 + r() * 0.5), tr = t.r * (1 - (y / (t.h || 36)) * 0.75) * 0.7; A.push(t.x + Math.sin(a) * tr, t.y + y, t.z + Math.cos(a) * tr, a); Bb.push(L, o.pitch(q) + (r() - 0.5) * 0.25, r(), 0); }
    }
    return M.mesh(M.instanced(boughGeo(), A.length / 4, { aA: new Float32Array(A), aB: new Float32Array(Bb) }), M.boughMat(tex));
  };
  M.boughTexture = boughTexture; M.trunkGeo = trunkGeo;
  M.trunkMat = () => M.mat({ uniforms: { uMoss: { value: 1 } }, vs: TRUNK_VS, fs: M.barkFS });
  M.makeTrunks = (trees, seeds, mat) => { const g = new THREE.Group(); seeds.forEach((sd, k) => { const L = trees.filter((_, i) => i % seeds.length === k), A = [], Bb = []; for (const t of L) { A.push(t.x, t.y, t.z, t.a); Bb.push(t.r, t.sy || 1, t.a, 0); } g.add(M.mesh(M.instanced(trunkGeo(sd), L.length, { aA: new Float32Array(A), aB: new Float32Array(Bb) }), mat)); }); return g; };

  // Drifting motes that always surround the camera.
  M.motes = (n, box, size, color, seed) => {
    const r = M.rng(seed), P = new Float32Array(n * 3), Q = new Float32Array(n * 4); for (let i = 0; i < n; i++) { P.set([r(), r(), r()], i * 3); Q.set([r(), r(), r(), r()], i * 4); }
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(P, 3)); g.setAttribute('aR', new THREE.BufferAttribute(Q, 4));
    const pts = new THREE.Points(g, M.mat({
      transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, uniforms: { uBox: { value: V3(...box) }, uSize: { value: size }, uCol: { value: V3(...color) }, uPx: M.uPx, uAmt: { value: 1 }, uSelf: { value: 1 } },
      vs: /* glsl */ `attribute vec4 aR; uniform vec3 uBox; uniform float uSize,uPx; varying float vA; varying vec3 vP; void main(){ vec3 drift=vec3(.12,.05,.07)*uClock*(.4+aR.x)+vec3(sin(uClock*.5+aR.y*40.),sin(uClock*.37+aR.z*40.),cos(uClock*.43+aR.x*40.))*.5; vec3 p=position*uBox+drift; p=mod(p-cameraPosition,uBox)-uBox*.5; vP=p+cameraPosition; vec4 v=viewMatrix*vec4(vP,1.); vec3 e=abs(p)/(uBox*.5); vA=(1.-smoothstep(.75,1.,max(e.x,max(e.y,e.z))))*pow(.5+.5*sin(uClock*(.6+aR.w*1.6)+aR.x*60.),3.)*smoothstep(.25,.9,-v.z); gl_Position=projectionMatrix*v; gl_PointSize=max(1.6,uSize*(.5+aR.y)*uPx/-v.z); }`,
      fs: /* glsl */ `uniform vec3 uCol; uniform float uAmt,uSelf; varying float vA; varying vec3 vP; void main(){ float d=length(gl_PointCoord-.5)*2.; float a=pow(sat(1.-d),2.2); vec3 L=uAntP-vP; vec3 c=uCol*uSelf+(antlerLight(dot(L,L))*antlerShadow(vP)*.5+uMoonC*moonGobo(vP)*.35); gl_FragColor=vec4(c*a*vA*uAmt,1.); }`,
    }));
    pts.frustumCulled = false; pts.matrixAutoUpdate = false; pts.renderOrder = 20; return pts;
  };
  M.uPx = { value: 1000 };

  // ---------- the set ----------
  // o.clear: [[x,z,r]..] places kept free of trees for the camera. o.log: where the fallen trunk lies.
  M.buildForest = (o) => {
    const root = new THREE.Group(), r = M.rng(2024), Y = M.forestY, trees = [];
    const sky = o.sky, ok = (x, z, gap, pd) => (Math.abs((x - sky[0]) * sky[3] - (z - sky[1]) * sky[2]) > sky[5] || (x - sky[0]) * sky[2] + (z - sky[1]) * sky[3] < 2 || (x - sky[0]) * sky[2] + (z - sky[1]) * sky[3] > sky[4]) && Math.abs(z - M.pathZ(x)) > pd && trees.every((t) => Math.hypot(t.x - x, t.z - z) > gap + t.r) && o.clear.every(([a, b, c]) => Math.hypot(a - x, b - z) > c);
    for (const [x, z, rr] of o.plant) trees.push({ x, z, r: rr });
    for (let i = 0; i < 6000 && trees.length < 190; i++) { const x = lerp(-80, 85, r()), z = (r() - 0.5) * 110, big = r(); if (ok(x, z, 2.7 + big * 2.2, 2.9 + big)) trees.push({ x, z, r: 0.34 + big * big * 0.85 }); }
    for (const t of trees) { t.y = Y(t.x, t.z) - 0.05; t.a = r() * TAU; t.sy = lerp(0.7, 1.15, t.r) * (0.9 + r() * 0.25); }
    root.add(M.makeTrunks(trees, [3, 11, 29, 47], M.trunkMat()));
    const tex = boughTexture();
    root.add(M.makeBoughs(trees, { per: (t) => (Math.abs((t.x - o.sky[0]) * o.sky[3] - (t.z - o.sky[1]) * o.sky[2]) < 8 && t.x < o.sky[0] ? 9 : 30), y0: () => 6.5, y1: () => 27, len: (t, q) => lerp(4.8, 3, q), pitch: () => -0.22, bias: 1.2 }, 8, tex));

    // ground
    const GX = 420, GZ = 280, g = new THREE.PlaneGeometry(172, 114, GX, GZ); g.rotateX(-Math.PI / 2); g.translate(2, 0, 0);
    const gp = g.attributes.position; for (let i = 0; i < gp.count; i++) gp.setY(i, Y(gp.getX(i), gp.getZ(i))); g.computeVertexNormals();
    root.add(M.mesh(g, M.mat({
      uniforms: { uStag: { value: V3(0, 0, 0) }, uStagF: { value: V3(1, 0, 0) } },
      vs: /* glsl */ `varying vec3 vP,vN; void main(){ vP=position; vN=normal; gl_Position=projectionMatrix*viewMatrix*vec4(position,1.); }`,
      fs: /* glsl */ `uniform vec4 uHoof[14]; uniform vec3 uStag,uStagF; varying vec3 vP,vN;
      float H(vec3 p){ return texture(uNoise,p*.6).r*.5+(1.-texture(uNoise,p*.85).b)*.4+texture(uNoise,p*2.4).a*.22; }
      void main(){ vec3 N=normalize(vN),V=normalize(cameraPosition-vP); float far=sat(length(vP-cameraPosition)/22.); float h=H(vP); N=bumpN(vP,N,h,H(vP+dFdx(vP)),H(vP+dFdy(vP)),mix(.12,.02,far));
        float m=smoothstep(.36,.62,texture(uNoise,vP*.12).r*.7+texture(uNoise,vP*.55).g*.3); vec3 litter=mix(vec3(.035,.024,.016),vec3(.13,.082,.045),texture(uNoise,vP*1.9).b*.9), moss=mix(vec3(.018,.032,.012),vec3(.075,.11,.034),texture(uNoise,vP*2.9).a);
        vec3 alb=mix(litter,moss,m); vec2 q=vP.xz-uStag.xz; vec2 f=normalize(uStagF.xz+1e-5); q=vec2(dot(q,f),dot(q,vec2(-f.y,f.x))); float ao=1.-.72*exp(-dot(q*vec2(.95,2.3),q*vec2(.95,2.3))*1.1)*exp(-max(0.,uStag.y-vP.y-1.2)*1.4);
        vec3 glow=vec3(0.);
        for(int i=0;i<14;i++){ vec3 e=vP-vec3(uHoof[i].x,vP.y,uHoof[i].y); float d=length(e), a=uT-uHoof[i].z; if(a<0.||a>5.) continue; float R=a*1.25; ao*=1.-.55*exp(-d*d*160.)*exp(-a*1.5);
          glow+=(exp(-pow((d-R)*9.,2.))*exp(-a*2.6)*.9+exp(-d*d*14.)*exp(-a*1.3)*.55)*uHoof[i].w*(.35+1.3*texture(uNoise,vP*1.7).a)*.62; }
        vec3 c=shade(vP,N,V,alb,.18,.12,(.45+.55*h))*ao+vec3(1.,.74,.44)*glow*(.085+alb*1.3);
        gl_FragColor=vec4(aerial(c,vP),1.); }`,
    })));
    root.children[root.children.length - 1].material.uniforms.uHoof = U.uHoof;
    const groundU = root.children[root.children.length - 1].material.uniforms;

    // scatter helper
    const scatter = (n, spread, size, minPath, seed, sizeV = 0.6, lowSide = 1) => {
      const q = M.rng(seed), A = [], Bb = [];
      for (let i = 0; i < n * 3 && A.length < n * 4; i++) {
        const x = lerp(-72, 80, q()), d = (minPath + Math.pow(q(), 1.7) * spread) * (q() < 0.5 ? -1 : 1), z = M.pathZ(x) + d; if (M.noise(x * 0.3, z * 0.3, seed) < -0.12) continue; const near = d > 0 && d < 7.5 && x < 40 ? lowSide : 1; if (near < 1 && q() < 0.45) continue;
        if (o.clearLow.some(([a, b, c]) => Math.hypot(a - x, b - z) < c) || trees.some((t) => Math.abs(t.x - x) < t.r * 1.3 && Math.hypot(t.x - x, t.z - z) < t.r * 1.3)) continue;
        A.push(x, Y(x, z) - 0.02, z, q() * TAU); Bb.push(size * near * (1 - sizeV * 0.5 + sizeV * q()), q(), q(), q());
      }
      return { aA: new Float32Array(A), aB: new Float32Array(Bb), n: A.length / 4 };
    };
    const fern = leafMat(['.018,.042,.014', '.055,.085,.022'], { sway: 0.05 }), grass = leafMat(['.022,.045,.014', '.07,.085,.03'], { sway: 0.09 });
    for (const [sd, n] of [[1, 420], [2, 420], [3, 420]]) { const s = scatter(n, 17, 0.95, 1.25, sd * 31, 0.6, 0.5); root.add(M.mesh(M.instanced(fernGeo(sd), s.n, s), fern)); }
    for (const [sd, n] of [[1, 5200], [2, 5200]]) { const s = scatter(n, 11, 1, 0.15, sd * 77, 0.9); root.add(M.mesh(M.instanced(grassGeo(sd), s.n, s), grass)); }

    { // fallen leaves, in drifts
      const q = M.rng(313), P = [], N = [], W = [], one = new THREE.BufferGeometry(); M.petalShape(one); const src = one.attributes.position, ix = one.index.array, v = V3(), nn = V3(), m = new THREE.Matrix4(), e = new THREE.Euler();
      for (let k = 0; k < 16; k++) { const a = q() * TAU, d = 0.62 * Math.sqrt(q()), sz = 0.022 + q() * 0.026; m.makeRotationFromEuler(e.set((q() - 0.5) * 0.9, q() * TAU, (q() - 0.5) * 0.9)); nn.set(0, 1, 0).transformDirection(m); for (const i of ix) { v.fromBufferAttribute(src, i).multiplyScalar(sz).applyMatrix4(m); P.push(v.x + Math.cos(a) * d, v.y + 0.028, v.z + Math.sin(a) * d); N.push(nn.x, nn.y, nn.z); W.push(0.25 + 0.75 * ((k % 5) / 4)); } }
      const lg = new THREE.BufferGeometry(); lg.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); lg.setAttribute('normal', new THREE.Float32BufferAttribute(N, 3)); lg.setAttribute('aW', new THREE.Float32BufferAttribute(W, 1));
      const s = scatter(2600, 8, 1, 0, 717, 0.5); root.add(M.mesh(M.instanced(lg, s.n, s), leafMat(['.055,.032,.018', '.15,.078,.030'], { sway: 0 })));
    }

    // mossy stones, and the fallen giant he leaps
    { const s = scatter(120, 13, 0.34, 1.5, 555, 1.6), ico = new THREE.IcosahedronGeometry(1, 4), p = ico.attributes.position; for (let i = 0; i < p.count; i++) { const v = V3(p.getX(i), p.getY(i), p.getZ(i)), k = 1 + 0.55 * M.fbm(v.x * 1.1, v.y * 1.1, v.z * 1.1, 3); p.setXYZ(i, v.x * k * 1.25, v.y * k * 0.72, v.z * k); } ico.computeVertexNormals(); const Bb = s.aB; for (let i = 0; i < s.n; i++) { Bb[i * 4 + 1] = Bb[i * 4]; } const m = M.trunkMat(); m.uniforms.uMoss.value = 1.25; root.add(M.mesh(M.instanced(ico, s.n, s), m)); }
    if (o.log) {
      const { x, r: lr } = o.log, z = M.pathZ(x), sink = new M.TubeSink(), pts = [], rad = [], N = 40;
      for (let i = 0; i <= N; i++) { const q = i / N - 0.88; pts.push(V3(x + q * 2.6 + 0.12 * Math.sin(q * 9), Math.max(Y(x, z), Y(x + q * 2.6, z + q * 15)) + lr * 0.62 + 0.04 * Math.sin(q * 23), z + q * 15)); rad.push(lr * (0.72 + 0.34 * i / N) * (1 + 0.05 * Math.sin(i * 1.3) + 0.035 * Math.sin(i * 2.9))); }
      sink.add(pts, rad, rad, 22); const rr = M.rng(99);
      for (let k = 0; k < 9; k++) { const c = pts[4 + k * 4], a = rr() * TAU, d = V3(Math.cos(a), Math.abs(Math.sin(a)) + 0.2, (rr() - 0.5)).normalize(); if (Math.abs(c.z - z) < 1.6 || c.z > z) continue; const L = 0.5 + rr() * 1.1, e = M.curve([c, c.clone().addScaledVector(d, L * 0.6), c.clone().addScaledVector(d, L).add(V3(0.1, 0.1, 0.12))], 8); sink.add(e, e.map((_, i) => lerp(0.1, 0.02, i / 8)), e.map(() => 1), 6); }
      const lg = sink.build(), lm = M.mat({ uniforms: { uMoss: { value: 0.9 } }, vs: /* glsl */ `varying vec3 vP,vN,vB; varying float vS; void main(){ vP=position; vN=normal; vB=position.xzy; vS=1.; gl_Position=projectionMatrix*viewMatrix*vec4(position,1.); }`, fs: M.barkFS });
      root.add(M.mesh(lg, lm));
    }

    // foxfire: small cold lights at the feet of trees, the forest's own colour against his
    {
      const prof = [[0.0, 0], [0.13, 0], [0.09, 0.35], [0.085, 0.75], [0.1, 0.86], [0.42, 0.8], [0.5, 0.86], [0.44, 1.02], [0.26, 1.16], [0.0, 1.22]].map(([a, b]) => new THREE.Vector2(a, b)), lg = new THREE.LatheGeometry(prof, 12), A = [], Bb = [], q = M.rng(31);
      for (const t of trees) { if (Math.abs(t.z - M.pathZ(t.x)) > 13 || q() < 0.35) continue; const c = 3 + Math.floor(q() * 7), a0 = q() * TAU; for (let i = 0; i < c; i++) { const a = a0 + (q() - 0.5) * 1.1, d = t.r * (1.25 + q() * 0.7), x = t.x + Math.cos(a) * d, z = t.z + Math.sin(a) * d; A.push(x, Y(x, z) - 0.01, z, q() * TAU); Bb.push(0.045 + q() * q() * 0.12, q(), q(), 0); } }
      root.add(M.mesh(M.instanced(lg, A.length / 4, { aA: new Float32Array(A), aB: new Float32Array(Bb) }), M.mat({
        vs: /* glsl */ `attribute vec4 aA,aB; varying vec3 vP,vN; varying vec2 vK; void main(){ vec3 p=position*aB.x; p.xz+=vec2(cos(aA.w),sin(aA.w))*p.y*p.y*3.; vP=p+aA.xyz; vN=normal; vK=vec2(position.y,aB.y); gl_Position=projectionMatrix*viewMatrix*vec4(vP,1.); }`,
        fs: /* glsl */ `varying vec3 vP,vN; varying vec2 vK; void main(){ vec3 N=normalize(vN),V=normalize(cameraPosition-vP); vec3 g=mix(vec3(.05,.42,.42),vec3(.1,.3,.55),vK.y); float cap=smoothstep(.76,.9,vK.x); float p=.7+.3*sin(uClock*.8+vK.y*20.); vec3 c=shade(vP,N,V,vec3(.25,.3,.3),.4,.6,.7)+g*p*(cap*(.28+.5*pow(1.-sat(dot(N,V)),2.))+(1.-cap)*.2*smoothstep(.2,.8,vK.x)); gl_FragColor=vec4(aerial(c,vP),1.); }`,
      })));
    }
    const motes = M.motes(900, [22, 9, 22], 0.02, [0.05, 0.16, 0.17], 3); root.add(motes);
    return { root, trees, groundU, motes };
  };
})(window.MS);
