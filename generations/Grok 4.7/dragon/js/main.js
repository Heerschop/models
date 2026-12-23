import * as THREE from "three";
import { EffectComposer } from "three/addons/postprocessing/EffectComposer.js";
import { RenderPass } from "three/addons/postprocessing/RenderPass.js";
import { UnrealBloomPass } from "three/addons/postprocessing/UnrealBloomPass.js";
import { OutputPass } from "three/addons/postprocessing/OutputPass.js";
import { ShaderPass } from "three/addons/postprocessing/ShaderPass.js";
import { createDragonTextures, createWorldTextures } from "./textures.js";
import { createDragon, createFlightPath } from "./dragon.js";
import { createWorld, keepAboveTerrain, terrainHeight } from "./world.js";
import { clamp } from "./noise.js";

const canvas = document.getElementById("scene");
const loader = document.getElementById("loader");
const statAlt = document.getElementById("stat-alt");
const statSpd = document.getElementById("stat-spd");
const statShot = document.getElementById("stat-shot");

const renderer = new THREE.WebGLRenderer({
  canvas,
  antialias: true,
  powerPreference: "high-performance",
});
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.75));
renderer.setSize(window.innerWidth, window.innerHeight);
renderer.outputColorSpace = THREE.SRGBColorSpace;
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = 0.92;
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFSoftShadowMap;

const scene = new THREE.Scene();
scene.fog = new THREE.FogExp2(0xc48468, 0.0031);

const camera = new THREE.PerspectiveCamera(48, window.innerWidth / window.innerHeight, 0.1, 1400);
camera.position.set(0, 58, 62);

const dragonTex = createDragonTextures();
const worldTex = createWorldTextures();
const world = createWorld(worldTex);
scene.add(world.group);

const dragon = createDragon(dragonTex);
scene.add(dragon.root);

const path = createFlightPath();
const lookTarget = new THREE.Vector3();
const camPos = camera.position.clone();
const camDesired = new THREE.Vector3();
const dragonPos = new THREE.Vector3();
const tangent = new THREE.Vector3();
const binormal = new THREE.Vector3();
const up = new THREE.Vector3(0, 1, 0);
const quat = new THREE.Quaternion();
const mat = new THREE.Matrix4();

const shots = [
  { name: "Chase", offset: new THREE.Vector3(0, 6.4, -18), look: new THREE.Vector3(0, 0.4, 9), fov: 50 },
  { name: "Profile", offset: new THREE.Vector3(26, 3.4, -2), look: new THREE.Vector3(0, 0.2, 1.0), fov: 42 },
  { name: "Hero", offset: new THREE.Vector3(16, 3.2, 30), look: new THREE.Vector3(0, 0.6, 2.0), fov: 42 },
  { name: "Wide", offset: new THREE.Vector3(-16, 9, -18), look: new THREE.Vector3(0, -0.6, 4), fov: 50 },
  { name: "Wing", offset: new THREE.Vector3(16, 4.6, 3), look: new THREE.Vector3(2.2, 0.2, 0.1), fov: 44 },
  { name: "Low", offset: new THREE.Vector3(-12, -5.2, -16), look: new THREE.Vector3(0, 1.6, 3.5), fov: 48 },
];

let shotIndex = 0;
let shotTimer = 0;
let pathT = 0.02;
let speed = 0.018;
let bank = 0;
let pitch = 0;
let yaw = 0;
let mouseX = 0;
let mouseY = 0;
let dragging = false;
let lastX = 0;
let lastY = 0;
let userYaw = 0;
let userPitch = 0;
let zoom = 1;

const FilmShader = {
  uniforms: {
    tDiffuse: { value: null },
    uTime: { value: 0 },
    uVignette: { value: 0.32 },
  },
  vertexShader: `
    varying vec2 vUv;
    void main() {
      vUv = uv;
      gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
    }
  `,
  fragmentShader: `
    varying vec2 vUv;
    uniform sampler2D tDiffuse;
    uniform float uTime;
    uniform float uVignette;
    float hash(vec2 p) {
      return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453);
    }
    void main() {
      vec2 uv = vUv;
      vec2 d = uv - 0.5;
      float dist = dot(d, d);
      vec2 ca = d * dist * 0.012;
      float r = texture2D(tDiffuse, uv + ca).r;
      float g = texture2D(tDiffuse, uv).g;
      float b = texture2D(tDiffuse, uv - ca).b;
      vec3 col = vec3(r, g, b);
      col = mix(col, col * vec3(1.08, 0.96, 0.88), 0.18);
      float vig = smoothstep(0.95, 0.25, length(d) * 1.25);
      col *= mix(1.0, vig, uVignette);
      float grain = hash(uv * vec2(1920.0, 1080.0) + uTime) * 0.025;
      col += grain - 0.02;
      gl_FragColor = vec4(col, 1.0);
    }
  `,
};

const composer = new EffectComposer(renderer);
composer.addPass(new RenderPass(scene, camera));
const bloom = new UnrealBloomPass(new THREE.Vector2(window.innerWidth, window.innerHeight), 0.28, 0.55, 0.88);
composer.addPass(bloom);
const film = new ShaderPass(FilmShader);
composer.addPass(film);
composer.addPass(new OutputPass());

function resize() {
  const w = window.innerWidth;
  const h = window.innerHeight;
  camera.aspect = w / h;
  camera.updateProjectionMatrix();
  renderer.setSize(w, h);
  composer.setSize(w, h);
  bloom.setSize(w, h);
}
window.addEventListener("resize", resize);

canvas.addEventListener("pointerdown", (e) => {
  dragging = true;
  lastX = e.clientX;
  lastY = e.clientY;
});
window.addEventListener("pointerup", () => {
  dragging = false;
});
window.addEventListener("pointermove", (e) => {
  mouseX = (e.clientX / window.innerWidth) * 2 - 1;
  mouseY = (e.clientY / window.innerHeight) * 2 - 1;
  if (!dragging) return;
  userYaw -= (e.clientX - lastX) * 0.005;
  userPitch = clamp(userPitch - (e.clientY - lastY) * 0.004, -0.6, 0.6);
  lastX = e.clientX;
  lastY = e.clientY;
});
canvas.addEventListener("wheel", (e) => {
  zoom = clamp(zoom + e.deltaY * 0.001, 0.55, 1.8);
}, { passive: true });
canvas.addEventListener("dblclick", () => {
  shotIndex = (shotIndex + 1) % shots.length;
  shotTimer = 0;
});

function cycleShots(dt) {
  shotTimer += dt;
  if (shotTimer > 8.5) {
    shotTimer = 0;
    shotIndex = (shotIndex + 1) % shots.length;
  }
}

function updateFlight(dt, time) {
  const tPreview = (pathT + 0.02) % 1;
  const p0 = path.getPointAt(pathT);
  const p1 = path.getPointAt(tPreview);
  const climb = p1.y - p0.y;
  const glide = climb < -0.4 && Math.sin(time * 0.25) > -0.2;
  speed = THREE.MathUtils.lerp(speed, glide ? 0.014 : 0.02 + Math.max(0, climb) * 0.004, 1 - Math.pow(0.001, dt));
  pathT = (pathT + speed * dt * 8) % 1;

  path.getPointAt(pathT, dragonPos);
  keepAboveTerrain(dragonPos, 24);
  path.getTangentAt(pathT, tangent).normalize();

  const ahead = path.getTangentAt((pathT + 0.02) % 1).normalize();
  const turn = new THREE.Vector3().crossVectors(tangent, ahead).y;
  bank = THREE.MathUtils.lerp(bank, clamp(-turn * 8.5, -0.7, 0.7), 1 - Math.pow(0.0008, dt));
  pitch = THREE.MathUtils.lerp(pitch, Math.asin(clamp(tangent.y, -0.9, 0.9)), 1 - Math.pow(0.0008, dt));
  yaw = Math.atan2(tangent.x, tangent.z);

  binormal.crossVectors(up, tangent).normalize();
  const upBanked = new THREE.Vector3().crossVectors(tangent, binormal).normalize();
  upBanked.applyAxisAngle(tangent, bank);

  mat.lookAt(new THREE.Vector3(), tangent.clone().negate(), upBanked);
  quat.setFromRotationMatrix(mat);
  dragon.root.position.copy(dragonPos);
  dragon.root.quaternion.slerp(quat, 1 - Math.pow(0.0002, dt));

  const flapInfo = dragon.update(dt, time, { glide, climb, pitch, bank });
  return { glide, flapInfo };
}

function updateCamera(dt, time) {
  cycleShots(dt);
  const shot = shots[shotIndex];
  statShot.textContent = shot.name;

  const yawQuat = new THREE.Quaternion().setFromAxisAngle(up, yaw);
  const offset = shot.offset.clone().multiplyScalar(zoom);
  offset.applyQuaternion(yawQuat);
  camDesired.copy(dragon.root.position).add(offset);

  const userOffset = new THREE.Vector3(
    Math.sin(userYaw) * 10,
    userPitch * 8,
    Math.cos(userYaw) * 10
  );
  userOffset.applyQuaternion(yawQuat);
  camDesired.add(userOffset.multiplyScalar(0.15));
  camDesired.x += mouseX * 0.6;
  camDesired.y += -mouseY * 0.35;

  keepAboveTerrain(camDesired, 18);
  for (let i = 1; i <= 5; i++) {
    const sample = dragon.root.position.clone().lerp(camDesired, i / 5);
    const minY = terrainHeight(sample.x, sample.z) + 12;
    if (sample.y < minY) camDesired.y += minY - sample.y;
  }
  keepAboveTerrain(camDesired, 18);
  camPos.lerp(camDesired, 1 - Math.pow(0.0007, dt));
  keepAboveTerrain(camPos, 16);
  camera.position.copy(camPos);

  lookTarget.copy(dragon.root.position);
  const lookLocal = shot.look.clone().applyQuaternion(yawQuat);
  lookTarget.add(lookLocal);
  lookTarget.y -= 3.4;
  camera.lookAt(lookTarget);

  const targetFov = shot.fov + Math.sin(time * 0.35) * 1.2;
  camera.fov = THREE.MathUtils.lerp(camera.fov, targetFov, 1 - Math.pow(0.01, dt));
  camera.updateProjectionMatrix();

  if (!dragging) {
    userYaw *= Math.pow(0.15, dt);
    userPitch *= Math.pow(0.15, dt);
  }
}

const clock = new THREE.Clock();
let hudTick = 0;

function frame() {
  const dt = Math.min(clock.getDelta(), 0.05);
  const time = clock.elapsedTime;

  updateFlight(dt, time);
  updateCamera(dt, time);
  world.update(dt, time, dragon.root.position);

  film.uniforms.uTime.value = time;
  composer.render();

  hudTick += dt;
  if (hudTick > 0.12) {
    hudTick = 0;
    const alt = dragon.root.position.y - terrainHeight(dragon.root.position.x, dragon.root.position.z);
    statAlt.textContent = `${Math.max(0, alt).toFixed(0)} m`;
    statSpd.textContent = `${(speed * 4200).toFixed(0)} kn`;
  }

  requestAnimationFrame(frame);
}

requestAnimationFrame(() => {
  loader.classList.add("hidden");
  frame();
});
