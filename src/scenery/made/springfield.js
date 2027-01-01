// The granite terrace beside the Methodist Church on Church Street, Hugh Town, and the white house behind it. From the west: OpenStreetMap 992434260 (number 1, a bay and a door), 232699518 (two bays about its door), 992434261, and 992434262,
// which stands 0.4 m higher. Coursed granite with big rough stones at corners and openings, square two-storey bays painted cream with a skirt of hung slates, white gabled dormers.
// Read from P1373 (the front, 2 to 3 houses), P395 (along the row), P304, P131 and P459 (the backs, over the harbour), P1490 (the east end); eight cameras solved together with the laser survey, within 1.8 pixels. The white house, 232960430, is from P206.
// Judged: the doors and ground floors of the two eastern houses (behind a van in P395), the gates of all but number 1, the backs below the first floor, the white house's ground floor and its sides away from the harbour.
// u runs along the front from the west corner; o out from the granite's face to the street; heights are above mean sea level.
import { ashlar, block, carriageLamp, castRail, chance, gutter, pipe, ridge, rolltiles, segment } from '../kit.js';
import { clippedHedge, plant } from '../garden.js';
import { blunt, hewn } from '../hewn.js';
import { Frame, lin } from '../parts.js';
import { lichen, slated } from '../recipes.js';
import { LAYER } from '../textures.js';
import OWN from './own.gen.js';
import { gloss, of, tint } from '../kit/basics.js';
import { lettering } from '../kit/lettering.js';

const F = new Frame(562.977, -561.237, 0.9688, -0.2479), B = F.back(0, 0), L = 33.11;
const WHITE = gloss(0xf0f0ec), CREAM = gloss(0xe7e1c6), IRON = gloss(0x1a1b1e, 'black'), LACE = gloss(0xdedcd0), RENDER = of('render', 0xe3e1bd), GREY = of('render', 0x8d8a80), BRICK = of('pantile', 0x7c4438), FELT = of('concrete', 0x8b8c83), MOSSY = of('concrete', 0x8c8a63), DARKSLATE = of('slate', 0x3f4045), CHEEK = of('slate', 0x80827f);
const STONE = { tones: [0x918570, 0x897d69, 0x998c75, 0x827763, 0x948668, 0x8d826f, 0x9f9278, 0x7e7460, 0x978a72].map(lin), look: of('coursed', 0x918470), mortar: of('concrete', 0x9f927a), high: [0.15, 0.27], long: [0.2, 0.62], rag: 0.014, joint: 0.008, vary: 0.17, swell: 0.014, split: 0.22 };
const BLOCKS = [0x9a8a70, 0x8c7d66, 0xa39276, 0x94836a, 0x877963].map((c) => of('concrete', c)), KERB = [0x857b6b, 0x7a7162, 0x8d8271, 0x807563].map((c) => of('concrete', c));
const FOOT = 5, GUTTER = 0.25, REAR = -9.95, FALL = 0.746, BACK = 0.674, SLATES = { slate: [0x66655f, 0x6c6b65, 0x605f5a, 0x73716a], growth: [0x857a50, 0x8c8055, 0x7b7350, 0x918458], wide: 0.3, gauge: 0.19 };

// a, b: party walls; up: how much higher than the others; mid, top: the ridge; bays, door and the window over it, dormers: where along the front; yard: the ground before it; lights: roof windows [u, from, to];
// tower: the tall stair box behind [u0, u1, top, its window]; rear: the white dormers at the back; wing: [u0, u1, how far back, top, windows].
const HOUSES = [
  { id: 992434260, a: 0, b: 7.0, up: 0, bays: [2.6], door: [5.6, 6.55], over: [5.55, 6.5], yard: 6.5, lights: [[5.15, 6.15, 0.4, 0.58]], number: '1', tower: [4.6, 6.95, 15.55, true], rear: [2.45], wing: [3.9, 6.9, -15.6, 12.65, [0.5]], back: [2.3] },
  { id: 232699518, a: 7.0, b: 18.0, up: 0, bays: [9.3, 16.5], door: [12.2, 13.15], over: [12.2, 13.15], yard: 6.66, lights: [[12.3, 13.2, 0.42, 0.56]], red: [11.3, 13.9], rear: [9.3, 15.9], wing: [10.5, 15.0, -15.7, 12.65, [0.3]], back: [8.6, 16.6] },
  { id: 992434261, a: 18.0, b: 24.88, up: 0, bays: [23.14], door: [19.1, 20.05], over: [19.1, 20.0], yard: 6.95, lights: [[19.9, 20.7, 0.42, 0.56]], tower: [18.6, 21.0, 15.75], rear: [22.75], wing: [19.0, 22.9, -15.5, 12.8, [0.6]], back: [23.6] },
  { id: 992434262, a: 24.88, b: L, up: 0.41, bays: [30.16], door: [25.65, 26.6], over: [25.65, 26.5], yard: 7.35, lights: [[27.0, 27.8, 0.42, 0.56]], tower: [25.7, 28.25, 16.35, true], rear: [29.9], wing: [26.0, 29.6, -15.4, 13.25, [0.5]], back: [31.3] },
];
HOUSES.forEach((h, n) => { h.n = n; h.mid = h.up ? -4.86 : -4.7; h.top = 16.5 + (h.up ? 0.62 : 0); h.eave = h.top + (h.mid - GUTTER) * FALL; h.rear0 = h.top - (h.mid - REAR) * BACK; h.line = (o) => h.top - (o - h.mid) * FALL; h.behind = (o) => h.top - (h.mid - o) * BACK; });
const WALL = [6.5, 6.9], street = (u) => 6.18 + 0.031 * u, KERBTOP = (u) => street(u) + 0.52; // the street wall: its two faces, the pavement before it, its top

const sash = (u0, u1, y0, y1, grid, more) => ({ u0, u1, y0, y1, style: { split: [], grid, ...more?.style }, make: 'sash', paint: CREAM, frame: 0.055, deep: 0.05, ajar: false, sill: false, ...Object.fromEntries(Object.entries(more ?? {}).filter(([k]) => k !== 'style')) });
const plain = (u0, u1, y0, y1, more) => ({ u0, u1, y0, y1, style: { split: [0.5] }, make: 'casement', paint: WHITE, frame: 0.06, deep: 0.07, ajar: false, sill: false, ...more });

// Rough stones that stand out at a side of an opening or a corner, short and long by turns. s: which way they run from u.
function stones(m, f, u, s, y0, y1, seed, { out = 0.07, wide = [0.24, 0.46], skip = 0 } = {}) {
  if (m.level < 3) return; for (let y = y0, i = 0; y < y1 - 0.08; i++) { const h = Math.min(y1 - y, 0.27 + 0.05 * chance(i * 3.7 + seed)), w = wide[i % 2] * (0.9 + 0.2 * chance(i + seed * 3)); if (!skip || i % 2) hewn(m, f, blunt(s > 0 ? u : u - w, s > 0 ? u + w : u, y + 0.006, y + h - 0.006, i + seed * 3), tint(BLOCKS[Math.floor(chance(i * 9.3 + seed) * 5)], i + seed, 0.24), { seed: i * 7 + seed, out: out * (0.8 + 0.4 * chance(i * 5 + seed)), pale: 0.08, grow: 0 }); y += h; }
}
const course = (m, f, u0, u1, y0, y1, seed, out = 0.07) => (m.level > 2 ? hewn(m, f, blunt(u0, u1, y0 + 0.004, y1 - 0.004, seed), tint(BLOCKS[Math.floor(chance(seed) * 5)], seed), { seed, out, pale: 0.08, grow: 0 }) : m.box(f, u0, u1, -0.04, out, y0, y1, BLOCKS[1], { under: true }));

// A square bay, two storeys: cream posts about three sashes before and one at each side, a skirt of hung slates between the storeys, a flat lid that carries on the line of the gutter.
function bay(m, h, c, k) {
  const W = 1.3, D = 0.85, d = h.up, near = m.level > 2, fine = m.level > 1, some = m.level > 0.5, sides = [[F, c, W], [F.across(c - W, 0, -1), D / 2, D / 2], [F.across(c + W, 0, 1), -D / 2, D / 2]].map(([g, mid, half], i) => [i ? g : new Frame(...[F.at(0, D, 0)].flatMap(([x, , z]) => [x, z]), ...F.t), mid, half]);
  const floors = [{ y0: 7.2 + d * 0.8, sill: 7.55 + d * 0.8, head: 9.2 + d * 0.55, y1: 9.64 + d * 0.55, net: !(k + h.n) }, { y0: 10.4 + d, sill: 10.66 + d, head: 12.42 + d, y1: 12.8 + d }];
  for (const [e, q] of floors.entries()) for (const [i, [g, mid, half]] of sides.entries()) {
    const front = !i, cuts = front ? [[-1.16, -0.66, 1], [-0.48, 0.48, 2], [0.66, 1.16, 1]] : [[-half + (i === 1 ? 0.06 : 0.12), half - (i === 1 ? 0.12 : 0.06), 1]], holes = cuts.map(([p, r, n]) => sash(mid + p, mid + r, q.sill, q.head, [n, 2], { deep: 0.045, frame: 0.045, style: { net: e ? (k + h.n) % 3 === 2 && 'full' : q.net } }));
    const wall = { u0: mid - half, u1: mid + half, y0: q.y0, top: [[mid - half, q.y1], [mid + half, q.y1]], look: CREAM }; if (!some) { m.wall(g, wall); for (const w of holes) m.window(g, 0.015, w); continue; } m.wall(g, { ...wall, holes });
    if (!fine) continue; m.box(g, mid - half - (front ? 0.05 : 0), mid + half + (front ? 0.05 : 0), 0, 0.055, q.sill - 0.11, q.sill - 0.03, CREAM, { under: true }); m.box(g, mid - half - (front ? 0.04 : 0), mid + half + (front ? 0.04 : 0), 0, 0.04, q.head + 0.1, q.head + 0.16, CREAM, { under: true });
    if (near) for (const u of front ? [-1.235, -0.57, 0.57, 1.235] : [i === 1 ? half - 0.065 : -half + 0.065]) { const w = Math.abs(u) > 1 || !front ? 0.05 : 0.065; block(m, g, mid + u - w, mid + u + w, 0, 0.022, q.sill - 0.03, q.head + 0.02, CREAM, { c: 0.006 }); block(m, g, mid + u - w - 0.018, mid + u + w + 0.018, 0, 0.042, q.head + 0.02, q.head + 0.1, CREAM, { c: 0.008 }); block(m, g, mid + u - w - 0.015, mid + u + w + 0.015, 0, 0.036, q.sill - 0.03, q.sill + 0.1, CREAM, { c: 0.006 }); }
  }
  // the mouldings that step out under the lip and the lid
  const collar = (y, z, e, look = CREAM) => m.box(F, c - W - e, c + W + e, 0, D + e, y, z, look, { under: true }); if (fine) for (const q of floors) { collar(q.y1 - 0.2, q.y1 - 0.12, 0.035); collar(q.y1 - 0.12, q.y1 - 0.05, 0.07); collar(q.y1 - 0.05, q.y1, 0.11); }
  const low = floors[0].y1, high = floors[1].y0 + 0.05; collar(low, low + 0.05, 0.15, WHITE); collar(floors[1].y1, floors[1].y1 + 0.13, 0.17, WHITE); m.flat(F, [[c - W - 0.17, 0, floors[1].y1 + 0.135], [c + W + 0.17, 0, floors[1].y1 + 0.135], [c + W + 0.17, D + 0.17, floors[1].y1 + 0.135], [c - W - 0.17, D + 0.17, floors[1].y1 + 0.135]], [0, 0, 1], of('render', 0x7f8386));
  for (const [i, [g, mid, half]] of sides.entries()) skirt(m, g, i ? [i === 1 ? -0 : -D - 0.13, i === 1 ? D + 0.13 : 0, i === 1 ? 0 : -D - 0.01, i === 1 ? D + 0.01 : 0] : [c - W - 0.13, c + W + 0.13, c - W - 0.01, c + W + 0.01], low + 0.05, high, 0.13, h.n * 7 + k * 3 + i);
  // granite under it
  for (const [i, [g, mid, half]] of sides.entries()) { const e = 0.05, w = { u0: mid - half + e, u1: mid + half - e, o: -e, y0: h.yard - 0.4, top: [[mid - half + e, floors[0].y0 + 0.01], [mid + half - e, floors[0].y0 + 0.01]] }; if (near) ashlar(m, g, w, { ...STONE, high: [0.24, 0.3], long: [0.4, 0.8], split: 0, seed: h.n * 9 + i }); else m.wall(g, { ...w, look: STONE.look }); } if (some) m.box(F, c - W - 0.03, c + W + 0.03, 0, D + 0.03, floors[0].y0 - 0.06, floors[0].y0 + 0.02, CREAM, { under: true });
}
// Slates hung cornerwise, each row lapping the one under it, on a slope that flares outward to its foot: [a, b] along its foot, [p, q] along its top.
function skirt(m, g, [a, b, p, q], y0, y1, flare, seed) {
  const at = (s, t, e = 0) => [a + (b - a) * s + (p + (q - p) * s - a - (b - a) * s) * t, flare * (1 - t) ** 1.4 + 0.012 + e, y0 + (y1 - y0) * t], look = of('slate', 0x8b8878); if (m.level < 3) { m.flat(g, [at(0, 0), at(1, 0), at(1, 1), at(0, 1)], [0, 1, 0.2], look); return; }
  m.flat(g, [at(0, 0, -0.01), at(1, 0, -0.01), at(1, 0.5, -0.01), at(0, 0.5, -0.01)], [0, 1, 0.2], of('concrete', 0x605d51)); m.flat(g, [at(0, 0.5, -0.01), at(1, 0.5, -0.01), at(1, 1, -0.01), at(0, 1, -0.01)], [0, 1, 0.2], of('concrete', 0x605d51));
  const n = Math.max(2, Math.round((b - a) / 0.17)), rows = 9, r = 1 / rows, T = [0x8f8c7c, 0x84816f, 0x989484, 0x7a7869, 0x8c8673, 0xa09b88].map(lin);
  for (let j = rows; j >= 0; j--) for (let i = 0; i <= n; i++) { const s = (i + (j % 2 ? 0.5 : 0)) / n, e = 0.5 / n - 0.0035, clip = (v) => Math.min(1, Math.max(0, v)), t0 = Math.max(0, (j - 1) * r + 0.004), t1 = j * r, t2 = Math.min(1, (j + 1) * r), o = 0.004 + 0.007 * chance(i * 3 + j * 7 + seed), c = T[Math.floor(chance(i * 7.1 + j * 3.3 + seed) * 6)].map((v) => v * (0.88 + 0.24 * chance(i + j * 11 + seed)));
    const pts = [[s, t0, o + 0.004], [s + e, t1, o], [s, t2, 0], [s - e, t1, o]].map(([u, t, k]) => at(clip(u), clip(t), k)); if (s - e >= 1 || s + e <= 0 || t1 > 1) continue; m.flat(g, [pts[0], pts[1], pts[2]], [0, 1, 0.2], { layer: LAYER.concrete, color: c }); m.flat(g, [pts[0], pts[2], pts[3]], [0, 1, 0.2], { layer: LAYER.concrete, color: c }); }
}

function doorway(m, h) {
  const [a, b] = h.door, y0 = h.yard + 0.2, d = h.up, y1 = 9.25 + d * 0.6, T = y1 - 0.42, D = -0.16, fine = m.level > 1, near = m.level > 2, w = 0.07, box = (p, q, r, s, y, z, look = CREAM) => m.box(F, p, q, r, s, y, z, look, { under: true });
  box(a, a + w, D, -0.05, y0, y1); box(b - w, b, D, -0.05, y0, y1); box(a + w, b - w, D, -0.05, y1 - 0.06, y1); box(a + w, b - w, D, -0.03, T, T + 0.08); m.window(F, D + 0.01, { u0: a + w, u1: b - w, y0: T + 0.07, y1: y1 - 0.05, style: 'one', make: 'casement', paint: CREAM, frame: 0.02, ajar: false });
  const l = a + w, r = b - w, O = D + 0.01, H = T - y0; if (near) { block(m, F, l + 0.004, r - 0.004, O - 0.04, O + 0.02, y0 + 0.02, T - 0.004, WHITE, { c: 0.004 }); for (const s of [0, 1]) for (const [p, q] of [[0.09, 0.36], [0.45, 0.93]]) { const u0 = l + 0.08 + (s * (r - l - 0.08)) / 2, u1 = u0 + (r - l - 0.24) / 2, v0 = y0 + H * p, v1 = y0 + H * q, e = 0.022; for (const [g0, g1, k0, k1] of [[u0, u0 + e, v0, v1], [u1 - e, u1, v0, v1], [u0, u1, v0, v0 + e], [u0, u1, v1 - e, v1]]) block(m, F, g0, g1, O + 0.015, O + 0.034, k0, k1, WHITE, { c: 0.003 }); block(m, F, u0 + e + 0.02, u1 - e - 0.02, O + 0.015, O + 0.027, v0 + e + 0.02, v1 - e - 0.02, WHITE, { c: 0.005 }); }
    if (h.number) { lettering(m, F, 'house 1', { mid: (l + r) / 2, o: O + 0.025, y: y0 + H * 0.78, high: 0.085, look: IRON }); } const k = gloss(0xa98d4b); m.mesh.bar(F.at(r - 0.07, O + 0.02, y0 + H * 0.47), F.at(r - 0.07, O + 0.065, y0 + H * 0.47), 0.025, k, 8); block(m, F, (l + r) / 2 - 0.13, (l + r) / 2 + 0.13, O + 0.02, O + 0.032, y0 + H * 0.395, y0 + H * 0.43, k, { c: 0.003 });
  } else m.flat(F, [[l, O + 0.02, y0], [r, O + 0.02, y0], [r, O + 0.02, T], [l, O + 0.02, T]], [0, 1, 0], WHITE);
  block(m, F, a - 0.12, b + 0.12, -0.2, 0.42, h.yard - 0.3, y0, KERB[2], { c: 0.02 }); return fine;
}

function front(m, h) {
  const { a, b } = h, d = h.up, some = m.level > 0.5, fine = m.level > 1, near = m.level > 2, [p, q] = h.over, w = sash(p, q, 10.55 + d * 1.1, 12.3 + d * 1.1, [2, 2], { deep: 0.13, frame: 0.06, style: { net: h.n < 2 && 'full' } }), [u0, u1] = h.door, y1 = 9.25 + d * 0.6, yard = h.yard + 0.2, head = h.line(0) - 0.12, wall = { u0: a, u1: b, y0: FOOT, top: [[a, head], [b, head]] };
  if (!some) { m.wall(F, { ...wall, look: STONE.look }); m.window(F, 0.02, w); m.flat(F, [[u0, 0.02, yard], [u1, 0.02, yard], [u1, 0.02, y1], [u0, 0.02, y1]], [0, 1, 0], WHITE); } else { ashlar(m, F, { ...wall, holes: [w, { u0, u1, y0: yard, y1, style: null, sill: false, deep: 0.16 }], ...(near && {}) }, { ...STONE, seed: 5 + h.n * 11, low: h.yard + 0.25, skip: h.bays.map((c) => ({ u0: c - 1.28, u1: c + 1.28, y0: FOOT, y1: 12.8 + d })) }); doorway(m, h); }
  for (const c of h.bays) bay(m, h, c, h.bays.indexOf(c));
  if (some) { course(m, F, p - 0.34, q + 0.34, w.y1, w.y1 + 0.27, h.n); m.box(F, p - 0.14, q + 0.14, -0.1, 0.1, w.y0 - 0.14, w.y0, BLOCKS[3], { under: true }); course(m, F, u0 - 0.36, u1 + 0.36, y1, y1 + 0.3, h.n + 3); }
  stones(m, F, p, -1, w.y0, w.y1, h.n + 1); stones(m, F, q, 1, w.y0, w.y1, h.n + 2); stones(m, F, u0, -1, yard, y1, h.n + 3); stones(m, F, u1, 1, yard, y1, h.n + 4); for (const c of h.bays) for (const s of [-1, 1]) for (const [y, z] of [[7.0 + d, 9.5 + d * 0.6], [10.5 + d, 12.45 + d]]) { const u = c + s * 1.44; if (u > a + 0.75 && u < b - 0.5) stones(m, F, u, s, y, z, h.n * 3 + s + y, { wide: [0.22, 0.34] }); }
  if (!h.n) { stones(m, F, 0, 1, 6.4, 12.6, 31, { wide: [0.36, 0.62] }); } if (h.n === 3) stones(m, F, L, -1, 7.2, 13, 33, { wide: [0.36, 0.62] });
  // gutters between the bays' lids, a pipe, a lamp by the corner of number 1
  const gy = h.eave, cuts = [a, ...h.bays.flatMap((c) => [c - 1.47, c + 1.47]), b]; if (some) m.box(F, a, b, -0.02, 0.1, gy - 0.18, gy - 0.06, BLOCKS[1], { under: true }); for (let i = 0; i < cuts.length; i += 2) if (cuts[i + 1] - cuts[i] > 0.2) { const r = cuts[i] - (i || h.n ? 0 : 0.12), s = cuts[i + 1]; if (near) { gutter(m, F, r, s, GUTTER - 0.01, gy, WHITE); m.box(F, r, s, 0.1, GUTTER - 0.02, gy - 0.12, gy - 0.02, WHITE, { under: true }); } else if (some) m.box(F, r, s, 0, GUTTER + 0.09, gy - 0.1, gy, WHITE, { under: true }); }
  for (const u of { 0: [0.75], 1: [18.3], 3: [25.2] }[h.n] ?? []) if (near) pipe(m, F, u, 0.05, h.yard, gy - 0.12, CREAM, 0.24); else if (fine) m.pipe(F, u, 0, h.yard, gy - 0.12, CREAM);
  if (!h.n) carriageLamp(m, F, 0.34, 0.05, 9.12, 0.18);
}

function dormer(m, c, h) { // white, its sash up into the gable under a curved head
  const w = 0.42, d = h.up * 1.45, y0 = 13.6 + d, y1 = 14.94 + d, near = m.level > 2; m.dormer(F, -0.79, { u0: c - w, u1: c + w, y0, y1, eave: -0.12, peak: 0.58, into: 2.9, wide: 0.2, style: { split: [], grid: [2, 2] }, make: 'sash', paint: WHITE, frame: 0.055, sill: false, ajar: false, look: WHITE, cheeks: CHEEK, cover: of('slate', 0x6d6a5f), foot: 0.25, lip: 0.06, over: 0.09, ridge: of('concrete', 0x8a7138) });
  if (m.level > 1) { segment(m, F, { u0: c - w, u1: c + w, y1: y1 + 0.002 }, { o: -0.786, rise: 0.17, look: WHITE, paint: WHITE, depth: 0.075 }); m.box(F, c - w - 0.07, c + w + 0.07, -0.83, -0.72, y0 - 0.06, y0, WHITE, { under: true }); } if (near) for (const s of [-1, 1]) { const u = c + s * (w + 0.17), e = [u - s * 0.03, -0.77, y0 + 0.02], g = [u - s * 0.03, -0.77, y1 - 0.14]; m.mesh.bar(F.at(...e), F.at(...g), 0.008, WHITE, 4); }
}

function roof(m, h) {
  const { a, b } = h, fine = m.level > 1, near = m.level > 2, A = h.n ? a : a - 0.14, E = h.n === 3 ? b + 0.1 : b, gold = lichen({ ridge: 0.6, all: 0.04, long: b - a, left: h.n ? 0.1 : 0.45, seed: 3 + h.n });
  slated(m, F, { left: () => A, right: () => E, top: [h.mid, h.top], foot: [GUTTER, h.eave], ...SLATES, grown: gold, seed: 3 + h.n }); slated(m, F, { left: () => A, right: () => E, top: [h.mid, h.top], foot: [REAR - 0.15, h.behind(REAR - 0.15)], ...SLATES, slate: [0x474649, 0x504e50, 0x3f3f42, 0x58564f], grown: lichen({ ridge: 0.3, all: 0.06, long: b - a, seed: 7 + h.n }), seed: 13 + h.n });
  for (const [o, y] of [[GUTTER, h.eave], [REAR - 0.15, h.behind(REAR - 0.15)]]) m.flat(F, [[A, o, y - 0.02], [E, o, y - 0.02], [E, o > 0 ? 0 : REAR, y - 0.02], [A, o > 0 ? 0 : REAR, y - 0.02]], [0, 0, -1], WHITE); if (fine) ridge(m, F, A, E, h.mid, h.top + 0.1, FALL, of('concrete', 0x6f6645), { r: 0.11 }); { const y = h.behind(REAR - 0.15); if (near) gutter(m, B, -E, -A, 0.15 - REAR, y, WHITE); else if (fine) m.box(B, -E, -A, 0.1 - REAR, 0.24 - REAR, y - 0.1, y, WHITE, { under: true }); }
  for (const c of h.bays) dormer(m, c, h); if (fine) for (const [u0, u1, from, to] of h.lights) m.skylight(F, { u0, u1, mid: h.mid, ridge: h.top, o: GUTTER, y: h.eave, from, to });
  if (!h.n && near) for (let i = 0; i < 46; i++) { const u = 5.2 + 1.05 * chance(i * 3.1), o = -0.25 - 1.45 * chance(i * 5.3), l = 0.06 + 0.16 * chance(i), w = 0.03 + 0.05 * chance(i * 7), y = (q) => h.line(q) + 0.046; m.flat(F, [[u, o, y(o)], [u + w, o + l * 0.2, y(o + l * 0.2)], [u + w * 0.7, o + l, y(o + l)], [u - w * 0.4, o + l * 0.8, y(o + l * 0.8)]], [0, FALL, 1], tint(of('concrete', 0xaaa892), i, 0.3)); } // pale lichen washed down from the roof window (P1373)
  if (h.n === 3) { const k = HOUSES[2], P = [[GUTTER, h.eave], [h.mid, h.top], [REAR, h.behind(REAR)], [REAR, k.behind(REAR)], [k.mid, k.top - 0.02], [GUTTER, k.eave]].map(([o, y]) => [a - 0.01, o, y]); for (const [i, j] of [[0, 1], [1, 2]]) { const [p, q] = [P[i], P[j]], [r, s] = [P[[4, 3][i]], P[[5, 4][i]]]; m.flat(F, [p, q, r, s], [-1, 0, 0], GREY); if (fine) m.flat(F, [p, q, [a - 0.05, q[1], q[2] - 0.16], [a - 0.05, p[1], p[2] - 0.16]], [-1, 0, 0], WHITE); } }
}

function ends(m, h) {
  const fine = m.level > 1, line = [[REAR, h.behind(REAR) - 0.04], [h.mid, h.top - 0.04], [0, h.line(0) - 0.04]], verge = (g, s) => { for (const [p, q] of [[[GUTTER, h.eave], [h.mid, h.top]], [[REAR - 0.15, h.behind(REAR - 0.15)], [h.mid, h.top]]]) m.flat(g, [[s * p[0], 0.13, p[1] + 0.03], [s * q[0], 0.13, q[1] + 0.03], [s * q[0], 0.13, q[1] - 0.16], [s * p[0], 0.13, p[1] - 0.16]], [0, 1, 0], WHITE); };
  if (!h.n) { const g = F.across(0, 0, -1); ashlar(m, g, { u0: REAR, u1: 0, y0: FOOT, top: line }, { ...STONE, seed: 71, swell: 0.01 }); stones(m, g, 0, -1, 6.4, 12.6, 31, { wide: [0.62, 0.36] }); stones(m, g, REAR, 1, 6.4, 12.7, 37, { wide: [0.36, 0.6] }); if (m.level > 0.5) verge(g, 1); }
  if (h.n === 3) { const g = F.across(L, 0, 1); m.wall(g, { u0: 0, u1: -REAR, y0: FOOT, top: line.map(([o, y]) => [-o, y]).reverse(), look: GREY }); if (fine) verge(g, -1); }
}

// What was built on behind, cream and pale green: a stair box up into the roof, white dormers, a flat-roofed wing (P131, P459).
function rear(m, h) {
  const { a, b } = h, some = m.level > 0.5, fine = m.level > 1, near = m.level > 2, O = -REAR, head = h.behind(REAR) - 0.05, row = h.back.flatMap((c) => [plain(-c - 0.55, -c + 0.55, 11.15 + h.up, 12.45 + h.up), plain(-c - 0.55, -c + 0.55, 7.9 + h.up, 9.3 + h.up)]).filter((w) => some);
  const wall = { u0: -b, u1: -a, o: O, y0: FOOT, top: [[-b, head], [-a, head]] }; if (fine) ashlar(m, B, { ...wall, holes: row }, { ...STONE, seed: 81 + h.n, swell: 0.008, rag: 0 }); else m.wall(B, { ...wall, look: STONE.look, holes: row });
  const box = (u0, u1, line, look, holes = [], sides = {}) => { const P = line, far = P.at(-1), g = F.across(u1, 0, 1), k = F.across(u0, 0, -1), rise = (s) => [...P.map(([o, y]) => [s * o, y])].sort((p, q) => p[0] - q[0]); // line: its roof from the slope of slates outward [o, y]
    m.wall(B, { u0: -u1, u1: -u0, o: -far[0], y0: sides.foot ?? FOOT, top: [[-u1, far[1]], [-u0, far[1]]], look, holes: some ? holes : [] }); for (const [f, s, hs] of [[g, -1, sides.east], [k, 1, sides.west]]) { const top = rise(s), w = { u0: top[0][0], u1: top.at(-1)[0], y0: sides.foot ?? FOOT, top, look }; m.wall(f, { ...w, holes: some ? hs ?? [] : [] }); }
    for (let i = 1; i < P.length; i++) { const [p, q] = [P[i - 1], P[i]], e = i === P.length - 1 ? 0.08 : 0; m.flat(F, [[u0 - 0.06, p[0], p[1] + 0.05], [u1 + 0.06, p[0], p[1] + 0.05], [u1 + 0.06, q[0] - e, q[1] + 0.05], [u0 - 0.06, q[0] - e, q[1] + 0.05]], [0, -(p[1] - q[1]), 1 + (p[0] - q[0])], i > 1 ? MOSSY : FELT); if (some) for (const u of [u0 - 0.06, u1 + 0.06]) m.flat(F, [[u, p[0], p[1] + 0.05], [u, q[0] - e, q[1] + 0.05], [u, q[0] - e, q[1] - 0.08], [u, p[0], p[1] - 0.08]], [u - (u0 + u1) / 2, 0, 0], WHITE); } if (some) m.box(F, u0 - 0.06, u1 + 0.06, far[0] - 0.1, far[0], far[1] - 0.08, far[1] + 0.05, WHITE, { under: true, back: true }); };
  const meet = (y) => h.mid - (h.top - y) / BACK; // where a level roof runs into the slates
  { const [u0, u1, far, y, at] = h.wing, foot = FOOT, c = -u1 + (u1 - u0) * at[0]; box(u0, u1, [[REAR, y], [far, y]], RENDER, [plain(c - 0.6, c + 0.6, y - 1.7, y - 0.6), plain(c - 0.6, c + 0.6, 7.6 + h.up, 8.9 + h.up)], { foot, west: [plain(-14.6, -14.2, y - 1.8, y - 0.65), plain(-12.5, -12.1, y - 1.8, y - 0.65)] }); }
  if (h.tower) { const [u0, u1, y, win] = h.tower, c = -(u0 + u1) / 2; box(u0, u1, [[meet(y), y], [-11.3, y], [-12.9, y - 1.05]], RENDER, win ? [plain(c - 0.42, c + 0.42, y - 2.15, y - 1.3)] : [], { foot: h.wing[3] - 0.1, west: [plain(-9.9, -9.65, y - 1.3, y - 0.4)] }); cowl(m, u0 + 1.3, -9.2, y + 0.05); }
  if (h.red) { const [u0, u1] = h.red, y = 15.5; box(u0, u1, [[meet(y), y], [-9.95, y]], BRICK, [plain(-u1 + 0.35, -u1 + 1.5, 13.45, 14.85)], { foot: 12.6 }); m.box(F, u1, u1 + 0.42, -10.35, -8.6, 12.6, 15.5, RENDER, { back: true }); if (some) m.box(F, u1 - 0.04, u1 + 0.46, -10.4, -8.6, 15.5, 15.6, of('concrete', 0x8f7f45), { back: true, under: true }); cowl(m, u0 + 1.2, -8.6, y + 0.05); }
  for (const c of h.rear) { const y = 15.42 + h.up * 1.2, o = -8.45, w = 0.95; box(c - w, c + w, [[meet(y), y], [o, y]], DARKSLATE, [plain(-c - 0.66, -c + 0.66, y - 1.32, y - 0.14)], { foot: h.behind(o) - 0.4 }); }
  function cowl(k, u, o, y) { if (k.level < 2) return; const [x, , z] = F.at(u, o, 0); k.mesh.lathe({ x, z, sides: near ? 14 : 7, rings: [[0.16, y - 0.02], [0.16, y + 0.18], [0.3, y + 0.2], [0.33, y + 0.28], [0.26, y + 0.36], [0.001, y + 0.4]], ...of('render', 0xa6a8a4) }); }
}

// The street wall of long granite blocks with a railing on it and a clipped hedge grown up through the railing, a gate before each door, a way in from it.
const KERBFACE = new Frame(...[F.at(0, WALL[1] - 0.03, 0)].flatMap(([x, , z]) => [x, z]), ...F.t);
function boundary(m, h) {
  const { a, b, n } = h, some = m.level > 0.5, fine = m.level > 1, near = m.level > 2, [p, q] = WALL, g0 = h.door[0] - 0.1, g1 = h.door[1] + 0.1, from = n ? a : -0.15, tone = (k) => tint(KERB[k % 4], k * 3 + n, 0.22);
  for (const [i, [u, v]] of [[from, g0], [g1, b]].entries()) {
    if (v - u < 0.2) continue; const k = fine ? Math.max(1, Math.round((v - u) / 1.3)) : 1; for (let j = 0; j < k; j++) { const c = u + ((v - u) * j) / k, d = u + ((v - u) * (j + 1)) / k, e = fine ? 0.005 : 0, y = KERBTOP((c + d) / 2), lo = street(c) - 0.3, look = tone(j + i * 5); block(m, F, c + e, d - e, p, q - (near ? 0.03 : 0), lo, y + 0.012 * chance(j + n), look, { c: 0.03, back: true }); if (near) hewn(m, KERBFACE, [[c, lo], [d, lo], [d, y - 0.03 - 0.02 * chance(j * 3)], [d - 0.03, y - 0.004], [(c + d) / 2, y + 0.006], [c + 0.03, y - 0.006], [c, y - 0.03]], look, { seed: j * 3 + n * 17 + i, out: 0.03, pale: 0.16, grow: 0, rough: 1.5 }); }
    if (fine) castRail(m, F, { u0: u + 0.05, u1: v - 0.03, o: 6.72, foot: KERBTOP, rail: (c) => KERBTOP(c) + 0.66, look: IRON, ends: [!i ? !n : true, !i || n === 3] });
    const P = [u + (i || n ? 0.02 : 0.1), v - (i ? 0 : 0.02)], pts = (P[1] - P[0] > 4 && some ? [P[0], (P[0] + P[1]) / 2, P[1]] : P).map((c) => { const [x, , z] = F.at(c, 6.4, 0); return [x, z, KERBTOP(c) - 0.35]; }); clippedHedge(m.mesh, pts, { high: 1.5 - 0.012 * (u + v) / 2, wide: 0.68, tint: [0x4a632a, 0x3b5222, 0x5e7a35, 0x2e431b, 0x6d873e], under: 0x2a3a1a, leaf: near ? 1 : 0.75, back: 0.5, coat: near ? 3 : 0.9 }, m.level);
  }
  const way = [[g0, q - 0.05, street(g0) + 0.03], [g1, q - 0.05, street(g1) + 0.03], [g1, 5.4, h.yard + 0.01], [g0, 5.4, h.yard + 0.01]]; m.flat(F, way, [0, 0, 1], of('concrete', 0x8a8274)); m.flat(F, [way[3], way[2], [g1, 0.4, h.yard + 0.03], [g0, 0.4, h.yard + 0.03]], [0, 0, 1], of('concrete', 0x8f877a)); if (some) m.box(F, g0, g1, p + 0.05, q + 0.02, street(g0) - 0.2, street(g0) + 0.07, KERB[0]);
  if (fine) { const y = street(g0) + 0.13, t = KERBTOP(g0) + 0.64, bar = (u0, y0, u1, y1, r) => m.mesh.bar(F.at(u0, 6.72, y0), F.at(u1, 6.72, y1), r, IRON, near ? 6 : 3), l = g0 + 0.05, r = g1 - 0.05; for (const u of [l, r]) bar(u, y, u, t + 0.06, 0.016); for (const v of [y + 0.02, y + 0.33, y + 0.5, t - 0.02]) bar(l, v, r, v, 0.011); for (let i = 1; i < 6; i++) { const u = l + ((r - l) * i) / 6; bar(u, y + 0.5, u, t + 0.12, 0.0085); if (near) { const [x, , z] = F.at(u, 6.72, 0); m.mesh.lathe({ x, z, sides: 5, rings: [[0.009, t + 0.1], [0.024, t + 0.13], [0.011, t + 0.16], [0.02, t + 0.2], [0.001, t + 0.28]], ...IRON }); } } for (let i = 1; i < 12 && near; i++) { const u = l + ((r - l) * i) / 12; bar(u, y, u, y + 0.33, 0.006); } }
  if (some) { plant(m.mesh, OWN.gardens[`springfield${n + 1}`] ?? [], m.level); if (n === 1) palm(m, 9.95, 4.55, h.yard); }
}
// The great cabbage palm before the second house: several grey stems from one foot, a head of leaves on each (P1373, P304).
function palm(m, u, o, y) {
  const bark = of('rubble', 0x8d8072), near = m.level > 2, at = ([a, b, h]) => F.at(u + a, o + b, h), rows = [], sides = near ? 8 : 4, stem = (r, ...P) => { for (let j = 1; j < P.length; j++) m.mesh.bar(at(P[j - 1]), at(P[j]), r * (1 - 0.1 * j), bark, sides); };
  stem(0.11, [0, 0, y - 0.3], [-0.03, 0, 8.3], [0, 0, 9.25]); stem(0.085, [0, 0, 9.2], [-0.25, 0.05, 10.2], [-0.2, 0.05, 11.0], [-0.42, 0.1, 12.0]); stem(0.085, [0, 0, 9.2], [0.45, -0.05, 9.75], [0.66, -0.1, 10.5], [0.6, -0.1, 11.3], [0.56, -0.1, 12.1]); stem(0.065, [0.62, -0.1, 10.4], [1.1, 0.1, 10.9], [1.3, 0.15, 11.35]); stem(0.06, [-0.22, 0.05, 10.6], [0.15, 0.3, 11.0], [0.34, 0.35, 11.5]); stem(0.055, [0.45, -0.05, 9.75], [1.0, -0.4, 10.1], [1.5, -0.5, 10.75]);
  for (const [i, [a, b, h, s]] of [[-0.42, 0.1, 12.1, 1.5], [0.56, -0.1, 12.25, 1.6], [1.3, 0.15, 11.45, 1.4], [0.34, 0.35, 11.55, 1.2], [1.5, -0.5, 10.8, 1.3], [-0.06, 0.1, 8.75, 0.5]].entries()) { const [X, Y, Z] = at([a, b, h]); rows.push(['crown', X, Z, Y, s, i]); }
  plant(m.mesh, rows, m.level, true);
}

// The white house behind, seen over the roofs from the harbour (P206): brown tiles, a gable to the west, a range turned south from it.
function white(mesh, level, _, Maker) {
  const m = new Maker(mesh, level), A = new Frame(578.3, -604.4, 0.96601, -0.25851), fine = level > 1, near = level > 2, some = level > 0.5, W = of('render', 0xe9eaea), TILE = { tones: [0x4f4744, 0x57504b, 0x484140, 0x5f554e] }, R = { mid: 3.53, top: 16.05, eave: 14.0 }, S = { mid: 4.7, top: 15.7, eave: 14.1, u: 1.97, e: 7.36, end: 15.85 }, f1 = (R.top - R.eave) / (R.mid + 0.28), f2 = (S.top - S.eave) / (S.mid - S.u + 0.25), foot = 5.2;
  const win = (u0, u1, y0, y1, split = [], more) => ({ u0, u1, y0, y1, style: { split, vent: split.length ? undefined : [0.2] }, make: 'casement', paint: WHITE, frame: 0.065, deep: 0.1, ajar: false, sill: true, ...more }), G = A.across(0, 0, -1), N = A.back(0, 0), ew = A.across(7.35, 0, 1), w2 = A.across(S.u, 0, -1), down = (u0, u1) => win(u0, u1, 8.4, 9.9);
  const wall = (g, w, holes) => { if (some) m.wall(g, { look: W, ...w, holes }); else { m.wall(g, { look: W, ...w }); for (const h of holes) m.window(g, (w.o ?? 0) + 0.02, h); } }, head = (u) => R.top - f1 * Math.abs(u - R.mid) - 0.04, h2 = (u) => S.top - f2 * Math.abs(u - S.mid) - 0.04;
  wall(G, { u0: 0, u1: 7.06, y0: foot, top: [[0, head(0)], [R.mid, head(R.mid)], [7.06, head(7.06)]] }, [win(0.55, 1.75, 12.2, 14.0, [], { style: { split: [], vent: [0.22] } }), down(0.7, 2.1), down(4.4, 5.8)]);
  wall(N, { u0: -7.35, u1: 0, y0: foot, top: [[-7.35, head(0)], [0, head(0)]] }, [[0.65, 1.45], [2.0, 2.95], [3.95, 4.8], [5.6, 6.5]].map(([p, q]) => win(-7.35 + p, -7.35 + q, 12.35, 13.9)).concat([down(-6.6, -5.4), down(-2.6, -1.4)]));
  wall(ew, { u0: -S.end, u1: 0, y0: foot, top: [[-S.end, h2(7.36)], [-7.06, h2(7.36)], [-7.05, head(7.06)], [-R.mid, head(R.mid)], [0, head(0)]] }, [win(-13.6, -12.4, 12.4, 13.8), win(-9.8, -8.6, 12.4, 13.8), win(-4.1, -2.9, 12.4, 13.8), down(-13.6, -12.4), down(-4.1, -2.9)]);
  const south = new Frame(...[A.at(0, S.end, 0)].flatMap(([x, , z]) => [x, z]), ...A.t); wall(south, { u0: S.u, u1: 7.36, y0: foot, top: [[S.u, h2(S.u)], [S.mid, h2(S.mid)], [7.36, h2(7.36)]] }, [win(4.1, 5.3, 12.4, 13.8), down(4.1, 5.3)]); m.wall(new Frame(...[A.at(0, 7.06, 0)].flatMap(([x, , z]) => [x, z]), ...A.t), { u0: 0, u1: S.u + 1.3, y0: foot, top: [[0, head(7.06)], [S.u + 1.3, head(7.06)]], look: W });
  // the turned range: its first two metres are a dark recess with a small window, where an iron stair comes up
  wall(w2, { u0: 8.86, u1: S.end, y0: foot, top: [[8.86, h2(S.u)], [S.end, h2(S.u)]] }, [win(9.75, 10.8, 12.5, 14.0, [], { style: { split: [], vent: [0.22] } }), win(12.3, 13.4, 12.5, 14.0, [], { style: { split: [], vent: [0.22] } }), down(10, 11.2), down(12.8, 14)]); m.wall(A.across(S.u + 1.2, 0, -1), { u0: 7.06, u1: 8.86, y0: foot, top: [[7.06, h2(S.u)], [8.86, h2(S.u)]], look: of('render', 0xb9babb), holes: some ? [win(7.6, 8.15, 12.9, 13.95)] : [] }); m.flat(A, [[S.u, 8.86, foot], [S.u + 1.2, 8.86, foot], [S.u + 1.2, 8.86, h2(S.u)], [S.u, 8.86, h2(S.u)]], [0, -1, 0], W);
  m.box(A, S.u - 0.9, S.u + 1.2, 7.06, 8.86, 11.55, 11.7, of('concrete', 0x8e8d88), { under: true, back: true }); if (fine) for (let i = 0; i < 14; i++) m.box(A, S.u - 0.95, S.u - 0.1, 8.86 + i * 0.25, 9.12 + i * 0.25, 11.5 - i * 0.36, 11.54 - i * 0.36, IRON, { under: true, back: true }); if (fine) { const rail = (p, q) => m.mesh.bar(A.at(...p), A.at(...q), 0.02, IRON, 5); rail([S.u - 0.93, 7.1, 12.65], [S.u - 0.93, 8.86, 12.65]); rail([S.u - 0.93, 8.86, 12.65], [S.u - 0.93, 12.3, 7.7]); for (let i = 0; i < 8; i++) rail([S.u - 0.93, 8.86 + i * 0.49, 11.6 - i * 0.7], [S.u - 0.93, 8.86 + i * 0.49, 12.65 - i * 0.7]); } // the stair's run is judged; only its head shows
  // roofs
  const tiled = (f, u0, u1, mid, top, o, y, seed, from) => { const k = { layer: LAYER.pantile, color: lin(0x5a524d), whole: true }; if (near) rolltiles(m, f, { u0, u1, mid, ridge: top, o, y, tones: TILE.tones.map(lin), seed, wide: 0.33, ...(from && { from }) }); else m.flat(f, [[u0, mid, top + 0.03], [u1, mid, top + 0.03], [u1, o, y + 0.03], [u0, o, y + 0.03]], [0, Math.sign(o - mid) * (top - y), Math.abs(o - mid)], k); };
  tiled(A, -0.15, 7.5, R.mid, R.top, -0.28, R.eave, 1); tiled(A, -0.15, 7.5, R.mid, R.top, 7.34, R.eave, 2); const Q = A.across(0, 0, 1), P = A.across(0, 0, -1); tiled(P, 4.2, S.end + 0.15, -S.mid, S.top, 0.25 - S.u, S.eave, 3); tiled(Q, -S.end - 0.15, -4.2, S.mid, S.top, 7.36 + 0.25, S.top - f2 * (7.61 - S.mid), 4);
  if (fine) { const t = of('concrete', 0x8f6a2c); ridge(m, A, -0.15, 7.5, R.mid, R.top + 0.11, f1, t, { r: 0.12 }); ridge(m, P, 4.0, S.end + 0.15, -S.mid, S.top + 0.11, f2, t, { r: 0.12 }); }
  for (const s of [-1, 1]) { const o = R.mid + s * 3.81; if (some) m.flat(G, [[R.mid, 0.15, R.top + 0.02], [o, 0.15, R.eave + 0.02], [o, 0.15, R.eave - 0.16], [R.mid, 0.15, R.top - 0.16]], [0, 1, 0], WHITE); } m.box(N, -7.5, 0.15, 0.02, 0.34, R.eave - 0.14, R.eave - 0.01, WHITE, { under: true }); m.box(w2, 7.06, S.end + 0.1, 0.02, 0.3, S.eave - 0.14, S.eave - 0.01, WHITE, { under: true }); m.box(A.across(7.36, 0, 1), -S.end - 0.1, 0, 0.02, 0.3, S.eave - 0.2, S.eave - 0.06, WHITE, { under: true }); if (fine) m.pipe(N, -0.12, 0, 6, R.eave - 0.15, WHITE);
}

// The pavement along the church's yard and the terrace: worn tar behind a kerb of granite, dropped at its west end. The survey's ground is sunk under it, 2 m at a time.
const PATH = [[-24, 5.6], [-20, 5.74], [-12, 5.89], [-4, 6.04], [0, 6.19], [34, street(34) + 0.01]], EDGE = 8.72, walk = (u) => { const i = Math.max(1, PATH.findIndex(([a]) => a >= u)), [a, y] = PATH[i - 1], [b, z] = PATH[i]; return y + ((z - y) * (u - a)) / (b - a); };
export const SPRINGFIELD_FEET = Array.from({ length: 28 }, (_, i) => -24 + i * 2).flatMap((u) => [[6.6, 8.5, 0.12], [8.5, 11, 0.05]].map(([o0, o1, d]) => ({ floor: walk(u) - d, ring: [[u, o0], [u + 2, o0], [u + 2, o1], [u, o1]].map(([a, o]) => { const [x, , z] = F.at(a, o, 0); return [x, z]; }) })));
function pavement(m, from, to) {
  const n = m.level > 1 ? Math.round((to - from) / 1.1) : Math.max(1, Math.round((to - from) / 8)), TAR = of('concrete', 0x6d6a64), at = (i) => from + ((to - from) * i) / n, j = m.level > 1 ? 0.005 : 0;
  for (let i = 0; i < n; i++) { const a = at(i), b = at(i + 1), p = walk(a), q = walk(b), look = tint(KERB[(i * 7) % 4], i + 2, 0.2), W = EDGE; m.flat(F, [[a, 6.85, p + 0.02], [b, 6.85, q + 0.02], [b, W - 0.15, q], [a, W - 0.15, p]], [0, 0, 1], { ...TAR, whole: true }); if (m.level < 1) continue;
    m.flat(F, [[a + j, W - 0.15, p + 0.004], [b - j, W - 0.15, q + 0.004], [b - j, W - 0.012, q - 0.004], [a + j, W - 0.012, p - 0.004]], [0, 0, 1], look); m.flat(F, [[a + j, W - 0.012, p - 0.004], [b - j, W - 0.012, q - 0.004], [b - j, W, q - 0.35], [a + j, W, p - 0.35]], [0, 1, 0], look); }
}

const made = (h) => (mesh, level, _, Maker) => { const m = new Maker(mesh, level); front(m, h); roof(m, h); ends(m, h); rear(m, h); boundary(m, h); pavement(m, h.n ? h.a : -24, h.b); };
export const SPRINGFIELD = { ...Object.fromEntries(HOUSES.map((h) => [h.id, made(h)])), 232960430: white };
