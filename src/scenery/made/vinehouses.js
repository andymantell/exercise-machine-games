// Round the Vine Cafe, Bryher: the stone house over its hedge (OpenStreetMap 1025182624, the east half of the long double-roofed terrace whose west half is in moonrockhouses.js), the brown-roofed bungalow below the lane (232371387) and the little stone barn behind (232371388).
// Read from P1662 (the front window, the glass lean-to with its dark boards, the great palm, the barn), P146 and P145 (spring, about 2009: both roofs, their stacks, the gutter), P624 (2011) and P272 (1994: the chained drive mouth, the gate and the telegraph pole by the lane, when the bungalow was not yet built). P1662, P146, P624 and P145 were solved together with the laser survey, corners within 1.2 pixels.
// U: along the terrace's front from its west corner, o out to the lane; B: along the bungalow's front to the sea from its west corner; N: along the barn's front; L: along the south side of the lane from the yellow house's end, o out to the lane. Heights are metres over mean sea.
// Judged, for no photograph shows them: the stone house's other windows, its door, back and the walls of the low flat-roofed part at its east end (its height is the survey's); the bungalow's openings but for the long window and white wall to the sea (P145); the barn's sides.
import { brickStack, chance } from '../kit.js';
import { Frame } from '../parts.js';
import { lichen } from '../recipes.js';
import { built, gloss, hexes, of, outward } from '../kit/basics.js';
import { chimneyPot, shaft } from '../kit/chimneys.js';
import { telegraphPole } from '../kit/fittings.js';
import { forkedPalm, grow, looseHedge } from '../kit/planting.js';
import { crest, glassLean, hippedRoof, slatePitch } from '../kit/roofs.js';
import { gabledBlock, OLD_RUBBLE, uprightBoards, wallFace, wallFlank, wallRear } from '../kit/walls.js';
import { boxSash, casement } from '../kit/windows.js';
import { TAN } from './moonrock.js';

const U = new Frame(-2110.53, -5133.08, 0.9962, 0.0872), B = new Frame(-2064.46, -5101.36, 0.9242, -0.382), N = new Frame(-2085.75, -5140.65, 1, 0.01), L = new Frame(-2050.5, -5118.75, -5.1, 1.05), MAP = new Frame(0, 0, 1, 0);
const WHITE = gloss(0xe9e9e4), BROWN = gloss(0x3a322d, 'grey'), BLACK = gloss(0x22211f, 'black'), PLASTER = of('render', 0xdfdcd2), FELT = of('concrete', 0x85837c);
const SLATES = { vary: 0.16, slate: [0x6f6a64, 0x77716a, 0x67635f, 0x7e7870], growth: [0x8c8470, 0x968c72, 0x7f7a66, 0xa09676] }, RIDGE = [0x9a7462, 0x8d6d5d, 0xa57f6a].map((c) => of('concrete', c)), BARN = { slate: [0x8a7c6c, 0x7f7365, 0x958675, 0x766c61], growth: [0xa08d6a, 0x93825f, 0x85785f, 0xab9a78], wide: 0.3, gauge: 0.21, vary: 0.2, grown: lichen({ ridge: 0.35, all: 0.2, seed: 5 }) };
const STONE = { ...TAN, tones: hexes([0x8d8272, 0x998d7b, 0x7d7364, 0xa39785, 0x857968, 0x91866f, 0x8a7a68, 0x77706a]), look: of('coursed', 0x91866f), mortar: of('concrete', 0xa2967f) }, PANES = gloss(0x9a9ba3, 'grey');
const BRICK = [0x8c4f37, 0x9a5b3e, 0x7d4633, 0x91573f].map((c) => of('concrete', c)), POT = of('concrete', 0x6a3d30), BUFF = of('render', 0xb3a88f), WEATHERED = [0x5d5348, 0x6b6054, 0x51483f, 0x776b5c, 0x645a4f];
const PILLAR = { ...OLD_RUBBLE, tones: hexes([0x82725c, 0x71634f, 0x93836a, 0x675b4b, 0x7c6f5d]), look: of('rubble', 0x7d6f5a), mortar: of('concrete', 0x8b7a60), high: [0.18, 0.36], long: [0.22, 0.52] };

// The stone house: two ranges side by side under two roofs, one window over the glass lean-to
function house(m) {
  const fine = m.level > 1, near = m.level > 2, some = m.level > 0.5, W = 9.05, E = 17.89, O = -0.37, EAVE = 30.6, MID = -2.73, R = 32.43, V = -5.26, VY = 30.85, MID2 = -7.46, R2 = 32.36, K = -9.8, FOOT = 25.7, sash = (u, w, y, h) => ({ ...boxSash(u, u + w, y, y + h, 2, { paint: WHITE }), head: false });
  wallFace(m, U, { u0: W, u1: E, o: O, y0: FOOT, top: [[W, EAVE - 0.03], [E, EAVE - 0.03]], holes: some ? [sash(15.02, 0.78, 29.38, 1.1), sash(10.6, 0.78, 29.38, 1.1)] : [], stone: STONE, seed: 101 });
  wallFlank(m, U, E, 1, { o0: K, o1: O, y0: FOOT, top: [[K, EAVE], [MID2, R2 - 0.05], [V, VY - 0.03], [MID, R - 0.05], [O, EAVE]], stone: STONE, seed: 103 }); wallRear(m, U, { u0: W, u1: E, o: K, y0: FOOT, top: [[W, EAVE], [E, EAVE]], holes: some ? [sash(11, 0.8, 29.2, 1.1), sash(15.2, 0.8, 29.2, 1.1)] : [], stone: STONE, seed: 105 }); if (m.level < 2) wallFlank(m, U, W, -1, { o0: K, o1: O, y0: FOOT, top: [[K, EAVE], [MID2, R2 - 0.05], [V, VY - 0.03], [MID, R - 0.05], [O, EAVE]], look: STONE.look });
  for (const [t, y, f, v, s] of [[MID, R, O + 0.17, EAVE, 1], [MID, R, V, VY, 2], [MID2, R2, V, VY, 3], [MID2, R2, K - 0.14, EAVE - 0.03, 4]]) slatePitch(m, U, { u0: W - 0.02, u1: E + 0.07, top: [t, y], foot: [f, v], kind: SLATES, grown: lichen({ ridge: 0.45, all: 0.12, seed: s }), seed: 110 + s, trough: f !== V, fascia: WHITE, spout: WHITE, high: m.level < 2 ? 0.25 : f === V ? 0.04 : 0.1 });
  if (fine) for (const [o, y] of [[MID, R], [MID2, R2]]) { const n = near ? 20 : 4; for (let i = 0; i < n; i++) crest(m, U, [W + ((E + 0.07 - W) * i) / n, o, y + 0.02], [W + ((E + 0.07 - W) * (i + 0.97)) / n, o, y + 0.02], RIDGE[i % 3], 0.09); }
  // brick over the join, two dark pots one behind the other; stone at the east end, front and back, with a thin pipe and one tall pot
  m.box(U, 9.05, 9.68, MID - 0.42, MID + 0.42, 31.6, 32.72, of('render', 0xc9bba0), { back: true }); brickStack(m, U, { u: 9.37, o: MID, y0: 32.7, y1: 33.25, w: 0.55, l: 0.76, bricks: BRICK, mortar: of('concrete', 0x9f8a70), pots: 0, seed: 7 }); for (const d of [-0.2, 0.2]) chimneyPot(m, U, 9.37, MID + d, 33.25, 0.36, POT, 0.12);
  for (const [o, y] of [[MID, 33.08], [MID2, 33.03]]) shaft(m, U, 17.2, 17.87, o - 0.5, o + 0.5, 31.3, y, BUFF, of('concrete', 0x6f6a61)); chimneyPot(m, U, 17.53, MID2, 33.03, 0.62, POT, 0.12); if (some) m.mesh.bar(U.at(17.53, MID, 33), U.at(17.53, MID, 33.68), 0.05, BLACK, 6);
  // the low part at its east end, all but flat
  const q = 21.35, A = -1.5, Z = -9.35, TOP = [29.22, 28.95]; wallFace(m, U, { u0: E, u1: q, o: A, y0: FOOT, top: [[E, TOP[0]], [q, TOP[1]]], holes: some ? [casement(19, 20.1, 27.65, 28.6, { split: [0.5] }, { paint: WHITE })] : [], stone: STONE, seed: 121 }); wallFlank(m, U, q, 1, { o0: Z, o1: A, y0: FOOT, top: TOP[1], stone: STONE, seed: 123 }); wallRear(m, U, { u0: E, u1: q, o: Z, y0: FOOT, top: [[E, TOP[0]], [q, TOP[1]]], stone: STONE, seed: 125 });
  m.flat(U, [[E, A + 0.1, TOP[0] + 0.1], [q + 0.1, A + 0.1, TOP[1] + 0.09], [q + 0.1, Z - 0.1, TOP[1] + 0.09], [E, Z - 0.1, TOP[0] + 0.1]], [0, 0, 1], FELT); m.box(U, q + 0.04, q + 0.1, Z - 0.1, A + 0.1, TOP[1] - 0.07, TOP[1] + 0.09, BLACK, { under: true, back: true }); for (const o of [A + 0.1, Z - 0.1]) m.flat(U, [[E, o, TOP[0] - 0.06], [q + 0.1, o, TOP[1] - 0.07], [q + 0.1, o, TOP[1] + 0.09], [E, o, TOP[0] + 0.1]], [0, o > -5 ? 1 : -1, 0], BLACK);
  greenhouse(m);
}

// The glass lean-to along its front: old dark boards, white bars (P1662)
function greenhouse(m) {
  const a = 9.1, b = 15.08, O = 2.85, FOOT = 25.5, TOP = 27.88, HEAD = 29.3, W = -0.37, some = m.level > 0.5; if (m.level < 2) { m.wall(U, { u0: a, u1: b, o: O, y0: FOOT, top: [[a, TOP], [b, TOP]], look: of('boards', 0x62584c) }); } else uprightBoards(m, U, { u0: a, u1: b, o: O, y0: FOOT, top: [[a, TOP], [b, TOP]], tones: WEATHERED, look: of('boards', 0x62584c), wide: 0.15, seed: 131, vary: 0.35, uneven: 0.02, from: 2 });
  glassLean(m, U, { u0: a, u1: b + 0.03, top: [W + 0.02, HEAD], foot: [O + 0.14, TOP + 0.05], pane: 1.0, look: WHITE, glass: PANES }); if (some) m.box(U, a, b, W, W + 0.05, HEAD - 0.02, HEAD + 0.07, WHITE, { under: true });
  for (const [u, way] of [[b, 1], [a, -1]]) { const { g, s } = outward(U, u, way), q = [s * W, s * O].sort((x, y) => x - y), look = of('boards', 0x62584c), P = { u0: q[0], u1: q[1], y0: FOOT, top: [[q[0], TOP], [q[1], TOP]] }; if (m.level < 2) m.wall(g, { ...P, look }); else uprightBoards(m, g, { ...P, tones: WEATHERED, look, wide: 0.15, seed: 133, vary: 0.35, from: 2 }); for (const d of [1, -1]) m.flat(g, [[s * W, 0.001 * d, TOP], [s * O, 0.001 * d, TOP], [s * W, 0.001 * d, HEAD - 0.03]], [0, d, 0], { ...of('render', 0xb9c3c6), open: true }); }
}

// The bungalow: a brown hipped roof with hardly a ridge, white walls
function bungalow(m) {
  const some = m.level > 0.5, fine = m.level > 1, u0 = 0.3, u1 = 10.43, O = -0.04, K = -9.5, FOOT = 19.2, EAVE = 23.37, lights = (a, b, y0, y1, n) => casement(a, b, y0, y1, { split: Array.from({ length: n - 1 }, (_, i) => (i + 1) / n) }, { paint: WHITE });
  const front = [lights(6.9, 9.15, 21.45, 22.95, 3), lights(1.6, 3.4, 21.75, 22.95, 2), lights(4.5, 5.6, 21.0, 22.95, 2)], side = [lights(-3.6, -2.3, 21.9, 22.95, 2), lights(-7.6, -6.3, 21.9, 22.95, 2)];
  wallFace(m, B, { u0, u1, o: O, y0: FOOT, top: [[u0, EAVE - 0.12], [u1, EAVE - 0.12]], holes: some ? front : [], look: PLASTER }); wallFlank(m, B, u1, 1, { o0: K, o1: O, y0: FOOT, top: EAVE - 0.12, holes: some ? side : [], look: PLASTER }); wallFlank(m, B, u0, -1, { o0: K, o1: O, y0: FOOT, top: EAVE - 0.12, holes: some ? side : [], look: PLASTER });
  wallRear(m, B, { u0, u1, o: K, y0: FOOT, top: [[u0, EAVE - 0.12], [u1, EAVE - 0.12]], holes: some ? [lights(1.5, 2.8, 21.95, 22.95, 2), lights(7.3, 8.6, 21.95, 22.95, 2), { u0: 4.6, u1: 5.55, y0: 21.2, y1: 23.1, style: 'door', leaf: 'half', paint: WHITE, frame: WHITE, deep: 0.1 }] : [], look: PLASTER });
  hippedRoof(m, B, { u0, u1, o0: O, o1: K, R: [[5.03, -4.63], [5.74, -4.63]], top: 26.28, eave: EAVE, over: 0.43, slate: [0x6c625c, 0x736963, 0x655c57, 0x786e67], growth: [0x7f7566, 0x857a69, 0x776e62], grown: lichen({ ridge: 0.15, all: 0.04, seed: 9 }), wide: 0.33, gauge: 0.3, seed: 141, fascia: BROWN, hips: of('concrete', 0x594b44) });
  if (fine) { crest(m, B, [4.95, -4.63, 26.33], [5.82, -4.63, 26.33], of('concrete', 0x8b6a55), 0.12); for (const [u, o] of [[u0 + 0.12, O + 0.04], [u1 - 0.12, O + 0.04]]) m.pipe(B, u, o, 20, 23.1, BROWN); }
}

// The barn: rubble under old brown slates, its west third a step lower and greyer, a patch of newer slates, a pale boarded opening towards the lane, and weathered boards fencing it off
function barn(m) {
  const some = m.level > 0.5, FOOT = 26.6, parts = [[1.85, 5.3, 31.82, 30.36, BARN, 151], [0, 1.85, 31.66, 30.2, { ...BARN, slate: [0x777068, 0x6c665f, 0x827a70] }, 157]];
  for (const [u0, u1, top, eave, slates, seed] of parts) { const own = u0 > 0; gabledBlock(m, N, { u0, u1, ridge: [-1.85, top], front: { o: 0, eave: [0.14, eave] }, back: { o: -3.75, eave: [-3.9, eave + 0.08] }, foot: FOOT, cover: of('slate', 0x857868), slates, crest: of('concrete', 0x8f7f6a), spout: null, over: [own ? 0.05 : 0.06, own ? 0.08 : 0], barge: { look: of('concrete', 0x6a6055), high: 0.08 }, seed, walls: {
    front: { stone: STONE, holes: some && own ? [{ u0: 1.98, u1: 2.8, y0: 27.9, y1: 29.75, style: 'door', leaf: 'boards', paint: gloss(0xb9b4a6, 'grey'), frame: gloss(0xb9b4a6, 'grey'), deep: 0.06, sill: false }] : [] }, back: { stone: STONE }, left: own ? null : { stone: STONE }, right: own ? { stone: STONE } : null } }); }
  if (m.level > 1) { const y = (o) => 31.82 - ((o + 1.85) * 1.46) / 1.99; for (let i = 0; i < 9; i++) for (let j = 0; j < 4; j++) { const o = -1.5 + i * 0.16, u = 2.0 + j * 0.29 + (i % 2) * 0.14; if (chance(i * 7 + j * 3) > 0.15) m.flat(N, [[u, o, y(o) + 0.02], [u + 0.28, o, y(o) + 0.02], [u + 0.28, o + 0.155, y(o + 0.155) + 0.03], [u, o + 0.155, y(o + 0.155) + 0.03]], [0, 0.6, 0.8], of('slate', [0x746b63, 0x7a7168, 0x6d655d][(i + j) % 3])); } }
  if (some) { const line = { u0: 1.75, u1: 3.95, o: 3.65, y0: 26.9, top: [[1.75, 28.85], [3.95, 28.76]] }, look = of('boards', 0x978f83), tones = [0x978f83, 0xa39b8e, 0x8a8277, 0xaca598]; uprightBoards(m, N, { ...line, tones, look, wide: 0.15, seed: 173, uneven: 0.03, from: 2 }); uprightBoards(m, N.back(0, 0), { u0: -3.95, u1: -1.75, o: -3.62, y0: 26.9, top: [[-3.95, 28.76], [-1.75, 28.85]], tones, look, wide: 0.15, seed: 175, uneven: 0.03, from: 2 }); }
}

// The chained mouth of the bungalow's drive, its pillar and little gate, and the telegraph pole behind (P272)
function laneEnd(m) {
  const t0 = 2.3, t1 = 3.75, TOP = 23.32, FOOT = 21.3, D = 0.5; if (m.level < 1) { m.box(L, t0, t1, -D, 0, FOOT, TOP, PILLAR.look, { back: true }); } else {
    wallFace(m, L, { u0: t0, u1: t1, o: 0, y0: FOOT, top: [[t0, TOP], [t1, TOP + 0.08]], stone: PILLAR, seed: 161 }); wallRear(m, L, { u0: t0, u1: t1, o: -D, y0: FOOT, top: [[t0, TOP], [t1, TOP + 0.08]], stone: PILLAR, seed: 163 }); for (const [u, w, y] of [[t0, -1, TOP], [t1, 1, TOP + 0.08]]) wallFlank(m, L, u, w, { o0: -D, o1: 0, y0: FOOT, top: y, stone: PILLAR, seed: 165 + w });
    m.flat(L, [[t0, 0, TOP], [t1, 0, TOP + 0.08], [t1, -D, TOP + 0.08], [t0, -D, TOP]], [0, 0, 1], PILLAR.mortar);
  }
  if (m.level > 1) { const C = gloss(0x7f93a8, 'grey'), A = [t0 + 0.85, 0.03, TOP - 0.08], Z = [0.05, 0.03, TOP - 0.15], n = m.level > 2 ? 40 : 12, at = (k) => [A[0] + (Z[0] - A[0]) * k, 0.03, A[2] + (Z[2] - A[2]) * k - 0.5 * 4 * k * (1 - k)]; for (let i = 0; i < n; i++) m.mesh.bar(L.at(...at(i / n)), L.at(...at((i + 0.8) / n)), i % 2 ? 0.019 : 0.014, C, 5); for (let i = 0; i < n / 2; i++) { const y = A[2] - (i * 2.1) / n; m.mesh.bar(L.at(A[0], 0.03, y), L.at(A[0], 0.03, y - 1.7 / n), i % 2 ? 0.019 : 0.014, C, 5); } }
  if (m.level > 0.5) { uprightBoards(m, L, { u0: t1 + 0.1, u1: t1 + 0.98, o: -0.1, y0: 22.0, top: [[t1 + 0.1, 23.35], [t1 + 0.98, 23.35]], tones: [0x8b949a, 0x7f888e, 0x98a0a5], look: of('boards', 0x8b949a), wide: 0.11, seed: 171, from: 2 }); m.box(L, t1 + 0.98, t1 + 1.1, -0.16, -0.04, 21.6, 23.42, of('boards', 0x8d8a80), { back: true }); m.box(L, t1 + 0.1, t1 + 0.98, -0.16, -0.12, 22.3, 22.4, of('boards', 0x8b949a), { back: true }); }
  telegraphPole(m, [-2055.7, -5116.75], 21.3, 27.0, { look: of('concrete', 0x8d857a), r: 0.11 });
}

// The great forked palm over the cafe's hedge, two trunks and a mop on every limb (P1662), with low ones at its foot
function palms(m) {
  const afar = of('leaf', 0x55603c), kind = 'darkcrown'; forkedPalm(m, MAP, { at: [-2096.5, -5122.5], foot: 24.9, fork: [-2096.3, -5122.45, 27.9], r: 0.11, kind, afar, heads: [[-2096.15, -5122.2, 31.2, 2.2], [-2095.55, -5121.8, 30.3, 1.9], [-2096.0, -5123.1, 30.3, 2.1], [-2096.1, -5122.2, 29.2, 2.1], [-2095.75, -5122.6, 29.6, 1.9], [-2096.35, -5122.9, 31.0, 2.0]] });
  forkedPalm(m, MAP, { at: [-2096.9, -5122.9], foot: 24.9, fork: [-2096.95, -5122.8, 28.0], r: 0.16, kind, afar, heads: [[-2097.05, -5122.63, 31.5, 2.2], [-2097.33, -5122.8, 30.3, 2.1], [-2098.3, -5123.2, 29.9, 2.0], [-2096.75, -5122.5, 30.1, 2.2], [-2097.5, -5122.9, 29.3, 1.9], [-2096.85, -5122.3, 29.0, 1.8]] });
}

// The bungalow's garden: cabbage palms in flower by the lane and a grey-green hedge let grow, as P146, P145 and P624 have them, two palms of P272 behind the gate
const PALMS = [
  [-2061.1, -5114.3, 21.5, [[-2061.2, -5114.2, 26.3, 1.9], [-2060.4, -5113.8, 25.5, 1.8], [-2061.9, -5114.6, 25.4, 1.8], [-2061.0, -5113.7, 24.8, 1.7]], [[-2060.9, -5113.6, 25.6], [-2061.6, -5113.9, 24.9], [-2060.5, -5114.1, 24.6], [-2061.2, -5113.4, 24.2]]],
  [-2057.7, -5115.9, 21.6, [[-2057.8, -5115.9, 24.0, 2.7], [-2057.1, -5116.1, 23.1, 2.2], [-2058.3, -5115.4, 23.4, 2.2]], [[-2057.1, -5116.3, 23.2], [-2056.9, -5116.2, 22.9], [-2058.2, -5116.0, 25.0]]],
  [-2051.0, -5109.0, 20.1, [[-2051.1, -5108.9, 25.7, 1.9], [-2050.3, -5108.6, 24.9, 1.8], [-2051.8, -5109.3, 24.8, 1.8], [-2050.9, -5108.2, 24.1, 1.7]], [[-2050.7, -5108.2, 25.1], [-2051.5, -5108.5, 24.3], [-2050.4, -5108.9, 24.0], [-2051.0, -5107.9, 23.4], [-2050.2, -5108.0, 23.6]]],
  [-2052.9, -5111.6, 20.6, [[-2053.0, -5111.5, 25.0, 1.8], [-2052.3, -5111.1, 24.1, 1.7], [-2053.5, -5111.9, 24.0, 1.7]], [[-2052.6, -5111.0, 24.5], [-2053.2, -5111.1, 23.7], [-2052.1, -5111.4, 23.4]]]];
function garden(m) {
  laneEnd(m); const afar = of('leaf', 0x6b6a42); for (const [x, z, foot, heads, plumes] of PALMS) forkedPalm(m, MAP, { at: [x, z], foot, fork: [x, z, Math.min(foot + 2.2, heads[1][2] - 0.8)], r: 0.13, kind: 'darkcrown', plume: 0.95, heads, plumes, afar });
  looseHedge(m, MAP, [[-2049.5, -5091.0], [-2046, -5092.6], [-2042, -5095.2], [-2038.2, -5097.9]], 18.3, { high: 3.7, wide: 2.9, looks: [0x7d8a6c, 0x8d9879, 0x6a7859, 0x59684b, 0x98a286], step: 1.3, many: 420, seed: 21 }); grow(m, 'vinehouses');
}

export const VINE_HOUSES = { 1025182624: built(house, palms), 232371387: built(bungalow, garden), 232371388: built(barn) };
