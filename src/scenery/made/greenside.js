// Greenside, by the lane at Old Grimsby, Tresco, and the small shop and cafe joined to its left: cream render with blue sashes under slates, a bay with a slated hood, and the lower front with its boxed bay under brown tiles.
// Read from P1294 and P40, with P1249 for the roofs from behind, solved together with the laser survey (photo-tools/house). u runs along Greenside's front, o out from it to the lane. Metres over mean sea.
// Judged, not seen: both backs (the survey gives their roofs), what the shop's sign board says (half of it is hidden), the cafe's left end.
import { brickStack } from '../kit.js';
import { Frame } from '../parts.js';
import { lichen } from '../recipes.js';
import { built, gloss, of } from '../kit/basics.js';
import { gabled } from '../kit/bodies.js';
import { plainPot } from '../kit/chimneys.js';
import { meterBox, nameplate } from '../kit/fittings.js';
import { wallFlank } from '../kit/walls.js';
import { halfDoor, hoodedBay, hungSash, lightPane } from '../kit/windows.js';
import { greensideGarden } from './schoolgreengarden.js';

export const GREENSIDE = [-702.22, -5544.51, 0.6551, -0.7555];
const FOOT = 2.5, L = 11.53, O = -2.26, BLUE = gloss(0x8db4cc), BLACK = gloss(0x24262a, 'black'), PIPE = gloss(0xe6e0d2), SILL = of('slate', 0x6b6a68);
const CREAM = { look: of('render', 0xd6cdbb) }, WARM = { look: of('render', 0xd9cdb6) };
const COVER = of('slate', 0x4d555d), SLATE = { slate: [0x474f58, 0x525a62, 0x3f4750, 0x5b6268], growth: [0x8a7a4a, 0x97834c, 0x7d7353, 0xa08a4e], wide: 0.25, gauge: 0.16, vary: 0.16 };
const BRICKS = [0x9a4f3c, 0x8c4636, 0xa65a44, 0x7f4134].map((h) => of('concrete', h));
const BROWN = of('concrete', 0x5a5047), TILE = { slate: [0x554b43, 0x5b5149, 0x4f4740, 0x5f554b], growth: [0xa86f2c, 0x94692f, 0xb07c38, 0x7d6a42], wide: 0.3, gauge: 0.22, vary: 0.1 };
const blue = (a, b, c, d, more) => hungSash(a, b, c, d, BLUE, { frame: 0.085, ledge: SILL, deep: 0.16, ...more });

function greenside(m) {
  const f = new Frame(...GREENSIDE), fine = m.level > 1;
  gabled(m, f, { u0: 0, u1: L, ridge: [O, 8.91], front: { o: 0, eave: [0.17, 6.64] }, back: { o: -8.1, eave: [-8.3, 5.1] }, foot: FOOT, cover: COVER, slates: { ...SLATE, grown: lichen({ ridge: 0.3, all: 0.05, long: L, seed: 3 }) }, crest: of('concrete', 0x9b6a48), over: [0.12, 0.14], barge: { look: of('slate', 0x5b6268), high: 0.2 }, fascia: BLUE, seed: 11, walls: {
    front: { ...CREAM, holes: [blue(3.12, 3.97, 5.43, 6.56), blue(5.75, 6.52, 5.5, 6.56), blue(8.05, 8.87, 5.5, 6.56), halfDoor(5.62, 6.52, 2.98, 4.86, BLUE, { leaf: 'twin' }), lightPane(8.05, 9.0, 3.75, 4.68, BLUE, { style: { split: [0.5] }, ledge: SILL })] },
    back: { ...CREAM, holes: [lightPane(1.5, 2.6, 3.9, 4.8, BLUE, { style: { split: [0.5] } }), halfDoor(5, 5.9, 3, 4.85, BLUE), lightPane(7.6, 8.9, 3.9, 4.8, BLUE, { style: { split: [0.5] } })] }, left: { ...CREAM, foot: 4.9 }, right: { ...CREAM } } });
  hoodedBay(m, f, { u0: 2.42, u1: 4.1, deep: 0.62, splay: 0.28, foot: FOOT, y0: 3.55, y1: 4.72, lights: 3, roof: [5.37, 0.62, 0.14], paint: gloss(0xe3e6e4), wall: CREAM.look, cover: COVER, slates: { ...SLATE, wide: 0.24, gauge: 0.15, grown: lichen({ ridge: 0, left: 0.3, right: 0.3, all: 0.02, long: 2.4, seed: 2 }) }, hips: of('concrete', 0xa8682c), seed: 7 });
  if (m.level > 1) brickStack(m, f, { u: 0.88, o: O, y0: 8.55, y1: 9.4, w: 0.62, l: 0.48, bricks: BRICKS, mortar: of('concrete', 0x8f7d70), pots: 0, seed: 5 }); else m.box(f, 0.57, 1.19, O - 0.24, O + 0.24, 8.5, 9.42, of('concrete', 0x8f4a38));
  if (!fine) return; plainPot(m, f, 0.88, O, 9.5, { high: 0.26, look: of('concrete', 0x96503c) });
  nameplate(m, f, 5.03, 5.52, 4.24, 4.37, [['greenside', 4.278, 0.4]], 0.052); meterBox(m, f, 4.98, 5.45, 3.62, 4.02);
  for (const [a, b] of [[FOOT + 0.5, 4.3], [4.3, 7.1]]) m.mesh.bar(f.at(4.84, 0.09, a), f.at(4.84, a > 4 ? 0.2 : 0.09, b), 0.06, PIPE, m.level > 2 ? 10 : 6); m.mesh.bar(f.at(5.02, 0.06, 4.6), f.at(5.02, 0.06, 5.25), 0.03, PIPE, 6); // the soil pipe, out through the eaves
  m.pipe(f, 7.14, 0.02, FOOT + 0.5, 6.55, BLACK); m.box(f, 6.95, 7.45, 0, 0.3, 2.9, 3.14, of('concrete', 0x8f5a44), { back: true }); m.mesh.bar(f.at(4.32, 0.02, 5.3), f.at(4.32, 0.02, 6.6), 0.012, PIPE, 4);
  for (const [u, w, r] of [[0.75, 0.1, 1.5], [1.0, 0.12, 1.9]]) m.flat(f, [[u - w, O + 0.3, 8.66], [u + w, O + 0.3, 8.66], [u + w * 0.5, O + 0.3 + r * 0.6, 8.66 - r * 0.6 * 0.934], [u - w * 0.5, O + 0.3 + r * 0.6, 8.66 - r * 0.6 * 0.934]], [0, 1, 1.07], of('slate', 0x8a969d)); // lime washed down from the stack
}

function shop(m) {
  const f = new Frame(...GREENSIDE), tiles = { ...TILE, grown: lichen({ ridge: 0.5, all: 0.03, long: 6.6, seed: 8 }) };
  gabled(m, f, { u0: -6.6, u1: 0, ridge: [O, 7.54], front: { o: 0, eave: [0.18, 5.34] }, back: { o: -7.5, eave: [-7.65, 5.35] }, foot: FOOT, cover: BROWN, slates: tiles, crest: of('concrete', 0x8b6a45), over: [0.1, 0], barge: { look: of('boards', 0x6b6257), high: 0.16 }, seed: 31, walls: {
    front: { ...WARM, holes: [halfDoor(-1.32, -0.3, 2.95, 4.82, BLUE, { leaf: 'glazed', plain: true, panes: [3, 4] }), lightPane(-1.68, -1.32, 2.98, 4.82, BLUE, { style: { split: [], grid: [1, 4] } }), lightPane(-0.3, 0.0, 2.98, 4.82, BLUE, { style: { split: [], grid: [1, 4] } })].sort((a, b) => a.u0 - b.u0) },
    back: { ...WARM, holes: [lightPane(-5.4, -4.2, 3.9, 4.9, BLUE, { style: { split: [0.5] } })] }, left: { ...WARM } } });
  hoodedBay(m, f, { u0: -5.95, u1: -3.15, deep: 0.9, splay: 0.02, foot: FOOT, y0: 3.3, y1: 4.72, lights: 2, split: [0.28, 0.72], roof: [5.3, 0.55, 0.16], paint: BLUE, wall: WARM.look, cover: BROWN, slates: { ...tiles, gauge: 0.2 }, hips: of('concrete', 0x77654f), shut: [true, false], seed: 17 });
  // the low part behind
  for (const [u, way] of [[-3.0, -1], [-0.1, 1]]) wallFlank(m, f, u, way, { o0: -12.7, o1: -7.4, y0: FOOT, top: 4.9, ...WARM });
  const B = f.back(0, 0); m.wall(B, { u0: 0.1, u1: 3.0, o: 12.7, y0: FOOT, top: [[0.1, 4.9], [3.0, 4.9]], look: WARM.look, holes: [lightPane(1, 2, 3.8, 4.5, BLUE)] }); m.flat(f, [[-3.15, -12.85, 4.95], [0.05, -12.85, 4.95], [0.05, -7.3, 4.95], [-3.15, -7.3, 4.95]], [0, 0, 1], of('concrete', 0x77736b)); m.box(f, -3.15, 0.05, -12.85, -12.7, 4.78, 4.95, of('boards', 0x6b6257), { back: true, under: true });
  if (m.level < 2) return; m.box(f, -1.35, -0.28, 0.0, 0.05, 5.0, 5.27, of('boards', 0xb98f5a), { under: true }); m.mesh.bar(f.at(-6.25, 0.0, 4.55), f.at(-6.25, 0.28, 4.55), 0.02, BLACK, 6);
}

export const GREENSIDE_HOUSE = { 232619406: built(greenside, greensideGarden), 493871124: built(shop) };
