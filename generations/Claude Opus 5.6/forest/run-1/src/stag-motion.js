// stag-motion.js: how the stag moves. A "take" is a path, a speed curve and a performance (gaze, ears, bow...).
// Every hoofbeat is solved up front and planted in world space, so feet never slide and any moment can be posed directly.
(function (M) {
  'use strict';
  const { clamp, lerp, smooth, fract, V3 } = M, { BONE: B, J } = M;
  const UP = V3(0, 1, 0), X = V3(1, 0, 0);

  // feet: hind-left, fore-left, hind-right, fore-right
  const FEET = [
    { hind: true, side: 1, bone: B.hl, z: -0.605, x: 0.115 }, { hind: false, side: 1, bone: B.fl, z: 0.365, x: 0.105 },
    { hind: true, side: -1, bone: B.hr, z: -0.605, x: 0.115 }, { hind: false, side: -1, bone: B.fr, z: 0.365, x: 0.105 },
  ];
  const GAIT = {
    walk: { off: [0, 0.75, 0.5, 0.25], duty: 0.61, stride: (v) => 0.75 + 0.45 * v, lift: [0.1, 0.15], drop: 0.012 },
    gallop: { off: [0, 0.52, 0.86, 0.38], duty: 0.23, stride: () => 4.3, lift: [0.34, 0.4], drop: 0.085 },
  };

  // o: { path:[[x,z]..], dur, speed:track, gait, ground:(x,z)=>y, start, leap:{t0,t1,h}, act:{...tracks} }
  M.makeTake = (o) => {
    const G = GAIT[o.gait || 'walk'], curve = new THREE.CatmullRomCurve3(o.path.map(([x, z]) => V3(x, 0, z)), false, 'centripetal');
    const total = curve.getLength(), dt = 1 / 120, N = Math.ceil(o.dur / dt) + 2, s = new Float32Array(N), ph = new Float32Array(N);
    s[0] = o.start || 1.5; ph[0] = o.phase ?? 0.13;
    if (o.leap) { let c = 0; for (let t = 0; t < o.leap.t0; t += dt) c += (o.speed(t) / G.stride(o.speed(t))) * dt; ph[0] = fract(0.43 - c); } // leave the ground just after the hind legs push off
    for (let i = 1; i < N; i++) {
      const t = i * dt, v = Math.max(0, o.speed(t)); s[i] = s[i - 1] + v * dt;
      const air = o.leap && t > o.leap.t0 && t < o.leap.t1; // all four feet stay off the ground for the leap
      ph[i] = ph[i - 1] + (air ? 0 : (v / G.stride(v)) * dt);
    }
    const look = (A, t) => { const f = clamp(t / dt, 0, N - 1.001), i = Math.floor(f); return lerp(A[i], A[i + 1], f - i); };
    const S = (t) => look(s, t), PH = (t) => look(ph, t);
    const at = (d, out) => curve.getPointAt(clamp(d / total), out), tan = (d, out) => curve.getTangentAt(clamp(d / total), out);
    const ground = o.ground || (() => 0);

    // solve every hoofbeat
    const p = V3(), q = V3();
    const spot = (f, d) => { at(d + f.z, p); tan(d + f.z, q); const v = V3(p.x + q.z * f.x * f.side, 0, p.z - q.x * f.x * f.side); v.y = ground(v.x, v.z); return v; };
    const steps = FEET.map((f, fi) => {
      const L = [], u0 = ph[0] + G.off[fi]; let k = Math.floor(u0), planted = fract(u0) < G.duty;
      const midPos = (kk, i) => { const want = kk + G.duty / 2 - G.off[fi]; let j = i; while (j < N - 1 && ph[j] < want) j++; return spot(f, s[j]); };
      if (planted) L.push({ land: -10, lift: 1e9, pos: midPos(k, 0) }); else L.push({ land: -10, lift: -0.05, pos: spot(f, s[0] - G.stride(1) * 0.3) });
      for (let i = 1; i < N; i++) {
        const u = ph[i] + G.off[fi];
        if (planted && u >= k + G.duty) { L[L.length - 1].lift = i * dt; planted = false; }
        else if (!planted && u >= k + 1) { k++; planted = true; L.push({ land: i * dt, lift: 1e9, pos: midPos(k, i) }); }
      }
      if (!planted) { const e = L[L.length - 1]; if (o.speed(o.dur) < 0.05) L.push({ land: e.lift + 0.5, lift: 1e9, pos: spot(f, s[N - 1]) }); }
      return L;
    });
    const beats = [];
    steps.forEach((L, fi) => L.forEach((e) => { if (e.land > 0) beats.push({ t: e.land, p: e.pos, hind: FEET[fi].hind }); }));
    beats.sort((a, b) => a.t - b.t);
    return { ...o, G, S, PH, at, tan, steps, beats, ground, act: o.act || {} };
  };

  // ---------- posing ----------
  const mk = () => ({ m: new THREE.Matrix4(), q: new THREE.Quaternion() });
  const Q = (x, y, z) => new THREE.Quaternion().setFromEuler(new THREE.Euler(x, y, z, 'YXZ'));
  const place = (out, q, target, bind) => { // rigid transform with rotation q that carries `bind` to `target`
    out.q.copy(q); const v = bind.clone().applyQuaternion(q); out.m.makeRotationFromQuaternion(q).setPosition(target.x - v.x, target.y - v.y, target.z - v.z); return out;
  };
  const on = (f, bind) => bind.clone().applyMatrix4(f.m);
  const mir = (v, s) => V3(v.x * s, v.y, v.z);
  const aim = (bodyQ, a, b, A, C) => { // orient a limb segment, keeping the body's yaw so hooves face forward
    const from = b.clone().sub(a).normalize().applyQuaternion(bodyQ), to = C.clone().sub(A).normalize();
    return new THREE.Quaternion().setFromUnitVectors(from, to).multiply(bodyQ);
  };
  const val = (f, t, d = 0) => (f ? f(t) : d);
  const LEN = {
    hum: J.shoulder.distanceTo(J.elbow), rad: J.elbow.distanceTo(J.carpus), can: J.carpus.distanceTo(J.fetF),
    fem: J.hip.distanceTo(J.stifle), tib: J.stifle.distanceTo(J.hock), met: J.hock.distanceTo(J.fetH),
  };
  const side3 = (a, b, c) => Math.sqrt(Math.max(1e-6, a * a + b * b - 2 * a * b * Math.cos(c)));

  // Returns bone matrices plus the few world points the film needs (antler centre, eyes, nostrils...).
  M.poseStag = (T, t, bones, out) => {
    const { G, act } = T, d = T.S(t), ph = T.PH(t) * Math.PI * 2, v = clamp(T.speed(t) / 1.0), gallop = T.gait === 'gallop' ? 1 : 0, walk = (1 - gallop) * v;
    const n = (f, k) => M.noise(t * f, k * 7.3, k * 1.7); // life: small, never-repeating motion

    // leap: ballistic arc over a window, body pitching through it
    let air = 0, lu = 0, lp = 0;
    if (T.leap) { const { t0, t1, h } = T.leap; lu = clamp((t - t0) / (t1 - t0)); air = 4 * h * lu * (1 - lu); lp = smooth(t0 - 0.22, t0 + 0.04, t) * (1 - smooth(t1 - 0.05, t1 + 0.24, t)); }

    const cp = V3(), hp = V3(), ct = V3(), ht = V3();
    T.at(d + J.chest.z, cp); T.tan(d + J.chest.z, ct); T.at(d + J.hips.z, hp); T.tan(d + J.hips.z, ht);
    const breath = Math.sin(t * 1.9 + 0.4) * 0.5 + 0.5, bow = val(act.bow, t), proud = val(act.proud, t);
    const chestY = walk * (0.014 * Math.cos(2 * ph + 0.6)) + gallop * (0.055 * Math.sin(ph - 0.4)) + 0.004 * breath * (1 - v) - bow * 0.4 + proud * 0.012;
    const hipY = walk * (0.016 * Math.cos(2 * ph + 2.2)) + gallop * (0.06 * Math.sin(ph + 2.0)) + 0.002 * breath - bow * 0.03;
    cp.y = T.ground(cp.x, cp.z) + J.chest.y - G.drop + chestY + air; hp.y = T.ground(hp.x, hp.z) + J.hips.y - G.drop + hipY + air;
    const pitchLeap = lp * lerp(0.42, -0.42, smooth(0.05, 0.95, lu)); cp.y += Math.sin(pitchLeap) * 0.42; hp.y -= Math.sin(pitchLeap) * 0.42;
    const sway = walk * 0.018 * Math.sin(ph + 0.4) + (1 - v) * 0.008 * n(0.23, 3);
    cp.x += ct.z * sway; cp.z -= ct.x * sway; hp.x -= ht.z * sway * 1.2; hp.z += ht.x * sway * 1.2;
    const slope = Math.atan2(cp.y - hp.y, 0.92), flex = gallop * (1 - lp) * 0.2 * Math.sin(ph + 0.55) + lp * 0.1 * Math.sin(lu * 6.28);
    const yawC = Math.atan2(ct.x, ct.z), yawH = Math.atan2(ht.x, ht.z);
    const qC = Q(-slope * 0.92 + flex * 0.8 + bow * 0.05, yawC, walk * 0.03 * Math.sin(ph + 1.0)), qH = Q(-slope * 0.92 - flex, yawH, -walk * 0.045 * Math.sin(ph + 0.9));

    const F = {}; const f = (k) => (F[k] = F[k] || mk());
    place(f('chest'), qC, cp, J.chest); place(f('hips'), qH, hp, J.hips);
    const mid = on(F.chest, J.spine).add(on(F.hips, J.spine)).multiplyScalar(0.5); mid.y += Math.abs(flex) * 0.08 + 0.004 * breath;
    place(f('spine'), qC.clone().slerp(qH, 0.5), mid, J.spine);
    bones[B.chest].copy(F.chest.m); bones[B.hips].copy(F.hips.m); bones[B.spine].copy(F.spine.m);

    // neck and head: performance tracks plus a counter-nod against the stride
    const nod = walk * 0.05 * Math.sin(2 * ph + 1.4) + gallop * 0.13 * Math.sin(ph + 1.0), still = 1 - v * 0.6;
    const nP = val(act.neck, t) + gallop * 0.36 - lp * 0.1 + nod + still * 0.02 * n(0.3, 1), nY = val(act.turn, t) + still * 0.05 * n(0.17, 2), hP = val(act.head, t) - gallop * 0.2 - nod * 0.8 + still * 0.03 * n(0.41, 4), hY = val(act.headTurn, t) + still * 0.05 * n(0.29, 5), hR = val(act.tilt, t) + 0.02 * n(0.21, 6);
    const chain = (pk, k, bind, w, x, y, z = 0) => { const q = F[pk].q.clone().multiply(Q(x * w, y * w, z)); place(f(k), q, on(F[pk], bind), bind); bones[B[k]].copy(F[k].m); };
    chain('chest', 'neck1', J.neck1, 0.4, nP, nY); chain('neck1', 'neck2', J.neck2, 0.33, nP, nY); chain('neck2', 'neck3', J.neck3, 0.27, nP, nY); chain('neck3', 'head', J.head, 1, hP, hY, hR);
    // ears swivel on their own; flick(t) gives the odd sharp twitch
    const flick = (k) => { const c = t * 0.43 + k * 0.37, i = Math.floor(c), u = c - i, r = fract(Math.sin(i * 91.7 + k * 17.3) * 43758.5); return r > 0.45 ? Math.sin(clamp((u - r * 0.5) * 11) * Math.PI * 2) * 0.35 : 0; };
    for (const [k, s] of [['earL', 1], ['earR', -1]]) {
      const back = val(act.ears, t) + gallop * 0.55, sw = val(s > 0 ? act.earL : act.earR, t) + 0.16 * n(0.5, 8 + s) + flick(s);
      const b = mir(J.ear, s), q = F.head.q.clone().multiply(Q(0.15 * back, s * (back * 0.75 - sw), -s * (0.3 * back))); place(f(k), q, on(F.head, b), b); bones[B[k]].copy(F[k].m);
    }
    { const q = F.hips.q.clone().multiply(Q(-0.12 - gallop * 0.75 - lp * 0.4 - 0.12 * walk + 0.1 * n(0.6, 11), 0.22 * walk * Math.sin(ph) + 0.25 * n(0.7, 12) + 0.5 * flick(2.7), 0)); place(f('tail'), q, on(F.hips, J.tail), J.tail); bones[B.tail].copy(F.tail.m); }

    // legs
    const hoof = V3(); out.feet = out.feet || FEET.map(() => V3());
    FEET.forEach((ft, i) => {
      const L = T.steps[i]; let k = L.length - 1; while (k > 0 && t < L[k].land) k--;
      const a = L[k], b = L[k + 1], body = ft.hind ? F.hips : F.chest, sd = ft.side; let roll, fold = 0, u = 0;
      if (t <= a.lift || !b) { // stance: hoof fixed to the earth, heel peeling away at the end
        hoof.copy(a.pos); const e = a.land < -5 ? 0 : (t - a.land) / Math.max(0.1, Math.min(a.lift, a.land + 3) - a.land);
        roll = -0.1 * (1 - smooth(0, 0.15, e)) + (a.lift < 1e8 ? 0.62 * smooth(0.68, 1, e) : 0); if (a.land < -5) roll = a.lift < 1e8 ? 0.62 * smooth(a.lift - 0.2, a.lift, t) : 0;
      } else { // swing
        u = clamp((t - a.lift) / (b.land - a.lift)); const h = lerp(G.lift[ft.hind ? 0 : 1], 0.12, 0);
        if (gallop) { // at speed the hoof travels with the body, from trailing to reaching
          const e = smooth(0, 1, u), q0 = T.at(T.S(a.lift), V3()), q1 = T.at(T.S(b.land), V3()), q = T.at(d, V3()); hoof.set(q.x + lerp(a.pos.x - q0.x, b.pos.x - q1.x, e), 0, q.z + lerp(a.pos.z - q0.z, b.pos.z - q1.z, e)); hoof.y = T.ground(hoof.x, hoof.z);
        } else hoof.lerpVectors(a.pos, b.pos, lerp(u, smooth(0, 1, u), 0.75));
        hoof.y += h * Math.pow(Math.sin(Math.PI * Math.pow(u, 0.8)), 1.2);
        const pk = gallop ? 1.5 : 1.15; roll = u < 0.32 ? lerp(0.62, pk, smooth(0, 0.32, u)) : lerp(pk, -0.18, smooth(0.32, 0.86, u)); if (u > 0.86) roll = lerp(-0.18, -0.1, smooth(0.86, 1, u));
        fold = (gallop ? 1.5 : 1.0) * Math.sin(Math.PI * Math.pow(u, 0.8));
      }
      if (bow > 0.001 && !ft.hind) { // a true bow: one foreleg reaches forward, the other folds beneath him
        const fw = V3(ct.x, 0, ct.z), rise = 0.07 * Math.sin(Math.PI * clamp(bow));
        if (sd > 0) { hoof.addScaledVector(fw, 0.34 * bow); hoof.y += rise; }
        else { hoof.addScaledVector(fw, -0.27 * bow); hoof.y += rise + 0.045 * bow; fold = lerp(fold, 1.75, bow); roll = lerp(roll, 1.35, bow); }
      }
      if (lp > 0) { // in the air: forelegs tuck then reach, hind legs trail then gather
        const tk = Math.sin(Math.PI * clamp(lu * 1.15)), w = lp * smooth(0, 0.12, lu) * (1 - smooth(0.93, 1, lu));
        const loc = ft.hind ? V3(0.115 * sd, lerp(0.42, 0.5, lu) + 0.12 * tk, lerp(-1.25, -0.42, smooth(0.35, 1, lu)) - sd * 0.05) : V3(0.105 * sd, 0.42 + 0.3 * tk - 0.28 * smooth(0.6, 1, lu), lerp(0.42, 0.95, smooth(0.45, 1, lu)) + sd * 0.07);
        hoof.lerp(loc.applyMatrix4(body.m), w); roll = lerp(roll, ft.hind ? lerp(1.5, 0.5, lu) : lerp(1.5, 0.1, smooth(0.4, 0.95, lu)), w); fold = lerp(fold, ft.hind ? 0 : 2.0 * tk, w);
      }
      out.feet[i].copy(hoof);
      const fwd = V3(0, 0, 1).applyQuaternion(body.q), lat = V3(1, 0, 0).applyQuaternion(body.q), yaw = Math.atan2(fwd.x, fwd.z), flat = Q(0, yaw, 0);
      const bindF = mir(ft.hind ? J.fetH : J.fetF, sd), bindH = mir(ft.hind ? J.hoofH : J.hoofF, sd);
      const qP = flat.clone().multiply(Q(roll, 0, 0)), toe = V3(hoof.x, hoof.y + 0.03, hoof.z), Ft = toe.clone().sub(bindH.clone().sub(bindF).applyQuaternion(qP));
      if (!ft.hind) {
        // the shoulder blade glides with the leg
        const sc = mir(J.scap, sd), sh = mir(J.shoulder, sd), S0 = on(F.chest, sh), reach = clamp(Ft.clone().sub(S0).dot(fwd) / 0.5, -1, 1);
        const qS = F.chest.q.clone().multiply(Q(-reach * 0.24, 0, 0)), top = on(F.chest, sc); place(f('s' + i), qS, top, sc); bones[ft.bone].copy(F['s' + i].m);
        const Sh = on(F['s' + i], sh), k2 = Math.PI - (0.07 + fold), L23 = side3(LEN.rad, LEN.can, k2);
        const D = Ft.clone().sub(Sh); let a2 = D.length(); D.normalize(); const max = LEN.hum + L23 - 0.004; if (a2 > max) { Sh.addScaledVector(D, a2 - max); a2 = max; }
        a2 = Math.max(a2, Math.abs(LEN.hum - L23) + 0.01);
        const perp = fwd.clone().addScaledVector(D, -fwd.dot(D)).normalize(), cA = clamp((LEN.hum ** 2 + a2 * a2 - L23 * L23) / (2 * LEN.hum * a2), -1, 1);
        const E = Sh.clone().addScaledVector(D, LEN.hum * cA).addScaledVector(perp, -LEN.hum * Math.sqrt(1 - cA * cA));
        const e = Ft.clone().sub(E), el = e.length(); e.normalize(); const pe = V3().crossVectors(e, lat).normalize();
        const cB = clamp((LEN.rad ** 2 + el * el - LEN.can ** 2) / (2 * LEN.rad * el), -1, 1), C = E.clone().addScaledVector(e, LEN.rad * cB).addScaledVector(pe, LEN.rad * Math.sqrt(1 - cB * cB));
        place(f('h' + i), aim(F.chest.q, sh, mir(J.elbow, sd), Sh, E), E, mir(J.elbow, sd)); place(f('r' + i), aim(F.chest.q, mir(J.elbow, sd), mir(J.carpus, sd), E, C), C, mir(J.carpus, sd)); place(f('c' + i), aim(F.chest.q, mir(J.carpus, sd), bindF, C, Ft), Ft, bindF); place(f('p' + i), qP, Ft, bindF);
        bones[ft.bone + 1].copy(F['h' + i].m); bones[ft.bone + 2].copy(F['r' + i].m); bones[ft.bone + 3].copy(F['c' + i].m); bones[ft.bone + 4].copy(F['p' + i].m);
      } else {
        const hb = mir(J.hip, sd), H = on(F.hips, hb), D = Ft.clone().sub(H); let a2 = D.length(); D.normalize();
        // stifle and hock open and close together (the reciprocal apparatus): find how open they must be
        let lo = 0, hi = 1, th = 0, L23 = 0;
        for (let it = 0; it < 14; it++) { const m = (lo + hi) / 2, st = lerp(0.5, 2.92, m); th = lerp(0.62, 2.96, m); L23 = side3(LEN.tib, LEN.met, th); /* reach along the chain for this openness */ const r = chainReach(st, th); if (r < a2) lo = m; else hi = m; }
        const max = LEN.fem + L23 - 0.004; if (a2 > max) { H.addScaledVector(D, a2 - max); a2 = max; }
        const perp = fwd.clone().addScaledVector(D, -fwd.dot(D)).normalize(), cA = clamp((LEN.fem ** 2 + a2 * a2 - L23 * L23) / (2 * LEN.fem * a2), -1, 1);
        const K = H.clone().addScaledVector(D, LEN.fem * cA).addScaledVector(perp, LEN.fem * Math.sqrt(1 - cA * cA)), e = Ft.clone().sub(K), el = e.length(); e.normalize();
        const pe = V3().crossVectors(lat, e).normalize(), cB = clamp((LEN.tib ** 2 + el * el - LEN.met ** 2) / (2 * LEN.tib * el), -1, 1), O = K.clone().addScaledVector(e, LEN.tib * cB).addScaledVector(pe, LEN.tib * Math.sqrt(1 - cB * cB));
        place(f('f' + i), aim(F.hips.q, hb, mir(J.stifle, sd), H, K), K, mir(J.stifle, sd)); place(f('t' + i), aim(F.hips.q, mir(J.stifle, sd), mir(J.hock, sd), K, O), O, mir(J.hock, sd)); place(f('m' + i), aim(F.hips.q, mir(J.hock, sd), bindF, O, Ft), Ft, bindF); place(f('p' + i), qP, Ft, bindF);
        bones[ft.bone].copy(F['f' + i].m); bones[ft.bone + 1].copy(F['t' + i].m); bones[ft.bone + 2].copy(F['m' + i].m); bones[ft.bone + 3].copy(F['p' + i].m);
      }
    });

    out.antler = on(F.head, V3(0, 2.52, 0.9)); out.head = on(F.head, V3(0, 1.88, 1.0)); out.nose = on(F.head, M.headPoint(0.385, -0.03)); out.chest = on(F.chest, V3(0, 1.1, 0.1));
    out.fwd = V3(0, 0, 1).applyQuaternion(F.head.q); out.headM = F.head.m; out.speed = T.speed(t); out.body = V3().lerpVectors(cp, hp, 0.45);
    const bl = t * 0.27, bi = Math.floor(bl); out.blink = Math.max(val(act.blink, t), M.bump(0.0, 0.028, 0.034, 0.07, bl - bi - 0.3 * fract(Math.sin(bi * 12.9) * 4375.5)));
    out.breathT = t * 1.9 + 0.4;
    return out;
  };
  // distance hip to fetlock when stifle and hock are bent to these angles (they bend opposite ways)
  function chainReach(st, hk) {
    const kx = LEN.fem, a = Math.PI - st, tx = kx + LEN.tib * Math.cos(a), ty = -LEN.tib * Math.sin(a), b = -a + (Math.PI - hk);
    return Math.hypot(tx + LEN.met * Math.cos(b), ty + LEN.met * Math.sin(b));
  }
})(window.MS);
