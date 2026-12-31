// THE LAST LIGHT: the shot list.
//
// The film is a pure function of time: given t it returns the camera (pose,
// lens, focus) and the state of the world (rain, dawn, clouds, lightning,
// grade). Scrubbing, chapter jumps and Director Mode all read from here.
import * as THREE from 'three';
import { clamp, lerp, ease, envelope, fbm1, smoothstep } from '../core/util.js';
import { robotPathAt, groundY } from '../world/robot.js';

export const DURATION = 118;

export const CHAPTERS = [
  { n: 'I', title: 'The Awakening', start: 0 },
  { n: 'II', title: 'The Silence', start: 13 },
  { n: 'III', title: 'The Wanderer', start: 29 },
  { n: 'IV', title: 'The Discovery', start: 47 },
  { n: 'V', title: 'The Memory', start: 60 },
  { n: 'VI', title: 'The Revelation', start: 80 },
  { n: 'VII', title: 'The Last Light', start: 95 },
];

export function chapterAt(t) {
  let c = 0;
  for (let i = 0; i < CHAPTERS.length; i++) if (t >= CHAPTERS[i].start - 1e-3) c = i;
  return c;
}

const V = (x, y, z) => new THREE.Vector3(x, y, z);
const curve = (pts) => new THREE.CatmullRomCurve3(pts.map((p) => V(...p)), false, 'centripetal');

// Approximate robot head position from the (pure) robot path.
const _rp = { x: 0, z: 0 };
function robotHead(t, out = new THREE.Vector3(), h = 0.8) {
  robotPathAt(t, _rp);
  return out.set(_rp.x, groundY(_rp.x) + h, _rp.z);
}

// ---------------------------------------------------------------------------
// Shots. pos/target are curves sampled with the shot's eased progress, or
// functions (u, t, out) for shots that track the robot.
const SHOTS = [
  // I. THE AWAKENING: down through the clouds onto the drowned city.
  {
    start: 0, end: 13, ease: 'dolly',
    pos: curve([[230, 350, 470], [160, 270, 340], [80, 175, 220], [34, 116, 150]]),
    target: curve([[-60, 10, -320], [-20, 0, -220], [0, 2, -140], [0, 6, -70]]),
    fov: [40, 33], focus: 300, aperture: 0, shake: 0.35, shakeFreq: 0.12,
  },
  // II. THE SILENCE: a low dolly over wet asphalt, then past an overgrown car.
  {
    start: 13, end: 21, ease: 'dolly',
    pos: curve([[-0.9, 0.36, 66], [-0.7, 0.45, 57], [-0.5, 0.6, 47]]),
    target: curve([[-1.5, 1.6, 30], [-1.8, 2.2, 22], [-2.2, 2.8, 12]]),
    fov: [42, 40], focus: [[0, 3.5], [0.45, 3.5], [0.75, 24], [1, 26]], aperture: 0.55, shake: 0.012,
  },
  {
    start: 21, end: 29, ease: 'inOutSine',
    pos: curve([[1.9, 1.05, 35.5], [0.6, 1.25, 32.8], [-0.6, 1.55, 30.6]]),
    target: curve([[-3.6, 0.7, 30.2], [-5.6, 0.9, 25], [-9.2, 0.9, 17.4]]),
    fov: [34, 31], focus: [[0, 5.2], [0.55, 5.6], [0.85, 15.5], [1, 15.5]], aperture: 0.7, shake: 0.01,
  },
  // III. THE WANDERER: it wakes; it rolls; it stops for a flower.
  {
    start: 29, end: 35.6, ease: 'inOutSine',
    pos: curve([[-8.45, 0.58, 17.2], [-8.7, 0.64, 17.0], [-8.88, 0.68, 16.85]]),
    target: (u, t, out) => robotHead(t, out, 0.72),
    fov: [30, 28], focus: 'robot', aperture: 1.6, shake: 0.004,
  },
  {
    start: 35.6, end: 42.2, ease: 'linear',
    pos: (u, t, out) => {
      robotHead(t + 0.35, out, 0);
      out.x = lerp(-7.35, -7.75, u);
      out.y = lerp(0.42, 0.5, u);
      out.z -= lerp(1.9, 1.3, ease.inOutSine(u));
      return out;
    },
    target: (u, t, out) => robotHead(t, out, 0.55),
    fov: 34, focus: 'robot', aperture: 1.1, shake: 0.008,
  },
  {
    start: 42.2, end: 47, ease: 'inOutSine',
    pos: curve([[-10.85, 0.26, 6.45], [-10.95, 0.25, 6.55]]),
    target: curve([[-10.7, 0.5, 8.3], [-10.3, 0.62, 8.9]]),
    fov: [36, 34], focus: [[0, 1.0], [0.3, 1.0], [0.48, 2.75], [1, 2.75]], aperture: 1.9, shake: 0.003,
  },
  // IV. THE DISCOVERY: a window lights up; the robot goes to it.
  {
    start: 47, end: 52.6, ease: 'dolly',
    pos: curve([[-4.5, 1.05, -13.2], [-4.75, 1.0, -12.4], [-5.0, 0.95, -11.6]]),
    target: curve([[-11.2, 1.2, 0.6], [-11.6, 1.15, -0.6], [-11.9, 1.1, -2.6]]),
    fov: [36, 34], focus: 'robot', aperture: 0.6, shake: 0.008,
  },
  {
    start: 52.6, end: 60, ease: 'dolly',
    pos: curve([[-8.95, 0.92, 0.9], [-9.7, 0.94, -2.2], [-10.45, 0.96, -4.9], [-10.62, 0.97, -5.45]]),
    target: curve([[-11.4, 1.0, -5.2], [-12.4, 1.2, -6.6], [-13.2, 1.25, -7.0]]),
    fov: [34, 30], focus: [[0, 'robot'], [0.75, 'robot'], [1, 2.9]], aperture: 0.9, shake: 0.006,
  },
  // V. THE MEMORY.
  {
    start: 60, end: 66, ease: 'dolly',
    pos: curve([[-10.75, 1.02, -6.1], [-10.95, 1.0, -6.3]]),
    target: curve([[-15.0, 1.15, -7.15], [-15.1, 1.2, -7.05]]),
    fov: [34, 32], focus: 4.3, aperture: 0.8, shake: 0.004,
  },
  {
    start: 66, end: 71, ease: 'inOutSine',
    pos: curve([[-16.35, 1.08, -10.75], [-16.1, 1.05, -10.45]]),
    target: curve([[-13.35, 0.98, -6.55], [-13.1, 0.95, -6.7]]),
    fov: [31, 30], focus: [[0, 3.9], [0.5, 3.9], [0.8, 'robot'], [1, 'robot']], aperture: 0.9, shake: 0.004,
  },
  {
    start: 71, end: 76, ease: 'dolly',
    pos: curve([[-12.95, 0.98, -6.42], [-12.72, 0.93, -6.68]]),
    target: (u, t, out) => robotHead(t, out, 0.72),
    fov: [30, 27], focus: 'robot', aperture: 1.5, shake: 0.003,
  },
  {
    start: 76, end: 80, ease: 'inOutSine',
    pos: curve([[-9.25, 1.12, -4.15], [-9.4, 1.08, -4.35]]),
    target: curve([[-12.2, 1.0, -6.95], [-12.3, 0.95, -7.0]]),
    fov: [37, 36], focus: 'robot', aperture: 0.7, shake: 0.004,
  },
  // VI. THE REVELATION: the crane rises off the robot until the city has no end.
  {
    start: 80, end: 95, ease: 'dolly',
    pos: curve([[-9.55, 0.95, -3.7], [-8.4, 3.5, -2.0], [-5.5, 14, 3], [-2.5, 40, 16], [1, 92, 38], [3, 150, 62]]),
    target: curve([[-11.7, 0.9, -6.95], [-11.6, 1.0, -6.95], [-10.5, 1.5, -8], [-6, 6, -30], [-1, 30, -260], [0, 45, -700]]),
    fov: [37, 42], focus: [[0, 'robot'], [0.25, 'robot'], [0.55, 80], [1, 400]], aperture: 0.6, shake: 0.06, shakeFreq: 0.2,
  },
  // VII. THE LAST LIGHT.
  {
    start: 95, end: 101, ease: 'inOutSine',
    pos: curve([[-34, 128, -40], [-34, 127, -64]]),
    target: curve([[20, 60, -1600], [26, 64, -1600]]),
    fov: [40, 38], focus: 900, aperture: 0, shake: 0.12, shakeFreq: 0.15,
  },
  {
    start: 101, end: 107, ease: 'inOutSine',
    // Low, among the flowers, the first sun on its face.
    pos: curve([[-4.3, 0.27, -15.45], [-4.5, 0.3, -15.05]]),
    target: curve([[-6.3, 0.5, -12.4], [-6.35, 0.54, -12.3]]),
    fov: [36, 34], focus: [[0, 'robot'], [0.5, 'robot'], [0.78, 2.5], [1, 2.5]], aperture: 1.1, shake: 0.004,
  },
  {
    start: 107, end: DURATION, ease: (u) => ease.inOutCubic(clamp(u / 0.6)),
    pos: curve([[-5.9, 0.95, -8.3], [-5.2, 7, -1], [-2.5, 32, 28], [0, 58, 56]]),
    target: curve([[-6.2, 1.0, -12.5], [-5.2, 5, -70], [-1, 26, -420], [0, 38, -1000]]),
    fov: [38, 40], focus: [[0, 'robot'], [0.12, 'robot'], [0.45, 400], [1, 900]], aperture: 0.4, shake: 0.08, shakeFreq: 0.12,
  },
];

// ---------------------------------------------------------------------------
// World state over time.
const RAIN = [[0, 1], [82, 1], [96, 0.22], [103.5, 0]];
const WET = [[0, 1], [100, 1], [118, 0.8]];
const DAWN = [[0, 0], [85, 0], [95, 0.4], [104, 1], [118, 1]];
const CLOUD = [[0, 0], [93, 0], [106, 1], [118, 1]];
const FADE = [[0, 1], [3.6, 0, 'inOutSine'], [116.2, 0], [118, 1, 'inOutSine']];
const TITLE = [[0, 0], [110.4, 0], [112.6, 1], [115.4, 1], [116.8, 0]];
const WIND = [[0, 0.55], [80, 0.6], [100, 0.25], [118, 0.2]];
const FLASHES = [[3.9, 1], [4.15, 0.6], [9.5, 0.7], [22.7, 0.5], [22.85, 0.35], [39.3, 0.18]];
export const LIGHTNING_TIMES = FLASHES.filter((f, i) => i === 0 || f[0] - FLASHES[i - 1][0] > 0.5);

function lightningAt(t) {
  let v = 0;
  for (const [tf, s] of FLASHES) {
    const d = (t - tf) / 0.07;
    v += s * Math.exp(-d * d) * (d > 0 ? 1 : 1.6);
  }
  return v;
}

const _tmpA = new THREE.Vector3();

function sample(value, u, t, ctx) {
  // Keyframed scalar, possibly with 'robot' entries.
  if (typeof value === 'number') return value;
  if (value === 'robot') return ctx.camPos.distanceTo(robotHead(t, _tmpA, 0.72));
  if (Array.isArray(value) && Array.isArray(value[0])) {
    let i = 1;
    while (i < value.length - 1 && u > value[i][0]) i++;
    const a = value[i - 1], b = value[i];
    const va = sample(a[1], u, t, ctx), vb = sample(b[1], u, t, ctx);
    return lerp(va, vb, ease.inOutSine(clamp((u - a[0]) / (b[0] - a[0]))));
  }
  if (Array.isArray(value)) return lerp(value[0], value[1], u);
  return value;
}

export class Film {
  constructor() {
    this.camera = {
      pos: new THREE.Vector3(), target: new THREE.Vector3(), fov: 40,
      focus: 10, aperture: 0, roll: 0, shot: 0,
    };
    this.world = {
      rain: 1, wet: 1, dawn: 0, cloudOpen: 0, lightning: 0, fade: 0, title: 0,
      wind: 0.5, chapter: 0, grade: {},
    };
    this._ctx = { camPos: this.camera.pos };
  }

  shotIndexAt(t) {
    for (let i = SHOTS.length - 1; i >= 0; i--) if (t >= SHOTS[i].start) return i;
    return 0;
  }

  evaluate(t, time) {
    t = clamp(t, 0, DURATION);
    const w = this.world;
    w.rain = envelope(RAIN, t);
    w.wet = envelope(WET, t);
    w.dawn = envelope(DAWN, t);
    w.cloudOpen = envelope(CLOUD, t);
    w.fade = envelope(FADE, t);
    w.title = envelope(TITLE, t);
    w.wind = envelope(WIND, t);
    w.lightning = lightningAt(t);
    w.chapter = chapterAt(t);

    const i = this.shotIndexAt(t);
    const s = SHOTS[i];
    const u = clamp((t - s.start) / (s.end - s.start));
    const e = typeof s.ease === 'function' ? s.ease(u) : (ease[s.ease] || ease.inOutSine)(u);
    const c = this.camera;
    c.shot = i;
    if (typeof s.pos === 'function') s.pos(e, t, c.pos);
    else s.pos.getPoint(e, c.pos);
    if (typeof s.target === 'function') s.target(e, t, c.target);
    else s.target.getPoint(e, c.target);

    // A hand on the camera: slow, organic drift, never mechanical.
    const amp = s.shake ?? 0.01;
    const f = s.shakeFreq ?? 0.35;
    c.pos.x += fbm1(time * f + 11.1) * amp;
    c.pos.y += fbm1(time * f + 27.3) * amp * 0.7;
    c.pos.z += fbm1(time * f + 41.9) * amp;
    const dist = c.pos.distanceTo(c.target);
    c.target.x += fbm1(time * f * 0.8 + 3.3) * amp * 0.6 * Math.min(dist, 30) * 0.08;
    c.target.y += fbm1(time * f * 0.8 + 7.7) * amp * 0.6 * Math.min(dist, 30) * 0.08;
    c.roll = fbm1(time * f * 0.5 + 19.0) * amp * 0.08;

    c.fov = sample(s.fov, e, t, this._ctx);
    c.focus = Math.max(0.2, sample(s.focus ?? 10, u, t, this._ctx));
    c.aperture = s.aperture ?? 0;

    // Grade: teal night with warm neon; blue shadows and gold light at dawn.
    const d = smoothstep(0.3, 1, w.dawn);
    w.grade = {
      saturation: lerp(0.92, 1.12, d),
      contrast: lerp(1.08, 1.06, d),
      shadowTint: [lerp(-0.25, -0.15, d), lerp(0.12, 0.02, d), lerp(0.4, 0.38, d)],
      highlightTint: [lerp(0.35, 0.55, d), lerp(0.12, 0.25, d), lerp(-0.05, -0.3, d)],
      bloom: lerp(1.0, 0.75, d),
      vignette: lerp(0.55, 0.45, d),
    };
    return this;
  }
}

export { SHOTS };
