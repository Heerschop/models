// The film's lens and lab: depth of field, bloom, anamorphic streaks, light
// shafts, ACES tone mapping, colour grade, grain, vignette and letterbox.
//
// The scene renders once into an HDR, multisampled target with a depth
// texture. Everything after that is a handful of full-screen passes.
import * as THREE from 'three';

const VERT = /* glsl */ `
varying vec2 vUv;
void main() {
  vUv = uv;
  gl_Position = vec4( position.xy, 0.0, 1.0 );
}`;

function fsMaterial(fragmentShader, uniforms, extra = {}) {
  return new THREE.ShaderMaterial({
    vertexShader: VERT,
    fragmentShader,
    uniforms,
    depthTest: false,
    depthWrite: false,
    ...extra,
  });
}

const BRIGHT_FRAG = /* glsl */ `
uniform sampler2D tInput;
uniform vec2 texel;
uniform float threshold;
uniform float knee;
varying vec2 vUv;
vec3 pre( vec2 uv ) {
  vec3 c = min( texture2D( tInput, uv ).rgb, vec3( 40.0 ) );
  float br = max( c.r, max( c.g, c.b ) );
  float soft = clamp( br - threshold + knee, 0.0, 2.0 * knee );
  soft = soft * soft / ( 4.0 * knee + 1e-4 );
  float contrib = max( soft, br - threshold ) / max( br, 1e-4 );
  return c * contrib;
}
void main() {
  vec3 c = pre( vUv + texel * vec2( -0.5, -0.5 ) ) + pre( vUv + texel * vec2( 0.5, -0.5 ) )
         + pre( vUv + texel * vec2( -0.5, 0.5 ) ) + pre( vUv + texel * vec2( 0.5, 0.5 ) );
  gl_FragColor = vec4( c * 0.25, 1.0 );
}`;

// 13-tap downsample (Jimenez, "Next Generation Post Processing in Call of Duty").
const DOWN_FRAG = /* glsl */ `
uniform sampler2D tInput;
uniform vec2 texel;
varying vec2 vUv;
void main() {
  vec2 t = texel;
  vec3 a = texture2D( tInput, vUv + t * vec2( -2.0, 2.0 ) ).rgb;
  vec3 b = texture2D( tInput, vUv + t * vec2( 0.0, 2.0 ) ).rgb;
  vec3 c = texture2D( tInput, vUv + t * vec2( 2.0, 2.0 ) ).rgb;
  vec3 d = texture2D( tInput, vUv + t * vec2( -2.0, 0.0 ) ).rgb;
  vec3 e = texture2D( tInput, vUv ).rgb;
  vec3 f = texture2D( tInput, vUv + t * vec2( 2.0, 0.0 ) ).rgb;
  vec3 g = texture2D( tInput, vUv + t * vec2( -2.0, -2.0 ) ).rgb;
  vec3 h = texture2D( tInput, vUv + t * vec2( 0.0, -2.0 ) ).rgb;
  vec3 i = texture2D( tInput, vUv + t * vec2( 2.0, -2.0 ) ).rgb;
  vec3 j = texture2D( tInput, vUv + t * vec2( -1.0, 1.0 ) ).rgb;
  vec3 k = texture2D( tInput, vUv + t * vec2( 1.0, 1.0 ) ).rgb;
  vec3 l = texture2D( tInput, vUv + t * vec2( -1.0, -1.0 ) ).rgb;
  vec3 m = texture2D( tInput, vUv + t * vec2( 1.0, -1.0 ) ).rgb;
  vec3 col = e * 0.125 + ( a + c + g + i ) * 0.03125 + ( b + d + f + h ) * 0.0625 + ( j + k + l + m ) * 0.125;
  gl_FragColor = vec4( col, 1.0 );
}`;

const UP_FRAG = /* glsl */ `
uniform sampler2D tInput;
uniform vec2 texel;
uniform float radius;
uniform float weight;
varying vec2 vUv;
void main() {
  vec2 t = texel * radius;
  vec3 s = texture2D( tInput, vUv + vec2( -t.x, t.y ) ).rgb
         + texture2D( tInput, vUv + vec2( 0.0, t.y ) ).rgb * 2.0
         + texture2D( tInput, vUv + vec2( t.x, t.y ) ).rgb
         + texture2D( tInput, vUv + vec2( -t.x, 0.0 ) ).rgb * 2.0
         + texture2D( tInput, vUv ).rgb * 4.0
         + texture2D( tInput, vUv + vec2( t.x, 0.0 ) ).rgb * 2.0
         + texture2D( tInput, vUv + vec2( -t.x, -t.y ) ).rgb
         + texture2D( tInput, vUv + vec2( 0.0, -t.y ) ).rgb * 2.0
         + texture2D( tInput, vUv + vec2( t.x, -t.y ) ).rgb;
  gl_FragColor = vec4( s / 16.0 * weight, 1.0 );
}`;

// Screen-space light shafts: march towards the sun through sky pixels.
const RAYS_FRAG = /* glsl */ `
uniform sampler2D tScene;
uniform sampler2D tDepth;
uniform vec2 sunUv;
uniform float density;
varying vec2 vUv;
const int STEPS = 56;
float hash( vec2 p ) { vec3 p3 = fract( vec3( p.xyx ) * 0.1031 ); p3 += dot( p3, p3.yzx + 33.33 ); return fract( ( p3.x + p3.y ) * p3.z ); }
void main() {
  vec2 delta = ( sunUv - vUv ) * density / float( STEPS );
  vec2 uv = vUv + delta * hash( vUv * 913.0 );
  float decay = 1.0;
  vec3 sum = vec3( 0.0 );
  for ( int i = 0; i < STEPS; i++ ) {
    uv += delta;
    if ( uv.x < 0.0 || uv.x > 1.0 || uv.y < 0.0 || uv.y > 1.0 ) break;
    float sky = step( 0.99995, texture2D( tDepth, uv ).x );
    vec3 c = min( texture2D( tScene, uv ).rgb, vec3( 6.0 ) );
    sum += c * sky * decay;
    decay *= 0.962;
  }
  gl_FragColor = vec4( sum / float( STEPS ), 1.0 );
}`;

const COMPOSITE_FRAG = /* glsl */ `
uniform sampler2D tScene;
uniform sampler2D tDepth;
uniform sampler2D tBloom;
uniform sampler2D tStreak;
uniform sampler2D tRays;
uniform vec2 resolution;
uniform float cameraNear;
uniform float cameraFar;
uniform float focusDist;
uniform float aperture;
uniform float maxBlur;
uniform float bloomStrength;
uniform float streakStrength;
uniform float raysStrength;
uniform vec3 raysColor;
uniform float exposure;
uniform float saturation;
uniform float contrast;
uniform vec3 shadowTint;
uniform vec3 highlightTint;
uniform float vignette;
uniform float grain;
uniform float aberration;
uniform float letterbox;
uniform float fade;
uniform float flash;
uniform float time;
varying vec2 vUv;

#ifndef DOF_SAMPLES
#define DOF_SAMPLES 22
#endif

float linearDepth( float d ) {
  float z = d * 2.0 - 1.0;
  return 2.0 * cameraNear * cameraFar / ( cameraFar + cameraNear - z * ( cameraFar - cameraNear ) );
}
float coc( float z ) {
  return clamp( aperture * abs( z - focusDist ) / max( z, 1e-3 ), 0.0, 1.0 ) * maxBlur;
}
float hash( vec2 p ) { vec3 p3 = fract( vec3( p.xyx ) * 0.1031 ); p3 += dot( p3, p3.yzx + 33.33 ); return fract( ( p3.x + p3.y ) * p3.z ); }

vec3 depthOfField( vec2 uv ) {
  vec3 center = texture2D( tScene, uv ).rgb;
  if ( maxBlur < 0.5 ) return center;
  float cz = linearDepth( texture2D( tDepth, uv ).x );
  float cc = coc( cz );
  vec3 acc = center;
  float wsum = 1.0;
  float rot = hash( uv * resolution ) * 6.2831;
  for ( int i = 0; i < DOF_SAMPLES; i++ ) {
    float fi = float( i ) + 0.5;
    float r = sqrt( fi / float( DOF_SAMPLES ) ) * maxBlur;
    float a = fi * 2.39996323 + rot;
    vec2 suv = uv + vec2( cos( a ), sin( a ) ) * r / resolution;
    float sz = linearDepth( texture2D( tDepth, suv ).x );
    float sc = coc( sz );
    // A background sample may not blur over a sharper foreground.
    float c = sz > cz ? min( sc, cc ) : sc;
    float w = smoothstep( r - 1.5, r + 0.5, c );
    acc += min( texture2D( tScene, suv ).rgb, vec3( 64.0 ) ) * w;
    wsum += w;
  }
  return acc / wsum;
}

const mat3 ACESIn = mat3( vec3( 0.59719, 0.07600, 0.02840 ), vec3( 0.35458, 0.90834, 0.13383 ), vec3( 0.04823, 0.01566, 0.83777 ) );
const mat3 ACESOut = mat3( vec3( 1.60475, -0.10208, -0.00327 ), vec3( -0.53108, 1.10813, -0.07276 ), vec3( -0.07367, -0.00605, 1.07602 ) );
vec3 rrtOdt( vec3 v ) {
  vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
  vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
  return a / b;
}
vec3 aces( vec3 c ) {
  c = ACESIn * c;
  c = rrtOdt( c );
  return clamp( ACESOut * c, 0.0, 1.0 );
}
vec3 toSRGB( vec3 c ) {
  return mix( c * 12.92, 1.055 * pow( c, vec3( 1.0 / 2.4 ) ) - 0.055, step( 0.0031308, c ) );
}

void main() {
  vec2 uv = vUv;
  vec2 centered = uv - 0.5;
  float aspect = resolution.x / resolution.y;

  vec3 col = depthOfField( uv );

  // Lateral chromatic aberration towards the frame edges.
  float edge = dot( centered, centered );
  if ( aberration > 0.0 ) {
    vec2 off = centered * edge * aberration * 0.02;
    col.r = mix( col.r, texture2D( tScene, uv + off ).r, 0.6 );
    col.b = mix( col.b, texture2D( tScene, uv - off ).b, 0.6 );
  }

  vec3 bloom = texture2D( tBloom, uv ).rgb;
  col += bloom * bloomStrength;

  // Anamorphic streak: a horizontal smear of the brightest lights.
  vec3 streak = vec3( 0.0 );
  float sx = 1.0 / resolution.x * 18.0;
  for ( int i = 1; i <= 7; i++ ) {
    float fi = float( i );
    float w = exp( -fi * 0.45 );
    streak += ( texture2D( tStreak, uv + vec2( sx * fi, 0.0 ) ).rgb + texture2D( tStreak, uv - vec2( sx * fi, 0.0 ) ).rgb ) * w;
  }
  col += streak * vec3( 0.35, 0.55, 1.0 ) * streakStrength;

  col += texture2D( tRays, uv ).rgb * raysColor * raysStrength;
  col += flash;

  col *= exposure;
  col = aces( col );
  col = toSRGB( col );

  // Grade in display space.
  float l = dot( col, vec3( 0.2126, 0.7152, 0.0722 ) );
  col = mix( vec3( l ), col, saturation );
  col += shadowTint * ( 1.0 - smoothstep( 0.0, 0.45, l ) ) * 0.07;
  col += highlightTint * smoothstep( 0.45, 1.0, l ) * 0.07;
  col = ( col - 0.5 ) * contrast + 0.5;

  float v = length( centered * vec2( aspect * 0.72, 1.0 ) );
  col *= mix( 1.0, smoothstep( 1.05, 0.25, v ), vignette );

  float n = hash( uv * resolution + fract( time * 7.31 ) * 100.0 ) - 0.5;
  col += n * grain * ( 1.0 - l * 0.6 );
  col += ( hash( uv * resolution.yx + 0.37 ) - 0.5 ) / 255.0;

  // Letterbox: 2.39:1 inside whatever window shape we have.
  float target = min( 1.0, aspect / 2.39 );
  float visible = mix( 1.0, target, letterbox );
  float bar = ( 1.0 - visible ) * 0.5;
  float inFrame = smoothstep( bar - 0.0015, bar + 0.0015, uv.y ) * smoothstep( bar - 0.0015, bar + 0.0015, 1.0 - uv.y );
  col *= inFrame;

  col *= 1.0 - fade;
  gl_FragColor = vec4( clamp( col, 0.0, 1.0 ), 1.0 );
}`;

export class Post {
  constructor(renderer, { quality = 'high' } = {}) {
    this.renderer = renderer;
    this.quality = quality;
    this.renderScale = 1;
    this.camera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.Float32BufferAttribute([-1, -1, 0, 3, -1, 0, -1, 3, 0], 3));
    geo.setAttribute('uv', new THREE.Float32BufferAttribute([0, 0, 2, 0, 0, 2], 2));
    this.quad = new THREE.Mesh(geo, null);
    this.quad.frustumCulled = false;

    const hdr = { type: THREE.HalfFloatType, depthBuffer: false };
    const depthTexture = new THREE.DepthTexture(1, 1);
    depthTexture.type = THREE.UnsignedIntType;
    this.rtScene = new THREE.WebGLRenderTarget(1, 1, {
      type: THREE.HalfFloatType,
      samples: quality === 'low' ? 0 : 4,
      depthTexture,
    });
    this.rtBright = new THREE.WebGLRenderTarget(1, 1, hdr);
    this.mips = [];
    for (let i = 0; i < 6; i++) this.mips.push(new THREE.WebGLRenderTarget(1, 1, hdr));
    this.rtRays = new THREE.WebGLRenderTarget(1, 1, hdr);
    for (const rt of [this.rtBright, this.rtRays, ...this.mips]) {
      rt.texture.minFilter = THREE.LinearFilter;
      rt.texture.magFilter = THREE.LinearFilter;
      rt.texture.generateMipmaps = false;
    }

    this.brightMat = fsMaterial(BRIGHT_FRAG, {
      tInput: { value: null }, texel: { value: new THREE.Vector2() },
      threshold: { value: 1.0 }, knee: { value: 0.6 },
    });
    this.downMat = fsMaterial(DOWN_FRAG, { tInput: { value: null }, texel: { value: new THREE.Vector2() } });
    this.upMat = fsMaterial(UP_FRAG, {
      tInput: { value: null }, texel: { value: new THREE.Vector2() },
      radius: { value: 1.0 }, weight: { value: 1.0 },
    }, {
      blending: THREE.CustomBlending,
      blendSrc: THREE.OneFactor,
      blendDst: THREE.OneFactor,
      blendEquation: THREE.AddEquation,
    });
    this.raysMat = fsMaterial(RAYS_FRAG, {
      tScene: { value: this.rtScene.texture }, tDepth: { value: depthTexture },
      sunUv: { value: new THREE.Vector2(0.5, 0.5) }, density: { value: 0.9 },
    });
    this.compMat = fsMaterial(COMPOSITE_FRAG, {
      tScene: { value: this.rtScene.texture },
      tDepth: { value: depthTexture },
      tBloom: { value: this.mips[0].texture },
      tStreak: { value: this.mips[2].texture },
      tRays: { value: this.rtRays.texture },
      resolution: { value: new THREE.Vector2(1, 1) },
      cameraNear: { value: 0.1 }, cameraFar: { value: 1000 },
      focusDist: { value: 10 }, aperture: { value: 0 }, maxBlur: { value: 0 },
      bloomStrength: { value: 0.9 }, streakStrength: { value: 0.25 },
      raysStrength: { value: 0 }, raysColor: { value: new THREE.Color(1, 0.8, 0.6) },
      exposure: { value: 1 }, saturation: { value: 1 }, contrast: { value: 1.05 },
      shadowTint: { value: new THREE.Vector3(-0.2, 0.1, 0.35) },
      highlightTint: { value: new THREE.Vector3(0.35, 0.15, -0.15) },
      vignette: { value: 0.5 }, grain: { value: 0.035 }, aberration: { value: 1 },
      letterbox: { value: 0 }, fade: { value: 0 }, flash: { value: 0 }, time: { value: 0 },
    });
    if (quality === 'low') this.compMat.defines.DOF_SAMPLES = 14;

    this.size = new THREE.Vector2(1, 1);
    this._sun = new THREE.Vector3();
  }

  setSize(width, height) {
    // width/height are drawing-buffer pixels.
    this.size.set(width, height);
    const w = Math.max(2, Math.round(width * this.renderScale));
    const h = Math.max(2, Math.round(height * this.renderScale));
    this.rtScene.setSize(w, h);
    const hw = Math.max(2, w >> 1), hh = Math.max(2, h >> 1);
    this.rtBright.setSize(hw, hh);
    let mw = hw, mh = hh;
    for (const m of this.mips) {
      m.setSize(Math.max(2, mw), Math.max(2, mh));
      mw >>= 1; mh >>= 1;
    }
    this.rtRays.setSize(Math.max(2, w >> 2), Math.max(2, h >> 2));
    this.compMat.uniforms.resolution.value.set(w, h);
  }

  setRenderScale(s) {
    if (Math.abs(s - this.renderScale) < 0.01) return;
    this.renderScale = s;
    this.setSize(this.size.x, this.size.y);
  }

  _pass(mat, target) {
    this.quad.material = mat;
    this.renderer.setRenderTarget(target);
    this.renderer.render(this.quad, this.camera);
  }

  render(scene, camera, p) {
    const r = this.renderer;
    r.setRenderTarget(this.rtScene);
    r.clear();
    r.render(scene, camera);

    // Bloom chain.
    const bm = this.brightMat.uniforms;
    bm.tInput.value = this.rtScene.texture;
    bm.texel.value.set(1 / this.rtScene.width, 1 / this.rtScene.height);
    bm.threshold.value = p.bloomThreshold ?? 1.0;
    this._pass(this.brightMat, this.rtBright);
    let src = this.rtBright;
    for (const m of this.mips) {
      this.downMat.uniforms.tInput.value = src.texture;
      this.downMat.uniforms.texel.value.set(1 / src.width, 1 / src.height);
      this._pass(this.downMat, m);
      src = m;
    }
    const um = this.upMat.uniforms;
    for (let i = this.mips.length - 2; i >= 0; i--) {
      const from = this.mips[i + 1];
      um.tInput.value = from.texture;
      um.texel.value.set(1 / from.width, 1 / from.height);
      um.weight.value = 0.85;
      this.renderer.autoClear = false;
      this._pass(this.upMat, this.mips[i]);
      this.renderer.autoClear = true;
    }

    // Light shafts, only when the sun is in front of the lens.
    const c = this.compMat.uniforms;
    let rays = p.rays || 0;
    if (rays > 0.001 && p.sunDir) {
      this._sun.copy(p.sunDir).multiplyScalar(5000).add(camera.position).project(camera);
      const facing = this._sun.z < 1 ? 1 : 0;
      const sx = this._sun.x * 0.5 + 0.5, sy = this._sun.y * 0.5 + 0.5;
      const off = Math.max(Math.abs(sx - 0.5), Math.abs(sy - 0.5));
      rays *= facing * THREE.MathUtils.clamp(1.6 - off * 1.4, 0, 1);
      if (rays > 0.001) {
        this.raysMat.uniforms.sunUv.value.set(sx, sy);
        this._pass(this.raysMat, this.rtRays);
      }
    }
    if (rays <= 0.001) {
      r.setRenderTarget(this.rtRays);
      r.clear();
    }

    c.cameraNear.value = camera.near;
    c.cameraFar.value = camera.far;
    c.focusDist.value = p.focus ?? 10;
    c.aperture.value = p.aperture ?? 0;
    c.maxBlur.value = (p.aperture ?? 0) > 0.001 ? (this.rtScene.height / 1080) * (p.maxBlur ?? 14) : 0;
    c.bloomStrength.value = p.bloom ?? 0.9;
    c.streakStrength.value = p.streak ?? 0.2;
    c.raysStrength.value = rays;
    if (p.raysColor) c.raysColor.value.copy(p.raysColor);
    c.exposure.value = p.exposure ?? 1;
    c.saturation.value = p.saturation ?? 1;
    c.contrast.value = p.contrast ?? 1.05;
    if (p.shadowTint) c.shadowTint.value.copy(p.shadowTint);
    if (p.highlightTint) c.highlightTint.value.copy(p.highlightTint);
    c.vignette.value = p.vignette ?? 0.5;
    c.grain.value = p.grain ?? 0.035;
    c.aberration.value = p.aberration ?? 1;
    c.letterbox.value = p.letterbox ?? 0;
    c.fade.value = p.fade ?? 0;
    c.flash.value = p.flash ?? 0;
    c.time.value = p.time ?? 0;
    this._pass(this.compMat, null);
  }

  dispose() {
    for (const rt of [this.rtScene, this.rtBright, this.rtRays, ...this.mips]) rt.dispose();
    for (const m of [this.brightMat, this.downMat, this.upMat, this.raysMat, this.compMat]) m.dispose();
    this.quad.geometry.dispose();
  }
}
