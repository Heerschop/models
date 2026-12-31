// Procedural textures. Everything the film needs is drawn here at load time,
// so the experience has no external image assets.
import * as THREE from 'three';
import { rng } from './util.js';

function finish(tex, { repeat = true, srgb = false, aniso = 8 } = {}) {
  if (repeat) tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
  tex.anisotropy = aniso;
  tex.colorSpace = srgb ? THREE.SRGBColorSpace : THREE.NoColorSpace;
  tex.generateMipmaps = true;
  tex.minFilter = THREE.LinearMipmapLinearFilter;
  tex.magFilter = THREE.LinearFilter;
  tex.needsUpdate = true;
  return tex;
}

// ---------------------------------------------------------------------------
// Tileable multi-channel noise.
// R: low frequency fbm, G: high frequency fbm, B: cellular crack edges,
// A: mid frequency fbm (used for streaks and puddles).
export function createNoiseTexture(size = 256) {
  const data = new Uint8Array(size * size * 4);
  const r = rng(7);
  const P = 64;
  const lattice = new Float32Array(P * P);
  for (let i = 0; i < lattice.length; i++) lattice[i] = r();

  const vnoise = (x, y, period) => {
    const xi = Math.floor(x), yi = Math.floor(y);
    const xf = x - xi, yf = y - yi;
    const u = xf * xf * (3 - 2 * xf), v = yf * yf * (3 - 2 * yf);
    const m = (a) => ((a % period) + period) % period;
    const x0 = m(xi), x1 = m(xi + 1), y0 = m(yi), y1 = m(yi + 1);
    const g = (a, b) => lattice[(b % P) * P + (a % P)];
    const a = g(x0, y0), b = g(x1, y0), c = g(x0, y1), d = g(x1, y1);
    return a + (b - a) * u + (c - a) * v + (a - b - c + d) * u * v;
  };
  const fbm = (x, y, basePeriod, oct) => {
    let s = 0, amp = 0.5, norm = 0, per = basePeriod;
    for (let o = 0; o < oct; o++) {
      s += vnoise((x * per) / size, (y * per) / size, per) * amp;
      norm += amp;
      amp *= 0.5;
      per *= 2;
    }
    return s / norm;
  };

  // Cellular points for cracks.
  const C = 10;
  const pts = [];
  for (let j = 0; j < C; j++) for (let i = 0; i < C; i++) pts.push([(i + r()) / C, (j + r()) / C]);

  for (let y = 0; y < size; y++) {
    for (let x = 0; x < size; x++) {
      const o = (y * size + x) * 4;
      data[o] = fbm(x, y, 4, 5) * 255;
      data[o + 1] = fbm(x + 31, y + 17, 16, 4) * 255;
      // Worley F2-F1
      const u = x / size, v = y / size;
      const ci = Math.floor(u * C), cj = Math.floor(v * C);
      let f1 = 9, f2 = 9;
      for (let dj = -1; dj <= 1; dj++) {
        for (let di = -1; di <= 1; di++) {
          let ii = ci + di, jj = cj + dj, ox = 0, oy = 0;
          if (ii < 0) { ii += C; ox = -1; } else if (ii >= C) { ii -= C; ox = 1; }
          if (jj < 0) { jj += C; oy = -1; } else if (jj >= C) { jj -= C; oy = 1; }
          const p = pts[jj * C + ii];
          const dx = p[0] + ox - u, dy = p[1] + oy - v;
          const d = Math.sqrt(dx * dx + dy * dy);
          if (d < f1) { f2 = f1; f1 = d; } else if (d < f2) f2 = d;
        }
      }
      data[o + 2] = Math.min(255, (f2 - f1) * C * 255);
      data[o + 3] = fbm(x + 77, y + 5, 8, 4) * 255;
    }
  }
  const tex = new THREE.DataTexture(data, size, size, THREE.RGBAFormat);
  return finish(tex);
}

// ---------------------------------------------------------------------------
// Neon sign atlas. Black background so signs can be drawn additively.
export const SIGN_SLOTS = { h: [], v: [] };

export function createSignAtlas() {
  const W = 2048, H = 1024;
  const cv = document.createElement('canvas');
  cv.width = W; cv.height = H;
  const g = cv.getContext('2d');
  g.fillStyle = '#000';
  g.fillRect(0, 0, W, H);

  const neon = (draw, color, blur = 22) => {
    g.save();
    g.shadowColor = color;
    g.strokeStyle = color;
    g.fillStyle = color;
    g.shadowBlur = blur * 1.6;
    draw('glow');
    g.shadowBlur = blur * 0.6;
    draw('glow');
    g.shadowBlur = 0;
    g.strokeStyle = '#fff';
    g.fillStyle = '#fff';
    g.globalAlpha = 0.85;
    draw('core');
    g.restore();
  };

  const font = (px, w = 600) => `${w} ${px}px "Jost", "Futura", "Avenir Next", "Segoe UI", sans-serif`;

  const horizontals = [
    { t: 'NOODLES', c: '#29e6ff' },
    { t: 'OPEN 24H', c: '#ffb347' },
    { t: 'PHARMACY', c: '#38ff8b', cross: true },
    { t: 'LUMEN', c: '#bcd4ff' },
    { t: 'KAIRO', c: '#ff3b4e' },
    { t: 'ARCADE', c: '#b56bff' },
    { t: 'REPAIR', c: '#ffd23f' },
    { t: 'CINEMA', c: '#ff8a3d' },
    { t: 'BAR', c: '#ff2d6f', heart: true },
    { t: 'SYNTH·LAB', c: '#3dfff0' },
    { t: 'MOTEL', c: '#ff5ad1' },
    { t: 'NO VACANCY', c: '#ff4040' },
  ];
  horizontals.forEach((s, i) => {
    const col = i % 4, row = Math.floor(i / 4);
    const x = col * 512, y = row * 128;
    SIGN_SLOTS.h.push({ name: s.t, color: s.c, uv: [x / W, 1 - (y + 128) / H, (x + 512) / W, 1 - y / H] });
    g.save();
    g.beginPath();
    g.rect(x, y, 512, 128);
    g.clip();
    // tube frame
    neon((pass) => {
      g.lineWidth = pass === 'glow' ? 5 : 2;
      g.beginPath();
      g.roundRect(x + 14, y + 14, 484, 100, 18);
      g.stroke();
    }, s.c, 14);
    const hasIcon = s.cross || s.heart;
    const tx = hasIcon ? x + 290 : x + 256;
    neon((pass) => {
      g.font = font(s.t.length > 7 ? 54 : 66);
      g.textAlign = 'center';
      g.textBaseline = 'middle';
      g.lineWidth = pass === 'glow' ? 7 : 2.5;
      g.strokeText(s.t, tx, y + 66);
    }, s.c);
    if (s.cross) {
      neon((pass) => {
        g.lineWidth = pass === 'glow' ? 8 : 3;
        const cx = x + 72, cy = y + 64;
        g.beginPath();
        g.moveTo(cx - 12, cy - 34); g.lineTo(cx + 12, cy - 34); g.lineTo(cx + 12, cy - 12);
        g.lineTo(cx + 34, cy - 12); g.lineTo(cx + 34, cy + 12); g.lineTo(cx + 12, cy + 12);
        g.lineTo(cx + 12, cy + 34); g.lineTo(cx - 12, cy + 34); g.lineTo(cx - 12, cy + 12);
        g.lineTo(cx - 34, cy + 12); g.lineTo(cx - 34, cy - 12); g.lineTo(cx - 12, cy - 12);
        g.closePath();
        g.stroke();
      }, s.c);
    }
    if (s.heart) {
      neon((pass) => {
        g.lineWidth = pass === 'glow' ? 8 : 3;
        const cx = x + 80, cy = y + 70;
        g.beginPath();
        g.moveTo(cx, cy + 30);
        g.bezierCurveTo(cx - 50, cy - 5, cx - 25, cy - 45, cx, cy - 18);
        g.bezierCurveTo(cx + 25, cy - 45, cx + 50, cy - 5, cx, cy + 30);
        g.stroke();
      }, s.c);
    }
    g.restore();
  });

  // Vertical signs: stacked letters or invented glyphs.
  const r = rng(99);
  const verticals = [
    { t: 'HOTEL', c: '#ff4fb8' },
    { g: 4, c: '#2df3ff' },
    { t: 'BAR', c: '#ff3355' },
    { g: 5, c: '#ffcf3d' },
    { t: 'LIVE', c: '#7dff6a' },
    { g: 4, c: '#c58bff' },
    { t: 'CAFE', c: '#ffa040' },
    { g: 3, c: '#ff5a5a' },
    { t: 'TECH', c: '#56b7ff' },
    { g: 5, c: '#ff7ae0' },
  ];
  verticals.forEach((s, i) => {
    const x = (i % 16) * 128, y = 512;
    SIGN_SLOTS.v.push({ name: s.t || 'glyph', color: s.c, uv: [x / W, 0, (x + 128) / W, 1 - y / H] });
    g.save();
    g.beginPath();
    g.rect(x, y, 128, 512);
    g.clip();
    neon((pass) => {
      g.lineWidth = pass === 'glow' ? 5 : 2;
      g.beginPath();
      g.roundRect(x + 10, y + 10, 108, 492, 14);
      g.stroke();
    }, s.c, 12);
    if (s.t) {
      const n = s.t.length;
      const step = 460 / n;
      neon((pass) => {
        g.font = font(Math.min(80, step * 0.82));
        g.textAlign = 'center';
        g.textBaseline = 'middle';
        g.lineWidth = pass === 'glow' ? 7 : 2.5;
        for (let k = 0; k < n; k++) g.strokeText(s.t[k], x + 64, y + 36 + step * (k + 0.5));
      }, s.c);
    } else {
      // An invented script: a few strokes per glyph. Re-seeded on every pass
      // so the glow and the bright core trace the same strokes.
      const seed = Math.floor(r() * 1e6);
      neon((pass) => {
        g.lineWidth = pass === 'glow' ? 7 : 2.5;
        const rr = rng(seed);
        for (let k = 0; k < s.g; k++) {
          const cy = y + 40 + (430 / s.g) * (k + 0.5);
          const strokes = 2 + Math.floor(rr() * 3);
          g.beginPath();
          for (let q = 0; q < strokes; q++) {
            const a = [rr(), rr(), rr(), rr()].map((v) => (v - 0.5) * 70);
            g.moveTo(x + 64 + a[0], cy + a[1]);
            g.lineTo(x + 64 + a[2], cy + a[3]);
          }
          g.stroke();
        }
      }, s.c);
    }
    g.restore();
  });

  const tex = new THREE.CanvasTexture(cv);
  return finish(tex, { repeat: false, srgb: true });
}

// ---------------------------------------------------------------------------
// Foliage cards with alpha.
export function createLeafTexture() {
  const S = 256;
  const cv = document.createElement('canvas');
  cv.width = cv.height = S;
  const g = cv.getContext('2d');
  const r = rng(3);
  for (let i = 0; i < 26; i++) {
    const x = 30 + r() * (S - 60), y = 30 + r() * (S - 60);
    const len = 22 + r() * 26, wid = len * (0.45 + r() * 0.2);
    const ang = r() * Math.PI * 2;
    const h = 95 + r() * 30, s = 35 + r() * 25, l = 22 + r() * 22;
    g.save();
    g.translate(x, y);
    g.rotate(ang);
    const grad = g.createLinearGradient(0, -wid, 0, wid);
    grad.addColorStop(0, `hsl(${h},${s}%,${l + 8}%)`);
    grad.addColorStop(1, `hsl(${h + 8},${s}%,${l - 6}%)`);
    g.fillStyle = grad;
    g.beginPath();
    g.moveTo(-len * 0.5, 0);
    g.quadraticCurveTo(0, -wid, len * 0.5, 0);
    g.quadraticCurveTo(0, wid, -len * 0.5, 0);
    g.fill();
    g.strokeStyle = `hsla(${h},30%,${l + 18}%,0.6)`;
    g.lineWidth = 1;
    g.beginPath();
    g.moveTo(-len * 0.5, 0);
    g.lineTo(len * 0.5, 0);
    g.stroke();
    g.restore();
  }
  return finish(new THREE.CanvasTexture(cv), { repeat: false, srgb: true });
}

export function createGrassTexture() {
  const W = 128, H = 256;
  const cv = document.createElement('canvas');
  cv.width = W; cv.height = H;
  const g = cv.getContext('2d');
  const r = rng(11);
  for (let i = 0; i < 46; i++) {
    const x = 10 + r() * (W - 20);
    const h = H * (0.35 + r() * 0.62);
    const bend = (r() - 0.5) * 40;
    const w = 2 + r() * 3.5;
    const hue = 70 + r() * 45, l = 18 + r() * 22;
    const grad = g.createLinearGradient(0, H, 0, H - h);
    grad.addColorStop(0, `hsl(${hue},30%,${l * 0.5}%)`);
    grad.addColorStop(1, `hsl(${hue - 10},40%,${l + 12}%)`);
    g.fillStyle = grad;
    g.beginPath();
    g.moveTo(x - w, H);
    g.quadraticCurveTo(x + bend * 0.3, H - h * 0.6, x + bend, H - h);
    g.quadraticCurveTo(x + bend * 0.3 + w * 0.3, H - h * 0.6, x + w, H);
    g.fill();
  }
  return finish(new THREE.CanvasTexture(cv), { repeat: false, srgb: true });
}

// ---------------------------------------------------------------------------
// Robot paint: worn municipal white with an amber service stripe.
export function createRobotTexture() {
  const S = 512;
  const cv = document.createElement('canvas');
  cv.width = cv.height = S;
  const g = cv.getContext('2d');
  const r = rng(21);
  g.fillStyle = '#d9d4c8';
  g.fillRect(0, 0, S, S);
  // Mottled paint.
  for (let i = 0; i < 900; i++) {
    g.fillStyle = `rgba(${120 + r() * 60},${110 + r() * 60},${90 + r() * 50},${r() * 0.05})`;
    const s = 4 + r() * 40;
    g.fillRect(r() * S, r() * S, s, s);
  }
  // Service stripe.
  g.fillStyle = '#d9772b';
  g.fillRect(0, S * 0.56, S, S * 0.09);
  g.fillStyle = '#2a2a2a';
  g.fillRect(0, S * 0.65, S, S * 0.012);
  // Panel seams.
  g.strokeStyle = 'rgba(40,36,30,0.55)';
  g.lineWidth = 2;
  for (const y of [0.18, 0.42, 0.82]) {
    g.beginPath(); g.moveTo(0, S * y); g.lineTo(S, S * y); g.stroke();
  }
  for (const x of [0.25, 0.5, 0.75]) {
    g.beginPath(); g.moveTo(S * x, S * 0.18); g.lineTo(S * x, S * 0.42); g.stroke();
  }
  // Rivets.
  g.fillStyle = 'rgba(60,55,48,0.7)';
  for (let i = 0; i < 40; i++) {
    g.beginPath();
    g.arc((i % 20) * (S / 20) + 12, i < 20 ? S * 0.2 : S * 0.8, 2.2, 0, Math.PI * 2);
    g.fill();
  }
  // Unit number.
  g.fillStyle = '#26231f';
  g.font = '700 54px "Jost", sans-serif';
  g.fillText('L-7', S * 0.08, S * 0.37);
  g.font = '500 18px "Jost", sans-serif';
  g.fillText('CIVIC LIGHT SERVICE', S * 0.08, S * 0.52);
  // Rust streaks and scratches.
  for (let i = 0; i < 60; i++) {
    const x = r() * S, y = r() * S, len = 20 + r() * 120;
    const grad = g.createLinearGradient(x, y, x, y + len);
    grad.addColorStop(0, `rgba(110,52,20,${0.15 + r() * 0.3})`);
    grad.addColorStop(1, 'rgba(110,52,20,0)');
    g.fillStyle = grad;
    g.fillRect(x, y, 1.5 + r() * 4, len);
  }
  g.strokeStyle = 'rgba(255,255,255,0.35)';
  for (let i = 0; i < 80; i++) {
    const x = r() * S, y = r() * S;
    g.lineWidth = 0.6 + r();
    g.beginPath();
    g.moveTo(x, y);
    g.lineTo(x + (r() - 0.5) * 50, y + (r() - 0.5) * 12);
    g.stroke();
  }
  return finish(new THREE.CanvasTexture(cv), { repeat: false, srgb: true });
}

// A small framed photograph for the memory room: three figures, faded.
export function createPhotoTexture() {
  const W = 256, H = 192;
  const cv = document.createElement('canvas');
  cv.width = W; cv.height = H;
  const g = cv.getContext('2d');
  const grad = g.createLinearGradient(0, 0, 0, H);
  grad.addColorStop(0, '#c7a983');
  grad.addColorStop(1, '#7d6450');
  g.fillStyle = grad;
  g.fillRect(0, 0, W, H);
  g.fillStyle = 'rgba(255,230,190,0.35)';
  g.beginPath(); g.arc(W * 0.78, H * 0.25, 28, 0, Math.PI * 2); g.fill();
  const person = (x, h, w) => {
    g.fillStyle = 'rgba(40,28,22,0.85)';
    g.beginPath(); g.arc(x, H - h - w * 0.55, w * 0.42, 0, Math.PI * 2); g.fill();
    g.beginPath();
    g.roundRect(x - w * 0.5, H - h, w, h + 10, w * 0.4);
    g.fill();
  };
  person(W * 0.33, 108, 40);
  person(W * 0.58, 98, 36);
  person(W * 0.46, 56, 28);
  // Age: vignette and scratches.
  const v = g.createRadialGradient(W / 2, H / 2, 30, W / 2, H / 2, W * 0.7);
  v.addColorStop(0, 'rgba(0,0,0,0)');
  v.addColorStop(1, 'rgba(30,15,5,0.6)');
  g.fillStyle = v;
  g.fillRect(0, 0, W, H);
  return finish(new THREE.CanvasTexture(cv), { repeat: false, srgb: true });
}
