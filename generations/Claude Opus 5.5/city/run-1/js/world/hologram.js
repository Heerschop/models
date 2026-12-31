// The recording: a family of three, captured years ago and still stored in
// an old home projector. Figures are simple capsule bodies; the hologram
// shader (rim light, scanlines, tracking glitches, dropout) does the rest.
//
// The child waves at the camera that recorded them, then walks up and
// reaches out towards it. Today, the robot is standing where that camera was.
import * as THREE from 'three';
import { clamp, lerp, smoothstep, ease } from '../core/util.js';
import { SHARED } from './materials.js';
import { fogFadeGLSL } from '../core/fog.js';
import { LAYER_NO_REFLECT } from './reflection.js';

export const HOLO_START = 60.5; // film time the projector wakes
const FLOOR_Y = 0.35;

const HOLO_VERT = /* glsl */ `
#include <fog_pars_vertex>
uniform float uTime;
uniform float uGlitch;
varying vec3 vN;
varying vec3 vV;
varying vec3 vW;
float hash( float n ) { return fract( sin( n ) * 43758.5453 ); }
void main() {
  vec4 wp = modelMatrix * vec4( position, 1.0 );
  // Tracking errors: thin horizontal bands shear sideways for a frame or two.
  float band = floor( wp.y * 14.0 );
  float tick = floor( uTime * 11.0 );
  float g = step( 1.0 - uGlitch * 0.35, hash( band * 7.13 + tick ) );
  wp.z += ( hash( band + tick * 3.1 ) - 0.5 ) * 0.16 * g;
  wp.x += ( hash( band * 1.7 + tick ) - 0.5 ) * 0.05 * g;
  vW = wp.xyz;
  vN = normalize( mat3( modelMatrix ) * normal );
  vV = normalize( cameraPosition - wp.xyz );
  vec4 mvPosition = viewMatrix * wp;
  gl_Position = projectionMatrix * mvPosition;
  #include <fog_vertex>
}`;

const HOLO_FRAG = /* glsl */ `
#include <fog_pars_fragment>
uniform float uTime;
uniform float uVis;
uniform float uReveal;
uniform float uDissolve;
uniform float uGlitch;
uniform vec3 uColor;
uniform vec3 uWarm;
varying vec3 vN;
varying vec3 vV;
varying vec3 vW;
float hash( vec2 p ) { vec3 p3 = fract( vec3( p.xyx ) * 0.1031 ); p3 += dot( p3, p3.yzx + 33.33 ); return fract( ( p3.x + p3.y ) * p3.z ); }
void main() {
  float h = vW.y - ${FLOOR_Y.toFixed(2)};
  if ( h > uReveal || h > ( 1.0 - uDissolve ) * 2.2 ) discard;
  float fres = 1.0 - abs( dot( normalize( vN ), normalize( vV ) ) );
  float body = 0.16 + pow( fres, 2.0 ) * 1.35 + pow( fres, 6.0 ) * 0.8;
  float scan = 0.84 + 0.16 * sin( vW.y * 420.0 - uTime * 9.0 );
  float slow = 0.9 + 0.1 * smoothstep( 0.35, 0.65, fract( vW.y * 1.6 - uTime * 0.3 ) );
  float drop = mix( 1.0, step( 0.5, hash( floor( vW.xy * vec2( 70.0, 160.0 ) ) + floor( uTime * 24.0 ) ) ), 0.15 + uGlitch * 0.7 );
  float edge = smoothstep( 0.06, 0.0, abs( h - uReveal ) ) * step( uReveal, 2.15 ) * 3.0;
  vec3 col = mix( uColor, uWarm, smoothstep( 1.1, 1.8, h ) * 0.35 );
  float flick = 0.86 + 0.14 * hash( vec2( floor( uTime * 30.0 ), 1.0 ) );
  gl_FragColor = vec4( col * ( body * scan * slow * drop + edge ) * uVis * flick * 1.4, 1.0 );
  ${fogFadeGLSL}
}`;

function limb(mat, r, len) {
  const g = new THREE.CapsuleGeometry(r, len, 4, 10);
  g.translate(0, -(len / 2 + r * 0.6), 0);
  return new THREE.Mesh(g, mat);
}

function buildFigure(mat, { height = 1.75, female = false, child = false }) {
  const s = height / 1.75;
  const root = new THREE.Group();
  const hips = new THREE.Group();
  hips.position.y = 0.94 * s;
  root.add(hips);
  const spine = new THREE.Group();
  hips.add(spine);
  const torsoLen = child ? 0.3 * s : 0.34 * s;
  const torso = new THREE.Mesh(new THREE.CapsuleGeometry(child ? 0.14 * s : 0.13 * s, torsoLen, 4, 12), mat);
  torso.position.y = 0.24 * s;
  torso.scale.set(1, 1, 0.68);
  spine.add(torso);
  const chest = new THREE.Group();
  chest.position.y = 0.48 * s;
  spine.add(chest);
  const neck = new THREE.Mesh(new THREE.CylinderGeometry(0.035 * s, 0.04 * s, 0.1 * s, 8), mat);
  neck.position.y = 0.06 * s;
  chest.add(neck);
  const head = new THREE.Group();
  head.position.y = 0.12 * s;
  chest.add(head);
  const headR = child ? 0.105 : 0.105 * s;
  const skull = new THREE.Mesh(new THREE.SphereGeometry(headR, 18, 14), mat);
  skull.position.y = headR * 0.95;
  skull.scale.set(0.9, 1.05, 0.98);
  head.add(skull);
  const hair = new THREE.Mesh(new THREE.SphereGeometry(headR * 1.08, 14, 10), mat);
  if (female) {
    hair.scale.set(1.0, 1.25, 0.9);
    hair.position.set(0, headR * 0.6, -headR * 0.32);
  } else {
    hair.scale.set(1.0, 0.6, 1.0);
    hair.position.set(0, headR * 1.35, -headR * 0.1);
  }
  head.add(hair);

  const arm = (side) => {
    const shoulder = new THREE.Group();
    shoulder.position.set(side * (child ? 0.16 : 0.19) * s, 0.0, 0);
    chest.add(shoulder);
    shoulder.add(limb(mat, 0.042 * s, 0.22 * s));
    const elbow = new THREE.Group();
    elbow.position.y = -0.3 * s;
    shoulder.add(elbow);
    elbow.add(limb(mat, 0.036 * s, 0.2 * s));
    const hand = new THREE.Mesh(new THREE.SphereGeometry(0.045 * s, 10, 8), mat);
    hand.position.y = -0.29 * s;
    elbow.add(hand);
    return { shoulder, elbow };
  };
  const leg = (side) => {
    const hip = new THREE.Group();
    hip.position.set(side * 0.095 * s, -0.02 * s, 0);
    hips.add(hip);
    hip.add(limb(mat, 0.062 * s, 0.34 * s));
    const knee = new THREE.Group();
    knee.position.y = -0.45 * s;
    hip.add(knee);
    knee.add(limb(mat, 0.05 * s, 0.34 * s));
    const foot = new THREE.Mesh(new THREE.BoxGeometry(0.09 * s, 0.06 * s, 0.22 * s), mat);
    foot.position.set(0, -0.44 * s, 0.05 * s);
    knee.add(foot);
    return { hip, knee };
  };
  if (female) {
    const dress = new THREE.Mesh(new THREE.CylinderGeometry(0.15 * s, 0.3 * s, 0.62 * s, 18, 1, true), mat);
    dress.position.y = -0.2 * s;
    hips.add(dress);
  }
  return { root, hips, spine, head, armL: arm(1), armR: arm(-1), legL: leg(1), legR: leg(-1), s };
}

// Simple pose helper: blends towards target angles.
function pose(f, p) {
  f.spine.rotation.set(p.spineX ?? 0, p.spineY ?? 0, p.spineZ ?? 0);
  f.head.rotation.set(p.headX ?? 0, p.headY ?? 0, p.headZ ?? 0);
  f.armL.shoulder.rotation.set(p.lsX ?? 0.05, 0, p.lsZ ?? 0.12);
  f.armL.elbow.rotation.set(p.leX ?? -0.15, 0, 0);
  f.armR.shoulder.rotation.set(p.rsX ?? 0.05, 0, p.rsZ ?? -0.12);
  f.armR.elbow.rotation.set(p.reX ?? -0.15, 0, p.reZ ?? 0);
  f.legL.hip.rotation.set(p.lhX ?? 0, 0, 0);
  f.legL.knee.rotation.set(p.lkX ?? 0, 0, 0);
  f.legR.hip.rotation.set(p.rhX ?? 0, 0, 0);
  f.legR.knee.rotation.set(p.rkX ?? 0, 0, 0);
  f.hips.position.y = 0.94 * f.s + (p.dy ?? 0);
}

export class Hologram {
  constructor(scene, center) {
    this.center = center.clone(); // projector position on the room floor
    this.uniforms = {
      ...THREE.UniformsLib.fog,
      uTime: SHARED.uTime,
      uVis: { value: 0 },
      uReveal: { value: 0 },
      uDissolve: { value: 0 },
      uGlitch: { value: 0 },
      uColor: { value: new THREE.Color(0.42, 0.82, 1.0) },
      uWarm: { value: new THREE.Color(1.0, 0.82, 0.6) },
    };
    const mat = new THREE.ShaderMaterial({
      uniforms: this.uniforms,
      vertexShader: HOLO_VERT,
      fragmentShader: HOLO_FRAG,
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      fog: true,
    });
    this.group = new THREE.Group();
    scene.add(this.group);

    this.father = buildFigure(mat, { height: 1.8 });
    this.mother = buildFigure(mat, { height: 1.66, female: true });
    this.child = buildFigure(mat, { height: 1.08, child: true });
    for (const f of [this.father, this.mother, this.child]) {
      f.root.rotation.y = Math.PI / 2; // facing the window (+x)
      this.group.add(f.root);
      f.root.traverse((o) => { if (o.isMesh) { o.layers.set(LAYER_NO_REFLECT); o.renderOrder = 10; } });
    }

    // Projector: a disc on the floor with a glowing ring, and a faint beam.
    const disc = new THREE.Mesh(new THREE.CylinderGeometry(0.42, 0.46, 0.06, 32), new THREE.MeshStandardMaterial({ color: 0x15171a, roughness: 0.4, metalness: 0.7 }));
    disc.position.copy(center).setY(FLOOR_Y + 0.03);
    disc.castShadow = disc.receiveShadow = true;
    scene.add(disc);
    this.ring = new THREE.Mesh(new THREE.TorusGeometry(0.36, 0.012, 6, 48), new THREE.MeshBasicMaterial({ color: 0x000000 }));
    this.ring.rotation.x = Math.PI / 2;
    this.ring.position.copy(center).setY(FLOOR_Y + 0.065);
    scene.add(this.ring);

    const beamGeo = new THREE.CylinderGeometry(1.05, 0.38, 2.3, 32, 1, true);
    beamGeo.translate(0, 1.15, 0);
    this.beamUniforms = { ...THREE.UniformsLib.fog, uVis: { value: 0 }, uTime: SHARED.uTime };
    const beam = new THREE.Mesh(beamGeo, new THREE.ShaderMaterial({
      uniforms: this.beamUniforms,
      vertexShader: /* glsl */ `
        #include <fog_pars_vertex>
        varying vec3 vN; varying vec3 vV; varying float vY; varying vec2 vUv;
        void main() {
          vUv = uv;
          vec4 wp = modelMatrix * vec4( position, 1.0 );
          vN = normalize( mat3( modelMatrix ) * normal );
          vV = normalize( cameraPosition - wp.xyz );
          vY = position.y / 2.3;
          vec4 mvPosition = viewMatrix * wp;
          gl_Position = projectionMatrix * mvPosition;
          #include <fog_vertex>
        }`,
      fragmentShader: /* glsl */ `
        #include <fog_pars_fragment>
        uniform float uVis; uniform float uTime;
        varying vec3 vN; varying vec3 vV; varying float vY; varying vec2 vUv;
        void main() {
          float rim = pow( abs( dot( normalize( vN ), normalize( vV ) ) ), 1.5 );
          float streaks = 0.6 + 0.4 * sin( vUv.x * 120.0 + uTime * 0.7 ) * sin( vUv.x * 37.0 - uTime * 0.4 );
          float a = rim * ( 1.0 - vY ) * ( 1.0 - vY ) * streaks;
          gl_FragColor = vec4( vec3( 0.4, 0.78, 1.0 ) * a * uVis * 0.12, 1.0 );
          ${fogFadeGLSL}
        }`,
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      side: THREE.DoubleSide,
      fog: true,
    }));
    beam.position.copy(center).setY(FLOOR_Y + 0.06);
    beam.layers.set(LAYER_NO_REFLECT);
    beam.renderOrder = 9;
    scene.add(beam);

    // Dust drifting through the projection.
    const N = 260;
    const pos = new Float32Array(N * 3);
    for (let i = 0; i < N; i++) {
      const a = Math.random() * Math.PI * 2, r = Math.sqrt(Math.random()) * 0.9;
      pos.set([Math.cos(a) * r, Math.random() * 2.2, Math.sin(a) * r], i * 3);
    }
    const dg = new THREE.BufferGeometry();
    dg.setAttribute('position', new THREE.BufferAttribute(pos, 3));
    this.dustUniforms = { ...THREE.UniformsLib.fog, uVis: { value: 0 }, uTime: SHARED.uTime, uWarmLight: { value: 0 } };
    const dust = new THREE.Points(dg, new THREE.ShaderMaterial({
      uniforms: this.dustUniforms,
      vertexShader: /* glsl */ `
        #include <fog_pars_vertex>
        uniform float uTime;
        varying float vT;
        void main() {
          vec3 p = position;
          float s = fract( sin( dot( p, vec3( 12.9, 78.2, 37.7 ) ) ) * 4375.5 );
          p.y = mod( p.y + uTime * ( 0.03 + s * 0.05 ), 2.3 );
          p.x += sin( uTime * 0.3 + s * 20.0 ) * 0.08;
          p.z += cos( uTime * 0.27 + s * 13.0 ) * 0.08;
          vT = s;
          vec4 mvPosition = modelViewMatrix * vec4( p, 1.0 );
          gl_Position = projectionMatrix * mvPosition;
          gl_PointSize = clamp( 9.0 / -mvPosition.z, 1.0, 8.0 );
          #include <fog_vertex>
        }`,
      fragmentShader: /* glsl */ `
        #include <fog_pars_fragment>
        uniform float uVis; uniform float uWarmLight;
        varying float vT;
        void main() {
          vec2 c = gl_PointCoord - 0.5;
          float a = exp( -dot( c, c ) * 14.0 );
          vec3 col = mix( vec3( 0.5, 0.85, 1.0 ), vec3( 1.0, 0.75, 0.5 ), step( 0.6, vT ) );
          gl_FragColor = vec4( col * a * ( uVis * 1.4 + uWarmLight * 0.35 ) * ( 0.5 + vT ), 1.0 );
          ${fogFadeGLSL}
        }`,
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      fog: true,
    }));
    dust.position.copy(center).setY(FLOOR_Y);
    dust.frustumCulled = false;
    dust.layers.set(LAYER_NO_REFLECT);
    scene.add(dust);

    this.light = new THREE.PointLight(0x6fc8ff, 0, 9, 2);
    this.light.position.copy(center).add(new THREE.Vector3(0.9, 1.2, 0));
    scene.add(this.light);

    this.state = { vis: 0, glitch: 0, active: false, childHand: new THREE.Vector3(), tau: 0 };
  }

  // tau: seconds since the recording started playing.
  _animate(tau, time) {
    const F = this.father, M = this.mother, C = this.child;
    const c = this.center;
    F.root.position.set(c.x - 0.55, FLOOR_Y, c.z - 0.7);
    M.root.position.set(c.x - 0.6, FLOOR_Y, c.z + 0.68);

    const breathe = Math.sin(time * 1.6) * 0.015;
    const laugh = smoothstep(11.2, 12.0, tau) * (1 - smoothstep(13.4, 14.0, tau));
    // Parents: arm in arm; they look at each other and laugh near the end.
    pose(F, {
      spineX: breathe, spineZ: laugh * 0.06, headY: laugh * 0.55 - 0.1, headX: laugh * 0.15 - 0.05,
      rsX: -0.15, rsZ: -0.48, reX: -0.7, reZ: 0.3, lsX: 0.12, lsZ: 0.1, leX: -0.25,
    });
    const handOnChild = 1 - smoothstep(8.7, 9.4, tau);
    pose(M, {
      spineX: breathe * 0.8, spineZ: -laugh * 0.12, headY: -laugh * 0.5 + 0.08, headZ: laugh * 0.22, headX: -laugh * 0.2,
      lsX: lerp(0.1, -0.55, handOnChild), lsZ: lerp(0.42, 0.18, handOnChild), leX: lerp(-0.5, -0.3, handOnChild),
      rsX: 0.05, rsZ: -0.1,
    });

    // Child.
    const walk = clamp((tau - 8.9) / 2.0);
    const walkE = ease.inOutSine(walk);
    const cx = lerp(c.x + 0.25, -12.82, walkE);
    const bounce = Math.abs(Math.sin(time * 5.5)) * 0.02 * (1 - walk);
    C.root.position.set(cx, FLOOR_Y + bounce, c.z + 0.02);
    const wave = smoothstep(3.8, 4.4, tau) * (1 - smoothstep(8.2, 8.8, tau));
    const stepPhase = walk > 0 && walk < 1 ? (tau - 8.9) * 7.5 : 0;
    const stride = walk > 0 && walk < 1 ? Math.sin(Math.PI * walk) : 0;
    const reach = smoothstep(10.9, 11.8, tau);
    pose(C, {
      spineX: reach * 0.42 + breathe,
      headX: -0.12 + reach * 0.12, headY: Math.sin(time * 0.7) * 0.15 * (1 - reach) * (1 - wave), headZ: reach * 0.18,
      rsZ: lerp(-0.12, -2.65, wave) + reach * 0.0,
      rsX: lerp(0.05, -1.05, reach) + Math.sin(stepPhase) * 0.4 * stride,
      reX: -0.2 - reach * 0.15, reZ: wave * Math.sin(time * 9.0) * 0.55,
      lsX: -Math.sin(stepPhase) * 0.4 * stride + 0.05, lsZ: 0.12,
      lhX: Math.sin(stepPhase) * 0.55 * stride - reach * 0.55,
      rhX: -Math.sin(stepPhase) * 0.55 * stride - reach * 0.55,
      lkX: Math.max(0, -Math.sin(stepPhase)) * 0.7 * stride + reach * 0.8,
      rkX: Math.max(0, Math.sin(stepPhase)) * 0.7 * stride + reach * 0.8,
      dy: -reach * 0.09,
    });
    C.root.updateMatrixWorld(true);
    C.armR.elbow.children[1].getWorldPosition(this.state.childHand);
  }

  update(t, time) {
    const tau = t - HOLO_START;
    const st = this.state;
    st.tau = tau;
    const u = this.uniforms;
    if (tau < -0.2 || tau > 17.5) {
      u.uVis.value = 0;
      this.group.visible = false;
      this.beamUniforms.uVis.value = 0;
      this.dustUniforms.uVis.value = 0;
      this.light.intensity = 0;
      this.ring.material.color.setRGB(0, 0, 0);
      st.vis = 0;
      st.active = false;
      st.glitch = 0;
      return;
    }
    this.group.visible = true;
    st.active = true;
    // Power-on stutter, steady playback, a stuck frame, then collapse.
    let vis = smoothstep(0, 0.4, tau);
    if (tau < 2.2) vis *= Math.sin(tau * 37) > -0.2 ? 1 : 0.25;
    const reveal = lerp(0, 2.25, ease.outCubic(clamp((tau - 0.2) / 2.2)));
    const dissolve = ease.inCubic(clamp((tau - 15.2) / 1.8));
    let glitch = 0.9 * (1 - smoothstep(0.5, 2.6, tau)) + 0.08;
    if (tau > 13.4) glitch = 0.3 + 0.6 * smoothstep(13.4, 15.0, tau);
    vis *= 1 - smoothstep(16.6, 17.2, tau);
    // The stuck frame: playback repeats a short loop before failing.
    let tauA = tau;
    if (tau > 13.6 && tau < 15.4) tauA = 13.6 + ((tau - 13.6) % 0.42);
    if (tau >= 15.4) tauA = 13.6;
    this._animate(tauA, tau > 13.6 ? 13.6 + (tau % 0.42) + HOLO_START : time);

    u.uVis.value = vis;
    u.uReveal.value = reveal;
    u.uDissolve.value = dissolve;
    u.uGlitch.value = glitch;
    st.vis = vis;
    st.glitch = glitch;
    const beamVis = vis * (0.8 + 0.2 * Math.sin(time * 23) * Math.sin(time * 7));
    this.beamUniforms.uVis.value = beamVis;
    this.dustUniforms.uVis.value = vis;
    this.light.intensity = 14 * vis * (0.85 + 0.15 * Math.sin(time * 31));
    this.ring.material.color.setRGB(0.4, 1.0, 1.6).multiplyScalar(0.5 + vis * 3);
  }
}

export { FLOOR_Y as ROOM_FLOOR_Y };
