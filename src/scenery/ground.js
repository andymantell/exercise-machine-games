// What the land looks like: a material for the terrain mesh, whoever makes it. Colour from space every 4 m, the kind of
// ground from the cover map, stone, sand, turf and heather close to, and the footpaths (paths.js). It reads the world position only, so the mesh
// needs no texture coordinates.
//   groundMaterial(env) -> Promise<MeshLambertMaterial>;  groundMaterial(env, false, scans) is physically based, with scanned sand, turf, tarmac and grit (scans.js), for machines with power to spare
//    groundMaterial(env, true) is the same for loose stones (rocks.js)
import * as THREE from 'three';
import { GREENED, LAWN } from '../app/air.js';
import { mirror } from './close.js';
import { ROW, SEASON_GLSL, coastal, kindOf, rasterize, season } from './flowerland.js';
import { pathShader, pathTextures } from './paths.js';
import { WASH_GLSL } from '../sea/wash.js';

export const COVER = { X0: -7936, Z0: -8448, SIZE: 13824, CELL: 4 }; // tools/scenery/cover_grid.py has the same numbers
// How much of the noise is sand and not weed where a bed grows, by how dark it is from space. stones.js grows its weed by the same rule.
export const WEEDY = (at) => `mix(0.44, 0.64, textureLod(uBed, ${at}, 0.0).r)`;
export const KINDS = ['none', 'sand', 'shingle', 'rock', 'heath', 'rough', 'grass', 'field', 'wood', 'paved', 'garden', 'marsh', 'pool', 'bracken', 'dune', 'weedy'];

const base = () => import.meta.env?.BASE_URL ?? '/';

async function image(url, options) {
  const r = await fetch(url);
  if (!r.ok) throw new Error(`${url}: ${r.status}`);
  return createImageBitmap(await r.blob(), options);
}

// A tile of noises: r broad patches, g granite (blocks split by joints), b tussocks, a grain.
export function noiseTile(n = 512) {
  const h = (i, j, k) => { let v = (i * 374761393 + j * 668265263 + k * 1442695041) | 0; v = Math.imul(v ^ (v >>> 13), 1274126177); return ((v ^ (v >>> 16)) >>> 0) / 4294967296; };
  const m = (i, p) => ((i % p) + p) % p, s = (t) => t * t * (3 - 2 * t);
  const vn = (x, y, p, k) => { const i = Math.floor(x), j = Math.floor(y), u = s(x - i), v = s(y - j), g = (a, b) => h(m(a, p), m(b, p), k);
    return (g(i, j) * (1 - u) + g(i + 1, j) * u) * (1 - v) + (g(i, j + 1) * (1 - u) + g(i + 1, j + 1) * u) * v; };
  const fbm = (x, y, p, k, o = 4) => { let a = 0, w = 0.5, t = 0; for (let i = 0; i < o; i++, w /= 2, p *= 2) { a += w * vn(x * p, y * p, p, k + i); t += w; } return a / t; };
  const cell = (x, y, p, k) => { // distance to the joint, and the block's own value
    let a = 9, b = 9, id = 0; const i0 = Math.floor(x * p), j0 = Math.floor(y * p);
    for (let j = j0 - 1; j <= j0 + 1; j++) for (let i = i0 - 1; i <= i0 + 1; i++) {
      const g = m(i, p), f = m(j, p), dx = i + 0.15 + 0.7 * h(g, f, k) - x * p, dy = j + 0.15 + 0.7 * h(g, f, k + 1) - y * p, d = Math.max(Math.abs(dx), Math.abs(dy)) * 0.6 + Math.hypot(dx, dy) * 0.4;
      if (d < a) { b = a; a = d; id = h(g, f, k + 2); } else if (d < b) b = d;
    }
    return [Math.min(1, (b - a) * 5), id];
  };
  const out = new Uint8Array(n * n * 4);
  for (let j = 0; j < n; j++) for (let i = 0; i < n; i++) {
    const x = i / n, y = j / n, wx = x + 0.03 * (fbm(x, y, 4, 40) - 0.5), wy = y + 0.03 * (fbm(x, y, 4, 50) - 0.5);
    const [e1, v1] = cell(wx, wy, 5, 60), [e2, v2] = cell(wx, wy, 13, 70), o = (j * n + i) * 4;
    out[o] = 255 * fbm(x, y, 4, 1);
    out[o + 1] = 255 * Math.min(1, (0.25 + 0.75 * e1) * (0.55 + 0.45 * e2) * (0.62 + 0.25 * v1 + 0.2 * v2) + 0.18 * (fbm(x, y, 32, 80, 3) - 0.5));
    out[o + 2] = 255 * Math.min(1, fbm(x, y, 24, 90, 3) * 1.25);
    out[o + 3] = 255 * (0.5 * h(i, j, 100) + 0.5 * vn(x * 128, y * 128, 128, 101));
  }
  const t = new THREE.DataTexture(out, n, n);
  Object.assign(t, { wrapS: THREE.RepeatWrapping, wrapT: THREE.RepeatWrapping, magFilter: THREE.LinearFilter, minFilter: THREE.LinearMipmapLinearFilter, generateMipmaps: true, anisotropy: 4, needsUpdate: true });
  return t;
}

let shared = null; // the plants and boulders use the same pictures
export function groundTextures() {
  shared ??= Promise.all([image(`${base()}scenery/ground.webp`), image(`${base()}scenery/cover.png`, { colorSpaceConversion: 'none', premultiplyAlpha: 'none' }),
    fetch(`${base()}scenery/paths.json`).then((r) => { if (!r.ok) throw new Error(`paths.json: ${r.status}`); return r.json(); }), image(`${base()}scenery/seabed.webp`),
    fetch(`${base()}scenery/flowers.json`).then((r) => { if (!r.ok) throw new Error(`flowers.json: ${r.status}`); return r.json(); })]).then(([colour, cover, { paths }, seabed, { fields }]) => {
    const c = new THREE.Texture(colour);
    Object.assign(c, { colorSpace: THREE.SRGBColorSpace, flipY: false, generateMipmaps: true, minFilter: THREE.LinearMipmapLinearFilter, anisotropy: 4, needsUpdate: true });
    const bed = new THREE.Texture(seabed); // the share of sand, every 8 m (seabed.py)
    Object.assign(bed, { flipY: false, generateMipmaps: true, minFilter: THREE.LinearMipmapLinearFilter, anisotropy: 4, needsUpdate: true });
    // The class numbers come out of the picture as they went in; keep them as one byte a cell.
    const size = cover.width, canvas = new OffscreenCanvas(size, 256), g = canvas.getContext('2d', { willReadFrequently: true }), kinds = new Uint8Array(size * size);
    for (let y = 0; y < size; y += 256) {
      g.clearRect(0, 0, size, 256); g.drawImage(cover, 0, -y);
      const d = g.getImageData(0, 0, size, 256).data;
      for (let i = 0; i < size * Math.min(256, size - y); i++) kinds[y * size + i] = d[i * 4];
    }
    coastal(kinds, size); rasterize(kinds, size, fields, COVER); // flowerland.js: some of them say a little more than the kind
    const k = new THREE.DataTexture(kinds, size, size, THREE.RedFormat);
    Object.assign(k, { magFilter: THREE.NearestFilter, minFilter: THREE.NearestFilter, unpackAlignment: 1, needsUpdate: true });
    const codeAt = (x, z) => { const i = Math.floor((x - COVER.X0) / COVER.CELL), j = Math.floor((z - COVER.Z0) / COVER.CELL); return i < 0 || j < 0 || i >= size || j >= size ? 0 : kinds[j * size + i]; }, kindAt = (x, z) => kindOf(codeAt(x, z));
    return { colour: c, kinds: k, bed, noise: noiseTile(), kindAt, codeAt, paths: pathTextures(paths) };
  });
  return shared;
}

const FRAG = `
uniform sampler2D uGround; uniform sampler2D uKinds; uniform sampler2D uNoise; uniform sampler2D uBed; uniform float uTime; uniform vec3 uSkyHorizon; uniform vec3 uSkyTop;
varying vec3 vWorld;
const vec4 GRID = vec4(${COVER.X0}.0, ${COVER.Z0}.0, ${COVER.SIZE}.0, ${COVER.CELL}.0);
// The granite at r (metres; the second one up, on a cliff): how whole it is, how far it stands out, and its shade. Granite splits along near
// parallel joints into blocks, each standing a little proud of the next and leaning its own way; the cross joints of one row miss those of the next.
float chance1(vec2 p) { p = fract(p * vec2(0.1031, 0.1137)); p += dot(p, p.yx + 33.33); return fract((p.x + p.y) * p.x * 7.31); }
float swell(vec2 p) { // smooth noise worked out here: the noise picture has only 256 levels, and their steps would show as dotted lines
  vec2 i = floor(p), f = p - i; f = f * f * (3.0 - 2.0 * f);
  return mix(mix(chance1(i), chance1(i + vec2(1.0, 0.0)), f.x), mix(chance1(i + vec2(0.0, 1.0)), chance1(i + 1.0), f.x), f.y);
}
vec2 blocks(vec2 q, vec2 size, float soft) { // x how whole, y how proud
  vec2 p = q / size.x; float w = swell(p * 0.31 + 40.0), v = swell(p * 0.37 + 90.0), m = swell(p * 1.9 + 60.0);
  float a = p.x + w * 1.3 + m * 0.2, i = floor(a), b = q.y / size.y + chance1(vec2(i, 3.0)) * 7.0 + v * 1.2 + m * 0.3, k = floor(b); vec2 f = vec2(a - i, b - k);
  vec2 edge = min(f, 1.0 - f) * size; vec4 r = vec4(chance1(vec2(i, k)), chance1(vec2(k + 17.0, i)), chance1(vec2(i + 5.0, k + 41.0)), chance1(vec2(floor(b + 0.5), i + 77.0))); // the last belongs to the nearer cross joint, not to the block
  float crack = min(smoothstep(0.0, 0.1 + soft, edge.x), mix(1.0, smoothstep(0.0, 0.05 + soft, edge.y), step(0.35, r.w)));
  return vec2(mix(1.0, crack, smoothstep(0.1, 0.7, w * 0.5 + v * 0.5)), mix(0.5, r.x + (f.x - 0.5) * (r.y - 0.5) * 1.2 + (f.y - 0.5) * (r.z - 0.5) * 1.2, smoothstep(0.0, 0.22 + 2.0 * soft, min(edge.x, edge.y)))); // blocks meet at one height, or the step would be a row of dots
}
// Cobbles by the sea: x how high the stone stands under r, y its own shade. A stone in each square, pushed off its middle, the nearest one on top.
vec2 cobbles(vec2 r) {
  vec2 i = floor(r), f = r - i, best = vec2(0.0);
  for (int b = -1; b <= 1; b++) for (int a = -1; a <= 1; a++) {
    vec2 o = vec2(float(a), float(b)), g = i + o; float p = chance1(g), s = chance1(g + 31.0), t = p * 6.28; vec2 d = o + 0.2 + 0.6 * vec2(s, p) - f;
    d = vec2(d.x * cos(t) - d.y * sin(t), (d.x * sin(t) + d.y * cos(t)) * (1.1 + 0.6 * s)); float up = 1.0 - dot(d, d) / (0.35 + 0.35 * s);
    if (up > best.x) best = vec2(up, s);
  }
  return vec2(sqrt(best.x), best.y);
}
vec3 granite(vec2 r, float face, float soft) { // soft: how far a pixel reaches on the ground
  vec2 q = mix(vec2(r.x * 0.8 + r.y * 0.6, r.y * 0.8 - r.x * 0.6), vec2(r.x + 0.15 * r.y, r.y - 0.1 * r.x), step(0.5, face));
  vec2 big = blocks(q, mix(vec2(3.1, 4.6), vec2(2.3, 5.0), step(0.5, face)), soft), small = blocks(q + 31.0, mix(vec2(1.1, 1.5), vec2(0.7, 1.9), step(0.5, face)), soft);
  return vec3(big.x * mix(1.0, small.x, 0.5), 0.65 * big.y + 0.35 * small.y, smoothstep(0.25, 0.75, texture2D(uNoise, q * 0.037 + 0.13).r * 0.6 + big.y * 0.4));
}`;

// With scans: the same ground, with their grain laid over its colours. Wet sand and rock shine; turf and dry sand hardly do.
export const GROUND_SCANS = ['sand', 'turf', 'tarmac', 'grit'];
const SCAN = `
uniform mediump sampler2DArray uScanColour; uniform mediump sampler2DArray uScanShape; uniform vec3 uScanSize[${GROUND_SCANS.length}];
// One scan at a place: its colour over its mean, then how it leans (east, south), how rough, how open. A second one lies turned across it in patches, as a tile would show from a hill.
void lay(int k, vec2 xz, float patch_, float much, inout vec3 colour, inout vec4 shape) {
  if (much < 0.01) return;
  const mat2 TURN = mat2(0.788, 0.616, -0.616, 0.788); vec2 p = vec2(xz.x, -xz.y) / uScanSize[k].xy, q = TURN * p * 0.87 + 0.31; float l = float(k), w = smoothstep(0.42, 0.58, patch_);
  vec4 a = texture(uScanColour, vec3(p, l)), b = texture(uScanColour, vec3(q, l)), s = texture(uScanShape, vec3(p, l)), t = texture(uScanShape, vec3(q, l));
  vec2 n = mix(s.xy * 2.0 - 1.0, (t.xy * 2.0 - 1.0) * TURN, w); vec2 rest = mix(s.zw, t.zw, w);
  colour += mix(a.rgb, b.rgb, w) * 2.0 * much; shape += vec4(n.x, -n.y, rest) * much;
}`;

export async function groundMaterial(env, stones = false, scans = null) {
  const { colour, kinds, noise, paths, bed } = await groundTextures();
  const m = scans ? mirror(new THREE.MeshStandardMaterial({ color: 0xffffff }), env) : new THREE.MeshLambertMaterial({ color: 0xffffff }), sky = scans && m.onBeforeCompile;
  m.onBeforeCompile = (s) => {
    if (scans) { sky(s); Object.assign(s.uniforms, scans); }
    Object.assign(s.uniforms, { uGround: { value: colour }, uKinds: { value: kinds }, uNoise: { value: noise }, uBed: { value: bed }, uTime: env.uniforms.uTime, uSkyHorizon: env.uniforms.uSkyHorizon, uSkyTop: env.uniforms.uSkyTop, uTide: env.uniforms.uTide, uSurge: env.uniforms.uSurge, uSurgeAt: env.uniforms.uSurgeAt, ...season, ...(stones ? {} : { uPathCells: { value: paths.cells }, uPaths: { value: paths.pieces } }) });
    s.vertexShader = s.vertexShader.replace('#include <common>', `#include <common>\nvarying vec3 vWorld;${stones ? '' : ' attribute vec4 under; varying vec4 vUnder;'}`)
      .replace('#include <begin_vertex>', `#include <begin_vertex>\nvWorld = (modelMatrix * ${stones ? 'instanceMatrix * ' : ''}vec4(position, 1.0)).xyz;${stones ? '' : ' vUnder = under;'}`);
    s.fragmentShader = s.fragmentShader.replace('#include <common>', `#include <common>${FRAG}${GREENED}${LAWN}${SEASON_GLSL}${WASH_GLSL}${scans ? SCAN : ''}${stones ? '' : `varying vec4 vUnder;${pathShader(paths.most)}`}`)
      .replace('#include <color_fragment>', `
        vec2 xz = vWorld.xz; float far = length(vWorld - cameraPosition);
        vec4 broad = texture2D(uNoise, xz * 0.0071), mid = texture2D(uNoise, xz * 0.031), close = texture2D(uNoise, xz * 0.17);
        float even = smoothstep(120.0, 600.0, far); // far off, a pattern that repeats this often shows as rows: lay another over it, turned
        close = mix(close, texture2D(uNoise, vec2(xz.x * 0.8 + xz.y * 0.6, xz.y * 0.8 - xz.x * 0.6) * 0.047), 0.7 * smoothstep(80.0, 300.0, far));
        // Look the kind of ground up a little to one side, by noise, so its edges are ragged and not squares.
        vec2 at = xz + (vec2(mid.r, broad.r) - 0.5) * 9.0 + (vec2(close.r, close.b) - 0.5) * 3.0;
        float code = floor(texture2D(uKinds, (at - GRID.xy) / GRID.z).r * 255.0 + 0.5), kind = kindOf(code), salt = code > 31.5 && code < 63.5 ? uSeason.z : 0.0, bulbs = 0.0;
        if (uSeason2.z > 0.0) { bulbs = fieldAt(uKinds, (xz - GRID.xy) / GRID.w); if (bulbs > 0.0) kind = 7.0; } // a field of narcissi keeps its straight edge
        ${stones ? '' : 'if (kind == 3.0 && vUnder.y > 0.5 && vUnder.x < 0.4) kind = vWorld.y > 5.0 ? 5.0 : vWorld.y < 0.7 ? 15.0 : 1.0; // the map of kinds knows rock only to 4 m, the survey to 1'}
        if (kind == 15.0) kind = close.b * 0.45 + mid.b * 0.35 + mid.r * 0.3 > ${WEEDY('(xz - GRID.xy) / GRID.z')} ? 3.0 : 1.0; // seabed: weed in clumps on sand
        vec3 c = texture2D(uGround, (mix(xz, at, 0.6) - GRID.xy) / GRID.z).rgb;
        vec3 lie = normalize((vec4(vNormal, 0.0) * viewMatrix).xyz); float slope = 1.0 - abs(lie.y); // from the mesh: working it out across the screen flickers this far from the map's middle
        float pool = ${stones ? '0.0' : 'kind == 12.0 ? 1.0 - smoothstep(0.03, 0.12, slope) : 0.0'}; // still, peaty water, with reeds and mud for a brink
        float bump = 0.0, y = vWorld.y + (mid.r - 0.5) * 0.9;
        float rock = ${stones ? '1.0' : 'kind == 3.0 ? 1.0 : 0.0'}, land = ${stones ? '0.0' : 'step(3.5, kind)'};
        rock = max(rock, land * smoothstep(0.27, 0.42, slope + (close.g - 0.5) * 0.3${stones ? '' : ' - (vUnder.y > 0.5 && vUnder.x < 0.1 ? 0.12 : 0.0)'})); // too steep for turf, which holds on a steeper bank where the survey finds no rock
        if (${stones ? '' : '(vUnder.y < 0.5 || vUnder.x > 0.4) && '}((kind > 3.5 && kind < 6.5) || kind > 12.5)) rock = max(rock, 1.0 - smoothstep(2.6, 3.5, y)); // nor does it grow where spring tides reach; but the survey knows low fields behind a dune from rock
        vec3 up = vec3(1.0); float damp = 0.0, tar = 0.0, grit = 0.0, sandy = 0.0, drenched = 0.0, above = 1.0; // what the scans are laid by
        if (rock > 0.0) { // on steep faces take the stone from the side, or it would smear
          vec3 w = abs(lie); vec2 side = w.x > w.z ? vWorld.zy : vWorld.xy;
          vec2 r = w.y > 0.6 ? xz : side; float b = texture2D(uNoise, r * 0.19 + 0.37 + (close.r - 0.5) * 0.12).b, g = close.a;
          vec3 cut = granite(r, 1.0 - smoothstep(0.45, 0.75, w.y), min(0.7 * (length(dFdx(vViewPosition)) + length(dFdy(vViewPosition))), 1.0)); float fine = mix(g, 0.5, smoothstep(60.0, 300.0, far)), h = cut.y * 0.8 + mix(0.185, 0.25 * b + 0.12 * fine, smoothstep(6.0, 45.0, far)) - 0.35 * (1.0 - cut.x);
          vec3 stone = mix(vec3(0.21, 0.18, 0.155), vec3(0.40, 0.365, 0.32), cut.z) * mix(0.34, 1.0, cut.x) * (0.62 + 0.5 * b + 0.25 * fine); // dark in the cracks, each block its own shade. Close to, a slope from the noise picture would be all steps
          float grain = chance1(floor(r * 160.0)); stone *= mix(1.0, 0.8 + 0.4 * grain, 1.0 - smoothstep(2.0, 12.0, far)); // crystals of feldspar and mica
          stone = mix(stone, stone * vec3(1.12, 0.98, 0.86), broad.r);
          // The shore's bands, as the rocks here show them: weed, bare stone, black lichen, then orange, then grey.
          float black = smoothstep(2.1, 2.7, y) * (1.0 - smoothstep(3.2, 4.4, y)), orange = smoothstep(3.6, 4.6, y) * (1.0 - smoothstep(9.0, 16.0, y)) * smoothstep(0.5, 0.75, mid.b + 0.25 * close.r);
          stone = mix(stone, vec3(0.055, 0.052, 0.048) * (0.6 + h), black * 0.55);
          stone = mix(stone, stone * vec3(1.05, 0.93, 0.8), smoothstep(0.4, 1.2, y) * (1.0 - smoothstep(2.2, 3.2, y)) * 0.8); // brown below, pale grey above: so they show from the air
          stone = mix(stone, vec3(dot(stone, vec3(0.36, 0.36, 0.28))) * vec3(1.13, 1.05, 0.93), smoothstep(2.8, 5.0, y) * 0.75); // grey with lichen from the spray up
          stone *= 1.0 - 0.5 * smoothstep(0.42, 0.62, mid.b * 0.6 + broad.r * 0.4) * smoothstep(2.6, 4.0, y) * (1.0 - smoothstep(11.0, 17.0, y)); // black lichen in broad patches over the lower cliffs
          stone = mix(stone, c, smoothstep(0.42, 0.62, broad.b * 0.5 + mid.r * 0.5) * smoothstep(7.0, 12.0, y) * 0.6 * ${stones ? '0.0' : '1.0'});
          stone *= 1.0 - 0.42 * (1.0 - smoothstep(1.6, 4.5, y + (cut.y - 0.5) * 3.0)); // barnacles and damp
          stone = mix(stone, vec3(0.42, 0.25, 0.06) * (0.4 + h), orange * 0.32 * smoothstep(0.4, 0.75, cut.z + 0.5 * (close.g - 0.5)));
          float weed = 1.0 - smoothstep(-0.2, 0.9, y + (b - 0.5) * 1.2);
          stone = mix(stone, mix(vec3(0.075, 0.062, 0.02), vec3(0.03, 0.028, 0.016), close.b) * (0.7 + 0.8 * close.a), weed * 0.93);
          // Moss, thrift and turf on the ledges above the spray.
          float ledge = smoothstep(14.0, 26.0, y + (mid.b - 0.5) * 14.0) * ${stones ? '0.25' : '1.0'} * smoothstep(0.46, 0.64, mid.g * 0.5 + close.b * 0.3 + broad.r * 0.2 + (0.33 - slope) * 0.9 - (cut.y - 0.5) * 0.2);
          stone = mix(stone, mix(vec3(0.075, 0.085, 0.024), vec3(0.135, 0.125, 0.045), close.a) * (0.5 + close.b), ledge * 0.85);
          if (salt > 0.0) stone = mix(stone, vec3(0.50, 0.235, 0.36) * (0.5 + 0.7 * close.a), salt * smoothstep(5.0, 9.0, y) * smoothstep(0.55, 0.68, close.b * 0.6 + broad.r * 0.4 - slope * 0.15) * smoothstep(0.75, 0.35, slope) * 0.55); // thrift in the cracks
          float turf = land * smoothstep(0.62, 0.9, close.b + (0.3 - slope) * 0.8) * 0.8;
          c = mix(c, stone, rock * (1.0 - turf)); bump = h * ${stones ? '0.2' : '0.7'} * rock;
        }
        if (rock < 1.0) {
          vec3 d = c;
          float leafy = 1.0 - smoothstep(70.0, 260.0, far), frond = leafy > 0.0 ? mix(texture2D(uNoise, xz * 0.93 + 0.4).b, texture2D(uNoise, mat2(1.9, 1.3, -1.3, 1.9) * xz).b, 0.4) : 0.5; // the leaves themselves, as far as they show
          if (kind == 1.0) { d *= (0.94 + 0.1 * close.a) * mix(vec3(1.0), vec3(1.06, 0.98, 0.86), smoothstep(4.0, 6.0, vWorld.y)); float wet = 1.0 - smoothstep(0.2, 1.6, y); d *= mix(vec3(1.0), vec3(0.66, 0.61, 0.54), wet); damp = wet; // wet sand
            // Weed the tides left: a thick line low down and thinner, broken ones above, each wandering a little up and down the beach.
            // Measured along the beach and not up it, or on flat sand the lines would curl about.
            float rise = max(0.035, sqrt(max(0.0, 1.0 - lie.y * lie.y))), high = vWorld.y; ${stones ? '' : 'if (vUnder.y > 0.5 && vUnder.z > 0.0 && vUnder.z < 1.0) { rise = max(0.02, vUnder.w * 0.25); high = 0.5 + 2.55 * vUnder.z; }'}
            float off = high / rise + (mid.b - 0.5) * 2.6 + (close.r - 0.5) * 1.1, lines = 0.0;
            lines = max(lines, (1.0 - smoothstep(0.25, 0.95, abs(off - 1.32 / rise))) * smoothstep(0.36, 0.5, close.b * 0.6 + mid.r * 0.4));
            lines = max(lines, (1.0 - smoothstep(0.1, 0.45, abs(off - 1.75 / rise))) * smoothstep(0.48, 0.6, close.b * 0.5 + mid.g * 0.5));
            lines = max(lines, (1.0 - smoothstep(0.1, 0.5, abs(off - 2.2 / rise))) * smoothstep(0.46, 0.58, close.g * 0.5 + mid.r * 0.5));
            // Close to, the weed lies in shreds with sand between, and dry sand is trodden in hollows a foot long, apart from each other.
            float near = 1.0 - smoothstep(25.0, 90.0, far), shred = texture2D(uNoise, mat2(0.81, 0.59, -0.42, 0.57) * xz).b * 0.42 + texture2D(uNoise, mat2(-0.77, 1.9, 1.3, 0.53) * xz + 0.3).g * 0.33 + texture2D(uNoise, mat2(3.1, 2.2, -1.5, 2.6) * xz + 0.7).r * 0.25;
            lines *= mix(0.55, 1.0, close.g); float bits = smoothstep(-0.05, 0.05, shred - mix(0.86, 0.40, lines)); lines = mix(0.75 * lines, bits, near); // heaps where it is thick, scraps at the edges
            float dry = near * (1.0 - wet) * (1.0 - smoothstep(0.0, 0.3, lines)); vec2 tread = cobbles(xz * vec2(2.9, 3.3) + (close.rg - 0.5) * 0.6);
            float hollow = smoothstep(0.62, 1.0, tread.x) * step(0.35, tread.y) * smoothstep(0.42, 0.66, mid.b * 0.4 + close.g * 0.6); d *= 1.0 - 0.1 * hollow * dry; bump = max(bump, 0.0) - hollow * dry * 0.03;
            d = mix(d, mix(vec3(0.050, 0.034, 0.018), vec3(0.13, 0.085, 0.035), shred * shred * 1.6) * (0.5 + 0.8 * close.b), lines * 0.92); } // the strand line
          else if (kind == 2.0) { // cobbles and pebbles of pale granite, thrown up in banks: each a hand or two across
            vec2 big = cobbles(xz * 2.9), bit = cobbles(xz * 7.3 + 9.0); float whole = smoothstep(0.15, 0.4, big.x) * step(0.25, big.y), away = smoothstep(18.0, 70.0, far);
            vec2 one = mix(vec2(bit.x * 0.5, bit.y), vec2(0.35 + 0.65 * big.x, big.y), whole); float peb = mix(mix(texture2D(uNoise, xz * 0.83).g, texture2D(uNoise, xz.yx * 0.47).g, 0.4), 0.58, smoothstep(25.0, 140.0, far));
            d = mix(d, vec3(0.27, 0.255, 0.235), 0.45); d = mix(d * (0.52 + 0.62 * one.x) * mix(vec3(0.72, 0.70, 0.70), vec3(1.3, 1.24, 1.14), one.y), d * (0.28 + 1.0 * peb), away) * (0.85 + 0.3 * mix(mid.b, broad.r, 0.5)); bump = mix(one.x * 0.16, peb * 0.18, away); float weed = 1.0 - smoothstep(-0.2, 0.8, y); d = mix(d, vec3(0.05, 0.042, 0.018), weed * 0.85); }
          else if (kind == 4.0) { d *= 0.55 + 0.9 * close.b; d = mix(d, vec3(0.10, 0.045, 0.05) * (0.5 + close.b), mix(smoothstep(0.5, 0.62, mid.b), 0.4, even) * 0.35); d = mix(d, vec3(0.155, 0.068, 0.130) * (0.35 + 1.1 * close.b), uSeason.w * mix(smoothstep(0.36, 0.6, mid.b * 0.6 + close.r * 0.4), 0.55, even) * 0.45); bump = close.b * 0.5; }
          else if (kind == 5.0 || kind == 11.0) { // as grass.js has it close to: green, with last year's straw standing in it
            d *= (0.6 + 0.8 * close.b) * mix(1.0, 0.4 + 1.15 * frond, leafy); d = mix(d, d * vec3(1.35, 1.1, 0.7), mix(smoothstep(0.45, 0.65, mid.r), 0.5, even) * 0.35);
            d *= mix(vec3(0.78, 0.98, 0.72), vec3(1.06, 1.05, 0.76), mix(smoothstep(0.45, 0.75, frond * 0.55 + mid.g * 0.45), 0.4, even)); bump = close.b * 0.45 + frond * 0.12 * leafy; }
          else if (kind == 13.0) { // bracken: waist-high fronds, pale at the tips over dark gaps, in drifts
            if (uSeason.x > 0.0) d = mix(d, deadFern(mid.r) * (0.85 + 0.3 * broad.b), turned(mix(smoothstep(0.3, 0.7, mid.b * 0.5 + close.r * 0.5), 0.5, 0.5 * even)));
            float tip = smoothstep(0.25, 0.8, close.b * 0.7 + close.a * 0.3); d *= (0.45 + 1.0 * tip) * (0.85 + 0.35 * mix(mid.r, 0.5, even)); d = mix(d, d * vec3(1.45, 1.15, 0.8), mix(smoothstep(0.45, 0.7, mid.b), 0.4, even) * 0.3); d *= mix(1.0, 0.12 + 1.45 * frond, leafy); float off = smoothstep(90.0, 170.0, far); d *= mix(vec3(1.0), vec3(0.62, 0.70, 0.60) * (0.62 + 0.8 * smoothstep(0.35, 0.68, close.r * 0.5 + mid.b * 0.5)), off); bump = tip * mix(0.6, 1.1, off) + frond * 0.25 * leafy; /* past the last fronds: as dark as they are, in clumps */ }
          else if (kind == 14.0) { // marram on the dunes: straw-green tussocks with sand between
            float tuft = smoothstep(0.3, 0.6, close.b); d = mix(vec3(0.36, 0.31, 0.23) * (0.9 + 0.15 * close.a), mix(d * 1.1, vec3(0.074, 0.082, 0.02), 0.9) * (0.55 + 0.8 * close.b), max(tuft, 0.62 + 0.38 * mid.r)); bump = close.b * 0.5; }
          else if (kind == 9.0) d *= 0.92 + 0.16 * close.a;
          else if (kind == 8.0) d *= 0.6 + 0.5 * close.b;
          else if (kind == 16.0) { d = worn(broad, mid, close); bump = close.b * 0.25; }
          else if (kind == 6.0) { d = lawn(d, xz, broad, mid, close, far); bump = close.b * 0.1; float drift = daisies(broad, mid, close) * (1.0 - 0.85 * uSeason2.y); // daisies: white dots two to the hand close to, a pale bloom from farther off
            if (drift > 0.0) { vec2 q = xz * 13.0, w = floor(q), at_ = fract(sin(vec2(dot(w, vec2(127.1, 311.7)), dot(w, vec2(269.5, 183.3)))) * 43758.5453); float dot_ = 1.0 - smoothstep(0.08, 0.13, length(fract(q) - 0.2 - 0.6 * at_)), some = step(1.0 - 0.6 * drift, fract(at_.x * 57.0 + at_.y * 31.0)); d = mix(d, vec3(0.62, 0.62, 0.58), mix(dot_ * some, 0.016 * drift, smoothstep(9.0, 26.0, far))); } }
          else { d *= 0.82 + 0.36 * close.b * (0.6 + 0.8 * close.a); bump = close.b * 0.1; }
          if (uSeason2.y > 0.0 && ((kind > 4.5 && kind < 7.5) || kind == 10.0 || kind == 11.0 || kind == 16.0)) d = lushly(d);
          d = greened(d, kind);
          if (salt > 0.0 && kind != 13.0) d = mix(d, vec3(0.47, 0.21, 0.33) * (0.45 + 0.9 * close.a), salt * mix(0.4, 1.0, smoothstep(10.0, 40.0, far)) * thriftAt(broad, mid, close) * (kind == 4.0 ? 0.25 : 0.42) * (1.0 - smoothstep(20.0, 30.0, y)));
          if (bulbs > 0.0) { // rows of narcissi: bare earth between banks of leaves, and the flowers over them
            vec2 way = rowWay(bulbs); float u = dot(xz, vec2(-way.y, way.x)) / ${ROW}, off = abs(fract(u + 0.5) - 0.5) * 2.0, seen = 1.0 - smoothstep(0.25, 0.8, far * 0.0016 / ${ROW}), by = 1.0 - smoothstep(8.0, 40.0, far), bank = mix(0.62, 1.0 - smoothstep(0.42 - 0.3 * by, 0.78 - 0.08 * by, off + (mix(close.a, close.b, by) - 0.5) * 0.3), seen); vec4 petal = petalOf(bulbs);
            vec3 earth = vec3(0.118, 0.088, 0.058) * (0.7 + 0.5 * close.a), leaf_ = vec3(0.046, 0.082, 0.026) * (0.65 + 0.7 * close.b); float heads = petal.a * (0.42 + 0.5 * mix(close.a, 0.5, even) + 0.3 * (mid.r - 0.5)) * smoothstep(14.0, 50.0, far); leaf_ = mix(leaf_, mix(earth * 0.5, leaf_, 0.4), by); // near by the flowers themselves stand over it (flowers.js)
            d = mix(d, mix(earth, mix(leaf_, petal.rgb * 0.8, clamp(heads, 0.0, 0.6)), bank), smoothstep(0.0, 0.5, uSeason2.z)); bump = bank * 0.25 * seen;
          }
          c = mix(d, c, rock);
        }
        ${stones ? '' : `if (kind > 3.5) { // roads and footpaths: where a footpath crosses bare rock it hardly shows
          vec3 path = pathAt(xz, (close.r - 0.5) * 1.2 + (close.b - 0.5) * 0.7 + (mid.b - 0.5) * 0.8, far * 0.0011);
          if (kind == 9.0 && path.y != 3.0) path.x = 0.0; // of these only tarmac shows on paving
          if (path.x > 0.0) {
            float worn = 0.66 + 0.24 * close.a + 0.3 * mid.b + 0.2 * close.b; // sand and grit, trodden
            vec3 slabbed = vec3(0.0); float lost = 0.0;
            if (path.y == 6.0 || path.y >= 8.0) { // old concrete, tamped across in ribs (deep ones at a drive's steep head), laid in bays with moss in the joints, soil and dead leaves along its edges
              float way = pathWay.x + (close.b - 0.5) * 0.02, deep = path.y == 8.0 ? smoothstep(0.0, 1.6, pathWay.y + (mid.r - 0.5) * 1.2) * (1.0 - smoothstep(0.75, 1.0, path.z)) : 0.0, pitch = 0.048, show = (1.0 - smoothstep(0.15, 0.6, far * 0.0011 / pitch)) * step(pathWay.y, 150.0);
              float rib = abs(fract(way / pitch + 0.1 * mid.b + 0.25 * close.r) - 0.5) * 2.0, worn_ = mix(smoothstep(0.35, 0.7, close.a * 0.5 + mid.g * 0.5) * 0.24, 0.3 * smoothstep(0.25, 0.55, close.a * 0.5 + mid.g * 0.5), deep);
              slabbed = vec3(0.24, 0.233, 0.215) * (0.76 + 0.14 * close.a + 0.18 * mid.b + 0.16 * broad.r) * (1.0 - worn_ * mix(0.45, smoothstep(0.35, 0.75, rib), show));
              float bay = min(fract(pathWay.x / 3.6), 1.0 - fract(pathWay.x / 3.6)) * 3.6, joint = 1.0 - smoothstep(0.012, 0.02 + 0.03 * close.b, bay + max(0.0, far * 0.0011 - 0.02)), px = max(far * 0.0011, 0.002), run_ = dot(xz, vec2(0.86, 0.51)) / 7.3 + 0.42 * (mid.r - 0.5) + 0.012 * (close.g - 0.5), crack = (1.0 - smoothstep(0.004, 0.012 + px, abs(fract(run_) - 0.5) * px / max(length(vec2(dFdx(run_), dFdy(run_))), 1e-5))) * smoothstep(0.42, 0.56, broad.g * 0.6 + mid.b * 0.4) * (1.0 - smoothstep(8.0, 30.0, far)) * smoothstep(0.035, 0.09, length(vec2(dFdx(run_), dFdy(run_))) / px);
              slabbed = mix(slabbed, mix(vec3(0.07, 0.062, 0.045), vec3(0.085, 0.10, 0.03), smoothstep(0.4, 0.6, mid.g)), (joint * step(path.y, 7.0) * (0.12 + 0.6 * smoothstep(0.35, 0.6, close.g * 0.5 + mid.r * 0.5)))); slabbed *= 1.0 - 0.5 * crack;
              slabbed *= mix(1.0, 0.55, smoothstep(0.74, 1.0, path.z + (close.b - 0.5) * 0.3)); slabbed *= 1.0 - 0.18 * smoothstep(0.5, 0.75, broad.b * 0.5 + mid.r * 0.5); // damp and dirt in blotches
              if (path.y == 9.0) { lost = smoothstep(-0.12, 0.12, pathWay.x / 5.2 - 0.55 + (mid.r - 0.5) * 1.1 + (close.b - 0.5) * 0.8 - 0.25 * (1.0 - path.z)); slabbed = mix(slabbed, vec3(0.40, 0.35, 0.27) * (0.80 + 0.16 * close.a + 0.12 * mid.r), lost); } // going under the sand of a track
            }
            vec3 p = path.y == 1.0 ? mix(vec3(0.33, 0.285, 0.225) * worn, c, 0.85 * smoothstep(0.5, 0.62, close.b * 0.55 + mid.g * 0.25 + 0.22 * path.z)) /* turf creeps in from its sides */ : path.y == 2.0 ? vec3(0.27, 0.26, 0.245) * (0.9 + 0.2 * close.a) : path.y == 3.0 ? vec3(0.15, 0.147, 0.142) * (0.88 + 0.16 * close.a + 0.12 * mid.r)
              : path.y == 4.0 ? mix(vec3(0.30, 0.26, 0.205) * worn, c, (1.0 - smoothstep(0.2, 0.42, path.z + (close.b - 0.5) * 0.3)) * 0.8) // two ruts, turf between
              : path.y > 4.2 && path.y < 4.7 ? mix(vec3(0.175, 0.142, 0.107) * (0.45 + 0.4 * close.a + 0.35 * mid.b + 0.35 * close.b), c, path.y < 4.45 ? (1.0 - smoothstep(0.3, 0.6, path.z + (close.b - 0.5) * 0.35 + (mid.r - 0.5) * 0.3)) * 0.95 : 0.0) // brown earth of a lane under trees and banks (P1707); with turf along its middle
              : path.y == 7.0 ? mix(vec3(0.43, 0.375, 0.29) * (0.80 + 0.16 * close.a + 0.12 * mid.r), mix(c, vec3(0.20, 0.17, 0.085), 0.3 * mid.g), 1.0 - smoothstep(0.28, 0.5, path.z + (close.b - 0.5) * 0.35 + (mid.r - 0.5) * 0.25)) // the same worn down to sand, the turf dry
              : path.y > 5.2 && path.y < 5.8 ? mix(vec3(0.192, 0.157, 0.132), vec3(0.24, 0.198, 0.166), smoothstep(0.45, 0.7, mid.r * 0.6 + broad.b * 0.4)) * (0.72 + 0.26 * close.a + 0.16 * close.b + 0.1 * mid.b) // sand and grit packed by trailers, dusty in patches (Porthloo's boatyard, P1699)
              : path.y == 5.0 ? vec3(0.45, 0.395, 0.30) * (0.80 + 0.14 * close.a + 0.14 * close.b) // dry sand, churned by wheels and feet
              : path.y == 6.0 || path.y >= 8.0 ? slabbed
              : mix(vec3(0.24, 0.18, 0.11), c * vec3(1.45, 1.2, 0.9), smoothstep(0.3, 0.75, close.b * 0.6 + mid.b * 0.4) * 0.75) * (0.7 + 0.5 * close.a); // worn turf over brown earth
            float much = path.x * (1.0 - (path.y > 1.5 ? 0.0 : 0.75) * rock); c = mix(c, p, much); bump *= 1.0 - (path.y == 2.0 || path.y == 3.0 || path.y == 6.0 || path.y >= 8.0 ? 1.0 : 0.85) * much; if (path.y == 2.0 || path.y == 3.0 || path.y == 6.0 || path.y >= 8.0) { tar = much * (1.0 - lost); sandy = much * lost; } else if (path.y == 5.0) sandy = much; else if (path.y == 7.0) sandy = much * smoothstep(0.28, 0.5, path.z); else grit = much * 0.8;
          }
        }`}
        // Below low water the bed is sand and weed by share, one thinning into the other, not the shore's kinds with their edges.
        float sunk = 1.0 - smoothstep(-1.5, 0.3, y + min(slope * 9.0, 0.8)); // sooner on a flat shore than on a rock's side
        if (sunk > 0.0) {
          float sand = texture2D(uBed, (xz + (vec2(mid.r, broad.r) - 0.5) * 14.0 - GRID.xy) / GRID.z).r;
          // The share is how bright the bed is beside clean sand, so on average that is what must show. Close to, it breaks into
          // clumps and bare gaps, most where it is half and half.
          float clump = close.b * 0.4 + mid.b * 0.35 + mid.r * 0.25 - 0.5;
          float bare = clamp(sand - clump * 9.0 * sand * (1.0 - sand) * (1.0 - 0.5 * even), 0.0, 1.0);
          vec3 weeds = mix(vec3(0.050, 0.046, 0.018), vec3(0.105, 0.088, 0.034), close.a * 0.5 + broad.b * 0.5) * (0.6 + 0.8 * close.b);
          vec3 floor_ = vec3(0.50, 0.43, 0.32) * (0.86 + 0.16 * mid.r + 0.1 * close.a);
          vec3 bedded = mix(weeds, floor_, ${stones ? '0.0' : 'bare'});
          c = mix(c, bedded, sunk); bump *= 1.0 - 0.6 * sunk;
        }
        ${stones ? '' : `if (vUnder.x > 0.0) { // between blocks of rock (stones.js): grit and broken shell on the shore, soil above, in their shade
          vec3 grit = mix(vec3(0.27, 0.235, 0.185), vec3(0.055, 0.045, 0.022), 1.0 - smoothstep(-0.2, 0.9, y)) * (0.4 + 1.1 * close.a) * (0.6 + 0.8 * close.b);
          grit = mix(grit, vec3(0.15, 0.142, 0.115) * (0.45 + close.b), smoothstep(4.0, 7.0, y)); float hid = smoothstep(0.1, 0.7, vUnder.x) * (1.0 - 0.85 * smoothstep(7.0, 10.0, y) * smoothstep(0.62, 0.8, lie.y)); /* turf in the hollows of a cliff's top */ c = mix(c, grit, hid); bump *= 1.0 - hid; }`}
        #ifdef USE_COLOR // the slabs' tint (slabs.js)
          c *= vColor.rgb;
        #endif
        { // the sea breaking on it
          vec3 w = abs(lie); vec2 across = w.y > 0.7 ? xz : vec2(w.x > w.z ? vWorld.z : vWorld.x, vWorld.y);
          vec2 wash = washAt(vWorld, smoothstep(0.03, 0.3, slope), broad, mid, uNoise, across);
          drenched = wash.y; c = mix(c * (1.0 - 0.45 * wash.y), vec3(0.80, 0.82, 0.82), wash.x * 0.93); bump *= 1.0 - 0.8 * wash.x;
        }
        c = mix(c, vec3(0.012, 0.022, 0.026) * (0.8 + 0.4 * broad.b), pool); bump *= 1.0 - pool;
${scans ? `
        vec3 grain = vec3(0.0); vec4 shape = vec4(0.0); float bareSand = max(kind == 1.0 ? 1.0 - rock : 0.0, sunk), green = kind > 3.5 && kind != 9.0 && kind != 12.0 ? (1.0 - rock) * (1.0 - sunk) : 0.0; float laid = tar + grit + sandy; bareSand = bareSand * (1.0 - laid) + sandy; green *= 1.0 - laid;
        float pave = max(tar, kind == 9.0 ? 1.0 - grit - sandy : 0.0), plain = max(0.0, 1.0 - bareSand - green - pave - grit), patch_ = close.r * 0.6 + mid.b * 0.4;
        lay(0, xz, patch_, bareSand, grain, shape); lay(1, xz, patch_, green, grain, shape); lay(2, xz, patch_, pave, grain, shape); lay(3, xz, patch_, grit, grain, shape);
        c *= grain + plain; shape += vec4(0.0, 0.0, 0.8, 1.0) * plain;
        above = smoothstep(uTide - 0.05, uTide + 0.12, y); // nothing under the water shines: the sea has the sky's reflection
        float soaked = above * max(drenched, damp * damp * smoothstep(0.25, 0.6, mid.r * 0.5 + close.b * 0.3 + 0.2 * damp)) * (1.0 - pool);
        float rough = mix(max(shape.z, 0.8), mix(0.42, 0.24, bareSand), soaked), open = mix(shape.w, 1.0, soaked * 0.5); shape.xy *= 1.0 - 0.8 * soaked;` : ''}
        diffuseColor.rgb = c;`)
      .replace('#include <roughnessmap_fragment>', 'float roughnessFactor = rough;')
      .replace('#include <lights_physical_fragment>', `#include <lights_physical_fragment>
        material.specularF90 = mix(1.0, 0.2, smoothstep(0.35, 0.75, rough)); material.specularColor *= (1.0 - pool) * above;`)
      .replace('#include <aomap_fragment>', scans ? 'reflectedLight.indirectDiffuse *= open; reflectedLight.indirectSpecular *= open * open * (1.0 - pool) * above;' : '#include <aomap_fragment>')
      .replace('#include <normal_fragment_maps>', `#include <normal_fragment_maps>
        { // the bump's slope, by the way it changes across the screen, let go as it gets finer than a pixel
          vec3 sx = dFdx(-vViewPosition), sy = dFdy(-vViewPosition), R1 = cross(sy, normal), R2 = cross(normal, sx);
          float det = dot(sx, R1); vec3 g = sign(det) * (dFdx(bump) * R1 + dFdy(bump) * R2);
          g *= 1.0 - smoothstep(0.02, 0.12, max(length(sx), length(sy)));
          g *= min(1.0, 0.8 * abs(det) / max(length(g), 1e-9)); // one kind of ground meeting another is not a cliff
          normal = normalize(abs(det) * normal - g * exp(-far * 0.02));
          if (pool > 0.0) { vec2 a = texture2D(uNoise, xz * 0.11 + uTime * vec2(0.021, 0.013)).rb, b = texture2D(uNoise, xz.yx * 0.37 - uTime * vec2(0.03, 0.017)).gb; normal = normalize(mix(normal, (viewMatrix * vec4((a.x + b.x - 1.0) * 0.09, 1.0, (a.y + b.y - 1.0) * 0.09, 0.0)).xyz, pool)); }
        }`)
      .replace('#include <clearcoat_normal_fragment_begin>', scans ? 'normal = normalize(normal + (viewMatrix * vec4(shape.x, 0.0, shape.y, 0.0)).xyz * 0.9 * (1.0 - pool));' : '#include <clearcoat_normal_fragment_begin>')
      .replace('#include <opaque_fragment>', `outgoingLight += diffuseColor.rgb * vec3(1.0, 0.9, 0.76) * dot(uSkyHorizon, vec3(0.333)) * (0.25 + 0.6 * smoothstep(0.12, 0.32, dot(diffuseColor.rgb, vec3(0.333)))); // light thrown back by the walls, haze and ground about it: shade is not black, least of all on pale sand
        if (pool > 0.0) { vec3 R = inverseTransformDirection(reflect(-normalize(vViewPosition), normal), viewMatrix); float F = 0.02 + 0.98 * pow(1.0 - clamp(dot(normalize(vViewPosition), normal), 0.0, 1.0), 5.0); outgoingLight = mix(outgoingLight, mix(uSkyHorizon, uSkyTop, sqrt(clamp(R.y, 0.0, 1.0))), F * pool); }
        #include <opaque_fragment>`);
  };
  m.customProgramCacheKey = () => `ground ${stones} ${!!scans}`;
  return m;
}
