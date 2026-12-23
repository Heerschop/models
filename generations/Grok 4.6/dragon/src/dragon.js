import * as THREE from "three";
import { createScaleTextures, createWingTexture } from "./textures.js";

function radiusProfile(u) {
  const t = THREE.MathUtils.clamp(u, 0, 1);
  const keys = [
    [0.0, 0.07],
    [0.03, 0.16],
    [0.07, 0.38],
    [0.11, 0.42],
    [0.16, 0.22],
    [0.22, 0.16],
    [0.32, 0.32],
    [0.4, 0.72],
    [0.48, 0.62],
    [0.5, 0.52],
    [0.58, 0.36],
    [0.68, 0.3],
    [0.78, 0.18],
    [0.9, 0.09],
    [1.0, 0.02],
  ];
  for (let i = 0; i < keys.length - 1; i++) {
    if (t >= keys[i][0] && t <= keys[i + 1][0]) {
      const k = (t - keys[i][0]) / (keys[i + 1][0] - keys[i][0]);
      const s = k * k * (3 - 2 * k);
      return THREE.MathUtils.lerp(keys[i][1], keys[i + 1][1], s) * 1.35;
    }
  }
  return 0.02;
}

function restPoint(u) {
  const t = THREE.MathUtils.clamp(u, 0, 1);
  const z = THREE.MathUtils.lerp(10.4, -17.2, t);
  const y =
    Math.sin(t * Math.PI) * 0.15 +
    Math.sin((1 - t) * 2.2) * 0.45 * (t < 0.25 ? 1 : 0.15) +
    Math.sin(t * 3.1) * 0.35 * Math.max(0, t - 0.55);
  const x = Math.sin(t * Math.PI * 1.2) * 0.08;
  return new THREE.Vector3(x, y, z);
}

function remapFlap(phase) {
  const p = ((phase % (Math.PI * 2)) + Math.PI * 2) % (Math.PI * 2);
  const n = p / (Math.PI * 2);
  if (n < 0.42) {
    const k = n / 0.42;
    return 1 - k * k * (3 - 2 * k);
  }
  const k = (n - 0.42) / 0.58;
  return k * k * (3 - 2 * k);
}

export class Dragon {
  constructor(scene) {
    this.scene = scene;
    this.group = new THREE.Group();
    this.scene.add(this.group);
    this.group.scale.setScalar(1.25);

    this.position = this.group.position;
    this.forward = new THREE.Vector3(0, 0, -1);
    this.up = new THREE.Vector3(0, 1, 0);
    this.right = new THREE.Vector3(1, 0, 0);
    this.velocity = new THREE.Vector3();
    this.pathU = 0;
    this.speed = 0.018;
    this.bank = 0;
    this.jawOpen = 0;
    this.flapPhase = 0;
    this.verticalVelocity = 0;

    this._p = new THREE.Vector3();
    this._t = new THREE.Vector3();
    this._n = new THREE.Vector3();
    this._b = new THREE.Vector3();
    this._m = new THREE.Matrix4();
    this._q = new THREE.Quaternion();
    this._upTmp = new THREE.Vector3();
    this._fwdTmp = new THREE.Vector3();
    this._look = new THREE.Vector3();
    this._mouth = new THREE.Vector3();
    this._headPos = new THREE.Vector3();
    this._chestPos = new THREE.Vector3();
    this.prevPos = new THREE.Vector3();

    this.tubular = 112;
    this.radial = 18;
    this.frames = [];

    this.path = this.createPath();
    this.buildMaterials();
    this.buildBody();
    this.buildHead();
    this.buildWings();
    this.buildLegs();
    this.buildSpines();
    this.buildLights();
  }

  createPath() {
    const pts = [];
    const count = 28;
    for (let i = 0; i < count; i++) {
      const a = (i / count) * Math.PI * 2;
      const x = Math.sin(a) * 78 + Math.sin(a * 3.0) * 16 + Math.cos(a * 5) * 6;
      const z = Math.cos(a) * 118 + Math.cos(a * 2.2) * 22;
      const y = 62 + Math.sin(a * 2) * 16 + Math.cos(a * 3) * 8 + Math.sin(a) * 6;
      pts.push(new THREE.Vector3(x, y, z));
    }
    return new THREE.CatmullRomCurve3(pts, true, "catmullrom", 0.28);
  }

  buildMaterials() {
    const scales = createScaleTextures(THREE);
    this.bodyMat = new THREE.MeshPhysicalMaterial({
      map: scales.map,
      normalMap: scales.normalMap,
      roughnessMap: scales.roughnessMap,
      roughness: 0.42,
      metalness: 0.22,
      clearcoat: 0.62,
      clearcoatRoughness: 0.28,
      sheen: 0.55,
      sheenColor: new THREE.Color(0x2a8a58),
      sheenRoughness: 0.38,
      envMapIntensity: 1.2,
      emissive: new THREE.Color(0x0a1a12),
      emissiveIntensity: 0.35,
      color: 0xffffff,
    });
    this.bodyMat.normalScale.set(0.85, 0.85);

    this.hornMat = new THREE.MeshStandardMaterial({
      color: 0xcbb58a,
      roughness: 0.35,
      metalness: 0.15,
    });
    this.clawMat = new THREE.MeshStandardMaterial({
      color: 0xd8c49a,
      roughness: 0.28,
      metalness: 0.2,
    });
    this.boneMat = new THREE.MeshStandardMaterial({
      color: 0x3a2218,
      roughness: 0.48,
      metalness: 0.18,
      polygonOffset: true,
      polygonOffsetFactor: -2,
      polygonOffsetUnits: -2,
    });
    this.wingTex = createWingTexture(THREE);
    this.wingMat = new THREE.MeshPhysicalMaterial({
      map: this.wingTex,
      color: 0xffd2c4,
      roughness: 0.48,
      metalness: 0.04,
      side: THREE.DoubleSide,
      transparent: true,
      opacity: 0.9,
      depthWrite: true,
      transmission: 0.04,
      thickness: 0.28,
      emissive: new THREE.Color(0x4a140e),
      emissiveIntensity: 0.55,
      sheen: 0.7,
      sheenColor: new THREE.Color(0xaa3020),
    });
    this.eyeMat = new THREE.MeshPhysicalMaterial({
      color: 0x140800,
      emissive: new THREE.Color(0xff9a22),
      emissiveIntensity: 3.2,
      roughness: 0.15,
      metalness: 0.3,
    });
    this.pupilMat = new THREE.MeshStandardMaterial({
      color: 0x050200,
      roughness: 0.4,
    });
    this.glowMat = new THREE.MeshBasicMaterial({
      color: 0xffb24a,
      transparent: true,
      opacity: 0.55,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
  }

  buildBody() {
    const geo = new THREE.BufferGeometry();
    const verts = (this.tubular + 1) * (this.radial + 1);
    const positions = new Float32Array(verts * 3);
    const normals = new Float32Array(verts * 3);
    const uvs = new Float32Array(verts * 2);
    const indices = [];

    for (let i = 0; i < this.tubular; i++) {
      for (let j = 0; j < this.radial; j++) {
        const a = i * (this.radial + 1) + j;
        const b = a + this.radial + 1;
        indices.push(a, b, a + 1);
        indices.push(b, b + 1, a + 1);
      }
    }
    geo.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    geo.setAttribute("normal", new THREE.BufferAttribute(normals, 3));
    geo.setAttribute("uv", new THREE.BufferAttribute(uvs, 2));
    geo.setIndex(indices);
    this.bodyGeo = geo;
    this.bodyMesh = new THREE.Mesh(geo, this.bodyMat);
    this.bodyMesh.castShadow = true;
    this.bodyMesh.receiveShadow = true;
    this.group.add(this.bodyMesh);

    const finGeo = new THREE.BufferGeometry();
    finGeo.setAttribute(
      "position",
      new THREE.BufferAttribute(
        new Float32Array([
          0, 0, 0, 0, 0.55, 0.7, 0, 1.65, 0.05, 0, 0.5, -0.55,
        ]),
        3
      )
    );
    finGeo.setAttribute(
      "uv",
      new THREE.BufferAttribute(new Float32Array([0.5, 0, 1, 0.4, 0.5, 1, 0, 0.4]), 2)
    );
    finGeo.setIndex([0, 1, 2, 0, 2, 3]);
    finGeo.computeVertexNormals();
    this.tailFin = new THREE.Mesh(finGeo, this.wingMat);
    this.tailFin.castShadow = true;
    this.group.add(this.tailFin);

    this.updateBody(0);
  }

  getAnimatedPoint(u, time, target) {
    const p = restPoint(u);
    const tail = THREE.MathUtils.smoothstep(0.42, 1.0, u);
    const neck = 1 - THREE.MathUtils.smoothstep(0.18, 0.4, u);
    const wave = Math.sin(u * 10.5 - time * 3.4);
    const wave2 = Math.sin(u * 6.2 - time * 2.1 + 0.6);
    p.x += wave * 0.32 * tail + wave2 * 0.12 * neck;
    p.y += Math.sin(u * 7 - time * 2.6) * 0.18 * tail;
    p.y += Math.sin(this.flapPhase) * 0.12 * (1 - tail) * 0.6;
    target.copy(p);
    return target;
  }

  computeFrames(time) {
    this.frames.length = 0;
    const pts = [];
    for (let i = 0; i <= this.tubular; i++) {
      const u = i / this.tubular;
      pts.push(this.getAnimatedPoint(u, time, new THREE.Vector3()));
    }
    const refUp = new THREE.Vector3(0, 1, 0);
    for (let i = 0; i <= this.tubular; i++) {
      const p = pts[i];
      const prev = pts[Math.max(0, i - 1)];
      const next = pts[Math.min(pts.length - 1, i + 1)];
      const tangent = next.clone().sub(prev).normalize();
      let binormal = new THREE.Vector3().crossVectors(tangent, refUp);
      if (binormal.lengthSq() < 1e-5) {
        binormal.crossVectors(tangent, new THREE.Vector3(1, 0, 0));
      }
      binormal.normalize();
      const normal = new THREE.Vector3().crossVectors(binormal, tangent).normalize();
      const u = i / this.tubular;
      this.frames.push({
        p,
        tangent,
        normal,
        binormal,
        radius: radiusProfile(u),
        u,
      });
    }
  }

  updateBody(time) {
    this.computeFrames(time);
    const pos = this.bodyGeo.attributes.position;
    const nrm = this.bodyGeo.attributes.normal;
    const uv = this.bodyGeo.attributes.uv;
    for (let i = 0; i <= this.tubular; i++) {
      const f = this.frames[i];
      for (let j = 0; j <= this.radial; j++) {
        const a = (j / this.radial) * Math.PI * 2;
        const flatten = 0.82 + 0.18 * Math.cos(a);
        const rx = f.radius * 1.12;
        const ry = f.radius * flatten;
        const ox = Math.cos(a) * ry;
        const oy = Math.sin(a) * rx;
        const x = f.p.x + f.normal.x * ox + f.binormal.x * oy;
        const y = f.p.y + f.normal.y * ox + f.binormal.y * oy;
        const z = f.p.z + f.normal.z * ox + f.binormal.z * oy;
        const idx = i * (this.radial + 1) + j;
        pos.setXYZ(idx, x, y, z);
        const nx = f.normal.x * Math.cos(a) + f.binormal.x * Math.sin(a);
        const ny = f.normal.y * Math.cos(a) + f.binormal.y * Math.sin(a);
        const nz = f.normal.z * Math.cos(a) + f.binormal.z * Math.sin(a);
        nrm.setXYZ(idx, nx, ny, nz);
        uv.setXY(idx, f.u * 7.4, (j / this.radial) * 3.2);
      }
    }
    pos.needsUpdate = true;
    nrm.needsUpdate = true;
    uv.needsUpdate = true;

    const tail = this.frames[this.frames.length - 1];
    this.tailFin.position.copy(tail.p);
    this._m.makeBasis(tail.binormal, tail.normal, tail.tangent);
    this.tailFin.quaternion.setFromRotationMatrix(this._m);
    this.tailFin.scale.set(1, 1, 1);
  }

  frameAt(u) {
    const i = THREE.MathUtils.clamp(u, 0, 1) * this.tubular;
    return this.frames[Math.round(i)] || this.frames[0];
  }

  buildHead() {
    this.head = new THREE.Group();
    this.group.add(this.head);

    const cranium = new THREE.Mesh(new THREE.SphereGeometry(0.52, 16, 12), this.bodyMat);
    cranium.scale.set(1.12, 0.86, 1.32);
    cranium.position.set(0, 0.1, 0.08);
    cranium.castShadow = true;
    this.head.add(cranium);

    const snout = new THREE.Mesh(new THREE.ConeGeometry(0.32, 1.15, 8), this.bodyMat);
    snout.rotation.x = Math.PI / 2;
    snout.position.set(0, -0.04, 0.72);
    snout.scale.set(1, 1, 0.72);
    snout.castShadow = true;
    this.head.add(snout);

    this.jaw = new THREE.Group();
    this.jaw.position.set(0, -0.18, 0.15);
    this.head.add(this.jaw);
    const jawMesh = new THREE.Mesh(
      new THREE.ConeGeometry(0.24, 1.05, 7),
      this.bodyMat
    );
    jawMesh.rotation.x = Math.PI / 2;
    jawMesh.position.set(0, 0, 0.52);
    jawMesh.scale.set(1, 1, 0.45);
    this.jaw.add(jawMesh);

    for (let i = 0; i < 6; i++) {
      const tooth = new THREE.Mesh(new THREE.ConeGeometry(0.035, 0.16, 4), this.hornMat);
      tooth.position.set((i - 2.5) * 0.07, -0.02, 0.35 + i * 0.07);
      tooth.rotation.x = Math.PI;
      this.jaw.add(tooth);
      const utooth = tooth.clone();
      utooth.position.y = 0.16;
      utooth.rotation.x = 0;
      this.head.add(utooth);
    }

    this.horns = [];
    for (const side of [-1, 1]) {
      const curve = new THREE.CatmullRomCurve3([
        new THREE.Vector3(side * 0.22, 0.28, -0.05),
        new THREE.Vector3(side * 0.38, 0.7, -0.35),
        new THREE.Vector3(side * 0.42, 1.15, -0.85),
        new THREE.Vector3(side * 0.32, 1.35, -1.35),
      ]);
      const horn = new THREE.Mesh(
        new THREE.TubeGeometry(curve, 12, 0.07, 6, false),
        this.hornMat
      );
      horn.castShadow = true;
      this.head.add(horn);
    }

    const brow = new THREE.Mesh(new THREE.BoxGeometry(0.85, 0.12, 0.28), this.bodyMat);
    brow.position.set(0, 0.28, 0.22);
    brow.rotation.x = 0.25;
    this.head.add(brow);

    this.eyes = [];
    for (const side of [-1, 1]) {
      const eye = new THREE.Mesh(new THREE.SphereGeometry(0.09, 12, 10), this.eyeMat);
      eye.position.set(side * 0.22, 0.14, 0.32);
      this.head.add(eye);
      const pupil = new THREE.Mesh(new THREE.SphereGeometry(0.035, 8, 8), this.pupilMat);
      pupil.position.set(0, 0, 0.07);
      eye.add(pupil);
      const glow = new THREE.Mesh(new THREE.SphereGeometry(0.11, 8, 8), this.glowMat);
      eye.add(glow);
      this.eyes.push(eye);
    }

    const nostrilGeo = new THREE.SphereGeometry(0.045, 6, 6);
    for (const side of [-1, 1]) {
      const n = new THREE.Mesh(nostrilGeo, this.pupilMat);
      n.position.set(side * 0.1, 0.02, 1.18);
      this.head.add(n);
    }

    const frill = new THREE.Mesh(new THREE.ConeGeometry(0.55, 0.7, 5), this.bodyMat);
    frill.rotation.x = -0.9;
    frill.position.set(0, 0.35, -0.35);
    frill.scale.set(1.1, 0.6, 0.3);
    this.head.add(frill);
  }

  buildWings() {
    this.wings = [];
    for (const side of [-1, 1]) {
      const wing = this.createWing(side);
      this.group.add(wing.root);
      this.wings.push(wing);
    }
  }

  createWing(side) {
    const root = new THREE.Group();
    const shoulder = new THREE.Group();
    root.add(shoulder);

    const makeBone = (len, rad) => {
      const mesh = new THREE.Mesh(
        new THREE.CylinderGeometry(rad * 0.7, rad * 1.35, len, 6),
        this.boneMat
      );
      mesh.renderOrder = 2;
      mesh.rotation.z = Math.PI / 2 * (side > 0 ? -1 : 1);
      mesh.position.x = side * (len / 2);
      mesh.castShadow = true;
      const g = new THREE.Group();
      g.add(mesh);
      const claw = new THREE.Mesh(new THREE.ConeGeometry(rad * 0.55, 0.28, 4), this.clawMat);
      claw.rotation.z = side > 0 ? -Math.PI / 2 : Math.PI / 2;
      claw.position.x = side * (len + 0.1);
      g.add(claw);
      return g;
    };

    const humerusLen = 4.2;
    const ulnaLen = 4.6;
    // thicker primary bones so the wing armature reads on camera
    const humerus = makeBone(humerusLen, 0.2);
    shoulder.add(humerus);
    const elbow = new THREE.Group();
    elbow.position.x = side * humerusLen;
    humerus.add(elbow);
    const ulna = makeBone(ulnaLen, 0.15);
    elbow.add(ulna);
    const wrist = new THREE.Group();
    wrist.position.x = side * ulnaLen;
    ulna.add(wrist);

    const fingerLens = [6.2, 5.4, 4.3, 3.1];
    const fingers = [];
    for (let i = 0; i < fingerLens.length; i++) {
      const f = makeBone(fingerLens[i], 0.085);
      wrist.add(f);
      fingers.push({ group: f, len: fingerLens[i] });
    }

    const thumb = makeBone(1.7, 0.09);
    elbow.add(thumb);

    const membraneGeo = new THREE.BufferGeometry();
    const span = 14;
    const chord = 11;
    const vcount = span * chord;
    membraneGeo.setAttribute("position", new THREE.BufferAttribute(new Float32Array(vcount * 3), 3));
    membraneGeo.setAttribute("uv", new THREE.BufferAttribute(new Float32Array(vcount * 2), 2));
    membraneGeo.setAttribute("normal", new THREE.BufferAttribute(new Float32Array(vcount * 3), 3));
    const idx = [];
    for (let i = 0; i < span - 1; i++) {
      for (let j = 0; j < chord - 1; j++) {
        const a = i * chord + j;
        const b = a + chord;
        idx.push(a, b, a + 1);
        idx.push(b, b + 1, a + 1);
      }
    }
    membraneGeo.setIndex(idx);
    const membrane = new THREE.Mesh(membraneGeo, this.wingMat);
    membrane.castShadow = true;
    membrane.frustumCulled = false;
    this.group.add(membrane);

    const hipAnchor = new THREE.Object3D();
    this.group.add(hipAnchor);

    return {
      side,
      root,
      shoulder,
      humerus,
      elbow,
      ulna,
      wrist,
      fingers,
      thumb,
      membrane,
      hipAnchor,
      humerusLen,
      ulnaLen,
      fingerLens,
      span,
      chord,
    };
  }

  updateWings(time, dt, glide) {
    const flapRate = THREE.MathUtils.lerp(5.2, 2.4, glide);
    this.flapPhase += dt * flapRate;
    const down = remapFlap(this.flapPhase);
    const downLag = remapFlap(this.flapPhase - 0.45);

    for (const wing of this.wings) {
      const s = wing.side;
      const amp = THREE.MathUtils.lerp(1, 0.28, glide);
      const elev = THREE.MathUtils.lerp(0.95, -1.05, down) * amp;
      const sweep = THREE.MathUtils.lerp(0.28, -0.42, down) * amp;
      const twist = THREE.MathUtils.lerp(0.35, -0.42, downLag) * amp;
      const elbowFlex = THREE.MathUtils.lerp(0.85, 0.08, down) * (1 - glide * 0.6);
      const wristFlex = THREE.MathUtils.lerp(0.55, -0.12, downLag);

      wing.shoulder.rotation.set(sweep * 0.35, s * twist * 0.4, s * elev);
      wing.elbow.rotation.set(0, s * -0.12, s * elbowFlex);
      wing.wrist.rotation.set(0.1, s * 0.08, s * wristFlex);
      wing.thumb.rotation.set(-0.6, s * 0.4, s * -0.5);

      wing.fingers.forEach((f, i) => {
        const spread = (i - 1.2) * 0.22;
        const lag = remapFlap(this.flapPhase - 0.2 - i * 0.08);
        f.group.rotation.set(
          0.15 + i * 0.08,
          s * (spread + 0.12),
          s * THREE.MathUtils.lerp(0.35, -0.05, lag)
        );
      });

    }
    this.group.updateMatrixWorld(true);
    for (const wing of this.wings) this.updateMembrane(wing);
  }

  updateMembrane(wing) {
    const s = wing.side;
    const span = wing.span;
    const chord = wing.chord;
    const chest = this.frameAt(0.38);
    const hip = this.frameAt(0.64);

    const grab = (obj) => {
      const p = new THREE.Vector3();
      obj.getWorldPosition(p);
      return this.group.worldToLocal(p);
    };
    const tipOf = (finger) => {
      const p = new THREE.Vector3(s * finger.len, 0, 0);
      finger.group.localToWorld(p);
      return this.group.worldToLocal(p);
    };

    const bodyLead = chest.p
      .clone()
      .add(chest.binormal.clone().multiplyScalar(s * chest.radius * 0.95))
      .add(chest.normal.clone().multiplyScalar(0.05));
    const bodyTrail = hip.p
      .clone()
      .add(hip.binormal.clone().multiplyScalar(s * hip.radius * 0.35))
      .add(hip.normal.clone().multiplyScalar(-0.25));

    const tips = wing.fingers.map(tipOf);
    const inward = bodyTrail.clone().sub(tips[0]).normalize();
    const scallop = (a, b, amt) => a.clone().lerp(b, 0.5).addScaledVector(inward, amt);
    const leading = [bodyLead, grab(wing.shoulder), grab(wing.elbow), grab(wing.wrist), tips[0]];
    const trailing = [
      bodyTrail,
      bodyTrail.clone().lerp(tips[3], 0.4).add(new THREE.Vector3(0, -0.45, 0.35)),
      tips[3],
      scallop(tips[3], tips[2], 0.7),
      tips[2],
      scallop(tips[2], tips[1], 0.55),
      tips[1],
    ];

    const sample = (chain, t) => {
      const scaled = THREE.MathUtils.clamp(t, 0, 1) * (chain.length - 1);
      const i = Math.min(Math.floor(scaled), chain.length - 2);
      const f = scaled - i;
      return chain[i].clone().lerp(chain[i + 1], f);
    };

    const pos = wing.membrane.geometry.attributes.position;
    const uv = wing.membrane.geometry.attributes.uv;
    const nrm = wing.membrane.geometry.attributes.normal;
    const tmp = new THREE.Vector3();

    for (let i = 0; i < span; i++) {
      const si = i / (span - 1);
      const ease = si * si * (3 - 2 * si);
      const L = sample(leading, ease);
      const T = sample(trailing, Math.pow(si, 0.85));
      for (let j = 0; j < chord; j++) {
        const cj = j / (chord - 1);
        const camber = Math.sin(cj * Math.PI) * 0.35 * (0.3 + si);
        const p = L.clone().lerp(T, Math.pow(cj, 1.05));
        p.add(tmp.set(0, camber, 0));
        const idx = i * chord + j;
        pos.setXYZ(idx, p.x, p.y, p.z);
        uv.setXY(idx, si, cj);
      }
    }

    const a = new THREE.Vector3();
    const b = new THREE.Vector3();
    const c = new THREE.Vector3();
    const n = new THREE.Vector3();
    for (let i = 0; i < span; i++) {
      for (let j = 0; j < chord; j++) {
        const idx = i * chord + j;
        const i0 = Math.max(0, i - 1);
        const i1 = Math.min(span - 1, i + 1);
        const j0 = Math.max(0, j - 1);
        const j1 = Math.min(chord - 1, j + 1);
        a.fromBufferAttribute(pos, i1 * chord + j).sub(c.fromBufferAttribute(pos, i0 * chord + j));
        b.fromBufferAttribute(pos, i * chord + j1).sub(c.fromBufferAttribute(pos, i * chord + j0));
        n.copy(a).cross(b);
        if (n.lengthSq() < 1e-8) n.set(0, 1, 0);
        else n.normalize();
        if (s > 0) n.negate();
        nrm.setXYZ(idx, n.x, n.y, n.z);
      }
    }
    pos.needsUpdate = true;
    uv.needsUpdate = true;
    nrm.needsUpdate = true;
    wing.membrane.geometry.computeBoundingSphere();
  }

  buildLegs() {
    this.legs = [];
    for (const side of [-1, 1]) {
      const hip = new THREE.Group();
      this.group.add(hip);
      const thigh = new THREE.Mesh(
        new THREE.CylinderGeometry(0.12, 0.18, 1.5, 6),
        this.bodyMat
      );
      thigh.position.y = -0.75;
      hip.add(thigh);
      const knee = new THREE.Group();
      knee.position.y = -1.5;
      hip.add(knee);
      const shin = new THREE.Mesh(
        new THREE.CylinderGeometry(0.07, 0.11, 1.3, 6),
        this.bodyMat
      );
      shin.position.y = -0.65;
      knee.add(shin);
      const foot = new THREE.Group();
      foot.position.y = -1.3;
      knee.add(foot);
      for (let i = 0; i < 3; i++) {
        const claw = new THREE.Mesh(new THREE.ConeGeometry(0.045, 0.28, 4), this.clawMat);
        claw.rotation.x = Math.PI / 2;
        claw.position.set((i - 1) * 0.1, -0.05, -0.2);
        foot.add(claw);
      }
      this.legs.push({ hip, knee, foot, side });
    }
  }

  buildSpines() {
    this.spines = [];
    for (let i = 0; i < 18; i++) {
      const u = 0.12 + (i / 17) * 0.78;
      const h = 0.85 * (1 - Math.abs(u - 0.42) * 1.35) + 0.22;
      const spine = new THREE.Mesh(new THREE.ConeGeometry(0.07, Math.max(0.22, h), 5), this.hornMat);
      spine.castShadow = true;
      this.group.add(spine);
      this.spines.push({ mesh: spine, u });
    }
  }

  buildLights() {
    this.eyeLight = new THREE.PointLight(0xff9a30, 4.2, 22, 2);
    this.head.add(this.eyeLight);
    this.eyeLight.position.set(0, 0.1, 0.4);
    this.breathLight = new THREE.PointLight(0xff5510, 0, 28, 2);
    this.head.add(this.breathLight);
    this.breathLight.position.set(0, 0, 1.4);
    this.rimLight = new THREE.PointLight(0x88ffcc, 3.2, 26, 2);
    this.group.add(this.rimLight);
    this.rimLight.position.set(0, 2.5, 0);
  }

  setJawOpen(t) {
    this.jawOpen = THREE.MathUtils.clamp(t, 0, 1);
  }

  getMouthWorld() {
    this._mouth.set(0, -0.05, 1.35);
    this.head.localToWorld(this._mouth);
    return this._mouth;
  }

  getHeadWorld(target = this._headPos) {
    this.head.getWorldPosition(target);
    return target;
  }

  updateOrientation(dt) {
    const u = this.pathU;
    const pos = this.path.getPointAt(u);
    const tangent = this.path.getTangentAt(u).normalize();
    const next = this.path.getTangentAt((u + 0.012) % 1).normalize();
    const turn = new THREE.Vector3().crossVectors(tangent, next);
    const targetBank = THREE.MathUtils.clamp(-turn.y * 28, -0.85, 0.85);
    this.bank = THREE.MathUtils.damp(this.bank, targetBank, 3.2, dt);

    const worldUp = this._upTmp.set(0, 1, 0);
    const z = tangent.clone();
    const x = new THREE.Vector3().crossVectors(worldUp, z);
    if (x.lengthSq() < 1e-6) x.set(1, 0, 0);
    x.normalize();
    const y = new THREE.Vector3().crossVectors(z, x).normalize();
    y.applyAxisAngle(tangent, this.bank);
    x.crossVectors(y, z).normalize();
    y.crossVectors(z, x).normalize();
    this._m.makeBasis(x, y, z);
    this._q.setFromRotationMatrix(this._m);
    this.group.quaternion.slerp(this._q, 1 - Math.exp(-dt * 5));

    this.forward.copy(tangent);
    this.up.copy(y);
    this.right.copy(x);

    this.verticalVelocity = (pos.y - this.prevPos.y) / Math.max(dt, 1 / 60);
    this.velocity.copy(pos).sub(this.prevPos).multiplyScalar(1 / Math.max(dt, 1 / 60));
    this.prevPos.copy(this.group.position);
    this.group.position.copy(pos);
  }

  updateAttachments(time) {
    const headF = this.frameAt(0.075);
    this.head.position.copy(headF.p);
    this._m.makeBasis(headF.binormal, headF.normal, headF.tangent.clone().negate());
    this.head.quaternion.setFromRotationMatrix(this._m);
    this.head.rotateX(0.12 + Math.sin(time * 1.3) * 0.04);
    this.jaw.rotation.x = this.jawOpen * 0.55;

    const chest = this.frameAt(0.4);
    for (const wing of this.wings) {
      const attach = chest.p
        .clone()
        .add(chest.binormal.clone().multiplyScalar(wing.side * chest.radius * 0.85));
      attach.add(chest.normal.clone().multiplyScalar(0.15));
      wing.root.position.copy(attach);
      this._m.makeBasis(chest.binormal, chest.normal, chest.tangent.clone().negate());
      wing.root.quaternion.setFromRotationMatrix(this._m);
    }

    const hip = this.frameAt(0.6);
    for (const leg of this.legs) {
      const p = hip.p
        .clone()
        .add(hip.binormal.clone().multiplyScalar(leg.side * hip.radius * 0.7));
      p.add(hip.normal.clone().multiplyScalar(-0.15));
      leg.hip.position.copy(p);
      this._m.makeBasis(hip.binormal, hip.normal, hip.tangent.clone().negate());
      leg.hip.quaternion.setFromRotationMatrix(this._m);
      leg.hip.rotation.x += 0.85;
      leg.knee.rotation.x = 0.7 + Math.sin(this.flapPhase) * 0.08;
      leg.hip.rotation.z = leg.side * 0.15;
    }

    for (const sp of this.spines) {
      const f = this.frameAt(sp.u);
      const p = f.p.clone().add(f.normal.clone().multiplyScalar(f.radius * 0.95));
      sp.mesh.position.copy(p);
      this._m.makeBasis(f.binormal, f.tangent, f.normal);
      sp.mesh.quaternion.setFromRotationMatrix(this._m);
    }
  }

  update(dt, time) {
    const climb = THREE.MathUtils.clamp(this.verticalVelocity / 12, -1, 1);
    const glide = THREE.MathUtils.smoothstep(0.15, -0.7, climb);
    const speedMul = 1 + THREE.MathUtils.clamp(-this.verticalVelocity * 0.015, -0.25, 0.45);
    this.pathU = (this.pathU + dt * this.speed * speedMul) % 1;

    this.updateOrientation(dt);
    this.updateBody(time);
    this.updateAttachments(time);
    this.updateWings(time, dt, glide);

    this.breathLight.intensity = this.jawOpen * 8;
    this.eyeLight.intensity = 2.2 + Math.sin(time * 3.2) * 0.4;
  }
}
