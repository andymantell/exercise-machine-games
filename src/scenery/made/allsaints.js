// All Saints' Church, Bryher: a low room of granite under one roof with a narrower chancel at its east end, a lean-to across its west gable and a squat tower at the south-west corner.
// Read from seven photographs whose cameras were solved together with the house and the laser survey, within about 1.5 pixels: P1081 (north and west, newest), P273 (from the hill), P1576 (south and west),
// P303 and P143 and P1578 (east end and churchyard), P1577 (south side, 1972). In a frame of its own: u along the nave's south wall from the west gable, o out from it to the south, heights over mean sea.
// Judged: the door in its arch and the nave windows' glass (too dark or too small in every picture), what of the south side the graves hide. The churchyard is allsaintsyard.js.
import { PAINTS, block, chance, cobble, gutter, timber } from '../kit.js';
import { Frame, lin } from '../parts.js';
import { LAYER } from '../textures.js';
import { granite, lichen, slated } from '../recipes.js';
import { yard } from './allsaintsyard.js';

const of = (layer, hex) => ({ layer: LAYER[layer], color: lin(hex) }), gloss = (hex, like = 'white') => ({ ...PAINTS[like], color: lin(hex) });
export const M = new Frame(-2012.15, -4906.41, 0.9961, 0.088);
const L = 13.97, W = 9.29, V = 2.53, E = L + 2.08, C1 = -1.9, C2 = -7.44, MID = -W / 2, TOP = 11.87, EAVE = 8.86, OVER = 0.2, FALL = (TOP - EAVE) / (-MID + OVER), roof = (o) => TOP - FALL * Math.abs(o - MID), LOW = 3.9, VERGE = 0.06, VT = 8.22, VE = 6.74;
const T = { w: -4.71, e: 0.55, n: -1.99, s: 3.28, string: 10.63, eave: 11.54, tip: 14.26, out: 0.09, over: 0.2 };
const DARK = of('render', 0x14140f), SLATE = of('concrete', 0x50545a), VERGES = [0x6d7782, 0x626c77, 0x78828c, 0x59636e].map((h) => of('concrete', h)), BROWN = gloss(0x3a302b, 'black'), BLACK = gloss(0x25272a, 'black'), LEAD = of('render', 0x8a9096), CREAM = gloss(0xd9cfae), DRESSED = of('concrete', 0x968c7c), TEAL = gloss(0x1e3330, 'black');
// Its stones: warm where the sun and the wind dry them, grey on the north and west, black with growth high on the tower.
const WALL = { high: [0.2, 0.37], long: [0.24, 0.78], rag: 0.022, joint: 0.006, split: 0.45, vary: 0.3, swell: 0.013 };
const shades = (list) => list.map(lin);
const WARM = { ...WALL, look: of('coursed', 0x928d7f), mortar: of('concrete', 0x9b9789), tones: shades([0x8d877b, 0x807b72, 0x999284, 0x857f73, 0x898780, 0x9e9888, 0x77756e, 0x92847a, 0x847d71, 0x9a9589]) };
const GREY = { ...WALL, look: of('coursed', 0x7a746d), mortar: of('concrete', 0x89827a), tones: shades([0x74706a, 0x6a6762, 0x7e7972, 0x706c65, 0x756e67, 0x87817a, 0x615f5b, 0x7b736d, 0x726f6c, 0x827c75]) };
const BLACKENED = { ...WALL, look: of('coursed', 0x66645e), mortar: of('concrete', 0x8b877f), tones: shades([0x5d5c56, 0x54534f, 0x6b6963, 0x75736d, 0x4b4a47, 0x62605a, 0x7f7c75, 0x595752]) };
const SLATES = { wide: 0.27, gauge: 0.19, slate: [0x5b6066, 0x646a70, 0x53585e, 0x6a6e72, 0x5f6265], growth: [0x77705a, 0x6c6650, 0x857c60] };
const MOSSY = { wide: 0.27, gauge: 0.17, slate: [0x565a5c, 0x616566, 0x4d5153, 0x6b6e6c], growth: [0x4c4630, 0x413e2c, 0x5a5030, 0x3f3d28] };
const GOLDEN = { wide: 0.27, gauge: 0.17, slate: [0x5c5d5a, 0x676661, 0x525351], growth: [0x94702f, 0x866629, 0xa37c38, 0x7a6a3c] };

// ---- Openings with a pointed head -------------------------------------------------------------------------------------
// c: its middle; r: half its width; it rises `rise` from `spring`, two arcs that meet. wide(y) is half its width there.
function pointed({ c, r, foot, spring, rise }) {
  const R = (r * r + rise * rise) / (2 * r), end = Math.asin(rise / R), top = spring + rise, wide = (y) => (y <= spring ? r : Math.max(0, r - R + Math.sqrt(Math.max(0, R * R - (y - spring) ** 2))));
  const arc = (n, more = 0) => { const half = Array.from({ length: n + 1 }, (_, i) => { const t = (end * i) / n, x = r - R + R * Math.cos(t), y = spring + R * Math.sin(t); return [x + more * Math.cos(t), y + more * Math.sin(t)]; }); if (more) half[n] = [0, top + more * 1.25]; return [...half.map(([x, y]) => [c + x, y]), ...half.slice(0, -1).reverse().map(([x, y]) => [c - x, y])]; };
  const steps = 6, holes = [{ u0: c - r, u1: c + r, y0: foot, y1: spring, style: null, sill: false, deep: 0.01 }]; for (let i = 0; i < steps; i++) { const a = spring + (rise * i) / steps, b = spring + (rise * (i + 1)) / steps, h = Math.max(0.03, wide(a)); holes.push({ u0: c - h, u1: c + h, y0: a, y1: b, style: null, sill: false, deep: 0.01 }); }
  return { c, r, foot, spring, rise, top, wide, arc, holes };
}
// What lines it: cut stones round the head (`ring` wide) and down the sides, their returns `deep` into the wall, and a sill. `plain`: no stones down the sides, the wall's own run up to it.
function dress(m, f, p, { deep, ring = 0.2, tones, seed = 1, sides = true, sill = true, mortar = WARM.mortar }) {
  const near = m.level > 2, n = near ? 8 : 3, inner = p.arc(n), outer = p.arc(n, ring), tone = (i) => { const t = tones[Math.floor(chance(i * 3.1 + seed) * tones.length)]; return { layer: LAYER.concrete, color: t.map((v) => v * (0.92 + 0.2 * chance(i * 1.7 + seed))) }; }, o = 0.03, size = near ? 2 : 2;
  for (let i = 1; i < inner.length; i++) {
    const a = inner[i - 1], b = inner[i], A = outer[i - 1], B = outer[i], look = tone(Math.floor((i - 1) / size)), cut = near && (i - 1) % size === 0 ? 0.05 : 0, s = (q, z, t) => [q[0] + (z[0] - q[0]) * t, q[1] + (z[1] - q[1]) * t], a2 = s(a, b, cut), A2 = s(A, B, cut);
    m.flat(f, [[a[0], 0.02, a[1]], [b[0], 0.02, b[1]], [B[0], 0.02, B[1]], [A[0], 0.02, A[1]]], [0, 1, 0], mortar);
    m.flat(f, [[a2[0], o, a2[1]], [b[0], o, b[1]], [B[0], o, B[1]], [A2[0], o, A2[1]]], [0, 1, 0], look); m.flat(f, [[A[0], o, A[1]], [B[0], o, B[1]], [B[0], 0, B[1]], [A[0], 0, A[1]]], [A[0] - p.c, 0, A[1] - p.spring], look);
    m.flat(f, [[a[0], o, a[1]], [b[0], o, b[1]], [b[0], -deep, b[1]], [a[0], -deep, a[1]]], [p.c - (a[0] + b[0]) / 2, 0, -0.5], look);
  }
  for (const s of [-1, 1]) for (let y = p.foot, i = 0; y < p.spring - 0.02; i++) {
    const h = near ? Math.min(p.spring - y, 0.24 + 0.2 * chance(i * 2.7 + s + seed)) : p.spring - p.foot, w = ring * (i % 2 ? 0.9 : 1.55), look = tone(i * 5 + s), u = p.c + s * p.r, e = near ? 0.006 : 0;
    m.flat(f, [[u, o, y], [u, -deep, y], [u, -deep, y + h], [u, o, y + h]], [-s, 0, 0], look); if (sides) { m.flat(f, [[u, o, y + e], [u + s * w, o, y + e], [u + s * w, o, y + h - e], [u, o, y + h - e]], [0, 1, 0], look); m.flat(f, [[u + s * w, o, y], [u + s * w, 0, y], [u + s * w, 0, y + h], [u + s * w, o, y + h]], [s, 0, 0], look); m.flat(f, [[u, 0.022, y], [u + s * w, 0.022, y], [u + s * w, 0.022, y + h], [u, 0.022, y + h]], [0, 1, 0], mortar); } y += h; }
  if (sill) m.box(f, p.c - p.r - 0.1, p.c + p.r + 0.1, -deep, 0.06, p.foot - 0.15, p.foot, { layer: LAYER.concrete, color: tones[0] }, { under: true });
}
// Leaded glass: dark panes in a net of lead, bars of iron across it, a strip of amber in one of them (P303, P143).
function leaded(m, f, p, o, { bars = [], amber = null, glass = 0x223a3e }) {
  const n = m.level > 2 ? 8 : 3, look = gloss(glass, 'black'); m.flat(f, [[p.c - p.r, o, p.foot], [p.c + p.r, o, p.foot], ...p.arc(n).map(([u, y]) => [u, o, y])], [0, 1, 0], look);
  if (amber) m.flat(f, [[p.c - p.r, o + 0.004, amber[0]], [p.c + p.r, o + 0.004, amber[0]], [p.c + p.r, o + 0.004, amber[1]], [p.c - p.r, o + 0.004, amber[1]]], [0, 1, 0], gloss(0x4a3526, 'black'));
  if (m.level < 3) return; const lead = gloss(0x8b9491), across = 0.105, tall = 0.19, w = 0.0055;
  for (const s of [1, -1]) for (let k = -Math.ceil((2 * p.r) / across); k < (p.top - p.foot) / tall + (2 * p.r) / across; k++) { // y = foot + tall k + s slope (u - c)
    const y = (u) => p.foot + tall * k + (s * tall * (u - p.c)) / across, inside = (u) => Math.abs(u - p.c) < p.wide(y(u)) - 1e-4 && y(u) > p.foot && y(u) < p.top; let a = null, b = null; for (let i = 0; i <= 80; i++) { const u = p.c - p.r + (2 * p.r * i) / 80; if (inside(u)) { a ??= u; b = u; } } if (a === null || b - a < 0.02) continue;
    m.flat(f, [[a, o + 0.008, y(a) - w * 2], [b, o + 0.008, y(b) - w * 2], [b, o + 0.008, y(b) + w * 2], [a, o + 0.008, y(a) + w * 2]], [0, 1, 0], lead); }
  for (const y of bars) m.box(f, p.c - p.wide(y), p.c + p.wide(y), o + 0.005, o + 0.03, y - 0.012, y + 0.012, of('concrete', 0x7d827c));
}
const flip = (p) => pointed({ ...p, c: -p.c });

// ---- The pieces -------------------------------------------------------------------------------------------------------
// Slates hung flat on a gable under the verge, one here and there longer (P1081, P143): from (a, y) up or down to (b, y).
function vergeSlates(m, g, [a, ya], [b, yb], seed) {
  const l = Math.hypot(b - a, yb - ya), n = m.level > 2 ? Math.round(l / 0.33) : m.level > 1 ? Math.max(1, Math.round(l / 1.2)) : 1, at = (t, d, o) => [a + (b - a) * t, o, ya + (yb - ya) * t - d];
  for (let i = 0; i < n; i++) { const s = i / n + (m.level > 2 ? 0.006 / l : 0), e = (i + 1) / n, d = m.level > 2 ? (chance(i * 3.3 + seed) < 0.24 ? 0.35 : 0.235) : 0.24, o = 0.035 + 0.006 * chance(i + seed), look = VERGES[Math.floor(chance(i * 7.1 + seed) * 4)];
    m.flat(g, [at(s, -0.01, o), at(e, -0.01, o), at(e, d, o), at(s, d, o)], [0, 1, 0], look); if (m.level > 1) { m.flat(g, [at(s, d, o), at(e, d, o), at(e, d, 0), at(s, d, 0)], [0, 0, -1], look); for (const t of [s, e]) m.flat(g, [at(t, -0.01, o), at(t, d, o), at(t, d, 0), at(t, -0.01, 0)], [t === s ? -1 : 1, 0, 0], look); } }
}
// A stone cross, its arms flaring: on a foot, its face in g, at u.
function cross(m, g, u, o, y, { foot, neck, arms, top, wide, thick = 0.13 }, look) {
  const h = thick / 2, near = m.level > 1, face = (pts) => { for (const s of [1, -1]) m.flat(g, pts.map(([a, b]) => [u + a, o + s * h, y + b]), [0, s, 0], look); for (let i = 0; i < pts.length; i++) { const [a, b] = pts[i], [c, d] = pts[(i + 1) % pts.length]; m.flat(g, [[u + a, o - h, y + b], [u + c, o - h, y + d], [u + c, o + h, y + d], [u + a, o + h, y + b]], [d - b, 0, a - c], look); } };
  const q = 0.045, e = 0.075; face([[-foot / 2, 0], [foot / 2, 0], [q, neck], [-q, neck]]); face([[-q * 1.25, neck], [q * 1.25, neck], [q, arms], [e, top], [-e, top], [-q, arms]]);
  for (const s of [-1, 1]) face([[s * q * 0.5, arms - q], [s * wide / 2, arms - e], [s * wide / 2, arms + e], [s * q * 0.5, arms + q]].slice(0, near ? 4 : 4));
}
// Large stones at a corner, long and short by turns; su, so: which way the walls run from it.
function corner(m, f, u, o, su, so, y0, y1, tones, seed, big = 1) {
  if (m.level < 3) return; for (let y = y0, i = 0; y < y1 - 0.12; i++) { const h = Math.min(y1 - y, (0.2 + 0.2 * chance(i * 3.3 + seed)) * big), a = (i % 2 ? 0.3 : 0.62) * big + 0.12 * chance(i + seed), b = (i % 2 ? 0.56 : 0.28) * big + 0.12 * chance(i * 7 + seed), e = 0.026 + 0.012 * chance(i * 5 + seed), t = tones[Math.floor(chance(i * 9.1 + seed) * tones.length)], look = { layer: LAYER.concrete, color: t.map((v) => v * (0.82 + 0.24 * chance(i * 2 + seed))) };
    const p = u - su * e, q = o - so * e; block(m, f, Math.min(p, u + su * a), Math.max(p, u + su * a), Math.min(q, o + so * b), Math.max(q, o + so * b), y + 0.006, y + h - 0.006, look, { c: 0.018, back: true }); y += h; }
}
// A slit in the tower with sloping boards in it, cut through both the wall and the stage that stands out over it (every side alike: P1081, P273, P303, P1577).
const SLIT = (c) => [{ u0: c - 0.25, u1: c + 0.25, y0: 9.93, y1: T.string, style: null, sill: false, deep: 0.22 }], SLOT = (c) => [{ u0: c - 0.23, u1: c + 0.23, y0: T.string, y1: 11.27, style: null, sill: false, deep: 0.3 }];
function louvres(m, g, c) {
  m.flat(g, [[c - 0.26, -0.21, 9.9], [c + 0.26, -0.21, 9.9], [c + 0.26, -0.21, 11.3], [c - 0.26, -0.21, 11.3]], [0, 1, 0], DARK);
  for (const [s, a, b] of [[-1, 9.94, T.string], [1, 9.94, T.string], [-1, T.string, 11.27], [1, T.string, 11.27]]) { const u = c + s * ((b > 11 ? 0.23 : 0.25) - 0.004), o = b > 11 ? 0.07 : -0.01; m.flat(g, [[u, o, a], [u, -0.21, a], [u, -0.21, b], [u, o, b]], [-s, 0, 0], DARK); }
  for (const [y, lip, w] of [[10.0, 0.03, 0.25], [10.17, 0.03, 0.25], [10.34, 0.03, 0.25], [10.6, 0.13, 0.25], [11.0, 0.12, 0.23]]) { const up = y > 10.5 ? 0.24 : 0.13, look = { ...of('concrete', y > 10.5 ? 0x62686c : 0x4b5053) };
    m.flat(g, [[c - w, lip, y], [c + w, lip, y], [c + w, -0.2, y + up], [c - w, -0.2, y + up]], [0, 0.6, 1], look); m.flat(g, [[c - w, lip, y - 0.025], [c + w, lip, y - 0.025], [c + w, lip, y], [c - w, lip, y]], [0, 1, 0], look); m.flat(g, [[c - w, lip, y - 0.025], [c + w, lip, y - 0.025], [c + w, -0.2, y + up - 0.03], [c - w, -0.2, y + up - 0.03]], [0, -0.6, -1], DARK); }
}
// A tall narrow window of two panes, one over the other, flush in the tower's wall (P303, P1576).
function slim(m, g, { u0, u1, y0, y1 }, paint) {
  const mid = (y0 + y1) / 2, w = 0.075, b = -0.1, t = -0.03, B = (...r) => m.box(g, ...r, paint, { under: true }); m.flat(g, [[u0, b, y0], [u1, b, y0], [u1, b, y1], [u0, b, y1]], [0, 1, 0], gloss(0x2c353b, 'black'));
  B(u0, u0 + w, b, t, y0, y1); B(u1 - w, u1, b, t, y0, y1); B(u0, u1, b, t, y1 - w, y1); B(u0, u1, b, t, y0, y0 + w); B(u0, u1, b, t + 0.015, mid - 0.04, mid + 0.04); m.box(g, u0 - 0.06, u1 + 0.06, -0.06, 0.03, y0 - 0.08, y0, DRESSED, { under: true });
}

// What makes old granite out here look grey: spots of pale lichen and of black on the stones, a few to each (P1081, P143). Close to only. holes: none fall there; black: their share of black ones.
function freckles(m, g, { u0, u1, o = 0, y0, top, holes = [] }, { many = 24, black = 0.35, pale = [0xa9a89f, 0xb7b6ad, 0x9a9a90], dark = [0x3b3a36, 0x45443f], seed = 1 } = {}) {
  if (m.level < 3) return; const P = pale.map((h) => of('concrete', h)), D = dark.map((h) => of('concrete', h)), hi = Math.max(...top.map((v) => v[1])), roofAt = (u) => { for (let i = 1; i < top.length; i++) if (u <= top[i][0]) { const [a, p] = top[i - 1], [b, q] = top[i]; return p + ((q - p) * (u - a)) / (b - a); } return top.at(-1)[1]; };
  for (let i = 0, n = Math.round((u1 - u0) * (hi - y0) * many); i < n; i++) { const q = (k) => chance(i * 1.37 + k * 23.1 + seed * 7.7), u = u0 + 0.06 + (u1 - u0 - 0.12) * q(1), y = y0 + (hi - y0) * q(2), r = 0.008 + 0.042 * q(3) ** 4; if (y > roofAt(u) - 0.15 || holes.some((h) => u > h.u0 - 0.06 && u < h.u1 + 0.06 && y > h.y0 - 0.06 && y < h.y1 + 0.06) || Math.sin(u * 2.3 + seed) * Math.sin(y * 2.9 + u) < q(7) * 1.1 - 0.75) continue; const list = q(5) < black ? D : P, k = 5 + Math.floor(q(6) * 3);
    m.flat(g, Array.from({ length: k }, (_, j) => { const a = (j / k) * 6.2832 + q(8), e = r * (0.6 + 0.7 * q(10 + j)); return [u + e * Math.cos(a) * 1.2, o + 0.034, y + e * Math.sin(a)]; }), [0, 1, 0], list[Math.floor(q(9) * list.length)]); }
}
const rough = (m, g, wall, how, spots) => { granite(m, g, wall, 'coursed', how); freckles(m, g, wall, { seed: how.seed, ...spots }); };

// ---- The church -------------------------------------------------------------------------------------------------------
const N1 = { r: 0.47, foot: 5.75, spring: 7.3, rise: 0.57 }, S1 = { r: 0.51, foot: 5.6, spring: 7.22, rise: 0.6 }, AISLE = [4.52, 9.55], DOOR = pointed({ c: -1.11, r: 0.5, foot: 4.5, spring: 6.24, rise: 0.63 }), EAST = [5.39, 3.98].map((c) => pointed({ c, r: 0.29, foot: 7.08, spring: 8.96, rise: 0.42 }));
function body(m, f, fine, near) {
  const N = f.back(0, -W), y = EAVE - 0.04 + OVER * FALL, south = AISLE.map((c, i) => pointed({ c: [4.24, 9.54][i], ...S1 })), north = AISLE.map((c) => flip(pointed({ c, ...N1 }))), plain = (p, paint) => ({ u0: p.c - p.r, u1: p.c + p.r, y0: p.foot, y1: p.top - p.rise * 0.35, style: 1, sill: false, paint }), far = gloss(0x39423f, 'black'), cut = (list) => list.flatMap((p) => (fine ? p.holes : [plain(p, far)]));
  const door = flip(DOOR);
  rough(m, f, { u0: T.e, u1: L, y0: LOW, top: [[T.e, y], [L, y]], holes: cut(south) }, { ...WARM, seed: 3 });
  rough(m, N, { u0: -L, u1: 0, y0: LOW, top: [[-L, y], [0, y]], holes: cut(north) }, { ...GREY, seed: 5 });
  rough(m, N, { u0: 0, u1: V, y0: LOW, top: [[0, VT - 0.03], [V, VE + 0.03]], holes: fine ? door.holes : [{ ...plain(door, gloss(0x3b352c, 'black')), style: 'door', leaf: 'boards' }] }, { ...GREY, seed: 6 });
  if (fine) {
    for (const [g, list, how] of [[f, south, WARM], [N, north, GREY]]) list.forEach((p, i) => { dress(m, g, p, { deep: 0.34, ring: 0.2, tones: how.tones, seed: i + 2, sides: false, mortar: how.mortar }); leaded(m, g, p, -0.3, { bars: [6.3, 6.95] }); });
    dress(m, N, door, { deep: 0.55, ring: 0.24, tones: GREY.tones, seed: 9, sides: false, sill: false, mortar: GREY.mortar });
    const wood = timber(N, 0x4b4034, 'y', 3), n = near ? 6 : 1, w = (2 * door.r) / n; for (let i = 0; i < n; i++) { const a = door.c - door.r + w * i, b = a + w - (near ? 0.008 : 0), h = (u) => (door.wide(door.spring) > Math.abs(u - door.c) ? (() => { let t = door.top; while (t > door.spring && door.wide(t) < Math.abs(u - door.c)) t -= 0.02; return t; })() : door.spring); m.flat(N, n > 1 ? [[a, -0.5, door.foot], [b, -0.5, door.foot], [b, -0.5, h(b)], ...(Math.abs(a + b - 2 * door.c) < 0.05 ? [[door.c, -0.5, door.top]] : []), [a, -0.5, h(a)]] : [[a, -0.5, door.foot], [b, -0.5, door.foot], ...door.arc(3).map(([u, v]) => [u, -0.5, v])], [0, 1, 0], wood); }
    m.flat(N, [[door.c - door.r, -0.52, door.foot], [door.c + door.r, -0.52, door.foot], [door.c + door.r, -0.52, door.spring], [door.c, -0.52, door.top], [door.c - door.r, -0.52, door.spring]], [0, 1, 0], DARK);
    m.box(N, door.c - door.r, door.c + door.r, -0.55, 0.05, 4.3, 4.53, DRESSED); if (near) { for (const v of [5.0, 6.05]) m.box(N, door.c - 0.44, door.c + 0.3, -0.5, -0.485, v, v + 0.05, PAINTS.black); m.mesh.bar(N.at(door.c - 0.33, -0.48, 5.5), N.at(door.c - 0.33, -0.48, 5.62), 0.02, PAINTS.black, 6); }
  }
  if (fine) m.flat(f, [[-1.7, -9.25, 4.53], [-0.55, -9.25, 4.53], [-0.6, -9.6, 4.55], [-1.3, -10.05, 4.55], [-2.1, -9.95, 4.56]], [0, 0, 1], of('concrete', 0xaaa295)); // concrete laid from the door to the lane (P1081)
  // the west gable over the lean-to, its small window and its stack
  const G = f.across(0, 0, -1), sight = { u0: -4.73, u1: -4.38, y0: 9.93, y1: 10.38 }, slope = (o) => roof(o) - 0.03;
  rough(m, G, { u0: -W, u1: T.n, y0: VE - 0.2, top: [[-W, slope(-W)], [MID, TOP - 0.03], [T.n, slope(T.n)]], holes: fine ? [{ ...sight, style: null, sill: false, deep: 0.16 }] : [] }, { ...GREY, seed: 7 });
  if (fine) { m.flat(G, [[sight.u0, -0.15, sight.y0], [sight.u1, -0.15, sight.y0], [sight.u1, -0.15, sight.y1], [sight.u0, -0.15, sight.y1]], [0, 1, 0], TEAL); m.box(G, -4.8, -4.3, -0.05, 0.06, 9.84, 9.92, SLATE, { under: true }); }
  const K = [-4.92, -4.2]; rough(m, G, { u0: K[0], u1: K[1], y0: 11.3, top: [[K[0], 12.3], [K[1], 12.3]], o: 0.01 }, { ...GREY, high: [0.2, 0.3], long: [0.25, 0.5], seed: 21 });
  const stackside = { high: [0.2, 0.3], long: [0.25, 0.5] }; rough(m, f.across(0.74, 0, 1), { u0: -K[1], u1: -K[0], y0: 11.3, top: [[-K[1], 12.3], [-K[0], 12.3]] }, { ...WARM, ...stackside, seed: 22 }); rough(m, f, { u0: 0, u1: 0.74, o: K[1], y0: 11.3, top: [[0, 12.3], [0.74, 12.3]] }, { ...WARM, ...stackside, seed: 23 }); rough(m, N, { u0: -0.74, u1: 0, o: -W - K[0], y0: 11.3, top: [[-0.74, 12.3], [0, 12.3]] }, { ...GREY, ...stackside, seed: 24 });
  { const c = of('concrete', 0x857b6a), a = 0.07, lo = 12.3, hi = 12.4, tip = 12.6, [p, q, r, s] = [-a, 0.74 + a, K[0] - a, K[1] + a]; m.box(f, p, q, r, s, lo, hi, c, { under: true, back: true }); const t = 0.26, z = [[p, r], [q, r], [q, s], [p, s]], Z = [[p + t, r + t], [q - t, r + t], [q - t, s - t], [p + t, s - t]]; for (let i = 0; i < 4; i++) { const j = (i + 1) % 4; m.flat(f, [[...z[i], hi], [...z[j], hi], [...Z[j], tip], [...Z[i], tip]], [z[i][0] + z[j][0] - p - q, z[i][1] + z[j][1] - r - s, 1], c); } m.flat(f, Z.map((v) => [...v, tip]), [0, 0, 1], c); }
  // the east end: the nave's two shoulders and the chancel between them
  const H = f.across(L, 0, 1), X = f.across(E, 0, 1), low = (o) => slope(o);
  rough(m, H, { u0: 0, u1: -C1, y0: LOW, top: [[0, low(0)], [-C1, low(C1)]] }, { ...WARM, seed: 8 }); rough(m, H, { u0: -C2, u1: W, y0: LOW, top: [[-C2, low(C2)], [W, low(-W)]] }, { ...WARM, seed: 9 });
  rough(m, X, { u0: -C1, u1: -C2, y0: LOW, top: [[-C1, low(C1)], [-MID, TOP - 0.03], [-C2, low(C2)]], holes: cut(EAST) }, { ...WARM, seed: 10 });
  rough(m, f, { u0: L, u1: E, o: C1, y0: LOW, top: [[L, low(C1)], [E, low(C1)]] }, { ...WARM, seed: 11 }); rough(m, N, { u0: -E, u1: -L, o: -W - C2, y0: LOW, top: [[-E, low(C2)], [-L, low(C2)]] }, { ...GREY, seed: 12 });
  if (fine) EAST.forEach((p, i) => { dress(m, X, p, { deep: 0.15, ring: 0.2, tones: shades([0xa69c8a, 0x9a9080, 0xb0a690, 0xa39583]), seed: i + 4, sill: true }); leaded(m, X, p, -0.12, { bars: [8.2], amber: i ? [8.62, 8.9] : null }); });
  // its roof, one slope a side from stack to cross, slates hung on the gables
  const grown = (u, v) => 0.05 + 0.1 * Math.exp(-((v / 0.3) ** 2)), T0 = near ? 0.012 : 0, side = (a, b, o, s, seed) => slated(m, f, { left: () => a, right: () => b, top: [MID, TOP - T0], foot: [o + s * OVER, roof(o + s * OVER)], grown, ...SLATES, seed });
  side(-VERGE, L + VERGE, 0, 1, 3); side(-VERGE, L + VERGE, -W, -1, 8); side(L + VERGE, E + VERGE, C1, 1, 5); side(L + VERGE, E + VERGE, C2, -1, 6);
  for (const [a, b, o, s] of [[-VERGE, L + VERGE, 0, 1], [-VERGE, L + VERGE, -W, -1], [L, E + VERGE, C1, 1], [L, E + VERGE, C2, -1]]) { const q = o + s * OVER, h = roof(q); m.flat(f, [[a, q, h - 0.03], [b, q, h - 0.03], [b, o, h + 0.01], [a, o, h + 0.01]], [0, 0, -1], DARK); m.flat(f, [[a, q, h - 0.05], [b, q, h - 0.05], [b, q, h + 0.02], [a, q, h + 0.02]], [0, s, 0], SLATE); if (!fine) continue;
    const start = s > 0 && o === 0 ? T.e : a; if (near) gutter(m, f, start + 0.02, b - 0.02, q - s * 0.02, h - 0.015, BLACK, s); else m.box(f, start, b, Math.min(q, q + s * 0.1), Math.max(q, q + s * 0.1), h - 0.09, h - 0.01, BLACK, { under: true, back: true }); }
  for (const u of [-VERGE, L + VERGE, E + VERGE]) for (const [o, s] of u > L + 1 || u < 0 ? (u < 0 ? [[0, 1], [-W, -1]] : [[C1, 1], [C2, -1]]) : [[0, 1], [-W, -1]]) m.flat(f, [[u, MID, TOP + 0.02], [u, o + s * OVER, roof(o + s * OVER) + 0.02], [u, o + s * OVER, roof(o + s * OVER) - 0.03], [u, MID, TOP - 0.03]], [u > 0 ? 1 : -1, 0, 0], SLATE);
  if (fine) { const d = 0.03; vergeSlates(m, G, [-W - OVER, roof(-W - OVER) - d], [K[0], roof(K[0]) - d], 1); vergeSlates(m, G, [K[1], roof(K[1]) - d], [T.n, roof(T.n) - d], 2); vergeSlates(m, X, [-C1 - OVER, roof(C1 + OVER) - d], [-MID - 0.13, roof(MID) - 0.1 - d], 3); vergeSlates(m, X, [-MID + 0.13, roof(MID) - 0.1 - d], [-C2 + OVER, roof(C2 - OVER) - d], 4); vergeSlates(m, H, [-OVER, roof(OVER) - d], [-C1, roof(C1) - d], 5); vergeSlates(m, H, [-C2, roof(C2) - d], [W + OVER, roof(-W - OVER) - d], 6); }
  m.box(f, 0.74, E - 0.1, MID - 0.11, MID + 0.11, TOP - 0.03, TOP + 0.05, of('concrete', 0x6a6a66));
  cross(m, X, -MID, -0.1, 11.78, { foot: 0.34, neck: 0.3, arms: 0.45, top: 0.66, wide: 0.42 }, of('concrete', 0x8b8271)); if (fine) m.box(X, -MID - 0.16, -MID + 0.16, -0.25, 0.03, 11.5, 11.8, of('concrete', 0x968a76));
  if (near) { // what the gutters run to: a pipe round each shoulder, falling to a hopper in the corner by the chancel, and down
    const bar = (a, b, r = 0.035) => m.mesh.bar(a, b, r, BLACK, 7); for (const [o0, o1, s] of [[0.1, C1 + 0.12, 1], [-W - 0.1, C2 - 0.12, -1]]) { const h = roof(0.2) - 0.08, x = L + 0.07; bar(f.at(L, o0 + s * 0.12, h), f.at(x, o0 - s * 0.02, h - 0.1)); bar(f.at(x, o0 - s * 0.02, h - 0.1), f.at(x, o1, h - 0.38)); const e = f.at(x, o1, 0); block(m, f, x - 0.07, x + 0.09, o1 - 0.09, o1 + 0.09, h - 0.56, h - 0.34, BLACK, { c: 0.02 }); bar(e.map((v, i) => (i === 1 ? 4.2 : v)), e.map((v, i) => (i === 1 ? h - 0.5 : v)), 0.04); for (const y2 of [5.6, 7.2]) bar(e.map((v, i) => (i === 1 ? y2 : v)), e.map((v, i) => (i === 1 ? y2 + 0.07 : v)), 0.055); const g = s > 0 ? C1 : C2; bar(f.at(x, o1, h - 0.4), f.at(x, g + s * 0.17, roof(g + s * OVER) - 0.1), 0.035); }
  }
  for (const [u, o, su, so, k, s] of [[L, 0, -1, -1, WARM, 1], [L, -W, -1, 1, GREY, 2], [E, C1, -1, -1, WARM, 3], [E, C2, -1, 1, WARM, 4]]) corner(m, f, u, o, su, so, 4.1, roof(o) - 0.3, k.tones, s);
  corner(m, f, -V, -W, 1, 1, 4.1, VE - 0.15, GREY.tones, 5, 0.8);
  if (near) [[-7.2, 9.62, 0.24], [-7.45, 9.52, 0.17], [-6.98, 9.5, 0.17], [-7.36, 9.1, 0.24], [-8.14, 9.0, 0.19], [-8.1, 8.45, 0.17], [-8.1, 8.32, 0.2], [-8.36, 8.33, 0.14], [-8.9, 8.3, 0.16], [-3.9, 10.8, 0.15], [-3.72, 10.72, 0.15], [-5.3, 10.82, 0.1], [-4.65, 11.4, 0.12], [-6.5, 10.3, 0.12], [-3, 9.97, 0.09], [-6.6, 8.57, 0.08], [-8.25, 9.2, 0.1], [-7.8, 9.58, 0.12]].forEach(([u, v, d], i) => m.flat(G, Array.from({ length: 11 }, (_, k) => { const t = (k / 11) * 6.2832, r = (d / 2) * (0.7 + 0.55 * chance(i * 9 + k)); return [u + r * Math.cos(t), 0.05, v + r * Math.sin(t)]; }), [0, 1, 0], of('concrete', 0xb9b8ae))); // white lichen on the gable, where P1081 has it
}

// The lean-to across the west gable: a low room with slates green with moss towards the tower (P1081).
function vestry(m, f, fine, near) {
  const G = f.across(-V, 0, -1), up = (VT - VE) / (V + 0.1), two = [[-7.93, -7.42], [-7.18, -6.66]], three = [-5.37, -3.75], one = [-2.93, -2.45], y0 = 6.02, y1 = 6.6, glass = gloss(0x33504b, 'black'), black = gloss(0x1b1f1f, 'black');
  const hole = ([a, b], foot = y0) => ({ u0: a, u1: b, y0: foot, y1, style: fine ? null : 1, sill: false, deep: 0.13, paint: CREAM }), list = [...two.map((v) => hole(v, 6.08)), hole(three), hole(one, 6.1)];
  rough(m, G, { u0: -W, u1: T.n, y0: LOW, top: [[-W, VE], [T.n, VE]], holes: list }, { ...GREY, tones: [...GREY.tones, ...WARM.tones.slice(0, 4)], look: of('coursed', 0x827e74), high: [0.16, 0.34], long: [0.22, 0.66], seed: 31 });
  if (fine) {
    const pane = (a, b, c, d, look, o = -0.11) => m.flat(G, [[a, o, c], [b, o, c], [b, o, d], [a, o, d]], [0, 1, 0], look), bar = (a, b, c, d, t = -0.03) => m.box(G, a, b, -0.12, t, c, d, CREAM, { under: true });
    for (const [a, b] of two) { pane(a, b, 6.08, y1, glass); bar(b - 0.045, b, 6.08, y1); if (near) bar(a, b, 6.08, 6.1, -0.08); } m.box(G, -7.42, -7.18, -0.12, 0.012, 6.06, y1, DRESSED);
    { const [a, b] = three; pane(a, b, y0, y1, glass); bar(a, b, y0, y0 + 0.05); bar(a, b, y1 - 0.05, y1); for (const u of [a, -4.93, -4.28, b - 0.06]) bar(u, u + 0.06, y0, y1); pane(-4.86, -4.28, y0 + 0.05, y1 - 0.05, black, -0.1); if (near) for (const r of [[-4.86, -4.8, 6.08, 6.55], [-4.34, -4.28, 6.08, 6.55], [-4.86, -4.28, 6.07, 6.13], [-4.86, -4.28, 6.5, 6.55]]) bar(...r, -0.01); m.box(G, a - 0.02, b + 0.02, -0.1, 0.05, y0 - 0.05, y0, CREAM, { under: true }); }
    { const [a, b] = one; pane(a, b, 6.1, y1, black); for (const r of [[a, a + 0.05, 6.1, y1], [b - 0.07, b, 6.1, y1], [a, b, 6.1, 6.17], [a, b, y1 - 0.05, y1]]) bar(...r); }
    const slab = (a, b, c, d, hex, o = 0.045) => block(m, G, a, b, -0.03, o, c, d, of('concrete', hex), { c: 0.012 }); // the long stones: sills, and where a wide opening has been walled up
    if (near) { slab(-8.14, -7.3, 5.86, 6.07, 0x8a867c); slab(-7.28, -6.55, 5.88, 6.07, 0x827e75); slab(-8.14, -7.95, 6.1, 6.6, 0x88847b); slab(-6.64, -6.47, 6.08, 6.6, 0x7e7a72); slab(-5.96, -5.44, 5.53, 5.92, 0x5f5b53); slab(-5.62, -5.43, 5.95, 6.58, 0x877d72); slab(-5.4, -4.5, 5.75, 5.95, 0x908779); slab(-4.48, -3.72, 5.78, 5.96, 0x888073); slab(-5.38, -4.86, 5.36, 5.72, 0x847c72); slab(-4.84, -4.3, 5.5, 5.74, 0x84786b); slab(-4.5, -3.75, 5.06, 5.47, 0x887f74); slab(-5.4, -4.62, 4.72, 5.3, 0x857e74); slab(-3.68, -3.5, 5.3, 6.58, 0x8d8477); slab(-3.48, -3, 5.86, 6.06, 0x827a6d); slab(-2.95, -2.4, 5.86, 6.07, 0x888075); }
    // the white meter cupboard with its cable, the gutter and the brown pipe
    const WHITE = gloss(0xe4e5e2); m.box(G, -8.33, -7.84, 0, 0.27, 5.0, 5.68, WHITE, { under: true }); if (near) { m.box(G, -8.31, -7.86, 0.27, 0.283, 5.02, 5.66, WHITE); m.box(G, -7.89, -7.875, 0.283, 0.29, 5.3, 5.36, PAINTS.black); m.mesh.bar(G.at(-8.22, 0.06, 4.4), G.at(-8.24, 0.1, 5.0), 0.012, PAINTS.black, 5); }
    const o = 0.12; if (near) gutter(m, G, -W - 0.04, T.n, o, VE - 0.01, BROWN, 1); else m.box(G, -W, T.n, 0.03, 0.17, VE - 0.1, VE, BROWN, { under: true }); m.box(G, -W, T.n, -0.02, 0.05, VE - 0.16, VE - 0.02, BROWN, { under: true });
    m.pipe(G, -9.05, 0.04, 4.62, VE - 0.12, BROWN); if (near) m.mesh.bar(G.at(-9.05, 0.07, 4.66), G.at(-9.05, 0.22, 4.56), 0.045, gloss(0x53605c, 'black'), 7);
  }
  const moss = (u, v) => Math.min(1, 0.06 + 1.15 * Math.exp(-(((u - 5.0) / 1.5) ** 2) - ((v - 0.75) / 0.55) ** 2) + 0.9 * Math.exp(-(((u - 7.1) / 0.5) ** 2)) + 0.4 * Math.exp(-(((u - 6.4) / 1.0) ** 2) - ((v - 1.7) / 0.7) ** 2));
  slated(m, G, { left: () => -W - 0.07, right: () => T.n, top: [-V, VT], foot: [0.1, VE], grown: moss, ...MOSSY, seed: 4 });
  m.flat(G, [[-W - 0.07, 0.1, VE - 0.03], [T.n, 0.1, VE - 0.03], [T.n, 0, VE], [-W - 0.07, 0, VE]], [0, 0, -1], DARK); m.flat(G, [[-W - 0.07, -V, VT + 0.03], [-W - 0.07, 0.1, VE + 0.03], [-W - 0.07, 0.1, VE - 0.04], [-W - 0.07, -V, VT - 0.04]], [-1, 0, 0], SLATE); m.flat(G, [[-W - 0.07, -V, VT - 0.04], [-W - 0.07, 0.1, VE - 0.04], [-W, 0.1, VE - 0.04], [-W, -V, VT - 0.04]], [0, 0, -1], DARK);
  if (fine) { m.flat(G, [[-W, -V + 0.012, VT + 0.14], [T.n, -V + 0.012, VT + 0.14], [T.n, -V + 0.015, VT + 0.04], [-W, -V + 0.015, VT + 0.04]], [0, 1, 0], LEAD); m.flat(G, [[-W, -V + 0.015, VT + 0.045], [T.n, -V + 0.015, VT + 0.045], [T.n, -V + 0.17, VT + 0.045 - 0.155 * up], [-W, -V + 0.17, VT + 0.045 - 0.155 * up]], [0, 0.5, 1], LEAD); }
  // the mortar where the slates meet the tower, lumpy and mossed over
  const N = f.back(0, T.n); if (fine) m.flat(N, [[0.05, 0.05, VT + 0.24], [0.05, 0.05, VT], [V + 0.55, 0.05, VE - 0.16], [V + 0.5, 0.05, VE + 0.08]], [0, 1, 0], of('concrete', 0x5d5847)); if (near) for (let i = 0; i < 44; i++) { const t = (i + 0.5) / 44, r = 0.08 + 0.09 * chance(i * 2.3), u = 0.05 + (V + 0.55) * t, q = chance(i * 7.7); cobble(m, N, u, 0.05, VT + 0.14 - t * (V + 0.55) * up + 0.09 * (q - 0.5), [r * 1.9, 0.13, r * 1.3], 0.3 * q, i + 70, of('concrete', [0x4c4a31, 0x5d5a46, 0x3f3e2b, 0x6e6a58, 0x55552f][i % 5])); }
}

function tower(m, f, fine, near) {
  const faces = [ // frame with u from the wall's left end, its length, the slit's middle, its stones below and above, the place of the small square hole left by the scaffold poles
    { g: f.across(T.w, T.n, -1), l: T.s - T.n, slit: 2.67, low: { ...GREY, tones: [...GREY.tones, ...WARM.tones.slice(0, 5)], look: of('coursed', 0x827968) }, high: { ...GREY, tones: [...GREY.tones, ...BLACKENED.tones] }, hole: [2.44, 8.27, 0.24], seed: 41, turn: 9.2 },
    { g: f.back(T.e, T.n), l: T.e - T.w, slit: 2.6, low: { ...GREY, tones: [...GREY.tones, ...BLACKENED.tones] }, high: BLACKENED, hole: [2.97, 8.26, 0.17], seed: 43, turn: 7.6 },
    { g: new Frame(...[f.at(T.w, T.s, 0)].map((p) => [p[0], p[2]])[0], ...f.t), l: T.e - T.w, slit: 2.6, low: WARM, high: WARM, hole: [3.05, 8.17, 0.17], seed: 45, turn: 9, win: { u0: 2.37, u1: 2.96, y0: 5.85, y1: 7.65 }, paint: gloss(0xddd9cc) },
    { g: f.across(T.e, T.s, 1), l: T.s - T.n, slit: 2.59, low: WARM, high: WARM, hole: [2.06, 8.38, 0.24], seed: 47, turn: 9, win: { u0: 1.88, u1: 2.43, y0: 5.97, y1: 7.78 }, paint: gloss(0xb9a88e) },
  ];
  faces.forEach((w, k) => {
    const { g, l, slit, low, high, seed, turn } = w, o = T.out, win = w.win && { ...w.win, style: fine ? null : 1, sill: false, deep: 0.11, paint: w.paint }, slits = (h) => h.map((q) => (fine ? q : { ...q, style: null, deep: 0.05 })), bits = { high: [0.2, 0.42], long: [0.26, 0.85] };
    rough(m, g, { u0: 0, u1: l, y0: LOW + 0.3, top: [[0, turn], [l, turn]], holes: win ? [win] : [] }, { ...low, ...bits, seed }); rough(m, g, { u0: 0, u1: l, y0: turn, top: [[0, T.string + 0.01], [l, T.string + 0.01]], holes: fine ? SLIT(slit) : [] }, { ...high, ...bits, seed: seed + 1 }, k < 2 ? { black: 0.6, many: 34 } : {});
    rough(m, g, { u0: -o, u1: l + o, o, y0: T.string, top: [[-o, T.eave], [l + o, T.eave]], holes: fine ? SLOT(slit) : [] }, { ...high, ...bits, high: [0.22, 0.31], seed: seed + 2 }, k < 2 ? { black: 0.6, many: 34 } : {});
    m.flat(g, [[-o, 0, T.string], [l + o, 0, T.string], [l + o, o + 0.02, T.string], [-o, o + 0.02, T.string]], [0, 0, -1], low.mortar);
    if (fine) { louvres(m, g, slit); if (win) { slim(m, g, w.win, w.paint); if (near) block(m, g, win.u0 - 0.25, win.u1 + 0.25, -0.03, 0.04, win.y1, win.y1 + 0.25, DRESSED, { c: 0.012 }); } if (near) { const [u, y, s] = w.hole; m.box(g, u - s / 2, u + s / 2, 0, 0.045, y - 0.05, y + 0.06, of('concrete', k > 1 ? 0x3a3027 : 0x4a2f26)); if (k === 3) m.box(g, 1.0, 1.32, 0, 0.1, 7.78, 7.85, DRESSED, { under: true }); } }
    else if (m.level > 0) m.flat(g, [[slit - 0.25, o + 0.03, 9.95], [slit + 0.25, o + 0.03, 9.95], [slit + 0.25, o + 0.03, 11.27], [slit - 0.25, o + 0.03, 11.27]], [0, 1, 0], of('render', 0x33373a));
    // the roof over it: old slates, gold on the sides that have the sun, dark with moss on the others and gold at the tip
    const half = l / 2, reach = half + T.over, run = Math.hypot(reach, T.tip - T.eave), sun = k > 1, hip = (u, v) => Math.exp(-(((u + T.over) - (reach - (reach * v) / run)) ** 2) / 0.12) + Math.exp(-((2 * reach - u - (reach - (reach * v) / run)) ** 2) / 0.12);
    slated(m, g, { left: (v) => half - (reach * v) / run, right: (v) => half + (reach * v) / run, top: [-half, T.tip - (near ? 0.01 : 0)], foot: [T.over, T.eave], grown: sun ? (u, v) => 0.62 + 0.3 * Math.exp(-v) : (u, v) => Math.min(1, 1.0 * Math.exp(-((v / 0.8) ** 2)) + (k === 0 ? 0.4 : 0.25) * hip(u, v) * Math.exp(-v / 2.5) + 0.16), ...(sun ? GOLDEN : { ...GOLDEN, slate: MOSSY.slate, growth: [0x8c7038, 0x655a38, 0x4f4a36, 0x7c6636] }), seed: seed + 3 });
    m.flat(g, [[-T.over, T.over, T.eave - 0.03], [l + T.over, T.over, T.eave - 0.03], [l + o, o, T.eave - 0.02], [-o, o, T.eave - 0.02]], [0, 0, -1], DARK); m.flat(g, [[-T.over, T.over, T.eave - 0.05], [l + T.over, T.over, T.eave - 0.05], [l + T.over, T.over, T.eave + 0.03], [-T.over, T.over, T.eave + 0.03]], [0, 1, 0], SLATE);
    if (fine) m.box(g, -o, l + o, o, o + 0.06, T.eave - 0.11, T.eave - 0.02, of('concrete', 0x5d5a52), { under: true });
  });
  const mid = [(T.w + T.e) / 2, (T.n + T.s) / 2]; if (fine) for (const [u, o] of [[T.w - T.over, T.n - T.over], [T.e + T.over, T.n - T.over], [T.w - T.over, T.s + T.over], [T.e + T.over, T.s + T.over]]) m.mesh.bar(f.at(u, o, T.eave + 0.02), f.at(...mid, T.tip + 0.02), 0.035, of('concrete', o > 0 ? 0x86703f : 0x66603f), 5);
  m.mesh.lathe({ x: f.at(...mid, 0)[0], z: f.at(...mid, 0)[2], sides: near ? 12 : 5, rings: [[0.26, T.tip - 0.2], [0.13, T.tip + 0.0], [0.08, T.tip + 0.05]], ...of('render', 0x8f948f) });
  cross(m, f.across(mid[0], 0, 1), -mid[1], 0, T.tip - 0.02, { foot: 0.2, neck: 0.22, arms: 0.36, top: 0.57, wide: 0.44 }, of('concrete', 0x7c7566));
  for (const [u, o, su, so, tones, s] of [[T.w, T.n, 1, 1, [...GREY.tones, ...BLACKENED.tones.slice(0, 4)], 6], [T.w, T.s, 1, -1, GREY.tones, 7], [T.e, T.s, -1, -1, WARM.tones, 8]]) { corner(m, f, u, o, su, so, 4.5, T.string - 0.02, tones, s, 1.12); corner(m, f, u - su * T.out, o - so * T.out, su, so, T.string + 0.01, T.eave - 0.11, tones, s + 20, 1.1); }
  corner(m, f, T.e + T.out, T.n - T.out, -1, 1, T.string + 0.01, T.eave - 0.11, WARM.tones, 30);
  if (near) m.box(f.back(T.e, T.n), 4.1, 4.2, 0, 0.05, 5.0, 5.65, of('concrete', 0x4d3b2e)); // a stump of old iron in the wall
}

export function allSaints(mesh, level, _, Maker) {
  const m = new Maker(mesh, level), fine = level > 1, near = level > 2;
  body(m, M, fine, near); vestry(m, M, fine, near); tower(m, M, fine, near); yard(m, M);
}
export const ALL_SAINTS = { 232404446: allSaints };
