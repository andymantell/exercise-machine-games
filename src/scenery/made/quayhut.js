// The hut on Church Quay, Bryher (OpenStreetMap 1025182249), with what stands round it: P139 and P138 over the water, about 2011, and P273 from the hill behind the church in August 2014; the three cameras were
// solved together with the hut and the quay's edge. A shed of silver-grey lapped boards under a dark corrugated roof, a lifebuoy on its end, black rails, the cast wall of the quay below, a boulder mound with
// gorse beside it, and the yard behind with its bins, pallets and lobster pots.
// The windows are those of 2014: in 2011 the long wall had one slot of a window instead. Judged: the end away from the quay and the back, which no photograph shows, and the door in that end.
// u runs along the wall to the water from its north end, o out over the quay; heights are above mean sea level.
import { PAINTS, block, boulder, chance, corrugated, gutter } from '../kit.js';
import { Frame, lin } from '../parts.js';
import { between, built, gloss, of } from '../kit/basics.js';
import { buoyBox } from '../kit/fittings.js';
import { tubeRail } from '../kit/metal.js';
import { grow } from '../kit/planting.js';
import { creels, pallets } from '../kit/quayside.js';
import { lappedBoards } from '../kit/walls.js';
import { castPanels } from '../kit/yardwalls.js';

const Q = new Frame(-1912.6, -4904.4, -0.2812, 0.9596), L = 7.13, D = 3.45, MID = -D / 2, RIDGE = 7.56, EAVE = 6.7, BOTTOM = 4.3, OVER = 0.12, OUT = 0.07;
const TONES = [0x8f8880, 0x827b75, 0x9a938b, 0x79736d, 0x8a8078, 0x928e8a], BOARDS = of('boards', 0x8b857e), FRAME = gloss(0x6f6a63, 'grey', 140), SHEET = of('sheet', 0x39424b), BLACK = gloss(0x272a2d, 'black', 90), BARGE = of('boards', 0x77746f), PLINTH = of('concrete', 0xaaa598), PALE = of('concrete', 0xc4c5b8), KERB = of('concrete', 0xa39a89);
const light = (u0, u1, y0, y1, n, more) => ({ u0, u1, y0, y1, style: { split: Array.from({ length: n - 1 }, (_, i) => (i + 1) / n) }, make: 'casement', paint: FRAME, frame: 0.055, deep: 0.05, ajar: false, sill: false, ...more });
const roof = (o) => RIDGE - ((RIDGE - EAVE) * Math.abs(o - MID)) / -MID;

function hut(m) {
  const some = m.level > 0.5, fine = m.level > 1, near = m.level > 2, N = Q.across(0, 0, -1), S = Q.across(L, 0, 1), B = Q.back(0, 0), flat = EAVE - 0.03, line = [[-D, flat], [MID, RIDGE - 0.03], [0, flat]];
  const walls = [[Q, 0, L, 0, [[0, flat], [L, flat]], [light(3.15, 4.35, 5.45, 6.45, 3), light(5.3, 6.03, 5.45, 6.45, 2)], 3], [N, -D, 0, 0, line, [light(-2.55, -1.36, 5.3, 6.3, 3)], 7], [B, -L, 0, D, [[-L, flat], [0, flat]], [], 11],
    [S, 0, D, 0, line.map(([u, y]) => [-u, y]).reverse(), [{ u0: 1.2, u1: 2.15, y0: BOTTOM + 0.02, y1: 6.3, style: 'door', leaf: 'boards', paint: FRAME, frame: FRAME, sill: false, deep: 0.05, step: false }], 13]];
  for (const [f, u0, u1, o, top, holes, seed] of walls) { lappedBoards(m, f, { u0, u1, o, y0: BOTTOM, top, holes: some ? holes : [], tones: TONES, look: BOARDS, seed }); m.wall(f, { u0: u0 + 0.05, u1: u1 - 0.05, o: o - 0.05, y0: 3.4, top: [[u0 + 0.05, BOTTOM + 0.01], [u1 - 0.05, BOTTOM + 0.01]], look: PLINTH }); if (fine) m.box(f, u0, u1, o - 0.04, o + 0.02, BOTTOM - 0.06, BOTTOM - 0.005, PALE, { under: true }); }
  if (fine) { for (const [a, b] of [[3.15, 4.35], [5.3, 6.03]]) { block(m, Q, a - 0.07, b + 0.07, 0, 0.055, 5.4, 5.45, FRAME, { back: true }); block(m, Q, a - 0.07, b + 0.07, 0, 0.045, 6.45, 6.51, BARGE, { back: true }); for (const u of [a - 0.06, b]) block(m, Q, u, u + 0.06, 0, 0.042, 5.45, 6.45, BARGE); } // the boards round the windows
    m.box(N, -1.36, -1.0, 0.01, 0.03, 5.3, 6.3, BARGE); block(m, N, -2.62, -0.95, 0, 0.05, 5.24, 5.3, FRAME, { back: true }); for (const u of [-2.61, -1.0]) block(m, N, u, u + 0.06, 0, 0.042, 5.3, 6.3, BARGE); block(m, N, -2.62, -0.94, 0, 0.045, 6.3, 6.36, BARGE, { back: true }); } // and the fourth panel, boarded over
  // the roof: two slopes of corrugated sheets with their fixings, a round ridge with a cap at either end, black gutters
  for (const s of [1, -1]) {
    const edge = s > 0 ? OUT : -D - OUT, y = roof(edge); corrugated(m, Q, { u0: -OVER, u1: L + OVER, o0: MID, y0: RIDGE, o1: edge, y1: y }, SHEET, { pitch: 0.0615, deep: 0.018, seed: 3 + s, vary: 0.2, under: of('boards', 0x5c5751) });
    if (near) for (const t of [0.14, 0.52, 0.93]) for (let i = 0; i < 12; i++) { const u = -OVER + 0.3 + i * 0.615, o = MID + (edge - MID) * t, q = Q.at(u, o + s * 0.008, RIDGE + (y - RIDGE) * t + 0.02); m.mesh.lathe({ x: q[0], z: q[2], sides: 6, rings: [[0.011, q[1]], [0.009, q[1] + 0.006], [0.001, q[1] + 0.009]], ...of('render', 0xaab0b4) }); }
    if (fine) { const g = s > 0 ? Q : B, [a, b] = s > 0 ? [-OVER, L + OVER] : [-L - OVER, OVER]; gutter(m, g, a, b, s > 0 ? OUT : D + OUT, y - 0.03, BLACK); }
    for (const [f, k] of [[N, 1], [S, -1]]) { const P = (o, d, h) => [k * o, d, roof(o) + h], e = edge; for (const [d, out] of [[OVER, 1], [OVER - 0.03, -1]]) m.flat(f, [P(MID, d, -0.015), P(e, d, -0.015), P(e, d, -0.17), P(MID, d, -0.17)], [0, out, 0], BARGE); m.flat(f, [P(MID, 0, -0.17), P(e, 0, -0.17), P(e, OVER, -0.17), P(MID, OVER, -0.17)], [0, 0, -1], BARGE); m.flat(f, [P(e, 0, -0.17), P(e, OVER, -0.17), P(e, OVER, -0.015), P(e, 0, -0.015)], [k * s, 0, 0], BARGE); }
  }
  m.box(Q, -OVER, L + OVER, MID - 0.06, MID + 0.06, RIDGE - 0.02, RIDGE + 0.06, BLACK); if (fine) { for (let i = 0; i < 12; i++) { const a = -OVER + ((L + 2 * OVER) * i) / 12, b = a + (L + 2 * OVER) / 12; m.mesh.bar(Q.at(a, MID, RIDGE + 0.035), Q.at(b, MID, RIDGE + 0.035), 0.075, BLACK, near ? 14 : 7); if (near && i) m.mesh.bar(Q.at(a - 0.03, MID, RIDGE + 0.035), Q.at(a + 0.03, MID, RIDGE + 0.035), 0.083, BLACK, 14); } for (const u of [-OVER - 0.04, L + OVER]) m.mesh.bar(Q.at(u, MID, RIDGE + 0.04), Q.at(u + 0.04, MID, RIDGE + 0.04), 0.125, BLACK, near ? 18 : 8); }
  if (fine) { m.pipe(Q, 0.07, 0, 4.15, EAVE - 0.05, BLACK); buoyBox(m, N, -0.9, 0.02, 4.98); // the lifebuoy; P139 has a notice and a small blue box by the far corner
    block(m, Q, 6.47, 6.77, 0.03, 0.045, 5.55, 5.77, gloss(0xeceae4)); m.mesh.bar(Q.at(6.66, 0.09, 5.19), Q.at(6.66, 0.09, 5.4), 0.055, gloss(0x2458b8), near ? 12 : 6); }
}

// The kerb before the hut, rough stones further on, and the two lengths of rail on the quay
function front(m) {
  const near = m.level > 2, k = [[-3.3, 1.25], [0, 1.05], [4.5, 1.05], [7.0, 0.85]]; for (let i = 1; i < k.length; i++) { const A = Q.at(...k[i - 1], 0), B2 = Q.at(...k[i], 0), { f, long } = between([A[0], A[2]], [B2[0], B2[2]]), s = Math.sign((f.n[0] * Q.n[0] + f.n[1] * Q.n[1])); m.box(f, 0, long, s > 0 ? -0.22 : 0, s > 0 ? 0 : 0.22, 3.3, 4.16 - (i === 3 ? 0.02 : 0), KERB, { back: true }); }
  m.flat(Q, [[-0.02, -0.02, 4.12], [7.0, -0.02, 4.12], [7.0, 0.7, 4.12], [4.5, 0.9, 4.12], [-0.02, 0.9, 4.12]], [0, 0, 1], of('concrete', 0xb3aea2)); // the strip along the hut's foot
  if (m.level > 1) for (let i = 0; i < 15; i++) { const u = -3.45 - i * 0.23, c = [0x8f8674, 0xa49a87, 0x7c7464, 0xb0a794][i % 4]; boulder(m, Q, u, 1.05 - (i * i) * 0.006, 3.78 + 0.05 * chance(i * 3), [0.3 + 0.12 * chance(i), 0.26, 0.3 + 0.1 * chance(i * 7)], chance(i * 5) * 2, i + 3, { tones: [lin(c)], sides: near ? [12, 6] : [7, 4], square: 0.4 }); }
  const deck = (u) => 3.73 + Math.max(0, u + 1) * 0.034 + 0.02, run = (a, b, n, o0, o1) => Array.from({ length: n + 1 }, (_, i) => { const u = a + ((b - a) * i) / n; return [u, o0 + ((o1 - o0) * i) / n, deck(u)]; }); tubeRail(m, Q, run(-3.3, 2.3, 5, 1.5, 1.75), { look: BLACK }); tubeRail(m, Q, run(4.2, 7.5, 3, 1.9, 1.75), { look: BLACK });
}

// The cast wall of the quay, a run of panels for each of its straight lengths
const EDGE = [[-38.7, -20.5, 2.88], [-12.2, 2.4, 3.45], [-8.9, 4.4, 3.54], [-5, 5.5, 3.66], [-1, 5.75, 3.73], [1.2, 7.45, 3.84], [7, 6.9, 4.0], [11, 4.6, 4.16]];
function wall(m) {
  if (m.level < 2) return; const JOINTS = [-36, -33.3, -30.6, -27.9, -25.2, -22.5, -19.8, -17.1, -14.5, -10.3, -8.15, -7.1, -4.85, -2.6, -0.35, 3.1, 5.0, 8.6];
  for (let i = 1; i < EDGE.length; i++) { const [p, q] = [EDGE[i - 1], EDGE[i]], A = Q.at(p[0], p[1], 0), C = Q.at(q[0], q[1], 0), round = (v) => Math.round(v * 10) / 10, a = [round(A[0]), round(A[2])], c = [round(C[0]), round(C[2])], out = new Frame(a[0], a[1], c[0] - a[0], c[1] - a[1]), flip = out.n[0] * Q.n[0] + out.n[1] * Q.n[1] < 0, long = Math.hypot(c[0] - a[0], c[1] - a[1]), f = flip ? new Frame(c[0], c[1], a[0] - c[0], a[1] - c[1]) : out, at = (u) => { const t = ((u - p[0]) / (q[0] - p[0])) * long; return flip ? long - t : t; };
    castPanels(m, f, { u0: 0, u1: long, top: (u) => { const t = (flip ? long - u : u) / long; return p[2] + (q[2] - p[2]) * t; }, foot: 0.6, joints: JOINTS.filter((u) => u > p[0] && u < q[0]).map(at).sort((x, y) => x - y), seed: i * 3 + 1 }); }
}

// The mound of boulders north of the hut, and the stones heaped against the beach where the wall ends
const STONES = [[-4.5, -4.9, 5.2, 3.5, 2.9, 2.5, 0.1, 21], [-2.55, -3.9, 4.95, 1.45, 1.5, 1.5, 0.4, 5], [-7.2, -4.9, 4.75, 1.5, 1.6, 1.4, 0.2, 9], [-6.1, -5.3, 4.9, 1.3, 1.5, 1.7, 1.2, 14], [-0.9, -2.9, 4.25, 1.3, 0.9, 0.7, 0.2, 31], [-3.1, -6.1, 6.0, 1.8, 1.6, 1.5, 0.9, 17]];
function stones(m) {
  const near = m.level > 2, far = m.level < 1; for (const [u, o, y, l, w, h, turn, seed] of far ? STONES.slice(0, 4) : STONES) boulder(m, Q, u, o, y, [l, w, h], turn, seed, { tones: [lin(0x766f60), lin(0x6b6556)], lichen: lin(0xb5b09c), sides: near ? [56, 28] : far ? [6, 4] : [9, 5], rough: 0.12, square: 0.1 });
  if (m.level < 2) return; const TONE = [0xa4917a, 0x948069, 0x8a7f70, 0xb0a28c, 0x7c6f60, 0xa89c88, 0x9a8a72].map(lin);
  const LAND = [[3.0, 2.9, 2.8, 2.8, 2.9], [3.5, 3.8, 3.4, 3.0, 3.1], [4.5, 4.4, 4.6, 4.2, 4.2], [5.4, 5.1, 5.5, 5.1, 4.8]], land = (u, o) => { const a = Math.max(0, Math.min(2.999, (u - 6) / 2)), b = Math.max(0, Math.min(3.999, (o - 6) / 2)), p = Math.floor(a), q = Math.floor(b), s = a - p, t = b - q; return (LAND[p][q] * (1 - t) + LAND[p][q + 1] * t) * (1 - s) + (LAND[p + 1][q] * (1 - t) + LAND[p + 1][q + 1] * t) * s; }; // the survey's ground, every 2 m from u 6 and o 6
  for (let i = 0; i < 96; i++) { const t = chance(i * 3.3), o = 6.4 + 7.6 * t, u = 7.1 + 3.6 * chance(i * 7.7) + 0.06 * (o - 6), big = 0.35 + 0.75 * chance(i * 5.9) ** 2; boulder(m, Q, u, o, land(u, o) + big * 0.16, [big * 1.35, big, big * 0.8], chance(i * 9.1) * 3.1, i + 50, { tones: [TONE[i % 7]], sides: near ? [12, 7] : [7, 4], square: 0.35, cut: 5 }); }
}

// The yard: a pair of bin stores with sloping tops, pallets, and lobster pots by the dune and behind the mound
function yard(m) {
  const near = m.level > 2, GREY = of('boards', 0x6f706e), TRIM = of('boards', 0x86857f), SLOT = of('concrete', 0x0f1011);
  for (const [a, b, y] of [[8.4, 9.43, 6.32], [9.43, 10.38, 5.88]]) { const o = -4.7, back = o - 0.85, top = y - 0.24; if (m.level < 1) { m.box(Q, a, b, back, o, 4.2, y - 0.05, GREY, { back: true }); continue; }
    m.wall(Q, { u0: a, u1: b, o, y0: 4.2, top: [[a, y], [b, y]], look: GREY, holes: [{ u0: a + 0.1, u1: b - 0.1, y0: y - 0.42, y1: y - 0.07, style: null, sill: false, deep: 0.3 }] }); m.flat(Q, [[a, o - 0.3, y - 0.5], [b, o - 0.3, y - 0.5], [b, o - 0.3, y - 0.04], [a, o - 0.3, y - 0.04]], [0, 1, 0], SLOT);
    for (const [u, s] of [[a, -1], [b, 1]]) m.flat(Q, [[u, back, 4.2], [u, o, 4.2], [u, o, y], [u, back, top]], [s, 0, 0], GREY); m.flat(Q, [[a, back, 4.2], [b, back, 4.2], [b, back, top], [a, back, top]], [0, -1, 0], GREY); m.flat(Q, [[a - 0.03, back - 0.03, top + 0.02], [b + 0.03, back - 0.03, top + 0.02], [b + 0.03, o + 0.04, y + 0.03], [a - 0.03, o + 0.04, y + 0.03]], [0, 0, 1], TRIM);
    if (m.level > 1) { for (const [p, q, r, s] of [[a, a + 0.08, 4.25, y], [b - 0.08, b, 4.25, y], [a, b, y - 0.07, y + 0.02], [a, b, y - 0.5, y - 0.42]]) m.box(Q, p, q, o, o + 0.025, r, s, TRIM, { under: true }); m.box(Q, (a + b) / 2 - 0.13, (a + b) / 2 + 0.13, o + 0.005, o + 0.015, y - 0.72, y - 0.54, gloss(0xe9e8e3)); if (near) for (let v = y - 0.62; v > 4.3; v -= 0.14) m.box(Q, a + 0.08, b - 0.08, o, o + 0.004, v, v + 0.012, of('boards', 0x565755)); } }
  const mixed = [0x743628, 0x947a56, 0x22395c, 0x876e4e, 0x64302a, 0x2c4568], blue = [0x22395c, 0x1e3250, 0x2c4568, 0x22395c, 0x1b2d48, 0x31507a, 0x947a56]; for (const [u, o, high, paints, turn, seed] of [[15.25, -8.1, 15, blue, 0.05, 3], [17.0, -7.9, 17, blue, -0.04, 11], [18.7, -7.6, 15, mixed, 0.06, 23], [20.0, -7.2, 9, [0xa58a62, 0x947a56, 0xb39a72], 0.1, 31]]) pallets(m, Q, u, o, [5.05, 5.12, 5.2, 5.28][Math.min(3, Math.round((u - 15) / 1.7))] - 0.03, { high, paints, turn, seed });
  creels(m, Q, 12.9, 3.9, 4.45, { n: [7, 2, 4], seed: 5 }); creels(m, Q, -9, -13.6, 3.75, { n: [8, 2, 4], seed: 17 }); // the second stack shows over the quay at the left of P139
}

export const QUAY_HUT = { 1025182249: built(hut, front, wall, stones, yard, (m) => grow(m, 'quayhut')) };
