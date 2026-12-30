function hexToRgb(hex) {
  return [(hex >> 16) & 255, (hex >> 8) & 255, hex & 255];
}

function lerp(a, b, t) {
  return a + (b - a) * t;
}

function smooth(t) {
  return t * t * (3 - 2 * t);
}

export function hash2(ix, iz) {
  let n = ix * 374761393 + iz * 668265263;
  n = (n ^ (n >> 13)) * 1274126177;
  return ((n ^ (n >> 16)) & 0x7fffffff) / 0x7fffffff;
}

export function noise2(x, z) {
  const ix = Math.floor(x);
  const iz = Math.floor(z);
  const fx = x - ix;
  const fz = z - iz;
  const ux = smooth(fx);
  const uz = smooth(fz);
  return lerp(
    lerp(hash2(ix, iz), hash2(ix + 1, iz), ux),
    lerp(hash2(ix, iz + 1), hash2(ix + 1, iz + 1), ux),
    uz
  );
}

export function fbm(x, z, octaves = 5) {
  let v = 0;
  let a = 1;
  let s = 0;
  let f = 1;
  for (let i = 0; i < octaves; i++) {
    v += a * noise2(x * f, z * f);
    s += a;
    a *= 0.5;
    f *= 2.03;
  }
  return v / s;
}

function setPixel(data, x, y, w, r, g, b, a = 255) {
  const i = (y * w + x) * 4;
  data[i] = r;
  data[i + 1] = g;
  data[i + 2] = b;
  data[i + 3] = a;
}

export function createScaleTextures(THREE) {
  const w = 1024;
  const h = 512;
  const canvas = document.createElement("canvas");
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext("2d");
  const img = ctx.createImageData(w, h);
  const d = img.data;

  const normalCanvas = document.createElement("canvas");
  normalCanvas.width = w;
  normalCanvas.height = h;
  const nctx = normalCanvas.getContext("2d");
  const nimg = nctx.createImageData(w, h);
  const nd = nimg.data;

  const roughCanvas = document.createElement("canvas");
  roughCanvas.width = w;
  roughCanvas.height = h;
  const rctx = roughCanvas.getContext("2d");
  const rimg = rctx.createImageData(w, h);
  const rd = rimg.data;

  const height = new Float32Array(w * h);

  for (let y = 0; y < h; y++) {
    for (let x = 0; x < w; x++) {
      const u = x / w;
      const v = y / h;
      const along = u * 38;
      const around = v * 14;
      const row = Math.floor(around);
      const stagger = (row % 2) * 0.5;
      const sx = along + stagger;
      const cx = sx - Math.floor(sx) - 0.5;
      const cy = around - row - 0.5;
      const dist = Math.sqrt(cx * cx * 1.15 + cy * cy * 1.7);
      const cell = 1 - smooth(Math.min(1, dist * 2.05));
      const n = fbm(x * 0.035, y * 0.035, 4);
      const n2 = fbm(x * 0.11 + 20, y * 0.11, 3);
      const groove = Math.pow(Math.max(0, 0.62 - dist * 1.55), 1.6);
      const belly = Math.cos(v * Math.PI * 2) * 0.5 + 0.5;

      const emerald = [18, 48, 36];
      const obsidian = [8, 9, 12];
      const gold = [92, 64, 28];
      const bellyCol = [36, 28, 18];

      let r = lerp(obsidian[0], emerald[0], cell * 0.75 + n * 0.25);
      let g = lerp(obsidian[1], emerald[1], cell * 0.75 + n * 0.25);
      let b = lerp(obsidian[2], emerald[2], cell * 0.55 + n * 0.2);

      r = lerp(r, bellyCol[0], belly * 0.45 * (1 - cell * 0.3));
      g = lerp(g, bellyCol[1], belly * 0.35 * (1 - cell * 0.3));
      b = lerp(b, bellyCol[2], belly * 0.2);

      const highlight = Math.pow(Math.max(0, cell - 0.35), 2) * (0.4 + n2);
      r += gold[0] * highlight * 0.55;
      g += gold[1] * highlight * 0.45;
      b += gold[2] * highlight * 0.25;

      r *= 0.72 + n2 * 0.28;
      g *= 0.78 + n * 0.22;
      b *= 0.85 + n * 0.15;

      setPixel(
        d,
        x,
        y,
        w,
        Math.min(255, r),
        Math.min(255, g),
        Math.min(255, b),
        255
      );

      height[y * w + x] = cell * 0.7 + groove * 0.55 + n2 * 0.12;
      const rough = 0.42 + (1 - cell) * 0.45 + n2 * 0.12;
      const rv = Math.min(255, rough * 255);
      setPixel(rd, x, y, w, rv, rv, rv, 255);
    }
  }

  for (let y = 0; y < h; y++) {
    for (let x = 0; x < w; x++) {
      const xl = height[y * w + ((x - 1 + w) % w)];
      const xr = height[y * w + ((x + 1) % w)];
      const yd = height[((y - 1 + h) % h) * w + x];
      const yu = height[((y + 1) % h) * w + x];
      const dx = (xl - xr) * 6;
      const dy = (yd - yu) * 6;
      const nz = 1;
      const len = Math.hypot(dx, dy, nz);
      setPixel(
        nd,
        x,
        y,
        w,
        (dx / len) * 0.5 * 255 + 128,
        (dy / len) * 0.5 * 255 + 128,
        (nz / len) * 0.5 * 255 + 128,
        255
      );
    }
  }

  ctx.putImageData(img, 0, 0);
  nctx.putImageData(nimg, 0, 0);
  rctx.putImageData(rimg, 0, 0);

  const map = new THREE.CanvasTexture(canvas);
  const normalMap = new THREE.CanvasTexture(normalCanvas);
  const roughnessMap = new THREE.CanvasTexture(roughCanvas);
  for (const t of [map, normalMap, roughnessMap]) {
    t.wrapS = THREE.RepeatWrapping;
    t.wrapT = THREE.RepeatWrapping;
    t.anisotropy = 8;
    t.colorSpace = t === map ? THREE.SRGBColorSpace : THREE.NoColorSpace;
    t.needsUpdate = true;
  }
  return { map, normalMap, roughnessMap };
}

export function createWingTexture(THREE) {
  const w = 1024;
  const h = 512;
  const canvas = document.createElement("canvas");
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext("2d");

  const g = ctx.createLinearGradient(0, 0, 0, h);
  g.addColorStop(0, "#2a0c10");
  g.addColorStop(0.35, "#5a1814");
  g.addColorStop(0.7, "#3a0e12");
  g.addColorStop(1, "#120406");
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, w, h);

  ctx.globalCompositeOperation = "overlay";
  for (let i = 0; i < 40; i++) {
    ctx.fillStyle = `rgba(${20 + Math.random() * 40}, ${8 + Math.random() * 20}, 10, 0.12)`;
    ctx.beginPath();
    ctx.ellipse(
      Math.random() * w,
      Math.random() * h,
      20 + Math.random() * 80,
      12 + Math.random() * 40,
      Math.random() * Math.PI,
      0,
      Math.PI * 2
    );
    ctx.fill();
  }

  ctx.globalCompositeOperation = "source-over";
  ctx.lineCap = "round";
  const veins = [
    [0.02, 0.12, 0.98, 0.08],
    [0.02, 0.22, 0.92, 0.28],
    [0.02, 0.38, 0.88, 0.48],
    [0.02, 0.55, 0.8, 0.68],
    [0.02, 0.72, 0.7, 0.86],
    [0.05, 0.88, 0.55, 0.96],
  ];
  for (const [x0, y0, x1, y1] of veins) {
    ctx.strokeStyle = "rgba(18, 4, 6, 0.85)";
    ctx.lineWidth = 7;
    ctx.beginPath();
    ctx.moveTo(x0 * w, y0 * h);
    ctx.quadraticCurveTo(
      lerp(x0, x1, 0.45) * w,
      lerp(y0, y1, 0.35) * h - 18,
      x1 * w,
      y1 * h
    );
    ctx.stroke();
    ctx.strokeStyle = "rgba(90, 30, 24, 0.45)";
    ctx.lineWidth = 2.2;
    ctx.stroke();

    for (let k = 0; k < 7; k++) {
      const t = 0.12 + k * 0.12;
      const px = lerp(x0, x1, t) * w;
      const py = lerp(y0, y1, t) * h;
      ctx.strokeStyle = "rgba(12, 3, 4, 0.4)";
      ctx.lineWidth = 1.4;
      ctx.beginPath();
      ctx.moveTo(px, py);
      ctx.lineTo(px + 18 + k * 8, py + (k % 2 ? 28 : -22));
      ctx.stroke();
    }
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 8;
  tex.needsUpdate = true;
  return tex;
}

export function createSoftParticleTexture(THREE, inner = "#fff2c8", outer = "rgba(255,80,20,0)") {
  const s = 128;
  const canvas = document.createElement("canvas");
  canvas.width = s;
  canvas.height = s;
  const ctx = canvas.getContext("2d");
  const g = ctx.createRadialGradient(s / 2, s / 2, 0, s / 2, s / 2, s / 2);
  g.addColorStop(0, inner);
  g.addColorStop(0.35, inner);
  g.addColorStop(1, outer);
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, s, s);
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.needsUpdate = true;
  return tex;
}

export function createCloudTexture(THREE) {
  const s = 256;
  const canvas = document.createElement("canvas");
  canvas.width = s;
  canvas.height = s;
  const ctx = canvas.getContext("2d");
  ctx.clearRect(0, 0, s, s);
  for (let i = 0; i < 18; i++) {
    const x = 70 + Math.random() * 116;
    const y = 90 + Math.random() * 76;
    const r = 28 + Math.random() * 48;
    const g = ctx.createRadialGradient(x, y, 0, x, y, r);
    g.addColorStop(0, "rgba(230, 228, 240, 0.55)");
    g.addColorStop(1, "rgba(230, 228, 240, 0)");
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, s, s);
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.needsUpdate = true;
  return tex;
}

export function createMoonTexture(THREE) {
  const s = 512;
  const canvas = document.createElement("canvas");
  canvas.width = s;
  canvas.height = s;
  const ctx = canvas.getContext("2d");
  const img = ctx.createImageData(s, s);
  const d = img.data;
  const cx = s / 2;
  const cy = s / 2;
  const rad = s / 2 - 2;
  for (let y = 0; y < s; y++) {
    for (let x = 0; x < s; x++) {
      const dx = x - cx;
      const dy = y - cy;
      const dist = Math.hypot(dx, dy);
      if (dist > rad) {
        setPixel(d, x, y, s, 0, 0, 0, 0);
        continue;
      }
      const n = fbm(x * 0.02, y * 0.02, 5);
      const crater = Math.pow(Math.max(0, noise2(x * 0.08, y * 0.08) - 0.62), 2);
      const shade = 0.72 + n * 0.22 - crater * 1.4;
      const limb = Math.pow(1 - dist / rad, 0.35);
      const r = (210 + n * 30) * shade * (0.75 + limb * 0.35);
      const g = (200 + n * 22) * shade * (0.75 + limb * 0.3);
      const b = (175 + n * 18) * shade * 0.78;
      setPixel(d, x, y, s, r, g, b, 255);
    }
  }
  ctx.putImageData(img, 0, 0);
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.needsUpdate = true;
  return tex;
}
