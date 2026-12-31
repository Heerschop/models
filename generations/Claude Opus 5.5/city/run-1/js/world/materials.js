// Shared physically based materials with weathering.
//
// The city has no texture files: grime, rain streaks, moss and wetness are
// computed from world position and one tileable noise texture, injected into
// MeshStandardMaterial so lighting, shadows and fog stay standard.
import * as THREE from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';

// Uniforms every weathered material shares; the world updates them per frame.
export const SHARED = {
  uTime: { value: 0 },
  uWet: { value: 1 },
  uRain: { value: 1 },
  uNoise: { value: null },
  uNeon: { value: 1 },
  uDawn: { value: 0 },
  uWind: { value: 0.4 },
};

export const WORLD_VARYINGS = /* glsl */ `
varying vec3 vWPos;
varying vec3 vWNrm;
`;

export const WORLD_VERTEX = /* glsl */ `
  vec4 _wp = vec4( transformed, 1.0 );
  vec3 _wn = objectNormal;
  #ifdef USE_INSTANCING
    _wp = instanceMatrix * _wp;
    _wn = mat3( instanceMatrix ) * _wn;
  #endif
  _wp = modelMatrix * _wp;
  vWPos = _wp.xyz;
  vWNrm = normalize( mat3( modelMatrix ) * _wn );
`;

export const NOISE_GLSL = /* glsl */ `
uniform sampler2D uNoise;
uniform float uTime;
uniform float uWet;
uniform float uDawn;
float h21( vec2 p ) {
  p = fract( p * vec2( 123.34, 456.21 ) );
  p += dot( p, p + 45.32 );
  return fract( p.x * p.y );
}
// Triplanar sample of the noise texture in world space.
vec4 triNoise( vec3 p, vec3 n, float scale ) {
  vec3 w = abs( n );
  w = w / ( w.x + w.y + w.z + 1e-4 );
  return texture2D( uNoise, p.zy * scale ) * w.x + texture2D( uNoise, p.xz * scale ) * w.y + texture2D( uNoise, p.xy * scale ) * w.z;
}
`;

// Adds world position/normal varyings to a MeshStandardMaterial shader.
export function patchWorld(shader) {
  shader.vertexShader = shader.vertexShader
    .replace('#include <common>', `#include <common>\n${WORLD_VARYINGS}`)
    .replace('#include <begin_vertex>', `#include <begin_vertex>\n${WORLD_VERTEX}`);
  shader.fragmentShader = shader.fragmentShader.replace(
    '#include <common>',
    `#include <common>\n${WORLD_VARYINGS}\n${NOISE_GLSL}`
  );
  Object.assign(shader.uniforms, {
    uNoise: SHARED.uNoise,
    uTime: SHARED.uTime,
    uWet: SHARED.uWet,
    uDawn: SHARED.uDawn,
  });
}

// A weathered surface: concrete, painted metal, stone, plastic.
// opts.grime: dirt amount, opts.moss: green growth near the ground and on top
// faces, opts.wetGloss: how much rain lowers roughness.
export function weathered({
  color = 0x777777, roughness = 0.85, metalness = 0, grime = 0.5, moss = 0.2,
  wetGloss = 0.45, map = null, emissive = 0x000000, emissiveIntensity = 1,
  side = THREE.FrontSide, scale = 0.35, envMapIntensity = 1, name = '',
} = {}) {
  const m = new THREE.MeshStandardMaterial({
    color, roughness, metalness, map, emissive, emissiveIntensity, side, envMapIntensity,
  });
  m.name = name;
  m.onBeforeCompile = (shader) => {
    patchWorld(shader);
    shader.uniforms.uGrime = { value: grime };
    shader.uniforms.uMoss = { value: moss };
    shader.uniforms.uWetGloss = { value: wetGloss };
    shader.uniforms.uScale = { value: scale };
    shader.fragmentShader = shader.fragmentShader
      .replace('#include <common>', `#include <common>
        uniform float uGrime; uniform float uMoss; uniform float uWetGloss; uniform float uScale;`)
      .replace('#include <lights_physical_fragment>', `
        {
          vec3 wn = normalize( vWNrm );
          vec4 nz = triNoise( vWPos, wn, uScale );
          vec4 nzf = triNoise( vWPos, wn, uScale * 4.0 );
          // Dirt: broad blotches plus vertical rain streaks on walls.
          float streak = texture2D( uNoise, vec2( vWPos.x * 0.9 + vWPos.z * 0.9, vWPos.y * 0.05 ) ).a;
          float dirt = clamp( ( nz.r - 0.35 ) * 1.6 + ( streak - 0.5 ) * ( 1.0 - abs( wn.y ) ) * 0.9, 0.0, 1.0 ) * uGrime;
          diffuseColor.rgb *= mix( vec3( 1.0 ), vec3( 0.42, 0.4, 0.36 ), dirt );
          diffuseColor.rgb *= 0.86 + nzf.g * 0.28;
          // Moss creeps up from the ground and settles on top faces.
          float mossMask = smoothstep( 0.45, 0.8, nz.a + max( wn.y, 0.0 ) * 0.35 + ( 1.0 - smoothstep( 0.0, 2.5, vWPos.y ) ) * 0.3 ) * uMoss;
          diffuseColor.rgb = mix( diffuseColor.rgb, vec3( 0.07, 0.11, 0.04 ) * ( 0.7 + nzf.r * 0.6 ), mossMask );
          // Rain: darker, glossier, with streaks that hold more water.
          float wet = uWet * ( 1.0 - mossMask * 0.6 );
          diffuseColor.rgb *= mix( 1.0, 0.72, wet );
          roughnessFactor = clamp( roughnessFactor - wet * uWetGloss * ( 0.7 + streak * 0.5 ) + dirt * 0.1, 0.04, 1.0 );
        }
        #include <lights_physical_fragment>`);
  };
  m.customProgramCacheKey = () => `weathered-${grime > 0}-${moss > 0}`;
  return m;
}

// Merge many simple geometries into one draw call. Mixed indexed and
// non-indexed inputs are normalised first.
export function mergeAll(geometries, { keepColor = false } = {}) {
  const prepared = geometries.map((g) => {
    let geo = g.index ? g.toNonIndexed() : g.clone();
    for (const name of Object.keys(geo.attributes)) {
      if (name !== 'position' && name !== 'normal' && name !== 'uv' && !(keepColor && name === 'color')) {
        geo.deleteAttribute(name);
      }
    }
    if (!geo.attributes.uv) {
      geo.setAttribute('uv', new THREE.Float32BufferAttribute(new Float32Array(geo.attributes.position.count * 2), 2));
    }
    if (!geo.attributes.normal) geo.computeVertexNormals();
    geo.morphAttributes = {};
    return geo;
  });
  const merged = mergeGeometries(prepared, false);
  for (const g of prepared) g.dispose();
  return merged;
}

// Rounded box: a subdivided cube whose vertices are pushed onto a rounded
// shell. Used for the robot and the car bodies.
export function roundedBox(w, h, d, r, seg = 4) {
  const geo = new THREE.BoxGeometry(w, h, d, seg * 2, seg * 2, seg * 2);
  const pos = geo.attributes.position;
  const nrm = geo.attributes.normal;
  const v = new THREE.Vector3();
  const c = new THREE.Vector3();
  const dir = new THREE.Vector3();
  const inner = new THREE.Vector3(w / 2 - r, h / 2 - r, d / 2 - r);
  for (let i = 0; i < pos.count; i++) {
    v.fromBufferAttribute(pos, i);
    c.set(
      THREE.MathUtils.clamp(v.x, -inner.x, inner.x),
      THREE.MathUtils.clamp(v.y, -inner.y, inner.y),
      THREE.MathUtils.clamp(v.z, -inner.z, inner.z)
    );
    dir.copy(v).sub(c);
    if (dir.lengthSq() > 1e-10) {
      dir.normalize();
      v.copy(c).addScaledVector(dir, r);
      // Analytic normals: seamless shading across the rounded edges.
      nrm.setXYZ(i, dir.x, dir.y, dir.z);
    }
    pos.setXYZ(i, v.x, v.y, v.z);
  }
  return geo;
}
