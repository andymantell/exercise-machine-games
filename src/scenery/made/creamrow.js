// The row of cream cottages above the farm at New Grimsby, Tresco: three pairs of one design in a line along the hill, each pair with two closed porches gabled to the sea, a stack at its north-west gable and one between its houses; and at the row's upper end a low dark store.
// Read from P104 (from the air, south-east), P1260 and P175 (the fronts), P1256 and P136 (from the sea) and P281, solved together with the laser survey (photo-tools/house). OpenStreetMap 232632832 (A), 232632828 (B), 232632826 (C) and the store 232632825.
// Each frame: u along the front from its north-west end, o out to the yard. Metres over mean sea; the three stand on one level. Shrubs, path and lawn: tools/scenery/own/creamrow.json.
// Judged, not seen: the backs, all but their roofs; the south-east gables of A and C, after B's; what stands in the yards, which are only dark shapes in P104; what the brown hut is made of.
import { Frame } from '../parts.js';
import { built, gloss, of } from '../kit/basics.js';
import { laidStack } from '../kit/chimneys.js';
import { pipeRun, telegraphPole, waterButt } from '../kit/fittings.js';
import { boardPicnic, flowerpot, seat } from '../kit/furniture.js';
import { uncutWalls } from '../kit/parapets.js';
import { cabbagePalm, leafMound } from '../kit/planting.js';
import { sheetedHeap } from '../kit/quayside.js';
import { slateLichen } from '../kit/roofs.js';
import { boardedBarn, gabledBlock, gabledCross, laidWall, pentBlock } from '../kit/walls.js';
import { casement, halfDoor, sillsAt } from '../kit/windows.js';
import { paintedFence } from '../kit/yardwalls.js';

const PAIRS = { A: new Frame(-985.897, -5047.773, 0.89799, 0.44001), B: new Frame(-973.993, -5041.095, 0.89511, 0.44584), C: new Frame(-960.877, -5034.986, 0.8971, 0.44182) };
const L = 11.31, W = 6.35, TOP = 18.49, EAVE = 16.06, FLOOR = 11.35, FOOT = 10.9, MID = -3.17, PORCHES = [[4.31, 4.86], [9.75, 9.19]], OUT = 2.6, HALF = 1.35;
const CREAM = { look: of('render', 0xebdcc4) }, WHITE = gloss(0xeff0ec), DARK = gloss(0x33383b, 'grey'), LEDGE = of('concrete', 0xd9d3c6), DOOR = gloss(0x3f5a68, 'blue'), EDGE = of('concrete', 0x8d8a83), POT = of('concrete', 0xb4866c), CAP = of('render', 0xd4c9b4);
const COVER = of('slate', 0x768187), SLATES = { slate: [0x737e85, 0x79848a, 0x6e7980, 0x7f898e], growth: [0x8f958f], wide: 0.25, gauge: 0.2, vary: 0.03, grown: () => 0.02 }, RED = of('concrete', 0xa8705c), BROWNED = { ...SLATES, slate: [0x696764, 0x6f6d69, 0x63615e, 0x757370] };
const two = (u, y0, y1) => casement(u - 0.55, u + 0.55, y0, y1, { split: [0.5], grid: [1, 2] }, { deep: 0.07, frame: 0.06, ajar: false }), small = (u, y, w, h) => casement(u - w / 2, u + w / 2, y - h / 2, y + h / 2, { split: [] }, { deep: 0.07, frame: 0.05, ajar: false });

function pair(M, f) {
  const m = uncutWalls(M), fine = m.level > 1, some = m.level > 0.5;
  const front = [1.84, 7.24].flatMap((u) => [two(u, 14.84, 15.86), two(u, 12.24, 13.56)]), back = [1.5, 4.5, 7.0, 10.0].map((u) => two(u, 14.75, 15.65)).concat([1.3, 9.9].map((u) => two(u, 12.5, 13.45)), [4.3, 7.1].map((u) => ({ ...halfDoor(u - 0.43, u + 0.43, FLOOR, 13.35, DOOR), deep: 0.1 })));
  gabledBlock(m, f, { u0: 0, u1: L, ridge: [MID, TOP], front: { o: 0, eave: [0.14, EAVE - 0.03] }, back: { o: -W, eave: [-W - 0.14, EAVE - 0.03] }, foot: FOOT, over: [0.05, 0.05], barge: { look: EDGE, high: 0.07 }, cover: COVER, slates: SLATES, crest: RED, spout: DARK, seed: 3, walls: {
    front: { ...CREAM, holes: front }, back: { ...CREAM, holes: back }, left: { ...CREAM, holes: [small(-0.66, 15.44, 0.5, 0.78), { ...halfDoor(-1.06, -0.26, FLOOR, 13.4, DOOR), deep: 0.1 }] }, right: { ...CREAM, holes: [small(-3.13, 15.8, 0.6, 0.7)] } } });
  if (some) { sillsAt(m, f, 0, front, LEDGE, 0.06); sillsAt(m, f.back(0, 0), W, back.slice(0, 6).map((h) => ({ ...h, u0: -h.u1, u1: -h.u0 })), LEDGE, 0.06); }
  // the porches, shut in, each with its door on its north-west side and a small window under the gable, towards the middle of the pair
  PORCHES.forEach(([mid, w], i) => {
    gabledCross(m, f, { way: 1, mid, half: HALF, from: 0, to: OUT, top: 14.74, eave: [HALF + 0.15, 13.8], foot: FOOT, over: 0.07, barge: { look: EDGE, high: 0.07 }, cover: of('slate', 0x6b6966), slates: BROWNED, crest: of('concrete', 0x7b746c), spout: DARK, seed: 21 + i, walls: { low: { ...CREAM, holes: [{ ...halfDoor(0.95, 1.8, FLOOR, 13.4, DOOR), deep: 0.09 }] }, high: { ...CREAM, holes: [] }, end: { ...CREAM, holes: [small(w, 13.33, 0.42, 0.52)] } } });
    if (fine) { const u = mid - HALF - 0.05; pipeRun(m, f, [[u - 0.06, OUT - 0.14, 13.72], [u, OUT - 0.14, 13.5], [u, OUT - 0.14, FLOOR]], DARK); m.box(f, mid - HALF - 0.55, mid - HALF, 0.9, 1.85, FLOOR - 0.2, FLOOR + 0.12, LEDGE); }
  });
  for (const [u, l, seed] of [[0.48, 0.95, 31], [6.135, 0.97, 33]]) laidStack(m, f, { u0: u - l / 2, u1: u + l / 2, o0: MID - 0.34, o1: MID + 0.34, y0: 17.6, y1: 19.1 }, CREAM, { look: CAP, high: 0.1, over: 0.05 }, [[u, MID, 'low']], POT, seed);
  if (!fine) return;
  for (const g of [f, f.back(L, -W)]) pipeRun(m, g, [[6.0, 0.1, EAVE - 0.14], [6.0, 0.06, EAVE - 0.4], [6.0, 0.06, FLOOR - 0.1]], DARK);
  slateLichen(m, f, { u0: 0, u1: L, top: [MID, TOP], foot: [0.14, EAVE], many: 5, seed: 41 });
}

// A yard behind the pale fence: grey paving from the walls to the fence, a picnic table, a bench, pots, and under the kitchen wall a butt.
const PAVED = of('concrete', 0xa89e94), FENCE = gloss(0xc6d8e2, 'blue'), LEAF = [0x3c4f2a, 0x4a5e33, 0x56693a, 0x2f4222].map((h) => of('render', h)), DULL = [0x6b7146, 0x7c7f50, 0x5a6238].map((h) => of('render', h)), GOLD = [0xc79a1e, 0xd8ab2c, 0xa98a2a, 0x6e7430].map((h) => of('render', h));
function yard(m, f, fence, things) {
  const fine = m.level > 1; m.box(f, -0.4, 12.6, 0, 5.3, FLOOR - 0.6, FLOOR + 0.04, PAVED, { back: true });
  for (const line of fence) paintedFence(m, f, line, FLOOR - 0.1, { high: 0.95, paint: FENCE, gap: 0.118, wide: 0.1 });
  for (const [u, o, r, h, looks, seed] of things.shrubs ?? []) { const [x, , z] = f.at(u, o, 0); leafMound(m, [x, z, FLOOR - 0.1], r, h, { looks, afar: looks, many: 800, size: 0.08, crown: 0.5, inside: of('render', 0x26331c), seed }); }
  if (!fine) return;
  for (const [u, o, turn] of things.tables ?? []) boardPicnic(m, f, u, o, FLOOR + 0.04, { turn, seed: u, long: 2, tones: [0x55534f, 0x5f5c57, 0x4b4a47] });
  for (const [u, o, turn] of things.seats ?? []) seat(m, f, u, o, FLOOR + 0.04, { turn, wide: 1.4 });
  for (const [u, o, k] of things.pots ?? []) flowerpot(m, f, u, o, FLOOR + 0.04, k);
  for (const u of things.butts ?? []) waterButt(m, f, u, 0.4, FLOOR + 0.04);
}

function yardA(m) {
  const f = PAIRS.A;
  yard(m, f, [[[-4.9, 5.4], [11.6, 5.55]], [[13.0, 5.5], [14.6, 5.75], [15.3, 4.6]]], { tables: [[7.1, 4.25, 0.1]], seats: [[11.2, 4.4, 2.9], [11.9, 3.0, 1.6]], pots: [[2.75, 0.35, 1], [8.1, 0.35, 0.8], [11.9, 0.7, 1.1]], butts: [6.55], shrubs: [[0.5, 3.1, 0.6, 1.0, LEAF, 5], [-1.2, 4.3, 0.9, 1.1, DULL, 6]] });
  sheetedHeap(m, f, 3.3, 4.0, FLOOR + 0.02, { l: 3.5, w: 1.7, high: 0.62, turn: -0.35, look: of('render', 0x2c7a49), seed: 4 });
  cabbagePalm(m, f, -0.1, 2.2, FLOOR - 0.1, 13.0, [[-0.35, 2.35, 13.75, 1.3], [0.2, 2.0, 13.95, 1.35]], 0.15, 'saltcrown', { skirt: 14 });
  sheds(m); hut(m);
}
function yardB(m) { yard(m, PAIRS.B, [[[8.5, 5.4], [12.5, 5.5]]], { tables: [[7.2, 4.3, 0.2]], seats: [[11.4, 3.9, 3.0]], pots: [[2.8, 0.35, 1], [8.15, 0.4, 0.9], [5.9, 2.9, 0.8]], butts: [6.55], shrubs: [[7.5, 5.7, 1.0, 1.2, GOLD, 8], [5.6, 7.4, 1.2, 1.5, LEAF, 9], [3.4, 8.0, 1.2, 1.5, DULL, 10]] }); }
function yardC(m) { yard(m, PAIRS.C, [[[3.2, 5.4], [12.3, 5.2], [12.6, 0.4]]], { tables: [[1.7, 4.3, 1.4]], seats: [[7.3, 3.7, 3.1]], pots: [[2.75, 0.35, 0.9], [8.1, 0.35, 1], [11.5, 2.2, 0.8]], butts: [6.55], shrubs: [[5.9, 6.4, 1.1, 1.3, LEAF, 11]] }); }

// The store at the row's upper end: one low range under dark slates, its walls in the shade of every photograph, so plain render the colour of the rest gone grey.
const STORE = new Frame(-989.93, -5054.79, Math.cos(0.5), Math.sin(0.5)), GREY = { look: of('render', 0x9b958a) }, PLANKS = gloss(0x4b5a5f, 'grey');
function store(m) {
  const a = -3.4, b = 3.4, h = 2.2, drop = 0.49;
  gabledBlock(m, STORE, { u0: a, u1: b, ridge: [0, 15.15], front: { o: h, eave: [h + 0.15, 15.15 - drop * (h + 0.15)] }, back: { o: -h, eave: [-h - 0.15, 15.15 - drop * (h + 0.15)] }, foot: 11.0, over: [0.1, 0.1], barge: { look: of('boards', 0x55534e), high: 0.13 }, cover: of('slate', 0x60686c), slates: { ...SLATES, slate: [0x5f676b, 0x656d71, 0x596166, 0x6a7175] }, crest: of('concrete', 0x5d5b56), spout: DARK, seed: 51, walls: { front: { ...GREY, holes: [small(-2.1, 13.1, 0.8, 0.7), { ...halfDoor(0.3, 1.2, 11.5, 13.5, PLANKS), deep: 0.08 }] }, back: { ...GREY, holes: [] }, left: { ...GREY, holes: [] }, right: { ...GREY, holes: [] } } });
}

// What stands about the store that no map has: the small gabled shed behind it, a wide one under nearly flat pale sheets, three little garden sheds up the slope, and the long dark one behind the first pair with its pale door.
const FELT = { sheet: of('slate', 0x6f767a) }, TARRED = [0x3b3834, 0x45413c, 0x332f2c, 0x4d4842], PALEDOOR = gloss(0xc9dbe4, 'blue'), DARKFELT = { sheet: of('slate', 0x45494b) };
function sheds(m) {
  const on = (x, z, a) => new Frame(x, z, Math.cos(a), Math.sin(a)), shed = (f, l, w, top, slope, foot, cover, more = {}) => boardedBarn(m, f, { u0: -l / 2, u1: l / 2, ridge: [0, top], front: { o: w / 2, eave: [w / 2 + 0.12, top - slope * (w / 2 + 0.12)] }, back: { o: -w / 2, eave: [-w / 2 - 0.12, top - slope * (w / 2 + 0.12)] }, foot, cover, tones: TARRED, look: of('boards', 0x3d3935), over: 0.12, ...more });
  shed(on(-996.3, -5058.4, 0.42), 4.2, 2.8, 14.95, 0.45, 11.7, FELT, { seed: 61 });
  const P = on(-996.62, -5051.86, 0.5); pentBlock(m, P, { u0: -2.75, u1: 2.75, high: [-1.7, 13.5], low: [1.7, 13.3], foot: 10.4, cover: of('concrete', 0x94a7af), verge: of('boards', 0x8f938f), seed: 63, walls: { front: { boards: { tones: TARRED, look: of('boards', 0x3d3935), wide: 0.16 }, holes: [] }, back: { look: of('boards', 0x3d3935) }, left: { look: of('boards', 0x3d3935) }, right: { look: of('boards', 0x3d3935) } } });
  for (const [x, z, a, top, foot, l, w, s] of [[-1008.0, -5056.4, 0.3, 13.9, 11.0, 2.2, 1.7, 65], [-1005.2, -5058.7, 0.3, 14.1, 11.5, 1.9, 1.5, 66], [-1002.4, -5058.0, 0.4, 13.7, 11.4, 2.1, 1.6, 67]]) shed(on(x, z, a), l, w, top, 0.4, foot, s === 67 ? DARKFELT : FELT, { seed: s });
  shed(on(-977.0, -5055.8, 0.42), 7.6, 3.5, 14.15, 0.36, 11.0, DARKFELT, { seed: 69, cap: of('concrete', 0x8f989b), });
  m.box(on(-977.0, -5055.8, 0.42), 3.78, 3.86, -0.7, 0.6, 11.3, 13.35, PALEDOOR, { back: true });
}
// Up the slope behind the store, a hut under a brown roof, and the telegraph pole.
function hut(m) { const f = new Frame(-991.6, -5060.9, Math.cos(-0.5), Math.sin(-0.5)); boardedBarn(m, f, { u0: -1.9, u1: 1.9, ridge: [0, 15.95], front: { o: 1.1, eave: [1.35, 15.0] }, back: { o: -1.1, eave: [-1.35, 15.0] }, foot: 12.4, cover: { sheet: of('concrete', 0x77695c) }, tones: [0x6a5c4e, 0x75675a, 0x5d5145], look: of('boards', 0x67594c), over: 0.15, seed: 71 }); telegraphPole(m, [-1003.9, -5063.6], 12, 20, { turn: 0.45 }); }

export const CREAM_ROW = { 232632832: built((m) => pair(m, PAIRS.A), yardA), 232632828: built((m) => pair(m, PAIRS.B), yardB), 232632826: built((m) => pair(m, PAIRS.C), yardC), 232632825: built((m) => store(uncutWalls(m))) };
