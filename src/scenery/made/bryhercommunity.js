// The Community Centre, Bryher (OpenStreetMap 232403698): a hall of upright larch boards under a pale metal roof, its west end a step lower, a wing on its north side and a glazed lean-to on its south.
// Read from P1575 (November 2010, from the track to the west), P94 (from the air, later) and P177 (from Tresco), with the roofs of the laser survey. C: its west gable, u from its north corner to the south, o out to the west; heights are metres over mean sea.
// Its boards have gone silver grey, as P94 shows them and as Andy chose (2026-12-31); in 2010 they were still honey coloured (P1575). Their fine streaks are judged.
// Judged, for no photograph shows them near to: the north, south and east walls and their windows, the seams of the roof, the north wing's openings, what stands behind the shrub before the gable.
// Left out: the small flat canopy at the wing's corner (P94 shows only that there is one), the bump in the map's outline on the south side, where the survey finds no roof.
import { glazing } from '../kit.js';
import { Frame } from '../parts.js';
import { built, edged, gloss, of, outward } from '../kit/basics.js';
import { bentPipe, drumLamp } from '../kit/fittings.js';
import { tubeRail } from '../kit/metal.js';
import { grow } from '../kit/planting.js';
import { seamedZinc } from '../kit/roofs.js';
import { gabledBlock, laidFlank, laidWall } from '../kit/walls.js';
import { casement, halfDoor } from '../kit/windows.js';
import { sleeperBed } from '../kit/yardwalls.js';

const C = new Frame(-2177.68, -4808.59, 0.3925, 0.9198), W = 9.81, MID = 4.91, STEP = -4.67, END = -21.6, FOOT = 17.6, FLOOR = 19.42, box = edged(0.008);
const BOARDS = { lapped: true, wide: 0.15, out: 0.02, tones: [0xa5a39c, 0x989791, 0xb0aea6, 0x8e8d87, 0xa9a69c, 0x9d9a92], look: of('boards', 0x9f9d96), shade: 0.9 };
const SHEET = of('sheet', 0xa4b0ae), ROOF = { ...of('render', 0xa4b0ae) }, VERGE = of('boards', 0xb0ada4), OAK = gloss(0xa0623a, 'brown'), DARK = gloss(0x2b2c2e, 'black'), CREAM = of('render', 0xd8cdb0), PALE = gloss(0xd9d6cb), PLASTIC = gloss(0xeeeee9);
const some = (m, list) => (m.level > 0.5 ? list : []), boards = (holes = []) => ({ boards: BOARDS, holes });
const lay = (m, f, { u0, u1, top, foot, seed }) => seamedZinc(m, f, { u0, u1, top, foot, pitch: 0.5, look: ROOF, stain: 0.05, thick: 0.03, seed });
const roof = { lay, cover: SHEET, barge: { look: VERGE, high: 0.27 }, fascia: VERGE, spout: DARK, crest: SHEET };
const light = (u0, u1, y0, y1, split = [], more) => casement(u0, u1, y0, y1, { split }, { paint: OAK, frame: 0.075, deep: 0.07, ...more }), door = (u0, u1, y0, y1) => halfDoor(u0, u1, y0, y1, OAK, { deep: 0.07, panes: [1, 1], step: false });
// the dark metal folded over the top of a gable's boards
const capped = (m, f, out, line) => { if (m.level > 1) for (let i = 1; i < line.length; i++) { const [[a, p], [b, q]] = [line[i - 1], line[i]]; m.flat(f, [[a, out, p - 0.035], [b, out, q - 0.035], [b, out, q + 0.02], [a, out, p + 0.02]], [0, 1, 0], DARK); } };

// Two roofs in line, each a block whose ridge runs back from the west gable: A looks along them from the middle of that gable, u inward, its front the south side.
const A = C.across(MID, 0, 1);
function hall(m) {
  const H = MID, west = [light(2.3, 3.1, 20.75, 21.57), light(3.8, 4.6, 20.75, 21.57), door(5.55, 6.48, 19.5, 21.58), light(6.95, 8.13, 20.57, 21.57, [0.5])].map((h) => ({ ...h, u0: h.u0 - MID, u1: h.u1 - MID }));
  gabledBlock(m, A, { ...roof, u0: 0, u1: -STEP + 0.3, ridge: [0, 24.63], front: { o: H, eave: [5.12, 22.54] }, back: { o: -H, eave: [-5.08, 22.58] }, foot: FLOOR - 0.06, over: [0.3, 0], seed: 3, walls: { left: boards(some(m, west)), front: boards(), back: boards() } });
  gabledBlock(m, A, { ...roof, u0: -STEP, u1: -END, ridge: [0, 25.63], front: { o: H, eave: [5.22, 23.45] }, back: { o: -H, eave: [-5.14, 23.45] }, foot: FLOOR - 0.06, over: [0.3, 0.3], seed: 5, walls: { left: { ...boards(), foot: 22.2 }, right: boards(some(m, [light(-1.0, 1.0, 20.6, 21.8, [0.5])])), front: boards(some(m, [light(12.2, 13.8, 20.9, 22.1, [0.5]), light(15.2, 16.8, 20.9, 22.1, [0.5]), light(18.2, 19.8, 20.9, 22.1, [0.5])])), back: boards() } });
  capped(m, C, 0.325, [[-0.17, 22.6], [MID, 24.65], [10.03, 22.56]]); capped(m, C, STEP + 0.325, [[-0.23, 23.47], [MID, 25.65], [10.13, 23.47]]);
  // the rendered foot the boards stand on
  for (const [g, q] of [[C, { u0: 0, u1: W, o: -0.03 }], [C.back(0, 0), { u0: -W, u1: 0, o: -END - 0.03 }]]) m.wall(g, { ...q, y0: FOOT, top: [[q.u0, FLOOR - 0.05], [q.u1, FLOOR - 0.05]], look: CREAM });
  for (const [u, way] of [[0.03, -1], [W - 0.03, 1]]) { const { g, s } = outward(C, u, way), a = Math.min(0, s * END), b = Math.max(0, s * END); m.wall(g, { u0: a, u1: b, y0: FOOT, top: [[a, FLOOR - 0.05], [b, FLOOR - 0.05]], look: CREAM }); }
  if (m.level < 2) return;
  for (const [o, y] of [[0.03, 22.5]]) { bentPipe(m, C, [[-0.17, -0.1, y], [-0.12, o, y - 0.25], [0.0, o + 0.02, y - 0.5], [0.0, o + 0.02, 19.2]], DARK, 0.034); bentPipe(m, C, [[10.0, -0.1, y], [9.95, 0.06, y - 0.1], [9.92, 0.06, 18.1]], PALE, 0.045); }
}

// The wing to the north, its ridge across the hall's and running into that roof.
const wing = (m) => gabledBlock(m, C, { ...roof, u0: -4.25, u1: 2.3, ridge: [-16.1, 24.55], front: { o: -8.75, eave: [-8.3, 21.95] }, back: { o: -21.4, eave: [-21.8, 22.6] }, foot: FOOT, over: [0.12, 0], seed: 7, walls: { front: boards(), back: boards(some(m, [light(-3, -1.6, 20.9, 21.9, [0.5])])), left: boards(some(m, [light(-15, -13.4, 21.3, 22.5, [0.5]), door(-18.6, -17.7, 20.0, 22.1)])) } });

// The lean-to: a door under a light cut to the slope, and three tall ones beside it, all to the line of its roof.
const LT = { u1: 13.36, o1: -10.3, top: 21.96, low: 20.5 }, drop = (u) => LT.top + ((LT.low - LT.top) * (u - W)) / (LT.u1 - W);
function leanTo(m) {
  const top = (b) => [[W, drop(W) - b], [LT.u1, drop(LT.u1) - b]], tall = [[11.25, 11.87, 19.25, 20.05], [12.22, 12.84, 19.2, 19.95]], over = [10.2, 10.82, 20.63], cut = (u) => drop(u) - 0.3;
  laidWall(m, C, { u0: W, u1: LT.u1, y0: 18.25, top: top(0.12) }, boards(some(m, [door(10.08, 11.0, 18.3, 20.33)])), 1, 11); m.wall(C, { u0: W, u1: LT.u1, o: -0.03, y0: FOOT, top: [[W, 18.3], [LT.u1, 18.3]], look: CREAM });
  if (m.level > 0.5) { for (const [a, b, y, rail] of tall) glazing(m, C, 0.085, { u0: a, u1: b, y0: y, top: [[a, cut(a)], [b, cut(b)]], rails: m.level > 1 ? [rail] : [], look: OAK, w: 0.06, seed: 90 + a, bare: true }); glazing(m, C, 0.085, { u0: over[0], u1: over[1], y0: over[2], top: [[over[0], cut(over[0])], [over[1], cut(over[1])]], look: OAK, w: 0.06, seed: 97, bare: true }); }
  laidFlank(m, C, LT.u1, 1, { o0: LT.o1, o1: 0, y0: FOOT, top: drop(LT.u1) - 0.12 }, boards(some(m, [light(-3.2, -1.2, 18.8, 19.9, [0.33, 0.67]), light(-6.6, -4.6, 18.8, 19.9, [0.33, 0.67])])), 13);
  const B = C.back(0, 0); laidWall(m, B, { u0: -LT.u1, u1: -W, o: -LT.o1, y0: FOOT, top: [[-LT.u1, drop(LT.u1) - 0.12], [-W, drop(W) - 0.12]] }, boards(), -1, 15);
  const { g, s } = outward(C, W, 1), a = Math.min(s * 0.28, s * (LT.o1 - 0.25)), b = Math.max(s * 0.28, s * (LT.o1 - 0.25)), E = LT.u1 - W + 0.25, slope = { u0: a, u1: b, top: [0, drop(W)], foot: [E, drop(W + E)] };
  if (m.level > 2) lay(m, g, { ...slope, seed: 9 }); else m.flat(g, [[a, ...slope.top], [b, ...slope.top], [b, ...slope.foot], [a, ...slope.foot]], [0, 0.3, 1], SHEET);
  for (const [o, way] of [[0.28, 1], [LT.o1 - 0.25, -1]]) { const line = [[W, drop(W)], [LT.u1 + 0.25, drop(LT.u1 + 0.25)]]; m.flat(C, [[line[0][0], o, line[0][1] - 0.2], [line[1][0], o, line[1][1] - 0.2], [line[1][0], o, line[1][1]], [line[0][0], o, line[0][1]]], [0, way, 0], VERGE); m.flat(C, [[line[0][0], o, line[0][1] - 0.2], [line[1][0], o, line[1][1] - 0.2], [line[1][0], o - way * 0.3, line[1][1] - 0.2], [line[0][0], o - way * 0.3, line[0][1] - 0.2]], [0, 0, -1], VERGE); if (way > 0) capped(m, C, o + 0.006, line); }
  m.box(C, LT.u1, LT.u1 + 0.27, LT.o1 - 0.25, 0.28, drop(LT.u1 + 0.25) - 0.2, drop(LT.u1 + 0.25) - 0.03, VERGE, { under: true, back: true });
  if (m.level > 1) { const at = (u, o) => [u, o, drop(u) + 0.07]; m.flat(C, [at(10.6, -9.5), at(12.2, -9.5), at(12.2, -8.4), at(10.6, -8.4)], [0.35, 0, 1], gloss(0x23292e, 'black', 70)); } // the dark light in its roof at the far end (P177)
}

// What is about its door: the platform and its rail, the lamps, the notices; and the beams that hold the bank by the north side.
function about(m) {
  m.box(C, 5.0, W - 0.02, -0.02, 1.25, FOOT, FLOOR, CREAM);
  if (m.level > 0) tubeRail(m, C, [[5.15, 1.15, FLOOR], [6.5, 1.15, FLOOR], [7.56, 1.15, FLOOR], [9.5, 1.15, FLOOR], [9.5, 0.1, FLOOR]], { high: 1.13, mid: 0.52, r: 0.021, look: gloss(0x8f9294, 'grey') });
  sleeperBed(m, C, [[-2.45, -8.2], [-2.45, -3.4]], { y0: 19.2, top: 20.72, courses: 5, out: 1, looks: [0xb3a88f, 0xa89d84, 0xbdb299].map((c) => of('boards', c)), seed: 4 });
  if (m.level < 2) return;
  for (const [u, y] of [[6.02, 21.83], [10.52, 20.5]]) drumLamp(m, C, u, 0.03, y);
  for (const [u, y] of [[9.74, 21.93], [-0.13, 22.05]]) box(m, C, u - 0.06, u + 0.06, 0.03, 0.15, y - 0.09, y + 0.09, PLASTIC);
  box(m, C, 7.18, 7.58, 0.04, 0.065, 19.78, 20.42, OAK); m.box(C, 7.22, 7.54, 0.065, 0.07, 19.82, 20.38, of('render', 0xe8e6da)); m.box(C, 7.3, 7.46, 0.07, 0.072, 20.05, 20.29, of('render', 0x8b9a8c));
  m.box(C, 0.12, 0.42, 0.04, 0.05, 20.56, 21.02, of('render', 0xe6cf52)); m.box(C, 0.15, 0.39, 0.05, 0.052, 20.77, 20.8, of('render', 0x4d4a2a));
}

export const BRYHER_COMMUNITY = { 232403698: built(hall, wing, leanTo, about, (m) => grow(m, 'bryhercommunity')) };
