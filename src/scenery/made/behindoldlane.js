// Two buildings behind the house on Old Lane, St Agnes, read from P1193 (over the fields from the north-west), P474 (from St Mary's, 2015) and the laser survey: the long house under pale
// slates cut into the slope (OpenStreetMap 234156425), with a room of dark glass between white posts under its front slope, and the low range in front of it (883613962). Heights are metres over mean sea level.
// B: the long house, u along its ridge from the north-east end to the south-west, o out to the north-west, where the photograph looks from. O: the frame of the house on the lane (oldlane.js), for the low range.
// Judged: how far the glass room runs (P474 has it to about u 9.5; P1193 is cut off at u 7), the front beyond it, the low end at the south-west (the survey's), the north-east end, the side to the hill, the range's other sides.
import { glazing, gutter, ridge } from '../kit.js';
import { Frame } from '../parts.js';
import { lichen } from '../recipes.js';
import { built, edged, gloss, of, outward } from '../kit/basics.js';
import { bentPipe } from '../kit/fittings.js';
import { grow, palmMops } from '../kit/planting.js';
import { bargeBoard, hippedSlope, slatePitch } from '../kit/roofs.js';

const B = new Frame(-2025.5, 1747.1, -0.84339, 0.5373), O = new Frame(-2029.6, 1728.77, -0.2801, -0.96), box = edged(0.008);
const WHITE = gloss(0xe9e9e4), GREY = gloss(0x8d8f8c, 'grey'), STONE = of('coursed', 0x8c7e6b), RENDER = of('render', 0xa39c8e), SLATES = { thick: 0.018, slate: [0x565251, 0x5d5958, 0x4f4c4b, 0x635f5e], growth: [0x68635c, 0x706b61, 0x5c5853] }, CAP = of('concrete', 0x8f8b80), DUSK = gloss(0x2b2f33, 'varnish');
const A = -0.65, Z = 14.6, TOP = 20.1, MID = 0.2, K = 0.46, H = 0.72, LONG = 5.2, SHORT = 2.15, HILL = -2.25, CUT = 9.4, DOOR = 4.6, FOOT = 14.9, north = (o) => TOP - K * (o - MID), south = (o) => TOP - H * (MID - o);

function long(m) {
  const f = B, some = m.level > 0.5, fine = m.level > 1, lower = (y) => y - 0.07, sash = (u0, u1, y0, y1, more) => ({ u0, u1, y0, y1, style: { split: [0.5] }, make: 'casement', paint: WHITE, frame: 0.07, deep: 0.12, ajar: false, sill: false, ...more }), OPEN = { style: { split: [0.5] }, make: 'casement', paint: GREY, frame: 0.06, deep: 0.3, ajar: false, sill: false };
  // the front: a stone wall under the long slope, then dark glass between white posts; beyond, the short slope
  m.wall(f, { u0: A, u1: DOOR, o: LONG - 0.2, y0: FOOT, top: [[A, lower(north(LONG - 0.2))], [DOOR, lower(north(LONG - 0.2))]], look: STONE, holes: some ? [sash(1.8, 3.7, 16.05, 17.35)] : [] });
  const e = SHORT - 0.25, o = LONG - 0.2, head = lower(north(o)), bays = [10.1, 11.9, 13.2].map((u) => ({ u0: u, u1: u + 0.95, y0: 16.1, y1: 17.25, ...OPEN })), bars = { look: WHITE, w: 0.15, bare: true, glass: DUSK };
  m.wall(f, { u0: CUT, u1: Z, o: e, y0: FOOT, top: [[CUT, lower(north(e))], [Z, lower(north(e))]], look: STONE, holes: some ? bays : [] });
  m.wall(f, { u0: DOOR, u1: CUT, o, y0: FOOT, top: [[DOOR, 15.5], [CUT, 15.5]], look: STONE }); glazing(m, f, o, { ...bars, u0: DOOR, u1: CUT, y0: 15.5, top: [[DOOR, head], [CUT, head]], at: [6.18, 7.75], seed: 21 });
  { const q = outward(f, CUT, 1), t = [[e, lower(north(e))], [o, head]].map(([v, y]) => [q.s * v, y]).sort((c, d) => c[0] - d[0]), [c, d] = [t[0][0], t[1][0]]; m.wall(q.g, { u0: c, u1: d, y0: FOOT, top: [[c, 15.5], [d, 15.5]], look: STONE }); glazing(m, q.g, 0, { ...bars, u0: c, u1: d, y0: 15.5, top: t, at: [(c + d) / 2], seed: 23 }); }
  // the two ends, and the low wall to the hill
  for (const [u, w] of [[A, -1], [Z, 1]]) { const q = outward(f, u, w), far = w < 0 ? LONG - 0.2 : e, t = [[HILL + 0.2, south(HILL + 0.2)], [MID, TOP], [far, north(far)]].map(([o, y]) => [q.s * o, lower(y)]).sort((a, b) => a[0] - b[0]); m.wall(q.g, { u0: t[0][0], u1: t[2][0], y0: FOOT, top: t, look: STONE, holes: some && w < 0 ? [sash(...[q.s * 1.2, q.s * 2.1].sort((a, b) => a - b), 16.9, 18.0)] : [] }); }
  const P = f.back(0, 0); m.wall(P, { u0: -Z, u1: -A, o: -HILL - 0.2, y0: 16.4, top: [[-Z, lower(south(HILL + 0.2))], [-A, lower(south(HILL + 0.2))]], look: RENDER });
  // the roof: one long slope at the north-east, a short one beyond, both of pale slates
  const how = { kind: SLATES, wide: 0.3, gauge: 0.22, fascia: WHITE, high: 0.14, spout: WHITE }, grown = (seed) => lichen({ ridge: 0.2, all: 0.3, seed });
  slatePitch(m, f, { ...how, u0: A - 0.1, u1: CUT + 0.1, top: [MID, TOP], foot: [LONG, north(LONG)], grown: grown(3), seed: 5 }); slatePitch(m, f, { ...how, u0: CUT + 0.1, u1: Z + 0.1, top: [MID, TOP], foot: [SHORT, north(SHORT)], grown: grown(4), seed: 6 }); slatePitch(m, f, { ...how, u0: A - 0.1, u1: Z + 0.1, top: [MID, TOP], foot: [HILL, south(HILL)], grown: grown(5), seed: 7 });
  ridge(m, f, A - 0.1, Z + 0.1, MID, TOP + 0.06, 0.55, CAP, { r: 0.1, long: 0.45 }); for (const [u, w, o] of [[A - 0.11, -1, LONG], [Z + 0.11, 1, SHORT]]) { bargeBoard(m, f, [u, MID, TOP + 0.03], [u, o, north(o) + 0.03], [w, 0], WHITE, 0.15); bargeBoard(m, f, [u, MID, TOP + 0.03], [u, HILL, south(HILL) + 0.03], [w, 0], WHITE, 0.15); }
  if (some) for (const u of [0.5, 2.88]) rooflight(m, f, u, u + 1.12, 1.15, 2.45);
  if (fine) { m.mesh.bar(f.at(9.7, MID, TOP), f.at(9.7, MID, TOP + 0.55), 0.07, GREY, 8); bentPipe(m, f, [[CUT + 0.3, SHORT + 0.05, north(SHORT) - 0.1], [CUT + 0.3, e + 0.07, north(SHORT) - 0.35], [CUT + 0.3, e + 0.07, FOOT]], WHITE); }
}
// A rooflight lying on the slope: its frame and dark glass
function rooflight(m, f, u0, u1, o0, o1) { const y = (o, d) => north(o) + d, FRAME = gloss(0x55585b, 'grey'), GLASS = of('slate', 0x3b3d49), d = m.level > 1 ? 0.1 : 0.14, face = (a, b, p, q, t, look) => m.flat(f, [[a, p, y(p, t)], [b, p, y(p, t)], [b, q, y(q, t)], [a, q, y(q, t)]], [0, K, 1], look); face(u0, u1, o0, o1, d, FRAME); face(u0 + 0.08, u1 - 0.08, o0 + 0.08, o1 - 0.08, d + 0.02, GLASS); for (const [a, b, p, q, n] of [[u0, u1, o1, o1, [0, 1, 0]], [u0, u0, o0, o1, [-1, 0, 0]], [u1, u1, o0, o1, [1, 0, 0]]]) m.flat(f, [[a, p, y(p, 0)], [b, q, y(q, 0)], [b, q, y(q, d)], [a, p, y(p, d)]], n, FRAME); }

// The low end at the south-west, under slates that fall to the north-west
function end(m) {
  const f = B, a = Z, b = 17.6, back = -0.9, front = 2.4, high = 18.65, low = 17.6, k = (high - low) / (front + 0.15 - back), y = (o) => high - k * (o - back) - 0.07; m.wall(f, { u0: a, u1: b, o: front, y0: FOOT, top: [[a, y(front)], [b, y(front)]], look: STONE });
  const q = outward(f, b, 1), t = [[back, y(back)], [front, y(front)]].map(([o, h]) => [q.s * o, h]).sort((c, d) => c[0] - d[0]); m.wall(q.g, { u0: t[0][0], u1: t[1][0], y0: FOOT, top: t, look: STONE }); m.wall(f.back(0, 0), { u0: -b, u1: -a, o: -back, y0: FOOT, top: [[-b, y(back)], [-a, y(back)]], look: STONE });
  slatePitch(m, f, { u0: a + 0.12, u1: b + 0.1, top: [back - 0.1, high + k * 0.1], foot: [front + 0.15, low], kind: SLATES, wide: 0.3, gauge: 0.22, fascia: WHITE, high: 0.14, spout: WHITE, grown: lichen({ ridge: 0.2, all: 0.3, seed: 9 }), seed: 11 });
}

// Two old cabbage palms up the slope behind, their heads dark and round
const DARK_HEADS = [0x1f2a10, 0x283314, 0x18220c, 0x343d1e].map((h) => of('render', h));
function palms(m) { for (const [u, o, y, top, size] of [[0.1, -6.3, 18.2, 20.7, 1.5], [2.1, -6.6, 18.3, 21.6, 1.75]]) { const [x, , z] = B.at(u, o, 0); m.mesh.bar([x, y - 0.3, z], [x, top + 0.2, z], 0.12, of('boards', 0x5b5046), m.level > 1 ? 8 : 4); palmMops(m, [[x, z, top + 0.35, size]], 110, DARK_HEADS); } }

// The low range before it: pale slates, hipped towards the house on the lane, a row of white windows looking north
const R = { c: 7.5, half: 2.1, o0: -13.7, o1: -8.72, tip: -9.9, top: 15.32, eave: 14.1 };
function range(m) {
  const f = O, { c, half, o0, o1, tip, top, eave } = R, some = m.level > 0.5, fine = m.level > 1, k = (top - eave) / half, WALL = of('render', 0x9d978b), P = f.back(0, 0), wallTop = eave + 0.04, w = half - 0.15, light = (a, b) => ({ u0: a, u1: b, y0: 12.45, y1: 13.65, style: { split: [0.5] }, make: 'casement', paint: WHITE, frame: 0.08, deep: 0.08, ajar: false, sill: some });
  for (const d of [1, -1]) { const q = outward(f, c + d * w, d), u0 = Math.min(q.s * (o0 + 0.1), q.s * o1), u1 = Math.max(q.s * (o0 + 0.1), q.s * o1), holes = d > 0 && some ? [-10.1, -11.25, -12.4, -13.45].map((v) => light(...[q.s * v, q.s * (v + 0.8)].sort((a, b) => a - b))).sort((a, b) => a.u0 - b.u0) : []; m.wall(q.g, { u0, u1, y0: 11, top: [[u0, wallTop], [u1, wallTop]], look: WALL, holes }); }
  m.wall(P, { u0: -c - w, u1: -c + w, o: -o0 - 0.1, y0: 11, top: [[-c - w, wallTop], [-c, top - 0.06], [-c + w, wallTop]], look: WALL }); m.wall(f, { u0: c - w, u1: c + w, o: o1, y0: 11, top: [[c - w, wallTop], [c + w, wallTop]], look: WALL });
  const skin = { ...SLATES, slate: [0x85817f, 0x8c8886, 0x7e7a79, 0x928e8c], growth: [0x97928a, 0x8b867f], grown: lichen({ ridge: 0.2, all: 0.3, seed: 8 }), wide: 0.3, gauge: 0.22, afar: of('slate', 0x85817f) }, near = o1 + 0.1;
  for (const d of [1, -1]) { const q = outward(f, c, d), u0 = Math.min(q.s * (o0 - 0.1), q.s * near), u1 = Math.max(q.s * (o0 - 0.1), q.s * near); hippedSlope(m, q.g, u0, u1, [0, top], [half, eave], { ...skin, hips: { [q.s > 0 ? 'right' : 'left']: [eave, near - tip] }, seed: 41 + d }); m.flat(q.g, [[u0, half, eave - 0.14], [u1, half, eave - 0.14], [u1, half, eave + 0.03], [u0, half, eave + 0.03]], [0, 1, 0], WHITE); m.flat(q.g, [[u0, half, eave - 0.1], [u1, half, eave - 0.1], [u1, 0, top - 0.06], [u0, 0, top - 0.06]], [0, -k, -1], GREY); if (m.level > 2) gutter(m, q.g, u0, u1, half, eave - 0.02, WHITE); bargeBoard(m, f, [c, o0 - 0.11, top + 0.03], [c + d * half, o0 - 0.11, eave + 0.03], [0, -1], WHITE, 0.15); }
  hippedSlope(m, f, c - half, c + half, [tip, top], [near, eave], { ...skin, hips: { left: [eave, half], right: [eave, half] }, seed: 44 }); m.flat(f, [[c - half, near, eave - 0.14], [c + half, near, eave - 0.14], [c + half, near, eave + 0.03], [c - half, near, eave + 0.03]], [0, 1, 0], WHITE);
  const q = outward(f, c, 1); ridge(m, q.g, Math.min(q.s * (o0 - 0.1), q.s * tip), Math.max(q.s * (o0 - 0.1), q.s * tip), 0, top + 0.05, k, CAP, { r: 0.09, long: 0.45 }); if (fine) for (const d of [1, -1]) m.mesh.bar(f.at(c, tip, top + 0.04), f.at(c + d * half, near, eave + 0.05), 0.07, CAP, 6);
}

export const BEHIND_OLD_LANE = { 234156425: built(long, end, palms, (m) => grow(m, 'behindoldlane')), 883613962: built(range) };
