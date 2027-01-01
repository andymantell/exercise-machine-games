// An old stone barn in the fields on the north of Bryher (OpenStreetMap 232455563), with a roofless stone pen at its end under green netting and a low shed beyond.
// Read from P1677 (its camera found from the barn's corners and the laser survey); P81, from the air, for the side away from it, the yard and the white trailer.
// B: along the front, which looks north-west, from its north-east end; o runs outward, heights are metres over mean sea.
// Judged, for no photograph shows them near: the side to the yard and the plank door in it, the north-east gable, the low shed's size.
import { Frame } from '../parts.js';
import { lichen, pantiles } from '../recipes.js';
import { built, gloss, hexes, of } from '../kit/basics.js';
import { deadBracken, gorseBush } from '../kit/planting.js';
import { boxTrailer } from '../kit/quayside.js';
import { oldSheets } from '../kit/roofs.js';
import { mound, sward } from '../thicket.js';
import { gabledBlock, laidFlank, laidWall, TAWNY_RUBBLE } from '../kit/walls.js';
import { drapedNet, heapedWall } from '../kit/yardwalls.js';

const B = new Frame(-2323.21, -4523.91, -0.5593, 0.829), L = 7.97, D = 5.08, FOOT = 3.8, EAVE = 7.38;
const FIELD = { ...TAWNY_RUBBLE, tones: hexes([0x998a6c, 0xa79778, 0x8b7c63, 0xb1a080, 0xa08f70, 0x82755f, 0xab9468, 0x94866e]), mortar: of('concrete', 0xaea182), far: of('rubble', 0xa89a7c), size: [0.25, 0.22], big: 0.2, small: 0.42, joint: 0.045, pale: 0.05, cell: 0.11 }, GABLE = { ...FIELD, tones: hexes([0xab9060, 0x9c8258, 0xb89a63, 0xa3875a, 0x8f7850, 0xb48a4c, 0xb09c70]), mortar: of('concrete', 0xb09a6c), far: of('rubble', 0xa48f6a) }, ROUGH = { ...FIELD, cell: 0.2, size: [0.34, 0.28] };
const LONG = [0x5f7d33, 0x6d8c3a, 0x53702c, 0x7b9644, 0x95954f, 0x66843a].map((h) => of('render', h)), BRIAR = [0x35491f, 0x3f5526, 0x2b3c19, 0x4a5c2b, 0x364a22, 0x75702c, 0x41562a].map((h) => of('render', h)), BED = of('concrete', 0xb3a68a), DEAL = of('boards', 0xa99f86), TAR = of('boards', 0x6a4e40), WOOD = of('boards', 0x7d7260);
const CLAY = { clay: [0x97603b, 0x8b5534, 0xa36842, 0x8f5d3a], growth: [0x9a732c, 0xa57d30, 0x8b692f, 0xad8634], under: 0x3a2a20, wide: 0.26, gauge: 0.31 };

function barn(m) {
  const some = m.level > 0.5, fine = m.level > 1;
  gabledBlock(m, B, { u0: 0, u1: L, ridge: [-2.39, 9.61], front: { o: 0, eave: [0.14, EAVE] }, back: { o: -D, eave: [-D - 0.14, 7.5] }, foot: FOOT, cover: of('pantile', 0xb07636), over: [0.05, 0.04], crest: of('pantile', 0xd58f74), barge: { look: BED, high: 0.06 }, seed: 3,
    lay: (M, f, { u0, u1, top, foot, seed }) => pantiles(M, f, { u0, u1, top, foot, ...CLAY, grown: lichen({ ridge: 0.5, all: foot[0] > -1 ? 0.34 : 0.6, seed }), seed }), walls: {
      front: { worn: FIELD }, left: { worn: ROUGH }, right: { worn: GABLE }, back: { worn: ROUGH, holes: some ? [{ u0: 1.3, u1: 2.35, y0: 4.15, y1: 6.05, style: 'door', leaf: 'plank', paint: of('boards', 0x6f675a), frame: of('boards', 0x5f574c), deep: 0.2, sill: false, step: false }] : [] } } });
  if (!fine) return; m.box(B, 0.1, L - 0.15, 0, 0.03, EAVE - 0.17, EAVE - 0.05, DEAL, { under: true }); m.box(B, 2.95, 3.4, 0.001, 0.045, EAVE - 0.28, EAVE - 0.12, of('render', 0x16120f), { under: true }); // the pale board under the eaves, and the hole by it
}

// The pen: a stone gable still standing at its far end, low walls, a ridge pole from the barn to it, and the net over all
function pen(m) {
  const E = 13.9, A = -1.45, Z = -6.15, O = -3.8, TOP = 6.84; if (m.level < 0.5) { drapedNet(m, B, NET); return; }
  laidFlank(m, B, E, 1, { o0: Z, o1: A, y0: FOOT, top: [[Z, 5.7], [O - 0.2, TOP], [O + 0.2, TOP], [A, 5.75]] }, { worn: FIELD }, 5); laidFlank(m, B, E - 0.45, -1, { o0: Z, o1: A, y0: FOOT, top: [[Z, 5.7], [O - 0.2, TOP], [O + 0.2, TOP], [A, 5.75]] }, { worn: ROUGH }, 7);
  laidWall(m, B, { u0: L, u1: E, o: A, y0: FOOT, top: [[L, 5.55], [10, 5.3], [12, 5.5], [E, 5.75]] }, { worn: ROUGH }, 1, 9); laidWall(m, B.back(0, 0), { u0: -E, u1: -L, o: -Z, y0: FOOT, top: [[-E, 5.7], [-12, 5.2], [-10, 5.35], [-L, 5.5]] }, { worn: ROUGH }, -1, 11);
  m.mesh.bar(B.at(L, -2.6, 6.56), B.at(E + 0.3, O, TOP + 0.02), 0.04, WOOD, m.level > 1 ? 8 : 4); m.mesh.bar(B.at(L + 0.02, -2.5, 6.6), B.at(L + 0.02, -0.35, 5.68), 0.03, WOOD, 4); drapedNet(m, B, NET, { wide: 0.015, seed: 4 });
  oldSheets(m, B, { u0: 14.45, u1: 17.7, rows: [[-8.9, 6.05], [-5.6, 5.4]], wide: 0.95, tones: [0x8f8d84, 0x99978c, 0x85837b], seed: 6 }, { pitch: 0.146, deep: 0.045 }); for (const [u, w] of [[14.5, -1], [17.65, 1]]) laidFlank(m, B, u, w, { o0: -8.8, o1: -5.7, y0: FOOT - 0.3, top: [[-8.8, 5.97], [-5.7, 5.35]] }, { worn: ROUGH }, 13 + u); laidWall(m, B, { u0: 14.5, u1: 17.65, o: -5.7, y0: FOOT - 0.3, top: [[14.5, 5.35], [17.65, 5.35]] }, { worn: ROUGH }, 1, 15); laidWall(m, B.back(0, 0), { u0: -17.65, u1: -14.5, o: 8.8, y0: FOOT - 0.3, top: [[-17.65, 5.97], [-14.5, 5.97]] }, { worn: ROUGH }, 1, 17);
}
const NET = [[8.0, -2.6, 6.63, 0.2, -5.9], [9.6, -2.9, 6.64, 0.1, -6.3], [11.2, -3.2, 6.68, -0.1, -6.7], [12.7, -3.55, 6.76, -0.2, -7], [14.0, -3.8, 6.92, -0.6, -7], [14.75, -4.0, 5.9, -1.2, -7]].map(([u, o, y, a, b], i) => [[a, i < 5 ? 4.95 : 4.9], [(a + o) / 2 + 0.25, [5.72, 5.72, 5.75, 6.05, 6.5, 5.3][i]], [o, y], [(b + o) / 2 - 0.2, [5.8, 5.8, 5.85, 6.05, 6.45, 5.3][i]], [b, 4.5]].map(([p, q], k) => [u + (i === 5 && k === 2 ? -0.1 : 0), p, q]));

// What grows before it: rust-brown bracken, two bushes of gorse, brambles and long grass. Here the survey took the scrub for ground, a metre too high: nettedbarn.json lets it down to `LAND`.
const LAND = (u, o) => (o > 3.5 ? 5.2 : o > 0.4 ? 4.95 : 4.6);
function wild(m) {
  const stand = (ring, how) => deadBracken(m, B, ring, LAND, how); stand([[8.3, 1.5], [13, 1.45], [18.2, 2.2], [20.4, 3.2], [20.6, 0.3], [18.4, -4.6], [14.5, -4.6], [14.3, -0.6], [8.2, 0.1]], { high: [1.05, 1.6], many: 10, seed: 1 });
  stand([[7, 5.2], [13.2, 5.6], [14.2, 7.0], [13, 8.6], [7, 8.4]], { high: [0.65, 1.0], many: 9, lie: 0.5, seed: 2 }); stand([[-2, 2], [5.5, 1.9], [6.5, 4.6], [-2, 5]], { high: [0.35, 0.6], many: 5, lie: 0.6, seed: 3 }); stand([[14.4, 6.2], [16.2, 6.0], [17.9, 6.5], [17.6, 7.4], [14.8, 7.9]], { high: [0.35, 0.65], many: 3, lie: 0.5, seed: 4 });
  gorseBush(m, B, [14.1, 5.0, 5.2], 0.62, 0.86, { seed: 3 }); gorseBush(m, B, [14.9, 5.2, 5.2], 0.72, 1.0, { shoots: 190, seed: 5 }); gorseBush(m, B, [16.5, 5.3, 5.2], 0.55, 0.62, { seed: 8 }); gorseBush(m, B, [17.1, 5.45, 5.2], 0.4, 0.42, { shoots: 90, seed: 9 }); gorseBush(m, B, [7.1, 0.3, 4.9], 0.22, 0.42, { shoots: 40, seed: 11 });
  if (m.level > 1) for (const [u, o, r, high, n] of [[16.9, 7.6, 0.95, 0.52, 1], [17.9, 8.2, 0.75, 0.42, 2], [15.6, 8.1, 1.0, 0.55, 3], [15.3, 7.0, 0.8, 0.5, 4], [17.6, 7.0, 0.55, 0.34, 5]]) mound(m, B, { u, o, floor: LAND, r, high, size: 0.048, many: 1500, seed: n, looks: BRIAR });
  sward(m, B, { ring: [[13.4, 2.0], [20.8, 3.4], [20.7, 7.3], [18.7, 7.6], [17.0, 6.2], [13.4, 4.2]], floor: LAND, many: 520, high: [0.1, 0.34], wide: 0.0042, thin: 0.15, looks: LONG, fine: true, seed: 2 });
}

// The yard: the long pole lying before the front, the wall running on to the north-east, its tumbled end, the white trailer
function yard(m) {
  if (m.level < 1) return; wild(m); m.mesh.bar(B.at(-0.95, 0.9, 4.92), B.at(12.2, 1.15, 5.02), 0.12, TAR, m.level > 2 ? 10 : 5);
  const shape = { square: 0.3, rough: 0.08, cut: 4 }, tones = hexes([0x9a8f7a, 0x877d6c, 0xa99d87, 0x7d7466]), run = [[0.1, -0.35, 4.3, 5.95], [-1.0, -0.2, 4.2, 5.5], [-2.6, 0.0, 4.2, 5.25], [-4.8, 0.2, 4.3, 5.2], [-8.4, 0.9, 4.5, 5.25], [-12.8, 0.7, 4.7, 5.35]]; for (const side of [1, -1]) heapedWall(m, B, run, { tones, side, wide: 0.55, size: 0.3, seed: 20 + side, shape });
  heapedWall(m, B, [[-0.3, -4.3, 3.9, 4.5], [-1.3, -4.6, 3.9, 4.35], [-2.2, -4.0, 3.9, 4.15]], { tones: hexes([0xc9c3b4, 0xb6ae9d, 0xd3cdbf]), side: -1, wide: 0.8, size: 0.34, seed: 31, shape });
  boxTrailer(m, B, 6.6, -6.7, 4.25, 3.5, { long: 2.3, wide: 1.5, look: gloss(0xd9dcdd) });
}

export const NETTED_BARN = { 232455563: built(barn, pen, yard) };
