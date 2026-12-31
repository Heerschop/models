// L-7, a small civic maintenance robot. It balances on two wheels, leans
// into its own acceleration, looks at things with a tilt of its head and
// shows what it feels through two soft eyes on a screen.
//
// Everything it does is a pure function of film time, so scrubbing the
// timeline always shows the robot exactly where the story needs it.
import * as THREE from 'three';
import { clamp, lerp, smoothstep, envelope, noise1, lerpAngle, ease } from '../core/util.js';
import { weathered, roundedBox, SHARED } from './materials.js';
import { createRobotTexture } from '../core/textures.js';
import { fogFadeGLSL } from '../core/fog.js';
import { LAYER_NO_REFLECT } from './reflection.js';
import { ROAD_HALF, SIDEWALK_Y } from './city.js';

const WHEEL_R = 0.12;
const TAU = Math.PI * 2;

// ---------------------------------------------------------------------------
// The script. Times are film seconds.
const PATH = [
  // t, x, z
  [0, -9.7, 16.6],
  [36.0, -9.7, 16.6],
  [41.8, -9.75, 9.2],
  [46.6, -9.75, 9.2],
  [51.6, -9.7, -1.2],
  [53.2, -9.7, -1.2],
  [57.6, -11.62, -6.95],
  [95.6, -11.62, -6.95],
  [100.6, -6.2, -11.6],
  [200, -6.2, -11.6],
];
const YAW = [
  [0, Math.PI / 2], [34.4, Math.PI / 2], [35.8, Math.PI], [51.6, Math.PI], [53.4, 3.43],
  [57.0, 4.6], [57.9, 4.712], [95.6, 4.712], [96.6, 2.32], [100.6, 2.32], [101.8, Math.PI], [200, Math.PI],
];
const LOOK = [
  // t, x, y, z: where the head looks
  [0, -6, 0.6, 16.6], [31.5, -6, 0.9, 16.6], [33.0, -8, 1.2, 25], [34.1, -8, 1.0, 8],
  [35.9, -9.7, 0.7, 8], [41.0, -9.7, 0.6, 5], [42.4, -11.4, 0.08, 7.5], [46.2, -11.4, 0.1, 7.5],
  [47.2, -9.7, 0.7, 2], [49.3, -9.7, 0.7, -4], [49.9, -12.3, 1.3, -6.95], [57.6, -12.4, 1.0, -6.95],
  [60.0, -13.6, 1.0, -6.95], [62.5, -15.2, 1.2, -7.0], [65.8, -15.0, 1.45, -6.5], [68.0, -15.0, 0.85, -7.1],
  [70.8, -12.9, 0.95, -6.95], [75.0, -12.9, 0.95, -6.95], [77.4, -15.0, 0.9, -7.0], [79.6, -13.8, 0.15, -6.9],
  [95.2, -13.8, 0.2, -6.9], [96.6, -8, 0.6, -10], [100.4, -6.2, 0.55, -30], [102.2, -6.2, 6.0, -40],
  [104.2, -6.2, 15.0, -40], [105.8, -6.5, 0.12, -13.9], [109.4, -6.5, 0.14, -13.9], [111.4, -6.2, 9.0, -40], [200, -6.2, 9.0, -40],
];
const ROLL = [[0, 0], [42.6, 0], [43.6, 0.32], [45.6, 0.3], [46.4, 0], [62.4, 0], [63.4, 0.14], [66, 0.12],
  [68, -0.12], [70.6, 0.18], [75.2, 0.2], [77.2, 0], [80, 0], [102, 0], [104, -0.1], [200, -0.1]];
// Dormant: slumped forward, head down. Boots at 30.6.
const SLUMP = [[0, 1], [30.6, 1], [32.4, 0, 'inOutCubic'], [200, 0]];
const EYE_OPEN = [[0, 0], [30.8, 0], [31.0, 0.6], [31.15, 0.05], [31.4, 0.9], [31.55, 0.2], [31.9, 1], [200, 1]];
const BLINKS = [35.2, 39.6, 44.3, 48.1, 50.0, 52.7, 58.9, 64.1, 69.0, 76.0, 81.2, 86, 91, 98.2, 101.6, 103.6, 108.4, 113];
const MOOD = [[0, 0], [42.8, 0], [43.8, 0.45], [46.0, 0.45], [46.8, 0], [63.5, 0], [65.5, 0.3], [70.5, 0.35],
  [72.4, 0.8], [75.0, 0.8], [76.8, -0.2], [78.4, -0.85], [86, -0.6], [96, -0.5], [101.5, -0.1], [103.5, 0.85], [200, 0.85]];
const WARMTH = [[0, 0], [63, 0], [72, 1], [76.5, 1], [80, 0.25], [100.5, 0.2], [103.5, 1], [200, 1]];
const EYE_I = [[0, 0], [30.8, 0], [31.9, 1], [77, 1], [79.5, 0.55], [100.5, 0.6], [103, 1.1], [200, 1.1]];
const REACH = [[0, 0], [71.0, 0], [73.2, 1, 'inOutCubic'], [76.4, 1], [79.6, 0, 'inOutSine'], [104.5, 0], [106.8, 0.55], [200, 0.55]];
// It dims its lamp for the memory, as one lowers one's voice.
const LAMP = [[0, 0], [32.4, 0], [32.7, 1], [61.0, 1], [62.6, 0.12], [79.8, 0.12], [81.2, 1], [102.6, 1], [102.8, 0], [200, 0]];
const ANTENNA = [[0, 0], [30.9, 0], [31.2, 1], [31.3, 0.2], [31.6, 1], [200, 1]];

// Ground height under the robot: pavements are 15 cm above the road.
function groundY(x) {
  return SIDEWALK_Y * smoothstep(ROAD_HALF - 0.15, ROAD_HALF + 0.15, Math.abs(x));
}

// Position along the path with eased stops at every key.
function pathAt(t, out) {
  let i = 1;
  while (i < PATH.length - 1 && t > PATH[i][0]) i++;
  const a = PATH[i - 1], b = PATH[i];
  const u = ease.inOutSine(clamp((t - a[0]) / (b[0] - a[0])));
  out.x = lerp(a[1], b[1], u);
  out.z = lerp(a[2], b[2], u);
  return out;
}

// Distance travelled up to time t, for wheel rotation.
const SEG_LEN = [];
let acc = 0;
for (let i = 1; i < PATH.length; i++) {
  SEG_LEN.push(acc);
  acc += Math.hypot(PATH[i][1] - PATH[i - 1][1], PATH[i][2] - PATH[i - 1][2]);
}
function distanceAt(t) {
  let i = 1;
  while (i < PATH.length - 1 && t > PATH[i][0]) i++;
  const a = PATH[i - 1], b = PATH[i];
  const u = ease.inOutSine(clamp((t - a[0]) / (b[0] - a[0])));
  return SEG_LEN[i - 1] + Math.hypot(b[1] - a[1], b[2] - a[2]) * u;
}

function angleEnvelope(keys, t) {
  if (t <= keys[0][0]) return keys[0][1];
  for (let i = 1; i < keys.length; i++) {
    if (t <= keys[i][0]) {
      const p = keys[i - 1];
      return lerpAngle(p[1], keys[i][1], ease.inOutSine((t - p[0]) / (keys[i][0] - p[0])));
    }
  }
  return keys[keys.length - 1][1];
}

function vecEnvelope(keys, t, out) {
  if (t <= keys[0][0]) return out.set(keys[0][1], keys[0][2], keys[0][3]);
  for (let i = 1; i < keys.length; i++) {
    if (t <= keys[i][0]) {
      const p = keys[i - 1], k = keys[i];
      const u = ease.inOutSine((t - p[0]) / (k[0] - p[0]));
      return out.set(lerp(p[1], k[1], u), lerp(p[2], k[2], u), lerp(p[3], k[3], u));
    }
  }
  const k = keys[keys.length - 1];
  return out.set(k[1], k[2], k[3]);
}

// ---------------------------------------------------------------------------
const EYE_FRAG = /* glsl */ `
uniform float uOpen;
uniform float uMood;
uniform vec2 uLook;
uniform float uWarm;
uniform float uIntensity;
uniform float uTime;
varying vec2 vUv;
float sdRoundBox( vec2 p, vec2 b, float r ) {
  vec2 q = abs( p ) - b + r;
  return length( max( q, 0.0 ) ) + min( max( q.x, q.y ), 0.0 ) - r;
}
float eye( vec2 p, float side ) {
  float h = 0.2 * max( uOpen, 0.04 );
  float d = sdRoundBox( p, vec2( 0.115, h ), min( 0.11, h ) );
  float happy = max( uMood, 0.0 );
  float sad = max( -uMood, 0.0 );
  // Happy: the lower lid rises into a smile-shaped crescent.
  d = max( d, -( length( p - vec2( 0.0, -0.2 - 0.06 * ( 1.0 - happy ) ) ) - 0.16 * happy ) );
  // Sad: inner upper corner droops.
  vec2 n = normalize( vec2( side * 0.75 * sad, 1.0 ) );
  d = max( d, dot( p, n ) - ( h - 0.11 * sad ) );
  return d;
}
void main() {
  vec2 uv = vUv - 0.5;
  uv.x *= 2.0;
  vec2 look = uLook * vec2( 0.08, 0.06 );
  float dl = eye( uv - vec2( -0.4, 0.0 ) - look, 1.0 );
  float dr = eye( uv - vec2( 0.4, 0.0 ) - look, -1.0 );
  float d = min( dl, dr );
  float core = smoothstep( 0.012, -0.004, d );
  float glow = exp( -max( d, 0.0 ) * 26.0 ) * 0.35;
  vec3 cool = vec3( 0.32, 0.78, 1.0 );
  vec3 warm = vec3( 1.0, 0.72, 0.38 );
  vec3 col = mix( cool, warm, uWarm );
  float scan = 0.88 + 0.12 * sin( vUv.y * 160.0 );
  vec3 c = col * ( core * 1.0 + glow ) * scan * uIntensity * 1.45;
  // Screen base: barely lit glass.
  c += col * 0.012 * uIntensity;
  gl_FragColor = vec4( c, 1.0 );
}`;

export class Robot {
  constructor(scene) {
    this.scene = scene;
    this.root = new THREE.Group();
    scene.add(this.root);

    const paint = weathered({ color: 0xffffff, map: createRobotTexture(), roughness: 0.5, metalness: 0.15, grime: 0.35, moss: 0.0, wetGloss: 0.3, scale: 2.5, name: 'robotPaint' });
    const plain = weathered({ color: 0xe6e1d6, roughness: 0.5, metalness: 0.15, grime: 0.4, moss: 0.0, wetGloss: 0.3, scale: 2.5, name: 'robotPlain' });
    const amber = weathered({ color: 0xc8701e, roughness: 0.5, metalness: 0.2, grime: 0.4, moss: 0.0, wetGloss: 0.3, scale: 2.5, name: 'robotAmber' });
    const dark = weathered({ color: 0x1d1f22, roughness: 0.45, metalness: 0.7, grime: 0.3, moss: 0, name: 'robotDark' });
    const rubber = new THREE.MeshStandardMaterial({ color: 0x0b0b0c, roughness: 0.75 });
    const glass = new THREE.MeshStandardMaterial({ color: 0x030405, roughness: 0.04, metalness: 0.4, envMapIntensity: 1.4 });
    const cast = (m) => { m.castShadow = true; m.receiveShadow = true; return m; };

    // Wheels.
    this.wheels = [];
    for (const s of [-1, 1]) {
      const w = new THREE.Group();
      w.position.set(s * 0.17, WHEEL_R, 0);
      const tire = cast(new THREE.Mesh(new THREE.TorusGeometry(WHEEL_R - 0.03, 0.032, 10, 28), rubber));
      tire.rotation.y = Math.PI / 2;
      const hub = cast(new THREE.Mesh(new THREE.CylinderGeometry(WHEEL_R - 0.045, WHEEL_R - 0.045, 0.05, 18), dark));
      hub.rotation.z = Math.PI / 2;
      // Spokes make the rotation readable.
      for (let k = 0; k < 3; k++) {
        const sp = new THREE.Mesh(new THREE.BoxGeometry(0.055, 0.012, WHEEL_R * 1.6), amber);
        sp.rotation.x = (k / 3) * Math.PI;
        sp.position.x = s * 0.02;
        w.add(sp);
      }
      w.add(tire, hub);
      this.root.add(w);
      this.wheels.push(w);
    }
    const axle = cast(new THREE.Mesh(new THREE.BoxGeometry(0.3, 0.07, 0.1), dark));
    axle.position.y = WHEEL_R;
    this.root.add(axle);

    // Body pivots around the axle so it can balance and lean.
    this.body = new THREE.Group();
    this.body.position.y = WHEEL_R;
    this.root.add(this.body);
    const torso = cast(new THREE.Mesh(roundedBox(0.3, 0.34, 0.24, 0.06, 3), paint));
    torso.position.y = 0.23;
    this.body.add(torso);
    const belly = cast(new THREE.Mesh(roundedBox(0.2, 0.1, 0.03, 0.012, 2), dark));
    belly.position.set(0, 0.16, 0.12);
    this.body.add(belly);
    this.led = new THREE.Mesh(new THREE.CircleGeometry(0.012, 12), new THREE.MeshBasicMaterial({ color: 0x000000 }));
    this.led.position.set(0.075, 0.33, 0.1205);
    this.body.add(this.led);
    const pack = cast(new THREE.Mesh(roundedBox(0.22, 0.24, 0.07, 0.02, 2), dark));
    pack.position.set(0, 0.25, -0.14);
    this.body.add(pack);
    const solar = cast(new THREE.Mesh(new THREE.BoxGeometry(0.2, 0.012, 0.14), glass));
    solar.position.set(0, 0.4, -0.12);
    solar.rotation.x = -0.5;
    this.body.add(solar);

    // Arms: shoulder -> elbow -> claw.
    this.arms = [];
    for (const s of [-1, 1]) {
      const shoulder = new THREE.Group();
      shoulder.position.set(s * 0.165, 0.33, 0.01);
      const joint = cast(new THREE.Mesh(new THREE.SphereGeometry(0.032, 12, 8), dark));
      shoulder.add(joint);
      const upper = cast(new THREE.Mesh(new THREE.CapsuleGeometry(0.022, 0.1, 4, 8), plain));
      upper.position.y = -0.07;
      shoulder.add(upper);
      const elbow = new THREE.Group();
      elbow.position.y = -0.14;
      shoulder.add(elbow);
      elbow.add(cast(new THREE.Mesh(new THREE.SphereGeometry(0.024, 10, 6), dark)));
      const fore = cast(new THREE.Mesh(new THREE.CapsuleGeometry(0.019, 0.09, 4, 8), plain));
      fore.position.y = -0.06;
      elbow.add(fore);
      const hand = new THREE.Group();
      hand.position.y = -0.125;
      elbow.add(hand);
      for (const f of [-1, 1]) {
        const finger = cast(new THREE.Mesh(new THREE.BoxGeometry(0.012, 0.045, 0.014), dark));
        finger.position.set(f * 0.012, -0.018, 0);
        finger.rotation.z = f * 0.25;
        hand.add(finger);
      }
      this.body.add(shoulder);
      this.arms.push({ shoulder, elbow, hand, side: s });
    }

    // Neck and head.
    this.neck = new THREE.Group();
    this.neck.position.y = 0.4;
    this.body.add(this.neck);
    const neckMesh = cast(new THREE.Mesh(new THREE.CylinderGeometry(0.022, 0.03, 0.08, 10), dark));
    neckMesh.position.y = 0.04;
    this.neck.add(neckMesh);
    this.head = new THREE.Group();
    this.head.position.y = 0.075;
    this.neck.add(this.head);
    const skull = cast(new THREE.Mesh(roundedBox(0.3, 0.18, 0.2, 0.06, 3), paint));
    skull.position.y = 0.085;
    this.head.add(skull);
    const visor = new THREE.Mesh(roundedBox(0.262, 0.128, 0.02, 0.03, 2), glass);
    visor.position.set(0, 0.085, 0.098);
    this.head.add(visor);
    this.eyeUniforms = {
      uOpen: { value: 0 }, uMood: { value: 0 }, uLook: { value: new THREE.Vector2() },
      uWarm: { value: 0 }, uIntensity: { value: 0 }, uTime: SHARED.uTime,
    };
    const eye = new THREE.Mesh(
      new THREE.PlaneGeometry(0.23, 0.105),
      new THREE.ShaderMaterial({
        uniforms: this.eyeUniforms,
        vertexShader: 'varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }',
        fragmentShader: EYE_FRAG,
        transparent: true,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      })
    );
    eye.position.set(0, 0.085, 0.1095);
    this.head.add(eye);
    // Ear discs.
    for (const s of [-1, 1]) {
      const ear = cast(new THREE.Mesh(new THREE.CylinderGeometry(0.035, 0.035, 0.02, 14), dark));
      ear.rotation.z = Math.PI / 2;
      ear.position.set(s * 0.152, 0.085, 0);
      this.head.add(ear);
    }
    // The lantern: a tiny warm bulb on a stalk.
    const stalk = cast(new THREE.Mesh(new THREE.CylinderGeometry(0.004, 0.006, 0.13, 6), dark));
    stalk.position.set(0.09, 0.235, -0.05);
    stalk.rotation.z = -0.12;
    this.head.add(stalk);
    this.bulb = new THREE.Mesh(new THREE.SphereGeometry(0.019, 12, 8), new THREE.MeshBasicMaterial({ color: 0x000000 }));
    this.bulb.position.set(0.098, 0.305, -0.05);
    this.head.add(this.bulb);
    const cage = new THREE.Mesh(new THREE.SphereGeometry(0.026, 8, 6), new THREE.MeshStandardMaterial({ color: 0x222222, wireframe: true }));
    cage.position.copy(this.bulb.position);
    this.head.add(cage);

    // Headlamp with a visible beam in the rain.
    this.lamp = new THREE.SpotLight(0xdfeaff, 0, 14, 0.36, 0.55, 2);
    this.lamp.position.set(0, 0.03, 0.1);
    this.lampTarget = new THREE.Object3D();
    this.lampTarget.position.set(0, -0.6, 3);
    this.head.add(this.lamp, this.lampTarget);
    this.lamp.target = this.lampTarget;
    this.beam = this._createBeam();
    this.head.add(this.beam);

    // Only the larger parts cast shadows: small ones cost a draw call each
    // and vanish in the penumbra anyway.
    const ws = new THREE.Vector3();
    this.root.updateMatrixWorld(true);
    this.root.traverse((o) => {
      if (!o.isMesh || !o.castShadow) return;
      o.geometry.computeBoundingSphere();
      o.getWorldScale(ws);
      if (o.geometry.boundingSphere.radius * Math.max(ws.x, ws.y, ws.z) < 0.06) o.castShadow = false;
    });

    this.state = {
      pos: new THREE.Vector3(), headWorld: new THREE.Vector3(), eyeWorld: new THREE.Vector3(),
      speed: 0, headSpeed: 0, moving: false, lamp: 0, mood: 0, reach: 0, warmth: 0,
    };
    this._p = { x: 0, z: 0 };
    this._p2 = { x: 0, z: 0 };
    this._look = new THREE.Vector3();
    this._m = new THREE.Matrix4();
    this._v = new THREE.Vector3();
    this._prevHead = null;
  }

  _createBeam() {
    const len = 6;
    const geo = new THREE.ConeGeometry(1.1, len, 24, 1, true);
    geo.translate(0, -len / 2, 0);
    geo.rotateX(-Math.PI / 2 - 0.2);
    const mat = new THREE.ShaderMaterial({
      uniforms: { ...THREE.UniformsLib.fog, uIntensity: { value: 0 }, uLen: { value: len } },
      vertexShader: /* glsl */ `
        #include <fog_pars_vertex>
        varying vec3 vN; varying vec3 vV; varying float vD;
        uniform float uLen;
        void main() {
          vec4 wp = modelMatrix * vec4( position, 1.0 );
          vN = normalize( mat3( modelMatrix ) * normal );
          vV = normalize( cameraPosition - wp.xyz );
          vD = length( position ) / uLen;
          vec4 mvPosition = viewMatrix * wp;
          gl_Position = projectionMatrix * mvPosition;
          #include <fog_vertex>
        }`,
      fragmentShader: /* glsl */ `
        #include <fog_pars_fragment>
        uniform float uIntensity;
        varying vec3 vN; varying vec3 vV; varying float vD;
        void main() {
          float facing = abs( dot( normalize( vN ), normalize( vV ) ) );
          // Soft edges; looking down the beam must not blind the lens.
          float a = pow( facing, 3.0 ) * ( 1.0 - 0.75 * pow( facing, 12.0 ) );
          a *= pow( 1.0 - clamp( vD, 0.0, 1.0 ), 2.2 ) * smoothstep( 0.0, 0.08, vD );
          gl_FragColor = vec4( vec3( 0.75, 0.85, 1.0 ) * a * uIntensity * 0.075, 1.0 );
          ${fogFadeGLSL}
        }`,
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      side: THREE.DoubleSide,
      fog: true,
    });
    const m = new THREE.Mesh(geo, mat);
    m.position.set(0, 0.03, 0.1);
    m.layers.set(LAYER_NO_REFLECT);
    m.renderOrder = 9;
    return m;
  }

  // Evaluate the whole performance at film time t.
  update(t, dt, time) {
    const st = this.state;
    const p = pathAt(t, this._p);
    const gy = groundY(p.x);
    // Speed and acceleration by finite differences (deterministic).
    const h = 0.05;
    const a = pathAt(t - h, { x: 0, z: 0 });
    const b = pathAt(t + h, { x: 0, z: 0 });
    const v0 = Math.hypot(p.x - a.x, p.z - a.z) / h;
    const v1 = Math.hypot(b.x - p.x, b.z - p.z) / h;
    const speed = (v0 + v1) / 2;
    const accel = (v1 - v0) / h;
    st.speed = speed;
    st.moving = speed > 0.05;

    const yaw = angleEnvelope(YAW, t);
    this.root.position.set(p.x, gy, p.z);
    this.root.rotation.set(0, yaw, 0);
    st.pos.copy(this.root.position);

    // Balance: lean into acceleration, settle with a small wobble.
    const slump = envelope(SLUMP, t);
    const wobble = noise1(time * 1.7) * 0.025 + noise1(time * 5.3 + 4) * 0.008 * (1 - slump);
    const curbBump = Math.abs(groundY(b.x) - groundY(a.x)) * 6;
    const lean = clamp(accel * 0.07 + speed * 0.06, -0.3, 0.35) + wobble + slump * 0.32 + curbBump;
    this.body.rotation.set(lean, 0, noise1(time * 1.1 + 9) * 0.012);
    this.body.position.y = WHEEL_R + Math.abs(Math.sin(distanceAt(t) * 9)) * 0.004 * Math.min(speed, 1);

    // Wheels roll with the distance travelled; turning in place spins them in opposite directions.
    const dist = distanceAt(t);
    const yawRate = (angleEnvelope(YAW, t + h) - angleEnvelope(YAW, t - h)) / (2 * h);
    for (const w of this.wheels) {
      const s = Math.sign(w.position.x);
      w.rotation.x = dist / WHEEL_R + s * angleEnvelope(YAW, t) * 0.17 / WHEEL_R;
    }
    void yawRate;

    // Head: look at a target in the world, with curiosity tilt and life.
    vecEnvelope(LOOK, t, this._look);
    this.root.updateMatrixWorld(true);
    this._m.copy(this.neck.matrixWorld).invert();
    const local = this._v.copy(this._look).applyMatrix4(this._m);
    let hy = Math.atan2(local.x, local.z);
    let hp = Math.atan2(local.y - 0.08, Math.hypot(local.x, local.z));
    hy = clamp(hy, -1.5, 1.5);
    hp = clamp(hp, -0.7, 0.9);
    hy += noise1(time * 0.6 + 2) * 0.05;
    hp += noise1(time * 0.5 + 7) * 0.03;
    hp = lerp(hp, -0.62, slump);
    hy = lerp(hy, 0.1, slump);
    const roll = envelope(ROLL, t) + noise1(time * 0.4 + 13) * 0.03;
    this.neck.rotation.set(0, hy, 0);
    this.head.rotation.set(-hp, 0, roll);

    // Arms: rest pose swings a little; reach lifts the right arm to the glass.
    const reach = envelope(REACH, t);
    st.reach = reach;
    for (const arm of this.arms) {
      const swing = Math.sin(dist * 6 + (arm.side > 0 ? 0 : Math.PI)) * 0.12 * Math.min(speed, 1);
      const rest = -0.15 + swing - slump * 0.3;
      const r = arm.side > 0 ? 0 : reach;
      const reachUp = t > 100 ? 1 : 0;
      // Right arm (side -1 in body space faces screen-left) reaches forward and up.
      const sh = lerp(rest, -1.35 - reachUp * 0.55, r);
      arm.shoulder.rotation.set(sh, 0, arm.side * lerp(0.12, -0.08, r));
      arm.elbow.rotation.set(lerp(-0.25, -0.35 + reachUp * 0.25, r), 0, 0);
      arm.hand.rotation.set(lerp(0, 0.4, r), 0, 0);
    }

    // Eyes.
    let open = envelope(EYE_OPEN, t);
    for (const bt of BLINKS) {
      const d = Math.abs(t - bt);
      if (d < 0.14) open *= smoothstep(0.0, 0.14, d) * 0.9 + 0.1;
    }
    const mood = envelope(MOOD, t);
    const warm = envelope(WARMTH, t);
    const eu = this.eyeUniforms;
    eu.uOpen.value = open * (1 - Math.max(0, mood) * 0.25);
    eu.uMood.value = mood;
    eu.uWarm.value = warm;
    eu.uIntensity.value = envelope(EYE_I, t);
    eu.uLook.value.set(clamp(-hy * 0.4, -1, 1), clamp(hp * 0.6, -1, 1));
    st.mood = mood;
    st.warmth = warm;

    // Lantern bulb and chest LED: a slow pulse, warmer when moved.
    const ant = envelope(ANTENNA, t);
    const pulse = 0.75 + 0.25 * Math.sin(time * 2.2);
    const bulbCol = new THREE.Color(1.0, lerp(0.55, 0.7, warm), lerp(0.25, 0.4, warm));
    this.bulb.material.color.copy(bulbCol).multiplyScalar(ant * pulse * lerp(3, 6, warm));
    this.led.material.color.setRGB(0.2, 1.0, 0.6).multiplyScalar(ant * (0.5 + 0.5 * Math.sin(time * 3.0)) * 2);

    const lamp = envelope(LAMP, t);
    st.lamp = lamp;
    this.lamp.intensity = lamp * 9;
    this.beam.material.uniforms.uIntensity.value = lamp;

    // World-space head position for camera framing and focus.
    this.head.getWorldPosition(st.headWorld);
    st.headWorld.y += 0.085;
    st.eyeWorld.copy(st.headWorld);
    if (this._prevHead === null) this._prevHead = { y: hy, p: hp };
    st.headSpeed = dt > 0 ? Math.hypot(hy - this._prevHead.y, hp - this._prevHead.p) / dt : 0;
    this._prevHead.y = hy;
    this._prevHead.p = hp;
  }
}

export { PATH as ROBOT_PATH, pathAt as robotPathAt, groundY };
