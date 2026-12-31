// THE LAST LIGHT: entry point.
//
// Owns the renderer, the clock and the modes (opening screen, film, Director
// Mode, end screen) and keeps camera, world, post-processing, audio and
// interface in step with one film time.
import * as THREE from 'three';
import { clamp, lerp, smoothstep, ease, nextFrame } from './core/util.js';
import { installHeightFog } from './core/fog.js';
import { Post } from './core/post.js';
import { World, HERO_SIGNS } from './world/world.js';
import { HERO_SIGN_ON } from './world/street.js';
import { LAYER_NO_REFLECT } from './world/reflection.js';
import { Film, DURATION, CHAPTERS } from './cinema/film.js';
import { Director, VIEWPOINTS } from './cinema/director.js';
import { AudioEngine } from './audio/audio.js';
import { UI } from './ui/ui.js';

const LETTERBOX = 2.39;
const params = new URLSearchParams(location.search);

const state = {
  mode: 'loading', // loading | intro | film | director | end
  t: 0, // film time
  time: 0, // wall-clock time for ambient animation
  playing: false,
  scrubbing: false,
  letterbox: 0,
  dip: null, // { t, dur, at, action, done }
  blend: null, // director -> film camera hand-back
  endT: 0,
  soundOn: false,
  volume: 0.8,
  muted: false,
};

let renderer, post, world, film, director, audio, ui, camera;
const camQuat = new THREE.Quaternion();
const tmpV = new THREE.Vector3();
const bufferSize = new THREE.Vector2();
const focusPoint = new THREE.Vector3();
const shadowTint = new THREE.Vector3();
const highlightTint = new THREE.Vector3();
const raysColor = new THREE.Color();
const debugOverride = {};

// ---------------------------------------------------------------------------
async function boot() {
  ui = new UI({
    chapters: CHAPTERS,
    duration: DURATION,
    viewpoints: VIEWPOINTS,
    handlers: {
      onStart: () => startFilm(),
      onExplore: () => explore(),
      onSoundToggle: () => toggleSound(),
      onPlayPause: () => togglePlay(),
      onScrub: (t) => scrub(t),
      onScrubEnd: (t) => scrubEnd(t),
      onStep: (d) => seek(state.t + d),
      onChapter: (i) => jumpTo(CHAPTERS[i].start + (i === 0 ? 0 : 0.01)),
      onVolume: (v) => setVolume(v),
      onMute: () => toggleMute(),
      onDirector: () => (state.mode === 'director' ? returnToFilm() : enterDirector()),
      onViewpoint: (i) => selectViewpoint(i),
      onReset: () => director.reset(state.t),
      onReturn: () => returnToFilm(),
      onFullscreen: () => toggleFullscreen(),
      onAgain: () => restart(),
      onEndDirector: () => enterDirector(0),
    },
  });

  const canvas = document.getElementById('stage');
  try {
    renderer = new THREE.WebGLRenderer({ canvas, antialias: false, powerPreference: 'high-performance', stencil: false });
    if (!renderer.capabilities.isWebGL2) throw new Error('WebGL 2 required');
  } catch (e) {
    console.error(e);
    ui.showError();
    return;
  }
  renderer.setPixelRatio(pixelRatio());
  renderer.setSize(innerWidth, innerHeight, false);
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.NoToneMapping;
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFShadowMap;
  renderer.shadowMap.autoUpdate = false;

  const quality = params.get('q') === 'low' ? 'low' : 'high';
  installHeightFog();
  // The neon signs are drawn with the UI typeface: wait for it, briefly.
  ui.progress(0.02, 'Preparing the city');
  await Promise.race([
    document.fonts ? Promise.all([document.fonts.load('600 64px Jost'), document.fonts.load('500 64px Jost')]) : Promise.resolve(),
    new Promise((r) => setTimeout(r, 2500)),
  ]).catch(() => {});

  camera = new THREE.PerspectiveCamera(40, innerWidth / innerHeight, 0.1, 9000);
  camera.layers.enable(LAYER_NO_REFLECT); // the street, rain and light beams: seen, but not mirrored
  post = new Post(renderer, { quality });
  world = new World(renderer, { quality });
  await world.build((p, msg) => ui.progress(p, msg));

  film = new Film();
  audio = new AudioEngine();
  audio.setVolume(state.volume);
  director = new Director(canvas, {
    getRobot: () => ({ head: world.robot.state.headWorld, yaw: world.robot.root.rotation.y, ground: world.robot.state.pos.y }),
    onSeek: (t, duration) => dipTo(t, duration),
  });

  resize();
  addEventListener('resize', resize);
  document.addEventListener('visibilitychange', onVisibility);
  addEventListener('keydown', onKey);

  // Compile every shader and warm the caches at three moments of the film.
  ui.progress(0.9, 'Compiling light');
  for (const t of [70, 106, 4]) {
    state.t = t;
    frame(0.016, true);
    await nextFrame();
  }
  try { await renderer.compileAsync(world.scene, camera); } catch { /* optional */ }
  ui.progress(1, 'Ready');
  await nextFrame();

  state.t = 1.5;
  setMode('intro');
  if (params.has('autoplay')) startFilm();
  if (params.has('t')) gotoTime(parseFloat(params.get('t')), true);
  // When the page is reloaded for a new version, come back to the same moment.
  const hot = window.claude?.hot;
  hot?.snapshot?.(() => ({ t: state.t, mode: state.mode }));
  const restore = (d) => {
    if (d && typeof d.t === 'number' && ['film', 'director', 'end'].includes(d.mode)) gotoTime(d.t, false);
  };
  if (hot?.ready) hot.ready(restore);
  else restore(hot?.data);

  exposeDebug();
  let last = performance.now();
  const loop = (now) => {
    const raw = Math.max(0, (now - last) / 1000);
    const dt = Math.min(0.05, raw);
    last = now;
    frame(dt);
    adaptQuality(raw);
    requestAnimationFrame(loop);
  };
  requestAnimationFrame(loop);
}

// ---------------------------------------------------------------------------
// Modes and transport.
function setMode(mode) {
  state.mode = mode;
  ui.setMode(mode);
  ui.setPlaying(state.playing);
}

async function ensureAudio() {
  if (state.muted && state.soundOn) return;
  try {
    await audio.init();
    state.soundOn = !!audio.ready;
    ui.setSound(state.soundOn);
  } catch (e) {
    console.warn('[audio] unavailable:', e);
  }
}

function toggleSound() {
  if (!audio.ready) { ensureAudio(); return; }
  setMuted(!state.muted);
  ui.setSound(!state.muted);
}

function startFilm() {
  ensureAudio();
  if (state.mode === 'film') return;
  dip(0.9, () => {
    state.t = 0;
    state.playing = true;
    state.letterbox = 1;
    setMode('film');
  }, { holdBlack: true });
}

function explore() {
  ensureAudio();
  dip(0.9, () => {
    state.t = 0;
    state.playing = true;
    setMode('film');
    enterDirector(0, true);
  });
}

function restart() {
  ensureAudio();
  dip(0.9, () => {
    state.t = 0;
    state.playing = true;
    setMode('film');
  }, { holdBlack: true });
}

function togglePlay() {
  if (state.mode !== 'film' && state.mode !== 'director') return;
  if (!state.playing && state.t >= DURATION - 0.05) { restart(); return; }
  state.playing = !state.playing;
  if (!state.playing) audio.stopFilm();
  ui.setPlaying(state.playing);
}

function seek(t) {
  state.t = clamp(t, 0, DURATION - 0.01);
  if (state.mode === 'end') setMode('film');
}

function jumpTo(t) {
  if (state.mode === 'director') { seek(t); return; }
  dip(0.7, () => seek(t));
}

function scrub(t) {
  if (!state.scrubbing) {
    state.scrubbing = true;
    audio.stopFilm();
  }
  seek(t);
}

function scrubEnd(t) {
  seek(t);
  state.scrubbing = false;
}

// Jump straight into the film at t (deep links and automated checks).
function gotoTime(t, play = false) {
  state.dip = null;
  state.blend = null;
  if (state.mode === 'director') director.exit();
  state.t = clamp(t, 0, DURATION - 0.01);
  state.playing = play;
  state.letterbox = 1;
  setMode('film');
}

// Fade through black around an action (a cut).
function dip(dur, action, { holdBlack = false } = {}) {
  state.dip = { t: 0, dur, action, done: false, holdBlack };
}

function dipTo(t, duration) {
  state.dip = { t: 0, dur: Math.max(0.8, duration * 0.8), action: () => seek(t), done: false, soft: true };
}

function dipAmount() {
  const d = state.dip;
  if (!d) return 0;
  const u = clamp(d.t / d.dur);
  if (d.holdBlack) return u < 0.5 ? ease.inOutSine(u * 2) : 1; // the film fades itself in
  const k = Math.sin(Math.PI * u);
  return d.soft ? Math.min(1, k * 1.25) : k;
}

function enterDirector(viewIndex = null, immediate = false) {
  ensureAudio();
  if (state.mode !== 'film' && state.mode !== 'end' && state.mode !== 'director') return;
  if (state.mode === 'end') { state.t = DURATION - 0.01; }
  director.enter(camera.position, camera.quaternion, film.camera.fov);
  setMode('director');
  if (immediate && viewIndex !== null) {
    director.select(viewIndex, state.t);
    director.transition.duration = 0.001;
  } else if (viewIndex !== null) director.select(viewIndex, state.t);
  ui.setViewpoint(director.view);
}

function selectViewpoint(i) {
  if (state.mode !== 'director') enterDirector(i);
  else director.select(i, state.t);
  ui.setViewpoint(i);
}

function returnToFilm() {
  if (state.mode !== 'director') return;
  director.exit();
  if (state.t >= DURATION - 0.5) { restart(); return; }
  state.blend = { t: 0, dur: 1.8, pos: camera.position.clone(), quat: camera.quaternion.clone(), fov: director.fov };
  state.playing = true;
  setMode('film');
}

function setVolume(v) {
  state.volume = v;
  audio.setVolume(v);
  if (v > 0 && state.muted) setMuted(false);
  ensureAudio();
  ui.setVolume(state.volume, state.muted);
}

function setMuted(m) {
  state.muted = m;
  audio.setMuted(m);
  ui.setVolume(state.volume, m);
  ui.setSound(audio.ready && !m);
}

function toggleMute() {
  if (!audio.ready) { ensureAudio(); setMuted(false); return; }
  setMuted(!state.muted);
}

function toggleFullscreen() {
  try {
    if (document.fullscreenElement) document.exitFullscreen?.()?.catch?.(() => {});
    else document.documentElement.requestFullscreen?.()?.catch?.(() => {});
  } catch { /* not allowed here */ }
}

function onVisibility() {
  if (!audio?.ready) return;
  if (document.hidden) audio.pause();
  else audio.resume();
}

function onKey(e) {
  if (e.target.closest?.('input, textarea, select')) return;
  if (e.metaKey || e.ctrlKey || e.altKey) return;
  const inDirector = state.mode === 'director';
  switch (e.code) {
    case 'Space':
      if (e.target.closest?.('button')) return;
      e.preventDefault();
      if (state.mode === 'intro') startFilm();
      else if (state.mode === 'end') restart();
      else togglePlay();
      break;
    case 'ArrowLeft': if (!inDirector && state.mode === 'film') { e.preventDefault(); seek(state.t - 5); } break;
    case 'ArrowRight': if (!inDirector && state.mode === 'film') { e.preventDefault(); seek(state.t + 5); } break;
    case 'KeyM': toggleMute(); break;
    case 'KeyF': toggleFullscreen(); break;
    case 'KeyD': if (!inDirector) enterDirector(); break;
    case 'KeyR': if (inDirector) director.reset(state.t); break;
    case 'Escape': case 'KeyC': if (inDirector) returnToFilm(); break;
    default:
      if (/^Digit[1-6]$/.test(e.code) && (state.mode === 'film' || inDirector || state.mode === 'end')) {
        selectViewpoint(Number(e.code.slice(5)) - 1);
      }
  }
}

// ---------------------------------------------------------------------------
// Sharp on high-density screens, but within a pixel budget the GPU can fill.
function pixelRatio() {
  const budget = 2.4e6;
  return Math.max(0.5, Math.min(devicePixelRatio || 1, 1.5, Math.sqrt(budget / (innerWidth * innerHeight))));
}

function resize() {
  const w = innerWidth, h = innerHeight;
  renderer.setPixelRatio(pixelRatio());
  renderer.setSize(w, h, false);
  camera.aspect = w / h;
  camera.updateProjectionMatrix();
  const db = renderer.getDrawingBufferSize(bufferSize);
  post.setSize(db.x, db.y);
  world.setSize(Math.round(db.x * post.renderScale), Math.round(db.y * post.renderScale));
}

// Hold the frame rate by trading resolution: quick to step down when the
// picture stutters, slow and cautious to step back up.
const perf = { acc: 0, n: 0, cool: 4, slow: 0, fast: 0 };
function adaptQuality(rawDt) {
  if (params.has('fixed') || rawDt <= 0) return;
  perf.cool -= rawDt;
  if (perf.cool > 0 || state.dip || document.hidden) { perf.acc = 0; perf.n = 0; return; }
  perf.acc += Math.min(rawDt, 0.25); perf.n++;
  if (perf.acc < 2) return;
  const avg = perf.acc / perf.n;
  perf.acc = 0; perf.n = 0;
  perf.slow = avg > 1 / 44 ? perf.slow + 1 : 0;
  perf.fast = avg < 1 / 57 ? perf.fast + 1 : 0;
  let s = post.renderScale;
  if (perf.slow >= 2) s = Math.max(0.6, s - (avg > 1 / 30 ? 0.15 : 0.08));
  else if (perf.fast >= 4 && s < 1) s = Math.min(1, s + 0.05);
  if (s !== post.renderScale) {
    post.setRenderScale(s);
    resize();
    perf.cool = 2;
    perf.slow = perf.fast = 0;
  }
}

// Letterbox-aware lens: the shot's field of view fills the 2.39:1 frame.
function lensFov(fovVisible) {
  const aspect = camera.aspect;
  const visible = lerp(1, Math.min(1, aspect / LETTERBOX), state.letterbox);
  const full = 2 * Math.atan(Math.tan(THREE.MathUtils.degToRad(fovVisible) / 2) / visible);
  return Math.min(THREE.MathUtils.radToDeg(full), 100);
}

function introCamera(time) {
  const a = 0.75 + time * 0.011;
  camera.position.set(Math.cos(a) * 420, 250 + Math.sin(time * 0.05) * 12, -200 + Math.sin(a) * 420);
  camera.lookAt(0, 30, -260);
  return { fov: 42, focus: 300, aperture: 0 };
}

// ---------------------------------------------------------------------------
function frame(dt, warmup = false) {
  state.time += dt;
  const d = state.dip;
  if (d) {
    d.t += dt;
    if (!d.done && d.t >= d.dur * 0.5) { d.done = true; d.action(); }
    if (d.t >= d.dur) state.dip = null;
  }
  const mode = state.mode;
  const filmRuns = state.playing && !state.scrubbing && (mode === 'film' || mode === 'director') && !(d && !d.done);
  if (filmRuns) state.t = Math.min(DURATION, state.t + dt);
  if (mode === 'film' && state.t >= DURATION) {
    state.playing = false;
    state.endT = 0;
    setMode('end');
  }

  const t = state.t;
  film.evaluate(t, state.time);
  const fc = film.camera;
  const w = film.world;
  // A cut gets fresh shadows on its first frame.
  if (fc.shot !== state.lastShot || warmup || mode !== state.lastMode) {
    world.forceShadow = true;
    state.lastShot = fc.shot;
    state.lastMode = mode;
  }

  // Letterbox: full frame on the opening screen and in Director Mode.
  const lbGoal = mode === 'film' || mode === 'end' ? 1 : 0;
  state.letterbox = lerp(state.letterbox, lbGoal, 1 - Math.exp(-dt * 3));

  let lens;
  if (mode === 'intro' || mode === 'loading') {
    lens = introCamera(state.time);
    if (warmup) {
      camera.position.copy(fc.pos);
      camera.lookAt(fc.target);
      lens = fc;
    }
  } else if (mode === 'director') {
    director.update(dt, t);
    camera.position.copy(director.pos);
    camera.quaternion.copy(director.quat);
    lens = { fov: director.fov, focus: director.focus, aperture: director.aperture };
  } else {
    camera.position.copy(fc.pos);
    camera.up.set(0, 1, 0);
    camera.lookAt(fc.target);
    camera.rotateZ(fc.roll);
    lens = fc;
    if (mode === 'end') {
      // Hold the last frame of the film.
      state.endT += dt;
    }
    const b = state.blend;
    if (b) {
      b.t += dt;
      const u = ease.inOutCubic(clamp(b.t / b.dur));
      camQuat.copy(camera.quaternion);
      camera.position.lerpVectors(b.pos, camera.position, u);
      camera.quaternion.copy(b.quat).slerp(camQuat, u);
      lens = { fov: lerp(b.fov, fc.fov, u), focus: fc.focus, aperture: fc.aperture * u };
      if (b.t >= b.dur) state.blend = null;
    }
  }
  camera.fov = lensFov(lens.fov);
  camera.near = clamp(camera.position.y * 0.006, 0.06, 1.0);
  camera.updateProjectionMatrix();
  camera.updateMatrixWorld();

  // Where the atmosphere should frame its shadows.
  camera.getWorldDirection(tmpV);
  focusPoint.copy(camera.position).addScaledVector(tmpV, clamp(lens.focus ?? 20, 4, 40));

  const a = world.update(t, w, state.time, dt, camera, focusPoint);

  // Picture.
  let fade = 0;
  if (mode === 'film') fade = w.fade;
  if (mode === 'end') fade = lerp(1, 0.55, smoothstep(0.5, 4.5, state.endT));
  fade = Math.max(fade, dipAmount());
  const dawn = a.dawn;
  const g = w.grade;
  shadowTint.fromArray(g.shadowTint);
  highlightTint.fromArray(g.highlightTint);
  raysColor.copy(a.sunColor);
  world.render(post, camera, {
    bloomThreshold: lerp(0.9, 1.15, dawn),
    bloom: g.bloom,
    streak: lerp(0.22, 0.08, dawn),
    rays: smoothstep(0.35, 0.9, dawn) * (0.35 + 0.65 * a.cloudOpen) * 1.1,
    sunDir: a.sunDir,
    raysColor,
    focus: lens.focus,
    aperture: lens.aperture,
    maxBlur: 14,
    exposure: a.exposure,
    saturation: g.saturation,
    contrast: g.contrast,
    shadowTint,
    highlightTint,
    vignette: g.vignette,
    grain: lerp(0.04, 0.03, dawn),
    aberration: 1,
    letterbox: state.letterbox,
    fade,
    flash: w.lightning * 0.1 * (1 - dawn),
    time: state.time,
    ...debugOverride,
  });

  if (warmup) return;
  ui.setTime(t);
  ui.setPlaying(state.playing);
  ui.setTitle(mode === 'film' || mode === 'end' ? w.title * (1 - dipAmount()) : 0);
  updateAudio(t, dt, mode, a, w);
}

function updateAudio(t, dt, mode, a, w) {
  if (!audio.ready) return;
  const cam = camera.position;
  // Neon hum grows near the hero signs.
  let neon = 0;
  for (const h of HERO_SIGNS) {
    const dd = cam.distanceTo(h.pos);
    neon = Math.max(neon, Math.exp(-dd / 9) * HERO_SIGN_ON[h.index]);
  }
  neon *= a.neon;
  // The robot in the stereo field.
  const r = world.robot.state;
  tmpV.copy(r.headWorld).applyMatrix4(camera.matrixWorldInverse);
  const rd = Math.max(0.3, tmpV.length());
  const robotGain = clamp(Math.exp(-(rd - 1) / 7));
  const holo = world.holo.state.vis * clamp(Math.exp(-cam.distanceTo(world.holo.light.position) / 14));
  const storyRuns = state.playing && !state.scrubbing && (mode === 'film' || mode === 'director') && t < DURATION;
  audio.update(t, storyRuns, dt, {
    altitude: cam.y,
    rain: w.rain,
    wind: w.wind,
    dawn: a.dawn,
    neonProximity: neon,
    robotPan: tmpV.x / rd,
    robotGain,
    robotSpeed: storyRuns ? r.speed : 0,
    headSpeed: storyRuns ? r.headSpeed : 0,
    holo,
    sign0: HERO_SIGN_ON[0],
    ambienceOnly: mode === 'intro' || mode === 'end',
  });
}

// ---------------------------------------------------------------------------
// A small handle for automated checks and the curious.
function exposeDebug() {
  window.__film = {
    get t() { return state.t; },
    get mode() { return state.mode; },
    get playing() { return state.playing; },
    get audioState() { return audio.ctx ? audio.ctx.state : 'none'; },
    get audioVoices() { return audio.voices.size; },
    get audioMaster() { return audio.master ? audio.master.gain.value : null; },
    get renderScale() { return post.renderScale; },
    start: startFilm,
    explore,
    seek: (t) => { seek(t); },
    goto: gotoTime,
    play: () => { if (!state.playing) togglePlay(); },
    pause: () => { if (state.playing) togglePlay(); },
    director: enterDirector,
    view: selectViewpoint,
    back: returnToFilm,
    mute: toggleMute,
    volume: setVolume,
    step: (dt, n = 1) => { for (let i = 0; i < n; i++) frame(dt); },
    info: () => ({ ...renderer.info.render, programs: renderer.info.programs?.length, textures: renderer.info.memory.textures, geometries: renderer.info.memory.geometries }),
    state,
    world: () => world,
    dir: () => director,
    audio: () => audio,
    override: debugOverride,
  };
  window.__ready = true;
}

boot().catch((e) => {
  console.error(e);
  ui?.showError();
});
