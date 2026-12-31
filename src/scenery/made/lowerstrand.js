// Lower Strand, Hugh Town: the granite row that faces the green, from the corner by the lane westwards. A: the Man of War and, under the same roof, the bicycle hire shop (OpenStreetMap 992434255 and ..254);
// B: the small shop beside them (992434252); C: number 7 (992434253) and numbers 6 and 5 (992434233, ..234), under one long roof. P1407, P192, P320, P207, P1147, P319, P1146.
// Four street cameras and the houses' lines were solved together, with the laser survey's roofs as ties. The shops are as in P192 and P1407: the Man of War with its figurehead, its neighbour hiring out bicycles.
// Not seen, so judged: what stands behind numbers 5 and 6 (heights from the survey, windows by rule), the back of B, the rooms, how deep the shops' doorways are. Left out: the words on the hanging sign at number 5
// (P320), too soft to read; the papers in the windows and on the doors; the people; the big bins across the road.
// u runs along each front from its left end as seen from the street, o out from the wall's face; heights are above mean sea level.
import { bicycle } from '../kit-bicycle.js';
import { PAINTS, ashlar, block, brickStack, chance, chimney, glazing, gutter, hippedDormer, pipe, ridge, slateEdge } from '../kit.js';
import { LAYER } from '../textures.js';
import { Frame, lin } from '../parts.js';
import { lettering } from './lettering.js';

const A = new Frame(500.51, -585.11, -0.89229, 0.45147), B = new Frame(485.596, -577.564, -4.696, 2.471), C = new Frame(480.9, -575.093, -14.338, 5.558), AW = 16.71, BW = 5.306, CW = 15.377;
const of = (layer, hex) => ({ layer: LAYER[layer], color: lin(hex) }), gloss = (hex, as = 'white') => ({ ...PAINTS[as], color: lin(hex) });
const WHITE = gloss(0xeeefec), BROWN = gloss(0x43352c, 'brown'), GREEN = gloss(0x0b4d3e, 'green'), BRIGHT = gloss(0x149a72, 'green'), GOLD = gloss(0xd29a2c, 'varnish'), SHADE = gloss(0x0d3b2e, 'green'), ORANGE = gloss(0xd97a17, 'varnish'), YELLOW = gloss(0xe0bd62, 'cream'), SIGN = gloss(0xe59a31, 'varnish');
const PURPLE = gloss(0x4b2370, 'navy'), OAK = gloss(0x94643a, 'varnish'), DARKWOOD = gloss(0x35231f, 'brown'), REDWOOD = gloss(0x54301f, 'brown'), GUTTER = gloss(0xa3a8ab, 'grey'), NAVY = gloss(0x1f4562, 'navy'), IRON = gloss(0x26282b, 'black'), BRASS = PAINTS.varnish, NOTICE = gloss(0xe2b71f, 'cream'), PLATE = gloss(0xd7d8d4);
const STONES = [0x837d70, 0x7c766a, 0x8b8578, 0x777167, 0x807768, 0x908a7d, 0x7f786f, 0x746e65].map(lin), SQUARE = [0x988c78, 0x8d816d, 0xa1957f, 0x83796a, 0x968770, 0xa89c86, 0x8a8070].map(lin);
const ROUGH = of('rubble', 0x857c6b), COURSED = of('coursed', 0x8c7f68), MORTAR = of('concrete', 0x8d8575), DARKJOINT = of('concrete', 0x7d7363), CEMENT = of('render', 0x9c9b96), LINTEL = of('concrete', 0x8f8878), OLDBEAM = of('concrete', 0x77695c), BEAM = of('boards', 0x1f1d1c), SILL = of('concrete', 0x77746c), STEP = of('concrete', 0x8a857a);
const SLATE_A = lin(0x7f8080), SLATE_B = lin(0x5b5d60), SLATE_C = lin(0x625e58), OCHRE = lin(0x857552), CHEEK = of('slate', 0x3d4145), CHEEK_C = of('slate', 0x565a60), CAP = of('slate', 0x5d5c57), RIDGE = of('slate', 0x6d675a), VERGE = of('concrete', 0xaaa79d), RENDER = of('render', 0x8d877a), REDPOT = gloss(0xa8472f, 'red'), BRICKS = [0x6b5546, 0x74604f, 0x5f4d42, 0x7d6a58].map((c) => of('concrete', c));
const PAVING = of('concrete', 0x97948c), KERBS = [0x8c867a, 0x7f7a6f, 0x969085, 0x857f74].map((c) => of('concrete', c)), FELT = of('concrete', 0x77797a), PINE = of('boards', 0x8a7257), DARK = gloss(0x141414, 'black'), TARRED = of('concrete', 0x2b2b2c), FOOT = 3.7, KERB = 1.55;

const line = (pts, u) => { const i = Math.max(1, pts.findIndex(([a]) => a >= u - 1e-6)), [a, p] = pts[i - 1], [b, q] = pts[i]; return p + ((q - p) * (u - a)) / (b - a); };
const STREET = [[-3, 4.99], [6, 4.98], [16.71, 4.93], [22, 4.84], [27, 4.7], [33, 4.6], [60, 4.45]], A0 = 0, B0 = AW, C0 = AW + BW; // the pavement along the row, from A's corner

// One roof of two slopes: ridge at MID, falling to y at EDGE before the front wall and to rear[1] at rear[0] behind.
const slopes = (p) => ({ ...p, front: (o) => p.eave + ((p.edge - o) * (p.ridge - p.eave)) / (p.edge - p.mid), back: (o) => p.rear[1] + ((o - p.rear[0]) * (p.ridge - p.rear[1])) / (p.mid - p.rear[0]) });
const RA = slopes({ f: A, edge: 0.14, eave: 9.77, mid: -4.7, ridge: 13.43, wall: -9.7, rear: [-9.88, 9.7], slate: SLATE_A, moss: 0.35 }), RB = slopes({ f: B, edge: 0.12, eave: 9.63, mid: -4.8, ridge: 12.7, wall: -9.4, rear: [-9.55, 9.6], slate: SLATE_B, moss: 0.12 }), RC = slopes({ f: C, edge: 0.12, eave: 9.6, mid: -4.5, ridge: 12.8, wall: -8.85, rear: [-9.0, 9.65], slate: SLATE_C, moss: 0.32 });

const TURN = (C.n[0] * B.t[0] + C.n[1] * B.t[1]) / (C.n[0] * B.n[0] + C.n[1] * B.n[1]), endB = (o) => BW + TURN * o; // the row turns a little between B and C, so B is wider behind
const far = (m, f, wall, look, holes = []) => { m.wall(f, { ...wall, holes: [], look }); const o = (wall.o ?? 0) + 0.02; for (const h of holes) if (h.style && h.style !== 'door') m.window(f, o, h); else m.flat(f, [[h.u0, o, h.y0], [h.u1, o, h.y0], [h.u1, o, h.y1], [h.u0, o, h.y1]], [0, 1, 0], h.paint ?? DARK); };
const rubble = (seed) => ({ tones: STONES, look: ROUGH, mortar: MORTAR, high: [0.24, 0.46], long: [0.3, 0.95], joint: 0.01, rag: 0.045, vary: 0.13, swell: 0.02, rough: 0.024, split: 0.42, seed });
const squared = (seed) => ({ tones: SQUARE, look: COURSED, mortar: DARKJOINT, high: [0.17, 0.32], long: [0.24, 0.62], joint: 0.007, rag: 0.02, vary: 0.24, swell: 0.014, split: 0.3, seed });
function masonry(m, f, wall, how) { if (m.level < 1) far(m, f, wall, how.look, wall.holes); else ashlar(m, f, wall, how); }

// One long stone over an opening, its face broken.
function lintel(m, f, u0, u1, y0, y1, look, seed, out = 0.05) {
  if (m.level < 1) return; if (m.level < 3) { block(m, f, u0, u1, -0.1, out, y0, y1, look); return; }
  block(m, f, u0, u1, -0.12, out - 0.015, y0, y1, look, { c: 0.015 }); ashlar(m, f, { u0, u1, o: out - 0.028, y0, top: [[u0, y1], [u1, y1]] }, { tones: [look.color], look, mortar: look, high: [y1 - y0, y1 - y0], long: [90, 90], joint: 0.004, rag: 0.03, vary: 0, swell: 0.024, rough: 0.026, seed });
}

const bare = (u0, u1, y0, y1, deep = 0.05, paint) => ({ u0, u1, y0, y1, style: null, sill: false, deep, paint });
const casement = (u0, u1, y0, y1, style, paint, more) => ({ u0, u1, y0, y1, style, make: 'casement', paint, frame: 0.075, deep: 0.1, ajar: false, sill: false, ...more }), three = { split: [1 / 3, 2 / 3], grid: [1, 2] };
const sash = (u0, u1, y0, y1, grid, more) => ({ u0, u1, y0, y1, style: { split: [], grid }, make: 'sash', paint: WHITE, frame: 0.12, deep: 0.06, ajar: false, sill: false, ...more });
const pvc = (u0, u1, y0, y1, vent, more) => ({ u0, u1, y0, y1, style: { split: [], vent: [vent] }, make: 'casement', paint: WHITE, frame: 0.09, deep: 0.06, ajar: false, sill: false, ...more });
const door = (u0, u1, y0, y1, leaf, paint, more) => ({ u0, u1, y0, y1, style: 'door', leaf, paint, step: false, sill: false, deep: 0.12, ...more });

// A shop window bowed a hand forward at its middle, thin bars, `n` panes by rows, standing back in its hole from o0 at its ends.
function shopWindow(m, f, { u0, u1, y0, y1, n, rows, o0 = -0.25, rise = 0.17, look, seed = 90 }) {
  const c = (u0 + u1) / 2, at = (u, g = 0) => [u, o0 + g + rise * (1 - ((u - c) / (c - u0)) ** 2)], us = Array.from({ length: n + 1 }, (_, i) => u0 + ((u1 - u0) * i) / n);
  if (m.level < 1) { m.window(f, 0.04, { u0, u1, y0, y1, style: n, paint: look }); return; }
  for (let i = 0; i < n; i++) {
    const [a, p] = at(us[i]), [b, q] = at(us[i + 1]), P = f.at(a, p, 0), Q = f.at(b, q, 0), side = new Frame(P[0], P[2], Q[0] - P[0], Q[2] - P[2]), L = Math.hypot(b - a, q - p);
    if (m.level > 1) glazing(m, side, 0, { u0: 0, u1: L, y0: y0 + 0.02, top: [[0, y1], [L, y1]], rails: rows, look, w: 0.028, seed }); else m.window(side, 0, { u0: 0, u1: L, y0, y1, style: 'one', paint: look });
    for (const [y, z] of [[y0 - 0.045, y0 + 0.035], [y1 - 0.03, y1 + 0.045]]) { const e = [at(us[i], 0.05), at(us[i + 1], 0.05)]; m.flat(f, [[...e[0], y], [...e[1], y], [...e[1], z], [...e[0], z]], [0, 1, 0], look); m.flat(f, [[...e[0], y0 + 0.035], [...e[1], y0 + 0.035], [...at(us[i + 1], -0.03), y0 + 0.035], [...at(us[i], -0.03), y0 + 0.035]], [0, 0, 1], look); }
  }
  // the shop floor's edge under it and the soffit over it
  m.flat(f, [[u0, 0, y0 - 0.045], [u1, 0, y0 - 0.045], [u1, -0.5, y0 - 0.045], [u0, -0.5, y0 - 0.045]], [0, 0, 1], SILL); m.flat(f, [[u0, 0, y1 + 0.045], [u1, 0, y1 + 0.045], [u1, -0.5, y1 + 0.045], [u0, -0.5, y1 + 0.045]], [0, 0, -1], WHITE);
}

// A leaf standing open: hinged at u, o, turned by `t` radians from lying along +u (dir 1) or -u (-1), out from the wall.
function leaf(m, f, u, o, w, y0, y1, t, dir, how) {
  const P = f.at(u, o, 0), [e, h] = [dir * Math.cos(t), Math.sin(t)], Q = f.at(u + e * w, o + h * w, 0), g = dir > 0 ? new Frame(P[0], P[2], Q[0] - P[0], Q[2] - P[2]) : new Frame(Q[0], Q[2], P[0] - Q[0], P[2] - Q[2]);
  m.window(g, 0, { u0: 0, u1: w, y0, y1, style: 'door', step: false, plate: false, ...how }); const b = g.back(0, 0); m.window(b, 0.03, { u0: -w, u1: 0, y0, y1, style: 'door', step: false, plate: false, ...how });
}

// Slates from the ridge to the eaves, u0 to u1 (each may move with o), ochre lichen gathering at the ridge and here and there.
function slates(m, R, u0, u1, back = false) {
  const f = R.f, [e, y] = back ? R.rear : [R.edge, R.eave], T = 0.035, L = (o) => (typeof u0 === 'function' ? u0(o) : u0), H = (o) => (typeof u1 === 'function' ? u1(o) : u1), rise = (R.ridge - y) / Math.abs(e - R.mid), up = [0, back ? -rise : rise, 1];
  if (m.level < 2) m.flat(f, [[L(e), e, y + T], [H(e), e, y + T], [H(R.mid), R.mid, R.ridge + T], [L(R.mid), R.mid, R.ridge + T]], up, { layer: LAYER.slate, color: R.slate, whole: true });
  else {
    const hue = (u, o) => { const d = Math.abs(o - R.mid), n = 0.5 + 0.5 * Math.sin(u * 1.7 + o * 2.3 + 3 * Math.sin(u * 0.63 - o)), k = Math.min(0.85, R.moss * (0.9 * Math.exp(-d / 0.8) + 0.55 * n * n * n)), s = 0.92 + 0.16 * chance(Math.round(u * 3) * 1.3 + Math.round(o * 3) * 7.7); return R.slate.map((v, i) => (v * (1 - k) + OCHRE[i] * k) * s); };
    const across = Math.max(1, Math.round((H(e) - L(e)) / 0.75)), down = 8, at = (i, j) => { const o = R.mid + ((e - R.mid) * j) / down, a = L(o), u = a + ((H(o) - a) * i) / across; return [u, o, R.ridge + ((y - R.ridge) * j) / down + T]; }, spot = new Map();
    const color = (p) => spot.get(p.join()) ?? R.slate; for (let i = 0; i <= across; i++) for (let j = 0; j <= down; j++) { const q = at(i, j); spot.set(f.at(...q).join(), hue(q[0], q[1])); }
    for (let i = 0; i < across; i++) for (let j = 0; j < down; j++) m.flat(f, [at(i, j), at(i + 1, j), at(i + 1, j + 1), at(i, j + 1)], up, { layer: LAYER.slate, color, whole: true });
  }
  const s = back ? -1 : 1, w = back ? R.wall : 0; m.flat(f, [[L(e), e, y - 0.02], [H(e), e, y - 0.02], [H(e), e, y + T], [L(e), e, y + T]], [0, s, 0], CAP); if (m.level > 2) slateEdge(m, f, L(e), H(e), e, y + T, rise, { layer: LAYER.slate, color: R.slate }, { way: s });
  m.flat(f, [[L(e), e, y - 0.02], [H(e), e, y - 0.02], [H(e), w, y - 0.02], [L(e), w, y - 0.02]], [0, 0, -1], R.f === A ? BROWN : WHITE);
}
function rain(m, f, u0, u1, o, y, look, way = 1) { if (m.level > 2) { if (way > 0) gutter(m, f, u0, u1, o, y, look); else gutter(m, f.back(0, 0), -u1, -u0, -o, y, look); } else if (m.level > 1) m.box(f, u0, u1, way > 0 ? o : o - 0.11, way > 0 ? o + 0.11 : o, y - 0.07, y + 0.01, look, { under: true, back: true }); }
const fall = (m, f, u, y, look, o1, from) => { if (m.level > 2) pipe(m, f, u, 0.02, line(STREET, from + u) + 0.05, y, look, o1); else m.pipe(f, u, 0, line(STREET, from + u), y, look); };
const notice = (m, f, u, y) => { if (m.level > 1) { block(m, f, u - 0.14, u + 0.14, 0.12, 0.125, y - 0.1, y + 0.1, NOTICE); if (m.level > 2) for (const d of [0.03, -0.045]) block(m, f, u - 0.09, u + 0.09, 0.125, 0.127, y + d - 0.012, y + d + 0.012, IRON); } };

// ---- A: the Man of War, 0 to 6.3, and the bicycle hire shop, 6.3 to the end

const WAR = [casement(2.46, 3.8, 8.55, 9.64, three, BROWN), casement(4.22, 5.55, 8.55, 9.64, three, BROWN), door(0.65, 1.56, 5.2, 7.29, 'half', GREEN, { panes: [2, 3], frame: GREEN, plain: true, plate: [0.84, 0.93], lock: 'right' }), bare(2.35, 5.7, 5.76, 7.3, 0.5, GREEN)];
const HIRE = [casement(7.05, 8.42, 8.5, 9.6, three, BROWN), casement(8.86, 10.15, 8.5, 9.6, three, BROWN), bare(6.9, 10.3, 5.66, 7.24, 0.5, YELLOW), bare(10.75, 11.68, 5.1, 7.27, 0.3, ORANGE)];
const YARD = [casement(13.45, 14.85, 8.62, 9.55, three, BROWN), bare(12.65, 14.66, 5.1, 7.22, 0.16, ORANGE), door(14.7, 15.62, 5.14, 7.22, 'panel', WHITE, { frame: WHITE, plain: true, plate: false })];
const DORMERS = [[2.99, 4.55], [7.6, 9.1], [13.4, 14.9]];

// The front, sills, lintels and steps of one of them.
function sills(m, f, holes) { if (m.level > 0.9) for (const h of holes) if (h.style && h.style !== 'door') m.box(f, h.u0 - 0.06, h.u1 + 0.06, -0.08, 0.06, h.y0 - 0.075, h.y0, SILL, { under: true }); }
const step = (m, f, u0, u1, y1, foot, look = STEP, out = 0.12) => { if (m.level > 0.9) block(m, f, u0, u1, -0.3, out, foot - 0.1, y1, look, { c: 0.015 }); };

function warFront(m) {
  const f = A, fine = m.level > 1; masonry(m, f, { u0: 0, u1: 6.3, y0: FOOT, top: [[0, 9.76], [6.3, 9.76]], holes: WAR }, rubble(4)); sills(m, f, WAR);
  lintel(m, f, 0.42, 1.82, 7.3, 7.6, LINTEL, 3); lintel(m, f, 2.18, 5.77, 7.31, 7.62, OLDBEAM, 8, 0.075); step(m, f, 0.62, 1.6, 5.19, 4.98); if (m.level > 0.9) m.box(f, 2.27, 5.73, -0.3, 0.07, 5.67, 5.725, SILL, { under: true });
  shopWindow(m, f, { u0: 2.36, u1: 5.46, y0: 5.8, y1: 7.27, n: 6, rows: [6.29, 6.77], look: GREEN }); if (m.level >= 1) m.wall(f, { u0: 5.44, u1: 5.72, o: -0.26, y0: 5.7, top: [[5.44, 7.32], [5.72, 7.32]], look: ROUGH });
  // the board, its upper corners scooped, a line of gold-green round it
  const [a, b, y0, y1, o] = [2.12, 5.87, 7.65, 8.27, 0.1], r = 0.2, N = fine ? 6 : 2, scoop = (i, g = 0) => { const t = (i / N) * Math.PI / 2; return [a + g + (r) * Math.sin(t), y1 - g - (r) * Math.cos(t)]; }; // from the board's side to its top
  m.flat(f, [[a + r, o, y0], [b - r, o, y0], [b - r, o, y1], [a + r, o, y1]], [0, 1, 0], BRIGHT);
  for (const s of [1, -1]) { const X = (u) => (s > 0 ? u : a + b - u), P = (g) => Array.from({ length: N + 1 }, (_, i) => scoop(i, g)); const pts = P(0); for (let i = 0; i < N; i++) { const [p, h] = pts[i], [q, t] = pts[i + 1]; m.flat(f, [[X(p), o, y0], [X(q), o, y0], [X(q), o, t], [X(p), o, h]], [0, 1, 0], BRIGHT); if (m.level > 0.9) m.flat(f, [[X(p), 0, h], [X(q), 0, t], [X(q), o, t], [X(p), o, h]], [-s, 0, 1], GREEN); } if (m.level > 0.9) m.flat(f, [[X(a), 0, y0], [X(a), o, y0], [X(a), o, y1 - r], [X(a), 0, y1 - r]], [-s, 0, 0], GREEN);
    if (fine) { const q = P(0.045), c = (p, w) => m.mesh.bar(f.at(X(p[0]), o + 0.001, p[1]), f.at(X(w[0]), o + 0.001, w[1]), 0.006, SHADE, 4); for (let i = 0; i < N; i++) c(q[i], q[i + 1]); c([a + 0.045, y0 + 0.045], q[0]); } }
  if (m.level > 0.9) { m.flat(f, [[a + r, 0, y1], [b - r, 0, y1], [b - r, o, y1], [a + r, o, y1]], [0, 0, 1], GREEN); m.flat(f, [[a, 0, y0], [b, 0, y0], [b, o, y0], [a, o, y0]], [0, 0, -1], GREEN); }
  if (fine) { for (const [p, q, y] of [[a + 0.045, b - 0.045, y0 + 0.045], [a + r + 0.045, b - r - 0.045, y1 - 0.045]]) m.mesh.bar(f.at(p, o + 0.001, y), f.at(q, o + 0.001, y), 0.006, SHADE, 4); for (const [d, look] of [[0, GOLD], [1, SHADE]]) lettering(m, f, 'man of war', { mid: 3.94 + d * 0.022, o: o + 0.008 - d * 0.004, y: 7.765 - d * 0.018, high: 0.4, wide: 2.87, look }); }
  figurehead(m, f, 1.07);
}

// Rings of an ellipse, [half its width, half its depth, height, out from the wall], joined into a body.
function body(m, f, u, rings, look, n = m.level > 2 ? 22 : 8) {
  const at = ([a, b, y, o, du = 0], i) => { const t = (i / n) * Math.PI * 2; return [u + du + a * Math.cos(t), o + b * Math.sin(t), y]; };
  for (let r = 1; r < rings.length; r++) for (let i = 0; i < n; i++) { const t = ((i + 0.5) / n) * Math.PI * 2, [p, q] = [rings[r - 1], rings[r]], k = look.length ? look[r - 1] : look; m.flat(f, [at(p, i), at(p, i + 1), at(q, i + 1), at(q, i)], [Math.cos(t), Math.sin(t), (p[0] - q[0]) / (Math.abs(q[2] - p[2]) + 0.01)], k); }
  for (const [r, s] of [[rings[0], -1], [rings.at(-1), 1]]) if (r[0] > 0.01) m.flat(f, Array.from({ length: n }, (_, i) => at(r, i)), [0, 0, s], look.length ? look.at(s > 0 ? -1 : 0) : look);
}
// The ship's figurehead on its bracket: a Highlander in green with a pale blue sash, a black feather bonnet over a chequered band, his body running down into a scrolled stem (P1407, P192).
function figurehead(m, f, u) {
  const C1 = gloss(0x0b5b3c, 'green'), DRAPE = gloss(0x1c1620, 'black'), SKIN = gloss(0xb98a68, 'cream'), HAIR = gloss(0x17120f, 'black'), PALE = gloss(0x8cc7de), o = 0.3, near = m.level > 2;
  if (m.level < 1) return; // the bracket: a shelf on a scooped back board
  m.box(f, u - 0.2, u + 0.2, 0, 0.5, 8.36, 8.42, BRIGHT, { under: true }); m.box(f, u - 0.17, u + 0.17, 0, 0.05, 7.86, 8.36, BRIGHT, { under: true }); m.box(f, u - 0.1, u + 0.1, 0, 0.05, 7.73, 7.86, BRIGHT, { under: true });
  if (m.level > 1) for (let i = 0; i < 6; i++) { const t = i / 6, k = (i + 1) / 6, w = (v) => 0.42 * (1 - v) ** 1.8 + 0.05; m.flat(f, [[u - 0.035, w(t), 8.36 - t * 0.45], [u + 0.035, w(t), 8.36 - t * 0.45], [u + 0.035, w(k), 8.36 - k * 0.45], [u - 0.035, w(k), 8.36 - k * 0.45]], [0, 1, -0.6], BRIGHT); for (const s of [-1, 1]) m.flat(f, [[u + s * 0.035, 0.03, 8.36 - t * 0.45], [u + s * 0.035, w(t), 8.36 - t * 0.45], [u + s * 0.035, w(k), 8.36 - k * 0.45], [u + s * 0.035, 0.03, 8.36 - k * 0.45]], [s, 0, 0], BRIGHT); }
  body(m, f, u, [[0.13, 0.11, 8.42, 0.26], [0.14, 0.12, 8.7, 0.26], [0.16, 0.14, 9.0, 0.28], [0.2, 0.17, 9.2, 0.3], [0.2, 0.17, 9.4, o]], C1);
  body(m, f, u, [[0.05, 0.05, 8.8, 0.35], [0.1, 0.1, 8.84, 0.35], [0.125, 0.12, 8.93, 0.35], [0.125, 0.12, 8.96, 0.35], [0.165, 0.15, 9.05, 0.34], [0.164, 0.149, 9.08, 0.34], [0.205, 0.18, 9.17, 0.33], [0.203, 0.177, 9.2, 0.33], [0.232, 0.2, 9.29, 0.32], [0.229, 0.197, 9.32, 0.32], [0.225, 0.19, 9.38, 0.32], [0.17, 0.15, 9.45, o]], DRAPE);
  body(m, f, u, [[0.17, 0.15, 9.4, o], [0.23, 0.18, 9.6, o + 0.02], [0.27, 0.16, 9.72, o], [0.19, 0.12, 9.8, o], [0.08, 0.08, 9.84, o]], C1); body(m, f, u, [[0.075, 0.075, 9.78, o + 0.01], [0.065, 0.07, 9.9, o + 0.015]], SKIN);
  if (near) { const c = Array.from({ length: 16 }, (_, i) => { const t = i * 0.55, r = 0.055 * (1 - i / 18); return [u + r * Math.cos(t + 1.6), 8.66 - r * Math.sin(t + 1.6)]; }); c.unshift([u, 8.82]); for (let i = 1; i < c.length; i++) m.mesh.bar(f.at(c[i - 1][0], 0.385, c[i - 1][1]), f.at(c[i][0], 0.385, c[i][1]), 0.012, DRAPE, 5); } // the scroll the drape ends in
  for (const s of [-1, 1]) { body(m, f, u + s * 0.27, [[0.07, 0.09, 9.42, o + 0.06, s * 0.02], [0.085, 0.1, 9.5, o + 0.04, s * 0.02], [0.085, 0.09, 9.7, o, -s * 0.02], [0.05, 0.06, 9.77, o, -s * 0.05]], [PALE, C1, C1]); if (m.level > 1) m.mesh.bar(f.at(u + s * 0.28, o + 0.08, 9.45), f.at(u + s * 0.13, o + 0.2, 9.42), 0.055, PALE, 8); }
  if (m.level > 1) { for (let i = 0; i < 5; i++) { const t = (v) => [u - 0.17 + 0.36 * v, o + 0.13 + 0.085 * Math.sin(Math.PI * v), 9.76 - 0.36 * v], w = 0.045, [a, b] = [t(i / 5), t((i + 1) / 5)]; m.flat(f, [[a[0] - w, a[1] + 0.005, a[2] - w], [b[0] - w, b[1] + 0.005, b[2] - w], [b[0] + w, b[1] + 0.005, b[2] + w], [a[0] + w, a[1] + 0.005, a[2] + w]], [0, 1, 0.2], PALE); } }
  body(m, f, u, [[0.05, 0.06, 9.84, o + 0.05], [0.085, 0.1, 9.92, o + 0.03], [0.09, 0.105, 10.02, o + 0.02], [0.088, 0.1, 10.07, o + 0.02]], SKIN); body(m, f, u, [[0.02, 0.03, 9.8, o + 0.1], [0.06, 0.05, 9.86, o + 0.09], [0.07, 0.04, 9.93, o + 0.09]], HAIR); body(m, f, u, [[0.11, 0.09, 9.8, o - 0.05], [0.12, 0.1, 9.95, o - 0.04], [0.115, 0.1, 10.05, o - 0.02]], HAIR);
  if (near) { m.mesh.bar(f.at(u, o + 0.12, 9.99), f.at(u, o + 0.145, 9.955), 0.016, SKIN, 6); for (const s of [-1, 1]) { m.mesh.bar(f.at(u + s * 0.02, o + 0.123, 10.005), f.at(u + s * 0.055, o + 0.108, 10.005), 0.009, HAIR, 4); m.mesh.bar(f.at(u, o + 0.135, 9.94), f.at(u + s * 0.05, o + 0.118, 9.93), 0.011, HAIR, 5); } }
  body(m, f, u, [[0.1, 0.112, 10.04, o + 0.01], [0.103, 0.115, 10.09, o + 0.01]], WHITE); if (near) for (let i = 0; i < 16; i++) { const t = ((i + 0.5) / 16) * Math.PI * 2, y = i % 2 ? 10.053 : 10.077; m.mesh.bar(f.at(u + 0.1 * Math.cos(t), o + 0.01 + 0.113 * Math.sin(t), y - 0.012), f.at(u + 0.1 * Math.cos(t), o + 0.01 + 0.113 * Math.sin(t), y + 0.012), 0.013, NAVY, 4); }
  body(m, f, u, [[0.13, 0.14, 10.08, o], [0.165, 0.165, 10.14, o], [0.15, 0.15, 10.22, o - 0.01], [0.08, 0.08, 10.26, o - 0.02]], HAIR); if (near) for (let i = 0; i < 12; i++) { const t = i * 2.4, r = 0.1 + 0.05 * chance(i); m.mesh.bar(f.at(u + r * Math.cos(t), o + r * Math.sin(t), 10.1 + 0.08 * chance(i + 5)), f.at(u + r * 1.25 * Math.cos(t + 0.5), o + r * 1.25 * Math.sin(t + 0.5), 10.17 + 0.07 * chance(i + 9)), 0.028, HAIR, 5); }
}

function hireFront(m) {
  const f = A, fine = m.level > 1, near = m.level > 2, top = (a, b) => [[a, 9.76], [b, 9.76]];
  masonry(m, f, { u0: 6.3, u1: 12.62, y0: FOOT, top: top(6.3, 12.62), holes: HIRE }, rubble(17)); masonry(m, f, { u0: 15.7, u1: AW, y0: FOOT, top: top(15.7, AW) }, rubble(29));
  const patch = { u0: 12.62, u1: 15.7, o: 0.03, y0: FOOT, top: top(12.62, 15.7) }; if (m.level < 1) far(m, f, patch, CEMENT, YARD); else { m.wall(f, { ...patch, look: CEMENT, holes: YARD }); for (const [u, s] of [[12.62, -1], [15.7, 1]]) m.flat(f, [[u, -0.02, FOOT], [u, 0.03, FOOT], [u, 0.03, 9.76], [u, -0.02, 9.76]], [s, 0, 0], CEMENT); } sills(m, f, [...HIRE, ...YARD]);
  lintel(m, f, 6.85, 10.42, 7.25, 7.55, LINTEL, 21, 0.09); lintel(m, f, 10.68, 11.8, 7.28, 7.46, LINTEL, 23); if (m.level > 0.9) m.box(f, 6.86, 10.34, -0.3, 0.06, 5.56, 5.615, SILL, { under: true });
  shopWindow(m, f, { u0: 6.92, u1: 9.62, y0: 5.7, y1: 7.21, n: 6, rows: [6.2, 6.7], rise: 0.24, look: YELLOW }); if (m.level >= 1) { m.wall(f, { u0: 9.6, u1: 10.32, o: -0.26, y0: 5.6, top: [[9.6, 7.26], [10.32, 7.26]], look: ROUGH }); }
  for (const [a, b] of [[10.72, 11.72], [12.66, 14.64], [14.7, 15.64]]) step(m, f, a, b, a > 14 ? 5.13 : 5.09, 4.95);
  if (m.level >= 1) {
    // the shop's narrow door, set back: an orange frame, a pale leaf with a framed notice in place of glass
    m.window(f, -0.26, { u0: 10.75, u1: 11.68, y0: 5.1, y1: 7.27, style: 'door', leaf: 'half', panes: [1, 1], plain: true, paint: PLATE, frame: ORANGE, step: false, plate: [0.86, 0.98], platelook: IRON }); if (fine) { m.box(f, 10.75, 10.95, -0.26, -0.17, 5.1, 7.27, ORANGE); for (const [a, b, y, z] of [[11.02, 11.6, 6.34, 6.4], [11.02, 11.6, 6.98, 7.04], [11.02, 11.08, 6.4, 6.98], [11.54, 11.6, 6.4, 6.98]]) m.box(f, a, b, -0.23, -0.2, y, z, ORANGE); }
    // the double doors: one folded back out of the way, the other standing a little inward; a dark workshop behind
    const D = -0.12, deep = -1.9; m.flat(f, [[12.65, deep, 5], [14.66, deep, 5], [14.66, deep, 7.25], [12.65, deep, 7.25]], [0, 1, 0], DARK); for (const [u, s] of [[12.65, 1], [14.66, -1]]) m.flat(f, [[u, D, 5], [u, deep, 5], [u, deep, 7.25], [u, D, 7.25]], [s, 0, 0], of('render', 0x4c4a46)); m.flat(f, [[12.65, D, 5.09], [14.66, D, 5.09], [14.66, deep, 5.09], [12.65, deep, 5.09]], [0, 0, 1], of('concrete', 0x5a5751)); m.flat(f, [[12.65, D, 7.24], [14.66, D, 7.24], [14.66, deep, 7.24], [12.65, deep, 7.24]], [0, 0, -1], DARK);
    if (fine) for (const [a, b, y, z] of [[12.65, 12.71, 5.09, 7.22], [14.6, 14.66, 5.09, 7.22], [12.65, 14.66, 7.16, 7.22]]) m.box(f, a, b, D - 0.05, D + 0.05, y, z, ORANGE, { under: true });
    const how = { leaf: 'half', panes: [2, 3], plain: true, paint: ORANGE, frame: ORANGE }; leaf(m, f, 14.6, D, 0.94, 5.11, 7.15, -0.1, -1, how); leaf(m, f, 12.7, D + 0.08, 0.94, 5.11, 7.15, 2.42, 1, how);
  }
  // the sign: orange, a thin border, the small line over the big one
  m.box(f, 10.0, 12.6, 0, 0.09, 7.8, 8.28, SIGN, { under: true }); if (fine) { for (const y of [7.8, 8.255]) m.box(f, 9.98, 12.62, 0.02, 0.105, y, y + 0.025, YELLOW, { under: true }); for (const [d, w, h, u, y, t] of [[0, 1.86, 0.2, 11.28, 7.86, 'bicycle hire'], [1, 0.62, 0.095, 10.95, 8.12, 'st marys']]) lettering(m, f, t, { mid: u, o: 0.096, y, high: h, wide: w, look: IRON }); for (const u of [10.16, 12.42]) for (let i = 0; i < 5; i++) if (near) m.mesh.bar(f.at(u - 0.05 + 0.1 * (i % 2), 0.094, 7.88 + i * 0.07), f.at(u + 0.05 - 0.1 * (i % 2), 0.094, 7.94 + i * 0.07), 0.008, BRASS, 4); }
  fall(m, f, 6.33, 9.7, GUTTER, 0.2, A0); notice(m, f, 6.33, 6.8);
  // what the shop hires out: the tandem against the window wall, a step-through at the kerb (P192)
  const y = (u) => line(STREET, u); bicycle(m, f, 7.75, 0.42, y(8) + 0.005, { way: -1, tandem: true, paint: gloss(0xc6c2b6, 'grey'), lean: 0.14, turn: 0.1 }); bicycle(m, f, 10.95, 2.2, 4.76, { low: true, basket: 'back', paint: gloss(0x7fa3bf, 'blue'), lean: 0.06, turn: -0.35 });
}

function roofA(m, a, b) {
  const f = A, R = RA, first = a < 1, last = b > 16, skew = (o) => (first ? -0.06 + 0.035 * o : a), fine = m.level > 1, near = m.level > 2; slates(m, R, skew, b); slates(m, R, skew, b, true);
  if (m.level > 0.9) m.box(f, a, b, 0, 0.12, 9.655, 9.76, BROWN, { under: true }); rain(m, f, a - (first ? 0.08 : 0), b, R.edge - 0.02, 9.79, GUTTER); rain(m, f, a, b, R.rear[0], R.rear[1], GUTTER, -1); if (fine) ridge(m, f, a + (first ? -0.2 : 0), b, R.mid, R.ridge + 0.08, 0.76, RIDGE);
  DORMERS.forEach(([p, q]) => { if (p < a || p > b) return; hippedDormer(m, f, -1.75, { a0: p, a1: q, u0: p, u1: q, y0: 10.97, step: 10.97, eave: 12.58, rise: 0.55, glass: [p + 0.14, q - 0.14, 11.09, 12.48], roof: R.front, look: BROWN, cheeks: CHEEK, cover: CAP, cap: RIDGE, make: 'casement', lip: 0.12, style: { split: [0.5], grid: [1, 2] } }); });
  if (first) { // the gable beside the lane, plain, and its verge; the rear corner stands 0.34 m further out than the front's
    const P = f.at(-0.34, R.wall, 0), Q = f.at(0, 0, 0), L = 9.706, g = new Frame(P[0], P[2], Q[0] - P[0], Q[2] - P[2]), k = L - 4.7, wall = { u0: 0, u1: L, y0: FOOT, top: [[0, 9.76], [k, R.ridge - 0.02], [L, 9.86]] }; masonry(m, g, wall, rubble(41));
    const edge = [[-0.18, 9.68], [k, R.ridge], [L + 0.14, R.eave]]; for (let i = 0; i < 2; i++) { const [p, y] = edge[i], [q, z] = edge[i + 1]; m.flat(g, [[p, 0.05, y - 0.14], [q, 0.05, z - 0.14], [q, 0.05, z + 0.03], [p, 0.05, y + 0.03]], [0, 1, 0], TARRED); if (fine) m.mesh.bar(g.at(p, 0.05, y + 0.03), g.at(q, 0.05, z + 0.03), 0.02, VERGE, near ? 6 : 4); m.flat(g, [[p, 0.05, y - 0.14], [q, 0.05, z - 0.14], [q, 0, z - 0.14], [p, 0, y - 0.14]], [0, 0, -1], TARRED); }
    if (fine) { const run = [[L - 0.25, 8.75], [L - 4.7, 8.98], [L - 9.2, 9.05]]; for (let i = 1; i < run.length; i++) m.mesh.bar(g.at(run[i - 1][0], 0.045, run[i - 1][1]), g.at(run[i][0], 0.045, run[i][1]), 0.012, IRON, 4); } // a cable across it
    chimneyA(m); }
  if (last) { // it stands higher than the next roof: its edge is cement over the drop
    m.flat(f, [[b, R.edge, RB.eave - 0.2], [b, R.edge, R.eave + 0.03], [b, R.mid, R.ridge + 0.03], [b, R.mid, RB.ridge - 0.2]], [1, 0, 0], VERGE); m.flat(f, [[b, R.rear[0], 9.3], [b, R.rear[0], R.rear[1] + 0.03], [b, R.mid, R.ridge + 0.03], [b, R.mid, RB.ridge - 0.2]], [1, 0, 0], VERGE); if (fine) for (const [o, y] of [[R.edge, R.eave], R.rear]) m.mesh.bar(f.at(b, o, y + 0.03), f.at(b, R.mid, R.ridge + 0.03), 0.03, VERGE, near ? 6 : 4);
    // a roof window near the ridge, open a hand's breadth
    if (m.level > 0.9) m.skylight(f, { u0: 10.35, u1: 11.05, mid: R.mid, ridge: R.ridge + 0.05, o: R.edge, y: R.eave + 0.05, from: 0.17, to: 0.36 }); }
}
function chimneyA(m) { chimney(m, A, { u: 6.5, o: -4.6, y0: 12.3, y1: 14.05, l: 1.05, w: 1.1, look: RENDER, pots: 2, pot: 'short', clay: REDPOT, cope: RENDER, drip: false }); }

// The back, from the council's survey drawings of 2015 for its openings: slate dormers, pine boards on the upper floor over the yard, granite below.
function rearA(m, a, b) {
  const f = A, g = f.back(0, 0), O = -RA.wall, some = m.level > 0.9, G = 5.4, W = (u0, u1, y0, y1, style = { split: [0.5] }, more) => casement(-u1, -u0, y0, y1, style, WHITE, { deep: 0.08, ...more }), wall = (p, q, y0, y1, look, holes, seed) => { const w = { u0: -q, u1: -p, o: O, y0, top: [[-q, y1], [-p, y1]], holes }; if (look !== ROUGH) { if (m.level < 1) { m.wall(g, { ...w, holes: [], look }); for (const h of holes) m.window(g, O + 0.02, h); } else m.wall(g, { ...w, look }); } else if (m.level < 1) { m.wall(g, { ...w, holes: [], look }); for (const h of holes) m.window(g, O + 0.02, h.style === 'door' ? { ...h, style: 'one' } : h); } else ashlar(m, g, w, { ...rubble(seed), swell: 0 }); };
  if (a < 1) {
    wall(-0.34, 6.3, FOOT, 9.7, ROUGH, [W(4.8, 5.8, 8.3, 9.4), W(2.5, 3.6, 8.3, 9.4), W(5.2, 6.1, G + 0.95, G + 2.05)], 51);
    const o = 8.95, [p, q, y0, y1] = [-5.9, -0.65, RA.back(-8.95) - 0.05, 12.3], big = [[-5.7, -4.3], [-3.98, -2.57], [-2.25, -0.85]].map(([u, v]) => casement(u, v, 10.95, 12.1, { split: [1 / 3, 2 / 3] }, WHITE, { deep: 0.05 })), at = (y) => (y - RA.rear[1]) / ((RA.ridge - RA.rear[1]) / (9.88 - 4.7)), back = (y) => 9.88 - at(y); // the long dormer, slate-hung
    if (m.level < 1) { m.wall(g, { u0: p, u1: q, o, y0, top: [[p, y1], [q, y1]], look: CHEEK }); for (const h of big) m.window(g, o + 0.02, h); } else m.wall(g, { u0: p, u1: q, o, y0, top: [[p, y1], [q, y1]], look: CHEEK, holes: big });
    for (const [s, u] of [[-1, p], [1, q]]) m.flat(g, [[u, o, y0], [u, back(y1), y1], [u, o, y1]], [s, 0, 0], CHEEK);
    const L = 0.12, T = 13.05, l = p - L, r = q + L, e = o + L, k = back(T); m.flat(g, [[l, e, y1], [r, e, y1], [r - 1.3, e - 1.3, T], [l + 1.3, e - 1.3, T]], [0, 1, 1], CAP); for (const [s, u, v] of [[-1, l, l + 1.3], [1, r, r - 1.3]]) m.flat(g, [[u, e, y1], [v, e - 1.3, T], [v, k, T], [u, back(y1), y1]], [s, 0, 1], CAP); m.flat(g, [[l + 1.3, e - 1.3, T], [r - 1.3, e - 1.3, T], [r - 1.3, k, T], [l + 1.3, k, T]], [0, 0, 1], CAP); if (some) m.box(g, l, r, o, e, y1 - 0.14, y1, WHITE, { under: true });
    return;
  }
  wall(6.3, AW, FOOT, 7.95, ROUGH, [W(12.3, 14.3, G + 0.85, G + 2.1, { split: [1 / 3, 2 / 3] }), W(8.7, 9.7, G + 1.05, G + 2.05)], 57); wall(13.9, AW, 7.95, 9.7, ROUGH, [], 59);
  wall(6.3, 13.9, 7.95, 9.7, PINE, [W(12.5, 13.6, 8.3, 9.45), W(10.8, 11.9, 8.3, 9.45), W(8.9, 10.05, 7.98, 9.5), W(7.0, 8.1, 8.3, 9.45)], 0);
  if (some) { m.box(g, -10.4, -8.6, O, O + 0.12, 7.86, 7.97, WHITE, { under: true }); for (const u of [-10.38, -9.5, -8.62]) m.box(g, u - 0.02, u + 0.02, O + 0.08, O + 0.12, 7.95, 9.0, GUTTER, { back: true }); m.box(g, -10.4, -8.6, O + 0.08, O + 0.13, 9.0, 9.05, GUTTER, { under: true, back: true }); }
  for (const [p, q] of [[13.5, 15.1], [10.6, 12.1], [7.4, 8.9]]) m.dormer(g, 8.4, { u0: -q + 0.2, u1: -p - 0.2, y0: 10.95, y1: 12.05, peak: 0.55, wide: 0.2, into: 2.6, look: CHEEK, cheeks: CHEEK, trim: WHITE, cover: CAP, style: { split: [0.5] }, make: 'casement', paint: WHITE, foot: 0.4, sill: false });
  m.flat(f, [[a, 0, FOOT], [a, 0, 9.7], [a, RA.mid, RA.ridge - 0.1], [a, RA.wall, 9.65], [a, RA.wall, FOOT]], [-1, 0, 0], { ...ROUGH, whole: true }); // the wall between the two shops, so that from afar the house is whole by itself
  m.flat(f, [[AW, RA.wall, FOOT], [AW, -9.2, FOOT], [AW, -9.2, 9.75], [AW, RA.wall, 9.75]], [1, 0, 0], { ...ROUGH, whole: true }); m.pipe(g, -14.7, O, G, 9.65, GUTTER);
}

// ---- B: the small shop

const SHOP = [casement(0.65, 1.53, 8.24, 9.46, { split: [0.5] }, WHITE, { deep: 0.05 }), casement(2.88, 3.8, 8.24, 9.46, { split: [0.5] }, WHITE, { deep: 0.05 }), bare(0.12, 2.18, 5.63, 7.22, 0.5, WHITE), door(3.15, 4.08, 5.02, 6.99, 'half', PURPLE, { panes: [3, 3], plain: true, frame: PURPLE, lock: 'left', plate: [0.82, 0.9], platelook: IRON }), door(4.4, 5.18, 5.03, 7.05, 'panel', OAK, { frame: WHITE, lock: 'left', plate: false })];
function houseB(m) {
  const f = B, R = RB, w = BW, some = m.level > 0.9, fine = m.level > 1, lights = [[3.15, 4.08, 7.0, 7.27, PURPLE], [4.4, 5.18, 7.06, 7.25, WHITE]];
  masonry(m, f, { u0: 0, u1: w, y0: FOOT, top: [[0, 9.6], [w, 9.6]], holes: [...SHOP, ...lights.map(([a, b, y, z]) => bare(a, b, y, z, 0.12, DARK))] }, { ...rubble(63), rag: 0.035 }); sills(m, f, SHOP); lintel(m, f, 2.84, 4.42, 7.28, 7.49, LINTEL, 65); if (some) m.box(f, -0.1, 2.36, -0.14, 0.05, 7.23, 7.53, BEAM, { under: true });
  shopWindow(m, f, { u0: 0.2, u1: 2.16, y0: 5.68, y1: 7.18, n: 5, rows: [6.17, 6.66], look: WHITE, o0: -0.2, rise: 0.15 }); if (some) m.box(f, 0.1, 0.22, -0.3, -0.12, 5.6, 7.24, WHITE); if (some) { for (const [a, b, y, z, l] of lights) m.window(f, -0.12, { u0: a, u1: b, y0: y, y1: z, style: 'one', paint: l, frame: 0.04, ajar: false, make: 'casement' }); step(m, f, 3.06, 5.24, 5.01, 4.86); m.box(f, 0.1, 2.2, -0.3, 0.05, 5.55, 5.6, SILL, { under: true }); }
  if (fine) for (const [y, z] of [[6.52, 6.63], [6.4, 6.5], [6.14, 6.37]]) m.box(f, 4.11, 4.33 - (z < 6.38 ? 0.05 : 0), 0.03, 0.045, y, z, PLATE); // small plates between the doors
  if (some) m.box(f, 0, w, 0, 0.1, 9.45, 9.62, WHITE, { under: true }); slates(m, R, 0, endB); slates(m, R, 0, endB, true); rain(m, f, -0.1, w, R.edge - 0.02, 9.64, WHITE); rain(m, f, 0, endB(R.rear[0]), R.rear[0], R.rear[1], WHITE, -1); if (fine) ridge(m, f, 0, endB(R.mid), R.mid, R.ridge + 0.08, 0.62, RIDGE); fall(m, f, 0.0, 9.55, WHITE, 0.17, B0); fall(m, f, 5.3, 9.55, WHITE, 0.17, B0);
  hippedDormer(m, f, -1.98, { a0: 2.25, a1: 3.65, u0: 2.25, u1: 3.65, y0: 10.92, step: 10.92, eave: 12.16, rise: 0.4, glass: [2.34, 3.56, 11.0, 12.1], roof: R.front, look: WHITE, cheeks: CHEEK, cover: CAP, cap: RIDGE, make: 'casement', lip: 0.1, style: { split: [0.5] } });
  if (fine) m.mesh.bar(f.at(w, R.edge, R.eave + 0.06), f.at(endB(R.mid), R.mid, R.ridge + 0.06), 0.06, VERGE, 6); // the cement fillet where the next roof begins
  for (const [u, o, z] of [[endB, R.wall, -8.6], [() => 0, -9.8, -9.2]]) m.flat(f, [[u(o), o, FOOT], [u(z), z, FOOT], [u(z), z, 9.75], [u(o), o, 9.75]], [o < -9.5 ? -1 : 1, 0, 0], { ...ROUGH, whole: true }); // the steps in the back wall where the next houses begin
  if (fine) m.mesh.bar(f.at(endB(R.rear[0]), R.rear[0], R.rear[1] + 0.05), f.at(endB(R.mid), R.mid, R.ridge + 0.05), 0.07, VERGE, 6);
  const g = f.back(0, 0), O = -R.wall, holes = [casement(-1.95, -0.85, 8.2, 9.35, { split: [0.5] }, WHITE), casement(-4.3, -3.1, 8.2, 9.35, { split: [0.5] }, WHITE), casement(-4.3, -3.1, 6.3, 7.4, { split: [0.5] }, WHITE), door(-1.9, -1.0, 5.4, 7.4, 'half', WHITE, {})]; rear(m, g, O, 0, endB(-O), holes, 67);
}
function rear(m, g, O, a, b, holes, seed, top = 9.6) { const w = { u0: -b, u1: -a, o: O, y0: FOOT, top: [[-b, top], [-a, top]] }; if (m.level < 1) { m.wall(g, { ...w, look: ROUGH }); for (const h of holes) m.window(g, O + 0.02, h.style === 'door' ? { ...h, style: 'one' } : h); } else ashlar(m, g, { ...w, holes }, { ...rubble(seed), swell: 0 }); }

// ---- C: numbers 7, 6 and 5

const split3 = (y0, y1, more) => casement(1.36, 2.92, y0, y1, { split: [0.29, 0.75], grid: [1, 2] }, WHITE, { frame: 0.1, deep: 0.06, ...more });
const SEVEN = [split3(7.96, 9.36), pvc(4.92, 5.94, 7.72, 9.24, 0.5, { frame: 0.13 }), split3(5.56, 7.0), door(4.88, 5.99, 4.76, 7.06, 'half', WHITE, { panes: [1, 1], frame: WHITE, lock: 'right', plate: false, deep: 0.08 })];
const SIX = [sash(7.93, 8.88, 7.85, 9.24, [2, 2]), sash(7.9, 8.86, 5.22, 6.8, [2, 2], { style: { split: [], grid: [2, 2], net: 'full' } }), sash(10.45, 11.4, 7.84, 9.24, [2, 2]), door(10.46, 11.3, 4.66, 6.8, 'half', DARKWOOD, { panes: [2, 2], frame: DARKWOOD, lock: 'left', plate: false, deep: 0.1 })];
const FIVE = [pvc(13.0, 13.95, 7.83, 9.2, 0.52), pvc(13.0, 13.95, 5.36, 6.73, 0.5), door(11.54, 12.38, 4.66, 6.8, 'half', REDWOOD, { panes: [1, 1], frame: DARKWOOD, plate: false, deep: 0.1 })];
const PARTY = 6.45, HALF = 11.42; // where one house ends and the next begins

function frontC(m, a, b, holes, seed) {
  const f = C, R = RC, some = m.level > 0.9, fine = m.level > 1, board = a < PARTY ? 9.41 : 9.46; masonry(m, f, { u0: a, u1: b, y0: FOOT, top: [[a, 9.58], [b, 9.58]], holes }, squared(seed)); sills(m, f, holes);
  if (some) m.box(f, a, b, 0, 0.1, board, 9.59, WHITE, { under: true }); slates(m, R, a, b); slates(m, R, a, b, true); rain(m, f, a, b, R.edge - 0.02, 9.61, WHITE); rain(m, f, a, b, R.rear[0], R.rear[1], WHITE, -1); if (fine) ridge(m, f, a, b, R.mid, R.ridge + 0.08, 0.69, RIDGE);
}
const dormerC = (m, a0, a1, o, y0, eave, glass, style, more) => hippedDormer(m, C, o - 0.05, { a0, a1, u0: a0, u1: a1, y0, step: y0, eave, rise: 0.5, glass, roof: RC.front, look: WHITE, cheeks: CHEEK_C, cover: CAP, cap: RIDGE, lip: 0.1, style, ...more });

// A flat-roofed room built on behind: u0 to u1, from the back wall out to o1, its roof at `top`.
function room(m, f, u0, u1, o0, o1, top, look, holes = [], sides = []) {
  const g = f.back(0, 0), L = f.across(u0, 0, -1), Q = f.across(u1, 0, 1), put = (h, wall) => { if (m.level < 1) { m.wall(h, { ...wall, holes: [], look }); for (const w of wall.holes) m.window(h, (wall.o ?? 0) + 0.02, w.style === 'door' ? { ...w, style: 'one' } : w); } else m.wall(h, { ...wall, look }); };
  put(g, { u0: -u1, u1: -u0, o: o1, y0: FOOT, top: [[-u1, top], [-u0, top]], holes }); put(L, { u0: -o1, u1: -o0, y0: FOOT, top: [[-o1, top], [-o0, top]], holes: sides }); put(Q, { u0: o0, u1: o1, y0: FOOT, top: [[o0, top], [o1, top]], holes: [] });
  m.box(f, u0 - 0.06, u1 + 0.06, -o1 - 0.08, -o0, top - 0.12, top + 0.06, WHITE, { under: true, back: true }); m.flat(f, [[u0, -o1, top + 0.065], [u1, -o1, top + 0.065], [u1, -o0, top + 0.065], [u0, -o0, top + 0.065]], [0, 0, 1], FELT);
}

function seven(m) {
  const f = C, g = f.back(0, 0), O = 8.85; frontC(m, 0, PARTY, SEVEN, 71); step(m, f, 4.86, 6.0, 4.75, 4.66, STEP, 0.08);
  if (m.level > 0.9) for (const [a, b, y, z] of [[4.8, 4.88, 4.72, 7.14], [5.99, 6.07, 4.72, 7.14], [4.88, 5.99, 7.06, 7.14]]) m.box(f, a, b, -0.03, 0.045, y, z, WHITE, { under: true }); // the white band round its door
  dormerC(m, 2.4, 3.5, -2.18, 11.08, 12.2, [2.6, 3.3, 11.24, 12.12], { split: [], vent: [0.5] }, { make: 'casement' });
  brickStack(m, f, { u: 0.3, o: RC.mid, y0: 12.05, y1: 13.5, w: 0.62, l: 0.9, bricks: BRICKS, mortar: DARKJOINT, pots: 0, foot: 0.62, footing: VERGE, seed: 3 }); chimney(m, f, { u: 6.45, o: RC.mid, y0: 12.3, y1: 13.55, l: 0.75, w: 0.5, look: RENDER, pots: 0, cope: RENDER, drip: false }); if (m.level > 1) { const y = RC.front(-3.45); m.box(f, 4.95, 5.2, -3.6, -3.4, y - 0.05, y + 0.14, IRON); }
  rear(m, g, O, 0, PARTY, [casement(-5.9, -5.0, 8.1, 9.3, { split: [0.5] }, WHITE), casement(-2.9, -2.0, 8.1, 9.3, { split: [0.5] }, WHITE), casement(-2.9, -2.0, 6.3, 7.4, { split: [0.5] }, WHITE)].filter((h) => h.y0 > 8 || h.u1 > -3), 73);
  room(m, f, 3.1, 6.4, O, 13.05, 8.0, of('render', 0xd8d5cb), [casement(-5.3, -3.9, 6.35, 7.4, { split: [0.5] }, WHITE)], [door(-11.6, -10.7, 5.35, 7.35, 'half', WHITE, {})]); // the kitchen, from the council's drawings of 2018
}

function six(m) {
  const f = C, g = f.back(0, 0), O = 8.85; frontC(m, PARTY, HALF, SIX, 81); dormerC(m, 7.9, 9.5, -1.55, 10.66, 11.72, [8.3, 9.22, 10.76, 11.56], { split: [], grid: [3, 2] }, { rise: 0.5, lip: 0.14, make: 'casement' }); lintel(m, f, 10.3, HALF, 6.8, 7.24, of('concrete', 0x877b66), 83, 0.045); post(m); step(m, f, 10.44, 11.3, 4.65, 4.58, STEP, 0.03);
  if (m.level > 1) m.flat(f, Array.from({ length: 12 }, (_, i) => { const t = (i / 12) * Math.PI * 2; return [10.86 + 0.11 * Math.cos(t), -0.055, 5.56 + 0.07 * Math.sin(t)]; }), [0, 1, 0], PLATE); // its oval name plate, too small to read
  rear(m, g, O, PARTY, HALF, [casement(-8.3, -7.2, 8.1, 9.3, { split: [0.5] }, WHITE)], 85); room(m, f, 9.0, HALF, O, 12.0, 10.35, of('render', 0xc6c1b4), [casement(-10.8, -9.6, 8.2, 9.4, { split: [0.5] }, WHITE), casement(-10.8, -9.6, 6.1, 7.2, { split: [0.5] }, WHITE)]); room(m, f, 6.6, 8.95, O, 13.4, 7.65, of('render', 0xc6c1b4), [casement(-8.2, -7.2, 6.1, 7.1, { split: [0.5] }, WHITE)]);
}
// The white post between the two doors, with a cap and a foot.
function post(m) { if (m.level < 1) return; m.box(C, 11.3, 11.54, -0.12, 0.05, 4.6, 6.86, WHITE); m.box(C, 11.27, 11.57, -0.12, 0.075, 6.78, 6.87, WHITE, { under: true }); m.box(C, 11.28, 11.56, -0.12, 0.07, 4.58, 4.85, WHITE); }

function five(m) {
  const f = C, g = f.back(0, 0), O = 8.85, fine = m.level > 1, w = CW; frontC(m, HALF, w, FIVE, 91); dormerC(m, 12.42, 13.72, -1.75, 10.84, 12.06, [12.64, 13.5, 10.96, 11.98], { split: [], grid: [1, 2] }); lintel(m, f, HALF, 12.7, 6.8, 7.24, of('concrete', 0x8b7f6a), 93, 0.045); step(m, f, 11.54, 12.4, 4.65, 4.58, STEP, 0.03);
  // the wrought bracket and the blue board that hangs from it
  const u = 11.98, bar = (p, q, r = 0.011) => m.mesh.bar(f.at(...p), f.at(...q), r, IRON, fine ? 6 : 4); if (m.level > 0.9) { m.box(f, u - 0.02, u + 0.02, 0.3, 0.98, 6.78, 7.46, NAVY, { under: true, back: true }); }
  if (fine) { bar([u, 0.03, 6.95], [u, 0.03, 7.72]); bar([u - 0.32, 0.03, 7.55], [u + 0.32, 0.03, 7.55]); bar([u, 0.03, 7.55], [u, 1.05, 7.55], 0.013); bar([u, 0.03, 7.08], [u, 0.28, 7.5]); for (const o of [0.38, 0.9]) bar([u, o, 7.46], [u, o, 7.55], 0.006); for (const s of [-1, 1]) for (const [p, q, y, z] of [[0.34, 0.94, 6.81, 6.822], [0.34, 0.94, 7.42, 7.432]]) m.box(f, u + (s > 0 ? 0.02 : -0.023), u + (s > 0 ? 0.023 : -0.02), p, q, y, z, PLATE); const c = Array.from({ length: 9 }, (_, i) => { const t = i * 0.7, r = 0.11 * (1 - i / 11); return [u, 0.26 + r * Math.cos(t), 7.38 + r * Math.sin(t)]; }); for (let i = 1; i < 9; i++) bar(c[i - 1], c[i], 0.007); }
  fall(m, f, 15.3, 9.52, WHITE, 0.17, C0); notice(m, f, 15.3, 6.72);
  const e = f.across(w, 0, 1), top = [[0, 9.6 + 0.12 * 0.69], [-RC.mid, RC.ridge - 0.02], [O, 9.7]]; m.wall(e, { u0: 0, u1: O, y0: FOOT, top, look: ROUGH });
  rear(m, g, O, HALF, w, [casement(-14.6, -13.5, 8.1, 9.3, { split: [0.5] }, WHITE), casement(-12.8, -11.9, 8.1, 9.3, { split: [0.5] }, WHITE)], 95); room(m, f, HALF + 0.3, w - 0.15, O, 14.2, 7.65, of('render', 0xc6c1b4), [casement(-14.5, -13.3, 6.1, 7.2, { split: [0.5] }, WHITE), door(-12.9, -12.0, 5.3, 7.3, 'half', WHITE, {})]);
}

// The pavement: concrete to a kerb of granite setts laid end to end. from, to: along frame f, whose left end is `at` along the row.
function pavement(m, f, from, to, at) {
  const n = m.level > 1 ? Math.max(1, Math.round((to - from) / 0.75)) : 2, us = Array.from({ length: n + 1 }, (_, i) => from + ((to - from) * i) / n);
  for (let i = 0; i < n; i++) {
    const [a, b] = [us[i], us[i + 1]], p = line(STREET, at + a), q = line(STREET, at + b), look = KERBS[Math.floor(chance(i * 3.1 + at) * 4)], j = m.level > 1 ? 0.006 : 0, W = KERB; m.flat(f, [[a, -0.05, p + 0.01], [b, -0.05, q + 0.01], [b, W - 0.15, q - 0.025], [a, W - 0.15, p - 0.025]], [0, 0, 1], { ...PAVING, whole: true }); if (m.level < 1) continue;
    m.flat(f, [[a + j, W - 0.145, p - 0.018], [b - j, W - 0.145, q - 0.018], [b - j, W - 0.015, q - 0.024], [a + j, W - 0.015, p - 0.024]], [0, 0, 1], look); m.flat(f, [[a + j, W - 0.015, p - 0.024], [b - j, W - 0.015, q - 0.024], [b - j, W, q - 0.45], [a + j, W, p - 0.45]], [0, 1, 0], look);
  }
}

const made = (draw) => (mesh, level, b, Maker) => draw(new Maker(mesh, level));
export const LOWER_STRAND = {
  992434255: made((m) => { warFront(m); roofA(m, 0, 6.3); rearA(m, 0, 6.3); pavement(m, A, 0, 6.3, A0); }),
  992434254: made((m) => { hireFront(m); roofA(m, 6.3, AW); rearA(m, 6.3, AW); pavement(m, A, 6.3, AW, A0); }),
  992434252: made((m) => { houseB(m); pavement(m, B, -0.03, BW, B0); }),
  992434253: made((m) => { seven(m); pavement(m, C, 0, PARTY, C0); }),
  992434233: made((m) => { six(m); pavement(m, C, PARTY, HALF, C0); }),
  992434234: made((m) => { five(m); pavement(m, C, HALF, CW, C0); }),
};
