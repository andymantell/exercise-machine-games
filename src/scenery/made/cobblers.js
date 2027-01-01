// Cobblers at New Grimsby, Tresco: brown rubble under red tiles gone orange with lichen, a gabled porch newly pointed in pale mortar, its garden behind a wall on the quay road; and the plain shed behind the cottages east of it.
// Read from P1227 (the front) and P167 (its porch end and garden wall), solved together with the laser survey (photo-tools/house).
// M: u along the front from its left end as seen from the garden, o out to the road, metres over mean sea.
// Judged: the back and both gables under their eaves, and the back wing, whose roof only the survey has. The shed 232604124 stands in no photograph: its lean-to roof is the survey's, its walls are left plain.
import { gloss, hexes, of } from '../kit/basics.js';
import { openParasol, tubChair, teakTable } from '../kit/furniture.js';
import { flags } from '../kit/ground.js';
import { agave, hedgeAlong, set } from '../kit/planting.js';
import { bargeLine } from '../kit/roofs.js';
import { wallFace, wallFlank, wallRear } from '../kit/walls.js';
import { roundWindow } from '../kit/windows.js';
import { dryWall, fieldWall } from '../kit/yardwalls.js';
import { boulderWall } from '../drywall.js';
import { bicycle } from '../kit-bicycle.js';
import { PAINTS, boulder, chance, gutter, ridge, rolltiles } from '../kit.js';
import { Frame } from '../parts.js';

const M = new Frame(-1112.513, -5257.085, 0.66075, 0.7506), S = new Frame(-1094.4, -5228.1, 0.8651, 0.5017); // S: the shed, along its low side
const WHITE = gloss(0xeceeed), BLACK = gloss(0x24262a, 'black'), CAST = of('concrete', 0x8a857c), CEMENT = of('concrete', 0x85807a), PALE = of('concrete', 0xb3aa9a), SILL = of('concrete', 0x938d84), FLUE = of('render', 0x8f8674), GOLD = of('concrete', 0x9a7a3a), DARKER = [0x6f685e, 0x635c53, 0x7a7266, 0x5a554e].map((h) => of('concrete', h)), TAN = [0x8a7c69, 0x7b6e5c, 0x978873, 0x85735e, 0x9b8f7d].map((h) => of('concrete', h));
// Brown and grey field stones, none of them squared, in dark mortar; the porch has bigger pale ones in new mortar.
const RUBBLE = { tones: hexes([0x7d6350, 0x70594a, 0x86705d, 0x64554d, 0x8c6f56, 0x735b50, 0x80746a, 0x695444, 0x917c67]), look: of('coursed', 0x766353), high: [0.1, 0.25], long: [0.13, 0.46], split: 0.62, rag: 0.05, rough: 0.014, joint: 0.01, vary: 0.2, mortar: of('concrete', 0x756858) };
const PORCH = { ...RUBBLE, tones: hexes([0xa28c74, 0x957e68, 0xb09c85, 0x8c735f, 0xa9927a, 0x9a8a7b]), look: of('coursed', 0xab9b87), high: [0.13, 0.28], long: [0.16, 0.5], joint: 0.017, mortar: of('concrete', 0xc3b8a6) };
const TILE = { wide: 0.3, rolls: 2, high: 0.036, tones: hexes([0x6e3e30, 0x66372b, 0x754536, 0x5f3329, 0x704133, 0x7a4a3a]), far: of('pantile', 0x6e3f32) }, OLD = [0x9a5a30, 0xa66a2c, 0xb07a30, 0x8f4b32, 0xa35f33, 0xb5832f].map((h) => of('concrete', h).color);
const sash = (u0, u1, y0, y1, more) => ({ u0, u1, y0, y1, style: { split: [], grid: [2, 2] }, make: 'sash', paint: WHITE, frame: 0.07, deep: 0.06, sill: false, ajar: false, ...more });

const L = 11.48, R = { o: -2.09, y: 10.38 }, E = { o: 0.2, y: 8.24 }, B = { o: -4.4, y: 8.22 }, BACK = -4.25, FOOT = 3.3, top = (o) => (o > R.o ? R.y - ((R.y - E.y) * (o - R.o)) / (E.o - R.o) : R.y - ((R.y - B.y) * (R.o - o)) / (R.o - B.o)) - 0.05;
// One slope of red tiles; its last row by the ridge and the column at each verge gold with lichen.
const tiles = (m, f, u0, u1, r, o, y, seed, more) => { rolltiles(m, f, { u0, u1, mid: r.o, ridge: r.y, o, y, ...TILE, seed, ...more }); if (m.level < 3) return; const long = Math.hypot(o - r.o, y - r.y), n = Math.max(1, Math.round(long / 0.33)), N = Math.max(1, Math.round((u1 - u0) / TILE.wide)), gold = (j, i) => i === 0 || i === N - 1 || j === n - 1; rolltiles(m, f, { u0, u1, mid: r.o, ridge: r.y + 0.006, o, y: y + 0.006, ...TILE, tones: OLD, seed: seed + 2, skip: (j, i) => !gold(j, i), from: () => u0, to: () => u1, ...more, dark: undefined }); };
// Grey cement, a hand wide or two, dressed round an opening: a toothed edge each side.
function dressed(m, f, { u0, u1, y0, y1, o = 0, look = CEMENT, wide = 0.17, head, foot = true }) {
  if (m.level < 2) return; const d = o + 0.012, n = Math.round((y1 - y0) / 0.3); for (let i = 0; i < n; i++) { const a = y0 + ((y1 - y0) * i) / n, b = y0 + ((y1 - y0) * (i + 1)) / n, w = wide * (i % 2 ? 1.35 : 0.8); for (const [p, q] of [[u0 - w, u0], [u1, u1 + w]]) m.flat(f, [[p, d, a], [q, d, a], [q, d, b], [p, d, b]], [0, 1, 0], look); }
  if (head) m.box(f, u0 - head, u1 + head, o - 0.05, o + 0.03, y1, y1 + 0.19, PALE, { under: true }); if (foot) m.box(f, u0 - 0.06, u1 + 0.06, o - 0.05, o + 0.06, y0 - 0.06, y0, SILL, { under: true });
}

function house(m) {
  const f = M, near = m.level > 2, fine = m.level > 1, ups = [sash(1.02, 1.84, 6.95, 8.08), sash(5.05, 5.95, 6.95, 8.08), sash(8.8, 10.0, 6.95, 8.08)], lows = [sash(1.0, 1.72, 4.8, 6.12), sash(8.85, 9.95, 4.75, 6.05)], door = { u0: 5.07, u1: 5.9, y0: 3.92, y1: 6.08, style: 'door', leaf: 'twin', paint: WHITE, frame: WHITE, deep: 0.1, sill: false, step: false };
  wallFace(m, f, { u0: 0, u1: L, y0: FOOT, top: [[0, top(0)], [L, top(0)]], holes: [...ups, ...lows, door], stone: RUBBLE, seed: 3 });
  for (const h of ups) dressed(m, f, h); dressed(m, f, { ...lows[0], head: 0.25 }); dressed(m, f, { ...lows[1], head: 0.3 }); dressed(m, f, { ...door, look: PALE, head: 0.3, foot: false, wide: 0.16 }); if (m.level >= 1) roundWindow(m, f, 7.4, 7.72); if (fine) { const pad = (a, b) => { for (let i = 0; i < 15; i++) m.flat(f, [[a, 0.012, FOOT + i * 0.32], [a + (b - a) * (i % 2 ? 1 : 0.62), 0.012, FOOT + i * 0.32], [a + (b - a) * (i % 2 ? 1 : 0.62), 0.012, Math.min(8.1, FOOT + (i + 1) * 0.32)], [a, 0.012, Math.min(8.1, FOOT + (i + 1) * 0.32)]], [0, 1, 0], CEMENT); }; pad(0, 0.42); pad(L, L - 0.42); }
  const gable = [[BACK, top(BACK)], [R.o, top(R.o)], [0, top(0)]]; wallFlank(m, f, 0, -1, { o0: BACK, o1: 0, y0: FOOT, top: gable, look: CAST }); wallFlank(m, f, L, 1, { o0: BACK, o1: 0, y0: FOOT, top: gable, look: CAST });
  wallRear(m, f, { u0: 0, u1: L, o: BACK, y0: FOOT, top: [[0, top(BACK)], [L, top(BACK)]], look: CAST, holes: [sash(7.6, 8.5, 6.7, 7.8), sash(9.5, 10.4, 6.7, 7.8), sash(8.4, 9.5, 4.8, 5.9)] });
  tiles(m, f, -0.08, L + 0.08, R, E.o, E.y, 7); tiles(m, f, -0.08, L + 0.08, R, B.o, B.y, 9);
  if (near) ridge(m, f, 0.75, L - 0.75, R.o, R.y + 0.07, 0.93, of('concrete', 0x9a5c30), { r: 0.12, long: 0.42 }); else if (fine) m.box(f, 0.6, L - 0.6, R.o - 0.1, R.o + 0.1, R.y, R.y + 0.1, GOLD);
  m.box(f, -0.05, L + 0.05, 0, 0.1, 8.06, 8.22, WHITE, { under: true }); m.box(f.back(0, 0), -L - 0.05, 0.05, -BACK, -BACK + 0.1, 8.02, 8.19, WHITE, { under: true }); if (near) { gutter(m, f, -0.06, L + 0.06, 0.16, 8.2, BLACK, 1); gutter(m, f, -0.06, L + 0.06, B.o + 0.02, 8.17, BLACK, -1); } else if (fine) m.box(f, -0.06, L + 0.06, 0.1, 0.24, 8.1, 8.2, BLACK, { under: true });
  // rendered stacks, gold with lichen, each under a slab drawn out like a cornice
  for (const u of [0.24, L - 0.24]) { const a = u - 0.3, b = u + 0.3, p = R.o - 0.42, q = R.o + 0.42; m.box(f, a, b, p, q, 9.6, 11.2, FLUE, { back: true }); m.box(f, a - 0.05, b + 0.05, p - 0.05, q + 0.05, 11.16, 11.23, FLUE, { back: true, under: true }); m.box(f, a - 0.11, b + 0.11, p - 0.11, q + 0.11, 11.23, 11.32, GOLD, { back: true, under: true }); if (fine) for (let i = 0; i < 26; i++) { const s = i * 3.3 + u, w = 0.02 + 0.07 * chance(s), c = a + 0.08 + chance(s + 1) * 0.5, y = 11.12 - chance(s + 2) ** 1.6 * 0.95; m.flat(f, Array.from({ length: 7 }, (_, k) => { const t = k * 0.8976, r = w * (0.7 + 0.5 * chance(s + k)); return [c + Math.cos(t) * r, q + 0.004, y + Math.sin(t) * r]; }), [0, 1, 0], GOLD); } }
  if (m.level < 1) return; m.pipe(f, 0.14, 0, 3.8, 8.1, BLACK); if (fine) { const [x, , z] = f.at(5.5, 0.13, 0); m.mesh.lathe({ x, z, sides: 10, rings: [[0.09, 6.42], [0.07, 6.52], [0.03, 6.6], [0.01, 6.63]], ...WHITE }); m.mesh.bar(f.at(5.5, 0, 6.68), f.at(5.5, 0.13, 6.62), 0.012, WHITE, 5); }
}
// The porch: a gable to the garden and one sash in its far side, where P167 shows it; its door half glass.
function porch(m) {
  const f = M, a = 2.2, b = 4.84, O = 1.75, c = 3.52, top2 = (u) => 7.6 - (Math.abs(u - c) * 1.33) / 1.36 - 0.04, fine = m.level > 1, door = { u0: 2.95, u1: 4.1, y0: 3.92, y1: 6.1, style: 'door', leaf: 'half', paint: WHITE, frame: WHITE, deep: 0.14, sill: false, step: false };
  wallFace(m, f, { u0: a, u1: b, o: O, y0: FOOT, top: [[a, top2(a)], [c, top2(c)], [b, top2(b)]], holes: [door], stone: PORCH, seed: 21 }); dressed(m, f, { ...door, o: O, look: PALE, head: 0.28, foot: false, wide: 0.14 });
  wallFlank(m, f, b, 1, { o0: 0, o1: O, y0: FOOT, top: top2(b), stone: PORCH, holes: [sash(0.45, 1.25, 4.85, 6.0)], seed: 23 }); wallFlank(m, f, a, -1, { o0: 0, o1: O, y0: FOOT, top: top2(a), stone: PORCH, seed: 25 });
  for (const [u, w] of [[b + 0.14, 1], [a - 0.14, -1]]) { const g = f.across(c, 0, w), k = Math.sign((g.at(1, 0, 0)[0] - g.at(0, 0, 0)[0]) * f.n[0] + (g.at(1, 0, 0)[2] - g.at(0, 0, 0)[2]) * f.n[1]), p = k * -0.5, q = k * (O + 0.08), d = Math.abs(u - c), yr = 7.64, ye = 7.6 - (d * 1.33) / 1.36; tiles(m, g, Math.min(p, q), Math.max(p, q), { o: 0, y: yr }, d, ye, 31 + w); m.box(f, w > 0 ? u - 0.05 : u - 0.06, w > 0 ? u + 0.06 : u + 0.05, 0, O + 0.05, ye - 0.14, ye - 0.02, BLACK, { back: true, under: true }); }
  bargeLine(m, f, [[a - 0.14, 6.28], [c, 7.66], [b + 0.14, 6.28]], O + 0.085, fine ? 0.11 : 0.26, of('concrete', 0x7c4532)); if (fine) m.mesh.bar(f.at(c, 0, 7.7), f.at(c, O + 0.08, 7.7), 0.1, of('concrete', 0x96502f), 8);
  if (m.level < 1) return; m.pipe(f, a + 0.05, O, 3.8, 6.2, BLACK); m.pipe(f, b - 0.04, O, 3.8, 6.2, BLACK);
}
// The wing behind, as the survey has it.
function wing(m) {
  const f = M, a = 1.5, b = 6.0, c = 3.75, D = -7.9, y = 8.95, eave = 6.85, up = (u) => y - (Math.abs(u - c) * (y - eave)) / 2.35 - 0.05; wallFlank(m, f, a, -1, { o0: D, o1: BACK, y0: FOOT, top: up(a), look: CAST }); wallFlank(m, f, b, 1, { o0: D, o1: BACK, y0: FOOT, top: up(b), look: CAST, holes: [sash(-6.8, -5.9, 4.8, 5.9)] });
  wallRear(m, f, { u0: a, u1: b, o: D, y0: FOOT, top: [[a, up(a)], [c, up(c)], [b, up(b)]], look: CAST, holes: [] }); for (const w of [1, -1]) { const g = f.across(c, 0, w), k = Math.sign((g.at(1, 0, 0)[0] - g.at(0, 0, 0)[0]) * f.n[0] + (g.at(1, 0, 0)[2] - g.at(0, 0, 0)[2]) * f.n[1]), p = k * (D - 0.1), q = k * -3.4; tiles(m, g, Math.min(p, q), Math.max(p, q), { o: 0, y }, 2.35, eave, 41 + w); }
  if (m.level > 1) m.mesh.bar(f.at(c, D - 0.08, y + 0.05), f.at(c, -3.5, y + 0.05), 0.11, of('concrete', 0x96502f), 8);
}

// --- the garden
const WALL = [[-2.1, 9.4, 3.2, 4.4], [-0.6, 10.7, 3.25, 4.45], [1.5, 11.5, 3.3, 4.5], [4, 12.15, 3.35, 4.55], [8, 12.9, 3.4, 4.6], [12, 13.3, 3.45, 4.65], [16.2, 13.5, 3.5, 4.85]], LEAF = { tint: [0x5d6b2c, 0x4c5a26, 0x748036, 0x3c4a20], under: 0x252e14, leaf: 1.05, coat: 1.5 };
const many = (n, draw) => Array.from({ length: n }, (_, i) => draw(i, (k) => chance(i * k + k)));
function garden(m) {
  const f = M, near = m.level > 2, fine = m.level > 1, G = 3.72, worn = { tones: TAN.map((k) => k.color), sides: near ? [16, 10] : [8, 5] }; dryWall(m, f, WALL, 1, 5, near ? 0.3 : 0.7); dryWall(m, f, [[16.5, 13.4, 3.5, 4.8], [16.45, 10, 3.6, 4.75], [16.1, 4.2, 3.8, 4.85]], -1, 21, near ? 0.3 : 0.8);
  // the corner of the wall at the gateway: a worn boulder on top and an old gatepost
  if (fine) { boulder(m, f, 16.3, 13.3, 4.62, [1.1, 0.8, 0.36], 0.4, 3, worn); m.box(f, 16.72, 16.9, 13.35, 13.55, 3.4, 4.75, of('boards', 0xa29a8e), { back: true }); }
  hedgeAlong(m, f, [[3.7, 4.1], [7.35, 4.1]], G, { ...LEAF, high: 1.66, wide: 1.2 }); hedgeAlong(m, f, [[11.55, 4.3], [15.8, 4.5]], G, { ...LEAF, high: 1.5, wide: 1.5 });
  // the hedge over its wall of boulders beyond the gateway, on the road (P167)
  hedgeAlong(m, f, [[18.9, 13.5], [26.5, 14.1]], 4.05, { high: 1.9, wide: 1.6, leaf: 1.45, coat: 3, tint: [0x4c662a, 0x3c5422, 0x627c38, 0x7c9450], under: 0x2c3c1a }); if (fine) boulderWall(m, f, [[18.9, 14.1, 3.3, 4.3], [26.5, 14.7, 3.3, 4.35]], { looks: DARKER, side: 1, wide: 0.6, size: near ? 0.34 : 0.8, seed: 15, round: true });
  // the terrace: flags, low walls with a gap for the step, table and woven chairs under a parasol
  flags(m, f, [[7.6, 0.05], [12.0, 0.05], [12.0, 3.5], [7.6, 3.5]], 3.86, 5); for (const [l, s] of [[[[7.6, 3.55], [8.4, 3.55]], 3], [[[9.3, 3.55], [11.6, 3.6]], 7], [[[0.0, 1.0], [1.1, 1.0]], 11]]) fieldWall(m, f, l, 3.5, l[0][0] < 1 ? 4.15 : 4.28, s, 0.42); flags(m, f, [[1.2, 0.1], [2.15, 0.1], [2.15, 2.6], [1.2, 2.6]], 3.8, 8);
  if (m.level >= 1) { const c = 10.1, d = 1.85; teakTable(m, f, c, d, 2.3, 0.95, 3.87); openParasol(m, f, c, d, 3.87, 1.5); for (const [u, o, t] of [[-0.7, 0.9, 3.14], [0.05, 0.9, 3.14], [0.8, 0.9, 3.1], [-0.7, -0.9, 0], [0.05, -0.9, 0], [0.8, -0.9, 0], [-1.55, 0, -1.57], [1.5, 0, 1.57]]) tubChair(m, f, c + u, d + o, 3.87, t, 0.5); }
  const mats = many(64, (i, c) => { const a = c(3.3) * 6.283, r = Math.sqrt(c(7.1)), u = 5.3 + Math.cos(a) * r * 2.6, o = 6.5 + Math.sin(a) * r * 1.3; return [['silvermat', 'silvermat', 'silvermat', 'heathery', 'silvermat', 'goldmat', 'silvermat', 'silvermat'][i % 8], u, o, G - 0.02 + 0.22 * (1 - r), (i % 8 === 3 ? 0.32 : 0.55) + 0.3 * c(9.7), a]; });
  const pink = many(40, (i, c) => ['magentadaisies', 16.75 + 0.75 * c(3.1), 8.2 + 4.9 * c(5.3), 3.45 + 0.95 * (1 - c(3.1)), 0.45 + 0.25 * c(7), i]), lip = many(9, (i, c) => [['silvermat', 'rosettes', 'goldmat', 'greenaeonium'][i % 4], i < 7 ? 9.4 + i * 0.35 : 7.7 + (i - 7) * 0.4, 3.58, 4.26, 0.24 + 0.1 * c(3), i]);
  const line = (u) => (u < 4 ? 9.9 + u * 0.55 : 12.1 + (u - 4) * 0.1), edge = many(46, (i, c) => { const u = -1 + (17.2 * (i + 0.5)) / 46; return [['silverbush', 'silvermat', 'silverbush', 'straps', 'silvermat', 'leafy'][Math.floor(c(5.9) * 6)], u, line(u) - 0.25 - 1.5 * c(3.7), G - 0.12, 0.6 + 0.35 * c(2.3), i]; });
  const big = [['greenflax', 3.3, 5.3, G, 1.75, 0.4], ['greenflax', 3.8, 5.2, G, 1.55, 2.4], ['flax', 3.1, 5.6, G, 1.15, 4.1], ['laurel', -3.4, 3.4, G - 0.1, 0.8]]; set(m, f, fine ? [...mats, ...lip, ...pink, ...edge, ...big] : m.level < 0.5 ? big.slice(0, 2) : [...mats, ...edge].filter((_, i) => i % 4 === 0).concat(big));
  if (m.level < 1) return; const SAGE = { tones: [0x7f8d63, 0x718057, 0x8d9a70, 0x64734d], tip: 0x8a7a4c, droop: 0.55, leaves: 32, slim: 1.1 }; for (const [u, o, s] of [[-1.0, 3.7, 1.5], [-2.0, 4.6, 1.25], [-0.2, 2.8, 1.0]]) agave(m, f, u, o, G - 0.1, s, SAGE);
  if (fine) { boulder(m, f, 3.5, 7.3, 3.5, [0.8, 0.5, 0.62], 0.3, 7, worn); bicycle(m, f, 14.3, 14.3, 3.55, { way: -1, paint: PAINTS.white }); bicycle(m, f, 15.0, 14.55, 3.55, { way: -1, paint: gloss(0x63b5cf, 'blue'), lean: 0.2 }); bicycle(m, f, 20.0, 14.8, 3.6, { way: -1, paint: gloss(0x63b5cf, 'blue'), lean: 0.14 }); }
}

// A plain shed under one lean of felt.
function shed(m) {
  const f = S, W = 5.75, D = -3.35, low = 5.2, high = 7.1, wall = of('render', 0x9a948a), t = (o) => low + ((high - low) * -o) / -D; wallFace(m, f, { u0: 0, u1: W, y0: 4, top: [[0, low], [W, low]], look: wall }); wallRear(m, f, { u0: 0, u1: W, o: D, y0: 4, top: [[0, high], [W, high]], look: wall }); for (const [u, w] of [[0, -1], [W, 1]]) wallFlank(m, f, u, w, { o0: D, o1: 0, y0: 4, top: [[D, high], [0, low]], look: wall });
  const e = 0.14; for (const [d, n, k] of [[0.08, 1, of('slate', 0x4f5256)], [0, -1, of('boards', 0x3b3835)]]) m.flat(f, [[-e, D - e, t(D - e) + d], [W + e, D - e, t(D - e) + d], [W + e, e, t(e) + d], [-e, e, t(e) + d]], [0, n * 0.5, n], k); m.flat(f, [[-e, e, t(e) - 0.15], [W + e, e, t(e) - 0.15], [W + e, e, t(e) + 0.08], [-e, e, t(e) + 0.08]], [0, 1, 0], BLACK); const H = f.back(0, 0); m.flat(H, [[-W - e, -D + e, t(D - e) - 0.15], [e, -D + e, t(D - e) - 0.15], [e, -D + e, t(D - e) + 0.08], [-W - e, -D + e, t(D - e) + 0.08]], [0, 1, 0], BLACK); for (const [u, s] of [[-e, -1], [W + e, 1]]) m.flat(f, [[u, D - e, t(D - e) - 0.12], [u, e, t(e) - 0.12], [u, e, t(e) + 0.08], [u, D - e, t(D - e) + 0.08]], [s, 0, 0], BLACK);
}
const by = (...draw) => (mesh, level, b, Maker) => { const m = new Maker(mesh, level); for (const d of draw) d(m); };
export const COBBLERS = { 232603976: by(house, porch, wing, garden), 232604124: by(shed) };
