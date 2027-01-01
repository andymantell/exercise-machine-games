// Pentle House, above Pentle Bay, Tresco: a granite cottage of two gables to the south, the lower set back beside the higher, with great white stepped bargeboards, crossed timbers in the gables and boulders left standing out of its walls.
// Read from P1276 (the lawn) and P1107 (the way in from the south), solved together with the laser survey (photo-tools/house). Ground and planting: tools/scenery/own/pentlehouse.json.
// u runs along the front from its west end, o out from it to the south, metres over mean sea.
// Judged, not seen: everything behind the front. The roofs there, the low part along the west side and the stack on the main ridge are the survey's shapes only; the north, east and west walls are left without windows or doors, because no photo shows them. The slates are only seen edge on.
// Left out: a small white thing with a red top among the leaves at the front's west end (P1276), which can't be made out.
import { Frame } from '../parts.js';
import { lichen } from '../recipes.js';
import { built, gloss, hexes, of } from '../kit/basics.js';
import { laidStack, tiledPot } from '../kit/chimneys.js';
import { poleParasol, slattedChair, slattedTable } from '../kit/furniture.js';
import { block } from '../kit.js';
import { bentPalm, domedTree, grow, growTall, leafMound, norfolkPine } from '../kit/planting.js';
import { crossedGable } from '../kit/roofs.js';
import { gabledCross, laidWall, leanBlock, proudBoulders } from '../kit/walls.js';
import { hungSash, windowPapers } from '../kit/windows.js';

const where = () => new Frame(-158.958, -4568.106, 0.99903, 0.04413), FOOT = 6.9, FRONT = 1.94, LOW = 1.11;
const WHITE = gloss(0xf1f0ea), IRON = gloss(0x2a2c2c, 'black'), SILL = of('concrete', 0x918879), CAP = of('concrete', 0x837c6c), POT = of('concrete', 0x94503a);
const STONE = { tones: hexes([0x9d978a, 0x8e887b, 0xaba595, 0x827c70, 0xa39580, 0x948c80, 0xb2ab9b, 0x8a7f74, 0x9a9484]), far: of('coursed', 0x918b7e), mortar: of('concrete', 0x8a8477), high: [0.16, 0.4], long: [0.9, 2.5], slips: 0.5, joint: 0.016, out: 0.03, grow: 0.012, pale: 0.2, moss: 0.03, cell: 0.1, fit: true }; // old granite in rough courses, its faces left as they split
const COVER = of('slate', 0x54565a), SLATE = { slate: [0x585b60, 0x62656a, 0x4f5257, 0x6c6e70], growth: [0x8b8a76, 0x9a9473, 0x777a70], wide: 0.28, gauge: 0.18, vary: 0.12, grown: lichen({ ridge: 0.1, all: 0.08, seed: 3 }) }, CREST = of('concrete', 0x6a655c);
const sash = (a, b, c, d, more) => hungSash(a, b, c, d, WHITE, { style: { split: [], grid: [3, 2] }, frame: 0.08, deep: 0.13, ledge: null, ...more });

function house(m) {
  const f = where(), g = f.across(0, 0, -1), fine = m.level > 1, near = m.level > 2, stone = { worn: STONE, block: of('concrete', 0x8b8376) };
  gabledCross(m, f, { way: 1, mid: 2.33, half: 4.28, from: -6.8, to: FRONT, top: 15.76, eave: [4.37, 12.22], foot: FOOT, over: 0.49, cover: COVER, slates: SLATE, crest: CREST, barge: null, fascia: IRON, spout: IRON, seed: 11, walls: { low: stone, high: stone, end: { ...stone,
    holes: [sash(0.43, 1.52, 11.32, 12.4), sash(3.31, 4.43, 11.32, 12.4), sash(-0.48, 0.65, 8.73, 9.8), sash(1.93, 3.04, 8.73, 9.8), sash(4.26, 5.4, 8.73, 9.8)], blocks: [[-0.62, 0.95, 9.82, 10.2], [1.05, 3.3, 9.84, 10.2], [4.0, 5.7, 9.83, 10.16], [0.2, 1.75, 12.42, 12.74], [3.1, 4.65, 12.42, 12.76], [5.5, 6.58, 11.0, 11.4]] } } });
  gabledCross(m, f, { way: 1, mid: 8.97, half: 2.3, from: -3.8, to: LOW, top: 12.73, eave: [2.53, 10.66], foot: FOOT, over: 0.39, cover: COVER, slates: SLATE, crest: CREST, barge: null, fascia: IRON, spout: IRON, seed: 23, walls: { high: stone, end: { ...stone, holes: [sash(8.19, 9.54, 8.64, 10.05, { style: { split: [], grid: [2, 2] } })], blocks: [[7.9, 9.75, 10.08, 10.42]] } } });
  { const b = f.back(0, 0), gable = (mid, half, o, top, pitch, seed) => laidWall(m, b, { u0: -mid - half, u1: -mid + half, o, y0: FOOT, top: [[-mid - half, top - 0.07 - pitch * half], [-mid, top - 0.07], [-mid + half, top - 0.07 - pitch * half]] }, stone, -1, seed); gable(2.33, 4.28, 6.8, 15.76, 0.81, 17); gable(8.97, 2.3, 3.8, 12.73, 0.82, 27); } // the two north gables
  // the low part down the west side: the front of its roof runs on in one line with the main one, the back is flatter
  leanBlock(m, g, { u0: -4, u1: FRONT - 0.45, o0: 1.95, o1: 4.3, top: [2.0, 12.25], foot: [4.5, 10.22], base: FOOT, over: [0, 0.9], slates: SLATE, grown: SLATE.grown, spout: IRON, fascia: IRON, seed: 31, walls: { left: stone, right: stone, long: stone } });
  leanBlock(m, g, { u0: -6.8, u1: -4, o0: 1.95, o1: 5.3, top: [2.0, 10.9], foot: [5.5, 10.2], base: FOOT, over: [0.05, 0], slates: SLATE, grown: SLATE.grown, spout: IRON, fascia: IRON, seed: 37, walls: { left: stone, right: stone, long: stone } });
  crossedGable(m, f, { mid: 2.33, top: 15.8, pitch: 0.81, left: 6.83, right: 4.37, o: FRONT + 0.5, wall: FRONT, cross: [14.22, 0.57], deep: 0.64, beam: 0.25, feet: [false, true], look: WHITE, seed: 3 });
  crossedGable(m, f, { mid: 8.97, top: 12.77, pitch: 0.82, left: 2.3, right: 2.53, o: LOW + 0.4, wall: LOW, cross: [11.58, 0.55], deep: 0.58, beam: 0.24, feet: [false, true], look: WHITE, seed: 7 });
  laidStack(m, f, { u0: 1.9, u1: 2.75, o0: -2.35, o1: -1.65, y0: 15.0, y1: 16.3 }, { worn: { ...STONE, fit: false } }, { look: CAP, high: 0.12, over: 0.06 }, [], POT, 41); if (fine) tiledPot(m, f, 2.33, -2.0, 16.4, { high: 0.36, r: 0.13, look: POT });
  laidStack(m, f, { u0: 7.8, u1: 8.6, o0: -3.75, o1: -3.05, y0: 11.4, y1: 12.85 }, { worn: { ...STONE, fit: false } }, { look: CAP, high: 0.1, over: 0.05 }, [], POT, 43); if (fine) tiledPot(m, f, 8.2, -3.4, 12.93, { high: 0.34, r: 0.13, look: POT });
  if (!fine) return;
  // sills of split stone, each longer than its window, and the boulders in the wall
  const slab = (u0, u1, y0, y1, out, o) => block(m, f, u0, u1, o - 0.05, o + out, y0, y1, SILL, { back: true, c: 0.035 }); slab(0.5, 1.6, 11.1, 11.31, 0.3, FRONT); slab(3.2, 4.5, 11.12, 11.31, 0.3, FRONT); slab(4.1, 5.5, 8.4, 8.72, 0.3, FRONT); slab(1.85, 3.1, 8.55, 8.72, 0.16, FRONT); slab(-0.55, 0.7, 8.56, 8.72, 0.16, FRONT); slab(8.3, 9.7, 8.3, 8.62, 0.28, LOW);
  proudBoulders(m, f, [[2.0, 12.35, 0.8, 0.62, 0.26], [2.9, 11.75, 0.95, 0.4, 0.3], [2.1, 11.5, 0.85, 0.42, 0.22], [2.45, 12.0, 0.6, 0.35, 0.18], [6.35, 11.45, 0.8, 0.62, 0.34], [6.32, 9.45, 0.55, 0.95, 0.24], [6.4, 8.75, 0.95, 0.72, 0.4], [-1.75, 11.75, 0.75, 0.55, 0.32], [-1.95, 11.2, 0.6, 0.45, 0.22], [1.3, 9.98, 0.7, 0.34, 0.16], [3.65, 9.95, 0.8, 0.34, 0.18], [5.1, 10.9, 0.55, 0.3, 0.14], [0.2, 10.75, 0.6, 0.28, 0.14], [1.3, 8.35, 0.8, 0.4, 0.18], [3.6, 8.9, 0.55, 0.4, 0.14]], { o: FRONT, seed: 5 });
  proudBoulders(m, f, [[8.65, 10.85, 0.5, 0.36, 0.2], [8.75, 10.3, 1.35, 0.36, 0.2], [10.75, 9.3, 1.0, 0.62, 0.34], [11.15, 9.95, 0.5, 0.5, 0.2], [11.1, 8.75, 0.6, 0.55, 0.25], [7.55, 8.9, 0.6, 0.35, 0.14], [10.0, 9.9, 0.55, 0.32, 0.14], [7.35, 9.9, 0.5, 0.3, 0.12]], { o: LOW, seed: 9 });
  m.pipe(f, 6.72, LOW + 0.04, 8.95, 10.1, IRON); m.pipe(f, 6.98, LOW + 0.04, 7.4, 8.9, IRON); if (near) m.mesh.bar(f.at(6.72, LOW + 0.1, 8.97), f.at(6.98, LOW + 0.1, 8.86), 0.035, IRON, 6);
  windowPapers(m, f, LOW - 0.085, Array.from({ length: 9 }, (_, i) => [8.3 + i * 0.126, 8.3 + (i + 1) * 0.126, 9.76, 9.95, [0xa8966a, 0xc9c3ae, 0x9c8a5c][i % 3]])); // the striped blind rolled up in the small gable
}

const TEAK = 0x9c9a8c, G = (...h) => h.map((c) => of('render', c));
const HYDRANGEA = G(0x6f9a35, 0x7faa3e, 0x5c8530, 0x8fb84c, 0x4d7429), GLOSSY = G(0x41592a, 0x506a32, 0x364c24, 0x5f7a3c, 0x2e4220), BED = G(0x6c8f35, 0x83a445, 0x587a2c, 0x9ab356), GREYSHRUB = G(0x66704c, 0x768059, 0x575f40), SEDUM = G(0x9db05a, 0xa9b86a, 0x86994b), DEEP = G(0x3c5426, 0x4a652e, 0x31461f, 0x587338);
function garden(m) {
  const f = where(), fine = m.level > 1, mound = (u, o, y, r, h, how) => { const [x, z] = [f.at(u, o, 0)[0], f.at(u, o, 0)[2]]; leafMound(m, [x, z, y], r, h, { afar: how.looks, ...how }); };
  // under the front, left to right (P1276): shrubs between the strap leaves of the bed
  for (const [i, [u, o, r, h, looks, size]] of [[-2.6, 2.5, 0.75, 1.5, SEDUM, 0.08], [-0.75, 2.7, 0.7, 1.35, SEDUM, 0.09], [1.3, 2.6, 0.8, 1.15, GREYSHRUB, 0.045], [2.4, 3.0, 0.75, 0.95, BED, 0.1], [3.3, 2.9, 0.75, 1.2, SEDUM, 0.09], [11.1, 2.2, 0.7, 1.05, BED, 0.12], [12.3, 2.0, 0.8, 1.2, BED, 0.11], [13.5, 2.4, 0.9, 1.45, SEDUM, 0.1]].entries()) mound(u, o, 7.35, r, h, { looks, size, many: 900, seed: i + 3 });
  // the borders down both sides of the lawn
  for (const [i, [u, o, y, r, h, looks]] of [[13.1, 5.6, 7.1, 1.3, 1.5, DEEP], [13.4, 8.3, 6.9, 1.5, 2.1, BED], [13.3, 11.4, 6.7, 1.5, 1.8, DEEP], [13.0, 14.6, 6.4, 1.6, 2.0, GLOSSY], [12.4, 18.0, 6.2, 1.6, 2.2, DEEP], [11.2, 21.4, 6.0, 1.6, 2.3, GLOSSY], [-1.6, 5.6, 7.0, 1.3, 1.9, DEEP], [-1.4, 11.2, 6.6, 1.5, 2.0, BED], [0.2, 13.9, 6.3, 1.6, 2.2, GLOSSY], [1.4, 16.9, 6.1, 1.5, 2.3, DEEP], [1.6, 20.0, 6.0, 1.5, 2.1, BED], [2.6, 23.4, 5.8, 1.6, 1.7, HYDRANGEA], [3.3, 24.9, 5.8, 1.0, 1.0, BED], [7.5, 24.2, 5.8, 1.5, 1.8, HYDRANGEA]].entries()) mound(u, o, y - 0.1, r, h, { looks, size: 0.1, many: 620, loose: 1.6, seed: i + 21 });
  // the shrubs either side of the way in, close to P1107's camera: big-leaved hydrangea on the left, a tall glossy hedge on the right
  for (const [i, [u, o, r, h, looks, size]] of [[2.6, 28.7, 1.45, 1.45, HYDRANGEA, 0.072], [0.6, 29.0, 1.6, 1.9, HYDRANGEA, 0.072], [-1.5, 28.9, 1.5, 2.5, DEEP, 0.06], [7.4, 27.9, 1.35, 1.9, HYDRANGEA, 0.055], [8.0, 29.6, 1.75, 4.6, GLOSSY, 0.04], [10.4, 29.3, 1.6, 3.9, GLOSSY, 0.045]].entries()) mound(u, o, 5.55, r, h, { looks, size, many: i === 1 || i === 3 || i === 5 ? 1700 : 2700, loose: 1.6, inside: of('render', 0x3b5526), seed: i + 51 });
  norfolkPine(m, f, { at: [-2.9, 8.5], foot: 6.8, high: 14.6, r: 4.9, rings: 17, bare: 0.1, seed: 4 }); { const [x, , z] = f.at(-1.5, 9.9, 0); domedTree(m, [x, z, 6.5], { clear: 0.5, r: 2.1, high: 5.4, clumps: 9, stems: 4, looks: DEEP, many: 1000, seed: 6 }); }
  // the old palm on the lawn, forked and leaning as both photographs have it, and a thin one behind it
  bentPalm(m, f, { limbs: [[[10.05, 9.65, 6.6, 0.44], [10.0, 9.65, 7.1, 0.31], [9.86, 9.6, 8.3, 0.24], [9.62, 9.6, 9.2, 0.25]], [[9.66, 9.6, 9.1, 0.2], [9.86, 9.62, 9.95, 0.155], [9.94, 9.64, 11.0, 0.13], [10.2, 9.66, 11.75, 0.11], [10.55, 9.7, 13.2, 0.1], [10.8, 9.7, 14.5, 0.08]], [[9.6, 9.6, 9.1, 0.19], [9.45, 9.55, 10.2, 0.135], [9.0, 9.5, 10.95, 0.12], [8.55, 9.4, 11.8, 0.1], [7.7, 9.2, 12.9, 0.09], [7.0, 9.1, 13.9, 0.08]], [[9.45, 9.55, 10.2, 0.11], [9.25, 9.75, 11.4, 0.09], [9.2, 9.9, 12.2, 0.08]]], heads: [[10.8, 9.7, 14.6, 1.25], [7.0, 9.1, 14.0, 1.3], [9.1, 9.9, 12.2, 1.0]], seed: 3 });
  bentPalm(m, f, { limbs: [[[11.2, 6.4, 6.9, 0.12], [11.25, 6.4, 8.7, 0.085], [11.45, 6.4, 10.3, 0.075], [11.5, 6.4, 11.0, 0.07]]], heads: [[11.5, 6.4, 11.1, 0.75]], seed: 7 });
  (m.level > 2 ? grow : growTall)(m, 'pentlehouse', true);
  // the big-leaved shrubs, leaf by leaf close to; loose mounds of the same size and green from further off, where each would cost 10,000 triangles and more
  if (m.level > 2) grow(m, 'pentlehousebig'); else for (const [i, [u, o, y, s]] of [[1.9, 27.9, 5.6, 1.5], [3.0, 27.3, 5.6, 1.15], [0.8, 28.5, 5.6, 1.5], [4.55, 18.6, 6.0, 1.15], [4.1, 17.4, 6.1, 1.35], [3.5, 19.2, 6.0, 1.5], [3.2, 16.4, 6.15, 1.6]].entries()) mound(u, o, y - 0.05, s * 0.5, s * 0.9, { looks: i < 3 ? HYDRANGEA : DEEP, size: 0.12, many: 300, loose: 1.6, seed: i + 71 }); if (m.level < 1) return;
  // the table on the lawn, its eight chairs and the parasol
  const Y = 7.1, hex = TEAK; slattedTable(m, f, 5.25, 7.55, 5.5, 6.4, Y, hex); for (const u of [5.85, 6.8]) { slattedChair(m, f, u, 6.85, Y - 0.03, Math.PI, hex); slattedChair(m, f, u, 5.05, Y, 0, hex); } for (const [u, o, t] of [[4.75, 5.95, -Math.PI / 2], [8.1, 6.5, Math.PI / 2 + 0.25], [7.75, 5.55, Math.PI / 2 - 0.3], [7.5, 4.95, 0.3]]) slattedChair(m, f, u, o, Y, t, hex); poleParasol(m, f, 6.08, 5.95, Y, { top: 3.15, r: 2.0, drop: 0.72, lip: 0.06, look: of('render', 0xf4f0e2), pole: of('boards', 0x9a6f48) });
  // the stone step across the way in
  for (let i = 0; i < 4; i++) block(m, f, 3.9 + i * 0.62, 3.9 + (i + 1) * 0.62 - 0.02, 25.78, 26.08, 5.5, 5.93, of('concrete', [0x77725f, 0x858069, 0x6c6956][i % 3]), { back: true, c: 0.03 });
  if (fine) for (let i = 0; i < 16; i++) proudBoulders(m, f, [[-3.4 + i * 1.03, 7.3, 0.55, 0.28, 0.16]], { o: 3.72, seed: 90 + i }); // stones along the bed's edge
}

export const PENTLE_HOUSE = { 257593951: built(house, garden) };
