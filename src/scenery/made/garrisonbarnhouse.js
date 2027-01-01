// Under the Garrison wall, Hugh Town: the barn-like stone house with a glazed front set back under its long eave (OpenStreetMap 233006948), and its tall stone pillar by the hedge; the tiny look-out on the corner of the Garrison wall before it (991175088); the stone building under a pointed roof beside it (233006738);
// the long low house with a tall chimney (233006939); and the small white house in the trees (233004434).
// Read from P442, P444, P447 (all 2015), P762, P928, P109 and P1364, all from across the harbour or the bay, each lined up on the laser survey's roofs, which give every ridge and eave here to about 0.1 m.
// Judged, for no photograph shows them: the far sides of all four, the openings of the pointed roof's building (its walls are behind hedges), how the glass is divided, which way the look-out is entered, and the long house's north-west wing, of which the survey gives only the roof.
// In each frame u runs along the front as one looks at it, from left to right, o out of it; heights are above mean sea level.
import { Frame } from '../parts.js';
import { lichen } from '../recipes.js';
import { built, edged, gloss, hexes, of } from '../kit/basics.js';
import { laidStack, pottedStack } from '../kit/chimneys.js';
import { uncutWalls } from '../kit/parapets.js';
import { glazing } from '../kit.js';
import { boxDormer, hippedRoof, tentRoof } from '../kit/roofs.js';
import { gabledBlock, gabledCross, laidWall, leanBlock } from '../kit/walls.js';
import { boxSash, casement } from '../kit/windows.js';

const soft = edged(0.02), WHITE = gloss(0xeeefec), DARK = gloss(0x33383c, 'grey'), SHADE = of('boards', 0x3a342f), LEAD = of('concrete', 0x8e918e), CREST = of('concrete', 0xb3aa98), VERGE = of('render', 0xc4b9a8), CAP = of('concrete', 0x8f8676), SOFFIT = of('boards', 0x4b443d), PALE = of('boards', 0xb9b7ae);
const PINK = hexes([0xbba08c, 0xc6ad99, 0xad927f, 0xcdb7a4, 0xb59a88, 0xa78d7c, 0xc2a48e]), GREY = hexes([0xa89c89, 0xb5a996, 0x978b79, 0xbfb4a1, 0xa39380]);
const masonry = (tones, hex) => ({ look: of('coursed', hex), stone: { tones, look: of('coursed', hex), mortar: of('concrete', 0xb3a592), high: [0.16, 0.32], long: [0.22, 0.62], rag: 0.03, joint: 0.016, swell: 0, rough: 0.015, split: 0.25, vary: 0.16 } });
const ROSY = masonry(PINK, 0xbda592), STONE = masonry(GREY, 0xa89c89);
const light = (u0, u1, y0, y1, split = [], vent = [0], more) => casement(u0, u1, y0, y1, { split, vent }, more), door = (u0, u1, y0, y1, paint, leaf = 'half') => ({ u0, u1, y0, y1, style: 'door', leaf, panes: [1, 1], paint, deep: 0.1, sill: false, step: false });
const OLD = { slate: [0x91867b, 0x9b9085, 0x867b71, 0xa4998c], growth: [0xb0a590, 0xa69b86, 0xbab099], wide: 0.3, gauge: 0.2, thick: 0.022, vary: 0.2 }, COVER = of('slate', 0x978d7e);

// ---- the barn-like house: its front looks north-east, over the harbour
const B = new Frame(44.078 + 8.212 * 0.8236 + 3.75 * 0.5671, -612.722 + 8.212 * 0.5671 - 3.75 * 0.8236, -0.8236, -0.5671);
const TOP = 36.2, EAVE = 31.35, MID = -3.75, FLOOR = 28.75, FALL = (TOP - EAVE) / 4.27, roof = (o) => TOP - FALL * Math.abs(o - MID), WALL = 16.1, LONG = 16.4, GLASS = -1.9;
function barn(level) {
  const m = uncutWalls(level), some = m.level > 0.5, fine = m.level > 1, CUT = -6.45;
  // yellow lichen has run down the front below the chimney
  const spots = lichen({ ridge: 0.45, all: 0.14, seed: 4 }), grown = (u, v) => spots(u, v) + (Math.abs(u - 13.7) < 0.55 + 0.05 * v ? 0.6 : 0);
  gabledBlock(m, B, {
    u0: 0, u1: WALL, ridge: [MID, TOP], front: { o: 0, eave: [0.52, EAVE] }, back: { o: CUT, eave: [CUT - 0.1, roof(CUT - 0.1)] }, foot: 27, over: [0.1, LONG - WALL], barge: { look: VERGE, high: 0.13 }, cover: COVER, slates: { ...OLD, grown }, crest: CREST, spout: null, fascia: SHADE, seed: 7,
    walls: { left: { ...ROSY, holes: [light(-5.15, -3.3, 32.1, 34.0, [0.36], [0, 0], { paint: DARK, deep: 0.16 })] }, back: { ...ROSY }, right: { look: SHADE, boards: fine ? { tones: [0x3d3630, 0x463e37, 0x352f2a], look: SHADE, wide: 0.16 } : undefined } },
  });
  // the room behind the glass, set back under the eave, its posts, and the stone end that carries the roof at the left
  m.box(B, 0, LONG - 0.1, GLASS - 0.2, 0.9, 27, FLOOR, of('slabs', 0x9b9384), { under: true });
  m.box(B, 0.05, WALL, GLASS, 0.4, EAVE - 0.12, EAVE - 0.05, SOFFIT, { under: true, back: true });
  laidWall(m, B.across(0.45, 0, 1), { u0: 0, u1: -GLASS, o: 0, y0: 27, top: [[0, EAVE], [-GLASS, EAVE]] }, ROSY, 1, 5); soft(m, B, 0, 0.45, -0.3, 0, 27, EAVE + 0.1, ROSY.look);
  glazing(m, B, GLASS, { u0: 0.45, u1: 14.9, y0: FLOOR, top: [[0.45, EAVE - 0.1], [14.9, EAVE - 0.1]], at: [1.9, 3.35, 4.8, 6.25, 7.7, 9.15, 10.6, 12.05, 13.5], look: DARK, w: 0.09, seed: 31, glass: gloss(0x2b3742, 'grey') });
  laidWall(m, B, { u0: 14.9, u1: WALL, o: GLASS, y0: 27, top: [[14.9, EAVE], [WALL, EAVE]] }, { look: SHADE, boards: fine ? { tones: [0x3d3630, 0x463e37, 0x352f2a], look: SHADE, wide: 0.16 } : undefined }, 1, 6);
  m.box(B, WALL - 0.14, WALL - 0.01, GLASS, 0, 27, EAVE + 0.1, SHADE, { back: true });
  for (const [u, look] of [[0.6, PALE], [3.25, PALE], [6.1, SHADE], [9.0, PALE], [11.9, SHADE]]) m.box(B, u - 0.08, u + 0.08, -0.2, -0.04, FLOOR, EAVE + 0.05, look, { back: true });
  // the yellow streak, from further off too
  if (!(m.level > 2)) for (const [a, b, p, q] of [[13.25, 14.1, 0.1, 0.5], [13.1, 14.3, 0.45, 0.8], [13.3, 14.5, 0.75, 1]]) { const o = (t) => MID + 4.2 * t, y = (t) => roof(o(t)) + 0.04; m.flat(B, [[a + 0.1, o(p), y(p)], [b - 0.1, o(p), y(p)], [b, o(q), y(q)], [a, o(q), y(q)]], [0, 1, 1], of('slate', 0xa89f85)); }
  if (fine) for (const u of [7.5, 10.1]) m.box(B, u - 0.07, u + 0.07, GLASS + 0.02, GLASS + 0.14, 30.5, 30.72, WHITE, { under: true, back: true }); // two small lamps
  { const { g, s } = { g: B.across(0, 0, -1), s: Math.sign((B.across(0, 0, -1).at(1, 0, 0)[0] - B.across(0, 0, -1).at(0, 0, 0)[0]) * B.n[0]) }, a = [s * -5.08, s * -4.52].sort((p, q) => p - q); m.box(g, a[0], a[1], -0.13, -0.07, 32.17, 33.93, WHITE, { under: true }); } // the white leaf in its left third
  // behind: the low flat link, the long wing on its right, and the roof's far slope beyond it
  m.box(B, 1.6, 7.6, -7.9, CUT + 0.05, 27.3, 33.6, of('boards', 0x51483f), { back: true }); soft(m, B, 1.5, 7.6, -8.0, CUT + 0.02, 33.55, 33.72, LEAD);
  leanBlock(m, B, { u0: 7.3, u1: WALL, o0: CUT, o1: -7.75, top: [CUT - 0.06, roof(CUT - 0.06)], foot: [-8.02, 31.35], base: 27.3, over: [0, LONG - WALL], slates: OLD, grown: lichen({ ridge: 0, all: 0.15 }), seed: 15, walls: { right: { look: SHADE }, long: ROSY } });
  gabledCross(m, B, {
    way: -1, mid: 10.68, half: 3.15, from: -7.3, to: -15.65, top: 35.5, eave: [3.42, 31.45], foot: 27.3, over: 0.18, barge: { look: VERGE, high: 0.13 }, cover: COVER, slates: { ...OLD, grown: lichen({ ridge: 0.5, all: 0.2, seed: 9 }) }, crest: CREST, spout: null, fascia: SHADE, seed: 19,
    walls: { low: { ...ROSY, holes: [light(-11.0, -8.5, 29.3, 31.15, [0.33, 0.67], [0, 0, 0], { paint: WHITE })] }, high: { ...ROSY, holes: [light(-12.6, -11.4, 29.6, 30.8, [0.5], [0, 0], { paint: WHITE })] }, end: { ...ROSY, holes: [light(10.1, 11.3, 29.6, 30.8, [0.5], [0, 0], { paint: WHITE })] } },
  });
  { const V = B.across(7.53, 0, -1), k = Math.sign((V.at(1, 0, 0)[0] - V.at(0, 0, 0)[0]) * B.n[0]), [p, q] = [k * -11.2, k * -8.3].sort((x, y) => x - y); boxDormer(m, V, { u0: p, u1: q, o: 0.03, foot: 31.5, lid: 32.85, edge: WHITE, look: WHITE, cheeks: LEAD, cover: LEAD, over: 0.1, slope: [[-3.15, 35.5], [0.27, 31.45]], holes: [light(p + 0.2, q - 0.2, 31.75, 32.65, [0.33, 0.67], [0, 0, 0], { paint: WHITE })] }); } // the white windows that break up through its eave, towards the bay
  // its roof runs on over the far slope to where the two meet
  const on = (u0, u1) => m.flat(B, [[10.68, -7.3, 35.44], [10.68, MID - (TOP - 35.5) / FALL, 35.44], [u1, -7.3, u0]], [u1 > 10.68 ? 1 : -1, 0, 1], COVER); const low = roof(-7.3), side = ((35.5 - low) / (35.5 - 31.45)) * 3.42; on(low - 0.04, 10.68 + side); on(low - 0.04, 10.68 - side);
  laidStack(m, B, { u0: 13.06, u1: 13.55, o0: -4.75, o1: -4.2, y0: 34.9, y1: 37.55 }, masonry(GREY, 0xa79a84), { look: CAP, high: 0.1, over: 0.05 }, [], CAP, 23);
}

// The tall square pillar by the hedge.
function pillar(m) {
  const p = new Frame(36.9, -629, -0.8236, -0.5671), w = 0.26, T = 30.5; if (m.level > 1) laidStack(m, p, { u0: -w, u1: w, o0: -w, o1: w, y0: 25.3, y1: T }, STONE, { look: CAP, high: 0.3, hip: 0.24, over: 0.04 }, [], CAP, 61); else m.box(p, -w, w, -w, w, 25.3, T + 0.2, STONE.look, { back: true, whole: true });
}

// A ball of stone at the middle of a frame.
function ball(m, f, y, r) { const n = m.level > 2 ? 8 : m.level > 1 ? 5 : 2; for (let i = 0; i < n; i++) { const a = (Math.PI * i) / n, b = (Math.PI * (i + 1)) / n, w = r * Math.sin((a + b) / 2); m.mesh.bar([f.x, y - r * Math.cos(a), f.z], [f.x, y - r * Math.cos(b), f.z], w, CREST, m.level > 2 ? 12 : 6); } }

// The little stone look-out on the corner of the Garrison wall in front of the house, its opening to the harbour, a stone ball on its pointed roof (the map's small shed 991175088).
function lookout(m) {
  const h = new Frame(81.2, -630.5, -0.2, -0.98), E = 26.95, s = 1.05, T = 28.15;
  for (const [i, g] of [h, h.back(0, 0), h.across(0, 0, 1), h.across(0, 0, -1)].entries()) laidWall(m, g, { u0: -s, u1: s, o: s, y0: 21.5, top: [[-s, E], [s, E]] }, { ...STONE, holes: i > 1 ? [] : [i ? door(-0.4, 0.4, 24.85, 26.75, of('boards', 0x3a2f27), 'boards') : { u0: 0.05, u1: 0.6, y0: 25.75, y1: 26.78, style: null, deep: 0.3 }] }, 1, 50 + i);
  m.box(h, -s + 0.06, s - 0.06, -s + 0.06, s - 0.34, 21.5, E, of('boards', 0x1d1a18), { back: true }); m.box(h, -s - 0.11, s + 0.11, -s - 0.11, s + 0.11, E - 0.09, E - 0.01, CREST, { back: true, under: true, whole: true });
  const at = (u, o) => { const [x, , z] = h.at(u, o, 0); return [x, z]; }; tentRoof(m, [at(-s, s), at(s, s), at(s, -s), at(-s, -s)], [h.x, h.z, T], E, { over: 0.13, hip: CREST, kind: { slate: [0x8b8883, 0x97938d, 0x7f7c78], growth: [0xc0b69f, 0xb3a88f], vary: 0.2 }, trough: false, eave: CREST, wide: 0.22, gauge: 0.15 });
  m.mesh.bar([h.x, T - 0.15, h.z], [h.x, T + 0.72, h.z], 0.07, CREST, 6); ball(m, h, T + 0.8, 0.15);
}

// ---- the stone building under a pointed roof: its front looks north, over the harbour
const P = new Frame(35.887 + 4.7 + 0.08, -634.749 - 3.96, -1, -0.021);
function pointed(level) {
  const m = uncutWalls(level), L = 9.4, D = -7.92, E = 26.35;
  const old = { u0: 0, u1: L, o0: 0, o1: D, R: [[3.1, D / 2], [6.75, D / 2]], top: 30.32, eave: E, over: 0.2, slate: [0x8b857b, 0x979085, 0x7d776e, 0xa39c90], growth: [0xd2ccbd, 0xc4bdac, 0xddd7c9], grown: lichen({ ridge: 0.55, all: 0.42, seed: 12 }), wide: 0.28, gauge: 0.19, seed: 41, bed: m.level > 2 ? of('slate', 0x55524c) : undefined, hips: of('concrete', 0xcfc29f) }; hippedRoof(m, P, { ...old, sides: ['front', 'right', 'back'] });
  hippedRoof(m, P, { ...old, sides: ['left'], slate: [0xb9ad9b, 0xc4b8a7, 0xaea290, 0xcdc2b2], growth: [0xddd5c6, 0xd2c8b6], bed: m.level > 2 ? of('slate', 0x9a8f7f) : undefined }); // white with lichen all over, where the morning sun reaches it
  const wall = (g, u0, u1, o, holes, seed) => laidWall(m, g, { u0, u1, o, y0: 21.8, top: [[u0, E], [u1, E]] }, { ...STONE, holes }, 1, seed), pane = (u, y = 24.3) => boxSash(u - 0.45, u + 0.45, y, y + 1.25, 2, { paint: WHITE, deep: 0.1 });
  wall(P, 0, L, 0, [pane(2.0), pane(7.4), door(4.3, 5.2, 22.75, 24.85, WHITE)], 43); wall(P.back(0, 0), -L, 0, -D, [pane(-7.2), pane(-2.2)], 44);
  const e = P.across(0, 0, -1), w = P.across(L, 0, 1), span = (g) => [g.at(1, 0, 0)[2] > g.at(0, 0, 0)[2] ? 0 : D, 0]; for (const [g, n] of [[e, 45], [w, 46]]) { const [a] = span(g), p = a ? D : 0; wall(g, p, p - D, 0, [], n); }
}

// ---- the long low house: its front looks south-east, over the bay; the wing across its left end is hipped there
const A = new Frame(46.462, -570.555, 0.7124, -0.7018);
const LOW = { slate: [0x736d68, 0x7d7670, 0x69635f, 0x86807a], growth: [0xa89b83, 0xb5a98f], wide: 0.3, gauge: 0.22, thick: 0.022, vary: 0.18 }, LOWCOVER = of('slate', 0x736d67), PLASTER = of('render', 0xe9e6df);
function longhouse(level) {
  const m = uncutWalls(level), R = 35.35, E = 33.82, O = 3.12, wing = -6.62, half = 3.45, foot = 29;
  const front = [light(0.3, 1.8, 31.9, 33.35, [0.5], [0, 0], { paint: WHITE }), light(2.4, 4.7, 31.55, 33.4, [0.5], [0, 0], { paint: WHITE }), light(5.3, 7.4, 31.55, 33.4, [0.5], [0, 0], { paint: WHITE })];
  gabledBlock(m, A, {
    u0: wing, u1: 8.05, ridge: [0, R], front: { o: O, eave: [3.46, E] }, back: { o: -O, eave: [-3.46, E] }, foot, over: [0, 0.2], barge: { look: of('render', 0xd9d3c7), high: 0.17 }, cover: LOWCOVER, slates: { ...LOW, grown: lichen({ ridge: 0.25, all: 0.12, seed: 6 }) }, crest: of('concrete', 0x9b9081), fascia: WHITE, spout: gloss(0xd5d6d2), seed: 71,
    walls: { back: { look: PLASTER, holes: [light(1.0, 2.3, 32.0, 33.2, [0.5], [0, 0], { paint: WHITE }), light(4.6, 5.9, 32.0, 33.2, [0.5], [0, 0], { paint: WHITE })] }, right: { look: of('render', 0xc3c1bc), holes: [light(-1.5, 1.4, 31.5, 33.6, [0.34, 0.67], [0, 0, 0], { paint: WHITE })] } },
  });
  // the front: a doorway set back beside the wing, a white post before it, and the long windows
  laidWall(m, A, { u0: 0, u1: 8.05, o: O, y0: foot, top: [[0, E + 0.1], [8.05, E + 0.1]] }, { look: PLASTER, holes: front }, 1, 72);
  laidWall(m, A, { u0: -3.2, u1: 0, o: O - 1.3, y0: foot, top: [[-3.2, E + 0.4], [0, E + 0.4]] }, { look: of('render', 0x9d978c), holes: [door(-2.3, -1.35, 31.25, 33.3, DARK), light(-1.1, -0.2, 32.0, 33.2, [], [0], { paint: WHITE })] }, 1, 73);
  m.box(A, -0.02, 0.12, O - 1.3, O, foot, E, PLASTER, { back: true }); m.box(A, -3.2, 0.1, O - 1.3, O + 0.25, foot, 31.22, of('slabs', 0xa39a8b)); m.box(A, -1.57, -1.43, O - 0.16, O - 0.02, 31.2, E, WHITE, { back: true });
  // the wing
  const u0 = wing - half, u1 = wing + half, a = -12.35, b = 4.15, W = A.back(0, 0), EW = 33.72;
  hippedRoof(m, A, { u0, u1, o0: b, o1: a, R: [[wing, a - 0.15], [wing, -1.35]], top: R, eave: EW, over: 0.3, sides: ['front', 'left', 'right'], slate: LOW.slate, growth: LOW.growth, grown: lichen({ ridge: 0.25, all: 0.14, seed: 8 }), wide: 0.3, gauge: 0.22, seed: 81, bed: m.level > 2 ? of('slate', 0x4d4740) : undefined, hips: of('concrete', 0x9b9081), fascia: WHITE });
  laidWall(m, A, { u0, u1, o: b, y0: foot, top: [[u0, EW], [u1, EW]] }, { look: PLASTER, holes: [light(-7.6, -5.7, 31.9, 33.3, [0.5], [0, 0], { paint: WHITE })] }, 1, 83);
  laidWall(m, W, { u0: -u1, u1: -u0, o: -a, y0: foot, top: [[-u1, EW], [-wing, R - 0.06], [-u0, EW]] }, { look: PLASTER, holes: [light(wing - 0.7, wing + 0.7, 32.0, 33.2, [0.5], [0, 0], { paint: WHITE })] }, -1, 84);
  for (const [u, way, n] of [[u0, -1, 85], [u1, 1, 86]]) { const g = A.across(u, 0, way), s = Math.sign((g.at(1, 0, 0)[0] - g.at(0, 0, 0)[0]) * A.n[0]), [p, q] = [s * a, s * b].sort((x, y) => x - y); laidWall(m, g, { u0: p, u1: q, y0: foot, top: [[p, EW], [q, EW]] }, { look: PLASTER, holes: way < 0 ? [light(-8.6, -7.3, 32.0, 33.2, [0.5], [0, 0], { paint: WHITE }), light(-2.6, -1.3, 32.0, 33.2, [0.5], [0, 0], { paint: WHITE })] : [] }, s, n); }
  laidStack(m, A, { u0: -3.55, u1: -2.75, o0: -9.15, o1: -8.35, y0: foot, y1: 37.15 }, masonry(GREY, 0xa79a84), { look: of('slate', 0x55504a), high: 0.09, over: 0.07 }, [], CAP, 88); if (m.level > 1) pottedStack(m, A, { u0: -3.45, u1: -2.85, o0: -9.05, o1: -8.45, foot: 37.15, top: 37.3, look: CAP, pots: 1, clay: of('render', 0x6b5a4c) });
}

// ---- the small white house: its front looks east, over the bay, its left side south
const S = new Frame(70.7 + 3.75 * 0.3074 + 4.4 * 0.9516, -461.9 + 3.75 * 0.9516 - 4.4 * 0.3074, -0.3074, -0.9516);
function small(level) {
  const m = uncutWalls(level), L = 8.1, D = -7.9, E = 28.85, foot = 25.6, LIME = of('render', 0xf0ece2), FRAME = gloss(0xa9afae, 'grey');
  hippedRoof(m, S, { u0: 0, u1: L, o0: 0, o1: D, R: [[3.0, -4.3], [4.0, -4.3]], top: 31.15, eave: E, over: 0.22, slate: [0x504d50, 0x5a575a, 0x474447, 0x636063], growth: [0x8f8878, 0x9a937f], grown: lichen({ ridge: 0.2, all: 0.1, seed: 14 }), wide: 0.28, gauge: 0.2, seed: 91, bed: m.level > 2 ? of('slate', 0x4a484a) : undefined, hips: of('concrete', 0x8b867d), fascia: WHITE });
  const left = S.across(0, 0, -1), right = S.across(L, 0, 1), s = (g) => Math.sign((g.at(1, 0, 0)[0] - g.at(0, 0, 0)[0]) * S.n[0]), side = (g, holes, n) => { const k = s(g), [p, q] = [k * D, 0].sort((x, y) => x - y); laidWall(m, g, { u0: p, u1: q, y0: foot, top: [[p, E], [q, E]] }, { look: LIME, holes }, k, n); };
  side(left, [light(-6.6, -5.75, 27.95, 28.5, [], [0], { paint: DARK }), light(-2.25, -1.4, 27.95, 28.5, [], [0], { paint: DARK })], 92); side(right, [light(-4.6, -3.4, 27.4, 28.5, [0.5], [0, 0], { paint: WHITE })], 93);
  laidWall(m, S.back(0, 0), { u0: -L, u1: 0, o: -D, y0: foot, top: [[-L, E], [0, E]] }, { look: LIME, holes: [light(2.0, 3.2, 27.4, 28.5, [0.5], [0, 0], { paint: WHITE })] }, -1, 94);
  // the front: a deep porch behind a pale beam, then the room of glass
  laidWall(m, S, { u0: 0, u1: 4.3, o: -2, y0: foot, top: [[0, E], [4.3, E]] }, { look: of('render', 0x77736a), holes: [door(1.5, 2.4, 26.45, 28.45, DARK)] }, 1, 95); m.box(S, 0.17, 0.25, -2, 0, foot, E, LIME, { back: true }); m.box(S, 4.2, 4.35, -2, 0, foot, E, of('render', 0x77736a), { back: true }); m.box(S, 0.2, 4.3, -2, 0, foot, 26.42, of('slabs', 0xa39a8b)); m.box(S, 0.02, 4.35, -0.16, 0.04, E - 0.42, E - 0.02, of('render', 0xbdb9ae), { under: true, back: true });
  m.wall(S, { u0: 4.3, u1: L, y0: foot, top: [[4.3, 26.9], [L, 26.9]], holes: [], look: LIME }); glazing(m, S, 0, { u0: 4.35, u1: L, y0: 26.9, top: [[4.35, E - 0.05], [L, E - 0.05]], at: [5.3, 6.25, 7.2], rails: [28.35], look: FRAME, w: 0.13, seed: 96, glass: gloss(0x87938f, 'grey') });
}

export const GARRISON_BARN_HOUSE = { 233006948: built(barn, pillar), 991175088: built(lookout), 233006738: built(pointed), 233006939: built(longhouse), 233004434: built(small) };
