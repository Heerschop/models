// ───────────────────────────── fx (1): fireflies, falling petals ─────────────────────────────
U.uPS = { value: 600 };   // point-size scale: drawing-buffer height / (2·tan(fov/2))

function createFireflies(scene) {
  const rng = mulberry32(5);
  const N = 760;
  const home = new Float32Array(N * 3), seed = new Float32Array(N * 4), gatherer = new Uint8Array(N);
  for (let i = 0; i < N; i++) {
    let x, z;
    if (i < N * .55) { const a = rng() * 6.3, r = Math.sqrt(rng()) * 34; x = Math.cos(a) * r; z = Math.sin(a) * r; }
    else { const t = rng(); const p = pathCurve.getPointAt(t); x = p.x + (rng() - .5) * 26; z = p.z + (rng() - .5) * 26; }
    const y = groundH(x, z) + .5 + Math.pow(rng(), 1.6) * 6;
    home.set([x, y, z], i * 3);
    for (let k = 0; k < 4; k++) seed[i * 4 + k] = rng();
    gatherer[i] = Math.hypot(x, z) < 36 && rng() < .82 ? 1 : 0;
  }
  const pos = new Float32Array(N * 3), bright = new Float32Array(N), mix = new Float32Array(N);
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.BufferAttribute(pos, 3).setUsage(THREE.DynamicDrawUsage));
  g.setAttribute('aB', new THREE.BufferAttribute(bright, 1).setUsage(THREE.DynamicDrawUsage));
  g.setAttribute('aM', new THREE.BufferAttribute(mix, 1).setUsage(THREE.DynamicDrawUsage));
  const mat = new THREE.ShaderMaterial({
    uniforms: { uPS: U.uPS },
    transparent: true, depthWrite: false, blending: THREE.AdditiveBlending,
    vertexShader: /* glsl */`
      uniform float uPS; attribute float aB; attribute float aM; varying float vB; varying float vM;
      void main(){
        vec4 mv = modelViewMatrix*vec4(position,1.); gl_Position = projectionMatrix*mv;
        float d = -mv.z;
        gl_PointSize = clamp((.07 + aB*.07)*uPS/d, 1.2, 60.);
        vB = aB*exp(-d*.011)*smoothstep(.3,1.5,d); vM = aM;
      }`,
    fragmentShader: /* glsl */`
      varying float vB; varying float vM;
      void main(){
        float r = length(gl_PointCoord-.5)*2.;
        float a = exp(-r*r*4.5)*.6 + exp(-r*r*36.);
        vec3 c = mix(vec3(1.,.8,.42), vec3(.62,.93,1.), vM);
        gl_FragColor = vec4(c*a*vB*2.6, 1.);
      }`
  });
  const pts = new THREE.Points(g, mat);
  pts.frustumCulled = false;
  scene.add(pts);

  const ax = V3();
  function update(W, antler, gather, burstT) {
    ax.copy(antler);
    for (let i = 0; i < N; i++) {
      const s0 = seed[i * 4], s1 = seed[i * 4 + 1], s2 = seed[i * 4 + 2], s3 = seed[i * 4 + 3];
      let x = home[i * 3] + Math.sin(W * .31 * (1 + s0) + s1 * 6.28) * 1.6 + Math.sin(W * .73 + s2 * 9) * .4;
      let y = home[i * 3 + 1] + Math.sin(W * .5 * (1 + s1) + s3 * 6.28) * .6;
      let z = home[i * 3 + 2] + Math.cos(W * .27 * (1 + s2) + s0 * 6.28) * 1.6;
      let b = Math.pow(.5 + .5 * Math.sin(W * (1.3 + s2 * 2.2) + s3 * 40), 4) * .85 + .12;
      let m = s3 < .15 ? .7 : 0;
      if (gatherer[i]) {
        if (burstT < 0 && gather > 0) {
          const gg = easeIn(clamp((gather - s0 * .45) / .55));
          const ang = W * (2.4 + s1 * 2) + s1 * 6.28, rad = .25 + (1 - gg) * 1.6;
          const tx = ax.x + Math.cos(ang) * rad, ty = ax.y + Math.sin(W * 3 + s2 * 6) * .3 * (1 - gg) + (s3 - .5) * .4, tz = ax.z + Math.sin(ang) * rad;
          x = lerp(x, tx, gg); y = lerp(y, ty, gg); z = lerp(z, tz, gg);
          // brighten on the way in, then dissolve into the antlers' own light (hundreds stacked would blow out)
          b = lerp(b, 1, sstep(0, .3, gg)) * (1 - sstep(.45, .95, gg) * .96); m = lerp(m, 1, gg);
        } else if (burstT >= 0) {
          const t = burstT, k = 1 - Math.exp(-t * 1.25);
          const ang = s1 * 6.28 + t * (.22 + s2 * .3) + k * 2.5;
          const R = (2.5 + s0 * 17) * k;
          x = ax.x + Math.cos(ang) * R;
          z = ax.z + Math.sin(ang) * R;
          y = ax.y + k * (s3 * 4 - .5) + t * (.25 + s2 * 1.7);
          b = (.55 + .45 * Math.sin(W * 2 + s0 * 30) * Math.sin(W * 2 + s0 * 30)) * sstep(.25, 2.2, R) * (1 + 1.2 * Math.exp(-t * 1.5));
          m = .55 + .45 * s2;
        }
      }
      pos[i * 3] = x; pos[i * 3 + 1] = y; pos[i * 3 + 2] = z; bright[i] = b; mix[i] = m;
    }
    g.attributes.position.needsUpdate = true; g.attributes.aB.needsUpdate = true; g.attributes.aM.needsUpdate = true;
  }
  return { update };
}

// Petals drifting from the ancient tree once it blooms (all on the GPU: a pure function of world time).
function createPetals(scene, tree) {
  const rng = mulberry32(17);
  const N = 900;
  const A = new Float32Array(N * 4), S = new Float32Array(N * 3), P = new Float32Array(N * 3);
  const pal = [0xffa7ea, 0xe2b7ff, 0xffe2f6, 0xb8e9ff].map(h => new THREE.Color(h));
  for (let i = 0; i < N; i++) {
    const a = rng() * 6.3, r = Math.sqrt(rng()) * 8;
    A.set([Math.cos(a) * r, Math.sin(a) * r - 1, 6 + rng() * 9, .45 + rng() * .5], i * 4);
    const c = pal[(rng() * pal.length) | 0];
    S.set([rng(), .5 + rng() * .8, c.r * 10 + c.g], i * 3);  // phase, size, packed colour (decoded below)
    P[i * 3] = c.r; P[i * 3 + 1] = c.g; P[i * 3 + 2] = c.b;
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.BufferAttribute(new Float32Array(N * 3), 3));
  g.setAttribute('aP', new THREE.BufferAttribute(A, 4));
  g.setAttribute('aS', new THREE.BufferAttribute(S, 3));
  g.setAttribute('aC', new THREE.BufferAttribute(P, 3));
  const u = { uStartW: { value: 1e9 }, uCenter: { value: tree.base.clone() } };
  const mat = new THREE.ShaderMaterial({
    uniforms: { ...U, ...u },
    transparent: true, depthWrite: false, blending: THREE.AdditiveBlending,
    vertexShader: /* glsl */`
      uniform float uW; uniform float uStartW; uniform vec3 uCenter; uniform float uPS;
      attribute vec4 aP; attribute vec3 aS; attribute vec3 aC;
      varying vec3 vC; varying float vA; varying float vSpin;
      void main(){
        float age = uW - uStartW;
        float H = aP.z + .3;
        float fall = mod(max(age,0.)*aP.w + aS.x*H, H);
        float tt = fall/aP.w;
        vec3 p = uCenter + vec3(aP.x, aP.z - fall, aP.y);
        p.x += sin(uW*1.1 + aS.x*20.)*.6 + tt*.12;
        p.z += tt*.85 + cos(uW*.8 + aS.x*13.)*.45;
        vec4 mv = modelViewMatrix*vec4(p,1.); gl_Position = projectionMatrix*mv;
        float d = -mv.z;
        gl_PointSize = clamp(.085*aS.y*uPS/d, 1., 40.);
        vA = smoothstep(0.,2.5, age - aS.x*5.) * smoothstep(H, H-.8, fall) * smoothstep(.4,1.5,d) * exp(-d*.01);
        vC = aC; vSpin = uW*(1.5+aS.x*3.) + aS.x*30.;
      }`,
    fragmentShader: /* glsl */`
      varying vec3 vC; varying float vA; varying float vSpin;
      void main(){
        vec2 q = gl_PointCoord-.5;
        float c = cos(vSpin), s = sin(vSpin);
        q = mat2(c,-s,s,c)*q; q.y *= 1.9 + .9*sin(vSpin*.7);
        float a = smoothstep(.5,.15,length(q));
        gl_FragColor = vec4(vC*a*vA*1.5, 1.);
      }`
  });
  const pts = new THREE.Points(g, mat);
  pts.frustumCulled = false;
  scene.add(pts);
  return { u };
}
