// Hilltop, Tresco: an old granite house of two low storeys under brown slates, a stone lean-to behind, a little gabled porch, and a garden of palms, flax and hydrangeas down to the lane.
// Read from P1253 (its front), P548 (its south-west end, older), P1285 and P1203 (its north-east end, from high up), solved together with the laser survey (photo-tools/house).
// u runs along the front from its south-west end, o out from it to the lane. Metres over mean sea. The plants that stand on the land, and the ground: tools/scenery/own/hilltop.json.
// Judged, not seen: the porch's door (its gable is behind the flax), the back (the survey gives its roofs; its walls are left without openings), the left ground-floor window's left half.
import { block } from '../kit.js';
import { Frame } from '../parts.js';
import { lichen, slated } from '../recipes.js';
import { built, gloss, hexes, of, turnedAt } from '../kit/basics.js';
import { laidStack, turnedPot } from '../kit/chimneys.js';
import { bigFlags } from '../kit/ground.js';
import { forkedPalm, growBig, palmTree, set, tallEchium } from '../kit/planting.js';
import { picketGate, roughWall } from '../kit/yardwalls.js';
import { bentPipe, ovalBoard, slackWire, wire } from '../kit/fittings.js';
import { gabledBlock, gabledCross, jambStones, leanBlock } from '../kit/walls.js';
import { boxSash, halfDoor } from '../kit/windows.js';

export const HILLTOP = [-987.75, -5381.08, 0.8395, -0.5434];
const L = 9.36, O = -2.81, TOP = 21.95, D = -5.73, FOOT = 14.9;
const WHITE = gloss(0xf1f2ef), GUTTER = gloss(0xc9ccca, 'grey'), DARK = of('boards', 0x3b352f), SILL = of('slate', 0x3f4143), LEAD = of('concrete', 0x8b9093), CAP = of('concrete', 0x8a8068), CLAY = of('render', 0xa8452f), BLACK = gloss(0x24262a, 'black');
const TONES = hexes([0xa99880, 0x9c8a74, 0xb5a78f, 0x927f6c, 0xa8917b, 0xbcae99, 0x9d8e7c, 0xae947f]), PALE = of('concrete', 0xa3957f);
const BIG = { look: of('squared', 0xae9d86), stone: { tones: TONES, look: of('squared', 0xae9d86), mortar: PALE, high: [0.3, 0.46], long: [0.4, 1.0], rag: 0.02, joint: 0.014, swell: 0, rough: 0.01, split: 0.15, vary: 0.16 }, block: of('concrete', 0xb7a78f), hewn: { tones: TONES, mortar: PALE, high: [0.27, 0.43], long: [1.1, 2.5], slips: 0.3, joint: 0.018, pale: 0.25, cell: 0.13, fit: true } };
const ENDS = { look: of('coursed', 0xa99c87), stone: { ...BIG.stone, look: of('coursed', 0xa99c87), high: [0.16, 0.34], long: [0.2, 0.6], joint: 0.02 }, hewn: { ...BIG.hewn, high: [0.16, 0.34], long: [0.9, 2.2], slips: 0.5, joint: 0.026 } };
const COVER = of('slate', 0x5a5048), OLD = { slate: [0x5d5652, 0x675f5a, 0x544e4b, 0x6f6760, 0x625a55], growth: [0xb0622a, 0x9c6a40, 0xba6c30, 0x7f7262], wide: 0.27, gauge: 0.18, thick: 0.022, vary: 0.2 }, NEWER = { slate: [0x3f3b3a, 0x474240, 0x393635], growth: [0x5b5046], wide: 0.27, gauge: 0.18, thick: 0.03, vary: 0.12 };
const CREST = of('slate', 0x3b3735), fall = (TOP - 19.84) / (0.17 - O), roof = (o) => TOP - fall * (o - O);
const sash = (a, b, c, d, more) => boxSash(a, b, c, d, 2, { paint: WHITE, frame: 0.085, deep: 0.07, ledge: SILL, ...more });

function house(m) {
  const f = new Frame(...HILLTOP), near = m.level > 2, fine = m.level > 1;
  const up = [sash(2.42, 3.27, 18.62, 19.68), sash(4.58, 5.43, 18.62, 19.68), sash(6.7, 7.55, 18.62, 19.68)], down = [sash(2.45, 3.35, 16.1, 17.4), sash(6.68, 7.55, 16.05, 17.35)];
  gabledBlock(m, f, { u0: 0, u1: L, ridge: [O, TOP], front: { o: 0, eave: [0.17, 19.84] }, back: { o: D, eave: [D - 0.1, 19.88] }, foot: FOOT, cover: COVER, slates: { ...OLD, grown: lichen({ ridge: 0.85, all: 0.03, long: L, seed: 5 }), back: { grown: lichen({ ridge: 0.25, all: 0.03, long: L, seed: 8 }) } }, crest: CREST, over: [0.05, 0.05], barge: { look: of('render', 0xb0a48f), high: 0.1 }, spout: GUTTER, seed: 9, walls: {
    front: { ...BIG, holes: [...up, ...down], blocks: jambStones([...up, ...down], { long: [0.62, 0.38], high: 0.36, over: 0, keep: [0, L] }).concat(down.map((h) => [h.u0 - 0.2, h.u1 + 0.22, h.y1 + 0.012, h.y1 + 0.34])) },
    back: ENDS, left: ENDS, right: ENDS } });
  leanBlock(m, f, { u0: 0, u1: L, o0: D, o1: -7.88, top: [D, 18.58], foot: [-7.98, 17.39], base: FOOT, slates: OLD, grown: lichen({ ridge: 0.1, all: 0.04, long: L, seed: 3 }), spout: GUTTER, seed: 15, walls: { left: ENDS, right: ENDS, long: ENDS } });
  // its two stacks, lead at their feet, a cement cap leaning in to the pot
  const face = { look: of('concrete', 0xa5977c), stone: { ...ENDS.stone, tones: hexes([0xa39373, 0x948768, 0xb0a07c, 0x8c8064]), look: of('concrete', 0xa5977c), high: [0.28, 0.4], long: [0.3, 0.62] }, hewn: { ...BIG.hewn, tones: hexes([0xa39373, 0x948768, 0xb0a07c, 0xaa8c50]), high: [0.28, 0.4], long: [1, 1.7], slips: 0.1, joint: 0.012, moss: 0.25 } };
  for (const [a, b, seed] of [[0.02, 0.61, 21], [8.7, 9.34, 27]]) {
    laidStack(m, f, { u0: a, u1: b, o0: O - 0.4, o1: O + 0.4, y0: 21.3, y1: 22.6 }, face, { look: CAP, high: 0.26, hip: 0.09, over: 0.11 }, [], CLAY, seed);
    if (fine) { m.box(f, a - 0.035, b + 0.035, O - 0.44, O + 0.44, 21.4, 21.74, LEAD, { back: true }); m.box(f, a - 0.03, b + 0.03, O - 0.43, O + 0.43, 22.1, 22.17, CAP, { back: true, under: true }); }
  }
  if (fine) turnedPot(m, f, 0.31, O, [[0.13, 22.8], [0.12, 23.0], [0.15, 23.01], [0.15, 23.07], [0.1, 23.07], [0.09, 22.95]], CLAY);
  // newer slates let in where old ones went, and the white pipe that stands on the roof
  if (near) for (const [a, b, p, q, s] of [[2.2, 3.1, 0.1, 0.7, 1], [2.75, 3.9, 0.62, 1.25, 2], [5.55, 6.2, 0.42, 0.78, 3]]) { const k = Math.hypot(1, fall), at = (v) => 0.17 - v / k; slated(m, f, { left: () => a, right: () => b, top: [at(q), roof(at(q)) + 0.003], foot: [at(p), roof(at(p)) + 0.003], ...NEWER, grown: () => 0, seed: 40 + s, backed: false }); }
  if (fine) { m.mesh.bar(f.at(5.95, -0.66, roof(-0.66) - 0.05), f.at(5.95, -0.66, roof(-0.66) + 0.42), 0.06, WHITE, near ? 12 : 6); m.pipe(f, 0.13, 0, 15.3, 19.75, WHITE); m.box(f, 0, L, 0, 0.03, 19.7, 19.79, DARK, { under: true }); }
  // the porch
  gabledCross(m, f, { way: 1, mid: 4.87, half: 0.9, from: 0, to: 1.45, top: 18.1, eave: [1.02, 17.22], foot: FOOT, cover: COVER, slates: { ...OLD, slate: [0x4a433e, 0x524a44, 0x443e3a], grown: () => 0.03 }, crest: CREST, barge: { look: WHITE, high: 0.2 }, over: 0.14, spout: WHITE, seed: 33, walls: { low: ENDS, high: ENDS, end: { ...ENDS, holes: [halfDoor(4.42, 5.3, 15.35, 17.35, WHITE)] } } });
  if (!fine) return;
  wire(m, f, [[3.98, 0.02, 19.7], [3.96, 0.02, 18.4], [3.94, 0.02, 15.5]], BLACK, 0.012); block(m, f, 4.3, 5.42, 1.4, 1.75, 15.2, 15.34, of('concrete', 0x8c867b), { back: true, c: 0.015 });
  if (near) { bentPipe(m, f, [[0.13, 0.13, 19.72], [0.13, 0.05, 19.6]], WHITE, 0.035); slackWire(f.at(0.05, O, 21.9).map((v) => v), f.at(-19, O - 6, 23.5), 0.35); }
}

// How high the path lies, from the gate to the lane.
const PATH = (u, o) => 15.93 + 0.01 * (o - 7), FLAGS = [0x8f8678, 0x857c6f, 0x9a9183, 0x7d7569].map((h) => of('concrete', h)), PALES = of('boards', 0x6c6051), OLDSTONE = { tones: hexes([0x8a8072, 0x9a8f80, 0x7c7266, 0xa39786, 0x8f7b6a]), look: of('rubble', 0x8c8172), mortar: of('concrete', 0x5d5346), high: [0.16, 0.34], long: [0.2, 0.6], rag: 0.07, joint: 0.012, swell: 0.02, rough: 0.02, split: 0.4, vary: 0.25 };

function yard(m) {
  const f = new Frame(...HILLTOP), near = m.level > 2, fine = m.level > 1;
  // cabbage palms: three leaning heads over the shrubs by the gate, a small one under the left window, the tall forked pair at the right, and a shaggy one with two heads
  const palm = (at, foot, fork, heads, more) => (fine ? forkedPalm(m, f, { at, foot, fork, heads, r: 0.085, kind: 'darkcrown', ...more }) : palmTree(m, f, { low: [...at, foot], fork: [...at, fork], r: 0.16, heads: heads.slice(0, 2) }));
  palm([-0.42, 7.25], 15.7, 17.1, [[-0.45, 7.3, 18.3, 1.5], [-1.1, 7.2, 18.15, 1.45]], { plume: 0.34, plumes: [[-1.05, 7.35, 18.6]] }); palm([0.3, 7.0], 15.8, 17.3, [[0.35, 7.1, 18.75, 1.5], [0.75, 6.3, 18.5, 1.2]], { plume: 0.34, plumes: [[0.72, 7.2, 18.95]] });
  palm([1.72, 4.5], 15.9, 17.1, [[1.84, 4.5, 17.65, 0.8]], { plume: 0.34, plumes: [[1.95, 4.6, 17.85]] });
  palm([7.55, 2.34], 15.6, 19.2, [[8.35, 1.8, 22.1, 1.76], [7.25, 1.7, 21.4, 1.56], [9.3, 1.6, 21.3, 1.62], [6.7, 1.9, 21.0, 1.3], [7.55, 2.0, 20.1, 1.76], [6.1, 1.8, 20.2, 1.3]], { r: 0.13 }); palm([8.15, 1.56], 15.6, 18.6, [[8.9, 1.2, 20.6, 1.43], [9.4, 1.5, 19.7, 1.43]]);
  palmTree(m, f, { low: [10.35, 2.5, 15.7], fork: [10.0, 2.5, 18.3], r: 0.14, heads: [[9.95, 2.5, 18.5, 1.9]], kind: 'darkcrown', skirt: 46 }); palmTree(m, f, { low: [10.5, 2.5, 15.7], fork: [11.0, 2.5, 18.15], r: 0.14, heads: [[11.05, 2.5, 18.4, 1.9]], kind: 'darkcrown', skirt: 46 });
  palm([15.5, 4.0], 16.2, 19.6, [[14.8, 4.0, 21.0, 1.56], [16.7, 4.0, 21.9, 1.69], [15.6, 4.2, 21.6, 1.43]]); palm([13.4, 3.4], 16.2, 18.4, [[12.9, 3.4, 20.3, 1.69], [14.0, 3.4, 20.4, 1.56]]);
  growBig(m, 'hilltop');
  // the end of an old stone building, left standing in the bank and grown over
  roughWall(m, f, [[10.4, 3.8, 15.8, 17.9], [10.7, 3.7, 15.8, 18.6], [11.3, 3.5, 15.8, 18.3], [12.3, 3.2, 15.9, 17.5]], { thick: 0.4, cap: false, how: OLDSTONE, seed: 61 });
  if (!fine) return;
  set(m, f, [['russetivy', 10.25, 3.8, 17.5, 0.7, 6], ['freshivy', 10.3, 3.9, 16.9, 0.8, 7], ['freshivy', 11.3, 3.9, 18.1, 0.7], ['copperleaf', 10.9, 4.1, 17.9, 0.5, 1], ['greenaeonium', 11.6, 3.9, 17.6, 0.6, 2], ['freshivy', 12.0, 3.6, 17.5, 0.8, 3], ['russetivy', 10.6, 4.2, 17.4, 0.6, 4], ['magentadaisies', 11.9, 3.9, 17.9, 0.5, 5]]);
  for (const [u, o, top, seed] of [[5.2, 1.8, 18.0, 1], [5.55, 1.7, 18.25, 2], [5.95, 1.8, 18.0, 3]]) tallEchium(m, f, u, o, 15.5, { bare: 16.3, top: top - 0.85, spire: top, long: 0.4, leaves: near ? 150 : 50, seed });
  // the gate of weathered pales with its name on it, and the slabs from it to the lane
  picketGate(m, f, 1.68, 2.48, 7, 15.93, { high: 0.93, rise: 0.05, paint: PALES, gap: 0.035, boards: 7 }); for (const u of [1.58, 2.57]) m.box(f, u - 0.06, u + 0.06, 6.92, 7.04, 15.6, 16.95, PALES, { back: true }); ovalBoard(m, f, 2.04, 16.68, ['hill top', 0.47, 0.085], { o: 7.05, wide: 0.66, high: 0.2 });
  bigFlags(m, turnedAt(f, 2.06, 7.05, -0.45), -0.52, 0.52, 0, 2.85, (u, o) => PATH(0, 7 + o), FLAGS, { size: 0.52, square: true, seed: 5, deep: 0.3 }); bigFlags(m, f, 1.5, 2.55, 1.9, 6.95, (u, o) => 15.5 + 0.083 * (o - 1.9), FLAGS, { size: 0.52, square: true, seed: 7, deep: 0.4 }); bigFlags(m, f, 2.55, 5.3, 1.9, 2.9, 15.5, FLAGS, { size: 0.5, square: true, seed: 9, deep: 0.3 });
}

export const HILLTOP_HOUSE = { 232609979: built(house, yard) };
