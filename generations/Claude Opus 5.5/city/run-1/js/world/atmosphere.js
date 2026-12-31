// Weather and time of day: fog, sky palette, moon/sun light, ambient light,
// shadow framing and the environment map used for reflections.
//
// Everything is driven by three numbers from the film timeline:
// dawn (0 night .. 1 sunrise), cloudOpen and lightning.
import * as THREE from 'three';
import { clamp, lerp, smoothstep } from '../core/util.js';
import { FOG_EXTRA } from '../core/fog.js';

const C = (hex) => new THREE.Color(hex);
// Three palette stops: night, blue hour, golden sunrise.
const STOPS = [0, 0.42, 1];
const PALETTE = {
  fog: [C(0x17222e), C(0x34435a), C(0x7d8490)],
  zenith: [C(0x03050a), C(0x16233a), C(0x4f7bab)],
  horizon: [C(0x0c141e), C(0x56607a), C(0xf0c098)],
  glow: [C(0x3a1a2c), C(0x2a1a2a), C(0x301c10)],
  hemiSky: [C(0x405478), C(0x56688a), C(0x86a6d0)],
  hemiGround: [C(0x0c0a0c), C(0x1c1a20), C(0x5a4636)],
  cloudShade: [C(0x120f16), C(0x2e3446), C(0x8c7f86)],
  cloudLit: [C(0x2a1e2a), C(0x4b5068), C(0xffd2a0)],
};
const tmp = new THREE.Color();

function pal(name, d, out) {
  const p = PALETTE[name];
  if (d <= STOPS[1]) return out.copy(p[0]).lerp(p[1], smoothstep(0, STOPS[1], d));
  return out.copy(p[1]).lerp(p[2], smoothstep(STOPS[1], 1, d));
}

export class Atmosphere {
  constructor(scene, renderer, { shadowSize = 4096 } = {}) {
    this.scene = scene;
    this.renderer = renderer;

    this.fog = new THREE.Fog(0x0b131d, 0.009, 0.012);
    scene.fog = this.fog;

    this.hemi = new THREE.HemisphereLight(0x33415c, 0x0c0a0c, 0.4);
    scene.add(this.hemi);

    const sun = new THREE.DirectionalLight(0xffffff, 1);
    sun.castShadow = true;
    sun.shadow.mapSize.set(shadowSize, shadowSize);
    sun.shadow.bias = -0.00035;
    sun.shadow.normalBias = 0.04;
    sun.shadow.camera.near = 1;
    sun.shadow.camera.far = 4200;
    scene.add(sun);
    scene.add(sun.target);
    this.sun = sun;

    this.moonDir = new THREE.Vector3(0.42, 0.78, 0.46).normalize();
    // The sun rises at the far end of the avenue.
    this.sunRiseDir = new THREE.Vector3(0.012, 0.105, -1).normalize(); // rises at the end of the avenue
    this.sunDir = this.sunRiseDir.clone();
    this.lightDir = this.moonDir.clone();

    this.state = {
      dawn: 0, cloudOpen: 0, lightning: 0,
      fogColor: new THREE.Color(), zenith: new THREE.Color(), horizon: new THREE.Color(),
      glow: new THREE.Color(), sunColor: new THREE.Color(1, 0.7, 0.45),
      cloudShade: new THREE.Color(), cloudLit: new THREE.Color(),
      sunDir: this.sunDir, neon: 1, exposure: 1,
    };

    // Environment map for reflections, rebuilt as the light changes.
    this.pmrem = new THREE.PMREMGenerator(renderer);
    this.envScene = this._buildEnvScene();
    this.envTarget = null;
    this.envDawn = -1;
  }

  _buildEnvScene() {
    const s = new THREE.Scene();
    this.envUniforms = {
      uZenith: { value: new THREE.Color() },
      uHorizon: { value: new THREE.Color() },
      uGround: { value: new THREE.Color() },
      uSun: { value: new THREE.Color() },
      uSunDir: { value: this.sunDir },
      uDawn: { value: 0 },
      uNeon: { value: 1 },
    };
    const sky = new THREE.Mesh(
      new THREE.SphereGeometry(50, 32, 16),
      new THREE.ShaderMaterial({
        side: THREE.BackSide,
        uniforms: this.envUniforms,
        vertexShader: `varying vec3 vDir; void main(){ vDir = normalize(position); gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }`,
        fragmentShader: `
          uniform vec3 uZenith, uHorizon, uGround, uSun, uSunDir; uniform float uDawn, uNeon; varying vec3 vDir;
          void main(){
            vec3 d = normalize(vDir);
            vec3 c = d.y > 0.0 ? mix(uHorizon, uZenith, pow(d.y, 0.5)) : mix(uHorizon, uGround, pow(-d.y, 0.35));
            c += uSun * uDawn * pow(max(dot(d, uSunDir), 0.0), 16.0) * 6.0;
            // Soft neon glow around the horizon: what wet streets reflect at night.
            float a = atan(d.z, d.x);
            vec3 neon = 0.5 + 0.5 * cos(vec3(0.0, 2.1, 4.2) + a * 2.0 + vec3(0.0, 0.6, 1.3));
            neon *= neon;
            c += neon * vec3(1.0, 0.5, 0.9) * exp(-abs(d.y - 0.08) * 7.0) * 0.12 * uNeon;
            gl_FragColor = vec4(c, 1.0);
          }`,
      })
    );
    s.add(sky);
    return s;
  }

  _updateEnv(dawn, neon) {
    if (Math.abs(dawn - this.envDawn) < 0.035 && this.envTarget) return;
    this.envDawn = dawn;
    const u = this.envUniforms;
    u.uZenith.value.copy(this.state.zenith).multiplyScalar(1.2);
    u.uHorizon.value.copy(this.state.horizon).multiplyScalar(1.1).add(tmp.copy(this.state.glow).multiplyScalar(0.8));
    u.uGround.value.copy(this.state.fogColor).multiplyScalar(0.35);
    u.uSun.value.copy(this.state.sunColor);
    u.uDawn.value = dawn;
    u.uNeon.value = neon;
    const prev = this.envTarget;
    this.envTarget = this.pmrem.fromScene(this.envScene, 0.05, 0.1, 100, { size: 128 });
    this.scene.environment = this.envTarget.texture;
    if (prev) prev.dispose();
  }

  // focus: the point the camera is looking at, used to frame shadows.
  update(w, camera, focus) {
    const st = this.state;
    const d = clamp(w.dawn);
    st.dawn = d;
    st.cloudOpen = clamp(w.cloudOpen);
    st.lightning = w.lightning || 0;

    pal('fog', d, st.fogColor);
    pal('zenith', d, st.zenith);
    pal('horizon', d, st.horizon);
    pal('glow', d, st.glow);
    pal('cloudShade', d, st.cloudShade);
    pal('cloudLit', d, st.cloudLit);
    st.sunColor.setRGB(1.0, lerp(0.55, 0.74, d), lerp(0.3, 0.5, d));

    const L = st.lightning;
    st.fogColor.lerp(tmp.setRGB(0.32, 0.36, 0.48), L * 0.5);

    // Fog: thick wet mist at night, a clearer golden haze after the rain.
    const rain = w.rain ?? 1;
    this.fog.color.copy(st.fogColor);
    this.fog.near = lerp(0.006, 0.0115, rain) * lerp(1, 0.3, d); // ground density
    this.fog.far = lerp(0.013, 0.02, d); // height falloff
    // Haze scatters sunlight towards the lens; at night the street mist holds neon.
    FOG_EXTRA.sunColor.copy(st.sunColor).multiplyScalar(0.75 * smoothstep(0.35, 1, d) * lerp(0.4, 1, st.cloudOpen));
    FOG_EXTRA.lowColor.setRGB(0.062, 0.034, 0.05).multiplyScalar(st.neon * (1 - d * 0.85));
    FOG_EXTRA.sunDir.copy(this.sunRiseDir);

    // Ambient sky light.
    pal('hemiSky', d, this.hemi.color);
    pal('hemiGround', d, this.hemi.groundColor);
    this.hemi.intensity = lerp(1.15, 0.75, smoothstep(0, 1, d)) + L * 3.0;

    // Key light: the moon fades out through the blue hour, then the sun rises.
    const moonI = 0.95 * (1 - smoothstep(0.15, 0.4, d));
    const sunI = 5.2 * smoothstep(0.45, 1.0, d) * lerp(0.3, 1, st.cloudOpen);
    const useSun = d > 0.4;
    this.lightDir.copy(useSun ? this.sunRiseDir : this.moonDir);
    this.sunDir.copy(this.sunRiseDir);
    this.sun.intensity = (useSun ? sunI : moonI) + L * 2.5;
    if (useSun) this.sun.color.setRGB(1.0, lerp(0.6, 0.78, d), lerp(0.38, 0.58, d));
    else this.sun.color.setRGB(0.62, 0.72, 0.95);

    st.neon = lerp(1, 0.55, smoothstep(0.5, 1, d));
    st.exposure = lerp(1.55, 0.86, smoothstep(0.2, 1, d));

    this._frameShadow(camera, focus);
    this._updateEnv(d, st.neon);
    return st;
  }

  _frameShadow(camera, focus) {
    const sh = this.sun.shadow;
    const height = Math.max(0, camera.position.y);
    const dist = camera.position.distanceTo(focus);
    const half = clamp(Math.max(height * 1.4, dist * 1.2) + 30, 45, 900);
    const cam = sh.camera;
    const step = (half * 2) / sh.mapSize.x;
    // Snap so shadows do not crawl while the camera moves.
    const fx = Math.round(focus.x / step) * step;
    const fz = Math.round(focus.z / step) * step;
    this.sun.target.position.set(fx, 0, fz);
    this.sun.position.copy(this.sun.target.position).addScaledVector(this.lightDir, 2000);
    if (cam.right !== half) {
      cam.left = -half; cam.right = half; cam.top = half; cam.bottom = -half;
      cam.updateProjectionMatrix();
    }
    sh.normalBias = 0.03 + half * 0.0006;
  }
}
