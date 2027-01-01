// The Customs slip at Hugh Town, between the long flats and the Atlantic's dining room: a steep old slip of setts with lines of long slabs for cart wheels, a concrete ramp beside the flats with a kayak left
// on it, the low wall out over the sand, and the side of the dining room that looks on to it: its piers, its white walls, its tarred stair. Measured off P1128 and P208, solved together (most corners within 5
// pixels) and the survey; P1191, P193, P186 and P197 for the rest. Judged: how far uphill the setts go under the concrete of the yard (P197 shows the join, not its place), and all that lies under the building.
import { Frame, LOOK, WALLS, lin } from '../parts.js';
import { boulder, chance } from '../kit.js';
import { between as side, landTable, of, gloss } from '../kit/basics.js';
import { castMass } from '../kit/concrete.js';
import { greatBoulder } from '../kit/ground.js';
import { settSlip } from '../kit/quayside.js';

export const FLATS = [[194.36, -649.6], [191, -661]]; // the long flats' wall to the harbour
export const S = [209.82, -638.77], N = [203.31, -648.32], R = [200.72, -645.81], B = [199.98, -647.24], E = [193.77, -644.09]; // the dining room's corners round its slip side: R lies behind the stair
const WHITE = WALLS.white, TAR = LOOK.tarred, CAST = of('concrete', 0x9f9a8c), PALE = of('concrete', 0x9d9a90), OLD = of('squared', 0x8d8271), RUST = of('concrete', 0x8a5f35), DARK = of('render', 0x191a1a);

// The slip's own frame: u down it along the line of wheel slabs, o across it towards the hotel. Heights from the survey.
const slip = () => new Frame(195.74, -649.24, 0.891, -0.4535);
const LAND = landTable([-7, -6, -5, -4, -3, -2, -1, 0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11], [-3, -2, -1, 0, 1, 2, 3, 4, 5, 6], [
  [3.12, 2.98, 2.85, 2.7, 2.56, 2.41, 2.27, 2.1, 1.67, 1.3, 1.04, 0.84, 0.66, 0.51, 0.4, 0.31, 0.24, 0.17, 0.1],
  [3.2, 2.96, 2.8, 2.65, 2.51, 2.37, 2.22, 1.98, 1.67, 1.36, 1.1, 0.9, 0.72, 0.54, 0.42, 0.33, 0.26, 0.19, 0.12], // the left edge made even, where the survey falls off it on to the beach
  [3.2, 2.97, 2.75, 2.6, 2.46, 2.31, 2.14, 1.92, 1.66, 1.4, 1.14, 0.94, 0.76, 0.58, 0.45, 0.34, 0.28, 0.22, 0.14],
  [3.16, 2.96, 2.72, 2.55, 2.39, 2.23, 2.06, 1.85, 1.62, 1.4, 1.19, 1.0, 0.83, 0.65, 0.5, 0.37, 0.29, 0.23, 0.16],
  [3.09, 2.92, 2.69, 2.52, 2.35, 2.16, 2.01, 1.81, 1.6, 1.41, 1.23, 1.06, 0.88, 0.72, 0.55, 0.41, 0.32, 0.25, 0.18],
  [3.05, 2.88, 2.71, 2.54, 2.35, 2.16, 2, 1.83, 1.64, 1.47, 1.29, 1.11, 0.93, 0.76, 0.6, 0.45, 0.36, 0.29, 0.21],
  [3.04, 2.88, 2.71, 2.57, 2.39, 2.21, 2, 1.83, 1.67, 1.49, 1.3, 1.11, 0.94, 0.76, 0.61, 0.48, 0.38, 0.31, 0.22],
  [3.03, 2.9, 2.75, 2.61, 2.46, 2.27, 2.07, 1.86, 1.67, 1.47, 1.31, 1.11, 0.96, 0.8, 0.63, 0.51, 0.41, 0.33, 0.25],
  [3.02, 2.91, 2.78, 2.67, 2.52, 2.33, 2.14, 1.92, 1.73, 1.54, 1.36, 1.17, 1, 0.82, 0.63, 0.51, 0.42, 0.34, 0.26],
  [3.03, 2.92, 2.81, 2.75, 2.68, 2.48, 2.3, 2.08, 1.82, 1.61, 1.4, 1.17, 0.99, 0.83, 0.64, 0.54, 0.42, 0.35, 0.25]]);
const floor = (u, o) => LAND(u, o) + 0.06, step = (a, b, t) => { const k = Math.min(1, Math.max(0, (t - a) / (b - a))); return k * k * (3 - 2 * k); };

export function customsSlip(m) {
  const f = slip(), left = (u) => (u < -0.6 ? -1.5 + 0.28 * (u + 0.6) : u < 1.3 ? -1.5 + 0.19 * (u + 0.6) : -1.14 - 0.088 * (u - 1.3)), right = (u) => (u < 2.6 ? 4.9 : 4.4);
  settSlip(m, f, { u0: -4.6, toe: (o) => 8.0 - 0.4 * o, left, right, floor, slabs: [[-0.3, 0.32, [0.35, 0.95]], [-1.22, -0.72, [0.45, 1.0]]], size: [[-1, [0.25, 0.39]], [4, [0.165, 0.31]]], seed: 4,
    slime: (u, o) => Math.min(1, 0.12 + 0.75 * step(1.2, 4, u + 0.55 * o) * step(-0.5, 2.2, o) + 0.35 * step(2.6, 3.8, o)), wrack: (u, o) => Math.min(1, 0.85 * step(1.2, 3.4, u) * (1 - 0.75 * step(0.4, 2.4, o)) + 0.9 * step(5.2, 6.2, u) * step(1.2, 2.4, o)) });
  // a patch of new cement with an iron plate in it, in front of the piers
  const y = (u, o) => floor(u, o) + 0.055, patch = [[-0.5, 2.1], [0.3, 3.2], [-0.15, 3.65], [-1.2, 3.65], [-1.3, 2.9]]; if (m.level > 1) { m.flat(f, patch.map(([u, o]) => [u, o, y(u, o)]), [0.18, 0, 1], of('concrete', 0x85868a)); m.flat(f, [[-0.55, 2.6], [0, 3.25], [-0.5, 3.6], [-1.05, 2.95]].map(([u, o]) => [u, o, y(u, o) + 0.012]), [0.18, 0, 1], of('concrete', 0x6c7076)); }
  // the concrete ramp along the flats, from the head of the beach up to the walk at their foot
  const g = side(...FLATS).f, ramp = { ring: [[0.25, 0], [0.3, 1.35], [3.4, 1.35], [3.4, 0]], y0: 0.3, top: (u) => 2.05 + 0.05 * Math.min(2.4, Math.max(0, u)) }; castMass(m, g, { ...ramp, look: PALE, nose: 0.04, stain: { much: 0.8, seed: 3 } });
  for (const [i, [u, o, l, w, h]] of [[0.75, 0.3, 0.52, 0.42, 0.34], [1.05, 1.12, 0.36, 0.3, 0.26]].entries()) boulder(m, g, u, o, 2.07 + h * 0.3, [l, w, h], 0.4 + i, 11 + i * 3, { tones: [lin(0x8d8674), lin(0x7c7a5c)], square: 0.4, rough: 0.06 });
  // the great rough stones of the flats' corner, beside P1128's camera
  if (m.level > 2) for (let i = 0, y = 1.75; y < 5.6; i++) { const h = 0.5 + 0.22 * chance(i * 3.1), l = i % 2 ? 0.95 : 0.6; greatBoulder(m, g, l / 2 - 0.04, -(i % 2 ? 0.6 : 0.95) / 2 + 0.035, y + h / 2, [l, i % 2 ? 0.6 : 0.95, h + 0.04], { square: 1.6, cut: 0, rough: 0.045, fine: 0.035, tones: [0x8a7a62, 0x75695a, 0x9a8a6e], lichen: 0.12, moss: 0.1, seed: 31 + i }); y += h; }
  // the low wall out over the sand, green on top, weed down its side
  const w = side([206.3, -646.65], [218.55, -656.3]), parts = m.level > 1 ? 4 : 1; for (let i = 0; i < parts; i++) castMass(m, w.f, { ring: [[(w.long * i) / parts, -0.5], [(w.long * (i + 1)) / parts, -0.5], [(w.long * (i + 1)) / parts, 0.5], [(w.long * i) / parts, 0.5]], y0: -1.2, top: (u) => 0.72 - 0.006 * u, nose: 0.06, open: [...(i ? [3] : []), ...(i < parts - 1 ? [1] : [])], look: CAST, stain: { much: 0.9, grown: [0x4c5f1c, 0x2f2c1d, 0x4f6a1a, 0x35321f][i], low: 0.5, over: 0.6, seed: 3 + i } });
  if (m.level > 2) for (const [a, b] of [[[1.2, 3.72, 1.95], [24, -9, 0.15]], [[0.7, 3.72, 2.0], [30, -4, -0.1]]]) { const line = Array.from({ length: 17 }, (_, i) => { const t = i / 16, u = a[0] + (b[0] - a[0]) * t, o = a[1] + (b[1] - a[1]) * t; return f.at(u, o, Math.max(u < 8 && o > -1.5 ? floor(u, o) + 0.1 : -1, a[2] + (b[2] - a[2]) * t - 0.5 * Math.sin(Math.PI * t))); }); for (let i = 1; i < 17; i++) m.mesh.bar(line[i - 1], line[i], 0.011, of('render', 0x8c8672), 5); } // mooring ropes
}

// The dining room's side over the slip. q runs along the long white wall from its corner B up the slip, o out over it.
export function slipSide(m) {
  const q = side(B, E), v = side(N, R), low = 3.09, top = 6.7, near = m.level > 2, f = q.f, grime = (seed) => ({ much: 1, tide: [1.45, 2.35], seed });
  m.wall(v.f, { u0: 0, u1: v.long + 0.15, y0: low, top: [[0, top], [v.long + 0.15, top]], look: WHITE, holes: [{ u0: 0.3, u1: 2.45, y0: 3.25, y1: 5.25, style: { split: [0.35, 0.7] }, deep: 0.3, sill: false }] });
  m.wall(f, { u0: 0, u1: q.long, y0: 2.72, top: [[0, 5.53], [q.long, 5.53]], look: WHITE }); m.wall(f.across(0, 0, -1), { u0: -1.75, u1: 0, y0: 2.72, top: [[-1.75, 5.53], [0, 5.53]], look: WHITE });
  m.box(f, 0, q.long, -0.24, 0.05, 5.53, 5.64, LOOK.white, { under: true, back: true }); m.flat(f, [[0, 0, 2.72], [q.long, 0, 2.72], [q.long, -3.4, 2.72], [0, -3.4, 2.72]], [0, 0, -1], DARK);
  if (m.level > 1) { for (let u = 0.25, i = 0; u < 4.2; i++) { const l = 0.06 + 0.16 * chance(i * 3.3); m.box(f, u, u + l, 0, 0.012, 3.385 + 0.012 * chance(i), 3.405 + 0.02 * chance(i * 1.7), chance(i * 5.1) > 0.4 ? RUST : PALE, { under: true }); u += l + 0.02 + 0.09 * chance(i * 7.7); } m.box(f, 0, q.long, 0, 0.012, 3.37, 3.39, WHITE, { under: true }); }
  m.box(f, 3.95, 4.3, 0, 0.02, 3.25, 3.45, of('render', 0x96695a)); for (const u of [1.5, 4.15]) m.box(f, u - 0.08, u + 0.08, 0, 0.015, 4.95, 5.15, TAR);
  // piers under it, green where the tide and the damp reach, and the rubble behind
  const pier = (u0, u1, o0, o1, foot, head, seed) => castMass(m, f, { ring: [[u0, o0], [u1, o0], [u1, o1], [u0, o1]], y0: foot, top: head, nose: 0.03, look: CAST, stain: grime(seed) });
  pier(-0.78, 0.05, -0.75, -0.02, 0.7, 2.6, 5); pier(0, 0.74, -0.8, -0.01, 0.8, 2.74, 6); pier(2.25, 3.0, -0.8, -0.01, 1.2, 2.74, 7); pier(0.2, 0.7, -3.1, -2.6, 0.8, 2.74, 8);
  m.wall(f, { u0: 3.9, u1: q.long, o: -0.06, y0: 1.2, top: [[3.9, 2.74], [q.long, 2.74]], look: OLD }); m.wall(f, { u0: -1, u1: q.long, o: -3.3, y0: 0.6, top: [[-1, 2.9], [q.long, 2.9]], look: OLD }); m.flat(f, [[3.9, -0.06, 1.2], [3.9, -3.3, 1.2], [3.9, -3.3, 2.74], [3.9, -0.06, 2.74]], [-1, 0, 0], OLD);
  if (near) { m.box(f, 0.14, 0.36, -0.01, 0.004, 2.36, 2.68, gloss(0xe6e6e2)); m.flat(f, [[0.18, 0.008, 2.52], [0.32, 0.008, 2.52], [0.25, 0.008, 2.64]], [0, 1, 0], DARK); m.flat(f, [[0.205, 0.011, 2.532], [0.295, 0.011, 2.532], [0.25, 0.011, 2.612]], [0, 1, 0], gloss(0xe6e6e2)); m.box(f, 0.245, 0.255, 0.01, 0.014, 2.548, 2.59, DARK); m.box(f, 0.18, 0.32, 0, 0.008, 2.44, 2.46, DARK); m.box(f, 0.18, 0.32, 0, 0.008, 2.4, 2.42, DARK); } // a notice: mind the stones from the tide
  // the post at the dining room's corner on its great plinth, white to seaward and black with weed
  const s = side(S, N), L = s.long, post = (a, b, c, d, y0, y1, seed, look = CAST) => castMass(m, s.f, { ring: [[a, c], [b, c], [b, d], [a, d]], y0, top: y1, nose: 0.04, look, stain: grime(seed) }); post(L - 0.78, L - 0.08, -0.78, -0.08, 1.7, low + 0.05, 9); post(L - 0.98, L + 0.1, -0.98, 0.1, -0.3, 1.86, 10);
  // the stair: a landing at the dining room's door, and up it goes over the corner of the lower roof
  const out = 0.02, back = (u) => -0.54 - 0.31 * (u + 3.46), F = 3.16, a = [-2.25, 3.2], b = [0.55, 5.6], rise = (b[1] - a[1]) / (b[0] - a[0]);
  m.flat(f, [[-3.95, -0.75, F], [-3.95, out, F], [-1.7, out, F], [-1.7, back(-1.7), F], [-3.46, back(-3.46), F]], [0, 0, 1], TAR); m.flat(f, [[-3.95, -0.75, F - 0.05], [-3.95, out, F - 0.05], [-1.7, out, F - 0.05], [-1.7, back(-1.7), F - 0.05], [-3.46, back(-3.46), F - 0.05]], [0, 0, -1], TAR);
  m.box(f, -3.95, 0, out - 0.08, out, F - 0.28, F, TAR, { under: true, back: true }); m.box(f, -3.95, -3.87, -0.75, out, F - 0.28, F, TAR, { under: true, back: true }); m.box(f, -3.3, 0.05, -0.62, -0.5, F - 0.45, F - 0.24, TAR, { under: true, back: true }); m.box(f, -3.4, -3.25, -0.9, 0.12, F - 0.48, F - 0.28, TAR, { under: true, back: true }); m.box(f, -0.35, -0.1, -0.5, -0.1, 2.58, F - 0.28, TAR, { back: true });
  m.railing(f, [[-3.9, -0.7], [-3.9, out - 0.04], [-2.3, out - 0.04]], F, { high: 1.0, gap: 0.5, board: 0.09 });
  for (const o of [out, -0.93]) for (const k of [1, -1]) m.flat(f, [[a[0] - 0.05, o + k * 0.025, a[1] - 0.16], [a[0] + 0.25, o + k * 0.025, a[1] - 0.16], [b[0], o + k * 0.025, b[1] - 0.2], [b[0], o + k * 0.025, b[1] + 0.12], [a[0] - 0.05, o + k * 0.025, a[1] + 0.12]], [0, k, 0], { ...TAR, whole: true });
  for (let i = 0; i < 11; i++) { const u = a[0] + 0.12 + i * 0.25, y = a[1] + 0.02 + i * 0.25 * rise + 0.1; m.box(f, u, u + 0.27, -0.91, out - 0.025, y - 0.045, y, TAR, { under: true, back: true }); }
  if (m.level > 1) for (const o of [out, -0.93]) { for (const lift of [0.45, 0.72, 1.0]) m.mesh.bar(f.at(a[0], o, a[1] + lift), f.at(b[0], o, b[1] + lift), 0.05, TAR, 4); for (const u of [-1.3, -0.35, 0.5]) { const y = a[1] + (u - a[0]) * rise; m.box(f, u - 0.05, u + 0.05, o - 0.05, o + 0.05, y - 0.1, y + 1.04, TAR, { back: true }); } }
  for (const h of [0.35, 0.68, 1.0]) m.box(f, b[0], q.long, 0.0, 0.06, 5.58 + h - 0.12, 5.58 + h, TAR, { under: true, back: true }); if (m.level > 1) for (let u = b[0]; u < q.long; u += 1.6) m.box(f, u, u + 0.1, -0.05, 0.08, 5.5, 6.62, TAR, { back: true });
  if (near) { const P = of('boards', 0x8f8168); for (const o of [-0.5, -0.25, 0]) m.box(f, -1.15, -0.05, o - 0.05, o + 0.05, F + 0.02, F + 0.11, P, { back: true }); for (let i = 0; i < 6; i++) m.box(f, -1.15 + i * 0.2, -1.05 + i * 0.2, -0.6, 0.06, F + 0.11, F + 0.13, P, { back: true }); } // a pallet left on the beam's end
}
