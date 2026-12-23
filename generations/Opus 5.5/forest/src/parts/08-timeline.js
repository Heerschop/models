// ───────────────────────────── timeline: time-warp, choreography, world events ─────────────────────────────
// T = real (film) seconds. W = world seconds; it runs slow through the climax. Everything is a pure
// function of T, so the film can be scrubbed (?t=44) and replayed exactly.
const END_T = 70;

function timeScale(T) {
  if (T < 42.2) return 1;
  if (T < 42.7) return lerp(1, .14, easeIO(seg(T, 42.2, 42.7)));
  if (T < 46.6) return .14;
  if (T < 51.5) return lerp(.14, 1, easeIO(seg(T, 46.6, 51.5)));
  return 1;
}
const W_DT = 1 / 240, W_TAB = new Float32Array(Math.ceil((END_T + 20) / W_DT) + 2);
for (let i = 1; i < W_TAB.length; i++) W_TAB[i] = W_TAB[i - 1] + timeScale((i - .5) * W_DT) * W_DT;
function Wof(T) {
  if (T <= 0) return T;
  const f = T / W_DT, i = Math.floor(f);
  if (i >= W_TAB.length - 1) return W_TAB[W_TAB.length - 1] + (T - (W_TAB.length - 1) * W_DT);
  return lerp(W_TAB[i], W_TAB[i + 1], f - i);
}
function Tof(W) {
  let lo = 0, hi = W_TAB.length - 1;
  while (hi - lo > 1) { const m = (lo + hi) >> 1; if (W_TAB[m] < W) lo = m; else hi = m; }
  return (lo + (W - W_TAB[lo]) / Math.max(1e-6, W_TAB[hi] - W_TAB[lo])) * W_DT;
}

// ── the walk: constant pace, then slowing to a stop in the clearing
const WALK_STOP0 = 27.5, WALK_STOP1 = 31.5;
const WALK_V = PATH_LEN / (WALK_STOP0 + (WALK_STOP1 - WALK_STOP0) / 2);
function walkDist(T) {
  if (T <= 0) return 0;
  if (T < WALK_STOP0) return WALK_V * T;
  const tau = Math.min(T, WALK_STOP1) - WALK_STOP0, L = WALK_STOP1 - WALK_STOP0;
  return WALK_V * WALK_STOP0 + WALK_V * (tau - tau * tau / (2 * L));
}
const walkSpeed = T => (T < 0 ? 0 : T < WALK_STOP0 ? WALK_V : WALK_V * Math.max(0, 1 - (T - WALK_STOP0) / (WALK_STOP1 - WALK_STOP0)));
function invWalk(d) { if (d <= 0) return 0; let lo = 0, hi = WALK_STOP1; for (let i = 0; i < 30; i++) { const m = (lo + hi) / 2; if (walkDist(m) < d) lo = m; else hi = m; } return lo; }

const _p = V3(), _t = V3();
function stagXZ(T, out = V3()) { pathCurve.getPointAt(clamp(walkDist(T) / PATH_LEN), out); out.y = groundH(out.x, out.z); return out; }
function stagYaw(T) { pathCurve.getTangentAt(clamp(walkDist(T) / PATH_LEN, 0, .999), _t); return Math.atan2(_t.x, _t.z); }
const fwdOf = yaw => V3(Math.sin(yaw), 0, Math.cos(yaw));
const rightOf = yaw => V3(-Math.cos(yaw), 0, Math.sin(yaw));

// ── key moments (world time)
const W_REAR0 = 39.8, W_APEX = 41.1, W_DESC = 42.35, W_C = 42.8;
const T_C = Tof(W_C);                 // the instant the hooves strike, in film time
const T_BOW0 = 53, T_BOW1 = 56.4;
const TREE_D = Math.hypot(TREE_POS.x - U.uWaveC.value.x, TREE_POS.z - U.uWaveC.value.y);
const waveR = t => Math.min(700, 1.5 + 9 * t + .3 * t * t);
const T_TREE = (() => { let t = 0; while (waveR(t) < TREE_D - 1) t += .01; return t; })();   // world-secs after impact

function flick(W, seed, rate = .23, len = .07) {
  const x = ((W * rate + seed) % 1 + 1) % 1;
  return x < len ? Math.sin(x / len * Math.PI) : 0;
}

function stagParams(T, W) {
  const S = { W, x: 0, z: 0, yaw: 0, speed: walkSpeed(T), dist: walkDist(T), headPitch: .5, neckPitch: .62, headYaw: 0, headTilt: 0,
    earL: 0, earR: 0, earsBack: 0, tail: 0, rear: 0, paw: 0, crouch: 0, bow: 0, bowStep: 0, sway: 0, glow: 1.25 };
  stagXZ(T, _p); S.x = _p.x; S.z = _p.z; S.yaw = stagYaw(T);
  const walking = S.speed > .05 ? 1 : 0;
  S.sway = 1 - sstep(0, .6, S.speed);
  // wandering gaze while walking
  S.headYaw = (.16 * Math.sin(W * .23) + .1 * Math.sin(W * .61 + 1)) * walking;
  S.headPitch = .48 + .07 * Math.sin(W * .4);
  S.earL = flick(W, .1) + flick(W, .55, .17); S.earR = flick(W, .3, .19) + flick(W, .8, .27);
  S.tail = flick(W, .4, .31, .05);

  // arrival: head rises, a glance to the camera, then to the dead tree
  const arrive = sstep(30.5, 32.5, T);
  S.neckPitch = lerp(S.neckPitch, .5, arrive);
  S.headPitch = lerp(S.headPitch, .3, arrive);
  S.headYaw = lerp(S.headYaw, .3 * sstep(33.2, 34.4, T) * (1 - sstep(35.4, 36.6, T)) - .22 * sstep(35.6, 37, T), arrive);
  S.earR += Math.sin(Math.PI * seg(W, 33.7, 34.0)) * 1.2; S.earL += Math.sin(Math.PI * seg(W, 34.5, 34.8)) * 1.2;
  S.headTilt = .08 * Math.sin(Math.PI * seg(T, 33.3, 35.8));
  // looking up at the tree and the hidden moon
  const up = sstep(36.8, 38.6, T) * (1 - sstep(W_REAR0, W_REAR0 + .6, W));
  S.neckPitch = lerp(S.neckPitch, .32, up); S.headPitch = lerp(S.headPitch, -.28, up);

  // the rear
  let rear = 0;
  if (W >= W_REAR0 && W < W_APEX) rear = easeIO(seg(W, W_REAR0, W_APEX));
  else if (W >= W_APEX && W < W_DESC) rear = 1 + .03 * Math.sin((W - W_APEX) * 5);
  else if (W >= W_DESC && W < W_C) rear = 1 - easeIn(seg(W, W_DESC, W_C));
  S.rear = rear;
  S.paw = sstep(W_APEX - .3, W_APEX + .2, W) * (1 - sstep(W_DESC - .3, W_DESC, W));
  const rr = sstep(0, .6, rear);
  S.neckPitch = lerp(S.neckPitch, .12, rr); S.headPitch = lerp(S.headPitch, -.42, rr);
  S.earsBack = rr; S.tail = Math.max(S.tail, rr * .6);

  // impact and after
  if (W >= W_C) {
    const t = W - W_C, tr = T - T_C;
    S.crouch = sstep(0, .12, t) * (1 - sstep(.25, 1.4, t));
    const dip = sstep(0, .15, t) * (1 - sstep(.5, 2.2, t));
    S.neckPitch = lerp(.42, .85, dip); S.headPitch = lerp(.12, .62, dip);
    S.earsBack = 1 - sstep(.5, 2, t);
    // the bow
    const bowIn = easeIO(seg(T, T_BOW0, T_BOW0 + 2.4)), bowOut = easeIO(seg(T, T_BOW1, T_BOW1 + 2.2));
    S.bow = bowIn * (1 - bowOut);
    S.bowStep = T < T_BOW1 ? seg(T, T_BOW0, T_BOW0 + 1.3) : 1 - seg(T, T_BOW1, T_BOW1 + 1.2);
    S.neckPitch = lerp(S.neckPitch, 1.42, S.bow); S.headPitch = lerp(S.headPitch, 1.18, S.bow);
    S.headYaw = lerp(-.1 * (1 - S.bow), .0, 0);
    // finale: head high, towards the moon
    const fin = sstep(T_BOW1 + 1.5, T_BOW1 + 4, T);
    S.neckPitch = lerp(S.neckPitch, .3, fin); S.headPitch = lerp(S.headPitch, -.12, fin); S.headYaw = lerp(S.headYaw, -.18, fin);
    S.glow = 2.7 + 11 * Math.exp(-tr * 1.4) + .25 * Math.sin(W * 1.3);
  } else {
    // a candle in the wind: the light falters after the journey…
    const fade = sstep(31, 36.5, T);
    const sputter = (Math.sin(W * 13.1) * Math.sin(W * 7.3 + 1) * .5 + .5) * .3 * fade;
    S.glow = lerp(1.3 + .08 * Math.sin(W * 2.1), .42, fade) - sputter;
    // …then gathers everything for the rear
    const charge = seg(W, W_REAR0 - .3, W_C);
    S.glow = lerp(S.glow, 8.5, easeIn(charge)) + charge * .6 * Math.sin(W * 31);
  }
  return S;
}

function worldParams(T, W) {
  const t = W - W_C, tr = T - T_C;
  const P = { waveR: -1, waveI: 0, bloom: 0, reveal: 0, treeBloom: 0, gather: 0, burstT: -1, flash: 0, screenFlash: 0, keyI: .55 };
  P.gather = W < W_C ? sstep(W_REAR0 + .4, W_C - .15, W) : 0;
  if (t >= 0) {
    P.waveR = waveR(t);
    P.waveI = .95 * Math.exp(-t * .25) + .15;
    P.bloom = sstep(0, 3, t);
    P.reveal = sstep(.35, 5, t);
    P.treeBloom = sstep(T_TREE - .1, T_TREE + 3.6, t) ;
    P.burstT = t;
    P.flash = Math.exp(-tr * 2.4);
    P.screenFlash = Math.exp(-tr * 4.5) * .85;
  }
  P.keyI = .5 + P.reveal * 1.5;
  return P;
}
