// Raven's Cottage, Old Grimsby, Tresco: a granite farmhouse of three windows over two with a porch of great rough blocks, a lower wing at its left end and a taller one running back from it, both rendered cream behind.
// Read from P1343 and P1283 (the front), P1348 (the whole of the back, from above), P1315 and P1349 (from the sea and the north) and P1230, solved together with the laser survey (photo-tools/house).
// u runs along the front from its left end, o out from it, metres over mean sea.
// Judged: the porch's door, which must be on its hidden left side; the north side of the back wing; the wall of the yard behind beyond what P1283 and P1343 show.
import { Frame } from '../parts.js';
import { POINTING, lichen } from '../recipes.js';
import { timber } from '../kit.js';
import { built, gloss, hexes, of, outward } from '../kit/basics.js';
import { gabledBlock, gabledCross, post } from '../kit/walls.js';
import { laidStack } from '../kit/chimneys.js';
import { roundLamp, wallDish } from '../kit/fittings.js';
import { cantedParasol, openAirer, seat, slatSide, teakSet } from '../kit/furniture.js';
import { timberSteps, uprightBars } from '../kit/metal.js';
import { boulderLine, dryWall, standingStone, wallCore } from '../kit/yardwalls.js';
import { brickPaving, flatRing } from '../kit/ground.js';
import { aloe, forkedPalm, grow } from '../kit/planting.js';

const AT = [-737.317, -5757.177, 0.73503, -0.67803], L = 9.683, FOOT = 6.5, front = () => new Frame(...AT);
const WHITE = gloss(0xf1f0ec), CREAM = of('render', 0xd8d0c1), BLACK = gloss(0x24262a, 'black'), SILL = gloss(0xe9e7e1), SLATE = of('slate', 0x4d5254), LEDGE = of('slate', 0x5b6266), RED = of('concrete', 0xa04a30), CAP = of('concrete', 0x8f8463), FASCIA = gloss(0xe4e2dc), VERGE = of('slate', 0x565d62);
const STONE = { tones: hexes([0x8a7b67, 0x7d705d, 0x998b77, 0x6f6456, 0x927f62, 0xa59a88, 0x83766a, 0x968670]), look: of('coursed', 0x918270), mortar: POINTING.tan, high: [0.16, 0.34], long: [0.22, 0.74], split: 0.55, swell: 0.014, fill: true };
const PALE = { ...STONE, tones: hexes([0xa89a83, 0x9a8d77, 0xb5a892, 0x8f826d, 0xad9a78]), look: of('rubble', 0xa4957f), high: [0.16, 0.36], long: [0.22, 0.6], split: 0.7 }, GREAT = { ...STONE, tones: hexes([0x9a8974, 0x8b7c69, 0xa89a86, 0x7f7263, 0xa38e72]), high: [0.34, 0.62], long: [0.45, 1.05], split: 0.35, swell: 0.04, rag: 0.05 };
const LINTEL = of('concrete', 0x9f8c74), TILES = { slate: [0x545a5b, 0x5d6362, 0x4b5153, 0x666b68], growth: [0x7c7a5e, 0x86815f, 0x6f7059, 0x8b8a72], wide: 0.28, gauge: 0.2, vary: 0.11 };
const sash = (u0, u1, y0, y1, more) => ({ u0, u1, y0, y1, style: { split: [], grid: [2, 2] }, make: 'sash', paint: WHITE, frame: 0.08, deep: 0.11, sill: false, ledge: SILL, ajar: false, ...more });
const slim = (u0, u1, y0, y1, more) => ({ u0, u1, y0, y1, style: { split: [] }, make: 'casement', paint: WHITE, frame: 0.08, deep: 0.1, sill: false, ledge: SILL, ajar: false, ...more });
const base = (long, seed) => ({ foot: FOOT, cover: SLATE, crest: RED, fascia: FASCIA, spout: BLACK, seed, slates: { ...TILES, grown: lichen({ ridge: 0.2, all: 0.07, long, seed }) } });

function house(m) {
  const f = front(), fine = m.level > 1, hung = { look: VERGE, high: 0.2 }, dark = { ledge: LEDGE };
  gabledBlock(m, f, { ...base(L, 11), u0: 0, u1: L, ridge: [-2.491, 13.738], front: { o: 0, eave: [0.15, 11.859] }, back: { o: -7.76, eave: [-7.889, 9.965] }, over: [0.06, 0.06], barge: hung, walls: {
    front: { stone: STONE, block: LINTEL, holes: [[2.0, 2.85], [4.45, 5.3], [6.85, 7.73]].map(([a, b]) => sash(a, b, 10.53, 11.68)).concat([sash(1.98, 2.98, 7.92, 9.26), sash(6.86, 7.85, 7.92, 9.26)]), blocks: [[1.6, 3.05, 9.3, 9.67], [6.5, 8.1, 9.3, 9.7]] },
    back: { look: CREAM }, left: { look: CREAM, holes: [slim(-7.0, -6.55, 8.6, 9.25, dark)] }, right: { stone: STONE, holes: [slim(-4.35, -3.78, 7.85, 8.85), slim(-1.65, -1.0, 7.85, 8.85)] } } });
  gabledBlock(m, f, { ...base(8.3, 13), u0: -8.324, u1: 0.02, ridge: [-3.294, 11.638], front: { o: -0.302, eave: [-0.18, 9.371] }, back: { o: -6.011, eave: [-6.13, 9.524] }, over: [0.06, 0], barge: hung, walls: {
    front: { stone: PALE, block: LINTEL, holes: [sash(-5.4, -4.6, 8.0, 9.0), { ...slim(-2.55, -0.3, 7.5, 9.02), style: { split: [0.25, 0.5, 0.75] } }] }, back: { look: CREAM, holes: [slim(-4.25, -3.72, 7.3, 9.2, dark)] }, left: { look: CREAM, holes: [sash(-5.3, -4.58, 7.68, 9.2, dark)] } } });
  gabledCross(m, f, { ...base(9.4, 17), way: -1, mid: 4.558, half: 2.176, from: -3.8, to: -13.201, top: 12.829, eave: [2.3, 11.2], over: 0.06, barge: hung, walls: {
    low: { look: CREAM, holes: [sash(-11.55, -10.8, 9.95, 10.9, dark), sash(-11.7, -10.75, 7.85, 9.25, dark), { ...slim(-8.95, -8.1, 7.05, 9.25), style: 'door', leaf: 'glazed', frame: WHITE, ledge: null }] }, high: { look: CREAM }, end: { look: CREAM, holes: [{ ...slim(4.15, 4.95, 9.95, 11.72), style: 'door', leaf: 'glazed', frame: WHITE, ledge: null }] } } });
  { const w = f.across(4.558, 0, 1); m.skylight(w, { u0: 7.35, u1: 8.0, mid: 0, ridge: 12.829, o: -2.3, y: 11.2, from: 0.22, to: 0.68 }); } // in its slope to the yard
  // the stacks
  laidStack(m, f, { u0: -0.02, u1: 0.86, o0: -2.95, o1: -2.03, y0: 12.9, y1: 14.55 }, { stone: { ...PALE, tones: hexes([0x9c8c66, 0x8e8164, 0xa69a78, 0xa98c4c, 0x857a62]) } }, { look: CAP, high: 0.24, hip: 0.1, over: 0.1 }, [[0.3, -2.49, 'tall'], [0.62, -2.49, 'red']], of('render', 0xb98a5c), 21);
  laidStack(m, f, { u0: 8.84, u1: 9.7, o0: -2.95, o1: -2.03, y0: 12.9, y1: 14.55 }, { stone: PALE }, { look: of('concrete', 0x8a8270), high: 0.2, hip: 0.06, over: 0.1 }, [], RED, 23);
  laidStack(m, f, { u0: -8.34, u1: -7.62, o0: -3.72, o1: -2.87, y0: 10.9, y1: 12.42 }, { look: of('render', 0xe4e1d8) }, { look: of('render', 0xe4e1d8), high: 0.16, over: 0.08 }, [[-7.98, -3.29, 'red']], RED, 25);
  if (!fine) return;
  for (const [u, o, y0, y1] of [[9.5, 0, 7, 11.75], [5.74, 0, 7, 8.8], [3.72, 1.52, 7, 8.6], [-8.15, -0.302, 7, 9.3]]) m.pipe(f, u, o, y0, y1, BLACK);
  { const { g, s } = outward(f, 2.382, -1); m.pipe(g, s * -9.65, 0, 7.0, 11.15, BLACK); roundLamp(m, g, s * -9.35, 9.35); } m.pipe(f.back(0, 0), -0.3, 7.76, 7.0, 9.9, BLACK);
  { const { g, s } = outward(f, 0, -1); wallDish(m, g, s * -5.0, 0, 11.0, of('render', 0x83888c), 0.36, 0.3); }
}
function porch(m) { // great blocks, hardly any of them square
  const f = front(), fine = m.level > 1, o = 1.52, half = 1.0, mid = 4.605;
  gabledCross(m, f, { ...base(1.8, 31), way: 1, mid, half, from: -0.05, to: o, top: 9.72, eave: [1.26, 8.66], over: 0.16, barge: { look: WHITE, high: 0.2 }, walls: { low: { stone: GREAT, holes: [{ ...slim(0.35, 1.2, 7.05, 8.6), style: 'door', leaf: 'half', frame: WHITE, ledge: null }] }, high: { stone: GREAT }, end: { stone: GREAT, holes: [slim(4.5, 4.9, 8.28, 8.95, { ledge: null })] } } });
  if (fine) for (const s of [1, -1]) m.box(f, mid + s * 1.2 - 0.02, mid + s * 1.2 + 0.02, -0.02, 0.05, 8.7, 9.0, BLACK);
}
function behind(m) { // the stair from the upper door of the back wing to the deck on the bank, the yard of brick, the table under its parasol
  const f = front(), fine = m.level > 1, OAK = 0xa8977c, D = -14.35, Y = 9.9; brickPaving(m, f, 9.75, 14.6, -6.6, 0.45, 7.02); flatRing(m, f, [[-4.6, -12.0], [2.3, -12.0], [2.3, -7.8], [-0.1, -6.1], [-4.6, -6.1]], 7.06, of('concrete', 0x9c8f7c));
  m.box(f, 3.3, 6.0, D, -13.2, Y - 0.16, Y, of('boards', 0xa8977c), { back: true, under: true }); if (!fine) { cantedParasol(m, f, -1.4, -9.5, 7.06, { r: 1.55, cloth: [0x2c6a50, 0x24604a] }); return; }
  for (const u of [3.35, 5.9]) post(m, f, u, u + 0.1, D, D + 0.1, 7.2, Y + 1.05, OAK); const W = f.back(0, 0); timberSteps(m, W, [-4.7, -3.6], [-D + 1.25, 9.1], [-D, Y], { n: 5, tread: of('boards', 0xb3a287), side: of('boards', 0x9a8a71), rail: of('boards', 0xa8977c) });
  uprightBars(m, f, [[3.35, -13.25], [3.35, D]], Y, { high: 1.0, gap: 0.13, look: timber(f, OAK, 'y') }); uprightBars(m, f, [[4.9, D], [5.95, D], [5.95, -13.25]], Y, { high: 1.0, gap: 0.13, look: timber(f, OAK, 'y') });
  m.box(f, 2.6, 6.6, -19.0, D - 1.25, 8.95, 9.1, of('boards', 0xb5a084), { back: true });
  teakSet(m, f, -2.3, -0.5, -10.0, -9.0, 7.06, { side: 2, ends: true }); // its parasol is open and green
  cantedParasol(m, f, -1.4, -9.5, 7.06, { r: 1.55, cloth: [0x2c6a50, 0x24604a] });
  seat(m, f, 6.75, 0.42, 7.0, { wide: 1.45, wood: 0xa29884 });
  slatSide(m, f, 10.05, 11.1, -2.9, 7.1, 8.1, of('boards', 0xb7a282), 12); { const s = f.across(10.05, 0, -1), t = f.across(11.1, 0, 1); slatSide(m, s, -3.75, -2.9, 0, 7.1, 8.15, of('boards', 0xb09b7b), 12); slatSide(m, t, 2.9, 3.75, 0, 7.1, 8.15, of('boards', 0xb09b7b), 12); m.flat(f, [[9.98, -2.82, 8.14], [11.17, -2.82, 8.14], [11.17, -3.85, 8.32], [9.98, -3.85, 8.32]], [0, 0.2, 1], of('boards', 0xc0ad8d)); m.box(f, 10.1, 11.05, -3.7, -2.98, 7.02, 8.05, of('boards', 0x3a332b), { back: true }); }
  openAirer(m, f, -9.9, -2.6, 7.0, 8.55); for (const o of [-7.4, -6.9]) post(m, f, -9.85, -9.72, o, o + 0.12, 6.9, o < -7 ? 8.9 : 8.0, 0x9c9285);
}
function garden(m) { // the raised beds before it, held by small stones on end, the standing stone at their corner, the steps of sleepers, and the wall to the lane
  const f = front(), fine = m.level > 1, EARTH = of('concrete', 0x5a4a38);
  const wall = [[-12.5, 3.3, 6.95], [-10.7, 4.5, 6.75], [-6.5, 6.5, 6.55], [-2.7, 8.1, 6.4], [1.2, 9.6, 6.3], [3.4, 10.25, 6.28], [5.6, 10.6, 6.25], [7.2, 10.5, 6.25], [10.4, 10.9, 6.15], [14.5, 11.8, 6.1], [18, 12.3, 6.1]], right = [[6.15, 1.5, 6.98], [6.2, 4.35, 6.75], [8.2, 4.45, 6.72], [9.9, 4.5, 6.75]], left = [[0.3, 4.9, 6.9], [2.6, 5.0, 6.8], [4.7, 4.5, 6.75], [4.75, 2.0, 6.95]];
  flatRing(m, f, [[6.2, 0.9], [6.25, 4.3], [9.95, 4.4], [10.3, 1.0]], 6.82, EARTH); flatRing(m, f, [[0.2, 0.9], [0.3, 4.8], [4.7, 4.4], [4.7, 2.0], [3.5, 0.9]], 6.86, EARTH);
  wallCore(m, f, wall, 5.1, 6.3); for (const l of [right, left]) wallCore(m, f, l, 6.0, 6.8);
  if (!fine) { if (m.level > 0) for (let i = 1; i < wall.length; i++) { const [a, p, h] = wall[i - 1], [b, q, k] = wall[i]; m.flat(f, [[a, p + 0.14, 5.2], [b, q + 0.14, 5.2], [b, q + 0.14, k], [a, p + 0.14, h]], [0, 1, 0], STONE.look); } grow(m, 'ravens'); return; }
  boulderLine(m, f, wall, 5.2, 6.3, { size: 0.36, wide: 0.45, seed: 31, looks: ROCKS }); for (const [l, s] of [[right, 35], [left, 37]]) boulderLine(m, f, l, 6.1, 6.8, { size: 0.26, wide: 0.3, seed: s, looks: ROCKS });
  standingStone(m, f, 10.15, 4.6, 6.2, 1.05, 0.46, 3); for (let i = 0; i < 3; i++) m.box(f, 4.85, 6.05, 4.35 - i * 0.55, 4.9 - i * 0.55, 6.0, 6.42 + i * 0.19, timber(f, [0xb89c72, 0xa98e66, 0xbda47c][i], 'u'), { back: true });
  const bank = [[9.9, -6.6, 7.75], [13.0, -6.5, 7.8], [14.7, -5.2, 7.75], [14.9, -2.0, 7.6]]; wallCore(m, f, bank, 6.9, 7.7); dryWall(m, f, bank.map(([u, o, t]) => [u, o, 6.9, t]), 1, 41, 0.3);
  const low = [[-15, 0.6, 7.2], [-12.9, 1.4, 7.1], [-9.6, 3.3, 7.0], [-6.5, 5.0, 6.95], [-3.0, 6.3, 6.9]]; wallCore(m, f, low, 6.2, 7); boulderLine(m, f, low, 6.1, 7.0, { size: 0.34, seed: 43, looks: ROCKS }); grow(m, 'ravens');
}
function palms(m) { // the old cabbage palm by the left-hand bed, its two limbs full of heads and dry flower, the three at the right, and the great grey agave on the lawn
  const f = front(), P = (o) => forkedPalm(m, f, o);
  P({ at: [0.85, 2.96], foot: 6.8, fork: [0.84, 2.96, 9.3], heads: [[0.3, 2.96, 12.3, 1.3], [1.65, 2.9, 11.6, 1.3], [-0.25, 3.2, 11.3, 1.1], [1.0, 2.6, 11.7, 1.15], [2.15, 3.1, 10.7, 1.2], [0.5, 3.5, 10.7, 1.1], [1.5, 3.4, 10.3, 1.15]], plumes: [[1.2, 3.2, 11.1], [0.5, 2.7, 11.0], [1.9, 3.3, 11.3], [0.2, 3.1, 10.5]] });
  P({ at: [10.15, 8.7], foot: 5.9, fork: [9.35, 8.7, 9.3], r: 0.075, heads: [[9.05, 8.7, 10.6, 1.35]] });
  P({ at: [10.4, 8.9], foot: 5.9, fork: [10.05, 8.8, 9.0], r: 0.075, heads: [[9.9, 8.8, 10.5, 1.25]] });
  P({ at: [10.75, 9.0], foot: 5.9, fork: [10.7, 9.0, 7.5], r: 0.12, heads: [[10.5, 8.8, 9.6, 1.2], [11.05, 9.1, 10.75, 1.35], [11.4, 8.9, 9.8, 1.2], [11.1, 9.3, 8.5, 1.1]], plumes: [[10.8, 9.0, 9.0], [11.1, 9.0, 9.3]] });
  aloe(m, f, 4.45, 6.6, 6.2, 1.65, { leaves: 26, slim: 0.85, droop: 0.22, tones: [0x7f958c, 0x72887f, 0x8ea298, 0x667c74], tip: 0x5c4a38 });
}
const ROCKS = [0xa3927a, 0x95856f, 0xb1a28b, 0x877865, 0xa68f73].map((h) => of('concrete', h));
export const RAVENS_COTTAGE = { 232633486: built(house, porch, behind, garden, palms) };
