// Small math and timing helpers shared by every module.

export const clamp = (v, a = 0, b = 1) => (v < a ? a : v > b ? b : v);
export const lerp = (a, b, t) => a + (b - a) * t;
export const invLerp = (a, b, v) => clamp((v - a) / (b - a));
export const smoothstep = (a, b, v) => {
  const t = clamp((v - a) / (b - a));
  return t * t * (3 - 2 * t);
};
export const smootherstep = (t) => {
  t = clamp(t);
  return t * t * t * (t * (t * 6 - 15) + 10);
};

// Easing curves. Camera moves use these so nothing starts or stops abruptly.
export const ease = {
  linear: (t) => t,
  inOutSine: (t) => 0.5 - 0.5 * Math.cos(Math.PI * clamp(t)),
  inOutCubic: (t) => {
    t = clamp(t);
    return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
  },
  inOutQuint: (t) => {
    t = clamp(t);
    return t < 0.5 ? 16 * t ** 5 : 1 - Math.pow(-2 * t + 2, 5) / 2;
  },
  outCubic: (t) => 1 - Math.pow(1 - clamp(t), 3),
  inCubic: (t) => clamp(t) ** 3,
  outSine: (t) => Math.sin((Math.PI / 2) * clamp(t)),
  inSine: (t) => 1 - Math.cos((Math.PI / 2) * clamp(t)),
  smoother: smootherstep,
  // Slow start, long glide, very soft landing: a camera operator's move.
  dolly: (t) => {
    t = clamp(t);
    const a = smootherstep(t);
    return lerp(t, a, 0.75);
  },
};

// Frame-rate independent exponential smoothing.
export const damp = (current, target, lambda, dt) =>
  lerp(current, target, 1 - Math.exp(-lambda * dt));

export const wrapAngle = (a) => {
  a = (a + Math.PI) % (Math.PI * 2);
  if (a < 0) a += Math.PI * 2;
  return a - Math.PI;
};
export const lerpAngle = (a, b, t) => a + wrapAngle(b - a) * t;

// Deterministic random numbers so the city is the same on every visit.
export function rng(seed = 1) {
  let s = seed >>> 0;
  const next = () => {
    s = (s + 0x6d2b79f5) >>> 0;
    let t = s;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
  next.range = (a, b) => a + (b - a) * next();
  next.int = (a, b) => Math.floor(a + (b - a + 1) * next());
  next.pick = (arr) => arr[Math.floor(next() * arr.length)];
  next.chance = (p) => next() < p;
  next.sign = () => (next() < 0.5 ? -1 : 1);
  return next;
}

export function hash1(n) {
  const x = Math.sin(n * 127.1 + 311.7) * 43758.5453123;
  return x - Math.floor(x);
}

// 1D value noise, smooth, used for handheld camera drift and flicker.
export function noise1(x) {
  const i = Math.floor(x);
  const f = x - i;
  const u = f * f * (3 - 2 * f);
  return lerp(hash1(i), hash1(i + 1), u) * 2 - 1;
}
export function fbm1(x, oct = 3) {
  let v = 0, a = 0.5, f = 1;
  for (let i = 0; i < oct; i++) {
    v += noise1(x * f + i * 17.3) * a;
    f *= 2.03;
    a *= 0.5;
  }
  return v;
}

// Piecewise envelope: keys = [[time, value, easeName?], ...]. The ease of a key
// shapes the segment that ends at that key.
export function envelope(keys, t) {
  if (t <= keys[0][0]) return keys[0][1];
  for (let i = 1; i < keys.length; i++) {
    const k = keys[i];
    if (t <= k[0]) {
      const p = keys[i - 1];
      const e = ease[k[2] || 'inOutSine'];
      return lerp(p[1], k[1], e((t - p[0]) / (k[0] - p[0])));
    }
  }
  return keys[keys.length - 1][1];
}

export const nextFrame = () => new Promise((r) => requestAnimationFrame(() => r()));

export function formatTime(s) {
  s = Math.max(0, Math.floor(s));
  return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;
}
