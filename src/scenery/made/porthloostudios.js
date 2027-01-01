// Porthloo Studios, St Mary's (OpenStreetMap 233102500): an old stone store under brown tiles, made into artists' studios, with its signs, its troughs of flowers and the sandy path that bends past it between kerbs of stones, as P1656 has it
// from the path in a dry summer. Solved with the laser survey to 0.7 pixels and 0.23 m.
// Judged: the back (P948, from the air in 2013, has white render, two gabled dormers in the middle and a rooflight on each side of them; their sizes are by eye), the low piece at its north end (the survey), both gables. The small print on the signs can't be
// read and is left as lines; what can be read, "ART" and its arrow, is there. Left out: nothing that shows, but for the neighbours' house at the left, which isn't this one.
// u runs along the front from its north-east end, o out to the north-west; heights are above mean sea level.
import { block, rolltiles, tub } from '../kit.js';
import { fitted } from '../hewn.js';
import { Frame, lin } from '../parts.js';
import { plant } from '../garden.js';
import { built, gloss, hexes, landTable, of, turnedAt, xz } from '../kit/basics.js';
import { chalkedBoard, flueCover } from '../kit/fittings.js';
import { aBoard, leaningBoard } from '../kit/furniture.js';
import { lettering } from '../kit/lettering.js';
import { grow } from '../kit/planting.js';
import { gabledBlock } from '../kit/walls.js';
import { casement } from '../kit/windows.js';
import { paleFence, roughWall, roundBoulder } from '../kit/yardwalls.js';

const F = new Frame(904.409, -1188.13, -0.55042, 0.83489), L = 12.12, DEEP = -6.0, FOOT = 3.8, GROUND = 4.55;
const STONE = { tones: hexes([0x7d7265, 0x8a7e70, 0x70665a, 0x958878, 0x7f6f5f, 0x665d53, 0x9c9082, 0x86776a]), look: of('rubble', 0x7f7467), mortar: of('concrete', 0x6f6558), high: [0.11, 0.27], long: [0.16, 0.5], split: 0.4, rag: 0.045, rough: 0.012, swell: 0.02, vary: 0.26 };
const WORN = { far: of('rubble', 0x7f7467), tones: STONE.tones, mortar: of('concrete', 0x6f6558), lay: fitted, size: [0.34, 0.2], big: 0.22, small: 0.35, joint: 0.022, pale: 0.25, cell: 0.08, quoins: ['left', 'right'] };
const WHITE = gloss(0xe6e6e1), BLACK = gloss(0x222427, 'black'), TEAL = gloss(0x2f8f98), PINK = gloss(0x96355c), SLATE = of('slate', 0x6b6e70), RENDER = of('render', 0xd9d6cb), BROWN = [0x4c3a33, 0x443430, 0x544037, 0x3f302c], BOARD = gloss(0x1d2224, 'black');
const tiles = (m, f, { u0, u1, top, foot, seed }) => rolltiles(m, f, { u0, u1, mid: top[0], ridge: top[1], o: foot[0], y: foot[1], wide: 0.3, rolls: 1, high: 0.035, tones: BROWN.map(lin), lichen: { color: lin(0x7a4f35), much: 0.1, size: 0.8 }, far: of('pantile', 0x5f473b), seed });

function house(m) {
  const fine = m.level > 1, near = m.level > 2, win = (a, b, p, q, more) => casement(a, b, p, q, { split: [0.5], vent: [0.5, 0.5] }, { paint: WHITE, frame: 0.06, deep: 0.1, ledge: SLATE, ...more });
  const pane = (a, b) => ({ u0: a, u1: b });
  gabledBlock(m, F, { u0: 0, u1: L, ridge: [-2.82, 10.07], front: { o: 0, eave: [0.17, 7.63] }, back: { o: DEEP, eave: [DEEP - 0.16, 7.36] }, foot: FOOT, cover: of('pantile', 0x5f473b), lay: tiles, crest: of('pantile', 0x46352e), over: [0.05, 0.05], barge: { look: of('concrete', 0x6f665c), high: 0.06 }, fascia: WHITE, spout: BLACK, seed: 7, walls: {
    front: { worn: WORN, holes: [win(6.05, 6.87, 6.65, 7.42), win(4.5, 5.3, 5.17, 6.2)], blocks: [[4.3, 5.75, 6.27, 6.42], [4.1, 4.48, 5.05, 5.16], [5.95, 6.95, 6.5, 6.59]], block: of('concrete', 0x8b7f70) }, left: { worn: WORN }, right: { worn: WORN }, back: { look: RENDER, holes: [[1.0, 1.9], [9.6, 10.5]].map(([a, b]) => win(a, b, 5.3, 6.4)) },
  } });
  for (const [a, b] of [[2.24, 3.06], [4.56, 5.36], [7.02, 7.84], [9.48, 10.3]]) m.skylight(F, { ...pane(a, b), mid: -2.82, ridge: 10.07, o: 0.17, y: 7.63, from: 0.28, to: 0.67, sash: gloss(0x3c4043, 'grey') });
  const K = F.back(0, DEEP), back = (a, b) => [-b, -a]; for (const [a, b] of [[3.9, 5.7], [6.7, 8.5]]) { const [p, q] = back(a, b); m.dormer(K, 0, { u0: p + 0.35, u1: q - 0.35, y0: 7.0, y1: 8.15, peak: 0.75, into: 2.1, wide: 0.35, look: WHITE, cheeks: RENDER, cover: of('pantile', 0x5f473b) }); }
  for (const [a, b] of [[1.6, 2.4], [10.0, 10.8]]) { const [p, q] = back(a, b); m.skylight(K, { u0: p, u1: q, mid: DEEP + 2.82, ridge: 10.07, o: 0.16, y: 7.36, from: 0.35, to: 0.68 }); }
  // the low piece behind its north end, one slope of the same tiles
  m.box(F, -0.35, 2.0, -9.25, DEEP, FOOT, 6.2, RENDER, { back: true }); for (const u of [-0.35, 2.0]) m.flat(F, [[u, -9.25, 6.2], [u, DEEP, 6.2], [u, DEEP, 7.0]], [u > 0 ? 1 : -1, 0, 0], RENDER); tiles(m, F, { u0: -0.45, u1: 2.1, top: [DEEP, 7.06], foot: [-9.4, 6.22], seed: 4 }); m.flat(F, [[-0.45, DEEP, 7.02], [2.1, DEEP, 7.02], [2.1, -9.4, 6.18], [-0.45, -9.4, 6.18]], [0, 0, -1], BLACK);
  // on the front: a rain pipe, two flue covers, the black board with its curved head
  m.pipe(F, 1.96, 0, GROUND, 7.5, BLACK); flueCover(m, F, 1.68, 0, 6.05, { w: 0.42, h: 0.38, look: of('concrete', 0x85827b) }); flueCover(m, F, 7.4, 0, 5.85, { w: 0.38, h: 0.36, look: of('concrete', 0x85827b) });
  if (m.level > 0.5) { m.box(F, 11.16, 12.0, 0, 0.05, 6.0, 6.52, BOARD, { under: true }); m.flat(F, [[11.3, 0.05, 6.52], [11.86, 0.05, 6.52], [11.82, 0.05, 6.62], [11.7, 0.05, 6.68], [11.58, 0.05, 6.71], [11.46, 0.05, 6.68], [11.34, 0.05, 6.62]], [0, 1, 0], BOARD); }
  if (near) { const gold = of('concrete', 0xa9a48f), rule = (y, w, h, u = 11.58) => m.flat(F, [[u - w / 2, 0.053, y], [u + w / 2, 0.053, y], [u + w / 2, 0.053, y + h], [u - w / 2, 0.053, y + h]], [0, 1, 0], gold); rule(6.58, 0.12, 0.07); rule(6.4, 0.66, 0.055); for (const [y, w] of [[6.31, 0.5], [6.25, 0.58], [6.19, 0.44], [6.13, 0.54], [6.07, 0.4]]) rule(y, w, 0.018); }
  return fine;
}

const LAND = landTable([-3, 0, 3, 6, 9, 12, 15], [0, 4, 8], [[4.25, 4.3, 4.42, 4.47, 4.49, 4.53, 4.6], [4.35, 4.4, 4.47, 4.49, 4.52, 4.57, 4.65], [4.38, 4.42, 4.4, 4.48, 4.63, 4.66, 4.68]]);
// what stands before the house and is seen from a distance too: the silver paling fence, the low stone wall past the far end, the planting
function far(m) {
  paleFence(m, F, [0.95, 7.9], [0.14, 0.25], 4.5, 1.05, m.level > 1 ? 42 : 22, 5);
  roughWall(m, F, [[12.5, -0.3, 4.4, 5.65], [14.2, 0.2, 4.5, 5.7], [16.2, 1.4, 4.5, 5.6]], { thick: 0.45, how: STONE, seed: 6 });
  grow(m, 'porthloostudios');
}
function front(m) {
  far(m); if (m.level < 1) return; const fine = m.level > 1, near = m.level > 2, y = (u, o = 0.3) => LAND(u, o);
  // troughs of petunias in turquoise, small pink pots between them
  for (const [a, b, n] of [[3.3, 4.45, 1], [7.65, 8.85, 2]]) { const h = y(a) + 0.24; m.box(F, a, b, 0.08, 0.36, y(a) - 0.03, h, TEAL, { back: true }); if (fine) { m.flat(F, [[a + 0.03, 0.11, h + 0.003], [b - 0.03, 0.11, h + 0.003], [b - 0.03, 0.33, h + 0.003], [a + 0.03, 0.33, h + 0.003]], [0, 0, 1], of('soil', 0x3b2f25)); for (let i = 0; i < 6; i++) { const u = a + 0.12 + (i * (b - a - 0.24)) / 5, [X, Z] = xz(F, u, 0.22); plant(m.mesh, [[i % 3 === 1 ? 'leafy' : 'redpetunias', X, Z, h - 0.03, 0.2 + 0.05 * ((i * n) % 3), i * 1.7 + n, 0]], m.level, true); } } }
  if (fine) for (const [u, w] of [[2.9, 0.3], [6.72, 0.32], [9.32, 0.34], [9.75, 0.24]]) { tub(m, F, u, 0.3, y(u) - 0.04, w * 0.85, PINK); const [X, Z] = xz(F, u, 0.3); plant(m.mesh, [['redpetunias', X, Z, y(u) + w * 0.55, w * 0.62, u, 0]], m.level, true); }
  // the blackboard in its pink frame, ART with an arrow, the white A-board and the sign on its post
  leaningBoard(m, F, { u0: 5.48, u1: 6.16, o: 0.34, y0: y(5.8), y1: y(5.8) + 0.82, lean: 0.25, look: PINK, from: 2 }, (g) => chalkedBoard(m, g, 5.53, 6.11, y(5.8) + 0.06, y(5.8) + 0.77, [[0.26, 0x23282a, 0xd9d5c9, 0.09], [0.44, 0x23282a, 0xc9a9b6, 0.05], [0.3, 0x23282a, 0xb9c9c4, 0.045]], { edge: PINK, o: 0.004, rim: 0.03, seed: 4 }));
  leaningBoard(m, F, { u0: 7.08, u1: 7.58, o: 0.28, y0: y(7.3), y1: y(7.3) + 0.5, lean: 0.25, look: WHITE, from: 2 }, (g) => { const b = y(7.3); lettering(m, g, 'art', { mid: 7.34, o: 0.004, y: b + 0.05, high: 0.15, wide: 0.42, look: BLACK }); m.flat(g, [[7.24, 0.004, b + 0.34], [7.34, 0.004, b + 0.47], [7.44, 0.004, b + 0.34]], [0, 1, 0], BLACK); m.box(g, 7.315, 7.365, 0.003, 0.005, b + 0.24, b + 0.35, BLACK, { under: true }); });
  aBoard(m, F, 10.5, 0.75, y(10.5, 0.75), { wide: 0.62, high: 0.88, wood: 0xdcdcd6, face: gloss(0xdfe3e2), turn: 0.15 });
  if (near) { const g = turnedAt(F, 10.5, 0.75, -0.15), b = y(10.5, 0.75), at = (h) => 0.24 - (0.2 * h) / 0.88 + 0.022; for (const [p, q, h, k, c] of [[-0.2, 0.2, 0.66, 0.1, 0x3b6f93], [-0.2, 0.0, 0.42, 0.18, 0x6fa3b8], [0.03, 0.2, 0.42, 0.18, 0x8a9a6b], [-0.18, 0.18, 0.33, 0.025, 0x55606a], [-0.14, 0.14, 0.27, 0.025, 0x55606a]]) m.flat(g, [[p, at(h), b + h], [q, at(h), b + h], [q, at(h + k), b + h + k], [p, at(h + k), b + h + k]], [0, 1, 0], of('render', c)); }
  { const [u, o] = [11.5, 0.95], b = y(u, o), P = of('boards', 0xbfbcb2); m.box(F, u - 0.035, u + 0.035, o - 0.035, o + 0.035, b - 0.2, b + 0.72, P, { back: true }); const ring = (d) => Array.from({ length: 16 }, (_, i) => { const a = (i / 16) * 6.2832, c = Math.cos(a), s = Math.sin(a); return [u + Math.sign(c) * Math.abs(c) ** 0.6 * 0.33, o + d, b + 0.72 + Math.sign(s) * Math.abs(s) ** 0.7 * 0.12]; }); m.flat(F, ring(0.065), [0, 1, 0], gloss(0xd5d4cc)); m.flat(F, ring(0.04), [0, -1, 0], gloss(0xd5d4cc)); if (near) for (const [w, h] of [[0.4, 0.03], [0.46, -0.03]]) m.flat(F, [[u - w / 2, o + 0.067, b + 0.7 + h], [u + w / 2, o + 0.067, b + 0.7 + h], [u + w / 2, o + 0.067, b + 0.73 + h], [u - w / 2, o + 0.067, b + 0.73 + h]], [0, 1, 0], of('render', 0x8f8d86)); }
  // stones along both sides of the path, no two alike; a low rail at the right, and the silver paling fence
  if (fine) {
    const TONE = hexes([0x8f867a, 0xa0978b, 0x7c7367, 0xb0a698, 0x877a6b]), edge = (line, gap, big, n0) => { let n = n0; for (let i = 1; i < line.length; i++) { const [a, b] = [line[i - 1], line[i]], l = Math.hypot(b[0] - a[0], b[1] - a[1]), k = Math.round(l / gap), turn = Math.atan2(b[1] - a[1], b[0] - a[0]); for (let j = 0; j < k; j++, n++) { const t = (j + 0.5) / k, r = (q) => { const v = Math.sin(n * q) * 43758.5; return v - Math.floor(v); }, u = a[0] + (b[0] - a[0]) * t + 0.05 * (r(1.3) - 0.5), o = a[1] + (b[1] - a[1]) * t + 0.09 * (r(2.1) - 0.5), h = big * (0.5 + 0.35 * r(3.7)); roundBoulder(m, F, u, o, y(u, o) + h * 0.22, [gap * (0.95 + 0.35 * r(4.3)), big * (0.8 + 0.4 * r(5.9)), h], turn + 0.5 * (r(6.1) - 0.5), n, TONE[Math.floor(r(7.7) * 5)]); } } };
    edge([[1.5, 7.9], [2.9, 6.3], [4.4, 4.2], [6.9, 2.75], [9.4, 1.85], [11.5, 1.3]], 0.29, 0.25, 1); edge([[4.3, 8.6], [4.8, 7.2], [5.1, 5.6], [6.4, 4.05], [7.3, 3.65]], 0.44, 0.2, 61); edge([[8.9, 3.15], [9.9, 2.85]], 0.4, 0.2, 91);
    const wood = of('boards', 0x54483c); for (const u of [8.1, 9.7]) m.box(F, u - 0.06, u + 0.06, 5.94, 6.06, 4.3, y(u, 6) + 0.52, wood, { back: true }); m.box(F, 8.0, 9.8, 5.93, 6.07, y(9, 6) + 0.4, y(9, 6) + 0.5, wood, { back: true, under: true });
  }
  // the trunks of the tall daisy tree at the corner, whose heads stand in its own file
  if (fine) { const bark = of('boards', 0x6b6152); for (const [p, q, r] of [[[0.5, 3.6, 4.3], [0.3, 3.8, 6.0], 0.07], [[0.5, 3.6, 4.9], [1.0, 3.0, 6.6], 0.05], [[0.3, 3.8, 6.0], [-0.2, 3.9, 7.2], 0.04], [[1.0, 3.0, 6.6], [1.2, 2.3, 7.9], 0.035]]) m.mesh.bar(F.at(...p), F.at(...q), r, bark, 7); }
}

export const PORTHLOO_STUDIOS = { 233102500: built(house, front) };
