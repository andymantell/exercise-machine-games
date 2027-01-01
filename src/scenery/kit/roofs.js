// Roofs: slopes of slates and tiles with their undersides, edges, hips and boards.
import { block, chance, gutter, rolltiles, ridge, PAINTS, shiplap, corrugated, ashlar, glazing, timber } from '../kit.js';
import { lin, Frame } from '../parts.js';
import { lichen, slated, pantiles } from '../recipes.js';
import { LAYER } from '../textures.js';
import { turnedAt, lineAt, gloss, of, edged, outward, paint, xz, between, mix, tint } from './basics.js';
import { sheet as skin } from '../hewn.js';
import { uncutWalls } from './parapets.js';
import { sillsAt } from './windows.js';

const BLACK = gloss(0x24262a, 'black');
const GLAZED = { ...gloss(0x9fb0b4, 'varnish') };
const SOFFIT = of('boards', 0x35332f);
const ASH = { slate: [0x5e6267, 0x54595f, 0x696e72, 0x595e63], growth: [0x8d7a45, 0x9b7b38, 0x83754c, 0xa58438] };
// A slope of slates between lines `left` and `right` (u by how far down it is), with the boards under it; knees: how far down its sides bend.
export function slateSlope(m, f, { top, foot, left, right, knees = [], gold, kind = ASH, seed = 1, wide = 0.27, gauge = 0.2, eave = BLACK, trough = true, lip = 0.13 }) {
  const run = Math.hypot(foot[0] - top[0], foot[1] - top[1]), way = Math.sign(foot[0] - top[0]), at = (v, d = 0) => [top[0] + ((foot[0] - top[0]) * v) / run, top[1] + ((foot[1] - top[1]) * v) / run - d], n = [0, (way * (top[1] - foot[1])) / run, Math.abs(foot[0] - top[0]) / run], cuts = [0, ...knees, run];
  const ring = (d) => { const p = [...cuts.map((v) => [left(v), ...at(v, d)]), ...[...cuts].reverse().map((v) => [right(v), ...at(v, d)])]; return p.filter((a, i) => { const b = p[(i + 1) % p.length]; return Math.hypot(a[0] - b[0], a[1] - b[1]) > 0.01; }); };
  const grown = gold ?? lichen({ ridge: 0.5, all: 0.08, seed }); if (m.level > 1) slated(m, f, { left, right, top, foot, wide, gauge, ...kind, grown, seed }); else m.flat(f, ring(-0.03), n, { ...of('slate', kind.slate[0]), color: of('slate', kind.slate[0]).color.map((c, i) => c * 0.75 + of('slate', kind.growth[1]).color[i] * 0.25), whole: true });
  m.flat(f, ring(0.05), n.map((v) => -v), SOFFIT); const a = left(run), b = right(run); m.flat(f, [[a, foot[0], foot[1] - lip], [b, foot[0], foot[1] - lip], [b, foot[0], foot[1] + 0.03], [a, foot[0], foot[1] + 0.03]], [0, way, 0], eave);
  if (m.level > 2 && trough) gutter(m, f, a, b, foot[0], foot[1] - 0.03, BLACK, way);
}

const CREST = of('concrete', 0x82644a);
const LEADEN = of('render', 0x74787a);
// Tiles along a ridge or a hip, between two places.
export const crest = (m, f, a, b, look = CREST, r = 0.1) => { if (m.level > 1) m.mesh.bar(f.at(...a), f.at(...b), r, look, m.level > 2 ? 8 : 4); };

// A bargeboard: the line of the roof's edge on a gable, [[u, y], ...], its face o out.
export function bargeLine(m, g, line, o, deep, look) { for (let i = 1; i < line.length; i++) { const [a, p] = line[i - 1], [b, q] = line[i]; m.flat(g, [[a, o, p], [b, o, q], [b, o, q - deep], [a, o, p - deep]], [0, 1, 0], look); m.flat(g, [[a, o, p - deep], [b, o, q - deep], [b, o - 0.16, q - deep], [a, o - 0.16, p - deep]], [0, 0, -1], look); } }

const SPOUT = gloss(0x26282b, 'black');
const SLATY = gloss(0x2f3438, 'black');
// A slope of slates from `top` [o, y] to `foot`, its eaves, and a gutter along it.
export function slatePitch(m, f, { u0, u1, top, foot, kind, grown = lichen({ ridge: 0.4, all: 0.07 }), seed = 1, wide = 0.27, gauge = 0.19, trough = true, fascia = SPOUT, high = 0.13, spout = SPOUT }) {
  const way = Math.sign(foot[0] - top[0]), run = Math.hypot(foot[0] - top[0], foot[1] - top[1]), n = [0, (way * (top[1] - foot[1])) / run, Math.abs(foot[0] - top[0]) / run]; slated(m, f, { left: () => u0, right: () => u1, top, foot, wide, gauge, thick: 0.016, ...kind, grown, seed });
  const d = 0.05; m.flat(f, [[u0, top[0], top[1] - d], [u1, top[0], top[1] - d], [u1, foot[0], foot[1] - d], [u0, foot[0], foot[1] - d]], n.map((v) => -v), SLATY); for (const [u, s] of [[u0, -1], [u1, 1]]) m.flat(f, [[u, top[0], top[1] - d], [u, foot[0], foot[1] - d], [u, foot[0], foot[1] + 0.03], [u, top[0], top[1] + 0.03]], [s, 0, 0], SLATY);
  m.flat(f, [[u0, foot[0], foot[1] - high], [u1, foot[0], foot[1] - high], [u1, foot[0], foot[1] + 0.03], [u0, foot[0], foot[1] + 0.03]], [0, way, 0], fascia);
  if (trough) { if (m.level > 2) gutter(m, f, u0, u1, foot[0], foot[1] - 0.03, spout, way); else if (m.level > 1) m.box(f, u0, u1, Math.min(foot[0], foot[0] + way * 0.11), Math.max(foot[0], foot[0] + way * 0.11), foot[1] - 0.1, foot[1] + 0.01, spout, { under: true, back: true }); }
}

const ALOFT = of('slate', 0x5a5854);
// One side of a roof, slate by slate: from the ridge [o, y] to its foot [o, y]. hips: { left: [y, in], right: [y, in] }: over that height the slope draws in, by `in` metres at the ridge.
export function hippedSlope(m, f, a, b, top, foot, { hips = {}, afar = ALOFT, ...more }) { // afar: the one colour it is drawn in from a distance, where its corners are cut
  const run = Math.hypot(foot[0] - top[0], foot[1] - top[1]), inn = (h) => (v) => { if (!h) return 0; const y = top[1] + ((foot[1] - top[1]) * v) / run; return Math.max(0, (h[1] * (y - h[0])) / (top[1] - h[0])); }, l = inn(hips.left), r = inn(hips.right);
  if (m.level > 1 || (!hips.left && !hips.right)) { slated(m, f, { left: (v) => a + l(v), right: (v) => b - r(v), top, foot, ...more }); return; }
  // further off one slope with its corners cut
  const s = Math.sign(foot[0] - top[0]), at = (y) => top[0] + ((foot[0] - top[0]) * (top[1] - y)) / (top[1] - foot[1]), up = 0.03, pts = [[a + (hips.left?.[1] ?? 0), ...top], [b - (hips.right?.[1] ?? 0), ...top], ...(hips.right ? [[b, at(hips.right[0]), hips.right[0]]] : []), [b, ...foot], [a, ...foot], ...(hips.left ? [[a, at(hips.left[0]), hips.left[0]]] : [])];
  m.flat(f, pts.map(([u, o, y]) => [u, o, y + up]), [0, s * (top[1] - foot[1]), Math.abs(foot[0] - top[0])], { ...afar, whole: true });
}

// The sloping end of a hipped roof, slate by slate (the white bungalows above Porthcressa, P1431, P447): f looks out of that end, its o running out of the house. top: [u, o, y], where the ridge ends; foot: [u on the left, u on the right, o, y], its eave; afar: its one colour from a distance; the rest as `slated` has it.
export function hippedEnd(m, f, [mid, o0, y0], [l, r, o1, y1], { afar = ALOFT, ...more } = {}) {
  const run = Math.hypot(o1 - o0, y0 - y1), n = [0, y0 - y1, o1 - o0], bed = m.level > 1 ? 0.05 : -0.03; m.flat(f, [[l, o1, y1 - bed], [r, o1, y1 - bed], [mid, o0, y0 - bed]], n, m.level > 1 ? SLATY : { ...afar, whole: true });
  if (m.level > 1) slated(m, f, { left: (v) => mid + ((l - mid) * v) / run, right: (v) => mid + ((r - mid) * v) / run, top: [o0, y0], foot: [o1, y1], ...more });
}

// The end of a half-hipped roof: the small slope that leans in over the end wall. g looks out of the end; its o runs out, so the ridge lies at -inn.
export function halfHip(m, g, [p, q], mid, y, inn, ridgeY, more) { const e = 0.03, fall = (ridgeY - y) / inn, k = (inn + e) / inn; p = mid + (p - mid) * k; q = mid + (q - mid) * k; m.flat(g, [[p, e, y - fall * e], [q, e, y - fall * e], [mid, -inn, ridgeY]], [0, fall, 1], m.level > 1 ? of('concrete', 0x35332f) : { ...ALOFT, whole: true }); if (m.level > 1) slated(m, g, { left: (v) => mid + ((p - mid) * v) / Math.hypot(inn + e, ridgeY - y + fall * e), right: (v) => mid + ((q - mid) * v) / Math.hypot(inn + e, ridgeY - y + fall * e), top: [-inn, ridgeY], foot: [e, y - fall * e], ...more }); }

// A roof slope by its corners, as photographs have them, in one piece at every distance.
export const flatSlope = (m, f, pts, look) => m.flat(f, pts, [0, 0, 1], { ...look, whole: true });

const UPVC = gloss(0xf1f2f1);
// The board under a sloping or level edge of a roof, from one corner to another, looking `out`.
export const bargeBoard = (m, f, [u, o, y], [v, p, z], out, look = UPVC, deep = 0.2) => { m.flat(f, [[u, o, y - deep], [v, p, z - deep], [v, p, z + 0.02], [u, o, y + 0.02]], out, look); if (m.level > 1) { const k = 0.16; m.flat(f, [[u, o, y - deep], [v, p, z - deep], [v - out[0] * k, p - out[1] * k, z - deep], [u - out[0] * k, o - out[1] * k, y - deep]], [0, 0, -1], look); } };

const CAPSTONE = of('concrete', 0x8f887b);
// Coping up a gable that looks along +o or -o of `g`: stones that stand over the slates, a small block at the top, one carved foot each side. half, eave: one number, or [left, right] where the two slopes differ.
export function gableCopings(m, g, { mid, half: wide, eave: low, top, thick = 0.13, back = -0.32, front = 0.05, look = CAPSTONE, ends = true, bed = false, off = 0 }) { // ends: its feet and the block on its point, unless they are made otherwise (`gableBlock`); bed: mortar in the joints of a thick one, or the sky shows through them; off: how far from the point each slope begins, a number or [left, right], where a stack stands on the gable
  for (const s of [-1, 1]) {
    const [half, eave, from] = [wide, low, off].map((v) => (Array.isArray(v) ? v[s > 0 ? 1 : 0] : v)), fall = (top - eave) / half, peak = top - fall * from, q = mid + s * from, n = m.level > 2 ? Math.max(2, Math.round((half - from) / 0.62)) : 1; for (let i = 0; i < n; i++) { const a = from + ((half - from) * i) / n + (i ? 0.004 : 0), b = from + ((half - from) * (i + 1)) / n - 0.004, tone = 0.9 + 0.18 * chance(mid + s * 3 + i * 7.7); block(m, g, a, b, back, front, 0, thick, { ...look, color: look.color.map((v) => v * tone) }, { back: true, c: 0.014, way: ([u, o, y]) => [mid + s * u, o, top - fall * u + y] }); }
    if (m.level < 3) m.flat(g, [[q, back, peak + thick], [q, front, peak + thick], [mid + s * half, front, eave + thick], [mid + s * half, back, eave + thick]], [s * fall, 0, 1], look); // their tops, which `block` leaves out further off
    if (m.level < 2) m.flat(g, [[q, back, peak], [q, front, peak], [mid + s * half, front, eave], [mid + s * half, back, eave]], [-s * fall, 0, -1], look); // and from afar what is under them, or the sky shows along the gable
    if (bed && m.level > 2) for (const [h, way] of [[thick - 0.016, 1], [0.016, -1]]) m.flat(g, [[q, back + 0.02, peak + h], [q, front - 0.02, peak + h], [mid + s * half, front - 0.02, eave + h], [mid + s * half, back + 0.02, eave + h]], [s * fall * way, 0, way], { ...look, color: look.color.map((v) => v * 0.7) });
    if (bed && m.level > 2) for (const [o, way] of [[front - 0.02, 1], [back + 0.02, -1]]) m.flat(g, [[q, o, peak], [mid + s * half, o, eave], [mid + s * half, o, eave + thick - 0.015], [q, o, peak + thick - 0.015]], [0, way, 0], { ...look, color: look.color.map((v) => v * 0.7) });
    if (ends) m.box(g, Math.min(mid + s * (half - 0.14), mid + s * (half + 0.14)), Math.max(mid + s * (half - 0.14), mid + s * (half + 0.14)), back, front, eave - 0.34, eave + thick * 0.8, look, { under: true, back: true });
  }
  if (ends) m.box(g, mid - 0.15, mid + 0.15, back, front, top - 0.05, top + thick + 0.12, look, { back: true });
}

const DORMER_LID = of('concrete', 0x9fa3a4);
// A wide boxed dormer under a flat lid, with any windows in its front: f looks out of it, its front at o from u0 to u1, from `foot` up to `lid`. slope: [[o, y] of the ridge, [o, y] of the eave], so its cheeks end where the tiles reach the lid;
// holes: its windows; over: how far the lid stands out; sides: which cheeks are to be seen, [left, right]; to: where its lid ends behind, if it runs on.
export function boxDormer(m, f, { u0, u1, o, foot, lid, slope: [[mid, top], [e, ye]], holes = [], look = UPVC, cheeks = look, edge = UPVC, cover = DORMER_LID, thick = 0.12, over = 0.1, sides = [1, 1], to = null }) {
  const y = (v) => top + ((ye - top) * (v - mid)) / (e - mid), meet = Math.min(Math.max(mid, e - ((lid - ye) * (e - mid)) / (top - ye)), o), back = to ?? meet - 0.05; m.wall(f, { u0, u1, o, y0: foot - 0.12, top: [[u0, lid], [u1, lid]], look, holes });
  [[u0, -1], [u1, 1]].forEach(([u, s], i) => sides[i] && m.flat(f, [[u, o, y(o) - 0.1], [u, o, lid], [u, meet, lid], [u, meet, y(meet) - 0.1]], [s, 0, 0], cheeks));
  const a = u0 - over, b = u1 + over, p = o + over; m.box(f, a, b, p - 0.04, p, lid, lid + thick, edge, { under: true }); for (const [u, s] of [[a, -1], [b, 1]]) m.flat(f, [[u, p, lid], [u, p, lid + thick], [u, back, lid + thick], [u, back, lid]], [s, 0, 0], edge); m.flat(f, [[a, p, lid], [b, p, lid], [b, back, lid], [a, back, lid]], [0, 0, -1], edge); m.flat(f, [[a, p, lid + thick], [b, p, lid + thick], [b, back, lid + thick], [a, back, lid + thick]], [0, 0, 1], cover);
}

// Interlocking concrete tiles, each tone with the orange of lichen over it
const KINDS = {
  brown: { far: 0x5d564e, tones: [0x5d564e, 0x59524a, 0x625a51], wide: 0.3, gauge: 0.34 },
  dark: { far: 0x3f3c39, tones: [0x45413d, 0x413e3a, 0x494540], wide: 0.3, gauge: 0.34 },
  warm: { far: 0x675f53, tones: [0x686054, 0x625a4f, 0x6e6558, 0x706450], wide: 0.36, gauge: 0.38 },
};
// One slope of rolled tiles. left, right: where its sides are, a share t of the way down from its top to its foot; kind: one of KINDS, or your own { far, tones, wide, gauge, rolls, high, growth }, with `worn` as `rolltiles` has it and `gold`: { down, tones } for the lichen that takes its top rows, that share of the way down (P1068). high: how far its rolls stand up; growth: { tones, grown }, tiles with lichen over them where `grown` (u, metres down) says, as `lichen()` does.
export function tileSlope(m, f, { left, right, top: [o0, y0], foot: [o1, y1], kind = 'brown', seed = 1 }) {
  const K = KINDS[kind] ?? kind, all = K.tones.map(lin), gold = K.gold?.tones.map(lin), long = Math.hypot(o1 - o0, y1 - y0), far = lin(K.far), at = (t) => [o0 + (o1 - o0) * t, y0 + (y1 - y0) * t], out = [0, ((y0 - y1) / long) * Math.sign(o1 - o0), Math.abs(o1 - o0) / long];
  if (m.level > 2) { const n = Math.max(1, Math.round(long / K.gauge)), t = (j) => 1 - (j + 0.5) / n, rows = [0, 1, ...Array.from({ length: n }, (_, j) => t(j))], u0 = Math.min(...rows.map(left)), u1 = Math.max(...rows.map(right)), G = K.growth, patch = G && ((j, i) => { const luck = chance(j * 13.1 + i * 7.3 + seed), p = G.grown(u0 + (i + 0.5) * K.wide, t(j) * long); return luck < p ? [lin(G.tones[Math.floor((luck / p) * G.tones.length)])] : all; }); rolltiles(m, f, { u0, u1, mid: o0, ridge: y0, o: o1, y: y1, wide: K.wide, rolls: K.rolls ?? 1, worn: K.worn, courses: n, high: K.high ?? 0.03, tones: patch ?? (gold ? (j, i) => (chance(j * 13.1 + i * 7.3 + seed) < 1.5 - t(j) / K.gold.down ? gold : all) : all), far: of('slate', K.far), from: (j) => left(t(j)), to: (j) => right(t(j)), seed, vary: 0.45 }); return; }
  const n = m.level > 1 ? Math.max(2, Math.round(long / 0.7)) : 1; for (let i = 0; i < n; i++) { const a = i / n, b = (i + 1) / n, tone = n > 1 ? 0.95 + 0.1 * ((i * 7 + seed) % 3) / 2 : 1, p = [[left(a), ...at(a)], [right(a), ...at(a)], [right(b), ...at(b)], [left(b), ...at(b)]].filter((q, k, l) => !k || Math.abs(q[0] - l[k - 1][0]) + Math.abs(q[1] - l[k - 1][1]) > 1e-3); if (p.length > 2) m.flat(f, p, out, { ...of('slate', K.far), color: far.map((v) => v * tone), whole: true }); }
}

// One face of a tiled roof of any shape: `corners` [u, o, y] of a flat piece that bulges outward everywhere and falls square to the house, along o or along u. For roofs with hips, valleys and eaves at different heights, where wings run into each other (the white house behind the Manse, P466, P84): cut a face that bends inward into two. kind, seed: as for `tileSlope`.
export function tiledFace(m, f, corners, kind = 'brown', seed = 1) {
  const high = Math.max(...corners.map((c) => c[2])), low = Math.min(...corners.map((c) => c[2])), flat = (i) => { const tops = corners.filter((c) => high - c[2] < 0.02), feet = corners.filter((c) => c[2] - low < 0.02), all = (l) => l.reduce((s, c) => s + c[i], 0) / l.length; return [all(tops), all(feet), Math.max(...tops.map((c) => Math.abs(c[i] - tops[0][i])), ...feet.map((c) => Math.abs(c[i] - feet[0][i])))]; };
  const a = flat(0), b = flat(1), alongU = a[2] < b[2], g = alongU ? f.across(0, 0, 1) : f, P = alongU ? corners.map(([u, o, y]) => [-o, u, y]) : corners, [head, foot] = alongU ? a : b;
  if (m.level < 3) { const K = KINDS[kind] ?? kind, l = Math.hypot(foot - head, high - low), up = [((high - low) / l) * Math.sign(foot - head), Math.abs(foot - head) / l]; m.flat(g, P.map(([u, o, y]) => [u, o + up[0] * 0.015, y + up[1] * 0.015]), [0, ...up], { ...of('slate', K.far), whole: true }); return; }
  const edge = (pick) => (t) => { const y = high + (low - high) * Math.min(0.9999, Math.max(0.0001, t)), us = []; for (let i = 0; i < P.length; i++) { const p = P[i], q = P[(i + 1) % P.length]; if ((p[2] - y) * (q[2] - y) < 0) us.push(p[0] + ((q[0] - p[0]) * (y - p[2])) / (q[2] - p[2])); } return us.length ? pick(...us) : P[0][0]; };
  tileSlope(m, g, { left: edge(Math.min), right: edge(Math.max), top: [head, high], foot: [foot, low], kind, seed });
}

// One face of tiles as `tiledFace` lays it, with a dark sheet under it, so that no light comes between the tiles into the house or its shadow (the houses below Santamana, P84). corners, kind, seed: as there.
export function beddedFace(m, f, corners, kind = 'brown', seed = 1) {
  tiledFace(m, f, corners, kind, seed); if (m.level < 3) return;
  const [p, q, r] = corners, a = q.map((v, i) => v - p[i]), b = r.map((v, i) => v - p[i]), n = [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]], k = Math.sign(n[2]) / Math.hypot(...n), up = n.map((v) => v * k), low = corners.map((c) => c.map((v, i) => v - up[i] * 0.07)), look = { ...of('concrete', 0x35332f), whole: true };
  for (const s of [1, -1]) m.flat(f, low, up.map((v) => v * s), look);
}

// A boxed eave along a wall, closed from every distance: one board from the wall to the tiles' foot and a square gutter on it (the houses below Santamana, P84). [u0, u1, the wall's face, the tiles' foot, its height]: o may fall either way; look: the board's and gutter's.
export function closedEave(m, f, [u0, u1, o, foot, y], look) {
  const way = Math.sign(foot - o), box = (p, q, a, b) => m.box(f, u0, u1, Math.min(p, q), Math.max(p, q), a, b, { ...look, whole: true }, { under: true, back: true });
  box(o - way * 0.12, foot, y - 0.2, y - 0.03); if (m.level > 1) box(foot, foot + way * 0.1, y - 0.11, y - 0.02);
}

// One face of a slated roof of any shape: `corners` [u, o, y] of a flat piece that bulges outward everywhere and falls square to the house, along o or along u, as `tiledFace` has it for tiles. For roofs whose wings run into each other in hips and valleys
// (the shop on Hugh Street, P22): cut a face that bends inward into two. slates: settings of `slated`, as { slate, growth, vary }; grown: how much lichen where; bed: the dark sheet under them, which is also what one sees from below.
export function slatedFace(m, f, corners, { slates = {}, grown = () => 0.1, bed = of('slate', 0x4a4e4c), wide = 0.27, gauge = 0.19, seed = 1 } = {}) {
  const ys = corners.map((c) => c[2]), high = Math.max(...ys), low = Math.min(...ys), mean = (i, y) => { const l = corners.filter((c) => Math.abs(c[2] - y) < 0.02); return l.reduce((s, c) => s + c[i], 0) / l.length; }, span = (i) => Math.max(...[high, low].map((y) => { const l = corners.filter((c) => Math.abs(c[2] - y) < 0.02).map((c) => c[i]); return Math.max(...l) - Math.min(...l); }));
  const alongU = span(0) < span(1), g = alongU ? f.across(0, 0, 1) : f, P = alongU ? corners.map(([u, o, y]) => [-o, u, y]) : corners, [head, foot] = alongU ? [mean(0, high), mean(0, low)] : [mean(1, high), mean(1, low)], run = Math.hypot(foot - head, high - low), n = [0, ((high - low) / run) * Math.sign(foot - head), Math.abs(foot - head) / run];
  const edge = (pick) => (v) => { const y = high + (low - high) * Math.min(0.9999, Math.max(0.0001, v / run)), us = []; P.forEach((p, i) => { const q = P[(i + 1) % P.length]; if ((p[2] - y) * (q[2] - y) < 0) us.push(p[0] + ((q[0] - p[0]) * (y - p[2])) / (q[2] - p[2])); }); return us.length ? pick(...us) : P[0][0]; };
  const sunk = (d) => P.map(([u, o, y]) => [u, o - n[1] * d, y - n[2] * d]); m.flat(g, sunk(0.05), [0, -n[1], -n[2]], { ...bed, whole: true }); if (m.level > 1) m.flat(g, sunk(0.07), [0, n[1], n[2]], bed); // seen from above too, or the walls inside show white between the slates
  if (m.level < 2) { const at = sunk(-0.02), c = (slates.slate ?? [0x5c5a55]).map(lin), l = (slates.growth ?? [0x8a7434]).map(lin), avg = (q, i) => q.reduce((t, v) => t + v[i], 0) / q.length, much = Math.min(0.8, grown(1, run / 2)), k = [0, 1, 2].map((i) => avg(c, i) * (1 - much) + avg(l, i) * much); m.flat(g, at, n, { ...of('slate', 0xffffff), color: k, whole: true }); return; }
  slated(m, g, { left: edge(Math.min), right: edge(Math.max), top: [head, high], foot: [foot, low], wide, gauge, thick: 0.016, backed: false, ...slates, grown, seed });
}

// Slates with the grey-green and orange lichen the sea wind brings, as a cover for `roof`: their colour, the lichen's, how much of it.
export const lichenSlate = (hex, patch, much) => { const a = lin(hex), b = lin(patch), at = ([x, , z]) => { const s = Math.max(0, Math.sin(x * 1.7 + z * 0.8) * Math.sin(z * 2.2 - x * 0.5) - 0.3) * much; return a.map((v, i) => v + (b[i] - v) * s); }; return { layer: LAYER.slate, color: a, stain: at }; };

// A white domed rooflight on a kerb, over a flat roof whose top is at y.
export function dome(m, f, u0, u1, o0, o1, y, { up = 0.16, rise = 0.16, kerb = of('render', 0xd9dad8), look = { ...PAINTS.white, color: lin(0xdfe6ea) } } = {}) {
  if (m.level < 1) return; block(m, f, u0, u1, o0, o1, y - 0.03, y + up, kerb, { c: 0.01, back: true }); const n = m.level > 2 ? 8 : 2, h = (s, t) => y + up + rise * Math.min(1, 1.5 * Math.sin(Math.PI * s)) * Math.min(1, 1.5 * Math.sin(Math.PI * t)), P = (i, j) => [u0 + 0.03 + ((u1 - u0 - 0.06) * i) / n, o0 + 0.03 + ((o1 - o0 - 0.06) * j) / n, h(i / n, j / n)];
  for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) { const s = (i + 0.5) / n - 0.5, t = (j + 0.5) / n - 0.5; m.flat(f, [P(i, j), P(i + 1, j), P(i + 1, j + 1), P(i, j + 1)], [s * 0.9, t * 0.9, 1], look); }
}

const SKYGLASS = { layer: LAYER.render, color: lin(0xffffff), open: 7, door: 0, seed: 3, face: [0.6, 1], uv: () => [0.3, 0] };
// A long low rooflight on a flat roof whose top is at y: a pale kerb all round and `n` panes side by side, falling a little towards o1 (the white house by Signal Rock, P54).
export function longLight(m, f, u0, u1, o0, o1, y, { n = 5, up = 0.2, fall = 0.06, edge = 0.07, kerb = gloss(0xdcdcd8, 'white') } = {}) {
  if (m.level < 1) return; block(m, f, u0, u1, Math.min(o0, o1), Math.max(o0, o1), y - 0.03, y + up - fall, kerb, { c: 0.01, back: true }); const s = Math.sign(o1 - o0), a = (o) => y + up + 0.01 - (fall * Math.abs(o - o0)) / Math.abs(o1 - o0), sheet = (p, q, i, j, h, look) => m.flat(f, [[p, i, a(i) + h], [q, i, a(i) + h], [q, j, a(j) + h], [p, j, a(j) + h]], [0, 0, 1], look);
  sheet(u0, u1, o0, o1, 0, kerb); const w = (u1 - u0 - edge) / n; for (let k = 0; k < n; k++) sheet(u0 + edge + k * w, u0 + (k + 1) * w, o0 + s * edge, o1 - s * edge, 0.012, SKYGLASS);
  m.flat(f, [[u0, o0, y], [u1, o0, y], [u1, o0, a(o0)], [u0, o0, a(o0)]], [0, -s, 0], kerb);
}

// A slope of slates down from a ridge that runs out (along o, at u) towards `w`, 1 or -1: top and foot are [how far from the ridge, y]; o0 and o1, its ends, may be sums of how far down it is, 0 to 1.
export function crossSlope(m, f, u, w, top, foot, o0, o1, more) {
  const { g, s } = outward(f, u, w), run = Math.hypot(foot[0] - top[0], foot[1] - top[1]), at = (e) => (v) => s * (typeof e === 'number' ? e : e(v / run)), [left, right] = s > 0 ? [at(o0), at(o1)] : [at(o1), at(o0)]; slateSlope(m, g, { top, foot, left, right, ...more }); return { g, s };
}

// A slope of flat concrete tiles, each course lying on the one below and showing its dark edge, lichen along the top (Santamana, P1486). P(u, k, h): the place at u, a share k down the slope, h over it; out, down: which way the slope and its edges face. crown, side: how far down from the top, and in from its left end, lichen grows; grow: on how many of the tiles there, in the colours `gold`.
export function lappedTiles(m, f, P, { out, down, u0: a, u1: b, courses: n, hex = 0xa39d95, edge = 0x45403c, side = 0.8, crown = 0.12, grow = 0.55, gold = [0xa88a4c, 0xb0803c, 0x94855e] }) {
  const TILE = { ...of('concrete', hex), whole: true }, GAP = of('concrete', edge);
  if (m.level < 2) { m.flat(f, [P(a, 0, 0), P(b, 0, 0), P(b, 1, 0), P(a, 1, 0)], out, TILE); return; }
  m.flat(f, [P(a, 0, -0.012), P(b, 0, -0.012), P(b, 1, -0.012), P(a, 1, -0.012)], out, { ...GAP, whole: true }); // a dark bed, or the light inside shows between the tiles
  for (let i = 0; i < n; i++) { const k0 = i / n, k1 = (i + 1) / n, near = m.level > 2, N = near ? Math.round((b - a) / 0.33) : 1, t = 0.03, h0 = 0.008, h1 = 0.038; for (let j = 0; j < N; j++) { const l = a + ((b - a) * j) / N, r = a + ((b - a) * (j + 1)) / N, s = near ? 0.93 + 0.13 * chance(i * 7.7 + j * 3.1 + a) : 1, old = near && (k0 < crown || l < a + side) && chance(i * 3.3 + j * 9.7) < grow, look = old ? of('concrete', gold[(i + j) % gold.length]) : { ...TILE, color: TILE.color.map((v) => v * s) }, d = near ? 0.006 * (chance(i * 5.1 + j * 1.9) - 0.5) : 0; m.flat(f, [P(l + 0.002, k0, h0), P(r - 0.002, k0, h0), P(r - 0.002, k1, h1 + d), P(l + 0.002, k1, h1 + d)], out, { ...look, whole: true }); } m.flat(f, [P(a, k1, h1 - 0.004), P(b, k1, h1 - 0.004), P(b, k1, h1 - t - 0.012), P(a, k1, h1 - t - 0.012)], down, GAP); }
}

// A hipped roof that runs up to one point over any ring of corners: each side a slope of slates, a cement or tiled line down every hip. corners: [x, z], each side's left end first as seen from outside (so the ring runs against the clock on the map); tip: [x, z, y]; over: how far its eaves stand out. The rest as `slateSlope`.
export function tentRoof(m, corners, [X, Z, Y], eave, { over = 0.15, hip = CREST, thick = 0.07, ...more } = {}) {
  corners.forEach((a, i) => {
    const b = corners[(i + 1) % corners.length], { f, long } = between(a, b), u = (X - a[0]) * f.t[0] + (Z - a[1]) * f.t[1], o = (X - a[0]) * f.n[0] + (Z - a[1]) * f.n[1], k = (-o + over) / -o, low = Y - (Y - eave) * k, run = Math.hypot(-o + over, Y - low);
    slateSlope(m, f, { top: [o, Y], foot: [over, low], left: (v) => u * (1 - (v / run) * k), right: (v) => u + (long - u) * (v / run) * k, seed: 1 + i * 7, ...more });
    if (hip) crest(m, f, [u, o, Y + 0.02], [u * (1 - k), over, low + 0.03], hip, thick);
  });
}
// A small dormer with a white front and a round-backed head of sheet lead, standing on a slope: f looks out of it, its front at o from u0 to u1, glass from y0 to y1, and it runs back `into` the roof. rise: how round its head is; cheeks: its sides.
export function leadDormer(m, f, o, { u0, u1, y0, y1, into = 1.6, rise = 0.14, style = 2, cheeks = LEADEN, look = gloss(0xe9e8e3), cover = LEADEN, ...more }) {
  const w = 0.09, a = u0 - w, b = u1 + w, n = m.level > 2 ? 8 : m.level > 1 ? 4 : 2, line = Array.from({ length: n + 1 }, (_, i) => [a - 0.05 + ((b - a + 0.1) * i) / n, y1 + 0.1 + rise * Math.sin((i / n) * Math.PI)]);
  m.wall(f, { u0: a, u1: b, o, y0: y0 - 0.14, top: [[a, y1 + 0.1], [b, y1 + 0.1]], look, holes: [{ u0, u1, y0, y1, style, deep: 0.05, sill: false, ...more }] });
  m.flat(f, line.map(([u, y]) => [u, o + 0.05, y]), [0, 1, 0], look); for (const [u, s] of [[a, -1], [b, 1]]) m.flat(f, [[u, o, y0 - 0.5], [u, o, y1 + 0.1], [u, o - into, y1 + 0.1], [u, o - into, y0 - 0.5]], [s, 0, 0], cheeks);
  for (let i = 1; i <= n; i++) { const [p, y] = line[i - 1], [q, z] = line[i]; m.flat(f, [[p, o + 0.08, y + 0.02], [q, o + 0.08, z + 0.02], [q, o - into, z + 0.02], [p, o - into, y + 0.02]], [0, 0, 1], cover); if (m.level > 1) m.flat(f, [[p, o + 0.08, y - 0.03], [q, o + 0.08, z - 0.03], [q, o + 0.08, z + 0.02], [p, o + 0.08, y + 0.02]], [0, 1, 0], cover); }
}

const ZINC = of('render', 0xb4b6b3), RUST = of('render', 0xb07a2c);
// A slope of zinc sheets with standing seams up it, `pitch` apart, grey going orange where lichen has hold. top, foot: [o, y]; stain: how much of it is orange; under: the look of its underside, where one can walk beneath it.
export function seamedZinc(m, f, { u0, u1, top: [o0, y0], foot: [o1, y1], pitch = 0.98, look = ZINC, growth = RUST, stain = 0.6, thick = 0.2, under = UPVC, seed = 1 }) {
  const L = Math.hypot(o1 - o0, y1 - y0), out = [0, ((y0 - y1) / L) * Math.sign(o1 - o0), Math.abs(o1 - o0) / L], n = Math.max(1, Math.round((u1 - u0) / pitch)), W = (u1 - u0) / n, at = (t, h = 0) => [o0 + (o1 - o0) * t + out[1] * h, y0 + (y1 - y0) * t + out[2] * h];
  if (m.level < 2) m.flat(f, [[u0, ...at(0)], [u1, ...at(0)], [u1, ...at(1)], [u0, ...at(1)]], out, { ...look, color: mix(look.color, growth.color, stain * 0.12), whole: true });
  else { const R = m.level > 2 ? 7 : 3, shade = (i, t) => mix(look.color, growth.color, Math.max(0, Math.min(1, (chance(seed + i * 5.3) * 1.2 - 0.45 + 0.7 * (chance(seed + i * 3.1 + Math.round(t * R) * 7.7) - 0.4)) * stain * 1.6)));
    for (let i = 0; i < n; i++) for (let j = 0; j < R; j++) { const a = u0 + W * i, b = a + W, p = j / R, q = (j + 1) / R, mean = mix(shade(i, p), shade(i, q), 0.5); m.flat(f, [[a, ...at(p)], [b, ...at(p)], [b, ...at(q)], [a, ...at(q)]], out, { ...look, color: mean, whole: true }); } }
  if (m.level > 1) for (let i = 0; i <= n; i++) { const u = Math.min(u1 - 0.02, Math.max(u0 + 0.02, u0 + W * i)), h = 0.045, p = [at(0), at(1), at(1, h), at(0, h)]; for (const s of [-1, 1]) m.flat(f, p.map((q) => [u + s * 0.014, ...q]), [s, 0, 0], look); m.flat(f, [[u - 0.014, ...at(0, h)], [u + 0.014, ...at(0, h)], [u + 0.014, ...at(1, h)], [u - 0.014, ...at(1, h)]], out, look); }
  m.flat(f, [[u0, ...at(0, -thick)], [u1, ...at(0, -thick)], [u1, ...at(1, -thick)], [u0, ...at(1, -thick)]], out.map((v) => -v), under);
}

// A roof of ribbed metal whose long edges rise and dip: back and front are its two edges, each { o, line: [[u, y], ...] } from left to right, the sheets straight from one to the other, a rib every `pitch`, a deep fascia hung from the front edge and round both ends, a soffit behind it (St Mary's Airport, P449).
export function curvedZinc(m, f, { back, front, pitch = 0.45, look = ZINC, fascia = look, deep = 0.7, soffit = fascia, rib = 0.045, seed = 1 }) {
  const B = lineAt(back.line), F = lineAt(front.line), u0 = front.line[0][0], u1 = front.line.at(-1)[0], s = Math.sign(front.o - back.o), L = Math.abs(front.o - back.o), n = Math.round((u1 - u0) / (m.level > 2 ? pitch : m.level > 1 ? pitch * 4 : 5)), U = (i) => u0 + ((u1 - u0) * i) / n, Y = (u, t) => B(u) + (F(u) - B(u)) * t, O = (t) => back.o + (front.o - back.o) * t;
  for (let i = 0; i < n; i++) { const a = U(i), b = U(i + 1), c = look.color.map((v) => v * (0.95 + 0.1 * chance(seed + i * 3.7))), q = (h, out, l) => m.flat(f, [[a, back.o, B(a) - h], [b, back.o, B(b) - h], [b, front.o, F(b) - h], [a, front.o, F(a) - h]], out, l); q(0, [0, 0, 1], { ...look, color: c, whole: true }); q(deep, [0, 0, -1], soffit);
    m.flat(f, [[a, front.o, F(a) - deep], [b, front.o, F(b) - deep], [b, front.o, F(b) + 0.02], [a, front.o, F(a) + 0.02]], [0, s, 0], { ...fascia, whole: true }); m.flat(f, [[a, back.o, B(a) - deep], [b, back.o, B(b) - deep], [b, back.o, B(b)], [a, back.o, B(a)]], [0, -s, 0], fascia); }
  for (const [u, w] of [[u0, -1], [u1, 1]]) m.flat(f, [[u, back.o, B(u) - deep], [u, front.o, F(u) - deep], [u, front.o, F(u) + 0.02], [u, back.o, B(u) + 0.02]], [w, 0, 0], fascia);
  if (m.level > 1) for (let i = 0, k = Math.round((u1 - u0) / (m.level > 2 ? pitch : pitch * 2)); i <= k; i++) { const u = Math.min(u1 - 0.02, Math.max(u0 + 0.02, u0 + ((u1 - u0) * i) / k)), T = [[0, Y(u, 0)], [1, Y(u, 1)]]; for (const w of [-1, 1]) m.flat(f, [[u + w * 0.014, O(0), T[0][1]], [u + w * 0.014, O(1), T[1][1]], [u + w * 0.014, O(1), T[1][1] + rib], [u + w * 0.014, O(0), T[0][1] + rib]], [w, 0, 0], look); m.flat(f, [[u - 0.014, O(0), T[0][1] + rib], [u + 0.014, O(0), T[0][1] + rib], [u + 0.014, O(1), T[1][1] + rib], [u - 0.014, O(1), T[1][1] + rib]], [0, 0, 1], look); }
  return { back: B, front: F, under: (u, o) => Y(u, Math.abs(o - back.o) / L) - deep };
}

// A square louvred vent standing on a roof with a flat lid, its middle at u, o: from y (well under the slope) up to `top`, `wide` along each side.
export function ventStack(m, f, u, o, y, top, { wide = 1, look = gloss(0x34393f, 'black', 150), lid = look, slats = 7, louvred = 0.75 } = {}) {
  const h = wide / 2, y0 = top - 0.1 - wide * louvred; m.box(f, u - h, u + h, o - h, o + h, y, top - 0.1, look, { back: true }); m.box(f, u - h - 0.08, u + h + 0.08, o - h - 0.08, o + h + 0.08, top - 0.1, top, lid, { back: true, under: true }); if (m.level < 2) return;
  for (let k = 0; k < 4; k++) { const g = turnedAt(f, u, o, (k * Math.PI) / 2); for (let i = 0; i < slats; i++) { const a = y0 + ((top - 0.14 - y0) * i) / slats, d = (top - 0.14 - y0) / slats; m.flat(g, [[-h + 0.07, h + 0.05, a], [h - 0.07, h + 0.05, a], [h - 0.07, h + 0.004, a + d * 0.8], [-h + 0.07, h + 0.004, a + d * 0.8]], [0, 1, 0.5], look); m.flat(g, [[-h + 0.07, h + 0.05, a], [h - 0.07, h + 0.05, a], [h - 0.07, h + 0.004, a], [-h + 0.07, h + 0.004, a]], [0, 0, -1], look); } for (const s of [-1, 1]) m.box(g, Math.min(s * h, s * (h - 0.07)), Math.max(s * h, s * (h - 0.07)), h, h + 0.055, y0 - 0.04, top - 0.1, look, { under: true }); }
}

const NAVY_CELLS = gloss(0x141b2b, 'navy', 70), RACK = gloss(0x1b1d22, 'black');
// Solar panels side by side on a slope from `top` to `foot` ([o, y] on the tiles): `across` of them in `down` rows, a hand above the roof in thin black frames. cells: their look, if they are not the usual navy; frame: that of their frames, if not black; proud: how far the cells stand before the frames, 0.03 where both have to be told apart from across a bay.
export function solarPanels(m, f, { u0, u1, top: [o0, y0], foot: [o1, y1], across, down = 1, lift = 0.11, proud = 0.004, cells: CELLS = NAVY_CELLS, frame = RACK }) {
  const L = Math.hypot(o1 - o0, y1 - y0), s = Math.sign(o1 - o0), out = [0, ((y0 - y1) / L) * s, Math.abs(o1 - o0) / L], at = (u, t, h) => [u, o0 + (o1 - o0) * t + out[1] * h, y0 + (y1 - y0) * t + out[2] * h], one = m.level > 1, A = one ? across : 1, D = one ? down : 1, g = one ? 0.012 : 0, sheet = (a, b, p, q, h, look) => m.flat(f, [at(a, p, h), at(b, p, h), at(b, q, h), at(a, q, h)], out, look);
  for (let i = 0; i < A; i++) for (let j = 0; j < D; j++) { const a = u0 + ((u1 - u0) * i) / A + g, b = u0 + ((u1 - u0) * (i + 1)) / A - g, p = (j + g) / D, q = (j + 1 - g) / D; sheet(a, b, p, q, lift, one ? frame : CELLS); if (one) sheet(a + 0.03, b - 0.03, p + 0.03 / L, q - 0.03 / L, lift + proud, CELLS); if (m.level > 2) for (const t of [1 / 3, 2 / 3]) { const u = a + (b - a) * t; sheet(u - 0.004, u + 0.004, p + 0.04 / L, q - 0.04 / L, lift + proud + 0.002, frame); } }
  for (const [t, n] of [[0, -1], [1, 1]]) m.flat(f, [at(u0, t, 0.02), at(u1, t, 0.02), at(u1, t, lift), at(u0, t, lift)], [0, n * s, 0], frame); for (const [u, n] of [[u0, -1], [u1, 1]]) m.flat(f, [at(u, 0, 0.02), at(u, 1, 0.02), at(u, 1, lift), at(u, 0, lift)], [n, 0, 0], frame);
}

// The boards and gutter under an eave that runs from u = a to b, its edge at o, y; `way` is the side it looks to.
export function eaveBoards(m, f, a, b, o, y, { deep = 0.17, inn = 0.3, look = UPVC, spout = UPVC, way = 1 } = {}) {
  const p = o - way * inn; if (m.level < 1) deep = Math.max(deep, 0.28); m.box(f, a, b, Math.min(o - way * 0.01, p), Math.max(o - way * 0.01, p), y - deep, y - 0.01, look, { under: true, back: true }); if (!spout) return;
  if (m.level > 2) gutter(m, f, a, b, o, y - 0.03, spout, way); else if (m.level > 1) m.box(f, a, b, Math.min(o, o + way * 0.11), Math.max(o, o + way * 0.11), y - 0.1, y - 0.01, spout, { under: true, back: true });
}

// A whole roof of rolled tiles over a rectangle of eaves, u0..u1 by o0..o1, its ridge at `mid`. left, right: how far in from that end the ridge begins, where the roof falls to the end too; 0 leaves that end open. `caps`: the tiles along ridge and hips.
export function hippedTiles(m, f, { u0, u1, o0, o1, eave, mid = (o0 + o1) / 2, ridge: top, left = 0, right = 0, kind = 'dark', seed = 1, caps = CREST, deep = 0.17, spout = UPVC, boards = UPVC }) {
  const a = u0 + left, b = u1 - right; for (const [o, k] of [[o1, 1], [o0, 2]]) { tileSlope(m, f, { left: (t) => a + (u0 - a) * t, right: (t) => b + (u1 - b) * t, top: [mid, top], foot: [o, eave], kind, seed: seed + k }); eaveBoards(m, f, u0, u1, o, eave, { deep, look: boards, spout, way: k > 1 ? -1 : 1 }); }
  for (const [u, way, inn] of [[u0, -1, left], [u1, 1, right]]) if (inn) { const { g, s } = outward(f, u, way), M = s * mid, p = Math.min(s * o0, s * o1), q = Math.max(s * o0, s * o1); tileSlope(m, g, { left: (t) => M + (p - M) * t, right: (t) => M + (q - M) * t, top: [-inn, top], foot: [0, eave], kind, seed: seed + 5 + way }); eaveBoards(m, g, p, q, 0, eave, { deep, look: boards, spout }); for (const o of [o0, o1]) crest(m, f, [u, o, eave + 0.03], [u - way * inn, mid, top + 0.03], caps, 0.09); }
  crest(m, f, [a, mid, top + 0.03], [b, mid, top + 0.03], caps, 0.11);
}

// The inner face of a parapet round a flat roof, run down with rain: narrow streaks from u0 to u1 between heights y0 and y1, o out. looks: their colours, over the wall's own.
export function rainStreaks(m, f, { u0, u1, o, y0, y1, seed = 1, looks = [0x7a665b, 0xa5a09d, 0x82736c, 0x9a9491, 0x6b574d, 0x938884, 0xb3aeab] }) {
  if (m.level < 2) return; const near = m.level > 2, high = y1 - y0, kinds = looks.map((h) => of('render', h));
  for (let u = u0, i = 0; u < u1; i++) { const q = chance(seed + i * 3.1), w = 0.025 + 0.11 * chance(seed + i * 1.7) ** 2, lo = y0 + high * 0.55 * chance(seed + i * 4.3) ** 2, hi = y1 - high * 0.5 * chance(seed + i * 2.3) ** 2, e = Math.min(u1, u + w); if (near || i % 3 === 0) m.flat(f, [[u + w * 0.3, o, lo], [e - w * 0.2, o, lo + 0.02], [e, o, (lo + hi) / 2], [e - w * 0.1, o, hi], [u, o, hi - 0.02]], [0, 1, 0], kinds[Math.floor(q * (kinds.length - 0.01))]); u += w * (0.8 + 1.1 * chance(seed + i * 5)); }
}

// Two slopes of slates laid one by one, their undersides and ends, and what lies along the ridge.
export function twoSlopes(m, f, { u0, u1, mid, top, front, back, slate, growth, grown, along, wide = 0.27, gauge = 0.19, seed = 1 }) {
  const DARK = of('concrete', 0x3a3936);
  for (const [i, foot] of [front, back].entries()) { slated(m, f, { left: () => u0, right: () => u1, top: [mid, top], foot, wide, gauge, slate, growth, grown, seed: seed + i * 9 });
    if (m.level > 0.5) m.flat(f, [[u0, mid, top - 0.05], [u1, mid, top - 0.05], [u1, foot[0], foot[1] - 0.05], [u0, foot[0], foot[1] - 0.05]], [0, i ? 1 : -1, -1], DARK);
    m.flat(f, [[u0, foot[0], foot[1] - 0.05], [u1, foot[0], foot[1] - 0.05], [u1, foot[0], foot[1] + 0.03], [u0, foot[0], foot[1] + 0.03]], [0, i ? -1 : 1, 0], DARK);
    for (const [u, s] of [[u0, -1], [u1, 1]]) m.flat(f, [[u, mid, top - 0.05], [u, foot[0], foot[1] - 0.05], [u, foot[0], foot[1] + 0.03], [u, mid, top + 0.03]], [s, 0, 0], DARK); }
  if (along) ridge(m, f, u0, u1, mid, top + 0.075, Math.abs((top - front[1]) / (front[0] - mid)), along, { r: 0.11, long: 0.4 });
}

const DARK = of('concrete', 0x34332f);
// The same for a house whose ridge runs along o of its own frame, from o0 (the back) to o1. west, east: [u, y] where each slope ends; edge: what its edges are made of.
export function twoSlopesAcross(m, f, { o0, o1, mid, top, west, east, slate, growth, grown, gauge, wide = 0.27, tiles, seed = 1, edge = DARK, more = {} }) {
  const r = f.across(0, 0, -1); // its u is this frame's o, its o this frame's -u
  for (const [i, [u, y]] of [west, east].entries()) { const s = i ? -1 : 1, foot = [-u, y];
    slated(m, r, { left: () => o0, right: () => o1, top: [-mid, top], foot, wide, gauge, slate, growth, grown: grown[i] ?? grown, seed: seed + i * 9, ...more });
    if (m.level > 0.5) m.flat(r, [[o0, -mid, top - 0.05], [o1, -mid, top - 0.05], [o1, foot[0], y - 0.05], [o0, foot[0], y - 0.05]], [0, -s, -1], DARK);
    m.flat(r, [[o0, foot[0], y - 0.05], [o1, foot[0], y - 0.05], [o1, foot[0], y + 0.03], [o0, foot[0], y + 0.03]], [0, s, 0], DARK);
    for (const [o, w] of [[o0, -1], [o1, 1]]) m.flat(r, [[o, -mid, top - 0.05], [o, foot[0], y - 0.05], [o, foot[0], y + 0.03], [o, -mid, top + 0.03]], [w, 0, 0], edge); }
  if (tiles) ridge(m, r, o0, o1, -mid, top + 0.075, (top - west[1]) / (mid - west[0]), tiles.look ?? tiles, { r: 0.11, long: tiles.long ?? 0.4 });
}

// A board, a strip of lead or a bed of mortar up a gable's two edges: from `under` below the slates to `over` above them, o0 to o1. ends: [[u, y], [mid, top], [u, y]].
export function vergeStrip(m, f, ends, o0, o1, under, over, look) {
  for (let i = 1; i < 3; i++) { const [a, p] = ends[i - 1], [b, q] = ends[i], s = i > 1 ? 1 : -1;
    for (const [o, w] of [[o1, 1], [o0, -1]]) m.flat(f, [[a, o, p - under], [b, o, q - under], [b, o, q + over], [a, o, p + over]], [0, w, 0], look); for (const [h, w] of [[over, 1], [-under, -1]]) m.flat(f, [[a, o0, p + h], [b, o0, q + h], [b, o1, q + h], [a, o1, p + h]], [0.5 * s * w, 0, w], look); }
}

const BLACK_SIMPLESLOPE = gloss(0x1c1d1f, 'black');
const FAR_TILES = of('pantile', 0xc2593a);
const slate = [0x62676a, 0x585d61, 0x6c7172, 0x5f6363, 0x54595c];
const tiles = [0xc65a38, 0xcf6540, 0xbb5032, 0xd26c48].map(lin);
// One slope of a roof between u0 and u1, from its ridge down to its eave; clay lays red tiles in place of slates.
export function simpleSlope(m, f, u0, u1, [mid, top], [o, y], { clay = false, seed = 1 } = {}) {
  const s = Math.sign(o - mid), fall = (top - y) / Math.abs(o - mid), fine = m.level > 1, near = m.level > 2; if (clay) rolltiles(m, f, { u0, u1, mid, ridge: top, o, y, wide: 0.3, rolls: 1, high: 0.036, tones: tiles, far: FAR_TILES, seed }); else slated(m, f, { left: () => u0, right: () => u1, top: [mid, top - 0.03], foot: [o, y - 0.03], grown: () => 0.02, slate, growth: [0x74746a, 0x6c7068], wide: 0.3, gauge: 0.22, thick: 0.013, seed });
  if (m.level > 0.5) { m.flat(f, [[u0, mid, top - 0.05], [u1, mid, top - 0.05], [u1, o, y - 0.05], [u0, o, y - 0.05]], [0, -s * fall, -1], BLACK_SIMPLESLOPE); m.box(f, u0, u1, Math.min(o, o - s * 0.03), Math.max(o, o - s * 0.03), y - 0.2, y - 0.03, BLACK_SIMPLESLOPE, { under: true, back: true }); } // the black board under the eave
  if (near) gutter(m, f, u0, u1, o, y - 0.05, BLACK_SIMPLESLOPE, s); else if (fine) m.box(f, u0, u1, Math.min(o, o + s * 0.11), Math.max(o, o + s * 0.11), y - 0.12, y - 0.03, BLACK_SIMPLESLOPE, { under: true, back: true });
}

// The thin white mortar and black strip up a gable's edge; g: the gable's own frame, pts: its roofline in that frame.
export const mortarVerge = (m, g, pts, deep = 0.07, out = 0.06, look = BLACK_SIMPLESLOPE) => { if (m.level > 0.5) for (let i = 1; i < pts.length; i++) { const [a, b] = [pts[i - 1], pts[i]]; m.flat(g, [[a[0], out, a[1]], [b[0], out, b[1]], [b[0], out, b[1] - deep], [a[0], out, a[1] - deep]], [0, 1, 0], look); if (m.level > 1) m.flat(g, [[a[0], 0, a[1] - deep], [b[0], 0, b[1] - deep], [b[0], out, b[1] - deep], [a[0], out, a[1] - deep]], [0, 0, -1], look); } };

const PANEL = { ...gloss(0x11182a, 'navy'), door: 25 };
// Two sheets of a sun-warmed water heater on a slope, in black frames.
export function sunPanels(m, f, u0, u1, [mid, top], [o, y], a, b) {
  const L = Math.hypot(o - mid, top - y), d = [(o - mid) / L, (y - top) / L], n = [-d[1] * Math.sign(o - mid), Math.abs(d[0])], P = (u, e, h) => [u, o - d[0] * e + n[0] * h, y - d[1] * e + n[1] * h], out = [0, n[0], n[1]], half = (u1 - u0) / 2; for (const k of [0, 1]) { const p = u0 + half * k + 0.01, q = p + half - 0.02;
    const box = (u, v, e, g, h, look) => { m.flat(f, [P(u, e, h), P(v, e, h), P(v, g, h), P(u, g, h)], out, look); if (m.level > 0.5) { m.flat(f, [P(u, e, 0), P(v, e, 0), P(v, e, h), P(u, e, h)], [0, d[0], d[1]], BLACK_SIMPLESLOPE); for (const [w, s] of [[u, -1], [v, 1]]) m.flat(f, [P(w, e, 0), P(w, g, 0), P(w, g, h), P(w, e, h)], [s, 0, 0], BLACK_SIMPLESLOPE); } }; box(p, q, a, b, 0.1, BLACK_SIMPLESLOPE); if (m.level > 0.5) m.flat(f, [P(p + 0.05, a + 0.05, 0.103), P(q - 0.05, a + 0.05, 0.103), P(q - 0.05, b - 0.05, 0.103), P(p + 0.05, b - 0.05, 0.103)], out, PANEL); }
}

// A flat black vent among the slates at u, o.
export const slateVent = (m, f, u, o, y, fall) => { if (m.level > 1) block(m, f, u - 0.2, u + 0.2, o - 0.13, o + 0.13, y - 0.04, y + 0.035, BLACK_SIMPLESLOPE, { back: true, c: 0.015 }); };

const CLAY = of('render', 0xb85538);
// A clay finial at the end of a ridge.
export const ridgeFinial = (m, f, u, o, y) => { if (m.level < 1) return; const [x, z] = xz(f, u, o); m.mesh.lathe({ x, z, sides: m.level > 2 ? 12 : 6, rings: [[0.07, y], [0.045, y + 0.08], [0.045, y + 0.24], [0.075, y + 0.27], [0.06, y + 0.32], [0.035, y + 0.35], [0.05, y + 0.39], [0.001, y + 0.44]], ...CLAY }); };

// A slope of slates whose sides are said by height, y => u, as hips and valleys are measured.
export const slopeByHeight = (m, f, { top, foot, left, right, ...more }) => { const run = Math.hypot(foot[0] - top[0], foot[1] - top[1]), y = (v) => top[1] + ((foot[1] - top[1]) * v) / run, say = (s) => (typeof s === 'function' ? (v) => s(y(v)) : () => s); slated(m, f, { top, foot, left: say(left), right: say(right), ...more }); };

const wave = (x, z) => 0.5 + 0.5 * Math.sin(x * 1.9 + z * 0.7) * Math.sin(z * 2.3 - x * 1.1);
// Interlocking brown tiles, going orange with lichen near the ridge: each square coloured at its corners. left, right: the slope's sides a share t of the way down.
export function interlockingTiles(m, f, { left, right, top: [o0, y0], foot: [o1, y1] }) {
  const brown = lin(0x5d554b), rust = lin(0x86683f), n = m.level > 1 ? 8 : 1, long = Math.hypot(o1 - o0, y1 - y0), out = [0, (y0 - y1) / (o1 - o0), 1], look = { ...of('slate', 0x5d554b), color: ([x, y, z]) => { const k = Math.min(1, Math.exp(-(((y0 - y) / (y0 - y1)) * long) / 0.5) * (0.2 + 0.55 * wave(x, z)) + 0.08 * wave(z, x)); return brown.map((v, i) => v + (rust[i] - v) * k); } };
  for (let i = 0; i < n; i++) { const t = i / n, s = (i + 1) / n, at = (v) => [o0 + (o1 - o0) * v, y0 + (y1 - y0) * v], k = m.level > 1 ? Math.max(1, Math.ceil((right(s) - left(s)) / 0.7)) : 1; for (let j = 0; j < k; j++) { const u = (v, q) => left(v) + (right(v) - left(v)) * (q / k), P = (v, q) => [u(v, q), ...at(v)]; m.flat(f, [P(t, j), P(t, j + 1), P(s, j + 1), P(s, j)], out, n > 1 ? look : { ...look, color: brown }); } }
}

// The edges of slates in courses on a slope from (o0, y0) down to (o1, y1), close to: n metres to a course.
export const slateLines = (m, f, a, b, o0, y0, o1, y1, look, dark, n = 0.21) => { const run = Math.hypot(o1 - o0, y1 - y0), k = Math.floor(run / n), s = Math.sign(o1 - o0), fall = (y0 - y1) / Math.abs(o1 - o0); for (let i = 1; i < k; i++) { const t = i / k, o = o0 + (o1 - o0) * t, y = y0 + (y1 - y0) * t, d = ((o1 - o0) / k) * 0.96; m.flat(f, [[a, o, y + 0.006], [b, o, y + 0.006], [b, o - d, y + Math.abs(d) * fall + 0.001], [a, o - d, y + Math.abs(d) * fall + 0.001]], [0, s * fall, 1], { ...look, whole: true }); m.flat(f, [[a, o, y - 0.006], [b, o, y - 0.006], [b, o, y + 0.006], [a, o, y + 0.006]], [0, s, 0], dark); } };

const MORTAR = of('concrete', 0x8b8880);
const SOFFIT_HIPPEDROOF = of('concrete', 0x5a5751);
const box = edged(0.01);
const pick = ([x, , z]) => [x, z];
// The four walls of a plain block from (u0, o0) to (u1, o1), o0 its front, as frames of their own: s along each from its left end as seen from outside, 0 where u or o is 0.
const four = (f, u0, u1, o0, o1) => ({ front: [new Frame(...pick(f.at(0, o0, 0)), ...f.t), u0, u1], right: [f.across(u1, 0, 1), -o0, -o1], back: [f.back(0, o1), -u1, -u0], left: [f.across(u0, 0, -1), o1, o0] });
// A hipped roof over a plain block from (u0, o0) to (u1, o1). R: its ridge from one end to the other as [u, o]; hips: what lies along the hips and the ridge, or (side, 0 left or 1 right) => look or null, side 'ridge' too, where one is a valley or runs into another roof; sides: those to be drawn, each with the eave it may have of its own. notch: [[u0, u1], ...] where the front's overhang is left out, for dormers that rise flush out of the wall. soffit: the look under the eaves; bed: a dark look laid close under the slates, for a roof seen from so near that the sky would show between them.
export function hippedRoof(m, f, { u0, u1, o0, o1, R, top, eave, over = 0.16, slate, growth, grown, wide = 0.34, gauge = 0.24, seed = 1, sides = ['front', 'right', 'back', 'left'], fascia, soffit = SOFFIT_HIPPEDROOF, bed, hips = MORTAR, notch }) {
  const F = four(f, u0, u1, o0, o1), S = { front: ([u, o]) => [u, o - o0], right: ([u, o]) => [-o, u - u1], back: ([u, o]) => [-u, o1 - o], left: ([u, o]) => [o, u0 - u] }, some = m.level > 0.5, edge = typeof hips === 'function' ? hips : () => hips, crown = edge('ridge', 0);
  sides.forEach((name, i) => {
    const [g, a, b] = F[name], P = R.map(S[name]).sort((p, q) => p[0] - q[0]), d = Math.max(...P.map((p) => p[1])), Q = P.filter((p) => p[1] > d - 1e-3), fall = (top - eave) / -d, y = eave - over * fall, run = Math.hypot(over - d, top - y), L = [Q[0][0], a - over], Z = [Q.at(-1)[0], b + over];
    const ends = [(v) => L[0] + ((L[1] - L[0]) * v) / run, (v) => Z[0] + ((Z[1] - Z[0]) * v) / run], skin = { slate, growth, grown: grown ?? lichen({ ridge: 0.2, all: 0.1 }), wide, gauge, seed: seed + i * 7 };
    let parts = [[a - over, b + over]];
    if (notch && name === 'front') {
      const part = (run * -d) / (over - d), rest = run - part, cuts = [...notch].sort((p, q) => p[0] - q[0]); parts = [...cuts, [b + over]].map((c, k) => [k ? cuts[k - 1][1] : a - over, c[0]]);
      slated(m, g, { left: ends[0], right: ends[1], top: [d, top], foot: [0, eave], ...skin });
      parts.forEach(([p, q], k) => slated(m, g, { left: k ? () => p : (v) => ends[0](part + v), right: k < parts.length - 1 ? () => q : (v) => ends[1](part + v), top: [0, eave], foot: [over, y], ...skin, gauge: rest, grown: (u, v) => skin.grown(u, part + v) }));
    } else slated(m, g, { left: (v) => L[0] + ((L[1] - L[0]) * v) / run, right: (v) => Z[0] + ((Z[1] - Z[0]) * v) / run, top: [d, top], foot: [over, y], ...skin });
    if (bed && m.level > 1) { const e = notch && name === 'front' ? 0 : over, h = (v) => top + ((v - d) / -d) * (eave - top) - 0.03; m.flat(g, [[a - e, e, h(e)], [b + e, e, h(e)], ...(Z[0] - L[0] > 0.01 ? [[Z[0], d, h(d)]] : []), [L[0], d, h(d)]], [0, 1, 1], bed); }
    if (some) for (const [p, q] of parts) { m.flat(g, [[p, over, y - 0.04], [q, over, y - 0.04], [Math.min(q, b), 0, eave - 0.05], [Math.max(p, a), 0, eave - 0.05]], [0, 0, -1], soffit); if (fascia) box(m, g, p + 0.01, q - 0.01, over - 0.06, over - 0.02, y - 0.15, y + 0.01, fascia); if (fascia && m.level > 2) gutter(m, g, p, q, over - 0.02, y + 0.0, fascia); }
    if (m.level > 1) [[Q[0][0], a - over], [Q.at(-1)[0], b + over]].forEach(([p, q], k) => { const look = edge(name, k); if (look) m.mesh.bar(g.at(p, d, top + 0.025), g.at(q, over, y + 0.035), 0.055, look, m.level > 2 ? 6 : 4); });
  });
  if (m.level > 1 && crown) { const [p, q] = R, l = Math.hypot(q[0] - p[0], q[1] - p[1]), n = Math.max(1, Math.round(l / 0.45)), gap = Math.min(0.004, 0.012 / l); for (let i = 0; i < n; i++) { const at = (t) => f.at(p[0] + (q[0] - p[0]) * t, p[1] + (q[1] - p[1]) * t, top + 0.03 + 0.008 * chance(i + seed)); m.mesh.bar(at(i / n + gap), at((i + 1) / n - gap), 0.085, { ...crown, color: crown.color.map((v) => v * (0.88 + 0.2 * chance(i * 3 + seed))) }, m.level > 2 ? 9 : 5); } }
}

const RIDGE = paint(0x7f7768);
const along = (p, q, t) => [p[0] + (q[0] - p[0]) * t, p[1] + (q[1] - p[1]) * t];
// A pitched roof over a plan of four corners that need not be square: the eave from a to b on one side, d to c on the other. At each end the gable is cut off
// at `clip` by a hip that starts `back` metres along the ridge.
export function pitchedRoof(m, [a, b, c, d], { eave, ridge, clip = [ridge, ridge], back = 1.5, cover, over = 0.16 }) {
  const f = new Frame(0, 0, 1, 0), P = (p, y) => [p[0], p[1], y + 0.09], tops = [along(a, d, 0.5), along(b, c, 0.5)], long = Math.hypot(tops[1][0] - tops[0][0], tops[1][1] - tops[0][1]);
  const wide = Math.hypot(d[0] - a[0], d[1] - a[1]) / 2, out = over / wide, fall = (ridge - eave) * out, cut = clip.map((y) => (y - eave) / (ridge - eave)), peak = [0, 1].map((i) => along(tops[i], tops[1 - i], cut[i] < 1 ? back / long : -0.1 / long));
  for (const [p, q] of [[a, b], [d, c]]) {
    const edge = [p, q].map((v, i) => along(v, tops[i], -out)), high = [p, q].map((v, i) => along(v, tops[i], cut[i]));
    m.flat(f, [P(edge[0], eave - fall), P(edge[1], eave - fall), P(high[1], clip[1]), P(peak[1], ridge), P(peak[0], ridge), P(high[0], clip[0])], [0, 0, 1], cover);
  }
  [[a, d], [b, c]].forEach(([p, q], i) => { if (cut[i] < 1) m.flat(f, [P(along(p, tops[i], cut[i]), clip[i]), P(along(q, tops[i], cut[i]), clip[i]), P(peak[i], ridge)], [0, 0, 1], cover); });
  if (m.level > 1) m.mesh.bar([peak[0][0], ridge + 0.1, peak[0][1]], [peak[1][0], ridge + 0.1, peak[1][1]], 0.1, RIDGE, 6);
}

const VERGES = [0x6d7782, 0x626c77, 0x78828c, 0x59636e].map((h) => of('concrete', h));
// Slates hung flat on a gable under the verge, one here and there longer (P1081, P143): from (a, ya) up or down to (b, yb), `wide` along and `deep` down.
export function vergeSlates(m, g, [a, ya], [b, yb], seed, { looks = VERGES, wide = 0.33, deep = 0.235 } = {}) {
  const l = Math.hypot(b - a, yb - ya), n = m.level > 2 ? Math.round(l / wide) : m.level > 1 ? Math.max(1, Math.round(l / 1.2)) : 1, at = (t, d, o) => [a + (b - a) * t, o, ya + (yb - ya) * t - d];
  for (let i = 0; i < n; i++) { const s = i / n + (m.level > 2 ? 0.006 / l : 0), e = (i + 1) / n, d = m.level > 2 ? (chance(i * 3.3 + seed) < 0.24 ? deep + 0.115 : deep) : deep + 0.005, o = 0.035 + 0.006 * chance(i + seed), look = looks[Math.floor(chance(i * 7.1 + seed) * 4)];
    m.flat(g, [at(s, -0.01, o), at(e, -0.01, o), at(e, d, o), at(s, d, o)], [0, 1, 0], look); if (m.level > 1) { m.flat(g, [at(s, d, o), at(e, d, o), at(e, d, 0), at(s, d, 0)], [0, 0, -1], look); for (const t of [s, e]) m.flat(g, [at(t, -0.01, o), at(t, d, o), at(t, d, 0), at(t, -0.01, 0)], [t === s ? -1 : 1, 0, 0], look); } }
}

const BLUE = gloss(0xa6c9da);
// A roof of one slope between s0 and s1 falling from [d0, y0] to [d1, y1] as one goes back, with its boards under and round it.
export function leanRoof(m, f, s0, s1, [d0, y0], [d1, y1], cover, board = BLUE) {
  const fall = (y0 - y1) / (d1 - d0), q = (s, t, h) => [s, -(d0 + (d1 - d0) * t), y0 + (y1 - y0) * t + h], S = { ...cover, stain: undefined, color: cover.stain ? cover.stain(f.at(s0, -d0, 0)) : cover.color };
  m.flat(f, [q(s0, 0, 0.05), q(s1, 0, 0.05), q(s1, 1, 0.05), q(s0, 1, 0.05)], [0, -fall, 1], S); m.flat(f, [q(s0, 0, -0.05), q(s1, 0, -0.05), q(s1, 1, -0.05), q(s0, 1, -0.05)], [0, fall, -1], board);
  m.flat(f, [q(s0, 1, -0.06), q(s1, 1, -0.06), q(s1, 1, 0.05), q(s0, 1, 0.05)], [0, -1, 0], board); for (const [s, w] of [[s0, -1], [s1, 1]]) m.flat(f, [q(s, 0, -0.06), q(s, 1, -0.06), q(s, 1, 0.05), q(s, 0, 0.05)], [w, 0, 0], board);
}

const DARK_ROOFVENTS = of('concrete', 0x2b2420);
// Square black vents [s, d] on a roof whose ridge stands at `mid`, R high, and falls k a metre.
export function roofVents(m, f, list, { mid, R, k }) { for (const [s, d] of list) { const y = R - k * Math.abs(d - mid), g = Math.sign(d - mid) * k; for (const [h, r, look] of [[0.08, 0.13, DARK_ROOFVENTS], [0.1, 0.1, DARK_ROOFVENTS]]) m.flat(f, [[s - r, -(d - r), y + g * r + h], [s + r, -(d - r), y + g * r + h], [s + r, -(d + r), y - g * r + h], [s - r, -(d + r), y - g * r + h]], [0, -g, 1], look); } }

const TINTED = gloss(0x1d2733, 'black', 26);
// The glass roof of a garden room, hipped all round up to a short ridge (P1535): dark tinted glass between white bars, an opening light in the slope toward +o, finials and a little cresting along the ridge.
// u0..u1, o0..o1: its eaves, at y; top: the ridge's height; ridge: [from, to] along u; bars: more bars, at these u, in the two long slopes; vent, crested: false for none.
export function glassHips(m, f, { u0, u1, o0, o1, y, top, ridge: [r0, r1], bars = [], glass = TINTED, look = UPVC, vent = true, crested = true }) {
  const mid = (o0 + o1) / 2, P = [[u0, o1, y], [u1, o1, y], [u1, o0, y], [u0, o0, y]], R0 = [r0, mid, top], R1 = [r1, mid, top], near = m.level > 2;
  m.flat(f, [P[0], P[1], R1, R0], [0, 1, 1], glass); m.flat(f, [P[1], P[2], R1], [1, 0, 1], glass); m.flat(f, [P[2], P[3], R0, R1], [0, -1, 1], glass); m.flat(f, [P[3], P[0], R0], [-1, 0, 1], glass); if (m.level < 2) return;
  const bar = (p, q, r = 0.032) => m.mesh.bar(f.at(p[0], p[1], p[2] + 0.02), f.at(q[0], q[1], q[2] + 0.02), r, look, near ? 8 : 5), up = (k) => y + (top - y) * k; for (const [p, q] of [[P[0], R0], [P[1], R1], [P[2], R1], [P[3], R0]]) bar(p, q, 0.045); bar(R0, R1, 0.055);
  for (const u of [...bars, r0, r1]) { const k = u < r0 ? (u - u0) / (r0 - u0) : u > r1 ? (u1 - u) / (u1 - r1) : 1; for (const o of [o0, o1]) bar([u, o, y], [u, o + (mid - o) * k, up(k)]); } for (const t of [0.25, 0.5, 0.75]) { const o = o0 + (o1 - o0) * t, k = 2 * Math.min(t, 1 - t); bar([u0, o, y], [u0 + (r0 - u0) * k, o, up(k)]); bar([u1, o, y], [u1 + (r1 - u1) * k, o, up(k)]); }
  if (vent) { const V = (u, k) => [u, o1 + (mid - o1) * k, up(k) + 0.05], [a, b] = [r0 + 0.08, r1 - 0.08], c = [V(a, 0.42), V(b, 0.42), V(b, 0.86), V(a, 0.86)]; m.flat(f, c, [0, 1, 1], glass); c.forEach((p, i) => bar(p, c[(i + 1) % 4], 0.03)); }
  if (!crested) return; for (const u of [r0, r1]) { const [x, , z] = f.at(u, mid, 0); m.mesh.lathe({ x, z, sides: near ? 12 : 6, rings: [[0.055, top], [0.05, top + 0.12], [0.02, top + 0.15], [0.045, top + 0.22], [0.03, top + 0.28], [0.001, top + 0.44]], ...look }); }
  if (near) for (let i = 1; i < 8; i++) { const u = r0 + ((r1 - r0) * i) / 8, t = i === 4 ? 0.2 : 0.11; m.mesh.bar(f.at(u, mid, top + 0.03), f.at(u, mid, top + t), 0.018, look, 6); m.mesh.bar(f.at(u - 0.045, mid, top + t * 0.75), f.at(u + 0.045, mid, top + t * 0.75), 0.014, look, 6); }
}

// A skylight's kerb and glass on the slope, and its ribbed metal cover propped up off it, hinged at the top. The slope runs from its eave at o, y to its ridge at `mid`, `ridge`; a, b: from and to, up it from the eave; lift: how far its foot is propped
export function proppedLight(m, f, { mid, ridge: top, o, y }, u0, u1, a, b, lift = 0.15, lid = gloss(0xa3adb2, 'grey', 120), kerb = gloss(0x9aa0a3, 'grey', 150)) {
  if (m.level < 2) return;
  const s = Math.sign(o - mid), l = Math.hypot(o - mid, top - y), d = [(mid - o) / l, (top - y) / l], n = [d[1] * s, Math.abs(d[0])], P = (u, t, h) => [u, o + d[0] * t + n[0] * h, y + d[1] * t + n[1] * h], up = [0, n[0], n[1]];
  const slab = (p, q, t0, t1, h0, h1, k, look, rise = 0) => { const H = (t) => (rise * (t1 - t)) / (t1 - t0), c = (u, t, h) => P(u, t, h + H(t)); m.flat(f, [c(p, t0, h1), c(q, t0, h1), c(q, t1, h1), c(p, t1, h1)], up, look); if (k) m.flat(f, [c(p, t0, h0), c(q, t0, h0), c(q, t1, h0), c(p, t1, h0)], up.map((v) => -v), look); for (const u of [p, q]) m.flat(f, [c(u, t0, h0), c(u, t1, h0), c(u, t1, h1), c(u, t0, h1)], [u === p ? -1 : 1, 0, 0], look); m.flat(f, [c(p, t0, h0), c(q, t0, h0), c(q, t0, h1), c(p, t0, h1)], [0, -d[0], -d[1]], look); };
  slab(u0, u1, a, b, 0, 0.08, false, kerb); slab(u0 + 0.05, u1 - 0.05, a + 0.05, b - 0.05, 0.06, 0.085, false, gloss(0x39434a, 'black', 60));
  slab(u0 - 0.03, u1 + 0.03, a - 0.06, b + 0.02, 0.09, 0.105, true, lid, lift); if (m.level > 2) for (let i = 0; i <= 4; i++) { const u = u0 - 0.02 + ((u1 - u0 + 0.02) * i) / 4; slab(u, u + 0.02, a - 0.06, b + 0.02, 0.105, 0.125, false, lid, lift); }
}

// A low rib of cement up a slope, over the wall between two houses of a row (Church Street, P24): from its foot [o, y] to its head [o, y], `wide` across and standing `up` over the slates.
export function slopeRib(m, f, u, [o0, y0], [o1, y1], { wide = 0.26, up = 0.13, look = of('render', 0xd9d6cc) } = {}) {
  const a = u - wide / 2, b = u + wide / 2, s = Math.sign(o0 - o1), k = (y1 - y0) / Math.abs(o1 - o0), P = (u, t, h) => [u, o0 + (o1 - o0) * t, y0 + (y1 - y0) * t + h];
  m.flat(f, [P(a, 0, up), P(b, 0, up), P(b, 1, up), P(a, 1, up)], [0, s * k, 1], look); if (m.level < 1) return; for (const [v, w] of [[a, -1], [b, 1]]) m.flat(f, [P(v, 0, -0.03), P(v, 1, -0.03), P(v, 1, up), P(v, 0, up)], [w, 0, 0], look); m.flat(f, [P(a, 0, -0.06), P(b, 0, -0.06), P(b, 0, up), P(a, 0, up)], [0, s, 0], look);
}

const MORTARED = of('concrete', 0xb5b0a4);
// The bed of cement along the sloping edge of a slate roof, or where two roofs meet: `line` [[o, y], ...] down the slates at u, `w` wide; side: -1 or 1 where it also shows from the gable on that side.
export function vergeBed(m, f, u, line, { w = 0.1, look = MORTARED, side = 0 } = {}) {
  if (m.level < 1) return; for (let i = 1; i < line.length; i++) { const [o, y] = line[i - 1], [p, z] = line[i], lean = Math.sign(p - o) * (y > z ? 0.5 : -0.5), a = u - w / 2, b = u + w / 2; m.flat(f, [[a, o, y + 0.055], [b, o, y + 0.055], [b, p, z + 0.055], [a, p, z + 0.055]], [0, lean, 1], look); if (side) { const e = side < 0 ? a : b; m.flat(f, [[e, o, y - 0.14], [e, p, z - 0.14], [e, p, z + 0.055], [e, o, y + 0.055]], [side, 0, 0], look); } }
}

// A turned finial on the point of a gable: a stem, a collar and a ball on a spike (P702, P1678).
export const ballFinial = (m, f, u, o, y, look = BLACK, k = 1) => { if (m.level < 2) return; const [x, , z] = f.at(u, o, 0), at = ([r, h]) => [r * k, y + h * k]; m.mesh.lathe({ x, z, sides: m.level > 2 ? 10 : 5, rings: [[0.045, -0.05], [0.045, 0.06], [0.07, 0.08], [0.07, 0.1], [0.03, 0.12], [0.03, 0.18], [0.055, 0.2], [0.062, 0.235], [0.045, 0.27], [0.015, 0.29], [0.001, 0.34]].map(at), ...look }); };

// A glass roof leaning on a wall, in long panes between painted bars: top and foot its [o, y]. glass: pale, as it looks with the sky in it.
export function glassLean(m, f, { u0, u1, top, foot, pane = 0.6, look, glass = GLAZED }) {
  const n = Math.max(1, Math.round((u1 - u0) / pane)), d = Math.hypot(foot[0] - top[0], foot[1] - top[1]), up = [0, (top[1] - foot[1]) / d, Math.abs(foot[0] - top[0]) / d]; for (const s of [1, -1]) m.flat(f, [[u0, ...top], [u1, ...top], [u1, ...foot], [u0, ...foot]], up.map((v) => v * s), glass);
  if (m.level < 2) return; for (let i = 0; i <= n; i++) { const u = u0 + ((u1 - u0) * i) / n; m.mesh.bar(f.at(u, top[0], top[1] + 0.02), f.at(u, foot[0], foot[1] + 0.02), 0.022, look, 4); } m.box(f, u0 - 0.03, u1 + 0.03, foot[0] - 0.05, foot[0] + 0.04, foot[1] - 0.1, foot[1] + 0.02, look, { under: true, back: true });
}

const OLD_GLASS = [0x5f5c55, 0x4c4a44, 0x77756d, 0x57514a, 0x45443f, 0x6c6a62];
// The same, old and much mended, as on a lean-to greenhouse (Lower Town Farm, P1645): between the bars short panes lapped like slates, no two of one tone, green at their laps. pane: from bar to bar; lap: how long each pane is; tones: the glass.
export function patchedGlass(m, f, { u0, u1, top, foot, pane = 0.4, lap = 0.4, tones = OLD_GLASS, look, seed = 1 }) {
  if (m.level < 2) { glassLean(m, f, { u0, u1, top, foot, pane, look, glass: gloss(tones[0], 'varnish') }); return; }
  const near = m.level > 2, n = Math.max(1, Math.round((u1 - u0) / pane)), d = Math.hypot(foot[0] - top[0], foot[1] - top[1]), way = [(foot[0] - top[0]) / d, (foot[1] - top[1]) / d], up = [0, -way[1] * Math.sign(way[0] || 1), Math.abs(way[0])], k = near ? Math.max(1, Math.round(d / lap)) : 1, glass = tones.map((h) => gloss(h, 'varnish')), at = (u, v, h) => [u, top[0] + way[0] * v + up[1] * h, top[1] + way[1] * v + up[2] * h], MOSS = of('render', 0x5f6446);
  m.flat(f, [at(u0, 0, -0.03), at(u1, 0, -0.03), at(u1, d, -0.03), at(u0, d, -0.03)], up.map((v) => -v), glass[1]);
  for (let i = 0; i < n; i++) for (let j = 0; j < k; j++) { const c = seed + i * 7.3 + j * 3.1, a = u0 + ((u1 - u0) * i) / n, b = u0 + ((u1 - u0) * (i + 1)) / n, p = (d * j) / k, q = Math.min(d, (d * (j + 1)) / k + 0.02); m.flat(f, [at(a, p, 0), at(b, p, 0), at(b, q, 0.009), at(a, q, 0.009)], up, glass[Math.floor(chance(c) * glass.length)]); if (near && j < k - 1) m.flat(f, [at(a, q - 0.016, 0.0105), at(b, q - 0.016, 0.0105), at(b, q, 0.0105), at(a, q, 0.0105)], up, MOSS); }
  for (let i = 0; i <= n; i++) { const u = u0 + ((u1 - u0) * i) / n; m.mesh.bar(f.at(...at(u, 0, 0.02)), f.at(...at(u, d, 0.02)), near ? 0.02 : 0.026, look, 4); }
}

// A slope of old corrugated sheets, no two of one shade, each row lapping the one below (the long shed by St Martin's phone box, P1709). rows: [o, y] places from the top to the foot, a row between each two; wide: a sheet's width; slips: { 'row,sheet': [how far it has slid down, how far its foot has swung along, its own colour if it has one] };
// more: as in `corrugated` (pitch 0.146 and deep 0.05 are the big waves of asbestos). From further off a flat sheet each, then one slope.
export function oldSheets(m, f, { u0, u1, rows, wide = 1.0, tones, slips = {}, seed = 1, lap = 0.09 }, more = {}) {
  const looks = tones.map((h) => of('sheet', h)); if (m.level < 2) { for (let i = 1; i < rows.length; i++) corrugated(m, f, { u0, u1, o0: rows[i - 1][0], y0: rows[i - 1][1], o1: rows[i][0], y1: rows[i][1] }, looks[0], more); return; }
  const n = Math.max(1, Math.round((u1 - u0) / wide)), w = (u1 - u0) / n, last = rows.length - 2;
  for (let i = last; i >= 0; i--) for (let k = 0; k < n; k++) {
    const [[a, p], [b, q]] = [rows[i], rows[i + 1]], l = Math.hypot(b - a, q - p), [down = 0, swing = 0, hex] = slips[`${i},${k}`] ?? [], e = (i < last ? lap : 0) + down, up = (last - i) * 0.014 + (down ? 0.03 : 0), go = (t) => [a + ((b - a) * t) / l, p + ((q - p) * t) / l + up], [o0, y0] = go(down), [o1, y1] = go(l + e), c = seed + i * 31.7 + k * 7.3;
    const g = swing ? { t: f.t, n: f.n, at: (u, o, y) => f.at(u + (swing * (o - o0)) / (o1 - o0), o, y) } : f; corrugated(m, g, { u0: u0 + k * w, u1: u0 + (k + 1) * w + (k < n - 1 ? 0.05 : 0), o0, y0, o1, y1 }, hex === undefined ? looks[Math.floor(chance(c) * looks.length)] : of('sheet', hex), { vary: 0.12, ...more, seed: c });
  }
}

// A hipped roof of old corrugated sheets, no two of one shade, the sheets cut slantwise along the hips (the iron shed on St Mary's Quay, P1118, P109): the same numbers as `hippedRoof`, with `sides` for an end that is a gable.
// tones: the sheets (hex); rows: how many lengths lap down the slope; wide: a sheet's width; patches: { side: { 'row,sheet': hex } } for sheets of another colour; hips: the capping. One flat slope from further off.
export function hippedSheets(m, f, { u0, u1, o0, o1, R, top, eave, over = 0.15, tones, rows = 2, wide = 0.9, pitch = 0.15, deep = 0.035, patches = {}, hips = of('sheet', 0x6f6258), edge = of('sheet', 0x5a4a40), sides = ['front', 'right', 'back', 'left'], seed = 1 }) {
  const F = four(f, u0, u1, o0, o1), S = { front: ([u, o]) => [u, o - o0], right: ([u, o]) => [-o, u - u1], back: ([u, o]) => [-u, o1 - o], left: ([u, o]) => [o, u0 - u] }, looks = tones.map((h) => of('sheet', h)), near = m.level > 2;
  sides.forEach((name, i) => {
    const [g, a, b] = F[name], P = R.map(S[name]).sort((p, q) => p[0] - q[0]), d = Math.max(...P.map((p) => p[1])), Q = P.filter((p) => p[1] > d - 1e-3), fall = (top - eave) / -d, gable = (u, e) => Math.abs(u - e) < 0.01, A = [Q[0][0], gable(Q[0][0], a) ? a : a - over], B = [Q.at(-1)[0], gable(Q.at(-1)[0], b) ? b : b + over], h = (o) => top - fall * (o - d), L = over - d, left = (t) => A[0] + (A[1] - A[0]) * t, right = (t) => B[0] + (B[1] - B[0]) * t, at = (t) => d + L * t;
    const cut = (u) => Math.min(1, Math.max(0, u < A[0] ? (A[0] - u) / (A[0] - A[1]) : u > B[0] ? (u - B[0]) / (B[1] - B[0]) : 0)); // how far down the slope the hip crosses this u
    m.flat(g, [[left(0), d, top - 0.03], ...(B[0] - A[0] > 0.01 ? [[right(0), d, top - 0.03]] : []), [B[1], over, h(over) - 0.03], [A[1], over, h(over) - 0.03]], [0, 0, -1], edge);
    if (m.level < 2) m.flat(g, [[left(0), d, top], ...(B[0] - A[0] > 0.01 ? [[right(0), d, top]] : []), [B[1], over, h(over)], [A[1], over, h(over)]], [0, fall, 1], looks[0]);
    else for (let r = 0; r < rows; r++) {
      const t0 = Math.max(0, r / rows - (r ? 0.02 : 0)), t1 = (r + 1) / rows, up = (rows - 1 - r) * -0.012, n = Math.max(1, Math.round((B[1] - A[1]) / wide)), w = (B[1] - A[1]) / n;
      for (let k = 0; k < n; k++) {
        const c = seed + i * 51.3 + r * 31.7 + k * 7.3, hex = patches[name]?.[`${r},${k}`], look = hex === undefined ? looks[Math.floor(chance(c) * looks.length)] : of('sheet', hex), from = A[1] + k * w, waves = near ? Math.max(1, Math.round(w / pitch)) : 1, steps = near ? 4 : 1, N = waves * steps;
        for (let q = 0; q < N; q++) {
          const p = from + (w * q) / N, e = from + (w * (q + 1)) / N, [tp, te] = [p, e].map((u) => Math.max(t0, cut(u))); if (Math.min(tp, te) >= t1 - 1e-4) continue;
          const y = (j) => (near ? (deep / 2) * (1 - Math.cos(((j % steps) / steps) * 6.2832)) : 0) + up, v = (u, t, j) => [u, at(Math.min(t, t1)), h(at(Math.min(t, t1))) + y(j)], low = near ? 1 - 0.3 * (1 - (y(q) + y(q + 1) - 2 * up) / (2 * deep)) : 1;
          const pts = [v(p, tp, q), v(e, te, q + 1), v(e, t1, q + 1), v(p, t1, q)].filter((z, j, all) => { const o = all[(j + 1) % all.length]; return Math.hypot(z[0] - o[0], z[1] - o[1]) > 1e-3; });
          if (pts.length > 2) m.flat(g, pts, [(y(q) - y(q + 1)) * 6, fall, 1], { ...look, color: look.color.map((x) => Math.min(255, x * low)) });
        }
      }
    }
    if (m.level > 1) m.box(g, A[1], B[1], over - 0.03, over, h(over) - 0.1, h(over) + 0.005, edge, { under: true });
    if (m.level > 1) [[A, a], [B, b]].forEach(([p, e]) => { if (!gable(p[0], e)) m.mesh.bar(g.at(p[0], d, top + 0.03), g.at(p[1], over, h(over) + 0.035), 0.075, hips, near ? 6 : 4); });
  });
  if (m.level > 1) m.mesh.bar(f.at(...R[0], top + 0.03), f.at(...R[1], top + 0.03), 0.085, hips, near ? 6 : 4);
}

const MOSSES = [0x4a4320, 0x3d3a1a, 0x554c26, 0x343217];
// Cushions of moss on a slope of slates (P710): each of `list` is [u, o, across, how many]; y: o => the slope's height there, fall: how much it falls a metre. Close to only.
export function mossClumps(m, f, list, y, { looks = MOSSES, seed = 1 } = {}) {
  if (m.level < 3) return; const kinds = looks.map((h) => of('concrete', h));
  list.forEach(([u, o, r, many], j) => { for (let i = 0; i < many; i++) { const c = (k) => chance(seed + j * 13.1 + i * 3.7 + k * 5.9), a = c(1) * 6.2832, d = r * c(2) ** 0.7, U = u + Math.cos(a) * d * 1.5, O = o + Math.sin(a) * d * 0.8, s = (0.02 + 0.045 * c(3)) * (1.15 - (0.6 * d) / r), h = s * 0.55, n = 7, rim = Array.from({ length: n }, (_, q) => { const t = (q / n) * 6.2832, k = s * (0.75 + 0.5 * chance(i + q * 2.3 + j)); return [U + Math.cos(t) * k * 1.3, O + Math.sin(t) * k]; }), look = kinds[Math.floor(c(4) * kinds.length)];
    for (let q = 0; q < n; q++) { const [A, B] = [rim[q], rim[(q + 1) % n]]; m.flat(f, [[A[0], A[1], y(A[1])], [B[0], B[1], y(B[1])], [U, O, y(O) + h]], [(A[0] - U) * 6, (A[1] - O) * 6, 1], look); } } });
}

const RAFTER = of('boards', 0x5d5348);
// Rafter feet left showing under an open eave, one every `gap` from u0 to u1: the eave's edge at [o, y], the slates falling k a metre, the wall at o = wall (P1070).
export function rafterFeet(m, f, u0, u1, [o, y], k, { wall = 0, gap = 0.4, look = RAFTER } = {}) {
  if (m.level < 2) return; for (let i = 0, n = Math.round((u1 - u0) / gap); i <= n; i++) { const u = u0 + ((u1 - u0) * i) / n, a = y - 0.06, b = a + (o - wall) * k; m.flat(f, [[u - 0.025, o, a - 0.09], [u + 0.025, o, a - 0.09], [u + 0.025, o, a], [u - 0.025, o, a]], [0, 1, 0], look); for (const s of [-1, 1]) m.flat(f, [[u + s * 0.025, wall, b - 0.11], [u + s * 0.025, o, a - 0.09], [u + s * 0.025, o, a], [u + s * 0.025, wall, b]], [s, 0, 0], look); m.flat(f, [[u - 0.025, wall, b - 0.11], [u + 0.025, wall, b - 0.11], [u + 0.025, o, a - 0.09], [u - 0.025, o, a - 0.09]], [0, 0, -1], look); }
}

// One slope of a roof whose ridge runs straight out from the front `f` at u, height y: way 1 the slope that falls to the right, -1 to the left. draw(g, a, b, [0, y], [half, y - drop]) is handed the slope's own frame g, in which u runs
// between a and b (the roof's back at o0 and its front edge at o1, turned for g) and o down the slope's way, just as `pantiles`, `slated` and `corrugated` want them.
export function outSlope(f, u, way, { o0, o1, y, half, drop }, draw) { const { g, s } = outward(f, u, way), a = Math.min(s * o0, s * o1), b = Math.max(s * o0, s * o1); draw(g, a, b, [0, y], [half, y - drop], s); return g; }

const DORMER_FELT = of('concrete', 0x6a655d);
const DORMER_EDGE = gloss(0x453d37, 'brown');
// A wide dormer in white boards under a nearly flat roof of its own, standing on a slope (P1573, P1574): f looks out of it. Its face stands at o from u0 to u1, y0 up to y1; `slope`: how far the big roof climbs for each metre
// back, `rise`: how far its own does; the two meet behind. holes: its windows; cheeks: which sides show their boards, [at u0, at u1]; over: how far its roof stands out on each side. hung: colours of the slates its cheeks are hung with, in place of boards (the bungalow behind Merrick, P1491).
export function shedDormer(m, f, { u0, u1, o, y0, y1, slope, rise = 0.2, holes = [], look = gloss(0xeceef0), edge = DORMER_EDGE, cover = DORMER_FELT, trim = gloss(0xf3f4f5), over = 0.12, high = 0.15, cheeks = [true, true], ledge = true, hung = null }) {
  const back = (y1 - y0) / (slope - rise), yb = y1 + rise * back, boards = { ...of('boards', 0), color: look.color }, p = o + over, k = high, tip = y1 - rise * over;
  m.wall(f, { u0, u1, o, y0: y0 - 0.15, top: [[u0, y1], [u1, y1]], look: boards, holes: m.level > 0.5 ? holes : [] }); shiplap(m, f, { o, y0, y1, span: () => [u0, u1], holes }, look, { high, thick: 0.018 });
  for (const [u, s] of [[u0, -1], [u1, 1]]) {
    if (!cheeks[s < 0 ? 0 : 1]) continue;
    m.flat(f, [[u, o, y0 - 0.1], [u, o, y1], [u, o - back, yb]], [s, 0, 0], hung ? of('slate', hung[0]) : boards); // the boards run back to where the big roof cuts them off
    const g = f.across(u, 0, s), at = (d) => (s > 0 ? d - o : o - d); // d: metres behind the face
    if (hung) { if (m.level > 2) for (let y = y0, j = 0; y < yb - 0.03; y += 0.13, j++) { const a = Math.max(0, (y + 0.13 - y1) / rise), e = Math.min(back, (y - y0) / slope + 0.06), n = Math.max(1, Math.round((e - a) / 0.2)); if (e - a > 0.04) for (let i = 0; i < n; i++) { const [q, r] = [at(a + ((e - a) * i) / n), at(a + ((e - a) * (i + 1)) / n)].sort((v, w) => v - w); m.flat(g, [[q + 0.003, 0.02, y], [r - 0.003, 0.02, y], [r - 0.003, 0.008, y + 0.135], [q + 0.003, 0.008, y + 0.135]], [0, 1, 0.1], of('concrete', hung[Math.floor(chance(j * 9.1 + i * 3.7 + u) * hung.length)])); } } }
    else shiplap(m, g, { y0, y1: yb, span: (y) => { const a = Math.max(0, (y - y1) / rise), b = Math.min(back, (y - y0) / slope); return s > 0 ? [at(a), at(b)] : [at(b), at(a)]; } }, look, { high, thick: 0.018 });
    m.flat(f, [[u + s * over, p, tip - k], [u + s * over, p, tip], [u + s * over, o - back, yb], [u + s * over, o - back, yb - k]], [s, 0, 0], edge); m.flat(f, [[u, p, tip - k], [u + s * over, p, tip - k], [u + s * over, o - back, yb - k], [u, o - back, yb - k]], [0, 0, -1], edge);
  }
  m.flat(f, [[u0 - over, p, tip], [u1 + over, p, tip], [u1 + over, o - back - 0.1, yb + 0.02], [u0 - over, o - back - 0.1, yb + 0.02]], [0, 0, 1], cover);
  m.flat(f, [[u0 - over, p, tip - k], [u1 + over, p, tip - k], [u1 + over, p, tip], [u0 - over, p, tip]], [0, 1, 0], trim); m.flat(f, [[u0 - over, o, tip - k], [u1 + over, o, tip - k], [u1 + over, p, tip - k], [u0 - over, p, tip - k]], [0, 0, -1], trim);
  if (m.level > 2) gutter(m, f, u0 - over, u1 + over, p, tip - 0.02, trim); if (ledge && m.level > 1) for (const h of holes) m.box(f, h.u0 - 0.08, h.u1 + 0.08, o - 0.02, o + 0.07, h.y0 - 0.07, h.y0, trim, { under: true });
}

// A boxed eave seen from the gable's end: the dark board that closes it, its lower edge a hollow curve from the tip of the eave in to the wall (P1564, P1574). tip, foot: [u, y] of its outer point and where it ends on the wall; top: where its curve begins, up under the verge.
export function eaveBox(m, f, { tip, foot, top, o = 0.05, look = gloss(0x3b332e, 'brown') }) {
  const n = m.level > 2 ? 8 : m.level > 1 ? 4 : 1, arc = Array.from({ length: n + 1 }, (_, i) => { const a = (i / n) * Math.PI / 2; return [foot[0] + (top[0] - foot[0]) * (1 - Math.cos(a)), foot[1] + (top[1] - foot[1]) * Math.sin(a)]; });
  for (let i = 1; i <= n; i++) m.flat(f, [[tip[0], o, tip[1]], [arc[i - 1][0], o, arc[i - 1][1]], [arc[i][0], o, arc[i][1]]], [0, 1, 0], look);
}

// The line of a half-hipped gable's wall, as [o, y] from the back to the front, for a wall that runs across the house: up both slopes and level at `y` between them. mid, ridge, front, back: as `clippedRoof` has them.
export const clippedGable = ({ mid, ridge: top, front, back }, y) => { const on = ([o, h]) => [mid + ((o - mid) * (top - y)) / (top - h), y]; return [[...back], on(back), on(front), [...front]]; };
// A roof of slates whose gables are cut off at the top by small hips, as on old houses in Hugh Town (P308, P398). front, back: [o, y] where each slope meets its wall; left, right: [height of the small hip's
// foot, how far in the ridge begins], or nothing for a plain gable; over: how far the eaves stand out; skin: the slates, as `slated` has them; verge: the board or mortar up the gables; spouts: front, back; small: what the small hips' slates have different.
export function clippedRoof(m, f, { u0, u1, mid, ridge: top, front, back, left, right, over = 0.14, skin = {}, caps = CREST, verge, spout = BLACK, spouts = [true, true], small = {}, seed = 1 }) {
  const e = 0.05, up = 0.045, hips = { ...(left && { left: [left[0] + up, left[1] + e] }), ...(right && { right: [right[0] + up, right[1] + e] }) };
  for (const [way, [o, y], spouted] of [[1, front, spouts[0]], [-1, back, spouts[1]]]) {
    const fall = (top - y) / Math.abs(o - mid), q = o + way * over, h = y - over * fall; hippedSlope(m, f, u0 - e, u1 + e, [mid, top + up], [q, h + up], { hips, ...skin, seed: seed + way });
    m.flat(f, [[u0 - e, o, y - 0.04], [u1 + e, o, y - 0.04], [u1 + e, q, h - 0.02], [u0 - e, q, h - 0.02]], [0, 0, -1], SOFFIT); m.flat(f, [[u0 - e, q, h - (m.level < 2 ? 0.12 : 0.02)], [u1 + e, q, h - (m.level < 2 ? 0.12 : 0.02)], [u1 + e, q, h + up], [u0 - e, q, h + up]], [0, way, 0], spout);
    if (spouted && m.level > 2) gutter(m, f, u0 - e, u1 + e, q, h + 0.02, spout, way); else if (spouted && m.level > 1) m.box(f, u0 - e, u1 + e, Math.min(q, q + way * 0.11), Math.max(q, q + way * 0.11), h - 0.05, h + 0.05, spout, { under: true, back: true });
  }
  for (const [end, u, way] of [[left, u0, -1], [right, u1, 1]]) {
    const { g, s } = outward(f, u, way), lines = end ? clippedGable({ mid, ridge: top, front, back }, end[0]) : [back, [mid, top], [mid, top], front];
    if (end) { const lip = [s * lines[1][0], s * lines[2][0]].sort((a, b) => a - b); halfHip(m, g, lip, s * mid, end[0] + up, end[1], top + up, { ...skin, ...small, seed: seed + 9 + way }); for (const q of [lines[1], lines[2]]) crest(m, f, [u + way * 0.03, q[0], q[1] + up + 0.02], [u - way * end[1], mid, top + up + 0.02], caps, 0.055); if (m.level > 2) gutter(m, g, lip[0], lip[1], 0.03, end[0] + 0.01, spout); }
    if (verge && m.level > 0) for (const [p, q] of [[lines[0], lines[1]], [lines[2], lines[3]]]) bargeLine(m, g, [p, q].map(([o, y]) => [s * o, y + 0.05]).sort((a, b) => a[0] - b[0]), e + 0.012, 0.17, verge);
  }
  crest(m, f, [u0 + (left?.[1] ?? 0), mid, top + up + 0.02], [u1 - (right?.[1] ?? 0), mid, top + up + 0.02], caps, 0.075);
}

const HOOK = of('concrete', 0x9fa4a8);
// The bright steel hooks that hold each slate by its foot, on a slope of `slated` with the same `wide` and `gauge` (P1316). top, foot: [o, y]. Close to only.
export function slateHooks(m, f, { u0, u1, top: [oa, ya], foot: [ob, yb], wide = 0.28, gauge = 0.2, look = HOOK }) {
  if (m.level < 3) return; const run = Math.hypot(ob - oa, yb - ya), d = [(ob - oa) / run, (yb - ya) / run], n = [-d[1] * Math.sign(ob - oa), Math.abs(d[0])], rows = Math.round(run / gauge), G = run / rows, c = Math.round((u1 - u0) / wide), w = (u1 - u0) / c, P = (u, v, h) => [u, oa + d[0] * v + n[0] * h, ya + d[1] * v + n[1] * h];
  for (let j = 1; j < rows; j++) for (let i = 0; i < c; i++) { const u = u0 + w * (i + (j % 2 ? 1 : 0.5)), v = j * G; if (u > u1 - 0.05) continue; m.flat(f, [P(u - 0.006, v - 0.035, 0.046), P(u + 0.006, v - 0.035, 0.046), P(u + 0.006, v + 0.004, 0.046), P(u - 0.006, v + 0.004, 0.046)], [0, n[0], n[1]], look); }
}

// One side of a mansard: slates hung on a wall that leans back, with a painted board up each end (Anjeric on the Strand, P182, P112, P24). f: along its foot, which stands at o = 0 from u0 to u1 at height y0; at y1 it has gone back by `inn`, and its two ends have drawn in by `ends`, [left, right]. boards: [left, right] width of the boards, 0 for none. Windows: `mansardLight`.
export function mansardSide(m, f, { u0, u1, y0, y1, inn = 0.2, ends = [0, 0], boards = [0.14, 0.14], slate, growth, grown, look = UPVC, seed = 1, wide = 0.25, gauge = 0.17, vary = 0.14 }) {
  const run = Math.hypot(inn, y1 - y0), L = (v) => u0 + ends[0] * (1 - v / run), R = (v) => u1 - ends[1] * (1 - v / run), T = 0.05, at = (v) => [-inn * (1 - v / run), y1 + ((y0 - y1) * v) / run];
  slated(m, f, { left: L, right: R, top: [-inn, y1], foot: [0, y0], slate, growth, grown: grown ?? lichen({ ridge: 0.05, all: 0.05 }), wide, gauge, vary, seed });
  for (const [b, e, s] of [[boards[0], L, 1], [boards[1], R, -1]]) if (b && m.level > 0.5) { const [a, p] = at(0), [c, q] = at(run), u = e(0), v = e(run), k = b * s; m.flat(f, [[u, a + T, p], [u + k, a + T, p], [v + k, c + T, q], [v, c + T, q]], [0, 1, 0], look); for (const d of [0, k]) m.flat(f, [[u + d, a - 0.02, p], [u + d, a + T, p], [v + d, c + T, q], [v + d, c - 0.02, q]], [d ? s : -s, 0, 0], look); }
  if (m.level > 0.5) m.flat(f, [[u0, 0.05, y0], [u1, 0.05, y0], [u1, -0.1, y0], [u0, -0.1, y0]], [0, 0, -1], SOFFIT);
}

// A window that stands upright in a mansard's slates, in a broad painted frame with a cheek each side: u0..u1, y0..y1 the frame's outside, its face at o; split: where its uprights stand; rail: how wide the frame is.
export function mansardLight(m, f, { u0, u1, y0, y1, o = 0.03, split = [], vent, rail = 0.13, deep = 0.3, look = UPVC }) {
  if (m.level < 2) { m.window(f, o + 0.01, { u0, u1, y0, y1, style: { split, vent }, paint: look, make: 'casement', frame: 0.12 }); return; }
  for (const [a, b, p, q] of [[u0, u0 + rail, y0, y1], [u1 - rail, u1, y0, y1], [u0 + rail, u1 - rail, y1 - rail, y1], [u0 + rail, u1 - rail, y0, y0 + rail]]) m.box(f, a, b, o - 0.08, o, p, q, look, { under: true });
  for (const [u, s] of [[u0, -1], [u1, 1]]) m.flat(f, [[u, o, y0], [u, o, y1], [u, o - deep, y1], [u, o - deep, y0]], [s, 0, 0], look); m.flat(f, [[u0, o, y1], [u1, o, y1], [u1, o - deep, y1], [u0, o - deep, y1]], [0, 0, 1], look); m.box(f, u0 - 0.05, u1 + 0.05, o - 0.1, o + 0.05, y0 - 0.05, y0, look, { under: true });
  m.window(f, o - 0.06, { u0: u0 + rail, u1: u1 - rail, y0: y0 + rail, y1: y1 - rail, style: { split, vent }, make: 'casement', paint: look, frame: 0.055, ajar: false });
}

// The small slated roof of an oriel that runs back into the house's own (P320, P207): hips up from three eaves to a clay finial, and a clay ridge from there to the slope behind. plan: its eaves as four [u, o] places, left to right; eave: their height; tip: [u, o, y] of the finial's foot; back: [o, y] where the ridge meets the slope.
export function orielRoof(m, f, { plan, eave, tip, back: [o, y], look, clay, finial = 0.5 }) {
  const P = plan.map(([u, p]) => [u, p, eave]), B = [tip[0], o, y]; m.flat(f, [P[0], P[1], tip], [-1, 0.5, 1], look); m.flat(f, [P[1], P[2], tip], [0, 1, 1], look); m.flat(f, [P[2], P[3], tip], [1, 0.5, 1], look); m.flat(f, [P[0], tip, B], [-1, 0, 1], look); m.flat(f, [P[3], tip, B], [1, 0, 1], look);
  m.flat(f, [...P], [0, 0, -1], UPVC); if (m.level < 2) return; for (const e of P) m.mesh.bar(f.at(...e), f.at(...tip), 0.03, look, 5); m.mesh.bar(f.at(tip[0], tip[1] - 0.05, tip[2] + 0.03), f.at(B[0], B[1], B[2] + 0.03), 0.08, clay, 8);
  if (m.level > 2) for (let p = tip[1] - 0.15; p > o; p -= 0.12) m.mesh.bar(f.at(tip[0], p, tip[2] + 0.06), f.at(tip[0], p, tip[2] + 0.17), 0.028, clay, 6); // the crest's knobs
  const [x, , z] = f.at(tip[0], tip[1], 0), h = tip[2]; m.mesh.lathe({ x, z, sides: 10, rings: [[0.12, h - 0.08], [0.11, h + 0.08], [0.06, h + 0.13], [0.055, h + finial * 0.65], [0.1, h + finial * 0.72], [0.085, h + finial * 0.9], [0.01, h + finial]], ...clay });
}

// A gabled dormer under slates of its own, with a clad front and cheeks: f looks out of it. mid: its middle; half: half as wide as its front; face, back: how far out its front stands and its ridge ends; foot, eave, top: of its front; win: its window, { half, y0, y1, style }; slates: as for `slated`; lay: or what lays something else there, tiles say: (g, { u0, u1, foot, y, top, seed }), g a frame that looks down the slope, its ridge at o = 0; board: the white boards along its edges. holes: several windows in place of the one, with `win: { y0 }` left for the ledge under them (two narrow lights, P505); kick: how far its eaves turn up, where its slopes flatten towards their feet (Seaspray, Tresco, P1304).
export function slatedDormer(m, f, { mid, half, face, back, foot, eave, top, win, holes = null, clad, cheeks = clad, slates, lay = null, board = UPVC, ridge = CREST, lip = 0.12, over = 0.1, kick = 0, seed = 1 }) {
  const fall = (top - eave) / half, e = half + lip, ey = eave - lip * fall + kick, W = { u0: mid - win.half, u1: mid + win.half, y0: win.y0, y1: win.y1, deep: 0.07, sill: false, style: 2, paint: board, ...win.more };
  m.wall(f, { u0: mid - half, u1: mid + half, o: face, y0: foot, top: [[mid - half, eave], [mid, top], [mid + half, eave]], look: clad, holes: holes ?? [W] }); for (const s of [-1, 1]) m.flat(f, [[mid + s * half, face, foot], [mid + s * half, back, foot], [mid + s * half, back, eave], [mid + s * half, face, eave]], [s, 0, 0], cheeks);
  for (const way of [-1, 1]) { const { g, s } = outward(f, mid, way), a = Math.min(s * back, s * (face + over)), b = Math.max(s * back, s * (face + over)); const K = kick ? [[0, top], [e * 0.58, top - e * 0.58 * fall], [e, ey]] : [[0, top], [e, ey]]; if (lay) lay(g, { u0: a, u1: b, foot: e, y: ey, top, seed: seed + way }); for (let i = 1; i < K.length; i++) { const [p, v] = K[i - 1], [q, w] = K[i]; if (!lay) slated(m, g, { left: () => a, right: () => b, top: [p, v], foot: [q, w], ...slates, seed: seed + way + (i - 1) * 7 }); m.flat(g, [[a, p, v - 0.04], [b, p, v - 0.04], [b, q, w - 0.04], [a, q, w - 0.04]], [0, -fall, -1], board); } m.flat(g, [[a, e, ey - 0.12], [b, e, ey - 0.12], [b, e, ey + 0.03], [a, e, ey + 0.03]], [0, 1, 0], board); }
  const mids = (w) => (kick ? [[mid + w * e * 0.58, top - e * 0.58 * fall + 0.04]] : []); bargeLine(m, f, [[mid - e, ey + 0.04], ...mids(-1), [mid, top + 0.04], ...mids(1), [mid + e, ey + 0.04]], face + over, 0.15, board); if (m.level > 1) { crest(m, f, [mid, back, top + 0.03], [mid, face + over, top + 0.03], ridge, 0.07); m.box(f, mid - half - 0.05, mid + half + 0.05, face - 0.02, face + 0.07, win.y0 - 0.2, win.y0 - 0.1, board, { under: true }); }
}

// A three-cornered dormer under tiles that come down to its sill at both sides, so that it has no cheeks: white lights cut to the slope, one more above the transom, boards in the corners left over, and a sheet of lead below (P171, P1585). f looks out of it.
// mid: its middle; half: half as wide as the tiles at the sill; face: where its front stands; sill, apex: heights; main: o => the height of the roof it stands on, back: o where its ridge runs into that; glass: { half, side, uprights, transom }: the lights' half width, how high their outer posts go, the other uprights from the middle; lay: lays the tiles, (m, g, { u0, u1, top, foot, seed }); board: the boards' look; lead: [u0, u1, out], from the middle and down the roof.
export function glazedGablet(m, f, { mid, half, face, sill, apex, main, back, glass: G, lay, board, lead, over = 0.1, lip = 0.1, cap, seed = 1 }) {
  const fall = (apex - sill) / half, e = half + lip, head = G.side + G.half * fall, at = (l) => l.map(([u, y]) => [mid + u, y]), n = m.level > 2 ? 4 : m.level > 1 ? 2 : 1, valley = (y) => { let a = back - 0.05, b = face; for (let i = 0; i < 20; i++) { const c = (a + b) / 2; if (main(c) > y) a = c; else b = c; } return a - 0.06; };
  m.flat(f, [[mid - half, face - 0.06, sill], [mid + half, face - 0.06, sill], [mid, face - 0.06, apex]], [0, 1, 0], board);
  const t = (head - G.transom) / fall; if (m.level > 1) { glazing(m, f, face, { u0: mid - G.half, u1: mid + G.half, y0: sill + 0.03, top: at([[-G.half, G.side], [-t, G.transom], [t, G.transom], [G.half, G.side]]), at: G.uprights.map((u) => mid + u), w: 0.06, seed }); glazing(m, f, face, { u0: mid - t, u1: mid + t, y0: G.transom, top: at([[-t, G.transom + 0.02], [0, head], [t, G.transom + 0.02]]), w: 0.05, seed: seed + 1 }); } else glazing(m, f, face, { u0: mid - G.half, u1: mid + G.half, y0: sill, top: at([[-G.half, G.side], [0, head], [G.half, G.side]]), seed });
  for (const way of [-1, 1]) for (let i = 0; i < n; i++) { const a = (e * i) / n, b = (e * (i + 1)) / n; outSlope(f, mid, way, { o0: valley(apex - a * fall), o1: face + over, y: apex, half: e, drop: e * fall }, (g, p, q) => lay(m, g, { u0: p, u1: q, top: [a, apex - a * fall], foot: [b, apex - b * fall], seed: seed + i + way * 7 })); } // laid in bands, each only as far back as the valley
  bargeLine(m, f, at([[-e, apex - e * fall - 0.03], [0, apex - 0.03], [e, apex - e * fall - 0.03]]), face + over - 0.02, 0.1, board); if (cap) crest(m, f, [mid, back, apex + 0.02], [mid, face + over, apex + 0.02], cap, 0.09);
  if (lead) { const [a, b, out] = lead, k = m.level > 2 ? Math.round((b - a) / 0.07) : 1, P = (i) => { const u = a + ((b - a) * i) / k, o = face + out * (0.9 + 0.1 * Math.sin(i * 1.7)) * Math.min(1, 0.45 + 2 * (b - u), 0.45 + 2 * (u - a)), w = k > 1 ? 0.018 * Math.cos(i * 2.1) : 0; return [[mid + u, face - 0.02, Math.min(sill, main(face) + 0.17)], [mid + u, o, main(o) + 0.085 + w]]; }; for (let i = 0; i < k; i++) { const [p, q] = P(i), [c, d] = P(i + 1); m.flat(f, [p, c, d, q], [0, 0.6, 1], LEADEN); } } // dressed down over the rolls of the tiles
}

const CAPS = [0x7c4d3a, 0x73483a, 0x85553f, 0x6c4a3c, 0x7f583f], CAPS_GROWN = [0x946440, 0x8c6a48, 0x766a58];
// Half-round clay tiles laid one by one along a ridge or a hip, each lapping the next by a hand, orange with lichen here and there (P1207, P1285): from a up to b, both [u, o, y]. tones: the clay's colours; grown: the lichen's, on `much` of them; long: of one tile. One line from further off, and there from afar too, for these make the roof's outline.
export function capTiles(m, f, a, b, { r = 0.11, long = 0.45, tones = CAPS, grown = CAPS_GROWN, much = 0.35, seed = 1 } = {}) {
  if (m.level < 0.5) return; const A = f.at(...a), B = f.at(...b), l = Math.hypot(...A.map((v, i) => v - B[i])), at = (t) => A.map((v, i) => v + (B[i] - v) * t);
  if (m.level < 3) { m.mesh.bar(A, B, r, of('concrete', tones[0]), m.level > 1 ? 5 : 3); return; }
  const n = Math.max(1, Math.round(l / long)); for (let i = 0; i < n; i++) { const c = chance(seed * 7.7 + i * 3.1), list = chance(seed + i * 5.3) < much ? grown : tones, look = tint(of('concrete', list[Math.floor(c * list.length)]), seed + i, 0.18); m.mesh.bar(at(i / n), at((i + 0.93) / n), r, look, 10); m.mesh.bar(at((i + 0.9) / n), at((i + 1) / n), r * 1.13, look, 10); }
}

const FOGGED = of('sheet', 0xd7dcd6);
// Clear sheets let into a roof of corrugated ones, as workshops have them for light (Porthmellon estate, P84): each lies in the roof from `top` to `foot`, the [o, y] of the ROOF at its upper and lower end, and is a flat pale piece from further off. at: [u0, u1] of each; look: the plastic, white when new, yellow or brown when old; waves: as in `corrugated`, the same as the roof's own; lift: how far it lies over the roof, a little more from afar so that the two don't flicker; vary: how much one is paler than the next.
export function clearSheets(m, f, { at, top: [o0, y0], foot: [o1, y1], look = FOGGED, waves = {}, lift = 0.05, vary = 0.1, seed = 1 }) {
  if (m.level < 0.5) return; const long = Math.hypot(o1 - o0, y1 - y0), far = m.level < 2 ? lift + 0.1 : m.level < 3 ? lift + 0.05 : lift, a = (far * (y0 - y1) * Math.sign(o1 - o0)) / long, b = (far * Math.abs(o1 - o0)) / long;
  at.forEach(([p, q], i) => { const tone = 1 - vary / 2 + vary * chance(seed + i * 3.7), paint = { ...look, color: look.color.map((v) => Math.min(255, v * tone)) }, P = { u0: p, u1: q, o0: o0 + a, y0: y0 + b, o1: o1 + a, y1: y1 + b };
    if (m.level > 2) corrugated(m, f, P, paint, { pitch: 0.15, deep: 0.028, vary: 0.04, ...waves, seed: seed + i }); else m.flat(f, [[p, P.o0, P.y0], [q, P.o0, P.y0], [q, P.o1, P.y1], [p, P.o1, P.y1]], [0, (Math.sign(o1 - o0) * (y0 - y1)) / long, Math.abs(o1 - o0) / long], { ...paint, whole: true }); });
}

// Pale runs down the slates below a chimney or a sheet of lead, where the rain has carried lime (P1207, P1203). The slope falls from `top` to `foot` ([o, y]); runs from u0 to u1 begin `from` metres down it and reach at most `to`. Close to, and from the middle distance the broad ones.
export function paleRuns(m, f, { top: [o0, y0], foot: [o1, y1], u0, u1, from, to, many = 16, look = of('concrete', 0x767e86), seed = 1, lift = 0.045 }) {
  if (m.level < 2) return; const run = Math.hypot(o1 - o0, y1 - y0), way = Math.sign(o1 - o0), n = [0, (way * (y0 - y1)) / run, Math.abs(o1 - o0) / run], P = (u, v) => [u, o0 + ((o1 - o0) * v) / run + n[1] * lift, y0 + ((y1 - y0) * v) / run + n[2] * lift], k = m.level > 2 ? many : Math.ceil(many / 3);
  for (let i = 0; i < k; i++) { const c = (q) => chance(seed + i * 4.7 + q), u = u0 + (u1 - u0) * c(1), a = from + 0.25 * c(2), e = a + (to - a) * (0.3 + 0.7 * c(3) ** 1.5), w = (0.008 + 0.028 * c(4) ** 2) * (m.level > 2 ? 1 : 2), s = 0.12 * (c(5) - 0.5); m.flat(f, [P(u - w, a), P(u + w, a), P(u + w * 0.7 + s * 0.6, a + (e - a) * 0.6), P(u + s, e), P(u - w * 0.7 + s * 0.6, a + (e - a) * 0.6)], n, tint(look, seed + i, 0.3)); }
}

const STANDING_GREY = of('render', 0x5a6168);
// A low roof of grey metal sheet on four sides, standing seams running up each to a flat-topped lantern in the middle (the church hall, P394). eave: its height at the edge u0, u1, o0, o1; head: { u0, u1, o0, o1, y }, where it meets the lantern; edge: how deep the sheet is folded down.
export function seamedPyramid(m, f, { u0, u1, o0, o1, eave, head: H, pitch = 0.5, edge = 0.14, look = STANDING_GREY, trim = gloss(0x3f444a, 'grey'), seed = 1 }) {
  const low = [[u0, o1], [u1, o1], [u1, o0], [u0, o0]], top = [[H.u0, H.o1], [H.u1, H.o1], [H.u1, H.o0], [H.u0, H.o0]], out = [[0, 1], [1, 0], [0, -1], [-1, 0]], mixp = (p, q, t) => [p[0] + (q[0] - p[0]) * t, p[1] + (q[1] - p[1]) * t];
  low.forEach((a, i) => {
    const j = (i + 1) % 4, b = low[j], c = top[j], d = top[i], [x, z] = out[i], L = Math.hypot(b[0] - a[0], b[1] - a[1]), l = Math.hypot(c[0] - d[0], c[1] - d[1]), from = Math.hypot(d[0] - a[0], d[1] - a[1]) && Math.abs((d[0] - a[0]) * (b[0] - a[0]) + (d[1] - a[1]) * (b[1] - a[1])) / L, P = (q, y) => [...q, y], n = m.level > 1 ? Math.round(L / pitch) : 1;
    m.flat(f, [P(a, eave), P(b, eave), P(c, H.y), P(d, H.y)], [x * 0.3, z * 0.3, 1], { ...look, whole: true }); m.flat(f, [P(a, eave - edge), P(b, eave - edge), P(b, eave), P(a, eave)], [x, z, 0], trim); if (m.level < 2) return;
    for (let k = 1; k < n; k++) { const t = k / n, s = t * L, q = mixp(a, b, t), up = s < from ? s / from : s > from + l ? (L - s) / (L - from - l) : 1, inward = [(d[0] - a[0]) - (b[0] - a[0]) * (from / L), (d[1] - a[1]) - (b[1] - a[1]) * (from / L)], e = [q[0] + inward[0] * up, q[1] + inward[1] * up], y = eave + (H.y - eave) * up, w = [(b[0] - a[0]) / L, (b[1] - a[1]) / L], h = 0.035; if (up < 0.04) continue;
      for (const r of [-1, 1]) m.flat(f, [P([q[0] + w[0] * r * 0.012, q[1] + w[1] * r * 0.012], eave), P([e[0] + w[0] * r * 0.012, e[1] + w[1] * r * 0.012], y), P([e[0], e[1]], y + h), P(q, eave + h)], [w[0] * r, w[1] * r, 0.3], tint(look, seed + k * 2.3 + i, 0.14)); }
    m.mesh.bar(f.at(...P(a, eave + 0.02)), f.at(...P(d, H.y + 0.02)), 0.035, look, m.level > 2 ? 6 : 4);
  });
}

// New clay hip or ridge tiles, each butted to the next with a line of mortar between (Island Fish): from a to b, [u, o, y]; long: a tile; r: half its width.
export function hipTiles(m, f, a, b, { look = of('concrete', 0xc4714c), r = 0.125, long = 0.42, joint = of('concrete', 0x8a5a42), seed = 1 } = {}) {
  if (m.level < 2) { crest(m, f, a, b, look, r); return; } const L = Math.hypot(b[0] - a[0], b[1] - a[1], b[2] - a[2]), n = Math.max(1, Math.round(L / long)), at = (t) => f.at(...a.map((v, i) => v + (b[i] - v) * t)), near = m.level > 2, gap = 0.014 / L;
  for (let i = 0; i < n; i++) { m.mesh.bar(at(i / n + (near ? gap / 2 : 0)), at((i + 1) / n - (near ? gap / 2 : 0)), r, tint(look, seed + i * 3.3, 0.16), near ? 12 : 5); } if (near) m.mesh.bar(at(0), at(1), r - 0.007, joint, 10);
}

// Broad old boards along a gable's two edges, their dark boarded soffit going back to the wall at o = 0, and paint come off in flakes along them (the Masonic Hall, P1144). line: [u, y] of the roof's edge, left foot, top, right foot; out: how far the edge stands from the wall; deep: the board's height; flakes: how many, and `bare` what shows there.
export function oldBarge(m, f, line, { out = 0.3, deep = 0.34, look, soffit = look, bare = of('render', 0xbdbab2), flakes = 20, seed = 1 }) {
  for (let i = 1; i < line.length; i++) {
    const [a, p] = line[i - 1], [b, q] = line[i]; m.flat(f, [[a, out, p], [b, out, q], [b, out, q - deep], [a, out, p - deep]], [0, 1, 0], look); if (m.level < 1) continue;
    m.flat(f, [[a, out, p - deep], [b, out, q - deep], [b, out - 0.04, q - deep], [a, out - 0.04, p - deep]], [0, 0, -1], look); m.flat(f, [[a, out - 0.04, p - deep * 0.5], [b, out - 0.04, q - deep * 0.5], [b, -0.02, q - deep * 0.5], [a, -0.02, p - deep * 0.5]], [0, 0, -1], soffit);
    if (m.level > 2) for (let k = 0; k < flakes; k++) { const t = chance(seed + k * 3.7 + i * 11) * 0.9 + 0.05, l = 0.015 + 0.06 * chance(seed + k * 1.3) ** 3, d = 0.03 + (deep - 0.07) * chance(seed + k * 7.1 + i), u = a + (b - a) * t, y = p + (q - p) * t - d, s = (q - p) / (b - a); m.flat(f, [[u - l, out + 0.003, y - l * s - 0.008], [u + l * 0.7, out + 0.003, y + l * 0.7 * s - 0.012], [u + l, out + 0.003, y + l * s + 0.006], [u - l * 0.5, out + 0.003, y - l * 0.5 * s + 0.012]], [0, 1, 0], bare); }
  }
  for (const [[u, y], s] of [[line[0], -1], [line.at(-1), 1]]) m.flat(f, [[u, out, y], [u, out, y - deep], [u, -0.02, y - deep], [u, -0.02, y]], [s, 0, 0], look);
}

// One slope of slates of a many-sided roof, from the two ends of its eave, p and q ([u, o], the left one first as seen from outside), at height y, up to a tip [u, o, y] that the slopes share; over: how far the eave stands out. hip: what lies down its left edge (the round end at Juliet's Garden, P1655, P635).
export function facetSlope(m, f, p, q, y, [tu, to, ty], { hip = null, ...more } = {}) {
  const A = f.at(...p, 0), B = f.at(...q, 0), g = new Frame(A[0], A[2], B[0] - A[0], B[2] - A[2]), L = Math.hypot(B[0] - A[0], B[2] - A[2]), T = f.at(tu, to, 0), d = [T[0] - A[0], T[2] - A[2]], u = d[0] * g.t[0] + d[1] * g.t[1], o = d[0] * g.n[0] + d[1] * g.n[1], run = Math.hypot(o, ty - y);
  slateSlope(m, g, { trough: false, lip: 0.05, ...more, top: [o, ty], foot: [0, y], left: (v) => u - (u * v) / run, right: (v) => u + 0.001 + ((L - u) * v) / run }); if (hip && m.level > 1) m.mesh.bar(g.at(u, o, ty + 0.03), g.at(0, 0, y + 0.03), 0.045, hip, m.level > 2 ? 6 : 4);
}

// A block of dressed stone that ends a gable's coping, at its foot (a kneeler) or on its point (the Town Hall, P465): u0..u1, o0..o1, y0..y1 with broken faces, a cap slab standing `over` all round, `cap` high, and small corbels under its front. n: how many corbels.
export function gableBlock(m, f, { u0, u1, o0, o1, y0, y1, cap = 0.15, over = 0.07, n = 3, drop = 0.2, set = 0.1, look = of('concrete', 0x8a7c67), top = of('concrete', 0x92866c), seed = 1 }) {
  const near = m.level > 2; block(m, f, u0, u1, o0, o1, y0, y1, look, { c: 0.02, back: true }); if (m.level < 2) m.flat(f, [[u0, o0, y0], [u1, o0, y0], [u1, o1, y0], [u0, o1, y0]], [0, 0, -1], look);
  block(m, f, u0 - over, u1 + over, o0 - over, o1 + over, y1, y1 + cap, top, { c: 0.025, back: true }); if (m.level < 2) { m.flat(f, [[u0 - over, o0 - over, y1 + cap], [u1 + over, o0 - over, y1 + cap], [u1 + over, o1 + over, y1 + cap], [u0 - over, o1 + over, y1 + cap]], [0, 0, 1], top); m.flat(f, [[u0 - over, o0 - over, y1], [u1 + over, o0 - over, y1], [u1 + over, o1 + over, y1], [u0 - over, o1 + over, y1]], [0, 0, -1], top); return; }
  for (let i = 0; i < n; i++) { const u = u0 + ((u1 - u0) * (i + 0.5)) / n, w = Math.min(0.09, ((u1 - u0) / n) * 0.3); block(m, f, u - w, u + w, o0, o1 - set, y0 - drop, y0, look, { c: 0.02, back: true }); }
  if (near) { const h = (y1 - y0) / 2, faces = [[f, u0, u1, o1], ...[[u0, -1], [u1, 1]].map(([u, way]) => { const { g, s } = outward(f, u, way); return [g, Math.min(s * o0, s * o1), Math.max(s * o0, s * o1), 0]; })]; faces.forEach(([g, a, b, o], i) => ashlar(m, g, { u0: a + 0.02, u1: b - 0.02, o: o - 0.006, y0: y0 + 0.015, top: [[a + 0.02, y1 - 0.01], [b - 0.02, y1 - 0.01]] }, { tones: [look.color, look.color.map((v) => v * 1.08), look.color.map((v) => v * 0.9)], look, mortar: { ...look, color: look.color.map((v) => v * 0.75) }, high: [h, h], long: [0.35, 0.7], joint: 0.006, rag: 0.016, vary: 0.12, swell: 0.01, rough: 0.02, seed: seed + i })); }
}

// A small tin cowl astride a ridge, as halls have for air (the Town Hall, P1600): a square foot, a drum and a cone over it. f: a frame whose u runs along the ridge.
export function ridgeVent(m, f, u, o, y, { look = of('concrete', 0x77756f), r = 0.17, high = 0.62 } = {}) {
  if (m.level < 1) return; m.box(f, u - 0.19, u + 0.19, o - 0.19, o + 0.19, y - 0.15, y + high * 0.28, look, { back: true }); const [x, , z] = f.at(u, o, 0);
  m.mesh.lathe({ x, z, sides: m.level > 2 ? 12 : 6, rings: [[r * 0.8, y + high * 0.28], [r * 0.8, y + high * 0.62], [r * 1.35, y + high * 0.64], [r * 1.2, y + high * 0.72], [0.02, y + high]], ...look });
}

// A mansard: a storey in a roof of slates so steep that it is nearly wall, flat on top (the council offices by the Town Hall, P1598, P1600). u0..u1 by o0 (behind) ..o1 (the front) at its foot, y0 up to y1; lean: how far each side draws in to its head, [front, right, back, left], null for a side not drawn; slates: settings of `slated`; kerb: the strip round its flat top; lights: windows lying in it, { side: 0 to 3, a, b, y0, y1 } in the front's own u (or o for the sides).
export function mansard(m, f, { u0, u1, o0, o1, y0, y1, lean = [0.8, 0.8, 0.8, 0.8], slates = {}, lead = of('render', 0x85898a), flat = of('concrete', 0x74787a), kerb = gloss(0x8f9596, 'grey'), sash = gloss(0x3b3e42, 'grey'), lights = [], seed = 1 }) {
  const [F, R, B, L] = lean.map((v) => v ?? 0), A = [u0 + L, u1 - R, o0 + B, o1 - F], back = f.back(0, 0), right = outward(f, u1, 1), left = outward(f, u0, -1), run = (v) => Math.hypot(v, y1 - y0);
  const sides = [[f, o1, F, [A[0], u0], [A[1], u1], 1], [right.g, 0, R, [A[2], o0], [A[3], o1], right.s], [back, -o0, B, [A[0], u0], [A[1], u1], -1], [left.g, 0, L, [A[2], o0], [A[3], o1], left.s]];
  sides.forEach(([g, o, inn, p, q, s], i) => {
    if (lean[i] === null) return; const [l, r] = s > 0 ? [p, q] : [q.map((v) => -v), p.map((v) => -v)], n = run(inn), line = ([top, foot]) => (v) => top + ((foot - top) * v) / n;
    slated(m, g, { left: line(l), right: line(r), top: [o - inn, y1], foot: [o, y0], seed: seed + i * 7, ...slates }); if (m.level > 1) m.mesh.bar(g.at(l[0], o - inn + 0.01, y1 + 0.02), g.at(r[0], o - inn + 0.01, y1 + 0.02), 0.045, lead, 6);
    if (m.level > 0.5) m.mesh.bar(g.at(l[0], o - inn, y1), g.at(l[1], o, y0), 0.035, lead, 5);
    for (const w of lights) if (w.side === i) { const [a, b] = [s * w.a, s * w.b].sort((x, y) => x - y); m.skylight(g, { u0: a, u1: b, mid: o - inn, ridge: y1, o, y: y0, from: (y1 - w.y1) / (y1 - y0), to: (y1 - w.y0) / (y1 - y0), sash }); }
  });
  m.flat(f, [[A[0], A[2], y1], [A[1], A[2], y1], [A[1], A[3], y1], [A[0], A[3], y1]], [0, 0, 1], flat); if (m.level > 1) for (const [a, b, c, d] of [[A[0], A[1], A[3] - 0.12, A[3]], [A[0], A[1], A[2], A[2] + 0.12], [A[0], A[0] + 0.12, A[2], A[3]], [A[1] - 0.12, A[1], A[2], A[3]]]) m.box(f, a, b, c, d, y1 - 0.02, y1 + 0.05, kerb, { back: true });
}

// A black steel cowl over slates, as extractor fans and small boilers have (P1599): a pipe through the slope at u, o from height y, a fatter drum at its head.
export function roofCowl(m, f, u, o, y, { high = 0.5, r = 0.07, look = gloss(0x1d1f21, 'black') } = {}) {
  if (m.level < 1) return; const [x, , z] = f.at(u, o, 0); m.mesh.lathe({ x, z, sides: m.level > 2 ? 10 : 5, rings: [[r * 1.7, y - 0.1], [r, y + high * 0.25], [r, y + high * 0.5], [r * 1.55, y + high * 0.52], [r * 1.55, y + high * 0.95], [0.01, y + high]], ...look });
}

// A roof's slope carried on past its eave from u0 to u1, over a balcony or a door: from [o, y] on the slope to [o, y] at its own edge; slates: settings of `slated`, cover: what it is further off; board: the painted boards along its edge and up its sides (Lobster and Oyster, P1271).
export function eaveOver(m, f, { u0, u1, from: [o0, y0], to: [o1, y1], slates, cover, board, deep = 0.18, soffit = SOFFIT, spout = BLACK, seed = 1 }) {
  const way = Math.sign(o1 - o0), T = 0.05, p = [o0, y0], q = [o1, y1]; if (m.level > 2) slated(m, f, { left: () => u0, right: () => u1, top: p, foot: q, ...slates, seed }); else m.flat(f, [[u0, ...p], [u1, ...p], [u1, ...q], [u0, ...q]], [0, way * (y0 - y1), Math.abs(o1 - o0)], { ...cover, whole: true });
  m.flat(f, [[u0, o0, y0 - T - deep], [u1, o0, y0 - T - deep], [u1, o1, y1 - T - 0.03], [u0, o1, y1 - T - 0.03]], [0, 0, -1], soffit); eaveBoards(m, f, u0, u1, o1, y1, { deep, inn: 0.04, look: board, spout, way });
  for (const [u, s] of [[u0, -1], [u1, 1]]) for (const k of [s, -s]) m.flat(f, [[u + k * 0.012, o0, y0 + 0.02], [u + k * 0.012, o1, y1 + 0.02], [u + k * 0.012, o1, y1 - deep], [u + k * 0.012, o0, y0 - deep]], [k, 0, 0], board);
}

// A roof planted with stonecrop: low mats of green, rust and straw over the whole slope, from o0 to o1 at the height y(u), patched by luck (the extension of the old fire station on Porthcressa, P1430).
export function livingRoof(m, f, { u0, u1, o0, o1, y, tones = [0x62633b, 0x69673d, 0x706842, 0x5d6039, 0x776d47], cell = 0.36, seed = 1 }) {
  const fine = m.level > 1, n = fine ? Math.round((u1 - u0) / cell) : 1, k = fine ? Math.round((o1 - o0) / cell) : 1, P = (i, j) => { const u = u0 + ((u1 - u0) * i) / n, rim = !i || !j || i === n || j === k; return [u, o0 + ((o1 - o0) * j) / k, y(u) + (rim || !fine ? 0 : 0.05 * chance(i * 3.1 + j * 7.3 + seed))]; }, way = [0, 0, 1];
  for (let i = 0; i < n; i++) for (let j = 0; j < k; j++) { const c = of('render', tones[fine ? Math.floor(chance(i * 5.1 + j * 2.9 + seed) * tones.length) : 0]); m.flat(f, [P(i, j), P(i + 1, j), P(i + 1, j + 1)], way, { ...c, whole: true }); m.flat(f, [P(i, j), P(i + 1, j + 1), P(i, j + 1)], way, { ...c, whole: true }); }
}

const WAVE_METAL = gloss(0x757c7e, 'grey'), WAVE_GAP = of('render', 0x262b2b), WAVE_SOFFIT = of('render', 0xe3e1d4);
// The line of a roof that runs in a wave, smooth through its measured places [o, y], from the largest o to the smallest: n places on it to a stretch, each [o, y, the way straight up from it in o, in y].
const waveLine = (line, n) => { const out = [], at = (i) => line[Math.max(0, Math.min(line.length - 1, i))]; for (let i = 0; i < line.length - 1; i++) for (let j = 0; j < n + (i === line.length - 2 ? 1 : 0); j++) { const t = j / n, [a, b, c, d] = [at(i - 1), at(i), at(i + 1), at(i + 2)], v = (k) => 0.5 * (2 * b[k] + (c[k] - a[k]) * t + (2 * a[k] - 5 * b[k] + 4 * c[k] - d[k]) * t * t + (3 * b[k] - a[k] - 3 * c[k] + d[k]) * t ** 3), w = (k) => 0.5 * (c[k] - a[k] + 2 * (2 * a[k] - 5 * b[k] + 4 * c[k] - d[k]) * t + 3 * (3 * b[k] - a[k] - 3 * c[k] + d[k]) * t * t), l = Math.hypot(w(0), w(1)); out.push([v(0), v(1), w(1) / l, -w(0) / l]); } return out; };
// How high the underside of a `waveRoof` is at o, for the walls beneath it: waveUnder(line, deep)(o).
export const waveUnder = (line, deep = 0.63) => { const P = waveLine(line, 6).map(([o, y, a, b]) => [o - a * deep, y - b * deep]); return (o) => { for (let i = 1; i < P.length; i++) if (o >= P[i][0]) { const [a, p] = P[i - 1], [b, q] = P[i]; return o >= a ? p : q + ((p - q) * (o - b)) / (a - b); } return P.at(-1)[1]; }; };
// A roof that rises and falls in one wave from front to back under a deep edge of grey metal: a broad band whose two ends are rolled round, a dark groove, and a second band under it a little set in; turf of stonecrop lies sunk between the edges (the Tourist Information Centre, P1611, P1612, P447). line: places [o, y] of the edge's top from the front to the back, where the
// rolls begin; bands: how deep each band is; rim: how broad the metal is on top; sink: how far the turf lies below it; joints: how far apart its sheets meet; tones: the turf's colours; cell: a patch of it.
export function waveRoof(m, f, { u0, u1, line, bands: [A, B] = [0.33, 0.28], rim = 0.26, sink = 0.26, joints = 3, metal = WAVE_METAL, groove = WAVE_GAP, soffit = WAVE_SOFFIT, tones = [0x6b563f, 0x75604a, 0x664f39, 0x6c5f40, 0x635a3b, 0x7d684c], cell = 0.34, seed = 1 }) {
  const near = m.level > 2, fine = m.level > 1, P = waveLine(line, near ? 5 : fine ? 2 : 1), n = P.length - 1, r = A / 2, G = near ? 0.022 : 0, off = (i, d, e = 0) => [P[i][0] - P[i][2] * d + e * P[i][3], P[i][1] - P[i][3] * d - e * P[i][2]], deep = A + G + B, sheets = near ? Math.max(1, Math.round((u1 - u0) / joints)) : 1, whole = (l) => ({ ...l, whole: true });
  const IN = 0.16, low = (i, d) => off(i, d, i === 0 ? -IN : i === n ? IN : 0), strip = (u, way, d0, d1, look, at = off) => { for (let i = 0; i < n; i++) m.flat(f, [[u, ...at(i, d0)], [u, ...at(i + 1, d0)], [u, ...at(i + 1, d1)], [u, ...at(i, d1)]], [way, 0, 0], whole(look)); }, across = (a, b, i, d0, d1, out, look, at = off) => m.flat(f, [[a, ...at(i, d0)], [b, ...at(i, d0)], [b, ...at(i + 1, d1)], [a, ...at(i + 1, d1)]], out, whole(look));
  const k = near ? 10 : fine ? 5 : 3, roll = (end, j, R = r) => { const t = (j / k) * Math.PI, e = end ? -1 : 1, c = off(end, r), [, , a, b] = P[end]; return [c[0] + a * Math.cos(t) * R + e * b * Math.sin(t) * R, c[1] + b * Math.cos(t) * R - e * a * Math.sin(t) * R, a * Math.cos(t) + e * b * Math.sin(t), b * Math.cos(t) - e * a * Math.sin(t)]; };
  for (const [u, way] of [[u1, 1], [u0, -1]]) { strip(u, way, 0, A, metal); strip(u - way * 0.015, way, A + G, deep, metal, low); if (near) strip(u - way * 0.028, way, A - 0.06, A + G + 0.06, groove, low); if (m.level >= 1) for (const end of [0, n]) m.flat(f, Array.from({ length: k + 1 }, (_, j) => [u, ...roll(end, j).slice(0, 2)]), [way, 0, 0], whole(metal)); }
  for (const end of [0, n]) { const e = end ? -1 : 1; // the two rolled eaves, sheet by sheet, and the band under each
    for (let s = 0; s < sheets; s++) { const a = u0 + ((u1 - u0) * s) / sheets + (s ? 0.004 : 0), b = u0 + ((u1 - u0) * (s + 1)) / sheets - (s < sheets - 1 ? 0.004 : 0), pts = [], ns = [], uv = [], tri = []; for (let j = 0; j <= k; j++) { const [o, y, p, q] = roll(end, j), N = [f.n[0] * p, q, f.n[1] * p]; for (const u of [a, b]) { pts.push(f.at(u, o, y)); ns.push(N); uv.push([u, (j / k) * A * 1.57]); } }
      for (let j = 0; j < k; j++) { const q = [2 * j, 2 * j + 1, 2 * j + 3, 2 * j + 2], [p0, p1, p2] = q.map((i) => pts[i]), x = p1.map((v, i) => v - p0[i]), y = p2.map((v, i) => v - p0[i]), c = [x[1] * y[2] - x[2] * y[1], x[2] * y[0] - x[0] * y[2], x[0] * y[1] - x[1] * y[0]], turn = c[0] * ns[q[0]][0] + c[1] * ns[q[0]][1] + c[2] * ns[q[0]][2] > 0; tri.push(...(turn ? [q[0], q[1], q[2], q[0], q[2], q[3]] : [q[0], q[2], q[1], q[0], q[3], q[2]])); }
      m.mesh.patch(pts, ns, pts.map(() => metal.color), uv, tri, metal.layer); m.flat(f, [[a, ...low(end, A - 0.02)], [b, ...low(end, A - 0.02)], [b, ...low(end, deep)], [a, ...low(end, deep)]], [0, e, 0], whole(metal)); if (near && s) m.flat(f, [[a - 0.01, ...low(end, A)], [a + 0.006, ...low(end, A)], [a + 0.006, ...low(end, deep)], [a - 0.01, ...low(end, deep)]].map(([u, o, y]) => [u, o + e * 0.003, y]), [0, e, 0], groove); }
    m.flat(f, [[u0, ...off(end, A - 0.004)], [u1, ...off(end, A - 0.004)], [u1, ...low(end, A - 0.004)], [u0, ...low(end, A - 0.004)]], [0, 0, -1], whole(groove)); }
  for (let i = 0; i < n; i++) across(u0 + 0.02, u1 - 0.02, i, deep, deep, [0, 0, -1], soffit, low);
  if (near) for (const [u, way] of [[u1, 1], [u0, -1]]) { let run = 0; for (let i = 1; i < n; i++) { run += Math.hypot(P[i][0] - P[i - 1][0], P[i][1] - P[i - 1][1]); if (run < joints * 0.9) continue; run = 0; const [o, y] = P[i], t = [P[i][3] * 0.006, -P[i][2] * 0.006]; for (const [d0, d1, x] of [[0, A, 0.002], [A + G, deep, -0.013]]) { const a = off(i, d0), b = off(i, d1); m.flat(f, [[u + way * x, a[0] - t[0], a[1] - t[1]], [u + way * x, a[0] + t[0], a[1] + t[1]], [u + way * x, b[0] + t[0], b[1] + t[1]], [u + way * x, b[0] - t[0], b[1] - t[1]]], [way, 0, 0], groove); } } }
  // on top: the metal's rim all round, its inner side, and the turf
  const C = fine ? Math.round((u1 - u0 - 2 * rim) / (near ? cell : cell * 2.6)) : 1, up = [0, 0, 1], top = (i, d = 0) => off(i, d), bed = near || fine ? sink : 0.02, a = u0 + rim, b = u1 - rim; for (let i = 0; i < n; i++) { across(u0, a, i, 0, 0, up, metal, top); across(b, u1, i, 0, 0, up, metal, top); if (fine) for (const [u, way] of [[a, 1], [b, -1]]) m.flat(f, [[u, ...off(i, 0)], [u, ...off(i + 1, 0)], [u, ...off(i + 1, sink)], [u, ...off(i, sink)]], [way, 0, 0], whole(metal)); }
  const turf = near ? waveLine(line, Math.max(2, Math.round(1.05 / cell))) : P, T = turf.length - 1, spot = (i, j) => { const [o, y, p, q] = turf[i], edge = !i || i === T || !j || j === C, d = bed - (edge || !near ? 0 : 0.07 * chance(i * 3.1 + j * 7.3 + seed)), jog = edge || !near ? 0 : (chance(i * 5.7 + j * 2.3 + seed) - 0.5) * cell * 0.5; return [a + ((b - a) * j) / C + jog, o - p * d, y - q * d]; };
  for (let i = 0; i < T; i++) for (let j = 0; j < C; j++) { const wave = 0.5 + 0.5 * Math.sin(i * 0.55 + seed) * Math.cos(j * 0.37 + i * 0.2), c = of('render', tones[fine ? Math.min(tones.length - 1, Math.floor((0.55 * wave + 0.45 * chance(i * 5.1 + j * 2.9 + seed)) * tones.length)) : 1]); m.flat(f, [spot(i, j), spot(i, j + 1), spot(i + 1, j + 1)], up, whole(c)); m.flat(f, [spot(i, j), spot(i + 1, j + 1), spot(i + 1, j)], up, whole(c)); }
  if (fine) for (const i of [0, n]) m.flat(f, [[a, ...off(i, 0)], [b, ...off(i, 0)], [b, ...off(i, sink)], [a, ...off(i, sink)]], [0, i ? 1 : -1, 0], whole(metal));
}

const SLAKED = [0xb9b29c, 0xa39b86, 0xc7c1ad, 0x8f8874].map((c) => of('concrete', c));
// A hip between two slopes bedded in old white mortar with a broken edge, a row of pale lumps and slips no two alike (Covean Cottage, P630), from its head to its foot, both [u, o, y].
export function mortaredHip(m, f, a, b, { wide = 0.16, seed = 1 } = {}) {
  if (m.level < 2) return; const d = a.map((v, i) => b[i] - v), L = Math.hypot(...d), n = m.level > 2 ? Math.round(L / 0.1) : 1, l = Math.hypot(d[0], d[1]), side = [-d[1] / l, d[0] / l], at = (t, e, h) => [a[0] + d[0] * t + side[0] * e, a[1] + d[1] * t + side[1] * e, a[2] + d[2] * t + h];
  for (let i = 0; i < n; i++) { const r = (k) => chance(seed + i * 3.1 + k * 7.7), t = i / n, v = (i + 0.94) / n, w = wide * (0.55 + 0.7 * r(1)), q = wide * (0.5 + 0.7 * r(2)), h = 0.045 + 0.05 * r(3), look = SLAKED[Math.floor(r(4) * 4)], p = [at(t, w, -0.05), at(v, w * 0.9, -0.05), at(v, 0.02, h), at(t, 0.02, h * 0.8)], s = [at(t, -q, -0.05), at(v, -q * 0.9, -0.05), at(v, 0.02, h), at(t, 0.02, h * 0.8)];
    m.flat(f, p, [side[0], side[1], 1], look); m.flat(f, s, [-side[0], -side[1], 1], tint(look, i)); m.flat(f, [at(v, w * 0.9, -0.05), at(v, 0.02, h), at(v, -q * 0.9, -0.05)], [d[0], d[1], 0], tint(look, i, 0.5)); }
}

const CURB = of('render', 0x8f8d87), SKY = gloss(0x232f44, 'grey'), DULLED = gloss(0x6d4c41, 'brown', 170);
// Small lights bolted over a roof of cement sheets in one long row, each a sheet of glass on a raised kerb (the long shed at Old Town, P701). at: [u0, u1] of each; top, foot: [o, y] of the ROOF at the row's upper and lower edge; up: how high the kerb; dull: numbers of
// those whose glass is a brown sheet in its place.
export function raisedLights(m, f, { at, top: [o0, y0], foot: [o1, y1], up = 0.16, look = CURB, glass = SKY, dull = [] }) {
  const L = Math.hypot(o1 - o0, y1 - y0), s = Math.sign(o1 - o0), n = [0, ((y0 - y1) / L) * s, Math.abs(o1 - o0) / L], P = (u, t, h) => [u, o0 + (o1 - o0) * t + n[1] * h, y0 + (y1 - y0) * t + n[2] * h], g = 0.05 / L;
  at.forEach(([a, b], i) => {
    const pane = dull.includes(i) ? DULLED : glass; if (m.level < 1) { m.flat(f, [P(a, 0, 0.1), P(b, 0, 0.1), P(b, 1, 0.1), P(a, 1, 0.1)], n, pane); return; }
    m.flat(f, [P(a, 0, up), P(b, 0, up), P(b, 1, up), P(a, 1, up)], n, look); m.flat(f, [P(a + 0.05, g, up + 0.008), P(b - 0.05, g, up + 0.008), P(b - 0.05, 1 - g, up + 0.008), P(a + 0.05, 1 - g, up + 0.008)], n, pane);
    for (const [t, d] of [[0, -s], [1, s]]) m.flat(f, [P(a, t, 0), P(b, t, 0), P(b, t, up), P(a, t, up)], [0, d, 0], look); for (const [u, d] of [[a, -1], [b, 1]]) m.flat(f, [P(u, 0, 0), P(u, 1, 0), P(u, 1, up), P(u, 0, up)], [d, 0, 0], look);
  });
}
// The round cap of a drain's vent low on a slope of tiles, the slope's height there y (Old Town, P1073).
export const roofCap = (m, f, u, o, y, look = gloss(0xc9cac6)) => { if (m.level < 2) return; const [x, , z] = f.at(u, o, 0); m.mesh.lathe({ x, z, sides: m.level > 2 ? 12 : 6, rings: [[0.07, y - 0.1], [0.065, y + 0.14], [0.13, y + 0.15], [0.14, y + 0.2], [0.1, y + 0.25], [0.001, y + 0.27]], ...look }); };

const PALE_FELT = of('concrete', 0xb9bbb8), METAL_EDGE = gloss(0x70767b, 'grey');
// A flat roof of pale felt from (u0, o0) to (u1, o1), its top at y, with a thin metal edge standing a little proud of the walls (Godolphin House, P43). sides: [front, back, left, right], those that have the edge; high: of the edge.
export function edgedFelt(m, f, { u0, u1, o0, o1, y, look = PALE_FELT, edge = METAL_EDGE, high = 0.11, over = 0.04, sides = [true, true, true, true] }) {
  m.flat(f, [[u0, o0, y - 0.03], [u1, o0, y - 0.03], [u1, o1, y - 0.03], [u0, o1, y - 0.03]], [0, 0, 1], look);
  const strip = [[u0 - over, u1 + over, o1 - 0.08, o1 + over], [u0 - over, u1 + over, o0 - over, o0 + 0.08], [u0 - over, u0 + 0.08, o0 + 0.08, o1 - 0.08], [u1 - 0.08, u1 + over, o0 + 0.08, o1 - 0.08]];
  if (m.level > 0.5) strip.forEach((s, i) => sides[i] && m.box(f, ...s, y - high, y, edge, { back: true, under: true }));
}

// A flat felt roof on a house of any plan that bulges outward, its edge standing out over the walls: a painted board all round, a thin dark edge on it, boards under it (the curved shop in Hugh Town, P45). plan: [x, z] places, each wall's left end first as seen from outside;
// out: how far it stands over the walls, one number or one a wall; y0, y1: foot of the board and top of the felt; rim: how much of that is the dark edge.
export function overhungLid(m, plan, { out, y0, y1, rim = 0.08, look = gloss(0x8a5548, 'brown'), edge = of('concrete', 0x41484c), felt = of('concrete', 0x7d8284), under = look }) {
  const n = plan.length, far = (i) => (typeof out === 'number' ? out : out[i]), G = plan.map((p, i) => between(p, plan[(i + 1) % n]).f), lid = new Frame(0, 0, 1, 0), c = plan.reduce((s, p) => [s[0] + p[0] / n, s[1] + p[1] / n], [0, 0]);
  const tip = plan.map((p, i) => { const a = G[(i + n - 1) % n], b = G[i], A = far((i + n - 1) % n), B = far(i), d = a.n[0] * b.n[1] - a.n[1] * b.n[0]; return Math.abs(d) < 0.02 ? [p[0] + b.n[0] * B, p[1] + b.n[1] * B] : [p[0] + (A * b.n[1] - B * a.n[1]) / d, p[1] + (B * a.n[0] - A * b.n[0]) / d]; });
  tip.forEach((a, i) => {
    const b = tip[(i + 1) % n], p = plan[i], q = plan[(i + 1) % n], way = [G[i].n[0], G[i].n[1], 0], up = y1 - rim;
    m.flat(lid, [[...c, y1], [...a, y1], [...b, y1]], [0, 0, 1], felt); m.flat(lid, [[...a, y0], [...b, y0], [...b, up], [...a, up]], way, { ...look, whole: true }); m.flat(lid, [[...a, up], [...b, up], [...b, y1], [...a, y1]], way, { ...edge, whole: true }); // whole: kept from afar, thin as they are
    if (far(i) > 0.02) m.flat(lid, [[...p, y0], [...q, y0], [...b, y0], [...a, y0]], [0, 0, -1], under);
  });
}

// An old roof that has sunk, or whose ridge runs downhill: all that `draw` adds to the building is moved up or down by shift(u, o, y) metres, u and o being those of f.
export function sunk(m, f, shift, draw) {
  const from = m.mesh.vertices, mesh = m.mesh, poly = mesh.poly, far = (p, q) => Math.hypot(p[0] - q[0], p[1] - q[1], p[2] - q[2]), on = (p, q, k) => p.map((v, i) => v + (q[i] - v) * k);
  mesh.poly = function (p, look) { // a long piece is drawn in strips, or two flat triangles of it would stand out through what bends
    const k = p.length === 4 ? Math.max(far(p[0], p[1]), far(p[3], p[2])) : 0, s = k > 1.5 ? p : p.length === 4 && Math.max(far(p[1], p[2]), far(p[0], p[3])) > 1.5 ? [p[1], p[2], p[3], p[0]] : null; if (!s) return poly.call(mesh, p, look);
    for (let i = 0, n = Math.ceil(Math.max(far(s[0], s[1]), far(s[3], s[2])) / 1.3); i < n; i++) poly.call(mesh, [on(s[0], s[1], i / n), on(s[0], s[1], (i + 1) / n), on(s[3], s[2], (i + 1) / n), on(s[3], s[2], i / n)], { ...look, whole: true });
  };
  try { draw(); } finally { delete mesh.poly; } const P = mesh.position;
  for (let i = from; i < mesh.vertices; i++) { const x = P[i * 3] - f.x, z = P[i * 3 + 2] - f.z; P[i * 3 + 1] += shift(x * f.t[0] + z * f.t[1], x * f.n[0] + z * f.n[1], P[i * 3 + 1]); }
}

// White lichen in ragged flat patches on a slope of slates, as old roofs out here have it, thickest towards the eave (Glen, P1248). top, foot: [o, y] of the slope; many: patches to a square metre where it is thickest;
// thick(t): how thick it lies a share t of the way down, 0 to 1; size: [smallest, largest] across; bare: [[u0, u1], ...] stretches with little of it. Close to, and the larger ones from the middle distance.
export function slateLichen(m, f, { u0, u1, top: [oa, ya], foot: [ob, yb], many = 60, thick = (t) => Math.min(1, 0.06 + 1.2 * Math.max(0, t - 0.15)), size = [0.03, 0.15], tones = [0xd6d1c5, 0xc9c3b6, 0xe0dcd2, 0xbcb6a8], bare = [], lift = 0.05, seed = 1 }) {
  if (m.level < 2) return; const near = m.level > 2, run = Math.hypot(ob - oa, yb - ya), away = Math.sign(ob - oa) || 1, n = [0, ((ya - yb) / run) * away, Math.abs(ob - oa) / run], at = (u, v, h) => [u, oa + ((ob - oa) * v) / run + n[1] * h, ya + ((yb - ya) * v) / run + n[2] * h], looks = tones.map((h) => of('concrete', h)), all = Math.round((u1 - u0) * run * many * (near ? 1 : 0.16));
  for (let i = 0; i < all; i++) {
    const s = seed * 91.7 + i * 1.913, u = u0 + (u1 - u0) * chance(s), v = run * chance(s * 1.37 + 5), drift = 0.62 + 0.38 * Math.sin(u * 2.1 + seed) * Math.sin(u * 0.83 + v * 1.7 + seed * 2), t = thick(v / run) * drift * (bare.some(([a, b]) => u > a && u < b) ? 0.25 : 1); if (chance(s * 2.11 + 3) > t) continue;
    const r = (size[0] + (size[1] - size[0]) * chance(s * 3.3 + 1) ** 2.2) * (near ? 0.5 : 1.15), k = near ? 7 : 5, ring = Array.from({ length: k }, (_, j) => { const a = (j / k) * 6.28318, q = r * (0.55 + 0.75 * chance(s * 5.1 + j * 2.7)); return [Math.min(u1, Math.max(u0, u + Math.cos(a) * q * 1.35)), Math.min(run - 0.01, Math.max(0.02, v + Math.sin(a) * q * 0.8))]; });
    m.flat(f, ring.map(([a, b]) => at(a, b, lift + 0.002 * chance(s * 7.7))), n, looks[Math.floor(chance(s * 9.1) * looks.length)]);
  }
}

// The moulded feet of a coping, as Trinity House gave its cottages (P698): at each end of the slope a flat slab stands out past the wall on a block whose underside curves back to it. g, mid, half: as for `gableCopings`, half to the wall's own corner; y: the slab's top;
// out: how far it stands past the corner, one number or [left, right]; high: slab and moulding together; cap: the slab; inn: how far it reaches in over the slates; sides: which ends, 1 towards more u.
export function mouldedKneelers(m, g, { mid, half: wide, y, out = 0.4, high = 0.5, cap = 0.19, inn = 0.22, back = -0.32, front = 0.05, look = CAPSTONE, sides = [1, -1] }) {
  if (m.level < 1) return; const reach = out;
  for (const s of sides) {
    const out = Array.isArray(reach) ? reach[s > 0 ? 1 : 0] : reach, half = Array.isArray(wide) ? wide[s > 0 ? 1 : 0] : wide, U = (d) => mid + s * (half + d), box = (a, b, p, q, o0, o1) => block(m, g, Math.min(U(a), U(b)), Math.max(U(a), U(b)), o0, o1, p, q, look, { back: true, c: 0.012 }); box(-inn, out, y - cap, y, back, front + 0.02); if (m.level < 2) { box(-inn, out * 0.6, y - high, y - cap, back, front); continue; }
    const n = m.level > 2 ? 6 : 3, low = high - cap, line = [[out - 0.05, y - cap - low * 0.3], ...Array.from({ length: n }, (_, i) => { const t = ((i + 1) / n) * (Math.PI / 2); return [(out - 0.05) * (1 - Math.sin(t)), y - cap - low * (0.3 + 0.7 * (1 - Math.cos(t)))]; })], all = [[out - 0.05, y - cap], ...line];
    for (let i = 1; i < all.length; i++) { const [a, p] = all[i - 1], [b, q] = all[i], L = Math.hypot(b - a, q - p) || 1; m.flat(g, [[U(a), back, p], [U(a), front, p], [U(b), front, q], [U(b), back, q]], [(s * (p - q)) / L, 0, -(a - b) / L], look); for (const [o, w] of [[front, 1], [back, -1]]) m.flat(g, [[U(-inn), o, p], [U(a), o, p], [U(b), o, q], [U(-inn), o, q]], [0, w, 0], look); }
  }
}

// A wide dormer whose own slates run down from near the ridge, flatter than the roof they leave (the grey house above the White House, P1571): f looks out of it, its front at o from u0 to u1, glass in it as `holes`.
// roof: o => the height of the slope it stands on; eave: the height its slates end at, head: [o, y] where they leave the roof; look: its front and bargeboards, cheeks: its sides, cover: its slates from further off, or its sheet of lead if there are no `slates`; slates: as `slated`.
export function catslideDormer(m, f, { u0, u1, o, roof, eave, head: [oh, yh], holes, look = UPVC, cheeks, cover, slates, over = 0.14, seed = 1 }) {
  const e = o + over, k = (yh - eave) / (e - oh), y = (v) => yh - k * (v - oh), foot = roof(o) - 0.05; m.wall(f, { u0, u1, o, y0: foot, top: [[u0, y(o) - 0.08], [u1, y(o) - 0.08]], look, holes: m.level > 0.5 ? holes : [] });
  for (const [u, s] of [[u0, -1], [u1, 1]]) { m.flat(f, [[u, o, foot], [u, o, y(o) - 0.06], [u, oh, yh - 0.06]], [s, 0, 0], cheeks); m.flat(f, [[u + s * 0.1, e, eave - 0.14], [u + s * 0.1, e, eave + 0.02], [u + s * 0.1, oh, yh + 0.02], [u + s * 0.1, oh, yh - 0.14]], [s, 0, 0], look); }
  const a = u0 - 0.1, b = u1 + 0.1; m.flat(f, [[a, e, eave], [b, e, eave], [b, oh, yh], [a, oh, yh]], [0, k, 1], cover); m.flat(f, [[a, e, eave - 0.1], [b, e, eave - 0.1], [b, o, y(o) - 0.1], [a, o, y(o) - 0.1]], [0, 0, -1], look); m.box(f, a, b, e - 0.03, e, eave - 0.15, eave + 0.01, look, { under: true });
  if (slates && m.level > 2) slated(m, f, { left: () => a, right: () => b, top: [oh, yh + 0.03], foot: [e + 0.02, eave + 0.03], ...slates, seed });
}

const SKIRT_LEAD = gloss(0xd3d6d6, 'grey', 150), SKIRT_FASCIA = of('boards', 0x8f8a82), SKIRT_HIPS = [0x716a63, 0x7b736a, 0x69635d, 0x807870];
// A low hipped roof that runs round all four sides of a taller middle part and dies against its walls (the Island Hall, St Martin's, P1660). u0, u1, o0, o1: the outer walls, o0 the front; head: { u0, u1, o0, o1, y }, where it meets the middle part;
// eave: how high its lower edge lies, `over` out from the walls; lead: the strip along its head, or null; fascia: the board under the gutter, `deep`; hips: the colours of the tiles along its four hips; kind: settings of `slated`.
export function skirtRoof(m, f, { u0, u1, o0, o1, head: h, eave, over = 0.25, kind = {}, lead = SKIRT_LEAD, fascia = SKIRT_FASCIA, deep = 0.24, spout = BLACK, hips = SKIRT_HIPS, wide = 0.3, gauge = 0.21, seed = 1 }) {
  const F = four(f, u0, u1, o0, o1), S = { front: ([u, o]) => [u, o - o0], right: ([u, o]) => [-o, u - u1], back: ([u, o]) => [-u, o1 - o], left: ([u, o]) => [o, u0 - u] }, C = [[h.u0, h.o0], [h.u1, h.o0], [h.u1, h.o1], [h.u0, h.o1]];
  ['front', 'right', 'back', 'left'].forEach((name, i) => {
    const [g, a, b] = F[name], [p, q] = [C[i], C[(i + 1) % 4]].map(S[name]).sort((s, t) => s[0] - t[0]), d = p[1], run = Math.hypot(over - d, h.y - eave), side = (from, to) => (v) => from + ((to - from) * v) / run, n = [0, (h.y - eave) / run, (over - d) / run];
    slated(m, g, { left: side(p[0], a - over), right: side(q[0], b + over), top: [d, h.y], foot: [over, eave], wide, gauge, thick: 0.01, ...kind, seed: seed + i * 7 });
    m.flat(g, [[a - over, over, eave - 0.03], [b + over, over, eave - 0.03], [b, -0.02, eave - 0.03], [a, -0.02, eave - 0.03]], [0, 0, -1], SOFFIT); m.flat(g, [[a - over, over, eave - deep], [b + over, over, eave - deep], [b + over, over, eave + 0.02], [a - over, over, eave + 0.02]], [0, 1, 0], fascia);
    if (m.level > 0.5) m.box(g, a - over, b + over, over, over + 0.1, eave - 0.1, eave + 0.015, spout, { under: true });
    if (lead && m.level > 1) { const up = (k, e) => [d + (over - d) * k + n[1] * e, h.y - (h.y - eave) * k + n[2] * e], k = 0.07 / run, [x, y] = up(k, 0.045), [v, w] = up(0, 0.05); m.flat(g, [[p[0], x, y], [q[0], x, y], [q[0], v + 0.004, w], [p[0], v + 0.004, w]], n, lead); m.flat(g, [[p[0] - 0.03, d + 0.035, w - 0.01], [q[0] + 0.03, d + 0.035, w - 0.01], [q[0] + 0.03, d + 0.035, w + 0.05], [p[0] - 0.03, d + 0.035, w + 0.05]], [0, 1, 0], lead); }
    capTiles(m, f, [[u0 - over, o0 + over], [u1 + over, o0 + over], [u1 + over, o1 - over], [u0 - over, o1 - over]][i].concat(eave + 0.03), [...C[i], h.y + 0.04], { r: 0.085, long: 0.42, tones: hips, much: 0, seed: seed + i });
  });
}

const VENT_BLACK = of('concrete', 0x2c2e31);
// Small raised vents that sit over a ridge in a row, seen against the sky as so many low blocks (the Island Hall, P1660). at: where each stands along u; o, y: the ridge; fall: how steep the slopes are; wide, half, high: of each.
export function ridgeVents(m, f, at, o, y, { fall = 0.42, wide = 0.42, half = 0.2, high = 0.11, look = VENT_BLACK } = {}) {
  if (m.level < 2) return; for (const u of at) { const a = u - wide / 2, b = u + wide / 2, e = y - half * fall; for (const s of [1, -1]) { m.flat(f, [[a, o, y + high], [b, o, y + high], [b, o + s * half, e + high], [a, o + s * half, e + high]], [0, s * fall, 1], look); m.flat(f, [[a, o + s * half, e - 0.02], [b, o + s * half, e - 0.02], [b, o + s * half, e + high], [a, o + s * half, e + high]], [0, s, 0], look); } for (const [q, s] of [[a, -1], [b, 1]]) m.flat(f, [[q, o - half, e - 0.02], [q, o + half, e - 0.02], [q, o + half, e + high], [q, o, y + high], [q, o - half, e + high]], [s, 0, 0], look); }
}

// One arm of a hipped roof with its slates laid one by one: a ridge along u at [o, y], a slope to either eave [o, y], and a hip at an end where `hip` says how far in from it the ridge begins ({ left, right }). An arm without a hip at one end runs on into another arm or a `hipCorner` there (behind Ruin Beach, P1345, P1318).
// front, back: null leaves that slope out; slates, cover: as for `gabledBlock`; tones: the tiles up the hips; spout: the gutters, null for none; under: how far in from the eaves the wall stands, closed from below with `soffit`.
export function hippedArm(m, f, { u0, u1, ridge: [om, ym], front, back, hip = {}, slates, cover, tones = [0x2d3036, 0x34383f], spout = BLACK, under = 0, soffit = SOFFIT_HIPPEDROOF, seed = 1 }) {
  const near = m.level > 2, fine = m.level > 1, T = near ? 0.05 : 0.09, L = hip.left ?? 0, R = hip.right ?? 0, eave = (front ?? back)[1], W = f.back(0, 0), down = near && slates ? 0.05 : 0, lower = (e) => e && [e[0], e[1] - T - down];
  m.roof(f, { u0, u1, mid: om, ridge: ym - T - down, front: lower(front), back: lower(back), cover, eaves: 0, gutter: !!spout, spout: spout ?? BLACK, hip, tiles: null });
  if (down) {
    const lay = (g, left, right, top, foot, n) => { const run = Math.hypot(foot[0] - top[0], top[1] - foot[1]); slated(m, g, { left: (v) => left(Math.min(1, v / run)), right: (v) => right(Math.min(1, v / run)), top: [top[0], top[1] - 0.03], foot: [foot[0], foot[1] - 0.03], ...slates, seed: n }); };
    if (front) lay(f, (t) => u0 + L * (1 - t), (t) => u1 - R * (1 - t), [om, ym], front, seed); if (back) lay(W, (t) => -u1 + R * (1 - t), (t) => -u0 - L * (1 - t), [-om, ym], [-back[0], back[1]], seed + 3);
    for (const [run, u, way] of [[L, u0, -1], [R, u1, 1]]) if (run) { const { g, s } = outward(f, u, way), e = [back[0], front[0]].map((o) => s * o).sort((p, q) => p - q), c = s * om; lay(g, (t) => c + (e[0] - c) * t, (t) => c + (e[1] - c) * t, [-run, ym], [0, eave], seed + 7 * way + 20); }
  }
  if (under) { const y = eave - T - down - 0.01, strip = (a, b, c, d) => m.flat(f, [[a, c, y], [b, c, y], [b, d, y], [a, d, y]], [0, 0, -1], soffit); if (front) strip(u0, u1, front[0] - under, front[0]); if (back) strip(u0, u1, back[0], back[0] + under); if (L) strip(u0, u0 + under, back[0], front[0]); if (R) strip(u1 - under, u1, back[0], front[0]); }
  if (fine) for (const [run, u, way] of [[L, u0, -1], [R, u1, 1]]) if (run) for (const e of [front, back]) capTiles(m, f, [u, e[0], e[1] + 0.02], [u - way * run, om, ym + 0.03], { tones, much: 0, seed });
}

// The outer corner of an L-shaped roof, where the ridges of two wings meet at `at` [u, o]: one slope falls towards less u, the other behind, and a hip runs down between them to the corner of the walls (Bay House, P1219).
// side: { y: that slope's ridge, eave: [u, y] }, behind: { y, eave: [o, y] }; slates, cover: as for `gabledBlock`; tones: the tiles up the hip; spout: the gutters.
export function hipCorner(m, f, { at: [U, O], side: A, behind: B, slates, cover, tones = [0x2d3036, 0x34383f], spout = BLACK, seed = 1 }) {
  const near = m.level > 2, T = near && slates ? 0.1 : 0, ka = (A.y - A.eave[1]) / (U - A.eave[0]), kb = (B.y - B.eave[1]) / (O - B.eave[0]), top = Math.min(A.y, B.y), a = [U - (A.y - top) / ka, O - (B.y - top) / kb], b = [A.eave[0], B.eave[0]], low = Math.max(A.eave[1], B.eave[1]), on = (d) => (q) => [q[0], q[1], q[2] - d];
  const P = [[U, O, A.y], [...a, top], [...b, A.eave[1]], [b[0], O, A.eave[1]]], Q = [[U, O, B.y], [...a, top], [...b, B.eave[1]], [U, b[1], B.eave[1]]]; if (Math.hypot(a[0] - U, a[1] - O) < 0.01) { P.splice(1, 1); Q.splice(1, 1); } m.flat(f, P.map(on(T)), [-ka, 0, 1], cover); m.flat(f, Q.map(on(T)), [0, -kb, 1], cover);
  if (near && slates) {
    const { g, s } = outward(f, U, -1), W = f.back(0, 0), la = Math.hypot(U - b[0], A.y - A.eave[1]), lb = Math.hypot(O - b[1], B.y - B.eave[1]), hipO = (v) => a[1] + (b[1] - a[1]) * Math.min(1, v / la), hipU = (v) => a[0] + (b[0] - a[0]) * Math.min(1, v / lb), ends = s > 0 ? { left: hipO, right: () => O } : { left: () => -O, right: (v) => -hipO(v) };
    slated(m, g, { ...ends, top: [0, A.y - 0.03], foot: [U - b[0], A.eave[1] - 0.03], ...slates, seed }); slated(m, W, { left: () => -U, right: (v) => -hipU(v), top: [-O, B.y - 0.03], foot: [-b[1], B.eave[1] - 0.03], ...slates, ...slates.back, seed: seed + 5 });
  }
  if (m.level > 1) { capTiles(m, f, [...b, low + 0.02], [...a, top + 0.03], { tones, much: 0, seed }); const { g, s } = outward(f, b[0], -1), W = f.back(0, 0), run = (e, p, q, o, y) => (near ? gutter(m, e, Math.min(p, q), Math.max(p, q), o, y - 0.02, spout) : m.box(e, Math.min(p, q), Math.max(p, q), o, o + 0.11, y - 0.09, y - 0.01, spout, { under: true, back: true })); run(W, -U, -b[0], -b[1], B.eave[1]); run(g, s * O, s * b[1], 0, A.eave[1]); }
}

const MILKY = of('render', 0xe4e9e8);
// A strip of milky corrugated sheet let into a slope of slates from ridge to eave, to light what stands under it (the shelter on the Strand, P206, P1146). u0, u1: its sides; top, foot: [o, y] of the slates it lies on; lift: how far it stands over them. From afar it is one pale stripe.
export function milkyStrip(m, f, { u0, u1, top, foot, look = MILKY, lift = 0.045, pitch = 0.076 }) {
  const run = Math.hypot(foot[0] - top[0], top[1] - foot[1]), n = [Math.sign(foot[0] - top[0]) * (top[1] - foot[1]) / run * lift, Math.abs(foot[0] - top[0]) / run * lift], o0 = top[0] + n[0], o1 = foot[0] + n[0], y0 = top[1] + n[1], y1 = foot[1] + n[1];
  if (m.level > 2) corrugated(m, f, { u0, u1, o0, y0, o1, y1 }, look, { pitch, deep: 0.016, vary: 0.05, under: look }); else m.flat(f, [[u0, o0, y0], [u1, o0, y0], [u1, o1, y1], [u0, o1, y1]], [0, n[0], n[1]], look);
}

// A nearly flat roof leaning against a house, pale felt with a painted board round its three open edges and a boarded underside (the white house over Porthmellon, P457, P84). high: [o, y] where it meets the house; low: [o, y] of its outer edge; u0, u1: its ends; deep: the board's height; felt: what lies on it.
export function boardedLean(m, f, { u0, u1, high: [oa, ya], low: [ob, yb], deep = 0.2, board = UPVC, felt = of('concrete', 0xc4c2ba) }) {
  const s = Math.sign(ob - oa), b = { ...board, whole: true }, t = 0.02; m.flat(f, [[u0, ob, yb], [u1, ob, yb], [u1, oa, ya], [u0, oa, ya]], [0, s * (ya - yb), Math.abs(ob - oa)], { ...felt, whole: true });
  for (const [u, n] of [[u0, -1], [u1, 1]]) m.flat(f, [[u, ob, yb - deep], [u, oa, ya - deep], [u, oa, ya + t], [u, ob, yb + t]], [n, 0, 0], b);
  m.flat(f, [[u0, ob, yb - deep], [u1, ob, yb - deep], [u1, ob, yb + t], [u0, ob, yb + t]], [0, s, 0], b); m.flat(f, [[u0, ob, yb - deep], [u1, ob, yb - deep], [u1, oa, ya - deep], [u0, oa, ya - deep]], [0, 0, -1], b);
}

// The edge of a flat roof that stands out over its wall (the hospital, P33): a pale board with its soffit, a gutter on brackets along its top and a weathered kerb of felt behind that. f: the wall's frame; y: the top of the board; over: how far it stands out; deep: the board's height; up: the kerb's; ends: how far it runs on past u0 and u1, as at a corner.
export function flatEaves(m, f, u0, u1, { y, over = 0.35, deep = 0.27, up = 0.14, look = gloss(0xc6c8c6), kerb = of('concrete', 0x8b8674), spout = UPVC, ends = [0, 0] }) {
  const a = u0 - ends[0], b = u1 + ends[1]; m.box(f, a, b, -0.3, over, y - deep, y, { ...look, whole: true }, { under: true, back: true }); m.box(f, a, b, -0.3, over - 0.04, y, y + up, { ...kerb, whole: true }, { back: true });
  if (!spout) return; if (m.level > 2) gutter(m, f, a, b, over, y - 0.01, spout); else if (m.level > 1) m.box(f, a, b, over, over + 0.11, y - 0.1, y, spout, { under: true });
}

// A boarded box over a rooflight on a flat roof (the hospital, P33): white boards under a weathered lid that stands out a little, and on its front a vent with soft corners. u0..u1 by o0..o1, from y0 up to the lid's top at y1; vent: where the cowl's middle stands along u, or nothing.
export function rooflightBox(m, f, { u0, u1, o0, o1, y0, y1, vent = null, look = gloss(0xeceae2), lid = of('concrete', 0x9b9687), seed = 1 }) {
  const t = y1 - 0.13; m.box(f, u0, u1, o0, o1, y0, t, look, { back: true }); m.box(f, u0 - 0.06, u1 + 0.06, o0 - 0.06, o1 + 0.06, t, y1, { ...lid, whole: true }, { under: true, back: true });
  const sides = [[f, u0, u1, o1], [f.back(0, 0), -u1, -u0, -o0], [f.across(u0, 0, -1), o0, o1, 0], [f.across(u1, 0, 1), -o1, -o0, 0]]; sides.forEach(([g, a, b, o], i) => shiplap(m, g, { o, y0, y1: t, span: () => [a, b] }, look, { high: 0.15, thick: 0.014, seed: seed + i }));
  if (vent === null || m.level < 1) return; const r = 0.2, c = y0 + (t - y0) * 0.55, n = m.level > 2 ? 20 : 8, at = (i, k, o) => { const a = ((i + 0.5) / n) * 6.28318, q = (v) => Math.sign(v) * Math.abs(v) ** 0.5; return [vent + q(Math.cos(a)) * r * k, o1 + o, c + q(Math.sin(a)) * r * k * 1.1]; };
  m.flat(f, Array.from({ length: n }, (_, i) => at(i, 0.85, 0.14)), [0, 1, 0], lid); for (let i = 0; i < n; i++) { const a = ((i + 1) / n) * 6.28318, d = [Math.cos(a), 0, Math.sin(a)]; m.flat(f, [at(i, 1, 0), at(i + 1, 1, 0), at(i + 1, 1, 0.1), at(i, 1, 0.1)], d, lid); m.flat(f, [at(i, 1, 0.1), at(i + 1, 1, 0.1), at(i + 1, 0.85, 0.14), at(i, 0.85, 0.14)], [d[0], 0.9, d[2]], lid); }
}

// The lid and the cheeks of a long dormer that stands flush with the wall below it: the wall itself runs up through the eave to `head` and carries the windows (the gabled house by Porthcressa, P1072); f looks out of it. slope: [[o, y] of the ridge, [o, y] of the eave]; rise: how far its lid climbs for each metre back, until it meets the slope; over: how far the lid stands out; high: of its edge.
export function flushDormer(m, f, { u0, u1, o = 0, head, slope: [[mid, top], [e, ye]], rise = 0.35, over = 0.14, high = 0.13, look = UPVC, edge = UPVC, cover = DORMER_LID }) {
  const fall = (top - ye) / (e - mid), y = (v) => ye + fall * (e - v), lid = (v) => head + rise * (o - v), back = Math.max(mid, o - (head - y(o)) / (fall - rise)), p = o + over, a = u0 - over, b = u1 + over;
  for (const [u, s] of [[u0, -1], [u1, 1]]) m.flat(f, [[u, o, y(o) - 0.1], [u, o, lid(o)], [u, back, lid(back)]], [s, 0, 0], look);
  m.flat(f, [[a, p, lid(p) + high], [b, p, lid(p) + high], [b, back - 0.1, lid(back) + high * 0.5], [a, back - 0.1, lid(back) + high * 0.5]], [0, rise, 1], cover); m.flat(f, [[a, p, lid(p)], [b, p, lid(p)], [b, back, lid(back)], [a, back, lid(back)]], [0, -rise, -1], edge);
  m.flat(f, [[a, p, lid(p)], [b, p, lid(p)], [b, p, lid(p) + high], [a, p, lid(p) + high]], [0, 1, 0], { ...edge, whole: true }); for (const [u, s] of [[a, -1], [b, 1]]) m.flat(f, [[u, p, lid(p)], [u, p, lid(p) + high], [u, back, lid(back) + high * 0.5], [u, back, lid(back)]], [s, 0, 0], { ...edge, whole: true });
  if (m.level > 2) gutter(m, f, a, b, p, lid(p) + high * 0.7, edge);
}

const LAPSHADE = of('concrete', 0x77766f);
// A deep band of wide boards, each lapping the next, round a flat-roofed room under the edge of its roof (P1072). line: [u, o] places with the outside on the left hand of the way it runs when `way` is -1, on the right when it is 1; n: how many boards; lean: how far each stands out at its foot.
export function lappedBand(m, f, line, y0, y1, { n = 3, lean = 0.025, look = UPVC, way = 1 } = {}) {
  for (let i = 1; i < line.length; i++) {
    const [A, B] = way > 0 ? [line[i - 1], line[i]] : [line[line.length - i], line[line.length - i - 1]], P = xz(f, ...A), Q = xz(f, ...B), { f: g, long } = between(P, Q), k = m.level > 1 ? n : 1, h = (y1 - y0) / k;
    for (let j = 0; j < k; j++) { const a = y0 + j * h, t = m.level > 1 ? lean : 0.02; m.flat(g, [[-t, t, a], [long + t, t, a], [long + t * 0.3, t * 0.3, a + h], [-t * 0.3, t * 0.3, a + h]], [0, 1, 0.05], look); m.flat(g, [[-t, t, a], [long + t, t, a], [long, 0, a], [0, 0, a]], [0, 0, -1], look); if (m.level > 2 && j) m.flat(g, [[0, t * 0.3 + 0.002, a - 0.012], [long, t * 0.3 + 0.002, a - 0.012], [long, t * 0.3 + 0.002, a], [0, t * 0.3 + 0.002, a]], [0, 1, 0], LAPSHADE); }
  }
}

// The ridge of a roof of wavy sheets: a roll along the top with a flange down each side, in lengths that socket into one another, and the scalloped fillers that close the waves under it (P1018). o, y: where the sheets meet; fall: how far the roof drops for each metre out; pitch: the waves'; wide: how far each flange reaches.
export function rolledRidge(m, f, u0, u1, o, y, fall, look, { r = 0.06, wide = 0.2, long = 1.8, pitch = 0.146, dark = of('render', 0x23282a), seed = 1 } = {}) {
  const near = m.level > 2, n = near ? Math.max(1, Math.round((u1 - u0) / long)) : 1, k = Math.hypot(1, fall), d = wide / k, side = (s, a, b, lift, skin) => m.flat(f, [[a, o, y + lift + 0.03], [b, o, y + lift + 0.03], [b, o + s * d, y + lift - d * fall], [a, o + s * d, y + lift - d * fall]], [0, s * fall, 1], skin);
  if (m.level < 1) { for (const s of [1, -1]) side(s, u0, u1, 0.06, { ...look, whole: true }); return; } // from afar the slopes alone leave a slit along the top
  for (let i = 0; i < n; i++) { const a = u0 + ((u1 - u0) * i) / n, b = u0 + ((u1 - u0) * (i + 1)) / n, skin = { ...look, color: look.color.map((v) => v * (0.9 + 0.2 * chance(seed + i * 3.1))) }; for (const s of [1, -1]) side(s, a, b, 0.06, skin);
    if (m.level < 2) continue; m.mesh.bar(f.at(a, o, y + 0.085), f.at(b, o, y + 0.085), r, skin, near ? 10 : 5); if (near && i) { m.mesh.bar(f.at(a - 0.05, o, y + 0.085), f.at(a + 0.05, o, y + 0.085), r + 0.008, skin, 10); for (const s of [1, -1]) side(s, a - 0.05, a + 0.05, 0.068, skin); } }
  if (!near) return; const c = Math.round((u1 - u0) / pitch), w = (u1 - u0) / c; // each filler hangs over the trough between two waves
  for (let i = 0; i < c; i++) for (const s of [1, -1]) { const q = u0 + i * w, D = d + 0.045 / k, at = (u, t, h) => [u, o + s * t, y + h - t * fall]; m.flat(f, [at(q - w * 0.42, d - 0.01, 0.055), at(q + w * 0.42, d - 0.01, 0.055), at(q + w * 0.26, D, 0.05), at(q - w * 0.26, D, 0.05)].map((p) => [Math.min(u1, Math.max(u0, p[0])), p[1], p[2]]), [0, s * fall, 1], dark); }
}

// The angle that covers the end of a roof of wavy sheets, over the last wave and down the barge board, grey with orange lichen grown over it from the share `from` of the way down (P1018). u: the roof's end, way: -1 or 1, the side of it that is open; top, foot: [o, y] of the slope.
export function sheetVerge(m, f, u, way, [oa, ya], [ob, yb], { wide = 0.17, drop = 0.16, look, grown = of('concrete', 0xb9752f), from = 0.55, lift = 0.05, seed = 1 }) {
  if (m.level < 1) return; const near = m.level > 2, n = near ? Math.max(4, Math.round(Math.hypot(ob - oa, yb - ya) / 0.16)) : 2, cuts = near ? Array.from({ length: n + 1 }, (_, i) => i / n) : [0, Math.min(1, from), 1], e = u + way * 0.03, out = Math.sign(ob - oa), P = (x, t, h) => [x, oa + (ob - oa) * t, ya + (yb - ya) * t + h];
  for (let i = 0; i < n; i++) { const a = cuts[i], b = cuts[i + 1], t = (a + b) / 2; if (b - a < 0.01) continue; const much = near ? Math.min(0.95, Math.max(0, (t - from) * 7 + 0.5) * (0.7 + 0.5 * chance(seed + i * 2.3)) + 0.12 * chance(seed + i * 5.1)) : i, skin = { ...look, color: look.color.map((v, c) => v + (grown.color[c] - v) * much), whole: true };
    m.flat(f, [P(u - way * wide, a, lift), P(e, a, lift), P(e, b, lift), P(u - way * wide, b, lift)], [0, (ya - yb) * out, Math.abs(ob - oa)], skin); m.flat(f, [P(e, a, lift), P(e, b, lift), P(e, b, lift - drop), P(e, a, lift - drop)], [way, 0, 0], skin); }
}

const STEP_FELT = of('concrete', 0x9da3a8), STEP_SLOPE = of('concrete', 0x77797a), STEP_BOARD = of('concrete', 0x57524e), STEP_HUNG = of('slate', 0x777976);
// A roof in two parts, as houses of about 1960 have: flat over the front rooms, then up a step that is a row of windows, and from its head a single slope down to the back (the pink terrace on the Strand, P131, P597). f: the front's frame. u0, u1: this stretch of it; front: [o, y] of the flat part's edge at the wall, y its top; step: [o, y] the face with the windows and the top of its roof; back: [o, y] the foot of the slope;
// eave: how far the flat part stands out over the front; holes: the openings in the step; hung: what it is faced with; ends: [left, right], the board along a free end, null where the next house joins.
export function steppedRoof(m, f, { u0, u1, front: [of0, yf], step: [os, ys], back: [ob, yb], eave = 0.36, deep = 0.2, holes = [], felt = STEP_FELT, slope = STEP_SLOPE, board = STEP_BOARD, hung = STEP_HUNG, rim = PAINTS.white, ends = [null, null] }) {
  const some = m.level > 0.5, P = { under: true, back: true }, whole = (look) => ({ ...look, whole: true }), fall = (ys - yb) / (os - ob), B = ob - 0.16, yB = yb - 0.16 * fall, F = os + 0.14, l = ends[0] ? u0 - 0.08 : u0, r = ends[1] ? u1 + 0.08 : u1;
  m.flat(f, [[l, os, yf], [r, os, yf], [r, of0 + eave, yf], [l, of0 + eave, yf]], [0, 0, 1], whole(felt)); m.flat(f, [[l, of0 - 0.1, yf - deep], [r, of0 - 0.1, yf - deep], [r, of0 + eave, yf - deep], [l, of0 + eave, yf - deep]], [0, 0, -1], whole(board)); // the felt, and the boards under what stands out
  m.flat(f, [[l, of0 + eave, yf - deep], [r, of0 + eave, yf - deep], [r, of0 + eave, yf], [l, of0 + eave, yf]], [0, 1, 0], whole(board)); if (m.level > 1) m.box(f, l, r, of0 + eave - 0.03, of0 + eave + 0.025, yf - 0.06, yf + 0.03, board, P);
  m.wall(f, { u0, u1, o: os, y0: yf - 0.05, top: [[u0, ys - 0.1], [u1, ys - 0.1]], look: hung, holes }); m.flat(f, [[l, F, ys], [r, F, ys], [r, B, yB], [l, B, yB]], [0, -fall, 1], whole(slope));
  m.flat(f, [[l, F, ys - 0.15], [r, F, ys - 0.15], [r, F, ys], [l, F, ys]], [0, 1, 0], whole(rim)); m.flat(f, [[l, B, yB - 0.16], [r, B, yB - 0.16], [r, B, yB], [l, B, yB]], [0, -1, 0], whole(board)); if (some) { m.flat(f, [[l, F, ys - 0.15], [r, F, ys - 0.15], [r, os, ys - 0.12], [l, os, ys - 0.12]], [0, 0, -1], rim); m.flat(f, [[l, B, yB - 0.16], [r, B, yB - 0.16], [r, ob, yb - 0.16], [l, ob, yb - 0.16]], [0, 0, -1], board); }
  ends.forEach((look, i) => { if (!look) return; const s = i ? 1 : -1, u = i ? r : l, line = [[of0 + eave, yf + 0.03], [os, yf + 0.03]]; for (const [[a, p], [b, q]] of [line, [[F, ys + 0.03], [B, yB + 0.03]]]) { bargeBoard(m, f, [u, a, p], [u, b, q], [s, 0, 0], whole(look), 0.22); m.flat(f, [[u, a, p + 0.02], [u, b, q + 0.02], [u - s * 0.1, b, q + 0.02], [u - s * 0.1, a, p + 0.02]], [0, 0, 1], look); } });
}

const SUNPIPE_STEEL = gloss(0xb4babd, 'grey', 170);
// A sun pipe let into a slope of slates: a collar of lead and a steel dome over it (Rowesfield, seen from behind). y: the slates' height at u, o; slope: how steep they are, rise over run; way: -1 where they fall towards less o.
export function sunPipe(m, f, u, o, y, { r = 0.22, slope = 0.7, way = 1, look = SUNPIPE_STEEL, lead = of('concrete', 0x7d8286) } = {}) {
  if (m.level < 2) return; const [x, , z] = f.at(u, o, 0), sides = m.level > 2 ? 22 : 8, a = 1.2 * r, at = (d) => y - way * slope * d + 0.045;
  m.flat(f, [[u - a, o - a, at(-a)], [u + a, o - a, at(-a)], [u + a, o + a, at(a)], [u - a, o + a, at(a)]], [0, way * slope, 1], lead);
  m.mesh.lathe({ x, z, sides, rings: [[r, y - slope * r], [r, y + 0.1], [r * 1.07, y + 0.1], [r * 1.05, y + 0.16], [r * 0.86, y + 0.25], [r * 0.5, y + 0.31], [0.001, y + 0.33]], ...look });
}

// Lead let into a wall in steps where a roof slopes up against it (Blockhouse Cottages, P1223, P1324): from a up or down to b, both [u, y] on the slates' line, on a wall at o; each step reaches one course of stones higher than the last.
export function stepFlashing(m, f, [a, ya], [b, yb], { o = 0, rise = 0.15, high = 0.2, look = of('render', 0x5c6676) } = {}) {
  if (m.level < 2) return; const n = Math.max(2, Math.round(Math.abs(yb - ya) / rise)); for (let i = 0; i < n; i++) { const p = a + ((b - a) * i) / n, q = a + ((b - a) * (i + 1)) / n, y0 = Math.min(ya + ((yb - ya) * i) / n, ya + ((yb - ya) * (i + 1)) / n), y1 = Math.max(ya + ((yb - ya) * i) / n, ya + ((yb - ya) * (i + 1)) / n); m.box(f, Math.min(p, q) - 0.02, Math.max(p, q) + 0.02, o - 0.01, o + 0.028 + 0.004 * (i % 2), y0 - 0.05, y1 + high * (0.55 + 0.1 * chance(i * 3.1 + a)), tint(look, i + a, 0.16), { under: true, back: true }); }
}

// The open gable of a cottage of about 1870 (Pentle House, P1276): painted boards in three steps hanging well out before the stone, and behind them two long timbers that cross under the ridge and run down to the eaves. f looks out of the gable.
// mid, top: the ridge; pitch: how much the roof falls a metre; left, right: how far the boards run to each side; o: the boards' face; wall: the wall's face; cross: [height of the crossing's upper edge, how steep its timbers are]; deep: the boards' height; feet: [left, right], true where the board ends in a boxed foot; soffit: what closes the space up to the wall.
export function crossedGable(m, f, { mid, top, pitch, left, right, o, wall, cross: [cy, k], deep = 0.62, beam = 0.27, feet = [true, true], look = UPVC, soffit = of('boards', 0xb9b4a8), dark = of('slate', 0x3f444a), seed = 1 }) {
  const near = m.level > 2, at = (d) => top - pitch * d, steps = near ? [[0, 0.33, 0], [0.33, 0.5, -0.035], [0.5, 1, -0.07]] : [[0, 1, 0]], W = { ...look, whole: true };
  for (const [s, L] of [[-1, left], [1, right]]) {
    const u = (d) => mid + s * d, band = (d0, d1, lo0, hi0, lo1, hi1, p, l) => m.flat(f, [[u(d0), p, lo0], [u(d1), p, lo1], [u(d1), p, hi1], [u(d0), p, hi0]], [0, 1, 0], l);
    for (const [a, b, p] of steps) { band(0, L, top - deep * b, top - deep * a, at(L) - deep * b, at(L) - deep * a, o + p, W); if (near) m.flat(f, [[u(0), o + p, top - deep * b], [u(L), o + p, at(L) - deep * b], [u(L), o + p - 0.06, at(L) - deep * b], [u(0), o + p - 0.06, top - deep * b]], [0, 0, -1], tint(look, 3, 0.5)); }
    m.flat(f, [[u(0), o, top], [u(L), o, at(L)], [u(L), wall - 0.05, at(L)], [u(0), wall - 0.05, top]], [s * pitch, 0, 1], dark); m.flat(f, [[u(0), o - 0.1, top - 0.14], [u(L), o - 0.1, at(L) - 0.14], [u(L), wall, at(L) - 0.14], [u(0), wall, top - 0.14]], [-s * pitch, 0, -1], soffit);
    m.flat(f, [[u(L), o, at(L) - deep], [u(L), wall, at(L) - deep], [u(L), wall, at(L)], [u(L), o, at(L)]], [s, 0, 0], look); if (feet[s < 0 ? 0 : 1]) m.box(f, Math.min(u(L), u(L - 0.56)), Math.max(u(L), u(L - 0.56)), wall, o + 0.02, at(L) - 0.42, at(L) - 0.02 - (m.level > 1 ? 0 : 0.01), look, { under: true });
    const far = (top - deep * 0.9 - cy + beam * 0.5) / (pitch - k), up = (top - deep * 0.8 - cy) / (pitch + k), T = timber(f, 0xe9e8e2, 'u', seed + s), C = { ...look, color: look.color.map((v, i) => (v + T.color[i]) / 2) }, d0 = -up, d1 = Math.min(L - 0.05, far), P = o - 0.09 - (s > 0 ? 0.02 : 0), y = (d) => cy - k * d; // this timber begins over on the other side of the ridge
    band(d0, d1, y(d0) - beam, y(d0), y(d1) - beam, y(d1), P, C); if (m.level > 1) m.flat(f, [[u(d0), P, y(d0) - beam], [u(d1), P, y(d1) - beam], [u(d1), P - 0.1, y(d1) - beam], [u(d0), P - 0.1, y(d0) - beam]], [-s * k, 0, -1], tint(C, 2, 0.6));
  }
}

const GREYGREEN = of('concrete', 0x7d857c);
// A felted slope between any four corners, which need not lie in one plane: the low roofs round the house at Old Town beach (P1115), whose eave runs aslant to the wall. corners: [u, o, y] at the top left, top right, foot right and foot left, as one looks at it from its foot; laps: how far apart its sheets lap, running down it; out: [du, do], the way it falls;
// edge: the painted board along its foot, `deep` high; sides: whether the left and the right edge have one too; under: what is seen from below.
export function feltedSlope(m, f, [a, b, c, d], { out, laps = 1, look = GREYGREEN, edge = UPVC, deep = 0.16, sides = [true, true], under = of('boards', 0xb9b8b2), thick = 0.05, seed = 1 }) {
  const mid = (p, q, t) => p.map((v, i) => v + (q[i] - v) * t), up = ([u, o, y], h = thick) => [u, o, y + h], long = Math.hypot(c[0] - d[0], c[1] - d[1]), n = m.level > 2 ? Math.max(1, Math.round(long / laps)) : m.level < 1 ? 1 : 3;
  for (let i = 0; i < n; i++) { const s = i / n, t = (i + 1) / n, l = m.level > 2 ? { ...tint(look, seed + i * 3.7, 0.13), whole: true } : { ...look, whole: true }, [p, q, r, w] = [mid(a, b, s), mid(a, b, t), mid(d, c, t), mid(d, c, s)]; m.flat(f, [up(p), up(q), up(r)], [...out, 2], l); m.flat(f, [up(p), up(r), up(w)], [...out, 2], l); if (m.level > 2 && i) m.mesh.bar(f.at(...up(p, thick + 0.004)), f.at(...up(w, thick + 0.004)), 0.014, tint(look, seed + i, 0.1), 4); m.flat(f, [up(p, -0.02), up(q, -0.02), up(r, -0.02)], [0, 0, -1], under); m.flat(f, [up(p, -0.02), up(r, -0.02), up(w, -0.02)], [0, 0, -1], under); }
  for (const [p, q, way, on] of [[d, c, out, true], [a, d, [d[1] - a[1], a[0] - d[0]], sides[0]], [b, c, [b[1] - c[1], c[0] - b[0]], sides[1]]]) if (on) m.flat(f, [up(p, thick - (m.level < 1 ? Math.max(deep, 0.28) : deep)), up(q, thick - (m.level < 1 ? Math.max(deep, 0.28) : deep)), up(q, thick + 0.015), up(p, thick + 0.015)], [...way, 0], { ...edge, whole: true });
}

const BARED = [0x3d434b, 0x484f57, 0x353a41].map((h) => of('slate', h));
// Dark tongues under the ridge of a slope of slates washed with cement, where the wash has come away slate by slate and the bare ones show (the low house in Dolphin Town, P1285). top, foot: [o, y] of the slope; many: tongues to a metre; long: [shortest, longest]; each is a run of slates `wide` across in courses of `gauge`.
export function wornWash(m, f, { u0, u1, top: [oa, ya], foot: [ob, yb], many = 3, long: [short, far] = [0.12, 0.55], wide = 0.15, gauge = 0.11, tones = BARED, lift = 0.05, seed = 1 }) {
  if (m.level < 1) return; const run = Math.hypot(ob - oa, yb - ya), way = Math.sign(ob - oa) || 1, n = [0, (way * (ya - yb)) / run, Math.abs(ob - oa) / run], P = (u, v) => [u, oa + ((ob - oa) * v) / run + n[1] * lift, ya + ((yb - ya) * v) / run + n[2] * lift], k = Math.round((u1 - u0) * many * (m.level > 1 ? 1 : 0.5)), w = m.level > 1 ? wide : wide * 1.9;
  for (let i = 0; i < k; i++) { const c = (q) => chance(seed * 7.3 + i * 4.7 + q), u = u0 + w / 2 + (u1 - u0 - w) * ((i + 0.15 + 0.7 * c(1)) / k), e = 0.08 + short + (far - short) * c(2) ** 1.8, d = m.level > 1 ? Math.max(1, Math.round(e / gauge)) : 1; for (let j = 0; j < d; j++) { const a = 0.08 + ((e - 0.08) * j) / d, b = 0.08 + ((e - 0.08) * (j + 1)) / d, s = (c(3 + j) - 0.5) * wide * 0.5, h = (w / 2) * (1 - 0.45 * (j / d)) * (0.8 + 0.4 * c(9 + j)); m.flat(f, [P(u + s - h, a), P(u + s + h, a), P(u + s + h, b), P(u + s - h, b)], n, tones[(i + j) % tones.length]); } }
}

const OLD_CEMENT = of('concrete', 0x8f8f8c);
// A low hipped lid of old cement over a small store, pale and speckled with black lichen, with a thick worn edge that stands out over the walls and a dark slit under it (the store behind the phone box on St Agnes, P1638). u0..u1, o0..o1: its edge; y: its top there; rise: how much higher its middle stands; ridge: [u, u] of the two ends of its crest;
// edge: how thick it is; marks: the colours of the lichen, much: how much of the top it takes, 0 to 1; gap: how high the slit is.
export function cementLid(m, f, { u0, u1, o0, o1, y, rise = 0.3, ridge: [a, b] = [u0 + (o1 - o0) / 2, u1 - (o1 - o0) / 2], edge = 0.13, gap = 0.05, look = OLD_CEMENT, marks = [0x55544f, 0x6a6a66, 0xb7b6b0, 0x47463f], much = 0.45, seed = 1 }) {
  const mid = (o0 + o1) / 2, half = (o1 - o0) / 2, near = m.level > 2, top = (u, o) => y + rise * Math.max(0, Math.min(1, 1 - Math.abs(o - mid) / half, a > u0 ? (u - u0) / (a - u0) : 1, b < u1 ? (u1 - u) / (u1 - b) : 1)), dark = of('render', 0x1d1c1a);
  if (near) { // colour laid square by square, so that the speckle is as fine as the photograph's
    const N = Math.round((u1 - u0) / 0.045), M = Math.round((o1 - o0) / 0.045), hue = marks.map(lin), at = (i, j) => { const u = u0 + ((u1 - u0) * i) / N, o = o0 + ((o1 - o0) * j) / M; return [u, o, top(u, o) + 0.012 * (chance(seed + i * 1.7 + j * 9.3) - 0.5)]; };
    skin(m, f, N, M, at, (i, j) => { const patch = chance(seed + Math.floor(i / 5) * 3.1 + Math.floor(j / 4) * 7.9), c = chance(seed + i * 5.3 + j * 2.1); return c < much * (0.5 + patch) ? hue[Math.floor(chance(seed + i * 2.9 + j * 6.1) * hue.length)] : look.color.map((v) => v * (0.85 + 0.3 * c)); }, { out: [0, 0, 1], layer: look.layer });
  } else { const C = [[u0, o0], [u1, o0], [u1, o1], [u0, o1]].map(([u, o]) => [u, o, y]), R = [[a, mid, y + rise], [b, mid, y + rise]], tone = { ...look, color: look.color.map((v) => v * 0.88) }; m.flat(f, [C[0], C[1], R[1], R[0]], [0, -rise, half], tone); m.flat(f, [C[3], C[2], R[1], R[0]], [0, rise, half], tone); m.flat(f, [C[0], C[3], R[0]], [-rise, 0, a - u0], tone); m.flat(f, [C[1], C[2], R[1]], [rise, 0, u1 - b], tone); }
  const n = near ? 1 : 0; for (const [p, q, r, s] of [[u0, u1, o1 - 0.07, o1], [u0, u1, o0, o0 + 0.07], [u0, u0 + 0.07, o0 + 0.07, o1 - 0.07], [u1 - 0.07, u1, o0 + 0.07, o1 - 0.07]]) { const long = q - p > s - r, L = long ? q - p : s - r, k = n ? Math.max(1, Math.round(L / 0.3)) : 1; for (let i = 0; i < k; i++) { const t = { ...look, color: look.color.map((v) => v * (0.78 + 0.3 * chance(seed + i * 3.3 + p + r))) }, [A, B, D, E] = long ? [p + (L * i) / k, p + (L * (i + 1)) / k, r, s] : [p, q, r + (L * i) / k, r + (L * (i + 1)) / k]; m.box(f, A, B, D, E, y - (m.level < 1 ? 0.28 : edge), y, t, { back: true, under: true }); } }
  if (m.level > 1) m.box(f, u0 + 0.05, u1 - 0.05, o0 + 0.05, o1 - 0.05, y - edge - gap, y - edge, dark, { back: true, under: true }); m.flat(f, [[u0, o0, y - 0.005], [u1, o0, y - 0.005], [u1, o1, y - 0.005], [u0, o1, y - 0.005]], [0, 0, -1], dark);
}

// The flat roof of a lower storey that runs out past its walls, with a deep fascia all round (the four houses on Buzza Hill, P102, P131).
// u0..u1 by o0..o1: the fascia's outside, o0 where it meets the house; y: its top; deep: how deep the fascia is; look: its paint; felt: what lies on it; drip: the metal edge along its head; sides: [left, right], whether those ends are free.
export function fasciaLid(m, f, { u0, u1, o0, o1, y, deep = 0.34, look = gloss(0xcfced2), felt = of('concrete', 0x9a978f), drip = gloss(0x8b8d90, 'grey'), sides = [true, true] }) {
  m.box(f, u0, u1, o0, o1, y - deep, y - 0.01, { ...look, whole: true }, { under: true, back: true }); m.flat(f, [[u0, o0, y], [u1, o0, y], [u1, o1, y], [u0, o1, y]], [0, 0, 1], felt);
  if (m.level < 2) return; const e = 0.025, h = 0.06;
  m.box(f, u0 - e, u1 + e, o1 - 0.05, o1 + e, y - h, y + 0.03, drip, { under: true, back: true }); if (sides[0]) m.box(f, u0 - e, u0 + 0.05, o0, o1, y - h, y + 0.03, drip, { under: true, back: true }); if (sides[1]) m.box(f, u1 - 0.05, u1 + e, o0, o1, y - h, y + 0.03, drip, { under: true, back: true });
}

const CEMENTED_BED = 0x3a2c25;
// Old red tiles that were smeared with cement to hold them, so that they show in patches: pantiles one by one close to, and from further off one slope whose every corner takes the tone of its own spot (the stone store behind the Town Hall, P1599). top, foot: [o, y]; clay, cement: their colours (hex); smeared: (u from its left end, metres down) => how much cement lies there, 0 to 1; far: [the red, the pale] they come to from afar.
export function cementedTiles(m, f, { u0, u1, top: [oa, ya], foot: [ob, yb], clay, cement, smeared, far: [red, pale], wide = 0.27, gauge = 0.3, seed = 1 }) {
  if (m.level > 2) { pantiles(m, f, { u0, u1, top: [oa, ya], foot: [ob, yb], clay, growth: cement, grown: smeared, wide, gauge, under: CEMENTED_BED, seed }); return; }
  const run = Math.hypot(ob - oa, yb - ya), up = [0, ((ya - yb) / run) * Math.sign(ob - oa), Math.abs(ob - oa) / run], fine = m.level >= 1, n = fine ? Math.max(1, Math.round((u1 - u0) / 0.45)) : 1, k = fine ? Math.max(1, Math.round(run / 0.4)) : 1;
  const at = (i, j) => [u0 + ((u1 - u0) * i) / n, oa + ((ob - oa) * j) / k, ya + ((yb - ya) * j) / k], tone = (i, j) => lin(red).map((v, q) => Math.round(v + (lin(pale)[q] - v) * 0.85 * (fine ? smeared(((u1 - u0) * i) / n, (run * j) / k) : 0.35)));
  for (let i = 0; i < n; i++) for (let j = 0; j < k; j++) { const four = [[i, j], [i + 1, j], [i + 1, j + 1], [i, j + 1]], key = new Map(four.map((c) => [f.at(...at(...c)).join(), tone(...c)])); m.flat(f, four.map((c) => at(...c)), up, { layer: LAYER.render, color: (w) => key.get(w.join()), whole: true }); }
}

const APRON = of('concrete', 0x8b9297), LID_EDGE = gloss(0xf3f4f3);
// A `boxDormer` with its sills and the strip of lead dressed over the slates below its front (the white row behind the Park, Hugh Town, P22). slope: [[o, y] of the ridge, [o, y] of the eave] as f sees them; apron: the strip's look; the rest as for `boxDormer`.
export function leadedDormer(m, f, { slope, holes = [], sill = LID_EDGE, apron = APRON, ...how }) {
  boxDormer(uncutWalls(m), f, { slope, holes, edge: LID_EDGE, cover: APRON, over: 0.12, thick: 0.14, ...how }); if (m.level < 2) return; sillsAt(m, f, how.o, holes, sill, 0.1);
  const [[a, top], [b, low]] = slope, fall = (top - low) / (b - a), y = (o) => top - fall * (o - a) + 0.05, p = how.o + 0.02, q = how.o + 0.3; m.flat(f, [[how.u0 - 0.12, p, y(p)], [how.u1 + 0.12, p, y(p)], [how.u1 + 0.12, q, y(q)], [how.u0 - 0.12, q, y(q)]], [0, fall, 1], apron);
}

const SWEPT_SLATES = [0x2f2e2f, 0x373535, 0x2a2a2c, 0x3d3a39], SWEPT_UNDER = of('boards', 0x3a3733);
// The line of a roof whose gable is one long curve, swelling at the ridge and sweeping out flat to the eaves, smooth through its measured places [u, y] from left to right; n places to a stretch, `drop` lower: the top of the wall under a `sweptRoof`.
export const sweptLine = (line, drop = 0, n = 3) => waveLine(line, n).map(([u, y]) => [u, y - drop]);
// A roof over such a gable, its ridge running along o, with no straight slope in it (the two houses on Gugh, P1666, P1667): slates laid one by one round the curve, a thin dark edge up both gables and along the eaves. line: [u, y] of the slates' face, left eave to right; o0, o1: its two ends, over: how far each stands out past the wall [at o0, at o1];
// slates: their colours as hex, `vary` how far apart two lie; cover: their look from further off; thick: how deep the edge is; verge: its look; board: a second, paler line under it on the gables, or null; stain: [hex, how much] of the weather that runs down them from the ridge.
export function sweptRoof(m, f, { line, o0, o1, over = [0.06, 0.06], slates = SWEPT_SLATES, vary = 0.2, cover = of('slate', slates[0]), wide = 0.3, gauge = 0.2, thick = 0.11, verge = BLACK, board = null, under = SWEPT_UNDER, stain = null, seed = 1 }) {
  const near = m.level > 2, fine = m.level > 1, P = waveLine(line, 10).map(([u, y]) => [u, y]), run = [0]; for (let i = 1; i < P.length; i++) run.push(run[i - 1] + Math.hypot(P[i][0] - P[i - 1][0], P[i][1] - P[i - 1][1]));
  const top = P.reduce((b, p, i) => (p[1] > P[b][1] ? i : b), 0), at = (s, lift = 0) => { let i = 1; while (i < P.length - 1 && run[i] < s) i++; const t = (s - run[i - 1]) / (run[i] - run[i - 1]), d = [P[i][0] - P[i - 1][0], P[i][1] - P[i - 1][1]], l = Math.hypot(...d); return [P[i - 1][0] + d[0] * t - (d[1] / l) * lift, P[i - 1][1] + d[1] * t + (d[0] / l) * lift]; };
  const A = o0 - over[0], B = o1 + over[1], S = slates.map(lin), old = stain && lin(stain[0]), whole = (l) => ({ ...l, whole: true }), strip = (p, q, a, b, out, look) => m.flat(f, [[p[0], a, p[1]], [q[0], a, q[1]], [q[0], b, q[1]], [p[0], b, p[1]]], out, whole(look));
  const cuts = []; for (const [from, to] of [[run[top], 0], [run[top], run.at(-1)]]) { const L = Math.abs(to - from), n = Math.max(3, Math.round(L / (near ? gauge : fine ? gauge * 3 : m.level < 1 ? L / 5 : L / 7))); for (let j = 0; j < n; j++) cuts.push([from + ((to - from) * j) / n, from + ((to - from) * (j + 1)) / n, j, n]); }
  cuts.forEach(([s, e, j, n], r) => { const p = at(s, near ? 0.004 : 0.012), q = at(e, near ? 0.02 : 0.012), way = Math.sign(e - s), out = [-(q[1] - p[1]) * way, 0, (q[0] - p[0]) * way];
    if (!fine) { strip(p, q, A, B, out, cover); return; }
    const W = near ? wide : wide * 2.4, c = Math.round((B - A) / W), edge = [A]; for (let i = near && j % 2 ? 0.5 : 1; i < c; i++) edge.push(A + ((B - A) * i) / c); edge.push(B);
    for (let i = 1; i < edge.length; i++) { const k = seed + r * 37.3 + i * 5.1, g = old ? stain[1] * Math.min(1, 0.5 + 0.9 * (chance(k + 4) - 0.2)) * (1 - j / n) : 0, tone = near ? 1 - vary / 2 + vary * chance(k) : 1, base = near ? S[Math.floor(chance(k + 1) * S.length)] : cover.color; strip(p, q, edge[i - 1] + (near ? 0.002 : 0), edge[i], out, { ...of('concrete', 0), color: base.map((v, a) => (old ? v + (old[a] - v) * g : v) * tone) }); }
    if (near) { const d = at(e, -0.004); m.flat(f, [[q[0], A, q[1]], [q[0], B, q[1]], [d[0], B, d[1]], [d[0], A, d[1]]], [way, 0, -0.3], whole(verge)); } });
  if (near) for (const [r0, r1] of [[0, run[top]], [run[top], run.at(-1)]]) for (let j = 0; j < 20; j++) { const p = at(r0 + ((r1 - r0) * j) / 20, -0.012), q = at(r0 + ((r1 - r0) * (j + 1)) / 20, -0.012); strip(p, q, A + 0.01, B - 0.01, [p[1] - q[1], 0, q[0] - p[0]], { ...cover, color: cover.color.map((v) => v * 0.75) }); } // the dark bed under the slates
  const N = near ? 44 : fine ? 22 : 10, K = Array.from({ length: N + 1 }, (_, i) => (run.at(-1) * i) / N), deep = m.level < 1 ? Math.max(0.26, thick) : thick;
  for (let i = 1; i <= N; i++) { const [a, b] = [at(K[i - 1], 0.022), at(K[i], 0.022)], [c, d] = [at(K[i - 1], -deep), at(K[i], -deep)]; for (const [o, s] of [[A, -1], [B, 1]]) { m.flat(f, [[a[0], o, a[1]], [b[0], o, b[1]], [d[0], o, d[1]], [c[0], o, c[1]]], [0, s, 0], whole(verge)); if (board && fine) { const [p, q] = [at(K[i - 1], -deep - 0.07), at(K[i], -deep - 0.07)]; m.flat(f, [[c[0], o - s * 0.02, c[1]], [d[0], o - s * 0.02, d[1]], [q[0], o - s * 0.02, q[1]], [p[0], o - s * 0.02, p[1]]], [0, s, 0], whole(board)); } } m.flat(f, [[c[0], A, c[1]], [d[0], A, d[1]], [d[0], B, d[1]], [c[0], B, c[1]]], [0, 0, -1], whole(under)); }
  for (const [s, way] of [[0, -1], [run.at(-1), 1]]) { const [p, q] = [at(s, 0.022), at(s, -deep)]; m.flat(f, [[p[0], A, p[1]], [p[0], B, p[1]], [q[0], B, q[1]], [q[0], A, q[1]]], [way, 0, 0], whole(verge)); }
}

// A wide dormer whose roof falls gently from the big roof's own ridge (the blue house above Porthcressa, P1121, P447): f looks out of it, its front at o from u0 to u1. ridge: [o, y]; eave: [o, y] of the slope it stands on; rise: how steeply its roof falls;
// holes: its windows; side: [left, right], the windows of its two cheeks, in o; over: how far its roof stands out; high: its edge boards; shut: true where it is longer than the ridge of a hipped roof, whose slopes leave its back open at each end.
export function pitchDormer(m, f, { u0, u1, o, ridge: [mid, top], eave: [e, ye], rise = 0.35, holes = [], side: cheek = [[], []], look = UPVC, edge = UPVC, cover = DORMER_LID, over = 0.16, high = 0.17, shut = false }) {
  const fall = (top - ye) / Math.abs(e - mid), w = Math.sign(o - mid), slope = (v) => top - fall * Math.abs(v - mid), lid = (v) => top + 0.05 - rise * Math.abs(v - mid), p = o + w * over, foot = slope(o) - 0.15;
  m.wall(f, { u0, u1, o, y0: foot, top: [[u0, lid(o) - high], [u1, lid(o) - high]], look, holes });
  [[u0, -1], [u1, 1]].forEach(([u, way], i) => { const { g, s } = outward(f, u, way), [a, b] = [s * mid, s * o].sort((q, r) => q - r), line = [a, b].map((q) => [q, lid(q * s) - 0.04]); m.wall(g, { u0: a, u1: b, y0: foot, top: line, look, holes: (cheek[i] ?? []).map((h) => ({ ...h, u0: Math.min(s * h.u0, s * h.u1), u1: Math.max(s * h.u0, s * h.u1) })) });
    const v = u + way * over; m.flat(f, [[v, mid, lid(mid) - high], [v, p, lid(p) - high], [v, p, lid(p)], [v, mid, lid(mid)]], [way, 0, 0], { ...edge, whole: true }); m.flat(f, [[u, mid, lid(mid) - high], [u, p, lid(p) - high], [v, p, lid(p) - high], [v, mid, lid(mid) - high]], [0, 0, -1], edge); });
  const a = u0 - over, b = u1 + over; m.flat(f, [[a, mid, lid(mid)], [b, mid, lid(mid)], [b, p, lid(p)], [a, p, lid(p)]], [0, w * rise, 1], { ...cover, whole: true }); m.box(f, a, b, Math.min(p, p - w * 0.04), Math.max(p, p - w * 0.04), lid(p) - high, lid(p) + 0.02, { ...edge, whole: true }, { under: true, back: true });
  m.flat(f, [[a, o, lid(o) - high], [b, o, lid(o) - high], [b, p, lid(p) - high], [a, p, lid(p) - high]], [0, 0, -1], edge);
  if (shut) { const g = f.back(0, 0), y = lid(mid); m.wall(g, { u0: -u1, u1: -u0, o: -mid, y0: foot, top: [[-u1, y - high], [-u0, y - high]], look }); m.flat(g, [[-b, -mid, y - high], [-a, -mid, y - high], [-a, -mid, y], [-b, -mid, y]], [0, 1, 0], { ...look, whole: true }); }
}

const HOOPED_BLUE = gloss(0x3f6a96, 'blue');
// A long low hooped cover lying on a flat roof: half a drum of smooth plastic sheet with a dull end and a flat lip down each side (two lie side by side behind Seaspray, Tresco, P1304; what they cover isn't known). It runs along u from u0 to u1, its middle at o, `wide` across, its crown `high` over the roof at y.
export function hoopedCover(m, f, { u0, u1, o, y, wide = 0.86, high = 0.34, look = HOOPED_BLUE, end = of('concrete', 0x6f7c88), lip = 0.06 }) {
  if (m.level < 1) { m.box(f, u0, u1, o - wide * 0.4, o + wide * 0.4, y, y + high * 0.85, { ...look, whole: true }, { back: true }); return; }
  const n = m.level > 2 ? 14 : 6, at = (i) => { const a = Math.PI * (1 - i / n); return [o + (Math.cos(a) * wide) / 2, y + 0.02 + Math.sin(a) * (high - 0.02)]; }, line = Array.from({ length: n + 1 }, (_, i) => at(i));
  for (let i = 0; i < n; i++) { const [p, h] = line[i], [q, k] = line[i + 1]; m.flat(f, [[u0, p, h], [u1, p, h], [u1, q, k], [u0, q, k]], [0, (p + q) / 2 - o, ((h + k) / 2 - y) * 1.6], { ...look, whole: true }); }
  for (const [u, s] of [[u0, -1], [u1, 1]]) m.flat(f, line.map(([p, h]) => [u, p, h]), [s, 0, 0], end);
  if (m.level > 2) for (const s of [-1, 1]) m.box(f, u0, u1, Math.min(o + (s * wide) / 2, o + s * (wide / 2 + lip)), Math.max(o + (s * wide) / 2, o + s * (wide / 2 + lip)), y, y + 0.022, look, { back: true });
}

// Crusts of pale lichen no bigger than a hand, scattered over a slope of concrete tiles or slates in loose groups (the back of the house behind Seaspray, Tresco, P1304). Close to only. u0, u1: its ends; top, foot: [o, y]; many: to a square metre; big: how large they grow; out: how far over the slope they lie, above the tiles' rolls.
export function roofFreckles(m, f, { u0, u1, top: [o0, y0], foot: [o1, y1], many = 6, big = 1, out = 0.055, pale = [0xc9c6bb, 0xd6d3c9, 0xb5b0a3, 0xa8a294], seed = 1 }) {
  if (m.level < 3) return; const looks = pale.map((h) => of('concrete', h)), long = Math.hypot(o1 - o0, y1 - y0), d = [(o1 - o0) / long, (y1 - y0) / long], n = [-d[1] * Math.sign(d[0]), Math.abs(d[0])];
  for (let i = 0; i < (u1 - u0) * long * many; i++) {
    const q = (k) => chance(seed * 7.3 + i * 1.37 + k * 23.1), u = u0 + 0.08 + (u1 - u0 - 0.16) * q(1), t = 0.1 + (long - 0.2) * q(2), r = (0.016 + 0.05 * q(3) ** 3) * big; if (Math.sin(u * 1.7 + seed) * Math.sin(t * 2.3 + u) < q(4) * 1.2 - 0.8) continue;
    m.flat(f, Array.from({ length: 6 }, (_, j) => { const a = (j / 6) * 6.2832, e = r * (0.6 + 0.7 * q(6 + j)), s = t + e * 1.2 * Math.sin(a); return [u + e * Math.cos(a), o0 + d[0] * s + n[0] * out, y0 + d[1] * s + n[1] * out]; }), [0, n[0], n[1]], looks[i % looks.length]);
  }
}

// One flat face of wavy or ribbed sheets cut aslant at its sides, as at the hip of a big shed (behind the Flying Boat houses, P1260): left and right are where its sides run, a share t of the way from `top` to `foot` ([o, y]) down, as `tileSlope` has them, and straight. waves: pitch, deep, vary, hollow as in `corrugated`.
export function sheetFace(m, f, { left, right, top: [o0, y0], foot: [o1, y1] }, look, { pitch = 0.2, deep = 0.035, vary = 0.1, hollow = 0.2, seed = 1 } = {}) {
  const long = Math.hypot(o1 - o0, y1 - y0), s = Math.sign(o1 - o0), up = [((y0 - y1) / long) * s, Math.abs(o1 - o0) / long], P = (u, t, h) => [u, o0 + (o1 - o0) * t + up[0] * h, y0 + (y1 - y0) * t + up[1] * h], [a, b, c, d] = [left(0), right(0), right(1), left(1)], face = (h, n, skin) => m.flat(f, [P(a, 0, h), P(b, 0, h), P(c, 1, h), P(d, 1, h)], n, skin);
  face(-0.03, [0, -up[0], -up[1]], of('concrete', 0x3f3d39)); if (m.level < 2) { face(deep, [0, ...up], { ...look, whole: true }); return; } face(0, [0, ...up], tint(look, 0.1, 0.5));
  const start = (u) => Math.min(1, Math.max(0, u < a ? (u - a) / (d - a) : u > b ? (u - b) / (c - b) : 0)), n = Math.round((c - d) / pitch), w = (c - d) / n, S = m.level > 2 ? 4 : 2;
  for (let i = 0; i < n; i++) { const tone = (1 - vary / 2 + vary * chance(Math.floor(i / 5) + seed * 13.7)) * (0.97 + 0.06 * chance(i + seed)); for (let k = 0; k < S; k++) {
    const h = (q) => (deep / 2) * (1 - Math.cos((q / S) * 6.2832)), p = d + (i + k / S) * w, q = d + (i + (k + 1) / S) * w, [A, B] = [start(p), start(q)], low = (S < 4 ? k : k === 0 || k === 3) ? 1 - hollow : 1; if (A > 0.999 && B > 0.999) continue; m.flat(f, [P(p, A, h(k)), P(q, B, h(k + 1)), P(q, 1, h(k + 1)), P(p, 1, h(k))], [0, ...up], { ...look, color: look.color.map((v) => Math.min(255, v * tone * low)) }); } }
}

// A dormer with a tiled roof hipped in front, whose cheeks may have windows too (the cream house below Higher Town, P1682): f looks out of it. It stands on the slope `roof`, o => height, from u0 to u1 with its face at o, from foot up to eave; top: of its ridge.
// holes: its front's; cheeks: [left, right], each a list of holes in f's own o; look: its walls; kind: the tiles, as for `tiledFace`; over: how far its eaves stand out; edge: the boards under them; deepest: how far back its ridge may run.
export function tiledHipDormer(m, f, { u0, u1, o, foot, eave, top, roof, holes = [], cheeks = [[], []], look, kind = 'brown', over = 0.18, edge = UPVC, deepest = o - 5, seed = 1 }) {
  const meets = (y) => { let a = o; while (roof(a) < y && a > deepest) a -= 0.02; return a; }, mid = (u0 + u1) / 2, half = (u1 - u0) / 2 + over, low = eave - (over * (top - eave)) / half, p = meets(eave), q = meets(top) - 0.05, z = o + over, tip = [mid, z - half, top], wall = (g, w) => m.wall(g, { ...w, look });
  wall(f, { u0, u1, o, y0: foot, top: [[u0, eave], [u1, eave]], holes });
  [[u0, -1], [u1, 1]].forEach(([u, s], i) => { const { g, s: t } = outward(f, u, s), [a, b] = [t * p, t * o].sort((x, y) => x - y); wall(g, { u0: a, u1: b, y0: foot, top: [[a, eave], [b, eave]], holes: cheeks[i].map((h) => ({ ...h, u0: Math.min(t * h.u0, t * h.u1), u1: Math.max(t * h.u0, t * h.u1) })) }); });
  tiledFace(m, f, [[mid - half, z, low], [mid + half, z, low], tip], kind, seed);
  for (const s of [-1, 1]) { const e = mid + s * half; tiledFace(m, f, [[e, z, low], tip, [mid, Math.min(q, tip[1] - 0.05), top], [e, meets(low), low]], kind, seed + 5 + s); m.flat(f, [[e, meets(low), low - 0.02], [e, z, low - 0.02], [e - s * over, z, low - 0.02], [e - s * over, meets(low), low - 0.02]], [0, 0, -1], edge); if (m.level > 1) m.box(f, Math.min(e, e - s * 0.03), Math.max(e, e - s * 0.03), p, z, low - 0.13, low + 0.01, edge, { under: true, back: true }); }
  if (m.level > 1) m.box(f, mid - half, mid + half, z - 0.03, z, low - 0.13, low + 0.01, edge, { under: true, back: true });
}

// A dormer with a round head standing on a slope: a clad front whose top is a low arch, its window under it, clad cheeks, and a curved roof of lead that runs back into the slates, with an edge of lead where it meets them (the house with two bays above Old Town, P1178, P128). f looks out of it.
// mid, half: its middle and half its width; face: how far out its front stands; slope: o => the height of the roof it stands on; foot: of its front; spring, top: where the arch begins and its crown; win: { half, y0, y1, split, grid }; clad: its front and cheeks; lead: its roof; over: how far that stands out.
export function archedDormer(m, f, { mid, half, face, slope, foot, spring, top, win, clad = UPVC, lead = LEADEN, over = 0.1, lip = 0.05, seed = 1 }) {
  const n = m.level > 2 ? 14 : m.level > 1 ? 8 : 4, h = top - spring, R = (half * half + h * h) / (2 * h), A = Math.asin(Math.min(1, half / R)), arc = (r, i) => { const a = -A + (2 * A * i) / n; return [mid + Math.sin(a) * r, top - R + Math.cos(a) * r]; }, line = Array.from({ length: n + 1 }, (_, i) => arc(R, i)), out = Array.from({ length: n + 1 }, (_, i) => arc(R + lip, i));
  const meet = (y) => { let a = face, b = face - 12; for (let i = 0; i < 30; i++) { const o = (a + b) / 2; if (slope(o) < y) a = o; else b = o; } return a; }; // where the slope has risen to y
  m.wall(f, { u0: mid - half, u1: mid + half, o: face, y0: foot, top: line, look: clad, holes: [{ u0: mid - win.half, u1: mid + win.half, y0: win.y0, y1: win.y1, style: { split: win.split ?? [1 / 3, 2 / 3], ...(win.grid && { grid: win.grid }) }, make: 'casement', paint: clad, look: clad, frame: 0.06, deep: 0.06, sill: false, ajar: false, seed }] });
  for (const s of [-1, 1]) { const u = mid + s * half, b = meet(spring); m.flat(f, [[u, face, foot], [u, face, spring], [u, b, spring]], [s, 0, 0], clad); if (slope(face) < foot) m.flat(f, [[u, face, foot], [u, b, spring], [u, meet(foot), foot]], [s, 0, 0], clad); }
  for (let i = 1; i <= n; i++) { const [p, q] = [out[i - 1], out[i]], N = [(p[0] + q[0]) / 2 - mid, 0, (p[1] + q[1]) / 2 - (top - R)], back = (v) => meet(v[1]) - 0.05; m.flat(f, [[p[0], face + over, p[1]], [q[0], face + over, q[1]], [q[0], back(q), q[1]], [p[0], back(p), p[1]]], N, lead); m.flat(f, [[p[0], face + over, p[1] - 0.06], [q[0], face + over, q[1] - 0.06], [q[0], face, q[1] - 0.06], [p[0], face, p[1] - 0.06]], N.map((v) => -v), clad); const r = m.level > 1 ? 0.14 : 0.2; m.flat(f, [[p[0], face + over, p[1] - r], [q[0], face + over, q[1] - r], [q[0], face + over, q[1]], [p[0], face + over, p[1]]], [0, 1, 0], clad); if (m.level > 1) m.mesh.bar(f.at(p[0], back(p) + 0.05, p[1] + 0.02), f.at(q[0], back(q) + 0.05, q[1] + 0.02), 0.045, tint(lead, 0.05, 1.25), 5); }
  if (m.level > 1) { m.box(f, mid - half - 0.05, mid + half + 0.05, face - 0.02, face + 0.1, win.y0 - 0.12, win.y0, clad, { under: true }); for (const s of [-1, 1]) m.mesh.bar(f.at(mid + s * (half + 0.03), face, slope(face) + 0.04), f.at(mid + s * (half + 0.03), meet(spring), spring + 0.02), 0.04, tint(lead, 0.05, 1.25), 5); }
}

// A roof of rolled tiles over an L of eaves, hipped at every end: a main part u0..u1 by o0..o1 and a wing that runs on to u2, its front eave in one line with the main one (the bungalows by the airport, P510). o2: the wing's back eave; eave: the height of all of them; pitch: rise for each metre; kind, caps: as for `hippedTiles`;
// kinds: another tile for one of the faces { front, left, back, right, wingBack, wingEnd }, where lichen has taken it; hips: [look, settings of `hipTiles`]; boards, spout: the fascia and the gutter.
export function hippedEll(m, f, { u0, u1, u2, o0, o1, o2, eave, pitch, kind, kinds = {}, hips: [cap, more] = [CREST, {}], deep = 0.17, boards = UPVC, spout = UPVC, seed = 1 }) {
  const w = (u1 - u0) / 2, r = (o1 - o2) / 2, c = u0 + w, Y = eave + pitch * w, y = eave + pitch * r, A = [c, o1 - w, Y], B = [c, o0 + w, Y], V = [u1 - r, o1 - r, y], W = [u2 - r, o1 - r, y], at = (u, o) => [u, o, eave], face = (name, n, ...p) => tiledFace(m, f, p, kinds[name] ?? kind, seed + n); // V: where the wing's ridge runs into the main roof's hip
  face('front', 0, at(u0, o1), at(u1 - r, o1), V, A); face('front', 1, at(u1 - r, o1), at(u2, o1), W, V); face('left', 2, at(u0, o0), at(u0, o1), A, B); face('back', 3, at(u1, o0), at(u0, o0), B); face('right', 4, at(u1, o2), at(u1, o0), B, A, V); face('wingBack', 5, at(u2, o2), at(u1, o2), V, W); face('wingEnd', 6, at(u2, o1), at(u2, o2), W);
  const up = ([u, o, h]) => [u, o, h + 0.035], line = (p, q, i) => (m.level > 2 ? hipTiles(m, f, up(p), up(q), { look: cap, seed: seed + i, ...more }) : crest(m, f, up(p), up(q), cap, more?.r ?? 0.12)); [[at(u0, o1), A], [at(u0, o0), B], [at(u1, o0), B], [V, A], [A, B], [V, W], [at(u2, o1), W], [at(u2, o2), W]].forEach(([p, q], i) => line(p, q, i));
  if (m.level > 1) m.mesh.bar(f.at(u1, o2, eave), f.at(V[0], V[1], V[2]), 0.075, of('concrete', 0x35322e), 4); // the valley
  const edge = (g, a, b, o) => eaveBoards(m, g, a, b, o, eave, { deep, look: boards, spout }), L = f.across(u0, 0, -1), R = (u) => f.across(u, 0, 1); edge(f, u0, u2, o1); edge(f.back(0, 0), -u1, -u0, -o0); edge(f.back(0, 0), -u2, -u1, -o2); edge(L, o0, o1, 0); edge(R(u1), -o2, -o0, 0); edge(R(u2), -o1, -o2, 0);
}

// A flat roof on a house of any plan, hollow corners and all, behind a deep painted board that stands a little out over the walls (the white house near Halangy Point, P1703, P424). ring: the walls' corners [u, o], either way round; pieces: the same plan cut into rectangles [u0, u1, o0, o1];
// y0, y1: foot and top of the board; out: how far it stands out; lip: how far it stands above the felt; grime: [colours, how much 0 to 1] for what the rain leaves on it.
export function hollowLid(m, f, ring, pieces, { y0, y1, out = 0.1, lip = 0.05, look = UPVC, felt = of('concrete', 0xd9d8d4), grime = [[0x8b8984, 0x77736c], 0.4], seed = 1 }) {
  const n = ring.length, dir = ring.map((p, i) => { const q = ring[(i + 1) % n], l = Math.hypot(q[0] - p[0], q[1] - p[1]); return [(q[0] - p[0]) / l, (q[1] - p[1]) / l]; }), turn = ring.reduce((s, p, i) => { const q = ring[(i + 1) % n]; return s + p[0] * q[1] - q[0] * p[1]; }, 0) > 0 ? 1 : -1, way = dir.map(([a, b]) => [b * turn, -a * turn]), y = y1 - lip;
  const off = (d) => ring.map((p, i) => { const a = way[(i + n - 1) % n], b = way[i], k = 1 + a[0] * b[0] + a[1] * b[1]; return [p[0] + ((a[0] + b[0]) * d) / k, p[1] + ((a[1] + b[1]) * d) / k]; }), O = off(out), I = off(-0.1), W = off(-0.02), whole = { ...look, whole: true };
  for (let i = 0; i < n; i++) { const j = (i + 1) % n, N = way[i]; m.flat(f, [[...O[i], y0], [...O[j], y0], [...O[j], y1], [...O[i], y1]], [...N, 0], whole); m.flat(f, [[...O[i], y1], [...O[j], y1], [...I[j], y1], [...I[i], y1]], [0, 0, 1], whole); if (m.level > 0.5) { m.flat(f, [[...W[i], y0], [...W[j], y0], [...O[j], y0], [...O[i], y0]], [0, 0, -1], look); m.flat(f, [[...I[i], y], [...I[j], y], [...I[j], y1], [...I[i], y1]], [-N[0], -N[1], 0], look); } }
  const [tones, much] = grime, T = tones.map(lin), r = (i, j, s) => chance(i * 12.9 + j * 78.2 + (s + seed) * 37.7), soft = (u, o, s) => { const i = Math.floor(u), j = Math.floor(o), a = u - i, b = o - j, p = a * a * (3 - 2 * a), q = b * b * (3 - 2 * b); return (r(i, j, s) * (1 - p) + r(i + 1, j, s) * p) * (1 - q) + (r(i, j + 1, s) * (1 - p) + r(i + 1, j + 1, s) * p) * q; };
  const tone = (u, o) => { const t = Math.max(0, Math.min(1, (soft(u * 0.45, o * 0.45, 1) * 0.55 + soft(u * 1.3, o * 1.3, 2) * 0.35 + soft(u * 3, o * 3, 3) * 0.25 - (0.85 - much * 0.75)) * 2.6)), c = T[Math.floor(soft(u * 0.5, o * 0.5, 5) * T.length * 0.999)]; return felt.color.map((v, k) => Math.round(v + (c[k] - v) * t)); };
  const cell = m.level > 2 ? 0.3 : m.level > 1 ? 0.6 : 1e9;
  for (const [a, b, p, q] of pieces) { const U = Math.max(1, Math.round((b - a) / cell)), V = Math.max(1, Math.round((q - p) / cell)), at = (i, j) => [a + ((b - a) * i) / U, p + ((q - p) * j) / V]; for (let i = 0; i < U; i++) for (let j = 0; j < V; j++) { const four = [at(i, j), at(i + 1, j), at(i + 1, j + 1), at(i, j + 1)], key = new Map(four.map(([u, o]) => [f.at(u, o, y).join(), U * V > 1 ? tone(u, o) : felt.color.map((v, k) => Math.round(v + (T[0][k] - v) * much * 0.5))])); m.flat(f, four.map((c) => [...c, y]), [0, 0, 1], { ...felt, color: (w) => key.get(w.join()), whole: true }); } }
}

// A small domed vent on a flat roof, such as stands over a bathroom (P424): a round kerb and a low cap, its middle at u, o; y: the roof.
export const domedVent = (m, f, u, o, y, r = 0.16, look = gloss(0xe6e6e2), high = 0.22) => { if (m.level < 2) return; const [x, z] = xz(f, u, o); m.mesh.lathe({ x, z, sides: m.level > 2 ? 14 : 6, rings: [[r * 0.72, y - 0.02], [r * 0.72, y + high * 0.55], [r, y + high * 0.55], [r * 0.92, y + high * 0.75], [r * 0.5, y + high * 0.95], [0.001, y + high]], ...look }); };

const SKIRT = gloss(0xeeefec);
// The white skirt under a small dormer, spreading over the tiles from its sill down to the roof (Higher Town, St Martin's, P801, P1078). mid, half: the dormer; o, y: its sill; to: the o where the skirt ends; slope: [[o, y] of the ridge, [o, y] of the eave]; spread: how much wider it is at its foot.
export function dormerSkirt(m, f, { mid, half, o, y, to, slope: [[r, top], [e, ye]], spread = 0.22, look = SKIRT }) {
  const up = (v) => top + ((ye - top) * (v - r)) / (e - r) + 0.15, a = half, b = half + spread; m.flat(f, [[mid - a, o, y], [mid + a, o, y], [mid + b, to, up(to)], [mid - b, to, up(to)]], [0, 0.7, 0.7], look);
  for (const s of [-1, 1]) m.flat(f, [[mid + s * a, o, y], [mid + s * b, to, up(to)], [mid + s * a, o - 0.35, up(o - 0.35)]], [s * 0.5, 0.4, 0.7], look);
}
