import * as THREE from "three";

const _v = new THREE.Vector3();
const _n = new THREE.Vector3();

function tubeAlongCurve(curve, radiusFn, tubular = 64, radial = 18, uvScale = [1, 1]) {
  const frames = curve.computeFrenetFrames(tubular, false);
  const positions = [];
  const normals = [];
  const uvs = [];
  const indices = [];

  for (let i = 0; i <= tubular; i++) {
    const t = i / tubular;
    const p = curve.getPointAt(t);
    const N = frames.normals[i];
    const B = frames.binormals[i];
    const radius = radiusFn(t);

    for (let j = 0; j <= radial; j++) {
      const a = (j / radial) * Math.PI * 2;
      const cx = Math.cos(a);
      const cy = Math.sin(a);
      _n.copy(N).multiplyScalar(cx).addScaledVector(B, cy).normalize();
      _v.copy(p).addScaledVector(_n, radius);
      positions.push(_v.x, _v.y, _v.z);
      normals.push(_n.x, _n.y, _n.z);
      uvs.push((j / radial) * uvScale[0], t * uvScale[1]);
    }
  }

  for (let i = 0; i < tubular; i++) {
    for (let j = 0; j < radial; j++) {
      const a = i * (radial + 1) + j;
      const b = (i + 1) * (radial + 1) + j;
      const c = (i + 1) * (radial + 1) + (j + 1);
      const d = i * (radial + 1) + (j + 1);
      indices.push(a, b, d, b, c, d);
    }
  }

  const geo = new THREE.BufferGeometry();
  geo.setAttribute("position", new THREE.Float32BufferAttribute(positions, 3));
  geo.setAttribute("normal", new THREE.Float32BufferAttribute(normals, 3));
  geo.setAttribute("uv", new THREE.Float32BufferAttribute(uvs, 2));
  geo.setIndex(indices);
  geo.computeVertexNormals();
  return geo;
}

function createHeadGeometry() {
  const geo = new THREE.SphereGeometry(0.72, 40, 28);
  const pos = geo.attributes.position;
  for (let i = 0; i < pos.count; i++) {
    _v.fromBufferAttribute(pos, i);
    let x = _v.x * 0.78;
    let y = _v.y * 0.7;
    let z = _v.z * 0.95;

    if (_v.z > 0.0) {
      const t = Math.min(1, _v.z / 0.72);
      x *= 1 - t * 0.38;
      y *= 1 - t * 0.22;
      z += t * 1.15;
      y -= t * 0.16;
    }

    if (_v.y > 0.15 && _v.z < 0.2) y += 0.1;
    const brow = Math.exp(-((Math.abs(_v.x) - 0.22) ** 2) * 22 - ((_v.z - 0.05) ** 2) * 14) * Math.max(_v.y, 0);
    y += brow * 0.16;
    pos.setXYZ(i, x, y, z);
  }
  geo.computeVertexNormals();
  return geo;
}

function createJawGeometry() {
  const geo = new THREE.SphereGeometry(0.46, 28, 18, 0, Math.PI * 2, 0.55, 1.7);
  const pos = geo.attributes.position;
  for (let i = 0; i < pos.count; i++) {
    _v.fromBufferAttribute(pos, i);
    let x = _v.x * 0.72;
    let y = _v.y * 0.55 - 0.06;
    let z = _v.z * 1.05;
    if (_v.z > 0) {
      x *= 0.7;
      z += 0.72;
      y -= 0.05;
    }
    pos.setXYZ(i, x, y, z);
  }
  geo.computeVertexNormals();
  return geo;
}

function hornCurve(side, lift = 1) {
  return new THREE.CatmullRomCurve3([
    new THREE.Vector3(0.16 * side, 0.28 * lift, -0.05),
    new THREE.Vector3(0.34 * side, 0.62 * lift, -0.32),
    new THREE.Vector3(0.28 * side, 0.78 * lift, -0.78),
    new THREE.Vector3(0.12 * side, 0.58 * lift, -1.22),
  ]);
}

function createMaterials(tex) {
  const hide = new THREE.MeshPhysicalMaterial({
    map: tex.hide,
    normalMap: tex.hideNormal,
    normalScale: new THREE.Vector2(1.15, 1.15),
    roughnessMap: tex.roughness,
    color: 0x8a3228,
    roughness: 0.42,
    metalness: 0.22,
    clearcoat: 0.55,
    clearcoatRoughness: 0.32,
    sheen: 0.55,
    sheenColor: new THREE.Color(0x8a2a18),
    envMapIntensity: 0.85,
  });

  const belly = new THREE.MeshPhysicalMaterial({
    map: tex.belly,
    normalMap: tex.bellyNormal,
    color: 0xc4a06a,
    roughness: 0.5,
    metalness: 0.08,
    clearcoat: 0.22,
    sheen: 0.3,
    sheenColor: new THREE.Color(0xe0c089),
  });

  const horn = new THREE.MeshPhysicalMaterial({
    map: tex.horn,
    color: 0x2a211c,
    roughness: 0.34,
    metalness: 0.28,
    clearcoat: 0.55,
  });

  const membrane = new THREE.MeshPhysicalMaterial({
    map: tex.wing,
    color: 0x6e221c,
    roughness: 0.55,
    metalness: 0.06,
    side: THREE.DoubleSide,
    transparent: true,
    opacity: 0.96,
    sheen: 0.55,
    sheenColor: new THREE.Color(0xc44a28),
    emissive: new THREE.Color(0x2a0a08),
    emissiveIntensity: 0.18,
  });

  const claw = new THREE.MeshStandardMaterial({ color: 0x14100e, roughness: 0.28, metalness: 0.5 });
  const eye = new THREE.MeshPhysicalMaterial({
    color: 0xffc15a,
    emissive: 0xff8a1a,
    emissiveIntensity: 3.2,
    roughness: 0.1,
    clearcoat: 1,
  });
  const pupil = new THREE.MeshStandardMaterial({ color: 0x070504, roughness: 0.18 });
  const tooth = new THREE.MeshStandardMaterial({ color: 0xf3e6cc, roughness: 0.32 });

  return { hide, belly, horn, membrane, claw, eye, pupil, tooth };
}

function addSpikes(parent, curve, count, mat) {
  for (let i = 0; i < count; i++) {
    const t = 0.1 + (i / (count - 1)) * 0.78;
    const p = curve.getPointAt(t);
    const spike = new THREE.Mesh(new THREE.ConeGeometry(0.08, 0.42 * (1 - t * 0.25), 6), mat);
    spike.position.copy(p);
    spike.position.y += 0.34;
    spike.rotation.x = -0.25;
    spike.castShadow = true;
    parent.add(spike);
  }
}

function createLeg(side, mats, hind = false) {
  const leg = new THREE.Group();
  const thigh = new THREE.Mesh(new THREE.CapsuleGeometry(hind ? 0.15 : 0.12, hind ? 0.42 : 0.34, 5, 8), mats.hide);
  thigh.rotation.x = 1.45;
  thigh.rotation.z = side * 0.22;
  thigh.position.set(side * 0.06, -0.08, hind ? -0.18 : -0.06);
  thigh.castShadow = true;

  const shin = new THREE.Mesh(new THREE.CapsuleGeometry(0.09, 0.36, 5, 8), mats.hide);
  shin.position.set(side * 0.1, -0.28, 0.08);
  shin.rotation.x = 1.05;
  shin.castShadow = true;

  for (let i = 0; i < 3; i++) {
    const claw = new THREE.Mesh(new THREE.ConeGeometry(0.035, 0.22, 5), mats.claw);
    claw.position.set(side * 0.1 + (i - 1) * 0.06, -0.42, 0.18);
    claw.rotation.x = 1.7;
    leg.add(claw);
  }

  leg.add(thigh, shin);
  return leg;
}

function createWing(side, mats) {
  const root = new THREE.Group();
  root.position.set(side * 0.42, 0.32, 0.15);

  const shoulder = new THREE.Group();
  root.add(shoulder);

  const arm = new THREE.Mesh(new THREE.CapsuleGeometry(0.1, 1.7, 5, 8), mats.hide);
  arm.rotation.z = Math.PI / 2;
  arm.position.set(side * 0.95, 0, 0.05);
  arm.castShadow = true;
  shoulder.add(arm);

  const elbow = new THREE.Group();
  elbow.position.set(side * 1.9, 0, 0);
  shoulder.add(elbow);

  const forearm = new THREE.Mesh(new THREE.CapsuleGeometry(0.075, 1.55, 5, 8), mats.hide);
  forearm.rotation.z = Math.PI / 2;
  forearm.position.set(side * 0.85, 0, -0.04);
  forearm.castShadow = true;
  elbow.add(forearm);

  const wrist = new THREE.Group();
  wrist.position.set(side * 1.75, 0, 0);
  elbow.add(wrist);

  const fingerLens = [2.55, 2.25, 1.9, 1.5];
  const fingers = [];
  fingerLens.forEach((len, i) => {
    const fg = new THREE.Group();
    const bone = new THREE.Mesh(new THREE.CapsuleGeometry(0.045, len, 4, 6), mats.horn);
    bone.rotation.z = Math.PI / 2;
    bone.position.x = side * len * 0.5;
    fg.add(bone);
    fg.rotation.y = side * (-0.04 - i * 0.34);
    fg.rotation.z = side * (-0.02 - i * 0.03);
    wrist.add(fg);
    fingers.push(fg);
  });

  const spanSegs = 24;
  const chordSegs = 14;
  const positions = new Float32Array((spanSegs + 1) * (chordSegs + 1) * 3);
  const uvs = [];
  const indices = [];
  for (let i = 0; i <= spanSegs; i++) {
    for (let j = 0; j <= chordSegs; j++) uvs.push(i / spanSegs, j / chordSegs);
  }
  for (let i = 0; i < spanSegs; i++) {
    for (let j = 0; j < chordSegs; j++) {
      const a = i * (chordSegs + 1) + j;
      const b = (i + 1) * (chordSegs + 1) + j;
      const c = (i + 1) * (chordSegs + 1) + (j + 1);
      const d = i * (chordSegs + 1) + (j + 1);
      if (side > 0) indices.push(a, b, d, b, c, d);
      else indices.push(a, d, b, b, d, c);
    }
  }
  const geo = new THREE.BufferGeometry();
  geo.setAttribute("position", new THREE.BufferAttribute(positions, 3));
  geo.setAttribute("uv", new THREE.Float32BufferAttribute(uvs, 2));
  geo.setIndex(indices);
  const membrane = new THREE.Mesh(geo, mats.membrane);
  membrane.castShadow = true;
  membrane.receiveShadow = true;
  membrane.frustumCulled = false;
  shoulder.add(membrane);

  return { root, shoulder, elbow, wrist, fingers, membrane, geo, side, spanSegs, chordSegs };
}

function updateWingMembrane(wing, flap, time) {
  const { geo, side, spanSegs, chordSegs } = wing;
  const pos = geo.attributes.position;
  const span = 5.7;
  const flapLift = flap * 0.15;

  for (let i = 0; i <= spanSegs; i++) {
    const u = i / spanSegs;
    const x = side * (0.15 + u * span);
    const leadZ = 0.72 - u * 0.95;
    const leadY = 0.06 + Math.sin(u * Math.PI) * 0.12 + flapLift * u;
    const trailLen = 1.85 + Math.sin(u * Math.PI) * 2.9;
    const scallop = Math.sin(u * Math.PI * 4) * 0.28;
    const billow = Math.sin(time * 7.5 + u * 4.2) * 0.07 * u + flap * 0.12 * Math.sin(u * Math.PI);

    for (let j = 0; j <= chordSegs; j++) {
      const v = j / chordSegs;
      const y = leadY - v * (0.18 + u * 0.22) + billow * Math.sin(v * Math.PI);
      const z = leadZ - v * trailLen + scallop * v;
      const idx = (i * (chordSegs + 1) + j) * 3;
      pos.array[idx] = x * (1 - v * 0.04);
      pos.array[idx + 1] = y;
      pos.array[idx + 2] = z;
    }
  }
  pos.needsUpdate = true;
  geo.computeVertexNormals();
}

export function createDragon(textures) {
  const mats = createMaterials(textures);
  const root = new THREE.Group();
  const body = new THREE.Group();
  root.add(body);

  const spine = new THREE.CatmullRomCurve3([
    new THREE.Vector3(0, 0.02, -4.4),
    new THREE.Vector3(0, 0.08, -2.6),
    new THREE.Vector3(0, 0.16, -0.8),
    new THREE.Vector3(0, 0.22, 0.7),
    new THREE.Vector3(0, 0.42, 1.9),
    new THREE.Vector3(0, 0.78, 2.85),
    new THREE.Vector3(0, 1.02, 3.45),
  ]);

  const torso = new THREE.Mesh(
    tubeAlongCurve(spine, (t) => {
      if (t < 0.16) return 0.07 + t * 1.7;
      if (t < 0.55) return 0.52 + Math.sin(((t - 0.16) / 0.39) * Math.PI) * 0.28;
      if (t < 0.82) return 0.46 - (t - 0.55) * 0.35;
      return 0.34 - (t - 0.82) * 0.7;
    }, 96, 22, [2.4, 5.5]),
    mats.hide
  );
  torso.castShadow = true;
  torso.receiveShadow = true;
  body.add(torso);

  const bellyCurve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(0, -0.18, -1.1),
    new THREE.Vector3(0, -0.32, 0.3),
    new THREE.Vector3(0, -0.2, 1.5),
  ]);
  const belly = new THREE.Mesh(
    tubeAlongCurve(bellyCurve, (t) => 0.3 + Math.sin(t * Math.PI) * 0.18, 28, 14, [1.6, 2.2]),
    mats.belly
  );
  belly.castShadow = true;
  body.add(belly);
  addSpikes(body, spine, 13, mats.horn);

  const neck = new THREE.Group();
  neck.position.set(0, 0.95, 3.25);
  body.add(neck);

  const head = new THREE.Group();
  head.position.set(0, 0.18, 0.95);
  head.scale.setScalar(1.12);
  neck.add(head);

  const skull = new THREE.Mesh(createHeadGeometry(), mats.hide);
  skull.castShadow = true;
  head.add(skull);

  const snout = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.3, 1.05, 12), mats.hide);
  snout.rotation.x = Math.PI / 2;
  snout.position.set(0, -0.1, 1.18);
  snout.castShadow = true;
  head.add(snout);

  const jawPivot = new THREE.Group();
  jawPivot.position.set(0, -0.16, 0.12);
  const jaw = new THREE.Mesh(createJawGeometry(), mats.belly);
  jaw.castShadow = true;
  jawPivot.add(jaw);
  head.add(jawPivot);

  for (const side of [-1, 1]) {
    const horn = new THREE.Mesh(
      tubeAlongCurve(hornCurve(side), (t) => 0.11 * (1 - t) + 0.014, 22, 8),
      mats.horn
    );
    horn.castShadow = true;
    head.add(horn);

    const browHorn = new THREE.Mesh(new THREE.ConeGeometry(0.055, 0.34, 6), mats.horn);
    browHorn.position.set(side * 0.3, 0.28, 0.18);
    browHorn.rotation.z = side * -0.7;
    browHorn.rotation.x = -0.5;
    head.add(browHorn);

    const cheek = new THREE.Mesh(new THREE.ConeGeometry(0.06, 0.32, 6), mats.horn);
    cheek.position.set(side * 0.4, -0.02, -0.08);
    cheek.rotation.z = side * 1.15;
    head.add(cheek);

    const eye = new THREE.Mesh(new THREE.SphereGeometry(0.1, 16, 12), mats.eye);
    eye.position.set(side * 0.3, 0.12, 0.38);
    head.add(eye);
    const pupil = new THREE.Mesh(new THREE.SphereGeometry(0.038, 10, 8), mats.pupil);
    pupil.scale.set(0.4, 1.2, 0.35);
    pupil.position.set(side * 0.37, 0.12, 0.44);
    head.add(pupil);

    const nostril = new THREE.Mesh(new THREE.SphereGeometry(0.04, 8, 8), mats.pupil);
    nostril.position.set(side * 0.09, -0.04, 1.42);
    head.add(nostril);
  }

  for (let i = 0; i < 8; i++) {
    const tooth = new THREE.Mesh(new THREE.ConeGeometry(0.028, 0.13, 5), mats.tooth);
    const side = i < 4 ? -1 : 1;
    const k = i % 4;
    tooth.position.set(side * (0.08 + k * 0.055), -0.2, 0.7 + k * 0.14);
    tooth.rotation.x = Math.PI;
    head.add(tooth);
  }

  const crest = new THREE.Mesh(new THREE.ConeGeometry(0.09, 0.5, 5), mats.horn);
  crest.position.set(0, 0.48, -0.12);
  crest.rotation.x = -0.55;
  head.add(crest);

  const wings = [createWing(1, mats), createWing(-1, mats)];
  wings.forEach((w) => body.add(w.root));

  const frontLegs = [createLeg(1, mats, false), createLeg(-1, mats, false)];
  frontLegs[0].position.set(0.38, -0.12, 1.05);
  frontLegs[1].position.set(-0.38, -0.12, 1.05);
  const hindLegs = [createLeg(1, mats, true), createLeg(-1, mats, true)];
  hindLegs[0].position.set(0.42, -0.14, -0.7);
  hindLegs[1].position.set(-0.42, -0.14, -0.7);
  [...frontLegs, ...hindLegs].forEach((l) => body.add(l));

  const tailRoot = new THREE.Group();
  body.add(tailRoot);
  const tailCurve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(0, 0.02, -4.2),
    new THREE.Vector3(0.08, -0.04, -5.6),
    new THREE.Vector3(-0.06, 0.02, -7.0),
    new THREE.Vector3(0.02, 0.12, -8.3),
  ]);
  const tail = new THREE.Mesh(
    tubeAlongCurve(tailCurve, (t) => 0.36 * (1 - t) + 0.06, 44, 12, [1.3, 3.2]),
    mats.hide
  );
  tail.castShadow = true;
  tailRoot.add(tail);
  const spade = new THREE.Mesh(new THREE.ConeGeometry(0.42, 1.05, 5), mats.horn);
  spade.position.set(0.02, 0.12, -8.55);
  spade.rotation.x = Math.PI / 2;
  spade.rotation.z = Math.PI / 4;
  tailRoot.add(spade);

  function update(dt, time, flight) {
    const flapHz = flight.glide ? 0.42 : 1.22 + Math.max(0, flight.climb) * 0.25;
    const phase = time * flapHz * Math.PI * 2;
    const raw = Math.sin(phase);
    const flap = raw < 0 ? -Math.pow(-raw, 0.7) : Math.pow(raw, 1.2);
    const fold = flight.glide ? 0.42 : 0.06 + Math.max(0, raw) * 0.18;

    wings.forEach((wing) => {
      const s = wing.side;
      wing.shoulder.rotation.z = s * (-0.22 + flap * 0.62);
      wing.shoulder.rotation.x = -0.02 + flap * 0.08;
      wing.elbow.rotation.z = s * (0.08 + fold * 0.22 - flap * 0.08);
      wing.elbow.rotation.y = s * (-0.04 - fold * 0.1);
      wing.wrist.rotation.z = s * (-0.08 + flap * 0.18);
      wing.fingers.forEach((fg, i) => {
        fg.rotation.z = s * (Math.sin(time * 7 + i) * 0.035 + flap * 0.06);
      });
      updateWingMembrane(wing, flap, time);
    });

    body.position.y = Math.sin(phase) * (flight.glide ? 0.05 : 0.14);
    body.rotation.x = flap * 0.045;
    neck.rotation.x = -0.06 + Math.sin(time * 1.3) * 0.035 - flight.pitch * 0.18;
    neck.rotation.y = Math.sin(time * 0.65) * 0.07 + flight.bank * 0.12;
    head.rotation.y = Math.sin(time * 0.5) * 0.08;
    jawPivot.rotation.x = 0.1 + Math.max(0, Math.sin(time * 0.32)) * 0.14;
    tailRoot.rotation.y = Math.sin(time * 1.5) * 0.2 - flight.bank * 0.4;
    tailRoot.rotation.x = Math.sin(time * 1.2) * 0.08;
    frontLegs.forEach((leg, i) => {
      leg.rotation.x = 0.85 + Math.sin(time * 2 + i) * 0.03;
    });
    hindLegs.forEach((leg, i) => {
      leg.rotation.x = 0.95 + Math.sin(time * 2.1 + i) * 0.03;
    });
    mats.eye.emissiveIntensity = 2.8 + Math.sin(time * 3.1) * 0.4;
    return { flap, phase };
  }

  root.scale.setScalar(1.45);
  return { root, body, head, update, mats };
}

export function createFlightPath() {
  const pts = [
    new THREE.Vector3(0, 78, 40),
    new THREE.Vector3(48, 84, 10),
    new THREE.Vector3(70, 72, -40),
    new THREE.Vector3(30, 68, -78),
    new THREE.Vector3(-28, 74, -70),
    new THREE.Vector3(-72, 88, -20),
    new THREE.Vector3(-50, 94, 36),
    new THREE.Vector3(-8, 80, 68),
    new THREE.Vector3(36, 70, 52),
    new THREE.Vector3(18, 66, 8),
    new THREE.Vector3(-22, 76, -12),
    new THREE.Vector3(-6, 90, 18),
  ];
  return new THREE.CatmullRomCurve3(pts, true, "catmullrom", 0.35);
}
