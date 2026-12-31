// Peacehaven, St Mary's (P1513, from across its field; the camera solved with the house, within about 2 pixels): a white rendered bungalow, a square block under a hipped roof of brown-black slates, a lean-to
// under grey sheets at its right hand, a long flat-roofed wing at its left with the water tank on the end of it; two old cabbage palms, a telegraph pole, dark shrubs along the wall, washing on a rotary airer.
// Behind the palms its shed, grey under one slope of grey sheets.
// Not in the photograph, so judged: everything behind (shape from the laser survey), the rooms, the shed's far sides, how the palms go on at their backs.
// u runs along the front from its left corner as seen from the field, o out to the field; heights are above mean sea level.
import { plant } from '../garden.js';
import { PAINTS, block, ridge, slateEdge } from '../kit.js';
import { Frame, lin } from '../parts.js';
import { LAYER } from '../textures.js';

const F = new Frame(2233.8, -2216.8, -21.2, 13.1), O = -0.73, A = 0.5, J = 13.27, C = 21.28, B = 24.6, BACK = -9.69, WBACK = -9.4, FLAT = 29.29, EAVE = 29.5, TOP = 32.27, MID = 17.41, G = 26.8, FOOT = 25.2;
const of = (layer, hex) => ({ layer: LAYER[layer], color: lin(hex) }), gloss = (hex, as = 'white', rough) => ({ ...PAINTS[as], color: lin(hex), ...(rough && { door: rough }) });
const WALL = of('render', 0xeff0ec), UPVC = gloss(0xf6f7f7), SLATES = of('slate', 0x4b4541), HIPS = of('concrete', 0x4c4642), SHEETS = of('sheet', 0xa39e95), DARK = gloss(0x2b2829, 'black', 160), FELT = of('concrete', 0xe9e9e6), SEAM = of('concrete', 0x8f918f), SILL = of('render', 0xdcddd8), BLACK = gloss(0x1b1c1f, 'black', 130), PIPE = gloss(0xc9cac6);
const pane = (u0, u1, y0, y1, split, more) => ({ u0, u1, y0: G + y0, y1: G + y1, style: { split, ...(more?.vent && { vent: more.vent }) }, make: 'casement', paint: UPVC, frame: 0.065, deep: 0.13, sill: false, ajar: false, ...more });
const FRONT = [pane(1.53, 2.06, 0.8, 1.83, []), { u0: 2.72, u1: 3.56, y0: G + 0.02, y1: G + 2.0, style: 'door', leaf: 'glazed', paint: UPVC, deep: 0.2, sill: false }, pane(4.88, 5.95, 0.84, 1.97, [0.5]), pane(8.04, 9.13, 0.8, 1.94, [0.5]), pane(11.22, 12.31, 0.8, 1.96, [0.5])];
const MAIN = [pane(14.81, 15.95, 0.72, 2.31, [], { vent: [0.76], ajar: 0 }), pane(18.64, 19.9, 0.78, 2.31, [], { vent: [0.79], ajar: 0 })];
const slab = (m, f, pts, out, look) => m.flat(f, pts, out, { ...look, whole: true });

function house(m) {
  const f = F, rim = FLAT + (m.level > 1 ? -0.04 : 0.028), some = m.level > 0.5, fine = m.level > 1, near = m.level > 2, hole = (h) => (some ? h : []), rear = f.back(0, 0), L = f.across(A, 0, -1), R = f.across(B, 0, 1);
  // the front runs on in one plane from the wing to the lean-to; the lean-to's roof falls to the right
  m.wall(f, { u0: A, u1: J, o: O, y0: FOOT, top: [[A, rim], [J, rim]], look: WALL, holes: hole(FRONT) }); m.wall(f, { u0: J, u1: C, o: O, y0: FOOT, top: [[J, EAVE - 0.02], [C, EAVE - 0.02]], look: WALL, holes: hole(MAIN) });
  const low = 28.72, fall = (EAVE - 0.03 - low) / (B - C), y = (u) => EAVE - 0.03 - (u - C) * fall, lb = -7.5; m.wall(f, { u0: C, u1: B, o: O, y0: FOOT, top: [[C, y(C) - 0.06], [B, y(B) - 0.06]], look: WALL });
  m.wall(rear, { u0: -B, u1: -C, o: -lb, y0: FOOT, top: [[-B, y(B) - 0.06], [-C, y(C) - 0.06]], look: WALL }); m.wall(f.across(C, 0, 1), { u0: -lb, u1: -BACK, y0: FOOT, top: [[-lb, EAVE - 0.02], [-BACK, EAVE - 0.02]], look: WALL });
  // its end: an open porch, dark inside, with a low wall, a doorway and a small window beyond
  const dark = { style: null, sill: false, deep: 0.16 }; m.wall(R, { u0: -O, u1: -lb, y0: FOOT, top: [[-O, low - 0.06], [-lb, low - 0.06]], look: WALL, holes: some ? [{ ...dark, u0: 2.33, u1: 4.3, y0: G + 0.83, y1: 28.6 }, { ...dark, u0: 4.32, u1: 5.02, y0: G - 0.1, y1: 28.6 }, pane(6.2, 7.2, 0.83, 1.79, [0.5])] : [] });
  if (some) { m.flat(R, [[2.2, -1.9, FOOT], [5.1, -1.9, FOOT], [5.1, -1.9, 29], [2.2, -1.9, 29]], [0, 1, 0], of('render', 0x4b4843)); for (const [u, s] of [[2.2, 1], [5.1, -1]]) m.flat(R, [[u, 0, FOOT], [u, -1.9, FOOT], [u, -1.9, 29], [u, 0, 28.62]], [s, 0, 0], of('render', 0x57544e)); m.flat(R, [[2.2, 0, G - 0.12], [5.1, 0, G - 0.12], [5.1, -1.9, G - 0.12], [2.2, -1.9, G - 0.12]], [0, 0, 1], of('concrete', 0x6b675f)); m.flat(R, [[2.2, -0.16, 28.62], [5.1, -0.16, 28.62], [5.1, -1.9, 28.95], [2.2, -1.9, 28.95]], [0, 0, -1], of('boards', 0x4a4038)); }
  if (near) m.door(R, -1.86, { u0: 3.9, u1: 4.75, y0: G - 0.1, y1: G + 1.88, kind: 'boards', look: gloss(0x56605e), step: false });
  // the backs
  m.wall(L, { u0: WBACK, u1: O, y0: FOOT, top: [[WBACK, rim], [O, rim]], look: WALL, holes: hole([pane(-6.4, -5.3, 0.7, 1.9, [0.5])]) });
  m.wall(rear, { u0: -J, u1: -A, o: -WBACK, y0: FOOT - 0.4, top: [[-J, rim], [-A, rim]], look: WALL, holes: hole([pane(-11.8, -10.4, 0.6, 1.9, [0.5]), { u0: -8.4, u1: -7.5, y0: 26.0, y1: 28.1, style: 'door', leaf: 'half', paint: UPVC, deep: 0.13, sill: false }, pane(-5.6, -4.2, 0.6, 1.9, [0.5]), pane(-2.6, -1.6, 0.6, 1.9, [])]) });
  m.wall(rear, { u0: -C, u1: -J, o: -BACK, y0: FOOT - 0.4, top: [[-C, EAVE - 0.02], [-J, EAVE - 0.02]], look: WALL, holes: hole([pane(-20.2, -18.5, 0.6, 1.95, [0.5]), pane(-16.2, -14.6, 0.6, 1.95, [0.5])]) });
  if (WBACK > BACK) m.wall(f.across(J, 0, -1), { u0: BACK, u1: WBACK, y0: FOOT, top: [[BACK, EAVE - 0.02], [WBACK, EAVE - 0.02]], look: WALL });
  m.wall(f.across(J, 0, -1), { u0: WBACK, u1: O, y0: FLAT - 0.1, top: [[WBACK, EAVE], [O, EAVE]], look: WALL });
  if (fine) for (const h of [...FRONT.filter((w) => w.leaf == null && w.u0 > 3), ...MAIN]) m.box(f, h.u0 - 0.08, h.u1 + 0.08, O - 0.01, O + 0.07, h.y0 - 0.12, h.y0 + 0.004, SILL, { under: true }); // thick painted sills

  // the hipped roof: a short ridge running back from the field
  const g = f.across(MID, 0, 1), o0 = -O + -0.08, o1 = -BACK + 0.08, T = 0.05, hip = { left: 3.42, right: 3.54 }, e0 = -(MID - J) - 0.06, e1 = C - MID + 0.06, ye = EAVE + T, P = [[o0, e1, ye], [o1, e1, ye], [o1, e0, ye], [o0, e0, ye]], p0 = [o0 + hip.left, 0, TOP], p1 = [o1 - hip.right, 0, TOP]; // g: u goes back from the field, o to the right
  slab(m, g, [P[0], P[1], p1, p0], [0, 1, 1], SLATES); slab(m, g, [P[2], P[3], p0, p1], [0, -1, 1], SLATES); slab(m, g, [P[3], P[0], p0], [-1, 0, 1], SLATES); slab(m, g, [P[1], P[2], p1], [1, 0, 1], SLATES);
  if (some) { for (const [a, b, out] of [[P[0], P[1], [0, 1, 0]], [P[2], P[3], [0, -1, 0]], [P[3], P[0], [-1, 0, 0]], [P[1], P[2], [1, 0, 0]]]) { m.flat(g, [a, b, [b[0], b[1], ye - 0.035], [a[0], a[1], ye - 0.035]], out, HIPS); m.flat(g, [[a[0], a[1], ye - 0.035], [b[0], b[1], ye - 0.035], [b[0], b[1], EAVE - 0.09], [a[0], a[1], EAVE - 0.09]], out, WALL); } }
  if (fine) { const cap = near ? 8 : 5; for (const [c, t] of [[P[0], p0], [P[3], p0], [P[1], p1], [P[2], p1]]) { if (!near) { m.mesh.bar(g.at(...c), g.at(...t), 0.06, HIPS, cap); continue; } const n = 12; for (let i = 0; i < n; i++) { const q = (k) => g.at(...c.map((v, j) => v + (t[j] - v) * k)); m.mesh.bar(q(i / n), q((i + 1.004) / n), 0.075, i % 3 ? HIPS : of('concrete', 0x574f4a), cap); } } ridge(m, g, p0[0], p1[0], 0, TOP + 0.05, 0.68, HIPS, { r: 0.1 }); }
  if (near) { const s = (TOP - EAVE) / (C - MID); slateEdge(m, g, o0, o1, e1, ye, s, SLATES); }

  // the lean-to's sheets, laid in two lengths, on a dark board
  const top = [C - 0.02, EAVE + 0.045], end = B + 0.12, r = (u) => y(u) + 0.02, q0 = O + 0.09, q1 = lb - 0.1;
  slab(m, f, [[top[0], q0, r(top[0])], [end, q0, r(end)], [end, q1, r(end)], [top[0], q1, r(top[0])]], [fall, 0, 1], SHEETS); if (some) { slab(m, f, [[C, q0, r(C)], [end, q0, r(end)], [end, q0, r(end) - 0.15], [C, q0, r(C) - 0.15]], [0, 1, 0], DARK); m.flat(f, [[end, q0, r(end)], [end, q1, r(end)], [end, q1, r(end) - 0.17], [end, q0, r(end) - 0.17]], [1, 0, 0], DARK); m.flat(f, [[B, q0, r(end) - 0.17], [end, q0, r(end) - 0.17], [end, q1, r(end) - 0.17], [B, q1, r(end) - 0.17]], [0, 0, -1], DARK); m.flat(f, [[C, q1, r(C)], [end, q1, r(end)], [end, q1, r(end) - 0.15], [C, q1, r(C) - 0.15]], [0, -1, 0], DARK); }
  if (near) { m.flat(f, [[(C + end) / 2, q0 - 0.01, r((C + end) / 2) + 0.012], [end + 0.02, q0 - 0.01, r(end) + 0.012], [end + 0.02, q1, r(end) + 0.012], [(C + end) / 2, q1, r((C + end) / 2) + 0.012]], [fall, 0, 1], SHEETS); m.mesh.bar(f.at(C, O, EAVE + 0.02), f.at(C, lb, EAVE + 0.02), 0.035, of('concrete', 0xb9b6ae), 6); }

  // the wing's flat roof: white felt with its joints, a dark gutter along the front, a rain hopper with a bent pipe, a vent and the round black tank
  m.box(f, A - 0.1, J, WBACK - 0.1, O + 0.03, FLAT - 0.1, FLAT + 0.03, FELT, { under: true, back: true }); if (some) m.box(f, A - 0.12, J - 0.02, O + 0.025, O + 0.11, FLAT - 0.1, FLAT + 0.01, DARK, { under: true });
  if (some) for (const [a, b, p, q] of [[A - 0.135, A - 0.1, WBACK - 0.1, O + 0.11], [A - 0.1, J, WBACK - 0.135, WBACK - 0.1]]) m.box(f, a, b, p, q, FLAT - 0.1, FLAT + 0.045, DARK, { under: true, back: true });
  if (fine) for (const u of [3.4, 6.4, 9.4, 12.2]) m.box(f, u - 0.02, u + 0.02, WBACK, O, FLAT + 0.03, FLAT + 0.038, SEAM);
  if (fine) {
    const n = near ? 40 : 14, [x, , z] = f.at(1.14, -1.42, 0), t = FLAT + 0.03; m.mesh.lathe({ x, z, sides: n, rings: [[0.52, t], [0.54, t + 0.2], [0.565, t + 0.22], [0.57, t + 0.26], [0.555, t + 0.28], [0.58, t + 0.54], [0.61, t + 0.55], [0.61, t + 0.6], [0.56, t + 0.62], [0.2, t + 0.65], [0.001, t + 0.655]], ...BLACK });
    m.mesh.bar(f.at(2.85, -1.6, t), f.at(2.85, -1.6, t + 0.44), 0.05, PIPE, near ? 14 : 6); if (near) m.mesh.bar(f.at(2.85, -1.6, t + 0.44), f.at(2.85, -1.6, t + 0.52), 0.075, BLACK, 14);
    const run = [[5.8, O + 0.06, FLAT + 0.2], [5.83, O + 0.07, FLAT - 0.06], [6.2, O + 0.09, FLAT - 0.24], [6.22, O + 0.09, FLAT - 0.68]]; for (let i = 1; i < run.length; i++) m.mesh.bar(f.at(...run[i - 1]), f.at(...run[i]), 0.036, BLACK, near ? 10 : 5); if (near) for (const p of run.slice(1, 3)) m.mesh.lathe({ x: f.at(...p)[0], z: f.at(...p)[2], sides: 10, rings: [[0.001, p[2] - 0.05], [0.045, p[2] - 0.02], [0.045, p[2] + 0.02], [0.001, p[2] + 0.05]], ...BLACK });
  }
  // the stack, dark with soot and lichen, on the slope over the wing
  if (some) { const u = 14.55, o = -4.5, base = 30.1, stone = of('render', 0x4b423e); if (near) { block(m, f, u - 0.25, u + 0.25, o - 0.25, o + 0.25, base, 32.06, stone, { back: true, c: 0.03 }); block(m, f, u - 0.28, u + 0.28, o - 0.28, o + 0.28, 32.02, 32.12, stone, { back: true, c: 0.02 }); const [x, , z] = f.at(u, o, 0); m.mesh.lathe({ x, z, sides: 18, rings: [[0.17, 32.11], [0.14, 32.16], [0.12, 32.34], [0.145, 32.36], [0.145, 32.42], [0.09, 32.42], [0.08, 32.2]], ...of('render', 0x4f3f38) }); } else m.box(f, u - 0.22, u + 0.22, o - 0.22, o + 0.22, base, 32.15, stone, { back: true }); }
}

// Washing on a rotary airer before the second window: a folding frame on a pole, lines round its four arms, two towels, a bath sheet and small things.
function washing(m) {
  if (m.level < 2) return; const f = F, near = m.level > 2, u = 21.3, o = 2.0, y = 28.52, [x, , z] = f.at(u, o, 0), ALU = gloss(0xb9bcbd), pt = (a, r, h) => f.at(u + Math.cos(a) * r, o + Math.sin(a) * r, h), arms = [0, 1.571, 3.142, 4.712], line = gloss(0xdfe6ea), high = (r) => y - 0.42 + r * 0.5;
  m.mesh.bar([x, 26.7, z], [x, y + 0.05, z], 0.022, ALU, near ? 10 : 5); for (const a of arms) { m.mesh.bar([x, y - 0.42, z], pt(a, 1.82, high(1.82)), 0.012, ALU, near ? 6 : 4); if (near) m.mesh.bar([x, y - 0.02, z], pt(a, 0.7, high(0.7)), 0.008, ALU, 5); }
  if (near) for (const r of [0.6, 0.9, 1.2, 1.5, 1.8]) for (let i = 0; i < 4; i++) m.mesh.bar(pt(arms[i], r, high(r)), pt(arms[(i + 1) % 4], r, high(r)), 0.0025, line, 3);
  const cloth = (a, b, r, long, hex, wave = 0.03) => { // hung over the side toward the photograph between two shares of its length, a little folded
    const P = pt(arms[1], r, 0), Q = pt(arms[0], r, 0), g = new Frame(P[0], P[2], Q[0] - P[0], Q[2] - P[2]), W = Math.hypot(Q[0] - P[0], Q[2] - P[2]), h = high(r) + 0.004, n = near ? 14 : 2, look = of('render', hex), k = (i) => W * (a + ((b - a) * i) / n), d = (i, t) => Math.sin(i * 1.7 + a * 9) * wave * (0.2 + t);
    for (let i = 0; i < n; i++) for (const [t0, t1] of near ? [[0, 0.33], [0.33, 0.66], [0.66, 1]] : [[0, 1]]) for (const s of [1, -1]) m.flat(g, [[k(i), d(i, t0) + s * 0.003, h - long * t0], [k(i + 1), d(i + 1, t0) + s * 0.003, h - long * t0], [k(i + 1), d(i + 1, t1) + s * 0.003, h - long * t1], [k(i), d(i, t1) + s * 0.003, h - long * t1]], [0, s, 0], look);
  };
  cloth(0.18, 0.35, 1.8, 1.05, 0x8fc0d8); cloth(0.53, 0.77, 1.8, 1.45, 0xf0efec); cloth(0.76, 0.97, 1.5, 1.05, 0xa98a68);
  if (near) { for (let i = 0; i < 2; i++) cloth(0.06 + i * 0.05, 0.1 + i * 0.05, 1.8, 0.24 + 0.08 * i, 0xd9dadb, 0.012); for (let i = 0; i < 6; i++) cloth(0.37 + i * 0.055, 0.41 + i * 0.055, 1.8 - 0.3 * (i > 2), 0.22 + 0.08 * ((i * 7) % 3), [0x22242a, 0x2c3040, 0x1d1d20][i % 3], 0.012); }
}

// Heads of leaves [x, z, y, across], as the photograph has them from the front and as many again behind.
const BIG = [[2219.3,-2226.0,37.4,1.03],[2220.8,-2226.1,37.8,1.03],[2219.2,-2224.9,37.4,1.03],[2220.8,-2224.6,37.8,1.03],[2218.7,-2224.2,37.0,0.91],[2221.2,-2224.2,37.4,0.91],[2217.4,-2226.1,36.2,1.25],[2217.7,-2225.0,36.3,1.37],[2222.3,-2224.7,36.7,1.37],[2218.9,-2222.9,36.3,1.37],[2217.8,-2224.6,35.8,1.25],[2222.2,-2224.4,36.2,1.25],[2218.9,-2223.6,36.0,1.14],[2218.2,-2227.5,35.3,1.37],[2221.9,-2227.5,35.4,1.37],[2217.2,-2226.7,35.0,1.25],[2222.9,-2226.6,35.5,1.25],[2219.2,-2228.4,34.3,1.25],[2220.9,-2228.6,34.5,1.25],[2218.1,-2227.8,34.4,1.14],[2217.9,-2225.7,35.5,1.37],[2222.2,-2225.7,35.9,1.37],[2218.7,-2223.3,35.4,1.48],[2221.1,-2223.2,35.4,1.48],[2218.9,-2222.6,34.6,1.48],[2220.7,-2222.6,34.9,1.48],[2218.4,-2224.1,34.8,1.6],[2218.2,-2225.4,34.6,1.6],[2221.8,-2225.3,35.1,1.6],[2217.3,-2226.3,34.2,1.48],[2222.8,-2226.1,34.3,1.48],[2218.9,-2227.2,34.2,1.37],[2221.2,-2227.1,34.4,1.37],[2216.8,-2225.0,33.8,1.6],[2218.4,-2223.6,33.9,1.48],[2221.4,-2223.5,34.1,1.48],[2218.3,-2222.8,33.7,1.37],[2221.3,-2222.7,34.0,1.37],[2219.2,-2228.5,33.4,1.14],[2219.8,-2227.7,32.1,1.25],[2218.7,-2227.2,33.2,1.25],[2221.4,-2227.4,33.2,1.25],[2218.6,-2226.1,33.2,1.48],[2221.5,-2226.2,33.0,1.48],[2218.7,-2224.5,33.0,1.48],[2221.2,-2224.4,32.7,1.48],[2218.7,-2223.4,32.7,1.37],[2219.0,-2225.3,32.4,1.37],[2221.0,-2225.0,32.2,1.37],[2218.8,-2224.1,32.1,1.14],[2221.1,-2224.1,32.2,1.14]];
const SMALL = [[2221.4,-2221.4,32.9,1.2],[2222.1,-2221.6,32.6,1.2],[2220.9,-2221.2,32.1,1.32],[2222.6,-2220.8,31.9,1.32],[2221.1,-2222.1,32.4,1.32],[2222.6,-2222.2,32.5,1.32],[2221.2,-2222.7,31.6,1.32],[2221.0,-2220.8,31.5,1.32],[2222.3,-2220.6,31.3,1.32],[2220.8,-2221.8,31.3,1.44],[2222.8,-2221.7,30.9,1.44],[2220.8,-2220.5,30.8,0.96],[2222.4,-2220.0,30.6,0.96],[2221.4,-2222.4,30.6,1.32],[2220.5,-2221.6,30.1,1.32],[2223.0,-2221.4,29.9,1.32],[2221.3,-2221.2,29.3,1.32],[2222.2,-2221.2,29.4,1.32],[2221.0,-2222.1,29.6,1.32],[2222.7,-2222.1,29.3,1.32]];
function palms(m) { // two old cabbage palms, each many trunks from one root, with leaves from the top down to a man's height
  if (m.level < 2) { // from afar each is one dark mass from the ground up, as broad at the foot as its trunks together
    for (const [x, z, rings] of [[2219.95, -2225.4, [[1.15, 27.4], [1.9, 31.4], [2.9, 33.4], [3.1, 35.2], [1.7, 37.4], [0.05, 38.0]]], [2221.8, -2221.9, [[0.75, 27.3], [1.2, 29.2], [1.5, 31.2], [0.8, 32.4], [0.05, 33.0]]]]) m.mesh.lathe({ x, z, sides: 7, rings, layer: LAYER.render, color: lin(0x3d4a28) });
    return; }
  const near = m.level > 2, bark = of('concrete', 0x352d26), old = of('concrete', 0x2a241f), sides = near ? 7 : 3;
  for (const [heads, x, z, y] of [[BIG, 2219.95, -2225.4, 27.8], [SMALL, 2221.8, -2221.9, 27.5]]) {
    const big = heads === BIG, few = heads.filter(([hx], i) => (near ? !(big && hx > 2221 && i % 2) : i % 4 === 0)), n = big ? 15 : 8, stems = Array.from({ length: n }, (_, i) => { const a = i * 2.4 + 0.6, r = (big ? 0.85 : 0.45) * Math.sqrt((i + 0.4) / n), lean = big ? 2.2 : 1.7; return { a: [x + Math.cos(a) * r, y - 0.3, z + Math.sin(a) * r], b: [x + Math.cos(a) * r * lean, y + (big ? 3.7 : 1.9) + (i % 4) * 0.4, z + Math.sin(a) * r * lean], r: (big ? 0.115 : 0.08) + 0.035 * (i % 2) }; });
    for (const s of stems) m.mesh.bar(s.a, s.b, s.r, old, sides + (near ? 2 : 0));
    for (const [hx, hz, hy, w] of few) { // each head's limb leaves the nearest trunk, runs out and turns up to it
      const s = stems.reduce((p, q) => (Math.hypot(q.b[0] - hx, q.b[2] - hz) < Math.hypot(p.b[0] - hx, p.b[2] - hz) ? q : p)), t = [hx, hy - 0.1 * w, hz], up = Math.max(0.35, (hy - s.b[1]) * 0.5), from = hy < s.b[1] + 0.8 ? s.a.map((v, i) => v + (s.b[i] - v) * 0.5) : s.b, knee = [from[0] + (hx - from[0]) * 0.72, from[1] + (from === s.b ? Math.min(up, hy - from[1] - 0.2) : (hy - from[1]) * 0.62), from[2] + (hz - from[2]) * 0.72];
      m.mesh.bar(from, knee, big ? 0.08 : 0.065, bark, sides); m.mesh.bar(knee, t, 0.06, bark, sides);
    }
    plant(m.mesh, few.map(([hx, hz, hy, w], i) => { const low = hy < y + (big ? 7.4 : 4); return [low ? 'shadecrown' : 'darkcrown', hx, hz, hy, w * (near ? (low ? 1.75 : hy > y + 8.9 ? 1.2 : 1.45) : 2.2), i * 1.3, 0]; }), near ? m.level : 1, true);
    if (near && big) plant(m.mesh, Array.from({ length: 9 }, (_, i) => ['shadecrown', x + Math.cos(i * 2.1) * (0.5 + 0.09 * i), z + Math.sin(i * 2.1) * (0.5 + 0.09 * i), 29.0 + i * 0.42, 1.9, i, 0]), m.level, true); // dead leaves hung among the trunks
    if (near) plant(m.mesh, heads.filter((_, i) => i % 12 === 4).map(([hx, hz, hy]) => ['plume', hx + 0.3, hz, hy - 0.5, 0.42, 0, 0]), m.level, true); // flower heads gone over
  }
}

function garden(m) {
  const near = m.level > 2; if (m.level < 1) return; const f = F, [x, , z] = f.at(-0.05, 0.93, 0), wood = of('concrete', 0x5f574d);
  m.mesh.bar([x, 26.4, z], [x, 35.2, z], 0.11, wood, near ? 14 : 5); // the telegraph pole, a pale cover over the cable down its side, an iron at its head
  if (near) { const [a, , b] = f.at(0.1, 1.0, 0); m.mesh.bar([a, 26.7, b], [a, 30.4, b], 0.03, PIPE, 8); m.box(f, -0.35, 0.25, 0.88, 0.98, 34.75, 34.83, of('concrete', 0x77787a), { under: true, back: true }); for (const u of [-0.3, 0.2]) { const [c, , d] = f.at(u, 0.93, 0); m.mesh.lathe({ x: c, z: d, sides: 10, rings: [[0.03, 34.83], [0.045, 34.88], [0.03, 34.93], [0.04, 34.97], [0.001, 35.0]], ...gloss(0xe4e2da) }); } }
  const grow = (kind, u, o, size, up = 0, y = 26.75) => { const [px, , pz] = f.at(u, o, 0); return [kind, px, pz, y, size, u * 3 + o, up]; };
  plant(m.mesh, [ // a mixed bank of evergreens by the pole, dark shrubs against the wall, sword leaves at the smaller palm's foot
    grow('laurel', -0.7, 1.7, 1.7, 0.1), grow('laurel', 0.5, 1.5, 2.0, 0.2), grow('leafy', 1.6, 1.3, 1.75, 0.05), grow('leafy', 2.5, 1.1, 1.5), grow('leafy', 3.2, 0.8, 1.1), grow('laurel', 0.2, 0.0, 1.7, 0.6), grow('laurel', -1.5, 1.2, 1.4),
    grow('rosemary', 4.35, 0.05, 1.2), grow('rosemary', 5.1, 0.0, 1.05), grow('rosemary', 5.9, -0.05, 0.6), grow('rosemary', 9.9, -0.1, 0.65), grow('rosemary', 10.7, 0.0, 0.75), grow('rosemary', 11.6, 0.0, 1.0), grow('rosemary', 12.5, 0.05, 1.25), grow('rosemary', 13.5, 0.1, 1.45), grow('rosemary', 14.3, 0.1, 1.25), grow('rosemary', 15.5, 0.0, 0.85), grow('rosemary', 16.2, 0.0, 0.7),
    grow('laurel', 26.0, -3.4, 1.5), grow('laurel', 26.4, -2.2, 1.3), grow('laurel', 26.5, -4.8, 1.6),
  ], near ? m.level : m.level > 1 ? 1 : 0.5, true);
  plant(m.mesh, [['flax', 2221.1, -2221.4, 27.7, 1.6, 0, 0], ['flax', 2220.4, -2222.3, 27.8, 1.2, 0, 0], ['laurel', 2219.0, -2223.6, 27.8, 1.2, 0, 0], ['rosemary', 2218.5, -2225.8, 28.0, 1.0, 0, 0], ['rosemary', 2218.7, -2224.6, 27.9, 0.9, 0, 0]].map((r) => (r[0] === 'flax' ? ['straps', ...r.slice(1, 4), r[4] * 1.3, 0, 0] : r)), near ? m.level : m.level > 1 ? 1 : 0.5, true);
}

// The shed behind the palms: grey walls, one slope of grey sheets falling away from the field, and a dark doorway toward it.
function shed(m) {
  const some = m.level > 0.5, p = new Frame(2246.0, -2226.2, -6.5, 4.1), l = 7.7, w = 6.6, hi = 29.8, lo = 28.6, foot = 25.9, look = of('render', 0x9a968c), hole = (h) => (some ? h : []);
  m.wall(p, { u0: 0, u1: l, o: 0, y0: foot, top: [[0, hi], [l, hi]], look, holes: hole([pane(3.0, 4.3, 0.9, 1.9, [0.5])]) });
  m.wall(p.back(0, 0), { u0: -l, u1: 0, o: w, y0: foot, top: [[-l, lo], [0, lo]], look }); m.wall(p.across(0, 0, -1), { u0: -w, u1: 0, y0: foot, top: [[-w, lo], [0, hi]], look }); const side = p.across(l, 0, 1); m.wall(side, { u0: 0, u1: w, y0: foot, top: [[0, hi], [w, lo]], look, holes: hole([{ u0: 4.6, u1: 5.6, y0: 26.3, y1: 28.45, style: null, sill: false, deep: 0.6 }]) }); if (some) m.flat(side, [[4.5, -0.6, 26], [5.7, -0.6, 26], [5.7, -0.6, 28.7], [4.5, -0.6, 28.7]], [0, 1, 0], of('boards', 0x2b2a28));
  const y = (o) => hi + 0.04 + (o / w) * (hi - lo), a = -0.15, b = l + 0.15, o0 = 0.2, o1 = -w - 0.2; slab(m, p, [[a, o0, y(o0)], [b, o0, y(o0)], [b, o1, y(o1)], [a, o1, y(o1)]], [0, -(hi - lo) / w, 1], SHEETS);
  if (some) { m.flat(p, [[a, o0, y(o0)], [b, o0, y(o0)], [b, o0, y(o0) - 0.14], [a, o0, y(o0) - 0.14]], [0, 1, 0], SEAM); for (const [u, s] of [[a, -1], [b, 1]]) m.flat(p, [[u, o0, y(o0)], [u, o1, y(o1)], [u, o1, y(o1) - 0.14], [u, o0, y(o0) - 0.14]], [s, 0, 0], SEAM); m.flat(p, [[a, o0, y(o0) - 0.14], [b, o0, y(o0) - 0.14], [b, 0, y(0) - 0.14], [a, 0, y(0) - 0.14]], [0, 0, -1], SEAM); }
}

export const PEACEHAVEN = { 233419594: (mesh, level, b, Maker) => { const m = new Maker(mesh, level); house(m); washing(m); palms(m); garden(m); }, 1311289934: (mesh, level, b, Maker) => shed(new Maker(mesh, level)) };
