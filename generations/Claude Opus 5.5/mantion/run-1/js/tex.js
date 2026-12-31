// Procedural textures, all painted at load time on canvases.
import * as THREE from 'three';

export function rng(seed = 1) {
  let s = (Math.imul(seed | 0, 2654435761) >>> 0) || 1;
  return () => { s ^= s << 13; s >>>= 0; s ^= s >>> 17; s ^= s << 5; s >>>= 0; return s / 4294967296; };
}

// ---------- noise ----------
const LAT = (() => { const r = rng(7); const v = new Float32Array(65536); for (let i = 0; i < 65536; i++) v[i] = r(); return v; })();

// tileable fbm field in [0,1]; scale, sx, sy must be integers
export function field(size, { seed = 1, scale = 4, oct = 4, gain = 0.5, sx = 1, sy = 1 } = {}) {
  const out = new Float32Array(size * size);
  const so = (seed * 131) & 255;
  for (let y = 0; y < size; y++) for (let x = 0; x < size; x++) {
    let f = 0, a = 1, amp = 0, P = scale;
    for (let o = 0; o < oct; o++) {
      const Px = P * sx, Py = P * sy;
      const fx = x / size * Px, fy = y / size * Py;
      const xi = Math.floor(fx), yi = Math.floor(fy), tx = fx - xi, ty = fy - yi;
      const ux = tx * tx * (3 - 2 * tx), uy = ty * ty * (3 - 2 * ty);
      const x0 = xi % Px, x1 = (xi + 1) % Px, y0 = yi % Py, y1 = (yi + 1) % Py;
      const r0 = ((y0 + o * 37 + so) & 255) << 8, r1 = ((y1 + o * 37 + so) & 255) << 8;
      const c0 = (x0 + o * 91) & 255, c1 = (x1 + o * 91) & 255;
      const a00 = LAT[r0 + c0], a10 = LAT[r0 + c1], a01 = LAT[r1 + c0], a11 = LAT[r1 + c1];
      f += a * (a00 + (a10 - a00) * ux + (a01 - a00) * uy + (a00 - a10 - a01 + a11) * ux * uy);
      amp += a; a *= gain; P *= 2;
    }
    out[y * size + x] = f / amp;
  }
  return out;
}

function hash3(x, y, z) {
  let h = (Math.imul(x | 0, 374761393) + Math.imul(y | 0, 668265263) + Math.imul(z | 0, 1440662683)) | 0;
  h = Math.imul(h ^ (h >>> 13), 1274126177); h ^= h >>> 16;
  return (h >>> 0) / 4294967296;
}
export function noise3(x, y, z) {
  const xi = Math.floor(x), yi = Math.floor(y), zi = Math.floor(z);
  const fx = x - xi, fy = y - yi, fz = z - zi;
  const u = fx * fx * (3 - 2 * fx), v = fy * fy * (3 - 2 * fy), w = fz * fz * (3 - 2 * fz);
  const L = (a, b, t) => a + (b - a) * t;
  return L(
    L(L(hash3(xi, yi, zi), hash3(xi + 1, yi, zi), u), L(hash3(xi, yi + 1, zi), hash3(xi + 1, yi + 1, zi), u), v),
    L(L(hash3(xi, yi, zi + 1), hash3(xi + 1, yi, zi + 1), u), L(hash3(xi, yi + 1, zi + 1), hash3(xi + 1, yi + 1, zi + 1), u), v), w);
}
export function fbm3(x, y, z, o = 4) { let f = 0, a = 0.5; for (let i = 0; i < o; i++) { f += a * noise3(x, y, z); x *= 2.03; y *= 2.03; z *= 2.03; a *= 0.5; } return f / (1 - Math.pow(0.5, o)); }

// ---------- canvas helpers ----------
export function cv(w, h = w) { const c = document.createElement('canvas'); c.width = w; c.height = h; return [c, c.getContext('2d', { willReadFrequently: true })]; }

export function tex(c, { srgb = true, rep = 1, aniso = 8 } = {}) {
  const t = new THREE.CanvasTexture(c);
  if (srgb) t.colorSpace = THREE.SRGBColorSpace;
  t.wrapS = t.wrapT = THREE.RepeatWrapping;
  const [rx, ry] = Array.isArray(rep) ? rep : [rep, rep];
  t.repeat.set(1 / rx, 1 / ry);
  t.anisotropy = aniso;
  return t;
}

export function fieldCanvas(f, size, fn) {
  const [c, x] = cv(size); const img = x.createImageData(size, size); const d = img.data;
  for (let i = 0; i < size * size; i++) { const p = fn(f[i], i); d[i * 4] = p[0]; d[i * 4 + 1] = p[1]; d[i * 4 + 2] = p[2]; d[i * 4 + 3] = p[3] ?? 255; }
  x.putImageData(img, 0, 0); return c;
}

const sm = (a, b, v) => { const k = Math.min(1, Math.max(0, (v - a) / (b - a))); return k * k * (3 - 2 * k); };

export function stain(x, W, H, { seed = 1, scale = 4, color = [30, 20, 10], lo = 0.5, hi = 0.8, amt = 0.5, op = 'source-over', res = 256, oct = 5 } = {}) {
  const f = field(res, { seed, scale, oct });
  const c = fieldCanvas(f, res, v => [color[0], color[1], color[2], sm(lo, hi, v) * amt * 255]);
  x.save(); x.globalCompositeOperation = op; x.imageSmoothingEnabled = true; x.drawImage(c, 0, 0, W, H); x.restore();
}

export function grain(x, W, H, amt = 8, seed = 1) {
  const img = x.getImageData(0, 0, W, H), d = img.data; const r = rng(seed);
  for (let i = 0; i < d.length; i += 4) { const n = (r() - 0.5) * amt; d[i] += n; d[i + 1] += n; d[i + 2] += n; }
  x.putImageData(img, 0, 0);
}

export function wrap(W, H, x0, y0, rw, rh, fn) {
  for (const dx of [-W, 0, W]) for (const dy of [-H, 0, H]) {
    const X = x0 + dx, Y = y0 + dy;
    if (X + rw < 0 || X - rw > W || Y + rh < 0 || Y - rh > H) continue;
    fn(X, Y);
  }
}

function lumArray(c) {
  const w = c.width, h = c.height, s = c.getContext('2d').getImageData(0, 0, w, h).data; const L = new Float32Array(w * h);
  for (let i = 0; i < w * h; i++) L[i] = (s[i * 4] * 0.3 + s[i * 4 + 1] * 0.59 + s[i * 4 + 2] * 0.11) / 255;
  return L;
}

export function normalMap(c, strength = 2, rep = 1) {
  const w = c.width, h = c.height, H = lumArray(c);
  const [n, nx] = cv(w, h); const img = nx.createImageData(w, h); const d = img.data;
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
    const l = H[y * w + (x - 1 + w) % w], r = H[y * w + (x + 1) % w], u = H[((y - 1 + h) % h) * w + x], b = H[((y + 1) % h) * w + x];
    const dx = (r - l) * strength, dy = (b - u) * strength, len = Math.hypot(dx, dy, 1), i = (y * w + x) * 4;
    d[i] = (-dx / len * 0.5 + 0.5) * 255; d[i + 1] = (dy / len * 0.5 + 0.5) * 255; d[i + 2] = (1 / len * 0.5 + 0.5) * 255; d[i + 3] = 255;
  }
  nx.putImageData(img, 0, 0); return tex(n, { srgb: false, rep });
}

export function roughFrom(c, base = 0.7, k = 0.5, rep = 1) {
  const w = c.width, h = c.height, L = lumArray(c); let avg = 0; for (const v of L) avg += v; avg /= L.length;
  const [r, rx] = cv(w, h); const img = rx.createImageData(w, h); const d = img.data;
  for (let i = 0; i < w * h; i++) { const v = Math.min(1, Math.max(0.03, base + (avg - L[i]) * k)) * 255; d[i * 4] = d[i * 4 + 1] = d[i * 4 + 2] = v; d[i * 4 + 3] = 255; }
  rx.putImageData(img, 0, 0); return tex(r, { srgb: false, rep });
}

const pack = (c, { rep = 1, ns = 2, rb = 0.7, rk = 0.5 } = {}) => ({ map: tex(c, { rep }), normal: normalMap(c, ns, rep), rough: roughFrom(c, rb, rk, rep) });

// ---------- wallpaper ----------
function motif(x, cx, cy, s) {
  x.save(); x.translate(cx, cy); const k = s / 512; x.scale(k, k);
  for (const side of [-1, 1]) {
    x.save(); x.scale(side, 1);
    x.beginPath(); x.moveTo(0, -200); x.bezierCurveTo(60, -150, 90, -60, 20, 0); x.bezierCurveTo(110, 30, 140, 120, 40, 190); x.bezierCurveTo(30, 150, 10, 120, 0, 110); x.closePath(); x.fill();
    x.beginPath(); x.moveTo(30, -40); x.bezierCurveTo(160, -120, 210, 10, 150, 60); x.bezierCurveTo(120, 85, 90, 50, 120, 30); x.bezierCurveTo(150, 10, 140, -50, 60, -20); x.closePath(); x.fill();
    x.beginPath(); x.ellipse(118, 150, 18, 46, -0.6, 0, Math.PI * 2); x.fill();
    x.beginPath(); x.ellipse(84, -178, 12, 34, 0.7, 0, Math.PI * 2); x.fill();
    x.beginPath(); x.ellipse(190, -60, 9, 26, 0.3, 0, Math.PI * 2); x.fill();
    x.restore();
  }
  x.beginPath(); x.moveTo(0, -252); x.lineTo(18, -216); x.lineTo(0, -180); x.lineTo(-18, -216); x.closePath(); x.fill();
  x.beginPath(); x.arc(0, 232, 16, 0, Math.PI * 2); x.fill();
  x.restore();
}

export function wallpaper({ base = '#2c3a2e', ink = '#55654a', seed = 1, size = 1024, rep = 1.6, peel = 3, dirt = 0.7 } = {}) {
  const [c, x] = cv(size); const R = rng(seed);
  x.fillStyle = base; x.fillRect(0, 0, size, size);
  for (let i = 0; i < 16; i++) { x.fillStyle = i % 2 ? 'rgba(255,255,255,0.03)' : 'rgba(0,0,0,0.05)'; x.fillRect(i * size / 16, 0, size / 16, size); }
  x.fillStyle = ink; const cell = size / 2;
  for (let j = -1; j <= 2; j++) for (let i = -1; i <= 2; i++) motif(x, i * cell + (j & 1 ? cell / 2 : 0) + cell / 2, j * cell + cell / 2, cell);
  stain(x, size, size, { seed: seed + 1, scale: 4, color: [25, 16, 6], lo: 0.42, hi: 0.85, amt: dirt });
  stain(x, size, size, { seed: seed + 2, scale: 8, color: [0, 0, 0], lo: 0.55, hi: 0.9, amt: dirt * 0.5 });
  for (let k = 0; k < 7; k++) {
    const sx = R() * size, sy = R() * size, len = 150 + R() * 450, w = 6 + R() * 40;
    wrap(size, size, sx, sy + len / 2, w, len, (X, Y) => {
      const y0 = Y - len / 2, gr = x.createLinearGradient(0, y0, 0, y0 + len);
      gr.addColorStop(0, 'rgba(40,26,10,0)'); gr.addColorStop(0.2, 'rgba(40,26,10,0.4)'); gr.addColorStop(1, 'rgba(40,26,10,0)');
      x.fillStyle = gr; x.fillRect(X - w / 2, y0, w, len);
    });
  }
  for (let i = 0; i < 4; i++) { x.fillStyle = 'rgba(0,0,0,0.3)'; x.fillRect(i * size / 4, 0, 2, size); x.fillStyle = 'rgba(255,255,255,0.06)'; x.fillRect(i * size / 4 + 2, 0, 1, size); }
  for (let k = 0; k < peel; k++) {
    const px = R() * size, py = R() * size, rad = 30 + R() * 70, jit = Array.from({ length: 25 }, () => R());
    wrap(size, size, px, py, rad * 2, rad * 2, (X, Y) => {
      x.beginPath();
      for (let a = 0; a <= 24; a++) { const t = a / 24 * Math.PI * 2, rr = rad * (0.6 + 0.4 * Math.sin(t * 3 + k) + 0.3 * jit[a % 24]); const qx = X + Math.cos(t) * rr * 1.3, qy = Y + Math.sin(t) * rr; a ? x.lineTo(qx, qy) : x.moveTo(qx, qy); }
      x.closePath(); x.fillStyle = '#655d4e'; x.fill(); x.strokeStyle = 'rgba(0,0,0,0.55)'; x.lineWidth = 4; x.stroke(); x.strokeStyle = 'rgba(230,220,190,0.25)'; x.lineWidth = 1.2; x.stroke();
    });
  }
  grain(x, size, size, 10, seed);
  return pack(c, { rep, ns: 1.4, rb: 0.82, rk: 0.4 });
}

// ---------- wood ----------
export function wood({ size = 1024, rows = 8, seed = 2, tone = [96, 64, 40], tv = 0.22, rep = 2.4, polish = 0.45, gap = 3, dirt = 0.5 } = {}) {
  const [c, x] = cv(size); const R = rng(seed); const ph = size / rows;
  for (let r = 0; r < rows; r++) {
    let pos = R() * size; const end = pos + size; let n = 0;
    while (pos < end - 4) {
      const len = Math.min(size * (0.3 + R() * 0.55), end - pos), k = 1 + (R() - 0.5) * tv * 2, col = tone.map(v => Math.round(v * k)), ps = seed * 1000 + r * 50 + n++;
      for (const off of [0, -size]) {
        const X = pos + off; if (X > size || X + len < 0) continue;
        const PR = rng(ps);
        x.fillStyle = `rgb(${col})`; x.fillRect(X, r * ph, len, ph);
        x.save(); x.beginPath(); x.rect(X, r * ph, len, ph); x.clip();
        for (let gg = 0; gg < 24; gg++) {
          const y0 = r * ph + PR() * ph, a = 1 + PR() * 3, f = 0.002 + PR() * 0.01, phs = PR() * 6;
          x.beginPath(); for (let s = 0; s <= len; s += 12) { const yy = y0 + Math.sin(s * f + phs) * a * 3 + Math.sin(s * 0.031 + phs) * a; s ? x.lineTo(X + s, yy) : x.moveTo(X, yy); }
          x.strokeStyle = PR() < 0.55 ? `rgba(0,0,0,${0.08 + PR() * 0.16})` : `rgba(255,220,180,${0.04 + PR() * 0.06})`; x.lineWidth = 0.6 + PR() * 2.2; x.stroke();
        }
        if (PR() < 0.3) {
          const kx = X + PR() * len, ky = r * ph + ph * (0.3 + PR() * 0.4);
          for (let q = 6; q > 0; q--) { x.beginPath(); x.ellipse(kx, ky, q * 6, q * 2.4, 0, 0, Math.PI * 2); x.strokeStyle = 'rgba(30,15,5,0.18)'; x.lineWidth = 1.5; x.stroke(); }
          x.beginPath(); x.ellipse(kx, ky, 6, 3, 0, 0, 7); x.fillStyle = 'rgba(30,15,5,0.6)'; x.fill();
        }
        x.restore();
        x.fillStyle = 'rgba(0,0,0,0.75)'; x.fillRect(X, r * ph, 2, ph);
      }
      pos += len;
    }
    x.fillStyle = 'rgba(0,0,0,0.85)'; x.fillRect(0, r * ph, size, gap);
    x.fillStyle = 'rgba(255,230,200,0.06)'; x.fillRect(0, r * ph + gap, size, 1);
  }
  stain(x, size, size, { seed: seed + 5, scale: 4, color: [20, 12, 5], lo: 0.45, hi: 0.85, amt: dirt });
  stain(x, size, size, { seed: seed + 6, scale: 16, color: [120, 110, 95], lo: 0.6, hi: 0.95, amt: dirt * 0.25 });
  grain(x, size, size, 8, seed);
  return pack(c, { rep, ns: 2.2, rb: polish, rk: 0.6 });
}

export function panels({ seed = 9, tone = [58, 36, 24], rep = [1.6, 1.2] } = {}) {
  const W = 1024, H = 768; const [c, x] = cv(W, H); const R = rng(seed);
  x.fillStyle = `rgb(${tone})`; x.fillRect(0, 0, W, H);
  for (let g = 0; g < 160; g++) { const X = R() * W, a = 2 + R() * 4; x.beginPath(); for (let y = 0; y <= H; y += 16) { const xx = X + Math.sin(y * 0.01 + g) * a; y ? x.lineTo(xx, y) : x.moveTo(xx, 0); } x.strokeStyle = `rgba(0,0,0,${0.06 + R() * 0.12})`; x.lineWidth = 0.5 + R() * 2; x.stroke(); }
  for (let i = 0; i < 2; i++) {
    const px = i * W / 2 + 60, py = 90, pw = W / 2 - 120, phh = H - 220;
    x.fillStyle = 'rgba(0,0,0,0.35)'; x.fillRect(px - 14, py - 14, pw + 28, phh + 28);
    x.fillStyle = 'rgba(255,220,180,0.10)'; x.fillRect(px - 14, py - 14, pw + 28, 6); x.fillRect(px - 14, py - 14, 6, phh + 28);
    x.fillStyle = `rgb(${tone.map(v => v * 1.08 | 0)})`; x.fillRect(px, py, pw, phh);
    x.fillStyle = 'rgba(255,220,180,0.12)'; x.fillRect(px, py, pw, 4); x.fillRect(px, py, 4, phh);
    x.fillStyle = 'rgba(0,0,0,0.4)'; x.fillRect(px, py + phh - 4, pw, 4); x.fillRect(px + pw - 4, py, 4, phh);
  }
  x.fillStyle = 'rgba(0,0,0,0.6)'; x.fillRect(0, 0, W, 10); x.fillRect(0, H - 40, W, 40);
  stain(x, W, H, { seed: seed + 1, scale: 4, color: [10, 6, 2], lo: 0.45, hi: 0.85, amt: 0.6 });
  grain(x, W, H, 8, seed);
  return pack(c, { rep, ns: 3, rb: 0.5, rk: 0.5 });
}

// ---------- marble ----------
export function marble({ seed = 5, tiles = 4, rep = 4.8, checker = true } = {}) {
  const S = 512, f = field(S, { seed, scale: 4, oct: 5 }), f2 = field(S, { seed: seed + 1, scale: 8, oct: 4 });
  const [c0, x0] = cv(S); const img = x0.createImageData(S, S), d = img.data; const ts = S / tiles;
  for (let y = 0; y < S; y++) for (let x = 0; x < S; x++) {
    const ti = Math.floor(x / ts), tj = Math.floor(y / ts), black = checker && ((ti + tj) & 1);
    const ox = (ti * 97 + tj * 31) % S, oy = (ti * 53 + tj * 71) % S;
    const v = f[((y + oy) % S) * S + (x + ox) % S], v2 = f2[((y + ox) % S) * S + (x + oy) % S];
    const s1 = Math.abs(Math.sin((x / S * 5 + y / S * 3) * Math.PI + v * 14)), vein = Math.pow(1 - s1, 16) * 0.9 + Math.pow(1 - Math.abs(Math.sin(v2 * 22)), 26) * 0.5;
    let r, g, b;
    if (black) { const k = 0.05 + v2 * 0.04 + vein * 0.22; r = k * 255 * 0.95; g = k * 255; b = k * 255 * 1.05; }
    else { const k = 0.86 - v2 * 0.1 - vein * 0.38; r = k * 236; g = k * 230; b = k * 218; }
    const i = (y * S + x) * 4; d[i] = r; d[i + 1] = g; d[i + 2] = b; d[i + 3] = 255;
  }
  x0.putImageData(img, 0, 0);
  const N = 1024, [c, x] = cv(N), R = rng(seed); x.drawImage(c0, 0, 0, N, N);
  const [rc, rx] = cv(N); rx.fillStyle = '#3a3a3a'; rx.fillRect(0, 0, N, N);
  if (checker) for (let i = 0; i <= tiles; i++) { const p = i * N / tiles; x.fillStyle = 'rgba(30,26,20,0.9)'; x.fillRect(p - 2, 0, 4, N); x.fillRect(0, p - 2, N, 4); rx.fillStyle = '#e0e0e0'; rx.fillRect(p - 3, 0, 6, N); rx.fillRect(0, p - 3, N, 6); }
  for (let k = 0; k < 260; k++) { const sx = R() * N, sy = R() * N, a = R() * 6.28, l = 10 + R() * 80; x.beginPath(); x.moveTo(sx, sy); x.lineTo(sx + Math.cos(a) * l, sy + Math.sin(a) * l); x.strokeStyle = `rgba(255,255,255,${0.04 + R() * 0.1})`; x.lineWidth = 0.7; x.stroke(); rx.beginPath(); rx.moveTo(sx, sy); rx.lineTo(sx + Math.cos(a) * l, sy + Math.sin(a) * l); rx.strokeStyle = '#8a8a8a'; rx.lineWidth = 1.2; rx.stroke(); }
  stain(x, N, N, { seed: seed + 3, scale: 4, color: [40, 32, 22], lo: 0.5, hi: 0.9, amt: 0.55 });
  stain(rx, N, N, { seed: seed + 3, scale: 4, color: [200, 200, 200], lo: 0.5, hi: 0.9, amt: 0.8 });
  grain(x, N, N, 5, seed);
  return { map: tex(c, { rep }), normal: normalMap(c, 0.8, rep), rough: tex(rc, { srgb: false, rep }) };
}

// ---------- plaster, stone, slate ----------
export function plaster({ seed = 4, base = [150, 144, 132], rep = 3, cracks = 8, size = 512 } = {}) {
  const f = field(size, { seed, scale: 8, oct: 5 }); const c = fieldCanvas(f, size, v => base.map(b => b * (0.78 + v * 0.38))); const x = c.getContext('2d'); const R = rng(seed);
  for (let k = 0; k < cracks; k++) { let px = R() * size, py = R() * size, a = R() * 6.28; x.beginPath(); x.moveTo(px, py); for (let s = 0; s < 40; s++) { a += (R() - 0.5) * 0.9; px += Math.cos(a) * 6; py += Math.sin(a) * 6; x.lineTo(px, py); } x.strokeStyle = 'rgba(25,20,15,0.55)'; x.lineWidth = 0.8 + R() * 1.2; x.stroke(); }
  stain(x, size, size, { seed: seed + 2, scale: 4, color: [50, 38, 22], lo: 0.5, hi: 0.9, amt: 0.5 });
  grain(x, size, size, 10, seed);
  return pack(c, { rep, ns: 2.5, rb: 0.9, rk: 0.3 });
}

export function stone({ seed = 6, rep = 3, base = [92, 92, 86] } = {}) {
  const S = 512, [c, x] = cv(S), R = rng(seed), rows = 8, rh = S / rows;
  x.fillStyle = '#1e1d1a'; x.fillRect(0, 0, S, S);
  for (let r = 0; r < rows; r++) { let p = (r & 1) * rh * 0.8; const n = Math.round(S / (rh * 1.8)); const bw = S / n; for (let i = -1; i <= n; i++) { const k = 0.75 + R() * 0.4, col = base.map((v, j) => v * k * (j === 1 ? 1 + (R() - 0.5) * 0.06 : 1) | 0); wrap(S, S, p + i * bw + bw / 2, r * rh + rh / 2, bw, rh, (X, Y) => { x.fillStyle = `rgb(${col})`; x.fillRect(X - bw / 2 + 2, Y - rh / 2 + 2, bw - 4, rh - 4); x.fillStyle = 'rgba(255,255,255,0.06)'; x.fillRect(X - bw / 2 + 2, Y - rh / 2 + 2, bw - 4, 3); }); } }
  stain(x, S, S, { seed: seed + 1, scale: 8, color: [10, 10, 8], lo: 0.4, hi: 0.85, amt: 0.7 });
  stain(x, S, S, { seed: seed + 2, scale: 4, color: [30, 40, 22], lo: 0.55, hi: 0.9, amt: 0.5 });
  for (let k = 0; k < 30; k++) { const sx = R() * S, w = 4 + R() * 20; const gr = x.createLinearGradient(0, 0, 0, S); gr.addColorStop(0, 'rgba(0,0,0,0.25)'); gr.addColorStop(1, 'rgba(0,0,0,0)'); x.fillStyle = gr; x.fillRect(sx, 0, w, S * (0.3 + R() * 0.7)); }
  grain(x, S, S, 14, seed);
  return pack(c, { rep, ns: 3, rb: 0.92, rk: 0.3 });
}

export function slate({ seed = 8, rep = 2 } = {}) {
  const S = 512, [c, x] = cv(S), R = rng(seed), rows = 10, rh = S / rows, bw = S / 8;
  x.fillStyle = '#0c0d10'; x.fillRect(0, 0, S, S);
  for (let r = 0; r < rows; r++) for (let i = -1; i <= 8; i++) { const k = 0.6 + R() * 0.5; const X = i * bw + (r & 1) * bw / 2, Y = r * rh; const g = x.createLinearGradient(0, Y, 0, Y + rh); g.addColorStop(0, `rgb(${[46, 50, 58].map(v => v * k | 0)})`); g.addColorStop(1, `rgb(${[26, 28, 34].map(v => v * k | 0)})`); x.fillStyle = g; x.fillRect(X + 1, Y + 1, bw - 2, rh - 1); }
  stain(x, S, S, { seed: seed + 1, scale: 4, color: [30, 40, 25], lo: 0.6, hi: 0.95, amt: 0.6 });
  grain(x, S, S, 12, seed);
  return pack(c, { rep, ns: 4, rb: 0.75, rk: 0.4 });
}

export function bark({ seed = 12 } = {}) {
  const W = 256, H = 512, [c, x] = cv(W, H), R = rng(seed);
  x.fillStyle = '#2a241e'; x.fillRect(0, 0, W, H);
  for (let k = 0; k < 220; k++) { const X = R() * W; x.beginPath(); for (let y = -10; y <= H + 10; y += 10) { const xx = X + Math.sin(y * 0.02 + k) * 3 + (R() - 0.5) * 2; y > -10 ? x.lineTo(xx, y) : x.moveTo(xx, y); } x.strokeStyle = R() < 0.6 ? `rgba(0,0,0,${0.2 + R() * 0.4})` : `rgba(120,110,95,${0.1 + R() * 0.15})`; x.lineWidth = 1 + R() * 4; x.stroke(); }
  grain(x, W, H, 16, seed);
  return pack(c, { rep: [0.8, 1.6], ns: 4, rb: 0.95, rk: 0.2 });
}

export function ground({ seed = 13, rep = 6 } = {}) {
  const S = 1024, f = field(256, { seed, scale: 4, oct: 5 });
  const small = fieldCanvas(f, 256, v => { const m = sm(0.35, 0.7, v); return [34 + m * 10, 34 + m * 4, 24 + m * 2]; });
  const [c, x] = cv(S); x.drawImage(small, 0, 0, S, S); const R = rng(seed);
  for (let k = 0; k < 9000; k++) { const px = R() * S, py = R() * S, a = -Math.PI / 2 + (R() - 0.5) * 1.6, l = 4 + R() * 14; const t = R(); x.strokeStyle = `rgba(${[70 + t * 60, 70 + t * 45, 40 + t * 20].map(v => v | 0)},${0.25 + R() * 0.4})`; x.lineWidth = 0.8 + R(); x.beginPath(); x.moveTo(px, py); x.lineTo(px + Math.cos(a) * l, py + Math.sin(a) * l); x.stroke(); }
  stain(x, S, S, { seed: seed + 1, scale: 8, color: [20, 16, 12], lo: 0.5, hi: 0.85, amt: 0.6 });
  grain(x, S, S, 10, seed);
  return pack(c, { rep, ns: 2, rb: 0.95, rk: 0.2 });
}

export function gravel({ seed = 14, rep = 2.5 } = {}) {
  const S = 512, [c, x] = cv(S), R = rng(seed);
  x.fillStyle = '#3a3630'; x.fillRect(0, 0, S, S);
  for (let k = 0; k < 5000; k++) { const px = R() * S, py = R() * S, r = 1.5 + R() * 4, v = 50 + R() * 70; wrap(S, S, px, py, r, r, (X, Y) => { x.beginPath(); x.ellipse(X, Y, r, r * (0.6 + R() * 0.4), R() * 3, 0, 7); x.fillStyle = `rgb(${v | 0},${(v * 0.96) | 0},${(v * 0.9) | 0})`; x.fill(); }); }
  stain(x, S, S, { seed: seed + 1, scale: 4, color: [15, 12, 8], lo: 0.4, hi: 0.85, amt: 0.6 });
  grain(x, S, S, 10, seed);
  return pack(c, { rep, ns: 3, rb: 0.9, rk: 0.3 });
}

export function carpet({ seed = 15, base = [92, 18, 24], trim = [150, 110, 50], rep = [1.6, 3.2] } = {}) {
  const W = 512, H = 1024, [c, x] = cv(W, H), R = rng(seed);
  x.fillStyle = `rgb(${base})`; x.fillRect(0, 0, W, H);
  const tr = `rgb(${trim})`, dk = `rgb(${base.map(v => v * 0.5 | 0)})`;
  x.fillStyle = dk; x.fillRect(0, 0, 56, H); x.fillRect(W - 56, 0, 56, H);
  x.fillStyle = tr; x.fillRect(20, 0, 5, H); x.fillRect(W - 25, 0, 5, H); x.fillRect(60, 0, 3, H); x.fillRect(W - 63, 0, 3, H);
  for (let y = 0; y < H; y += 32) { x.beginPath(); x.moveTo(38, y); x.lineTo(48, y + 16); x.lineTo(38, y + 32); x.lineTo(28, y + 16); x.closePath(); x.fillStyle = tr; x.fill(); x.beginPath(); x.moveTo(W - 38, y); x.lineTo(W - 28, y + 16); x.lineTo(W - 38, y + 32); x.lineTo(W - 48, y + 16); x.closePath(); x.fill(); }
  for (let y = 0; y < H; y += 256) {
    x.save(); x.translate(W / 2, y + 128);
    x.strokeStyle = tr; x.lineWidth = 4; x.beginPath(); x.moveTo(0, -110); x.lineTo(120, 0); x.lineTo(0, 110); x.lineTo(-120, 0); x.closePath(); x.stroke();
    x.fillStyle = dk; x.beginPath(); x.moveTo(0, -80); x.lineTo(86, 0); x.lineTo(0, 80); x.lineTo(-86, 0); x.closePath(); x.fill();
    x.fillStyle = tr; for (let k = 0; k < 8; k++) { x.rotate(Math.PI / 4); x.beginPath(); x.ellipse(0, -40, 8, 22, 0, 0, 7); x.fill(); }
    x.beginPath(); x.arc(0, 0, 12, 0, 7); x.fill();
    x.restore();
  }
  const f = field(256, { seed, scale: 4, oct: 4 });
  const wear = fieldCanvas(f, 256, v => [200, 170, 150, sm(0.45, 0.85, v) * 90]);
  x.save(); x.globalCompositeOperation = 'soft-light'; x.drawImage(wear, 0, 0, W, H); x.restore();
  const gw = x.createLinearGradient(0, 0, W, 0); gw.addColorStop(0, 'rgba(0,0,0,0)'); gw.addColorStop(0.5, 'rgba(180,150,130,0.16)'); gw.addColorStop(1, 'rgba(0,0,0,0)'); x.fillStyle = gw; x.fillRect(0, 0, W, H);
  stain(x, W, H, { seed: seed + 1, scale: 4, color: [10, 5, 3], lo: 0.5, hi: 0.9, amt: 0.5 });
  grain(x, W, H, 24, seed);
  return pack(c, { rep, ns: 1.5, rb: 0.98, rk: 0.1 });
}

export function cloth({ seed = 16, base = [214, 208, 194], rep = 1.2 } = {}) {
  const S = 512, [c, x] = cv(S), R = rng(seed);
  x.fillStyle = `rgb(${base})`; x.fillRect(0, 0, S, S);
  for (let i = 0; i < S; i += 3) { x.fillStyle = `rgba(0,0,0,${0.02 + R() * 0.03})`; x.fillRect(0, i, S, 1); x.fillRect(i, 0, 1, S); }
  stain(x, S, S, { seed: seed + 1, scale: 4, color: [120, 95, 60], lo: 0.5, hi: 0.9, amt: 0.4 });
  stain(x, S, S, { seed: seed + 2, scale: 8, color: [60, 55, 45], lo: 0.55, hi: 0.92, amt: 0.3 });
  grain(x, S, S, 10, seed);
  return pack(c, { rep, ns: 1, rb: 0.95, rk: 0.1 });
}

// ---------- paintings ----------
export function portrait(seed, kind = 'lady') {
  const W = 512, H = 640, [c, x] = cv(W, H), R = rng(seed);
  const bgc = [[58, 48, 34], [40, 46, 38], [52, 36, 32], [30, 34, 44]][Math.floor(R() * 4)];
  const bg = x.createRadialGradient(W * 0.45, H * 0.35, 20, W * 0.5, H * 0.45, W * 0.85);
  bg.addColorStop(0, `rgb(${bgc})`); bg.addColorStop(1, '#070605'); x.fillStyle = bg; x.fillRect(0, 0, W, H);
  stain(x, W, H, { seed: seed + 3, scale: 4, color: [0, 0, 0], lo: 0.4, hi: 0.9, amt: 0.4 });
  let eyes = null;
  const cx = W / 2 + (R() - 0.5) * 24, child = kind === 'child', fy = child ? 300 : 250, fr = child ? 64 : 66, fh = child ? 78 : 90;
  const eyeY = fy - fh * 0.12, eyeDX = fr * 0.42;
  if (kind === 'blank') {
    x.fillStyle = 'rgba(160,140,110,0.05)'; x.beginPath(); x.ellipse(cx, fy, fr, fh, 0, 0, 7); x.fill();
    x.beginPath(); x.moveTo(cx - 220, H); x.bezierCurveTo(cx - 200, fy + 170, cx - 100, fy + 120, cx, fy + 110); x.bezierCurveTo(cx + 100, fy + 120, cx + 200, fy + 170, cx + 220, H); x.fill();
  } else {
    const cloth = [[20, 20, 24], [44, 22, 26], [18, 34, 30], [32, 26, 20]][Math.floor(R() * 4)];
    x.fillStyle = `rgb(${cloth})`;
    x.beginPath(); x.moveTo(cx - 240, H); x.bezierCurveTo(cx - 225, fy + 170, cx - 120, fy + 120, cx - 40, fy + 105); x.lineTo(cx + 40, fy + 105); x.bezierCurveTo(cx + 120, fy + 120, cx + 225, fy + 170, cx + 240, H); x.closePath(); x.fill();
    const cg = x.createLinearGradient(cx - 200, 0, cx + 200, 0); cg.addColorStop(0, 'rgba(255,240,220,0.08)'); cg.addColorStop(0.5, 'rgba(0,0,0,0)'); cg.addColorStop(1, 'rgba(0,0,0,0.3)'); x.fillStyle = cg; x.fill();
    const sk = [[205, 186, 166], [196, 176, 158], [214, 196, 178]][Math.floor(R() * 3)];
    const skin = (k) => `rgb(${sk.map(v => Math.min(255, v * k) | 0)})`;
    x.fillStyle = skin(0.8); x.fillRect(cx - 26, fy + 40, 52, 80);
    if (kind === 'lady' || child) { x.fillStyle = 'rgba(230,224,210,0.85)'; for (let k = -5; k <= 5; k++) { x.beginPath(); x.arc(cx + k * 22, fy + 112 + Math.abs(k) * 4, 14, 0, Math.PI); x.fill(); } }
    else { x.fillStyle = '#e2dccf'; x.beginPath(); x.moveTo(cx - 34, fy + 102); x.lineTo(cx, fy + 170); x.lineTo(cx + 34, fy + 102); x.closePath(); x.fill(); x.fillStyle = '#111'; x.beginPath(); x.moveTo(cx - 12, fy + 118); x.lineTo(cx, fy + 150); x.lineTo(cx + 12, fy + 118); x.fill(); }
    const fg = x.createRadialGradient(cx - 18, fy - 22, 8, cx, fy, fh * 1.1); fg.addColorStop(0, skin(1.05)); fg.addColorStop(0.65, skin(0.88)); fg.addColorStop(1, skin(0.55));
    x.fillStyle = fg; x.beginPath(); x.ellipse(cx, fy, fr, fh, 0, 0, 7); x.fill();
    const hair = ['#140f0b', '#2a1a10', '#3b2214', '#0d0c0c'][Math.floor(R() * 4)]; x.fillStyle = hair;
    if (kind === 'lady' || kind === 'scratched') {
      x.beginPath(); x.ellipse(cx, fy - fh * 0.45, fr * 1.12, fh * 0.62, 0, Math.PI, 0); x.fill();
      x.beginPath(); x.moveTo(cx - fr * 1.1, fy - fh * 0.4); x.bezierCurveTo(cx - fr * 1.35, fy, cx - fr * 1.2, fy + fh * 0.6, cx - fr * 0.9, fy + fh * 0.7); x.lineTo(cx - fr * 0.85, fy - fh * 0.2); x.fill();
      x.beginPath(); x.moveTo(cx + fr * 1.1, fy - fh * 0.4); x.bezierCurveTo(cx + fr * 1.35, fy, cx + fr * 1.2, fy + fh * 0.6, cx + fr * 0.9, fy + fh * 0.7); x.lineTo(cx + fr * 0.85, fy - fh * 0.2); x.fill();
      x.beginPath(); x.arc(cx, fy - fh * 1.05, 40, 0, 7); x.fill();
      x.strokeStyle = 'rgba(255,230,200,0.08)'; x.lineWidth = 2; x.beginPath(); x.moveTo(cx, fy - fh * 1.05); x.lineTo(cx, fy - fh * 0.6); x.stroke();
    } else if (child) {
      for (let k = 0; k < 26; k++) { const a = Math.PI + (k / 25) * Math.PI, rr = fr * 1.05; x.beginPath(); x.arc(cx + Math.cos(a) * rr, fy - fh * 0.2 + Math.sin(a) * fh * 0.95, 16 + R() * 6, 0, 7); x.fill(); }
    } else {
      x.beginPath(); x.ellipse(cx, fy - fh * 0.5, fr * 1.06, fh * 0.55, 0, Math.PI * 1.05, -0.05); x.fill();
      x.fillRect(cx - fr * 1.02, fy - fh * 0.5, 14, fh * 0.7); x.fillRect(cx + fr * 1.02 - 14, fy - fh * 0.5, 14, fh * 0.7);
      if (R() < 0.6) { x.globalAlpha = 0.85; x.beginPath(); x.ellipse(cx, fy + fh * 0.55, fr * 0.8, fh * 0.45, 0, 0, Math.PI); x.fill(); x.globalAlpha = 1; }
    }
    for (const s of [-1, 1]) { const g = x.createRadialGradient(cx + s * eyeDX, eyeY, 2, cx + s * eyeDX, eyeY, 26); g.addColorStop(0, 'rgba(40,20,15,0.5)'); g.addColorStop(1, 'rgba(40,20,15,0)'); x.fillStyle = g; x.fillRect(cx + s * eyeDX - 30, eyeY - 30, 60, 60); }
    const track = kind !== 'scratched' && R() < 0.75;
    for (const s of [-1, 1]) {
      x.fillStyle = '#d6cdbb'; x.beginPath(); x.ellipse(cx + s * eyeDX, eyeY, 13, 6, 0, 0, 7); x.fill();
      if (!track) { x.fillStyle = '#1a120c'; x.beginPath(); x.arc(cx + s * eyeDX, eyeY, 5, 0, 7); x.fill(); }
      x.strokeStyle = 'rgba(30,18,12,0.85)'; x.lineWidth = 3; x.beginPath(); x.ellipse(cx + s * eyeDX, eyeY, 14, 7, 0, Math.PI * 1.05, -0.05); x.stroke();
      x.lineWidth = 4; x.strokeStyle = hair; x.beginPath(); x.moveTo(cx + s * (eyeDX - 16), eyeY - 18); x.quadraticCurveTo(cx + s * eyeDX, eyeY - 26, cx + s * (eyeDX + 18), eyeY - 17); x.stroke();
    }
    if (track) eyes = [[(cx - eyeDX) / W, 1 - eyeY / H], [(cx + eyeDX) / W, 1 - eyeY / H]];
    x.strokeStyle = 'rgba(90,50,40,0.35)'; x.lineWidth = 3; x.beginPath(); x.moveTo(cx - 4, eyeY + 8); x.quadraticCurveTo(cx - 10, fy + fh * 0.2, cx - 2, fy + fh * 0.25); x.stroke();
    x.fillStyle = 'rgba(70,30,25,0.5)'; x.beginPath(); x.ellipse(cx - 8, fy + fh * 0.27, 4, 2.5, 0, 0, 7); x.fill(); x.beginPath(); x.ellipse(cx + 8, fy + fh * 0.27, 4, 2.5, 0, 0, 7); x.fill();
    x.strokeStyle = 'rgba(110,40,40,0.85)'; x.lineWidth = 3.5; x.beginPath(); x.moveTo(cx - 17, fy + fh * 0.46); x.quadraticCurveTo(cx, fy + fh * 0.43, cx + 17, fy + fh * 0.47); x.stroke();
    if (kind === 'scratched') {
      for (let k = 0; k < 46; k++) { x.strokeStyle = `rgba(${200 + R() * 30 | 0},${180 + R() * 20 | 0},${150 + R() * 20 | 0},${0.6 + R() * 0.4})`; x.lineWidth = 1.5 + R() * 5; x.beginPath(); let px = cx + (R() - 0.5) * fr * 1.6, py = fy + (R() - 0.5) * fh * 1.6; x.moveTo(px, py); for (let s = 0; s < 4; s++) { px += (R() - 0.5) * 90; py += (R() - 0.5) * 60; x.lineTo(px, py); } x.stroke(); }
    }
  }
  x.save(); x.globalCompositeOperation = 'multiply'; x.fillStyle = 'rgba(160,115,50,0.45)'; x.fillRect(0, 0, W, H); x.restore();
  for (let k = 0; k < 1100; k++) { let px = R() * W, py = R() * H; x.beginPath(); x.moveTo(px, py); for (let s = 0; s < 3; s++) { px += (R() - 0.5) * 14; py += (R() - 0.5) * 14; x.lineTo(px, py); } x.strokeStyle = 'rgba(0,0,0,0.16)'; x.lineWidth = 0.7; x.stroke(); }
  const vg = x.createRadialGradient(W / 2, H / 2, W * 0.3, W / 2, H / 2, W * 0.75); vg.addColorStop(0, 'rgba(0,0,0,0)'); vg.addColorStop(1, 'rgba(0,0,0,0.6)'); x.fillStyle = vg; x.fillRect(0, 0, W, H);
  grain(x, W, H, 12, seed);
  return { map: tex(c, { rep: 1 }), normal: normalMap(c, 1.2, 1), eyes };
}

function crayon(x, R, pts, col, w) {
  for (let k = 0; k < 3; k++) {
    x.beginPath(); pts.forEach(([px, py], i) => { const jx = px + (R() - 0.5) * 3, jy = py + (R() - 0.5) * 3; i ? x.lineTo(jx, jy) : x.moveTo(jx, jy); });
    x.strokeStyle = col; x.globalAlpha = 0.5; x.lineWidth = w * (0.7 + R() * 0.5); x.lineCap = 'round'; x.lineJoin = 'round'; x.stroke();
  }
  x.globalAlpha = 1;
}
function kidText(x, R, s, X, Y, size, col) {
  x.font = `bold ${size}px "Comic Sans MS","Chalkboard SE","Marker Felt",cursive`; let px = X;
  for (const ch of s) { for (let k = 0; k < 3; k++) { x.save(); x.translate(px + (R() - 0.5) * 2, Y + (R() - 0.5) * 6); x.rotate((R() - 0.5) * 0.3); x.globalAlpha = 0.45; x.fillStyle = col; x.fillText(ch, 0, 0); x.restore(); } px += size * (ch === ' ' ? 0.45 : 0.72); }
  x.globalAlpha = 1;
}
const circ = (cx, cy, r, n = 20) => Array.from({ length: n + 1 }, (_, i) => [cx + Math.cos(i / n * 6.283) * r, cy + Math.sin(i / n * 6.283) * r]);

export function drawing(seed, kind = 0) {
  const W = 512, H = 400, [c, x] = cv(W, H), R = rng(seed);
  x.fillStyle = '#e6ddc6'; x.fillRect(0, 0, W, H);
  stain(x, W, H, { seed: seed + 1, scale: 4, color: [150, 110, 60], lo: 0.5, hi: 0.95, amt: 0.5 });
  if (kind === 0) {
    crayon(x, R, circ(420, 70, 34), '#e0a020', 6); for (let k = 0; k < 10; k++) { const a = k / 10 * 6.283; crayon(x, R, [[420 + Math.cos(a) * 44, 70 + Math.sin(a) * 44], [420 + Math.cos(a) * 66, 70 + Math.sin(a) * 66]], '#e0a020', 4); }
    crayon(x, R, [[90, 330], [90, 200], [250, 200], [250, 330], [90, 330]], '#7a4a2a', 6); crayon(x, R, [[75, 205], [170, 120], [265, 205]], '#a02a20', 7);
    crayon(x, R, [[150, 330], [150, 270], [190, 270], [190, 330]], '#3a2a1a', 5); crayon(x, R, [[110, 225], [140, 225], [140, 255], [110, 255], [110, 225]], '#d8b020', 5); crayon(x, R, [[205, 225], [235, 225], [235, 255], [205, 255], [205, 225]], '#d8b020', 5);
    const fig = (fx, s, col) => { crayon(x, R, circ(fx, 300 - 70 * s, 14 * s), col, 4); crayon(x, R, [[fx, 300 - 56 * s], [fx, 300 - 20 * s]], col, 4); crayon(x, R, [[fx, 300 - 20 * s], [fx - 12 * s, 330]], col, 4); crayon(x, R, [[fx, 300 - 20 * s], [fx + 12 * s, 330]], col, 4); crayon(x, R, [[fx - 18 * s, 300 - 46 * s], [fx + 18 * s, 300 - 46 * s]], col, 4); };
    fig(330, 1.25, '#2a4a8a'); fig(385, 0.85, '#b03060');
    crayon(x, R, [[352, 249], [370, 262]], '#555', 3);
    crayon(x, R, [[318, 170], [330, 160], [342, 170], [330, 186], [318, 170]], '#c02030', 4);
    kidText(x, R, 'ELINOR', 300, 380, 30, '#b03060');
  } else if (kind === 1) {
    kidText(x, R, 'COME HOME', 70, 110, 52, '#2a4a8a'); kidText(x, R, 'SOON', 160, 190, 52, '#2a4a8a');
    for (let k = 0; k < 5; k++) { const fx = 70 + k * 90; crayon(x, R, [[fx, 380], [fx + 4, 300]], '#3a7a3a', 4); crayon(x, R, circ(fx + 4, 290, 14, 10), ['#c03040', '#d0a020', '#8040a0'][k % 3], 6); }
    crayon(x, R, [[330, 215], [345, 200], [360, 215], [345, 236], [330, 215]], '#c02030', 4); crayon(x, R, [[380, 230], [392, 219], [404, 230], [392, 246], [380, 230]], '#c02030', 4);
  } else {
    crayon(x, R, [[150, 360], [150, 140], [360, 140], [360, 360], [150, 360]], '#5a3a2a', 7); crayon(x, R, [[255, 140], [255, 360]], '#5a3a2a', 5); crayon(x, R, [[150, 250], [360, 250]], '#5a3a2a', 5);
    for (let k = 0; k < 26; k++) { const sx = 160 + R() * 190, sy = 150 + R() * 200; crayon(x, R, [[sx - 6, sy], [sx + 6, sy]], '#5a7ab0', 2); crayon(x, R, [[sx, sy - 6], [sx, sy + 6]], '#5a7ab0', 2); }
    crayon(x, R, [[430, 370], [430, 300], [450, 300], [450, 370], [430, 370]], '#e8e0c0', 8); crayon(x, R, [[440, 300], [434, 280], [440, 262], [447, 282], [440, 300]], '#e08020', 6);
    kidText(x, R, 'WAITING', 40, 70, 40, '#5a3a2a');
  }
  grain(x, W, H, 10, seed);
  return tex(c, { rep: 1 });
}

export async function letter() {
  try { await Promise.race([document.fonts.load('34px "La Belle Aurore"'), new Promise(r => setTimeout(r, 2500))]); } catch (e) { /* fallback font */ }
  const W = 512, H = 680, [c, x] = cv(W, H);
  x.fillStyle = '#e8dec6'; x.fillRect(0, 0, W, H);
  stain(x, W, H, { seed: 41, scale: 4, color: [150, 100, 40], lo: 0.5, hi: 0.95, amt: 0.5 });
  for (const fy of [H / 3, H * 2 / 3]) { x.fillStyle = 'rgba(0,0,0,0.12)'; x.fillRect(0, fy, W, 2); x.fillStyle = 'rgba(255,255,255,0.3)'; x.fillRect(0, fy + 2, W, 2); }
  const vg = x.createRadialGradient(W / 2, H / 2, W * 0.35, W / 2, H / 2, W * 0.8); vg.addColorStop(0, 'rgba(0,0,0,0)'); vg.addColorStop(1, 'rgba(80,50,20,0.45)'); x.fillStyle = vg; x.fillRect(0, 0, W, H);
  const lines = ['My dearest,', '', 'If you are still here, I waited', 'for you by the window until', 'the candle went out.', 'Then I grew up, and grew old,', 'and I forgave you a long', 'time ago.', '', 'Go where it is warm.', 'I will meet you there.', '', '          Your Elinor'];
  x.fillStyle = 'rgba(38,30,62,0.88)'; x.font = '30px "La Belle Aurore", "Brush Script MT", cursive';
  lines.forEach((l, i) => { x.save(); x.translate(44, 76 + i * 44); x.rotate(-0.012 + Math.sin(i) * 0.006); x.fillText(l, 0, 0); x.restore(); });
  grain(x, W, H, 8, 3);
  return tex(c, { rep: 1 });
}

export function stained(seed = 21) {
  const W = 512, H = 800, [c, x] = cv(W, H), R = rng(seed);
  x.fillStyle = '#050403'; x.fillRect(0, 0, W, H);
  const pal = [[30, 60, 170], [150, 25, 40], [200, 140, 40], [30, 110, 70], [90, 40, 140], [40, 90, 180]];
  const col = (i, k = 1) => `rgb(${pal[i % pal.length].map(v => Math.min(255, v * k) | 0)})`;
  const cy = 250, rr = 220;
  for (let k = 0; k < 16; k++) { const a0 = k / 16 * 6.283, a1 = (k + 1) / 16 * 6.283; x.beginPath(); x.moveTo(W / 2 + Math.cos(a0) * 70, cy + Math.sin(a0) * 70); x.arc(W / 2, cy, rr - 6, a0 + 0.02, a1 - 0.02); x.lineTo(W / 2 + Math.cos(a1) * 70, cy + Math.sin(a1) * 70); x.closePath(); x.fillStyle = col(k % 2 ? 0 : 1, 0.8 + R() * 0.5); x.fill(); }
  for (let k = 0; k < 8; k++) { const a = k / 8 * 6.283; x.beginPath(); x.arc(W / 2 + Math.cos(a) * 150, cy + Math.sin(a) * 150, 26, 0, 7); x.fillStyle = col(2, 1.1); x.fill(); }
  x.beginPath(); x.arc(W / 2, cy, 62, 0, 7); x.fillStyle = '#e8d8a8'; x.fill();
  x.fillStyle = '#f4ecd6'; x.beginPath(); x.ellipse(W / 2, cy, 18, 30, 0, 0, 7); x.fill(); x.beginPath(); x.moveTo(W / 2, cy - 8); x.quadraticCurveTo(W / 2 - 50, cy - 40, W / 2 - 54, cy + 4); x.quadraticCurveTo(W / 2 - 30, cy - 6, W / 2, cy + 6); x.fill(); x.beginPath(); x.moveTo(W / 2, cy - 8); x.quadraticCurveTo(W / 2 + 50, cy - 40, W / 2 + 54, cy + 4); x.quadraticCurveTo(W / 2 + 30, cy - 6, W / 2, cy + 6); x.fill();
  const dw = 64, dh = 90;
  for (let j = 0; j < 6; j++) for (let i = -1; i < 9; i++) { const px = i * dw + (j & 1) * dw / 2, py = 480 + j * dh / 2; x.beginPath(); x.moveTo(px, py - dh / 2 + 4); x.lineTo(px + dw / 2 - 4, py); x.lineTo(px, py + dh / 2 - 4); x.lineTo(px - dw / 2 + 4, py); x.closePath(); x.fillStyle = col(Math.floor(R() * 6), 0.7 + R() * 0.6); x.fill(); }
  const f = field(256, { seed, scale: 8, oct: 4 }); const mot = fieldCanvas(f, 256, v => [0, 0, 0, sm(0.3, 0.9, v) * 140]);
  x.drawImage(mot, 0, 0, W, H);
  grain(x, W, H, 20, seed);
  return tex(c, { rep: 1 });
}

export function cobweb(seed = 31) {
  const S = 256, [c, x] = cv(S), R = rng(seed);
  x.strokeStyle = 'rgba(230,230,225,0.55)'; x.lineWidth = 0.8;
  const spokes = Array.from({ length: 9 }, (_, i) => i / 8 * Math.PI / 2 + (R() - 0.5) * 0.08);
  for (const a of spokes) { x.beginPath(); x.moveTo(0, 0); x.lineTo(Math.cos(a) * S * 1.1, Math.sin(a) * S * 1.1); x.stroke(); }
  for (let r = 14; r < S; r += 10 + R() * 8) { x.beginPath(); spokes.forEach((a, i) => { const rr = r * (0.95 + R() * 0.1), px = Math.cos(a) * rr, py = Math.sin(a) * rr; if (!i) x.moveTo(px, py); else { const pa = (a + spokes[i - 1]) / 2; x.quadraticCurveTo(Math.cos(pa) * rr * 0.9, Math.sin(pa) * rr * 0.9, px, py); } }); x.globalAlpha = 0.3 + R() * 0.4; x.stroke(); }
  x.globalAlpha = 1;
  const t = tex(c, { rep: 1 }); t.wrapS = t.wrapT = THREE.ClampToEdgeWrapping; return t;
}

export function tuft(seed = 32) {
  const W = 128, H = 256, [c, x] = cv(W, H), R = rng(seed);
  for (let k = 0; k < 26; k++) { const bx = W / 2 + (R() - 0.5) * 40, tx = bx + (R() - 0.5) * 110, ty = 10 + R() * 120, t = R(); x.beginPath(); x.moveTo(bx - 2, H); x.quadraticCurveTo(bx + (tx - bx) * 0.3, ty + 80, tx, ty); x.quadraticCurveTo(bx + (tx - bx) * 0.3 + 3, ty + 80, bx + 2, H); x.fillStyle = `rgb(${[90 + t * 70, 85 + t * 55, 50 + t * 25].map(v => v | 0)})`; x.fill(); }
  const tt = tex(c, { rep: 1 }); tt.wrapS = tt.wrapT = THREE.ClampToEdgeWrapping; return tt;
}

export function leaf(seed = 33) {
  const S = 128, [c, x] = cv(S), R = rng(seed);
  for (let k = 0; k < 4; k++) { const ox = (k % 2) * 64 + 32, oy = Math.floor(k / 2) * 64 + 32, t = R(); x.save(); x.translate(ox, oy); x.rotate(R() * 6); x.beginPath(); x.moveTo(0, -26); x.bezierCurveTo(18, -14, 16, 14, 0, 26); x.bezierCurveTo(-16, 14, -18, -14, 0, -26); x.fillStyle = `rgb(${[110 + t * 60, 60 + t * 30, 20 + t * 10].map(v => v | 0)})`; x.fill(); x.strokeStyle = 'rgba(40,20,5,0.6)'; x.lineWidth = 1.2; x.beginPath(); x.moveTo(0, -24); x.lineTo(0, 28); x.stroke(); x.restore(); }
  return tex(c, { rep: 1 });
}

export function clockFace() {
  const S = 256, [c, x] = cv(S);
  x.fillStyle = '#5a4520'; x.fillRect(0, 0, S, S);
  x.beginPath(); x.arc(128, 128, 120, 0, 7); x.fillStyle = '#d9ceb0'; x.fill(); x.lineWidth = 6; x.strokeStyle = '#8a6a30'; x.stroke();
  x.fillStyle = '#1a1410'; x.font = '22px "IM Fell English", Georgia, serif'; x.textAlign = 'center'; x.textBaseline = 'middle';
  ['XII', 'I', 'II', 'III', 'IIII', 'V', 'VI', 'VII', 'VIII', 'IX', 'X', 'XI'].forEach((n, i) => { const a = i / 12 * 6.283 - Math.PI / 2; x.fillText(n, 128 + Math.cos(a) * 94, 128 + Math.sin(a) * 94); });
  const hand = (a, l, w) => { x.save(); x.translate(128, 128); x.rotate(a); x.fillStyle = '#111'; x.fillRect(-w / 2, -l, w, l + 10); x.restore(); };
  hand((3 + 7 / 60) / 12 * 6.283, 55, 6); hand(7 / 60 * 6.283, 85, 3.5);
  stain(x, S, S, { seed: 51, scale: 4, color: [80, 50, 20], lo: 0.5, hi: 0.9, amt: 0.5 });
  const t = tex(c, { rep: 1 }); return t;
}

export function quilt(seed = 34) {
  const S = 512, [c, x] = cv(S), R = rng(seed), n = 8, s = S / n;
  const cols = ['#a8706a', '#8a9a7a', '#d8ccb0', '#6a7a98', '#b89a6a', '#7a5a6a'];
  for (let j = 0; j < n; j++) for (let i = 0; i < n; i++) { x.fillStyle = cols[Math.floor(R() * cols.length)]; x.fillRect(i * s, j * s, s, s); if (R() < 0.4) { x.fillStyle = 'rgba(255,255,255,0.15)'; x.beginPath(); x.moveTo(i * s, j * s); x.lineTo(i * s + s, j * s + s); x.lineTo(i * s, j * s + s); x.fill(); } }
  x.setLineDash([6, 5]); x.strokeStyle = 'rgba(40,30,20,0.5)'; x.lineWidth = 1.5; for (let i = 0; i <= n; i++) { x.beginPath(); x.moveTo(i * s + 4, 0); x.lineTo(i * s + 4, S); x.stroke(); x.beginPath(); x.moveTo(0, i * s + 4); x.lineTo(S, i * s + 4); x.stroke(); }
  x.setLineDash([]);
  stain(x, S, S, { seed: seed + 1, scale: 4, color: [60, 50, 40], lo: 0.4, hi: 0.9, amt: 0.6 });
  grain(x, S, S, 14, seed);
  return pack(c, { rep: 1, ns: 1.5, rb: 0.95, rk: 0.1 });
}

export function sheetMusic(seed = 35) {
  const W = 256, H = 340, [c, x] = cv(W, H), R = rng(seed);
  x.fillStyle = '#e2d8bd'; x.fillRect(0, 0, W, H);
  for (let s = 0; s < 8; s++) { const y0 = 30 + s * 38; x.strokeStyle = 'rgba(30,25,20,0.7)'; x.lineWidth = 0.8; for (let l = 0; l < 5; l++) { x.beginPath(); x.moveTo(16, y0 + l * 4); x.lineTo(W - 16, y0 + l * 4); x.stroke(); } for (let n = 0; n < 12; n++) { const nx = 30 + n * 17 + R() * 4, ny = y0 - 4 + Math.floor(R() * 9) * 2; x.fillStyle = '#1a1612'; x.beginPath(); x.ellipse(nx, ny, 2.8, 2, -0.4, 0, 7); x.fill(); x.fillRect(nx + 2, ny - 13, 0.9, 13); } }
  stain(x, W, H, { seed: seed + 1, scale: 4, color: [140, 100, 50], lo: 0.5, hi: 0.95, amt: 0.6 });
  return tex(c, { rep: 1 });
}

export function blockFace(ch, bg) {
  const S = 128, [c, x] = cv(S);
  x.fillStyle = bg; x.fillRect(0, 0, S, S); x.strokeStyle = 'rgba(0,0,0,0.35)'; x.lineWidth = 8; x.strokeRect(6, 6, S - 12, S - 12);
  x.fillStyle = '#f0e6cc'; x.font = 'bold 80px Georgia, serif'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText(ch, S / 2, S / 2 + 4);
  grain(x, S, S, 14, ch.charCodeAt(0));
  return tex(c, { rep: 1 });
}

export function dapple(seed = 36) {
  const S = 512, [c, x] = cv(S), R = rng(seed);
  x.fillStyle = '#d8ccb4'; x.fillRect(0, 0, S, S);
  for (let k = 0; k < 120; k++) { const px = R() * S, py = R() * S, r = 6 + R() * 18; wrap(S, S, px, py, r, r, (X, Y) => { x.beginPath(); x.arc(X, Y, r, 0, 7); x.fillStyle = `rgba(90,80,70,${0.25 + R() * 0.3})`; x.fill(); }); }
  stain(x, S, S, { seed: seed + 1, scale: 4, color: [70, 50, 30], lo: 0.45, hi: 0.9, amt: 0.6 });
  grain(x, S, S, 10, seed);
  return pack(c, { rep: 0.6, ns: 1, rb: 0.55, rk: 0.3 });
}
