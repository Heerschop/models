// ───────────────────────────── land: the stag's path, the clearing, terrain height ─────────────────────────────
const CLEAR_R = 15;                         // radius of the clearing, centred on the origin
const TREE_POS = V3(0, 0, -11.5);           // the ancient tree, on the far side of the clearing
const PATH_PTS = [[7, 47], [2.6, 39], [-3.4, 30.5], [-1.4, 22], [2.8, 14.5], [1.7, 7.5], [0, 1.2]];
const pathCurve = new THREE.CatmullRomCurve3(PATH_PTS.map(p => V3(p[0], 0, p[1])), false, 'centripetal');
const PATH_LEN = pathCurve.getLength();
const PATH_SAMPLES = pathCurve.getSpacedPoints(260);

function pathDistExact(x, z) {
  let m = 1e9;
  for (let i = 0; i < PATH_SAMPLES.length; i++) {
    const p = PATH_SAMPLES[i], dx = p.x - x, dz = p.z - z, d = dx * dx + dz * dz;
    if (d < m) m = d;
  }
  return Math.sqrt(m);
}
// distance-to-path is needed hundreds of thousands of times: sample it once on a grid
const PD_MIN = -230, PD_CELL = 1.25, PD_N = 369;
let PD_GRID = null;
function pathDist(x, z) {
  if (!PD_GRID) {
    PD_GRID = new Float32Array(PD_N * PD_N);
    for (let j = 0; j < PD_N; j++) for (let i = 0; i < PD_N; i++)
      PD_GRID[j * PD_N + i] = pathDistExact(PD_MIN + i * PD_CELL, PD_MIN + j * PD_CELL);
  }
  const fx = (x - PD_MIN) / PD_CELL, fz = (z - PD_MIN) / PD_CELL;
  const i = Math.floor(fx), j = Math.floor(fz);
  if (i < 0 || j < 0 || i >= PD_N - 1 || j >= PD_N - 1) return pathDistExact(x, z);
  const tx = fx - i, tz = fz - j, k = j * PD_N + i;
  return lerp(lerp(PD_GRID[k], PD_GRID[k + 1], tx), lerp(PD_GRID[k + PD_N], PD_GRID[k + PD_N + 1], tx), tz);
}

function groundH(x, z) {
  const r = Math.hypot(x, z);
  const pd = pathDist(x, z);
  const f = sstep(CLEAR_R, CLEAR_R + 18, r);          // 0 inside the clearing
  const pf = lerp(0.3, 1, sstep(2, 11, pd));           // the path is a softer trail
  let h = fbm2(x * .02, z * .02, 4) * 6.0 * f * pf
        + fbm2(x * .09 + 7, z * .09 - 3, 3) * .55 * pf
        + noise2(x * .55, z * .55) * .05;
  h -= (1 - f) * .25;                                   // a shallow bowl
  h += sstep(85, 175, r) * 16 * (.6 + .4 * fbm2(x * .012, z * .012, 2)); // distant ridges
  return h;
}

// Places the camera flies through: trees are kept out of these capsules.
const CLEAR_SEGS = [];
function keepClear(a, b, r) { CLEAR_SEGS.push({ a: a.clone(), b: b.clone(), r }); }
function inClearZone(x, z, pad = 0) {
  for (const s of CLEAR_SEGS) {
    const abx = s.b.x - s.a.x, abz = s.b.z - s.a.z;
    const t = clamp(((x - s.a.x) * abx + (z - s.a.z) * abz) / (abx * abx + abz * abz + 1e-6));
    const px = s.a.x + abx * t - x, pz = s.a.z + abz * t - z;
    if (px * px + pz * pz < (s.r + pad) * (s.r + pad)) return true;
  }
  return false;
}
// Trees the story wants in specific places (foreground trunks for the tracking shot).
const EXTRA_TREES = [];
