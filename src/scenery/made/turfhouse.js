// The low timber house with a planted roof among the bracken above Middle Town, St Martin's.
// Read from P750 (2017), its camera solved with the laser survey: every corner within a pixel. E is the long east wall, u from its south end, o out from it. Heights are metres over mean sea.
// Judged: the west and south sides, which no photograph shows, and the low porch on the south end, known from the map and the survey alone; how far the windows go down behind the bracken; the deck under the rail.
import { PAINTS, block, chance, shiplap, timber } from '../kit.js';
import { Frame, Maker, lin } from '../parts.js';
import { noise, sheet } from '../hewn.js';
import { plant } from '../garden.js';
import { LAYER } from '../textures.js';

const of = (layer, hex) => ({ layer: LAYER[layer], color: lin(hex) }), gloss = (hex, like = 'white') => ({ ...PAINTS[like], color: lin(hex) });
const E = new Frame(2140.08, -6310.41, -0.3594, -0.9332);
const L = 8.89, D = -6.2, MID = -3.1, TOP = 32.16, LOW = 30.56, OVER = 0.39, V = 0.24, FOOT = 27.6, FLOOR = 27.86, FALL = (TOP - LOW) / (OVER - MID), y = (o) => TOP - FALL * Math.abs(o - MID), DEEP = 0.33, SOFFIT = LOW - DEEP;
const BOARDS = 0x7d756f, GABLE = 0x858483, BLUE = gloss(0x6f93b4, 'blue'), FASCIA = 0x8c8778, BARGE = 0xa09f9b, FELT = of('concrete', 0x2c2b29), BLACK = gloss(0x1c1d20, 'black'), LEAD = of('render', 0x94989a), STEEL = gloss(0xb9bcbc, 'grey'), WHITE = gloss(0xd9dad6);
const box = (m, f, ...q) => (m.level > 2 ? block(m, f, ...q, { c: 0.005, back: true }) : m.box(f, ...q, { under: true, back: true }));
const out = (f, s) => (o) => -s * o; // o of the house, said in the u of an end wall's own frame

// A wall of level boards, each its own shade, with a post of the same wood at either end.
function boarded(m, f, { o = 0, ...w }, hex, span, seed) {
  m.wall(f, { ...w, o, look: m.level > 1 ? { ...timber(f, hex, 'u', seed), color: lin(hex).map((v) => v * 0.8) } : of('render', hex) });
  shiplap(m, f, { o, y0: w.y0, y1: Math.max(...w.top.map((t) => t[1])), span, holes: w.holes }, timber(f, hex, 'u', seed), { high: 0.138, thick: 0.018, seed, vary: 0.1 });
}
const light = (u0, u1, y0, more = {}) => ({ u0, u1, y0, y1: 29.94, style: { split: [0.5] }, make: 'casement', paint: BLUE, frame: 0.085, deep: 0.03, sill: false, ajar: false, ...more });

function walls(m) {
  const fine = m.level > 1, W = E.back(0, 0), top = SOFFIT + 0.02;
  const front = [light(4.05, 4.96, 28.92), light(6.63, 7.6, FLOOR + 0.03, { frame: 0.11 })];
  boarded(m, E, { u0: 0, u1: L, y0: FOOT, top: [[0, top], [L, top]], holes: front }, BOARDS, () => [0, L], 3);
  boarded(m, W, { u0: -L, u1: 0, o: -D, y0: FOOT, top: [[-L, top], [0, top]] }, BOARDS, () => [-L, 0], 7);
  for (const [u, s] of [[0, -1], [L, 1]]) {
    const g = E.across(u, 0, s), k = out(g, s), a = Math.min(k(D), k(0)), b = Math.max(k(D), k(0)), c = k(MID), under = (o) => y(o) - 0.12, holes = s < 0 ? [] : [[-2.43, -1.52, FLOOR + 0.03, 0.11], [-5.23, -4.09, 29.0, 0.085]].map(([p, q, y0, frame]) => light(Math.min(k(p), k(q)), Math.max(k(p), k(q)), y0, { frame }));
    boarded(m, g, { u0: a, u1: b, y0: FOOT, top: [[a, under(0)], [c, under(MID)], [b, under(0)]], holes }, GABLE, (h) => { const w = Math.min((b - a) / 2, Math.max(0.02, (TOP - 0.12 - h) / FALL)); return [c - w, c + w]; }, 11 + s);
    if (fine) { for (const q of [a, b]) box(m, g, q - 0.05, q + 0.05, -0.05, 0.03, FOOT, top, timber(g, 0x8b8781, 'y', q)); }
    if (fine && s > 0) { box(m, g, a - 0.35, b + 0.35, 0.015, 0.075, 30.02, 30.075, LEAD); box(m, g, k(-3.25) - 0.17, k(-3.25) + 0.17, 0.02, 0.2, 29.8, 29.94, of('render', 0x5d5a58)); box(m, g, k(-3.3) - 0.05, k(-3.3) + 0.05, 0.02, 0.1, 29.6, 29.8, BLACK); }
  }
}

// The roof: sand-coloured growth on felt, patched with brown cushions above and red and yellow stonecrops along its foot, with tangles of turquoise net laid on it.
const TUFTS = [[0.9, 2.3, 0.6], [0.95, 3.1, 0.35], [1.7, 3.15, 0.5], [1.95, 2.0, 0.5], [2, 1.5, 0.4], [2.65, 2.95, 0.55], [3.3, 3.15, 0.5], [4.1, 3.15, 0.35], [3.65, 2.2, 0.45], [3.75, 1.75, 0.45], [4.3, 2.35, 0.3], [4.7, 2.55, 0.3], [5, 3.15, 0.4], [5.9, 2.7, 0.5], [6.3, 2.95, 0.65], [6.15, 2.45, 0.45], [7.2, 2.45, 0.45], [7.45, 2.2, 0.3], [7.9, 3.15, 0.5], [8.4, 2.4, 0.5], [8.7, 1.55, 0.45], [4.3, 1.2, 0.35], [5, 1.2, 0.28], [6.1, 1.3, 0.38], [0.5, 1.7, 0.4], [1.2, 0.9, 0.5]];
const REDS = [[2.4, 0.7, 0.5, 0], [3.2, 0.95, 0.6, 0], [3.3, 0.45, 0.5, 0], [2.8, 0.3, 0.4, 0], [4.7, 0.4, 0.35, 1], [4.8, 0.15, 0.35, 2], [5.9, 0.2, 0.3, 1], [6.4, 0.5, 0.35, 1], [7.6, 0.85, 0.5, 1], [8, 0.75, 0.4, 1], [7.4, 0.3, 0.35, 2], [7.8, 0.3, 0.4, 0], [8.35, 0.25, 0.35, 1], [1.5, 0.4, 0.5, 0], [0.5, 0.4, 0.5, 1]];
const NETS = [[3.95, 2.05, 0.15], [4.05, 0.55, 0.24], [5.7, 0.45, 0.24], [5.65, 1.95, 0.16], [8.7, 2.2, 0.2], [8.95, 2.1, 0.2], [8.85, 0.38, 0.27], [0.12, 2.8, 0.2]];
const SLOPE = Math.hypot(OVER - MID, TOP - LOW), on = (s, u, up, lift = 0) => { const t = up / SLOPE, o = s > 0 ? OVER + (MID - OVER) * t : D - OVER + (MID - D + OVER) * t; return [u, o, y(o) + lift]; };
function roof(m) {
  const near = m.level > 2, fine = m.level > 1, mix = (a, b, t) => a.map((v, i) => v + (b[i] - v) * t), SAND = [0xa9a492, 0x989382, 0xb5b0a0].map(lin), GRIT = lin(0x77705f), RED = lin(0x8c5844);
  const cols = near ? 90 : fine ? 24 : 8, rows = near ? 34 : fine ? 8 : 3;
  for (const s of [1, -1]) {
    const shade = (u, up) => { const red = Math.max(0, 1 - up / 1.05) * (0.35 + 0.9 * noise(u / 0.6, up / 0.4, 5)), brown = noise(u / 0.55, up / 0.35, 9) > 0.66 ? 0.35 : 0; return mix(mix(mix(SAND[0], SAND[1 + (noise(u / 0.3, up / 0.2, 3) > 0.5 ? 1 : 0)], 0.7), GRIT, near ? 0.95 * noise(u / 0.05, up / 0.05, 7) ** 2 : brown), RED, Math.min(0.75, red * 0.8)); };
    sheet(m, E, rows, cols, (i, j) => { const u = -V + ((L + 2 * V) * j) / cols, up = (SLOPE * i) / rows, lap = near ? 0.018 * (((up / 1.66) % 1) < 0.06 ? -1 : 0) : 0; return on(s, u, up, (fine ? 0.03 : 0) + lap + (near ? 0.03 * noise(u / 0.35, up / 0.25, 4) + 0.012 * noise(u / 0.09, up / 0.09, 6) : 0)); }, (i, j) => shade(-V + ((L + 2 * V) * j) / cols, (SLOPE * i) / rows), { out: [0, s * FALL, 1], uv: ([u, o]) => [u, (o - MID) * 1.1] });
    // the long board at the eaves with felt turned down over it, and the soffit
    const a = -V, b = L + V, o = s > 0 ? OVER : D - OVER, f = s > 0 ? E : E.back(0, 0), p = s > 0 ? [a, b] : [-b, -a], e = Math.abs(o);
    if (fine) { box(m, f, p[0], p[1], e - 0.035, e, SOFFIT, LOW - 0.02, timber(f, FASCIA, 'u', 2)); box(m, f, p[0], p[1], e - 0.01, e + 0.012, LOW - 0.035, LOW + 0.035, FELT); box(m, f, p[0], p[1], e, e + 0.006, SOFFIT + 0.15, SOFFIT + 0.16, of('concrete', 0x4f4b3e)); }
    else m.flat(E, [[a, o, SOFFIT], [b, o, SOFFIT], [b, o, LOW], [a, o, LOW]], [0, s, 0], of('render', FASCIA));
    if (m.level > 0.5) m.flat(E, [[a, o, SOFFIT], [b, o, SOFFIT], [b, s > 0 ? 0 : D, SOFFIT], [a, s > 0 ? 0 : D, SOFFIT]], [0, 0, -1], of('render', 0x4c4842));
  }
  // barge boards: a broad one with a second, narrower, standing out over it
  for (const [u, s] of [[-V, -1], [L + V, 1]]) for (const o of [OVER, D - OVER]) {
    const P = (q, h, d = 0) => [u + s * d, q, y(q) + h], BOARD = m.level > 1 ? (v) => ({ ...timber(E, BARGE, 'o', v), color: lin(v ? 0xaaa9a5 : BARGE) }) : () => of('render', BARGE);
    m.flat(E, [P(MID, 0.05), P(o, 0.05), P(o, -DEEP), P(MID, -DEEP - 0.06)], [s, 0, 0], BOARD(0)); if (m.level < 1) continue;
    m.flat(E, [P(MID, -DEEP - 0.06), P(o, -DEEP), [s > 0 ? L : 0, o, y(o) - DEEP], [s > 0 ? L : 0, MID, TOP - DEEP - 0.06]], [0, 0, -1], of('render', 0x3d3a36)); if (!fine) continue;
    m.flat(E, [P(MID, 0.07, 0.025), P(o, 0.07, 0.025), P(o, -0.1, 0.025), P(MID, -0.1, 0.025)], [s, 0, 0], BOARD(1)); m.flat(E, [P(MID, -0.1, 0.025), P(o, -0.1, 0.025), P(o, -0.1), P(MID, -0.1)], [0, 0, -1], FELT); m.flat(E, [P(MID, 0.07, 0.025), P(o, 0.07, 0.025), P(o, 0.07, -0.05), P(MID, 0.07, -0.05)], [0, o > MID ? FALL : -FALL, 1], FELT);
    m.flat(E, [P(MID, 0.07, -0.05), P(o, 0.07, -0.05), P(o, -0.02, -0.05), P(MID, -0.02, -0.05)], [-s, 0, 0], BOARD(0));
  }
  if (!fine) return;
  const rows2 = []; for (const s of [1, -1]) { // the far slope has the same things in other places: no photograph shows it
    const at = (kind, u, up, size, i) => { const q = s > 0 ? u : L - u, [a, o, h] = on(s, q, up, 0.055), [x, , z] = E.at(a, o, 0); rows2.push([kind, x, z, h, size, i * 1.7, 0]); };
    TUFTS.forEach(([u, up, k], i) => { for (const [d, e, n] of [[0, 0, 0.8], [-0.34, 0.05, 0.62], [0.36, -0.04, 0.66], [0.1, -0.16, 0.5]]) at('browncrop', u + d * k * 1.5, Math.min(SLOPE - 0.08, up + e * k), k * n, i + d); });
    REDS.forEach(([u, up, k, c], i) => { for (const [d, e, n] of [[0, 0, 0.85], [-0.4, 0.08, 0.6], [0.42, -0.1, 0.65]]) at(['redcrop', 'redcrop', 'yellowcrop'][c], u + d * k * 1.5, Math.max(0.08, up + e * k), k * n, i + 40 + d); });
    NETS.forEach(([u, up, r], i) => net(m, on(s, s > 0 ? u : L - u, up, 0.03), r, i));
  }
  plant(m.mesh, rows2.filter((r, i) => (near && i < rows2.length / 2) || i % 2 === 0), m.level, true);
}
// A tangle of turquoise net: a heap of loose loops.
function net(m, [u, o, h], r, seed) {
  const looks = [0x6fb3a6, 0x86c4b6, 0x5a9f95].map((c) => of('render', c)), n = m.level > 2 ? 26 : 5; if (m.level > 2) m.mesh.bar(E.at(u - r * 0.5, o, h + 0.01), E.at(u + r * 0.5, o, h + 0.02), r * 0.34, looks[2], 7);
  for (let i = 0; i < n; i++) { const q = (k) => chance(seed * 31 + i * 3.7 + k), a = q(1) * 6.283, d = r * (0.25 + 0.6 * q(2)), w = r * (0.25 + 0.35 * q(3)), P = (t) => E.at(u + Math.cos(a) * d * 0.9 + Math.cos(t) * w, o + Math.sin(a) * d * 0.5 + Math.sin(t) * w * 0.6, h - Math.sin(a) * d * 0.5 * FALL + 0.02 + r * 0.35 * q(4) + 0.3 * w * Math.sin(t + q(5) * 6)); for (let k = 0; k < 7; k++) m.mesh.bar(P(k * 0.9), P((k + 1) * 0.9), m.level > 2 ? 0.008 : 0.025, looks[i % 3], 3); }
}

function fittings(m) {
  if (m.level < 1) return; const near = m.level > 2, lathe = (u, o, rings, look, sides = near ? 18 : 7) => { const [x, , z] = E.at(u, o, 0); m.mesh.lathe({ x, z, sides, rings, ...look }); };
  lathe(3.71, -3.2, [[0.1, 31.9], [0.1, 32.52], [0.11, 32.53], [0.11, 32.57], [0.06, 32.58], [0.06, 32.61], [0.19, 32.62], [0.17, 32.65], [0.001, 32.69]], STEEL); // the stove's flue
  lathe(5.55, OVER + 0.09, [[0.055, FOOT], [0.055, 29.9], [0.065, 29.9], [0.065, 30.05], [0.055, 30.05], [0.055, 30.92], [0.001, 30.93]], BLACK); // the vent pipe, which passes in front of the eaves
  if (m.level < 2) return; box(m, E, 5.3, 5.52, 0.02, 0.2, 29.92, 30.18, BLACK);
  // the dish on its arm, looking away to the south-east
  const c = [7.53, 0.5, 31.1], n = near ? 24 : 9, f = [0.62, 0.62, 0.48], r = [0.707, -0.707, 0], t = [-0.34, -0.34, 0.877], P = (a, k, d) => E.at(...c.map((v, i) => v + (r[i] * Math.cos(a) * 0.3 + t[i] * Math.sin(a) * 0.34) * k + f[i] * d)), DISH = gloss(0xb39a84, 'grey');
  for (let i = 0; i < n; i++) { const a = (i / n) * 6.2832, b = ((i + 1) / n) * 6.2832; for (const [k0, d0, k1, d1] of [[0.001, -0.06, 0.55, -0.042], [0.55, -0.042, 1, 0]]) { const q = [P(a, k0, d0), P(b, k0, d0), P(b, k1, d1), P(a, k1, d1)]; m.mesh.poly(q, DISH); m.mesh.poly([...q].reverse(), DISH); } }
  const bar = (p, q, w, look = WHITE) => m.mesh.bar(E.at(...p), E.at(...q), w, look, 6); bar([7.86, 0.42, 30.42], [7.6, 0.44, 30.78], 0.025); bar([7.6, 0.44, 30.78], [7.49, 0.46, 31.05], 0.03); bar([7.5, 0.47, 30.83], [7.01, 0.95, 30.95], 0.016); bar([7.05, 0.9, 30.93], [6.98, 0.98, 30.97], 0.035); bar([7.6, 0.4, 30.82], [7.45, 0.5, 30.95], 0.06);
  // a deck with one rail, seen over the bracken, round the east and north sides
  const WOOD = (f, s) => timber(f, 0x8a7a66, 'u', s), deck = (f, u0, u1, o0, o1) => { for (let o = o0, i = 0; o < o1 - 0.05; o += 0.145, i++) box(m, f, u0, u1, o, o + 0.138, FLOOR - 0.07, FLOOR - 0.03, timber(f, [0x8b8071, 0x7e7466, 0x958a7a][i % 3], 'u', i)); box(m, f, u0, u1, o1 - 0.04, o1, FOOT, FLOOR - 0.07, WOOD(f, 5)); };
  const N = E.across(L, 0, 1); deck(E, 5.9, L + 1.25, 0.02, 1.25); deck(N, 0.02, 4.4, 0.02, 1.25);
  box(m, E, 5.9, L + 1.25, 1.17, 1.21, 29.12, 29.22, WOOD(E, 1)); for (const u of [5.95, 7.6, L - 0.1, L + 1.16]) box(m, E, u - 0.04, u + 0.04, 1.09, 1.17, FOOT, 29.2, timber(E, 0x857663, 'y', u));
  box(m, N, -1.2, 4.4, 1.17, 1.21, 29.12, 29.22, WOOD(N, 1)); for (const u of [1.6, 3, 4.35]) box(m, N, u - 0.04, u + 0.04, 1.09, 1.17, FOOT, 29.2, timber(N, 0x857663, 'y', u));
}

// The low room on the south end: the map has its plan, the survey its roof.
function porch(m) {
  const a = -1.55, p = -0.25, q = -4.55, h0 = 30.45, h1 = 29.95, S = E.across(a, 0, -1), look = of('render', BOARDS), B = (f, w, span, s) => (m.level > 1 ? boarded(m, f, w, BOARDS, span, s) : m.wall(f, { ...w, look }));
  B(S, { u0: q, u1: p, y0: FOOT, top: [[q, h1], [p, h1]] }, () => [q, p], 21);
  for (const [f, o, u0, u1, r0, r1] of [[E, p, a, 0, h1, h0], [E.back(0, 0), -q, 0, -a, h0, h1]]) m.wall(f, { u0, u1, o, y0: FOOT, top: [[u0, r0], [u1, r1]], look: m.level > 1 ? timber(f, BOARDS, 'u', 4) : look });
  m.flat(E, [[a - 0.2, p + 0.2, h1 - 0.03], [0, p + 0.2, h0 + 0.03], [0, q - 0.2, h0 + 0.03], [a - 0.2, q - 0.2, h1 - 0.03]], [-0.3, 0, 1], of('concrete', 0x6a665c)); m.flat(E, [[a - 0.2, p + 0.2, h1 - 0.03], [a - 0.2, q - 0.2, h1 - 0.03], [a - 0.2, q - 0.2, h1 - 0.17], [a - 0.2, p + 0.2, h1 - 0.17]], [-1, 0, 0], of('render', FASCIA));
  if (m.level > 1) for (const [o, s] of [[p + 0.2, 1], [q - 0.2, -1]]) m.flat(E, [[a - 0.2, o, h1 - 0.03], [0, o, h0 + 0.03], [0, o, h0 - 0.11], [a - 0.2, o, h1 - 0.17]], [0, s, 0], timber(E, FASCIA, 'u', 3));
}

// The young pine before the east wall: whorls of upswept branches, each thick with long needles (P750).
function pine(m) {
  const u = 7.95, o = 3.3, y0 = 27.8, H = 3.05, near = m.level > 2, BARK = of('boards', 0x5d4a38), looks = [0x2c4a24, 0x38582a, 0x223c1e, 0x466a32].map((h) => of('render', h)); if (m.level < 1) { const [x, , z] = E.at(u, o, 0); m.mesh.lathe({ x, z, sides: 5, rings: [[0.3, y0 + 0.5], [0.8, y0 + 1], [0.001, y0 + H]], ...looks[1] }); return; }
  m.mesh.bar(E.at(u, o, y0 - 0.1), E.at(u, o, y0 + H - 0.2), 0.035, BARK, 5); let n = 0;
  const brush = (p, q) => { const d = q.map((v, i) => v - p[i]), l = Math.hypot(...d), k = Math.round(l * (near ? 420 : m.level > 1 ? 130 : 10)), long = near ? 0.11 : 0.16, w = near ? 0.017 : 0.04; for (let i = 0; i < k; i++) { n++; const t = 0.12 + 0.95 * (i / k), c = p.map((v, j) => v + d[j] * t), a = chance(n * 1.7) * 6.283, b = [Math.cos(a), Math.sin(a), 0.35 + 0.5 * chance(n * 3.1)], e = [c[0] + b[0] * long * 0.75 + (d[0] / l) * long * 0.6, c[1] + b[1] * long * 0.75 + (d[1] / l) * long * 0.6, c[2] + b[2] * long * 0.7 + (d[2] / l) * long * 0.5], g = E.at(0, 0, 0), N = E.at(b[0] * 0.6, b[1] * 0.6, 0.9).map((v, j) => (j === 1 ? v : v - g[j])), N2 = N.map((v) => v / Math.hypot(...N)); m.mesh.blade([E.at(c[0] - b[1] * w, c[1] + b[0] * w, c[2]), E.at(c[0] + b[1] * w, c[1] - b[0] * w, c[2]), E.at(...e)], N2, looks[Math.floor(chance(n * 2.3) * 4)]); } };
  for (let k = 0; k < 9; k++) { const t = k / 9, h = y0 + 0.45 + (H - 0.75) * t, r = 0.92 * (1 - t) ** 0.75 + 0.1, c = k > 6 ? 4 : 6; for (let i = 0; i < c; i++) { const a = (i / c) * 6.283 + k * 1.1 + 0.4 * chance(k * 7 + i), R = r * (0.8 + 0.35 * chance(k * 3.3 + i * 5)), mid = [u + Math.cos(a) * R * 0.6, o + Math.sin(a) * R * 0.6, h + R * 0.12], tip = [u + Math.cos(a) * R, o + Math.sin(a) * R, h + R * 0.42]; if (m.level > 1) { m.mesh.bar(E.at(u, o, h), E.at(...mid), 0.012, BARK, 3); m.mesh.bar(E.at(...mid), E.at(...tip), 0.008, BARK, 3); } brush([u + (mid[0] - u) * 0.25, o + (mid[1] - o) * 0.25, h + R * 0.03], mid); brush(mid, tip); for (const s of near ? [-0.7, 0.7] : []) brush(mid, [u + Math.cos(a + s) * R * 0.9, o + Math.sin(a + s) * R * 0.9, h + R * 0.33]); } }
  brush([u, o, y0 + H - 0.55], [u, o, y0 + H]);
}

export const TURF_HOUSE = { 1329040007: (mesh, level) => { const m = new Maker(mesh, level); walls(m); roof(m); porch(m); fittings(m); pine(m); } };
