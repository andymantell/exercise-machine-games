// The big granite house at Old Town beach, St Mary's, with its white half beside it and the low glazed rooms round that, behind the slip and the white house (OpenStreetMap 233166473), and the red-brown shed in its yard (993655870).
// Read from P240, P1115, P1650 and P241, the four cameras solved together with the houses in front of it; the shed from P536. Its roofs are the laser survey's: four hipped ones running into each other, two flat leads behind them.
// M: u runs along the granite front from its west corner, o out to the sea. S: along the shed's front from its north end, o out to the yard. Heights are above mean sea level.
// Judged, as no photograph found shows them: everything behind (the two low ones there and the windows are guesses on the survey's shape), the south-east side, and the scoring in the cement of the west wall.
import { built, gloss, hexes, of, stretch } from '../kit/basics.js';
import { brickStack, chance } from '../kit.js';
import { Frame } from '../parts.js';
import { eaveGutter, pipeRun } from '../kit/fittings.js';
import { looseHedge } from '../kit/planting.js';
import { edgedFelt, feltedSlope, hippedRoof } from '../kit/roofs.js';
import { steppedLean } from '../kit/porches.js';
import { backBlock, laidWall, uprightBoards } from '../kit/walls.js';
import { boxSash, casement, framedScreen, hoodedBay, sills } from '../kit/windows.js';

export const M = new Frame(1411.467, -145.488, 0.4805, 0.8770), S = new Frame(1412.9, -168.1, 0, 1);
const W = 9.53, R = 16.63, IN = -0.53, FOOT = 7.3, EAVE = 13.55, WEAVE = 13.45, BACK = -9.65, DEEP = -15.75, SIX = 6.0;
const WHITE = gloss(0xf3f4f2), PLAIN = of('render', 0xf3f1ea), CREAMY = of('render', 0xe3dfd3), CEMENT = { look: of('render', 0xa6a49b), stain: { marks: [0x8d897d, 0x7f7b70, 0xb0aca0], much: 0.3 }, lines: [11.55, 12.0, 12.45, 12.9], drip: of('render', 0x979387) }, IRON = gloss(0x2c2d2c, 'black'), LEAD = of('concrete', 0x80837f), RAIL = of('boards', 0x37312c);
const STONES = hexes([0x979080, 0x8a8475, 0xa39b88, 0x7d786b, 0x918873, 0x858073, 0xaba491, 0x8d8370, 0x99896b]), GRANITE = { look: of('coursed', 0x928a79), block: of('ashlar', 0x9f9783), stone: { tones: STONES, look: of('coursed', 0x928a79), mortar: of('concrete', 0x8d826e), high: [0.16, 0.27], long: [0.2, 0.5], rag: 0.02, joint: 0.01, swell: 0, rough: 0.01, split: 0.3, vary: 0.2 } };
const SILL = of('concrete', 0x8c8472), CLAY = of('pantile', 0x8f6650), CROWN = of('pantile', 0x7f6050), BRICKS = [0x86573f, 0x92644b, 0x7b4f3b, 0x8d5f49, 0x9c7157].map((c) => of('concrete', c)), LIME = of('concrete', 0xb3a48c);
const BLUE = { slate: [0x4d5560, 0x525a65, 0x47505b, 0x58606a], growth: [0x66665f, 0x5d5c55], grown: () => 0.05, vary: 0.14, wide: 0.3, gauge: 0.23, thick: 0.02 };
const gold = (u, v) => Math.min(0.9, Math.max(0.08, 0.95 - v * 0.27 + 0.16 * Math.sin(u * 0.9 + v * 1.7) + 0.1 * Math.sin(u * 2.3))); // the old slates, orange with lichen up to the ridge and bare towards the gutter
const OLD = { slate: [0x5f594f, 0x57514a, 0x686157, 0x504b45], growth: [0x7c5a3c, 0x866340, 0x705339, 0x7a6446, 0x685440], grown: gold, vary: 0.24, wide: 0.28, gauge: 0.22 };

const sash = (a, b, c, d, more) => boxSash(a, b, c, d, 2, { frame: 0.17, ...more });
const UPPER = [sash(1.85, 3.0, 11.3, 13.15), sash(4.2, 5.3, 11.3, 13.15), sash(6.6, 7.7, 11.3, 13.15)], WHITES = [sash(10.55, 11.2, 11.75, 13.05, { frame: 0.06 }), sash(12.5, 13.15, 11.75, 13.05, { frame: 0.06 }), sash(14.4, 15.05, 11.75, 13.05, { frame: 0.06 })], LOWER = sash(10.55, 11.2, 9.3, 10.85, { frame: 0.06 });
const PORCH = { u0: 4.3, u1: 5.2, y0: 8.0, y1: 10.55, style: null, sill: false, deep: 0.5 };

function walls(m) {
  const f = M, some = m.level > 0.5, L = f.across(0, 0, -1), Q = f.across(R, 0, 1), B = f.back(0, 0), list = (l) => (some ? l : []), line = (a, b, y) => [[a, y], [b, y]];
  laidWall(m, f, { u0: 0, u1: W, y0: FOOT, top: line(0, W, EAVE) }, { ...GRANITE, holes: [...UPPER, PORCH], blocks: quoins([0, 1], [W, -1]) }, 1, 3); sills(m, f, UPPER, SILL);
  if (some) for (const h of UPPER) m.box(f, h.u0 - 0.14, h.u1 + 0.14, 0.0, 0.03, h.y1, h.y1 + 0.26, GRANITE.block, { under: true });
  m.window(f, -0.5, { u0: PORCH.u0, u1: PORCH.u1, y0: 8.0, y1: 10.05, style: 'door', leaf: 'panel', paint: IRON, frame: IRON, step: false }); m.window(f, -0.5, { u0: PORCH.u0, u1: PORCH.u1, y0: 10.05, y1: 10.55, style: 'one', make: 'casement', paint: IRON, frame: 0.05, ajar: false, curtains: false });
  m.box(f, PORCH.u0, PORCH.u1, -0.5, 0.25, 7.5, 7.99, SILL);
  const side = [sash(-7.0, -6.1, 11.5, 13.07), sash(-12.2, -11.3, 11.5, 13.07)]; laidWall(m, L, { u0: DEEP, u1: 0, y0: FOOT, top: line(DEEP, 0, EAVE) }, { ...CEMENT, holes: list(side.slice(0, 1)) }, 1, 5); if (some) sills(m, L, side.slice(0, 1), of('render', 0xe8e6de));
  // the white half stands back half a metre, its front running on behind the low rooms
  m.wall(f.across(W, 0, 1), { u0: 0, u1: -IN, y0: FOOT, top: line(0, -IN, EAVE), look: PLAIN }); m.wall(f, { u0: W, u1: R, o: IN, y0: FOOT, top: line(W, R, WEAVE), look: PLAIN, holes: [...WHITES, LOWER] }); if (some) for (const h of [...WHITES, LOWER]) m.box(f, h.u0 - 0.06, h.u1 + 0.06, IN - 0.03, IN + 0.07, h.y0 - 0.06, h.y0, PLAIN, { under: true });
  m.wall(Q, { u0: -IN, u1: -BACK, y0: FOOT, top: line(-IN, -BACK, WEAVE), look: PLAIN });
  // behind, judged
  m.wall(B, { u0: -R, u1: -SIX, o: -BACK, y0: FOOT, top: line(-R, -SIX, WEAVE), look: CREAMY, holes: list([sash(-15.6, -14.7, 11.9, 13.05), sash(-12.2, -11.2, 11.7, 13.1), sash(-7.8, -7.0, 11.7, 13.1), sash(-7.8, -6.9, 9.4, 10.8)]) });
  m.wall(B, { u0: -SIX, u1: 0, o: -DEEP, y0: FOOT, top: line(-SIX, 0, EAVE), look: CEMENT.look, holes: list([sash(-3.5, -2.5, 11.75, 13.1)]) }); m.wall(f.across(SIX, 0, 1), { u0: -BACK, u1: -DEEP, y0: FOOT, top: line(-BACK, -DEEP, EAVE), look: CEMENT.look, holes: list([sash(12.0, 12.9, 11.7, 13.1)]) });
}
// The great squared stones up a corner: [u, 1 or -1, the way they reach], long and short in turn.
function quoins(...ends) { const out = []; for (const [u, way] of ends) for (let y = 7.5, i = 0; y < EAVE - 0.3; i++) { const h = 0.3 + 0.07 * chance(i + u), l = i % 2 ? 0.3 : 0.52; out.push(way > 0 ? [u, u + l, y, y + h] : [u - l, u, y, y + h]); y += h; } return out; }

function roofs(m) {
  const f = M, some = m.level > 0.5, top = 15.67, e = { over: 0.1, seed: 4 };
  const A = (side, k) => (side === 'ridge' || side === 'left' || (side === 'back' && k === 0) ? CLAY : null), P = (side, k) => (side === 'ridge' ? CROWN : side === 'front' && k === 1 ? CLAY : null), D = (side, k) => (side === 'ridge' ? CROWN : side === 'right' ? CROWN : null), C = (side) => (side === 'ridge' || side === 'back' ? CROWN : null);
  hippedRoof(m, f, { u0: 0, u1: SIX, o0: 0, o1: DEEP, R: [[2.98, -2.8], [2.98, -12.95]], top, eave: EAVE + 0.05, slate: OLD.slate, growth: OLD.growth, grown: gold, wide: 0.28, gauge: 0.22, sides: ['left', 'back', 'right'], fascia: IRON, hips: A, ...e });
  hippedRoof(m, f, { u0: 0, u1: W, o0: 0, o1: -5.7, R: [[2.98, -2.8], [6.65, -2.8]], top, eave: EAVE + 0.05, ...BLUE, sides: ['front', 'right', 'back'], fascia: WHITE, hips: P, ...e, seed: 11 });
  hippedRoof(m, f, { u0: W, u1: R, o0: IN, o1: -6.3, R: [[6.75, -3.42], [14.87, -3.42]], top: 15.5, eave: WEAVE + 0.05, ...BLUE, sides: ['front', 'right', 'back'], fascia: WHITE, hips: D, ...e, seed: 21 });
  hippedRoof(m, f, { u0: 8.7, u1: 14.6, o0: -3.42, o1: BACK, R: [[11.65, -3.42], [11.65, -6.8]], top: 15.48, eave: WEAVE + 0.05, slate: OLD.slate, growth: OLD.growth, grown: (u, v) => 0.5 * gold(u, v), wide: 0.28, gauge: 0.22, sides: ['left', 'back', 'right'], hips: C, ...e, seed: 31 });
  // the two flat leads between the slopes
  for (const [a, b, p, q] of [[5.9, 8.9, BACK - 0.1, -5.5], [14.4, R + 0.08, BACK - 0.1, -6.2]]) m.box(f, a, b, p, q, EAVE - 0.18, EAVE + 0.02, LEAD, { under: true, back: true });
  // the stacks: two stand low on the west slope, one where the granite roof runs into the other
  const stack = (u, o, w, l, y0, y1, pots, clay, seed, foot) => brickStack(m, f, { u, o, y0, y1, w, l, bricks: BRICKS, mortar: LIME, pots, clay, pot: 'rolled', foot, footing: LIME, seed });
  stack(0.62, -7.98, 0.62, 1.05, 13.5, 15.68, 2, of('render', 0x8b6a55), 3, 0.45); stack(0.62, -3.2, 0.64, 1.4, 13.5, 15.7, 4, of('render', 0x8a6451), 7, 0.45); stack(9.95, -3.0, 0.6, 0.95, 14.3, 16.06, 2, of('render', 0x5d5650), 9);
  if (some) m.box(f, 0.285, 0.305, -8.5, -7.46, 13.9, 15.36, of('render', 0xa98f7b), { under: true }); // the seaward face of the first, rendered over and stained
  if (m.level > 1) { const y = (u) => EAVE + 0.05 + (u / 2.98) * 2.07; m.skylight(f.across(0, 0, -1), { u0: -13.6, u1: -13.0, mid: -2.98, ridge: 15.67, o: 0.1, y: y(-0.1), from: 0.52, to: 0.74 }); }
  if (m.level > 1) { pipeRun(m, f, [[9.3, 0.12, EAVE - 0.15], [9.3, 0.07, EAVE - 0.4], [9.3, 0.07, 7.9]], WHITE, 0.04); pipeRun(m, f.across(0, 0, -1), [[-9.2, 0.12, EAVE - 0.15], [-9.2, 0.07, EAVE - 0.4], [-9.2, 0.07, 10.9]], IRON, 0.04); }
}

function bays(m) {
  for (const [c, seed] of [[2.35, 3], [7.0, 8]]) hoodedBay(m, M, { u0: c - 0.58, u1: c + 0.58, deep: 0.65, splay: 0.52, foot: FOOT, y0: 8.5, y1: 10.22, lights: 1, sashes: 0.12, roof: [10.98, 0.5, 0.12], paint: WHITE, wall: PLAIN, slates: { ...BLUE, slate: [0x5b5b5a, 0x646361, 0x535352] }, cover: of('slate', 0x5b5b5a), hips: LEAD, seed });
}

// ---- the slated lean-to on the west side, white, with glazed doors to the garden
function westRoom(m) {
  const pane = (a, b, c, d, split = []) => casement(a, b, c, d, { split }, { paint: WHITE, frame: 0.07, deep: 0.07 }), doors = casement(-2.2, -0.75, 7.72, 9.5, { split: [0.33, 0.67] }, { paint: gloss(0xd3dade), frame: 0.08, deep: 0.06 });
  steppedLean(m, M, { u: 0, way: -1, wide: 3.28, o0: -13.2, o1: -0.12, top: 11.1, low: 9.42, foot: FOOT, look: PLAIN, cover: of('slate', 0x57544f), edge: WHITE, over: 0.1, holes: [pane(-3.0, -2.55, 8.3, 9.25), doors], side: m.level > 0.5 ? [pane(-2.05, -1.25, 8.1, 9.05), pane(-4.6, -3.0, 8.1, 9.05, [0.5])] : [],
    slates: { slate: [0x55524d, 0x5c5853, 0x4d4a46, 0x625d57], growth: [0x7f6338, 0x8a6a3a, 0x6f5a3a], grown: (u, v) => Math.max(0.05, 0.75 - v * 0.33 + 0.18 * Math.sin(u * 1.7)), wide: 0.28, gauge: 0.22, seed: 41 } });
  if (m.level > 1) eaveGutter(m, M.across(-3.28, 0, -1), -13.2, -0.05, 0.12, 9.36, WHITE);
  if (m.level > 1) { // a dark timber handrail along the step before the doors and down it
    const post = (u, y, h) => m.box(M, u - 0.045, u + 0.045, 0.755, 0.845, y - h, y, RAIL, { back: true }), bar = (a, b) => m.mesh.bar(M.at(a[0], 0.8, a[1]), M.at(b[0], 0.8, b[1]), 0.032, RAIL, 5); post(-0.91, 9.28, 1.5); post(0.52, 8.5, 1.0); post(-2.2, 9.28, 1.5);
    for (const d of [0, 0.3, 0.6]) { bar([-0.91, 9.25 - d], [0.52, 8.46 - d]); bar([-2.2, 9.25 - d], [-0.91, 9.25 - d]); }
  }
}

// ---- the low rooms round the white half: boards and glass under one felted roof whose eave runs aslant
const LOWROOF = { look: of('concrete', 0x5f6966), edge: WHITE, deep: 0.17 }, AQUA = gloss(0xa9c6c4), PALEGREEN = of('boards', 0xb9c8b6), DRAB = [0x9b968d, 0x9f9a91, 0x97928a];
function lowRooms(m) {
  const f = M, some = m.level > 0.5, a = [11.25, IN, 11.45], b = [R, IN, 11.95], c = [20.05, 3.05, 10.95], d = [11.3, 1.55, 10.82], e = [R, -12.5, 12.0], g = [19.95, -12.5, 11.15];
  feltedSlope(m, f, [a, b, c, d], { ...LOWROOF, out: [0, 1], sides: [true, false], laps: 1.05, seed: 3 }); feltedSlope(m, f, [b, e, g, c], { ...LOWROOF, out: [1, 0], sides: [false, true], laps: 1.05, seed: 9 }); m.flat(f, [[R, IN, 11.9], [R, -12.5, 11.95], [R, -12.5, 12.06], [R, IN, 12.01]], [-1, 0, 0], LOWROOF.look);
  const [F, long] = stretch(f, [11.5, 1.3], [19.75, 2.73]), head = (t) => 10.78 + (0.12 * t) / long, x = (u) => ((u - 11.5) / 8.25) * long, q = x(15.35), z = x(19.3);
  uprightBoards(m, F, { u0: 0, u1: q, y0: FOOT, top: [[0, head(0)], [q, head(q)]], tones: DRAB, look: of('boards', 0x9b968d), wide: 0.3, vary: 0.05, joint: of('boards', 0x77736b), seed: 5 }); m.box(F, x(13.15), x(13.3), -0.05, 0.05, FOOT, head(2), IRON, { under: true });
  const n = 4, w = (z - q) / n; m.wall(F, { u0: q, u1: z, y0: FOOT, top: [[q, 8.45], [z, 8.45]], look: PALEGREEN }); framedScreen(m, F, 0, { u0: q, u1: z, y0: 8.45, y1: head(z) - 0.02, posts: Array.from({ length: n - 1 }, (_, i) => [q + w * (i + 1) - 0.05, q + w * (i + 1) + 0.05]), low: 0.05, look: AQUA, panel: PALEGREEN, seed: 6 });
  m.box(F, z, long, -0.25, 0.03, FOOT, head(long), PALEGREEN, { back: true }); m.wall(f.across(11.5, 0, -1), { u0: IN, u1: 1.3, y0: FOOT, top: [[IN, 11.4], [1.3, 10.8]], look: of('boards', 0x8f8a82) });
  // its long side and its end, judged
  const Q = f.across(19.75, 0, 1), B = f.back(0, 0), list = (l) => (some ? l : []), pane = (p, r) => casement(p, r, 9.3, 10.5, { split: [0.5] }, { paint: WHITE }); m.wall(Q, { u0: -2.73, u1: 12.35, y0: FOOT, top: [[-2.73, 10.92], [12.35, 11.12]], look: CREAMY, holes: list([pane(-1.9, -0.3), pane(2.4, 4.0), pane(7.2, 8.8)]) });
  m.wall(B, { u0: -19.75, u1: -R, o: 12.35, y0: FOOT, top: [[-19.75, 11.12], [-R, 11.95]], look: CREAMY }); m.wall(f.across(R, 0, -1), { u0: -12.35, u1: BACK, y0: FOOT, top: [[-12.35, 11.95], [BACK, 11.95]], look: CREAMY });
  backBlock(m, f, 14.1, R, -12.3, BACK, 11.15, 11.3, CREAMY, { foot: FOOT, ends: [true, false] }); backBlock(m, f, 9.0, 12.0, -14.5, BACK, 10.65, 11.05, CREAMY, { foot: FOOT, holes: list([pane(9.8, 11.2)]) });
  backBlock(m, f, 1.0, 5.0, -18.7, DEEP, 10.25, 11.15, CREAMY, { foot: FOOT, roof: of('slate', 0x5d5a54), holes: list([{ ...casement(2.3, 3.1, 8.75, 9.95, { split: [] }, { paint: WHITE }) }]) });
}

// ---- the shed: dark red-brown boards under a nearly flat felt roof with a pale edge
function shed(m) {
  const f = S, W2 = 2.55, D2 = -3.9, y = 8.9, top = 11.42, tones = [0x3f2723, 0x472d27, 0x38231f, 0x432a25], look = of('boards', 0x3f2723), win = casement(1.25, 1.95, 10.4, 11.15, { split: [0.5] }, { paint: WHITE, frame: 0.06, deep: 0.04 }), B = { tones, look, wide: 0.15, vary: 0.16 };
  uprightBoards(m, f, { u0: 0, u1: W2, y0: y, top: [[0, top], [W2, top]], ...B, holes: [win], seed: 1 }); uprightBoards(m, f.across(0, 0, -1), { u0: D2, u1: 0, y0: y, top: [[D2, top], [0, top]], ...B, seed: 2 }); uprightBoards(m, f.across(W2, 0, 1), { u0: 0, u1: -D2, y0: y, top: [[0, top], [-D2, top]], ...B, seed: 3 }); uprightBoards(m, f.back(0, 0), { u0: -W2, u1: 0, o: -D2, y0: y, top: [[-W2, top], [0, top]], ...B, seed: 4 });
  const box = [-0.15, W2 + 0.12, D2 - 0.12, 0.22]; if (m.level < 1) { m.box(f, ...box, top - 0.02, top + 0.16, of('concrete', 0x8c8f8c), { under: true, back: true }); return; }
  edgedFelt(m, f, { u0: box[0], u1: box[1], o0: box[2], o1: box[3], y: top + 0.12, look: of('concrete', 0x8c8f8c), edge: gloss(0x9fa3a1), high: 0.08 }); m.flat(f, [[box[0], box[2], top], [box[1], box[2], top], [box[1], box[3], top], [box[0], box[3], top]], [0, 0, -1], look);
}

// The shrubs run wild along the bank before the houses, low where the doors look out over them and as high as a man under the glazed rooms (P1115, P240).
const SCRUB = [0x59632f, 0x4a562b, 0x414c28, 0x6a6638, 0x536032], DRY = [0x665b3c, 0x59603a, 0x4c4a2c, 0x756746, 0x5c5a34];
function bank(m) {
  const hedge = (line, y, high, wide, looks, seed) => looseHedge(m, M, line, y, { high, wide, looks, step: 1.25, many: 620, seed });
  hedge([[-28, 11.5], [-25.2, 11.5]], 6.25, 0.95, 2, DRY, 60); hedge([[-24, 11.7], [-20.5, 11.9], [-17, 11.9]], 6.75, 1.35, 3.2, SCRUB, 61); hedge([[-15.8, 12.1], [-12.7, 12.3]], 7.1, 0.75, 3.4, DRY, 66);
  hedge([[-11.5, 12.3], [-8, 12.2], [-5.2, 12]], 7.25, 1.45, 3.4, SCRUB, 62); hedge([[-3.9, 11.6], [0, 11.8], [3.6, 11.8]], 7.2, 1.85, 3.4, DRY, 63); hedge([[4.9, 11.9], [8, 12], [11.4, 11.9]], 7.3, 1.75, 3.2, SCRUB, 64); hedge([[12.6, 11.5], [15.3, 11.1], [17.2, 10.7]], 7.25, 1.9, 2.8, SCRUB, 65);
}

export const OLD_TOWN_GRANITE = { 233166473: built(walls, roofs, bays, westRoom, lowRooms, bank), 993655870: built(shed) };
