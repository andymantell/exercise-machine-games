// The Island Hall, Higher Town, St Martin's (P1660, 2017, solved to a pixel with the laser survey): a low boarded hall gone grey, its slate roof on all four sides round a taller middle part with windows high up, the front with two blue garden doors, an entrance let in behind two round posts and the
// big white board of those who paid for it. Before it gravel to the left, brick to the right and two low dry walls between them; behind it the two white domes of the islands' observatory (P1440) with their fences and the low boarded hut beside them.
// Read off P1660: the front, the west side, the middle part's gable and west side. Judged: the east side (the high windows are the west's again, the wall below has none) and the back, plain boards, which no photograph shows; the back half of the observatory's hut and its west fence beyond the picture.
// f runs along the front from its west end, o out towards the road; heights are above mean sea level. The ground before the front lies at 30.62.
import { Frame, lin } from '../parts.js';
import { lichen } from '../recipes.js';
import { plant } from '../garden.js';
import { pipe, timber } from '../kit.js';
import { gloss, landTable, of, outward } from '../kit/basics.js';
import { europeanFlag, globeLamp, writing } from '../kit/fittings.js';
import { leafMound } from '../kit/planting.js';
import { seat } from '../kit/furniture.js';
import { gravel, herringboneRing } from '../kit/ground.js';
import { lettering } from '../kit/lettering.js';
import { bargeLine, capTiles, ridgeVents, skirtRoof, slatePitch } from '../kit/roofs.js';
import { domedObservatory } from '../kit/round.js';
import { levelBoards } from '../kit/walls.js';
import { frenchDoors } from '../kit/windows.js';
import { heapedWall, panelFence } from '../kit/yardwalls.js';
import own from './own.gen.js';

const WOOD = of('boards', 0x5c5d5f), DARKER = of('boards', 0x4d4e51), EDGE = of('boards', 0x7f7d7a), BROWN = of('boards', 0x5d4436), BLUE = gloss(0x7f999d, 'blue'), FRAME = gloss(0xe9eae4), BLACK = gloss(0x1f2123, 'black'), CREAM = of('render', 0xb3a78d), BOARD = gloss(0xf0f1f2), INK = of('render', 0x23262b), FAINT = of('render', 0x9a9ea6), LOG = 0xa9987f;
const SLATES = { slate: [0x50555c, 0x565b62, 0x4c5158, 0x5b6067], growth: [0x6d6a58, 0x77725c], grown: lichen({ ridge: 0.05, all: 0.05 }), vary: 0.1 };
const F = () => new Frame(2413.467, -5952.549, 0.9741, 0.2263), L = 16.84, D = 23.89, FOOT = 30.4, EAVE = 32.97, WALL = 32.86;
const MID = { u0: 4.12, u1: 12.72, o0: -4.18, o1: -19.73 }, HEAD = 34.76, HIGH = 35.67, RIDGE = 37.59, C = (MID.u0 + MID.u1) / 2, HALF = (MID.u1 - MID.u0) / 2;
const light = (u0, u1, y0, y1) => ({ u0, u1, y0, y1, style: { split: [0.5], vent: [0, 0], grid: [2, 2], curtains: false }, make: 'casement', paint: FRAME, frame: 0.05, deep: 0.05, ajar: false, sill: false });
const way = (u0, u1, y0, y1) => ({ u0, u1, y0, y1, style: null, deep: 0.1, sill: false });
const LAND = landTable([-20, 40], [-4, 0, 2, 4, 6, 8, 10, 12, 14, 18], [30.64, 30.62, 30.5, 30.4, 30.31, 30.22, 30.13, 30.1, 30.1, 30.15].map((v) => [v, v]));

const posts = (m, g, o, y0, y1, list) => { if (m.level > 1) for (const [a, b] of list) m.box(g, a, b, o, o + 0.034, y0, y1, EDGE, { under: true }); };
function hall(m) {
  const f = F(), some = m.level > 0.5, fine = m.level > 1, near = m.level > 2, B = { under: true }, boards = (g, w) => levelBoards(m, g, { high: 0.19, thick: 0.016, vary: 0.2, look: WOOD, ...w });
  // the front: boards, the two pairs of garden doors, and the entrance between them
  const left = [2.37, 4.17, 30.65, 32.5], right = [12.63, 14.46, 30.65, 32.5], IN = [6.68, 10.16], deep = -1.22, doors = (g, d, more) => frenchDoors(m, g, d, { o: -0.05, paint: BLUE, rows: 2, sill: 0.74, brass: false, style: { curtains: false }, ...more });
  boards(f, { u0: 0, u1: IN[0], y0: FOOT, y1: WALL, holes: [way(...left)], seed: 3 }); boards(f, { u0: IN[1], u1: L, y0: FOOT, y1: WALL, holes: [way(...right)], seed: 8 }); doors(f, left); doors(f, right, { style: { net: 'full' } });
  posts(m, f, 0, FOOT, WALL - 0.05, [[0, 0.13], [2.24, 2.37], [4.17, 4.3], [IN[0] - 0.14, IN[0]], [IN[1], IN[1] + 0.13], [12.5, 12.63], [14.46, 14.59], [L - 0.13, L]]); if (fine) for (const [a, b] of [left, right]) m.box(f, a, b, 0, 0.034, 32.5, 32.62, EDGE, B);
  const inner = [7.56, 9.26, 30.68, 32.5]; levelBoards(m, f, { u0: IN[0], u1: IN[1], o: deep, y0: FOOT, y1: WALL, holes: [way(...inner)], look: BROWN, high: 0.19, thick: 0.012, vary: 0.16, seed: 5 }); { const g = Object.create(f); g.at = (u, o, y) => f.at(u, o + deep, y); doors(g, inner, { brass: near }); }
  for (const [u, s] of [[IN[0], 1], [IN[1], -1]]) { const { g, s: k } = outward(f, u, s), [a, b] = [k * deep, 0].sort((p, q) => p - q); m.wall(g, { u0: a, u1: b, y0: FOOT, top: [[a, WALL], [b, WALL]], look: BROWN }); if (fine && s < 0) { const [p, q] = [k * -1.1, k * -0.3].sort((x, z) => x - z); m.box(g, p, q, 0, 0.03, 31.54, 32.42, of('boards', 0x8d8781), B); } }
  m.flat(f, [[IN[0], deep, 30.68], [IN[1], deep, 30.68], [IN[1], 0.1, 30.66], [IN[0], 0.1, 30.66]], [0, 0, 1], of('concrete', 0x77706a)); m.flat(f, [[IN[0], deep, 32.78], [IN[1], deep, 32.78], [IN[1], 0, 32.78], [IN[0], 0, 32.78]], [0, 0, -1], BROWN); m.box(f, IN[0] - 0.02, IN[1] + 0.02, -0.26, 0.02, 32.57, 32.84, timber(f, 0x6d4a35, 'u', 3), B);
  if (some) for (const u of [7.27, 9.69]) { const [x, , z] = f.at(u, -0.2, 0); m.mesh.lathe({ x, z, sides: near ? 22 : fine ? 10 : 5, rings: near ? [[0.2, 30.5], [0.2, 30.72], [0.178, 30.74], [0.184, 31.2], [0.176, 31.9], [0.168, 32.58]] : [[0.21, 30.5], [0.195, 32.58]], ...of('boards', LOG) }); }
  if (fine) { m.box(f, 9.48, 9.93, deep, deep + 0.035, 31.96, 32.47, FRAME, B); m.box(f, 9.5, 9.9, deep, deep + 0.12, 31.5, 31.88, BLACK, B); } if (near) { writing(m, f, 9.54, 9.87, 32.02, 32.41, deep + 0.04, FAINT, 0.05, 2); }
  if (some) m.box(f, 4.45, 6.48, 0, 0.05, 31.14, 32.68, BOARD, B);
  if (near) { // the board: one line can be read, the rest are marks where its lines stand
    const o = 0.0545; lettering(m, f, 'island hall', { mid: 5.43, o, y: 31.86, high: 0.085, wide: 1.2, look: INK }); europeanFlag(m, f, 5.7, 6.27, 31.34, 31.78, o); writing(m, f, 5.12, 5.8, 32.46, 32.55, o, FAINT, 0.07, 1); writing(m, f, 4.58, 6.34, 32.34, 32.45, o, of('render', 0x5b6070), 0.085, 4); writing(m, f, 4.62, 6.3, 32.16, 32.25, o, FAINT, 0.07, 6); writing(m, f, 5.0, 5.96, 32.06, 32.14, o, FAINT, 0.07, 8); writing(m, f, 4.66, 5.45, 31.34, 31.6, o, FAINT, 0.1, 9); writing(m, f, 4.66, 6.3, 31.2, 31.28, o, FAINT, 0.06, 12);
    m.flat(f, [[4.67, o, 31.68], [4.79, o, 31.68], [4.8, o, 31.77], [4.73, o, 31.74], [4.66, o, 31.77]], [0, 1, 0], FAINT);
  }
  globeLamp(m, f, 0.36, 0, 32.6); globeLamp(m, f, 16.56, 0, 32.52);
  // the west side: a white window and the blue side door
  const W = f.across(0, 0, -1), side = light(-8.9, -7.43, 31.8, 32.62), door = [-5.89, -4.94, 30.66, 32.64]; boards(W, { u0: -D, u1: 0, y0: FOOT, y1: WALL, holes: [side, way(...door)], look: DARKER, seed: 12 }); doors(W, door, { leaves: 1 }); posts(m, W, 0, FOOT, WALL - 0.05, [[-D, -D + 0.13], [-0.13, 0]]);
  if (fine) { m.box(W, side.u0 - 0.04, side.u1 + 0.04, 0, 0.07, side.y0 - 0.07, side.y0, FRAME, B); m.box(W, -6.24, -6.12, 0, 0.06, 32.22, 32.32, BLACK, B); } globeLamp(m, W, -4.7, 0, 32.45);
  boards(f.back(0, 0), { u0: -L, u1: 0, o: D, y0: FOOT, y1: WALL, look: DARKER, seed: 17 }); boards(f.across(L, 0, 1), { u0: 0, u1: D, y0: FOOT, y1: WALL, look: DARKER, seed: 21 }); posts(m, f.across(L, 0, 1), 0, FOOT, WALL - 0.05, [[0, 0.13], [D - 0.13, D]]); posts(m, f.back(0, 0), D, FOOT, WALL - 0.05, [[-L, -L + 0.13], [-0.13, 0]]);
  skirtRoof(m, f, { u0: 0, u1: L, o0: 0, o1: -D, head: { ...MID, y: HEAD }, eave: EAVE, over: 0.25, kind: SLATES, seed: 4 });
  // the middle part: its ridge runs back from the front, R along it
  const R = f.across(C, 0, -1), E = f.across(C, 0, 1), panes = [[-16.45, -14.93], [-12.52, -11.0], [-8.63, -7.1]].map(([a, b]) => light(a, b, 34.84, 35.5)), across = (holes) => holes.map((h) => ({ ...h, u0: -h.u1, u1: -h.u0 })).reverse();
  for (const [g, a, b, holes, s] of [[R, MID.o1, MID.o0, panes, 31], [E, -MID.o0, -MID.o1, across(panes), 37]]) { boards(g, { u0: a, u1: b, o: HALF, y0: HEAD - 0.1, y1: HIGH + 0.02, holes, look: DARKER, seed: s }); posts(m, g, HALF, HEAD, HIGH, [[a, a + 0.12], [b - 0.12, b]]); if (fine) for (const h of holes) m.box(g, h.u0 - 0.04, h.u1 + 0.04, HALF, HALF + 0.06, h.y0 - 0.06, h.y0, FRAME, B); }
  const pitch = (RIDGE - HIGH) / (HALF + 0.25), under = RIDGE - 0.07 - pitch * HALF;
  for (const [g, u0, u1, o, s] of [[f, MID.u0, MID.u1, MID.o0, 41], [f.back(0, 0), -MID.u1, -MID.u0, -MID.o1, 45]]) {
    const c = (u0 + u1) / 2; boards(g, { u0, u1, o, y0: HEAD - 0.1, y1: 35.62, seed: s }); posts(m, g, o, HEAD, 35.62, [[u0, u0 + 0.12], [u1 - 0.12, u1]]); m.wall(g, { u0, u1, o: o + 0.01, y0: 35.62, top: [[u0, under], [c, RIDGE - 0.07], [u1, under]], look: CREAM });
    if (fine) m.box(g, u0, u1, o, o + 0.035, 35.6, 35.63, DARKER, B); const e = HALF + 0.25, v = o + 0.2; bargeLine(m, g, [[c - e, HIGH - 0.02], [c, RIDGE - 0.02], [c + e, HIGH - 0.02]], v, 0.2, of('boards', 0xd4d3c6));
    if (some) for (const k of [-1, 1]) { const P = (d, y) => [c + k * d, v, y]; m.flat(g, [P(e, HIGH - 0.27), P(e - 0.42, HIGH - 0.27), P(e - 0.72, HIGH - 0.1), P(e - 1.15, HIGH - 0.02 + pitch * 1.15 - 0.19), P(e, HIGH - 0.26)], [0, 1, 0], of('boards', 0xd4d3c6)); m.flat(g, [[c + k * e, o, HIGH - 0.27], [c + k * (e - 0.42), o, HIGH - 0.27], [c + k * (e - 0.42), v, HIGH - 0.27], [c + k * e, v, HIGH - 0.27]], [0, 0, -1], EDGE); }
  }
  for (const [g, u0, u1, s] of [[R, MID.o1 - 0.22, MID.o0 + 0.22, 51], [E, -MID.o0 - 0.22, -MID.o1 + 0.22, 57]]) { slatePitch(m, g, { u0, u1, top: [0, RIDGE], foot: [HALF + 0.25, HIGH], kind: SLATES, grown: SLATES.grown, wide: 0.3, gauge: 0.21, seed: s, fascia: of('boards', 0x8f8a82), high: 0.22, trough: false }); if (some) m.box(g, u0, u1, HALF + 0.25, HALF + 0.35, HIGH - 0.1, HIGH + 0.015, BLACK, B); m.flat(g, [[u0, HALF - 0.02, HIGH - 0.19], [u1, HALF - 0.02, HIGH - 0.19], [u1, HALF + 0.25, HIGH - 0.19], [u0, HALF + 0.25, HIGH - 0.19]], [0, 0, -1], EDGE); }
  capTiles(m, R, [MID.o1 - 0.22, 0, RIDGE + 0.0], [MID.o0 + 0.22, 0, RIDGE + 0.0], { r: 0.09, tones: [0x54565a, 0x4c4e52, 0x5d5f62], much: 0 }); ridgeVents(m, R, [-17.93, -15.58, -13.2, -10.88, -8.54, -6.19], 0, RIDGE + 0.06);
  if (some) for (const [a, b] of [[-19.75, -18.95], [-17.85, -17.05]]) m.skylight(W, { u0: a, u1: b, mid: -MID.u0, ridge: HEAD, o: 0.25, y: EAVE, from: 0.14, to: 0.46, sash: gloss(0x4a4e52, 'grey') });
  if (fine) { pipe(m, W, -0.3, 0, FOOT + 0.15, EAVE - 0.1, BLACK, 0.3); pipe(m, f.across(L, 0, 1), 0.2, 0, FOOT + 0.15, EAVE - 0.1, of('boards', 0xb7b0a4), 0.3); pipe(m, E, -MID.o0 + 0.14, HALF, HEAD + 0.02, HIGH - 0.1, BLACK, HALF + 0.3); pipe(m, R, MID.o1 + 0.14, HALF, HEAD + 0.02, HIGH - 0.1, BLACK, HALF + 0.3); }
  // two long black tubs of earth by the west wall
  if (some) for (const [a, b] of [[-7.0, -5.95], [-4.75, -3.5]]) { m.box(W, a, b, 0.35, 0.85, FOOT, 31.02, BLACK, B); m.flat(W, [[a + 0.03, 0.38, 31.025], [b - 0.03, 0.38, 31.025], [b - 0.03, 0.82, 31.025], [a + 0.03, 0.82, 31.025]], [0, 0, 1], of('concrete', 0x3c3026)); }
}

// What lies before it: brick, the low walls, the bench, planting.
const BRICKS = [0xa9705f, 0x9d6656, 0xb27a68, 0x94604f, 0xa67062, 0xb5836f].map((h) => of('concrete', h)), STONES = [0x71685c, 0x8b8172, 0x615a50, 0x9c917e, 0x564f47, 0x7d7465].map(lin), PALE = [0xd2c6ad, 0xc2b499, 0xddd2bb, 0xb0a28a, 0xcabba0].map(lin);
function forecourt(m) {
  const f = F(), y = (u, o) => LAND(u, o) + 0.13, near = m.level > 2, pave = (ring, seed) => herringboneRing(m, f, ring, y, { tones: BRICKS, size: [0.2, 0.1], turn: 0.785, seed, from: [9, 6], bed: of('concrete', 0x86594b) });
  pave([[IN0, 0.05], [IN1, 0.05], [IN1, 3.4], [IN0, 3.4]], 2); pave([[5.3, 3.4], [12.4, 3.4], [15.3, 4.6], [15.3, 7.2], [14.7, 9.8], [13.2, 11.05], [5.3, 12.15]], 5);
  const shape = { square: 0.35, rough: 0.12, cut: 5, sides: near ? [12, 7] : undefined }, line = (list) => list.map(([u, o, top]) => [u, o, LAND(u, o) - 0.03, top]), wall = (list, more) => heapedWall(m, f, line(list), { tones: STONES, side: 1, wide: 0.5, size: 0.24, seed: 4, shape, ...more });
  const one = [[5.0, 3.9, 30.8], [4.9, 4.9, 30.8], [5.15, 5.8, 30.76], [5.05, 6.7, 30.62]], two = [[5.15, 8.25, 30.66], [4.95, 9.3, 30.64], [5.15, 10.4, 30.58], [4.95, 11.4, 30.6], [4.6, 12.1, 30.5]];
  for (const [k, w] of [one, two].entries()) { wall(w, { seed: 4 + k * 9 }); if (m.level > 1) wall(w.map(([u, o, t]) => [u + 0.1, o, t - 0.02]), { side: -1, seed: 14 + k * 9, size: 0.28 }); } if (m.level === 1) for (const w of [one, two]) for (let i = 1; i < w.length; i++) { const [a, p, t] = w[i - 1], [b, q] = w[i]; m.box(f, Math.min(a, b) - 0.2, Math.max(a, b) + 0.25, p, q, LAND(a, p) - 0.1, t - 0.08, of('rubble', 0x93877a)); }
  const kerb = { tones: PALE, size: 0.3, wide: 0.42, shape: { ...shape, cut: 4 } }; wall([[-4.2, 1.35, 30.73], [-1.3, 1.3, 30.8], [1.7, 1.3, 30.77], [3.4, 1.3, 30.8], [6.5, 1.3, 30.74]], { ...kerb, seed: 31 }); wall([[10.4, 1.6, 30.74], [13.6, 1.3, 30.8], [16.9, 1.2, 30.77], [18.3, 1.2, 30.74]], { ...kerb, seed: 41 });
  gravel(m, f, [[-9, 4.6], [-4.6, 4.1], [-0.2, 4.1], [4.6, 4.8]], [[-10.5, 15.2], [-6.9, 14.7], [-1.6, 13], [4.3, 12.1]], (u, o) => LAND(u, o) + 0.085, { look: null, stones: [0x9c8868, 0x7d6c50, 0xb7a17b, 0xcdbb97, 0x64583f], many: 190, big: 1.15, seed: 5 });
  seat(m, f, 8.95, 3.85, LAND(9, 3.9) + 0.13, { wide: 1.1, wood: 0xa79d8d, back: 0.9 });
  for (const [i, [u, o, r, h]] of BANK.entries()) { const [x, yy, z] = f.at(u, o, LAND(u, o)); leafMound(m, [x, z, yy - 0.1], r, h, { looks: ALEXANDER, flowers: 0.5, flower: YELLOW, many: m.level > 2 ? 420 : 170, size: m.level > 2 ? 0.055 : 0.085, petal: 0.06, core: 0.8, afar: [of('render', 0x8f9a35), of('render', 0x838f33)], inside: of('render', 0x4c5a26), seed: i + 2 }); }
  if (m.level > 1) plant(m.mesh, own.gardens.islandhall ?? [], m.level);
}
const IN0 = 6.68, IN1 = 10.2;
// The bank of alexanders in flower beyond the brick: [u, o, how wide, how high] of each clump.
const BANK = [[22, -5, 2.4, 1.3], [25, -2.4, 2.3, 1.3], [26, -6, 2.6, 1.5], [28, 0.4, 2.3, 1.25], [29.5, -3.6, 2.6, 1.5], [30.5, 3.4, 2.3, 1.2], [32.5, -0.4, 2.6, 1.45], [33.2, 5.6, 2.3, 1.2], [30.5, -7.2, 2.6, 1.6], [34.5, 2.6, 2.5, 1.4], [36, -2.6, 2.7, 1.5], [34.3, -5.8, 2.7, 1.6], [37.2, 6, 2.5, 1.3]];
const ALEXANDER = [0x5f7a2c, 0x6f8a33, 0x54702a, 0x7d9438].map((h) => of('render', h)), YELLOW = [0xb9bf3e, 0xc8cb4e, 0xa9b338].map((h) => of('render', h));

// The observatory behind the hall: two domes on a lawn of green matting, larch fences, and the low boarded hut. H runs along the hut's front from its west end.
const TIMBER = of('boards', 0xa39b92), PINK = of('render', 0xc99e88), GREEN = gloss(0x3f5a4c, 'green'), LARCHES = [0x6f5a42, 0x7b664c, 0x64513b, 0x857055];
function observatory(m) {
  const H = new Frame(2423.3, -5996.0, 0.978, 0.208), g0 = 32.5, fine = m.level > 1, B = { under: true }, d = -4.75, w = 7.25, eave = 34.55, top = 35.0;
  m.flat(H, [[-0.75, 11, 32.62], [-0.1, 0, 32.62], [7.5, 0, 32.62], [8.6, 11, 32.62]], [0, 0, 1], of('concrete', 0x1b3010)); domedObservatory(m, 2423.03, -5988.33, g0, { r: 1.13, wall: 1.27, slit: [-0.743, 0.667], panels: [35, 128, 250, 320] }); domedObservatory(m, 2425.75, -5990.13, g0, { r: 1.13, wall: 1.27, slit: [-0.29, 0.956], panels: [112, 20, 200, 290] });
  const wall = (g, u0, u1, o, line, s) => { levelBoards(m, g, { u0, u1, o, y0: 32.2, y1: 34.0, look: TIMBER, high: 0.15, seed: s, vary: 0.14 }); m.wall(g, { u0, u1, o, y0: 34.0, top: line, look: PINK }); };
  wall(H, 0, w, 0, [[0, eave + 0.02], [w, eave + 0.02]], 3); wall(H.back(0, 0), -w, 0, -d, [[-w, eave + 0.02], [0, eave + 0.02]], 5); for (const [u, k] of [[0, -1], [w, 1]]) { const { g, s } = outward(H, u, k), a = Math.min(0, s * d), b = Math.max(0, s * d); wall(g, a, b, 0, [[a, eave + 0.02], [(a + b) / 2, top - 0.06], [b, eave + 0.02]], 7 + k); }
  for (const k of [1, -1]) { const o = k > 0 ? 0.3 : d - 0.3; slatePitch(m, H, { u0: -0.15, u1: w + 0.15, top: [d / 2, top], foot: [o, eave - 0.05], kind: SLATES, seed: 60 + k, fascia: GREEN, high: 0.1, spout: GREEN }); }
  if (fine) capTiles(m, H, [-0.15, d / 2, top + 0.01], [w + 0.15, d / 2, top + 0.01], { r: 0.07, tones: [0x54565a], much: 0 });
  panelFence(m, H, [[-0.1, 0.9], [-0.49, 7.57], [-0.75, 11.0]], g0, { high: 1.78, tones: LARCHES }); panelFence(m, H, [[-0.1, 0.9], [0.0, 0.05]], g0, { high: 1.7, tones: LARCHES });
}

export const ISLAND_HALL = { 350104534: (mesh, level, b, Maker) => { const m = new Maker(mesh, level); hall(m); forecourt(m); },
  1329040018: (mesh, level, b, Maker) => observatory(new Maker(mesh, level)) };
