// The houses in the lane behind the Tourist Information Centre at Porthcressa, Hugh Town: the granite house with white sashes (OpenStreetMap 232913840), the white house behind it with a flat-roofed side (232913833) and the small flat-roofed store (233006949).
// Read from P1150 (the granite front from the west) and P447 and P102 (the gables and backs from the hill), solved together with the laser survey (photo-tools/house).
// G: u along the granite front from its north end to its south, o out to the west. B: u along the white house's south gable from west to east, o out to the south. Heights are above mean sea level.
// Judged, for no photograph shows them: both north ends and the white house's back, left without openings; the lower right sash, all but its head behind the planting; the front of the low flat-roofed part and the store's door. Left out: the solar panels and sheds of the houses next door, the cars.
import { Frame } from '../parts.js';
import { PAINTS } from '../kit.js';
import { lichen } from '../recipes.js';
import { built, gloss, hexes, of, outward } from '../kit/basics.js';
import { laidStack } from '../kit/chimneys.js';
import { bargeLine, eaveBoards, edgedFelt, slateSlope } from '../kit/roofs.js';
import { gabledBlock, laidFlank, laidWall } from '../kit/walls.js';
import { casement, plankDoors } from '../kit/windows.js';

const WHITE = gloss(0xf0f1ee), LIME = of('render', 0xe6e4da), CREAM = of('render', 0xddd6c6), LEAD = of('concrete', 0x8e9698), FOOT = 4.3, BROWN = gloss(0x6b3a2c, 'brown');
const GRANITE = { stone: { tones: hexes([0x9a8e78, 0x8f836e, 0xa69a84, 0x94866f, 0xa0927b, 0x8a7f6d]), look: of('coursed', 0x988c77), mortar: of('concrete', 0x9f957f), high: [0.24, 0.4], long: [0.4, 1.15], rag: 0.012, joint: 0.004, swell: 0.004, rough: 0.006, split: 0.15, vary: 0.16 } };
const SLATES = { slate: [0x5c5d5e, 0x626261, 0x565758, 0x666563], growth: [0xa8823a, 0x7d7867, 0x96804c, 0x86806a], thick: 0.02, vary: 0.09 };

// The granite house: three sashes over two and a brown one, slates gone gold by the south stack; behind it a white wing of two floors under a flat roof, and a low one.
const G = new Frame(342.83, -483.42, -0.089, 0.996), L = 9.25, BACK = -4.8, WING = -7.75, FLAT = 10.05, RIDGE = [-2.5, 11.06];
function granite(m) {
  const sash = (a, b, p, q) => casement(a, b, p, q, { split: [], grid: [2, 2] }, { deep: 0.04, frame: 0.1, sill: true }), fine = m.level > 1, near = m.level > 2;
  const holes = [sash(1.93, 2.8, 7.9, 9.07), sash(4.18, 5.07, 7.9, 9.07), sash(6.43, 7.33, 7.9, 9.07), sash(1.98, 2.88, 5.95, 7.16), sash(6.48, 7.38, 5.95, 7.16), casement(4.2, 5.1, 6.24, 7.12, { split: [0.5] }, { paint: BROWN, frame: 0.07, deep: 0.1 })];
  gabledBlock(m, G, { u0: 0, u1: L, ridge: RIDGE, front: { o: 0, eave: [0.14, 9.5] }, back: { o: BACK, eave: [BACK, FLAT + 0.02] }, foot: FOOT, over: [0.06, 0.03], barge: { look: LEAD, high: 0.05 }, slates: { ...SLATES, grown: lichen({ ridge: 0.12, all: 0.03, seed: 4 }) }, cover: of('slate', 0x5d5e5f), crest: of('concrete', 0x7a6f58), spout: WHITE, fascia: WHITE, seed: 5, walls: { front: { ...GRANITE, holes }, left: { look: LIME }, right: { look: CREAM } } });
  m.pipe(G, 0.45, 0, 5.0, 9.4, WHITE); if (near) for (const h of holes) if (h.sill) m.box(G, h.u0 - 0.06, h.u1 + 0.06, 0, 0.07, h.y0 - 0.1, h.y0 - 0.01, of('concrete', 0x8c8373), { under: true });
  // the stacks: bare cement with a dark red pot, and one grown over with gold lichen
  const CEMENT = { look: of('concrete', 0x7d7768) }, GOLD = { look: of('concrete', 0xa28a4c) }; laidStack(m, G, { u0: 0.42, u1: 1.16, o0: -2.85, o1: -2.15, y0: 10.5, y1: 11.72 }, CEMENT, { look: CEMENT.look, over: 0.03, high: 0.07 }, [[0.79, -2.5, 'red']], of('concrete', 0x6e2f2c), 3); laidStack(m, G, { u0: 8.72, u1: 9.24, o0: -2.85, o1: -2.15, y0: 10.5, y1: 11.58 }, GOLD, { look: of('concrete', 0xad8f3f), over: 0.03, high: 0.07 }, [], of('concrete', 0x6e2f2c), 7);
  if (near) { m.flat(G, [[7.9, -2.3, 10.97], [L, -2.3, 10.97], [L, -1.75, 10.64], [8.7, -1.75, 10.64]], [0, 0.6, 1], { ...of('slate', 0xa07f35), whole: true }); }
  // the wing and the low part behind it
  const W = G.back(0, 0), pane = (a, b, p, q) => casement(a, b, p, q, { split: [] }, { frame: 0.06 }); laidWall(m, W, { u0: -L, u1: 0, o: -WING, y0: FOOT, top: [[-L, FLAT - 0.05], [0, FLAT - 0.05]] }, { look: CREAM, holes: [pane(4.58, 5.06, 8.58, 9.48), pane(6.62, 7.16, 8.55, 9.5), pane(7.26, 7.76, 8.55, 9.5)] }, -1, 11);
  laidFlank(m, G, L, 1, { o0: WING, o1: BACK, y0: FOOT, top: FLAT - 0.05 }, { look: CREAM, holes: [casement(-7.2, -6.1, 8.52, 9.55, { split: [0.5] })] }, 13); laidFlank(m, G, 0, -1, { o0: WING, o1: BACK, y0: FOOT, top: FLAT - 0.05 }, { look: LIME }, 14);
  edgedFelt(m, G, { u0: -0.1, u1: L + 0.12, o0: WING - 0.2, o1: BACK + 0.1, y: FLAT + 0.05, look: of('concrete', 0x9fa29f), edge: WHITE, high: 0.42, over: 0.06, sides: [false, true, true, true] });
  const low = 7.68, E = -11.6; laidWall(m, W, { u0: -4.6, u1: 0, o: -E, y0: FOOT, top: [[-4.6, low], [0, low]] }, { look: LIME }, -1, 15); for (const [u, way, n] of [[4.6, 1, 16], [0, -1, 17]]) laidFlank(m, G, u, way, { o0: E, o1: WING, y0: FOOT, top: low }, { look: LIME, holes: way > 0 ? [casement(-10.2, -9.2, 5.9, 6.9, { split: [0.5] })] : [] }, n);
  edgedFelt(m, G, { u0: 0, u1: 4.6, o0: E, o1: WING, y: low + 0.06, look: of('concrete', 0x8f9294), edge: WHITE, high: 0.16, over: 0.06, sides: [false, true, true, true] });
}

// The white house: one gable with slates falling to the east, a flat-roofed part run on from it to the west.
const B = new Frame(356.6, -473.06, 1, 0.009), D = -8.5, WIDE = 7.66, TOP = [4.93, 10.18], KNEE = [3.7, 9.2], EAVE = 8.4;
function white(m) {
  const line = [[0, 9.12], [KNEE[0], 9.14], [TOP[0], TOP[1] - 0.05], [WIDE, EAVE - 0.03]], holes = [casement(1.21, 2.08, 7.95, 8.9, { split: [0.5] }, { sill: true }), casement(5.68, 6.24, 7.1, 7.84, { split: [] }, { frame: 0.09 })];
  laidWall(m, B, { u0: 0, u1: WIDE, y0: FOOT, top: line }, { look: LIME, holes }, 1, 3); laidWall(m, B.back(0, 0), { u0: -WIDE, u1: 0, o: -D, y0: FOOT, top: line.map(([u, y]) => [-u, y]).reverse() }, { look: LIME }, -1, 4);
  laidFlank(m, B, 0, -1, { o0: D, o1: 0, y0: FOOT, top: 9.12 }, { look: LIME, holes: [casement(-4.16, -2.27, 7.55, 8.5, { split: [0.33, 0.67] })] }, 5); laidFlank(m, B, WIDE, 1, { o0: D, o1: 0, y0: FOOT, top: EAVE - 0.03 }, { look: LIME, holes: [casement(-2.6, -1.92, 7.25, 8.2, { split: [], grid: [2, 2] }, { sill: true, frame: 0.08 })] }, 6);
  const { g, s } = outward(B, 0, 1), a = Math.min(s * (D - 0.08), s * 0.08), b = -a + (s * (D - 0.08) + s * 0.08), kind = { ...SLATES, slate: [0x5d5650, 0x665e56, 0x534d49, 0x6e655b] }; slateSlope(m, g, { top: TOP, foot: [WIDE + 0.14, EAVE - 0.07], left: () => a, right: () => b, kind, gold: lichen({ ridge: 0.4, all: 0.08, seed: 6 }), seed: 8, wide: 0.27, eave: WHITE, trough: false }); eaveBoards(m, g, a, b, WIDE + 0.14, EAVE - 0.07, { deep: 0.15, inn: 0.16, look: WHITE, spout: PAINTS.black });
  const { g: h, s: t } = outward(B, 0, -1), c = Math.min(t * (D - 0.08), t * 0.08), d = Math.max(t * (D - 0.08), t * 0.08); slateSlope(m, h, { top: [-TOP[0], TOP[1]], foot: [-KNEE[0] + 0.02, KNEE[1]], left: () => c, right: () => d, kind, seed: 9, wide: 0.27, eave: WHITE, trough: false });
  edgedFelt(m, B, { u0: 0, u1: KNEE[0] + 0.1, o0: D, o1: 0, y: 9.18, look: of('concrete', 0x9a9d9b), edge: WHITE, high: 0.2, over: 0.07, sides: [true, true, true, false] });
  for (const [f, k, o] of [[B, 1, 0.08], [B.back(0, 0), -1, -D + 0.08]]) { const L2 = [[WIDE + 0.12, EAVE - 0.06], TOP, KNEE].map(([u, y]) => [k * u, y + 0.02]).sort((p, q) => p[0] - q[0]); bargeLine(m, f, L2, o, 0.15, WHITE); }
  m.mesh.bar(B.at(TOP[0], D - 0.05, TOP[1] + 0.02), B.at(TOP[0], 0.06, TOP[1] + 0.02), 0.07, of('concrete', 0x6f6458), m.level > 2 ? 8 : 4);
}

// The store: white walls under a flat roof of grey felt.
const C = new Frame(375.0, -470.4, -0.6 / 6.33, 6.3 / 6.33), LONG = 6.33, BROAD = 3.1;
function store(m) {
  const top = 7.28, back = C.back(0, 0); laidWall(m, C, { u0: 0, u1: LONG, y0: FOOT, top: [[0, top], [LONG, top]] }, { look: LIME }, 1, 2); laidWall(m, back, { u0: -LONG, u1: 0, o: BROAD, y0: FOOT, top: [[-LONG, top], [0, top]] }, { look: LIME }, -1, 3);
  laidFlank(m, C, 0, -1, { o0: -BROAD, o1: 0, y0: FOOT, top }, { look: LIME }, 4); laidFlank(m, C, LONG, 1, { o0: -BROAD, o1: 0, y0: FOOT, top }, { look: LIME }, 5);
  edgedFelt(m, C, { u0: 0, u1: LONG, o0: -BROAD, o1: 0, y: top + 0.08, look: of('concrete', 0x8c959c), edge: of('boards', 0x45494b), high: 0.14, over: 0.07 });
  if (m.level <= 0.5) m.box(C, -0.07, LONG + 0.07, -BROAD - 0.07, 0.07, top - 0.06, top + 0.08, of('boards', 0x45494b), { under: true, back: true }); // its edge is so much of so small a thing that it must be seen from afar too
  const { g, s } = outward(C, LONG, 1), q = [s * -2.75, s * -0.35].sort((x, y) => x - y); plankDoors(m, g, { u0: q[0], u1: q[1], y0: 5.05, y1: 6.95, leaves: [(q[0] + q[1]) / 2], tones: [0xdcdad0, 0xd4d2c7, 0xe2e0d7], seed: 6 });
}

export const PORTHCRESSA_LANE = { 232913840: built(granite), 232913833: built(white), 233006949: built(store) };
