// The three white bungalows in one row above the west end of Porthcressa, Hugh Town (OpenStreetMap 992434022, 233003463, 992434023, from the west): one long low roof of old slates hipped at both ends,
// with flat-roofed rooms built out towards the beach. The west one has a small hipped wing, a glazed room beside it and a wide slate-hung dormer under a pale flat roof that runs right over the ridge;
// the middle one two broad windows; the east one a room with a picture window and a small dormer.
// P1431 and P1121 look at them from the Garrison, P453 and P447 from across the bay in August 2015. One set of sizes fits all four to a pixel, and the laser survey's roofs to a few centimetres.
// Judged, for no photograph shows them: the backs (flat-roofed rooms in the map's outline and the survey, their windows), the east end's window, the part of the row's front behind the flat roofs.
// u runs along the row from west to east, o out to the beach (the map's back line is 0); heights are above mean sea level.
import { glazing } from '../kit.js';
import { lichen } from '../recipes.js';
import { Frame } from '../parts.js';
import { built, gloss, of } from '../kit/basics.js';
import { flatRoom } from '../kit/porches.js';
import { boxDormer, crest, hippedEnd, hippedRoof, hippedSlope } from '../kit/roofs.js';
import { casement, glassLeaf, hungVent, sillsAt } from '../kit/windows.js';
import { pipeRun, wallDish } from '../kit/fittings.js';
import { cappedStack } from '../kit/chimneys.js';
import { eastPlot, middlePlot, westPlot } from './westgardens.js';

const F = new Frame(185.27, -455.12, 0.95652, -0.29166), FB = F.back(0, 0);
const WHITE = of('render', 0xf1f1ee), BUFF = of('render', 0xa39478), TRIM = gloss(0xf4f5f4), CHEEK = of('slate', 0x2c3036), OCHRE = of('concrete', 0x8a6f47), FELT = of('concrete', 0x7f7f7d), PALE = of('render', 0xccd3d8), LEAD = of('concrete', 0x9aa1a6), CREST = of('concrete', 0x6f6352), HUNG = of('slate', 0x4a4f57);
const slates = (slate, growth, grown, afar) => ({ afar: of('slate', afar), slate, growth, grown, wide: 0.25, gauge: 0.19, vary: 0.16 });
const OLD = slates([0x46454a, 0x4b4a4f, 0x414045], [0x5c564f, 0x655c4d], lichen({ ridge: 0.16, all: 0.04 }), 0x48464a), BROWN = slates([0x554d48, 0x5b524c, 0x4f4743], [0x72614a, 0x7c6a4c], lichen({ ridge: 0.3, all: 0.12 }), 0x5a5049);
const TOP = [7.6, 11.18], EAVE = [10.68, 8.93], REAR = [4.45, 9.05], FRONT = 10.3, BACK = 4.65, K = (TOP[1] - EAVE[1]) / (EAVE[0] - TOP[0]), on = (o) => TOP[1] - K * (o - TOP[0]), pane = { deep: 0.08 }, turned = ([o, y]) => [-o, y];
const A = 10.0, B = 18.5, WEST = [0.1, 3.77], EAST = [27.0, 23.69]; // where one house meets the next; each hip's foot and the ridge's end

// The long roof over one house: from u0 to u1, hipped at the west or the east where that is its end.
function roof(m, u0, u1, seed, { west, east } = {}) {
  const h = (e, [, y]) => e && [y, Math.abs(e[1] - e[0])], F2 = { slate: 0, seed };
  const bed = (g, a, b, l, r, top, foot) => { if (m.level > 1) m.flat(g, [[a + l, top[0], top[1] - 0.05], [b - r, top[0], top[1] - 0.05], [b, foot[0], foot[1] - 0.05], [a, foot[0], foot[1] - 0.05]], [0, 1, 1], of('slate', 0x35332f)); }, w = west ? WEST[1] - WEST[0] : 0, e = east ? EAST[0] - EAST[1] : 0;
  bed(F, u0, u1, w, e, TOP, EAVE); bed(FB, -u1, -u0, e, w, turned(TOP), turned(REAR));
  hippedSlope(m, F, u0, u1, TOP, EAVE, { hips: { left: h(west, EAVE), right: h(east, EAVE) }, ...F2, ...OLD }); hippedSlope(m, FB, -u1, -u0, turned(TOP), turned(REAR), { hips: { left: h(east, REAR), right: h(west, REAR) }, ...F2, ...OLD, seed: seed + 3 });
  const end = (g, s, [foot, ridge], look) => { const at = [s * REAR[0], s * EAVE[0]].sort((p, q) => p - q), out = -s; hippedEnd(m, g, [s * TOP[0], out * ridge, TOP[1]], [...at, out * foot, EAVE[1]], { ...look, seed: seed + 5 }); };
  if (west) { end(F.across(0, 0, -1), 1, WEST, OLD); for (const q of [EAVE, REAR]) crest(m, F, [WEST[1], TOP[0], TOP[1] + 0.03], [WEST[0], q[0], EAVE[1] + 0.05], CREST, 0.075); }
  if (east) { end(F.across(0, 0, 1), -1, EAST, BROWN); for (const q of [EAVE, REAR]) crest(m, F, [EAST[1], TOP[0], TOP[1] + 0.03], [EAST[0], q[0], EAVE[1] + 0.05], CREST, 0.075); }
  // no ridge tiles over the west house: its dormer's flat roof covers the ridge from the hip to past the next house
  if (!west) crest(m, F, [Math.max(u0, 10.45), TOP[0], TOP[1] + 0.04], [east ? EAST[1] : u1, TOP[0], TOP[1] + 0.04], CREST, 0.09);
  // the board and gutter under its eaves, where they are to be seen
  m.box(FB, -u1, -u0, -REAR[0] - 0.05, -REAR[0], REAR[1] - 0.17, REAR[1] + 0.01, TRIM, { under: true }); m.flat(FB, [[-u1, -REAR[0], REAR[1] - 0.16], [-u0, -REAR[0], REAR[1] - 0.16], [-u0, -BACK, REAR[1] - 0.16], [-u1, -BACK, REAR[1] - 0.16]], [0, 0, -1], TRIM);
}
// A flat-roofed room built out in front to o, its roof at `top`; side: windows in its east end, given by how far out they stand
const frontRoom = (m, u0, u1, o, foot, top, holes, side = [], felt = FELT) => flatRoom(m, FB, -u1, -u0, -FRONT + 0.4, o, foot, top, WHITE, holes, side, felt);
const backRoom = (m, u0, u1, o, foot, holes) => flatRoom(m, F, u0, u1, -BACK, -o, foot, 8.56, WHITE, holes, [], FELT);

function west(m) {
  const foot = 5.2, fine = m.level > 1, W = F.across(0, 0, -1); roof(m, WEST[0], A, 3, { west: WEST });
  m.wall(W, { u0: BACK, u1: FRONT, y0: foot, top: [[BACK, 8.9], [FRONT, 8.9]], look: WHITE }); m.wall(FB, { u0: -A, u1: 0, o: -BACK, y0: foot, top: [[-A, 8.95], [0, 8.95]], look: WHITE });
  // the wing: its wall runs on a little past the corner, with a dish on it
  const wing = 14.64, lights = casement(0.74, 2.3, 7.15, 8.26, { split: [0.3, 0.7] }, pane); m.wall(F, { u0: 0, u1: 3.4, o: wing, y0: foot, top: [[0, 8.8], [3.4, 8.8]], look: WHITE, holes: [lights] }); m.wall(W, { u0: FRONT - 0.2, u1: wing, y0: foot, top: [[FRONT - 0.2, 8.8], [wing, 8.8]], look: WHITE, holes: [casement(12.0, 13.1, 7.3, 8.3, { split: [0.5] }, pane)] });
  m.box(F, -0.58, 0.02, wing - 0.22, wing, foot, 8.84, WHITE, { back: true }); if (fine) { sillsAt(m, F, wing, [lights], TRIM, 0.09); wallDish(m, F, 0.42, wing, 8.05, of('render', 0xa9adaf), 0.33, 0.5); }
  hippedRoof(m, F, { u0: 0.06, u1: 3.3, o0: wing, o1: 7.9, R: [[1.67, 9.5], [1.67, 13.0]], top: 10.33, eave: 8.95, over: 0.13, ...BROWN, seed: 11, sides: ['front', 'right', 'left', 'back'], fascia: TRIM, hips: OCHRE });
  m.wall(F, { u0: 3.2, u1: A, o: FRONT, y0: 7.9, top: [[3.2, 8.86], [A, 8.86]], look: WHITE }); eave(m, 3.2, A);
  // the glazed room: posts and doors under a flat roof, one light propped open, its east end rendered and never painted
  const [p, q, o, top] = [5.11, 10.1, 16.06, 8.5], low = 6.5, side = F.across(p, 0, -1), E = F.across(q, 0, 1);
  m.wall(F, { u0: 3.3, u1: p, o: wing, y0: foot, top: [[3.3, 8.05], [p, 8.05]], look: WHITE, holes: [casement(3.55, 4.95, 6.95, 7.95, { split: [0.5] }, { deep: 0.05 })] }); m.wall(F, { u0: p, u1: q, o, y0: foot, top: [[p, low], [q, low]], look: WHITE }); glazing(m, F, o, { u0: p, u1: q, y0: low, top: [[p, top], [q, top]], at: [6.12, 7.0, 7.9, 8.75, 9.35], rails: [], look: TRIM, w: 0.12, seed: 71 });
  if (fine) { glassLeaf(m, F, o + 0.03, [5.24, 6.06], low + 0.04, 8.02, { seed: 5 }); hungVent(m, F, o + 0.03, { u0: 7.07, u1: 7.84, y0: 8.08, y1: 8.44, out: 0.26, w: 0.06, paint: TRIM }); } for (const [s, t] of [[5.15, 6.12], [7.0, 7.9]]) m.box(F, s, t, o - 0.02, o + 0.02, 8.02, 8.1, TRIM, { under: true }); m.box(F, 9.42, q - 0.06, o, o + 0.03, low, 8.44, TRIM);
  m.wall(side, { u0: FRONT - 0.3, u1: o, y0: foot, top: [[FRONT - 0.3, top], [o, top]], look: WHITE, holes: [casement(14.86, 15.78, 7.0, 8.3, { split: [] }, { deep: 0.05 })] }); m.wall(E, { u0: -o, u1: -FRONT + 0.4, y0: foot, top: [[-o, top], [-FRONT + 0.4, top]], look: BUFF });
  const lid = (a, b, e, top) => { m.box(F, a, b, FRONT - 0.3, e, top - 0.02, top + 0.16, TRIM, { under: true }); m.flat(F, [[a, FRONT - 0.3, top + 0.165], [b, FRONT - 0.3, top + 0.165], [b, e, top + 0.165], [a, e, top + 0.165]], [0, 0, 1], FELT); }; lid(p - 0.1, q + 0.05, o + 0.14, top); lid(3.3, p, wing + 0.1, 8.05);
  if (fine) pipeRun(m, F, [[p + 0.05, o + 0.06, 8.45], [p + 0.05, o + 0.06, 6.0]], TRIM);
  // the great dormer, slate-hung, its flat roof one sheet from front to back
  const [a, b, f] = [3.6, 10.28, 10.05], dorm = { foot: 9.3, lid: 11.1, look: of('slate', 0x393e45), cheeks: HUNG, edge: TRIM, cover: PALE, thick: 0.13, over: 0.14 }, list = [casement(3.85, 5.25, 9.85, 10.88, { split: [0.5] }, { deep: 0.04 }), casement(5.95, 7.0, 9.85, 10.88, { split: [0.42] }, { deep: 0.04 }), casement(8.1, 9.85, 9.8, 10.88, { split: [0.62] }, { deep: 0.04 })];
  boxDormer(m, F, { u0: a, u1: b, o: f, slope: [TOP, EAVE], holes: list, to: TOP[0], ...dorm }); boxDormer(m, FB, { u0: -b, u1: -a, o: -5.05, slope: [turned(TOP), turned(REAR)], holes: [casement(-8.6, -7.2, 9.95, 10.85, { split: [0.5] }, { deep: 0.04 }), casement(-5.6, -4.6, 9.95, 10.85, { split: [0.5] }, { deep: 0.04 })], to: -TOP[0], ...dorm });
  if (m.level > 0.5) { sillsAt(m, F, f, list, TRIM, 0.13); m.flat(F, [[a - 0.1, f + 0.01, on(f) + 0.06], [b + 0.1, f + 0.01, on(f) + 0.06], [b + 0.1, 10.9, on(10.9) + 0.06], [a - 0.1, 10.9, on(10.9) + 0.06]], [0, K, 1], LEAD); }
  backRoom(m, 0.1, 8.65, 0.1, foot, [casement(-7.6, -6.2, 7.2, 8.2, { split: [0.5] }, pane), { u0: -4.7, u1: -3.85, y0: 6.15, y1: 8.15, style: 'door', leaf: 'half', paint: TRIM, frame: TRIM, step: false, sill: false }, casement(-2.6, -1.4, 7.2, 8.2, { split: [0.5] }, pane)]);
  westPlot(m);
}

function middle(m) {
  const foot = 5.2; roof(m, A, B, 17); m.wall(FB, { u0: -B, u1: -A, o: -BACK, y0: foot, top: [[-B, 8.95], [-A, 8.95]], look: WHITE });
  const list = [casement(11.05, 12.45, 7.2, 8.34, { split: [0.5] }, pane), casement(13.0, 14.72, 7.2, 8.34, { split: [0.5] }, pane)]; frontRoom(m, 10.12, 15.52, 14.03, foot, 8.58, list, [casement(-13.85, -12.25, 7.2, 8.34, { split: [0.34] }, pane)], of('concrete', 0x99a2ab));
  if (m.level > 1) { m.box(F, 10.95, 14.82, 14.03, 14.1, 7.06, 7.18, TRIM, { under: true }); pipeRun(m, F, [[15.44, 14.09, 8.5], [15.44, 14.09, 6.0]], TRIM); }
  backRoom(m, 11.85, 17.1, 0.8, foot, [casement(-16.2, -14.9, 7.2, 8.2, { split: [0.5] }, pane), casement(-13.6, -12.8, 7.3, 8.2, { split: [] }, pane)]);
  // the stretch of front between its flat room and the next
  m.wall(F, { u0: 15.5, u1: B, o: FRONT, y0: foot, top: [[15.5, 8.86], [B, 8.86]], look: WHITE, holes: [{ u0: 16.5, u1: 17.4, y0: 6.1, y1: 8.15, style: 'door', leaf: 'half', paint: TRIM, frame: TRIM, step: false, sill: false }] }); eave(m, 15.5, B);
  middlePlot(m);
}
const eave = (m, a, b) => { m.box(F, a, b, EAVE[0] - 0.05, EAVE[0], EAVE[1] - 0.16, EAVE[1] + 0.01, TRIM, { under: true }); m.flat(F, [[a, FRONT, EAVE[1] - 0.15], [b, FRONT, EAVE[1] - 0.15], [b, EAVE[0], EAVE[1] - 0.15], [a, EAVE[0], EAVE[1] - 0.15]], [0, 0, -1], TRIM); };

function east(m) {
  const foot = 4.9, end = 26.75, E = F.across(end, 0, 1); roof(m, B, EAST[0], 29, { east: EAST }); m.wall(FB, { u0: -end, u1: -B, o: -BACK, y0: foot, top: [[-end, 8.95], [-B, 8.95]], look: WHITE });
  m.wall(E, { u0: -FRONT, u1: -BACK, y0: foot, top: [[-FRONT, 8.86], [-BACK, 8.86]], look: WHITE, holes: [casement(-7.9, -6.8, 7.1, 8.2, { split: [0.5] }, pane)] }); m.box(E, -EAVE[0], -REAR[0], EAST[0] - end - 0.05, EAST[0] - end, EAVE[1] - 0.16, EAVE[1] + 0.01, TRIM, { under: true }); m.flat(E, [[-EAVE[0], 0, EAVE[1] - 0.15], [-REAR[0], 0, EAVE[1] - 0.15], [-REAR[0], 0.25, EAVE[1] - 0.15], [-EAVE[0], 0.25, EAVE[1] - 0.15]], [0, 0, -1], TRIM);
  m.wall(F, { u0: 23.3, u1: end, o: FRONT, y0: foot, top: [[23.3, 8.86], [end, 8.86]], look: WHITE, holes: [casement(23.95, 24.75, 7.08, 8.28, { split: [], vent: [0.78] }, pane)] }); eave(m, 23.3, EAST[0]);
  // the room with the picture window: one broad pane, a post, a narrower light over a small one; three lights in its east end
  const list = [casement(18.98, 21.45, 7.15, 8.44, { split: [] }, pane), casement(21.88, 22.95, 7.15, 8.44, { split: [], vent: [0.3] }, pane)]; frontRoom(m, 18.44, 23.37, 14.17, foot, 8.54, list, [casement(-13.85, -10.85, 7.15, 8.38, { split: [0.36, 0.72] }, pane)], of('concrete', 0xb0aca6));
  if (m.level > 1) { m.box(F, 18.9, 23.4, 14.17, 14.25, 7.05, 7.14, TRIM, { under: true }); pipeRun(m, F, [[26.6, FRONT + 0.06, 8.8], [26.6, FRONT + 0.06, 5.5]], TRIM); }
  const w = casement(19.9, 22.0, 9.74, 10.78, { split: [0.68] }, { deep: 0.04, frame: 0.09 }); boxDormer(m, F, { u0: 19.78, u1: 22.12, o: 9.79, foot: on(9.79), lid: 10.86, slope: [TOP, EAVE], holes: [w], look: TRIM, cheeks: CHEEK, edge: of('render', 0xd9dad8), cover: of('concrete', 0x75736f), thick: 0.11, over: 0.2 });
  if (m.level > 0.5) { m.box(F, 19.74, 22.16, 9.79, 9.87, 9.62, 9.71, TRIM, { under: true }); m.flat(F, [[19.7, 9.8, on(9.8) + 0.06], [22.3, 9.8, on(9.8) + 0.06], [22.3, 10.1, on(10.1) + 0.06], [19.7, 10.1, on(10.1) + 0.06]], [0, K, 1], LEAD); }
  cappedStack(m, F, { u: 18.52, o: TOP[0], l: 0.72, w: 1.05, y0: 10.5, y1: 12.2, look: of('render', 0xc4bdac), cap: of('concrete', 0x94866f) });
  backRoom(m, 20.65, 26.85, 0.65, foot, [casement(-26.0, -24.6, 7.0, 8.15, { split: [0.5] }, pane), casement(-23.2, -22.0, 7.0, 8.15, { split: [0.5] }, pane)]);
  eastPlot(m);
}

export const WEST_BUNGALOWS = { 992434022: built(west), 233003463: built(middle), 992434023: built(east) };
