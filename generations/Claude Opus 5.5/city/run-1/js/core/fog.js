// Exponential height fog for every material in the scene.
//
// Three.js materials share their fog code through ShaderChunk, so replacing
// four chunks gives MeshStandardMaterial, instanced meshes and our own shaders
// the same low-lying mist: dense in the streets, thinning with altitude.
//
// THREE.Fog's uniforms are reused: fogNear is the density at ground level and
// fogFar is the height falloff per metre.
import * as THREE from 'three';

// Three.js clones material uniforms. These two classes clone to themselves, so
// every material shares one sun direction and colour that we update centrally.
class SharedColor extends THREE.Color { clone() { return this; } }
class SharedVector3 extends THREE.Vector3 { clone() { return this; } }

export const FOG_EXTRA = {
  sunDir: new SharedVector3(0, 0.1, -1).normalize(),
  sunColor: new SharedColor(0, 0, 0), // light scattered towards the sun
  lowColor: new SharedColor(0, 0, 0), // neon glow caught in the street-level mist
};

export function installHeightFog() {
  const extra = {
    fogSunDir: { value: FOG_EXTRA.sunDir },
    fogSunColor: { value: FOG_EXTRA.sunColor },
    fogLowColor: { value: FOG_EXTRA.lowColor },
  };
  Object.assign(THREE.UniformsLib.fog, extra);
  for (const key of Object.keys(THREE.ShaderLib)) {
    const u = THREE.ShaderLib[key].uniforms;
    if (u && u.fogColor) Object.assign(u, extra);
  }

  THREE.ShaderChunk.fog_pars_vertex = /* glsl */ `
#ifdef USE_FOG
  varying float vFogDepth;
  varying vec3 vFogWorldPos;
#endif`;

  THREE.ShaderChunk.fog_vertex = /* glsl */ `
#ifdef USE_FOG
  vFogDepth = - mvPosition.z;
  // World position from view space: the view matrix is a rigid transform.
  vFogWorldPos = transpose( mat3( viewMatrix ) ) * ( mvPosition.xyz - viewMatrix[ 3 ].xyz );
#endif`;

  THREE.ShaderChunk.fog_pars_fragment = /* glsl */ `
#ifdef USE_FOG
  uniform vec3 fogColor;
  uniform vec3 fogSunDir;
  uniform vec3 fogSunColor;
  uniform vec3 fogLowColor;
  varying float vFogDepth;
  varying vec3 vFogWorldPos;
  vec3 fogTint( vec3 worldPos ) {
    vec3 dir = normalize( worldPos - cameraPosition );
    float s = max( dot( dir, fogSunDir ), 0.0 );
    return fogColor + fogSunColor * ( pow( s, 5.0 ) * 0.8 + pow( s, 40.0 ) * 1.2 )
         + fogLowColor * exp( -max( worldPos.y, 0.0 ) * 0.06 );
  }
  #ifdef FOG_EXP2
    uniform float fogDensity;
  #else
    uniform float fogNear;
    uniform float fogFar;
  #endif
  float heightFogFactor( vec3 worldPos ) {
    vec3 ray = worldPos - cameraPosition;
    float dist = length( ray );
    float b = max( fogFar, 1e-4 );
    float camH = max( cameraPosition.y, 0.0 );
    float dy = clamp( ray.y, -60.0 / b, 60.0 / b );
    float avg = fogNear * exp( -b * camH );
    if ( abs( dy ) > 0.05 ) avg *= ( 1.0 - exp( -b * dy ) ) / ( b * dy );
    // A faint distance haze keeps the far city soft even above the mist.
    float f = avg * dist + dist * 0.00011;
    return clamp( 1.0 - exp( -f ), 0.0, 0.992 );
  }
#endif`;

  THREE.ShaderChunk.fog_fragment = /* glsl */ `
#ifdef USE_FOG
  #ifdef FOG_EXP2
    float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
  #else
    float fogFactor = heightFogFactor( vFogWorldPos );
  #endif
  gl_FragColor.rgb = mix( gl_FragColor.rgb, fogTint( vFogWorldPos ), fogFactor );
#endif`;
}

// Our additive shaders (rain, glows, holograms) fade out in fog instead of
// mixing towards the fog colour, which would brighten them.
export const fogFadeGLSL = /* glsl */ `
#ifdef USE_FOG
  gl_FragColor.rgb *= 1.0 - heightFogFactor( vFogWorldPos );
#endif`;
