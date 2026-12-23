// stag-model.js: the stag's body. Sculpted as a signed-distance field (muscle over bone, smooth-blended),
// polygonised with surface nets, skinned to 28 bones, then covered in shell fur.
// Bind space: metres, +Y up, +Z forward, +X the stag's left.
(function (M) {
  'use strict';
  const { clamp, lerp, smooth, V3 } = M;

  // ---------- bones ----------
  const B = (M.BONE = { hips: 0, spine: 1, chest: 2, neck1: 3, neck2: 4, neck3: 5, head: 6, earL: 7, earR: 8, tail: 9,
    fl: 10, fr: 15, hl: 20, hr: 24, count: 28 }); // fl/fr: +0 scapula +1 humerus +2 radius +3 cannon +4 pastern; hl/hr: +0 femur +1 tibia +2 cannon +3 pastern

  // Head space (u along the muzzle, v up out of the forehead) to bind space.
  const H = (u, v, x = 0) => [x, 1.93 + 0.91 * v - 0.42 * u, 0.88 + 0.91 * u + 0.42 * v];
  M.headPoint = (u, v, x = 0) => V3(...H(u, v, x));

  // Joints in bind space (left side; x mirrored for the right).
  M.J = {
    chest: V3(0, 1.1, 0.4), spine: V3(0, 1.13, -0.06), hips: V3(0, 1.1, -0.52),
    neck1: V3(0, 1.2, 0.42), neck2: V3(0, 1.46, 0.64), neck3: V3(0, 1.7, 0.78), head: V3(0, 1.91, 0.87), tail: V3(0, 1.19, -0.76),
    ear: V3(0.052, H(-0.005, 0.045)[1], H(-0.005, 0.045)[2]),
    scap: V3(0.08, 1.24, 0.24), shoulder: V3(0.125, 0.98, 0.4), elbow: V3(0.125, 0.82, 0.27), carpus: V3(0.115, 0.475, 0.325), fetF: V3(0.115, 0.145, 0.31), hoofF: V3(0.115, 0.03, 0.365),
    hip: V3(0.105, 1.06, -0.5), stifle: V3(0.14, 0.8, -0.37), hock: V3(0.125, 0.545, -0.71), fetH: V3(0.125, 0.15, -0.665), hoofH: V3(0.125, 0.03, -0.605),
  };

  // ---------- sculpt ----------
  const prims = [];
  // tapered capsule; sx squeezes the cross-section sideways
  const cone = (bone, a, b, ra, rb, k = 0.05, sx = 1) => prims.push({ t: 0, bone, a, b: [b[0] - a[0], b[1] - a[1], b[2] - a[2]], ra, rb, k, sx });
  const ball = (bone, c, r, k = 0.05) => prims.push({ t: 1, bone, a: c, r: Array.isArray(r) ? r : [r, r, r], k });

  // torso
  ball(B.chest, [0, 1.03, 0.2], [0.185, 0.265, 0.4], 0.05);
  cone(B.chest, [0, 1.27, 0.27], [0, 1.23, 0.02], 0.085, 0.1, 0.07);
  ball(B.chest, [0, 1.02, 0.47], [0.125, 0.19, 0.16], 0.07);
  ball(B.spine, [0, 1.055, -0.15], [0.178, 0.215, 0.4], 0.07);
  cone(B.spine, [0, 1.21, 0.02], [0, 1.2, -0.34], 0.11, 0.115, 0.08);
  ball(B.hips, [0, 1.13, -0.5], [0.155, 0.165, 0.28], 0.08);
  cone(B.hips, [0, 1.2, -0.4], [0, 1.17, -0.68], 0.1, 0.07, 0.06);
  // tail
  cone(B.tail, [0, 1.18, -0.75], [0, 1.03, -0.84], 0.036, 0.018, 0.03);
  // hind leg
  const hl = B.hl, fl = B.fl;
  cone(hl, [0.085, 1.09, -0.5], [0.12, 0.85, -0.4], 0.148, 0.092, 0.07, 0.82);
  cone(hl, [0.085, 1.08, -0.64], [0.115, 0.78, -0.53], 0.1, 0.056, 0.06, 0.85);
  cone(hl + 1, [0.13, 0.82, -0.39], [0.125, 0.58, -0.67], 0.078, 0.034, 0.045, 0.85);
  cone(hl + 1, [0.122, 0.76, -0.55], [0.124, 0.585, -0.725], 0.034, 0.016, 0.03);
  ball(hl + 2, [0.125, 0.56, -0.725], [0.026, 0.036, 0.034], 0.02);
  cone(hl + 2, [0.125, 0.535, -0.71], [0.125, 0.17, -0.668], 0.029, 0.0205, 0.02, 0.88);
  ball(hl + 3, [0.125, 0.15, -0.665], [0.026, 0.03, 0.029], 0.014);
  cone(hl + 3, [0.125, 0.135, -0.66], [0.125, 0.068, -0.625], 0.021, 0.025, 0.012);
  for (const s of [-1, 1]) cone(hl + 3, [0.125 + s * 0.0155, 0.056, -0.618], [0.125 + s * 0.0145, 0.014, -0.582], 0.0215, 0.017, 0.006, 0.78);
  // foreleg
  cone(fl, [0.08, 1.23, 0.24], [0.12, 1.0, 0.39], 0.082, 0.082, 0.07, 0.8);
  cone(fl + 1, [0.12, 0.99, 0.39], [0.122, 0.83, 0.28], 0.088, 0.064, 0.05, 0.8);
  cone(fl + 2, [0.122, 0.84, 0.28], [0.116, 0.51, 0.322], 0.06, 0.029, 0.04, 0.85);
  ball(fl + 2, [0.115, 0.482, 0.326], [0.031, 0.043, 0.034], 0.022);
  cone(fl + 3, [0.115, 0.46, 0.322], [0.115, 0.165, 0.31], 0.025, 0.0195, 0.02, 0.88);
  ball(fl + 4, [0.115, 0.145, 0.31], [0.025, 0.029, 0.028], 0.014);
  cone(fl + 4, [0.115, 0.13, 0.315], [0.115, 0.066, 0.348], 0.0205, 0.0245, 0.012);
  for (const s of [-1, 1]) cone(fl + 4, [0.115 + s * 0.0155, 0.054, 0.354], [0.115 + s * 0.0145, 0.014, 0.39], 0.0215, 0.017, 0.006, 0.78);
  // neck, with the heavy throat of a stag in autumn
  cone(B.neck1, [0, 1.15, 0.4], [0, 1.44, 0.62], 0.186, 0.138, 0.09, 0.84);
  cone(B.neck2, [0, 1.44, 0.62], [0, 1.7, 0.765], 0.138, 0.104, 0.012, 0.86);
  cone(B.neck3, [0, 1.68, 0.76], [0, 1.88, 0.855], 0.104, 0.074, 0.012, 0.9);
  cone(B.neck1, [0, 1.05, 0.54], [0, 1.36, 0.72], 0.115, 0.1, 0.09, 0.88);
  cone(B.neck2, [0, 1.36, 0.72], [0, 1.76, 0.862], 0.1, 0.046, 0.05, 0.92);
  // head
  ball(B.head, H(0.045, -0.002), [0.062, 0.07, 0.085], 0.045);
  cone(B.head, H(0.07, 0.006), H(0.215, -0.016), 0.06, 0.043, 0.03, 0.88);
  cone(B.head, H(0.215, -0.018), H(0.338, -0.03), 0.043, 0.0375, 0.025, 0.86);
  ball(B.head, H(0.352, -0.03), [0.034, 0.034, 0.03], 0.02);
  cone(B.head, H(0.03, -0.07), H(0.3, -0.066), 0.045, 0.0245, 0.03, 0.82);
  cone(B.head, H(0.05, -0.04, 0.034), H(0.13, -0.045, 0.03), 0.04, 0.03, 0.03, 0.8);
  ball(B.head, H(0.112, 0.029, 0.044), [0.015, 0.010, 0.026], 0.028); // brow
  cone(B.head, H(0.1, -0.02, 0.046), H(0.18, -0.02, 0.036), 0.012, 0.01, 0.02); // cheekbone
  cone(B.head, H(0.03, 0.05, 0.036), H(0.005, 0.098, 0.04), 0.023, 0.02, 0.02); // pedicle
  const cuts = [
    { a: H(0.122, 0.006, 0.071), b: [0, 0, 0], ra: 0.0225, rb: 0.0225, k: 0.012 },                                            // eye socket
    { a: H(0.368, -0.014, 0.02), b: [0.006, -0.006, 0.004], ra: 0.0085, rb: 0.006, k: 0.006 },                              // nostril
    { a: H(0.255, -0.055, 0.035), b: H(0.362, -0.056, 0.022).map((v, i) => v - H(0.255, -0.055, 0.035)[i]), ra: 0.003, rb: 0.003, k: 0.007 }, // mouth
  ];
  for (const c of cuts) c.bb = Math.max(1e-9, c.b[0] ** 2 + c.b[1] ** 2 + c.b[2] ** 2);
  for (const p of prims) if (p.t === 0) p.bb = p.b[0] ** 2 + p.b[1] ** 2 + p.b[2] ** 2;

  function primDist(p, x, y, z) {
    if (p.t === 0) {
      let dx = x - p.a[0], dy = y - p.a[1], dz = z - p.a[2];
      let h = (dx * p.b[0] + dy * p.b[1] + dz * p.b[2]) / p.bb; h = h < 0 ? 0 : h > 1 ? 1 : h;
      dx = (dx - p.b[0] * h) / p.sx; dy -= p.b[1] * h; dz -= p.b[2] * h;
      return Math.sqrt(dx * dx + dy * dy + dz * dz) - (p.ra + (p.rb - p.ra) * h);
    }
    const dx = (x - p.a[0]) / p.r[0], dy = (y - p.a[1]) / p.r[1], dz = (z - p.a[2]) / p.r[2];
    const k0 = Math.sqrt(dx * dx + dy * dy + dz * dz);
    const ex = dx / p.r[0], ey = dy / p.r[1], ez = dz / p.r[2], k1 = Math.sqrt(ex * ex + ey * ey + ez * ez);
    return k1 < 1e-6 ? -Math.min(...p.r) : (k0 * (k0 - 1)) / k1;
  }
  function sdf(x, y, z) {
    const ax = Math.abs(x); let d = 10;
    for (let i = 0; i < prims.length; i++) {
      const p = prims[i], e = primDist(p, ax, y, z), k = p.k, h = k - Math.abs(d - e);
      d = Math.min(d, e) - (h > 0 ? (h * h) / (4 * k) : 0);
    }
    if (y > 1.5) for (const c of cuts) {
      let dx = ax - c.a[0], dy = y - c.a[1], dz = z - c.a[2];
      const t = clamp((dx * c.b[0] + dy * c.b[1] + dz * c.b[2]) / c.bb);
      dx -= c.b[0] * t; dy -= c.b[1] * t; dz -= c.b[2] * t;
      const e = -(Math.sqrt(dx * dx + dy * dy + dz * dz) - lerp(c.ra, c.rb, t)), h = c.k - Math.abs(d - e);
      d = Math.max(d, e) + (h > 0 ? (h * h) / (4 * c.k) : 0);
    }
    return d;
  }
  const grad = (x, y, z, o, e = 0.002) => {
    o[0] = sdf(x + e, y, z) - sdf(x - e, y, z); o[1] = sdf(x, y + e, z) - sdf(x, y - e, z); o[2] = sdf(x, y, z + e) - sdf(x, y, z - e);
    const l = Math.hypot(o[0], o[1], o[2]) || 1; o[0] /= l; o[1] /= l; o[2] /= l; return l / (2 * e);
  };

  // Surface nets over a box, evaluated only near the surface. Overlapping boxes share the same field, so seams vanish.
  function polygonise(min, max, h, keep, out) {
    const nx = Math.ceil((max[0] - min[0]) / h) + 1, ny = Math.ceil((max[1] - min[1]) / h) + 1, nz = Math.ceil((max[2] - min[2]) / h) + 1;
    const F = new Float32Array(nx * ny * nz).fill(NaN), id = (i, j, k) => (k * ny + j) * nx + i, S = 4, blocks = [];
    for (let k = 0; k < nz - 1; k += S) for (let j = 0; j < ny - 1; j += S) for (let i = 0; i < nx - 1; i += S) {
      const d = sdf(min[0] + (i + S / 2) * h, min[1] + (j + S / 2) * h, min[2] + (k + S / 2) * h);
      if (Math.abs(d) < h * S * 1.5) blocks.push([i, j, k]);
    }
    const at = (i, j, k) => { const q = id(i, j, k); if (F[q] !== F[q]) F[q] = sdf(min[0] + i * h, min[1] + j * h, min[2] + k * h); return F[q]; };
    const cell = new Map(), c = new Float32Array(8), g = [0, 0, 0];
    for (const [bi, bj, bk] of blocks)
      for (let k = bk; k < Math.min(bk + S, nz - 1); k++) for (let j = bj; j < Math.min(bj + S, ny - 1); j++) for (let i = bi; i < Math.min(bi + S, nx - 1); i++) {
        let mask = 0;
        for (let q = 0; q < 8; q++) { c[q] = at(i + (q & 1), j + ((q >> 1) & 1), k + (q >> 2)); if (c[q] < 0) mask |= 1 << q; }
        if (mask === 0 || mask === 255) continue;
        let px = 0, py = 0, pz = 0, n = 0;
        for (let a = 0; a < 8; a++) for (const s of [1, 2, 4]) {
          const b = a | s; if (b === a || (c[a] < 0) === (c[b] < 0)) continue;
          const t = c[a] / (c[a] - c[b]);
          px += (a & 1) + (s === 1 ? t : 0); py += ((a >> 1) & 1) + (s === 2 ? t : 0); pz += (a >> 2) + (s === 4 ? t : 0); n++;
        }
        let x = min[0] + (i + px / n) * h, y = min[1] + (j + py / n) * h, z = min[2] + (k + pz / n) * h;
        for (let it = 0; it < 2; it++) { const l = grad(x, y, z, g), d = sdf(x, y, z) / Math.max(l, 0.5); const m = clamp(d, -h * 0.6, h * 0.6); x -= g[0] * m; y -= g[1] * m; z -= g[2] * m; }
        grad(x, y, z, g, 0.003);
        cell.set(id(i, j, k), out.p.length / 3); out.p.push(x, y, z); out.n.push(g[0], g[1], g[2]);
      }
    for (const [q] of cell) {
      const i = q % nx, j = Math.floor(q / nx) % ny, k = Math.floor(q / (nx * ny));
      if (!keep(min[0] + i * h, min[1] + j * h, min[2] + k * h)) continue;
      const f0 = F[q];
      const quad = (di, dj, dk, a, b, flip) => {
        const f1 = at(i + di, j + dj, k + dk); if ((f0 < 0) === (f1 < 0)) return;
        const v0 = cell.get(q), v1 = cell.get(q - a), v2 = cell.get(q - a - b), v3 = cell.get(q - b);
        if (v0 === undefined || v1 === undefined || v2 === undefined || v3 === undefined) return;
        if ((f0 < 0) !== flip) out.i.push(v0, v1, v2, v0, v2, v3); else out.i.push(v0, v2, v1, v0, v3, v2);
      };
      quad(1, 0, 0, nx, nx * ny, false); quad(0, 1, 0, nx * ny, 1, false); quad(0, 0, 1, 1, nx, false);
    }
  }

  function buildSkin() {
    const o = { p: [], n: [], i: [] };
    polygonise([-0.36, 0.17, -0.96], [0.36, 1.78, 0.98], 0.0125, (x, y, z) => y > 0.19 && y < 1.7, o);
    polygonise([-0.17, 1.66, 0.6], [0.16, 2.12, 1.36], 0.0062, (x, y) => y > 1.685, o);
    polygonise([-0.19, -0.02, -0.74], [0.19, 0.22, -0.53], 0.0058, (x, y) => y < 0.2, o);
    polygonise([-0.19, -0.02, 0.24], [0.19, 0.22, 0.44], 0.0058, (x, y) => y < 0.2, o);
    const nv = o.p.length / 3;

    // skin weights from distance to each bone's muscles, then relaxed over the mesh
    const W = new Float32Array(nv * B.count), dist = new Float32Array(B.count);
    for (let v = 0; v < nv; v++) {
      const x = o.p[v * 3], y = o.p[v * 3 + 1], z = o.p[v * 3 + 2], ax = Math.abs(x); dist.fill(9);
      for (const p of prims) {
        let b = p.bone; if (x < 0) { if (b >= B.hl) b += B.hr - B.hl; else if (b >= B.fl) b += B.fr - B.fl; }
        dist[b] = Math.min(dist[b], primDist(p, ax, y, z));
      }
      const dm = Math.min(...dist), sig = lerp(0.009, 0.035, smooth(0.45, 0.85, y)); let s = 0;
      for (let b = 0; b < B.count; b++) s += W[v * B.count + b] = Math.exp(-(dist[b] - dm) / sig);
      for (let b = 0; b < B.count; b++) W[v * B.count + b] /= s;
    }
    const nb = Array.from({ length: nv }, () => new Set());
    for (let t = 0; t < o.i.length; t += 3) { const [a, b, c] = [o.i[t], o.i[t + 1], o.i[t + 2]]; nb[a].add(b).add(c); nb[b].add(a).add(c); nb[c].add(a).add(b); }
    let A = W, Bf = new Float32Array(W.length);
    const adj = nb.map((s) => Uint32Array.from(s));
    for (let it = 0; it < 14; it++) {
      for (let v = 0; v < nv; v++) {
        const y = o.p[v * 3 + 1], L = adj[v], amt = L.length ? (y > 0.7 && y < 1.68 ? 0.75 : it < 3 ? 0.4 : 0) : 0;
        for (let b = 0; b < B.count; b++) {
          let s = 0; if (amt) { for (let q = 0; q < L.length; q++) s += A[L[q] * B.count + b]; s /= L.length; }
          Bf[v * B.count + b] = lerp(A[v * B.count + b], s, amt);
        }
      }
      [A, Bf] = [Bf, A];
    }

    const BI = new Float32Array(nv * 4), BW = new Float32Array(nv * 4), fur = new Float32Array(nv * 4), col = new Float32Array(nv * 4), kind = new Float32Array(nv);
    const headDir = [0, -0.42, 0.91], tmp = [];
    for (let v = 0; v < nv; v++) {
      const x = o.p[v * 3], y = o.p[v * 3 + 1], z = o.p[v * 3 + 2], nxx = o.n[v * 3], ny = o.n[v * 3 + 1], nz = o.n[v * 3 + 2];
      tmp.length = 0; for (let b = 0; b < B.count; b++) tmp.push([A[v * B.count + b], b]);
      tmp.sort((p, q) => q[0] - p[0]); const s = tmp[0][0] + tmp[1][0] + tmp[2][0] + tmp[3][0];
      for (let q = 0; q < 4; q++) { BI[v * 4 + q] = tmp[q][1]; BW[v * 4 + q] = tmp[q][0] / s; }
      const w = (b) => A[v * B.count + b];
      const wh = w(B.head), wn = w(B.neck1) + w(B.neck2) + w(B.neck3), wt = w(B.tail);
      // grain of the coat, and how long it grows
      let cx = 0, cy = -0.45, cz = -0.9;
      if (wh > 0.01 || wn > 0.01) { cx = lerp(cx, 0, wn); cy = lerp(cy, -0.86, wn); cz = lerp(cz, -0.35, wn); cx = lerp(cx, 0, wh); cy = lerp(cy, -headDir[1], wh); cz = lerp(cz, -headDir[2], wh); }
      const legT = smooth(0.8, 0.55, y); cy = lerp(cy, -1, legT); cz = lerp(cz, -0.15, legT);
      const dn = cx * nxx + cy * ny + cz * nz; cx -= dn * nxx; cy -= dn * ny; cz -= dn * nz; const cl = Math.hypot(cx, cy, cz) || 1;
      const u = (y - 1.93) * -0.42 + (z - 0.88) * 0.91; // along the muzzle
      const throat = smooth(-0.25, 0.75, nz * 0.75 - ny * 0.55), mane = wn * lerp(0.3, 1, throat) * smooth(1.93, 1.75, y);
      const hoof = smooth(0.066, 0.056, y);
      let len = lerp(0.021, 0.006, smooth(0.85, 0.5, y));
      len = lerp(len, 0.026 + 0.062 * throat, Math.min(1, wn * 1.1) * smooth(1.96, 1.8, y));
      len += 0.028 * smooth(0.5, 1, nz) * smooth(1.25, 1.05, y) * smooth(0.8, 0.95, y) * smooth(0.45, 0.6, z); // brisket
      len = lerp(len, lerp(0.012, 0.0035, smooth(0.05, 0.3, u)), smooth(0.25, 0.8, wh));
      len = lerp(len, 0.034, wt); len *= 1 - hoof;
      const eyeD = Math.hypot(Math.abs(x) - 0.06, y - H(0.122, 0.006)[1], z - H(0.122, 0.006)[2]);
      if (wh > 0.5) len *= smooth(0.018, 0.04, eyeD);
      fur.set([cx / cl, cy / cl, cz / cl, len], v * 4);
      // coat colour: moon-silver, deeper on back and legs, ivory below
      let c = [0.40, 0.415, 0.44];
      const mix = (d, t) => { c = c.map((q, i) => lerp(q, d[i], clamp(t))); };
      mix([0.19, 0.2, 0.225], smooth(0.2, 0.9, ny) * 0.85 * (1 - wh));
      mix([0.80, 0.77, 0.71], smooth(0.1, 0.8, -ny) * smooth(0.7, 0.9, y));
      mix([0.70, 0.69, 0.66], mane * 0.7);
      mix([0.86, 0.83, 0.78], smooth(0.45, 0.9, -nz) * smooth(0.85, 1.0, y) * smooth(-0.6, -0.72, z)); // rump
      mix([0.22, 0.205, 0.2], smooth(0.8, 0.4, y) * 0.85);
      mix([0.025, 0.025, 0.03], hoof);
      if (wh > 0.4) {
        mix([0.42, 0.40, 0.38], smooth(0.05, 0.3, u) * 0.8);
        mix([0.75, 0.72, 0.67], smooth(0.29, 0.33, u) * smooth(-0.3, 0.2, -ny) * 0.8);
        const hv = (y - 1.93) * 0.91 + (z - 0.88) * 0.42, face = ny * 0.91 + nz * 0.42; // height above the muzzle's axis, and how much this point faces up out of the brow
        mix([0.20, 0.19, 0.19], smooth(0.25, 0.85, face) * smooth(0.0, 0.09, u) * smooth(0.35, 0.3, u) * 0.75);
        mix([0.030, 0.028, 0.031], smooth(0.336, 0.350, u) * smooth(-0.052, -0.044, hv));
        const m0 = cuts[2], mt = clamp(((Math.abs(x) - m0.a[0]) * m0.b[0] + (y - m0.a[1]) * m0.b[1] + (z - m0.a[2]) * m0.b[2]) / m0.bb), md = Math.hypot(Math.abs(x) - m0.a[0] - m0.b[0] * mt, y - m0.a[1] - m0.b[1] * mt, z - m0.a[2] - m0.b[2] * mt);
        mix([0.05, 0.045, 0.045], smooth(0.011, 0.004, md) * 0.9);
        mix([0.018, 0.017, 0.02], smooth(0.026, 0.012, eyeD) * 1.2);
        mix([0.72, 0.69, 0.64], bumpf(0.02, 0.03, 0.036, 0.05, eyeD) * 0.6);
      }
      let ao = 0; for (const [e, k] of [[0.03, 0.3], [0.08, 0.3], [0.18, 0.4]]) ao += k * clamp((e - sdf(x + nxx * e, y + ny * e, z + nz * e)) / e);
      const elbow = smooth(0.72, 0.8, y) * smooth(1.05, 0.95, y) * clamp(w(fl) + w(fl + 1) + w(fl + 2) + w(B.fr) + w(B.fr + 1) + w(B.fr + 2)); // the elbow slides under the ribs, so don't bake it dark
      col.set([...c, Math.max(clamp(1 - ao * 1.15, 0.08, 1), 0.6 * elbow)], v * 4);
      kind[v] = smooth(0.98, 1.12, y) * smooth(1.75, 1.45, y) * (1 - wh) * (1 - wn * 0.65) * smooth(0.95, 0.5, Math.abs(ny) * 0.2 + throat); // where star-dapples sit
    }
    addEars(o, { BI, BW, fur, col, kind }, nv);
    return o;
  }
  const bumpf = M.bump;

  let earData = null;
  function addEars(o, a, nv0) {
    const parts = { p: [], n: [], i: [], BI: [], BW: [], fur: [], col: [], kind: [] };
    const NU = 16, NV = 12;
    for (const side of [1, -1]) {
      const base = V3(M.J.ear.x * 0.8, M.J.ear.y, M.J.ear.z), e1 = V3(0.8, 0.52, -0.2).normalize(), open = V3(0.35, 0.05, 1).normalize();
      const e2 = V3().crossVectors(open, e1).normalize(), e3 = V3().crossVectors(e1, e2).normalize();
      for (const face of [1, -1]) {
        const start = parts.p.length / 3, g = new THREE.BufferGeometry(), P = [], I = [];
        for (let i = 0; i <= NU; i++) for (let j = 0; j <= NV; j++) {
          const u = i / NU, v = (j / NV) * 2 - 1, w = 0.046 * Math.pow(Math.sin(Math.PI * Math.pow(lerp(0.09, 1, u), 0.72)), 0.85) + 0.0008;
          const arc = lerp(2.2, 0.75, smooth(0, 0.7, u)), rho = w / Math.sin(Math.min(1.5, arc)), ph = v * arc, off = face > 0 ? 0.0035 * Math.sin(Math.PI * Math.min(1, u * 1.02)) * (1 - v * v) : 0;
          const q = base.clone().addScaledVector(e1, u * 0.2).addScaledVector(e2, Math.sin(ph) * rho * 0.95).addScaledVector(e3, (1 - Math.cos(ph)) * rho - rho * 0.35 - off - 0.03 * u * u);
          P.push(q.x * side, q.y, q.z);
        }
        for (let i = 0; i < NU; i++) for (let j = 0; j < NV; j++) { const q = i * (NV + 1) + j, r = q + NV + 1; face * side > 0 ? I.push(q, q + 1, r, q + 1, r + 1, r) : I.push(q, r, q + 1, q + 1, r, r + 1); }
        g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); g.setIndex(I); g.computeVertexNormals();
        const N = g.attributes.normal.array;
        for (let q = 0; q < P.length / 3; q++) {
          const u = Math.floor(q / (NV + 1)) / NU;
          parts.p.push(P[q * 3], P[q * 3 + 1], P[q * 3 + 2]); parts.n.push(N[q * 3], N[q * 3 + 1], N[q * 3 + 2]);
          const eb = side > 0 ? B.earL : B.earR, wb = smooth(0, 0.14, u); parts.BI.push(eb, B.head, 0, 0); parts.BW.push(wb, 1 - wb, 0, 0);
          parts.fur.push(e1.x * side, e1.y, e1.z, face > 0 ? 0.008 : 0.012);
          const c = face > 0 ? [0.42, 0.40, 0.39] : [0.62, 0.52, 0.48], t = smooth(0.7, 1, u) * 0.6; parts.col.push(...c.map((k) => lerp(k, 0.1, t)), face > 0 ? 0.9 : lerp(0.3, 0.8, u)); parts.kind.push(0);
        }
        for (const q of I) parts.i.push(q + start + nv0);
      }
    }
    for (const q of parts.p) o.p.push(q); for (const q of parts.n) o.n.push(q); for (const q of parts.i) o.i.push(q);
    const cat = (x, y) => { const r = new Float32Array(x.length + y.length); r.set(x); r.set(y, x.length); return r; };
    earData = { BI: cat(a.BI, parts.BI), BW: cat(a.BW, parts.BW), fur: cat(a.fur, parts.fur), col: cat(a.col, parts.col), kind: cat(a.kind, parts.kind) };
  }

  // ---------- antlers ----------
  function buildAntlers() {
    const sink = new M.TubeSink(), tips = [], r = M.rng(77), base = H(0.004, 0.096, 0.041), glints = [];
    const at = (pts, t) => { const f = t * (pts.length - 1), i = Math.min(pts.length - 2, Math.floor(f)); return pts[i].clone().lerp(pts[i + 1], f - i); };
    for (const s of [1, -1]) {
      const K = 0.86, V = (x, y, z) => V3((base[0] + x * 0.95) * s, base[1] + y * K, base[2] + z * K), j = () => (r() - 0.5) * 0.05;
      const beam = M.curve([V(0, -0.01, 0), V(0.05, 0.1, -0.06), V(0.16, 0.27, -0.17), V(0.31 + j(), 0.47, -0.21), V(0.42 + j(), 0.68, -0.13), V(0.45 + j(), 0.88, 0.0), V(0.4 + j(), 1.06, 0.1)], 46);
      const len = 1.35, rb = (t) => lerp(0.0235, 0.0045, Math.pow(t, 0.85)) * (1 + 0.55 * Math.exp(-t * 55));
      sink.add(beam, beam.map((_, i) => rb(i / 46) * (1 + 0.09 * Math.sin(i * 2.1 + s))), beam.map((_, i) => (i / 46) * len), 9);
      tips.push({ p: beam[46].clone(), d: beam[46].clone().sub(beam[43]).normalize(), s });
      // tines: [where on the beam, direction, length, lift]
      const tine = (src, t0, d, L, lift, rad, g0, depth) => {
        L *= K; const o = at(src, t0), dir = V3(d[0] * s, d[1], d[2]).normalize(), pts = [o.clone().addScaledVector(dir, -0.01)];
        for (let k = 1; k <= 3; k++) { const q = k / 3; pts.push(o.clone().addScaledVector(dir, L * q).add(V3(j() * 0.35 * q, lift * L * q * q, j() * 0.35 * q))); }
        const c = M.curve(pts, 14), g = c.map((_, i) => g0 + (i / 14) * L);
        sink.add(c, c.map((_, i) => rad * lerp(1.15, 0.12, Math.pow(i / 14, 0.9))), g, 7);
        tips.push({ p: c[14].clone(), d: c[14].clone().sub(c[12]).normalize(), s, depth }); glints.push(c[14]);
        if (depth < 1 && L > 0.2) { tine(c, 0.5, [d[0] * 0.4 + 0.5 * (r() - 0.3), 0.9, d[2] * 0.5 + (r() - 0.5) * 0.9], L * 0.42, 0.3, rad * 0.5, g0 + L * 0.5, depth + 1); }
      };
      tine(beam, 0.045, [0.2, 0.35, 1], 0.29, 0.55, 0.0145, 0.06, 0);
      tine(beam, 0.17, [0.55, 0.35, 0.9], 0.27, 0.6, 0.0135, 0.23, 0);
      tine(beam, 0.4, [0.35, 0.45, 1], 0.33, 0.5, 0.0135, 0.54, 0);
      tine(beam, 0.6, [0.95, 0.75, -0.35], 0.29, 0.5, 0.0115, 0.81, 0);
      tine(beam, 0.72, [-0.45, 0.9, -0.5], 0.33, 0.25, 0.011, 0.97, 0);
      tine(beam, 0.83, [0.8, 0.8, 0.35], 0.27, 0.4, 0.0095, 1.12, 0);
      tine(beam, 0.91, [-0.5, 0.9, 0.45], 0.22, 0.2, 0.0075, 1.23, 1);
    }
    const g = sink.build();
    return { geo: g, tips };
  }

  // ---------- materials ----------
  const boneMats = Array.from({ length: B.count }, () => new THREE.Matrix4());
  M.stagU = {
    uBones: { value: boneMats }, uHead: { value: boneMats[B.head] },
    uRimD: { value: V3(0, 0.4, -1).normalize() }, uRimC: { value: V3(0.1, 0.14, 0.2) },
    uDapple: { value: 0.5 }, uGlow: { value: 1 }, uGlowC: { value: V3(1, 0.76, 0.44) }, uBlink: { value: 0 }, uWind: { value: V3(0, 0, 0) }, uDrain: { value: -1 }, uShells: { value: 20 },
    uEmber: { value: 0 }, uEmberP: { value: V3() },
  };

  const furMat = () => M.mat({
    a2c: true, uniforms: M.stagU,
    vs: /* glsl */ `
    attribute vec4 aBI,aBW,aFur,aCol; attribute float aKind,aShell;
    uniform mat4 uBones[28]; uniform vec3 uWind; uniform float uShells;
    varying vec3 vP,vN,vB,vC,vT; varying vec4 vQ;
    void main(){
      mat4 m=uBones[int(aBI.x)]*aBW.x+uBones[int(aBI.y)]*aBW.y+uBones[int(aBI.z)]*aBW.z+uBones[int(aBI.w)]*aBW.w;
      float h=aShell/uShells, len=aFur.w;
      float clump=.55+.9*texture(uNoise,position*3.3).a;
      vec3 off=normal*h*(1.-.42*h)*len*clump+aFur.xyz*len*h*h*.85;
      vec4 w=m*vec4(position+off,1.);
      float sway=len*h*h*6.;
      w.xyz+=uWind*sway+vec3(sin(uT*1.7+position.y*9.),0.,cos(uT*1.3+position.y*8.))*sway*.012;
      vP=w.xyz; vN=mat3(m)*normal; vT=mat3(m)*aFur.xyz; vB=position; vC=aCol.rgb; vQ=vec4(aCol.a,h,len,aKind);
      gl_Position=projectionMatrix*viewMatrix*w;
    }`,
    fs: /* glsl */ `
    uniform vec3 uRimD,uRimC,uGlowC; uniform float uDapple;
    varying vec3 vP,vN,vB,vC,vT; varying vec4 vQ;
    void main(){
      float h=vQ.y; vec3 q=vB*225.; vec3 id=floor(q), rn=hash33(id+7.); vec3 f=fract(q)-.5-(rn-.5)*.45;
      float tuft=texture(uNoise,vB*7.).a, L=(.3+.7*rn.x)*(.65+.7*tuft);
      float cov=1.-smoothstep(.4,.62,length(f)+.42*h/L); cov*=step(h,L);
      vec3 fw=fwidth(q); float lod=smoothstep(.45,1.5,max(fw.x,max(fw.y,fw.z)));
      float a=mix(cov,pow(1.-h,1.15)*(.55+.45*tuft),lod);
      if(h<.001||vQ.z<.0008) a=1.;
      if(a<.06) discard;
      vec3 N=normalize(vN), V=normalize(cameraPosition-vP), T=normalize(vT+1e-5);
      N=normalize(N+(rn-.5)*.5*(1.-lod)*smoothstep(.006,.025,vQ.z)+T*.12*h);
      float shag=smoothstep(.008,.03,vQ.z); float fine=texture(uNoise,vB*31.).a;
      vec3 alb=vC*(.74+.5*tuft)*mix(1.,.8+.4*rn.y,(1.-lod)*shag)*(.72+.56*fine)*(.62+.76*texture(uNoise,vB*vec3(3.4,2.1,3.4)).r);
      float ao=vQ.x*mix(.42,1.2,smoothstep(0.,.75,h+smoothstep(.0075,.0035,vQ.z)*.62));
      // star-dapples: a fawn's spots that never faded
      vec3 dq=vB*vec3(12.,12.,10.5)+vec3(0.,.3,.1), di=floor(dq), dr=hash33(di+3.); float dd=length((fract(dq)-.5)-(dr-.5)*.5);
      float spot=smoothstep(.2,.09,dd)*step(.22,dr.z)*vQ.w; alb=mix(alb,vec3(.95,.92,.86),spot*.7);
      vec3 c=shade(vP,N,V,alb,.32,.22,ao)*mix(.55,1.,ao);
      vec3 La=normalize(uAntP-vP), H=normalize(La+V); float th=dot(T,H), ks=pow(sqrt(max(0.,1.-th*th)),26.);
      vec3 d=uAntP-vP; c+=antlerLight(dot(d,d))*ks*.05*sat(dot(N,La)+.25)*ao*(vC+.15);
      vec3 Hm=normalize(uMoonD+V); th=dot(T,Hm); c+=uMoonC*pow(sqrt(max(0.,1.-th*th)),20.)*.09*sat(dot(N,uMoonD)+.3)*ao;
      float fr=pow(1.-sat(dot(N,V)),2.6); c+=(uRimC*sat(dot(N,uRimD)*.8+.25)*fr*2.2+uMoonC*fr*sat(dot(N,uMoonD)+.35)*.5)*(.35+.65*ao);
      float tw=.65+.35*sin(uClock*(1.+dr.x*2.)+dr.y*40.);
      c+=uGlowC*spot*uDapple*tw*(.4+.6*h);
      gl_FragColor=vec4(aerial(c,vP),a);
    }`,
  });

  const antlerMat = () => M.mat({
    uniforms: M.stagU,
    vs: /* glsl */ `attribute vec2 aG; uniform mat4 uHead; varying vec3 vP,vN,vB; varying vec2 vG;
    void main(){ vec4 w=uHead*vec4(position,1.); vP=w.xyz; vN=mat3(uHead)*normal; vB=position; vG=aG; gl_Position=projectionMatrix*viewMatrix*w; }`,
    fs: /* glsl */ `uniform float uGlow,uDrain,uEmber; uniform vec3 uGlowC,uRimC,uRimD,uEmberP; varying vec3 vP,vN,vB; varying vec2 vG;
    float ht(vec3 p){ return texture(uNoise,p*vec3(5.,1.6,5.)).a*.6+texture(uNoise,p*vec3(11.,4.,11.)).g*.4; }
    void main(){
      vec3 N=normalize(vN),V=normalize(cameraPosition-vP); float h=ht(vB);
      N=normalize(mix(N,bumpN(vP,N,h,ht(vB+dFdx(vB)),ht(vB+dFdy(vB)),.006),.7));
      float nv=sat(dot(N,V));
      vec3 bone=mix(vec3(.27,.21,.16),vec3(.62,.54,.44),smoothstep(.35,.7,h))*mix(.75,1.3,sat(vG.x));
      vec3 c=shade(vP,normalize(mix(N,V,.3)),V,bone,.25,.1,.9); c/=1.+dot(c,vec3(.4))*5.; c+=uMoonC*specTerm(N,V,uMoonD,30.)*.12+(uRimC+uMoonC*.25)*pow(1.-nv,3.)*sat(dot(N,mix(uRimD,uMoonD,.5))+.4);
      // the light runs up from the skull and, at the end, all of it leaves
      float left=smoothstep(uDrain,uDrain+.22,vG.x);
      float flow=.72+.38*sin(vG.x*9.-uClock*2.4)+.25*texture(uNoise,vec3(vB*2.2-vec3(0.,uClock*.12,0.))).r;
      vec3 deep=uGlowC*vec3(1.,.66,.38), core=mix(uGlowC,vec3(1.,.94,.82),.5);
      vec3 e=mix(deep*.55,core*1.9,pow(nv,1.3))*(.55+.75*smoothstep(.3,.75,h))*flow*mix(.05,1.,smoothstep(.02,.24,vG.x));
      c=mix(c,c*.25+e*uGlow*1.55,sat(uGlow*2.)*left);
      vec3 de=vP-uEmberP; c+=uGlowC*uEmber*(4.2*exp(-dot(de,de)*110.)+.16*exp(-dot(de,de)*9.)*(.3+1.4*h));
      gl_FragColor=vec4(aerial(c,vP),1.);
    }`,
  });

  const eyeMat = () => M.mat({
    uniforms: M.stagU,
    vs: /* glsl */ `attribute vec3 aC; attribute float aLid; uniform mat4 uHead; varying vec3 vP,vN,vL; varying float vLid;
    void main(){ vec4 w=uHead*vec4(position,1.); vP=w.xyz; vN=mat3(uHead)*normal; vL=normal; vLid=aLid; gl_Position=projectionMatrix*viewMatrix*w; }`,
    fs: /* glsl */ `uniform float uBlink; uniform vec3 uGlowC,uRimC,uRimD; uniform float uGlow; varying vec3 vP,vN,vL; varying float vLid;
    void main(){
      vec3 N=normalize(vN),V=normalize(cameraPosition-vP),R=reflect(-V,N);
      if(vLid>.5){ float y=vL.y+.16*vL.z; if(y<mix(.52,-.75,uBlink)&&y>mix(-.86,-.75,uBlink)) discard; gl_FragColor=vec4(shade(vP,N,V,vec3(.05,.045,.045),.3,0.,.6),1.); return; }
      vec3 c=vec3(.006,.004,.003); float f=.04+.96*pow(1.-sat(dot(N,V)),5.);
      vec3 env=mix(uAmbG*2.,uAmbS*4.,smoothstep(-.2,.5,R.y));
      vec3 La=normalize(uAntP-vP);
      env+=uGlowC*uGlow*(smoothstep(.93,.985,dot(R,La))*9.+pow(sat(dot(R,La)),7.)*.7);
      env+=uMoonC*(smoothstep(.965,.985,dot(R,uMoonD))*30.+pow(sat(dot(R,uMoonD)),14.)*1.5);
      env+=uRimC*smoothstep(.8,.95,dot(R,uRimD))*3.;
      c+=env*(f+.05)*1.6; c+=(uGlowC*(.12+uGlow)+uMoonC*.9)*(pow(sat(dot(N,normalize(V+vec3(.18,.62,.1)))),420.)*2.6+pow(sat(dot(N,normalize(V+vec3(.1,-.9,.05)))),30.)*.02); c+=vec3(.026,.014,.007)*pow(sat(dot(N,V)),2.)*(.25+uGlow*.5+uMoonC.x*.3); c+=shade(vP,N,V,vec3(.009,.007,.0055),.2,0.,1.)*pow(sat(dot(N,V)),3.);
      gl_FragColor=vec4(c,1.);
    }`,
  });

  // ---------- assembly ----------
  M.SHELLS = 20;
  M.buildStag = () => {
    const o = buildSkin(), a = earData, g = new THREE.InstancedBufferGeometry();
    const set = (n, d, s) => g.setAttribute(n, new THREE.BufferAttribute(d instanceof Float32Array ? d : new Float32Array(d), s));
    set('position', o.p, 3); set('normal', o.n, 3); set('aBI', a.BI, 4); set('aBW', a.BW, 4); set('aFur', a.fur, 4); set('aCol', a.col, 4); set('aKind', a.kind, 1);
    g.setIndex(new THREE.BufferAttribute(new Uint32Array(o.i), 1));
    g.setAttribute('aShell', new THREE.InstancedBufferAttribute(Float32Array.from({ length: M.SHELLS + 1 }, (_, i) => i), 1)); g.instanceCount = M.SHELLS + 1;
    const fur = M.mesh(g, furMat());

    const ant = buildAntlers(), antlers = M.mesh(ant.geo, antlerMat());

    const E = { p: [], n: [], l: [], i: [] };
    for (const s of [1, -1]) for (const lid of [0, 1]) {
      const sp = new THREE.SphereGeometry(lid ? 0.0212 : 0.0198, 28, 20), c = H(0.122, 0.005, 0.0505 * s), st = E.p.length / 3;
      const p = sp.attributes.position.array, n = sp.attributes.normal.array;
      for (let q = 0; q < p.length; q += 3) { E.p.push(p[q] * 0.92 + c[0], p[q + 1] + c[1], p[q + 2] * 1.12 + c[2]); E.n.push(n[q], n[q + 1], n[q + 2]); E.l.push(lid); }
      for (const q of sp.index.array) E.i.push(q + st);
    }
    const eg = new THREE.BufferGeometry(); eg.setAttribute('position', new THREE.Float32BufferAttribute(E.p, 3)); eg.setAttribute('normal', new THREE.Float32BufferAttribute(E.n, 3)); eg.setAttribute('aLid', new THREE.Float32BufferAttribute(E.l, 1)); eg.setIndex(E.i);
    const eyes = M.mesh(eg, eyeMat());

    const group = new THREE.Group(); group.add(fur, antlers, eyes);
    return { group, fur, antlers, eyes, tips: ant.tips, bones: boneMats, verts: o.p.length / 3, setShells(n) { g.instanceCount = Math.min(M.SHELLS, n) + 1; M.stagU.uShells.value = Math.min(M.SHELLS, n); } };
  };
})(window.MS);
