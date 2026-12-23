import * as THREE from "three";
import { fbm, noise2, createMoonTexture, createSoftParticleTexture } from "./textures.js";

function makeSkyMaterial() {
  return new THREE.ShaderMaterial({
    uniforms: {
      moonDir: { value: new THREE.Vector3(0.35, 0.62, -0.7).normalize() },
    },
    vertexShader: `
      varying vec3 vDir;
      void main() {
        vec4 wp = modelMatrix * vec4(position, 1.0);
        vDir = wp.xyz;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `,
    fragmentShader: `
      varying vec3 vDir;
      uniform vec3 moonDir;
      float hash(vec3 p) {
        p = fract(p * 0.3183099 + vec3(0.1, 0.2, 0.3));
        p *= 17.0;
        return fract(p.x * p.y * p.z * (p.x + p.y + p.z));
      }
      void main() {
        vec3 dir = normalize(vDir);
        float h = dir.y;
        vec3 zenith = vec3(0.015, 0.03, 0.09);
        vec3 mid = vec3(0.07, 0.05, 0.16);
        vec3 horizon = vec3(0.62, 0.22, 0.12);
        vec3 glow = vec3(0.95, 0.45, 0.18);
        vec3 col = mix(mid, zenith, smoothstep(0.0, 0.55, h));
        col = mix(horizon, col, smoothstep(-0.02, 0.18, h));
        float hg = exp(-pow(abs(h - 0.02) * 8.0, 2.0));
        col += glow * hg * 0.55;
        float halo = pow(max(dot(dir, moonDir), 0.0), 40.0);
        col += vec3(0.35, 0.4, 0.55) * halo * 0.18;
        float stars = 0.0;
        if (h > 0.05) {
          vec3 sp = dir * 180.0;
          float s = hash(floor(sp));
          stars = step(0.992, s) * pow(hash(sp), 8.0) * smoothstep(0.05, 0.25, h);
        }
        col += vec3(0.85, 0.9, 1.0) * stars;
        float aurora = pow(max(h, 0.0), 1.4) * (0.5 + 0.5 * sin(dir.x * 6.0 + dir.z * 3.0));
        aurora *= smoothstep(0.15, 0.55, h);
        col += vec3(0.08, 0.35, 0.22) * aurora * 0.45;
        col += vec3(0.18, 0.08, 0.32) * aurora * 0.25 * (0.5 + 0.5 * sin(dir.z * 8.0));
        gl_FragColor = vec4(col, 1.0);
      }
    `,
    side: THREE.BackSide,
    depthWrite: false,
  });
}

function makeTerrainMaterial() {
  return new THREE.ShaderMaterial({
    uniforms: {
      moonDir: { value: new THREE.Vector3(0.35, 0.72, -0.5).normalize() },
      fogColor: { value: new THREE.Color(0x140814) },
      fogDensity: { value: 0.0022 },
    },
    vertexShader: `
      varying vec3 vWorld;
      varying vec3 vNormal;
      void main() {
        vec4 wp = modelMatrix * vec4(position, 1.0);
        vWorld = wp.xyz;
        vNormal = normalize(mat3(modelMatrix) * normal);
        gl_Position = projectionMatrix * viewMatrix * wp;
      }
    `,
    fragmentShader: `
      varying vec3 vWorld;
      varying vec3 vNormal;
      uniform vec3 moonDir;
      uniform vec3 fogColor;
      uniform float fogDensity;
      float hash(vec2 p) {
        return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453);
      }
      float noise(vec2 p) {
        vec2 i = floor(p);
        vec2 f = fract(p);
        f = f * f * (3.0 - 2.0 * f);
        return mix(mix(hash(i), hash(i + vec2(1.0, 0.0)), f.x),
                   mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), f.x), f.y);
      }
      float fbm(vec2 p) {
        float v = 0.0;
        float a = 0.5;
        for (int i = 0; i < 5; i++) {
          v += a * noise(p);
          p *= 2.07;
          a *= 0.5;
        }
        return v;
      }
      void main() {
        vec3 n = normalize(vNormal);
        float slope = 1.0 - n.y;
        float h = vWorld.y;
        vec3 rock = vec3(0.09, 0.08, 0.1) * (0.7 + fbm(vWorld.xz * 0.08) * 0.5);
        vec3 dark = vec3(0.05, 0.06, 0.05);
        vec3 snow = vec3(0.72, 0.76, 0.82);
        vec3 moss = vec3(0.08, 0.1, 0.07);
        vec3 col = mix(moss, rock, smoothstep(0.18, 0.55, slope));
        col = mix(col, dark, smoothstep(8.0, -4.0, h) * 0.65);
        float snowAmt = smoothstep(42.0, 68.0, h) * smoothstep(0.55, 0.22, slope);
        col = mix(col, snow, snowAmt);
        float ndl = max(dot(n, moonDir), 0.0);
        vec3 moonCol = vec3(0.55, 0.7, 0.95);
        vec3 fill = vec3(0.45, 0.16, 0.08);
        vec3 lit = col * (0.08 + ndl * moonCol * 1.35);
        lit += col * fill * pow(max(dot(n, normalize(vec3(-0.8, 0.15, 0.4))), 0.0), 1.2) * 0.45;
        lit += snowAmt * vec3(0.25, 0.3, 0.4) * pow(ndl, 4.0);
        float dist = length(vWorld - cameraPosition);
        float fog = 1.0 - exp(-fogDensity * dist);
        fog = clamp(fog, 0.0, 1.0);
        lit = mix(lit, fogColor, fog);
        gl_FragColor = vec4(lit, 1.0);
      }
    `,
  });
}

export function createEnvironment(scene) {
  const sky = new THREE.Mesh(new THREE.SphereGeometry(900, 32, 20), makeSkyMaterial());
  scene.add(sky);

  const terrainGeo = new THREE.PlaneGeometry(780, 780, 160, 160);
  terrainGeo.rotateX(-Math.PI / 2);
  const pos = terrainGeo.attributes.position;
  for (let i = 0; i < pos.count; i++) {
    const x = pos.getX(i);
    const z = pos.getZ(i);
    const n = fbm(x * 0.0065, z * 0.0065, 6);
    const ridge = Math.pow(1 - Math.abs(n * 2 - 1), 2.2);
    const valley = Math.exp(-(x * x) / (2 * 95 * 95)) * Math.exp(-(z * z) / (2 * 160 * 160));
    let h = n * 38 + ridge * 52;
    h -= valley * 58;
    h += noise2(x * 0.02, z * 0.02) * 6;
    if (Math.abs(x) < 18 && Math.abs(z) < 40) h -= 8;
    pos.setY(i, h);
  }
  terrainGeo.computeVertexNormals();
  const terrain = new THREE.Mesh(terrainGeo, makeTerrainMaterial());
  terrain.receiveShadow = true;
  scene.add(terrain);

  addSpires(scene);
  addMonoliths(scene);
  const moon = addMoon(scene);
  // horizon warmth only — skip nearby sprites so they don't read as blobs
  addStars(scene);

  const hemi = new THREE.HemisphereLight(0x6a88aa, 0x2a140c, 0.7);
  scene.add(hemi);
  scene.add(new THREE.AmbientLight(0x3a3048, 0.55));

  const moonLight = new THREE.DirectionalLight(0xc5d8ff, 2.6);
  moonLight.position.set(90, 160, -120);
  moonLight.castShadow = true;
  moonLight.shadow.mapSize.set(2048, 2048);
  moonLight.shadow.camera.near = 10;
  moonLight.shadow.camera.far = 520;
  moonLight.shadow.camera.left = -140;
  moonLight.shadow.camera.right = 140;
  moonLight.shadow.camera.top = 140;
  moonLight.shadow.camera.bottom = -140;
  moonLight.shadow.bias = -0.00025;
  scene.add(moonLight);

  const sunFill = new THREE.DirectionalLight(0xff6a32, 0.55);
  sunFill.position.set(-140, 28, 80);
  scene.add(sunFill);

  const rim = new THREE.DirectionalLight(0x88aaff, 0.35);
  rim.position.set(-40, 40, 120);
  scene.add(rim);

  scene.fog = new THREE.FogExp2(0x140814, 0.0021);

  return { terrain, moon, moonLight };
}

function addSpires(scene) {
  const mat = new THREE.MeshStandardMaterial({
    color: 0x1c1a22,
    roughness: 0.9,
    metalness: 0.05,
  });
  for (let i = 0; i < 16; i++) {
    const a = (i / 16) * Math.PI * 2 + noise2(i, 2);
    const r = 90 + noise2(i * 3, 4) * 90;
    const h = 18 + noise2(i, 8) * 48;
    const geo = new THREE.CylinderGeometry(1.2 + Math.random() * 3, 4 + Math.random() * 6, h, 5);
    const mesh = new THREE.Mesh(geo, mat);
    mesh.position.set(Math.cos(a) * r, h * 0.35, Math.sin(a) * r);
    mesh.rotation.y = Math.random() * Math.PI;
    mesh.rotation.z = (Math.random() - 0.5) * 0.15;
    mesh.castShadow = true;
    mesh.receiveShadow = true;
    scene.add(mesh);
  }
}

function addMonoliths(scene) {
  const mat = new THREE.MeshStandardMaterial({
    color: 0x2a2428,
    roughness: 0.7,
    metalness: 0.2,
    emissive: 0x140804,
    emissiveIntensity: 0.15,
  });
  for (let i = 0; i < 7; i++) {
    const m = new THREE.Mesh(new THREE.BoxGeometry(2.2, 9 + Math.random() * 7, 1.1), mat);
    const a = i * 0.9;
    m.position.set(Math.sin(a) * 22, 6, Math.cos(a) * 28 - 10);
    m.rotation.y = a * 0.4;
    m.castShadow = true;
    scene.add(m);
  }
}

function addMoon(scene) {
  const tex = createMoonTexture(THREE);
  const moon = new THREE.Mesh(
    new THREE.SphereGeometry(28, 32, 32),
    new THREE.MeshBasicMaterial({ map: tex })
  );
  moon.position.set(180, 210, -260);
  scene.add(moon);

  const glow = new THREE.Mesh(
    new THREE.SphereGeometry(42, 16, 16),
    new THREE.MeshBasicMaterial({
      color: 0xcfe0ff,
      transparent: true,
      opacity: 0.05,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    })
  );
  moon.add(glow);

  const corona = new THREE.Sprite(
    new THREE.SpriteMaterial({
      map: createSoftParticleTexture(THREE, "rgba(220,230,255,0.9)", "rgba(180,190,255,0)"),
      color: 0xdde6ff,
      transparent: true,
      opacity: 0.22,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    })
  );
  corona.scale.set(90, 90, 1);
  moon.add(corona);
  return moon;
}

function addStars(scene) {
  const count = 800;
  const geo = new THREE.BufferGeometry();
  const pos = new Float32Array(count * 3);
  const col = new Float32Array(count * 3);
  for (let i = 0; i < count; i++) {
    const a = Math.random() * Math.PI * 2;
    const h = 0.15 + Math.random() * 0.85;
    const r = 700;
    pos[i * 3] = Math.cos(a) * Math.sqrt(1 - h * h) * r;
    pos[i * 3 + 1] = h * r * 0.55;
    pos[i * 3 + 2] = Math.sin(a) * Math.sqrt(1 - h * h) * r;
    const c = 0.7 + Math.random() * 0.3;
    col[i * 3] = c;
    col[i * 3 + 1] = c * 0.95;
    col[i * 3 + 2] = 1;
  }
  geo.setAttribute("position", new THREE.BufferAttribute(pos, 3));
  geo.setAttribute("color", new THREE.BufferAttribute(col, 3));
  const stars = new THREE.Points(
    geo,
    new THREE.PointsMaterial({
      size: 1.4,
      sizeAttenuation: false,
      vertexColors: true,
      transparent: true,
      opacity: 0.85,
      depthWrite: false,
    })
  );
  scene.add(stars);
}
