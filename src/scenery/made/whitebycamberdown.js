// The white house beside Camberdown, Porthloo, St Mary's (OpenStreetMap 233103583): two floors under a hipped slate roof with a red ridge, two white dormers to the sea, a chimney near each end,
// a long flat-topped dormer and a low wing behind, a lean-to at the north end. Read from P133 and P125 over the harbour, P930 (2011) from Town Beach, which shows the lower floor, and P948 (2013) from the air, which shows the back;
// the four solved together with the laser survey and Camberdown's finished roofs, corners within about 1 pixel (15 to 30 cm). P92 shows the door between the two lower windows.
// Judged: what the small panes are, for a window is 4 pixels wide at best; the doors of the lean-to and the wing and their hidden windows; the north wall's window (P133 has a pale and a dark light there).
// u runs along the front from its north end, o out to the south-west; heights are above mean sea level.
import { lichen } from '../recipes.js';
import { hippedDormer } from '../kit.js';
import { Frame } from '../parts.js';
import { built, gloss, mirrored, of } from '../kit/basics.js';
import { slopedStack } from '../kit/chimneys.js';
import { downpipe } from '../kit/fittings.js';
import { eaveBoards, hippedRoof, pitchDormer, slatedFace } from '../kit/roofs.js';
import { laidFlank, laidWall } from '../kit/walls.js';
import { casement, sillsAt } from '../kit/windows.js';

const M = new Frame(915.12, -1112.32, 0.4942, 0.8693), L = 12.0, BACK = -8.95, FOOT = 6.5, EAVE = 12.77, TOP = 15.95, MID = -4.5, OVER = 0.12;
const WALL = of('render', 0xf3f2ee), WHITE = gloss(0xf5f6f5), SILL = of('render', 0xeeede8), SPOUT = gloss(0x4a4340, 'brown'), RED = of('pantile', 0xa9503a), LID = of('concrete', 0x9d918c);
const SLATES = { slate: [0x55545a, 0x5d5c61, 0x4c4b51, 0x656367], growth: [0x7c6d58, 0x86765c] }, CHEEK = of('slate', 0x55545a), BROWNED = of('slate', 0x7d716c), HIP = of('concrete', 0x66625f), BED = of('slate', 0x3f3f43);
const light = (u, w, y0, y1, split = [0.5], more) => casement(u - w / 2, u + w / 2, y0, y1, { split, vent: Array(split.length + 1).fill(0.33) }, { paint: WHITE, ...more });
const door = (u, w, y0, y1, leaf = 'glazed') => ({ u0: u - w / 2, u1: u + w / 2, y0, y1, style: 'door', leaf, paint: WHITE, deep: 0.1, sill: false, step: false });
const level = (u0, u1, y) => [[u0, y], [u1, y]], front = (o) => TOP + ((EAVE - TOP) * (o - MID)) / -MID;

function house(m) {
  const fine = m.level > 1, W = M.back(0, 0), wall = EAVE - 0.05;
  const upper = [light(3.02, 0.85, 10.55, 12.0), light(5.58, 0.44, 10.55, 12.0, []), light(6.42, 0.44, 10.55, 12.0, []), light(8.97, 0.85, 10.55, 12.0)], lower = [light(3.0, 1.15, 8.1, 9.55), door(6.0, 0.95, 7.62, 9.7), light(8.95, 1.15, 8.1, 9.55)];
  const rear = [light(8.1, 0.9, 10.65, 11.85), light(4.95, 0.9, 10.65, 11.85), light(1.85, 0.9, 10.65, 11.85), light(1.7, 0.9, 8.2, 9.4)];
  laidWall(m, M, { u0: 0, u1: L, y0: FOOT, top: level(0, L, wall) }, { look: WALL, holes: [...upper, ...lower] }); laidWall(m, W, { u0: -L, u1: 0, o: -BACK, y0: FOOT, top: level(-L, 0, wall) }, { look: WALL, holes: mirrored(rear) });
  laidFlank(m, M, 0, -1, { o0: BACK, o1: 0, y0: FOOT, top: wall }, { look: WALL, holes: [light(-2.2, 1.35, 10.6, 12.0)] }); laidFlank(m, M, L, 1, { o0: BACK, o1: 0, y0: FOOT, top: wall }, { look: WALL, holes: [light(-7.6, 0.8, 8.3, 9.4)] });
  sillsAt(m, M, 0, [...upper, lower[0], lower[2]], SILL, 0.08); sillsAt(m, W, -BACK, mirrored(rear), SILL, 0.08);
  // the roof: slates, grey hips, red tiles along the ridge only
  hippedRoof(m, M, { u0: 0, u1: L, o0: 0, o1: BACK, R: [[4.05, MID], [8.05, MID]], top: TOP, eave: EAVE, over: OVER, ...SLATES, grown: lichen({ ridge: 0.15, all: 0.06, seed: 5 }), wide: 0.27, gauge: 0.2, fascia: SPOUT, soffit: WHITE, bed: BED, hips: (side) => (side === 'ridge' ? RED : HIP), seed: 5 });
  if (m.level < 1) eaveBoards(m, M, -OVER, L + OVER, OVER, 12.55, { look: SPOUT, spout: null }); if (!fine) m.box(M, 4.0, 8.1, MID - 0.12, MID + 0.12, TOP - 0.1, TOP + 0.1, RED, { back: true });
  // two dormers to the sea, white fronts under small hipped roofs of slate
  for (const u0 of [4.15, 6.65]) { const u1 = u0 + 1.45, c = (u0 + u1) / 2, o = -0.35, y = front(o); hippedDormer(m, M, o, { a0: u0, a1: u1, u0, u1, y0: y + 0.03, step: y + 0.06, eave: 14.78, rise: 0.6, glass: [c - 0.34, c + 0.34, 13.42, 14.38], roof: (v) => front(v) + 0.03, look: WHITE, cheeks: CHEEK, cover: CHEEK, style: { split: [], grid: [1, 1] }, cap: RED, lip: 0.07 }); }
  // the long dormer behind, hung with slates: four windows under a lid that falls gently from the ridge
  { const four = [3.35, 5.05, 6.7, 8.2].map((u) => light(u, 0.95, 13.85, 14.95)); pitchDormer(m, W, { u0: -9.8, u1: -2.75, o: 8.45, ridge: [-MID, TOP], eave: [-BACK, EAVE], rise: 0.13, holes: mirrored(four), look: BROWNED, edge: WHITE, cover: LID, over: 0.15, high: 0.16, shut: true }); }
  // a white chimney near each end, standing in the sloping ends of the roof
  const stack = (u0, u1, pots, clay, seed) => slopedStack(m, M, [u0, u1, -5.3, -3.85], { foot: 12.7, top: 15.35, slope: [0.3, 0.26], pots, high: 0.45, look: WALL, cap: WALL, clay, seed }); stack(0.17, 0.97, 2, [0x9c4632, 0xa85540], 3); stack(11.05, 11.85, 2, [0xcf9a58, 0xbf8450], 6);
  for (const u of [0.25, L - 0.25]) downpipe(m, M, u, 0, 7.6, 12.5, WHITE);
  leanTo(m); wing(m);
}

// the lean-to against the north end, its roof falling away from the house
function leanTo(m) {
  const u0 = -2.9, o1 = -3.45, o0 = -9.3, hi = 10.6, lo = 9.65, y = (u) => hi + ((hi - lo) * u) / 2.9;
  laidWall(m, M, { u0, u1: 0, o: o1, y0: FOOT, top: [[u0, lo], [0, hi]] }, { look: WALL }); laidWall(m, M.back(0, 0), { u0: 0, u1: -u0, o: -o0, y0: FOOT, top: [[0, hi], [-u0, lo]] }, { look: WALL, holes: [door(1.3, 0.85, 7.3, 9.2, 'boards')] });
  laidFlank(m, M, u0, -1, { o0, o1, y0: FOOT, top: lo }, { look: WALL, holes: [light(-6.4, 1.0, 8.4, 9.3)] });
  slatedFace(m, M, [[-0.01, o1 + 0.1, hi + 0.07], [-0.01, o0 - 0.1, hi + 0.07], [u0 - 0.15, o0 - 0.1, y(u0 - 0.15) + 0.07], [u0 - 0.15, o1 + 0.1, y(u0 - 0.15) + 0.07]], { slates: SLATES, grown: lichen({ ridge: 0.1, all: 0.08, seed: 9 }), bed: BED, seed: 9 });
}

// the low wing behind, hipped at its far end; G runs out of the back of the house, its o to the south
const G = new Frame(M.at(7.62, BACK, 0)[0], M.at(7.62, BACK, 0)[2], 0.8693, -0.4942);
function wing(m) {
  const long = 5.35, half = 4.33, eave = 9.88, wall = eave - 0.04, B = G.back(0, 0);
  laidWall(m, G, { u0: 0, u1: long, o: half, y0: FOOT, top: level(0, long, wall) }, { look: WALL, holes: [light(2.9, 1.0, 8.2, 9.3)] }); laidWall(m, B, { u0: -long, u1: 0, o: half, y0: FOOT, top: level(-long, 0, wall) }, { look: WALL, holes: [light(-2.4, 1.0, 8.2, 9.3)] });
  laidFlank(m, G, long, 1, { o0: -half, o1: half, y0: FOOT, top: wall }, { look: WALL, holes: [light(-2.2, 1.2, 8.1, 9.3), light(2.2, 1.2, 8.1, 9.3), door(0, 0.9, 7.1, 9.15)] });
  hippedRoof(m, G, { u0: 0, u1: long, o0: half, o1: -half, R: [[0, 0], [1.6, 0]], top: 11.32, eave, over: 0.18, slate: [0x6b615d, 0x746963, 0x625955, 0x7c7068], growth: [0x8a7a5c, 0x7d6f58], grown: lichen({ ridge: 0.2, all: 0.14, seed: 12 }), wide: 0.27, gauge: 0.2, sides: ['front', 'right', 'back'], fascia: WHITE, soffit: WHITE, bed: BED, hips: HIP, seed: 12 });
}

export const WHITE_BY_CAMBERDOWN = { 233103583: built(house) };
