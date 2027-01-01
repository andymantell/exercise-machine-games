// What stands round the Parish Church, Hugh Town (stmaryschurch.js, whose frame M is used: u along its front to the south, o out to the west): the wall along Church Road that bends round the corner, the steps up to the door under an iron arch with a lantern, the lead cisterns,
// the planting along the wall's head (P394, P395, P1143), and the hall behind (w241993160: P394, P395). Judged: how the hall's walls are made, and the wall's far end round the corner, which trees hide.
import { chance } from '../kit.js';
import { Frame } from '../parts.js';
import { sward } from '../thicket.js';
import { gloss, hexes, lineAt, of } from '../kit/basics.js';
import { leadCistern } from '../kit/church.js';
import { kerbBollard, lampPost, noticeCase } from '../kit/fittings.js';
import { lanternArch, spearGate } from '../kit/metal.js';
import { domedTree, hedgeAlong, set } from '../kit/planting.js';
import { seamedPyramid } from '../kit/roofs.js';
import { barGate, cobbleTopWall, pyramidPier, roughWall } from '../kit/yardwalls.js';

const RUBBLE = { high: [0.17, 0.33], long: [0.24, 0.7], rag: 0.04, joint: 0.018, split: 0.5, vary: 0.26, swell: 0.014, look: of('coursed', 0x7b756a), mortar: of('concrete', 0x8a8375), tones: hexes([0x6f6b62, 0x777265, 0x67635b, 0x7f796c, 0x6c675e, 0x5f5c55, 0x847c6c]) };
const CAP = of('concrete', 0x7f7a6e), STEP = of('concrete', 0x6f6a60), TIMBER = of('boards', 0x6b3f2a), EARTH = of('concrete', 0x545233), BLACK = gloss(0x17181a, 'black');
const GATE = [5.38, 7.4], HEAD = 10.5, PAVE = lineAt([[-8, 9.5], [-4, 9.5], [2, 9.45], [6, 9.38], [12, 9.25], [16, 9.3], [20, 9.55], [24, 9.5], [30, 9.55]]);
const LEFT = [[-6.15, 8.2], [5.3, 8.35]], RIGHT = [[7.48, 8.42], [11.6, 8.5], [12.8, 8.2], [14, 7.25], [15.2, 5.75], [16.4, 4.6], [17.6, 3.2], [18.8, 1.9], [20, 0.6], [21.2, -0.75], [22.5, -1.8], [24.5, -2.9], [26.5, -3.7], [28.6, -4.4]];
const away = (line, d) => line.map(([u, o], i) => { const [a, p] = line[Math.max(0, i - 1)], [b, q] = line[Math.min(line.length - 1, i + 1)], l = Math.hypot(b - a, q - p); return [u + ((q - p) / l) * d, o - ((b - a) / l) * d]; }); // the same line, d metres in from the road

function walls(m, M) {
  const full = (line) => line.map(([u, o]) => [u, o, PAVE(u), HEAD]), fine = m.level > 1;
  roughWall(m, M, full(LEFT), { how: RUBBLE, cap: false, thick: 0.4, seed: 3 }); roughWall(m, M, full(RIGHT), { how: RUBBLE, cap: false, thick: 0.4, seed: 7 }); roughWall(m, M, [[-6.15, -4.5, 10.3, 11.2], [-6.15, 0.5, 10.1, 10.75], [-6.35, 7.8, 9.6, 10.5]], { how: { ...RUBBLE, tones: hexes([0x5f5b53, 0x6b665c, 0x56534c, 0x746f63]), look: of('coursed', 0x67635a) }, cap: false, thick: -0.4, seed: 11 });
  for (const line of [LEFT, RIGHT]) { const a = away(line, -0.05), b = away(line, 0.45); for (let i = 1; i < line.length; i++) { const q = (p, y) => [...p, y]; m.flat(M, [q(a[i - 1], HEAD + 0.06), q(a[i], HEAD + 0.06), q(b[i], HEAD + 0.06), q(b[i - 1], HEAD + 0.06)], [0, 0, 1], CAP); m.flat(M, [q(a[i - 1], HEAD - 0.06), q(a[i], HEAD - 0.06), q(a[i], HEAD + 0.06), q(a[i - 1], HEAD + 0.06)], [line[i - 1][1] - line[i][1], line[i][0] - line[i - 1][0], 0], CAP); } }
  for (const [u, o, w, y, top, s] of [[-9.8, 4.4, 0.42, 9.8, 10.75, 2], [-9.35, 1.8, 0.5, 10.0, 11.0, 3]]) pyramidPier(m, M, u, o, w, y, top, top + 0.14, s);
  roughWall(m, M, [[-6.62, 8.26, 9.4, 10.72], [-6.14, 8.26, 9.4, 10.72]], { how: RUBBLE, cap: false, thick: 0.5, seed: 13 }); m.box(M, -6.66, -6.1, 7.72, 8.3, 10.68, 10.82, CAP, { under: true, back: true }); // the corner
  { const A = M.at(-9.8, 4.4, 0), B = M.at(-9.35, 1.8, 0); barGate(m, new Frame(A[0], A[2], B[0] - A[0], B[2] - A[2]), 0.3, 2.3, 0, 9.95, { posts: [false, false], rope: false }); } // the field gate on the lane north of the church
  if (m.level > 0) pyramidPier(m, M, 5.16, 8.12, 0.3, 10.3, 10.62, 10.98, 4); if (m.level > 0.5) cobbleTopWall(m, M, [[16.9, 1.6], [18.2, 0.35], [19.6, -1.15], [21, -2.7], [22.4, -3.9], [24.6, -5.0]], { foot: () => 10.95, high: 0.95, wide: 0.5, seed: 5 });
  // the raised ground between the wall and the church, sloping down to the wall's head
  for (const line of [LEFT, RIGHT]) { const a = away(line, 0.38), b = away(line, 1.9), c = away(line, 4.2); for (let i = 1; i < line.length; i++) for (const [p, q, y, z] of [[a, b, HEAD - 0.02, 10.84], [b, c, 10.84, 11.0]]) m.flat(M, [[...p[i - 1], y], [...p[i], y], [...q[i], z], [...q[i - 1], z]], [0, 0, 1], EARTH); }
  if (m.level > 2) { const ring = (line) => [...away(line, 0.5), ...away(line, 4.0).reverse()], floor = (u, o) => { const d = (u < 13 ? 8.3 : 99) - o; return d < 1.9 ? HEAD + Math.max(0, d - 0.38) * 0.22 : d < 90 ? 10.84 + Math.min(1, (d - 1.9) / 2.3) * 0.16 : 10.9; }; sward(m, M, { ring: ring(LEFT), floor, many: 260, high: [0.03, 0.1], seed: 2 }); sward(m, M, { ring: ring(RIGHT.slice(0, 3)), floor, many: 260, high: [0.03, 0.1], seed: 4 }); }
  // nine steps of granite up from the pavement, between low cheeks
  const [a, b] = GATE, n = 9, y0 = PAVE(6.4), rise = (11.0 - y0) / n; for (let i = 0; i < n; i++) m.box(M, a - 0.05, b + 0.05, 3.9, 8.3 - i * 0.34, y0 + rise * i - (i ? 0.04 : 0.3), y0 + rise * (i + 1), { ...STEP, color: STEP.color.map((v) => v * (0.9 + 0.2 * chance(i * 3.3))) }); m.box(M, a - 0.05, b + 0.05, 0.3, 5.4, 10.8, 11.02, of('concrete', 0x8b8678));
  for (const u of [a - 0.02, b + 0.02]) m.flat(M, [[u, 8.35, y0 - 0.2], [u, 5.0, y0 - 0.2], [u, 5.0, 11.02], [u, 7.6, HEAD + 0.02], [u, 8.35, HEAD + 0.02]], [u > 6 ? -1 : 1, 0, 0], RUBBLE.look);
  if (!fine) return; for (const [u, o0, o1] of [[7.16, 8.05, 5.2], [5.5, 7.0, 5.2]]) { const up = (o) => y0 + rise * Math.max(0, (8.3 - o) / 0.34) + 0.95, rail = (p, q, r) => m.mesh.bar(M.at(...p), M.at(...q), r, TIMBER, m.level > 2 ? 8 : 4); rail([u, o0, up(o0)], [u, o1, Math.min(12.0, up(o1))], 0.045); for (const o of [o0 - 0.05, (o0 + o1) / 2, o1 + 0.05]) rail([u, o, up(o) - 1.0], [u, o, Math.min(12.0, up(o))], 0.045); }
  lanternArch(m, M, { u0: a - 0.03, u1: b + 0.05, o: 8.12, y0: 9.4, shoulder: 11.2, top: 12.42 }); for (const [u, s] of [[a + 0.05, 1], [b - 0.05, -1]]) { const g = M.across(u, 0, s), k = Math.sign((g.at(1, 0, 0)[0] - g.at(0, 0, 0)[0]) * M.n[0] + (g.at(1, 0, 0)[2] - g.at(0, 0, 0)[2]) * M.n[1]), p = k * 7.15, q = k * 8.1; spearGate(m, g, Math.min(p, q), Math.max(p, q), 0, 10.0, 11.0, { look: BLACK }); } // its two leaves, folded back against the cheeks
  const [x, , z] = M.at(0, 8.42, 0), W = new Frame(x, z, ...M.t); noticeCase(m, W, { u0: 7.68, u1: 9.2, y0: 9.44, y1: 10.38, deep: 0.1, w: 0.07, look: gloss(0x5e2a20, 'brown'), papers: [[0.01, 0.31, 0xdfe5e2], [0.35, 0.65, 0xcfe0dc], [0.69, 0.99, 0xe4e6e0]] }); for (const u of [8.17, 8.7]) m.box(W, u - 0.03, u + 0.03, 0.05, 0.1, 9.5, 10.32, gloss(0x5e2a20, 'brown')); m.box(M, 4.5, 5.04, 8.3, 8.37, 10.14, 10.42, BLACK, { under: true });
}

function planting(m, M) {
  const near = m.level > 2, rows = [], put = (kind, u, o, size, y = null, turn = 0) => rows.push([kind, u, o, y ?? (o > 7.9 && u < 12 ? 10.5 : 10.62), size, turn]), soft = [];
  for (const [u, s] of [[2.3, 0.95], [2.8, 1.05], [3.3, 0.8], [3.8, 0.75], [4.3, 0.9], [4.8, 1.05], [9.5, 0.7], [10.0, 0.8], [10.5, 0.6], [-0.9, 0.55], [-1.6, 0.6], [-2.3, 0.5], [-2.9, 0.55]]) put('gazania', u, 8.1, s, 10.52); for (const [u, s] of [[2.6, 0.6], [2.95, 0.5], [4.6, 0.55], [9.95, 0.6]]) put('gazania', u, 8.42, s, 10.15); // some of it hanging over the wall
  for (const [u, o, s] of [[-3.9, 7.6, 0.6], [-3.5, 7.8, 0.6], [-3.1, 7.7, 0.55], [-1.2, 7.8, 0.75], [-0.6, 7.8, 0.8], [0.0, 7.8, 0.6], [7.9, 7.9, 0.6], [-0.9, 7.7, 0.7], [-0.3, 7.6, 0.62], [0.9, 7.6, 0.5], [1.5, 7.7, 0.45], [7.95, 7.4, 0.5], [10.9, 7.7, 0.45], [15.9, 4.4, 0.7], [16.9, 3.4, 0.75], [18.3, 1.8, 0.6]]) put('lushstraps', u, o, s, 10.58); for (const [u, o] of [[4.1, 7.0], [4.75, 6.6], [10.4, 6.6], [13.3, 6.6], [19.2, 0.6]]) put('agapanthus', u, o, 0.85, 10.75);
  for (const [u, o, s] of [[12.4, 7.3, 1.3], [13.2, 6.7, 1.25], [14.6, 5.5, 1.1], [15.6, 4.3, 0.9]]) put('greenflax', u, o, s * 0.5, 10.65); for (const [u, o, s] of [[12.7, 7.5, 1.35], [13.6, 6.7, 1.2], [14.9, 5.2, 1.15], [17.6, 2.4, 1.0], [20.4, -0.5, 1.0]]) soft.push(['tussock', u, o, 10.6, s]);
  for (const [u, o, s] of [[-5.4, 7.4, 1.0], [-4.7, 7.2, 1.1], [-5.7, 6.4, 0.9]]) put('roundbush', u, o, s, 10.6); for (const [u, o, s] of [[13.8, 0.6, 1.2], [14.3, -0.6, 1.4], [14.2, 2.0, 1.0], [14.6, -3.8, 1.5]]) put('roundbush', u, o, s, 11.0); for (const u of [21.6, 23.2, 24.9, 26.4, 27.9]) put('roundbush', u, u < 23 ? -2.5 : -4.3 - (u - 24) * 0.3, 1.1, 10.7);
  const weeds = [[-0.9, 0.3], [0.7, 0.25], [3.4, 0.3], [4.1, 0.34], [4.8, 0.4], [7.75, 0.36], [8.5, 0.4], [9.3, 0.35], [10.5, 0.25], [11.2, 0.3], [13.7, 0.3], [15.9, 0.35], [17.4, 0.3]]; if (near) for (const [u, s] of weeds) { const o = lineAt([...LEFT, ...RIGHT])(u) + 0.12; soft.push([chance(u) < 0.5 ? 'tuft' : 'leafy', u, o, PAVE(u) - 0.02, s]); }
  set(m, M, m.level > 1 ? [...rows, ...soft] : m.level > 0.5 ? rows.filter((r) => r[4] >= 0.9) : []); if (m.level > 0.5) hedgeAlong(m, M, [[-23, 8.5], [-18, 8.5], [-13.5, 8.5], [-10.2, 4.9]], 9.6, { high: 1.15, wide: 1.1 });
}

export function frontGarden(m, M) {
  walls(m, M); leadCistern(m, M, { u0: 2.05, u1: 3.62, o0: 0.15, o1: 0.95, y0: 11.0, y1: 11.68, seed: 3 }); leadCistern(m, M, { u0: 8.75, u1: 11.2, o0: 0.15, o1: 0.95, y0: 11.0, y1: 11.68, panels: 6, seed: 5 }); planting(m, M); { const [x, , z] = M.at(-2.7, 5.4, 0); domedTree(m, [x, z, 10.95], { r: 2.75, high: 5.85, clear: 0.75, seed: 4 }); }
  lampPost(m, M, 12.55, 6.5, 10.7, { high: 4.95 }); for (const u of [2.35, 4.5]) kerbBollard(m, M, u, 16.5, 9.02);
}

// The hall: a low metal roof on four sides under a glazed lantern, its eaves out over dark timber walls with a band of glass.
const HALL = { u0: 19.1, u1: 28.95, o0: -29.1, o1: -19.9, eave: 13.36, floor: 11.7 }, BOARD = of('boards', 0x4b3a2e), FRAME = gloss(0x55412f, 'brown'), PANE = 0.85;
export function churchHall(m, M) {
  const h = HALL, c = [(h.u0 + h.u1) / 2, (h.o0 + h.o1) / 2], r = 1.08, top = 15.02, cap = 15.5, fine = m.level > 1; seamedPyramid(m, M, { ...h, head: { u0: c[0] - r, u1: c[0] + r, o0: c[1] - r, o1: c[1] + r, y: top } });
  m.flat(M, [[h.u0, h.o1, h.eave - 0.14], [h.u1, h.o1, h.eave - 0.14], [h.u1, h.o0, h.eave - 0.14], [h.u0, h.o0, h.eave - 0.14]], [0, 0, -1], of('boards', 0x5a4636));
  const box = (u0, u1, o0, o1) => [[u0, o1, u1, o1], [u1, o1, u1, o0], [u1, o0, u0, o0], [u0, o0, u0, o1]].map(([a, p, b, q]) => { const A = M.at(a, p, 0), B = M.at(b, q, 0); return { f: new Frame(A[0], A[2], B[0] - A[0], B[2] - A[2]), long: Math.hypot(b - a, q - p) }; });
  box(h.u0 + PANE, h.u1 - PANE, h.o0 + PANE, h.o1 - PANE).forEach(({ f, long: L }, i) => { const n = 5, W = (L - 0.4) / n, holes = Array.from({ length: n }, (_, k) => ({ u0: 0.2 + W * k + 0.1, u1: 0.2 + W * (k + 1) - 0.1, y0: i === 0 && k === 2 ? h.floor + 0.05 : h.floor + 0.55, y1: h.eave - 0.3, style: i === 0 && k === 2 ? 'door' : 2, leaf: 'glazed', paint: FRAME, frame: i === 0 && k === 2 ? FRAME : 0.06, sill: false, deep: 0.08 })); m.wall(f, { u0: 0, u1: L, y0: h.floor - 0.6, top: [[0, h.eave - 0.1], [L, h.eave - 0.1]], look: BOARD, holes: m.level > 0.5 ? holes : [] }); });
  box(c[0] - r + 0.06, c[0] + r - 0.06, c[1] - r + 0.06, c[1] + r - 0.06).forEach(({ f, long: L }) => m.wall(f, { u0: 0, u1: L, y0: top - 0.15, top: [[0, cap], [L, cap]], look: of('boards', 0x7a5a40), holes: [{ u0: 0.14, u1: L - 0.14, y0: top + 0.06, y1: cap - 0.04, style: fine ? 3 : 'one', paint: FRAME, sill: false, deep: 0.05 }] }));
  const e = r + 0.34, K = of('concrete', 0x5b6168); m.box(M, c[0] - e, c[0] + e, c[1] - e, c[1] + e, cap - 0.01, cap + 0.12, K, { under: true, back: true }); m.box(M, c[0] - 0.7, c[0] + 0.7, c[1] - 0.7, c[1] + 0.7, cap + 0.12, cap + 0.24, K, { back: true });
}
