// The corner by Porthcressa where the lane to the beach meets the road, Hugh Town: the tall white gabled house with a deck over its ground floor (OpenStreetMap 992434011) and the white flat-roofed house joined to it (992434010), with their stone garden wall, boarded gate and shrubs.
// P1072 looks at both from across the road, P1121 and P22 from further off, its camera solved with theirs and the laser survey within about a pixel; P1403 and P24 show the backs from the air.
// Judged, as no photograph shows them: the gabled house's east side and far end, the porch's door (it must be on the side by the stairs), the flat-roofed house's front door behind the shrub, the ground inside the garden wall.
// Left out: the overhead wires, and the low flat roofs in the yard behind, of which only the tops are known.
// The gabled house, G: u along its gable from west to east, o out towards the road; its west wall runs back along the lane. The flat-roofed house, E: u from its west end, o out to the road. Heights are above mean sea level.
import { chimney } from '../kit.js';
import { laid } from '../hewn.js';
import { Frame } from '../parts.js';
import OWN from './own.gen.js';
import { built, between, gloss, hexes, of, xz } from '../kit/basics.js';
import { laidWall, plainAfar as plain, TAWNY_RUBBLE } from '../kit/walls.js';
import { bargeBoard, flushDormer, lappedBand, slatePitch } from '../kit/roofs.js';
import { gabledPorch, slateLean } from '../kit/porches.js';
import { stainedStack } from '../kit/chimneys.js';
import { castFlight } from '../kit/metal.js';
import { beddedWall, boardRail, strapGate } from '../kit/yardwalls.js';
import { graniteKerb, roadLine, roadStrip } from '../kit/ground.js';
import { poleParasol } from '../kit/furniture.js';
import { grow, leafMound } from '../kit/planting.js';

const G = new Frame(213.77, -489.8, 0.9975, 0.0708), L = 6.5, BACK = -15.5, FOOT = 4.0, MID = 3.3, TOP = 14.25, EAVE = 11.92, STRING = 10.3, LINTH = 4.78, FALL = (TOP - EAVE) / MID;
const UPVC = gloss(0xf0f1f1), WHITE = of('render', 0xeeefee), TRIM = gloss(0xe6e5e0), PLINTH = of('render', 0x2c2c2c), SILL = of('concrete', 0x3f4246), SLAB = of('concrete', 0x85827b), LIP = of('concrete', 0x35363a), BROWN = 0x33211d, WOOD = of('boards', 0x38241f), FELT = of('concrete', 0x6f7173), DOOR = gloss(0x2e1713, 'red'), DRIP = of('concrete', 0x8d8c86);
const SLATES = { slate: [0x5a5d60, 0x64676a, 0x505357, 0x6d6f70], growth: [0x7e7c6c, 0x8a8672, 0x6f7064], vary: 0.16 }, GRIMY = gloss(0xb4b0a4), GREYSLATES = { slate: [0x63655f, 0x6e7069, 0x585a55, 0x797a72], growth: [0x93917c, 0x85836f], vary: 0.2 };
const light = (u0, u1, y0, y1, style = { split: [] }, more) => ({ u0, u1, y0, y1, style, make: 'casement', paint: UPVC, frame: 0.065, deep: 0.09, ajar: false, sill: false, ...more });
const wide = { split: [0.24, 0.77], vent: [0.74, 0, 0.74] }, pair = { split: [0.5] }, vented = { split: [], vent: [0.7] }, ledged = (list, ledge = SILL) => list.map((h) => ({ ...h, ledge }));

// Walls. W is the lane side, its u the house's own o.
const PICTURE = light(1.58, 3.78, 10.26, 12.44, wide, { frame: 0.085 }), LOUNGE = light(1.58, 3.78, 7.8, 9.18, wide, { frame: 0.085 });
const LANE = ledged([light(-5.4, -4.65, 10.95, 12.2, vented), light(-8.6, -7.6, 10.95, 12.2, vented), light(-11.9, -10.4, 10.95, 12.0, pair), light(-6.0, -5.3, 7.9, 9.15, vented), light(-9.0, -7.8, 7.9, 9.15, pair), light(-12.8, -11.3, 7.9, 9.15, pair), light(-7.7, -6.1, 5.0, 6.4, pair), light(-12.9, -11.7, 5.0, 6.3, pair)]).concat(light(-4.6, -3.78, 4.8, 6.45, { split: [], vent: [0.8] }));
const DORMERS = [[-9.0, -4.35, 12.42], [-14.0, -10.0, 12.35]];
function walls(m) {
  const W = G.across(0, 0, -1), E = G.across(L, 0, 1), B = G.back(0, 0), some = m.level > 0.5;
  plain(m, G, { u0: 0, u1: L, y0: FOOT, top: [[0, EAVE], [MID, TOP - 0.04], [L, EAVE]], look: WHITE, holes: [PICTURE, LOUNGE] });
  const head = [[BACK, EAVE], ...[...DORMERS].reverse().flatMap(([a, b, y]) => [[a, EAVE], [a + 0.002, y], [b - 0.002, y], [b, EAVE]]), [0, EAVE]]; laidWall(m, W, { u0: BACK, u1: 0, y0: FOOT, top: head }, { look: WHITE, holes: LANE });
  m.wall(E, { u0: 0, u1: -BACK, y0: FOOT, top: [[0, EAVE], [-BACK, EAVE]], look: WHITE }); m.wall(B, { u0: -L, u1: 0, o: -BACK, y0: FOOT, top: [[-L, EAVE], [-MID, TOP - 0.04], [0, EAVE]], look: WHITE });
  if (!some) return; m.box(W, BACK, 0, 0, 0.02, FOOT, LINTH, PLINTH, { under: true }); // the black foot of the wall, and the line in the render at the top floor
  for (const [g, a, b] of [[W, BACK, 0.012], [G, -0.012, 1.5], [G, 3.86, L], [E, 0, -BACK]]) m.box(g, a, b, 0, 0.018, STRING - 0.03, STRING, DRIP, { under: true });
  for (const h of [PICTURE, LOUNGE]) { m.box(G, h.u0 - 0.06, h.u1 + 0.08, -0.05, 0.05, h.y0 - 0.06, h.y0, UPVC, { under: true }); m.box(G, h.u0 - 0.04, h.u1 + 0.12, 0, 0.07, h.y1 + 0.01, h.y1 + 0.05, h === PICTURE ? SILL : UPVC, { under: true }); }
}

// The roof: two slopes of slates, the lane's broken by two long flush dormers under lids of their own.
function roof(m) {
  const W = G.across(0, 0, -1), E = G.across(L, 0, 1), o = 0.13, e = EAVE - o * FALL, slope = [[-MID, TOP], [0, EAVE]], near = m.level > 2, gold = () => 0.06, kind = { kind: SLATES, grown: near ? gold : undefined };
  const cuts = [[BACK, DORMERS[1][0], 1], [DORMERS[1][0], DORMERS[1][1], 0], [DORMERS[1][1], DORMERS[0][0], 1], [DORMERS[0][0], DORMERS[0][1], 0], [DORMERS[0][1], 0.14, 1]];
  cuts.forEach(([a, b, eave], i) => slatePitch(m, W, { u0: a, u1: b, top: [-MID, TOP + 0.05], foot: eave ? [o, e + 0.05] : [-0.06, EAVE + 0.06 * FALL + 0.05], ...kind, seed: 3 + i, trough: Boolean(eave), fascia: GRIMY, spout: GRIMY }));
  slatePitch(m, E, { u0: -0.14, u1: -BACK, top: [-(L - MID), TOP + 0.05], foot: [o, e + 0.05], ...kind, seed: 11, fascia: TRIM, spout: TRIM });
  for (const [a, b, head] of DORMERS) flushDormer(m, W, { u0: a, u1: b, head, slope, rise: 0.36, over: 0.18, high: 0.15, look: WHITE, edge: GRIMY });
  for (const [u, s] of [[-o, 1], [L + o, -1]]) { bargeBoard(m, G, [u, 0.14, e + 0.03], [MID, 0.14, TOP + 0.03], [0, 1, 0], TRIM, 0.24); bargeBoard(m, G, [u, BACK, e + 0.03], [MID, BACK, TOP + 0.03], [0, -1, 0], TRIM, 0.24); if (m.level > 1) m.mesh.bar(G.at(u, 0.15, e + 0.06), G.at(MID, 0.15, TOP + 0.06), 0.022, SILL, 5); }
  if (m.level > 1) m.mesh.bar(G.at(MID, BACK, TOP + 0.09), G.at(MID, 0.15, TOP + 0.09), 0.09, of('concrete', 0x55585a), near ? 8 : 4);
  stainedStack(m, G, { u: 0.36, o: -2.85, w: 0.56, l: 0.85, y0: EAVE - 0.1, y1: 14.2, look: of('render', 0xc9c5ba), seed: 5 });
}

// The ground floor built out under the deck: [u, o] of its corners, the deck running on to the stairs at the east.
const ROOM = [[0, 0], [0.45, 2.13], [6.72, 2.13]], DECK = 7.05, EDGE = [[-0.05, 0], [0.42, 2.24], [7.7, 2.24]], STAIR = [6.77, 7.62];
function deck(m) {
  const at = (q) => xz(G, ...q), side = between(at(ROOM[0]), at(ROOM[1])), front = between(at(ROOM[1]), at(ROOM[2])), some = m.level > 0.5, fine = m.level > 1, d = front.f, w = (a, b, y0 = 4.95, y1 = 6.12) => light(a - 0.45, b - 0.45, y0, y1);
  plain(m, side.f, { u0: 0, u1: side.long, y0: FOOT, top: [[0, 6.9], [side.long, 6.9]], look: WHITE, holes: [light(0.62, 2.02, 4.9, 6.1, { split: [0.14] }, { frame: 0.1 })] });
  plain(m, d, { u0: 0, u1: front.long, y0: FOOT, top: [[0, 6.9], [front.long, 6.9]], look: WHITE, holes: [w(1.0, 1.6), w(1.69, 2.28), w(2.84, 3.43), w(3.5, 4.17), w(4.84, 5.45, 4.95, 6.0), { u0: 5.37, u1: 6.17, y0: 4.55, y1: 6.16, style: 'door', paint: DOOR, kind: 'panel', sill: false, deep: 0.06 }] });
  m.wall(G.across(6.72, 0, 1), { u0: -2.13, u1: 0, y0: FOOT, top: [[-2.13, 6.9], [0, 6.9]], look: WHITE }); if (some) m.box(side.f, -0.01, side.long + 0.02, 0, 0.02, FOOT, LINTH, PLINTH, { under: true });
  lappedBand(m, G, [[-0.03, 0], [0.42, 2.17], [6.66, 2.17]], 6.18, 6.78, { look: TRIM, lean: 0.03 });
  const top = (y, n, look) => m.flat(G, [[EDGE[0][0], 0, y], [EDGE[1][0], 2.24, y], [7.7, 2.24, y], [7.7, 0, y]], [0, 0, n], look); top(DECK, 1, SLAB); top(6.84, -1, SLAB); m.flat(G, [[6.72, 2.24, 6.83], [7.7, 2.24, 6.83], [7.7, 0, 6.83], [6.72, 0, 6.83]], [0, 0, -1], SLAB);
  for (const [a, b] of [[0, 1], [1, 2]]) { const e = between(at(EDGE[a]), at(EDGE[b])); m.flat(e.f, [[0, 0, 6.84], [e.long, 0, 6.84], [e.long, 0, DECK], [0, 0, DECK]], [0, 1, 0], { ...SLAB, whole: true }); if (fine) { const q = (u) => e.f.at(u, 0.05, 6.82); m.mesh.bar(q(0), q(a ? 6.35 : e.long + 0.03), 0.05, TRIM, m.level > 2 ? 9 : 5); } }
  m.flat(G, [[7.7, 0, 6.84], [7.7, 2.24, 6.84], [7.7, 2.24, DECK], [7.7, 0, DECK]], [1, 0, 0], SLAB); if (some) { m.box(G, 6.66, 6.88, 2.02, 2.2, FOOT, 6.84, TRIM, { under: true, back: true }); m.box(G, 7.52, 7.62, 2.05, 2.15, FOOT, 6.84, WOOD, { back: true }); }
  if (fine) { m.mesh.bar(G.at(0.45, 2.3, 6.8), G.at(0.45, 2.3, 4.5), 0.04, UPVC, 8); m.mesh.bar(G.at(-0.03, 0.05, 6.8), G.at(-0.03, 0.05, 4.5), 0.035, UPVC, 8); }
  // the stairs, and the brown ranch rails: along the lane side, the front, the far side of the landing, and down both sides of the stairs
  const rise = (o) => DECK - ((o - 2.24) * (DECK - 4.72)) / 3.06, rails = { boards: [0.17, 0.43, 0.68, 0.96], deep: 0.1, r: 0.045, bolted: false, paint: BROWN, post: WOOD }, flat = (list) => list.map(([u, o]) => [u, o, DECK + 0.25, 8.14]);
  castFlight(m, G, STAIR, [5.3, 4.72], [2.24, DECK], { n: 13, board: WOOD, thick: 0.27, deep: 0.3 });
  boardRail(m, G, flat([[0.24, 0.1], [0.36, 1.12], [0.47, 2.16]]), rails); boardRail(m, G, flat([[0.45, 2.16], [1.79, 2.16], [3.19, 2.16], [4.49, 2.16], [5.8, 2.16], [6.72, 2.16]]), rails); boardRail(m, G, flat([[7.66, 2.16], [7.66, 0.1]]), rails);
  for (const u of [STAIR[0] - 0.05, STAIR[1] + 0.05]) boardRail(m, G, [2.16, 3.44, 4.68, 5.34].map((o) => [u, o, rise(o) + 0.1, rise(Math.max(o, 2.24)) + 1.1]), rails);
}

// The little porch on the deck in the corner of the gable.
const porch = (m) => gabledPorch(m, G, { u: 4.88, half: 0.74, out: 1.7, peak: 10.02, eave: 9.12, look: WHITE, cover: of('slate', 0x74766f), tiles: of('concrete', 0x7c7d78), foot: DECK - 0.05, board: TRIM, front: [light(4.52, 5.2, 8.3, 9.06, vented, { sill: false })], side: [{ o0: 0.45, o1: 1.25, y0: DECK + 0.05, y1: 9.02, style: 'door', paint: UPVC, sill: false, deep: 0.05 }] });
function porchSlates(m) { if (m.level < 2) return; for (const s of [1, -1]) { const g = G.across(4.88, 0, s), d = Math.sign((g.at(1, 0, 0)[0] - g.at(0, 0, 0)[0]) * G.n[0] + (g.at(1, 0, 0)[2] - g.at(0, 0, 0)[2]) * G.n[1]), [a, b] = d > 0 ? [0.02, 1.84] : [-1.84, -0.02]; slatePitch(m, g, { u0: a, u1: b, top: [0, 10.1], foot: [0.77, 9.16], kind: GREYSLATES, seed: 21 + s, trough: false, fascia: TRIM, high: 0.05 }); } m.box(G, 4.84, 4.92, 1.86, 1.89, 9.55, 9.72, DRIP); }

// Pipes down the lane side, one stained cream, and the cable that comes in at the corner.
function pipes(m) {
  if (m.level < 2) return; const W = G.across(0, 0, -1), n = m.level > 2 ? 9 : 5, bar = (p, q, r, look) => m.mesh.bar(W.at(...p), W.at(...q), r, look, n), CREAM = gloss(0xc9c1a8), BLACK = gloss(0x1e1f21, 'black');
  for (const [o, look] of [[-4.12, CREAM], [-9.7, UPVC], [-15.2, UPVC]]) { bar([o, 0.19, EAVE - 0.2], [o, 0.06, EAVE - 0.5], 0.038, look); bar([o, 0.06, EAVE - 0.48], [o, 0.06, 4.6], 0.038, look); if (m.level > 2) for (const y of [5.6, 7.4, 9.2, 10.9]) m.box(W, o - 0.06, o + 0.06, 0, 0.07, y, y + 0.04, look, { under: true }); }
  m.mesh.bar(G.at(0.02, 0.1, 10.72), G.at(0.1, 0.02, 10.6), 0.014, BLACK, 5); m.mesh.bar(G.at(0.02, 0.02, 10.6), G.at(0.03, 0.02, 7.1), 0.01, BLACK, 5); m.box(G, 0.0, 0.14, 0, 0.1, 10.62, 10.72, BLACK, { under: true });
}

// The flat-roofed house: its front along the road, and behind it a longer part to the east.
const E0 = [220.2, -489.5], E = new Frame(...E0, 9.1, 0.15), LONG = 9.1, FLAT = 9.3, SHORT = -4.8, DEEP = -7.8, STEP = 3.3, LOW = 3.6;
const ROAD = [light(1.24, 2.75, 7.4, 8.6, wide), light(4.7, 5.12, 7.6, 8.6, vented), light(7.24, 8.74, 7.57, 8.6, { split: [0.32, 0.67] }), light(7.1, 8.55, 5.5, 6.5, pair)], REAR = [light(7.1, 8.3, 7.5, 8.6, { split: [0.33, 0.67] }), light(5.8, 6.35, 7.6, 8.5), light(4.7, 5.25, 7.6, 8.5), light(7.3, 9.0, 4.9, 6.4, pair), { u0: 5.4, u1: 6.25, y0: 4.35, y1: 6.35, style: 'door', paint: UPVC, sill: false, deep: 0.08 }];
function flatHouse(m) {
  const some = m.level > 0.5, B = E.back(0, 0), mirror = (list) => list.map((h) => ({ ...h, u0: -h.u1, u1: -h.u0 })).sort((p, q) => p.u0 - q.u0), top = (a, b) => [[a, FLAT - 0.06], [b, FLAT - 0.06]];
  plain(m, E, { u0: 0, u1: LONG, y0: LOW, top: top(0, LONG), look: WHITE, holes: ROAD }); plain(m, B, { u0: -LONG, u1: -STEP, o: -DEEP, y0: LOW, top: top(-LONG, -STEP), look: WHITE, holes: mirror(REAR) }); m.wall(B, { u0: -STEP, u1: 0, o: -SHORT, y0: LOW, top: top(-STEP, 0), look: WHITE });
  m.wall(E.across(0, 0, -1), { u0: SHORT, u1: 0, y0: LOW, top: top(SHORT, 0), look: WHITE }); m.wall(E.across(STEP, 0, -1), { u0: DEEP, u1: SHORT, y0: LOW, top: top(DEEP, SHORT), look: WHITE }); m.wall(E.across(LONG, 0, 1), { u0: 0, u1: -DEEP, y0: LOW, top: top(0, -DEEP), look: WHITE });
  if (some) for (const h of [...ROAD]) m.box(E, h.u0 - 0.05, h.u1 + 0.05, -0.05, 0.06, h.y0 - 0.06, h.y0, UPVC, { under: true });
  // a white board under the dark edge of its felt
  const edge = (g, a, b, o) => { m.box(g, a, b, o - 0.04, o + 0.1, 9.02, 9.2, TRIM, { under: true, back: true }); m.box(g, a, b, o - 0.04, o + 0.13, 9.2, FLAT, { ...LIP, whole: true }, { under: true, back: true }); };
  edge(E, 0, LONG, 0); edge(B, -LONG, -STEP, -DEEP); edge(B, -STEP, 0, -SHORT); edge(E.across(STEP, 0, -1), DEEP - 0.1, SHORT, 0);
  for (const [a, o] of [[0, SHORT], [STEP, DEEP]]) m.flat(E, [[a, o - 0.05, FLAT - 0.01], [a ? LONG : STEP, o - 0.05, FLAT - 0.01], [a ? LONG : STEP, 0.05, FLAT - 0.01], [a, 0.05, FLAT - 0.01]], [0, 0, 1], FELT);
  slateLean(m, E, { u0: 4.4, u1: 6.05, out: 1.6, y0: LOW, eave: 6.35, top: 6.88, look: WHITE, front: [{ u0: 4.75, u1: 5.6, y0: 4.45, y1: 6.25, style: 'door', paint: UPVC, sill: false, deep: 0.07 }], edge: TRIM, slates: { slate: GREYSLATES.slate, growth: GREYSLATES.growth } });
  chimney(m, E, { u: 8.1, o: -3.25, y0: FLAT - 0.1, y1: 10.1, l: 0.7, w: 1.1, look: of('render', 0x85888b), cope: of('concrete', 0x85888a), pots: 1, pot: 'tall', clay: of('concrete', 0xa97650), drip: false });
  if (m.level < 2) return; m.pipe(E, LONG - 0.12, 0, 4.4, 9.0, gloss(0xd9d2bf)); const A = gloss(0x9a9da0, 'grey'), s = (p, q, r = 0.012) => m.mesh.bar(E.at(...p), E.at(...q), r, A, 5); // a television aerial
  s([6.0, -2.2, FLAT - 0.05], [6.0, -2.2, 10.35], 0.02); s([5.55, -2.5, 10.25], [6.5, -1.85, 10.25]); if (m.level > 2) for (let i = 0; i < 7; i++) { const t = i / 6, u = 5.6 + 0.85 * t, o = -2.46 + 0.58 * t, k = 0.2 - 0.07 * t; s([u - k * 0.56, o + k * 0.82, 10.25], [u + k * 0.56, o - k * 0.82, 10.25], 0.006); }
}

// The pavement's low kerb round the corner, the strip of newer tar in it, and the worn white line across the lane's mouth.
const marks = (name) => (OWN.gardens[name] ?? []).map(([, x, z, y]) => [x, z, y]);
function street(m) { graniteKerb(m, marks('cornerkerb'), { wide: 0.14, up: 0.11 }); roadStrip(m, marks('cornertar'), 0.42, of('concrete', 0x4a4a4b), 0.1); roadLine(m, marks('cornerline'), { wide: 0.26, up: 0.09, look: of('render', 0x9d998e) }); }

// The garden wall of tawny granite round the corner, [x, z, top] along the middle of it, and the boarded gate beside it.
const STONES = hexes([0x6f6557, 0x635b4f, 0x7a7060, 0x595349, 0x6d6358, 0x766753, 0x605c57, 0x6c5a47, 0x7a7265]), FAR = of('coursed', 0x6c6356), LEAF = [0x26411f, 0x325226, 0x1e351a, 0x426332].map((c) => of('render', c)), RUST = [0x8f5a28, 0xa86b2e, 0x75502c, 0x6f6a30, 0xb9823c].map((c) => of('render', c)), FRESH = [0x6d8f3a, 0x587a32, 0x86a24c, 0x4a6a2c].map((c) => of('render', c));
const WALL = [[214.1, -487.65, 6.15], [213.83, -486.5, 6.15], [213.71, -485.1, 6.15], [213.75, -484.58, 6.14], [213.99, -484.05, 6.13], [214.37, -483.52, 6.12], [214.82, -483.04, 6.11], [215.4, -482.68, 6.09], [216.28, -482.52, 6.07], [217.19, -482.52, 6.03], [218.0, -482.74, 5.96], [218.72, -483.0, 5.87]];
function garden(m) {
  const face = { worn: { ...TAWNY_RUBBLE, far: FAR }, look: FAR, hewn: { tones: STONES, mortar: of('concrete', 0x655c4d), lay: laid, high: [0.15, 0.36], long: [0.8, 2.0], slips: 0.35, joint: 0.016, pale: 0.07, cell: 0.07, moss: 0.06, out: 0.014, grow: 0.002 } }, map = new Frame(0, 0, 1, 0);
  beddedWall(m, map, WALL, { foot: 4.3, wide: 0.46, face, caps: [0x746a5b, 0x665e51, 0x80766a, 0x5c564a, 0x6e6455], bed: of('concrete', 0x665e4e), ends: [false, true], seed: 5 });
  const gate = new Frame(219.06, -482.93, 0.97, -0.22); strapGate(m, gate, 0, 0.8, -0.05, 4.72, 5.82, gloss(0x34140f, 'red'), { boards: 6, straps: [], bolt: 0.6, seed: 4 });
  // what grows on the wall's top: fresh green with small white flowers, and rusty hummocks of stonecrop towards the gate; then the big green shrub inside it
  [[214.1, -484.0, 6.0, 0.34, 0.34, 0], [213.98, -484.25, 5.75, 0.24, 0.3, 0], [214.6, -483.3, 6.05, 0.3, 0.22, 1], [215.45, -482.75, 6.03, 0.3, 0.2, 1], [215.85, -482.65, 6.03, 0.34, 0.26, 1], [216.15, -482.7, 6.0, 0.26, 0.45, 0], [216.6, -482.6, 5.98, 0.34, 0.24, 1], [217.05, -482.7, 5.95, 0.24, 0.4, 0], [217.5, -482.7, 5.93, 0.34, 0.24, 1], [217.85, -482.8, 5.9, 0.38, 0.32, 1], [218.2, -482.9, 5.87, 0.4, 0.36, 1], [218.55, -483.05, 5.82, 0.38, 0.34, 1]].forEach(([x, z, y, r, h, rust], i) => leafMound(m, [x, z, y], r, h, { looks: rust ? RUST : FRESH, flowers: rust ? 0 : 0.06, many: rust ? 3600 : 2600, size: rust ? 0.045 : 0.055, inside: of('render', rust ? 0x4a3a20 : 0x34421f), loose: 1.3, seed: 3 + i }));
  for (const [x, z, y, r, h, n] of [[221.1, -484.7, 4.5, 0.95, 1.95, 31], [221.75, -485.5, 4.4, 0.7, 1.35, 37]]) leafMound(m, [x, z, y], r, h, { looks: LEAF, many: 1500, size: 0.085, loose: 1.1, inside: of('render', 0x1d2c14), seed: n });
  leafMound(m, [220.55, -484.75, 4.6], 0.92, 1.85, { looks: LEAF, many: 900, size: 0.1, loose: 1.6, seed: 31 }); leafMound(m, [221.3, -485.4, 4.5], 0.6, 1.2, { looks: LEAF, many: 900, size: 0.09, loose: 1.5, seed: 37 });
  poleParasol(m, map, 225.2, -486.0, 4.4, { top: 2.5, r: 0.9, shut: true, look: of('render', 0x5c5f64), pole: of('boards', 0x5a5550) }); // tied up in the yard, its grey cloth over the white wall
  street(m); grow(m, 'porthcressacorner');
}

export const PORTHCRESSA_CORNER = { 992434011: built(walls, roof, deck, porch, porchSlates, pipes), 992434010: built(flatHouse, garden) };
