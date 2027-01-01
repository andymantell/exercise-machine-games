// Draws the blocks of granite and the wrack that src/scilly/blocks.js lays out for each square of rocky ground near the eye. Every block is one worn box, given its
// true size, broken corners and dents on the graphics card, so no two are alike and none is stretched. What it wears comes from where it is: wrack below the
// tides, clean stone, black lichen in the splash, orange, then grey. The scans: docs/assets.md.
//
// createStones(ctx) resolves to { group, material, put(name, x, z, blocks), drop(name), show(name, on), update(camera) }
import * as THREE from 'three';
import { KIND_GLSL } from './flowerland.js';
import { COVER, WEEDY, groundTextures } from './ground.js';
import { CAST, MAT, LINE, BED } from '../scilly/blocks.js';
import { mirror } from './close.js';
import { loadScans } from './scans.js';
import { WASH_GLSL } from '../sea/wash.js';

const LEVELS = [[5, 3], [2, 2], [1, 1], [1, 0]]; // each drawing of a block: pieces across the middle of a side, and round each edge
const BIG = [35, 110, 420], SMALL = [14, 45, 90]; // m, times the detail: how far each of the first three serves
const LEAST = 0.0026; // of its distance: how big across a small stone must be to be worth drawing
const FINE = 0.9; // the detail setting from which rock has its scanned surface
const SPECKS = 420, TUFTS = 110; // m, times the detail: where the small stones and the wrack's own fronds stop

// A box from -1 to 1, its lines drawn in towards the edges: a corner is |v| over ROUND.
const ROUND = 0.7;
export function box(mid, edge) {
  const line = []; for (let i = 0; i < edge; i++) line.push(-1 + ((1 - ROUND) * i) / edge); for (let i = 0; i <= mid; i++) line.push(edge ? -ROUND + (2 * ROUND * i) / mid : -1 + (2 * i) / mid); for (let i = 1; i <= edge; i++) line.push(ROUND + ((1 - ROUND) * i) / edge);
  const n = line.length, at = [], index = [], seen = new Map();
  const put = (p) => { const k = p.map((v) => v.toFixed(4)).join(); if (!seen.has(k)) { seen.set(k, at.length / 3); at.push(...p); } return seen.get(k); };
  for (let a = 0; a < 3; a++) for (const s of [-1, 1]) for (let j = 0; j < n - 1; j++) for (let i = 0; i < n - 1; i++) {
    const p = (u, v) => { const q = [0, 0, 0]; q[a] = s; q[(a + 1) % 3] = line[u]; q[(a + 2) % 3] = line[v]; return put(q); }, [q, r, t, w] = [p(i, j), p(i + 1, j), p(i, j + 1), p(i + 1, j + 1)];
    index.push(...(s > 0 ? [q, r, w, q, w, t] : [q, w, r, q, t, w]));
  }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(at, 3)); g.setAttribute('normal', g.attributes.position); return g.setIndex(index); // three.js shades flat what has no normals
}

const HASH = /* glsl */ `
float hash1(float n) { return fract(sin(n * 12.9898 + 4.1414) * 43758.5453); }
float hash3(vec3 p) { p = fract(p * 0.1031); p += dot(p, p.zyx + 31.32); return fract((p.x + p.y) * p.z); }
float noise3(vec3 p) { vec3 i = floor(p), f = p - i; f = f * f * (3.0 - 2.0 * f);
  return mix(mix(mix(hash3(i), hash3(i + vec3(1,0,0)), f.x), mix(hash3(i + vec3(0,1,0)), hash3(i + vec3(1,1,0)), f.x), f.y), mix(mix(hash3(i + vec3(0,0,1)), hash3(i + vec3(1,0,1)), f.x), mix(hash3(i + vec3(0,1,1)), hash3(i + vec3(1,1,1)), f.x), f.y), f.z); }`;
const SHAPE = /* glsl */ `
attribute vec4 at; attribute vec4 look; attribute vec4 lie;${HASH}
varying vec3 vWorld; varying vec3 vOwn; varying vec3 vOwnN; varying vec4 vBlock; flat varying vec3 vAlong; flat varying vec3 vUp;
// Where a point of the box ends up. No two sides of the stone are left square to each other: it is swelled towards an egg, drawn in or out towards its top, made
// thicker at one end, leant, cut across its corners by joints that run any way, and worn.
vec3 form(vec3 q, vec3 size, float round_, float id) {
  q /= max(max(abs(q.x), abs(q.y)), abs(q.z)); float least = min(size.x, min(size.y, size.z)), r = max(0.02, round_ * least), t0 = ${ROUND};
  vec3 core = size - r, s = sign(q), a = abs(q), d = max(a - t0, 0.0) / (1.0 - t0), p = s * core * min(a / t0, 1.0) + normalize(s * d + 1e-5) * r * step(1e-4, dot(d, d));
  float egg = step(0.998, round_); // the great single boulders
  p = mix(p, normalize(q) * size * 1.12, 0.10 + 0.42 * round_ * round_ + 0.45 * egg);
  vec3 u = p / size, k = vec3(hash1(id), hash1(id + 1.7), hash1(id + 3.1)) - 0.5, m = vec3(hash1(id + 4.3), hash1(id + 5.9), hash1(id + 7.7)) - 0.5;
  p.y *= 1.0 + (0.62 * k.x * u.x + 0.62 * k.y * u.z) * step(0.0, u.y); p.xz *= 1.0 - u.y * (0.10 + 0.34 * vec2(k.z, m.x)); p.x *= 1.0 + 0.5 * m.y * u.z; p.z *= 1.0 + 0.5 * m.z * u.x;
  p.xz += p.zx * vec2(0.5 * (hash1(id + 9.1) - 0.5), 0.0);
  float soft = (0.04 + 0.12 * round_) * least;
  for (int i = 0; i < 7; i++) {
    float e = id + float(i) * 57.0, turn = (float(i) + 0.9 * hash1(e)) * 1.2566; vec3 c = i < 5 ? normalize(vec3(cos(turn), 0.75 * (hash1(e + 1.0) - 0.4), sin(turn))) : normalize(vec3(hash1(e) - 0.5, 0.55, hash1(e + 1.0) - 0.5));
    float reach = length(c * size) * (0.74 + 0.10 * egg + 0.34 * hash1(e + 3.0)), over = dot(p, c) - reach; p -= c * 0.5 * (over + sqrt(over * over + soft * soft));
  }
  vec3 w = (p + id * 7.3) / max(least, 0.35); p += normalize(p / size) * ((noise3(w * 0.9) - 0.5) * 0.30 + (noise3(w * 2.3 + 11.0) - 0.5) * 0.15 + (noise3(w * 5.1 + 23.0) - 0.5) * 0.06) * least;
  return p;
}
void stone(out vec3 p, out vec3 n) {
  vec3 size = look.xzy * 0.0322, q = position; float id = lie.w, round_ = look.w / 255.0; p = form(q, size, round_, id);
  vec3 f = abs(q.x) > 0.999 ? vec3(0, 1, 0) : vec3(1, 0, 0), t = normalize(cross(q, f)), v = normalize(cross(q, t)); // how it lies: from two points close by
  n = normalize(cross(form(q + 0.09 * t, size, round_, id) - form(q - 0.09 * t, size, round_, id), form(q + 0.09 * v, size, round_, id) - form(q - 0.09 * v, size, round_, id))); n *= sign(dot(n, p / size) + 1e-6);
}
mat3 laid() { float a = lie.x / 255.0 * 6.2831853, c = cos(a), s = sin(a); vec2 lean = (lie.yz - 128.0) / 127.0 * 1.2; vec3 u = normalize(vec3(1.0, lean.x, 0.0)), v = vec3(0.0, lean.y, 1.0), up = normalize(cross(v, u)); v = cross(u, up);
  mat3 turn = mat3(c, 0, s, 0, 1, 0, -s, 0, c); return turn * mat3(u, up, v); }`;
const PLACE = /* glsl */ `
  vec3 own, ownN; stone(own, ownN); mat3 way = laid(); float tall = look.z * 0.03;
  vec3 transformed = way * (own - vec3(0.0, tall, 0.0)) + vec3(at.x, at.z, at.y) * 0.01;`;

const LOOKS = /* glsl */ `
uniform sampler2D uNoise; uniform float uTime; uniform vec3 uSkyHorizon; uniform highp sampler2DArray uScanColour, uScanShape; uniform float uScans;
varying vec3 vWorld; varying vec3 vOwn; varying vec3 vOwnN; varying vec4 vBlock; flat varying vec3 vAlong; flat varying vec3 vUp; vec3 gBump; float gRough;${HASH}${WASH_GLSL}
// One scan from three sides: colour about 1, then the way its face turns, in the block's own frame.
vec4 scan(float layer, vec3 p, vec3 n, float size, out vec3 turn, out float rough) {
  vec3 w = pow(abs(n), vec3(5.0)); w /= w.x + w.y + w.z; vec4 c = vec4(0.0); turn = vec3(0.0); rough = 0.0; vec2 dx, dy;
  vec3 q = p / size, qx = dFdx(q), qy = dFdy(q);
  if (w.x > 0.08) { vec4 b = textureGrad(uScanShape, vec3(q.zy, layer), qx.zy, qy.zy); c += w.x * textureGrad(uScanColour, vec3(q.zy, layer), qx.zy, qy.zy); turn += w.x * vec3(0.0, b.y - 0.5, b.x - 0.5); rough += w.x * b.z * b.w; }
  if (w.y > 0.08) { vec4 b = textureGrad(uScanShape, vec3(q.xz, layer), qx.xz, qy.xz); c += w.y * textureGrad(uScanColour, vec3(q.xz, layer), qx.xz, qy.xz); turn += w.y * vec3(b.x - 0.5, 0.0, b.y - 0.5); rough += w.y * b.z * b.w; }
  if (w.z > 0.08) { vec4 b = textureGrad(uScanShape, vec3(q.xy, layer), qx.xy, qy.xy); c += w.z * textureGrad(uScanColour, vec3(q.xy, layer), qx.xy, qy.xy); turn += w.z * vec3(b.x - 0.5, b.y - 0.5, 0.0); rough += w.z * b.z * b.w; }
  c.rgb *= 2.0; return c;
}`;
const COLOUR = /* glsl */ `
  float far = length(vWorld - cameraPosition), id = floor(vBlock.x + 0.5), y = vWorld.y; vec3 own = vOwn + id * vec3(1.37, 2.11, 0.73), ownN = normalize(vOwnN); vec2 xz = vWorld.xz;
  vec4 broad = texture2D(uNoise, xz * 0.0071), mid = texture2D(uNoise, xz * 0.031 + 0.3), fine = texture2D(uNoise, own.xz * 0.37 + own.y * 0.21); gBump = vec3(0.0); gRough = 0.9;
  float up = normalize((vec4(vNormal, 0.0) * viewMatrix).xyz).y, own1 = hash1(id), own2 = hash1(id + 9.0), wander = (mid.r - 0.5) * 1.1 + (fine.r - 0.5) * 0.5;
  float shore = (1.0 - smoothstep(4.5, 9.0, y + wander * 3.0)) * (1.0 - vBlock.w), weedy = 1.0 - smoothstep(0.15, 0.85, y + wander);
  vec3 t1 = vec3(0.0), t2 = vec3(0.0); float r1 = 0.9, r2 = 0.9; vec4 grey = vec4(1.0, 1.0, 1.0, 0.5), raw = grey; float close = 1.0 - smoothstep(120.0, 260.0, far);
  if (uScans > 0.5 && close > 0.0) { raw = scan(1.0, own, ownN, 1.7, t1, r1); if (shore < 1.0) grey = scan(0.0, own, ownN, 1.9, t2, r2); raw = mix(vec4(1.0, 1.0, 1.0, 0.5), raw, close); grey = mix(vec4(1.0, 1.0, 1.0, 0.5), grey, close); }
  // Clean granite of the shore: buff to pale grey, each stone its own.
  vec3 clean = mix(vec3(0.27, 0.200, 0.135), vec3(0.30, 0.262, 0.215), own1) * (0.62 + 0.6 * own2) * mix(vec3(1.0), raw.rgb, 0.75);
  clean *= 0.82 + 0.36 * fine.b;
  vec3 old = mix(vec3(0.165, 0.163, 0.140), vec3(0.255, 0.248, 0.220), own1 * 0.5 + 0.5 * fine.b) * grey.rgb * (0.85 + 0.3 * own2); // grown over with lichen
  float crust = smoothstep(0.5, 0.62, fine.r * 0.55 + grey.a * 0.3 + mid.b * 0.25); old = mix(old, vec3(0.36, 0.36, 0.31) * (0.75 + 0.3 * fine.b), crust * 0.45);
  float moss = smoothstep(0.56, 0.7, mid.g * 0.4 + fine.b * 0.45 + 0.25 * up); old = mix(old, vec3(0.13, 0.13, 0.055), moss * 0.5);
  float turf = smoothstep(11.0, 17.0, y + wander * 5.0) * smoothstep(0.75, 0.95, up) * smoothstep(0.52, 0.72, mid.b * 0.75 + fine.b * 0.25); old = mix(old, mix(vec3(0.055, 0.075, 0.018), vec3(0.12, 0.125, 0.04), fine.a), turf * 0.5); // cushions of thrift and grass
  old = mix(old, vec3(0.33, 0.33, 0.29) * (0.6 + 0.6 * raw.g) * (0.75 + 0.4 * fine.b), 0.9 * vBlock.w * smoothstep(0.44, 0.58, fine.r * 0.5 + grey.a * 0.3 + mid.b * 0.2)); // where a photograph shows it, more white crust than stone
  vec3 c = mix(old, clean, shore);
  float black = smoothstep(1.7, 2.3, y + wander * 0.6) * (1.0 - smoothstep(2.9, 4.4, y + wander)); c = mix(c, vec3(0.045, 0.043, 0.04) * (0.7 + raw.g * 0.4), black * smoothstep(0.42, 0.6, fine.b * 0.5 + mid.r * 0.5) * 0.75);
  c = mix(c, c * vec3(0.42, 0.36, 0.30), smoothstep(2.2, 3.5, y + wander) * (1.0 - smoothstep(6.0, 13.0, y + wander * 4.0)) * smoothstep(0.35, 0.6, broad.r * 0.5 + mid.g * 0.5) * 0.55); // damp and dark over the lower cliffs, in broad patches
  float orange = smoothstep(3.0, 4.2, y + wander) * (1.0 - smoothstep(10.0, 24.0, y)) * smoothstep(0.68, 0.82, fine.b * 0.6 + mid.b * 0.4 + 0.07 * up); c = mix(c, vec3(0.36, 0.185, 0.035) * (0.6 + 0.5 * fine.g), orange * mix(0.42, 0.75 * smoothstep(0.52, 0.62, mid.g), vBlock.w));
  // Below: barnacles, then wrack, with gutweed where it is freshest.
  float barnacle = smoothstep(-1.4, 0.2, y) * (1.0 - smoothstep(0.9, 1.6, y + wander)); c = mix(c, vec3(0.30, 0.27, 0.215) * (0.6 + 0.8 * texture2D(uNoise, own.xz * 1.9 + own.y).a), barnacle * 0.55);
  float hang = smoothstep(0.30, 0.52, fine.b * 0.6 + texture2D(uNoise, vec2(own.x + own.z, own.y * 0.3) * 0.9).b * 0.4 + weedy * 0.45 - 0.22 + 0.12 * up - 0.18 * own1), wrack = weedy * hang;
  float strand = texture2D(uNoise, vec2(own.x * 1.0 + own.z, own.y * 0.22 + own.x * 0.15) * 1.7).b; vec3 weed = mix(vec3(0.052, 0.034, 0.010), vec3(0.17, 0.105, 0.022), strand * 0.75 + 0.25 * own2) * (0.55 + 0.8 * strand);
  float gut = smoothstep(0.55, 0.66, mid.b * 0.5 + broad.r * 0.25 + fine.g * 0.25) * smoothstep(-0.5, 0.2, y) * (1.0 - smoothstep(0.7, 1.3, y + wander)); weed = mix(weed, vec3(0.105, 0.125, 0.026) * (0.5 + strand), gut * 0.7);
  c = mix(c, weed, max(wrack, gut * up * 0.6) * 0.96);
  // The gaps between blocks are dark, and so is a foot in its hollow.
  float over = vBlock.y, inn = mix(1.0, 0.16, smoothstep(0.10, -0.32, over) * smoothstep(0.75, 0.35, up)); inn *= mix(0.62, 1.0, smoothstep(-0.1, 0.55, over + 0.5 * max(up, 0.0))); inn *= 0.8 + 0.2 * smoothstep(-0.7, 0.3, up);
  c *= inn;
  vec2 wash = washAt(vWorld, 1.0 - 0.6 * max(up, 0.0), broad, mid, uNoise, vec2(xz.x + xz.y, y + 0.5 * (xz.x - xz.y))); float wet = max(wash.y, 0.75 * (1.0 - smoothstep(0.1, 0.9, y - uTide)));
  c = mix(c * (1.0 - 0.45 * wet), vec3(0.80, 0.82, 0.82), wash.x * 0.93); gRough = mix(mix(0.92, mix(0.72 + 0.28 * r2, r1, shore), close), 0.38, max(0.75 * wet, wrack * 0.7));
  gBump = mix(t2 * 1.2, t1 * 2.4, shore) * close * (1.0 - 0.6 * wrack) * (1.0 - wash.x); gBump += vec3(strand - 0.5, 0.0, fine.b - 0.5) * wrack * 0.9;
  diffuseColor.rgb = c;`;

export function stoneMaterial(env, noise, pictures, on) {
  const m = mirror(new THREE.MeshStandardMaterial({ roughness: 1, metalness: 0 }), env), before = m.onBeforeCompile;
  m.onBeforeCompile = (s) => {
    before(s); Object.assign(s.uniforms, { uNoise: { value: noise }, uTime: env.uniforms.uTime, uSkyHorizon: env.uniforms.uSkyHorizon, uTide: env.uniforms.uTide, uSurge: env.uniforms.uSurge, uSurgeAt: env.uniforms.uSurgeAt, uScanColour: pictures.uScanColour, uScanShape: pictures.uScanShape, uScans: on });
    s.vertexShader = s.vertexShader.replace('#include <common>', `#include <common>${SHAPE}`)
      .replace('#include <beginnormal_vertex>', `${PLACE} vec3 objectNormal = way * ownN;`)
      .replace('#include <begin_vertex>', 'vWorld = (modelMatrix * vec4(transformed, 1.0)).xyz; vOwn = own; vOwnN = ownN; vBlock = vec4(lie.w, transformed.y - (at.z - abs(at.w)) * 0.01, look.w / 255.0, step(at.w, -0.5)); vAlong = way[0]; vUp = way[1];');
    s.fragmentShader = s.fragmentShader.replace('#include <common>', `#include <common>${LOOKS}`).replace('#include <color_fragment>', COLOUR)
      .replace('#include <roughnessmap_fragment>', 'float roughnessFactor = clamp(gRough, 0.2, 1.0);')
      .replace('#include <normal_fragment_maps>', `{ // the scan's own bumps, turned as the block is
        vec3 n = normalize(vOwnN), g = gBump - n * dot(gBump, n); normal = normalize(normal + (viewMatrix * vec4(mat3(vAlong, vUp, cross(vAlong, vUp)) * g, 0.0)).xyz); }`)
      .replace('#include <opaque_fragment>', `outgoingLight += diffuseColor.rgb * vec3(1.0, 0.9, 0.76) * dot(uSkyHorizon, vec3(0.333)) * 0.3; // as in ground.js
        #include <opaque_fragment>`);
  };
  m.customProgramCacheKey = () => 'stones';
  m.shade = new THREE.MeshDepthMaterial({ depthPacking: THREE.BasicDepthPacking });
  m.shade.onBeforeCompile = (s) => { s.vertexShader = s.vertexShader.replace('#include <common>', `#include <common>${SHAPE}`).replace('#include <begin_vertex>', `${PLACE} vWorld = vOwn = vOwnN = vec3(0.0); vBlock = vec4(0.0); vAlong = vUp = vec3(0.0);`); };
  m.shade.customProgramCacheKey = () => 'stones shade';
  return m;
}

// One plant of wrack: straps from one hold, forking, lying down over whatever is under them.
export function tuft(straps, parts) {
  const at = [], leaf = [], index = [], R = (n) => { const s = Math.sin(n * 71.3 + 19.1) * 43758.5453; return s - Math.floor(s); };
  for (let f = 0; f < straps; f++) {
    const a = f * 2.4 + R(f), long = 0.6 + 0.5 * R(f + 9), wide = 0.10 + 0.07 * R(f + 5), bend = (R(f + 17) - 0.5) * 1.6, lift = 0.05 + 0.15 * R(f + 31); let x = Math.cos(a) * 0.05, z = Math.sin(a) * 0.05, way = a; const first = at.length / 3;
    for (let i = 0; i <= parts; i++) {
      const t = i / parts, w = wide * (i === parts ? 0.45 : 0.55 + 0.7 * Math.sin(Math.min(1, t * 1.25) * 2.4)) * (1 + 0.35 * Math.sin(t * 9 + f)), y = lift * Math.sin(Math.min(1, t * 1.5) * Math.PI * 0.8) * (1 - t * 0.6) + 0.02 + 0.025 * Math.sin(t * 11 + f * 2);
      at.push(x - Math.sin(way) * w, y + 0.03 * Math.sin(f + t * 5), z + Math.cos(way) * w, x + Math.sin(way) * w, y - 0.03 * Math.sin(f + t * 5), z - Math.cos(way) * w); leaf.push(-1, t, R(f + 40), 1, t, R(f + 40));
      if (i) { const k = first + i * 2; index.push(k - 2, k - 1, k, k - 1, k + 1, k); }
      way += bend / parts; x += (Math.cos(way) * long) / parts; z += (Math.sin(way) * long) / parts;
    }
  }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(at, 3)); g.setAttribute('normal', g.attributes.position); g.setAttribute('leaf', new THREE.Float32BufferAttribute(leaf, 3)); return g.setIndex(index);
}

function weedMaterial(env, noise, kinds, bed, reach) {
  const m = new THREE.MeshStandardMaterial({ roughness: 0.5, metalness: 0, side: THREE.DoubleSide });
  m.onBeforeCompile = (s) => {
    Object.assign(s.uniforms, { uNoise: { value: noise }, uKinds: { value: kinds }, uBed: { value: bed }, uReach: reach, uTide: env.uniforms.uTide, uTime: env.uniforms.uTime, uSkyHorizon: env.uniforms.uSkyHorizon });
    s.vertexShader = s.vertexShader.replace('#include <common>', `#include <common>
      attribute vec4 at; attribute vec4 look; attribute vec4 lie; attribute vec3 leaf; uniform sampler2D uNoise, uKinds, uBed; uniform float uReach, uTide, uTime; varying vec4 vStrap; varying vec3 vHue; ${KIND_GLSL}`)
      .replace('#include <beginnormal_vertex>', `
        vec3 root = vec3(at.x, at.z, at.y) * 0.01; vec3 there = (modelMatrix * vec4(root, 1.0)).xyz; float far = distance(there, cameraPosition), a = look.w / 255.0 * 6.2831853, c = cos(a), s = sin(a), size = at.w * 0.01 * (1.0 + 0.5 * smoothstep(0.35, 1.0, far / uReach)) * (1.0 - smoothstep(0.88, 1.0, far / uReach));
        vec2 lean = (look.xy - 128.0) / 127.0 * 1.2;
        if (look.z > ${CAST - 0.5}) { // thrown up on the sand: nowhere else, and in the strand lines only where ground.js draws one, by the same sums
          vec2 xz = there.xz; vec4 mid = textureLod(uNoise, xz * 0.031, 0.0), broad = textureLod(uNoise, xz * 0.0071, 0.0), close = textureLod(uNoise, xz * 0.17, 0.0);
          vec2 to = xz + (vec2(mid.r, broad.r) - 0.5) * 9.0 + (vec2(close.r, close.b) - 0.5) * 3.0; float kind = floor(textureLod(uKinds, (to - vec2(${COVER.X0}.0, ${COVER.Z0}.0)) / ${COVER.SIZE}.0, 0.0).r * 255.0 + 0.5); kind = kindOf(kind); float on = kind == 1.0 ? 1.0 : 0.0;
          if (look.z > ${BED - 0.5}) on = kind == 15.0 || kind == 3.0 ? smoothstep(-0.02, 0.05, close.b * 0.45 + mid.b * 0.35 + mid.r * 0.3 - ${WEEDY('(xz - vec2(' + COVER.X0 + '.0, ' + COVER.Z0 + '.0)) / ' + COVER.SIZE + '.0')}) : 0.0; // as ground.js does
          else if (look.z > ${MAT - 0.5} && look.z < ${LINE - 0.5}) on = 1.0; // photographs have it there
          else if (look.z > ${LINE - 0.5}) {
            float rise = max(0.02, look.y / 1020.0), off = (0.5 + look.x * 0.01) / rise + (mid.b - 0.5) * 2.6 + (close.r - 0.5) * 1.1, lines = 0.0; lean = vec2(0.0);
            lines = max(lines, (1.0 - smoothstep(0.25, 0.95, abs(off - 1.32 / rise))) * smoothstep(0.36, 0.5, close.b * 0.6 + mid.r * 0.4));
            lines = max(lines, (1.0 - smoothstep(0.1, 0.45, abs(off - 1.75 / rise))) * smoothstep(0.48, 0.6, close.b * 0.5 + mid.g * 0.5));
            lines = max(lines, (1.0 - smoothstep(0.1, 0.5, abs(off - 2.2 / rise))) * smoothstep(0.46, 0.58, close.g * 0.5 + mid.r * 0.5));
            on *= step(0.06 + 0.4 * lie.x / 255.0, lines);
          }
          size *= on;
        }
        vec3 up = normalize(vec3(-lean.x, 1.0, -lean.y)), objectNormal = up; vec3 q = position; q.xz = mat2(c, s, -s, c) * q.xz;`)
      .replace('#include <begin_vertex>', `
        float under = smoothstep(0.0, 0.5, uTide - there.y); q.y *= 1.0 + 3.5 * under; q.xz += under * 0.25 * q.y * vec2(sin(uTime * 0.9 + there.x), cos(uTime * 0.7 + there.z)); // afloat it stands up and sways
        float out_ = length(q.xz);
        vec3 transformed = root + size * vec3(q.x, q.y + dot(q.xz, lean) - 0.18 * out_ * out_, q.z);
        objectNormal = normalize(up + vec3(q.x, 0.0, q.z) * 0.7 * out_ + 0.35 * vec3(sin(leaf.z * 40.0), 0.0, cos(leaf.z * 40.0)));
        if (look.z > ${BED - 0.5}) { // a long frond goes up through the water, and what is left of it lies along the top; at low tide it lies on the sand. All lie much the same way
          float deep = max(0.0, uTide + 0.015 - there.y), wet = smoothstep(0.0, 0.3, deep), own = leaf.z * 6.2831853 + a, along = leaf.y * at.w * 0.01 * (2.0 + 1.6 * fract(leaf.z * 7.3)) * step(0.001, size), rise = along / pow(1.0 + pow(along / max(deep, 0.001), 4.0), 0.25), slack = along - rise;
          // Far off only what lies on top shows: a stem seen through that much water would be a spike.
          float off = smoothstep(0.12, 0.3, far / uReach) * wet, longest = at.w * 0.02; rise = mix(rise, deep, off); slack = mix(slack, max(0.0, along - deep * leaf.y), off); if (off > 0.5 && deep > longest) size = 0.0;
          float way = 9.0 * textureLod(uNoise, there.xz * 0.0031, 0.0).r + 0.6 * sin(uTime * 0.13 + there.x * 0.05) * wet + (fract(leaf.z * 3.7) - 0.5) * mix(2.6, 1.7, wet) + 0.45 * sin(along * 3.5 + own) + 0.12 * wet * sin(along * 5.0 - uTime * 0.9 + own);
          vec2 to = vec2(cos(way), sin(way)), over = to * (0.22 * rise + slack) + vec2(cos(own), sin(own)) * 0.12 * smoothstep(0.0, 0.3, along) + 0.05 * rise * wet * vec2(sin(uTime * 0.8 + there.x + own), cos(uTime * 0.6 + there.z));
          float wide = (0.022 + 0.03 * fract(leaf.z * 5.1)) * (1.0 + 0.4 * sin(along * 21.0 + own)) * (1.0 - 0.75 * leaf.y * leaf.y) * (1.0 + 3.5 * smoothstep(0.08, 0.7, far / uReach)) * smoothstep(0.0, 0.1, size);
          over += vec2(-to.y, to.x) * leaf.x * wide; transformed = root + vec3(over.x, rise + (0.015 + 0.03 * leaf.z) * (1.0 - wet) + dot(over, lean) * (1.0 - wet) + 0.006 * leaf.z, over.y);
          objectNormal = normalize(vec3(0.3 * to.x * sin(along * 9.0 + own) - 0.35 * to.y * leaf.x, 1.0, 0.3 * to.y * sin(along * 9.0 + own) + 0.35 * to.x * leaf.x));
        }
        #ifndef FLAT_SHADED
          vNormal = normalize(normalMatrix * objectNormal);
        #endif
        float mid = textureLod(uNoise, there.xz * 0.031 + 0.3, 0.0).b, broad = textureLod(uNoise, there.xz * 0.0071, 0.0).r, green = smoothstep(0.54, 0.62, mid * 0.6 + broad * 0.4) * step(0.45, look.w / 255.0);
        vec3 dark = vec3(0.085, 0.052, 0.017), gold = vec3(0.27, 0.165, 0.032), olive = vec3(0.15, 0.115, 0.030); float pick = look.z > ${BED - 0.5} ? 0.1 + 0.4 * lie.x / 255.0 : look.z > 199.0 ? 0.35 * fract(look.z * 0.37) : look.z > 150.0 ? 0.25 : look.z / 90.0; // spiral wrack above, serrated and knotted below
        vHue = mix(mix(dark, olive, smoothstep(0.0, 0.6, pick)), gold, smoothstep(0.55, 1.0, pick * 0.7 + 0.45 * leaf.z)); vHue = mix(vHue, vec3(0.115, 0.145, 0.028), green * (look.z > 199.0 ? 0.25 : 0.8)); if (look.z > ${MAT - 0.5} && look.z < ${LINE - 0.5}) vHue = mix(vec3(0.036, 0.072, 0.006), mix(vec3(0.115, 0.180, 0.013), vec3(0.19, 0.225, 0.022), step(${MAT + 7}.0, look.z)), 0.3 + 0.7 * fract(leaf.z * 3.1 + mid * 2.0)); vHue *= 0.7 + 0.6 * leaf.z; vHue *= mix(0.45, 1.25, smoothstep(0.0, 0.8, leaf.y));
        vStrap = vec4(leaf.xy, far, green);`);
    s.fragmentShader = s.fragmentShader.replace('#include <normal_fragment_begin>', 'vec3 normal = normalize(vNormal), nonPerturbedNormal = normal;') // the same from either side
      .replace('#include <common>', '#include <common>\nvarying vec4 vStrap; varying vec3 vHue; uniform vec3 uSkyHorizon;')
      .replace('#include <color_fragment>', `
        if (vStrap.z < 25.0) { float cut = abs(vStrap.x); if (cut > 0.84 + 0.18 * sin(vStrap.y * 34.0 + sign(vStrap.x))) discard; }
        diffuseColor.rgb = vHue * (1.0 - 0.35 * smoothstep(0.25, 0.0, abs(vStrap.x)));`)
      .replace('#include <opaque_fragment>', 'outgoingLight += diffuseColor.rgb * dot(uSkyHorizon, vec3(0.333)) * 0.25;\n#include <opaque_fragment>');
  };
  m.customProgramCacheKey = () => 'wrack'; return m;
}

export async function createStones(ctx) {
  const { noise, kinds, bed, kindAt } = await groundTextures(), blank = () => ({ value: Object.assign(new THREE.DataArrayTexture(new Uint8Array(4).fill(128), 1, 1, 1), { needsUpdate: true }) }), pictures = { uScanColour: blank(), uScanShape: blank() }, on = { value: 0 }, reach = { value: 100 };
  const stuff = stoneMaterial(ctx.env, noise, pictures, on), wrack = weedMaterial(ctx.env, noise, kinds, bed, reach), shapes = LEVELS.map((l) => box(...l)), tufts = [tuft(15, 6), tuft(10, 2), tuft(6, 1)], fronds = [tuft(9, 12), tuft(6, 5), tuft(4, 3)];
  const group = new THREE.Group(), squares = new Map(), fresh = []; group.name = 'rocks';
  let asked = null, scanned = false; // the scans are only for a machine that has the detail turned up enough to show them
  const fetchScans = () => (asked ??= loadScans(['boulder', 'shore']).then((p) => { for (const k in pictures) pictures[k].value = p[k].value; scanned = true; }, (e) => console.warn('rock:', e.message)));
  let turn = 0, settled = null; // turn: counts changes to which squares there are and show; settled: where from, and how finely, update last chose
  const drop = (name) => { const s = squares.get(name); if (!s) return; group.remove(s.group); for (const t of s.tiles) for (const m of t.levels) m?.geometry.dispose(); squares.delete(name); turn++; };
  function put(name, x, z, blocks) {
    drop(name); const s = { group: new THREE.Group(), tiles: [], bare: blocks.bare }; fresh.push([x, z]); s.group.position.set(x, 0, z); s.group.visible = false;
    for (const kind of ['big', 'small', 'weed', 'beds']) {
      const { at, look, tiles } = blocks[kind]; if (!at.length) continue;
      const A = new THREE.InstancedInterleavedBuffer(at, 4), B = new THREE.InstancedInterleavedBuffer(look, 8), soft = kind === 'weed' || kind === 'beds', live = kind === 'weed' ? tufts : soft ? fronds : shapes;
      for (const [first, count, tx, tz, side, low, high] of tiles) {
        const ball = new THREE.Sphere(new THREE.Vector3(tx + side / 2, (low + high) / 2, tz + side / 2), Math.hypot(side * 0.71 + 2, (high - low) / 2));
        const make = (l) => { const g = new THREE.InstancedBufferGeometry(); g.setIndex(live[l].index); for (const k in live[l].attributes) g.setAttribute(k, live[l].attributes[k]);
          g.setAttribute('at', new THREE.InterleavedBufferAttribute(A, 4, first * 4)); g.setAttribute('look', new THREE.InterleavedBufferAttribute(B, 4, first * 8)); g.setAttribute('lie', new THREE.InterleavedBufferAttribute(B, 4, first * 8 + 4)); g.instanceCount = count; g.boundingSphere = ball;
          const m = new THREE.Mesh(g, soft ? wrack : stuff); m.name = kind; m.receiveShadow = true; m.castShadow = !soft; if (m.castShadow) m.customDepthMaterial = stuff.shade; m.visible = false; m.matrixAutoUpdate = false; s.group.add(m); m.matrixWorld.copy(s.group.matrixWorld); return m; };
        const size = kind === 'small' ? Array.from({ length: count }, (_, i) => Math.sqrt(look[(first + i) * 8] * look[(first + i) * 8 + 1]) * 0.06) : null;
        s.tiles.push({ kind, make, size, levels: [], at: new THREE.Vector3(x + tx + side / 2, (low + high) / 2, z + tz + side / 2), half: side / 2 });
      }
    }
    s.group.updateMatrixWorld(true); s.group.matrixAutoUpdate = false; squares.set(name, s); group.add(s.group); turn++;
  }
  // Whether bare rock is drawn at a place in the world. fresh: the corners of squares that have come in, for whoever plants things to take away.
  const rocky = (x, z) => { const i = Math.floor(x / 256), j = Math.floor(z / 256), b = squares.get(`${i + 40}_${j + 40}`)?.bare; return !!b?.[Math.floor(z - j * 256) * 256 + Math.floor(x - i * 256)]; };
  // Where a square has beds of weed (1), shingle (2) and rock (3), a byte every 4 m, for blocks.js.
  const beds = (x, z) => { const n = 64, out = new Uint8Array(n * n); for (let j = 0; j < n; j++) for (let i = 0; i < n; i++) out[j * n + i] = { 15: 1, 2: 2, 3: 3 }[kindAt(x + i * 4 + 2, z + j * 4 + 2)] ?? 0; return out; };
  return {
    beds, loose: null, fresh, on: rocky, group, material: stuff, put, drop, has: (name) => squares.has(name), shows: (name) => !!squares.get(name)?.group.visible, show: (name, v) => { const s = squares.get(name); if (s && s.group.visible !== v) { s.group.visible = v; turn++; } }, get turn() { return turn; },
    settle: async () => { if ((ctx.detail?.finer ?? 1) >= FINE) await fetchScans(); },
    // most: no finer than this, whatever the detail is set to.
    update(camera, most = Infinity) {
      const finer = Math.min(most, ctx.detail?.finer ?? 1), p = camera.position; on.value = scanned && finer >= FINE ? 1 : 0; if (finer >= FINE) fetchScans(); reach.value = TUFTS * finer;
      if (settled && settled.turn === turn && settled.finer === finer && settled.p.distanceToSquared(p) < 1) return; settled = { turn, finer, p: p.clone() };
      for (const s of squares.values()) if (s.group.visible) for (const t of s.tiles) {
        const d = Math.hypot(Math.max(0, Math.abs(p.x - t.at.x) - t.half), p.y - t.at.y, Math.max(0, Math.abs(p.z - t.at.z) - t.half)) / finer; let l;
        if (t.kind === 'weed' || t.kind === 'beds') l = d > TUFTS ? -1 : d < 9 ? 0 : d < 32 ? 1 : 2;
        else { const R = t.kind === 'big' ? BIG : SMALL; l = t.kind === 'small' && d > SPECKS ? -1 : R.findIndex((r) => d < r); if (l < 0 && !(t.kind === 'small' && d > SPECKS)) l = 3; }
        if (l >= 0 && t.size) { let n = t.size.length; if (t.size[n - 1] < d * LEAST) { let lo = 0; while (lo < n) { const m = (lo + n) >> 1; if (t.size[m] >= d * LEAST) lo = m + 1; else n = m; } } t.many = n; if (t.levels[l]) t.levels[l].geometry.instanceCount = n; }
        if (l === t.on) continue; if (t.levels[t.on]) t.levels[t.on].visible = false; t.on = l; if (l >= 0) { const m = t.levels[l] ??= t.make(l); m.visible = true; if (t.size) m.geometry.instanceCount = t.many; }
      }
    },
  };
}
