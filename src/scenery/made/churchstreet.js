// The granite terrace on Church Street, Hugh Town: seven houses in one row looking north, from the grey end house at the east to the one beside the Bell Rock Hotel. From the east: OpenStreetMap 992433922
// (the grey one), ..921, ..920 (Warleggan), ..919 (Minalto), ..918, ..917 and ..916. Granite in even courses, white sashes, canted bays under slate hips, white gabled dormers, iron railings on a kerb of granite.
// P1388 and P1493 stand before Warleggan, P1424 in its garden, P1397 at Minalto's gate, P1164 before 918, P305 looks along the row (2011); P1490 is from the hill at the east, P466 has the backs from the air.
// Five street cameras were solved together with the laser survey's roofs as ties. One plan with a table of what differs. Warleggan is as in P1388, before its new slates (P1164, 2024).
// P1398 shows ..916's end by the hotel. Judged: 921's bays, door and front garden (behind shrubs in every photograph, made as Warleggan's mirror), all walls at the back and their windows under the dormers, the back wings' openings (outline from the
// map, heights from the survey), 922's ground floor, 916's garden, rooms.
// u runs along the front from the party wall of 922 and 921, left to right as seen from the street; o out from the granite's face; heights are above mean sea level.
import { PAINTS, ashlar, block, carriageLamp, castRail, chance, gutter, pipe, ridge, segment, slateEdge } from '../kit.js';
import { plant } from '../garden.js';
import { Frame, lin } from '../parts.js';
import { GRANITE } from '../recipes.js';
import { LAYER } from '../textures.js';
import { lettering } from './lettering.js';
import OWN from './own.gen.js';

const F = new Frame(580.869, -538.372, -0.977, 0.213), B = F.back(0, 0); // B looks out at the back: its u and o are F's turned about
const of = (layer, hex) => ({ layer: LAYER[layer], color: lin(hex) }), gloss = (hex, as = 'white') => ({ ...PAINTS[as], color: lin(hex) });
const WHITE = gloss(0xeeeeec), CREAM = gloss(0xc9c0ad), NAVY = gloss(0x1c2238, 'navy'), IRON = gloss(0x1b1c20, 'black'), LILAC = gloss(0xb4b1bd), BRASS = gloss(0xb08d45), PIPE = gloss(0x75695c, 'grey');
const STONE = { tones: [0x8d8277, 0x867b71, 0x94877a, 0x80776e, 0x928270, 0x8a8078, 0x9a8c7c, 0x7a7169, 0x95826e].map(lin), look: of('coursed', 0x8f8375), mortar: of('concrete', 0xb9ad9c), high: [0.16, 0.28], long: [0.18, 0.6], rag: 0.014, joint: 0.009, vary: 0.15, swell: 0.013, split: 0.32 };
const DRESSED = [0x8f8377, 0x867b70, 0x998b7b, 0x8d7e6e].map((c) => of('concrete', c)), RUST = of('concrete', 0x9c8262), SILL = of('concrete', 0x8b7d6d), KERB = [0x7f766a, 0x756c61, 0x887d6e, 0x7a6f61].map((c) => of('concrete', c)), STEP = of('concrete', 0x77726a);
const CEMENT = of('concrete', 0x8d877b), OCHRE = of('concrete', 0x8f835f), FELT = of('concrete', 0x55585b), RENDER = of('render', 0xa09a90), VERGE = of('concrete', 0xb3afa5), CHEEK = of('slate', 0x5c636a), BACKWALL = of('rubble', 0x8f8271), BUFF = gloss(0xc2a06a, 'cream'), LID = of('render', 0x7f8386), SLATEPLATE = of('render', 0x4a4e54), PANELS = of('render', 0x20222a);
const FOOT = 4.9, MAIN = 0.757, EDGE = 0.33, EY = 12.53, MID = -4.2, TOP = EY + (EDGE - MID) * MAIN, FALL = 0.671, REAR = -8.6, TAIL = -8.85, BY = TOP - (MID - TAIL) * FALL, up = (o) => EY + (EDGE - o) * MAIN, down = (o) => TOP - (MID - o) * FALL;
const HEAD = 11.99, LOW = 10.04, DOOR = [6.6, 9.12], WALLTOP = 12.2;

// Each house from party wall to party wall. bays, doors, dormers: where along the front their middles are; sash: the windows upstairs; yard: the ground before it; kerb: the street wall's top, gate: the way through it;
// behind: dormers at the back [middle, width, lights]; wing: [u0, u1, how far back, ridge, eaves] or flat without its eaves; slates: tone, and how much of it has gone to lichen and moss.
const HOUSES = [
  { id: 992433921, a: 0, b: 10.85, sash: [[1.72, 2.8], [4.64, 5.75], [7.47, 8.57]], bays: [2.4, 8.2], door: [4.6, 5.8], leaf: 'plain', dormers: [2.95, 7.85], vents: [7.85], behind: [[2.6, 1.2], [8.1, 1.2]], wings: [[5, 10, -13, 8.8]], slates: [0x7d7f7f, 0.45], cap: 0x45484b, yard: 6.5, kerb: 6.88, gate: [4.6, 5.8] },
  { id: 992433920, a: 10.85, b: 21.2, sash: [[12.25, 13.36], [15.26, 16.39, true], [18.22, 19.31]], bays: [12.83, 18.85], net: true, door: [15.21, 16.48], leaf: 'navy', name: ['warleggan', 16.72, 0.62], dormers: [12.78, 18.5], vents: [18.5], sky: 15.95, stack: [10.45, 5, 2], behind: [[13, 1.2], [18.2, 2.2, 3]], wings: [[10.9, 17, -20.5, 13.5, 11.3]], slates: [0x868a8c, 0.28], moss: [[14.05, -1.45], [17.35, -1.75]], cap: 0x36383b, cap2: 0x6b6e68, yard: 6.42, kerb: 6.83, gate: [15.42, 16.68], tiles: true },
  { id: 992433919, a: 21.2, b: 28.95, sash: [[21.44, 22.55], [25.11, 26.18]], bays: [25.65], door: [21.49, 22.6], leaf: 'open', name: ['minalto', 22.78, 0.5], plaque: 23.52, dormers: [25.3], square: true, stack: [21.15, 5, 0], behind: [[23.5, 1.2], [26.3, 1.2]], wings: [[21, 26, -17.5, 11.5, 10.4]], slates: [0x979fa5, 0.08], cap: 0x5a5d5b, yard: 6.3, kerb: 6.6, gate: [21.45, 22.95], step2: true },
  { id: 992433918, a: 28.95, b: 35.6, sash: [[29.34, 30.39], [32.42, 33.47]], bays: [32.9], net: true, door: [29.3, 30.35], leaf: 'blue', fan: true, dormers: [32.35], stack: [28.95, 4, 0], behind: [[30.8, 1.2], [33.4, 1.2]], wings: [[29, 33.5, -14, 11.3, 9.8], [29, 33.5, -20, 8.0]], slates: [0x82878a, 0.2], cap: 0x5c5f5c, yard: 6.25, kerb: 6.57, gate: [28.2, 29.6], tiles: true },
  { id: 992433917, a: 35.6, b: 42.15, sash: [[35.93, 36.95], [39.16, 40.13]], bays: [39.4], door: [35.9, 36.93], leaf: 'navy', lamp: 37.3, plate: 37.55, dormers: [38.88], vents: [38.88], square: true, sky: 36.5, fillet: 35.6, behind: [[37.8, 1.2], [40, 1.2]], wings: [[35.5, 39.5, -19, 11.3, 10.3]], slates: [0x787d81, 0.18], cap: 0x55585a, yard: 6.2, kerb: 6.5, gate: [35.85, 37] },
  { id: 992433916, a: 42.15, b: 48.9, sash: [[42.69, 43.74], [45.3, 46.4]], bays: [45.8], door: [42.6, 43.7], leaf: 'red', dormers: [45.4], vents: [45.4], rails: 0x1d3357, stop: 46.05, stack: [42.15, 0, 0], behind: [[44.4, 1.2], [47, 1.2]], wings: [[42.5, 46.5, -14, 11.3, 10.2], [42.5, 46.5, -19, 7.8]], slates: [0x787d81, 0.18], cap: 0x55585a, yard: 6.15, kerb: 6.42, gate: [42.55, 43.75], last: true },
];
HOUSES.forEach((h, i) => { h.n = i; h.next = HOUSES[i + 1]; h.before = HOUSES[i - 1]; });
export const KERB_O = [5.45, 5.83], RAIL_O = 5.62;

const sash = (u0, u1, y0, y1, more) => ({ u0, u1, y0, y1, style: { split: [], grid: [2, 2] }, make: 'sash', paint: WHITE, frame: 0.09, deep: 0.045, ajar: false, sill: false, ...more });
const bare = (u0, u1, y0, y1, deep) => ({ u0, u1, y0, y1, style: null, sill: false, deep });
const tint = (look, n, by = 0.2) => ({ ...look, color: look.color.map((v) => v * (1 - by / 2 + by * chance(n))) });

// A dressed stone over or under an opening, standing a little out of the courses.
const dressed = (m, u0, u1, y0, y1, look, out = 0.034) => m.box(F, u0, u1, -0.03, out, y0, y1, look, { under: true });

function bay(m, h, c, i) {
  const near = m.level > 2, y = 6.72, u0 = c - 1.5, u1 = c + 1.5;
  m.sashBay(F, 0, { u0, u1, deep: 0.93, splay: 0.6, y0: y, y1: 9.44, look: WHITE, post: 0.085, rail: 0.13, head: 0.3, teeth: false, reeds: 3, style: { split: [], grid: [2, 2], net: h.net }, ends: { split: [], grid: [1, 2], net: h.net }, cap: { y: 9.88, in: 0.66, over: 0.2, look: of('slate', i && h.cap2 ? h.cap2 : h.cap) } });
  // the granite it stands on: a course or two of big stones round three sides
  const P = [[u0 + 0.05, 0], [u0 + 0.63, 0.87], [u1 - 0.63, 0.87], [u1 - 0.05, 0]];
  for (let k = 1; k < 4; k++) { const A = F.at(...P[k - 1], 0), Q = F.at(...P[k], 0), g = new Frame(A[0], A[2], Q[0] - A[0], Q[2] - A[2]), L = Math.hypot(Q[0] - A[0], Q[2] - A[2]), w = { u0: 0, u1: L, y0: h.yard - 0.3, top: [[0, y + 0.02], [L, y + 0.02]] }; if (near) ashlar(m, g, w, { ...STONE, high: [0.26, 0.34], long: [0.4, 0.8], split: 0, seed: h.n * 9 + i * 3 + k }); else m.wall(g, { ...w, look: STONE.look }); }
}

// The doorway: a white frame with a light over the door, the door in it, stone over it and steps before it.
function doorway(m, h) {
  const [a, b] = h.door, [y0, y1] = DOOR, some = m.level > 0.5, fine = m.level > 1, near = m.level > 2, D = -0.1, w = 0.075, box = (p, q, r, s, y, z, look, more) => m.box(F, p, q, r, s, y, z, look, { under: true, ...more }), T = 8.66, l = a + w, r = b - w, paint = { navy: WHITE, plain: WHITE, blue: gloss(0x23479a, 'blue'), red: gloss(0x5a1f22, 'red'), open: LILAC }[h.leaf];
  if (some) { box(a, l, D, -0.02, y0, y1, WHITE); box(r, b, D, -0.02, y0, y1, WHITE); box(l, r, D, -0.02, y1 - 0.06, y1, WHITE); box(l, r, D, 0, T, T + 0.09, WHITE); }
  m.window(F, D + 0.01, { u0: l - 0.01, u1: r + 0.01, y0: T + 0.075, y1: y1 - 0.05, style: 'one', make: 'casement', paint: WHITE, frame: 0.02, ajar: false });
  if (h.leaf === 'open') { // the street door stands open: a white lobby, and a half glazed door at its end
    const O = -0.95; for (const [u, s] of [[l, 1], [r, -1]]) m.flat(F, [[u, D, y0], [u, O, y0], [u, O, T], [u, D, T]], [s, 0, 0], tint(WHITE, 1, 0.3)); m.flat(F, [[l, D, T], [r, D, T], [r, O, T], [l, O, T]], [0, 0, -1], WHITE); m.flat(F, [[l, D, y0], [r, D, y0], [r, O, y0], [l, O, y0]], [0, 0, 1], PANELS);
    m.window(F, O + 0.01, { u0: l, u1: r, y0, y1: T, style: 'door', leaf: 'half', panes: [3, 4], paint: LILAC, frame: LILAC, step: false, lock: 'left', plate: false }); if (fine) box(l + 0.005, l + 0.05, D - 0.86, D - 0.02, y0 + 0.02, T - 0.02, WHITE);
  } else if (near) {
    const O = D + 0.012, leaf = (p, q, y, z, d, look = paint) => block(m, F, p, q, O - 0.03, O + d, y, z, look, { c: 0.003 }), c = (l + r) / 2, H = T - y0; leaf(l + 0.004, r - 0.004, y0 + 0.03, T - 0.004, 0.012);
    for (const s of [-1, 1]) for (const [p, q] of h.leaf === 'blue' ? [[0.1, 0.46], [0.54, 0.94]] : [[0.09, 0.32], [0.42, 0.94]]) { // four panels: a moulding round each, painted dark on the white ones
      const u0 = s < 0 ? l + 0.1 : c + 0.05, u1 = s < 0 ? c - 0.05 : r - 0.1, v0 = y0 + H * p, v1 = y0 + H * q, e = h.leaf === 'navy' ? 0.042 : 0.022, look = h.leaf === 'navy' ? NAVY : paint; leaf(u0, u0 + e, v0, v1, 0.026, look); leaf(u1 - e, u1, v0, v1, 0.026, look); leaf(u0 + e, u1 - e, v0, v0 + e, 0.026, look); leaf(u0 + e, u1 - e, v1 - e, v1, 0.026, look); leaf(u0 + e + 0.02, u1 - e - 0.02, v0 + e + 0.02, v1 - e - 0.02, 0.018);
    }
    leaf(c - 0.03, c + 0.03, y0 + H * 0.6, y0 + H * 0.76, 0.03, BRASS); leaf(c - 0.045, c + 0.045, y0 + H * 0.34, y0 + H * 0.4, 0.035, h.leaf === 'navy' ? NAVY : BRASS); const [x, y, z] = F.at(r - 0.06, O + 0.05, y0 + H * 0.47); m.mesh.bar([x, y, z], F.at(r - 0.06, O, y0 + H * 0.47), 0.026, h.leaf === 'navy' ? NAVY : BRASS, 8);
  } else { m.flat(F, [[a, D + 0.012, y0], [b, D + 0.012, y0], [b, D + 0.012, T], [a, D + 0.012, T]], [0, 1, 0], paint); if (h.leaf === 'navy' && fine) for (const s of [0, 1]) for (const [p, q] of [[0.09, 0.32], [0.42, 0.94]]) { const u = l + 0.1 + s * (r - l - 0.1) / 2, v = u + (r - l) / 2 - 0.16; for (const [g, k, look] of [[0, 0.018, NAVY], [0.045, 0.022, paint]]) m.flat(F, [[u + g, D + k, y0 + 2.08 * p + g], [v - g, D + k, y0 + 2.08 * p + g], [v - g, D + k, y0 + 2.08 * q - g], [u + g, D + k, y0 + 2.08 * q - g]], [0, 1, 0], look); } }
  if (h.fan && near) for (let i = 0; i < 6; i++) box(l + 0.1 + i * 0.115, l + 0.17 + i * 0.115, D + 0.04, D + 0.044, 8.88, 8.98, gloss(0xc9cdd2)); // letters on the glass, too small to read (P1164)
  if (some) { block(m, F, a - 0.1, b + 0.1, -0.15, 0.5, h.yard - 0.2, y0, STEP, { c: 0.02 }); block(m, F, a - 0.28, b + (h.step2 ? 0.75 : 0.22), -0.05, 1.02, h.yard - 0.25, (y0 + h.yard) / 2 + 0.02, STEP, { c: 0.02 }); }
}

function front(m, h) {
  const { a, b } = h, some = m.level > 0.5, fine = m.level > 1, near = m.level > 2, ups = h.sash.map(([p, q, blind]) => sash(p, q, LOW, HEAD, blind ? { style: { split: [], grid: [2, 2], net: 'full' } } : {})), [d0, d1] = h.door, wall = { u0: a, u1: b, y0: FOOT, top: [[a, WALLTOP + 0.2], [b, WALLTOP + 0.2]] };
  if (m.level < 1) { m.wall(F, { ...wall, look: STONE.look }); for (const w of ups) m.window(F, 0.02, w); } else ashlar(m, F, { ...wall, holes: [...ups, bare(d0, d1, DOOR[0], DOOR[1], h.leaf === 'open' ? 0.1 : 0.12)] }, { ...STONE, seed: 5 + h.n * 11, low: h.yard + 0.25 });
  for (const [i, [p, q]] of h.sash.entries()) {
    const over = h.bays.some((c) => Math.abs(c - (p + q) / 2) < 1); if (some) dressed(m, p - 0.3, q + 0.3, HEAD, WALLTOP, h.n === 1 && i === 2 ? RUST : DRESSED[(h.n + i) % 4]);
    if (some && !over) dressed(m, p - 0.14, q + 0.14, LOW - 0.16, LOW, SILL, 0.09); else if (some) dressed(m, p - 0.1, q + 0.1, LOW - 0.12, LOW, SILL, 0.05);
    if (near) for (const [u, s] of [[p, -1], [q, 1]]) for (let y = LOW, k = 0; y < HEAD - 0.1; k++) { const z = Math.min(HEAD, y + 0.3 + 0.2 * chance(h.n * 7 + i * 3 + k + s)), w = 0.16 + 0.26 * chance(k * 3 + i + h.n + s * 2); block(m, F, s > 0 ? u : u - w, s > 0 ? u + w : u, -0.04, 0.03, y + 0.004, z - 0.004, tint(DRESSED[(k + i) % 4], k + i * 5 + h.n), { c: 0.008 }); y = z; } // the bigger blocks beside it
  }
  if (some) dressed(m, d0 - 0.34, d1 + 0.34, DOOR[1], DOOR[1] + 0.3, DRESSED[h.n % 4]);
  h.bays.forEach((c, i) => bay(m, h, c, i));
  if (m.level < 1) m.flat(F, [[d0, 0.03, DOOR[0]], [d1, 0.03, DOOR[0]], [d1, 0.03, DOOR[1]], [d0, 0.03, DOOR[1]]], [0, 1, 0], h.leaf === 'blue' ? gloss(0x23479a, 'blue') : WHITE); else doorway(m, h); if (m.level < 1) m.box(F, d0 - 0.28, d1 + (h.step2 ? 0.75 : 0.22), 0, 1.02, h.yard - 0.25, 6.6, STEP);
  // the stone band under the eaves, the gutter painted cream on it, a rain pipe
  if (some) m.box(F, a, b, 0, 0.1, WALLTOP, EY - 0.13, DRESSED[2], { under: true }); if (some) m.box(F, a, b, 0, 0.27, EY - 0.13, EY - 0.03, CREAM, { under: true });
  if (near) gutter(m, F, a, b, 0.27, EY - 0.02, CREAM); else if (fine) m.box(F, a, b, 0.27, 0.37, EY - 0.09, EY - 0.02, CREAM, { under: true });
  for (const flow of fine ? { 992433920: [[10.6, PIPE]], 992433918: [[28.86, WHITE]], 992433916: [[42.1, WHITE], [48.6, WHITE]] }[h.id] ?? [] : []) { if (near) pipe(m, F, flow[0], 0.03, h.yard, EY - 0.08, flow[1], 0.3); else m.pipe(F, flow[0], 0, h.yard, EY - 0.1, flow[1]); }
  if (fine && h.name) { const [n, u, w] = h.name; m.box(F, u, u + w, 0, 0.05, 7.86, 8.0, SLATEPLATE, { under: true }); if (near) lettering(m, F, n, { mid: u + w / 2, o: 0.053, y: 7.9, high: 0.06, wide: w * 0.8, look: gloss(0xd9d2d0) }); }
  if (fine && h.plaque) m.mesh.bar(F.at(h.plaque, 0.02, 7.95), F.at(h.plaque, 0.05, 7.95), 0.14, gloss(0x6fb3ad), near ? 16 : 8); if (near && h.plaque) m.flat(F, Array.from({ length: 16 }, (_, i) => { const t = (i / 16) * 6.2832; return [h.plaque + 0.14 * Math.cos(t), 0.052, 7.95 + 0.14 * Math.sin(t)]; }), [0, 1, 0], gloss(0x86c4bd));
  if (h.lamp) carriageLamp(m, F, h.lamp, 0.02, 8.35, 0.15); if (h.plate && fine) m.box(F, h.plate - 0.3, h.plate + 0.3, 0, 0.05, 7.72, 7.88, SLATEPLATE, { under: true });
}

// A cover whose colour changes from place to place: ochre lichen near the stacks and along the ridge, dark moss low down.
function weathered([hex, much], h) {
  const base = lin(hex), gold = lin(0x8a7d50), moss = lin(0x4d4633), mix = (p, q, t) => p.map((v, i) => v + (q[i] - v) * t);
  return ([x, , z]) => { const u = (x - F.x) * F.t[0] + (z - F.z) * F.t[1], o = (x - F.x) * F.n[0] + (z - F.z) * F.n[1], q = chance(Math.round(u * 1.6) * 1.7 + Math.round(o * 2) * 3.1), side = Math.exp(-(((h.b - u) / 1.1) ** 2)) * (h.next?.stack ? 1 : 0.2), high = Math.exp(-(((o - MID) / 0.7) ** 2)), t = Math.min(0.85, much * (0.5 * q + 1.1 * side + 0.7 * high)), low = q > 0.82 && o < -0.3 && o > -2.6 ? much * 1.3 : 0; return mix(mix(base, gold, t), moss, Math.min(0.7, low)).map((v) => v * (0.93 + 0.14 * chance(q * 91))); };
}

function slope(m, a, b, o0, y0, fall, h) { // one side of the roof, from its eave to the ridge
  const s = o0 > MID ? 1 : -1, look = of('slate', h.slates[0]), out = [0, s * fall, 1], T = 0.03, at = (u, k) => [u, o0 + (MID - o0) * k, y0 + (TOP - y0) * k + T];
  if (m.level < 2) m.flat(F, [at(a, 0), at(b, 0), at(b, 1), at(a, 1)], out, { ...look, whole: true });
  else { const color = weathered(h.slates, h), n = Math.ceil((b - a) / 0.62), k = 9; for (let i = 0; i < n; i++) for (let j = 0; j < k; j++) { const p = a + ((b - a) * i) / n, q = a + ((b - a) * (i + 1)) / n; m.flat(F, [at(p, j / k), at(q, j / k), at(q, (j + 1) / k), at(p, (j + 1) / k)], out, { ...look, color }); } }
  m.flat(F, [[a, o0, y0 - 0.03], [b, o0, y0 - 0.03], [b, o0, y0 + T], [a, o0, y0 + T]], [0, s, 0], look); if (m.level > 2) slateEdge(m, F, a, b, o0, y0 + T, fall, look, { way: s });
}

function dormer(m, c, square, h) { // on the front: white, its sash up into the gable
  const w = 0.44, y0 = 13.47, y1 = square ? 14.72 : 14.84, eave = 14.68 - y1, near = m.level > 2, style = { split: [], grid: [2, 2] };
  m.dormer(F, -0.81, { u0: c - w, u1: c + w, y0, y1, eave, peak: 0.58, into: 2.75, wide: 0.23, style, make: 'sash', paint: WHITE, frame: 0.055, sill: false, ajar: false, look: WHITE, cheeks: CHEEK, cover: of('slate', h.slates[0]), foot: 0.2, lip: 0.07, over: 0.09, ridge: CEMENT });
  if (h.vents?.includes(c) && m.level > 2) { m.box(F, c + 0.66, c + 0.7, -1.62, -1.38, 14.2, 14.44, WHITE, { under: true, back: true }); m.box(F, c + 0.68, c + 0.705, -1.56, -1.44, 14.26, 14.38, PANELS, { under: true, back: true }); } // a small square vent in the slates of its west side
  if (!square && m.level > 1) segment(m, F, { u0: c - w, u1: c + w, y1: y1 + 0.002 }, { o: -0.806, rise: 0.15, look: WHITE, paint: WHITE, depth: 0.075 });
  if (m.level > 1) { m.box(F, c - w - 0.06, c + w + 0.06, -0.85, -0.74, y0 - 0.06, y0, WHITE, { under: true }); for (const s of [-1, 1]) m.box(F, c + s * 0.6 - 0.07, c + s * 0.6 + 0.07, -0.83, -0.785, 13.36, 14.68, WHITE); }
}

function backDormer(m, [c, w, lights = 1], h) {
  const u = -c, y0 = 13.14, y1 = 14.42, O = 7.95, p = u - w / 2, q = u + w / 2, D = m.level > 0.5; m.wall(B, { u0: p, u1: q, o: O, y0: down(-O) - 0.3, top: [[p, y1 + 0.14], [q, y1 + 0.14]], look: WHITE, holes: [sash(p + 0.13, q - 0.13, y0, y1, { deep: 0.04, frame: 0.07, make: lights > 1 ? 'casement' : 'sash', style: { split: lights > 1 ? [1 / 3, 2 / 3] : [], grid: lights > 1 ? [1, 2] : [2, 2] } })] });
  for (const [v, s] of [[p, -1], [q, 1]]) m.flat(B, [[v, O, down(-O) - 0.3], [v, 5.6, down(-O) - 0.3], [v, 5.6, y1 + 0.14], [v, O, y1 + 0.14]], [s, 0, 0], CHEEK);
  if (D) m.box(B, p - 0.07, q + 0.07, 5.7, O + 0.1, y1 + 0.13, y1 + 0.2, LID, { under: true }); else m.flat(B, [[p, 5.7, y1 + 0.15], [q, 5.7, y1 + 0.15], [q, O, y1 + 0.15], [p, O, y1 + 0.15]], [0, 0, 1], LID);
}

function roof(m, h) {
  const { a, b } = h, fine = m.level > 1, near = m.level > 2; slope(m, a, b, EDGE, EY, MAIN, h); slope(m, a, b, TAIL, BY, FALL, h);
  m.flat(F, [[a, TAIL, BY - 0.03], [b, TAIL, BY - 0.03], [b, REAR, BY - 0.03], [a, REAR, BY - 0.03]], [0, 0, -1], WHITE); if (near) gutter(m, B, -b, -a, -TAIL, BY - 0.02, IRON);
  if (fine) ridge(m, F, a, b, MID, TOP + 0.09, MAIN, of('slate', 0x5d5b52));
  h.dormers.forEach((c) => dormer(m, c, h.square, h)); h.behind.forEach((d) => backDormer(m, d, h));
  // clumps of dark moss that have lodged on the old slates (P1388)
  if (near) for (const [c, d] of h.moss ?? []) for (let i = 0; i < 70; i++) { const t = i * 2.4, q = Math.sqrt(chance(i * 3.3 + c)), u = c + 0.42 * q * Math.cos(t), o = d + 0.3 * q * Math.sin(t), w = 0.025 + 0.04 * chance(i + c), look = tint(of('render', 0x4a4033), i, 0.6), y = (p) => up(p) + 0.05 + 0.02 * chance(i * 7); m.flat(F, [[u - w, o, y(o)], [u - w * 0.3, o + w, y(o + w)], [u + w, o + w * 0.4, y(o + w * 0.4)], [u + w * 0.5, o - w, y(o - w)]], [0, MAIN, 1], look); }
  if (h.sky && fine) m.skylight(F, { u0: h.sky - 0.3, u1: h.sky + 0.3, mid: MID, ridge: TOP, o: EDGE, y: EY, from: 0.37, to: 0.51 });
  const strip = (u0, u1, from, to) => { const p = (u, o, d) => [u, o, up(o) + d]; m.flat(F, [p(u0, from, 0.09), p(u1, from, 0.09), p(u1, to, 0.09), p(u0, to, 0.09)], [0, MAIN, 1], CEMENT); for (const [u, s] of [[u0, -1], [u1, 1]]) m.flat(F, [p(u, from, 0), p(u, to, 0), p(u, to, 0.09), p(u, from, 0.09)], [s, 0, 0], CEMENT); m.flat(F, [p(u0, from, 0), p(u1, from, 0), p(u1, from, 0.09), p(u0, from, 0.09)], [0, 1, 0], CEMENT); };
  if (fine && h.id === 992433920) { strip(a, a + 0.24, EDGE - 0.02, -3.1); for (const [u, o] of [[16.75, -0.45]]) m.box(F, u - 0.13, u + 0.13, o - 0.12, o + 0.12, up(o) - 0.1, up(o) + 0.13, PANELS); } if (fine && h.fillet) strip(h.fillet, h.fillet + 0.24, EDGE - 0.02, MID);
  if (h.stack) { // cement stacks through the ridge on the party walls, gone ochre with lichen at the top
    const [u, pots, red] = h.stack, O = -4.2, l = 2.15, y1 = 16.42, w = 0.52; if (m.level < 1) { m.box(F, u - w / 2, u + w / 2, O - l / 2, O + l / 2, 14.4, y1 + 0.2, CEMENT, { back: true }); return; }
    m.chimney(F, { u, o: O, y0: 14.4, y1: y1 - 0.12, l, w, look: CEMENT, pots: 0, drip: false, plain: true }); m.box(F, u - w / 2 - 0.05, u + w / 2 + 0.05, O - l / 2 - 0.05, O + l / 2 + 0.05, y1 - 0.12, y1, OCHRE, { back: true, under: true });
    for (let i = 0; i < pots; i++) { const o = O + (i - (pots - 1) / 2) * 0.4, look = i >= pots - red ? gloss(0x8e3f2c, 'red') : BUFF, [x, , z] = F.at(u, o, 0); if (near) { m.mesh.lathe({ x, z, sides: 12, rings: [[0.18, y1 - 0.01], [0.13, y1 + 0.07]], ...CEMENT }); m.mesh.lathe({ x, z, sides: 12, rings: [[0.115, y1 + 0.02], [0.1, y1 + 0.3], [0.125, y1 + 0.32], [0.125, y1 + 0.37], [0.1, y1 + 0.38], [0.085, y1 + 0.3]], ...look }); } else if (fine) m.mesh.bar(F.at(u, o, y1), F.at(u, o, y1 + 0.37), 0.11, look, 6); }
  }
  if (near && h.id === 992433918) aerial(m, 28.95, -3.6, 16.4, 1.1); if (near && h.id === 992433916) aerial(m, 42.15, -4.4, 16.4, 1.3);
}
function aerial(m, u, o, y, high) { const bar = (p, q, r = 0.006) => m.mesh.bar(F.at(...p), F.at(...q), r, gloss(0x8b8f92, 'grey'), 4), t = y + high; bar([u, o, y - 0.3], [u, o, t], 0.016); bar([u - 0.1, o, t - 0.05], [u + 1.0, o + 0.2, t - 0.05], 0.009); for (let i = 0; i < 9; i++) { const v = u + i * 0.115, p = o + i * 0.021; bar([v, p - 0.16 + i * 0.006, t - 0.04], [v, p + 0.16 - i * 0.006, t - 0.04]); } }

function gableEnd(m, g, s, o1, look, foot, more = {}) { // an end of the row, from the eave o1 to the back wall; g looks out of it, its u running s times o
  const line = [[REAR, down(REAR) - 0.03], [MID, TOP - 0.03], [o1, up(o1) - 0.03]].map(([o, y]) => [s * o, y]).sort((p, q) => p[0] - q[0]); m.wall(g, { u0: line[0][0], u1: line[2][0], y0: foot, top: line, look, ...more });
}

function behind(m, h) {
  const { a, b } = h, some = m.level > 0.5, head = BY + 0.1, spans = h.wings.map((w) => [-w[1], -w[0]]), free = (p, q) => spans.every(([r, s]) => q < r - 0.05 || p > s + 0.05), look = BACKWALL, middle = (h.behind[0][0] + h.behind.at(-1)[0]) / 2, rows = [];
  for (const [c] of h.behind) for (const [y, z] of [[10.2, 11.7], [7.4, 8.9]]) { const p = -c - 0.5, q = -c + 0.5; if (free(p, q)) rows.push(sash(p, q, y, z, { deep: 0.08, sill: true })); }
  if (m.level < 1) { m.wall(B, { u0: -b, u1: -a, o: -REAR, y0: FOOT, top: [[-b, head], [-a, head]], look }); for (const w of rows) m.window(B, -REAR + 0.02, w); } else m.wall(B, { u0: -b, u1: -a, o: -REAR, y0: FOOT, top: [[-b, head], [-a, head]], look, holes: rows });
  h.wings.forEach((w, i) => wing(m, w, i, look, h)); if (h.last) gableEnd(m, F.across(b, 0, 1), -1, 0, STONE.look, FOOT);
}

// A wing built on behind: a gable at its end, or a flat roof. Seen only from the air, so its openings are plain ones, judged.
function wing(m, [a, b, far, top, eave], i, look, h) {
  const O = -far, c = -(a + b) / 2, y = eave ?? top, L = F.across(a, 0, -1), R = F.across(b, 0, 1), from = i ? 13.9 : 8.5, win = (u, v, more) => sash(u - 0.45, u + 0.45, v, v + 1.2, { deep: 0.08, sill: true, ...more }), low = win(c, 7.3), end = { u0: -b, u1: -a, o: O, y0: FOOT, top: eave ? [[-b, y], [c, top], [-a, y]] : [[-b, y], [-a, y]], look };
  const over = h.wings.length > 1 && !i, holes = over ? [] : eave ? [low, win(c, Math.min(10, eave - 1.3))] : [low]; if (m.level < 1) { m.wall(B, end); for (const w of holes) m.window(B, O + 0.02, w); } else m.wall(B, { ...end, holes });
  m.wall(L, { u0: -O, u1: -from, y0: FOOT, top: [[-O, y], [-from, y]], look }); m.wall(R, { u0: from, u1: O, y0: FOOT, top: [[from, y], [O, y]], look });
  if (!eave) { m.box(F, a - 0.05, b + 0.05, far - 0.06, -from, y - (m.level < 1 ? 0.2 : 0.03), y + 0.12, FELT, { under: true, back: true }); return; }
  const W = (b - a) / 2, fall = (top - eave) / W, mid = -c, E = 0.14, g = F.across(mid, 0, 1), s = of('slate', 0x5f656b), T = 0.06, deep = -4.6; // runs in under the main slope
  for (const w of [-1, 1]) { const u = mid + w * (W + E), e = eave - fall * E, reach = MID - (TOP - e) / FALL, tip = MID - (TOP - top) / FALL; m.flat(F, [[u, far - 0.1, e + T], [u, Math.min(deep, reach + 0.3), e + T], [mid, Math.min(deep, tip + 0.3), top + T], [mid, far - 0.1, top + T]], [w * fall, 0, 1], { ...s, whole: true }); m.flat(F, [[u, far - 0.1, e - 0.1], [mid, far - 0.1, top - 0.1], [mid, far - 0.1, top + T], [u, far - 0.1, e + T]], [0, -1, 0], VERGE); if (m.level > 1) m.box(F, Math.min(u, u + w * 0.1), Math.max(u, u + w * 0.1), far, REAR, e - 0.05, e + 0.03, IRON, { under: true, back: true }); }
  if (m.level > 1) ridge(m, g, -MID + (TOP - top) / FALL, O + 0.1, 0, top + T + 0.06, fall, s);
}

// The street wall of long granite blocks, railings on it, a gate; the railing between two gardens, on a kerb of its own.
function boundary(m, h) {
  const { a, b, kerb: Y, gate: [g0, g1], n } = h, [p, q] = KERB_O, some = m.level > 0.5, fine = m.level > 1, near = m.level > 2, seg = [[a, g0], [g1, h.next && h.next.gate[0] < h.b ? h.next.gate[0] : h.stop ?? b]].filter(([u, v]) => v - u > 0.15), rail = Y + 0.85, iron = h.rails ? gloss(h.rails, 'navy') : IRON;
  if (h.before && g0 < a) seg.splice(0, seg.length, [g1, h.b]);
  for (const [i, [u, v]] of seg.entries()) {
    const k = fine ? Math.max(1, Math.round((v - u) / 1.35)) : 1; for (let j = 0; j < k; j++) { const c = u + ((v - u) * j) / k, d = u + ((v - u) * (j + 1)) / k, look = tint(KERB[(j + n + i) % 4], j * 3 + n + i, 0.25), e = fine ? 0.007 : 0; if (fine && j) m.box(F, c - 0.02, c + 0.02, p + 0.03, q - 0.03, Y - 0.9, Y - 0.025, PANELS); if (near) ashlar(m, F, { u0: c + e, u1: d - e, o: q - 0.012, y0: Y - 0.9, top: [[c + e, Y - 0.02], [d - e, Y - 0.02]] }, { tones: [look.color], look, mortar: look, high: [0.88, 0.88], long: [9, 9], joint: 0.004, rag: 0.02, vary: 0, swell: 0.016, rough: 0.02, seed: j + n * 5 }); block(m, F, c + e, d - e, p, q - (near ? 0.01 : 0), Y - 0.95, Y, look, { c: 0.02, back: true }); }
    if (near && n > 2) for (let j = 0; j < 9; j++) { const c = u + (v - u) * chance(j * 5.3 + n), y = Y - 0.12 - 0.4 * chance(j * 3.1 + n * 2), big = 0.06 + 0.17 * chance(j * 7.7 + n), look = [of('concrete', 0x8d6244), of('concrete', 0x86644e), of('concrete', 0x96928a)][j % 3]; for (let k = 0; k < 34; k++) { const t = k * 2.4, z = Math.sqrt(chance(k * 3.7 + j)), a = c + big * 1.3 * z * Math.cos(t), w = (0.02 + 0.05 * chance(k + j * 2)) * (1.1 - z), b2 = Math.min(Y - 0.03, y + big * 0.75 * z * Math.sin(t)); if (a - w > u + 0.02 && a + w < v - 0.02) m.flat(F, [0, 1, 2, 3, 4].map((g) => [a + w * Math.cos(g * 1.257 + k), q + 0.021, b2 + w * Math.sin(g * 1.257 + k)]), [0, 1, 0], tint(look, k + j, 0.3)); } } // orange and grey lichen on the blocks (P1164)
    if (fine) castRail(m, F, { u0: u + 0.06, u1: v - (v === b && h.next ? 0 : 0.06), o: RAIL_O, foot: Y, rail, look: iron, ends: [Math.abs(u - a) > 0.02 || !n, v !== b || !h.next] });
  }
  if (h.stop) block(m, F, h.stop - 0.3, h.stop + 0.06, q - 0.05, 6.75, Y - 0.95, Y, KERB[2], { c: 0.02, back: true }); // the wall steps out to meet the hotel's
  // the path in from the gate: red and cream tiles laid cornerwise, or cement
  const pave = (u0, u1, o0, o1, y0, y1, look) => m.flat(F, [[u0, o0, y0], [u1, o0, y0], [u1, o1, y1], [u0, o1, y1]], [0, 0, 1], look), yard = h.yard, o0 = 0.9, end = q + 0.02, low = yard - 0.12, P = [Math.max(g0, h.door[0] - 0.1), Math.min(g1, h.door[1] + 0.12)], [l, r] = h.n === 3 ? [g0 + 0.1, g1] : P;
  if (h.tiles && near) { const s = 0.15 * Math.SQRT2, clip = (pts) => { for (const [ax, lim, way] of [[0, l, 1], [0, r, -1], [1, o0, 1], [1, end, -1]]) { const out = []; pts.forEach((c, i) => { const d = pts[(i + 1) % pts.length], ci = (c[ax] - lim) * way >= 0, di = (d[ax] - lim) * way >= 0; if (ci) out.push(c); if (ci !== di) { const t = (lim - c[ax]) / (d[ax] - c[ax]); out.push([c[0] + (d[0] - c[0]) * t, c[1] + (d[1] - c[1]) * t]); } }); pts = out; if (pts.length < 3) return null; } return pts; }, Yp = (o) => yard + 0.012 + ((low - yard) * (o - o0)) / (end - o0);
    pave(l, r, o0, end, yard + 0.004, low + 0.004, of('concrete', 0x8b8177)); const c0 = (l + r) / 2; for (let i = -9; i <= 9; i++) for (let j = 0; j < 50; j++) { const u = c0 + (i * s) / 2, o = o0 + (j * s) / 2; if ((i + j) & 1) continue; const t = s / 2 - 0.003, pts = clip([[u - t, o], [u, o - t], [u + t, o], [u, o + t]]); if (pts) m.flat(F, pts.map(([x, z]) => [x, z, Yp(z)]), [0, 0, 1], tint(of('concrete', i & 1 ? 0x9a6054 : 0xcbb8a1), i * 7 + j * 3, 0.16)); } }
  else pave(l, r, o0, end, yard + 0.012, low + 0.012, h.tiles ? of('concrete', 0xb9897a) : of('concrete', 0x8f877b));
  m.flat(F, [[g0, end, low], [g1, end, low], [g1, end, low - 0.7], [g0, end, low - 0.7]], [0, 1, 0], STEP); pave(g0, g1, p - 0.05, end, low + 0.02, low + 0.014, h.tiles && near ? { ...of('concrete', 0x8b8177) } : STEP);
  if (n === 1) gate(m, g0 + 0.06, g1 - 0.06, low + 0.08, rail);
  // between this garden and the next
  if (h.next) { const u = h.next.gate[0] < b ? h.next.gate[0] - 0.02 : b, g = F.across(u, 0, 1), y = Math.min(Y, h.next.kerb); m.box(F, u - 0.09, u + 0.09, 0.35, p, yard - 0.4, y - 0.16, KERB[n % 4], { back: true }); if (fine) castRail(m, g, { u0: -RAIL_O + 0.05, u1: -0.4, foot: y - 0.16, rail: y + 0.8, look: IRON, ends: [false, true] }); }
}
// The iron gate: bars from top to bottom, a band of rings low down, more bars between them at the foot. It stands shut.
function gate(m, a, b, y0, y1) {
  if (m.level < 2) return; const near = m.level > 2, o = RAIL_O, bar = (p, q, r = 0.009, n = 5) => m.mesh.bar(F.at(p[0], o, p[1]), F.at(q[0], o, q[1]), r, IRON, near ? n : 3), band = [y0 + 0.24, y0 + 0.4], n = 10; for (const y of [y0, ...band, y1 - 0.02]) m.box(F, a, b, o - 0.012, o + 0.012, y - 0.012, y + 0.012, IRON, { under: true, back: true });
  for (const u of [a, b]) bar([u, y0 - 0.03], [u, y1 + 0.02], 0.016, 8); for (let i = 1; i < n; i++) { const u = a + ((b - a) * i) / n; bar([u, band[1]], [u, y1 + 0.03]); bar([u, y0], [u, band[0]]); if (near) { const [x, , z] = F.at(u, o, 0); m.mesh.lathe({ x, z, sides: 6, rings: [[0.012, y1 + 0.02], [0.022, y1 + 0.07], [0.001, y1 + 0.17]], ...IRON }); } }
  if (near) for (let i = 0; i < 7; i++) { const c = a + ((b - a) * (i + 0.5)) / 7, y = (band[0] + band[1]) / 2; for (let k = 0; k < 10; k++) { const p = (k / 10) * 6.2832, q = ((k + 1) / 10) * 6.2832; bar([c + 0.068 * Math.cos(p), y + 0.068 * Math.sin(p)], [c + 0.068 * Math.cos(q), y + 0.068 * Math.sin(q)], 0.007, 4); } }
}

// What lies and stands in each garden; its plants are in tools/scenery/own/churchstreet.json.
const BARK = of('rubble', 0x96897a), TRUNKS = { 2: [[26.7, 1.6, 6.5, 26.65, 1.62, 7.25, 0.05], [27.5, 1.6, 6.5, 27.55, 1.65, 7.05, 0.05], [27.4, 2.8, 6.1, 27.5, 2.85, 7.75, 0.045]], 4: [[38.7, 4, 6, 38.75, 4, 8.7, 0.12], [38.75, 4, 8.6, 38.2, 4.1, 10.3, 0.085], [38.75, 4, 8.6, 39.45, 3.9, 10.55, 0.085], [38.72, 4, 8.3, 38.95, 4.2, 9.1, 0.07]] }; // the trunks of the cabbage palms; their heads are in the own file
function garden(m, h) {
  const near = m.level > 2, fine = m.level > 1, y = h.yard, slab = (u0, u1, o0, o1, w, d, look, seed, by = 0.22, slope = 0) => { const Y = (o) => y + 0.01 - (slope * o) / 5.4; if (!fine) { m.flat(F, [[u0, o0, Y(o0)], [u1, o0, Y(o0)], [u1, o1, Y(o1)], [u0, o1, Y(o1)]], [0, 0, 1], look[0]); return; } m.flat(F, [[u0, o0, Y(o0) - 0.012], [u1, o0, Y(o0) - 0.012], [u1, o1, Y(o1) - 0.012], [u0, o1, Y(o1) - 0.012]], [0, 0, 1], of('concrete', 0x5d564b)); const U = Math.max(1, Math.round((u1 - u0) / w)), O = Math.max(1, Math.round((o1 - o0) / d)), e = 0.006; for (let i = 0; i < U; i++) for (let j = 0; j < O; j++) { const a = u0 + ((u1 - u0) * i) / U + e, b = u0 + ((u1 - u0) * (i + 1)) / U - e, p = o0 + ((o1 - o0) * j) / O + e, q = o0 + ((o1 - o0) * (j + 1)) / O - e, k = tint(look[Math.floor(chance(i * 3.7 + j * 9.1 + seed) * look.length)], i * 5 + j * 11 + seed, by); m.flat(F, [[a, p, Y(p)], [b, p, Y(p)], [b, q, Y(q)], [a, q, Y(q)]], [0, 0, 1], k); } };
  const COBBLE = [0x8a8073, 0x7d7468, 0x968a7a, 0x857c72].map((c) => of('concrete', c)), FLAG = [0xa08f84, 0x99928a, 0xa89689, 0x958e86, 0xa39187].map((c) => of('concrete', c)), [d0, d1] = h.door;
  if (h.n === 1) { slab(h.a + 0.1, h.gate[0], 0.05, 4.4, 0.24, 0.17, COBBLE, 3, 0.3, 0.1); slab(h.gate[1], h.b - 0.2, 0.05, 4.4, 0.24, 0.17, COBBLE, 5, 0.3, 0.1); for (const [u, o] of [[17.6, 2.1], [19.75, 1.75]]) eggChair(m, u, o, y - 0.03, u < 18.5 ? 0.35 : -0.35); table(m, 18.65, 1.6, y - 0.03); pot(m, 14.85, 0.45, y, 0.23, 0.36); pot(m, 16.95, 0.5, y, 0.21, 0.34); }
  if (h.n === 2) { slab(22.75, 28.0, 0.05, 5.4, 0.95, 0.95, FLAG, 9, 0.18, 0.12); if (fine) { m.box(F, 26.4, 27.9, 1.35, 1.8, y - 0.1, y + 0.3, of('concrete', 0x8a5a3e)); m.box(F, 26.5, 27.8, 1.43, 1.72, y + 0.3, y + 0.31, of('concrete', 0x4a3c2e)); } pot(m, 23.1, 0.4, y, 0.16, 0.22); }
  if (h.n === 3) { slab(29.0, 35.4, 0.05, 2.3, 0.6, 0.6, COBBLE, 13); // old railway sleepers, two and three high, hold up a bed (P1164)
    if (!fine) m.box(F, 29.9, 35.3, 2.3, 4.74, y - 0.1, y + 0.38, of('boards', 0x8d7d66)); else for (let i = 0; i < 3; i++) for (const [a, b, o, s] of [[29.9, 32.55, 4.75, 1], [32.57, 35.3, 4.72, 2]]) block(m, F, a + 0.05 * i, b, o - 0.12 + 0.012 * i * s, o + 0.02 * chance(i + s), y - 0.05 + i * 0.145, y + 0.09 + i * 0.145, tint(of('boards', 0x8d7d66), i * 3 + s, 0.4), { c: 0.012, back: true }); m.flat(F, [[29.9, 2.3, y + 0.33], [35.3, 2.3, y + 0.33], [35.3, 4.65, y + 0.33], [29.9, 4.65, y + 0.33]], [0, 0, 1], of('concrete', 0x4a4030)); m.flat(F, [[29.9, 2.3, y - 0.1], [35.3, 2.3, y - 0.1], [35.3, 2.3, y + 0.33], [29.9, 2.3, y + 0.33]], [0, -1, 0], of('boards', 0x857560)); m.flat(F, [[29.9, 2.3, y - 0.1], [29.9, 4.65, y - 0.1], [29.9, 4.65, y + 0.33], [29.9, 2.3, y + 0.33]], [-1, 0, 0], of('boards', 0x857560));
    if (near) for (let i = 0; i < 9; i++) { m.box(F, 34.05 + i * 0.14, 34.08 + i * 0.14, 2.42, 2.44, y + 0.3, y + 0.95, of('boards', 0xb59a78), { back: true }); if (i < 5) m.box(F, 34.0, 35.25, 2.44, 2.455, y + 0.4 + i * 0.13, y + 0.43 + i * 0.13, of('boards', 0xb59a78), { back: true }); } }
  if (h.n === 4 && fine) { m.mesh.bar(F.at(41.8, 3.2, y - 0.2), F.at(41.8, 3.2, 14.2), 0.05, WHITE, near ? 10 : 5); m.mesh.bar(F.at(41.8, 3.2, 14.2), F.at(41.8, 3.2, 14.32), 0.075, WHITE, 6); } // a white flagpole (P305)
  if (fine) for (const [u, o, foot, u1, o1, top, thick] of TRUNKS[h.n] ?? []) m.mesh.bar(F.at(u, o, foot), F.at(u1, o1, top), thick, BARK, near ? 9 : 5);
  if (h.n === 4) slab(35.9, 41.8, 0.05, 1.7, 0.6, 0.6, COBBLE, 17); if (h.n === 5) slab(42.3, 48.6, 0.05, 1.7, 0.6, 0.6, COBBLE, 19); if (h.n === 0) slab(0.2, 10.5, 0.05, 1.8, 0.6, 0.6, COBBLE, 21);
  plant(m.mesh, OWN.gardens[`church${h.id % 1000}`] ?? [], m.level);
}
function pot(m, u, o, y, r, high) { if (m.level < 2) return; const [x, , z] = F.at(u, o, 0); m.mesh.lathe({ x, z, sides: m.level > 2 ? 16 : 6, rings: [[r * 0.68, y], [r * 0.94, y + high * 0.8], [r * 1.06, y + high * 0.82], [r * 1.08, y + high], [r * 0.92, y + high], [r * 0.88, y + high * 0.86], [0.001, y + high * 0.86]], ...of('concrete', 0x9a5f42) }); }
// A round basket chair of black wicker, its rim high behind and low before, a white cushion in it (P1424). It looks to +o, turned by `a`.
function eggChair(m, u, o, y, a) {
  if (m.level < 2) return; const n = m.level > 2 ? 28 : 8, W = of('boards', 0x37322e), C = F.at(u, o, 0), at = (t, r, h) => { const c = Math.cos(a), s = Math.sin(a), p = r * Math.cos(t), q = r * Math.sin(t); return F.at(u + p * c - q * s, o + p * s + q * c, y + h); }, rim = (t) => 0.62 - 0.24 * Math.sin(t), R = (k) => 0.3 + 0.17 * Math.sin(Math.min(1, k) * 1.9), K = m.level > 2 ? [0, 0.12, 0.25, 0.38, 0.5, 0.62, 0.75, 0.88, 1] : [0, 0.5, 1];
  for (let i = 0; i < n; i++) { const t = (i / n) * 6.2832, v = ((i + 1) / n) * 6.2832; for (let j = 1; j < K.length; j++) { const [p, q] = [K[j - 1], K[j]], look = tint(W, i * 3 + j * 7, 0.7), f4 = [at(t, R(p), rim(t) * p), at(v, R(p), rim(v) * p), at(v, R(q), rim(v) * q), at(t, R(q), rim(t) * q)]; m.mesh.poly(f4, look); m.mesh.poly(f4.slice().reverse(), look); } if (m.level > 2) m.mesh.bar(at(t, R(1), rim(t)), at(v, R(1), rim(v)), 0.022, W, 6); }
  m.mesh.lathe({ x: C[0], z: C[2], sides: n, rings: [[0.36, y + 0.27], [0.4, y + 0.31], [0.38, y + 0.36], [0.001, y + 0.38]], ...gloss(0xe3e1db) });
}
function table(m, u, o, y) { if (m.level < 3) return; const [x, , z] = F.at(u, o, 0), L = (r, k, look, p = x, q = z) => m.mesh.lathe({ x: p, z: q, sides: 14, rings: r, ...look }); L([[0.17, y], [0.13, y + 0.2], [0.27, y + 0.36], [0.27, y + 0.39], [0.001, y + 0.39]], 0, of('boards', 0x282523)); }

// The grey house at the east end: rendered, its front half a metre before the granite, a wide window with a pair beside it upstairs, a gabled dormer with small panes (P305, P1490).
const END = { id: 992433922, n: -1, a: -7.5, b: 0, slates: [0x74777a, 0.15] };
function grey(m) {
  const { a, b } = END, O = 0.45, E = O + 0.3, ey = up(E), fine = m.level > 1, near = m.level > 2, some = m.level > 0.5, W = (u0, u1, y0, y1, split = [], more) => ({ u0, u1, y0, y1, style: { split }, make: 'casement', paint: WHITE, frame: 0.07, deep: 0.08, ajar: false, sill: true, ...more }), head = ey - 0.12;
  const holes = [W(-2.6, -0.55, 10.4, 11.75), W(-5.3, -4.7, 10.4, 11.7), W(-4.4, -3.8, 10.4, 11.7), W(-2.6, -0.7, 7.4, 8.75, [0.5]), W(-6.6, -5.0, 7.4, 8.75, [0.5]), { u0: -4.3, u1: -3.35, y0: 6.62, y1: 8.75, style: 'door', leaf: 'half', paint: WHITE, frame: WHITE, deep: 0.08, sill: false, step: true }], wall = { u0: a, u1: b, o: O, y0: FOOT, top: [[a, head], [b, head]], look: RENDER };
  if (m.level < 1) { m.wall(F, wall); for (const w of holes) m.window(F, O + 0.02, w); } else m.wall(F, { ...wall, holes }); { const g = F.across(b, 0, 1); m.wall(g, { u0: -O, u1: 0.05, y0: FOOT, top: [[-O, head], [0.05, head + 0.2]], look: RENDER }); }
  slope(m, a - 0.12, b, E, ey, MAIN, END); slope(m, a - 0.12, b, TAIL, BY, FALL, END); if (fine) ridge(m, F, a - 0.12, b, MID, TOP + 0.09, MAIN, of('concrete', 0x8c5444)); m.flat(F, [[a - 0.12, E, ey - 0.03], [b, E, ey - 0.03], [b, O, ey - 0.03], [a - 0.12, O, ey - 0.03]], [0, 0, -1], WHITE); if (some) m.box(F, a - 0.1, b, O, E, ey - 0.16, ey - 0.03, WHITE, { under: true }); if (near) { gutter(m, F, a - 0.12, b, E, ey - 0.02, IRON); gutter(m, B, -b, -a + 0.12, -TAIL, BY - 0.02, IRON); }
  // its bare gable, two small windows high in it, a pale verge
  { const g = F.across(a, 0, -1), pair = (o) => W(o - 0.35, o + 0.35, 10.9, 11.8), hs = [pair(-6), pair(-2.9)], t = [[REAR, down(REAR) - 0.03], [MID, TOP - 0.03], [O, up(O) - 0.03]]; m.wall(g, { u0: REAR, u1: O, y0: FOOT, top: t, look: RENDER, ...(m.level >= 1 && { holes: hs }) }); if (m.level < 1) for (const w of hs) m.window(g, 0.02, w);
    for (const [p, q] of [[[E, ey], [MID, TOP]], [[TAIL, BY], [MID, TOP]]]) m.flat(F, [[a - 0.12, p[0], p[1] - 0.14], [a - 0.12, p[0], p[1] + 0.03], [a - 0.12, q[0], q[1] + 0.03], [a - 0.12, q[0], q[1] - 0.14]], [-1, 0, 0], VERGE); }
  // dormers, front and back
  m.dormer(F, -0.7, { u0: -4.55, u1: -3.55, y0: 13.5, y1: 14.62, eave: 0.08, peak: 0.6, into: 2.75, wide: 0.2, style: { split: [0.5], vent: [0.5, 0.5] }, make: 'casement', paint: WHITE, frame: 0.055, sill: false, ajar: false, look: WHITE, cheeks: CHEEK, cover: of('slate', 0x6a6d70), foot: 0.25, lip: 0.08, over: 0.1, ridge: of('concrete', 0x8c5444) });
  m.dormer(B, 7.4, { u0: 1.8, u1: 2.8, y0: 13.5, y1: 14.5, eave: 0.1, peak: 0.6, into: 2.6, wide: 0.18, style: { split: [0.5] }, make: 'casement', paint: WHITE, frame: 0.055, sill: false, ajar: false, look: WHITE, cheeks: CHEEK, cover: of('slate', 0x5f6468), foot: 0.4, lip: 0.08, over: 0.1, ridge: of('concrete', 0x9a4a38) });
  m.wall(B, { u0: -b, u1: -a, o: -REAR, y0: FOOT, top: [[-b, BY + 0.1], [-a, BY + 0.1]], look: RENDER, ...(m.level >= 1 && { holes: [W(0.7, 1.9, 10.3, 11.5, [0.5]), W(0.7, 1.9, 7.4, 8.6, [0.5])] }) }); wing(m, [-7.5, -3.3, -15.5, 13.8, 12.5], 0, RENDER, { wings: [1] });
  // its garden: a kerb like its neighbours', grown over with shrubs
  block(m, F, a, b, KERB_O[0], KERB_O[1], 6.05, 6.98, KERB[1], { c: 0.02, back: true }); m.flat(F, [[-4.6, O, 6.56], [-3.1, O, 6.56], [-3.1, KERB_O[0], 6.56], [-4.6, KERB_O[0], 6.56]], [0, 0, 1], of('concrete', 0x8f877b)); plant(m.mesh, OWN.gardens.church922 ?? [], m.level);
}

const made = (h) => (mesh, level, b, Maker) => { const m = new Maker(mesh, level); front(m, h); roof(m, h); behind(m, h); boundary(m, h); garden(m, h); };
export const CHURCH_STREET = { ...Object.fromEntries(HOUSES.map((h) => [h.id, made(h)])), [END.id]: (mesh, level, b, Maker) => grey(new Maker(mesh, level)) };
