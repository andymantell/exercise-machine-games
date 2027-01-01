// Gatehouse Cottage, the low house just inside the Garrison Gate, St Mary's (OpenStreetMap 233006742). Read from P1363 (the lane side and the west gable), P1364 (the east gable and the garden above the gate), P324,
// P325 and P1159; solved together with the gate, garrisongate.js. It stands in a hollow: from the lane it has two floors, and a door in the east gable opens from the upper one on to the garden behind the gate.
// Not seen, so judged: the low back wall in its sunk yard and what is in it, how the iron steps go down there, the lawn beyond what P1364 shows, the rooms.
// G: u along the lane front from the gate end to the west, o out to the lane. Heights are metres over mean sea level.
import { PAINTS, block, boulder, chance, gutter, hippedDormer, lamp, pipe, ridge, slateEdge } from '../kit.js';
import { Frame } from '../parts.js';
import { lin } from '../looks.js';
import { granite } from '../recipes.js';
import { G } from './garrisongate.js';
import { OLD_RUBBLE as OLD } from '../kit/walls.js';
import { gloss, of } from '../kit/basics.js';
import { grow } from '../kit/planting.js';
import { lineWall } from '../kit/yardwalls.js';

const L = 11.05, R = 27.0, MID = -3.03, NF = 0.918, SF = 0.937, north = (o) => R - (o - MID) * NF, south = (o) => R - (MID - o) * SF, REAR = -5.95, FOOT = 20.2;
const WHITE = gloss(0xf1f2f0), BLACK = gloss(0x1c1d1f, 'black'), OAK = gloss(0x3a2f28, 'black'), SLATE = of('slate', 0x8f8f88), HUNG = of('slate', 0x626b70), STONE = [0x8d8374, 0x978d7e, 0x827869].map((c) => of('concrete', c)), LICHEN = [0x857d6a, 0x938c79, 0x7b7462].map((c) => of('concrete', c)), RED = of('concrete', 0x785a50), CEMENT = of('render', 0x7a7266), CLAY = gloss(0x99583f, 'brown'), GOLD = of('concrete', 0x7f7862);
// the close walls: every stone its own, browns, pinks and greys in broad pale pointing
const NEAR = { ...OLD, tones: [0x857766, 0x918371, 0x7b7265, 0x96836a, 0x87725f, 0x968b7a, 0x736c60, 0x8c7a65, 0x9c8f7c].map(lin), mortar: of('concrete', 0x8e7f69), high: [0.15, 0.34], long: [0.17, 0.5], split: 0.36, joint: 0.006, vary: 0.28 };
const sash = (u0, u1, y0, y1, grid, more) => ({ u0, u1, y0, y1, style: { split: [], grid }, make: 'sash', paint: WHITE, frame: 0.08, deep: 0.12, sill: false, ajar: false, ...more });
const WINDOWS = [sash(2.85, 3.65, 21.85, 23.05, [2, 2]), sash(8.2, 9.35, 21.85, 23.05, [3, 2])];

// The gables' copings: long rough granite stones up each slope, no two of one thickness (P1363, P1364).
function rake(m, g, s, seed) {
  for (const [end, y, fall] of [[0.12, north(0.12), NF], [REAR - 0.05, south(REAR), SF]]) {
    const L = Math.hypot(end - MID, R - y), du = (s * (end - MID)) / L, dy = (y - R) / L, out = Math.sign(du), nu = -dy * out, ny = du * out, n = m.level > 1 ? Math.round(L / 0.62) : 1, P = (d, o, h) => [s * MID + du * d + nu * h, o, R + 0.02 + dy * d + ny * h];
    for (let i = 0, a = 0; i < n; i++) {
      const b = i === n - 1 ? L : Math.min(L, ((i + 1 + 0.5 * (chance(i * 3.7 + seed + end) - 0.5)) / n) * L), t = 0.14 + 0.07 * chance(i * 2.3 + seed), r = (k) => 0.03 * (chance(i * 7.1 + k * 1.9 + seed) - 0.5), look = LICHEN[Math.floor(chance(i * 5.1 + seed) * 3)], ring = (d, e, k) => [[0.05, -0.14], [0.065 + r(k), t * 0.55], [0.01 + r(k + 1), t + r(k + 2)], [-0.12, t + 0.02 + r(k + 3)], [-0.24, t + r(k + 4)], [-0.29, t * 0.5], [-0.28, -0.14]].map(([o, h]) => P(d, o, h - (h > 0 ? e : 0))), A = ring(a + 0.004, 0.02, 1), A2 = ring(a + 0.05, 0, 1), B2 = ring(b - 0.05, 0, 11), B = ring(b - 0.004, 0.02, 11), rows = m.level > 1 ? [A, A2, B2, B] : [A, B];
      for (let q = 1; q < rows.length; q++) for (let v = 1; v < 7; v++) m.flat(g, [rows[q - 1][v - 1], rows[q][v - 1], rows[q][v], rows[q - 1][v]], [v > 1 && v < 6 ? nu : 0, v < 3 ? 1 : v > 4 ? -1 : 0, v > 1 && v < 6 ? ny : 0], look);
      if (m.level > 1 || i === n - 1) m.flat(g, B, [du, 0, dy], look); if (m.level > 1) m.flat(g, A, [-du, 0, -dy], look); a = b;
    }
  }
}

function walls(m) {
  const f = G, fine = m.level > 1, E = f.across(0, 0, -1), W = f.across(L, 0, 1), B = (a, b, p, q, y, z, k, c = 0.018) => block(m, f, a, b, p, q, y, z, k, { back: true, c });
  const door = { u0: 6.1, u1: 6.85, y0: 21.32, y1: 23.15, style: 'door', leaf: 'boards', straps: false, step: false, paint: OAK, frame: OAK, deep: 0.45, sill: false };
  granite(m, f, { u0: 0, u1: L, y0: FOOT, top: [[0, 24.14], [L, 24.14]], holes: [...WINDOWS, door], skip: 0 }, 'coursed', { ...NEAR, seed: 2, skip: [{ u0: 5.55, u1: 7.0, y0: 23.15, y1: 23.5 }, { u0: 7.95, u1: 9.55, y0: 23.05, y1: 23.33 }, { u0: 2.62, u1: 3.86, y0: 23.05, y1: 23.2 }, { u0: 2.45, u1: 2.85, y0: 22.0, y1: 23.05 }] });
  if (m.level > 0.5) {
    B(5.55, 7.0, -0.2, 0.03, 23.15, 23.5, STONE[1], 0.03); B(7.95, 9.55, -0.12, 0.03, 23.05, 23.33, STONE[0], 0.03); B(5.0, 6.95, -0.1, 0.5, 20.6, 21.12, STONE[2], 0.03); B(6.08, 6.87, -0.42, 0.06, 21.0, 21.32, STONE[1], 0.03); for (const w of WINDOWS) B(w.u0 - 0.28, w.u1 + 0.12, -0.12, 0.09, w.y0 - 0.09, w.y0, of('concrete', 0x7b7a75));
    if (fine) { for (let i = 0; i < 6; i++) B(2.62 + i * 0.207, 2.82 + i * 0.207, -0.12, 0.022, 23.055, 23.19, { ...RED, color: RED.color.map((c) => c * (0.8 + 0.4 * chance(i * 3.1))) }, 0.012); for (let i = 0; i < 9; i++) for (const u of i % 2 ? [2.62] : [2.52, 2.69]) B(u, i % 2 ? 2.85 : u + 0.16, -0.12, 0.02, 21.92 + i * 0.125, 22.035 + i * 0.125, { ...RED, color: RED.color.map((c) => c * (0.78 + 0.45 * chance(i * 5.3 + u))) }, 0.012); } // old bricks round the window next to the gate
  }
  // the gables: E's u is o; W's is -o
  const gable = (g, s, holes, skip, seed) => { const line = [[0, north(0) - 0.05], [MID, R], [REAR, south(REAR) - 0.05]].map(([o, y]) => [s * o, y]).sort((a, b) => a[0] - b[0]); granite(m, g, { u0: line[0][0], u1: line[2][0], y0: FOOT, top: line, holes }, 'coursed', { ...NEAR, seed, skip }); rake(m, g, s, seed); if (fine) { boulder(m, g, s * MID, -0.11, R + 0.21, [0.3, 0.34, 0.36], 0, seed, { tones: [LICHEN[0].color], lichen: { color: lin(0xb0ae9c), much: 0.3 } }); } };
  gable(W, -1, [sash(2.45, 3.25, 24.17, 25.25, [2, 2])], [{ u0: 2.2, u1: 3.5, y0: 25.25, y1: 25.55 }, { u0: 3.25, u1: 3.5, y0: 24.2, y1: 25.25 }], 5);
  const french = [-3.87, -2.65, 23.42, 25.15]; gable(E, 1, [{ u0: french[0], u1: french[1], y0: french[2], y1: french[3], style: null, deep: 0.09, sill: false }], [{ u0: -4.1, u1: -2.4, y0: 25.15, y1: 25.34 }], 6);
  const S = f.back(0, 0), low = south(REAR) - 0.06; m.wall(S, { u0: -L, u1: 0, o: -REAR, y0: FOOT, top: [[-L, low], [0, low]], look: OLD.look, holes: m.level > 0.5 ? [sash(-8.6, -7.7, 22.2, 23.2, [2, 2]), sash(-4.2, -3.3, 22.2, 23.2, [2, 2])] : [] });
  leaves(m, E, french); if (m.level > 0.5) {
    block(m, W, 2.2, 3.5, -0.12, 0.03, 25.25, 25.55, STONE[1], { c: 0.03 }); block(m, W, 3.25, 3.48, -0.12, 0.028, 24.2, 25.24, STONE[0], { c: 0.025 }); block(m, W, 2.38, 3.3, -0.1, 0.05, 24.1, 24.17, WHITE); m.mesh.bar(W.at(2.25, 0.08, 23.8), W.at(2.25, 0.08, 25.45), 0.055, BLACK, fine ? 10 : 4); block(m, E, -4.1, -2.4, -0.1, 0.05, 25.15, 25.34, STONE[1], { c: 0.03 });
    if (fine) { const [x, , z] = E.at(-3.15, 0.12, 0); block(m, E, -3.2, -3.1, 0, 0.06, 25.38, 25.52, WHITE); m.mesh.lathe({ x, z, sides: 12, rings: [[0.035, 25.38], [0.045, 25.41], [0.045, 25.47], [0.028, 25.51], [0.001, 25.52]], ...WHITE }); }
  }
}

// White french doors: each leaf two panes across and three up over one sunk panel; a brass handle.
function leaves(m, g, [u0, u1, y0, y1]) {
  const o = -0.08, c = (u0 + u1) / 2, w = 0.07, B = (a, b, y, z, t = 0.03, from = -0.03) => block(m, g, a, b, o + from, o + t, y, z, WHITE); if (m.level < 2) { m.window(g, o, { u0, u1, y0, y1, style: 2, paint: WHITE }); return; }
  B(u0, u0 + w, y0, y1, 0.06); B(u1 - w, u1, y0, y1, 0.06); B(u0 + w, u1 - w, y1 - w, y1, 0.06); for (const [a, b] of [[u0 + w + 0.004, c - 0.003], [c + 0.003, u1 - w - 0.004]]) {
    m.window(g, o - 0.01, { u0: a + 0.04, u1: b - 0.04, y0: y0 + 0.62, y1: y1 - w - 0.06, style: { split: [], grid: [2, 3] }, make: 'casement', paint: WHITE, frame: 0.02, ajar: false }); B(a, a + 0.07, y0, y1 - w - 0.004, 0.035); B(b - 0.07, b, y0, y1 - w - 0.004, 0.035); B(a + 0.07, b - 0.07, y1 - w - 0.09, y1 - w - 0.004, 0.035); B(a + 0.07, b - 0.07, y0 + 0.54, y0 + 0.64, 0.035); B(a + 0.07, b - 0.07, y0, y0 + 0.16, 0.035); B(a + 0.07, b - 0.07, y0 + 0.16, y0 + 0.54, 0.008); B(a + 0.1, b - 0.1, y0 + 0.19, y0 + 0.51, 0.018, 0); }
  const brass = gloss(0xa88a45, 'brown'); block(m, g, c - 0.055, c - 0.022, o + 0.03, o + 0.045, y0 + 0.86, y0 + 1.06, brass); m.mesh.bar(g.at(c - 0.04, o + 0.075, y0 + 0.99), g.at(c - 0.14, o + 0.075, y0 + 0.985), 0.009, brass, 6); m.mesh.bar(g.at(c - 0.04, o + 0.04, y0 + 0.99), g.at(c - 0.04, o + 0.075, y0 + 0.99), 0.009, brass, 6);
}

function roof(m) {
  const f = G, fine = m.level > 1, near = m.level > 2, a = 0.28, b = L - 0.28, ne = 0.2, se = REAR - 0.14, T = 0.05, box = (p, q, o0, o1, y, z, k) => m.box(f, p, q, o0, o1, y, z, k, { under: true, back: true });
  for (const [s, o, y] of [[1, ne, north(ne)], [-1, se, south(se)]]) { m.flat(f, [[a, MID, R + T], [b, MID, R + T], [b, o, y + T], [a, o, y + T]], [0, s, 1], { ...SLATE, whole: true }); m.flat(f, [[a, o, y - 0.02], [b, o, y - 0.02], [b, o, y + T], [a, o, y + T]], [0, s, 0], HUNG); if (near) slateEdge(m, f, a, b, o, y + T, s > 0 ? NF : SF, SLATE, { way: s }); }
  for (const [p, q] of [[0, a], [b, L]]) m.flat(f, [[p, 0, north(0)], [q, 0, north(0)], [q, ne, north(ne) + T], [p, ne, north(ne) + T]], [0, 0, -1], HUNG);
  // slates laid in courses: a hair's step at each, close to, so the light catches them
  if (near) for (const [s, end, fall] of [[1, ne, NF], [-1, -se + 2 * MID, SF]]) for (let d = 0.2; d < end - MID - 0.1; d += 0.2) { const o = MID + s * d, y = R - d * fall + T; m.flat(f, [[a, o, y + 0.006], [b, o, y + 0.006], [b, o - s * 0.19, y + 0.19 * fall + 0.001], [a, o - s * 0.19, y + 0.19 * fall + 0.001]], [0, s * fall, 1], { ...SLATE, whole: true }); m.flat(f, [[a, o, y - 0.006], [b, o, y - 0.006], [b, o, y + 0.006], [a, o, y + 0.006]], [0, s, 0], HUNG); }
  if (fine) { ridge(m, f, a, b, MID, R + 0.1, NF, GOLD, { r: 0.1, long: 0.45 }); if (near) gutter(m, f, -0.1, L + 0.02, 0.16, north(0.16) - 0.02, BLACK); else box(-0.1, L, 0.14, 0.26, 24.02, 24.12, BLACK); m.box(f, 0, L, 0, 0.05, 23.94, 24.12, BLACK, { under: true }); pipe(m, f, -0.45, 0, 20.65, 24.2, BLACK); if (near) gutter(m, f, a, b, se - 0.0, south(se) - 0.01, BLACK, -1); }
  else if (m.level > 0.5) box(0, L, 0.14, 0.26, 24.0, 24.12, BLACK);
  // two dormers hung with slate, their lights in white
  for (const [p, q, lights] of [[2.85, 3.95, 2], [6.75, 7.6, 1]]) hippedDormer(m, f, -0.16, { a0: p, a1: q, u0: p, u1: q, y0: north(-0.11) + 0.05, step: north(-0.11) + 0.1, eave: 25.36, rise: 0.46, glass: [p + 0.09, q - 0.09, north(-0.11) + 0.14, 25.28], roof: (o) => north(o) + 0.05, look: WHITE, cheeks: HUNG, cover: SLATE, style: { split: lights > 1 ? [0.5] : [], grid: lights > 1 ? [2, 3] : [2, 3] }, make: 'casement', ajar: lights > 1 ? 1 : false, cap: GOLD });
  // the stack: old cement gone brown, drawn in over a broad weathered ledge
  const S = (p, q, o0, o1, y, z, k = CEMENT, c = 0.02) => block(m, f, p, q, o0, o1, y, z, k, { back: true, c }), C = [5.3, 6.05, -3.5, -2.85]; S(5.24, 6.11, -3.57, -2.78, 26.1, 27.34); if (m.level > 0.5) { S(5.12, 6.23, -3.69, -2.66, 27.32, 27.42); const P = [[5.12, -3.69], [6.23, -3.69], [6.23, -2.66], [5.12, -2.66]], Q = [[C[0], C[2]], [C[1], C[2]], [C[1], C[3]], [C[0], C[3]]]; P.forEach((p, i) => { const j = (i + 1) % 4; m.flat(f, [[...p, 27.42], [...P[j], 27.42], [...Q[j], 27.62], [...Q[i], 27.62]], [(p[0] + P[j][0]) / 2 - 5.675, (p[1] + P[j][1]) / 2 + 3.175, 0.6], GOLD); }); }
  S(...C, 27.4, 28.76, CEMENT, 0.06); if (!fine) return; S(5.2, 6.15, -3.62, -2.72, south(-3.62) - 0.05, south(-3.62) + 0.1, of('sheet', 0x8c9094)); 
  for (const [u, o, cowl] of [[5.7, -3.04, true], [5.66, -3.32, false]]) { const [x, , z] = f.at(u, o, 0); m.mesh.lathe({ x, z, sides: near ? 16 : 8, rings: [[0.13, 28.74], [0.115, 28.8], [0.108, 29.2], [0.125, 29.22], [0.125, 29.27], [0.09, 29.27]], ...CLAY }); if (cowl) m.mesh.lathe({ x, z, sides: 14, rings: [[0.075, 29.25], [0.075, 29.35], [0.15, 29.36], [0.15, 29.385], [0.03, 29.42], [0.001, 29.42]], ...BLACK }); }
}

// Black iron railings along [u, o, foot] points in f: round-headed posts, two rails close together at the top, thin bars.
export function iron(m, f, line, high = 1.05) {
  if (m.level < 1) return; for (let i = 1; i < line.length; i++) {
    const [a, p, y] = line[i - 1], [b, q, z] = line[i], l = Math.hypot(b - a, q - p), at = (t, h) => f.at(a + (b - a) * t, p + (q - p) * t, y + (z - y) * t + h), bar = (s, t, r, n = 6) => m.mesh.bar(s, t, r, BLACK, m.level > 2 ? n : 4), n = Math.max(1, Math.round(l / (m.level > 1 ? 0.115 : 0.4)));
    bar(at(0, high), at(1, high), 0.024, 10); bar(at(0, high - 0.13), at(1, high - 0.13), 0.012); bar(at(0, 0.09), at(1, 0.09), 0.016); for (let k = 1; k < n; k++) bar(at(k / n, 0.09), at(k / n, high - 0.13), 0.0085, 5);
    for (const t of i === 1 ? [0, 1] : [1]) { bar(at(t, -0.06), at(t, high + 0.03), 0.034, 10); if (m.level > 2) { const [x, h, w] = at(t, high + 0.03); m.mesh.lathe({ x, z: w, sides: 10, rings: [[0.034, h - 0.02], [0.048, h + 0.015], [0.034, h + 0.05], [0.001, h + 0.06]], ...BLACK }); } }
  }
}

// The garden over the gate: a level lawn held up behind the walls, higher than the lane by a storey; the railings at its edges; the iron steps into the yard behind the cottage.
const TOP = 23.62, LAWN = [[0, 0.02], [-2.1, 0.0], [-6.2, 0.4], [-7.6, -5.6], [-8.6, -9.5], [-6, -12], [0.2, -12], [-0.05, -7.15], [0, -5.9]], TURFS = [0x5d7034, 0x66793a, 0x556730, 0x6d7f3f].map((c) => of('render', c));
function garden(m) {
  const f = G, fine = m.level > 1, inside = (u, o) => { let odd = false; for (let i = 0, j = LAWN.length - 1; i < LAWN.length; j = i++) { const [a, p] = LAWN[i], [b, q] = LAWN[j]; if (p > o !== q > o && u < a + ((b - a) * (o - p)) / (q - p)) odd = !odd; } return odd; };
  const c = [-3.6, -5]; LAWN.forEach((p, i) => { const q = LAWN[(i + 1) % LAWN.length]; m.flat(f, [[...p, TOP], [...q, TOP], [...c, TOP + 0.12]], [0, 0, 1], { ...TURFS[0], whole: true }); });
  for (const i of [7, 6]) { const [a, p] = LAWN[i], [b, q] = LAWN[(i + 1) % LAWN.length], A = f.at(a, p, 0), B = f.at(b, q, 0), l = Math.hypot(b - a, q - p), g = new Frame(B[0], B[2], A[0] - B[0], A[2] - B[2]); for (const k of [g, g.back(l, 0)]) if (k.at(0, 1, 0) && ((k.at(l / 2, 0.5, 0)[0] - f.at(3, -8, 0)[0]) ** 2 + (k.at(l / 2, 0.5, 0)[2] - f.at(3, -8, 0)[2]) ** 2 < (k.at(l / 2, -0.5, 0)[0] - f.at(3, -8, 0)[0]) ** 2 + (k.at(l / 2, -0.5, 0)[2] - f.at(3, -8, 0)[2]) ** 2)) granite(m, k, { u0: 0, u1: l, y0: 20.2, top: [[0, TOP + 0.03], [l, TOP + 0.03]] }, 'coursed', { ...OLD, seed: 70 + i }); }
  iron(m, f, [[-0.1, -4.7, TOP + 0.5], [-0.12, -7.1, TOP + 0.5]], 1.05); iron(m, f, [[-0.12, -7.1, TOP + 0.5], [1.5, -7.12, TOP + 0.5]], 1.05); iron(m, f, [[-0.25, -0.75, TOP + 0.45], [-2.1, -0.5, TOP + 0.55], [-3.9, -0.3, TOP + 0.55]], 1.1);
  if (m.level < 1) return; // the steps, of chequered iron
  { const n = 14, P = of('sheet', 0x5d666c); block(m, f, 0.0, 1.5, -8.15, -7.2, TOP + 0.36, TOP + 0.42, P, { back: true }); for (let i = 0; i < n; i++) { const u = 1.5 + i * 0.21, y = TOP + 0.36 - (i + 1) * 0.2; m.box(f, u, u + 0.24, -8.1, -7.25, y - 0.03, y, P, { under: true, back: true }); } for (const o of [-8.13, -7.22]) m.mesh.bar(f.at(1.5, o, TOP + 0.3), f.at(1.5 + n * 0.21, o, TOP + 0.3 - n * 0.2), 0.05, BLACK, 4); iron(m, f, [[1.5, -7.22, TOP + 0.42], [1.5 + n * 0.21, -7.22, 21.25]], 1.0); }
  if (!fine) return; for (let i = 0; i < 16; i++) { const u = -0.35 - i * 0.2, o = -2.45 - 0.55 * Math.sin(i * 0.22) + 0.06 * chance(i), r = 0.15 + 0.09 * chance(i * 3.3); boulder(m, f, u, o, TOP + 0.12 + 0.05 * chance(i * 1.7), [r * 1.6, r * 1.3, r * 1.25], chance(i) * 3, i + 80, { tones: [0x9d8468, 0xa99074, 0x8c7864].map(lin) }); } // the stones that hold the bed by the door
  const soil = of('concrete', 0x3f3128); m.flat(f, [[-0.2, -2.3, TOP + 0.2], [-0.2, -0.3, TOP + 0.3], [-3.6, -0.2, TOP + 0.3], [-3.5, -2.9, TOP + 0.18], [-1.8, -3.0, TOP + 0.17]], [0, 0, 1], soil); m.flat(f, [[-0.04, -3.95, TOP + 0.135], [-0.04, -2.5, TOP + 0.135], [-1.0, -2.6, TOP + 0.135], [-1.2, -3.6, TOP + 0.135]], [0, 0, 1], of('concrete', 0x9b9184));
  { const n = 220; for (let i = 0; i < n; i++) { const u = -8.5 + 8.4 * chance(i * 1.3), o = -11.8 + 9 * chance(i * 2.9 + 4); if (!inside(u, o)) continue; for (let k = 0; k < 7; k++) { const [x, , z] = f.at(u + 0.35 * chance(i * 7 + k), o + 0.35 * chance(i * 3 + k * 5), 0), h = 0.045 + 0.05 * chance(i + k * 3), t = 6.28 * chance(i * 5 + k), a = 0.035 * Math.cos(t), b = 0.035 * Math.sin(t), y = TOP + 0.1; m.mesh.blade([[x - a, y - 0.06, z - b], [x + a, y - 0.06, z + b], [x + b * 0.7, y + h, z - a * 0.7]], [0, 1, 0], TURFS[(i + k) % 4], [0.8, 0.8, 1.15]); } } }
}

// By the lane west of it: a garden wall that turns the corner, three great boulders from the beach along its top there, and stones set on edge along the rest of the way up the hill (P1363, P325, P327).
export const CORNER = new Frame(54.6, -645.65, 0.05, 1); // u from the corner up the hill, o out to the west
function wall(m) {
  const f = CORNER, how = { ...OLD, high: [0.12, 0.23], long: [0.12, 0.3], split: 0.1, joint: 0.012, tones: OLD.tones.map((t) => t.map((v) => v * 1.1)) }, B = of('concrete', 0x968d7f), some = m.level > 0.5;
  lineWall(m, f, [[4.4, 0.2], [6.5, 0.35], [10.8, -2.4], [12.2, -4.1]], { foot: 20.4, top: [23.05, 24.6], wide: 0.6, seed: 91, how, sides: [1, -1], cap: STONE }); lineWall(m, f, [[0.1, -0.1], [4.4, 0.2]], { foot: 20.4, top: [23.05, 23.05], wide: 0.6, seed: 98, how, cap: STONE }); lineWall(m, f, [[1.15, -4.95], [0.85, -3.4], [0.6, -1.9], [0.42, -0.1]], { foot: 20.4, top: [22.7, 23.05], wide: 0.6, seed: 95, how, cap: STONE });
  if (!some) return; const near = m.level > 2, T = { tones: [B.color, lin(0x8d8475), lin(0x9e9688)], lichen: { color: lin(0xd2cfc4), much: 0.14 } };
  [[0.16, -0.12, 0.66], [0.78, 0.04, 0.72], [1.46, 0.08, 0.66]].forEach(([u, o, l], i) => boulder(m, f, u, o, 23.2, [l, 0.6, 0.46], 0.15 * (i - 1), 3 + i * 2.7, T)); if (m.level < 1) return;
  for (let u = 1.9, i = 0; u < 11.8; i++) { const w = 0.2 + 0.24 * chance(i * 3.1), o = u < 6.5 ? -0.1 + (u / 6.5) * 0.45 : u < 10.8 ? 0.35 - ((u - 6.5) / 4.3) * 2.75 : -2.4 - (u - 10.8) * 1.2, h = u < 4.6 ? 0.2 + 0.08 * chance(i * 5.7) : 0.4 + 0.25 * chance(i * 5.7); boulder(m, f, u + w / 2, o, 23.05 + (Math.max(0, u - 4.4) / 8.2) * 1.55 + h * 0.25, [w * 1.05, 0.42, h], 0.2 * (chance(i) - 0.5), i + 20, T); u += w * (near ? 1.1 : 1.25); }
}
// The bank held up behind that corner, level with the cottage's upper floor: earth under a thick growth of agapanthus.
function bank(m) {
  const P = [[54.9, -645.2, 22.75], [57.2, -645.1, 22.8], [59.6, -644.5, 22.85], [60.3, -643.6, 23.3], [61.0, -640.4, 23.95], [61.6, -637.2, 24.2], [58, -635.4, 24.4], [54.8, -638, 24.1], [54.8, -641.4, 23.2]], C = [57.8, -641, 23.75], look = of('concrete', 0x4f5532); P.forEach((p, i) => { const q = P[(i + 1) % P.length]; m.mesh.poly([p, C, q].map(([x, z, y]) => [x, y, z]), { ...look, whole: true }); m.mesh.poly([p, C, q].reverse().map(([x, z, y]) => [x, y, z]), { ...look, whole: true }); });
}
// The information board across the lane, on two posts before the next wall; that wall's own stones set on edge (P325).
function board(m) {
  const f = new Frame(43.05, -645.2, 0.25, 0.97), B = (a, b, p, q, y, z, k) => block(m, f, a, b, p, q, y, z, k, { back: true, c: 0.008 }), way = ([u, o, y]) => [u, o, y - (o + 0.3) * 0.55]; if (m.level < 1) return; void B;
  const face = new Frame(43.0, -645.35, 0.2, 1), F = m.level > 1 ? face.back(2.0, 0) : face.back(2.0, 0); for (const u of [0.3, 1.7]) block(m, F, u - 0.05, u + 0.05, -0.05, 0.05, 21.6, 23.12, BLACK, { back: true }); block(m, F, 0, 2.0, -0.42, 0.42, 23.16, 23.21, BLACK, { back: true, way }); if (m.level > 1) { const q = (a, b, p, r, c) => { const pts = [[a, p, 0], [b, p, 0], [b, r, 0], [a, r, 0]].map(([u, o]) => way([u, o, 23.216])); m.flat(F, pts, [0, 0.5, 1], gloss(c)); }; q(0.05, 1.95, -0.37, 0.37, 0xdfe6e6); q(0.08, 1.92, -0.34, -0.2, 0x2f7f9c); q(0.1, 0.9, -0.15, 0.32, 0x6ba6b8); q(0.98, 1.4, -0.15, 0.1, 0xb98f6a); q(1.47, 1.9, -0.15, 0.3, 0xe9e4d4); }
  if (m.level < 1) return; const w = new Frame(42.0, -647.9, 0, 1); for (let u = 0.1, i = 0; u < 6.6; i++) { const l = 0.24 + 0.22 * chance(i * 2.7), h = 0.4 + 0.25 * chance(i * 4.1); boulder(m, w, u + l / 2, 0, 24.3 - (u / 6.6) * 0.45 + h * 0.2, [l, 0.42, h], 0, i + 50, { tones: [0x8d877b, 0x9a9487, 0x7e786c].map(lin) }); u += l * 1.2; }
}
export const GATEHOUSE_COTTAGE = { 233006742: (mesh, level, b, Maker) => { const m = new Maker(mesh, level); walls(m); roof(m); garden(m); wall(m); bank(m); board(m); grow(m, 'gatehousecottage'); } };
