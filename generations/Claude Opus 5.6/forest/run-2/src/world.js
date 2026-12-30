/* ───────────────────────────────────────────────────────────────────────────
   world.js: the forest, the lake, the sky and the drowned moon.

   Layout (metres): the lake is centred on the origin, water at y = 0. The
   stag's trail runs along +x at z ≈ 4, from the deep forest (x = -170) to the
   western shore (x ≈ -46) and out across the water.
   ─────────────────────────────────────────────────────────────────────────── */

const TRAIL_Z = 4, LOG_X = -74;
const trailZ = x => TRAIL_Z + (Math.sin(x * 0.055) * 1.9 + Math.sin(x * 0.021 + 1) * 1.5) * sstep(-52, -80, x);
const trailAt = s => ({ x: s, z: trailZ(s), yaw: -Math.atan2(trailZ(s + 0.2) - trailZ(s - 0.2), 0.4) });
const shoreR = a => 46 + 3.2 * Math.sin(a * 2 + 0.6) + 2.0 * Math.sin(a * 5 + 1.3) + 1.1 * Math.sin(a * 9);
const shoreDist = (x, z) => Math.hypot(x, z) - shoreR(Math.atan2(z, x));    // > 0 on land

function landHeight(x, z) {
  const d = shoreDist(x, z), n = fbm2(x * 0.035 + 11, z * 0.035 + 4, 4), m = fbm2(x * 0.22, z * 0.22 + 30, 3);
  if (d < 0) return -Math.min(3, -d * 0.16) - 0.04;
  const off = x < -40 ? Math.abs(z - trailZ(x)) : 30, wild = sstep(5, 15, off);
  let h = 0.55 * (1 - Math.exp(-d / 5)) + 1.0 * (1 - Math.exp(-d / 26));
  h += n * 2.6 * sstep(4, 26, d) * lerp(0.30, 1, wild) + m * 0.36 * sstep(1, 8, d) * lerp(0.16, 1, wild);
  h += sstep(20, 70, d) * 2.2 * sstep(14, 46, off);                      // the forest floor climbs away from the trail
  return h;
}
const footHeight = (x, z) => Math.max(landHeight(x, z), 0);              // the stag walks on water

/* ── Ground ──────────────────────────────────────────────────────────────── */
function gridLines(from, to, dense) {
  const out = [from]; let x = from;
  while (x < to) { x += dense(x); out.push(Math.min(x, to)); }
  return out;
}
function buildGround() {
  const xs = gridLines(-190, 112, x => (x < -40 ? 0.62 : 1.7)), zs = gridLines(-112, 112, z => (Math.abs(z - 6) < 16 ? 0.52 : 1.9));
  const nx = xs.length, nz = zs.length, p = new Float32Array(nx * nz * 3), idx = [];
  for (let j = 0; j < nz; j++) for (let i = 0; i < nx; i++) { const k = (j * nx + i) * 3; p[k] = xs[i]; p[k + 1] = landHeight(xs[i], zs[j]); p[k + 2] = zs[j]; }
  for (let j = 0; j < nz - 1; j++) for (let i = 0; i < nx - 1; i++) {
    const a = j * nx + i;
    if (Math.max(p[a * 3 + 1], p[(a + nx + 1) * 3 + 1]) < -1.2) continue;
    idx.push(a, a + nx, a + 1, a + 1, a + nx, a + nx + 1);
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.BufferAttribute(p, 3)); g.setIndex(idx); g.computeVertexNormals();
  const m = new THREE.Mesh(g, filmMaterial({
    defines: { BODY_SHADOW: 1 },
    vs: `varying vec3 vW,vN; void main(){ vW=position; vN=normal; gl_Position=projectionMatrix*viewMatrix*vec4(position,1.); }`,
    fs: /* glsl */`
    varying vec3 vW,vN;
    float h(vec2 p){ return texture2D(uNoise,p*.37).r*.6+texture2D(uNoise,p*1.9).b*.28+texture2D(uNoise,p*5.3).g*.10; }
    void main(){
      vec2 p=vW.xz; vec3 V=normalize(cameraPosition-vW); float dist=length(cameraPosition-vW);
      float e=.03+dist*.0012, k=.34*smoothstep(60.,6.,dist)/e, a=h(p);
      vec3 N=normalize(vN+vec3(a-h(p+vec2(e,0.)),0.,a-h(p+vec2(0.,e)))*k);
      float big=texture2D(uNoise,p*.045).r, moss=smoothstep(.40,.62,big+(a-.5)*.5), leaf=texture2D(uNoise,p*2.7+.3).a;
      vec3 soil=vec3(.050,.040,.034)*(.6+a), litter=mix(vec3(.085,.055,.036),vec3(.050,.052,.045),leaf);
      vec3 green=mix(vec3(.030,.062,.038),vec3(.060,.105,.052),texture2D(uNoise,p*1.3).b);
      vec3 alb=mix(mix(soil,litter,smoothstep(.45,.7,a)),green,moss);
      float wet=smoothstep(.55,.05,vW.y); alb*=mix(1.,.45,wet);
      alb*=.55+.75*smoothstep(.25,.7,a);
      vec3 c=lit(vW,N,V,alb,.12,0.,mix(.035,.30,wet)*(.3+a),mix(18.,70.,wet));
      // hoof light, and later the waking of the moss
      vec2 g=hoofGlow(vW); float vein=smoothstep(.60,.92,texture2D(uNoise,p*.55).g)*.8+smoothstep(.62,.8,texture2D(uNoise,p*2.4).b)*.5;
      c+=vec3(.42,.80,.92)*g.x*(.10+.75*vein)*.55;
      float fr, w=wakeAt(vW,fr);
      c+=vec3(.16,.62,.66)*vein*(w*.055*(.6+.4*sin(uTime*.9+big*20.))+fr*.7);
      gl_FragColor=vec4(applyFog(c,vW),1.);
    }` }));
  return m;
}

/* ── Trees ───────────────────────────────────────────────────────────────── */
/* aX on wood: x = how much of a branch it is, y = height above ground (m), z = seed */
function buildTreeVariant(seed, { R, H, near }) {
  const r = makeRng(seed), wood = new MeshBuilder(), tips = [], seg = near ? 22 : 8, rows = near ? 34 : 9, V = (x, y, z) => new THREE.Vector3(x, y, z);
  const lobes = 4 + (r() * 3 | 0), lp = r() * TAU, twist = r.range(-0.12, 0.12), lean = r.range(-0.03, 0.03), leanB = r.range(-0.03, 0.03), ph = r() * 9;
  const axis = y => V(Math.sin(y * 0.21 + ph) * 0.16 * Math.min(y * 0.25, 1) + lean * y, y, Math.cos(y * 0.17 + ph) * 0.16 * Math.min(y * 0.25, 1) + leanB * y);
  const rad = y => R * (0.34 + 0.66 * Math.pow(1 - clamp(y / H), 0.85));
  const pts = [], rs = [];
  for (let k = 0; k <= rows; k++) { const y = -0.5 + (H + 0.5) * Math.pow(k / rows, 1.7); pts.push(axis(Math.max(y, 0)).setY(y)); rs.push(rad(Math.max(y, 0))); }
  // buttressed roots that melt into a fluted trunk
  const shape = (a, t) => {
    const y = -0.5 + (H + 0.5) * Math.pow(t, 1.7), l = Math.pow(0.5 + 0.5 * Math.cos(a * lobes + lp + y * twist * 6), 1.6);
    const l2 = 0.5 + 0.5 * Math.cos(a * (lobes * 2 + 1) - lp * 2 + y * 0.5);
    return 1 + Math.exp(-Math.max(y, 0) / 0.62) * (0.18 + 1.35 * l) + Math.exp(-Math.max(y, 0) / 3.4) * 0.22 * l + (near ? 0.045 * l2 : 0);
  };
  wood.tube(pts, rs, seg, { shape, uvU: Math.max(2, Math.round(R * 6)), uvV: 0.33, cap: false, extra: (t, k) => [0, Math.max(pts[k].y, 0), 0, 0] });
  // limbs arch up and out, then divide
  const limb = (from, dir, len, rad0, depth) => {
    const n = near ? (depth ? 6 : 9) : 4, p = from.clone(), d = dir.clone().normalize(), line = [p.clone()], w = V(r.range(-1, 1), r.range(-0.2, 0.6), r.range(-1, 1)).multiplyScalar(0.55);
    for (let i = 0; i < n; i++) {
      d.addScaledVector(w, 1 / n).add(V(r.range(-0.16, 0.16), (depth ? 0.06 : 0.10) - i * 0.022, r.range(-0.16, 0.16))).normalize();
      p.addScaledVector(d, len / n); line.push(p.clone());
    }
    wood.tube(line, line.map((_, i) => lerp(rad0, rad0 * 0.32, i / n)), near ? [8, 5, 4][depth] : 4, { uvU: 1, uvV: 0.5, extra: () => [0.5 + depth * 0.25, 6, 0, 0], cap: false });
    if (depth < 2) {
      const kids = depth ? 2 : 3;
      for (let i = 0; i < kids; i++) {
        const at = Math.min(n, Math.round(n * lerp(0.45, 1, (i + 1) / kids))), q = line[at], nd = d.clone().add(V(r.range(-0.9, 0.9), r.range(-0.15, 0.55), r.range(-0.9, 0.9))).normalize();
        limb(q, nd, len * r.range(0.45, 0.65), rad0 * 0.42, depth + 1);
      }
    }
    for (let i = Math.ceil(n * (depth ? 0.3 : 0.6)); i <= n; i++) tips.push({ p: line[i], w: depth });
  };
  const limbs = 8, y0 = H * 0.34;
  for (let i = 0; i < limbs; i++) {
    const y = lerp(y0, H * 0.96, Math.pow(i / (limbs - 1), 0.85)), a = i * 2.4 + ph, up = lerp(0.35, 1.1, i / limbs);
    limb(axis(y), V(Math.cos(a), up, Math.sin(a)), lerp(H * 0.34, H * 0.16, i / limbs) * r.range(0.8, 1.15), rad(y) * 0.52, near ? 0 : 1);
  }
  if (near) for (let i = 0; i < 4; i++) { // broken stubs and bare twigs low on the trunk
    const y = r.range(1.6, y0), a = r() * TAU, L = r.range(0.5, 2.4), o = axis(y).add(V(Math.cos(a), 0, Math.sin(a)).multiplyScalar(rad(y) * 0.8));
    const line = [o.clone()], d = V(Math.cos(a), r.range(-0.1, 0.4), Math.sin(a));
    for (let k = 0; k < 6; k++) { d.add(V(r.range(-0.3, 0.3), r.range(-0.22, 0.2), r.range(-0.3, 0.3))).normalize(); o.addScaledVector(d, L / 6); line.push(o.clone()); }
    wood.tube(line, line.map((_, k) => lerp(0.07, 0.008, k / 6) * (0.6 + R * 0.5)), 5, { uvV: 0.5, extra: () => [1, y, 0, 0], cap: false });
  }
  // foliage: sprays of leaves, their normals bent into one soft crown
  const leaf = new MeshBuilder(), per = near ? 2 : 1, c0 = V(0, H * 0.72, 0);
  for (const { p } of tips) for (let k = 0; k < per; k++) {
    const s = (near ? r.range(0.75, 1.45) : r.range(1.6, 2.7)), q = p.clone().add(V(r.range(-0.7, 0.7), r.range(-0.4, 0.5), r.range(-0.7, 0.7)));
    const u = V(r.range(-1, 1), r.range(-0.35, 0.35), r.range(-1, 1)).normalize(), v = V(r.range(-0.5, 0.5), 1, r.range(-0.5, 0.5)).cross(u).normalize().cross(u).multiplyScalar(-1);
    const nn = q.clone().sub(c0).setY((q.y - c0.y) * 1.3).normalize(), cell = r() * 4 | 0, sd = r();
    const at = (a, b) => { const w = q.clone().addScaledVector(u, a * s).addScaledVector(v, b * s); return leaf.vert([w.x, w.y, w.z], [nn.x, nn.y, nn.z], ((cell % 2) + (a + 1) / 2) / 2, ((cell >> 1) + (b + 1) / 2) / 2, [sd, 0, 0, 0]); };
    leaf.quad(at(-1, -1), at(1, -1), at(1, 1), at(-1, 1));
  }
  // hanging blossom: asleep until the moon is free
  const vine = new MeshBuilder(), nv = near ? 74 : 22;
  for (let i = 0; i < nv; i++) {
    const { p } = tips[r() * tips.length | 0], L = r.range(1.6, 5.2) * (near ? 1 : 1.25), a = r() * TAU, w = near ? 0.095 : 0.19, q = p.clone().add(V(r.range(-0.6, 0.6), -0.1, r.range(-0.6, 0.6))), sd = r(), n = 5; let prev;
    if (q.y - L < 1.6) continue;
    for (let k = 0; k <= n; k++) {
      const y = q.y - (L * k) / n, dx = Math.cos(a) * w, dz = Math.sin(a) * w;
      const l = vine.vert([q.x - dx, y, q.z - dz], [-dz, 0, dx], 0, (L * k) / n, [sd, k / n, L, 0]), m = vine.vert([q.x + dx, y, q.z + dz], [-dz, 0, dx], 1, (L * k) / n, [sd, k / n, L, 0]);
      if (k) vine.quad(prev[0], l, m, prev[1]); prev = [l, m];
    }
  }
  return { wood: wood.build({ smooth: near }), leaf: leaf.build(), vine: vine.build(), R: R * 1.12 };
}

function leafTexture() { // a 2×2 atlas of leaf sprays: R = shade, G = vein light, A = cut-out
  return canvasTexture(1024, 1024, (g, W) => {
    const r = makeRng(21), h = W / 2; g.clearRect(0, 0, W, W);
    for (let c = 0; c < 4; c++) {
      g.save(); g.beginPath(); g.rect((c % 2) * h, (c >> 1) * h, h, h); g.clip(); g.translate((c % 2) * h + h / 2, (c >> 1) * h + h / 2);
      for (let b = 0; b < 9; b++) {
        const a0 = (b / 9) * TAU + r.range(-0.3, 0.3), L = r.range(0.5, 0.92) * h * 0.5; let x = 0, y = 0, a = a0;
        for (let k = 0; k < 9; k++) {
          const nx = x + Math.cos(a) * L / 9, ny = y + Math.sin(a) * L / 9;
          g.strokeStyle = 'rgb(60,20,0)'; g.lineWidth = 3.2 - k * 0.28; g.beginPath(); g.moveTo(x, y); g.lineTo(nx, ny); g.stroke(); x = nx; y = ny; a += r.range(-0.22, 0.22);
          for (const s of [-1, 1]) if (k > 0) {
            const la = a + s * r.range(0.5, 1.15), len = r.range(20, 36) * (1 - k * 0.03), wd = len * r.range(0.30, 0.42), sh = r.range(110, 255) | 0;
            g.save(); g.translate(x, y); g.rotate(la); g.fillStyle = `rgb(${sh},0,0)`; g.beginPath(); g.moveTo(0, 0); g.quadraticCurveTo(len * 0.4, -wd, len, 0); g.quadraticCurveTo(len * 0.4, wd, 0, 0); g.fill();
            g.strokeStyle = `rgb(${sh * 0.7 | 0},190,0)`; g.lineWidth = 1.3; g.beginPath(); g.moveTo(0, 0); g.lineTo(len * 0.9, 0); g.stroke(); g.restore();
          }
        }
      }
      g.restore();
    }
  });
}

const INST_VS = /* glsl */`
#ifdef USE_INSTANCING
  #define IM instanceMatrix
#else
  #define IM mat4(1.)
#endif
vec3 windAt(vec3 w){ return vec3(sin(uTime*.9+w.x*.31+w.z*.22)+.5*sin(uTime*2.1+w.x*.9),0.,cos(uTime*.8+w.z*.33+w.y*.2))*uWind; }
`;
class Forest {
  constructor(group, bark) {
    this.trunks = []; this.group = group;
    const leafTex = leafTexture();
    this.woodMat = filmMaterial({
      uniforms: { uBark: { value: bark } },
      vs: INST_VS + `attribute vec4 aX; varying vec3 vW,vN; varying vec2 vUv; varying vec4 vX;
      void main(){ vec4 w=IM*vec4(position,1.); w.xyz+=windAt(w.xyz)*aX.x*.03; vW=w.xyz; vN=mat3(IM)*normal; vUv=uv; vX=aX; gl_Position=projectionMatrix*viewMatrix*w; }`,
      fs: /* glsl */`
      varying vec3 vW,vN; varying vec2 vUv; varying vec4 vX; uniform sampler2D uBark;
      void main(){
        if(uClip>.5&&vW.y<0.) discard;
        vec3 V=normalize(cameraPosition-vW), n=normalize(vN); float dist=length(cameraPosition-vW);
        vec4 b=texture2D(uBark,vUv); vec3 T=normalize(vec3(-n.z,0.,n.x)+1e-4), B=cross(n,T); vec2 g=(b.yz-.5)*2.;
        vec3 N=normalize(n+(T*g.x+B*g.y)*1.5*smoothstep(70.,10.,dist));
        float big=texture2D(uNoise,vec2(vW.x+vW.z,vW.y*.7)*.10).r;
        float moss=smoothstep(.50,.66,big+N.y*.28+exp(-vX.y*.55)*.26-b.x*.12)*(1.-vX.x*.4);
        vec3 alb=mix(vec3(.050,.045,.045),vec3(.165,.150,.140),b.x*b.x); alb=mix(alb,mix(vec3(.026,.052,.032),vec3(.070,.115,.055),b.x),moss);
        alb*=.35+.85*b.x; alb*=mix(.55,1.,smoothstep(0.,1.1,vX.y));
        vec3 c=lit(vW,N,V,alb,.10,0.,.10*(1.-moss)*b.x,22.);
        float fr,w=wakeAt(vW,fr), crack=smoothstep(.55,.05,b.x)*smoothstep(.48,.62,texture2D(uNoise,vec2(vW.x+vW.z,vW.y)*.21).r);
        float climb=smoothstep(0.,1.,w*1.6-vX.y*.06);
        c+=vec3(.10,.55,.62)*crack*(climb*.10*(.6+.4*sin(uTime*1.1-vX.y*1.3+vW.x))*exp(-vX.y*.10)+fr*1.3*exp(-vX.y*.08));
        gl_FragColor=vec4(applyFog(c,vW),1.);
      }` });
    this.leafMat = filmMaterial({
      uniforms: { uLeaf: { value: leafTex } }, side: THREE.DoubleSide,
      vs: INST_VS + `attribute vec4 aX; varying vec3 vW,vN; varying vec2 vUv; varying float vSd;
      void main(){ vec4 w=IM*vec4(position,1.); w.xyz+=windAt(w.xyz+aX.x*9.)*.055; vW=w.xyz; vN=mat3(IM)*normal; vUv=uv; vSd=aX.x; gl_Position=projectionMatrix*viewMatrix*w; }`,
      fs: /* glsl */`
      varying vec3 vW,vN; varying vec2 vUv; varying float vSd; uniform sampler2D uLeaf;
      void main(){
        if(uClip>.5&&vW.y<0.) discard;
        vec4 t=texture2D(uLeaf,vUv); vec2 dx=fwidth(vUv)*1024.; float lod=max(0.,log2(max(dx.x,dx.y)));
        if(t.a*(1.+lod*.28)<.5) discard;
        vec3 V=normalize(cameraPosition-vW), N=normalize(vN);
        vec3 alb=mix(vec3(.022,.050,.040),vec3(.055,.098,.062),t.r)*(.55+.7*vSd);
        float fr,w=wakeAt(vW,fr);
        alb=mix(alb,alb*vec3(1.1,1.5,1.7)+vec3(.02,.03,.045)*t.r,w);
        vec3 c=lit(vW,N,V,alb,.45,.75,.05,10.);
        c+=vec3(.16,.60,.70)*(t.g*w*(.26+.12*sin(uTime*.7+vSd*30.))+fr*(.10+t.g*.7))*(.4+vSd);
        gl_FragColor=vec4(applyFog(c,vW),1.);
      }` });
    this.vineMat = filmMaterial({
      side: THREE.DoubleSide, transparent: true, depthWrite: false, blending: THREE.CustomBlending, blendSrc: THREE.OneFactor, blendDst: THREE.OneMinusSrcAlphaFactor,
      vs: INST_VS + `attribute vec4 aX; varying vec3 vW; varying vec2 vUv; varying vec4 vX;
      void main(){ vec4 w=IM*vec4(position,1.); w.xyz+=windAt(w.xyz)*aX.y*aX.y*.16; vW=w.xyz; vUv=uv; vX=aX; gl_Position=projectionMatrix*viewMatrix*w; }`,
      fs: /* glsl */`
      varying vec3 vW; varying vec2 vUv; varying vec4 vX;
      void main(){
        if(uClip>.5&&vW.y<0.) discard;
        float fr,w=wakeAt(vW,fr); vec2 q=vec2(vUv.x*2.-1.,vUv.y*7.); float id=floor(q.y), r=hash2(vec2(id,vX.x*91.));
        float open=smoothstep(0.,.25,w*1.35-vX.y*.9-.1*r), taper=1.-vX.y*.65;
        vec2 f=vec2(q.x-(r-.5)*.9*taper,(fract(q.y)-.5)*1.05); float d=length(f)/((.30+.35*r)*taper);
        float bud=smoothstep(1.,.35,d), core=smoothstep(.45,.0,d), stem=smoothstep(.14,.0,abs(q.x))*.5;
        vec3 tint=mix(vec3(.38,.86,1.),vec3(1.,.55,.82),step(.62,vX.x)); tint=mix(tint,vec3(1.,.93,.78),core*.7);
        float glow=open*(.55+.45*sin(uTime*1.2+id*1.7+vX.x*40.))*1.5+fr*2.6;
        vec3 c=lit(vW,vec3(0.,1.,0.),normalize(cameraPosition-vW),vec3(.06,.075,.07),.8,.5,0.,1.)*max(bud*.8,stem)+tint*glow*(bud*.55+core*1.3);
        float a=max(bud*.8,stem)*.85;
        gl_FragColor=vec4(applyFog(c/max(a,.05),vW)*a,a);
      }` });
    this.near = [[11, 0.62, 21], [12, 0.88, 25], [13, 0.46, 18], [14, 1.15, 27]].map(([s, R, H]) => buildTreeVariant(s, { R, H, near: true }));
    this.far = [[21, 0.55, 20], [22, 0.80, 24], [23, 0.45, 17]].map(([s, R, H]) => buildTreeVariant(s, { R, H, near: false }));
  }
  /* list: {x, z, v, s, a, near}. Instances are grouped in chunks so the camera can cull them. */
  plant(list) {
    const chunks = new Map(), M = new THREE.Matrix4(), Q = new THREE.Quaternion(), Y = new THREE.Vector3(0, 1, 0), P = new THREE.Vector3(), S = new THREE.Vector3();
    for (const t of list) {
      const key = `${t.near ? 'n' : 'f'}${t.v}_${Math.floor(t.x / (t.near ? 26 : 45))}_${Math.floor(t.z / (t.near ? 40 : 45))}`;
      (chunks.get(key) || chunks.set(key, []).get(key)).push(t);
      const V = (t.near ? this.near : this.far)[t.v]; this.trunks.push({ x: t.x, z: t.z, r: V.R * t.s });
    }
    for (const items of chunks.values()) {
      const V = (items[0].near ? this.near : this.far)[items[0].v];
      for (const [geo, mat, order] of [[V.wood, this.woodMat, 0], [V.leaf, this.leafMat, 1], [V.vine, this.vineMat, 5]]) {
        const m = new THREE.InstancedMesh(geo, mat, items.length);
        items.forEach((t, i) => m.setMatrixAt(i, M.compose(P.set(t.x, landHeight(t.x, t.z) - 0.12, t.z), Q.setFromAxisAngle(Y, t.a), S.set(t.s, t.s, t.s))));
        m.computeBoundingSphere(); m.renderOrder = order; m.layers.enable(1); m.matrixAutoUpdate = false; this.group.add(m);
      }
    }
  }
}
/* Poisson-ish scatter, clear of the trail, the lake and the camera tracks. */
function scatterTrees(clear) {
  const r = makeRng(404), out = [], cell = new Map(), key = (x, z) => `${Math.floor(x / 6)},${Math.floor(z / 6)}`;
  const free = (x, z, d) => { for (let i = -1; i <= 1; i++) for (let j = -1; j <= 1; j++) for (const t of cell.get(`${Math.floor(x / 6) + i},${Math.floor(z / 6) + j}`) || []) if (Math.hypot(t.x - x, t.z - z) < d) return false; return true; };
  const add = t => { out.push(t); const k = key(t.x, t.z); (cell.get(k) || cell.set(k, []).get(k)).push(t); };
  for (let i = 0; i < 9000 && out.length < 900; i++) {
    const x = r.range(-186, 100), z = r.range(-98, 98), d = shoreDist(x, z), off = x < -40 ? Math.abs(z - trailZ(x)) : 99;
    if (d < 3.4 || (x > -44 && d > 48) || (x < -44 && Math.abs(z - 4) > 58 && d > 50)) continue;
    if (off < 2.9 || clear.some(c => x > c[0] && x < c[1] && z > c[2] && z < c[3])) continue;
    const near = off < 19 || (d < 9 && x < -20);
    if (!free(x, z, near ? 4.3 : 4.9)) continue;
    const v = near ? [0, 1, 2, 2, 0, 3][r() * 6 | 0] : r() * 3 | 0;
    if (near && v === 3 && off < 5) continue;
    add({ x, z, v, near, s: r.range(0.82, 1.22), a: r() * TAU });
  }
  return out;
}

/* ── Undergrowth: ferns, grass, moon-bells, mushrooms, stones ────────────── */
function fernTexture() {
  return canvasTexture(256, 512, (g, W, H) => {
    g.clearRect(0, 0, W, H); const r = makeRng(5);
    g.strokeStyle = 'rgb(120,0,0)'; g.lineWidth = 5; g.beginPath(); g.moveTo(W / 2, H); g.lineTo(W / 2, 8); g.stroke();
    for (let i = 0; i < 34; i++) for (const s of [-1, 1]) {
      const t = i / 34, y = H - 14 - t * (H - 26), L = (W / 2 - 4) * Math.pow(Math.sin(Math.PI * Math.pow(t * 0.96 + 0.04, 0.55)), 0.8) + 3, h = 8.5 * (1 - t * 0.6);
      g.save(); g.translate(W / 2, y); g.rotate(s > 0 ? -0.36 : Math.PI + 0.36); const sh = r.range(130, 255) | 0; g.fillStyle = `rgb(${sh},0,0)`;
      g.beginPath(); g.moveTo(0, -h * 0.5);
      for (let k = 0; k <= 10; k++) { const u = k / 10; g.lineTo(L * u, -h * (1 - u * 0.9) * (k % 2 ? 0.55 : 1)); }
      for (let k = 10; k >= 0; k--) { const u = k / 10; g.lineTo(L * u, h * (1 - u * 0.9) * (k % 2 ? 0.55 : 1)); }
      g.fill(); g.restore();
    }
  });
}
function plantGeometry(kind) {
  const m = new MeshBuilder(), r = makeRng(kind.length * 31), V = (x, y, z) => new THREE.Vector3(x, y, z);
  const ribbon = (base, a, L, w, rise, droop, n, sd, tw = 0) => {
    let prev; for (let k = 0; k <= n; k++) {
      const t = k / n, out = L * t * (1 - 0.25 * t), y = rise * Math.sin(t * 1.9) * L - droop * t * t * L, ca = Math.cos(a), sa = Math.sin(a), ww = w * (kind === 'grass' ? 1 - t * 0.96 : 1);
      const x = base[0] + ca * out, z = base[1] + sa * out, px = -sa * ww, pz = ca * ww, nn = V(-ca * (0.6 + t * 0.2), 0.9, -sa * (0.6 + t * 0.2)).normalize();
      const l = m.vert([x - px, y, z - pz], [nn.x - px * tw, nn.y, nn.z - pz * tw], 0, t, [sd, t, 0, 0]), q = m.vert([x + px, y, z + pz], [nn.x + px * tw, nn.y, nn.z + pz * tw], 1, t, [sd, t, 0, 0]);
      if (k) m.quad(prev[0], prev[1], q, l); prev = [l, q];
    }
  };
  if (kind === 'fern') for (let i = 0; i < 9; i++) ribbon([0, 0], (i / 9) * TAU + r.range(-0.25, 0.25), r.range(0.62, 1.0), 0.15, r.range(0.5, 0.95), r.range(0.45, 0.8), 6, r());
  if (kind === 'grass') for (let i = 0; i < 13; i++) ribbon([r.range(-0.16, 0.16), r.range(-0.16, 0.16)], r() * TAU, r.range(0.16, 0.38), 0.0065, r.range(0.9, 1.6), r.range(0.1, 0.6), 3, r());
  if (kind === 'flower') { // aX: petal seed, along-petal t, petal angle, part (0 stem, 1 petal, 2 heart)
    for (let k = 0; k < 4; k++) for (const s of [0, 1]) { const y = k / 4, y2 = (k + 1) / 4, w = 0.0035; if (s) continue; const a = m.vert([-w, y, 0], [0, 0, 1], 0, 0, [0, y, 0, 0]), b = m.vert([w, y, 0], [0, 0, 1], 0, 0, [0, y, 0, 0]), c = m.vert([w, y2, 0], [0, 0, 1], 0, 0, [0, y2, 0, 0]), d = m.vert([-w, y2, 0], [0, 0, 1], 0, 0, [0, y2, 0, 0]); m.quad(a, b, c, d); }
    for (let p = 0; p < 6; p++) { const a = (p / 6) * TAU; let prev; for (let k = 0; k <= 4; k++) { const t = k / 4, w = Math.sin(Math.PI * Math.pow(t * 0.92 + 0.06, 0.8)) * 0.42; const l = m.vert([-w, t, 0], [0, 1, 0], 0, t, [p, t, a, 1]), q = m.vert([w, t, 0], [0, 1, 0], 1, t, [p, t, a, 1]); if (k) m.quad(prev[0], prev[1], q, l); prev = [l, q]; } }
  }
  if (kind === 'mushroom') for (let i = 0; i < 5; i++) {
    const x = r.range(-0.16, 0.16), z = r.range(-0.16, 0.16), h = r.range(0.05, 0.17), c = h * r.range(0.32, 0.5), sd = r();
    m.tube([[x, -0.02, z], [x + 0.006, h * 0.5, z], [x, h, z]], [0.011, 0.007, 0.007], 6, { extra: t => [sd, t * 0.4, 0, 0], cap: false });
    m.tube([[x, h - c * 0.30, z], [x, h - c * 0.05, z], [x, h + c * 0.28, z], [x, h + c * 0.42, z]], [c * 1.02, c * 0.95, c * 0.55, 0.002], 10, { extra: t => [sd, 1 - t * 0.5, 1, 0], cap: false });
  }
  if (kind === 'stone') {
    const g = new THREE.IcosahedronGeometry(1, 4), p = g.attributes.position; // displaced sphere, flattened below
    for (let i = 0; i < p.count; i++) { const v = V().fromBufferAttribute(p, i), n = fbm2(v.x * 1.4 + v.y * 0.7 + 5, v.z * 1.4 - v.y * 0.9, 4), c = noise2(v.x * 0.9 + 3, v.y * 0.9 + v.z * 0.8) * 0.4; v.multiplyScalar(1 + n * 0.55 + c); v.y *= 0.62; p.setXYZ(i, v.x, v.y, v.z); }
    g.computeVertexNormals(); const nr = g.attributes.normal, tmp = new Map(); // weld the faceted normals
    for (let i = 0; i < p.count; i++) { const k = `${p.getX(i).toFixed(3)},${p.getY(i).toFixed(3)},${p.getZ(i).toFixed(3)}`, s = tmp.get(k) || tmp.set(k, V()).get(k); s.x += nr.getX(i); s.y += nr.getY(i); s.z += nr.getZ(i); }
    for (let i = 0; i < p.count; i++) { const s = tmp.get(`${p.getX(i).toFixed(3)},${p.getY(i).toFixed(3)},${p.getZ(i).toFixed(3)}`), l = s.length(); nr.setXYZ(i, s.x / l, s.y / l, s.z / l); }
    return g;
  }
  return m.build();
}
function undergrowth(group, clear) {
  const r = makeRng(77), fernTex = fernTexture(), M = new THREE.Matrix4(), Q = new THREE.Quaternion(), E = new THREE.Euler(), P = new THREE.Vector3(), S = new THREE.Vector3();
  const culled = [], place = (geo, mat, list, reflect, far, size = 18, room = 0) => {
    const chunks = new Map(); if (room) list = list.filter(t => clear(t.x, t.z, room * t.s));
    for (const t of list) { const k = `${Math.floor(t.x / size)},${Math.floor(t.z / size)}`; (chunks.get(k) || chunks.set(k, []).get(k)).push(t); }
    for (const c of chunks.values()) {
      const m = new THREE.InstancedMesh(geo, mat, c.length);
      c.forEach((t, i) => m.setMatrixAt(i, M.compose(P.set(t.x, landHeight(t.x, t.z) + (t.y || 0), t.z), Q.setFromEuler(E.set(t.tx || 0, t.a, t.tz || 0)), S.set(t.s, t.s * (t.sy || 1), t.s))));
      m.computeBoundingSphere(); m.matrixAutoUpdate = false; if (reflect) m.layers.enable(1); group.add(m); culled.push({ m, c: m.boundingSphere.center, r: m.boundingSphere.radius + far });
    }
  };
  // density falls away from the trail; along the shore everything thickens
  const spots = (n, minOff, maxOff, from = -186, to = -38, bias = 1.6, minD = 1.2) => {
    const out = []; let guard = n * 8;
    while (out.length < n && guard--) {
      const x = r.range(from, to), z = trailZ(x) + r.sign() * (minOff + (maxOff - minOff) * Math.pow(r(), bias));
      if (shoreDist(x, z) < minD) continue; out.push({ x, z, a: r() * TAU, s: 1 });
    }
    return out;
  };
  const shore = (n, d0, d1) => Array.from({ length: n }, () => { const a = r() * TAU, d = r.range(d0, d1), R = shoreR(a) + d; return { x: Math.cos(a) * R, z: Math.sin(a) * R, a: r() * TAU, s: 1 }; });
  const leafy = (tex, body) => filmMaterial({
    uniforms: { uTex: { value: tex } }, side: THREE.DoubleSide, defines: { BODY_SHADOW: 1 },
    vs: INST_VS + `attribute vec4 aX; varying vec3 vW,vN; varying vec2 vUv; varying vec4 vX;
    void main(){ vec4 w=IM*vec4(position,1.); w.xyz+=windAt(w.xyz*2.)*aX.y*aX.y*.035;
      // leaves lean away from the stag as it passes
      vec2 d=w.xz-mix(uBodyA.xz,uBodyB.xz,.6); float l=length(d); w.xz+=d/max(l,.2)*smoothstep(1.5,.2,l)*aX.y*.16;
      vW=w.xyz; vN=mat3(IM)*normal; vUv=uv; vX=aX; gl_Position=projectionMatrix*viewMatrix*w; }`,
    fs: `varying vec3 vW,vN; varying vec2 vUv; varying vec4 vX; uniform sampler2D uTex;
    void main(){ vec3 V=normalize(cameraPosition-vW), N=normalize(vN); float fr,w=wakeAt(vW,fr); vec2 g=hoofGlow(vW); vec3 alb; float t=sat(vX.y), em=0.; ${body}
      vec3 c=lit(vW,N,V,alb*mix(.35,1.,t),.45,.8,.05,14.); c+=vec3(.20,.66,.72)*em*(g.x*.55+w*.07+fr*.9);
      gl_FragColor=vec4(applyFog(c,vW),1.); }` });
  const fernMat = leafy(fernTex, `vec4 x=texture2D(uTex,vUv); vec2 dx=fwidth(vUv)*vec2(256.,512.); if(x.a*(1.+max(0.,log2(max(dx.x,dx.y)))*.3)<.5) discard;
      alb=mix(vec3(.020,.050,.034),vec3(.062,.120,.066),x.r)*(.6+.7*vX.x); em=.25+smoothstep(.10,.0,abs(vUv.x-.5))*1.5;`);
  const grassMat = leafy(fernTex, `alb=mix(vec3(.030,.062,.042),vec3(.085,.135,.085),vX.x); em=t*t;`);
  place(plantGeometry('fern'), fernMat, [...spots(1500, 1.5, 17).map(t => ({ ...t, s: r.range(0.55, 1.35) })), ...spots(500, 14, 40, -186, -46, 1).map(t => ({ ...t, s: r.range(0.9, 1.7) })), ...shore(260, 1.5, 9).map(t => ({ ...t, s: r.range(0.7, 1.5) }))], false, 58, 18, 1.15);
  place(plantGeometry('grass'), grassMat, [...spots(5200, 0.75, 11, -186, -40, 1.5, 0.35).map(t => ({ ...t, s: r.range(0.55, 1.25) })), ...shore(1500, 0.1, 4).map(t => ({ ...t, s: r.range(0.9, 2.1) }))], false, 34);

  // moon-bells: closed buds until a hoof lands close by, or the moon wakes them all
  const flowerMat = filmMaterial({
    side: THREE.DoubleSide,
    vs: INST_VS + /* glsl */`attribute vec4 aX; varying vec3 vW; varying vec4 vX; varying float vO, vSd;
    void main(){
      vec3 o=(IM*vec4(0.,0.,0.,1.)).xyz; float sc=length(IM[1].xyz), sd=hash2(o.xz), H=(.10+.17*hash2(o.zx+3.))*sc, fr, w=wakeAt(o,fr);
      float open=max(hoofGlow(o).y, smoothstep(.15+.6*sd,.4+.6*sd,w)); open=clamp(open*(1.+.12*sin(uTime*2.+sd*30.)),0.,1.1);
      float grow=mix(.42,1.,smoothstep(0.,.7,open)); vec3 bend=vec3(cos(sd*40.),0.,sin(sd*40.))*.05*sc+windAt(o)*.008, p;
      if(aX.w<.5) p=o+vec3(position.x,position.y*H*grow,0.)+bend*position.y*position.y;
      else { float r=(.030+.026*sd)*sc, ang=aX.z+sd*6., el=mix(1.45,.30+.35*aX.y,smoothstep(.1,1.,open)); vec2 q=vec2(cos(el),sin(el))*aX.y*r*(.55+.45*open);
        vec3 rd=vec3(cos(ang),0.,sin(ang)), sdw=vec3(-rd.z,0.,rd.x); p=o+vec3(0.,H*grow,0.)+bend+rd*q.x+vec3(0.,q.y,0.)+sdw*position.x*r*(.35+.65*open); }
      vW=p; vX=aX; vO=open; vSd=sd; gl_Position=projectionMatrix*viewMatrix*vec4(p,1.); }`,
    fs: /* glsl */`varying vec3 vW; varying vec4 vX; varying float vO, vSd;
    void main(){ vec3 V=normalize(cameraPosition-vW); float pet=sat(vX.w), py=sat(vX.y); // clamped: MSAA may extrapolate past a petal's edge
      vec3 tint=vSd<.68?mix(vec3(.50,.84,1.),vec3(.78,.93,1.),py):mix(vec3(1.,.42,.70),vec3(1.,.80,.88),py);
      vec3 c=lit(vW,vec3(0.,1.,0.),V,mix(vec3(.05,.09,.06),tint*.35,pet),.7,.6,0.,1.);
      c+=pet*vO*tint*(.30+1.5*exp(-py*4.5))*(.85+.25*sin(uTime*1.7+vSd*20.))*.85;
      gl_FragColor=vec4(applyFog(c,vW),1.); }` });
  place(plantGeometry('flower'), flowerMat, [...spots(4200, 0.18, 4.6, -186, -40, 1.25, 0.2).map(t => ({ ...t, s: r.range(0.8, 1.7) })), ...spots(1500, 4, 15).map(t => ({ ...t, s: r.range(1, 2) })), ...shore(1500, 0.2, 6).map(t => ({ ...t, s: r.range(1.1, 2.4) }))], false, 72);

  const shroomMat = filmMaterial({
    vs: INST_VS + `attribute vec4 aX; varying vec3 vW,vN; varying vec4 vX; void main(){ vec4 w=IM*vec4(position,1.); vW=w.xyz; vN=mat3(IM)*normal; vX=aX; gl_Position=projectionMatrix*viewMatrix*w; }`,
    fs: `varying vec3 vW,vN; varying vec4 vX; void main(){ vec3 V=normalize(cameraPosition-vW),N=normalize(vN); float fr,w=wakeAt(vW,fr);
      vec3 c=lit(vW,N,V,mix(vec3(.20,.19,.17),vec3(.22,.26,.27),vX.z),.4,.5,.12,30.);
      c+=vec3(.12,.62,.60)*(.07+.10*vX.z*smoothstep(1.,.6,vX.y)+.10*pow(1.-sat(dot(N,V)),2.))*(.7+.3*sin(uTime*.8+vX.x*20.))*(1.+w*2.5+fr*4.);
      gl_FragColor=vec4(applyFog(c,vW),1.); }` });
  place(plantGeometry('mushroom'), shroomMat, spots(420, 0.9, 12).map(t => ({ ...t, s: r.range(0.6, 1.5) })), false, 32);

  const stoneMat = filmMaterial({
    vs: INST_VS + `varying vec3 vW,vN,vL; void main(){ vec4 w=IM*vec4(position,1.); vW=w.xyz; vL=position; vN=mat3(IM)*normal; gl_Position=projectionMatrix*viewMatrix*w; }`,
    fs: `varying vec3 vW,vN,vL; void main(){ if(uClip>.5&&vW.y<0.) discard; vec3 V=normalize(cameraPosition-vW),n=normalize(vN);
      float a=texture2D(uNoise,vL.xz*.6+vL.y*.4).r, b=texture2D(uNoise,vL.xy*1.7+vL.z).b; vec3 N=normalize(n+(vec3(a,b,texture2D(uNoise,vL.zy*1.4).b)-.5)*.9);
      float moss=smoothstep(.45,.75,n.y*.6+a*.7); vec3 alb=mix(vec3(.10,.105,.115)*(.4+a+b*.5),mix(vec3(.026,.055,.032),vec3(.065,.11,.055),b),moss); float wet=smoothstep(.45,.0,vW.y); alb*=mix(1.,.4,wet);
      vec3 c=lit(vW,N,V,alb,.1,0.,mix(.06,.4,wet),mix(20.,60.,wet)); float fr,w=wakeAt(vW,fr); c+=vec3(.16,.62,.66)*moss*b*(w*.05+fr*.5);
      gl_FragColor=vec4(applyFog(c,vW),1.); }` });
  const st = [...spots(170, 2.2, 16).map(t => ({ ...t, s: r.range(0.15, 0.75) })), ...shore(90, -2.2, 2.2).map(t => ({ ...t, s: r.range(0.18, 0.95), y: -0.1 }))].filter(t => !(t.x < -40 && Math.abs(t.z - trailZ(t.x)) < 1.6 + t.s));
  place(plantGeometry('stone'), stoneMat, st.map(t => ({ ...t, tx: r.range(-0.3, 0.3), sy: r.range(0.7, 1.2) })), true, 90, 40, 1.3);
  return culled;                                                        // small plants vanish in the mist long before the horizon
}

/* The fallen giant the stag leaps. */
function buildLog(mat) {
  const m = new MeshBuilder(), z0 = trailZ(LOG_X), n = 26, pts = [], r = makeRng(9);
  for (let i = 0; i <= n; i++) { const t = i / n, z = z0 - 9 + t * 17; pts.push(new THREE.Vector3(LOG_X + (t - 0.5) * 2.2 + Math.sin(t * 5) * 0.12, landHeight(LOG_X, z) * 0.35 + landHeight(LOG_X, z0) * 0.65 + 0.42 + Math.sin(t * 3.1) * 0.10, z)); }
  m.tube(pts, pts.map((_, i) => lerp(0.60, 0.40, i / n)), 22, { shape: (a, t) => 1 + 0.10 * Math.cos(a * 5 + t * 3) + 0.05 * Math.cos(a * 11 - t * 9), uvU: 4, uvV: 0.33, extra: () => [0, 1.6, 0, 0] });
  for (let i = 0; i < 7; i++) {
    const t = r.range(0.05, 0.95), p = pts[t * n | 0].clone(), a = r.range(0.2, 2.9), d = new THREE.Vector3(Math.cos(a), Math.sin(a), r.range(-0.3, 0.3)), l = [p.clone()];
    if (Math.abs(p.z - z0) < 2.2) continue;
    for (let k = 0; k < 6; k++) { d.add(new THREE.Vector3(r.range(-0.25, 0.25), r.range(-0.1, 0.25), r.range(-0.25, 0.25))).normalize(); p.addScaledVector(d, r.range(0.2, 0.42)); l.push(p.clone()); }
    m.tube(l, l.map((_, k) => lerp(0.10, 0.012, k / 6)), 7, { uvV: 0.5, extra: () => [0.4, 2, 0, 0] });
  }
  return new THREE.Mesh(m.build({ smooth: true }), mat);
}

/* ── Sky ─────────────────────────────────────────────────────────────────── */
function buildSky(skyU) {
  const m = new THREE.Mesh(new THREE.SphereGeometry(400, 48, 32), filmMaterial({
    side: THREE.BackSide, depthWrite: false, uniforms: skyU,
    vs: `varying vec3 vD; void main(){ vD=position; vec4 p=projectionMatrix*mat4(mat3(viewMatrix))*vec4(position,1.); gl_Position=p.xyww; }`,
    fs: /* glsl */`varying vec3 vD; uniform vec3 uZen,uHor; uniform float uStars;
    void main(){
      vec3 d=normalize(vD); float h=max(d.y,0.); vec3 c=mix(uHor,uZen,pow(h,.45));
      vec2 q=d.xz/(d.y+.35); float cl=texture2D(uNoise,q*.10+vec2(uTime*.0012,0.)).r*.6+texture2D(uNoise,q*.27-vec2(0.,uTime*.0016)).r*.4;
      // a river of stars
      float band=exp(-pow(dot(d,normalize(vec3(.55,.35,-.75))),2.)*9.), dust=texture2D(uNoise,q*.42).g;
      c+=vec3(.030,.038,.062)*band*(.35+dust*.9)*uStars*smoothstep(0.,.25,h);
      for(int i=0;i<2;i++){ float s=i==0?95.:170.; vec3 g=d*s, id=floor(g); vec3 o=vec3(hash3(id),hash3(id+5.),hash3(id+9.))-.5; float r=hash3(id+2.);
        float w=max(fwidth(g.x)+fwidth(g.y),.02), k=smoothstep(.10+w*.5,.0,length(fract(g)-.5-o*.6))*step(.955-band*.05,r);
        c+=mix(vec3(.75,.85,1.),vec3(1.,.86,.72),hash3(id+7.))*k*(.5+.5*sin(uTime*(1.+r*3.)+r*90.))*uStars*(.35+3.*pow(hash3(id+11.),6.))*smoothstep(.02,.22,h); }
      vec3 M=normalize(uMoonP-cameraPosition); float a=max(dot(d,M),0.);
      float cloud=smoothstep(.46,.78,cl); vec3 mc=uMoonC*step(-uMoonR,uMoonP.y);
      c*=1.-cloud*.55; c+=mc*(.030*pow(a,5.)+.10*pow(a,60.)+cloud*(.018+.16*pow(a,12.)));
      c=mix(uFogC*.9,c,smoothstep(.03,.17,d.y));                                        // the forest goes on past its last tree
      gl_FragColor=vec4(c,1.);
    }` }));
  m.renderOrder = -10; m.frustumCulled = false; m.layers.enable(1);
  return m;
}

/* ── The moon ────────────────────────────────────────────────────────────── */
function makeMoonTexture() {
  const W = 1024, H = 512, r = makeRng(1969), h = new Float32Array(W * H), a = new Float32Array(W * H);
  const n3 = (x, y, z, f) => noise2(x * f + z * f * 0.71 + 9, y * f - z * f * 0.53 + 5) * 0.6 + noise2(z * f - y * f * 0.4 + 31, x * f + y * f * 0.6 + 17) * 0.6;
  const dir = (i, j) => { const u = (i / W) * TAU, v = (j / H) * Math.PI, s = Math.sin(v); return [Math.cos(u) * s, Math.cos(v), Math.sin(u) * s]; };
  const w2 = W / 2, h2 = H / 2, A = new Float32Array(w2 * h2), B = new Float32Array(w2 * h2);
  for (let j = 0; j < h2; j++) for (let i = 0; i < w2; i++) {
    const [x, y, z] = dir(i * 2, j * 2), k = j * w2 + i;
    let m = 0, amp = 0.55; for (let o = 0; o < 4; o++) { m += amp * n3(x, y, z, 1.35 * 2 ** o); amp *= 0.5; }
    let f = 0; amp = 0.5; for (let o = 0; o < 4; o++) { f += amp * n3(x, y, z, 9 * 2 ** o); amp *= 0.55; }
    A[k] = lerp(0.93, 0.50, sstep(-0.02, 0.24, m)) + f * 0.12; B[k] = f * 0.35 - sstep(0, 0.2, m) * 0.25;
  }
  for (let j = 0; j < H; j++) for (let i = 0; i < W; i++) {
    const x = i >> 1, y = j >> 1, fx = (i & 1) / 2, fy = (j & 1) / 2, x1 = (x + 1) % w2, y1 = Math.min(y + 1, h2 - 1);
    const s = T => lerp(lerp(T[y * w2 + x], T[y * w2 + x1], fx), lerp(T[y1 * w2 + x], T[y1 * w2 + x1], fx), fy); a[j * W + i] = s(A); h[j * W + i] = s(B);
  }
  for (let c = 0; c < 900; c++) { // craters, a few with bright rays
    const cy = r.range(-1, 1), ca = r() * TAU, cs = Math.sqrt(1 - cy * cy), C = [Math.cos(ca) * cs, cy, Math.sin(ca) * cs];
    const R = 0.008 + 0.095 * Math.pow(r(), 5.5), rays = R > 0.03 && r() < 0.45, reach = rays ? R * 7 : R * 1.8, br = r.range(0.4, 1);
    const jc = (Math.acos(cy) / Math.PI) * H, dj = (reach / Math.PI) * H + 1, di = Math.min(W / 2, (reach / Math.max(cs, 0.05) / TAU) * W + 1), ic = (ca / TAU) * W;
    for (let j = Math.max(0, jc - dj | 0); j < Math.min(H, jc + dj + 1); j++) for (let i = ic - di | 0; i <= ic + di; i++) {
      const k = j * W + (((i % W) + W) % W), D = dir(i, j), d = Math.acos(clamp(D[0] * C[0] + D[1] * C[1] + D[2] * C[2], -1, 1)) / R;
      if (d < 1.8) { h[k] += (d < 1 ? (d * d - 0.75) * 1.0 : 0.25 * Math.exp(-(d - 1) * 5)) * Math.min(1, R * 28) * 0.9; a[k] += (d < 1 ? -0.05 : 0.09 * Math.exp(-(d - 1) * 4)) * br; }
      if (rays && d > 0.8 && d < 7) { const an = Math.atan2(D[1] - C[1], D[0] - C[0] + (D[2] - C[2]) * 0.7); a[k] += 0.09 * br * Math.pow(0.5 + 0.5 * Math.sin(an * 5 + c + Math.sin(an * 3 + c * 2) * 2.4), 3) * (1 - d / 7); }
    }
  }
  return dataTexture(W, (x, y) => {
    const at = (i, j) => h[clamp(j, 0, H - 1) * W + ((i + W) % W)], dx = at(x + 1, y) - at(x - 1, y), dy = at(x, y + 1) - at(x, y - 1);
    return [a[y * W + x], 0.5 + dx * 1.3, 0.5 + dy * 1.3, 0.5 + at(x, y) * 0.5];
  }, { h: H });
}
const MOON_GLSL = /* glsl */`
uniform sampler2D uMoonT; uniform vec3 uMoonE; uniform float uMoonS;
vec3 moonSkin(vec3 n, vec3 V){
  float c=cos(uMoonS), s=sin(uMoonS); vec3 q=vec3(n.x*c-n.z*s,n.y,n.x*s+n.z*c);
  vec2 uv=vec2(atan(q.z,q.x)/(2.*PI)+.5,acos(clamp(q.y,-1.,1.))/PI);
  vec4 t=texture2DGradEXT(uMoonT,uv,vec2(.0010,0.),vec2(0.,.0014));
  float rim=1.-sat(dot(n,V)), relief=.5+(t.y-.5)*1.5+(t.z-.5)*1.1;
  float d1=texture2D(uNoise,uv*vec2(14.,7.)).b-.5, d2=texture2D(uNoise,uv*vec2(46.,23.)+.2).r-.5, al=t.x+d1*.07+d2*.07;
  float glow=mix(.42,1.16,smoothstep(.36,.98,al))*mix(.62,1.28,relief+d2*.35);
  return uMoonE*glow*mix(vec3(1.),vec3(1.05,.92,.80),(1.-t.x)*.7)*(1.-.20*rim*rim)+uMoonE*pow(rim,3.5)*.30;
}`;
function buildMoon(moonU) {
  const m = new THREE.Mesh(new THREE.SphereGeometry(1, 128, 96), filmMaterial({
    uniforms: moonU,
    vs: `varying vec3 vW,vN; void main(){ vN=position; vW=uMoonP+position*uMoonR; gl_Position=projectionMatrix*viewMatrix*vec4(vW,1.); }`,
    fs: MOON_GLSL + /* glsl */`varying vec3 vW,vN; uniform float uWetness;
    void main(){
      if(uClip>.5&&vW.y<0.) discard;
      vec3 n=normalize(vN), V=normalize(cameraPosition-vW), c=moonSkin(n,V);
      // the lake runs off in sheets: rivulets, brightest where the film is thick
      float a=atan(n.z,n.x)*uMoonR*.10, wet=uWetness*exp(-max(vW.y,0.)*.30);
      float run=texture2D(uNoise,vec2(a*3.1,vW.y*.045+uTime*.16)).g*.6+texture2D(uNoise,vec2(a*8.3+.4,vW.y*.09+uTime*.31)).b*.5;
      float sheet=smoothstep(.55,.95,run), edge=smoothstep(1.9,.0,vW.y);
      c*=1.-wet*.34*(1.-sheet); c+=uMoonE*wet*(sheet*.16+edge*.30*run);
      gl_FragColor=vec4(c,1.);
      float t=length(cameraPosition-vW); vec3 rd=(vW-cameraPosition)/t;
      gl_FragColor.rgb=mix(gl_FragColor.rgb,uFogC+uMoonC*.05,fogAmount(cameraPosition,vW)*.55);
    }` }));
  m.frustumCulled = false; m.layers.enable(1);
  return m;
}

/* ── The lake ────────────────────────────────────────────────────────────── */
function buildLake(moonU, lakeU) {
  const rings = 110, seg = 160, p = [], idx = [], cx = 0, cz = -10; // polar grid, dense where the moon breaks through
  for (let i = 0; i <= rings; i++) for (let j = 0; j <= seg; j++) { const R = 78 * Math.pow(i / rings, 1.5), a = (j / seg) * TAU; p.push(cx + Math.cos(a) * R, 0, cz + Math.sin(a) * R); }
  for (let i = 0; i < rings; i++) for (let j = 0; j < seg; j++) { const a = i * (seg + 1) + j, b = a + seg + 1; idx.push(a, a + 1, b, b, a + 1, b + 1); }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(p, 3)); g.setIndex(idx);
  const m = new THREE.Mesh(g, filmMaterial({
    uniforms: { ...moonU, ...lakeU },
    vs: /* glsl */`uniform mat4 uReflM; uniform float uSwell,uRing; varying vec3 vW; varying vec4 vR;
    void main(){ vec3 p=position; float r=distance(p.xz,uMoonP.xz);
      p.y+=uSwell*exp(-r*r/(uMoonR*uMoonR*.30));                                        // the water lifts before it breaks
      p.y+=.16*sin(r*1.1-uRing*4.2)*smoothstep(uRing*4.6+3.,uRing*4.6-4.,r)*exp(-uRing*.22)*smoothstep(uMoonR*.3,uMoonR*.9,r)*step(.001,uRing);
      vW=p; vR=uReflM*vec4(p,1.); gl_Position=projectionMatrix*viewMatrix*vec4(p,1.); }`,
    fs: MOON_GLSL + /* glsl */`
    uniform sampler2D uRefl; uniform vec4 uTouch; uniform float uRing,uSwell,uCalm,uDeep; varying vec3 vW; varying vec4 vR;
    vec2 slope(vec2 p, float dist){
      float t=uTime; vec2 g=vec2(0.);
      vec2 a=texture2D(uNoise,p*.045+vec2(t*.010,t*.006)).rb-.5, b=texture2D(uNoise,p.yx*.13-vec2(t*.017,t*.011)).br-.5, c=texture2D(uNoise,p*.42+vec2(-t*.03,t*.026)).rb-.5;
      g+=(a*.030+b*.026+c*.018*smoothstep(50.,5.,dist))*uCalm;
      for(int i=0;i<${STEPS_N};i++){ vec4 s=uSteps[i]; float ag=t-s.z; if(ag<0.||ag>7.||s.w<=0.) continue; vec2 d=p-s.xy; float l=length(d)+.001, fr=ag*1.15;
        if(l>fr+.6) continue; g+=d/l*sin((l-fr)*13.)*exp(-pow((l-fr*.82)*1.5,2.))*exp(-ag*.75)*.34*s.w*smoothstep(0.,.12,l); }
      { float ag=t-uTouch.z; if(ag>0.&&uTouch.w>0.){ vec2 d=p-uTouch.xy; float l=length(d)+.001, fr=ag*2.6; g+=d/l*sin((l-fr)*6.5)*exp(-pow((l-fr)*.7,2.))*exp(-ag*.28)*.26*uTouch.w; } }
      { vec2 d=p-uMoonP.xz; float l=length(d)+.001; if(uRing>.0){ float w=smoothstep(uRing*4.6+3.,uRing*4.6-4.,l)*exp(-uRing*.20); g+=d/l*cos(l*1.1-uRing*4.2)*.15*w; g+=(texture2D(uNoise,p*.22+vec2(0.,t*.12)).rb-.5)*.42*w*smoothstep(uMoonR*2.4,uMoonR*.8,l); }
        g+=d/l*uSwell*2.*l/(uMoonR*uMoonR*.30)*exp(-l*l/(uMoonR*uMoonR*.30)); }
      return g;
    }
    void main(){
      vec3 E=cameraPosition-vW; float dist=length(E); vec3 V=E/dist; vec2 g=slope(vW.xz,dist);
      vec3 N=normalize(vec3(-g.x,1.,-g.y)); float nv=sat(dot(N,V)), F=.022+.978*pow(1.-nv,5.);
      vec2 uv=vR.xy/vR.w+N.xz*vec2(.55,.9)*min(1.,6./dist+.22); vec3 refl=texture2D(uRefl,clamp(uv,.002,.998)).rgb;
      // look down through the surface: the drowned moon, and the light it gives the water
      vec3 R=refract(-V,N,.752), q=vW-uMoonP; float b=dot(q,R), cc=dot(q,q)-uMoonR*uMoonR, h=b*b-cc;
      vec3 absorb=vec3(.150,.052,.040)*uDeep, under=vec3(.0010,.0036,.0050)+uAmbT*.012;
      float near=length(q-R*min(b,0.))-uMoonR, halo=exp(-max(near,0.)*.30);
      float ca=texture2D(uNoise,vW.xz*.16+N.xz*2.+uTime*.02).g; under+=uMoonE*vec3(.18,.62,.74)*halo*.26*(.55+.8*ca*ca)*exp(-max(-uMoonP.y-uMoonR,0.)*.07);
      if(h>0.){ float t=max(-b-sqrt(h),0.); vec3 n=normalize(q+R*t); float murk=1.-exp(-t*.085); vec3 m=mix(moonSkin(n,-R),uMoonE*.62,murk*.5)*exp(-absorb*t*1.3); under=mix(under,m,smoothstep(0.,14.+60.*murk,h)); }
      vec3 c=mix(under,refl,F);
      // glints
      vec3 L=uStagP-vW; float d2=dot(L,L); c+=uStagC*stagFall(d2)*pow(max(dot(N,normalize(normalize(L)+V)),0.),420.)*.25;
      // rings of light under each step, and the great one where antler meets water
      for(int i=0;i<${STEPS_N};i++){ vec4 s=uSteps[i]; float a=uTime-s.z; if(a<0.||a>6.||s.w<=0.) continue; float l=distance(vW.xz,s.xy); if(l>5.) continue;
        c+=vec3(.55,.82,1.)*s.w*(exp(-abs(l-a*.95)*10.)*exp(-a*1.05)*.55+exp(-l*l*9.)*exp(-a*1.3)*.5); }
      { float a=uTime-uTouch.z; if(a>0.&&uTouch.w>0.){ float l=distance(vW.xz,uTouch.xy); c+=uTouch.w*vec3(.80,.92,1.)*(exp(-abs(l-a*2.6)*3.2)*exp(-a*.42)*.9+exp(-l*l*.9)*exp(-a*.8)*1.1+exp(-abs(l-a*1.7)*5.)*exp(-a*.6)*.35); } }
      gl_FragColor=vec4(applyFog(c,vW),1.);
    }` }));
  m.frustumCulled = false; m.renderOrder = 2;
  return m;
}
