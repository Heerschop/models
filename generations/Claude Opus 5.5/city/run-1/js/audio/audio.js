// Sound for THE LAST LIGHT, synthesized in real time with the Web Audio API.
//
// The score (drones, piano, strings, brass, choir, a music box on an old
// recording) and the sound design (rain, wind, neon hum, thunder, distant
// machinery, the robot's motors and voice, birds at sunrise) are generated
// here. Nothing is loaded, so nothing can be missing.
//
// Everything is scheduled against film time: seeking, pausing and chapter
// jumps keep music and picture together.
//
// ASSET INTEGRATION POINT: to use recorded audio instead of the synthesized
// score, set AUDIO_ASSETS.score to a URL (an MP3/OGG lasting the length of the
// film). It is played in sync with the timeline; if it fails to load the
// synthesized score is used and a note is written to the console.
import { clamp, envelope, smoothstep, lerp } from '../core/util.js';
import { LIGHTNING_TIMES } from '../cinema/film.js';

export const AUDIO_ASSETS = {
  score: null, // e.g. 'audio/score.mp3'
};

const mtof = (m) => 440 * Math.pow(2, (m - 69) / 12);

// ---------------------------------------------------------------------------
// The score as a list of timed events.
function composeScore() {
  const ev = [];
  const piano = (t, m, vel = 0.4, dur = 2.5) => ev.push({ t, type: 'piano', m, vel, dur });
  const strings = (t, notes, dur, vel = 0.3, attack = 2.2) => ev.push({ t, type: 'strings', notes, dur, vel, attack });
  const brass = (t, notes, dur, vel = 0.3, attack = 0.8) => ev.push({ t, type: 'brass', notes, dur, vel, attack });
  const choir = (t, notes, dur, vel = 0.25, attack = 2.5) => ev.push({ t, type: 'choir', notes, dur, vel, attack });
  const timp = (t, m, vel = 0.5) => ev.push({ t, type: 'timpani', m, vel, dur: 2 });
  const motif = (t, shift = 0, vel = 0.4, major = false) => {
    const M = [[0, 69, 1.5], [1.5, 65, 0.75], [2.25, 64, 0.75], [3, 62, 1.5], [4.5, 60, 0.75], [5.25, 62, 0.75], [6, 64, 1.5], [7.5, 57, 2.5]];
    for (const [dt, m, d] of M) {
      let n = m;
      if (major && (n % 12) === 5) n += 1; // F -> F#
      if (major && (n % 12) === 0) n += 1; // C -> C#
      piano(t + dt, n + shift, vel * (0.85 + 0.15 * Math.sin(dt * 3)), d + 1.5);
    }
  };
  // Chords (MIDI): voiced for strings.
  const Dm = [50, 57, 62, 65], Bb = [46, 53, 58, 62], F = [41, 53, 57, 60], C = [48, 55, 60, 64];
  const Gm = [43, 55, 58, 62], A = [45, 52, 57, 61], Dmaj = [50, 57, 62, 66], G = [43, 55, 59, 62], CE = [52, 55, 60, 64];

  // I. Atmospheric drone and distant piano.
  [[1.2, 69, 0.32], [4.6, 65, 0.28], [7.4, 64, 0.28], [10.2, 62, 0.34], [11.9, 57, 0.24]].forEach(([t, m, v]) => piano(t, m, v, 5));
  strings(5, [50, 57, 65], 9, 0.18, 4);

  // II. Subtle piano and ambient strings.
  strings(13, Dm, 8.3, 0.26, 2.5);
  strings(21, Bb, 8.3, 0.26, 2.5);
  piano(13, 38, 0.3, 6);
  piano(21, 34, 0.3, 6);
  motif(14.0, 0, 0.36);
  [[22, 65, 1.5], [23.5, 64, 0.75], [24.25, 62, 0.75], [25, 60, 1.5], [26.5, 58, 1.5], [28, 57, 2]].forEach(([t, m, d]) => piano(t, m, 0.32, d + 1.5));

  // III. The wanderer: a gentle arpeggio, the theme an octave up.
  const arp = (t0, chord, bars = 1) => {
    const [r, f5, r2, t3] = [chord[0] + 12, chord[1] + 12, chord[0] + 24, chord[3] + 12];
    const pat = [r, f5, r2, t3, chord[2] + 12 + 7 > 84 ? t3 : chord[1] + 24, t3, r2, f5];
    for (let b = 0; b < bars; b++) {
      pat.forEach((m, i) => piano(t0 + b * 3 + i * 0.375, m, 0.2 + (i === 0 ? 0.08 : 0) + Math.sin(i * 1.7) * 0.03, 1.2));
    }
  };
  [[29, Dm], [33.5, Bb], [38, F], [42.5, C]].forEach(([t, ch]) => {
    strings(t, ch, 4.8, 0.3, 1.8);
    arp(t, ch, 1);
    arp(t + 3, ch, 0);
    piano(t, ch[0] - 12 + (ch[0] < 45 ? 12 : 0), 0.28, 4);
  });
  for (const [t, ch] of [[32, Dm], [36.5, Bb], [41, F], [45.5, C]]) {
    [0, 0.375, 0.75, 1.125].forEach((d, i) => piano(t + d, [ch[0] + 12, ch[1] + 12, ch[0] + 24, ch[3] + 12][i], 0.18, 1.0));
  }
  motif(37, 12, 0.3);

  // IV. Discovery: rising intensity, a heartbeat under it.
  [[47, Gm, 0.32], [50.25, Bb, 0.38], [53.5, F, 0.46], [56.75, A, 0.55]].forEach(([t, ch, v]) => strings(t, ch, 3.6, v, 1.6));
  choir(53.5, [57, 60, 65], 7, 0.22, 3);
  for (let t = 50; t < 60; t += 0.85) ev.push({ t, type: 'pulse', vel: 0.35 + (t - 50) * 0.04 });
  [57, 61, 64, 69, 73, 76, 81].forEach((m, i) => piano(56.9 + i * 0.42, m, 0.22 + i * 0.03, 2.4));
  piano(47.2, 55, 0.3, 3); piano(50.4, 58, 0.3, 3); piano(53.6, 57, 0.32, 3);

  // V. Memory: the music box on the old recording; intimate strings.
  const box = (t, m, v = 0.5) => ev.push({ t, type: 'musicbox', m, vel: v, dur: 2 });
  const bar = 1.35, beat = 0.45;
  const melody = [
    [72, 69, 65], [69, 72, 77], [76, 74, 72], [74, null, null],
    [70, 74, 77], [76, 72, 69], [67, 69, 70], [69, null, null],
    [72, 69, 65], [69, 72, 77], [79, 77, 76], [77, null, null],
  ];
  const bass = [53, 53, 48, 46, 46, 53, 48, 53, 53, 53, 48, 53];
  melody.forEach((notes, b) => {
    const t0 = 62 + b * bar;
    if (t0 > 76.5) return;
    box(t0, bass[b] + 12, 0.35);
    notes.forEach((m, k) => { if (m) box(t0 + k * beat, m + 12, 0.5); });
  });
  strings(62, [41, 53, 57, 60], 4.2, 0.22, 2.5);
  strings(66, CE, 4.2, 0.25, 2);
  strings(70, Dm, 4.2, 0.36, 1.8);
  strings(74, Bb, 4.5, 0.3, 1.5);
  piano(66.2, 69, 0.22, 4); piano(70.2, 72, 0.25, 4); piano(72.4, 74, 0.3, 5);
  piano(78.2, 62, 0.3, 5);
  piano(79.4, 57, 0.24, 5);

  // VI. Revelation: the orchestra gathers.
  [[80, Dm, 0.32], [83.75, Bb, 0.42], [87.5, F, 0.52], [91.25, C, 0.64]].forEach(([t, ch, v]) => strings(t, ch, 4.2, v, 1.6));
  brass(87.5, [41, 48, 53, 57], 4, 0.28, 1.2);
  brass(91.25, [48, 52, 55, 60], 4, 0.38, 1);
  choir(87.5, [57, 60, 65], 7.6, 0.26, 2.5);
  motif(81, 0, 0.42);
  for (let t = 91.5; t < 95; t += 0.11) timp(t, 38, 0.12 + (t - 91.5) * 0.07);

  // VII. The last light: crescendo into D major, then a quiet piano.
  strings(95, Bb, 3.6, 0.7, 1); brass(95, [46, 53, 58, 62], 3.6, 0.5, 0.6);
  strings(98.5, C, 2.6, 0.8, 0.8); brass(98.5, [48, 55, 60, 64], 2.6, 0.6, 0.5); choir(95, [58, 62, 65], 6, 0.3, 2);
  for (let t = 98.6; t < 101; t += 0.09) timp(t, 38, 0.2 + (t - 98.6) * 0.18);
  timp(101, 38, 1.0); timp(101, 45, 0.6);
  strings(101, [38, 50, 57, 62, 66, 69], 4.2, 0.95, 0.25);
  brass(101, [38, 45, 50, 54, 57], 4.2, 0.75, 0.25);
  choir(101, [62, 66, 69], 7.5, 0.4, 0.6);
  [74, 78, 81, 86].forEach((m, i) => piano(101 + i * 0.12, m, 0.5, 4));
  strings(105, [43, 55, 59, 62, 67], 3.6, 0.7, 0.8); brass(105, [43, 50, 55, 59], 3.6, 0.45, 0.8);
  strings(108.5, Dmaj, 4, 0.5, 1.2);
  strings(112, [38, 50, 57, 62, 66], 6.5, 0.32, 1.5);
  motif(108.6, 0, 0.38, true);
  piano(115.6, 74, 0.26, 4);
  piano(116.4, 62, 0.22, 4);

  // Sound design on the timeline.
  for (const [tf, s] of LIGHTNING_TIMES) ev.push({ t: tf + 1.1 + s * 0.8, type: 'thunder', vel: s });
  [[6.5, 'clank', 0.5], [17.8, 'groan', 0.6], [26.2, 'clank', 0.45], [44.6, 'clank', 0.35], [56.2, 'groan', 0.4], [86.2, 'groan', 0.5], [90.5, 'clank', 0.3]]
    .forEach(([t, type, vel]) => ev.push({ t, type, vel }));
  ev.push({ t: 31.0, type: 'chirp', kind: 'boot' });
  ev.push({ t: 43.7, type: 'chirp', kind: 'curious' });
  ev.push({ t: 49.95, type: 'chirp', kind: 'notice' });
  ev.push({ t: 72.6, type: 'chirp', kind: 'happy' });
  ev.push({ t: 78.5, type: 'chirp', kind: 'sad' });
  ev.push({ t: 102.7, type: 'chirp', kind: 'click' });
  ev.push({ t: 104.3, type: 'chirp', kind: 'joy' });
  ev.push({ t: 49.4, type: 'crackle', vel: 0.8 });
  ev.push({ t: 60.45, type: 'static', vel: 0.7, dur: 1.6 });
  ev.push({ t: 74.3, type: 'static', vel: 0.35, dur: 1.4 });
  ev.push({ t: 75.9, type: 'static', vel: 0.6, dur: 1.4 });
  ev.push({ t: 101, type: 'swell', vel: 0.6, dur: 6 });
  for (let i = 0; i < 46; i++) {
    const t = 102.2 + Math.pow(i / 46, 0.9) * 15.5 + Math.sin(i * 7.3) * 0.25;
    ev.push({ t, type: 'bird', vel: 0.15 + 0.1 * Math.abs(Math.sin(i * 3.1)), seed: i });
  }
  ev.sort((a, b) => a.t - b.t);
  return ev;
}

// Sustained events that should resume mid-note after a seek.
const SUSTAINED = new Set(['strings', 'brass', 'choir', 'swell']);

// The conductor's dynamics for the whole score (linear gain on the music bus).
const DYNAMICS = [[0, 0.8], [13, 0.85], [29, 0.9], [47, 0.95], [57, 1.15], [60, 0.85], [70, 1.0], [76, 1.1], [80, 0.95],
  [88, 1.1], [94, 1.25], [99, 1.45], [101, 1.62], [104, 1.42], [108, 1.15], [113, 1.0], [118, 0.9]];

const DRONE = [[0, 0], [3.5, 0.5], [13, 0.4], [29, 0.22], [47, 0.32], [60, 0.14], [80, 0.38], [95, 0.5], [101, 0.18], [112, 0.14], [118, 0.05]];

export class AudioEngine {
  constructor() {
    this.ctx = null;
    this.volume = 0.8;
    this.muted = false;
    this.events = composeScore();
    this.cursor = 0;
    this.lastT = null;
    this.voices = new Set();
    this.filmActive = false;
    this.useScoreAsset = false;
    this.prevSign = 1;
  }

  get ready() { return !!this.built; }

  // Must be called from a user gesture.
  async init() {
    if (this.ctx) {
      if (this.built && this.ctx.state === 'suspended') await this.ctx.resume();
      return;
    }
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return;
    const ctx = new AC({ latencyHint: 'playback' });
    this.ctx = ctx;

    this.master = ctx.createGain();
    this.master.gain.value = this.muted ? 0 : this.volume;
    const limiter = ctx.createDynamicsCompressor();
    limiter.threshold.value = -8;
    limiter.knee.value = 6;
    limiter.ratio.value = 10;
    limiter.attack.value = 0.004;
    limiter.release.value = 0.3;
    this.master.connect(limiter).connect(ctx.destination);

    this.reverb = ctx.createConvolver();
    this.reverb.buffer = this._impulse(4.2, 2.6);
    this.reverbIn = ctx.createGain();
    this.reverbIn.gain.value = 0.5;
    const reverbOut = ctx.createGain();
    reverbOut.gain.value = 0.9;
    this.reverbIn.connect(this.reverb).connect(reverbOut).connect(this.master);

    this.music = ctx.createGain();
    this.music.gain.value = 1.0;
    this.music.connect(this.master);
    this.music.connect(this.reverbIn);
    this.sfx = ctx.createGain();
    this.sfx.gain.value = 1;
    this.sfx.connect(this.master);
    this.sfxVerb = ctx.createGain();
    this.sfxVerb.gain.value = 0.25;
    this.sfx.connect(this.sfxVerb).connect(this.reverbIn);

    this.white = this._noise('white');
    this.brown = this._noise('brown');

    this._buildLayers();
    // The old recording's pitch: wow, flutter, and the slowdown when it dies.
    this.tape = ctx.createConstantSource();
    this.tape.offset.value = 0;
    this.tape.start();
    const wow = ctx.createOscillator();
    wow.frequency.value = 0.6;
    const wowG = ctx.createGain();
    wowG.gain.value = 14;
    wow.connect(wowG);
    const flutter = ctx.createOscillator();
    flutter.frequency.value = 7.5;
    const flutterG = ctx.createGain();
    flutterG.gain.value = 5;
    flutter.connect(flutterG);
    this.tapeMod = ctx.createGain();
    this.tapeMod.gain.value = 1;
    this.tape.connect(this.tapeMod);
    wowG.connect(this.tapeMod);
    flutterG.connect(this.tapeMod);
    wow.start();
    flutter.start();

    this.built = true; // ready: the whole graph exists
    if (AUDIO_ASSETS.score) this._loadScore(AUDIO_ASSETS.score);
    if (ctx.state === 'suspended') await ctx.resume();
  }

  async _loadScore(url) {
    try {
      const res = await fetch(url);
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      this.scoreBuffer = await this.ctx.decodeAudioData(await res.arrayBuffer());
      this.useScoreAsset = true;
      this.lastT = null; // restart in sync
    } catch (e) {
      console.info(`[audio] score asset "${url}" unavailable (${e.message}); using the synthesized score.`);
      this.useScoreAsset = false;
    }
  }

  _impulse(seconds, decay) {
    const rate = this.ctx.sampleRate;
    const len = Math.floor(rate * seconds);
    const buf = this.ctx.createBuffer(2, len, rate);
    for (let ch = 0; ch < 2; ch++) {
      const d = buf.getChannelData(ch);
      for (let i = 0; i < len; i++) {
        const k = i / len;
        d[i] = (Math.random() * 2 - 1) * Math.pow(1 - k, decay) * (i < rate * 0.01 ? i / (rate * 0.01) : 1);
      }
    }
    return buf;
  }

  _noise(kind) {
    const rate = this.ctx.sampleRate;
    const len = rate * 3;
    const buf = this.ctx.createBuffer(2, len, rate);
    for (let ch = 0; ch < 2; ch++) {
      const d = buf.getChannelData(ch);
      let last = 0;
      for (let i = 0; i < len; i++) {
        const w = Math.random() * 2 - 1;
        if (kind === 'brown') {
          last = (last + 0.02 * w) / 1.02;
          d[i] = last * 3.5;
        } else d[i] = w;
      }
    }
    return buf;
  }

  _loop(buffer) {
    const s = this.ctx.createBufferSource();
    s.buffer = buffer;
    s.loop = true;
    s.loopStart = Math.random();
    s.start(0, Math.random() * 2);
    return s;
  }

  _filter(type, freq, q = 0.7) {
    const f = this.ctx.createBiquadFilter();
    f.type = type;
    f.frequency.value = freq;
    f.Q.value = q;
    return f;
  }

  _gain(v = 0) {
    const g = this.ctx.createGain();
    g.gain.value = v;
    return g;
  }

  // Continuous layers whose levels follow the picture.
  _buildLayers() {
    const ctx = this.ctx;
    const L = {};
    // Rain: a bright hiss and a soft body.
    L.rainHi = this._gain();
    this._loop(this.white).connect(this._filter('highpass', 900)).connect(this._filter('lowpass', 7500)).connect(L.rainHi).connect(this.sfx);
    L.rainLo = this._gain();
    this._loop(this.brown).connect(this._filter('lowpass', 900)).connect(L.rainLo).connect(this.sfx);
    // Wind: band-passed noise with a moving centre.
    L.wind = this._gain();
    L.windFilter = this._filter('bandpass', 500, 0.8);
    this._loop(this.white).connect(L.windFilter).connect(L.wind).connect(this.sfx);
    // City rumble.
    L.rumble = this._gain();
    this._loop(this.brown).connect(this._filter('lowpass', 110)).connect(L.rumble).connect(this.sfx);
    // Neon hum: mains frequency and its harmonics.
    L.buzz = this._gain();
    const hum = ctx.createOscillator();
    hum.type = 'sawtooth';
    hum.frequency.value = 50;
    hum.connect(this._filter('bandpass', 400, 1.4)).connect(L.buzz).connect(this.sfx);
    hum.start();
    // Hologram hum.
    L.holo = this._gain();
    const hh = ctx.createOscillator();
    hh.type = 'triangle';
    hh.frequency.value = 120;
    const hh2 = ctx.createOscillator();
    hh2.frequency.value = 180.5;
    const holoF = this._filter('lowpass', 900);
    hh.connect(holoF); hh2.connect(holoF);
    holoF.connect(L.holo).connect(this.sfx);
    hh.start(); hh2.start();
    // Score drone: deep, slowly breathing.
    L.drone = this._gain();
    const droneF = this._filter('lowpass', 220, 0.9);
    for (const [f, type, g] of [[36.71, 'sine', 0.6], [55, 'sine', 0.35], [73.42, 'sawtooth', 0.12], [110.4, 'sawtooth', 0.05]]) {
      const o = ctx.createOscillator();
      o.type = type;
      o.frequency.value = f;
      o.detune.value = (Math.random() - 0.5) * 8;
      const og = this._gain(g);
      o.connect(og).connect(droneF);
      o.start();
    }
    const lfo = ctx.createOscillator();
    lfo.frequency.value = 0.07;
    const lfoG = this._gain(90);
    lfo.connect(lfoG).connect(droneF.frequency);
    lfo.start();
    droneF.connect(L.drone).connect(this.music);
    // Robot motor and servos (panned).
    L.robotPan = ctx.createStereoPanner();
    L.robotPan.connect(this.sfx);
    L.motor = this._gain();
    L.motorOsc = ctx.createOscillator();
    L.motorOsc.type = 'sawtooth';
    L.motorOsc.frequency.value = 80;
    L.motorOsc.connect(this._filter('lowpass', 380, 2)).connect(L.motor).connect(L.robotPan);
    L.motorOsc.start();
    L.servo = this._gain();
    L.servoOsc = ctx.createOscillator();
    L.servoOsc.type = 'triangle';
    L.servoOsc.frequency.value = 700;
    L.servoOsc.connect(this._filter('bandpass', 1400, 3)).connect(L.servo).connect(L.robotPan);
    L.servoOsc.start();
    this.L = L;
  }

  setVolume(v) {
    this.volume = clamp(v);
    if (this.built && !this.muted) this.master.gain.setTargetAtTime(this.volume, this.ctx.currentTime, 0.05);
  }

  setMuted(m) {
    this.muted = m;
    if (this.built) this.master.gain.setTargetAtTime(m ? 0 : this.volume, this.ctx.currentTime, 0.05);
  }

  async pause() { if (this.ctx && this.ctx.state === 'running') await this.ctx.suspend(); }
  async resume() { if (this.ctx && this.ctx.state === 'suspended') await this.ctx.resume(); }

  // ---------------------------------------------------------------------------
  // Voices.
  _track(nodes, stopAt, out) {
    const v = { nodes, stopAt, out };
    this.voices.add(v);
    return v;
  }

  _releaseAll(time = 0.25) {
    const now = this.ctx.currentTime;
    for (const v of this.voices) {
      try {
        v.out.gain.cancelScheduledValues(now);
        v.out.gain.setValueAtTime(v.out.gain.value, now);
        v.out.gain.setTargetAtTime(0, now, time / 3);
        for (const n of v.nodes) n.stop?.(now + time + 0.1);
      } catch { /* already stopped */ }
    }
    this.voices.clear();
    if (this.scoreSource) {
      try { this.scoreSource.stop(); } catch { /* not started */ }
      this.scoreSource = null;
    }
  }

  _piano(at, ev, offset = 0) {
    const ctx = this.ctx;
    const f = mtof(ev.m);
    const out = this._gain(0);
    const pan = ctx.createStereoPanner();
    pan.pan.value = clamp((ev.m - 62) / 36, -0.7, 0.7);
    const lp = this._filter('lowpass', 600 + ev.vel * 5000 + f * 1.5, 0.5);
    lp.frequency.setTargetAtTime(400 + f * 1.8, at + 0.02, 0.9);
    const nodes = [];
    const amps = [1, 0.48, 0.24, 0.14, 0.08, 0.045];
    amps.forEach((a, i) => {
      const n = i + 1;
      const o = ctx.createOscillator();
      o.frequency.value = f * n * Math.sqrt(1 + 0.00035 * n * n);
      const g = this._gain(a);
      o.connect(g).connect(lp);
      o.start(at);
      nodes.push(o);
    });
    lp.connect(out).connect(pan).connect(this.music);
    const peak = ev.vel * 0.22 * (offset > 0 ? 0.6 : 1);
    const decay = clamp(2.2 - (ev.m - 60) * 0.035, 0.6, 3.2);
    out.gain.setValueAtTime(0, at);
    out.gain.linearRampToValueAtTime(peak, at + 0.005);
    out.gain.setTargetAtTime(peak * 0.35, at + 0.005, decay * 0.25);
    out.gain.setTargetAtTime(0, at + 0.3, decay);
    const end = at + ev.dur;
    out.gain.setTargetAtTime(0, end, 0.3);
    for (const o of nodes) o.stop(end + 1.6);
    // Hammer.
    const hs = ctx.createBufferSource();
    hs.buffer = this.white;
    const hf = this._filter('bandpass', Math.min(8000, f * 4), 1.2);
    const hg = this._gain(0);
    hg.gain.setValueAtTime(ev.vel * 0.05, at);
    hg.gain.setTargetAtTime(0, at, 0.012);
    hs.connect(hf).connect(hg).connect(pan);
    hs.start(at, Math.random());
    hs.stop(at + 0.1);
    nodes.push(hs);
    this._track(nodes, end + 1.6, out);
  }

  _ensemble(at, ev, offset, kind) {
    const ctx = this.ctx;
    const dur = ev.dur - offset;
    if (dur <= 0.2) return;
    const attack = offset > 0 ? 0.8 : ev.attack;
    const out = this._gain(0);
    out.connect(this.music);
    const nodes = [];
    const level = kind === 'strings' ? 0.034 : kind === 'brass' ? 0.04 : 0.045;
    // Shared vibrato, delayed by the attack like a real section.
    const vib = ctx.createOscillator();
    vib.frequency.value = 5.1 + Math.random() * 0.6;
    const vibG = this._gain(0);
    vibG.gain.setValueAtTime(0, at);
    vibG.gain.linearRampToValueAtTime(kind === 'brass' ? 3 : 7, at + attack + 0.5);
    vib.connect(vibG);
    vib.start(at);
    vib.stop(at + dur + 3.5);
    nodes.push(vib);
    const detunes = kind === 'strings' ? [-8, 0, 7] : kind === 'brass' ? [-4, 4] : [-6, 5];
    ev.notes.forEach((m, ni) => {
      const lp = this._filter('lowpass', kind === 'brass' ? 300 : 1000 + ev.vel * 2200 + (m - 50) * 12, kind === 'brass' ? 1.2 : 0.6);
      if (kind === 'brass') lp.frequency.setTargetAtTime(650 + ev.vel * 2200, at, attack * 0.8);
      const pan = ctx.createStereoPanner();
      pan.pan.value = clamp((ni / Math.max(1, ev.notes.length - 1) - 0.5) * 1.2, -0.8, 0.8);
      if (kind === 'choir') {
        const f1 = this._filter('bandpass', 700 + ni * 20, 3), f2 = this._filter('bandpass', 1150 + ni * 30, 4);
        lp.connect(f1).connect(pan);
        lp.connect(f2).connect(pan);
      } else lp.connect(pan);
      pan.connect(out);
      detunes.forEach((dt) => {
        const o = ctx.createOscillator();
        o.type = kind === 'brass' && dt > 0 ? 'square' : 'sawtooth';
        o.frequency.value = mtof(m);
        o.detune.value = dt + (Math.random() - 0.5) * 4;
        vibG.connect(o.detune);
        const g = this._gain(kind === 'brass' && dt > 0 ? 0.35 : kind === 'choir' ? 2.2 : 1);
        o.connect(g).connect(lp);
        o.start(at);
        o.stop(at + dur + 3.5);
        nodes.push(o);
      });
    });
    const peak = level * ev.vel;
    out.gain.setValueAtTime(0, at);
    out.gain.linearRampToValueAtTime(peak, at + attack);
    out.gain.setValueAtTime(peak, at + Math.max(attack, dur - 0.05));
    out.gain.setTargetAtTime(0, at + dur, kind === 'brass' ? 0.5 : 0.9);
    this._track(nodes, at + dur + 3.5, out);
  }

  _timpani(at, ev) {
    const ctx = this.ctx;
    const f = mtof(ev.m);
    const out = this._gain(0);
    const o = ctx.createOscillator();
    o.frequency.setValueAtTime(f * 1.6, at);
    o.frequency.exponentialRampToValueAtTime(f, at + 0.06);
    o.connect(out);
    const n = ctx.createBufferSource();
    n.buffer = this.brown;
    const ng = this._gain(0.6);
    n.connect(this._filter('lowpass', 300)).connect(ng).connect(out);
    out.connect(this.music);
    out.gain.setValueAtTime(0, at);
    out.gain.linearRampToValueAtTime(ev.vel * 0.35, at + 0.004);
    out.gain.setTargetAtTime(0, at + 0.01, 0.35 + ev.vel * 0.4);
    o.start(at); o.stop(at + 2.5);
    n.start(at, Math.random()); n.stop(at + 0.4);
    this._track([o, n], at + 2.5, out);
  }

  _musicBox(at, ev) {
    const ctx = this.ctx;
    const f = mtof(ev.m);
    const out = this._gain(0);
    // An old recording: band-limited, slightly saturated.
    const hp = this._filter('highpass', 280);
    const lp = this._filter('lowpass', 4200);
    const nodes = [];
    [[1, 1, 1.4], [2.76, 0.32, 0.5], [5.4, 0.12, 0.25], [8.9, 0.05, 0.12]].forEach(([ratio, a, d]) => {
      const o = ctx.createOscillator();
      o.frequency.value = f * ratio;
      this.tapeMod.connect(o.detune);
      const g = this._gain(0);
      g.gain.setValueAtTime(a, at);
      g.gain.setTargetAtTime(0, at, d * 0.45);
      o.connect(g).connect(hp);
      o.start(at);
      o.stop(at + 3);
      nodes.push(o);
    });
    hp.connect(lp).connect(out).connect(this.sfx);
    out.gain.setValueAtTime(0, at);
    out.gain.linearRampToValueAtTime(ev.vel * 0.16, at + 0.003);
    this._track(nodes, at + 3, out);
  }

  _noiseBurst(at, { dur = 0.3, vel = 0.5, type = 'bandpass', freq = 3000, q = 0.8, buffer = 'white', bus = this.sfx, attack = 0.002, release = null, sweepTo = null }) {
    const s = this.ctx.createBufferSource();
    s.buffer = buffer === 'brown' ? this.brown : this.white;
    const f = this._filter(type, freq, q);
    if (sweepTo) f.frequency.exponentialRampToValueAtTime(sweepTo, at + dur);
    const g = this._gain(0);
    g.gain.setValueAtTime(0, at);
    g.gain.linearRampToValueAtTime(vel, at + attack);
    g.gain.setTargetAtTime(0, at + attack, release ?? dur / 3);
    s.connect(f).connect(g).connect(bus);
    s.start(at, Math.random() * 2);
    s.stop(at + dur + (release ?? dur / 3) * 4);
    this._track([s], at + dur * 2, g);
    return g;
  }

  _tone(at, freq, { type = 'sine', dur = 0.15, vel = 0.1, glideTo = null, bus = this.sfx, pan = 0, attack = 0.01 }) {
    const o = this.ctx.createOscillator();
    o.type = type;
    o.frequency.setValueAtTime(freq, at);
    if (glideTo) o.frequency.exponentialRampToValueAtTime(glideTo, at + dur);
    const g = this._gain(0);
    g.gain.setValueAtTime(0, at);
    g.gain.linearRampToValueAtTime(vel, at + attack);
    g.gain.setTargetAtTime(0, at + dur * 0.6, dur * 0.3);
    const p = this.ctx.createStereoPanner();
    p.pan.value = pan;
    o.connect(g).connect(p).connect(bus);
    o.start(at);
    o.stop(at + dur * 2.5 + 0.1);
    this._track([o], at + dur * 2.5, g);
  }

  _chirp(at, kind) {
    const bus = this.L.robotPan;
    const v = 0.07;
    const seq = {
      boot: [[660, 990, 0.09], [990, 1320, 0.09], [1320, 1760, 0.18]],
      curious: [[880, 1100, 0.12], [1100, 1500, 0.16]],
      notice: [[700, 1250, 0.22]],
      happy: [[1050, 1320, 0.1], [1320, 1760, 0.16]],
      sad: [[1100, 520, 0.6]],
      joy: [[880, 1175, 0.08], [1175, 1480, 0.08], [1480, 1975, 0.2]],
    }[kind];
    if (kind === 'click') {
      this._noiseBurst(at, { dur: 0.02, vel: 0.25, freq: 4000, q: 2, bus });
      return;
    }
    if (kind === 'boot') this._noiseBurst(at - 0.3, { dur: 0.5, vel: 0.06, type: 'lowpass', freq: 200, sweepTo: 3000, bus });
    let t = at;
    for (const [f0, f1, d] of seq) {
      this._tone(t, f0, { glideTo: f1, dur: d, vel: v, type: 'sine', bus });
      this._tone(t, f0 * 2, { glideTo: f1 * 2, dur: d, vel: v * 0.15, type: 'triangle', bus });
      t += d * 0.9;
    }
  }

  _schedule(ev, at, offset = 0) {
    const ctx = this.ctx;
    if (at < ctx.currentTime) at = ctx.currentTime + 0.01;
    switch (ev.type) {
      case 'piano': if (!this.useScoreAsset) this._piano(at, ev, offset); break;
      case 'strings': case 'brass': case 'choir': if (!this.useScoreAsset) this._ensemble(at, ev, offset, ev.type); break;
      case 'timpani': if (!this.useScoreAsset) this._timpani(at, ev); break;
      case 'musicbox': this._musicBox(at, ev); break;
      case 'pulse':
        if (!this.useScoreAsset) {
          this._tone(at, 55, { dur: 0.18, vel: ev.vel * 0.3, glideTo: 42, bus: this.music, attack: 0.005 });
          this._tone(at + 0.22, 52, { dur: 0.16, vel: ev.vel * 0.2, glideTo: 40, bus: this.music, attack: 0.005 });
        }
        break;
      case 'thunder': {
        this._noiseBurst(at, { dur: 3.5, vel: 0.55 * ev.vel, type: 'lowpass', freq: 900, sweepTo: 70, buffer: 'brown', attack: 0.05, release: 1.6 });
        this._noiseBurst(at + 0.4, { dur: 2.5, vel: 0.3 * ev.vel, type: 'lowpass', freq: 400, sweepTo: 60, buffer: 'brown', attack: 0.3, release: 1.4 });
        break;
      }
      case 'clank': {
        [220, 563, 891, 1287, 1730].forEach((f, i) => this._tone(at + i * 0.004, f * (0.9 + Math.random() * 0.2), { dur: 1.2 - i * 0.15, vel: ev.vel * 0.05 / (i + 1), type: 'sine', pan: -0.6 }));
        this._noiseBurst(at, { dur: 0.15, vel: ev.vel * 0.08, freq: 1500, q: 1 });
        break;
      }
      case 'groan': {
        const o = ctx.createOscillator();
        o.type = 'sawtooth';
        o.frequency.setValueAtTime(38, at);
        o.frequency.linearRampToValueAtTime(52, at + 2.2);
        o.frequency.linearRampToValueAtTime(41, at + 3.4);
        const f = this._filter('lowpass', 160, 4);
        const g = this._gain(0);
        g.gain.setValueAtTime(0, at);
        g.gain.linearRampToValueAtTime(ev.vel * 0.12, at + 1.0);
        g.gain.setTargetAtTime(0, at + 2.6, 0.6);
        const p = ctx.createStereoPanner();
        p.pan.value = 0.5;
        o.connect(f).connect(g).connect(p).connect(this.sfx);
        o.start(at); o.stop(at + 5);
        this._track([o], at + 5, g);
        break;
      }
      case 'chirp': this._chirp(at, ev.kind); break;
      case 'crackle':
        for (let i = 0; i < 9; i++) this._noiseBurst(at + i * 0.07 + Math.random() * 0.03, { dur: 0.03, vel: ev.vel * (0.1 + Math.random() * 0.15), freq: 2500 + Math.random() * 3000, q: 1.5 });
        break;
      case 'static':
        this._noiseBurst(at, { dur: ev.dur, vel: ev.vel * 0.12, freq: 3200, q: 0.4, attack: 0.05, release: ev.dur * 0.4 });
        for (let i = 0; i < 12; i++) this._noiseBurst(at + Math.random() * ev.dur, { dur: 0.02, vel: ev.vel * 0.18, freq: 5000, q: 1 });
        break;
      case 'swell':
        this._noiseBurst(at, { dur: ev.dur, vel: ev.vel * 0.06, type: 'bandpass', freq: 300, sweepTo: 2400, q: 0.5, attack: 1.5, release: 2 });
        break;
      case 'bird': {
        const r = (k) => { const x = Math.sin(ev.seed * 91.7 + k * 13.1) * 43758.5; return x - Math.floor(x); };
        const base = 2600 + r(1) * 2200;
        const n = 2 + Math.floor(r(2) * 4);
        const pan = r(3) * 1.6 - 0.8;
        for (let i = 0; i < n; i++) {
          const t = at + i * (0.07 + r(i + 4) * 0.06);
          const f0 = base * (0.85 + r(i + 9) * 0.4);
          this._tone(t, f0, { glideTo: f0 * (r(i + 14) > 0.5 ? 1.35 : 0.7), dur: 0.05 + r(i + 20) * 0.05, vel: ev.vel * 0.06, pan, attack: 0.004 });
        }
        break;
      }
      default: break;
    }
  }

  // Begin or continue the synchronized score from film time t.
  _seek(t) {
    this._releaseAll();
    this.cursor = 0;
    while (this.cursor < this.events.length && this.events[this.cursor].t < t) this.cursor++;
    // Resume held chords mid-way.
    for (let i = 0; i < this.cursor; i++) {
      const ev = this.events[i];
      if (SUSTAINED.has(ev.type) && ev.t + ev.dur > t + 0.3) this._schedule(ev, this.ctx.currentTime + 0.02, t - ev.t);
    }
    if (this.useScoreAsset && this.scoreBuffer) {
      const s = this.ctx.createBufferSource();
      s.buffer = this.scoreBuffer;
      s.connect(this.music);
      s.start(this.ctx.currentTime + 0.02, Math.min(t, this.scoreBuffer.duration - 0.01));
      this.scoreSource = s;
    }
  }

  stopFilm() {
    if (!this.built) return;
    this.filmActive = false;
    this._releaseAll(0.8);
    this.lastT = null;
  }

  // Per-frame update. t: film time; playing: whether the film clock runs.
  // mix: { altitude, rain, wind, dawn, neonProximity, robotPan, robotGain,
  //        robotSpeed, headSpeed, holo, holoGlitch, sign0, ambienceOnly }
  update(t, playing, dt, mix) {
    if (!this.built || this.ctx.state !== 'running') return;
    const now = this.ctx.currentTime;
    const L = this.L;
    const set = (param, v, tc = 0.12) => param.setTargetAtTime(v, now, tc);

    // Continuous layers.
    const alt = clamp(mix.altitude / 120);
    const street = 1 - alt;
    set(L.rainHi.gain, mix.rain * lerp(0.05, 0.022, alt));
    set(L.rainLo.gain, mix.rain * lerp(0.2, 0.06, alt));
    set(L.wind.gain, (0.012 + mix.wind * 0.03) * (0.4 + alt * 1.4));
    L.windFilter.frequency.setTargetAtTime(380 + Math.sin(now * 0.23) * 160 + alt * 400, now, 0.5);
    set(L.rumble.gain, 0.05 * (1 - mix.dawn * 0.5));
    set(L.buzz.gain, mix.neonProximity * 0.012 * street);
    set(L.holo.gain, mix.holo * 0.02);

    if (mix.ambienceOnly) {
      set(this.music.gain, 1.0, 0.5);
      set(L.drone.gain, 0.25, 1.5);
      set(L.motor.gain, 0);
      set(L.servo.gain, 0);
      return;
    }
    set(L.drone.gain, this.useScoreAsset ? 0 : envelope(DRONE, t) * 0.5, 0.8);
    set(this.music.gain, this.useScoreAsset ? 1 : envelope(DYNAMICS, t) * 1.3, 0.4);
    L.robotPan.pan.setTargetAtTime(clamp(mix.robotPan, -0.9, 0.9), now, 0.05);
    const speed = clamp(mix.robotSpeed, 0, 2);
    const headSpeed = clamp(mix.headSpeed, 0, 3);
    set(L.motor.gain, clamp(speed) * 0.05 * mix.robotGain, 0.05);
    L.motorOsc.frequency.setTargetAtTime(70 + speed * 70, now, 0.08);
    set(L.servo.gain, clamp(headSpeed * 0.4) * 0.025 * mix.robotGain, 0.03);
    L.servoOsc.frequency.setTargetAtTime(600 + headSpeed * 500, now, 0.05);
    // The tape dies with the recording: pitch sags as it stops.
    this.tape.offset.setTargetAtTime(t > 74 ? -950 * smoothstep(74, 77, t) : 0, now, 0.05);

    // Neon crackle when the repair sign stutters back on.
    if (mix.sign0 > 0.5 && this.prevSign < 0.5 && mix.neonProximity > 0.15) {
      this._noiseBurst(now + 0.01, { dur: 0.04, vel: 0.12 * mix.neonProximity, freq: 3500, q: 1.2 });
    }
    this.prevSign = mix.sign0;

    // Rain drips nearby at street level.
    if (mix.rain > 0.2 && street > 0.5 && Math.random() < dt * 9 * mix.rain) {
      const f = 1800 + Math.random() * 3200;
      this._tone(now + Math.random() * 0.05, f, { glideTo: f * 0.75, dur: 0.035, vel: 0.012 + Math.random() * 0.02, pan: Math.random() * 1.8 - 0.9, attack: 0.002 });
    }

    if (!playing) { this.lastT = t; return; }
    if (!this.filmActive) { this.filmActive = true; this.lastT = null; }
    // Detect seeks and (re)start in sync.
    if (this.lastT === null || Math.abs(t - (this.lastT + dt)) > 0.3 || t < this.lastT - 0.01) this._seek(t);
    this.lastT = t;
    const horizon = t + 0.3;
    while (this.cursor < this.events.length && this.events[this.cursor].t <= horizon) {
      const ev = this.events[this.cursor++];
      this._schedule(ev, now + (ev.t - t));
    }
    // Forget finished voices.
    for (const v of this.voices) if (v.stopAt < now) this.voices.delete(v);
  }
}
