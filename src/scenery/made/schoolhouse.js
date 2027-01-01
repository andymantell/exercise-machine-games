// School House and Green with their two stores, by the school green at Old Grimsby, Tresco. School House: squared granite under old slates, and a lower rubble end under newer ones whose back roof runs down beside the taller house.
// Green: a small granite cottage across its yard, under big brown slates, with a stone porch. Read from P1296, P1354, P1249, P1250, P1335 and P40, solved together with the laser survey (photo-tools/house).
// u runs along each front, o out from it. Metres over mean sea. Judged, not seen: School House's left gable, the lower part of its back wall behind the stores, Green's back wall and the rooms.
import { block, corrugated } from '../kit.js';
import { Frame } from '../parts.js';
import { POINTING, lichen, slated } from '../recipes.js';
import { built, gloss, hexes, of } from '../kit/basics.js';
import { laidStack } from '../kit/chimneys.js';
import { wallDish } from '../kit/fittings.js';
import { slatePitch } from '../kit/roofs.js';
import { gabledBlock, gabledCross, laidWall, wallFlank, wallRear } from '../kit/walls.js';
import { halfDoor, hungSash, lightPane } from '../kit/windows.js';
import { greenGarden, schoolYard } from './schoolgreengarden.js';

export const SCHOOL = [-698.77, -5532.77, 0.7289, 0.6847], GREEN = [-687.70, -5534.71, 0.6999, -0.7142];
const FOOT = 2.5, J = 9.115, END = 16.9, O = -2.21, BACK = -4.48, CUT = 11.09;
const BLUE = gloss(0x8fb6cf), BLACK = gloss(0x24262a, 'black'), WHITE = gloss(0xefeeea), STONE_SILL = of('concrete', 0xa69a86), SLATE_SILL = of('slate', 0x6c7378), BEAM = of('concrete', 0xa08c78);
const SQUARED = { tones: hexes([0x8b8072, 0x7c7265, 0x978b7b, 0x847a6e, 0x8e8170, 0x9b9182, 0x776e62]), look: of('coursed', 0x877c6e), mortar: POINTING.tan, high: [0.17, 0.38], long: [0.24, 0.85], split: 0.3, rag: 0.03, joint: 0.006, swell: 0.01, rough: 0.008, vary: 0.24 };
const RUBBLE = { tones: hexes([0x9c8e7b, 0x8f8270, 0x8a7e6e, 0xaa9e8c, 0x978271, 0x80776a, 0xb5ac9d, 0x8c7664]), look: of('coursed', 0x93866f), mortar: POINTING.tan, high: [0.1, 0.32], long: [0.14, 0.52], split: 0.3, rag: 0.04, joint: 0.006, swell: 0.012, rough: 0.008, vary: 0.26 };
const PALE_STONE = { tones: hexes([0x978c7b, 0x8a8071, 0xa39886, 0x82796e, 0x9a8b75, 0xa9a091, 0x7e7568]), look: of('coursed', 0x928776), mortar: POINTING.tan, high: [0.2, 0.42], long: [0.26, 0.9], split: 0.3, rag: 0.025, joint: 0.006, swell: 0.008, rough: 0.008, vary: 0.22 };
const DASH = { look: of('render', 0xb9ab94) }, CEMENT = { look: of('render', 0xa9a091) };
const OLD_COVER = of('slate', 0x4d4c4a), OLD_SLATE = { slate: [0x4b4b4b, 0x555451, 0x434445, 0x5e5b55], growth: [0x8d8b80, 0x9b988a, 0x7d7a6e, 0xa29a86], wide: 0.22, gauge: 0.15, vary: 0.24 };
const NEW_COVER = of('slate', 0x56626a), NEW_SLATE = { slate: [0x545f66, 0x59646b, 0x4f5a61, 0x5e686e], growth: [0x9a7a34, 0xa8843a, 0x8a7440, 0xb08a3c], wide: 0.25, gauge: 0.16, vary: 0.1 };
const BROWN_COVER = of('slate', 0x554c43), BROWN = { slate: [0x4e4740, 0x544c45, 0x48413b, 0x5a5149], growth: [0x8a7038, 0x95793c, 0x7c6a42, 0x857a5c], wide: 0.34, gauge: 0.22, vary: 0.08 };
const RED_CREST = of('concrete', 0xa35a3e), DARK_CREST = of('concrete', 0x4a4643), BARE = { look: of('render', 0xa0988a), growth: [0xa39a86, 0x8d8678, 0xa8925a] }, GOLDEN = { look: of('render', 0xa3853f), growth: [0xb98a2c, 0xa8802f, 0xc49a3a, 0x9c8648] }, GOLD = (side) => (side === 'back' || side === 'right' ? GOLDEN : BARE), GREY = { look: of('render', 0x928a7c), growth: [0xa39a86, 0x837c6e, 0x9a8a5c] };
const POT = of('concrete', 0x9a4a34), CREAM_POT = of('concrete', 0xb9a888), SLAB = of('render', 0xa9a08f), GOLDSLAB = of('concrete', 0x9c8442);
const blue = (a, b, c, d, more) => hungSash(a, b, c, d, BLUE, { frame: 0.085, ledge: STONE_SILL, deep: 0.12, ...more }), casement = (a, b, c, d, split = [0.5]) => lightPane(a, b, c, d, BLUE, { style: { split }, ledge: SLATE_SILL, deep: 0.08 }), white = (a, b, c, d, more) => hungSash(a, b, c, d, WHITE, { style: { split: [], grid: [2, 4] }, ledge: null, deep: 0.1, frame: 0.1, ...more });

function school(m) {
  const f = new Frame(...SCHOOL), near = m.level > 2;
  gabledBlock(m, f, { u0: 0, u1: J, ridge: [O, 9.49], front: { o: 0, eave: [0.13, 7.5] }, back: { o: -7.85, eave: [-8.0, 5.6] }, foot: FOOT, cover: OLD_COVER, slates: { ...OLD_SLATE, grown: lichen({ ridge: 0.3, all: 0.2, long: 9, seed: 4 }) }, crest: DARK_CREST, over: [0.1, 0.06], barge: { look: BLACK, high: 0.15 }, fascia: of('render', 0xd8d8d4), seed: 11, walls: {
    front: { stone: SQUARED, block: BEAM, holes: [blue(1.83, 2.65, 6.1, 7.25), blue(4.1, 4.93, 6.1, 7.25), blue(6.27, 7.1, 6.1, 7.25), blue(2.2, 3.05, 4.1, 5.15), halfDoor(4.3, 5.0, 3.1, 5.18, BLUE, { leaf: 'glazed', plain: true }), blue(6.4, 7.22, 4.05, 5.15)], blocks: [[2.0, 3.25, 5.16, 5.46], [4.05, 5.15, 5.19, 5.46], [6.12, 7.42, 5.16, 5.5]] },
    back: { stone: RUBBLE, holes: [casement(6.6, 7.5, 4.15, 5.12), casement(2.3, 3.3, 4.15, 5.12)] }, left: { stone: SQUARED }, right: { ...CEMENT } } });
  wallFlank(m, f, J, 1, { o0: -0.42, o1: 0, y0: FOOT, top: 6.9, stone: SQUARED, seed: 5 });
  // the lower end: its front set back a forearm's length, its back roof running on down beside the taller house as far as CUT
  const low = { ridge: [O, 8.8], front: { o: -0.41, eave: [-0.28, 7.02] }, foot: FOOT, cover: NEW_COVER, crest: RED_CREST, barge: { look: BLACK, high: 0.16 }, fascia: of('render', 0xd8d8d4) }, top = { all: 0.03, long: END - J, seed: 7 };
  gabledBlock(m, f, { ...low, u0: CUT, u1: END, back: { o: BACK, eave: [-4.6, 7.42] }, slates: { ...NEW_SLATE, grown: lichen({ ridge: 0.35, right: 0.75, ...top }) }, over: [0, 0.1], seed: 23, walls: {
    back: { ...DASH, foot: 5.9, holes: [casement(12.4, 13.58, 6.18, 7.16)] }, right: { stone: RUBBLE, block: BEAM, holes: [lightPane(-3.68, -3.12, 6.47, 7.36, of('render', 0x7f959c), { ledge: null })], blocks: [[-3.85, -2.95, 7.37, 7.56]] } } });
  gabledBlock(m, f, { ...low, u0: J, u1: CUT, back: { o: -7.85, eave: [-8.0, 5.52] }, slates: { ...NEW_SLATE, grown: lichen({ ridge: 0.2, all: 0.02, long: 2, seed: 9 }) }, seed: 29, walls: {
    back: { ...DASH } } });
  laidWall(m, f, { u0: J, u1: END, o: -0.41, y0: FOOT, top: [[J, 7.08], [END, 7.08]] }, { stone: RUBBLE, block: BEAM, holes: [blue(10.53, 11.33, 6.06, 6.9, { ledge: SLATE_SILL }), blue(13.75, 14.58, 6.06, 6.9, { ledge: SLATE_SILL }), halfDoor(10.5, 11.4, 3.1, 5.22, BLUE, { leaf: 'boards' }), blue(12.88, 13.62, 3.98, 5.08, { ledge: SLATE_SILL }), blue(14.85, 15.7, 3.98, 5.08, { ledge: SLATE_SILL })], blocks: [[10.25, 11.7, 5.23, 5.5], [12.7, 13.85, 5.09, 5.34], [14.65, 15.95, 5.09, 5.36]] }, 1, 29);
  // the strip's rendered cheek, and the lean-to on the back of the lower end, closed by the gable's own stone
  wallFlank(m, f, CUT, 1, { o0: -7.95, o1: BACK, y0: FOOT, top: [[-7.95, 5.47], [BACK, 7.36]], ...DASH });
  slatePitch(m, f, { u0: CUT, u1: END - 0.1, top: [BACK - 0.02, 6.02], foot: [-5.46, 5.42], kind: NEW_SLATE, grown: lichen({ ridge: 0.3, all: 0.03, long: 6, seed: 2 }), seed: 31, spout: BLACK });
  wallRear(m, f, { u0: CUT, u1: END, o: -5.34, y0: FOOT, top: [[CUT, 5.34], [END, 5.34]], ...DASH, holes: [casement(14.6, 15.92, 4.3, 5.22), casement(12.3, 13.3, 4.3, 5.22)] });
  wallFlank(m, f, END, 1, { o0: -5.34, o1: BACK, y0: FOOT, top: [[-5.34, 5.34], [BACK, 5.95]], stone: RUBBLE, seed: 8 });
  laidStack(m, f, { u0: 0.08, u1: 0.78, o0: O - 0.4, o1: O + 0.36, y0: 9.0, y1: 10.1 }, GREY, { look: SLAB, high: 0.14, over: 0.07 }, [[0.45, O - 0.1, 'short']], CREAM_POT, 31);
  laidStack(m, f, { u0: 8.68, u1: 9.32, o0: O - 0.34, o1: O + 0.34, y0: 8.6, y1: 10.05 }, GOLD, { look: GOLDSLAB, high: 0.17, over: 0.08 }, [[9.0, O, 'red']], POT, 37); laidStack(m, f, { u0: 16.18, u1: 16.84, o0: O - 0.34, o1: O + 0.34, y0: 8.3, y1: 9.38 }, GOLD, { look: GOLDSLAB, high: 0.18, over: 0.12 }, [[16.52, O, 'red']], POT, 41);
  if (m.level < 1) return;
  m.skylight(f, { u0: 4.35, u1: 5.15, mid: O, ridge: 9.52, o: -8, y: 5.63, from: 0.27, to: 0.38 }); m.skylight(f, { u0: 9.35, u1: 10.05, mid: O, ridge: 8.83, o: -8, y: 5.55, from: 0.13, to: 0.24 });
  if (m.level < 2) return;
  m.pipe(f, 16.8, -0.39, FOOT + 0.5, 6.9, BLACK); m.pipe(f, 0.06, 0.02, FOOT + 0.5, 7.4, BLACK); const W = f.back(0, 0); m.pipe(W, -16.4, 4.5, 6.0, 7.3, BLACK); m.pipe(W, -16.4, 5.36, 3, 5.3, BLACK);
  { const [x, , z] = f.at(10.08, -0.3, 0); m.mesh.lathe({ x, z, sides: near ? 12 : 6, rings: [[0.02, 5.2], [0.13, 5.24], [0.15, 5.32], [0.1, 5.4], [0.01, 5.42]], ...BLACK }); }
  m.box(f, 16.92, 17.12, -1.45, -1.05, 3.7, 4.25, of('render', 0xe2e0d9), { back: true, under: true });
}

// The stores between the two: one of rubble under corrugated sheets and ivy, a small one under slates against its end.
function stores(m) {
  const f = new Frame(...SCHOOL), SHEET = of('concrete', 0x8f887c), low = { stone: RUBBLE }, slope = (o) => 5.96 + ((o + 8.25) / 3.25) * 0.76;
  if (m.level > 1) corrugated(m, f, { u0: 10.75, u1: 15.3, o0: -8.25, y0: 5.96, o1: -11.5, y1: 5.2 }, SHEET, { pitch: m.level > 2 ? 0.15 : 0.3, deep: 0.026 }); else m.flat(f, [[10.75, -8.25, 5.97], [15.3, -8.25, 5.97], [15.3, -11.5, 5.21], [10.75, -11.5, 5.21]], [0, -0.2, 1], SHEET);
  m.wall(f, { u0: 10.9, u1: 15.3, o: -8.35, y0: FOOT, top: [[10.9, 5.9], [15.3, 5.9]], look: RUBBLE.look }); wallRear(m, f, { u0: 10.9, u1: 15.3, o: -11.35, y0: FOOT, top: [[10.9, 5.1], [15.3, 5.1]], ...low, seed: 3, holes: [] });
  wallFlank(m, f, 10.9, -1, { o0: -11.35, o1: -8.35, y0: FOOT, top: [[-11.35, slope(-11.35) - 0.03], [-8.35, slope(-8.35) - 0.03]], ...low, seed: 4, holes: [{ u0: -10.7, u1: -9.8, y0: 3.05, y1: 5.0, style: 'door', leaf: 'boards', paint: gloss(0x7e97a6), sill: false, deep: 0.1 }] }); wallFlank(m, f, 15.3, 1, { o0: -11.35, o1: -8.35, y0: FOOT, top: [[-11.35, 5.4], [-10.2, 5.95], [-8.35, 6.05]], ...low, seed: 5 });
  const g = f.across(15.3, 0, 1); slatePitch(m, g, { u0: 7.05, u1: 9.45, top: [0.02, 5.78], foot: [1.95, 4.88], kind: { ...NEW_SLATE, slate: [0x66737a, 0x6e7a80, 0x5e6b73, 0x747f84] }, grown: lichen({ ridge: 0.3, all: 0.05, long: 3, seed: 6 }), seed: 51, trough: false, fascia: WHITE, high: 0.16 });
  m.wall(g, { u0: 7.15, u1: 9.35, o: 1.85, y0: FOOT, top: [[7.15, 4.85], [9.35, 4.85]], look: of('render', 0xb3a795) });
  const B = f.back(0, 0); m.wall(B, { u0: -17.15, u1: -15.3, o: 9.35, y0: FOOT, top: [[-17.15, 4.85], [-15.3, 5.7]], look: RUBBLE.look }); m.wall(f, { u0: 15.3, u1: 17.15, o: -7.15, y0: FOOT, top: [[15.3, 5.7], [17.15, 4.85]], look: of('render', 0xb3a795), holes: [{ u0: 15.8, u1: 16.6, y0: 3.05, y1: 4.9, style: 'door', leaf: 'boards', paint: gloss(0x8fb6cf), sill: false, deep: 0.08 }] });
}

function green(m) {
  const f = new Frame(...GREEN), L = 8.56, R = -2.23, near = m.level > 2;
  const slates = { ...BROWN, grown: lichen({ ridge: 0.3, left: 0.35, all: 0.04, long: L, seed: 13 }) };
  gabledBlock(m, f, { u0: 0, u1: L, ridge: [R, 8.63], front: { o: 0, eave: [0.26, 6.8] }, back: { o: -4.18, eave: [-4.44, 6.74] }, foot: FOOT, cover: BROWN_COVER, slates, crest: DARK_CREST, over: [0.06, 0.08], barge: { look: BLACK, high: 0.15 }, seed: 61, walls: {
    front: { stone: PALE_STONE, block: BEAM, holes: [white(1.6, 2.42, 5.84, 6.66), white(3.4, 4.08, 6.0, 6.66), white(5.72, 6.56, 5.84, 6.66), white(1.63, 2.47, 4.04, 5.06), white(5.63, 6.47, 4.04, 5.06)], blocks: [[1.35, 2.75, 5.08, 5.36], [5.4, 6.7, 5.08, 5.36]] },
    back: { stone: PALE_STONE, holes: [white(1.8, 2.6, 5.8, 6.6), white(5.8, 6.6, 5.8, 6.6), halfDoor(3.8, 4.65, 3.1, 5.05, WHITE), white(6.2, 7.0, 4.0, 5.0)] }, left: { stone: PALE_STONE }, right: { stone: { ...PALE_STONE, tones: hexes([0x8f887c, 0x857f74, 0x9c958a, 0x7b766c, 0x94897a, 0xa39c90]), look: of('coursed', 0x8c857a), high: [0.14, 0.36], long: [0.16, 0.6] } } } });
  if (near) slated(m, f, { left: () => 6.9, right: (v) => 7.9 + v * 0.35, top: [R + 0.05, 8.63], foot: [R + 0.78, 8.03], wide: 0.38, gauge: 0.27, slate: [0x35322f, 0x3b3835, 0x302e2c], growth: [0x3b3835], grown: () => 0, thick: 0.05, seed: 3 });
  laidStack(m, f, { u0: -0.02, u1: 0.5, o0: R - 0.3, o1: R + 0.3, y0: 8.3, y1: 9.3 }, { stone: { ...PALE_STONE, high: [0.5, 0.9], long: [0.5, 0.9], split: 0.3 } }, { look: of('concrete', 0x8f877b), high: 0.12, hip: 0.08, over: 0 }, [], POT, 71);
  laidStack(m, f, { u0: L - 0.58, u1: L + 0.02, o0: R - 0.33, o1: R + 0.33, y0: 8.2, y1: 9.2 }, { stone: { ...PALE_STONE, high: [0.1, 0.2], long: [0.14, 0.36] } }, { look: of('concrete', 0xa09682), high: 0.2, hip: 0.2, over: 0.02 }, [[L - 0.28, R, 'red']], POT, 73);
  // its porch: a blind front of stone under thick old slates, a white door standing open on the left
  gabledCross(m, f, { way: 1, mid: 3.68, half: 0.86, from: 0, to: 1.17, top: 5.72, eave: [1.0, 5.14], foot: FOOT, cover: of('slate', 0x56524a), slates: { slate: [0x57534c, 0x625d54, 0x4d4a44], growth: [0xa39c80, 0x8d8a66, 0xb0a890], grown: lichen({ ridge: 0.6, all: 0.5, long: 1.2, seed: 2 }), wide: 0.2, gauge: 0.15, thick: 0.045, vary: 0.4 }, crest: of('concrete', 0x8d8672), barge: { look: WHITE, high: 0.14 }, over: 0.07, seed: 81, walls: { low: { stone: PALE_STONE, holes: [{ u0: 0.16, u1: 0.98, y0: 3.12, y1: 5.0, style: 'door', leaf: 'farm', paint: WHITE, sill: false, deep: 0.08 }] }, high: { look: of('render', 0xdcd8cd), holes: [lightPane(0.3, 0.95, 4.1, 4.95, WHITE)] }, end: { stone: { ...PALE_STONE, seed: 9 } } } });
  if (m.level < 1) return; m.box(f, 4.78, 5.1, 0, 0.16, 3.62, 4.42, of('render', 0xe6e5df), { under: true }); wallDish(m, f, -0.05, -0.35, 6.25, of('render', 0xcfc9c2), 0.3, -0.5);
  if (m.level < 2) return;
  for (const h of [[1.5, 2.52, 5.84], [3.3, 4.18, 6.0], [5.62, 6.66, 5.84], [1.53, 2.57, 4.04], [5.53, 6.57, 4.04]]) block(m, f, h[0], h[1], -0.1, 0.09, h[2] - 0.08, h[2], WHITE, { back: true, c: 0.01 }); // their painted ledges
  for (const u of [4.85, 5.1]) m.mesh.bar(f.at(u, 0.025, 4.4), f.at(u, 0.025, 6.7), 0.014, BLACK, 4); m.pipe(f, L - 0.1, 0.02, FOOT + 0.5, 6.7, BLACK); for (const u of [2.74, 4.62]) m.pipe(f, u, 1.16, FOOT + 0.5, 5.1, BLACK);
  const [x, , z] = f.at(4.66, 1.28, 0); m.mesh.lathe({ x, z, sides: 6, rings: [[0.05, 4.55], [0.08, 4.58], [0.1, 4.8], [0.03, 4.9], [0.01, 4.92]], ...BLACK });
  block(m, f, 1.95, 2.65, 1.1, 1.55, 3.1, 3.55, of('boards', 0x7f776c), { back: true, c: 0.02 }); block(m, f, 1.92, 2.68, 1.07, 1.58, 3.55, 3.62, of('render', 0x8c9496), { back: true, c: 0.01 });
}

export const SCHOOL_HOUSE = { 232660650: built(school, stores, green, schoolYard, greenGarden) };
