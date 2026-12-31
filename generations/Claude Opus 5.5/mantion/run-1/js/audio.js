// Everything you hear is synthesised here: ambience, effects and a score built on one lullaby.
const mtof = (m) => 440 * Math.pow(2, (m - 69) / 12);

// Elinor's lullaby, in 3/4. [midi, beats]
const MOTIF = [[69, 1], [74, 1], [76, 1], [77, 2], [76, 1], [74, 1], [76, 1], [72, 1], [69, 3], [70, 1], [74, 1], [79, 1], [77, 2], [76, 1], [74, 1], [73, 1], [76, 1], [74, 3]];
const MOTIF_MAJ = [[69, 1], [74, 1], [76, 1], [78, 2], [76, 1], [74, 1], [76, 1], [73, 1], [69, 3], [71, 1], [74, 1], [79, 1], [78, 2], [76, 1], [74, 1], [73, 1], [76, 1], [74, 3]];
const bars = (m) => { const out = []; let b = 0; for (const [n, d] of m) { const i = Math.floor(b / 3); (out[i] ||= []).push([b - i * 3, n, d]); b += d; } return out; };
const MB = bars(MOTIF), MBM = bars(MOTIF_MAJ);
const CH = [[38, [57, 62, 65]], [41, [57, 62, 65]], [36, [55, 60, 64]], [33, [57, 62, 65]], [43, [55, 58, 62]], [41, [57, 62, 65]], [45, [55, 61, 64]], [38, [57, 62, 65]]];
const CHM = [[38, [57, 62, 66]], [42, [57, 62, 66]], [33, [57, 61, 64]], [33, [57, 62, 66]], [43, [55, 59, 62]], [42, [57, 62, 66]], [45, [55, 61, 64]], [38, [57, 62, 66]]];

class Pad {
  constructor(S, { type = 'sawtooth', voices = 4, cutoff = 700, q = 0.6, dest, detune = 7, lfo = 0.07 } = {}) {
    const C = S.c; this.c = C;
    this.out = C.createGain(); this.out.gain.value = 0; this.out.connect(dest);
    this.f = C.createBiquadFilter(); this.f.type = 'lowpass'; this.f.frequency.value = cutoff; this.f.Q.value = q; this.f.connect(this.out);
    const l = C.createOscillator(); l.frequency.value = lfo; const lg = C.createGain(); lg.gain.value = cutoff * 0.35; l.connect(lg); lg.connect(this.f.frequency); l.start();
    this.osc = [];
    for (let i = 0; i < voices; i++) { const pair = []; for (const d of [-detune, detune]) { const o = C.createOscillator(); o.type = type; o.frequency.value = 110; o.detune.value = d + (Math.random() - 0.5) * 4; o.connect(this.f); o.start(); pair.push(o); } this.osc.push(pair); }
  }
  chord(ms, t, glide = 1.2) { this.osc.forEach((pair, i) => { const f = mtof(ms[i % ms.length]); pair.forEach(o => o.frequency.setTargetAtTime(f, t, glide)); }); }
  level(v, t, tau = 2) { this.out.gain.setTargetAtTime(v, t, tau); }
  cutoff(f, t, tau = 2) { this.f.frequency.setTargetAtTime(f, t, tau); }
}

class Choir {
  constructor(S, dest) {
    const C = S.c; this.c = C;
    this.out = C.createGain(); this.out.gain.value = 0; this.out.connect(dest);
    this.pre = C.createGain(); this.pre.gain.value = 0.5;
    this.forms = [[700, 7, 1], [1150, 9, 0.55], [2800, 12, 0.28]].map(([f, q, g]) => { const b = C.createBiquadFilter(); b.type = 'bandpass'; b.frequency.value = f; b.Q.value = q; const gg = C.createGain(); gg.gain.value = g * 3; this.pre.connect(b); b.connect(gg); gg.connect(this.out); return b; });
    const vib = C.createOscillator(); vib.frequency.value = 5.1; const vg = C.createGain(); vg.gain.value = 9; vib.connect(vg); vib.start();
    this.osc = [];
    for (let i = 0; i < 5; i++) { const pair = []; for (const d of [-9, 9]) { const o = C.createOscillator(); o.type = 'sawtooth'; o.frequency.value = 220; o.detune.value = d; vg.connect(o.detune); o.connect(this.pre); o.start(); pair.push(o); } this.osc.push(pair); }
  }
  chord(ms, t, glide = 1.5) { this.osc.forEach((pair, i) => { const f = mtof(ms[i % ms.length]); pair.forEach(o => o.frequency.setTargetAtTime(f, t, glide)); }); }
  vowel(oo, t) { const V = oo ? [380, 700, 2600] : [720, 1150, 2800]; this.forms.forEach((b, i) => b.frequency.setTargetAtTime(V[i], t, 3)); }
  level(v, t, tau = 3) { this.out.gain.setTargetAtTime(v, t, tau); }
}

export class Sound {
  constructor() { this.c = null; this.ch = -1; this.events = []; this.pos = {}; this.muted = false; this.hurry = 0; this.major = false; this.track = false; }

  start() {
    if (this.c) { this.c.resume?.(); return; }
    const AC = window.AudioContext || window.webkitAudioContext; if (!AC) return;
    const C = this.c = new AC();
    this.out = C.createGain(); this.out.gain.value = 0.0001;
    const comp = C.createDynamicsCompressor(); comp.threshold.value = -20; comp.knee.value = 18; comp.ratio.value = 3; comp.attack.value = 0.01; comp.release.value = 0.35;
    this.out.connect(comp); comp.connect(C.destination);
    this.out.gain.setTargetAtTime(this.muted ? 0 : 0.85, C.currentTime + 0.05, 1.2);
    this.verb = C.createConvolver(); this.verb.buffer = this.ir(5.5, 2.2);
    const vo = C.createGain(); vo.gain.value = 0.9; this.verb.connect(vo); vo.connect(this.out);
    this.mus = this.bus(0.6, 0.6); this.amb = this.bus(0.8, 0.22); this.fx = this.bus(0.9, 0.5); this.dry = this.bus(0.9, 0.08);
    this.white = this.noise('white'); this.pink = this.noise('pink'); this.brown = this.noise('brown');
    const re = new Float32Array(12), im = new Float32Array([0, 1, 0.55, 0.3, 0.2, 0.12, 0.08, 0.05, 0.035, 0.02, 0.012, 0.008]); this.pianoWave = C.createPeriodicWave(re, im);
    this.ambience();
    this.drone = new Pad(this, { cutoff: 420, dest: this.mus });
    this.strings = new Pad(this, { cutoff: 1500, dest: this.mus, voices: 4, detune: 11, lfo: 0.05 });
    this.choir = new Choir(this, this.mus);
    this.wob = C.createOscillator(); this.wob.frequency.value = 0.6; this.wobble = C.createGain(); this.wobble.gain.value = 0; this.wob.connect(this.wobble); this.wob.start();
    this.next = C.currentTime + 0.3; this.bar = 0;
    this.timer = setInterval(() => this.tick(), 40);
    if (this.ch >= 0) { const c = this.ch; this.ch = -1; this.setChapter(c); }
  }

  bus(gain, send) { const C = this.c, g = C.createGain(); g.gain.value = gain; g.connect(this.out); const s = C.createGain(); s.gain.value = send; g.connect(s); s.connect(this.verb); return g; }

  noise(kind) {
    const C = this.c, len = C.sampleRate * 4, b = C.createBuffer(2, len, C.sampleRate);
    for (let ch = 0; ch < 2; ch++) {
      const d = b.getChannelData(ch); let b0 = 0, b1 = 0, b2 = 0, b3 = 0, b4 = 0, b5 = 0, b6 = 0, last = 0;
      for (let i = 0; i < len; i++) {
        const w = Math.random() * 2 - 1;
        if (kind === 'white') d[i] = w * 0.5;
        else if (kind === 'pink') { b0 = 0.99886 * b0 + w * 0.0555179; b1 = 0.99332 * b1 + w * 0.0750759; b2 = 0.969 * b2 + w * 0.153852; b3 = 0.8665 * b3 + w * 0.3104856; b4 = 0.55 * b4 + w * 0.5329522; b5 = -0.7616 * b5 - w * 0.016898; d[i] = (b0 + b1 + b2 + b3 + b4 + b5 + b6 + w * 0.5362) * 0.11; b6 = w * 0.115926; }
        else { last = (last + 0.02 * w) / 1.02; d[i] = last * 3.5; }
      }
      const f = 2000; for (let i = 0; i < f; i++) { const k = i / f; d[len - f + i] = d[len - f + i] * (1 - k) + d[i] * k; }
    }
    return b;
  }

  ir(sec, decay) {
    const C = this.c, len = Math.floor(C.sampleRate * sec), b = C.createBuffer(2, len, C.sampleRate);
    for (let ch = 0; ch < 2; ch++) { const d = b.getChannelData(ch); let lp = 0; for (let i = 0; i < len; i++) { const t = i / len, a = 0.9 - 0.8 * t; lp += ((Math.random() * 2 - 1) - lp) * a; d[i] = lp * Math.pow(1 - t, decay) * Math.min(1, i / (C.sampleRate * 0.012)); } }
    return b;
  }

  loop(buf, rate = 1) { const s = this.c.createBufferSource(); s.buffer = buf; s.loop = true; s.playbackRate.value = rate; s.start(0, Math.random() * 3); return s; }
  filt(type, f, q = 0.7) { const b = this.c.createBiquadFilter(); b.type = type; b.frequency.value = f; b.Q.value = q; return b; }
  gain(v = 0) { const g = this.c.createGain(); g.gain.value = v; return g; }
  lfo(f, depth, param) { const o = this.c.createOscillator(); o.frequency.value = f; const g = this.gain(depth); o.connect(g); g.connect(param); o.start(); return o; }

  ambience() {
    this.muffle = this.filt('lowpass', 9000); this.muffle.connect(this.amb);
    this.windG = this.gain(); this.windG.connect(this.muffle);
    const w1 = this.loop(this.pink), bp = this.filt('bandpass', 420, 0.6), wa = this.gain(0.65);
    w1.connect(bp); bp.connect(wa); wa.connect(this.windG); this.lfo(0.06, 260, bp.frequency); this.lfo(0.11, 0.35, wa.gain);
    const w2 = this.loop(this.white, 0.9), bp2 = this.filt('bandpass', 880, 18), w2g = this.gain(0.22);
    w2.connect(bp2); bp2.connect(w2g); w2g.connect(this.windG); this.lfo(0.045, 200, bp2.frequency); this.lfo(0.08, 0.15, w2g.gain);
    this.rainG = this.gain(); this.rainG.connect(this.muffle);
    const r = this.loop(this.white), hp = this.filt('highpass', 900), lp = this.filt('lowpass', 6500); r.connect(hp); hp.connect(lp); lp.connect(this.rainG);
    this.roomG = this.gain(); this.roomG.connect(this.amb);
    const rt = this.loop(this.brown), rl = this.filt('lowpass', 170); rt.connect(rl); rl.connect(this.roomG);
    this.airG = this.gain(); this.airG.connect(this.amb);
    const ai = this.loop(this.pink, 1.2), ah = this.filt('bandpass', 3200, 0.5), am = this.gain(0.6); ai.connect(ah); ah.connect(am); am.connect(this.airG); this.lfo(0.07, 0.4, am.gain);
    this.whooshG = this.gain(); this.whooshG.connect(this.dry);
    const wh = this.loop(this.pink), wf = this.filt('bandpass', 500, 1.2); wh.connect(wf); wf.connect(this.whooshG); this.whooshF = wf;
  }

  panner(p) {
    const C = this.c, n = C.createPanner(); n.panningModel = 'HRTF'; n.distanceModel = 'inverse'; n.refDistance = 2.5; n.maxDistance = 200; n.rolloffFactor = 1.1;
    if (n.positionX) { n.positionX.value = p.x; n.positionY.value = p.y; n.positionZ.value = p.z; } else n.setPosition(p.x, p.y, p.z);
    return n;
  }
  spot(name, dest) {
    if (!this.c) return dest;
    this._spots ||= {};
    if (!this._spots[name]) { const p = this.panner(this.pos[name] || { x: 0, y: 0, z: 0 }); p.connect(dest); this._spots[name] = p; }
    return this._spots[name];
  }

  listen(cam) {
    if (!this.c) return;
    const L = this.c.listener, e = cam.matrixWorld.elements, p = cam.position;
    const fx = -e[8], fy = -e[9], fz = -e[10], ux = e[4], uy = e[5], uz = e[6];
    if (L.positionX) { const t = this.c.currentTime; L.positionX.setTargetAtTime(p.x, t, 0.05); L.positionY.setTargetAtTime(p.y, t, 0.05); L.positionZ.setTargetAtTime(p.z, t, 0.05); L.forwardX.setTargetAtTime(fx, t, 0.05); L.forwardY.setTargetAtTime(fy, t, 0.05); L.forwardZ.setTargetAtTime(fz, t, 0.05); L.upX.setTargetAtTime(ux, t, 0.05); L.upY.setTargetAtTime(uy, t, 0.05); L.upZ.setTargetAtTime(uz, t, 0.05); }
    else { L.setPosition(p.x, p.y, p.z); L.setOrientation(fx, fy, fz, ux, uy, uz); }
  }

  setMuted(m) { this.muted = m; if (this.c) this.out.gain.setTargetAtTime(m ? 0 : 0.85, this.c.currentTime, 0.3); }

  update(dt, cam, hurry) {
    if (!this.c) return;
    this.listen(cam);
    const t = this.c.currentTime;
    this.whooshG.gain.setTargetAtTime(hurry * 0.14, t, 0.2); this.whooshF.frequency.setTargetAtTime(300 + hurry * 700, t, 0.3);
    if (this.events.length > 400) this.events.splice(0, this.events.length - 400);
  }

  // ---------- voices ----------
  piano(m, t, v = 0.3, dest = this.mus, { dur = 3, bright = 1, detune = 3 } = {}) {
    const C = this.c, f = mtof(m), g = C.createGain(), lp = C.createBiquadFilter();
    const len = dur * (1.5 - Math.min(1, Math.max(0, (m - 36) / 60)) * 0.8);
    lp.type = 'lowpass'; lp.Q.value = 0.4;
    lp.frequency.setValueAtTime(Math.min(15000, f * (5 + 12 * v) * bright), t); lp.frequency.exponentialRampToValueAtTime(Math.max(f * 1.4, 180), t + len * 0.7);
    g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(v, t + 0.006); g.gain.exponentialRampToValueAtTime(v * 0.32, t + 0.3); g.gain.exponentialRampToValueAtTime(0.0001, t + len);
    for (const d of [-detune, detune]) { const o = C.createOscillator(); o.setPeriodicWave(this.pianoWave); o.frequency.value = f; o.detune.value = d; if (this.track) this.wobble.connect(o.detune); o.connect(lp); o.start(t); o.stop(t + len + 0.05); }
    lp.connect(g); g.connect(dest);
    if (this.track) this.events.push({ t, m, d: Math.min(0.9, dur * 0.35) });
  }
  mbox(m, t, v = 0.2, dest = this.mus) {
    const C = this.c, f = mtof(m), out = C.createGain(); out.gain.value = v; out.connect(dest);
    for (const [r, a, d] of [[1, 1, 2.4], [2, 0.1, 1.2], [4.95, 0.16, 0.6], [9.2, 0.05, 0.25]]) {
      const o = C.createOscillator(), g = C.createGain(); o.type = 'sine'; o.frequency.value = f * r; o.detune.value = (Math.random() - 0.5) * 6;
      g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(a, t + 0.003); g.gain.exponentialRampToValueAtTime(0.0001, t + d);
      o.connect(g); g.connect(out); o.start(t); o.stop(t + d + 0.05);
    }
    this.events.push({ t, m, d: 0.2, box: true });
  }
  bell(m, t, v = 0.06, dest = this.mus) {
    const C = this.c, f = mtof(m);
    for (const [r, a, d] of [[1, 1, 4], [2.76, 0.35, 2.4], [5.4, 0.18, 1.3], [8.93, 0.08, 0.7]]) { const o = C.createOscillator(), g = C.createGain(); o.frequency.value = f * r; g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(a * v, t + 0.004); g.gain.exponentialRampToValueAtTime(0.0001, t + d); o.connect(g); g.connect(dest); o.start(t); o.stop(t + d + 0.05); }
  }

  // ---------- effects ----------
  burst(t, { f = 2500, q = 3, len = 0.08, v = 0.3, dest = this.fx, type = 'bandpass', buf = this.white, rate = 1 } = {}) {
    const C = this.c, s = C.createBufferSource(), b = this.filt(type, f, q), g = C.createGain();
    s.buffer = buf; s.playbackRate.value = rate; g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(v, t + 0.003); g.gain.exponentialRampToValueAtTime(0.0001, t + len);
    s.connect(b); b.connect(g); g.connect(dest); s.start(t, Math.random() * 3); s.stop(t + len + 0.05);
  }
  tock(t, hi, dest) {
    this.burst(t, { f: hi ? 3400 : 2400, q: 5, len: 0.06, v: 0.5, dest });
    const C = this.c, o = C.createOscillator(), g = C.createGain(); o.frequency.value = hi ? 1900 : 1400; g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(0.12, t + 0.002); g.gain.exponentialRampToValueAtTime(0.0001, t + 0.05); o.connect(g); g.connect(dest); o.start(t); o.stop(t + 0.08);
  }
  thunder(delay = 1, power = 1, muffled = false) {
    if (!this.c) return;
    const C = this.c, t = C.currentTime + delay, s = C.createBufferSource(), lp = this.filt('lowpass', muffled ? 260 : 300 + 700 * power), g = C.createGain();
    s.buffer = this.brown; s.playbackRate.value = 0.55 + Math.random() * 0.3;
    lp.frequency.exponentialRampToValueAtTime(80, t + 5);
    g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(power * 1.5, t + 0.06 + (1 - power) * 0.5);
    let tt = t + 0.35; while (tt < t + 5) { g.gain.exponentialRampToValueAtTime(Math.max(0.01, power * (0.25 + Math.random() * 0.9)), tt); tt += 0.18 + Math.random() * 0.5; }
    g.gain.exponentialRampToValueAtTime(0.0001, t + 7);
    s.connect(lp); lp.connect(g); g.connect(this.fx); s.start(t, Math.random() * 2); s.stop(t + 7.5);
    if (power > 0.7 && !muffled) this.burst(t, { f: 1800, type: 'highpass', q: 0.5, len: 0.5, v: 0.35 * power });
  }
  creak({ dur = 0.9, f = 110, vol = 0.1, dest = this.fx, delay = 0 } = {}) {
    if (!this.c) return;
    const C = this.c, t = C.currentTime + delay, o = C.createOscillator(); o.type = 'sawtooth';
    o.frequency.setValueAtTime(f, t); o.frequency.linearRampToValueAtTime(f * (1.25 + Math.random() * 0.5), t + dur * 0.45); o.frequency.linearRampToValueAtTime(f * (0.8 + Math.random() * 0.3), t + dur);
    const am = C.createGain(); am.gain.value = 0.5; const sq = C.createOscillator(); sq.type = 'square'; sq.frequency.setValueAtTime(16 + Math.random() * 18, t); sq.frequency.linearRampToValueAtTime(30 + Math.random() * 30, t + dur); const sg = this.gain(0.5); sq.connect(sg); sg.connect(am.gain);
    const bp = this.filt('bandpass', 650 + Math.random() * 800, 5), g = C.createGain();
    g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(vol, t + 0.07); g.gain.setValueAtTime(vol, t + Math.max(0.1, dur - 0.18)); g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    o.connect(am); am.connect(bp); bp.connect(g); g.connect(dest); o.start(t); sq.start(t); o.stop(t + dur + 0.05); sq.stop(t + dur + 0.05);
  }
  whisper({ vol = 0.07, dur = 1.4 + Math.random() * 1.6, pan = (Math.random() * 2 - 1) * 0.9 } = {}) {
    if (!this.c) return;
    const C = this.c, t = C.currentTime, s = C.createBufferSource(); s.buffer = this.white;
    const f1 = this.filt('bandpass', 600, 6), f2 = this.filt('bandpass', 1600, 8), hp = this.filt('highpass', 900), g = C.createGain(), p = C.createStereoPanner();
    p.pan.setValueAtTime(pan, t); p.pan.linearRampToValueAtTime(-pan * 0.5, t + dur);
    g.gain.setValueAtTime(0.0001, t);
    const n = Math.max(3, Math.floor(dur * 5));
    for (let k = 0; k < n; k++) { const tk = t + k * dur / n; g.gain.setTargetAtTime(vol * (0.3 + Math.random() * 0.7), tk, 0.02); g.gain.setTargetAtTime(vol * 0.04, tk + dur / n * 0.6, 0.03); f1.frequency.setValueAtTime(300 + Math.random() * 600, tk); f2.frequency.setValueAtTime(900 + Math.random() * 1500, tk); }
    g.gain.setTargetAtTime(0.0001, t + dur, 0.05);
    s.connect(f1); s.connect(f2); f1.connect(hp); f2.connect(hp); hp.connect(g); g.connect(p); p.connect(this.fx); s.start(t, Math.random() * 3); s.stop(t + dur + 0.4);
  }
  thump(t, v) { const C = this.c, o = C.createOscillator(), g = C.createGain(); o.frequency.setValueAtTime(68, t); o.frequency.exponentialRampToValueAtTime(36, t + 0.16); g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(v, t + 0.012); g.gain.exponentialRampToValueAtTime(0.0001, t + 0.28); o.connect(g); g.connect(this.dry); o.start(t); o.stop(t + 0.32); }
  heartbeat(count = 6, bpm = 66, vol = 0.5) { if (!this.c) return; const t0 = this.c.currentTime + 0.05; for (let k = 0; k < count; k++) { const t = t0 + k * 60 / bpm, v = vol * (1 - k / count * 0.5); this.thump(t, v); this.thump(t + 0.27, v * 0.65); } }
  sting() {
    if (!this.c) return;
    const C = this.c, t = C.currentTime + 0.02;
    const o = C.createOscillator(), g = C.createGain(); o.frequency.setValueAtTime(58, t); o.frequency.exponentialRampToValueAtTime(28, t + 2); g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(0.6, t + 0.02); g.gain.exponentialRampToValueAtTime(0.0001, t + 2.6); o.connect(g); g.connect(this.fx); o.start(t); o.stop(t + 2.7);
    for (const m of [26, 27, 33, 34, 39]) this.piano(m, t, 0.22, this.fx, { dur: 6, bright: 0.6 });
    for (const f of [1480, 1566]) { const s = C.createOscillator(), sg = C.createGain(); s.frequency.value = f; sg.gain.setValueAtTime(0.0001, t); sg.gain.exponentialRampToValueAtTime(0.025, t + 0.05); sg.gain.exponentialRampToValueAtTime(0.0001, t + 3); s.connect(sg); sg.connect(this.fx); s.start(t); s.stop(t + 3.1); }
  }
  chime(n = 6, dest = this.fx) { if (!this.c) return; const t = this.c.currentTime; for (let k = 0; k < n; k++) { const tt = t + Math.random() * 1.4, f = 3000 + Math.random() * 3500, o = this.c.createOscillator(), g = this.c.createGain(); o.frequency.value = f; g.gain.setValueAtTime(0.0001, tt); g.gain.exponentialRampToValueAtTime(0.018, tt + 0.003); g.gain.exponentialRampToValueAtTime(0.0001, tt + 1.4); o.connect(g); g.connect(dest); o.start(tt); o.stop(tt + 1.5); } }
  resolve() { this.major = true; }

  // ---------- chapter moods ----------
  setChapter(i) {
    if (i === this.ch) return; this.ch = i; this.major = false;
    if (!this.c) return;
    const t = this.c.currentTime, L = [[0.55, 0.3, 0, 0, 9000], [0.16, 0.1, 0.2, 0, 900], [0.1, 0.04, 0.24, 0, 700], [0.07, 0.03, 0.12, 0, 700], [0.15, 0, 0.1, 0, 1400], [0, 0, 0, 0.16, 9000]][i];
    this.windG.gain.setTargetAtTime(L[0], t, 2); this.rainG.gain.setTargetAtTime(L[1], t, 2); this.roomG.gain.setTargetAtTime(L[2], t, 2); this.airG.gain.setTargetAtTime(L[3], t, 3); this.muffle.frequency.setTargetAtTime(L[4], t, 1.5);
    this.score = SCORES[i]; this.bar = 0; this.next = t + 1.0;
    this.track = i === 3; this.wobble.gain.setTargetAtTime(i === 3 ? 7 : 0, t, 1);
    this.strings.level(0, t, 2); this.choir.level(0, t, 3);
    this.score.init?.call(this, t);
  }

  tick() {
    const C = this.c; if (!C || !this.score) return;
    const now = C.currentTime, sc = this.score, beat = 60 / sc.bpm;
    while (this.next < now + 0.3) { sc.bar.call(this, this.bar, this.next, beat); this.next += beat * 3; this.bar++; }
    sc.amb?.call(this, now);
  }
}

const SCORES = [
  { // the gate
    bpm: 58,
    init(t) { this.drone.chord([38, 45, 50, 53], t, 0.2); this.drone.level(0.05, t, 3); this.drone.cutoff(380, t); },
    bar(n, t, b) {
      if (n % 2 === 0) this.piano(n % 4 ? 33 : 38, t, 0.2, this.mus, { dur: 7, bright: 0.45 });
      if (n >= 4 && n < 12) for (const [o, m, d] of MB[(n - 4) % 8]) this.piano(m + 12, t + o * b, 0.06, this.mus, { dur: 4 + d, bright: 0.6 });
      if (n === 8) { this.strings.chord([62, 65, 69, 74], t, 0.5); this.strings.level(0.012, t, 4); }
    },
  },
  { // the grand hall
    bpm: 60,
    init(t) { this.drone.chord([34, 41, 50, 53], t, 2); this.drone.level(0.045, t, 3); this.drone.cutoff(360, t); this._box = this.filt('lowpass', 1600); this._box.connect(this.spot('stairs', this.mus)); },
    bar(n, t, b) {
      const clock = this.spot('clock', this.fx);
      for (let k = 0; k < 3; k++) this.tock(t + k * b, (n * 3 + k) % 2 === 0, clock);
      if (n === 6) this.drone.chord([31, 43, 50, 55], t, 3);
      if (n === 12) this.drone.chord([34, 41, 50, 53], t, 3);
      if (n >= 2) for (const [o, m] of MB[(n - 2) % 8]) this.mbox(m + 12, t + o * b, 0.11, this._box);
      if (n % 4 === 3) this.piano(26, t, 0.14, this.mus, { dur: 8, bright: 0.4 });
    },
    amb(now) { if (Math.random() < 0.002) this.creak({ vol: 0.05, f: 90 + Math.random() * 60 }); },
  },
  { // the gallery
    bpm: 50,
    init(t) { this.drone.chord([38, 51, 45, 60], t, 2); this.drone.level(0.05, t, 4); this.drone.cutoff(300, t); this.strings.chord([63, 62, 69, 68], t, 1); this.strings.level(0.008, t, 6); },
    bar(n, t) {
      if (n % 4 === 0) for (const m of [26, 27, 33]) this.piano(m, t, 0.12, this.mus, { dur: 8, bright: 0.4 });
      if (n % 6 === 3) this.piano(86 + (n % 3), t + 0.5, 0.04, this.mus, { dur: 6 });
    },
    amb() { if (Math.random() < 0.006) this.whisper({ vol: 0.05 + Math.random() * 0.04 }); if (Math.random() < 0.0015) this.creak({ vol: 0.06, f: 80 }); },
  },
  { // the ballroom: the piano waltzes by itself
    bpm: 84,
    init(t) { this.drone.level(0, t, 2); },
    bar(n, t, b) {
      const out = this.spot('piano', this.mus), k = n % 8, [bass, ch] = CH[k], loop = Math.floor(n / 8);
      this.piano(bass, t, 0.3, out, { dur: 2.4 }); this.piano(bass - 12, t, 0.12, out, { dur: 2.4 });
      for (const m of ch) { this.piano(m, t + b, 0.1, out, { dur: 1.2 }); this.piano(m, t + 2 * b, 0.085, out, { dur: 1.2 }); }
      for (const [o, m, d] of MB[k]) { this.piano(m + (loop === 1 ? 12 : 0), t + o * b, 0.24, out, { dur: d * b * 1.6 + 0.8 }); if (loop >= 2) this.mbox(m + 12, t + o * b, 0.05, out); }
    },
  },
  { // elinor's room
    bpm: 56,
    init(t) { this.drone.chord([38, 45, 50, 57], t, 2); this.drone.level(0.025, t, 4); this.drone.cutoff(320, t); },
    bar(n, t, b) {
      const maj = this.major, box = this.spot('box', this.mus), k = n % 8, [bass, ch] = (maj ? CHM : CH)[k];
      for (const [o, m] of (maj ? MBM : MB)[k]) this.mbox(m + 12, t + o * b, maj ? 0.1 : 0.16, box);
      if (n >= 4 || maj) { this.piano(bass, t, 0.14, this.mus, { dur: 5, bright: 0.6 }); ch.forEach((m, i) => this.piano(m, t + (i + 0.5) * b * 0.66, 0.06, this.mus, { dur: 4, bright: 0.6 })); }
      if (maj) { this.choir.vowel(n % 4 < 2, t); this.choir.chord([bass + 12, ...ch, ch[1] + 12], t, 1.2); this.choir.level(0.05, t, 4); this.strings.chord([bass + 24, ...ch.map(m => m + 12)], t, 1); this.strings.level(0.012, t, 5); this.drone.level(0, t, 3); }
    },
  },
  { // morning
    bpm: 52,
    init(t) { this.drone.level(0, t, 2); this.choir.level(0.07, t, 5); this.strings.level(0.016, t, 6); },
    bar(n, t, b) {
      const k = n % 8, [bass, ch] = CHM[k];
      this.choir.chord([bass + 12, ...ch, ch[2] + 12], t, 1.6); this.choir.vowel(k % 4 >= 2, t);
      this.strings.chord([bass + 24, ch[0] + 12, ch[1] + 12, ch[2] + 12], t, 1.4);
      this.piano(bass, t, 0.16, this.mus, { dur: 6, bright: 0.6 });
      if (n >= 2) for (const [o, m, d] of MBM[k]) this.piano(m, t + o * b, 0.18, this.mus, { dur: 3 + d });
      if (Math.random() < 0.6) this.bell([74, 76, 78, 81, 83, 86][Math.floor(Math.random() * 6)] + 12, t + Math.random() * 3 * b, 0.035);
    },
  },
];
