// St Martin's Daymark on Chapel Down, with what stands round it: the boulder on its mound, the paving at its foot, the survey pillar, the ruin of the signal station (1804 to 1815) and the
// smaller ruin to the south of it. landmarks.js has the shapes seen from far off.
// Read from P1057 (the west side, close), P1058 and P1615 (from the south, over the ruins), P1616 (from the west), P31 and P30 (from the air); all six solved together with the laser survey, to about 4
// pixels, 7 in P1057, which was taken through a wide lens.
// Judged: the coursing on the sides no photograph shows close to, and that it is of large squared granite all the way round; the typeface of the carved letters; how thick the ruins' walls are, and
// their west wall between its two ends.
import { block, boulder, chance, ashlar } from '../kit.js';
import { Frame, lin } from '../parts.js';
import { LAYER } from '../textures.js';
import { plant } from '../garden.js';
import { lettering } from './lettering.js';
import own from './own.gen.js';

const of = (layer, hex) => ({ layer: LAYER[layer], color: lin(hex) });
const X = 4188.42, Z = -6098.7, WHITE = of('render', 0xe9ecec), RED = of('render', 0x7a1c1d), LEDGE = of('render', 0xc9ccc9), IRON = of('render', 0x33353a);
// The tower: radius and height where its bands meet, from the foot; a straight taper between each.
export const RINGS = [[2.413, 48.03], [2.331, 50.17], [2.292, 51.95], [2.221, 54.13], [2.064, 54.18], [1.533, 55.76], [0.775, 58.07], [0.229, 59.98]], BANDS = [WHITE, RED, WHITE, LEDGE, RED, WHITE, RED];
const radius = (y) => { for (let i = 1; i < RINGS.length; i++) if (y <= RINGS[i][1] + 1e-6) { const [p, a] = RINGS[i - 1], [q, b] = RINGS[i]; return p + ((q - p) * (y - a)) / (b - a); } return RINGS.at(-1)[0]; };

// One stone of the tower under its paint: a curved face whose edges turn in `deep` to the joint. a0, a1: angles; out: how far it stands from the true round.
function curved(m, a0, a1, y0, y1, look, deep, out, seed) {
  const n = Math.max(2, Math.ceil((a1 - a0) / 0.12)), edge = 0.016, k = edge / radius(y0), P = [], N = [], K = [], UV = [], tri = [], us = [a0, a0 + k, ...Array.from({ length: n - 1 }, (_, i) => a0 + k + ((a1 - a0 - 2 * k) * (i + 1)) / n), a1 - k, a1], ys = [y0, y0 + edge, (y0 + y1) / 2, y1 - edge, y1], W = us.length, H = ys.length;
  const lean = (radius(y0) - radius(y1)) / (y1 - y0);
  ys.forEach((y, j) => us.forEach((a, i) => {
    const rim = i === 0 || i === W - 1 || j === 0 || j === H - 1, r = radius(y) + (rim ? -deep : out + 0.005 * (chance(i * 3.1 + j * 7.7 + seed) - 0.5)), c = Math.cos(a), s = Math.sin(a), side = (i === 0 ? -1 : i === W - 1 ? 1 : 0) * 0.45, up = (j === 0 ? -1 : j === H - 1 ? 1 : 0) * 0.45 + lean + 0.05 * (chance(i * 5.3 + j * 1.9 + seed) - 0.5), l = Math.hypot(1, side, up);
    P.push([X + r * c, y, Z + r * s]); N.push([(c - side * s) / l, up / l, (s + side * c) / l]); const g = (rim ? (deep > 0.02 ? 0.72 : 0.975) : 1) * (0.965 + 0.05 * chance(i + j * 11 + seed * 1.3)); K.push(look.color.map((v) => Math.min(255, v * g))); UV.push([-a * r, y - 48]);
  }));
  for (let j = 1; j < H; j++) for (let i = 1; i < W; i++) { const a = (j - 1) * W + i - 1, b = a + W; tri.push(a, b, a + 1, a + 1, b, b + 1); }
  m.mesh.patch(P, N, K, UV, tri, look.layer);
}
const DOOR = 0.34 / 2.37, SIGN = [0.335 / 2.33, 50.17, 50.45]; // half as wide as the walled-up doorway, in angle; the sunk panel with the letters over it
const SHELL = [[2.413, 48.03], [2.331, 50.17], [2.205, 50.171], [2.2, 50.45], ...RINGS.slice(2)].map(([r, y], i) => [r - (i === 2 || i === 3 ? 0 : 0.03), y]); // just inside the stones, further in behind the letters
function tower(m) {
  const fine = m.level > 2;
  if (!fine) { m.mesh.lathe({ x: X, z: Z, sides: m.level < 1 ? 20 : m.level < 2 ? 32 : 48, rings: [[2.43, 47.4], ...RINGS, [0.13, 60.07], [0, 60.1]], looks: [WHITE, ...BANDS, RED, RED], ...WHITE }); return; }
  m.mesh.lathe({ x: X, z: Z, sides: 64, rings: [[2.42, 47.4], [2.41, 48.03]], looks: [WHITE], ...WHITE }); m.mesh.lathe({ x: X, z: Z, sides: 64, rings: [[2.221, 54.13], [2.05, 54.185]], looks: [LEDGE], ...LEDGE }); m.mesh.lathe({ x: X, z: Z, sides: 96, rings: SHELL, looks: [WHITE, RED, RED, RED, ...BANDS.slice(2)], ...WHITE }); // what shows in the joints
  m.mesh.lathe({ x: X, z: Z, sides: 20, rings: [[0.225, 59.97], [0.19, 60.05], [0.1, 60.09], [0, 60.1]], looks: [RED, RED, RED], ...RED });
  // its courses: the ones by the doorway as P1057 has them, the rest about as high, with a joint where the paint changes
  const rows = [48.03, 48.38, 48.7, 49, 49.31, 49.62, 49.9, 50.17, 50.45, 50.83, 51.2, 51.58, 51.95, 52.32, 52.68, 53.05, 53.41, 53.77, 54.13, null, 54.18, 54.5, 54.82, 55.13, 55.45, 55.76, 56.05, 56.34, 56.63, 56.92, 57.2, 57.49, 57.78, 58.07, 58.39, 58.71, 59.03, 59.35, 59.66, 59.98];
  for (let i = 1; i < rows.length; i++) {
    const y0 = rows[i - 1], y1 = rows[i]; if (y0 === null || y1 === null) continue; const b = RINGS.findIndex((r) => r[1] > y0 + 0.01) - 1, look = BANDS[b], r = radius(y0), gap = y0 > 48.3 && y0 < 49.1 ? DOOR : y0 === SIGN[1] ? SIGN[0] : 0;
    const from = gap ? Math.PI + gap : chance(i * 3.3) * 6.28, all = 2 * Math.PI - 2 * gap, n = Math.max(3, Math.round((all * r) / (r < 1 ? 0.5 : 0.78))), cuts = Array.from({ length: n + 1 }, (_, k) => from + (all * (k + (k && k < n ? 0.5 * (chance(k * 2.7 + i * 5.1) - 0.5) : 0))) / n);
    for (let k = 0; k < n; k++) curved(m, cuts[k], cuts[k + 1], y0, y1, look, 0.002 + 0.005 * chance(k * 1.7 + i) ** 2, 0.004 * chance(k + i * 9), k * 7 + i * 31);
    if (gap === DOOR) { const two = i !== 3, q = two ? [-1, 0.03, 1] : [-1, 1]; for (let k = 1; k < q.length; k++) curved(m, Math.PI + q[k - 1] * DOOR, Math.PI + q[k] * DOOR, y0, y1, WHITE, 0.022, 0.002 + 0.004 * k, i * 13 + k); }
  }
  const w = new Frame(X - 2.33, Z, 0, 1), [half, s0, s1] = SIGN, h = half * 2.33, back = -0.09, face = -0.03, DEEP = { ...RED, color: RED.color.map((v) => v * 0.62) }; // TE 1637, standing out of the panel's back
  m.flat(w, [[-h, back, s0], [h, back, s0], [h, back, s1], [-h, back, s1]], [0, 1, 0], DEEP); for (const s of [-1, 1]) m.flat(w, [[s * h, back, s0], [s * h, 0, s0], [s * h, 0, s1], [s * h, back, s1]], [-s, 0, 0], RED);
  m.flat(w, [[-h, back, s1], [h, back, s1], [h, 0.01, s1], [-h, 0.01, s1]], [0, 0, -1], RED); m.flat(w, [[-h, back, s0 + 0.004], [h, back, s0 + 0.004], [h, 0.01, s0 + 0.004], [-h, 0.01, s0 + 0.004]], [0, 0, 1], RED);
  for (const [o, look] of [[back + 0.02, DEEP], [back + 0.04, DEEP], [face, RED]]) lettering(m, w, 'daymark', { mid: 0, o, y: s0 + 0.045, high: 0.17, wide: 0.57, look });
}
// The ground at the foot of it, off the laser survey: sixteen heights round, 2.75, 3.4 and 4.1 m out.
const FOOT = [[48.09, 48.12, 48.07, 48.08, 48.05, 48.02, 48.03, 48.04, 48.03, 48.09, 48.09, 48.1, 48.11, 48.13, 48.17, 48.15], [48.06, 48.03, 47.97, 47.91, 47.89, 47.89, 47.96, 47.98, 47.98, 48.04, 48.06, 48.1, 48.1, 48.11, 48.13, 48.11], [48.05, 47.98, 47.83, 47.7, 47.68, 47.68, 47.89, 47.87, 47.93, 47.95, 48.03, 48.06, 48.09, 48.04, 48.05, 48.08]];
function footing(r, a) { const t = ((a / (2 * Math.PI)) % 1 + 1) % 1 * 16, i = Math.floor(t), g = t - i, at = (k) => FOOT[k][i % 16] * (1 - g) + FOOT[k][(i + 1) % 16] * g; return r < 3.4 ? at(0) + ((at(1) - at(0)) * Math.max(0, r - 2.75)) / 0.65 : at(1) + ((at(2) - at(1)) * Math.min(0.7, r - 3.4)) / 0.7; }
const PAVING = [0x9c8f7b, 0x8d8371, 0xa89a84, 0x857c6d, 0x968b79].map(lin), GREY = [0x726f68, 0x64615b, 0x7e7b74, 0x595751, 0x6d685e].map(lin), LICHEN = { color: lin(0xa9a89c), much: 0.3 };
function paving(m) { // flat stones let into the turf all round, as good as level with it
  if (m.level < 1) return; const g = new Frame(X, Z, 1, 0), near = m.level > 2;
  for (const [r0, r1, n, seed] of near ? [[2.3, 2.94, 24, 1], [2.96, 3.5, 27, 2], [3.52, 4.0, 24, 3]] : [[2.3, 3.5, 20, 1]]) for (let i = 0; i < n; i++) {
    const a0 = ((i + 0.3 * (chance(i * 3.7 + seed) - 0.5)) / n) * 2 * Math.PI, a1 = ((i + 1 + 0.3 * (chance(((i + 1) % n) * 3.7 + seed) - 0.5)) / n) * 2 * Math.PI, w = 0.012, mid = (a0 + a1) / 2; if (seed === 3 && (Math.cos(mid) > -0.1 || chance(i * 9.1) < 0.35)) continue; // only the west side has a third row, with gaps
    const out = r1 - 0.12 * chance(i * 5.9 + seed), y = 47.94 + 0.35 * Math.max(0, footing((r0 + r1) / 2, mid) - 48) + 0.025 * chance(i * 2.3 + seed), t = PAVING[Math.floor(chance(i * 7.1 + seed) * 5)].map((v) => v * (0.88 + 0.24 * chance(i + seed * 5))), look = { layer: LAYER.concrete, color: t }, p = (r, a, h) => [r * Math.cos(a), r * Math.sin(a), h];
    const ring = (d, h) => [p(r0 + d, a0 + w + d / r0, h), p(r0 + d, mid, h), p(r0 + d, a1 - w - d / r0, h), p(out - d, a1 - w - d / out, h - 0.012), p(out + 0.03 - d, mid + 0.02, h), p(out - d, a0 + w + d / out, h + 0.006)], top = ring(0.02, y), low = ring(0, y - 0.02), foot = ring(0, y - 0.25);
    m.flat(g, top, [0, 0, 1], look); top.forEach((_, k) => { const e = (k + 1) % 6, c = [(top[k][0] + top[e][0]) / 2 - r0 * Math.cos(mid) * 1.1, (top[k][1] + top[e][1]) / 2 - r0 * Math.sin(mid) * 1.1]; if (near) m.flat(g, [low[k], low[e], top[e], top[k]], [c[0], c[1], 0.6], look); m.flat(g, [foot[k], foot[e], low[e], low[k]], [c[0], c[1], 0], look); });
  }
}
const ROCK = [[-0.65, 47.99], [-0.59, 48.1], [-0.42, 48.31], [-0.31, 48.39], [-0.05, 48.38], [0.33, 48.3], [0.58, 48.23], [0.8, 48.14], [0.87, 48.06], [0.88, 47.95], [0.83, 47.84], [0.77, 47.65], [0.6, 47.52], [0.22, 47.5], [-0.04, 47.5], [-0.18, 47.52], [-0.36, 47.66], [-0.6, 47.7], [-0.65, 47.88]]; // its outline as P1057 has it: along to the south, height
function big(m) { // the boulder lying on the mound to the west (P1057): a slab of pale granite on its edge, its top falling to the south
  const f = new Frame(4181.25, -6099.2, 0, 1), near = m.level > 1, n = m.level > 2 ? 56 : near ? 38 : 19, long = ROCK.map((p, i) => Math.hypot(p[0] - ROCK[(i + 1) % ROCK.length][0], p[1] - ROCK[(i + 1) % ROCK.length][1])), all = long.reduce((a, b) => a + b), cu = 0.1, cy = 47.95, P = [], K = [], UV = [], tri = [];
  const edge = Array.from({ length: n }, (_, i) => { let d = (all * i) / n, k = 0; while (d > long[k]) d -= long[k++]; const p = ROCK[k], q = ROCK[(k + 1) % ROCK.length], t = d / long[k]; return [p[0] + (q[0] - p[0]) * t, p[1] + (q[1] - p[1]) * t]; });
  const rows = near ? [[0.001, 0.05], [0.22, 0.05], [0.4, 0.045], [0.5, 0.04], [0.6, 0.035], [0.7, 0.03], [0.8, 0.02], [0.88, 0.01], [0.94, -0.02], [1, -0.09], [1.02, -0.3], [1.01, -0.55], [0.94, -0.78], [0.78, -0.9], [0.4, -0.94], [0.001, -0.95]] : [[0.001, 0.05], [0.5, 0.04], [0.88, 0.01], [1, -0.1], [1, -0.6], [0.75, -0.9], [0.001, -0.95]], tone = lin(0x98958c), pink = lin(0xa58f7f), dark = lin(0x55564a);
  const lump = (u, y, o) => 0.5 * Math.sin(u * 5.1 + y * 3.3) * Math.sin(y * 6.7 + o * 4 + 1) + 0.3 * Math.sin(u * 13 + o * 7) * Math.sin(y * 15 + 2);
  const spot = (a, b, o) => chance(Math.round(a * 22) * 1.7 + Math.round(b * 22) * 9.1 + Math.round(o * 22) * 4.3);
  rows.forEach(([g, o], j) => edge.forEach(([u, y], i) => { const a = cu + (u - cu) * g, b = cy + (y - cy) * g, h = lump(a, b, o); P.push(f.at(a, o + 0.045 * h + (near && g > 0.3 ? 0.02 * (spot(a, b, o) - 0.5) : 0) - 0.12 * (b - cy), b + (o < -0.1 ? 0.03 * h : 0))); const moss = spot(a * 0.4 + 3, b * 0.4, o * 0.4) < (o < -0.05 ? 0.3 : 0.14) ? 0.65 : 0, rose = Math.max(0, lump(a * 0.6 + 2, b * 0.5, 0)) * 0.9; K.push(tone.map((v, k) => { const q = (v + (pink[k] - v) * rose) * (0.84 + 0.34 * spot(a * 1.7, b * 1.7, o + 5)); return q + (dark[k] - q) * moss; })); UV.push([a * 1.6 + o, b * 1.6 + o * 1.3]); }));
  for (let j = 1; j < rows.length; j++) for (let i = 0; i < n; i++) { const e = (i + 1) % n, a = (j - 1) * n; tri.push(a + i, a + n + e, a + n + i, a + i, a + e, a + n + e); }
  const sum = P.map(() => [0, 0, 0]); for (let i = 0; i < tri.length; i += 3) { const [a, b, c] = [0, 1, 2].map((k) => P[tri[i + k]]), v = b.map((x, k) => x - a[k]), w = c.map((x, k) => x - a[k]), g = [v[1] * w[2] - v[2] * w[1], v[2] * w[0] - v[0] * w[2], v[0] * w[1] - v[1] * w[0]]; for (const k of [0, 1, 2]) g.forEach((x, q) => { sum[tri[i + k]][q] += x; }); }
  m.mesh.patch(P, sum.map((g) => { const l = Math.hypot(...g) || 1; return g.map((x) => x / l); }), K, UV, tri, LAYER.concrete);
  if (m.level > 1) for (let i = 0; i < 26; i++) { const a = chance(i * 3.3) * 6.28, r = 4.3 + 2.6 * chance(i * 7.7), x = X + r * Math.cos(a), z = Z + r * Math.sin(a), s = 0.14 + 0.26 * chance(i * 1.9) ** 2; boulder(m, new Frame(x, z, 1, 0), 0, 0, footing(4.1, a) - Math.max(0, r - 4.1) * 0.13 * (1 + 0.8 * Math.sin(a)) - s * 0.18, [s, s * 0.7, s * 0.4], a * 3, i, { tones: GREY, sides: [9, 5] }); } // loose stones in the turf round it
}
export const daymark = (mesh, level, _, Maker) => { const m = new Maker(mesh, level); tower(m); paving(m); big(m); if (level >= 1) mesh.bar([X, 60.05, Z], [X, 61.1, Z], level > 2 ? 0.009 : 0.014, IRON, 5); if (level > 1) plant(mesh, own.gardens.daymark ?? [], level); };

// The survey pillar: the standard concrete one on flat stones, off P1058 and P31.
export const pillar = (mesh, level, _, Maker) => {
  const m = new Maker(mesh, level), f = new Frame(4192.4, -6087.5, 0.86, 0.51), y = 46.17, C = of('concrete', 0xc4c0b2), taper = ([u, o, h]) => { const t = (h - y) / 1.22, k = 1 - 0.38 * Math.max(0, t); return [u * k, o * k, h]; };
  block(m, f, -0.31, 0.31, -0.31, 0.31, y - 0.35, y + 1.22, C, { c: level > 2 ? 0.02 : 0.012, back: true, way: taper });
  if (level > 2) { block(m, f, -0.05, 0.05, 0.255, 0.268, y + 0.34, y + 0.42, of('concrete', 0x77705c), { c: 0.004 }); mesh.lathe({ ...(([x, , z]) => ({ x, z }))(f.at(0, 0, 0)), sides: 14, rings: [[0.075, y + 1.22], [0.07, y + 1.232], [0, y + 1.232]], ...of('concrete', 0x8a7f5c) }); } // the bench mark's plate, and the brass on top
  for (const [i, [u, o, l, w]] of [[-0.75, 0.05, 0.8, 0.9], [0.62, 0.2, 0.7, 0.85], [0, 0.75, 0.9, 0.62], [0.05, -0.72, 0.85, 0.6], [0.85, -0.62, 0.7, 0.5], [-0.75, -0.7, 0.6, 0.55]].entries()) boulder(m, f, u, o, y - 0.05, [l, w, 0.16], 0.2 * Math.sin(i * 3), i + 3, { tones: GREY, sides: [12, 6], square: 0.8 });
};

// ---- The ruins. Walls of thin flat stones laid dry-looking, their tops broken off in steps.
const COURSES = { tones: [0x827f77, 0x747169, 0x94918a, 0x64625b, 0x888174, 0x7a7569, 0xa09d94, 0x6d6a60].map(lin), look: of('dry', 0x85817a), mortar: of('concrete', 0x37342d), high: [0.055, 0.17], long: [0.13, 0.62], joint: 0.008, rag: 0.034, split: 0.2, vary: 0.5, swell: 0.045, rough: 0.04 };
// A stretch of one: from u0 to u1, o0 to o1 across, standing on `foot`, as high as `line` says, [u, y] from left to right. holes and skip are for its front, at o1.
function broken(m, f, [u0, u1], [o0, o1], foot, line, { holes = [], skip = [], seed = 1 } = {}) {
  const at = (u) => { for (let i = 1; i < line.length; i++) if (u <= line[i][0] + 1e-6) { const [a, p] = line[i - 1], [b, q] = line[i]; return p + ((q - p) * (u - a)) / (b - a || 1); } return line.at(-1)[1]; };
  const step = m.level > 1 ? 0.34 : 0.7, n = Math.max(1, Math.round((u1 - u0) / step)), cut = Array.from({ length: n + 1 }, (_, i) => u0 + ((u1 - u0) * (i + (i && i < n ? 0.5 * (chance(i * 3.1 + seed) - 0.5) : 0))) / n), tops = cut.slice(1).map((b, i) => at((cut[i] + b) / 2) + (m.level > 1 ? 0.07 * (chance(i * 5.7 + seed) - 0.5) - 0.04 : 0)), stair = tops.flatMap((h, i) => [[cut[i] + (i ? 0.0005 : 0), h], [cut[i + 1], h]]), mirror = stair.map(([u, h]) => [-u, h]).reverse(), sides = { ...COURSES, seed };
  ashlar(m, f, { u0, u1, o: o1, y0: foot, top: stair, holes }, { ...sides, skip }); ashlar(m, f.back(0, 0), { u0: -u1, u1: -u0, o: -o0, y0: foot, top: mirror }, { ...sides, seed: seed + 20 });
  const ends = [[f.across(u1, 0, 1), -o1, -o0, tops.at(-1), 5], [f.across(u0, 0, -1), o0, o1, tops[0], 7]]; for (const [g, a, b, h, k] of ends) ashlar(m, g, { u0: a, u1: b, y0: foot, top: [[a, h], [b, h]] }, { ...sides, seed: seed + k, long: [0.2, 0.5] });
  tops.forEach((h, i) => { // the broken top: a riser where it steps, and loose flat stones lying on it
    const a = cut[i], b = cut[i + 1]; m.flat(f, [[a, o0, h], [b, o0, h], [b, o1, h], [a, o1, h]], [0, 0, 1], m.level > 1 ? COURSES.mortar : COURSES.look);
    if (i) { const p = tops[i - 1]; if (Math.abs(p - h) > 0.01) { if (m.level > 1 && Math.abs(p - h) > 0.12) { const g = p > h ? f.across(a, 0, 1) : f.across(a, 0, -1), [q0, q1] = p > h ? [-o1, -o0] : [o0, o1]; ashlar(m, g, { u0: q0, u1: q1, y0: Math.min(p, h), top: [[q0, Math.max(p, h)], [q1, Math.max(p, h)]] }, { ...sides, long: [0.2, 0.5], seed: seed + i + 40 }); } else m.flat(f, [[a, o0, p], [a, o1, p], [a, o1, h], [a, o0, h]], [Math.sign(p - h), 0, 0], m.level > 1 ? COURSES.mortar : COURSES.look); } }
    if (m.level < 2) return; const deep = o1 - o0, k = chance(i * 2.9 + seed); for (const [o, w] of k < 0.35 ? [[(o0 + o1) / 2, deep * 1.04]] : [[o0 + deep * 0.26, deep * 0.52], [o1 - deep * 0.25, deep * 0.5]]) boulder(m, f, (a + b) / 2 + 0.05 * (k - 0.5), o, h + 0.035, [(b - a) * 1.08, w, 0.1 + 0.05 * chance(i + o * 9)], 0.16 * (k - 0.5), i * 7 + seed + Math.round(o * 10), { tones: COURSES.tones, lichen: LICHEN, sides: [12, 6], square: 0.8 });
  });
}
// A large squared stone of a wall by its face, going `deep` into it.
function great(m, f, u0, u1, y0, y1, o, deep, seed, tones = GREY, lichen = LICHEN) { boulder(m, f, (u0 + u1) / 2, o - deep / 2, (y0 + y1) / 2, [u1 - u0, deep, y1 - y0], 0, seed, { tones, lichen, sides: [26, 14], square: 0.96, rough: 0.12 }); }

const N = new Frame(4211.95, -6078.95, 0.887, -0.461), S = new Frame(4215.0, -6072.8, 0.886, -0.463), H = new Frame(4215.9, -6075.8, 0.845, -0.535), E = new Frame(4219.4, -6091.7, 0.905, 0.425), THICK = 0.56;
export const ruin = (mesh, level, _, Maker) => {
  const m = new Maker(mesh, level), fine = level > 1;
  broken(m, N, [0, 3.05], [0, THICK], 44.55, [[0, 46.72], [2.4, 46.76], [2.62, 46.4], [2.85, 45.8], [3.05, 45.35]], { seed: 3 });
  broken(m, N, [4.04, 7.1], [0, THICK], 44.2, [[4.04, 45.35], [4.3, 46.0], [4.65, 46.45], [5.0, 46.75], [5.8, 46.83], [6.3, 46.68], [6.65, 46.2], [6.9, 45.4], [7.1, 44.95]], { seed: 9 });
  const w = new Frame(4215.18, -6072.89, -0.444, -0.896); // the west wall, from the pier at the south end
  broken(m, w, [0, 6.35], [0, THICK], 44.2, [[0, 46.66], [0.62, 46.64], [0.7, 46.1], [1.6, 45.75], [3.4, 45.7], [4.6, 46.2], [5.6, 46.7], [6.35, 46.72]], { seed: 14 }); broken(m, S, [THICK + 0.2, 1.2], [-THICK, 0], 44.2, [[0.5, 46.5], [1.0, 46.42], [1.2, 45.75]], { seed: 21 });
  broken(m, S, [3.7, 7.34], [-THICK, 0], 43.9, [[3.7, 44.8], [4.3, 45.1], [5.0, 45.32], [5.6, 45.56], [6.1, 45.82], [7.34, 45.84]], { seed: 25, skip: fine ? [{ u0: 3.86, u1: 4.65, y0: 44.4, y1: 44.86 }, { u0: 6.72, u1: 7.34, y0: 44.3, y1: 44.62 }, { u0: 6.7, u1: 7.2, y0: 45.2, y1: 45.36 }] : [] });
  const e = new Frame(...S.at(7.34, -THICK, 0).filter((_, i) => i !== 1), -0.463, -0.886); broken(m, e, [0, 0.95], [-THICK, 0], 43.9, [[0, 45.8], [0.5, 45.75], [0.95, 45.1]], { seed: 31 });
  // the wall with the fireplace
  const open = { u0: 0.6, u1: 1.33, y0: 44.4, y1: 45.0, style: null, sill: false, deep: 0.42 };
  broken(m, H, [0, 1.88], [-0.6, 0], 44.1, [[0, 46.56], [1.5, 46.58], [1.55, 46.74], [1.88, 46.76]], { seed: 37, holes: [open], skip: fine ? [{ u0: 0.02, u1: 0.72, y0: 45.32, y1: 45.68 }, { u0: 0.45, u1: 1.4, y0: 45.0, y1: 45.3 }, { u0: 1.24, u1: 1.76, y0: 45.88, y1: 46.2 }, { u0: 0, u1: 0.58, y0: 44.4, y1: 44.98 }] : [] });
  if (level >= 1) m.flat(H, [[0.6, -0.41, 44.3], [1.33, -0.41, 44.3], [1.33, -0.41, 45], [0.6, -0.41, 45]], [0, 1, 0], of('concrete', 0x23211d));
  if (fine) for (const [f, a, b, y0, y1] of [[H, 0.02, 0.72, 45.33, 45.67], [H, 0.45, 1.4, 45.0, 45.3], [H, 1.24, 1.76, 45.88, 46.2], [H, 0, 0.57, 44.4, 44.98], [S, 3.86, 4.65, 44.4, 44.86], [S, 6.72, 7.35, 44.3, 44.62], [S, 6.7, 7.2, 45.2, 45.36]]) great(m, f, a, b, y0, y1, 0.045, 0.34, a * 9 + y0, GREY.slice(1));
  if (fine) boulder(m, H, 1.12, -0.05, 44.68, [0.3, 0.24, 0.3], 0, 4, { tones: GREY, sides: [12, 7] }); // the stone lying in the hearth
  // the stump to the north-east: large blocks to the north, turf grown over their tops (P31), a taller stone at its east end (P1058)
  const G = [[0, 0.95, 44.6, 45.95], [1.1, 2.95, 44.5, 45.88], [2.97, 3.35, 44.4, 46.12]]; for (const [i, [a, b, y0, y1]] of G.entries()) { great(m, E, a, b, y0, y1, 0, 0.6, i + 50); if (fine) great(m, E, a + 0.05, b, y0, y1 - 0.12, 0.7, 0.62, i + 60); }
  boulder(m, E, 1.9, 0.05, 45.82, [2.6, 0.9, 0.26], 0.03, 9, { tones: [lin(0x5d5a34)], lichen: { color: lin(0x6f7a35), much: 0.5 }, sides: [18, 8], square: 0.4 });
  const flat = [[4217.7, -6118.2], [4218.9, -6116.4], [4216, -6114.5], [4214.8, -6116.3]].map(([x, z]) => [x, z]), g = new Frame(0, 0, 1, 0), C = of('concrete', 0xc9c6bc); m.flat(g, flat.map(([x, z]) => [x, z, 46.03]), [0, 0, 1], C); flat.forEach((p, i) => { const q = flat[(i + 1) % 4]; m.flat(g, [[...p, 45.5], [...q, 45.5], [...q, 46.03], [...p, 46.03]], [(p[0] + q[0]) / 2 - 4216.85, (p[1] + q[1]) / 2 + 6116.35, 0], C); });
};

// The small building in the south wall of the enclosure, of very large squared stones (P1058), every one of its face read off that photograph: left, right, top and foot in its pixels.
const L = [[65, 160, 510, 546], [72, 112, 543, 573], [110, 180, 543, 581], [30, 144, 570, 622], [144, 254, 562, 612], [248, 320, 545, 616], [317, 350, 563, 583], [312, 333, 581, 612], [328, 443, 561, 618], [32, 63, 622, 703], [62, 160, 622, 648], [138, 205, 611, 626], [203, 279, 612, 636], [164, 215, 626, 661], [213, 269, 637, 661], [269, 344, 616, 667], [341, 408, 618, 672], [406, 443, 618, 682], [63, 122, 649, 678], [121, 196, 655, 701], [198, 363, 660, 691], [62, 101, 677, 707], [345, 402, 665, 696], [90, 176, 700, 736], [62, 90, 703, 720], [164, 198, 699, 731], [194, 263, 691, 736], [249, 326, 690, 713], [261, 302, 713, 735], [302, 366, 698, 742], [364, 396, 698, 724], [394, 443, 684, 722], [28, 100, 712, 757], [98, 175, 733, 757], [173, 262, 733, 757], [260, 350, 734, 757], [348, 443, 722, 757]];
const SILL = [[445, 484, 618, 692], [463, 507, 666, 692], [517, 592, 645, 694], [455, 532, 680, 712], [530, 570, 690, 718], [566, 600, 694, 720]];
const Q = [[592, 611, 618, 702], [594, 698, 565, 621], [688, 754, 549, 601], [608, 650, 621, 641], [648, 706, 621, 641], [609, 622, 640, 678], [618, 700, 638, 692], [695, 719, 640, 670], [699, 722, 668, 698], [704, 772, 600, 642], [718, 784, 640, 694], [750, 818, 551, 580], [768, 842, 577, 614], [780, 852, 612, 652], [818, 936, 555, 581], [842, 940, 578, 617], [850, 940, 614, 650], [782, 852, 649, 695], [850, 940, 648, 695], [939, 974, 553, 654], [938, 978, 652, 697]];
const LOOSE = [[985, 1055, 612, 650, 0.1], [1050, 1167, 600, 645, 0.25], [1035, 1100, 578, 597, -0.35], [1030, 1086, 594, 610, -0.3], [1085, 1170, 567, 606, -0.5], [1160, 1230, 560, 581, -0.5], [1168, 1240, 530, 561, -0.7], [1160, 1220, 580, 612, -0.2], [1215, 1270, 578, 615, -0.3], [1172, 1256, 618, 668, 0.3], [1000, 1080, 645, 690, 0.2], [1080, 1175, 640, 690, 0.3]];
export const secondRuin = (mesh, level, _, Maker) => {
  const m = new Maker(mesh, level), f = new Frame(4228.98, -6048.21, 0.856, -0.516), U = (p) => (p < 520 ? (p - 30) / 157.6 : (p - 593) / 160.6 + 3.59), Y = (p) => 43.73 - (p - 562) / 158, far = level < 1, MOSS = { color: lin(0x5f6232), much: 0.55 }, CORE = of('concrete', 0x38342b);
  const lay = (list, deep, seed) => list.forEach(([a, b, t, s, o = 0.05 * (chance(a * 0.37) - 0.5)], i) => { if (far) { if (seed && i % 2) return; m.box(f, U(a), U(b), o - deep, o, Y(s), Y(t), { layer: LAYER.concrete, color: GREY[i % 5] }, { back: true }); return; } great(m, f, U(a) + 0.004, U(b) - 0.004, Y(s) + 0.002, Y(t) - 0.002, o + 0.03, deep, a + t, GREY, t < 548 || (a < 190 && t < 580) ? MOSS : LICHEN); });
  if (far) { m.box(f, 0, 2.62, -0.6, 0, 42.3, 43.74, { layer: LAYER.concrete, color: GREY[1] }, { back: true }); m.box(f, 3.59, 5.95, -0.6, 0, 42.3, 43.76, { layer: LAYER.concrete, color: GREY[1] }, { back: true }); lay([...SILL, ...LOOSE], 0.55, 0); return; }
  lay(L, 0.62, 0); lay(SILL, 0.5, 0); lay(Q, 0.6, 0); lay(LOOSE, 0.6, 0);
  for (const [a, b, h] of [[0.12, 2.52, 43.55], [3.68, 5.86, 43.55]]) block(m, f, a, b, -0.5, -0.07, 42.2, h, CORE, { back: true, c: 0.02 }); // the dark between them
  if (level > 1) plant(mesh, own.gardens.daymarkruin ?? [], level);
};
// For the kit's sheet: all of it under the Daymark's number, which has no row in buildings.json, as landmarks.js draws it.
export const DAYMARK = { 391275278: (...a) => { for (const f of [daymark, pillar, ruin, secondRuin]) f(...a); } };
