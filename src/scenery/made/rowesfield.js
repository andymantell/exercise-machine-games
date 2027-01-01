// Rowesfield, Tresco: an old granite cottage by itself under the pines, two storeys in front and one behind, where its slates run on down over the kitchen, with a dormer and a sun pipe in them, a small porch of boulders, a lean-to and a slated store at the back.
// Read from P1288 (its front, from the air) and P1351, with the Tresco Estate's other pictures of it from the same flight (from the east, the south-west and behind), all solved together with the laser survey (photo-tools/house).
// u runs along the front from its west end, o out from it to the south. Metres over mean sea. The garden: rowesfieldgarden.js; what stands on the land there, and the ground: tools/scenery/own/rowesfield.json.
// Judged, not seen: the store's north and west walls (left without openings), the lean-to's north wall, and how deep the open bay beside it goes.
import { Frame } from '../parts.js';
import { lichen, slated } from '../recipes.js';
import { fitted } from '../hewn.js';
import { built, gloss, hexes, of, outward } from '../kit/basics.js';
import { laidStack, turnedPot } from '../kit/chimneys.js';
import { bentPipe, nameplate, wallDish } from '../kit/fittings.js';
import { capTiles, slateLichen, slatedDormer, sunPipe } from '../kit/roofs.js';
import { ivyCoat } from '../kit/planting.js';
import { gabledBlock, gabledCross, jambStones, leanBlock, lichenPatches } from '../kit/walls.js';
import { boxSash, halfDoor } from '../kit/windows.js';
import { yard } from './rowesfieldgarden.js';

export const ROWESFIELD = [-88.64, -4600.14, 0.9543, 0.2988];
const L = 9.75, O = -2.85, TOP = 17.21, EAVE = [0.13, 15.27], REAR = [-8.62, 13.15], D = -8.45, FOOT = 10;
const WHITE = gloss(0xeeefed), BLACK = gloss(0x24262a, 'black'), LEAD = of('concrete', 0x8b9093), CAP = of('concrete', 0xa9a292), SILL = of('ashlar', 0xb9b2a4), CLAY = of('render', 0xa9553f), DARKCLAY = of('render', 0x8c3f31), STEEL = gloss(0xb9bec0, 'grey', 160);
const MORTAR = of('concrete', 0xa8988a), ROSY = hexes([0xab9a86, 0xb5a391, 0x9f8e7c, 0xbcab99, 0xa8927f, 0x94887b, 0xb29a86]), PALE = hexes([0xc6bdb0, 0xd0c8bd, 0xbbb1a4, 0xd6cfc5, 0xc0b6a8]), BROWN = hexes([0x7b7062, 0x6f6558, 0x877b6c, 0x645b50, 0x807668]);
// Old squared rubble, nearly flush with its pointing; far: how it looks from further off.
const masonry = (tones, mortar, hex, more) => { const look = of('coursed', hex); return { look, block: of('ashlar', hex), stone: { tones, look, mortar, high: [0.18, 0.36], long: [0.25, 0.7], rag: 0.02, joint: 0.016, swell: 0, rough: 0.01, split: 0.3, vary: 0.16 }, hewn: { tones, mortar, high: [0.2, 0.38], long: [0.9, 2.1], slips: 0.4, joint: 0.02, pale: 0.3, cell: 0.12, fit: true, ...more } }; };
const FACE = masonry(ROSY, MORTAR, 0xaa9987), EAST = masonry(PALE, of('concrete', 0xc6bcae), 0xc6bcae), WEST = masonry(BROWN, of('concrete', 0x72665a), 0x7a6c5d, { pale: 0.1 }), BOULDERS = { ...FACE, hewn: { tones: hexes([0xa39888, 0x94897a, 0xafa494, 0x8b8173]), mortar: MORTAR, lay: fitted, size: [0.62, 0.42], big: 0.3, small: 0.2, joint: 0.022, pale: 0.25, cell: 0.1 } };
const COVER = of('slate', 0x7c8084), GREY = { slate: [0x83878a, 0x8c9092, 0x7a7e82, 0x959997, 0x868a8a], growth: [0x6d6a62, 0x77746a, 0x625f58], wide: 0.34, gauge: 0.25, thick: 0.024, vary: 0.14 }, PURPLE = { slate: [0x5f5c5d, 0x676465, 0x575455, 0x6e6a69, 0x625d5c], growth: [0x8f8a7c, 0xa07a3e, 0x77736a], wide: 0.27, gauge: 0.22, thick: 0.02, vary: 0.16 }, PALER = { slate: [0x8f8c88, 0x999691, 0x86837f, 0xa19d97], growth: [0x7d6a55, 0x77746c], wide: 0.3, gauge: 0.25, thick: 0.02, vary: 0.12 }, STORE = { slate: [0x3f434a, 0x474b52, 0x383c43], growth: [0x6a685f, 0x5b5c58], wide: 0.25, gauge: 0.18, thick: 0.02, vary: 0.14 };
const rear = (TOP - REAR[1]) / (O - REAR[0]), back = (o) => TOP - rear * (O - o), steep = (TOP - EAVE[1]) / (EAVE[0] - O), front = (o) => TOP - steep * (o - O);
const damp = (u, v) => Math.min(0.6, 0.04 + 0.5 * Math.max(0, (v - 2.0) / 1.3) * (0.5 + 0.5 * Math.sin(u * 1.3 + 0.6))); // the front slates are darker towards the gutter
const sash = (a, b, c, d, more) => boxSash(a, b, c, d, 2, { paint: WHITE, frame: 0.07, deep: 0.1, ...more });
const UP = [[1.8, 2.7], [4.25, 5.15], [6.75, 7.65]].map(([a, b]) => sash(a, b, 13.94, 15.12)), DOWN = [sash(1.9, 2.8, 11.2, 12.5), sash(6.75, 7.75, 11.2, 12.5)];
const SIDE = [sash(-1.47, -0.82, 11.25, 12.47), sash(-4.55, -3.93, 11.05, 12.22), sash(-7.5, -6.2, 11.12, 12.45, { style: { split: [0.5], grid: [2, 4] } })];

function house(m) {
  const f = new Frame(...ROWESFIELD), near = m.level > 2, fine = m.level > 1, holes = [...UP, ...DOWN], door = { u0: -6.1, u1: -5.15, y0: 10.15, y1: 11.72, style: 'door', leaf: 'boards', straps: false, paint: of('boards', 0x2b2724), frame: of('boards', 0x2b2724), deep: 0.3, sill: false }, low = { u0: 2.05, u1: 2.75, y0: 12.0, y1: 12.85, style: 'pair', make: 'casement', paint: WHITE, frame: 0.06, deep: 0.1, ajar: false };
  gabledBlock(m, f, { u0: 0, u1: L, ridge: [O, TOP], front: { o: 0, eave: EAVE }, back: { o: D, eave: REAR }, foot: FOOT, cover: COVER, over: [0.07, 0.07], barge: { look: of('slate', 0x565b60), high: 0.12 }, spout: BLACK, seed: 9,
    slates: { ...GREY, grown: damp, back: { ...PURPLE, grown: lichen({ ridge: 0.2, all: 0.07, left: 0.3, long: L, seed: 8 }) } }, walls: {
      front: { ...FACE, holes, blocks: jambStones(holes, { long: [0.5, 0.3], high: 0.34, over: 0, keep: [0, L] }).concat([[1.55, 3.1, 12.56, 12.9], [6.45, 8.05, 12.56, 12.92]]) },
      back: { ...WEST, holes: [low] }, left: { ...WEST, holes: [door] }, right: { ...EAST, holes: SIDE, blocks: jambStones(SIDE, { long: [0.42, 0.26], high: 0.34, over: 0.28 }) } } });
  capTiles(m, f, [0.78, O, TOP - 0.04], [9.05, O, TOP - 0.04], { r: 0.1, long: 0.42, tones: [0xb0604a, 0xa85943, 0xb86a50, 0xa2533f], grown: [0xa9745a, 0x9b7a62], much: 0.15, seed: 4 });
  // the two stacks, flush with the gables, each under a thick cap that leans in to its pot
  for (const [a, b, w, seed] of [[0.03, 0.78, { ...FACE, stone: { ...FACE.stone, tones: hexes([0x8d8577, 0x9a9182, 0x7f786b]) } }, 21], [9.02, 9.72, EAST, 27]]) {
    laidStack(m, f, { u0: a, u1: b, o0: O - 0.6, o1: O + 0.6, y0: 16.4, y1: 17.93 }, w, { look: CAP, high: 0.3, hip: 0.19, over: 0.09 }, [], CLAY, seed);
    if (fine) m.box(f, a - 0.03, b + 0.03, O - 0.66, O + 0.66, 16.6, 16.98, LEAD, { back: true });
  }
  turnedPot(m, f, 0.45, O, [[0.15, 18.2], [0.13, 18.46], [0.14, 18.48], [0.05, 18.48]], CLAY); turnedPot(m, f, 0.45, O, [[0.09, 18.45], [0.09, 18.6], [0.17, 18.61], [0.17, 18.64], [0.02, 18.7]], BLACK);
  turnedPot(m, f, 9.38, O - 0.15, [[0.14, 18.2], [0.12, 18.42], [0.15, 18.43], [0.15, 18.46], [0.115, 18.47], [0.115, 18.53], [0.15, 18.54], [0.15, 18.6], [0.1, 18.6], [0.09, 18.5]], DARKCLAY);
  // the dormer and the sun pipe in the rear slope
  slatedDormer(m, f.back(0, 0), { mid: -5.02, half: 0.48, face: 5.72, back: 3.5, foot: 14.95, eave: 16.25, top: 16.72, clad: WHITE, cheeks: of('slate', 0x3d4044), win: { half: 0.38, y0: 15.3, y1: 16.2, more: { style: { split: [0.5], grid: [1, 2] }, make: 'casement', frame: 0.06, ajar: false } }, slates: { ...PURPLE, slate: [0x6c6a6c, 0x757375, 0x636163], grown: lichen({ ridge: 0.1, all: 0.05, seed: 3 }) }, board: WHITE, ridge: CLAY, lip: 0.1, over: 0.09, seed: 37 });
  sunPipe(m, f, 3.4, -6.72, back(-6.72), { r: 0.27, slope: rear, way: -1 });
  // the porch of a few great boulders; its door is in the west side
  gabledCross(m, f, { way: 1, mid: 4.5, half: 0.88, from: 0, to: 1.42, top: 13.07, eave: [1.02, 12.12], foot: FOOT, cover: of('slate', 0x6a625b), slates: { ...PURPLE, slate: [0x6d655e, 0x766d65, 0x625b55], grown: () => 0.12 }, crest: of('concrete', 0x8b8780), barge: { look: WHITE, high: 0.17 }, over: 0.15, spout: BLACK, seed: 33, walls: { low: { ...BOULDERS, holes: [halfDoor(0.3, 1.12, 10.5, 12.13, WHITE)] }, high: BOULDERS, end: BOULDERS } });
  // behind: the lean-to, its slates paler, an open bay at its west end, and the slated store beyond
  leanBlock(m, f, { u0: 4.15, u1: L, o0: D, o1: -10.95, top: [-8.55, 12.98], foot: [-11.12, 11.78], base: FOOT, slates: PALER, grown: lichen({ ridge: 0.02, all: 0.06, long: 6, seed: 3 }), spout: BLACK, seed: 15, over: [0.62, 0.07], walls: { left: { look: of('render', 0xcfcabf) }, right: { look: of('render', 0xcdc2b3), holes: [sash(-10.5, -9.75, 10.72, 11.86)] }, long: { look: of('render', 0xc4beb2) } } });
  const mm = m.level < 1 ? 0.25 : 0.1; for (const o of [-8.72, -10.9]) m.box(f, 3.58, 3.58 + mm, o - mm / 2, o + mm / 2, FOOT, 12.98 + (o + 8.55) * 0.467 - 0.1, WHITE, { back: true });
  gabledBlock(m, f, { u0: 3.6, u1: 8.95, ridge: [-14.45, 13.92], front: { o: -12.85, eave: [-12.7, 12.5] }, back: { o: -16.1, eave: [-16.25, 12.5] }, foot: FOOT + 0.5, cover: of('slate', 0x41454c), slates: { ...STORE, grown: lichen({ ridge: 0.1, all: 0.12, long: 5, seed: 6 }) }, crest: of('slate', 0x3b3a3c), over: [0.1, 0.1], barge: { look: of('boards', 0x4b4742), high: 0.16 }, spout: BLACK, seed: 41, walls: { front: { look: of('render', 0xdfe2e3) }, back: { look: of('render', 0xd2d4d3) }, left: { look: of('render', 0xd6d8d7) }, right: { look: of('render', 0xb9bcbb) } } });
  if (!fine) return;
  for (const [a, b, y] of [[1.62, 2.82, 13.9], [4.12, 5.27, 13.9], [6.57, 7.82, 13.9]]) m.box(f, a, b, -0.06, 0.13, y - 0.15, y, SILL, { under: true }); for (const [a, b] of [[1.85, 2.85], [6.7, 7.8]]) m.box(f, a, b, -0.06, 0.05, 11.1, 11.19, SILL, { under: true });
  m.box(f, 0, L, 0, 0.03, 15.02, 15.12, of('boards', 0x3b352f), { under: true }); m.pipe(f, 9.5, 0, 10.2, 15.1, BLACK); m.box(f, 9.16, 9.32, 0, 0.12, 14.86, 15.04, WHITE, { under: true }); m.box(f, 3.0, 3.62, 0.25, 1.2, 10.2, 10.47, SILL, { under: true });
  m.box(f, 3.7, L + 0.05, -8.75, D, 12.86, 13.0, CAP);
  const { g, s } = outward(f, L, 1), e = (o) => s * o, span = (a, b) => [Math.min(e(a), e(b)), Math.max(e(a), e(b))];
  wallDish(m, g, e(-3.75), 0.05, 12.62, gloss(0xe4e5e3), 0.42, 0.9 * s); bentPipe(m, g, [[e(-5.75), 0.06, 13.5], [e(-5.75), 0.06, 10.3]], BLACK, 0.04); bentPipe(m, g, [[e(-5.9), 0.08, 10.42], [e(-9.2), 0.08, 10.36]], WHITE, 0.045);
  { const w = outward(f, 0, -1), c = w.s * -7.47; nameplate(m, w.g, c - 0.32, c + 0.32, 12.0, 12.22, [['rowesfield', 12.07, 0.5]], 0.08); }
  for (const [a, b, y0, y1, k, seed] of [[-3.6, -2.3, 10.2, 16.4, 2.2, 3], [-2.5, -1.65, 10.2, 13.9, 1.3, 5], [-9.2, -8.1, 10.3, 13.1, 1.6, 7]]) { const [u0, u1] = span(a, b), c = (u0 + u1) / 2, w = (u1 - u0) / 2; ivyCoat(m, g, { u0, u1, y0, y1, o: 0, spread: (u, y) => k * (1 - ((u - c - 0.12 * Math.sin(y * 1.9 + seed)) / (w * (1.05 - (0.5 * (y - y0)) / (y1 - y0)))) ** 2), deep: 0.16, leaves: 150, size: 0.11, looks: [0x7fa02c, 0x8fb336, 0x6d8f2a, 0x9abb45].map((h) => of('render', h)), seed }); }
  if (!near) return;
  slateLichen(m, f, { u0: 0, u1: L, top: [O, TOP], foot: REAR, many: 26, thick: () => 0.55, size: [0.02, 0.09], seed: 5 }); slateLichen(m, f, { u0: 0, u1: 5, top: [O, TOP], foot: REAR, many: 7, thick: (t) => 1 - t * 0.5, size: [0.05, 0.16], tones: [0xb07a2c, 0xa8792f, 0xbf8a3c], seed: 7 });
  lichenPatches(m, f, { u0: 0.1, u1: L - 0.1, o: 0.004, y0: 10.6, y1: 15, n: 260, rag: 0.75, size: [0.015, 0.1], tones: [0xcdc8bf, 0xd8d4cb, 0xbdb7ac].map((h) => of('render', h)), seed: 5, holes: [...holes, { u0: 3.4, u1: 5.6, y0: 10, y1: 13.2 }] });
  // rust run down the front slates, the vent by the ridge with its dark patch, and one slate newer than the rest
  const patch = (u0, u1, a, b, slate, seed) => slated(m, f, { left: () => u0, right: () => u1, top: [a, front(a) + 0.006], foot: [b, front(b) + 0.006], ...GREY, slate, grown: () => 0, seed, backed: false });
  for (const [u, a, b] of [[2.42, -2.0, -0.9], [3.8, -1.75, -0.35], [6.72, -2.6, -1.5]]) patch(u - 0.13, u + 0.13, a, b, [0x9c8c7a, 0x94908a, 0xa08a72, 0x8f908e], 50 + u);
  patch(4.5, 5.1, -2.5, -2.0, [0x5d6063, 0x55585c, 0x66696b], 61); patch(4.3, 4.64, -2.2, -1.85, [0x66696b, 0x717476], 63); m.box(f, 4.68, 4.88, -2.25, -2.1, front(-2.2), front(-2.2) + 0.1, BLACK, { back: true });
}

export const ROWESFIELD_HOUSE = { 232626305: built(house, yard) };
