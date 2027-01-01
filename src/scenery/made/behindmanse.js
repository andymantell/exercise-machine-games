// Three houses behind the Methodist Manse, Hugh Town (OpenStreetMap 232919301, 233004740, 390404802): a big white house with brown roofs that run into each other and a flat-roofed part as long as both its neighbours,
// a cream bungalow with solar panels under its dormer, and the cream house joined to Rosevean (rosevean.js).
// The white house: P466 from Buzza Hill (its west side), P84 from the air (its east side), P305, P102 and P1143. The bungalow: P1491 and P102. The cream house: P1427 (its street front) and P102 (its back).
// The cameras stand on the corners of the Manse, Merrick, Rosevean and Godolphin House, already made; roofs by the laser survey, within 0.3 m of the photographs.
// Not seen, so judged: the white house's south side, its north side (only that its walls are white) and everything below its roofs to the west; the bungalow's back and both its ends; the cream house's end wall and low outhouse.
// Heights are above mean sea level. H: u to the east, o to the south. S: the bungalow's front. C: u from Rosevean to the far end, o to the south-west, away from the street.
import { Frame, lin } from '../parts.js';
import { block, gutter, pipe } from '../kit.js';
import { built, gloss, of } from '../kit/basics.js';
import { cappedStack } from '../kit/chimneys.js';
import { aerial } from '../kit/fittings.js';
import { crest, eaveBoards, edgedFelt, shedDormer, solarPanels, tiledFace } from '../kit/roofs.js';
import { leafMound } from '../kit/planting.js';
import { casement, sillsAt } from '../kit/windows.js';

const WHITE = gloss(0xf2f3f1), RENDER = of('render', 0xefece4), CREAM = of('render', 0xe9dfc4), PINKISH = of('render', 0xe6d2c0), MORTAR = of('concrete', 0x6a5c50), CAP = of('concrete', 0x8f8a80), LEAD = of('concrete', 0x6d7378), DARK = of('concrete', 0x35322e), VALLEY = of('concrete', 0x2c2a28), CLAY = of('render', 0xa04a34), SLATE = of('concrete', 0x5c5a58), BOARD = gloss(0xeeeeea), TAR = of('render', 0x2c2c2f);
const BROWN = { far: 0x463f3b, tones: [0x49423d, 0x433c38, 0x4f4741, 0x3e3834], wide: 0.3, gauge: 0.32, gold: { down: 0.07, tones: [0x7d6a48, 0x72624a, 0x88724a] } }, WARM = { far: 0x74655b, tones: [0x78685e, 0x6d5f56, 0x806f64, 0x756156], wide: 0.3, gauge: 0.33 }, DEEP = { far: 0x403c39, tones: [0x45413d, 0x3c3936, 0x4b4641, 0x38342f], wide: 0.33, gauge: 0.3, rolls: 2, high: 0.04 }, GREY = { far: 0x7c766c, tones: [0x827c71, 0x766f66, 0x8a8377, 0x7e7669], wide: 0.3, gauge: 0.33 };
const pane = (u0, u1, y0, y1, split = [], more = {}) => casement(u0, u1, y0, y1, { split, net: 'full', ...more }, { deep: 0.08 });

// ---- the white house
const H = new Frame(630.3, -526, 0.9703, -0.2419), HB = H.back(0, 0), TOP = 17.1, LOW = 7.7;
const west = (u) => TOP - 0.847 * Math.abs(u - 4.45), cross = (o) => TOP - 0.694 * Math.abs(o + 17.45), south = (o) => TOP - 0.62 * (o + 14.9);
function wing(m) {
  const f = H, some = m.level > 0.5, fine = m.level > 1, W = (u) => f.across(u, 0, -1), E = (u) => f.across(u, 0, 1), holes = (l) => (some ? l : []), wall = (g, a, b, o, top, l = []) => m.wall(g, { u0: a, u1: b, o, y0: LOW, top, look: RENDER, holes: holes(l) });
  // to the west: two lights under the lower eave, and one in the flat-topped bit at the corner under a blank panel
  const seen = [pane(-18.5, -17.9, 12.9, 13.6), pane(-15.5, -15.1, 12.8, 13.6)], corner = [pane(-12.72, -11.75, 12.62, 13.2)];
  wall(W(1.7), -23.2, -19.9, 0, [[-23.2, 14.7], [-19.9, 14.7]]); wall(W(0.75), -19.9, -10.2, 0, [[-19.9, 13.9], [-13.1, 13.9], [-13.1, 14.22], [-10.2, 14.22]], [...seen, ...corner]); wall(HB, -1.7, -0.75, 19.9, [[-1.7, west(1.7)], [-0.75, west(0.75)]]);
  sillsAt(m, W(0.75), 0, [...seen, ...corner], RENDER, 0.06); if (some) m.box(W(0.75), -12.85, -11.5, 0, 0.03, 13.28, 13.95, WHITE, { under: true });
  // its south end: two lights, one over the other, and a small one; a fascia over the flat bit
  const end = [pane(1.5, 2.3, 13.35, 13.9), pane(3.3, 3.95, 12.6, 13.8, [], { vent: [0.55] })]; wall(f, 0.75, 11.65, -10.2, [[0.75, 14.02], [11.65, 14.02]], end); sillsAt(m, f, -10.2, end, RENDER, 0.05);
  wall(HB, -7.2, -1.7, 23.2, [[-7.2, west(7.2)], [-4.45, TOP - 0.05], [-1.7, west(1.7)]]); wall(E(7.2), 20.9, 23.2, 0, [[20.9, 14.7], [23.2, 14.7]]); wall(HB, -12.85, -7.2, 20.9, [[-12.85, 14.65], [-7.2, 14.65]]);
  // the gable to the east, a garden door and two long windows under its two lights, and the wall that stands back beside it
  const gable = [pane(15.2, 16.1, 13.3, 14.35), pane(17.6, 18.6, 13.35, 14.4), pane(17.25, 18.35, 9.5, 11.3, [0.5]), pane(18.85, 19.5, 9.5, 11.3)], beside = [pane(12.6, 13.35, 12.85, 13.95)], door = (a, b) => ({ u0: a, u1: b, y0: 8.9, y1: 11.1, style: 'door', leaf: 'glazed', paint: WHITE, sill: false, step: false, deep: 0.1 });
  wall(E(12.85), 14, 20.9, 0, [[14, cross(-14)], [17.45, TOP - 0.05], [20.9, cross(-20.9)]], [...gable, door(15.0, 15.95)]); wall(f, 11.65, 12.85, -14, [[11.65, 14.6], [12.85, 14.6]]); wall(E(11.65), 10.2, 14, 0, [[10.2, south(-10.2)], [11.6, 15.0], [14, 15.0]], [...beside, door(12.6, 13.45)]);
  sillsAt(m, E(12.85), 0, gable, RENDER, 0.06); sillsAt(m, E(11.65), 0, beside, RENDER, 0.06);
  // the roofs: a long ridge, one across it out to the gable, and a short third one, hipped to the south
  const T = (pts, seed) => tiledFace(m, f, pts, BROWN, seed), a = [4.45, -17.5, TOP], b = [7.7, -17.45, TOP], c = [7.7, -14.9, TOP], n = -23.4;
  T([[4.45, n, TOP], [4.45, -20, TOP], [1.5, -20, west(1.5)], [1.5, n, west(1.5)]], 1); T([[4.45, -20, TOP], a, [1.14, -12.98, 14.3], [0.6, -13.05, west(0.6)], [0.6, -20, west(0.6)]], 2);
  T([a, b, [3.03, -12.98, 14.3], [1.14, -12.98, 14.3]], 3); T([[4.45, n, TOP], [4.45, -17.45, TOP], [7.4, -21.05, 14.6], [7.4, n, 14.6]], 4); T([[4.45, -17.45, TOP], [13, -17.45, TOP], [13, -21.05, 14.6], [7.4, -21.05, 14.6]], 5);
  T([b, c, [3.03, -10.38, 14.3], [3.03, -12.98, 14.3]], 6); T([c, [11.8, -11.6, 15.05], [11.8, -10.05, south(-10.05)], [2.7, -10.05, south(-10.05)]], 7); T([b, c, [11.8, -11.6, 15.05], [11.8, -14.5, 15.05]], 8);
  T([b, [13, -17.45, TOP], [13, -14.5, cross(-14.5)], [11.8, -14.5, 15.05]], 9); T([[11.8, -14.5, cross(-14.5)], [13, -14.5, cross(-14.5)], [13, -13.85, 14.6], [11.8, -13.85, 14.6]], 10);
  const OCHRE = of('concrete', 0x79664a), HIP = of('concrete', 0x766656), up = ([u, o, y]) => [u, o, y + 0.04], line = (p, q, look = HIP, r = 0.13) => crest(m, f, up(p), up(q), look, r); line([4.45, n, TOP], a, OCHRE, 0.13); line(a, [13, -17.45, TOP], OCHRE, 0.13); line(b, c, OCHRE, 0.13); line(a, [1.14, -12.98, 14.3]); line(c, [2.8, -10.15, 14.16]); line(c, [11.8, -11.6, 15.05]);
  if (fine) for (const [p, q] of [[b, [3.03, -12.98, 14.3]], [[4.45, -17.45, TOP], [7.4, -21.05, 14.6]], [b, [11.8, -14.5, 15.05]]]) m.mesh.bar(f.at(p[0], p[1], p[2] - 0.02), f.at(q[0], q[1], q[2] - 0.02), 0.07, VALLEY, 4);
  // verges and eaves
  const verge = (g, pts, s) => { const p = pts.map(([x, y]) => [x, 0, y - 0.13]), q = pts.map(([x, y]) => [x, 0, y + 0.03]).reverse(); m.flat(g, [...p, ...q], [0, 1, 0], { ...MORTAR, whole: true }); m.flat(g, [...p, ...q].map(([x, , y]) => [x, -0.03, y]), [0, -1, 0], { ...MORTAR, whole: true }); }, N = f.back(0, n), EE = f.across(13, 0, 1);
  verge(N, [[-7.4, 14.6], [-4.45, TOP]]); verge(N, [[-4.45, TOP], [-1.5, west(1.5)]]); verge(EE, [[13.85, 14.6], [17.45, TOP]]); verge(EE, [[17.45, TOP], [21.05, 14.6]]); verge(f.across(11.8, 0, 1), [[10.05, south(-10.05)], [11.6, 15.05]]);
  const eave = (g, p, q, o, y, more) => eaveBoards(m, g, p, q, o, y, { look: WHITE, spout: WHITE, ...more }); eave(W(1.5), n, -20, 0, west(1.5)); eave(W(0.6), -20, -13.1, 0, west(0.6)); eave(E(7.4), 21.05, -n, 0, 14.6); eave(HB, -13, -7.4, 21.05, 14.6); eave(E(11.8), 11.6, 14.5, 0, 15.05); eave(f, 11.7, 13, -13.85, 14.6); eave(f, 3.1, 11.8, -10.05, south(-10.05));
  // the flat lid at the corner
  m.box(f, 0.55, 3.1, -13.1, -10.05, 14.1, 14.32, { ...WHITE, whole: true }, { under: true, back: true }); m.flat(f, [[0.6, -13.05, 14.33], [3.05, -13.05, 14.33], [3.05, -10.1, 14.33], [0.6, -10.1, 14.33]], [0, 0, 1], LEAD);
  // the tall white stack at the south eave, its shoulder on the street side, weather-stained, one red pot; a soil pipe with its vent over the west eave
  m.box(f, 6.1, 7.4, -11.35, -10.75, 13.9, 15.9, RENDER, { back: true }); m.box(f, 6.2, 7.35, -11.3, -10.8, 15.9, 17.62, RENDER, { back: true }); m.box(f, 6.12, 7.43, -11.38, -10.72, 17.62, 17.8, RENDER, { back: true, under: true });
  { const [x, , z] = f.at(6.75, -11.05, 0); m.mesh.lathe({ x, z, sides: m.level > 2 ? 14 : 6, rings: [[0.15, 17.78], [0.14, 18.2], [0.17, 18.24], [0.17, 18.3], [0.1, 18.3], [0.09, 18.1]], ...CLAY }); }
  if (fine) { const s = [0xb9b2a3, 0x9a9384, 0xc9c2b2, 0x8a8375].map((h) => of('render', h)); for (let i = 0; i < 26; i++) { const k = (j) => Math.abs(Math.sin(i * 12.9 + j * 78.2) * 43.7) % 1, u = 6.25 + k(1) * 0.95, y = 15.2 + k(2) * 2.2, w = 0.04 + k(3) * 0.12, h = 0.1 + k(4) * 0.4; m.flat(f, [[u, -10.79 + (y < 15.9 ? 0.05 : 0), y], [u + w, -10.79 + (y < 15.9 ? 0.05 : 0), y + 0.03], [u + w * 0.8, -10.79 + (y < 15.9 ? 0.05 : 0), Math.min(y < 15.9 ? 15.88 : 17.6, y + h)], [u + w * 0.1, -10.79 + (y < 15.9 ? 0.05 : 0), Math.min(y < 15.9 ? 15.88 : 17.6, y + h * 0.9)]], [0, 1, 0], s[i % 4]); } pipe(m, W(0.75), -17.1, 0.07, LOW, 13.75, WHITE); m.mesh.bar(f.at(0.5, -17.1, 13.7), f.at(0.5, -17.1, 14.45), 0.055, WHITE, 8); pipe(m, E(7.2), 21.2, 0.07, LOW, 14.45, WHITE); }
}
// The long flat-roofed part to the south, and the low hipped one at its east end.
function long(m) {
  const f = H, some = m.level > 0.5, W = (u) => f.across(u, 0, -1), E = (u) => f.across(u, 0, 1), F = 13.5, holes = (l) => (some ? l : []), wall = (g, a, b, o, y, l = []) => { m.wall(g, { u0: a, u1: b, o, y0: LOW, top: [[a, y], [b, y]], look: RENDER, holes: holes(l) }); sillsAt(m, g, o, l, RENDER, 0.06); };
  const garden = [[1.6, 2.9], [5.2, 6.5], [9.0, 10.3], [12.8, 14.1], [16.4, 17.7]];
  wall(W(0), -8.2, 0, 0, F - 0.02, [pane(-2.05, -1.05, 11.5, 12.55, [0.5])]); wall(f, 0, 19, 0, F - 0.02, [...garden.map(([a, b]) => pane(a, b, 11.55, 12.65, [0.5])), ...garden.filter((_, i) => i !== 2).map(([a, b]) => pane(a, b, 8.9, 10.1, [0.5]))]); wall(HB, -4.2, 0, 8.2, F - 0.02); wall(W(4.2), -10.2, -8.2, 0, F - 0.02); wall(HB, -19, -4.2, 10.0, F - 0.02, [pane(-17.3, -16.2, 11.5, 12.5), pane(-14.6, -13.5, 11.5, 12.5)]); wall(E(19), 0, 10, 0, F - 0.02);
  for (const [a, b, p, q, s] of [[0, 4.2, -8.2, 0, [true, true, true, false]], [4.2, 19, -10, 0, [true, true, false, true]]]) edgedFelt(m, f, { u0: a, u1: b, o0: p, o1: q, y: F + 0.04, look: of('concrete', 0xa3968d), edge: of('concrete', 0xb9b5ab), high: 0.16, sides: s });
  if (!some) m.box(f, 0, 19, -8.2, 0, F - 0.1, F, of('concrete', 0xa3968d)); if (some) for (const [a, b] of [[4.1, 5.3], [6.2, 7.4], [8.6, 9.6]]) block(m, f, a, b, -3.5, -2.5, F - 0.05, F + 0.45, LEAD, { back: true }); // low kerbs of roof lights, from the survey
  // the link and the cottage-like end
  wall(f, 19, 21.2, -2.1, 12.95); wall(HB, -21.2, -19, 6.7, 12.95); edgedFelt(m, f, { u0: 19, u1: 21.2, o0: -6.7, o1: -2.1, y: 13.0, sides: [true, true, false, false] });
  wall(HB, -26.3, -21.2, 8.5, 12.6, [pane(-24.45, -23.6, 11.25, 12.3), pane(-23.1, -22.1, 8.9, 10.1, [0.5])]); wall(f, 21.2, 26.3, -1.45, 12.6, [pane(23, 24.4, 9.0, 10.2, [0.5]), pane(23.2, 24.2, 11.3, 12.3, [0.5])]); wall(E(26.3), 1.45, 8.5, 0, 12.6, [pane(3.2, 4.4, 11.3, 12.3, [0.5]), pane(5.6, 6.8, 9.0, 10.2, [0.5])]); wall(W(21.2), -8.5, -1.45, 0, 12.6);
  const e = 12.6, t = 14.5, u0 = 20.95, u1 = 26.55, o0 = -8.75, o1 = -1.2, p = [23.75, -6.3, t], q = [23.75, -3.6, t], A = [u0, o0, e], B = [u1, o0, e], C = [u1, o1, e], D = [u0, o1, e]; [[p, q, D, A], [p, q, C, B], [p, B, A], [q, C, D]].forEach((c, i) => tiledFace(m, f, c, WARM, 21 + i));
  for (const [a, b] of [[p, q], [p, A], [p, B], [q, C], [q, D]]) crest(m, f, [a[0], a[1], a[2] + 0.03], [b[0], b[1], b[2] + 0.03], of('concrete', 0x7d6a5d), 0.13);
  for (const [g, a, b, o] of [[HB, -u1, -u0, -o0], [f, u0, u1, o1], [E(u1), -o1, -o0, 0], [W(u0), o0, o1, 0]]) eaveBoards(m, g, a, b, o, e, { look: WHITE, spout: WHITE }); if (m.level > 1) pipe(m, f, 0.3, 0.07, LOW, F - 0.15, WHITE);
}

// ---- the bungalow with the solar panels
const S = new Frame(648, -514.8, 0.9823, 0.1874), SB = S.back(0, 0);
function bungalow(m) {
  const f = S, some = m.level > 0.5, fine = m.level > 1, near = m.level > 2, L = 0.2, R = 9.45, MID = -4, T = 14, K = 0.636, FOOT = 8, A = 0, Z = 9.72, O = 0.4, Q = -9.15, at = (o) => T - K * Math.abs(o - MID), holes = (l) => (some ? l : []);
  const front = [casement(0.92, 3.42, 9.35, 10.96, { split: [0.2, 0.74], vent: [0.8, 0, 0.8], net: 'full' }, { deep: 0.08 }), casement(6.15, 8.2, 9.35, 10.96, { split: [0.62], vent: [0, 0.8], net: 'full' }, { deep: 0.08 })], back = [pane(-8.9, -7.5, 9.4, 10.5, [0.5])];
  m.wall(f, { u0: L, u1: R, y0: FOOT, top: [[L, 11.12], [R, 11.12]], look: CREAM, holes: holes(front) }); m.wall(SB, { u0: -R, u1: -L, o: 8.85, y0: FOOT, top: [[-R, 10.75], [-L, 10.75]], look: CREAM, holes: holes(back) }); sillsAt(m, f, 0, front, WHITE, 0.06); sillsAt(m, SB, 8.85, back, WHITE, 0.06);
  const g = [[0, at(0)], [4, T - 0.05], [8.85, at(-8.85)]]; m.wall(f.across(R, 0, 1), { u0: 0, u1: 8.85, y0: FOOT, top: g, look: CREAM }); m.wall(f.across(L, 0, -1), { u0: -8.85, u1: 0, y0: FOOT, top: g.map(([a, y]) => [-a, y]).reverse(), look: CREAM });
  tiledFace(m, f, [[A, MID, T], [Z, MID, T], [Z, O, at(O)], [A, O, at(O)]], DEEP, 31); tiledFace(m, f, [[A, MID, T], [Z, MID, T], [Z, Q, at(Q)], [A, Q, at(Q)]], DEEP, 33); crest(m, f, [A, MID, T + 0.04], [Z, MID, T + 0.04], of('concrete', 0x3c3834), 0.11);
  eaveBoards(m, f, A, Z, O, at(O), { look: WHITE, spout: WHITE, deep: 0.15 }); eaveBoards(m, f, A, Z, Q, at(Q), { look: WHITE, spout: WHITE, way: -1 });
  for (const [u, s] of [[A, -1], [Z, 1]]) for (const o of [O, Q]) { const p = [[u, o, at(o) - 0.17], [u, MID, T - 0.17], [u, MID, T + 0.03], [u, o, at(o) + 0.03]]; m.flat(f, p, [s, 0, 0], { ...WHITE, whole: true }); m.flat(f, p.map(([a, b, y]) => [a - s * 0.03, b, y]), [-s, 0, 0], { ...WHITE, whole: true }); }
  // the dormer: three lights, wide boards between them, its cheeks hung with pale slates; the panels below it
  const D = -1.52, lights = [[2.72, 3.58], [3.76, 5.76], [5.94, 6.98]].map(([a, b]) => casement(a, b, 12.48, 13.24, { split: [], curtains: true }, { deep: 0.05 }));
  shedDormer(m, f, { u0: 2.62, u1: 7.12, o: D, y0: 12.42, y1: 13.4, slope: K, rise: 0.19, holes: some ? lights : [], look: WHITE, edge: WHITE, cover: LEAD, high: 0.13, over: 0.12, hung: [0x949ca3, 0x9da5ac, 0x8b939b, 0xa4abb1] });
  solarPanels(m, f, { u0: 1.2, u1: 8.4, top: [-1.02, at(-1.02)], foot: [0.05, at(0.05)], across: 8 });
  cappedStack(m, f, { u: 0.58, o: -2.95, l: 0.9, w: 0.5, y0: 12.7, y1: 14.48, look: CREAM, cap: of('concrete', 0xa8a293) }); { const [x, , z] = f.at(0.58, -2.95, 0); if (some) m.mesh.lathe({ x, z, sides: near ? 14 : 6, rings: [[0.1, 14.46], [0.1, 14.62], [0.17, 14.62], [0.17, 14.68], [0.11, 14.68], [0.11, 14.76], [0.18, 14.77], [0.17, 14.84], [0.01, 14.88]], ...gloss(0x1d1e20, 'black') }); }
  aerial(m, f, 0.08, -3.1, 13.5, 1.5, -1); if (fine) pipe(m, f, 0.55, 0.07, FOOT, 11, WHITE);
  // the round green shrub before its front, over the fence
  { const [x, , z] = f.at(2.55, 1.5, 0); leafMound(m, [x, z, 8.55], 1.35, 1.95, { looks: [0x3c6423, 0x32571d, 0x4a752c, 0x578434].map((h) => of('render', h)), many: 900, size: 0.1, afar: [of('render', 0x3f6528)], inside: of('render', 0x24401a), seed: 7 }); }
  // the flat-roofed bit behind
  const P = (q, a, b, o, l = []) => m.wall(q, { u0: a, u1: b, o, y0: FOOT, top: [[a, 11.08], [b, 11.08]], look: CREAM, holes: holes(l) }); P(SB, -5.8, -0.2, 11.35, [pane(-4.9, -3.6, 9.4, 10.5, [0.5]), { u0: -2.2, u1: -1.3, y0: 8.45, y1: 10.45, style: 'door', leaf: 'half', paint: WHITE, sill: false, step: false, deep: 0.08 }]); P(f.across(5.8, 0, 1), 8.85, 11.35, 0); P(f.across(0.2, 0, -1), -11.35, -8.85, 0);
  edgedFelt(m, f, { u0: 0.2, u1: 5.8, o0: -11.35, o1: -8.85, y: 11.14, look: LEAD, edge: WHITE, high: 0.16, sides: [false, true, true, true] }); if (!some) m.box(f, 0.2, 5.8, -11.35, -8.85, 11.0, 11.12, LEAD, { back: true });
}

// ---- the cream house joined to Rosevean
const C = new Frame(690, -511, 0.7965, 0.6046), CB = C.back(0, 0);
function cream(m) {
  const f = C, some = m.level > 0.5, fine = m.level > 1, L = -3.3, R = 6.3, N = -6.75, O = 3.75, MID = -1.5, T = 19.22, K = 0.62, FOOT = 9.5, Z = 6.7, a = N - 0.42, b = O + 0.42, at = (o) => T - K * Math.abs(o - MID), holes = (l) => (some ? l : []);
  // the street side: one light upstairs, near the far end, and a low glazed porch along the rest; the other side: two lights under the eave
  const up = [casement(-4.4, -3.05, 14.5, 15.46, { split: [0.55], vent: [0.72, 0], curtains: true }, { deep: 0.14 })], rear = [pane(1.75, 2.5, 14.5, 15.4), pane(2.94, 3.85, 14.5, 15.4, [0.5]), pane(-2.4, -1.2, 14.5, 15.4, [0.5])], down = [pane(4.9, 5.9, 11.1, 12.3, [0.5])];
  m.wall(CB, { u0: -R, u1: -L, o: -N, y0: FOOT, top: [[-R, 15.75], [-L, 15.75]], look: PINKISH, holes: holes(up) }); m.wall(f, { u0: L, u1: R, o: O, y0: FOOT, top: [[L, 15.75], [R, 15.75]], look: CREAM, holes: holes([...rear, ...down]) }); sillsAt(m, CB, -N, up, SLATE, 0.05); sillsAt(m, f, O, [...rear, ...down], SLATE, 0.05);
  const g = [[-O, at(O)], [-MID, T - 0.05], [-N, at(N)]]; m.wall(f.across(R, 0, 1), { u0: -O, u1: -N, y0: FOOT, top: g, look: PINKISH }); m.wall(f.across(L, 0, -1), { u0: N, u1: O, y0: FOOT, top: g.map(([x, y]) => [-x, y]).reverse(), look: CREAM });
  tiledFace(m, f, [[L, MID, T], [Z, MID, T], [Z, b, at(b)], [L, b, at(b)]], GREY, 41); tiledFace(m, f, [[L, MID, T], [Z, MID, T], [Z, a, at(a)], [L, a, at(a)]], GREY, 43); crest(m, f, [L, MID, T + 0.04], [Z, MID, T + 0.04], of('concrete', 0x7d766b), 0.11);
  eaveBoards(m, f, L, Z, b, at(b), { look: WHITE, spout: WHITE, deep: 0.2, inn: 0.45 }); eaveBoards(m, f, L, Z, a, at(a), { look: WHITE, spout: WHITE, deep: 0.2, inn: 0.45, way: -1 });
  for (const [o, e] of [[a, N], [b, O]]) { const p = [[Z, o, at(o) - 0.2], [Z, MID, T - 0.2], [Z, MID, T + 0.03], [Z, o, at(o) + 0.03]]; m.flat(f, p, [1, 0, 0], { ...WHITE, whole: true }); m.flat(f, p.map(([u, q, y]) => [u - 0.03, q, y]), [-1, 0, 0], { ...WHITE, whole: true }); m.flat(f, [[R, o, at(o) - 0.16], [Z, o, at(o) - 0.16], [Z, MID, T - 0.16], [R, MID, T - 0.16]], [0, 0, -1], WHITE); }
  shedDormer(m, f, { u0: -1.2, u1: 3.75, o: 2.6, y0: 16.7, y1: 17.9, slope: K, rise: 0.25, look: of('render', 0xe8ddbd), edge: WHITE, cover: of('slate', GREY.far), holes: some ? [pane(-1.0, 0.5, 16.95, 17.75, [0.66]), pane(0.72, 3.6, 16.95, 17.75, [0.33, 0.66])] : [] });
  // the broad stack on this side of the ridge, a flue beside it that stands further out
  m.box(f, 3.5, 5.8, -1.7, -0.8, 18.3, 19.68, CREAM, { back: true }); m.box(f, 5.0, 5.78, -0.8, -0.1, 17.9, 19.6, CREAM); m.box(f, 3.42, 5.88, -1.78, -0.7, 19.68, 19.8, { ...DARK, whole: true }, { back: true, under: true });
  for (const u of [4.15, 4.85]) { const [x, , z] = f.at(u, -1.25, 0); m.mesh.lathe({ x, z, sides: m.level > 2 ? 12 : 6, rings: [[0.13, 19.78], [0.12, 20.1], [0.14, 20.14], [0.08, 20.14], [0.07, 19.95]], ...of('render', 0xb8b0a2) }); }
  // the porch: rendered below, long white lights over a slate sill, a boarded end under its lean of slates
  const p0 = -4.4, p1 = -0.2, E = 7.62, top = 13.35, lights = [[-4.25, -2.95], [-2.8, -1.65], [-1.5, -0.35]].map(([x, y]) => casement(x, y, 11.85, 13.0, { split: [0.5], curtains: true }, { deep: 0.06 })); m.wall(CB, { u0: p0, u1: p1, o: E, y0: FOOT, top: [[p0, top], [p1, top]], look: PINKISH, holes: holes(lights) }); sillsAt(m, CB, E, lights, SLATE, 0.06);
  for (const [u, way] of [[-p1, -1], [-p0, 1]]) { const q = f.across(u, 0, way), s = way > 0 ? 1 : -1, l = [[s * E, top], [s * -N, 14.0]].sort((x, y) => x[0] - y[0]); m.wall(q, { u0: l[0][0], u1: l[1][0], y0: FOOT, top: l, look: PINKISH }); m.flat(q, [[l[0][0], 0.03, 13.12], [l[1][0], 0.03, 13.12], [l[1][0], 0.03, l[1][1]], [l[0][0], 0.03, l[0][1]]], [0, 1, 0], BOARD); if (fine) for (let y = 13.24; y < 13.95; y += 0.12) { const e = Math.min(E, -N + (14.0 - y) / 0.747), x = [s * e, s * -N].sort((c, d) => c - d); m.flat(q, [[x[0], 0.034, y], [x[1], 0.034, y], [x[1], 0.034, y + 0.012], [x[0], 0.034, y + 0.012]], [0, 1, 0], CAP); } }
  { const r = [[-p1 - 0.12, N, 14.1], [-p0 + 0.12, N, 14.1], [-p0 + 0.12, -E - 0.35, 13.14], [-p1 - 0.12, -E - 0.35, 13.14]]; m.flat(f, r, [0, -0.7, 1], { ...of('slate', 0x4d4a49), whole: true }); m.flat(f, r.map(([u, o, y]) => [u, o, y - 0.06]), [0, 0.7, -1], DARK); for (const [i, j, w] of [[0, 3, -1], [1, 2, 1]]) m.flat(f, [r[i], r[j], [r[j][0], r[j][1], r[j][2] - 0.07], [r[i][0], r[i][1], r[i][2] - 0.07]], [w, 0, 0], DARK); eaveBoards(m, f, -p1 - 0.12, -p0 + 0.12, -E - 0.35, 13.14, { look: WHITE, spout: WHITE, way: -1 }); }
  if (fine) pipe(m, CB, -6.1, -N + 0.07, FOOT, 15.6, WHITE);
  // the low outhouse behind, whose walls the map and the survey give
  const W = (q, x, y, o, l = []) => m.wall(q, { u0: x, u1: y, o, y0: FOOT, top: [[x, 13.1], [y, 13.1]], look: CREAM, holes: holes(l) }); W(f, 0.2, 4.5, 6.5, [pane(1.2, 2.4, 11.2, 12.3, [0.5])]); W(f.across(0.2, 0, -1), O, 6.5, 0); W(f.across(4.5, 0, 1), -6.5, -O, 0); edgedFelt(m, f, { u0: 0.2, u1: 4.5, o0: O, o1: 6.5, y: 13.16, look: LEAD, edge: WHITE, high: 0.16, sides: [true, false, true, true] }); if (!some) m.box(f, 0.2, 4.5, O, 6.5, 13, 13.14, LEAD);
}

export const BEHIND_MANSE = { 232919301: built(wing, long), 233004740: built(bungalow), 390404802: built(cream) };
