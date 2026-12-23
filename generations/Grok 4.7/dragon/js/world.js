import * as THREE from "three";
import { fbm2, ridged2, smoothstep } from "./noise.js";

export const SUN_DIR = new THREE.Vector3(-0.55, 0.22, -0.42).normalize();

export function terrainHeight(x, z) {
  const nx = x * 0.012;
  const nz = z * 0.012;
  const mountains = ridged2(nx, nz, 6);
  const hills = fbm2(nx * 1.7 + 20, nz * 1.7, 5);
  const detail = fbm2(nx * 8, nz * 8, 4);
  const ridge = Math.pow(mountains, 1.35);
  let h = ridge * 78 + hills * 16 + detail * 3.2 - 10;
  const valley = Math.exp(-(x * x + (z + 10) * (z + 10)) / 18000);
  h -= valley * 18;
  return h;
}

function createSky() {
  const uniforms = {
    uSunDir: { value: SUN_DIR.clone() },
    uTime: { value: 0 },
  };

  const mat = new THREE.ShaderMaterial({
    uniforms,
    side: THREE.BackSide,
    depthWrite: false,
    vertexShader: `
      varying vec3 vWorld;
      void main() {
        vec4 world = modelMatrix * vec4(position, 1.0);
        vWorld = world.xyz;
        gl_Position = projectionMatrix * viewMatrix * world;
      }
    `,
    fragmentShader: `
      varying vec3 vWorld;
      uniform vec3 uSunDir;
      uniform float uTime;

      float hash(vec2 p) {
        return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453);
      }
      float noise(vec2 p) {
        vec2 i = floor(p);
        vec2 f = fract(p);
        f = f * f * (3.0 - 2.0 * f);
        float a = hash(i);
        float b = hash(i + vec2(1.0, 0.0));
        float c = hash(i + vec2(0.0, 1.0));
        float d = hash(i + vec2(1.0, 1.0));
        return mix(mix(a, b, f.x), mix(c, d, f.x), f.y);
      }
      float fbm(vec2 p) {
        float v = 0.0;
        float a = 0.5;
        for (int i = 0; i < 5; i++) {
          v += a * noise(p);
          p *= 2.03;
          a *= 0.5;
        }
        return v;
      }

      void main() {
        vec3 dir = normalize(vWorld);
        float h = dir.y;
        vec3 zenith = vec3(0.05, 0.10, 0.28);
        vec3 mid = vec3(0.42, 0.22, 0.38);
        vec3 horizon = vec3(0.98, 0.48, 0.22);
        vec3 ground = vec3(0.16, 0.07, 0.08);
        vec3 col = mix(horizon, mid, smoothstep(-0.02, 0.28, h));
        col = mix(col, zenith, smoothstep(0.18, 0.85, h));
        col = mix(ground, col, smoothstep(-0.25, 0.02, h));

        float sun = max(dot(dir, normalize(uSunDir)), 0.0);
        col += vec3(1.0, 0.72, 0.38) * pow(sun, 280.0) * 4.5;
        col += vec3(1.0, 0.48, 0.18) * pow(sun, 12.0) * 0.55;
        col += vec3(1.0, 0.35, 0.12) * pow(sun, 3.0) * 0.18;

        vec2 cuv = dir.xz / max(0.12, dir.y + 0.35);
        float clouds = fbm(cuv * 1.6 + vec2(uTime * 0.008, uTime * 0.003));
        clouds = smoothstep(0.48, 0.78, clouds) * smoothstep(0.02, 0.28, h);
        col = mix(col, vec3(1.0, 0.78, 0.62), clouds * 0.45);

        gl_FragColor = vec4(col, 1.0);
      }
    `,
  });

  const mesh = new THREE.Mesh(new THREE.SphereGeometry(900, 48, 32), mat);
  mesh.frustumCulled = false;
  return { mesh, uniforms };
}

function createTerrain(textures) {
  const size = 640;
  const segs = 240;
  const geo = new THREE.PlaneGeometry(size, size, segs, segs);
  geo.rotateX(-Math.PI / 2);
  const pos = geo.attributes.position;
  const colors = [];
  const color = new THREE.Color();

  for (let i = 0; i < pos.count; i++) {
    const x = pos.getX(i);
    const z = pos.getZ(i);
    const y = terrainHeight(x, z);
    pos.setY(i, y);

    const h = smoothstep(-4, 62, y);
    const snow = smoothstep(48, 64, y + fbm2(x * 0.04, z * 0.04, 3) * 6);
    const rock = new THREE.Color(0x6a4a3c);
    const grass = new THREE.Color(0x3d5530);
    const snowc = new THREE.Color(0xeef3f8);
    const valley = new THREE.Color(0x2a4030);
    color.copy(valley).lerp(grass, smoothstep(-8, 10, y));
    color.lerp(rock, h);
    color.lerp(snowc, snow);
    const shade = 0.82 + fbm2(x * 0.05, z * 0.05, 3) * 0.28;
    color.multiplyScalar(shade);
    colors.push(color.r, color.g, color.b);
  }

  geo.setAttribute("color", new THREE.Float32BufferAttribute(colors, 3));
  geo.computeVertexNormals();

  const mat = new THREE.MeshStandardMaterial({
    map: textures.rock,
    normalMap: textures.rockNormal,
    vertexColors: true,
    roughness: 0.88,
    metalness: 0.06,
    envMapIntensity: 0.45,
  });

  const mesh = new THREE.Mesh(geo, mat);
  mesh.receiveShadow = true;
  mesh.castShadow = false;
  return mesh;
}

function createWater(textures) {
  const geo = new THREE.PlaneGeometry(320, 320, 80, 80);
  geo.rotateX(-Math.PI / 2);
  const mat = new THREE.MeshPhysicalMaterial({
    color: 0x1b3a48,
    roughness: 0.08,
    metalness: 0.12,
    transmission: 0.18,
    thickness: 1.4,
    transparent: true,
    opacity: 0.86,
    normalMap: textures.waterNormal,
    normalScale: new THREE.Vector2(0.45, 0.45),
    envMapIntensity: 1.1,
  });
  const mesh = new THREE.Mesh(geo, mat);
  mesh.position.y = 1.6;
  mesh.receiveShadow = true;
  return mesh;
}

function createClouds(textures) {
  const group = new THREE.Group();
  const mat = new THREE.SpriteMaterial({
    map: textures.cloud,
    transparent: true,
    depthWrite: false,
    opacity: 0.72,
    color: 0xffe2c8,
  });

  for (let i = 0; i < 48; i++) {
    const sprite = new THREE.Sprite(mat.clone());
    const a = (i / 48) * Math.PI * 2;
    const r = 70 + (i % 9) * 16 + (i * 13) % 36;
    sprite.position.set(Math.cos(a) * r, 22 + (i % 7) * 5.5, Math.sin(a * 1.3) * r);
    const s = 18 + (i % 5) * 7;
    sprite.scale.set(s * 1.7, s * 0.85, 1);
    sprite.material.opacity = 0.22 + (i % 5) * 0.06;
    sprite.userData.speed = 0.4 + (i % 7) * 0.08;
    sprite.userData.baseX = sprite.position.x;
    group.add(sprite);
  }

  const sea = new THREE.Group();
  for (let i = 0; i < 28; i++) {
    const sprite = new THREE.Sprite(mat.clone());
    sprite.position.set((i % 7) * 34 - 110, 14 + (i % 3) * 2.2, Math.floor(i / 7) * 36 - 70);
    sprite.scale.set(42, 14, 1);
    sprite.material.opacity = 0.28;
    sprite.material.color.set(0xffd2b0);
    sea.add(sprite);
  }
  group.add(sea);
  return group;
}

function createEmbers() {
  const count = 180;
  const positions = new Float32Array(count * 3);
  for (let i = 0; i < count; i++) {
    positions[i * 3] = (Math.random() - 0.5) * 180;
    positions[i * 3 + 1] = 10 + Math.random() * 70;
    positions[i * 3 + 2] = (Math.random() - 0.5) * 180;
  }
  const geo = new THREE.BufferGeometry();
  geo.setAttribute("position", new THREE.BufferAttribute(positions, 3));
  const mat = new THREE.PointsMaterial({
    color: 0xffb066,
    size: 0.12,
    transparent: true,
    opacity: 0.7,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
  });
  return new THREE.Points(geo, mat);
}

function createDistantPeaks() {
  const group = new THREE.Group();
  const mat = new THREE.MeshStandardMaterial({
    color: 0x3a2a32,
    roughness: 1,
    metalness: 0,
    flatShading: true,
  });
  for (let i = 0; i < 16; i++) {
    const h = 40 + (i % 5) * 12;
    const mesh = new THREE.Mesh(new THREE.ConeGeometry(18 + (i % 4) * 6, h, 5), mat);
    const a = (i / 16) * Math.PI * 2;
    mesh.position.set(Math.cos(a) * 210, h * 0.28, Math.sin(a) * 210);
    mesh.rotation.y = a;
    group.add(mesh);
  }
  return group;
}

export function createWorld(textures) {
  const group = new THREE.Group();
  const sky = createSky();
  const terrain = createTerrain(textures);
  const water = createWater(textures);
  const clouds = createClouds(textures);
  const embers = createEmbers();
  const peaks = createDistantPeaks();

  group.add(sky.mesh, terrain, water, clouds);

  const sunLight = new THREE.DirectionalLight(0xffc089, 3.1);
  sunLight.position.copy(SUN_DIR).multiplyScalar(120);
  sunLight.castShadow = true;
  sunLight.shadow.mapSize.set(2048, 2048);
  sunLight.shadow.camera.near = 10;
  sunLight.shadow.camera.far = 280;
  sunLight.shadow.camera.left = -70;
  sunLight.shadow.camera.right = 70;
  sunLight.shadow.camera.top = 70;
  sunLight.shadow.camera.bottom = -70;
  sunLight.shadow.bias = -0.00025;
  sunLight.shadow.normalBias = 0.04;

  const hemi = new THREE.HemisphereLight(0xffd2b0, 0x3a3028, 1.35);
  const fill = new THREE.DirectionalLight(0x8eadd8, 0.7);
  fill.position.set(40, 30, 50);
  const rim = new THREE.DirectionalLight(0xff7a45, 1.8);
  rim.position.set(30, 18, -40);
  const bounce = new THREE.PointLight(0xff8844, 2.2, 90, 2);
  const key = new THREE.PointLight(0xffe0b8, 4.2, 48, 2);

  group.add(sunLight, hemi, fill, rim, bounce, key);

  function update(dt, time, dragonPos) {
    sky.uniforms.uTime.value = time;
    water.material.normalMap.offset.x = time * 0.015;
    water.material.normalMap.offset.y = time * 0.01;
    clouds.children.forEach((child, i) => {
      if (child.isSprite) {
        child.position.x = child.userData.baseX + Math.sin(time * 0.05 + i) * 6;
      }
    });
    embers.rotation.y = time * 0.02;
    const epos = embers.geometry.attributes.position;
    for (let i = 0; i < epos.count; i++) {
      let y = epos.getY(i) + dt * (0.6 + (i % 5) * 0.15);
      if (y > 86) y = 8;
      epos.setY(i, y);
    }
    epos.needsUpdate = true;

    sunLight.position.copy(dragonPos).addScaledVector(SUN_DIR, 90);
    sunLight.target.position.copy(dragonPos);
    sunLight.target.updateMatrixWorld();
    bounce.position.copy(dragonPos).add(new THREE.Vector3(0, -4, 0));
    key.position.copy(dragonPos).add(new THREE.Vector3(-6, 8, 8));
  }

  return { group, sky, terrain, water, clouds, sunLight, update };
}

export function keepAboveTerrain(pos, clearance = 10) {
  const h = terrainHeight(pos.x, pos.z) + clearance;
  if (pos.y < h) pos.y = h;
  return pos;
}
