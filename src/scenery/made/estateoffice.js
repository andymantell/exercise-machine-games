// The Tresco Estate Office by the beach at Old Grimsby: a long low granite store under brown clay tiles, its woodwork pale blue, and the weathered kiosk of boards before its right-hand end.
// Read from P1315 (the front, from the sea), P1349 (the north gable and the kiosk when it was new), P1230 and P1318, solved together with the laser survey (photo-tools/house).
// u runs along the front from its left end, o out from it, metres over mean sea; K is the kiosk's own frame.
// Judged: what the kiosk hides of the front, where P1318 shows only that there is another window; the back wall, which no photograph shows, is plain.
import { Frame } from '../parts.js';
import { POINTING } from '../recipes.js';
import { ridge } from '../kit.js';
import { built, gloss, hexes, of } from '../kit/basics.js';
import { laidWall, levelBoards, sideWall } from '../kit/walls.js';
import { eaveBoards, tileSlope, bargeLine } from '../kit/roofs.js';
import { roundLamp } from '../kit/fittings.js';
import { grow } from '../kit/planting.js';

const AT = [-717.928, -5760.546, 0.42631, -0.90457], L = 10.2, A = 0.35, FRONT = [0.2, 7.118], BACK = [-8.76, 7.788], TOP = [-4.726, 8.811], FOOT = 4.3;
const SKY = gloss(0x9fbccb, 'blue'), BLACK = gloss(0x24262a, 'black'), BOARD = of('boards', 0xdedcd3), SILL = of('concrete', 0x8c8474);
const STONE = { tones: hexes([0xb5a68c, 0xa89a82, 0xc2b499, 0x9a8c76, 0xb8a585, 0xcbbfa8, 0xa5937a]), look: of('rubble', 0xb0a188), mortar: POINTING.pale, high: [0.2, 0.42], long: [0.28, 0.8], split: 0.55, swell: 0.012, fill: true };
const TILES = { far: 0x5f4338, tones: [0x624438, 0x5a3f35, 0x6a4a3c, 0x543e37, 0x724f40, 0x5f453b], wide: 0.24, gauge: 0.34 };
function house(m) {
  const f = new Frame(...AT), fine = m.level > 1, y = (o) => (o > TOP[0] ? TOP[1] - ((TOP[1] - FRONT[1]) * (o - TOP[0])) / (FRONT[0] - TOP[0]) : TOP[1] - ((TOP[1] - BACK[1]) * (TOP[0] - o)) / (TOP[0] - BACK[0])) - 0.06;
  for (const [foot, s] of [[FRONT, 1], [BACK, 2]]) { tileSlope(m, f, { left: () => A - 0.1, right: () => L + 0.1, top: TOP, foot, kind: TILES, seed: 7 * s }); eaveBoards(m, f, A - 0.1, L + 0.1, foot[0], foot[1] - 0.03, { deep: 0.17, inn: 0.2, look: SKY, spout: SKY, way: s > 1 ? -1 : 1 }); m.flat(f, [[A - 0.1, TOP[0], TOP[1] - 0.06], [L + 0.1, TOP[0], TOP[1] - 0.06], [L + 0.1, foot[0], foot[1] - 0.06], [A - 0.1, foot[0], foot[1] - 0.06]], [0, 0, -1], of('boards', 0x54473c)); }
  ridge(m, f, A - 0.1, L + 0.1, TOP[0], TOP[1] + 0.05, 0.33, of('concrete', 0x77493b), { r: 0.13 }); if (m.level === 2) m.box(f, A - 0.1, L + 0.1, TOP[0] - 0.12, TOP[0] + 0.12, TOP[1], TOP[1] + 0.09, of('concrete', 0x77493b));
  const win = (a, b, y0, y1, split = [0.5]) => ({ u0: a, u1: b, y0, y1, style: { split, vent: [...split, 0].map(() => 0.5) }, make: 'casement', paint: SKY, frame: 0.1, deep: 0.13, sill: false, ledge: SILL, ajar: false });
  laidWall(m, f, { u0: A, u1: L, y0: FOOT, top: [[A, y(0)], [L, y(0)]] }, { stone: STONE, block: of('concrete', 0xa5957a), blocks: [[2.1, 3.4, 6.57, 6.9], [4.4, 5.6, 6.72, 6.98]], holes: [win(2.25, 3.2, 5.35, 6.55), { u0: 4.55, u1: 5.45, y0: 4.85, y1: 6.68, style: 'door', leaf: 'stable', straps: false, paint: SKY, frame: SKY, sill: false, deep: 0.14 }, win(6.5, 8.0, 5.35, 6.55, [0.335, 0.67])] }, 1, 3);
  laidWall(m, f.back(0, 0), { u0: -L, u1: -A, o: -BACK[0] - 0.16, y0: 5.4, top: [[-L, y(BACK[0] + 0.16)], [-A, y(BACK[0] + 0.16)]] }, { stone: STONE }, -1, 5);
  const line = [[BACK[0] + 0.16, y(BACK[0] + 0.16)], [TOP[0], y(TOP[0])], [0, y(0)]]; { const g = f.across(A, 0, -1); laidWall(m, g, { u0: line[0][0], u1: 0, y0: FOOT, top: line }, { stone: STONE }, 1, 9); }
  { const g = f.across(L, 0, 1), r = line.map(([o, h]) => [-o, h]).reverse(); levelBoards(m, g, { u0: 0, u1: r[2][0], y0: 6.0, top: r, look: BOARD, high: 0.16, vary: 0.03, seed: 3 }); laidWall(m, g, { u0: 0, u1: r[2][0], o: 0.02, y0: FOOT, top: [[0, 6.02], [r[2][0], 6.02]] }, { stone: STONE }, 1, 11); bargeLine(m, g, [[-FRONT[0], FRONT[1]], [-TOP[0], TOP[1]], [-BACK[0], BACK[1]]], 0.11, 0.17, SKY); if (fine) roundLamp(m, g, 2.2, 6.9, 0.02); }
  bargeLine(m, f.across(A, 0, -1), [[BACK[0], BACK[1]], [TOP[0], TOP[1]], [FRONT[0], FRONT[1]]], 0.11, 0.17, SKY);
  if (fine) { m.pipe(f, 1.0, 0, 4.9, 7.0, BLACK); roundLamp(m, f, 4.2, 6.66); }
}
const K = [-700.572, -5756.575, -0.15301, -0.98823], GREY = of('boards', 0x5f5952);
function kiosk(m) { // boards laid level, a roof of one slope, three lights and a counter to the beach
  const f = new Frame(...K), w = 2.427, d = -2.817, y0 = 3.95, h1 = 6.7, h0 = 6.32, fine = m.level > 1;
  m.wall(f, { u0: 0, u1: w, y0, top: [[0, h1], [w, h1]], look: GREY, holes: [{ u0: 0.2, u1: 2.2, y0: 5.35, y1: 6.2, style: { split: [0.335, 0.67] }, make: 'casement', paint: gloss(0x80766a, 'brown'), frame: 0.09, deep: 0.08, sill: false, ajar: false }] });
  const hole = [{ u0: 0.2, u1: 2.2, y0: 5.35, y1: 6.2 }]; if (m.level > 2) levelBoards(m, f, { u0: 0, u1: w, o: 0.002, y0, top: [[0, h1], [w, h1]], holes: hole.map((h) => ({ ...h, style: null, sill: false, deep: 0.01 })), look: GREY, high: 0.14, seed: 2 });
  for (const [u, way] of [[0, -1], [w, 1]]) { const s = sideWall(m, f, u, way, { o0: d, o1: 0, y0, top: [[d, h0], [0, h1]], look: GREY, holes: way > 0 ? [{ u0: -1.9, u1: -1.1, y0: 4.5, y1: 6.25, style: 'door', leaf: 'boards', straps: false, paint: gloss(0x7b7064, 'brown'), frame: gloss(0x7b7064, 'brown'), sill: false, deep: 0.05 }] : [] }); if (m.level > 2 && way < 0) levelBoards(m, s.g, { u0: s.a, u1: s.b, o: 0.002, y0, top: [[d, h0], [0, h1]].map(([o, y]) => [s.s * o, y]).sort((p, q) => p[0] - q[0]), look: GREY, high: 0.14, seed: 5 }); }
  m.wall(f.back(0, 0), { u0: -w, u1: 0, o: -d, y0, top: [[-w, h0], [0, h0]], look: GREY }); m.box(f, 0.1, 2.3, 0, 0.3, 5.26, 5.32, of('boards', 0x8a7f71), { under: true });
  const p = (y, e = 0) => [[-0.12, 0.2, h1 + y], [w + 0.12, 0.2, h1 + y], [w + 0.12, d - 0.12, h0 + y], [-0.12, d - 0.12, h0 + y]]; m.flat(f, p(0.11), [0, -0.13, 1], of('slate', 0x6f7274)); m.flat(f, p(0), [0, 0, -1], GREY); for (const [i, n] of [[0, [0, 1, 0]], [1, [1, 0, 0]], [2, [0, -1, 0]], [3, [-1, 0, 0]]]) m.flat(f, [p(0)[i], p(0)[(i + 1) % 4], p(0.11)[(i + 1) % 4], p(0.11)[i]], n, of('boards', 0x857a6c));
  if (fine) for (const u of [0, w]) m.box(f, u - 0.05, u + 0.05, -0.04, 0.045, y0, h1, of('boards', 0x857b6f));
}
export const ESTATE_OFFICE = { 232633491: built(house, kiosk, (m) => grow(m, 'estateoffice')) };
