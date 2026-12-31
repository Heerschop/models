// Shared building blocks: geometry helpers, materials, props, shaders.
import * as THREE from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import * as T from './tex.js';

export const TIME = { value: 0 };
export const PSCALE = { value: 800 };
export const WISP = { value: new THREE.Vector3(0, -100, 0) };
export const V = (x = 0, y = 0, z = 0) => new THREE.Vector3(x, y, z);
const v2 = (s) => new THREE.Vector2(s, s);
export const clamp01 = (v) => Math.min(1, Math.max(0, v));
export const smooth = (a, b, v) => { const k = clamp01((v - a) / (b - a)); return k * k * (3 - 2 * k); };
export const lerp = (a, b, t) => a + (b - a) * t;

export const NOISE = /* glsl */`
float hash12(vec2 p){ vec3 p3 = fract(vec3(p.xyx) * .1031); p3 += dot(p3, p3.yzx + 33.33); return fract((p3.x + p3.y) * p3.z); }
float hash13(vec3 p3){ p3 = fract(p3 * .1031); p3 += dot(p3, p3.zyx + 31.32); return fract((p3.x + p3.y) * p3.z); }
float vnoise(vec2 p){ vec2 i=floor(p), f=fract(p); vec2 u=f*f*(3.-2.*f); return mix(mix(hash12(i),hash12(i+vec2(1,0)),u.x), mix(hash12(i+vec2(0,1)),hash12(i+vec2(1,1)),u.x), u.y); }
float vnoise3(vec3 p){ vec3 i=floor(p), f=fract(p); vec3 u=f*f*(3.-2.*f);
  return mix(mix(mix(hash13(i),hash13(i+vec3(1,0,0)),u.x), mix(hash13(i+vec3(0,1,0)),hash13(i+vec3(1,1,0)),u.x),u.y),
             mix(mix(hash13(i+vec3(0,0,1)),hash13(i+vec3(1,0,1)),u.x), mix(hash13(i+vec3(0,1,1)),hash13(i+vec3(1,1,1)),u.x),u.y), u.z); }
float fbm(vec2 p){ float v=0., a=.5; for(int i=0;i<5;i++){ v+=a*vnoise(p); p=p*2.03+vec2(17.1,9.3); a*=.5; } return v/0.96875; }
float fbm3(vec3 p){ float v=0., a=.5; for(int i=0;i<4;i++){ v+=a*vnoise3(p); p=p*2.03+vec3(17.1,9.3,4.7); a*=.5; } return v/0.9375; }
`;

// ---------------- geometry ----------------
export function merge(geos) {
  const anyNon = geos.some(g => !g.index);
  const list = geos.map(g => {
    let h = anyNon && g.index ? g.toNonIndexed() : g;
    for (const k of Object.keys(h.attributes)) if (!['position', 'normal', 'uv'].includes(k)) h.deleteAttribute(k);
    if (!h.attributes.uv) h.setAttribute('uv', new THREE.BufferAttribute(new Float32Array(h.attributes.position.count * 2), 2));
    if (!h.attributes.normal) h.computeVertexNormals();
    return h;
  });
  return mergeGeometries(list, false);
}

export function box(w, h, d) {
  const g = new THREE.BoxGeometry(w, h, d), uv = g.attributes.uv;
  const dims = [[d, h], [d, h], [w, d], [w, d], [w, h], [w, h]];
  for (let f = 0; f < 6; f++) for (let k = 0; k < 4; k++) { const i = f * 4 + k; uv.setXY(i, uv.getX(i) * dims[f][0], uv.getY(i) * dims[f][1]); }
  return g;
}
export function plane(w, h, sx = 1, sy = 1) {
  const g = new THREE.PlaneGeometry(w, h, sx, sy), uv = g.attributes.uv;
  for (let i = 0; i < uv.count; i++) uv.setXY(i, uv.getX(i) * w, uv.getY(i) * h);
  return g;
}
export function cyl(rt, rb, h, seg = 16, open = false) {
  const g = new THREE.CylinderGeometry(rt, rb, h, seg, 1, open), uv = g.attributes.uv, c = Math.PI * 2 * Math.max(rt, rb);
  for (let i = 0; i < uv.count; i++) uv.setXY(i, uv.getX(i) * c, uv.getY(i) * h);
  return g;
}
export function lathe(pts, seg = 24) {
  const g = new THREE.LatheGeometry(pts.map(p => new THREE.Vector2(p[0], p[1])), seg), uv = g.attributes.uv;
  const r = Math.max(...pts.map(p => p[0])) * Math.PI * 2, h = Math.max(...pts.map(p => p[1])) - Math.min(...pts.map(p => p[1]));
  for (let i = 0; i < uv.count; i++) uv.setXY(i, uv.getX(i) * r, uv.getY(i) * h);
  return g;
}
export function mk(geo, material, { x = 0, y = 0, z = 0, rx = 0, ry = 0, rz = 0, s = 1, cast = true, recv = true } = {}) {
  const m = new THREE.Mesh(geo, material); m.position.set(x, y, z); m.rotation.set(rx, ry, rz);
  if (s !== 1) Array.isArray(s) ? m.scale.set(...s) : m.scale.setScalar(s);
  m.castShadow = cast; m.receiveShadow = recv; return m;
}
export function placed(geo, { x = 0, y = 0, z = 0, rx = 0, ry = 0, rz = 0, s = 1 } = {}) {
  const m = new THREE.Matrix4().compose(V(x, y, z), new THREE.Quaternion().setFromEuler(new THREE.Euler(rx, ry, rz)), Array.isArray(s) ? V(...s) : V(s, s, s));
  return geo.clone().applyMatrix4(m);
}

export function archPath(cx, sill, w, h) {
  const p = new THREE.Path(), r = w / 2, top = sill + h - r;
  p.moveTo(cx - r, sill); p.lineTo(cx + r, sill); p.lineTo(cx + r, top); p.absarc(cx, top, r, 0, Math.PI, false); p.lineTo(cx - r, sill);
  return p;
}
export function rectPath(cx, y0, w, h) { const p = new THREE.Path(); p.moveTo(cx - w / 2, y0); p.lineTo(cx + w / 2, y0); p.lineTo(cx + w / 2, y0 + h); p.lineTo(cx - w / 2, y0 + h); p.closePath(); return p; }
export function circlePath(cx, cy, r) { const p = new THREE.Path(); p.absarc(cx, cy, r, 0, Math.PI * 2, false); return p; }

// wall in XY (x along the wall, y up), extruded +z by depth. doors cut from the bottom edge.
export function wall(len, h, depth, holes = [], doors = []) {
  const s = new THREE.Shape(); s.moveTo(-len / 2, 0);
  for (const d of [...doors].sort((a, b) => a.cx - b.cx)) {
    const r = d.w / 2; s.lineTo(d.cx - r, 0);
    if (d.arch) { s.lineTo(d.cx - r, d.h - r); s.absarc(d.cx, d.h - r, r, Math.PI, 0, true); } else { s.lineTo(d.cx - r, d.h); s.lineTo(d.cx + r, d.h); }
    s.lineTo(d.cx + r, 0);
  }
  s.lineTo(len / 2, 0); s.lineTo(len / 2, h); s.lineTo(-len / 2, h); s.closePath();
  s.holes.push(...holes);
  return new THREE.ExtrudeGeometry(s, { depth, bevelEnabled: false, curveSegments: 20 });
}

export function moulding(profile, len) {
  const s = new THREE.Shape(); profile.forEach(([a, b], i) => i ? s.lineTo(a, b) : s.moveTo(a, b)); s.closePath();
  const g = new THREE.ExtrudeGeometry(s, { depth: len, bevelEnabled: false, curveSegments: 4 }); g.translate(0, 0, -len / 2); return g;
}
export const CORNICE = [[0, 0], [0.42, 0], [0.42, -0.06], [0.34, -0.1], [0.3, -0.2], [0.18, -0.24], [0.14, -0.34], [0.05, -0.38], [0.04, -0.5], [0, -0.5]];
export const RAIL = [[0, 0], [0.05, 0], [0.07, 0.025], [0.05, 0.06], [0, 0.06]];
export const BASE = [[0, 0], [0.04, 0], [0.04, 0.16], [0.025, 0.2], [0, 0.22]];

export function surface(nu, nv, fn, uvScale = [1, 1]) {
  const pos = new Float32Array((nu + 1) * (nv + 1) * 3), uv = new Float32Array((nu + 1) * (nv + 1) * 2), idx = [], o = V();
  for (let j = 0; j <= nv; j++) for (let i = 0; i <= nu; i++) {
    const k = j * (nu + 1) + i; fn(i / nu, j / nv, o); pos.set([o.x, o.y, o.z], k * 3); uv.set([i / nu * uvScale[0], j / nv * uvScale[1]], k * 2);
    if (i < nu && j < nv) { const a = k, b = k + 1, c = k + nu + 1, d = c + 1; idx.push(a, c, b, b, c, d); }
  }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(pos, 3)); g.setAttribute('uv', new THREE.BufferAttribute(uv, 2)); g.setIndex(idx); g.computeVertexNormals();
  return g;
}

// ---------------- materials ----------------
const C = {};
const once = (k, f) => C[k] || (C[k] = f());
const std = (o) => new THREE.MeshStandardMaterial(o);
const fromPack = (t, o = {}) => std({ map: t.map, normalMap: t.normal, roughnessMap: t.rough, roughness: 1, ...o });
function grime(seed = 61, tint = [255, 255, 255]) {
  const f = T.field(256, { seed, scale: 4, oct: 5 });
  const c = T.fieldCanvas(f, 256, v => { const k = 0.45 + 0.55 * Math.min(1, Math.max(0, (v - 0.25) * 2)); return tint.map(t => t * k); });
  return T.tex(c, { rep: 0.8 });
}
export const mat = {
  marble: () => once('marble', () => fromPack(T.marble(), { normalScale: v2(0.3), envMapIntensity: 1.3 })),
  marbleWhite: () => once('marbleW', () => fromPack(T.marble({ seed: 25, checker: false, rep: 3 }), { normalScale: v2(0.2) })),
  floor: () => once('floor', () => fromPack(T.wood({ seed: 3, tone: [86, 58, 38] }), { normalScale: v2(0.6) })),
  parquet: () => once('parquet', () => fromPack(T.wood({ seed: 4, rows: 12, tone: [118, 80, 50], polish: 0.24, rep: 2.0, dirt: 0.35 }), { normalScale: v2(0.4), envMapIntensity: 1.5 })),
  boards: () => once('boards', () => fromPack(T.wood({ seed: 5, rows: 6, tone: [96, 82, 66], tv: 0.3, polish: 0.8, rep: 2.6, dirt: 0.8 }), { normalScale: v2(0.8) })),
  wainscot: () => once('wains', () => fromPack(T.panels({}), { normalScale: v2(0.7) })),
  darkwood: () => once('dw', () => fromPack(T.wood({ seed: 7, rows: 4, tone: [54, 33, 21], polish: 0.4, rep: 1.2, gap: 0, dirt: 0.3 }), { normalScale: v2(0.3) })),
  wallGreen: () => once('wg', () => fromPack(T.wallpaper({ base: '#26342b', ink: '#4c5c42', seed: 3 }), { normalScale: v2(0.45) })),
  wallRed: () => once('wr', () => fromPack(T.wallpaper({ base: '#401b1d', ink: '#66322d', seed: 5, peel: 5 }), { normalScale: v2(0.45) })),
  wallRose: () => once('wro', () => fromPack(T.wallpaper({ base: '#5e504f', ink: '#7a6a66', seed: 7, peel: 4 }), { normalScale: v2(0.45) })),
  plaster: () => once('pl', () => fromPack(T.plaster({}))),
  plasterDark: () => once('pld', () => fromPack(T.plaster({ seed: 9, base: [98, 92, 84], cracks: 14 }))),
  paint: () => once('paint', () => fromPack(T.plaster({ seed: 17, base: [206, 198, 182], cracks: 3, size: 256, rep: 1 }))),
  stone: () => once('st', () => fromPack(T.stone({}))),
  slate: () => once('sl', () => fromPack(T.slate({}), { normalScale: v2(0.8) })),
  bark: () => once('bk', () => fromPack(T.bark({}))),
  ground: () => once('gr', () => fromPack(T.ground({}))),
  gravel: () => once('gv', () => fromPack(T.gravel({}))),
  carpet: () => once('cp', () => fromPack(T.carpet({}))),
  cloth: () => once('cl', () => fromPack(T.cloth({}), { side: THREE.DoubleSide })),
  gold: () => once('gold', () => std({ color: 0xb08a40, map: grime(61, [255, 240, 200]), metalness: 1, roughness: 0.36, envMapIntensity: 1.4 })),
  brass: () => once('brass', () => std({ color: 0x9a7848, map: grime(62, [255, 235, 200]), metalness: 1, roughness: 0.42, envMapIntensity: 1.3 })),
  iron: () => once('iron', () => std({ color: 0x1b1b1e, metalness: 0.85, roughness: 0.55 })),
  wax: () => once('wax', () => std({ color: 0xece2cb, roughness: 0.5, emissive: 0x3a2008, emissiveIntensity: 0.25 })),
  lacquer: () => once('lq', () => std({ color: 0x050505, roughness: 0.1, metalness: 0, envMapIntensity: 2.0 })),
  black: () => once('black', () => std({ color: 0x000000, roughness: 1 })),
  ivory: () => once('ivory', () => std({ color: 0xe8e0cc, roughness: 0.35 })),
  ebony: () => once('ebony', () => std({ color: 0x0a0908, roughness: 0.3 })),
  crystal: () => once('cr', () => std({ color: 0xffffff, metalness: 0.7, roughness: 0.03, envMapIntensity: 4, emissive: 0x334455, emissiveIntensity: 0.25 })),
  glass: () => once('gl', () => std({ color: 0x8898a8, metalness: 0.3, roughness: 0.06, transparent: true, opacity: 0.16, depthWrite: false, envMapIntensity: 2 })),
};

// ---------------- light props ----------------
const FLAME_GEO = new THREE.PlaneGeometry(1, 1);
const FLAME_VS = `uniform vec2 uSize; varying vec2 vUv;
void main(){ vUv = uv; vec4 mv = modelViewMatrix * vec4(0.,0.,0.,1.); mv.xy += (uv - vec2(0.5, 0.12)) * uSize; gl_Position = projectionMatrix * mv; }`;
const FLAME_FS = NOISE + `uniform float uTime, uSeed, uI; uniform vec2 uSize; varying vec2 vUv;
void main(){
  vec2 p = (vUv - vec2(0.5, 0.12)) * uSize;
  float t = uTime + uSeed * 17.0;
  float fl = vnoise(vec2(t * 2.7, uSeed * 9.0));
  float H = 0.056 * (0.8 + 0.32 * fl);
  float y = p.y / H;
  float x = p.x / 0.0125;
  x += (sin(y * 5.0 - t * 9.0) * 0.12 + (fl - 0.5) * 0.6) * y * y;
  float yy = clamp(y, 0.0, 1.0);
  float w = pow(sin(3.14159 * pow(yy, 0.6)), 0.8) + 0.001;
  float body = smoothstep(w, w * 0.25, abs(x)) * step(0.0, y) * step(y, 1.0);
  float inner = smoothstep(w * 0.55, 0.0, abs(x)) * smoothstep(0.8, 0.1, y);
  vec3 col = mix(vec3(1.0, 0.3, 0.05), vec3(1.0, 0.7, 0.3), body);
  col = mix(col, vec3(1.0, 0.95, 0.85), inner);
  col = mix(col, vec3(0.25, 0.4, 1.0), smoothstep(0.22, 0.0, y) * 0.7);
  vec2 hc = p - vec2(0.0, H * 0.45);
  float halo = exp(-dot(hc, hc) / 0.0006) * 0.3;
  gl_FragColor = vec4((col * body * 7.0 + vec3(1.0, 0.5, 0.18) * halo) * uI, 1.0);
}`;
export function flame(seed = Math.random()) {
  const m = new THREE.Mesh(FLAME_GEO, new THREE.ShaderMaterial({
    uniforms: { uTime: TIME, uSeed: { value: seed }, uI: { value: 1 }, uSize: { value: new THREE.Vector2(0.1, 0.14) } },
    vertexShader: FLAME_VS, fragmentShader: FLAME_FS, blending: THREE.AdditiveBlending, depthWrite: false, transparent: true,
  }));
  m.renderOrder = 5; return m;
}
export function flick(t, seed = 0) { return 0.8 + 0.14 * T.noise3(t * 3.1, seed * 13.7, 0.5) + 0.06 * Math.sin(t * 23.7 + seed * 3); }
export function candleLight(intensity = 1.2, color = 0xffa257) { return new THREE.PointLight(color, intensity, 0, 2); }

export function candle({ h = 0.18, r = 0.02, lit = true, seed = Math.random() } = {}) {
  const g = new THREE.Group();
  g.add(mk(cyl(r * 0.92, r, h, 14), mat.wax(), { y: h / 2 }));
  g.add(mk(lathe([[0, 0], [r * 1.15, 0], [r * 1.05, 0.012], [r * 0.95, 0.02], [0, 0.02]], 12), mat.wax(), { y: h - 0.02, cast: false }));
  g.add(mk(cyl(0.0016, 0.0016, 0.012, 4), mat.black(), { y: h + 0.006, cast: false }));
  let f = null; if (lit) { f = flame(seed); f.position.y = h + 0.003; g.add(f); }
  return { group: g, flame: f, top: h };
}

export function candelabra({ lit = true, seed = 1, arms = true } = {}) {
  const g = new THREE.Group(), flames = [];
  g.add(mk(lathe([[0, 0], [0.09, 0], [0.09, 0.015], [0.05, 0.03], [0.025, 0.06], [0.02, 0.24], [0.034, 0.26], [0.02, 0.29], [0, 0.3]], 18), mat.brass()));
  const spots = arms ? [[-0.15, 0.27], [0, 0.31], [0.15, 0.27]] : [[0, 0.31]];
  if (arms) {
    const cur = new THREE.CatmullRomCurve3([V(-0.15, 0.27, 0), V(-0.12, 0.2, 0), V(0, 0.22, 0), V(0.12, 0.2, 0), V(0.15, 0.27, 0)]);
    g.add(mk(new THREE.TubeGeometry(cur, 24, 0.008, 6), mat.brass()));
  }
  spots.forEach(([x, y], i) => {
    g.add(mk(lathe([[0, 0], [0.012, 0], [0.026, 0.02], [0.03, 0.03], [0, 0.03]], 12), mat.brass(), { x, y }));
    const c = candle({ h: 0.16 + (i % 2) * 0.03, lit, seed: seed * 10 + i }); c.group.position.set(x, y + 0.028, 0); g.add(c.group); if (c.flame) flames.push(c.flame);
  });
  return { group: g, flames };
}

export function sconce({ lit = true, seed = 1 } = {}) {
  const g = new THREE.Group();
  g.add(mk(cyl(0.07, 0.07, 0.016, 18), mat.brass(), { rx: Math.PI / 2, z: 0.008 }));
  g.add(mk(new THREE.TubeGeometry(new THREE.CatmullRomCurve3([V(0, 0, 0.01), V(0, -0.06, 0.08), V(0, -0.02, 0.17), V(0, 0.03, 0.2)]), 20, 0.009, 6), mat.brass()));
  g.add(mk(lathe([[0, 0], [0.014, 0], [0.04, 0.02], [0.044, 0.03], [0, 0.03]], 14), mat.brass(), { y: 0.03, z: 0.2 }));
  const c = candle({ h: 0.14 + (seed % 3) * 0.03, lit, seed }); c.group.position.set(0, 0.058, 0.2); g.add(c.group);
  return { group: g, flame: c.flame, lightPos: V(0, 0.058 + c.top + 0.03, 0.2) };
}

const DECAL_FS = `uniform vec3 uCol; uniform float uI; varying vec2 vUv; void main(){ vec2 p = vUv - 0.5; float a = exp(-dot(p,p) * 18.0); gl_FragColor = vec4(uCol * a * uI, 1.0); }`;
const UV_VS = `varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`;
export function glowDecal(w = 1, h = 1, color = 0xff9a50, intensity = 0.5) {
  const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.ShaderMaterial({ uniforms: { uCol: { value: new THREE.Color(color) }, uI: { value: intensity } }, vertexShader: UV_VS, fragmentShader: DECAL_FS, blending: THREE.AdditiveBlending, depthWrite: false, transparent: true }));
  m.renderOrder = 2; return m;
}

// ---------------- volumetric light ----------------
const BEAM_VS = `attribute float aW; varying vec2 vUv; varying vec3 vW, vN; varying float vWt;
void main(){ vUv = uv; vWt = aW; vec4 w = modelMatrix * vec4(position, 1.0); vW = w.xyz; vN = normalize(mat3(modelMatrix) * normal); gl_Position = projectionMatrix * viewMatrix * w; }`;
const BEAM_FS = NOISE + `uniform vec3 uCol; uniform float uI, uTime; varying vec2 vUv; varying vec3 vW, vN; varying float vWt;
void main(){
  float across = pow(sin(3.14159 * clamp(vUv.x, 0.0, 1.0)), 1.6);
  float along = smoothstep(0.0, 0.05, vUv.y) * pow(1.0 - clamp(vUv.y, 0.0, 1.0), 1.1);
  vec3 vv = cameraPosition - vW; float d = length(vv);
  float face = smoothstep(0.05, 0.55, abs(dot(vN, vv / d)));
  float nearF = smoothstep(0.4, 2.8, d);
  float n = 0.55 + 0.45 * vnoise3(vW * 1.4 + vec3(0.0, -uTime * 0.07, uTime * 0.05));
  n *= 0.8 + 0.2 * vnoise3(vW * 5.0 + vec3(uTime * 0.1, 0.0, 0.0));
  gl_FragColor = vec4(uCol * across * along * face * nearF * n * vWt * uI, 1.0);
}`;
// sheets of light from a window: center, across (half-width vector), up (half-height vector), dir (light direction)
export function beam({ center, across, up, dir, floorY = 0, color = 0x9fb8ff, intensity = 0.25, nv = 4, nh = 3, maxLen = 40 }) {
  const pos = [], uv = [], nrm = [], wt = [];
  const quad = (A, B, w) => {
    const la = Math.min(maxLen, (A.y - floorY) / Math.max(0.05, -dir.y)), lb = Math.min(maxLen, (B.y - floorY) / Math.max(0.05, -dir.y));
    const A2 = A.clone().addScaledVector(dir, la), B2 = B.clone().addScaledVector(dir, lb);
    const n = V().subVectors(B, A).cross(dir).normalize();
    const P = [A, B, B2, A, B2, A2], U = [[0, 0], [1, 0], [1, 1], [0, 0], [1, 1], [0, 1]];
    P.forEach((p, i) => { pos.push(p.x, p.y, p.z); uv.push(...U[i]); nrm.push(n.x, n.y, n.z); wt.push(w); });
  };
  for (let i = 0; i < nv; i++) { const s = -1 + (i + 0.5) / nv * 2; quad(center.clone().addScaledVector(across, s).sub(up), center.clone().addScaledVector(across, s).add(up), 1 - Math.abs(s) * 0.55); }
  for (let j = 0; j < nh; j++) { const s = -1 + (j + 0.5) / nh * 2; quad(center.clone().addScaledVector(up, s).sub(across), center.clone().addScaledVector(up, s).add(across), 0.8 - Math.abs(s) * 0.4); }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
  g.setAttribute('normal', new THREE.Float32BufferAttribute(nrm, 3)); g.setAttribute('aW', new THREE.Float32BufferAttribute(wt, 1));
  const m = new THREE.Mesh(g, new THREE.ShaderMaterial({ uniforms: { uCol: { value: new THREE.Color(color) }, uI: { value: intensity }, uTime: TIME }, vertexShader: BEAM_VS, fragmentShader: BEAM_FS, blending: THREE.AdditiveBlending, depthWrite: false, transparent: true, side: THREE.DoubleSide }));
  m.renderOrder = 3; m.frustumCulled = false;
  const len = (center.y - floorY) / Math.max(0.05, -dir.y);
  m.userData.seg = [center.clone(), center.clone().addScaledVector(dir, Math.min(maxLen, len)), Math.max(across.length(), up.length() * 0.6)];
  return m;
}

const DUST_VS = `attribute vec4 aRnd; uniform float uTime, uScale, uSize, uBase; uniform vec3 uMin, uBox, uWisp; uniform vec3 uA[4]; uniform vec3 uB[4]; uniform float uR[4]; uniform int uN; uniform float uRise;
varying float vB;
void main(){
  vec3 p = uMin + aRnd.xyz * uBox;
  float t = uTime * (0.5 + aRnd.w * 0.7);
  p += vec3(sin(t * 0.13 + aRnd.x * 40.0), sin(t * 0.09 + aRnd.y * 50.0) * 0.6, cos(t * 0.11 + aRnd.z * 30.0)) * 0.4;
  p.y += uTime * uRise * (0.5 + aRnd.w);
  p = uMin + mod(p - uMin, uBox);
  vec4 w = modelMatrix * vec4(p, 1.0);
  float b = uBase;
  for (int i = 0; i < 4; i++) { if (i >= uN) break; vec3 ab = uB[i] - uA[i]; float h = clamp(dot(w.xyz - uA[i], ab) / dot(ab, ab), 0.0, 1.0); float d = length(w.xyz - uA[i] - ab * h); b += smoothstep(uR[i], uR[i] * 0.2, d) * 1.5 * (1.0 - h * 0.5); }
  b += smoothstep(2.4, 0.0, length(w.xyz - uWisp)) * 1.4;
  vec4 mv = viewMatrix * w;
  vB = b * (0.4 + aRnd.w) * (0.65 + 0.35 * sin(uTime * 1.7 + aRnd.x * 100.0)) * smoothstep(0.15, 0.9, -mv.z);
  gl_PointSize = max(1.0, uSize * uScale * (0.5 + aRnd.w) / -mv.z);
  gl_Position = projectionMatrix * mv;
}`;
const DUST_FS = `uniform vec3 uColor; varying float vB; void main(){ float d = length(gl_PointCoord - 0.5); float a = smoothstep(0.5, 0.05, d); gl_FragColor = vec4(uColor * vB * a, 1.0); }`;
export function dust({ min, max, count = 2000, size = 0.012, color = 0xcfd8ff, shafts = [], base = 0.04, rise = 0, seed = 5 }) {
  const R = T.rng(seed), a = new Float32Array(count * 4); for (let i = 0; i < a.length; i++) a[i] = R();
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(new Float32Array(count * 3), 3)); g.setAttribute('aRnd', new THREE.BufferAttribute(a, 4));
  const A = [V(), V(), V(), V()], B = [V(), V(), V(), V()], Rr = [0, 0, 0, 0];
  shafts.slice(0, 4).forEach((s, i) => { A[i].copy(s[0]); B[i].copy(s[1]); Rr[i] = s[2]; });
  const m = new THREE.ShaderMaterial({
    uniforms: { uTime: TIME, uScale: PSCALE, uWisp: WISP, uSize: { value: size }, uBase: { value: base }, uMin: { value: min.clone() }, uBox: { value: V().subVectors(max, min) }, uColor: { value: new THREE.Color(color) }, uA: { value: A }, uB: { value: B }, uR: { value: Rr }, uN: { value: Math.min(4, shafts.length) }, uRise: { value: rise } },
    vertexShader: DUST_VS, fragmentShader: DUST_FS, blending: THREE.AdditiveBlending, depthWrite: false, transparent: true,
  });
  const p = new THREE.Points(g, m); p.frustumCulled = false; p.renderOrder = 4; return p;
}

// ---------------- furniture & props ----------------
export function chandelier({ arms = 8, radius = 1.1, drop = 3, lit = 0, seed = 1 } = {}) {
  const pivot = new THREE.Group(), body = new THREE.Group(), flames = [];
  body.position.y = -drop; pivot.add(body);
  const nL = Math.max(2, Math.floor((drop - 1.0) / 0.06)), links = new THREE.InstancedMesh(new THREE.TorusGeometry(0.035, 0.009, 6, 12), mat.brass(), nL), m4 = new THREE.Matrix4();
  for (let i = 0; i < nL; i++) { m4.makeRotationY(i % 2 ? Math.PI / 2 : 0); m4.setPosition(0, -0.03 - i * 0.06, 0); links.setMatrixAt(i, m4); }
  links.castShadow = true; pivot.add(links);
  body.add(mk(lathe([[0, -0.66], [0.04, -0.6], [0.09, -0.46], [0.06, -0.3], [0.1, -0.12], [0.18, -0.06], [0.16, 0.0], [0.07, 0.15], [0.12, 0.35], [0.09, 0.6], [0.04, 0.8], [0.05, 0.98], [0, 1.0]], 20), mat.brass()));
  const armG = [], cupG = [], beadPos = [], prismPos = [];
  const tier = (n, rad, y0, lit0) => {
    const tips = [];
    for (let i = 0; i < n; i++) {
      const a = i / n * Math.PI * 2 + (y0 > 0 ? Math.PI / n : 0), c = Math.cos(a), s = Math.sin(a), P = (r, y) => V(r * c, y0 + y, r * s);
      armG.push(new THREE.TubeGeometry(new THREE.CatmullRomCurve3([P(0.08, -0.04), P(rad * 0.4, -0.26), P(rad * 0.8, -0.2), P(rad, 0.04)]), 16, 0.016, 6));
      const tip = P(rad, 0.06); tips.push(tip);
      cupG.push(placed(lathe([[0, 0], [0.02, 0], [0.05, 0.03], [0.055, 0.045], [0, 0.045]], 12), { x: tip.x, y: tip.y - 0.02, z: tip.z }));
      const cd = candle({ h: 0.15, lit: i < lit0, seed: seed * 31 + i + y0 * 7 }); cd.group.position.set(tip.x, tip.y + 0.022, tip.z); body.add(cd.group); if (cd.flame) flames.push(cd.flame);
      prismPos.push(P(rad * 0.98, -0.12));
      for (let k = 1; k < 4; k++) beadPos.push(P(rad * (0.25 + k * 0.18), -0.24 - Math.sin(k) * 0.02));
    }
    for (let i = 0; i < n; i++) { const A = tips[i], B = tips[(i + 1) % n]; for (let k = 1; k < 10; k++) { const t = k / 10, p = A.clone().lerp(B, t); p.y -= 0.18 + Math.sin(t * Math.PI) * 0.16; p.multiplyScalar(1); beadPos.push(p); } }
  };
  tier(arms, radius, 0, lit); tier(Math.max(4, arms / 2 | 0), radius * 0.55, 0.42, 0);
  body.add(mk(merge(armG), mat.brass())); body.add(mk(merge(cupG), mat.brass()));
  const beads = new THREE.InstancedMesh(new THREE.IcosahedronGeometry(0.012, 0), mat.crystal(), beadPos.length);
  beadPos.forEach((p, i) => { m4.makeTranslation(p.x, p.y, p.z); beads.setMatrixAt(i, m4); }); body.add(beads);
  const prisms = new THREE.InstancedMesh(new THREE.OctahedronGeometry(0.03, 0), mat.crystal(), prismPos.length + 1);
  prismPos.forEach((p, i) => { m4.compose(p, new THREE.Quaternion(), V(1, 2.4, 1)); prisms.setMatrixAt(i, m4); });
  m4.compose(V(0, -0.78, 0), new THREE.Quaternion(), V(2.2, 3.4, 2.2)); prisms.setMatrixAt(prismPos.length, m4); body.add(prisms);
  return { pivot, body, flames };
}

// draped dust sheet over a box-ish piece of furniture
export function sheet(w, h, d, { seed = 1, flare = 0.12, folds = 7, amp = 0.035 } = {}) {
  const hw = w / 2, hd = d / 2, rr = Math.min(0.14, hw * 0.4, hd * 0.4);
  return surface(80, 44, (u, v, out) => {
    const th = u * Math.PI * 2, c = Math.cos(th), s = Math.sin(th);
    const sx = Math.sign(c) * Math.pow(Math.abs(c), 0.22), sz = Math.sign(s) * Math.pow(Math.abs(s), 0.22);
    let y, inset;
    if (v < 0.62) { y = (v / 0.62) * (h - rr); inset = 0; }
    else if (v < 0.8) { const a = (v - 0.62) / 0.18 * Math.PI / 2; y = h - rr + rr * Math.sin(a); inset = rr * (1 - Math.cos(a)); }
    else { const k = (v - 0.8) / 0.2; y = h; inset = rr + k * (Math.min(hw, hd) - rr) * 0.999; }
    const side = 1 - Math.min(1, y / h), fl = flare * side * side;
    let px = sx * (hw - inset + fl), pz = sz * (hd - inset + fl);
    const fold = Math.sin(th * folds + T.noise3(c * 2 + seed, s * 2, 0) * 5) * amp * Math.pow(side, 1.2) + (T.fbm3(px * 2 + seed, y * 2, pz * 2, 3) - 0.5) * 0.06;
    const nl = Math.hypot(sx, sz) || 1; px += sx / nl * fold; pz += sz / nl * fold;
    y += (T.fbm3(px * 3, seed * 3.1, pz * 3, 2) - 0.5) * (v > 0.8 ? 0.05 : 0.012);
    out.set(px, Math.max(0.004, v === 0 ? 0.004 : y), pz);
  }, [2 * (w + d), h + Math.min(w, d)]);
}

// a sheet thrown over something the height of a person
export function shroud(seed = 3) {
  const keys = [[0, 0.4], [0.3, 0.31], [0.8, 0.25], [1.2, 0.24], [1.36, 0.235], [1.45, 0.16], [1.52, 0.09], [1.58, 0.11], [1.68, 0.122], [1.77, 0.095], [1.84, 0.0]];
  const prof = (y) => { for (let i = 0; i < keys.length - 1; i++) if (y <= keys[i + 1][0]) { const t = (y - keys[i][0]) / (keys[i + 1][0] - keys[i][0]), e = t * t * (3 - 2 * t); return lerp(keys[i][1], keys[i + 1][1], e); } return 0; };
  return surface(64, 56, (u, v, out) => {
    const th = u * Math.PI * 2, c = Math.cos(th), s = Math.sin(th), y = v * 1.84, r = prof(y);
    const sh = 1 + 0.5 * smooth(0.9, 1.3, y) * (1 - smooth(1.38, 1.5, y));
    const low = 1 - smooth(0, 1.35, y);
    const fold = Math.sin(th * 9 + T.noise3(c + seed, s, 1) * 4) * 0.03 * low + (T.fbm3(c * 2 + seed, y * 2, s * 2, 3) - 0.5) * 0.04;
    out.set(c * (r * sh + fold), Math.max(0.004, y), s * (r * 0.82 + fold));
  }, [2.5, 1.84]);
}

export function portrait({ w = 1, h = 1.25, seed = 1, kind = 'lady', fw = 0.09 } = {}) {
  const g = new THREE.Group(), P = T.portrait(seed, kind);
  const s = new THREE.Shape(); s.moveTo(-w / 2 - fw, -h / 2 - fw); s.lineTo(w / 2 + fw, -h / 2 - fw); s.lineTo(w / 2 + fw, h / 2 + fw); s.lineTo(-w / 2 - fw, h / 2 + fw); s.closePath();
  s.holes.push(rectPath(0, -h / 2, w, h));
  g.add(mk(new THREE.ExtrudeGeometry(s, { depth: 0.03, bevelEnabled: true, bevelThickness: 0.025, bevelSize: 0.024, bevelSegments: 3, curveSegments: 1 }), mat.gold()));
  g.add(mk(new THREE.PlaneGeometry(w, h), new THREE.MeshStandardMaterial({ map: P.map, normalMap: P.normal, normalScale: v2(0.35), roughness: 0.55 }), { z: 0.012, cast: false }));
  const pupils = [];
  if (P.eyes) {
    const pm = new THREE.MeshBasicMaterial({ color: 0x0c0806 }), geo = new THREE.CircleGeometry(0.0098 * w, 14);
    for (const [u, vv] of P.eyes) { const e = new THREE.Mesh(geo, pm); e.userData.base = V((u - 0.5) * w, (vv - 0.5) * h, 0.0135); e.position.copy(e.userData.base); g.add(e); pupils.push(e); }
  }
  return { group: g, pupils, w, h };
}
const _tv = V();
export function trackEyes(p, camPos) {
  for (const e of p.pupils) {
    _tv.copy(camPos); p.group.worldToLocal(_tv); _tv.sub(e.userData.base).normalize();
    e.position.set(e.userData.base.x + THREE.MathUtils.clamp(_tv.x * 0.03, -0.0155, 0.0155) * p.w, e.userData.base.y + THREE.MathUtils.clamp(_tv.y * 0.01, -0.003, 0.003) * p.h, e.userData.base.z);
  }
}

export function door({ w = 1.1, h = 2.3 } = {}) {
  const pivot = new THREE.Group(), slab = new THREE.Group(); slab.position.x = w / 2; pivot.add(slab);
  slab.add(mk(box(w, h, 0.055), mat.darkwood(), { y: h / 2 }));
  const pw = w * 0.34, rows = [[0.12, 0.26], [0.45, 0.3], [0.8, 0.14]];
  for (const z of [0.03, -0.03]) for (const [y, hh] of rows) for (const x of [-w * 0.22, w * 0.22]) slab.add(mk(box(pw, h * hh, 0.02), mat.darkwood(), { x, y: h * y + h * hh / 2, z }));
  for (const z of [0.06, -0.06]) slab.add(mk(new THREE.SphereGeometry(0.03, 12, 8), mat.brass(), { x: w / 2 - 0.1, y: h * 0.47, z }));
  return { pivot, slab };
}
export function doorFrame(w, h, t = 0.12) {
  const g = new THREE.Group(), m = mat.darkwood();
  g.add(mk(box(t, h + t, 0.08), m, { x: -w / 2 - t / 2, y: (h + t) / 2 }), mk(box(t, h + t, 0.08), m, { x: w / 2 + t / 2, y: (h + t) / 2 }), mk(box(w + 2 * t + 0.1, t * 1.4, 0.12), m, { y: h + t * 0.7 }));
  return g;
}

export function archFrame(w, h, { bars = 1, transoms = 3, t = 0.07, material } = {}) {
  const g = new THREE.Group(), r = w / 2, straight = h - r, m = material || mat.darkwood(), geos = [];
  for (let k = 1; k <= bars; k++) { const x = -r + k * w / (bars + 1); const top = straight + r * Math.sqrt(Math.max(0, 1 - (x / r) ** 2)); geos.push(placed(box(t, top, t), { x, y: top / 2 })); }
  for (let j = 1; j <= transoms; j++) geos.push(placed(box(w, t, t), { y: j * straight / (transoms + 1) }));
  geos.push(placed(box(w, t, t), { y: straight }));
  geos.push(placed(new THREE.TorusGeometry(r - t / 2, t / 2, 6, 28, Math.PI), { y: straight }));
  geos.push(placed(new THREE.TorusGeometry(r * 0.5, t / 2.4, 6, 20, Math.PI), { y: straight }));
  geos.push(placed(box(t, h, t), { x: -r + t / 2, y: h / 2 - r * 0.3 }), placed(box(t, h, t), { x: r - t / 2, y: h / 2 - r * 0.3 }));
  geos.push(placed(box(w + 0.2, 0.08, 0.3), { y: -0.04, z: 0.1 }));
  g.add(mk(merge(geos), m));
  return g;
}

const BACK_FS = NOISE + `uniform float uTime, uI; uniform vec3 uCol; varying vec2 vUv; varying vec3 vW;
void main(){
  float h = vUv.y;
  vec3 sky = mix(uCol * 1.3, uCol * 0.22, smoothstep(0.15, 1.0, h));
  float m = fbm(vec2(vW.x + vW.z, vW.y * 2.0) * 0.08 + vec2(uTime * 0.012, 0.0));
  sky += smoothstep(0.35, 0.85, m) * smoothstep(0.85, 0.2, h) * uCol * 0.8;
  float s = vW.x * 0.9 + vW.z * 0.9;
  float tl = 0.24 + 0.1 * fbm(vec2(s * 0.12, 1.0)) + 0.12 * pow(vnoise(vec2(s * 0.7, 3.0)), 4.0);
  sky *= mix(0.06, 1.0, smoothstep(tl - 0.006, tl + 0.006, h));
  gl_FragColor = vec4(sky * uI, 1.0);
}`;
export function backdrop(w, h, color = 0x3a4c70, intensity = 1) {
  const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.ShaderMaterial({
    uniforms: { uTime: TIME, uI: { value: intensity }, uCol: { value: new THREE.Color(color) } },
    vertexShader: `varying vec2 vUv; varying vec3 vW; void main(){ vUv = uv; vec4 w = modelMatrix * vec4(position,1.0); vW = w.xyz; gl_Position = projectionMatrix * viewMatrix * w; }`,
    fragmentShader: BACK_FS,
  }));
  return m;
}

// ---------------- the soul ----------------
const WISP_FS = `uniform float uTime, uI; uniform vec3 uCol; varying vec2 vUv;
void main(){
  vec2 p = vUv - 0.5; float r = length(p) * 2.0; float a = atan(p.y, abs(p.x) < 1e-5 ? 1e-5 : p.x);
  float core = exp(-r * r * 160.0) * 7.0;
  float halo = exp(-r * 7.0) * 0.55 * (0.85 + 0.15 * sin(uTime * 2.3));
  float rays = pow(abs(sin(a * 3.0 + uTime * 0.3)), 30.0) * exp(-r * 4.5) * 0.18 + pow(abs(sin(a * 2.0 - uTime * 0.21 + 1.0)), 50.0) * exp(-r * 3.5) * 0.12;
  vec3 c = (uCol * (halo + rays) + vec3(1.0) * core) * smoothstep(1.0, 0.6, r);
  gl_FragColor = vec4(c * uI, 1.0);
}`;
const BB_VS = `uniform float uSize; varying vec2 vUv; void main(){ vUv = uv; vec4 mv = modelViewMatrix * vec4(0.,0.,0.,1.); mv.xy += (uv - 0.5) * uSize; gl_Position = projectionMatrix * mv; }`;
export function glowSprite(color = 0xbcd4ff, size = 0.7, intensity = 1) {
  const m = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), new THREE.ShaderMaterial({ uniforms: { uTime: TIME, uI: { value: intensity }, uCol: { value: new THREE.Color(color) }, uSize: { value: size } }, vertexShader: BB_VS, fragmentShader: WISP_FS, blending: THREE.AdditiveBlending, depthWrite: false, transparent: true }));
  m.renderOrder = 10; m.frustumCulled = false; return m;
}
const TRAIL_VS = `attribute float aAge; uniform float uScale, uSize; varying float vA; void main(){ vec4 mv = modelViewMatrix * vec4(position, 1.0); vA = 1.0 - aAge; gl_PointSize = max(1.0, uSize * uScale * (1.0 - aAge * 0.8) / -mv.z); gl_Position = projectionMatrix * mv; }`;
const TRAIL_FS = `uniform vec3 uCol; uniform float uI; varying float vA; void main(){ float d = length(gl_PointCoord - 0.5); gl_FragColor = vec4(uCol * smoothstep(0.5, 0.0, d) * vA * vA * uI, 1.0); }`;
export function makeWisp(color = 0xbcd4ff) {
  const group = new THREE.Group(), core = glowSprite(color, 0.75, 1), light = new THREE.PointLight(0xa9c4ff, 1.6, 0, 2);
  group.add(core, light);
  const N = 48, tp = new Float32Array(N * 3), age = new Float32Array(N); for (let i = 0; i < N; i++) age[i] = i / N;
  const tg = new THREE.BufferGeometry(); tg.setAttribute('position', new THREE.BufferAttribute(tp, 3)); tg.setAttribute('aAge', new THREE.BufferAttribute(age, 1));
  const tmat = new THREE.ShaderMaterial({ uniforms: { uScale: PSCALE, uSize: { value: 0.05 }, uCol: { value: new THREE.Color(color) }, uI: { value: 0.6 } }, vertexShader: TRAIL_VS, fragmentShader: TRAIL_FS, blending: THREE.AdditiveBlending, depthWrite: false, transparent: true });
  const trail = new THREE.Points(tg, tmat); trail.frustumCulled = false; trail.renderOrder = 9; group.add(trail);
  const pos = V(0, -50, 0), tgt = V(), col = new THREE.Color(color);
  let inited = false, acc = 0;
  return {
    group, core, light, pos,
    snap() { inited = false; },
    update(camera, t, dt, o = {}) {
      if (o.pos) tgt.copy(o.pos);
      else tgt.set(0.34 + Math.sin(t * 0.61) * 0.07, -0.24 + Math.sin(t * 0.83) * 0.05, -2.1 + Math.sin(t * 0.37) * 0.15).applyMatrix4(camera.matrixWorld);
      if (!inited) { pos.copy(tgt); for (let i = 0; i < N; i++) tp.set([pos.x, pos.y, pos.z], i * 3); inited = true; }
      pos.lerp(tgt, 1 - Math.exp(-dt * (o.follow ?? 2.2)));
      pos.y += Math.sin(t * 2.1) * 0.0015;
      core.position.copy(pos); light.position.copy(pos);
      const I = o.intensity ?? 1;
      core.material.uniforms.uI.value = I * (0.9 + 0.1 * Math.sin(t * 5.3));
      core.material.uniforms.uSize.value = o.size ?? 0.42;
      light.intensity = (o.light ?? 1.2) * I;
      if (o.color) { col.set(o.color); core.material.uniforms.uCol.value.copy(col); tmat.uniforms.uCol.value.copy(col); }
      acc += dt;
      if (acc > 0.03) { acc = 0; tp.copyWithin(3, 0, (N - 1) * 3); tp[0] = pos.x + (Math.random() - 0.5) * 0.02; tp[1] = pos.y + (Math.random() - 0.5) * 0.02; tp[2] = pos.z + (Math.random() - 0.5) * 0.02; tg.attributes.position.needsUpdate = true; }
      tmat.uniforms.uI.value = 0.6 * I;
      WISP.value.copy(pos);
    },
  };
}

// ---------------- camera rig ----------------
export function rig(O, keys, { fov = 50, ease = 0.3 } = {}) {
  const P = new THREE.CatmullRomCurve3(keys.map(k => V(...k[0]).add(O)), false, 'centripetal');
  const L = new THREE.CatmullRomCurve3(keys.map(k => V(...k[1]).add(O)), false, 'centripetal');
  const pos = V(), look = V(), n = keys.length - 1;
  return (p) => {
    p = clamp01(p); const u = lerp(p, p * p * (3 - 2 * p), ease);
    P.getPoint(u, pos); L.getPoint(u, look);
    const f = u * n, i = Math.min(n - 1, Math.floor(f)), k = f - i, e = k * k * (3 - 2 * k);
    const fa = keys[i][2] ?? fov, fb = keys[i + 1][2] ?? fov;
    return { pos, look, fov: lerp(fa, fb, e), roll: lerp(keys[i][3] ?? 0, keys[i + 1][3] ?? 0, e) };
  };
}

const _fr = new THREE.Frustum(), _m4 = new THREE.Matrix4(), _sp = new THREE.Sphere();
export function updateFrustum(camera) { _m4.multiplyMatrices(camera.projectionMatrix, camera.matrixWorldInverse); _fr.setFromProjectionMatrix(_m4); }
export function seen(pt, r = 1) { _sp.center.copy(pt); _sp.radius = r; return _fr.intersectsSphere(_sp); }
