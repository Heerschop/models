import * as THREE from "three";
import { EffectComposer } from "three/addons/postprocessing/EffectComposer.js";
import { RenderPass } from "three/addons/postprocessing/RenderPass.js";
import { UnrealBloomPass } from "three/addons/postprocessing/UnrealBloomPass.js";
import { OutputPass } from "three/addons/postprocessing/OutputPass.js";
import { ShaderPass } from "three/addons/postprocessing/ShaderPass.js";
import { RoomEnvironment } from "three/addons/environments/RoomEnvironment.js";
import { Dragon } from "./dragon.js";
import { createEnvironment } from "./environment.js";
import { CinematicCamera } from "./camera.js";
import { ParticleFx } from "./particles.js";

const scene = new THREE.Scene();
scene.background = new THREE.Color(0x07060f);

const camera = new THREE.PerspectiveCamera(42, innerWidth / innerHeight, 0.4, 2200);
camera.position.set(0, 40, 80);

const renderer = new THREE.WebGLRenderer({
  antialias: true,
  powerPreference: "high-performance",
});
renderer.setPixelRatio(Math.min(devicePixelRatio, 1.75));
renderer.setSize(innerWidth, innerHeight);
renderer.outputColorSpace = THREE.SRGBColorSpace;
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = 1.05;
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFSoftShadowMap;
document.body.prepend(renderer.domElement);

const pmrem = new THREE.PMREMGenerator(renderer);
scene.environment = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
scene.environmentIntensity = 0.55;

const composer = new EffectComposer(renderer);
composer.addPass(new RenderPass(scene, camera));
const bloom = new UnrealBloomPass(new THREE.Vector2(innerWidth, innerHeight), 0.16, 0.12, 0.94);
composer.addPass(bloom);

const gradeShader = {
  uniforms: {
    tDiffuse: { value: null },
    time: { value: 0 },
  },
  vertexShader: `
    varying vec2 vUv;
    void main() {
      vUv = uv;
      gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
    }
  `,
  fragmentShader: `
    uniform sampler2D tDiffuse;
    uniform float time;
    varying vec2 vUv;
    void main() {
      vec4 c = texture2D(tDiffuse, vUv);
      vec3 g = vec3(dot(c.rgb, vec3(0.299, 0.587, 0.114)));
      c.rgb = mix(c.rgb, g, -0.08);
      c.rgb *= vec3(1.05, 0.98, 0.94);
      c.rgb = mix(c.rgb, vec3(0.05, 0.02, 0.08), 0.04);
      float v = smoothstep(0.85, 0.35, distance(vUv, vec2(0.5)));
      c.rgb *= mix(0.62, 1.0, v);
      gl_FragColor = c;
    }
  `,
};
const grade = new ShaderPass(gradeShader);
composer.addPass(grade);
composer.addPass(new OutputPass());

const { moon } = createEnvironment(scene);
const dragon = new Dragon(scene);
const particles = new ParticleFx(scene);
const cine = new CinematicCamera(camera, dragon, moon);
window.__dbg = { scene, camera, dragon, cine };

const clock = new THREE.Clock();

const title = document.getElementById("title-card");
const hud = document.getElementById("hud");
const shotLabel = document.getElementById("shot-label");

setTimeout(() => {
  title.classList.add("fade");
  hud.classList.add("visible");
  shotLabel.classList.add("visible");
  setTimeout(() => hud.classList.add("gone"), 6500);
}, 1600);

function onResize() {
  camera.aspect = innerWidth / innerHeight;
  camera.updateProjectionMatrix();
  renderer.setSize(innerWidth, innerHeight);
  composer.setSize(innerWidth, innerHeight);
  bloom.setSize(innerWidth, innerHeight);
}
window.addEventListener("resize", onResize);

window.addEventListener("click", () => cine.next());
window.addEventListener("keydown", (e) => {
  if (e.code === "KeyC" || e.code === "Space") {
    e.preventDefault();
    cine.next();
  }
  if (e.code === "KeyF") {
    if (!document.fullscreenElement) document.documentElement.requestFullscreen();
    else document.exitFullscreen();
  }
});

function tick() {
  const dt = Math.min(clock.getDelta(), 0.05);
  const time = clock.elapsedTime;
  dragon.update(dt, time);
  particles.update(dt, dragon, time);
  cine.update(dt);
  grade.uniforms.time.value = time;
  shotLabel.textContent = cine.label;
  composer.render();
  requestAnimationFrame(tick);
}

tick();
