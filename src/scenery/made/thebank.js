// Three cottages under one old slate roof on The Bank, Hugh Town, seen from the street from left to right: Crows Nest in bare granite (OpenStreetMap 992434139), The Cabin in white paint (992434150)
// and a cream-washed house with buff round its openings (992434149), with the raised garden before them, its wall, and the old palm.
// Fronts, gutters, ridge, stacks, wall and kerb are off P1370, P1130, P1160, P317 and P190, five cameras solved together with the houses within about a pixel; the laser survey gave the roofs. The cream house's back is off P1359.
// Judged: the other two houses' backs and the flat-roofed rooms behind them (the survey's sizes, plain white), and the cream house's far gable.
// The front is not straight: it bends out by 0.6 m where The Cabin meets the cream house. M runs along the whole row from the left end, o out to the street; S, C and W are the three walls themselves. Heights are above mean sea level.
import { block, chance, gutter, pipe, ridge, ashlar, boulder } from '../kit.js';
import { Frame, lin } from '../parts.js';
import { plant } from '../garden.js';
import { granite, lichen, slated } from '../recipes.js';
import { LAYER } from '../textures.js';
import own from './own.gen.js';
import { BLACK, FELT, WHITE, behind } from './parade.js';
import { aerial } from '../kit/fittings.js';
import { built as make, gloss, of } from '../kit/basics.js';
import { chimneyPot as pot } from '../kit/chimneys.js';
import { lettering } from '../kit/lettering.js';
import { lineWall } from '../kit/yardwalls.js';

const P = [[175.15, -621.93], [174.79, -628.48], [174.78, -632.35], [173.54, -643.72]], span = (a, b) => new Frame(a[0], a[1], b[0] - a[0], b[1] - a[1]);
const M = span(P[0], P[3]), S = span(P[0], P[1]), C = span(P[1], P[2]), W = span(P[2], P[3]), long = (a, b) => Math.hypot(b[0] - a[0], b[1] - a[1]), LS = long(P[0], P[1]), LC = long(P[1], P[2]), LW = long(P[2], P[3]);
const J1 = 6.56, J2 = 10.42, END = 21.85, TOP = -2.29, FOOT = 3.6;
const between = (line) => (u) => { let i = 1; while (i < line.length - 1 && u > line[i][0]) i++; const [a, p] = line[i - 1], [b, q] = line[i]; return p + ((q - p) * Math.min(1, Math.max(0, (u - a) / (b - a)))); };
const bend = between([[0, 0], [J1, 0.12], [J2, 0.4], [END, 0]]), eave = between([[0, 8.16], [J1, 8.27], [J2, 8.23], [END, 8.3]]), crest = between([[0, 10.21], [J1, 10.27], [J2, 10.37], [END, 10.41]]);
const warped = (m, way) => ({ level: m.level, mesh: m.mesh, flat(f, pts, out, look) {
  const n = pts.length === 4 ? Math.ceil(Math.abs(pts[1][0] - pts[0][0]) / 1.2) : 1, on = (p, q, t) => p.map((v, i) => v + (q[i] - v) * t); // a long piece goes in lengths, or it would cut across the bend
  for (let i = 0; i < n; i++) m.flat(f, (n > 1 ? [on(pts[0], pts[1], i / n), on(pts[0], pts[1], (i + 1) / n), on(pts[3], pts[2], (i + 1) / n), on(pts[3], pts[2], i / n)] : pts).map(way), out, look);
} }); // the same maker with every point moved: for what follows an eave or a ridge that isn't level or straight

const PAINTED = [0xf3f2ed, 0xf0efe9, 0xf2f1eb, 0xeeede7].map(lin), LIME = of('render', 0xf0efe9), CREAMS = [0xf6f1e5, 0xf3ede0, 0xf7f3e8, 0xf0e9da].map(lin), CREAM = of('render', 0xf3ede0), COLD = of('render', 0xf0f0ec), FLAT = { roof: { ...FELT, whole: true } };
const BUFF = gloss(0xd8b98c, 'cream'), CEMENT = of('concrete', 0xcfccc2), PALE = gloss(0x9fa4a4, 'grey'), DULL = gloss(0x5d6163, 'grey'), BROWN = gloss(0x7c3d1e, 'brown'), DARKBROWN = gloss(0x4a2a1c, 'brown'), SALMON = gloss(0xd6a077, 'cream'), REDPOT = of('concrete', 0x8a4630), SLATEBLUE = of('concrete', 0x3d434c), SALVAGED = [0x5b4b40, 0x4d4038, 0x6a5a4c, 0x443932];
const STONES = [0xb9ae9f, 0xc4b9a9, 0xaba093, 0xcdc2b3, 0xb89f8a, 0x9f978e, 0xc2a78f, 0xb5afa6, 0xd2c9bb, 0xa89684].map(lin), POINT = of('concrete', 0x9a958a);
const thick = { mortar: of('render', 0xe6e4dc), high: [0.22, 0.44], long: [0.3, 0.85], joint: 0.006, rag: 0.075, vary: 0.03, swell: 0.008, split: 0.4, skin: LAYER.render };
const bare = { tones: STONES, look: of('coursed', 0xb5a997), mortar: POINT, high: [0.17, 0.36], long: [0.2, 0.62], joint: 0.004, rag: 0.036, vary: 0.22, swell: 0.03, rough: 0.012, split: 0.5, fill: true };
const walled = { tones: [0x706559, 0x7a6e61, 0x655c53, 0x837667, 0x5e564e, 0x756857].map(lin), look: of('coursed', 0x716659), mortar: of('concrete', 0x675d50), high: [0.2, 0.38], long: [0.35, 1.05], joint: 0.004, rag: 0.022, vary: 0.24, swell: 0.02, split: 0.3, fill: true }, CAPS = [of('rubble', 0x7f7263), of('concrete', 0x6f6558)];
const SLATES = { slate: [0x4a4744, 0x53504b, 0x42403d, 0x5a5650, 0x4e4a46], growth: [0x59543f, 0x514d3b, 0x605a43, 0x4b4838] };

const sash = (u0, u1, y0, y1, more = {}) => ({ u0, u1, y0, y1, make: 'sash', paint: WHITE, frame: 0.05, deep: 0.06, ajar: false, sill: false, ...more, style: { split: [], grid: [2, 2], ...more.style } });
// A black wooden box let into the wall round a white sash, with its sill: Crows Nest and The Cabin have the same. Close to, the wall is left open as wide as the box; `over`: how high, where a timber lies on it.
const BOX = 0.075, cut = (h) => ({ u0: h.u0 - BOX, u1: h.u1 + BOX, y0: h.y0 - BOX - 0.01, y1: h.over ?? h.y1 + BOX, style: null, deep: 0.08, sill: false });
function boxes(m, f, holes) {
  for (const h of holes) {
    if (m.level < 2) { m.flat(f, [[h.u0 - BOX, 0.02, h.y0 - 0.1], [h.u1 + BOX, 0.02, h.y0 - 0.1], [h.u1 + BOX, 0.02, h.y1 + BOX], [h.u0 - BOX, 0.02, h.y1 + BOX]], [0, 1, 0], { ...BLACK, whole: true }); m.window(f, 0.035, h); continue; } // from further off one black board behind the window
    m.window(f, -0.055, h);
    for (const [a, b, c, d] of [[h.u0 - BOX, h.u0, h.y0, h.y1], [h.u1, h.u1 + BOX, h.y0, h.y1], [h.u0 - BOX, h.u1 + BOX, h.y1, Math.max(h.y1 + BOX, (h.over ?? 0) - 0.1)]]) block(m, f, a, b, -0.08, 0.014, c, d, BLACK, { c: 0.005 }); block(m, f, h.u0 - BOX - 0.05, h.u1 + BOX + 0.05, -0.08, 0.06, h.y0 - BOX - 0.02, h.y0, BLACK, { c: 0.008 });
  }
}
// An old ship's timber used again as a lintel: rough, grey-brown, split along its length (P1130).
function lintel(m, f, u0, u1, y0, y1, seed) {
  if (m.level < 1) return; const n = m.level > 2 ? 5 : 2;
  for (let i = 0; i < n; i++) { const a = y0 + ((y1 - y0) * i) / n, b = y0 + ((y1 - y0) * (i + 1)) / n, q = chance(seed + i * 3.1); block(m, f, u0 + 0.12 * q, u1 - 0.1 * chance(seed + i * 5.3), -0.09, 0.045 + 0.025 * q, a + 0.002, b - 0.002, of('boards', SALVAGED[(i * 3 + seed) % 4]), { c: 0.008, way: ([u, o, y]) => [u, o, y + 0.012 * Math.sin(u * 3.3 + seed)] }); }
}

// One house's stretch of the roof: both slopes slate by slate, its ridge and the gutter. back: [o, y] of the eave behind.
function roof(m, a, b, back, { left = 0, right = 0, seed, grown, tiles = {} }) {
  const u0 = a - left, u1 = b + right, over = 0.1;
  const front = warped(m, ([u, o, y]) => { const t = (o - TOP) / (over - TOP); return [u, o + t * bend(u), y + (1 - t) * (crest(u) - 10.3) + t * (eave(u) + 0.02 - 8.2)]; }), rear = warped(m, ([u, o, y]) => [u, o, y + (1 - (o - TOP) / (back[0] - 0.1 - TOP)) * (crest(u) - 10.3)]);
  const cover = { left: () => u0, right: () => u1, wide: 0.25, gauge: 0.17, ...SLATES, ...tiles, grown };
  slated(front, M, { ...cover, top: [TOP, 10.3], foot: [over, 8.2], seed }); slated(rear, M, { ...cover, top: [TOP, 10.3], foot: [back[0] - 0.1, back[1] - 0.06], seed: seed + 5 });
  ridge(warped(m, ([u, o, y]) => [u, o, y + crest(u)]), M, u0, u1, TOP, 0.085, 0.86, of('concrete', 0x5f574c), { long: 0.42, r: 0.11 });
  if (m.level > 2) for (let i = 0, n = Math.round((b - a) * 26); i < n; i++) { // cushions of moss lodged on the slates' edges (P1130, P1370)
    const u = a + (b - a) * chance(seed + i * 1.7), j = Math.floor(chance(seed + i * 2.9) ** 1.4 * 15) + 1, t = (j * 0.17) / 3.18, y = (o) => crest(u) + ((eave(u) + 0.02 - crest(u)) * (o - TOP)) / (over + bend(u) - TOP), o = TOP + (over + bend(u) - TOP) * t, w = 0.03 + 0.06 * chance(i + seed), d = 0.02 + 0.02 * chance(i * 3), k = of('render', [0x38362a, 0x454232, 0x2f2d25][i % 3]);
    m.flat(M, [[u - w, o - d, y(o - d) + 0.045], [u + w, o - d, y(o - d) + 0.045], [u + w * 0.7, o + d, y(o + d) + 0.06], [u - w * 0.8, o + d, y(o + d) + 0.06]], [0, 0.85, 1], k); m.flat(M, [[u + w * 0.7, o + d, y(o + d) + 0.06], [u - w * 0.8, o + d, y(o + d) + 0.06], [u - w * 0.8, o + d + 0.01, y(o + d) + 0.02], [u + w * 0.7, o + d + 0.01, y(o + d) + 0.02]], [0, 1, 0], k);
  }
}
const spout = (m, f, u0, u1, at, look, board, deep = 0.27) => { if (m.level < 1) return; const g = warped(m, ([u, o, y]) => [u, o, y + at(u)]); if (board) block(g, f, u0, u1, -0.02, 0.035, -0.03 - deep, -0.03, board, { c: 0.004 }); gutter(g, f, u0, u1, board ? 0.035 : 0.005, 0, look); };
const line = (at, l, d = 0.03) => [[0, at(0) - d], [l, at(1) - d]];
// Four sides and a lid between two levels of a stack, each [u0, u1, o0, o1, y].
function tier(m, a, b, look) {
  const q = ([p, r, s, t, y]) => [[p, s, y], [r, s, y], [r, t, y], [p, t, y]], A = q(a), B = q(b), out = [[0, -1, 0], [1, 0, 0], [0, 1, 0], [-1, 0, 0]]; for (let i = 0; i < 4; i++) m.flat(M, [A[i], A[(i + 1) % 4], B[(i + 1) % 4], B[i]], out[i], look); m.flat(M, B, [0, 0, 1], look);
}
// A room behind under a flat roof; from afar the edge of its roof is kept, which is all that shows of it against the sky.
function annex(m, u0, u1, o0, o1, y0, y1, look, more) { behind(m, M, u0, u1, o0, o1, y0, y1, look, more); if (m.level < 1) m.box(M, u0 - 0.05, u1 + 0.05, o0 - 0.13, o0, y0 - 0.07, y0 + 0.075, { ...look, whole: true }, { back: true, under: true }); }
// Plants stand on the bed where it is higher than the ground. From further off every sixth clump of straps, larger, and none of the small things.
const FAR = { greenaeonium: 'hanger' }, STRAPS = ['straps', 'agapleaves'];
const grow = (m, name, soil) => {
  const rows = own.gardens[name] ?? []; if (m.level < 0.5) return; let n = 0;
  const shown = m.level > 1 ? rows : rows.filter((r) => (STRAPS.includes(r[0]) ? n++ % 6 === 0 : r[4] >= (m.level < 1 ? 1.2 : 0.85) && r[0] !== 'aeonium' && !(r[0] === 'cordyline' && r[1] < 173.5 && r[4] < 4.8))).map(([k, x, z, y, size, ...rest]) => [FAR[k] ?? k, x, z, y, STRAPS.includes(k) ? size * 1.7 : size, ...rest]);
  plant(m.mesh, shown.map(([k, x, z, y, ...rest]) => [k, x, z, Math.max(y, soil(x, z)), ...rest]), m.level);
};
const place = (x, z) => [(x - M.x) * M.t[0] + (z - M.z) * M.t[1], (x - M.x) * M.n[0] + (z - M.z) * M.n[1]];

// ---- the garden: a bed held up by the wall along the pavement
const FACE = [[-11.8, 6.95], [-8.7, 6.1], [-6, 5.55], [-3, 4.9], [0, 4.25], [3.4, 3.75], [6.5, 3.2], [9.25, 2.72]], face = between(FACE), soil = (u, o) => (u > 9.3 || u < -11.8 || o > face(u) ? -99 : 4.97 - 0.37 * Math.max(0, Math.min(1, o / (face(u) - 0.4))));
const EARTH = of('concrete', 0x3c3527), LEAFY = of('render', 0x46592c), MOULD = of('concrete', 0x4a4433);
function garden(m) {
  const fine = m.level > 1, us = fine ? [-11.8, -10.4, -9, -7.5, -6, -4.5, -3, -1.5, 0, 1.5, 3, 4.5, 6, 7.5, 9.25] : [-11.8, -6, 0, 9.25], n = fine ? 4 : 1, at = (u, k) => { const o = -0.05 + (face(u) - 0.35) * k; return [u, o + (k ? 0 : bend(Math.max(0, u))), soil(u, Math.max(0, o))]; };
  for (let i = 1; i < us.length; i++) for (let k = 0; k < n; k++) m.flat(M, [at(us[i - 1], k / n), at(us[i], k / n), at(us[i], (k + 1) / n), at(us[i - 1], (k + 1) / n)], [0, 0, 1], fine ? EARTH : LEAFY); // from further off the leaves that hide it
  for (let i = 1; i < us.length; i++) { const [a, b] = [at(us[i - 1], 1), at(us[i], 1)]; m.flat(M, [a, b, [b[0], b[1] + 0.16, 4.36], [a[0], a[1] + 0.16, 4.36]], [0, 0.6, 1], EARTH); } // down behind the stones
  m.flat(M, [[9.25, 0.5, 4], [9.25, 2.45, 4], at(9.25, 1), at(9.25, 0)], [1, 0, 0], walled.look);
  lineWall(m, M, FACE.map(([u, o]) => [u, o - 0.23]), { foot: 3.2, top: fine ? [4.52, 4.44] : [4.8, 4.72], wide: 0.46, seed: 17, how: walled, cap: CAPS, sides: fine ? [1, -1] : [1] });
  if (!fine) return;
  // rough stones stood on end along its top with others laid between them (P1370 for those right of Crows Nest's door; the rest go on in the same way, P1160)
  const tones = [0x7c7062, 0x8a7d6c, 0x6c6257, 0x958874, 0x75695b].map(lin), stone = (u, w, h, s, back = 0.2, foot = 4.38) => boulder(m, M, u, face(u) - back, foot, [w, 0.26 + 0.1 * chance(s), h], -0.17 + 0.16 * (chance(s * 1.7) - 0.5), s, { tones, square: 0.6, rough: 0.13, sides: [12, 7], lichen: { color: lin(0xb9b5a4), much: 0.16 } });
  for (const [u, w, h] of [[6.3, 0.46, 0.56], [6.9, 0.38, 0.6], [7.57, 0.34, 0.54], [8.1, 0.4, 0.6], [8.72, 0.32, 0.58], [9.03, 0.4, 0.54]]) stone(u, w, h, u * 7); for (const [u, w, h] of [[6.6, 0.24, 0.26], [7.22, 0.34, 0.26], [7.84, 0.25, 0.34], [8.42, 0.3, 0.3]]) stone(u, w, h, u * 5);
  for (let u = -11.7, i = 0; u < 5.8; i++) { const q = chance(i * 3.7 + 2), w = 0.26 + 0.24 * q; stone(u + w / 2, w, i % 2 ? 0.26 + 0.14 * q : 0.42 + 0.2 * chance(i * 1.9), i + 30); u += w + 0.03 + 0.1 * chance(i * 5.1); }
  // one squared granite post in the wall (P317)
  block(m, M, 6.25, 6.66, face(6.45) - 0.36, face(6.45) + 0.03, 3.3, 4.5, of('concrete', 0x8c7e6c), { c: 0.03, back: true });
  // the wall's end beside the path: big stones, the last by the door the largest (P1370)
  for (const [u, o, w, h, y] of [[9.16, 2.3, 0.44, 0.5, 3.9], [9.2, 1.85, 0.46, 0.46, 3.95], [9.16, 1.4, 0.48, 0.46, 4.0], [9.2, 2.05, 0.5, 0.48, 4.34], [9.16, 1.55, 0.5, 0.5, 4.36], [9.14, 1.0, 0.56, 0.8, 4.2], [9.1, 1.25, 0.46, 0.32, 4.72]]) boulder(m, M, u, o, y, [0.34, w, h], 0.1 * (chance(o * 9) - 0.5), o * 13, { tones, square: 0.45, rough: 0.09, sides: [12, 7] });
}

// The pink cherry by the corner of the two houses: a short trunk that parts low, thin limbs, and its flowers in round bunches with young copper leaves (P1370, where each limb and bunch was read off).
function cherry(m) {
  if (m.level < 1) return; const O = 1.2, bark = of('concrete', 0x5a5148), limb = (r, ...p) => p.slice(1).forEach((q, i) => m.mesh.bar(M.at(...(p[i].length > 2 ? p[i] : [p[i][0], O, p[i][1]])), M.at(...(q.length > 2 ? q : [q[0], O, q[1]])), r * (1 - (0.6 * i) / p.length), bark, m.level > 2 ? 7 : 4)), at = (u, y) => [u, O + 0.4 * Math.sin(u * 7.3 + y * 3.1) * Math.min(1, (y - 6.2) / 1.6), y];
  limb(0.055, [6.72, 4.7], [6.71, 5.52], [6.69, 6.01]); limb(0.035, [7.02, 1.15, 4.75], [6.98, 1.15, 5.69], [6.78, 1.2, 6.01], [6.69, 1.2, 6.3]); limb(0.04, [6.69, 6.01], [6.66, 6.7], at(6.7, 7.03), at(6.95, 7.33), at(7.14, 7.7), at(7.23, 8.03));
  if (m.level > 1) { limb(0.022, [6.66, 6.5], at(6.39, 6.56), at(6.26, 6.65), at(6.01, 6.87), at(5.69, 7.16)); limb(0.024, [6.66, 6.8], at(6.44, 7.18), at(6.09, 7.49), at(5.84, 7.74), at(5.45, 8.0)); limb(0.014, at(6.09, 7.49), at(5.95, 8.1), at(5.95, 8.82)); limb(0.024, [6.68, 6.9], at(6.63, 7.51), at(6.53, 8.07), at(6.51, 8.59), at(6.74, 9.09)); limb(0.02, [6.67, 6.75], at(7.1, 6.9), at(7.4, 7.08), at(7.65, 7.62)); limb(0.012, at(7.14, 7.7), at(6.95, 8.2), at(7.06, 8.71)); }
  const pink = [0xd79ab4, 0xc98aac, 0xe4b4c6, 0xb9789c, 0xd6a5bd, 0xefcfd8].map((c) => of('render', c)), leaf = [0x6e3a24, 0x7d4a2a, 0x5b3020].map((c) => of('render', c)), fine = m.level > 1, near = m.level > 2;
  const BUNCHES = [[6.52, 8.69], [6.61, 8.92], [5.91, 8.25], [5.45, 8.0], [5.59, 7.96], [5.84, 8.0], [6.03, 7.9], [5.78, 7.79], [6.03, 7.59], [6.16, 7.58], [6.54, 8.23], [6.72, 8.17], [6.99, 8.38], [6.91, 8.18], [7.21, 8.08], [7.09, 7.73], [6.88, 7.92], [6.63, 7.79], [6.47, 7.69], [6.74, 7.58], [6.88, 7.62], [6.43, 7.44], [5.97, 7.39], [6.99, 7.13], [7.27, 7.54], [5.57, 7.23], [5.93, 7.15], [5.82, 7.0], [6.0, 6.79], [6.23, 7.0], [6.4, 6.84], [6.89, 6.8], [6.52, 6.66], [6.81, 6.31], [7.4, 7.15], [7.56, 7.32], [7.5, 6.99], [7.24, 7.01], [6.57, 7.25], [7.04, 7.92]];
  // and smaller bunches close by each, as the flowers run along their twigs
  const all = fine ? BUNCHES.flatMap(([u, y], k) => [[u, y, 1], [u + 0.16 * (chance(k * 2.3) - 0.5) - 0.06, y - 0.13 - 0.05 * chance(k), 0.75], [u + 0.13 * (chance(k * 4.1) - 0.5) + 0.05, y + 0.12, 0.6]]) : BUNCHES;
  all.forEach(([u, y, big = 1], k) => {
    if (!fine && k % 2) return; const [x, Y, z] = M.at(...at(u, y)), R = (0.095 + 0.04 * chance(k * 3.3)) * big, n = near ? 34 : fine ? 16 : 6;
    for (let i = 0; i < n + (fine ? n >> 1 : 1); i++) { const l = i >= n, h = 1 - (2 * ((i % n) + 0.5)) / n, a = i * 2.39996 + k, e = Math.sqrt(1 - h * h), r = R * (l ? 1.5 : 0.75 + 0.35 * chance(i + k * 9)), p = [x + Math.cos(a) * e * r, Y + h * r * 0.9, z + Math.sin(a) * e * r], w = (near ? (l ? 0.03 : 0.036) : fine ? 0.055 : 0.11) * (0.8 + 0.4 * chance(i * 3 + k)), t = i * 1.9, s = [Math.cos(t) * w, 0.5 * w * Math.sin(t * 2), Math.sin(t) * w], v = [-s[2] * 0.6, w * 1.2, s[0] * 0.6], d = 0.72 + 0.4 * (h * 0.5 + 0.5);
      m.mesh.blade([[p[0] - s[0], p[1] - s[1], p[2] - s[2]], [p[0] + v[0] * 0.5 + s[0] * 0.4, p[1] + v[1], p[2] + v[2] * 0.5 + s[2] * 0.4], [p[0] + s[0], p[1] + s[1], p[2] + s[2]], [p[0] - v[0] * 0.5, p[1] - v[1] * 0.8, p[2] - v[2] * 0.5]], [Math.cos(a) * e, h * 0.6 + 0.5, Math.sin(a) * e].map((c, _, q) => c / Math.hypot(...q)), l ? leaf[i % 3] : pink[(i * 5 + k) % 6], [d, d, d, d]); }
  });
}

// ---- Crows Nest
function crowsNest(m) {
  const some = m.level > 0.5, fine = m.level > 1, near = m.level > 2, at = (u) => eave(u), up = [sash(1.79, 2.4, 7.33, 8.02, { ajar: 0, frame: 0.045 }), sash(5.05, 5.63, 7.25, 7.99)], low = [sash(1.78, 2.45, 5.97, 6.7, { over: 6.95 }), sash(5.05, 5.71, 5.84, 6.67, { over: 6.95 })], holes = [...up, ...low];
  const door = { u0: 3.42, u1: 4.17, y0: 4.85, y1: 6.75, style: 'door', leaf: 'glazed', paint: DARKBROWN, frame: DARKBROWN, deep: 0.16, step: true, sill: false }, skip = [[1.5, 1.705], [2.525, 2.78], [4.93, 4.975], [5.785, 5.97]].map(([u0, u1]) => ({ u0, u1, y0: 6.79, y1: 6.96 }));
  const wall = { u0: 0, u1: LS, y0: FOOT + 0.6, top: fine ? [[0, 7.98], [LS, 8.09]] : [[0, 8.22], [LS, 8.33]], holes: [...(fine ? holes.map(cut) : []), door] }; granite(m, S, wall, 'coursed', { ...bare, skip, seed: 7 });
  boxes(m, S, holes); lintel(m, S, 1.5, 2.78, 6.8, 6.95, 1); lintel(m, S, 3.12, 4.2, 6.76, 6.93, 2); lintel(m, S, 4.95, 5.95, 6.8, 6.95, 3);
  roof(m, 0, J1, [-4.4, 8.54], { left: 0.09, seed: 3, grown: lichen({ ridge: 0.5, all: 0.16, left: 0.25, long: J1, seed: 4 }) });
  spout(m, S, -0.1, LS, at, BLACK, BLACK, 0.12); if (fine) { pipe(m, S, 0.1, 0.02, 4.9, 8.1, BLACK, 0.09); m.mesh.bar(S.at(4.5, 0.04, 8.05), S.at(4.53, 0.04, 6.9), 0.012, BLACK, 5); }
  if (fine) { // its name on an oval slate (P1130)
    const c = [2.755, 6.22], n = near ? 24 : 12, ring = (r, o) => Array.from({ length: n }, (_, i) => { const a = (i / n) * 6.28318; return [c[0] + 0.125 * r * Math.cos(a), o, c[1] + 0.07 * r * Math.sin(a)]; }), a = ring(1, 0.07), b = ring(1, 0); m.flat(S, a, [0, 1, 0], SLATEBLUE);
    for (let i = 0; i < n; i++) m.flat(S, [b[i], b[(i + 1) % n], a[(i + 1) % n], a[i]], [Math.cos((i / n) * 6.28), 0, Math.sin((i / n) * 6.28)], SLATEBLUE); if (near) { lettering(m, S, 'crows', { mid: c[0], o: 0.074, y: c[1] + 0.018, high: 0.027, look: WHITE }); lettering(m, S, 'nest', { mid: c[0], o: 0.074, y: c[1] - 0.045, high: 0.027, look: WHITE }); }
  }
  // the gable at the left end, limewashed rubble (P1160); the back
  const g = M.across(0, 0, -1), side = { u0: -4.4, u1: 0.02, y0: 4.2, top: [[-4.4, 8.52], [TOP, 10.19], [0.02, 8.14]] }; if (fine) ashlar(m, g, { ...side, look: LIME }, { ...thick, tones: PAINTED, look: LIME, high: [0.16, 0.34], swell: near ? 0.014 : 0, seed: 15 }); else m.wall(g, { ...side, look: LIME });
  m.wall(M.back(0, 0), { u0: -J1, u1: 0, o: 4.4, y0: 4.2, top: [[-J1, 8.52], [0, 8.52]], look: COLD });
  annex(m, 0.8, 5.2, -12.3, -5.3, 9.7, 9.7, COLD, FLAT); m.flat(M, [[0.76, -5.35, 9.77], [5.24, -5.35, 9.77], [5.24, -4.1, 8.66], [0.76, -4.1, 8.66]], [0, 1, 1], { ...of('slate', 0x5f584d), whole: true }); for (const [u, w] of [[0.8, -1], [5.2, 1]]) m.flat(M, [[u, -5.3, 8], [u, -4, 8], [u, -4, 8.62], [u, -5.3, 9.7]], [w, 0, 0], { ...COLD, whole: true }); annex(m, -3.2, 0, -8.6, -3.9, 8.2, 8.2, COLD, FLAT);
  // the white stack on the gable: a broad foot, a drip ledge, a tall shaft, one white pot with a holed red rim (P1130)
  tier(m, [-0.03, 0.47, -2.97, -1.69, 9.2], [-0.03, 0.47, -2.95, -1.7, 10.17], LIME); if (some) tier(m, [-0.06, 0.5, -2.99, -1.66, 10.17], [-0.03, 0.47, -2.95, -1.7, 10.25], LIME); tier(m, [0, 0.43, -2.88, -1.76, 10.2], [0.01, 0.42, -2.84, -1.8, 10.98], LIME); tier(m, [0.01, 0.42, -2.84, -1.8, 10.98], [0.06, 0.37, -2.74, -1.9, 11.05], CEMENT);
  pot(m, M, 0.21, -2.3, 11.03, 0.36, LIME, 0.115); pot(m, M, 0.21, -2.3, 11.36, 0.1, REDPOT, 0.125);
  garden(m); cherry(m);
  if (fine) m.mesh.bar(M.at(8.3, 1.2, 4.75), M.at(8.5, 1.2, 5.05), 0.045, of('concrete', 0x5c5244), 7); if (fine) m.mesh.bar(M.at(8.49, 1.2, 5.03), M.at(8.8, 1.2, 5.62), 0.04, of('concrete', 0x5c5244), 7); // the leaning stem of the second echium
  if (!some) m.mesh.bar(M.at(-4, -0.85, 4.9), M.at(-4, -0.85, 12), 0.27, { ...of('rubble', 0x77654f), whole: true }, 4); // from afar the palm's trunk, which its crown would hang in the air without
  grow(m, 'crowsnest', (x, z) => soil(...place(x, z)));
}

// ---- The Cabin
function cabin(m) {
  const some = m.level > 0.5, fine = m.level > 1, near = m.level > 2, at = (u) => eave(J1 + ((J2 - J1) * u) / LC), up = [sash(1.42, 2.07, 7.07, 7.96)], low = [sash(1.38, 2.08, 5.55, 6.42, { style: { net: 'full' } })], holes = [...up, ...low];
  const door = { u0: 2.94, u1: 3.77, y0: 4.76, y1: 6.53, style: 'door', leaf: 'slit', boarded: true, pane: [0.17, 1.1, 1.56], paint: BROWN, frame: BROWN, deep: 0.05, step: false, sill: false, plate: false }, wall = { u0: 0, u1: LC, y0: FOOT, top: fine ? [[0, 8.3], [LC, 8.27]] : [[0, 8.36], [LC, 8.33]], look: LIME, holes: [...(fine ? holes.map(cut) : []), door] };
  if (fine) ashlar(m, C, wall, { ...thick, tones: PAINTED, look: LIME, swell: near ? 0.008 : 0, seed: 22 }); else m.wall(C, wall); boxes(m, C, holes);
  const grown = lichen({ ridge: 0.5, all: 0.16, left: 0.5, long: J2 - J1, seed: 8 }); roof(m, J1, J2, [-6.8, 6.68], { seed: 11, grown });
  spout(m, C, 0, 0.42, at, BLACK, BLACK, 0.12); spout(m, C, 0.42, LC + 0.02, at, PALE, BLACK, 0.09);
  // a fillet of cement down the slates where the two roofs meet, from the stack to the gutter
  if (some) { const d = (k) => [TOP + 0.45 + (0.1 + 0.12 - TOP - 0.45) * k, crest(J1) - 0.39 + (eave(J1) + 0.02 - crest(J1) + 0.39) * k]; block(m, M, J1 - 0.05, J1 + 0.09, 0, 0.085, 0, 1, CEMENT, { c: 0.01, way: ([u, h, k]) => [u, d(k)[0] + h * 0.62, d(k)[1] + h * 0.78] }); }
  if (fine) {
    // the stable door is cut across: a dark line and a weather bar; its letter plate, a brown name board, an old lantern and a floodlight on the wall, the grey box of the meter with its pipes at the join
    block(m, C, 3.0, 3.71, -0.03, 0.006, 5.64, 5.69, BROWN, { c: 0.006 }); block(m, C, 3.0, 3.71, -0.03, 0.0, 5.632, 5.64, BLACK, { c: 0.001 }); block(m, C, 3.22, 3.48, -0.03, 0.004, 5.45, 5.5, BLACK, { c: 0.004 });
    block(m, C, 2.66, 2.87, 0, 0.035, 5.67, 5.84, gloss(0x6b4429, 'varnish'), { c: 0.006 }); block(m, C, 3.27, 3.45, 0.06, 0.2, 6.6, 6.82, BLACK, { c: 0.02 }); m.flat(C, [[3.29, 0.203, 6.63], [3.43, 0.203, 6.63], [3.43, 0.203, 6.79], [3.29, 0.203, 6.79]], [0, 1, 0], gloss(0xaeb4b6, 'white')); block(m, C, 3.34, 3.38, 0, 0.1, 6.55, 6.62, BLACK, { c: 0.004 });
    block(m, C, 3.84, 3.9, 0, 0.05, 5.84, 6.08, BLACK, { c: 0.008 }); const [x, , z] = C.at(3.87, 0.11, 0); m.mesh.lathe({ x, z, sides: 8, rings: [[0.02, 5.78], [0.055, 5.82], [0.062, 6.02], [0.075, 6.04], [0.03, 6.1], [0.001, 6.14]], ...BLACK });
  }
  // the way to the door: a slab up from the pavement with an iron plate let into it, a step with a mat, a granite block under the door
  const slab = (k) => 3.95 + 0.22 * k; m.flat(M, [[9.38, 2.36, 3.95], [10.66, 2.32, 3.95], [10.66, 1.35, slab(1)], [9.38, 1.35, slab(1)]], [0, 0, 1], of('concrete', 0x8b8479)); m.flat(M, [[9.38, 2.36, 3.3], [10.66, 2.32, 3.3], [10.66, 2.32, 3.95], [9.38, 2.36, 3.95]], [0, 1, 0], of('concrete', 0x746d63));
  if (some) { block(m, M, 9.34, 10.66, 0.2, 1.35, 3.6, 4.29, of('concrete', 0x7f7a71), { c: 0.015 }); block(m, M, 9.42, 10.44, 0.25, 0.88, 4.1, 4.64, of('concrete', 0xa09580), { c: 0.03, way: ([u, o, y]) => [u, o + 0.02 * Math.sin(u * 7), y + 0.012 * Math.sin(u * 5)] }); block(m, C, 2.9, 3.8, -0.1, 0.03, 4.6, 4.76, of('concrete', 0x8c8272), { c: 0.01 }); }
  if (fine) { block(m, M, 9.66, 10.2, 0.92, 1.24, 4.28, 4.305, of('concrete', 0x1d1c1b), { c: 0.006 }); const plate = (u0, u1, o0, o1, h, look) => m.flat(M, [[u0, o0], [u1, o0], [u1, o1], [u0, o1]].map(([u, o]) => [u, o, slab((2.35 - o) / 1) + h]), [0, 0, 1], look); plate(9.55, 10.15, 1.45, 2.0, 0.006, of('concrete', 0x38332d)); plate(9.58, 10.12, 1.48, 1.97, 0.01, of('concrete', 0x5d4f42)); if (near) for (let i = 1; i < 9; i++) plate(9.58 + i * 0.06 - 0.004, 9.58 + i * 0.06 + 0.004, 1.48, 1.97, 0.012, of('concrete', 0x4a3f36)); }
  // behind: the roof comes lower here, over a wall of its own; a tall room under a flat roof
  m.wall(M.back(0, 0), { u0: -J2, u1: -J1, o: 6.8, y0: 3.6, top: [[-J2, 6.66], [-J1, 6.66]], look: COLD }); m.wall(M.across(J1, 0, -1), { u0: -6.8, u1: -4.3, y0: 3.6, top: [[-6.8, 6.66], [-4.3, 8.62]], look: COLD }); annex(m, 8.8, 11.9, -12.8, -4.6, 9.3, 9.3, COLD, FLAT);
  // its white stack over the join, two pots, the nearer with a red rim, an aerial strapped to it
  tier(m, [6.22, 6.74, -2.96, -1.84, 9.1], [6.23, 6.72, -2.95, -1.85, 10.72], LIME); tier(m, [6.23, 6.72, -2.95, -1.85, 10.72], [6.28, 6.67, -2.88, -1.93, 10.78], LIME); pot(m, M, 6.48, -2.2, 10.74, 0.34, LIME, 0.125); pot(m, M, 6.48, -2.2, 11.06, 0.1, REDPOT, 0.14); pot(m, M, 6.48, -2.66, 10.74, 0.3, LIME, 0.12);
  aerial(m, M, 6.2, -1.8, 10.3, 0.35, -1);
  if (!fine) return; // the other side of the path: a bank of boulders with agapanthus behind (P1370)
  const tones = [0x7c7062, 0x8a7d6c, 0x6c6257, 0x958874, 0x6a6560].map(lin); for (const [u, o, w, h, y, l] of [[10.86, 2.18, 0.46, 0.36, 3.84, 0.44], [10.88, 1.72, 0.5, 0.4, 3.9, 0.4], [10.86, 1.25, 0.5, 0.42, 3.95, 0.36], [10.84, 0.85, 0.44, 0.44, 4.0, 0.34], [10.86, 2.02, 0.5, 0.4, 4.16, 0.42], [10.84, 1.55, 0.5, 0.42, 4.24, 0.36], [10.82, 1.05, 0.5, 0.44, 4.34, 0.34], [10.86, 1.98, 0.3, 0.12, 4.54, 0.34], [10.84, 1.5, 0.44, 0.34, 4.58, 0.32], [10.8, 1.05, 0.46, 0.36, 4.62, 0.3], [11.35, 1.95, 0.34, 0.34, 3.86, 0.55], [11.95, 1.82, 0.34, 0.32, 3.88, 0.6], [12.6, 1.68, 0.34, 0.34, 3.9, 0.62], [13.15, 1.5, 0.34, 0.34, 3.94, 0.5]]) boulder(m, M, u, o, y, [l, w, h], 0.14 * (chance(o * 9 + u) - 0.5), o * 13 + u, { tones, square: 0.5, rough: 0.09, sides: [12, 7] });
}

// ---- the cream house
function creamHouse(m) {
  const some = m.level > 0.5, fine = m.level > 1, near = m.level > 2, at = (u) => eave(J2 + ((END - J2) * u) / LW), net = { deep: 0.11, style: { net: 'full' } }, lit = { deep: 0.1, seed: 5 }, up = [[1.77, 2.47], [3.78, 4.47], [5.88, 6.57], [7.97, 8.66]].map(([a, b]) => sash(a, b, 7.34, 8.08, lit)), low = [[1.03, 1.85, 5.37, 6.33], [3.35, 4.08, 5.33, 6.3], [7.91, 8.65, 5.54, 6.31]].map(([a, b, c, d]) => sash(a, b, c, d, net)), holes = [...up, ...low];
  const door = { u0: 5.8, u1: 6.67, y0: 4.68, y1: 6.42, style: 'door', leaf: 'boards', straps: false, lock: 'right', paint: SALMON, frame: SALMON, deep: 0.05, step: false, sill: false, plate: false }, wall = { u0: 0, u1: LW, y0: FOOT, top: fine ? [[0, 8.27], [LW, 8.34]] : [[0, 8.33], [LW, 8.4]], look: CREAM, holes: [...(fine ? holes : []), door] };
  if (fine) ashlar(m, W, wall, { ...thick, tones: CREAMS, look: CREAM, mortar: of('render', 0xe2dac7), swell: near ? 0.008 : 0, seed: 32 }); else m.wall(W, wall);
  if (!fine) for (const h of holes) m.window(W, 0.02, h);
  if (some) for (const h of holes) { // buff paint round each opening, broader on its right, and a sill (P1370)
    for (const [a, b, c, d] of [[h.u0 - 0.06, h.u0, h.y0, h.y1], [h.u1, h.u1 + 0.13, h.y0, h.y1]]) block(m, W, a, b, -0.02, 0.032, c, d + 0.02, BUFF, { c: 0.004 }); if (h.y1 < 7) block(m, W, h.u0 - 0.07, h.u1 + 0.14, -0.02, 0.032, h.y1, h.y1 + 0.05, BUFF, { c: 0.004 }); block(m, W, h.u0 - 0.1, h.u1 + 0.16, -0.1, 0.045, h.y0 - 0.06, h.y0, BUFF, { c: 0.006 });
    if (fine) for (const [u, s] of [[h.u0 + 0.002, 1], [h.u1 - 0.002, -1]]) m.flat(W, [[u, 0.01, h.y0], [u, -0.1, h.y0], [u, -0.1, h.y1], [u, 0.01, h.y1]], [s, 0, 0], BUFF);
  }
  const grown = (u, v) => Math.min(0.9, lichen({ ridge: 0.5, all: 0.12, long: LW, seed: 6 })(u, v)); roof(m, J2, END, [-7.05, 7.17], { right: 0.07, seed: 21, grown, tiles: { growth: [0x75603e, 0x7d6742, 0x685b3f, 0x836843] } });
  spout(m, W, -0.02, LW + 0.06, at, DULL); if (fine) pipe(m, W, 7.57, 0.01, 4.4, 8.2, PALE, 0.06);
  if (fine) { block(m, W, 0.03, 0.23, 0, 0.11, 7.5, 7.75, gloss(0x9da3a6, 'grey'), { c: 0.01 }); m.mesh.bar(W.at(0.17, 0.03, 7.5), W.at(0.19, 0.03, 4.6), 0.013, gloss(0xcfc8b6, 'cream'), 5); m.mesh.bar(W.at(0.08, 0.03, 7.5), W.at(0.05, 0.03, 6.2), 0.008, BLACK, 4); m.mesh.bar(W.at(0.05, 0.03, 6.2), W.at(0.13, 0.03, 5.1), 0.008, BLACK, 4); }
  if (some) block(m, W, 5.72, 6.75, -0.1, 0.16, 4.5, 4.68, of('concrete', 0x8c8272), { c: 0.01 });
  if (fine) { // the door has two small square panes at its top, a slot and a long handle; over it a round white lamp, right of it a brown name board, left of it a wire down the wall and a blue plate by the window (P197)
    for (const u of [5.99, 6.3]) { block(m, W, u - 0.02, u + 0.21, -0.03, -0.004, 5.98, 6.18, SALMON, { c: 0.006 }); block(m, W, u, u + 0.19, -0.03, 0, 6, 6.16, gloss(0x2c3134, 'black'), { c: 0.003 }); }
    block(m, W, 6.12, 6.36, -0.03, 0.006, 5.32, 5.38, BLACK, { c: 0.004 }); block(m, W, 6.55, 6.575, -0.03, 0.03, 5.52, 5.78, BLACK, { c: 0.006 });
    block(m, W, 6.78, 7.21, 0, 0.03, 6.12, 6.26, gloss(0x5b4634, 'varnish'), { c: 0.005 }); if (near) block(m, W, 6.81, 7.18, 0.03, 0.033, 6.145, 6.15, gloss(0xcbb994, 'cream'), { c: 0.001 });
    block(m, W, 6.13, 6.27, 0, 0.03, 6.5, 6.8, gloss(0xd8d8d2, 'white'), { c: 0.006 }); const [x, , z] = W.at(6.2, 0.12, 0); m.mesh.lathe({ x, z, sides: near ? 12 : 8, rings: [[0.02, 6.55], [0.08, 6.58], [0.11, 6.68], [0.09, 6.77], [0.03, 6.81], [0.001, 6.82]], ...gloss(0xe4e6e2, 'white') });
    m.mesh.bar(W.at(5.74, 0.02, 7.28), W.at(5.72, 0.02, 4.7), 0.01, gloss(0xbdb7a6, 'cream'), 4); m.mesh.bar(W.at(4.36, 0, 6.17), W.at(4.36, 0.025, 6.17), 0.085, gloss(0x3c5a86, 'blue'), near ? 14 : 8);
  }
  // its back over the yard (P1359): a low eave, two roof windows, a white pipe
  const q = M.across(0, -7.05, -1), B = M.back(0, 0); m.wall(B, { u0: -END, u1: -J2, o: 7.05, y0: 3.6, top: [[-END, 7.13], [-J2, 7.13]], look: COLD }); m.wall(M.across(J2, 0, -1), { u0: -7.05, u1: TOP, y0: 3.6, top: [[-7.05, 7.13], [TOP, 10.34]], look: COLD });
  m.wall(M.across(END, 0, 1), { u0: -0.02, u1: 7.05, y0: 3.6, top: [[-0.02, 8.27], [-TOP, 10.38], [7.05, 7.13]], look: COLD });
  const y = new Frame(167.1, -634.38, 0.0665, 0.9978), mid = -4.8; if (some) { for (const [u0, u1, from, to] of [[-5.75, -4.85, 0.6, 0.82], [-4.2, -3.65, 0.58, 0.74]]) m.skylight(y, { u0, u1, mid, ridge: 10.42, o: 0, y: 7.2, from, to }); gutter(m, B, -END - 0.05, -J2, 7.06, 7.12, WHITE); } if (fine) m.pipe(y, -7.35, 0.06, 5.5, 7.1, WHITE);
  // the far stack: a broad white base, a band, rounded shoulders, a neck, and a slab on four short legs over it (P317, P190)
  tier(m, [21.16, 21.76, -2.6, -1.75, 9.4], [21.16, 21.76, -2.6, -1.75, 10.64], LIME); if (some) tier(m, [21.12, 21.8, -2.64, -1.71, 10.64], [21.12, 21.8, -2.64, -1.71, 10.74], LIME); tier(m, [21.16, 21.76, -2.6, -1.75, 10.74], [21.18, 21.74, -2.57, -1.78, 11.02], LIME); tier(m, [21.18, 21.74, -2.57, -1.78, 11.02], [21.28, 21.64, -2.42, -1.93, 11.2], LIME); tier(m, [21.28, 21.64, -2.42, -1.93, 11.2], [21.31, 21.61, -2.36, -1.99, 11.65], LIME);
  if (some) { for (const u of [21.33, 21.55]) for (const o of [-2.34, -2.07]) m.box(M, u, u + 0.05, o, o + 0.05, 11.64, 11.86, LIME, { back: true }); block(m, M, 21.25, 21.67, -2.43, -1.92, 11.86, 11.91, SLATEBLUE, { c: 0.006, back: true }); }
  // before it: tar up to the wall, and a low bed edged with stone with pots standing in it (P1370)
  const tar = of('concrete', 0x5f5c57), edge = between([[12.6, 1.5], [14, 1.02], [18, 0.5], [21.7, 0.1]]), drop = between([[12.6, 3.98], [14, 4.06], [18, 4.18], [21.7, 4.3]]), us = [10.95, 12.6, 14, 15.6, 18, 20, 21.7];
  us.slice(1).forEach((u, i) => { const a = us[i]; m.flat(M, [[a, bend(a) - 0.05, drop(a) + 0.07], [u, bend(u) - 0.05, drop(u) + 0.07], [u, Math.max(bend(u), edge(u)) + 0.25, drop(u) + 0.02], [a, Math.max(bend(a), edge(a)) + 0.25, drop(a) + 0.02]], [0, 0, 1], i ? tar : MOULD); });
  if (!some) return; const E = [0xa79b85, 0x94897a, 0xb0a58f, 0x8d8171].map((c) => of('concrete', c));
  for (let u = 3.3, i = 0; u < 5.4; i++) { const w = 0.35 + 0.4 * chance(i * 3.3); block(m, W, u + 0.006, u + w - 0.006, 0.42, 0.62, 4.0, 4.45 + 0.05 * chance(i * 7), E[i % 4], { c: 0.03 }); u += w; } m.flat(W, [[3.3, 0, 4.47], [5.6, 0, 4.48], [5.6, 0.45, 4.44], [3.3, 0.45, 4.43]], [0, 0, 1], MOULD);
  if (fine) for (const [u, r, h] of [[4.42, 0.15, 0.26], [4.86, 0.16, 0.3], [4.12, 0.11, 0.2]]) { const [x, , z] = W.at(u, 0.33, 0); m.mesh.lathe({ x, z, sides: near ? 14 : 8, rings: [[r * 0.72, 4.44], [r * 0.95, 4.44 + h * 0.8], [r * 1.06, 4.44 + h * 0.8], [r * 1.06, 4.44 + h], [r * 0.9, 4.44 + h], [r * 0.85, 4.4 + h], [0.001, 4.4 + h]], ...of('concrete', [0x9a5a3e, 0xa5603f, 0x8c5040][Math.round(u * 10) % 3]) }); }
  grow(m, 'creamhouse', (x, z) => { const [u, o] = place(x, z); return u < 13.4 ? 4.15 : o < bend(u) + 0.5 ? 4.45 : 4.1; });
}

export const THE_BANK = { 992434139: make(crowsNest), 992434150: make(cabin), 992434149: make(creamHouse) };
