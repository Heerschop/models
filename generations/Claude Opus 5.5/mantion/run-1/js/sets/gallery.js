// III. The Gallery of Faces: a long corridor of portraits, sconces, and someone at the end of the hall.
import * as THREE from 'three';
import * as K from '../kit.js';
import * as T from '../tex.js';
const { V, mk, box, plane, lathe, mat } = K;

export default async function gallery(ctx, O) {
  const g = new THREE.Group(); g.position.copy(O);
  const H = 4.6, L = 46, zc = -21, R = T.rng(31), add = (geo, m, o) => { const x = mk(geo, m, o); g.add(x); return x; };

  add(plane(4.4, L).rotateX(-Math.PI / 2), mat.floor(), { z: zc, cast: false });
  add(plane(1.6, L - 2).rotateX(-Math.PI / 2), mat.carpet(), { y: 0.006, z: zc, cast: false });
  add(plane(4.4, L).rotateX(Math.PI / 2), mat.plasterDark(), { y: H, z: zc, cast: false });
  const bm = []; for (let z = 0; z > -44; z -= 3.6) bm.push(K.placed(box(4.4, 0.3, 0.28), { y: H - 0.15, z }));
  add(K.merge(bm), mat.darkwood(), { cast: false });

  const lw = new THREE.Mesh(K.wall(L, H, 0.3, [], [{ cx: -12, w: 1.1, h: 2.4 }, { cx: 10, w: 1.1, h: 2.4 }]), [mat.wallRed(), mat.plaster()]);
  lw.rotation.y = Math.PI / 2; lw.position.set(-2.5, 0, zc); lw.receiveShadow = lw.castShadow = true; g.add(lw);
  const rw = new THREE.Mesh(K.wall(L, H, 0.3, [], [{ cx: 6.5, w: 1.1, h: 2.4 }, { cx: -19, w: 1.6, h: 2.9, arch: true }]), [mat.wallRed(), mat.plaster()]);
  rw.rotation.y = -Math.PI / 2; rw.position.set(2.5, 0, zc); rw.receiveShadow = rw.castShadow = true; g.add(rw);
  const ew = new THREE.Mesh(K.wall(4.4, H, 0.3, [K.archPath(0, 0.9, 1.6, 3.0)]), [mat.wallRed(), mat.plaster()]);
  ew.position.z = -44.3; ew.receiveShadow = ew.castShadow = true; g.add(ew);
  add(K.wall(4.4, H, 0.3), mat.wallRed(), { z: 2.3, ry: Math.PI });

  // panelling and mouldings, skipping the doorways
  const segL = [[-44, -31.6], [-30.4, -9.6], [-8.4, 2]], segR = [[-44, -40.85], [-39.15, -15.1], [-13.9, 2]];
  for (const [s, segs] of [[-1, segL], [1, segR]]) for (const [a, b] of segs) {
    add(box(0.06, 1.1, b - a), mat.wainscot(), { x: s * 2.17, y: 0.55, z: (a + b) / 2 });
    add(box(0.08, 0.07, b - a), mat.darkwood(), { x: s * 2.15, y: 1.12, z: (a + b) / 2 });
  }
  add(K.moulding(K.CORNICE.map(([a, b]) => [a * 0.6, b * 0.6]), L), mat.plaster(), { x: -2.2, y: H, z: zc, cast: false });
  add(K.moulding(K.CORNICE.map(([a, b]) => [a * 0.6, b * 0.6]), L), mat.plaster(), { x: 2.2, y: H, z: zc, ry: Math.PI, cast: false });
  for (const [x, z] of [[-2.2, -9], [-2.2, -31], [2.2, -14.5]]) { const f = K.doorFrame(1.1, 2.4, 0.1); f.position.set(x, 0, z); f.rotation.y = x < 0 ? Math.PI / 2 : -Math.PI / 2; g.add(f); }
  const mkDoor = (x, z, ry) => { const d = K.door({ w: 1.1, h: 2.4 }); d.pivot.position.set(x, 0, z); d.pivot.rotation.y = ry; d.slab.traverse(o => { o.castShadow = true; o.receiveShadow = true; }); g.add(d.pivot); return d.pivot; };
  mkDoor(-2.35, -8.45, Math.PI / 2 + 0.55);
  mkDoor(2.35, -15.05, -Math.PI / 2);
  const slam = mkDoor(-2.35, -30.45, Math.PI / 2 - 1.1);
  const warm = K.glowDecal(2.2, 3, 0xff9a60, 0.05); warm.position.set(3.2, 1.4, -40); warm.rotation.y = -Math.PI / 2; g.add(warm);

  // portraits
  const ports = [];
  const P = [[-1, -5, 0.95, 1.2, 'lady', 101], [-1, -13, 1.1, 1.4, 'man', 102], [-1, -20, 0.9, 1.15, 'scratched', 103], [-1, -27.5, 1.0, 1.3, 'lady', 104], [-1, -34.5, 0.9, 1.2, 'blank', 105],
    [1, -3.5, 0.85, 1.1, 'lady', 106], [1, -11, 1.0, 1.3, 'man', 107], [1, -22, 0.8, 1.0, 'child', 108], [1, -29.5, 1.0, 1.25, 'scratched', 109], [1, -36.5, 1.2, 1.5, 'man', 110]];
  for (const [s, z, w, h, kind, seed] of P) {
    const pr = K.portrait({ w, h, seed, kind }); pr.group.position.set(s * 2.12, 2.35 + (R() - 0.5) * 0.1, z); pr.group.rotation.set(0, -s * Math.PI / 2, (R() - 0.5) * 0.03);
    pr.group.traverse(o => { if (o.isMesh) o.castShadow = false; }); g.add(pr.group); ports.push(pr);
  }
  // sconces, with a small pool of real lights that follows you
  const sc = [], flames = [];
  for (const [s, z, lit] of [[-1, -2, 1], [-1, -16.5, 1], [-1, -24, 0], [-1, -38, 1], [1, -7, 1], [1, -18, 1], [1, -26, 1], [1, -33, 0]]) {
    const o = K.sconce({ lit: !!lit, seed: z * -7 + s }); o.group.position.set(s * 2.2, 1.85, z); o.group.rotation.y = -s * Math.PI / 2; g.add(o.group);
    if (!lit) continue;
    const d = K.glowDecal(1.5, 1.5, 0xff9040, 0.28); d.position.set(s * 2.195, 2.05, z); d.rotation.y = -s * Math.PI / 2; g.add(d);
    sc.push({ pos: V(s * 2.0, 2.06, z).add(O), z, flame: o.flame, decal: d, seed: z });
    flames.push(o.flame);
  }
  const pool = Array.from({ length: 5 }, () => { const l = K.candleLight(0); g.add(l); return l; });

  // moonlight from the window at the end
  const fr = K.archFrame(1.6, 3.0, { bars: 1, transoms: 2, t: 0.06 }); fr.position.set(0, 0.9, -44.15); fr.traverse(o => { o.castShadow = true; }); g.add(fr);
  const back = K.backdrop(10, 8, 0x34466a, 0.7); back.position.set(0, 3, -47); g.add(back);
  const spot = new THREE.SpotLight(0xa4bcff, 3.8, 0, 0.2, 0.5, 0); spot.position.set(0.5, 5.2, -60); spot.target.position.set(0, 0, -30);
  spot.castShadow = true; spot.shadow.mapSize.set(1024, 1024); spot.shadow.camera.near = 10; spot.shadow.camera.far = 50; spot.shadow.bias = -0.0002; spot.shadow.normalBias = 0.02;
  g.add(spot, spot.target);
  const bc = V(0, 2.4, -44.1), bmesh = K.beam({ center: bc, across: V(0.72, 0, 0), up: V(0, 1.4, 0), dir: V().subVectors(bc, spot.position).normalize(), color: 0x9fb6ff, intensity: 0.2, nv: 3, nh: 3, maxLen: 22 });
  g.add(bmesh);

  // someone at the end of the hall
  const fig = new THREE.Group(), black = new THREE.MeshBasicMaterial({ color: 0x000000 });
  fig.add(mk(lathe([[0.3, 0], [0.26, 0.3], [0.2, 0.8], [0.15, 1.15], [0.17, 1.3], [0.19, 1.38], [0.1, 1.47], [0.06, 1.52]], 16), black));
  fig.add(mk(new THREE.SphereGeometry(0.1, 16, 12), black, { y: 1.63, s: [1, 1.15, 1] }));
  fig.add(mk(new THREE.SphereGeometry(0.12, 12, 10), black, { y: 1.66, z: -0.03, s: [1.05, 1.1, 1] }));
  for (const s of [-1, 1]) fig.add(mk(K.cyl(0.035, 0.045, 0.7, 8), black, { x: s * 0.2, y: 1.05, rz: s * 0.08 }));
  fig.position.set(0, 0, -42.6); g.add(fig);

  // cobwebs
  const wm = new THREE.MeshBasicMaterial({ map: T.cobweb(), transparent: true, depthWrite: false, opacity: 0.5, side: THREE.DoubleSide, color: 0x8a8a90 });
  for (const [x, z] of [[-1.95, -6], [1.95, -12.5], [-1.95, -23], [1.95, -31], [-1.95, -41.5], [1.95, -43.6]]) {
    const w = mk(new THREE.PlaneGeometry(0.9, 0.9), wm, { x, y: H - 0.28, z, cast: false });
    w.lookAt(V(x * 2, -2, z).add(O)); w.rotateZ(x < 0 ? Math.PI * 0.75 : -Math.PI * 0.25); g.add(w);
  }

  const dustM = K.dust({ min: V(-2.1, 0, -44), max: V(2.1, 4.5, 2), count: 1600, size: 0.011, shafts: [bmesh.userData.seg], base: 0.03, color: 0xffd9b8 });
  g.add(dustM);
  g.add(new THREE.HemisphereLight(0x2a2030, 0x0a0606, 0.16));

  const cam = K.rig(O, [
    [[0, 1.65, 1], [0, 1.7, -40], 48],
    [[0.1, 1.65, -3], [-2.2, 2.2, -6], 50],
    [[-0.15, 1.65, -8], [2.2, 2.3, -11.5], 50],
    [[0, 1.65, -12.5], [0, 1.6, -42], 44],
    [[0.15, 1.65, -16.5], [0, 1.6, -42], 42],
    [[0, 1.65, -19.6], [-2.2, 2.3, -20.3], 50],
    [[0, 1.65, -23.2], [2.2, 2.2, -21.6], 50],
    [[0, 1.65, -27.6], [0, 1.7, -42], 46],
    [[0, 1.65, -32.4], [-2.2, 2.3, -34.6], 50],
    [[0.3, 1.65, -37.2], [2.2, 1.8, -40], 50],
    [[1.0, 1.65, -39.6], [6, 1.7, -40], 52],
  ]);

  let st = { a: false, b: false, c: false, slam: false, beat: false };
  return {
    title: 'The Gallery of Faces', group: g, duration: 66, envPos: V(0, 2, -20).add(O), look: 1,
    fog: new THREE.FogExp2(0x0a0607, 0.045),
    grade: { exposure: 1.6, sat: 0.7, contrast: 1.1, tintS: [0.86, 0.9, 1.12], tintH: [1.16, 0.98, 0.82], vignette: 0.8, bloom: 0.06, edge: 0.38 },
    cam,
    lines: [
      { at: 0.03, text: 'They hung their faces on the walls, so they would not be forgotten.' },
      { at: 0.29, text: 'There is someone at the end of the hall. There is always someone at the end of the hall.' },
      { at: 0.6, text: 'Their eyes follow me. They are not cruel. Only lonely.' },
      { at: 0.81, text: 'Mine is not among them. Perhaps I was never painted. Perhaps I was painted over.' },
    ],
    update(p, t, dt, c) {
      const camPos = c.camera.position;
      for (const pr of ports) K.trackEyes(pr, camPos);
      // flicker events
      let dim = 1;
      const f1 = p > 0.55 && p < 0.585, f2 = p > 0.735 && p < 0.765;
      if (f1) dim = Math.sin(t * 61) * Math.sin(t * 23) > 0.1 ? 0.06 : 0.8;
      if (f2) dim = 0.03;
      if (p > 0.55 && !st.a) { st.a = true; c.sound.sting(); c.fx.glitch(0.6); }
      if (p > 0.735 && !st.b) { st.b = true; c.sound.sting(); c.fx.glitch(1); c.fx.shake(0.6); }
      if (p > 0.3 && !st.beat) { st.beat = true; c.sound.heartbeat(10, 62, 0.45); }
      fig.visible = (p > 0.2 && p < 0.55) || f2;
      if (f2) fig.position.set(0.3, 0, -33.5); else fig.position.set(0, 0, -42.6);
      if (p < 0.1) { st = { a: false, b: false, c: false, slam: false, beat: false }; }
      // the door that will not stay open
      if (camPos.z - O.z < -23.5 && !st.slam) { st.slam = true; c.sound.creak({ dur: 1.8, f: 95, vol: 0.12 }); }
      slam.rotation.y += ((st.slam ? Math.PI / 2 : Math.PI / 2 - 1.1) - slam.rotation.y) * Math.min(1, dt * (st.slam ? 1.6 : 4));
      if (st.slam && !st.c && Math.abs(slam.rotation.y - Math.PI / 2) < 0.03) { st.c = true; if (c.sound.c) c.sound.thump(c.sound.c.currentTime, 0.7); c.fx.shake(0.4); }
      // candles and the light pool
      for (const s of sc) { const k = K.flick(t, s.seed) * dim; s.flame.material.uniforms.uI.value = 0.3 + 0.7 * k; s.decal.material.uniforms.uI.value = 0.28 * k; s.k = k; }
      const near = [...sc].sort((a, b) => Math.abs(a.pos.z - camPos.z) - Math.abs(b.pos.z - camPos.z));
      pool.forEach((l, i) => { const s = near[i]; if (!s) { l.intensity = 0; return; } l.position.copy(s.pos).sub(O); l.intensity = 1.5 * s.k * K.smooth(13, 5, Math.abs(s.pos.z - camPos.z)); });
      spot.intensity = 3.8 * (f2 ? 1.4 : 1);
    },
    enter() { st = { a: false, b: false, c: false, slam: false, beat: false }; slam.rotation.y = Math.PI / 2 - 1.1; },
  };
}
