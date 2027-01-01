// The white row with dormers behind the Park, Hugh Town, looking south over its gardens to Porthcressa: three houses in one line (OpenStreetMap 992433968, 992433969, 992433970, from the west) and, past a boarded gate,
// the old store with the stone gable joined to a tall slated house by a flat roof (992433947).
// P22 (September 2018) and P92 look at their fronts from the Garrison and Buzza Hill, P102 from across the bay with a long lens (before 2013), P24 at their backs from the air (2018). One joint solve of all four, to about a pixel each; roofs from the laser survey.
// The looks are those of 2018. Small in every picture (5 to 9 pixels a metre), so judged: what the doors and window frames are like in detail, the garage doors' make, what stands in the dark under the tall house's gable, its east side and the ground floors at the back.
// u runs along the row from west to east, o out towards the sea from its front wall, which is 0; S is the same for the store and the tall house. Heights are above mean sea level.
import { coping } from '../kit.js';
import { lichen } from '../recipes.js';
import { Frame } from '../parts.js';
import { built, gloss, hexes, of } from '../kit/basics.js';
import { plainPot, wornStack } from '../kit/chimneys.js';
import { aerial, pipeRun } from '../kit/fittings.js';
import { uncutWalls } from '../kit/parapets.js';
import { boxDormer, edgedFelt, hippedRoof, hippedSlope, solarPanels } from '../kit/roofs.js';
import { gabledBlock, laidFlank, laidWall, uprightBoards } from '../kit/walls.js';
import { casement, foldingDoors, halfDoor, sillsAt, upAndOver } from '../kit/windows.js';
import { rowGround } from './dormerrowground.js';

const F = new Frame(386.57, -476.7, 0.9962, -0.0873), FB = F.back(0, 0), S = new Frame(415.04, -477.54, 0.9957, -0.0923), SB = S.back(0, 0);
const FOOT = 4.2, BACK = -8.56, J = [-0.11, 6.03, 15.5, 25.0];
const WHITE = of('render', 0xf0f0ec), CREAM = of('render', 0xefe5cf), GREYED = of('render', 0xbfc0b0), TRIM = gloss(0xf3f4f3), BROWNWOOD = gloss(0x462f24, 'brown', 150), GREYDOOR = gloss(0x69655a, 'grey', 150), DARKDOOR = gloss(0x3d3027, 'brown', 150), LEAD = of('concrete', 0x8b9297), PALE = of('concrete', 0xc3cdd3), HUNG = of('slate', 0x4a4847), BARK = of('slate', 0x5a5048), TAN = gloss(0xc0aa88), DARK = of('concrete', 0x2e2d2c), CREST = of('concrete', 0x7d7262), SLAB = of('concrete', 0x77736b);
const STONE = { stone: { look: of('coursed', 0x94846f) } };
const RUBBLE = { tones: hexes([0xb8a88e, 0xa99a82, 0xc6b699, 0x9d8f79, 0xb3a184, 0xbcae97, 0xa4937a]), mortar: of('concrete', 0xc0b195), far: of('rubble', 0xb5a58b), size: [0.32, 0.2], big: 0.18, small: 0.45, joint: 0.022, pale: 0.15, cell: 0.13 }, DUN = { ...RUBBLE, tones: hexes([0x857b6e, 0x786f64, 0x92877a, 0x6f675d, 0x8a7f70]), mortar: of('concrete', 0x8a8072), far: of('rubble', 0x82786b) };
const old = (u0, u1, seed, more) => ({ slate: [0x6c665e, 0x757067, 0x635d56, 0x7c766c], growth: [0x8a7c5e, 0x7d7158, 0x958566, 0x806040], grown: lichen({ ridge: 0.35, all: 0.16, long: u1 - u0, seed }), wide: 0.27, gauge: 0.19, vary: 0.2, ...more });
const pane = { deep: 0.08, frame: 0.065 }, lid = { deep: 0.04, frame: 0.085 };
const win = (u0, u1, y0, y1, split = [], more) => casement(u0, u1, y0, y1, { split }, { ...pane, ...more }), behind = (u0, u1, ...more) => win(-u1, -u0, ...more), hole = (u0, u1, y0, y1, deep = 0.12) => ({ u0, u1, y0, y1, style: null, deep, sill: false });
const WORN = lichen({ ridge: 0.35, all: 0.16, long: 9.5, seed: 31 }); // and rusty lichen above the east house's dormers (P22)
// Dark boards under slates that are laid by themselves, or light shows between them.
const BED = of('slate', 0x35332f), bed = (m, g, pts) => { if (m.level > 1) { const low = pts.map(([u, o, y]) => [u, o, y - 0.05]), [[, a, b], [, c, d]] = [pts[0], pts.at(-1)], n = [0, b - d, c - a]; m.flat(g, low, n, BED); m.flat(g, low, n.map((v) => -v), BED); } };
const turned = ([o, y]) => [-o, y];

// One house of the row: its walls, its roof of old slates and a white gutter. front, back: openings; ridge, eave, rear: [o, y].
function shell(m, [u0, u1], { ridge, eave, rear, look, lookBack = look, front, back, sides, seed, slates, wallFoot = FOOT }) {
  const k = uncutWalls(m);
  gabledBlock(k, F, { u0, u1, ridge, front: { o: 0, eave }, back: { o: BACK, eave: rear }, foot: FOOT, walls: { front: { look, holes: front, foot: wallFoot }, back: { look: lookBack, holes: back }, left: { look, verge: DARK, ...sides?.[0] }, right: { look, verge: TRIM, ...sides?.[1] } }, over: [0, 0.02], fascia: TRIM, spout: TRIM, slates: old(u0, u1, seed, slates), cover: of('slate', 0x6d675f), crest: CREST, seed });
}
const ROOF = { ridge: [-3.9, 13.08], eave: [0.2, 9.55], rear: [-8.76, 9.68] }, HIGH = { ridge: [-4.1, 13.3], eave: [0.22, 9.74], rear: [-8.78, 9.78] };
// A flat-lidded dormer on the front or, `behind`, on the back.
function dormer(m, { ridge, eave, rear }, how) { const g = how.rear ? FB : F; boxDormer(uncutWalls(m), g, { slope: how.rear ? [turned(ridge), turned(rear)] : [ridge, eave], edge: TRIM, cover: LEAD, over: 0.12, thick: 0.14, ...how }); if (m.level > 1) { sillsAt(m, g, how.o, how.holes, TRIM, 0.1); const e = how.rear ? rear : eave, s = how.rear ? -1 : 1, fall = (ridge[1] - e[1]) / Math.abs(ridge[0] - e[0]), y = (o) => ridge[1] - fall * (o - s * ridge[0]), p = how.o + 0.02, q = how.o + 0.3; m.flat(g, [[how.u0 - 0.12, p, y(p) + 0.05], [how.u1 + 0.12, p, y(p) + 0.05], [how.u1 + 0.12, q, y(q) + 0.05], [how.u0 - 0.12, q, y(q) + 0.05]], [0, fall, 1], LEAD); } }

// 992433968: white above, the ground floor of stone a little set back under it, a brown garage door; a broad slate-hung dormer on each side.
function west(m) {
  const fine = m.level > 1, k = uncutWalls(m);
  shell(m, [J[0], J[1]], { ...ROOF, look: WHITE, seed: 3, sides: [null, { verge: of('slate', 0x6d675f) }], wallFoot: 6.95, front: [win(1.15, 1.62, 8.3, 8.95), win(3.1, 5.3, 8.33, 9.1, [0.7])], back: [win(0.5, 1.05, 8.45, 9.2), win(2.6, 3.2, 8.4, 9.2), win(3.4, 4.4, 8.5, 9.3, [0.5]), win(4.7, 5.05, 8.5, 9.1)] });
  const low = -0.14, door = halfDoor(1.78, 2.6, 4.72, 6.62, TRIM, { frame: TRIM, step: false }); laidWall(k, F, { u0: J[0], u1: J[1], o: low, y0: FOOT, top: [[J[0], 6.96], [J[1], 6.96]] }, { ...STONE, holes: [win(1.1, 1.62, 5.9, 6.45), door, hole(3.35, 5.38, 4.72, 6.78, 0.16)] }, 1, 5);
  m.flat(F, [[J[0], low, 6.95], [J[1], low, 6.95], [J[1], 0, 6.95], [J[0], 0, 6.95]], [0, 0, -1], WHITE);
  if (m.level > 0.5) { foldingDoors(m, F, { u0: 3.35, u1: 5.38, y0: 4.72, y1: 6.78, o: low - 0.13, look: BROWNWOOD, seams: [4.365], hinges: [[], []] }); for (const u of [3.2, 5.53]) m.box(F, u - 0.08, u + 0.08, low, low + 0.05, FOOT, 6.9, TRIM); } else m.flat(F, [[3.35, 0.03, 4.72], [5.38, 0.03, 4.72], [5.38, 0.03, 6.78], [3.35, 0.03, 6.78]], [0, 1, 0], BROWNWOOD);
  dormer(m, ROOF, { u0: 0.8, u1: 5.5, o: -1.12, foot: 10.5, lid: 12.0, thick: 0.26, over: 0.2, look: HUNG, cheeks: HUNG, cover: PALE, holes: [win(1.25, 2.62, 10.82, 11.84, [0.33], lid), win(3.6, 4.98, 10.82, 11.84, [0.5], lid)] });
  dormer(m, ROOF, { rear: true, u0: -5.2, u1: -0.3, o: 7.3, foot: 10.5, lid: 12.05, thick: 0.28, over: 0.16, look: HUNG, cheeks: HUNG, cover: PALE, holes: [behind(0.95, 2.35, 10.85, 11.88, [0.5], lid), behind(3.3, 4.7, 10.85, 11.88, [0.5], lid)] });
  rowGround(m);
  if (fine) pipeRun(m, F, [[5.97, 0.07, 9.4], [5.97, 0.07, 4.5]], gloss(0x3a3b3d, 'black'), 0.04);
}

// 992433969: white down to the ground, panels on its roof, two white dormers in front and one long one behind; the old stack on the wall it shares with the house to the west.
function middle(m) {
  const fine = m.level > 1, k = uncutWalls(m), door = halfDoor(6.5, 7.32, 4.72, 6.68, TRIM, { frame: TRIM, step: false });
  shell(m, [J[1], J[2]], { ...ROOF, look: WHITE, seed: 17, sides: [{ verge: of('slate', 0x6d675f) }], front: [win(7.6, 10.35, 8.2, 9.1, [0.22, 0.78]), win(12.85, 14.6, 8.2, 9.08, [0.66]), door, win(7.7, 10.4, 5.6, 6.62, [0.22, 0.78]), hole(13.02, 14.88, 4.72, 6.85, 0.14)], back: [win(7.55, 7.95, 8.4, 8.95), win(8.2, 9.2, 8.45, 9.3, [0.5]), win(12.95, 13.5, 8.4, 9.2), win(13.7, 14.1, 8.45, 8.95)] });
  upAndOver(m, F, { u0: 13.02, u1: 14.88, y0: 4.72, y1: 6.85, o: m.level < 1 ? 0.14 : 0, deep: 0.12, look: GREYDOOR });
  const white = { look: TRIM, cheeks: BARK, foot: 10.5, lid: 12.06 }, back = { rear: true, foot: 10.5, o: 7.3 };
  dormer(m, ROOF, { ...white, u0: 7.3, u1: 10.6, o: -1.35, holes: [win(7.48, 8.2, 10.9, 11.78, [], lid), win(8.34, 9.52, 10.9, 11.78, [], lid), win(9.66, 10.4, 10.9, 11.78, [], lid)] }); dormer(m, ROOF, { ...white, u0: 12.65, u1: 14.75, o: -1.35, holes: [win(12.85, 13.78, 10.9, 11.78, [], lid), win(13.94, 14.58, 10.9, 11.78, [], lid)] });
  dormer(m, ROOF, { ...back, u0: -14.5, u1: -6.7, lid: 11.98, thick: 0.24, over: 0.16, look: HUNG, cheeks: HUNG, edge: TAN, cover: of('concrete', 0xb9a78c), holes: [behind(8.15, 9.6, 10.65, 11.78, [0.5], lid), behind(11.2, 13.0, 10.65, 11.78, [0.62], lid)] }); if (fine) m.box(FB, -14.53, -14.4, 7.28, 7.34, 10.3, 11.98, TRIM);
  solarPanels(m, F, { u0: 7.25, u1: 12.35, top: [-0.98, 10.57], foot: [-0.05, 9.77], across: 3, lift: 0.09 });
  // the two floors built out behind, their roof running down from the eave
  const [a, b, o, y] = [9.95, 12.75, -10.55, 8.2], top = [[o, y], [BACK, 9.62]]; for (const [u, s] of [[a, -1], [b, 1]]) laidFlank(k, F, u, s, { o0: o, o1: BACK, y0: FOOT, top }, { look: WHITE }, 21); laidWall(k, FB, { u0: -b, u1: -a, o: -o, y0: FOOT, top: [[-b, y], [-a, y]] }, { look: of('render', 0xb8a88f), holes: [behind(11.2, 12.4, 7.2, 8.0, [0.5])] }, 1, 23);
  hippedSlope(m, FB, -b - 0.1, -a + 0.1, [-BACK, 9.7], [-o + 0.16, 8.13], { ...old(a, b, 27), afar: of('slate', 0x6d675f) }); bed(m, FB, [[-b - 0.1, -BACK, 9.7], [-a + 0.1, -BACK, 9.7], [-a + 0.1, -o + 0.16, 8.13], [-b - 0.1, -o + 0.16, 8.13]]); if (m.level > 0.5) { for (const [u, s] of [[a - 0.1, -1], [b + 0.1, 1]]) m.flat(F.across(u, 0, s), [[s * -o * -1, 0.01, y + 0.04], [s * BACK, 0.01, 9.72], [s * BACK, 0.01, 9.52], [s * -o * -1, 0.01, y - 0.16]], [0, 1, 0], TRIM); m.box(FB, -b - 0.1, -a + 0.1, -o, -o + 0.14, 7.98, 8.1, TRIM, { under: true }); }
  wornStack(m, F, [5.62, 6.95, -3.65, -2.75, 11.9, 13.5], { look: of('render', 0xe2ded2), skirt: 12.75, slump: 0.02 }); for (const u of [5.95, 6.65]) plainPot(m, F, u, -3.2, 13.5, { high: 0.27, look: of('pantile', 0x6b4a3c) }); if (fine) aerial(m, F, 7.03, -3.2, 13.0, 1.5, -1);
}

// 992433970: cream, its roof a hand higher, two white dormers; plain slates behind.
function east(m) {
  const k = uncutWalls(m), doors = [[15.95, 17.7], [22.3, 24.35]], [p, q] = [J[2] + 0.03, J[3]];
  shell(m, [p, q], { ...HIGH, look: CREAM, lookBack: GREYED, seed: 31, sides: [{ look: DARK }], slates: { growth: [0x8f7a58, 0x84704f, 0x9a6f4c, 0x8c5f42], grown: (u, v) => WORN(u, v) + (v > 1.15 && v < 1.75 && ((u > 17.3 && u < 19.7) || (u > 21.6 && u < 23.9)) ? 0.55 : 0) }, front: [win(17.62, 20.02, 8.45, 9.35, [0.25, 0.76]), win(21.22, 21.88, 8.42, 9.32), win(22.62, 24.48, 8.45, 9.35, [0.67]), ...doors.map(([a, b]) => hole(a, b, 4.72, 7.02, 0.2)), win(19.1, 20.05, 5.95, 7.0, [0.5])], back: [win(17.45, 18.6, 8.45, 9.35, [0.5]), win(18.8, 19.2, 8.6, 9.2), win(21.3, 21.75, 8.4, 9.05), win(23.9, 24.35, 8.75, 9.1), win(17.0, 17.8, 5.7, 6.8, [0.5]), { ...halfDoor(22.0, 22.8, 4.75, 6.8, TRIM, { step: false }) }, win(23.5, 24.2, 6.05, 6.9, [0.5])] });
  for (const [a, b] of doors) if (m.level > 0.5) foldingDoors(m, F, { u0: a, u1: b, y0: 4.72, y1: 7.02, o: -0.17, look: DARKDOOR, seams: [(a + b) / 2], hinges: [[], []] }); else m.flat(F, [[a, 0.15, 4.72], [b, 0.15, 4.72], [b, 0.15, 7.02], [a, 0.15, 7.02]], [0, 1, 0], DARKDOOR);
  const white = { look: TRIM, cheeks: TRIM, foot: 10.72, lid: 12.28, thick: 0.18 }; for (const [u0, u1] of [[17.05, 19.85], [21.3, 24.05]]) { const d = u1 - u0; dormer(m, HIGH, { ...white, u0, u1, o: -1.42, holes: [[0.09, 0.26], [0.33, 0.68], [0.76, 0.92]].map(([a, b]) => win(u0 + d * a, u0 + d * b, 11.0, 11.9, [], lid)) }); }
  if (m.level > 1) { pipeRun(m, F, [[24.88, 0.18, 9.6], [24.88, 0.07, 9.3], [24.88, 0.07, 4.5]], TRIM, 0.045); pipeRun(m, F, [[17.8, 0.02, 8.25], [17.8, 0.06, 8.2], [17.8, 0.06, 4.6]], TRIM, 0.03); }
  if (m.level > 0.5) m.skylight(FB, { u0: -24.3, u1: -23.75, mid: 4.1, ridge: 13.3, o: 8.78, y: 9.78, from: 0.5, to: 0.66 });
}

// 992433947: the store's stone gable with its dark door, the flat roof between, and the tall house hipped at its back; in front of them the boarded gate and the white door by the row's end.
const ST = { mid: 3.53, top: 8.98, eave: 7.12, o: -0.13, back: -7.9 }, H = { a: 9.35, b: 17.08, mid: 13.22, top: 12.11, eave: 9.2, o: -0.4, n: -10.75 }, GREYS = { slate: [0x45474a, 0x4c4e51, 0x3e4043, 0x535456], growth: [0x605e52, 0x595850, 0x686456], grown: lichen({ ridge: 0.15, all: 0.06 }), vary: 0.18 }, UMBER = { slate: [0x4a443e, 0x524b44, 0x423d38, 0x595148], growth: [0x6a5f4e, 0x605647], grown: lichen({ ridge: 0.3, all: 0.1 }), vary: 0.2 };
function store(m) {
  const k = uncutWalls(m), fine = m.level > 1, W = { worn: RUBBLE }, { mid, top, eave, o, back } = ST, u1 = 6.15, fall = (top - eave) / mid, low = top - fall * (u1 - mid), line = [[0, eave + 0.03], [mid, top + 0.03], [u1, low + 0.03]];
  // the gable: a dark door, rough timber over where a wide opening has been filled
  laidWall(k, S, { u0: 0, u1, o, y0: FOOT, top: line }, { ...W, holes: [hole(1.8, 2.72, 4.75, 6.8, 0.2)] }, 1, 41); m.flat(S, [[1.8, m.level < 1 ? o + 0.04 : o - 0.17, 4.75], [2.72, m.level < 1 ? o + 0.04 : o - 0.17, 4.75], [2.72, m.level < 1 ? o + 0.04 : o - 0.17, 6.8], [1.8, m.level < 1 ? o + 0.04 : o - 0.17, 6.8]], [0, 1, 0], DARKDOOR);
  if (fine) m.box(S, 2.2, 4.35, o - 0.1, o + 0.035, 7.42, 7.68, of('boards', 0x8a6748), { under: true });
  laidFlank(k, S, 0, -1, { o0: -12, o1: o, y0: FOOT, top: eave - 0.05 }, W, 43); laidFlank(k, S, u1, 1, { o0: back, o1: o, y0: 7.0, top: low - 0.05 }, W, 45); laidWall(k, SB, { u0: -u1, u1: 0, o: -back, y0: 7.0, top: [[-u1, low - 0.05], [-mid, top - 0.06], [0, eave - 0.05]] }, { look: of('render', 0x8f8678) }, 1, 47);
  for (const [s, e] of [[-1, mid + 0.1], [1, u1 - mid + 0.1]]) { const g = S.across(mid, 0, s), a = s < 0 ? back : -o, b = s < 0 ? o : -back; hippedSlope(m, g, Math.min(a, b), Math.max(a, b), [0, top], [e, top - fall * e], { ...UMBER, afar: of('slate', 0x4c463f), seed: 49 + s }); bed(m, g, [[Math.min(a, b), 0, top], [Math.max(a, b), 0, top], [Math.max(a, b), e, top - fall * e], [Math.min(a, b), e, top - fall * e]]); if (m.level > 0.5) m.flat(g, [[Math.min(a, b), e, top - fall * e - 0.16], [Math.max(a, b), e, top - fall * e - 0.16], [Math.max(a, b), e, top - fall * e], [Math.min(a, b), e, top - fall * e]], [0, 1, 0], s < 0 ? DARK : TRIM); }
  if (m.level > 0.5) coping(m, S, o, { mid, top, ends: [[0, eave], [u1, low]], up: 0.13, wide: 0.3, look: of('concrete', 0xb9af99) }); if (fine) m.box(S, mid - 0.11, mid + 0.11, back, o - 0.3, top - 0.02, top + 0.08, CREST);
  // the flat roofs: behind the store and between it and the house
  const felt = (u0, u2, o0, o1, y) => { if (m.level < 1) m.box(S, u0, u2, o0, o1, y - 0.2, y, SLAB, { under: true, back: true }); else edgedFelt(m, S, { u0, u1: u2, o0, o1, y, look: SLAB, edge: TRIM, high: 0.2, over: 0.05 }); m.flat(S, [[u0, o0, y - 0.21], [u2, o0, y - 0.21], [u2, o1, y - 0.21], [u0, o1, y - 0.21]], [0, 0, -1], DARK); };
  felt(0, u1, -12, back, 7.2); felt(u1, H.a, -12, -0.5, 7.15); laidWall(k, SB, { u0: -H.a, u1: 0, o: 12, y0: FOOT, top: [[-H.a, 7.0], [0, 7.0]] }, { worn: DUN }, 1, 53);
  // the dark place under it and under the house's gable: old boards well back, one post
  if (m.level > 1) uprightBoards(m, S, { u0: u1, u1: H.b, o: -1.5, y0: FOOT, top: [[u1, 7.0], [H.b, 7.0]], tones: [0x2c2622, 0x332c27, 0x27221f, 0x393029], look: of('boards', 0x2c2622), wide: 0.15, seed: 7 }); else m.wall(S, { u0: u1, u1: H.b, o: -1.5, y0: FOOT, top: [[u1, 7.0], [H.b, 7.0]], look: of('boards', 0x2c2622) });
  laidFlank(k, S, u1, 1, { o0: -1.5, o1: o, y0: FOOT, top: 7.0 }, W, 55); if (m.level > 0.5) for (const u of [9.4, 13.2, 16.95]) m.box(S, u - 0.09, u + 0.09, -0.7, -0.52, FOOT, 6.75, of('boards', 0x5b5046), { back: true });
}
function tall(m) {
  const k = uncutWalls(m), { a, b, mid, top, eave, o, n } = H, PALE_WALL = of('render', 0xe9e8e1), y = eave - 0.06, pent = [[n, y], [o, y]], dark = { frame: 0.06, deep: 0.12 };
  laidWall(k, S, { u0: a, u1: b, o, y0: 6.68, top: [[a, y], [mid, top - 0.08], [b, y]] }, { look: PALE_WALL }, 1, 61); m.flat(S, [[a, -1.5, 6.68], [b, -1.5, 6.68], [b, o, 6.68], [a, o, 6.68]], [0, 0, -1], DARK);
  laidFlank(k, S, a, -1, { o0: n, o1: o, y0: 6.9, top: pent }, { look: of('render', 0xd6d7d2), holes: [win(-2.42, -1.8, 7.68, 9.02, [], dark), win(-1.32, -0.7, 7.68, 9.02, [], dark), win(-5.9, -5.0, 7.9, 8.8, [0.5]), win(-8.6, -7.9, 7.9, 8.8)] }, 63); laidFlank(k, S, b, 1, { o0: n, o1: o, y0: FOOT, top: pent }, { look: PALE_WALL }, 65);
  laidWall(k, SB, { u0: -b, u1: -a, o: -n, y0: FOOT, top: [[-b, y], [-a, y]] }, { worn: DUN }, 1, 67);
  const over = 0.15; hippedRoof(m, S, { u0: a, u1: b, o0: o, o1: n, R: [[mid, o + over], [mid, -7.42]], top, eave, over, ...GREYS, seed: 71, sides: ['right', 'back', 'left'], fascia: TRIM, hips: of('concrete', 0x77736a) });
  bed(m, SB, [[-mid, 7.42, top], [-mid + 0.001, 7.42, top], [-a + over, -n + over, eave - 0.1], [-b - over, -n + over, eave - 0.1]]); for (const s of [-1, 1]) { const g = S.across(mid, 0, s), w = mid - a + over; bed(m, g, [[s * -(o + over), 0, top], [s * 7.42, 0, top], [s * (-n + over), w, eave - 0.1], [s * -(o + over), w, eave - 0.1]]); }
  if (m.level > 0.5) { const L = S.across(mid, 0, -1); for (const [p, q] of [[-3.9, -3.1], [-2.0, -1.2]]) m.skylight(L, { u0: p, u1: q, mid: 0, ridge: top, o: mid - a, y: eave, from: 0.14, to: 0.38 }); }
  for (const [p, r] of [[a, mid], [mid, b]]) { const h = (u) => top - ((top - eave) * Math.abs(u - mid)) / (u < mid ? mid - a : b - mid); m.flat(S, [[p, o + over + 0.01, h(p) - 0.16], [r, o + over + 0.01, h(r) - 0.16], [r, o + over + 0.01, h(r) + 0.02], [p, o + over + 0.01, h(p) + 0.02]], [0, 1, 0], TRIM); m.flat(S, [[p, o, h(p) - 0.14], [r, o, h(r) - 0.14], [r, o + over, h(r) - 0.14], [p, o + over, h(p) - 0.14]], [0, 0, -1], TRIM); }
}
function gate(m) { // between the row's end and the store: a tall boarded gate gone green, then a white door in its frame
  if (m.level < 1) { m.box(S, -3.9, -2.2, -0.3, -0.15, FOOT, 7.0, of('boards', 0x5f5c40), { back: true }); m.box(S, -2.2, 0, -0.3, -0.13, FOOT, 7.0, TRIM, { back: true }); return; }
  uprightBoards(m, S, { u0: -3.55, u1: -2.25, o: -0.2, y0: 4.6, top: [[-3.55, 6.95], [-2.25, 6.95]], tones: [0x6b6546, 0x5d5a40, 0x77704f, 0x66603f], look: of('boards', 0x66603f), wide: 0.14, seed: 3 }); m.box(S, -3.55, -2.25, -0.26, -0.2, 4.6, 6.95, of('boards', 0x5d5a40), { back: true });
  for (const u of [-3.62, -2.2]) m.box(S, u - 0.07, u + 0.07, -0.3, -0.12, FOOT, 7.05, of('boards', 0x4c4836), { back: true });
  m.wall(S, { u0: -2.13, u1: 0, o: -0.15, y0: FOOT, top: [[-2.13, 7.0], [0, 7.0]], look: TRIM }); m.box(S, -2.13, 0, -0.35, -0.16, FOOT, 7.0, TRIM, { back: true }); if (m.level > 1) { foldingDoors(m, S, { u0: -1.98, u1: -0.16, y0: 4.72, y1: 6.84, o: -0.13, look: TRIM, seams: [], hinges: [[], []] }); m.box(S, -1.08, -1.06, -0.13, -0.122, 4.72, 6.84, of('concrete', 0x9a9c9c)); m.box(S, -2.16, 0.02, -0.38, -0.08, 7.0, 7.07, LEAD, { under: true, back: true }); }
}
export const DORMER_ROW = { 992433968: built(west), 992433969: built(middle), 992433970: built(east), 992433947: built((m) => { store(m); tall(m); gate(m); }) };
