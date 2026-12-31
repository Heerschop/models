// Director Mode: step off the dolly and explore.
//
// Six viewpoints, each reached with a crane-like move (the camera lifts over
// the city on long trips), free look and flight with mouse and keyboard, and
// an orbiting follow camera that stays with the robot.
import * as THREE from 'three';
import { clamp, damp, ease, lerp } from '../core/util.js';

export const VIEWPOINTS = [
  { key: 'aerial', name: 'Aerial City View', pos: [250, 210, 300], target: [0, 30, -170], fov: 40 },
  { key: 'street', name: 'Street Level', pos: [2.6, 1.65, 33], target: [-2.5, 3.2, -8], fov: 42 },
  { key: 'robot', name: 'Robot Follow', follow: true, fov: 36 },
  { key: 'memory', name: 'Memory Discovery', pos: [-9.2, 1.15, -8.9], target: [-14.6, 1.0, -6.3], fov: 36, story: { from: 60, to: 79.5, seek: 63.5 } },
  { key: 'rooftop', name: 'Rooftop Panorama', pos: [14.5, 114.6, 17], target: [-8, 25, -300], fov: 46 },
  { key: 'sunrise', name: 'Sunrise Finale', pos: [-1.5, 58, 56], target: [0, 38, -1000], fov: 40, story: { from: 100, to: 118, seek: 106 } },
];

const _m = new THREE.Matrix4();
const _up = new THREE.Vector3(0, 1, 0);

function lookQuat(pos, target, out) {
  _m.lookAt(pos, target, _up);
  return out.setFromRotationMatrix(_m);
}

export class Director {
  constructor(dom, { getRobot, onSeek }) {
    this.dom = dom;
    this.getRobot = getRobot;
    this.onSeek = onSeek;
    this.active = false;
    this.mode = 'fly';
    this.view = 0;

    this.pos = new THREE.Vector3();
    this.quat = new THREE.Quaternion();
    this.fov = 40;
    this.yaw = 0;
    this.pitch = 0;
    this.yawGoal = 0;
    this.pitchGoal = 0;
    this.vel = new THREE.Vector3();
    // Orbit (robot follow).
    this.orbit = { yaw: 0.6, pitch: 0.18, dist: 2.4, yawGoal: 0.6, pitchGoal: 0.18, distGoal: 2.4 };
    this.transition = null;
    this.keys = new Set();
    this.focus = 20;
    this.aperture = 0;

    this._bind();
  }

  _bind() {
    const el = this.dom;
    let drag = null;
    el.addEventListener('pointerdown', (e) => {
      if (!this.active) return;
      drag = { x: e.clientX, y: e.clientY, button: e.button, shift: e.shiftKey };
      el.setPointerCapture(e.pointerId);
    });
    el.addEventListener('pointermove', (e) => {
      if (!this.active || !drag) return;
      const dx = e.clientX - drag.x, dy = e.clientY - drag.y;
      drag.x = e.clientX; drag.y = e.clientY;
      if (this.transition) return;
      if (this.mode === 'orbit') {
        this.orbit.yawGoal -= dx * 0.006;
        this.orbit.pitchGoal = clamp(this.orbit.pitchGoal + dy * 0.004, -0.15, 1.3);
      } else if (drag.button === 2 || drag.shift) {
        // Pan in the view plane.
        const s = Math.max(0.02, this.pos.y * 0.004);
        const right = new THREE.Vector3(1, 0, 0).applyQuaternion(this.quat);
        const up = new THREE.Vector3(0, 1, 0).applyQuaternion(this.quat);
        this.pos.addScaledVector(right, -dx * s).addScaledVector(up, dy * s);
      } else {
        this.yawGoal -= dx * 0.0032;
        this.pitchGoal = clamp(this.pitchGoal - dy * 0.0032, -1.45, 1.45);
      }
    });
    const end = (e) => { drag = null; try { el.releasePointerCapture(e.pointerId); } catch { /* not captured */ } };
    el.addEventListener('pointerup', end);
    el.addEventListener('pointercancel', end);
    el.addEventListener('contextmenu', (e) => { if (this.active) e.preventDefault(); });
    el.addEventListener('wheel', (e) => {
      if (!this.active || this.transition) return;
      e.preventDefault();
      const d = Math.sign(e.deltaY) * Math.min(Math.abs(e.deltaY), 120) / 120;
      if (this.mode === 'orbit') {
        this.orbit.distGoal = clamp(this.orbit.distGoal * (1 + d * 0.15), 0.9, 14);
      } else {
        const fwd = new THREE.Vector3(0, 0, -1).applyQuaternion(this.quat);
        const step = Math.max(0.6, this.pos.y * 0.12);
        this.vel.addScaledVector(fwd, -d * step * 6);
      }
    }, { passive: false });
    addEventListener('keydown', (e) => {
      if (!this.active || e.target.closest?.('input, select, textarea')) return;
      this.keys.add(e.code);
    });
    addEventListener('keyup', (e) => this.keys.delete(e.code));
    addEventListener('blur', () => this.keys.clear());
  }

  // Take over from the film camera without a jump.
  enter(fromPos, fromQuat, fov) {
    this.active = true;
    this.pos.copy(fromPos);
    this.quat.copy(fromQuat);
    this.fov = fov;
    this._syncAnglesFromQuat();
    this.mode = 'fly';
    this.view = -1;
    this.transition = null;
    this.vel.set(0, 0, 0);
  }

  exit() {
    this.active = false;
    this.transition = null;
    this.keys.clear();
  }

  _syncAnglesFromQuat() {
    const e = new THREE.Euler().setFromQuaternion(this.quat, 'YXZ');
    this.yaw = this.yawGoal = e.y;
    this.pitch = this.pitchGoal = e.x;
  }

  // Where a viewpoint wants the camera right now.
  _viewPose(v, outPos, outQuat) {
    if (v.follow) {
      const r = this.getRobot();
      const o = this.orbit;
      const yaw = r.yaw + o.yaw;
      outPos.set(
        r.head.x + Math.sin(yaw) * Math.cos(o.pitch) * o.dist,
        r.head.y + Math.sin(o.pitch) * o.dist,
        r.head.z + Math.cos(yaw) * Math.cos(o.pitch) * o.dist
      );
      outPos.y = Math.max(outPos.y, r.ground + 0.2);
      lookQuat(outPos, r.head, outQuat);
      return r.head;
    }
    outPos.set(...v.pos);
    const tgt = new THREE.Vector3(...v.target);
    lookQuat(outPos, tgt, outQuat);
    return tgt;
  }

  select(index, currentT) {
    const v = VIEWPOINTS[index];
    if (!v) return;
    this.view = index;
    if (v.follow) {
      this.orbit.yaw = this.orbit.yawGoal = 0.7;
      this.orbit.pitch = this.orbit.pitchGoal = 0.2;
      this.orbit.dist = this.orbit.distGoal = 2.4;
    }
    // Some viewpoints belong to a moment in the story.
    let seek = null;
    if (v.story && (currentT < v.story.from || currentT > v.story.to)) seek = v.story.seek;
    const endPos = new THREE.Vector3();
    const endQuat = new THREE.Quaternion();
    this._viewPose(v, endPos, endQuat);
    const dist = this.pos.distanceTo(endPos);
    const duration = seek !== null ? 2.2 : clamp(1.8 + dist / 260, 1.8, 4.2);
    this.transition = {
      v, t: 0, duration,
      fromPos: this.pos.clone(), fromQuat: this.quat.clone(), fromFov: this.fov,
      lift: dist > 40 ? clamp(dist * 0.25, 10, 160) : 0,
      seek, seeked: false,
    };
    if (seek !== null) this.onSeek?.(seek, duration);
  }

  reset(currentT) {
    if (this.view >= 0) this.select(this.view, currentT);
    else this.select(1, currentT);
  }

  update(dt, currentT) {
    const tr = this.transition;
    if (tr) {
      tr.t += dt;
      const u = clamp(tr.t / tr.duration);
      const e = ease.inOutCubic(u);
      const endPos = new THREE.Vector3();
      const endQuat = new THREE.Quaternion();
      this._viewPose(tr.v, endPos, endQuat);
      // Cubic Bezier with lifted handles: long moves arc over the rooftops.
      const p0 = tr.fromPos, p3 = endPos;
      const p1 = p0.clone().lerp(p3, 0.25); p1.y = Math.max(p0.y, p3.y) + tr.lift;
      const p2 = p0.clone().lerp(p3, 0.75); p2.y = Math.max(p0.y, p3.y) + tr.lift;
      const a = 1 - e;
      this.pos.set(0, 0, 0)
        .addScaledVector(p0, a * a * a).addScaledVector(p1, 3 * a * a * e)
        .addScaledVector(p2, 3 * a * e * e).addScaledVector(p3, e * e * e);
      this.quat.copy(tr.fromQuat).slerp(endQuat, ease.inOutSine(clamp(u * 1.08)));
      this.fov = lerp(tr.fromFov, tr.v.fov, e);
      if (u >= 1) {
        this.transition = null;
        this.mode = tr.v.follow ? 'orbit' : 'fly';
        this._syncAnglesFromQuat();
        this.vel.set(0, 0, 0);
      }
    } else if (this.mode === 'orbit') {
      const o = this.orbit;
      o.yaw = damp(o.yaw, o.yawGoal, 8, dt);
      o.pitch = damp(o.pitch, o.pitchGoal, 8, dt);
      o.dist = damp(o.dist, o.distGoal, 8, dt);
      this._viewPose(VIEWPOINTS[2], this.pos, this.quat);
    } else {
      this.yaw = damp(this.yaw, this.yawGoal, 12, dt);
      this.pitch = damp(this.pitch, this.pitchGoal, 12, dt);
      this.quat.setFromEuler(new THREE.Euler(this.pitch, this.yaw, 0, 'YXZ'));
      // Keyboard flight; faster the higher you are.
      const k = this.keys;
      const speed = Math.max(2.5, this.pos.y * 0.6) * (k.has('ShiftLeft') || k.has('ShiftRight') ? 3 : 1);
      const fwd = new THREE.Vector3(0, 0, -1).applyQuaternion(this.quat);
      const right = new THREE.Vector3(1, 0, 0).applyQuaternion(this.quat);
      const move = new THREE.Vector3();
      if (k.has('KeyW') || k.has('ArrowUp')) move.add(fwd);
      if (k.has('KeyS') || k.has('ArrowDown')) move.sub(fwd);
      if (k.has('KeyD') || k.has('ArrowRight')) move.add(right);
      if (k.has('KeyA') || k.has('ArrowLeft')) move.sub(right);
      if (k.has('KeyE')) move.y += 1;
      if (k.has('KeyQ')) move.y -= 1;
      if (move.lengthSq() > 0) this.vel.addScaledVector(move.normalize(), speed * dt * 6);
      this.vel.multiplyScalar(Math.exp(-5 * dt));
      this.pos.addScaledVector(this.vel, dt);
    }
    this.pos.y = Math.max(this.pos.y, 0.25);

    // Depth of field only where it reads: on the robot.
    if (this.mode === 'orbit' || tr?.v.follow) {
      this.focus = this.orbit.dist;
      this.aperture = 1.0;
    } else {
      this.focus = 40;
      this.aperture = 0;
    }
    void currentT;
  }
}
