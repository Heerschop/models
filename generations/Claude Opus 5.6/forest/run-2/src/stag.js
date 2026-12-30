/* ───────────────────────────────────────────────────────────────────────────
   stag.js: the moon stag.

   Sculpt   the body is a smooth union of ~50 tapered capsules, turned into one
            watertight mesh with surface nets when the page loads
   Skin     bone weights come from the same capsules, so muscles follow joints
   Fur      shells: the mesh drawn repeatedly along each hair, combed by region
   Motion   pose() is given intentions (walk, gallop, leap, bow, rear, look…);
            hooves are planted in the world and the legs are solved back to them

   Model space: +x forward, +y up, +z the stag's right. Metres.
   ─────────────────────────────────────────────────────────────────────────── */

const BONES = [ // name, parent, rest joint
  ['pelvis', -1, [-0.55, 1.18, 0]], ['spine', 0, [-0.22, 1.20, 0]], ['chest', 1, [0.10, 1.20, 0]],
  ['neck1', 2, [0.50, 1.22, 0]], ['neck2', 3, [0.70, 1.46, 0]], ['neck3', 4, [0.85, 1.68, 0]], ['head', 5, [0.95, 1.86, 0]],
  ['tail', 0, [-0.82, 1.24, 0]], ['earL', 6, [0.955, 1.925, -0.062]], ['earR', 6, [0.955, 1.925, 0.062]],
];
const LEG = {
  F: { joints: [[0.36, 1.36, 0.09], [0.56, 1.02, 0.135], [0.36, 0.84, 0.13], [0.40, 0.46, 0.115], [0.39, 0.13, 0.115]], names: ['scap', 'hum', 'rad', 'can', 'pas'], parent: 2 },
  H: { joints: [[-0.58, 1.12, 0.12], [-0.38, 0.86, 0.145], [-0.70, 0.52, 0.12], [-0.66, 0.14, 0.12]], names: ['fem', 'tib', 'met', 'pas'], parent: 0 },
};
for (const [kind, side] of [['F', -1], ['F', 1], ['H', -1], ['H', 1]]) {
  const L = LEG[kind], tag = kind + (side < 0 ? 'L' : 'R');
  L.joints.forEach((j, i) => BONES.push([L.names[i] + tag, i ? BONES.length - 1 : L.parent, [j[0], j[1], j[2] * side]]));
}
const BI = Object.fromEntries(BONES.map((b, i) => [b[0], i]));

/* a, b: ends · r: radii · k: blend · w: lateral squash · f: fur length · c: comb direction */
const PRIMS = (() => {
  const P = [], add = (bone, a, b, ra, rb, k, w, f, c, side = 0) => P.push({ bone, a, b, ra, rb, k, w, f, c, side });
  const back = [-1, -0.25, 0], down = [-0.15, -1, 0];
  // trunk
  add('chest', [0.36, 1.100, 0], [0.00, 1.120, 0], 0.272, 0.254, 0.02, 0.70, 0.020, back);
  add('spine', [0.00, 1.120, 0], [-0.40, 1.165, 0], 0.254, 0.206, 0.02, 0.74, 0.022, back);
  add('pelvis', [-0.40, 1.165, 0], [-0.68, 1.140, 0], 0.206, 0.158, 0.02, 0.84, 0.024, [-1, -0.5, 0]);
  add('chest', [0.36, 1.315, 0], [0.16, 1.300, 0], 0.092, 0.070, 0.12, 0.66, 0.026, back);
  add('chest', [0.53, 1.06, 0], [0.24, 0.965, 0], 0.150, 0.135, 0.10, 0.74, 0.066, [-0.4, -1, 0]);
  // neck, heavy with the winter mane
  add('neck1', [0.46, 1.19, 0], [0.70, 1.45, 0], 0.225, 0.165, 0.09, 0.70, 0.078, [-0.35, -1, 0]);
  add('neck2', [0.70, 1.45, 0], [0.85, 1.67, 0], 0.165, 0.124, 0.02, 0.72, 0.056, [-0.35, -1, 0]);
  add('neck3', [0.85, 1.67, 0], [0.945, 1.83, 0], 0.124, 0.092, 0.02, 0.76, 0.036, [-0.5, -1, 0]);
  add('neck1', [0.60, 1.15, 0], [0.80, 1.42, 0], 0.115, 0.075, 0.09, 0.62, 0.125, [-0.2, -1, 0]);
  add('neck2', [0.80, 1.42, 0], [0.96, 1.68, 0], 0.075, 0.050, 0.08, 0.66, 0.090, [-0.2, -1, 0]);
  // head
  add('head', [0.985, 1.868, 0], [1.085, 1.850, 0], 0.082, 0.068, 0.05, 0.84, 0.007, back);
  add('head', [1.08, 1.838, 0], [1.335, 1.738, 0], 0.058, 0.037, 0.05, 0.86, 0.0035, [-1, 0.35, 0]);
  add('head', [1.03, 1.795, 0], [1.22, 1.728, 0], 0.058, 0.032, 0.05, 0.72, 0.008, [-1, -0.1, 0]);
  add('head', [1.345, 1.734, 0], [1.375, 1.722, 0], 0.036, 0.031, 0.025, 0.98, 0.001, back);
  add('head', [1.23, 1.712, 0], [1.325, 1.684, 0], 0.024, 0.019, 0.022, 0.95, 0.004, back);
  add('head', [1.055, 1.898, 0.042], [1.120, 1.872, 0.046], 0.024, 0.017, 0.03, 1, 0.004, back, 1);
  add('head', [0.985, 1.935, 0.045], [0.992, 1.965, 0.052], 0.028, 0.024, 0.025, 1, 0.010, back, 1);
  // tail
  add('tail', [-0.80, 1.235, 0], [-0.895, 1.09, 0], 0.046, 0.026, 0.03, 0.8, 0.050, [-0.3, -1, 0]);
  // front leg
  add('scap', [0.36, 1.28, 0.105], [0.50, 1.06, 0.125], 0.085, 0.100, 0.09, 1, 0.018, down, 1);
  add('hum', [0.545, 1.03, 0.130], [0.385, 0.865, 0.125], 0.098, 0.078, 0.07, 1, 0.016, down, 1);
  add('rad', [0.365, 0.86, 0.128], [0.390, 0.62, 0.120], 0.071, 0.042, 0.045, 1, 0.009, down, 1);
  add('rad', [0.390, 0.64, 0.120], [0.400, 0.47, 0.115], 0.041, 0.033, 0.03, 1, 0.006, down, 1);
  add('can', [0.404, 0.475, 0.115], [0.400, 0.435, 0.115], 0.037, 0.031, 0.02, 1, 0.005, down, 1);
  add('can', [0.398, 0.45, 0.115], [0.390, 0.15, 0.115], 0.0245, 0.0225, 0.02, 1, 0.005, down, 1);
  add('pas', [0.386, 0.135, 0.115], [0.392, 0.125, 0.115], 0.0315, 0.029, 0.02, 1, 0.007, down, 1);
  add('pas', [0.392, 0.13, 0.115], [0.422, 0.062, 0.115], 0.025, 0.029, 0.02, 1, 0.005, down, 1);
  add('pas', [0.420, 0.050, 0.100], [0.470, 0.016, 0.104], 0.026, 0.014, 0.008, 1, 0, down, 1);
  add('pas', [0.420, 0.050, 0.130], [0.470, 0.016, 0.126], 0.026, 0.014, 0.008, 1, 0, down, 1);
  add('pas', [0.350, 0.098, 0.115], [0.346, 0.085, 0.115], 0.012, 0.010, 0.012, 1, 0, down, 1);
  // hind leg
  add('fem', [-0.60, 1.13, 0.085], [-0.43, 0.90, 0.130], 0.170, 0.115, 0.08, 1, 0.020, [-0.4, -1, 0], 1);
  add('fem', [-0.68, 1.08, 0.080], [-0.56, 0.84, 0.115], 0.125, 0.080, 0.08, 1, 0.024, [-0.4, -1, 0], 1);
  add('tib', [-0.40, 0.88, 0.138], [-0.565, 0.68, 0.128], 0.098, 0.064, 0.06, 1, 0.012, [-0.6, -1, 0], 1);
  add('tib', [-0.565, 0.68, 0.128], [-0.69, 0.545, 0.120], 0.060, 0.034, 0.04, 1, 0.007, [-0.6, -1, 0], 1);
  add('met', [-0.735, 0.575, 0.120], [-0.700, 0.500, 0.120], 0.020, 0.036, 0.03, 1, 0.006, down, 1);
  add('met', [-0.698, 0.50, 0.120], [-0.662, 0.16, 0.120], 0.0290, 0.0245, 0.02, 1, 0.005, down, 1);
  add('pas', [-0.664, 0.145, 0.120], [-0.658, 0.135, 0.120], 0.0325, 0.030, 0.02, 1, 0.007, down, 1);
  add('pas', [-0.658, 0.14, 0.120], [-0.625, 0.064, 0.120], 0.0255, 0.029, 0.02, 1, 0.005, down, 1);
  add('pas', [-0.628, 0.050, 0.105], [-0.578, 0.016, 0.109], 0.026, 0.014, 0.008, 1, 0, down, 1);
  add('pas', [-0.628, 0.050, 0.135], [-0.578, 0.016, 0.131], 0.026, 0.014, 0.008, 1, 0, down, 1);
  add('pas', [-0.700, 0.100, 0.120], [-0.704, 0.087, 0.120], 0.012, 0.010, 0.012, 1, 0, down, 1);
  // front and hind pasterns share a name; resolve each part to its limb by position
  for (const p of P) if (p.side) p.tag = p.bone === 'head' ? '' : p.a[0] > 0 ? 'F' : 'H';
  for (const p of P) {
    const d = [0, 1, 2].map(i => p.b[i] - p.a[i]), l2 = d[0] ** 2 + d[1] ** 2 + d[2] ** 2, rr = p.ra - p.rb;
    Object.assign(p, { d, l2, rr, a2: l2 - rr * rr, il2: 1 / l2 });
    p.mid = [0, 1, 2].map(i => (p.a[i] + p.b[i]) / 2); p.bound = Math.sqrt(l2) / 2 + Math.max(p.ra, p.rb);
  }
  return P;
})();
const EYE = [1.108, 1.858, 0.060];

/* Tapered-capsule distance (Quilez), with an optional lateral squash. */
function primDist(p, x, y, z) {
  z = p.w === 1 || p.side ? z : z / p.w;
  const px = x - p.a[0], py = y - p.a[1], pz = z - p.a[2], [dx, dy, dz] = p.d;
  const Y = px * dx + py * dy + pz * dz, Z = Y - p.l2;
  const ex = px * p.l2 - dx * Y, ey = py * p.l2 - dy * Y, ez = pz * p.l2 - dz * Y;
  const x2 = ex * ex + ey * ey + ez * ez, y2 = Y * Y * p.l2, z2 = Z * Z * p.l2;
  const k = Math.sign(p.rr) * p.rr * p.rr * x2;
  let d;
  if (Math.sign(Z) * p.a2 * z2 > k) d = Math.sqrt(x2 + z2) * p.il2 - p.rb;
  else if (Math.sign(Y) * p.a2 * y2 < k) d = Math.sqrt(x2 + y2) * p.il2 - p.ra;
  else d = (Math.sqrt(x2 * p.a2 * p.il2) + Y * p.rr) * p.il2 - p.ra;
  return p.w === 1 || p.side ? d : d * (0.5 + 0.5 * p.w);
}
function bodyDist(x, y, z, list = PRIMS) {
  z = Math.abs(z);
  let d = 10;
  for (const p of list) {
    const e = primDist(p, x, y, z), h = Math.max(p.k - Math.abs(d - e), 0) / p.k;
    d = Math.min(d, e) - h * h * p.k * 0.25;
  }
  // eye sockets and nostrils
  const cut = (cx, cy, cz, r, k) => {
    const e = r - Math.hypot(x - cx, y - cy, z - cz), h = Math.max(k - Math.abs(d - e), 0) / k;
    d = Math.max(d, e) + h * h * k * 0.25;
  };
  if (x > 0.95 && y > 1.6) { cut(EYE[0], EYE[1], EYE[2] + 0.012, 0.0185, 0.018); cut(1.402, 1.733, 0.020, 0.0095, 0.008); }
  return d;
}

/* Surface nets over a sparse block grid, then snapped onto the exact surface. */
function sculptBody(cell) {
  const lo = [-0.99, -0.02, -0.36], N = [Math.ceil(2.46 / cell), Math.ceil(2.06 / cell), Math.ceil(0.72 / cell)];
  const [nx, ny, nz] = N, id = (i, j, k) => (k * ny + j) * nx + i, B = 6;
  const F = new Float32Array(nx * ny * nz).fill(1), diag = cell * B * 0.87;
  for (let k = 0; k < nz; k += B) for (let j = 0; j < ny; j += B) for (let i = 0; i < nx; i += B) {
    const cx = lo[0] + (i + B / 2) * cell, cy = lo[1] + (j + B / 2) * cell, cz = lo[2] + (k + B / 2) * cell;
    const near = PRIMS.filter(p => Math.hypot(cx - p.mid[0], cy - p.mid[1], Math.abs(cz) - p.mid[2]) < p.bound + diag + 0.14);
    if (!near.length) continue;
    const c = bodyDist(cx, cy, cz, near);
    const sure = Math.abs(c) > diag * 1.7 + 0.03;
    for (let kk = k; kk < Math.min(k + B, nz); kk++) for (let jj = j; jj < Math.min(j + B, ny); jj++) for (let ii = i; ii < Math.min(i + B, nx); ii++)
      F[id(ii, jj, kk)] = sure ? c : bodyDist(lo[0] + ii * cell, lo[1] + jj * cell, lo[2] + kk * cell, near);
  }
  const V = new Int32Array(nx * ny * nz).fill(-1), pos = [], idx = [];
  const E = [[0, 1], [2, 3], [4, 5], [6, 7], [0, 2], [1, 3], [4, 6], [5, 7], [0, 4], [1, 5], [2, 6], [3, 7]];
  const f = new Float32Array(8);
  for (let k = 0; k < nz - 1; k++) for (let j = 0; j < ny - 1; j++) for (let i = 0; i < nx - 1; i++) {
    let m = 0;
    for (let c = 0; c < 8; c++) { f[c] = F[id(i + (c & 1), j + ((c >> 1) & 1), k + (c >> 2))]; if (f[c] < 0) m |= 1 << c; }
    if (!m || m === 255) continue;
    let x = 0, y = 0, z = 0, n = 0;
    for (const [a, b] of E) if ((f[a] < 0) !== (f[b] < 0)) {
      const t = f[a] / (f[a] - f[b]);
      x += lerp(a & 1, b & 1, t); y += lerp((a >> 1) & 1, (b >> 1) & 1, t); z += lerp(a >> 2, b >> 2, t); n++;
    }
    V[id(i, j, k)] = pos.length / 3;
    pos.push(lo[0] + (i + x / n) * cell, lo[1] + (j + y / n) * cell, lo[2] + (k + z / n) * cell);
  }
  for (let k = 1; k < nz - 1; k++) for (let j = 1; j < ny - 1; j++) for (let i = 1; i < nx - 1; i++) {
    const s = F[id(i, j, k)] < 0;
    const face = (t, a, b, c, d) => { if (s !== t) s ? idx.push(a, b, c, a, c, d) : idx.push(a, c, b, a, d, c); };
    face(F[id(i + 1, j, k)] < 0, V[id(i, j - 1, k - 1)], V[id(i, j, k - 1)], V[id(i, j, k)], V[id(i, j - 1, k)]);
    face(F[id(i, j + 1, k)] < 0, V[id(i - 1, j, k - 1)], V[id(i - 1, j, k)], V[id(i, j, k)], V[id(i, j, k - 1)]);
    face(F[id(i, j, k + 1)] < 0, V[id(i - 1, j - 1, k)], V[id(i, j - 1, k)], V[id(i, j, k)], V[id(i - 1, j, k)]);
  }
  return { pos, idx };
}

/* An ear: a cupped leaf on its own bone. x = fur length etc. in the same layout as the body. */
function addEar(side, out) {
  const root = BONES[side < 0 ? BI.earL : BI.earR][2], nu = 9, nv = 14, base = out.pos.length / 3;
  const axis = new THREE.Vector3(-0.42, 0.62, 0.66 * side).normalize(), front = new THREE.Vector3(0.72, 0.25, 0.42 * side);
  front.addScaledVector(axis, -front.dot(axis)).normalize();
  const wide = new THREE.Vector3().crossVectors(axis, front), p = new THREE.Vector3();
  for (let s = 0; s < 2; s++) for (let v = 0; v <= nv; v++) for (let u = 0; u <= nu; u++) {
    const t = v / nv, a = (u / nu) * 2 - 1, w = 0.052 * Math.pow(Math.sin(Math.PI * Math.pow(t * 0.93 + 0.035, 0.72)), 0.8) + 0.006;
    const cup = (a * a) * w * 0.85 * (1 - t * 0.35), th = s ? -0.004 * (1 - a * a) - 0.0005 : 0;
    p.set(...root).addScaledVector(axis, t * 0.205 - 0.012).addScaledVector(wide, a * w * (1 - 0.25 * a * a)).addScaledVector(front, cup + th + t * t * 0.02);
    out.pos.push(p.x, p.y, p.z);
    out.fur.push(s ? axis.x : axis.x, axis.y, axis.z, s ? 0.006 : 0.010 * (1 - t * 0.5)); // back · inside
    out.paint.push(s ? 0.0 : 0.55, 0, 0);
    out.si.push(side < 0 ? BI.earL : BI.earR, BI.head, 0, 0); const h = sstep(0.12, 0, t); out.sw.push(1 - h, h, 0, 0);
    out.nr.push(0, 0, 0);
  }
  const w = nu + 1, sheet = (nv + 1) * w;
  for (let s = 0; s < 2; s++) for (let v = 0; v < nv; v++) for (let u = 0; u < nu; u++) {
    const a = base + s * sheet + v * w + u, flip = (s === 0) === (side > 0);
    flip ? out.idx.push(a, a + 1, a + w + 1, a, a + w + 1, a + w) : out.idx.push(a, a + w + 1, a + 1, a, a + w, a + w + 1);
  }
  return [base, out.pos.length / 3];
}

function buildBodyGeometry(cell) {
  const { pos, idx } = sculptBody(cell), out = { pos, idx, nr: [], fur: [], paint: [], si: [], sw: [] };
  const e = 0.004, n = pos.length / 3;
  for (let v = 0; v < n; v++) {
    let x = pos[v * 3], y = pos[v * 3 + 1], z = pos[v * 3 + 2], gx, gy, gz, l;
    const near = PRIMS.filter(p => Math.hypot(x - p.mid[0], y - p.mid[1], Math.abs(z) - p.mid[2]) < p.bound + 0.16);
    for (let it = 0; it < 2; it++) {
      gx = bodyDist(x + e, y, z, near) - bodyDist(x - e, y, z, near);
      gy = bodyDist(x, y + e, z, near) - bodyDist(x, y - e, z, near);
      gz = bodyDist(x, y, z + e, near) - bodyDist(x, y, z - e, near);
      l = Math.hypot(gx, gy, gz) || 1; gx /= l; gy /= l; gz /= l;
      const d = clamp(bodyDist(x, y, z, near), -cell, cell) * 0.9; x -= gx * d; y -= gy * d; z -= gz * d;
    }
    pos[v * 3] = x; pos[v * 3 + 1] = y; pos[v * 3 + 2] = z; out.nr.push(gx, gy, gz);
    // skin, comb and fur length, blended from the nearest capsules
    const W = new Map(); let sum = 0, len = 0, cx = 0, cy = 0, cz = 0, dmin = 1e3;
    const ds = near.map(p => { const d = primDist(p, x, y, Math.abs(z)); dmin = Math.min(dmin, d); return d; });
    near.forEach((p, i) => {
      const w = Math.exp(-(ds[i] - dmin) / 0.022); if (w < 0.004) return;
      const b = p.side && p.bone !== 'head' ? BI[p.bone + p.tag + (z < 0 ? 'L' : 'R')] : BI[p.bone];
      W.set(b, (W.get(b) || 0) + w); sum += w; len += p.f * w; cx += p.c[0] * w; cy += p.c[1] * w; cz += p.c[2] * w;
    });
    const top = [...W].sort((a, b) => b[1] - a[1]).slice(0, 4), tw = top.reduce((s, t) => s + t[1], 0);
    for (let k = 0; k < 4; k++) { out.si.push(top[k] ? top[k][0] : 0); out.sw.push(top[k] ? top[k][1] / tw : 0); }
    const nd = (cx * gx + cy * gy + cz * gz); cx -= gx * nd; cy -= gy * nd; cz -= gz * nd; l = Math.hypot(cx, cy, cz) || 1;
    out.fur.push(cx / l, cy / l, cz / l, len / sum);
    out.paint.push(0, 0, 0);
  }
  const ears = [addEar(-1, out), addEar(1, out)];
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(out.pos, 3));
  g.setIndex(out.idx); g.computeVertexNormals();
  const cn = g.attributes.normal;
  for (let v = 0; v < n; v++) cn.setXYZ(v, out.nr[v * 3], out.nr[v * 3 + 1], out.nr[v * 3 + 2]);
  g.setAttribute('aFur', new THREE.Float32BufferAttribute(out.fur, 4));
  g.setAttribute('aPaint', new THREE.Float32BufferAttribute(out.paint, 3));
  g.setAttribute('skinIndex', new THREE.Uint16BufferAttribute(out.si, 4));
  g.setAttribute('skinWeight', new THREE.Float32BufferAttribute(out.sw, 4));
  return g;
}

/* ── Antlers: a royal pair whose beams curve inward into a crescent ──────── */
const BEAM = [[0.985, 1.955, 0.050], [0.945, 2.06, 0.105], [0.865, 2.22, 0.245], [0.800, 2.42, 0.385], [0.800, 2.64, 0.460], [0.860, 2.84, 0.440], [0.950, 3.01, 0.345], [1.035, 3.13, 0.225]];
const TINES = [ // start on beam, control points, base radius
  [0.05, [[1.10, 2.02, 0.105], [1.22, 2.09, 0.125], [1.31, 2.21, 0.125], [1.335, 2.33, 0.105]], 0.0165],
  [0.17, [[1.02, 2.20, 0.215], [1.13, 2.28, 0.245], [1.20, 2.41, 0.245], [1.215, 2.52, 0.225]], 0.0140],
  [0.45, [[0.92, 2.545, 0.50], [1.03, 2.63, 0.525], [1.10, 2.77, 0.505], [1.115, 2.87, 0.47]], 0.0145],
  [0.63, [[0.76, 2.90, 0.545], [0.71, 3.03, 0.585], [0.715, 3.17, 0.575]], 0.0125],
  [0.76, [[0.85, 3.06, 0.455], [0.83, 3.19, 0.460], [0.855, 3.31, 0.425]], 0.0120],
  [0.88, [[1.00, 3.14, 0.345], [1.01, 3.25, 0.335], [1.045, 3.34, 0.295]], 0.0095],
];
function buildAntlers() {
  const m = new MeshBuilder(), tips = [];
  for (const s of [-1, 1]) {
    const v = makeRng(s + 5), jit = () => (s < 0 ? 0 : v.range(-0.018, 0.018));
    const side = p => [p[0] + jit(), p[1] + jit(), (p[2] + jit() * 0.6) * s];
    const beam = spline(BEAM.map(side), 64), total = 1.75;
    const ridge = (a, t, l) => 1 + 0.10 * Math.sin(a * 5 + l * 9) * (1 - t) + 0.05 * Math.sin(a * 9 - l * 22) * (1 - t) + 0.5 * Math.exp(-l * 45) ;
    m.tube(beam, beam.map((_, k) => lerp(0.0340, 0.0066, Math.pow(k / 64, 1.0))), 12, { shape: ridge, uvV: 3, extra: t => [t, t * total, s, 0] });
    tips.push(beam[64].clone());
    for (const [at, pts, r] of TINES) {
      const b0 = beam[Math.round(at * 64)], line = spline([[b0.x, b0.y, b0.z], ...pts.map(side)], 22), L = at * total;
      m.tube(line, line.map((_, k) => lerp(r * 1.22, 0.0046, k / 22)), 9, { shape: ridge, uvV: 3, extra: t => [at + t * (1 - at) * 0.9, L + t * 0.42, s, 1] });
      tips.push(line[22].clone());
    }
  }
  // where blossoms will sit: scattered along every branch, denser towards the points
  const r = makeRng(12), buds = [], n = m.count, P = new THREE.Vector3(), N = new THREE.Vector3(), Q = new THREE.Quaternion(), geo = m.build({ smooth: true });
  while (buds.length < 110) {
    const i = (r() * n) | 0, along = m.x[i * 4]; if (r() > 0.25 + along) continue;
    P.fromBufferAttribute(geo.attributes.position, i); N.fromBufferAttribute(geo.attributes.normal, i); N.y += 0.7; N.normalize();
    if (buds.some(b => b.p.distanceTo(P) < 0.045)) continue;
    buds.push({ p: P.clone(), m: new THREE.Matrix4().compose(P, Q.setFromUnitVectors(new THREE.Vector3(0, 1, 0), N), new THREE.Vector3().setScalar(r.range(0.030, 0.058) * (0.75 + along * 0.4))) });
  }
  return { geo, tips, buds };
}

/* ── Shaders ─────────────────────────────────────────────────────────────── */
const SKIN_GLSL = /* glsl */`
#include <skinning_pars_vertex>
mat4 skinM(){
  mat4 a=getBoneMatrix(skinIndex.x), b=getBoneMatrix(skinIndex.y), c=getBoneMatrix(skinIndex.z), d=getBoneMatrix(skinIndex.w);
  return bindMatrixInverse*(a*skinWeight.x+b*skinWeight.y+c*skinWeight.z+d*skinWeight.w)*bindMatrix;
}`;
const FUR_VS = SKIN_GLSL + /* glsl */`
attribute vec4 aFur; attribute vec3 aPaint; attribute float aShell;
uniform float uFurLen;
varying vec3 vW, vN, vT, vR, vC, vPaint; varying float vS, vLen;
void main(){
  mat4 M=modelMatrix*skinM();
  vec3 n=normalize(mat3(M)*normal), c=normalize(mat3(M)*aFur.xyz+1e-5), p=(M*vec4(position,1.)).xyz;
  float s=aShell, L=aFur.w*uFurLen;
  // hairs rise, lie down along the comb, then hang; long ones stir in the air
  vec3 sway=vec3(sin(uTime*1.7+position.x*7.+position.y*5.),0.,cos(uTime*1.3+position.y*8.))*L*.16*uWind;
  vec3 h=n*(1.-.45*s)+c*s*1.15+vec3(0.,-1.,0.)*s*s*min(L*7.,.55);
  p+=h*L*s+sway*s*s;
  vW=p; vN=n; vT=normalize(n*(1.-s)*.6+c+vec3(0.,-.4,0.)*s*min(L*7.,.55)); vR=position; vC=aFur.xyz; vPaint=aPaint; vS=s; vLen=aFur.w;
  gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);
}`;
const FUR_FS = /* glsl */`
varying vec3 vW, vN, vT, vR, vC, vPaint; varying float vS, vLen;
uniform float uDapple; uniform vec3 uRimC, uRimD, uKeyC, uKeyD;
void main(){
  if(uClip>.5 && vW.y<0.) discard;
  vec3 r=vR; float az=abs(r.z);
  // strands: jittered cells in rest space; each narrows towards its tip
  vec3 q=r*380., id=floor(q), f=fract(q)-.5;
  float rnd=hash3(id), px=length(fwidth(q));
  // locks of hair: noise stretched along the lie of the coat
  float along=smoothstep(-.25,.25,abs(vC.x)-abs(vC.y)), long_=smoothstep(.012,.055,vLen);
  float w1=texture2D(uNoise,vec2(r.x+az*.8,0.)*mix(5.5,3.2,long_)+vec2(0.,r.y*.55)).b, w2=texture2D(uNoise,vec2(r.x*.55,(r.y+az*.6)*5.5)).b;
  float f1=texture2D(uNoise,vec2(r.x+az*.8,0.)*13.+vec2(.3,r.y*1.3)).b, f2=texture2D(uNoise,vec2(r.x*1.3+.4,(r.y+az*.6)*13.)).b;
  float lock_=smoothstep(.26,.74,mix(w1,w2,along))*.62+smoothstep(.25,.75,mix(f1,f2,along))*.38, furry=smoothstep(.0015,.012,vLen);
  float h=mix(1.,.35+.65*rnd,.9)*mix(1.,.34+.85*lock_,furry);
  vec2 jit=vec2(hash3(id+7.1),hash3(id+3.7))-.5;
  float rad=length(f-vec3(jit*.35,0.)), w=.72*(1.-pow(vS/h,1.6));
  float cover=vS<.01?1.:smoothstep(w,w-.28-px*.5,rad);
  float far=smoothstep(.55,2.2,px);
  cover=mix(cover,smoothstep(h,h*.35,vS)*.85,far*step(.01,vS));
  if((vLen<.0015 && vS>.01)||cover<.03) discard;                        // before any lighting is paid for

  // coat: pearl, with a smoke-dark mask, stockings and spine
  vec3 pearl=vec3(.40,.44,.52), smoke=vec3(.065,.080,.115), ivory=vec3(.66,.66,.68);
  float n=texture2D(uNoise,r.xy*1.3+r.z*.4).r;
  vec3 alb=mix(pearl*.72,pearl,smoothstep(.95,1.35,r.y+(n-.5)*.3));
  float mane=smoothstep(.40,.72,r.x)*smoothstep(.98,1.2,r.y)*smoothstep(.018,.062,vLen);
  alb=mix(alb,ivory*.92,mane*.55);
  alb=mix(alb,ivory,smoothstep(.98,.86,r.y)*smoothstep(.75,.88,r.y)*smoothstep(.14,.05,az)*.5);      // belly
  alb=mix(alb,smoke,smoothstep(.72,.30,r.y)*.80);                                                      // stockings
  alb=mix(alb,smoke*1.5,smoothstep(.035,.0,az)*smoothstep(1.28,1.36,r.y)*step(r.x,.5)*.7);             // spine
  alb=mix(alb,ivory,smoothstep(-.70,-.80,r.x)*smoothstep(1.0,1.1,r.y)*.7);                             // rump
  float face=step(.99,r.x)*step(1.6,r.y);
  alb=mix(alb,smoke*2.2,face*smoothstep(1.10,1.34,r.x)*.75);
  alb=mix(alb,ivory*.9,face*smoothstep(1.725,1.695,r.y)*.7);
  float eye=length(vec3(r.xy,az)-vec3(${EYE.join(',')}));
  alb=mix(alb,vec3(.02),face*smoothstep(.030,.019,eye)); alb=mix(alb,ivory,face*smoothstep(.052,.036,eye)*smoothstep(.026,.034,eye)*.55);
  float nose=smoothstep(1.360,1.374,r.x+ (r.y-1.73)*.15)*step(1.6,r.y); alb=mix(alb,vec3(.016,.017,.02),nose);
  float hoof=smoothstep(.078,.066,r.y); alb=mix(alb,vec3(.02,.022,.03),hoof);
  alb=mix(alb,vec3(.36,.27,.29),vPaint.x);
  alb*=mix(1.,.66+.68*rnd,(1.-far)*smoothstep(.001,.02,vLen)); alb*=mix(1.,.44+1.02*lock_,furry*mix(.62,1.,long_));
  float ao=mix(.46,1.08,pow(vS,.6)); ao=mix(ao,1.,smoothstep(.010,.002,vLen)); ao=mix(ao,.82,far);
  ao*=mix(.45,1.,smoothstep(.0,.12,az+smoothstep(.86,.98,r.y)));                                       // between the legs

  vec3 V=normalize(cameraPosition-vW), N=normalize(vN), T=normalize(vT);
  N=normalize(N+T*(lock_-.5)*.55*furry);
  vec3 c=lit(vW,N,V,alb*ao,.18,.03,mix(.02,.35,max(nose,hoof)),60.);
  // hair highlight (Kajiya-Kay) and light bleeding through the edge of the coat
  float edge=pow(1.-sat(dot(N,V)),2.5), hair=1.-max(nose,hoof);
  vec3 Ls=normalize(uStagP-vW), Lm=normalize(uMoonP-vW), Hs=normalize(Ls+V), Hm=normalize(Lm+V);
  float tS=dot(T,Hs), tM=dot(T,Hm), sS=pow(max(1.-tS*tS,0.),38.), sM=pow(max(1.-tM*tM,0.),38.);
  float d2=dot(uStagP-vW,uStagP-vW);
  c+=hair*uStagC*stagFall(d2)*alb*ao*(sS*.26*sat(dot(N,Ls)+.3));
  c+=hair*uMoonC*moonFall(vW)*ao*(alb*sM*.45*sat(dot(N,Lm)+.3)+ivory*edge*pow(sat(dot(-V,Lm)*.5+.5),3.)*edge*1.6*(.15+vS));
  c+=uKeyC*alb*ao*sat(dot(N,uKeyD)*.7+.3);
  c+=uRimC*(alb*.6+.12)*ao*pow(sat(dot(N,uRimD)*.65+.35),2.)*(.25+1.6*edge)*(.4+vS);
  // moon-dapples along the flank
  vec2 g=vec2(r.x*8.5,r.y*9.5+sin(r.x*5.)*.35); vec2 gi=floor(g); vec2 gj=vec2(hash2(gi),hash2(gi+9.3));
  float dd=length((fract(g)-.5-(gj-.5)*.55)), rr=.10+.13*hash2(gi+4.); 
  float bite=length(fract(g)-.5-(gj-.5)*.55-vec2(.07,.05));
  float spot=smoothstep(rr,rr-.07,dd)*smoothstep(rr-.10,rr-.02,bite)*step(.35,hash2(gi+2.));
  spot*=smoothstep(-.80,-.62,r.x)*smoothstep(.50,.30,r.x)*smoothstep(1.10,1.20,r.y)*smoothstep(.06,.1,az);
  c+=spot*uDapple*vec3(.75,.88,1.05)*(.35+.65*vS)*(.75+.25*sin(uTime*1.4+gi.x*2.1+gi.y));
  gl_FragColor=vec4(applyFog(c,vW),cover);
}`;
const ANTLER_VS = /* glsl */`
attribute vec4 aX; varying vec3 vW, vN, vL; varying vec4 vX; varying vec2 vUv;
void main(){ vec4 w=modelMatrix*vec4(position,1.); vW=w.xyz; vL=position; vN=normalize(mat3(modelMatrix)*normal); vX=aX; vUv=uv; gl_Position=projectionMatrix*viewMatrix*w; }`;
const ANTLER_FS = /* glsl */`
varying vec3 vW, vN, vL; varying vec4 vX; varying vec2 vUv;
uniform float uGlow, uGrow; uniform vec3 uHot, uCool, uAmber;
void main(){
  if(uClip>.5 && vW.y<0.) discard;
  vec3 V=normalize(cameraPosition-vW), N=normalize(vN);
  float f=sat(dot(N,V)), n=texture2D(uNoise,vec2(vUv.x*.7,vUv.y*.25)).g, vein=texture2D(uNoise,vec2(vUv.x*1.5+.3,vUv.y*.5-uTime*.05)).b;
  // light climbs from the brow to the points
  float up=smoothstep(uGrow+.02,uGrow-.10,vX.x), run=pow(.5+.5*sin(vX.y*5.-uTime*2.2),3.);
  float g=uGlow*up*(.40+.85*vX.x+.45*run);
  vec3 bone=vec3(.17,.155,.15)*(.35+.9*n);
  vec3 c=lit(vW,N,V,bone*(1.-.85*sat(uGlow)),.3,.15,.25,40.);
  // light held inside horn: bright marrow, amber skin, darker grain
  float grain=mix(.45,1.15,smoothstep(.25,.75,n))*(.65+.7*vein), marrow=pow(f,2.2);
  c+=g*grain*(uAmber*(.30+.55*(1.-f))+uHot*marrow*(.55+1.15*vX.x)+uCool*pow(1.-f,3.)*.55);
  gl_FragColor=vec4(applyFog(c,vW),1.);
}`;
const BLOSSOM_VS = /* glsl */`
attribute vec4 aX; uniform float uOpen; varying vec3 vW; varying vec4 vX; varying vec2 vO;
void main(){
  vec3 o=instanceMatrix[3].xyz; float sd=hash2(o.xy*31.+o.z*7.), open=smoothstep(0.,.22,uOpen*1.25-sd*.55-smoothstep(1.9,3.4,o.y)*.42);
  float el=mix(1.50,.25+.45*aX.y,open), r=aX.y*(.35+.65*open), an=aX.z+sd*6.; vec3 rd=vec3(cos(an),0.,sin(an)), sw=vec3(-rd.z,0.,rd.x);
  vec3 q=(rd*cos(el)+vec3(0.,sin(el),0.))*r+sw*position.x*(.25+.75*open); if(aX.w<.5) q=vec3(0.);
  vec4 w=modelMatrix*instanceMatrix*vec4(q*smoothstep(0.,.25,open),1.); vW=w.xyz; vX=aX; vO=vec2(open,sd); gl_Position=projectionMatrix*viewMatrix*w; }`;
const BLOSSOM_FS = /* glsl */`
varying vec3 vW; varying vec4 vX; varying vec2 vO;
void main(){ float t=sat(vX.y); vec3 tint=vO.y<.72?mix(vec3(.62,.88,1.),vec3(.92,.97,1.),t):mix(vec3(1.,.48,.70),vec3(1.,.84,.90),t);
  vec3 c=lit(vW,vec3(0.,1.,0.),normalize(cameraPosition-vW),tint*.30,.8,.5,0.,1.)+tint*vO.x*(.16+1.1*exp(-t*4.))*(.85+.15*sin(uTime*1.6+vO.y*30.));
  gl_FragColor=vec4(applyFog(c,vW),1.); }`;
const EYE_FS = /* glsl */`
varying vec3 vW, vN, vL; 
void main(){
  vec3 V=normalize(cameraPosition-vW), N=normalize(vN), R=reflect(-V,N);
  vec3 c=vec3(.006,.007,.010)+vec3(.05,.035,.02)*pow(1.-sat(dot(N,V)),2.);
  vec3 L=normalize(uStagP-vW), M=normalize(uMoonP-vW);
  c+=uStagC*.42*pow(max(dot(R,L),0.),90.)+uStagC*.02*sat(dot(N,L));
  c+=uMoonC*moonFall(vW)*(1.6*smoothstep(.965,.985,dot(R,M))+.06*sat(dot(N,M)));
  c+=mix(uAmbB,uAmbT,smoothstep(.2,.9,R.y))*.22;
  gl_FragColor=vec4(applyFog(c,vW),1.);
}`;

/* ── The animal ──────────────────────────────────────────────────────────── */
const GAITS = {
  //      stride  duty  landing times (FL FR HL HR)        lift F, H   knee  bob    pitch
  walk:   { stride: 1.62, duty: 0.64, at: [0.25, 0.75, 0.00, 0.50], lift: [0.15, 0.11], knee: 1.25, bob: 0.014, pitch: 0.012, reach: 1 },
  gallop: { stride: 4.6, duty: 0.23, at: [0.46, 0.60, 0.00, 0.11], lift: [0.34, 0.30], knee: 1.75, bob: 0.085, pitch: 0.115, reach: 1 },
};
const LEGS = [['F', -1], ['F', 1], ['H', -1], ['H', 1]];

class Stag {
  constructor({ cell = 0.0140, shells = 14 } = {}) {
    this.root = new THREE.Group();
    this.bones = BONES.map(([name]) => Object.assign(new THREE.Bone(), { name }));
    BONES.forEach(([, parent, j], i) => {
      const p = parent < 0 ? [0, 0, 0] : BONES[parent][2];
      this.bones[i].position.set(j[0] - p[0], j[1] - p[1], j[2] - p[2]);
      if (parent >= 0) this.bones[parent].add(this.bones[i]);
    });
    this.b = Object.fromEntries(this.bones.map(b => [b.name, b]));
    this.root.add(this.b.pelvis);
    this.root.updateMatrixWorld(true);
    this.skeleton = new THREE.Skeleton(this.bones);

    const base = buildBodyGeometry(cell);
    this.vertexCount = base.attributes.position.count;
    const furU = this.furU = {
      uFurLen: { value: 1 }, uDapple: { value: 0.5 },
      uRimC: { value: new THREE.Vector3() }, uRimD: { value: new THREE.Vector3(0, 0.5, -1).normalize() },
      uKeyC: { value: new THREE.Vector3() }, uKeyD: { value: new THREE.Vector3(0, 0.3, 1).normalize() },
    };
    const shellGeo = n => {
      const g = new THREE.InstancedBufferGeometry();
      for (const k in base.attributes) g.setAttribute(k, base.attributes[k]);
      g.setIndex(base.index); g.instanceCount = n;
      g.setAttribute('aShell', new THREE.InstancedBufferAttribute(Float32Array.from({ length: n }, (_, i) => i / Math.max(n - 1, 1)), 1));
      return g;
    };
    this.shellGeos = { hi: shellGeo(shells), mid: shellGeo(8), low: shellGeo(4) };
    this.furMat = filmMaterial({ vs: FUR_VS, fs: FUR_FS, uniforms: furU, defines: { STAG_K: '.62', CARRIES_LIGHT: 1 }, alphaToCoverage: true });
    this.body = new THREE.SkinnedMesh(this.shellGeos.hi, this.furMat);
    this.body.frustumCulled = false; this.body.bind(this.skeleton, new THREE.Matrix4());
    this.root.add(this.body);

    // antlers and eyes ride on the head bone
    const H = BONES[BI.head][2], { geo, tips, buds } = buildAntlers();
    this.antlerU = { uGlow: { value: 1 }, uGrow: { value: 1.2 }, uHot: { value: new THREE.Vector3(1.55, 1.30, 0.92) }, uAmber: { value: new THREE.Vector3(1.0, 0.52, 0.20) }, uCool: { value: new THREE.Vector3(0.45, 0.70, 1.0) } };
    this.antlers = new THREE.Mesh(geo, filmMaterial({ vs: ANTLER_VS, fs: ANTLER_FS, uniforms: this.antlerU }));
    this.antlers.position.set(-H[0], -H[1], -H[2]); this.antlers.frustumCulled = false;
    this.b.head.add(this.antlers);
    // blossom: closed and invisible until the last shot
    this.blossomU = { uOpen: { value: 0 } };
    this.blossom = new THREE.InstancedMesh(plantGeometry('flower'), filmMaterial({ uniforms: this.blossomU, vs: BLOSSOM_VS, fs: BLOSSOM_FS, side: THREE.DoubleSide }), buds.length);
    buds.forEach((b, i) => this.blossom.setMatrixAt(i, b.m)); this.blossom.frustumCulled = false; this.antlers.add(this.blossom);
    this.tipsLocal = tips.map(t => t.clone().sub(new THREE.Vector3(...H)));
    this.tips = tips.map(() => new THREE.Vector3());
    const eyeMat = filmMaterial({ vs: ANTLER_VS, fs: EYE_FS });
    const lidMat = filmMaterial({
      vs: `varying vec3 vW,vN; void main(){ vec4 w=modelMatrix*vec4(position,1.); vW=w.xyz; vN=normalize(mat3(modelMatrix)*normal); gl_Position=projectionMatrix*viewMatrix*w; }`,
      fs: `varying vec3 vW,vN; void main(){ gl_FragColor=vec4(applyFog(lit(vW,normalize(vN),normalize(cameraPosition-vW),vec3(.10,.105,.13),.3,0.,.05,20.),vW),1.); }`, side: THREE.DoubleSide });
    this.lids = [-1, 1].map(s => {
      const eye = new THREE.Mesh(new THREE.SphereGeometry(0.0188, 24, 18), eyeMat);
      eye.position.set(EYE[0] - H[0], EYE[1] - H[1], (EYE[2] - 0.004) * s);
      const lid = new THREE.Mesh(new THREE.SphereGeometry(0.0212, 24, 10, 0, TAU, 0, Math.PI / 2), lidMat);
      lid.position.copy(eye.position); this.b.head.add(eye, lid); lid.userData.s = s;
      return lid;
    });

    this.lightPos = new THREE.Vector3(); this.nose = new THREE.Vector3(); this.noseDir = new THREE.Vector3(); this.headPos = new THREE.Vector3();
    this.feet = LEGS.map(() => ({ x: 0, y: 0, z: 0, down: false }));
    this.onStep = null; this._m = new THREE.Matrix4(); this._v = new THREE.Vector3(); this.spring = {}; this.reset();
  }
  reset() { this.feet.forEach(f => { f.phase = null; }); this.spring = {}; }

  /* Damped spring for the soft parts (ears, tail, fur-heavy neck). */
  soft(key, target, dt, k = 120, c = 13) {
    const s = this.spring[key] || (this.spring[key] = { x: target, v: 0 });
    const n = Math.max(1, Math.ceil(dt / 0.009)), h = dt / n;
    for (let i = 0; i < n; i++) { s.v += ((target - s.x) * k - s.v * c) * h; s.x += s.v * h; }
    return s.x;
  }

  /* Solve one leg: hoof toe at (hx,hy,hz) in the world. */
  solveLeg(kind, side, hoof, flex, toe, parentPitch) {
    const tag = kind + (side < 0 ? 'L' : 'R'), b = this.b, J = LEG[kind].joints, par = this.bones[LEG[kind].parent], rest = BONES[LEG[kind].parent][2];
    const front = kind === 'F', top = front ? b['scap' + tag] : b['fem' + tag], A = front ? J[1] : J[0];
    // toe → fetlock, honouring the pastern angle
    const ankle = J[J.length - 1], tx = (front ? 0.462 : -0.586) - ankle[0], ty = -ankle[1], ct = Math.cos(-toe), st = Math.sin(-toe);
    const v = this._v.set(hoof.x, hoof.y, hoof.z).applyMatrix4(this._m.copy(par.matrixWorld).invert());
    const cp = Math.cos(-parentPitch), sp = Math.sin(-parentPitch);
    let ox = tx * ct - ty * st, oy = tx * st + ty * ct;                       // toe offset in world pitch …
    const lx = ox * cp - oy * sp, ly = ox * sp + oy * cp;                     // … in the parent's frame
    v.x += rest[0] - lx; v.y += rest[1] - ly; v.z += rest[2];
    // the shoulder blade slides with the reach of the leg
    let sx = A[0], sy = A[1], scap = 0; const az = A[2] * side;
    if (front) {
      scap = clamp((v.x - 0.40) * 0.42, -0.24, 0.30) + clamp((0.95 - (A[1] - v.y)) * 0.25, -0.05, 0.12);
      const S = J[0], dx = A[0] - S[0], dy = A[1] - S[1], c = Math.cos(scap), s = Math.sin(scap);
      sx = S[0] + dx * c - dy * s; sy = S[1] + dx * s + dy * c;
    }
    const dz = v.z - az, splay = Math.atan2(dz, Math.max(sy - v.y, 0.12));
    const X = v.x - sx, Y = -Math.hypot(v.y - sy, dz) * (v.y > sy ? -1 : 1);
    const ang = (p, q) => Math.atan2(q[1] - p[1], q[0] - p[0]), len = (p, q) => Math.hypot(q[0] - p[0], q[1] - p[1]);
    const two = (l1, l2, sgn) => {
      const d = clamp(Math.hypot(X, Y), Math.abs(l1 - l2) + 0.004, l1 + l2 - 0.002), base = Math.atan2(Y, X);
      const t1 = base + sgn * Math.acos(clamp((l1 * l1 + d * d - l2 * l2) / (2 * l1 * d), -1, 1));
      return [t1, Math.atan2(Math.sin(base) * d - Math.sin(t1) * l1, Math.cos(base) * d - Math.cos(t1) * l1)];
    };
    const wrap = a => Math.atan2(Math.sin(a), Math.cos(a));
    if (front) {
      const r0 = ang(J[1], J[2]), r1 = ang(J[2], J[3]), r2 = ang(J[3], J[4]), H = len(J[1], J[2]), R = len(J[2], J[3]), C = len(J[3], J[4]);
      const g = (r2 - r1) - flex, ex = R + C * Math.cos(g), ey = C * Math.sin(g), kap = Math.atan2(ey, ex);
      const [t1, t2] = two(H, Math.hypot(ex, ey), -1), h = wrap(t1 - r0), rr = wrap(t2 - kap - r1), cc = rr - flex;
      top.rotation.set(0, 0, scap); b['hum' + tag].rotation.set(-splay, 0, h - scap);
      b['rad' + tag].rotation.z = rr - h; b['can' + tag].rotation.z = cc - rr;
      b['pas' + tag].rotation.z = clamp(wrap(-toe - parentPitch - cc), -1.7, 1.1);
    } else {
      const r0 = ang(J[0], J[1]), r1 = ang(J[1], J[2]), r2 = ang(J[2], J[3]), F = len(J[0], J[1]), T = len(J[1], J[2]), M = len(J[2], J[3]);
      const dl = (r2 - r0) + flex, ex = F + M * Math.cos(dl), ey = M * Math.sin(dl), kap = Math.atan2(ey, ex);   // stifle and hock fold together
      const [t1, t2] = two(Math.hypot(ex, ey), T, 1), ff = wrap(t1 - kap - r0), tt = wrap(t2 - r1), mm = ff + flex;
      top.rotation.set(-splay, 0, ff); b['tib' + tag].rotation.z = tt - ff; b['met' + tag].rotation.z = mm - tt;
      b['pas' + tag].rotation.z = clamp(wrap(-toe - parentPitch - mm), -1.6, 1.1);
    }
  }

  /* p.path(s) → {x,z,yaw}; p.ground(x,z) → y. All other fields are 0…1 or radians. */
  pose(p, dt) {
    const { b, root } = this, o = {
      s: 0, side: 0, turn: 0, gait: 'walk', move: 1, bow: 0, rear: 0, leap: -1, leapH: 1.5, leapLen: 6,
      neck: 0, look: 0, tilt: 0, nod: 0, ears: [0, 0], blink: 0, breath: 0, crouch: 0, paw: 0, ...p,
    };
    const G = GAITS[o.gait], mv = o.move, t = U.uTime.value, C = o.path(o.s), yaw = C.yaw + o.turn, fx = Math.cos(yaw), fz = -Math.sin(yaw);
    const gy = (dx) => o.ground(C.x + fx * dx, C.z + fz * dx), gF = gy(0.42), gH = gy(-0.6), slope = Math.atan2(gF - gH, 1.02);
    const ph = fract(o.s / G.stride), flying = o.leap >= 0, L = clamp(o.leap);

    // ── trunk
    let y = (gF + gH) / 2, pitch = slope * 0.8, roll = 0, hx = 0;
    const gallop = o.gait === 'gallop';
    const wave = gallop ? Math.cos((ph - 0.27) * TAU) : Math.cos((ph * 2 - 0.08) * TAU);
    y += mv * G.bob * (gallop ? -Math.cos((ph - 0.33) * TAU) : wave) - o.crouch * 0.18;
    pitch += mv * G.pitch * (gallop ? Math.sin((ph - 0.05) * TAU) : wave);
    roll += mv * (gallop ? 0.02 : 0.022) * Math.sin(ph * TAU);
    let sp1 = gallop ? mv * 0.17 * Math.sin((ph + 0.12) * TAU) : 0, sway = gallop ? 0 : mv * 0.045 * Math.sin(ph * TAU);
    if (flying) {
      y += 4 * L * (1 - L) * o.leapH + lerp(-0.10, -0.12, L) * Math.pow(Math.abs(2 * L - 1), 3);
      pitch = lerp(0.40, -0.36, smoother(0, 1, L)); sp1 = 0.16 * Math.sin(L * Math.PI * 1.6 - 0.5); roll = 0;
    }
    if (o.bow) { const w = o.bow; y -= 0.05 * w; pitch -= 0.30 * w; hx -= 0.16 * w; sp1 -= 0.05 * w; }
    if (o.rear) { const w = o.rear; pitch += 0.80 * w; y -= 0.25 * w; hx += 0.02 * w; sp1 += 0.13 * w; }
    const breathe = Math.sin(t * 1.7) * 0.5 + 0.5;

    root.position.set(C.x + fx * hx, y, C.z + fz * hx); root.rotation.set(0, yaw, 0);
    const P0 = BONES[0][2];
    b.pelvis.position.set(P0[0], P0[1], 0); b.pelvis.rotation.set(roll, sway, pitch - sp1);
    b.spine.rotation.set(-roll * 0.5, -sway, sp1 * 1.1); b.chest.rotation.set(-roll * 0.5, -sway * 0.7, sp1 * 0.9 + (breathe - 0.5) * 0.008);

    // ── neck and head: aim, balance and follow-through
    const nodW = gallop ? 0.13 * Math.sin((ph + 0.28) * TAU) : 0.055 * Math.cos((ph * 2 + 0.18) * TAU);
    let n = [0, 0, 0, 0], sum = o.neck + mv * nodW - (gallop ? 0.42 * mv : 0.10 * mv);
    if (flying) sum += lerp(-0.30, 0.12, sstep(0.1, 0.9, L));
    if (o.rear) sum += 0.02 * o.rear;
    [0.40, 0.32, 0.28, 0].forEach((w, i) => { n[i] = sum * w; });
    if (o.bow) { const w = o.bow; n[0] -= 0.92 * w; n[1] -= 0.36 * w; n[2] -= 0.05 * w; n[3] -= 0.18 * w; }
    // the head stays steadier than the neck that carries it
    n[3] += -sum * 0.62 + o.nod - mv * nodW * 0.35 + (o.rear ? -0.62 * o.rear : 0) + (flying ? -0.10 : 0) - (o.bow ? 0 : (pitch - slope) * 0.45);
    const ly = this.soft('look', o.look, dt, 60, 14), lt = this.soft('tilt', o.tilt, dt, 60, 14);
    [b.neck1, b.neck2, b.neck3, b.head].forEach((j, i) => j.rotation.set(i === 3 ? lt : lt * 0.15, ly * [0.18, 0.24, 0.26, 0.32][i], n[i]));
    const lag = this.soft('neckLag', sum, dt, 90, 9) - sum;
    [b.earL, b.earR].forEach((e, i) => {
      const s = i ? 1 : -1, back = (gallop ? 0.55 * mv : 0) + (flying ? 0.5 : 0) + (o.rear ? 0.2 : 0);
      const w = this.soft('ear' + i, o.ears[i] - back, dt, 210, 12);
      e.rotation.set(s * w * 0.25, -s * w * 0.95, lag * 0.9 + w * 0.18);
    });
    const tail = this.soft('tail', (gallop ? 0.9 * mv : 0) + (flying ? 1.0 : 0) + o.rear * 0.3 + pitch * 0.5, dt, 80, 9);
    b.tail.rotation.set(0, 0.16 * Math.sin(t * 2.1) * sstep(0.2, 0.9, wander(t * 0.3, 5) + 0.5), -tail);
    this.lids.forEach(l => { l.rotation.set(l.userData.s * lerp(-1.02, 0.55, o.blink), 0, 0.12); });

    // ── legs
    root.updateMatrixWorld(true);
    const pel = pitch - sp1, che = pitch + sp1 * 1.0;
    LEGS.forEach(([kind, side], i) => {
      const front = kind === 'F', g = this.feet[i], fp = fract(ph - G.at[i] + 1), D = G.stride * G.duty, home = front ? 0.462 : -0.586;
      const lat = (front ? 0.115 : 0.120) * side * (gallop ? 0.72 : 0.82), stance = fp < G.duty;
      let off, lift = 0, flex = 0, toe = 0;
      const lead = front ? (gallop ? 0.10 : 0.015) : (gallop ? 0.12 : 0.02);
      if (stance) { const u = fp / G.duty; off = D * (0.5 - u); toe = 0.65 * Math.pow(sstep(0.70, 1, u), 1.5); lift = toe * 0.02; }
      else {
        const u = (fp - G.duty) / (1 - G.duty), e = lerp(u, smoother(0, 1, u), 0.85);
        off = D * (e - 0.5); lift = G.lift[front ? 0 : 1] * Math.pow(Math.sin(Math.PI * Math.pow(u, 0.72)), 1.25);
        flex = front ? G.knee * Math.pow(Math.sin(Math.PI * Math.pow(u, 0.80)), 1.4) : 0;
        toe = lerp(0.65, 0, u) * (1 - u * 0.5) + (front ? 0.95 : 0.8) * Math.sin(Math.PI * Math.pow(u, 0.7)) * (1 - u) - 0.16 * Math.sin(Math.PI * clamp((u - 0.7) / 0.3));
      }
      off += lead;
      // planted hooves belong to the ground, not to the body
      const stand = 1 - mv, homeOff = front ? (side < 0 ? 0.03 : -0.05) : (side < 0 ? -0.07 : 0.05) * (1 + 2.6 * o.rear);
      const so = lerp(off, homeOff, stand), q = o.path(o.s + home + so), nx = Math.sin(q.yaw + o.turn), nz = Math.cos(q.yaw + o.turn);
      const h = { x: q.x + nx * lat, z: q.z + nz * lat, y: 0 };
      if (o.turn) { const r = home + so; h.x = C.x + fx * r + Math.sin(yaw) * lat; h.z = C.z + fz * r + Math.cos(yaw) * lat; }
      h.y = o.ground(h.x, h.z) + lift * mv; flex *= mv; toe *= mv;

      const own = (ax, ay, lz = lat) => { // a point carried by the body instead of the ground
        const v = this._v.set(ax, ay, lz).applyMatrix4((front ? b.chest : b.pelvis).matrixWorld);
        return { x: v.x, y: v.y, z: v.z };
      };
      const blend = (tgt, w) => { h.x = lerp(h.x, tgt.x, w); h.y = lerp(h.y, tgt.y, w); h.z = lerp(h.z, tgt.z, w); };
      if (flying) {
        const d = side < 0 ? 0 : 0.05, u = clamp(L + d);
        if (front) { // tuck, then reach for the landing
          blend(own(...kf([[0, [0.52, -0.62]], [0.22, [0.60, -0.50]], [0.52, [0.72, -0.52]], [0.80, [1.00, -0.80]], [1, [0.74, -1.08]]], u)), 1);
          flex = kf([[0, 1.5], [0.22, 2.1], [0.52, 1.5], [0.80, 0.12], [1, 0]], u); toe = kf([[0, 1.2], [0.4, 1.5], [0.8, 0.35], [1, 0]], u);
        } else {     // drive off, trail, then gather beneath
          blend(own(...kf([[0, [-0.52, -1.02]], [0.20, [-0.78, -0.86]], [0.48, [-0.72, -0.62]], [0.80, [-0.10, -0.68]], [1, [0.20, -0.84]]], u)), 1);
          toe = kf([[0, 0.9], [0.3, 1.5], [0.7, 0.9], [1, 0.2]], u);
        }
      }
      if (o.rear && front) {
        const w = sstep(0.04, 0.45, o.rear), a = Math.sin(o.paw * TAU + (side < 0 ? 0 : 2.4));
        blend(own(0.66 + 0.12 * a, -0.40 + 0.20 * a + (side < 0 ? 0.08 : -0.10)), w); flex = lerp(flex, 1.45 - 0.75 * a, w); toe = lerp(toe, 1.25 - 0.4 * a, w);
      }
      if (o.bow && front) {
        const w = o.bow, reach = side < 0 ? 0.40 : -0.02;                   // one leg forward, the other knee down
        h.x += fx * reach * w; h.z += fz * reach * w; h.y += (side < 0 ? 0 : 0.03) * w;
        flex = lerp(flex, side < 0 ? 0 : 1.45, w); toe = lerp(toe, side < 0 ? -0.05 : 1.45, w);
      }
      this.solveLeg(kind, side, h, flex, toe, front ? che : pel);
      // report footfalls
      const down = !flying && (stance || mv < 0.05) && !(o.rear > 0.1 && front);
      if (down && g.phase === false && mv > 0.05 && this.onStep) this.onStep(h.x, h.z, h.y, i);
      g.phase = down; g.x = h.x; g.y = h.y; g.z = h.z;
    });

    // ── what the rest of the film needs to know
    root.updateMatrixWorld(true);
    const hm = b.head.matrixWorld;
    this.lightPos.set(-0.06, 0.78, 0).applyMatrix4(hm); this.headPos.set(0.12, 0, 0).applyMatrix4(hm);
    this.nose.set(0.43, -0.13, 0).applyMatrix4(hm); this.noseDir.set(0.9, -0.42, 0).transformDirection(hm);
    this.tips.forEach((v, i) => v.copy(this.tipsLocal[i]).applyMatrix4(hm));
    U.uBodyA.value.set(-0.10, 0.0, 0).applyMatrix4(b.pelvis.matrixWorld); U.uBodyB.value.set(0.35, 0.0, 0).applyMatrix4(b.chest.matrixWorld);
  }
  /* Fewer fur shells when the stag is small in the frame. */
  setDetail(px) { const g = px > 480 ? 'hi' : px > 140 ? 'mid' : 'low'; if (this.body.geometry !== this.shellGeos[g]) this.body.geometry = this.shellGeos[g]; }
}
