#!/usr/bin/env node
// Opens a page in headless Chrome, makes it believe it runs slowly, and reports black canvas frames.
// No dependencies: needs Node 22+ and Chrome or Chromium (or set CHROME).
import { spawn } from 'node:child_process';
import http from 'node:http';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { parseArgs } from 'node:util';

const HELP = `probe.mjs <folder or .html file> [options]
  --seconds N    length of the slow phase after the scene is visible (25)
  --slow N       how many times slower the page's clock says frames are (2)
  --load N       seconds to wait for the scene to become visible (60)
  --click SEL    click this CSS selector once loaded
  --key KEY      press this key once loaded, e.g. Enter
  --wait N       seconds to wait before the click or key (2)
  --size WxH     window size (960x540)
  --shot FILE    save a screenshot (.jpg) at the end`;

const { values: o, positionals } = parseArgs({
  allowPositionals: true,
  options: {
    seconds: { type: 'string', default: '25' }, slow: { type: 'string', default: '2' },
    load: { type: 'string', default: '60' }, wait: { type: 'string', default: '2' },
    size: { type: 'string', default: '960x540' }, click: { type: 'string' }, key: { type: 'string' },
    shot: { type: 'string' }, help: { type: 'boolean' },
  },
});
if (o.help || positionals.length !== 1) { console.log(HELP); process.exit(o.help ? 0 : 2); }

const target = path.resolve(positionals[0]);
let root = target, page;
if (fs.statSync(target).isDirectory()) {
  const pages = fs.readdirSync(target).filter((f) => f.endsWith('.html'));
  page = pages.includes('index.html') ? 'index.html' : pages.length === 1 ? pages[0] : null;
  if (!page) { console.error(`Pass one of these files: ${pages.join(', ') || '(no .html found)'}`); process.exit(2); }
} else { root = path.dirname(target); page = path.basename(target); }

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const [W, H] = o.size.split('x').map(Number);
const MIME = {
  '.html': 'text/html', '.js': 'text/javascript', '.mjs': 'text/javascript', '.css': 'text/css', '.json': 'application/json',
  '.svg': 'image/svg+xml', '.png': 'image/png', '.jpg': 'image/jpeg', '.jpeg': 'image/jpeg', '.webp': 'image/webp', '.avif': 'image/avif',
  '.woff2': 'font/woff2', '.wasm': 'application/wasm', '.mp3': 'audio/mpeg', '.ogg': 'audio/ogg', '.wav': 'audio/wav', '.mp4': 'video/mp4',
};

// Runs in the page before its own scripts.
function instrument(slow) {
  const P = (window.__probe = { phase: 'load', frame: 0, log: [], lit: 0, sampleErrors: 0 });

  // Stretch every clock by the same factor, so measured frame times look long.
  const now = performance.now.bind(performance), date = Date.now, t0 = now(), d0 = date();
  const stretch = (t) => t0 + (t - t0) * slow;
  performance.now = () => stretch(now());
  Date.now = () => Math.round(d0 + (date() - d0) * slow);
  const raf = window.requestAnimationFrame.bind(window);
  window.requestAnimationFrame = (f) => raf((t) => f(stretch(t)));

  // Note which canvases were resized or drawn to in the current frame.
  const resized = new Set(), touched = new Set(), kind = new WeakMap();
  for (const k of ['width', 'height']) {
    const d = Object.getOwnPropertyDescriptor(HTMLCanvasElement.prototype, k);
    Object.defineProperty(HTMLCanvasElement.prototype, k, { ...d, set(v) { resized.add(this); d.set.call(this, v); } });
  }
  const setAttribute = Element.prototype.setAttribute;
  Element.prototype.setAttribute = function (k, v) {
    if (this instanceof HTMLCanvasElement && /^(width|height)$/i.test(k)) resized.add(this);
    return setAttribute.call(this, k, v);
  };
  const getContext = HTMLCanvasElement.prototype.getContext;
  HTMLCanvasElement.prototype.getContext = function (type, ...a) {
    const c = getContext.call(this, type, ...a);
    if (c && !kind.has(this)) kind.set(this, type);
    return c;
  };
  for (const C of [window.WebGLRenderingContext, window.WebGL2RenderingContext]) {
    if (!C) continue;
    const p = C.prototype, bound = new WeakMap(), bind = p.bindFramebuffer;
    p.bindFramebuffer = function (t, fb) { if (t !== 0x8ca8) bound.set(this, fb); return bind.call(this, t, fb); };
    for (const k of ['drawArrays', 'drawElements', 'drawArraysInstanced', 'drawElementsInstanced', 'drawRangeElements', 'clear', 'blitFramebuffer']) {
      const f = p[k];
      if (f) p[k] = function (...a) { if (!bound.get(this)) touched.add(this.canvas); return f.apply(this, a); };
    }
  }
  if (window.GPUCanvasContext) {
    const p = GPUCanvasContext.prototype, f = p.getCurrentTexture;
    p.getCurrentTexture = function () { touched.add(this.canvas); return f.call(this); };
  }

  const small = document.createElement('canvas');
  small.width = 32; small.height = 18;
  const ctx = getContext.call(small, '2d', { willReadFrequently: true });
  resized.clear();

  function sample() {
    P.frame++;
    let best = null, area = 0;
    for (const c of document.querySelectorAll('canvas')) {
      const r = c.getBoundingClientRect(), a = r.width * r.height;
      if (kind.has(c) && a > area && getComputedStyle(c).visibility !== 'hidden') { best = c; area = a; }
    }
    // An untouched WebGL buffer reads as empty although the screen still shows the last frame.
    if (best && (touched.has(best) || resized.has(best) || kind.get(best) === '2d')) {
      try {
        ctx.clearRect(0, 0, 32, 18); ctx.drawImage(best, 0, 0, 32, 18);
        const px = ctx.getImageData(0, 0, 32, 18).data;
        let sum = 0;
        for (let i = 0; i < px.length; i += 4) sum += px[i] + px[i + 1] + px[i + 2];
        const lum = sum / (32 * 18 * 3);
        if (lum >= 3) P.lit++;
        P.log.push([P.phase, P.frame, +lum.toFixed(2), resized.has(best), best.width, best.height, +(now() / 1000).toFixed(2)]);
      } catch { P.sampleErrors++; }
    }
    resized.clear(); touched.clear();
  }

  // Sample after all animation callbacks and the page's own ResizeObservers, just before the frame is shown.
  // Observer callbacks run in passes from shallow to deep, so a deeply nested element is reported in a later pass.
  function start() {
    const outer = document.createElement('div');
    outer.style.cssText = 'position:fixed;left:0;top:0;width:1px;height:1px;visibility:hidden;pointer-events:none;contain:strict';
    let deep = outer;
    for (let i = 0; i < 60; i++) deep = deep.appendChild(document.createElement('div'));
    document.documentElement.appendChild(outer);
    let a = 1, b = 1;
    new ResizeObserver(() => { deep.style.width = `${(b = 3 - b)}px`; }).observe(outer);
    new ResizeObserver(sample).observe(deep);
    raf(function tick() { outer.style.width = `${(a = 3 - a)}px`; raf(tick); });
  }
  if (document.documentElement) start();
  else new MutationObserver((_, m) => { if (document.documentElement) { m.disconnect(); start(); } }).observe(document, { childList: true });
}

// A blink is a dark run of at most 10 samples with lit frames on both sides.
function analyse(log, phase) {
  const s = log.filter((e) => e[0] === phase), blinks = [];
  let before = null, run = [];
  for (const e of s) {
    const lit = Math.max(before?.[2] ?? 0, 0);
    if (before && lit >= 3 && e[2] <= lit * 0.15) { run.push(e); continue; }
    if (run.length && run.length <= 10 && e[2] >= lit * 0.4) {
      blinks.push({ frame: run[0][1], second: run[0][6], frames: run.length, resized: run.some((x) => x[3]), brightness: `${before[2]} > ${run[0][2]} > ${e[2]}` });
    }
    run = []; before = e;
  }
  let last = '';
  const sizes = [];
  for (const e of s) { const k = `${e[4]}x${e[5]}`; if (k !== last) sizes.push(k); last = k; }
  return { sampledFrames: s.length, resizes: s.filter((e) => e[3]).length, sizes: sizes.slice(0, 20), blackFrames: blinks.reduce((n, b) => n + b.frames, 0), blinks: blinks.slice(0, 20) };
}

const server = http.createServer((q, r) => {
  const file = path.join(root, path.normalize(decodeURIComponent(new URL(q.url, 'http://x').pathname)));
  fs.readFile(file, (e, b) => { r.writeHead(e ? 404 : 200, { 'content-type': MIME[path.extname(file).toLowerCase()] ?? 'application/octet-stream' }); r.end(b); });
});
await new Promise((r) => server.listen(0, '127.0.0.1', r));

const profile = fs.mkdtempSync(path.join(os.tmpdir(), 'fix-blink-'));
const chrome = process.env.CHROME ?? ['google-chrome', 'chromium', 'chromium-browser'].flatMap((n) => process.env.PATH.split(':').map((d) => path.join(d, n))).find((f) => fs.existsSync(f));
if (!chrome) { console.error('Chrome not found, set CHROME to its path.'); process.exit(2); }
const browser = spawn(chrome, ['--headless=new', '--no-first-run', '--enable-gpu', '--ignore-gpu-blocklist', '--enable-unsafe-swiftshader', '--autoplay-policy=no-user-gesture-required', '--mute-audio', '--remote-debugging-port=0', `--user-data-dir=${profile}`, `--window-size=${W},${H}`, 'about:blank'], { stdio: 'ignore' });
const gone = new Promise((r) => browser.on('exit', r));
for (const s of ['SIGINT', 'SIGTERM']) process.on(s, () => { browser.kill(); setTimeout(() => { fs.rmSync(profile, { recursive: true, force: true }); process.exit(1); }, 500); });

let code = 0;
try {
  let ws;
  for (let i = 0; i < 100 && !ws; i++) {
    await sleep(200);
    try {
      const port = fs.readFileSync(path.join(profile, 'DevToolsActivePort'), 'utf8').split('\n')[0];
      ws = (await (await fetch(`http://127.0.0.1:${port}/json`)).json()).find((t) => t.type === 'page')?.webSocketDebuggerUrl;
    } catch {}
  }
  if (!ws) throw new Error('Chrome did not start.');
  const sock = new WebSocket(ws);
  await new Promise((r, x) => { sock.onopen = r; sock.onerror = x; });
  let id = 0;
  const waiting = new Map(), errors = new Set();
  sock.onmessage = ({ data }) => {
    const m = JSON.parse(data);
    if (m.id) { waiting.get(m.id)?.(m); waiting.delete(m.id); }
    else if (m.method === 'Runtime.exceptionThrown') errors.add((m.params.exceptionDetails.exception?.description ?? m.params.exceptionDetails.text).slice(0, 300));
    else if (m.method === 'Runtime.consoleAPICalled' && m.params.type === 'error') errors.add(m.params.args.map((a) => a.value ?? a.description).join(' ').slice(0, 300));
  };
  const send = (method, params = {}) => new Promise((r, x) => {
    waiting.set(++id, (m) => (m.error ? x(new Error(`${method}: ${m.error.message}`)) : r(m.result)));
    sock.send(JSON.stringify({ id, method, params }));
  });
  const run = async (expression) => (await send('Runtime.evaluate', { expression, returnByValue: true })).result?.value;

  await send('Page.enable'); await send('Runtime.enable');
  await send('Page.addScriptToEvaluateOnNewDocument', { source: `(${instrument})(${Number(o.slow)})` });
  await send('Page.navigate', { url: `http://127.0.0.1:${server.address().port}/${encodeURIComponent(page)}` });

  if (o.click || o.key) {
    await sleep(o.wait * 1000);
    if (o.click) {
      const until = Date.now() + o.load * 1000;
      let at;
      while (!at && Date.now() < until) {
        at = await run(`(()=>{const e=document.querySelector(${JSON.stringify(o.click)});if(!e||e.disabled)return;const r=e.getBoundingClientRect();return r.width?{x:r.x+r.width/2,y:r.y+r.height/2}:null})()`);
        if (!at) await sleep(300);
      }
      if (!at) throw new Error(`Nothing to click for ${o.click}`);
      for (const type of ['mousePressed', 'mouseReleased']) await send('Input.dispatchMouseEvent', { type, ...at, button: 'left', clickCount: 1 });
    }
    if (o.key) for (const type of ['keyDown', 'keyUp']) await send('Input.dispatchKeyEvent', { type, key: o.key, code: o.key, ...(o.key === 'Enter' && { windowsVirtualKeyCode: 13, text: type === 'keyDown' ? '\r' : undefined }) });
  }
  const t0 = Date.now();
  while ((await run('__probe.lit')) < 10 && Date.now() - t0 < o.load * 1000) await sleep(300);
  const visible = (await run('__probe.lit')) >= 10;

  await sleep(2000); // let loading and warm-up frames pass
  await run(`__probe.phase='slow'`);
  await sleep(o.seconds * 1000);
  await run(`__probe.phase='window'`);
  for (const k of [0.94, 0.85, 1.05, 1]) {
    await send('Emulation.setDeviceMetricsOverride', { width: Math.round(W * k), height: Math.round(H * k), deviceScaleFactor: 1, mobile: false });
    await sleep(1200);
  }
  const p = JSON.parse(await run('JSON.stringify(__probe)'));
  const gpu = await run(`(()=>{const c=document.createElement('canvas').getContext('webgl2'),e=c?.getExtension('WEBGL_debug_renderer_info');return e?c.getParameter(e.UNMASKED_RENDERER_WEBGL):'none'})()`);
  if (o.shot) fs.writeFileSync(o.shot, Buffer.from((await send('Page.captureScreenshot', { format: 'jpeg', quality: 75 })).data, 'base64'));
  const slow = analyse(p.log, 'slow'), win = analyse(p.log, 'window');
  const conclusive = visible && slow.sampledFrames >= 60;
  console.log(JSON.stringify({
    page: path.join(root, page), gpu, sceneVisible: visible,
    ...(/swiftshader|llvmpipe/i.test(gpu) && { warning: 'Software rendering: frames are too slow for a reliable result.' }),
    verdict: !conclusive ? 'inconclusive: too few visible canvas frames, the scene may need --click, --key or a longer --load' : slow.blinks.length + win.blinks.length ? 'blinks' : slow.resizes ? 'no blinks' : 'no blinks, but the page never changed its resolution',
    slow, window: win, sampleErrors: p.sampleErrors, errors: [...errors].slice(0, 10),
  }, null, 2));
  sock.close();
} catch (e) { console.error(String(e.message ?? e)); code = 1; } finally {
  browser.kill(); await Promise.race([gone, sleep(3000)]);
  server.close(); server.closeAllConnections();
  fs.rmSync(profile, { recursive: true, force: true, maxRetries: 5, retryDelay: 200 });
}
process.exit(code);
