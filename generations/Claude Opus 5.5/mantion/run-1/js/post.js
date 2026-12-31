// HDR post pipeline: physically based bloom pyramid, grading, lens, grain, dissolve transitions.
import * as THREE from 'three';
import { NOISE } from './kit.js';

const VS = `varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }`;

const DOWN = `uniform sampler2D tSrc; uniform vec2 uTexel; uniform float uKaris; varying vec2 vUv;
vec3 s(vec2 o){ vec3 v = texture2D(tSrc, vUv + o * uTexel).rgb; return (any(isnan(v)) || any(isinf(v))) ? vec3(0.0) : min(v, vec3(2e3)); }
float lum(vec3 c){ return dot(c, vec3(0.2126, 0.7152, 0.0722)); }
void main(){
  vec3 A=s(vec2(-2.,2.)),B=s(vec2(0.,2.)),C=s(vec2(2.,2.)),D=s(vec2(-1.,1.)),E=s(vec2(1.,1.)),F=s(vec2(-2.,0.)),G=s(vec2(0.,0.)),H=s(vec2(2.,0.)),I=s(vec2(-1.,-1.)),J=s(vec2(1.,-1.)),K=s(vec2(-2.,-2.)),L=s(vec2(0.,-2.)),M=s(vec2(2.,-2.));
  vec3 g0=(D+E+I+J)*0.25, g1=(A+B+F+G)*0.25, g2=(B+C+G+H)*0.25, g3=(F+G+K+L)*0.25, g4=(G+H+L+M)*0.25;
  vec3 c;
  if (uKaris > 0.5) {
    float w0=0.5/(1.0+lum(g0)), w1=0.125/(1.0+lum(g1)), w2=0.125/(1.0+lum(g2)), w3=0.125/(1.0+lum(g3)), w4=0.125/(1.0+lum(g4));
    c = (g0*w0+g1*w1+g2*w2+g3*w3+g4*w4) / (w0+w1+w2+w3+w4);
  } else c = g0*0.5 + (g1+g2+g3+g4)*0.125;
  gl_FragColor = vec4(max(c, vec3(0.0)), 1.0);
}`;

const UP = `uniform sampler2D tSrc; uniform vec2 uTexel; varying vec2 vUv;
void main(){
  vec2 d = uTexel;
  vec3 c = texture2D(tSrc, vUv).rgb * 4.0
    + (texture2D(tSrc, vUv + vec2(d.x, 0.)).rgb + texture2D(tSrc, vUv - vec2(d.x, 0.)).rgb + texture2D(tSrc, vUv + vec2(0., d.y)).rgb + texture2D(tSrc, vUv - vec2(0., d.y)).rgb) * 2.0
    + (texture2D(tSrc, vUv + d).rgb + texture2D(tSrc, vUv - d).rgb + texture2D(tSrc, vUv + vec2(d.x, -d.y)).rgb + texture2D(tSrc, vUv + vec2(-d.x, d.y)).rgb);
  gl_FragColor = vec4(c / 16.0, 1.0);
}`;

const COMP = NOISE + `
uniform sampler2D tScene, tBloom, tPrev;
uniform vec2 uRes; uniform float uTime, uExposure, uBloom, uBoost, uCA, uGrain, uVignette, uSat, uContrast, uFade, uWhite, uTrans, uEdge, uGlitch, uFlash;
uniform vec3 uLift, uGain, uTintS, uTintH;
varying vec2 vUv;
vec3 aces(vec3 x){ return clamp((x * (2.51 * x + 0.03)) / (x * (2.43 * x + 0.59) + 0.14), 0.0, 1.0); }
void main(){
  vec2 uv = vUv, c = uv - 0.5;
  float asp = uRes.x / uRes.y;
  float r2 = dot(c * vec2(asp, 1.0), c * vec2(asp, 1.0));
  uv = 0.5 + c * (1.0 - 0.025 * r2);
  if (uGlitch > 0.001) {
    float row = floor(uv.y * 48.0), tt = floor(uTime * 30.0);
    float jump = step(0.75, hash12(vec2(row, tt))) * (hash12(vec2(tt, row * 3.1)) - 0.5);
    uv.x += (jump * 0.05 + sin(uv.y * 90.0 + uTime * 40.0) * 0.002) * uGlitch;
  }
  vec2 dir = uv - 0.5;
  float ca = uCA * (0.3 + r2 * 3.0) + uGlitch * 0.012;
  vec3 col;
  col.r = texture2D(tScene, uv - dir * ca).r;
  col.g = texture2D(tScene, uv).g;
  col.b = texture2D(tScene, uv + dir * ca).b;
  if (any(isnan(col)) || any(isinf(col))) col = vec3(0.0);
  vec3 bloom = texture2D(tBloom, uv).rgb / 6.0;
  float edge = smoothstep(0.06, 0.55, r2) * uEdge;
  col = mix(col, bloom, edge);
  col = mix(col, bloom, uBloom) + max(bloom - 0.6, 0.0) * uBoost;
  col *= uExposure * (1.0 + uFlash);
  float l = dot(col, vec3(0.2126, 0.7152, 0.0722));
  col = mix(vec3(l), col, uSat);
  col *= mix(uTintS, uTintH, smoothstep(0.0, 0.7, l));
  col = aces(col);
  col = pow(col, vec3(1.0 / 2.2));
  col = clamp((col - 0.5) * uContrast + 0.5, 0.0, 1.0);
  col = col * uGain + uLift * (1.0 - col);
  float vig = smoothstep(1.25, 0.25, length(c * vec2(asp * 0.85, 1.0)) * 1.25);
  col *= mix(1.0, vig, uVignette);
  float lg = dot(col, vec3(0.333));
  col += (hash12(vUv * uRes + fract(uTime * 7.13) * 431.0) - 0.5) * uGrain * (1.15 - lg);
  if (uTrans < 1.0) {
    vec3 prev = texture2D(tPrev, vUv).rgb;
    float n = fbm(vUv * vec2(asp, 1.0) * 2.6 + 3.1) * 0.8 + length(c * vec2(asp, 1.0)) * 0.3;
    float th = uTrans * 1.4 - 0.2;
    float m = smoothstep(th - 0.07, th + 0.07, n);
    float rim = smoothstep(0.09, 0.0, abs(n - th)) * (1.0 - uTrans) * uTrans * 4.0;
    col = mix(col, prev, m) + rim * vec3(0.5, 0.58, 0.72) * 0.22;
  }
  col = mix(col, vec3(1.0, 0.985, 0.96), uWhite);
  col *= 1.0 - uFade;
  col += (hash12(gl_FragCoord.xy + uTime) - 0.5) / 255.0;
  gl_FragColor = vec4(col, 1.0);
}`;

export const GRADE0 = { exposure: 1, sat: 0.85, contrast: 1.06, lift: [0, 0, 0], gain: [1, 1, 1], tintS: [0.85, 0.95, 1.15], tintH: [1.1, 1.0, 0.88], vignette: 0.65, bloom: 0.05, boost: 0.25, ca: 0.0022, grain: 0.05, edge: 0.3 };

export class Post {
  constructor(renderer) {
    this.r = renderer; this.w = 1; this.h = 1;
    const hf = { type: THREE.HalfFloatType, minFilter: THREE.LinearFilter, magFilter: THREE.LinearFilter, depthBuffer: false };
    this.rt = new THREE.WebGLRenderTarget(1, 1, { type: THREE.HalfFloatType, samples: 4, depthBuffer: true });
    this.mips = Array.from({ length: 6 }, () => new THREE.WebGLRenderTarget(1, 1, hf));
    this.prev = new THREE.WebGLRenderTarget(1, 1, hf);
    this.cam = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);
    this.quad = new THREE.Mesh(new THREE.PlaneGeometry(2, 2)); this.quad.frustumCulled = false;
    this.qs = new THREE.Scene(); this.qs.add(this.quad);
    const base = { vertexShader: VS, depthTest: false, depthWrite: false };
    this.down = new THREE.ShaderMaterial({ ...base, uniforms: { tSrc: { value: null }, uTexel: { value: new THREE.Vector2() }, uKaris: { value: 0 } }, fragmentShader: DOWN });
    this.up = new THREE.ShaderMaterial({ ...base, uniforms: { tSrc: { value: null }, uTexel: { value: new THREE.Vector2() } }, fragmentShader: UP, blending: THREE.AdditiveBlending });
    const g = GRADE0, v3 = (a) => new THREE.Vector3(...a);
    this.u = {
      tScene: { value: null }, tBloom: { value: null }, tPrev: { value: this.prev.texture },
      uRes: { value: new THREE.Vector2(1, 1) }, uTime: { value: 0 },
      uExposure: { value: g.exposure }, uBloom: { value: g.bloom }, uBoost: { value: g.boost }, uCA: { value: g.ca }, uGrain: { value: g.grain }, uVignette: { value: g.vignette },
      uSat: { value: g.sat }, uContrast: { value: g.contrast }, uEdge: { value: g.edge },
      uLift: { value: v3(g.lift) }, uGain: { value: v3(g.gain) }, uTintS: { value: v3(g.tintS) }, uTintH: { value: v3(g.tintH) },
      uFade: { value: 1 }, uWhite: { value: 0 }, uTrans: { value: 1 }, uGlitch: { value: 0 }, uFlash: { value: 0 },
    };
    this.comp = new THREE.ShaderMaterial({ ...base, uniforms: this.u, fragmentShader: COMP });
  }
  setSize(w, h) {
    this.w = w; this.h = h; this.rt.setSize(w, h);
    let mw = w, mh = h; for (const m of this.mips) { mw = Math.max(1, mw >> 1); mh = Math.max(1, mh >> 1); m.setSize(mw, mh); }
    this.prev.setSize(w, h); this.u.uRes.value.set(w, h);
  }
  blit(material, target) { this.quad.material = material; this.r.setRenderTarget(target); this.r.render(this.qs, this.cam); }
  render(scene, camera) {
    const r = this.r;
    r.setRenderTarget(this.rt); r.clear(); r.render(scene, camera);
    let src = this.rt.texture, sw = this.w, sh = this.h;
    for (let i = 0; i < this.mips.length; i++) {
      const d = this.down.uniforms; d.tSrc.value = src; d.uTexel.value.set(1 / sw, 1 / sh); d.uKaris.value = i === 0 ? 1 : 0;
      this.blit(this.down, this.mips[i]); src = this.mips[i].texture; sw = this.mips[i].width; sh = this.mips[i].height;
    }
    for (let i = this.mips.length - 1; i > 0; i--) {
      const m = this.mips[i]; this.up.uniforms.tSrc.value = m.texture; this.up.uniforms.uTexel.value.set(1 / m.width, 1 / m.height);
      this.blit(this.up, this.mips[i - 1]);
    }
    this.u.tScene.value = this.rt.texture; this.u.tBloom.value = this.mips[0].texture;
    this.blit(this.comp, null);
  }
  capture() {
    // tPrev must not be bound while we draw into prev, even though uTrans = 1 skips the read: WebGL rejects the draw.
    const t = this.u.uTrans.value; this.u.uTrans.value = 1; this.u.tPrev.value = this.mips[5].texture;
    this.blit(this.comp, this.prev);
    this.u.tPrev.value = this.prev.texture; this.u.uTrans.value = t;
  }
  grade(g) {
    const u = this.u;
    u.uExposure.value = g.exposure; u.uSat.value = g.sat; u.uContrast.value = g.contrast; u.uVignette.value = g.vignette; u.uBloom.value = g.bloom;
    u.uBoost.value = g.boost; u.uCA.value = g.ca; u.uGrain.value = g.grain; u.uEdge.value = g.edge;
    u.uLift.value.set(...g.lift); u.uGain.value.set(...g.gain); u.uTintS.value.set(...g.tintS); u.uTintH.value.set(...g.tintH);
  }
}
