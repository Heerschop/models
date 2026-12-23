// ───────────────────────────── audio: a small procedural score, locked to the film clock ─────────────────────────────
function createAudio() {
  const AC = window.AudioContext || window.webkitAudioContext;
  if (!AC) return null;
  const ctx = new AC();
  const master = ctx.createGain(); master.gain.value = .85;
  const comp = ctx.createDynamicsCompressor(); comp.threshold.value = -16; comp.ratio.value = 3.5;
  master.connect(comp); comp.connect(ctx.destination);
  const mkImpulse = (dur, decay) => {
    const n = ctx.sampleRate * dur | 0, b = ctx.createBuffer(2, n, ctx.sampleRate);
    for (let c = 0; c < 2; c++) { const d = b.getChannelData(c); for (let i = 0; i < n; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / n, decay); }
    return b;
  };
  const rev = ctx.createConvolver(); rev.buffer = mkImpulse(5.5, 2.6);
  const revOut = ctx.createGain(); revOut.gain.value = .7; rev.connect(revOut); revOut.connect(master);
  const noise = (() => { const n = ctx.sampleRate * 4, b = ctx.createBuffer(1, n, ctx.sampleRate), d = b.getChannelData(0); let l = 0;
    for (let i = 0; i < n; i++) { l = (l + .02 * (Math.random() * 2 - 1)) / 1.02; d[i] = l * 3.5; } return b; })();

  let bus = null, t0 = 0, muted = false;
  const hz = m => 440 * Math.pow(2, (m - 69) / 12);

  function start(offset) {
    if (bus) { const b = bus; b.gain.setTargetAtTime(0, ctx.currentTime, .05); setTimeout(() => b.disconnect(), 500); }
    bus = ctx.createGain(); bus.connect(master);
    const send = ctx.createGain(); send.gain.value = 1; bus.connect(send); send.connect(rev);
    const now = ctx.currentTime + .05;
    t0 = now - offset;
    const at = T => t0 + T;
    const live = (T0, T1) => at(T1) > now;

    // envelope helper: [film time, value] pairs, linear ramps, clipped to "now"
    function env(param, pts) {
      let started = false;
      for (let i = 0; i < pts.length; i++) {
        const [T, v] = pts[i], t = at(T);
        if (t <= now) { param.setValueAtTime(v, now); started = true; continue; }
        if (!started) { param.setValueAtTime(i ? pts[i - 1][1] : 0, now); started = true; }
        param.linearRampToValueAtTime(v, t);
      }
    }
    function voice(freq, pts, { type = 'sawtooth', cutoff = 800, det = 7, dest = bus, q = .6 } = {}) {
      const T0 = pts[0][0], T1 = pts[pts.length - 1][0];
      if (!live(T0, T1)) return;
      const g = ctx.createGain(); g.gain.value = 0;
      const f = ctx.createBiquadFilter(); f.type = 'lowpass'; f.frequency.value = cutoff; f.Q.value = q;
      f.connect(g); g.connect(dest);
      for (const d of [-det, det]) {
        const o = ctx.createOscillator(); o.type = type; o.frequency.value = freq; o.detune.value = d;
        o.connect(f); o.start(Math.max(now, at(T0))); o.stop(at(T1) + .2);
      }
      env(g.gain, pts);
      return f;
    }
    function bell(T, freq, peak = .05, dur = 5) {
      if (at(T) < now) return;
      [[1, 1], [2.76, .45], [5.4, .22], [8.93, .1]].forEach(([r, a]) => {
        const o = ctx.createOscillator(); o.type = 'sine'; o.frequency.value = freq * r;
        const g = ctx.createGain(); g.gain.setValueAtTime(0, at(T));
        g.gain.linearRampToValueAtTime(peak * a, at(T) + .006);
        g.gain.exponentialRampToValueAtTime(.0001, at(T) + dur / r * 1.5);
        o.connect(g); g.connect(bus); o.start(at(T)); o.stop(at(T) + dur * 1.6);
      });
    }
    function noiseSrc(pts, filt, f0, f1, q = 1) {
      const T0 = pts[0][0], T1 = pts[pts.length - 1][0];
      if (!live(T0, T1)) return;
      const s = ctx.createBufferSource(); s.buffer = noise; s.loop = true;
      const f = ctx.createBiquadFilter(); f.type = filt; f.Q.value = q;
      const g = ctx.createGain(); g.gain.value = 0;
      s.connect(f); f.connect(g); g.connect(bus);
      env(g.gain, pts);
      if (f1 !== undefined) env(f.frequency, [[T0, f0], [T1, f1]]); else f.frequency.value = f0;
      s.start(Math.max(now, at(T0))); s.stop(at(T1) + .2);
      return f;
    }

    // wind, breathing through the trees
    const wind = noiseSrc([[0, 0], [4, .1], [30, .09], [38, .05], [T_C - .4, .06], [T_C - .25, 0], [T_C + 6, 0], [T_C + 12, .05], [END_T, 0]], 'bandpass', 520, undefined, .7);
    if (wind) { const l = ctx.createOscillator(), lg = ctx.createGain(); l.frequency.value = .07; lg.gain.value = 260; l.connect(lg); lg.connect(wind.frequency); l.start(now); l.stop(at(END_T)); }

    // the night: D minor drone, thinning as the light fails
    const duck = T_C - .32;
    voice(hz(38), [[0, 0], [6, .05], [duck, .05], [duck + .08, 0]], { cutoff: 380 });
    voice(hz(45), [[0, 0], [7, .035], [duck, .035], [duck + .08, 0]], { cutoff: 520 });
    voice(hz(52), [[1, 0], [8, .02], [31, .02], [36, .006], [duck, .015], [duck + .08, 0]], { type: 'triangle', cutoff: 900 });
    voice(hz(53), [[2, 0], [9, .018], [31, .018], [36, 0]], { type: 'triangle', cutoff: 1100 });
    voice(hz(58), [[31, 0], [36, .02], [duck, .03], [duck + .08, 0]], { type: 'triangle', cutoff: 1000 });   // B♭: unease
    voice(hz(26), [[38, 0], [41, .08], [duck, .1], [duck + .06, 0]], { type: 'sine', cutoff: 200, det: 2 });  // sub swell
    // a few cold notes as it walks
    [[10.5, 74], [14, 77], [18.5, 72], [23, 76], [27, 69]].forEach(([T, m]) => bell(T, hz(m), .018, 6));

    // the charge: a riser and a slowing heartbeat
    const riser = noiseSrc([[39.6, 0], [42.4, .1], [duck, .2], [duck + .05, 0]], 'bandpass', 180, 5200, 2.2);
    [40.1, 40.95, 41.7, 42.3, 43.05, 44.05].forEach((T, i) => {
      if (at(T) < now) return;
      const o = ctx.createOscillator(); o.type = 'sine';
      o.frequency.setValueAtTime(62, at(T)); o.frequency.exponentialRampToValueAtTime(38, at(T) + .25);
      const g = ctx.createGain(); g.gain.setValueAtTime(0, at(T)); g.gain.linearRampToValueAtTime(.32 + i * .05, at(T) + .015);
      g.gain.exponentialRampToValueAtTime(.001, at(T) + .55 + i * .08);
      o.connect(g); g.connect(bus); o.start(at(T)); o.stop(at(T) + 1.2);
    });

    // impact
    if (at(T_C + 3) > now) {
      const tc = Math.max(now, at(T_C));
      const o = ctx.createOscillator(); o.type = 'sine';
      o.frequency.setValueAtTime(95, tc); o.frequency.exponentialRampToValueAtTime(26, tc + 2.6);
      const g = ctx.createGain(); g.gain.setValueAtTime(0, tc); g.gain.linearRampToValueAtTime(.9, tc + .01); g.gain.exponentialRampToValueAtTime(.001, tc + 5);
      o.connect(g); g.connect(bus); o.start(tc); o.stop(tc + 5.2);
      noiseSrc([[T_C, 0], [T_C + .02, .45], [T_C + 2.5, 0]], 'lowpass', 2400, 160, .4);
      bell(T_C, hz(74), .09, 9); bell(T_C + .02, hz(81), .06, 9); bell(T_C + .05, hz(86), .04, 9);
    }
    // the forest wakes: D major, swelling
    const maj = [38, 50, 54, 57, 62, 66, 69];
    maj.forEach((m, i) => voice(hz(m), [[T_C + .3 + i * .25, 0], [T_C + 5 + i * .3, i < 2 ? .05 : .028], [63, i < 2 ? .05 : .03], [END_T, 0]],
      { type: i < 2 ? 'sawtooth' : 'triangle', cutoff: 700 + i * 300, det: 9 }));
    voice(hz(81), [[52, 0], [57, .012], [64, .014], [END_T, 0]], { type: 'triangle', cutoff: 3000, det: 12 });
    // bells as the tree blossoms, then a slow scatter of stars
    const tTree = Tof(W_C + T_TREE), pent = [74, 76, 78, 81, 83, 86, 88, 90, 93];
    for (let i = 0; i < 16; i++) bell(tTree + i * .26, hz(pent[i % pent.length] + (i > 8 ? 12 : 0) * 0), .03, 6);
    const rng = mulberry32(9);
    for (let T = tTree + 5; T < 66; T += .6 + rng() * 1.4) bell(T, hz(pent[(rng() * pent.length) | 0]), .012 + rng() * .014, 6);
  }

  return {
    ctx,
    start,
    now: () => ctx.currentTime - t0,
    setMuted(m) { muted = m; master.gain.setTargetAtTime(m ? 0 : .85, ctx.currentTime, .1); },
    get muted() { return muted; },
  };
}
