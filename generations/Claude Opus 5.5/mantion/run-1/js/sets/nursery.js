// V. Elinor's Room: the attic nursery, the music box, the letter, and the light that comes for us.
import * as THREE from 'three';
import * as K from '../kit.js';
import * as T from '../tex.js';
const { V, mk, box, plane, cyl, lathe, mat } = K;

function slopeMatrix(side) {
  const s = V(5 * -side, 3.6, 0).normalize().multiplyScalar(1), n = V(3.6 * -side, -5, 0).normalize().multiplyScalar(1);
  // side -1: left slope, +1: right slope
  const u = V(0, 0, side < 0 ? -1 : 1);
  if (side < 0) { s.set(5, 3.6, 0).normalize(); n.set(3.6, -5, 0).normalize(); } else { s.set(-5, 3.6, 0).normalize(); n.set(-3.6, -5, 0).normalize(); }
  return new THREE.Matrix4().makeBasis(u, s, n).setPosition(side * 2.5, 3.4, 0);
}

function horse() {
  const g = new THREE.Group(), dp = T.dapple(), body = new THREE.MeshStandardMaterial({ map: dp.map, normalMap: dp.normal, roughnessMap: dp.rough, roughness: 1 });
  const red = new THREE.MeshStandardMaterial({ color: 0x7a1a14, roughness: 0.5 }), dark = mat.darkwood();
  g.add(mk(new THREE.CapsuleGeometry(0.13, 0.42, 8, 16), body, { y: 0.62, rz: Math.PI / 2 }));
  g.add(mk(new THREE.CapsuleGeometry(0.08, 0.26, 6, 12), body, { x: 0.3, y: 0.8, rz: -0.55 }));
  g.add(mk(new THREE.CapsuleGeometry(0.07, 0.18, 6, 12), body, { x: 0.45, y: 0.93, rz: -(Math.PI / 2 + 0.55) }));
  for (const z of [-0.035, 0.035]) { g.add(mk(new THREE.ConeGeometry(0.022, 0.07, 6), body, { x: 0.37, y: 1.04, z })); g.add(mk(new THREE.SphereGeometry(0.012, 8, 6), mat.ebony(), { x: 0.47, y: 0.97, z: z * 1.6 })); }
  g.add(mk(box(0.22, 0.05, 0.04), new THREE.MeshStandardMaterial({ color: 0x2a1a10, roughness: 0.9 }), { x: 0.27, y: 0.9, rz: -0.55 }));
  g.add(mk(new THREE.ConeGeometry(0.05, 0.34, 8), new THREE.MeshStandardMaterial({ color: 0x2a1a10, roughness: 0.95 }), { x: -0.38, y: 0.56, rz: -2.5 }));
  g.add(mk(box(0.24, 0.04, 0.27), red, { x: -0.02, y: 0.76 }));
  for (const [x, a] of [[0.2, -0.22], [-0.2, 0.22]]) for (const z of [-0.08, 0.08]) g.add(mk(cyl(0.028, 0.035, 0.46, 8), body, { x: x + a * -0.3, y: 0.36, z, rz: a }));
  const pts = []; for (let i = 0; i <= 20; i++) { const a = -0.42 + i / 20 * 0.84; pts.push(V(1.24 * Math.sin(a), 1.24 - 1.24 * Math.cos(a) + 0.03, 0)); }
  const rk = new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 40, 0.022, 6);
  for (const z of [-0.12, 0.12]) g.add(mk(rk, red, { z }));
  for (const x of [-0.34, 0.34]) g.add(mk(cyl(0.015, 0.015, 0.26, 6), dark, { x, y: 0.1, rx: Math.PI / 2 }));
  return g;
}

export default async function nursery(ctx, O) {
  const g = new THREE.Group(); g.position.copy(O);
  const R = T.rng(51), add = (geo, m, o) => { const x = mk(geo, m, o); g.add(x); return x; };

  // floor with the hatch we climb through
  const fs = new THREE.Shape(); fs.moveTo(-5, -8); fs.lineTo(5, -8); fs.lineTo(5, 8); fs.lineTo(-5, 8); fs.closePath(); fs.holes.push(K.rectPath(0, -6.8, 1.2, 1.4));
  add(new THREE.ShapeGeometry(fs).rotateX(-Math.PI / 2), mat.boards(), { cast: false });
  const sh = mat.darkwood();
  add(box(1.2, 3, 0.05), sh, { y: -1.5, z: 5.4 - 0.025 }); add(box(1.2, 3, 0.05), sh, { y: -1.5, z: 6.8 + 0.025 });
  add(box(0.05, 3, 1.4), sh, { x: -0.625, y: -1.5, z: 6.1 }); add(box(0.05, 3, 1.4), sh, { x: 0.625, y: -1.5, z: 6.1 });
  for (let i = 0; i < 6; i++) add(box(1.1, 0.05, 0.08), sh, { y: -2.6 + i * 0.45, z: 6.65 });

  // roof, rafters, gables, knee walls
  for (const side of [-1, 1]) { const m = add(plane(16, 6.16), mat.boards(), { cast: false }); m.matrixAutoUpdate = false; m.matrix.copy(slopeMatrix(side)); m.receiveShadow = true; }
  const rafter = box(0.1, 0.2, 6.3), rIM = new THREE.InstancedMesh(rafter, mat.darkwood(), 42), m4 = new THREE.Matrix4(); let ri = 0;
  for (const side of [-1, 1]) for (let z = -7.6; z <= 7.7; z += 0.76) {
    const s = side < 0 ? V(5, 3.6, 0).normalize() : V(-5, 3.6, 0).normalize(), x = side < 0 ? V(0, 0, 1) : V(0, 0, -1), y = V().crossVectors(s, x);
    m4.makeBasis(x, y, s).setPosition(V(side * 2.5, 3.4, z).addScaledVector(y, 0.1)); if (ri < 42) rIM.setMatrixAt(ri++, m4);
  }
  rIM.count = ri; rIM.castShadow = true; g.add(rIM);
  for (let z = -7.2; z <= 7.2; z += 2.4) add(box(4.0, 0.14, 0.12), mat.darkwood(), { y: 3.7, z });
  add(box(0.16, 0.24, 16), mat.darkwood(), { y: 5.05 });
  for (const s of [-1, 1]) add(plane(16, 1.6).rotateY(-s * Math.PI / 2), mat.paint(), { x: s * 5, y: 0.8, cast: false });
  const gs = (hole) => { const s = new THREE.Shape(); s.moveTo(-5, 0); s.lineTo(5, 0); s.lineTo(5, 1.6); s.lineTo(0, 5.2); s.lineTo(-5, 1.6); s.closePath(); if (hole) s.holes.push(K.circlePath(0, 3.2, 0.66)); return new THREE.ExtrudeGeometry(s, { depth: 0.25, bevelEnabled: false, curveSegments: 32 }); };
  add(gs(true), [mat.boards(), mat.darkwood()], { z: -8.25 });
  add(gs(false), mat.boards(), { z: 8.25, ry: Math.PI });

  // the round window and the light beyond it
  const ow = new THREE.Group(); ow.position.set(0, 3.2, -8.1); g.add(ow);
  ow.add(mk(new THREE.TorusGeometry(0.64, 0.05, 8, 40), mat.darkwood()), mk(box(1.3, 0.05, 0.05), mat.darkwood()), mk(box(0.05, 1.3, 0.05), mat.darkwood()));
  const back = K.backdrop(6, 6, 0x34466a, 0.8); back.position.set(0, 3, -10); g.add(back);
  const spot = new THREE.SpotLight(0xa8bcff, 3.2, 0, 0.16, 0.5, 0); spot.position.set(0, 8.06, -14); spot.target.position.set(0, 0.75, -4.97);
  spot.castShadow = true; spot.shadow.mapSize.set(1024, 1024); spot.shadow.camera.near = 4; spot.shadow.camera.far = 30; spot.shadow.bias = -0.0003; spot.shadow.normalBias = 0.02;
  g.add(spot, spot.target);
  const sdir = V().subVectors(spot.target.position, spot.position).normalize();
  const bm = K.beam({ center: V(0, 3.2, -8.05), across: V(0.6, 0, 0), up: V(0, 0.6, 0), dir: sdir, color: 0xa8bcff, intensity: 0.32, nv: 3, nh: 3 });
  g.add(bm);
  const moonC = new THREE.Color(0xa8bcff), dawnC = new THREE.Color(0xffc98a), tmpC = new THREE.Color();

  // the crib
  const wp = mat.paint(), crib = new THREE.Group(); crib.position.set(-3.4, 0, -3.6); crib.rotation.y = 0.12; g.add(crib);
  for (const [x, z] of [[-0.66, -0.36], [0.66, -0.36], [-0.66, 0.36], [0.66, 0.36]]) crib.add(mk(box(0.05, 1.0, 0.05), wp, { x, y: 0.5, z }));
  for (const y of [0.3, 0.95]) { for (const z of [-0.36, 0.36]) crib.add(mk(box(1.32, 0.04, 0.04), wp, { y, z })); for (const x of [-0.66, 0.66]) crib.add(mk(box(0.04, 0.04, 0.72), wp, { x, y })); }
  const bar = cyl(0.009, 0.009, 0.65, 6), bars = [];
  for (let i = 1; i < 14; i++) for (const z of [-0.36, 0.36]) bars.push(K.placed(bar, { x: -0.66 + i * 0.094, y: 0.625, z }));
  for (let i = 1; i < 8; i++) for (const x of [-0.66, 0.66]) bars.push(K.placed(bar, { x, y: 0.625, z: -0.36 + i * 0.09 }));
  crib.add(mk(K.merge(bars), wp));
  crib.add(mk(box(1.26, 0.12, 0.66), mat.cloth(), { y: 0.36 }));
  crib.add(mk(K.sheet(0.7, 0.06, 0.5, { seed: 12, flare: 0.02, amp: 0.01 }), mat.cloth(), { x: 0.2, y: 0.42 }));

  // the rocking horse keeps her time
  const hp = new THREE.Group(), hi = horse(); hi.position.y = -1.27; hp.add(hi);
  const hBase = V(2.7, 1.27, -1.2), hRy = Math.PI + 0.5; hp.position.copy(hBase); g.add(hp);
  hp.traverse(o => { if (o.isMesh) { o.castShadow = true; o.receiveShadow = true; } });

  // a small bed, a quilt, a doll that watches
  const bed = new THREE.Group(); bed.position.set(-3.55, 0, 3.0); bed.rotation.y = Math.PI / 2; g.add(bed);
  bed.add(mk(box(0.85, 0.32, 1.75), mat.darkwood(), { y: 0.2 }), mk(box(0.85, 0.75, 0.06), mat.darkwood(), { y: 0.42, z: -0.88 }), mk(box(0.85, 0.5, 0.06), mat.darkwood(), { y: 0.3, z: 0.88 }));
  const qt = T.quilt();
  bed.add(mk(K.sheet(0.84, 0.16, 1.6, { seed: 21, flare: 0.08, amp: 0.012 }), new THREE.MeshStandardMaterial({ map: qt.map, normalMap: qt.normal, roughness: 0.95, side: THREE.DoubleSide }), { y: 0.36, z: 0.05 }));
  bed.add(mk(new THREE.CapsuleGeometry(0.11, 0.42, 6, 12), mat.cloth(), { y: 0.58, z: -0.62, rz: Math.PI / 2, s: [1, 1, 0.55] }));
  const doll = new THREE.Group(); doll.position.set(0.12, 0.52, -0.3); bed.add(doll);
  doll.add(mk(lathe([[0.11, 0], [0.1, 0.06], [0.06, 0.16], [0.045, 0.22], [0.02, 0.25]], 14), new THREE.MeshStandardMaterial({ color: 0x6a5a7a, roughness: 0.9 })));
  const head = new THREE.Group(); head.position.y = 0.3; doll.add(head);
  head.add(mk(new THREE.SphereGeometry(0.055, 18, 14), mat.ivory()), mk(new THREE.SphereGeometry(0.06, 14, 10, 0, Math.PI * 2, 0, 1.3), new THREE.MeshStandardMaterial({ color: 0x3a2412, roughness: 0.9 }), { y: 0.008, rx: -0.3 }));
  for (const x of [-0.019, 0.019]) head.add(mk(new THREE.SphereGeometry(0.008, 8, 6), mat.ebony(), { x, y: 0.008, z: 0.05 }));

  // letter blocks
  ['E', 'L', 'I'].forEach((ch, i) => { const t = T.blockFace(ch, ['#7a3a2a', '#3a5a7a', '#5a6a3a'][i]); add(box(0.12, 0.12, 0.12), new THREE.MeshStandardMaterial({ map: t, roughness: 0.7 }), { x: 1.6 + i * 0.17, y: 0.06 + (i === 2 ? 0.12 : 0), z: -2.4 + (i === 2 ? -0.08 : 0), ry: (R() - 0.5) * 0.6 }); });

  // drawings pinned to the walls
  const pin = new THREE.MeshStandardMaterial({ color: 0x9a1a1a, roughness: 0.4 });
  [[-4.97, 0.95, -0.8, 0], [-4.97, 1.05, 0.1, 1], [4.97, 1.0, 0.6, 2]].forEach(([x, y, z, k]) => {
    const d = add(new THREE.PlaneGeometry(0.5, 0.39), new THREE.MeshStandardMaterial({ map: T.drawing(60 + k, k), roughness: 0.9 }), { x, y, z, ry: x < 0 ? Math.PI / 2 : -Math.PI / 2, rz: (R() - 0.5) * 0.12, cast: false });
    add(new THREE.SphereGeometry(0.012, 8, 6), pin, { x: x + (x < 0 ? 0.01 : -0.01), y: y + 0.17, z });
  });

  // the table under the window: music box, candle stub, the letter
  const tw = mat.darkwood().clone(); tw.roughnessMap = null; tw.roughness = 0.82; tw.envMapIntensity = 0.4;
  add(cyl(0.46, 0.46, 0.04, 32), tw, { y: 0.72, z: -5.2 });
  add(lathe([[0.22, 0], [0.22, 0.03], [0.06, 0.08], [0.05, 0.4], [0.08, 0.55], [0.04, 0.7], [0, 0.7]], 16), mat.darkwood(), { z: -5.2 });
  const mb = new THREE.Group(); mb.position.set(-0.14, 0.74, -5.28); mb.rotation.y = 0.35; g.add(mb);
  mb.add(mk(box(0.22, 0.1, 0.16), mat.darkwood(), { y: 0.05 }));
  mb.add(mk(plane(0.2, 0.14).rotateX(-Math.PI / 2), new THREE.MeshStandardMaterial({ color: 0x5a0e14, roughness: 1 }), { y: 0.095, cast: false }));
  const lidP = new THREE.Group(); lidP.position.set(0, 0.1, -0.08); lidP.rotation.x = -1.95; mb.add(lidP);
  lidP.add(mk(box(0.22, 0.014, 0.16), mat.darkwood(), { z: 0.08 }));
  const ball = new THREE.Group(); ball.position.y = 0.1; mb.add(ball);
  ball.add(mk(lathe([[0.03, 0.03], [0.012, 0.045], [0.008, 0.07], [0, 0.072]], 12), mat.ivory()), mk(new THREE.ConeGeometry(0.035, 0.02, 14, 1, true), new THREE.MeshStandardMaterial({ color: 0xe8c8d0, roughness: 0.8, side: THREE.DoubleSide }), { y: 0.035 }), mk(new THREE.SphereGeometry(0.008, 8, 6), mat.ivory(), { y: 0.08 }), mk(cyl(0.002, 0.002, 0.03, 4), mat.brass(), { y: 0.015 }));
  const boxGlow = K.glowSprite(0xffd8a0, 0.35, 0.3); boxGlow.position.set(-0.14, 0.88, -5.28); g.add(boxGlow);
  ctx.sound.pos.box = V(-0.14, 0.85, -5.28).add(O);
  const stub = K.candle({ h: 0.045, r: 0.028, seed: 77 }); stub.group.position.set(0.3, 0.74, -5.42); g.add(stub.group);
  add(cyl(0.05, 0.05, 0.006, 16), mat.brass(), { x: 0.3, y: 0.743, z: -5.42 });
  const cl = K.candleLight(1.4); cl.position.set(0.3, 0.9, -5.4); g.add(cl);
  const ltex = await T.letter();
  const letterM = new THREE.MeshStandardMaterial({ map: ltex, roughness: 0.85, emissive: 0xffe2b0, emissiveMap: ltex, emissiveIntensity: 0 });
  add(new THREE.PlaneGeometry(0.21, 0.28).rotateX(-Math.PI / 2), letterM, { x: 0.12, y: 0.745, z: -5.05, ry: -0.2, cast: false });

  // paper stars on threads
  const ss = new THREE.Shape(); for (let i = 0; i < 10; i++) { const a = i / 10 * Math.PI * 2 + Math.PI / 2, r = i % 2 ? 0.045 : 0.11; i ? ss.lineTo(Math.cos(a) * r, Math.sin(a) * r) : ss.moveTo(Math.cos(a) * r, Math.sin(a) * r); } ss.closePath();
  const starG = new THREE.ExtrudeGeometry(ss, { depth: 0.006, bevelEnabled: false }), starM = new THREE.MeshStandardMaterial({ color: 0xe9d9a2, roughness: 0.7, emissive: 0xffd890, emissiveIntensity: 0.04, side: THREE.DoubleSide });
  const threadM = new THREE.LineBasicMaterial({ color: 0x6a6050, transparent: true, opacity: 0.5 }), stars = [];
  for (let i = 0; i < 16; i++) {
    const x = (R() - 0.5) * 5, z = -7 + R() * 11, top = 5.2 - Math.abs(x) * 0.72 - 0.1, y = Math.min(top - 0.4, 2.4 + R() * 1.3);
    const s = mk(starG, starM, { x, y, z, s: 0.7 + R() * 0.6 }); g.add(s);
    const tg = new THREE.BufferGeometry().setFromPoints([V(x, y + 0.1, z), V(x, top, z)]); g.add(new THREE.Line(tg, threadM));
    stars.push({ m: s, sp: (R() - 0.5) * 0.6, ph: R() * 6 });
  }

  // a trunk
  add(box(1.0, 0.5, 0.55), mat.darkwood(), { x: 4.2, y: 0.25, z: -6.6, ry: -0.2 });
  for (const dx of [-0.3, 0.3]) add(box(0.04, 0.52, 0.57), mat.brass(), { x: 4.2 + dx * Math.cos(0.2), y: 0.25, z: -6.6 + dx * Math.sin(0.2), ry: -0.2 });

  const dm = K.dust({ min: V(-4.8, 0, -7.8), max: V(4.8, 4.5, 7.8), count: 2400, size: 0.011, shafts: [bm.userData.seg], base: 0.035, color: 0xe8dcc8 });
  g.add(dm);
  const hemi = new THREE.HemisphereLight(0x3a4666, 0x1a130c, 0.75); g.add(hemi);
  const bounce = new THREE.PointLight(0x7084c0, 7, 0, 2); bounce.position.set(0, 3.4, -5.5); g.add(bounce);

  const cam = K.rig(O, [
    [[0, -0.9, 6.15], [0, 1.2, 3.0], 52],
    [[0, 1.45, 6.0], [0, 2.3, 0], 52],
    [[-0.6, 1.6, 4.4], [-3.5, 0.8, 2.6], 50],
    [[0.5, 1.6, 2.9], [2.9, 0.7, -1.3], 50],
    [[0.3, 1.55, 0.6], [-4.9, 1.0, -0.3], 50],
    [[0.0, 1.5, -3.0], [0, 0.78, -5.6], 48],
    [[0.0, 1.32, -4.45], [0.06, 0.74, -5.1], 44],
    [[0.0, 1.4, -4.9], [0, 3.1, -8], 50],
    [[0.0, 1.62, -5.7], [0, 3.3, -8.2], 54],
  ]);

  let resolved = false, lastSwing = 0, glowT = 0;
  const fog = new THREE.FogExp2(0x0b0a0c, 0.035), fogA = new THREE.Color(0x0b0a0c), fogB = new THREE.Color(0x3a2a1c);
  const grade = { exposure: 1.55, sat: 0.72, contrast: 1.06, tintS: [0.86, 0.92, 1.14], tintH: [1.12, 1.0, 0.86], vignette: 0.75, bloom: 0.06, edge: 0.34 };
  return {
    title: 'Elinor\u2019s Room', group: g, duration: 70, envPos: V(0, 2, -1).add(O), look: 1, fog, grade, cam,
    lines: [
      { at: 0.05, text: 'Elinor\u2019s room. The rocking horse still keeps her time.' },
      { at: 0.27, text: 'I promised I would come back before the candle burned down.' },
      { at: 0.44, text: 'Then the fever came, and the snow, and I did not come back.' },
      { at: 0.6, text: '\u201cI waited for you by the window until the candle went out. Then I grew up, and grew old.\u201d', letter: true },
      { at: 0.7, text: '\u201cI forgave you a long time ago. Go where it is warm. I will meet you there.\u201d', letter: true },
      { at: 0.84, text: 'The door was never locked. I was only afraid to leave.' },
    ],
    update(p, t, dt, c) {
      // rocking horse
      const th = Math.sin(t * 2.0) * 0.16 * (1 - K.smooth(0.7, 0.95, p) * 0.7);
      hp.rotation.set(0, hRy, th);
      hp.position.set(hBase.x - Math.cos(hRy) * 1.24 * th, hBase.y, hBase.z + Math.sin(hRy) * 1.24 * th);
      const sw = Math.cos(t * 2.0); if (Math.sign(sw) !== Math.sign(lastSwing) && c.sound.c) c.sound.creak({ dur: 0.45, f: 160 + R() * 30, vol: 0.035 }); lastSwing = sw;
      // the doll turns her head
      const cl2 = head.worldToLocal(c.camera.position.clone()); head.rotation.y += THREE.MathUtils.clamp(Math.atan2(cl2.x, cl2.z), -0.05, 0.05) * dt * 4;
      head.rotation.y = THREE.MathUtils.clamp(head.rotation.y, -1.3, 1.3);
      // music box
      ball.rotation.y += dt * 1.4;
      for (const ev of c.sound.events) if (ev.box && !ev.seen && c.sound.c && ev.t <= c.sound.c.currentTime) { ev.seen = true; glowT = 1; }
      glowT *= Math.exp(-dt * 3); boxGlow.material.uniforms.uI.value = 0.25 + glowT * 0.5 + K.smooth(0.5, 0.65, p) * 0.4;
      // stars turn
      for (const s of stars) s.m.rotation.y = s.ph + t * s.sp;
      cl.intensity = 0.9 * K.flick(t, 7);
      // the letter is read; then the light comes
      letterM.emissiveIntensity = K.smooth(0.55, 0.66, p) * 0.35;
      if (p > 0.6 && !resolved) { resolved = true; c.sound.resolve(); }
      if (p < 0.3) resolved = false;
      const d = K.smooth(0.7, 0.98, p), d2 = d * d;
      tmpC.copy(moonC).lerp(dawnC, d); spot.color.copy(tmpC); bm.material.uniforms.uCol.value.copy(tmpC);
      spot.intensity = 3.2 + d2 * 48; bm.material.uniforms.uI.value = 0.32 + d2 * 2.2;
      dm.material.uniforms.uColor.value.copy(tmpC); dm.material.uniforms.uBase.value = 0.035 + d * 0.2;
      back.material.uniforms.uI.value = 0.8 + d2 * 12; back.material.uniforms.uCol.value.copy(tmpC);
      fog.color.copy(fogA).lerp(fogB, d); hemi.intensity = 0.75 + d * 0.5; bounce.color.copy(tmpC);
      starM.emissiveIntensity = 0.04 + d * 0.5;
      grade.exposure = 1.55 + d * 0.4; grade.tintS = [0.86 + d * 0.2, 0.92 + d * 0.05, 1.14 - d * 0.2];
      return { white: K.smooth(0.9, 1.0, p) };
    },
  };
}
