// ───────────────────────────── the stag: motion ─────────────────────────────
const STRIDE = 1.55;   // metres per gait cycle

// two-bone IK in the leg's (y, z) plane. Angle θ: segment direction (−cosθ, −sinθ); joint bends forward.
function ik2(Hy, Hz, Ty, Tz, a, b) {
  const dy = Ty - Hy, dz = Tz - Hz;
  const D = clamp(Math.hypot(dy, dz), Math.abs(a - b) + 1e-3, a + b - 1e-4);
  const thD = Math.atan2(-dz, -dy);
  const al = Math.acos(clamp((a * a + D * D - b * b) / (2 * a * D), -1, 1));
  const th1 = thD - al;
  const Jy = Hy - a * Math.cos(th1), Jz = Hz - a * Math.sin(th1);
  const th2 = Math.atan2(-(Tz - Jz), -(Ty - Jy));
  return [th1, th2];
}

function createStag(scene, onStep) {
  const R = createStagModel(scene);
  const tmp = V3(), tmp2 = V3();
  const out = {
    root: R.root, rig: R,
    headPos: V3(), nosePos: V3(), noseDir: V3(), antlerPos: V3(), chestPos: V3(), fwd: V3(), right: V3(),
    sampleAntlerPoint(target) {
      const e = R.antlerPts[(Math.random() * R.antlerPts.length) | 0];
      return target.copy(e.p).applyMatrix4(e.g.matrixWorld);
    },
    update
  };

  function update(S) {
    const W = S.W;
    // ── placement
    const gy = groundH(S.x, S.z);
    R.root.position.set(S.x, gy, S.z);
    R.root.rotation.y = S.yaw;
    R.root.updateMatrixWorld();
    out.fwd.set(Math.sin(S.yaw), 0, Math.cos(S.yaw));
    out.right.set(Math.cos(S.yaw), 0, -Math.sin(S.yaw)).negate();   // = fwd × up
    const cy = Math.cos(S.yaw), sy = Math.sin(S.yaw);
    const footWorld = (x, z) => tmp.set(S.x + sy * z + cy * x, 0, S.z + cy * z - sy * x);   // root-local (x, z) → world

    // ── gait
    const walk = sstep(.04, .7, S.speed);
    const phi = S.dist / STRIDE;
    const hF = groundH(footWorld(0, .6).x, tmp.z), hB = groundH(footWorld(0, -.62).x, tmp.z);
    const slope = -Math.atan2(hF - hB, 1.22);
    const breath = Math.sin(W * 1.7);
    const rear = S.rear, bow = S.bow;
    const P = slope * (1 - rear) - rear * .95 + bow * .07 + walk * .014 * Math.sin(4 * Math.PI * phi + 1) + S.crouch * .05;
    const pivY = 1.45 - walk * .03 * Math.cos(4 * Math.PI * phi) - rear * .13 - S.crouch * .2 - bow * .06;
    R.pivot.position.y = pivY;
    R.pivot.rotation.x = P;
    R.pivot.rotation.z = walk * .028 * Math.sin(2 * Math.PI * phi) + S.sway * .04 * Math.sin(W * .9);
    R.torso.scale.set(1 + breath * .01, 1 + breath * .014, 1);
    const cP = Math.cos(P), sP = Math.sin(P);
    const attach = (a) => [pivY + a.y * cP - (.62 + a.z) * sP, -.62 + a.y * sP + (.62 + a.z) * cP];

    for (const L of R.legs) {
      // foot trajectory (root space)
      const psi = ((phi + L.offset) % 1 + 1) % 1, beta = .62;
      let dz, lift = 0, curl = 0;
      if (psi < beta) dz = (.5 - psi / beta) * STRIDE * beta;
      else { const u = (psi - beta) / (1 - beta); dz = -STRIDE * beta / 2 + easeSine(u) * STRIDE * beta; lift = Math.sin(Math.PI * u); curl = lift; }
      dz *= walk; lift *= walk * (L.front ? .22 : .18); curl *= walk;
      let fz = L.home + dz;
      if (L.front && L.side < 0) { fz += bow * .42; lift += Math.sin(Math.PI * clamp(S.bowStep)) * .18 * (1 - walk); }
      const fx = L.side * .19;
      const wp = footWorld(fx, fz);
      const fy = groundH(wp.x, wp.z) - gy + lift;
      // hoof lands → glowing print
      if (walk > .3 && L.prevPsi >= beta && psi < beta && psi < .2 && onStep) onStep(tmp2.set(wp.x, 0, wp.z), L);
      L.prevPsi = psi;

      const [Hy, Hz] = attach(L.attach);
      if (L.front) {
        const th3 = curl * 1.15;
        const Ty = fy + .13 * Math.cos(th3), Tz = fz + .13 * Math.sin(th3);
        let [t1, t2] = ik2(Hy, Hz, Ty, Tz, L.la, L.lb);
        let a = t1 - P, b = t2 - t1, c = th3 - t2;
        // rearing: fold the forelegs to the chest and paw the air
        const tuck = sstep(0, .45, rear);
        const pw = S.paw * Math.sin(W * 6.5 + (L.side > 0 ? 0 : Math.PI));
        a = lerp(a, -.8 + pw * .45, tuck);
        b = lerp(b, 1.95 - Math.max(0, pw) * .7, tuck);
        c = lerp(c, .75, tuck);
        L.a.rotation.x = a; L.b.rotation.x = b; L.c.rotation.x = c;
      } else {
        const th3 = -curl * .5, th4 = curl * .9;
        const fey = fy + .13 * Math.cos(th4), fez = fz + .13 * Math.sin(th4);
        const Ty = fey + .44 * Math.cos(th3), Tz = fez + .44 * Math.sin(th3);
        const [t1, t2] = ik2(Hy, Hz, Ty, Tz, L.la, L.lb);
        L.a.rotation.x = t1 - P; L.b.rotation.x = t2 - t1; L.c.rotation.x = th3 - t2; L.d.rotation.x = th4 - th3;
      }
    }

    // ── neck & head
    const nod = walk * .05 * Math.sin(4 * Math.PI * phi + 1.2);
    R.neckYaw.rotation.y = S.headYaw * .55;
    R.neck.rotation.x = S.neckPitch + nod;
    R.head.rotation.x = S.headPitch - S.neckPitch - P - nod * .6;
    R.head.rotation.y = S.headYaw * .45;
    R.head.rotation.z = S.headTilt;
    for (const e of R.ears) {
      const s = e.userData.side, f = s < 0 ? S.earL : S.earR;
      e.rotation.set(-.3 - f * .7 + S.earsBack * .5, s * .5, -s * (.85 + f * .35 + S.earsBack * .3));
    }
    R.tailG.rotation.x = .45 + S.tail * .9 + rear * .4;

    // ── light
    R.antlerMat.uniforms.uGlow.value = S.glow;
    R.light.intensity = 2.5 + S.glow * 4.5;
    R.light.distance = 14 + S.glow * 5;
    R.halo.material.opacity = 1;
    R.halo.material.color.setRGB(.5, .85, 1).multiplyScalar(.1 * Math.min(S.glow, 3) + .012 * Math.max(0, S.glow - 3));
    R.halo.scale.setScalar(2.2 + Math.min(S.glow, 4) * .3);
    STAG_U.uSpeck.value = .25 + S.glow * .18;

    R.root.updateMatrixWorld(true);
    R.head.getWorldPosition(out.headPos);
    R.antlerCenter.getWorldPosition(out.antlerPos);
    out.nosePos.set(0, -.085, .42).applyMatrix4(R.head.matrixWorld);
    out.noseDir.set(0, -.35, 1).transformDirection(R.head.matrixWorld);
    out.chestPos.set(0, 0, .5).applyMatrix4(R.body.matrixWorld);
  }
  return out;
}
