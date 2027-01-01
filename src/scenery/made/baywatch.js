// Baywatch above the beach at Old Grimsby, Tresco: an old house of lichened granite to the sea and the south, rendered cream behind, all its woodwork sea green, with a granite porch, a rendered wing running back under one long roof, and a low wing at its north end.
// Read from P1220 and P1330 (the front), P1321 and P1322 (the back and the garden) and P1257 (the north end, over the neighbour's hedge), solved together with the laser survey (photo-tools/house). Ground and planting: tools/scenery/own/baywatch.json.
// u runs along the front from its south end, o out from it to the sea, metres over mean sea.
// Judged, not seen: the north side of the back wing, whose roof is the survey's, steep at the top and shallow below; the back of the low north wing; the rooms.
import { Frame } from '../parts.js';
import { lichen } from '../recipes.js';
import { built, gloss, hexes, of, outward } from '../kit/basics.js';
import { laidStack, turnedPot } from '../kit/chimneys.js';
import { discLamp, wallDish } from '../kit/fittings.js';
import { adirondack, poleParasol, seat, slatTable } from '../kit/furniture.js';
import { bigFlags, flags } from '../kit/ground.js';
import { forkedPalm, grow, growTall, hedgeAlong, mownLawn } from '../kit/planting.js';
import { paleRuns, slatedDormer, slatePitch, slateVent } from '../kit/roofs.js';
import { gabledBlock, gabledCross, laidFlank, laidWall } from '../kit/walls.js';
import { hungSash, lightPane } from '../kit/windows.js';
import { closeFence, dryWall } from '../kit/yardwalls.js';

export const BAYWATCH = [-706.05, -5690.675, 0.06, -0.9982];
const FOOT = 3.3, L = 12.0, D = -5.14, O = -2.58, TOP = 10.33, WING = { mid: 8.7, half: 3.05, end: -12.14, top: 9.6 };
const GREEN = gloss(0x74cdb6), DULL = gloss(0x62b5a4), BLACK = gloss(0x1f2224, 'black'), CREAM = { look: of('render', 0xded3bf) }, SILL = of('slate', 0x77726a), BEAM = of('concrete', 0x8b8072), CEMENT = of('render', 0xb5ada0), CAP = of('concrete', 0x8c8262), POT = of('concrete', 0xa04a30), LEAD = of('render', 0x8f979c);
const STONE = { tones: hexes([0xa39079, 0x948775, 0xa5937c, 0x877b6d, 0xa68355, 0x9d8573, 0xa99b86, 0xaa8150, 0x8f806c, 0xa08a74, 0x968c80]), far: of('coursed', 0x9c8f80), mortar: of('concrete', 0x93887b), high: [0.17, 0.54], long: [0.8, 1.6], slips: 0.7, joint: 0.02, out: 0.012, grow: 0.008, pale: 0.18, moss: 0.02, cell: 0.1, fit: true }; // granite of every size, roughly squared, set in wide pointing
const QUOIN = of('concrete', 0xa69c8c), COVER = of('slate', 0x4a4f57), SLATE = { slate: [0x50565f, 0x59606a, 0x494f58, 0x626972], growth: [0xa07a34, 0x8d7440, 0xb0863a, 0x77705c], wide: 0.27, gauge: 0.18, vary: 0.09 }, CREST = of('concrete', 0x59564e), VERGE = { look: of('slate', 0x3c4046), high: 0.08 };
const sash = (a, b, c, d, more) => hungSash(a, b, c, d, GREEN, { frame: 0.085, deep: 0.13, ledge: BEAM, ...more }), plain = (a, b, c, d, more) => sash(a, b, c, d, { style: { split: [], grid: [1, 2] }, ...more }), glazed = (a, b, c, d, across = 2, more) => lightPane(a, b, c, d, GREEN, { style: { split: [], grid: [across, 4] }, frame: 0.11, deep: 0.13, ledge: null, ...more });
const where = () => new Frame(...BAYWATCH), gold = (ridge, all, long, seed) => lichen({ ridge, all, long, seed });

function house(m) {
  const f = where(), fine = m.level > 1;
  gabledBlock(m, f, { u0: 0, u1: L, ridge: [O, TOP], front: { o: 0, eave: [0.15, 8.57] }, back: { o: D, eave: [D - 0.15, 8.57] }, foot: FOOT, cover: COVER, slates: { ...SLATE, grown: gold(0.12, 0.012, L, 4) }, crest: CREST, over: [0.07, 0.07], barge: VERGE, fascia: GREEN, spout: BLACK, seed: 11, walls: {
    front: { worn: STONE, block: BEAM, holes: [sash(1.6, 2.4, 7.05, 8.2), sash(4.27, 4.95, 7.2, 8.2), plain(7.42, 7.9, 7.55, 8.22), sash(9.65, 10.25, 7.2, 8.2), glazed(1.6, 2.4, 3.95, 6.05), sash(4.3, 4.9, 5.13, 6.1)], blocks: [[1.42, 2.72, 6.06, 6.36], [4.14, 5.2, 6.11, 6.38]] },
    back: { ...CREAM, holes: [sash(1.7, 2.5, 6.97, 8.15, { ledge: SILL }), plain(4.4, 5.05, 7.1, 8.15, { ledge: SILL }), sash(1.7, 2.5, 4.6, 5.77, { ledge: SILL }), plain(4.4, 5.05, 4.7, 5.77, { ledge: SILL })] }, left: { worn: STONE }, right: { worn: STONE } } });
  if (fine) { m.box(f, 3.1, 3.42, -0.05, 0.03, 7.6, 7.78, of('slate', 0x35363a), { under: true }); const g = f.back(0, 0); for (let i = 0; i < 11; i++) { const y = 3.5 + i * 0.44, w = i % 2 ? 0.2 : 0.32; m.box(g, -w, 0.01, -D - 0.02, -D + 0.02, y, y + 0.43, QUOIN, { under: true }); } m.pipe(f, 0.12, 0.02, FOOT + 0.7, 8.4, BLACK); m.pipe(f, L - 0.1, 0.02, FOOT + 0.7, 8.4, BLACK); const s = f.across(0, 0, -1); m.flat(s, [[O - 0.5, 0.03, TOP - 0.5], [O, 0.03, TOP - 0.18], [O + 0.5, 0.03, TOP - 0.5], [O + 0.42, 0.03, TOP - 0.28], [O, 0.03, TOP - 0.01], [O - 0.42, 0.03, TOP - 0.28]].slice(0, 3).concat([[O, 0.03, TOP - 0.02]]), [0, 1, 0], LEAD); }
  laidStack(m, f, { u0: -0.02, u1: 0.8, o0: -3.0, o1: -2.16, y0: 9.5, y1: 11.08 }, { look: CEMENT }, { look: CAP, high: 0.15, over: 0.11, hip: 0.03 }, [], POT, 31); turnedPot(m, f, 0.4, -2.7, [[0.13, 11.2], [0.115, 11.42], [0.14, 11.44], [0.14, 11.49], [0.09, 11.5]], POT);
  m.skylight(f, { u0: 6.13, u1: 6.68, mid: O, ridge: TOP, o: D - 0.15, y: 8.57, from: 0.37, to: 0.66 }); for (const u of [4.89, 7.6]) slateVent(m, f, u, -3.35, 9.86, 0.65);
  // the granite porch: it is entered from its south side
  gabledCross(m, f, { way: 1, mid: 7.93, half: 1.17, from: 0, to: 1.75, top: 7.22, eave: [1.3, 6.27], foot: FOOT, cover: COVER, slates: { ...SLATE, grown: gold(0.1, 0.02, 1.8, 7) }, crest: CREST, barge: VERGE, over: 0.06, fascia: GREEN, spout: BLACK, seed: 23, walls: { low: { worn: STONE, holes: [glazed(0.22, 1.08, 3.95, 6.0)] }, high: { worn: STONE }, end: { worn: STONE, block: BEAM, holes: [sash(7.42, 8.0, 5.2, 6.0)], blocks: [[7.25, 8.15, 6.01, 6.24]] } } });
  if (fine) { discLamp(m, outward(f, 6.76, -1).g, 1.36, 5.97); m.pipe(outward(f, 6.76, -1).g, 1.62, 0.02, FOOT + 0.7, 6.1, BLACK); }
}

function wings(m) {
  const f = where(), fine = m.level > 1, { mid, half, end, top } = WING, k = (top - 6.4) / (half + 0.4), low = mid - half, high = mid + half;
  gabledCross(m, f, { way: -1, mid, half, from: -3.75, to: end, top, eave: [half + 0.4, 6.4], foot: FOOT, cover: COVER, slates: { ...SLATE, grown: gold(0.12, 0.02, 8, 9) }, crest: CREST, barge: VERGE, over: 0.05, fascia: GREEN, spout: BLACK, seed: 41, walls: {
    low: { ...CREAM, holes: [lightPane(-10.65, -9.2, 4.05, 5.75, GREEN, { style: { split: [], grid: [3, 3] }, frame: 0.1, deep: 0.13, ledge: SILL }), glazed(-7.25, -5.65, 4.35, 5.75, 4, { style: { split: [0.27, 0.73], grid: [2, 3] } }), { u0: -7.25, u1: -5.65, y0: 3.85, y1: 4.35, style: null, sill: false, deep: 0.1 }] },
    end: { ...CREAM, holes: [plain(7.1, 7.55, 6.95, 7.66, { ledge: SILL }), plain(7.17, 7.62, 4.05, 5.9, { ledge: SILL })] } } });
  const g = outward(f, low, -1).g; m.box(g, -7.25, -5.65, -0.12, -0.06, 3.85, 4.36, DULL, { back: true, under: true }); if (fine) { for (const u of [-9.6, -6.2]) m.box(g, u - 0.12, u + 0.12, 0.05, 0.25, 6.02, 6.14, gloss(0xe8e8e4), { back: true, under: true }); m.pipe(g, D + -0.12, 0.05, FOOT + 0.7, 6.3, BLACK); }
  for (const [a, b] of [[low - 0.42, low + 0.32], [high - 0.32, high + 0.42]]) m.box(f, a, b, end - 0.05, end + 0.35, 6.06, 6.36, BEAM, { back: true, under: true }); // the kneelers
  // the dormer, and the pale runs its lead has left down the slates
  slatedDormer(m, g, { mid: -8.13, half: 0.58, face: -0.58, back: -2.6, foot: 7.1, eave: 8.52, top: 9.3, win: { half: 0.49, y0: 7.42, y1: 8.42, more: { style: { split: [0.5], grid: [1, 2] }, make: 'casement', frame: 0.07, ajar: false } }, clad: GREEN, cheeks: of('slate', 0x35393f), slates: { ...SLATE, grown: gold(0.05, 0.02, 2, 3) }, board: GREEN, ridge: CREST, lip: 0.14, seed: 51 });
  paleRuns(m, g, { top: [-half, top], foot: [0.4, 6.4], u0: -8.9, u1: -7.4, from: 3.3, to: 4.6, many: 16, look: of('concrete', 0x8b949b), seed: 3 }); paleRuns(m, g, { top: [-half, top], foot: [0.4, 6.4], u0: -11.3, u1: -10.9, from: 0.6, to: 4.2, many: 3, look: of('concrete', 0x8b949b), seed: 5 });
  // its stack at the gable, with the dish on it
  laidStack(m, f, { u0: mid - 0.43, u1: mid + 0.43, o0: end + 0.03, o1: end + 0.83, y0: 8.9, y1: 10.76 }, CREAM, { look: CAP, high: 0.17, over: 0.11, hip: 0.02 }, [], POT, 53); turnedPot(m, f, mid - 0.05, end + 0.4, [[0.14, 10.9], [0.12, 11.28], [0.145, 11.3], [0.145, 11.36], [0.09, 11.37]], POT); wallDish(m, outward(f, mid - 0.43, -1).g, end + 0.5, 0.02, 10.3, of('render', 0x80868b), 0.3, 0.5);
  // the long shallow slope to the north of it
  const n = f.across(0, 0, 1), T = [10.1, 7.95], E = [14.5, 5.8], fall = (T[1] - E[1]) / (E[0] - T[0]), y = (u) => T[1] - fall * (u - T[0]) - 0.08, W = -11.6;
  slatePitch(m, n, { u0: -D, u1: -W + 0.1, top: T, foot: E, kind: SLATE, grown: gold(0.1, 0.03, 6, 15), seed: 61, spout: BLACK, fascia: GREEN }); const q = f.back(0, 0); laidWall(m, q, { u0: -14.25, u1: -10.1, o: -W, y0: FOOT, top: [[-14.25, y(14.25)], [-10.1, y(10.1)]] }, { ...CREAM, holes: [plain(12.7, 13.1, 4.4, 5.6, { ledge: SILL })] }, -1, 63); laidFlank(m, f, 14.25, 1, { o0: W, o1: D, y0: FOOT, top: y(14.25) }, CREAM, 65); laidFlank(m, f, 14.25, -1, { o0: D - 0.01, o1: D, y0: FOOT, top: y(14.25) }, CREAM, 66);
  m.flat(q, [[-14.55, -W + 0.12, y(14.55) + 0.06], [-10.3, -W + 0.12, y(10.3) + 0.06], [-10.3, -W + 0.12, y(10.3) - 0.14], [-14.55, -W + 0.12, y(14.55) - 0.14]], [0, 1, 0], GREEN);
  // the low wing at the north end
  gabledBlock(m, f, { u0: L, u1: 16.05, ridge: [-3.05, 7.92], front: { o: -1.35, eave: [-1.17, 6.5] }, back: { o: -4.75, eave: [-4.93, 6.5] }, foot: FOOT, cover: COVER, slates: { ...SLATE, grown: gold(0.3, 0.05, 4, 17) }, crest: of('concrete', 0x94763c), over: [0, 0.12], barge: { look: GREEN, high: 0.2 }, fascia: GREEN, spout: BLACK, seed: 71, walls: { front: CREAM, back: CREAM, right: { look: of('render', 0xcbb797) } } });
}

const FLAGS = [0xa5a19a, 0x99968f, 0xb0aca3, 0x8f8d88, 0xa89f92, 0x9fa09c].map((h) => of('concrete', h)), EDGES = [0x9c917f, 0x8f8473, 0xa89c88].map((h) => of('concrete', h));
function garden(m) {
  const f = where(), fine = m.level > 1, Y = 3.87;
  for (const [a, b, c, d] of [[-1.7, 7.0, 0.9, 3.9], [-2.5, 1.8, 3.9, 5.1], [2.3, 6.75, 0, 0.9], [-1.4, 5.3, -12.0, D - 0.4], [-1.95, -0.9, D - 0.4, 0.9]]) bigFlags(m, f, a, b, c, d, Y, FLAGS, { size: 0.6, seed: a + c });
  flags(m, f, [[-2.4, -19.5], [-1.5, -19.5], [-0.6, -12.0], [-1.5, -12.0]], Y - 0.01, 13, FLAGS);
  mownLawn(m, f, [-0.55, 5.4], -19.8, -13.3, Y); mownLawn(m, f, [-4.4, -2.45], -19.8, -14.6, Y, { seed: 4 });
  closeFence(m, f, [[-2.0, -22.6], [4.0, -22.6], [10.5, -22.2]], 4.1, 5.92, 15, { look: of('boards', 0x737a7b), tones: [0x737a7b, 0x686f71, 0x7f8585, 0x5f6668] });
  const hedge = (line, y, high, wide, tint) => hedgeAlong(m, f, line, y, { high, wide, leaf: tint ? 1 : 0.6, coat: tint ? 2 : 1.7, tint: tint ?? [0x5f7a35, 0x6f8a3c, 0x4c652b, 0x84994a] }); hedge([[-9.0, -22.8], [-5.0, -22.8], [-2.2, -22.8]], 4.0, 2.1, 1.1); hedge([[-3.0, -25.3], [4, -25.3], [10, -25]], 4.5, 1.2, 1.0); hedge([[-4.9, -12], [-4.9, -6], [-4.9, -1]], 3.8, 1.5, 1.0);
  hedge([[-0.5, 6.0], [4.5, 5.1], [9.5, 4.3]], 3.8, 1.2, 1.2, [0x66753f, 0x86875c, 0x52622f, 0xa09878]); // elaeagnus, cream under its leaves
  for (const [line, y, high] of [[[[-1.95, 6.4], [-3.0, 6.5], [-4.2, 6.6]], 4.1, 0.75], [[[-1.75, 8.6], [-2.8, 8.7], [-3.9, 8.8]], 4.1, 0.85], [[[-1.8, 13.4], [-3.7, 13.6]], 3.95, 0.8]]) hedge(line, y, high, 0.9);
  growTall(m, 'baywatch', true); if (!fine) return;
  forkedPalm(m, f, { at: [-5.2, 15.5], foot: 3.8, fork: 5.2, r: 0.11, heads: [[-5.2, 15.5, 5.9, 1.05]] });
  slatTable(m, f, 2.1, 2.4, Y, { long: 1.55, wide: 1.55, round: true }); poleParasol(m, f, 2.1, 2.4, Y, { top: 2.5, shut: true, look: of('render', 0xe0d3b4) }); for (const [a, r] of [[0.3, 1.3], [1.35, 1.35], [2.6, 1.3], [4.1, 1.35], [5.2, 1.3]]) seat(m, f, 2.1 + Math.sin(a) * r, 2.4 + Math.cos(a) * r, Y, { turn: Math.PI + a * -1 });
  slatTable(m, f, 1.2, -9.9, Y, { long: 1.7, wide: 1.3, round: true }); for (const [a, r] of [[0, 1.3], [1.1, 1.35], [2.1, 1.35], [3.15, 1.35], [4.2, 1.35], [5.2, 1.35]]) seat(m, f, 1.2 + Math.sin(a) * r, -9.9 + Math.cos(a) * r, Y, { turn: Math.PI - a });
  // three steps up from the terrace to the flagged path that leads to the seats over the beach
  for (let i = 0; i < 3; i++) m.box(f, -1.7, -0.75, 5.1 + i * 0.33, 6.1, 3.6, 4.03 + i * 0.16, of('concrete', [0x8f8a80, 0x857f74, 0x989388][i]), { back: true, under: true });
  bigFlags(m, f, -1.35, -0.6, 6.1, 19.0, (u, o) => 4.34 - Math.max(0, o - 7) * 0.035, FLAGS, { size: 0.65, deep: 0.3, seed: 15 }); dryWall(m, f, [[-2.25, 5.5, 3.7, 4.25], [-1.72, 5.45, 3.7, 4.32]], -1, 7, 0.3, { looks: EDGES });
  adirondack(m, f, -0.1, 18.6, 3.95, 0.1); adirondack(m, f, -1.5, 21.5, 3.6, -0.2); adirondack(m, f, 1.4, 21, 3.7, 0.3);
}
export const BAYWATCH_HOUSE = { 232633495: built(house, wings, garden) };
