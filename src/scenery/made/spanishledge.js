// Spanish Ledge, Hugh Street, Hugh Town: two joined houses of squared granite by the Town Hall (P1361, P1396 and P1495, one picture cropped three ways; P1372; the end wall and the stacks from
// the Park, P401; P306). Solved with three cameras together. To the street two storeys under a white board, six dormers flush with the wall breaking up through it, two doors under round heads.
// Behind the front slope both roofs are flat: the laser survey has them level, 8 to 12 m back.
// The house on the left (OpenStreetMap 992434212) is the wider, of bigger stones over a foot of dark cement; the one on the right (992434208) is of smaller ones. Its ground stands a little lower.
// Not seen, so judged: the backs, the far end, the rooms, how thick the front wall is behind the doors. The cheeks of the dormers are dark slate as in P1361; in P1372 and P401 they are white.
// u runs along the front from left to right as seen from the street, o out from it; heights are above mean sea level.
import { PAINTS, archDoor, archHoles, ashlar, block, brickStack, hippedDormer, slateEdge } from '../kit.js';
import { LAYER } from '../textures.js';
import { Frame, lin } from '../parts.js';

const F = new Frame(319.5, -520.9, -0.88377, -0.46791);
const of = (layer, hex) => ({ layer: LAYER[layer], color: lin(hex) }), gloss = (hex, as = 'white') => ({ ...PAINTS[as], color: lin(hex) });
const PAINT = gloss(0xf4f5f3), BOARD = gloss(0xeceeec), PLUM = gloss(0x4b2a2c, 'black'), CREAM = of('render', 0xe9e2ca), REVEAL = of('render', 0xe4e2d8), TAR = of('render', 0x4d4c45), END = of('render', 0xc4bca9), BACK = of('render', 0xd8d2c2), STEP = of('concrete', 0x77736a), SILL = of('slate', 0x3d3e3c), BLACK = gloss(0x1b1c1e, 'black'), GREY = gloss(0x8d9296, 'grey');
const BIG = [0x817d77, 0x88847e, 0x797670, 0x8e8a83, 0x7e7a74, 0x827d75, 0x797773, 0x807973].map(lin), SMALL = [0x817d75, 0x87837a, 0x77736c, 0x7d786d, 0x8e8a81, 0x74716a, 0x7e766e].map(lin), WALL = of('squared', 0x858179), MORTAR = of('concrete', 0x73706a);
const SLATE = of('slate', 0x53565a), HUNG = of('slate', 0x3f454c), FLAT = of('concrete', 0x8b8f90), BRICKS = [0x7b574c, 0x8a6356, 0x6d4d44, 0x815b4f, 0x7b6059].map((c) => of('concrete', c)), JOINT = of('concrete', 0x9a8f80), POT = of('concrete', 0x6a3f3a), LEAD = gloss(0x9aa0a4, 'grey');
const FOOT = 3.5, HEAD = 9.95, W = 16.65, MID = 8.06, FALL = 0.757, slope = (o) => 10.14 + (0.12 - o) * FALL, back = (y) => 0.12 - (y - 10.14) / FALL;
const sash = (u0, u1, y0, y1, net) => ({ u0, u1, y0, y1, style: { split: [], grid: [2, 2], net }, make: 'sash', paint: PAINT, frame: 0.115, deep: 0.02, ajar: false, sill: false });
const HOUSES = [
  { from: 0, to: MID, windows: [sash(1.49, 2.36, 7.49, 8.81), sash(3.63, 4.5, 7.49, 8.81), sash(5.96, 6.83, 7.48, 8.8), sash(1.49, 2.35, 5.19, 6.49, true), sash(5.83, 6.9, 4.73, 6.48, true)], door: { u0: 3.68, u1: 4.51, y0: 4.36, y1: 6.25, spring: 6.24, foot: 4.15 }, dormers: [1.915, 4.03, 6.335], stones: { tones: BIG, high: [0.17, 0.4], long: [0.24, 1.0], seed: 41 } },
  { from: MID, to: W, windows: [sash(9.79, 10.64, 7.47, 8.79, true), sash(11.98, 12.83, 7.48, 8.8), sash(14.31, 15.13, 7.47, 8.8, 'full'), sash(9.8, 10.65, 5.15, 6.47, true), sash(14.34, 15.16, 5.14, 6.47, true)], door: { u0: 12.03, u1: 12.88, y0: 4.37, y1: 6.2, spring: 6.21, foot: 4.12 }, dormers: [10.14, 12.27, 14.6], stones: { tones: SMALL, high: [0.12, 0.29], long: [0.16, 0.72], seed: 57, low: 4.35 } },
];

function front(m, h) {
  const f = F, some = m.level > 0.5, fine = m.level > 1, near = m.level > 2, box = (a, b, p, q, y, z, look, more) => m.box(f, a, b, p, q, y, z, look, { under: true, ...more });
  const slots = fine ? h.dormers.map((c) => ({ u0: c - 0.31, u1: c + 0.31, y0: 9.72, y1: HEAD, style: null, sill: false, deep: 0.02 })) : [];
  ashlar(m, f, { u0: h.from, u1: h.to, y0: FOOT, top: [[h.from, HEAD], [h.to, HEAD]], holes: [...h.windows, ...archHoles(h.door), ...slots] }, { look: WALL, mortar: MORTAR, joint: 0.006, rag: 0.032, vary: 0.2, swell: 0.014, ...h.stones });
  if (some) for (const { u0, u1, y0 } of h.windows) box(u0 - 0.09, u1 + 0.09, -0.03, 0.085, y0 - 0.05, y0, SILL);
  archDoor(m, f, 0.01, { ...h.door, look: CREAM, reveal: REVEAL, paint: PLUM, sill: STEP, lock: 'right' });
  if (some) { const d = h.door; box(d.u0 - 0.47, d.u1 + 0.36, -0.02, 0.42, FOOT, d.foot, STEP); }
  // the white board under the slates, let in between the dormers
  if (some) { let a = h.from; for (const c of [...h.dormers, null]) { const b = c === null ? h.to : c - 0.335; box(a, b, -0.02, 0.05, 9.91, 10.09, BOARD); a = c + 0.335; } }
  for (const c of h.dormers) hippedDormer(m, f, 0.02, { a0: c - 0.415, a1: c + 0.415, u0: c - 0.335, u1: c + 0.335, y0: 9.69, step: 10.2, eave: 10.77, rise: 0.4, glass: [c - 0.225, c + 0.225, 9.85, 10.61], roof: slope, look: PAINT, cheeks: HUNG, cover: SLATE });
  if (near) { let a = h.from; for (const c of [...h.dormers, null]) { const b = c === null ? h.to : c - 0.345; slateEdge(m, f, a, b, 0.14, slope(0.14), FALL, SLATE); a = c + 0.345; } }
}

// The slates of one house: the slope to the street with a short upright verge at each end and a hip above it, a like slope down each side, and the flat behind.
function roof(m, { u0, u1, r0, r1, top, v0, v1, deep, deep1 = deep, dormers }) {
  const f = F, fine = m.level > 1, o = back(top), e = 0.14, y = slope(e), q0 = back(v0), q1 = back(v1), T = top - 0.1;
  // in strips, for it stops short above each dormer
  const line = [[u0, v0], [r0, top], [r1, top], [u1, v1]], head = (u) => { const i = Math.max(1, line.findIndex(([a]) => a >= u - 1e-6)), [a, p] = line[i - 1], [b, q] = line[i]; return p + ((q - p) * (u - a)) / (b - a); };
  const cuts = [u0, u1, r0, r1, ...dormers.flatMap((c) => [c - 0.34, c + 0.34])].sort((a, b) => a - b);
  cuts.slice(1).forEach((b, i) => {
    const a = cuts[i], p = dormers.some((c) => Math.abs((a + b) / 2 - c) < 0.33) ? back(10.77) : e, h = slope(p), q = head(a), r = head(b); m.flat(f, [[a, p, h], [b, p, h], [b, back(r), r], [a, back(q), q]], [0, FALL, 1], { ...SLATE, whole: true });
    if (p === e) { m.flat(f, [[a, e, y - 0.05], [b, e, y - 0.05], [b, e, y], [a, e, y]], [0, 1, 0], HUNG); m.flat(f, [[a, e, y - 0.05], [b, e, y - 0.05], [b, 0, y - 0.02], [a, 0, y - 0.02]], [0, 0, -1], HUNG); }
  });
  m.flat(f, [[u0, q0, v0], [r0, o, top], [r0, -deep, T], [u0, -deep, v0]], [-1, 0, 1], SLATE); m.flat(f, [[u1, q1, v1], [r1, o, top], [r1, -deep1, T], [u1, -deep1, v1]], [1, 0, 1], SLATE);
  m.flat(f, [[r0, o, T], [r1, o, T], [r1, -deep1, T], [r0, -deep1, T]], [0, 0, 1], FLAT); if (deep > deep1) m.flat(f, [[r0, -deep1, T], [r1 - 0.14, -deep1, T], [r1 - 0.14, -deep, T], [r0, -deep, T]], [0, 0, 1], FLAT);
  if (fine) { const bar = (a, b, r, look) => m.mesh.bar(f.at(...a), f.at(...b), r, look, m.level > 2 ? 8 : 5); bar([r0, o, top], [r1, o, top], 0.045, LEAD); bar([u0, q0, v0], [r0, o, top], 0.03, SLATE); bar([u1, q1, v1], [r1, o, top], 0.03, SLATE); }
}

const pane = (u0, u1, y0, y1) => ({ u0, u1, y0, y1, style: { split: [], grid: [2, 2] }, make: 'sash', paint: PAINT, frame: 0.08, deep: 0.1, ajar: false }), rows = (us) => us.flatMap((u) => [pane(u - 0.45, u + 0.45, 7.5, 8.8), pane(u - 0.4, u + 0.4, 9.9, 11.0)]);
const stack = (m, u, o, l, y0, y1, seed, pots) => brickStack(m, F, { u, o, w: 0.43, l, y0, y1, bricks: BRICKS, mortar: JOINT, pots, clay: POT, foot: 0.25, footing: LEAD, seed });
const bars = (m) => (a, b, r, look, n = 5) => m.mesh.bar(F.at(...a), F.at(...b), r, look, n);

function left(m) {
  const f = F, some = m.level > 0.5, B = f.back(0, 0), box = (a, b, p, q, y, z, look, more) => m.box(f, a, b, p, q, y, z, look, { under: true, ...more });
  for (const [a, b, y] of [[0, 3.54, 4.62], [4.65, 7.62, 4.63]]) box(a, b, -0.02, 0.045, FOOT, y, TAR); // a skirt of dark cement along its foot, broken by the door
  roof(m, { u0: -0.04, u1: MID, r0: 1.24, r1: 6.74, top: 12.2, v0: 10.83, v1: 10.84, deep: 11.9, deep1: 9, dormers: HOUSES[0].dormers });
  // the end towards the Town Hall, in pale cement with a cable across it; the back; a low flat-roofed room behind
  m.wall(f.across(0, 0, -1), { u0: -11.9, u1: 0, y0: FOOT, top: [[-11.9, 10.83], [-0.79, 10.83], [0, 10.1]], look: END });
  m.wall(B, { u0: -6.6, u1: 0, o: 11.9, y0: FOOT, top: [[-6.6, 12.1], [-1.24, 12.1], [0, 10.83]], look: BACK, holes: rows([-5.2, -2.3]) }); m.wall(f.across(6.6, 0, 1), { u0: 9, u1: 11.9, y0: FOOT, top: [[9, 12.1], [11.9, 12.1]], look: BACK });
  m.wall(B, { u0: -MID, u1: -6.6, o: 9, y0: FOOT, top: [[-MID, 10.84], [-6.74, 12.1], [-6.6, 12.1]], look: BACK }); m.wall(f.across(MID, 0, 1), { u0: 8.4, u1: 9, y0: FOOT, top: [[8.4, 10.84], [9, 10.84]], look: BACK });
  if (some) m.box(B, -6.66, -1.2, 11.86, 12.0, 11.98, 12.16, PAINT, { under: true });
  box(0, 6.1, -13.1, -11.9, FOOT, 6.95, BACK, { back: true });
  stack(m, 0.29, -2.84, 1.07, 10.7, 12.53, 3, 4); stack(m, 8.26, -2.47, 1.42, 10.8, 12.53, 5, 4);
  if (m.level < 3) return;
  const bar = bars(m); for (const [u, o, y, z] of [[0.75, -3.3, 11.6, 13.62], [7.82, -3.35, 11.4, 13.52]]) { // two aerials on their poles
    bar([u, o, y], [u, o, z], 0.018, GREY, 6); bar([u - 0.28, o, z - 0.12], [u + 0.34, o, z - 0.06], 0.008, GREY); for (let i = 0; i < 7; i++) bar([u - 0.26 + i * 0.095, o, z - 0.27 + i * 0.009], [u - 0.26 + i * 0.095, o, z + 0.03 + i * 0.009], 0.004, GREY, 4);
    bar([u - 0.2, o, z - 0.72], [u + 0.3, o, z - 0.68], 0.007, GREY); for (let i = 0; i < 5; i++) bar([u - 0.18 + i * 0.11, o, z - 0.85], [u - 0.18 + i * 0.11, o, z - 0.57], 0.004, GREY, 4);
  }
  bar([0.4, -3.3, 12.3], [0.77, -3.3, 12.34], 0.014, GREY); bar([-0.02, -0.05, 8.92], [-0.02, -1.4, 8.96], 0.012, BLACK); bar([-0.02, -1.4, 8.96], [-0.02, -4.2, 8.86], 0.012, BLACK); bar([-0.02, -0.4, 8.93], [-0.02, -0.42, 7.5], 0.012, BLACK);
}

function right(m) {
  const B = F.back(0, 0), some = m.level > 0.5, near = m.level > 2;
  roof(m, { u0: MID, u1: W + 0.05, r0: 9.32, r1: 15.04, top: 11.87, v0: 10.84, v1: 10.53, deep: 8.4, dormers: HOUSES[1].dormers });
  m.wall(F.across(W, 0, 1), { u0: 0, u1: 8.4, y0: FOOT, top: [[0, 10.1], [0.4, 10.5], [8.4, 10.5]], look: WALL });
  m.wall(B, { u0: -W, u1: -MID, o: 8.4, y0: FOOT, top: [[-W, 10.5], [-15.04, 11.77], [-9.32, 11.77], [-MID, 10.84]], look: BACK, holes: rows([-14.3, -12.2, -10.1]) });
  if (some) m.box(B, -15.1, -9.3, 8.36, 8.5, 11.65, 11.83, PAINT, { under: true });
  stack(m, 16.36, -2.56, 1.07, 10.4, 12.56, 7, 3);
  if (m.level > 1) { const bar = bars(m), n = near ? 12 : 6; bar([16.36, -3.05, 12.5], [16.36, -3.05, 12.92], 0.08, POT, n); bar([16.36, -3.31, 12.98], [16.36, -2.81, 12.98], 0.1, POT, n); } // its last pot carries a cowl with two mouths, level
  if (some) block(m, F, 13.51, 13.8, -0.02, 0.09, 9.53, 9.73, BLACK, { c: 0.012 }); // a black vent under the board
}

// The pavement before each house, tarmac behind a kerb of worn granite, 3 m wide by the first door and 2 m at the far end (P1361).
const KERB = [[-1.2, 3.2], [3, 3.05], [6, 3.1], [8.06, 2.95], [10.5, 2.5], [12.5, 2.15], [17.2, 2.0]], TARMAC = of('concrete', 0x6c6c6a), KERBS = [0x949086, 0x88847b, 0x9e9a8f, 0x8c867c].map((c) => of('concrete', c));
function pavement(m, from, to) {
  const f = F, out = (u) => { const i = Math.max(1, KERB.findIndex(([a]) => a >= u - 1e-6)), [a, p] = KERB[i - 1], [b, q] = KERB[i]; return p + ((q - p) * (u - a)) / (b - a); }, wall = (u) => 3.99 - 0.0072 * u, edge = (u) => 3.94 - 0.0045 * u;
  const n = m.level > 1 ? Math.round((to - from) / 0.9) : 3, at = (i) => from + ((to - from) * i) / n;
  for (let i = 0; i < n; i++) {
    const a = at(i), b = at(i + 1), p = out(a), q = out(b), look = KERBS[(i * 7) % 4]; m.flat(f, [[a, 0, wall(a)], [b, 0, wall(b)], [b, q - 0.16, edge(b)], [a, p - 0.16, edge(a)]], [0, 0, 1], { ...TARMAC, whole: true }); if (m.level < 1) continue;
    m.flat(f, [[a + 0.006, p - 0.155, edge(a) + 0.006], [b - 0.006, q - 0.155, edge(b) + 0.006], [b - 0.006, q - 0.015, edge(b)], [a + 0.006, p - 0.015, edge(a)]], [0, 0, 1], look); m.flat(f, [[a + 0.006, p - 0.015, edge(a)], [b - 0.006, q - 0.015, edge(b)], [b - 0.006, q, edge(b) - 0.3], [a + 0.006, p, edge(a) - 0.3]], [0, 1, 0], look);
  }
  if (from < 0) m.flat(f, [[from, 0, wall(from)], [from, out(from), edge(from)], [from, out(from), 3.6], [from, 0, 3.6]], [-1, 0, 0], KERBS[0]);
}

const made = (h, more) => (mesh, level, b, Maker) => { const m = new Maker(mesh, level); front(m, h); more(m); pavement(m, h.from || KERB[0][0], h.from ? KERB.at(-1)[0] : MID); };
export const SPANISH_LEDGE = { 992434212: made(HOUSES[0], left), 992434208: made(HOUSES[1], right) };
