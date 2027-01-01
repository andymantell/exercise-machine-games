// The New Inn at New Grimsby, Tresco: the white house on the lane with a stone one before it and a stone wing to the yard, the long white block of rooms, and the garden room.
// Read from P1212 (the yard front), P1358 (the lane side, from the air), P706 (up the lane) and P95, P160 and P1285 (the backs), solved together with the laser survey (photo-tools/house).
// D: u along the house from the far end to the lane, o out to the yard, metres over mean sea. L: the long block's own line. V: the garden room, o out to the yard, u from its free end to the house.
// Judged: the backs under their eaves but for the gable P1285 shows, the long block's ground floor, the inside edge of the flat roofs. What stands in the yard: newinngarden.js.
import { carriageLamp, glazing, shiplap, timber } from '../kit.js';
import { bulbs, dome, louvredPot } from '../kit-inn.js';
import { Frame } from '../parts.js';
import { lichen } from '../recipes.js';
import { lettering } from './lettering.js';
import { barge, crest, face, flank, pot, rear, slope } from './abbeyfarm.js';
import { gloss, hexes, of, side } from './seagarden.js';
import { gap, light } from './ivyrose.js';
import { bow } from './silverstreet.js';
import { canopiesOf } from './newinngarden.js';

export const D = new Frame(-1088.352, -5286.858, 0.7932, 0.609), L = new Frame(-1087.703, -5286.961, 0.8007, 0.599), V = new Frame(-1084.292, -5251.717, 0.6387, -0.7694);
const WHITE = gloss(0xecedea), BLACK = gloss(0x24262a, 'black'), PALE = of('render', 0xe2e3e0), BOARD = gloss(0xe6e8e7), LEAD = of('concrete', 0x8b9095), FELT = of('concrete', 0x5b5f63), DULL = of('concrete', 0x77797b), OLDSTONE = of('coursed', 0x85796a), GOLDEN = of('concrete', 0x83683f), CLEAN = lichen({ ridge: 0.14, all: 0.02, seed: 4 }), SLATY = of('slate', 0x43454a), RED = of('render', 0x8a4030), STEEL = of('render', 0xb7babb), BLUE = gloss(0x93b6c9), TAR = gloss(0x2b2d30, 'black'), POST = 0x4a3a2c;
// Granite in rough courses, big squared blocks among thin ones, grey and tan with a few that are nearly pink, in old grey mortar.
const STONE = { tones: hexes([0x94887a, 0x877d74, 0x9c9081, 0x7f766e, 0x978573, 0x8b827a, 0xa29787, 0x847365, 0x968d84]), look: of('coursed', 0x8f857a), high: [0.17, 0.4], long: [0.22, 0.85], split: 0.42, rag: 0.032, rough: 0.013, joint: 0.006, mortar: of('concrete', 0x8b8279) };
const GREY = { slate: [0x5c646b, 0x535b62, 0x666e74, 0x586067], growth: [0x7d7a66, 0x8a8260, 0x6f7068, 0x93835a] }, BROWN = { slate: [0x5d554f, 0x544d49, 0x665d56, 0x4f4a48, 0x5f5a58], growth: [0x746450, 0x7d6c52, 0x6e655c, 0x857050] }, DARK = { slate: [0x4a4848, 0x424042, 0x53504e, 0x3d3c3f], growth: [0x8a7440, 0x9a7f42, 0x6f6650, 0xa3843f] }, NEW = { slate: [0x4b5159, 0x434950, 0x545a61, 0x3f454c], growth: [0x6a6e68, 0x73705f, 0x666a6b, 0x7c755c] };
const sash = (u0, u1, y0, y1, more) => ({ u0, u1, y0, y1, style: { split: [], grid: [2, 2] }, make: 'sash', paint: WHITE, frame: 0.065, deep: 0.16, sill: false, ajar: false, ledge: true, ...more });
const way = (k) => (o) => k.reduce((best, [a, p], i) => { if (!i) return best; const [b, q] = k[i - 1]; return o >= b - 1e-6 && o <= a + 1e-6 ? q + ((p - q) * (o - b)) / (a - b) : best; }, o < k[0][0] ? k[0][1] : k.at(-1)[1]);

// --- sections: [o or u, y] across each part, its roof's outer face
const W = way([[-3.25, 10.02], [0.21, 12.47], [2.61, 10.02]]), G = way([[2.9, 10.3], [4.88, 11.62], [7.47, 9.45]]), C = way([[32.94, 9.55], [35.84, 11.92], [38.39, 9.83]]), K = way([[33, 9.7], [35.7, 12.44], [38.6, 10.48]]);
const LANE = 45.16, FRONT = 44.41, YARD = 9.36, under = (S, o) => S(o) - 0.05, line = (S, a, b, mid) => [[a, under(S, a)], [mid, under(S, mid)], [b, under(S, b)]];
// A slope down from a ridge that runs out to the yard (along o, at u), towards `w`: o0..o1 may be sums of how far down it is, 0 to 1.
function crossSlope(m, f, u, w, top, foot, o0, o1, more) {
  const { g, s } = side(f, u, w), run = Math.hypot(foot[0] - top[0], foot[1] - top[1]), at = (e) => (v) => s * (typeof e === 'number' ? e : e(v / run)), [left, right] = s > 0 ? [at(o0), at(o1)] : [at(o1), at(o0)]; slope(m, g, { top, foot, left, right, gold: CLEAN, ...more }); return { g, s };
}
const all = (a, b) => ({ left: () => a, right: () => b });

// The white house on the lane.
function white(m, f) {
  const a = 33.71, t = LANE + 0.07; face(m, f, { u0: 43.6, u1: LANE, o: 2.5, y0: 5.3, top: [[43.6, under(W, 2.5)], [LANE, under(W, 2.5)]], look: PALE });
  flank(m, f, LANE, 1, { o0: -3.13, o1: 2.5, y0: 5.3, top: line(W, -3.13, 2.5, 0.21), look: PALE, holes: [sash(-2.1, -0.85, 9.2, 10.15), sash(0.35, 1.55, 9.2, 10.15), sash(-2.4, -1.4, 6.75, 7.65), sash(0.45, 1.65, 6.75, 7.65)] }); flank(m, f, a, -1, { o0: -3.13, o1: 2.5, y0: 8.2, top: line(W, -3.13, 2.5, 0.21), look: PALE });
  slope(m, f, { gold: CLEAN, top: [0.21, 12.47], foot: [2.61, 10.02], ...all(a - 0.06, t), kind: GREY, seed: 3, wide: 0.3, gauge: 0.21, trough: false }); slope(m, f, { gold: CLEAN, top: [0.21, 12.47], foot: [-3.25, 10.02], ...all(a - 0.06, t), kind: GREY, seed: 5, wide: 0.3, gauge: 0.21, trough: false }); crest(m, f, [a, 0.21, 12.51], [LANE, 0.21, 12.51], SLATY, 0.09);
  // its stacks: grey stone, gone gold on top, each with a red pot; a weather mast stands by the far one
  m.chimney(f, { u: 44.84, o: 0.21, y0: 11.9, y1: 13.34, l: 0.72, w: 0.62, look: OLDSTONE, cope: GOLDEN, pots: 0 }); pot(m, f, 44.84, 0.21, 13.34, { high: 0.42, look: RED, cowl: RED }); m.chimney(f, { u: 34.05, o: 0.21, y0: 11.9, y1: 13.2, l: 0.72, w: 0.66, look: OLDSTONE, cope: GOLDEN, pots: 0 }); pot(m, f, 34.05, 0.21, 13.2, { high: 0.5, look: RED });
  if (m.level < 2) return; for (const u of [44.84, 34.05]) m.box(f, u - 0.36, u + 0.36, -0.2, 0.62, 12.02, 12.24, LEAD, { back: true });
  m.mesh.bar(f.at(33.62, 0.3, 11.9), f.at(33.62, 0.3, 14.9), 0.022, STEEL, 5); m.mesh.bar(f.at(33.5, 0.3, 14.7), f.at(33.85, 0.3, 14.85), 0.03, WHITE, 5); m.box(f, 33.78, 33.9, 0.22, 0.38, 14.78, 14.94, WHITE, { back: true });
  const { g, s } = side(f, LANE, 1); m.mesh.bar(g.at(s * 2.25, 0, 10.0), g.at(s * 2.25, 0.16, 10.02), 0.012, BLACK, 4); m.box(g, s * 2.25 - 0.05, s * 2.25 + 0.05, 0.1, 0.2, 9.86, 9.99, BLACK, { back: true });
}

// The stone house before it, its front to the yard with the signboard on it, and the glazed room on its lane gable.
function stone(m, f) {
  const holes = [sash(38.5, 39.2, 9.05, 9.4, { style: 'one' }), sash(40.7, 41.45, 9.0, 9.4, { style: 'one' }), sash(42.3, 43.02, 6.75, 7.7)], O = 7.35;
  face(m, f, { u0: 38.04, u1: FRONT, o: O, y0: 5.3, top: [[38.04, under(G, O)], [FRONT, under(G, O)]], stone: STONE, holes, seed: 11 });
  flank(m, f, FRONT, 1, { o0: 2.5, o1: O, y0: 5.3, top: [[2.5, 10.25], ...line(G, 2.9, O, 4.88)], stone: STONE, holes: [sash(4.6, 5.7, 9.2, 10.15)], seed: 13 }); flank(m, f, 34.68, -1, { o0: 2.5, o1: 5, y0: 8.3, top: [[2.5, 10.25], [2.9, 10.25], [4.88, 11.57], [5, 11.5]], look: PALE });
  const e = FRONT + 0.06, run = Math.hypot(2.59, 2.17), old = { kind: BROWN, wide: 0.3, gauge: 0.2, gold: lichen({ ridge: 0.25, all: 0.05, seed: 6 }) }; slope(m, f, { top: [4.88, 11.62], foot: [7.47, 9.45], left: (v) => 36.1 + (2.35 * v) / run, right: () => e, ...old, seed: 15, eave: BLACK, trough: true }); slope(m, f, { top: [4.88, 11.62], foot: [2.9, 10.3], ...all(34.62, e), ...old, seed: 17, trough: false }); crest(m, f, [36.1, 4.88, 11.66], [FRONT, 4.88, 11.66], BLACK, 0.1);
  m.box(f, 34.6, FRONT + 0.02, 2.4, 3.0, 10.16, 10.27, LEAD, { back: true });
  // the white stack at its lane end, a stone slab on it and lead at its foot
  { const u0 = 43.72, u1 = 44.36, a = 4.55, b = 5.2; m.box(f, u0, u1, a, b, 11.1, 12.5, WHITE, { back: true }); m.box(f, u0 - 0.13, u1 + 0.13, a - 0.13, b + 0.13, 12.5, 12.61, DULL, { back: true, under: true }); m.box(f, u0 - 0.03, u1 + 0.03, a - 0.03, b + 0.03, 11.1, 11.68, LEAD, { back: true }); louvredPot(m, f, (u0 + u1) / 2, (a + b) / 2, 12.6, { high: 1.05 }); }
  // the glazed room: posts close together on a stone foot, its slates falling to the lane
  { const a = 2.55, b = 6.68, u1 = 45.37, { g, s } = crossSlope(m, f, FRONT, 1, [0, 8.9], [1.06, 7.94], a, b + 0.16, { kind: NEW, seed: 19, wide: 0.27, gauge: 0.19, trough: true }), q = (o) => s * o, d = u1 - FRONT;
    face(m, f, { u0: FRONT, u1, o: b, y0: 5.3, top: [[FRONT, 6.3], [u1, 6.3]], stone: STONE, seed: 21 }); flank(m, f, u1, 1, { o0: a, o1: b, y0: 5.3, top: 6.3, stone: STONE, seed: 23 }); m.box(f, FRONT, u1 + 0.05, a, b + 0.05, 6.28, 6.36, WHITE, { back: true, under: true });
    glazing(m, f, b, { u0: FRONT, u1, y0: 6.36, top: [[FRONT, 7.6], [u1, 7.6]], at: [(FRONT + u1) / 2], rails: [6.98], look: WHITE, w: 0.09 }); m.flat(f, [[FRONT, b + 0.01, 7.58], [u1 + 0.03, b + 0.01, 7.58], [u1 + 0.03, b + 0.01, 7.9], [FRONT, b + 0.01, 8.82]], [0, 1, 0], BOARD); if (m.level > 1) m.box(f, FRONT, u1 + 0.04, b, b + 0.06, 7.56, 7.63, WHITE, { under: true });
    const cuts = [3.35, 4.05, 4.6, 5.1, 5.6, 6.1].map(q).sort((x, y) => x - y); glazing(m, g, d, { u0: Math.min(q(a), q(b)), u1: Math.max(q(a), q(b)), y0: 6.36, top: [[Math.min(q(a), q(b)), 7.9], [Math.max(q(a), q(b)), 7.9]], at: m.level > 1 ? cuts : [], rails: [6.98, 7.62], look: WHITE, w: 0.09 }); if (m.level > 1) for (const c of cuts) m.box(g, c - 0.03, c + 0.03, d, d + 0.06, 6.36, 7.86, WHITE, { back: true });
    if (m.level > 1) { m.mesh.bar(f.at(u1 + 0.1, a + 0.12, 7.9), f.at(u1 + 0.1, a + 0.12, 5.95), 0.04, BLACK, 7); m.mesh.bar(f.at(u1 + 0.1, a + 0.12, 5.95), f.at(u1 + 0.28, a + 0.12, 5.9), 0.04, BLACK, 7); } }
  if (m.level < 1) return; m.pipe(f, 38.2, O, 8.55, 9.4, BLACK); signboard(m, f, O + 0.1);
  // a floodlight under the gutter, two swan lamps over the sign
  if (m.level > 1) { m.box(f, 44.08, 44.34, O + 0.04, O + 0.2, 9.26, 9.36, WHITE, { under: true, back: true }); m.box(f, 44.28, 44.42, O + 0.1, O + 0.3, 9.02, 9.3, WHITE, { under: true, back: true }); }
}

// "THE NEW INN": a blue board cut like a boat, hung from a red spar that ends in a turned point, its edges all gilt leaves.
function signboard(m, f, o) {
  const X = (x) => 41.83 + (x - 85) * 0.00323, Y = (y) => 9.07 - (y - 105) * 0.0033, P = (x, y, d = 0) => [X(x), o + d, Y(y)], SEA = gloss(0x1f67a3, 'blue'), GILT = of('render', 0xc19a45), OLDGILT = of('render', 0x9a7430), MAROON = gloss(0x7c2830, 'red'), rim = [[185, 192], [215, 160], [250, 124], [330, 114], [400, 128], [480, 150], [600, 160], [720, 150], [800, 132], [880, 112], [985, 108], [1000, 128], [965, 160], [880, 196], [720, 214], [500, 224], [330, 216], [250, 200]];
  const top = rim.slice(0, 12), low = [rim[0], ...rim.slice(12).reverse()], T = 0.05, across = (l, x) => { for (let i = 1; i < l.length; i++) if (x <= l[i][0]) { const [a, p] = l[i - 1], [b, q] = l[i]; return p + ((q - p) * (x - a)) / (b - a || 1); } return l.at(-1)[1]; }, cuts = m.level > 1 ? [185, 215, 250, 330, 400, 480, 600, 720, 800, 880, 965, 1000] : [185, 330, 600, 880, 1000];
  for (let i = 1; i < cuts.length; i++) { const a = cuts[i - 1], b = cuts[i], q = [[a, across(top, a)], [b, across(top, b)], [b, across(low, b)], [a, across(low, a)]].filter((p, k, l) => Math.hypot(p[0] - l[(k + 1) % 4][0], p[1] - l[(k + 1) % 4][1]) > 1); m.flat(f, q.map(([x, y]) => P(x, y, T)), [0, 1, 0], SEA); m.flat(f, q.map(([x, y]) => P(x, y, 0)), [0, -1, 0], MAROON); }
  const bar = (a, b, r, look, n = 5) => m.mesh.bar(f.at(...a), f.at(...b), r, look, n); bar(P(60, 104, 0), P(1020, 104, 0), 0.03, MAROON, m.level > 1 ? 8 : 4); if (m.level < 2) return;
  for (let i = 0; i < 6; i++) { const [x0, , z0] = f.at(...P(1030 + i * 14, 104)), [x1, , z1] = f.at(...P(1040 + i * 14, 104)); m.mesh.bar([x0, Y(104), z0], [x1, Y(104), z1], 0.032 - i * 0.003, MAROON, 7); } bar(P(1018, 104), P(1108, 104), 0.012, MAROON);
  const near = m.level > 2, run = (pts, r, look, d = T) => { for (let i = 1; i < pts.length; i++) bar(P(...pts[i - 1], d), P(...pts[i], d), typeof r === 'function' ? r(i / pts.length) : r, look, near ? 5 : 3); };
  // the red frame under the gilt: round the bow at the left, and along under the keel at the right
  run([[150, 104], [140, 140], [95, 180], [85, 205], [110, 228], [200, 230], [330, 226]], 0.022, MAROON, 0.02); run([[820, 218], [900, 204], [975, 168], [1010, 120]], 0.026, MAROON, 0.02);
  run(rim.slice(2, 12), 0.011, GILT); run(rim.slice(11), 0.012, GILT);
  // leaves: each a stem that swells and curls in on itself
  const curl = (x, y, size, turn, spin) => { const n = near ? 11 : 5, pts = Array.from({ length: n + 1 }, (_, i) => { const t = i / n, a = turn + spin * t * 5.2, k = size * (1 - 0.82 * t); return [x + Math.cos(a) * k, y + Math.sin(a) * k * 0.95]; }); run(pts, (t) => 0.007 + 0.011 * Math.sin(Math.PI * Math.min(1, t * 1.15)), GILT, T + 0.012); };
  const frond = (x0, y0, x1, y1, bend, r = 0.016) => { const n = near ? 8 : 3, pts = Array.from({ length: n + 1 }, (_, i) => { const t = i / n, b = Math.sin(Math.PI * t) * bend, l = Math.hypot(x1 - x0, y1 - y0); return [x0 + (x1 - x0) * t - ((y1 - y0) / l) * b, y0 + (y1 - y0) * t + ((x1 - x0) / l) * b]; }); run(pts, (t) => 0.005 + r * Math.sin(Math.PI * (0.12 + 0.8 * t)), GILT, T + 0.01); run(pts.map(([x, y]) => [x + 2, y + 5]), 0.005, OLDGILT, T + 0.018); };
  for (const q of [[110, 205, 24, 1, 1], [165, 213, 20, 2, -1], [212, 208, 17, 0, 1], [170, 128, 20, 3, 1], [268, 122, 15, 1, -1], [315, 206, 17, 1, 1], [372, 212, 10, 2, -1], [530, 214, 10, 0, 1], [562, 216, 9, 2, -1], [690, 210, 9, 1, 1], [880, 190, 10, 2, 1], [975, 118, 19, 2, 1], [990, 150, 13, 0, -1], [955, 100, 12, 3, 1]]) curl(...q);
  for (const q of [[105, 190, 185, 130, -14], [135, 195, 215, 140, -10], [160, 190, 250, 112, 12], [235, 105, 330, 100, -14], [320, 102, 410, 135, -12], [395, 122, 500, 152, -8], [410, 118, 470, 128, 10], [225, 205, 300, 216, 8], [330, 212, 420, 218, 7], [700, 152, 800, 128, 10], [780, 138, 855, 112, 9], [900, 176, 975, 145, 10], [930, 102, 1005, 122, -14], [850, 200, 920, 186, 6]]) frond(...q);
  // the blue strap that hangs it, edged with gold, and the boss behind it
  const strap = [[458, 98], [490, 128], [540, 148], [600, 155], [660, 146], [705, 128], [735, 96]]; for (const [d, r, k] of [[0, 0.03, SEA], [-9, 0.007, GILT], [9, 0.007, GILT]]) run(strap.map(([x, y]) => [x, y + d]), r, k, T + (d ? 0.03 : 0.005)); { const [x, y, z] = f.at(...P(590, 128, 0.02)), e = 0.042; m.mesh.bar([x - f.n[0] * 0.02, y, z - f.n[1] * 0.02], [x + f.n[0] * 0.02, y, z + f.n[1] * 0.02], e, STEEL, 12); }
  for (const x of [190, 672, 1000]) m.box(f, X(x) - 0.02, X(x) + 0.02, o - 0.04, o + 0.045, Y(116), Y(92), STEEL, { back: true, under: true });
  const INK = of('render', 0xeeeae0), put = { o: o + T + 0.006, look: INK }; lettering(m, f, 'the new inn', { ...put, mid: X(583), y: Y(199), high: 0.165, wide: X(806) - X(376) });
  run([[357, 158], [354, 148], [366, 146], [384, 151], [398, 150]], 0.006, INK, T + 0.006); run([[806, 176], [818, 184], [836, 185], [845, 178], [840, 171]], 0.006, INK, T + 0.006);
}

// The stone wing with its gable to the yard: a sash over a bow window under a slated hood; and the white porch beside it.
function wing(m, f) {
  const a = 33.12, b = 38.04, mid = 35.84, back = 4.9; face(m, f, { u0: a, u1: b, o: YARD, y0: 5.2, top: line(C, a, b, mid), stone: STONE, holes: [sash(35.5, 36.35, 9.0, 10.1, { head: true })], seed: 31 }); flank(m, f, b, 1, { o0: 7.3, o1: YARD, y0: 5.2, top: under(C, b), stone: STONE, seed: 33 }); flank(m, f, a, -1, { o0: back, o1: YARD, y0: 5.2, top: under(C, a), stone: STONE, seed: 35 });
  rear(m, f, { u0: a, u1: b, o: back, y0: 9.4, top: line(C, a, b, mid), look: SLATY });
  const out = YARD + 0.26, more = { kind: DARK, wide: 0.28, gauge: 0.2 }; crossSlope(m, f, mid, 1, [0, 11.92], [2.55, 9.83], back - 0.06, out, { ...more, seed: 37 }); crossSlope(m, f, mid, -1, [0, 11.92], [2.9, 9.55], back - 0.06, out, { ...more, seed: 39 }); crest(m, f, [mid, back, 11.96], [mid, out - 0.02, 11.96], BLACK, 0.085);
  barge(m, f, [[32.94, 9.57], [mid, 11.96], [38.39, 9.87]], out, m.level < 1 ? 0.3 : 0.27, WHITE); if (m.level > 1) for (const [p, q] of [[32.94, 9.3], [38.27, 9.6]]) m.box(f, p, p + 0.12, YARD, out, q, q + 0.16, WHITE, { under: true, back: true });
  // the bow window on a foot of stone, and its hood
  const h = { a: 34.45, b: 36.95, y0: 6.05, y1: 7.56, rise: 0.3 }, O = new Frame(f.at(0, YARD, 0)[0], f.at(0, YARD, 0)[2], ...f.t), c = (h.a + h.b) / 2, R = (2.5 * 2.5) / 8 / h.rise + h.rise / 2, half = Math.asin(1.25 / R), foot = (i, n) => { const t = -half + (2 * half * i) / n; return [c + (R - 0.02) * Math.sin(t), Math.max(0, (R - 0.02) * Math.cos(t) - R + h.rise)]; };
  bow(m, { seed: 5, bow: { style: { split: [], grid: [1, 3] }, make: 'casement', paint: WHITE } }, { f: O, ...h, hood: 0.06 }); if (m.level > 0.5) for (let i = 0, n = m.level > 2 ? 8 : 4; i < n; i++) { const [p, q] = foot(i, n), [r, s] = foot(i + 1, n); m.flat(O, [[p, q, 5.3], [r, s, 5.3], [r, s, 5.94], [p, q, 5.94]], [0, 1, 0], STONE.look); }
  { const u = 35.67, top = 8.85, low = 7.78, r = 1.62, o1 = YARD + 0.64, hood = { kind: NEW, wide: 0.24, gauge: 0.17, trough: false }; for (const w of [1, -1]) crossSlope(m, f, u, w, [0, top], [r, low], YARD, o1, { ...hood, seed: 41 + w }); m.flat(f, [[u - r + 0.1, o1 - 0.07, 7.58], [u + r - 0.1, o1 - 0.07, 7.58], [u + r - 0.1, o1 - 0.07, low + 0.04], [u, o1 - 0.07, top - 0.06], [u - r + 0.1, o1 - 0.07, low + 0.04]], [0, 1, 0], BOARD); m.flat(f, [[u - r + 0.1, YARD, 7.58], [u + r - 0.1, YARD, 7.58], [u + r - 0.1, o1 - 0.07, 7.58], [u - r + 0.1, o1 - 0.07, 7.58]], [0, 0, -1], BOARD);
    for (const s of [-1, 1]) m.flat(f, [[u + s * (r - 0.1), YARD, 7.58], [u + s * (r - 0.1), o1 - 0.07, 7.58], [u + s * (r - 0.1), o1 - 0.07, low + 0.03], [u + s * (r - 0.1), YARD, low + 0.03]], [s, 0, 0], BOARD); barge(m, f, [[u - r - 0.03, low], [u, top + 0.03], [u + r + 0.03, low]], o1 + 0.01, 0.17, WHITE); crest(m, f, [u, YARD, top + 0.03], [u, o1, top + 0.03], BLACK, 0.05); if (m.level > 1) for (const s of [-1, 1]) m.flat(f, [[u, YARD + 0.03, top + 0.16], [u + s * (r + 0.02), YARD + 0.03, low + 0.12], [u + s * (r + 0.02), YARD + 0.03, low + 0.01], [u, YARD + 0.03, top + 0.03]], [0, 1, 0.3], LEAD); }
  // the porch: white, two sashes, its door in the end
  const E = 41.65, P = way([[7.47, 8.59], [9.27, 7.57]]), F = 9.15; face(m, f, { u0: b, u1: E, o: F, y0: 5.2, top: [[b, under(P, F)], [E, under(P, F)]], look: PALE, holes: [sash(38.62, 39.5, 6.42, 7.38), sash(40.0, 40.9, 6.42, 7.38)] });
  const { g, s } = flank(m, f, E, 1, { o0: 7.35, o1: F, y0: 5.2, top: [[7.35, under(P, 7.47)], [F, under(P, F)]], look: PALE, holes: [{ u0: 7.52, u1: 8.34, y0: 5.74, y1: 7.5, style: 'door', leaf: 'glazed', paint: gloss(0x8a5a34, 'brown'), frame: WHITE, deep: 0.16, sill: false, step: false }] });
  slope(m, f, { top: [7.37, 8.64], foot: [9.27, 7.57], ...all(b, E + 0.07), kind: { slate: [0x55504b, 0x4b4743, 0x605a54, 0x444140], growth: [0x8f887a, 0x7f7a6c, 0xa39c8c, 0x77705c] }, seed: 43, wide: 0.18, gauge: 0.13 }); if (m.level < 1) return;
  m.pipe(f, b + 0.07, F, 5.6, 7.5, BLACK); m.pipe(f, b + 0.06, 7.3, 8.5, 9.9, BLACK); if (m.level < 2) return;
  const A = (o0, o1, d0, d1, y0, y1, look) => m.box(g, Math.min(s * o0, s * o1), Math.max(s * o0, s * o1), d0, d1, y0, y1, look, { under: true, back: true }); A(7.55, 8.3, 0, 0.05, 7.6, 7.84, timber(g, 0x80603f, 'u', 2)); A(8.55, 8.68, 0, 0.02, 6.75, 7.05, of('render', 0x3b2f2a)); A(8.78, 8.95, 0, 0.012, 6.62, 7.02, of('render', 0xd5dcd8)); A(7.4, 8.5, 0, 0.5, 5.6, 5.76, of('concrete', 0x8b8074));
}

// The low white wall at the back of the yard, and the flat roofs behind it.
function flats(m, f) {
  const O = 8, fine = m.level > 1, top = (u) => 8.18 + 0.03 * (u - 19), a = 24.2, x = 27.45, b = 33.1, felt = (u0, u1, o0, o1, y0, y1) => m.flat(f, [[u0, o0, y0], [u1, o0, y1], [u1, o1, y1], [u0, o1, y0]], [0, 0, 1], FELT);
  felt(12.2, 18.4, -1.1, 6.2, top(12.2) + 0.2, top(18.4) + 0.2); felt(18.4, x, -1.1, O + 0.1, top(18.4) + 0.2, top(x) + 0.2); felt(x, b, -1.1, O + 0.12, 8.8, 8.9); felt(18.4, 24.4, 7.9, 9.4, top(18.4) + 0.2, top(24.4) + 0.2);
  const door = { u0: 30.35, u1: 31.2, y0: 5.72, y1: 7.84, style: 'door', leaf: 'glazed', paint: gloss(0x5e3e2b, 'brown'), frame: WHITE, deep: 0.16, sill: false, step: false };
  face(m, f, { u0: a, u1: b, o: O, y0: 5.2, top: [[a, top(a) + 0.15], [x, top(x) + 0.15], [x + 0.01, 8.6], [b, 8.6]], look: PALE, holes: [{ ...sash(25.22, 26.62, 7.12, 8.0), style: { split: [0.36, 0.68] }, make: 'casement', deep: 0.05, ledge: false }, { ...sash(28.42, 29.55, 6.88, 8.38), ledge: false, style: { split: [], grid: [2, 3] } }, door] });
  m.box(f, a, x, O, O + 0.1, top(a) + 0.04, top(a) + 0.28, WHITE, { under: true }); m.box(f, x - 0.02, b, O, O + 0.14, 8.5, 8.84, WHITE, { under: true }); m.box(f, x - 0.04, b, O - 0.1, O + 0.17, 8.84, 8.92, FELT, { under: true });
  flank(m, f, 12.25, -1, { o0: -1, o1: 6.15, y0: 4.9, top: top(12.2) + 0.18, look: PALE }); face(m, f, { u0: 12.25, u1: 18.6, o: 6.15, y0: 4.9, top: [[12.25, top(12.25) + 0.18], [18.6, top(18.6) + 0.18]], look: PALE });
  for (const [p, q, r, s] of [[26.8, 28, -0.5, 0.4], [27, 28, 2.3, 2.7], [26.8, 28, 4, 5.3]]) dome(m, f, p, q, r, s, top(p) + 0.24);
  // behind the long block
  const back = (u0, u1, o0, o1, y, g = f) => { m.flat(g, [[u0, o0, y], [u1, o0, y], [u1, o1, y], [u0, o1, y]], [0, 0, 1], FELT); const H = m.level < 1 ? [] : Array.from({ length: Math.floor((u1 - u0) / 3.2) }, (_, i) => sash(u0 + 1.2 + i * 3.2, u0 + 2.2 + i * 3.2, y - 2.1, y - 0.9, { ledge: false })); rear(m, g, { u0, u1, o: o0, y0: 4.6, top: [[u0, y - 0.02], [u1, y - 0.02]], look: PALE, holes: H }); flank(m, g, u0, -1, { o0, o1, y0: 4.6, top: y - 0.02, look: PALE }); if (m.level > 0.5) m.box(g.back(0, 0), -u1, -u0, -o0, -o0 + 0.06, y - 0.2, y + 0.04, WHITE, { under: true }); }; back(19.5, 33.1, -14, -6.2, 8.95); back(8, 19, -12.9, -5.9, 8.2, L);
  if (!fine) return; m.box(f, a + 0.5, 30.2, O, O + 0.015, 5.3, 5.62, TAR); m.box(f, 31.35, b, O, O + 0.015, 5.3, 5.62, TAR); m.box(f, 28.25, 29.72, O, O + 0.1, 6.68, 6.82, PALE, { under: true }); m.box(f, 25.15, 26.7, O, O + 0.07, 7.02, 7.12, WHITE, { under: true }); m.box(f, 25.15, 26.7, O, O + 0.06, 8.0, 8.1, WHITE, { under: true }); m.box(f, 30.15, 31.4, O, O + 0.55, 5.5, 5.7, WHITE); m.box(f, 29.95, 31.5, O, O + 0.95, 5.4, 5.55, of('concrete', 0x82705f));
  // laths in a box over the door, and the lamp beside it
  for (let i = 0; i < 9; i++) { const y = 7.88 + i * 0.07, t = timber(f, [0x7d5b40, 0x6f5038, 0x8a6749][i % 3], 'u', i); m.box(f, 30.33, 31.38, O, O + 0.5, y, y + 0.045, t, { under: true, back: true }); } m.box(f, 30.38, 31.33, O, O + 0.44, 7.9, 8.48, of('boards', 0x33261d)); carriageLamp(m, f, 30.12, O, 8.22);
  for (const [p, q, y0, y1] of [[28.52, 28.94, 6.98, 7.3], [29.04, 29.45, 6.98, 7.32], [28.52, 28.94, 7.4, 7.72], [29.04, 29.45, 7.4, 7.72]]) m.box(f, p + 0.03, q - 0.03, O - 0.13, O - 0.1, y0, y1, of('render', 0xc9ccd0)); m.box(f, 29.66, 29.84, O, O + 0.015, 7.05, 7.3, of('render', 0xd4dbd6)); m.box(f, 29.66, 29.84, O, O + 0.02, 6.8, 7.0, of('render', 0x40332c));
  bulbs(m, f, [[25.1, O + 0.13, 7.6], [25.12, O + 0.13, 8.4], [27.4, O + 0.13, 8.45]], { every: 0.1, sag: 0.02, r: 0.012 });
}

// The range along the lane: a stone wall with few windows under a slope of slates, and behind that a flat roof with its flue and vents.
function range(m, f) {
  const a = -10.3, b = -3.1, u1 = 45.05; flank(m, f, u1, 1, { o0: a, o1: b, y0: 5.3, top: 9.86, stone: STONE, seed: 51, holes: [sash(-9.65, -9.1, 9.3, 9.8, { style: 'one' }), sash(-5.85, -4.9, 9.0, 9.82, { style: { split: [0.5] }, make: 'casement' }), sash(-5.9, -4.75, 6.7, 7.5, { style: { split: [0.5] }, make: 'casement' })].sort((p, q) => p.u0 - q.u0) });
  crossSlope(m, f, 43, 1, [0, 11.3], [2.17, 9.84], a - 0.06, b, { kind: NEW, seed: 53, wide: 0.3, gauge: 0.21 }); m.flat(f, [[43, a, 10.8], [43, b + 1.2, 10.8], [43, b + 1.2, 11.33], [43, a, 11.33]], [-1, 0, 0], LEAD); m.flat(f, [[37.6, a, 10.82], [43, a, 10.82], [43, -1.9, 10.82], [37.6, -1.9, 10.82]], [0, 0, 1], of('concrete', 0x82888e));
  rear(m, f, { u0: 38.3, u1, o: a, y0: 5.3, top: [[38.3, 10.8], [42.95, 10.8], [43, 11.25], [u1, 9.84]], look: PALE, holes: [] }); if (m.level < 1) return;
  m.mesh.bar(f.at(39.0, -1.9, 10.8), f.at(39.0, -1.9, 12.1), 0.11, STEEL, m.level > 1 ? 10 : 5); m.mesh.bar(f.at(39.0, -1.9, 12.1), f.at(39.0, -1.9, 12.4), 0.17, STEEL, m.level > 1 ? 10 : 5); dome(m, f, 39.0, 39.7, -4.6, -4.0, 10.82, { rise: 0.08 }); dome(m, f, 39.1, 39.9, -7.3, -6.6, 10.82, { rise: 0.08 }); m.box(f, 38.7, 39.1, -6.1, -5.6, 10.8, 11.12, STEEL, { back: true });
}

// The block across the far end, and the long white one of rooms that runs from it: one roof turns the corner between them.
function rooms(m, f) {
  const o0 = -14, blue = [[4.45, 5.25], [6.2, 6.85], [7.9, 8.5], [9.95, 10.6], [12.5, 13.3], [14.05, 14.9], [16.75, 17.65], [18.3, 19.25], [21.4, 22.3], [23.0, 23.9], [25.9, 26.8], [27.5, 28.4]].map(([a, b]) => gap(a, b, 9.05, 10.25)), T = 10.42;
  face(m, L, { u0: 3.86, u1: 33.6, o: -0.95, y0: 4.4, top: [[3.86, T], [33.6, T]], look: PALE, holes: blue }); for (const h of blue) light(m, L, h, -0.95, BLUE); m.pipe(L, 12.05, -0.95, 8.3, 10.3, BLACK);
  flank(m, L, 3.86, -1, { o0: -6.05, o1: -0.95, y0: 4.4, top: [[-6.05, 10.42], [-3.41, 12.37], [-0.95, 10.55]], look: PALE }); { const H = [[8, 8.8], [14, 14.8], [20, 21], [26, 26.9]].map(([p, q]) => sash(p, q, 9.3, 10.1, { ledge: false })); rear(m, L, { u0: 3.86, u1: 33, o: -6.05, y0: 4.4, top: [[3.86, T], [33, T]], look: PALE, holes: H }); }
  const run = Math.hypot(2.62, 1.94), s = { gold: CLEAN, kind: GREY, wide: 0.3, gauge: 0.22 }; slope(m, L, { top: [-3.41, 12.42], foot: [-0.79, 10.48], left: () => 3.72, right: (v) => 35.08 + (2.9 * v) / run, ...s, seed: 61 }); slope(m, L, { top: [-3.41, 12.42], foot: [-6.22, 10.38], ...all(3.72, 34.4), ...s, seed: 63 }); crest(m, L, [3.72, -3.41, 12.46], [35.08, -3.41, 12.46], of('concrete', 0x6a5f58), 0.09);
  m.chimney(L, { u: 4.35, o: -3.41, y0: 11.9, y1: 13.15, l: 0.75, w: 0.6, look: WHITE, pots: 0 }); pot(m, L, 4.35, -3.41, 13.15, { high: 0.35, look: RED });
  crossSlope(m, f, 35.7, 1, [0, 12.42], [2.9, 10.48], o0 - 0.1, (t) => -3.41 + 2.62 * t, { ...s, kind: NEW, seed: 65, trough: false }); crossSlope(m, f, 35.7, -1, [0, 12.42], [2.72, 9.68], o0 - 0.1, -3.41, { ...s, seed: 67, trough: false }); crest(m, f, [35.7, o0, 12.46], [35.7, -3.41, 12.46], of('concrete', 0x6a5f58), 0.09); crest(m, f, [35.7, -3.41, 12.46], [38.5, -0.85, 10.56], of('concrete', 0x6a5f58), 0.07);
  flank(m, f, 38.45, 1, { o0, o1: -10.2, y0: 5.2, top: 10.52, look: PALE }); flank(m, f, 33.1, -1, { o0, o1: -6.2, y0: 5, top: 9.7, look: PALE });
  const H = [[33.75, 34.45], [35.3, 36.1], [36.95, 37.65]].map(([p, q]) => sash(p, q, 9.3, 10.35, { ledge: false, deep: 0.05 })), line2 = [[33.1, 9.75], [35.7, 12.37], [38.45, 10.52]], B = rear(m, f, { u0: 33.1, u1: 38.45, o: o0, y0: 8.3, top: line2, look: of('boards', 0x4a4440), holes: H }); rear(m, f, { u0: 33.1, u1: 38.45, o: o0, y0: 5, top: [[33.1, 8.3], [38.45, 8.3]], look: PALE });
  if (m.level > 2) shiplap(m, B, { o: -o0, y0: 8.3, y1: 12.3, span: (y) => { const e = (a, b) => (y <= a[1] ? a[0] : a[0] + ((b[0] - a[0]) * (y - a[1])) / (b[1] - a[1])); return [-e(line2[2], line2[1]) + 0.01, -e(line2[0], line2[1]) - 0.01]; }, holes: H.map((h) => ({ ...h, u0: -h.u1, u1: -h.u0 })) }, gloss(0x4f4843, 'brown'), { high: 0.16, thick: 0.018 });
}

// The garden room: slates hipped at the free end over a front of dark posts and glass, bulbs all along its eave.
function gardenRoom(m, f) {
  const R = [-3.04, 9.1], near = m.level > 1, B = -5.75, A = 0.02, Z = 17.7, run = Math.hypot(3.04, 1.65), s = { gold: CLEAN, kind: NEW, wide: 0.3, gauge: 0.2 }, hip = (v) => 2.15 - (2.4 * v) / run;
  slope(m, f, { top: R, foot: [0, 7.45], left: hip, right: () => Z + 0.6, ...s, seed: 71 }); slope(m, f, { top: R, foot: [-6.08, 7.45], left: hip, right: () => Z + 0.3, ...s, seed: 73 }); crossSlope(m, f, 2.15, -1, [0, 9.1], [2.4, 7.45], (t) => -3.04 - 3.04 * t, (t) => -3.04 + 3.04 * t, { ...s, seed: 75 });
  const TILE = of('concrete', 0x6b4f43); crest(m, f, [2.15, R[0], 9.15], [Z + 0.3, R[0], 9.15], TILE, 0.09); for (const o of [0, -6.08]) crest(m, f, [2.15, R[0], 9.14], [-0.2, o, 7.5], TILE, 0.07);
  flank(m, f, A, -1, { o0: B, o1: -0.3, y0: 4.9, top: 7.42, look: PALE }); rear(m, f, { u0: A, u1: 18, o: B, y0: 4.9, top: [[A, 7.42], [18, 7.42]], look: PALE, holes: [] }); face(m, f, { u0: A, u1: 0.85, o: -0.3, y0: 5.1, top: [[A, 7.42], [0.85, 7.42]], look: PALE }); m.box(f, A, 0.85, -0.5, -0.3, 5.1, 7.4, PALE);
  const posts = [2.55, 4.3, 6.1, 7.85, 9.6, 11.3, 13], OAK = gloss(0x4a382b, 'brown'), floor = 5.5; glazing(m, f, -0.42, { u0: 0.85, u1: Z, y0: 6.3, top: [[0.85, 7.3], [Z, 7.3]], at: near ? [...posts, 14.1, 15.1, 16.4] : [], look: OAK, w: 0.07 });
  m.flat(f, [[0.85, -0.38, 5.1], [14.1, -0.38, 5.1], [14.1, -0.38, 6.3], [0.85, -0.38, 6.3]], [0, 1, 0], of('boards', 0x5a4535)); m.flat(f, [[15.1, -0.38, 5.1], [Z, -0.38, 5.1], [Z, -0.38, 6.3], [15.1, -0.38, 6.3]], [0, 1, 0], of('boards', 0x5a4535)); m.flat(f, [[0.85, -0.37, 7.25], [Z, -0.37, 7.25], [Z, -0.37, 7.45], [0.85, -0.37, 7.45]], [0, 1, 0], OAK);
  m.window(f, -0.36, { u0: 14.14, u1: 15.06, y0: floor, y1: 7.26, style: 'door', leaf: 'glazed', paint: OAK, frame: OAK, step: false });
  const wide = m.level < 1 ? 0.13 : 0.075; for (const u of m.level < 1 ? [posts[1], posts[4]] : posts) m.box(f, u - wide, u + wide, -0.32, -0.32 + 2 * wide, 5.2, 7.36, timber(f, POST, 'y', u), { back: true }); if (!near) return;
  m.box(f, 0.85, Z, -0.34, -0.18, 7.24, 7.4, timber(f, POST, 'u', 3), { under: true, back: true }); for (const y of [5.75, 6.26]) m.box(f, 0.85, 14.1, -0.36, -0.29, y, y + 0.07, timber(f, POST, 'u', y), { under: true, back: true });
  m.mesh.bar(f.at(9, -6.5, 5.2), f.at(9, -6.5, 9.9), 0.09, BLACK, 9); m.mesh.bar(f.at(9, -6.5, 9.9), f.at(9, -6.5, 10.15), 0.14, BLACK, 9); const e = []; for (let u = 0.1; u < Z; u += 1.75) e.push([u, 0.16, 7.4]); e.push([Z, 0.16, 7.4]); bulbs(m, f, e, { every: 0.16, sag: 0.05, r: 0.017 });
}

export const NEW_INN = {
  232603880: (mesh, level, b, Maker) => { const m = new Maker(mesh, level); white(m, D); stone(m, D); wing(m, D); flats(m, D); range(m, D); rooms(m, D); gardenRoom(m, V); },
  ...canopiesOf,
};
