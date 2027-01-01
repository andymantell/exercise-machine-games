// The old stone house by the boat yard at New Grimsby, Tresco: two cottages of granite rubble end to end, low under the eaves, their slates of two ages meeting at a raised seam; a gabled porch with white boards, three stacks with red pots, slated lean-tos behind and a long shed of old corrugated sheets along the lane.
// Read from P160 (the front, 2264 px), P174 (its north-west half), P95 (the back and the lane end, from the air) and P91, solved together with the laser survey (photo-tools/house); P1109 and P1358 for the south-east gable and the back.
// H: u along the front from its north-west end, o out to the garden. Metres over mean sea. Hedges and ground: tools/scenery/own/newgrimsbyhill.json.
// Judged, not seen: the front downstairs, which hedges and boats hide in every photograph, the porch's door, all openings behind. Left out: the boat and tractor before it, which move about.
import { Frame } from '../parts.js';
import { lichen } from '../recipes.js';
import { built, gloss, hexes, of } from '../kit/basics.js';
import { laidStack } from '../kit/chimneys.js';
import { telegraphPole } from '../kit/fittings.js';
import { forkedPalm, leafMound } from '../kit/planting.js';
import { oldSheets } from '../kit/roofs.js';
import { GREY_RUBBLE, gabledBlock, gabledCross, jambStones, laidWall, leanBlock } from '../kit/walls.js';
import { boxSash, halfDoor, lightPane } from '../kit/windows.js';

export const STONE_HOUSE_FRAME = [-1180.587, -5329.262, 0.8277, 0.5612];
const FOOT = 3.3, A = 0.74, L = 18.15, J = 8.76, R = -2.08, TOP = 9.47, BACK = -4.88, FLOOR = 4.0;
const WHITE = gloss(0xf1f2f1), BLACK = gloss(0x232527, 'black'), LEDGE = gloss(0xeceeed), LEAD = of('render', 0xb9bdbf), CREST = of('concrete', 0x886b53), CLAY = of('concrete', 0xb4593c), LINTEL = of('concrete', 0x98938b), COPE = of('render', 0xdcd9d0);
const RUBBLE = { ...GREY_RUBBLE, tones: hexes([0x97918a, 0x88827b, 0xa39d95, 0x7b766f, 0x918877, 0xaaa59c]), look: of('rubble', 0x95908a), mortar: of('concrete', 0x8f8a80) }, PINK = { ...GREY_RUBBLE, tones: hexes([0x9a8b7f, 0x8b7d72, 0xa5968a, 0x80736a, 0x938578]), look: of('rubble', 0x95877b) }, LIMED = { ...GREY_RUBBLE, tones: hexes([0xd6ccb8, 0xcabfaa, 0xdfd7c6, 0xc2b7a2, 0xd0c6b4]), look: of('rubble', 0xd0c6b3), mortar: of('render', 0xd9d1c0) };
const TAN = { look: of('render', 0xa39a88) }, WASH = { look: of('render', 0xd5dde1) };
const BLUE_COVER = of('slate', 0x5b6268), BROWN_COVER = of('slate', 0x625f5f);
const BLUES = { slate: [0x565e66, 0x60686f, 0x4e565d, 0x69706f, 0x5a6168], growth: [0x8e8d80, 0x9a988a, 0x807f72], wide: 0.24, gauge: 0.16, vary: 0.15, grown: lichen({ ridge: 0.35, all: 0.05, long: 8, seed: 3 }) };
const BROWNS = { slate: [0x605e5f, 0x696768, 0x565455, 0x716f6e, 0x5d5b5c], growth: [0x857e70, 0x8e8778, 0x7b7467], wide: 0.24, gauge: 0.16, vary: 0.16, grown: lichen({ ridge: 0.5, all: 0.05, long: 9, seed: 8 }) };
const sash = (u0, u1, y0, y1) => boxSash(u0, u1, y0, y1, 2, { paint: WHITE, frame: 0.1, deep: 0.12, ledge: LEDGE });
const pane = (u0, u1, y0, y1) => lightPane(u0, u1, y0, y1, WHITE, { style: { split: [0.5] }, frame: 0.08, deep: 0.12, ledge: LEDGE });

function house(m) {
  const f = new Frame(...STONE_HOUSE_FRAME), fine = m.level > 1, near = m.level > 2, shape = { ridge: [R, TOP], front: { o: 0, eave: [0.12, 7.49] }, back: { o: BACK, eave: [BACK - 0.12, 7.18] }, foot: FOOT, crest: CREST, fascia: BLACK, spout: BLACK };
  const west = [pane(0.98, 1.66, 6.72, 7.32), sash(2.3, 3.05, 6.55, 7.33), pane(6.0, 6.7, 6.72, 7.32), sash(1.3, 2.1, 4.75, 5.75), sash(6.25, 7.1, 4.75, 5.75)], east = [sash(10.6, 11.45, 6.25, 7.3), sash(15.15, 16.0, 6.3, 7.3), sash(10.6, 11.45, 4.65, 5.65), sash(15.15, 16.0, 4.65, 5.65)];
  gabledBlock(m, f, { ...shape, u0: A, u1: J, cover: BLUE_COVER, slates: BLUES, over: [0.06, 0], barge: { look: BLACK, high: 0.1 }, seed: 13, walls: { front: { stone: RUBBLE, block: LINTEL, holes: west, blocks: jambStones(west.slice(1, 2).concat(west.slice(3)), { over: 0.28, high: 0.36 }) }, back: { look: of('render', 0xaaa9a3), holes: [pane(1.9, 2.7, 4.9, 5.8), halfDoor(3.6, 4.45, FLOOR, 5.95, WHITE)] }, left: { stone: LIMED } } });
  // the south-east half: its first two metres are smooth with mortar
  gabledBlock(m, f, { ...shape, u0: J, u1: L, cover: BROWN_COVER, slates: BROWNS, over: [0, 0.07], barge: { look: BLACK, high: 0.14 }, seed: 23, walls: { back: { stone: RUBBLE }, right: { stone: PINK } } });
  laidWall(m, f, { u0: J, u1: 10.3, y0: FOOT, top: [[J, 7.52], [10.3, 7.52]] }, TAN, 1, 5); laidWall(m, f, { u0: 10.3, u1: L, y0: FOOT, top: [[10.3, 7.52], [L, 7.52]] }, { stone: RUBBLE, block: LINTEL, holes: east, blocks: jambStones(east, { over: 0.16, high: 0.36, keep: [10.3, L] }) }, 1, 7);
  // the seam in the slates
  for (const [o, y] of [[0.14, 7.52], [BACK - 0.14, 7.21]]) { const s = Math.sign(o - R); m.flat(f, [[J - 0.09, R, TOP + 0.07], [J + 0.09, R, TOP + 0.07], [J + 0.09, o, y + 0.06], [J - 0.09, o, y + 0.06]], [0, s * 0.6, 0.8], BROWN_COVER); if (fine) for (const k of [-1, 1]) m.flat(f, [[J + k * 0.09, R, TOP + 0.07], [J + k * 0.09, o, y + 0.06], [J + k * 0.09, o, y - 0.02], [J + k * 0.09, R, TOP - 0.01]], [k, 0, 0], BROWN_COVER); }
  gabledCross(m, f, { way: 1, mid: 4.15, half: 1.12, from: 0, to: 1.25, top: 6.35, eave: [1.25, 5.48], foot: FOOT, cover: BLUE_COVER, slates: BLUES, crest: of('slate', 0x4f565c), barge: { look: WHITE, high: 0.17 }, over: 0.14, seed: 31, walls: { low: { stone: RUBBLE }, high: { stone: RUBBLE, holes: [pane(0.35, 0.95, 4.75, 5.35)] }, end: { stone: RUBBLE, holes: [halfDoor(3.72, 4.58, FLOOR - 0.1, 5.7, WHITE)] } } });
  // behind: the slated lean-to under its pale flashing, with a limed wall at its end; then a lower one under rough sheets
  leanBlock(m, f, { u0: 9.15, u1: 18.05, o0: BACK, o1: -8.1, top: [BACK, 7.02], foot: [-8.25, 5.86], base: FOOT, slates: BROWNS, spout: BLACK, over: [0, 0.06], seed: 37, walls: { right: { stone: PINK }, long: { stone: RUBBLE, holes: [pane(15.5, 16.4, 4.8, 5.6), halfDoor(12.55, 13.4, FLOOR, 5.7, WHITE), pane(10.5, 11.4, 4.8, 5.6)] } } });
  { const g = f.across(8.85, 0, -1), at = (o) => 7.13 + ((BACK - o) * (5.97 - 7.13)) / (8.25 + BACK), a = f.across(9.15, 0, 1); for (const [q, w] of [[g, -1], [a, 1]]) { const s = Math.sign((q.at(1, 0, 0)[0] - q.at(0, 0, 0)[0]) * f.n[0] + (q.at(1, 0, 0)[2] - q.at(0, 0, 0)[2]) * f.n[1]), top = [[s * BACK, at(BACK)], [s * -8.3, at(-8.3)]].sort((p, r) => p[0] - r[0]); laidWall(m, q, { u0: top[0][0], u1: top[1][0], y0: w > 0 ? 5.5 : FOOT, top }, { look: COPE }, s, 3); }
    m.flat(f, [[8.85, BACK, at(BACK)], [9.15, BACK, at(BACK)], [9.15, -8.3, at(-8.3)], [8.85, -8.3, at(-8.3)]], [0, -0.3, 1], COPE); m.box(f.back(0, 0), -9.15, -8.85, 8.0, 8.3, FOOT, at(-8.3), COPE); }
  if (fine) m.flat(f, [[9.15, BACK - 0.01, 7.2], [L, BACK - 0.01, 7.2], [L, BACK - 0.22, 7.0], [9.15, BACK - 0.22, 7.0]], [0, -0.7, 0.7], LEAD);
  const ROUGH = [0x8d8b86, 0x99968f, 0x7f7d79, 0xa3a098], sheets = (q, u0, u1, rows, tones, seed) => oldSheets(m, q, { u0, u1, rows, tones, wide: 0.9, seed }, { pitch: 0.15, deep: 0.03 });
  sheets(f, 5.35, 8.85, [[BACK, 6.15], [-7.3, 5.87], [-9.6, 5.55]], ROUGH, 5);
  leanWalls(m, f, 5.5, 8.84, BACK, -9.4, (o) => 6.08 + (BACK - o) * -0.127, { stone: RUBBLE }, [halfDoor(7.05, 7.9, FLOOR, 5.35, of('boards', 0x6f7d80))]);
  // the long shed along the lane: cream and rusty sheets on its far half, greyer ones towards the front, a blue-white gable to the yard
  const S = f.across(0.05, 0, 1), F = 0.35, E = 11.75, SPLIT = 5.1, BROWN_SHEETS = [0xa8937a, 0xb5a38b, 0x97826b, 0xc0b19b, 0x9f8d78], GREY_SHEETS = [0x8a8881, 0x95928a, 0x7d7b75];
  gabledBlock(m, S, { u0: F, u1: E, ridge: [0, 6.78], front: { o: 1.6, eave: [1.74, 5.85] }, back: { o: -1.95, eave: [-2.1, 5.58] }, foot: FOOT, cover: of('sheet', 0x9d9080), over: [0.1, 0.1], barge: { look: of('boards', 0xbfc3c2), high: 0.14 }, spout: null, crest: of('sheet', 0x8f8a80), seed: 41,
    lay: (_, q, { u0, u1, top, foot, seed }) => { const mid = [(top[0] + foot[0]) / 2, (top[1] + foot[1]) / 2]; sheets(q, u0, SPLIT, [top, mid, foot], GREY_SHEETS, seed); sheets(q, SPLIT, u1, [top, mid, foot], BROWN_SHEETS, seed + 9); },
    walls: { front: { stone: RUBBLE, holes: [halfDoor(8.4, 9.3, FLOOR, 5.7, of('boards', 0x7c8a8c))] }, back: { look: of('render', 0xb7b4ab) }, left: { stone: RUBBLE }, right: { ...WASH, holes: [{ ...lightPane(-0.25, 0.25, 5.45, 6.0, of('boards', 0x59666c)), style: 'one' }] } } });
  // stacks: pale render with white lead at their feet
  for (const [u0, u1, top, look] of [[A + 0.02, 1.4, 9.95, 0xb5b0a4], [8.85, 9.5, 9.85, 0xa9a191], [17.68, 18.13, 10.05, 0xc3beb3]]) {
    const mid = (u0 + u1) / 2, stone = mid > 8 && mid < 10; laidStack(m, f, { u0, u1, o0: R - 0.3, o1: R + 0.3, y0: 8.7, y1: top }, stone ? { stone: { ...GREY_RUBBLE, tones: hexes([0xb0a794, 0xa59c8a, 0xbbb3a1]), look: of('rubble', look) } } : { look: of('render', look) }, { look: of('concrete', 0x9a9384), high: 0.09, over: 0.05 }, [], CLAY, 61 + u0);
    if (fine) m.box(f, u0 - 0.04, u1 + 0.04, R - 0.34, R + 0.34, 8.95, 9.3, of('render', 0xdfe0de), { back: true });
    if (m.level >= 1 && !stone) { const [x, , z] = f.at(mid, R, 0); m.mesh.lathe({ x, z, sides: near ? 14 : 6, rings: [[0.16, top + 0.07], [0.125, top + 0.4], [0.145, top + 0.42], [0.14, top + 0.5], [0.08, top + 0.5], [0.07, top + 0.3]], ...CLAY }); }
  }
  if (!fine) return;
  // the yard between them, dark and bare in P95
  for (const [a, b, c, d, k] of [[1.72, 5.46, -5.0, -11.2, 0x76756f], [5.46, 8.8, -9.45, -11.2, 0x7b7a73]]) m.box(f, a, b, d, c, 3.5, 3.98, of('concrete', k), { back: true });
  m.pipe(f, 13.9, 0.03, FOOT, 7.4, of('render', 0xd9dad6)); m.pipe(f, J - 0.1, 0.03, FOOT, 7.4, BLACK);
  m.pipe(f.across(L, 0, 1), 4.75, 0.03, FOOT, 7.0, of('render', 0xcfcfc8));
  for (const [u, o, h] of [[2.6, -11.4, 1.15], [3.5, -10.9, 1.25]]) m.box(f, u - 0.06, u + 0.06, o - 0.06, o + 0.06, FOOT, 3.9 + h, WHITE, { back: true });
}
// The three walls under a lean-to roof of sheets; its long wall's openings in the house's u.
function leanWalls(m, f, u0, u1, o0, o1, y, w, holes) {
  const B = f.back(0, 0); laidWall(m, B, { u0: -u1, u1: -u0, o: -o1, y0: FOOT, top: [[-u1, y(o1)], [-u0, y(o1)]] }, { ...w, holes }, -1, 71);
  for (const [u, k] of [[u0, -1], [u1, 1]]) { const g = f.across(u, 0, k), s = Math.sign((g.at(1, 0, 0)[0] - g.at(0, 0, 0)[0]) * f.n[0] + (g.at(1, 0, 0)[2] - g.at(0, 0, 0)[2]) * f.n[1]), top = [[s * o0, y(o0)], [s * o1, y(o1)]].sort((p, q) => p[0] - q[0]); laidWall(m, g, { u0: top[0][0], u1: top[1][0], y0: FOOT, top }, w, s, 73 + k); }
}

const leaves = (list) => list.map((h) => of('render', h)), OLIVE = leaves([0x6b6f3e, 0x7a7c48, 0x5c6236, 0x888a56]), BRAMBLE = leaves([0x4b5f33, 0x56693a, 0x3f522b, 0x647645]), IVY = leaves([0x3d5230, 0x485e38, 0x34472a]);
// Before the south-east half (P160): a tall cabbage palm and a low one beside it; ivy and shrubs on that gable (P1109), a bramble at the front's middle.
function garden(m) {
  const f = new Frame(...STONE_HOUSE_FRAME), put = (u, o, r, h, looks, seed, more) => { const [x, , z] = f.at(u, o, 0); leafMound(m, [x, z, 3.7], r, h, { looks, afar: looks, many: 800, size: 0.085, inside: of('render', 0x2a3520), seed, ...more }); };
  forkedPalm(m, f, { at: [13.6, 1.6], foot: 3.7, fork: 7.2, r: 0.12, heads: [[13.75, 1.6, 9.3, 1.0], [12.95, 1.7, 8.75, 0.9], [13.95, 1.5, 8.15, 1.0], [14.3, 1.5, 9.1, 0.8]], afar: 0x5b6338 });
  forkedPalm(m, f, { at: [12.3, 1.5], foot: 3.7, fork: 4.7, r: 0.16, heads: [[12.0, 1.5, 6.0, 1.3], [13.1, 1.6, 5.9, 1.25]], afar: 0x5b6338 });
  telegraphPole(m, [-1150.5, -5321.5], 4.1, 12.8, { look: of('boards', 0xa89a80) }); // in the gardens behind, by P95 and P91
  put(10.0, 1.3, 0.95, 1.7, OLIVE, 3); put(8.6, 1.5, 1.05, 2.1, BRAMBLE, 5);
  put(19.1, -1.6, 0.75, 3.2, IVY, 7); put(19.3, -3.2, 0.9, 2.4, BRAMBLE, 9); put(17.4, 1.1, 0.8, 1.3, BRAMBLE, 11);
}

export const STONE_HOUSE_NEW_GRIMSBY = { 232603877: built(house, garden) };
