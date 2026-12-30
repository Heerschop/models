import * as THREE from "three";
import { fbm2, hash2, clamp } from "./noise.js";

function canvasTexture(canvas, { repeat = [1, 1], anisotropy = 8, srgb = true } = {}) {
  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(repeat[0], repeat[1]);
  tex.anisotropy = anisotropy;
  tex.colorSpace = srgb ? THREE.SRGBColorSpace : THREE.NoColorSpace;
  tex.needsUpdate = true;
  return tex;
}

function makeCanvas(size) {
  const canvas = document.createElement("canvas");
  canvas.width = canvas.height = size;
  return canvas;
}

function heightToNormal(heightCanvas, strength = 2.4) {
  const size = heightCanvas.width;
  const src = heightCanvas.getContext("2d").getImageData(0, 0, size, size).data;
  const canvas = makeCanvas(size);
  const ctx = canvas.getContext("2d");
  const img = ctx.createImageData(size, size);
  const dst = img.data;

  const h = (x, y) => {
    const xx = (x + size) % size;
    const yy = (y + size) % size;
    return src[(yy * size + xx) * 4] / 255;
  };

  for (let y = 0; y < size; y++) {
    for (let x = 0; x < size; x++) {
      const dx = (h(x + 1, y) - h(x - 1, y)) * strength;
      const dy = (h(x, y + 1) - h(x, y - 1)) * strength;
      const nx = -dx;
      const ny = -dy;
      const nz = 1;
      const len = Math.hypot(nx, ny, nz) || 1;
      const i = (y * size + x) * 4;
      dst[i] = ((nx / len) * 0.5 + 0.5) * 255;
      dst[i + 1] = ((ny / len) * 0.5 + 0.5) * 255;
      dst[i + 2] = ((nz / len) * 0.5 + 0.5) * 255;
      dst[i + 3] = 255;
    }
  }
  ctx.putImageData(img, 0, 0);
  return canvas;
}

function drawScaleField(ctx, size, options) {
  const {
    rows = 42,
    cols = 28,
    base = [28, 10, 12],
    mid = [92, 28, 22],
    edge = [168, 92, 48],
    belly = false,
  } = options;

  const img = ctx.createImageData(size, size);
  const data = img.data;
  const height = makeCanvas(size);
  const hctx = height.getContext("2d");
  const himg = hctx.createImageData(size, size);
  const hd = himg.data;

  for (let y = 0; y < size; y++) {
    for (let x = 0; x < size; x++) {
      const u = x / size;
      const v = y / size;
      const row = v * rows;
      const col = u * cols + (Math.floor(row) % 2) * 0.5;
      const cx = (Math.floor(col) + 0.5) / cols;
      const cy = (Math.floor(row) + 0.55) / rows;
      const dx = (u - cx) * cols * 1.15;
      const dy = (v - cy) * rows * 0.92;
      const oval = dx * dx * 0.85 + dy * dy * 1.35;
      const ridge = Math.pow(clamp(1 - oval, 0, 1), 0.55);
      const n = fbm2(u * 18, v * 18, 4);
      const micro = fbm2(u * 70, v * 70, 3);
      const shade = ridge * (0.72 + n * 0.28) + micro * 0.08;
      const rim = Math.pow(clamp(1 - Math.abs(oval - 0.72) * 3.2, 0, 1), 2);

      const r = clamp(base[0] + (mid[0] - base[0]) * shade + edge[0] * rim * 0.35, 0, 255);
      const g = clamp(base[1] + (mid[1] - base[1]) * shade + edge[1] * rim * 0.28, 0, 255);
      const b = clamp(base[2] + (mid[2] - base[2]) * shade + edge[2] * rim * 0.18, 0, 255);
      const i = (y * size + x) * 4;
      data[i] = r;
      data[i + 1] = belly ? r * 0.92 + 28 : r;
      data[i + 2] = belly ? g * 0.85 + 18 : g;
      data[i + 3] = 255;

      const hv = clamp(shade * 0.82 + rim * 0.18, 0, 1) * 255;
      hd[i] = hd[i + 1] = hd[i + 2] = hv;
      hd[i + 3] = 255;
    }
  }

  ctx.putImageData(img, 0, 0);
  hctx.putImageData(himg, 0, 0);
  return height;
}

export function createDragonTextures() {
  const size = 512;

  const hideCanvas = makeCanvas(size);
  const hideHeight = drawScaleField(hideCanvas.getContext("2d"), size, {
    rows: 48,
    cols: 30,
    base: [42, 12, 12],
    mid: [128, 36, 26],
    edge: [206, 124, 62],
  });

  const bellyCanvas = makeCanvas(size);
  const bellyHeight = drawScaleField(bellyCanvas.getContext("2d"), size, {
    rows: 36,
    cols: 18,
    base: [92, 58, 32],
    mid: [168, 118, 64],
    edge: [214, 176, 110],
    belly: true,
  });

  const roughCanvas = makeCanvas(size);
  const rctx = roughCanvas.getContext("2d");
  const rimg = rctx.createImageData(size, size);
  for (let y = 0; y < size; y++) {
    for (let x = 0; x < size; x++) {
      const n = fbm2(x / 48, y / 48, 4);
      const v = 90 + n * 90;
      const i = (y * size + x) * 4;
      rimg.data[i] = rimg.data[i + 1] = rimg.data[i + 2] = v;
      rimg.data[i + 3] = 255;
    }
  }
  rctx.putImageData(rimg, 0, 0);

  const wingCanvas = makeCanvas(size);
  const wctx = wingCanvas.getContext("2d");
  const wimg = wctx.createImageData(size, size);
  for (let y = 0; y < size; y++) {
    for (let x = 0; x < size; x++) {
      const u = x / size;
      const v = y / size;
      const vein =
        Math.pow(Math.abs(Math.sin((u * 7.5 + fbm2(u * 4, v * 3, 3) * 0.8) * Math.PI)), 18) * 0.7 +
        Math.pow(Math.abs(Math.sin((v * 11 + u * 2.2) * Math.PI)), 22) * 0.45;
      const blotch = fbm2(u * 6, v * 6, 5);
      const thin = 0.35 + blotch * 0.4 + (1 - v) * 0.15;
      const i = (y * size + x) * 4;
      wimg.data[i] = 78 + thin * 70 + vein * 40;
      wimg.data[i + 1] = 18 + thin * 22 + vein * 12;
      wimg.data[i + 2] = 16 + thin * 18;
      wimg.data[i + 3] = 210 + thin * 40;
    }
  }
  wctx.putImageData(wimg, 0, 0);
  wctx.strokeStyle = "rgba(40, 10, 8, 0.35)";
  wctx.lineWidth = 2;
  for (let i = 0; i < 9; i++) {
    wctx.beginPath();
    wctx.moveTo(size * 0.08, size * (0.12 + i * 0.09));
    wctx.quadraticCurveTo(size * 0.45, size * (0.08 + i * 0.1), size * 0.96, size * (0.18 + i * 0.08));
    wctx.stroke();
  }

  const hornCanvas = makeCanvas(512);
  const hx = hornCanvas.getContext("2d");
  const himg2 = hx.createImageData(512, 512);
  for (let y = 0; y < 512; y++) {
    for (let x = 0; x < 512; x++) {
      const n = fbm2(x / 28, y / 18, 5);
      const band = 0.5 + 0.5 * Math.sin(y * 0.18 + n * 4);
      const i = (y * 512 + x) * 4;
      himg2.data[i] = 48 + n * 40 + band * 30;
      himg2.data[i + 1] = 36 + n * 24 + band * 18;
      himg2.data[i + 2] = 28 + n * 16;
      himg2.data[i + 3] = 255;
    }
  }
  hx.putImageData(himg2, 0, 0);

  return {
    hide: canvasTexture(hideCanvas, { repeat: [3.2, 6.4] }),
    hideNormal: canvasTexture(heightToNormal(hideHeight, 3.1), { repeat: [3.2, 6.4], srgb: false }),
    belly: canvasTexture(bellyCanvas, { repeat: [2.4, 5.2] }),
    bellyNormal: canvasTexture(heightToNormal(bellyHeight, 2.4), { repeat: [2.4, 5.2], srgb: false }),
    roughness: canvasTexture(roughCanvas, { repeat: [3, 6], srgb: false }),
    wing: canvasTexture(wingCanvas, { repeat: [1, 1] }),
    horn: canvasTexture(hornCanvas, { repeat: [1, 3] }),
  };
}

export function createWorldTextures() {
  const size = 512;
  const rock = makeCanvas(size);
  const rctx = rock.getContext("2d");
  const rimg = rctx.createImageData(size, size);
  const height = makeCanvas(size);
  const hctx = height.getContext("2d");
  const himg = hctx.createImageData(size, size);

  for (let y = 0; y < size; y++) {
    for (let x = 0; x < size; x++) {
      const n = fbm2(x / 70, y / 70, 6);
      const n2 = fbm2(x / 18, y / 18, 4);
      const crack = Math.pow(1 - Math.abs(fbm2(x / 40, y / 40, 4) * 2 - 1), 8);
      const i = (y * size + x) * 4;
      rimg.data[i] = 62 + n * 50 + n2 * 18 - crack * 24;
      rimg.data[i + 1] = 54 + n * 38 + n2 * 12 - crack * 18;
      rimg.data[i + 2] = 48 + n * 28 + n2 * 10;
      rimg.data[i + 3] = 255;
      const hv = clamp(n * 0.7 + n2 * 0.3 - crack * 0.4, 0, 1) * 255;
      himg.data[i] = himg.data[i + 1] = himg.data[i + 2] = hv;
      himg.data[i + 3] = 255;
    }
  }
  rctx.putImageData(rimg, 0, 0);
  hctx.putImageData(himg, 0, 0);

  const snow = makeCanvas(512);
  const sctx = snow.getContext("2d");
  const simg = sctx.createImageData(512, 512);
  for (let y = 0; y < 512; y++) {
    for (let x = 0; x < 512; x++) {
      const n = fbm2(x / 36, y / 36, 5);
      const sparkle = hash2(x * 0.7, y * 0.7) > 0.985 ? 40 : 0;
      const i = (y * 512 + x) * 4;
      simg.data[i] = 214 + n * 30 + sparkle;
      simg.data[i + 1] = 222 + n * 24 + sparkle;
      simg.data[i + 2] = 230 + n * 18 + sparkle;
      simg.data[i + 3] = 255;
    }
  }
  sctx.putImageData(simg, 0, 0);

  const cloud = makeCanvas(256);
  const cctx = cloud.getContext("2d");
  const cimg = cctx.createImageData(256, 256);
  for (let y = 0; y < 256; y++) {
    for (let x = 0; x < 256; x++) {
      const u = x / 255;
      const v = y / 255;
      const dx = u - 0.5;
      const dy = v - 0.5;
      const falloff = clamp(1 - Math.hypot(dx * 1.15, dy * 1.35) * 2.05, 0, 1);
      const n = fbm2(u * 5.5, v * 5.5, 5);
      const a = Math.pow(falloff, 1.4) * (0.35 + n * 0.75);
      const i = (y * 256 + x) * 4;
      cimg.data[i] = 255;
      cimg.data[i + 1] = 236;
      cimg.data[i + 2] = 220;
      cimg.data[i + 3] = a * 255;
    }
  }
  cctx.putImageData(cimg, 0, 0);

  const water = makeCanvas(512);
  const wctx = water.getContext("2d");
  const wimg = wctx.createImageData(512, 512);
  for (let y = 0; y < 512; y++) {
    for (let x = 0; x < 512; x++) {
      const n = fbm2(x / 22, y / 22, 5);
      const i = (y * 512 + x) * 4;
      const hv = n * 255;
      wimg.data[i] = wimg.data[i + 1] = wimg.data[i + 2] = hv;
      wimg.data[i + 3] = 255;
    }
  }
  wctx.putImageData(wimg, 0, 0);

  return {
    rock: canvasTexture(rock, { repeat: [18, 18] }),
    rockNormal: canvasTexture(heightToNormal(height, 2.2), { repeat: [18, 18], srgb: false }),
    snow: canvasTexture(snow, { repeat: [10, 10] }),
    cloud: canvasTexture(cloud, { repeat: [1, 1] }),
    waterNormal: canvasTexture(heightToNormal(water, 1.6), { repeat: [12, 12], srgb: false }),
  };
}
