// Three houses on the slope above Porthmellon's road, Hugh Town, one behind the other: a low brown-roofed one (OpenStreetMap 233004409), the white house with a band of dormer windows under dark slates (233004450), and behind it a taller cream house whose chimney runs up the outside of its gable and steps in over a shoulder (233004455).
// From P131, P127 and P120 over the harbour, solved together within a pixel, with the laser survey (ridges and eaves within 5 cm of it); colours of the landward side from P85.
// A, B and C: u along the side to the harbour, left to right as seen from there, o out to it. Heights are above mean sea level. G is the tall house's own: u along its ridge away from the harbour, o to the right of it.
// Judged: every ground floor but the white house's two windows under its eaves, all three backs, and what the flat-roofed parts are, which only the survey shows.
import { Frame } from '../parts.js';
import { lichen } from '../recipes.js';
import { built, gloss, of } from '../kit/basics.js';
import { leaningBreast } from '../kit/chimneys.js';
import { downpipe } from '../kit/fittings.js';
import { shedDormer, tileSlope } from '../kit/roofs.js';
import { gabledBlock, gabledCross, pentBlock } from '../kit/walls.js';

const UPVC = gloss(0xf1f2f2), WHITE = of('render', 0xf0eee8), CREAM = of('render', 0xeee4d0), FELT = of('concrete', 0x8e9297), LID = of('concrete', 0x85868a), CREST = of('concrete', 0x5d5650);
const pane = (u0, u1, y0, y1, split = [], more = {}) => ({ u0, u1, y0, y1, style: { split: split.map((s) => (s - u0) / (u1 - u0)) }, make: 'casement', paint: UPVC, frame: 0.07, deep: 0.1, ajar: false, sill: false, ledge: UPVC, ...more });
const door = (u0, y0, more = {}) => ({ u0, u1: u0 + 0.9, y0, y1: y0 + 2.0, style: 'door', leaf: 'half', paint: UPVC, frame: UPVC, deep: 0.1, sill: false, ...more });
const tiles = (far, tones, moss, grown, size = {}) => ({ far, tones, wide: 0.3, gauge: 0.34, growth: { tones: moss, grown: lichen(grown) }, ...size });
const laid = (kind) => (m, f, { u0: a, u1: b, top, foot, seed }) => tileSlope(m, f, { left: () => a, right: () => b, top, foot, kind, seed });
const SLATES = tiles(0x404148, [0x424349, 0x3c3d43, 0x48494f, 0x3f4046], [0x66665f, 0x5c5c57], { ridge: 0.06, all: 0.02, seed: 4 }, { high: 0.02, gauge: 0.3 });
const BROWN = tiles(0x6d645b, [0x6a6159, 0x6e655c, 0x665e55, 0x716860], [0x7d7263, 0x766b5d, 0x857a69], { ridge: 0.3, all: 0.07, seed: 6 }), OLDER = tiles(0x74675b, [0x716458, 0x766a5d, 0x6e6156, 0x796c5f], [0x877963, 0x80735f, 0x8d8069], { ridge: 0.35, all: 0.1, seed: 8 });
const roof = (kind) => ({ cover: of('slate', kind.far), lay: laid(kind), crest: CREST, spout: UPVC, fascia: UPVC, barge: { look: UPVC, high: 0.18 } });
const fine = (m, v) => (m.level > 0.5 ? v : []);
const PLAIN = { look: WHITE };

// ---- the white house with the band of dormers
const B = new Frame(767.88, -441.12, -0.7991, 0.6012), BL = 10.97, BACK = -6.55, RB = [-3.39, 25.96], BE = [0.2, 23.35], BF = 20.9;
const steep = (a, b) => (a[1] - b[1]) / Math.abs(a[0] - b[0]), on = (a, b, o) => a[1] - steep(a, b) * Math.abs(o - a[0]);
function band(m) {
  gabledBlock(m, B, { u0: 0, u1: BL, ridge: RB, front: { o: 0, eave: BE }, back: { o: BACK, eave: [BACK - 0.2, 23.56] }, foot: 20.0, over: [0.12, 0.12], ...roof(SLATES), seed: 3, walls: {
    front: { look: WHITE, holes: fine(m, [door(5.3, BF), pane(7.45, 8.35, 22.05, 23.12), pane(8.6, 9.5, 22.05, 23.12)]) }, back: { look: WHITE, holes: fine(m, [pane(1.4, 3.0, 22.1, 23.1, [2.2]), pane(8.6, 10.0, 22.1, 23.1, [9.3])]) }, left: PLAIN, right: PLAIN } });
  // the band: one white face with two windows of three lights, under a felt roof that falls from the ridge
  const o = -0.78, slope = steep(RB, BE), lights = (u) => pane(u, u + 1.84, 24.6, 25.4, [u + 0.45, u + 1.4], { deep: 0.06 });
  shedDormer(m, B, { u0: 2.28, u1: 8.1, o, y0: on(RB, BE, o), y1: 25.5, slope, rise: 0.16, holes: fine(m, [lights(3.03), lights(6.03)]), look: UPVC, cover: FELT, edge: FELT, trim: UPVC, over: 0.12, high: 0.16 });
  // the flat-roofed part before its north end, and the porch behind (the survey)
  pentBlock(m, B, { u0: 0.05, u1: 4.6, high: [0, 23.28], low: [3.45, 23.1], foot: 19.5, cover: LID, verge: UPVC, walls: { front: { look: WHITE, holes: fine(m, [pane(0.9, 3.5, 21.4, 22.7, [1.77, 2.63])]) }, left: PLAIN, right: { look: WHITE, holes: fine(m, [pane(1.2, 2.3, 21.5, 22.7)]) } } });
  pentBlock(m, B, { u0: 5.1, u1: 7.65, high: [BACK, 23.35], low: [-7.9, 23.15], foot: 20.5, cover: LID, verge: UPVC, walls: { back: { look: WHITE, holes: fine(m, [door(5.9, 21.0)]) }, left: PLAIN, right: PLAIN } });
  if (m.level > 1) { downpipe(m, B, BL - 0.12, 0, 20.4, 23.25, UPVC); downpipe(m, B.back(0, 0), -BL + 0.12, -BACK, 20.9, 23.4, UPVC); }
}

// ---- the tall cream house behind it, with the stepped chimney
const A = new Frame(775.95, -433.28, -0.798, 0.6027), MID = 3.97, G = A.across(MID, 0, 1), LONG = 12.75, HALF = 4.0, TOP = 28.91, FALL = (TOP - 24.62) / 4.17, WING = { mid: 2.4, half: 2.35, top: 27.67, end: 10.1 - MID };
function tall(m) {
  const eave = (s) => ({ o: s * HALF, eave: [s * 4.17, 24.62] }), cream = { look: CREAM };
  gabledBlock(m, G, { u0: 0, u1: LONG, ridge: [0, TOP], front: eave(1), back: eave(-1), foot: 21.4, over: [0.15, 0.15], ...roof(BROWN), seed: 5, walls: {
    left: { look: CREAM, holes: fine(m, [pane(-0.22, 0.72, 26.1, 27.3), pane(-2.6, -1.0, 23.3, 24.5, [-1.8])]) }, right: { look: CREAM, holes: fine(m, [pane(-0.8, 0.8, 26.1, 27.3, [0]), pane(-2.8, -1.2, 23.9, 25.0, [-2])]) }, front: { look: CREAM, holes: fine(m, [pane(7.2, 8.6, 23.4, 24.35, [7.9])]) }, back: { look: CREAM, holes: fine(m, [pane(8.2, 9.6, 23.4, 24.35, [8.9])]) } } });
  gabledCross(m, G, { way: 1, mid: WING.mid, half: WING.half, from: (TOP - WING.top) / FALL - 0.1, to: WING.end, top: WING.top, eave: [WING.half + 0.15, 25.2], over: 0.12, foot: 21.4, ...roof(BROWN), seed: 9, walls: { low: { look: CREAM, holes: fine(m, [pane(4.6, 5.6, 23.5, 24.6)]) }, high: cream, end: { look: WHITE, holes: fine(m, [pane(1.7, 3.1, 23.2, 24.4, [2.4])]) } } });
  // its chimney: wider at its foot on one side, a dark slab on top
  leaningBreast(m, A, { left: [[4.82, 21.4], [4.82, 26.0], [4.82, 27.2], [4.82, 28.5]], right: [[6.75, 21.4], [6.7, 26.0], [6.2, 27.2], [6.16, 28.5]], deep: 0.5, into: 0.35, look: of('render', 0xeadac6), cap: of('concrete', 0x554b46) });
  m.box(A, 4.9, 6.08, -0.3, 0.45, 28.55, 28.72, of('concrete', 0x554b46), { back: true });
  // a flat dormer on the far side of the wing, the small bay and the store at the back (the survey)
  const o = 3.15; shedDormer(m, G, { u0: 5.05, u1: 7.35, o, y0: TOP - FALL * o, y1: 27.3, slope: FALL, rise: 0.08, holes: fine(m, [pane(5.4, 7.0, 26.15, 27.05, [6.2], { deep: 0.06 })]), look: UPVC, cover: LID, edge: UPVC, trim: UPVC, over: 0.1, high: 0.16 });
  pentBlock(m, G, { u0: 3.55, u1: 6.1, high: [-HALF, 24.5], low: [-4.85, 24.38], foot: 21.4, cover: LID, verge: UPVC, walls: { back: { look: CREAM, holes: fine(m, [door(4.4, 22.3)]) }, left: cream, right: cream } });
  pentBlock(m, G, { u0: 9.2, u1: 11.5, high: [HALF, 24.52], low: [8.15, 24.4], foot: 22.3, cover: LID, verge: UPVC, walls: { front: cream, left: { look: CREAM, holes: fine(m, [pane(5.4, 6.6, 23.35, 24.1, [6])]) }, right: cream } });
  if (m.level > 0.5) m.skylight(A, { u0: 8.05, u1: 8.7, mid: -WING.mid, ridge: WING.top + 0.03, o: 0.1, y: 25.23, from: 0.2, to: 0.42 });
  if (m.level > 1) { downpipe(m, A, 0.1, 0, 21.9, 24.6, UPVC); downpipe(m, A, 9.95, 0, 22.1, 25.1, UPVC); }
}

// ---- the low brown-roofed house before them
const C = new Frame(751.29, -456.29, -0.6283, 0.778), RC = [-4.44, 23.13], CE = [0.2, 19.52], REAR = -8.45, CF = 16.9;
function brown(m) {
  const side = { look: CREAM }, rear = { o: REAR, eave: [REAR - 0.2, 20.12] }, same = { foot: 15.7, ...roof(OLDER) };
  gabledBlock(m, C, { u0: 1.55, u1: 11.55, ridge: RC, front: { o: 0, eave: CE }, back: rear, over: [0.02, 0.1], ...same, seed: 11, walls: { front: { look: CREAM, holes: fine(m, [pane(2.2, 4.0, 17.8, 19.05, [3.1]), door(5.2, CF), pane(7.4, 9.4, 17.8, 19.05, [8.07, 8.73])]) }, back: { look: CREAM, holes: fine(m, [pane(3.2, 4.6, 18.8, 19.8, [3.9]), pane(8.4, 9.8, 18.8, 19.8, [9.1])]) }, left: side, right: side } });
  // its north end, whose back half stands in
  gabledBlock(m, C, { u0: 0.46, u1: 1.6, ridge: RC, front: { o: 0, eave: CE }, back: { o: -5.1, eave: [-5.25, on(RC, rear.eave, -5.25)] }, over: [0.12, 0], ...same, seed: 11, walls: { front: side, back: side, left: { look: CREAM, holes: fine(m, [pane(-3.2, -1.8, 20.6, 21.7, [-2.5]), pane(-3.3, -1.7, 17.8, 19.0, [-2.5])]) } } });
  // the lower south end, set back from the front
  gabledBlock(m, C, { u0: 11.55, u1: 15.35, ridge: [-5.75, on(RC, rear.eave, -5.75)], front: { o: -1.85, eave: [-1.65, 19.7] }, back: rear, over: [0, 0.12], ...same, seed: 13, walls: { front: { look: CREAM, holes: fine(m, [pane(12.6, 14.2, 17.9, 19.1, [13.4])]) }, back: side, right: side } });
  const o = -1.9, slope = steep(RC, CE); shedDormer(m, C, { u0: 6.03, u1: 9.05, o, y0: on(RC, CE, o), y1: 22.68, slope, rise: 0.15, holes: fine(m, [pane(6.75, 8.35, 21.45, 22.35, [7.55], { deep: 0.06 })]), look: UPVC, cover: FELT, edge: UPVC, trim: UPVC, over: 0.1, high: 0.16 });
  if (m.level > 1) { downpipe(m, C, 1.7, 0, 16.2, 19.4, UPVC); downpipe(m, C, 11.4, 0, 16.1, 19.4, UPVC); }
}
export const DORMER_BAND = { 233004450: built(band), 233004455: built(tall), 233004409: built(brown) };
