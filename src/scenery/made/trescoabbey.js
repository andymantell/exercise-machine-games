// Tresco Abbey, Tresco, the house on its rock over the Abbey Gardens: granite, begun about 1835 and added to ever since, its great tower of 1891 at the north-east corner.
// Read from P93 (from the air, from the south), P222, P1104, P381, P1590 (from the gardens on its east side) and P97, solved together with the laser survey. Heights are metres over mean sea.
// Seen: the whole south front with its verandah, the hall wing with its two glass houses, the flag on its roof, the tower's south and east sides, the east gable, the glazed passage between them, the roofs, the wall and turret of the court behind, the garden pavilion.
// Judged, as no photograph shows them: every wall that looks north or west, all that stands in the court and the light well, and the range and the square pavilion at the north-west, of which only the roofs show. They are plain stone, with no windows made up for them.
import { Maker, Frame } from '../parts.js';
import { block } from '../kit.js';
import { built, gloss, hexes, of } from '../kit/basics.js';
import { laidStack } from '../kit/chimneys.js';
import { flagstaff } from '../kit/fittings.js';
import { parapetBlock, stoneHole, stoneLights, uncutWalls } from '../kit/parapets.js';
import { ivyCoat } from '../kit/planting.js';
import { hippedRoof } from '../kit/roofs.js';
import { gabledBlock, gabledCross, laidFlank, laidWall } from '../kit/walls.js';
import { heapedWall } from '../kit/yardwalls.js';
import { POINTING, lichen } from '../recipes.js';
import { abbeyGarden } from './trescoabbeygarden.js';

// M: the south range, u from west to east, o out to the south. W: the hall wing, turned to the south-east. D: the wall across the corner of the court, looking south-west. P: the garden pavilion.
export const M = new Frame(-470, -4270, 0.9983, 0.0591), W = new Frame(-496.5, -4262.2, 0.8915, -0.4530), D = new Frame(-489.91, -4292.19, 0.738, 0.6748), P = new Frame(-503.85, -4291.2, 1, 0), F = new Frame(-516.2, -4319.6, 0.793, 0.609);
const at = (f, u, o) => { const [x, , z] = f.at(u, o, 0); return [x, z]; };

const WHITE = gloss(0xf0f0ec), DRESSED = of('concrete', 0xa89b86), PALE = of('concrete', 0xb3a791), FRAMED = of('concrete', 0xa39783), LIME = of('render', 0xb9ac95), GREYED = of('concrete', 0x8f887b), DARK = of('render', 0x24282a), LEADEN = of('concrete', 0x494e4a), SPOUT = gloss(0xe9e9e5), OLDSPOUT = gloss(0x4a4d4f, 'black');
const laid = (tones, far, more) => ({ tones: hexes(tones), look: of('coursed', far), mortar: POINTING.tan, high: [0.16, 0.36], long: [0.22, 0.72], split: 0.35, rag: 0.03, joint: 0.006, swell: 0, rough: 0.008, vary: 0.26, ...more });
const TOWER = laid([0x807264, 0x7b6f64, 0x8a7c6f, 0x80716a, 0x766d64, 0x918779, 0x7c6a5f, 0x7f7970, 0x86786b], 0x857362, { high: [0.13, 0.3], long: [0.2, 0.62] }), EAST = laid([0x746e62, 0x66635c, 0x807464, 0x56554f, 0x7f6859, 0x7c766b, 0x69665d, 0x8b8172], 0x746b5d, { mortar: POINTING.pale, high: [0.2, 0.38], long: [0.26, 0.7] }), SOUTH = laid([0x9a8b76, 0xa39682, 0x8c7c68, 0xaea28e, 0x93826c, 0x9f8466, 0x857a6a], 0x988973), HALL = laid([0x8d8272, 0x9a8f7e, 0x80766a, 0xa59985, 0x8a7a68, 0x958a7c], 0x8d8272, { high: [0.2, 0.42], long: [0.3, 0.9] }), COURT = laid([0x94836c, 0x9f8f78, 0x877861, 0xa89882, 0x8f7d66, 0x7e7262], 0x94836d, { split: 0.1, high: [0.22, 0.44], long: [0.32, 0.9] });
const CREAM = { look: of('render', 0xd9cdb6) }, PLAIN = { look: of('render', 0xb3a792) };
const SLATES = { slate: [0x5f574d, 0x676056, 0x565048, 0x6f675b], growth: [0xa87c34, 0xb58a3c, 0x94713a, 0xa08850], wide: 0.3, gauge: 0.2, vary: 0.2 }, COVER = of('slate', 0x625a50), CREST = of('concrete', 0x7d7464), GOLD = of('concrete', 0xa9822f), FLAT = of('concrete', 0x65645e), BOARD = { look: of('boards', 0x8a8274), high: 0.24 };
const roofed = (grown, more) => ({ cover: COVER, slates: { ...SLATES, grown: lichen(grown) }, crest: CREST, barge: BOARD, ...more });
// Openings. sash: four panes one over another, white, sunk in the stone. small: a pair of white casements of small panes. tall: a light glazed straight into dressed stone.
const sash = (u0, u1, y0, y1, more) => ({ u0, u1, y0, y1, style: { split: [], grid: [1, 4] }, make: 'sash', paint: WHITE, frame: 0.07, deep: 0.1, sill: false, ledge: DRESSED, ajar: false, ...more }), small = (u0, u1, y0, y1, more) => ({ u0, u1, y0, y1, style: { split: [0.5], grid: [2, 3] }, make: 'casement', paint: WHITE, frame: 0.07, deep: 0.1, sill: false, ledge: DRESSED, ajar: false, ...more }), cross = (u0, u1, y0, y1, more) => ({ u0, u1, y0, y1, style: { split: [0.5], vent: [0.55, 0.55] }, paint: WHITE, frame: 0.065, deep: 0.13, sill: false, ledge: DRESSED, ajar: false, ...more });
const over = (h, past = 0.2, high = 0.24) => [h.u0 - past, h.u1 + past, h.y1 + 0.01, h.y1 + high]; // a long stone over an opening
const wallOf = (stone, holes = [], more) => ({ stone, holes, block: DRESSED, blocks: holes.map((h) => over(h)), ...more });

// The gable of a wing that `gabledCross` draws: its stones over openings are given in M's own u, which runs the other way there.
const gableOf = (mid, { blocks, ...w }) => ({ ...w, blocks: blocks.map(([a, b, y0, y1]) => [mid - b, mid - a, y0, y1]) });

// ---- The tower -----------------------------------------------------------------------------------------------------
const T = { u0: 4.67, u1: 12.81, o0: -24.36, o1: -16.32, band: 23.1, top: 24.35 };
const south = [{ u0: 4.73, u1: 6.28, y0: 20.72, y1: 21.95, lights: 2, open: [0], seed: 2 }, { u0: 4.63, u1: 6.28, y0: 17.25, y1: 18.48, lights: 2, open: [0], seed: 3 }], east = [{ u0: 4.7, u1: 6.26, y0: 20.8, y1: 21.95, lights: 2, white: [1], open: [1], seed: 4 }, { u0: 2.77, u1: 5.27, y0: 17.3, y1: 18.5, lights: 3, white: [0, 2], open: [0, 2], seed: 5, lintel: [0.3, 0.42] }, { u0: 2.87, u1: 5.33, y0: 13.8, y1: 15.05, lights: 3, white: [], seed: 6, lintel: [0.3, 0.36] }];
function tower(m) {
  const plan = [[T.u0, T.o1], [T.u1, T.o1], [T.u1, T.o0], [T.u0, T.o0]].map(([u, o]) => at(M, u, o)), S = M.across(0, 0, 1), two = (u0, u1, y0, y1) => ({ u0, u1, y0, y1, style: 'one', paint: DRESSED, frame: 0.03, deep: 0.18, sill: false, ledge: DRESSED, ajar: false });
  const low = [two(2.1, 2.5, 17.25, 18.35), two(5.93, 6.33, 13.8, 15)], sashed = { u0: 3.24, u1: 4.96, y0: 10.2, y1: 12.15, style: { split: [0.2, 0.8], grid: [1, 3] }, make: 'sash', paint: WHITE, frame: 0.08, deep: 0.12, sill: false, ledge: PALE, ajar: false };
  parapetBlock(m, plan, { y0: 6, top: T.top, stone: TOWER, dressed: GREYED, band: { y: T.band, out: 0.2, high: 0.25, w: 0.2, every: 0.64 }, strings: [{ y: 18.6, out: 0.09, high: 0.13, gaps: (i) => (i === 1 ? [[2.47, 5.57]] : i === 0 ? [[1.95, 2.65], [4.4, 6.5]] : []) }], sunk: 0.55, roof: FLAT, cope: of('concrete', 0xb5ab98), lining: of('render', 0xe8e7e1), quoin: { high: 0.37, reach: [0.56, 0.34] }, seed: 3,
    walls: [{ y0: 9, holes: [...south.map(stoneHole), ...low], blocks: low.map((h) => over(h, 0.12)) }, { holes: [...east.map(stoneHole), sashed], blocks: [over(sashed, 0.05, 0.1)] }, {}, { y0: 11 }] });
  const a = new Frame(...at(M, T.u0, T.o1), ...M.t), b = new Frame(...at(M, T.u1, T.o1), M.n[0] * -1, M.n[1] * -1); for (const w of south) stoneLights(m, a, 0, { ...w, stone: DRESSED }); for (const w of east) stoneLights(m, b, 0, { ...w, stone: DRESSED });
  if (m.level < 1) return;
  for (const [i, o] of [-24.5, -24.5, -24.5].entries()) { const [x, , z] = M.at(9.6 + i * 0.5, o + 0.15, 0); m.mesh.lathe({ x, z, sides: m.level > 2 ? 12 : 6, rings: [[0.13, T.top + 0.05], [0.14, T.top + 0.12], [0.11, T.top + 0.2], [0.1, T.top + 0.62], [0.13, T.top + 0.66], [0.13, T.top + 0.74], [0.08, T.top + 0.75]], ...of('concrete', 0xb98a55) }); }
  if (m.level < 2) return; m.pipe(M, 5.9 - 0.7, T.o1, 18.7, 22.85, SPOUT); // the white down-pipe, from under the corbels to the string course
  // its foot stands among boulders heaped up against the rock
  heapedWall(m, b, [[-0.3, 0.1, 7.2, 11.2], [3.1, 0.12, 7.4, 10.9]], BOULDERS(7)); heapedWall(m, b, [[5.1, 0.12, 7, 10.8], [8.3, 0.1, 6.4, 10.2]], BOULDERS(11)); heapedWall(m, b, [[3.0, 0.14, 7.2, 10], [5.2, 0.14, 7.2, 10]], BOULDERS(13)); heapedWall(m, a, [[6.3, 0.1, 9, 11.8], [8.3, 0.1, 7.4, 11.5]], BOULDERS(17));
}
const ROCK = hexes([0x838078, 0x74726a, 0x908b80, 0x67655e, 0x7d786d, 0x979184]), BOULDERS = (seed, more) => ({ tones: ROCK, side: 1, wide: 0.5, size: 0.62, seed, shape: { square: 0.55, rough: 0.5, cut: 0.4, sides: [10, 6] }, ...more });

// ---- The passage between the tower and the east gable --------------------------------------------------------------
function passage(m) {
  const u0 = 2.4, u1 = 10.4, o0 = T.o1, o1 = -9.6, sill = 14.05, head = 15.92, GREY = gloss(0x5b6164, 'grey'), { g } = { g: M.across(u1, 0, 1) }, k = -1, r = (o) => k * o;
  const win = { ...small(r(-14.45), r(-15.2), 11.7, 12.7), ledge: null };
  laidWall(m, g, { u0: r(o1), u1: r(o0), y0: 9.2, top: [[r(o1), 13.5], [r(o0), 13.5]] }, wallOf(TOWER, [win], { blocks: [over(win, 0.25, 0.32)] }), 1, 21);
  m.box(g, r(o1), r(o0), -0.2, 0.06, 13.42, 13.5, DRESSED, { under: true }); m.box(g, r(o1), r(o0), -0.25, 0.01, 13.5, 13.95, PALE); m.box(g, r(o1), r(o0), -0.25, 0.07, 13.95, sill, DRESSED, { under: true });
  const posts = [-10.4, -10.95, -11.5, -11.85, -12.35, -12.85, -13.4, -13.7, -14.2, -14.7, -15.25].map(r);
  if (m.level < 1) m.window(g, -0.02, { u0: r(o1), u1: r(o0), y0: sill, y1: head, style: 6, paint: GREY }); else m.lightWall(g, -0.06, { u0: r(o1), u1: r(o0), y0: sill, y1: head, at: posts, rail: 15.45, w: 0.07, look: GREY, ajar: [3, 7, 8], sill: 0.05, seed: 23 });
  m.flat(M, [[u0, o0, 16.28], [u1 + 0.3, o0, 16.28], [u1 + 0.3, o1, 16.28], [u0, o1, 16.28]], [0, 0, 1], { ...FLAT, whole: true }); m.box(g, r(o1), r(o0), -0.3, 0.32, head, 16.27, of('render', 0x3c4144), { under: true });
  laidFlank(m, M, u0, -1, { o0: -18.7, o1, y0: 12.3, top: 16.26 }, wallOf(COURT), 25); m.flat(M, [[u0, -18.7, 16.28], [T.u0, -18.7, 16.28], [T.u0, o0, 16.28], [u0, o0, 16.28]], [0, 0, 1], FLAT);
}

// ---- The south range: the east end, its gable to the south, the long middle with the verandah, the west gable --------
function southRange(m) {
  const e1 = sash(-7.42, -6.85, 16.55, 17.75), e2 = sash(-7.42, -6.9, 13.6, 14.85), f1 = sash(8.75, 9.25, 16.55, 17.7), tall = { u0: 9.05, u1: 9.7, y0: 13.35, y1: 14.85, style: 2, paint: DRESSED, frame: 0.05, deep: 0.15, sill: false, ledge: DRESSED, ajar: false }, cellar = { u0: 9, u1: 9.75, y0: 11.6, y1: 12.7, style: 'one', paint: OLDSPOUT, deep: 0.25, sill: false, ajar: false };
  gabledBlock(m, M, { u0: 6.3, u1: 11.08, ridge: [-7.24, 20.34], front: { o: -4.85, eave: [-4.52, 18.4] }, back: { o: -9.63, eave: [-9.96, 18.4] }, foot: 9.4, over: [0, 0.12], ...roofed({ ridge: 0.12, right: 0.9, all: 0.03, long: 4.8, seed: 3 }), spout: OLDSPOUT, seed: 31, walls: { front: wallOf(SOUTH, [f1, tall, cellar]), back: wallOf(EAST), right: wallOf(EAST, [e1, e2], { blocks: [over(e1, 0.2, 0.2), over(e2, 0.17, 0.2)] }) } });
  const s1 = sash(5.95, 6.5, 16.65, 17.85), s2 = sash(5.9, 6.5, 13.45, 14.75), b1 = sash(-2.9, -2.35, 16.6, 17.75), b2 = cross(-3.5, -2.4, 13.5, 14.85);
  gabledCross(m, M, { way: 1, mid: 6.25, half: 1.99, from: -7, to: -0.62, top: 20.09, eave: [2.32, 18.33], foot: 9.2, over: 0.12, ...roofed({ ridge: 0.5, right: 0.35, all: 0.03, long: 6.4, seed: 5 }), spout: OLDSPOUT, seed: 37, walls: { low: wallOf(SOUTH), high: wallOf(SOUTH, [b1, b2], { blocks: [over(b1), [-3.65, -2.25, 14.87, 15.3]] }), end: gableOf(6.25, wallOf({ ...SOUTH, mortar: POINTING.pale }, [s1, s2])) } });
  // the middle, whose ridge lies a little further out and higher than the east end's
  const mid = [sash(-2.54, -2.05, 16.69, 17.62), cross(-0.21, 0.73, 16.64, 17.77), sash(2.47, 3.02, 16.64, 17.72)];
  gabledBlock(m, M, { u0: -6.4, u1: 6.3, ridge: [-5.6, 20.8], front: { o: -2.35, eave: [-2.0, 18.42] }, back: { o: -9.4, eave: [-9.7, 18.3] }, foot: 12, over: [0, 0.05], ...roofed({ ridge: 0.06, all: 0.03, long: 12.7, seed: 7 }), spout: SPOUT, seed: 41, walls: { front: wallOf(SOUTH, mid, { blocks: [over(mid[0], 0.15), [-0.71, 1.13, 17.79, 18.13], over(mid[2], 0.3, 0.3)] }), back: wallOf(COURT), right: wallOf(COURT) } });
  const l1 = cross(-6.9, -5.85, 16.65, 17.85), l2 = cross(-7.1, -5.75, 13.6, 15.1);
  gabledCross(m, M, { way: 1, mid: -6.39, half: 2.99, from: -5.5, to: 2.0, top: 20.62, eave: [3.32, 18.47], foot: 11.8, over: 0.12, ...roofed({ ridge: 0.1, all: 0.03, long: 7.5, seed: 9 }), spout: SPOUT, seed: 43, walls: { low: null, high: wallOf(SOUTH), end: gableOf(-6.39, wallOf(SOUTH, [l1, l2], { blocks: [over(l1, 0.2, 0.26), over(l2, 0.25, 0.34)] })) } });
  verandah(m);
  if (m.level < 1) return; // pots and a small stack on the slope
  laidStack(m, M, { u0: 0.35, u1: 1.05, o0: -8.35, o1: -7.75, y0: 18.6, y1: 20.5 }, { stone: HALL }, { look: GREYED, high: 0.1, over: 0.06 }, [[0.7, -8.05, 'red']], of('concrete', 0xb0503a), 47);
  if (m.level < 2) return; m.pipe(M, 4.15, -2.35, 16.3, 18.3, SPOUT); m.pipe(M, 10.85, -4.85, 9.8, 18.2, OLDSPOUT); m.pipe(M, 8.1, -0.62, 9.6, 18.1, OLDSPOUT); m.pipe(M, -3.5, 2.0, 12.4, 18.3, SPOUT);
  ivyCoat(m, M, { u0: -8.6, u1: -7.05, y0: 12.3, y1: 16.9, o: 2.02, looks: OLDIVY, shade: BEHIND, spread: shag(-8.6, -7.05, 16.6, 5), seed: 5 }); ivyCoat(m, M, { u0: -5.6, u1: -3.4, y0: 12.3, y1: 16.9, o: 2.02, looks: OLDIVY, shade: BEHIND, spread: shag(-5.6, -3.3, 16.8, 7), seed: 7 }); ivyCoat(m, M, { u0: -7.3, u1: -5.3, y0: 15.55, y1: 16.9, o: 2.02, looks: OLDIVY, shade: BEHIND, spread: (u, y) => 1.1 - Math.abs(y - 16.05) * 1.5, seed: 9 });
}

// The verandah before the middle: dressed stone with glass between its piers, a door at its west end, a rolled awning and a nearly flat leaded roof.
function verandah(m) {
  const u0 = -3.4, u1 = 4.3, o = 0.45, back = -2.35, head = 15.15, door = { u0: -3.3, u1: -2.55, y0: 12.45, y1: 14.55, style: 'door', leaf: 'glazed', paint: DARK, sill: false, deep: 0.18, step: false }, glass = (a, b) => ({ u0: a, u1: b, y0: 13.55, y1: head, style: 'one', paint: PALE, frame: 0.03, deep: 0.2, sill: false, ajar: false, make: 'casement' });
  const holes = [door, glass(-2.25, -1.6), glass(-0.9, -0.33), glass(-0.17, 0.52), glass(0.68, 1.35), glass(1.95, 2.63), glass(2.77, 3.42)];
  laidWall(m, M, { u0, u1, o, y0: 11.9, top: [[u0, 15.4], [u1, 15.4]] }, { look: LIME, stain: { much: 0.2 }, holes }, 1, 51); laidFlank(m, M, u1, 1, { o0: back, o1: o, y0: 11.9, top: 15.4 }, { look: LIME }, 53); laidFlank(m, M, u0, -1, { o0: back, o1: o, y0: 11.9, top: 15.4 }, { look: LIME }, 54);
  m.box(M, u0 - 0.12, u1 + 0.12, back, o + 0.12, 15.4, 15.95, PALE, { under: true }); m.flat(M, [[u0 - 0.15, back, 16.35], [u1 + 0.15, back, 16.35], [u1 + 0.15, o + 0.18, 16.02], [u0 - 0.15, o + 0.18, 16.02]], [0, 0.1, 1], { ...LEADEN, whole: true }); for (const u of [u0 - 0.15, u1 + 0.15]) m.flat(M, [[u, back, 15.95], [u, o + 0.18, 15.95], [u, o + 0.18, 16.02], [u, back, 16.35]], [u < 0 ? -1 : 1, 0, 0], LEADEN);
  if (m.level < 2) return; for (let u = u0 + 0.5; u < u1; u += 0.62) m.mesh.bar(M.at(u, back, 16.37), M.at(u, o + 0.17, 16.04), 0.018, LEADEN, 5);
  m.mesh.bar(M.at(-2.3, o + 0.14, 15.28), M.at(u1 - 0.1, o + 0.14, 15.28), 0.075, of('render', 0xe3dccb), 8); m.box(M, u0 - 0.13, u1 + 0.13, o + 0.1, o + 0.2, 15.9, 16.02, SPOUT, { under: true });
  m.box(M, -2.35, u1, o - 0.02, o + 0.08, 13.42, 13.55, PALE, { under: true }); for (const [a, b] of [[-1.5, -1.05], [1.4, 1.9], [3.5, 4.3]]) block(m, M, a, b, o - 0.02, o + 0.05, 12, 15.38, PALE, { c: 0.02 });
}

// ---- The hall wing -------------------------------------------------------------------------------------------------
function hall(m) {
  const clere = [11.4, 12.8, 14.2, 15.6, 17].map((c) => ({ u0: c - 0.28, u1: c + 0.28, y0: 18.45, y1: 19.3, style: 'one', paint: DRESSED, frame: 0.05, deep: 0.12, sill: false, ajar: false })), side = (o0, o1, y0, y1) => ({ u0: o0, u1: o1, y0, y1, style: { split: [0.5] }, paint: DRESSED, frame: 0.05, deep: 0.14, sill: false, ledge: DRESSED, ajar: false });
  const big = [{ u0: 5.8, u1: 8.05, y0: 13.5, y1: 15.45 }, { u0: 13.15, u1: 15.4, y0: 13.45, y1: 15.7 }].map((h) => ({ ...h, deep: 0.25 })), ends = [side(0.95, 1.7, 18.37, 19.14), side(-7.35, -6.3, 18.5, 19.13)];
  gabledBlock(m, W, { u0: 3.07, u1: 10.6, ridge: [-2.34, 19.57], front: { o: 3.0, eave: [3.3, 17.37] }, back: { o: -7.3, eave: [-7.6, 17.45] }, foot: 11.8, over: [0.1, 0], ...roofed({ ridge: 0.08, left: 0.06, all: 0.03, long: 7.5, seed: 11 }), barge: { look: of('boards', 0x6c6458), high: 0.14 }, spout: SPOUT, seed: 61, walls: { front: wallOf(HALL, [stoneHole(big[0])], { blocks: [] }), back: wallOf(COURT), left: CREAM } });
  gabledBlock(m, W, { u0: 10.55, u1: 18.58, ridge: [-2.18, 22.22], front: { o: 2.62, eave: [2.9, 19.6] }, back: { o: -7.9, eave: [-8.17, 19.15] }, foot: 11.8, over: [0.12, 0.12], ...roofed({ ridge: 0.22, left: 0.12, right: 0.95, all: 0.03, long: 8, seed: 13 }), barge: { look: of('boards', 0x6c6458), high: 0.14 }, spout: SPOUT, seed: 67, walls: { front: { ...wallOf(HALL, [stoneHole(big[1]), ...clere]), blocks: [] }, back: wallOf(COURT), left: { ...CREAM, holes: ends, block: DRESSED, blocks: ends.map((h) => over(h, 0.14, 0.18)) }, right: wallOf(HALL) } });
  for (const [h, o, past] of [[big[0], 3.0, [5.1, 8.6]], [big[1], 2.62, [12.75, 15.9]]]) { // three lights between slim mullions, all in pale dressed stone
    stoneLights(m, W, o, { ...h, lights: 3, mullion: 0.2, lintel: [0.02, 0.02], slab: 0.16, white: [], stone: FRAMED, seed: o }); if (m.level < 1) continue; const q = (a, b, y0, y1) => m.box(W, a, b, o - 0.05, o + 0.05, y0, y1, FRAMED, { under: true }); q(h.u0 - 0.28, h.u0, 13.25, h.y1); q(h.u1, h.u1 + 0.28, 13.25, h.y1); q(past[0], past[1], h.y1, h.y1 + 0.5); q(past[0] + 0.1, past[1] - 0.1, h.y1 + 0.5, h.y1 + 0.95);
  }
  if (m.level > 0.5) { const q = (a, b, y0, y1) => m.box(W, a, b, 2.57, 2.7, y0, y1, FRAMED, { under: true }); q(10.55, 18.5, 17.95, 18.42); let a = 10.55; for (const h of [...clere, { u0: 18.5 }]) { q(a, h.u0, 18.42, 19.5); a = h.u1; } }
  laidStack(m, W, { u0: 10.5, u1: 11.3, o0: -3.25, o1: -2.0, y0: 20.5, y1: 23.75 }, { stone: HALL }, { look: GOLD, high: 0.14, over: 0.09 }, [[10.9, -2.95, 'red'], [10.9, -2.4, 'red']], of('concrete', 0xa66a40), 71);
  laidStack(m, W, { u0: 17.75, u1: 18.35, o0: -2.5, o1: -1.85, y0: 21.3, y1: 23.9 }, { stone: HALL }, { look: GOLD, high: 0.14, over: 0.08 }, [[18.05, -2.17, 'short']], of('concrete', 0xb98a3a), 73);
  if (m.level < 2) return; m.pipe(W, 10.7, 3.02, 12.3, 17.2, SPOUT); m.pipe(W, 18.3, 2.62, 12.3, 19.4, SPOUT);
  ivyCoat(m, W, { u0: 15.75, u1: 18.1, y0: 12.3, y1: 17.9, o: 2.64, looks: OLDIVY, shade: BEHIND, spread: shag(15.75, 18.3, 17.6, 11), seed: 11 }); ivyCoat(m, W, { u0: 10.1, u1: 12.7, y0: 12.3, y1: 17, o: 3.0, spread: (u, y) => 1.05 - Math.abs(u - 11.3) * 0.5 - Math.max(0, y - 15.5) * 0.5, looks: BUDDED, shade: BEHIND, leaves: 120, seed: 13 }); ivyCoat(m, W, { u0: 8.7, u1: 10.3, y0: 12.3, y1: 17, o: 3.02, spread: (u, y) => 0.9 - Math.abs(u - 9.5) * 0.7 - Math.max(0, y - 14.5) * 0.3, looks: BUDDED, shade: BEHIND, leaves: 90, seed: 15 });
}
const BEHIND = of('render', 0x2c2b1c), OLDIVY = [0x3b3d24, 0x46452b, 0x343820, 0x544e33, 0x5a5036, 0x40442a].map((h) => of('render', h)), shag = (a, b, top, n) => (u, y) => 1.5 - 1.6 * Math.max(0, Math.abs((u - (a + b) / 2) / ((b - a) / 2)) - 0.62 + 0.22 * Math.sin(y * 2.3 + n) + 0.12 * Math.sin(y * 5.1 + n)) ** 1.2 * 2.2 - Math.max(0, y - top + 0.9 + 0.4 * Math.sin(u * 3.1 + n)) * 1.3; // old ivy with a ragged edge
const BUDDED = [0x5c5a3a, 0x6b5a42, 0x4d5632, 0x75604c, 0x8f5c6c, 0x6a6040, 0x5f5040].map((h) => of('render', h));

// The glass house against the hall's west gable, and the lean-to beside it between rough walls of boulders.
function glassHouses(m) {
  const u0 = -0.5, u1 = 3.07, o0 = -3.85, o1 = 3.85, high = 17.05, low = 15.3, G = W.across(u0, 0, -1), DIM = gloss(0x3c4446, 'varnish'), RUB = of('rubble', 0x8f8778);
  // its west front: a white base, and sashes of small panes either side of two great plain ones
  const lights = [[-3.3, -2.45, 2], [-2.15, -1.75, 1], [-1.4, 0.55, 0], [0.9, 1.3, 1], [1.65, 2.75, 2]].map(([a, b, n]) => ({ u0: a, u1: b, y0: 13.2, y1: 15.05, style: n ? { split: [], grid: [n, 4] } : { split: [0.5] }, make: 'casement', paint: WHITE, frame: 0.06, deep: 0.06, sill: false, ajar: false }));
  laidWall(m, G, { u0: o0, u1: 3.1, y0: 11.6, top: [[o0, low], [3.1, low]] }, { look: WHITE, holes: lights }, 1, 81);
  m.wall(W.back(0, 0), { u0: -u1, u1: -u0, o: -o0, y0: 11.6, top: [[-u1, high - 0.05], [-u0, low]], look: WHITE });
  const slope = (f, a, b, t, foot, n) => { // dark glass between white bars
    m.flat(f, [[a, ...t], [b, ...t], [b, ...foot], [a, ...foot]], [0, Math.sign(foot[0] - t[0]) * 0.4, 1], { ...DIM, whole: true }); m.flat(f, [[a, t[0], t[1] - 0.05], [b, t[0], t[1] - 0.05], [b, foot[0], foot[1] - 0.05], [a, foot[0], foot[1] - 0.05]], [0, 0, -1], { ...WHITE, whole: true }); const skip = m.level < 1 ? 3 : 1;
    for (let i = 0; i <= n; i += skip) { const u = a + ((b - a) * i) / n, h = m.level < 2 ? 0.085 : 0.04; m.flat(f, [[u - h, t[0], t[1] + 0.05], [u + h, t[0], t[1] + 0.05], [u + h, foot[0], foot[1] + 0.05], [u - h, foot[0], foot[1] + 0.05]], [0, Math.sign(foot[0] - t[0]) * 0.4, 1], WHITE); if (m.level > 1) for (const s of [-1, 1]) m.flat(f, [[u + s * h, t[0], t[1]], [u + s * h, foot[0], foot[1]], [u + s * h, foot[0], foot[1] + 0.05], [u + s * h, t[0], t[1] + 0.05]], [s, 0, 0], WHITE); }
    if (m.level > 0.5) { m.box(f, a - 0.05, b + 0.05, Math.min(foot[0], foot[0] + 0.08 * Math.sign(foot[0] - t[0])), Math.max(foot[0], foot[0] + 0.08 * Math.sign(foot[0] - t[0])), foot[1] - 0.12, foot[1] + 0.06, WHITE, { under: true, back: true }); m.box(f, a - 0.03, b + 0.03, t[0] - 0.05, t[0] + 0.05, t[1] - 0.04, t[1] + 0.09, WHITE, { back: true }); }
  };
  slope(G, o0 - 0.05, o1 + 0.1, [-(u1 - u0), high], [0.12, low], 16);
  // its south end: boulders built up round a glazed door and a window over it
  const door = { u0: 1.55, u1: 2.55, y0: 12.45, y1: 14.5, style: { split: [0.5], grid: [2, 4] }, make: 'casement', paint: gloss(0xa9bccb), frame: 0.07, deep: 0.2, sill: false, ajar: false }, up = { u0: 1.6, u1: 2.5, y0: 14.75, y1: 15.75, style: { split: [0.5] }, paint: gloss(0x6d93b8), frame: 0.06, deep: 0.2, sill: false, ajar: false };
  m.wall(W, { u0, u1: 3.9, o: o1 - 0.25, y0: 10.5, top: [[u0, low], [u1, high], [3.9, high]], look: RUB, holes: [door, up] }); m.wall(W.across(3.9, 0, 1), { u0: -o1 + 0.25, u1: -2.9, y0: 11, top: [[-o1 + 0.25, high], [-2.9, high]], look: RUB }); m.wall(G, { u0: 3.1, u1: o1 - 0.25, y0: 10.5, top: [[3.1, low], [o1 - 0.25, low]], look: RUB }); m.flat(W, [[u1, 2.9, high], [3.9, 2.9, high], [3.9, o1 - 0.25, high], [u1, o1 - 0.25, high]], [0, 0, 1], RUB);
  const B = (line, seed, more) => heapedWall(m, W, line.map(([u, o, a, b]) => [u, o, a, b]), BOULDERS(seed, { size: 0.5, wide: 0.45, ...more }));
  B([[2.62, o1 - 0.12, 11.6, 17.0], [3.95, o1 - 0.12, 11.6, 17.1]], 91); B([[3.98, o1 - 0.1, 11.6, 17.1], [3.98, 2.95, 11.6, 17.1]], 92, { side: -1 }); B([[-0.6, o1 - 0.12, 11, 15.2], [1.5, o1 - 0.12, 11, 16.1]], 93); B([[1.5, o1 - 0.1, 14.5, 14.75], [2.65, o1 - 0.1, 14.5, 14.75]], 94); B([[1.5, o1 - 0.1, 15.75, 16.3], [2.65, o1 - 0.1, 15.75, 16.8]], 95); B([[u0 - 0.1, 3.1, 11, 15.2], [u0 - 0.1, o1, 11, 15.2]], 96);
  // the lean-to: dark glass both ways from a ridge, a tall window to the south, the rest boulders
  const L = { u0: -4.3, u1: 3.0, r: -6.5, f: -5.2, b: -7.9, top: 17.55, low: 16.4 }, tall = { u0: -2.05, u1: -0.5, y0: 13.4, y1: 16.2, style: { split: [0.33, 0.67], vent: [0.62, 0.62, 0.62] }, paint: gloss(0x9a9c96), frame: 0.06, deep: 0.2, sill: false, ajar: false };
  slope(W, L.u0 + 0.3, L.u1, [L.r, L.top], [L.f, L.low], 11); slope(W, L.u0 + 0.3, L.u1, [L.r, L.top], [L.b, L.low - 0.05], 11);
  m.wall(W, { u0: L.u0, u1: L.u1, o: L.f - 0.15, y0: 11, top: [[L.u0, L.low - 0.08], [L.u1, L.low - 0.08]], look: RUB, holes: [tall] }); m.wall(W.across(L.u0, 0, -1), { u0: L.b, u1: L.f - 0.15, y0: 10.8, top: [[L.b, L.low], [L.r, L.top], [L.f - 0.15, L.low]], look: RUB }); m.wall(W.back(0, 0), { u0: -L.u1, u1: -L.u0, o: -L.b - 0.15, y0: 11, top: [[-L.u1, L.low - 0.1], [-L.u0, L.low - 0.1]], look: RUB });
  B([[L.u0 - 0.1, L.f - 0.02, 11.2, 16.35], [tall.u0, L.f - 0.02, 11.6, 16.3]], 101, { size: 0.58 }); B([[tall.u1, L.f - 0.02, 11.8, 16.3], [0.6, L.f - 0.02, 11.8, 16.3]], 102); B([[L.u0 - 0.1, L.b, 11, 16.2], [L.u0 - 0.1, L.r, 11, 17.5]], 103); B([[L.u0 - 0.1, L.r, 11, 17.5], [L.u0 - 0.1, L.f, 11, 16.3]], 104); B([[tall.u0, L.f, 11.9, 13.3], [tall.u1, L.f, 11.9, 13.3]], 105);
  if (m.level < 1) return; m.flat(W, [[u0, o0, 12.55], [u1, o0, 12.55], [u1, o1 - 0.3, 12.55], [u0, o1 - 0.3, 12.55]], [0, 0, 1], of('concrete', 0x8d8478));
}

// ---- Round the court ------------------------------------------------------------------------------------------------
function court(m) {
  const C = [[-481.3, -4277.3], [-471.2, -4276.8], [-470.9, -4291.5], [-479.6, -4291.3], [-481.3, -4285.2]], up = [small(4.9, 6.05, 19.95, 20.85), small(7.95, 9.1, 19.95, 20.85)], dressed = GREYED;
  parapetBlock(m, C, { y0: 12.3, top: 21.5, stone: COURT, quoin: null, sunk: 0.12, thick: 0.25, roof: FLAT, cope: DRESSED, walls: [{ y0: 17 }, { y0: 12.5, holes: up }, {}, {}, {}], seed: 101 });
  const ring = [at(D, 1.05, 0), at(D, 11.3, 0), [-477.5, -4291], [-478, -4294.4], [-484.6, -4299.4]], wd = [small(1.72, 2.5, 18.95, 20.06), small(3.45, 4.35, 18.95, 20.08), small(5.99, 6.88, 18.95, 20.1), small(9.64, 10.5, 18.95, 20.1), small(1.55, 2.2, 16.8, 17.7)].map((h) => ({ ...h, u0: h.u0 - 1.05, u1: h.u1 - 1.05 }));
  parapetBlock(m, ring, { y0: 12.3, top: 20.72, stone: COURT, quoin: null, sunk: 0.12, thick: 0.25, roof: FLAT, walls: [{ holes: wd, blocks: wd.map((h) => over(h, 0.14, 0.2)) }, { none: true }, { y0: 18 }, {}, { none: true }], seed: 111 });
  // the block at the corner, with corbels under its parapet, and its back part beside the big chimney
  const sw = [-493.72, -4291.15], se = [-488.75, -4290.75], wb = [small(2.02, 3.05, 19.75, 20.82, { style: { split: [0.5], grid: [2, 4] } }), small(1.98, 3.12, 17.15, 18.5, { style: { split: [0.5], grid: [2, 4] } })];
  parapetBlock(m, [sw, se, [-488.6, -4299.2], [-493.6, -4299.4]], { y0: 12.3, top: 21.75, stone: COURT, dressed, band: { y: 21.1, out: 0.14, high: 0.2, w: 0.17, every: 0.5 }, sunk: 0.14, thick: 0.25, roof: FLAT, walls: [{ holes: wb, blocks: wb.map((h) => over(h, 0.16, 0.24)) }, { y0: 12.3 }, {}, { y0: 14 }], seed: 121 });
  parapetBlock(m, [[-488.9, -4298], [-483.9, -4298], [-483.9, -4302.3], [-488.9, -4302.3]], { y0: 12.2, top: 21.72, stone: COURT, quoin: null, sunk: 0.1, thick: 0.25, roof: FLAT, seed: 131 });
  m.flat(new Frame(0, 0, 1, 0), [[-488.6, -4299.6, 21.66], [-485.3, -4299.6, 21.66], [-485.3, -4302.2, 22.3], [-488.6, -4302.2, 22.3]], [0, 0.3, 1], { ...FLAT, whole: true }); m.box(new Frame(0, 0, 1, 0), -488.7, -485.2, -4302.35, -4302.15, 21.5, 22.34, COURT.look, { back: true }); for (const x of [-488.6, -485.3]) m.flat(new Frame(0, 0, 1, 0), [[x, -4299.6, 21.6], [x, -4302.2, 21.6], [x, -4302.2, 22.3], [x, -4299.6, 21.66]], [x < -487 ? -1 : 1, 0, 0], COURT.look);
  const lo = [small(5.75, 6.7, 17.2, 18.3)]; parapetBlock(m, [[-500.7, -4291.7], sw, [-493.6, -4299.6], [-500.7, -4300]], { y0: 12.5, top: 19.72, stone: COURT, quoin: null, sunk: 0.1, thick: 0.25, roof: FLAT, walls: [{ holes: lo }, { none: true }], seed: 141 });
  // the turret
  const c = [-494.5, -4298.75], t = [0.9967, 0.0802], q = new Frame(...c, ...t), sq = (h) => [[-h, h], [h, h], [h, -h], [-h, -h]].map(([u, o]) => at(q, u, o)), slit = { u0: 1.1, u1: 1.5, y0: 23.05, y1: 23.45, style: 'one', paint: DARK, deep: 0.12, sill: false, ajar: false };
  parapetBlock(m, sq(1.27), { y0: 12.5, top: 23.85, stone: COURT, dressed, band: { y: 22.95, out: 0.24, high: 0.24, w: 0.17, every: 0.44 }, sunk: 0, roof: DARK, cope: COURT.look, seed: 151 }); if (m.level > 0.5) m.window(q, 1.53, { ...slit, u0: -0.15, u1: 0.25 });
  hippedRoof(m, q, { u0: -1.52, u1: 1.52, o0: 1.52, o1: -1.52, R: [[0, 0], [0, 0]], top: 27.0, eave: 23.95, over: 0.14, slate: [0x6a6f72, 0x62676b, 0x73777a, 0x5c6165], growth: [0x8a8672], grown: lichen({ ridge: 0.05, all: 0.03 }), wide: 0.26, gauge: 0.19, hips: (s) => (s === 'ridge' ? null : of('concrete', 0x777b7c)), seed: 153 });
  m.mesh.bar(q.at(0, 0, 26.9), q.at(0, 0, 27.45), m.level < 1 ? 0.06 : 0.035, { ...LEADEN, whole: true }, 5);
  // the slated range north of the light well, the chimneys on the flat roofs, a hatch and vents
  gabledBlock(m, M, { u0: -6.6, u1: T.u0, ridge: [-21.7, 20.8], front: { o: -18.7, eave: [-18.5, 19.45] }, back: { o: -24.35, eave: [-24.65, 19.35] }, foot: 12.2, over: [0.1, 0], ...roofed({ ridge: 0.2, all: 0.05, long: 11, seed: 15 }), spout: OLDSPOUT, seed: 161, walls: { front: wallOf(COURT), back: wallOf(COURT), left: wallOf(COURT) } });
  const V = new Frame(-481.05, -4285.95, 1, 0), stack = (x, z, hw, hd, y0, y1, pots, clay, seed, stone = COURT) => laidStack(m, V, { u0: x + 481.05 - hw, u1: x + 481.05 + hw, o0: z + 4285.95 - hd, o1: z + 4285.95 + hd, y0, y1 }, { stone }, { look: GREYED, high: 0.12, over: 0.08 }, pots.map((k) => [x + 481.05, z + 4285.95, k]), clay, seed), RED = of('concrete', 0xb5492f);
  stack(-481.05, -4285.8, 0.46, 0.42, 20, 22.2, ['red'], RED, 171); stack(-479.25, -4290.5, 0.38, 0.34, 21, 22.15, [], RED, 173); stack(-476.5, -4290.4, 0.34, 0.3, 21, 22, [], RED, 175); stack(-484.15, -4299.3, 0.72, 1.0, 20.5, 23.95, ['short', 'red'].slice(0, 1), of('concrete', 0x9a8f7c), 177);
  flagstaff(m, M, -2.3, -11.6, 21.3, 28, { flag: [1.5, 0.9], turn: 2.5, r: 0.075 });
  if (m.level < 1) return; m.box(V, 4.5, 5.35, 5.2, 6.4, 21.38, 21.62, of('render', 0x4c5356), { back: true }); m.mesh.bar([-475.2, 21.3, -4287.4], [-475.2, 22.15, -4287.4], 0.09, of('render', 0xd9d9d3), 8); for (const [x, z] of [[-492, -4294.6], [-489.9, -4294.2]]) m.box(V, x + 481.05 - 0.4, x + 481.05 + 0.4, z + 4285.95 - 0.3, z + 4285.95 + 0.3, 21.6, 21.82, of('render', 0xb9bdba), { back: true });
  for (const [x, z, r, h] of [[-486.6, -4300.6, 0.2, 0.8], [-485.6, -4300.9, 0.24, 1.0], [-485.1, -4301.4, 0.18, 0.7]]) m.mesh.bar([x, 21.6, z], [x, 21.6 + h, z], r, of('concrete', 0xb5ab98), 8); // tall pots and a cowl beside the big chimney
}

// ---- The garden pavilion, and behind it the square one with its range -------------------------------------------------
function pavilions(m) {
  const glass = { u0: -0.95, u1: 1.1, y0: 17.65, y1: 19.5, style: { split: [0.5], vent: [0.34, 0.34] }, paint: WHITE, frame: 0.12, deep: 0.1, sill: false, ajar: false }, run = { slate: [0x655b50, 0x6e6458, 0x5b5249, 0x756b5e], growth: [0x8d8660, 0x9a8a50] };
  gabledCross(m, P, { way: 1, mid: 0, half: 3.25, from: -9.9, to: -1.5, top: 22.05, eave: [3.62, 20.3], foot: 13, over: 1.5, cover: COVER, slates: { ...SLATES, ...run, grown: lichen({ ridge: 0.15, left: 0.3, all: 0.06, long: 11, seed: 17 }) }, crest: CREST, barge: { look: of('boards', 0x8a8476), high: 0.16 }, spout: OLDSPOUT, seed: 181, walls: { low: wallOf(COURT), high: wallOf(COURT), end: wallOf(COURT, [glass], { blocks: [[-1.1, 1.25, 19.52, 19.75]] }) } });
  laidWall(m, P.back(0, 0), { u0: -3.25, u1: 3.25, o: 9.9, y0: 13, top: [[-3.25, 20.4], [0, 21.95], [3.25, 20.4]] }, wallOf(COURT), 1, 183);
  for (const u of [-3.25, 2.85]) m.box(P, u, u + 0.4, -1.5, -0.25, 16.5, 20.25, COURT.look, { back: true });
  laidStack(m, P, { u0: -0.55, u1: 0.5, o0: -10, o1: -9.3, y0: 20.5, y1: 23.5 }, { stone: COURT }, { look: GREYED, high: 0.12, over: 0.05 }, [[-0.2, -9.65, 'short']], of('concrete', 0xa66a40), 187);
  if (m.level > 0.5) for (let i = 0; i < 4; i++) m.box(P, -1.2 - i * 0.2, 1.4 + i * 0.25, -1.5, -0.9 + i * 0.32, 16.6, 17.6 - i * 0.17, of('concrete', 0x8f8878));
  gabledBlock(m, F, { u0: 0, u1: 13.4, ridge: [0, 18.0], front: { o: 2.5, eave: [2.8, 16.1] }, back: { o: -2.5, eave: [-2.8, 16.1] }, foot: 11.5, over: [0.12, 0.12], ...roofed({ ridge: 0.1, all: 0.06, long: 13, seed: 19 }), spout: OLDSPOUT, seed: 191, walls: { front: wallOf(COURT), back: wallOf(COURT), left: wallOf(COURT), right: wallOf(COURT) } });
  const q = new Frame(-504.7, -4319.9, 0.9967, 0.0802), h = 2.45; parapetBlock(m, [[-h, h], [h, h], [h, -h], [-h, -h]].map(([u, o]) => at(q, u, o)), { y0: 9.3, top: 18.5, stone: COURT, sunk: 0, roof: DARK, cope: COURT.look, seed: 201 });
  hippedRoof(m, q, { u0: -h, u1: h, o0: h, o1: -h, R: [[-0.25, 0], [0.25, 0]], top: 22.05, eave: 18.62, over: 0.2, slate: [0x6a6f72, 0x62676b, 0x73777a, 0x5c6165], growth: [0x8a8672], grown: lichen({ ridge: 0.05, all: 0.04 }), wide: 0.27, gauge: 0.2, hips: () => of('concrete', 0x777b7c), seed: 203 });
  if (m.level > 0.5) for (const u of [-0.25, 0.25]) m.mesh.bar(q.at(u, 0, 22), q.at(u, 0, 22.6), 0.03, LEADEN, 5);
}

const house = (year) => [southRange, hall, glassHouses, court, pavilions, passage, ...(year >= 1891 ? [tower] : [])].map((part) => (m) => part(uncutWalls(m))).concat(abbeyGarden);
export const trescoAbbeyNear = (mesh, level, b, Make = Maker, year = 2026) => built(...house(year))(mesh, level, b, Make); // the tower is of 1891
export const TRESCO_ABBEY = { 232665378: trescoAbbeyNear };
