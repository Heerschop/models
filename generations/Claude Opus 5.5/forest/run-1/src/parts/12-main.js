// ───────────────────────────── main ─────────────────────────────
const $ = id => document.getElementById(id);
const showErr = e => { $('err').textContent += (e && (e.stack || e.message) || e) + '\n'; };
window.addEventListener('error', e => showErr(e.error || e.message));

const params = new URLSearchParams(location.search);
const START_T = parseFloat(params.get('t') || '0');
const STILL = params.has('still');      // freeze at ?t= (for stills)

const renderer = new THREE.WebGLRenderer({ antialias: false, powerPreference: 'high-performance' });
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.5));
renderer.setSize(innerWidth, innerHeight);
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = 1.05;
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFSoftShadowMap;
document.body.prepend(renderer.domElement);

const scene = new THREE.Scene();
const FOG_NIGHT = new THREE.Color(0x0a1322), FOG_BLOOM = new THREE.Color(0x0c2229);
scene.fog = new THREE.FogExp2(FOG_NIGHT.clone(), .021);
const camera = new THREE.PerspectiveCamera(40, innerWidth / innerHeight, .05, 1500);

// lights
const key = new THREE.DirectionalLight(0x8eaaff, .5);
key.position.copy(KEY_DIR).multiplyScalar(90).add(V3(0, 0, 16));
key.target.position.set(0, 0, 16);
key.castShadow = true;
key.shadow.mapSize.set(2048, 2048);
Object.assign(key.shadow.camera, { left: -44, right: 44, top: 44, bottom: -44, near: 1, far: 240 });
key.shadow.bias = -.0004; key.shadow.normalBias = .05;
scene.add(key, key.target);
const hemi = new THREE.HemisphereLight(0x2b3f6b, 0x080c10, .45);
scene.add(hemi);
const burst = new THREE.PointLight(0x9feeff, 0, 40, 2);
scene.add(burst);

// world
const prep = prepareStory();
createSky(scene);
createGround(scene);
const trees = createTrees(scene);
createMist(scene);
createMoonbeams(scene);
const fireflies = createFireflies(scene);
const petals = createPetals(scene, trees.ancient);
const prints = createHoofprints(scene);
const wave = createShockwave(scene);
const breath = createBreath(scene);
const embers = createEmbers(scene);
let curW = 0;
const stag = createStag(scene, (p) => prints.add(p, curW));
buildShots(prep, stag);
const post = createPost(renderer, scene, camera);

const captionEl = $('caption'), titleEl = $('title'), replayEl = $('replay'), hudEl = $('hud');
let audio = null, clock0 = performance.now(), paused = false, pausedAt = 0, playing = false, ended = false;
const BREATHS = [33.1, 35.5, 38.15];
const _v = V3(), _trail = V3();

function filmTime() {
  if (STILL) return START_T;
  if (audio) return audio.now();
  return paused ? pausedAt : (performance.now() - clock0) / 1000;
}

function frame(T) {
  const W = Wof(T);
  curW = W;
  U.uTime.value = performance.now() / 1000;
  U.uW.value = W;

  // the stag
  const S = stagParams(T, W);
  stag.update(S);

  // the world
  const P = worldParams(T, W);
  U.uWaveR.value = P.waveR; U.uWaveI.value = P.waveI; U.uBloom.value = P.bloom; U.uReveal.value = P.reveal;
  U.uAntler.value.copy(stag.antlerPos); U.uAntlerI.value = Math.min(S.glow, 5) * .8;
  trees.ancient.treeU.uTreeBloom.value = P.treeBloom;
  petals.u.uStartW.value = W_C + T_TREE + .8;
  const d = walkDist(T);
  for (let k = 0; k < 8; k++) {
    const dk = d - k * 1.5;
    if (dk < 0) { U.uTrailW.value[k] = 0; continue; }
    pathCurve.getPointAt(clamp(dk / PATH_LEN), _trail);
    U.uTrail.value[k].set(_trail.x, groundH(_trail.x, _trail.z) + .3, _trail.z);
    U.uTrailW.value[k] = (k === 0 ? 1 : Math.exp(-(T - invWalk(dk)) * .3)) * clamp(S.glow, 0, 1.4) / 1.4 * (1 - P.bloom);
  }
  fireflies.update(W, stag.antlerPos, P.gather, P.burstT);
  embers.update(W, stag, S.glow);
  breath.update(W, BREATHS, stag.nosePos, stag.noseDir);
  wave.update(Math.max(P.waveR, 0), P.waveR > 0 ? P.waveI * Math.exp(-P.waveR * .02) : 0, stag.antlerPos, P.flash);

  // light & air
  key.intensity = P.keyI;
  hemi.intensity = .42 + P.bloom * .2;
  hemi.color.setRGB(.17 + P.bloom * .02, .25 + P.bloom * .15, .42 + P.bloom * .06);
  burst.position.set(stag.root.position.x, stag.root.position.y + 2.5, stag.root.position.z);
  burst.intensity = P.flash * P.flash * 160 + P.bloom * 6;
  scene.fog.color.copy(FOG_NIGHT).lerp(FOG_BLOOM, P.bloom * .8);
  scene.fog.density = lerp(.021, .017, P.bloom) * lerp(1, .55, sstep(60, 67, T));
  STAG_U.uRimI.value = .7 + P.reveal * .9;

  // camera
  const sh = cameraAt(T);
  camera.position.copy(CAM.p);
  camera.up.set(Math.sin(CAM.roll), Math.cos(CAM.roll), 0);
  camera.lookAt(CAM.l);
  camera.fov = CAM.fov; camera.updateProjectionMatrix();
  camera.updateMatrixWorld();
  STAG_U.uMoonV.value.copy(MOON_DIR).transformDirection(camera.matrixWorldInverse);
  U.uPS.value = renderer.getDrawingBufferSize(_v).y / (2 * Math.tan(THREE.MathUtils.degToRad(camera.fov) / 2));

  // lens & film
  const cu = post.cine.uniforms;
  _v.copy(stag.antlerPos).project(camera);
  const onScreen = _v.z < 1 && Math.abs(_v.x) < 1.3 && Math.abs(_v.y) < 1.3 ? 1 : 0;
  cu.uFlare.value.set(_v.x * .5 + .5, _v.y * .5 + .5);
  cu.uFlareI.value = onScreen * (clamp((S.glow - 2.2) / 6) * 1.1 + P.flash * 1.4);
  cu.uFlash.value = P.screenFlash;
  cu.uTime.value = U.uTime.value;
  cu.uFade.value = Math.max(1 - sstep(0, 2.5, T), sstep(FADE_T0, FADE_T1, T));
  renderer.toneMappingExposure = 1.05 + P.flash * .5;
  post.bloom.strength = .8 + P.flash * .9 - P.bloom * .18;

  // words
  const cap = CAPTIONS.find(c => T >= c.t0 && T < c.t1);
  if (cap && captionEl.textContent !== cap.text) captionEl.textContent = cap.text;
  captionEl.style.opacity = cap ? 1 : 0;
  titleEl.style.opacity = T >= TITLE_T && T < FADE_T1 - .8 ? 1 : 0;

  post.composer.render();
  return sh;
}

function loop() {
  requestAnimationFrame(loop);
  if (!playing) return;
  const T = filmTime();
  try { frame(Math.min(T, END_T)); } catch (e) { showErr(e); playing = false; }
  if (T >= END_T && !ended && !STILL) { ended = true; replayEl.classList.add('on'); }
}

function begin(offset = START_T) {
  ended = false; replayEl.classList.remove('on');
  prints.reset();
  if (audio) audio.start(offset);
  clock0 = performance.now() - offset * 1000;
  paused = false; playing = true;
}

addEventListener('resize', () => {
  renderer.setSize(innerWidth, innerHeight);
  camera.aspect = innerWidth / innerHeight; camera.updateProjectionMatrix();
  post.setSize(innerWidth, innerHeight);
});
post.setSize(innerWidth, innerHeight);

addEventListener('keydown', (e) => {
  if (!playing && !ended) return;
  if (e.code === 'Space') {
    e.preventDefault();
    paused = !paused;
    if (audio) paused ? audio.ctx.suspend() : audio.ctx.resume();
    else if (paused) pausedAt = filmTime(); else clock0 = performance.now() - pausedAt * 1000;
  } else if (e.key === 'r' || e.key === 'R') { if (audio && paused) audio.ctx.resume(); begin(0); }
  else if (e.key === 'm' || e.key === 'M') { if (audio) audio.setMuted(!audio.muted); }
  else if (e.key === 'f' || e.key === 'F') { document.fullscreenElement ? document.exitFullscreen() : document.documentElement.requestFullscreen(); }
});
replayEl.addEventListener('click', () => begin(0));

// warm up: compile every shader and render one frame behind the title card
try {
  frame(STILL ? START_T : Math.max(START_T, .01));
  renderer.compile(scene, camera);
} catch (e) { showErr(e); }
const btn = $('begin');
btn.disabled = false; btn.textContent = 'Begin';
btn.addEventListener('click', async () => {
  try { audio = createAudio(); if (audio) await audio.ctx.resume(); if (audio && audio.ctx.state !== 'running') audio = null; } catch (e) { audio = null; }
  $('intro').classList.add('gone');
  hudEl.classList.add('on');
  begin(START_T);
});
if (STILL || params.has('autoplay')) { $('intro').style.display = 'none'; begin(START_T); }
window.__film = { createAudio, get T() { return filmTime(); } };
window.__ready = true;
requestAnimationFrame(loop);
