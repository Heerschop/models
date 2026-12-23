// core.js: maths, deterministic noise, keyframe tracks, and the one lighting model every surface shares.
// Everything in the film is a pure function of time, so any frame can be scrubbed to directly.
window.MS = {};
(function (M) {
  'use strict';

  // ---------- maths ----------
  const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
  const lerp = (a, b, t) => a + (b - a) * t;
  const smooth = (a, b, x) => { const t = clamp((x - a) / (b - a)); return t * t * (3 - 2 * t); };
  const smoother = (a, b, x) => { const t = clamp((x - a) / (b - a)); return t * t * t * (t * (t * 6 - 15) + 10); };
  const bump = (a, b, c, d, x) => smooth(a, b, x) * (1 - smooth(c, d, x));
  const fract = (x) => x - Math.floor(x);
  Object.assign(M, { clamp, lerp, smooth, smoother, bump, fract });

  M.rng = (seed) => {
    let a = seed >>> 0;
    return () => {
      a = (a + 0x6d2b79f5) | 0;
      let t = Math.imul(a ^ (a >>> 15), 1 | a);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  };

  // Gradient noise on a lattice; `wrap` makes it tile (used for the 3D noise texture).
  const G = new Float32Array(4096 * 3);
  (() => {
    const r = M.rng(9176);
    for (let i = 0; i < 4096; i++) {
      const z = r() * 2 - 1, a = r() * 6.28318, s = Math.sqrt(1 - z * z);
      G[i * 3] = s * Math.cos(a); G[i * 3 + 1] = s * Math.sin(a); G[i * 3 + 2] = z;
    }
  })();
  const hash = (x, y, z) => {
    let h = Math.imul(x, 374761393) ^ Math.imul(y, 668265263) ^ Math.imul(z, 1440662683);
    h = Math.imul(h ^ (h >>> 13), 1274126177);
    return (h ^ (h >>> 16)) & 4095;
  };
  const fade = (t) => t * t * t * (t * (t * 6 - 15) + 10);
  M.noise = (x, y, z = 0, wrap = 0) => {
    const xi = Math.floor(x), yi = Math.floor(y), zi = Math.floor(z);
    const xf = x - xi, yf = y - yi, zf = z - zi, u = fade(xf), v = fade(yf), w = fade(zf);
    let out = 0;
    for (let i = 0; i < 8; i++) {
      const dx = i & 1, dy = (i >> 1) & 1, dz = i >> 2;
      let X = xi + dx, Y = yi + dy, Z = zi + dz;
      if (wrap) { X = ((X % wrap) + wrap) % wrap; Y = ((Y % wrap) + wrap) % wrap; Z = ((Z % wrap) + wrap) % wrap; }
      const g = hash(X, Y, Z) * 3;
      const d = G[g] * (xf - dx) + G[g + 1] * (yf - dy) + G[g + 2] * (zf - dz);
      out += d * (dx ? u : 1 - u) * (dy ? v : 1 - v) * (dz ? w : 1 - w);
    }
    return out * 1.5;
  };
  M.fbm = (x, y, z = 0, oct = 4) => {
    let s = 0, a = 0.5;
    for (let i = 0; i < oct; i++) { s += a * M.noise(x, y, z); x *= 2.03; y *= 2.03; z *= 2.03; a *= 0.5; }
    return s;
  };

  // Keyframe track with monotone cubic interpolation: eases in and out, never overshoots a key.
  // keys: [[time, value | [values]], ...]
  M.track = (keys) => {
    const n = keys.length, arr = Array.isArray(keys[0][1]), dim = arr ? keys[0][1].length : 1;
    const T = keys.map((k) => k[0]), V = keys.map((k) => (arr ? k[1] : [k[1]]));
    const m = V.map(() => new Array(dim).fill(0));
    for (let c = 0; c < dim; c++)
      for (let i = 1; i < n - 1; i++) {
        const h0 = T[i] - T[i - 1], h1 = T[i + 1] - T[i];
        const d0 = (V[i][c] - V[i - 1][c]) / h0, d1 = (V[i + 1][c] - V[i][c]) / h1;
        m[i][c] = d0 * d1 <= 0 ? 0 : (3 * (h0 + h1)) / ((2 * h1 + h0) / d0 + (h1 + 2 * h0) / d1);
      }
    return (t) => {
      if (n === 1 || t <= T[0]) return arr ? V[0].slice() : V[0][0];
      if (t >= T[n - 1]) return arr ? V[n - 1].slice() : V[n - 1][0];
      let i = 0; while (t > T[i + 1]) i++;
      const h = T[i + 1] - T[i], u = (t - T[i]) / h, u2 = u * u, u3 = u2 * u, out = [];
      for (let c = 0; c < dim; c++)
        out.push((2 * u3 - 3 * u2 + 1) * V[i][c] + (u3 - 2 * u2 + u) * h * m[i][c] + (3 * u2 - 2 * u3) * V[i + 1][c] + (u3 - u2) * h * m[i + 1][c]);
      return arr ? out : out[0];
    };
  };

  // ---------- 3D noise texture: r,g = smooth fbm, b = cellular, a = fine fbm ----------
  function makeNoiseTexture() {
    const N = 64, data = new Uint8Array(N * N * N * 4), r = M.rng(41), pts = [];
    const C = 8;
    for (let i = 0; i < C * C * C; i++) pts.push([r(), r(), r()]);
    let o = 0;
    for (let z = 0; z < N; z++) for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) {
      const u = x / N, v = y / N, w = z / N;
      const a = M.noise(u * 4, v * 4, w * 4, 4) * 0.55 + M.noise(u * 8, v * 8, w * 8, 8) * 0.28 + M.noise(u * 16, v * 16, w * 16, 16) * 0.17;
      const b = M.noise(u * 5 + 9, v * 5 + 3, w * 5 + 7, 5) * 0.6 + M.noise(u * 10, v * 10, w * 10, 10) * 0.4;
      const cx = Math.floor(u * C), cy = Math.floor(v * C), cz = Math.floor(w * C);
      let best = 9;
      for (let k = -1; k <= 1; k++) for (let j = -1; j <= 1; j++) for (let i = -1; i <= 1; i++) {
        const X = (cx + i + C) % C, Y = (cy + j + C) % C, Z = (cz + k + C) % C, q = pts[(Z * C + Y) * C + X];
        const dx = cx + i + q[0] - u * C, dy = cy + j + q[1] - v * C, dz = cz + k + q[2] - w * C;
        best = Math.min(best, dx * dx + dy * dy + dz * dz);
      }
      const f = M.noise(u * 16 + 4, v * 16, w * 16, 16) * 0.6 + M.noise(u * 32, v * 32, w * 32, 32) * 0.4;
      data[o++] = clamp(0.5 + a * 0.95) * 255; data[o++] = clamp(0.5 + b * 0.9) * 255;
      data[o++] = clamp(Math.sqrt(best)) * 255; data[o++] = clamp(0.5 + f * 0.9) * 255;
    }
    const t = new THREE.Data3DTexture(data, N, N, N);
    t.format = THREE.RGBAFormat; t.minFilter = THREE.LinearMipmapLinearFilter; t.magFilter = THREE.LinearFilter;
    t.wrapS = t.wrapT = t.wrapR = THREE.RepeatWrapping; t.generateMipmaps = true; t.needsUpdate = true;
    return t;
  }

  // ---------- shared uniforms ----------
  const V3 = (x = 0, y = 0, z = 0) => new THREE.Vector3(x, y, z);
  M.V3 = V3;
  const POLAR = 2048;
  const polarData = new Float32Array(POLAR).fill(1e4);
  const polarTex = new THREE.DataTexture(polarData, POLAR, 1, THREE.RedFormat, THREE.FloatType);
  polarTex.minFilter = polarTex.magFilter = THREE.NearestFilter; polarTex.wrapS = THREE.RepeatWrapping; polarTex.needsUpdate = true;

  const HOOFS = (M.HOOFS = 14);
  const U = (M.U = {
    uT: { value: 0 },            // scene time (slowed during slow motion)
    uClock: { value: 0 },        // film time
    uAntP: { value: V3(0, 3, 0) }, uAntC: { value: V3(1, 1, 1) },   // the antler light
    uPolar: { value: polarTex }, uPolarOn: { value: 1 },            // radial shadow map of tree trunks around it
    uMoonD: { value: V3(0, 0.4, -1).normalize() }, uMoonC: { value: V3() },
    uGobo: { value: 0 }, uFront: { value: 1e4 },                    // moonbeams through the canopy, and how far they have reached
    uAmbS: { value: V3(0.01, 0.02, 0.03) }, uAmbG: { value: V3(0.004, 0.008, 0.008) },
    uWave: { value: new THREE.Vector4(0, 0, -100, 0) }, uWaveC: { value: V3(1, 0.9, 0.7) },
    uAir: { value: new THREE.Vector4(0.02, 0.03, 0.04, 0) },        // aerial perspective colour, density
    uHoof: { value: Array.from({ length: HOOFS }, () => new THREE.Vector4(0, 0, -99, 0)) },
    uNoise: { value: makeNoiseTexture() },
  });

  // ---------- shared GLSL ----------
  M.GLSL = /* glsl */ `
  precision highp float; precision highp sampler3D;
  uniform float uT,uClock,uPolarOn,uGobo,uFront; uniform vec3 uAntP,uAntC,uMoonD,uMoonC,uAmbS,uAmbG,uWaveC; uniform vec4 uWave,uAir;
  uniform sampler2D uPolar; uniform sampler3D uNoise;
  #define PI 3.14159265
  #define sat(x) clamp(x,0.,1.)
  float hash11(float p){ p=fract(p*.1031); p*=p+33.33; p*=p+p; return fract(p); }
  float hash12(vec2 p){ vec3 q=fract(vec3(p.xyx)*.1031); q+=dot(q,q.yzx+33.33); return fract((q.x+q.y)*q.z); }
  vec3 hash33(vec3 p){ p=fract(p*vec3(.1031,.1030,.0973)); p+=dot(p,p.yxz+33.33); return fract((p.xxy+p.yxx)*p.zyx); }
  mat2 rot(float a){ float c=cos(a),s=sin(a); return mat2(c,-s,s,c); }

  // Trunks are vertical columns, so occlusion of the antler light is a 2D problem: one row of texels
  // holding the distance to the nearest trunk per compass bearing gives soft shadows AND volumetric shafts.
  float antlerShadow(vec3 p){
    if(uPolarOn<.5) return 1.;
    vec2 d=p.xz-uAntP.xz; float r=length(d), a=atan(d.y,d.x)/(2.*PI)+.5;
    float near=1e4, lit=0.;
    for(int i=0;i<5;i++) near=min(near,texture2D(uPolar,vec2(a+(float(i)-2.)*.0035,.5)).r);
    float w=clamp(.32*(1./max(near,.6)-1./max(r,.7)),.0006,.05)/(2.*PI);
    for(int i=0;i<7;i++) lit+=step(r,texture2D(uPolar,vec2(a+(float(i)-3.)*w*.36,.5)).r);
    return lit/7.;
  }
  vec3 antlerLight(float r2){ return uAntC*(1./(r2+.9)+.009/(1.+.010*r2)); }

  // Moonbeams: a pattern of gaps in the canopy, projected along the moon's direction.
  float moonGobo(vec3 p){
    if(uGobo<.001) return 1.;
    vec3 a=normalize(cross(uMoonD,vec3(.31,.0,.95))), b=cross(a,uMoonD);
    vec2 q=vec2(dot(p,a),dot(p,b));
    float n=textureLod(uNoise,vec3(q*.055,.37),0.).r*.7+textureLod(uNoise,vec3(q*.17,.7),0.).g*.3;
    float reach=smoothstep(0.,7.,uFront-p.x);
    return mix(1.,smoothstep(.53,.64,n)*reach,uGobo);
  }
  float waveAt(vec3 p){ // the wall of light that leaves the lake
    float d=length(p.xz-uWave.xy)-uWave.z; return uWave.w*(exp(-d*d*.05)+.35*exp(-abs(d)*.09)*step(d,0.));
  }
  // Diffuse with adjustable wrap plus a translucency term, for leaves, moss and fur.
  vec3 shade(vec3 P,vec3 N,vec3 V,vec3 alb,float wrap,float trans,float ao){
    vec3 L=uAntP-P; float r2=dot(L,L); L/=sqrt(r2);
    float nl=dot(N,L);
    float dif=sat((nl+wrap)/(1.+wrap)), back=trans*pow(sat(dot(-L,V)),3.)*1.6+trans*sat(-nl)*.6;
    vec3 c=antlerLight(r2)*(dif+back)*antlerShadow(P);
    float ml=dot(N,uMoonD);
    float md=sat((ml+wrap)/(1.+wrap))+trans*pow(sat(dot(-uMoonD,V)),4.)*1.5;
    c+=uMoonC*md*moonGobo(P);
    c+=mix(uAmbG,uAmbS,N.y*.5+.5)*ao;
    c+=uWaveC*waveAt(P)*(.35+.65*sat(N.y*.5+.5));
    return c*alb;
  }
  float specTerm(vec3 N,vec3 V,vec3 L,float p){ return pow(sat(dot(N,normalize(V+L))),p)*(p+8.)/25.; }
  vec3 aerial(vec3 c,vec3 P){
    float d=length(P-cameraPosition); float f=1.-exp(-d*uAir.w*exp(-max(P.y,0.)*.018));
    float g=pow(sat(dot(normalize(P-cameraPosition),uMoonD)),6.);
    return mix(c,uAir.rgb+uMoonC*.055*g,f);
  }
  `;

  // Fragment-only: perturbs a normal from a height field sampled at this pixel and its two neighbours.
  const FRAG = /* glsl */ `
  vec3 bumpN(vec3 P,vec3 N,float h0,float hx,float hy,float k){
    vec3 dx=dFdx(P),dy=dFdy(P),r1=cross(dy,N),r2=cross(N,dx); float det=dot(dx,r1);
    return normalize(abs(det)*N-k*sign(det)*((hx-h0)*r1+(hy-h0)*r2)+1e-9*N);
  }
  `;

  // Every material shares the uniforms above and outputs linear HDR.
  M.mat = (o) => new THREE.ShaderMaterial({
    side: o.side ?? THREE.FrontSide, transparent: !!o.transparent, depthWrite: o.depthWrite ?? true, depthTest: o.depthTest ?? true,
    blending: o.blending ?? THREE.NormalBlending, alphaToCoverage: !!o.a2c, defines: o.defines || {},
    uniforms: { ...U, ...(o.uniforms || {}) },
    vertexShader: M.GLSL + o.vs, fragmentShader: M.GLSL + FRAG + o.fs, toneMapped: false,
  });

  // ---------- the radial shadow map ----------
  // trunks: [{x, z, r}]
  M.updatePolar = (trunks, lx, lz) => {
    polarData.fill(1e4);
    for (const t of trunks) {
      const dx = t.x - lx, dz = t.z - lz, d = Math.hypot(dx, dz);
      if (d < t.r * 1.05 || d > 70) continue;
      const a = (Math.atan2(dz, dx) / (2 * Math.PI) + 0.5) * POLAR, w = (Math.asin(Math.min(0.98, t.r / d)) / (2 * Math.PI)) * POLAR;
      for (let i = Math.floor(a - w); i <= a + w; i++) {
        const k = ((i % POLAR) + POLAR) % POLAR;
        if (d < polarData[k]) polarData[k] = d;
      }
    }
    polarTex.needsUpdate = true;
  };

  // ---------- geometry helpers ----------
  // Sweeps a tube through points; returns raw arrays so many tubes can share one buffer.
  M.TubeSink = class {
    constructor(extra = 1) { this.p = []; this.n = []; this.g = []; this.i = []; this.extra = extra; this.count = 0; }
    // pts: Vector3[], rad: number[], g: number[] (per-ring growth parameter)
    add(pts, rad, g, sides = 6, cap = true) {
      const n = pts.length, T = V3(), Nn = V3(), B = V3(), prev = V3(), base = this.count, d = V3();
      for (let k = 0; k < n; k++) {
        T.subVectors(pts[Math.min(n - 1, k + 1)], pts[Math.max(0, k - 1)]).normalize();
        if (k === 0) { Nn.set(Math.abs(T.y) < 0.9 ? 0 : 1, Math.abs(T.y) < 0.9 ? 1 : 0, 0).cross(T).normalize(); }
        else { Nn.copy(prev).addScaledVector(T, -prev.dot(T)).normalize(); }
        prev.copy(Nn); B.crossVectors(T, Nn);
        for (let s = 0; s < sides; s++) {
          const a = (s / sides) * Math.PI * 2;
          d.copy(Nn).multiplyScalar(Math.cos(a)).addScaledVector(B, Math.sin(a));
          this.p.push(pts[k].x + d.x * rad[k], pts[k].y + d.y * rad[k], pts[k].z + d.z * rad[k]);
          this.n.push(d.x, d.y, d.z); this.g.push(g[k], rad[k]); this.count++;
        }
        if (k) for (let s = 0; s < sides; s++) {
          const a = base + (k - 1) * sides + s, b = base + (k - 1) * sides + ((s + 1) % sides), c = a + sides, e = b + sides;
          this.i.push(a, b, c, b, e, c);
        }
      }
      if (cap) { // close the tip
        const c = this.count++; const q = pts[n - 1]; this.p.push(q.x, q.y, q.z); this.n.push(T.x, T.y, T.z); this.g.push(g[n - 1], 0);
        for (let s = 0; s < sides; s++) this.i.push(base + (n - 1) * sides + s, base + (n - 1) * sides + ((s + 1) % sides), c);
      }
    }
    build() {
      const g = new THREE.BufferGeometry();
      g.setAttribute('position', new THREE.Float32BufferAttribute(this.p, 3));
      g.setAttribute('normal', new THREE.Float32BufferAttribute(this.n, 3));
      g.setAttribute('aG', new THREE.Float32BufferAttribute(this.g, 2));
      g.setIndex(this.i);
      return g;
    }
  };
  M.curve = (pts, n) => new THREE.CatmullRomCurve3(pts, false, 'centripetal').getPoints(n);

  // Instanced geometry from a base geometry plus per-instance float attributes.
  M.instanced = (base, count, attrs) => {
    const g = new THREE.InstancedBufferGeometry();
    g.index = base.index; for (const k in base.attributes) g.setAttribute(k, base.attributes[k]);
    for (const k in attrs) if (ArrayBuffer.isView(attrs[k])) g.setAttribute(k, new THREE.InstancedBufferAttribute(attrs[k], attrs[k].length / count));
    g.instanceCount = count;
    return g;
  };
  M.mesh = (geo, mat, order = 0) => { const m = new THREE.Mesh(geo, mat); m.frustumCulled = false; m.renderOrder = order; m.matrixAutoUpdate = false; return m; };
})(window.MS);
