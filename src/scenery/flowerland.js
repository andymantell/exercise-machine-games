// Where flowers grow, written into the map of kinds (ground.js) as it is read, so that it costs no picture of its own: which cells are narcissus fields, with the kind and the way
// of their rows, and which lie near enough the sea for thrift. And what the shaders need to read it back and to follow the season (season.js).
import { lin } from './parts.js';
import { NARCISSI, seasonOf } from './season.js';

const FIELD = 64, COAST = 32, WAYS = 16; // a byte from FIELD up is a flower field, kind * WAYS + way; one from COAST up is its own kind near the sea
const PLOUGHED = new Set([5, 6, 7]), SALTY = new Set([3, 4, 5, 6, 13]); // rough, grass, field; rock, heath, rough, grass, bracken
const REACH = 5, BLOCK = 4; // thrift grows within REACH blocks of 4 cells of 4 m of open water

export const kindOf = (v) => (v >= FIELD ? 7 : v >= COAST ? v - COAST : v);
export const codes = (v) => (v >= FIELD ? { kind: Math.floor((v - FIELD) / WAYS), way: (v - FIELD) % WAYS } : null);
export const salty = (v) => v >= COAST && v < FIELD;

// The fields of flowers.json: [kind, way, x, z, x, z, ...], decimetres.
export function rasterize(kinds, size, fields, { X0, Z0, CELL }) {
  for (const [kind, way, ...flat] of fields) {
    const p = []; for (let i = 0; i < flat.length; i += 2) p.push([(flat[i] / 10 - X0) / CELL, (flat[i + 1] / 10 - Z0) / CELL]);
    const lo = Math.max(0, Math.floor(Math.min(...p.map((q) => q[1])))), hi = Math.min(size - 1, Math.ceil(Math.max(...p.map((q) => q[1]))));
    for (let j = lo; j <= hi; j++) {
      const y = j + 0.5, cut = []; p.forEach((a, i) => { const b = p[(i + 1) % p.length]; if (a[1] > y !== b[1] > y) cut.push(a[0] + ((b[0] - a[0]) * (y - a[1])) / (b[1] - a[1])); }); cut.sort((a, b) => a - b);
      for (let c = 0; c + 1 < cut.length; c += 2) for (let i = Math.max(0, Math.ceil(cut[c] - 0.5)); i < Math.min(size, cut[c + 1] - 0.5); i++) if (PLOUGHED.has(kindOf(kinds[j * size + i]))) kinds[j * size + i] = FIELD + kind * WAYS + way;
    }
  }
}

// Marks the land near the sea. Open water (0) and weed on the bed (15) are sea.
export function coastal(kinds, size) {
  const n = Math.ceil(size / BLOCK), far = new Uint8Array(n * n).fill(99);
  for (let j = 0; j < size; j++) for (let i = 0; i < size; i++) { const v = kinds[j * size + i]; if (v === 0 || v === 15) far[Math.floor(j / BLOCK) * n + Math.floor(i / BLOCK)] = 0; }
  const pass = (from, to, d) => { for (let j = from; j !== to; j += d) for (let i = from; i !== to; i += d) { const o = j * n + i, a = i - d >= 0 && i - d < n ? far[o - d] + 1 : 99, b = j - d >= 0 && j - d < n ? far[o - d * n] + 1 : 99; if (a < far[o]) far[o] = a; if (b < far[o]) far[o] = b; } };
  pass(0, n, 1); pass(n - 1, -1, -1);
  for (let j = 0; j < size; j++) for (let i = 0; i < size; i++) { const o = j * size + i, v = kinds[o]; if (v && v < COAST && SALTY.has(v) && far[Math.floor(j / BLOCK) * n + Math.floor(i / BLOCK)] <= REACH) kinds[o] = v + COAST; }
}

// The flower field at a spot, in cells from the map's corner: cells are 4 m, so the edge is drawn between them, or it would go in steps. Flower code, or 0. fieldAt below is the same.
export function fieldCode(codeOf, u, v) {
  const x = u - 0.5, y = v - 0.5, i = Math.floor(x), j = Math.floor(y), a = x - i, b = y - j, near = [[i, j, (1 - a) * (1 - b)], [i + 1, j, a * (1 - b)], [i, j + 1, (1 - a) * b], [i + 1, j + 1, a * b]].map(([p, q, w]) => [codeOf(p, q), w]);
  const all = (c) => near.reduce((n, [k, w]) => n + (k === c ? w : 0), 0), most = Math.max(...near.map(([k]) => k)), here = codeOf(Math.floor(u), Math.floor(v));
  return most >= FIELD && all(most) > 0.5 ? most : here >= FIELD && all(here) > 0.5 ? here : 0;
}

// Reading the byte back; also for a shader that has no season in it (stones.js).
export const KIND_GLSL = `float kindOf(float v) { return v > ${FIELD - 0.5} ? 7.0 : v > ${COAST - 0.5} ? v - ${COAST}.0 : v; }`;
// uSeason: bracken dead, how high it stands, thrift, heather. uSeason2: the age of dead bracken, how lush grass is, how far up the narcissi are. uPetal: each kind's petals, and how full in flower.
export const SEASON_GLSL = `
uniform vec4 uSeason; uniform vec4 uSeason2; uniform vec4 uPetal[${NARCISSI.length}];
${KIND_GLSL}
vec3 deadFern(float luck) { float a = uSeason2.x + (luck - 0.5) * 0.5; return a < 1.0 ? mix(vec3(0.185, 0.128, 0.036), vec3(0.118, 0.069, 0.038), clamp(a, 0.0, 1.0)) : mix(vec3(0.118, 0.069, 0.038), vec3(0.094, 0.068, 0.046), clamp(a - 1.0, 0.0, 1.0)); }
float turned(float luck) { return smoothstep(luck - 0.12, luck + 0.12, uSeason.x * 1.24 - 0.12); }
vec3 lushly(vec3 c) { return c * mix(vec3(1.0), vec3(0.80, 1.0, 0.76), uSeason2.y); }
float thriftAt(vec4 broad, vec4 mid, vec4 close) { return smoothstep(0.49, 0.58, mid.b * 0.45 + close.r * 0.35 + broad.r * 0.2); }
float fieldAt(sampler2D kinds, vec2 cell) {
  ivec2 i = ivec2(floor(cell - 0.5)); vec2 f = fract(cell - 0.5); vec4 w = vec4((1.0 - f.x) * (1.0 - f.y), f.x * (1.0 - f.y), (1.0 - f.x) * f.y, f.x * f.y);
  vec4 c = floor(vec4(texelFetch(kinds, i, 0).r, texelFetch(kinds, i + ivec2(1, 0), 0).r, texelFetch(kinds, i + ivec2(0, 1), 0).r, texelFetch(kinds, i + ivec2(1, 1), 0).r) * 255.0 + 0.5);
  float most = max(max(c.x, c.y), max(c.z, c.w)), here = f.x < 0.5 ? (f.y < 0.5 ? c.x : c.z) : (f.y < 0.5 ? c.y : c.w);
  return most > ${FIELD - 0.5} && dot(w, vec4(equal(c, vec4(most)))) > 0.5 ? most : here > ${FIELD - 0.5} && dot(w, vec4(equal(c, vec4(here)))) > 0.5 ? here : 0.0;
}
vec2 rowWay(float code) { float a = mod(code - ${FIELD}.0, ${WAYS}.0) * ${(Math.PI / WAYS).toFixed(6)}; return vec2(cos(a), sin(a)); }
vec4 petalOf(float code) { return uPetal[int(min((code - ${FIELD}.0) / ${WAYS}.0, ${NARCISSI.length - 1}.0))]; }`;

export const ROW = 0.85, STRIDE = 0.3; // m: between rows of bulbs, and between clumps along one
export const wayOf = (way) => [Math.cos((way * Math.PI) / WAYS), Math.sin((way * Math.PI) / WAYS)];

// The uniforms of the above, for every material to share; set(date) moves them.
const petals = NARCISSI.map((n) => lin(n.petal).map((v) => v / 255));
export const season = { uSeason: { value: [0, 1, 0, 0] }, uSeason2: { value: [0, 0, 0, 0] }, uPetal: { value: new Float32Array(NARCISSI.length * 4) } };
export function setSeason(date) {
  const s = seasonOf(date); season.uSeason.value.splice(0, 4, s.dead, s.tall, s.thrift, s.heather); season.uSeason2.value.splice(0, 4, s.age, s.lush, s.leaf, 0);
  petals.forEach((c, i) => season.uPetal.value.set([...c, s.bloom[i]], i * 4)); return s;
}
setSeason(null);
