/* ───────────────────────────────────────────────────────────────────────────
   core.js: maths, seeded noise, shared uniforms and the lighting model.

   Everything in the film is lit by two lights only: the stag's antlers and the
   moon. Both use the same GLSL below, so bark, moss, fur, water and mist agree
   with each other.

   Tree shadows use a trick instead of shadow maps. Trunks are near-vertical
   cylinders, so for each light one 1D "polar" row (angle → distance of the
   nearest trunk) is enough to shadow any point in the forest, including points
   in mid-air, which is what makes the light shafts sweep through the mist.
   ─────────────────────────────────────────────────────────────────────────── */

const TAU = Math.PI * 2;
const clamp = (x, a = 0, b = 1) => (x < a ? a : x > b ? b : x);
const lerp = (a, b, t) => a + (b - a) * t;
const sstep = (a, b, x) => { const t = clamp((x - a) / (b - a)); return t * t * (3 - 2 * t); };
const smoother = (a, b, x) => { const t = clamp((x - a) / (b - a)); return t * t * t * (t * (t * 6 - 15) + 10); };
const pulse = (a, b, c, d, x) => sstep(a, b, x) * (1 - sstep(c, d, x));
const fract = x => x - Math.floor(x);

function makeRng(seed) {
  let s = seed >>> 0;
  const r = () => {
    s = (s + 0x6d2b79f5) >>> 0;
    let t = s;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
  r.range = (a, b) => a + (b - a) * r();
  r.sign = () => (r() < 0.5 ? -1 : 1);
  return r;
}

/* Gradient noise. `px`/`py` make it tile, for textures. */
const Perm = (() => {
  const r = makeRng(7), p = Array.from({ length: 256 }, (_, i) => i);
  for (let i = 255; i > 0; i--) { const j = (r() * (i + 1)) | 0; [p[i], p[j]] = [p[j], p[i]]; }
  return Uint8Array.from({ length: 512 }, (_, i) => p[i & 255]);
})();
function noise2(x, y, px = 256, py = 256) {
  const xi = Math.floor(x), yi = Math.floor(y), xf = x - xi, yf = y - yi;
  const w = (v, p) => ((v % p) + p) % p;
  const g = (ix, iy, dx, dy) => {
    const a = (Perm[Perm[w(ix, px) & 255] + (w(iy, py) & 255)] / 256) * TAU;
    return Math.cos(a) * dx + Math.sin(a) * dy;
  };
  const u = xf * xf * xf * (xf * (xf * 6 - 15) + 10), v = yf * yf * yf * (yf * (yf * 6 - 15) + 10);
  return 1.5 * lerp(
    lerp(g(xi, yi, xf, yf), g(xi + 1, yi, xf - 1, yf), u),
    lerp(g(xi, yi + 1, xf, yf - 1), g(xi + 1, yi + 1, xf - 1, yf - 1), u), v);
}
function fbm2(x, y, oct = 4, px = 256, py = 256) {
  let a = 0.5, s = 0;
  for (let i = 0; i < oct; i++) { s += a * noise2(x, y, px, py); x *= 2; y *= 2; px *= 2; py *= 2; a *= 0.5; }
  return s;
}
/* Smooth 1D wander, for hand-held camera, ears and breathing. */
const wander = (t, seed = 0) => noise2(t, seed * 17.31 + 0.5) * 0.7 + noise2(t * 2.3, seed * 9.7 + 40.5) * 0.3;

/* Keyframes [[time, value], …] through a Catmull-Rom Hermite; values may be arrays. */
function kf(keys, t) {
  const n = keys.length;
  if (t <= keys[0][0]) return keys[0][1];
  if (t >= keys[n - 1][0]) return keys[n - 1][1];
  let i = 0;
  while (t > keys[i + 1][0]) i++;
  const [t0, a] = keys[i], [t1, b] = keys[i + 1], h = t1 - t0, u = (t - t0) / h;
  const u2 = u * u, u3 = u2 * u;
  const h00 = 2 * u3 - 3 * u2 + 1, h10 = u3 - 2 * u2 + u, h01 = -2 * u3 + 3 * u2, h11 = u3 - u2;
  const one = (va, vb, vp, vn) => {
    const ma = i > 0 ? (vb - vp) / (t1 - keys[i - 1][0]) : 0;
    const mb = i < n - 2 ? (vn - va) / (keys[i + 2][0] - t0) : 0;
    return h00 * va + h10 * h * ma + h01 * vb + h11 * h * mb;
  };
  const p = i > 0 ? keys[i - 1][1] : a, q = i < n - 2 ? keys[i + 2][1] : b;
  return Array.isArray(a) ? a.map((v, k) => one(v, b[k], p[k], q[k])) : one(a, b, p, q);
}

/* ── Shared uniforms ─────────────────────────────────────────────────────── */
const POLAR_N = 2048, STEPS_N = 14;
let U = null;
function initUniforms() {
  const v3 = (x = 0, y = 0, z = 0) => ({ value: new THREE.Vector3(x, y, z) });
  const v4 = (x = 0, y = 0, z = 0, w = 0) => ({ value: new THREE.Vector4(x, y, z, w) });
  const polar = new THREE.DataTexture(new Float32Array(POLAR_N * 2), POLAR_N, 2, THREE.RedFormat, THREE.FloatType);
  polar.wrapS = THREE.RepeatWrapping;
  polar.magFilter = polar.minFilter = THREE.NearestFilter;
  U = {
    uTime: { value: 0 },
    uStagP: v3(0, 2, 0), uStagC: v3(),           // antler light
    uMoonP: v3(0, -14, -14), uMoonC: v3(),       // moon light
    uMoonR: { value: 12 },
    uBodyA: v3(), uBodyB: v3(),                  // the stag's body, for its soft shadow
    uAmbT: v3(), uAmbB: v3(), uFogC: v3(),
    uFog: v4(0.018, 0.12, 0, 0),                 // density, height falloff, ground mist, -
    uWake: v4(0, 0, 0, 0),                       // centre x, z, radius, strength
    uSteps: { value: Array.from({ length: STEPS_N }, () => new THREE.Vector4(0, 0, -99, 0)) },
    uClip: { value: 0 },                         // 1 while drawing the lake's reflection
    uPxH: { value: 800 },
    uFocus: v4(10, 0, 0, 0),                     // focus distance, aperture
    uWind: { value: 1 },
    uPolar: { value: polar }, uNoise: { value: null },
  };
}

/* Fill both polar rows from the list of trunks {x, z, r}. */
function updatePolar(trunks) {
  const d = U.uPolar.value.image.data;
  d.fill(1e5);
  [U.uStagP.value, U.uMoonP.value].forEach((L, row) => {
    const reach = row ? 210 : 55;
    for (const t of trunks) {
      const dx = t.x - L.x, dz = t.z - L.z, D = Math.hypot(dx, dz);
      if (D > reach || D < t.r * 1.05) continue;
      const c = (Math.atan2(dz, dx) / TAU + 0.5) * POLAR_N, h = (Math.asin(t.r / D) / TAU) * POLAR_N;
      for (let i = Math.floor(c - h + 0.5); i < c + h - 0.5 + 1e-6; i++) {
        const k = row * POLAR_N + (((i % POLAR_N) + POLAR_N) % POLAR_N);
        if (D < d[k]) d[k] = D;
      }
    }
  });
  U.uPolar.value.needsUpdate = true;
}

/* ── GLSL shared by every material ───────────────────────────────────────── */
const GLSL_COMMON = /* glsl */`
uniform float uTime, uMoonR, uClip, uWind, uPxH;
uniform vec3 uStagP, uStagC, uMoonP, uMoonC, uAmbT, uAmbB, uFogC, uBodyA, uBodyB;
uniform vec4 uFog, uWake, uFocus;
uniform vec4 uSteps[${STEPS_N}];
uniform sampler2D uPolar, uNoise;
#define PI 3.14159265
float hash1(float n){ return fract(sin(n*127.1)*43758.5453); }
float hash2(vec2 p){ p=fract(p*vec2(123.34,456.21)); p+=dot(p,p+45.32); return fract(p.x*p.y); }
float hash3(vec3 p){ p=fract(p*.1031); p+=dot(p,p.zyx+31.32); return fract((p.x+p.y)*p.z); }
float sat(float x){ return clamp(x,0.,1.); }

// 1 = lit, 0 = behind a trunk. 'soft' is the penumbra, in radians.
float polarShadow(vec3 P, vec3 L, float row, float soft){
  vec2 d=P.xz-L.xz; float D=length(d), a=atan(d.y,d.x)/(2.*PI)+.5, s=0.;
  for(int i=-2;i<=2;i++){
    float b=texture2D(uPolar,vec2(a+float(i)*soft*.0796,row)).r;
    float hy=mix(L.y,P.y,min(b/D,1.));            // height at which the ray passes the trunk
    s+=(D>b+.12 && hy<24.)?0.:1.;
  }
  return s*.2;
}
// One tap, for marching through mist where the jitter does the softening.
float polarShadow1(vec3 P, vec3 L, float row){
  vec2 d=P.xz-L.xz; float D=length(d), b=texture2D(uPolar,vec2(atan(d.y,d.x)/(2.*PI)+.5,row)).r;
  return (D>b+.12 && mix(L.y,P.y,min(b/D,1.))<24.)?0.:1.;
}
// How much of the antler light the stag's own body blocks.
float bodyShadow(vec3 P, vec3 L){
  vec3 d1=L-P, d2=uBodyB-uBodyA, r=P-uBodyA;
  float a=dot(d1,d1), e=dot(d2,d2), f=dot(d2,r), c=dot(d1,r), b=dot(d1,d2), dn=max(a*e-b*b,1e-4);
  float s=sat((b*f-c*e)/dn), t=sat((b*s+f)/e); s=sat((b*t-c)/a);
  return smoothstep(.12,.55,length(P+d1*s-uBodyA-d2*t));
}
#ifndef STAG_K
#define STAG_K 1.
#endif
// ivory at the source, cooling through lavender to moon-teal as it travels
vec3 stagTint(float d2){ return mix(mix(vec3(1.),vec3(.50,.74,1.30),smoothstep(.5,26.,d2)),vec3(.13,.68,1.10),smoothstep(12.,110.,d2)); }
float stagFall(float d2){ return 1./(1.+d2*.22)*smoothstep(3000.,300.,d2); }
float moonFall(vec3 P){ float d=max(length(uMoonP-P)-uMoonR,0.); return 1./(1.+d*d*.0006); }

vec3 lit(vec3 P, vec3 N, vec3 V, vec3 alb, float wrap, float trans, float spec, float gloss){
  vec3 c=alb*mix(uAmbB,uAmbT,N.y*.5+.5);
  vec3 L=uStagP-P; float d2=dot(L,L);
  if(uStagC.x+uStagC.z>.001 && d2<3000.){
    L*=inversesqrt(d2);
    float nl=dot(N,L), sh=1.;
    #ifndef CARRIES_LIGHT
      sh=polarShadow(P,uStagP,.25,.012);
    #endif
    #ifdef BODY_SHADOW
      sh*=bodyShadow(P,uStagP);
    #endif
    float sp=spec*pow(max(dot(N,normalize(L+V)),0.),gloss);
    c+=uStagC*stagTint(d2)*(STAG_K*stagFall(d2)*sh)*(alb*(max(nl+wrap,0.)/(1.+wrap)+trans*max(-nl,0.))+sp*sat(nl*4.));
  }
  if(uMoonC.x+uMoonC.z>.001){
    L=normalize(uMoonP-P);
    float nl=dot(N,L), sh=polarShadow(P,uMoonP,.75,.03);
    #ifdef BODY_SHADOW
      sh*=bodyShadow(P,P+L*6.);
    #endif
    float sp=spec*pow(max(dot(N,normalize(L+V)),0.),gloss);
    float back=trans*(max(-nl,0.)+1.6*pow(max(dot(-L,V),0.),6.));
    c+=uMoonC*moonFall(P)*sh*(alb*(max(nl+wrap,0.)/(1.+wrap)+back)+sp*sat(nl*4.));
  }
  return c;
}

// Height fog, plus the closed-form glow of each light in the mist along the view ray.
float airlight(vec3 ro, vec3 rd, float t, vec3 L, float soft){
  vec3 q=ro-L; float b=dot(rd,q), h=sqrt(max(dot(q,q)-b*b,0.)+soft);
  return (atan((t+b)/h)-atan(b/h))/h;
}
float fogAmount(vec3 ro, vec3 P){
  float t=length(P-ro), dy=(P.y-ro.y)/max(t,.01), k=uFog.y;
  float f=abs(dy)>1e-3 ? (exp(-max(ro.y,-2.)*k)-exp(-max(P.y,-2.)*k))/(dy*k) : t*exp(-max(ro.y,-2.)*k);
  return 1.-exp(-uFog.x*(f+t*.12));
}
vec3 applyFog(vec3 c, vec3 P){
  vec3 rd=P-cameraPosition; float t=length(rd); rd/=t;
  float f=fogAmount(cameraPosition,P);
  vec3 fc=uFogC+uMoonC*.05*pow(max(dot(rd,normalize(uMoonP-cameraPosition)),0.),3.);
  vec3 o=mix(c,fc,f);
  o+=uStagC*vec3(.62,.86,.98)*airlight(cameraPosition,rd,t,uStagP,.5)*uFog.x*.07;
  return o;
}
// 0 = asleep, 1 = awake: the wave of light that crosses the forest once the moon is free.
float wakeAt(vec3 P, out float front){
  float d=uWake.z-distance(P.xz,uWake.xy)+ (texture2D(uNoise,P.xz*.02).r-.5)*9.;
  front=uWake.w*exp(-d*d*.02)*step(.01,uWake.z);
  return uWake.w*smoothstep(0.,14.,d);
}
// Light left by the hooves: x = ring + pool of light, y = how far a flower here has opened.
vec2 hoofGlow(vec3 P){
  float g=0., o=0.;
  for(int i=0;i<${STEPS_N};i++){
    vec4 s=uSteps[i]; float a=uTime-s.z; if(a<0.||s.w<=0.) continue;
    float d=distance(P.xz,s.xy); if(d>3.) continue;
    float r=1.5*(1.-exp(-a*1.7));
    g+=s.w*(exp(-abs(d-r)*9.)*exp(-a*1.5)*1.4+exp(-d*d*7.)*exp(-a*.55));
    o=max(o,s.w*smoothstep(d*.55,d*.55+1.1,a)*smoothstep(1.7,.5,d));
  }
  return vec2(g,o);
}
`;

/* A ShaderMaterial wired to the shared uniforms. */
function filmMaterial({ vs, fs, uniforms = {}, defines = {}, ...rest }) {
  return new THREE.ShaderMaterial({
    uniforms: { ...U, ...uniforms }, defines,
    vertexShader: GLSL_COMMON + vs, fragmentShader: GLSL_COMMON + fs, ...rest,
  });
}

/* ── Procedural textures ─────────────────────────────────────────────────── */
function dataTexture(n, fill, { h = n, srgb = false } = {}) {
  const d = new Uint8Array(n * h * 4);
  for (let y = 0; y < h; y++) for (let x = 0; x < n; x++) {
    const c = fill(x, y), i = (y * n + x) * 4;
    for (let k = 0; k < 4; k++) d[i + k] = clamp(c[k]) * 255;
  }
  const t = new THREE.DataTexture(d, n, h, THREE.RGBAFormat);
  t.wrapS = t.wrapT = THREE.RepeatWrapping;
  t.magFilter = THREE.LinearFilter; t.minFilter = THREE.LinearMipmapLinearFilter;
  t.generateMipmaps = true; t.anisotropy = 4; t.needsUpdate = true;
  return t;
}
/* R soft fbm · G ridged · B finer fbm · A white noise */
function makeNoiseTexture() {
  const n = 256, r = makeRng(3);
  return dataTexture(n, (x, y) => {
    const u = x / n, v = y / n;
    const a = fbm2(u * 6, v * 6, 5, 6, 6), b = 1 - Math.abs(fbm2(u * 9 + 3, v * 9, 4, 9, 9)) * 2.6, c = fbm2(u * 22, v * 22 + 5, 3, 22, 22);
    return [a * 0.9 + 0.5, b, c * 0.9 + 0.5, r()];
  });
}
/* Turn a height function into R = height, GB = normal.xy, A = extra */
function heightTexture(n, height, strength, extra) {
  const H = new Float32Array(n * n);
  for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) H[y * n + x] = height(x / n, y / n);
  const at = (x, y) => H[((y + n) % n) * n + ((x + n) % n)];
  return dataTexture(n, (x, y) => {
    const dx = (at(x + 1, y) - at(x - 1, y)) * strength, dy = (at(x, y + 1) - at(x, y - 1)) * strength;
    const l = Math.hypot(dx, dy, 1);
    return [at(x, y), -dx / l * 0.5 + 0.5, -dy / l * 0.5 + 0.5, extra ? extra(x / n, y / n, at(x, y)) : 1];
  });
}
function makeBarkTexture() {
  return heightTexture(512, (u, v) => {
    const wx = fbm2(u * 6, v * 3, 3, 6, 3) * 0.10, wy = fbm2(u * 5 + 9, v * 4, 2, 5, 4) * 0.06;
    const a = 1 - Math.abs(noise2((u + wx) * 14, (v + wy) * 3, 14, 3)) * 2.2;
    const b = 1 - Math.abs(noise2((u + wx) * 28, (v + wy) * 7 + 3, 28, 7)) * 2.0;
    const c = fbm2(u * 40, v * 20, 3, 40, 20);
    return clamp(1 - (Math.pow(clamp(a), 3) * 0.75 + Math.pow(clamp(b), 3) * 0.35) + c * 0.22);
  }, 5);
}
function canvasTexture(w, h, draw) {
  const c = document.createElement('canvas'); c.width = w; c.height = h;
  draw(c.getContext('2d'), w, h);
  const t = new THREE.CanvasTexture(c);
  t.generateMipmaps = true; t.minFilter = THREE.LinearMipmapLinearFilter; t.anisotropy = 4;
  t.colorSpace = THREE.NoColorSpace;
  return t;
}

/* ── A tiny mesh builder used by trees, antlers and plants ───────────────── */
class MeshBuilder {
  constructor() { this.p = []; this.n = []; this.uv = []; this.x = []; this.i = []; }
  get count() { return this.p.length / 3; }
  vert(p, n, u, v, x = [0, 0, 0, 0]) {
    this.p.push(p[0], p[1], p[2]); this.n.push(n[0], n[1], n[2]); this.uv.push(u, v); this.x.push(...x);
    return this.count - 1;
  }
  quad(a, b, c, d) { this.i.push(a, b, c, a, c, d); }
  /* Sweep a circle along points; `extra(t, k)` returns the 4 custom values. */
  tube(pts, radii, seg, { uvU = 1, uvV = 1, extra = () => [0, 0, 0, 0], shape = null, cap = true } = {}) {
    const n = pts.length, T = new THREE.Vector3(), N = new THREE.Vector3(), B = new THREE.Vector3(), q = new THREE.Vector3();
    const P = pts.map(p => (p.isVector3 ? p : new THREE.Vector3(...p)));
    T.subVectors(P[1], P[0]).normalize();
    N.set(1, 0, 0); if (Math.abs(T.x) > 0.8) N.set(0, 0, 1);
    N.addScaledVector(T, -N.dot(T)).normalize();
    let len = 0; const base = this.count;
    for (let k = 0; k < n; k++) {
      T.subVectors(P[Math.min(k + 1, n - 1)], P[Math.max(k - 1, 0)]).normalize();
      N.addScaledVector(T, -N.dot(T)).normalize(); B.crossVectors(T, N);
      if (k) len += P[k].distanceTo(P[k - 1]);
      for (let j = 0; j <= seg; j++) {
        const a = (j / seg) * TAU, c = Math.cos(a), s = Math.sin(a), r = radii[k] * (shape ? shape(a, k / (n - 1), len) : 1);
        q.copy(N).multiplyScalar(c).addScaledVector(B, s);
        this.vert([P[k].x + q.x * r, P[k].y + q.y * r, P[k].z + q.z * r], [q.x, q.y, q.z], (j / seg) * uvU, len * uvV, extra(k / (n - 1), k));
      }
    }
    const w = seg + 1;
    for (let k = 0; k < n - 1; k++) for (let j = 0; j < seg; j++) {
      const a = base + k * w + j; this.quad(a, a + 1, a + w + 1, a + w);
    }
    if (cap) {
      const e = P[n - 1], c = this.vert([e.x, e.y, e.z], [T.x, T.y, T.z], 0.5, len * uvV, extra(1, n - 1)), o = base + (n - 1) * w;
      for (let j = 0; j < seg; j++) this.i.push(o + j, o + j + 1, c);
    }
    return this;
  }
  build({ smooth = false, extraName = 'aX' } = {}) {
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.Float32BufferAttribute(this.p, 3));
    g.setAttribute('normal', new THREE.Float32BufferAttribute(this.n, 3));
    g.setAttribute('uv', new THREE.Float32BufferAttribute(this.uv, 2));
    g.setAttribute(extraName, new THREE.Float32BufferAttribute(this.x, 4));
    g.setIndex(this.i);
    if (smooth) g.computeVertexNormals();
    return g;
  }
}
/* Points along a Catmull-Rom curve. */
const spline = (pts, n) => new THREE.CatmullRomCurve3(pts.map(p => new THREE.Vector3(...p)), false, 'centripetal').getPoints(n);
