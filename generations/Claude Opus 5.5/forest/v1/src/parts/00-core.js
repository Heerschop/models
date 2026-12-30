// ───────────────────────────── core: imports, math, shared uniforms ─────────────────────────────
import * as THREE from 'three';
import { EffectComposer } from 'three/addons/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/addons/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/addons/postprocessing/UnrealBloomPass.js';
import { OutputPass } from 'three/addons/postprocessing/OutputPass.js';
import { ShaderPass } from 'three/addons/postprocessing/ShaderPass.js';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';

const V3 = (x = 0, y = 0, z = 0) => new THREE.Vector3(x, y, z);
const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const lerp = (a, b, t) => a + (b - a) * t;
const sstep = (a, b, x) => { const t = clamp((x - a) / (b - a)); return t * t * (3 - 2 * t); };
const seg = (x, a, b) => clamp((x - a) / (b - a));
const easeIO = t => (t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
const easeOut = t => 1 - Math.pow(1 - t, 3);
const easeIn = t => t * t * t;
const easeSine = t => .5 - .5 * Math.cos(Math.PI * clamp(t));

function mulberry32(a) {
  return function () {
    a |= 0; a = a + 0x6D2B79F5 | 0;
    let t = Math.imul(a ^ a >>> 15, 1 | a);
    t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t;
    return ((t ^ t >>> 14) >>> 0) / 4294967296;
  };
}
function hash2(ix, iy) {
  let h = (Math.imul(ix, 374761393) + Math.imul(iy, 668265263)) | 0;
  h = Math.imul(h ^ (h >>> 13), 1274126177);
  h ^= h >>> 16;
  return (h >>> 0) / 4294967296;
}
function noise2(x, y) {
  const ix = Math.floor(x), iy = Math.floor(y), fx = x - ix, fy = y - iy;
  const ux = fx * fx * (3 - 2 * fx), uy = fy * fy * (3 - 2 * fy);
  const a = hash2(ix, iy), b = hash2(ix + 1, iy), c = hash2(ix, iy + 1), d = hash2(ix + 1, iy + 1);
  return (a + (b - a) * ux + (c - a) * uy + (a - b - c + d) * ux * uy) * 2 - 1;
}
function fbm2(x, y, o = 4) {
  let s = 0, a = .5, f = 1;
  for (let i = 0; i < o; i++) { s += a * noise2(x * f, y * f); f *= 2.03; a *= .5; }
  return s;
}

// The moon as seen in the sky (low, behind the ancient tree), and the key-light direction
// (a cheat, as on any film set: higher, so the clearing gets dappled light instead of total shadow).
const MOON_DIR = V3(0.11, 0.34, -1).normalize();
const KEY_DIR = V3(-0.55, 0.78, -0.6).normalize();

// Uniforms shared by every patched material: one object, so updating it updates them all.
const U = {
  uTime: { value: 0 },          // real seconds
  uW: { value: 0 },             // world seconds (slows down during the slow-motion moment)
  uWaveR: { value: -1 },        // radius of the light wave (−1 = not yet)
  uWaveI: { value: 0 },         // brightness of its leading edge
  uWaveC: { value: new THREE.Vector2(0, 1) },
  uTrail: { value: Array.from({ length: 8 }, () => V3(0, -999, 0)) },
  uTrailW: { value: new Array(8).fill(0) },
  uBloom: { value: 0 },         // how awake the forest is, 0..1
  uReveal: { value: 0 },        // how far the clouds have parted
  uAntler: { value: V3(0, -999, 0) },
  uAntlerI: { value: 1 },
};

const GLSL_COMMON = /* glsl */`
uniform float uTime; uniform float uW;
uniform float uWaveR; uniform float uWaveI; uniform vec2 uWaveC;
uniform vec3 uTrail[8]; uniform float uTrailW[8];
uniform float uBloom; uniform float uReveal;
uniform vec3 uAntler; uniform float uAntlerI;
float h12(vec2 p){vec3 p3=fract(vec3(p.xyx)*.1031);p3+=dot(p3,p3.yzx+33.33);return fract((p3.x+p3.y)*p3.z);}
float vn(vec2 p){vec2 i=floor(p),f=fract(p);vec2 u=f*f*(3.-2.*f);
  return mix(mix(h12(i),h12(i+vec2(1,0)),u.x),mix(h12(i+vec2(0,1)),h12(i+vec2(1,1)),u.x),u.y);}
float fbmS(vec2 p){float s=0.,a=.5;for(int i=0;i<4;i++){s+=a*vn(p);p=p*2.03+17.1;a*=.5;}return s;}
float waveLit(vec2 p){return uWaveR<0.?0.:smoothstep(0.,7.,uWaveR-length(p-uWaveC));}
float waveEdge(vec2 p){if(uWaveR<0.)return 0.;float x=uWaveR-length(p-uWaveC);return uWaveI*exp(-x*x*.09);}
float trailGlow(vec3 p,float r){float g=0.;for(int i=0;i<8;i++){g=max(g,uTrailW[i]*smoothstep(r,0.,distance(p,uTrail[i])));}return g;}
float antlerLight(vec3 p,float r){return uAntlerI*smoothstep(r,0.,distance(p,uAntler));}
`;

// Inject code into a built-in material, keeping its lighting, shadows and fog.
let _patchId = 0;
function patch(mat, o = {}) {
  const key = 'patch' + (++_patchId);
  mat.customProgramCacheKey = () => key;
  mat.onBeforeCompile = (sh) => {
    for (const k in U) sh.uniforms[k] = U[k];
    if (o.uniforms) for (const k in o.uniforms) sh.uniforms[k] = o.uniforms[k];
    const inst = '#ifdef USE_INSTANCING\n#define INSTM instanceMatrix\n#else\n#define INSTM mat4(1.0)\n#endif\n';
    sh.vertexShader = GLSL_COMMON + inst + (o.vHead || '') + '\n' +
      sh.vertexShader.replace('#include <begin_vertex>', '#include <begin_vertex>\n' + (o.vBegin || '') + '\n');
    sh.fragmentShader = GLSL_COMMON + (o.fHead || '') + '\n' +
      sh.fragmentShader.replace('#include <emissivemap_fragment>', '#include <emissivemap_fragment>\n' + (o.fEmit || '') + '\n');
  };
  return mat;
}

// Soft round sprite texture used by several particle systems.
function makeSoftTexture(size = 64) {
  const c = document.createElement('canvas'); c.width = c.height = size;
  const g = c.getContext('2d');
  const grd = g.createRadialGradient(size / 2, size / 2, 0, size / 2, size / 2, size / 2);
  grd.addColorStop(0, 'rgba(255,255,255,1)');
  grd.addColorStop(.35, 'rgba(255,255,255,.45)');
  grd.addColorStop(1, 'rgba(255,255,255,0)');
  g.fillStyle = grd; g.fillRect(0, 0, size, size);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace;
  return t;
}
