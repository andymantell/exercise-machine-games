// Behind the telephone box at Middle Town, St Agnes: a dry wall of field stones, a low store under a lid of old cement, a long shed under cement sheets, and the white gable of the house behind them (OpenStreetMap 234961919, 234961915, 234961920).
// Read from P1638, whose camera was solved on the box, the gable and a chimney across the road; the laser survey gives the roofs, P88 (from the air) the store's and the shed's places.
// Not seen, so nothing is drawn there: the windows and doors of the house, which stands behind trees in every photograph, and of the shed's other three sides. Judged: how far the shed's one window runs on past the photograph's edge, the store's two hidden walls, which plants grow where the wall leaves the picture.
// LAND is the map itself, u east and o south; heights are metres over mean sea level.
import { Frame } from '../parts.js';
import { corrugated } from '../kit.js';
import { built, gloss, hexes, of } from '../kit/basics.js';
import { plant } from '../garden.js';
import { climber, oldTree, weeds } from '../kit/planting.js';
import { cementLid } from '../kit/roofs.js';
import { flatSheets, gabledBlock } from '../kit/walls.js';
import { pillowWall } from '../kit/yardwalls.js';
import OWN from './own.gen.js';

const LAND = new Frame(0, 0, 1, 0), WHITE = gloss(0xeeeeea), LIMED = of('render', 0xe9e7df), SLATE = of('slate', 0x4b4a4e);

// ---- The white house: u along its north-east side from the far end, so that the gable in the photograph is at u 10.8
const H = new Frame(-1879.74, 1871.6, -0.9025, -0.4307);
function house(m) {
  const wall = { look: LIMED, stain: { marks: [0xd8d4c8, 0xcfcabd, 0xf2f1ec], much: 0.2, cell: 0.12 } };
  gabledBlock(m, H, { u0: 0, u1: 10.8, ridge: [-4.28, 31.5], front: { o: 0, eave: [0.14, 28.1] }, back: { o: -8.1, eave: [-8.24, 28.45] }, foot: 25, over: [0.06, 0.06], cover: SLATE, crest: of('concrete', 0x57565a), barge: { look: of('render', 0xd9cfb4), high: 0.1 }, spout: gloss(0x2a2b2d, 'black'), seed: 7,
    slates: { slate: [0x4a494e, 0x525156, 0x434247, 0x5a585c], growth: [0x6d6a5c, 0x77735f, 0x66645c] }, walls: { front: wall, back: wall, left: wall, right: wall } });
}

// ---- The low store: u along its north wall from its east end, its sunlit end wall at u 3.65
const S = new Frame(-1894.2, 1850.28, -1, 0.05), PALE = gloss(0xb4bdc9, 'grey', 190);
function store(m) {
  const L = 3.65, D = -2.45, foot = 23.9, top = 25.99, joints = [0.75, 1.82, 2.89], flat = (a, b) => [[a, top], [b, top]], end = S.across(L, 0, 1), rest = S.across(0, 0, -1), s = Math.sign((end.at(1, 0, 0)[0] - end.at(0, 0, 0)[0]) * S.n[0] + (end.at(1, 0, 0)[2] - end.at(0, 0, 0)[2]) * S.n[1]);
  flatSheets(m, S, { u0: 0, u1: L, y0: foot, top: flat(0, L) }, { look: PALE, joints, seed: 2 }); flatSheets(m, S.back(0, 0), { u0: -L, u1: 0, o: -D, y0: foot, top: flat(-L, 0) }, { look: PALE, joints: [-2.45, -1.22], seed: 5 });
  for (const [g, k] of [[end, s], [rest, -s]]) { const [a, b] = [0, k * D].sort((p, q) => p - q); flatSheets(m, g, { u0: a, u1: b, y0: foot, top: flat(a, b) }, { look: k === s ? gloss(0xc6c9cb, 'grey', 190) : PALE, joints: [(a + b) / 2], seed: 8 }); }
  cementLid(m, S, { u0: -0.12, u1: L + 0.12, o0: D - 0.12, o1: 0.12, y: 26.19, rise: 0.36, ridge: [1.3, 1.75], edge: 0.14, gap: 0.06, seed: 3 });
}

// ---- The long shed: u along its north-east wall from its east end
const G = new Frame(-1896.0, 1855.8, -0.86, -0.5102), BLUEGREY = of('render', 0x8d98a6), BROWN = gloss(0x4a3526, 'brown', 120), SHEETS = of('sheet', 0xa9a79f);
function shed(m) {
  const wall = { look: BLUEGREY }, a = 0.85, b = 6.9, M = -2.65, lit = { u0: 1.86, u1: 2.86, y0: 25.97, y1: 26.86, style: { split: [0.5], grid: [1, 1], curtains: false }, make: 'casement', paint: BROWN, look: BROWN, frame: 0.08, deep: 0.05, sill: false, ajar: false };
  gabledBlock(m, G, { u0: a, u1: b, ridge: [M, 27.72], front: { o: 0, eave: [0.3, 27.02] }, back: { o: -5.2, eave: [-5.45, 27.0] }, foot: 24.3, over: [0.14, 0.12], cover: SHEETS, spout: null, barge: { look: of('concrete', 0xb1ab94), high: 0.12 }, seed: 9, walls: { front: { ...wall, holes: [lit] }, back: wall, left: wall, right: wall },
    lay: (q, g, { u0, u1, top, foot, seed }) => corrugated(q, g, { u0, u1, o0: top[0], y0: top[1] + 0.02, o1: foot[0], y1: foot[1] + 0.02 }, SHEETS, { pitch: 0.146, deep: 0.05, hollow: 0.5, vary: 0.14, seed, grown: { color: hexes([0xb59a4a])[0], from: 0.75, all: 0.05 } }) });
  if (m.level > 1) { m.box(G, a - 0.1, b + 0.1, M - 0.16, M + 0.16, 27.68, 27.78, of('concrete', 0x9b988e), { back: true }); m.box(G, 1.78, 2.94, 0, 0.05, 26.86, 26.95, BROWN, { under: true }); m.box(G, 1.76, 2.96, 0, 0.07, 25.9, 25.97, BROWN, { under: true }); }
}

// ---- The dry wall behind the box: [x, z, foot, top] from west to east, stones on both faces, nothing in its joints
const WALL = [[-1901.6, 1848.55, 23.7, 25.54], [-1899.3, 1848.72, 23.7, 25.64], [-1898, 1848.75, 23.7, 25.57], [-1896.4, 1848.72, 23.65, 25.54], [-1895.2, 1848.75, 23.65, 25.51], [-1893.9, 1848.95, 23.6, 25.39], [-1893.1, 1849.1, 23.55, 25.24], [-1892.4, 1849.15, 23.5, 24.99], [-1890.9, 1849.1, 23.3, 24.69]];
const STONES = [0x86806f, 0x958c78, 0x736d62, 0x9c937f, 0x69645c, 0x8b7c64, 0xa59d8c];
function wall(m) {
  pillowWall(m, LAND, WALL, { tones: STONES, wide: 0.6, size: [0.21, 0.175], belly: 0.085, cope: [0.2, 0.42], lichen: 0.35, far: of('rubble', 0x857e70), seed: 21 });
  { const [[, x, z, y]] = OWN.gardens['agnes box cover']; if (m.level > 1) { const C = new Frame(x, z, 0.98, -0.19), top = [[-0.42, -0.17], [0.42, -0.17], [0.42, 0.17], [-0.42, 0.17]].map(([u, o]) => [u, o, y + 0.01 + o * 0.2 + u * 0.12]), L = of('concrete', 0xa8a69c); m.flat(C, top, [0, 0, 1], L); top.forEach((a, k) => { const b = top[(k + 1) % 4]; m.flat(C, [[a[0], a[1], a[2] - 0.1], [b[0], b[1], b[2] - 0.1], b, a], [b[1] - a[1], a[0] - b[0], 0], L); }); } } // the concrete cover in the ground before the box
  // the lump of old red brickwork left on top, right beside the box
  const B = new Frame(-1898.02, 1848.72, 0.98, 0.2); if (m.level > 2) for (const [u, o, y, t] of [[-0.17, 0.05, 25.5, 0.05], [0.07, 0.04, 25.51, -0.08]]) m.box(new Frame(...B.at(u, o, 0).filter((_, i) => i !== 1), Math.cos(t), Math.sin(t)), -0.115, 0.115, -0.09, 0.09, y, y + 0.1, of('concrete', u < 0 ? 0x8a3b30 : 0x6e3f38), { back: true, under: true }); else m.box(B, -0.28, 0.19, -0.05, 0.13, 25.5, 25.6, of('concrete', 0x7d3d34), { back: true });
}

// ---- What grows there: the bare reddish tamarisks that stand over the wall, the climbers on it and the tall alexanders in flower on top. The glossy trees between are the map's own kind (tools/scenery/own/agnesphoneboxstores.json).
const TAMARISKS = [[[-1891.5, 1849.9, 23.9, 3.4], [[-0.5, 0.1], [0.3, 0.3], [-0.1, -0.3], [0.7, -0.1]]], [[-1895.1, 1855.5, 24.6, 4.1], [[-0.3, 0.1], [0.5, 0], [0.1, 0.4]]], [[-1893, 1854.3, 24.5, 4.2], [[0.4, 0.1], [-0.3, 0.2], [0, -0.3]]]];
function tamarisks(m) {
  const k = m.level < 1 ? 5.5 : m.level < 2 ? 2.4 : 1; // thicker from afar, or nothing of them would be drawn
  TAMARISKS.forEach(([[x, z, y, high], lean], i) => oldTree(m, LAND, { stems: [[[x, z, y - 0.2, 0.09], [x, z, y + 0.3, 0.08 * k]], ...lean.map(([a, b]) => [[x, z, y + 0.1, 0.06 * k], [x + a * 0.6, z + b * 0.6, y + high * 0.3, 0.045 * k], [x + a * 1.5, z + b * 1.5, y + high * 0.72, 0.022 * k]])], twigs: 3, reach: high * 0.26, up: 0.75, from: 0.3, every: 0.34, leaves: 0, bare: 1, bark: 0x776150, twig: 0x84645a, seed: 5 + i }));
}
function growth(m) {
  const N = new Frame(-1897.4, 1848.42, -1, -0.02); if (m.level > 1) for (const [a, b, n, s] of [[[0.55, 0.06, 23.9], [0.95, 25.45], 22, 1], [[0.95, 0.07, 24.3], [0.8, 25.6], 24, 2], [[1.2, 0.06, 23.9], [1.45, 25.3], 24, 3], [[1.5, 0.05, 23.9], [1.75, 25.6], 26, 4], [[1.85, 0.06, 23.9], [1.6, 24.9], 20, 5], [[-3.4, 0.06, 24.4], [-3.2, 25.3], 16, 6]]) climber(m, N, a, b, n, s, [0x6f8a3a, 0x5a7630, 0x86984a]);
  if (m.level > 1) weeds(m, N, [[-4.5, -1.2, 60, 0.2], [0.2, 2.6, 34, 0.15]], 0.18, 23.86); plant(m.mesh, OWN.gardens['agnes box wall'], m.level);
}

export const AGNES_PHONE_BOX_STORES = { 234961920: built(house), 234961919: built(store, wall, tamarisks, growth), 234961915: built(shed) };
