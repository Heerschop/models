// ───────────────────────────── camera: the shot list ─────────────────────────────
const SHOTS = [];
const CAM = { p: V3(), l: V3(), fov: 40, roll: 0, shake: 0 };
const shot = (t0, t1, name, fn) => SHOTS.push({ t0, t1, name, fn });
const onGround = (v, h) => { v.y = groundH(v.x, v.z) + h; return v; };
function anchor(T) { const yaw = stagYaw(T); return { s: stagXZ(T), F: fwdOf(yaw), R: rightOf(yaw) }; }
const dirLerp = (a, b, t) => a.clone().lerp(b, t).normalize();

const CAPTIONS = [
  { t0: 2.2, t1: 7.6, text: 'Elderwood. The longest night of the year.' },
  { t0: 36.9, t1: 39.7, text: 'Each winter, the forest forgets the light.' },
];
const TITLE_T = 61.2, FADE_T0 = 67, FADE_T1 = END_T;

function prepareStory() {
  const rng = mulberry32(123);
  // 1 · descent through the canopy
  const A9 = anchor(9);
  const s1End = onGround(A9.s.clone().addScaledVector(A9.F, 9.5).addScaledVector(A9.R, 3.4), 2.0);
  const s1Start = s1End.clone().add(V3(-6, 36, 17));
  keepClear(s1Start, s1End, 8);
  // 3 · the side-tracking shot: a clear line of sight, plus pale trunks sliding through the foreground
  let prev = null;
  for (let T = 16.5; T <= 25.5; T += .5) {
    const A = anchor(T);
    const c = A.s.clone().addScaledVector(A.R, -10.5).addScaledVector(A.F, 1.2);
    keepClear(A.s.clone().addScaledVector(A.R, -2.5), c, 3.2);
    if (prev) keepClear(prev, c, 2.5);
    prev = c;
  }
  for (const T of [18.1, 20.6, 22.2, 24.3]) {
    const A = anchor(T);
    const p = A.s.clone().addScaledVector(A.R, -(7.4 + rng() * 1.2));
    EXTRA_TREES.push({ x: p.x, z: p.z, h: 10 + rng() * 4, r: .08 + rng() * .04 });
  }
  // 10 · the rise at the end
  const AE = anchor(60);
  keepClear(AE.s, AE.s.clone().addScaledVector(AE.F, -65), 6.5);
  return { s1Start, s1End };
}

function buildShots(prep, stag) {
  const live = () => ({ s: V3(stag.root.position.x, stag.root.position.y, stag.root.position.z), F: stag.fwd.clone(), R: stag.right.clone() });

  shot(0, 9, 'descent', (T, u) => {
    const e = easeIO(u);
    CAM.p.lerpVectors(prep.s1Start, prep.s1End, e);
    const L = live();
    const dEnd = L.s.clone().add(V3(0, 1.3, 0)).sub(CAM.p).normalize();
    const dSky = MOON_DIR.clone().add(V3(0, .12, 0)).normalize();
    CAM.l.copy(CAM.p).addScaledVector(dirLerp(dSky, dEnd, sstep(.12, .82, u)), 10);
    CAM.fov = lerp(44, 36, e); CAM.roll = lerp(.05, 0, e);
  });

  // dolly beside the hooves, then rise and overtake to look back up at the face and antlers
  shot(9, 17, 'hooves', (T, u) => {
    const L = live(), e = easeIO(seg(T, 12.4, 16.9));
    CAM.p.copy(L.s).addScaledVector(L.R, lerp(1.6, 2.5, e)).addScaledVector(L.F, lerp(.9, 4.4, e));
    onGround(CAM.p, lerp(.3, .75, e));
    const low = L.s.clone().addScaledVector(L.F, .35).add(V3(0, .4, 0));
    const high = stag.headPos.clone().add(V3(0, .3, 0));
    CAM.l.lerpVectors(low, high, sstep(12.2, 15.6, T));
    CAM.fov = lerp(38, 44, e); CAM.roll = -.035 * e;
  });

  shot(17, 25, 'track', (T, u) => {
    const A = anchor(T);
    CAM.p.copy(A.s).addScaledVector(A.R, -10.5).addScaledVector(A.F, 1.2); onGround(CAM.p, 1.55);
    CAM.l.copy(A.s).addScaledVector(A.F, .5); CAM.l.y += 1.45;
    CAM.fov = 23; CAM.roll = 0;
  });

  shot(25, 32, 'arrival', (T, u) => {
    CAM.p.set(lerp(-3.7, -3.1, u), 0, lerp(-4.6, -3.3, u)); onGround(CAM.p, 1.0);
    CAM.l.copy(stag.root.position); CAM.l.y += 1.55;
    CAM.fov = 34; CAM.roll = 0;
  });

  shot(32, 36.6, 'close', (T, u) => {
    const L = live(), H = stag.headPos, k = lerp(1, .82, easeSine(u));
    CAM.p.copy(H).addScaledVector(L.F, 2.2 * k).addScaledVector(L.R, -1.35 * k); CAM.p.y += .02;
    CAM.l.copy(H).addScaledVector(L.F, .05); CAM.l.y += .24;
    CAM.fov = 33; CAM.roll = .02;
  });

  shot(36.6, 39.8, 'shoulder', (T, u) => {
    const L = live();
    CAM.p.copy(L.s).addScaledVector(L.F, -3.4 - u * .4).addScaledVector(L.R, -2.1); onGround(CAM.p, 1.75 - u * .2);
    CAM.l.set(TREE_POS.x, lerp(5.2, 7.4, easeSine(u)), TREE_POS.z);
    CAM.fov = 44; CAM.roll = 0;
  });

  // side-on, low: the rearing silhouette
  shot(39.8, 42.25, 'rear', (T, u) => {
    const L = live();
    CAM.p.copy(L.s).addScaledVector(L.R, lerp(8.2, 7.4, u)).addScaledVector(L.F, 2.4); onGround(CAM.p, .95);
    CAM.l.copy(L.s).addScaledVector(L.F, .4); CAM.l.y += lerp(1.9, 2.5, sstep(0, .7, u));
    CAM.fov = 40; CAM.roll = -.02;
  });

  // the moment: a slow-motion arc from the side round to behind the stag, revealing the tree and the moon
  shot(42.25, 52.6, 'orbit', (T, u) => {
    const L = live(), e = easeSine(u);
    const b0 = Math.atan2(7.4, 2.4), b1 = Math.PI * .97;
    const b = lerp(b0, b1, e), r = lerp(7.8, 10, e);
    CAM.p.copy(L.s).addScaledVector(L.F, Math.cos(b) * r).addScaledVector(L.R, Math.sin(b) * r);
    onGround(CAM.p, lerp(.95, 2.7, Math.pow(e, 1.4)));
    const near = L.s.clone().add(V3(0, lerp(2.1, 2.4, e), 0));
    const far = L.s.clone().addScaledVector(L.F, 7).add(V3(0, 5, 0));
    CAM.l.lerpVectors(near, far, sstep(.55, 1, u));
    CAM.fov = lerp(38, 46, e); CAM.roll = lerp(-.04, 0, e);
  });

  shot(52.6, 58.6, 'bow', (T, u) => {
    const L = live();
    CAM.p.copy(L.s).addScaledVector(L.F, -3.6).addScaledVector(L.R, -3.2 - u * .8); onGround(CAM.p, 1.15);
    CAM.l.copy(L.s).addScaledVector(L.F, 3.2); CAM.l.y += 1.7;
    CAM.fov = 36; CAM.roll = 0;
  });

  shot(58.6, END_T + 5, 'rise', (T, u) => {
    const L = live(), e = easeIO(seg(T, 58.6, 68.8));
    const p0 = L.s.clone().addScaledVector(L.F, -4.5).addScaledVector(L.R, -1.5); onGround(p0, 1.4);
    const p1 = L.s.clone().addScaledVector(L.F, -95).add(V3(0, 38, 0));
    CAM.p.lerpVectors(p0, p1, e);
    CAM.p.y = lerp(p0.y, p1.y, Math.sin(e * Math.PI / 2));
    const l0 = L.s.clone().addScaledVector(L.F, 4).add(V3(0, 2.2, 0));
    const pitch = -.028;   // frames the moon above and the clearing below, inside the 2.39:1 crop
    const l1 = CAM.p.clone().addScaledVector(L.F, 50 * Math.cos(pitch)).add(V3(0, 50 * Math.sin(pitch), 0));
    CAM.l.lerpVectors(l0, l1, sstep(0, .8, e));
    CAM.fov = lerp(40, 62, e); CAM.roll = 0;
  });
}

function cameraAt(T) {
  let s = SHOTS[SHOTS.length - 1];
  for (const k of SHOTS) if (T >= k.t0 && T < k.t1) { s = k; break; }
  s.fn(T, clamp((T - s.t0) / (s.t1 - s.t0)));
  // hand-held breath, and a jolt when the hooves strike
  const hh = s.name === 'track' ? .25 : s.name === 'descent' ? .1 : 1;
  const n = (a, b) => Math.sin(T * a + b) * .6 + Math.sin(T * a * 2.3 + b * 2) * .4;
  CAM.l.x += n(.7, 1) * .025 * hh; CAM.l.y += n(.9, 4) * .02 * hh;
  const tr = T - T_C;
  CAM.shake = tr > 0 ? .1 * Math.exp(-tr * 2.2) : 0;
  CAM.p.x += Math.sin(T * 71) * CAM.shake; CAM.p.y += Math.sin(T * 53 + 1) * CAM.shake * .7;
  return s;
}
