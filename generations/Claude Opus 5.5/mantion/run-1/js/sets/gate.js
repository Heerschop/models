// I. The Gate: rain, a moon behind the clouds, dead trees and the house at the end of the drive.
import * as THREE from 'three';
import * as K from '../kit.js';
import * as T from '../tex.js';
const { V, mk, box, plane, cyl, mat } = K;

const SKY_VS = `varying vec3 vDir; void main(){ vDir = position; vec4 p = projectionMatrix * modelViewMatrix * vec4(position, 1.0); gl_Position = p.xyww; }`;
const SKY_FS = K.NOISE + `uniform vec3 uMoon; uniform float uTime, uFlash; varying vec3 vDir;
void main(){
  vec3 d = normalize(vDir); float h = d.y;
  vec3 col = mix(vec3(0.03, 0.042, 0.065), vec3(0.003, 0.006, 0.014), smoothstep(-0.05, 0.55, h));
  float md = max(dot(d, uMoon), 0.0);
  col += vec3(0.12, 0.16, 0.26) * pow(md, 14.0) * 0.9 + vec3(0.35, 0.42, 0.55) * pow(md, 500.0) * 1.5;
  float disc = smoothstep(0.99955, 0.99972, md);
  float mott = 0.8 + 0.2 * fbm((d.xy - uMoon.xy) * 140.0 + 3.0);
  col = mix(col, vec3(1.0, 0.96, 0.88) * 7.0 * mott, disc);
  vec3 sc = floor(d * 700.0);
  col += step(0.9975, hash13(sc)) * smoothstep(0.05, 0.4, h) * (0.3 + 0.4 * hash13(sc + 3.0)) * (0.7 + 0.3 * sin(uTime * 3.0 + hash13(sc) * 50.0));
  vec2 cp = d.xz / max(h + 0.12, 0.03);
  float c1 = fbm(cp * 0.55 + vec2(uTime * 0.008, uTime * 0.003));
  float c2 = fbm(cp * 1.4 - vec2(uTime * 0.013, 0.0) + 7.0);
  float cov = smoothstep(0.36, 0.8, c1 * 0.75 + c2 * 0.35);
  float lit = pow(md, 5.0);
  float rim = smoothstep(0.3, 0.0, abs(cov - 0.5)) * pow(md, 18.0);
  vec3 cc = mix(vec3(0.014, 0.018, 0.028), vec3(0.17, 0.2, 0.28), lit * (0.5 + 0.5 * c2)) + rim * vec3(0.7, 0.75, 0.85);
  cc += uFlash * vec3(0.8, 0.85, 1.0) * (0.3 + c2);
  col = mix(col, cc, cov * smoothstep(-0.03, 0.12, h));
  col += uFlash * vec3(0.1, 0.12, 0.18);
  gl_FragColor = vec4(col, 1.0);
}`;

const FOG_VS = `varying vec3 vW; varying vec2 vUv; void main(){ vUv = uv; vec4 w = modelMatrix * vec4(position, 1.0); vW = w.xyz; gl_Position = projectionMatrix * viewMatrix * w; }`;
const FOG_FS = K.NOISE + `uniform float uTime, uY, uI, uFlash; uniform vec3 uCol, uCam; varying vec3 vW; varying vec2 vUv;
void main(){
  float n = fbm(vW.xz * 0.045 + vec2(uTime * 0.02, uTime * 0.008) + uY * 3.0);
  float n2 = fbm(vW.xz * 0.13 - vec2(uTime * 0.03, 0.0));
  float a = smoothstep(0.35, 0.85, n * 0.7 + n2 * 0.4);
  a *= smoothstep(1.0, 7.0, length(vW.xz - uCam.xz)) * smoothstep(0.0, 1.0, abs(uCam.y - uY) + 0.2);
  a *= smoothstep(0.5, 0.3, length(vUv - 0.5));
  gl_FragColor = vec4(uCol * (1.0 + uFlash * 3.0), a * uI);
}`;

const RAIN_VS = `attribute vec3 aSeed; attribute float aEnd; uniform float uTime; uniform vec3 uCam; varying float vA;
void main(){
  vec3 B = vec3(36.0, 26.0, 36.0);
  vec3 p = aSeed * B;
  p.y -= uTime * (16.0 + aSeed.x * 6.0);
  p.x += uTime * 2.5;
  vec3 rel = mod(p - uCam + B * 0.5, B) - B * 0.5;
  vec3 w = uCam + rel + vec3(0.12, -1.0, 0.0) * 0.5 * aEnd;
  vA = (1.0 - aEnd * 0.9) * smoothstep(18.0, 3.0, length(rel));
  gl_Position = projectionMatrix * viewMatrix * vec4(w, 1.0);
}`;
const RAIN_FS = `uniform float uI; varying float vA; void main(){ gl_FragColor = vec4(vec3(0.55, 0.62, 0.75) * vA * uI, 1.0); }`;

function scaleUV(g, sx, sy) { const uv = g.attributes.uv; for (let i = 0; i < uv.count; i++) uv.setXY(i, uv.getX(i) * sx, uv.getY(i) * sy); return g; }
function prism(w, h, d) { const s = new THREE.Shape(); s.moveTo(-w / 2, 0); s.lineTo(w / 2, 0); s.lineTo(0, h); s.closePath(); const g = new THREE.ExtrudeGeometry(s, { depth: d, bevelEnabled: false }); g.translate(0, 0, -d / 2); return g; }

function tree(seed, H) {
  const R = T.rng(seed), geos = [], up = V(0, 1, 0);
  const grow = (p, dir, len, rad, depth) => {
    const seg = cyl(rad * 0.68, rad, len, depth > 4 ? 7 : 5, true); seg.translate(0, len / 2, 0);
    seg.applyQuaternion(new THREE.Quaternion().setFromUnitVectors(up, dir)); seg.translate(p.x, p.y, p.z); geos.push(seg);
    const end = p.clone().addScaledVector(dir, len * 0.97);
    if (depth === 0 || rad < 0.01) return;
    const n = depth > 5 ? 2 : (R() < 0.5 ? 2 : 3);
    for (let i = 0; i < n; i++) {
      const axis = V(R() - 0.5, 0, R() - 0.5).normalize(), nd = dir.clone().applyAxisAngle(axis, 0.3 + R() * 0.6);
      nd.x += (R() - 0.5) * 0.35; nd.z += (R() - 0.5) * 0.35; nd.y += depth < 3 ? -0.1 : 0.08; nd.normalize();
      grow(end, nd, len * (0.64 + R() * 0.2), rad * 0.64, depth - 1);
    }
  };
  grow(V(0, -0.4, 0), V((R() - 0.5) * 0.25, 1, (R() - 0.5) * 0.25).normalize(), H * 0.33, H * 0.03, 7);
  geos.push(K.lathe([[H * 0.06, -0.3], [H * 0.045, 0.1], [H * 0.032, 0.6], [0, 0.8]], 8));
  return K.merge(geos);
}

function mansion() {
  const g = new THREE.Group(), S = mat.stone(), SL = mat.slate(), add = (geo, m, o) => { const x = mk(geo, m, o); g.add(x); return x; };
  add(box(34, 15, 16), S, { y: 7.5, z: -8 });
  add(box(10, 18, 3.2), S, { y: 9, z: 1.6 });
  add(prism(10.8, 4.5, 3.6), [S, SL], { y: 18, z: 1.6 });
  add(prism(16.8, 7, 34.6), [S, SL], { y: 15, z: -8, ry: Math.PI / 2 });
  add(box(7, 26, 7), S, { x: 11, y: 13, z: -1 });
  add(scaleUV(new THREE.ConeGeometry(5.6, 12, 4, 1), 22, 12), SL, { x: 11, y: 32, z: -1, ry: Math.PI / 4 });
  add(cyl(0.05, 0.12, 3, 6), mat.iron(), { x: 11, y: 39, z: -1 });
  for (const s of [-1, 1]) { add(box(14, 12, 20), S, { x: s * 24, y: 6, z: -12 }); add(prism(14.8, 5.5, 20.8), [S, SL], { x: s * 24, y: 12, z: -12 }); }
  for (const [x, y, z] of [[-8, 21, -10], [5, 21.5, -6], [-24, 16.5, -18], [24, 16.5, -18]]) { add(box(1.5, 5, 1.5), S, { x, y, z }); add(box(1.8, 0.3, 1.8), S, { x, y: y + 2.6, z }); }
  const dormers = [];
  for (const x of [-10, -15.5]) { add(box(2.4, 2.8, 2.6), S, { x, y: 16.4, z: -1.3 }); add(prism(2.9, 1.4, 3.0), [S, SL], { x, y: 17.8, z: -1.3 }); dormers.push(x); }
  // windows
  const frames = [], panes = [], lit = [];
  const win = (x, y, z, ry = 0, w = 1.3, h = 2.3) => panes.push({ x, y, z, ry, w, h });
  for (const y of [2.8, 7.4, 12]) for (const x of [-15.5, -11.5, -7.5, 16]) win(x, y, 0.02);
  for (const y of [7.4, 12, 15.6]) for (const x of [-2.4, 2.4]) win(x, y, 3.22);
  for (const y of [7.4, 12, 17, 21.5]) win(11, y, 2.52, 0, 1.1, 2.1);
  for (const s of [-1, 1]) for (const y of [2.8, 7.4]) for (const x of [20, 24, 28]) win(s * x, y, -1.98);
  for (const x of dormers) win(x, 16.3, 0.02, 0, 1.0, 1.6);
  const fGeo = K.merge([K.placed(box(1.6, 0.12, 0.28), { y: -1.21, z: 0.12 }), K.placed(box(1.7, 0.26, 0.22), { y: 1.28, z: 0.08 }), K.placed(box(0.14, 2.4, 0.18), { x: -0.72, z: 0.06 }), K.placed(box(0.14, 2.4, 0.18), { x: 0.72, z: 0.06 }), K.placed(box(0.06, 2.3, 0.06), { z: 0.03 }), K.placed(box(1.3, 0.06, 0.06), { y: 0.3, z: 0.03 })]);
  const fIM = new THREE.InstancedMesh(fGeo, S, panes.length), gIM = new THREE.InstancedMesh(new THREE.PlaneGeometry(1, 1), new THREE.MeshStandardMaterial({ color: 0x0a0d13, metalness: 0.9, roughness: 0.14, envMapIntensity: 1.2 }), panes.length);
  const m4 = new THREE.Matrix4(), q = new THREE.Quaternion();
  panes.forEach((p, i) => { m4.compose(V(p.x, p.y, p.z), q, V(p.w / 1.3, p.h / 2.3, 1)); fIM.setMatrixAt(i, m4); m4.compose(V(p.x, p.y, p.z - 0.01), q, V(p.w, p.h, 1)); gIM.setMatrixAt(i, m4); });
  fIM.castShadow = true; fIM.receiveShadow = true; g.add(fIM, gIM);
  const warm = new THREE.MeshBasicMaterial({ color: new THREE.Color(2.2, 1.1, 0.4) }), cold = new THREE.MeshBasicMaterial({ color: new THREE.Color(0.18, 0.24, 0.34) });
  const wl = new THREE.Mesh(new THREE.PlaneGeometry(0.9, 1.5), warm); wl.position.set(-10, 16.3, 0.0); g.add(wl); lit.push(wl);
  const cl = new THREE.Mesh(new THREE.PlaneGeometry(1.0, 2.0), cold); cl.position.set(11, 21.5, 2.505); g.add(cl);
  // the door
  add(box(3.0, 4.8, 0.6), mat.black(), { y: 2.4, z: 3.0, cast: false });
  const dr = K.door({ w: 2.4, h: 4.2 }); dr.pivot.position.set(-1.2, 0.6, 3.15); g.add(dr.pivot);
  const df = K.doorFrame(2.4, 4.2, 0.22); df.position.set(0, 0.6, 3.24); g.add(df);
  for (let i = 0; i < 3; i++) add(box(6 - i * 0.6, 0.2, 1.4 - i * 0.4), S, { y: 0.1 + i * 0.2, z: 3.2 + 0.7 - i * 0.2 });
  for (const x of [-2.4, 2.4]) { add(cyl(0.22, 0.26, 4.6, 14), mat.marbleWhite(), { x, y: 2.9, z: 4.5 }); add(box(0.7, 0.3, 0.7), S, { x, y: 0.75, z: 4.5 }); }
  add(box(5.8, 0.5, 1.8), S, { y: 5.45, z: 4.1 });
  return { group: g, door: dr.pivot, warm, wl };
}

function gateLeaf(width, side) {
  const g = new THREE.Group(), n = Math.round(width / 0.16), I = mat.iron(), bars = [], tips = [];
  for (let i = 0; i < n; i++) { const x = (i + 0.5) / n * width, h = 2.3 + 0.55 * Math.sin(Math.PI * 0.5 * (x / width)) ** 2; bars.push(K.placed(cyl(0.018, 0.018, h, 6), { x: x * side, y: h / 2 })); tips.push(K.placed(new THREE.ConeGeometry(0.04, 0.16, 6), { x: x * side, y: h + 0.08 })); }
  bars.push(K.placed(box(width, 0.06, 0.04), { x: side * width / 2, y: 0.25 }), K.placed(box(width, 0.06, 0.04), { x: side * width / 2, y: 1.95 }), K.placed(box(0.08, 2.4, 0.06), { x: side * 0.04, y: 1.2 }), K.placed(box(0.08, 2.9, 0.06), { x: side * (width - 0.04), y: 1.45 }));
  const curve = new THREE.CatmullRomCurve3(Array.from({ length: 9 }, (_, k) => { const x = k / 8 * width; return V(x * side, 2.2 + 0.55 * Math.sin(Math.PI * 0.5 * (x / width)) ** 2, 0); }));
  bars.push(new THREE.TubeGeometry(curve, 24, 0.022, 5));
  for (let k = 0; k < 3; k++) { const c = new THREE.TorusGeometry(0.22, 0.015, 5, 20); bars.push(K.placed(c, { x: side * width * (0.25 + k * 0.25), y: 1.1 })); }
  g.add(mk(K.merge(bars), I), mk(K.merge(tips), I));
  return g;
}

export default async function gate(ctx, O) {
  const g = new THREE.Group(); g.position.copy(O);
  const R = T.rng(11), moonDir = V(0.36, 0.32, -1).normalize();

  const skyU = { uTime: K.TIME, uMoon: { value: moonDir }, uFlash: { value: 0 } };
  const sky = new THREE.Mesh(new THREE.SphereGeometry(500, 48, 24), new THREE.ShaderMaterial({ uniforms: skyU, vertexShader: SKY_VS, fragmentShader: SKY_FS, side: THREE.BackSide, depthWrite: false }));
  sky.renderOrder = -10; sky.frustumCulled = false; g.add(sky);

  // ground with gentle swells away from the drive
  const gg = K.plane(400, 400, 140, 140); gg.rotateX(-Math.PI / 2);
  const gp = gg.attributes.position;
  for (let i = 0; i < gp.count; i++) { const x = gp.getX(i), z = gp.getZ(i); gp.setY(i, (T.fbm3(x * 0.02, 0, z * 0.02, 3) - 0.5) * 5 * K.smooth(4, 24, Math.abs(x)) + K.smooth(-95, -140, z) * 6); }
  gg.computeVertexNormals();
  g.add(mk(gg, mat.ground(), { cast: false }));
  g.add(mk(K.plane(3.4, 84).rotateX(-Math.PI / 2), mat.gravel(), { y: 0.02, z: -36, cast: false }));

  const house = mansion(); house.group.position.z = -82; g.add(house.group);

  // gate and fence
  for (const s of [-1, 1]) {
    g.add(mk(box(1.1, 3.4, 1.1), mat.stone(), { x: s * 4.4, y: 1.7 }));
    g.add(mk(box(1.4, 0.2, 1.4), mat.stone(), { x: s * 4.4, y: 3.5 }));
    g.add(mk(new THREE.SphereGeometry(0.4, 16, 10), mat.stone(), { x: s * 4.4, y: 4.0 }));
  }
  const L = gateLeaf(3.85, 1); L.position.set(-3.85, 0, 0); L.rotation.y = 1.25; g.add(L);
  const Rl = gateLeaf(3.85, -1); Rl.position.set(3.85, 0, 0); Rl.rotation.y = -0.95; g.add(Rl);
  const nF = 280, fb = new THREE.InstancedMesh(cyl(0.016, 0.016, 2.3, 5), mat.iron(), nF * 2), ft = new THREE.InstancedMesh(new THREE.ConeGeometry(0.035, 0.14, 5), mat.iron(), nF * 2), m4 = new THREE.Matrix4();
  for (let i = 0; i < nF * 2; i++) { const s = i < nF ? -1 : 1, x = s * (5.1 + (i % nF) * 0.2), y = (T.fbm3(x * 0.02, 0, 0, 3) - 0.5) * 5 * K.smooth(4, 24, Math.abs(x)); const lean = (T.noise3(x, 1, 2) - 0.5) * 0.08; m4.makeRotationZ(lean); m4.setPosition(x, y + 1.15, 0); fb.setMatrixAt(i, m4); m4.setPosition(x - Math.sin(lean) * 1.2, y + 2.37, 0); ft.setMatrixAt(i, m4); }
  fb.castShadow = true; g.add(fb, ft);
  for (const s of [-1, 1]) for (const y of [0.3, 2.0]) g.add(mk(box(56, 0.05, 0.04), mat.iron(), { x: s * 33, y }));

  // trees
  const tg = [tree(3, 13), tree(5, 11), tree(8, 15), tree(13, 10)], bark = mat.bark();
  const spots = [[-8.5, -7, 1.0], [8, -11, 1.1], [-12, -30, 1.2], [13, -27, 0.95], [-7.5, -49, 0.9], [10.5, -54, 1.15], [-25, -15, 1.3], [24, -40, 1.2], [-31, -62, 1.4], [33, -9, 1.3], [-20, -88, 1.5], [28, -92, 1.4], [-45, -30, 1.6], [46, -60, 1.5], [-6, 12, 1.1], [9, 16, 1.2]];
  spots.forEach(([x, z, s], i) => g.add(mk(tg[i % 4], bark, { x, z, ry: R() * 6.28, s })));

  // gravestones
  const gs = new THREE.Shape(); gs.moveTo(-0.35, 0); gs.lineTo(0.35, 0); gs.lineTo(0.35, 0.8); gs.absarc(0, 0.8, 0.35, 0, Math.PI, false); gs.closePath();
  const gsg = new THREE.ExtrudeGeometry(gs, { depth: 0.16, bevelEnabled: true, bevelThickness: 0.02, bevelSize: 0.02, bevelSegments: 2 });
  for (let i = 0; i < 7; i++) g.add(mk(gsg, mat.stone(), { x: -14 - (i % 4) * 1.6 + R() * 0.5, y: -0.1, z: -24 - Math.floor(i / 4) * 2.2 - R(), rx: (R() - 0.5) * 0.2, ry: 0.6 + (R() - 0.5) * 0.4, rz: (R() - 0.5) * 0.25, s: 0.8 + R() * 0.4 }));
  g.add(mk(cyl(0.12, 0.16, 2.2, 8), mat.stone(), { x: -17, y: 1.0, z: -27.5 }));
  g.add(mk(box(0.9, 0.12, 0.12), mat.stone(), { x: -17, y: 1.65, z: -27.5 }));

  // dead grass
  const tm = new THREE.MeshStandardMaterial({ map: T.tuft(), alphaTest: 0.5, side: THREE.DoubleSide, roughness: 1, color: 0x9a9080 });
  tm.onBeforeCompile = (sh) => { sh.uniforms.uTime = K.TIME; sh.vertexShader = 'uniform float uTime;\n' + sh.vertexShader.replace('#include <begin_vertex>', `#include <begin_vertex>
    float sw = clamp(position.y / 0.6, 0.0, 1.0); sw *= sw; vec4 ip = instanceMatrix * vec4(0.0, 0.0, 0.0, 1.0);
    transformed.x += sin(uTime * 1.4 + ip.x * 0.4 + ip.z * 0.3) * 0.09 * sw; transformed.z += cos(uTime * 1.1 + ip.x * 0.3) * 0.05 * sw;`); };
  const tuftG = K.merge([K.placed(new THREE.PlaneGeometry(0.6, 0.6), { y: 0.3 }), K.placed(new THREE.PlaneGeometry(0.6, 0.6), { y: 0.3, ry: Math.PI / 2 })]);
  const nT = 2600, tufts = new THREE.InstancedMesh(tuftG, tm, nT); let ti = 0;
  while (ti < nT) { const x = (R() - 0.5) * 70, z = 18 - R() * 100; if (Math.abs(x) < 1.75 && z < 10) continue; const y = (T.fbm3(x * 0.02, 0, z * 0.02, 3) - 0.5) * 5 * K.smooth(4, 24, Math.abs(x)); const s = 0.5 + R() * 0.9; m4.compose(V(x, y - 0.05, z), new THREE.Quaternion().setFromEuler(new THREE.Euler(0, R() * 3, 0)), V(s, s * (0.7 + R() * 0.6), s)); tufts.setMatrixAt(ti++, m4); }
  g.add(tufts);

  // ground fog
  const fogs = [0.25, 0.8, 1.7, 3.2].map((y, i) => {
    const m = new THREE.Mesh(new THREE.PlaneGeometry(160, 160), new THREE.ShaderMaterial({ uniforms: { uTime: K.TIME, uY: { value: y }, uI: { value: 0.32 - i * 0.05 }, uFlash: { value: 0 }, uCol: { value: new THREE.Color(0x7d8aa6) }, uCam: { value: V() } }, vertexShader: FOG_VS, fragmentShader: FOG_FS, transparent: true, depthWrite: false }));
    m.rotation.x = -Math.PI / 2; m.position.set(0, y, -40); m.renderOrder = 6 + i; g.add(m); return m;
  });

  // rain
  const nR = 2600, rp = new Float32Array(nR * 6), rs = new Float32Array(nR * 6), re = new Float32Array(nR * 2);
  for (let i = 0; i < nR; i++) { const s = [R(), R(), R()]; rs.set(s, i * 6); rs.set(s, i * 6 + 3); re[i * 2] = 0; re[i * 2 + 1] = 1; }
  const rg = new THREE.BufferGeometry(); rg.setAttribute('position', new THREE.BufferAttribute(rp, 3)); rg.setAttribute('aSeed', new THREE.BufferAttribute(rs, 3)); rg.setAttribute('aEnd', new THREE.BufferAttribute(re, 1));
  const rainU = { uTime: K.TIME, uCam: { value: V() }, uI: { value: 0.35 } };
  const rain = new THREE.LineSegments(rg, new THREE.ShaderMaterial({ uniforms: rainU, vertexShader: RAIN_VS, fragmentShader: RAIN_FS, blending: THREE.AdditiveBlending, transparent: true, depthWrite: false }));
  rain.frustumCulled = false; rain.renderOrder = 8; g.add(rain);

  // lightning bolt far away
  const boltMat = new THREE.MeshBasicMaterial({ color: new THREE.Color(7, 7.5, 10), transparent: true, opacity: 0, blending: THREE.AdditiveBlending, depthWrite: false, fog: false });
  const bolt = new THREE.Mesh(new THREE.BufferGeometry(), boltMat); bolt.frustumCulled = false; bolt.renderOrder = -5; g.add(bolt);
  const makeBolt = () => {
    let pts = [V((R() - 0.5) * 160 - 30, 150, -330), V((R() - 0.5) * 100, 5, -320)];
    for (let it = 0; it < 6; it++) { const np = []; for (let i = 0; i < pts.length - 1; i++) { const a = pts[i], b = pts[i + 1], m = a.clone().lerp(b, 0.5); m.x += (R() - 0.5) * a.distanceTo(b) * 0.35; np.push(a, m); } np.push(pts[pts.length - 1]); pts = np; }
    const pos = []; for (let i = 0; i < pts.length - 1; i++) { const a = pts[i], b = pts[i + 1], w = 0.9; pos.push(a.x - w, a.y, a.z, a.x + w, a.y, a.z, b.x + w, b.y, b.z, a.x - w, a.y, a.z, b.x + w, b.y, b.z, b.x - w, b.y, b.z); }
    bolt.geometry.dispose(); bolt.geometry = new THREE.BufferGeometry(); bolt.geometry.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  };

  // light
  const moon = new THREE.DirectionalLight(0x9fb4e0, 1.5);
  moon.target.position.set(0, 0, -36); moon.position.copy(moon.target.position).addScaledVector(moonDir, 140);
  moon.castShadow = true; moon.shadow.mapSize.set(2048, 2048);
  Object.assign(moon.shadow.camera, { left: -50, right: 50, top: 50, bottom: -50, near: 10, far: 320 });
  moon.shadow.bias = -0.0005; moon.shadow.normalBias = 0.05;
  const fill = new THREE.DirectionalLight(0x4a5a84, 0.45); fill.position.set(-10, 14, 40); fill.target.position.set(0, 4, -80);
  const hemi = new THREE.HemisphereLight(0x2c3a5c, 0x0a0907, 0.55);
  g.add(moon, moon.target, fill, fill.target, hemi);

  const cam = K.rig(O, [
    [[0.8, 1.45, 15], [0, 6.5, -80], 46],
    [[0.5, 1.5, 9], [0, 6.5, -80], 46],
    [[0.05, 1.55, 3], [-0.5, 5, -70], 48],
    [[-0.3, 1.6, -4], [-2, 4, -60], 50],
    [[-0.8, 1.6, -13], [-16, 1.2, -27], 50],
    [[-0.6, 1.65, -24], [-6, 4, -70], 50],
    [[0.2, 1.7, -36], [0, 9, -80], 50],
    [[0.3, 1.75, -48], [-5, 15, -80], 46],
    [[0.0, 1.8, -59], [0, 8, -80], 48],
    [[0.0, 1.85, -67], [0, 4.5, -80], 50],
    [[0.0, 1.9, -73.5], [0, 2.8, -80], 52],
  ]);

  let nextStrike = 4 + R() * 3, strikeT = -10, strikePow = 1, doorCreaked = false;
  const flashAt = (s) => { if (s < 0) return 0; const seq = [[0, 1], [0.07, 0.15], [0.14, 0.85], [0.26, 0.1], [0.4, 0.55], [0.7, 0]]; for (let i = 0; i < seq.length - 1; i++) if (s < seq[i + 1][0]) return K.lerp(seq[i][1], seq[i + 1][1], (s - seq[i][0]) / (seq[i + 1][0] - seq[i][0])); return 0; };

  return {
    title: 'The Gate', group: g, duration: 58, envPos: V(0, 3, -30).add(O), envP: 0.3, look: 1,
    fog: new THREE.FogExp2(0x232c3a, 0.0115),
    grade: { exposure: 1.55, sat: 0.62, contrast: 1.1, tintS: [0.78, 0.9, 1.22], tintH: [1.0, 1.0, 1.06], vignette: 0.75, bloom: 0.06, edge: 0.35, grain: 0.06 },
    cam,
    lines: [
      { at: 0.03, text: 'I do not remember the dying.' },
      { at: 0.17, text: 'Only the cold, and a house that kept my name.' },
      { at: 0.42, text: 'Hollowmere. Its windows watch the road the way the grieving do.' },
      { at: 0.66, text: 'One light still burns beneath the roof. Someone is waiting. Someone has always been waiting.' },
    ],
    update(p, t, dt, c) {
      sky.position.copy(c.camera.position).sub(O);
      rainU.uCam.value.copy(c.camera.position).sub(O);
      for (const f of fogs) f.material.uniforms.uCam.value.copy(c.camera.position).sub(O);
      // lightning
      if (t > nextStrike && t - strikeT > 6) { strikeT = t; strikePow = 0.55 + R() * 0.45; nextStrike = t + 11 + R() * 12; makeBolt(); c.sound.thunder(0.7 + (1 - strikePow) * 2.2, strikePow); }
      const fl = flashAt(t - strikeT) * strikePow * (c.reduce ? 0.3 : 1);
      skyU.uFlash.value = fl; moon.intensity = 1.5 + fl * 7; hemi.intensity = 0.55 + fl * 1.8; boltMat.opacity = fl > 0.3 ? fl : 0;
      for (const f of fogs) f.material.uniforms.uFlash.value = fl;
      // the burning window
      const k = K.flick(t * 0.7, 3); house.warm.color.setRGB(2.4 * k, 1.15 * k, 0.42 * k);
      // the door opens for us
      const d = K.smooth(0.82, 0.97, p); house.door.rotation.y = d * 1.45;
      if (d > 0.02 && !doorCreaked) { doorCreaked = true; c.sound.creak({ dur: 2.6, f: 85, vol: 0.14 }); }
      if (p < 0.5) doorCreaked = false;
      return { fade: K.smooth(0.93, 1.0, p), flash: fl * 0.15 };
    },
  };
}
