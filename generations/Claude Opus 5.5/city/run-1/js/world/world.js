// Builds the whole set and updates it from the film's world state.
import * as THREE from 'three';
import { nextFrame, smoothstep } from '../core/util.js';
import { createNoiseTexture, createSignAtlas } from '../core/textures.js';
import { SHARED } from './materials.js';
import { Sky } from './sky.js';
import { Atmosphere } from './atmosphere.js';
import { City } from './city.js';
import { PlanarReflection } from './reflection.js';
import { createGround, REFLECTION_STRENGTH } from './ground.js';
import { Street, HERO_SIGN_ON } from './street.js';
import { MemoryRoom, PROJECTOR, WINDOW } from './memoryRoom.js';
import { Hologram } from './hologram.js';
import { Vegetation } from './vegetation.js';
import { Robot } from './robot.js';
import { Weather } from './weather.js';

export const HERO_SIGNS = [
  { index: 0, color: 0xffd23f, pos: new THREE.Vector3(-10.9, 3.6, 20.5), intensity: 26, distance: 16 },
  { index: 1, color: 0x29e6ff, pos: new THREE.Vector3(-10.9, 3.6, -29), intensity: 26, distance: 16 },
  { index: 2, color: 0xff4fb8, pos: new THREE.Vector3(9.2, 11, -30), intensity: 70, distance: 26 },
];

export class World {
  constructor(renderer, { quality = 'high' } = {}) {
    this.renderer = renderer;
    this.quality = quality;
    this.flags = {}; // diagnostics: noShadow, noReflect
  }

  async build(progress = () => {}) {
    const scene = (this.scene = new THREE.Scene());
    const q = this.quality;
    progress(0.04, 'Weathering the concrete');
    await nextFrame();
    SHARED.uNoise.value = createNoiseTexture();
    this.atlas = createSignAtlas();
    this.sky = new Sky(scene, SHARED.uNoise.value);
    this.atmo = new Atmosphere(scene, this.renderer, { shadowSize: q === 'low' ? 1024 : 2048 });

    progress(0.16, 'Raising the towers');
    await nextFrame();
    this.city = new City(scene);

    progress(0.38, 'Flooding the streets');
    await nextFrame();
    this.reflection = new PlanarReflection({ scale: q === 'low' ? 0.33 : 0.42 });
    this.ground = createGround(scene, this.reflection);

    progress(0.5, 'Lighting the signs');
    await nextFrame();
    this.street = new Street(scene, { frontLots: this.city.layout.frontLots, atlas: this.atlas });
    for (const h of HERO_SIGNS) this.street.addHeroLight(h.index, h.color, h.pos, h.intensity, h.distance);
    this.room = new MemoryRoom(scene);
    this.holo = new Hologram(scene, PROJECTOR);

    progress(0.64, 'Letting the ivy grow');
    await nextFrame();
    this.veg = new Vegetation(scene, { frontLots: this.city.layout.frontLots, cars: this.street.carSpots });

    progress(0.76, 'Waking the robot');
    await nextFrame();
    this.robot = new Robot(scene);
    this.weather = new Weather(scene, { quality: q });

    this._lights = [];
    this._windowPos = new THREE.Vector3(WINDOW.x - 0.3, 1.5, (WINDOW.z0 + WINDOW.z1) / 2);
    this._colA = new THREE.Color();
    progress(0.86, 'Compiling light');
    await nextFrame();
  }

  setSize(w, h) {
    this.reflection.setSize(w, h);
  }

  // Rain, splashes and motes glow near the strongest lights close to the lens.
  _collectLights(camera) {
    const L = this._lights;
    L.length = 0;
    const add = (pos, color, intensity) => {
      if (intensity <= 0.001) return;
      L.push({ pos, color, intensity, d: pos.distanceToSquared(camera.position) });
    };
    for (const l of this.street.lamps) add(l.spot.position, l.spot.color, 0.18 * l.on);
    for (const h of HERO_SIGNS) add(h.pos, new THREE.Color(h.color), 0.22 * HERO_SIGN_ON[h.index] * SHARED.uNeon.value);
    add(this.street.vendGlow.position, this.street.vendGlow.color, 0.08);
    add(this._windowPos, this.room.light.color, 0.12 * this.room.on);
    add(this.holo.light.position, this.holo.light.color, 0.2 * this.holo.state.vis);
    add(this.robot.state.headWorld, this._colA.setRGB(0.85, 0.9, 1.0), 0.1 * this.robot.state.lamp);
    L.sort((a, b) => a.d - b.d);
    return L;
  }

  update(t, w, time, dt, camera, focus) {
    SHARED.uTime.value = time;
    SHARED.uWet.value = w.wet;
    SHARED.uRain.value = w.rain;
    SHARED.uDawn.value = w.dawn;
    SHARED.uWind.value = w.wind;
    const a = this.atmo.update(w, camera, focus);
    SHARED.uNeon.value = a.neon;
    this.sky.update(time, a);
    this.street.update(time, a.neon);
    this.room.update(t, time, a.dawn);
    this.holo.update(t, time);
    this.robot.update(t, dt, time);
    this.veg.update(t, time, a.dawn);
    this.weather.update(w, a, this._collectLights(camera));
    REFLECTION_STRENGTH.value = 1 - smoothstep(30, 70, camera.position.y);
    return a;
  }

  render(post, camera, params) {
    const r = this.renderer;
    const f = this.flags;
    // Shadows refresh at half rate: nothing in them moves faster than that.
    this._frame = (this._frame || 0) + 1;
    if (!f.noShadow && (this._frame % 2 === 0 || this.forceShadow)) r.shadowMap.needsUpdate = true;
    this.forceShadow = false;
    if (REFLECTION_STRENGTH.value > 0.01 && !f.noReflect) this.reflection.update(r, this.scene, camera);
    post.render(this.scene, camera, params);
  }
}
