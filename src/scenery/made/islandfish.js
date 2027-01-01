// The Island Fish shop and cafe, Bryher (OpenStreetMap 232235779), as it has stood since about 2018: one square room under a slate roof that runs up to a point, orange tiles down its four hips, walls of level boards gone dark and silver,
// blue-grey doors and windows, and an open oak verandah along the front. Read from the visitor site's pictures of its front and its south-west corner, solved together with P135, P149 to P153 and P627 and the survey.
// The green cottage that stood here before it (P135, P151, P152) is not drawn.
// Judged, for no photograph shows them: the north wall and the east one (given the west wall's windows), and how the door at the north-west corner, of which only the open leaf shows, sits in its wall.
// u runs along the front from its west end, o out to the south; heights are above mean sea level.
import { block, boulder, timber } from '../kit.js';
import { Frame, lin } from '../parts.js';
import { lichen } from '../recipes.js';
import { built, gloss, hexes, of, surveyed, turnedAt } from '../kit/basics.js';
import { downpipe } from '../kit/fittings.js';
import { barChair, boardTable, foldingTable, plankBench } from '../kit/furniture.js';
import { deck, gravel } from '../kit/ground.js';
import { lettering } from '../kit/lettering.js';
import { beschorneria, grow, seedHead, twigBush, youngPalm } from '../kit/planting.js';
import { oakVerandah, squareRails } from '../kit/porches.js';
import { creels } from '../kit/quayside.js';
import { hipTiles, tentRoof } from '../kit/roofs.js';
import { levelBoards, post } from '../kit/walls.js';
import { casement } from '../kit/windows.js';
import { ropePosts } from '../kit/yardwalls.js';

const H = new Frame(-1868.307, -5229.331, 0.9971, -0.0756), L = 10.17, D = 10.19, FLOOR = 6.52, FOOT = 6.1, TOP = 9.0, TIP = 11.48, FRONT = 1.65;
const BLUE = gloss(0x4f718d, 'blue'), BOARD = of('boards', 0x5f564f), OAK = 0x8a7d6f, SLATES = { slate: [0x4d5660, 0x464e58, 0x555e68, 0x4a535e], growth: [0x5d6468, 0x676c6c, 0x59605f] }, HIPS = of('concrete', 0xc97450), EDGE = gloss(0x3b4045, 'black'), BLACK = gloss(0x24272a, 'black'), WHITE = gloss(0xe9eae8), STEEL = gloss(0x8f959a, 'grey', 110);
const OAKS = [0x7d7061, 0x72665a, 0x887a69, 0x6b6055];
const two = (u0, u1) => casement(u0, u1, 7.5, 8.44, { split: [0.5] }, { paint: BLUE, frame: 0.1, deep: 0.05 }), three = (u0, u1, y0 = 7.5, y1 = 8.44) => casement(u0, u1, y0, y1, { split: [0.333, 0.667] }, { paint: BLUE, frame: 0.1, deep: 0.05 });

function walls(m) {
  const side = { y0: FOOT, y1: TOP, look: BOARD, high: 0.152 }, W = H.across(0, 0, -1), E = H.across(L, 0, 1), N = H.back(0, -D), near = m.level > 2;
  const door = { u0: 2.91, u1: 4.73, y0: FLOOR, y1: 8.43, style: 'door', leaf: 'farm', panes: [1, 1], paint: BLUE, frame: BLUE, sill: false, step: false, deep: 0.06, metal: STEEL };
  levelBoards(m, H, { ...side, u0: 0, u1: L, holes: [two(1.5, 2.42), door, two(5.27, 6.17), three(7.6, 9.2)], seed: 1 });
  levelBoards(m, W, { ...side, u0: -D, u1: 0, holes: [three(-7.95, -6.3, 7.62, 8.53), three(-3.4, -1.65, 7.62, 8.53)], seed: 2 });
  levelBoards(m, E, { ...side, u0: 0, u1: D, holes: [three(1.65, 3.4, 7.62, 8.53), three(6.3, 7.95, 7.62, 8.53)], seed: 3 });
  levelBoards(m, N, { ...side, u0: -L, u1: 0, holes: [three(-8.2, -6.5, 7.62, 8.53), { u0: -1.15, u1: -0.2, y0: FLOOR, y1: 8.5, style: 'door', leaf: 'plain', paint: gloss(0x25282b, 'black'), frame: BLUE, sill: false, step: false, deep: 0.1 }], seed: 4 });
  if (m.level < 2) return;
  const trim = (g, list, w = 0.12) => list.forEach((u) => post(m, g, u - w / 2, u + w / 2, 0, 0.04, FOOT, TOP - 0.1, 0x6d6259)); trim(H, [0.06, 1.42, 2.5, 2.84, 4.8, 5.19, 6.25, 7.52, 9.28, L - 0.06]); trim(W, [-D + 0.06, -4.85, -0.06], 0.16); trim(E, [0.06, 5.1, D - 0.06], 0.16); trim(N, [-L + 0.06, -5.1, -0.06], 0.16);
  m.box(H, 0, L, 0, 0.035, 8.45, 8.6, timber(H, 0x6d6259), { under: true }); for (const [u0, u1] of [[1.5, 2.42], [5.27, 6.17], [7.6, 9.2]]) m.box(H, u0 - 0.07, u1 + 0.07, 0, 0.09, 7.44, 7.5, BLUE, { under: true });
  for (const [u0, u1] of [[-7.95, -6.3], [-3.4, -1.65]]) for (const g of [W]) m.box(g, u0 - 0.07, u1 + 0.07, 0, 0.09, 7.56, 7.62, BLUE, { under: true });
  { const g = new Frame(...[0, 2].map((i) => H.at(0.2, -D, 0)[i]), -H.n[0], -H.n[1]); m.box(g, 0.02, 0.92, -0.045, 0, FLOOR, 8.46, BLUE, { under: true, back: true }); m.box(g, 0.14, 0.8, -0.05, -0.045, 7.4, 8.32, BLACK, {}); } // the door at the north-west corner, hooked open
  for (const o of [-D, 0]) downpipe(m, W, o === 0 ? -0.2 : -D + 0.2, 0.05, 6.55, 8.75, gloss(0x8d9296, 'grey')); for (const [u, y] of [[-9.5, 7.95], [-8.8, 7.7]]) m.box(W, u - 0.1, u + 0.1, 0, 0.12, y - 0.13, y + 0.13, WHITE, { under: true });
  // by the door: an oval lamp in a cage, a white key safe, the handle and a green notice
  const q = near ? 14 : 8, lamp = (r, h, o0, o1, look) => { for (let i = 0; i < q; i++) { const at = (k, o) => { const a = (k / q) * 6.2832; return [4.94 + Math.cos(a) * r, o, 8.26 + Math.sin(a) * h]; }; m.flat(H, [at(i, o0), at(i + 1, o0), at(i + 1, o1), at(i, o1)], [Math.cos(((i + 0.5) / q) * 6.28), 0, Math.sin(((i + 0.5) / q) * 6.28)], look); m.flat(H, [[4.94, o1 + 0.012, 8.26], at(i, o1), at(i + 1, o1)], [0, 1, 0], look); } };
  lamp(0.075, 0.125, 0.02, 0.07, EDGE); lamp(0.06, 0.108, 0.07, 0.11, gloss(0xd6dbd8)); if (near) { for (const d of [-0.028, 0, 0.028]) m.mesh.bar(H.at(4.94 + d, 0.124, 8.16), H.at(4.94 + d, 0.124, 8.36), 0.004, EDGE, 4); for (const d of [-0.04, 0.04]) m.mesh.bar(H.at(4.885, 0.124, 8.26 + d), H.at(4.995, 0.124, 8.26 + d), 0.004, EDGE, 4); }
  block(m, H, 2.55, 2.65, 0.04, 0.1, 7.58, 7.84, WHITE, { c: 0.02 }); if (near) { m.box(H, 2.58, 2.62, 0.1, 0.105, 7.64, 7.69, EDGE); m.box(H, 3.74, 3.77, 0, 0.03, 7.28, 7.5, STEEL); m.mesh.bar(H.at(3.755, 0.05, 7.47), H.at(3.64, 0.05, 7.47), 0.009, STEEL, 6); }
  m.box(H, 4.33, 4.55, -0.03, -0.018, 7.3, 7.44, gloss(0x3fb24a, 'green')); m.box(H, 2.95, 4.69, 0, 0.05, FLOOR, FLOOR + 0.05, STEEL);
  board(m);
}

// The name on its white board: small capitals after great ones in green, and a blue lobster
const LOBSTER = [[[0, 0.12], [0.1, 0.02], [0.16, 0.12], [0.1, 0.22], [0.02, 0.24]], [[0.1, 0.12], [0.18, 0.06], [0.3, 0.2], [0.24, 0.36], [0.12, 0.24]], [[0.24, 0.2], [0.34, 0.2], [0.48, 0.44], [0.42, 0.58], [0.28, 0.48], [0.2, 0.34]], [[0.4, 0.42], [0.5, 0.42], [0.62, 0.6], [0.58, 0.7], [0.46, 0.62]], // tail, body, head
  [[0.5, 0.66], [0.56, 0.62], [0.68, 0.84], [0.62, 0.86]], [[0.6, 0.82], [0.72, 0.76], [0.92, 0.82], [0.98, 0.9], [0.8, 0.98], [0.64, 0.92]], [[0.9, 0.82], [1.02, 0.74], [1.0, 0.86], [0.94, 0.9]], [[0.56, 0.56], [0.6, 0.5], [0.72, 0.58], [0.7, 0.64]], [[0.68, 0.64], [0.72, 0.52], [0.9, 0.54], [0.98, 0.62], [0.84, 0.7]], [[0.9, 0.55], [1.0, 0.48], [1.02, 0.58], [0.95, 0.62]], // its two claws
  ...[[0.3, 0.2, 0.42, 0.02], [0.36, 0.26, 0.5, 0.1], [0.42, 0.34, 0.58, 0.22], [0.26, 0.42, 0.1, 0.5], [0.32, 0.52, 0.16, 0.62]].map(([a, b, c, d]) => [[a - 0.014, b], [a + 0.016, b + 0.014], [c, d]])]; // and legs
function board(m) {
  const u0 = 0.36, u1 = 1.11, y0 = 7.7, y1 = 8.25, GREEN = of('render', 0x4d7d3c), INK = of('render', 0x1f4a78); block(m, H, u0, u1, 0.03, 0.06, y0, y1, WHITE, { c: 0.004 }); if (m.level < 3) return;
  const word = (name, a, y, high, wide) => lettering(m, H, name, { mid: a + wide / 2, o: 0.0625, y, high, wide, look: GREEN });
  word('islandfish I', 0.445, 7.99, 0.105, 0.045); word('islandfish SLAND', 0.497, 7.99, 0.08, 0.35); word('islandfish F', 0.5, 7.875, 0.105, 0.07); word('islandfish ISH', 0.578, 7.875, 0.08, 0.19);
  for (const p of LOBSTER) m.flat(H, p.map(([a, b]) => [0.755 + a * 0.28, 0.0628, 7.845 + b * 0.2]), [0, 1, 0], INK);
}

function roof(m) {
  const at = (u, o) => { const [x, , z] = H.at(u, o, 0); return [x, z]; }, ring = [at(0, 0), at(L, 0), at(L, -D), at(0, -D)]; // against the clock on the map
  tentRoof(m, ring, [...at(L / 2, -D / 2), TIP], TOP, { over: 0.2, hip: null, kind: SLATES, gold: lichen({ ridge: 0, all: 0.05 }), wide: 0.3, gauge: 0.2, eave: EDGE });
  const e = TOP - ((TIP - TOP) / (D / 2)) * 0.2, c = 0.22; [[-c, c], [L + c, c], [L + c, -D - c], [-c, -D - c]].forEach((p, i) => hipTiles(m, H, [L / 2, -D / 2, TIP + 0.02], [...p, e + 0.03], { look: HIPS, seed: 1 + i * 20 }));
  const n = m.level > 2 ? 10 : 6, [x, z] = at(L / 2, -D / 2); if (m.level > 1) m.mesh.lathe({ x, z, sides: n, rings: [[0.17, TIP - 0.06], [0.13, TIP + 0.06], [0.05, TIP + 0.11], [0.001, TIP + 0.12]], ...HIPS });
}

const POSTS = [0.1, 2.62, 5.12, 7.62, 10.1], GAP = [2.71, 5.03];
function verandah(m) {
  oakVerandah(m, H, { posts: POSTS, o: FRONT, y: 8.54, floor: 6.3, back: 0.02, bays: [1], tones: OAKS, seed: 3 });
  deck(m, H, [[-0.02, 0.02], [10.2, 0.02], [10.2, 1.76], [-0.02, 1.76]], FLOOR, { deep: 0.3, tones: [0x8d8073, 0x82766a, 0x978b7d, 0x786d62] });
  const rails = (line) => squareRails(m, H, line, FLOOR, { high: 0.88, gap: 0.21, posts: 9, tones: [0x9c8f80, 0x8f8273, 0xa69989] }); rails([[0.1, 0.1], [0.1, FRONT]]); rails([[0.19, FRONT], [2.53, FRONT]]); rails([[5.21, FRONT], [7.53, FRONT]]); rails([[7.71, FRONT], [10.01, FRONT]]); rails([[10.1, FRONT], [10.1, 0.1]]);
  m.box(H, ...GAP, 1.76, 2.05, 6.2, FLOOR - 0.08, of('concrete', 0xa39c8e), {}); // the stone step at the gap
  // painted tables with benches, and a bar to sit up at under the window on the right
  const B = 0x4f718d; boardTable(m, H, 1.35, 0.85, FLOOR, { long: 1.3, hex: B, seed: 2 }); boardTable(m, H, 5.95, 1.22, FLOOR, { long: 1.5, deep: 0.48, high: 0.9, hex: B, seed: 5 }); boardTable(m, H, 8.6, 0.9, FLOOR, { long: 1.3, hex: B, seed: 8 });
  for (const [a, b, p] of [[0.75, 1.95, 0.22], [8.0, 9.2, 0.28], [8.0, 9.2, 1.28]]) plankBench(m, H, a, b, p, p + 0.3, FLOOR, B); barChair(m, H, 2.32, 0.9, FLOOR, Math.PI / 2, { seat: 0.46, high: 0.9, hex: B, wood: B }); for (const u of [5.55, 6.45]) barChair(m, H, u, 0.66, FLOOR, 0, { hex: B, seat: 0.66, high: 1.18 });
}

// The game's own ground round the shop, every 2 m from u -6 and o 0, and what is laid on it
const LAND = surveyed([[7.85, 7.85, 7.88, 7.85, 7.8, 7.78, 7.65, 7.37], [7.57, 7.59, 7.7, 7.65, 7.57, 7.56, 7.48, 7.32], [6.96, 7.03, 7.24, 7.35, 7.35, 7.38, 7.31, 7.15], [6.54, 6.61, 6.87, 7.11, 7.14, 7.19, 7.1, 6.93], [6.57, 6.62, 6.7, 6.84, 6.85, 6.87, 6.84, 6.73], [6.64, 6.61, 6.57, 6.63, 6.67, 6.68, 6.7, 6.62], [6.68, 6.58, 6.51, 6.57, 6.51, 6.52, 6.56, 6.51], [6.61, 6.52, 6.4, 6.43, 6.4, 6.37, 6.39, 6.37], [6.43, 6.39, 6.38, 6.28, 6.23, 6.25, 6.24, 6.22], [6.35, 6.33, 6.24, 6.14, 6.11, 6.11, 6.11, 6.13]], -6, 0);
function yard(m) {
  const B = 0x4f718d;
  const on = (u, o) => LAND(u, o) + 0.035, left = [[2.75, 1.95], [3.3, 2.8], [3.9, 3.7], [4.6, 4.5], [5.4, 5.2], [6.2, 5.8], [7.2, 6.4], [8.5, 6.9], [10, 7.3]], right = [[5.0, 1.95], [5.1, 2.6], [5.4, 3.2], [5.9, 3.8], [6.5, 4.3], [7.2, 4.7], [8.0, 5.0], [9.0, 5.3], [10.2, 5.5]];
  if (m.level > 0.5) gravel(m, H, left, right, on, { look: of('concrete', 0xb3aea6), stones: [0xc9c5be, 0xaaa59c, 0xd8d5cf, 0x96918a, 0xbdb8af], many: 260, seed: 4 });
  if (m.level < 2) return; const GREY = { tones: hexes([0xa8a193, 0x9b9486, 0xb3ac9e]), lichen: lin(0xd0cdc2), rough: 0.05 };
  for (const [u, o, l, w, h, t, s, y] of [[2.28, 2.02, 0.29, 0.2, 0.52, 0.2, 3, 6.72], [5.55, 2.05, 0.4, 0.3, 0.74, -0.1, 4, 6.78], [1.3, 1.95, 0.35, 0.16, 0.09, 0.1, 5, 6.6], [0.5, 1.96, 0.3, 0.16, 0.08, 0, 6, 6.62], [6.9, 1.96, 0.38, 0.17, 0.09, 0.1, 7, 6.56], [8.2, 1.96, 0.42, 0.17, 0.09, 0, 8, 6.5], [9.4, 1.96, 0.36, 0.16, 0.09, 0, 9, 6.42]]) boulder(m, H, u, o, y, [l, w, h], t, s, { ...GREY, square: 0.4 }); // two stones on end either side of the way in, flat ones along the deck's foot
  boulder(m, H, 2.6, 7.7, LAND(2.6, 7.7) + 0.12, [0.95, 0.6, 0.52], -0.3, 12, { ...GREY, square: 0.25, rough: 0.07 });
  { const g = turnedAt(H, 4.25, 4.75, 1.45); creels(m, g, 0, 0, LAND(4.25, 4.75) + 0.02, { n: [1, 1, 1], wide: 0.66, long: 0.8, tall: 0.5, ropes: [0x1f5f5c, 0x2a6c66], seed: 6 }); } // one old pot on the grass
  ropePosts(m, H, [[3.25, 2.95], [5.75, 5.95], [8.3, 7.2]].map(([u, o]) => [u, o, LAND(u, o)]), { high: 0.5 });
  foldingTable(m, H, 0.9, 5.3, LAND(0.9, 5.3), 0.5, B); plankBench(m, H, 1.3, 2.3, 5.75, 6.05, LAND(1.8, 5.9), 0xb5905c);
  let i = 0; for (const [u, o, du, dp, h] of [[0.2, 2.9, -0.25, 0.1, 1.15], [0.5, 3.3, 0.1, 0.2, 1.3], [0.9, 3.0, 0.02, 0.1, 1.45], [1.1, 3.4, -0.1, 0.3, 1.2], [1.3, 3.1, 0.15, 0, 1.3], [1.5, 3.6, 0.2, 0.25, 1.1], [1.7, 3.0, 0.3, 0.2, 1.25], [1.9, 3.4, 0.1, 0.3, 1.05], [2.1, 3.1, 0.35, 0.1, 1.15], [-0.3, 3.2, -0.2, 0.3, 1.2], [0.7, 3.8, -0.2, 0.4, 1.0], [2.2, 3.7, 0.9, 0.35, 0.75], [1.2, 2.7, 0.05, -0.1, 1.4], [0, 3.6, -0.3, 0.2, 1.1]]) seedHead(m, H, [u, o, LAND(u, o) + 0.1], [u + du, o + dp, LAND(u, o) + h], i++, true);
  for (const [u, o, s, stems, k] of [[-4.9, 4.1, 0.95, [[0.1, 2.3, 1.3], [-0.5, 1.9, 1.5], [0.9, 2.0, 1.0]], 2], [-3.9, 4.9, 0.9, [[0.3, 2.4, 1.3], [-0.2, 1.8, 1.6]], 5], [-3.1, 3.9, 0.9, [[-0.3, 2.2, 1.4], [0.6, 1.9, 1.5], [2.8, 1.2, 1.2]], 9], [-2.0, 4.8, 0.8, [[0.2, 1.9, 1.5]], 12]]) beschorneria(m, H, u, o, LAND(u, o), s, stems, k);
  for (const [u, o, h, w, s] of [[2.4, 9.3, 1.15, 1.3, 2], [1.7, 9.0, 1.0, 1.2, 5], [2.0, 10.1, 1.2, 1.3, 8]]) twigBush(m, H, u, o, LAND(u, o), { high: h, wide: w, seed: s });
  youngPalm(m, H, -6.9, 6.3, LAND(-6.9, 6.3), 1.15);
}

export const ISLAND_FISH = { 232235779: built(walls, roof, verandah, yard, (m) => grow(m, 'islandfish')) };
