// The ground floor of the old apartment block: a front wall with a broken
// window and a door, and behind the window the room where a family once
// lived. A lamp still works. So does the projector.
import * as THREE from 'three';
import { weathered, mergeAll } from './materials.js';
import { createPhotoTexture } from '../core/textures.js';
import { smoothstep } from '../core/util.js';
import { ROOM_FLOOR_Y } from './hologram.js';
import { createLightCone } from './street.js';

export const WINDOW = { z0: -8.4, z1: -5.6, y0: 0.55, y1: 2.75, x: -12 };
export const ROOM = { x0: -17.6, x1: -12.25, z0: -11.6, z1: -2.4, y0: ROOM_FLOOR_Y, y1: 3.9 };
export const PROJECTOR = new THREE.Vector3(-15.2, ROOM_FLOOR_Y, -6.95);
export const LIGHT_ON_TIME = 49.4;

const box = (x0, x1, y0, y1, z0, z1) => {
  const g = new THREE.BoxGeometry(x1 - x0, y1 - y0, z1 - z0);
  g.translate((x0 + x1) / 2, (y0 + y1) / 2, (z0 + z1) / 2);
  return g;
};

export class MemoryRoom {
  constructor(scene) {
    const wallMat = weathered({ color: 0x7c6152, roughness: 0.92, grime: 0.9, moss: 0.4, scale: 0.5, name: 'brick' });
    const trim = weathered({ color: 0x2a2724, roughness: 0.6, metalness: 0.5, grime: 0.6, moss: 0.1, name: 'trim' });
    const paper = weathered({ color: 0x8c7a64, roughness: 0.95, grime: 0.9, moss: 0.12, wetGloss: 0, scale: 0.9, side: THREE.BackSide, name: 'wallpaper' });
    const wood = weathered({ color: 0x3b2a1e, roughness: 0.7, grime: 0.7, moss: 0.1, wetGloss: 0, name: 'floor' });
    const fabric = weathered({ color: 0x4a4038, roughness: 0.95, grime: 0.8, moss: 0.05, wetGloss: 0, name: 'sofa' });

    // Exterior shell of the ground floor (x -30..-12, z -18..2, y 0..4.2).
    const X0 = -30, XF = -12, XI = -12.25, H = 4.2;
    const W = WINDOW;
    const shell = [
      box(XI, XF, 0, W.y0, W.z0, W.z1), // below window
      box(XI, XF, W.y1, H, W.z0, W.z1), // above window
      box(XI, XF, 0, H, W.z1, 2), // right of window
      box(XI, XF, 0, H, -13.6, W.z0), // between door and window
      box(XI, XF, 2.5, H, -15.2, -13.6), // above door
      box(XI, XF, 0, H, -18, -15.2), // left of door
      box(X0, ROOM.x0, 0, H, -18, 2), // back mass
      box(ROOM.x0, XI, 0, H, -18, ROOM.z0), // side masses
      box(ROOM.x0, XI, 0, H, ROOM.z1, 2),
      box(ROOM.x0, XI, ROOM.y1, H, ROOM.z0, ROOM.z1), // slab above the room
      box(ROOM.x0, XI, 0, ROOM.y0, ROOM.z0, ROOM.z1), // slab below
    ];
    // Door recess with a closed door.
    shell.push(box(-12.6, XI, 0, 2.5, -15.2, -13.6).translate(-0.01, 0, 0));
    const shellMesh = new THREE.Mesh(mergeAll(shell), wallMat);
    shellMesh.castShadow = shellMesh.receiveShadow = true;
    scene.add(shellMesh);

    // Window frame and mullion, a sill, and a broken pane.
    const frame = [
      box(XF - 0.02, XF + 0.06, W.y0 - 0.08, W.y0, W.z0 - 0.1, W.z1 + 0.1),
      box(XF - 0.02, XF + 0.06, W.y1, W.y1 + 0.08, W.z0 - 0.1, W.z1 + 0.1),
      box(XF - 0.02, XF + 0.06, W.y0, W.y1, W.z0 - 0.08, W.z0),
      box(XF - 0.02, XF + 0.06, W.y0, W.y1, W.z1, W.z1 + 0.08),
      box(XF - 0.02, XF + 0.05, W.y0, W.y1, -7.03, -6.97).translate(0, 0, -0.75),
      box(XF - 0.05, XF + 0.12, W.y0 - 0.12, W.y0 - 0.04, W.z0 - 0.15, W.z1 + 0.15),
      box(-12.62, -12.58, 0.1, 2.45, -15.1, -13.7), // door leaf
    ];
    const frameMesh = new THREE.Mesh(mergeAll(frame), trim);
    frameMesh.castShadow = true;
    scene.add(frameMesh);

    // Glass: the left pane is intact, the right one is mostly gone.
    const glassMat = new THREE.MeshStandardMaterial({ color: 0x9ab0c0, roughness: 0.04, metalness: 0.0, transparent: true, opacity: 0.12, envMapIntensity: 2.2, depthWrite: false, side: THREE.DoubleSide });
    const pane = new THREE.Mesh(new THREE.PlaneGeometry(W.z1 - W.z0 - 2.1, W.y1 - W.y0), glassMat);
    pane.rotation.y = Math.PI / 2;
    pane.position.set(XF - 0.1, (W.y0 + W.y1) / 2, W.z0 + (W.z1 - W.z0 - 2.1) / 2);
    scene.add(pane);
    const shard = new THREE.Shape();
    shard.moveTo(0, 0); shard.lineTo(1.3, 0); shard.lineTo(1.1, 0.45); shard.lineTo(0.7, 0.3);
    shard.lineTo(0.5, 0.9); shard.lineTo(0.25, 0.55); shard.lineTo(0, 1.25);
    const shardMesh = new THREE.Mesh(new THREE.ShapeGeometry(shard), glassMat);
    shardMesh.rotation.y = Math.PI / 2;
    shardMesh.position.set(XF - 0.1, W.y0 + 0.01, W.z1 - 0.02);
    scene.add(shardMesh);

    // Room interior.
    const R = ROOM;
    const roomBox = new THREE.BoxGeometry(R.x1 - R.x0, R.y1 - R.y0, R.z1 - R.z0);
    roomBox.translate((R.x0 + R.x1) / 2, (R.y0 + R.y1) / 2, (R.z0 + R.z1) / 2);
    // Drop the window-side face (+x) and the floor face (-y): the window looks
    // through the first, and the wooden floor replaces the second.
    const idx = Array.from(roomBox.index.array);
    roomBox.setIndex([...idx.slice(6, 18), ...idx.slice(24)]);
    const walls = new THREE.Mesh(roomBox, paper);
    walls.receiveShadow = true;
    scene.add(walls);
    const floor = new THREE.Mesh(new THREE.PlaneGeometry(R.x1 - R.x0, R.z1 - R.z0).rotateX(-Math.PI / 2), wood);
    floor.position.set((R.x0 + R.x1) / 2, R.y0 + 0.005, (R.z0 + R.z1) / 2);
    floor.receiveShadow = true;
    scene.add(floor);

    // Furniture, pushed aside and left where it was.
    const furn = [];
    furn.push(box(-17.55, -16.7, R.y0, R.y0 + 0.45, -11.4, -9.0)); // sofa seat
    furn.push(box(-17.55, -17.3, R.y0, R.y0 + 0.9, -11.4, -9.0)); // sofa back
    const sofa = new THREE.Mesh(mergeAll(furn), fabric);
    sofa.castShadow = sofa.receiveShadow = true;
    scene.add(sofa);
    const woodParts = [
      box(-14.1, -13.1, R.y0 + 0.72, R.y0 + 0.76, -3.9, -2.8), // side table top
      box(-14.05, -14.0, R.y0, R.y0 + 0.72, -3.85, -3.8),
      box(-13.2, -13.15, R.y0, R.y0 + 0.72, -3.85, -3.8),
      box(-14.05, -14.0, R.y0, R.y0 + 0.72, -2.9, -2.85),
      box(-13.2, -13.15, R.y0, R.y0 + 0.72, -2.9, -2.85),
      box(-17.55, -17.2, R.y0, R.y0 + 2.0, -5.2, -3.2), // bookshelf
    ];
    for (let i = 0; i < 4; i++) woodParts.push(box(-17.5, -17.15, R.y0 + 0.4 + i * 0.45, R.y0 + 0.43 + i * 0.45, -5.15, -3.25));
    // A chair lying on its side.
    const chair = [box(0, 0.45, 0, 0.04, 0, 0.45), box(0, 0.04, 0, 0.5, 0, 0.45), box(0.4, 0.44, -0.45, 0, 0.0, 0.04), box(0.4, 0.44, -0.45, 0, 0.41, 0.45)];
    const chairGeo = mergeAll(chair).rotateZ(Math.PI / 2).translate(-13.6, R.y0 + 0.45, -10.4);
    woodParts.push(chairGeo);
    const woodMesh = new THREE.Mesh(mergeAll(woodParts), wood);
    woodMesh.castShadow = woodMesh.receiveShadow = true;
    scene.add(woodMesh);
    // Books.
    const books = [];
    for (let s = 0; s < 3; s++) {
      for (let b = 0; b < 9; b++) {
        if ((b * 7 + s * 3) % 5 === 0) continue;
        const h = 0.24 + ((b * 13 + s) % 5) * 0.025;
        books.push(box(-17.5, -17.25, R.y0 + 0.43 + s * 0.45, R.y0 + 0.43 + s * 0.45 + h, -5.1 + b * 0.2, -4.94 + b * 0.2));
      }
    }
    const bookMesh = new THREE.Mesh(mergeAll(books), weathered({ color: 0x5a3b30, roughness: 0.85, grime: 0.6, moss: 0, wetGloss: 0, name: 'books' }));
    scene.add(bookMesh);

    // A child's ball under the table, and the framed photograph.
    const ball = new THREE.Mesh(new THREE.SphereGeometry(0.11, 16, 12), weathered({ color: 0x8a3a2a, roughness: 0.55, grime: 0.6, moss: 0, wetGloss: 0, name: 'ball' }));
    ball.position.set(-13.5, R.y0 + 0.11, -3.4);
    ball.castShadow = true;
    scene.add(ball);
    const photo = new THREE.Mesh(new THREE.PlaneGeometry(0.42, 0.32), new THREE.MeshStandardMaterial({ map: createPhotoTexture(), roughness: 0.4 }));
    photo.rotation.y = Math.PI / 2;
    photo.position.set(R.x0 + 0.02, R.y0 + 1.75, -7.4);
    scene.add(photo);
    const photoFrame = new THREE.Mesh(box(R.x0 + 0.005, R.x0 + 0.015, R.y0 + 1.56, R.y0 + 1.94, -7.67, -7.13), trim);
    scene.add(photoFrame);

    // The lamp that still works: a floor lamp in the corner.
    const lampParts = [box(-17.1, -16.9, R.y0, R.y0 + 0.03, -2.9, -2.7), box(-17.02, -16.98, R.y0, R.y0 + 1.45, -2.82, -2.78)];
    const lampBase = new THREE.Mesh(mergeAll(lampParts), trim);
    scene.add(lampBase);
    this.shadeMat = new THREE.MeshStandardMaterial({ color: 0x3a2e22, emissive: 0x000000, roughness: 0.9, side: THREE.DoubleSide });
    const shade = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.24, 0.3, 20, 1, true), this.shadeMat);
    shade.position.set(-17.0, R.y0 + 1.55, -2.8);
    scene.add(shade);

    this.light = new THREE.PointLight(0xffb36b, 0, 7.5, 2);
    this.light.position.set(-16.5, R.y0 + 1.7, -3.3);
    this.light.castShadow = false;
    scene.add(this.light);
    // What leaves through the window: a shadowed spot throws the window's
    // shape onto the pavement, and a faint shaft hangs in the rain.
    this.spill = new THREE.SpotLight(0xffb06a, 0, 15, 0.62, 0.8, 2);
    this.spill.position.set(-15.4, 2.55, -6.95);
    this.spill.target.position.set(-8.6, 0.0, -6.95);
    this.spill.castShadow = true;
    this.spill.shadow.mapSize.set(512, 512);
    this.spill.shadow.camera.near = 0.4;
    this.spill.shadow.camera.far = 15;
    this.spill.shadow.bias = -0.0006;
    this.spill.shadow.normalBias = 0.02;
    scene.add(this.spill, this.spill.target);
    this.shaft = createLightCone(2.5, 7.5, 0xffb06a);
    this.shaft.position.copy(this.spill.position);
    this.shaft.quaternion.setFromUnitVectors(new THREE.Vector3(0, -1, 0), this.spill.target.position.clone().sub(this.spill.position).normalize());
    scene.add(this.shaft);
    this.on = 0;
  }

  update(t, time, dawn) {
    // The lamp stutters on as the robot passes, then holds.
    let on = 0;
    const dt = t - LIGHT_ON_TIME;
    if (dt > 0) {
      on = 1;
      if (dt < 1.4) {
        const k = Math.floor(dt * 18);
        on = [0, 1, 0, 0, 1, 1, 0, 1, 0, 1, 1, 1, 0, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1][k] ?? 1;
        on *= 0.6 + 0.4 * smoothstep(0, 1.4, dt);
      }
      on *= 0.93 + 0.07 * Math.sin(time * 13.0) * Math.sin(time * 3.7);
    }
    this.on = on;
    const k = on * (1 - dawn * 0.3);
    this.light.intensity = 30 * k;
    this.spill.intensity = 34 * k;
    this.shaft.material.uniforms.uIntensity.value = 0.4 * k;
    this.shadeMat.emissive.setRGB(1.0, 0.62, 0.3).multiplyScalar(2.4 * k);
  }
}
