// ───────────────────────────── trees: pines, pale birches, the ancient tree ─────────────────────────────

// A tube along a curve whose radius tapers from r0 to r1. Adds a 'aDist' attribute: distance along the structure.
function taperTube(points, r0, r1, radial = 7, d0 = 0, gnarl = 0, rng = null, segPerM = 5) {
  const curve = new THREE.CatmullRomCurve3(points);
  const len = curve.getLength();
  const segs = Math.max(4, Math.ceil(len * segPerM));
  const frames = curve.computeFrenetFrames(segs, false);
  const P = [], N = [], UV = [], D = [], I = [];
  const v = V3(), p = V3();
  for (let i = 0; i <= segs; i++) {
    const t = i / segs;
    curve.getPointAt(t, p);
    const r = lerp(r0, r1, Math.pow(t, .85));
    for (let j = 0; j <= radial; j++) {
      const a = j / radial * Math.PI * 2;
      v.copy(frames.normals[i]).multiplyScalar(Math.cos(a)).addScaledVector(frames.binormals[i], Math.sin(a));
      const g = gnarl ? 1 + gnarl * noise2(t * 6 + d0 * 3, j * .9 + d0) : 1;
      P.push(p.x + v.x * r * g, p.y + v.y * r * g, p.z + v.z * r * g);
      N.push(v.x, v.y, v.z);
      UV.push(t, j / radial);
      D.push(d0 + t * len);
    }
  }
  for (let i = 0; i < segs; i++) for (let j = 0; j < radial; j++) {
    const a = i * (radial + 1) + j, b = a + radial + 1;
    I.push(a, b, a + 1, b, b + 1, a + 1);
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3));
  g.setAttribute('normal', new THREE.Float32BufferAttribute(N, 3));
  g.setAttribute('uv', new THREE.Float32BufferAttribute(UV, 2));
  g.setAttribute('aDist', new THREE.Float32BufferAttribute(D, 1));
  g.setIndex(I);
  return { geo: g, curve, len };
}

function createTrees(scene) {
  const rng = mulberry32(21);
  const dummy = new THREE.Object3D();

  // ── positions: Poisson-ish via a coarse occupancy grid
  const occ = new Map();
  const cellKey = (x, z) => ((x / 2.4) | 0) + ',' + ((z / 2.4) | 0);
  const free = (x, z) => { const i = Math.floor(x / 2.4), j = Math.floor(z / 2.4);
    for (let a = -1; a <= 1; a++) for (let b = -1; b <= 1; b++) if (occ.has((i + a) + ',' + (j + b))) return false; return true; };
  const take = (x, z) => occ.set(Math.floor(x / 2.4) + ',' + Math.floor(z / 2.4), 1);

  const pines = [], birches = [];
  for (const t of EXTRA_TREES) { take(t.x, t.z); birches.push(t); }
  for (let i = 0; i < 60000 && pines.length < 2300; i++) {
    const x = lerp(-175, 175, rng()), z = lerp(-170, 200, rng());
    const r = Math.hypot(x, z), pd = pathDist(x, z);
    if (r < CLEAR_R + 2.5 || pd < 3.4 || inClearZone(x, z, 1.5)) continue;
    const dens = r < 70 ? .95 : lerp(.95, .35, sstep(70, 175, r));
    if (rng() > dens || !free(x, z)) continue;
    take(x, z);
    if (rng() < (r < 60 ? .16 : .06) && pd < 22) birches.push({ x, z, h: 8 + rng() * 7, r: .13 + rng() * .08 });
    else pines.push({ x, z, h: 12 + rng() * 12 + sstep(40, 140, r) * 6 });
  }

  // ── pines: three shape variants, instanced
  const glowPatch = (strength) => ({
    vHead: 'varying float vGlow; varying float vY;',
    vBegin: /* glsl */`
      vec3 ip = (modelMatrix * INSTM * vec4(0.,0.,0.,1.)).xyz;
      vY = position.y;
      vGlow = (waveLit(ip.xz)*${strength.toFixed(3)}*(.3 + 1.4*h12(ip.xz)) + waveEdge(ip.xz)*${(strength * 6).toFixed(3)}) * smoothstep(.1,.9,position.y);`,
    fHead: 'varying float vGlow; varying float vY;',
    fEmit: `totalEmissiveRadiance += vec3(.12,.7,.75)*vGlow*(.6+.4*sin(vY*40.+uW));`
  });
  const trunkMat = patch(new THREE.MeshStandardMaterial({ color: 0x1d1a19, roughness: 1 }), glowPatch(0.0));
  const leafMat = patch(new THREE.MeshStandardMaterial({ color: 0x0e1d1d, roughness: 1 }), glowPatch(0.075));
  for (let v = 0; v < 3; v++) {
    const trunk = new THREE.CylinderGeometry(.008, .026, 1, 7); trunk.translate(0, .5, 0);
    const parts = [];
    const tiers = 6 + v;
    for (let k = 0; k < tiers; k++) {
      const y0 = .2 + k / tiers * .72;
      const rad = .21 * Math.pow(1 - (y0 - .2) / .8, 1.05) + .025;
      const h = .26 - k * .012;
      const cone = new THREE.ConeGeometry(rad, h, 9, 1, false);
      cone.translate((rng() - .5) * .02, y0 + h / 2, (rng() - .5) * .02);
      cone.rotateY(rng() * 6.3);
      parts.push(cone);
    }
    const leaves = mergeGeometries(parts);
    const list = pines.filter((_, i) => i % 3 === v);
    const tMesh = new THREE.InstancedMesh(trunk, trunkMat, list.length);
    const lMesh = new THREE.InstancedMesh(leaves, leafMat, list.length);
    list.forEach((p, i) => {
      dummy.position.set(p.x, groundH(p.x, p.z) - .3, p.z);
      dummy.rotation.set((rng() - .5) * .05, rng() * 6.3, (rng() - .5) * .05);
      const w = p.h * (.8 + rng() * .35);
      dummy.scale.set(w, p.h, w);
      dummy.updateMatrix();
      tMesh.setMatrixAt(i, dummy.matrix); lMesh.setMatrixAt(i, dummy.matrix);
    });
    for (const m of [tMesh, lMesh]) { m.castShadow = true; m.receiveShadow = true; scene.add(m); }
  }

  // ── birches: pale trunks that catch the antler light
  {
    const g = new THREE.CylinderGeometry(.62, 1, 1, 9, 8); g.translate(0, .5, 0);
    const p = g.attributes.position;
    for (let i = 0; i < p.count; i++) { const y = p.getY(i); p.setX(i, p.getX(i) + Math.sin(y * 3.1) * .9); }
    g.computeVertexNormals();
    const bm = patch(new THREE.MeshStandardMaterial({ color: 0xa7adb6, roughness: .85 }), {
      vHead: 'varying vec3 vWP;', vBegin: 'vWP = (modelMatrix * INSTM * vec4(transformed,1.)).xyz;',
      fHead: 'varying vec3 vWP;',
      fEmit: /* glsl */`
        float band = smoothstep(.62,.7, vn(vec2(vWP.y*3.2, (vWP.x+vWP.z)*9.)));
        float streak = smoothstep(.7,.8, vn(vec2(vWP.y*.6, (vWP.x-vWP.z)*20.)));
        diffuseColor.rgb *= 1. - .82*max(band, streak*.6);
        totalEmissiveRadiance += vec3(.15,.75,.8)*(waveLit(vWP.xz)*.05 + waveEdge(vWP.xz)*.4)*(1.-band);`
    });
    const mesh = new THREE.InstancedMesh(g, bm, birches.length);
    birches.forEach((b, i) => {
      dummy.position.set(b.x, groundH(b.x, b.z) - .2, b.z);
      dummy.rotation.set((rng() - .5) * .12, rng() * 6.3, (rng() - .5) * .12);
      dummy.scale.set(b.r, b.h, b.r);
      dummy.updateMatrix(); mesh.setMatrixAt(i, dummy.matrix);
    });
    mesh.castShadow = mesh.receiveShadow = true;
    scene.add(mesh);
  }

  return { ancient: createAncientTree(scene), pines, birches };
}

// ───────────── the ancient tree: dead and grey, until the wave climbs it
function createAncientTree(scene) {
  const rng = mulberry32(99);
  const base = TREE_POS.clone(); base.y = groundH(base.x, base.z) - .3;
  const geos = [], tips = [];
  let maxH = 1;

  function grow(start, dir, len, r0, depth, d0) {
    const pts = [start.clone()]; const p = start.clone(); const d = dir.clone();
    const steps = 5;
    for (let i = 1; i <= steps; i++) {
      d.add(V3(rng() - .5, rng() - .5, rng() - .5).multiplyScalar(.38)).normalize();
      d.y += depth > 2 ? .05 : .1; d.normalize();
      p.addScaledVector(d, len / steps); pts.push(p.clone());
    }
    const r1 = depth > 0 ? r0 * .5 : .015;
    const t = taperTube(pts, r0, r1, depth > 2 ? 12 : depth > 0 ? 7 : 5, d0, depth > 2 ? .22 : .08, rng);
    geos.push(t.geo);
    for (const q of pts) maxH = Math.max(maxH, q.y - base.y);
    if (depth === 0) { for (let i = 2; i < pts.length; i++) tips.push(pts[i]); return; }
    const kids = depth >= 3 ? 3 : 2 + (rng() < .5 ? 1 : 0);
    for (let k = 0; k < kids; k++) {
      const f = .45 + (k + rng() * .7) / kids * .5;
      const sp = t.curve.getPointAt(Math.min(f, 1));
      const axis = V3(rng() - .5, 0, rng() - .5).normalize();
      const nd = dir.clone().applyAxisAngle(axis, .5 + rng() * .55);
      nd.y = Math.max(nd.y, -.15); nd.normalize();
      grow(sp, nd, len * (.62 + rng() * .14), lerp(r0, r1, f) * .82, depth - 1, d0 + f * t.len);
    }
  }
  grow(base, V3(0, 1, 0), 6.2, 1.15, 4, 0);
  // roots
  for (let k = 0; k < 7; k++) {
    const a = k / 7 * Math.PI * 2 + rng() * .4;
    const dir = V3(Math.cos(a), 0, Math.sin(a));
    const pts = [];
    for (let i = 0; i <= 4; i++) {
      const s = i / 4, r = .4 + s * (3.2 + rng() * 1.5);
      const x = base.x + dir.x * r + (rng() - .5) * .3, z = base.z + dir.z * r + (rng() - .5) * .3;
      pts.push(V3(x, groundH(x, z) + lerp(1.4, -.15, Math.pow(s, .6)), z));
    }
    geos.push(taperTube(pts, .55, .07, 8, 0, .15, rng).geo);
  }
  const geo = mergeGeometries(geos);
  const hAttr = new Float32Array(geo.attributes.position.count);
  for (let i = 0; i < hAttr.length; i++) hAttr[i] = (geo.attributes.position.getY(i) - base.y) / maxH;
  geo.setAttribute('aH', new THREE.BufferAttribute(hAttr, 1));

  const treeU = { uTreeBloom: { value: 0 } };
  const mat = patch(new THREE.MeshStandardMaterial({ color: 0x77726d, roughness: 1 }), {
    uniforms: treeU,
    vHead: 'attribute float aH; varying float vH; varying vec2 vBark; varying vec3 vWP2;',
    vBegin: 'vH = aH; vBark = uv; vWP2 = (modelMatrix * vec4(transformed,1.)).xyz;',
    fHead: 'uniform float uTreeBloom; varying float vH; varying vec2 vBark; varying vec3 vWP2;',
    fEmit: /* glsl */`
      float grain = vn(vec2(vBark.y*14., vWP2.y*1.3 + vBark.x*2.));
      diffuseColor.rgb *= .65 + .5*grain;
      float front = uTreeBloom*1.25 - vH;
      float vein = abs(sin((vBark.y*4. + vWP2.y*.22 + fbmS(vWP2.xy*.6+vWP2.z)*1.6)*3.14159));
      vein = smoothstep(.9, 1., vein);
      float on = smoothstep(0., .08, front);
      float edgeG = exp(-front*front*180.) * step(.001, uTreeBloom);
      totalEmissiveRadiance += vec3(.35,.9,1.)*(vein*on*(.9+.4*sin(uW*2.+vWP2.y)) + edgeG*1.6*(.3+vein));
      totalEmissiveRadiance += vec3(.6,.5,.9)*on*.025;
      float rimT = pow(1. - clamp(dot(normal, normalize(vViewPosition)), 0., 1.), 3.);
      totalEmissiveRadiance += vec3(.32,.4,.62)*rimT*(.35 + .4*uReveal);`
  });
  const mesh = new THREE.Mesh(geo, mat);
  mesh.castShadow = true; mesh.receiveShadow = true;
  scene.add(mesh);

  // blossoms
  const N = tips.length * 14;
  const P = new Float32Array(N * 3), C = new Float32Array(N * 3), A = new Float32Array(N * 2);
  const pal = [0xffa3e8, 0xd3a6ff, 0xffd1f4, 0xa9e6ff, 0xff86c8].map(h => new THREE.Color(h));
  for (let i = 0; i < N; i++) {
    const t = tips[i % tips.length];
    const off = V3(rng() - .5, rng() - .5, rng() - .5).multiplyScalar(1.3);
    const q = t.clone().add(off);
    P.set([q.x, q.y, q.z], i * 3);
    const c = pal[(rng() * pal.length) | 0]; C.set([c.r, c.g, c.b], i * 3);
    A[i * 2] = clamp((q.y - base.y) / maxH) * .9 + rng() * .1;   // when it opens
    A[i * 2 + 1] = .5 + rng() * .9;                                  // size
  }
  const bg = new THREE.BufferGeometry();
  bg.setAttribute('position', new THREE.BufferAttribute(P, 3));
  bg.setAttribute('color', new THREE.BufferAttribute(C, 3));
  bg.setAttribute('aData', new THREE.BufferAttribute(A, 2));
  const bm = new THREE.ShaderMaterial({
    uniforms: { ...U, ...treeU },
    transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, vertexColors: true,
    vertexShader: /* glsl */`
      uniform float uTreeBloom; uniform float uW; uniform float uPS;
      attribute vec2 aData; varying vec3 vC; varying float vA; varying float vRot;
      void main(){
        float p = clamp((uTreeBloom*1.25 - aData.x)/.18, 0., 1.);
        float pop = p<1. ? p*(1.+ .6*sin(p*3.14159)) : 1.;
        vec3 pos = position + vec3(sin(uW*.7+position.y)*.04, 0., cos(uW*.6+position.x)*.04);
        vec4 mv = modelViewMatrix * vec4(pos,1.);
        gl_Position = projectionMatrix * mv;
        gl_PointSize = clamp(aData.y * pop * .2 * uPS / -mv.z, 0., 64.);
        vC = color * (1.1 + .5*sin(uW*2.5 + aData.x*60.)) * (1. + 2.5*(1.-p)*step(.01,p));
        vA = p * exp(-max(0.,-mv.z-60.)*.02);
        vRot = aData.x*40.;
      }`,
    fragmentShader: /* glsl */`
      varying vec3 vC; varying float vA; varying float vRot;
      void main(){
        vec2 q = gl_PointCoord - .5;
        float a = atan(q.y, q.x) + vRot; float r = length(q)*2.;
        float petal = .62 + .38*cos(a*5.);
        float shape = smoothstep(petal, petal-.25, r);
        float core = exp(-r*r*14.);
        gl_FragColor = vec4(vC*(shape*.42 + core*.9), 1.) * vA * max(shape, core);
      }`
  });
  const blossoms = new THREE.Points(bg, bm);
  blossoms.frustumCulled = false;
  scene.add(blossoms);

  return { mesh, treeU, blossomMat: bm, base, height: maxH, tips };
}
