// Roofs: slopes of slates and tiles with their undersides, edges, hips and boards.
import { block, chance, gutter, rolltiles } from '../kit.js';
import { lin } from '../parts.js';
import { lichen, slated } from '../recipes.js';
import { LAYER } from '../textures.js';
import { between, gloss, of } from './basics.js';

const BLACK = gloss(0x24262a, 'black');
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
export function hippedSlope(m, f, a, b, top, foot, { hips = {}, ...more }) {
  const run = Math.hypot(foot[0] - top[0], foot[1] - top[1]), inn = (h) => (v) => { if (!h) return 0; const y = top[1] + ((foot[1] - top[1]) * v) / run; return Math.max(0, (h[1] * (y - h[0])) / (top[1] - h[0])); }, l = inn(hips.left), r = inn(hips.right);
  if (m.level > 1 || (!hips.left && !hips.right)) { slated(m, f, { left: (v) => a + l(v), right: (v) => b - r(v), top, foot, ...more }); return; }
  // further off one slope with its corners cut
  const s = Math.sign(foot[0] - top[0]), at = (y) => top[0] + ((foot[0] - top[0]) * (top[1] - y)) / (top[1] - foot[1]), up = 0.03, pts = [[a + (hips.left?.[1] ?? 0), ...top], [b - (hips.right?.[1] ?? 0), ...top], ...(hips.right ? [[b, at(hips.right[0]), hips.right[0]]] : []), [b, ...foot], [a, ...foot], ...(hips.left ? [[a, at(hips.left[0]), hips.left[0]]] : [])];
  m.flat(f, pts.map(([u, o, y]) => [u, o, y + up]), [0, s * (top[1] - foot[1]), Math.abs(foot[0] - top[0])], { ...ALOFT, whole: true });
}

// The end of a half-hipped roof: the small slope that leans in over the end wall. g looks out of the end; its o runs out, so the ridge lies at -inn.
export function halfHip(m, g, [p, q], mid, y, inn, ridgeY, more) { const e = 0.03, fall = (ridgeY - y) / inn, k = (inn + e) / inn; p = mid + (p - mid) * k; q = mid + (q - mid) * k; m.flat(g, [[p, e, y - fall * e], [q, e, y - fall * e], [mid, -inn, ridgeY]], [0, fall, 1], m.level > 1 ? of('concrete', 0x35332f) : { ...ALOFT, whole: true }); if (m.level > 1) slated(m, g, { left: (v) => mid + ((p - mid) * v) / Math.hypot(inn + e, ridgeY - y + fall * e), right: (v) => mid + ((q - mid) * v) / Math.hypot(inn + e, ridgeY - y + fall * e), top: [-inn, ridgeY], foot: [e, y - fall * e], ...more }); }

// A roof slope by its corners, as photographs have them, in one piece at every distance.
export const flatSlope = (m, f, pts, look) => m.flat(f, pts, [0, 0, 1], { ...look, whole: true });

const UPVC = gloss(0xf1f2f1);
// The board under a sloping or level edge of a roof, from one corner to another, looking `out`.
export const bargeBoard = (m, f, [u, o, y], [v, p, z], out, look = UPVC, deep = 0.2) => { m.flat(f, [[u, o, y - deep], [v, p, z - deep], [v, p, z + 0.02], [u, o, y + 0.02]], out, look); if (m.level > 1) { const k = 0.16; m.flat(f, [[u, o, y - deep], [v, p, z - deep], [v - out[0] * k, p - out[1] * k, z - deep], [u - out[0] * k, o - out[1] * k, y - deep]], [0, 0, -1], look); } };

const CAPSTONE = of('concrete', 0x8f887b);
// Coping up a gable that looks along +o or -o of `g`: stones that stand over the slates, a small block at the top, one carved foot each side.
export function gableCopings(m, g, { mid, half, eave, top, thick = 0.13, back = -0.32, front = 0.05, look = CAPSTONE }) {
  const fall = (top - eave) / half; for (const s of [-1, 1]) {
    const n = m.level > 2 ? Math.max(2, Math.round(half / 0.62)) : 1; for (let i = 0; i < n; i++) { const a = (half * i) / n + (i ? 0.004 : 0), b = (half * (i + 1)) / n - 0.004, tone = 0.9 + 0.18 * chance(mid + s * 3 + i * 7.7); block(m, g, a, b, back, front, 0, thick, { ...look, color: look.color.map((v) => v * tone) }, { back: true, c: 0.014, way: ([u, o, y]) => [mid + s * u, o, top - fall * u + y] }); }
    m.box(g, Math.min(mid + s * (half - 0.14), mid + s * (half + 0.14)), Math.max(mid + s * (half - 0.14), mid + s * (half + 0.14)), back, front, eave - 0.34, eave + thick * 0.8, look, { under: true, back: true });
  }
  m.box(g, mid - 0.15, mid + 0.15, back, front, top - 0.05, top + thick + 0.12, look, { back: true });
}

// Interlocking concrete tiles, each tone with the orange of lichen over it
const KINDS = {
  brown: { far: 0x5d564e, tones: [0x5d564e, 0x59524a, 0x625a51], wide: 0.3, gauge: 0.34 },
  dark: { far: 0x3f3c39, tones: [0x45413d, 0x413e3a, 0x494540], wide: 0.3, gauge: 0.34 },
  warm: { far: 0x675f53, tones: [0x686054, 0x625a4f, 0x6e6558, 0x706450], wide: 0.36, gauge: 0.38 },
};
// One slope of rolled tiles. left, right: where its sides are, a share t of the way down from its top to its foot; kind: one of KINDS, or your own { far, tones, wide, gauge }.
export function tileSlope(m, f, { left, right, top: [o0, y0], foot: [o1, y1], kind = 'brown', seed = 1 }) {
  const K = KINDS[kind] ?? kind, long = Math.hypot(o1 - o0, y1 - y0), far = lin(K.far), at = (t) => [o0 + (o1 - o0) * t, y0 + (y1 - y0) * t], out = [0, ((y0 - y1) / long) * Math.sign(o1 - o0), Math.abs(o1 - o0) / long];
  if (m.level > 2) { const n = Math.max(1, Math.round(long / K.gauge)), u0 = Math.min(left(0), left(1)), u1 = Math.max(right(0), right(1)), t = (j) => 1 - (j + 0.5) / n; rolltiles(m, f, { u0, u1, mid: o0, ridge: y0, o: o1, y: y1, wide: K.wide, rolls: K.rolls ?? 1, courses: n, high: 0.03, tones: K.tones.map(lin), far: of('slate', K.far), from: (j) => left(t(j)), to: (j) => right(t(j)), seed, vary: 0.45 }); return; }
  const n = m.level > 1 ? Math.max(2, Math.round(long / 0.7)) : 1; for (let i = 0; i < n; i++) { const a = i / n, b = (i + 1) / n, tone = n > 1 ? 0.95 + 0.1 * ((i * 7 + seed) % 3) / 2 : 1, p = [[left(a), ...at(a)], [right(a), ...at(a)], [right(b), ...at(b)], [left(b), ...at(b)]].filter((q, k, l) => !k || Math.abs(q[0] - l[k - 1][0]) + Math.abs(q[1] - l[k - 1][1]) > 1e-3); if (p.length > 2) m.flat(f, p, out, { ...of('slate', K.far), color: far.map((v) => v * tone), whole: true }); }
}

// Slates with the grey-green and orange lichen the sea wind brings, as a cover for `roof`: their colour, the lichen's, how much of it.
export const lichenSlate = (hex, patch, much) => { const a = lin(hex), b = lin(patch), at = ([x, , z]) => { const s = Math.max(0, Math.sin(x * 1.7 + z * 0.8) * Math.sin(z * 2.2 - x * 0.5) - 0.3) * much; return a.map((v, i) => v + (b[i] - v) * s); }; return { layer: LAYER.slate, color: a, stain: at }; };

// A slope of flat concrete tiles, each course lying on the one below and showing its dark edge, lichen along the top (Santamana, P1486). P(u, k, h): the place at u, a share k down the slope, h over it; out, down: which way the slope and its edges face.
export function lappedTiles(m, f, P, { out, down, u0: a, u1: b, courses: n, hex = 0xa39d95, edge = 0x45403c }) {
  const TILE = { ...of('concrete', hex), whole: true }, GAP = of('concrete', edge);
  if (m.level < 2) { m.flat(f, [P(a, 0, 0), P(b, 0, 0), P(b, 1, 0), P(a, 1, 0)], out, TILE); return; }
  for (let i = 0; i < n; i++) { const k0 = i / n, k1 = (i + 1) / n, near = m.level > 2, N = near ? Math.round((b - a) / 0.33) : 1, t = 0.03, h0 = 0.008, h1 = 0.038; for (let j = 0; j < N; j++) { const l = a + ((b - a) * j) / N, r = a + ((b - a) * (j + 1)) / N, s = near ? 0.93 + 0.13 * chance(i * 7.7 + j * 3.1 + a) : 1, old = near && (k0 < 0.12 || l < a + 0.8) && chance(i * 3.3 + j * 9.7) < 0.55, look = old ? of('concrete', [0xa88a4c, 0xb0803c, 0x94855e][(i + j) % 3]) : { ...TILE, color: TILE.color.map((v) => v * s) }, d = near ? 0.006 * (chance(i * 5.1 + j * 1.9) - 0.5) : 0; m.flat(f, [P(l + 0.002, k0, h0), P(r - 0.002, k0, h0), P(r - 0.002, k1, h1 + d), P(l + 0.002, k1, h1 + d)], out, { ...look, whole: true }); } m.flat(f, [P(a, k1, h1 - 0.004), P(b, k1, h1 - 0.004), P(b, k1, h1 - t - 0.012), P(a, k1, h1 - t - 0.012)], down, GAP); }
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
