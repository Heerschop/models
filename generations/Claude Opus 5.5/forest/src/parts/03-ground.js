// ───────────────────────────── ground: terrain, moss, grass, glow-flowers, mushrooms, rocks ─────────────────────────────
function createGround(scene) {
  const rng = mulberry32(7);

  // terrain
  const geo = new THREE.PlaneGeometry(440, 440, 250, 250);
  geo.rotateX(-Math.PI / 2);
  const pos = geo.attributes.position, cols = new Float32Array(pos.count * 3);
  const cA = new THREE.Color(0x0d1714), cB = new THREE.Color(0x1a2219), cPath = new THREE.Color(0x221f1c), cMoss = new THREE.Color(0x142a22), c = new THREE.Color();
  for (let i = 0; i < pos.count; i++) {
    const x = pos.getX(i), z = pos.getZ(i);
    pos.setY(i, groundH(x, z));
    const n = fbm2(x * .08, z * .08, 3) * .5 + .5;
    c.copy(cA).lerp(cB, n);
    const r = Math.hypot(x, z);
    c.lerp(cMoss, (1 - sstep(CLEAR_R - 2, CLEAR_R + 6, r)) * .7);
    c.lerp(cPath, (1 - sstep(.6, 2.2, pathDist(x, z))) * .55);
    cols.set([c.r, c.g, c.b], i * 3);
  }
  geo.setAttribute('color', new THREE.BufferAttribute(cols, 3));
  geo.computeVertexNormals();
  const mat = patch(new THREE.MeshStandardMaterial({ vertexColors: true, roughness: .96, metalness: 0 }), {
    vHead: 'varying vec3 vWP;', vBegin: 'vWP = (modelMatrix * vec4(transformed,1.)).xyz;',
    fHead: 'varying vec3 vWP;',
    fEmit: /* glsl */`
      float mossN = fbmS(vWP.xz*.32);
      float moss = smoothstep(.48,.72,mossN);
      float specks = smoothstep(.82,.97, vn(vWP.xz*5.3)) * (.4+.6*moss);
      float far = 1. - smoothstep(60.,200.,length(vWP.xz));
      float lit = waveLit(vWP.xz) * far; float edge = waveEdge(vWP.xz);
      float breathe = .75 + .25*sin(uW*1.3 + mossN*12.);
      vec3 g = vec3(.06,.75,.7)*(moss*.16 + specks*.5)*lit*breathe
             + vec3(.45,.95,1.)*edge*(.18 + moss*.7 + specks);
      g += vec3(.15,.75,1.)*trailGlow(vWP, 2.4)*(moss*.18 + specks*.7);
      g += vec3(.3,.85,1.)*antlerLight(vWP, 7.)*specks*.35;
      totalEmissiveRadiance += g;`
  });
  const terrain = new THREE.Mesh(geo, mat);
  terrain.receiveShadow = true;
  scene.add(terrain);

  // scatter helper: rejection-sample positions inside a box with a density function
  function scatter(n, box, dens, tries = 30) {
    const out = [];
    for (let i = 0; i < n * tries && out.length < n; i++) {
      const x = lerp(box[0], box[1], rng()), z = lerp(box[2], box[3], rng());
      if (rng() < dens(x, z)) out.push([x, z]);
    }
    return out;
  }
  const nearPathOrClearing = (x, z) => {
    const r = Math.hypot(x, z), pd = pathDist(x, z);
    const trail = r < CLEAR_R - 2 ? 1 : .12 + .88 * sstep(.6, 1.7, pd);   // the worn trail is bare
    return Math.max(r < CLEAR_R + 1 ? 1 : sstep(CLEAR_R + 9, CLEAR_R, r), pd < 7 ? .85 * sstep(7, 2, pd) + .15 : 0, .07) * trail;
  };
  const dummy = new THREE.Object3D();

  // grass
  {
    const blade = new THREE.PlaneGeometry(.045, 1, 1, 4);
    blade.translate(0, .5, 0);
    const bp = blade.attributes.position;
    for (let i = 0; i < bp.count; i++) { const y = bp.getY(i); bp.setX(i, bp.getX(i) * (1 - y * .9)); bp.setZ(i, y * y * .12); }
    blade.computeVertexNormals();
    const pts = scatter(52000, [-34, 34, -26, 56], nearPathOrClearing);
    const gm = patch(new THREE.MeshLambertMaterial({ color: 0x24403b, side: THREE.DoubleSide }), {
      vHead: 'varying float vGlow; varying float vTip;',
      vBegin: /* glsl */`
        vec3 ip = (modelMatrix * INSTM * vec4(0.,0.,0.,1.)).xyz;
        float tip = position.y;
        float w = sin(uW*1.25 + ip.x*.3 + ip.z*.17)*.55 + sin(uW*2.3 + ip.x*.8 - ip.z*.5)*.25;
        float dd = length(ip.xz - uWaveC);
        float pd = uWaveR - dd; float push = uWaveI*exp(-pd*pd*.25);
        transformed.z += (w*.16 + push*.5)*tip*tip;
        transformed.y *= 1. - push*.25;
        vGlow = (waveLit(ip.xz)*(.22 + .18*h12(ip.xz)) + waveEdge(ip.xz)*.8 + trailGlow(ip, 2.)*.9) * tip*tip;
        vTip = tip;`,
      fHead: 'varying float vGlow; varying float vTip;',
      fEmit: `diffuseColor.rgb *= mix(.25, 1., vTip); totalEmissiveRadiance += vec3(.22,.95,.85)*vGlow;`
    });
    const mesh = new THREE.InstancedMesh(blade, gm, pts.length);
    const col = new THREE.Color();
    pts.forEach(([x, z], i) => {
      dummy.position.set(x, groundH(x, z) - .02, z);
      dummy.rotation.set((rng() - .5) * .3, rng() * Math.PI * 2, (rng() - .5) * .3);
      const s = .55 + rng() * .5, short = Math.hypot(x, z) > CLEAR_R - 2 ? sstep(1, 3.5, pathDist(x, z)) : 1;
      dummy.scale.set(s, (.22 + rng() * .5) * lerp(.45, 1, short), s);
      dummy.updateMatrix(); mesh.setMatrixAt(i, dummy.matrix);
      col.setHSL(.43 + rng() * .08, .3, .2 + rng() * .16); mesh.setColorAt(i, col);
    });
    mesh.receiveShadow = true;
    scene.add(mesh);
  }

  // glow-flowers: closed and dark until the light reaches them
  {
    const stem = new THREE.CylinderGeometry(.006, .009, .3, 4); stem.translate(0, .15, 0);
    const bulb = new THREE.SphereGeometry(.034, 10, 8); bulb.scale(1, 1.35, 1); bulb.translate(0, .32, 0);
    const g = mergeGeometries([stem, bulb]);
    const pts = scatter(3200, [-26, 26, -24, 48], (x, z) => {
      const r = Math.hypot(x, z), pd = pathDist(x, z), dt = Math.hypot(x - TREE_POS.x, z - TREE_POS.z);
      return Math.max(r < CLEAR_R + 2 ? .55 : 0, pd < 4.5 && pd > 1 ? .4 : 0, dt < 7 ? 1 : 0, .02);
    });
    const fm = patch(new THREE.MeshLambertMaterial({ color: 0xffffff }), {
      vHead: 'varying float vGlow; varying float vBulb;',
      vBegin: /* glsl */`
        vec3 ip = (modelMatrix * INSTM * vec4(0.,0.,0.,1.)).xyz;
        float ph = h12(ip.xz*3.1);
        float open = clamp(waveLit(ip.xz)*1.3 - ph*.3, 0., 1.);
        vBulb = step(.25, position.y);
        transformed.xz *= mix(1., mix(.55, 1.25, open), vBulb);
        transformed.y += sin(uW*1.4 + ip.x)*.02*position.y;
        float pulse = .7 + .3*sin(uW*(1.+ph) + ph*20.);
        vGlow = vBulb * (open*.85*pulse + waveEdge(ip.xz)*1.4 + trailGlow(ip, 2.6)*1.1 + .04);`,
      fHead: 'varying float vGlow; varying float vBulb;',
      fEmit: `totalEmissiveRadiance += vColor * vGlow; diffuseColor.rgb = mix(vec3(.05,.08,.07), vec3(.12,.1,.16), vBulb);`
    });
    const mesh = new THREE.InstancedMesh(g, fm, pts.length);
    const palette = [0xb987ff, 0xff8fe0, 0x7fd9ff, 0x9fffe8, 0xd8a8ff].map(h => new THREE.Color(h));
    pts.forEach(([x, z], i) => {
      dummy.position.set(x, groundH(x, z), z);
      dummy.rotation.set((rng() - .5) * .35, rng() * 6.3, (rng() - .5) * .35);
      dummy.scale.setScalar(.7 + rng() * .9);
      dummy.updateMatrix(); mesh.setMatrixAt(i, dummy.matrix);
      mesh.setColorAt(i, palette[(rng() * palette.length) | 0]);
    });
    scene.add(mesh);
  }

  // mushrooms: clusters at tree feet and a fairy ring around the clearing
  const mushroomSpots = [];
  {
    const stemG = new THREE.CylinderGeometry(.05, .07, .3, 8); stemG.translate(0, .15, 0);
    const capPts = []; for (let i = 0; i <= 10; i++) { const a = i / 10 * Math.PI / 2; capPts.push(new THREE.Vector2(Math.sin(a) * .2 + .001, Math.cos(a) * .12)); }
    const capG = new THREE.LatheGeometry(capPts, 14); capG.translate(0, .28, 0);
    const g = mergeGeometries([stemG, capG]);
    const spots = [];
    for (let i = 0; i < 70; i++) { const a = i / 70 * Math.PI * 2 + rng() * .05; const r = CLEAR_R - 1.5 + rng() * .8; spots.push([Math.cos(a) * r, Math.sin(a) * r, .55 + rng() * .3]); }
    scatter(110, [-30, 30, -30, 55], (x, z) => { const pd = pathDist(x, z); return pd > 1.6 && pd < 6 ? .8 : (Math.hypot(x, z) < 34 ? .12 : 0); })
      .forEach(([x, z]) => { const k = 2 + (rng() * 6 | 0); for (let j = 0; j < k; j++) spots.push([x + (rng() - .5) * 1.1, z + (rng() - .5) * 1.1, .3 + rng() * .75]); });
    for (let j = 0; j < 26; j++) { const a = rng() * 6.3, r = 2.2 + rng() * 2.5; spots.push([TREE_POS.x + Math.cos(a) * r, TREE_POS.z + Math.sin(a) * r, .45 + rng() * .8]); }
    const mm = patch(new THREE.MeshLambertMaterial({ color: 0xffffff }), {
      vHead: 'varying float vGlow; varying float vCap;',
      vBegin: /* glsl */`
        vec3 ip = (modelMatrix * INSTM * vec4(0.,0.,0.,1.)).xyz;
        vCap = smoothstep(.2,.3,position.y);
        float ph = h12(ip.xz*1.7);
        float flick = .8 + .2*sin(uW*(.8+ph*1.5) + ph*30.);
        vGlow = (.1 + waveLit(ip.xz)*1.3 + waveEdge(ip.xz)*1.2 + trailGlow(ip, 3.)*1.2) * flick * mix(.35, 1., vCap);`,
      fHead: 'varying float vGlow; varying float vCap;',
      fEmit: `totalEmissiveRadiance += vColor * vGlow; diffuseColor.rgb = mix(vec3(.35,.38,.4), vColor*.5, vCap);`
    });
    const mesh = new THREE.InstancedMesh(g, mm, spots.length);
    const pal = [0x4fd6ff, 0x45ffd2, 0x6aa8ff].map(h => new THREE.Color(h));
    spots.forEach(([x, z, s], i) => {
      dummy.position.set(x, groundH(x, z) - .02, z);
      dummy.rotation.set((rng() - .5) * .3, rng() * 6.3, (rng() - .5) * .3);
      dummy.scale.set(s, s * (.8 + rng() * .5), s);
      dummy.updateMatrix(); mesh.setMatrixAt(i, dummy.matrix);
      mesh.setColorAt(i, pal[(rng() * pal.length) | 0]);
      mushroomSpots.push(V3(x, 0, z));
    });
    scene.add(mesh);
  }

  // rocks
  {
    const g = new THREE.IcosahedronGeometry(1, 3);
    const p = g.attributes.position;
    for (let i = 0; i < p.count; i++) {
      const v = V3(p.getX(i), p.getY(i), p.getZ(i));
      const k = 1 + fbm2(v.x * 1.4 + v.z, v.y * 1.4 - v.z * .7, 3) * .35;
      v.multiplyScalar(k); p.setXYZ(i, v.x, v.y, v.z);
    }
    g.computeVertexNormals();
    const rm = patch(new THREE.MeshStandardMaterial({ color: 0x2d3338, roughness: .9 }), {
      vHead: 'varying vec3 vWP; varying float vUp;',
      vBegin: 'vWP = (modelMatrix * INSTM * vec4(transformed,1.)).xyz; vUp = normal.y;',
      fHead: 'varying vec3 vWP; varying float vUp;',
      fEmit: `float m = smoothstep(.35,.8,vUp) * smoothstep(.45,.7,fbmS(vWP.xz*2.+vWP.y));
              diffuseColor.rgb = mix(diffuseColor.rgb, vec3(.08,.16,.12), m);
              totalEmissiveRadiance += vec3(.1,.85,.75)*m*(waveLit(vWP.xz)*.35 + waveEdge(vWP.xz)*1.5);`
    });
    const spots = [];
    for (let i = 0; i < 34; i++) {
      const a = rng() * 6.3, r = CLEAR_R + rng() * 9;
      const x = Math.cos(a) * r, z = Math.sin(a) * r;
      if (pathDist(x, z) > 3) spots.push([x, z]);
    }
    const mesh = new THREE.InstancedMesh(g, rm, spots.length);
    spots.forEach(([x, z], i) => {
      const s = .35 + rng() * 1.3;
      dummy.position.set(x, groundH(x, z) - s * .25, z);
      dummy.rotation.set(rng() * 6, rng() * 6, rng() * 6);
      dummy.scale.set(s * (1 + rng() * .6), s * .6, s);
      dummy.updateMatrix(); mesh.setMatrixAt(i, dummy.matrix);
    });
    mesh.castShadow = mesh.receiveShadow = true;
    scene.add(mesh);
  }

  return { terrain, mushroomSpots };
}
