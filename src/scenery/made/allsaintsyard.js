// The churchyard of All Saints, Bryher: fifty-two gravestones, each where P143 and P1578 together have it (two photographs from nearly one place, a year apart, and P303 from a third), the dry wall along its
// south side, its iron gate by the tower and the grown-over bank of boulders along the lane. Names are left off: the lines cut in the stones are only marks. Stones seen in P303 alone, an old print, had gone by 2010 and are left out.
// Judged: what the stones' backs look like, how thick they are, the shape of the small ones far from P143, and the wall where it is behind trees. In the church's frame: u east, o south.
import OWN from './own.gen.js';
import { plant } from '../garden.js';
import { block, boulder, chance } from '../kit.js';
import { lin } from '../parts.js';
import { LAYER } from '../textures.js';
import { boulderWall } from '../drywall.js';
import { sward } from '../thicket.js';
import { mat } from './flyingboat.js';

const of = (layer, hex) => ({ layer: LAYER[layer], color: lin(hex) });
// The land, cm: every 2 m along from u = -10, every 2 m out from o = -16
const LAND = [[531,548,522,485,478,477,484,495,507,522,541,565,589,616,646],[497,511,494,469,468,476,484,494,506,520,540,564,590,622,654],[473,479,469,460,468,478,489,500,514,526,541,561,585,621,660],[456,456,453,456,466,476,485,497,510,517,527,546,571,601,634],[445,445,445,451,462,473,481,490,501,509,516,531,548,565,585],[442,442,443,449,461,470,478,486,493,503,510,521,526,533,544],[437,438,440,448,460,468,475,483,490,501,506,515,513,518,529],[429,433,438,446,457,463,469,474,481,493,503,510,506,508,518],[422,430,437,443,454,458,464,470,477,486,494,503,503,505,508],[420,430,436,440,452,458,462,469,473,480,485,495,501,503,502],[424,433,435,438,446,451,456,459,465,473,479,488,499,501,497],[419,430,431,432,435,439,444,448,455,464,475,486,494,494,488],[410,422,427,426,425,428,432,437,443,452,463,473,481,481,477],[409,424,427,421,417,416,419,424,432,442,452,462,469,472,469],[417,436,428,416,409,406,408,411,416,428,442,454,461,464,462],[412,434,426,413,401,397,399,400,406,420,432,446,454,457,457],[393,420,421,409,395,393,392,398,405,413,423,439,447,450,448],[383,411,417,408,388,384,387,390,392,400,414,430,439,443,442],[393,416,415,403,381,379,383,386,383,390,406,422,432,437,437],[408,421,412,398,373,373,372,375,379,384,397,418,428,433,427],[408,416,410,392,369,368,368,369,373,379,393,412,425,429,418],[390,404,408,390,365,365,365,369,374,378,388,402,418,423,413],[377,398,405,385,362,362,364,368,370,375,384,393,405,413,407],[380,403,402,379,358,358,361,362,363,369,379,390,399,404,400],[395,410,399,376,358,356,356,356,356,359,370,385,397,401,392],[398,408,394,372,357,351,348,351,351,352,361,377,390,395,386],[399,403,394,373,357,350,348,349,348,348,358,372,383,387,382],[403,399,398,381,360,351,350,353,350,346,354,370,379,383,380],[398,395,397,384,358,349,350,350,349,346,353,369,378,381,376],[397,394,393,385,367,350,346,348,348,345,351,366,376,382,373],[418,405,390,385,380,357,350,348,345,345,350,364,374,382,370]];
const land = (u, o) => { const i = Math.min(LAND.length - 1.001, Math.max(0, (u + 10) / 2)), j = Math.min(LAND[0].length - 1.001, Math.max(0, (o + 16) / 2)), a = Math.floor(i), b = Math.floor(j), s = i - a, t = j - b; return ((LAND[a][b] * (1 - s) + LAND[a + 1][b] * s) * (1 - t) + (LAND[a][b + 1] * (1 - s) + LAND[a + 1][b + 1] * s) * t) / 100; };

// u, o, foot, how broad, how high, its head, its stone, how far its top leans along o for each metre
const GRAVES = [
  [34.17, 4.75, 3.89, 0.8, 1.42, 'gothic', 'g', -0.08], [31.38, 4.75, 3.97, 0.77, 1.43, 'gothic', 'g', -0.05], [33.82, 2.11, 3.76, 1.1, 0.48, 'low', 'b'], [31.5, 1.6, 3.87, 1.02, 0.5, 'low', 'b'], [28.03, 4.45, 3.98, 0.94, 0.64, 'peak', 'g'],
  [37.88, 1.97, 3.58, 0.74, 0.45, 'slab', 'g'], [40.08, -3.87, 3.46, 0.73, 0.95, 'round', 'l', -0.14], [40.71, -4.89, 3.46, 0.47, 0.37, 'slab', 'd', 0.1], [40.35, -5.39, 3.46, 0.72, 0.92, 'step', 'g'], [41.01, -7.27, 3.53, 0.69, 1.02, 'step', 'g'],
  [41.9, -7.92, 3.54, 1.0, 0.75, 'ornate', 'g'], [40.52, -7.93, 3.58, 0.77, 1.14, 'gothic', 'g'], [40.55, -9.15, 3.63, 0.79, 1.3, 'ears', 'g'], [32.0, -1.1, 3.6, 0.98, 0.61, 'flat', 'b'], [34.51, -3.05, 3.6, 0.5, 0.43, 'low', 'p'],
  [27.02, 1.9, 3.85, 0.77, 1.33, 'gothic', 'p'], [22.95, 4.11, 4.17, 0.68, 1.19, 'round', 'g'], [25.21, 4.78, 4.16, 0.99, 0.55, 'low', 'l'], [19.43, 5.84, 4.49, 0.72, 1.5, 'gothic', 'd'], [19.27, 4.62, 4.36, 0.71, 1.47, 'gothic', 'g'],
  [27.42, -0.4, 3.74, 0.72, 0.99, 'shoulder', 'd', -0.17], [28.4, -2.37, 3.73, 0.67, 0.93, 'peak', 'l'], [28.49, -3.05, 3.69, 0.69, 0.85, 'flat', 'l', -0.05], [30.87, -4.32, 3.6, 0.74, 0.94, 'shoulder', 'l'], [33.28, -5.11, 3.55, 0.76, 0.57, 'flat', 't'],
  [20.6, 2.11, 4.2, 0.59, 0.74, 'peak', 'l'], [13.18, 5.76, 4.8, 0.74, 1.58, 'gothic', 'g'], [18.57, 1.92, 4.22, 0.72, 1.38, 'round', 'p'], [19.79, 0.98, 4.1, 0.69, 1.0, 'slab', 'd'], [17.88, 1.63, 4.28, 0.59, 1.61, 'gothic', 'd'],
  [18.24, 1.19, 4.19, 0.75, 1.61, 'gothic', 'p'], [23.39, -1.76, 3.92, 0.59, 0.94, 'shoulder', 'l'], [27.76, -4.31, 3.75, 0.59, 0.76, 'shoulder', 'l'], [13.01, 2.65, 4.61, 0.75, 1.83, 'gothic', 'd'], [13.26, 2.37, 4.57, 0.54, 1.1, 'gothic', 'p'],
  [13.35, 1.73, 4.52, 0.43, 1.15, 'gothic', 'p'], [16.99, 0.09, 4.26, 0.74, 1.04, 'ornate', 'p'], [13.23, 1.16, 4.51, 0.55, 1.02, 'gothic', 'p'], [24.12, -3.2, 3.87, 0.6, 1.02, 'shoulder', 'l'], [27.82, -5.23, 3.76, 0.58, 0.96, 'peak', 'l', -0.1],
  [23.93, -3.96, 3.92, 0.75, 0.97, 'flat', 'd', -0.15], [29.89, -6.44, 3.7, 0.57, 0.93, 'round', 'l', 0.08], [32.34, -7.81, 3.63, 0.68, 0.85, 'shoulder', 'l', -0.05], [33.31, -7.05, 3.66, 0.93, 0.45, 'flat', 't'], [19.36, -3.03, 4.06, 0.73, 1.4, 'cross', 'l'],
  [19.79, -4.29, 3.98, 0.71, 1.29, 'gothic', 'd'], [19.79, -5.38, 3.99, 0.58, 0.88, 'shoulder', 'l'], [23.02, -6.92, 3.93, 0.7, 0.82, 'peak', 'l', -0.12], [19.65, -6.31, 3.99, 0.59, 0.79, 'round', 'd'], [19.32, -6.93, 4.03, 0.6, 0.68, 'round', 'd'],
  [36.83, -9.3, 3.68, 0.5, 0.57, 'wavy', 'p'], [33.45, -9.02, 3.7, 0.44, 0.32, 'slab', 'g'],
];
// Half its breadth (of 1) at each height (of 1), from the foot up; `arc` rounds the head over: two arcs that meet in a point, or one.
const arch = (from, p = 1, half = 1, n = 9) => Array.from({ length: n + 1 }, (_, i) => { const t = i / n; return [half * (p > 1 ? 1 - t ** p * (0.72 + 0.28 * t) : Math.sqrt(Math.max(0, 1 - t * t))), from + (1 - from) * t]; });
const HEADS = {
  gothic: [[1, 0], ...arch(0.52, 2.3)], round: [[1, 0], ...arch(0.74)], flat: [[1, 0], [1, 0.97], [0.97, 1]], slab: [[1, 0], [1, 0.84], [0.9, 0.93], [0.55, 0.99], [0.2, 1]], low: [[1, 0], [1, 0.8], [0.93, 0.92], [0.6, 0.98], [0.2, 1]],
  peak: [[1, 0], [1, 0.72], [0.93, 0.79], [0.55, 0.91], [0.2, 0.98], [0, 1]], shoulder: [[1, 0], [1, 0.76], [0.94, 0.8], [0.84, 0.8], ...arch(0.82, 1, 0.82, 7)], wavy: [[1, 0], [1, 0.86], [0.8, 0.95], [0.5, 0.94], [0.25, 1]],
  step: [[1, 0], [1, 0.56], [0.88, 0.58], [0.88, 0.63], [0.76, 0.65], [0.76, 0.7], [0.62, 0.72], [0.62, 0.76], ...arch(0.77, 1.5, 0.52, 6)], ears: [[0.86, 0], [0.86, 0.44], [1, 0.47], [1, 0.56], [0.9, 0.58], ...arch(0.58, 2.7, 0.88)],
  ornate: [[1, 0], [1, 0.16], [0.97, 0.27], [0.88, 0.36], [0.74, 0.41], [0.66, 0.45], [0.66, 0.5], ...arch(0.52, 2.2, 0.62, 8)],
};
const STONE = { g: [0x85888a, 0x777b7c, 0x939693], p: [0xaaa9a0, 0x9d9d94, 0xb5b3a8], l: [0x77765f, 0x8a8872, 0x66664f], d: [0x55564b, 0x474940, 0x63645a], b: [0x757a78, 0x676c6a, 0x828683], t: [0x3d4244, 0x454a4b, 0x363b3d] };
for (const k of Object.keys(STONE)) STONE[k] = STONE[k].map(lin);

function headstone(m, f, [u, o, y, w, h, head, tone, lean = 0], i) {
  const near = m.level > 2, mid = m.level > 0.5, set = STONE[tone], line = HEADS[near || !['ears', 'step', 'ornate'].includes(head) ? head : 'gothic'], q = (k) => chance(i * 7.3 + k * 3.1), T = (w < 0.62 ? 0.085 : 0.115) * (head === 'low' ? 1.9 : 1), back = 0.05 * (q(1) - 0.4), foot = y - 0.25, round = head === 'gothic' || head === 'ears' || head === 'step' || head === 'ornate';
  const P = (a, b, s) => { const t = b * h; return [u + s * T / 2 - back * t, o + (a * w) / 2 + lean * t, y + t - 0.02 * a * q(2)]; }, half = (t) => { for (let k = 1; k < line.length; k++) if (t <= line[k][1] + 1e-6) { const [a, p] = line[k - 1], [b, r] = line[k]; return r - p < 1e-5 ? b : a + ((b - a) * (t - p)) / (r - p); } return line.at(-1)[0]; };
  const flat = (k) => ({ layer: LAYER.concrete, color: set[0].map((v) => v * k) });
  const shape = near ? line : mid ? line.filter((_, k) => k < 2 || k === line.length - 1 || k % 3 === 0) : [[1, 0], [1, 0.72], [line.at(-1)[0] * 0.7 + 0.2, 1]], ring = [[1, -0.25 / h], ...shape.slice(1).map((p) => p), ...shape.slice(1).reverse().map(([a, b]) => [-a, b]), [-1, -0.25 / h]];
  if (!near) { for (const s of [1, -1]) m.flat(f, ring.map(([a, b]) => P(a, b, s)), [s, 0, 0], flat(0.97)); if (mid) for (let k = 1; k < ring.length; k++) { const [a, b] = ring[k - 1], [c, d] = ring[k]; if (Math.hypot(a - c, b - d) > 0.03) m.flat(f, [P(a, b, 1), P(c, d, 1), P(c, d, -1), P(a, b, -1)], [0, d - b, a - c + 0.01], flat(1.1)); } return; }
  // both faces in small pieces, each its own shade: paler or greener in blotches, darker along the foot and where the rain runs off the head
  const spot = (a, b, s) => { const x = a * w * 3 + i * 5.3, z = b * h * 6 + s * 9, n = 0.5 + 0.25 * Math.sin(x * 2.1 + z * 1.3) + 0.25 * Math.sin(z * 2.7 - x * 3.3 + i), n2 = chance(Math.round(x * 9) * 1.7 + Math.round(z * 9) * 3.9), c = set[1].map((v, k) => v + (set[2][k] - v) * (0.65 * n + 0.35 * n2)), edge = Math.abs(a) > half(b) * 0.88 || b > 0.94 ? 0.86 : 1, damp = b < 0.12 ? 0.75 + b * 2 : 1; return c.map((v) => Math.min(255, v * edge * damp * (0.94 + 0.12 * n2))); };
  const ys = [...new Set([-0.25 / h, ...line.slice(1).map((p) => p[1]), ...Array.from({ length: Math.ceil(h / 0.075) }, (_, k) => (k * 0.075) / h)])].sort((a, b) => a - b).filter((v, k, l) => !k || v - l[k - 1] > 1e-4), C = 8;
  for (const s of [1, -1]) { const pos = [], nor = [], col = [], uv = [], tri = [], [e0, , e1] = [f.t[0] * s, 0, f.t[1] * s];
    for (let r = 1; r < ys.length; r++) { const a = ys[r - 1], b = ys[r], ha = half(a + 1e-5), hb = half(b - 1e-5); for (let c = 0; c <= C; c++) for (const [t, hw] of [[a, ha], [b, hb]]) { const x = ((c / C) * 2 - 1) * hw; pos.push(f.at(...P(x, t, s))); nor.push([e0, 0, e1]); col.push(spot(x, Math.max(0, t), s)); uv.push([x * w * 0.9 + i, t * h * 0.9]); if (c && t === b) { const d = pos.length - 1; if (s > 0) tri.push(d - 3, d - 1, d - 2, d - 2, d - 1, d); else tri.push(d - 3, d - 2, d - 1, d - 2, d, d - 1); } } }
    const A = pos[tri[0]], B = pos[tri[1]], D = pos[tri[2]], v = B.map((x, k) => x - A[k]), z = D.map((x, k) => x - A[k]), up = (v[1] * z[2] - v[2] * z[1]) * e0 + (v[0] * z[1] - v[1] * z[0]) * e1; if (up < 0) for (let k = 0; k < tri.length; k += 3) [tri[k + 1], tri[k + 2]] = [tri[k + 2], tri[k + 1]];
    m.mesh.patch(pos, nor, col, uv, tri, LAYER.concrete); }
  for (let k = 1; k < ring.length; k++) { const [a, b] = ring[k - 1], [c, d] = ring[k]; m.flat(f, [P(a, b, 1), P(c, d, 1), P(c, d, -1), P(a, b, -1)], [0, (d - b) * h, ((a - c) * w) / 2 + 1e-4], flat(1.02)); }
  // a raised edge round the better ones, a small carving in the head, and the lines of writing as marks no one can read
  const over = (pts, k, e = 0.006) => m.flat(f, pts.map(([a, b]) => { const p = P(-a, b, 1); return [p[0] + e, p[1], p[2]]; }), [1, 0, 0], k); if (tone === 'd' && i % 2 || head === 'cross') return;
  if (round && tone !== 'd') { const r = 0.84, lo = 0.1, pts = line.filter((p) => p[1] >= 0.5), rim = [[1, lo], ...pts.map((p) => p)], light = flat(1.16), dark = flat(0.62); for (const s of [-1, 1]) for (let k = 1; k < rim.length; k++) { const [a, b] = rim[k - 1], [c, d] = rim[k], cb = (v) => v - (v > 0.7 ? 0.06 * (v - 0.7) / 0.3 : 0); over([[s * a * 0.99, b], [s * c * 0.99, d], [s * c * r, cb(d)], [s * a * r, cb(b)]], light, 0.014); over([[s * a * r, cb(b)], [s * c * r, cb(d)], [s * c * (r - 0.05), cb(d) - 0.004], [s * a * (r - 0.05), cb(b) - 0.004]], dark, 0.004); }
    for (let k = 0; k < 7; k++) { const a = k * 0.9, x = 0.13 * Math.cos(a), b = 0.765 + (0.045 * Math.sin(a) * w) / h * 1.4, d = 0.07; over([[x - d, b - 0.012], [x, b - 0.022], [x + d, b], [x, b + 0.024]], flat(k % 2 ? 1.22 : 1.08), 0.008 + 0.002 * k); } }
  const pale = tone === 't', ink = { layer: LAYER.concrete, color: pale ? lin(0xb9bcb8) : set[0].map((v) => v * 0.42) }, top = head === 'flat' || head === 'low' || head === 'slab' ? 0.8 : round ? 0.6 : 0.72, size = 0.032, step = (size * 1.75) / h; let n = 0;
  for (let b = top; b > (h > 0.9 ? 0.26 : 0.3) && n < 9; b -= step, n++) { const hw = Math.min(half(b), 0.86) * (0.35 + 0.42 * chance(i * 3.3 + n * 5.9)), big = n % 3 === 1 ? 1.3 : 0.9, cw = (0.021 * big * 2) / w; for (let x = -hw, k = 0; x < hw; x += cw, k++) { const c = chance(k * 3.7 + n * 11.3 + i); if (c < 0.16) continue; const th = (0.0065 * 2) / w, tall = (size * big) / h / 2, k2 = Math.floor(c * 50) % 4; over([[x, b - tall], [x + th, b - tall], [x + th, b + tall], [x, b + tall]], ink); if (k2) over([[x, b + (k2 - 2) * tall * 0.85 - 0.003], [x + cw * 0.62, b + (k2 - 2) * tall * 0.85 - 0.003], [x + cw * 0.62, b + (k2 - 2) * tall * 0.85 + 0.003], [x, b + (k2 - 2) * tall * 0.85 + 0.003]], ink); if (k2 === 2) over([[x + cw * 0.5, b - tall], [x + cw * 0.5 + th, b - tall], [x + cw * 0.5 + th, b + tall], [x + cw * 0.5, b + tall]], ink); } }
}
// The stone cross on a plinth whose arms are broken short (P143)
function brokenCross(m, f, [u, o, y, , h]) {
  const S = (k) => ({ layer: LAYER.concrete, color: STONE.l[k] }), B = (a, b, c, d, k, e) => block(m, f, u - a / 2, u + a / 2, o - b / 2 + (e ?? 0), o + b / 2 + (e ?? 0), y + c, y + d, S(k), { c: 0.015 });
  if (m.level < 2) { m.box(f, u - 0.2, u + 0.2, o - 0.25, o + 0.25, y - 0.2, y + 0.3, S(0)); m.box(f, u - 0.08, u + 0.08, o - 0.1, o + 0.1, y + 0.3, y + h, S(1)); return; } B(0.62, 0.73, -0.25, 0.2, 0); B(0.4, 0.48, 0.2, 0.37, 1); B(0.15, 0.2, 0.37, h - 0.34, 1); B(0.16, 0.36, h - 0.34, h - 0.12, 0, 0.02); B(0.15, 0.2, h - 0.12, h, 1);
}
// Low kerbs round three graves, one with an urn (P1578)
const KERBS = [[33.1, 35.2, -7.4, -6.45], [31.6, 33.6, 0.1, 1.2], [32.1, 33.9, -1.55, -0.6]];

// The iron gate beside the tower, with the wall it hangs to (P1081, P1576)
function gate(m, f) {
  const B = of('render', 0x24272a), g = f.across(-4.58, 0, -1), a = 3.4, b = 4.32, y0 = 5.13, y1 = 6.28; if (m.level < 2) return; const bar = (u, v, x, y, r) => m.mesh.bar(g.at(u, 0, v), g.at(x, 0, y), r, B, 6);
  for (const u of [a, b]) bar(u, 4.9, u, y1 + 0.12, 0.022); for (const y of [y0, y0 + 0.2, y1 - 0.14]) bar(a, y, b, y, 0.014); for (let i = 1; i < 8; i++) { const u = a + ((b - a) * i) / 8; bar(u, y0, u, y1 + 0.05 * Math.sin((i / 8) * 3.1416), 0.009); } bar(a, y1, b, y1, 0.012);
}

const WALL = [[-3.9, 7.9], [5, 7.4], [15, 6.7], [25, 6.2], [35, 6.3], [46, 6.2]], TOP = [[-4, 6.35], [5, 6.15], [12, 5.75], [18, 5.35], [27, 5.2], [32, 5.1], [36, 4.95], [46, 4.9]], on = (list, u) => { let k = 1; while (k < list.length - 1 && u > list[k][0]) k++; const [a, p] = list[k - 1], [b, q] = list[k]; return p + ((q - p) * (u - a)) / (b - a); };
const LOOKS = [0x8b857a, 0x7a756b, 0x9a9488, 0x6a665d, 0xa39a88, 0x837a6c].map((h) => of('concrete', h));
// The lane's bank: its inner foot and its edge on the lane
const inner = (u) => on([[14, -7.9], [20, -8.6], [29, -9.3], [36, -9.75], [46, -10.3]], u), outer = (u) => on([[14, -9.9], [20, -10.35], [29, -11.0], [40, -12.0], [46, -12.9]], u), crest = (u) => on([[14, -9.0], [20, -9.7], [29, -10.2], [40, -10.9], [46, -11.7]], u), humps = (u, o) => land(u, o) + 0.34 * Math.min(1, (u - 13.5) / 3) * Math.exp(-(((o - crest(u)) / 0.62) ** 2)) * (0.85 + 0.3 * Math.sin(u * 0.9));
const BOULDERS = [[40.6, -10.65, 0.7], [39.0, -10.7, 0.55], [38.3, -10.6, 0.6], [37, -10.65, 0.6], [39.4, -11.3, 0.4], [32.8, -10.0, 0.6], [28, -9.7, 0.5], [35.5, -10.2, 0.65], [32.5, -9.9, 0.45], [39.1, -11.1, 0.35], [34.3, -10.2, 0.5], [30.6, -9.9, 0.45], [45.05, -11.55, 0.46], [45.3, -11.9, 0.44], [45.5, -12.05, 0.36], [45.62, -11.98, 0.34], [44.3, -11.2, 0.5]], GREY = [0xa7a39a, 0x98948b, 0xb4afa5, 0x8d8880].map(lin), ORANGE = lin(0xb08a4e);

export function yard(m, f) {
  const near = m.level > 2, fine = m.level > 1;
  GRAVES.forEach((g, i) => (g[5] === 'cross' ? brokenCross(m, f, g) : headstone(m, f, g, i + 1)));
  const line = WALL.map(([u, o]) => [u, o]), pts = Array.from({ length: 26 }, (_, i) => { const u = -3.9 + i * 2, o = on(line, u); return [u, o, land(u, o) - 0.1, on(TOP, u)]; });
  if (fine) boulderWall(m, f, near ? pts : pts.filter((_, i) => i % 3 === 0 || i === 25), { looks: LOOKS, side: -1, wide: 0.62, size: near ? 0.4 : 1.5, seed: 3 });
  for (let i = 1; i < pts.length; i += fine ? 1 : 5) { const a = pts[i - 1], b = pts[Math.min(pts.length - 1, i + (fine ? 0 : 4))], look = of('concrete', 0x4a463e), t = fine ? 0.12 : 0; m.flat(f, [[a[0], a[1] - (fine ? 0.05 : 0.3), a[2]], [b[0], b[1] - (fine ? 0.05 : 0.3), b[2]], [b[0], b[1] - (fine ? 0.05 : 0.3), b[3] - t], [a[0], a[1] - (fine ? 0.05 : 0.3), a[3] - t]], [0, -1, 0], fine ? look : LOOKS[0]); } // its core: no light comes between the stones
  const west = [[-4.5, 4.45, 5.25, 6.35], [-4.35, 6, 5.45, 6.45], [-3.95, 7.9, 5.7, 6.55]]; if (fine) for (const s of [1, -1]) boulderWall(m, f, west, { looks: LOOKS, side: s, wide: 0.66, size: near ? 0.42 : 1.1, seed: 11 + s }); else m.box(f, -4.7, -4.1, 4.5, 7.9, 5.2, 6.4, LOOKS[0], { back: true });
  gate(m, f); if (!fine) return;
  for (const [u0, u1, o0, o1] of KERBS) { const y = (u, o) => land(u, o), S = { layer: LAYER.concrete, color: STONE.b[2] }, t = 0.12, h = 0.1; for (const [a, b, c, d] of [[u0, u1, o0, o0 + t], [u0, u1, o1 - t, o1], [u1 - t, u1, o0 + t, o1 - t]]) m.box(f, a, b, c, d, y((a + b) / 2, (c + d) / 2) - 0.15, y((a + b) / 2, (c + d) / 2) + h, S, { back: true }); }
  if (near) { const [x, , z] = f.at(33.8, -6.75, 0); m.mesh.lathe({ x, z, sides: 12, rings: [[0.09, 3.66], [0.09, 3.72], [0.15, 3.84], [0.14, 3.94], [0.09, 3.96]], layer: LAYER.concrete, color: STONE.d[2] }); }
  mat(m, f, [14, 46], outer, inner, humps, { rough: 0.32, step: near ? 0.4 : 2, thick: 170, tall: 0.9, long: 0.24, leaf: 0.27, leaves: [0x5d7a2c, 0x6f8d33, 0x4d6a26, 0x86994a], under: [0x66783a, 0x76853f, 0x5b6d32], blades: [0x7a9a38, 0x86a642, 0x6a8a31, 0x94a456, 0xaaa068, 0x5f8030, 0x8ca648] });
  sward(near ? m : { mesh: m.mesh, level: 3 }, f, { ring: [[14.5, outer(14.5)], [20, outer(20)], [29, outer(29)], [40, outer(40)], [46, outer(46)], [46, inner(46)], [36, inner(36)], [29, inner(29)], [20, inner(20)], [14.5, inner(14.5)]], floor: (u, o) => humps(u, o) + 0.1, many: near ? 380 : 55, high: near ? [0.08, 0.26] : [0.14, 0.34], wide: near ? 0.0042 : 0.011, thin: 0.2, seed: 5, looks: [0x7c9c3b, 0x8cab48, 0x6c8c33, 0x9fa95f, 0xb3a872, 0x76963a].map((h) => of('render', h)) });
  BOULDERS.forEach(([u, o, l], i) => boulder(m, f, u, o, humps(u, o) + (i > 11 ? 0.13 : 0.09), [l, l * (0.62 + 0.25 * chance(i)), l * 0.8], 6.28 * chance(i * 3), i + 40, { tones: GREY, rough: 0.04, lichen: { color: ORANGE, much: 0.08 }, sides: near ? [20, 11] : [8, 4] }));
  plant(m.mesh, near ? OWN.gardens.allsaintslane : OWN.gardens.allsaintslane.filter((_, i) => i % 2 === 0), m.level); // bracken over the wall across the lane (P1578)
  plant(m.mesh, near ? OWN.gardens.allsaints : OWN.gardens.allsaints.filter(([kind, , , , size]) => kind !== 'tuft' || size > 0.42), m.level); // from across the lane only the larger ones
}
