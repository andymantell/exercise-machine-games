// Abbey Farm at New Grimsby, Tresco: the farmhouse with its barn (Dairy Flat), the Sail Loft, and The Old Mill with its round granite stack; and the grey shed west of the house.
// Read from P1240 (the house from the air), P1241, P1289 and P1270 (the Sail Loft), P1269 and P1307 (the mill and its terrace), P1252, P1278 and P1292 (all of it from the east), solved together with the laser survey.
// A frame for each: u along the front from its left end, o out from it, metres over mean sea. The survey's ground stands a hand higher than the photographs' own: UP lifts every height read from them.
// Judged: the walls round the yard behind the house, the house's back, the west sides of the barn and the low buildings, the shed's far end. The scaffolding on the mill in P1278 is left out.
import { brickStack, gutter, pipe, shiplap, timber } from '../kit.js';
import { Frame } from '../parts.js';
import { granite, lichen, slated } from '../recipes.js';
import { gloss, hexes, of, side } from './seagarden.js';
import { halfHip } from './parade.js';
import { lettering } from './lettering.js';
import { aroundFarm, aroundMill, aroundLoft } from './abbeyfarmgarden.js';

const UP = 0.15;
export const FARM = new Frame(-1056.88, -4862.81, 0.9871, 0.1598), LOFT = new Frame(-1035.514, -4881.308, 0.5122, -0.8589), MILL = new Frame(-1049.079, -4886.671, 0.5362, -0.8441), BARN = new Frame(-1038.628, -4870.79, 0.5055, -0.8628);
const WHITE = gloss(0xe9eae6), GREEN = gloss(0x5a7f60, 'green'), BLACK = gloss(0x24262a, 'black'), STEEL = of('render', 0xb9bdc0), LEAD = of('concrete', 0x8f959a), SILL = of('slate', 0x5d5a54), LINTEL = of('concrete', 0x9a9185), PEBBLE = of('render', 0xaaa49a), FELT = of('concrete', 0x5c5e60), GOLD = of('concrete', 0x9a7434), CREST = of('concrete', 0x82644a), SOFFIT = of('boards', 0x35332f), POT = of('render', 0x7f4c3a), DUSK = of('render', 0x6d625b);
const PINK = hexes([0x938a80, 0x837b73, 0xa1998f, 0x93847a, 0x766f68, 0x897c70, 0xaaa297, 0x827166, 0x8e887f]), GREY = hexes([0x857e76, 0x756f68, 0x959086, 0x7d746a, 0x69645e, 0x9a9287, 0x827566]);
const LIME = of('concrete', 0x988d80), DULL = of('concrete', 0x857c71);
const HOUSE = { tones: PINK, look: of('coursed', 0x9d9083), high: [0.13, 0.27], long: [0.16, 0.54], split: 0.6, rag: 0.034, rough: 0.012, joint: 0.006, mortar: LIME }, BIG = { tones: GREY, look: of('coursed', 0x8d857a), high: [0.26, 0.46], long: [0.3, 0.95], split: 0.3, joint: 0.005, rough: 0.014, rag: 0.03, vary: 0.16, mortar: DULL }, OLD = { tones: PINK, look: of('coursed', 0x948879), high: [0.14, 0.36], long: [0.18, 0.66], split: 0.65, rag: 0.04, rough: 0.012, joint: 0.007, mortar: LIME };
const BRICKS = { bricks: [0x7c4a3c, 0x8a5545, 0x6e4035, 0x966150, 0x805042].map((h) => of('concrete', h)), mortar: of('concrete', 0xa89684), pots: 0, foot: 0.5, footing: LEAD };
const ASH = { slate: [0x5e6267, 0x54595f, 0x696e72, 0x595e63], growth: [0x8d7a45, 0x9b7b38, 0x83754c, 0xa58438] }, LOFTY = { slate: [0x66625c, 0x716c64, 0x5b5852, 0x77726a], growth: [0x9b7a3c, 0xa8803a, 0x8c7341, 0xb08a42] }, MILLS = { slate: [0x6b6761, 0x757069, 0x5f5c57, 0x7c776f], growth: [0xa87a2e, 0xb5862f, 0x9a7331, 0xc09238] }, DARK = { slate: [0x46474a, 0x3d3f43, 0x505155, 0x45413d], growth: [0x7d6f45, 0x8c7a3e] };

// What goes in a wall, its heights as read.
const hole = (u0, u1, y0, y1, more) => ({ u0, u1, y0: y0 + UP, y1: y1 + UP, paint: WHITE, frame: 0.07, sill: false, ajar: false, ...more });
const sash = (u0, u1, y0, y1, more) => hole(u0, u1, y0, y1, { style: { split: [], grid: [2, 2] }, make: 'sash', deep: 0.17, ledge: true, head: true, ...more });
const casement = (u0, u1, y0, y1, split = [], more) => hole(u0, u1, y0, y1, { style: { split, grid: [2, 3] }, make: 'casement', deep: 0.16, ledge: true, head: true, ...more });
const glazed = (u0, u1, y0, y1, split = [0.5], grid = [1, 4]) => hole(u0, u1, y0, y1, { style: { split, grid }, make: 'casement', deep: 0.18, head: true, frame: 0.09 });
const door = (u0, u1, y0, y1, more) => hole(u0, u1, y0, y1, { style: 'door', leaf: 'half', frame: WHITE, plain: true, deep: 0.12, step: false, ...more });
const flip = (s, l) => l.map((h) => ({ ...h, u0: Math.min(s * h.u0, s * h.u1), u1: Math.max(s * h.u0, s * h.u1) })).sort((p, q) => p.u0 - q.u0);
const ledges = (m, g, holes, o, stone) => { if (m.level > 1) for (const h of holes) { if (h.ledge) m.box(g, h.u0 - 0.07, h.u1 + 0.07, o - 0.1, o + 0.06, h.y0 - 0.07, h.y0, SILL, { under: true }); if (h.head && stone) m.box(g, h.u0 - 0.16, h.u1 + 0.16, o - 0.05, o + 0.014, h.y1, h.y1 + 0.2, LINTEL, { under: true }); } };

// A wall in a frame, of granite or one finish; `top` is [[u, y], ...] from left to right.
function face(m, f, { u0, u1, o = 0, y0, top, holes = [], stone, look, seed = 1 }) {
  const w = { u0, u1, o, y0, top, holes }; if (stone && m.level > 1) granite(m, f, w, 'coursed', { ...stone, seed }); else m.wall(f, { ...w, look: stone ? stone.look : look }); ledges(m, f, holes, o, stone);
}
// The same for one that runs outward from o0 to o1 along u, seen from its `way` side; top and holes give their places in o.
function flank(m, f, u, way, { o0, o1, y0, top, holes = [], ...more }) {
  const { g, s } = side(f, u, way), line = typeof top === 'number' ? [[o0, top], [o1, top]] : top, H = flip(s, holes); face(m, g, { u0: Math.min(s * o0, s * o1), u1: Math.max(s * o0, s * o1), y0, top: line.map(([o, y]) => [s * o, y]).sort((p, q) => p[0] - q[0]), holes: H, ...more }); return { g, s, holes: H };
}
// The wall behind: u0, u1, o and its holes as seen from the front's own frame.
function rear(m, f, { u0, u1, o, top, holes = [], ...more }) { const W = f.back(0, 0), H = flip(-1, holes); face(m, W, { u0: -u1, u1: -u0, o: -o, top: top.map(([u, y]) => [-u, y]).sort((p, q) => p[0] - q[0]), holes: H, ...more }); return W; }

// A slope of slates between lines `left` and `right` (u by how far down it is), with the boards under it; knees: how far down its sides bend.
function slope(m, f, { top, foot, left, right, knees = [], gold, kind = ASH, seed = 1, wide = 0.27, gauge = 0.2, eave = BLACK, trough = true, lip = 0.13 }) {
  const run = Math.hypot(foot[0] - top[0], foot[1] - top[1]), way = Math.sign(foot[0] - top[0]), at = (v, d = 0) => [top[0] + ((foot[0] - top[0]) * v) / run, top[1] + ((foot[1] - top[1]) * v) / run - d], n = [0, (way * (top[1] - foot[1])) / run, Math.abs(foot[0] - top[0]) / run], cuts = [0, ...knees, run];
  const ring = (d) => { const p = [...cuts.map((v) => [left(v), ...at(v, d)]), ...[...cuts].reverse().map((v) => [right(v), ...at(v, d)])]; return p.filter((a, i) => { const b = p[(i + 1) % p.length]; return Math.hypot(a[0] - b[0], a[1] - b[1]) > 0.01; }); };
  const grown = gold ?? lichen({ ridge: 0.5, all: 0.08, seed }); if (m.level > 1) slated(m, f, { left, right, top, foot, wide, gauge, ...kind, grown, seed }); else m.flat(f, ring(-0.03), n, { ...of('slate', kind.slate[0]), color: of('slate', kind.slate[0]).color.map((c, i) => c * 0.75 + of('slate', kind.growth[1]).color[i] * 0.25), whole: true });
  m.flat(f, ring(0.05), n.map((v) => -v), SOFFIT); const a = left(run), b = right(run); m.flat(f, [[a, foot[0], foot[1] - lip], [b, foot[0], foot[1] - lip], [b, foot[0], foot[1] + 0.03], [a, foot[0], foot[1] + 0.03]], [0, way, 0], eave);
  if (m.level > 2 && trough) gutter(m, f, a, b, foot[0], foot[1] - 0.03, BLACK, way);
}
// Tiles along a ridge or a hip, between two places.
const crest = (m, f, a, b, look = CREST, r = 0.1) => { if (m.level > 1) m.mesh.bar(f.at(...a), f.at(...b), r, look, m.level > 2 ? 8 : 4); };
// A bargeboard: the line of the roof's edge on a gable, [[u, y], ...], its face o out.
function barge(m, g, line, o, deep, look) { for (let i = 1; i < line.length; i++) { const [a, p] = line[i - 1], [b, q] = line[i]; m.flat(g, [[a, o, p], [b, o, q], [b, o, q - deep], [a, o, p - deep]], [0, 1, 0], look); m.flat(g, [[a, o, p - deep], [b, o, q - deep], [b, o - 0.16, q - deep], [a, o - 0.16, p - deep]], [0, 0, -1], look); } }
// A pot on a stack: a plain red one, with or without a cowl on top.
function pot(m, f, u, o, y, { high = 0.55, look = POT, cowl } = {}) {
  const [x, , z] = f.at(u, o, 0), n = m.level > 2 ? 12 : 6, k = y + high; if (m.level < 0.6) return; m.mesh.lathe({ x, z, sides: n, rings: [[0.13, y - 0.03], [0.12, y + 0.05], [0.105, k - 0.08], [0.13, k - 0.06], [0.13, k], [0.05, k + 0.01]], ...look });
  if (cowl && m.level > 1) m.mesh.lathe({ x, z, sides: n, rings: [[0.09, k], [0.09, k + 0.12], [0.16, k + 0.14], [0.15, k + 0.3], [0.02, k + 0.36]], ...cowl });
}
// Level boards, or upright ones, painted: a flat wall with shadow lines close to.
const level = (m, g, o, u0, u1, y0, y1, look, holes = [], top) => { m.wall(g, { u0, u1, o, y0, top: top ?? [[u0, y1], [u1, y1]], look: { ...of('boards', 0), color: look.color }, holes }); if (m.level > 2) shiplap(m, g, { o, y0, y1, span: top ? (y) => { const at = (k) => { for (let i = 1; i < top.length; i++) { const [a, p] = top[k > 0 ? i - 1 : top.length - i], [b, q] = top[k > 0 ? i : top.length - i - 1]; if (Math.max(p, q) > y && p !== q) return p >= y ? a : a + ((b - a) * (y - p)) / (q - p); if (p >= y) return a; } return (u0 + u1) / 2; }; return [at(1) + 0.01, at(-1) - 0.01]; } : () => [u0, u1], holes }, look, { high: 0.15, thick: 0.018 }); };

// --- The farmhouse
const FT = 5.8; // walls go down to here
const KEEP = -6.4; // the main block's back
function farmhouse(m) {
  const f = FARM, fine = m.level > 1, near = m.level > 2;
  // the main block, hips over its gables
  { const R = 13.645 + UP, O = -3.143, E = [0.14, 11.35 + UP], B = [-6.43, 11.35 + UP], k = (R - E[1]) / (E[0] - O), H = 12.0 + UP, INN = 2.12, w = 6.5, run = Math.hypot(E[0] - O, R - E[1]), knee = ((R - H) / (R - E[1])) * run, y = (o) => R - k * Math.abs(o - O) - 0.05, lip = O + (R - H) / k, left = (v) => (v < knee ? INN * (1 - v / knee) : 0) - 0.06, right = (v) => w + 0.06 - (v < knee ? INN * (1 - v / knee) : 0);
    face(m, f, { u0: 0, u1: w, y0: FT, top: [[0, y(0)], [w, y(0)]], stone: HOUSE, seed: 3, holes: [sash(1.32, 2.4, 9.68, 11.0), sash(4.78, 5.5, 9.78, 11.0), sash(1.3, 2.4, 7.0, 8.45), sash(4.86, 5.5, 7.1, 8.4)] });
    rear(m, f, { u0: 0, u1: w, o: KEEP + 0.11, y0: FT, top: [[0, y(-6.29)], [w, y(-6.29)]], stone: HOUSE, seed: 5, holes: [sash(3.0, 3.8, 9.75, 10.95), sash(3.0, 3.8, 7.1, 8.4)] });
    const T = [[-6.29, y(-6.29)], [2 * O - lip, H - 0.05], [lip, H - 0.05], [0, y(0)]]; flank(m, f, 0, -1, { o0: -6.29, o1: 0, y0: FT, top: T, stone: HOUSE, seed: 7 }); flank(m, f, w, 1, { o0: -6.29, o1: 0, y0: 8.6, top: T, stone: HOUSE, seed: 9 });
    for (const [i, foot] of [E, B].entries()) slope(m, f, { top: [O, R], foot, left, right, knees: [knee - 0.001], seed: 11 + i, gold: lichen({ ridge: 0.75, all: 0.07, right: i ? 0.2 : 0.3, long: w, seed: 3 }) });
    for (const [u, way] of [[0, -1], [w, 1]]) { const { g, s } = side(f, u, way); halfHip(m, g, [Math.min(s * lip, s * (2 * O - lip)), Math.max(s * lip, s * (2 * O - lip))], s * O, H, INN, R, { ...ASH, wide: 0.27, gauge: 0.2, grown: lichen({ ridge: 0.8, all: way > 0 ? 0.42 : 0.25, seed: 5 }), seed: 17 }); if (near) gutter(m, g, Math.min(s * lip, s * (2 * O - lip)), Math.max(s * lip, s * (2 * O - lip)), 0.05, H - 0.04, BLACK); }
    crest(m, f, [INN, O, R + 0.05], [w - INN, O, R + 0.05], GOLD); for (const o of [lip, 2 * O - lip]) { crest(m, f, [INN, O, R + 0.04], [-0.05, o, H + 0.04], GOLD, 0.085); crest(m, f, [w - INN, O, R + 0.04], [w + 0.05, o, H + 0.04], GOLD, 0.085); }
    if (fine) { m.pipe(f, 0.12, 0, FT + 0.4, E[1] - 0.1, BLACK); m.pipe(f, 5.93, 0, 10.4, E[1] - 0.1, WHITE); const { g, s } = side(f, 0, -1); m.pipe(g, s * -0.15, 0, FT + 0.4, y(0), BLACK); }
    if (fine) { m.box(f, 0.72, 1.22, 0, 0.02, 7.68, 7.82, of('slate', 0x33373c), { under: true }); if (near) lettering(m, f, 'farmhouse', { mid: 0.97, o: 0.0225, y: 7.725, high: 0.055, wide: 0.42, look: of('render', 0xe6e6e1) }); }
    brickStack(m, f, { u: 0.35, o: -4.45, y0: 11.9, y1: 13.95 + UP, w: 0.6, l: 1.15, seed: 4, ...BRICKS }); for (const o of [-4.75, -4.15]) pot(m, f, 0.35, o, 14.05 + UP, { high: 0.6, cowl: o > -4.5 ? null : POT }); }

  // the wing beside it, its roof lapping before the main block's
  { const R = 11.85 + UP, O = -1.929, A = 6.02, Z = 13.0, E = [0.42, 10.25 + UP], B = [-4.66, 10.02 + UP], y = (o) => (o > O ? R - ((R - E[1]) * (o - O)) / (E[0] - O) : R - ((R - B[1]) * (O - o)) / (O - B[0])) - 0.05, W = 0.3;
    face(m, f, { u0: A, u1: Z, o: W, y0: FT, top: [[A, y(W)], [Z, y(W)]], stone: HOUSE, seed: 13, holes: [sash(7.2, 8.2, 8.95, 10.05), sash(10.35, 11.4, 8.75, 9.98), sash(7.1, 7.95, 6.45, 7.8), sash(10.4, 11.4, 6.4, 7.75)] }); m.flat(f, [[A, 0, FT], [A, W, FT], [A, W, y(W)], [A, 0, y(0)]], [-1, 0, 0], HOUSE.look);
    const { g, s } = flank(m, f, Z, 1, { o0: -4.55, o1: W, y0: FT, top: [[-4.55, y(-4.55)], [O, y(O)], [W, y(W)]], stone: HOUSE, seed: 15, holes: [sash(-2.4, -1.6, 9.2, 10.1), sash(-2.5, -1.6, 6.8, 8.1)] });
    for (const [i, foot] of [E, B].entries()) slope(m, f, { top: [O, R], foot, left: () => A, right: () => Z + 0.17, seed: 21 + i, eave: WHITE, gold: lichen({ ridge: 0.5, all: 0.03, seed: 7 }) }); crest(m, f, [A, O, R + 0.05], [Z + 0.17, O, R + 0.05], CREST);
    barge(m, g, [[s * E[0], E[1]], [s * O, R], [s * B[0], B[1]]], 0.17, 0.24, WHITE); if (fine) for (const u of [6.15, 12.88]) { m.pipe(f, u, W, FT + 0.4, E[1] - 0.12, BLACK); }
    brickStack(m, f, { u: 9.32, o: 0.05, y0: 10.2, y1: 11.72 + UP, w: 0.62, l: 0.5, seed: 8, ...BRICKS }); m.box(f, 8.98, 9.66, -0.3, 0.4, 11.72 + UP, 11.84 + UP, GOLD, { back: true, under: true }); pot(m, f, 9.32, 0.05, 11.84 + UP, { high: 0.12, look: BLACK, cowl: BLACK }); }

  // the wing behind, gable to the north, its stack on the end
  { const R = 11.91 + UP, C = 8.43, D = -9.63, a = f.across(C, 0, 1), k = (11.91 - 10.4) / (11.175 - C), Q = 2.7, L = 1.98, top = (u) => R - k * Math.abs(u - C) - 0.05; // a runs back from the front, o' along +u
    for (const [i, h] of [Q + 0.12, -L].entries()) slope(m, a, { top: [0, R], foot: [h, R - k * Math.abs(h)], left: () => 1.9, right: () => -D + 0.14, seed: 31 + i, kind: DARK, eave: WHITE, gold: lichen({ ridge: 0.45, all: 0.06, right: 0.95, long: -D - 1.9, seed: 9 }) }); crest(m, a, [1.9, 0, R + 0.05], [-D + 0.14, 0, R + 0.05], CREST);
    flank(m, f, C + Q, 1, { o0: D, o1: -4.5, y0: FT, top: top(C + Q), stone: HOUSE, seed: 33, holes: [sash(-7.7, -6.9, 9.25, 10.1, { style: { split: [], grid: [3, 2] } }), sash(-7.9, -6.8, 7.1, 8.2, { style: { split: [], grid: [3, 2] } })] }); flank(m, f, C - L, -1, { o0: D, o1: -6.29, y0: FT, top: top(C - L), stone: HOUSE, seed: 35, holes: [sash(-8.6, -7.7, 7.1, 8.3)] });
    rear(m, f, { u0: C - L, u1: C + Q, o: D, y0: FT, top: [[C - L, top(C - L)], [C, top(C)], [C + Q, top(C + Q)]], stone: HOUSE, seed: 37 }); brickStack(m, f, { u: C - 0.15, o: D - 0.05, y0: 11.2, y1: 12.95 + UP, w: 1.15, l: 0.6, seed: 12, ...BRICKS }); for (const u of [-0.42, 0.12]) pot(m, f, C + u, D - 0.05, 13.02 + UP, { high: 0.65 });
    if (fine) m.pipe(side(f, C + Q, 1).g, -(D + 0.1) - 0.1, 0, FT + 0.6, top(C + Q), BLACK);
    // the slated lean-to in the corner of the two wings
    slope(m, a, { top: [Q, 9.2 + UP], foot: [Q + 1.55, 8.2 + UP], left: () => 4.62, right: () => 6.75, seed: 39, kind: DARK }); flank(m, f, C + Q + 1.42, 1, { o0: -6.68, o1: -4.55, y0: FT, top: 8.2 + UP, stone: HOUSE, seed: 41 }); rear(m, f, { u0: C + Q, u1: C + Q + 1.42, o: -6.68, y0: FT, top: [[C + Q, 9.15 + UP], [C + Q + 1.42, 8.24 + UP]], stone: HOUSE, seed: 43 }); }

  // north of it a lower roof, the low buildings round the yard, and a flat roof that joins house and barn
  { const R = 11.69 + UP, O = -11.2, N = [-13.15, 10.36 + UP], S = [-9.55, 10.57 + UP], a = 0.9, b = 7.45, { g, s } = side(f, b, 1);
    for (const [i, foot] of [S, N].entries()) slope(m, f, { top: [O, R], foot, left: () => a, right: () => b + 0.14, seed: 45 + i, kind: DARK }); crest(m, f, [a, O, R + 0.05], [b + 0.14, O, R + 0.05], CREST); for (const u of [2.4, 4.6]) if (fine) m.skylight(f, { u0: u, u1: u + 0.55, mid: O, ridge: R, o: N[0], y: N[1], from: 0.18, to: 0.82 });
    const p = s * N[0], q = s * S[0], u0 = Math.min(p, q) + 0.08, u1 = Math.max(p, q) - 0.08, base = 10.3 + UP; face(m, g, { u0, u1, y0: FT, top: [[u0, base], [u1, base]], stone: HOUSE, seed: 47 }); const yy = (u) => R - Math.abs(u - s * O) * 0.655 - 0.06; level(m, g, 0.02, u0, u1, base, R - 0.08, GREEN, [], [[u0, Math.max(base, yy(u0))], [s * O, R - 0.06], [u1, Math.max(base, yy(u1))]]);
    barge(m, g, [[p, N[1]], [s * O, R], [q, S[1]]], 0.14, 0.18, GREEN); rear(m, f, { u0: a, u1: b, o: N[0] + 0.08, y0: FT, top: [[a, N[1] - 0.05], [b, N[1] - 0.05]], stone: HOUSE, seed: 49 }); face(m, f, { u0: a, u1: b, o: S[0] - 0.08, y0: FT, top: [[a, S[1] - 0.05], [b, S[1] - 0.05]], stone: HOUSE, seed: 51, holes: [door(3.4, 4.3, 6.4, 8.4)] }); flank(m, f, a, -1, { o0: N[0] + 0.08, o1: S[0] - 0.08, y0: FT, top: [[N[0] + 0.08, N[1] - 0.05], [O, R - 0.05], [S[0] - 0.08, S[1] - 0.05]], stone: HOUSE, seed: 53 }); }
  { const y = 8.72 + UP, flat = (u0, u1, o0, o1, t = y) => { m.box(f, u0, u1, o0, o1, t - 0.16, t, FELT, { back: true, under: true }); }; flat(7.45, 11.62, -13.2, -9.63); flat(8.2, 12.75, -18.5, -13.2);
    flank(m, f, 11.42, 1, { o0: -13.2, o1: -9.63, y0: FT, top: y - 0.1, look: of('render', 0xb8b0a2), holes: [casement(-11.9, -10.9, 7.5, 8.55, [0.5], { style: { split: [0.5], grid: [2, 2] }, head: false }), door(-13.0, -12.15, 6.35, 8.5)] }); rear(m, f, { u0: 8.3, u1: 12.6, o: -18.4, y0: FT, top: [[8.3, y - 0.1], [12.6, y - 0.1]], stone: HOUSE, seed: 57 }); flank(m, f, 8.3, -1, { o0: -18.4, o1: -13.2, y0: FT, top: y - 0.1, stone: HOUSE, seed: 59 }); m.wall(f, { u0: 11.42, u1: 12.7, o: -13.25, y0: FT, top: [[11.42, y - 0.1], [12.7, y - 0.1]], look: of('render', 0xb8b0a2) });
    m.box(f, 0.0, 2.1, -9.5, -6.3, FT, 9.05 + UP, HOUSE.look, { back: true }); m.box(f, -0.1, 2.2, -9.6, -6.29, 9.05 + UP, 9.17 + UP, FELT, { back: true, under: true }); }
  low(m, f);
  porch(m, f);
}

// Two low buildings behind, one roof turning into the other, of old grey-brown sheeting gone rough; a stone wall stands up behind the north end (P1292, P1278).
function low(m, f) {
  const fine = m.level > 1, B = [-24.9, -16.0], hi = 10.95 + UP, lo = 8.95 + UP, W = -4.6, E = 2.15, T = of('concrete', 0x5d544c), roof = { slate: [0x5f564e, 0x554d47, 0x685f55, 0x4f4943], growth: [0x7f6e48, 0x8a7647] }, a = f.across(0, 0, 1);
  slope(m, a, { top: [W, hi], foot: [E, lo], left: () => 15.0, right: () => -B[0] + 0.1, kind: roof, seed: 61, wide: 0.42, gauge: 0.34, gold: lichen({ ridge: 0.5, all: 0.1, right: 0.4, long: 10 }) });
  { const R = 11.45 + UP, O = -14.9; slope(m, f, { top: [O, R], foot: [-11.35, 9.75 + UP], left: () => -6.6, right: () => 0.95, kind: roof, seed: 63, wide: 0.42, gauge: 0.34 }); slope(m, f, { top: [O, R], foot: [-17.1, 9.75 + UP], left: () => -6.6, right: () => 2.4, kind: roof, seed: 65, wide: 0.42, gauge: 0.34 }); crest(m, f, [-6.6, O, R + 0.04], [2.4, O, R + 0.04], GOLD);
    face(m, f, { u0: -6.5, u1: 0.95, o: -11.5, y0: FT, top: [[-6.5, 9.75 + UP], [0.95, 9.75 + UP]], stone: OLD, seed: 67 }); flank(m, f, -6.5, -1, { o0: -17.0, o1: -11.5, y0: FT, top: [[-17.0, 9.8 + UP], [O, R - 0.06], [-11.5, 9.8 + UP]], stone: OLD, seed: 69 }); flank(m, f, 2.3, 1, { o0: -17.0, o1: -13.2, y0: FT, top: [[-17.0, 9.8 + UP], [O, R - 0.06], [-13.2, 10.6 + UP]], stone: OLD, seed: 70 }); }
  flank(m, f, E - 0.12, 1, { o0: B[0], o1: -16.9, y0: FT, top: lo - 0.04, stone: OLD, seed: 71, holes: [door(-20.9, -19.9, 6.4, 8.35, { leaf: 'plank', paint: GREEN, frame: GREEN })] }); flank(m, f, W + 0.05, -1, { o0: B[0], o1: -17, y0: FT, top: hi - 0.05, stone: OLD, seed: 73 });
  rear(m, f, { u0: W, u1: 1.0, o: B[0] - 0.4, y0: FT, top: [[W, hi + 0.45], [1.0, lo + 0.75]], stone: OLD, seed: 75 }); face(m, f, { u0: W, u1: 1.0, o: B[0], y0: FT + 2, top: [[W, hi + 0.45], [1.0, lo + 0.75]], stone: OLD, seed: 77 }); m.flat(f, [[W, B[0], hi + 0.45], [1.0, B[0], lo + 0.75], [1.0, B[0] - 0.4, lo + 0.75], [W, B[0] - 0.4, hi + 0.45]], [0, 0, 1], LINTEL); m.flat(f, [[1.0, B[0], FT], [1.0, B[0] - 0.4, FT], [1.0, B[0] - 0.4, lo + 0.75], [1.0, B[0], lo + 0.75]], [1, 0, 0], OLD.look); rear(m, f, { u0: 1.0, u1: E - 0.12, o: B[0], y0: FT, top: [[1.0, lo + 0.25], [E - 0.12, lo - 0.04]], stone: OLD, seed: 79 });
  if (fine) { m.box(f, -1.6, -0.5, -20.2, -19.0, 0, 0.001, T); m.skylight(a, { u0: 18.6, u1: 19.3, mid: W, ridge: hi, o: E, y: lo, from: 0.45, to: 0.7 }); }
}

// The white boarded porch, glass above a sill, its bargeboards cut in scallops (P1240).
function porch(m, f) {
  const fine = m.level > 1, near = m.level > 2, A = 2.4, Z = 4.55, C = 3.46, D = 2.65, R = 9.03 + UP, e = 7.98 + UP, S = 7.05 + UP, k = (R - e) / (Z + 0.17 - C), g = f.across(C, 0, 1), [fx, , fz] = f.at(0, D, 0), N = new Frame(fx, fz, ...f.t), y = (u) => R - k * Math.abs(u - C) - 0.05, pane = (u0, u1, y0, y1) => hole(u0, u1, y0 - UP, y1 - UP, { style: 'one', make: 'casement', frame: 0.05, deep: 0.04 });
  level(m, N, 0, A, Z, FT, S, WHITE); face(m, N, { u0: A, u1: Z, o: 0, y0: S, top: [[A, y(A)], [C, y(C)], [Z, y(Z)]], look: WHITE, holes: [pane(A + 0.09, C - 0.42, S + 0.06, y(A + 0.09)), pane(C - 0.32, C + 0.3, S + 0.06, y(C + 0.3) - 0.03), pane(C + 0.4, Z - 0.09, S + 0.06, y(Z) + 0.02)] });
  for (const [u, way] of [[A, -1], [Z, 1]]) { const { g: w, s } = side(f, u, way), p = Math.min(0, s * D), q = Math.max(0, s * D); level(m, w, 0, p, q, FT, S, WHITE); const H = flip(s, way > 0 ? [pane(0.98, 1.7, S + 0.06, y(Z) - 0.08), pane(1.82, D - 0.09, S + 0.06, y(Z) - 0.08)] : [pane(1.82, D - 0.09, S + 0.06, y(A) - 0.08)]); level(m, w, 0, p, q, S, y(u), WHITE, H); if (way < 0 && fine) m.door(w, 0.01, { u0: Math.min(s * 0.5, s * 1.4), u1: Math.max(s * 0.5, s * 1.4), y0: 6.3, y1: S + 0.93, kind: 'half', look: WHITE, frame: WHITE }); }
  for (const [i, h] of [Z + 0.17 - C, A - 0.17 - C].entries()) slope(m, g, { top: [0, R], foot: [h, R - k * Math.abs(h)], left: () => -D - 0.16, right: () => 0, kind: DARK, seed: 81 + i, wide: 0.22, gauge: 0.17, gold: lichen({ ridge: 0.4, all: 0.02 }) }); crest(m, g, [-D - 0.16, 0, R + 0.05], [0, 0, R + 0.05], of('concrete', 0x4c4642), 0.08);
  for (const w of [1, -1]) { const h = w > 0 ? Z + 0.19 - C : C - A + 0.19, n = near ? 6 : 1; for (let i = 0; i < n; i++) { const a = (h * i) / n, b = (h * (i + 1)) / n, u = (t) => C + w * t, t = (v) => R - k * v; if (n < 2) { barge(m, N, [[u(a), t(a)], [u(b), t(b)]], 0.17, 0.2, WHITE); continue; } for (let j = 0; j < 5; j++) { const p = a + ((b - a) * j) / 5, q = a + ((b - a) * (j + 1)) / 5, d = (v) => 0.14 + 0.09 * Math.sin(((v - a) / (b - a)) * Math.PI); m.flat(N, [[u(p), 0.17, t(p)], [u(q), 0.17, t(q)], [u(q), 0.17, t(q) - d(q)], [u(p), 0.17, t(p) - d(p)]], [0, 1, 0], WHITE); m.flat(N, [[u(p), 0.14, t(p)], [u(q), 0.14, t(q)], [u(q), 0.14, t(q) - d(q)], [u(p), 0.14, t(p) - d(p)]], [0, -1, 0], WHITE); m.flat(N, [[u(p), 0.17, t(p) - d(p)], [u(q), 0.17, t(q) - d(q)], [u(q), 0.14, t(q) - d(q)], [u(p), 0.14, t(p) - d(p)]], [0, 0, -1], WHITE); } } }
  if (fine) { m.box(f, A - 0.04, Z + 0.04, D - 0.06, D + 0.05, S - 0.02, S + 0.04, WHITE, { under: true }); m.pipe(f, Z + 0.12, 0, FT + 0.4, e, BLACK); m.box(f, A, Z, 0, D, 6.0, 6.3, of('concrete', 0x8d8579)); }
}

// --- The barn, Dairy Flat: its gable to the yard boarded in two greens (P1289)
function barn(m) {
  const f = BARN, fine = m.level > 1, near = m.level > 2, R = 9.889 + UP, O = -2.1, E = [0.22, 8.44 + UP], B = [-4.3, 8.42 + UP], a = 0.55, b = 6.4, k = (R - E[1]) / (E[0] - O), y = (o) => R - k * Math.abs(o - O) - 0.05, T = (p, q) => [[p, y(p)], [O, y(O)], [q, y(q)]];
  face(m, f, { u0: a, u1: 2.3, y0: FT, top: [[a, y(0)], [2.3, y(0)]], stone: OLD, seed: 81 }); face(m, f, { u0: 2.3, u1: 3.4, y0: FT, top: [[2.3, y(0)], [3.4, y(0)]], look: of('render', 0xb9b2a2) }); face(m, f, { u0: 3.4, u1: b, y0: FT, top: [[3.4, y(0)], [b, y(0)]], stone: OLD, seed: 83 }); rear(m, f, { u0: a, u1: b, o: -4.2, y0: FT, top: [[a, y(-4.2)], [b, y(-4.2)]], stone: OLD, seed: 85 });
  flank(m, f, a, -1, { o0: -4.2, o1: 0, y0: FT, top: T(-4.2, 0), stone: OLD, seed: 87 });
  for (const [i, foot] of [E, B].entries()) slope(m, f, { top: [O, R], foot, left: () => a - 0.14, right: () => b + 0.32, kind: { slate: [0x58534e, 0x4e4a47, 0x635d57, 0x47443f], growth: [0x7f7350, 0x8c7d55] }, seed: 91 + i, wide: 0.24, gauge: 0.16, gold: lichen({ ridge: 0.3, all: 0.08 }) }); crest(m, f, [a - 0.14, O, R + 0.05], [b + 0.32, O, R + 0.05], of('concrete', 0x5a5148));
  { const { g, s } = side(f, a, -1); barge(m, g, [[s * E[0], E[1]], [s * O, R], [s * B[0], B[1]]].sort((p, q) => p[0] - q[0]), 0.14, 0.2, WHITE); }
  { const { g, s } = side(f, b, 1), q = -0.05, p = 4.2, h = 8.5 + UP; // u here is how far back from the lane
    face(m, g, { u0: 0, u1: 0.42, o: 0.02, y0: FT, top: [[0, y(0)], [0.42, y(0.0) + 0.2]], stone: OLD, seed: 89 }); level(m, g, 0, 0.42, p, FT + 1.1, h, GREEN, flip(s, [hole(-1.25, -0.45, 7.5, 8.4, { style: 'one', make: 'casement', deep: 0.05 }), hole(-2.85, -1.85, 7.5, 8.4, { style: { split: [], grid: [2, 2] }, make: 'sash', deep: 0.05 })].map((v) => v))); m.wall(g, { u0: 0.42, u1: p, y0: FT, top: [[0.42, FT + 1.1], [p, FT + 1.1]], look: OLD.look });
    m.wall(g, { u0: q, u1: p, o: 0.03, y0: h, top: [[q, y(0)], [-O, R - 0.05], [p, y(-4.2)]], look: of('boards', 0x1f4a3c) }); if (fine) { m.box(g, 0.1, p, 0.02, 0.09, h - 0.05, h + 0.05, WHITE, { under: true }); if (near) for (let i = 0; i < 22; i++) { const u = 0.5 + i * 0.155, t = Math.min(R - 0.35 - k * Math.abs(u + O), h + 0.62); if (t > h + 0.42) m.box(g, u, u + 0.045, 0.03, 0.036, h + 0.3, t, of('render', 0x0f211b)); } }
    barge(m, g, [[-E[0], E[1]], [-O, R], [-B[0], B[1]]], 0.32, 0.2, WHITE); m.flat(g, [[-E[0], 0.32, E[1] - 0.02], [-O, 0.32, R - 0.02], [-O, 0, R - 0.02], [-E[0], 0, E[1] - 0.02]], [0, 0, -1], WHITE); m.flat(g, [[-B[0], 0.32, B[1] - 0.02], [-O, 0.32, R - 0.02], [-O, 0, R - 0.02], [-B[0], 0, B[1] - 0.02]], [0, 0, -1], WHITE); }
}

// --- The Sail Loft
function loft(m) {
  const f = LOFT, fine = m.level > 1, near = m.level > 2, C = 3.233, R = 13.208 + UP, H = 3.32, e = 11.3 + UP, k = (R - e) / H, F0 = 5.9, L = 14.2, a = 0.1, b = 6.38, y = (u) => R - k * Math.abs(u - C) - 0.05, w = f.across(C, 0, 1), sp = 8.75 + UP;
  for (const [i, h] of [H, -H].entries()) slope(m, w, { top: [0, R], foot: [h, e], left: () => -0.3, right: () => L, kind: i ? ASH : LOFTY, seed: 101 + i, eave: GREEN, gold: lichen({ ridge: 0.45, all: i ? 0.03 : 0.24, long: L, seed: 13 }) }); crest(m, w, [-0.3, 0, R + 0.05], [L, 0, R + 0.05], CREST);
  // the eaves kick up a little at the gable, and the green boards follow
  const line = [[C - H - 0.12, e + 0.0], [C - H + 0.35, e + 0.12], [C, R], [C + H - 0.35, e + 0.12], [C + H + 0.12, e + 0.0]]; barge(m, f, line, 0.3, 0.24, GREEN); m.flat(f, [[C - H, 0.3, e - 0.04], [C, 0.3, R - 0.04], [C, 0, R - 0.04], [C - H, 0, e - 0.04]], [0, 0, -1], GREEN); m.flat(f, [[C + H, 0.3, e - 0.04], [C, 0.3, R - 0.04], [C, 0, R - 0.04], [C + H, 0, e - 0.04]], [0, 0, -1], GREEN);
  const up = [hole(2.4, 4.35, 10.0, 11.45, { style: { split: [0.5], grid: [2, 2] }, make: 'sash', deep: 0.06, frame: 0.1 })], down = [sash(2.15, 3.05, 7.2, 8.72, { head: false, deep: 0.1 }), sash(3.85, 4.75, 7.2, 8.72, { head: false, deep: 0.1 })];
  level(m, f, 0, 0.7, 5.72, sp, R - 0.06, GREEN, up, [[0.7, y(0.7)], [C, y(C)], [5.72, y(5.72)]]); face(m, f, { u0: 0.7, u1: 5.72, o: -0.02, y0: F0, top: [[0.7, sp], [5.72, sp]], look: PEBBLE, holes: down });
  for (const [p, q, s] of [[a, 0.7, 3], [5.72, b, 5]]) { face(m, f, { u0: p, u1: q, o: 0.09, y0: F0, top: [[p, Math.min(y(p), y(q))], [q, Math.min(y(p), y(q))]], stone: { ...BIG, high: [0.3, 0.42] }, seed: 110 + s }); m.flat(f, [[p > 3 ? p : q, 0, F0], [p > 3 ? p : q, 0.09, F0], [p > 3 ? p : q, 0.09, y(p > 3 ? p : q)], [p > 3 ? p : q, 0, y(p > 3 ? p : q)]], [p > 3 ? -1 : 1, 0, 0], BIG.look); }
  if (fine) { for (const u of [0.72, 2.27, 4.4, 5.66]) m.box(f, u - 0.035, u + 0.035, 0, 0.035, sp, y(u) - 0.03, GREEN); m.box(f, 0.7, 5.72, 0, 0.045, sp - 0.03, sp + 0.06, GREEN, { under: true }); m.box(f, 2.3, 4.45, 0, 0.05, 9.93 + UP, 10.0 + UP, WHITE, { under: true }); m.box(f, 0.7, 5.72, -0.02, 0.03, F0, 6.55 + UP, PEBBLE); }
  // the side to the farmhouse, and the side to the gate
  const more = [sash(-12.7, -11.85, 10.05, 11.05), sash(-8.3, -7.4, 9.95, 11.05), sash(-5.45, -5.0, 9.95, 11.05, { style: { split: [], grid: [1, 2] } }), sash(-3.4, -2.6, 9.95, 11.05), sash(-12.5, -11.55, 7.45, 8.85), glazed(-7.5, -5.4, 6.7, 8.8, [0.25, 0.5, 0.75], [1, 3]), glazed(-2.9, -2.4, 6.75, 8.7, [], [1, 4])];
  const W = flank(m, f, a, -1, { o0: -L, o1: 0.09, y0: F0, top: y(a), stone: BIG, seed: 121, holes: more }); flank(m, f, b, 1, { o0: -9.62, o1: 0.09, y0: F0, top: y(b), stone: OLD, seed: 123, holes: [casement(-9.5, -8.3, 9.9, 11.0, [0.34, 0.67], { style: { split: [0.34, 0.67], grid: [1, 2] }, head: false, ledge: false }), glazed(-9.5, -8.3, 6.45, 8.72, [0.66], [1, 1])] });
  const X = flank(m, f, b, 1, { o0: -L, o1: -9.62, y0: F0, top: y(b), stone: OLD, seed: 125, holes: [casement(-12.0, -11.6, 9.9, 11.0, [], { style: { split: [], grid: [1, 2] } }), door(-12.1, -11.5, 6.45, 8.7, { leaf: 'plain' })] });
  if (fine) { m.box(X.g, 8.24, 9.56, 0, 0.07, 8.75 + UP, 9.88 + UP, GREEN, { under: true }); m.box(X.g, 7.55, 8.28, 0, 0.07, 8.75 + UP, y(b), GREEN, { under: true }); m.pipe(W.g, W.s * -4.2, 0, F0 + 0.5, y(a), BLACK); }
  // the squat stack on the ridge, golden with lichen
  { const u = 5.1, K = of('concrete', 0x98733a), t = 14.0 + UP; m.box(w, u - 0.48, u + 0.48, -0.36, 0.36, R - 0.5, t - 0.12, K, { back: true }); m.box(w, u - 0.6, u + 0.6, -0.48, 0.48, t - 0.12, t, of('concrete', 0x8a7f6d), { back: true, under: true }); m.box(w, u - 0.6, u + 0.6, -0.5, 0.5, R - 0.28, R - 0.1, LEAD, { back: true }); pot(m, w, u, 0, t, { high: 0.3, cowl: POT }); }
}

// --- The Old Mill
// A wall bent into a tube: `r(y)` its radius. Stones are laid on the flat and every corner of them is carried round.
function round(m, [cx, cz], r, draw) {
  const flat = new Frame(0, 0, 1, 0), bend = ([x, y, z]) => { const R = r(y), a = Math.PI / 2 - x / r(0); return [cx + (R + z) * Math.cos(a), y, cz + (R + z) * Math.sin(a)]; };
  const mesh = Object.create(m.mesh); mesh.poly = (p, look) => { const q = p.map(bend); m.mesh.poly(q, typeof look.color === 'function' ? { ...look, color: (w) => look.color(p[Math.max(0, q.findIndex((v) => v[0] === w[0] && v[1] === w[1] && v[2] === w[2]))]) } : look); };
  draw(Object.assign(Object.create(m), { mesh }), flat);
}
function mill(m) {
  const f = MILL, fine = m.level > 1, near = m.level > 2, F0 = 6.3, L = 8.766, w = 6.121, E = 14.243 + UP, R = 16.33 + UP, OV = 0.26, C = 2.96, s0 = -3.012, s1 = -5.662, x = f.across(C, 0, 1), lid = (u) => 13.727 + UP - ((13.727 - 11.186) * (u - w)) / (10.677 - w), Z = 10.62, stone = BIG;
  const gold = (i) => lichen({ ridge: 0.6, all: i ? 0.12 : 0.34, left: 0.4, right: 0.4, long: 9, seed: 17 });
  // the four slopes of the main roof
  for (const [i, h] of [w - C + OV, -C - OV].entries()) { const run = Math.hypot(h, R - E); slope(m, x, { top: [0, R], foot: [h, E], left: (v) => -s0 - ((-s0 + OV) * v) / run, right: (v) => -s1 + ((L + s1 + OV) * v) / run, kind: MILLS, seed: 131 + i, gold: gold(i), lip: 0.2 }); }
  for (const [i, top, foot] of [[0, s0, OV], [1, s1, -L - OV]]) { const run = Math.hypot(top - foot, R - E); slope(m, f, { top: [top, R], foot: [foot, E], left: (v) => C - ((C + OV) * v) / run, right: (v) => C + ((w + OV - C) * v) / run, kind: MILLS, seed: 135 + i, gold: lichen({ ridge: 0.8, all: 0.42, seed: 19 }), lip: 0.2 }); for (const u of [-OV, w + OV]) crest(m, f, [C, top, R + 0.05], [u, foot, E + 0.05], GOLD, 0.09); } crest(m, f, [C, s0, R + 0.06], [C, s1, R + 0.06], GOLD);
  m.box(f, -0.24, w + 0.24, -L - 0.24, 0.24, E - 0.22, E - 0.14, GREEN, { under: true, back: true });
  const T = E - 0.15, plain = (p, q) => [[p, T], [q, T]];
  face(m, f, { u0: 0, u1: w, y0: F0, top: plain(0, w), stone, seed: 141, holes: [sash(3.1, 3.8, 13.3, 13.95, { style: { split: [], grid: [2, 1] } })] });
  flank(m, f, 0, -1, { o0: -L, o1: 0, y0: F0, top: T, stone, seed: 143, holes: [sash(-4.85, -3.75, 12.95, 14.0), sash(-2.55, -1.5, 13.0, 14.0), sash(-7.4, -6.4, 10.25, 11.5), sash(-4.7, -3.7, 10.8, 11.9), sash(-2.2, -1.3, 10.8, 11.9), glazed(-8.0, -7.0, 7.45, 9.5)] });
  flank(m, f, w, 1, { o0: -L, o1: 0, y0: 11, top: T, stone, seed: 145 });
  rear(m, f, { u0: 0, u1: w, o: -L, y0: F0, top: plain(0, w), stone, seed: 147, holes: [sash(2.12, 3.25, 12.82, 13.94), sash(2.12, 3.23, 10.63, 12.01), glazed(1.99, 3.28, 7.5, 9.55)] });
  const B = rear(m, f, { u0: w, u1: Z, o: -L, y0: F0, top: [[w, lid(w) - 0.05], [Z, lid(Z) - 0.05]], stone, seed: 149, holes: [casement(6.43, 7.69, 10.26, 11.47, [0.5], { style: { split: [0.5], grid: [1, 2] } }), glazed(6.4, 7.7, 7.6, 9.5)] });
  // the slope down its north-east side
  face(m, f, { u0: w, u1: Z, y0: F0, top: [[w, lid(w) - 0.05], [Z, lid(Z) - 0.05]], stone, seed: 151 }); const N = flank(m, f, Z, 1, { o0: -L, o1: 0, y0: F0, top: lid(Z) - 0.05, stone, seed: 153, holes: [sash(-5.3, -4.65, 9.9, 10.9), sash(-2.9, -2.3, 9.9, 10.9)] });
  slope(m, x, { top: [w - C, lid(w)], foot: [Z - C + 0.12, lid(Z + 0.12)], left: () => -0.12, right: () => L + 0.12, kind: LOFTY, seed: 155, gold: lichen({ ridge: 0, all: 0.24, long: 9 }), eave: GREEN });
  for (const [g, o, s] of [[f, 0.12, 1], [B, L + 0.12, -1]]) barge(m, g, [[s * w, lid(w)], [s * (Z + 0.12), lid(Z + 0.12)]], o, 0.16, GREEN);
  if (fine) {
    for (const u of [1.6, 3.3, 5.0, 6.7]) m.skylight(x, { u0: u, u1: u + 0.5, mid: w - C, ridge: lid(w), o: Z - C, y: lid(Z), from: 0.14, to: 0.34 }); m.skylight(x, { u0: 4.4, u1: 4.95, mid: 0, ridge: R, o: w - C + OV, y: E, from: 0.45, to: 0.68 });
    { const p = x.at(5.6, 2.0, 0); m.mesh.bar([p[0], 14.9, p[2]], [p[0], 16.25, p[2]], 0.055, WHITE, 8); }
    m.pipe(B, -0.12, L, F0 + 0.6, T - 0.1, BLACK); m.pipe(N.g, 0.15, 0, F0 + 0.4, lid(Z) - 0.1, BLACK); m.box(N.g, 0.02, 0.5, 0, 0.03, 9.6, lid(Z) - 0.06, GREEN);
    // where the loft's roof meets it, sheet lead; the dish
    for (const s of [1, -1]) { const u = 5.45; m.flat(f, [[u, 0.02, 13.4], [u + s * 3.3, 0.02, 11.5], [u + s * 3.3, 0.02, 11.75], [u, 0.02, 13.65]], [0, 1, 0], LEAD); }
    { const [a, , b] = f.at(1.5, 0.35, 0); m.mesh.bar(f.at(1.5, 0, 11.2), [a, 11.3, b], 0.025, BLACK, 5); const q = near ? 14 : 7, ring = [...Array(q)].map((_, i) => { const t = (i * 2 * Math.PI) / q; return [1.5 + 0.33 * Math.cos(t), 0.38 + 0.1 * Math.sin(t), 11.35 + 0.33 * Math.sin(t)]; }); m.flat(f, ring, [0, 1, 0], of('render', 0x4b4d50)); m.flat(f, ring.map(([u, o, y]) => [u, o - 0.02, y]), [0, -1, 0], of('render', 0x3b3d40)); }
  }
  // the stack: a plain granite tube, wider at its foot, something green growing round the rim
  { const [cx, , cz] = f.at(9.7, -9.35, 0), top = 16.85 + UP, r = (y) => 0.96 - 0.018 * Math.max(0, y - 6), P = 2 * Math.PI * r(0), look = BIG.look; if (near) round(m, [cx, cz], r, (n, g) => granite(n, g, { u0: 0, u1: P, y0: F0, top: [[0, top], [P, top]] }, 'coursed', { ...BIG, high: [0.18, 0.32], long: [0.18, 0.38], swell: 0.02, seed: 161 })); if (near) m.mesh.lathe({ x: cx, z: cz, sides: 28, rings: [[r(F0) - 0.045, F0], [r(top) - 0.045, top]], ...DULL }); else m.mesh.lathe({ x: cx, z: cz, sides: m.level > 1 ? 14 : 8, rings: [[r(F0), F0], [r(top), top], [0.01, top]], ...look });
    if (fine) { m.mesh.lathe({ x: cx, z: cz, sides: near ? 20 : 10, rings: [[r(16) + 0.0, top - 0.62], [r(16) + 0.05, top - 0.58], [r(16) + 0.05, top - 0.46], [r(16), top - 0.42]], ...of('concrete', 0x85796a) }); m.mesh.lathe({ x: cx, z: cz, sides: near ? 20 : 10, rings: [[r(16) - 0.02, top - 0.04], [r(16) + 0.04, top], [r(16) - 0.05, top + 0.09], [0.01, top + 0.12]], ...of('concrete', 0x6d6a3e) }); const g = f.back(0, 0); m.box(g, -9.55 - 0.1, -9.1, 10.2, 10.32, 6.95, 7.55, of('concrete', 0x2b2a29), { under: true }); }
    if (fine) { const p = f.at(8.6, -L - 0.22, 0), F = 13.6 + UP; m.mesh.bar([p[0], 9.0, p[2]], [p[0], F, p[2]], 0.09, STEEL, near ? 12 : 6); m.mesh.lathe({ x: p[0], z: p[2], sides: near ? 12 : 6, rings: [[0.1, F], [0.18, F + 0.03], [0.18, F + 0.1], [0.1, F + 0.13], [0.2, F + 0.2], [0.02, F + 0.3]], ...of('render', 0x55595c) }); for (const y of [10, 12]) m.box(f.back(0, 0), -8.66, -8.54, L, L + 0.2, y, y + 0.05, STEEL, { under: true }); } }
}

// --- The shed west of the house: grey render between broad pilasters, old sheeting over it that the ivy is climbing (P1240). It stands a step lower in front.
function shed(m) {
  const [x, , z] = FARM.at(-8.15, 5.85, 0), a = 0.372, b = -0.928, f = new Frame(x, z, FARM.t[0] * a + FARM.n[0] * b, FARM.t[1] * a + FARM.n[1] * b), g = f.across(0, 0, 1), fine = m.level > 1, roof = { slate: [0x77736d, 0x6d6964, 0x827d76, 0x66625d], growth: [0x6b6a48, 0x7b7350, 0x585c3a] };
  for (const [R, E, H, d0, d1, s] of [[9.15, 8.1, 1.95, 0, 1.6, 1], [9.75, 8.6, 2.75, 1.5, 14.6, 2]]) {
    const k = (R - E) / H, y = (u) => R - k * Math.abs(u) - 0.05; for (const h of [H + 0.14, -H - 0.14]) slope(m, g, { top: [0, R], foot: [h, R - k * Math.abs(h)], left: () => d0 - 0.2, right: () => d1 + 0.12, kind: roof, wide: 0.5, gauge: 0.6, seed: 170 + s, eave: DUSK, trough: false, gold: lichen({ ridge: 0.5, all: h > 0 ? 0.08 : 0.35, seed: 4 }) }); crest(m, g, [d0 - 0.2, 0, R + 0.03], [d1 + 0.12, 0, R + 0.03], of('concrete', 0x5b4d3e));
    const [p, , q] = f.at(0, -d0, 0), N = new Frame(p, q, ...f.t), H2 = s > 1 ? [] : [{ u0: 0.62, u1: 1.42, y0: 6.45, y1: 7.55, style: null, deep: 0.06, sill: false }, { u0: -1.35, u1: -0.6, y0: 6.45, y1: 7.55, style: null, deep: 0.06, sill: false }]; m.wall(N, { u0: -H, u1: H, y0: 5.4, top: [[-H, y(-H)], [0, y(0)], [H, y(H)]], look: DUSK, holes: H2 }); for (const h of H2) { m.box(N, h.u0, h.u1, -0.07, -0.05, h.y0, h.y1, of('boards', 0x9a9a96)); if (fine) for (let i = 0; i < 7; i++) m.box(N, h.u0, h.u1, -0.05, -0.03, h.y0 + i * 0.157, h.y0 + i * 0.157 + 0.14, timber(N, [0x9a9a96, 0x8d8d8a, 0xa5a5a0][i % 3], 'u', i)); }
    if (s < 2 && fine) for (const [u0, u1] of [[-0.24, 0.24], [H - 0.42, H], [-H, 0.42 - H]]) m.wall(N, { u0, u1, o: 0.05, y0: 5.4, top: u0 < 0 && u1 > 0 ? [[u0, y(u0) - 0.1], [0, y(0) - 0.1], [u1, y(u1) - 0.1]] : [[u0, y(u0) - 0.1], [u1, y(u1) - 0.1]], look: of('render', 0x625a55) }); barge(m, N, [[-H - 0.14, E - 0.06], [0, R], [H + 0.14, E - 0.06]], 0.2, 0.18, of('render', 0x5a5350));
    for (const [u, way] of [[H, 1], [-H, -1]]) flank(m, f, u, way, { o0: -d1, o1: -d0, y0: 5.4, top: y(H), look: DUSK }); if (s > 1) rear(m, f, { u0: -H, u1: H, o: -d1, y0: 5.4, top: [[-H, y(H)], [0, y(0)], [H, y(H)]], look: DUSK });
  }
}

export { BIG, GREEN, HOUSE, LINTEL, OLD, UP, WHITE, barge, casement, crest, door, face, flank, hole, ledges, level, pot, rear, sash, slope };
const by = (...draw) => (mesh, level2, b, Maker) => { const m = new Maker(mesh, level2); for (const d of draw) d(m); };
export const ABBEY_FARM = {
  493954854: by(farmhouse, aroundFarm),
  493954855: by(barn),
  1415424708: by(loft, aroundLoft),
  493954856: by(mill, aroundMill),
  232632382: by(shed),
};

