// The green boarded house and the blue one beside it, in one line behind Old Grimsby's beach, Tresco: each under a long roof of dark slates, with small gabled bays towards the sea.
// Read from P87 (from the air, from the south-east) and P1345 (over the roofs, from the east), solved together with the laser survey (photo-tools/house). P1345 is the newer one and gives the paint; in P87 both houses are darker.
// G, B: the green one, the blue one. u runs along each from its south end, o out towards the beach. Metres over mean sea. The hedge, the lane's end and the scrub: tools/scenery/own/oldgrimsbyboarded.json.
// Judged, not seen: everything that looks west or north, left plain; the doors, which no photo shows; what is below the hedge; that the boards lie level.
import { Frame } from '../parts.js';
import { built, gloss, of, outward } from '../kit/basics.js';
import { laidStack } from '../kit/chimneys.js';
import { leafMound } from '../kit/planting.js';
import { hippedArm } from '../kit/roofs.js';
import { gabledBlock, gabledCross, laidFlank, laidWall } from '../kit/walls.js';
import { lightPane, windowPapers } from '../kit/windows.js';
import { lineWall } from '../kit/yardwalls.js';

const G_FRAME = [-769.063, -5689.411, 0.1792, -0.9838], B_FRAME = [-766.72, -5707.848, 0.1792, -0.9838];
const WHITE = gloss(0xeef0ef), SPOUT = gloss(0x2b2c2e, 'black'), COVER = of('slate', 0x45474f), CREST = of('render', 0x8f6f60), LEAD = of('render', 0xaeb2b5), CREAM = { look: of('render', 0xd2c8b6) }, PINK = { look: of('render', 0xcdb3a4) }, SLAB = { ...of('render', 0xb9ae9e), whole: true };
const SLATES = { slate: [0x464952, 0x3e414a, 0x4d4f58, 0x393c45, 0x50525a], growth: [0x8a7a4c, 0x77704e], wide: 0.3, gauge: 0.2, vary: 0.14, grown: (u, v) => (v < 0.5 ? 0.12 : 0.02) };
const boards = (hex) => ({ boards: { level: true, look: of('boards', hex), high: 0.16, vary: 0.1 } }), GREEN = boards(0x8b9d76), BLUE = boards(0xaebfdc);
const roof = { cover: COVER, slates: SLATES, spout: SPOUT }, BARGE = { look: WHITE, high: 0.17 };
// A casement in a broad white surround.
const light = (u0, u1, y0, y1, split = [0.5], more) => lightPane(u0, u1, y0, y1, WHITE, { style: { split }, frame: 0.09, ledge: WHITE, ...more });
// A cream blind drawn right down behind the glass of such a light.
const drawn = (m, g, o, u0, u1, y0, y1) => { if (m.level > 1) windowPapers(m, g, o - 0.075, [[u0 + 0.1, u1 - 0.1, y0 + 0.1, y1 - 0.1, 0xd8d0b4]]); };

// A gabled bay on the front: its ridge at u, `half` to its eaves either way and `wall` to its walls, standing out to `out`. main: the eave [o, y] and the steepness of the roof it runs into.
function bay(m, f, { u, half, wall, out, top, eave, foot, paint, holes, main, seed }) {
  gabledCross(m, f, { ...roof, way: 1, mid: u, half: wall, from: -1.6, to: out, top, eave: [half, eave], over: 0.14, crest: CREST, barge: BARGE, foot, seed, walls: { low: paint, high: paint, end: { ...paint, holes } } });
  if (m.level < 2) return; const [o1, y1, k] = main, o0 = o1 - (top - y1) / k, du = (half * (top - y1)) / (top - eave); // lead in the two valleys
  for (const s of [-1, 1]) m.flat(f, [[u, o0, top + 0.03], [u + s * du, o1, y1 + 0.03], [u + s * (du + 0.13), o1, y1 + 0.03], [u + s * 0.13, o0 - 0.06, top + 0.06]], [0, k, 1], LEAD);
}

// The slabs on the stacks at the light level, where `laidStack` leaves them out.
const lids = (m, f, us, o) => { if (m.level < 0.6) for (const u of us) m.box(f, u - 0.42, u + 0.42, o - 0.39, o + 0.39, 13.2, 13.31, SLAB, { back: true }); };

function green(m) {
  const f = new Frame(...G_FRAME), L = 17.38, W = 6.77, O = -W / 2, FOOT = 6.9, TOP = 12.63, EAVE = 10.16, LIP = 0.13, HIP = 3.26, head = EAVE + 0.03, B = f.back(0, 0);
  hippedArm(m, f, { ...roof, u0: -LIP, u1: L + 0.08, ridge: [O, TOP], front: [LIP, EAVE], back: [-W - LIP, EAVE], hip: { left: HIP + LIP }, tones: [0x96705f, 0x8b6757, 0x9f7b6b], under: LIP + 0.03, seed: 5 });
  if (m.level > 1) m.box(f, HIP, L + 0.08, O - 0.11, O + 0.11, TOP - 0.02, TOP + 0.07, CREST);
  laidWall(m, f, { u0: 0, u1: L, y0: FOOT, top: [[0, head], [L, head]] }, { ...GREEN, holes: [light(7.2, 7.8, 8.3, 9.65, []), light(9.75, 10.8, 8.3, 9.75), light(16.2, 16.75, 8.3, 9.65, [])] }, 1, 7);
  laidWall(m, B, { u0: -L, u1: 0, o: W, y0: FOOT, top: [[-L, head], [0, head]] }, GREEN, -1, 9);
  laidFlank(m, f, 0, -1, { o0: -W, o1: 0, y0: FOOT - 0.2, top: head }, { ...GREEN, holes: [light(-6.05, -4.95, 8.3, 9.75), light(-2.2, -1.2, 8.25, 9.72)] }, 11);
  laidFlank(m, f, L, 1, { o0: -W, o1: 0, y0: FOOT, top: [[-W, head], [O, TOP - 0.1], [0, head]] }, GREEN, 13);
  const S = outward(f, 0, -1); for (const [a, b] of [[-6.05, -4.95], [-2.2, -1.2]]) drawn(m, S.g, 0, Math.min(S.s * a, S.s * b), Math.max(S.s * a, S.s * b), 8.28, 9.73);
  if (m.level > 0.5) { const { g, s: k } = outward(f, L, 1); for (const e of [LIP, -W - LIP]) { m.flat(g, [[k * O, 0.09, TOP], [k * e, 0.09, EAVE], [k * e, 0.09, EAVE - 0.15], [k * O, 0.09, TOP - 0.16]], [0, 1, 0], WHITE); } }
  for (const [u, seed] of [[4.18, 15], [13.2, 19]]) bay(m, f, { u, half: 2.15, wall: 1.84, out: 1.3, top: 11.03, eave: 9.96, foot: FOOT, paint: GREEN, main: [LIP, EAVE, 0.703], seed, holes: [light(u - 1.52, u - 0.47, 8.22, 9.8), light(u + 0.47, u + 1.52, 8.22, 9.8)] });
  lids(m, f, [8.6, 16.95], O); for (const [u, seed] of [[8.6, 23], [16.95, 27]]) laidStack(m, f, { u0: u - 0.43, u1: u + 0.43, o0: O - 0.33, o1: O + 0.33, y0: 12.1, y1: 13.22 }, CREAM, { look: SLAB, high: 0.09, over: 0.06 }, [], SLAB, seed);
  if (m.level > 1) for (const u of [0.1, 6.5, 11.0]) m.pipe(f, u, 0, FOOT + 0.3, EAVE - 0.05, SPOUT);
}

function blue(m) {
  const f = new Frame(...B_FRAME), L = 8.6, W = 6.45, O = -W / 2, FOOT = 7.1, TOP = 12.58, EAVE = 10.27;
  gabledBlock(m, f, { ...roof, u0: 0, u1: L, ridge: [O, TOP], front: { o: 0, eave: [0.13, EAVE] }, back: { o: -W, eave: [-W - 0.13, EAVE] }, foot: FOOT, over: [0.13, 0.13], crest: CREST, barge: BARGE, seed: 31, walls: {
    front: { ...BLUE, holes: [light(1.1, 1.95, 8.75, 9.8, []), light(7.2, 7.65, 8.6, 9.8, [])] }, back: BLUE, left: BLUE, right: BLUE } });
  bay(m, f, { u: 4.47, half: 1.92, wall: 1.7, out: 0.93, top: 11.68, eave: 10.26, foot: FOOT, paint: BLUE, main: [0.13, EAVE, 0.689], seed: 35, holes: [light(3.07, 3.98, 8.55, 9.9, []), light(5.02, 5.98, 8.52, 9.87)] }); drawn(m, f, 0.93, 3.07, 3.98, 8.55, 9.9);
  lids(m, f, [0.35, 8.25], O); for (const [u, w, seed] of [[0.35, CREAM, 41], [8.25, PINK, 45]]) laidStack(m, f, { u0: u - 0.35, u1: u + 0.35, o0: O - 0.33, o1: O + 0.33, y0: 12.1, y1: 13.22 }, w, { look: SLAB, high: 0.09, over: 0.06 }, [], SLAB, seed);
  if (m.level > 1) for (const u of [0.12, 8.48]) m.pipe(f, u, 0, FOOT + 0.3, EAVE - 0.05, SPOUT);
}

// The low wall of pale stones at the corner of the green house's grass.
function greenGarden(m) {
  const f = new Frame(...G_FRAME);
  if (m.level > 1) lineWall(m, f, [[-0.9, 0.35], [1.35, 1.55], [3.75, 4.25]], { foot: [6.7, 6.5], top: [7.75, 7.6], wide: 0.42, seed: 51 });
}
// The pale-leaved shrub against the blue house, in the corner of its bay.
function blueGarden(m) {
  const f = new Frame(...B_FRAME), [x, , z] = f.at(2.35, 0.45, 0);
  if (m.level > 1) leafMound(m, [x, z, 7.5], 0.55, 2.0, { looks: [0x7d8466, 0x9ba083, 0x656f4c].map((h) => of('render', h)), flowers: 0.12, many: 1400, loose: 2, seed: 53, afar: [{ ...of('render', 0x7a8062), whole: true }] });
}
export const OLDGRIMSBYBOARDED = { 232633497: built(green, greenGarden), 232633489: built(blue, blueGarden) };
