// The metropolis: thousands of towers in one instanced draw call.
//
// Facades are not modelled window by window. A shader on the building boxes
// lays out floors, bays, storefronts and neon trim from world position, and
// uses interior mapping so lit windows show rooms with depth.
import * as THREE from 'three';
import { rng, clamp, hash1 } from '../core/util.js';
import { SHARED, patchWorld, weathered } from './materials.js';
import { fogFadeGLSL } from '../core/fog.js';

// ---------------------------------------------------------------------------
// Layout constants shared with the street.
export const AVENUE_HALF = 12; // building fronts at x = ±12
export const ROAD_HALF = 7; // kerbs at x = ±7
export const SIDEWALK_Y = 0.15;
// Cross streets: centred at z = 52 + 98k, 12 m wide.
export const crossStreetCenter = (k) => 52 + 98 * k;
// North-south streets: centred at x = ±(90 + 86j), 16 m wide.
const nsStreetCenter = (j) => 90 + 86 * j;

// Lots on the hero block, placed by hand for the story.
export const HERO_LOTS = [
  { id: 'memory', side: -1, z0: -18, z1: 2, depth: 18, h: 30, style: 0.12, tint: [0.44, 0.3, 0.24], lit: 0.025, base: 4.2 },
  { id: 'flower', side: -1, z0: 2, z1: 12, depth: 16, h: 46, style: 0.2, tint: [0.5, 0.48, 0.44], lit: 0.04 },
  { id: 'shelter', side: -1, z0: 12, z1: 28, depth: 20, h: 62, style: 0.45, tint: [0.36, 0.37, 0.4], lit: 0.05 },
  { id: 'pharmacy', side: -1, z0: 28, z1: 46, depth: 22, h: 88, style: 0.8, tint: [0.2, 0.22, 0.25], lit: 0.05, neon: 1 },
  { id: 'noodles', side: -1, z0: -40, z1: -18, depth: 18, h: 40, style: 0.28, tint: [0.47, 0.44, 0.4], lit: 0.05 },
  { id: 'hotel', side: 1, z0: -40, z1: -22, depth: 20, h: 70, style: 0.55, tint: [0.4, 0.38, 0.36], lit: 0.06 },
  { id: 'arcade', side: 1, z0: -22, z1: -6, depth: 16, h: 34, style: 0.15, tint: [0.52, 0.46, 0.4], lit: 0.04 },
  { id: 'open24', side: 1, z0: -6, z1: 14, depth: 18, h: 52, style: 0.32, tint: [0.42, 0.42, 0.43], lit: 0.05 },
  { id: 'lumen', side: 1, z0: 14, z1: 30, depth: 24, h: 112, style: 0.85, tint: [0.16, 0.18, 0.21], lit: 0.07, neon: 1 },
  { id: 'motel', side: 1, z0: 30, z1: 46, depth: 18, h: 44, style: 0.22, tint: [0.46, 0.4, 0.36], lit: 0.05 },
];

const TINTS = [
  [0.42, 0.42, 0.43], [0.5, 0.47, 0.43], [0.34, 0.35, 0.38], [0.2, 0.22, 0.25],
  [0.44, 0.3, 0.25], [0.55, 0.53, 0.5], [0.28, 0.3, 0.3], [0.38, 0.34, 0.3],
];

function vnoise2(x, z) {
  const xi = Math.floor(x), zi = Math.floor(z);
  const xf = x - xi, zf = z - zi;
  const u = xf * xf * (3 - 2 * xf), v = zf * zf * (3 - 2 * zf);
  const h = (a, b) => hash1(a * 57.3 + b * 131.7);
  const a = h(xi, zi), b = h(xi + 1, zi), c = h(xi, zi + 1), d = h(xi + 1, zi + 1);
  return a + (b - a) * u + (c - a) * v + (a - b - c + d) * u * v;
}

const CLUSTERS = [
  { x: -420, z: -650, r: 260, h: 240 },
  { x: 520, z: -1150, r: 320, h: 300 },
  { x: -900, z: 380, r: 280, h: 190 },
  { x: 820, z: 520, r: 260, h: 170 },
  { x: 160, z: -2000, r: 420, h: 280 },
  { x: -350, z: -2700, r: 380, h: 360 },
  { x: -1500, z: -900, r: 380, h: 210 },
  { x: 1400, z: -2200, r: 420, h: 260 },
];

function heightAt(x, z) {
  let h = 18 + 46 * vnoise2(x / 260, z / 260) + 24 * vnoise2(x / 90 + 7, z / 90 - 3);
  for (const c of CLUSTERS) {
    const d2 = (x - c.x) ** 2 + (z - c.z) ** 2;
    h += c.h * Math.exp(-d2 / (c.r * c.r));
  }
  // Keep the hero street a canyon you can still see sky from.
  if (Math.abs(x) < 120 && Math.abs(z) < 220) h = clamp(h, 22, 120);
  return h;
}

// ---------------------------------------------------------------------------
// Layout generation: returns the boxes to instance and the lots that face the
// avenue (the street module dresses those with signs, awnings and clutter).
export function generateLayout() {
  const r = rng(1977);
  const boxes = [];
  const frontLots = [];

  const pushBuilding = (x0, x1, z0, z1, h, opts = {}) => {
    const w = x1 - x0, d = z1 - z0;
    const cx = (x0 + x1) / 2, cz = (z0 + z1) / 2;
    const seed = opts.seed ?? r();
    const style = opts.style ?? r();
    const tint = opts.tint ?? TINTS[Math.floor(r() * TINTS.length)];
    const lit = opts.lit ?? 0.03 + r() * 0.085;
    const neon = opts.neon ?? (r() < 0.075 ? 1 : 0);
    const base = opts.base ?? 0;
    const shade = 0.82 + r() * 0.3;
    const col = tint.map((c) => c * shade);
    const tiers = [];
    if (h > 95 && !opts.noTiers) {
      const t1 = h * (0.5 + r() * 0.15), t2 = h * (0.8 + r() * 0.08);
      const s2 = 0.72 + r() * 0.12, s3 = 0.45 + r() * 0.15;
      tiers.push([w, d, base, t1]);
      tiers.push([w * s2, d * s2, t1, t2]);
      tiers.push([w * s3, d * s3, t2, h]);
    } else {
      tiers.push([w, d, base, h]);
    }
    for (const [tw, td, y0, y1] of tiers) {
      // Avenue-front tiers keep their facade on the building line.
      let tcx = cx;
      if (opts.front === 1) tcx = x0 + tw / 2;
      if (opts.front === -1) tcx = x1 - tw / 2;
      boxes.push({ x: tcx, z: cz, w: tw, d: td, y0, y1, seed, style, col, lit, neon });
    }
    return { cx, cz, w, d, h, seed, style };
  };

  // Hand-placed hero lots.
  const manualRects = [];
  for (const L of HERO_LOTS) {
    const x0 = L.side > 0 ? AVENUE_HALF : -AVENUE_HALF - L.depth;
    const x1 = L.side > 0 ? AVENUE_HALF + L.depth : -AVENUE_HALF;
    manualRects.push([x0, x1, L.z0, L.z1]);
    pushBuilding(x0, x1, L.z0, L.z1, L.h, {
      style: L.style, tint: L.tint, lit: L.lit, neon: L.neon ?? 0, base: L.base ?? 0,
      front: L.side > 0 ? 1 : -1, noTiers: true, seed: hash1(L.z0 * 3.1 + L.side),
    });
    frontLots.push({ ...L, x0, x1, hero: true });
  }
  const overlapsManual = (x0, x1, z0, z1) =>
    manualRects.some(([a0, a1, b0, b1]) => x0 < a1 - 0.5 && x1 > a0 + 0.5 && z0 < b1 - 0.5 && z1 > b0 + 0.5);

  const split = (x0, x1, z0, z1, maxS, out) => {
    const w = x1 - x0, d = z1 - z0;
    if (w > maxS && w >= d) {
      const s = x0 + w * (0.35 + r() * 0.3);
      split(x0, s, z0, z1, maxS, out);
      split(s, x1, z0, z1, maxS, out);
    } else if (d > maxS) {
      const s = z0 + d * (0.35 + r() * 0.3);
      split(x0, x1, z0, s, maxS, out);
      split(x0, x1, s, z1, maxS, out);
    } else out.push([x0, x1, z0, z1]);
  };

  const XMAX = 2300, ZMIN = -3700, ZMAX = 2200;
  for (const side of [-1, 1]) {
    for (let j = 0; ; j++) {
      const inner = j === 0 ? AVENUE_HALF : nsStreetCenter(j - 1) + 8;
      const outer = nsStreetCenter(j) - 8;
      if (inner > XMAX) break;
      const bx0 = side > 0 ? inner : -outer;
      const bx1 = side > 0 ? outer : -inner;
      for (let k = -40; k <= 24; k++) {
        const bz0 = crossStreetCenter(k - 1) + 6;
        const bz1 = crossStreetCenter(k) - 6;
        if (bz1 < ZMIN || bz0 > ZMAX) continue;
        const bcx = (bx0 + bx1) / 2, bcz = (bz0 + bz1) / 2;
        // The avenue continues towards the sunrise; elsewhere the city fades out in a rough ellipse.
        const dist = Math.hypot(bcx / 1.0, bcz > 0 ? bcz / 0.95 : bcz / 1.45);
        const onAvenue = j === 0;
        if (dist > 2600 && !(onAvenue && bcz < 0 && bcz > ZMIN)) continue;
        const far = dist > 1100;
        const maxS = far ? 50 + r() * 24 : 24 + r() * 14;
        const lots = [];
        split(bx0, bx1, bz0, bz1, maxS, lots);
        for (const [x0, x1, z0, z1] of lots) {
          if (overlapsManual(x0, x1, z0, z1)) continue;
          const lcx = (x0 + x1) / 2, lcz = (z0 + z1) / 2;
          let h = heightAt(lcx, lcz) * (0.6 + r() * 0.75);
          if (far && h < 45 && r() < 0.8) continue; // hidden in fog anyway
          h = Math.max(10, h);
          const touchesAvenue = onAvenue && (side > 0 ? Math.abs(x0 - AVENUE_HALF) < 0.01 : Math.abs(x1 + AVENUE_HALF) < 0.01);
          const m = () => (r() < 0.3 ? 0 : r() * 2.2);
          const ax0 = touchesAvenue && side > 0 ? x0 : x0 + m();
          const ax1 = touchesAvenue && side < 0 ? x1 : x1 - m();
          const az0 = z0 + m(), az1 = z1 - m();
          if (ax1 - ax0 < 6 || az1 - az0 < 6) continue;
          const b = pushBuilding(ax0, ax1, az0, az1, h, { front: touchesAvenue ? (side > 0 ? 1 : -1) : 0 });
          if (touchesAvenue && Math.abs(lcz) < 190) {
            frontLots.push({ id: 'p', side, z0: az0, z1: az1, x0: ax0, x1: ax1, h, depth: ax1 - ax0, style: b.style, hero: false });
          }
        }
      }
    }
  }

  // A skybridge across the avenue.
  boxes.push({ x: 0, z: -72, w: AVENUE_HALF * 2, d: 6, y0: 17, y1: 21.5, seed: 0.37, style: 0.5, col: [0.3, 0.32, 0.34], lit: 0.08, neon: 0 });

  // Megastructures on the horizon give the city its scale.
  const megas = [
    { x: 270, z: -2450, s: 150, h: 1000 },
    { x: -1350, z: -1750, s: 130, h: 840 },
    { x: 1550, z: -650, s: 120, h: 720 },
    { x: -1750, z: 950, s: 120, h: 780 },
    { x: 980, z: -3300, s: 140, h: 900 },
  ];
  for (const M of megas) {
    const tiers = [[1, 0, 0.38], [0.72, 0.38, 0.7], [0.5, 0.7, 0.93]];
    for (const [s, a, b] of tiers) {
      boxes.push({
        x: M.x, z: M.z, w: M.s * s, d: M.s * s, y0: M.h * a, y1: M.h * b,
        seed: hash1(M.x), style: 0.9, col: [0.14, 0.16, 0.19], lit: 0.08, neon: 1,
      });
    }
  }
  return { boxes, frontLots, megas };
}

// ---------------------------------------------------------------------------
// Facade material.
const FACADE_PARS = /* glsl */ `
attribute vec4 aBld;
varying vec4 vBld;
varying vec3 vBoxLocal;
varying vec3 vBoxHalf;
`;
const FACADE_VERT = /* glsl */ `
  vBld = aBld;
  #ifdef USE_INSTANCING
    vec3 _sc = vec3( length( instanceMatrix[ 0 ].xyz ), length( instanceMatrix[ 1 ].xyz ), length( instanceMatrix[ 2 ].xyz ) );
  #else
    vec3 _sc = vec3( 1.0 );
  #endif
  vBoxHalf = _sc * 0.5;
  vBoxLocal = position * _sc;
`;

const FACADE_FRAG_PARS = /* glsl */ `
varying vec4 vBld;
varying vec3 vBoxLocal;
varying vec3 vBoxHalf;
uniform float uNeon;

vec3 roomInterior( vec2 lc, vec3 d, float rnd, vec3 lightCol ) {
  vec3 p = vec3( lc * 2.0 - 1.0, 0.0 );
  d.z = max( d.z, 0.04 );
  float depth = 1.3 + rnd * 1.4;
  float tx = abs( d.x ) > 1e-4 ? ( sign( d.x ) - p.x ) / d.x : 1e5;
  float ty = abs( d.y ) > 1e-4 ? ( sign( d.y ) - p.y ) / d.y : 1e5;
  float tz = depth / d.z;
  float t = min( min( tx, ty ), tz );
  vec3 h = p + d * t;
  vec3 col;
  if ( t == tz ) {
    col = mix( vec3( 0.52, 0.46, 0.4 ), vec3( 0.36, 0.4, 0.44 ), rnd );
    float cab = step( abs( h.x - ( rnd * 1.2 - 0.6 ) ), 0.38 ) * step( h.y, -0.25 );
    col = mix( col, vec3( 0.1, 0.085, 0.075 ), cab );
    float pic = step( abs( h.x + 0.4 - rnd * 0.8 ), 0.17 ) * step( abs( h.y - 0.35 ), 0.12 );
    col = mix( col, vec3( 0.62, 0.36, 0.24 ), pic );
  } else if ( t == ty ) {
    col = d.y < 0.0 ? vec3( 0.2, 0.15, 0.11 ) * ( 0.8 + 0.2 * step( 0.5, fract( h.z * 3.0 ) ) ) : vec3( 0.62, 0.6, 0.56 );
  } else {
    col = vec3( 0.42, 0.4, 0.37 ) * ( 0.85 + 0.15 * step( 0.5, fract( h.z * 0.8 + rnd ) ) );
  }
  vec3 lampPos = vec3( 0.0, 0.85, depth * 0.45 );
  float lamp = 1.3 / ( 1.0 + 3.0 * dot( h - lampPos, h - lampPos ) );
  col *= lightCol * ( 0.22 + lamp );
  col *= 1.0 - 0.4 * clamp( h.z / depth, 0.0, 1.0 );
  float cl = 0.06 + rnd * 0.32, cr = 0.06 + fract( rnd * 7.0 ) * 0.32;
  float curtain = 1.0 - step( cl, lc.x ) * step( lc.x, 1.0 - cr );
  col = mix( col, lightCol * vec3( 0.9, 0.72, 0.55 ) * 0.5, curtain * step( 0.35, rnd ) );
  return col;
}

vec3 neonHue( float s ) {
  s = fract( s * 4.37 );
  return s < 0.3 ? vec3( 1.0, 0.08, 0.55 ) : s < 0.55 ? vec3( 0.1, 0.8, 1.0 ) : s < 0.8 ? vec3( 0.55, 0.2, 1.0 ) : vec3( 1.0, 0.45, 0.1 );
}
`;

const FACADE_FRAG = /* glsl */ `
{
  vec3 N = normalize( vWNrm );
  vec3 wp = vWPos;
  float seed = vBld.x, litRatio = vBld.y, style = vBld.z, neonFlag = vBld.w;
  float camDist = length( wp - cameraPosition );
  vec3 wall = diffuseColor.rgb;
  vec4 nz = triNoise( wp, N, 0.045 );
  float rough = 0.9;
  float metal = 0.0;
  vec3 emis = vec3( 0.0 );
  float dawnDim = mix( 1.0, 0.3, uDawn );

  if ( abs( N.y ) > 0.5 ) {
    // Roofs: gravel, standing water, moss.
    float puddle = smoothstep( 0.6, 0.66, texture2D( uNoise, wp.xz * 0.021 ).a );
    wall *= 0.5 + nz.g * 0.35;
    wall = mix( wall, vec3( 0.055, 0.085, 0.03 ), smoothstep( 0.5, 0.78, nz.r ) * 0.7 );
    wall *= mix( 1.0, 0.7, uWet );
    rough = mix( 0.92, 0.22, puddle * max( uWet, 0.6 ) );
    if ( N.y < -0.5 ) wall *= 0.35;
  } else {
    bool xFace = abs( N.x ) > 0.5;
    float u = xFace ? vBoxLocal.z + vBoxHalf.z : vBoxLocal.x + vBoxHalf.x;
    float W = xFace ? vBoxHalf.z * 2.0 : vBoxHalf.x * 2.0;
    float base = wp.y - ( vBoxLocal.y + vBoxHalf.y );
    float top = base + vBoxHalf.y * 2.0;
    bool hasGround = base < 0.5;
    float gh = wp.y - base;
    float vv = gh - ( hasGround ? 4.2 : 0.0 );

    float sA = fract( style * 7.13 ), sB = fract( style * 3.71 ), sC = fract( style * 11.3 );
    float floorH = mix( 3.2, 4.3, sB );
    float nb = max( 1.0, floor( W / mix( 2.3, 4.6, sA ) ) );
    float bw = W / nb;
    vec2 cellF = vec2( u / bw, vv / floorH );
    vec2 cell = floor( cellF );
    vec2 lc = fract( cellF );
    float kind = style < 0.34 ? 0.0 : ( style < 0.67 ? 1.0 : 2.0 );
    vec2 win = kind < 0.5 ? vec2( mix( 0.45, 0.7, sC ), mix( 0.45, 0.6, sA ) )
             : ( kind < 1.5 ? vec2( 0.94, mix( 0.42, 0.6, sC ) ) : vec2( 0.965, 0.86 ) );
    vec2 lo = vec2( 0.5 - win.x * 0.5, kind < 1.5 ? 0.3 : 0.08 );
    vec2 hi = vec2( 0.5 + win.x * 0.5, lo.y + win.y );
    vec2 aa = fwidth( cellF ) * 1.25;
    float wm = smoothstep( lo.x - aa.x, lo.x + aa.x, lc.x ) * ( 1.0 - smoothstep( hi.x - aa.x, hi.x + aa.x, lc.x ) )
             * smoothstep( lo.y - aa.y, lo.y + aa.y, lc.y ) * ( 1.0 - smoothstep( hi.y - aa.y, hi.y + aa.y, lc.y ) );
    float corner = 0.45 + sC * 0.6;
    wm *= step( corner, u ) * step( corner, W - u ) * step( 1.1, top - wp.y ) * step( 0.0, vv );
    float far = smoothstep( 0.2, 0.6, max( aa.x, aa.y ) );

    // Wall weathering.
    float streak = texture2D( uNoise, vec2( u * 0.19 + seed * 7.0, wp.y * 0.011 ) ).a;
    wall *= 0.78 + nz.g * 0.38;
    wall *= mix( 1.0, 0.62, smoothstep( 0.45, 0.78, streak ) * 0.8 );
    if ( kind < 1.5 ) wall *= 1.0 - 0.22 * ( 1.0 - smoothstep( 0.0, 0.07 + aa.y, lc.y ) );
    float moss = smoothstep( 0.55, 0.82, nz.a + ( 1.0 - smoothstep( 0.0, 10.0, gh ) ) * 0.3 ) * ( 0.35 + fract( seed * 3.3 ) * 0.65 );
    wall = mix( wall, vec3( 0.05, 0.085, 0.03 ), moss );
    wall *= mix( 1.0, 0.7, uWet );
    rough = mix( 0.9, 0.5, uWet ) - streak * 0.12 * uWet;

    // Windows.
    float rnd = h21( cell + seed * 91.7 );
    float rnd2 = h21( cell.yx + seed * 13.3 + 7.1 );
    bool lit = rnd < litRatio;
    bool broken = rnd2 < 0.12;
    vec3 glass = kind > 1.5 ? vec3( 0.03, 0.04, 0.05 ) : vec3( 0.016, 0.018, 0.022 );
    // Rougher with distance: a cheap stand-in for filtering sharp reflections.
    float gRough = broken ? 0.95 : 0.06 + nz.g * 0.08 + smoothstep( 40.0, 400.0, camDist ) * 0.25;
    float gMetal = broken ? 0.0 : ( kind > 1.5 ? 0.45 : 0.15 );
    if ( broken ) glass = vec3( 0.004 );
    vec3 wEmis = vec3( 0.0 );
    if ( lit ) {
      float hue = h21( cell + 3.7 + seed );
      vec3 lightCol = hue < 0.62 ? vec3( 1.0, 0.68, 0.42 ) : ( hue < 0.88 ? vec3( 0.72, 0.84, 1.0 ) : vec3( 1.0, 0.62, 0.74 ) );
      float inten = ( 0.5 + rnd2 * 1.5 ) * dawnDim;
      float flick = step( 0.92, h21( cell + 1.3 ) ) * step( 0.55, fract( sin( floor( uTime * ( 4.0 + rnd * 18.0 ) ) * 12.9898 + rnd ) * 43758.5 ) );
      inten *= 1.0 - flick * 0.85;
      if ( camDist < 280.0 ) {
        vec3 R = xFace ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
        vec3 V = normalize( wp - cameraPosition );
        vec3 d = vec3( dot( V, R ), V.y, dot( V, -N ) );
        vec2 wl = clamp( ( lc - lo ) / ( hi - lo ), 0.0, 1.0 );
        wEmis = roomInterior( wl, d, rnd2, lightCol ) * inten * 1.6;
      } else {
        wEmis = lightCol * inten * 0.6;
      }
    }
    vec3 avgEmis = vec3( 1.0, 0.64, 0.36 ) * litRatio * 0.55 * dawnDim * win.x * win.y;
    float wmN = wm * ( 1.0 - far );
    wall = mix( wall, glass, wmN );
    rough = mix( rough, gRough, wmN );
    metal = mix( metal, gMetal, wmN );
    emis = mix( wEmis * wm, avgEmis, far );
    wall = mix( wall, mix( wall, glass, win.x * win.y * 0.8 ), far );

    // Ground-floor storefronts.
    if ( hasGround && gh < 4.2 ) {
      float sbw = W / max( 1.0, floor( W / 5.2 ) );
      float sx = fract( u / sbw );
      float sid = floor( u / sbw );
      float glassM = step( 0.07, sx ) * step( sx, 0.93 ) * step( 0.32, gh ) * step( gh, 3.25 );
      float shutter = step( h21( vec2( sid, seed * 17.0 ) ), 0.58 );
      emis = vec3( 0.0 );
      metal = 0.0;
      if ( glassM > 0.5 ) {
        if ( shutter > 0.5 ) {
          wall = vec3( 0.3, 0.29, 0.27 ) * ( 0.72 + 0.28 * step( 0.5, fract( gh * 7.0 ) ) ) * ( 0.7 + nz.r * 0.6 );
          wall = mix( wall, vec3( 0.25, 0.12, 0.06 ), smoothstep( 0.5, 0.8, nz.a ) * 0.7 );
          rough = mix( 0.55, 0.35, uWet );
          metal = 0.55;
        } else {
          wall = vec3( 0.012, 0.013, 0.015 );
          rough = 0.05;
          metal = 0.2;
        }
      } else if ( gh > 3.25 ) {
        wall = vec3( 0.06, 0.06, 0.065 );
        rough = 0.6;
      } else {
        wall *= 0.7;
      }
    }

    // Neon trim on some towers; many tubes are dead or failing.
    if ( neonFlag > 0.5 ) {
      float alive = step( 0.45, fract( seed * 5.3 ) );
      float fl = fract( seed * 9.1 ) > 0.75 ? step( 0.25, fract( sin( floor( uTime * 9.0 ) * 78.233 + seed ) * 43758.5 ) ) : 1.0;
      float strip = 1.0 - smoothstep( 0.12, 0.12 + fwidth( u ) * 1.5 + 0.02, u );
      float band = step( top - 1.05, wp.y ) * step( wp.y, top - 0.88 );
      emis += neonHue( seed ) * max( strip * step( 0.5, fract( seed * 2.7 ) ), band ) * alive * fl * 3.0 * uNeon;
    }
  }
  diffuseColor.rgb = wall;
  roughnessFactor = clamp( rough, 0.03, 1.0 );
  metalnessFactor = metal;
  totalEmissiveRadiance += emis;
}
`;

export function createFacadeMaterial() {
  const m = new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.9, metalness: 0, envMapIntensity: 1.0 });
  m.onBeforeCompile = (shader) => {
    patchWorld(shader);
    shader.uniforms.uNeon = SHARED.uNeon;
    shader.vertexShader = shader.vertexShader
      .replace('#include <common>', `#include <common>\n${FACADE_PARS}`)
      .replace('#include <begin_vertex>', `#include <begin_vertex>\n${FACADE_VERT}`);
    shader.fragmentShader = shader.fragmentShader
      .replace('#include <common>', `#include <common>\n${FACADE_FRAG_PARS}`)
      .replace('#include <lights_physical_fragment>', `${FACADE_FRAG}\n#include <lights_physical_fragment>`);
  };
  m.customProgramCacheKey = () => 'facade-v1';
  return m;
}

// ---------------------------------------------------------------------------
// Blinking aviation lights on the tallest structures.
function createBeacons(points) {
  const geo = new THREE.BufferGeometry();
  const pos = new Float32Array(points.length * 3);
  const phase = new Float32Array(points.length);
  points.forEach((p, i) => {
    pos.set(p, i * 3);
    phase[i] = hash1(i * 7.7);
  });
  geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  geo.setAttribute('aPhase', new THREE.BufferAttribute(phase, 1));
  const mat = new THREE.ShaderMaterial({
    uniforms: { ...THREE.UniformsLib.fog, uTime: SHARED.uTime, uScale: { value: 600 } },
    vertexShader: /* glsl */ `
      #include <fog_pars_vertex>
      attribute float aPhase;
      uniform float uTime; uniform float uScale;
      varying float vOn;
      void main() {
        vec4 mvPosition = modelViewMatrix * vec4( position, 1.0 );
        gl_Position = projectionMatrix * mvPosition;
        float t = fract( uTime * 0.5 + aPhase );
        vOn = smoothstep( 0.0, 0.05, t ) * ( 1.0 - smoothstep( 0.12, 0.3, t ) );
        gl_PointSize = clamp( uScale / -mvPosition.z * 3.0, 2.0, 18.0 );
        #include <fog_vertex>
      }`,
    fragmentShader: /* glsl */ `
      #include <fog_pars_fragment>
      varying float vOn;
      void main() {
        vec2 c = gl_PointCoord - 0.5;
        float a = exp( -dot( c, c ) * 18.0 );
        gl_FragColor = vec4( vec3( 1.0, 0.08, 0.04 ) * a * ( 0.15 + vOn * 6.0 ), 1.0 );
        ${fogFadeGLSL}
      }`,
    transparent: true,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
    fog: true,
  });
  const pts = new THREE.Points(geo, mat);
  pts.frustumCulled = false;
  return pts;
}

// ---------------------------------------------------------------------------
// A derelict holographic advertisement still running on a tower: a slow
// jellyfish drifting in glitching light.
function createHoloAd(width, height) {
  const mat = new THREE.ShaderMaterial({
    uniforms: { ...THREE.UniformsLib.fog, uTime: SHARED.uTime, uNeon: SHARED.uNeon, uSeed: { value: 0 } },
    vertexShader: /* glsl */ `
      #include <fog_pars_vertex>
      varying vec2 vUv;
      void main() {
        vUv = uv;
        vec4 mvPosition = modelViewMatrix * vec4( position, 1.0 );
        gl_Position = projectionMatrix * mvPosition;
        #include <fog_vertex>
      }`,
    fragmentShader: /* glsl */ `
      #include <fog_pars_fragment>
      uniform float uTime; uniform float uNeon; uniform float uSeed;
      varying vec2 vUv;
      float hash( float n ) { return fract( sin( n ) * 43758.5453 ); }
      void main() {
        float t = uTime;
        vec2 uv = vUv;
        // Tracking glitches: horizontal bands jump sideways now and then.
        float band = floor( uv.y * 24.0 );
        float g = step( 0.93, hash( band + floor( t * 6.0 ) + uSeed ) );
        uv.x += ( hash( band * 3.1 + floor( t * 12.0 ) ) - 0.5 ) * 0.12 * g;
        vec2 p = ( uv - vec2( 0.5, 0.62 ) ) * vec2( 1.0, 1.6 );
        p.y += sin( t * 0.6 ) * 0.03;
        // Bell.
        float pulse = 1.0 + 0.06 * sin( t * 1.3 );
        float bell = length( p * vec2( 1.0, 1.35 ) / pulse );
        float dome = smoothstep( 0.33, 0.3, bell ) * step( -0.02, p.y );
        float rim = smoothstep( 0.03, 0.0, abs( bell - 0.31 ) ) * step( -0.03, p.y );
        // Tentacles.
        float ten = 0.0;
        for ( int i = 0; i < 7; i++ ) {
          float fi = float( i );
          float x0 = ( fi / 6.0 - 0.5 ) * 0.5;
          float y = -p.y;
          float sway = sin( y * 9.0 - t * 1.6 + fi ) * 0.04 * y * 2.0;
          float d = abs( p.x - x0 - sway );
          ten += smoothstep( 0.012, 0.0, d ) * step( 0.0, y ) * ( 1.0 - smoothstep( 0.2, 0.75, y ) );
        }
        vec3 cA = vec3( 0.2, 0.9, 1.0 ), cB = vec3( 1.0, 0.25, 0.8 );
        vec3 col = mix( cA, cB, uv.y + 0.2 * sin( t * 0.4 ) ) * ( dome * 0.35 + rim * 1.4 + ten * 0.9 );
        // Scanlines, noise, frame.
        col *= 0.75 + 0.25 * sin( vUv.y * 420.0 );
        col += vec3( 0.05, 0.1, 0.14 ) * step( 0.97, hash( floor( vUv.y * 300.0 ) + floor( t * 30.0 ) ) );
        float frame = step( 0.985, max( abs( vUv.x - 0.5 ), abs( vUv.y - 0.5 ) ) * 2.0 );
        col += cA * frame * 0.5;
        float flick = 0.75 + 0.25 * step( 0.15, hash( floor( t * 15.0 ) + uSeed ) );
        float dead = step( 0.985, hash( floor( t * 2.0 ) + uSeed * 3.0 ) );
        gl_FragColor = vec4( col * 1.8 * flick * ( 1.0 - dead ) * uNeon, 1.0 );
        ${fogFadeGLSL}
      }`,
    transparent: true,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
    side: THREE.DoubleSide,
    fog: true,
  });
  return new THREE.Mesh(new THREE.PlaneGeometry(width, height), mat);
}

// ---------------------------------------------------------------------------
export class City {
  constructor(scene) {
    const layout = generateLayout();
    this.layout = layout;
    const { boxes } = layout;
    // Draw near buildings first so the depth test rejects hidden facade pixels early.
    boxes.sort((a, b) => Math.hypot(a.x, a.z) - Math.hypot(b.x, b.z));

    const geo = new THREE.BoxGeometry(1, 1, 1);
    const aBld = new Float32Array(boxes.length * 4);
    const mat = createFacadeMaterial();
    const mesh = new THREE.InstancedMesh(geo, mat, boxes.length);
    const m4 = new THREE.Matrix4();
    const col = new THREE.Color();
    boxes.forEach((b, i) => {
      const h = b.y1 - b.y0;
      m4.makeScale(b.w, h, b.d).setPosition(b.x, b.y0 + h / 2, b.z);
      mesh.setMatrixAt(i, m4);
      mesh.setColorAt(i, col.setRGB(b.col[0], b.col[1], b.col[2]));
      aBld.set([b.seed, b.lit, b.style, b.neon], i * 4);
    });
    geo.setAttribute('aBld', new THREE.InstancedBufferAttribute(aBld, 4));
    mesh.castShadow = true;
    mesh.receiveShadow = true;
    mesh.frustumCulled = false;
    scene.add(mesh);
    this.buildings = mesh;
    this.count = boxes.length;

    this._buildRooftops(scene, boxes);
    this._buildMegaDetails(scene, layout.megas);

    // Holographic advertisements.
    this.ads = [];
    const ad1 = createHoloAd(26, 40);
    ad1.position.set(AVENUE_HALF - 0.6, 64, 22);
    ad1.rotation.y = -Math.PI / 2;
    const ad2 = createHoloAd(120, 180);
    ad2.position.set(-470, 300, -575);
    ad2.material.uniforms.uSeed.value = 3;
    const ad3 = createHoloAd(90, 140);
    ad3.position.set(560, 360, -1060);
    ad3.material.uniforms.uSeed.value = 7;
    for (const a of [ad1, ad2, ad3]) {
      a.renderOrder = 6;
      scene.add(a);
      this.ads.push(a);
    }
  }

  _buildRooftops(scene, boxes) {
    const r = rng(404);
    const units = [];
    const tanks = [];
    const masts = [];
    const beacons = [];
    // Only the top tier of each building gets roof clutter.
    const tops = new Map();
    for (const b of boxes) {
      const key = `${b.seed}`;
      const t = tops.get(key);
      if (!t || b.y1 > t.y1) tops.set(key, b);
    }
    for (const b of tops.values()) {
      const dist = Math.hypot(b.x, b.z);
      if (b.y1 > 150) beacons.push([b.x, b.y1 + 0.5, b.z]);
      if (dist > 1200) continue;
      const n = 1 + Math.floor(r() * 3);
      for (let i = 0; i < n; i++) {
        const w = 2 + r() * Math.min(8, b.w * 0.3), d = 2 + r() * Math.min(8, b.d * 0.3), h = 1.2 + r() * 2.8;
        units.push([b.x + (r() - 0.5) * (b.w - w) * 0.8, b.y1 + h / 2, b.z + (r() - 0.5) * (b.d - d) * 0.8, w, h, d]);
      }
      if (r() < 0.35) {
        const s = 2 + r() * 2.5;
        tanks.push([b.x + (r() - 0.5) * b.w * 0.5, b.y1 + s * 0.65, b.z + (r() - 0.5) * b.d * 0.5, s]);
      }
      if (b.y1 > 70 && r() < 0.45) {
        const h = 8 + r() * (b.y1 > 200 ? 60 : 18);
        masts.push([b.x + (r() - 0.5) * b.w * 0.4, b.y1 + h / 2, b.z + (r() - 0.5) * b.d * 0.4, h]);
        beacons.push([masts[masts.length - 1][0], b.y1 + h, masts[masts.length - 1][2]]);
      }
    }
    const roofMat = weathered({ color: 0x55585c, roughness: 0.7, metalness: 0.4, grime: 0.7, moss: 0.15, name: 'roof' });
    const m4 = new THREE.Matrix4();
    const mk = (geo, list, fn) => {
      const mesh = new THREE.InstancedMesh(geo, roofMat, Math.max(1, list.length));
      list.forEach((it, i) => mesh.setMatrixAt(i, fn(it)));
      mesh.count = list.length;
      mesh.castShadow = true;
      mesh.receiveShadow = true;
      mesh.frustumCulled = false;
      scene.add(mesh);
      return mesh;
    };
    mk(new THREE.BoxGeometry(1, 1, 1), units, ([x, y, z, w, h, d]) => m4.makeScale(w, h, d).setPosition(x, y, z));
    mk(new THREE.CylinderGeometry(0.5, 0.5, 1.3, 14), tanks, ([x, y, z, s]) => m4.makeScale(s, s, s).setPosition(x, y, z));
    mk(new THREE.CylinderGeometry(0.12, 0.3, 1, 6), masts, ([x, y, z, h]) => m4.makeScale(1, h, 1).setPosition(x, y, z));
    this.beacons = createBeacons(beacons);
    scene.add(this.beacons);
  }

  _buildMegaDetails(scene, megas) {
    // Rings and spires crown the megastructures.
    const metal = weathered({ color: 0x2a2e33, roughness: 0.45, metalness: 0.8, grime: 0.5, moss: 0.0, name: 'megaMetal' });
    const glow = new THREE.MeshBasicMaterial({ color: new THREE.Color(0.3, 1.6, 2.2) });
    const beacons = [];
    for (const M of megas) {
      const ring = new THREE.Mesh(new THREE.TorusGeometry(M.s * 0.72, 5, 8, 64), metal);
      ring.rotation.x = Math.PI / 2;
      ring.position.set(M.x, M.h * 0.7, M.z);
      scene.add(ring);
      const band = new THREE.Mesh(new THREE.TorusGeometry(M.s * 0.72, 1.2, 6, 64), glow);
      band.rotation.x = Math.PI / 2;
      band.position.set(M.x, M.h * 0.7 - 4.5, M.z);
      scene.add(band);
      const spire = new THREE.Mesh(new THREE.CylinderGeometry(0.8, 6, M.h * 0.16, 8), metal);
      spire.position.set(M.x, M.h * 0.93 + M.h * 0.08, M.z);
      spire.castShadow = true;
      scene.add(spire);
      beacons.push([M.x, M.h * 1.01, M.z], [M.x + M.s * 0.25, M.h * 0.93 + 1, M.z + M.s * 0.25]);
    }
    const b = createBeacons(beacons);
    b.material.uniforms.uScale.value = 2400;
    scene.add(b);
  }
}
