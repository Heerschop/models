// score.js: a generated score. Pads follow the story's harmony, hoofbeats fall exactly where the hooves do,
// and every note is synthesised on the spot. Silent until the viewer turns it on.
(function (M) {
  'use strict';
  const { clamp, smooth } = M, hz = (m) => 440 * Math.pow(2, (m - 69) / 12);
  // [film time, notes (MIDI), brightness 0-1, loudness 0-1]
  const HARMONY = [
    [0, [38, 45, 50], 0.12, 0.32], [7.4, [38, 45, 50, 53], 0.18, 0.45], [11.5, [38, 50, 53, 57, 64], 0.28, 0.6], [16, [34, 50, 53, 58, 62], 0.3, 0.6], [21, [41, 48, 53, 57, 60], 0.3, 0.55],
    [27, [36, 48, 55, 58, 64], 0.36, 0.62], [31.5, [38, 50, 57, 60, 65], 0.36, 0.62], [35.5, [38, 45, 57], 0.16, 0.36], [41.7, [38, 45, 51, 62], 0.14, 0.42], [45.1, [38, 50, 53, 57, 62], 0.55, 0.72], [48.2, [34, 46, 53, 58, 62], 0.6, 0.76],
    [51.2, [43, 55, 62, 67, 69], 0.42, 0.6], [54.9, [45, 52, 57, 64], 0.3, 0.5], [56.7, [38, 45, 62], 0.12, 0.32], [65.7, [34, 53, 57, 62], 0.2, 0.42], [70.8, [38, 50, 57, 64], 0.24, 0.46],
    [74.7, [34, 53, 58, 62], 0.3, 0.5], [77.6, [36, 52, 55, 60, 64], 0.42, 0.62], [80.6, [38, 53, 57, 62, 65], 0.52, 0.74], [83.6, [34, 53, 58, 62, 67], 0.62, 0.84], [86.4, [36, 55, 60, 64, 67], 0.74, 0.95], [89.2, [45, 69], 0.1, 0.12],
    [90.15, [38, 50, 57, 62, 66, 69], 1, 1], [94.2, [43, 55, 59, 62, 69], 0.7, 0.86], [98.2, [38, 54, 57, 62, 66], 0.55, 0.74], [101.6, [40, 55, 59, 64, 67], 0.5, 0.7], [105, [35, 54, 57, 62], 0.3, 0.5], [108.2, [43, 50, 59, 66], 0.28, 0.48],
    [111, [45, 52, 57, 62], 0.28, 0.46], [116, [38, 50, 57, 62, 66], 0.4, 0.62], [121.5, [43, 55, 59, 62], 0.34, 0.54], [125.5, [38, 50, 54, 57], 0.22, 0.42],
  ];
  const now = (T) => { let i = HARMONY.length - 1; while (i > 0 && T < HARMONY[i][0]) i--; return i; };
  let ac, master, wet, dry, pads, wind, windF, windG, on = false, lastT = 0, chord = -1, events = null, noise;

  function setup() {
    ac = new (window.AudioContext || window.webkitAudioContext)(); const len = ac.sampleRate * 4.2, ir = ac.createBuffer(2, len, ac.sampleRate);
    for (let c = 0; c < 2; c++) { const d = ir.getChannelData(c); let lp = 0; for (let i = 0; i < len; i++) { const t = i / len, k = 0.55 - 0.45 * t; lp += ((Math.random() * 2 - 1) - lp) * k; d[i] = lp * Math.pow(1 - t, 2.6) * smooth(0, 0.004, t); } }
    const comp = ac.createDynamicsCompressor(); comp.threshold.value = -16; comp.ratio.value = 3.5; comp.attack.value = 0.01; comp.release.value = 0.3;
    master = ac.createGain(); master.gain.value = 0; dry = ac.createGain(); dry.gain.value = 0.75; wet = ac.createConvolver(); wet.buffer = ir; const wg = ac.createGain(); wg.gain.value = 0.62; dry.connect(master); wet.connect(wg).connect(master); master.connect(comp).connect(ac.destination);
    noise = ac.createBuffer(1, ac.sampleRate * 3, ac.sampleRate); const nd = noise.getChannelData(0); for (let i = 0; i < nd.length; i++) nd[i] = Math.random() * 2 - 1;
    pads = Array.from({ length: 6 }, (_, i) => { // each voice: three drifting oscillators through a filter
      const g = ac.createGain(), f = ac.createBiquadFilter(), p = ac.createStereoPanner(); f.type = 'lowpass'; f.frequency.value = 300; f.Q.value = 0.4; g.gain.value = 0; p.pan.value = (i % 2 ? 1 : -1) * 0.13 * i;
      const os = [['sawtooth', -6, 0.2], ['sawtooth', 7, 0.2], ['triangle', 0, 0.55]].map(([type, cents, a]) => { const o = ac.createOscillator(), q = ac.createGain(); o.type = type; o.detune.value = cents; q.gain.value = a; o.connect(q).connect(f); o.start(); const l = ac.createOscillator(), lg = ac.createGain(); l.frequency.value = 0.11 + i * 0.037; lg.gain.value = 3.5; l.connect(lg).connect(o.detune); l.start(); return o; });
      f.connect(g).connect(p); p.connect(dry); p.connect(wet); return { g, f, os };
    });
    wind = ac.createBufferSource(); wind.buffer = noise; wind.loop = true; windF = ac.createBiquadFilter(); windF.type = 'bandpass'; windF.Q.value = 0.9; windG = ac.createGain(); windG.gain.value = 0; wind.connect(windF).connect(windG); windG.connect(dry); windG.connect(wet); wind.start();
  }
  const env = (g, t, a, peak, d) => { g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(peak, t + a); g.gain.exponentialRampToValueAtTime(0.0001, t + a + d); };
  function bell(m, vol, dur = 2.6, pan = 0) { // two-operator chime
    const t = ac.currentTime, f = hz(m), c = ac.createOscillator(), mo = ac.createOscillator(), mg = ac.createGain(), g = ac.createGain(), p = ac.createStereoPanner(); c.frequency.value = f; mo.frequency.value = f * 3.01; mg.gain.setValueAtTime(f * 1.1, t); mg.gain.exponentialRampToValueAtTime(1, t + dur * 0.35); mo.connect(mg).connect(c.frequency); env(g, t, 0.004, vol, dur); p.pan.value = pan; c.connect(g).connect(p); p.connect(wet); p.connect(dry); c.start(t); mo.start(t); c.stop(t + dur + 0.1); mo.stop(t + dur + 0.1);
  }
  function thud(vol, pitch) { const t = ac.currentTime, o = ac.createOscillator(), g = ac.createGain(); o.frequency.setValueAtTime(pitch * 1.9, t); o.frequency.exponentialRampToValueAtTime(pitch, t + 0.07); env(g, t, 0.003, vol, 0.2); o.connect(g).connect(dry); o.start(t); o.stop(t + 0.3); puff(vol * 0.35, 900, 0.09); }
  function puff(vol, f, d) { const t = ac.currentTime, s = ac.createBufferSource(), b = ac.createBiquadFilter(), g = ac.createGain(); s.buffer = noise; b.type = 'lowpass'; b.frequency.value = f; env(g, t, 0.004, Math.max(0.0002, vol), d); s.connect(b).connect(g); g.connect(dry); g.connect(wet); s.start(t, Math.random() * 2); s.stop(t + d + 0.1); }
  function drop(vol, m) { const t = ac.currentTime, o = ac.createOscillator(), g = ac.createGain(); o.frequency.setValueAtTime(hz(m) * 0.7, t); o.frequency.exponentialRampToValueAtTime(hz(m), t + 0.05); env(g, t, 0.003, vol, 0.5); o.connect(g).connect(wet); o.start(t); o.stop(t + 0.7); }
  function sweep(d, f0, f1, vol) { const t = ac.currentTime, s = ac.createBufferSource(), b = ac.createBiquadFilter(), g = ac.createGain(); s.buffer = noise; s.loop = true; b.type = 'bandpass'; b.Q.value = 0.8; b.frequency.setValueAtTime(f0, t); b.frequency.exponentialRampToValueAtTime(f1, t + d); g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(vol, t + d * (f1 > f0 ? 0.96 : 0.06)); g.gain.exponentialRampToValueAtTime(0.0001, t + d); s.connect(b).connect(g); g.connect(dry); g.connect(wet); s.start(t); s.stop(t + d + 0.05); }
  function boom() { const t = ac.currentTime, o = ac.createOscillator(), g = ac.createGain(); o.frequency.setValueAtTime(92, t); o.frequency.exponentialRampToValueAtTime(29, t + 1.6); env(g, t, 0.012, 0.95, 4.2); o.connect(g).connect(dry); o.start(t); o.stop(t + 4.6); sweep(3.8, 5200, 160, 0.3); }

  function plan(W) { // turn the picture into cues
    const E = [], cue = (T, f) => E.push({ T, f }), scale = (k, i, base) => { const n = HARMONY[k][1].filter((m) => m > 48); return base + (n[i % n.length] % 12) + 12 * (Math.floor(i / n.length) % 2); };
    let c = 0;
    for (const s of W.shots) { if (s.hideStag) continue; let prev = s.map(0) - s.take.offset; for (let x = 1 / 60; x < s.dur; x += 1 / 60) { const t = s.map(x) - s.take.offset; for (const b of s.take.beats) if (b.t > prev && b.t <= t) { const T = s.t0 + x, i = c++, run = s.take === W.takes.B, home = s.take === W.takes.D; cue(T, () => { const pan = ((i * 0.618) % 1) * 1.2 - 0.6; if (s.lake) { drop(home ? 0.05 : 0.1, 74 + (i % 3) * 5); bell(scale(now(T), i * 2, 72), home ? 0.022 : 0.045, 3.4, pan); } else { thud(run ? 0.5 : 0.26, run ? 58 : 66); bell(scale(now(T), i * 3 + 1, run ? 60 : 72), run ? 0.03 : 0.04, run ? 1.2 : 2.6, pan); } }); } prev = t; } }
    const sh = (n) => W.shots.find((s) => s.name === n), off = sh('The offering'), film = (t) => off.t0 + t - off.map(0), g = film(W.GROW), hit = g + 12.75;
    const run = sh('Run').t0, leap = sh('The leap').t0; for (let t = run, i = 0; t < leap + 0.5; t += 0.163, i++) { const k = i; cue(t, () => bell(scale(now(t), [0, 2, 1, 3, 2, 4][k % 6], 60), 0.036, 0.5, k % 2 ? 0.4 : -0.4)); } // the run's ostinato
    cue(leap + 0.5, () => { sweep(4.2, 2600, 300, 0.09); bell(81, 0.08, 5); }); cue(leap + 5.3, () => thud(0.5, 48));
    cue(sh('The bow').t0 + 18.35 - 13.3, () => { drop(0.22, 62); bell(74, 0.12, 5); bell(81, 0.05, 5); });
    for (let i = 0; i < 62; i++) { const q = i / 61, T = g + 11.6 * (1 - Math.pow(1 - q, 1.45)); cue(T, () => { const n = HARMONY[now(T)][1], m = n[(i * 2) % n.length]; bell((m % 12) + 48 + Math.floor(q * 4) * 12, 0.035 + 0.06 * q, 1.6 + q, (i % 2 ? 1 : -1) * q * 0.8); }); } // branches climbing
    cue(hit - 4.2, () => sweep(3.7, 180, 4200, 0.16)); cue(hit, () => { boom(); [62, 66, 69, 74, 78, 81, 86].forEach((m, i) => setTimeout(() => on && bell(m, 0.11 - i * 0.008, 6, (i % 2 ? 1 : -1) * 0.12 * i), i * 38)); });
    const r = M.rng(5); for (let T = hit + 2.5; T < W.total - 5; T += 0.24 + r() * 0.75) { const m = [74, 78, 81, 86, 88, 90][Math.floor(r() * 6)], p = r() * 1.6 - 0.8, v = 0.008 + r() * 0.016; cue(T, () => bell(m, v, 3, p)); } // petals
    const back = sh('One comes back'), land = back.t0 + 57.3 - back.map(0); cue(land, () => { bell(78, 0.13, 6); bell(85, 0.05, 6); bell(66, 0.05, 6); });
    return E.sort((a, b) => a.T - b.T);
  }

  M.score = {
    async toggle() { if (!ac) setup(); on = !on; if (on) await ac.resume(); chord = -1; master.gain.cancelScheduledValues(ac.currentTime); master.gain.setTargetAtTime(on ? 0.9 : 0, ac.currentTime, on ? 0.5 : 0.12); return on; },
    seek() { chord = -1; },
    tick(T, playing, W) {
      if (!ac || !W) return; events ||= plan(W); const t = ac.currentTime, live = on && playing; master.gain.setTargetAtTime(live ? 0.9 : 0, t, live ? 0.4 : 0.15); if (!live) { lastT = T; return; }
      const k = now(T); if (k !== chord) { chord = k; const [, notes, br, loud] = HARMONY[k], hard = Math.abs(HARMONY[k][0] - 90.15) < 0.01, cut = Math.abs(HARMONY[k][0] - 89.2) < 0.01, tc = hard ? 0.05 : cut ? 0.12 : 0.9;
        pads.forEach((v, i) => { const m = notes[i]; if (m !== undefined) for (const o of v.os) o.frequency.setTargetAtTime(hz(m), t, hard ? 0.01 : 0.12); v.g.gain.setTargetAtTime(m === undefined ? 0 : (0.105 * loud) / (1 + i * 0.13), t, tc); v.f.frequency.setTargetAtTime(220 + 2600 * br * br + (m ? hz(m) : 0) * 0.9, t, tc * 1.3); }); }
      const lake = T > 56.7 && T < 98.2 ? 1 : 0, gust = 0.5 + 0.5 * M.noise(T * 0.16, 4.4, 1); windF.frequency.setTargetAtTime(260 + 420 * gust + (T > 45 && T < 51 ? 700 : 0), t, 0.4); windG.gain.setTargetAtTime((0.03 + 0.055 * gust) * (lake ? 0.45 : 1) * (T > 45 && T < 51 ? 2 : 1) * clamp((W.total - T) / 5), t, 0.5);
      if (T > lastT && T - lastT < 0.35) for (const e of events) if (e.T > lastT && e.T <= T) e.f(); lastT = T;
    },
  };
})(window.MS);
