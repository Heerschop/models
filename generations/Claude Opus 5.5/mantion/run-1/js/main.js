// The Hollowmere Requiem: boot, chapters, camera, interface and the frame loop.
import * as THREE from 'three';
import { Post, GRADE0 } from './post.js';
import { Sound } from './audio.js';
import * as K from './kit.js';
import gate from './sets/gate.js';
import hall from './sets/hall.js';
import gallery from './sets/gallery.js';
import ballroom from './sets/ballroom.js';
import nursery from './sets/nursery.js';
import dawn from './sets/dawn.js';

const $ = (s) => document.querySelector(s);
const Q = new URLSearchParams(location.search);
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
const sleep = (ms) => new Promise(r => setTimeout(r, ms));

const ui = { intro: $('#intro'), bar: $('#bar i'), ltxt: $('#ltxt'), enter: $('#enter'), card: $('#card'), num: $('#num'), ttl: $('#ttl'), line: $('#line'), dots: $('#dots'), snd: $('#snd'), fs: $('#fs'), hint: $('#hint'), end: $('#end'), again: $('#again'), hud: $('#hud') };
const progress = (f, txt) => { ui.bar.style.width = `${Math.round(f * 100)}%`; if (txt) ui.ltxt.textContent = txt; };
const fail = (msg) => { ui.ltxt.textContent = msg; ui.bar.parentElement.hidden = true; };

let renderer;
try { renderer = new THREE.WebGLRenderer({ canvas: $('#gl'), antialias: false, powerPreference: 'high-performance', stencil: false }); }
catch (e) { fail('This house needs WebGL 2. Please open it in a recent desktop browser.'); throw e; }
renderer.autoClear = false;
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFSoftShadowMap;
renderer.toneMapping = THREE.NoToneMapping;
renderer.setClearColor(0x000000, 1);

const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(50, 1, 0.05, 1400);
const post = new Post(renderer);
const sound = new Sound();
const wisp = K.makeWisp(); scene.add(wisp.group);
const fxs = { glitch: 0, shake: 0, flash: 0 };
const ctx = {
  scene, camera, renderer, post, sound, wisp, reduce,
  fx: {
    glitch: (v = 1) => { fxs.glitch = Math.max(fxs.glitch, reduce ? v * 0.3 : v); },
    shake: (v = 1) => { fxs.shake = Math.max(fxs.shake, reduce ? v * 0.15 : v); },
    flash: (v = 1) => { fxs.flash = Math.max(fxs.flash, reduce ? v * 0.3 : v); },
  },
};

// ---------- sizing ----------
const baseDPR = Math.min(window.devicePixelRatio || 1, 1.75);
let dyn = Q.has('lo') ? 0.6 : 1;
const dbs = new THREE.Vector2();
function pscale() { K.PSCALE.value = dbs.y / (2 * Math.tan(THREE.MathUtils.degToRad(camera.fov) / 2)); }
function resize() {
  const w = window.innerWidth, h = window.innerHeight;
  renderer.setPixelRatio(baseDPR * dyn); renderer.setSize(w, h, false);
  renderer.getDrawingBufferSize(dbs); post.setSize(dbs.x, dbs.y);
  camera.aspect = w / h; camera.updateProjectionMatrix(); pscale();
}
window.addEventListener('resize', resize);
resize();

// ---------- chapters ----------
const chapters = [];
const ROMAN = ['I', 'II', 'III', 'IV', 'V', 'VI'];
function show(ch) {
  for (const c of chapters) c.group.visible = c === ch;
  scene.fog = ch.fog || null; scene.environment = ch.env || null;
}

async function build() {
  const list = [gate, hall, gallery, ballroom, nursery, dawn];
  const names = ['Raising the gate', 'Sweeping the grand hall', 'Hanging the portraits', 'Waxing the ballroom floor', 'Making up Elinor\u2019s room', 'Waiting for morning'];
  const O = new THREE.Vector3();
  for (let i = 0; i < list.length; i++) {
    progress((i + 0.2) / (list.length + 1.5), names[i]);
    await sleep(30);
    const ch = await list[i](ctx, O);
    ch.index = i; ch.group.visible = false; scene.add(ch.group); chapters.push(ch);
  }
  progress(list.length / (list.length + 1.5), 'Lighting the candles');
  await sleep(30);
  const pm = new THREE.PMREMGenerator(renderer);
  const cubeRT = new THREE.WebGLCubeRenderTarget(256, { type: THREE.HalfFloatType });
  const cubeCam = new THREE.CubeCamera(0.1, 1000, cubeRT);
  scene.add(cubeCam);
  wisp.group.visible = false;
  for (const ch of chapters) {
    show(ch); scene.environment = null;
    ch.update(ch.envP ?? 0.3, 2, 0.016, ctx);
    cubeCam.position.copy(ch.envPos);
    renderer.autoClear = true; cubeCam.update(renderer, scene); renderer.autoClear = false;
    ch.env = pm.fromCubemap(cubeRT.texture).texture;
    await sleep(0);
  }
  scene.remove(cubeCam); cubeRT.dispose(); pm.dispose();
  wisp.group.visible = true;
  for (let i = 0; i < chapters.length; i++) {
    const ch = chapters[i]; show(ch);
    progress((list.length + 0.5 + i / chapters.length) / (list.length + 1.5), 'Opening the doors');
    const pose = ch.cam(0.05, 0); camera.position.copy(pose.pos); camera.lookAt(pose.look); camera.updateMatrixWorld();
    ch.update(0.05, 0, 0.016, ctx);
    renderer.compile(scene, camera); post.render(scene, camera);
    await sleep(0);
  }
}

// ---------- state ----------
let ci = 0, p = 0, started = false, playing = false, ended = false, trans = 1, hurry = 0, hold = false, t = 0, last = performance.now(), introFade = 1, resumeAt = 0;
const freeze = Q.has('still');
const grade = structuredClone(GRADE0);
const ptr = { x: 0, y: 0, sx: 0, sy: 0, tx0: 0, ty0: 0, px: 0, py: 0, touch: false };
let lineQ = [], lineShown = null, lineT = 0, nextLine = 0;

function card(ch) {
  ui.num.textContent = ROMAN[ch.index]; ui.ttl.textContent = ch.title;
  ui.card.classList.remove('on'); void ui.card.offsetWidth; ui.card.classList.add('on');
}
function dots() { [...ui.dots.children].forEach((b, i) => b.classList.toggle('on', i === ci)); }

function go(i, instant = false) {
  if (i < 0 || i >= chapters.length) return;
  if (!instant) post.capture();
  chapters[ci]?.exit?.(ctx);
  ci = i; p = 0; nextLine = 0; lineQ = []; lineShown = null; ui.line.classList.remove('on');
  const ch = chapters[ci]; show(ch); ch.enter?.(ctx);
  wisp.snap();
  trans = instant ? 1 : 0;
  post.u.uWhite.value = 0;
  sound.setChapter(i);
  if (started) card(ch);
  dots();
  ended = false; ui.end.hidden = true;
}

function finish() {
  playing = false; ended = true;
  ui.end.hidden = false; ui.end.classList.remove('on'); void ui.end.offsetWidth; ui.end.classList.add('on');
  ui.hud.classList.add('gone');
}

function begin() {
  if (started) return;
  sound.start();
  started = true; playing = true;
  ui.intro.classList.add('gone'); setTimeout(() => { ui.intro.hidden = true; }, 1800);
  document.body.classList.add('playing');
  go(resumeAt, true); introFade = 1;
  card(chapters[ci]);
  ui.hint.classList.add('on'); setTimeout(() => ui.hint.classList.remove('on'), 9000);
}

// ---------- input ----------
const cv = $('#gl');
window.addEventListener('pointermove', (e) => {
  if (e.pointerType === 'mouse') { ptr.x = e.clientX / innerWidth * 2 - 1; ptr.y = e.clientY / innerHeight * 2 - 1; }
  else if (ptr.touch) { ptr.x = THREE.MathUtils.clamp(ptr.tx0 + (e.clientX - ptr.px) / innerWidth * 2.4, -1, 1); ptr.y = THREE.MathUtils.clamp(ptr.ty0 + (e.clientY - ptr.py) / innerHeight * 2.4, -1, 1); }
});
cv.addEventListener('pointerdown', (e) => {
  if (e.button !== 0) return;
  if (e.pointerType !== 'mouse') { ptr.touch = true; ptr.px = e.clientX; ptr.py = e.clientY; ptr.tx0 = ptr.x; ptr.ty0 = ptr.y; }
  if (playing) hold = true;
});
const release = () => { hold = false; ptr.touch = false; };
window.addEventListener('pointerup', release); window.addEventListener('pointercancel', release); window.addEventListener('blur', release);
window.addEventListener('keydown', (e) => {
  if (e.target.closest?.('button') && (e.key === ' ' || e.key === 'Enter')) return;
  if (e.key === ' ') { e.preventDefault(); if (playing) hold = true; else if (!started && !ui.enter.hidden) begin(); }
  else if (e.key === 'ArrowRight' && started) go(Math.min(chapters.length - 1, ci + 1));
  else if (e.key === 'ArrowLeft' && started) go(Math.max(0, ci - 1));
  else if (e.key === 'm' || e.key === 'M') toggleMute();
  else if (e.key === 'f' || e.key === 'F') toggleFs();
});
window.addEventListener('keyup', (e) => { if (e.key === ' ') hold = false; });
function toggleMute() { sound.setMuted(!sound.muted); ui.snd.classList.toggle('off', sound.muted); ui.snd.setAttribute('aria-label', sound.muted ? 'Turn sound on' : 'Turn sound off'); }
function toggleFs() { try { if (document.fullscreenElement) document.exitFullscreen(); else document.documentElement.requestFullscreen?.().catch(() => {}); } catch (e) { /* not allowed here */ } }
ui.snd.addEventListener('click', toggleMute);
ui.fs.addEventListener('click', toggleFs);
ui.enter.addEventListener('click', begin);
ui.again.addEventListener('click', () => { ui.end.classList.remove('on'); ui.end.hidden = true; ui.hud.classList.remove('gone'); playing = true; go(0); });

// ---------- frame ----------
let acc = 0, frames = 0, cool = 3;
function blendGrade(target, k) {
  for (const key of Object.keys(grade)) {
    const a = grade[key], b = target[key] ?? GRADE0[key];
    if (Array.isArray(a)) for (let i = 0; i < 3; i++) a[i] += (b[i] - a[i]) * k; else grade[key] = a + (b - a) * k;
  }
}

function loop(now) {
  requestAnimationFrame(loop);
  const dt = Math.min(0.05, (now - last) / 1000); last = now; t += dt; K.TIME.value = t;
  const ch = chapters[ci]; if (!ch) return;

  hurry += ((hold ? 1 : 0) - hurry) * Math.min(1, dt * 2.2);
  if (playing && !freeze) {
    p += dt / ch.duration * (1 + hurry * 2.4);
    if (p >= 1) { p = 1; if (ci < chapters.length - 1) { go(ci + 1); return; } finish(); }
  }

  // camera
  const pose = ch.cam(p, t);
  ptr.sx += (ptr.x - ptr.sx) * Math.min(1, dt * 2.0); ptr.sy += (ptr.y - ptr.sy) * Math.min(1, dt * 2.0);
  camera.position.copy(pose.pos); camera.up.set(0, 1, 0); camera.lookAt(pose.look);
  const lr = (ch.look ?? 1) * (started ? 1 : 0.35);
  camera.rotateY(-ptr.sx * 0.45 * lr); camera.rotateX(-ptr.sy * 0.26 * lr);
  const hm = reduce ? 0.2 : 1;
  camera.rotateX(((Math.sin(t * 0.37) + Math.sin(t * 0.61 + 1.3)) * 0.004 + (started ? 0 : Math.sin(t * 0.13) * 0.02)) * hm);
  camera.rotateY(((Math.sin(t * 0.29 + 2) + Math.sin(t * 0.53)) * 0.004 + (started ? 0 : Math.sin(t * 0.09) * 0.05)) * hm);
  camera.rotateZ((pose.roll || 0) + Math.sin(t * 0.23) * 0.005 * hm);
  if (fxs.shake > 0.001) { camera.rotateX((Math.random() - 0.5) * 0.025 * fxs.shake); camera.rotateY((Math.random() - 0.5) * 0.025 * fxs.shake); fxs.shake *= Math.exp(-dt * 3.5); }
  const fov = (pose.fov || 50) + hurry * 6;
  if (Math.abs(camera.fov - fov) > 0.01) { camera.fov = fov; camera.updateProjectionMatrix(); pscale(); }
  camera.updateMatrixWorld();
  K.updateFrustum(camera);

  const o = ch.update(p, t, dt, ctx) || {};
  wisp.group.visible = started;
  wisp.update(camera, t, dt, ch.wisp?.(p, t, camera) || {});
  sound.update(dt, camera, hurry);

  // words
  if (started) {
    while (nextLine < ch.lines.length && p >= ch.lines[nextLine].at) lineQ.push(ch.lines[nextLine++]);
    if (!lineShown && lineQ.length) { lineShown = lineQ.shift(); ui.line.textContent = lineShown.text; ui.line.classList.toggle('letter', !!lineShown.letter); ui.line.classList.add('on'); lineT = 0; }
    if (lineShown) { lineT += dt; const holdT = Math.max(4.6, lineShown.text.length * 0.07 + 2); if (lineT > holdT) { ui.line.classList.remove('on'); if (lineT > holdT + 1.3) lineShown = null; } }
  }

  // post
  blendGrade({ ...GRADE0, ...ch.grade }, 1 - Math.exp(-dt * 1.4));
  post.grade(grade);
  if (trans < 1) { trans = Math.min(1, trans + dt / 3.4); }
  const e = trans * trans * (3 - 2 * trans);
  post.u.uTrans.value = e;
  if (started) introFade = Math.max(0, introFade - dt / 3.5); else introFade = Math.max(0.0, introFade - dt / 4);
  post.u.uFade.value = Math.max(introFade * introFade, o.fade || 0);
  post.u.uWhite.value = o.white || 0;
  post.u.uTime.value = t;
  post.u.uGlitch.value = fxs.glitch; fxs.glitch *= Math.exp(-dt * 5);
  post.u.uFlash.value = fxs.flash + (o.flash || 0); fxs.flash *= Math.exp(-dt * 6);
  post.render(scene, camera);

  // adaptive resolution
  acc += dt; frames++; cool -= dt;
  if (acc > 1.5) {
    const avg = acc / frames;
    if (cool <= 0 && !Q.has('lo')) {
      if (avg > 1 / 40 && dyn > 0.5) { dyn = Math.max(0.5, dyn - 0.12); resize(); cool = 2.5; }
      else if (avg < 1 / 57 && dyn < 1) { dyn = Math.min(1, dyn + 0.08); resize(); cool = 4; }
    }
    acc = 0; frames = 0;
  }
}

// ---------- boot ----------
const hot = window.claude?.hot;
hot?.snapshot?.(() => ({ ci }));

async function init(data = {}) {
  ROMAN.forEach((r, i) => { const b = document.createElement('button'); b.type = 'button'; b.setAttribute('aria-label', `Room ${r}`); b.addEventListener('click', () => { if (started) go(i); }); ui.dots.appendChild(b); });
  if (!renderer.capabilities.isWebGL2) { fail('This house needs WebGL 2. Please open it in a recent desktop browser.'); return; }
  try { await build(); }
  catch (e) { console.error(e); fail('The house would not open: ' + (e.message || e)); return; }
  chapters.forEach((c, i) => { ui.dots.children[i].setAttribute('aria-label', `${ROMAN[i]}. ${c.title}`); ui.dots.children[i].title = c.title; });
  resumeAt = Q.has('ch') ? Math.min(5, +Q.get('ch') | 0) : Math.min(5, data.ci | 0);
  show(chapters[0]); ci = 0;
  progress(1, '');
  ui.bar.parentElement.hidden = true; ui.ltxt.hidden = true;
  ui.enter.hidden = false; ui.enter.textContent = resumeAt > 0 && !Q.has('ch') ? 'Return to the house' : 'Enter';
  requestAnimationFrame((n) => { last = n; requestAnimationFrame(loop); });
  if (Q.has('ch')) { begin(); p = Q.has('p') ? +Q.get('p') : 0; introFade = 0; trans = 1; if (Q.has('nohud')) document.body.classList.add('nohud'); }
}
if (hot?.ready) hot.ready((d) => init(d || {})); else init(hot?.data ?? {});
