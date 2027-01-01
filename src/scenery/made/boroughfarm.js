// The stone house at Borough Farm, Tresco (OpenStreetMap 232660847): a long old house of great squared granite blocks in broad new pointing, under red clay pantiles, a lower part at its south end and a garden room of glass and stone against its front, as it stood in P1679.
// Read from P1679 (its north gable and front, along the lane), its camera solved with the laser survey, and P561 (the front from far off).
// u runs along the front from the main house's south end, northwards; o out from it to the east, towards the lane. Metres over mean sea. The plants that stand on the land, and the ground: tools/scenery/own/boroughfarm.json.
// Judged, not seen: the back and the south end (left without openings), the garden room's long east wall, the third upper window's near edge (a rain pipe hides it), and how far back the chimney stands.
import { Frame } from '../parts.js';
import { lichen, pantiles } from '../recipes.js';
import { LAYER } from '../textures.js';
import { built, gloss, hexes, of, surveyed } from '../kit/basics.js';
import { laidStack, turnedPot } from '../kit/chimneys.js';
import { bentPipe } from '../kit/fittings.js';
import { toyTractor } from '../kit/play.js';
import { leafMound, nasturtiums } from '../kit/planting.js';
import { upturnedInflatable } from '../kit/quayside.js';
import { gabledBlock, laidFlank, laidWall, OLD_RUBBLE } from '../kit/walls.js';
import { heapedWall, looseStone } from '../kit/yardwalls.js';
import { plant } from '../garden.js';
import OWN from './own.gen.js';

export const BOROUGHFARM = [-101.95, -4918.93, -0.0818, -0.9967];
const L = 13.67, FOOT = 18.9, RIDGE = [-2.48, 24.6], EAVE = [0.14, 22.82], REAR = [-4.9, 22.76], BACK = -4.77, S = -3.35, LOW = 23.38, ROOM = { u: 3.08, top: [0, 21.95], foot: [3.14, 20.68], out: 3.0 };
const BLUE = gloss(0x9dabb0, 'grey'), BLACK = gloss(0x1f2123, 'black'), SLAB = of('slate', 0x5b5448), SAND = of('concrete', 0xb39b74), BUFF = of('render', 0xb9ab92), RED = of('render', 0xb06a4c);
const GREYS = hexes([0x8a7a5f, 0x7e6f55, 0x958568, 0x74674d, 0x867658, 0x99896d, 0x6e6147]), TAN = hexes([0x9a8a6c, 0x8c7d61, 0xa6967a, 0x7f7157, 0x94805f, 0xab9b80]);
const stone = (hewn, more) => { const far = { ...OLD_RUBBLE, tones: hewn.tones, mortar: hewn.mortar, joint: 0.03, look: { ...of('coursed', 0x777777), color: [0, 1, 2].map((i) => hewn.tones[0][i] * 0.66 + hewn.mortar.color[i] * 0.34) } }; return { hewn, stone: far, look: far.look, block: of('ashlar', 0x877a64), ...more }; };
// The gable's blocks are larger and greyer than the front's; both stand in the same tan pointing.
const GABLE = { blockPale: 0.06, tones: GREYS, mortar: SAND, high: [0.2, 0.42], long: [1.0, 2.3], slips: 0.14, joint: 0.032, fit: true, pale: 0.03, cell: 0.1, out: 0.016, grow: 0.004, quoins: ['left'] }, FRONT = { ...GABLE, tones: TAN, high: [0.17, 0.36], long: [1.0, 2.2], slips: 0.24, joint: 0.032, quoins: ['right'] }, ROUGH = { ...FRONT, high: [0.12, 0.24], quoins: [] };
const GREAT = [[-0.96, 0, 20.14, 20.8], [-0.98, 0, 21.36, 21.95], [-2.42, -1.58, 20.88, 21.38], [-1.84, -1.0, 20.06, 20.52], [-2.72, -1.9, 20.05, 20.5], [-3.02, -2.5, 20.92, 21.43], [-1.22, -0.7, 22.14, 22.44]]; // the largest blocks of the gable, where they lie
const CLAY = [0xa8583c, 0xb36345, 0x9c4f36, 0xbb7050, 0xa55f45], tiles = (m, f, { u0, u1, top, foot, seed }) => pantiles(m, f, { u0, u1, top, foot, wide: 0.24, gauge: 0.32, clay: CLAY, growth: [0x8f5a42, 0xa0785c, 0x7d5543], grown: lichen({ ridge: 0.12, all: 0.08, seed }), under: 0x5a3226, seed });
const roofed = { foot: FOOT, cover: of('pantile', 0xa8583c), lay: tiles, crest: of('pantile', 0xa5573b), spout: BLACK, over: [0.1, 0.1], barge: { look: of('concrete', 0x9a6a50), high: 0.09 } };
const light = (u0, u1, y0, y1, more) => ({ u0, u1, y0, y1, make: 'casement', paint: BLUE, frame: 0.075, deep: 0.17, ajar: false, sill: false, ledge: SLAB, style: { split: [], grid: [1, 1] }, ...more });
const two = { style: { split: [], grid: [1, 2] } };
const HOLES = [light(9.98, 10.9, 21.8, 22.6), light(6.55, 7.48, 21.76, 22.56), light(3.35, 4.2, 21.9, 22.56), light(10.45, 11.37, 20.06, 21.24, two), light(6.68, 7.58, 20.4, 21.26), { u0: 8.7, u1: 9.5, y0: 19.42, y1: 21.28, style: 'door', leaf: 'boards', straps: false, paint: BLUE, frame: BLUE, deep: 0.17, sill: false }];

function house(m) {
  const f = new Frame(...BOROUGHFARM), fine = m.level > 1, gable = stone(GABLE), front = stone(FRONT);
  gabledBlock(m, f, { ...roofed, u0: 0, u1: L, ridge: RIDGE, front: { o: 0, eave: EAVE }, back: { o: BACK, eave: REAR }, seed: 3, walls: { front: { ...front, holes: HOLES }, back: front, left: front, right: { ...gable, blocks: GREAT } } });
  gabledBlock(m, f, { ...roofed, over: [0.1, 0], u0: S, u1: 0, ridge: [-2.48, LOW], front: { o: 0, eave: [0.06, 22.0] }, back: { o: BACK, eave: [-4.9, 22.02] }, spout: null, seed: 13, walls: { back: front, left: front } });
  if (fine) for (const h of HOLES.slice(0, 5)) m.box(f, h.u0 - 0.07, h.u1 + 0.07, -0.12, 0.07, h.y0 - 0.055, h.y0, SLAB, { under: true });
  // the chimney, rendered, a slab on it, a red pot under a dark cowl
  laidStack(m, f, { u0: 3.95, u1: 4.5, o0: -3.3, o1: -2.72, y0: 23.9, y1: 25.12 }, { look: BUFF }, { look: of('concrete', 0x9b917e), high: 0.07, over: 0.06 }, [], RED, 21);
  turnedPot(m, f, 4.22, -3.01, [[0.13, 25.15], [0.1, 25.4], [0.13, 25.42], [0.13, 25.46]], RED); turnedPot(m, f, 4.22, -3.01, [[0.1, 25.44], [0.09, 25.54], [0.2, 25.57], [0.18, 25.61], [0.01, 25.64]], of('render', 0x5a3f34));
  if (!fine) return;
  // gutters end in pale boxes at the gable; the front's rain pipe stands a hand off the wall where the garden room begins
  for (const [a, b, y] of [[0, 0.2, 22.66], [BACK - 0.16, BACK, 22.6]]) m.box(f, L - 0.12, L + 0.1, a, b, y, y + 0.16, of('render', 0xd6d2c6), { back: true, under: true });
  bentPipe(m, f, [[4.0, 0.18, 22.72], [4.0, 0.1, 22.5], [4.0, 0.1, 19.3]], BLACK, 0.042); m.box(f, 3.9, 4.02, 0, 0.16, 21.28, 21.5, BLACK, { back: true, under: true });
  // two poles in red and white rings, leaning by the door
  for (const [u, o, y, n] of [[8.15, 0.14, 19.95, 8], [9.45, 0.6, 19.35, 5]]) for (let i = 0; i < n; i++) m.mesh.bar(f.at(u, o - 0.006 * i, y + 0.145 * i), f.at(u, o - 0.006 * (i + 1), y + 0.145 * (i + 1)), 0.03, of('render', i % 2 ? 0xd9cfc4 : 0xb04a38), 7);
}

// The garden room: a low stone wall and a pier at its corner, glass between blue posts, a half-glazed door by the house, the roof of the same red tiles.
function gardenRoom(m) {
  const f = new Frame(...BOROUGHFARM), { u, top, foot, out } = ROOM, near = m.level > 2, fine = m.level > 1, slope = (o) => top[1] + ((foot[1] - top[1]) * o) / foot[0], w = stone(ROUGH), under = (o) => slope(o) - 0.08, G = 19.25;
  tiles(m, f, { u0: S - 0.1, u1: u + 0.12, top: [0, top[1]], foot, seed: 31 });
  laidWall(m, f, { u0: S, u1: u, o: out, y0: FOOT - 0.3, top: [[S, under(out)], [u, under(out)]] }, w, 1, 33); laidFlank(m, f, S, -1, { o0: 0, o1: out, y0: FOOT - 0.3, top: [[0, under(0)], [out, under(out)]] }, w, 35);
  laidFlank(m, f, u, 1, { o0: 0.92, o1: 2.28, y0: FOOT - 0.3, top: 19.9 }, w, 36); laidFlank(m, f, u, 1, { o0: 2.28, o1: out, y0: FOOT - 0.3, top: [[2.28, under(2.28)], [out, under(out)]] }, w, 37);
  const pane = (a, b, y0, seed) => m.flat(f, [[u - 0.07, a, y0], [u - 0.07, b, y0], [u - 0.07, b, under(b)], [u - 0.07, a, under(a)]], [1, 0, 0], m.level < 1 ? of('render', 0x3b3a30) : { layer: LAYER.render, color: [0.9, 0.9, 0.9], open: 7, seed, face: [0.6, 1], uv: () => [0.3, 0] });
  pane(0.05, 0.92, 19.9, 5); pane(0.92, 2.28, 19.9, 9); const post = (o0, o1, y0, y1, p = 0.05) => m.box(f, u - 0.09, u + p - 0.05, o0, o1, y0, y1, BLUE, { back: true, under: true });
  post(0.02, 0.9, G, 19.95, 0.03); if (m.level < 1) return; for (const [a, b] of [[0.02, 0.12], [0.82, 0.96]]) post(a, b, G, under((a + b) / 2)); post(0.12, 0.82, 21.1, 21.2); post(1.56, 1.62, 19.9, under(1.6)); post(2.21, 2.29, 19.9, under(2.25)); post(0.92, 2.32, 19.84, 19.92, 0.1);
  if (fine) { post(0.14, 0.21, 19.9, 21.1, 0.03); post(0.73, 0.8, 19.9, 21.1, 0.03); m.box(f, u, u + 0.06, 0.68, 0.82, 20.22, 20.25, BLACK, { back: true, under: true }); m.box(f, u - 0.9, u - 0.3, 1.35, 1.9, 19.88, 20.08, of('render', 0x3f9a78), { back: true }); } // a green box stands inside
  for (const e of [S - 0.11, u + 0.13]) { const d = e > 0 ? 1 : -1; m.flat(f, [[e, 0, slope(0) + 0.01], [e, foot[0], slope(foot[0]) + 0.01], [e, foot[0], slope(foot[0]) - 0.17], [e, 0, slope(0) - 0.17]], [d, 0, 0], { ...BLUE, whole: true }); m.flat(f, [[e, 0, slope(0) - 0.17], [e, foot[0], slope(foot[0]) - 0.17], [e - d * 0.14, foot[0], slope(foot[0]) - 0.17], [e - d * 0.14, 0, slope(0) - 0.17]], [0, 0, -1], BLUE); }
  m.box(f, S, u + 0.1, out, out + 0.12, slope(out) - 0.13, slope(out) - 0.03, BLACK, { back: true, under: true }); if (fine) { m.pipe(f, u - 0.1, out, 19, 20.6, BLACK); m.box(f, S - 0.1, u + 0.12, 0, 0.1, top[1] - 0.02, top[1] + 0.08, of('concrete', 0x9a9a92)); } if (near) m.box(f, 2.95, 3.9, 0.05, 0.95, FOOT, 19.27, of('ashlar', 0x8a7f6c));
}

// The land from the survey, every two metres, from u -6 and o -10.
const LAND = surveyed([[22.5, 22.1, 20.7, 19.8, 19.8, 19.5, 19.2, 18.9, 18.6, 17.9, 17.7], [22.2, 21.5, 19.9, 19.8, 19.8, 19.4, 19.2, 18.9, 18.4, 18.0, 17.7], [22.1, 21.2, 20.0, 19.9, 19.7, 19.3, 19.2, 18.8, 18.4, 18.1, 17.8], [22.0, 21.1, 20.2, 19.7, 19.5, 19.2, 19.1, 18.8, 18.4, 18.0, 17.6], [21.9, 20.7, 20.2, 19.8, 19.4, 19.1, 19.0, 18.7, 18.4, 18.0, 17.6], [22.0, 21.0, 20.4, 20.0, 19.5, 19.1, 19.1, 18.7, 18.3, 17.9, 17.6], [21.9, 21.6, 20.7, 20.1, 19.7, 19.3, 19.2, 18.8, 18.3, 18.0, 17.5], [22.0, 21.8, 20.4, 20.0, 19.7, 19.4, 19.2, 18.9, 18.3, 18.0, 17.5], [22.0, 21.7, 20.6, 20.1, 19.7, 19.4, 19.2, 18.8, 18.4, 18.1, 17.6], [21.9, 21.2, 20.6, 20.2, 19.8, 19.4, 19.1, 18.7, 18.4, 18.0, 17.6], [21.7, 21.1, 20.4, 20.1, 19.8, 19.4, 19.1, 18.7, 18.4, 18.0, 17.6], [21.7, 21.2, 20.8, 20.3, 19.9, 19.5, 19.1, 18.6, 18.3, 18.0, 17.6], [21.8, 21.3, 20.9, 20.5, 20.0, 19.5, 19.1, 18.7, 18.3, 17.9, 17.6], [21.9, 21.4, 21.0, 20.7, 20.3, 19.8, 19.2, 18.7, 18.3, 17.9, 17.5], [21.9, 21.4, 21.0, 20.6, 20.5, 20.1, 19.2, 18.8, 18.5, 18.0, 17.5], [21.9, 21.4, 21.1, 20.7, 20.5, 20.2, 19.2, 18.8, 18.5, 18.1, 17.6], [21.8, 21.5, 21.1, 20.8, 20.5, 20.0, 19.2, 18.8, 18.5, 18.1, 17.7], [21.8, 21.5, 21.2, 20.8, 20.5, 19.9, 19.1, 18.8, 18.5, 18.2, 17.7]], -6, -10);
const look = (list) => list.map((h) => of('render', h)), SILVER = [0x8b9680, 0x78846e, 0x9ca68e, 0x66725c], RUST = [0xb9732f, 0xcb8a3e, 0x9c6430, 0xa8602a, 0x8a7c38], SANTOLINA = [0x66764e, 0x76865c, 0x556442, 0x86946c], LUSH = [0x7c9a38, 0x8fae44, 0x6a8830, 0xa0b850], DARK = [0x4a5a30, 0x5a6a38, 0x3d4b28, 0x6b7846];
function yard(m) {
  const f = new Frame(...BOROUGHFARM), near = m.level > 2, fine = m.level > 1, mound = (u, o, r, h, tones, more = {}) => { if (m.level < 1 && r < 0.6) return; const [x, , z] = f.at(u, o, 0), T = look(tones); leafMound(m, [x, z, (more.y ?? LAND(u, o)) - 0.06], r, h, { looks: T, afar: T.slice(0, 3), inside: { ...T[2], color: T[2].color.map((v) => v * (more.dim ?? 0.4)) }, many: 1500, size: 0.05, ...more }); };
  // the garden wall of field stones along the lane, great ones on end among them, and what grows on it
  const line = [[3.6, 5.3], [6.5, 4.95], [9.5, 4.55], [12.5, 4.2], [15.5, 3.75], [18, 3.5], [19.75, 3.3]].map(([u, o]) => [u, o, LAND(u, o) - 0.2, LAND(u, o) + 0.9]), how = { tones: [0x8a8268, 0x99907a, 0x777058, 0xa49b84, 0x6b654f].map((h) => of('concrete', h).color), wide: 0.75, size: 0.25, shape: { square: 0.35, rough: 0.2, cut: 0.3 } };
  for (let i = 1; i < line.length; i++) { const [a, b] = [line[i - 1], line[i]], A = f.at(a[0], a[1], 0), B = f.at(b[0], b[1], 0), g = new Frame(A[0], A[2], B[0] - A[0], B[2] - A[2]); const e = fine ? 0.2 : 0; m.box(g, 0, Math.hypot(B[0] - A[0], B[2] - A[2]), e - 0.3, 0.3 - e, a[2], a[3] - e, of('rubble', 0x8d8474), { back: true }); }
  if (fine) { heapedWall(m, f, line, { ...how, side: 1, seed: 3 }); heapedWall(m, f, line, { ...how, side: -1, seed: 5 }); heapedWall(m, f, [[19.8, 3.6, LAND(20, 3.3) - 0.2, LAND(20, 3.3) + 0.62], [19.8, 2.9, LAND(20, 2.8) - 0.2, LAND(20, 2.8) + 0.55]], { ...how, side: 1, seed: 8, size: 0.36 }); }
  const wallTop = (u) => LAND(u, 4) + 0.84; mound(19.5, 3.35, 0.62, 0.62, SANTOLINA, { y: wallTop(19.3) + 0.06, size: 0.05, many: 6500, loose: 2, core: 0.82, dim: 0.75, seed: 2 }); for (const [u, o, r, h, k, T] of [[13.2, 4.05, 0.75, 0.75, 3, SILVER], [11.4, 4.25, 0.7, 0.6, 4, SILVER], [7.6, 4.8, 0.8, 0.8, 5, SILVER], [5.0, 5.1, 0.9, 0.9, 6, SILVER], [16.4, 3.1, 0.8, 0.5, 7, LUSH], [14.6, 3.3, 0.85, 0.6, 8, LUSH], [9.6, 4.2, 0.7, 0.6, 9, LUSH], [12.5, 3.2, 0.7, 0.55, 10, LUSH], [17.7, 2.85, 0.55, 0.4, 11, LUSH]]) mound(u, o, r, h, T, { y: wallTop(u) - 0.1, seed: k });
  // the bank at the corner, its bracken gone rusty, brambles in it
  for (const [u, o, r, h, k] of [[21.6, 0.35, 0.85, 1.75, 1], [22.4, 0.75, 0.8, 1.6, 2], [23.3, 0.7, 0.9, 1.5, 3], [20.9, -0.9, 0.95, 1.6, 4], [22.3, -0.7, 1.1, 1.9, 5], [20.0, -2.2, 1.0, 1.3, 6], [21.3, -2.5, 1.3, 1.7, 7], [19.3, -3.8, 1.1, 1.2, 8], [23.9, -0.6, 1.1, 1.7, 9]]) mound(u, o, r, h, k % 4 === 3 ? [0x5d6a30, 0x8a5a2c, 0x4d5c28, 0xa5602c] : RUST, { seed: k + 40, many: near ? 2600 : 900, size: near ? 0.045 : 0.09, loose: 1.6, core: 0.75, dim: 0.6 });
  // the low bed under the front wall, pots by the door
  for (const [u, o, r, h, k] of [[11.1, 0.75, 0.6, 0.38, 1], [12.1, 0.85, 0.65, 0.42, 2], [13.1, 0.8, 0.6, 0.45, 3], [13.9, 0.55, 0.5, 0.35, 4], [10.2, 0.6, 0.45, 0.3, 5], [14.6, -1.5, 0.5, 0.3, 6], [14.5, -2.6, 0.5, 0.3, 7]]) mound(u, o, r, h, DARK, { seed: k + 20 });
  if (m.level > 0) plant(m.mesh, near ? OWN.gardens.boroughfarm : OWN.gardens.boroughfarm.filter((r, i) => i % (fine ? 2 : 6) === 0), near ? 3 : fine ? 2 : 1); if (!fine) return;
  for (const [u, o, r, h, k] of [[4.6, 0.55, 0.16, 0.3, 1], [5.1, 0.5, 0.13, 0.24, 2], [4.5, 0.95, 0.14, 0.26, 3], [7.9, 0.4, 0.15, 0.26, 4]]) { const [x, , z] = f.at(u, o, 0), y = LAND(u, o); m.mesh.lathe({ x, z, sides: near ? 14 : 6, rings: [[r * 0.7, y - 0.02], [r, y + h], [r * 1.08, y + h], [r * 1.08, y + h + 0.03], [r * 0.9, y + h + 0.03], [r * 0.85, y + h - 0.03], [0.001, y + h - 0.03]], ...of('render', k % 2 ? 0x9a5138 : 0x7c5a44) }); mound(u, o, r * 1.5, 0.28, k % 2 ? [0x7a4a3c, 0x5d6a34, 0x8f4440] : LUSH, { y: y + h, seed: k + 30, many: 2200, size: 0.045 }); }
  for (const [u, o, r, k] of [[15.6, 3.2, 0.5, 1], [17.0, 3.0, 0.5, 2], [13.6, 3.4, 0.5, 3]]) nasturtiums(m, f, u, o, wallTop(u) + 0.25, r, { seed: k });
  // on the gravel: an inflatable boat upside down with its launching wheels in the air, and a child's tractor
  upturnedInflatable(m, f, 17.6, -0.04, 19.36, { long: 2.5, beam: 1.3, turn: 1.72, rise: 0.2 }); toyTractor(m, f, 19.3, 2.35, LAND(19.3, 2.35), 1.35);
  for (const [u, o, l, w, h, k] of [[21.9, 1.75, 0.3, 0.22, 0.3, 1], [22.0, 1.45, 0.32, 0.24, 0.52, 2], [21.8, 1.2, 0.3, 0.22, 0.42, 3], [22.15, 1.62, 0.26, 0.2, 0.24, 4], [22.0, 1.1, 0.3, 0.2, 0.62, 5]]) { const [x, , z] = f.at(u, o, 0); looseStone(m, new Frame(x, z, Math.cos(k), Math.sin(k)), LAND(u, o) - 0.15, { l, w, h }, of('ashlar', k % 2 ? 0x8a8070 : 0x9b9282), k); }
  m.box(f, 21.95, 22.15, 0.75, 1.75, 20.52, 20.57, of('boards', 0x8a7f6e), { back: true, under: true });
}

export const BOROUGHFARM_HOUSE = { 232660847: built(house, gardenRoom, yard) };
