// The boat sheds at Porthloo, St Mary's (OpenStreetMap 233102501, one outline for all of them), and what lies on the sandy yard before them, as P1699 has it from the coast path in a dry summer. Solved with the laser survey to 0.6 pixels and 2 cm.
// Four roofs: A, the black one at the right; B, the tall silver one with the sliding door; the lean-to between them; and a lower one at B's left. P443 (from across the bay, 2012 or later) has A's far side and roof: tan sheets with pale ones let in.
// Judged: every back; B's roof, taken as A's sheets but greyer (it can't be seen from below); the low flat part behind, which only the survey has; the colours of the small green boat where a parked car hides it. Left out: that car, a
// Land Rover, for it only happened to be there; the small word on the board by the orange buoy, which can't be read for certain (its arrow is there).
// u runs along the fronts from the left as seen from the yard, o out to the east; heights are above mean sea level.
import { Frame } from '../parts.js';
import { timber } from '../kit.js';
import { built, gloss, of, outward } from '../kit/basics.js';
import { cappedPole, lifebuoy, paintedArrow, pipeRun, wire } from '../kit/fittings.js';
import { leaningBoard } from '../kit/furniture.js';
import { lettering } from '../kit/lettering.js';
import { grow } from '../kit/planting.js';
import { rimBuoy, trailerBoat } from '../kit/quayside.js';
import { bargeLine, oldSheets, outSlope } from '../kit/roofs.js';
import { lappedBoards, levelBoards, uprightBoards } from '../kit/walls.js';
import { strapLeaf } from '../kit/windows.js';
import { sward } from '../thicket.js';

const A = new Frame(873.4, -1198.82, 0.2, -0.9798), B = new Frame(869.907, -1184.177, 0.20676, -0.97839), FOOT = 3.9;
const SILVER = [0x9d968b, 0x8f887d, 0xa9a297, 0x857e74, 0xb1aa9e, 0x968f84], PALE = [0xa9a79c, 0x97958a, 0xb7b5aa, 0x8a887d, 0xc0beb3], BLACKENED = [0x2f2a27, 0x28231f, 0x37312d, 0x231f1c, 0x3d3631], SEAWARD = [0x6f7a80, 0x667177, 0x788389, 0x5f696f];
const WHITE = gloss(0xdcdcd6), RUST = of('boards', 0x5a2c22), RAIL = of('boards', 0x3a332d), TAN = [0x7d6a56, 0x756353, 0x877359, 0x6f5e4f, 0x806a4e], GREYED = [0x817467, 0x776b60, 0x8b7d6e, 0x6e6359], CLEAR = 0xc9cdc4, ROUGHCAST = of('render', 0x94897a), BLOCKWORK = of('render', 0x8d7c68), DARK = of('render', 0x15130f), INK = gloss(0x17181a, 'black');
const line = (...p) => p, WAVES = { pitch: 0.146, deep: 0.05 };
// One slope of sheets from its ridge at u, y to its eave at e, v, between `back` and `front`, in two rows; `lights`: how far along it, 0 to 1, a pale sheet is let in.
const sheets = (m, f, [u, y], [e, v], back, front, tones, seed, lights = []) => outSlope(f, u, Math.sign(e - u), { o0: back, o1: front, y, half: Math.abs(e - u), drop: y - v }, (g, a, b, top, foot) => {
  const n = Math.round((b - a) / 1.02), mid = [foot[0] * 0.52, y + (v - y) * 0.52]; oldSheets(m, g, { u0: a, u1: b, rows: [top, mid, foot], wide: 1.02, tones, slips: Object.fromEntries(lights.map((t) => [`0,${Math.floor(t * n)}`, [0, 0, CLEAR]])), seed }, WAVES);
});

// ---- A: black boards over two rendered piers and a pair of doors
function blackShed(m) {
  const fine = m.level > 1, near = m.level > 2, W = 6.47, R = [3.19, 9.04], L = [-0.16, 7.6], E = [W + 0.18, 7.62], BACK = -18.3, top = line([0, 7.62], [R[0], R[1] - 0.07], [W, 7.62]), HEAD = 7.4;
  sheets(m, A, R, L, BACK - 0.1, 0.14, TAN, 3, [0.2, 0.42, 0.64, 0.86]); sheets(m, A, R, E, BACK - 0.1, 0.14, TAN, 8, [0.14, 0.36, 0.58, 0.8]);
  if (fine) { m.mesh.bar(A.at(R[0], 0.16, R[1] + 0.03), A.at(R[0], BACK - 0.1, R[1] + 0.03), 0.1, of('sheet', 0x5f5348), near ? 8 : 5); m.box(A, R[0] - 0.22, R[0] + 0.22, 0.02, 0.18, R[1] - 0.06, R[1] + 0.05, of('boards', 0x3a332d), { under: true }); }
  levelBoards(m, A, { u0: 0, u1: W, o: 0.03, y0: HEAD, y1: 9.0, top, look: of('boards', 0x3a342f), high: 0.16, vary: 0.34, seed: 5 }); bargeLine(m, A, [[L[0], L[1] - 0.02], [R[0], R[1] - 0.02], [E[0], E[1] - 0.02]], 0.14, 0.13, of('boards', 0x4d453d));
  // the piers: rough grey render, flaking white low down with what somebody once sprayed there
  for (const [a, b, n] of [[0, 1.0, 1], [5.55, W, 2]]) { m.wall(A, { u0: a, u1: b, o: 0.0, y0: FOOT, top: line([a, HEAD], [b, HEAD]), look: ROUGHCAST }); if (fine) m.flat(A, line([a + 0.03, 0.006, 4.4], [b - 0.04, 0.006, 4.4], [b - 0.06, 0.006, n > 1 ? 5.95 : 5.6], [(a + b) / 2, 0.006, n > 1 ? 6.05 : 5.9], [a + 0.05, 0.006, 5.75]), [0, 1, 0], of('render', n > 1 ? 0xb7b1a8 : 0xaca295)); }
  if (near) { const daub = (u, y, w, h, hex, lean = 0) => m.flat(A, [[u, 0.01, y], [u + w, 0.01, y + lean], [u + w, 0.01, y + h + lean], [u, 0.01, y + h]], [0, 1, 0], of('render', hex)); for (const q of [[0.12, 5.05, 0.1, 0.62, 0xa8564c], [0.3, 5.2, 0.09, 0.5, 0xa8564c], [0.22, 5.3, 0.3, 0.09, 0xb0685c], [0.55, 5.1, 0.09, 0.55, 0xa04e46], [0.6, 5.45, 0.28, 0.1, 0xb0685c], [0.78, 5.15, 0.09, 0.4, 0xa8564c], [0.15, 4.85, 0.6, 0.07, 0xb9837a], [5.7, 5.2, 0.45, 0.1, 0xb9918c, 0.12], [5.75, 5.5, 0.5, 0.08, 0x8f9db0, -0.1], [6.0, 4.9, 0.3, 0.3, 0x9fb0bb], [5.72, 4.75, 0.25, 0.3, 0xb7938f]]) daub(...q); }
  // the doors, hung on long straps gone the colour of rust
  const iron = of('boards', 0x6b3327), low = 4.36, leaf = { tones: BLACKENED, wide: 0.13, straps: [0.05, 0.49, 0.92], strap: 1.45, iron }; m.wall(A, { u0: 1, u1: 5.55, o: -0.05, y0: FOOT, top: line([1, HEAD], [5.55, HEAD]), look: DARK }); strapLeaf(m, A, 1.0, 0, 2.14, low, HEAD - 0.03, { ...leaf, seed: 3 }); strapLeaf(m, A, 5.54, 0, 2.38, low, HEAD - 0.03, { ...leaf, dir: -1, seed: 9 });
  if (fine) { m.box(A, 2.5, 3.12, 0.02, 0.06, 5.69, 5.75, of('boards', 0x8d8378), { under: true }); m.box(A, 5.05, 5.24, 0.015, 0.025, 5.1, 5.45, gloss(0xc9c8c2), { under: true }); if (near) m.box(A, 5.09, 5.2, 0.025, 0.029, 5.22, 5.34, gloss(0x8a3a34), { under: true }); }
  // its sides, the left one black too, the one towards the bay gone blue-grey, and the back
  const left = outward(A, 0, -1), right = outward(A, W, 1); for (const [{ g, s }, tones, look, n] of [[left, BLACKENED, 0x332d29, 1], [right, SEAWARD, 0x6b767c, 2]]) { const a = Math.min(0, s * BACK), b = Math.max(0, s * BACK); uprightBoards(m, g, { u0: a, u1: b, y0: FOOT, top: line([a, 7.58], [b, 7.58]), tones, look: timber(g, look, 'y'), wide: 0.17, seed: 20 + n }); if (fine) m.box(g, a, b, 0, 0.1, 7.44, 7.56, of('boards', 0x3a332d), { under: true }); }
  const K = A.back(0, BACK); uprightBoards(m, K, { u0: -W, u1: 0, y0: FOOT, top: line([-W, 7.62], [-R[0], R[1] - 0.07], [0, 7.62]), tones: SEAWARD, look: timber(K, 0x6b767c, 'y'), wide: 0.17, seed: 31 });
  if (m.level > 0.5) { // the steel post at its corner and the rails beyond it
    const STEEL = of('sheet', 0x6e7784); m.box(A, 6.66, 6.86, -0.1, 0.1, FOOT, 7.82, STEEL, { back: true }); for (const y of [5.0, 5.55]) m.box(A, 6.86, 9.6, -0.03, 0.03, y, y + 0.14, of('boards', 0x5a564f), { under: true, back: true }); m.box(A, 9.5, 9.64, -0.07, 0.07, FOOT, 5.8, of('boards', 0x5a564f), { back: true });
  }
}

// ---- B: silver boards, a door that slides on a rail right across it; the lean-to towards A, and the lower roof at its left
function silverShed(m) {
  const fine = m.level > 1, near = m.level > 2, W = 7.71, R = [3.7, 9.63], BACK = -18.3, L = [-0.14, 8.84], E = [W + 0.14, 8.92], top = line([0, 8.82], [R[0], R[1] - 0.07], [W, 8.9]), g0 = { tones: SILVER, look: timber(B, 0x989186, 'y'), wide: 0.15 };
  sheets(m, B, R, L, BACK - 0.1, 0.12, GREYED, 13, [0.3, 0.7]); sheets(m, B, R, E, BACK - 0.1, 0.12, GREYED, 18, [0.3, 0.7]); if (fine) m.mesh.bar(B.at(R[0], 0.14, R[1] + 0.03), B.at(R[0], BACK - 0.1, R[1] + 0.03), 0.1, of('sheet', 0x6d645b), near ? 8 : 5);
  lappedBoards(m, B, { u0: 0, u1: W, y0: FOOT, top, tones: SILVER, look: timber(B, 0x989186, 'y'), wide: 0.16, out: 0.02, seed: 4 }); bargeLine(m, B, [[L[0], L[1]], [R[0], R[1]], [E[0], E[1]]], 0.13, 0.12, of('boards', 0xa39c90)); if (fine) bargeLine(m, B, [[L[0], L[1] - 0.12], [R[0], R[1] - 0.12], [E[0], E[1] - 0.12]], 0.05, 0.05, RAIL);
  // the sliding door: paler boards a hand's breadth out, in a dark frame, under its rail
  const D = [0.9, 6.75, 8.42]; uprightBoards(m, B, { u0: D[0], u1: D[1], o: 0.09, y0: 4.55, top: line([D[0], D[2]], [D[1], D[2]]), tones: [0xa39b8c, 0x968e80, 0xb0a899, 0x8c8477, 0x9f9584], look: timber(B, 0x9e9687, 'y'), wide: 0.17, seed: 9 });
  m.box(B, 0.68, 6.88, 0.02, 0.17, D[2], 8.52, RAIL, { under: true }); if (fine) { for (const u of [D[0], D[1]]) m.box(B, u - 0.05, u + 0.05, 0.02, 0.13, 4.5, D[2], RAIL, { under: true }); m.box(B, D[0], D[1], 0.02, 0.15, 4.42, 4.56, RAIL, { under: true }); for (const u of [1.0, 6.68]) m.box(B, u - 0.04, u + 0.1, 0.1, 0.18, 7.95, 8.08, INK, { under: true }); }
  lifebuoy(m, B, 3.72, 0.03, 9.0, 0.37); if (fine) { m.box(B, 4.24, 4.36, 0.02, 0.16, 8.6, 8.7, INK, { under: true }); m.box(B, 5.36, 5.7, 0.03, 0.045, 8.64, 8.76, gloss(0xe2cf3c), { under: true }); }
  for (const [u, way, eave, n] of [[0, -1, 8.84, 1], [W, 1, 8.9, 2]]) { const { g, s } = outward(B, u, way), a = Math.min(0, s * BACK), b = Math.max(0, s * BACK); uprightBoards(m, g, { u0: a, u1: b, y0: FOOT, top: line([a, eave], [b, eave]), ...g0, look: timber(g, 0x8d867b, 'y'), seed: 40 + n }); if (fine && way > 0) m.box(g, Math.min(s * -2.3, s * -1.8), Math.max(s * -2.3, s * -1.8), 0, 0.18, 6.1, 6.85, WHITE, { under: true }); }
  const K = B.back(0, BACK); uprightBoards(m, K, { u0: -W, u1: 0, y0: FOOT, top: line([-W, 8.9], [-R[0], R[1] - 0.07], [0, 8.82]), ...g0, look: timber(K, 0x8d867b, 'y'), seed: 47 });
  // the lean-to: one slope from B's side down to A's; boards gone white over a rail, blockwork under it, and its white doors
  const F = -3.18, Q = (u) => 8.84 - ((u - W) * 1.11) / 6.49, Z = 14.2; sheets(m, B, [W, Q(W)], [Z + 0.14, Q(Z + 0.14)], -18.2, F + 0.14, GREYED, 23, [0.35, 0.75]); bargeLine(m, B, [[W, Q(W) - 0.02], [Z + 0.14, Q(Z + 0.14) - 0.02]], F + 0.13, 0.12, of('boards', 0x8f887a));
  uprightBoards(m, B, { u0: W, u1: Z, o: F + 0.03, y0: 7.1, top: line([W, Q(W) - 0.07], [Z, Q(Z) - 0.07]), tones: PALE, look: timber(B, 0xa5a398, 'y'), wide: 0.19, seed: 6 }); m.wall(B, { u0: W, u1: Z, o: F, y0: FOOT, top: line([W, 7.12], [Z, 7.12]), look: BLOCKWORK }); m.box(B, W, 13.0, F, F + 0.09, 7.11, 7.23, of('boards', 0xbdbbb2), { under: true });
  for (const [a, b] of [[9.85, 11.1], [11.1, 12.1], [12.1, 13.0]]) if (fine) { m.box(B, a + 0.008, b - 0.008, F, F + 0.07, 4.6, 7.1, of('render', [0xd3d3cc, 0xcbcbc4, 0xd8d8d2][Math.round(a) % 3]), { under: true }); } if (!fine) m.box(B, 9.85, 13.0, F, F + 0.07, 4.6, 7.1, of('render', 0xd0d0c9), { under: true });
  if (fine) { m.box(B, 11.55, 12.0, F + 0.07, F + 0.09, 5.95, 6.0, of('boards', 0x7d776d), { under: true }); m.box(B, 13.05, 13.5, F, F + 0.05, 6.0, 6.62, WHITE, { under: true }); uprightBoards(m, B, { u0: 13.52, u1: Z, o: F + 0.01, y0: 4.6, top: line([13.52, 6.6], [Z, 6.6]), tones: PALE, wide: 0.16, seed: 7 }); }
  // the lower roof at the left, set back: silver boards, and an orange door in the corner that an older view from the air shows (P948, 2013)
  const H = -4.3, V = (u) => 8.36 + u * 0.2, N = -3.85; sheets(m, B, [0, V(0)], [N - 0.14, V(N - 0.14)], -17.6, H + 0.12, GREYED, 33, [0.5]); uprightBoards(m, B, { u0: N, u1: 0, o: H, y0: FOOT, top: line([N, V(N) - 0.07], [0, V(0) - 0.07]), ...g0, seed: 51 }); bargeLine(m, B, [[N - 0.14, V(N - 0.14)], [0, V(0)]], H + 0.11, 0.12, of('boards', 0xb0aa9e)); if (fine) m.box(B, -2.9, -0.5, H, H + 0.06, 6.72, 6.82, RAIL, { under: true });
  { const { g, s } = outward(B, N, -1), a = Math.min(s * H, s * -17.5), b = Math.max(s * H, s * -17.5); uprightBoards(m, g, { u0: a, u1: b, y0: FOOT, top: line([a, V(N) - 0.05], [b, V(N) - 0.05]), ...g0, look: timber(g, 0x8d867b, 'y'), seed: 53 }); uprightBoards(m, K, { u0: 0, u1: -N, o: 17.5 + BACK, y0: FOOT, top: line([0, V(0) - 0.07], [-N, V(N) - 0.07]), ...g0, seed: 54 }); }
  uprightBoards(m, K, { u0: -Z, u1: -W, o: 18.1 + BACK, y0: FOOT, top: line([-Z, Q(Z) - 0.07], [-W, Q(W) - 0.07]), ...g0, seed: 55 });
  // behind the lean-to, low and flat
  const felt = of('concrete', 0x77766f), box = [8.6, 14.0, -24.5, -18.1]; m.box(B, box[0], box[1], box[2], box[3], FOOT, 7.15, of('render', 0x9a958a), { back: true }); m.box(B, box[0] - 0.1, box[1] + 0.1, box[2] - 0.1, box[3], 7.1, 7.27, felt, { back: true, under: true });
}

// ---- the yard
const SHEET = of('render', 0xb9bab6), TARP = of('render', 0x24468c);
function yard(m) {
  const fine = m.level > 1;
  cappedPole(m, B, 7.75, 3.2, 4.48, 9.9); if (fine) { for (const y of [7.55, 7.95, 8.3]) m.mesh.bar(B.at(7.75, 3.2, y), B.at(7.75, 3.2, y + 0.12), 0.16, WHITE, 8); m.box(B, 7.68, 7.82, 3.33, 3.345, 5.95, 6.2, gloss(0xe2c52c), { under: true }); wire(m, B, [[7.9, 3.1, 9.7], [8.05, 1.5, 9.1], [7.95, 0.1, 8.85]], INK, 0.012); { const a = B.at(7.75, 3.2, 9.4), b = A.at(3.19, 0.1, 9.1); for (let i = 0; i < 10; i++) { const P = (t) => a.map((v, k) => v + (b[k] - v) * t - (k === 1 ? 0.9 * t * (1 - t) : 0)); m.mesh.bar(P(i / 10), P((i + 1) / 10), 0.008, INK, 3); } } pipeRun(m, B, [[7.6, 3.28, 4.5], [7.6, 3.28, 9.3]], of('concrete', 0x7d7f80), 0.03); }
  // the cabin boat under her sheet, stern to the yard, her outboard in its blue cover, on a red trailer; the open turquoise boat under a blue one
  trailerBoat(m, [877.2, -1189.95, 4.47], [873.4, -1187.4, 4.5], { beam: 2.0, high: 1.1, keel: 0.75, hull: [0x3b2a28, 0x5a2d2a, 0xd9d9d3, 0xd9d9d3, 0xd9d9d3], cover: { look: SHEET, sheet: [[0, 0.75], [0.1, 1.08], [0.55, 0.72], [0.85, 0.5], [1, 0.1]], drop: 1.05 }, engine: 0x23375f, trailer: gloss(0x8d2f26, 'red'), wheel: [0.5, 0.36], hub: gloss(0x8d2f26, 'red'), tail: true, seed: 2 });
  if (m.level > 0.5) rimBuoy(m, B, 7.5, 7.0, 4.95, { r: 0.24, w: 0.3, turn: 0.4, look: gloss(0xe0a51e), hole: 0.05 });
  trailerBoat(m, [878.57, -1191.68, 4.46], [882.75, -1193.84, 4.44], { beam: 1.75, high: 1.12, keel: 0.4, hull: [0xd9d7cd, 0xd9d7cd, 0xcfcdc3, 0x4fb3bf, 0x58bcc6, 0x4fb3bf, 0x58bcc6], cover: { look: TARP, drop: 0.4 }, wheel: [0.35, 0.28], seed: 5 });
  trailerBoat(m, [865.5, -1181.5, 4.6], [868.5, -1182.5, 4.56], { beam: 1.5, high: 0.75, keel: 0.35, hull: [0x24405a, 0x1f5f45, 0x1f5f45, 0x1f5f45, 0x1f5f45], vee: 0xe6e8e2, cover: null, wheel: [0.4, 0.26], seed: 8 });
  // the orange buoy by the track, a stick and a board with an arrow leaning on it
  rimBuoy(m, B, 12.99, 12.79, 4.31, { r: 0.4, w: 0.56, turn: -0.5 }); const S = new Frame(884.93, -1194.62, 0.79, 0.615).back(0, 0), T = new Frame(885.52, -1194.2, 0.5, -0.866);
  leaningBoard(m, T, { u0: -0.03, u1: 0.33, o: 0, y0: 4.32, y1: 4.9, lean: 0.2, look: of('render', 0xc9c8be), thick: 0.02 }, (g) => { paintedArrow(m, g, 0.02, 0.006, 4.5, 0.15, 0.16); m.box(g, 0.14, 0.28, 0.003, 0.006, 4.49, 4.51, INK, { under: true }); }); if (fine) { const p = S.at(0, 0, 4.3), q = S.at(-0.45, -0.1, 4.85); m.mesh.bar(p, [q[0], q[1], q[2]], 0.025, of('boards', 0x8a7d6a), 6); }
  // COASTAL PATH, painted by hand, two arrows: to the left, as the path goes
  const P = new Frame(888.52, -1187.15, -0.846, -0.532), y0 = 4.62; leaningBoard(m, P, { u0: 0, u1: 1.146, o: 0, y0, y1: y0 + 0.68, lean: 0.12, look: gloss(0xdededa), thick: 0.025, from: 2 }, (g) => {
    lettering(m, g, 'way coastal', { mid: 0.59, o: 0.006, y: y0 + 0.37, high: 0.25, wide: 1.02, look: INK }); lettering(m, g, 'way path', { mid: 0.85, o: 0.006, y: y0 + 0.07, high: 0.25, wide: 0.48, look: INK }); paintedArrow(m, g, 0.05, 0.006, y0 + 0.17, 0.17, 0.24); paintedArrow(m, g, 0.22, 0.006, y0 + 0.2, 0.33, 0.24, { notch: 0.45 }); });
  if (fine) { m.mesh.bar(P.at(-0.03, -0.1, y0 - 0.3), P.at(-0.02, -0.12, y0 + 0.62), 0.03, of('boards', 0x7d7263), 6); m.mesh.bar(P.at(0.02, -0.35, y0 - 0.2), P.at(-0.35, -0.8, y0 + 0.5), 0.05, of('boards', 0x8a8174), 6); }
  if (fine) { const floor = (u, o) => 4.47 - 0.004 * o; sward(m, B, { ring: [[8.2, 2.2], [9.6, 2.6], [12.6, 6.9], [13.4, 8.6], [12.0, 8.9], [9.3, 5.6], [7.4, 4.4]], floor, high: [0.06, 0.24], many: 160, fine: true, seed: 5 }); sward(m, B, { ring: [[4.4, 4.6], [6.0, 7.2], [7.4, 7.6], [6.4, 5.4], [5.0, 3.6]], floor, high: [0.05, 0.16], many: 120, fine: true, seed: 6 }); }
  grow(m, 'porthloosheds');
}

export const PORTHLOO_SHEDS = { 233102501: built(blackShed, silverShed, yard) };
