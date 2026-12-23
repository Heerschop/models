// ───────────────────────────── the stag: model & rig ─────────────────────────────
// Forward is +Z, up is +Y. Legs swing about X. All joints are Groups so the pose code is just angles.
const STAG_U = { uMoonV: { value: V3(0, 0, 1) }, uRimI: { value: 1 }, uSpeck: { value: .4 } };

// A smooth skin through elliptical cross-sections. stations: [s, hi, lo, halfWidth], s along the axis;
// hi/lo bound the section along the depth direction (y for axis 'z', z for axis 'y'). Catmull-Rom between stations.
function loft(stations, axis, radial, segs, shade) {
  const n = stations.length, col = k => stations.map(s => s[k]);
  const S = col(0), HI = col(1), LO = col(2), WD = col(3);
  const cr = (a, t) => {
    const i = Math.min(Math.floor(t), n - 2), f = t - i;
    const p0 = a[Math.max(i - 1, 0)], p1 = a[i], p2 = a[i + 1], p3 = a[Math.min(i + 2, n - 1)];
    return .5 * (2 * p1 + (-p0 + p2) * f + (2 * p0 - 5 * p1 + 4 * p2 - p3) * f * f + (-p0 + 3 * p1 - 3 * p2 + p3) * f * f * f);
  };
  const P = [], C = [], I = [];
  for (let i = 0; i <= segs; i++) {
    const t = i / segs * (n - 1);
    const s = cr(S, t), hi = cr(HI, t), lo = cr(LO, t), w = Math.max(.002, cr(WD, t));
    const c = (hi + lo) / 2, h = Math.max(.002, (hi - lo) / 2);
    for (let j = 0; j < radial; j++) {
      const a = j / radial * Math.PI * 2, ca = Math.cos(a), sa = Math.sin(a);
      const x = w * sa * (1 - .1 * ca), d = c + h * ca;
      const p = axis === 'z' ? [x, d, s] : [x, s, d];
      P.push(...p);
      const k = shade ? shade(...p) : 1; C.push(k, k, k);
    }
  }
  for (let i = 0; i < segs; i++) for (let j = 0; j < radial; j++) {
    const a = i * radial + j, a1 = i * radial + (j + 1) % radial, b = a + radial, b1 = a1 + radial;
    if (axis === 'z') I.push(a, b, a1, b, b1, a1); else I.push(a, a1, b, b, a1, b1);
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3));
  g.setAttribute('color', new THREE.Float32BufferAttribute(C, 3));
  g.setIndex(I);
  g.computeVertexNormals();
  return g;
}

function furMaterial(color, speck = 1, vertexColors = false) {
  return patch(new THREE.MeshStandardMaterial({ color, roughness: .82, metalness: 0, vertexColors }), {
    uniforms: STAG_U,
    vHead: 'varying vec3 vObj;', vBegin: 'vObj = position;',
    fHead: 'uniform vec3 uMoonV; uniform float uRimI; uniform float uSpeck; varying vec3 vObj;',
    fEmit: /* glsl */`
      vec3 Vv = normalize(vViewPosition);
      float fr = pow(1. - clamp(dot(normal, Vv), 0., 1.), 2.6);
      float side = clamp(dot(normal, uMoonV)*.6 + .4, 0., 1.);
      totalEmissiveRadiance += vec3(.42,.62,1.)*fr*(.1 + .9*side)*uRimI;
      vec3 sp = vObj*30.; vec3 ci = floor(sp);
      float hh = fract(sin(dot(ci, vec3(12.9898,78.233,37.719)))*43758.5453);
      float sk = step(.972, hh)*smoothstep(.42,.08,length(fract(sp)-.5));
      totalEmissiveRadiance += vec3(.55,.9,1.)*sk*uSpeck*${speck.toFixed(2)}*(.55+.45*sin(uW*2.6 + hh*70.));`
  });
}

function createStagModel(scene) {
  const fur = furMaterial(0x6f7a8d), furDark = furMaterial(0x454e60, .5), furPale = furMaterial(0xb9c2cf, 1.4);
  const furSkin = furMaterial(0x6c778a, 1, true);
  const hoofMat = new THREE.MeshStandardMaterial({ color: 0x14161b, roughness: .35 });
  const eyeMat = new THREE.MeshStandardMaterial({ color: 0x020304, roughness: .12, emissive: 0x8fe6ff, emissiveIntensity: .45 });
  const all = [];
  const M = (geo, mat, parent, x = 0, y = 0, z = 0, sx = 1, sy = 1, sz = 1) => {
    const m = new THREE.Mesh(geo, mat); m.position.set(x, y, z); m.scale.set(sx, sy, sz);
    m.castShadow = true; parent.add(m); all.push(m); return m;
  };
  const G = (parent, x = 0, y = 0, z = 0) => { const g = new THREE.Group(); g.position.set(x, y, z); parent.add(g); return g; };
  const sph = (r) => new THREE.SphereGeometry(r, 22, 16);
  const cap = (r, l) => new THREE.CapsuleGeometry(r, l, 6, 14);

  const root = new THREE.Group(); scene.add(root);
  const pivot = G(root, 0, 1.45, -.62);
  const body = G(pivot, 0, 0, .62);

  // body, neck and head are lofted surfaces: one smooth skin each, so the rim light traces a clean silhouette
  const BODY = [[-.99, .08, .02, .02], [-.93, .27, -.17, .18], [-.8, .37, -.3, .27], [-.58, .38, -.35, .3], [-.3, .34, -.33, .29],
                [0, .33, -.36, .3], [.3, .37, -.42, .3], [.55, .41, -.45, .27], [.75, .36, -.38, .22], [.88, .22, -.24, .15], [.95, .06, -.06, .03]];
  const bodyGeo = loft(BODY, 'z', 32, 64, (x, y, z) => {
    // pale belly, chest and rump; darker along the spine
    const belly = sstep(-.05, -.3, y) * .55 + sstep(.55, .85, z) * sstep(.0, -.25, y) * .5 + sstep(-.8, -.97, z) * .6;
    const spine = sstep(.18, .38, y) * .35;
    return lerp(1, 1.55, clamp(belly)) * (1 - spine);
  });
  const torso = M(bodyGeo, furSkin, body);
  const chest = torso, rump = torso;
  const tailG = G(body, 0, .2, -.94);
  const tailGeo = new THREE.ConeGeometry(.055, .2, 10); tailGeo.rotateX(Math.PI); tailGeo.translate(0, -.09, 0);
  M(tailGeo, furPale, tailG);

  const neckYaw = G(body, 0, .16, .72);
  const neck = G(neckYaw);
  const NECK = [[-.18, .27, -.3, .27], [.05, .26, -.21, .2], [.28, .27, -.15, .15], [.5, .2, -.12, .125], [.72, .14, -.1, .105], [.9, .08, -.08, .08]];
  M(loft(NECK, 'y', 28, 40, (x, y, z) => lerp(1, 1.45, sstep(.08, .22, z) * sstep(-.1, .2, y) * (1 - sstep(.45, .7, y))) * (1 - sstep(-.05, -.14, z) * .3)), furSkin, neck);
  const ruffGeo = new THREE.ConeGeometry(.045, .22, 7); ruffGeo.rotateX(Math.PI);
  for (let i = 0; i < 7; i++) { const r = M(ruffGeo, furPale, neck, (i - 3) * .035, .14 + (i % 2) * .06, .2 + (i % 2) * .02); r.rotation.x = -.45; }

  const head = G(neck, 0, .78, 0);
  const HEAD = [[-.14, .05, -.05, .04], [-.1, .11, -.1, .1], [-.02, .14, -.13, .125], [.08, .12, -.14, .11], [.18, .07, -.13, .085],
                [.28, .03, -.12, .07], [.36, 0, -.115, .062], [.41, -.02, -.105, .05], [.445, -.05, -.088, .02]];
  M(loft(HEAD, 'z', 28, 40, (x, y, z) => lerp(1, 1.45, sstep(-.04, -.11, y)) * (1 - .35 * sstep(.05, .13, y) * sstep(.0, .2, z))), furSkin, head);
  M(sph(.044), hoofMat, head, 0, -.07, .415, 1.1, .85, .8);              // nose
  for (const s of [-1, 1]) M(sph(.021), eyeMat, head, s * .108, .035, .07);
  const ears = [];
  const earGeo = new THREE.SphereGeometry(.1, 16, 12); earGeo.translate(0, .1, 0);
  for (const s of [-1, 1]) {
    const eg = G(head, s * .095, .085, -.07);
    M(earGeo, fur, eg, 0, 0, 0, .5, 1.05, .2);
    M(earGeo, furPale, eg, 0, .015, .012, .34, .8, .12);
    eg.userData.side = s; ears.push(eg);
  }

  // antlers
  const antlerMat = new THREE.ShaderMaterial({
    uniforms: { uW: U.uW, uGlow: { value: 1 } },
    vertexShader: /* glsl */`
      attribute float aDist; varying float vD; varying vec3 vN; varying vec3 vV;
      void main(){ vD = aDist; vec4 wp = modelMatrix*vec4(position,1.);
        vN = normalize(mat3(modelMatrix)*normal); vV = normalize(cameraPosition - wp.xyz);
        gl_Position = projectionMatrix*viewMatrix*wp; }`,
    fragmentShader: /* glsl */`
      uniform float uGlow; uniform float uW; varying float vD; varying vec3 vN; varying vec3 vV;
      void main(){
        float fr = 1. - abs(dot(normalize(vN), normalize(vV)));
        float pulse = pow(max(.5+.5*sin(vD*13. - uW*4.5), 0.), 8.);
        vec3 c = mix(vec3(.2,.6,1.), vec3(.82,.97,1.), smoothstep(.1,1.3,vD));
        c = mix(c, vec3(1.), clamp((uGlow-2.5)/6., 0., 1.));
        float g = uGlow / (1. + uGlow*.13);
        gl_FragColor = vec4(c*(.5 + .7*fr + pulse*.9)*g, 1.);
      }`
  });
  const antlerPts = [];
  const antlers = [];
  for (const S of [-1, 1]) {
    const ag = G(head, S * .07, .1, -.04);
    const geos = [];
    const main = [[0, 0, 0], [.07, .14, -.06], [.2, .36, -.14], [.34, .62, -.13], [.43, .9, -.04], [.45, 1.12, .08], [.4, 1.3, .16]]
      .map(p => V3(p[0] * S, p[1], p[2]));
    const mt = taperTube(main, .05, .014, 14, 0, 0, null, 18);
    geos.push(mt.geo);
    const tines = [[.07, [.12, .35, 1], .36], [.2, [.22, .55, .85], .3], [.42, [.15, .5, 1], .38], [.6, [.25, .75, .65], .34],
                   [.7, [-.35, .8, .2], .2], [.82, [-.25, 1, .35], .27], [.9, [.55, .9, -.25], .24]];
    for (const [t, d, len] of tines) {
      const p0 = mt.curve.getPointAt(t);
      const dir = V3(d[0] * S, d[1], d[2]).normalize();
      const pts = [p0, p0.clone().addScaledVector(dir, len * .35), p0.clone().addScaledVector(dir, len * .7).add(V3(0, .05, 0)),
                   p0.clone().addScaledVector(dir, len).add(V3(0, .12, 0))];
      geos.push(taperTube(pts, lerp(.05, .014, t) * .72, .007, 10, t * mt.len, 0, null, 18).geo);
    }
    const g = mergeGeometries(geos);
    const mesh = new THREE.Mesh(g, antlerMat); ag.add(mesh);
    const pa = g.attributes.position;
    for (let i = 0; i < pa.count; i += 3) antlerPts.push({ g: ag, p: V3(pa.getX(i), pa.getY(i), pa.getZ(i)) });
    antlers.push(ag);
  }
  const antlerCenter = G(head, 0, .75, -.02);
  const halo = new THREE.Sprite(new THREE.SpriteMaterial({ map: makeSoftTexture(128), color: 0x9fe8ff, blending: THREE.AdditiveBlending, depthWrite: false, transparent: true }));
  halo.scale.setScalar(2.6); antlerCenter.add(halo);
  const light = new THREE.PointLight(0x9fe9ff, 6, 22, 1.5);
  antlerCenter.add(light);

  // legs
  const legs = [];
  const limb = (st) => loft(st, 'y', 14, 16);
  const FORE_UP = limb([[-.56, .035, -.035, .035], [-.45, .045, -.04, .04], [-.3, .075, -.06, .055], [-.12, .11, -.1, .075], [0, .13, -.12, .085], [.12, .1, -.1, .07]]);
  const FORE_LO = limb([[-.68, .03, -.03, .03], [-.6, .034, -.036, .03], [-.3, .03, -.04, .028], [-.05, .04, -.045, .035], [.04, .045, -.05, .04]]);
  const HIND_UP = limb([[-.52, .07, -.05, .06], [-.4, .1, -.08, .075], [-.2, .17, -.13, .1], [0, .18, -.15, .11], [.14, .13, -.12, .09]]);
  const HIND_MID = limb([[-.54, .035, -.06, .035], [-.45, .04, -.06, .036], [-.25, .06, -.07, .045], [-.05, .085, -.08, .06], [.05, .08, -.07, .06]]);
  const HIND_LO = limb([[-.47, .03, -.03, .028], [-.4, .03, -.033, .027], [-.2, .03, -.035, .026], [0, .035, -.05, .032], [.05, .03, -.04, .03]]);
  function frontLeg(s) {
    const a = G(body, s * .19, -.16, .55);
    M(FORE_UP, fur, a);
    const b = G(a, 0, -.52, 0);
    M(FORE_LO, furDark, b);
    const c = G(b, 0, -.65, 0);
    M(new THREE.CylinderGeometry(.035, .042, .08, 10), furDark, c, 0, -.03, 0);
    M(new THREE.CylinderGeometry(.04, .056, .07, 10), hoofMat, c, 0, -.095, .01);
    return { front: true, side: s, a, b, c, la: .52, lb: .65, attach: V3(0, -.16, .55), home: .6, prevPsi: 0 };
  }
  function hindLeg(s) {
    const a = G(body, s * .19, -.02, -.6);
    M(HIND_UP, fur, a);
    const b = G(a, 0, -.48, 0);
    M(HIND_MID, fur, b);
    const c = G(b, 0, -.5, 0);
    M(HIND_LO, furDark, c);
    const d = G(c, 0, -.44, 0);
    M(new THREE.CylinderGeometry(.035, .042, .08, 10), furDark, d, 0, -.03, 0);
    M(new THREE.CylinderGeometry(.04, .056, .07, 10), hoofMat, d, 0, -.095, .01);
    return { front: false, side: s, a, b, c, d, la: .48, lb: .5, attach: V3(0, -.02, -.6), home: -.64, prevPsi: 0 };
  }
  // lateral-sequence walk: LH, LF, RH, RF land a quarter-cycle apart
  const LH = hindLeg(-1), LF = frontLeg(-1), RH = hindLeg(1), RF = frontLeg(1);
  LH.offset = 0; LF.offset = .75; RH.offset = .5; RF.offset = .25;
  legs.push(LH, LF, RH, RF);

  return { root, pivot, body, torso, chest, rump, tailG, neckYaw, neck, head, ears, antlers, antlerMat, antlerCenter, halo, light, legs, antlerPts, meshes: all };
}
