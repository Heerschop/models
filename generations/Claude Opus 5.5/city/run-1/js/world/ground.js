// The wet street: asphalt with worn paint, cracks and patches, raised paving
// slabs, and puddles that hold sharp reflections and rain ripples.
import * as THREE from 'three';
import { SHARED, patchWorld, mergeAll } from './materials.js';
import { LAYER_NO_REFLECT } from './reflection.js';
import { crossStreetCenter, ROAD_HALF, AVENUE_HALF, SIDEWALK_Y } from './city.js';

export const REFLECTION_STRENGTH = { value: 1 };

const PARS = /* glsl */ `
uniform sampler2D tReflect;
uniform float uReflStrength;
uniform float uRain;
varying vec4 vReflCoord;
float gPuddle;
float gDetail;
vec2 gRipple;

// One expanding ring per cell, restarting at a random phase: rain on water.
vec2 ripple( vec2 p, float t ) {
  vec2 cell = floor( p );
  vec2 f = fract( p ) - 0.5;
  float h = h21( cell );
  float phase = fract( t * 0.9 + h );
  vec2 o = ( vec2( h21( cell + 3.1 ), h21( cell + 7.7 ) ) - 0.5 ) * 0.5;
  vec2 d = f - o;
  float r = length( d );
  float ring = phase * 0.55;
  float wave = sin( ( r - ring ) * 70.0 ) * smoothstep( 0.07, 0.0, abs( r - ring ) ) * ( 1.0 - phase );
  return d / ( r + 1e-3 ) * wave;
}
`;

const SURFACE = /* glsl */ `
{
  vec3 wp = vWPos;
  float dist = length( wp - cameraPosition );
  gDetail = 1.0 - smoothstep( 50.0, 260.0, dist );
  vec4 nzL = texture2D( uNoise, wp.xz * 0.017 );
  vec4 nzM = texture2D( uNoise, wp.xz * 0.085 );
  vec4 nzH = texture2D( uNoise, wp.xz * 0.55 );
  vec3 albedo;
  float pBias = 0.0;
#ifdef SIDEWALK
  vec2 tile = wp.xz / vec2( 1.2, 1.2 );
  vec2 tf = fract( tile );
  vec2 tid = floor( tile );
  float jw = 0.035 + fwidth( tile.x ) * 1.5;
  float joint = 1.0 - smoothstep( 0.0, jw, min( min( tf.x, 1.0 - tf.x ), min( tf.y, 1.0 - tf.y ) ) );
  float tv = h21( tid );
  albedo = vec3( 0.25, 0.245, 0.235 ) * ( 0.72 + tv * 0.4 ) * ( 0.8 + nzH.g * 0.4 );
  albedo *= 1.0 - joint * 0.55 * gDetail;
  // Broken and tilted slabs collect water.
  pBias = step( 0.88, tv ) * 0.12 + joint * 0.05;
  float kerb = 1.0 - smoothstep( ${(ROAD_HALF + 0.28).toFixed(2)}, ${(ROAD_HALF + 0.36).toFixed(2)}, abs( wp.x ) );
  albedo = mix( albedo, vec3( 0.33, 0.32, 0.3 ) * ( 0.8 + nzH.r * 0.4 ), kerb );
  // Moss in the joints and along the building line.
  float moss = max( joint * smoothstep( 0.45, 0.7, nzM.a ), smoothstep( ${(AVENUE_HALF - 1.2).toFixed(2)}, ${AVENUE_HALF.toFixed(2)}, abs( wp.x ) ) * smoothstep( 0.35, 0.6, nzM.r ) );
  albedo = mix( albedo, vec3( 0.05, 0.08, 0.03 ), moss * 0.85 );
#else
  albedo = vec3( 0.07, 0.07, 0.075 ) * ( 0.7 + nzH.g * 0.6 ) * ( 0.85 + nzM.r * 0.3 );
  albedo *= mix( 1.0, 0.68, smoothstep( 0.62, 0.66, nzL.r ) );
  float crack = 1.0 - smoothstep( 0.0, 0.03 + fwidth( wp.x ) * 0.05, texture2D( uNoise, wp.xz * 0.045 ).b );
  albedo *= 1.0 - crack * 0.7 * gDetail;
  // Grass and moss creeping out of cracks.
  albedo = mix( albedo, vec3( 0.05, 0.075, 0.025 ), crack * smoothstep( 0.5, 0.7, nzM.a ) * gDetail );
  if ( abs( wp.x ) < ${ROAD_HALF.toFixed(1)} ) {
    float ax = abs( wp.x );
    float aaw = fwidth( wp.x ) * 1.5;
    float centre = 1.0 - smoothstep( 0.06, 0.08 + aaw, abs( ax - 0.18 ) );
    float lane = ( 1.0 - smoothstep( 0.06, 0.08 + aaw, abs( ax - 3.5 ) ) ) * step( 0.5, fract( wp.z / 9.0 ) );
    float edge = 1.0 - smoothstep( 0.06, 0.08 + aaw, abs( ax - 6.55 ) );
    float k = floor( ( wp.z - 52.0 ) / 98.0 + 0.5 );
    float dz = wp.z - ( 52.0 + 98.0 * k );
    float zebra = step( abs( abs( dz ) - 8.5 ), 1.6 ) * step( 0.5, fract( wp.x / 1.1 ) ) * step( ax, 6.3 );
    float paint = max( max( centre, lane ), max( edge, zebra ) );
    vec3 paintCol = centre > 0.5 ? vec3( 0.8, 0.56, 0.14 ) : vec3( 0.78 );
    paint *= smoothstep( 0.3, 0.62, nzH.r * 0.7 + nzM.g * 0.6 );
    albedo = mix( albedo, paintCol * 0.55, paint );
    // Water gathers along the kerbs.
    pBias = smoothstep( 4.5, 6.9, ax ) * 0.16;
  }
#endif
  float pn = nzL.a * 0.72 + nzM.a * 0.28 + pBias;
  gPuddle = smoothstep( 0.565, 0.6, pn );
  albedo *= mix( 1.0, 0.5, uWet );
  albedo = mix( albedo, albedo * 0.3, gPuddle );
  float rough = mix( 0.88, mix( 0.36, 0.55, nzH.g ), uWet );
  rough = mix( rough, 0.03, gPuddle * max( uWet, 0.7 ) );
  vec2 rp = ripple( wp.xz * 4.0, uTime ) + ripple( wp.xz * 5.7 + 3.3, uTime * 1.13 + 0.5 );
  gRipple = rp * uRain * ( 0.3 + gPuddle * 0.9 ) * gDetail;
  vec3 dN = vec3( gRipple.x, 0.0, gRipple.y ) * 0.35;
  normal = normalize( normal + ( viewMatrix * vec4( dN, 0.0 ) ).xyz );
  diffuseColor.rgb = albedo;
  roughnessFactor = rough;
  metalnessFactor = 0.0;
}
`;

const REFLECT = /* glsl */ `
{
  vec2 ruv = vReflCoord.xy / vReflCoord.w + gRipple * 0.035;
  vec3 V = normalize( cameraPosition - vWPos );
  float F = 0.02 + 0.98 * pow( 1.0 - clamp( V.y, 0.0, 1.0 ), 5.0 );
  float lod = mix( 3.6, 0.4, gPuddle );
  float spread = mix( 0.014, 0.002, gPuddle );
  // Wet asphalt smears lights vertically; still water mirrors them.
  vec3 rc = textureLod( tReflect, ruv, lod ).rgb * 0.36
          + ( textureLod( tReflect, ruv + vec2( 0.0, spread ), lod ).rgb + textureLod( tReflect, ruv - vec2( 0.0, spread ), lod ).rgb ) * 0.2
          + ( textureLod( tReflect, ruv + vec2( 0.0, spread * 2.6 ), lod + 0.6 ).rgb + textureLod( tReflect, ruv - vec2( 0.0, spread * 2.6 ), lod + 0.6 ).rgb ) * 0.12;
  float w = mix( mix( 0.05, 0.6, F ) * uWet, mix( 0.35, 1.0, F ), gPuddle );
  w *= uReflStrength;
  outgoingLight = outgoingLight * ( 1.0 - w * 0.6 ) + rc * w;
}
`;

function createGroundMaterial(reflection, sidewalk) {
  const m = new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.6, metalness: 0, envMapIntensity: 0.35 });
  if (sidewalk) m.defines = { SIDEWALK: '' };
  m.onBeforeCompile = (shader) => {
    patchWorld(shader);
    shader.uniforms.tReflect = { value: reflection.rt.texture };
    shader.uniforms.uReflMatrix = { value: reflection.textureMatrix };
    shader.uniforms.uReflStrength = REFLECTION_STRENGTH;
    shader.uniforms.uRain = SHARED.uRain;
    shader.vertexShader = shader.vertexShader
      .replace('#include <common>', '#include <common>\nuniform mat4 uReflMatrix;\nvarying vec4 vReflCoord;')
      .replace('#include <worldpos_vertex>', '#include <worldpos_vertex>\nvReflCoord = uReflMatrix * vec4( vWPos, 1.0 );');
    shader.fragmentShader = shader.fragmentShader
      .replace('void main() {', `${PARS}\nvoid main() {`)
      .replace('#include <lights_physical_fragment>', `${SURFACE}\n#include <lights_physical_fragment>`)
      .replace('#include <opaque_fragment>', `${REFLECT}\n#include <opaque_fragment>`);
  };
  m.customProgramCacheKey = () => (sidewalk ? 'ground-sidewalk' : 'ground-road');
  return m;
}

export function createGround(scene, reflection) {
  const road = new THREE.Mesh(new THREE.PlaneGeometry(9000, 9000, 1, 1).rotateX(-Math.PI / 2), createGroundMaterial(reflection, false));
  road.position.set(0, 0, -700);
  road.receiveShadow = true;
  road.layers.set(LAYER_NO_REFLECT);
  scene.add(road);

  // Raised pavements along the avenue, broken at each cross street.
  const segs = [];
  for (let k = -40; k <= 24; k++) {
    const z0 = crossStreetCenter(k - 1) + 6;
    const z1 = crossStreetCenter(k) - 6;
    if (z1 < -3700 || z0 > 2300) continue;
    for (const side of [-1, 1]) {
      const g = new THREE.BoxGeometry(AVENUE_HALF - ROAD_HALF, SIDEWALK_Y, z1 - z0);
      g.translate(side * (ROAD_HALF + AVENUE_HALF) / 2, SIDEWALK_Y / 2, (z0 + z1) / 2);
      segs.push(g);
    }
  }
  const sidewalk = new THREE.Mesh(mergeAll(segs), createGroundMaterial(reflection, true));
  sidewalk.receiveShadow = true;
  sidewalk.layers.set(LAYER_NO_REFLECT);
  scene.add(sidewalk);
  return { road, sidewalk };
}
