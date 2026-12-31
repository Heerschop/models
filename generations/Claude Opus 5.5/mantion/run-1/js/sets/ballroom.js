// IV. The Ballroom: a piano plays itself, and the dead dance a waltz they cannot finish.
import * as THREE from 'three';
import * as K from '../kit.js';
import * as T from '../tex.js';
const { V, mk, box, plane, cyl, lathe, mat } = K;

const GHOST_VS = `varying vec3 vN, vV, vW; varying float vY;
void main(){ vY = position.y; vec4 w = modelMatrix * vec4(position, 1.0); vW = w.xyz; vN = normalize(mat3(modelMatrix) * normal); vV = cameraPosition - w.xyz; gl_Position = projectionMatrix * viewMatrix * w; }`;
const GHOST_FS = K.NOISE + `uniform float uTime, uA, uSeed; uniform vec3 uCol; varying vec3 vN, vV, vW; varying float vY;
void main(){
  vec3 n = normalize(vN), v = normalize(vV);
  float f = 1.0 - abs(dot(n, v));
  float rim = pow(f, 2.3);
  float nz = fbm3(vW * 2.0 + vec3(0.0, -uTime * 0.45, uSeed));
  float bands = 0.92 + 0.08 * sin(vW.y * 34.0 - uTime * 2.2 + nz * 4.0);
  float a = (rim * 1.2 + 0.05) * (0.5 + 0.8 * nz) * bands;
  a *= smoothstep(-0.05, 0.75, vY + (nz - 0.5) * 0.5) * 0.72;
  a *= smoothstep(0.2, 0.65, nz + 0.25);
  gl_FragColor = vec4(uCol * a * uA, 1.0);
}`;

function lady() {
  return K.merge([
    lathe([[0.62, 0.02], [0.6, 0.1], [0.5, 0.35], [0.36, 0.65], [0.22, 0.9], [0.13, 1.03], [0.13, 1.2], [0.16, 1.33], [0.15, 1.4], [0.07, 1.45], [0.05, 1.52]], 24),
    K.placed(new THREE.SphereGeometry(0.095, 16, 12), { y: 1.62, s: [1, 1.15, 1] }),
    K.placed(new THREE.SphereGeometry(0.06, 10, 8), { y: 1.69, z: -0.07 }),
    K.placed(cyl(0.03, 0.035, 0.42, 8), { x: 0.3, y: 1.42, z: -0.05, rz: 1.25 }),
    K.placed(cyl(0.03, 0.035, 0.36, 8), { x: -0.14, y: 1.48, z: -0.16, rx: 0.9 }),
  ]);
}
function gent() {
  return K.merge([
    K.placed(cyl(0.06, 0.055, 0.9, 10), { x: -0.09, y: 0.45 }), K.placed(cyl(0.06, 0.055, 0.9, 10), { x: 0.09, y: 0.45 }),
    lathe([[0.16, 0.88], [0.18, 1.1], [0.21, 1.36], [0.19, 1.43], [0.07, 1.48], [0.05, 1.54]], 20),
    K.placed(box(0.34, 0.5, 0.05), { y: 0.82, z: -0.17, rx: -0.12 }),
    K.placed(new THREE.SphereGeometry(0.1, 16, 12), { y: 1.65, s: [1, 1.12, 1] }),
    K.placed(cyl(0.035, 0.04, 0.42, 8), { x: -0.3, y: 1.42, z: 0.05, rz: -1.25 }),
    K.placed(cyl(0.035, 0.04, 0.36, 8), { x: 0.15, y: 1.3, z: 0.18, rx: -1.1 }),
  ]);
}

function piano() {
  const g = new THREE.Group(), lq = mat.lacquer();
  const s = new THREE.Shape(); s.moveTo(-0.76, 0); s.lineTo(-0.76, -2.3); s.quadraticCurveTo(-0.76, -2.75, -0.35, -2.72); s.bezierCurveTo(0.1, -2.68, 0.15, -1.9, 0.45, -1.45); s.bezierCurveTo(0.7, -1.1, 0.76, -0.8, 0.76, -0.4); s.lineTo(0.76, 0); s.closePath();
  const body = new THREE.ExtrudeGeometry(s, { depth: 0.32, bevelEnabled: true, bevelThickness: 0.01, bevelSize: 0.01, bevelSegments: 2, curveSegments: 24 }); body.rotateX(Math.PI / 2);
  g.add(mk(body, lq, { y: 1.04 }));
  const lidG = new THREE.ExtrudeGeometry(s, { depth: 0.022, bevelEnabled: false, curveSegments: 24 }); lidG.rotateX(Math.PI / 2); lidG.translate(0.76, 0, 0);
  const lid = new THREE.Group(); lid.position.set(-0.76, 1.06, 0); lid.rotation.z = 0.52; lid.add(mk(lidG, lq, { y: 0.022 })); g.add(lid);
  g.add(mk(cyl(0.012, 0.012, 0.86, 6), mat.ebony(), { x: 0.55, y: 1.42, z: -1.3, rz: 0.48 }));
  for (const [x, z] of [[-0.62, -0.25], [0.62, -0.25], [-0.35, -2.4]]) g.add(mk(cyl(0.065, 0.045, 0.72, 12), lq, { x, y: 0.36, z }));
  g.add(mk(box(0.3, 0.5, 0.06), lq, { y: 0.3, z: -0.3 }));
  g.add(mk(box(1.5, 0.1, 0.36), lq, { y: 0.74, z: 0.14 }));
  for (const x of [-0.74, 0.74]) g.add(mk(box(0.05, 0.16, 0.36), lq, { x, y: 0.84, z: 0.14 }));
  g.add(mk(box(1.42, 0.12, 0.05), lq, { y: 0.92, z: -0.06 }));
  const stand = mk(box(0.72, 0.32, 0.015), lq, { y: 1.22, z: -0.2, rx: -0.28 }); g.add(stand);
  g.add(mk(new THREE.PlaneGeometry(0.4, 0.28), new THREE.MeshStandardMaterial({ map: T.sheetMusic(), roughness: 0.9 }), { y: 1.23, z: -0.19, rx: -0.28, cast: false }));
  // keys
  const whites = [], blacks = [];
  for (let m = 21; m <= 108; m++) { const pc = m % 12; ([1, 3, 6, 8, 10].includes(pc) ? blacks : whites).push(m); }
  const ww = 1.4 / whites.length, xOf = {};
  whites.forEach((m, i) => { xOf[m] = -0.7 + (i + 0.5) * ww; });
  blacks.forEach((m) => { xOf[m] = (xOf[m - 1] + xOf[m + 1]) / 2; });
  const wIM = new THREE.InstancedMesh(box(ww * 0.92, 0.022, 0.15), mat.ivory(), whites.length);
  const bIM = new THREE.InstancedMesh(box(ww * 0.55, 0.026, 0.092), mat.ebony(), blacks.length);
  const keys = {}, m4 = new THREE.Matrix4(), q = new THREE.Quaternion(), e = new THREE.Euler();
  whites.forEach((m, i) => { keys[m] = { im: wIM, i, x: xOf[m], y: 0.82, len: 0.15, press: 0, until: 0 }; });
  blacks.forEach((m, i) => { keys[m] = { im: bIM, i, x: xOf[m], y: 0.84, len: 0.092, press: 0, until: 0 }; });
  const pose = (k) => { e.set(k.press * 0.065, 0, 0); q.setFromEuler(e); const off = V(0, 0, k.len / 2).applyQuaternion(q); m4.compose(V(k.x, k.y + off.y, -0.02 + off.z), q, V(1, 1, 1)); k.im.setMatrixAt(k.i, m4); };
  Object.values(keys).forEach(pose);
  g.add(wIM, bIM);
  return { group: g, keys, pose, wIM, bIM };
}

function chair() {
  const d = [K.placed(box(0.46, 0.05, 0.46), { y: 0.46 }), K.placed(box(0.46, 0.55, 0.04), { y: 0.75, z: -0.21 })];
  for (const [x, z] of [[-0.2, -0.2], [0.2, -0.2], [-0.2, 0.2], [0.2, 0.2]]) d.push(K.placed(box(0.04, 0.46, 0.04), { x, y: 0.23, z }));
  return K.merge(d);
}

export default async function ballroom(ctx, O) {
  const g = new THREE.Group(); g.position.copy(O);
  const W = 30, D = 36, H = 11, R = T.rng(41), add = (geo, m, o) => { const x = mk(geo, m, o); g.add(x); return x; };

  add(plane(W, D).rotateX(-Math.PI / 2), mat.parquet(), { cast: false });
  add(plane(W, D).rotateX(Math.PI / 2), mat.plaster(), { y: H, cast: false });
  const bm = [];
  for (let z = -15; z <= 15; z += 3) bm.push(K.placed(box(W, 0.45, 0.35), { y: H - 0.22, z }));
  for (let x = -12; x <= 12; x += 3) bm.push(K.placed(box(0.35, 0.45, D), { x, y: H - 0.22 }));
  add(K.merge(bm), mat.paint(), { cast: false });

  const wins = [-10.5, -3.5, 3.5, 10.5];
  const rw = new THREE.Mesh(K.wall(D, H, 0.4, wins.map(z => K.archPath(z, 1.2, 2.6, 6.2))), [mat.wallRose(), mat.plaster()]);
  rw.rotation.y = -Math.PI / 2; rw.position.x = 15.4; rw.castShadow = rw.receiveShadow = true; g.add(rw);
  const lw = new THREE.Mesh(K.wall(D, H, 0.4), mat.wallRose()); lw.rotation.y = Math.PI / 2; lw.position.x = -15.4; lw.receiveShadow = true; g.add(lw);
  const bw = new THREE.Mesh(K.wall(W, H, 0.4, [], [{ cx: 6, w: 1.1, h: 2.4 }]), [mat.wallRose(), mat.plaster()]); bw.position.z = -18.4; bw.receiveShadow = true; g.add(bw);
  const fw = new THREE.Mesh(K.wall(W, H, 0.4, [], [{ cx: 12, w: 1.8, h: 3.2, arch: true }]), [mat.wallRose(), mat.plaster()]); fw.rotation.y = Math.PI; fw.position.z = 18.4; fw.receiveShadow = true; g.add(fw);
  const exitGlow = K.glowDecal(1.6, 2.6, 0xffa060, 0.06); exitGlow.position.set(6, 1.3, -18.9); g.add(exitGlow);
  const ef = K.doorFrame(1.1, 2.4, 0.1); ef.position.set(6, 0, -18); g.add(ef);

  for (const s of [-1, 1]) {
    add(box(0.06, 1.0, D), mat.wainscot(), { x: s * 14.97, y: 0.5 });
    for (const z of [-14, -7, 0, 7, 14]) add(box(0.3, H, 0.7), mat.paint(), { x: s * 14.85, y: H / 2, z });
    add(K.moulding(K.CORNICE, D), mat.plaster(), { x: s * 15, y: H, ry: s > 0 ? Math.PI : 0, cast: false });
  }
  add(K.moulding(K.CORNICE, W), mat.plaster(), { z: -18, y: H, ry: -Math.PI / 2, cast: false });
  add(K.moulding(K.CORNICE, W), mat.plaster(), { z: 18, y: H, ry: Math.PI / 2, cast: false });

  // windows, curtains, the moon
  for (const z of wins) { const f = K.archFrame(2.6, 6.2, { bars: 1, transoms: 3, material: mat.paint() }); f.position.set(15.2, 1.2, z); f.rotation.y = -Math.PI / 2; f.traverse(o => { o.castShadow = true; }); g.add(f); }
  const back = K.backdrop(44, 22, 0x2e3c5c, 0.5); back.position.set(19, 7, 0); back.rotation.y = -Math.PI / 2; g.add(back);
  const [tc, tx] = T.cv(128, 512); tx.fillStyle = '#fff'; tx.fillRect(0, 0, 128, 512); tx.fillStyle = '#000';
  for (let x = 0; x < 128; x++) { const y = 470 + Math.sin(x * 0.3) * 12 + R() * 30; tx.fillRect(x, y, 1, 512 - y); }
  for (let k = 0; k < 14; k++) { tx.beginPath(); tx.ellipse(R() * 128, 250 + R() * 220, 3 + R() * 7, 6 + R() * 14, 0, 0, 7); tx.fill(); }
  const ctex = T.tex(tc, { srgb: false, rep: 1 });
  const curtM = new THREE.MeshStandardMaterial({ color: 0x4a1219, roughness: 0.92, side: THREE.DoubleSide, alphaMap: ctex, alphaTest: 0.5 });
  curtM.onBeforeCompile = (sh) => { sh.uniforms.uTime = K.TIME; sh.vertexShader = 'uniform float uTime;\n' + sh.vertexShader.replace('#include <begin_vertex>', `#include <begin_vertex>
    float sw = (3.6 - position.y) / 7.2; transformed.z += sin(uTime * 0.7 + position.y * 0.4 + modelMatrix[3].z) * 0.08 * sw * sw; transformed.x += sin(uTime * 0.5 + modelMatrix[3].z * 2.0) * 0.04 * sw;`); };
  const cg = new THREE.PlaneGeometry(1.1, 7.2, 10, 24); { const pp = cg.attributes.position; for (let i = 0; i < pp.count; i++) pp.setZ(i, Math.sin(pp.getX(i) * 14) * 0.05); cg.computeVertexNormals(); }
  for (const z of wins) for (const s of [-1, 1]) add(cg, curtM, { x: 14.6, y: 4.6, z: z + s * 1.75, ry: -Math.PI / 2 });

  const spot = new THREE.SpotLight(0xa6bdff, 10, 0, 0.5, 0.45, 0);
  spot.position.set(40, 22, 1); spot.target.position.set(3, 0, 0);
  spot.castShadow = true; spot.shadow.mapSize.set(2048, 2048); spot.shadow.camera.near = 15; spot.shadow.camera.far = 80; spot.shadow.bias = -0.0002; spot.shadow.normalBias = 0.03;
  g.add(spot, spot.target);
  const shafts = [];
  for (const z of wins) { const c = V(15.2, 4.4, z), b = K.beam({ center: c, across: V(0, 0, 1.15), up: V(0, 2.9, 0), dir: V().subVectors(c, spot.position).normalize(), color: 0x9bb4ff, intensity: 0.14 }); g.add(b); shafts.push(b.userData.seg); }

  // mirrors that show the room without us in it
  const [mc, mx] = T.cv(256); { const f = T.field(256, { seed: 44, scale: 4, oct: 5 }); const img = mx.createImageData(256, 256); for (let i = 0; i < f.length; i++) { const v = f[i] > 0.62 ? 200 : 25 + f[i] * 40; img.data.set([v, v, v, 255], i * 4); } mx.putImageData(img, 0, 0); }
  const mirM = new THREE.MeshStandardMaterial({ color: 0xc8c4bc, metalness: 1, roughness: 1, roughnessMap: T.tex(mc, { srgb: false, rep: 2.2 }), envMapIntensity: 1.2 });
  for (const z of wins) {
    add(plane(2.2, 4.4), mirM, { x: -14.96, y: 3.4, z, ry: Math.PI / 2, cast: false });
    const s = new THREE.Shape(); s.moveTo(-1.25, -2.45); s.lineTo(1.25, -2.45); s.lineTo(1.25, 2.45); s.lineTo(-1.25, 2.45); s.closePath(); s.holes.push(K.rectPath(0, -2.2, 2.2, 4.4));
    add(new THREE.ExtrudeGeometry(s, { depth: 0.04, bevelEnabled: true, bevelThickness: 0.03, bevelSize: 0.03, bevelSegments: 3 }), mat.gold(), { x: -14.98, y: 3.4, z, ry: Math.PI / 2 });
  }

  // chandeliers, cold
  const chs = [-6, 6].map((z, i) => { const c = K.chandelier({ arms: 12, radius: 1.5, drop: 2.8, lit: 0, seed: 7 + i }); c.pivot.position.set(0, H - 0.45, z); g.add(c.pivot); return c; });

  // the piano and its candles
  add(box(8, 0.3, 6), mat.parquet(), { y: 0.15, z: -14.6 });
  const pn = piano(); pn.group.position.set(0, 0.3, -11.9); g.add(pn.group);
  ctx.sound.pos.piano = V(0, 1.3, -12.6).add(O);
  const lights = [], flames = [];
  for (const x of [-1.6, 1.6]) {
    add(lathe([[0.16, 0], [0.16, 0.03], [0.05, 0.08], [0.035, 1.1], [0.06, 1.14], [0, 1.16]], 16), mat.brass(), { x, y: 0.3, z: -12.4 });
    const cb = K.candelabra({ seed: 5 + x }); cb.group.position.set(x, 1.45, -12.4); g.add(cb.group); flames.push(...cb.flames);
    const l = K.candleLight(1.7); l.position.set(x, 1.95, -12.3); g.add(l); lights.push(l);
  }

  // chairs pushed to the walls, some fallen; a table of forgotten glasses
  const chG = chair(), cm = mat.darkwood();
  for (let i = 0; i < 16; i++) {
    const s = i % 2 ? 1 : -1, z = -15 + (i >> 1) * 3.9 + (R() - 0.5), fallen = R() < 0.25;
    add(chG, cm, { x: s * 13.9, y: fallen ? 0.23 : 0, z, ry: s > 0 ? -Math.PI / 2 : Math.PI / 2, rx: fallen ? Math.PI / 2 * (R() < 0.5 ? 1 : -1) : 0 });
  }
  add(cyl(0.55, 0.55, 0.04, 28), cm, { x: -11.5, y: 0.75, z: 12.5 });
  add(lathe([[0.25, 0], [0.25, 0.03], [0.05, 0.08], [0.04, 0.7], [0.08, 0.73], [0, 0.73]], 16), cm, { x: -11.5, z: 12.5 });
  const glassG = lathe([[0.025, 0], [0.025, 0.005], [0.004, 0.012], [0.004, 0.1], [0.03, 0.13], [0.035, 0.2], [0.033, 0.2]], 14);
  for (let i = 0; i < 7; i++) { const a = R() * 6.28, r = R() * 0.4; const tip = i === 6; add(glassG, mat.glass(), { x: -11.5 + Math.cos(a) * r, y: tip ? 0.8 : 0.77, z: 12.5 + Math.sin(a) * r, rz: tip ? Math.PI / 2 : 0, cast: false }); }
  const smM = new THREE.MeshStandardMaterial({ map: T.sheetMusic(77), roughness: 0.9, side: THREE.DoubleSide });
  for (let i = 0; i < 14; i++) add(new THREE.PlaneGeometry(0.22, 0.29).rotateX(-Math.PI / 2), smM, { x: (R() - 0.5) * 6, y: 0.31 + 0.002 * i, z: -11 + (R() - 0.5) * 5 + (i > 6 ? 4 : 0), ry: R() * 6, cast: false });

  // the dancers
  const LG = lady(), GG = gent(), couples = [];
  for (let i = 0; i < 6; i++) {
    const u = { uTime: K.TIME, uA: { value: 0 }, uSeed: { value: i * 3.7 }, uCol: { value: new THREE.Color().setHSL(0.58 + (R() - 0.5) * 0.04, 0.5, 0.72) } };
    const m = new THREE.ShaderMaterial({ uniforms: u, vertexShader: GHOST_VS, fragmentShader: GHOST_FS, blending: THREE.AdditiveBlending, depthWrite: false, transparent: true });
    const c = new THREE.Group(), l = new THREE.Mesh(LG, m), gm = new THREE.Mesh(GG, m);
    l.position.z = 0.22; l.rotation.y = Math.PI; gm.position.z = -0.22; c.add(l, gm); c.renderOrder = 7; l.renderOrder = gm.renderOrder = 7;
    g.add(c); couples.push({ g: c, u, a0: i / 6 * Math.PI * 2, s: 0.9 + R() * 0.2, ph: R() * 6 });
  }

  g.add(K.dust({ min: V(-14.5, 0, -17.5), max: V(14.5, 9, 17.5), count: 3200, size: 0.013, shafts, base: 0.03 }));
  g.add(new THREE.HemisphereLight(0x2a3450, 0x0e0b0a, 0.22));

  const cam = K.rig(O, [
    [[-12, 1.7, 15], [0, 2, 0], 50],
    [[-9.2, 1.7, 11], [0, 1.6, 2], 50],
    [[-8.6, 1.7, 4], [0, 1.4, 0], 48],
    [[-10.6, 1.7, -2], [-15, 2.4, -3.6], 46],
    [[-7.2, 1.7, -8], [0, 1.4, -1.5], 48],
    [[-2.2, 1.7, -9.4], [0, 1.0, -13], 50],
    [[0.25, 1.5, -10.9], [0, 0.98, -12.2], 44],
    [[1.6, 1.6, -12.2], [6, 1.6, -18], 50],
  ]);

  const tmp = V();
  return {
    title: 'The Ballroom', group: g, duration: 64, envPos: V(0, 2.5, 0).add(O), look: 1,
    fog: new THREE.FogExp2(0x0a0b12, 0.022),
    grade: { exposure: 1.5, sat: 0.7, contrast: 1.08, tintS: [0.8, 0.92, 1.22], tintH: [1.1, 1.0, 0.9], vignette: 0.7, bloom: 0.065, edge: 0.34 },
    cam,
    lines: [
      { at: 0.04, text: 'Once there was music here. It still plays, for the ones who stopped listening.' },
      { at: 0.24, text: 'The dancers do not see me. They are dreaming of a night that ended long ago.' },
      { at: 0.43, text: 'In the mirror there is no one. I am learning not to mind.' },
      { at: 0.68, text: 'The keys move by themselves, and the song is hers. Elinor\u2019s song. It goes up the narrow stair.' },
    ],
    update(p, t, dt, c) {
      for (const l of lights) l.intensity = 1.7 * K.flick(t, l.position.x);
      for (const ch of chs) { ch.pivot.rotation.z = Math.sin(t * 0.4 + ch.pivot.position.z) * 0.012; }
      // waltz
      const vis = K.smooth(0.03, 0.16, p) * (1 - K.smooth(0.8, 0.94, p));
      const camL = tmp.copy(c.camera.position).sub(O);
      for (const cp of couples) {
        const orbit = cp.a0 + t * 0.11, r = 5.6 + Math.sin(t * 0.3 + cp.ph) * 0.4;
        cp.g.position.set(Math.cos(orbit) * r, 0.03 * Math.abs(Math.sin(t * Math.PI * 84 / 60 / 3 * 1.0 + cp.ph)), 0.5 + Math.sin(orbit) * r);
        cp.g.rotation.y = -t * 1.45 * cp.s + cp.ph;
        const near = K.smooth(1.4, 3.2, cp.g.position.distanceTo(camL));
        cp.u.uA.value = vis * near * (0.7 + 0.3 * Math.sin(t * 2.3 + cp.ph)) * (Math.sin(t * 17 + cp.ph * 5) > 0.97 ? 0.3 : 1);
      }
      // the piano answers the score
      const S = c.sound, now = S.c ? S.c.currentTime : 0;
      for (const ev of S.events) {
        if (ev.done || ev.box || ev.t > now) continue; ev.done = true;
        const k = pn.keys[ev.m]; if (k) { k.until = ev.t + ev.d; }
      }
      let dw = false, db = false;
      for (const k of Object.values(pn.keys)) {
        const target = now < k.until ? 1 : 0, prev = k.press;
        k.press += (target - k.press) * Math.min(1, dt * (target ? 40 : 14));
        if (Math.abs(prev - k.press) > 0.002) { pn.pose(k); if (k.im === pn.wIM) dw = true; else db = true; }
      }
      if (dw) pn.wIM.instanceMatrix.needsUpdate = true; if (db) pn.bIM.instanceMatrix.needsUpdate = true;
    },
  };
}
