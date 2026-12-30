/* ───────────────────────────────────────────────────────────────────────────
   film.js: the direction.

   The moon has fallen into the lake. A stag carries the last of its light
   through the forest, bows to the water, and lifts it out again. The light
   leaves his antlers as the moon takes it back.

   Each shot is { dur, s(t), cam(t), run(t, F) }:
     s(t)    where the stag is along the trail (metres; +x is towards the lake)
     cam(t)  { p: position, l: look-at, fov, roll, focus, ap: aperture }
     run     pose, light and weather for that instant
   Everything is a function of time, so the film can be paused, scrubbed and
   replayed. Trees are kept off the camera's own path automatically.
   ─────────────────────────────────────────────────────────────────────────── */

const G0 = x => footHeight(x, trailZ(x)); // ground under the trail
const v3 = (x, y, z) => new THREE.Vector3(x, y, z);

/* Light and weather. Shots override what they need. */
const NIGHT = {
  ambT: [0.020, 0.034, 0.050], ambB: [0.006, 0.010, 0.013], fogC: [0.0020, 0.0056, 0.0086], fog: [0.017, 0.13, 0.05],
  zen: [0.0022, 0.0050, 0.0110], hor: [0.0060, 0.0130, 0.0190], stars: 0.9, moonY: -19.5, moonC: [0, 0, 0], moonE: [0.42, 0.72, 0.80], moonX: 0, moonZ: -14, moonR: 12,
  stag: 7.5, glow: 1.0, grow: 1.3, dapple: 0.42, rimC: [0.10, 0.16, 0.22], rimD: [-0.4, 0.6, -0.8], keyC: [0, 0, 0], keyD: [0.3, 0.4, 1],
  exposure: 1.15, bloom: 0.85, sat: 1.06, lo: [0.86, 1.0, 1.12], hi: [1.05, 1.0, 0.93], fade: 1, motes: 0.8, lift: 0, floor: 0.2, wind: 1, shaft: [1, 1],
  wake: [0, -14, 0, 0], open: 0, threads: [0, 0, 0, 0], touch: 0, swell: 0, ring: 0, wet: 0, calm: 1, deep: 1, reflect: false, shake: 1, shed: 1,
};
const heart = t => { const u = fract(t / 2.6); return Math.exp(-Math.pow((u - 0.12) * 11, 2)) + 0.6 * Math.exp(-Math.pow((u - 0.34) * 11, 2)); }; // the drowned moon's slow pulse

const SHOTS = [
  /* 1. A forest with no moon. Something bright is moving behind the trees. */
  { name: 'The dark forest', dur: 11.5, pre: 0.5,
    s: t => -156.5 + 1.32 * t,
    cam: t => ({ p: kf([[0, [-148.5, 10.5, 33]], [5, [-147.2, 4.0, 30]], [11.5, [-145.6, 2.0, 25.5]]], t), l: kf([[0, [-146.8, 26, 8]], [2.2, [-146.6, 17, 6]], [5.6, [-146.4, 4.4, 4]], [11.5, [-143.8, 2.6, 4]]], t), fov: 40, focus: lerp(26, 22, sstep(4, 11, t)), ap: 0.010 }),
    run: (t, F) => { F.pose({ look: 0.10 * wander(t * 0.4, 2) }); F.set({ fade: sstep(0, 3.2, t), stag: lerp(7, 13, sstep(1, 6, t)), floor: 1.1, fog: [0.026, 0.10, 0.07], exposure: 1.35, stars: 1.6, ambT: [0.026, 0.046, 0.066] }); } },

  /* 2. He walks, and the ground remembers it. */
  { name: 'The moon stag', dur: 10, pre: 4, clear: 0,
    s: t => -139 + 1.36 * t,
    cam: t => { const s = -139 + 1.36 * t, z = trailZ(s); return { p: [s + lerp(2.6, 1.2, sstep(0, 10, t)), G0(s) + lerp(1.0, 1.35, sstep(0, 10, t)), z + lerp(9.6, 6.1, smoother(0, 10, t))], l: [s + lerp(1.4, 0.55, sstep(0, 10, t)), G0(s) + 1.72, z], fov: 31, ap: 0.013 }; },
    run: (t, F) => {
      const w = sstep(5.2, 6.4, t) * (1 - sstep(8.2, 9.2, t));
      F.pose({ look: -0.45 * w + 0.08 * wander(t * 0.5, 1), nod: -0.05 * w, tilt: 0.06 * w, ears: [0.25 * wander(t * 0.8, 3) - 0.5 * pulse(3, 3.15, 3.3, 3.8, t), 0.25 * wander(t * 0.7, 4) + 0.6 * w], blink: pulse(4.4, 4.48, 4.52, 4.66, t) });
      F.set({ rimC: [0.16, 0.24, 0.34], fog: [0.022, 0.12, 0.07] });
    } },

  /* 3. One step, very close. */
  { name: 'A step', dur: 5.2, pre: 0.6, clear: 1,
    s: t => -122.55 + 1.02 * t,
    cam: t => { const x = -119.30, z = trailZ(x); return { p: [x + lerp(1.25, 1.02, sstep(0, 5, t)), G0(x) + lerp(0.30, 0.24, sstep(0, 5, t)), z + lerp(1.28, 1.06, sstep(0, 5, t))], l: [x + 0.06, G0(x) + lerp(0.30, 0.11, sstep(0.4, 2.4, t)), z + 0.06], fov: 30, focus: lerp(1.75, 1.42, sstep(0, 2, t)), ap: 0.020, near: 0.25 }; },
    run: (t, F) => { F.pose({}); F.set({ stag: 5.2, exposure: 1.3, shake: 0.5, motes: 1.2, fog: [0.014, 0.12, 0.03] }); } },

  /* 4. He stops. Far off, under water, something pulses. */
  { name: 'Listening', dur: 10, pre: 3, clear: 1,
    s: t => -100.7 + 0.95 * smoother(-3, 1.6, t),
    cam: t => { const x = -99.75, z = trailZ(x), g = G0(x); return { p: [x + lerp(3.55, 3.05, smoother(0, 10, t)), g + lerp(1.95, 2.02, sstep(0, 10, t)), z + lerp(2.75, 2.0, smoother(0, 10, t))], l: [x + lerp(0.98, 1.02, sstep(0, 10, t)), g + lerp(2.12, 2.05, sstep(0, 10, t)), z + 0.02], fov: 25, focus: 'head', ap: 0.020 }; },
    run: (t, F) => {
      const turn = sstep(3.5, 4.7, t), beat = heart(t - 3.0) * sstep(3.0, 3.6, t);
      F.pose({ move: 1 - sstep(-0.6, 1.2, t), neck: 0.10 + 0.10 * turn, look: lerp(-0.62, 0.12, turn) + 0.04 * wander(t * 0.6, 6), tilt: 0.10 * pulse(1.6, 2.1, 3.2, 3.8, t), nod: -0.06 + 0.04 * Math.sin(t * 1.7),
        ears: [0.15 * wander(t, 1) + 0.9 * sstep(3.0, 3.15, t) - 0.8 * pulse(1.2, 1.3, 1.5, 2.0, t), 0.15 * wander(t, 2) + 0.9 * sstep(3.2, 3.35, t) - 1.1 * pulse(6.3, 6.4, 6.55, 7.1, t)], blink: pulse(1.9, 1.98, 2.02, 2.16, t) + pulse(5.3, 5.38, 5.44, 5.62, t) + pulse(8.4, 8.5, 8.56, 8.8, t) });
      F.breath(t, 2.9, 0.5);
      F.set({ stag: 5.0, moonC: F.cool(0.55 * beat + 0.12 * turn), keyC: [0.05 + 0.34 * beat, 0.09 + 0.80 * beat, 0.11 + 0.95 * beat].map(v => v * turn), keyD: [1, 0.05, -0.15], rimC: [0.20, 0.30, 0.42], rimD: [-0.7, 0.5, -0.55], shake: 0.6, exposure: 1.18, fog: [0.018, 0.12, 0.04], dapple: 0.6 });
    } },

  /* 5. So he runs. */
  { name: 'Running', dur: 5.4, pre: 1.6, clear: 1,
    s: t => -134 + 8.6 * t,
    cam: t => { const s = -134 + 8.6 * t, z = trailZ(s + 2); return { p: kf([[0, [s + 6.6, G0(s + 6) + 0.75, z + 3.9]], [2.7, [s + 3.6, G0(s + 3) + 0.85, z + 5.2]], [5.4, [s - 0.6, G0(s) + 1.15, z + 5.9]]], t), l: [s + lerp(0.7, 1.3, sstep(0, 5, t)), G0(s) + 1.72, trailZ(s)], fov: 38, roll: 0.035 * Math.sin(t * 0.9), ap: 0.009 }; },
    run: (t, F) => { F.pose({ gait: 'gallop', neck: 0.06 }); F.set({ shake: 3.2, moonC: F.cool(0.32), rimC: [0.16, 0.26, 0.34], rimD: [0.9, 0.35, -0.3], stag: 8, shed: 3.2, wind: 1.8 }); } },

  /* 6. The leap, slowed until it hangs. */
  { name: 'The leap', dur: 5.6, pre: 1.0, clear: 1,
    s: t => { const a = LOG_X - 3.55; return t < 0.55 ? a - (0.55 - t) * 7.6 : t < 4.25 ? a + 6.5 * (0.08 * Math.sin(TAU * ((t - 0.55) / 3.7)) + (t - 0.55) / 3.7) : a + 6.5 + (t - 4.25) * 5.4; },
    cam: t => { const x = LOG_X, z = trailZ(x), g = G0(x); return { p: kf([[0, [x + 4.9, g + 0.62, z + 5.2]], [2.6, [x + 4.2, g + 0.60, z + 5.0]], [5.6, [x + 3.9, g + 0.85, z + 5.4]]], t), l: kf([[0, [x - 2.0, g + 1.9, z]], [1.4, [x - 1.6, g + 2.45, z]], [3.0, [x + 0.5, g + 2.75, z]], [4.4, [x + 3.4, g + 1.9, z]], [5.6, [x + 7.0, g + 1.5, z]]], t), fov: 44, ap: 0.010 }; },
    run: (t, F) => { const L = (t - 0.55) / 3.7, fly = L >= 0 && L <= 1; F.pose({ gait: 'gallop', leap: fly ? L : -1, leapH: 1.35, look: -0.12 * pulse(0.3, 0.5, 0.6, 0.9, L) });
      F.set({ moonC: F.cool(0.42), rimC: [0.22, 0.34, 0.44], rimD: [0.8, 0.5, -0.4], stag: lerp(8, 13, pulse(0, 0.4, 0.6, 1, L)), glow: 1 + 0.5 * pulse(0, 0.4, 0.6, 1, L), shed: fly ? 5 : 2.5, shake: 0.7, wind: 0.7 }); } },

  /* 7. The lake, and what lies in it. */
  { name: 'The drowned moon', dur: 11, pre: 3, clear: 1,
    s: t => kf([[-3, -57.2], [0, -53.4], [3.4, -49.2], [6.0, -47.6], [11, -43.0]], t),
    cam: t => ({ p: kf([[0, [-59.5, 3.1, 7.6]], [3.6, [-59.0, 5.6, 9.2]], [7.4, [-57.4, 10.4, 12.0]], [11, [-55.0, 13.4, 13.6]]], t), l: kf([[0, [-50, 2.7, 3.4]], [3.4, [-42, 1.8, 0.8]], [7.4, [-27, -1.2, -4]], [11, [-20, -2.8, -6.5]]], t), fov: kf([[0, 34], [5, 40], [11, 43]], t), focus: lerp(9, 34, sstep(1.5, 6, t)), ap: 0.008 }),
    run: (t, F) => { F.pose({ move: 1 - 0.9 * pulse(3.9, 4.6, 5.6, 6.4, t), neck: 0.10 * pulse(4, 5, 6, 7, t) }); const b = heart(t - 2.4);
      F.set({ reflect: true, moonC: F.cool(0.55 + 0.30 * b), moonE: [0.42 + 0.22 * b, 0.72 + 0.32 * b, 0.80 + 0.34 * b], deep: 0.62, stag: 7, fog: [0.013, 0.10, 0.075], stars: 1.1, exposure: 1.25, rimC: [0.10, 0.2, 0.26], rimD: [1, 0.2, -0.2], motes: 0.7 }); } },

  /* 8. He walks out over it. */
  { name: 'On the water', dur: 8.4, pre: 4,
    s: t => -13.6 + 1.24 * t,
    cam: t => { const s = -13.6 + 1.24 * t; return { p: [s + lerp(5.4, 3.3, sstep(0, 8.4, t)), lerp(0.42, 0.62, sstep(0, 8, t)), 4 + lerp(6.6, 7.4, sstep(0, 8, t))], l: [s + lerp(1.0, 0.5, sstep(0, 8.4, t)), lerp(1.05, 1.28, sstep(0, 8, t)), 4], fov: 33, ap: 0.010 }; },
    run: (t, F) => { F.pose({ look: -0.12 + 0.10 * wander(t * 0.4, 9), neck: -0.10 - 0.18 * sstep(4.5, 7.5, t), nod: -0.05 }); const b = heart(t);
      F.set({ reflect: true, moonC: F.cool(0.62 + 0.30 * b), moonE: [0.50 + 0.2 * b, 0.84 + 0.3 * b, 0.92 + 0.3 * b], deep: 0.55, stag: 6, fog: [0.012, 0.10, 0.08], rimC: [0.18, 0.32, 0.38], rimD: [0.1, -0.2, -1], exposure: 1.2, motes: 0.35, stars: 1.1 }); } },

  /* 9. The bow. Antler meets water, and every light goes out. */
  { name: 'The bow', dur: 9.6, pre: 2.5,
    s: t => -0.7 + 0.7 * smoother(-2.5, 1.0, t),
    cam: t => ({ p: kf([[0, [1.9, 1.35, 12.6]], [5.2, [1.7, 0.72, 10.0]], [9.6, [1.6, 0.62, 9.3]]], t), l: kf([[0, [0.5, 1.85, 4]], [3.4, [0.75, 1.05, 4]], [9.6, [0.85, 0.72, 4]]], t), fov: 30, ap: 0.011 }),
    touch: 5.05,
    run: (t, F) => {
      const bow = smoother(1.2, 5.0, t), out = sstep(5.3, 8.0, t), gold = pulse(4.2, 5.05, 5.2, 7.2, t);
      F.pose({ move: 1 - sstep(-0.8, 0.9, t), bow: bow - 0.02 * Math.sin(t * 1.7) * bow, turn: 0.46, blink: sstep(3.4, 4.6, t), neck: 0.05 * (1 - bow), ears: [-0.35 * bow, -0.35 * bow] });
      F.set({ reflect: true, touch: 1, moonC: F.cool((0.55 + 0.2 * heart(t)) * (1 - 0.85 * out) + 0.5 * gold), moonE: [0.5, 0.84, 0.92].map(v => v * (1 - 0.72 * out)), deep: 0.55, stag: lerp(6, 0.35, out) + 5 * gold, glow: lerp(1, 0.10, out) + 0.8 * gold,
        fog: [0.012, 0.10, 0.07], rimC: [0.18, 0.32, 0.38].map(v => v * (1 - 0.8 * out)), rimD: [0, 0, -1], exposure: lerp(1.2, 0.95, out), motes: 0.25 * (1 - out), stars: 1.1, dapple: 0.45 * (1 - 0.7 * out), calm: 0.6, shake: 0.4, shed: 1 - out });
    } },

  /* 10. He lifts the moon out of the lake. */
  { name: 'The rising', dur: 22.6, pre: 0.5, rise: 0.9,
    s: () => 0,
    cam: t => ({ p: kf([[0, [2.4, 0.72, 13.6]], [4, [2.9, 0.75, 18.2]], [8.8, [2.1, 0.85, 25]], [12.8, [0.9, 0.62, 17.0]], [16.6, [0.6, 0.62, 16.6]], [22.6, [-1.4, 1.5, 33]]], t),
      l: kf([[0, [1.0, 1.05, 4]], [4, [0.8, 2.2, 0]], [8.8, [0.5, 5.4, -6]], [12.8, [0.35, 4.3, -6]], [16.4, [0.3, 5.0, -6]], [22.6, [0, 9.4, -8]]], t),
      fov: kf([[0, 30], [4, 35], [8.8, 42], [12.8, 41], [16.6, 42], [22.6, 46]], t), focus: kf([[0, 9.8], [4, 14.4], [8.8, 21], [12.8, 13.2], [16.6, 12.8], [22.6, 29]], t), ap: 0.0055 }),
    run: (t, F) => {
      const T = t - 0.9, y = moonRiseY(Math.max(T, 0)), up = sstep(-12.5, 3, y), lift = smoother(0.9, 7.6, t), out = sstep(-12, 0, y);
      const rear = smoother(11.4, 13.6, t) * (1 - smoother(16.4, 18.4, t)), free = t - 12.7, strain = 0.012 * Math.sin(t * 9) * pulse(1.5, 2.5, 6, 8, t);
      F.pose({ move: 0, turn: 0.46, bow: 1 - lift + strain, neck: 0.22 * sstep(6, 9, t), rear, paw: 0.55 * (t - 12), look: 0.10 * sstep(7, 9, t) * (1 - rear) - 0.25 * rear, blink: 1 - sstep(0.8, 1.8, t), ears: [0.3 * lift, 0.3 * lift] });
      const rel = clamp(free / 1.0), warm = sstep(-6, 8, y), amp = lerp(0.10, 1, up), flash = free > 0 ? Math.exp(-free * 1.3) : 0, drain = 1 - sstep(6, 11, t);
      const E = [lerp(0.50, 0.98, warm), lerp(0.84, 0.80, warm), lerp(0.92, 0.58, warm)];
      F.set({ reflect: true, moonY: y, moonE: E.map(v => v * (lerp(0.45, 1, sstep(0.4, 3, t)) + 0.30 * flash)), moonC: [lerp(0.25, 1.70, up) * amp, lerp(0.62, 1.38, up) * amp, lerp(0.70, 1.02, up) * amp].map(v => v * (0.9 + 0.8 * flash)),
        deep: lerp(0.5, 0.35, up), threads: [sstep(2.0, 3.6, t) * (rel >= 1 ? 0 : 1), smoother(1.9, 4.2, t), out, rel], stag: lerp(0.4, 3.2, sstep(0.5, 2, t) * drain) * (1 - sstep(8, 11, t)), glow: lerp(0.10, 1, sstep(0.5, 2, t)) * lerp(0.03, 1, drain),
        swell: 1.6 * pulse(0.6, 2.4, 2.7, 5, t), ring: Math.max(t - 2.6, 0), wet: 1, fog: [lerp(0.010, 0.0058, up), 0.09, lerp(0.05, 0.036, up)], fogC: [lerp(0.002, 0.0075, up), lerp(0.0056, 0.0135, up), lerp(0.0086, 0.0215, up)], rimC: [0, 0, 0], keyC: [0.004, 0.007, 0.011], keyD: [0, 0.3, 1], shaft: [1, lerp(1, 0.35, up)],
        ambT: [0.020, 0.034, 0.050].map(v => v * lerp(0.7, 0.9, up)), hor: [lerp(0.006, 0.020, up), lerp(0.013, 0.030, up), lerp(0.019, 0.046, up)], zen: [lerp(0.0022, 0.004, up), lerp(0.005, 0.010, up), lerp(0.011, 0.026, up)],
        exposure: lerp(1.05, 0.96, up) + 0.22 * flash, bloom: lerp(0.8, 0.60, up), motes: 0, stars: lerp(1.1, 0.7, up), dapple: 0.25, shake: 0.5 + 2.2 * flash, wake: [0, -14, Math.max(free, 0) * 9.5, sstep(0, 0.8, free)], calm: 0.7, shed: 0.4 });
      if (free > 0 && free - F.dt <= 0) F.burst();
    } },

  /* 11. The light goes home through the trees. */
  { name: 'The waking', dur: 9.6, pre: 0, clear: 2, stagless: true,
    s: () => -20,
    cam: t => { const x = kf([[0, -54.5], [4.8, -69], [9.6, -83]], t), z = trailZ(x) + 0.7; return { p: [x, G0(x) + kf([[0, 1.05], [4.8, 1.25], [9.6, 2.1]], t), z], l: [x + 14, G0(x) + kf([[0, 4.3], [4.8, 4.9], [9.6, 5.3]], t), lerp(trailZ(x + 14), -1.2, 0.35)], fov: 50, roll: 0.03 * Math.sin(t * 0.5), focus: 13, ap: 0.006 }; },
    run: (t, F) => { const y = lerp(18, 22, t / 9.6);
      F.set({ ...F.moonlit(1), moonY: y, wake: [0, -14, kf([[0, 56], [4.8, 73], [9.6, 112]], t), 1], stag: 0, glow: 0, motes: 0.2, lift: 0.35, floor: 1.0, exposure: 1.22, bloom: 0.75, fog: [0.0085, 0.07, 0.045], wind: 1.6, reflect: true, shaft: [1, 0.85] }); } },

  /* 12. He has nothing left to carry. So the forest gives him something. */
  { name: 'The gift', dur: 16.5, pre: 3, clear: 1,
    s: () => -49.6,
    cam: t => ({ p: kf([[0, [-54.3, 2.35, 8.3]], [8.5, [-53.7, 2.45, 7.75]], [16.5, [-55.0, 2.7, 9.3]]], t), l: kf([[0, [-48.7, 2.95, 3.3]], [8.5, [-48.55, 2.80, 3.2]], [16.5, [-48.1, 3.5, 2.6]]], t), fov: kf([[0, 33], [8.5, 28.5], [16.5, 35]], t), focus: 'head', ap: 0.010 }),
    run: (t, F) => {
      const turn = smoother(2.6, 4.6, t), nod = pulse(10.0, 11.2, 11.9, 13.4, t);
      F.pose({ move: 0, turn: -1.72, look: lerp(0.95, -0.77, turn) + 0.03 * wander(t * 0.5, 3), tilt: 0.09 * pulse(4.4, 5.6, 8.4, 9.6, t), neck: 0.16 - 0.30 * nod, nod: lerp(0.10, 0.12, turn) - 0.30 * nod,
        ears: [0.3 * turn + 0.2 * wander(t * 0.8, 1), 0.3 * turn + 0.2 * wander(t * 0.8, 2) - 0.9 * pulse(6.2, 6.3, 6.45, 6.9, t)], blink: pulse(3.3, 3.42, 3.5, 3.72, t) + pulse(6.9, 7.02, 7.12, 7.36, t) + sstep(10.3, 11.1, t) * (1 - sstep(12.2, 12.9, t)) });
      F.breath(t, 4.4, 4.9);
      F.set({ ...F.moonlit(1), moonY: 24.5, moonX: 34, moonZ: -36, moonR: 11, wake: [0, -14, 160, 1], open: smoother(5.0, 11.5, t), stag: 0.25 + 0.9 * sstep(5.5, 11, t), glow: 0.07, dapple: 0.5, motes: 0.3, lift: 0.22, floor: 0.6, reflect: true, exposure: 1.14, bloom: 0.75,
        rimC: [0.34, 0.38, 0.44], rimD: [0.75, 0.55, -0.55], keyC: [0.36, 0.41, 0.42], keyD: [-0.72, 0.10, 0.60], fade: 1 - smoother(13.4, 16.2, t), shake: 0.5, shed: 0.6, fog: [0.0060, 0.08, 0.032], shaft: [1, 0.8] }); } },
];
{ let t = 0; for (const s of SHOTS) { s.at = t; t += s.dur; } SHOTS.total = t; }

class Film {
  constructor(renderer) { this.r = renderer; this.quality = 1; this.time = 0; this.shot = null; this.onStep = this.onShot = this.onBeat = () => {}; this.v = new THREE.Vector3(); }

  /* Built in stages so the loader can breathe between them. */
  async build(progress) {
    const steps = [
      ['Mixing the dark', () => { initUniforms(); U.uNoise.value = makeNoiseTexture(); this.bark = makeBarkTexture(); this.scene = new THREE.Scene(); this.sprites = new THREE.Scene(); this.camera = new THREE.PerspectiveCamera(35, 2.39, 0.12, 600); this.camera.layers.enable(1); this.world = new THREE.Group(); this.scene.add(this.world); }],
      ['Shaping the ground', () => { this.ground = buildGround(); this.world.add(this.ground); }],
      ['Growing the trees', () => { this.forest = new Forest(this.world, this.bark); }],
      ['Planting the forest', () => { this.forest.plant(scatterTrees([]).filter(t => this.keepsClear(t))); const log = buildLog(this.forest.woodMat); this.world.add(log); }],
      ['Scattering ferns and flowers', () => { this.plants = undergrowth(this.world, (x, z, room) => !this.keepOut.some(k => k[2] !== 1.15 && (k[0] - x) ** 2 + (k[1] - z) ** 2 < room * room)); }],
      ['Drowning the moon', () => {
        this.moonU = { uMoonT: { value: makeMoonTexture() }, uMoonE: { value: v3(1, 1, 1) }, uMoonS: { value: 2.2 }, uWetness: { value: 0 } };
        this.skyU = { uZen: { value: v3() }, uHor: { value: v3() }, uStars: { value: 1 } };
        this.mirror = new Mirror(); this.mirror.size(4, 4);
        this.lakeU = { uRefl: { value: this.mirror.rt.texture }, uReflM: { value: this.mirror.m }, uTouch: { value: new THREE.Vector4(0, 0, -99, 0) }, uRing: { value: 0 }, uSwell: { value: 0 }, uCalm: { value: 1 }, uDeep: { value: 1 } };
        this.moon = buildMoon(this.moonU); this.lake = buildLake(this.moonU, this.lakeU); this.scene.add(buildSky(this.skyU), this.moon, this.lake);
      }],
      ['Waking the stag', () => { this.stag = new Stag(); this.scene.add(this.stag.root); this.stag.root.traverse(o => o.layers.enable(1)); this.stag.onStep = (x, z, y, leg) => this.step(x, z, leg); }],
      ['Lighting the air', () => {
        this.moteU = { uMotes: { value: 1 }, uLift: { value: 0 }, uFloor: { value: 0 } }; this.motes = buildMotes(2600, this.moteU);
        this.sparks = new Sparks(); this.cascade = buildCascade(11000, this.moonU);
        this.threadU = { uThread: { value: new THREE.Vector4() } }; this.threads = buildThreads(this.stag.tips, this.threadU);
        this.sprites.add(this.motes, this.sparks.mesh, this.cascade, this.threads); this.post = new Post(this.r);
      }],
    ];
    for (let i = 0; i < steps.length; i++) { progress(i / (steps.length + 1), steps[i][0]); await new Promise(r => setTimeout(r, 16)); steps[i][1](); }
    progress(steps.length / (steps.length + 1), 'Opening the shutter'); await new Promise(r => setTimeout(r, 16));
    // draw one frame of every shot now, so no shader compiles mid-film
    this.resize(480, 201); for (const s of SHOTS) { this.seek(s.at + s.dur * 0.5); this.render(); await new Promise(r => setTimeout(r, 0)); }
    this.seek(0);
  }
  /* A tree may not stand in the camera's path, nor (in `clear` shots) between lens and stag. */
  keepsClear(t) {
    if (!this.keepOut) {
      this.keepOut = [];
      for (const s of SHOTS) for (let q = 0; q <= s.dur; q += 0.2) {
        const c = s.cam(q); this.keepOut.push([c.p[0], c.p[2], c.p[1] > 6.5 ? 7.5 : s.clear === 2 ? 2.3 : 1.7]);
        if (s.clear === 1) { const x = s.s(q), z = trailZ(x), n = Math.ceil(Math.hypot(x - c.p[0], z - c.p[2])); for (let i = 0; i <= n; i++) this.keepOut.push([lerp(c.p[0], x, i / n), lerp(c.p[2], z, i / n), 1.15]); }
      }
    }
    const r = (t.near ? [0.9, 1.3, 0.7, 1.7][t.v] : 1.0) * t.s;
    return !this.keepOut.some(k => (k[0] - t.x) ** 2 + (k[1] - t.z) ** 2 < (k[2] + r) ** 2);
  }

  /* ── what a shot can ask for ── */
  set(o) { Object.assign(this.look, o); }
  cool(k) { return [0.20 * k, 0.60 * k, 0.72 * k]; }
  moonlit(k) { return { moonC: [1.42 * k, 1.48 * k, 1.46 * k], moonE: [0.80 * k, 0.74 * k, 0.61 * k], ambT: [0.022, 0.046, 0.066], ambB: [0.010, 0.018, 0.022], fogC: [0.0040, 0.0115, 0.0175], zen: [0.005, 0.012, 0.031], hor: [0.020, 0.038, 0.060], stars: 0.55, rimC: [0.2, 0.22, 0.26] }; }
  pose(p) { if (this.posing) this.stag.pose({ path: trailAt, ground: footHeight, s: this.shot.s(this.t), ...p }, this.dt); }
  step(x, z, leg) {
    const s = U.uSteps.value[this.stepI = ((this.stepI ?? -1) + 1) % STEPS_N], y = footHeight(x, z);
    s.set(x, z, U.uTime.value, clamp(this.look.stag / 5, 0.12, 1));
    for (let i = 0; i < 7; i++) { const a = Math.random() * TAU; this.sparks.emit(this.v.set(x, y + 0.03, z), v3(Math.cos(a) * 0.35, 0.35 + Math.random() * 0.5, Math.sin(a) * 0.35), { life: 0.9 + Math.random() * 1.3, size: 0.007, kind: 2, gain: 5 * s.w }); }
    if (!this.silent) this.onStep(leg, this.shot, y);
  }
  breath(t, period, from) {
    const u = (t - from) / period; if (u < 0 || fract(u) > 0.34 || Math.random() > this.dt * 60 * 0.6) return;
    const d = this.stag.noseDir, k = 0.28 + Math.random() * 0.22;
    this.sparks.emit(this.stag.nose, v3(d.x * k + (Math.random() - 0.5) * 0.06, d.y * k * 0.6, d.z * k + (Math.random() - 0.5) * 0.06), { life: 1.8 + Math.random(), size: 0.075, kind: 1, gain: 0.11 });
  }
  burst() { for (const p of this.stag.tips) for (let i = 0; i < 26; i++) this.sparks.emit(p, v3((Math.random() - 0.5) * 2.6, 0.4 + Math.random() * 2.6, (Math.random() - 0.5) * 2.6), { life: 2 + Math.random() * 4, size: 0.022, kind: 3, gain: 9 }); }

  /* ── time ── */
  seek(T) {
    T = clamp(T, 0, SHOTS.total - 0.001);
    const s = SHOTS.find(q => T < q.at + q.dur), t = T - s.at;
    this.shot = s; this.sparks.clear(); this.stag.reset(); U.uSteps.value.forEach(v => { v.z = -999; v.w = 0; });
    RISE.t0.value = s.rise !== undefined ? s.at + s.rise : 1e4;
    this.silent = true; const from = Math.max(-(s.pre || 0), t - 14), h = 1 / 40;
    for (let q = from; q < t; q += h) this.frame(s, q, h);
    this.silent = false; this.time = T; this.frame(s, t, 1 / 60);
  }
  advance(dt) {
    const T = this.time + dt; if (T >= SHOTS.total) return false;
    if (T >= this.shot.at + this.shot.dur) { this.seek(T); this.onShot(this.shot); return true; }
    this.time = T; this.frame(this.shot, T - this.shot.at, dt); return true;
  }
  frame(s, t, dt) {
    this.t = t; this.dt = dt; this.posing = !s.stagless; U.uTime.value = s.at + t; const L = this.look = { ...NIGHT };
    s.run(t, this);
    this.stag.root.visible = !s.stagless;
    U.uStagP.value.copy(this.stag.lightPos); const f = 1 + 0.05 * Math.sin(t * 5.1) + 0.04 * Math.sin(t * 8.3 + 1); U.uStagC.value.set(1.0, 0.80, 0.56).multiplyScalar(L.stag * f * 0.62);
    if (s.touch !== undefined) this.lakeU.uTouch.value.set(this.touchX ?? 1.9, this.touchZ ?? 4, s.at + s.touch, L.touch); else this.lakeU.uTouch.value.w = 0;
    if (s.touch !== undefined && t < s.touch) { const low = this.stag.tips.reduce((a, b) => (b.y < a.y ? b : a)); this.touchX = low.x; this.touchZ = low.z; }
    // motes shed from the antlers
    if (!s.stagless && L.stag > 0.3) { this.debt = (this.debt || 0) + dt * 34 * L.shed; while (this.debt > 1) { this.debt--; const p = this.stag.tips[(Math.random() * this.stag.tips.length) | 0]; this.sparks.emit(this.v.copy(p).lerp(this.stag.lightPos, Math.random() * 0.7), v3((Math.random() - 0.5) * 0.22, 0.05 + Math.random() * 0.16, (Math.random() - 0.5) * 0.22), { life: 2.2 + Math.random() * 3.4, size: 0.0085 + Math.random() * 0.007, gain: 5.5 * L.glow }); } }
  }

  /* ── picture ── */
  resize(w, h) { this.W = w; this.H = h; this.applySize(); }
  applySize() {
    const w = Math.max(64, Math.round(this.W * this.quality)), h = Math.max(36, Math.round(this.H * this.quality));
    this.r.setPixelRatio(1); this.r.setSize(w, h, false); this.post.size(w, h, this.quality < 0.72 ? 2 : 4); this.mirror.size(Math.ceil(w * 0.5), Math.ceil(h * 0.5)); this.lakeU.uRefl.value = this.mirror.rt.texture;
  }
  aim() {
    const s = this.shot, t = this.t, c = s.cam(t), L = this.look, cam = this.camera, k = L.shake * 0.011, d = Math.hypot(c.l[0] - c.p[0], c.l[1] - c.p[1], c.l[2] - c.p[2]);
    const p = [c.p[0] + wander(t * 0.5, 11) * k, c.p[1] + wander(t * 0.6, 12) * k, c.p[2] + wander(t * 0.5, 13) * k], q = k * d * 0.16;
    p[1] = Math.max(p[1], footHeight(p[0], p[2]) + 0.14);
    cam.position.set(...p); cam.up.set(0, 1, 0); cam.lookAt(c.l[0] + wander(t * 0.7, 14) * q * 2, c.l[1] + wander(t * 0.8, 15) * q * 2, c.l[2]);
    cam.rotateZ((c.roll || 0) + wander(t * 0.4, 16) * 0.0035 * L.shake);
    // narrow screens: open the lens until the wide composition still fits
    const a = this.W / this.H, fit = clamp(2.1 / a, 1, 1.75); cam.aspect = a; cam.fov = (2 * Math.atan(Math.tan((c.fov * Math.PI) / 360) * fit) * 180) / Math.PI;
    cam.updateProjectionMatrix(); cam.updateMatrixWorld(true);
    U.uFocus.value.set(c.focus === 'head' ? this.stag.headPos.distanceTo(cam.position) - 0.05 : c.focus ?? this.stag.lightPos.distanceTo(cam.position), c.ap ?? 0.01, c.near ?? 0.9, 0);
  }
  render() {
    const L = this.look, a = (u, v) => u.value.fromArray(v);
    this.aim();
    a(U.uAmbT, L.ambT); a(U.uAmbB, L.ambB); a(U.uFogC, L.fogC); U.uFog.value.set(L.fog[0], L.fog[1], L.fog[2], 0); a(U.uMoonC, L.moonC); U.uMoonP.value.set(L.moonX, L.moonY, L.moonZ); U.uMoonR.value = L.moonR;
    U.uWake.value.set(...L.wake); U.uWind.value = L.wind; a(this.moonU.uMoonE, L.moonE); this.moonU.uWetness.value = L.wet; a(this.skyU.uZen, L.zen); a(this.skyU.uHor, L.hor); this.skyU.uStars.value = L.stars;
    this.lakeU.uRing.value = L.ring; this.lakeU.uSwell.value = L.swell; this.lakeU.uCalm.value = L.calm; this.lakeU.uDeep.value = L.deep;
    this.moteU.uMotes.value = L.motes; this.moteU.uLift.value = L.lift; this.moteU.uFloor.value = L.floor;
    this.threadU.uThread.value.set(...L.threads); this.threads.visible = L.threads[0] > 0.001; this.cascade.visible = RISE.t0.value < 1e3;
    const st = this.stag; st.antlerU.uGlow.value = L.glow; st.antlerU.uGrow.value = L.grow; st.furU.uDapple.value = L.dapple; st.blossomU.uOpen.value = L.open; st.blossom.visible = L.open > 0; a(st.furU.uRimC, L.rimC); a(st.furU.uKeyC, L.keyC); st.furU.uRimD.value.fromArray(L.rimD).normalize(); st.furU.uKeyD.value.fromArray(L.keyD).normalize();
    st.setDetail((2 / Math.tan((this.camera.fov * Math.PI) / 360) / st.headPos.distanceTo(this.camera.position)) * this.post.h * 0.5);
    this.post.shaftU.uShaft.value.set(L.shaft[0], L.shaft[1], 0, 0);
    const eye = this.camera.position; for (const p of this.plants) p.m.visible = p.c.distanceTo(eye) < p.r;
    updatePolar(this.forest.trunks);
    this.scene.updateMatrixWorld(); // (sprites need none)
    if (L.reflect) { this.lake.visible = false; this.mirror.render(this.r, this.scene, this.sprites, this.camera); this.lake.visible = true; }
    this.post.render(this.scene, this.sprites, this.camera, L);
  }
}
