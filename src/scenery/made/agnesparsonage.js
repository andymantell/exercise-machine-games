// The Parsonage, St Agnes, in its trees below the lighthouse. Read from P1088 (the back, across the wild garden), P1670 (the newer end, from the path) and P90 (the front, from the air), solved together with the laser survey.
// Heights are metres over mean sea level. M: u along the front from its south-east end, o out of the front to the north-east; everything in the two near photographs stands behind, below o = 0.
// The old house runs to u = 10.14, the newer end from there; a wing of thickly painted rubble runs back from the middle, a lean-to on each side of it.
// Judged: the front (P90 is far off and blurred), every window downstairs at the back but the newer end's, the south-east end wall, the glass lean-to's bars, the little gable behind the wing and the sheds off the newer end, of which only the roofs show.
import { boulderLine } from '../kit/yardwalls.js';
import { gutter, ridge } from '../kit.js';
import { Frame } from '../parts.js';
import { lichen } from '../recipes.js';
import { built, edged, gloss, hexes, of } from '../kit/basics.js';
import { oldStack, turnedPot as turned } from '../kit/chimneys.js';
import { bentPipe } from '../kit/fittings.js';
import { echiumRosette, grow, leafMound, oldTree, thicket } from '../kit/planting.js';
import { glazedLean } from '../kit/porches.js';
import { bargeBoard, slatePitch, slateSlope } from '../kit/roofs.js';
import { GREY_RUBBLE, PAINTED_RUBBLE, wallFace, wallFlank, wallRear } from '../kit/walls.js';
import { boxSash } from '../kit/windows.js';
import { SHRUBS, TREES, UNDERGROWTH, YOUNG } from './agnesparsonage.gen.js';

const M = new Frame(-1910.365, 1764.039, -0.74713, -0.66468), R = M.across(0, 0, -1), Q = M.across(0, 0, 1); // R: its u is M's o, its o is -u, for slopes that fall to the south-east; Q: its u is -o, its o is u, for those that fall north-west
const L = 16.96, S = 10.14, D = -6.43, MID = -3.37, FOOT = 14.9, FLOOR = 15.55, KO = 0.713, KN = 0.657, TO = 22.86, TN = 22.7;
const old = (o) => TO - Math.abs(o - MID) * KO, young = (o) => TN - Math.abs(o - MID) * KN;
// a chimney pot, from afar no more than a plain tube
const pot = (m, f, u, o, rings, look) => turned(m, f, u, o, m.level > 0.5 ? rings : [rings[0], [rings[0][0] * 0.85, rings.at(-1)[1]]], look);
const WALL = of('render', 0xe9e8e3), NEW = of('render', 0xe8ebec), WHITE = gloss(0xeeeeea), SILL = of('slate', 0x3a3c42), BLACK = gloss(0x24262a, 'black'), LINE = of('concrete', 0x6f7578), BROWN = of('boards', 0x6e5138), OAK = of('boards', 0x9a5f35), LEAD = of('concrete', 0x8794a0), CAP = of('concrete', 0xb9b4a6), box = edged(0.008);
// grey-blue slates, and the purple-brown and white crust on the lower part of every slope
const MAIN = { slate: [0x7d8487, 0x777e82, 0x858b8d, 0x727a7e, 0x8a8f90], growth: [0x665a5a, 0x71655f, 0x8f8882, 0x5b5050, 0xa6a098], vary: 0.13 }, WING = { slate: [0x6a6462, 0x746d69, 0x605a59, 0x7c7570], growth: [0x857d73, 0x948c80, 0x6f645b], vary: 0.14 };
const crust = (run, seed) => { const own = lichen({ ridge: 0.1, all: 0.1, seed }); return (u, v) => Math.min(0.85, own(u, v) + 0.75 * Math.max(0, Math.min(1, (v / run - 0.52) * 2.6))); };
const sash = (u0, u1, y0, y1, more = {}) => ({ ...boxSash(u0, u1, y0, y1, 2, { paint: WHITE, deep: 0.2, ...more }), style: { split: [], grid: more.grid ?? [2, 2] } });
const ledge = (m, f, h, o, out = 0.09, look = SILL) => { if (m.level > 1) box(m, f, h.u0 - 0.08, h.u1 + 0.08, o - 0.12, o + out, h.y0 - 0.07, h.y0, look); };

function house(m) {
  const f = M, some = m.level > 0.5, fine = m.level > 1, near = m.level > 2, back = f.back(0, 0), T = old(0) - 0.05, N = young(0) - 0.05, B = old(D) - 0.05, C = young(D) - 0.05;
  const door = { u0: 5.85, u1: 6.75, y0: FLOOR, y1: 17.75, style: 'door', leaf: 'panel', paint: WHITE, frame: WHITE, deep: 0.14, sill: false };
  const front = [sash(1.6, 2.2, 19.15, 20.25), sash(5.9, 6.55, 19.15, 20.25), sash(1.6, 2.2, 16.65, 17.75), door], younger = [sash(12.7, 13.4, 19.15, 20.25), sash(12.65, 13.5, 16.45, 17.65)];
  wallFace(m, f, { u0: 0, u1: S, y0: FOOT, top: [[0, T], [S, T]], holes: front, look: WALL }); wallFace(m, f, { u0: S, u1: L, y0: FOOT, top: [[S, N], [L, N]], holes: younger, look: NEW }); for (const h of [...front, ...younger]) if (h !== door) ledge(m, f, h, 0);
  const small = sash(4.22, 4.8, 19.5, 20.33), pair = [sash(15.08, 15.87, 19.22, 20.36), sash(15.08, 15.87, 16.85, 17.9)];
  wallRear(m, f, { u0: 0, u1: S, o: D, y0: FOOT, top: [[0, B], [S, B]], holes: some ? [small] : [], look: WALL }); wallRear(m, f, { u0: S, u1: L, o: D, y0: FOOT, top: [[S, C], [L, C]], holes: pair, look: NEW }); for (const h of [small, ...pair]) ledge(m, back, { ...h, u0: -h.u1, u1: -h.u0 }, -D);
  // the two gables; round the newer one and its back two thin lines where its storeys meet
  wallFlank(m, f, 0, -1, { o0: D, o1: 0, y0: FOOT, top: [[D, B], [MID, TO - 0.05], [0, T]], look: WALL });
  const ends = [sash(-3.7, -2.76, 19.22, 20.4), sash(-3.7, -2.76, 16.68, 17.92)], g = wallFlank(m, f, L, 1, { o0: D, o1: 0, y0: FOOT, top: [[D, C], [MID, TN - 0.05], [0, N]], look: NEW, holes: ends }).g; for (const h of ends) ledge(m, g, { ...h, u0: -h.u1, u1: -h.u0 }, 0, 0.12);
  if (fine) { for (const [y, a, b] of [[18.03, 0, -D], [20.6, 0.3, -D - 0.28]]) m.box(g, a, b, 0, 0.012, y - 0.014, y + 0.014, LINE, { under: true }); m.box(back, -L, -S - 4.4, -D, -D + 0.012, 18.016, 18.044, LINE, { under: true }); }
  // the roofs: the newer one a hand lower at the ridge
  const e0 = [0.16, old(0.16)], e1 = [D - 0.15, old(D - 0.15)], n0 = [0.29, young(0.29)], n1 = [D - 0.29, young(D - 0.29)], run = 3.95, slates = { wide: 0.3, gauge: 0.215, high: 0.17, fascia: BLACK };
  for (const [top, foot, a, b, seed] of [[TO, e0, -0.19, S + 0.02, 11], [TO, e1, -0.19, S + 0.02, 13], [TN, n0, S, L + 0.28, 15], [TN, n1, S, L + 0.28, 17]]) slatePitch(m, f, { u0: a, u1: b, top: [MID, top], foot, kind: { thick: 0.02, ...MAIN }, grown: crust(run, seed), seed, spout: BLACK, ...slates, trough: some && !(seed === 13), ...(seed > 14 && { fascia: BROWN }) });
  if (near) for (const [a, b] of [[-7.0, 0.19 - 5.0], [-0.0, 0.0]]) if (b > a) gutter(m, back, a, b, -e1[0], e1[1] - 0.03, BLACK); if (near) { gutter(m, back, -4.95, 0.19, -e1[0], e1[1] - 0.03, BLACK); }
  ridge(m, f, -0.15, 8.85, MID, TO + 0.07, KO, CAP, { r: 0.11, long: 0.42 }); ridge(m, f, 8.85, 9.28, MID, TO + 0.075, KO, of('concrete', 0xb0623c), { r: 0.115, long: 0.3 }); ridge(m, f, 9.86, S, MID, TO + 0.07, KO, CAP, { r: 0.11, long: 0.27 }); ridge(m, f, S, L + 0.26, MID, TN + 0.07, KN, CAP, { r: 0.11, long: 0.42 });
  // brown boards up the newer gable and under its eaves; a dark edge up the old one
  if (some) for (const [o, foot] of [[1, n0], [-1, n1]]) { bargeBoard(m, f, [L + 0.28, MID, TN - 0.03], [L + 0.28, foot[0], foot[1] - 0.03], [1, 0], BROWN, 0.2); if (fine) { const [a, b] = [o > 0 ? 0 : foot[0], o > 0 ? foot[0] : D]; m.flat(f, [[S, a, foot[1] - 0.17], [L + 0.28, a, foot[1] - 0.17], [L + 0.28, b, foot[1] - 0.17], [S, b, foot[1] - 0.17]], [0, 0, -1], BROWN); m.flat(f, [[L, MID, TN - 0.2], [L + 0.28, MID, TN - 0.2], [L + 0.28, foot[0], foot[1] - 0.2], [L, foot[0], foot[1] - 0.2]], [0, 0, -1], BROWN); } }
  if (some) for (const foot of [e0, e1]) bargeBoard(m, f, [-0.19, MID, TO - 0.03], [-0.19, foot[0], foot[1] - 0.03], [-1, 0], BLACK, 0.09);
  for (const [o, q] of [[-0.14, n0], [-6.0, n1]]) bentPipe(m, f, [[L + 0.06, q[0], q[1] - 0.1], [L + 0.06, q[0], q[1] - 0.2], [L + 0.07, o, q[1] - 0.42], [L + 0.07, o, 15.3]], BLACK, 0.036);
  // the chimneys: the big cement one on the back slope, the kitchen's on the ridge with its old yellow pot
  const CEMENT = { tones: hexes([0x766d61, 0x6b6359, 0x80776a]), pale: 0.16, moss: 0.05, far: of('concrete', 0x746b60) };
  oldStack(m, f, [1.66, 2.46, -6.2, -5.1, 20.5, 22.76], { ...CEMENT, seed: 3, courses: [] }); oldStack(m, f, [1.61, 2.51, -6.25, -5.05, 22.72, 22.9], { ...CEMENT, seed: 5, courses: [] });
  if (fine) for (const [a, b] of [[1.52, 1.67], [2.45, 2.6]]) m.flat(f, [-6.3, -5.0].flatMap((o, i) => (i ? [b, a] : [a, b]).map((u) => [u, o, old(o) + 0.045])), [0, -KO, 1], LEAD); if (fine) m.box(f, 1.56, 2.56, -6.34, -6.19, old(-6.3) - 0.02, old(-6.3) + 0.1, LEAD, { back: true });
  const RED = of('concrete', 0x9a4a35); pot(m, f, 2.2, -5.7, [[0.15, 22.84], [0.14, 22.9], [0.115, 23.3], [0.14, 23.32], [0.14, 23.41], [0.09, 23.41]], RED);
  pot(m, f, 1.87, -5.7, [[0.16, 22.84], [0.15, 23.06], ...[0, 1, 2, 3].flatMap((i) => [[0.1, 23.1 + i * 0.13], [0.165, 23.15 + i * 0.13], [0.165, 23.18 + i * 0.13]]), [0.12, 23.62], [0.15, 23.66], [0.001, 23.7]], RED);
  const STONE = { ...CEMENT, tones: hexes([0x857a69, 0x8f8472, 0x786f60]), pale: 0.25 }; oldStack(m, f, [9.28, 9.86, -4.1, -3.4, 22.5, 23.35], { ...STONE, seed: 7, courses: [0.3, 0.6] }); oldStack(m, f, [9.23, 9.91, -4.15, -3.35, 23.33, 23.45], { ...STONE, seed: 8, courses: [] }); oldStack(m, f, [9.32, 9.82, -4.05, -3.45, 23.43, 23.68], { ...STONE, seed: 9, courses: [] }); pot(m, f, 9.57, -3.75, [[0.19, 23.66], [0.17, 23.72], [0.15, 23.95], [0.18, 23.97], [0.18, 24.05], [0.13, 24.05]], of('concrete', 0xa98b5c));
}

// The wing: rubble under many coats of white, its boards crusted over, and what leans on it.
const W0 = 4.99, W1 = 10.07, WM = 7.48, WE = -11.59, WT = 22.2, KW = 0.803, VALLEY = (y) => Math.max(D, MID - (TO - y) / KO), wing = (u) => WT - Math.abs(u - WM) * KW;
function back(m) {
  const f = M, some = m.level > 0.5, fine = m.level > 1, near = m.level > 2, g = f.back(0, 0), e = [W0 - 0.16, W1 + 0.16], paint = { stone: { ...PAINTED_RUBBLE, high: [0.07, 0.17], long: [0.09, 0.3], swell: 0.022, rag: 0.06 } };
  const up = sash(6.98, 8.02, 19.3, 20.28, { grid: [3, 2], deep: 0.12 }), low = sash(7.0, 8.0, 17.0, 18.05, { grid: [3, 2], deep: 0.12 });
  wallRear(m, f, { u0: W0, u1: W1, o: WE, y0: FOOT, top: [[W0, wing(W0) - 0.05], [WM, WT - 0.05], [W1, wing(W1) - 0.05]], holes: [up, low], ...paint, seed: 21 });
  wallFlank(m, f, W0, -1, { o0: WE, o1: D, y0: FOOT, top: wing(W0) - 0.05, holes: some ? [sash(-8.78, -8.24, 19.25, 19.95, { deep: 0.1 })] : [], ...paint, seed: 23 }); wallFlank(m, f, W1, 1, { o0: WE, o1: D, y0: FOOT, top: wing(W1) - 0.05, ...paint, seed: 25 });
  // the smooth band round its window, and the sill
  if (some) { const b = (a, c, y0, y1, k = 0.03) => box(m, g, -c, -a, -WE, -WE + k, y0, y1, WALL); b(6.87, 6.98, 19.16, 20.39); b(8.02, 8.16, 19.16, 20.39); b(6.98, 8.02, 20.28, 20.39); b(6.84, 8.19, 19.01, 19.18, 0.07); }
  // two slopes that die into the back of the house
  for (const [k, u1, flip, seed] of [[R, e[0], -1, 31], [Q, e[1], 1, 33]]) { const top = [flip * WM, WT], foot = [flip * u1, wing(u1)], run = Math.hypot(top[0] - foot[0], top[1] - foot[1]), y = (v) => WT - ((WT - foot[1]) * v) / run, meets = (v) => VALLEY(y(v) + 0.03); slateSlope(m, k, { top, foot, left: flip < 0 ? () => WE - 0.19 : (v) => -meets(v), right: flip < 0 ? meets : () => -WE + 0.19, knees: [((WT - old(D)) / (WT - foot[1])) * run], gold: crust(run * 1.3, seed), kind: { ...WING, thick: 0.02 }, wide: 0.27, gauge: 0.2, seed, eave: BLACK, lip: 0.14 }); }
  if (some) for (const u of e) { bargeBoard(m, f, [WM, WE - 0.18, WT + 0.01], [u, WE - 0.18, wing(u) + 0.01], [0, -1], BLACK, 0.07); bargeBoard(m, f, [WM, WE - 0.165, WT - 0.05], [u, WE - 0.165, wing(u) - 0.05], [0, -1], of('boards', 0xbdb391), 0.19); }
  if (near) for (const u of e) for (let i = 0; i < 26; i++) { const t = (i + 0.5) / 26, c = (k) => Math.abs(Math.sin(i * 12.9 + k * 78.2 + u) * 43758.5) % 1, a = WM + (u - WM) * t, y = wing(a) - 0.08 - 0.13 * c(1), w = 0.05 + 0.08 * c(2), d = Math.sign(u - WM) * KW; m.flat(f, [[a - w, WE - 0.168, y + d * w], [a + w, WE - 0.168, y - d * w], [a + w * 0.7, WE - 0.168, y - d * w * 0.7 - 0.05 * c(3)], [a - w * 0.8, WE - 0.168, y + d * w * 0.8 - 0.06]], [0, -1, 0], of('concrete', [0xc4a94a, 0xa3a67c, 0x8d8570, 0xd6d0bd][i % 4])); } // yellow and grey lichen on them
  if (fine) ridge(m, R, WE - 0.19, MID - (TO - WT) / KO + 0.1, -WM, WT + 0.06, KW, of('concrete', 0x77706b), { r: 0.1, long: 0.42 }); if (fine) for (const u of e) { const a = f.at(u, D, wing(u) + 0.06), b = f.at(WM, MID - (TO - WT) / KO, WT + 0.05), q = [u > WM ? u - 0.75 : u + 0.75]; m.mesh.bar(f.at(q[0], VALLEY(wing(q[0])), wing(q[0]) + 0.05), b, 0.05, LEAD, 4); }
  const ST = { tones: hexes([0x7c7164, 0x887c6c, 0x6e655a]), pale: 0.25, moss: 0.05, far: of('concrete', 0x8a8070) }; oldStack(m, f, [WM - 0.3, WM + 0.3, -5.6, -5.0, 21.9, 23.02], { ...ST, seed: 11, courses: [0.35, 0.7] }); oldStack(m, f, [WM - 0.35, WM + 0.35, -5.65, -4.95, 23.0, 23.13], { ...ST, seed: 12, courses: [] });
  const TIN = of('concrete', 0x8d979b); pot(m, f, WM, -5.3, [[0.13, 23.1], [0.12, 23.14], [0.12, 23.27], [0.17, 23.3], [0.17, 23.34], [0.1, 23.36], [0.1, 23.42], [0.16, 23.45], [0.15, 23.5], [0.001, 23.53]], TIN);
  if (fine) bentPipe(m, f, [[W0 - 0.1, WE - 0.13, 20.0], [W0 + 0.1, WE - 0.13, 19.92], [5.43, WE - 0.07, 19.68], [5.43, WE - 0.07, 15.4]], BLACK, 0.04);
  leans(m);
}
function leans(m) {
  const f = M, some = m.level > 0.5, near = m.level > 2, LO = 3.7, slates = { kind: { ...WING, thick: 0.02 }, wide: 0.27, gauge: 0.2, lip: 0.12 };
  // south-east: in the corner between wing and house
  const se = (u) => 19.1 - (W0 - u) * 0.58; wallFlank(m, f, LO, -1, { o0: WE, o1: D, y0: FOOT, top: se(LO) - 0.05, look: WALL }); const light = { ...sash(4.1, 4.55, 17.3, 17.85, { deep: 0.1, grid: [2, 1] }) }; wallRear(m, f, { u0: LO, u1: W0, o: WE, y0: FOOT, top: [[LO, se(LO) - 0.05], [W0, 19.05]], holes: some ? [light] : [], look: WALL });
  slateSlope(m, R, { top: [-W0, 19.1], foot: [-LO + 0.14, se(LO - 0.14)], left: () => WE - 0.13, right: () => D, gold: crust(1.7, 41), seed: 41, eave: BLACK, ...slates }); if (some) bargeBoard(m, f, [W0, WE - 0.13, 19.11], [LO - 0.14, WE - 0.13, se(LO - 0.14) + 0.01], [0, -1], BLACK, 0.15);
  // north-west: a longer one under the wing's eave, its far wall of dark rubble, one end white under an orange-brown board
  const A = W1, Z = 14.5, E = -10.4, nw = (u) => 19.95 - (u - A) * 0.413, DARK = { ...GREY_RUBBLE, tones: hexes([0x5f584e, 0x6b6357, 0x554f47, 0x776e60, 0x665a4d]), look: of('rubble', 0x625a50), mortar: of('concrete', 0x4c463e) };
  wallFlank(m, f, Z, 1, { o0: E, o1: D, y0: FOOT, top: nw(Z) - 0.05, stone: DARK, seed: 43 }); wallRear(m, f, { u0: A, u1: Z, o: E, y0: FOOT, top: [[A, nw(A) - 0.05], [Z, nw(Z) - 0.05]], look: WALL });
  slateSlope(m, Q, { top: [A, 19.95], foot: [Z + 0.2, nw(Z + 0.2)], left: () => -D, right: () => -E + 0.16, gold: crust(6, 45), seed: 45, eave: BLACK, ...slates, kind: { ...MAIN, thick: 0.02 }, wide: 0.3, gauge: 0.215 }); if (some) { bargeBoard(m, f, [A, E - 0.15, 19.96], [Z + 0.2, E - 0.15, nw(Z + 0.2) + 0.01], [0, -1], OAK, 0.24); bargeBoard(m, f, [A + 0.01, E, 20.03], [A + 0.01, D, 20.03], [1, 0], BROWN, 0.1); }
  // and a little gable before that
  const a = 10.5, b = 12.25, c = (a + b) / 2, P = WE - 0.3, pr = (u) => 18.72 - Math.abs(u - c) * 0.75; wallRear(m, f, { u0: a, u1: b, o: P, y0: FOOT, top: [[a, pr(a) - 0.05], [c, 18.67], [b, pr(b) - 0.05]], look: WALL }); for (const [u, w] of [[a, -1], [b, 1]]) wallFlank(m, f, u, w, { o0: P, o1: E, y0: FOOT, top: pr(u) - 0.05, look: WALL });
  for (const [k, s, u] of [[R, -1, a - 0.14], [Q, 1, b + 0.14]]) { slateSlope(m, k, { top: [s * c, 18.72], foot: [s * u, pr(u)], left: s < 0 ? () => P - 0.14 : () => -E, right: s < 0 ? () => E : () => -P + 0.14, gold: crust(2, 47), seed: 47 + s, eave: BLACK, ...slates }); if (some) bargeBoard(m, f, [c, P - 0.13, 18.72], [u, P - 0.13, pr(u)], [0, -1], OAK, 0.16); } if (near) ridge(m, R, P - 0.14, E, -c, 18.77, 0.75, CAP, { r: 0.09, long: 0.4 });
}
// The glass lean-to on the south-east end.
function glass(m) { glazedLean(m, M.across(0, 0, -1), { u0: -6.3, u1: -2.2, out: 3.35, y0: FLOOR, dwarf: 0.55, top: 19.15, low: 18.0, wall: WALL, foot: FOOT }); }

// Two low sheds off the newer end, of which P1088 shows the slates and the crusted clay along their ridges.
function sheds(m) {
  for (const [u0, u1, mid, half, top, k, seed] of [[20.1, 24.0, 1.2, 1.9, 17.85, 0.6, 51], [20.9, 24.0, -2.6, 1.5, 17.15, 0.5, 53]]) {
    const y = (o) => top - Math.abs(o - mid) * k, e = half + 0.15, look = of('render', 0xb9b3a6); wallFace(m, M, { u0, u1, o: mid + half, y0: FOOT, top: [[u0, y(mid + half) - 0.05], [u1, y(mid + half) - 0.05]], look }); wallRear(m, M, { u0, u1, o: mid - half, y0: FOOT, top: [[u0, y(mid + half) - 0.05], [u1, y(mid + half) - 0.05]], look }); for (const [u, w] of [[u0, -1], [u1, 1]]) wallFlank(m, M, u, w, { o0: mid - half, o1: mid + half, y0: FOOT, top: [[mid - half, y(mid + half) - 0.05], [mid, top - 0.05], [mid + half, y(mid + half) - 0.05]], look });
    for (const s of [1, -1]) slatePitch(m, M, { u0: u0 - 0.12, u1: u1 + 0.12, top: [mid, top], foot: [mid + s * e, y(mid + e)], kind: { thick: 0.02, slate: [0x74808a, 0x6a757e, 0x808b93], growth: [0x8d9088, 0x77776c] }, grown: lichen({ ridge: 0.3, all: 0.12, seed }), seed, trough: false, high: 0.1, fascia: BLACK }); ridge(m, M, u0 - 0.1, u1 + 0.1, mid, top + 0.07, k, seed === 51 ? of('concrete', 0xb07a5a) : CAP, { r: 0.1, long: 0.4 });
  }
}

// ---- The garden
// P1088's trees: the two old trunks under ivy at the left, the thin pine gone bare with ivy half way up it, the sycamore at the right; P1670's: the sycamore in full leaf beside the lean-to, a bigger one at the left.
function trees(m) {
  const f = M, T = TREES, near = m.level > 2;
  oldTree(m, f, { stems: T.ivied, seed: 2, bark: 0x5d5345, twigs: 2, reach: 0.9, from: 0.62, leaves: 9, leaf: 0.09, bare: 0.3, every: 0.8, rough: 0.14, ivy: [{ thick: 0.16, many: 620 }, { on: 1, to: 0.5, thick: 0.12, many: 330 }, { on: 2, to: 0.42, thick: 0.14, many: 480 }, { on: 2, from: 0.42, to: 0.75, thick: 0.08, many: 90 }, { on: 4, to: 0.7, thick: 0.18, many: 620 }] });
  oldTree(m, f, { stems: T.pine, seed: 5, stumps: [1], bark: 0x564d43, twig: 0x85796b, twigs: 2, reach: 0.5, every: 0.42, from: 0.2, up: 0.05, leaves: 1, leaf: 0.05, bare: 0.9, ivy: [{ from: 0.1, to: 0.5, thick: 0.1, many: 900, size: 0.06 }, { on: 2, to: 0.9, thick: 0.05, many: 420, size: 0.055 }] });
  if (near) { const [u, o, y] = T.pine[7].at(-1); for (const [a, b, c, s] of [[0, 0, 0.05, 0.24], [0.22, 0.05, 0.1, 0.2], [-0.2, 0, 0.0, 0.2], [0.42, 0, 0.06, 0.16]]) for (let i = 0; i < 200; i++) { const q = (k) => Math.abs(Math.sin(i * 12.9 + k * 78.2 + a * 31) * 43758.5) % 1 - 0.5, p = f.at(u - a * 0.8 + q(1) * s * 1.9, o + b + q(2) * s * 1.9, y + c + q(3) * s), d = [q(4) * 0.1, 0.05 + 0.05 * q(5), q(6) * 0.1]; m.mesh.blade([p, [p[0] + 0.007, p[1], p[2] + 0.007], [p[0] + d[0], p[1] + d[1], p[2] + d[2]]], [q(7), 1, q(8)], NEEDLES[i % 3]); } } // the one green bough it has left
  oldTree(m, f, { stems: T.sycamore, seed: 9, bark: 0x5b5044, twig: 0x8f8676, twigs: 3, reach: 0.72, from: 0.2, every: 0.38, up: 0.05, leaves: 3, leaf: 0.045, bare: 0.55, rough: 0.08 });
  oldTree(m, f, { stems: T.late, seed: 12, bark: 0x443c32, leaf: 0.085, looks: SHADED, twigs: 2, reach: 0.4, from: 0.3, every: 0.3, up: 0, leaves: 22, bare: 0.2, rough: 0.08 });
  oldTree(m, f, { stems: T.great, seed: 15, bark: 0x443c32, leaf: 0.095, looks: SHADED, twigs: 2, reach: 0.6, from: 0.1, every: 0.3, up: 0, leaves: 44, rough: 0.08 });
}
const SHADED = [0x4d6a28, 0x5d7a30, 0x3d561f, 0x738c3c, 0x34481b].map((c) => of('render', c));
const NEEDLES = [0x2c4a22, 0x3a5a2b, 0x223c1c].map((c) => of('render', c));
const ALEXANDERS = [0x6f8a2c, 0x86a03a, 0x587224, 0x9aae48, 0x4b6522, 0x7c8f35].map((c) => of('render', c));
// How far a place is from the path P1088 was taken on
const fromPath = (x, z) => { const [a, b, c, d] = [-1920.4, 1805.6, -1941.3, 1779], t = Math.max(0, Math.min(1, ((x - a) * (c - a) + (z - b) * (d - b)) / ((c - a) ** 2 + (d - b) ** 2))); return Math.hypot(x - a - t * (c - a), z - b - t * (d - b)); };
// Round the lawn, as P1670 has it: the low bank under ivy before the house, shrubs across its far end and where the photograph was taken. [u, o, foot, across from the middle, height, leafy]
const IVIED = [0x2f4a1f, 0x3d5a28, 0x27401a, 0x4d6a30].map((c) => of('render', c));
const LAWN_EDGE = [[21.4, -7.7, 15.75, 0.8, 0.75], [20.3, -8.2, 15.7, 0.85, 1.05], [19.1, -8.9, 15.7, 0.9, 1.15], [17.9, -9.5, 15.7, 0.85, 1.0], [16.8, -10.2, 15.7, 0.85, 1.05], [15.7, -10.9, 15.7, 0.8, 0.9], [20.2, -5.4, 15.5, 1.1, 1.7, 1], [22.0, -5.6, 15.5, 1.25, 1.9, 1], [23.9, -5.3, 15.5, 1.2, 1.75, 1], [25.4, -3.9, 15.5, 1.1, 1.6, 1], [30.9, -24.8, 18.2, 0.75, 1.1, 1], [30.9, -23.5, 18.1, 0.7, 1.25, 1], [30.9, -22.3, 17.9, 0.8, 1.2, 1]];
function undergrowth(m) { thicket(m, { ...UNDERGROWTH, bush: ALEXANDERS, deep: 1.3, leaves: 1050, wild: () => -0.18, few: (x, z) => (fromPath(x, z) < 7 ? 1 : 0.2) }); if (m.level > 0.5) for (const [i, [x, z, y, r, h, pale]] of SHRUBS.entries()) leafMound(m, [x, z, y], r, h, { looks: pale ? ALEXANDERS : undefined, many: fromPath(x, z) < 7 ? 2600 : 1300, seed: i + 1 }); for (const [i, [u, o, y, r, h, k]] of LAWN_EDGE.entries()) leafMound(m, [...M.at(u, o, 0).filter((_, j) => j !== 1), y], r, h, { looks: k ? SHADED : IVIED, many: u > 30 ? 2000 : 1700, seed: i + 21 });
  if (m.level > 1) boulderLine(m, M, [[27.0, -19.0], [26.1, -19.2, 17.9], [25.5, -19.4, 17.75], [24.9, -19.3, 17.85]], 17.35, 17.75, { looks: [0x5d564b, 0x6b6357, 0x4f493f].map((c) => of('concrete', c)) }); // loose stones at the lawn's edge (P1670)
  if (m.level > 1) for (const [u, o, y, s, high] of YOUNG) echiumRosette(m, M, u, o, y, s, { high, seed: u * 7 }); }

export const AGNES_PARSONAGE = { 234332616: built(house, back, glass, sheds, trees, undergrowth, (m) => grow(m, 'agnesparsonage')) };
