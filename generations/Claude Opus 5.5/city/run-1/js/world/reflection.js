// Planar reflection for the wet street. The scene is rendered once more from
// a camera mirrored under the ground plane, at reduced resolution, into a
// mipmapped target so rough asphalt can sample blurry reflections and puddles
// sharp ones.
import * as THREE from 'three';

export const LAYER_NO_REFLECT = 2;

export class PlanarReflection {
  constructor({ height = 0, scale = 0.5 } = {}) {
    this.height = height;
    this.scale = scale;
    this.rt = new THREE.WebGLRenderTarget(2, 2, {
      type: THREE.HalfFloatType,
      generateMipmaps: true,
      minFilter: THREE.LinearMipmapLinearFilter,
      magFilter: THREE.LinearFilter,
    });
    this.camera = new THREE.PerspectiveCamera();
    this.camera.layers.set(0);
    this.textureMatrix = new THREE.Matrix4();
    this.strength = 1;
    this.enabled = true;

    this._normal = new THREE.Vector3(0, 1, 0);
    this._planePos = new THREE.Vector3();
    this._camPos = new THREE.Vector3();
    this._rot = new THREE.Matrix4();
    this._look = new THREE.Vector3();
    this._target = new THREE.Vector3();
    this._view = new THREE.Vector3();
    this._plane = new THREE.Plane();
    this._clip = new THREE.Vector4();
    this._q = new THREE.Vector4();
  }

  setSize(w, h) {
    this.rt.setSize(Math.max(2, Math.round(w * this.scale)), Math.max(2, Math.round(h * this.scale)));
  }

  update(renderer, scene, camera) {
    if (!this.enabled) return;
    const n = this._normal;
    const vc = this.camera;
    this._camPos.setFromMatrixPosition(camera.matrixWorld);
    this._planePos.set(this._camPos.x, this.height, this._camPos.z);
    this._view.subVectors(this._planePos, this._camPos);
    if (this._view.dot(n) > 0) return; // camera below the plane

    this._view.reflect(n).negate().add(this._planePos);
    this._rot.extractRotation(camera.matrixWorld);
    this._look.set(0, 0, -1).applyMatrix4(this._rot).add(this._camPos);
    this._target.subVectors(this._planePos, this._look).reflect(n).negate().add(this._planePos);

    vc.position.copy(this._view);
    vc.up.set(0, 1, 0).applyMatrix4(this._rot).reflect(n);
    vc.lookAt(this._target);
    vc.near = camera.near;
    vc.far = camera.far;
    vc.updateMatrixWorld();
    vc.projectionMatrix.copy(camera.projectionMatrix);

    // World position -> reflection texture coordinates.
    this.textureMatrix.set(0.5, 0, 0, 0.5, 0, 0.5, 0, 0.5, 0, 0, 0.5, 0.5, 0, 0, 0, 1);
    this.textureMatrix.multiply(vc.projectionMatrix).multiply(vc.matrixWorldInverse);

    // Oblique near plane so nothing below the street leaks into the mirror.
    this._plane.setFromNormalAndCoplanarPoint(n, this._planePos).applyMatrix4(vc.matrixWorldInverse);
    const c = this._clip.set(this._plane.normal.x, this._plane.normal.y, this._plane.normal.z, this._plane.constant);
    const p = vc.projectionMatrix.elements;
    const q = this._q;
    q.x = (Math.sign(c.x) + p[8]) / p[0];
    q.y = (Math.sign(c.y) + p[9]) / p[5];
    q.z = -1;
    q.w = (1 + p[10]) / p[14];
    c.multiplyScalar(2 / c.dot(q));
    p[2] = c.x;
    p[6] = c.y;
    p[10] = c.z + 1 - 0.003;
    p[14] = c.w;
    vc.projectionMatrixInverse.copy(vc.projectionMatrix).invert();

    const prevTarget = renderer.getRenderTarget();
    renderer.setRenderTarget(this.rt);
    renderer.clear();
    renderer.render(scene, vc);
    renderer.setRenderTarget(prevTarget);
  }
}
