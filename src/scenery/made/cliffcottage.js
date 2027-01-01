// Cliff Cottage, above the lane at New Grimsby, Tresco: a small granite cottage of warm stone with a slated porch, a lean-to on its right gable behind the stump of an older wall, and a garden of clipped hedges over the lane.
// Read from P1225 (its garden), P1326 (from the air) and P1325 (from over the beach), solved together with the laser survey (photo-tools/house). P1326 and P1325 are the newer ones.
// u runs along the front from its left end, o out from it to the lane. Metres over mean sea. The plants that stand on the land, the path and the ground: tools/scenery/own/cliffcottage.json.
// Judged, not seen: the left gable and the back (their windows), the end of the lean-to's roof behind, the rooms.
import { block, chance } from '../kit.js';
import { Frame, lin } from '../parts.js';
import { lichen } from '../recipes.js';
import { built, gloss, hexes, landTable, of, outward } from '../kit/basics.js';
import { lichenedStack, oldStack, turnedPot } from '../kit/chimneys.js';
import { meterBox, nameplate, pipeRun, wallCable } from '../kit/fittings.js';
import { cantedParasol, kettleGrill, plankSeat, seat, slatTable } from '../kit/furniture.js';
import { bigFlags } from '../kit/ground.js';
import { forkedPalm, growTall, hedgeAlong, looseHedge } from '../kit/planting.js';
import { slatePitch } from '../kit/roofs.js';
import { gabledBlock, gabledCross, laidWall, wallFlank, wallRear } from '../kit/walls.js';
import { hungSash, lightPane } from '../kit/windows.js';
import { boulderCope, dryWall, palingGate, wornPost } from '../kit/yardwalls.js';

export const CLIFF = [-1065.505, -5081.467, 0.7543, 0.6566];
const L = 8.98, T = 4.96, O = -2.69, RIDGE = 12.44, FOOT = 6.5, END = 11.25;
const WHITE = gloss(0xf4f3f0), BLACK = gloss(0x202328, 'black'), BOARD = of('concrete', 0x4a3f3d), BLUE = of('concrete', 0x2c3747), LEDGE = of('slate', 0x5b5e60), LEAD = of('concrete', 0x98a3aa), MORTAR = of('render', 0xd5d2ca), SILL = gloss(0x8a3a2c);
const STONE = { tones: hexes([0xa39278, 0x978872, 0xb09e84, 0x8f8372, 0xa3967f, 0xb3a58b, 0x9b8c76, 0x887d6f, 0xa8937a]), far: of('coursed', 0x9d8b70), mortar: of('concrete', 0x94897a), high: [0.18, 0.4], long: [1.1, 2.3], slips: 0.45, joint: 0.018, out: 0.014, grow: 0.012, pale: 0.13, moss: 0.03, cell: 0.1, fit: true };
const BLOCKS = { ...STONE, tones: hexes([0xb0936d, 0xa48a68, 0xbb9e78, 0x9c8768, 0xa9957a]), high: [0.3, 0.46], long: [1.1, 2.0], slips: 0.12, joint: 0.014 };
const COVER = of('slate', 0x40484f), SLATES = { slate: [0x3e464e, 0x464f57, 0x383f47, 0x4a5354], growth: [0x62675d, 0x5c645b, 0x6b6b5b], wide: 0.25, gauge: 0.2, vary: 0.22 };
const sash = (a, b, c, d, more) => hungSash(a, b, c, d, WHITE, { frame: 0.085, deep: 0.05, ledge: LEDGE, ...more });

function house(m) {
  const f = new Frame(...CLIFF), near = m.level > 2, fine = m.level > 1;
  gabledBlock(m, f, { u0: 0, u1: L, ridge: [O, RIDGE], front: { o: 0, eave: [0.14, 10.71] }, back: { o: -T, eave: [-T - 0.12, 10.9] }, foot: FOOT, cover: COVER, slates: { ...SLATES, grown: lichen({ ridge: 0.45, all: 0.13, long: L, seed: 6 }) }, crest: of('concrete', 0x77725f), over: [0.06, 0.12], barge: { look: BOARD, high: 0.2 }, spout: BLACK, seed: 5, walls: {
    front: { worn: STONE, holes: [sash(1.57, 2.41, 9.64, 10.6), sash(3.98, 4.6, 9.88, 10.6), sash(5.82, 6.61, 9.64, 10.64), sash(1.59, 2.51, 7.94, 9.05), sash(5.86, 6.65, 7.95, 9.08)] },
    left: { worn: STONE }, right: { worn: STONE }, back: { worn: STONE, holes: [sash(2.0, 2.75, 9.6, 10.5), sash(6.2, 6.95, 9.6, 10.5)] } } });
  // the porch: a small white light in its front, the door in its right side
  gabledCross(m, f, { way: 1, mid: 4.07, half: 0.75, from: 0, to: 1.36, top: 9.62, eave: [0.84, 8.9], foot: FOOT, cover: COVER, slates: { ...SLATES, slate: [0x2e343c, 0x363d46, 0x282e35], growth: [0x565a52], wide: 0.3, grown: lichen({ ridge: 0.2, all: 0.03, long: 1.4, seed: 2 }) }, crest: of('concrete', 0xa58f63), barge: { look: BLUE, high: 0.13 }, over: 0.16, spout: BLACK, seed: 9, walls: {
    low: { worn: BLOCKS }, high: { worn: BLOCKS, holes: [{ u0: 0.06, u1: 0.87, y0: 7.12, y1: 8.86, style: null }] }, end: { worn: BLOCKS, holes: [lightPane(3.72, 4.2, 8.3, 8.92, WHITE, { deep: 0.06, frame: 0.06 })] } } });
  { // its door: one broad pane over a plain panel, in a white frame
    const { g, s } = outward(f, 4.82, 1), a = Math.min(s * 0.06, s * 0.87), b = Math.max(s * 0.06, s * 0.87), O1 = -0.045; if (!fine) m.box(g, a, b, -0.06, O1, 7.12, 8.86, WHITE); else {
      for (const [p, q, y, z] of [[a, a + 0.06, 7.12, 8.86], [b - 0.06, b, 7.12, 8.86], [a + 0.06, b - 0.06, 8.79, 8.86]]) m.box(g, p, q, -0.12, 0.0, y, z, WHITE, { under: true });
      const p = a + 0.07, q = b - 0.07, D = -0.05; for (const [c, d, y, z] of [[p, p + 0.1, 7.16, 8.78], [q - 0.1, q, 7.16, 8.78], [p + 0.1, q - 0.1, 8.69, 8.78], [p + 0.1, q - 0.1, 7.97, 8.1], [p + 0.11, q - 0.11, 7.16, 7.34]]) block(m, g, c, d, D - 0.04, D, y, z, WHITE, { c: 0.008, back: true }); m.box(g, p + 0.1, q - 0.1, D - 0.03, D - 0.015, 7.3, 8.05, WHITE);
      m.window(g, D - 0.02, { u0: p + 0.1, u1: q - 0.1, y0: 8.09, y1: 8.7, style: { split: [] }, frame: 0.012, look: WHITE }); m.box(g, a, b, -0.1, 0.05, 7.06, 7.12, SILL, { under: true }); m.box(g, a, b, -0.1, 0.0, FOOT, 7.06, BLOCKS.far);
      const h = s > 0 ? q - 0.06 : p + 0.06, k = s > 0 ? -1 : 1; m.box(g, h - 0.015, h + 0.015, D, D + 0.02, 7.84, 7.95, gloss(0x8f9294, 'grey')); m.mesh.bar(g.at(h, D + 0.05, 7.93), g.at(h + k * 0.11, D + 0.05, 7.93), 0.009, gloss(0x8f9294, 'grey'), 5); } }
  // the lean-to on the right gable, and in front of it the stump of a wall that once ran on
  { const { g, s } = outward(f, L, 1), a = Math.min(s * -0.55, s * -5.3), b = Math.max(s * -0.55, s * -5.3), rake = (u) => 10.5 - ((10.5 - 8.95) * (u - L)) / (END - L); slatePitch(m, g, { u0: a, u1: b, top: [0.02, 10.62], foot: [2.45, 8.98], kind: SLATES, grown: lichen({ ridge: 0.5, all: 0.06, long: 4.7, seed: 8 }), wide: 0.25, gauge: 0.2, seed: 21, spout: BLACK, fascia: BLACK });
    laidWall(m, f, { u0: L, u1: END, o: -0.62, y0: FOOT, top: [[L, rake(L)], [END, rake(END)]] }, { worn: STONE }, 1, 23); wallFlank(m, f, END, 1, { o0: -5.2, o1: -0.62, y0: FOOT, top: 8.95, worn: STONE, look: STONE.far, holes: [sash(-2.15, -1.38, 7.95, 8.78, { ledge: null }), sash(-4.3, -3.6, 7.95, 8.78, { ledge: null })], seed: 25 }); wallRear(m, f, { u0: L, u1: END, o: -5.2, y0: FOOT, top: [[L, rake(L)], [END, rake(END)]], worn: STONE, look: STONE.far, seed: 27 });
    if (fine) { m.box(g, a - 0.02, b + 0.02, 0, 0.09, 10.58, 10.72, MORTAR, { under: true }); const e = s > 0 ? b : a; m.flat(g, [[e + s * 0.015, 0.02, 10.66], [e + s * 0.015, 2.45, 9.02], [e + s * 0.015, 2.45, 8.84], [e + s * 0.015, 0.02, 10.46]], [s, 0, 0], BOARD); m.box(g, e - s * 0.14 - 0.14, e - s * 0.14 + 0.14, 0.02, 0.16, 10.4, 10.6, LEAD, { under: true }); } }
  laidWall(m, f, { u0: L, u1: 11.12, o: 0, y0: FOOT, top: [[L, 9.16], [9.7, 9.05], [10.4, 9.1], [11.12, 8.95]] }, { worn: STONE }, 1, 29); wallFlank(m, f, 11.12, 1, { o0: -0.62, o1: 0, y0: FOOT, top: 8.95, worn: STONE, look: STONE.far, seed: 33 });
  m.flat(f, [[L, 0, 9.05], [11.12, 0, 8.95], [11.12, -0.62, 8.95], [L, -0.62, 9.05]], [0, 0, 1], of('concrete', 0x7b745c));
  if (fine) boulderCope(m, f, [[6.9, 0.03, 8.4, 8.84], [7.8, 0.02, 8.6, 9.08], [8.7, 0.0, 8.7, 9.2], [9.7, -0.08, 8.5, 9.06], [11.1, -0.1, 8.5, 8.94]], { wide: 0.36, tones: [0x9f9585, 0x8d8273, 0xaca292, 0x7f7668].map(lin), upright: 0.12, long: [0.22, 0.48], seed: 4 });
  // the chimneys: old stone gone gold on the left, rough cement on the right
  lichenedStack(m, f, 0.0, 0.54, -3.0, -2.38, { foot: 11.9, top: 13.0, seed: 7 }); turnedPot(m, f, 0.27, O, [[0.14, 12.95], [0.125, 13.1], [0.12, 13.4], [0.14, 13.42], [0.14, 13.52], [0.09, 13.53], [0.02, 13.3]], of('concrete', 0xb5583a));
{ const how = { tones: hexes([0x988c72, 0x8a7f68, 0xa2977d]), moss: 0.12, pale: 0.4, ragged: 0.05, far: of('concrete', 0x938a79) }; oldStack(m, f, [8.32, 8.97, -3.04, -2.34, 11.9, 12.7], { ...how, seed: 3 }); oldStack(m, f, [8.4, 8.9, -2.95, -2.43, 12.6, 12.9], { ...how, seed: 9 }); } turnedPot(m, f, 8.65, O, [[0.15, 12.85], [0.14, 12.98], [0.15, 13.0], [0.145, 13.08], [0.2, 13.1], [0.21, 13.17]], of('concrete', 0x9a6a48)); turnedPot(m, f, 8.65, O, [[0.21, 13.17], [0.19, 13.22], [0.1, 13.27], [0.01, 13.28]], of('concrete', 0x9c3524));
  if (!fine) return;
  m.flat(f, [[8.26, -2.33, 12.46], [9.02, -2.33, 12.46], [9.04, -2.0, 12.1], [8.24, -2.0, 12.1]], [0, 0.6, 1], LEAD); m.flat(f, [[8.3, -2.33, 12.46], [8.3, O, 12.62], [8.12, O, 12.5], [8.12, -2.0, 12.08]], [-0.6, 0.4, 1], LEAD); for (const u of [6.1, 6.55]) m.box(f, u - 0.2, u + 0.2, O - 0.1, O + 0.1, RIDGE + 0.02, RIDGE + 0.075, MORTAR); m.box(f, 4.05, 4.3, -1.62, -1.44, 11.52, 11.68, of('concrete', 0xc9c8c2), { under: true }); // lead at the stack's foot, two pale tiles, a small vent
  nameplate(m, f, 3.86, 4.28, 9.06, 9.29, [['cliff', 9.2, 0.2], ['cottage', 9.095, 0.32]], 0.06, 1.37);
  // the white flue and its cap, pipes and a cable on the front, the meter's box, a shelf by the door
  pipeRun(m, f, [[2.8, 0.0, 9.55], [2.8, 0.1, 9.55], [2.8, 0.1, 11.1]], WHITE, 0.055); pipeRun(m, f, [[2.8, 0.1, 10.5], [2.8, 0.1, 10.58]], WHITE, 0.075); pipeRun(m, f, [[2.8, 0.1, 10.9], [2.8, 0.1, 11.12]], WHITE, 0.07);
  m.pipe(f.across(4.82, 1.24, 1), 0, 0.01, 6.7, 8.84, BLACK); m.pipe(f, 0.07, 0.01, 6.8, 10.6, BLACK); wallCable(m, f, [[5.62, 10.6], [5.64, 9.2], [5.6, 7.2]]); wallCable(m, f, [[8.88, 10.55], [8.9, 9.2]]);
  meterBox(m, f, 5.62, 6.12, 7.2, 7.84); m.box(f, 4.9, 5.55, 0, 0.16, 7.28, 7.36, WHITE, { under: true }); block(m, f, 0.1, 0.2, 0, 0.1, 10.3, 10.45, WHITE, { c: 0.01 });
}

// How high the land lies there, from the survey: across at each u, down from the back to the lane.
const LAND = landTable([-14, -6, -2, 0, 4, 8, 12, 16, 20, 24], [-6, -4, -2, 0, 2, 3, 4, 5, 6, 7, 8, 9], [[9.5, 8.9, 8.3, 7.9, 7.8, 7.7, 8.1, 8.4, 8.5, 8.6], [9.1, 8.7, 7.7, 7.8, 7.6, 7.5, 7.6, 8.0, 8.1, 8.2], [8.4, 7.7, 7.5, 7.5, 7.4, 7.3, 7.3, 7.6, 7.7, 7.7], [7.6, 7.1, 7.1, 7.15, 7.1, 7.05, 7.0, 7.2, 7.4, 7.3], [6.9, 6.5, 6.9, 6.9, 6.95, 6.95, 6.85, 6.95, 7.0, 6.9], [6.5, 6.3, 6.7, 6.8, 6.95, 6.9, 6.65, 6.6, 6.7, 6.5], [6.1, 6.1, 6.3, 6.6, 6.8, 6.7, 6.4, 6.2, 6.4, 6.2], [5.8, 5.7, 6.2, 6.45, 6.55, 6.4, 6.2, 6.0, 6.1, 5.9], [5.6, 5.4, 6.1, 6.3, 6.3, 6.2, 6.1, 5.95, 5.7, 5.6], [5.4, 5.2, 5.8, 6.1, 6.0, 5.8, 5.85, 5.7, 5.6, 5.5], [5.2, 4.95, 5.0, 5.2, 5.2, 5.5, 5.5, 5.5, 5.45, 5.4], [5.1, 4.9, 4.95, 4.95, 5.05, 5.15, 5.3, 5.35, 5.35, 5.3]]);
const BOULDERS = [0xb6a88f, 0xa4967f, 0xc2b69f, 0x948874].map((h) => of('concrete', h)), TEAK = 0x9c9485, SANDY = [0xcdbd96, 0xc4b38c, 0xd4c5a0, 0xc9b991].map((h) => of('concrete', h));
const BOX = [0x748341, 0x64743a, 0x84914c, 0x55652f], GLOSS = [0x56722c, 0x476324, 0x66833a, 0x3b5420], SHINY = [0x344c21, 0x2b401b, 0x415b29, 0x243816, 0x536933], MIXED = [0x5f6b38, 0x6f5f45, 0x4f5f2e, 0x7a7444];

function yard(m) {
  const f = new Frame(...CLIFF), near = m.level > 2, fine = m.level > 1;
  // the hedges: a long low one over the lane, a mixed one down to the gate, and tall ones along the other side of the path
  const close = (tint, high, wide, leaf = 1.05) => ({ high, wide, tint, under: 0x2b3419, leaf, coat: near ? 3.4 : 0.7 });
  hedgeAlong(m, f, [[-3.6, 5.95], [-1, 6.0], [3, 6.15], [7, 6.35], [11.4, 6.7]], 5.95, close(BOX, 1.72, 1.9, 0.9)); hedgeAlong(m, f, [[-5.6, 5.5], [-3.4, 5.7]], 5.7, close(MIXED, 1.55, 1.7));
  hedgeAlong(m, f, [[12.3, 6.05], [15, 6.4], [18, 6.95]], 5.85, close(MIXED, 1.65, 1.9)); hedgeAlong(m, f, [[17.9, 7.0], [20.7, 7.55]], 5.6, close(BOX, 1.55, 1.8));
  looseHedge(m, f, [[11.5, 0.9], [12.6, 1.5], [14.3, 2.2], [16.6, 3.1]], 6.75, { high: 2.15, wide: 2.0, looks: SHINY, many: 2800, step: 0.7, core: 0.78, seed: 2 }); hedgeAlong(m, f, [[17.0, 3.1], [19.4, 4.3], [21.8, 5.5]], 6.35, close(GLOSS, 2.1, 2.2));
  looseHedge(m, f, [[17.5, 1.5], [19.5, 2.4], [21.5, 3.6]], 6.2, { high: 2.3, wide: 2.3, looks: SHINY, many: 900, seed: 3 });
  hedgeAlong(m, f, [[-3.4, 1.2], [-3.1, 3.6]], 7.0, close(GLOSS, 1.95, 1.5));
  forkedPalm(m, f, { at: [-0.9, 4.45], foot: 6.4, fork: 9.0, r: 0.085, kind: 'crown', heads: [[-0.85, 4.6, 10.5, 1.9]] }); forkedPalm(m, f, { at: [-0.2, 4.4], foot: 6.4, fork: [0.1, 4.5, 8.3], r: 0.085, kind: 'crown', heads: [[0.05, 4.55, 10.5, 2.0], [0.45, 4.6, 9.4, 1.7]] });
  forkedPalm(m, f, { at: [11.6, 5.6], foot: 6.2, fork: 8.4, r: 0.08, kind: 'crown', heads: [[11.6, 5.55, 9.0, 1.45]] });
  plankSeat(m, f, -13.1, 7.75, 5.12, { long: 1.9 }); plankSeat(m, f, 24.05, 12.6, 4.98, { long: 2.0, turn: 0.3 });
  if (m.level < 1) return;
  dryWall(m, f, [[-3.5, 7.15], [1, 7.35], [6, 7.65], [11, 8.0], [16, 8.3], [21.5, 8.75]].map(([u, o], i) => [u, o, LAND(u, o) - 0.5, 6.18 - (i > 3 ? 0.06 * (i - 3) : 0)]), 1, 7, 0.34, { looks: BOULDERS });
  palingGate(m, f, [22.25, 6.5], [21.9, 7.75], 5.55, 1.02, { paint: gloss(0x6e2a20), pales: 8, arch: 0.2, post: 0.09 }); wornPost(m, f, 21.75, 8.3, 5.1, 6.55, { wide: 0.5, deep: 0.42, hex: 0xb7aa95, seed: 5 });
  seat(m, f, 7.0, 0.42, 6.98, { wide: 1.35, wood: TEAK });
  growTall(m, 'cliffcottage', true); if (!fine) return;
  // the lawn, mown level with the slabs, where the survey's ground falls away under it
  { const TURF = [0x56722e, 0x5f7c34, 0x4d6829, 0x66823a].map((c) => of('render', c)), edge = [[4.0, 5.1, 6.97], [8.5, 5.1, 6.95], [8.5, 2.5, 6.97], [9.6, 2.85, 6.72], [11.2, 3.75, 6.42], [12.6, 4.5, 6.22], [13.6, 5.3, 6.02], [11.5, 6.2, 6.0], [8.0, 6.0, 6.45], [4.0, 5.8, 6.75]], c = [9.9, 4.55, 6.72]; edge.forEach((p, i) => { const q = edge[(i + 1) % edge.length]; if (i) m.flat(f, [p, q, c], [0, 0, 1], { ...TURF[0], whole: true }); });
    if (near) for (let i = 0; i < 9000; i++) { const k = 1 + Math.floor(chance(i * 1.3) * (edge.length - 1)), p = edge[k], q = edge[(k + 1) % edge.length], a = Math.sqrt(chance(i * 2.9)), b = chance(i * 4.7), at = [0, 1, 2].map((n) => c[n] * (1 - a) + a * (p[n] * (1 - b) + q[n] * b)), t = chance(i * 7.1) * 6.28, h = 0.03 + 0.035 * chance(i * 5.9), P = (w, y, d = 0) => f.at(at[0] + Math.cos(t) * w + d, at[1] + Math.sin(t) * w, at[2] + y); m.mesh.blade([P(-0.006, 0), P(0.006, 0), P(0, h, 0.02)], [0, 1, 0], TURF[i % 4], [0.7, 0.7, 1.15]); } }
  // pale slabs under the table, its chairs, the white sunshade and the black barbecue
  bigFlags(m, f, 4.0, 8.5, 2.55, 5.0, 7.0, SANDY, { size: 0.6, deep: 0.2, seed: 3, square: true });
  slatTable(m, f, 5.55, 3.95, 7.0, { long: 1.5, wide: 0.9, wood: TEAK }); cantedParasol(m, f, 5.55, 3.95, 7.0, { r: 1.45, eave: 2.02, peak: 2.55, pole: 0x8d5b35 });
  for (const [u, o, t] of [[6.75, 4.05, 1.5], [5.75, 4.85, Math.PI + 0.1], [5.95, 3.1, 0.1], [4.35, 3.95, -1.57]]) seat(m, f, u, o, 7.0, { turn: t, wide: 0.62, wood: TEAK });
  kettleGrill(m, f, 3.6, 3.35, 7.0);
}

export const CLIFF_COTTAGE = { 232632900: built(house, yard) };
