// Below Higher Town, St Martin's: the whitewashed glasshouse in the bank, the open hut by the tennis court with its bit of garden along the lane, and the boarded store above the quay.
// Read from P784, P224, P337 (the glasshouse), P800 (the hut and its garden, April 2011), P294, P993 and P54 from the hill and the air; all seven solved together with the laser survey. Ground and planting: tools/scenery/own/belowhighertown.json.
// Judged: the hut's back and how its roof is held up; the store's west side, how deep its north corner is set back, the lower half of its east side; the glasshouse's back wall and east gable; exactly which plants the bed holds.
import { Frame, lin } from '../parts.js';
import { laid } from '../hewn.js';
import { boulder, chance, corrugated } from '../kit.js';
import { plant } from '../garden.js';
import { built, edged, gloss, landTable, of } from '../kit/basics.js';
import { bottleSign } from '../kit/fittings.js';
import { seat } from '../kit/furniture.js';
import { leafMound, osteospermums } from '../kit/planting.js';
import { bankGlasshouse, postedHut } from '../kit/porches.js';
import { endWall, laidWall, post, uprightBoards } from '../kit/walls.js';
import { lightStrip } from '../kit/windows.js';

const box = edged(0.008);

// The glasshouse: u along its sunny front from the west end, o out towards the quay. Twenty-eight strips of glass in white boards, three flaps standing open under the ridge.
const G = new Frame(2950.63, -5422.48, 0.889, -0.458), GREY_STONE = { worn: { tones: [0x8a857b, 0x7c776e, 0x999388, 0x6f6b63, 0x8f8879, 0xa39c8d].map(lin), mortar: of('concrete', 0x9a9385), far: of('rubble', 0x8a8479), lay: laid, high: [0.14, 0.3], long: [0.9, 2.3], slips: 0.5, joint: 0.02, pale: 0.25, cell: 0.13 } };
function glasshouse(m) {
  const stone = (g, w) => laidWall(m, g, w, GREY_STONE, 1, 7);
  bankGlasshouse(m, G, { u0: 0, u1: 12.5, ridge: [-4.18, 28.19], front: [0.3, 25.27], back: [-8.65, 27.19], strip: [0.1, 24.68], foot: 22.7, rear: 26.1, stone, vents: [[1.6, 2.75], [5.85, 7.1], [9.75, 11.1]], posts: [3.2, 7.3, 8.5], pale: [[8.2, 9.6]], seed: 3 });
}

// The hut: u along its open front from the gable by the lane, o out to the lawn and the court.
const T = new Frame(2968.13, -5287.57, -0.497, -0.8677), TEAK = 0x4a3833;
function hut(m) {
  postedHut(m, T, { u0: 0, u1: 5.9, front: [0.16, 7.41], ridge: [-2.5, 8.72], back: [-5.04, 7.41], wall: [-0.02, -4.9], floor: 4.96, foot: 4.7, posts: [0.07, 2.05, 3.95, 5.83], open: -2.05, arch: [6.84, 7.08], seed: 5 });
  if (m.level > 1) { const pipe = gloss(0x1d1e20, 'black'); m.mesh.bar(T.at(-0.06, 0.14, 7.3), T.at(-0.06, 0.1, 4.9), 0.034, pipe, 6); m.mesh.bar(T.at(-0.06, 0.24, 7.34), T.at(-0.06, 0.14, 7.3), 0.034, pipe, 6); m.mesh.bar(T.at(-0.24, 0.24, 7.36), T.at(6.14, 0.24, 7.36), 0.05, pipe, 6); }
  garden(m);
}

// The garden between the hut and the lane as P800 has it, laid out in the map's own x and z: two clipped evergreens before the gable, the bed that spills over a row of whitened boulders, and the seat and the bottle sign.
const V = new Frame(0, 0, 1, 0), LAND = landTable([2956.5, 2960.5, 2964.5, 2968.5, 2972.5, 2976.5, 2980.5], [-5293.5, -5290.5, -5287.5, -5284.5, -5281.5, -5278.5, -5275.5, -5272.5, -5269.5, -5266.5], [[5.85, 5.36, 5.07, 4.83, 4.63, 4.63, 4.63], [5.97, 5.12, 5.02, 4.82, 4.67, 4.64, 4.63], [6.05, 5.35, 5.07, 4.89, 4.67, 4.63, 4.63], [6.21, 5.61, 5.16, 4.92, 4.72, 4.62, 4.64], [6.46, 5.69, 5.44, 4.97, 4.82, 4.65, 4.64], [6.64, 6.09, 5.56, 5.12, 4.89, 4.93, 4.79], [6.7, 6.29, 5.76, 5.46, 5.32, 5.18, 5.0], [6.75, 6.29, 6.0, 5.81, 5.62, 5.33, 5.1], [6.76, 6.46, 6.07, 5.84, 5.68, 5.46, 5.3], [6.98, 6.53, 6.1, 5.88, 5.78, 5.62, 5.5]]);
const greens = (...h) => h.map((c) => of('render', c));
const CLIPPED = { looks: greens(0x35461f, 0x40532a, 0x2c3b1b, 0x4b5f30, 0x3a4a24), inside: of('render', 0x243018), afar: greens(0x34452a, 0x3c4f30), core: 0.94, size: 0.07, many: 2600, crown: 1 };
const IVYLEAF = { looks: greens(0x547e22, 0x67902a, 0x426a1c, 0x789e34, 0x365816, 0x7f8a30, 0x4c7622, 0x5d8828, 0x7c4c2a, 0x3c6019), inside: of('render', 0x20300f), afar: greens(0x6c8f32, 0x7a9a3a), size: 0.064, many: 1500, loose: 1.9, crown: 1, flowers: 0.012, flower: of('render', 0xe8c4d0), petal: 0.05 };
const SCRUBBY = { looks: greens(0x5c7a3a, 0x6f8a48, 0x4c6830, 0x7f8f56, 0x8a6a4c), inside: of('render', 0x2e3a1e), afar: greens(0x5a7438, 0x667f42), size: 0.06, many: 1800, loose: 1.8 };
const DAISIED = { looks: greens(0x5f8a3c, 0x73994a, 0x4d7430, 0x7d7f4a), inside: of('render', 0x364420), afar: greens(0x668a46, 0x8a9f74), size: 0.055, many: 1700, loose: 1.8, crown: 1 };
const SILVERED = { looks: greens(0x8c9a80, 0x74866a, 0xa2ae94, 0x5f7356, 0x4a5f42), inside: of('render', 0x3d4c34), afar: greens(0x7f9078, 0x8c9a84), size: 0.07, many: 1700, loose: 1.6, core: 0.92 };
const GORSED = { looks: greens(0x55692f, 0x64783a, 0x465826), flowers: 0.45, flower: greens(0xd9b62c, 0xc9a426, 0xe5c648), inside: of('render', 0x38441e), afar: greens(0xa8942e, 0x8f8a30), size: 0.06, many: 1300, loose: 1.5, dapple: true };
const YELLOWED = { looks: greens(0xa9b83a, 0x94a834, 0xbcc650, 0x7f9a34), inside: of('render', 0x4c5a20), afar: greens(0x98a83a), size: 0.06, many: 1600, loose: 1.6 };
const MOUNDS = [[2966.5, -5279.3, 1.75, 2.65, CLIPPED], [2967.05, -5283.7, 1.3, 2.7, CLIPPED], // the two evergreens
  [2967.5, -5281.9, 0.42, 1.65, { ...YELLOWED, flowers: 0.1, flower: greens(0xc9a08c, 0xb98a78, 0xd8b8a4), petal: 0.05 }], [2967.95, -5281.5, 0.52, 1.05, YELLOWED], // a hydrangea with last year's heads, and the yellow-green shrub before it
  [2967.6, -5275.6, 0.95, 1.0, SCRUBBY], [2968.5, -5276.9, 0.8, 1.05, SCRUBBY], [2967.9, -5274.4, 0.75, 0.6, SCRUBBY],
  [2969.1, -5275.6, 0.85, 0.72, DAISIED], [2969.7, -5274.9, 0.7, 0.55, DAISIED], [2969.0, -5274.6, 0.6, 0.5, DAISIED],
  [2970.5, -5276.2, 0.65, 0.5, IVYLEAF], [2971.2, -5275.5, 0.85, 0.52, IVYLEAF], [2972.3, -5275.3, 0.85, 0.5, IVYLEAF], [2973.3, -5275.6, 0.8, 0.46, IVYLEAF], [2971.0, -5274.5, 0.65, 0.42, IVYLEAF], [2972.1, -5274.2, 0.75, 0.42, IVYLEAF], [2971.5, -5273.8, 0.5, 0.26, IVYLEAF], [2973.2, -5274.7, 0.6, 0.34, SCRUBBY], [2974.3, -5275.5, 0.7, 0.45, SCRUBBY],
  [2964.9, -5278.2, 1.15, 4.3, SILVERED], [2954.6, -5301.6, 1.2, 1.9, GORSED], [2955.9, -5299.7, 1.0, 1.6, GORSED]];
// The boulders along the lawn's edge, whitened by lichen: [x, z, length, height, top].
const STONES = [[2969.3, -5278.0, 0.62, 0.55, 5.72], [2970.1, -5277.5, 0.72, 0.42, 5.7], [2971.6, -5276.6, 0.66, 0.4, 5.76], [2972.05, -5276.4, 0.36, 0.36, 5.72], [2972.35, -5276.65, 0.46, 0.44, 5.78], [2972.5, -5276.15, 0.62, 0.44, 5.66], [2973.05, -5276.45, 0.46, 0.4, 5.64], [2973.5, -5276.65, 0.68, 0.44, 5.68], [2974.1, -5276.9, 0.5, 0.35, 5.46], [2970.8, -5277.1, 0.5, 0.36, 5.5], [2969.75, -5277.85, 0.4, 0.3, 5.45]];
const WHITENED = { tones: [0x8f8b83, 0xa09b91, 0x7f7b74, 0xb0aba0].map(lin), lichen: lin(0xdcdcd2), sides: [16, 9], square: 0.5, rough: 0.16, cut: 5 };
// A thin shrub at the right of the picture, its leaves small and pale on bare branches.
const BARE = [[2973.4, -5276.9, 6.5], [2973.7, -5277.3, 7.0], [2974.3, -5276.9, 7.3], [2974.8, -5277.2, 6.8], [2974.2, -5276.5, 6.1], [2974.6, -5276.7, 7.6], [2973.9, -5276.7, 6.6], [2973.3, -5277.2, 6.9], [2974.5, -5277.4, 6.3], [2974.0, -5277.3, 7.5], [2973.6, -5276.6, 6.0]], TWIG = of('boards', 0x6b5440);
const PALELEAF = greens(0xa9a974, 0x8f9560, 0xbdb488, 0x788250, 0xa08a60);
function bareShrub(m) { // each branch forks into five twigs with leaves strung along them
  const near = m.level > 2, from = [2974, -5277, 4.8], mix = (a, b, t) => a.map((v, i) => v + (b[i] - v) * t), bar = (a, b, r) => m.mesh.bar(V.at(...a), V.at(...b), r, TWIG, near ? 5 : 3);
  for (const [i, tip] of BARE.entries()) { const knee = [...mix(from, tip, 0.45).slice(0, 2), from[2] + (tip[2] - from[2]) * 0.6]; bar(from, knee, 0.017); bar(knee, tip, 0.01);
    for (let k = 0; k < 5; k++) { const q = (n) => chance(i * 11.3 + k * 3.7 + n) - 0.5, a = mix(knee, tip, 0.35 + k * 0.16), b = [a[0] + 0.8 * q(1), a[1] + 0.8 * q(2), a[2] + 0.12 + 0.3 * q(3)]; bar(a, b, 0.006);
      for (let l = 0, n = near ? 16 : 5; l < n; l++) { const r = (e) => chance(i * 5.1 + k * 17.9 + l * 1.37 + e) - 0.5, c = mix(a, b, 0.15 + (0.9 * l) / n), L = near ? 0.055 : 0.1, d = [r(1), r(2), 0.5 * r(3) + 0.25], w = [-d[1] * 0.45, d[0] * 0.45, 0.2 * r(4)], P = (s, t) => V.at(c[0] + L * (1.6 * d[0] * s + w[0] * t), c[1] + L * (1.6 * d[1] * s + w[1] * t), c[2] + L * (1.6 * d[2] * s + w[2] * t)); m.mesh.blade([P(0, 0), P(0.5, 1), P(1, 0), P(0.5, -1)], [r(5), 1, r(6)], PALELEAF[(i + k + l) % 5], [0.7, 1, 1.1, 1]); } } }
}
function garden(m) {
  const near = m.level > 2; for (const [i, [x, z, r, h, look]] of MOUNDS.entries()) { if (m.level < 1 && r < 1) continue; leafMound(m, [x, z, LAND(x, z) - 0.06], r, h, { ...look, seed: i + 3 }); }
  if (m.level < 2) return; bareShrub(m);
  for (const [i, [x, z, l, h, top]] of STONES.entries()) boulder(m, V, x, z, top - h / 2, [l, l * 0.72, h], i * 1.3, i * 7 + 2, WHITENED); seat(m, V, 2969.05, -5281.35, LAND(2969, -5281.4) - 0.02, { turn: Math.PI / 2, wide: 1.5, wood: TEAK });
  bottleSign(m, V, 2970.9, -5272.95, LAND(2970.9, -5272.95), { turn: 0.45, long: 0.62, stake: 0.36, words: [['bottle vineyard', 0.57, 0.33, 0.185, 0.082], ['bottle shop', 0.31, 0.32, 0.045, 0.086]], mark: [0.11, 0.1] });
  for (const [x, z, h, size, s] of [[2969.1, -5275.5, 0.62, 1.3, 2], [2969.4, -5274.95, 0.42, 1.3, 5], [2969.95, -5274.6, 0.28, 0.9, 7], [2969.0, -5274.2, 0.22, 1.0, 9], [2968.3, -5276.3, 0.9, 1.0, 11]]) osteospermums(m, V, x, z, LAND(x, z) + h, size, s, 0.1, 1.3, true);
  if (near) plant(m.mesh, [['straps', 2973.6, -5275.4, LAND(2973.6, -5275.4) + 0.3, 0.85, 0.4], ['lushstraps', 2974.2, -5275.1, LAND(2974.2, -5275.1) + 0.1, 0.9, 2.1], ['straps', 2974.0, -5274.7, LAND(2974, -5274.7), 0.8, 3.3], ['lushstraps', 2970.3, -5274.1, LAND(2970.3, -5274.1), 0.5, 1.2]], m.level);
}

// The store above the quay: u from its south gable to its north one, o out to the road and the sea. Its ridge lies nearer the hill, so the slope to the road is the long one; under that slope the north gable is set back.
const W = new Frame(3017.1, -5164.88, -0.3344, -0.9424), S = { L: 8.04, e: -0.35, w: -7.6, foot: 6.2, floor: 7.05, in: 6.75 }, ROOF = [[-7.84, 10.1], [-5.3, 11.22], [-0.14, 9.34]], SLATY = of('sheet', 0x3c566b);
const SILVERY = [0xa09580, 0x8f8674, 0xafa48c, 0x9a8c70, 0x857c6c], PINKISH = [0xa88c84, 0xb59a90, 0x9a7f78, 0xbfa59a], GREYED = [0x77716c, 0x69645f, 0x858079, 0x5f5a57], BOARDS = of('boards', 0x948a78), DIM = of('render', 0x191817), PALE = of('boards', 0xb9ae9e), BLUE = gloss(0x9fb8cc), BONE = gloss(0xe2e3df);
function store(m) {
  const fine = m.level > 1, y = (o) => (o < ROOF[1][0] ? 10.1 + (1.12 * (o + 7.84)) / 2.54 : 11.22 - (1.88 * (o + 5.3)) / 5.16) - 0.1, line = (a, b) => [[a, y(a)], ...(a < -5.3 && b > -5.3 ? [[-5.3, y(-5.3)]] : []), [b, y(b)]];
  const boards = (tones, seed, more) => (g, w) => uprightBoards(m, g, { ...w, tones, look: of('boards', tones[0]), wide: 0.16, seed, ...more });
  // the north gable: boards either side of a wide doorway that stands open on the dark, and a corner set back under the long slope, with a small window and a boarded hatch
  const door = { u0: -6.5, u1: -4.05, y0: S.floor, y1: 9.7, style: null }; endWall(m, W, S.L, 1, line(S.w, -2.75), boards(SILVERY, 3), S.foot, m.level > 0.5 ? [door] : []);
  const D = (pts, n) => m.flat(W, pts, n, DIM), a = S.L - 0.02, b = S.L - 3; if (m.level > 0.5) { D([[b, -6.9, S.floor], [b, -3.6, S.floor], [b, -3.6, 9.9], [b, -6.9, 9.9]], [1, 0, 0]); D([[a, -6.9, S.floor + 0.01], [a, -3.6, S.floor + 0.01], [b, -3.6, S.floor + 0.01], [b, -6.9, S.floor + 0.01]], [0, 0, 1]); D([[a, -6.9, 9.9], [a, -3.6, 9.9], [b, -3.6, 9.9], [b, -6.9, 9.9]], [0, 0, -1]); for (const [o, s] of [[-6.9, 1], [-3.6, -1]]) D([[a, o, S.floor], [b, o, S.floor], [b, o, 9.9], [a, o, 9.9]], [0, s, 0]); }
  if (fine) { const f = (p, q, c, d) => m.box(W, S.L - 0.05, S.L + 0.045, p, q, c, d, PALE, { back: true, under: true }); f(-6.62, -6.5, S.floor, 9.7); f(-4.05, -3.93, S.floor, 9.7); f(-6.62, -3.93, 9.7, 9.84); } box(m, W, S.L + 0.1, S.L + 0.75, -4.8, -2.95, 6.6, 7.14, of('concrete', 0xb3aa9a));
  const light = { u0: -1.95, u1: -1.15, y0: 8.3, y1: 8.75, style: 'one', paint: BONE, frame: 0.06, deep: 0.05, sill: false }; endWall(m, W, S.in, 1, line(-2.75, S.e), boards(GREYED, 21), S.foot, [light]);
  if (fine) { const g = W.across(S.in, 0, 1); uprightBoards(m, g, { u0: 2.02, u1: 2.7, o: 0.04, y0: S.floor, top: [[2.02, 9.15], [2.7, 9.15]], tones: SILVERY, look: PALE, wide: 0.16, seed: 31 }); post(m, W, S.in - 0.02, S.in + 0.1, S.e - 0.12, S.e, S.foot, y(S.e), 0x9d9380); post(m, W, S.L - 0.12, S.L, S.e - 0.12, S.e, S.foot, y(S.e), 0xa89d88); }
  uprightBoards(m, W, { u0: S.in, u1: S.L, o: -2.75, y0: S.foot, top: [[S.in, y(-2.75)], [S.L, y(-2.75)]], tones: SILVERY, look: PALE, wide: 0.16, seed: 33 });
  // the south gable in two ages of board, the newer ones pinkish and a little proud
  endWall(m, W, 0, -1, line(S.w, -2.8), boards(GREYED, 41, { look: of('boards', GREYED[0]), wide: 0.2 }), S.foot); endWall(m, W, -0.03, -1, line(-2.8, S.e), boards(PINKISH, 43, { look: of('boards', PINKISH[0]), wide: 0.15 }), S.foot);
  // the side to the road: a row of lights in pale blue frames under the eave, dark boards below, a white post at the corner
  const top = y(S.e), panes = [[1.5, 2.35], [2.45, 3.3], [3.4, 4.25], [4.35, 5.2], [5.3, 6.1]]; uprightBoards(m, W, { u0: 0, u1: S.in, o: S.e - 0.02, y0: S.foot, top: [[0, 8.02], [S.in, 8.02]], tones: GREYED, look: of('boards', GREYED[1]), wide: 0.2, seed: 51 }); uprightBoards(m, W, { u0: 0, u1: 1.4, o: S.e - 0.02, y0: 8.02, top: [[0, top], [1.4, top]], tones: [0x9fb4c6, 0x94abc0, 0xa9bccb], look: of('boards', 0x9fb4c6), wide: 0.2, seed: 53 }); uprightBoards(m, W, { u0: 6.2, u1: S.in, o: S.e - 0.02, y0: 8.02, top: [[6.2, top], [S.in, top]], tones: GREYED, look: of('boards', GREYED[1]), wide: 0.2, seed: 55 }); lightStrip(m, W, S.e, { u0: 1.4, u1: 6.2, y0: 8.02, y1: top, panes, look: BLUE, slab: BLUE, rail: 0.07, seed: 6 });
  box(m, W, -0.06, 0.3, S.e - 0.1, S.e + 0.05, S.foot, top, BONE);
  const R = W.back(0, 0); uprightBoards(m, R, { u0: -S.L, u1: 0, o: -S.w, y0: 6.9, top: [[-S.L, y(S.w)], [0, y(S.w)]], tones: GREYED, look: of('boards', GREYED[0]), wide: 0.2, seed: 61 });
  // sheets the blue of slate over pale edge boards
  const u0 = -0.2, u1 = S.L + 0.25, edge = { ...PALE, whole: true }, [A, C, B] = ROOF; for (const [e, k] of [[A, 1], [B, 2]]) {
    const s = Math.sign(e[0] - C[0]); corrugated(m, W, { u0, u1, o0: C[0], y0: C[1], o1: e[0], y1: e[1] }, SLATY, { pitch: 0.15, deep: 0.03, seed: k, vary: 0.12, hollow: 0.25 }); m.flat(W, [[u0, C[0], C[1] - 0.06], [u1, C[0], C[1] - 0.06], [u1, e[0], e[1] - 0.06], [u0, e[0], e[1] - 0.06]], [0, 0, -1], of('boards', 0x5b5246));
    for (const [u, w] of [[u0, -1], [u1, 1]]) { m.flat(W, [[u, C[0], C[1] - 0.25], [u, e[0], e[1] - 0.25], [u, e[0], e[1] - 0.005], [u, C[0], C[1] - 0.005]], [w, 0, 0], edge); m.flat(W, [[u - w * 0.03, C[0], C[1] - 0.25], [u - w * 0.03, e[0], e[1] - 0.25], [u - w * 0.03, e[0], e[1] - 0.02], [u - w * 0.03, C[0], C[1] - 0.02]], [-w, 0, 0], edge); m.flat(W, [[u - w * 0.03, C[0], C[1] - 0.25], [u - w * 0.03, e[0], e[1] - 0.25], [u, e[0], e[1] - 0.25], [u, C[0], C[1] - 0.25]], [0, 0, -1], edge); }
    m.flat(W, [[u0, e[0] - s * 0.02, e[1] - 0.2], [u1, e[0] - s * 0.02, e[1] - 0.2], [u1, e[0] - s * 0.02, e[1] - 0.01], [u0, e[0] - s * 0.02, e[1] - 0.01]], [0, s, 0], edge); if (fine) m.flat(W, [[u0, C[0], C[1] + 0.06], [u1, C[0], C[1] + 0.06], [u1, C[0] + s * 0.2, C[1] - 0.02], [u0, C[0] + s * 0.2, C[1] - 0.02]], [0, s * 0.4, 1], SLATY); }
}
export const BELOW_HIGHER_TOWN = { 233939247: built(glasshouse), 1329040161: built(hut), 233783187: built(store) };
