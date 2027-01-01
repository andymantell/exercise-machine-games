// The long white house under Watch Hill, Bryher (OpenStreetMap 232235894), from P150, P151 and P152, all from the water to the east and solved together with the sheds below it and the survey: three houses' lengths in one row,
// the middle one with an upper floor set back under the roof behind dark boards, white render, new grey slates with dark red ridges, two chimneys, and a stone porch under a pale gable.
// Judged, for hedges hide it or nobody photographed it: the whole west side (its roofs, and the gable that looks out behind, are the survey's), the lower halves of the front windows, the door in the porch, both end walls.
// u runs along the front from its south end, o out to the east; heights are above mean sea level.
import { Frame } from '../parts.js';
import { granite, lichen } from '../recipes.js';
import { built, gloss, hexes, of, sheet } from '../kit/basics.js';
import { downpipe } from '../kit/fittings.js';
import { grow } from '../kit/planting.js';
import { smallContainer } from '../kit/quayside.js';
import { bargeLine, hipTiles, slatePitch } from '../kit/roofs.js';
import { endWall, GREY_RUBBLE, levelBoards, uprightBoards } from '../kit/walls.js';
import { casement } from '../kit/windows.js';
import { closeFence } from '../kit/yardwalls.js';

const W = new Frame(-1892.178, -5274.2, -0.1429, -0.9897), FOOT = 9.9, WALL = of('render', 0xe9e6dc), WHITE = gloss(0xf0f0ec), BLACK = gloss(0x26282b, 'black'), SLATES = { slate: [0x62686e, 0x5b6167, 0x696f74, 0x575d63], growth: [0x686d6c, 0x6c7070, 0x62686a] }, PALE = { slate: [0xd0d3d2, 0xc9cccb, 0xd7d9d7, 0xc4c8c8], growth: [0xcfcfca, 0xc9c9c3, 0xd4d3cd] }, CREST = of('concrete', 0x5f3831), DARK = of('boards', 0x35363a), CAP = of('render', 0x8b8780);
const STONE = { ...GREY_RUBBLE, tones: hexes([0x8a8781, 0x7d7a75, 0x96928b, 0x716f6b, 0x88827a, 0x9c9993]), look: of('rubble', 0x86837d) };
const MID = -4.11, TOP = 16.34, FALL = (TOP - 12.73) / 4.12, front = (o) => TOP - FALL * (o - MID), FACE = -0.28, grown = lichen({ ridge: 0, all: 0.08 });
const win = (a, b, y0, y1, split = [0.5], more) => casement(a, b, y0, y1, { split, grid: [1, 2] }, { paint: WHITE, frame: 0.08, deep: 0.09, sill: true, ...more }), plain = (m) => sheet(m, WALL);

function roofs(m) {
  const pitch = (u0, u1, top, foot, seed, more) => slatePitch(m, W, { u0, u1, top, foot, kind: SLATES, grown, seed, wide: 0.3, gauge: 0.21, fascia: WHITE, spout: BLACK, ...more }), on = (o) => [o, front(o)];
  pitch(0.4, 5.87, on(-2.4), on(0.01), 1); pitch(0.4, 5.87, on(-2.4), [-5.3, 12.71], 2); // the south house: its front is one slope with the middle one's
  pitch(5.77, 8.6, [MID, TOP], on(0.01), 3); pitch(8.6, 14.29, [MID, TOP], on(-1.55), 4); pitch(5.77, 14.29, [MID, TOP], [-9.1, 12.95], 5);
  pitch(14.19, 25.6, [-3.78, 15.05], [-0.9, 12.83], 6); pitch(14.19, 25.6, [-3.78, 15.05], [-7.15, 12.6], 7);
  for (const [u0, u1, o, y] of [[0.4, 5.8, -2.4, front(-2.4)], [5.77, 13.75, MID, TOP], [14.3, 25.6, -3.78, 15.05]]) hipTiles(m, W, [u0, o, y + 0.0], [u1, o, y + 0.0], { look: CREST, r: 0.1, joint: of('concrete', 0x4c2c27), seed: u0 });
  // the wing behind, its gable to the west
  const wing = (way, seed) => { const f = new Frame(...[0, 2].map((i) => W.at(18.5, way > 0 ? -10.15 : -5.2, 0)[i]), way * W.n[0], way * W.n[1]); slatePitch(m, f, { u0: 0, u1: 4.95, top: [0, 14.25], foot: [2.25, 12.8], kind: SLATES, grown, seed, wide: 0.3, gauge: 0.21, fascia: WHITE, spout: BLACK }); }; wing(1, 8); wing(-1, 9); hipTiles(m, W, [18.5, -10.1, 14.26], [18.5, -5.2, 14.26], { look: CREST, r: 0.1 });
}

function walls(m) {
  const some = m.level > 0.5, fine = m.level > 1, H = (list) => (some ? list : []), wall = (u0, u1, o, y, holes) => m.wall(W, { u0, u1, o, y0: FOOT, top: [[u0, y], [u1, y]], look: WALL, holes: H(holes) }), B = W.back(0, 0), back = (u0, u1, o, y, holes) => m.wall(B, { u0: -u1, u1: -u0, o: -o, y0: FOOT, top: [[-u1, y], [-u0, y]], look: WALL, holes: H(holes.map((h) => ({ ...h, u0: -h.u1, u1: -h.u0 })).sort((p, q) => p.u0 - q.u0)) });
  const door = (a, b, paint) => ({ u0: a, u1: b, y0: 10.38, y1: 12.45, style: 'door', leaf: 'half', paint, frame: WHITE, sill: false });
  wall(0.5, 8.6, FACE, 12.8, [win(1.4, 2.6, 11.4, 12.5, [0.333, 0.667]), win(4.15, 5.0, 11.4, 12.5), door(6.5, 7.45, gloss(0x6f8290, 'blue'))]);
  wall(8.6, 14.19, -2.05, 12.8, [win(9.3, 10.1, 11.45, 12.52), win(12.15, 12.9, 11.45, 12.52)]); levelBoards(m, W, { u0: 8.6, u1: 14.19, o: -1.72, y0: 12.74, y1: 14.2, holes: H([win(11.05, 11.82, 13.04, 14.08)]), look: DARK, high: 0.2, seed: 3 }); m.flat(W, [[8.6, -2.05, 12.74], [14.19, -2.05, 12.74], [14.19, -1.7, 12.74], [8.6, -1.7, 12.74]], [0, 0, -1], DARK);
  wall(14.19, 25.5, -1.15, 12.88, [win(15.2, 16.1, 11.4, 12.5), win(16.9, 17.7, 11.4, 12.5), win(21.75, 22.15, 11.6, 12.5, []), win(22.45, 23.2, 11.4, 12.5), win(23.75, 24.55, 11.4, 12.5)]);
  back(0.5, 5.87, -5.15, 12.75, [win(2, 3, 11.4, 12.4)]); back(5.87, 14.19, -8.95, 12.98, [win(7.2, 8.2, 11.4, 12.5), door(9.4, 10.3, WHITE), win(11.6, 12.8, 11.4, 12.5)]); back(14.19, 25.5, -7.0, 12.65, [win(22.4, 23.4, 11.4, 12.4)]);
  // the gables
  const end = (u, way, line, holes = []) => endWall(m, W, u, way, line, plain(m), FOOT, H(holes)), sg = [[-5.15, 12.75], [-2.4, front(-2.4) - 0.05], [FACE, front(FACE) - 0.05]], mg = [[-8.95, 12.98], [MID, TOP - 0.05], [FACE, front(FACE) - 0.05]], ng = [[-7.0, 12.65], [-3.78, 15.0], [-1.15, 12.97]];
  end(0.5, -1, sg); end(5.87, -1, mg); end(14.19, 1, [[-8.95, 12.98], [MID, TOP - 0.05], [-1.7, front(-1.7) - 0.05]]); end(8.6, 1, [[-2.05, front(-2.05) - 0.05], [FACE, front(FACE) - 0.05]]); end(25.5, 1, ng, [win(-4.4, -3.4, 11.4, 12.5)]);
  { const G = (u, way, l) => endWall(m, W, u, way, l, plain(m), FOOT, []); for (const [u, way] of [[16.3, -1], [20.7, 1]]) G(u, way, [[-10.05, 12.82], [-6.9, 12.82]]); m.wall(B, { u0: -20.7, u1: -16.3, o: 10.05, y0: FOOT, top: [[-20.7, 12.82], [-18.5, 14.2], [-16.3, 12.82]], look: WALL, holes: H([win(-19.2, -17.8, 11.4, 12.6)]) }); }
  // white boards up the gables
  if (some) for (const [u, way, l] of [[0.38, -1, sg], [5.75, -1, mg], [14.31, 1, mg.slice(0, 2).concat([[-1.55, front(-1.55) - 0.02]])], [25.62, 1, ng]]) for (let i = 1; i < l.length; i++) { const [[a, p], [b, q]] = [l[i - 1], l[i]]; for (const w of [1, -1]) m.flat(W, [[u, a, p + 0.06], [u, b, q + 0.06], [u, b, q - 0.13], [u, a, p - 0.13]], [w * way, 0, 0], WHITE); }
  if (fine) for (const [u, o, y] of [[8.45, FACE, 12.55], [0.75, FACE, 12.55], [14.05, -2.05, 12.7], [25.3, -1.15, 12.6]]) { const [x, , z] = W.at(0, o, 0); downpipe(m, new Frame(x, z, ...W.t), u, 0.05, 10.35, y, BLACK); }
  if (fine) { uprightBoards(m, W, { u0: 13.95, u1: 14.19, o: -1.7, y0: 12.74, top: [[13.95, 14.2], [14.19, 14.2]], tones: [0x35363a], look: DARK }); }
}

// The porch: split grey stone, a window in its gable, white boards and pale slates
function porch(m) {
  const C = 19.7, h = 1.37, F = 1.2, some = m.level > 0.5, [x, , z] = W.at(0, F, 0), f = new Frame(x, z, ...W.t), gable = [[C - 1.2, 12.55], [C, 13.95], [C + 1.2, 12.55]];
  granite(m, f, { u0: C - 1.2, u1: C + 1.2, y0: FOOT, top: gable, holes: some ? [win(C - 0.45, C + 0.45, 11.55, 12.5)] : [] }, 'coursed', { ...STONE, seed: 5, swell: 0 });
  for (const way of [-1, 1]) { endWall(m, W, C + way * 1.2, way, [[-1.15, 12.55], [F, 12.55]], (g, w) => granite(m, g, w, 'coursed', { ...STONE, seed: 7 + way, swell: 0 }), FOOT, some && way > 0 ? [{ u0: -0.55, u1: 0.4, y0: 10.38, y1: 12.4, style: 'door', leaf: 'half', paint: WHITE, frame: WHITE, sill: false }] : []);
    const g = new Frame(...[0, 2].map((i) => W.at(C, way > 0 ? -2.4 : F + 0.12, 0)[i]), way * W.n[0], way * W.n[1]), L = F + 0.12 + 2.4; slatePitch(m, g, { u0: 0, u1: L, top: [0, 14.04], foot: [h + 0.05, 12.5], kind: PALE, grown: lichen({ ridge: 0, all: 0.1 }), seed: 11 + way, wide: 0.28, gauge: 0.2, trough: false, fascia: WHITE, spout: WHITE }); }
  bargeLine(m, f, [[C - h - 0.05, 12.52], [C, 14.06], [C + h + 0.05, 12.52]], 0.14, 0.17, WHITE); hipTiles(m, W, [C, -2.3, 14.05], [C, F + 0.1, 14.05], { look: of('concrete', 0x9c8f88), r: 0.07 });
}

function stacks(m) {
  const stack = (u, o, l, w, y0, y1, y2) => { m.box(W, u - l / 2, u + l / 2, o - w / 2, o + w / 2, y0, y1, WALL, { back: true }); m.box(W, u - l / 2 - 0.02, u + l / 2 + 0.02, o - w / 2 - 0.02, o + w / 2 + 0.02, y1, y2, CAP, { back: true, under: true }); if (m.level > 1) { m.box(W, u - l / 2 - 0.06, u + l / 2 + 0.06, o - w / 2 - 0.06, o + w / 2 + 0.06, y2 - 0.1, y2, CAP, { back: true, under: true }); m.box(W, u - l / 2 - 0.04, u + l / 2 + 0.04, o - w / 2 - 0.04, o + w / 2 + 0.04, y0 + 0.25, y0 + 0.33, of('concrete', 0x868d93), { back: true, under: true }); } };
  stack(0.85, -2.4, 0.66, 0.9, 14.1, 15.45, 16.02); stack(14.05, MID, 0.75, 1.0, 15.6, 16.75, 17.42);
}

const gate = (m) => closeFence(m, W, [[7.3, 2.6], [9.1, 2.6]], 9.6, 11.3, 3, { look: of('boards', 0x7b6354), tones: [0x7b6354, 0x6f594c, 0x866d5d, 0x755e50] }); // the brown gate in the hedge

// The two blue containers on the slope before it, side by side
const stores = (m) => { const T = new Frame(-1882.63, -5272.85, -0.655, 0.754); smallContainer(m, T, 0, 0, 8.75, { look: gloss(0x24425f, 'blue', 150) }); smallContainer(m, T, 2.6, -0.2, 8.75, { look: gloss(0x1c3656, 'blue', 150) }); };

export const WHITE_HOUSE = { 232235894: built(roofs, walls, porch, stacks, gate, stores, (m) => grow(m, 'bryherwhitehouse')) };
