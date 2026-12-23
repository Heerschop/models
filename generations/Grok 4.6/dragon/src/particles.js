import * as THREE from "three";
import { createSoftParticleTexture } from "./textures.js";

function makePoints(count, texture, size, blending = THREE.AdditiveBlending) {
  const geo = new THREE.BufferGeometry();
  geo.setAttribute("position", new THREE.BufferAttribute(new Float32Array(count * 3), 3));
  geo.setAttribute("color", new THREE.BufferAttribute(new Float32Array(count * 3), 3));
  geo.setAttribute("aSize", new THREE.BufferAttribute(new Float32Array(count), 1));

  const mat = new THREE.PointsMaterial({
    map: texture,
    size,
    transparent: true,
    depthWrite: false,
    blending,
    vertexColors: true,
    sizeAttenuation: true,
    opacity: 1,
  });

  const points = new THREE.Points(geo, mat);
  points.frustumCulled = false;
  return points;
}

export class ParticleFx {
  constructor(scene) {
    this.scene = scene;
    this.fireTex = createSoftParticleTexture(THREE, "rgba(255,240,180,1)", "rgba(255,40,0,0)");
    this.emberTex = createSoftParticleTexture(THREE, "rgba(255,170,60,1)", "rgba(80,10,0,0)");
    this.mistTex = createSoftParticleTexture(THREE, "rgba(200,210,230,0.7)", "rgba(180,190,210,0)");

    this.fireCount = 280;
    this.fire = makePoints(this.fireCount, this.fireTex, 1.6);
    this.fireLife = new Float32Array(this.fireCount);
    this.fireVel = new Float32Array(this.fireCount * 3);
    this.scene.add(this.fire);

    this.emberCount = 220;
    this.embers = makePoints(this.emberCount, this.emberTex, 0.55);
    this.emberLife = new Float32Array(this.emberCount);
    this.emberVel = new Float32Array(this.emberCount * 3);
    this.scene.add(this.embers);

    this.mistCount = 160;
    this.mist = makePoints(this.mistCount, this.mistTex, 2.8, THREE.NormalBlending);
    this.mist.material.opacity = 0.1;
    this.mist.visible = false;
    this.mistLife = new Float32Array(this.mistCount);
    this.mistVel = new Float32Array(this.mistCount * 3);
    this.scene.add(this.mist);

    this.breathing = false;
    this._tmp = new THREE.Vector3();
    this._fwd = new THREE.Vector3();
    this._up = new THREE.Vector3();
    this._right = new THREE.Vector3();
  }

  spawnFire(origin, forward, up) {
    const pos = this.fire.geometry.attributes.position;
    const col = this.fire.geometry.attributes.color;
    const sz = this.fire.geometry.attributes.aSize;
    let spawned = 0;
    for (let i = 0; i < this.fireCount && spawned < 18; i++) {
      if (this.fireLife[i] > 0.05) continue;
      this.fireLife[i] = 0.7 + Math.random() * 0.5;
      const spread = 0.22;
      this._right.crossVectors(forward, up).normalize();
      const px = (Math.random() - 0.5) * spread;
      const py = (Math.random() - 0.5) * spread;
      pos.setXYZ(i, origin.x + this._right.x * px + up.x * py, origin.y + this._right.y * px + up.y * py, origin.z + this._right.z * px + up.z * py);
      const speed = 14 + Math.random() * 16;
      this.fireVel[i * 3] = forward.x * speed + (Math.random() - 0.5) * 3;
      this.fireVel[i * 3 + 1] = forward.y * speed + (Math.random() - 0.5) * 2 + 1.2;
      this.fireVel[i * 3 + 2] = forward.z * speed + (Math.random() - 0.5) * 3;
      col.setXYZ(i, 1, 0.75 + Math.random() * 0.2, 0.25);
      sz.setX(i, 1.2 + Math.random() * 1.4);
      spawned++;
    }
    pos.needsUpdate = true;
    col.needsUpdate = true;
  }

  spawnEmber(origin, forward) {
    const pos = this.embers.geometry.attributes.position;
    const col = this.embers.geometry.attributes.color;
    for (let k = 0; k < 3; k++) {
      let i = Math.floor(Math.random() * this.emberCount);
      this.emberLife[i] = 1.4 + Math.random() * 1.4;
      pos.setXYZ(
        i,
        origin.x + (Math.random() - 0.5) * 4,
        origin.y + (Math.random() - 0.5) * 2,
        origin.z + (Math.random() - 0.5) * 4
      );
      this.emberVel[i * 3] = -forward.x * 2 + (Math.random() - 0.5) * 1.4;
      this.emberVel[i * 3 + 1] = 1.2 + Math.random() * 2.2;
      this.emberVel[i * 3 + 2] = -forward.z * 2 + (Math.random() - 0.5) * 1.4;
      col.setXYZ(i, 1, 0.45 + Math.random() * 0.4, 0.12);
    }
    pos.needsUpdate = true;
    col.needsUpdate = true;
  }

  spawnMist(origin) {
    const pos = this.mist.geometry.attributes.position;
    const col = this.mist.geometry.attributes.color;
    let i = Math.floor(Math.random() * this.mistCount);
    this.mistLife[i] = 3 + Math.random() * 3;
    pos.setXYZ(
      i,
      origin.x + (Math.random() - 0.5) * 30,
      origin.y - 4 + Math.random() * 6,
      origin.z + (Math.random() - 0.5) * 30
    );
    this.mistVel[i * 3] = (Math.random() - 0.5) * 1.4;
    this.mistVel[i * 3 + 1] = 0.15 + Math.random() * 0.4;
    this.mistVel[i * 3 + 2] = (Math.random() - 0.5) * 1.4;
    col.setXYZ(i, 0.75, 0.8, 0.9);
    pos.needsUpdate = true;
    col.needsUpdate = true;
  }

  update(dt, dragon, time) {
    const mouth = dragon.getMouthWorld();
    const fwd = dragon.forward;
    const up = dragon.up;

    const breathWave = Math.sin(time * 0.17 + 1.2);
    this.breathing = breathWave > 0.72;
    dragon.setJawOpen(this.breathing ? (breathWave - 0.72) / 0.28 : 0);

    if (this.breathing) {
      this.spawnFire(mouth, fwd, up);
    }
    this.spawnEmber(dragon.position, fwd);
    if (Math.random() < 0.12) this.spawnMist(dragon.position);

    this.step(
      this.fire,
      this.fireLife,
      this.fireVel,
      this.fireCount,
      dt,
      1.8,
      (life) => [1, 0.35 + life * 0.5, 0.05 + life * 0.15],
      0.8
    );
    this.step(
      this.embers,
      this.emberLife,
      this.emberVel,
      this.emberCount,
      dt,
      0.35,
      (life) => [1, 0.3 + life * 0.4, 0.05],
      0.15
    );
    this.step(
      this.mist,
      this.mistLife,
      this.mistVel,
      this.mistCount,
      dt,
      0.05,
      () => [0.7, 0.76, 0.88],
      0.02
    );
  }

  step(points, life, vel, count, dt, drag, colorFn, gravity) {
    const pos = points.geometry.attributes.position;
    const col = points.geometry.attributes.color;
    let dirty = false;
    for (let i = 0; i < count; i++) {
      if (life[i] <= 0) {
        pos.setXYZ(i, 0, -999, 0);
        continue;
      }
      life[i] -= dt;
      const ix = i * 3;
      vel[ix] *= 1 - drag * dt;
      vel[ix + 1] *= 1 - drag * dt;
      vel[ix + 1] += gravity * dt;
      vel[ix + 2] *= 1 - drag * dt;
      pos.setXYZ(
        i,
        pos.getX(i) + vel[ix] * dt,
        pos.getY(i) + vel[ix + 1] * dt,
        pos.getZ(i) + vel[ix + 2] * dt
      );
      const c = colorFn(Math.max(0, life[i]));
      const fade = Math.max(0, Math.min(1, life[i]));
      col.setXYZ(i, c[0] * fade, c[1] * fade, c[2] * fade);
      dirty = true;
    }
    if (dirty) {
      pos.needsUpdate = true;
      col.needsUpdate = true;
    }
  }
}
