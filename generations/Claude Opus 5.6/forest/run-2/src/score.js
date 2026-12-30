/* ───────────────────────────────────────────────────────────────────────────
   score.js: the music, synthesised live and driven by film time.

   Nothing is pre-rendered. A pad follows the chord sheet, every hoof that lands
   in the picture rings a bell from the current chord, and the drowned moon's
   heartbeat is the same function that pulses its light.
   ─────────────────────────────────────────────────────────────────────────── */

const hz = n => 440 * Math.pow(2, (n - 69) / 12); // MIDI note → Hz
/* time, pad notes, pad level, brightness (Hz), choir, wind */
const SHEET = [
  [0.0, [38, 45, 53, 57], 0.10, 260, 0, 0.55], [6.0, [38, 45, 53, 60], 0.20, 420, 0, 0.45],
  [11.5, [38, 45, 53, 64], 0.30, 620, 0, 0.35], [16.6, [36, 43, 52, 62], 0.30, 700, 0, 0.35],
  [21.5, [34, 41, 50, 64], 0.26, 560, 0, 0.22], [26.7, [43, 50, 58, 62], 0.24, 520, 0, 0.30], [30.0, [39, 46, 55, 62], 0.28, 640, 0.10, 0.30],
  [36.7, [38, 45, 53, 60], 0.36, 1100, 0.10, 0.70], [39.5, [41, 48, 57, 64], 0.38, 1300, 0.16, 0.75], [42.1, [34, 46, 53, 62], 0.40, 1500, 0.34, 0.45],
  [47.7, [39, 46, 55, 65], 0.32, 800, 0.24, 0.50], [53.0, [38, 45, 55, 64], 0.30, 700, 0.20, 0.40], [58.7, [43, 50, 57, 62], 0.28, 640, 0.14, 0.28], [63.0, [41, 48, 57, 64], 0.28, 640, 0.14, 0.28],
  [67.1, [38, 45, 57, 64], 0.24, 520, 0.08, 0.22], [72.1, [45, 57, 64, 69], 0.10, 420, 0, 0.12], [74.6, [38, 38, 50, 57], 0.03, 200, 0, 0.06],
  [77.2, [38, 45, 50, 57], 0.16, 380, 0.06, 0.18], [79.6, [43, 50, 55, 59], 0.34, 900, 0.26, 0.45], [82.8, [45, 52, 57, 61], 0.42, 1300, 0.44, 0.45], [86.0, [47, 54, 59, 62], 0.46, 1600, 0.56, 0.40],
  [89.4, [38, 54, 57, 66], 0.60, 2600, 1.0, 0.55], [93.2, [43, 55, 59, 69], 0.56, 2200, 0.9, 0.45], [96.4, [45, 57, 61, 64], 0.48, 1700, 0.7, 0.40],
  [99.3, [47, 54, 62, 69], 0.42, 1500, 0.55, 0.45], [102.6, [43, 55, 59, 66], 0.42, 1500, 0.55, 0.45], [105.8, [38, 54, 57, 64], 0.38, 1200, 0.45, 0.40],
  [108.9, [43, 50, 59, 66], 0.30, 900, 0.30, 0.28], [113.2, [40, 52, 59, 67], 0.28, 800, 0.28, 0.26], [117.4, [38, 50, 57, 66], 0.26, 760, 0.24, 0.24], [122.4, [38, 50, 57, 66], 0.0, 300, 0, 0.0],
];
/* A small melody for glass bells: time, note, loudness */
const BELLS = [
  [7.2, 69, .30], [8.3, 72, .24], [9.8, 76, .28], [28.4, 74, .28], [29.6, 70, .22], [31.4, 77, .26], [43.0, 77, .4], [43.7, 82, .4], [44.4, 86, .42], [45.2, 89, .36], [46.2, 84, .28],
  [51.4, 79, .3], [52.6, 82, .26], [54.4, 77, .3], [56.2, 74, .24], [72.15, 81, .7], [72.18, 57, .5], [80.2, 74, .3], [81.4, 79, .32], [82.8, 81, .36], [84.4, 85, .38], [86.0, 83, .4], [87.4, 86, .44],
  [89.4, 90, .8], [89.62, 86, .7], [89.84, 81, .65], [90.06, 78, .6], [90.4, 93, .55], [91.4, 90, .5], [92.4, 88, .45], [93.4, 83, .45], [94.6, 86, .4], [96.2, 85, .36],
  [100.0, 78, .34], [100.8, 81, .34], [101.6, 86, .36], [103.0, 83, .32], [104.0, 90, .32], [105.8, 81, .3], [107.0, 88, .28],
  [110.6, 74, .34], [111.8, 78, .32], [113.2, 79, .36], [114.6, 83, .32], [115.8, 78, .32], [117.4, 81, .38], [118.6, 86, .34], [120.2, 90, .30], [122.0, 86, .22],
];

class Score {
  constructor() { this.on = false; this.last = 0; }
  start() {
    const A = this.a = new (window.AudioContext || window.webkitAudioContext)(), g = (v = 0, to) => { const n = A.createGain(); n.gain.value = v; if (to) n.connect(to); return n; };
    const comp = A.createDynamicsCompressor(); comp.threshold.value = -16; comp.ratio.value = 3; comp.connect(A.destination);
    this.master = g(0, comp);
    // a hall made of decaying noise
    const L = A.sampleRate * 5.5, ir = A.createBuffer(2, L, A.sampleRate);
    for (let c = 0; c < 2; c++) { const d = ir.getChannelData(c); let lp = 0; for (let i = 0; i < L; i++) { const t = i / L; lp += ((Math.random() * 2 - 1) - lp) * lerp(0.55, 0.06, Math.sqrt(t)); d[i] = lp * Math.pow(1 - t, 3.2) * (i < 900 ? i / 900 : 1); } }
    const hall = A.createConvolver(); hall.buffer = ir; hall.connect(g(1.5, this.master)); this.hall = g(1, hall); this.dry = g(1, this.master);

    const filt = (type, f, q, to) => { const n = A.createBiquadFilter(); n.type = type; n.frequency.value = f; n.Q.value = q; to && (Array.isArray(to) ? to : [to]).forEach(x => n.connect(x)); return n; };
    this.padG = g(0); this.padG.connect(this.dry); this.padG.connect(this.hall); this.padF = filt('lowpass', 300, 0.5, this.padG);
    this.choirG = g(0, this.hall); const vowels = [[500, 5, 1], [920, 7, .55], [2600, 9, .16]].map(([f, q, v]) => filt('bandpass', f, q, g(v, this.choirG)));
    this.voices = [0, 1, 2, 3].map(i => {
      const osc = (type, det, to, v) => { const o = A.createOscillator(); o.type = type; o.detune.value = det; o.connect(g(v, to)); o.start(); return o; };
      const pad = [osc('sawtooth', -7, this.padF, .10), osc('sawtooth', 8, this.padF, .10), osc('sine', 0, this.padF, i ? .10 : .34)];
      const mix = g(.10); vowels.forEach(v => mix.connect(v)); const choir = [osc('sawtooth', -11, mix, .5), osc('sawtooth', 5, mix, .5), osc('sawtooth', 13, mix, .5)];
      const vib = A.createOscillator(), vg = g(5); vib.frequency.value = 4.6 + i * .3; vib.connect(vg); choir.forEach(o => vg.connect(o.detune)); vib.start();
      return { pad, choir };
    });
    const nb = A.createBuffer(1, A.sampleRate * 4, A.sampleRate), nd = nb.getChannelData(0); for (let i = 0; i < nd.length; i++) nd[i] = Math.random() * 2 - 1;
    this.noise = nb; const loop = to => { const s = A.createBufferSource(); s.buffer = nb; s.loop = true; s.connect(to); s.start(); };
    this.windG = g(0, this.dry); this.windG.connect(this.hall); this.windF = filt('bandpass', 420, .8, this.windG); loop(this.windF);
    this.waterG = g(0, this.dry); this.waterG.connect(this.hall); this.waterF = filt('lowpass', 500, .4, this.waterG); loop(this.waterF);
    this.on = true;
  }
  set(on, playing) { if (on && !this.a) this.start(); this.on = on; if (this.a) { if (on) this.a.resume(); this.master.gain.setTargetAtTime(on && playing ? 0.62 : 0, this.a.currentTime, on ? 0.35 : 0.12); } }

  bell(note, v, { long = 3.4, soft = false } = {}) { // two sines, one bending the other
    const A = this.a, t = A.currentTime, c = A.createOscillator(), m = A.createOscillator(), mg = A.createGain(), e = A.createGain(), f = hz(note);
    c.frequency.value = f; m.frequency.value = f * 3.5; mg.gain.setValueAtTime(f * (soft ? .5 : 1.6), t); mg.gain.exponentialRampToValueAtTime(f * .01, t + long * .4); m.connect(mg); mg.connect(c.frequency);
    e.gain.setValueAtTime(0, t); e.gain.linearRampToValueAtTime(v * .16, t + .006); e.gain.exponentialRampToValueAtTime(.0001, t + long); c.connect(e); e.connect(this.hall); const d = A.createGain(); d.gain.value = .35; e.connect(d); d.connect(this.dry);
    c.start(); m.start(); c.stop(t + long); m.stop(t + long);
  }
  thump(f0, f1, v, len) { const A = this.a, t = A.currentTime, o = A.createOscillator(), e = A.createGain(); o.frequency.setValueAtTime(f0, t); o.frequency.exponentialRampToValueAtTime(f1, t + len * .5); e.gain.setValueAtTime(0, t); e.gain.linearRampToValueAtTime(v, t + .008); e.gain.exponentialRampToValueAtTime(.0001, t + len); o.connect(e); e.connect(this.dry); const h = A.createGain(); h.gain.value = .3; e.connect(h); h.connect(this.hall); o.start(); o.stop(t + len); }
  step(leg, shot) {
    if (!this.on || !this.a) return; const ch = this.chord || SHEET[0][1], wet = /water|bow/i.test(shot.name), run = /Running|leap/i.test(shot.name);
    this.thump(run ? 96 : 74, 40, run ? .34 : .12, run ? .20 : .16);
    if (!run || leg === 1) this.bell([74, 76, 79, 81, 69][(this.k = (this.k || 0) + 1 + (leg % 2)) % 5] + (wet ? -12 : 0) + (ch[1] % 12 === 10 ? 1 : 0), wet ? .34 : run ? .2 : .26, { long: wet ? 4.4 : 2.6, soft: true });
  }
  update(T) {
    if (!this.on || !this.a) { this.last = T; return; }
    const t = this.a.currentTime, r = SHEET.reduce((a, b) => (b[0] <= T ? b : a)), S = (p, v, k) => p.setTargetAtTime(v, t, k), crossed = x => this.last < x && T >= x && T - this.last < 0.5;
    this.chord = r[1];
    if (this.row !== r) { this.row = r; this.voices.forEach((v, i) => { const f = hz(r[1][i]); v.pad.forEach((o, k) => S(o.frequency, k === 2 && i ? f * 2 : f, .5)); v.choir.forEach(o => S(o.frequency, i === 0 ? f * 2 : f, .35)); }); S(this.padG.gain, r[2], 1.1); S(this.padF.frequency, r[3], 1.4); S(this.choirG.gain, r[4] * 1.5, 1.2); }
    S(this.windG.gain, r[5] * (.10 + .05 * wander(T * .35, 3)), .5); S(this.windF.frequency, 360 + 220 * wander(T * .22, 8) + r[5] * 260, .5);
    const rise = T - 77.6, rush = rise > 0 ? pulse(1.4, 3.4, 6, 11, rise) * .30 + pulse(12.6, 14.5, 17, 22, rise) * .22 : 0; S(this.waterG.gain, rush + (T > 58.7 && T < 77 ? .012 : 0), .25); S(this.waterF.frequency, 420 + rush * 6500, .3);
    for (const [bt, n, v] of BELLS) if (crossed(bt)) this.bell(n, v, { long: 5 });
    // the heartbeat under the water
    const s = SHOTS.find(q => T < q.at + q.dur), lt = s ? T - s.at : 0, off = { 'Listening': 3, 'The drowned moon': 2.4, 'On the water': 0, 'The bow': 0 }[s && s.name];
    if (off !== undefined && lt > off) { const u = fract((lt - off) / 2.6), w = this.beat ?? 0; for (const [b, v] of [[.10, .42], [.32, .26]]) if (w < b && u >= b) this.thump(58, 34, v, .55); this.beat = u; }
    if (crossed(72.15)) this.thump(120, 30, .5, 1.8);
    if (crossed(79.6)) this.thump(52, 24, .8, 3.2);
    if (crossed(89.4)) { this.thump(70, 22, 1.0, 4.5); for (let i = 0; i < 9; i++) setTimeout(() => this.on && this.bell([78, 81, 86, 90, 93, 98][i % 6], .22), 260 + i * 130); }
    this.last = T;
  }
}
