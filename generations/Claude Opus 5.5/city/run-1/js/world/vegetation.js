// Nature taking the city back: grass in every crack, ivy climbing the
// facades and hanging from awnings, young trees breaking through the road,
// and a single flower the robot stops for.
import * as THREE from 'three';
import { rng, smoothstep, clamp } from '../core/util.js';
import { SHARED, patchWorld, mergeAll } from './materials.js';
import { createLeafTexture, createGrassTexture } from '../core/textures.js';
import { AVENUE_HALF, ROAD_HALF, SIDEWALK_Y } from './city.js';

// Wind sway: displacement grows with height above each instance's base.
function foliageMaterial(map, { sway = 0.12, color = 0xffffff, rough = 0.75 } = {}) {
  const m = new THREE.MeshStandardMaterial({ map, color, alphaTest: 0.45, side: THREE.DoubleSide, roughness: rough, metalness: 0 });
  m.onBeforeCompile = (shader) => {
    patchWorld(shader);
    shader.uniforms.uWind = SHARED.uWind;
    shader.uniforms.uSway = { value: sway };
    shader.vertexShader = shader.vertexShader
      .replace('#include <common>', '#include <common>\nuniform float uTime; uniform float uWind; uniform float uSway;')
      .replace('#include <begin_vertex>', `#include <begin_vertex>
        {
          vec4 ip = vec4( 0.0, 0.0, 0.0, 1.0 );
          #ifdef USE_INSTANCING
            ip = instanceMatrix * ip;
          #endif
          ip = modelMatrix * ip;
          float k = max( position.y, 0.0 );
          float w = sin( uTime * 1.7 + ip.x * 0.37 + ip.z * 0.29 ) + 0.5 * sin( uTime * 3.9 + ip.z * 1.3 );
          transformed.x += w * k * k * uSway * ( 0.4 + uWind );
          transformed.z += w * k * k * uSway * 0.5 * ( 0.4 + uWind );
        }`);
    // Wet leaves are darker and glossier.
    shader.fragmentShader = shader.fragmentShader.replace('#include <lights_physical_fragment>', `
      diffuseColor.rgb *= mix( 1.0, 0.75, uWet );
      roughnessFactor = mix( roughnessFactor, 0.35, uWet );
      #include <lights_physical_fragment>`);
  };
  m.customProgramCacheKey = () => 'foliage';
  return m;
}

function crossedQuads(w, h, n = 3) {
  const geos = [];
  for (let i = 0; i < n; i++) {
    const g = new THREE.PlaneGeometry(w, h);
    g.translate(0, h / 2, 0);
    g.rotateY((i / n) * Math.PI);
    geos.push(g);
  }
  return mergeAll(geos);
}

export class Vegetation {
  constructor(scene, { frontLots, cars }) {
    this.scene = scene;
    const r = rng(2077);
    const leafTex = createLeafTexture();
    const grassTex = createGrassTexture();
    this.grassMat = foliageMaterial(grassTex, { sway: 0.35, color: 0xc8d0b0 });
    this.leafMat = foliageMaterial(leafTex, { sway: 0.05, color: 0xd8e0c8, rough: 0.6 });
    this.treeLeafMat = foliageMaterial(leafTex, { sway: 0.08, color: 0xe0e8d0, rough: 0.6 });

    const m4 = new THREE.Matrix4();
    const q = new THREE.Quaternion();
    const e = new THREE.Euler();
    const v = new THREE.Vector3();
    const s = new THREE.Vector3();

    // ---- grass tufts ---------------------------------------------------------
    const tufts = [];
    const addTuft = (x, y, z, size) => tufts.push([x, y, z, size, r() * Math.PI]);
    for (let z = -180; z < 190; z += 0.45) {
      for (const side of [-1, 1]) {
        // Along the building line.
        if (r() < 0.55) addTuft(side * (AVENUE_HALF - 0.15 - r() * 0.5), SIDEWALK_Y, z + r() * 0.4, 0.6 + r() * 0.9);
        // Along the kerb, on both sides of it.
        if (r() < 0.35) addTuft(side * (ROAD_HALF + 0.15 + r() * 0.3), SIDEWALK_Y, z + r() * 0.4, 0.4 + r() * 0.7);
        if (r() < 0.3) addTuft(side * (ROAD_HALF - 0.1 - r() * 0.4), 0, z + r() * 0.4, 0.4 + r() * 0.8);
      }
    }
    // Scattered through cracks in the road.
    for (let i = 0; i < 900; i++) {
      const x = (r() - 0.5) * 2 * ROAD_HALF * 0.9, z = -180 + r() * 370;
      // Clusters along crack lines.
      for (let k = 0; k < 3; k++) addTuft(x + (r() - 0.5) * 0.8, 0, z + (r() - 0.5) * 0.8, 0.3 + r() * 0.6);
    }
    // On the abandoned cars.
    for (const c of cars) {
      for (let k = 0; k < 10; k++) {
        const along = (r() - 0.5) * 3.2, across = (r() - 0.5) * 1.3;
        const x = c.x + Math.sin(c.yaw) * along + Math.cos(c.yaw) * across;
        const z = c.z + Math.cos(c.yaw) * along - Math.sin(c.yaw) * across;
        const y = Math.abs(along) < 0.8 ? 1.32 : 0.86;
        addTuft(x, y, z, 0.25 + r() * 0.35);
      }
    }
    // Keep the robot's path readable.
    const clearPath = (x, z) => !(x < -9.0 && x > -10.5 && z > -12 && z < 24);
    const tuftList = tufts.filter(([x, , z]) => clearPath(x, z));
    const grass = new THREE.InstancedMesh(crossedQuads(0.55, 0.5), this.grassMat, tuftList.length);
    tuftList.forEach(([x, y, z, sz, a], i) => {
      q.setFromAxisAngle(v.set(0, 1, 0), a);
      grass.setMatrixAt(i, m4.compose(v.set(x, y, z), q, s.set(sz, sz * (0.8 + r() * 0.6), sz)));
    });
    grass.receiveShadow = true;
    grass.castShadow = false;
    scene.add(grass);
    this.grass = grass;

    // ---- ivy on facades --------------------------------------------------------
    const ivy = [];
    const addLeaf = (x, y, z, nx, size) => {
      // Card faces away from the wall with a random spin.
      e.set((r() - 0.5) * 0.8, nx > 0 ? Math.PI / 2 : -Math.PI / 2, r() * Math.PI * 2, 'YXZ');
      ivy.push([x + nx * (0.04 + r() * 0.14), y, z, size, e.x, e.y, e.z]);
    };
    for (const lot of frontLots) {
      if (Math.abs((lot.z0 + lot.z1) / 2) > 170) continue;
      const nx = -lot.side; // wall normal points into the street
      const fx = lot.side * AVENUE_HALF;
      const len = lot.z1 - lot.z0;
      const patches = lot.id === 'memory' ? 3 : Math.floor(r() * 3);
      for (let p = 0; p < patches; p++) {
        const zc = lot.z0 + r() * len;
        const width = 1.5 + r() * 4;
        const height = 3 + r() * (lot.id === 'memory' ? 12 : 18);
        const n = Math.floor(width * height * 5);
        for (let i = 0; i < n; i++) {
          const yy = Math.pow(r(), 1.6) * height;
          // Ivy climbs in a tapering column.
          const spread = width * (1 - (yy / height) * 0.6);
          const z = zc + (r() - 0.5) * spread;
          if (z < lot.z0 || z > lot.z1) continue;
          if (lot.id === 'memory' && z > -8.8 && z < -5.2 && yy < 3.0) continue; // leave the window clear
          addLeaf(fx, yy, z, nx, 0.32 + r() * 0.3);
        }
      }
      // Curtains of hanging vines from awnings and ledges.
      if (r() < 0.5 || lot.id === 'shelter' || lot.id === 'noodles') {
        const z0 = lot.z0 + r() * len * 0.5;
        const n = Math.floor(30 + r() * 80);
        for (let i = 0; i < n; i++) {
          const z = z0 + r() * Math.min(6, len * 0.5);
          const hang = r() * r() * 2.0;
          const out = lot.hero && (lot.id === 'shelter' || lot.id === 'noodles') ? 2.0 * 0.96 : 0.2;
          addLeaf(fx + nx * (out - 0.2), 3.1 - hang - (out > 1 ? 0.5 : 0), z, nx, 0.22 + r() * 0.2);
        }
      }
    }
    const leaves = new THREE.InstancedMesh(new THREE.PlaneGeometry(1, 1).translate(0, 0.5, 0), this.leafMat, ivy.length);
    ivy.forEach(([x, y, z, sz, ex, ey, ez], i) => {
      q.setFromEuler(e.set(ex, ey, ez, 'YXZ'));
      leaves.setMatrixAt(i, m4.compose(v.set(x, y, z), q, s.set(sz, sz, sz)));
    });
    leaves.castShadow = true;
    leaves.receiveShadow = true;
    scene.add(leaves);
    this.ivy = leaves;

    // ---- trees -------------------------------------------------------------------
    const trees = [
      { x: -5.3, z: -18.5, h: 5.5 }, { x: 6.1, z: 36.5, h: 6.5 }, { x: 8.9, z: -26, h: 8.5 },
      { x: -9.4, z: 71, h: 7.5 }, { x: 1.5, z: 52, h: 9 }, { x: -6.3, z: -64, h: 6 },
    ];
    const trunks = [];
    const leafCards = [];
    for (const t of trees) {
      const y0 = Math.abs(t.x) > ROAD_HALF ? SIDEWALK_Y : 0;
      const trunk = new THREE.CylinderGeometry(0.08 * t.h * 0.2, 0.2 * t.h * 0.12, t.h * 0.55, 7);
      trunk.translate(t.x, y0 + t.h * 0.275, t.z);
      trunks.push(trunk);
      const branches = 5 + Math.floor(r() * 3);
      for (let b = 0; b < branches; b++) {
        const a = (b / branches) * Math.PI * 2 + r();
        const len = t.h * (0.25 + r() * 0.2);
        const br = new THREE.CylinderGeometry(0.03, 0.07, len, 5);
        br.translate(0, len / 2, 0);
        br.rotateZ(0.6 + r() * 0.4);
        br.rotateY(a);
        br.translate(t.x, y0 + t.h * (0.45 + r() * 0.1), t.z);
        trunks.push(br);
      }
      // Canopy: clusters of leaf cards.
      const clusters = 7 + Math.floor(r() * 5);
      for (let c = 0; c < clusters; c++) {
        const a = r() * Math.PI * 2, rr = t.h * (0.12 + r() * 0.25);
        const cx = t.x + Math.cos(a) * rr, cz = t.z + Math.sin(a) * rr;
        const cy = y0 + t.h * (0.6 + r() * 0.35);
        for (let k = 0; k < 28; k++) {
          const p = v.set(r() - 0.5, r() - 0.5, r() - 0.5).normalize().multiplyScalar(Math.cbrt(r()) * t.h * 0.18);
          leafCards.push([cx + p.x, cy + p.y * 0.7, cz + p.z, 0.5 + r() * 0.45, r() * 6.28, r() * 6.28, r() * 6.28]);
        }
      }
    }
    const bark = new THREE.MeshStandardMaterial({ color: 0x3b3128, roughness: 0.9 });
    const trunkMesh = new THREE.Mesh(mergeAll(trunks), bark);
    trunkMesh.castShadow = trunkMesh.receiveShadow = true;
    scene.add(trunkMesh);
    const canopy = new THREE.InstancedMesh(new THREE.PlaneGeometry(1, 1), this.treeLeafMat, leafCards.length);
    leafCards.forEach(([x, y, z, sz, ex, ey, ez], i) => {
      q.setFromEuler(e.set(ex, ey, ez));
      canopy.setMatrixAt(i, m4.compose(v.set(x, y, z), q, s.set(sz, sz, sz)));
    });
    canopy.castShadow = true;
    canopy.receiveShadow = true;
    scene.add(canopy);
    this.trees = trees;

    // ---- flowers ---------------------------------------------------------------
    // Stems and petals are two instanced meshes for all flowers: a few draw
    // calls however many flowers there are.
    const specs = [{ pos: [-11.35, SIDEWALK_Y, 7.5], scale: 1.0, color: 0xf4f1e6, hero: true }];
    // A small patch in a crack by the kerb that opens when the sun reaches it.
    const patch = [[-6.45, -13.4], [-6.75, -13.95], [-6.3, -14.35], [-6.92, -13.2], [-6.55, -14.8], [-6.12, -13.75], [-6.8, -14.5]];
    patch.forEach(([x, z], i) => specs.push({ pos: [x, 0, z], scale: 1.25 + (i % 3) * 0.18, color: i % 2 ? 0xffe9a8 : 0xf6f2ea, hero: false }));
    this._buildFlowers(specs);
  }

  _buildFlowers(specs) {
    // Stem, two leaves and the flower's heart in one vertex-coloured geometry.
    const paint = (g, hex) => {
      const c = new THREE.Color(hex);
      const n = g.attributes.position.count;
      const arr = new Float32Array(n * 3);
      for (let i = 0; i < n; i++) arr.set([c.r, c.g, c.b], i * 3);
      g.setAttribute('color', new THREE.BufferAttribute(arr, 3));
      return g;
    };
    const parts = [];
    const curve = new THREE.QuadraticBezierCurve3(new THREE.Vector3(0, 0, 0), new THREE.Vector3(0.04, 0.12, 0.02), new THREE.Vector3(0.02, 0.24, 0));
    parts.push(paint(new THREE.TubeGeometry(curve, 8, 0.005, 5), 0x3f6a2a));
    for (const sgn of [-1, 1]) {
      const leaf = new THREE.SphereGeometry(0.03, 8, 6);
      leaf.scale(1.4, 0.15, 0.5);
      leaf.rotateZ(sgn * 0.5);
      leaf.translate(sgn * 0.03, 0.05 + (sgn > 0 ? 0.03 : 0), 0);
      parts.push(paint(leaf, 0x3f6a2a));
    }
    const heart = new THREE.SphereGeometry(0.013, 8, 6);
    heart.translate(0.02, 0.24, 0);
    parts.push(paint(heart, 0xe0a020));
    const stemGeo = mergeAll(parts, { keepColor: true });
    const stemMat = new THREE.MeshStandardMaterial({ color: 0xffffff, vertexColors: true, roughness: 0.6 });
    this.stems = new THREE.InstancedMesh(stemGeo, stemMat, specs.length);

    const petalGeo = new THREE.SphereGeometry(1, 8, 6);
    petalGeo.scale(0.5, 0.12, 1.4);
    petalGeo.translate(0, 0, 1.2);
    const petalMat = new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.5, emissive: 0xfff2dc, emissiveIntensity: 0.04, side: THREE.DoubleSide });
    let petalCount = 0;
    this.flowers = specs.map((sp) => {
      const n = sp.hero ? 6 : 8;
      const f = { ...sp, n, pr: sp.hero ? 0.022 : 0.03, first: petalCount, phase: Math.random() * 6 };
      petalCount += n;
      return f;
    });
    this.petals = new THREE.InstancedMesh(petalGeo, petalMat, petalCount);
    const col = new THREE.Color();
    for (const f of this.flowers) for (let i = 0; i < f.n; i++) this.petals.setColorAt(f.first + i, col.set(f.color));
    for (const m of [this.stems, this.petals]) {
      m.castShadow = true;
      m.receiveShadow = true;
      m.frustumCulled = false;
      this.scene.add(m);
    }
    this.petalMat = petalMat;
    this._fm = { g: new THREE.Matrix4(), p: new THREE.Matrix4(), tmp: new THREE.Matrix4(), q: new THREE.Quaternion(), e: new THREE.Euler(), v: new THREE.Vector3(), s: new THREE.Vector3() };
    this._updateFlowers(0, 0, 0);
  }

  _updateFlowers(t, time, dawn) {
    const { g, p, tmp, q, e, v, s } = this._fm;
    this.flowers.forEach((f, k) => {
      const sway = Math.sin(time * 1.8 + f.phase) * 0.06 + Math.sin(time * 4.3 + f.phase) * 0.02;
      e.set(sway * 0.5, 0, sway);
      g.compose(v.set(...f.pos), q.setFromEuler(e), s.setScalar(f.scale));
      this.stems.setMatrixAt(k, g);
      // The hero flower is half open at night; the kerb patch opens in the sun.
      const open = f.hero ? 0.55 + 0.4 * smoothstep(100, 108, t) : clamp(0.08 + 0.92 * smoothstep(101.5, 109, t));
      const tilt = -1.35 + open * 1.2;
      for (let i = 0; i < f.n; i++) {
        p.copy(g).multiply(tmp.makeTranslation(0.02, 0.24, 0));
        p.multiply(tmp.makeRotationY((i / f.n) * Math.PI * 2));
        p.multiply(tmp.makeRotationX(tilt));
        p.multiply(tmp.makeScale(f.pr, f.pr, f.pr));
        this.petals.setMatrixAt(f.first + i, p);
      }
    });
    this.stems.instanceMatrix.needsUpdate = true;
    this.petals.instanceMatrix.needsUpdate = true;
    this.petalMat.emissiveIntensity = 0.04 + dawn * 0.12;
  }

  update(t, time, dawn) {
    this._updateFlowers(t, time, dawn);
  }
}
