// The long white house with solar panels below the Garrison, Hugh Town (OpenStreetMap 232762427), and the bungalow above it (233006950) with the small outbuilding beside that (992434114).
// Read from P447 (2015), P444 and P210 over the bay and P445, a long lens that shows the panels and the top windows; the four solved together with each other and with the laser survey's roofs, corners within about 1 pixel. P92 shows the long house's lowest floor.
// Judged, for no photograph shows them: both houses' backs, the long house's south end above its porch, the doors of its porches, most of its lowest floor, the bungalow's north end and the outbuilding's door and window.
// S: the long house, B: the bungalow, O: the outbuilding; in each u runs along the front from south to north and o out to the east. Heights are above mean sea level.
import { lichen } from '../recipes.js';
import { Frame } from '../parts.js';
import { built, gloss, mirrored, of } from '../kit/basics.js';
import { pipeRun } from '../kit/fittings.js';
import { uncutWalls } from '../kit/parapets.js';
import { eaveBoards, hippedRoof, slatedFace, solarPanels } from '../kit/roofs.js';
import { gabledBlock, laidFlank, laidWall } from '../kit/walls.js';
import { casement, sillsAt } from '../kit/windows.js';

const S = new Frame(145.3, -555.3, 0.3263, -0.9453), B = new Frame(120.9, -563.5, -0.0814, -0.9967), O = new Frame(115.2, -552.8, 0, -1);
const WALL = of('render', 0xf0efec), WHITE = gloss(0xf3f4f3), SILL = of('render', 0xf2f1ee), COPE = of('render', 0xe9e7e1), FLOOR = of('concrete', 0x9a9890), STEP = of('concrete', 0x98948a), DARK = gloss(0x34302d, 'brown', 150);
const CELLS = of('render', 0x253567), SILVER = of('render', 0x8b95a5); // matt, or a low sun turns them white
const light = (u0, u1, y0, y1, split = [], vent = [0], more) => casement(u0, u1, y0, y1, { split, vent }, more), twin = (u, w, y0, y1) => light(u - w / 2, u + w / 2, y0, y1, [0.5], [0, 0.72]);
const door = (u0, u1, y0, y1, paint = WHITE, leaf = 'half') => ({ u0, u1, y0, y1, style: 'door', leaf, panes: [1, 1], paint, deep: 0.1, sill: false, step: false });
const flat = (u0, u1, y) => [[u0, y], [u1, y]];

// ---- the long house: three floors, the lowest running on at both ends under a terrace
const FOOT = 9.2, DECK = 12.3, HEAD = 13.3, LONG = [-0.4, 21], UP = [2.8, 16.5], DEEP = -7.33, MID = -3.66, TOP = 18.8, EAVE = 17.13;
const slates = { slate: [0x524d4a, 0x5b5551, 0x494543, 0x625c57], growth: [0x9a7f3f, 0x8a7440, 0x82754f] };
const four = (y0, y1) => [light(4.04, 5.52, y0, y1, [0.37], [0, 0]), light(7.0, 9.25, y0, y1, [0.2, 0.79], [0, 0, 0]), light(10.6, 13.0, y0, y1, [0.2, 0.74], [0, 0, 0]), light(14.45, 15.9, y0, y1, [0.52], [0, 0])];

function longHouse(level) {
  const m = uncutWalls(level), some = m.level > 0.5, W = S.back(0, 0), front = [...four(15.68, 16.74), ...four(13.3, 14.35)], low = [door(17.35, 18.3, 9.55, 11.6, DARK, 'plain'), light(19.1, 20.1, 10.4, 11.5, [0.5], [0, 0])];
  const rear = [twin(5.0, 1.2, 15.7, 16.7), light(8.4, 9.0, 15.95, 16.7), twin(11.6, 1.2, 15.7, 16.7), twin(14.9, 1.2, 15.7, 16.7), twin(5.0, 1.2, 13.25, 14.3), twin(9.6, 1.6, 13.25, 14.3), twin(14.6, 1.2, 13.25, 14.3)], north = [light(-5.3, -4.7, 15.9, 16.72)];
  laidWall(m, S, { u0: LONG[0], u1: LONG[1], y0: FOOT, top: flat(...LONG, DECK) }, { look: WALL, holes: low }); laidWall(m, S, { u0: UP[0], u1: UP[1], y0: DECK, top: flat(...UP, EAVE) }, { look: WALL, holes: front });
  laidWall(m, W, { u0: -LONG[1], u1: -LONG[0], o: -DEEP, y0: FOOT, top: flat(-LONG[1], -LONG[0], DECK) }, { look: WALL }); laidWall(m, W, { u0: -UP[1], u1: -UP[0], o: -DEEP, y0: DECK, top: flat(-UP[1], -UP[0], EAVE) }, { look: WALL, holes: mirrored(rear) });
  for (const [u, way, y0, top, holes] of [[LONG[0], -1, FOOT, DECK], [LONG[1], 1, FOOT, DECK], [UP[0], -1, DECK, EAVE], [UP[1], 1, DECK, EAVE, north]]) laidFlank(m, S, u, way, { o0: DEEP, o1: 0, y0, top }, { look: WALL, holes });
  sillsAt(m, S, 0, [...front, low[1]], SILL, 0.09); if (some) sillsAt(m, W, -DEEP, mirrored(rear), SILL, 0.07);
  // the terraces: their floors, and white parapets round the three open sides, lower behind
  for (const [a, b, end] of [[LONG[0], UP[0], LONG[0]], [UP[1], LONG[1], LONG[1]]]) {
    m.flat(S, [[a, DEEP, DECK + 0.01], [b, DEEP, DECK + 0.01], [b, 0, DECK + 0.01], [a, 0, DECK + 0.01]], [0, 0, 1], { ...FLOOR, whole: true }); const e = end === a ? [a, a + 0.2] : [b - 0.2, b];
    for (const [u0, u1, o0, o1, y] of [[a, b, -0.2, 0, HEAD], [...e, DEEP + 0.2, -0.2, HEAD], [a, b, DEEP, DEEP + 0.2, 13.0]]) { m.box(S, u0, u1, o0, o1, DECK - 0.05, y, { ...WALL, whole: true }, { back: true }); if (some) m.box(S, u0 - 0.03, u1 + 0.03, o0 - 0.03, o1 + 0.03, y, y + 0.06, COPE, { under: true, back: true }); }
  }
  // the roof, its panels in two rows, and two small white vents below the ridge
  hippedRoof(m, S, { u0: UP[0], u1: UP[1], o0: 0, o1: DEEP, R: [[6.77, MID], [12.7, MID]], top: TOP, eave: EAVE, over: 0.17, ...slates, grown: lichen({ ridge: 0.45, all: 0.05, seed: 4 }), wide: 0.27, gauge: 0.2, fascia: WHITE, soffit: WHITE, bed: of('slate', 0x45423f), hips: of('concrete', 0x857757), seed: 4 });
  if (m.level < 1) for (const [f, a, b, o, way] of [[S, UP[0] - 0.17, UP[1] + 0.17, 0.17, 1], [S, UP[0] - 0.17, UP[1] + 0.17, DEEP - 0.17, -1]]) eaveBoards(m, f, a, b, o, 17.05, { look: WHITE, spout: null, way });
  const y = (o) => TOP - (TOP - EAVE) * (o - MID) / -MID, row = (u0, u1, o0, o1, across) => solarPanels(m, S, { u0, u1, top: [o0, y(o0)], foot: [o1, y(o1)], across, lift: 0.13, proud: 0.035, cells: CELLS, frame: SILVER }); row(5.6, 14.8, -0.98, 0.04, 9); row(7.15, 13.15, -2.35, -1.22, 6);
  if (m.level > 1) for (const u of [9.55, 11.95]) m.box(S, u - 0.07, u + 0.07, -2.75, -2.6, y(-2.6) - 0.1, y(-2.75) + 0.16, WHITE, { back: true });
  if (m.level > 1) for (const o of [0.1, DEEP - 0.13]) m.box(S, UP[0] - 0.1, UP[1] + 0.1, o, o + 0.03, 16.78, 17.0, WHITE, { under: true, back: true }); // the deep white board under the gutter
  if (some) pipeRun(m, S, [[3.42, 0.2, 16.95], [3.42, 0.06, 16.7], [3.42, 0.06, 9.5]], WHITE, 0.04);
  // a porch under a lean-to roof against each end, standing on the terraces
  porch(m, { u: UP[1], way: 1, out: 2.1, o0: -5.7, o1: -2.2, high: 15.0, low: 13.5, east: [door(16.95, 17.75, 12.34, 14.2)] }); porch(m, { u: UP[0], way: -1, out: 1.95, o0: -6.0, o1: -2.6, high: 14.85, low: 13.95, east: [light(1.15, 1.62, 13.32, 13.95), light(2.3, 2.72, 13.32, 14.25)] });
}
function porch(m, { u, way, out, o0, o1, high, low, east }) {
  const e = u + way * out, roof = (o, y = 0) => (way > 0 ? [[u, o, high + y], [e + 0.15, o, low - (0.15 * (high - low)) / out + y]] : [[e - 0.15, o, low - (0.15 * (high - low)) / out + y], [u, o, high + y]]), line = (s) => [[u, high - 0.05], [e, low - 0.05]].map(([p, q]) => [s * p, q]).sort((p, q) => p[0] - q[0]), a = Math.min(u, e), b = Math.max(u, e);
  laidWall(m, S, { u0: a, u1: b, o: o1, y0: DECK, top: line(1) }, { look: WALL, holes: east }); laidWall(m, S.back(0, 0), { u0: -b, u1: -a, o: -o0, y0: DECK, top: line(-1) }, { look: WALL }); laidFlank(m, S, e, way, { o0, o1, y0: DECK, top: low - 0.05 }, { look: WALL });
  const [p, q] = roof(o1 + 0.12), [r, s] = roof(o0 - 0.12); slatedFace(m, S, [p, q, s, r], { slates: { slate: [0x47494d, 0x4f5155, 0x404246], growth: [0x77735f], vary: 0.15 }, grown: () => 0.05, seed: 31 + way });
  const board = (o, n) => { const [i, j] = roof(o, 0.03), [k, l] = roof(o, -0.16); for (const d of [1, -1]) m.flat(S, [k, l, j, i].map(([x, , h]) => [x, o + (d * n > 0 ? 0.03 * n : 0), h]), [0, d, 0], { ...WHITE, whole: true }); }; if (m.level > 1) m.box(S, Math.min(e, e + 0.17 * way), Math.max(e, e + 0.17 * way), o0 - 0.1, o1 + 0.1, low - 0.24, low - 0.13, WHITE, { under: true, back: true }); board(o1 + 0.12, 1); board(o0 - 0.12, -1); // white boards up both verges
}

// ---- the bungalow: a main block under a hipped roof, and a lower wing across behind it that stands out at both ends
const [b0, b1, W0, W1] = [0.09, 9.26, -1.65, 11.13], F = -0.26, K = -7.45, I = -3.6, LOW = 14.5, FL = 15.05, E = 18.25, browned = { slate: [0x4f4641, 0x584e48, 0x463e3a, 0x60564f], growth: [0x756a55, 0x6a614f, 0x7d7051] };
function bungalow(level) {
  const m = uncutWalls(level), some = m.level > 0.5, W = B.back(0, 0), wall = (f, u0, u1, o, holes) => laidWall(m, f, { u0, u1, o, y0: LOW, top: flat(u0, u1, E - 0.03) }, { look: WALL, holes });
  const big = { paint: DARK, frame: 0.055 }, front = [light(0.18, 0.56, 16.85, 17.42), light(0.75, 2.25, FL, 17.42, [0.5], [0, 0], big), light(2.42, 3.7, 16.55, 17.42, [0.5], [0, 0]), light(3.92, 5.0, FL, 17.35, [0.5], [0, 0], big), light(5.35, 5.9, 16.8, 17.42), light(6.05, 7.9, FL, 17.42, [0.33, 0.67], [0, 0, 0], big)];
  const rear = [twin(0.2, 1.1, 16.3, 17.4), twin(3.1, 1.1, 16.3, 17.4), door(4.9, 5.75, FL + 0.25, 17.3), light(6.9, 7.4, 16.75, 17.4), twin(9.6, 1.2, 16.3, 17.4)].map((h) => h), corner = light(-1.53, -0.8, 16.5, 17.45), glass = light(9.5, 10.95, FL, 17.35, [0.5], [0, 0], big);
  wall(B, b0, b1, F, front); wall(W, -W1, -W0, -K, mirrored(rear)); wall(B, W0, b0, I, [corner]); wall(B, b1, W1, I, [glass]);
  const end = (u, way, o0, o1, holes) => laidFlank(m, B, u, way, { o0, o1, y0: LOW, top: E - 0.03 }, { look: WALL, holes }); end(W0, -1, K, I, [light(-7.1, -6.6, 16.5, 17.45), light(-4.9, -3.72, 16.5, 17.45, [0.5], [0, 0])]); end(W1, 1, K, I, [light(-6.2, -5.0, 16.4, 17.4, [0.5], [0, 0])]); end(b0, -1, I, F, [door(-3.4, -2.55, FL, 17.2, DARK, 'plain')]); end(b1, 1, I, F, [light(-2.6, -1.5, 16.4, 17.4, [0.5], [0, 0])]);
  sillsAt(m, B, F, front.filter((h) => h.y0 > 16), SILL, 0.07); sillsAt(m, W, -K, mirrored(rear.filter((h) => h.style !== 'door')), SILL, 0.07); if (some) for (const [u0, u1, o] of [[0.65, 2.35, F], [3.85, 5.1, F], [5.95, 8.0, F], [9.65, 10.85, I]]) m.box(B, u0, u1, o, o + 0.5, LOW, FL - 0.02, STEP, { back: true });
  // the roofs: the back of both is one slope, so the wing's is laid whole and only the peak of the main one above it
  const how = { ...browned, over: 0.35, eave: E, wide: 0.27, gauge: 0.2, fascia: gloss(0x4b4744, 'brown'), soffit: of('render', 0x5d5953), bed: of('slate', 0x45413d), hips: of('concrete', 0x7d7468) };
  hippedRoof(m, B, { ...how, u0: W0, u1: W1, o0: I, o1: K, R: [[0.27, -5.525], [9.2, -5.525]], top: 19.51, grown: lichen({ ridge: 0.15, all: 0.1, seed: 9 }), seed: 9 });
  hippedRoof(m, B, { ...how, u0: b0, u1: b1, o0: F, o1: K, R: [[3.62, -3.86], [5.73, -3.86]], top: 20.58, sides: ['front', 'left', 'right'], grown: lichen({ ridge: 0.15, all: 0.14, seed: 13 }), seed: 13 });
  slatedFace(m, B, [[3.62, -3.86, 20.58], [5.73, -3.86, 20.58], [7.45, -5.56, 19.47], [1.95, -5.56, 19.47]], { slates: { ...browned }, wide: 0.27, gauge: 0.2, seed: 17 });
  if (m.level < 1) { eaveBoards(m, B, b0 - 0.35, b1 + 0.35, F + 0.35, 18.03, { look: DARK, spout: null }); eaveBoards(m, B, W0 - 0.35, W1 + 0.35, K - 0.35, 18.03, { look: DARK, spout: null, way: -1 }); }
  // the white chimney, a slab on two low piers over its flues
  const C = [1.2, 2.4, -4.85, -3.95]; m.box(B, ...C, 18.4, 20.74, WALL, { back: true }); for (const [p, q] of [[C[0], C[0] + 0.3], [C[1] - 0.3, C[1]]]) m.box(B, p, q, C[2], C[3], 20.74, 20.97, WALL, { back: true }); m.box(B, C[0] - 0.05, C[1] + 0.05, C[2] - 0.05, C[3] + 0.05, 20.97, 21.07, COPE, { back: true, under: true });
}
function outbuilding(level) {
  const m = uncutWalls(level), front = [door(4.6, 5.45, 15.1, 16.8, DARK, 'plain'), light(1.6, 2.7, 15.85, 16.65, [0.5], [0, 0])];
  gabledBlock(m, O, { u0: 0, u1: 6.8, ridge: [-1.7, 17.85], front: { o: 0, eave: [0.2, 16.9] }, back: { o: -4.5, eave: [-4.7, 16.85] }, foot: 14.7, over: [0.12, 0.12], cover: of('slate', 0x7b7871), slates: { slate: [0x7b7871, 0x86837b, 0x716e68], growth: [0x989276, 0x8a8570], grown: lichen({ ridge: 0.2, all: 0.2, seed: 21 }), wide: 0.27, gauge: 0.2 }, crest: of('concrete', 0x85817a), fascia: WHITE, spout: gloss(0x55524e, 'grey'), barge: { look: WHITE, high: 0.15 }, seed: 21, walls: { front: { look: WALL, holes: front }, back: { look: WALL }, left: { look: WALL }, right: { look: WALL } } });
  sillsAt(m, O, 0, [front[1]], SILL, 0.06);
}

export const SOLAR_HOUSE = { 232762427: built(longHouse), 233006950: built(bungalow), 992434114: built(outbuilding) };
