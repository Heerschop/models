// Street dressing: neon signs, awnings, ledges, air conditioners, pipes,
// overhead cables, street lamps, abandoned cars, debris, a vending machine
// that still glows, a steam vent and a derelict monorail.
import * as THREE from 'three';
import { rng, hash1, clamp } from '../core/util.js';
import { SHARED, weathered, mergeAll, roundedBox } from './materials.js';
import { fogFadeGLSL } from '../core/fog.js';
import { SIGN_SLOTS } from '../core/textures.js';
import { AVENUE_HALF, ROAD_HALF, SIDEWALK_Y, crossStreetCenter } from './city.js';
import { LAYER_NO_REFLECT } from './reflection.js';

// ---------------------------------------------------------------------------
// Neon signs share one atlas and one draw call. Each vertex carries its
// flicker behaviour; a few hero signs are driven from JavaScript so their
// light, their reflections and the electrical buzz stay in sync.
export const HERO_SIGN_ON = [1, 1, 1, 1];

function signFlicker(t, phase, mode) {
  const h = (n) => { const x = Math.sin(n) * 43758.5453; return x - Math.floor(x); };
  t += phase * 17;
  if (mode === 1) {
    let on = h(Math.floor(t * 14)) > 0.2 ? 1 : 0.12;
    if (h(Math.floor(t * 0.7) + 3) > 0.75) on *= 0.25 + 0.75 * (h(Math.floor(t * 30)) > 0.5 ? 1 : 0);
    return on;
  }
  if (mode === 2) return h(Math.floor(t * 3)) > 0.6 ? (h(Math.floor(t * 25)) > 0.4 ? 1 : 0) : 0.05;
  if (mode === 3) return 0.04;
  return 1;
}

function createSignMaterial(atlas) {
  return new THREE.ShaderMaterial({
    uniforms: {
      ...THREE.UniformsLib.fog,
      tAtlas: { value: atlas },
      uTime: SHARED.uTime,
      uNeon: SHARED.uNeon,
      uHero: { value: HERO_SIGN_ON },
    },
    vertexShader: /* glsl */ `
      #include <fog_pars_vertex>
      attribute vec4 aFlick; // phase, mode, brightness, hero index (-1: none)
      uniform float uTime;
      uniform float uHero[ 4 ];
      varying vec2 vUv;
      varying float vI;
      float hash( float n ) { return fract( sin( n ) * 43758.5453 ); }
      void main() {
        vUv = uv;
        float t = uTime + aFlick.x * 17.0;
        float m = aFlick.y;
        float on = 1.0;
        if ( m > 0.5 && m < 1.5 ) {
          on = hash( floor( t * 14.0 ) ) > 0.2 ? 1.0 : 0.12;
          if ( hash( floor( t * 0.7 ) + 3.0 ) > 0.75 ) on *= 0.25 + 0.75 * step( 0.5, hash( floor( t * 30.0 ) ) );
        } else if ( m > 1.5 && m < 2.5 ) {
          on = hash( floor( t * 3.0 ) ) > 0.6 ? step( 0.4, hash( floor( t * 25.0 ) ) ) : 0.05;
        } else if ( m > 2.5 ) {
          on = 0.04;
        }
        int hi = int( aFlick.w + 0.5 );
        if ( aFlick.w > -0.5 ) {
          on = hi == 0 ? uHero[ 0 ] : hi == 1 ? uHero[ 1 ] : hi == 2 ? uHero[ 2 ] : uHero[ 3 ];
        }
        vI = on * aFlick.z;
        vec4 mvPosition = modelViewMatrix * vec4( position, 1.0 );
        gl_Position = projectionMatrix * mvPosition;
        #include <fog_vertex>
      }`,
    fragmentShader: /* glsl */ `
      #include <fog_pars_fragment>
      uniform sampler2D tAtlas;
      uniform float uNeon;
      varying vec2 vUv;
      varying float vI;
      void main() {
        vec3 c = texture2D( tAtlas, vUv ).rgb;
        gl_FragColor = vec4( c * vI * 5.5 * uNeon, 1.0 );
        ${fogFadeGLSL}
      }`,
    transparent: true,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
    side: THREE.DoubleSide,
    fog: true,
  });
}

// Additive cone of light in the rain under a working lamp.
export function createLightCone(radius, height, color) {
  const geo = new THREE.ConeGeometry(radius, height, 32, 1, true);
  geo.translate(0, -height / 2, 0);
  const mat = new THREE.ShaderMaterial({
    uniforms: {
      ...THREE.UniformsLib.fog,
      uColor: { value: new THREE.Color(color) },
      uIntensity: { value: 1 },
      uTime: SHARED.uTime,
      uNoise: SHARED.uNoise,
      uHeight: { value: height },
    },
    vertexShader: /* glsl */ `
      #include <fog_pars_vertex>
      varying vec3 vN;
      varying vec3 vView;
      varying float vY;
      varying vec3 vW;
      uniform float uHeight;
      void main() {
        vec4 wp = modelMatrix * vec4( position, 1.0 );
        vW = wp.xyz;
        vN = normalize( mat3( modelMatrix ) * normal );
        vView = normalize( cameraPosition - wp.xyz );
        vY = -position.y / uHeight;
        vec4 mvPosition = viewMatrix * wp;
        gl_Position = projectionMatrix * mvPosition;
        #include <fog_vertex>
      }`,
    fragmentShader: /* glsl */ `
      #include <fog_pars_fragment>
      uniform vec3 uColor;
      uniform float uIntensity;
      uniform float uTime;
      uniform sampler2D uNoise;
      varying vec3 vN;
      varying vec3 vView;
      varying float vY;
      varying vec3 vW;
      void main() {
        float rim = abs( dot( normalize( vN ), normalize( vView ) ) );
        float body = pow( rim, 1.6 );
        float fall = ( 1.0 - vY ) * ( 1.0 - vY ) * 0.85 + 0.15;
        float n = texture2D( uNoise, vec2( vW.x * 0.25 + vW.z * 0.25, vW.y * 0.06 + uTime * 0.05 ) ).r;
        float a = body * fall * ( 0.55 + n * 0.7 ) * smoothstep( 0.0, 0.05, vY );
        a *= smoothstep( 0.6, 3.5, distance( cameraPosition, vW ) ); // never fog the lens
        gl_FragColor = vec4( uColor * a * uIntensity * 0.16, 1.0 );
        ${fogFadeGLSL}
      }`,
    transparent: true,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
    side: THREE.DoubleSide,
    fog: true,
  });
  const m = new THREE.Mesh(geo, mat);
  m.layers.set(LAYER_NO_REFLECT);
  m.renderOrder = 8;
  return m;
}

// ---------------------------------------------------------------------------
// Hover cars, built from an extruded side profile.
function carGeometries(variant) {
  const L = variant === 'van' ? 5.2 : 4.6;
  const H = variant === 'van' ? 1.9 : 1.35;
  const s = new THREE.Shape();
  if (variant === 'van') {
    s.moveTo(-2.6, 0.3); s.lineTo(-2.62, 1.7); s.lineTo(-2.3, 1.9); s.lineTo(1.3, 1.9);
    s.lineTo(2.3, 1.05); s.lineTo(2.62, 0.85); s.lineTo(2.6, 0.35); s.lineTo(2.2, 0.22); s.lineTo(-2.2, 0.22);
  } else {
    s.moveTo(-2.3, 0.32); s.lineTo(-2.36, 0.72); s.lineTo(-1.65, 0.86); s.lineTo(-0.95, 1.3);
    s.lineTo(0.65, 1.34); s.lineTo(1.55, 0.95); s.lineTo(2.3, 0.82); s.lineTo(2.36, 0.42); s.lineTo(2.0, 0.24); s.lineTo(-2.0, 0.24);
  }
  s.closePath();
  const W = 1.9;
  const body = new THREE.ExtrudeGeometry(s, { depth: W, bevelEnabled: true, bevelThickness: 0.07, bevelSize: 0.06, bevelSegments: 2, curveSegments: 4 });
  body.translate(0, 0, -W / 2);
  // Glass band.
  const g = new THREE.Shape();
  if (variant === 'van') {
    g.moveTo(1.25, 1.82); g.lineTo(2.18, 1.08); g.lineTo(1.2, 1.08); g.lineTo(-2.4, 1.1); g.lineTo(-2.4, 1.6); g.lineTo(-2.2, 1.82);
  } else {
    g.moveTo(-1.55, 0.9); g.lineTo(-0.9, 1.26); g.lineTo(0.6, 1.29); g.lineTo(1.45, 0.94); g.lineTo(0.0, 0.92);
  }
  g.closePath();
  const glass = new THREE.ExtrudeGeometry(g, { depth: W + 0.16, bevelEnabled: false, curveSegments: 2 });
  glass.translate(0, 0, -(W + 0.16) / 2);
  const pads = [];
  for (const [x, z] of [[-1.5, -0.65], [-1.5, 0.65], [1.5, -0.65], [1.5, 0.65]]) {
    const p = new THREE.CylinderGeometry(0.32, 0.38, 0.22, 14);
    p.translate(x, 0.12, z);
    pads.push(p);
  }
  const lights = new THREE.BoxGeometry(0.06, 0.08, W * 0.9);
  lights.translate(-L / 2 - 0.02, 0.62, 0);
  return { body, glass, pads: mergeAll(pads), lights, L, H };
}

// ---------------------------------------------------------------------------
export class Street {
  constructor(scene, { frontLots, atlas }) {
    this.scene = scene;
    this.r = rng(31337);
    this.heroLights = [];
    this.lamps = [];
    this.signMat = createSignMaterial(atlas);

    this.metal = weathered({ color: 0x2c2f33, roughness: 0.5, metalness: 0.75, grime: 0.6, moss: 0.05, name: 'metal' });
    this.concrete = weathered({ color: 0x8a8682, roughness: 0.9, grime: 0.8, moss: 0.35, name: 'concrete' });
    this.painted = weathered({ color: 0x6d6a64, roughness: 0.6, metalness: 0.3, grime: 0.7, moss: 0.1, name: 'painted' });

    this._signs = { pos: [], uv: [], flick: [], idx: [] };
    this._metalGeos = [];
    this._concreteGeos = [];
    this._paintedGeos = [];
    this._awningGeos = [];

    for (const lot of frontLots) this._dressLot(lot);
    this._buildSigns();
    this._buildCables();
    this._buildLamps();
    this._buildCars();
    this._buildDebris();
    this._buildVending();
    this._buildSteam();
    this._buildMonorail();
    this._buildTrafficSignal();
    this._flush();
  }

  // ---- signs ---------------------------------------------------------------
  _addSign(slot, cx, cy, cz, w, h, rotY, mode, phase, bright = 1, hero = -1) {
    const [u0, v0, u1, v1] = slot.uv;
    const q = new THREE.PlaneGeometry(w, h);
    q.rotateY(rotY);
    q.translate(cx, cy, cz);
    const p = q.attributes.position.array;
    const base = this._signs.pos.length / 3;
    this._signs.pos.push(...p);
    // PlaneGeometry vertex order: top-left, top-right, bottom-left, bottom-right.
    this._signs.uv.push(u0, v1, u1, v1, u0, v0, u1, v0);
    for (let i = 0; i < 4; i++) this._signs.flick.push(phase, mode, bright, hero);
    this._signs.idx.push(base, base + 2, base + 1, base + 2, base + 3, base + 1);
    q.dispose();
  }

  _buildSigns() {
    const s = this._signs;
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.Float32BufferAttribute(s.pos, 3));
    geo.setAttribute('uv', new THREE.Float32BufferAttribute(s.uv, 2));
    geo.setAttribute('aFlick', new THREE.Float32BufferAttribute(s.flick, 4));
    geo.setIndex(s.idx);
    const mesh = new THREE.Mesh(geo, this.signMat);
    mesh.renderOrder = 7;
    mesh.frustumCulled = false;
    this.scene.add(mesh);
    this.signs = mesh;
  }

  _slot(kind, name) {
    const list = SIGN_SLOTS[kind];
    return list.find((x) => x.name === name) || list[0];
  }

  _dressLot(lot) {
    const r = this.r;
    const side = lot.side;
    const fx = side * AVENUE_HALF; // facade plane
    const rotFacing = side < 0 ? Math.PI / 2 : -Math.PI / 2;
    const len = lot.z1 - lot.z0;
    const zc = (lot.z0 + lot.z1) / 2;
    const out = -side; // direction from facade towards the street

    const fascia = (name, z, w, mode, hero = -1, y = 3.75) => {
      const slot = this._slot('h', name);
      const h = w / 4;
      this._addSign(slot, fx + out * 0.14, y, z, w, h, rotFacing, mode, r(), 1, hero);
      const b = new THREE.BoxGeometry(0.14, h + 0.2, w + 0.2);
      b.translate(fx + out * 0.07, y, z);
      this._metalGeos.push(b);
      return slot;
    };
    const blade = (name, z, y, w, mode, hero = -1) => {
      const slot = this._slot('v', name);
      const h = w * 4;
      const x = fx + out * (0.5 + w / 2);
      this._addSign(slot, x, y, z + 0.09, w, h, 0, mode, r(), 1, hero);
      this._addSign(slot, x, y, z - 0.09, w, h, Math.PI, mode, r(), 1, hero);
      const b = new THREE.BoxGeometry(w + 0.16, h + 0.16, 0.14);
      b.translate(x, y, z);
      this._metalGeos.push(b);
      for (const dy of [-h * 0.35, h * 0.35]) {
        const arm = new THREE.BoxGeometry(0.5, 0.08, 0.08);
        arm.translate(fx + out * 0.25, y + dy, z);
        this._metalGeos.push(arm);
      }
      return slot;
    };
    const awning = (z0, z1, color) => {
      const depth = 2.1;
      const g = new THREE.BoxGeometry(depth, 0.05, z1 - z0);
      g.translate(depth / 2, 0, 0); // extends towards +x, sloping down
      g.rotateZ(-0.26);
      if (side > 0) g.rotateY(Math.PI); // right-hand fronts face -x
      g.translate(fx, 3.15, (z0 + z1) / 2);
      const c = new THREE.Color(color);
      const col = new Float32Array(g.attributes.position.count * 3);
      for (let i = 0; i < col.length; i += 3) col.set([c.r, c.g, c.b], i);
      g.setAttribute('color', new THREE.BufferAttribute(col, 3));
      this._awningGeos.push(g);
      // Support struts.
      for (const z of [z0 + 0.2, z1 - 0.2]) {
        const st = new THREE.BoxGeometry(depth * 0.95, 0.04, 0.04);
        st.translate(fx + out * depth * 0.47, 2.9, z);
        this._metalGeos.push(st);
      }
    };

    if (lot.hero) {
      switch (lot.id) {
        case 'flower': blade('CAFE', 10.5, 7.5, 1.0, 2); break;
        case 'shelter':
          awning(13, 27, 0x4a1f1a);
          fascia('REPAIR', 20.5, 6.0, 0, 0, 3.85);
          break;
        case 'pharmacy': fascia('PHARMACY', 37, 7.0, 0); blade('glyph', 44.5, 9, 1.2, 1); break;
        case 'noodles':
          awning(-38, -20, 0x163a3a);
          fascia('NOODLES', -29, 6.4, 0, 1, 3.85);
          blade('BAR', -21, 7.5, 1.0, 1);
          break;
        case 'hotel': blade('HOTEL', -30, 11, 2.2, 0, 2); break;
        case 'arcade': fascia('ARCADE', -14, 6.0, 1); break;
        case 'open24': fascia('OPEN 24H', 4, 6.4, 2); blade('glyph', -4.5, 8, 1.0, 3); break;
        case 'lumen': fascia('SYNTH·LAB', 22, 7.0, 0); break;
        case 'motel': fascia('MOTEL', 38, 5.6, 0); fascia('NO VACANCY', 38, 3.2, 1, -1, 5.6); break;
        default: break;
      }
    } else {
      const modes = [0, 0, 0, 1, 1, 2, 3, 3];
      if (r() < 0.75) {
        const slot = SIGN_SLOTS.h[Math.floor(r() * SIGN_SLOTS.h.length)];
        fascia(slot.name, zc + (r() - 0.5) * len * 0.3, clamp(len * 0.55, 3, 7), modes[Math.floor(r() * modes.length)]);
      }
      if (r() < 0.5) {
        const slot = SIGN_SLOTS.v[Math.floor(r() * SIGN_SLOTS.v.length)];
        blade(slot.name, lot.z0 + 1.5 + r() * (len - 3), 6 + r() * 8, 0.9 + r() * 0.6, modes[Math.floor(r() * modes.length)]);
      }
      if (r() < 0.35) awning(lot.z0 + 1, lot.z1 - 1, [0x4a1f1a, 0x163a3a, 0x2f3320, 0x3a2c18][Math.floor(r() * 4)]);
    }

    // Facade clutter: ledges, air conditioners, pipes.
    if (lot.id === 'memory') return;
    const style = lot.style ?? 0.5;
    const top = Math.min(lot.h, 60);
    if (style < 0.34) {
      const floorH = 3.2 + 1.1 * ((style * 3.71) % 1);
      for (let y = 4.2 + floorH; y < top - 1; y += floorH) {
        const g = new THREE.BoxGeometry(0.28, 0.16, len - 0.6);
        g.translate(fx + out * 0.14, y, zc);
        this._concreteGeos.push(g);
      }
    }
    const nAC = Math.floor(len / 5);
    for (let i = 0; i < nAC; i++) {
      if (r() < 0.45) continue;
      const y = 5.5 + Math.floor(r() * Math.max(1, (top - 8) / 3.6)) * 3.6;
      const z = lot.z0 + 1 + r() * (len - 2);
      const g = new THREE.BoxGeometry(0.55, 0.55, 0.85);
      g.translate(fx + out * 0.3, y, z);
      this._paintedGeos.push(g);
    }
    if (r() < 0.7) {
      const pz = r() < 0.5 ? lot.z0 + 0.35 : lot.z1 - 0.35;
      const g = new THREE.CylinderGeometry(0.07, 0.07, top, 6);
      g.translate(fx + out * 0.12, top / 2, pz);
      this._metalGeos.push(g);
    }
  }

  // ---- cables ---------------------------------------------------------------
  _buildCables() {
    const r = rng(77);
    const geos = [];
    for (let z = -150; z < 160; z += 5 + r() * 7) {
      const y0 = 6 + r() * 10, y1 = y0 + (r() - 0.5) * 3;
      const z1 = z + (r() - 0.5) * 6;
      const a = new THREE.Vector3(-AVENUE_HALF + 0.1, y0, z);
      const b = new THREE.Vector3(AVENUE_HALF - 0.1, y1, z1);
      const sag = 0.6 + r() * 1.8;
      const mid = a.clone().add(b).multiplyScalar(0.5);
      mid.y -= sag * 2;
      const curve = new THREE.QuadraticBezierCurve3(a, mid, b);
      geos.push(new THREE.TubeGeometry(curve, 18, 0.018 + r() * 0.015, 4, false));
      if (r() < 0.12) {
        // A snapped cable hanging down the facade.
        const s = new THREE.Vector3(a.x, a.y, a.z);
        const e = new THREE.Vector3(a.x + 1.2, 1.2 + r() * 2, a.z + (r() - 0.5) * 2);
        const m2 = s.clone().lerp(e, 0.5).add(new THREE.Vector3(0.8, 0, 0));
        geos.push(new THREE.TubeGeometry(new THREE.QuadraticBezierCurve3(s, m2, e), 12, 0.02, 4, false));
      }
    }
    const mesh = new THREE.Mesh(mergeAll(geos), new THREE.MeshStandardMaterial({ color: 0x111214, roughness: 0.5, metalness: 0.2 }));
    mesh.castShadow = true;
    this.scene.add(mesh);
  }

  // ---- lamps -----------------------------------------------------------------
  _buildLamps() {
    const r = rng(5);
    const poles = [];
    const heads = [];
    const working = [
      { x: -1, z: -4, color: 0xffc58a, intensity: 1.0, flicker: true },
      { x: 1, z: 34, color: 0xffd6a0, intensity: 0.6, flicker: false },
    ];
    const isWorking = (side, z) => working.find((w) => w.x === side && Math.abs(w.z - z) < 1);
    const lampAt = (side, z, tilt = 0) => {
      const x = side * (ROAD_HALF + 0.7);
      const pole = new THREE.CylinderGeometry(0.08, 0.12, 7.6, 8);
      pole.translate(0, 3.8, 0);
      const arm = new THREE.BoxGeometry(2.4, 0.09, 0.09);
      arm.translate(-side * 1.15, 7.45, 0);
      const head = new THREE.BoxGeometry(0.75, 0.16, 0.34);
      head.translate(-side * 2.2, 7.35, 0);
      const parts = [pole, arm, head];
      for (const g of parts) {
        if (tilt) g.rotateZ(tilt);
        g.translate(x, SIDEWALK_Y, z);
      }
      poles.push(pole, arm);
      heads.push(head);
    };
    for (let z = -300; z <= 300; z += 26) {
      for (const side of [-1, 1]) {
        const zz = z + (side > 0 ? 13 : 0);
        const k = Math.round((zz - 52) / 98);
        if (Math.abs(zz - crossStreetCenter(k)) < 9) continue;
        const w = isWorking(side, zz);
        if (w) continue;
        const tilt = r() < 0.1 ? (r() - 0.5) * 0.25 : 0;
        lampAt(side, zz, tilt);
      }
    }
    for (const w of working) lampAt(w.x, w.z);
    const poleMesh = new THREE.Mesh(mergeAll(poles), this.metal);
    poleMesh.castShadow = true;
    poleMesh.receiveShadow = true;
    this.scene.add(poleMesh);
    const headMesh = new THREE.Mesh(mergeAll(heads), new THREE.MeshStandardMaterial({ color: 0x1a1a1a, roughness: 0.3, metalness: 0.6 }));
    headMesh.castShadow = true;
    this.scene.add(headMesh);

    // Working lamps: a bulb, a spot light and a cone of light in the rain.
    for (const w of working) {
      const x = w.x * (ROAD_HALF + 0.7) - w.x * 2.2;
      const y = 7.25 + SIDEWALK_Y;
      const bulb = new THREE.Mesh(new THREE.BoxGeometry(0.6, 0.04, 0.24), new THREE.MeshBasicMaterial({ color: new THREE.Color(w.color).multiplyScalar(6) }));
      bulb.position.set(x, y, w.z);
      this.scene.add(bulb);
      const spot = new THREE.SpotLight(w.color, 900 * w.intensity, 30, 0.75, 0.7, 2);
      spot.position.set(x, y - 0.1, w.z);
      spot.target.position.set(x + w.x * 1.0, 0, w.z);
      this.scene.add(spot, spot.target);
      const cone = createLightCone(3.6, y, w.color);
      cone.position.set(x, y, w.z);
      this.scene.add(cone);
      this.lamps.push({ ...w, bulb, spot, cone, base: 900 * w.intensity, baseColor: bulb.material.color.clone() });
    }
  }

  // ---- cars ------------------------------------------------------------------
  _buildCars() {
    const cars = [
      { x: -3.6, z: 30, yaw: 0.08, color: 0x24464a, v: 'sedan', tilt: 0.02 },
      { x: 4.3, z: 14, yaw: -0.12, color: 0x8a6a2a, v: 'sedan', tilt: -0.03 },
      { x: 4.7, z: -18.5, yaw: -0.05, color: 0x5a5d60, v: 'van', tilt: 0.0 },
      { x: 2.6, z: -31, yaw: 0.7, color: 0x6a2420, v: 'sedan', tilt: 0.06 },
      { x: 4.9, z: 46, yaw: 0.02, color: 0x2a2a30, v: 'sedan', tilt: 0 },
      { x: -4.3, z: 72, yaw: 2.75, color: 0x3c4a30, v: 'van', tilt: 0.04 },
      { x: 3.4, z: -62, yaw: -0.25, color: 0x6f6f70, v: 'sedan', tilt: 0.02 },
      { x: -4.6, z: -88, yaw: 0.1, color: 0x22303f, v: 'sedan', tilt: 0 },
      { x: 4.4, z: 92, yaw: 3.1, color: 0x5a4030, v: 'sedan', tilt: 0.03 },
    ];
    const bodies = [], glasses = [], pads = [], tails = [];
    const m4 = new THREE.Matrix4();
    const q = new THREE.Quaternion();
    const e = new THREE.Euler();
    this.carSpots = [];
    for (const c of cars) {
      const g = carGeometries(c.v);
      e.set(c.tilt, Math.PI / 2 + c.yaw, c.tilt * 0.6, 'YXZ');
      q.setFromEuler(e);
      m4.compose(new THREE.Vector3(c.x, 0.0, c.z), q, new THREE.Vector3(1, 1, 1));
      const col = new THREE.Color(c.color);
      for (const [geo, list, colored] of [[g.body, bodies, true], [g.glass, glasses, false], [g.pads, pads, false], [g.lights, tails, false]]) {
        geo.applyMatrix4(m4);
        if (colored) {
          const n = geo.attributes.position.count;
          const arr = new Float32Array(n * 3);
          for (let i = 0; i < n; i++) arr.set([col.r, col.g, col.b], i * 3);
          geo.setAttribute('color', new THREE.BufferAttribute(arr, 3));
        }
        list.push(geo);
      }
      this.carSpots.push({ ...c, matrix: m4.clone(), length: g.L });
    }
    const paint = weathered({ color: 0xffffff, roughness: 0.38, metalness: 0.55, grime: 0.9, moss: 0.4, wetGloss: 0.3, name: 'carPaint' });
    paint.vertexColors = true;
    const body = new THREE.Mesh(mergeAll(bodies, { keepColor: true }), paint);
    body.castShadow = body.receiveShadow = true;
    const glass = new THREE.Mesh(mergeAll(glasses), new THREE.MeshStandardMaterial({ color: 0x0a0d10, roughness: 0.06, metalness: 0.6, envMapIntensity: 1.2 }));
    const padMesh = new THREE.Mesh(mergeAll(pads), this.metal);
    padMesh.castShadow = true;
    const tail = new THREE.Mesh(mergeAll(tails), new THREE.MeshStandardMaterial({ color: 0x220405, emissive: 0x300203, roughness: 0.3 }));
    this.scene.add(body, glass, padMesh, tail);
    // One car's hazard lights still blink, years later.
    const hz = this.carSpots[3];
    const hzGeo = [];
    for (const zz of [-0.78, 0.78]) {
      const b = new THREE.SphereGeometry(0.07, 8, 6);
      b.translate(-hz.length / 2 - 0.05, 0.64, zz);
      b.applyMatrix4(hz.matrix);
      hzGeo.push(b);
    }
    this.hazard = new THREE.Mesh(mergeAll(hzGeo), new THREE.MeshBasicMaterial({ color: 0x000000 }));
    this.scene.add(this.hazard);
  }

  // ---- debris ----------------------------------------------------------------
  _buildDebris() {
    const r = rng(909);
    const crates = [], barrels = [], bags = [];
    for (let i = 0; i < 70; i++) {
      const side = r() < 0.5 ? -1 : 1;
      const z = -140 + r() * 290;
      const onWalk = r() < 0.7;
      const x = onWalk ? side * (ROAD_HALF + 0.6 + r() * 4.2) : side * (ROAD_HALF - 0.4 - r() * 1.5);
      const y = onWalk ? SIDEWALK_Y : 0;
      // Keep the robot's path along the left pavement clear.
      if (side < 0 && onWalk && z > -12 && z < 24 && Math.abs(x + 9.7) < 1.2) continue;
      // ...and the corner where it ends the film, in the sun.
      if (Math.hypot(x + 6.6, z + 11.8) < 3.4 || Math.hypot(x + 9.0, z + 9.2) < 2.2) continue;
      const kind = r();
      if (kind < 0.35) crates.push([x, y, z, 0.5 + r() * 0.5, r() * 3]);
      else if (kind < 0.55) barrels.push([x, y, z, r() < 0.25]);
      else bags.push([x, y, z, 0.35 + r() * 0.3, r() * 3]);
    }
    const m4 = new THREE.Matrix4();
    const q = new THREE.Quaternion();
    const v = new THREE.Vector3();
    const s = new THREE.Vector3();
    const up = new THREE.Vector3(0, 1, 0);
    const inst = (geo, mat, list, fn) => {
      const mesh = new THREE.InstancedMesh(geo, mat, list.length);
      list.forEach((it, i) => mesh.setMatrixAt(i, fn(it)));
      mesh.castShadow = mesh.receiveShadow = true;
      this.scene.add(mesh);
      return mesh;
    };
    const wood = weathered({ color: 0x5a4632, roughness: 0.85, grime: 0.8, moss: 0.4, name: 'wood' });
    const rust = weathered({ color: 0x5c3a24, roughness: 0.6, metalness: 0.6, grime: 0.9, moss: 0.15, name: 'rust' });
    const plastic = new THREE.MeshStandardMaterial({ color: 0x0c0c0e, roughness: 0.25, metalness: 0.0 });
    inst(new THREE.BoxGeometry(1, 1, 1), wood, crates, ([x, y, z, sz, a]) => {
      q.setFromAxisAngle(up, a);
      return m4.compose(v.set(x, y + sz / 2, z), q, s.set(sz, sz * 0.8, sz));
    });
    inst(new THREE.CylinderGeometry(0.3, 0.3, 0.9, 14), rust, barrels, ([x, y, z, fallen]) => {
      if (fallen) {
        q.setFromEuler(new THREE.Euler(Math.PI / 2, hash1(z * 3.7 + x) * Math.PI * 2, 0, 'YXZ'));
        return m4.compose(v.set(x, y + 0.3, z), q, s.set(1, 1, 1));
      }
      q.identity();
      return m4.compose(v.set(x, y + 0.45, z), q, s.set(1, 1, 1));
    });
    inst(new THREE.IcosahedronGeometry(0.5, 1), plastic, bags, ([x, y, z, sz, a]) => {
      q.setFromAxisAngle(up, a);
      return m4.compose(v.set(x, y + sz * 0.35, z), q, s.set(sz * 1.2, sz * 0.75, sz));
    });
  }

  // ---- vending machine ---------------------------------------------------------
  _buildVending() {
    const cv = document.createElement('canvas');
    cv.width = 128; cv.height = 256;
    const g = cv.getContext('2d');
    g.fillStyle = '#0d2236';
    g.fillRect(0, 0, 128, 256);
    g.fillStyle = '#bfe6ff';
    g.fillRect(8, 8, 112, 30);
    const cols = ['#ff5a5a', '#ffd35a', '#5affb4', '#5ab4ff', '#ff8ae0', '#ffffff'];
    for (let row = 0; row < 5; row++) {
      for (let c = 0; c < 4; c++) {
        g.fillStyle = cols[(row * 4 + c) % cols.length];
        g.fillRect(14 + c * 26, 50 + row * 34, 16, 26);
      }
    }
    g.fillStyle = '#1a1a1a';
    g.fillRect(20, 226, 88, 18);
    const tex = new THREE.CanvasTexture(cv);
    tex.colorSpace = THREE.SRGBColorSpace;
    const mats = [];
    const shell = weathered({ color: 0x8a1e1e, roughness: 0.45, metalness: 0.4, grime: 0.8, moss: 0.15, name: 'vendShell' });
    const face = new THREE.MeshStandardMaterial({ color: 0x050505, emissive: 0xffffff, emissiveMap: tex, emissiveIntensity: 2.6, roughness: 0.1, metalness: 0.2 });
    for (let i = 0; i < 6; i++) mats.push(shell);
    mats[1] = face; // -x face looks at the street
    const box = new THREE.Mesh(new THREE.BoxGeometry(0.85, 1.9, 1.05), mats);
    box.position.set(AVENUE_HALF - 0.6, SIDEWALK_Y + 0.95, 22);
    box.castShadow = true;
    this.scene.add(box);
    this.vendFace = face;
    // Its glow is left to the bloom; a light of its own would cost every pixel.
    this.vendGlow = { position: new THREE.Vector3(AVENUE_HALF - 1.4, 1.2, 22), color: new THREE.Color(0x9fd6ff) };
  }

  // ---- steam -------------------------------------------------------------------
  _buildSteam() {
    const N = 90;
    const geo = new THREE.BufferGeometry();
    const seeds = new Float32Array(N);
    for (let i = 0; i < N; i++) seeds[i] = i / N;
    geo.setAttribute('position', new THREE.BufferAttribute(new Float32Array(N * 3), 3));
    geo.setAttribute('aSeed', new THREE.BufferAttribute(seeds, 1));
    const mat = new THREE.ShaderMaterial({
      uniforms: { ...THREE.UniformsLib.fog, uTime: SHARED.uTime, uOrigin: { value: new THREE.Vector3(1.8, 0.05, 8) }, uColor: { value: new THREE.Color(0.5, 0.55, 0.65) } },
      vertexShader: /* glsl */ `
        #include <fog_pars_vertex>
        attribute float aSeed;
        uniform float uTime;
        uniform vec3 uOrigin;
        varying float vA;
        void main() {
          float life = fract( uTime * 0.12 + aSeed );
          float h = fract( sin( aSeed * 91.7 ) * 4375.5 );
          vec3 p = uOrigin;
          p.y += life * 7.0;
          p.x += sin( life * 4.0 + h * 6.0 ) * ( 0.3 + life * 1.2 ) + life * 1.4;
          p.z += cos( life * 3.0 + h * 5.0 ) * ( 0.3 + life * 1.0 );
          vA = smoothstep( 0.0, 0.15, life ) * ( 1.0 - smoothstep( 0.5, 1.0, life ) );
          vec4 mvPosition = modelViewMatrix * vec4( p, 1.0 );
          gl_Position = projectionMatrix * mvPosition;
          gl_PointSize = ( 1.0 + life * 3.5 ) * 320.0 / -mvPosition.z;
          #include <fog_vertex>
        }`,
      fragmentShader: /* glsl */ `
        #include <fog_pars_fragment>
        uniform vec3 uColor;
        varying float vA;
        void main() {
          vec2 c = gl_PointCoord - 0.5;
          float a = exp( -dot( c, c ) * 9.0 ) * vA * 0.07;
          gl_FragColor = vec4( uColor * a, 1.0 );
          ${fogFadeGLSL}
        }`,
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      fog: true,
    });
    const pts = new THREE.Points(geo, mat);
    pts.frustumCulled = false;
    pts.layers.set(LAYER_NO_REFLECT);
    this.scene.add(pts);
    this.steam = pts;
    const cover = new THREE.Mesh(new THREE.CylinderGeometry(0.42, 0.42, 0.03, 20), this.metal);
    cover.position.set(1.8, 0.015, 8);
    this.scene.add(cover);
  }

  // ---- monorail ----------------------------------------------------------------
  _buildMonorail() {
    const geos = [];
    const beam = new THREE.BoxGeometry(900, 1.3, 2.0);
    beam.translate(0, 29, -150);
    geos.push(beam);
    for (let x = -420; x <= 420; x += 60) {
      if (Math.abs(x) < 30) continue;
      const p = new THREE.BoxGeometry(1.6, 28.4, 1.6);
      p.translate(x, 14.2, -150);
      geos.push(p);
    }
    const mesh = new THREE.Mesh(mergeAll(geos), this.concrete);
    mesh.castShadow = mesh.receiveShadow = true;
    this.scene.add(mesh);
    // A train stopped mid-journey above the avenue.
    const cars = [];
    for (let i = 0; i < 3; i++) {
      const c = roundedBox(17, 3.0, 2.9, 0.6, 2);
      c.translate(-24 + i * 17.6, 31.3, -150);
      cars.push(c);
    }
    const train = new THREE.Mesh(mergeAll(cars), weathered({ color: 0xb8b4aa, roughness: 0.45, metalness: 0.5, grime: 0.9, moss: 0.25, name: 'train' }));
    train.castShadow = true;
    this.scene.add(train);
    const strip = new THREE.Mesh(new THREE.BoxGeometry(52, 0.9, 2.96), new THREE.MeshStandardMaterial({ color: 0x050607, roughness: 0.1, metalness: 0.5 }));
    strip.position.set(-6.4, 31.6, -150);
    this.scene.add(strip);
  }

  // ---- a lone amber signal still blinking --------------------------------------
  _buildTrafficSignal() {
    const geos = [];
    const pole = new THREE.CylinderGeometry(0.1, 0.12, 6.2, 8);
    pole.translate(ROAD_HALF + 0.5, 3.1, 40.5);
    const arm = new THREE.BoxGeometry(5.5, 0.12, 0.12);
    arm.translate(ROAD_HALF + 0.5 - 2.75, 6.0, 40.5);
    const box = new THREE.BoxGeometry(0.35, 1.0, 0.35);
    box.translate(ROAD_HALF + 0.5 - 5.0, 5.4, 40.5);
    geos.push(pole, arm, box);
    const m = new THREE.Mesh(mergeAll(geos), this.painted);
    m.castShadow = true;
    this.scene.add(m);
    this.signal = new THREE.Mesh(new THREE.CircleGeometry(0.11, 16), new THREE.MeshBasicMaterial({ color: 0x000000 }));
    this.signal.position.set(ROAD_HALF + 0.5 - 5.0, 5.4, 40.5 - 0.18);
    this.signal.rotation.y = Math.PI;
    this.scene.add(this.signal);
  }

  _flush() {
    const add = (geos, mat, shadow = true) => {
      if (!geos.length) return null;
      const mesh = new THREE.Mesh(mergeAll(geos, { keepColor: mat.vertexColors }), mat);
      mesh.castShadow = shadow;
      mesh.receiveShadow = true;
      this.scene.add(mesh);
      return mesh;
    };
    add(this._metalGeos, this.metal);
    add(this._concreteGeos, this.concrete);
    add(this._paintedGeos, this.painted);
    const fabric = weathered({ color: 0xffffff, roughness: 0.8, grime: 0.7, moss: 0.2, wetGloss: 0.3, side: THREE.DoubleSide, name: 'fabric' });
    fabric.vertexColors = true;
    add(this._awningGeos, fabric);
  }

  // Hero sign lights placed by the world (they need the scene's light budget).
  addHeroLight(index, color, pos, intensity = 30, distance = 20) {
    const l = new THREE.PointLight(color, intensity, distance, 2);
    l.position.copy(pos);
    this.scene.add(l);
    this.heroLights.push({ index, light: l, base: intensity });
  }

  update(t, neon) {
    // Hero signs: JS-driven flicker shared with their lights and the audio.
    HERO_SIGN_ON[0] = signFlicker(t, 0.31, 1);
    HERO_SIGN_ON[1] = signFlicker(t, 0.77, 0) * (0.9 + 0.1 * Math.sin(t * 60));
    HERO_SIGN_ON[2] = signFlicker(t, 0.13, 0);
    HERO_SIGN_ON[3] = 1;
    for (const h of this.heroLights) h.light.intensity = h.base * HERO_SIGN_ON[h.index] * neon;
    for (const l of this.lamps) {
      let on = 1;
      if (l.flicker) {
        const h = (n) => { const x = Math.sin(n * 91.3) * 43758.5; return x - Math.floor(x); };
        const k = Math.floor(t * 11);
        on = h(Math.floor(t * 0.45)) > 0.72 ? (h(k) > 0.45 ? 1 : 0.08) : 1;
        on *= 0.92 + 0.08 * Math.sin(t * 100);
      }
      l.on = on;
      l.spot.intensity = l.base * on * neon;
      l.cone.material.uniforms.uIntensity.value = on * neon;
      l.bulb.material.color.copy(l.baseColor).multiplyScalar(0.05 + on * 0.95);
    }
    const hz = Math.sin(t * Math.PI * 1.4) > 0.2 ? 1 : 0;
    this.hazard.material.color.setRGB(hz * 6, hz * 2.2, 0);
    const sig = (t % 1.6) < 0.8 ? 1 : 0;
    this.signal.material.color.setRGB(sig * 7, sig * 3.6, 0);
    const vf = 0.85 + 0.15 * Math.sin(t * 37) * Math.sin(t * 3.1);
    this.vendFace.emissiveIntensity = 2.6 * vf;
  }
}

