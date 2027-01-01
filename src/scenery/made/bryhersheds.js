// Two boarded sheds on the shore below Watch Hill, Bryher. Read from P135 (the hill behind them) and P149, P151 and P152 (from the water), the cameras solved together with Island Fish, the gig shed and the survey.
// S, the big shed over the beach (OpenStreetMap 232235951): an older roof and, a step lower at the sea end, a newer one over a gable of upright boards with a glazed blue door, a lean-to along its south side and an open one on the north.
// K, the low shed north of the gig shed (232236187): old asbestos sheets gone grey with gold lichen round their edges, the lower half of the roof open at its north-west end, and round it what P135 shows lying there.
// Judged: what the hedge and the shrink-wrapped boats hide of S's north and west walls; K's sea side, its dark gable and inside; what the wrapped boats are.
// u runs along each shed's front, o out of it: S from its west end, out to the south; K from its south-east end, out to the sea. Heights are above mean sea level.
import { boulder, timber } from '../kit.js';
import { Frame, lin } from '../parts.js';
import { built, edged, gloss, hexes, of, outward, turnedAt } from '../kit/basics.js';
import { lifebuoy, wallDish } from '../kit/fittings.js';
import { washingLine } from '../kit/furniture.js';
import { grow } from '../kit/planting.js';
import { boxTrailer, laidUpBoat } from '../kit/quayside.js';
import { oldSheets } from '../kit/roofs.js';
import { uprightBoards } from '../kit/walls.js';
import { casement } from '../kit/windows.js';
import { closeFence, heapedWall, roundBoulder } from '../kit/yardwalls.js';

const S = new Frame(-1825.545, -5260.375, 0.9811, -0.1933), K = new Frame(-1815.232, -5210.892, -0.5663, -0.8242), box = edged(0.01);
const DARKS = [0x605a58, 0x544f4d, 0x6a6462, 0x5b5553], SILVERS = [0x9a958e, 0x8a857f, 0xaaa59d, 0xa19585, 0x7f7a74], BROWN = of('boards', 0x5f5957), SILVERED = of('boards', 0x99938b), BLUE = gloss(0x4f86c4, 'blue'), NIGHT = of('render', 0x191817), EDGE = of('boards', 0x77736a), RED = gloss(0xb8342c, 'red'), LICHEN = of('concrete', 0xa98a42), PALE = gloss(0xb9bab6, 'grey');
const GREEN = [0x8b8a78, 0x858472, 0x919080, 0x7f7f6f], PINKISH = [0x9d948b, 0x978e85, 0xa39a92, 0x928a82], ASBESTOS = [0x8f8c81, 0x878479, 0x979488, 0x8b887a, 0x9a9688], WAVES = { pitch: 0.146, deep: 0.04 };
const line = (list) => { const p = list; return (o) => { for (let i = 1; i < p.length; i++) if (o <= p[i][0] + 1e-6) { const [a, y] = p[i - 1], [b, z] = p[i]; return y + ((z - y) * (o - a)) / (b - a); } return p.at(-1)[1]; }; };

// A boarded wall across a shed at u, under the roof line `over` ([o, y], from the back to the front), set back `deep` under it; holes in o
const across = (m, f, u, way, over, foot, how) => { const { g, s } = outward(f, u, way), top = over.map(([o, y]) => [s * o, y]).sort((p, q) => p[0] - q[0]), holes = (how.holes ?? []).map((h) => ({ ...h, u0: Math.min(s * h.u0, s * h.u1), u1: Math.max(s * h.u0, s * h.u1) })).sort((p, q) => p.u0 - q.u0); uprightBoards(m, g, { u0: top[0][0], u1: top.at(-1)[0], y0: foot, top, tones: DARKS, look: BROWN, wide: 0.19, ...how, holes }); return { g, s }; };
// The boards up a roof's edge at u, and the strip of cement or lichen along it
const verge = (m, f, u, way, over, look, deep = 0.2) => { const d = m.level < 1 ? 0.28 : deep; for (let i = 1; i < over.length; i++) { const [[a, p], [b, q]] = [over[i - 1], over[i]]; for (const w of [1, -1]) m.flat(f, [[u, a, p + 0.04], [u, b, q + 0.04], [u, b, q - d], [u, a, p - d]], [way * w, 0, 0], look); } };
const under = (m, f, u0, u1, [o0, y0], [o1, y1]) => m.flat(f, [[u0, o0, y0 - 0.05], [u1, o0, y0 - 0.05], [u1, o1, y1 - 0.05], [u0, o1, y1 - 0.05]], [0, 0, -1], NIGHT);

// What is left of an upright strip at o between foot and top, clear of `holes` ([o0, o1, y0, y1])
const gapsAt = (o, holes, foot, top) => { let from = foot; const out = []; for (const [a, b, y0, y1] of holes) if (o > a && o < b) { out.push([from, y0]); from = y1; } if (top > from) out.push([from, top]); return out; };
const win = (a, b, y0, y1, split = [0.5]) => casement(a, b, y0, y1, { split, grid: [1, 2] }, { paint: BLUE, frame: 0.09, deep: 0.05 });
function bigShed(m) {
  const FOOT = 4.9, MID = -6.96, N0 = -9.7, S0 = -4.17, some = m.level > 0.5, near = m.level > 2, NEW = [[-9.95, 7.93], [MID, 9.84], [-3.95, 8.1]], OLD = [[-9.95, 8.06], [MID, 10.07], [-3.85, 8.16]], roof = line(NEW), old = line(OLD), A = 8.41, B = 12.76, W = -4.17;
  const gable = [[N0, roof(N0) - 0.1], [MID, 9.74], [S0, roof(S0) - 0.1]], leaf = { u0: -8.38, u1: -6.5, y0: 5.15, y1: 7.27, style: null, sill: false, deep: 0.1 };
  // the sea gable, with its door, one leaf of it open, and a window; the lean-to's end beside it
  const { g, s } = across(m, S, B - 0.16, 1, gable, FOOT, { holes: some ? [leaf, win(-6.33, -5.5, 6.08, 7.26)] : [], seed: 3 });
  across(m, S, B - 0.3, 1, [[S0, 7.86], [-0.62, 6.97]], FOOT, { holes: some ? [win(-2.56, -1.68, 6.04, 6.98)] : [], seed: 7 });
  if (some) { const q = (o0, o1, y0, y1, d, look) => m.box(g, Math.min(s * o0, s * o1), Math.max(s * o0, s * o1), -0.1, d, y0, y1, look, { under: true }); m.flat(g, [[s * -8.38, -0.1, 5.15], [s * -6.5, -0.1, 5.15], [s * -6.5, -0.1, 7.27], [s * -8.38, -0.1, 7.27]], [0, 1, 0], NIGHT);
    q(-8.38, -8.28, 5.15, 7.27, 0.03, BLUE); q(-7.38, -7.3, 5.15, 7.27, 0.03, BLUE); q(-8.28, -7.38, 7.19, 7.27, 0.03, BLUE); q(-8.28, -7.38, 5.15, 6.1, 0.0, BLUE); q(-8.28, -7.38, 6.1, 6.2, 0.03, BLUE); if (m.level > 1) { m.window(g, -0.02, { u0: Math.min(s * -8.28, s * -7.38), u1: Math.max(s * -8.28, s * -7.38), y0: 6.18, y1: 7.2, style: { split: [0.333, 0.667], grid: [1, 3], curtains: false }, make: 'casement', look: BLUE, frame: 0.05, ajar: false }); } }
  if (m.level > 1) for (const [a, b, top] of [[N0, S0, line(gable)], [S0, -0.62, line([[S0, 7.86], [-0.62, 6.97]])]]) { const k = a === N0 ? B - 0.16 : B - 0.3, h = outward(S, k, 1).g; for (let o = a + 0.1; o < b - 0.03; o += 0.27) for (const [p, q] of gapsAt(o, a === N0 ? [[-8.4, -6.48, 5.1, 7.3], [-6.4, -5.43, 6.0, 7.32]] : [[-2.63, -1.6, 5.96, 7.04]], FOOT, top(o))) m.box(h, s * o - 0.028, s * o + 0.028, 0.01, 0.045, p, q, timber(h, 0x827a75, 'y', o)); } // cover strips over the joints
  // long walls
  const long = (o, way, u0, u1, y, how) => { const f = way > 0 ? S : S.back(0, 0), t = way > 0 ? [u0, u1] : [-u1, -u0]; uprightBoards(m, f, { u0: t[0], u1: t[1], o: way * o, y0: FOOT, top: [[t[0], y], [t[1], y]], tones: SILVERS, look: SILVERED, wide: 0.19, holes: [], ...how }); };
  long(-0.62, 1, 0.7, B - 0.3, 6.95, { seed: 11 }); long(S0, 1, W + 0.1, 0.7, 8.0, { seed: 13 }); long(S0, 1, 0.7, B - 0.16, 8.0, { seed: 14 }); long(N0, -1, W + 0.1, B - 0.16, 7.98, { seed: 15, tones: DARKS, look: BROWN });
  across(m, S, W + 0.1, -1, [[N0, old(N0) - 0.1], [MID, 9.97], [S0, old(S0) - 0.1]], FOOT, { tones: SILVERS, look: SILVERED, seed: 17, holes: some ? [win(-7.5, -6.4, 6.2, 7.2)] : [] }); across(m, S, 0.7, -1, [[S0, 7.86], [-0.62, 6.97]], FOOT, { tones: SILVERS, look: SILVERED, seed: 19 });
  // the lean-to on the north: boarded to the west, its sea end open, with a blue sheet over what is kept there
  long(-12.85, -1, W + 0.3, 8.6, 7.1, { seed: 21, tones: DARKS, look: BROWN }); across(m, S, W + 0.3, -1, [[-12.85, 7.1], [N0, 7.74]], FOOT, { seed: 23 }); if (m.level > 1) for (const o of [-12.8, -11.2]) m.box(S, B - 1.0, B - 0.84, o - 0.08, o + 0.08, FOOT, 7.05, timber(S, 0x6f675f, 'y'), { back: true });
  { m.box(S, 9.6, 11.0, -12.3, -11.0, 5, 5.95, gloss(0x2f5f9d, 'blue', 170), { back: true }); m.box(S, 8.62, 8.7, -12.8, N0, FOOT, 7.3, NIGHT, { back: true }); }
  // the roofs: the newer at the sea end, a hand lower than the old one; sheets with their ridges bedded in
  const far = (u0, u1, rows, tones, k) => oldSheets(m, S, { u0, u1, rows, tones, wide: 1.0, seed: k }, WAVES), mid2 = (a, b) => [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2];
  for (const i of [0, 2]) { far(A, B + 0.1, [NEW[1], NEW[i]], GREEN, 5 + i); far(W - 0.15, A, [OLD[1], mid2(OLD[1], OLD[i]), OLD[i]], PINKISH, 9 + i); under(m, S, A, B + 0.1, NEW[1], NEW[i]); under(m, S, W - 0.15, A, OLD[1], OLD[i]); }
  const LEAN = [[-4.1, 7.97], [-0.35, 7.0]], NORTH = [[-9.75, 7.72], [-13.05, 7.08]]; far(0.5, B + 0.02, LEAN, GREEN, 21); under(m, S, 0.5, B, ...LEAN); far(W - 0.1, B - 0.75, NORTH, GREEN, 25); under(m, S, W - 0.1, B - 0.75, ...NORTH);
  verge(m, S, B + 0.11, 1, NEW, EDGE, 0.22); verge(m, S, A + 0.02, 1, OLD, of('boards', 0xa49c8c), 0.24); verge(m, S, W - 0.16, -1, OLD, LICHEN, 0.12); verge(m, S, B + 0.03, 1, [LEAN[0], LEAN[1]], EDGE); verge(m, S, 0.49, -1, [LEAN[0], LEAN[1]], EDGE); verge(m, S, B - 0.74, 1, [NORTH[1], NORTH[0]], EDGE, 0.16); verge(m, S, W - 0.11, -1, [NORTH[1], NORTH[0]], EDGE, 0.16);
  for (const [o, y, a, b] of [[-0.33, 6.98, 0.5, B], [-13.07, 7.06, W - 0.1, B - 0.75]]) m.box(S, a, b, o - 0.02, o + 0.02, y - 0.15, y + 0.03, EDGE, { back: true, under: true });
  if (m.level > 1) { for (const [u0, u1, y] of [[W - 0.15, A, 10.13], [A, B + 0.1, 9.9]]) m.mesh.bar(S.at(u0, MID, y - 0.03), S.at(u1, MID, y - 0.03), 0.09, u1 > 9 ? of('concrete', 0x9a8f6a) : LICHEN, near ? 8 : 4);
    for (const [u0, u1, o, y] of [[W - 0.1, A, -3.82, 8.06], [A, B + 0.05, -3.92, 8.0]]) m.mesh.bar(S.at(u0, o, y), S.at(u1, o, y), 0.055, u0 > 8 ? PALE : of('render', 0x4a4a48), near ? 8 : 4); m.mesh.bar(S.at(B - 0.05, -4.1, 7.95), S.at(B - 0.05, -4.1, FOOT), 0.035, PALE, 6);
    wallDish(m, S, 9.35, -3.95, 8.42, gloss(0x55585b, 'grey'), 0.31, 0.5); if (near) for (let u = W; u < B; u += 1.9) m.box(S, u, u + 0.04, -3.92, -3.84, 7.9, 8.1, EDGE, { under: true }); }
  if (m.level > 1) { washingLine(m, S, [5.2, 1.6], [16.2, 0.7], 5.1, 6.95, { seed: 3 }); }
}

// The boats laid up behind it for the winter, and the fence panel at their end
function laidUp(m) {
  for (const [u, o, long, turn, wrap] of [[4.0, -38.6, 6.2, 0.4, 1.0], [5.6, -35.0, 6.6, 0.34, 1.12], [6.9, -31.6, 6.0, 0.37, 0.95], [8.9, -28.6, 5.6, 0.4, 1.05], [9.7, -25.1, 6.8, 0.32, 1.15]]) laidUpBoat(m, S, u, o, 4.82, { long, beam: 2.3, deep: 0.95, turn, wrap, look: of('render', 0xe6e7e6), seed: u }); if (m.level < 1) return;
  closeFence(m, S, [[2.0, -34.6], [3.7, -32.5]], 4.6, 6.35, 5, { look: of('boards', 0x8a6242), tones: [0x8a6242, 0x7c573a, 0x986d4b, 0x805a40] });
}

function lowShed(m) {
  const FOOT = 4.1, some = m.level > 0.5, near = m.level > 2, MID = -2.78, R = [MID, 7.77], STEP = [-5.9, 6.92], LOW = [-9.35, 5.86], SEA = [-0.15, 6.98], L = [0.34, 11.64], M = [0.99, 9.73];
  const boards = (f, p) => uprightBoards(m, f, { y0: FOOT, tones: SILVERS, look: SILVERED, wide: 0.17, holes: [], ...p }), B = K.back(0, 0), back = (o, u0, u1, y, more) => boards(B, { u0: -u1, u1: -u0, o: -o, top: [[-u1, y], [-u0, y]], ...more });
  back(-9.15, 1.15, M[1] - 0.1, 5.72, { seed: 2, holes: some ? [{ ...casement(-6.5, -5.45, 5.04, 5.6, { split: [0.5], curtains: false }, { paint: gloss(0xcfd2cc), frame: 0.07, deep: 0.06 }) }] : [] }); back(-5.75, M[1], L[1] - 0.12, 6.82, { seed: 4 }); boards(K, { u0: 0.5, u1: L[1] - 0.12, o: -0.45, top: [[0.5, 7.0], [L[1] - 0.12, 7.0]], seed: 6, tones: DARKS, look: BROWN, holes: some ? [{ u0: 5, u1: 7.4, y0: 4.6, y1: 6.75, style: null, sill: false, deep: 0.08 }] : [] }); if (some) boards(K, { u0: 5, u1: 7.4, o: -0.52, y0: 4.6, top: [[5, 6.75], [7.4, 6.75]], seed: 8 });
  const top = line([[-5.9, 6.92], R, SEA]), low = line([LOW, [-5.76, 6.95]]); across(m, K, L[1] - 0.12, 1, [[-5.75, top(-5.75) - 0.08], [MID, 7.67], [-0.45, top(-0.45) - 0.08]], FOOT, { seed: 8 });
  across(m, K, 0.5, -1, [[-5.75, top(-5.75) - 0.08], [MID, 7.67], [-0.45, top(-0.45) - 0.08]], FOOT, { tones: SILVERS, look: SILVERED, seed: 9 }); across(m, K, 1.15, -1, [[-9.15, low(-9.15) - 0.08], [-5.75, 6.85]], FOOT, { tones: SILVERS, look: SILVERED, seed: 10 });
  { m.wall(K, { u0: 1.2, u1: M[1], o: -5.7 + 0.02, y0: FOOT, top: [[1.2, 6.8], [M[1], 6.8]], look: NIGHT }); m.wall(B, { u0: -M[1], u1: -1.2, o: 5.7, y0: FOOT, top: [[-M[1], 6.8], [-1.2, 6.8]], look: NIGHT }); m.wall(K, { u0: 1.2, u1: M[1] - 0.1, o: -9.1, y0: FOOT, top: [[1.2, 5.7], [M[1] - 0.1, 5.7]], look: NIGHT }); m.box(K, 6.2, 6.3, -9.1, -5.7, FOOT, 5.6, NIGHT, { back: true }); m.box(K, 1.2, M[1], -9.1, -5.7, FOOT, 4.42, NIGHT); } // dark inside the open end
  // sheets in rows of two, gone grey, with gold lichen along every edge the wind gets at
  const mid2 = (a, b) => [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2], far = (u, rows, k) => oldSheets(m, K, { u0: u[0], u1: u[1], rows, tones: ASBESTOS, wide: 1.02, seed: k }, WAVES); far(L, [R, STEP], 3); far(L, [R, SEA], 5); far(M, [[-5.72, 6.97], mid2([-5.72, 6.97], LOW), LOW], 7);
  under(m, K, ...L, R, STEP); under(m, K, ...L, R, SEA); under(m, K, ...M, [-5.72, 6.97], LOW); verge(m, K, L[1] + 0.02, 1, [STEP, R, SEA], LICHEN, 0.14); verge(m, K, L[0] - 0.02, -1, [STEP, R, SEA], LICHEN, 0.14); verge(m, K, M[1] + 0.02, 1, [LOW, [-5.72, 6.97]], LICHEN, 0.14); verge(m, K, M[0] - 0.02, -1, [LOW, [-5.72, 6.97]], LICHEN, 0.14);
  if (m.level < 2) return; m.mesh.bar(K.at(L[0], MID, 7.8), K.at(L[1], MID, 7.8), 0.1, of('concrete', 0x8d8977), near ? 8 : 4); 
  for (const u of [5.6, 8.85]) { const P = (d, t) => [u + d, MID - 3.12 * t, 7.77 - 0.85 * t + 0.07]; m.flat(K, [P(0, 0.22), P(0.95, 0.22), P(0.95, 0.5), P(0, 0.5)], [0, -0.27, 1], gloss(0x6c7a84, 'grey', 60)); } // two clear sheets in the roof
  if (near) for (const [u0, u1, rows, s] of [[L[0], L[1], [STEP, R, SEA], 1], [M[0], M[1], [LOW, [-5.72, 6.97]], 5]]) for (const u of [u0 + 0.05, u1 - 0.05]) for (let i = 1; i < rows.length; i++) m.mesh.bar(K.at(u, rows[i - 1][0], rows[i - 1][1] + 0.05), K.at(u, rows[i][0], rows[i][1] + 0.05), 0.045, LICHEN, 5);
  const post = (u, o, y) => box(m, K, u - 0.06, u + 0.06, o - 0.06, o + 0.06, FOOT, y, timber(K, 0x77716a, 'y')); for (const u of [1.3, 4.2, 7.6, M[1] - 0.12]) post(u, -9.24, 5.78); post(L[1] - 0.15, -5.85, 6.85); m.box(K, M[0], M[1], -9.33, -9.25, 5.62, 5.8, timber(K, 0x5d5851), { back: true, under: true });
  // on its wall: a lifebuoy and two floats; before it crates, a grey punt upside down, a red tank; on a heap under the eaves, rope and sheets
  const H = (u) => new Frame(...[0, 2].map((i) => K.at(u, -9.28, 0)[i]), -K.t[0], -K.t[1]); lifebuoy(m, H(9.15), 0, 0.04, 5.2, 0.2); const ball = (u, o, y, r, look) => { const [x, , z] = K.at(u, o, 0), n = near ? 8 : 4; m.mesh.lathe({ x, z, sides: near ? 14 : 7, rings: Array.from({ length: n + 1 }, (_, i) => { const a = -1.5708 + (i / n) * 3.1416; return [Math.max(0.001, Math.cos(a) * r), y + Math.sin(a) * r]; }), ...look }); }; ball(8.5, -9.5, 4.95, 0.17, RED); ball(8.8, -9.55, 4.78, 0.15, of('render', 0x4b4a4c));
  for (const [u, o, w, h, k] of [[8.85, -10.2, 0.42, 0.3, 0xcf9a3c], [9.4, -10.15, 0.4, 0.28, 0xd8ab4c], [8.35, -10.0, 0.42, 0.26, 0xb7a27c], [9.85, -9.9, 0.38, 0.3, 0xbdb7a8]]) m.box(K, u - w / 2, u + w / 2, o - 0.2, o + 0.2, 4.3, 4.38 + h, gloss(k, 'white', 170), { back: true }); m.box(K, 4.9, 5.45, -10.2, -9.8, 4.28, 4.5, RED, { back: true });
  laidUpBoat(m, K, 6.85, -10.15, 4.38, { long: 3.1, beam: 1.1, deep: 0.36, over: true, turn: 0.05, look: of('render', 0xb9bdbf), seed: 2 }); for (const [u, o, l, h, k] of [[10.4, -6.5, 0.7, 0.5, 0x8d8b88], [11.2, -6.55, 0.6, 0.42, 0xa39d92], [11.9, -6.4, 0.55, 0.36, 0x77726c], [10.9, -6.95, 0.5, 0.25, 0xb3aca0]]) boulder(m, K, u, o, 4.5, [l, 0.4, h], u, u * 3, { tones: [lin(k)], rough: 0.12 });
  // the little shed at its south-east corner: a sloping lid off the big shed's eaves, a gap, and a pale boarded box under its far half
  const lid = gloss(0x9aa3a8, 'grey', 170); m.flat(K, [[0.95, -8.9, 5.66], [-1.55, -8.9, 5.28], [-1.55, -7.1, 5.28], [0.95, -7.1, 5.66]], [-0.15, 0, 1], lid); m.flat(K, [[0.95, -8.9, 5.63], [-1.55, -8.9, 5.25], [-1.55, -7.1, 5.25], [0.95, -7.1, 5.63]], [0.15, 0, -1], NIGHT);
  for (const [o, way] of [[-8.8, -1], [-7.2, 1]]) { const f = way > 0 ? K : B, t = way > 0 ? [-1.45, -0.25] : [0.25, 1.45]; boards(f, { u0: t[0], u1: t[1], o: way * o, top: way > 0 ? [[t[0], 5.25], [t[1], 5.42]] : [[t[0], 5.42], [t[1], 5.25]], tones: [0xb0a89b, 0xa59d91, 0xbab2a6], seed: 12 }); } across(m, K, -1.45, -1, [[-8.8, 5.25], [-7.2, 5.25]], FOOT, { tones: [0xb0a89b, 0xa59d91, 0xbab2a6], look: SILVERED, seed: 14 });
}

// On the grass before the low shed (P135): a big white open boat up on blocks, a small trailer, a blue punt, a boulder; by the lane above the gig shed a blue dinghy
function gear(m) {
  const near = m.level > 2; laidUpBoat(m, K, 2.3, -12.9, 4.42, { long: 5.3, beam: 1.8, deep: 0.88, turn: 0.02, look: of('render', 0xe9ecec), inside: of('render', 0xc9ccc8), tail: 0.72, seed: 4 }); if (m.level < 1) return;
  boxTrailer(m, K, 9.0, -26.3, 4.5, Math.PI + 0.1, { long: 1.75 }); laidUpBoat(m, K, 19.0, -10.4, 4.75, { long: 2.6, beam: 1.1, deep: 0.34, over: true, turn: 0.45, look: of('render', 0x3d57a0), seed: 6 }); m.box(K, 11.7, 12.9, -22.6, -22.0, 4.5, 4.72, of('render', 0xd5dadb), { back: true });
  laidUpBoat(m, S, -6.6, 13.6, 5.2, { long: 3.1, beam: 1.3, deep: 0.55, turn: -0.5, look: of('render', 0x2f6fb5), inside: of('render', 0x7b5c43), rail: of('render', 0x6a4a36), seed: 8 }); if (near) boulder(m, K, 3.8, -23.7, 4.25, [0.42, 0.32, 0.28], 0.4, 5, { tones: hexes([0xb5ad9c]), lichen: lin(0xd3cfc2), rough: 0.05 });
}

// The tumbled field wall along the lane, and what is left of it where it turned (P135)
const oldWall = (m) => { if (m.level < 1) return; const tones = hexes([0xa79a8a, 0x8f8375, 0xb7ab9a, 0x9b9083]); heapedWall(m, K, [[24.1, -16, 5.55, 6.05], [24.15, -19, 5.7, 6.35], [23.9, -22, 5.8, 6.3], [24.0, -25, 5.9, 6.6], [23.6, -27.5, 5.95, 6.45], [23.5, -30, 6.0, 6.65], [23.2, -33, 6.15, 6.6], [23.3, -36, 6.35, 6.75]], { tones, side: 1, size: 0.44, seed: 3, shape: { rough: 0.1 } }); heapedWall(m, K, [[20.6, -38.6, 6.0, 6.6], [16.2, -33.2, 5.0, 5.55]], { tones, side: 1, seed: 8, size: 0.42 }); };

// The bank to the beach below the gable: its boulders, each where P151 has it
const FOOTS = [3.85, 3.45, 3.3, 3.3, 3.8, 3.0, 2.95, 3.4, 3.05, 3.0, 3.25];
const bank = (m) => { if (m.level < 1) return; const tones = [0xb3a89b, 0xa79c90, 0xbdb3a6].map(lin); [[27.9, 8.84, 1.25, 0.85], [29.2, 8.0, 1.2, 0.8], [30.1, 7.4, 1.0, 0.95], [30.3, 6.5, 1.1, 0.75], [28.3, 5.3, 1.2, 0.95], [31.6, 5.9, 1.1, 0.65], [32.0, 4.4, 0.5, 0.3], [29.7, 3.9, 0.6, 0.5], [30.0, -0.1, 0.65, 0.5], [30.2, -1.1, 0.5, 0.35], [29.8, 1.2, 0.5, 0.35]].forEach(([u, o, l, h], i) => roundBoulder(m, S, u, o, FOOTS[i], [l, l * 0.85, h], i * 1.3, i + 2, tones[i % 3])); grow(m, 'bryherbank'); };

export const BRYHER_SHEDS = { 232235951: built(bigShed, laidUp, bank), 232236187: built(lowShed, gear, oldWall, (m) => grow(m, 'bryhersheds')) };
