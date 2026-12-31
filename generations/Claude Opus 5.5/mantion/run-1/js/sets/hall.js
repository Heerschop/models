// II. The Grand Hall: moonlight through tall windows, a chandelier, the stopped clock, the sheets.
import * as THREE from 'three';
import * as K from '../kit.js';
import * as T from '../tex.js';
const { V, mk, box, plane, cyl, lathe, mat } = K;

export default async function hall(ctx, O) {
  const g = new THREE.Group(); g.position.copy(O);
  const W = 24, D = 36, H = 13, R = T.rng(21), add = (geo, m, o) => { const x = mk(geo, m, o); g.add(x); return x; };

  add(plane(W, D).rotateX(-Math.PI / 2), mat.marble(), { cast: false });
  add(plane(W, D).rotateX(Math.PI / 2), mat.plasterDark(), { y: H, cast: false });
  const beams = [];
  for (let z = -16; z <= 16; z += 4) beams.push(K.placed(box(W, 0.55, 0.4), { y: H - 0.27, z }));
  for (let x = -8; x <= 8; x += 4) beams.push(K.placed(box(0.4, 0.55, D), { x, y: H - 0.27 }));
  add(K.merge(beams), mat.darkwood(), { cast: false });
  add(lathe([[0, -0.3], [0.5, -0.26], [0.7, -0.14], [0.9, -0.06], [1.0, 0]], 24), mat.plaster(), { y: H - 0.55, z: 2, cast: false });

  // walls
  const wins = [-8, 0, 8];
  const lw = new THREE.Mesh(K.wall(D, H, 0.6, wins.map(z => K.archPath(z, 1.7, 2.8, 6.4))), [mat.wallGreen(), mat.plaster()]);
  lw.rotation.y = Math.PI / 2; lw.position.x = -12.6; lw.castShadow = lw.receiveShadow = true; g.add(lw);
  const rw = new THREE.Mesh(K.wall(D, H, 0.6, [], [{ cx: -10, w: 1.8, h: 3.4 }, { cx: 10, w: 1.8, h: 3.4 }]), [mat.wallGreen(), mat.plaster()]);
  rw.rotation.y = -Math.PI / 2; rw.position.x = 12.6; rw.castShadow = rw.receiveShadow = true; g.add(rw);
  const bw = new THREE.Mesh(K.wall(W, H, 0.6, [K.archPath(0, 6.6, 3.8, 5.8), K.archPath(-7.5, 4.2, 2.2, 3.4), K.archPath(7.5, 4.2, 2.2, 3.4)]), [mat.wallGreen(), mat.plaster()]);
  bw.position.z = -18.6; bw.receiveShadow = true; g.add(bw);
  const fw = new THREE.Mesh(K.wall(W, H, 0.6, [], [{ cx: 0, w: 3.2, h: 5.2, arch: true }]), [mat.wallGreen(), mat.plaster()]);
  fw.rotation.y = Math.PI; fw.position.z = 18.6; fw.receiveShadow = true; g.add(fw);

  // panelling, rails, cornice
  const segs = { L: [[-18, 18]], R: [[-18, -11], [-9, 0.3], [3.7, 9], [11, 18]], F: [[-12, -1.8], [1.8, 12]] };
  for (const [a, b] of segs.L) { add(box(0.06, 1.2, b - a), mat.wainscot(), { x: -11.97, y: 0.6, z: (a + b) / 2 }); add(box(0.08, 0.07, b - a), mat.darkwood(), { x: -11.95, y: 1.22, z: (a + b) / 2 }); }
  for (const [a, b] of segs.R) { add(box(0.06, 1.2, b - a), mat.wainscot(), { x: 11.97, y: 0.6, z: (a + b) / 2 }); add(box(0.08, 0.07, b - a), mat.darkwood(), { x: 11.95, y: 1.22, z: (a + b) / 2 }); }
  for (const [a, b] of segs.F) { add(box(b - a, 1.2, 0.06), mat.wainscot(), { x: (a + b) / 2, y: 0.6, z: 17.97 }); }
  const cor = mat.plaster();
  add(K.moulding(K.CORNICE, D), cor, { x: -12, y: H, cast: false }); add(K.moulding(K.CORNICE, D), cor, { x: 12, y: H, ry: Math.PI, cast: false });
  add(K.moulding(K.CORNICE, W), cor, { z: -18, y: H, ry: -Math.PI / 2, cast: false }); add(K.moulding(K.CORNICE, W), cor, { z: 18, y: H, ry: Math.PI / 2, cast: false });

  // windows and the night outside
  for (const z of wins) { const f = K.archFrame(2.8, 6.4, { bars: 1, transoms: 3 }); f.position.set(-12.3, 1.7, -z); f.rotation.y = Math.PI / 2; f.traverse(o => { o.castShadow = true; }); g.add(f); }
  const back = K.backdrop(46, 24, 0x2c3a58, 0.55); back.position.set(-17, 8, 0); back.rotation.y = Math.PI / 2; g.add(back);

  const spot = new THREE.SpotLight(0xa8bfff, 10, 0, 0.56, 0.45, 0);
  spot.position.set(-32, 21, 4); spot.target.position.set(-1, 0, -1);
  spot.castShadow = true; spot.shadow.mapSize.set(2048, 2048); spot.shadow.camera.near = 12; spot.shadow.camera.far = 70; spot.shadow.bias = -0.0002; spot.shadow.normalBias = 0.03;
  g.add(spot, spot.target);
  const shafts = [];
  for (const z of wins) {
    const c = V(-12.1, 4.9, -z), dir = V().subVectors(c, spot.position).normalize();
    const b = K.beam({ center: c, across: V(0, 0, 1.25), up: V(0, 2.9, 0), dir, color: 0x9db6ff, intensity: 0.16 }); g.add(b); shafts.push(b.userData.seg);
  }
  // stained glass over the landing
  const sg = new THREE.Mesh(new THREE.PlaneGeometry(4.2, 6.2), new THREE.MeshStandardMaterial({ color: 0x000000, emissive: 0xffffff, emissiveMap: T.stained(), emissiveIntensity: 1.6 }));
  sg.position.set(0, 9.5, -18.35); g.add(sg);
  const sb = K.beam({ center: V(0, 9.4, -18.2), across: V(1.7, 0, 0), up: V(0, 2.5, 0), dir: V(0.05, -0.5, 1).normalize(), floorY: 4.2, color: 0x8f78ff, intensity: 0.1, nv: 3, nh: 2 });
  g.add(sb); shafts.push(sb.userData.seg);

  // staircase
  for (let i = 0; i < 14; i++) {
    const h = 0.3 * (i + 1), z = -6.25 - 0.5 * i;
    add(box(6, h, 0.5), mat.marbleWhite(), { y: h / 2, z });
    add(box(1.6, h + 0.012, 0.52), mat.carpet(), { y: h / 2 + 0.006, z: z + 0.01, cast: false });
  }
  add(box(20, 4.2, 5), [mat.wainscot(), mat.wainscot(), mat.marble(), mat.marble(), mat.wainscot(), mat.wainscot()], { y: 2.1, z: -15.5 });
  add(plane(1.6, 5).rotateX(-Math.PI / 2), mat.carpet(), { y: 4.205, z: -15.5, cast: false });
  const bal = lathe([[0.06, 0], [0.06, 0.06], [0.04, 0.08], [0.035, 0.2], [0.055, 0.35], [0.05, 0.45], [0.025, 0.6], [0.03, 0.7], [0.045, 0.74], [0.045, 0.8], [0, 0.8]], 10);
  const bp = [];
  for (const s of [-1, 1]) {
    for (let i = 0; i < 14; i++) bp.push([s * 3.1, 0.3 * (i + 1), -6.25 - 0.5 * i]);
    for (let x = 3.35; x < 10; x += 0.3) bp.push([s * x, 4.2, -13.1]);
  }
  const bim = new THREE.InstancedMesh(bal, mat.marbleWhite(), bp.length), m4 = new THREE.Matrix4();
  bp.forEach(([x, y, z], i) => { m4.makeTranslation(x, y, z); bim.setMatrixAt(i, m4); }); bim.castShadow = bim.receiveShadow = true; g.add(bim);
  const sl = Math.hypot(7, 4.2), sa = Math.atan2(4.2, 7);
  for (const s of [-1, 1]) {
    add(box(0.14, 0.09, sl), mat.darkwood(), { x: s * 3.1, y: 2.1 + 0.85, z: -9.5, rx: sa });
    add(box(6.7, 0.09, 0.14), mat.darkwood(), { x: s * 6.6, y: 5.05, z: -13.1 });
    for (const [y0, z] of [[0, -5.95], [4.2, -13.1]]) { add(box(0.3, 1.1, 0.3), mat.darkwood(), { x: s * 3.1, y: y0 + 0.55, z }); add(new THREE.SphereGeometry(0.14, 14, 10), mat.darkwood(), { x: s * 3.1, y: y0 + 1.22, z }); }
  }

  // columns
  const colG = lathe([[0.6, 0], [0.6, 0.22], [0.5, 0.28], [0.52, 0.38], [0.42, 0.48], [0.37, 0.55], [0.35, 6.5], [0.33, 12.1], [0.4, 12.2], [0.5, 12.42], [0.62, 12.6], [0.62, 13], [0, 13]], 28);
  for (const x of [-10.5, 10.5]) for (const z of [-4, 4, 12]) { if (x > 0 && z === 4) continue; add(colG, mat.marbleWhite(), { x, z }); }

  // fireplace and the family portrait
  add(box(0.4, 1.5, 0.35), mat.marbleWhite(), { x: 11.8, y: 0.75, z: 0.7 }); add(box(0.4, 1.5, 0.35), mat.marbleWhite(), { x: 11.8, y: 0.75, z: 3.3 });
  add(box(0.62, 0.14, 3.5), mat.marbleWhite(), { x: 11.7, y: 1.57, z: 2 }); add(box(0.3, 0.3, 2.9), mat.marbleWhite(), { x: 11.85, y: 1.35, z: 2 });
  add(box(0.1, 1.2, 2.3), mat.black(), { x: 11.96, y: 0.6, z: 2, cast: false }); add(box(1.1, 0.05, 3.4), mat.stone(), { x: 11.45, y: 0.025, z: 2, cast: false });
  for (let i = 0; i < 9; i++) add(new THREE.SphereGeometry(0.08 + R() * 0.08, 8, 6), mat.black(), { x: 11.6 + R() * 0.25, y: 0.04, z: 1.4 + R() * 1.2, s: [1, 0.4, 1], cast: false });
  const fam = K.portrait({ w: 1.6, h: 2.1, seed: 77, kind: 'man', fw: 0.14 }); fam.group.position.set(11.92, 3.9, 2); fam.group.rotation.y = -Math.PI / 2; g.add(fam.group);

  // the clock that stopped at seven past three
  const clock = new THREE.Group(); clock.position.set(11.6, 0, -6); clock.rotation.y = -Math.PI / 2; g.add(clock);
  const cm = mat.darkwood();
  for (const [w, h, d, y] of [[0.62, 0.95, 0.42, 0.475], [0.5, 1.25, 0.36, 1.575], [0.64, 0.62, 0.44, 2.51], [0.72, 0.12, 0.5, 2.88]]) clock.add(mk(box(w, h, d), cm, { y }));
  clock.add(mk(new THREE.PlaneGeometry(0.44, 0.44), new THREE.MeshStandardMaterial({ map: T.clockFace(), roughness: 0.5 }), { y: 2.51, z: 0.222, cast: false }));
  const pend = new THREE.Group(); pend.position.set(0, 2.15, 0.12); clock.add(pend);
  pend.add(mk(box(0.012, 0.9, 0.01), mat.brass(), { y: -0.45 }), mk(cyl(0.09, 0.09, 0.015, 20), mat.brass(), { y: -0.92, rx: Math.PI / 2 }));
  clock.add(mk(new THREE.PlaneGeometry(0.36, 1.0), mat.glass(), { y: 1.6, z: 0.182, cast: false }));
  ctx.sound.pos.clock = V(11.4, 2.2, -6).add(O);
  ctx.sound.pos.stairs = V(0, 7, -17).add(O);

  // the chandelier
  const ch = K.chandelier({ arms: 10, radius: 1.35, drop: 3.4, lit: 4, seed: 4 });
  ch.pivot.position.set(0, H - 0.55, 2); g.add(ch.pivot);
  const chl = K.candleLight(1.8); chl.position.set(0, H - 3.3, 2); g.add(chl);

  // furniture under sheets
  const cl = mat.cloth();
  for (const [w, h, d, x, z, ry, s] of [[2.6, 0.95, 1.0, -6.5, 9, 0.3, 1], [1.0, 1.05, 1.0, -4.2, 11.3, -0.5, 2], [1.0, 1.0, 0.95, -8, 5, 1.2, 3], [1.6, 0.8, 1.2, 6.5, -1, 0.2, 4], [1.6, 1.0, 2.2, 7, 7, -0.4, 5], [1.2, 0.75, 1.2, 4.5, 4, 0.7, 6], [2.2, 0.9, 0.9, -5.5, -9.5, 0.1, 7]]) add(K.sheet(w, h, d, { seed: s }), cl, { x, z, ry });
  add(K.sheet(1.3, 2.4, 0.35, { seed: 8, flare: 0.05 }), cl, { x: 11.2, z: 13.5, ry: -Math.PI / 2, rz: 0.06 });
  const shroud = add(K.shroud(5), cl, { x: -9, z: -1.5 });
  const creep = [[-9, 0, -1.5, 0], [-6.4, 0, -5, 0.24], [-4.3, 0, -6.9, 0.48], [-6.6, 4.2, -16.8, 0.7]];
  let ci = 0, unseen = 0;

  // candles by the door, candles on the landing
  const table = new THREE.Group(); table.position.set(4.6, 0, 12.5); g.add(table);
  table.add(mk(box(1.3, 0.05, 0.6), mat.darkwood(), { y: 0.8 })); for (const [x, z] of [[-0.58, -0.25], [0.58, -0.25], [-0.58, 0.25], [0.58, 0.25]]) table.add(mk(box(0.05, 0.78, 0.05), mat.darkwood(), { x, y: 0.39, z }));
  const cab = K.candelabra({ seed: 2 }); cab.group.position.y = 0.825; table.add(cab.group);
  const tl = K.candleLight(1.6); tl.position.set(4.6, 1.3, 12.5); g.add(tl);
  const lf = [];
  for (const x of [-1.4, 1.4]) { add(lathe([[0.08, 0], [0.08, 0.02], [0.03, 0.05], [0.025, 0.5], [0.05, 0.53], [0, 0.55]], 14), mat.brass(), { x, y: 4.2, z: -15.6 }); const c = K.candle({ h: 0.26, r: 0.028, seed: 9 + x }); c.group.position.set(x, 4.75, -15.6); g.add(c.group); lf.push(c.flame); }
  const ll = K.candleLight(1.3); ll.position.set(0, 5.1, -15.4); g.add(ll);

  // leaves blown in, papers
  const lm = new THREE.MeshStandardMaterial({ map: T.leaf(), alphaTest: 0.5, side: THREE.DoubleSide, roughness: 0.9 });
  const leaves = new THREE.InstancedMesh(new THREE.PlaneGeometry(0.3, 0.3).rotateX(-Math.PI / 2), lm, 160);
  for (let i = 0; i < 160; i++) { m4.compose(V(-11.6 + Math.pow(R(), 2) * 7, 0.006 + R() * 0.004, (R() - 0.5) * 30), new THREE.Quaternion().setFromEuler(new THREE.Euler((R() - 0.5) * 0.2, R() * 6, 0)), V(1, 1, 1)); leaves.setMatrixAt(i, m4); }
  leaves.receiveShadow = true; g.add(leaves);
  const papers = new THREE.InstancedMesh(new THREE.PlaneGeometry(0.21, 0.3).rotateX(-Math.PI / 2), mat.paint(), 18);
  for (let i = 0; i < 18; i++) { m4.compose(V((R() - 0.5) * 16, 0.008, (R() - 0.5) * 24), new THREE.Quaternion().setFromEuler(new THREE.Euler(0, R() * 6, 0)), V(1, 1, 1)); papers.setMatrixAt(i, m4); }
  papers.receiveShadow = true; g.add(papers);

  g.add(K.dust({ min: V(-11.5, 0, -17.5), max: V(11.5, 10, 17.5), count: 3800, size: 0.013, shafts, base: 0.03 }));
  g.add(new THREE.HemisphereLight(0x26324a, 0x0d0a08, 0.22));

  const cam = K.rig(O, [
    [[0, 1.7, 16.6], [0, 3.2, 0], 50],
    [[0.6, 1.7, 12.6], [-5, 2.6, 4], 50],
    [[0.9, 1.7, 8.2], [-1, 8.5, 2], 52],
    [[0.6, 1.7, 3.8], [0, 10.6, 1.2], 56],
    [[0.2, 1.7, -0.4], [-7, 1.2, -3], 50],
    [[0.0, 1.75, -4.4], [0, 6.5, -18], 48],
    [[0.0, 2.8, -8.0], [0, 7.5, -18], 48],
    [[0.0, 4.7, -11.2], [0, 8, -18], 50],
    [[0.0, 5.95, -13.8], [-6.5, 5.7, -16.6], 50],
  ]);

  let creakT = 0;
  return {
    title: 'The Grand Hall', group: g, duration: 62, envPos: V(0, 3, 2).add(O), look: 1,
    fog: new THREE.FogExp2(0x070a10, 0.02),
    grade: { exposure: 1.5, sat: 0.72, contrast: 1.08, tintS: [0.8, 0.93, 1.2], tintH: [1.12, 1.0, 0.86], vignette: 0.7, bloom: 0.055, edge: 0.32 },
    cam,
    lines: [
      { at: 0.04, text: 'Everything here waits beneath white sheets, like mourners who forgot to leave.' },
      { at: 0.28, text: 'The dust remembers footsteps I can no longer make.' },
      { at: 0.5, text: 'Somewhere above me a music box is playing. I know this song. I have always known it.' },
      { at: 0.74, text: 'The clock has stopped. Nobody told the pendulum.' },
    ],
    update(p, t, dt, c) {
      ch.pivot.rotation.z = Math.sin(t * 0.5) * 0.018; ch.pivot.rotation.x = Math.sin(t * 0.37 + 1) * 0.012;
      if (t - creakT > 9 && Math.random() < dt * 0.15) { creakT = t; c.sound.creak({ vol: 0.05, f: 140, dur: 1.4 }); c.sound.chime(5); }
      pend.rotation.z = Math.sin(t * Math.PI) * 0.12;
      chl.intensity = 1.8 * K.flick(t, 1); tl.intensity = 1.6 * K.flick(t, 2); ll.intensity = 1.3 * K.flick(t, 3);
      sg.material.emissiveIntensity = 1.6 * (0.92 + 0.08 * Math.sin(t * 0.3));
      // the shroud only moves when you are not looking
      const sp = shroud.getWorldPosition(V());
      unseen = K.seen(sp.setY(sp.y + 1), 1.0) ? 0 : unseen + dt;
      const nx = creep[ci + 1];
      if (nx && p > nx[3] && unseen > 0.8 && !K.seen(V(nx[0], nx[1] + 1, nx[2]).add(O), 1.0)) {
        ci++; shroud.position.set(nx[0], nx[1], nx[2]); unseen = 0;
        const cp = c.camera.position; shroud.rotation.y = Math.atan2(cp.x - O.x - nx[0], cp.z - O.z - nx[2]);
      }
    },
    enter() { ci = 0; shroud.position.set(...creep[0].slice(0, 3)); },
  };
}
