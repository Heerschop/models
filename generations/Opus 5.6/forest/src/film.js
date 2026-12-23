// film.js: "The Night the Moon Went Out". The performance, the shots, the light cues and the projector.
(function (M) {
  'use strict';
  const { clamp, lerp, smooth, smoother, bump, track, V3, U, look } = M, $ = (id) => document.getElementById(id);
  const params = new URLSearchParams(location.search);

  const canvas = $('view');
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: false, powerPreference: 'high-performance', preserveDrawingBuffer: params.has('hold') });
  renderer.outputColorSpace = THREE.LinearSRGBColorSpace; renderer.toneMapping = THREE.NoToneMapping; renderer.autoClear = false; renderer.setClearColor(0, 1);
  const scene = new THREE.Scene(), cam = new THREE.PerspectiveCamera(40, 1, 0.06, 1500), pipe = new M.Pipeline(renderer);

  const step = (msg) => new Promise((r) => { $('loading').textContent = msg; requestAnimationFrame(() => setTimeout(r, 0)); });
  let W = null; // the world, once built

  // ---------- build ----------
  async function build() {
    await step('Shaping the stag');
    const stag = M.buildStag(); scene.add(stag.group);
    await step('Growing the forest');
    const fy = M.forestY, forestPath = (a, b) => { const p = []; for (let x = a; x <= b; x += 3) p.push([x, M.pathZ(x)]); return p; };
    // A: he walks, halts, listens, looks up at a sky with no moon in it
    const A = M.makeTake({
      path: forestPath(-46, 12), dur: 44, start: 1.5, speed: track([[0, 1.1], [27, 1.1], [29.4, 0], [44, 0]]), ground: fy,
      act: { neck: track([[0, 0.16], [25, 0.14], [29, 0.02], [30.4, -0.02], [32.2, -0.16], [35, -0.2]]), head: track([[0, 0.02], [28.5, 0.06], [30.6, 0.0], [32.6, -0.5], [35, -0.55]]), turn: track([[0, 0], [28.8, 0], [30.2, 0.34], [31.6, 0.3], [33, 0.05]]), headTurn: track([[28.8, 0], [30.0, 0.3], [31.4, 0.25], [33, 0.05]]), tilt: track([[29, 0], [30.4, 0.08], [32, 0]]), earL: track([[28.6, 0], [29.3, 0.7], [30.6, 0.55], [32, 0.1]]), earR: track([[28.9, 0], [29.7, -0.5], [30.6, 0.5], [32, 0.1]]), proud: track([[30, 0], [32.5, 1]]), blink: (t) => bump(30.95, 31.02, 31.06, 31.16, t) },
    });
    // B: the run, and the leap over the fallen giant at x = 22
    const LOGX = 22, bp = forestPath(-52, 78), probe = M.makeTake({ path: bp, dur: 1, speed: () => 1 }), pv = V3(); let sl = 0; while (probe.at(sl, pv).x < LOGX && sl < 200) sl += 0.02;
    const tm = (sl - 1.5) / 9.2, B = M.makeTake({ path: bp, dur: 13, start: 1.5, speed: () => 9.2, gait: 'gallop', ground: fy, leap: { t0: tm - 0.47, t1: tm + 0.47, h: 1.12 }, act: { neck: track([[tm - 0.7, 0], [tm - 0.2, -0.22], [tm + 0.4, 0.1], [tm + 1, 0]]) } });
    // C: onto the water. The bow, the offering, the long quiet after
    const cpth = [[-5, 27], [-3.4, 18], [-1.2, 9], [0, 2], [0, -6], [0, -24]], cv = track([[0, 1.02], [13, 1.02], [15.2, 0], [90, 0]]), pc = M.makeTake({ path: cpth, dur: 1, speed: () => 1 }); // he must come to rest exactly on his mark
    let mark = 0; while (pc.at(mark, pv).z > 0) mark += 0.01; for (let q = 0; q < 16; q += 0.01) mark -= cv(q) * 0.01;
    const C = M.makeTake({
      path: cpth, dur: 90, start: mark, speed: cv,
      act: {
        bow: track([[16, 0], [18.3, 1], [20.4, 1], [22.6, 0]]), proud: track([[22.4, 0], [24, 1], [90, 1]]),
        neck: track([[0, 0.16], [14.5, 0.12], [16, 0.05], [18.3, 1.5], [20.2, 1.5], [22.8, -0.2], [24.2, -0.34], [38, -0.34], [41, -0.2], [53, -0.12], [55.5, -0.16], [58.2, 0.02], [60, 0.06], [70, 0.06]]),
        head: track([[0, 0], [15, 0.12], [16, 0.06], [18.3, -0.72], [20.2, -0.72], [22.6, -0.42], [24.2, -0.66], [38, -0.66], [41, -0.46], [53, -0.4], [55.5, -0.5], [58.2, -0.04], [60, 0.05], [70, 0.05]]),
        turn: track([[51, 0], [54, -0.12], [57, -0.2], [59.5, -0.86], [70, -0.88]]), headTurn: track([[51, 0], [55, -0.1], [57.6, -0.16], [59.5, -0.72], [70, -0.74]]), tilt: track([[55, 0], [57.2, -0.12], [59, 0.05], [62, 0.05]]),
        ears: track([[15, 0], [18, 0.5], [20.5, 0.4], [23, 0]]), blink: (t) => bump(18.6, 18.9, 20.0, 20.4, t) + bump(60.35, 60.42, 60.46, 60.58, t),
      },
    });
    // D: he goes home along the moon's road
    const D = M.makeTake({ path: [[0, 4], [0, -4], [0.4, -14], [-0.6, -30], [0, -60]], dur: 26, start: 4.2, speed: track([[0, 0], [1.6, 0.95], [26, 1.0]]), act: { neck: track([[0, 0], [3, 0.12]]) } }); D.offset = 62;
    const takes = { A, B, C, D }; for (const k in takes) takes[k].offset ??= 0;

    const px = (x, dz) => [x, M.pathZ(x) + dz];
    const hoofbeat = A.beats.find((b) => !b.hind && b.t > 14.5 && b.p.z > M.pathZ(b.p.x)); // the one step we watch up close
    const forest = M.buildForest({
      plant: [[...px(-24.5, 4.3), 0.5], [...px(-20.2, 5.1), 0.42], [...px(-15.6, 4.2), 0.62], [...px(-29, 4.8), 0.46], [...px(-39.5, -3.7), 0.85], [...px(-36.8, 3.6), 0.62], [...px(-33.5, -4.6), 0.55], [...px(-43.6, 3.9), 0.9], [...px(-47.5, -3.4), 0.8], [...px(-51, 3.5), 0.75], [...px(-9, -4.4), 0.95], [...px(28, -5.2), 0.8], [...px(33, 4.6), 0.7], [...px(17, 5.6), 0.65], [...px(10.5, -4.4), 0.6]],
      clear: [[...px(-27, 0), 3.2], [...px(-13, 2), 3.8], [...px(20, -5.4), 3.4], [...px(23, -3), 3.4], [...px(-6, 0), 3], [...px(3, 0), 3.4], [...px(12, 1), 3]], clearLow: [[...px(-27, 0.9), 0.9], [...px(20.2, 4.8), 1.6], [hoofbeat.p.x - 0.1, hoofbeat.p.z + 0.75, 0.75]], log: { x: LOGX, r: 0.44 }, sky: [...px(-19.5, 0.5), -0.99, 0.1, 34, 4.4],
    });
    forest.root.name = 'forest'; scene.add(forest.root);
    await step('Opening the windflowers');
    const trailA = M.trailFlowers(A, 13, 0.62, 51, fy), trailB = M.trailFlowers(B, 9, 0.8, 52, fy);
    const wake = []; { const r = M.rng(66); for (let i = 0; i < 5200; i++) { const x = lerp(-4, 34, r()), z = M.pathZ(x) + (r() - 0.5) * 2 * (0.3 + 11 * r()), q = M.noise(x * 0.4, z * 0.4, 4); if (q < -0.15 || forest.trees.some((t) => Math.hypot(t.x - x, t.z - z) < t.r * 1.5)) continue; wake.push({ x, z, y: fy(x, z) - 0.01, t: 1.0 + (x + 4) / 9.5 + r() * 0.9, s: 0.8 + r() * 1.0 }); } }
    const wakeF = M.flowers(wake, { seed: 9, glow: 0.35 }); forest.root.add(trailA, trailB, wakeF);

    await step('Filling the lake');
    const sky = M.buildSky(); scene.add(sky);
    const lake = M.buildLake(); lake.root.name = 'lake'; scene.add(lake.root);
    await step('Teaching the antlers to grow');
    const GROW = 24.4, EYE = V3(0, 3.0, 56), moonDir = V3(0, Math.sin(0.262), -Math.cos(0.262)), pose = {};
    M.poseStag(C, GROW, stag.bones, pose); const ref = pose.headM.clone(), rot = new THREE.Matrix4().extractRotation(ref);
    const tips = stag.tips.map((t) => ({ p: t.p.clone().applyMatrix4(ref), d: t.d.clone().applyMatrix4(rot).normalize(), s: t.s }));
    const tree = M.buildSkyTree(tips, EYE, moonDir, M.skyU.uMoonR.value); lake.root.add(tree.tree, tree.petals);
    const refInv = ref.clone().invert();

    W = { hoofbeat, stag, takes, forest, trailA, trailB, wakeF, sky, lake, tree, refInv, pose: {}, tm, LOGX, GROW, EYE, moonDir, px, fy, embers: makeEmbers(), breath: makeBreath(), hero: makeHero() };
    scene.add(W.embers.mesh, W.breath.mesh, W.hero);
    W.shots = makeShots(); let t = 0; for (const s of W.shots) { s.t0 = t; t += s.dur; } W.total = t;
    scene.updateMatrixWorld(true); scene.matrixWorldAutoUpdate = false;
  }

  // ---------- small living things ----------
  const soft = `float d=length(gl_PointCoord-.5)*2.; float a=pow(sat(1.-d),2.);`;
  function points(n, blending, fs, order) {
    const g = new THREE.BufferGeometry(), p = new Float32Array(n * 3), k = new Float32Array(n * 2); g.setAttribute('position', new THREE.BufferAttribute(p, 3).setUsage(THREE.DynamicDrawUsage)); g.setAttribute('aK', new THREE.BufferAttribute(k, 2).setUsage(THREE.DynamicDrawUsage));
    const mesh = new THREE.Points(g, M.mat({ transparent: true, depthWrite: false, blending, uniforms: { uPx: M.uPx }, vs: `attribute vec2 aK; uniform float uPx; varying float vA; varying vec3 vP; void main(){ vP=position; vA=aK.y; vec4 v=viewMatrix*vec4(position,1.); gl_Position=projectionMatrix*v; gl_PointSize=aK.y<=0.?0.:max(1.5,aK.x*uPx/-v.z); }`, fs: `varying float vA; varying vec3 vP; void main(){ ${soft} ${fs} }` }));
    mesh.frustumCulled = false; mesh.matrixAutoUpdate = false; mesh.renderOrder = order; return { mesh, p, k, n, flush() { g.attributes.position.needsUpdate = true; g.attributes.aK.needsUpdate = true; } };
  }
  // Light shed from the antlers: each ember remembers where he was when it fell.
  const makeEmbers = () => points(620, THREE.AdditiveBlending, `gl_FragColor=vec4(vec3(1.,.74,.42)*a*vA*2.6,1.);`, 21);
  function updateEmbers(T, t, amt) {
    const E = W.embers; E.mesh.visible = amt > 0.01; if (!E.mesh.visible) return; const c = V3(), d = V3();
    for (let i = 0; i < E.n; i++) {
      const h = (k) => M.fract(Math.sin(i * 12.9898 + k * 78.233) * 43758.5453), life = 1.6 + 2.8 * h(1), age = M.fract(t / life + h(2)) * life, te = Math.max(0, t - age), n = Math.floor(t / life + h(2)), q = (k) => M.fract(Math.sin((i + n * 7.13) * 91.7 + k * 37.7) * 24634.63), s = T.S(te) + 0.95;
      T.at(s, c); T.tan(s, d); const air = T.leap ? 4 * T.leap.h * clamp((te - T.leap.t0) / (T.leap.t1 - T.leap.t0)) * (1 - clamp((te - T.leap.t0) / (T.leap.t1 - T.leap.t0))) : 0, sp = T.speed(te), y = T.ground(c.x, c.z) + 2.45 + air;
      const side = (q(1) - 0.5) * 1.1; E.p[i * 3] = c.x + d.z * side + d.x * sp * 0.22 * (1 - Math.exp(-age * 2)) + Math.sin(age * 1.7 + q(3) * 6) * 0.14 * age; E.p[i * 3 + 1] = Math.max(T.ground(c.x, c.z) + 0.03, y + (q(2) - 0.4) * 0.8 - 0.17 * age * age * (0.4 + q(4)) + Math.sin(age * 2.1 + q(5) * 6) * 0.05); E.p[i * 3 + 2] = c.z - d.x * side + d.z * sp * 0.22 * (1 - Math.exp(-age * 2)) + Math.cos(age * 1.4 + q(6) * 6) * 0.14 * age;
      E.k[i * 2] = 0.016 + 0.024 * q(7); E.k[i * 2 + 1] = amt * (0.15 + 0.85 * Math.min(1, sp)) * smooth(0, 0.15, age) * Math.pow(1 - age / life, 1.4) * (0.6 + 0.4 * Math.sin(t * 9 + i)) * (te <= 0 ? 0 : 1);
    }
    E.flush();
  }
  const makeBreath = () => points(48, THREE.AdditiveBlending, `vec3 L=uAntP-vP; vec3 c=antlerLight(dot(L,L))*.6+uMoonC*.32+uAmbS*1.2; gl_FragColor=vec4(c*a*vA*.05,1.);`, 22);
  function updateBreath(o, t, amt) {
    const E = W.breath; E.mesh.visible = amt > 0.01; if (!E.mesh.visible) return; const per = 3.3;
    for (let i = 0; i < E.n; i++) { const h = (k) => M.fract(Math.sin(i * 41.3 + k * 17.7) * 43758.5), born = (i % 24) / 24 * 1.25, ph = t / per + (i >= 24 ? 0.5 : 0), age = M.fract(ph) * per - born, k = clamp(age / 2.0), s = (i % 2 ? 1 : -1) * 0.02; const reach = 0.30 * (1 - Math.exp(-Math.max(0, age) * 1.5)); E.p[i * 3] = o.nose.x + o.fwd.x * reach + (h(1) - 0.5) * 0.24 * k + s; E.p[i * 3 + 1] = o.nose.y + o.fwd.y * reach * 0.8 + 0.12 * k * k + (h(2) - 0.5) * 0.16 * k; E.p[i * 3 + 2] = o.nose.z + o.fwd.z * reach + (h(3) - 0.5) * 0.24 * k; E.k[i * 2] = 0.035 + 0.36 * k; E.k[i * 2 + 1] = age < 0 || age > 2 ? 0 : amt * smooth(0, 0.12, k) * Math.pow(1 - k, 1.6); }
    E.flush();
  }
  function makeHero() { // the last petal
    const g = new THREE.BufferGeometry(); M.petalShape(g);
    const m = M.mesh(g, M.mat({ side: THREE.DoubleSide, uniforms: { uM: { value: new THREE.Matrix4() }, uK: { value: 1 } }, vs: `uniform mat4 uM; varying vec3 vL; void main(){ vL=position; gl_Position=projectionMatrix*viewMatrix*uM*vec4(position,1.); }`, fs: `uniform float uK; varying vec3 vL; void main(){ gl_FragColor=vec4(mix(vec3(1.,.72,.42),vec3(1.,.93,.82),sat(1.-length(vL)*.8))*uK*3.4,1.); }` })); m.visible = false; return m;
  }

  // ---------- the shots ----------
  // Each: length, take, map(local film time) -> take time, camera(local, take time) -> {p, l, f (fov), focus}, and its own light and air.
  function makeShots() {
    const { takes: { A, B, C, D }, px, fy, tm, LOGX, GROW, EYE, moonDir } = W, K = track, v = (a) => V3(a[0], a[1], a[2]);
    const onPath = (T, t, ahead, side, up) => { const p = V3(), q = V3(), d = T.S(t) + ahead; T.at(d, p); T.tan(d, q); return V3(p.x + q.z * side, T.ground(p.x + q.z * side, p.z - q.x * side) + up, p.z - q.x * side); };
    const cool = { rimD: V3(-0.5, 0.55, -0.6), rimC: [0.09, 0.15, 0.2] }, forestAir = { fog: [0.034, 0.24, 0, 1], amb: [0.0036, 0.0100, 0.0168], ambS: [0.017, 0.040, 0.054], ambG: [0.005, 0.011, 0.012], air: [0.0045, 0.0125, 0.0165, 0.012] };
    const LET = GROW + 14.6; // when the blossoms begin to fall
    const lakeAir = { fog: [0.013, 0.5, 0, 0.9], amb: [0.0028, 0.0062, 0.0085], ambS: [0.008, 0.017, 0.024], ambG: [0.0035, 0.0065, 0.008], air: [0.0062, 0.0118, 0.0155, 0.0032] };
    const ignite = (t) => smooth(GROW + 12.4, GROW + 15.6, t);
    const groundCam = (x, dz, up) => { const [a, b] = px(x, dz); return V3(a, fy(a, b) + up, b); };
    return [
      { name: 'No moon', dur: 11.5, take: A, map: (s) => Math.max(0, s - 8.4) * 0.9, glow: K([[7.4, 0], [9.6, 0.55], [11.5, 1]]), embers: 0, moonAt: V3(-0.66, 0.74, 0.066).normalize(), moonR: 0.105, ...forestAir, fog: [0.03, 0.2, 0, 1], shaft: 1.8,
        cam: (s) => { const q = smoother(1.6, 9.2, s), p = groundCam(-19.5 + 1.0 * smooth(0, 11, s), 0.5, 0.95 - 0.2 * q), up = V3(-0.66, 0.70, 0.066), dn = onPath(A, 1.5, 0, 0, 1.75).sub(p).normalize(); return { p, l: p.clone().add(up.lerp(dn, q).normalize()), f: lerp(48, 32, q), focus: lerp(30, 22, q), ap: 0.6 }; }, exposure: K([[0, 1.9], [6, 1.7], [11, 1.25]]) },
      { name: 'He carries the last of it', dur: 9.5, take: A, map: (s) => 3.2 + s, embers: 0.5, ...forestAir, fog: [0.036, 0.2, 0, 1], shaft: 1.35, ...cool,
        cam: (s, t) => { const p = groundCam(-27.2 + 0.35 * s * 0.4, 0.95, 0.5 + 0.05 * s); return { p, l: onPath(A, t, 0.4, 0, lerp(1.7, 1.75, s / 9)), f: K([[0, 25], [9.5, 31]])(s), focus: p.distanceTo(onPath(A, t, 0.7, 0, 1.6)), ap: 1.3 }; }, exposure: 1.0 },
      { name: 'Where he steps', dur: 6, take: A, map: (s) => W.hoofbeat.t - 1.35 + s * 0.8, embers: 0.35, ...forestAir, ambS: [0.016, 0.03, 0.037], ...cool,
        cam: (s) => { const b = W.hoofbeat.p, q = smooth(0, 6, s), e = smooth(2.2, 6, s), p = V3(b.x + lerp(0.5, -0.25, q), b.y + lerp(0.2, 0.74, e), b.z + lerp(1.5, 1.02, q)), l = V3(b.x + lerp(-0.12, 0.02, q), b.y + lerp(0.2, 0.1, q), b.z); return { p, l, f: 34, focus: p.distanceTo(b) * 0.97, ap: 0.9 }; }, exposure: 1.35 },
      { name: 'Between the trunks', dur: 8.5, take: A, map: (s) => 18.4 + s, embers: 1, ...forestAir, fog: [0.030, 0.2, 0, 1], shaft: 1.15, ...cool,
        cam: (s, t) => { const p = onPath(A, t, lerp(1.6, 0.1, s / 8.5), -8.0, 1.25); return { p, l: onPath(A, t, 0.35, 0, 1.62), f: 27, focus: 7.9, ap: 1.1 }; }, exposure: 1.1 },
      { name: 'He listens', dur: 6.2, take: A, map: (s) => 28.2 + s, embers: 0.4, breath: 1, ...forestAir, ambS: [0.017, 0.033, 0.042], rimD: V3(-0.7, 0.3, 0.55), rimC: [0.12, 0.19, 0.25], shaft: 0.8,
        cam: (s, t) => { const h = onPath(A, 31, 0.98, 0, 0), a = K([[0, 0.78], [6.2, 1.32]])(s), r = K([[0, 3.1], [6.2, 2.45]])(s), T = V3(); A.tan(A.S(31) + 1, T); const yaw = Math.atan2(T.x, T.z) + a; return { p: V3(h.x + Math.sin(yaw) * r, h.y + 1.62, h.z + Math.cos(yaw) * r), l: V3(h.x + T.x * 0.05, h.y + K([[0, 1.86], [3.6, 1.88], [6.2, 2.02]])(s), h.z + T.z * 0.05), f: 27, focus: r - 0.18, ap: 0.62 }; }, exposure: 1.15 },
      { name: 'What he sees', dur: 3.4, take: A, map: (s) => 33 + s, hideStag: true, glow: 0.6, embers: 0, moonAt: V3(0.45, 0.86, 0.1).normalize(), moonR: 0.15, ...forestAir, fog: [0.022, 0.2, 0, 1],
        cam: (s) => { const p = groundCam(-6, 0.2, 1.9); return { p, l: p.clone().add(V3(0.45, 0.86, 0.1 + 0.02 * s)), f: lerp(40, 35, smooth(0, 3.4, s)), focus: 60, ap: 0.5, roll: 0.05 * s }; }, exposure: 2.1 },
      { name: 'Run', dur: 3.1, take: B, map: (s) => tm - 5.9 + s, embers: 1.6, ...forestAir, fog: [0.04, 0.2, 0, 1], shaft: 1.2, ...cool, shake: 2.2,
        cam: (s, t) => { const p = onPath(B, t, lerp(2.9, 0.4, smooth(0, 3.1, s)), -6.2, 0.85); return { p, l: onPath(B, t, 0.45, 0, 1.45), f: 38, focus: 6.1, ap: 1.0 }; }, exposure: 1.15 },
      { name: 'Embers', dur: 2.3, take: B, map: (s) => tm - 2.75 + s * 0.92, embers: 2, ...forestAir, fog: [0.042, 0.2, 0, 1], shaft: 1.3, ...cool, shake: 2.8,
        cam: (s, t) => ({ p: onPath(B, t, lerp(-4.6, -5.6, s / 2.3), 0.9, 1.0), l: onPath(B, t, 3.2, -0.1, 1.55), f: 50, focus: 5.0, ap: 0.8 }), exposure: 1.1 },
      { name: 'The leap', dur: 6.2, take: B, map: K([[0, tm - 0.86], [0.55, tm - 0.42], [1.6, tm - 0.16], [4.4, tm + 0.26], [5.4, tm + 0.55], [6.2, tm + 0.95]]), embers: 2, ...forestAir, fog: [0.027, 0.16, 0, 1], shaft: 1.5, rimD: V3(0.2, 0.7, -0.7), rimC: [0.16, 0.26, 0.36],
        cam: (s, t) => { const p = groundCam(LOGX - 2.3 + 0.42 * s, 6.3, 0.8), c = V3(), m = onPath(B, t, 0.4, 0, 1.75); c.set(...px(LOGX, 0).slice(0, 1), fy(...px(LOGX, 0)) + 2.0, px(LOGX, 0)[1]); return { p, l: m.lerp(c, 0.35), f: K([[0, 52], [2, 45], [6, 48]])(s), focus: p.distanceTo(onPath(B, t, 0.3, 0, 2)), ap: 0.85 }; }, exposure: 1.45 },
      { name: 'The black mirror', dur: 9, take: C, map: (s) => 2 + s, embers: 0.6, lake: true, ...lakeAir, ...cool,
        cam: (s, t) => { const q = smoother(0.6, 8.6, s), p = V3(lerp(-6.5, 7, q), lerp(23, 2.1, q), lerp(18.5, 24.5, q)), st = onPath(C, t, 0, 0, 0); return { p, l: st.clone().add(V3(0, lerp(0.8, 3.9, q), lerp(1, -14, q))), f: lerp(40, 44, q), focus: p.distanceTo(st), ap: 0.5 }; }, exposure: 1.25 },
      { name: 'The bow', dur: 9, take: C, map: (s) => 13.3 + s, embers: 0.25, breath: 0.7, lake: true, ...lakeAir, ambS: [0.011, 0.022, 0.03], rimD: V3(-0.9, 0.35, -0.2), rimC: [0.10, 0.16, 0.21],
        cam: (s) => ({ p: V3(K([[0, 6.6], [9, 5.0]])(s), K([[0, 0.62], [9, 0.44]])(s), K([[0, -1.6], [9, -1.5]])(s)), l: V3(0, K([[0, 1.28], [5, 0.78], [9, 0.82]])(s), K([[0, -0.35], [5, -0.75], [9, -0.75]])(s)), f: 35, focus: K([[0, 6.3], [9, 4.85]])(s), ap: 0.75 }), exposure: 1.25 },
      // the one long take: his face, then the turn, the rise, and the whole sky
      { name: 'The offering', dur: 23.5, take: C, map: (s) => 21.6 + s, lake: true, ...lakeAir, rimD: V3(0.6, 0.35, 0.6), rimC: [0.10, 0.16, 0.21], breath: (t) => 1 - smooth(24, 26, t), embers: (t) => 0.4 * (1 - smooth(24.5, 26, t)),
        glow: K([[21, 1], [23.2, 1.1], [24.4, 1.9], [26, 1.5], [GROW + 11.3, 1.6], [GROW + 13.2, 1.1], [GROW + 16, 0.0]]),
        cam: (s, t) => {
          const a = K([[21.6, 2.72], [24.2, 2.42], [27.2, 1.42], [30.6, 0.44], [34.2, 0], [60, 0]])(t), r = K([[21.6, 3.3], [24.2, 3.6], [26.4, 6.6], [29.4, 17], [32.6, 37], [35.6, 53], [45.5, 57.5]])(t), y = K([[21.6, 1.55], [24.2, 1.25], [27, 1.0], [31, 2.0], [36, 3.0], [46, 3.2]])(t);
          const p = V3(Math.sin(a) * r, y, Math.cos(a) * r - 0.4), low = V3(0, 2.02, -0.75), mid = V3(0, 4.8, -1.2), wide = V3(0, 8.4, -2.5), q = smooth(24.2, 27.5, t), w = smooth(28, 35, t);
          return { p, l: low.lerp(mid, q).lerp(wide, w), f: K([[21.6, 29], [24.2, 31], [27.4, 50], [31, 50], [36, 51.5], [46, 49]])(t), focus: p.distanceTo(V3(0, 2.2, -0.9)), ap: K([[21.6, 0.65], [24, 0.35], [25.5, 0.16], [28, 0.2], [32, 0.35]])(t) };
        }, exposure: K([[0, 1.2], [3.5, 1.1], [12, 0.95], [14.5, 0.95], [18, 1.15], [23.5, 1.25]]), fill: ignite, tree: true },
      { name: 'The forest wakes', dur: 6.8, take: A, map: (s) => s, hideStag: true, glow: 0, embers: 0, ...forestAir, moonAt: V3(-0.42, 0.72, -0.5).normalize(), moonR: 0.1, fill: () => 1, fog: [0.034, 0.1, 0, 1], moonC: [1.45, 1.3, 1.05], gobo: 1, front: (s) => -9 + s * 9.5, ambS: [0.015, 0.03, 0.038], wake: true,
        cam: (s) => { const p = groundCam(3 + 0.35 * s, 0.35, 0.42 + 0.16 * s), l = groundCam(20, -1.2, 2.2 + 0.24 * s); return { p, l, f: 48, focus: K([[0, 3], [6.8, 6]])(s), ap: 0.8 }; }, exposure: 1.6 },
      { name: 'One comes back', dur: 11, take: C, map: (s) => 51.5 + s, lake: true, ...lakeAir, glow: 0, fill: () => 1, breath: 1, tree: true, hero: true, rimD: V3(0.1, 0.3, -1), rimC: [0.32, 0.26, 0.19], ambS: [0.019, 0.032, 0.044],
        cam: (s, t) => { const a = K([[51.5, 1.62], [62.5, 1.28]])(t), r = K([[51.5, 4.4], [58, 3.4], [62.5, 3.0]])(t); return { p: V3(Math.sin(a) * r - 0.1, K([[51.5, 1.7], [62.5, 1.85]])(t), Math.cos(a) * r - 0.9), l: V3(0.02, K([[51.5, 2.28], [57.5, 2.42], [60, 2.2], [62.5, 2.17]])(t), -0.92), f: 33, focus: K([[51.5, 4.3], [58, 3.3], [62.5, 2.9]])(t), ap: 0.6 }; }, exposure: 1.3 },
      { name: 'Home', dur: 15, take: D, map: (s) => 62.4 + s, lake: true, ...lakeAir, glow: 0.16, ember: 1, fill: () => 1, tree: true, rimD: V3(0, 0.3, -1), rimC: [0.2, 0.16, 0.12], end: true,
        cam: (s) => ({ p: V3(lerp(1.4, 0, smooth(0, 9, s)), K([[0, 1.0], [15, 2.6]])(s), K([[0, 9.5], [15, 17]])(s)), l: V3(0, K([[0, 2.6], [15, 4.6]])(s), -14), f: K([[0, 36], [15, 41]])(s), focus: K([[0, 9], [15, 28]])(s), ap: 0.5 }), exposure: 1.25 },
    ].map((s) => ({ LET, ...s }));
  }

  // ---------- setting one frame ----------
  const val = (x, s, d) => (x === undefined ? d : typeof x === 'function' ? x(s) : x), moonNow = V3();
  const state = { T: 0, playing: true, mx: 0, my: 0, sx: 0, sy: 0 };
  M.shotAt = (T) => { let i = W.shots.length - 1; while (i > 0 && T < W.shots[i].t0) i--; return W.shots[i]; };

  function frame(T) {
    const S = M.shotAt(T), s = clamp(T - S.t0, 0, S.dur), take = S.take, st = S.map(s), t = st - take.offset, o = W.pose, lake = !!S.lake;
    U.uClock.value = T; U.uT.value = st;
    M.poseStag(take, t, W.stag.bones, o); W.stag.group.visible = !S.hideStag;
    W.forest.root.visible = !lake; W.lake.root.visible = lake; W.trailA.visible = take === W.takes.A && !S.wake; W.trailB.visible = take === W.takes.B; W.wakeF.visible = !!S.wake;

    // camera, with a breath of handheld and a little of the viewer's own gaze
    const c = S.cam(s, st), h = 0.0035 * (S.shake || 1), n = (f, k) => M.noise(T * f, k, 0.5) * h, dist = c.p.distanceTo(c.l);
    const vis = pipe.vis, tf = Math.tan((c.f * Math.PI) / 360) * vis.zoom / (1 - 2 * vis.bars); cam.fov = (Math.atan(tf) * 360) / Math.PI; cam.aspect = vis.aspect;
    cam.position.copy(c.p); cam.up.set(Math.sin(c.roll || 0), Math.cos(c.roll || 0), 0); cam.lookAt(c.l.x + dist * n(0.55, 1), c.l.y + dist * n(0.6, 2), c.l.z + dist * n(0.5, 3));
    const par = Math.min(0.35, dist * 0.02); cam.translateX(state.sx * par); cam.translateY(Math.max(-state.sy * par * 0.5, lake ? 0.25 - cam.position.y : -1)); cam.updateMatrixWorld(); cam.updateProjectionMatrix();

    // the light he carries
    const glow = val(S.glow, S.glow && S.tree ? st : s, 1) * (1 + 0.05 * Math.sin(T * 2.1) + 0.03 * Math.sin(T * 5.3)), G = M.stagU;
    G.uGlow.value = glow; U.uAntP.value.copy(o.antler); U.uAntC.value.set(1, 0.71, 0.42).multiplyScalar(3.3 * glow); G.uDapple.value = 0.08 + 0.55 * glow; G.uBlink.value = clamp(o.blink); G.uDrain.value = -1; G.uEmber.value = 0;
    G.uRimD.value.copy(S.rimD || V3(-0.5, 0.5, -0.6)).normalize(); G.uRimC.value.set(...(S.rimC || [0.06, 0.1, 0.13]));
    const spd = o.speed; G.uWind.value.set(-o.fwd.x, 0, -o.fwd.z).multiplyScalar(spd * 0.02);

    // moon
    const fill = val(S.fill, st, 0), at = S.moonAt || W.moonDir, wake = !!S.wake; M.skyU.uMoonAt.value.copy(at); M.skyU.uMoonR.value = S.moonR || 0.105; M.skyU.uMoonFill.value = fill; M.skyU.uHills.value = lake ? 1 : 0; U.uMoonD.value.copy(at);
    if (S.moonC) U.uMoonC.value.set(...S.moonC); else U.uMoonC.value.set(1, 0.92, 0.79).multiplyScalar(0.62 * fill); look.moonAir.value = lake ? 0.2 : 1.35;
    U.uGobo.value = S.gobo || 0; U.uFront.value = val(S.front, s, 1e4);

    // the tree of light, the blossoms, the wave
    U.uWave.value.set(0, 0, -100, 0); U.uWaveC.value.set(3.2, 2.6, 1.8);
    if (S.tree) {
      const g = W.GROW, q = clamp((st - g) / 11.8), grow = W.tree.maxG * 1.02 * (0.10 * smooth(0, 0.18, q) + 0.90 * Math.pow(q, 1.75)) + (q >= 1 ? 9 : 0); M.treeU.uGrow.value = q <= 0 ? -5 : grow + 9 * smooth(0.8, 1, q) * (q < 1 ? 1 : 0); M.treeU.uFade.value = lerp(-8, W.tree.maxG + 8, smooth(g + 13.4, g + 18.4, st)); M.treeU.uPower.value = 1 + 1.3 * bump(g + 12.0, g + 12.8, g + 13.2, g + 15, st); M.petalU.uLet.value = S.LET;
      M.treeU.uHeadD.value.multiplyMatrices(o.headM, W.refInv); G.uDrain.value = lerp(-0.6, 2.4, smooth(g + 13.0, g + 14.6, st));
      const w = st - (g + 12.7); if (w > 0 && w < 8) U.uWave.value.set(0, -2, 3 + w * 10 + w * w * 9, 1.15 * Math.exp(-w * 0.42) * smooth(0, 0.15, w));
      const up = q * q * (1 - smooth(g + 13.2, g + 17, st)); U.uAntP.value.lerp(V3(0, 13, -2), smooth(0.05, 0.9, q)); U.uAntC.value.multiplyScalar(1 + 26 * up); // the whole crown is the lamp now
      W.tree.tree.visible = st > g && st < g + 19; W.tree.petals.visible = st > g;
    } else { W.tree.tree.visible = W.tree.petals.visible = false; }
    W.hero.visible = false;
    if (S.hero || S.ember) { // a petal finds its way back to him
      const tip = W.stag.tips[W.heroTip ?? 1].p.clone().applyMatrix4(o.headM), land = 57.3, k = S.hero ? clamp((st - 52.6) / (land - 52.6)) : 1, e = 1 - k, glowUp = S.hero ? smooth(land - 0.1, land + 1.6, st) : 1;
      G.uEmberP.value.copy(tip); G.uEmber.value = glowUp * (1 + 0.15 * Math.sin(T * 2.4));
      if (S.hero) { const p = tip.clone().add(V3(Math.sin(e * 7.5) * 0.42 * e + 0.5 * e * e, 0.018 + 1.75 * e * (0.55 + 0.45 * e), Math.cos(e * 6) * 0.35 * e)); W.hero.visible = st > 52.6; W.hero.material.uniforms.uM.value.compose(p, new THREE.Quaternion().setFromEuler(new THREE.Euler(Math.sin(st * 2.2) * 0.9 * e + 0.2, st * 1.3 * e, Math.cos(st * 1.9) * 0.8 * e)), V3(0.034, 0.034, 0.034)); W.hero.material.uniforms.uK.value = smooth(52.6, 53.2, st) * (1 + glowUp); }
      G.uGlow.value = Math.max(glow, 0.10 * glowUp); U.uAntP.value.lerp(tip, 0.8); U.uAntC.value.set(1, 0.74, 0.44).multiplyScalar(0.42 * glowUp + 0.1 * (S.hero ? k : 1)); G.uDapple.value = 0.10 + 0.3 * glowUp;
    }

    // hoofbeats: flowers, ripples
    const H = U.uHoof.value; let k = 0; const amp = lake ? 1 : 0.9; if (lake && st > 18.35 && take === W.takes.C && st < 28) { H[k++].set(o.nose.x, take === W.takes.C ? -1.28 : 0, 18.35, 1.9); }
    if (!S.hideStag) for (let i = take.beats.length - 1; i >= 0 && k < H.length; i--) { const b = take.beats[i]; if (b.t + take.offset <= st) H[k++].set(b.p.x, b.p.z, b.t + take.offset, amp * (glow > 0.3 || !lake ? clamp(glow, 0, 1.2) : 0.35)); } while (k < H.length) H[k++].set(0, 0, -99, 0);
    W.forest.groundU.uStag.value.copy(o.body); W.forest.groundU.uStagF.value.copy(o.fwd); if (S.hideStag) W.forest.groundU.uStag.value.y = 99;
    updateEmbers(take, t, lake && take === W.takes.D ? 0 : val(S.embers, st, 0)); updateBreath(o, T, val(S.breath, st, 0));

    // air and lens
    const F = S.fog; look.fog.value.set(F[0], F[1], F[2], F[3]); look.fogAmb.value.set(...S.amb).multiplyScalar(1 + fill * 1.2); look.volMax.value = lake ? 150 : 62; look.shaft.value = S.shaft || 1; U.uAmbS.value.set(...S.ambS).multiplyScalar(1 + fill * 1.8); U.uAmbG.value.set(...S.ambG).multiplyScalar(1 + fill * 0.6); U.uAir.value.set(...S.air); if (lake) { U.uAir.value.x += 0.011 * fill; U.uAir.value.y += 0.0125 * fill; U.uAir.value.z += 0.014 * fill; }
    look.focus.value = c.focus; look.aperture.value = c.ap ?? 0.5; look.exposure.value = val(S.exposure, s, 1); look.bloom.value = 0.055 + (S.tree && lake ? 0.045 * bump(W.GROW + 4, W.GROW + 11, W.GROW + 13, W.GROW + 17, st) : 0); look.warm.value = fill * 0.6; look.sat.value = 1.06; look.vig.value = 1;
    const g = W.GROW; look.white.value = 0; if (S.tree && lake) look.exposure.value *= 1 + 0.9 * bump(g + 12.5, g + 12.95, g + 13.0, g + 15.2, st);
    look.rays.value = lake ? fill * 0.34 : 0; look.bars.value = vis.bars;
    const cut = S.t0 === 0 ? smooth(0, 2.4, s) : 1, out = S.end ? 1 - smooth(S.dur - 2.6, S.dur - 0.3, s) : 1, black = S.name === 'The black mirror' ? smooth(0, 0.7, s) : S.name === 'The leap' ? 1 - smooth(S.dur - 0.6, S.dur, s) : 1; look.fade.value = 1 - cut * out * black;
    U.uPolarOn.value = lake ? 0 : 1; if (!lake) M.updatePolar(W.forest.trees, o.antler.x, o.antler.z);

    // shell count follows size on screen
    const size = (1 / c.p.distanceTo(o.body)) / Math.tan((c.f * Math.PI) / 360); const shells = size > 0.42 ? 20 : size > 0.2 ? 14 : size > 0.08 ? 9 : 4; W.stag.setShells(shells);
    pipe.render(scene, cam, { mirror: lake ? (on) => { W.lake.water.visible = !on; W.lake.motes.visible = !on; if (on) W.stag.setShells(Math.min(shells, 8)); else W.stag.setShells(shells); } : null, sun: lake ? at : null });
    return S;
  }

  // ---------- projector ----------
  let scale = +(params.get('scale') || 0) || 1;
  function resize() {
    const w = innerWidth, h = innerHeight, dpr = Math.min(devicePixelRatio || 1, 2), px = w * h * dpr * dpr, cap = 3.4e6, q = Math.min(1, Math.sqrt(cap / px)) * dpr;
    renderer.setPixelRatio(1); renderer.setSize(Math.round(w * dpr), Math.round(h * dpr), false); const a = w / h, wide = 2.2;
    pipe.vis = { aspect: a, bars: a < wide && a > 1.15 ? Math.min(0.115, (1 - a / wide) / 2) : 0, zoom: a < 1.15 ? clamp(1.35 / a, 1, 1.9) : 1 };
    pipe.size(w * q * scale, h * q * scale, w * dpr, h * dpr); M.uPx.value = (pipe.h * 0.5) / Math.tan(0.35);
  }

  const ui = { bar: $('bar'), fill: $('fill'), play: $('play'), sound: $('sound'), title: $('title'), end: $('end'), root: $('ui') };
  function captions(T) {
    const a = bump(1.9, 3.6, 6.3, 7.8, T); ui.title.style.opacity = a; ui.title.style.visibility = a > 0.001 ? 'visible' : 'hidden'; ui.title.style.letterSpacing = `${0.012 + T * 0.0014}em`;
    const e = W.shots[W.shots.length - 1], b = smooth(e.t0 + 7.2, e.t0 + 9.4, T) * (1 - smooth(W.total - 1.5, W.total - 0.2, T)); ui.end.style.opacity = b; ui.end.style.visibility = b > 0.001 ? 'visible' : 'hidden';
    ui.fill.style.transform = `scaleX(${T / W.total})`; ui.bar.setAttribute('aria-valuenow', Math.round(T));
  }
  let last = 0, acc = 0, nf = 0, rest = 0;
  function loop(now) {
    requestAnimationFrame(loop); const dt = Math.min(0.1, (now - last) / 1000 || 0.016); last = now;
    if (state.playing) { state.T += dt; if (state.T >= W.total) state.T = 0; }
    state.sx += (state.mx - state.sx) * Math.min(1, dt * 2.5); state.sy += (state.my - state.sy) * Math.min(1, dt * 2.5);
    M.uPx.value = pipe.h / (2 * Math.tan((cam.fov * Math.PI) / 360));
    frame(state.T); captions(state.T); M.score?.tick(state.T, state.playing, W);
    if (!params.has('scale') && state.playing && document.visibilityState === 'visible') pace(dt);
  }
  // Keep it fluid: trade resolution for frame rate, but only when that helps. A browser saving battery holds every page
  // at 30 fps, so each cut is a trial: if the frames come no faster, the sharp picture goes back and stays.
  let trial = null, ceiling = 1, best = Infinity;
  function pace(dt) {
    acc += dt; nf++; rest -= dt; if (acc < 1.2) return; const ms = (acc / nf) * 1000, set = (x) => { scale = x; resize(); }; acc = 0; nf = 0; best = Math.min(best, ms);
    if (trial) { const { from, was, up } = trial; trial = null; if (up ? ms > was * 1.15 : ms > was * 0.88) { set(from); rest = up ? 20 : 45; if (up) ceiling = from; } else rest = up ? 6 : 1.5; return; }
    if (rest > 0) return;
    if (ms > 21 && scale > 0.45) { trial = { from: scale, was: ms }; set(Math.max(0.45, scale * 0.7)); } else if (ms < best * 1.1 && scale < ceiling) { trial = { from: scale, was: ms, up: true }; set(Math.min(ceiling, scale * 1.12)); }
  }
  // Before the curtain: time a few real frames flat out, and start at a size this machine can hold at 60 fps.
  function audition() {
    if (params.has('scale') || params.has('hold')) return; const gl = renderer.getContext(), px = new Uint8Array(4), sync = () => gl.readPixels(0, 0, 1, 1, gl.RGBA, gl.UNSIGNED_BYTE, px); let worst = 0;
    for (const [i, u] of [[1, 0.5], [10, 0.6], [11, 0.5]]) { const s = W.shots[i], T = s.t0 + s.dur * u; frame(T); sync(); const t0 = performance.now(); for (let k = 0; k < 3; k++) frame(T + k / 60); sync(); worst = Math.max(worst, (performance.now() - t0) / 3); }
    M.film.cost = worst; if (worst > 14) { scale = clamp(Math.sqrt(14 / worst), 0.45, 1); resize(); }
  }
  const setPlaying = (p) => { state.playing = p; ui.play.dataset.on = p; ui.play.setAttribute('aria-label', p ? 'Pause' : 'Play'); };
  function controls() {
    let hide; const wakeUI = () => { ui.root.classList.add('on'); clearTimeout(hide); hide = setTimeout(() => ui.root.classList.remove('on'), 2600); };
    const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
    addEventListener('pointermove', (e) => { if (!calm && e.pointerType === 'mouse') { state.mx = (e.clientX / innerWidth) * 2 - 1; state.my = (e.clientY / innerHeight) * 2 - 1; } wakeUI(); });
    addEventListener('pointerdown', wakeUI); ui.root.addEventListener('focusin', wakeUI);
    ui.play.onclick = () => setPlaying(!state.playing); canvas.onclick = () => setPlaying(!state.playing);
    const sound = async () => { const on = await M.score.toggle(); ui.sound.dataset.on = on; ui.sound.setAttribute('aria-pressed', on); ui.sound.querySelector('span').textContent = on ? 'Sound on' : 'Sound off'; $('hint').classList.add('gone'); };
    ui.sound.onclick = sound; $('hint').onclick = sound; setTimeout(() => $('hint').classList.add('gone'), 14000);
    const seek = (e) => { const r = ui.bar.getBoundingClientRect(); state.T = clamp((e.clientX - r.left) / r.width) * (W.total - 0.01); M.score?.seek(); };
    ui.bar.onpointerdown = (e) => { ui.bar.setPointerCapture(e.pointerId); seek(e); ui.bar.onpointermove = seek; }; ui.bar.onpointerup = ui.bar.onpointercancel = () => { ui.bar.onpointermove = null; };
    $('full').onclick = () => (document.fullscreenElement ? document.exitFullscreen() : document.documentElement.requestFullscreen?.()?.catch(() => {}));
    addEventListener('keydown', (e) => {
      if (e.metaKey || e.ctrlKey || e.altKey) return; const k = e.key.toLowerCase();
      if (k === ' ' && e.target.tagName !== 'BUTTON') { e.preventDefault(); setPlaying(!state.playing); } else if (k === 'm') sound(); else if (k === 'f') $('full').click(); else if (k === 'arrowright' || k === 'arrowleft') { state.T = clamp(state.T + (k === 'arrowright' ? 5 : -5), 0, W.total - 0.1); M.score?.seek(); } else return; wakeUI();
    });
    ui.bar.setAttribute('aria-valuemax', Math.round(W.total)); for (const s of W.shots.slice(1)) { const i = document.createElement('i'); i.style.left = `${(s.t0 / W.total) * 100}%`; ui.bar.append(i); } wakeUI();
  }

  (async () => {
    try {
      resize(); await build(); addEventListener('resize', resize);
      await step('Waiting for dark'); for (const s of W.shots) { frame(s.t0 + s.dur * 0.6); await step('Waiting for dark'); } // compile every shader before the curtain
      controls(); M.film = { frame, state, W, pipe, resize, setPlaying, renderer }; if (params.has('t')) { state.T = +params.get('t'); setPlaying(false); } audition();
      frame(state.T); captions(state.T); document.body.classList.add('ready'); window.__ready = true; if (!params.has('hold')) requestAnimationFrame((n) => { last = n; loop(n); });
    } catch (e) { console.error(e); $('loading').textContent = 'This film needs a browser with WebGL 2 turned on.'; }
  })();
})(window.MS);
