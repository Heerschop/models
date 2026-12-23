import * as THREE from "three";

export class CinematicCamera {
  constructor(camera, dragon, moon) {
    this.camera = camera;
    this.dragon = dragon;
    this.moon = moon;
    this.shot = 0;
    this.shotTime = 0;
    this.desiredPos = new THREE.Vector3();
    this.desiredLook = new THREE.Vector3();
    this.look = new THREE.Vector3();
    this.desiredFov = 42;
    this._tmp = new THREE.Vector3();
    this._side = new THREE.Vector3();
    this._up = new THREE.Vector3();
    this.label = "";

    this.shots = [
      { name: "Pursuit", duration: 9, run: this.pursuit.bind(this) },
      { name: "Wing Side", duration: 7.5, run: this.wingSide.bind(this) },
      { name: "Moon Silhouette", duration: 8, run: this.moonShot.bind(this) },
      { name: "Head Close", duration: 6.5, run: this.headClose.bind(this) },
      { name: "Valley Epic", duration: 8.5, run: this.wide.bind(this) },
      { name: "Overhead", duration: 6.5, run: this.overhead.bind(this) },
      { name: "Lead Flight", duration: 7.5, run: this.lead.bind(this) },
    ];

    this.shake = 0;
    this.snapped = false;
  }

  current() {
    return this.shots[this.shot];
  }

  next() {
    this.shot = (this.shot + 1) % this.shots.length;
    this.shotTime = 0;
  }

  pursuit() {
    const d = this.dragon;
    this.desiredPos
      .copy(d.position)
      .addScaledVector(d.forward, -36)
      .addScaledVector(d.right, 12)
      .addScaledVector(d.up, 9);
    this.desiredLook.copy(d.position).addScaledVector(d.forward, 10).addScaledVector(d.up, 1.2);
    this.desiredFov = 38;
  }

  wingSide() {
    const d = this.dragon;
    this.desiredPos
      .copy(d.position)
      .addScaledVector(d.right, 28)
      .addScaledVector(d.up, 4)
      .addScaledVector(d.forward, -8);
    this.desiredLook.copy(d.position).addScaledVector(d.forward, 4).addScaledVector(d.up, 0.5);
    this.desiredFov = 42;
  }

  moonShot() {
    const d = this.dragon;
    const moonPos = this.moon.position;
    const toMoon = this._tmp.copy(moonPos).sub(d.position).normalize();
    this.desiredPos.copy(d.position).addScaledVector(toMoon, -48).addScaledVector(d.up, 4);
    this.desiredLook.copy(d.position).lerp(moonPos, 0.35);
    this.desiredFov = 34;
  }

  headClose() {
    const d = this.dragon;
    const head = d.getHeadWorld(this._tmp);
    this.desiredPos
      .copy(head)
      .addScaledVector(d.forward, 12)
      .addScaledVector(d.right, 3.8)
      .addScaledVector(d.up, 2.2);
    this.desiredLook.copy(head).addScaledVector(d.forward, 0.6).addScaledVector(d.up, 0.2);
    this.desiredFov = 32;
  }

  wide() {
    const d = this.dragon;
    this.desiredPos.copy(d.position).add(new THREE.Vector3(-55, 22, 80));
    this.desiredPos.y = Math.max(28, this.desiredPos.y);
    this.desiredLook.copy(d.position);
    this.desiredFov = 48;
  }

  overhead() {
    const d = this.dragon;
    this.desiredPos
      .copy(d.position)
      .addScaledVector(d.up, 32)
      .addScaledVector(d.forward, -10)
      .addScaledVector(d.right, 4);
    this.desiredLook.copy(d.position).addScaledVector(d.forward, 10);
    this.desiredFov = 46;
  }

  lead() {
    const d = this.dragon;
    this.desiredPos
      .copy(d.position)
      .addScaledVector(d.forward, 28)
      .addScaledVector(d.right, -6)
      .addScaledVector(d.up, 5);
    this.desiredLook.copy(d.position).addScaledVector(d.forward, 6);
    this.desiredFov = 40;
  }

  update(dt) {
    this.shotTime += dt;
    const shot = this.current();
    this.label = shot.name;
    if (this.shotTime > shot.duration) this.next();
    shot.run();

    if (!this.snapped) {
      this.camera.position.copy(this.desiredPos);
      this.look.copy(this.desiredLook);
      this.camera.fov = this.desiredFov;
      this.camera.updateProjectionMatrix();
      this.snapped = true;
    }

    const k = 1 - Math.exp(-dt * 2.1);
    this.camera.position.lerp(this.desiredPos, k);
    this.look.lerp(this.desiredLook, k);
    this.camera.lookAt(this.look);
    this.camera.fov += (this.desiredFov - this.camera.fov) * k;
    this.camera.updateProjectionMatrix();

    const downbeat = Math.sin(this.dragon.flapPhase);
    this.shake = Math.max(0, -downbeat) * 0.025;
    this.camera.position.x += Math.sin(this.dragon.flapPhase * 2) * this.shake;
    this.camera.position.y += Math.cos(this.dragon.flapPhase * 1.7) * this.shake;
  }
}
