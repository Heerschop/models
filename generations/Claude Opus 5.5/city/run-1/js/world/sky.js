// Sky dome and a stack of cloud slices the opening shot descends through.
import * as THREE from 'three';

const SKY_VERT = /* glsl */ `
varying vec3 vDir;
void main() {
  vDir = normalize( position );
  vec4 p = projectionMatrix * viewMatrix * vec4( position + cameraPosition, 1.0 );
  gl_Position = p.xyww; // depth = 1: always behind everything
}`;

const SKY_FRAG = /* glsl */ `
uniform sampler2D tNoise;
uniform float uTime;
uniform float uDawn;
uniform float uCloudOpen;
uniform float uLightning;
uniform vec3 uSunDir;
uniform vec3 uFogColor;
uniform vec3 uZenith;
uniform vec3 uHorizon;
uniform vec3 uGlow;
uniform vec3 uSunColor;
varying vec3 vDir;

float clouds( vec2 p, float cover ) {
  float n = texture2D( tNoise, p * 0.11 ).r * 0.6 + texture2D( tNoise, p * 0.37 + 0.3 ).g * 0.28
          + texture2D( tNoise, p * 1.13 ).a * 0.12;
  return smoothstep( 1.0 - cover, 1.0 - cover + 0.28, n );
}

void main() {
  vec3 d = normalize( vDir );
  float h = d.y;
  float sunDot = dot( d, uSunDir );

  // Base gradient.
  vec3 sky = mix( uHorizon, uZenith, pow( clamp( h, 0.0, 1.0 ), 0.45 ) );
  // Light pollution glow at night, warm horizon band at dawn.
  sky += uGlow * exp( -max( h, 0.0 ) * 9.0 );
  float sunSide = 0.5 + 0.5 * sunDot;
  sky += uSunColor * uDawn * pow( sunSide, 6.0 ) * exp( -max( h, 0.0 ) * 5.0 ) * 0.9;

  // Cloud deck projected onto a plane overhead.
  float cover = mix( 0.98, 0.5, uCloudOpen );
  // A gap tears open around the sun as the weather breaks.
  cover -= smoothstep( 0.55, 1.0, sunDot ) * uCloudOpen * 0.5;
  vec2 cp = d.xz / ( max( h, 0.0 ) + 0.06 ) * 0.5 + vec2( uTime * 0.004, uTime * 0.0015 );
  float c = clouds( cp, cover );
  float cThick = clouds( cp + 0.07, cover * 0.9 );
  vec3 cloudNight = mix( vec3( 0.035, 0.04, 0.055 ), uGlow * 1.6 + vec3( 0.02, 0.02, 0.03 ), exp( -max( h, 0.0 ) * 4.0 ) );
  vec3 cloudDawn = mix( vec3( 0.35, 0.33, 0.38 ), uSunColor * 1.4, pow( sunSide, 3.0 ) * ( 1.0 - cThick * 0.6 ) );
  vec3 cloudCol = mix( cloudNight, cloudDawn, uDawn );
  // Silver lining where thin cloud meets the sun.
  cloudCol += uSunColor * uDawn * pow( max( sunDot, 0.0 ), 24.0 ) * ( 1.0 - cThick ) * 4.0;
  cloudCol += vec3( 0.55, 0.6, 0.8 ) * uLightning * ( 0.4 + cThick );
  float cloudAlpha = c * smoothstep( -0.02, 0.12, h );
  sky = mix( sky, cloudCol, cloudAlpha );

  // Sun disc and halo through the gaps.
  float visible = 1.0 - cloudAlpha * 0.92;
  sky += uSunColor * uDawn * ( pow( max( sunDot, 0.0 ), 12.0 ) * 0.5 + pow( max( sunDot, 0.0 ), 180.0 ) * 3.0 ) * visible;
  sky += uSunColor * uDawn * smoothstep( 0.99965, 0.99985, sunDot ) * 60.0 * visible;

  // Melt into the fog at the horizon so the far city has no hard edge.
  sky = mix( uFogColor, sky, smoothstep( -0.04, 0.16, h ) );
  gl_FragColor = vec4( sky, 1.0 );
}`;

const CLOUD_VERT = /* glsl */ `
#include <fog_pars_vertex>
varying vec3 vWorld;
void main() {
  vec4 wp = modelMatrix * vec4( position, 1.0 );
  vWorld = wp.xyz;
  vec4 mvPosition = viewMatrix * wp;
  gl_Position = projectionMatrix * mvPosition;
  #include <fog_vertex>
}`;

const CLOUD_FRAG = /* glsl */ `
#include <fog_pars_fragment>
uniform sampler2D tNoise;
uniform float uTime;
uniform float uLayer;
uniform float uDawn;
uniform float uCloudOpen;
uniform float uLightning;
uniform vec3 uLit;
uniform vec3 uShade;
uniform vec3 uSunDir;
varying vec3 vWorld;
void main() {
  vec2 p = vWorld.xz * 0.00042 + vec2( uTime * 0.0012, uTime * 0.0004 ) * ( 1.0 + uLayer * 0.15 );
  float n = texture2D( tNoise, p ).r * 0.62 + texture2D( tNoise, p * 3.1 + uLayer * 0.13 ).g * 0.28
          + texture2D( tNoise, p * 9.0 - uLayer * 0.21 ).a * 0.1;
  float mid = 1.0 - abs( uLayer - 0.5 ) * 2.0;
  float cover = mix( 0.62, 0.28, uCloudOpen ) + mid * 0.08;
  float dens = smoothstep( 1.0 - cover, 1.0 - cover + 0.25, n );
  // Thin out when the camera is close to the slice so crossing it is soft.
  float camDist = abs( cameraPosition.y - vWorld.y );
  float near = smoothstep( 4.0, 40.0, camDist );
  // Fade at the far edges of the slice.
  float r = length( vWorld.xz - cameraPosition.xz );
  float edge = 1.0 - smoothstep( 3500.0, 6000.0, r );
  float a = dens * 0.22 * near * edge * ( 1.0 - uCloudOpen * 0.55 );
  vec3 col = mix( uShade, uLit, uLayer * 0.7 + n * 0.3 );
  col += vec3( 0.5, 0.55, 0.75 ) * uLightning * 0.6;
  gl_FragColor = vec4( col, a );
  #include <fog_fragment>
}`;

export class Sky {
  constructor(scene, noiseTex) {
    this.uniforms = {
      tNoise: { value: noiseTex },
      uTime: { value: 0 },
      uDawn: { value: 0 },
      uCloudOpen: { value: 0 },
      uLightning: { value: 0 },
      uSunDir: { value: new THREE.Vector3(0, 0.1, -1).normalize() },
      uFogColor: { value: new THREE.Color() },
      uZenith: { value: new THREE.Color() },
      uHorizon: { value: new THREE.Color() },
      uGlow: { value: new THREE.Color() },
      uSunColor: { value: new THREE.Color() },
    };
    const dome = new THREE.Mesh(
      new THREE.SphereGeometry(100, 48, 24),
      new THREE.ShaderMaterial({
        vertexShader: SKY_VERT,
        fragmentShader: SKY_FRAG,
        uniforms: this.uniforms,
        side: THREE.BackSide,
        depthWrite: false,
        depthFunc: THREE.LessEqualDepth,
      })
    );
    dome.frustumCulled = false;
    dome.renderOrder = -10;
    scene.add(dome);
    this.dome = dome;

    // Cloud slices.
    this.slices = [];
    const geo = new THREE.PlaneGeometry(12000, 12000, 1, 1);
    geo.rotateX(-Math.PI / 2);
    const N = 7;
    for (let i = 0; i < N; i++) {
      const u = {
        ...THREE.UniformsLib.fog,
        tNoise: { value: noiseTex },
        uTime: this.uniforms.uTime,
        uLayer: { value: i / (N - 1) },
        uDawn: this.uniforms.uDawn,
        uCloudOpen: this.uniforms.uCloudOpen,
        uLightning: this.uniforms.uLightning,
        uLit: { value: new THREE.Color() },
        uShade: { value: new THREE.Color() },
        uSunDir: this.uniforms.uSunDir,
      };
      const m = new THREE.Mesh(
        geo,
        new THREE.ShaderMaterial({
          vertexShader: CLOUD_VERT,
          fragmentShader: CLOUD_FRAG,
          uniforms: u,
          transparent: true,
          depthWrite: false,
          side: THREE.DoubleSide,
          fog: true,
        })
      );
      m.position.y = 250 + i * 17;
      m.frustumCulled = false;
      m.renderOrder = 5;
      m.layers.set(0);
      scene.add(m);
      this.slices.push(m);
    }
    this.litColor = new THREE.Color();
    this.shadeColor = new THREE.Color();
  }

  update(time, atmo) {
    const u = this.uniforms;
    u.uTime.value = time;
    u.uDawn.value = atmo.dawn;
    u.uCloudOpen.value = atmo.cloudOpen;
    u.uLightning.value = atmo.lightning;
    u.uSunDir.value.copy(atmo.sunDir);
    u.uFogColor.value.copy(atmo.fogColor);
    u.uZenith.value.copy(atmo.zenith);
    u.uHorizon.value.copy(atmo.horizon);
    u.uGlow.value.copy(atmo.glow);
    u.uSunColor.value.copy(atmo.sunColor);
    // Cloud slices: lit from below by the city at night, from above by the sun at dawn.
    this.shadeColor.copy(atmo.cloudShade);
    this.litColor.copy(atmo.cloudLit);
    for (const s of this.slices) {
      s.material.uniforms.uLit.value.copy(this.litColor);
      s.material.uniforms.uShade.value.copy(this.shadeColor);
    }
  }
}

