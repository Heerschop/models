// VI. Morning: above the weather, a sea of cloud, and someone coming to meet us.
import * as THREE from 'three';
import * as K from '../kit.js';
import * as T from '../tex.js';
const { V } = K;

const SKY_VS = `varying vec3 vDir; void main(){ vDir = position; vec4 p = projectionMatrix * modelViewMatrix * vec4(position, 1.0); gl_Position = p.xyww; }`;
const SKY_FS = K.NOISE + `uniform vec3 uSun; uniform float uTime, uRise; varying vec3 vDir;
void main(){
  vec3 d = normalize(vDir); float h = d.y; float sd = max(dot(d, uSun), 0.0);
  vec3 zen = mix(vec3(0.02, 0.03, 0.1), vec3(0.06, 0.11, 0.28), uRise);
  vec3 mid = mix(vec3(0.13, 0.1, 0.2), vec3(0.3, 0.21, 0.29), uRise);
  vec3 hor = mix(vec3(0.55, 0.24, 0.16), vec3(0.88, 0.47, 0.26), uRise);
  vec3 col = mix(hor, mid, smoothstep(-0.02, 0.2, h));
  col = mix(col, zen, smoothstep(0.18, 0.75, h));
  col += vec3(0.9, 0.42, 0.18) * pow(sd, 14.0) * (0.45 + 0.4 * uRise) + vec3(1.6, 0.95, 0.5) * pow(sd, 160.0) * 1.4;
  col += vec3(16.0, 11.5, 7.0) * smoothstep(0.99935, 0.9996, sd);
  vec2 cp = d.xz / max(h + 0.06, 0.02);
  float c = smoothstep(0.52, 0.86, fbm(cp * 0.35 + vec2(uTime * 0.004, 0.0))) * smoothstep(0.03, 0.22, h);
  col = mix(col, mix(vec3(0.62, 0.36, 0.34), vec3(1.2, 0.8, 0.55), pow(sd, 6.0)) * (0.5 + 0.5 * uRise), c * 0.55);
  col = mix(col, mix(vec3(0.05, 0.045, 0.1), vec3(0.14, 0.1, 0.17), uRise), smoothstep(0.0, -0.12, h));
  gl_FragColor = vec4(col, 1.0);
}`;
const CLOUD_VS = `varying vec3 vW; void main(){ vec4 w = modelMatrix * vec4(position, 1.0); vW = w.xyz; gl_Position = projectionMatrix * viewMatrix * w; }`;
const CLOUD_FS = K.NOISE + `uniform float uTime, uY, uK, uRise; uniform vec3 uSun, uCam; varying vec3 vW;
void main(){
  vec2 q = vW.xz * 0.011 + vec2(uTime * 0.006, uTime * 0.0025);
  float f1 = fbm(q), f2 = fbm(q * 3.3 + 5.0);
  float n = f1 * 0.68 + f2 * 0.32;
  float lit = clamp((f1 - fbm(q + normalize(uSun.xz) * 0.03)) * 7.0 + 0.5, 0.0, 1.0);
  float th = mix(0.3, 0.58, uK);
  float dens = smoothstep(th, th + 0.14, n);
  vec3 vd = normalize(vW - uCam);
  float toward = pow(max(dot(vd, normalize(uSun)), 0.0), 9.0);
  vec3 shade = mix(vec3(0.1, 0.09, 0.17), vec3(0.72, 0.52, 0.44), pow(uK, 1.4) * (0.7 + 0.3 * uRise));
  shade += vec3(1.25, 0.62, 0.28) * toward * uK * uK * (0.5 + 0.6 * uRise);
  shade *= (0.7 + 0.35 * smoothstep(th, th + 0.4, n)) * (0.45 + 1.1 * lit);
  float a = dens * (0.13 + 0.17 * uK);
  a *= smoothstep(0.2, 3.0, abs(uCam.y - uY));
  a *= smoothstep(520.0, 160.0, length(vW.xz - uCam.xz));
  gl_FragColor = vec4(shade * (0.85 + 0.35 * uRise), a);
}`;

export default async function dawn(ctx, O) {
  const g = new THREE.Group(); g.position.copy(O);
  const R = T.rng(61), sun = V(0.36, 0.03, -1).normalize();
  const skyU = { uTime: K.TIME, uSun: { value: sun }, uRise: { value: 0 } };
  const sky = new THREE.Mesh(new THREE.SphereGeometry(500, 48, 24), new THREE.ShaderMaterial({ uniforms: skyU, vertexShader: SKY_VS, fragmentShader: SKY_FS, side: THREE.BackSide, depthWrite: false }));
  sky.renderOrder = -10; sky.frustumCulled = false; g.add(sky);

  const layers = [];
  for (let i = 0; i < 14; i++) {
    const y = -15 + i * 0.95, k = i / 13;
    const u = { uTime: K.TIME, uY: { value: y }, uK: { value: k }, uRise: { value: 0 }, uSun: { value: sun }, uCam: { value: V() } };
    const m = new THREE.Mesh(new THREE.PlaneGeometry(1100, 1100), new THREE.ShaderMaterial({ uniforms: u, vertexShader: CLOUD_VS, fragmentShader: CLOUD_FS, transparent: true, depthWrite: false, side: THREE.DoubleSide }));
    m.rotation.x = -Math.PI / 2; m.position.set(0, y, -150); m.renderOrder = i; m.frustumCulled = false; g.add(m); layers.push(u);
  }

  const motes = K.dust({ min: V(-22, -12, -120), max: V(22, 26, 12), count: 2200, size: 0.035, color: 0xffd6a0, base: 0.32, rise: 0.25, seed: 9 });
  g.add(motes);

  const pg = new THREE.PlaneGeometry(0.07, 0.05, 2, 1); { const pp = pg.attributes.position; for (let i = 0; i < pp.count; i++) pp.setZ(i, Math.abs(pp.getX(i)) * 0.4); pg.computeVertexNormals(); }
  const petals = new THREE.InstancedMesh(pg, new THREE.MeshStandardMaterial({ color: 0xfff0ec, emissive: 0xffc8b0, emissiveIntensity: 0.35, roughness: 0.6, side: THREE.DoubleSide }), 220);
  const pd = Array.from({ length: 220 }, () => ({ p: V((R() - 0.5) * 30, (R() - 0.5) * 20, -R() * 40), v: V((R() - 0.5) * 0.4, 0.4 + R() * 0.6, (R() - 0.5) * 0.4), r: V(R() * 6, R() * 6, R() * 6), w: V(R() - 0.5, R() - 0.5, R() - 0.5).multiplyScalar(2) }));
  g.add(petals);

  const sunL = new THREE.DirectionalLight(0xffd2a0, 2.2); sunL.position.copy(sun).multiplyScalar(100); g.add(sunL, sunL.target);
  g.add(new THREE.HemisphereLight(0xa0b4e0, 0x8a6a70, 0.8));

  // Elinor
  const her = K.makeWisp(0xffd9a0); her.light.color.set(0xffc890); g.add(her.group);

  const cam = K.rig(O, [
    [[0, -7.5, 0], [0, -6.2, -50], 52],
    [[0, -3.5, -7], [0, -2.5, -60], 52],
    [[0, 1.0, -15], [0, -4, -80], 50],
    [[0, 4.0, -23], [0, -2, -90], 48],
    [[0, 6.5, -30], [0, 5, -100], 46],
    [[0, 8.2, -36], [0, 10, -100], 44],
    [[0, 9.6, -41], [0, 16, -110], 44],
  ]);

  const meet = V(0, 9.2, -46).add(O), HOME = V(108, 46, -300).add(O), tmp = V(), m4 = new THREE.Matrix4(), q = new THREE.Quaternion(), e = new THREE.Euler(), one = V(1, 1, 1);
  let mine = null;
  return {
    title: 'Morning', group: g, duration: 64, envPos: V(0, 2, -20).add(O), envP: 0.6, look: 0.8,
    fog: null,
    grade: { exposure: 1.0, sat: 0.98, contrast: 1.08, tintS: [0.96, 0.93, 1.06], tintH: [1.06, 1.0, 0.93], vignette: 0.6, bloom: 0.06, boost: 0.22, ca: 0.0016, grain: 0.035, edge: 0.22 },
    cam,
    lines: [
      { at: 0.06, text: 'And the house let go of me, as gently as a held breath.' },
      { at: 0.3, text: 'Above the weather, above the long grey years, the sky had been waiting.' },
      { at: 0.55, text: 'Someone was coming to meet me. Someone had always been coming.' },
      { at: 0.78, text: 'There is a morning after all of it. Rest now.' },
    ],
    update(p, t, dt, c) {
      const cp = c.camera.position;
      sky.position.copy(cp).sub(O);
      const rise = K.smooth(0, 1, p); skyU.uRise.value = rise;
      sun.set(0.36, 0.03 + rise * 0.1, -1).normalize(); sunL.position.copy(sun).multiplyScalar(100);
      for (const u of layers) { u.uCam.value.copy(cp).sub(O); u.uRise.value = rise; }
      for (let i = 0; i < pd.length; i++) {
        const d = pd[i]; d.p.addScaledVector(d.v, dt); d.p.x += Math.sin(t * 0.7 + i) * dt * 0.3;
        const rel = tmp.copy(d.p).sub(cp).add(O);
        if (rel.y > 10) d.p.y -= 20; if (rel.y < -10) d.p.y += 20; if (rel.z > 6) d.p.z -= 46; if (rel.z < -40) d.p.z += 46; if (rel.x > 15) d.p.x -= 30; if (rel.x < -15) d.p.x += 30;
        e.set(d.r.x + t * d.w.x, d.r.y + t * d.w.y, d.r.z + t * d.w.z); q.setFromEuler(e); m4.compose(d.p, q, one); petals.setMatrixAt(i, m4);
      }
      petals.instanceMatrix.needsUpdate = true;
      // Elinor descends from the light to meet us
      const a = K.smooth(0.46, 0.78, p), up = K.smooth(0.8, 1.0, p);
      const herPos = V(86, 34, -240).add(O).lerp(meet, a);
      const spin = t * 1.6;
      const together = K.smooth(0.74, 0.8, p);
      herPos.x += Math.cos(spin) * 0.45 * together; herPos.z += Math.sin(spin) * 0.45 * together;
      herPos.lerp(HOME, up * up);
      her.update(c.camera, t, dt, { pos: herPos, follow: 6, intensity: K.smooth(0.42, 0.55, p) * (1.6 + up * 2), size: 2.0 + up * 2, light: 2.5, color: 0xffd9a0 });
      mine = { a, up, spin, together };
      return { white: K.smooth(0.9, 1.0, p) };
    },
    wisp(p, t, camera) {
      if (!mine || p < 0.4) return null;
      const def = V(0.34, -0.24, -2.1).applyMatrix4(camera.matrixWorld);
      const pos = def.lerp(meet, mine.a);
      pos.x -= Math.cos(mine.spin) * 0.45 * mine.together; pos.z -= Math.sin(mine.spin) * 0.45 * mine.together;
      pos.lerp(HOME, mine.up * mine.up);
      return { pos, follow: 3 + mine.a * 4, intensity: 1.2 + mine.a * 0.4 + mine.up * 2, size: 0.75 + mine.a * 1.2 + mine.up * 2 };
    },
    exit() { her.group.visible = true; },
  };
}
