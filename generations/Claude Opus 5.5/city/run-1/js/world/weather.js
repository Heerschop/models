// Rain with depth and motion, splashes on the ground, and the fine particles
// that hang in the air and catch the light.
import * as THREE from 'three';
import { SHARED } from './materials.js';
import { fogFadeGLSL } from '../core/fog.js';
import { LAYER_NO_REFLECT } from './reflection.js';
import { AVENUE_HALF, ROAD_HALF, SIDEWALK_Y } from './city.js';
import { ROOM } from './memoryRoom.js';

const MAX_LIGHTS = 6;

export class Weather {
  constructor(scene, { quality = 'high' } = {}) {
    this.lightPos = Array.from({ length: MAX_LIGHTS }, () => new THREE.Vector3(0, -1000, 0));
    this.lightCol = Array.from({ length: MAX_LIGHTS }, () => new THREE.Vector3());
    const N = quality === 'low' ? 7000 : 16000;

    // ---- rain streaks -----------------------------------------------------------
    const quad = new THREE.PlaneGeometry(1, 1);
    const geo = new THREE.InstancedBufferGeometry();
    geo.index = quad.index;
    geo.attributes.position = quad.attributes.position;
    geo.attributes.uv = quad.attributes.uv;
    const off = new Float32Array(N * 4);
    for (let i = 0; i < N; i++) off.set([Math.random(), Math.random(), Math.random(), Math.random()], i * 4);
    geo.setAttribute('aOffset', new THREE.InstancedBufferAttribute(off, 4));
    geo.instanceCount = N;
    this.rainUniforms = {
      ...THREE.UniformsLib.fog,
      uTime: SHARED.uTime,
      uIntensity: { value: 1 },
      uWind: { value: new THREE.Vector3(1.6, 0, 0.6) },
      uAmbient: { value: new THREE.Color(0.3, 0.36, 0.44) },
      uLightPos: { value: this.lightPos },
      uLightCol: { value: this.lightCol },
      uRoomMin: { value: new THREE.Vector3(ROOM.x0, -1, ROOM.z0) },
      uRoomMax: { value: new THREE.Vector3(ROOM.x1 + 0.3, ROOM.y1, ROOM.z1) },
    };
    const rain = new THREE.Mesh(geo, new THREE.ShaderMaterial({
      uniforms: this.rainUniforms,
      vertexShader: /* glsl */ `
        #include <fog_pars_vertex>
        attribute vec4 aOffset;
        uniform float uTime;
        uniform float uIntensity;
        uniform vec3 uWind;
        uniform vec3 uRoomMin;
        uniform vec3 uRoomMax;
        uniform vec3 uLightPos[ ${MAX_LIGHTS} ];
        uniform vec3 uLightCol[ ${MAX_LIGHTS} ];
        varying vec2 vUv;
        varying vec3 vLit;
        varying float vFade;
        void main() {
          vec3 box = vec3( 36.0, 26.0, 36.0 );
          float speed = 10.0 + aOffset.w * 4.0;
          vec3 vel = vec3( uWind.x, -speed, uWind.z );
          vec3 p = aOffset.xyz * box + vel * uTime;
          vec3 centre = cameraPosition + vec3( 0.0, -2.0, 0.0 );
          p = mod( p - centre + box * 0.5, box ) - box * 0.5 + centre;
          vec3 dir = normalize( vel );
          vec3 toCam = cameraPosition - p;
          float dist = length( toCam );
          vec3 side = normalize( cross( dir, toCam / dist ) );
          float len = 0.38 + speed * 0.028;
          float width = 0.006 + dist * 0.0009;
          vec3 pos = p + side * position.x * width * 2.0 + dir * position.y * len;
          // Fewer drops when it eases off; none indoors or below ground.
          float alive = step( aOffset.w, uIntensity );
          bool inside = all( greaterThan( p, uRoomMin ) ) && all( lessThan( p, uRoomMax ) );
          if ( inside || p.y < 0.0 ) alive = 0.0;
          vFade = alive * smoothstep( 0.4, 2.0, dist ) * ( 1.0 - smoothstep( 14.0, 18.0, dist ) );
          vec3 lit = vec3( 0.0 );
          for ( int i = 0; i < ${MAX_LIGHTS}; i++ ) {
            vec3 d = uLightPos[ i ] - p;
            lit += uLightCol[ i ] / ( 1.0 + dot( d, d ) * 0.35 );
          }
          vLit = lit;
          vUv = uv;
          vec4 mvPosition = viewMatrix * vec4( pos, 1.0 );
          gl_Position = projectionMatrix * mvPosition;
          #include <fog_vertex>
        }`,
      fragmentShader: /* glsl */ `
        #include <fog_pars_fragment>
        uniform vec3 uAmbient;
        varying vec2 vUv;
        varying vec3 vLit;
        varying float vFade;
        void main() {
          float across = 1.0 - abs( vUv.x - 0.5 ) * 2.0;
          float along = smoothstep( 0.0, 0.35, vUv.y ) * smoothstep( 1.0, 0.75, vUv.y );
          float a = across * across * along * vFade;
          gl_FragColor = vec4( ( uAmbient * 0.22 + vLit ) * a, 1.0 );
          ${fogFadeGLSL}
        }`,
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      fog: true,
    }));
    rain.frustumCulled = false;
    rain.layers.set(LAYER_NO_REFLECT);
    rain.renderOrder = 20;
    scene.add(rain);
    this.rain = rain;

    // ---- splashes ---------------------------------------------------------------
    const S = quality === 'low' ? 700 : 1600;
    const sgeo = new THREE.InstancedBufferGeometry();
    const sq = new THREE.PlaneGeometry(1, 1).rotateX(-Math.PI / 2);
    sgeo.index = sq.index;
    sgeo.attributes.position = sq.attributes.position;
    sgeo.attributes.uv = sq.attributes.uv;
    const soff = new Float32Array(S * 4);
    for (let i = 0; i < S; i++) soff.set([Math.random(), Math.random(), Math.random(), Math.random()], i * 4);
    sgeo.setAttribute('aOffset', new THREE.InstancedBufferAttribute(soff, 4));
    sgeo.instanceCount = S;
    this.splashUniforms = {
      ...THREE.UniformsLib.fog,
      uTime: SHARED.uTime,
      uIntensity: { value: 1 },
      uAmbient: this.rainUniforms.uAmbient,
      uLightPos: { value: this.lightPos },
      uLightCol: { value: this.lightCol },
    };
    const splashes = new THREE.Mesh(sgeo, new THREE.ShaderMaterial({
      uniforms: this.splashUniforms,
      vertexShader: /* glsl */ `
        #include <fog_pars_vertex>
        attribute vec4 aOffset;
        uniform float uTime;
        uniform float uIntensity;
        uniform vec3 uLightPos[ ${MAX_LIGHTS} ];
        uniform vec3 uLightCol[ ${MAX_LIGHTS} ];
        varying vec2 vUv;
        varying float vPhase;
        varying float vFade;
        varying vec3 vLit;
        void main() {
          float cycle = uTime * ( 1.4 + aOffset.w ) + aOffset.z * 10.0;
          float n = floor( cycle );
          vPhase = fract( cycle );
          // Each cycle lands somewhere new near the camera.
          vec2 rnd = fract( sin( vec2( n * 12.9898 + aOffset.x * 78.2, n * 39.34 + aOffset.y * 11.1 ) ) * 43758.5453 );
          vec2 xz = cameraPosition.xz + ( rnd - 0.5 ) * 40.0;
          float ax = abs( xz.x );
          float y = ( ax > ${ROAD_HALF.toFixed(2)} && ax < ${AVENUE_HALF.toFixed(2)} ) ? ${SIDEWALK_Y.toFixed(2)} + 0.005 : 0.01;
          if ( ax > ${AVENUE_HALF.toFixed(2)} && abs( xz.y ) < 300.0 ) y = -10.0; // inside buildings
          float size = 0.05 + 0.1 * vPhase;
          vec3 p = vec3( xz.x, y, xz.y ) + position * size;
          float dist = length( cameraPosition - p );
          vFade = step( aOffset.w, uIntensity ) * ( 1.0 - smoothstep( 10.0, 20.0, dist ) );
          vec3 lit = vec3( 0.0 );
          for ( int i = 0; i < ${MAX_LIGHTS}; i++ ) {
            vec3 d = uLightPos[ i ] - p;
            lit += uLightCol[ i ] / ( 1.0 + dot( d, d ) * 0.25 );
          }
          vLit = lit;
          vUv = uv;
          vec4 mvPosition = viewMatrix * vec4( p, 1.0 );
          gl_Position = projectionMatrix * mvPosition;
          #include <fog_vertex>
        }`,
      fragmentShader: /* glsl */ `
        #include <fog_pars_fragment>
        uniform vec3 uAmbient;
        varying vec2 vUv;
        varying float vPhase;
        varying float vFade;
        varying vec3 vLit;
        void main() {
          float r = length( vUv - 0.5 ) * 2.0;
          float ring = smoothstep( 0.18, 0.0, abs( r - vPhase ) ) * ( 1.0 - vPhase );
          gl_FragColor = vec4( ( uAmbient * 0.5 + vLit * 1.5 ) * ring * vFade * 0.6, 1.0 );
          ${fogFadeGLSL}
        }`,
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      fog: true,
    }));
    splashes.frustumCulled = false;
    splashes.layers.set(LAYER_NO_REFLECT);
    splashes.renderOrder = 19;
    scene.add(splashes);
    this.splashes = splashes;

    // ---- motes ---------------------------------------------------------------------
    const M = 1800;
    const mg = new THREE.BufferGeometry();
    const mp = new Float32Array(M * 3);
    for (let i = 0; i < M; i++) mp.set([Math.random(), Math.random(), Math.random()], i * 3);
    mg.setAttribute('position', new THREE.BufferAttribute(mp, 3));
    this.moteUniforms = {
      ...THREE.UniformsLib.fog,
      uTime: SHARED.uTime,
      uColor: { value: new THREE.Color(0.6, 0.7, 0.85) },
      uAmount: { value: 0.4 },
      uLightPos: { value: this.lightPos },
      uLightCol: { value: this.lightCol },
    };
    const motes = new THREE.Points(mg, new THREE.ShaderMaterial({
      uniforms: this.moteUniforms,
      vertexShader: /* glsl */ `
        #include <fog_pars_vertex>
        uniform float uTime;
        uniform vec3 uLightPos[ ${MAX_LIGHTS} ];
        uniform vec3 uLightCol[ ${MAX_LIGHTS} ];
        varying float vA;
        varying vec3 vLit;
        void main() {
          vec3 box = vec3( 14.0, 8.0, 14.0 );
          vec3 drift = vec3( sin( uTime * 0.11 + position.y * 9.0 ), sin( uTime * 0.07 + position.x * 7.0 ) * 0.5, cos( uTime * 0.09 + position.z * 8.0 ) ) * 0.6;
          vec3 p = position * box + drift + vec3( uTime * 0.15, uTime * 0.03, 0.0 );
          p = mod( p - cameraPosition + box * 0.5, box ) - box * 0.5 + cameraPosition;
          vec4 mvPosition = viewMatrix * vec4( p, 1.0 );
          float d = -mvPosition.z;
          vA = smoothstep( 0.3, 1.5, d ) * ( 1.0 - smoothstep( 5.0, 7.0, d ) );
          vec3 lit = vec3( 0.0 );
          for ( int i = 0; i < ${MAX_LIGHTS}; i++ ) {
            vec3 q = uLightPos[ i ] - p;
            lit += uLightCol[ i ] / ( 1.0 + dot( q, q ) * 0.5 );
          }
          vLit = lit;
          gl_Position = projectionMatrix * mvPosition;
          gl_PointSize = clamp( 22.0 / d, 1.0, 6.0 );
          #include <fog_vertex>
        }`,
      fragmentShader: /* glsl */ `
        #include <fog_pars_fragment>
        uniform vec3 uColor;
        uniform float uAmount;
        varying float vA;
        varying vec3 vLit;
        void main() {
          vec2 c = gl_PointCoord - 0.5;
          float a = exp( -dot( c, c ) * 16.0 ) * vA;
          gl_FragColor = vec4( ( uColor * uAmount + vLit * 2.0 ) * a * 0.35, 1.0 );
          ${fogFadeGLSL}
        }`,
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      fog: true,
    }));
    motes.frustumCulled = false;
    motes.layers.set(LAYER_NO_REFLECT);
    motes.renderOrder = 18;
    scene.add(motes);
    this.motes = motes;
  }

  // lights: [{ pos: Vector3, color: Color, intensity }]
  update(w, atmo, lights) {
    const rainAmt = w.rain;
    this.rainUniforms.uIntensity.value = rainAmt;
    this.splashUniforms.uIntensity.value = rainAmt;
    this.rain.visible = rainAmt > 0.005;
    this.splashes.visible = rainAmt > 0.005;
    // Rain catches the sky and fog light; brighter during lightning.
    this.rainUniforms.uAmbient.value.copy(atmo.fogColor).multiplyScalar(2.2).addScalar(0.05 + atmo.lightning * 0.8);
    for (let i = 0; i < MAX_LIGHTS; i++) {
      const l = lights[i];
      if (l) {
        this.lightPos[i].copy(l.pos);
        this.lightCol[i].set(l.color.r, l.color.g, l.color.b).multiplyScalar(l.intensity);
      } else {
        this.lightPos[i].set(0, -1000, 0);
        this.lightCol[i].set(0, 0, 0);
      }
    }
    // Motes: cool dust at night, warm pollen glints in the morning sun.
    this.moteUniforms.uColor.value.setRGB(0.55, 0.65, 0.8).lerp(new THREE.Color(1.0, 0.8, 0.55), atmo.dawn);
    this.moteUniforms.uAmount.value = 0.35 + atmo.dawn * 1.4;
  }
}
