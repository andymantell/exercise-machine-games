// The white terrace above New Grimsby, Tresco: three cottages in one long range under blue-grey slates, each with a gabled porch of brown granite, two white stacks, a slated lean-to on the east end and a low one all along behind.
// Read from P1212 (the front and the east end, at dusk), P95 (the back and the west end, from the air), P174, P160 and P91, all five solved together with the laser survey (photo-tools/house).
// W: u along the front from its west end, o out to the garden. Metres over mean sea. Hedges, trees and ground: tools/scenery/own/newgrimsbyhill.json.
// Judged, not seen: the front downstairs but for one window, the porches' doors and how far they stand out, the back below its small upper windows, the lean-tos' openings.
import { Frame } from '../parts.js';
import { lichen } from '../recipes.js';
import { built, gloss, hexes, of } from '../kit/basics.js';
import { laidStack } from '../kit/chimneys.js';
import { ovalLamp } from '../kit/fittings.js';
import { forkedPalm, leafMound } from '../kit/planting.js';
import { GREY_RUBBLE, gabledBlock, gabledCross, leanBlock } from '../kit/walls.js';
import { boxSash, halfDoor, lightPane } from '../kit/windows.js';

export const WHITE_TERRACE_FRAME = [-1154.338, -5389.406, 0.9906, 0.1367];
const FOOT = 9.3, A = -0.2, L = 20.68, R = -2.95, TOP = 16.78, BACK = -5.65, FLOOR = 10.1;
const LIME = { look: of('render', 0xe9ebec) }, BLACK = gloss(0x202326, 'black'), FRAMES = gloss(0xdfe4e6), GREEN = gloss(0x9fb8ae), LEDGE = of('concrete', 0xd9dbda), PALE = of('boards', 0xb9bcbb), CAP = of('render', 0xdcdcd8), LEAD = of('render', 0x9aa1a6), CREST = of('concrete', 0x95694b);
const COVER = of('slate', 0x4d5962), SLATES = { slate: [0x4b5861, 0x535f69, 0x44515a, 0x5a666f, 0x4f5b64], growth: [0x8b8f88, 0x979a90, 0x7f837c], wide: 0.25, gauge: 0.17, vary: 0.1, grown: lichen({ ridge: 0.3, all: 0.05, long: L, seed: 5 }) };
const BROWN = { ...GREY_RUBBLE, tones: hexes([0x8b7963, 0x7c6c58, 0x978570, 0x6f604f, 0x85735c, 0x9f8d78]), look: of('rubble', 0x867560) };
const sash = (u0, u1, y0, y1) => boxSash(u0, u1, y0, y1, 2, { paint: FRAMES, frame: 0.08, deep: 0.1, ledge: LEDGE });
const small = (u0, u1, y0, y1) => lightPane(u0, u1, y0, y1, GREEN, { frame: 0.06, deep: 0.1, ledge: LEDGE });
const UPS = [[0.65, 1.5], [4.95, 5.7], [7.85, 8.7], [12.1, 12.95], [14.6, 15.4], [18.75, 19.6]], PORCHES = [3.2, 10.3, 17.35];

function house(m) {
  const f = new Frame(...WHITE_TERRACE_FRAME), fine = m.level > 1, near = m.level > 2;
  gabledBlock(m, f, { u0: A, u1: L, ridge: [R, TOP], front: { o: 0, eave: [0.1, 14.68] }, back: { o: BACK, eave: [BACK - 0.12, 14.6] }, foot: FOOT, cover: COVER, slates: SLATES, crest: CREST, over: [0.06, 0.06], barge: { look: PALE, high: 0.12 }, fascia: BLACK, spout: BLACK, seed: 17, walls: {
    front: { ...LIME, holes: [...UPS.map(([a, b]) => sash(a, b, 13.2, 14.35)), ...[1, 3, 5].map((i) => sash(...UPS[i], 11.05, 12.15)), ...[0, 2, 4].map((i) => sash(...UPS[i], 11.05, 12.15))] },
    back: { ...LIME, holes: [3.3, 5.6, 8.1, 10.35].map((u) => small(u - 0.28, u + 0.28, 13.93, 14.45)).concat([small(12.25, 13.15, 13.8, 14.5), small(15.5, 16.3, 13.4, 14.45)]) },
    left: { ...LIME, holes: [small(-4.85, -4.15, 13.6, 14.4)] }, right: { ...LIME } } });
  for (const u of PORCHES) gabledCross(m, f, { way: 1, mid: u, half: 1.28, from: 0, to: 1.8, top: 13.3, eave: [1.45, 12.03], foot: FOOT, cover: COVER, slates: SLATES, crest: of('slate', 0x4c545d), barge: { look: PALE, high: 0.15 }, over: 0.12, seed: 20 + Math.round(u), walls: {
    low: { stone: BROWN, holes: [halfDoor(0.45, 1.3, FLOOR, 11.95, FRAMES)] }, high: { stone: BROWN }, end: { stone: BROWN, holes: [lightPane(u - 0.3, u + 0.3, 11.1, 11.75, FRAMES, { frame: 0.07, deep: 0.12, ledge: LEDGE })] } } });
  // the lean-to on the east end falls away from the gable; the one behind runs under the small windows
  const E = f.across(L, 0, 1);
  leanBlock(m, E, { u0: 0.7, u1: 4.05, o0: 0, o1: 4.45, top: [0, 14.05], foot: [4.6, 12.25], base: FOOT, slates: SLATES, spout: BLACK, seed: 41, walls: { left: { ...LIME }, right: { ...LIME, holes: [] }, long: { ...LIME, holes: [halfDoor(1.0, 1.85, FLOOR, 12.0, FRAMES), small(2.6, 3.3, 11.1, 11.9)] } } });
  leanBlock(m, f, { u0: A, u1: 12.5, o0: BACK, o1: -8.6, top: [BACK, 13.68], foot: [-8.75, 12.35], base: FOOT, slates: SLATES, spout: BLACK, seed: 43, walls: { left: { ...LIME }, right: { ...LIME }, long: { ...LIME, holes: [2.3, 5.7, 9.4].map((u) => small(u - 0.45, u + 0.45, 11.15, 12.05)).concat([halfDoor(3.6, 4.45, FLOOR + 0.1, 12.1, FRAMES), halfDoor(7.25, 8.1, FLOOR + 0.1, 12.1, FRAMES)]) } } });
  leanBlock(m, f, { u0: 14.1, u1: 17.3, o0: BACK, o1: -7.8, top: [BACK, 13.1], foot: [-7.95, 12.45], base: FOOT, slates: SLATES, spout: BLACK, seed: 47, walls: { left: { ...LIME }, right: { ...LIME }, long: { ...LIME, holes: [halfDoor(15.35, 16.2, FLOOR + 0.1, 12.15, FRAMES)] } } });
  for (const [u0, u1, top, pots] of [[-0.18, 0.42, 17.22, []], [13.0, 13.65, 17.27, [[13.2, -3.25, 'red'], [13.45, -2.9, 'red']]]]) {
    laidStack(m, f, { u0, u1, o0: -3.5, o1: -2.65, y0: 15.9, y1: top }, LIME, { look: CAP, high: 0.1, over: 0.06 }, pots, of('concrete', 0xa2573f), 51 + u0);
    if (fine) m.box(f, u0 - 0.03, u1 + 0.03, -3.53, -2.62, 16.0, 16.45, LEAD, { back: true });
  }
  if (!fine) return;
  for (const u of [4.65, 15.65]) { m.pipe(f, u, 0.03, FOOT, 14.6, BLACK); if (near) for (const y of [10.9, 12.3, 13.7]) m.box(f, u - 0.07, u + 0.07, 0, 0.1, y - 0.03, y + 0.03, BLACK, { under: true }); }
  ovalLamp(m, E, 0.45, 13.35, { wide: 0.14, high: 0.22, deep: 0.16 });
  // the two small vents side by side low on the back slope
  for (const u of [6.45, 6.95]) { const y = (o) => TOP - ((TOP - 14.6) * (R - o)) / (R - BACK + 0.12), o0 = -4.95, o1 = -5.25; m.box(f, u - 0.11, u + 0.11, o1, o0, y(o1) - 0.05, y(o0) + 0.28, LIME.look, { back: true }); m.box(f, u - 0.15, u + 0.15, o1 - 0.04, o0 + 0.04, y(o0) + 0.28, y(o0) + 0.33, PALE, { back: true, under: true }); }
}

const leaves = (list) => list.map((h) => of('render', h)), DARK = leaves([0x374b2f, 0x3f5535, 0x2e4028, 0x4a5f3c]), LIGHT = leaves([0x64734a, 0x718055, 0x56653f, 0x7d8b60]), RUST = leaves([0x7a4a3c, 0x86574a, 0x6b4436]);
// Before it (P1212): shrubs between the porches with a cabbage palm standing in them, a tangle towards the east end, a creeper gone red on the first porch.
function garden(m) {
  const f = new Frame(...WHITE_TERRACE_FRAME), put = (u, o, r, h, looks, seed, y = 9.75, more) => { const [x, , z] = f.at(u, o, 0); leafMound(m, [x, z, y], r, h, { looks, afar: looks, many: 700, size: 0.09, inside: of('render', 0x26351c), seed, ...more }); };
  for (const [u, o, r, h, k, s, y] of [[15.0, 4.3, 1.45, 2.9, DARK, 3, 9.5], [13.4, 4.6, 1.2, 1.9, DARK, 5, 9.4], [11.6, 4.8, 1.2, 1.5, DARK, 7, 9.3], [9.3, 5.0, 1.0, 1.0, LIGHT, 9, 9.3], [19.6, 2.7, 1.3, 1.9, DARK, 11], [21.4, 2.3, 1.35, 2.1, LIGHT, 13], [23.3, 1.9, 1.4, 2.0, DARK, 15], [25.1, 0.9, 1.2, 1.7, LIGHT, 17]]) put(u, o, r, h, k, s, y);
  if (m.level > 1) put(4.75, 1.5, 0.45, 2.3, RUST, 19, 9.9);
  forkedPalm(m, f, { at: [12.9, 4.9], foot: 9.3, fork: 11.4, r: 0.13, heads: [[12.8, 4.9, 12.45, 1.3], [13.4, 4.7, 12.1, 1.1], [12.3, 5.1, 12.0, 1.0]], afar: 0x46552a });
}

export const WHITE_TERRACE_NEW_GRIMSBY = { 232604120: built(house, garden) };
