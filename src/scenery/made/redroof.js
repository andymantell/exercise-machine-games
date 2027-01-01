// The red-roofed stone house east of Soleil d'Or, Bryher (OpenStreetMap 232244407), read from P153 and P627 over the water and P913, and solved with five surveyed houses round it and the laser survey.
// H: along its south wall from the west corner, o out to the south; the gable that looks to the sea is at u = L. Heights are metres over mean sea. All three photographs are from 200 m and more: openings are right to about 0.3 m.
// Judged: that the gable is of the same stone as the south wall, in shade; the panes of the windows; the tiles' make; the door of the boarded store. The north wall and the west gable are in no photograph and have no openings.
import { ridge, rolltiles } from '../kit.js';
import { Frame, Maker } from '../parts.js';
import { gloss, hexes, lineAt, of, outward } from '../kit/basics.js';
import { ridgedShed } from '../kit/porches.js';
import { bargeLine, eaveBoards } from '../kit/roofs.js';
import { OLD_RUBBLE, uprightBoards, wallFace, wallFlank, wallRear } from '../kit/walls.js';
import { casement } from '../kit/windows.js';

const H = new Frame(-1869.514, -5330.09, 0.96259, -0.27095), L = 6.95, B = -7.9, MID = -2.34, R = 11.35, FOOT = 5.5, SOUTH = [0.34, 9.6], NORTH = [B - 0.2, 8.05], ENDS = [-0.12, L + 0.12];
const WARM = { ...OLD_RUBBLE, tones: hexes([0xa08a72, 0x93806b, 0xab937a, 0x8a7764, 0xa4876f, 0xb19c84, 0x857566]), look: of('coursed', 0xa08b75), mortar: of('concrete', 0x94836e) };
const TILES = { tones: hexes([0x9d4b38, 0x934534, 0xa6533e, 0x8b4031, 0xa0503f, 0xab5a46]), far: of('pantile', 0xa04e3a) }, WHITE = gloss(0xf0efea), BROWN = gloss(0x5a3a28, 'brown', 120), DULL = gloss(0x6d6a66, 'grey'), DARK = of('boards', 0x3a322c), CLAY = of('render', 0xb87a66), SEA = of('boards', 0x5b8794), SEAS = [0x5b8794, 0x557f8c, 0x628f9b, 0x5a8390], FELT = of('concrete', 0x6f7274), SILL = of('concrete', 0x9a9184);
const under = (o) => (o > MID ? R - ((R - SOUTH[1]) * (o - MID)) / (SOUTH[0] - MID) : R - ((R - NORTH[1]) * (MID - o)) / (MID - NORTH[0])) - 0.08;

function house(m) {
  const some = m.level > 0.5, fine = m.level > 1, line = [[B, under(B)], [MID, under(MID)], [0, under(0)]], stone = WARM, door = { u0: 1.1, u1: 1.88, y0: 6.45, y1: 8.15, style: 'door', kind: 'boards', paint: BROWN, frame: BROWN, sill: false, step: false, deep: 0.16 };
  wallFace(m, H, { u0: 0, u1: L, y0: FOOT, top: [[0, under(0)], [L, under(0)]], stone, seed: 5, holes: some ? [door, casement(3.1, 4.15, 7.0, 8.1, { split: [0.5] }, { paint: DULL, deep: 0.16 }), casement(5.1, 5.9, 7.05, 8.05, { split: [0.5] }, { paint: BROWN, deep: 0.16 })] : [] });
  wallFlank(m, H, L, 1, { o0: B, o1: 0, y0: FOOT, top: line, stone: OLD_RUBBLE, seed: 7, holes: some ? [casement(-2.6, -2.14, 9.35, 9.95, 'one', { paint: DARK, deep: 0.16 })] : [] });
  wallFlank(m, H, 0, -1, { o0: B, o1: 0, y0: FOOT, top: line, stone, seed: 9 }); wallRear(m, H, { u0: 0, u1: L, o: B, y0: FOOT, top: [[0, under(B)], [L, under(B)]], stone, seed: 11 });
  if (fine) for (const [a, b] of [[3.02, 4.23], [5.02, 5.98]]) m.box(H, a, b, 0, 0.07, 6.92, 7.0, SILL, { under: true });
  // red tiles, gone dull and pale with lichen on the slope away from the sun; white boards and gutters along both eaves, dark ones up the gables
  for (const [[o, y], much, seed] of [[SOUTH, 0.05, 3], [NORTH, 0.42, 4]]) { const n = Math.round(Math.hypot(o - MID, R - y) / 0.34); rolltiles(m, H, { u0: ENDS[0], u1: ENDS[1], mid: MID, ridge: R, o, y, wide: 0.3, rolls: 1, high: 0.045, courses: n, ...TILES, lichen: { color: hexes([much > 0.2 ? 0x9b9468 : 0xb08a5a])[0], much, size: 1.1 }, seed }); eaveBoards(m, H, ...ENDS, o, y - 0.02, { look: WHITE, spout: WHITE, way: o > MID ? 1 : -1 }); }
  if (fine) ridge(m, H, ...ENDS, MID, R + 0.05, 0.62, CLAY);
  for (const [u, way] of [[L, 1], [0, -1]]) { const { g, s } = outward(H, u, way); bargeLine(m, g, [NORTH, [MID, R], SOUTH].map(([o, y]) => [s * o, y - 0.01]).sort((a, b) => a[0] - b[0]), 0.11, m.level < 1 ? 0.27 : 0.16, DARK); }
}

// The store of blue-green boards against the gable's north half, with a dark door and a white cap at its peak; a low white lid stands beside it
function store(m) {
  const O = -5.4, D = 2.05, HALF = 2.0, E = 7.95, T = 9.0, some = m.level > 0.5, P = (u) => { const [x, , z] = H.at(u, O, 0); return [x, z]; }, { f, long } = ridgedShed(m, P(L - 0.05), P(L + D), HALF, { y0: FOOT, eave: E, ridge: T, looks: [SEA, SEA, SEA], cover: FELT, verge: 0.1 });
  const g = f.across(long, 0, 1), top = [[-HALF, E], [0, T], [HALF, E]], door = { u0: 0.35, u1: 1.2, y0: 6.1, y1: 7.85, style: 'door', kind: 'boards', paint: of('boards', 0x2f3b40), frame: SEA, sill: false, step: false, deep: 0.04 };
  if (m.level > 2) { uprightBoards(m, g, { u0: -HALF, u1: HALF, o: 0.04, y0: FOOT, top, holes: [{ ...door }], tones: SEAS, look: SEA, wide: 0.14, seed: 3 }); } else if (some) m.box(g, door.u0, door.u1, 0, 0.03, door.y0, door.y1, door.paint);
  if (some) { const at = lineAt([[-HALF - 0.1, E - 0.03], [0, T + 0.05], [HALF + 0.1, E - 0.03]]); bargeLine(m, g, [[-HALF - 0.1, at(-HALF - 0.1)], [0, T + 0.05], [HALF + 0.1, at(HALF + 0.1)]], 0.11, 0.13, SEA); bargeLine(m, g, [[-0.36, at(-0.36) + 0.01], [0, T + 0.07], [0.36, at(0.36) + 0.01]], 0.125, 0.2, WHITE); }
  m.box(H, L + 0.5, L + 1.5, -2.75, -1.8, FOOT, 7.7, of('render', 0xdad8d0), { back: true }); if (some) m.box(H, L + 0.45, L + 1.56, -2.8, -1.74, 7.3, 7.76, WHITE, { under: true, back: true });
}

export const RED_ROOF = { 232244407: (mesh, level) => { const m = new Maker(mesh, level); house(m); store(m); } };
