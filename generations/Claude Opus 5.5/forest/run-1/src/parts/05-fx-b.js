// ───────────────────────────── fx (2): hoofprints, shockwave, mist, moonbeams, breath, embers ─────────────────────────────
function createHoofprints(scene) {
  const N = 56;
  const g = new THREE.PlaneGeometry(1.5, 1.5); g.rotateX(-Math.PI / 2);
  const birth = new Float32Array(N).fill(-1e6);
  g.setAttribute('aBirth', new THREE.InstancedBufferAttribute(birth, 1));
  const mat = new THREE.ShaderMaterial({
    uniforms: { uW: U.uW },
    transparent: true, depthWrite: false, blending: THREE.AdditiveBlending,
    polygonOffset: true, polygonOffsetFactor: -2,
    vertexShader: /* glsl */`
      uniform float uW; attribute float aBirth; varying vec2 vUv; varying float vAge;
      void main(){ vUv = uv; vAge = uW - aBirth; gl_Position = projectionMatrix*modelViewMatrix*instanceMatrix*vec4(position,1.); }`,
    fragmentShader: /* glsl */`
      varying vec2 vUv; varying float vAge;
      void main(){
        if (vAge < 0.) discard;
        float r = length(vUv-.5)*2.;
        float rr = .18 + min(vAge,4.)*.2;
        float rq = (r-rr)*10.; float ring = exp(-rq*rq);
        float core = exp(-r*r*30.)*1.4 + exp(-r*r*6.)*.25;
        float a = exp(-vAge*.5);
        gl_FragColor = vec4(vec3(.35,.9,1.)*(ring*.9 + core)*a*1.4, 1.);
      }`
  });
  const mesh = new THREE.InstancedMesh(g, mat, N);
  const m = new THREE.Matrix4();
  for (let i = 0; i < N; i++) mesh.setMatrixAt(i, m.makeTranslation(0, -999, 0));
  mesh.frustumCulled = false;
  scene.add(mesh);
  let next = 0;
  return {
    add(p, W) {
      mesh.setMatrixAt(next, m.makeTranslation(p.x, groundH(p.x, p.z) + .04, p.z));
      birth[next] = W; next = (next + 1) % N;
      mesh.instanceMatrix.needsUpdate = true; g.attributes.aBirth.needsUpdate = true;
    },
    reset() { birth.fill(-1e6); g.attributes.aBirth.needsUpdate = true; }
  };
}

function createShockwave(scene) {
  const u = { uR: { value: 0 }, uI: { value: 0 } };
  const ringMat = new THREE.ShaderMaterial({
    uniforms: { ...U, ...u }, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending,
    vertexShader: `varying vec3 vWP; void main(){ vWP = (modelMatrix*vec4(position,1.)).xyz; gl_Position = projectionMatrix*viewMatrix*vec4(vWP,1.); }`,
    fragmentShader: GLSL_COMMON + /* glsl */`
      uniform float uR; uniform float uI; varying vec3 vWP;
      void main(){
        vec2 q = vWP.xz - uWaveC; float d = length(q); float x = d - uR;
        float streak = .55 + .45*vn(vec2(atan(q.y,q.x)*18., d*.4 - uW*2.));
        float ring = exp(-x*x*.8)*streak;
        float inner = x < 0. ? exp(x*.35)*.07 : 0.;
        gl_FragColor = vec4(vec3(.45,.92,1.)*(ring*2.2 + inner)*uI, 1.);
      }`
  });
  const ring = new THREE.Mesh(new THREE.PlaneGeometry(2, 2).rotateX(-Math.PI / 2), ringMat);
  ring.position.set(0, .12, 1); ring.frustumCulled = false; scene.add(ring);

  const wallMat = new THREE.ShaderMaterial({
    uniforms: { ...U, uI: { value: 0 } }, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide,
    vertexShader: `varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix*modelViewMatrix*vec4(position,1.); }`,
    fragmentShader: GLSL_COMMON + /* glsl */`
      uniform float uI; varying vec2 vUv;
      void main(){
        float n = vn(vec2(vUv.x*90., vUv.y*2.5 - uW*1.5));
        float a = pow(max(1.-vUv.y, 0.), 2.6) * (.45 + .55*n);
        gl_FragColor = vec4(vec3(.5,.9,1.)*a*uI*1.4, 1.);
      }`
  });
  const wall = new THREE.Mesh(new THREE.CylinderGeometry(1, 1, 1, 160, 1, true).translate(0, .5, 0), wallMat);
  wall.position.set(0, 0, 1); wall.frustumCulled = false; scene.add(wall);

  const flash = new THREE.Sprite(new THREE.SpriteMaterial({ map: makeSoftTexture(128), color: 0xbff2ff, blending: THREE.AdditiveBlending, depthWrite: false, transparent: true }));
  flash.visible = false; scene.add(flash);

  return {
    update(R, I, flashPos, flashI) {
      u.uR.value = R; u.uI.value = I;
      const vis = I > .002 && R > 0 && R < 60;
      ring.visible = vis; wall.visible = vis;
      ring.scale.setScalar(R + 8);
      wall.scale.set(Math.max(R, .01), lerp(.4, 7, Math.exp(-R * .06)), Math.max(R, .01));
      wallMat.uniforms.uI.value = I * .3 * (1 - sstep(2.5, 5.5, R));
      flash.visible = flashI > .001;
      flash.position.copy(flashPos);
      flash.scale.setScalar(2 + flashI * 9);
      flash.material.color.setRGB(.75, .95, 1).multiplyScalar(flashI * 4);
    }
  };
}

function createMist(scene) {
  const rng = mulberry32(33);
  const N = 190;
  const g = new THREE.PlaneGeometry(1, 1);
  const seeds = new Float32Array(N);
  const mat = new THREE.ShaderMaterial({
    uniforms: { ...U }, transparent: true, depthWrite: false,
    vertexShader: GLSL_COMMON + /* glsl */`
      attribute float aSeed; varying vec2 vUv; varying float vSeed; varying vec3 vC; varying float vFade;
      void main(){
        vec3 c = (modelMatrix*instanceMatrix*vec4(0.,0.,0.,1.)).xyz;
        float s = length(instanceMatrix[0].xyz);
        c.x += sin(uW*.05 + aSeed*10.)*2.5; c.z += cos(uW*.04 + aSeed*7.)*2.5;
        vec3 camR = vec3(viewMatrix[0][0], viewMatrix[1][0], viewMatrix[2][0]);
        vec3 camU = vec3(viewMatrix[0][1], viewMatrix[1][1], viewMatrix[2][1]);
        vec3 wp = c + (camR*position.x + camU*position.y*.5)*s;
        vec4 mv = viewMatrix*vec4(wp,1.);
        gl_Position = projectionMatrix*mv;
        vUv = uv; vSeed = aSeed;
        float d = -mv.z;
        vFade = smoothstep(2.,9.,d)*exp(-d*.01);
        vC = vec3(.2,.27,.42)*(.45+.55*uReveal) + vec3(.2,.75,1.)*antlerLight(c, 10.)*.8
           + vec3(.08,.5,.55)*waveLit(c.xz)*.2 + vec3(.5,.95,1.)*waveEdge(c.xz)*.22;
      }`,
    fragmentShader: GLSL_COMMON + /* glsl */`
      varying vec2 vUv; varying float vSeed; varying vec3 vC; varying float vFade;
      void main(){
        vec2 q = vUv-.5; float r = length(q)*2.;
        float n = fbmS(vUv*2.6 + vSeed*13. + vec2(uW*.025, 0.));
        float a = smoothstep(1.,.15,r)*smoothstep(.28,.75,n)*vFade*.2;
        gl_FragColor = vec4(vC, a);
      }`
  });
  const mesh = new THREE.InstancedMesh(g, mat, N);
  const d = new THREE.Object3D();
  for (let i = 0; i < N; i++) {
    let x, z;
    if (i < 80) { const a = rng() * 6.3, r = Math.sqrt(rng()) * (CLEAR_R + 8); x = Math.cos(a) * r; z = Math.sin(a) * r; }
    else if (i < 150) { const p = pathCurve.getPointAt(rng()); x = p.x + (rng() - .5) * 22; z = p.z + (rng() - .5) * 22; }
    else { x = (rng() - .5) * 160; z = (rng() - .5) * 160; }
    const s = 7 + rng() * 10;
    d.position.set(x, groundH(x, z) + .6 + rng() * 1.6, z);
    d.scale.setScalar(s); d.updateMatrix(); mesh.setMatrixAt(i, d.matrix);
    seeds[i] = rng();
  }
  g.setAttribute('aSeed', new THREE.InstancedBufferAttribute(seeds, 1));
  mesh.frustumCulled = false; mesh.renderOrder = 2;
  scene.add(mesh);
}

function createMoonbeams(scene) {
  const rng = mulberry32(41);
  const dir = V3(MOON_DIR.x, .42, MOON_DIR.z).normalize();
  const parts = [];
  const up = V3(0, 1, 0);
  const q = new THREE.Quaternion().setFromUnitVectors(up, dir);
  for (let i = 0; i < 16; i++) {
    const inClearing = i < 11;
    const tx = inClearing ? (rng() - .5) * 22 : (rng() - .5) * 18 + 2;
    const tz = inClearing ? (rng() - .5) * 18 + 2 : 12 + rng() * 32;
    const len = 46, r0 = .5 + rng() * 1.2, r1 = r0 * (1.6 + rng());
    const c = new THREE.CylinderGeometry(r1, r0, len, 14, 1, true);
    c.translate(0, len / 2, 0);
    c.applyQuaternion(q);
    c.translate(tx, groundH(tx, tz) - 1, tz);
    const a = new Float32Array(c.attributes.position.count).fill(inClearing ? 1 : .35 + rng() * .3);
    c.setAttribute('aI', new THREE.BufferAttribute(a, 1));
    parts.push(c);
  }
  const geo = mergeGeometries(parts);
  const mat = new THREE.ShaderMaterial({
    uniforms: { ...U }, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide,
    vertexShader: /* glsl */`
      attribute float aI; varying float vI; varying vec2 vUv; varying vec3 vN; varying vec3 vV;
      void main(){ vI = aI; vUv = uv; vec4 wp = modelMatrix*vec4(position,1.);
        vN = normalize(mat3(modelMatrix)*normal); vV = normalize(cameraPosition - wp.xyz);
        gl_Position = projectionMatrix*viewMatrix*wp; }`,
    fragmentShader: GLSL_COMMON + /* glsl */`
      varying float vI; varying vec2 vUv; varying vec3 vN; varying vec3 vV;
      void main(){
        float edge = pow(abs(dot(normalize(vN), normalize(vV))), 2.2);
        float along = smoothstep(0.,.08,vUv.y)*smoothstep(1.,.35,vUv.y);
        float dust = .75 + .25*vn(vec2(vUv.x*6., vUv.y*10. - uW*.3));
        float k = (.003 + uReveal*.07) * vI;
        gl_FragColor = vec4(vec3(.6,.75,1.)*edge*along*dust*k, 1.);
      }`
  });
  const mesh = new THREE.Mesh(geo, mat);
  mesh.frustumCulled = false; mesh.renderOrder = 3;
  scene.add(mesh);
}

function createBreath(scene) {
  const PER = 26, PUFFS = 4, N = PER * PUFFS;
  const rng = mulberry32(61);
  const rnd = Array.from({ length: N }, () => [rng() - .5, rng() - .5, rng() - .5, rng()]);
  const pos = new Float32Array(N * 3), alpha = new Float32Array(N), size = new Float32Array(N);
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  g.setAttribute('aA', new THREE.BufferAttribute(alpha, 1));
  g.setAttribute('aS', new THREE.BufferAttribute(size, 1));
  const mat = new THREE.ShaderMaterial({
    uniforms: { uPS: U.uPS }, transparent: true, depthWrite: false,
    vertexShader: `uniform float uPS; attribute float aA; attribute float aS; varying float vA;
      void main(){ vec4 mv = modelViewMatrix*vec4(position,1.); gl_Position = projectionMatrix*mv; gl_PointSize = aS*uPS/-mv.z; vA = aA; }`,
    fragmentShader: `varying float vA; void main(){ float r = length(gl_PointCoord-.5)*2.; float a = smoothstep(1.,0.,r); gl_FragColor = vec4(vec3(.62,.8,1.), a*a*vA); }`
  });
  const pts = new THREE.Points(g, mat); pts.frustumCulled = false; scene.add(pts);
  const puffs = [];
  return {
    update(W, events, nose, dir) {
      for (let k = 0; k < events.length && k < PUFFS; k++) {
        if (!puffs[k] || puffs[k].W0 !== events[k]) puffs[k] = { W0: events[k], p: null, d: null };
        if (W >= events[k] && !puffs[k].p) { puffs[k].p = nose.clone(); puffs[k].d = dir.clone(); }
        if (W < events[k]) puffs[k].p = null;
      }
      for (let i = 0; i < N; i++) {
        const k = (i / PER) | 0, pf = puffs[k], r = rnd[i];
        const t = pf && pf.p ? W - pf.W0 - r[3] * .35 : -1;
        if (t < 0 || t > 2.6) { alpha[i] = 0; continue; }
        const sp = .55 * (1 - Math.exp(-t * 2.2));
        pos[i * 3] = pf.p.x + pf.d.x * sp + r[0] * t * .35;
        pos[i * 3 + 1] = pf.p.y + pf.d.y * sp + r[1] * t * .2 + t * .1;
        pos[i * 3 + 2] = pf.p.z + pf.d.z * sp + r[2] * t * .35;
        alpha[i] = .2 * sstep(0, .15, t) * (1 - t / 2.6);
        size[i] = .07 + t * .22;
      }
      g.attributes.position.needsUpdate = g.attributes.aA.needsUpdate = g.attributes.aS.needsUpdate = true;
    }
  };
}

function createEmbers(scene) {
  const N = 220;
  const rng = mulberry32(71);
  const P = new Float32Array(N * 3), B = new Float32Array(N);
  const st = Array.from({ length: N }, () => ({ born: -1e9, life: 1, p: V3(), v: V3() }));
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.BufferAttribute(P, 3));
  g.setAttribute('aB', new THREE.BufferAttribute(B, 1));
  const mat = new THREE.ShaderMaterial({
    uniforms: { uPS: U.uPS }, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending,
    vertexShader: `uniform float uPS; attribute float aB; varying float vB;
      void main(){ vec4 mv = modelViewMatrix*vec4(position,1.); gl_Position = projectionMatrix*mv; gl_PointSize = clamp(.035*uPS/-mv.z, 1., 22.); vB = aB; }`,
    fragmentShader: `varying float vB; void main(){ float r = length(gl_PointCoord-.5)*2.; float a = exp(-r*r*7.); gl_FragColor = vec4(vec3(.65,.95,1.)*a*vB*2.5, 1.); }`
  });
  const pts = new THREE.Points(g, mat); pts.frustumCulled = false; scene.add(pts);
  let lastW = 0;
  return {
    update(W, stag, glow) {
      if (W < lastW) st.forEach(s => s.born = -1e9);
      lastW = W;
      for (let i = 0; i < N; i++) {
        const s = st[i];
        let t = W - s.born;
        if (t > s.life || t < 0) {
          if (rng() < .08 * Math.min(1.5, glow)) {
            stag.sampleAntlerPoint(s.p);
            s.v.set((rng() - .5) * .18, .18 + rng() * .35, (rng() - .5) * .18);
            s.born = W; s.life = 1.2 + rng() * 2.2; t = 0;
          } else { B[i] = 0; P[i * 3 + 1] = -999; continue; }
        }
        P[i * 3] = s.p.x + s.v.x * t + Math.sin(t * 3 + i) * .03;
        P[i * 3 + 1] = s.p.y + s.v.y * t;
        P[i * 3 + 2] = s.p.z + s.v.z * t + Math.cos(t * 3 + i) * .03;
        B[i] = Math.sin(Math.PI * t / s.life) * Math.min(glow, 3) * .6;
      }
      g.attributes.position.needsUpdate = g.attributes.aB.needsUpdate = true;
    }
  };
}
