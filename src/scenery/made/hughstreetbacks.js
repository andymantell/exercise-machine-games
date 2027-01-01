// Two white houses joined in a row between Hugh Street and Porthcressa, Hugh Town: the long one with a flat top between slopes of slate, which runs back aslant towards the yards (OpenStreetMap 992434014), and the cream-fronted one
// west of it with a dark slated canopy along its front and a wing behind (992434013).
// P24 looks at their fronts over the roofs across the street, P92 at their backs from the air, P1121 and P447 at the backs from Porthcressa, P1428 at the long house's yard end from close by, P1403 down on their street fronts, into the cream house's shop front under its canopy. P24's and P92's cameras were solved together with the
// laser survey's roofs; what they give for the same wall agrees within about half a metre, no better, as both stand far off.
// Judged, as no photograph shows them: the long house's ground floor on the street, which is all dark glass or shade in P1403, but for the blue at the east corner and its white pipe (P24), both sides of the wing, the wall over the lane at the east, the wing's ground floor.
// F: u along both fronts from the east corner, o out to Hugh Street. S: the long house's back wall, u from its west end. T: its yard end, u from the south corner. R: the wing's back wall. Heights are above mean sea level.
import { Frame } from '../parts.js';
import { built, gloss, mirrored, of } from '../kit/basics.js';
import { bentPipe } from '../kit/fittings.js';
import { leafMound } from '../kit/planting.js';
import { slatePitch } from '../kit/roofs.js';
import { laidWall, plainAfar as plain } from '../kit/walls.js';
import { slated } from '../recipes.js';

const F = new Frame(247.5, -524.9, -16.1, -1.5), S = new Frame(241.3, -514.9, 12.5, 7.6), T = new Frame(253.8, -507.3, 2.1, -9.6), N = new Frame(255.9, -516.9, -8.4, -4.8), R = new Frame(230.5, -508.9, 8.8, 0.8), MAP = new Frame(0, 0, 1, 0);
const FOOT = 3.1, FLAT = 10.8, EAST = -0.45, JOIN = 6.75, WEST = 14.95, LONG = 14.63, END = 9.83, SIDE = 9.67;
const WHITE = of('render', 0xeff0ef), CREAM = of('render', 0xe9e3d3), UPVC = gloss(0xf1f2f2), TRIM = gloss(0xe4e5e3), BLUE = gloss(0x1b6a99, 'blue'), NAVY = gloss(0x22303f, 'blue'), DARK = gloss(0x26282b, 'black'), SILL = of('concrete', 0xb9b8b2), FELT = of('concrete', 0x9fb2c6), OLDFELT = of('concrete', 0xa3a8ab), LINE = of('concrete', 0x8b9093), PALING = of('boards', 0x4a3f36);
const FRONT = { slate: [0x484a4b, 0x515354, 0x3f4143, 0x5a5b5a], growth: [0x62655c, 0x6c6e63], vary: 0.18 }, BACK = { slate: [0x848d8a, 0x8e9693, 0x7a8380, 0x98a09b], growth: [0xa3a698, 0x8f917f, 0xb0b1a4], vary: 0.16 }, GREY = { slate: [0x7d8487, 0x878e90, 0x73797c, 0x91979a], growth: [0x9b9d92, 0x8a8c80], vary: 0.16 };
const light = (u0, u1, y0, y1, style = { split: [] }, more) => ({ u0, u1, y0, y1, style, make: 'casement', paint: UPVC, frame: 0.065, deep: 0.09, ajar: false, sill: false, ledge: SILL, ...more }), strip = { split: [0.2, 0.76], vent: [0.72, 0, 0.72] }, uneven = { split: [0.68] };

// ---- the long house
const P = (x, z, y = FLAT) => [x, z, y], a = P(240.85, -522.4), b = P(247.97, -521.95), b2 = P(247.95, -521.6), c = P(246.9, -518.24), h = P(241.2, -517.9), d = P(255.16, -513.53), e = P(254.39, -509.99);
function longWalls(m) {
  const fine = m.level > 1;
  plain(m, F, { u0: EAST, u1: JOIN, y0: 7.05, top: [[EAST, 8.95], [JOIN, 8.95]], look: WHITE, holes: [light(0.11, 2.32, 7.65, 8.6, strip), light(2.93, 5.68, 7.65, 8.6, strip)] });
  // its ground floor under a dark band: blue at the corner and round it, dark beyond
  m.wall(F, { u0: EAST, u1: 1.2, y0: FOOT, top: [[EAST, 7.05], [1.2, 7.05]], look: BLUE }); plain(m, F, { u0: 1.2, u1: JOIN, y0: FOOT, top: [[1.2, 7.05], [JOIN, 7.05]], look: NAVY, holes: [light(1.35, 3.75, 4.3, 6.6, { split: [0.5] }), { ...light(4.95, 6.45, 4.3, 6.6), seed: 3 }, { u0: 3.92, u1: 4.8, y0: 3.72, y1: 6.2, style: 'door', leaf: 'glazed', paint: UPVC, frame: UPVC, sill: false, step: false, deep: 0.1 }] });
  m.box(F, EAST - 0.02, JOIN, 0, 0.16, 7.05, 7.3, { ...DARK, whole: true }, { under: true });
  const lane = F.across(EAST, 0, -1); laidWall(m, lane, { u0: -3.25, u1: 0, y0: 7.05, top: [[-3.25, FLAT - 0.03], [-2.95, FLAT - 0.03], [0, 8.92]] }, { look: WHITE }); m.wall(lane, { u0: -3.25, u1: 0, y0: FOOT, top: [[-3.25, 7.05], [0, 7.05]], look: BLUE }); // the gable over the lane
  m.wall(N, { u0: 0, u1: SIDE, y0: FOOT, top: [[0, 8.2], [SIDE, 8.2]], look: WHITE }); m.flat(MAP, [[b2[0], b2[1], 8.15], [c[0], c[1], FLAT], [b2[0], b2[1], FLAT]], [0.9, -0.2, 0], WHITE);
  laidWall(m, S, { u0: 0, u1: LONG, y0: FOOT, top: [[0, 9.28], [LONG, 9.28]] }, { look: WHITE, holes: [light(0.3, 1.45, 8.45, 9.05, { split: [0.5] }), light(5.4, 6.95, 8.35, 9.1, uneven), light(8.8, 10.2, 8.35, 9.1, uneven), light(12.0, 13.45, 8.35, 9.1, uneven), light(12.3, 13.6, 4.7, 5.9, uneven)], lines: [7.0] });
  const slot = (u) => ({ ...light(u, u + 0.24, 8.05, 9.1), frame: 0.03, deep: 0.14 }); laidWall(m, T, { u0: 0, u1: END, y0: FOOT, top: [[0, 9.26], [2.75, FLAT - 0.03], [6.38, FLAT - 0.03], [END, 8.2]] }, { look: of('render', 0xdfe1e0), holes: [slot(3.5), slot(7.1)], lines: [9.28] });
  laidWall(m, new Frame(241.15, -519.2, 0.15, 4.3), { u0: 0, u1: 4.3, y0: 6.2, top: [[0, FLAT - 0.03], [1.3, FLAT - 0.03], [4.3, 9.26]] }, { look: WHITE });
  if (!fine) return;
  m.pipe(F, 0.02, 0, 3.9, 8.8, UPVC); bentPipe(m, T, [[0.05, 0.1, 9.2], [0.16, 0.06, 8.95], [0.16, 0.06, 5.4]], UPVC, 0.04); m.mesh.bar(S.at(2.08, 0.1, 8.3), S.at(2.08, 0.1, 10.15), 0.07, DARK, 8); m.mesh.bar(S.at(5.15, 0.07, 7.0), S.at(5.15, 0.07, 9.2), 0.035, UPVC, 6);
  for (const u of [3.5, 7.1]) m.box(T, u - 0.06, u + 0.3, 0, 0.05, 7.98, 8.04, SILL, { under: true });
}
function longRoof(m) {
  const fine = m.level > 1, near = m.level > 2, wall = { trough: true, fascia: TRIM, spout: TRIM, high: 0.1 };
  m.flat(MAP, [a, b, b2, c, h], [0, 0, 1], FELT); m.flat(MAP, [h, c, d, e], [0, 0, 1], OLDFELT);
  slatePitch(m, F, { u0: EAST - 0.06, u1: JOIN, top: [-2.95, FLAT + 0.05], foot: [0.14, 8.9], kind: FRONT, seed: 3, ...wall });
  // the back's pale skirt of slate, its west edge running up aslant beside the next house's roof
  const run = Math.hypot(2.6, FLAT - 9.25), skew = (v) => -1.64 * (1 - Math.min(1, v / run)), far = (v) => LONG + 0.05 - 0.84 * (1 - Math.min(1, v / run)), K = { left: skew, right: far, top: [-2.6, FLAT + 0.05], foot: [0.13, 9.22] };
  slated(m, S, { ...K, ...BACK, thick: 0.016, wide: 0.27, gauge: 0.19, grown: (u, v) => 0.12 + 0.25 * Math.abs(Math.sin(u * 1.3 + Math.sin(u * 0.7) * 2)) * (v / run), seed: 5 });
  m.flat(S, [[-1.64, -2.6, FLAT], [13.84, -2.6, FLAT], [LONG + 0.05, 0.13, 9.17], [0, 0.13, 9.17]], [0, -0.5, -1], LINE); m.box(S, 0, LONG + 0.05, 0.02, 0.14, 9.08, 9.24, TRIM, { under: true }); if (fine) m.box(S, 0, LONG + 0.12, 0.14, 0.25, 9.1, 9.2, TRIM, { under: true, back: true });
  const nrun = Math.hypot(3.35, FLAT - 8.2), nl = (v) => -1.05 * (1 - Math.min(1, v / nrun)) - 0.04, nr = (v) => SIDE - 1.2 * (1 - Math.min(1, v / nrun)) + 0.02; // over the lane
  slated(m, N, { left: nl, right: nr, top: [-3.3, FLAT + 0.05], foot: [0.14, 8.12], ...FRONT, thick: 0.016, wide: 0.27, gauge: 0.19, grown: () => 0.15, seed: 8 }); m.box(N, 0, SIDE, 0.02, 0.15, 7.98, 8.14, TRIM, { under: true });
  if (fine) { // the lead round the flat, and what stands on it: two low vents
    for (const [p, q] of [[h, e], [e, d], [d, c], [b, a]]) m.mesh.bar([p[0], FLAT + 0.05, p[1]], [q[0], FLAT + 0.05, q[1]], 0.06, LINE, near ? 6 : 4);
    for (const [x, z] of [[246.9, -516.6], [250.9, -513.6]]) { m.box(MAP, x - 0.42, x + 0.42, z - 0.3, z + 0.3, FLAT, FLAT + 0.24, LINE, { back: true }); m.box(MAP, x - 0.5, x + 0.5, z - 0.38, z + 0.38, FLAT + 0.24, FLAT + 0.31, TRIM, { back: true, under: true }); }
  }
}

// ---- the yard below its end: a low wall with a white box of purple and yellow flowers on it, and a dark paling fence before it
function yard(m) {
  m.box(T, -0.4, 5.2, 0.05, 0.75, FOOT, 5.3, of('rubble', 0x7f7a6e), { back: true }); m.box(T, 1.9, 3.7, 0.1, 0.7, 5.3, 6.0, WHITE, { back: true }); if (m.level < 0.5) return;
  [[0.1, 0.4, 5.3, 0.36, 0.5, 0x5a4b86], [0.75, 0.42, 5.3, 0.38, 0.55, 0x67559a], [1.35, 0.4, 5.3, 0.34, 0.5, 0xc9b23c], [2.5, 0.4, 5.98, 0.36, 0.34, 0], [3.3, 0.4, 5.98, 0.32, 0.3, 0]].forEach(([u, o, y, r, hi, bloom], i) => { const [x, , z] = T.at(u, o, 0); leafMound(m, [x, z, y], r, hi, { looks: [0x4b5f35, 0x3d4f2c, 0x5f7040, ...(bloom ? [bloom, bloom] : [])].map((v) => of('render', v)), many: 1500, size: 0.06, inside: of('render', 0x2f3a22), loose: 1.3, seed: 41 + i }); });
  const o = 1.15; if (m.level < 2) { m.box(T, -0.4, 5.2, o, o + 0.06, 4.0, 5.25, PALING, { back: true }); return; } for (let u = -0.4, i = 0; u < 5.2; u += 0.16, i++) m.box(T, u, u + 0.1, o, o + 0.022, 3.75, 5.2 + 0.05 * Math.sin(i * 2.3), PALING, { back: true }); for (const y of [4.1, 4.95]) m.box(T, -0.4, 5.2, o - 0.05, o, y, y + 0.09, PALING, { back: true, under: true });
}

// ---- the cream-fronted house: its ridge along the street, a low roof running back from it, and the wing
const RIDGE = [-4.9, 12.4], EAVE = 9.35, REAR = [-9.0, 9.75], LINK = { u: 14.4, half: 1.45, top: 10.25, eave: 9.5 };
function creamWalls(m) {
  const B = F.back(0, 0), p = JOIN - 0.02, back = RIDGE[1] - 0.04;
  plain(m, F, { u0: p, u1: WEST, y0: 6.62, top: [[p, EAVE], [WEST, EAVE]], look: CREAM, holes: [light(7.35, 10.25, 7.95, 8.9, strip), light(11.8, 14.05, 7.95, 8.9, strip)] });
  shop(m);;
  for (const [g, s] of [[F.across(JOIN, 0, -1), 1], [F.across(WEST, 0, 1), -1]]) laidWall(m, g, s > 0 ? { u0: REAR[0], u1: 0, y0: FOOT, top: [[REAR[0], REAR[1]], [RIDGE[0], back], [0, EAVE]] } : { u0: 0, u1: -REAR[0], y0: FOOT, top: [[0, EAVE], [-RIDGE[0], back], [-REAR[0], REAR[1]]] }, { look: WHITE });
  m.wall(B, { u0: -WEST, u1: -JOIN, o: -REAR[0], y0: FOOT, top: [[-WEST, REAR[1]], [-JOIN, REAR[1]]], look: WHITE, holes: mirrored([light(10.2, 11.5, 7.9, 9.1, { split: [0.5] })]) });
  // the slated canopy over its ground floor, dark, with a white board at its edge
  slatePitch(m, F, { u0: JOIN + 0.06, u1: WEST, top: [0.0, 7.42], foot: [0.72, 6.78], kind: FRONT, seed: 21, trough: false, fascia: DARK, high: 0.16 }); m.flat(F, [[JOIN + 0.06, 0, 6.64], [WEST, 0, 6.64], [WEST, 0.72, 6.64], [JOIN + 0.06, 0.72, 6.64]], [0, 0, -1], UPVC);
}
// Its shop front under the canopy (P1403): a long window to either side of a dark door, in white frames between low walls and a pale board.
function shop(m) {
  const pane = (u0, u1, n) => light(u0, u1, 4.45, 6.0, { split: Array.from({ length: n - 1 }, (_, i) => (i + 1) / n), net: false }, { frame: 0.06, deep: 0.07 }), holes = [pane(7.0, 9.9, 3), { u0: 10.1, u1: 11.0, y0: 3.75, y1: 6.0, style: 'door', leaf: 'glazed', paint: DARK, frame: UPVC, sill: false, step: false, deep: 0.16 }, pane(11.25, 14.45, 3)];
  plain(m, F, { u0: JOIN, u1: WEST, y0: FOOT, top: [[JOIN, 6.62], [WEST, 6.62]], look: of('render', 0xdfe6ea), holes }); m.box(F, JOIN + 0.06, WEST - 0.02, 0, 0.1, 6.12, 6.5, UPVC, { under: true }); m.box(F, 14.55, WEST, 0, 0.14, FOOT, 6.62, UPVC);
}
function creamRoof(m) {
  const edge = { fascia: TRIM, spout: TRIM, high: 0.1 }; slatePitch(m, F, { u0: JOIN - 0.1, u1: WEST, top: [RIDGE[0], RIDGE[1] + 0.05], foot: [0.14, EAVE - 0.04], kind: FRONT, seed: 13, ...edge });
  slatePitch(m, F, { u0: JOIN - 0.1, u1: WEST, top: [RIDGE[0], RIDGE[1] + 0.05], foot: [REAR[0] - 0.14, REAR[1] - 0.04], kind: GREY, seed: 15, ...edge }); m.box(F, JOIN - 0.1, WEST, RIDGE[0] - 0.11, RIDGE[0] + 0.11, RIDGE[1] - 0.02, RIDGE[1] + 0.13, of('concrete', 0x5d6265), { back: true });
  const k = (RIDGE[1] - REAR[1]) / (RIDGE[0] - REAR[0]), at = (o) => RIDGE[1] + 0.05 + (o - RIDGE[0]) * k; for (const [u0, u1] of [[9.15, 10.0], [11.6, 12.45]]) m.skylight(F, { u0, u1, mid: RIDGE[0], ridge: RIDGE[1] + 0.05, o: REAR[0], y: at(REAR[0]), from: 0.35, to: 0.58 });
  // the low roof between the house and its wing
  const { u, half, top, eave } = LINK, o0 = -13.4, o1 = -7.9; for (const s of [-1, 1]) { const g = F.across(u + s * half, 0, s), [p, q] = s > 0 ? [-o1, -o0] : [o0, o1]; slatePitch(m, g, { u0: p, u1: q, top: [-half, top + 0.05], foot: [0.12, eave], kind: GREY, seed: 30 + s, ...edge }); m.wall(g, { u0: p, u1: q, y0: FOOT, top: [[p, eave], [q, eave]], look: WHITE }); }
}
const WING = { long: 8.84, mid: -2.75, top: 10.9, eave: 9.28, far: -5.1, low: 9.3 };
function wing(m) {
  const { long, mid, top, eave, far, low } = WING, B = R.back(0, 0), edge = { fascia: TRIM, spout: TRIM, high: 0.1 }, kind = { slate: [0x96a19d, 0xa0aaa6, 0x8c9793, 0xa9b2ad], growth: [0xb0b2a4, 0xa0a294], vary: 0.13 };
  laidWall(m, R, { u0: 0, u1: long, y0: FOOT, top: [[0, eave], [long, eave]] }, { look: of('render', 0xeee9e0), holes: [light(1.05, 2.35, 8.35, 9.1, { split: [0.5] }), light(4.3, 5.5, 8.35, 9.1, { split: [0.5] }), light(7.15, 7.6, 8.1, 9.05), light(7.75, 8.2, 8.1, 9.05), light(0.85, 1.3, 5.15, 6.05)] });
  m.wall(B, { u0: -long, u1: 0, o: -far, y0: FOOT, top: [[-long, low], [0, low]], look: WHITE }); laidWall(m, R.across(long, 0, 1), { u0: 0, u1: -far, y0: FOOT, top: [[0, eave], [-mid, top - 0.03], [-far, low]] }, { look: WHITE }); laidWall(m, R.across(0, 0, -1), { u0: far, u1: 0, y0: FOOT, top: [[far, low], [mid, top - 0.03], [0, eave]] }, { look: WHITE });
  slatePitch(m, R, { u0: -0.08, u1: long + 0.08, top: [mid, top + 0.05], foot: [0.13, eave - 0.04], kind, seed: 51, ...edge }); slatePitch(m, R, { u0: -0.08, u1: long + 0.08, top: [mid, top + 0.05], foot: [far - 0.13, low - 0.04], kind: GREY, seed: 53, ...edge }); m.box(R, -0.08, long + 0.08, mid - 0.1, mid + 0.1, top - 0.02, top + 0.13, of('concrete', 0x8b9391), { back: true });
}

export const HUGH_STREET_BACKS = { 992434014: built(longWalls, longRoof, yard), 992434013: built(creamWalls, creamRoof, wing) };
