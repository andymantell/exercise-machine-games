// Windows, doors and what goes with them, more than kit.js has: what a wall leaves open (for the `holes` of a wall), sills, and windows with a shape of their own.
import { ashlar, block, chance, glazing, PAINTS, timber, HALL } from '../kit.js';
import { Frame, lin } from '../parts.js';
import { LAYER } from '../textures.js';
import { edged, gloss, of, paint, hexes as shades } from './basics.js';
import { slated } from '../recipes.js';
import { uprightBoards } from './walls.js';
import { writing } from './fittings.js';

const UPVC_WHITE = gloss(0xf2f3f1);
const OAK = gloss(0x866748, 'brown');
// Glazed doors or a fixed window in oak, its uprights at the shares `split`.
export const oakLight = (u0, u1, y0, y1, split = [], more) => ({ u0, u1, y0, y1, style: { split }, make: 'casement', paint: OAK, frame: 0.09, deep: 0.15, sill: false, ajar: false, ...more });

const SILL = of('slate', 0x55595c);
// A slate sill under each opening that has `ledge` (true, or a look of its own).
export const ledges = (m, g, holes, o = 0) => { for (const h of holes) if (h.ledge) m.box(g, h.u0 - 0.05, h.u1 + 0.05, o - 0.1, o + 0.05, h.y0 - 0.045, h.y0, h.ledge === true ? SILL : h.ledge, { under: true }); };

const UPVC = gloss(0xf1f2f1);
// A white plastic window standing 8 cm back; `style` as in `window`.
export const casement = (u0, u1, y0, y1, style, more) => ({ u0, u1, y0, y1, style, make: 'casement', paint: UPVC, frame: 0.065, deep: 0.08, ajar: false, sill: false, ...more });

const PALE_SILL = of('concrete', 0xb9b3a6);
// Sills under the openings `list` of a wall that stands at o.
export const sillsAt = (m, f, o, list, look = PALE_SILL, h = 0.07) => { if (m.level > 0.5) for (const w of list) m.box(f, w.u0 - 0.06, w.u1 + 0.06, o - 0.06, o + 0.06, w.y0 - h, w.y0 + 0.004, look, { under: true }); };

// What a wall leaves open for a `paintedSash`; bars: panes across and down.
export const paintedGap = (u0, u1, y0, y1, more) => ({ u0, u1, y0, y1, style: null, sill: false, deep: 0.15, bars: [2, 2], ...more });

const WHITE = PAINTS.white;
// A white sash set back in painted boards as wide as the hole, over a painted ledge: h is the `paintedGap` it stands in, o the wall, paint the boards. In h, curtains: false leaves the room behind bare, net hangs a net curtain; reveal: a look for the sides of the hole, where they are not painted as the boards are (Thatch, P1312).
export function paintedSash(m, g, h, o, paint) {
  const { u0, u1, y0, y1, bars, band = 0.06, net, curtains, tell = 0.08, reveal = paint } = h, D = o - 0.15;
  if (m.level < 2) { m.flat(g, [[u0, D + 0.03, y0], [u1, D + 0.03, y0], [u1, D + 0.03, y1], [u0, D + 0.03, y1]], [0, 1, 0], paint); m.window(g, D + 0.05, { u0: u0 + band, u1: u1 - band, y0: y0 + 0.03, y1: y1 - band, style: 'one', look: WHITE }); return; }
  const e = 0.004; for (const [u, s] of [[u0 + e, 1], [u1 - e, -1]]) m.flat(g, [[u, o, y0], [u, D, y0], [u, D, y1], [u, o, y1]], [s, 0, 0], reveal); m.flat(g, [[u0, o, y1 - e], [u1, o, y1 - e], [u1, D, y1 - e], [u0, D, y1 - e]], [0, 0, -1], reveal);
  for (const [a, b, c, d] of [[u0, u0 + band, y0, y1], [u1 - band, u1, y0, y1], [u0 + band, u1 - band, y1 - band, y1]]) m.box(g, a, b, D, o - 0.06, c, d, paint, { under: true });
  m.box(g, u0 - 0.07, u1 + 0.07, D, o + tell, y0 - 0.06, y0 + 0.012, paint, { under: true }); m.window(g, D + 0.03, { u0: u0 + band, u1: u1 - band, y0: y0 + 0.012, y1: y1 - band, style: { split: [], grid: bars, net, curtains }, make: 'sash', paint: undefined, look: WHITE, frame: 0.05, ajar: false });
}

// A door of two tall lights over two panels, set back 15 cm, in one paint with its frame.
export const twinDoor = (u0, u1, y0, y1, paint, more) => ({ u0, u1, y0, y1, style: 'door', leaf: 'twin', paint, frame: paint, sill: false, deep: 0.15, step: false, lock: 'left', ...more });

const SASH_WHITE = gloss(0xf4f5f3);
// A white box sash with its frame showing, `across` panes wide, one row to each half of it or two.
export const boxSash = (u0, u1, y0, y1, across = 2, more = {}) => ({ u0, u1, y0, y1, make: 'sash', paint: SASH_WHITE, frame: 0.09, deep: 0.05, ajar: false, sill: false, ...more, style: { split: [], grid: [across, across > 2 ? 4 : 2], ...more.style } });

const STONE_SILL = of('concrete', 0x77736b);
// Stone sills under the openings of a wall at o = 0.
export const sills = (m, f, holes, look = STONE_SILL, out = 0.08) => { if (m.level > 0.5) for (const h of holes) m.box(f, h.u0 - 0.09, h.u1 + 0.09, -0.03, out, h.y0 - 0.06, h.y0, look, { under: true }); };

const DARK_SLATE = of('slate', 0x5d5a54);
const LINTEL = of('concrete', 0x9a9185);
// Slate sills under openings that have `ledge`, long stone lintels over those that have `head` when the wall is of `stone`.
export const ledgesAndHeads = (m, g, holes, o, stone) => { if (m.level > 1) for (const h of holes) { if (h.ledge) m.box(g, h.u0 - 0.07, h.u1 + 0.07, o - 0.1, o + 0.06, h.y0 - 0.07, h.y0, DARK_SLATE, { under: true }); if (h.head && stone) m.box(g, h.u0 - 0.16, h.u1 + 0.16, o - 0.05, o + 0.014, h.y1, h.y1 + 0.2, LINTEL, { under: true }); } };

const CASEMENT_WHITE = gloss(0xeef0ef);
// A white casement almost flush with its wall.
export const flushCasement = (u0, u1, y0, y1, style, more) => ({ u0, u1, y0, y1, style, make: 'casement', paint: CASEMENT_WHITE, frame: 0.075, deep: 0.005, ajar: false, sill: false, ...more });

const HUNG = of('slate', 0x737a80);
const LIP = 0.045;
// A shallow bow window from a to b: four lights round a curve, `rise` forward at its middle, on a white sill under a hood of slate, or, with `hood`, a flat white one that high. light: what its windows are given (paint, style and so on).
export function bowWindow(m, f, { a, b, y0, y1, rise = 0.24, hood = 0, light = {}, seed = 1 }) {
  const W = b - a, R = (W * W) / 8 / rise + rise / 2, c = (a + b) / 2, half = Math.asin(W / 2 / R), some = m.level > 0.5, n = 4;
  const at = (i, g = 0, N = n) => { const t = -half + (2 * half * i) / N; return [c + (R + g) * Math.sin(t), (R + g) * Math.cos(t) - R + rise]; };
  for (let i = 0; i < n; i++) {
    const [u, o] = at(i), [v, p] = at(i + 1), P = f.at(u, o, 0), Q = f.at(v, p, 0), side = new Frame(P[0], P[2], Q[0] - P[0], Q[2] - P[2]), L = Math.hypot(v - u, p - o);
    m.window(side, -0.03, flushCasement(0, L, y0, y1, 'one', { frame: 0.07, ...light }));
  }
  const N = m.level > 2 ? 12 : 4, ring = (g, y) => Array.from({ length: N + 1 }, (_, i) => { const [u, o] = at(i, g, N); return [u, Math.max(0, o), y]; }), paint = light.paint ?? CASEMENT_WHITE;
  const band = (g, y, k, z, look) => { const p = ring(g, y), q = ring(k, z); for (let i = 0; i < N; i++) m.flat(f, [p[i], p[i + 1], q[i + 1], q[i]], [0, 1, g > k ? 0.8 : 0], look); };
  if (!some) return;
  band(0.06, y0 - 0.12, 0.06, y0 - 0.015, paint); band(0.06, y0 - 0.015, -0.02, y0 + 0.012, paint); m.flat(f, ring(0.06, y0 - 0.12), [0, 0, -1], paint);
  band(0.045, y1 - 0.03, 0.045, y1 + 0.03, paint); m.flat(f, ring(0.045, y1 - 0.03), [0, 0, -1], paint);
  if (hood) { band(0.05, y1 + 0.03, 0.1, y1 + 0.1, paint); band(0.1, y1 + 0.1, 0.1, y1 + hood, paint); band(0.1, y1 + hood, 0.02, y1 + hood + 0.03, paint); m.flat(f, ring(0.02, y1 + hood + 0.03), [0, 0, 1], paint); return; }
  const p = ring(0.07, y1 + 0.03), top = y1 + 0.2; for (let i = 0; i < N; i++) { const [u] = p[i], [v] = p[i + 1], look = { ...HUNG, color: HUNG.color.map((k) => k * (0.85 + 0.3 * chance(seed + i))) }; m.flat(f, [p[i], p[i + 1], [v, LIP + 0.014, top], [u, LIP + 0.014, top]], [0, 1, 0.8], look); }
  m.flat(f, ring(0.07, y1 + 0.03), [0, 0, -1], paint);
}

const HUNG_SILL = of('slate', 0x50555b);
// A sash of two lights over two, set back 15 cm, over a slate ledge.
export const hungSash = (u0, u1, y0, y1, paint = PAINTS.white, more) => ({ u0, u1, y0, y1, style: { split: [], grid: [2, 2] }, make: 'sash', paint, frame: 0.075, deep: 0.15, sill: false, ledge: HUNG_SILL, ajar: false, ...more });
// A plain light in a frame, set back 10 cm.
export const lightPane = (u0, u1, y0, y1, paint = PAINTS.white, more) => ({ u0, u1, y0, y1, style: { split: [] }, make: 'casement', paint, frame: 0.08, deep: 0.1, sill: false, ajar: false, ...more });
// A pair of glazed doors, three panes to each.
export const pairDoors = (u0, u1, y0, y1, paint = PAINTS.white, more) => ({ u0, u1, y0, y1, style: { split: [0.5], grid: [1, 3] }, make: 'casement', paint, frame: 0.1, deep: 0.13, sill: false, ajar: false, ...more });
// A door glazed in its upper half, its frame in the same paint.
export const halfDoor = (u0, u1, y0, y1, paint = PAINTS.white, more) => ({ u0, u1, y0, y1, style: 'door', leaf: 'half', paint, frame: paint, sill: false, deep: 0.13, ...more });

// A bay of glass between posts under a slope of slates with hipped ends, on a low wall. u0, u1: along its face; splay: how much wider it is where it meets the wall; lights: how many its face has; roof: [height at the wall, how far its ends draw in there, overhang];
// shut: [left, right], an end that is wall and not glass. slates: settings of `slated`; hips: what its two hips are covered with. sashes: in place of casements a sash of two panes in each light, with this much white timber between them and at every corner (the granite house at Old Town beach, P240).
export function hoodedBay(m, f, { u0, u1, deep = 0.7, splay = 0.3, foot, y0, y1, lights = 3, roof: [top, inn = 0.5, lip = 0.14], paint, wall, slates, cover, hips, shut = [false, false], split, sashes = 0, seed = 1 }) {
  const plan = [[u0 - splay, 0], [u0, deep], [u1, deep], [u1 + splay, 0]];
  for (let i = 0; i < 3; i++) { const A = f.at(...plan[i], 0), B = f.at(...plan[i + 1], 0), g = new Frame(A[0], A[2], B[0] - A[0], B[2] - A[2]), L = Math.hypot(B[0] - A[0], B[2] - A[2]), blind = (i === 0 && shut[0]) || (i === 2 && shut[1]); m.wall(g, { u0: 0, u1: L, y0: foot, top: [[0, y1 + 0.1], [L, y1 + 0.1]], look: wall, holes: blind ? [] : sashes ? Array.from({ length: i === 1 ? lights : 1 }, (_, k) => { const w = (L - sashes) / (i === 1 ? lights : 1), a = sashes + k * w; return boxSash(a, a + w - sashes, y0, y1, 1, { paint, frame: 0.085, seed: seed + i * 3 + k }); }) : [{ u0: 0.03, u1: L - 0.03, y0, y1, style: { split: i === 1 ? split ?? Array.from({ length: lights - 1 }, (_, k) => (k + 1) / lights) : [] }, make: 'casement', paint, frame: 0.1, deep: 0.05, sill: false, ajar: false }] }); if (m.level > 1 && !blind) m.box(g, -0.02, L + 0.02, 0, 0.035, y1 - 0.01, y1 + 0.1, paint, { under: true }); }
  const e = y1 + 0.12, E = [[u0 - splay - lip, 0, e], [u0 - lip * 0.6, deep + lip, e], [u1 + lip * 0.6, deep + lip, e], [u1 + splay + lip, 0, e]], T = [[u0 - splay + inn, 0, top], [u1 + splay - inn, 0, top]], run = Math.hypot(deep + lip, top - e);
  const l = (v) => T[0][0] + ((E[1][0] - T[0][0]) * v) / run, r = (v) => T[1][0] + ((E[2][0] - T[1][0]) * v) / run; if (m.level > 1) slated(m, f, { left: l, right: r, top: [0, top], foot: [deep + lip, e], ...slates, seed }); else m.flat(f, [T[0], T[1], E[2], E[1]], [0, 1, 1], cover);
  m.flat(f, [E[0], E[1], T[0]], [-1, 0.3, 1], cover); m.flat(f, [E[3], E[2], T[1]], [1, 0.3, 1], cover); m.flat(f, [E[0], E[1], E[2], E[3]].map(([a, b, c]) => [a, b, c - 0.02]), [0, 0, -1], paint); if (m.level < 1) return;
  for (let i = 0; i < 3; i++) m.flat(f, [[E[i][0], E[i][1], e - 0.09], [E[i + 1][0], E[i + 1][1], e - 0.09], [E[i + 1][0], E[i + 1][1], e + 0.02], [E[i][0], E[i][1], e + 0.02]], [[-1, 1, 0], [0, 1, 0], [1, 1, 0]][i], paint);
  if (hips && m.level > 1) for (const [a, b] of [[T[0], E[1]], [T[1], E[2]]]) m.mesh.bar(f.at(a[0], a[1], a[2] + 0.02), f.at(b[0], b[1], b[2] + 0.04), 0.055, hips, 6);
}

// A long strip of glass under an eave, as on old workshops: panes [u0, u1] of any width between broad painted posts, standing at o, with a thin slab under it.
export function lightStrip(m, f, o, { u0, u1, y0, y1, panes, look, slab = STONE_SILL, rail = 0.1, seed = 5 }) {
  const near = m.level > 2, bar = (a, b, p, q, c, d, l) => (near ? block(m, f, a, b, p, q, c, d, l, { c: 0.006, back: true }) : m.box(f, a, b, p, q, c, d, l, { under: true }));
  if (m.level < 1) { m.flat(f, [[u0, o, y0], [u1, o, y0], [u1, o, y1], [u0, o, y1]], [0, 1, 0], look); return; }
  const posts = [[u0, panes[0][0]], ...panes.slice(1).map((p, i) => [panes[i][1], p[0]]), [panes.at(-1)[1], u1]];
  for (const [i, [a, b]] of panes.entries()) m.flat(f, [[a, o - 0.05, y0 + rail], [b, o - 0.05, y0 + rail], [b, o - 0.05, y1 - 0.06], [a, o - 0.05, y1 - 0.06]], [0, 1, 0], { layer: LAYER.render, color: lin(0xffffff), open: 7, seed: seed + i * 7.3, face: [0.6, 1], uv: () => [0.3, 0] });
  for (const [a, b] of posts) bar(a, b, o - 0.07, o + 0.005, y0, y1, look); bar(u0, u1, o - 0.07, o + 0.012, y0, y0 + rail, look); bar(u0, u1, o - 0.07, o + 0.012, y1 - 0.06, y1, look); if (m.level > 1) bar(u0 - 0.02, u1 + 0.02, o - 0.07, o + 0.07, y0 - 0.045, y0, slab);
}

const LIME = of('render', 0xf8f9f8);
const WHITE_LIMEBAND = gloss(0xf6f7f5);
// A flat band of white round an old window, its sill a little proud.
export function limeBand(m, f, u0, u1, y0, y1, o = 0, w = 0.13) {
  if (m.level < 2) return; for (const q of [[u0 - w, u0, y0 - 0.16, y1 + w], [u1, u1 + w, y0 - 0.16, y1 + w], [u0, u1, y1, y1 + w], [u0, u1, y0 - 0.16, y0 - 0.02]]) m.box(f, q[0], q[1], o - 0.02, o + 0.012, q[2], q[3], LIME, { under: true }); m.box(f, u0 - 0.01, u1 + 0.01, o - 0.12, o + 0.035, y0 - 0.05, y0, WHITE_LIMEBAND, { under: true });
}

const BAND = of('render', 0xfaf8f3);
const SILL_SMOOTHBAND = of('slate', 0x4c5054);
// A smooth band of render round an opening, and a sill of slate.
export const smoothBand = (m, f, h, o = 0, band = 0.085) => { if (m.level < 2) return; const { u0, u1, y0, y1 } = h; if (band) for (const [a, b, c, d] of [[u0 - band, u0, y0, y1 + band], [u1, u1 + band, y0, y1 + band], [u0, u1, y1, y1 + band]]) m.box(f, a, b, o, o + 0.012, c, d, BAND, { under: true }); m.box(f, u0 - 0.13, u1 + 0.13, o - 0.06, o + 0.07, y0 - 0.055, y0 + 0.002, SILL_SMOOTHBAND, { under: true }); };

const BLACK = paint(0x17181a);
// The black band painted on the stone round an opening, with a black sill; look: another colour for it.
export function blackBand(m, f, holes, o = 0, w = 0.11, look = BLACK) {
  if (m.level < 2) return;
  for (const { u0, u1, y0, y1 } of holes) for (const [a, b, c, d, e] of [[u0 - w, u0, y0, y1, 0.015], [u1, u1 + w, y0, y1, 0.015], [u0 - w, u1 + w, y1, y1 + w, 0.015], [u0 - w, u1 + w, y0 - w, y0, 0.07]]) m.box(f, a, b, o - 0.01, o + e, c, d, look, { under: true });
}

const SILL_SLABANDLINTEL = of('concrete', 0x5e615f);
const LINTEL_SLABANDLINTEL = of('concrete', 0x9f937d);
// A slab for a sill under an opening h of a wall at o, and one long stone over it.
export const slabAndLintel = (m, f, o, h, lintel = true) => { if (m.level < 2) return; block(m, f, h.u0 - 0.07, h.u1 + 0.07, o - 0.05, o + 0.09, h.y0 - 0.06, h.y0, SILL_SLABANDLINTEL); if (lintel) block(m, f, h.u0 - 0.24, h.u1 + 0.22, o - 0.1, o + 0.028, h.y1, h.y1 + 0.27, LINTEL_SLABANDLINTEL, { c: 0.02 }); };

const BLACK_BOARDSHUTTER = PAINTS.black;
const IRON = { ...PAINTS.grey, color: lin(0x7d8285) };
// A board shutter swung back against the wall: from its hinge at u, `way` along it; two ledges, a brace falling from the hinge's foot.
export function boardShutter(m, f, o, u, way, y0, y1, w, turn) {
  const c = Math.cos(turn), s = Math.sin(turn), sw = ([p, q, y]) => [u + way * p * c - way * q * s * 0, o + p * s + q, y], wood = (i) => timber(f, [0x9a8b7c, 0xa49687, 0x90816f, 0xab9c88][i % 4], 'y', i * 0.31 + u), n = 4;
  for (let i = 0; i < n; i++) block(m, f, (w * i) / n + 0.003, (w * (i + 1)) / n - 0.003, 0, 0.024, y0 + 0.012 * chance(i + u), y1, wood(i), { way: sw, back: true });
  const flat = timber(f, 0xa39382, 'u', u), H = y1 - y0; for (const [a, b] of [[0.13, 0.29], [0.74, 0.92]]) block(m, f, 0.01, w - 0.01, 0.024, 0.05, y0 + H * a, y0 + H * b, flat, { way: sw });
  block(m, f, 0, 0.15, 0.024, 0.048, y0 + H * 0.29, y0 + H * 0.74, timber(f, 0xaa9982, 'y', 3), { way: ([p, q, y]) => { const t = (y - y0 - H * 0.29) / (H * 0.45); return sw([0.03 + p + (w - 0.21) * t, q, y]); } });
  if (m.level > 2) for (const t of [0.2, 0.83]) { block(m, f, -0.03, 0.1, 0.05, 0.062, y0 + H * t - 0.02, y0 + H * t + 0.02, IRON, { way: sw }); for (let i = 0; i < 6; i++) block(m, f, 0.06 + ((w - 0.12) * i) / 5 - 0.005, 0.06 + ((w - 0.12) * i) / 5 + 0.005, 0.05, 0.054, y0 + H * t + (i % 2 ? 0.045 : -0.05), y0 + H * t + (i % 2 ? 0.055 : -0.04), BLACK_BOARDSHUTTER, { way: sw }); }
}

const LINTEL_STONEANDSLATE = of('concrete', 0x8f8b7e);
const SILL_STONEANDSLATE = of('slate', 0x4d5054);
// A stone over an opening h of a wall at o (over: how far it reaches past each side, null for none), and a slab of slate under it.
export const stoneAndSlate = (m, f, o, h, over, wide = 0.22) => { if (m.level < 2) return; if (over) block(m, f, h.u0 - over[0], h.u1 + over[1], o - 0.02, o + 0.028, h.y1 + 0.01, h.y1 + 0.01 + wide, LINTEL_STONEANDSLATE, { c: 0.012 }); block(m, f, h.u0 - 0.07, h.u1 + 0.07, o - 0.1, o + 0.07, h.y0 - 0.05, h.y0, SILL_STONEANDSLATE, { c: 0.006 }); };

// Curtains drawn back from the middle of a big window, in folds behind the glass: one for each of `spans`, [from, to].
export const drawnCurtains = (m, f, o, spans, y0, y1) => { if (m.level > 2) for (const [a, b] of spans) { const n = Math.round((b - a) / 0.035); for (let i = 0; i < n; i++) { const p = a + ((b - a) * i) / n, q = a + ((b - a) * (i + 1)) / n, c = 150 + 60 * chance(i * 1.9 + a); m.flat(f, [[p, o + (i % 2) * 0.006, y0], [q, o + ((i + 1) % 2) * 0.006, y0], [q, o + ((i + 1) % 2) * 0.006, y1], [p, o + (i % 2) * 0.006, y1]], [0, 1, 0], { layer: LAYER.render, color: [c, c, c * 0.95] }); } } };

const WHITE_FRENCHDOORS = gloss(0xf1f2f0);
// White french doors: each leaf two panes across and three up over one sunk panel; a brass handle. o: where they stand; paint: another colour; leaves: 1 for a single door; rows: panes up; sill: how high the glass begins; style: what else `window` may be told (curtains); brass: false for no handle (P1660).
export function frenchDoors(m, g, [u0, u1, y0, y1], { o = -0.08, paint: look = WHITE_FRENCHDOORS, leaves = 2, rows = 3, sill = 0.62, style = {}, brass: handle = true } = {}) {
  const c = (u0 + u1) / 2, w = 0.07, B = (a, b, y, z, t = 0.03, from = -0.03) => block(m, g, a, b, o + from, o + t, y, z, look); if (m.level < 2) { const low = look === WHITE_FRENCHDOORS ? y0 : y0 + sill - 0.08; if (low > y0) m.box(g, u0, u1, o - 0.03, o + 0.03, y0, low, look); m.window(g, o, { u0, u1, y0: low, y1, style: leaves, paint: look }); return; }
  B(u0, u0 + w, y0, y1, 0.06); B(u1 - w, u1, y0, y1, 0.06); B(u0 + w, u1 - w, y1 - w, y1, 0.06); for (const [a, b] of leaves < 2 ? [[u0 + w + 0.004, u1 - w - 0.004]] : [[u0 + w + 0.004, c - 0.003], [c + 0.003, u1 - w - 0.004]]) {
    m.window(g, o - 0.01, { u0: a + 0.04, u1: b - 0.04, y0: y0 + sill, y1: y1 - w - 0.06, style: { split: [], grid: [2, rows], ...style }, make: 'casement', paint: look, frame: 0.02, ajar: false }); B(a, a + 0.07, y0, y1 - w - 0.004, 0.035); B(b - 0.07, b, y0, y1 - w - 0.004, 0.035); B(a + 0.07, b - 0.07, y1 - w - 0.09, y1 - w - 0.004, 0.035); B(a + 0.07, b - 0.07, y0 + sill - 0.08, y0 + sill + 0.02, 0.035); B(a + 0.07, b - 0.07, y0, y0 + 0.16, 0.035); B(a + 0.07, b - 0.07, y0 + 0.16, y0 + sill - 0.08, 0.008); B(a + 0.1, b - 0.1, y0 + 0.19, y0 + sill - 0.11, 0.018, 0); }
  if (!handle) return; const brass = gloss(0xa88a45, 'brown'), h = leaves < 2 ? u1 - w - 0.01 : c; block(m, g, h - 0.055, h - 0.022, o + 0.03, o + 0.045, y0 + 0.86, y0 + 1.06, brass); m.mesh.bar(g.at(h - 0.04, o + 0.075, y0 + 0.99), g.at(h - 0.14, o + 0.075, y0 + 0.985), 0.009, brass, 6); m.mesh.bar(g.at(h - 0.04, o + 0.04, y0 + 0.99), g.at(h - 0.04, o + 0.075, y0 + 0.99), 0.009, brass, 6);
}

// Flat boards round an opening h of a wall at o, and a sill under it if it is a window.
export const boardTrim = (m, f, o, h, look, sill = true) => { // the flat boards round an opening, and a sill under a window
  const w = 0.14, p = o + 0.035, b = (a, c, y, z, q = p) => (m.level > 2 ? block(m, f, a, c, o, q, y, z, look, { c: 0.004 }) : m.flat(f, [[a, q, y], [c, q, y], [c, q, z], [a, q, z]], [0, 1, 0], look));
  if (m.level < 2) return; b(h.u0 - w, h.u0, h.y0, h.y1); b(h.u1, h.u1 + w, h.y0, h.y1); b(h.u0 - w, h.u1 + w, h.y1, h.y1 + w); if (sill) b(h.u0 - w - 0.03, h.u1 + w + 0.03, h.y0 - 0.09, h.y0, o + 0.09);
};

const WHITE_LONGLIGHTS = gloss(0xe9e8e2);
const box = edged(0.006);
// A long window of many lights in one broad white frame. list: [from, to, whether it opens]; posts of whatever width is left stand between them. The glass is one sheet, as there is one room behind.
export function longLights(m, f, o, { u0, u1, y0, y1, low, head, list, seed }) {
  if (m.level < 1) { m.flat(f, [[u0, o, y0], [u1, o, y0], [u1, o, y1], [u0, o, y1]], [0, 1, 0], of('render', 0x8d9294)); return; }
  glazing(m, f, o, { u0, u1, y0, top: [[u0, y1], [u1, y1]], look: WHITE_LONGLIGHTS, w: 0.05, seed }); const B = (a, b, c, d, t = 0.022) => box(m, f, a, b, o - 0.03, o + t, c, d, WHITE_LONGLIGHTS);
  B(u0, u1, y0, low); B(u0, u1, head, y1); let at = u0; for (const [a, b, opens] of list) { B(at, a, low, head); at = b; if (opens && m.level > 2) for (const q of [[a - 0.045, a, low - 0.045, head + 0.045], [b, b + 0.045, low - 0.045, head + 0.045], [a, b, low - 0.045, low], [a, b, head, head + 0.045]]) box(m, f, q[0], q[1], o + 0.02, o + 0.042, q[2], q[3], WHITE_LONGLIGHTS); } B(at, u1, low, head);
}

// One long stone over an opening, its face broken.
export function stoneLintel(m, f, u0, u1, y0, y1, look, seed, out = 0.05) {
  if (m.level < 1) return; if (m.level < 3) { block(m, f, u0, u1, -0.1, out, y0, y1, look); return; }
  block(m, f, u0, u1, -0.12, out - 0.015, y0, y1, look, { c: 0.015 }); ashlar(m, f, { u0, u1, o: out - 0.028, y0, top: [[u0, y1], [u1, y1]] }, { tones: [look.color], look, mortar: look, high: [y1 - y0, y1 - y0], long: [90, 90], joint: 0.004, rag: 0.03, vary: 0, swell: 0.024, rough: 0.026, seed });
}

const WHITE_BOWEDSHOPWINDOW = gloss(0xeeefec);
const SILL_BOWEDSHOPWINDOW = of('concrete', 0x77746c);
// A shop window bowed a hand forward at its middle, thin bars, `n` panes by rows, standing back in its hole from o0 at its ends.
export function bowedShopWindow(m, f, { u0, u1, y0, y1, n, rows, o0 = -0.25, rise = 0.17, look, seed = 90 }) {
  const c = (u0 + u1) / 2, at = (u, g = 0) => [u, o0 + g + rise * (1 - ((u - c) / (c - u0)) ** 2)], us = Array.from({ length: n + 1 }, (_, i) => u0 + ((u1 - u0) * i) / n);
  if (m.level < 1) { m.window(f, 0.04, { u0, u1, y0, y1, style: n, paint: look }); return; }
  for (let i = 0; i < n; i++) {
    const [a, p] = at(us[i]), [b, q] = at(us[i + 1]), P = f.at(a, p, 0), Q = f.at(b, q, 0), side = new Frame(P[0], P[2], Q[0] - P[0], Q[2] - P[2]), L = Math.hypot(b - a, q - p);
    if (m.level > 1) glazing(m, side, 0, { u0: 0, u1: L, y0: y0 + 0.02, top: [[0, y1], [L, y1]], rails: rows, look, w: 0.028, seed }); else m.window(side, 0, { u0: 0, u1: L, y0, y1, style: 'one', paint: look });
    for (const [y, z] of [[y0 - 0.045, y0 + 0.035], [y1 - 0.03, y1 + 0.045]]) { const e = [at(us[i], 0.05), at(us[i + 1], 0.05)]; m.flat(f, [[...e[0], y], [...e[1], y], [...e[1], z], [...e[0], z]], [0, 1, 0], look); m.flat(f, [[...e[0], y0 + 0.035], [...e[1], y0 + 0.035], [...at(us[i + 1], -0.03), y0 + 0.035], [...at(us[i], -0.03), y0 + 0.035]], [0, 0, 1], look); }
  }
  // the shop floor's edge under it and the soffit over it
  m.flat(f, [[u0, 0, y0 - 0.045], [u1, 0, y0 - 0.045], [u1, -0.5, y0 - 0.045], [u0, -0.5, y0 - 0.045]], [0, 0, 1], SILL_BOWEDSHOPWINDOW); m.flat(f, [[u0, 0, y1 + 0.045], [u1, 0, y1 + 0.045], [u1, -0.5, y1 + 0.045], [u0, -0.5, y1 + 0.045]], [0, 0, -1], WHITE_BOWEDSHOPWINDOW);
}

// A leaf standing open: hinged at u, o, turned by `t` radians from lying along +u (dir 1) or -u (-1), out from the wall.
export function openLeaf(m, f, u, o, w, y0, y1, t, dir, how) {
  const P = f.at(u, o, 0), [e, h] = [dir * Math.cos(t), Math.sin(t)], Q = f.at(u + e * w, o + h * w, 0), g = dir > 0 ? new Frame(P[0], P[2], Q[0] - P[0], Q[2] - P[2]) : new Frame(Q[0], Q[2], P[0] - Q[0], P[2] - Q[2]);
  m.window(g, 0, { u0: 0, u1: w, y0, y1, style: 'door', step: false, plate: false, ...how }); const b = g.back(0, 0); m.window(b, 0.03, { u0: -w, u1: 0, y0, y1, style: 'door', step: false, plate: false, ...how });
}

const STEP = of('concrete', 0x8a857a);
// A slab for a step before a door, its top at y1, down into the ground at `foot`.
export const doorSlab = (m, f, u0, u1, y1, foot, look = STEP, out = 0.12) => { if (m.level > 0.9) block(m, f, u0, u1, -0.3, out, foot - 0.1, y1, look, { c: 0.015 }); };

const SALVAGED = [0x5b4b40, 0x4d4038, 0x6a5a4c, 0x443932];
// An old ship's timber used again as a lintel: rough, grey-brown, split along its length (P1130).
export function driftLintel(m, f, u0, u1, y0, y1, seed) {
  if (m.level < 1) return; const n = m.level > 2 ? 5 : 2;
  for (let i = 0; i < n; i++) { const a = y0 + ((y1 - y0) * i) / n, b = y0 + ((y1 - y0) * (i + 1)) / n, q = chance(seed + i * 3.1); block(m, f, u0 + 0.12 * q, u1 - 0.1 * chance(seed + i * 5.3), -0.09, 0.045 + 0.025 * q, a + 0.002, b - 0.002, of('boards', SALVAGED[(i * 3 + seed) % 4]), { c: 0.008, way: ([u, o, y]) => [u, o, y + 0.012 * Math.sin(u * 3.3 + seed)] }); }
}

const WHITE_WALLOFLIGHTS = gloss(0xf3f3ef);
// A wall of windows from a to b: n tall panes with a small one over each.
export function wallOfLights(m, g, a, b, y0, y1, n, o = 0) { // tall panes with a small one over each
  const w = (b - a) / n, mid = y1 - 0.34; if (m.level < 2) { m.window(g, o + 0.005, { u0: a, u1: b, y0, y1, style: n, look: WHITE_WALLOFLIGHTS }); return; }
  for (let i = 0; i < n; i++) for (const [p, q, seed] of [[y0, mid, 60], [mid, y1, 61]]) m.window(g, o - 0.03, { u0: a + i * w, u1: a + (i + 1) * w, y0: p, y1: q, style: 'one', look: WHITE_WALLOFLIGHTS, frame: 0.055, make: 'casement', ajar: false, seed });
}

// The head of a pointed light in an oak frame: solid oak over two arcs that meet at `h`, springing `rise` below.
export function pointedHead(m, g, a, b, h, top, rise, front, back, look) {
  const n = m.level > 2 ? 7 : 3, w = b - a, c = (a + b) / 2, half = Array.from({ length: n + 1 }, (_, i) => { const t = i / n; return [a + (w / 2) * t, h - rise * (1 - Math.sin((t * Math.PI) / 2) ** 0.8)]; }), line = [...half, ...half.slice(0, -1).reverse().map(([u, y]) => [2 * c - u, y])];
  for (let i = 1; i < line.length; i++) { const [p, y] = line[i - 1], [q, z] = line[i]; m.flat(g, [[p, front, y], [q, front, z], [q, front, top], [p, front, top]], [0, 1, 0], look); m.flat(g, [[p, back, y], [q, back, z], [q, front, z], [p, front, y]], [c - (p + q) / 2, 0, -1], look);
    if (m.level > 2) m.flat(g, [[p, front + 0.018, y], [q, front + 0.018, z], [q + (q > c ? 0.01 : -0.01), front + 0.018, z + 0.045], [p + (p > c ? 0.01 : -0.01), front + 0.018, y + 0.045]], [0, 1, 0], { ...look, color: look.color.map((v) => Math.min(255, v * 1.35)) }); }
}

// The stones: warm on the side the sun has, darker and rust-stained to the west, where the weather comes from.
const SUNNY = { high: [0.17, 0.34], long: [0.22, 0.72], rag: 0.04, joint: 0.009, split: 0.45, vary: 0.3, swell: 0.022, look: of('coursed', 0x9b9382), mortar: of('concrete', 0x998e79), tones: [0x827c6d, 0x75726a, 0x8d8472, 0x887b65, 0x7a756b, 0x918a7b, 0x7e7567, 0x878176, 0x7b7972, 0x857862].map(lin) };
const WEST = { ...SUNNY, look: of('coursed', 0x6d695b), mortar: of('concrete', 0x5f5a4b), tones: [0x635f52, 0x6d6858, 0x57554c, 0x746c59, 0x666257, 0x6f6145, 0x5d5c57, 0x6b6350, 0x504f49, 0x625f55, 0x58574f, 0x706a5e].map(lin) };
// A ring of cut stones over a round-headed opening, and the round of its reveal.
export function voussoirs(m, g, { c, r, spring, deep, n = 11, wide = 0.27, seed, tones }) {
  const fine = m.level > 2 ? 3 : 1, at = (t, R, o) => [c + R * Math.cos(t), o, spring + R * Math.sin(t)];
  for (let i = 0; i < n; i++) {
    const a = (Math.PI * i) / n, b = (Math.PI * (i + 1)) / n, tone = tones[Math.floor(chance(i * 2.3 + seed) * tones.length)], look = { layer: LAYER.concrete, color: tone.map((v) => v * (0.9 + 0.2 * chance(i + seed))) }, e = 0.006, R = r + wide * (0.85 + 0.25 * chance(i * 5 + seed));
    for (let k = 0; k < fine; k++) { const p = a + e + ((b - a - 2 * e) * k) / fine, q = a + e + ((b - a - 2 * e) * (k + 1)) / fine, o = 0.032; m.flat(g, [at(p, r, o), at(q, r, o), at(q, R, o), at(p, R, o)], [0, 1, 0], look); m.flat(g, [at(p, R, o), at(q, R, o), at(q, R, 0), at(p, R, 0)], [Math.cos((p + q) / 2), 0, Math.sin((p + q) / 2)], look); m.flat(g, [at(p, r, o), at(q, r, o), at(q, r, -deep), at(p, r, -deep)], [-Math.cos((p + q) / 2), 0, -Math.sin((p + q) / 2)], look); }
    m.flat(g, [at(a, r + 0.004, 0.012), at(b, r + 0.004, 0.012), at(b, r + wide, 0.014), at(a, r + wide, 0.014)], [0, 1, 0], WEST.mortar); m.flat(g, [at(a, r + 0.004, 0), at(b, r + 0.004, 0), at(b, r + 0.004, -deep), at(a, r + 0.004, -deep)], [-Math.cos((a + b) / 2), 0, -Math.sin((a + b) / 2)], WEST.mortar);
  }
}

// An opening with a pointed head, for the parts that go round it. c: its middle; r: half its width; it rises `rise` from `spring`, two arcs that meet. Gives back `holes` for the wall, arc(n, more) for its head, and wide(y), half its width there.
export function pointedArch({ c, r, foot, spring, rise }) {
  const R = (r * r + rise * rise) / (2 * r), end = Math.asin(rise / R), top = spring + rise, wide = (y) => (y <= spring ? r : Math.max(0, r - R + Math.sqrt(Math.max(0, R * R - (y - spring) ** 2))));
  const arc = (n, more = 0) => { const half = Array.from({ length: n + 1 }, (_, i) => { const t = (end * i) / n, x = r - R + R * Math.cos(t), y = spring + R * Math.sin(t); return [x + more * Math.cos(t), y + more * Math.sin(t)]; }); if (more) half[n] = [0, top + more * 1.25]; return [...half.map(([x, y]) => [c + x, y]), ...half.slice(0, -1).reverse().map(([x, y]) => [c - x, y])]; };
  const steps = 6, holes = [{ u0: c - r, u1: c + r, y0: foot, y1: spring, style: null, sill: false, deep: 0.01 }]; for (let i = 0; i < steps; i++) { const a = spring + (rise * i) / steps, b = spring + (rise * (i + 1)) / steps, h = Math.max(0.03, wide(a)); holes.push({ u0: c - h, u1: c + h, y0: a, y1: b, style: null, sill: false, deep: 0.01 }); }
  return { c, r, foot, spring, rise, top, wide, arc, holes };
}

// Its stones: warm where the sun and the wind dry them, grey on the north and west, black with growth high on the tower.
const WALL = { high: [0.2, 0.37], long: [0.24, 0.78], rag: 0.022, joint: 0.006, split: 0.45, vary: 0.3, swell: 0.013 };
const WARM = { ...WALL, look: of('coursed', 0x928d7f), mortar: of('concrete', 0x9b9789), tones: shades([0x8d877b, 0x807b72, 0x999284, 0x857f73, 0x898780, 0x9e9888, 0x77756e, 0x92847a, 0x847d71, 0x9a9589]) };
// Cut stones round a pointed opening p (a `pointedArch`): round its head (`ring` wide) and down its sides, their returns `deep` into the wall, and a sill; sides false: none down the sides, the wall's own run up to it.
export function archStones(m, f, p, { deep, ring = 0.2, tones, seed = 1, sides = true, sill = true, mortar = WARM.mortar }) {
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

// Leaded glass in a pointed opening p (a `pointedArch`): dark panes in a net of lead, `bars` of iron across it, a strip of amber in one of them (P303, P143).
export function leadedLight(m, f, p, o, { bars = [], amber = null, glass = 0x223a3e }) {
  const n = m.level > 2 ? 8 : 3, look = gloss(glass, 'black'); m.flat(f, [[p.c - p.r, o, p.foot], [p.c + p.r, o, p.foot], ...p.arc(n).map(([u, y]) => [u, o, y])], [0, 1, 0], look);
  if (amber) m.flat(f, [[p.c - p.r, o + 0.004, amber[0]], [p.c + p.r, o + 0.004, amber[0]], [p.c + p.r, o + 0.004, amber[1]], [p.c - p.r, o + 0.004, amber[1]]], [0, 1, 0], gloss(0x4a3526, 'black'));
  if (m.level < 3) return; const lead = gloss(0x8b9491), across = 0.105, tall = 0.19, w = 0.0055;
  for (const s of [1, -1]) for (let k = -Math.ceil((2 * p.r) / across); k < (p.top - p.foot) / tall + (2 * p.r) / across; k++) { // y = foot + tall k + s slope (u - c)
    const y = (u) => p.foot + tall * k + (s * tall * (u - p.c)) / across, inside = (u) => Math.abs(u - p.c) < p.wide(y(u)) - 1e-4 && y(u) > p.foot && y(u) < p.top; let a = null, b = null; for (let i = 0; i <= 80; i++) { const u = p.c - p.r + (2 * p.r * i) / 80; if (inside(u)) { a ??= u; b = u; } } if (a === null || b - a < 0.02) continue;
    m.flat(f, [[a, o + 0.008, y(a) - w * 2], [b, o + 0.008, y(b) - w * 2], [b, o + 0.008, y(b) + w * 2], [a, o + 0.008, y(a) + w * 2]], [0, 1, 0], lead); }
  for (const y of bars) m.box(f, p.c - p.wide(y), p.c + p.wide(y), o + 0.005, o + 0.03, y - 0.012, y + 0.012, of('concrete', 0x7d827c));
}

const DRESSED = of('concrete', 0x968c7c);
// A tall narrow window of two panes, one over the other, flush in the tower's wall (P303, P1576).
export function slimWindow(m, g, { u0, u1, y0, y1 }, paint) {
  const mid = (y0 + y1) / 2, w = 0.075, b = -0.1, t = -0.03, B = (...r) => m.box(g, ...r, paint, { under: true }); m.flat(g, [[u0, b, y0], [u1, b, y0], [u1, b, y1], [u0, b, y1]], [0, 1, 0], gloss(0x2c353b, 'black'));
  B(u0, u0 + w, b, t, y0, y1); B(u1 - w, u1, b, t, y0, y1); B(u0, u1, b, t, y1 - w, y1); B(u0, u1, b, t, y0, y0 + w); B(u0, u1, b, t + 0.015, mid - 0.04, mid + 0.04); m.box(g, u0 - 0.06, u1 + 0.06, -0.06, 0.03, y0 - 0.08, y0, DRESSED, { under: true });
}

const WET = of('boards', 0x57402f);
const RUBBER = of('render', 0x1d1e20);
// A wet stone step at a door and a rubber mat before it, its top at `mat`.
export function stepAndMat(m, f, u0, u1, y, mat) { if (m.level < 2) return; m.box(f, u0 - 0.02, u1 + 0.02, -0.14, 0.13, y - 0.1, y + 0.03, WET); m.box(f, u0 - 0.06, u1 + 0.02, 0.18, 0.72, mat - 0.05, mat + 0.02, RUBBER); }

const SIDES = of('concrete', 0x99927f);
// The sides of openings cut through a thick stone wall, from its face back to the frame, `deep` behind it: cement, or `look`. Only close to.
export const stoneSides = (m, f, holes, deep, look = SIDES) => { if (m.level > 1) for (const w of holes) for (const [u, s] of [[w.u0 + 0.003, 1], [w.u1 - 0.003, -1]]) m.flat(f, [[u, 0.02, w.y0], [u, -deep, w.y0], [u, -deep, w.y1], [u, 0.02, w.y1]], [s, 0, 0], look); };

const DOORBAND = gloss(0xeeeeea);
// A plain painted band up both sides of a door and across its head, standing proud of a stone wall, its sides painted to the door `deep` behind; foot: the pavement.
export function doorBand(m, f, { u0, u1, y1 }, { wide = 0.15, deep = 0.2, foot, look = DOORBAND }) {
  if (m.level < 1) return; for (const [p, q] of [[u0 - wide, u0], [u1, u1 + wide]]) m.box(f, p, q, -0.12, 0.05, foot, y1, look); m.box(f, u0 - wide, u1 + wide, -0.12, 0.05, y1, y1 + wide, look, { under: true });
  for (const [u, s] of [[u0 + 0.002, 1], [u1 - 0.002, -1]]) m.flat(f, [[u, 0.04, foot], [u, -deep, foot], [u, -deep, y1], [u, 0.04, y1]], [s, 0, 0], look);
}

// A small round window, its middle at u, y on a wall at o: glass in a white frame of radius r, in a broad ring of cement that reaches `ring`.
export function roundWindow(m, f, u, y, o = 0, { r = 0.26, ring = 0.42, frame = gloss(0xeef0ef), cement = of('concrete', 0x8b8780), glass = gloss(0x6f8b99, 'grey') } = {}) {
  const n = m.level > 2 ? 28 : m.level > 1 ? 14 : 8, P = (i, k, d) => { const a = (i / n) * 6.28318; return [u + Math.cos(a) * k, o + d, y + Math.sin(a) * k]; };
  const disc = (k, d, look) => m.flat(f, Array.from({ length: n }, (_, i) => P(i, k, d)), [0, 1, 0], { ...look, whole: true }), band = (a, da, b, db, look) => { for (let i = 0; i < n; i++) { const c = ((i + 0.5) / n) * 6.28318, s = da === db ? 0 : da < db ? 1 : -1; m.flat(f, [P(i, a, da), P(i + 1, a, da), P(i + 1, b, db), P(i, b, db)], s ? [Math.cos(c) * -s, 0.05, Math.sin(c) * -s] : [0, 1, 0], look); } };
  if (m.level < 2) { disc(ring, 0.012, cement); disc(r + 0.05, 0.02, frame); disc(r - 0.02, 0.028, glass); return; }
  band(ring, 0.014, r + 0.05, 0.014, cement); disc(r + 0.05, 0.016, frame); band(r + 0.05, 0.05, r, 0.05, frame); band(r + 0.05, 0.014, r + 0.049, 0.05, { ...frame }); band(r, 0.05, r - 0.005, 0.018, frame); disc(r, 0.032, glass);
}

// A round light in a flat rim, on a wall or a door at o: r its glass.
export function porthole(m, f, u, y, r, { o = 0, rim = gloss(0xd7dad8), wide = 0.035 } = {}) {
  if (m.level < 1) return; const n = m.level > 2 ? 20 : 10, ring = (q) => Array.from({ length: n }, (_, i) => [u + q * Math.cos((i / n) * 6.2832), y + q * Math.sin((i / n) * 6.2832)]), a = ring(r), b = ring(r + wide);
  m.flat(f, a.map(([v, w]) => [v, o + 0.004, w]), [0, 1, 0], gloss(0x16201f, 'black', 30)); for (let i = 0; i < n; i++) { const j = (i + 1) % n; m.flat(f, [[...a[i]], [...a[j]], [...b[j]], [...b[i]]].map(([v, w]) => [v, o + 0.016, w]), [0, 1, 0], rim); m.flat(f, [[b[i][0], o, b[i][1]], [b[j][0], o, b[j][1]], [b[j][0], o + 0.016, b[j][1]], [b[i][0], o + 0.016, b[i][1]]], [b[i][0] - u, 0, b[i][1] - y], rim); }
}

// A flat painted door in its frame, flush with a boarded wall at o, a porthole at eye height (port: how high over its foot, 0 for none).
export function portholeDoor(m, f, u0, u1, y0, y1, { o = 0, look, port = 1.5, r = 0.13 } = {}) {
  const w = 0.07; m.box(f, u0, u1, o - 0.05, o + 0.03, y0, y1, look, { under: true }); if (m.level < 2) { if (port) porthole(m, f, (u0 + u1) / 2, y0 + port, r, { o: o + 0.03 }); return; }
  for (const [a, b, p, q] of [[u0, u0 + w, y0, y1], [u1 - w, u1, y0, y1], [u0 + w, u1 - w, y1 - w, y1]]) m.box(f, a, b, o, o + 0.055, p, q, look, { under: true }); if (port) porthole(m, f, (u0 + u1) / 2, y0 + port, r, { o: o + 0.03, rim: look }); m.box(f, u1 - w - 0.12, u1 - w - 0.04, o + 0.03, o + 0.07, y0 + 0.98, y0 + 1.01, gloss(0xb9bcbd, 'grey', 60), { under: true });
}

// The hole for a glazed garden door or window with a white panel below its glass: the panel stands from y0 up to `sill`, drawn by `panelled`.
export const panelLight = (u0, u1, y0, y1, sill, more) => ({ u0, u1, y0: sill, y1, foot: y0, style: { split: [] }, make: 'casement', paint: UPVC_WHITE, frame: 0.07, deep: 0.07, ajar: false, sill: false, ...more });
// The panels under the `panelLight`s of a wall at o.
export const panelled = (m, f, holes, o = 0) => { for (const h of holes) if (h.foot) { m.box(f, h.u0, h.u1, o, o + 0.02, h.foot, h.y0, UPVC_WHITE, { under: true }); if (m.level > 2) m.box(f, h.u0 + 0.1, h.u1 - 0.1, o + 0.02, o + 0.032, h.foot + 0.12, h.y0 - 0.08, UPVC_WHITE, { under: true }); } };

// A wide sash window between two narrow ones in one white frame, one pane to each half (P1070); side: what share of its width each narrow one has.
export const threeSash = (u0, u1, y0, y1, { side = 0.22, ...more } = {}) => boxSash(u0, u1, y0, y1, 1, { frame: 0.075, ...more, style: { split: [side, 1 - side], grid: [1, 2], ...more.style } });

const LEAF_WOOD = [0x8d8377, 0x81776b, 0x998f82, 0x776d62], STRAPS = of('concrete', 0x2b2927);
// A big door leaf of upright boards, as sheds and boat stores have: hinged at u, o, `w` wide, lying along +u (dir 1) or -u (-1) when shut and swung `t` radians out from there. Ledges and a brace on its inner face,
// strap hinges on its outer one, their look in `iron`. hatch: [from the hinge, to, y0, y1] of a dark square in it. Gives back the frames of its two faces, { out, inn }, each with u from 0 to w, to hang things on.
export function strapLeaf(m, f, u, o, w, y0, y1, { t = 0, dir = 1, tones = LEAF_WOOD, wide = 0.14, straps = [0.16, 0.84], strap = 0.62, hatch = null, iron = STRAPS, seed = 1 } = {}) {
  const P = f.at(u, o, 0), Q = f.at(u + dir * Math.cos(t) * w, o + Math.sin(t) * w, 0), g = dir > 0 ? new Frame(P[0], P[2], Q[0] - P[0], Q[2] - P[2]) : new Frame(Q[0], Q[2], P[0] - Q[0], P[2] - Q[2]), N = g.at(0, -0.045, 0), E = g.at(w, -0.045, 0), b = new Frame(E[0], E[2], N[0] - E[0], N[2] - E[2]);
  const look = timber(g, tones[0], 'y', seed), H = y1 - y0, top = [[0, y1], [w, y1]], shut = Math.abs(t) < 0.02; uprightBoards(m, g, { u0: 0, u1: w, y0, top, tones, look, wide, seed });
  const from = (d) => (dir > 0 ? d : w - d); // a distance from the hinge as u on the outer face
  if (!shut) { uprightBoards(m, b, { u0: 0, u1: w, y0, top, tones, look: timber(b, tones[0], 'y', seed), wide, seed: seed + 3 }); for (const u of [0, w]) m.flat(g, [[u, 0.014, y0], [u, -0.06, y0], [u, -0.06, y1], [u, 0.014, y1]], [u ? 1 : -1, 0, 0], look); m.flat(g, [[0, 0.014, y1], [w, 0.014, y1], [w, -0.06, y1], [0, -0.06, y1]], [0, 0, 1], look); }
  if (m.level > 1 && !shut) { const wood = (k) => timber(b, tones[k % tones.length], 'u', seed + k); for (const [i, a] of [0.1, 0.5, 0.86].entries()) m.box(b, 0.03, w - 0.03, 0.014, 0.045, y0 + H * a, y0 + H * a + 0.13, wood(i), { under: true }); }
  if (m.level > 1) for (const a of straps) { const [p, q] = [from(0.01), from(strap)].sort((x, y) => x - y), y = y0 + H * a; m.box(g, p, q, 0.015, 0.027, y - 0.024, y + 0.024, iron, { under: true }); if (m.level > 2) for (let i = 0; i < 4; i++) { const c = from(0.06 + (i * (strap - 0.12)) / 3); m.box(g, c - 0.011, c + 0.011, 0.027, 0.034, y - 0.011, y + 0.011, iron, { under: true }); } }
  if (hatch && m.level > 0) { const [p, q] = [from(hatch[0]), from(hatch[1])].sort((x, y) => x - y); m.flat(g, [[p, 0.024, hatch[2]], [q, 0.024, hatch[2]], [q, 0.024, hatch[3]], [p, 0.024, hatch[3]]], [0, 1, 0], of('render', 0x191715)); }
  return { out: g, inn: b };
}

const LEADEN = of('concrete', 0x8b8d8e);
// A bow window in one piece, curved from end to end (Quarter Deck, P1499): thin bars, `n` panes by `rows`, a flat post at each end, an apron down to `foot`, and over it a deep moulded band under a lid of lead.
// a, b: its glass; y0, y1: foot and head of it; rise: how far its middle stands out; post: how wide its ends are; band: how high what is over the glass is; lid: how far that stands out.
export function bowSash(m, f, { a, b, y0, y1, rise = 0.36, n = 7, rows = 4, post = 0.1, band = 0.34, foot = y0 - 0.5, lid = 0.13, side = 0.07, look = gloss(0xeeeeea), lead = LEADEN, seed = 1 }) {
  const c = (a + b) / 2, W = b - a + 2 * post, R = (W * W) / 8 / rise + rise / 2, half = Math.asin(W / 2 / R), near = m.level > 2, N = near ? 14 : m.level > 1 ? 7 : 3;
  const at = (t, g = 0) => [c + (R + g) * Math.sin(t), (R + g) * Math.cos(t) - R + rise + side], ring = (g, y, k = N) => Array.from({ length: k + 1 }, (_, i) => [...at(-half + (2 * half * i) / k, g), y]);
  const skin = (g, y, h, z, l = look, slope = 0) => { const p = ring(g, y), q = ring(h, z); for (let i = 0; i < N; i++) { const t = -half + (2 * half * (i + 0.5)) / N; m.flat(f, [p[i], p[i + 1], q[i + 1], q[i]], [Math.sin(t), Math.cos(t), slope], l); } for (const [k, s] of [[0, -1], [N, 1]]) m.flat(f, [[p[k][0], 0, y], p[k], q[k], [q[k][0], 0, z]], [s, 0, slope * 0.1], l); };
  skin(0, foot, 0, y0 - 0.05); skin(0, y1, 0, y1 + band);
  // the glass, a strip to each row of panes across, set back behind its bars
  const e = half * (1 - (2 * post) / W), strips = Array.from({ length: n + 1 }, (_, i) => -e + (2 * e * i) / n), d = -0.035;
  for (let i = 0; i < n; i++) { const [u, o] = at(strips[i], d), [v, p] = at(strips[i + 1], d), P = f.at(u, o, 0), Q = f.at(v, p, 0), g = new Frame(P[0], P[2], Q[0] - P[0], Q[2] - P[2]), L = Math.hypot(v - u, p - o); if (m.level > 1) m.flat(g, [[0, 0, y0], [L, 0, y0], [L, 0, y1], [0, 0, y1]], [0, 1, 0], { layer: LAYER.render, color: lin(0xffffff), open: 7, seed, face: [W, y1 - y0], uv: (k) => [(k[0] - P[0]) * g.t[0] + (k[2] - P[2]) * g.t[1] + L * i, k[1] - y0] }); else m.window(g, 0, { u0: 0, u1: L, y0, y1, style: 'one', paint: look }); }
  for (const s of [-1, 1]) { const t0 = s < 0 ? -half : e, t1 = s < 0 ? -e : half, [u, o] = at(t0), [v, p] = at(t1); m.flat(f, [[u, o, y0 - 0.05], [v, p, y0 - 0.05], [v, p, y1], [u, o, y1]], [s * 0.3, 1, 0], look); const k = s < 0 ? [u, o] : [v, p]; m.flat(f, [[k[0], 0, y0 - 0.05], [...k, y0 - 0.05], [...k, y1], [k[0], 0, y1]], [s, 0, 0], look); }
  if (m.level > 1) {
    const bar = (t, y, z, w = 0.014) => { const [u, o] = at(t, d + 0.006), x = Math.cos(t), q = Math.sin(t); block(m, new Frame(...[f.at(u, o, 0)].flatMap(([X, , Z]) => [X, Z]), f.t[0] * x - f.n[0] * q, f.t[1] * x - f.n[1] * q), -w, w, 0, 0.03, y, z, look, { c: 0.004 }); };
    for (const t of strips.slice(1, -1)) bar(t, y0, y1); for (const [y, h] of [[y0 - 0.03, 0.05], [y1 - 0.02, 0.04], ...Array.from({ length: rows - 1 }, (_, i) => [y0 + ((y1 - y0) * (i + 1)) / rows - 0.011, 0.022])]) { const p = strips.map((t) => at(t, d + 0.03)); for (let i = 0; i < n; i++) { m.flat(f, [[...p[i], y], [...p[i + 1], y], [...p[i + 1], y + h], [...p[i], y + h]], [0, 1, 0], look); const q = [at(strips[i], d), at(strips[i + 1], d)]; m.flat(f, [[...p[i], y + h], [...p[i + 1], y + h], [...q[1], y + h], [...q[0], y + h]], [0, 0, 1], look); } }
    // its sill, and the mouldings that step out to the lid
    skin(0.045, y0 - 0.1, 0.045, y0 - 0.05); skin(0.045, y0 - 0.05, -0.02, y0 - 0.03, look, 3); skin(0, y0 - 0.16, 0.045, y0 - 0.1, look, -1); for (const [g, y, h, z] of [[0.02, y1 + 0.05, 0.02, y1 + 0.09], [0.0, y1 + band * 0.62, 0.04, y1 + band * 0.74], [0.04, y1 + band * 0.74, 0.05, y1 + band * 0.82], [0.05, y1 + band * 0.82, lid - 0.02, y1 + band]]) skin(g, y, h, z, look, g < h ? -0.5 : 0);
  }
  // the lid: lead dressed over a board, a little wider than the window
  const y = y1 + band, lip = ring(lid, y), tip = ring(lid, y + 0.05), back = (p) => [[p[0][0] - 0.07, 0, p[0][2]], [p[0][0] - 0.07, p[0][1], p[0][2]], ...p.slice(1, -1), [p.at(-1)[0] + 0.07, p.at(-1)[1], p[0][2]], [p.at(-1)[0] + 0.07, 0, p[0][2]]], A = back(lip), B = back(tip);
  for (let i = 1; i < A.length; i++) m.flat(f, [A[i - 1], A[i], B[i], B[i - 1]], [A[i][1] - A[i - 1][1], -(A[i - 1][0] - A[i][0]) || 0.01, 0], lead); m.flat(f, [...A].reverse(), [0, 0, -1], look); m.flat(f, B.map(([u, o, z]) => [u, o, z + (o < 0.01 ? 0.05 : 0)]), [0, 0.2, 1], lead);
}

// A street door in a round-headed opening (Albany House, P1399; Quarter Deck, P1499): a leaf of raised panels in two columns, a white or painted frame, and over it a half-round light with bars like a fan. u0, u1: the opening; y0: the
// step; spring: where its arch begins; deep: how far back it all stands; rows: [height, height, ...] of the panels from the foot up, as shares of the leaf; fan: [bars, radius of the hub, 0 for none, share of the way out of a second ring, 0 for none, how far out the bars run]; frame, leaf: their paints;
// reveal: what the sides of the opening are; fill: what closes the square corners the wall leaves round the arch; glass: how many of the rows, from the top, are glass; top: the leaf's head, if it ends lower than the arch begins. `archHoles` cuts the wall. Gives back the leaf's own { l, r, o, top } for its knocker and plates.
export function fanDoor(m, f, { u0, u1, y0, spring, deep = 0.18, rows = [[0.09, 0.32], [0.45, 0.55], [0.6, 0.83], [0.87, 0.96]], fan = [5, 0.2], leaf, frame = gloss(0xeeeeea), reveal, fill = reveal, glass = false, bar = 0.011, w = 0.05, top = spring - 0.025, seed = HALL }) {
  const c = (u0 + u1) / 2, r = (u1 - u0) / 2, near = m.level > 2, n = near ? 24 : m.level > 1 ? 12 : 6, at = (i, R) => { const t = Math.PI * (1 - i / n); return [c + R * Math.cos(t), spring + R * Math.sin(t)]; }, b = -deep, R = r - w, l = u0 + w, q = u1 - w, head = top + 0.055;
  for (const [u, s] of [[u0, 1], [u1, -1]]) m.flat(f, [[u, b, y0], [u, 0, y0], [u, 0, spring], [u, b, spring]], [s, 0, 0], reveal); for (let i = 0; i < n; i++) { const [p, h] = at(i, r), [v, t] = at(i + 1, r); m.flat(f, [[p, b, h], [v, b, t], [v, 0, t], [p, 0, h]], [c - (p + v) / 2, 0, spring - (h + t) / 2], reveal); }
  for (let i = 0; i < n; i++) { const [p, h] = at(i, r), [v, t] = at(i + 1, r), [p2, h2] = at(i, r * 1.26), [v2, t2] = at(i + 1, r * 1.26); m.flat(f, [[p, 0.003, h], [v, 0.003, t], [v2, 0.003, t2], [p2, 0.003, h2]], [0, 1, 0], fill); }
  const arc = Array.from({ length: n + 1 }, (_, i) => at(i, R)).filter(([, h]) => h > head), G = arc.map(([u, h]) => [u, b + 0.012, h]); m.flat(f, [[c - R, b + 0.012, head], ...G, [c + R, b + 0.012, head]], [0, 1, 0], { layer: LAYER.render, color: lin(0xffffff), open: 7, seed, face: [2 * R, R], uv: () => [0.4, 0.3] });
  for (let i = 0; i < n; i++) { const [p, h] = at(i, r), [v, t] = at(i + 1, r), [p2, h2] = at(i, R), [v2, t2] = at(i + 1, R); m.flat(f, [[p2, b + 0.045, h2], [v2, b + 0.045, t2], [v, b + 0.045, t], [p, b + 0.045, h]], [0, 1, 0], frame); if (near) m.flat(f, [[p2, b, h2], [v2, b, t2], [v2, b + 0.045, t2], [p2, b + 0.045, h2]], [c - p2, 0, spring - h2], frame); }
  if (m.level < 2) { m.flat(f, [[u0, b - 0.01, spring - 0.05], ...Array.from({ length: n + 1 }, (_, i) => { const [u, h] = at(i, r * 1.02); return [u, b - 0.01, h]; }), [u1, b - 0.01, spring - 0.05]], [0, 1, 0], frame); m.flat(f, [[u0, b + 0.04, y0], [u1, b + 0.04, y0], [u1, b + 0.04, head], [u0, b + 0.04, head]], [0, 1, 0], leaf); return { l, r: q, o: b + 0.04, top }; }
  for (const [p, v] of [[u0, l], [q, u1]]) m.box(f, p, v, b - 0.02, b + 0.045, y0, spring, frame); m.box(f, u0, u1, b - 0.02, b + 0.05, top, head, frame, { under: true });
  const [bars, hub, ring = 0, far = 1] = fan, face = b + 0.045, e = bar / 2 + 0.002, rim = (t) => { const d = head - spring, s = Math.sin(t); return -d * s + Math.sqrt(Math.max(0, d * d * s * s - d * d + R * R)); }, on = (t, k, y = 0.008) => [c + Math.cos(t) * k, face - y, head + Math.sin(t) * k]; // rim: how far it is from the foot of the fan to the arch
  for (let i = 1; i <= bars; i++) { const t = (Math.PI * i) / (bars + 1), K = rim(t) * far, d = [-Math.sin(t) * e, 0, Math.cos(t) * e], P = (k, s) => on(t, k).map((v, j) => v + s * d[j]); m.flat(f, [P(hub, -1), P(K, -1), P(K, 1), P(hub, 1)], [0, 1, 0], frame); }
  for (const [k, w2] of [[() => hub, hub ? bar * 1.3 : 0], [(t) => rim(t) * ring, ring ? bar / 2 + 0.003 : 0]]) if (w2) for (let i = 0, N = near ? 18 : 8; i < N; i++) { const t = (Math.PI * i) / N, v = (Math.PI * (i + 1)) / N; m.flat(f, [on(t, k(t) - w2, 0.006), on(v, k(v) - w2, 0.006), on(v, k(v) + w2, 0.006), on(t, k(t) + w2, 0.006)], [0, 1, 0], frame); }
  // the leaf: a sheet, a bead down its middle, and the panels
  const o = b + 0.02, H = top - y0, W = q - l, mid = (l + q) / 2; block(m, f, l + 0.003, q - 0.003, b - 0.03, o, y0 + 0.012, top - 0.003, leaf, { c: 0.003 });
  for (const s of [0, 1]) for (const [i, [p, v]] of rows.entries()) { const a = s ? mid + W * 0.05 : l + W * 0.1, z = s ? q - W * 0.1 : mid - W * 0.05, y = y0 + H * p, t = y0 + H * v; if (glass && i >= rows.length - glass) { m.window(f, o - 0.005, { u0: a, u1: z, y0: y, y1: t, style: 'one', make: 'casement', frame: 0.022, paint: leaf, ajar: false, curtains: false, seed }); continue; }
    if (!near) { m.flat(f, [[a, o + 0.006, y], [z, o + 0.006, y], [z, o + 0.006, t], [a, o + 0.006, t]], [0, 1, 0], { ...leaf, color: leaf.color.map((k) => k * 0.92) }); continue; }
    const g = 0.016; for (const [a0, a1, y2, y3] of [[a, a + g, y, t], [z - g, z, y, t], [a + g, z - g, y, y + g], [a + g, z - g, t - g, t]]) block(m, f, a0, a1, o - 0.01, o + 0.013, y2, y3, leaf, { c: 0.005 }); const k = Math.min(0.045, (z - a) * 0.16, (t - y) * 0.2); block(m, f, a + g + 0.012, z - g - 0.012, o - 0.01, o + 0.014, y + g + 0.012, t - g - 0.012, leaf, { c: k * 0.35 }); }
  if (near) m.box(f, mid - 0.0045, mid + 0.0045, o - 0.005, o + 0.004, y0 + 0.02, top - 0.01, { ...leaf, color: leaf.color.map((v) => v * 0.7) });
  return { l, r: q, o, top };
}

// A light hung at its head that stands open: its frame pushed out at the foot by `out` (P1549).
export function hungVent(m, f, o, { u0, u1, y0, y1, out = 0.3, w = 0.045, paint: look = CASEMENT_WHITE }) {
  const way = ([u, p, y]) => { const t = (y1 - y) / (y1 - y0), s = Math.asin(Math.min(0.95, out / (y1 - y0))); return [u, p + (y1 - y) * Math.sin(s), y1 - (y1 - y) * Math.cos(s) + 0 * t]; }, b = (a, c, y, z) => block(m, f, a, c, o, o + 0.045, y, z, look, { c: 0.004, back: true, way });
  b(u0, u1, y0, y0 + w); b(u0, u1, y1 - w, y1); b(u0, u0 + w, y0 + w, y1 - w); b(u1 - w, u1, y0 + w, y1 - w); for (const [p, d] of [[o + 0.02, 1], [o + 0.018, -1]]) m.flat(f, [[u0 + w, p, y0 + w], [u1 - w, p, y0 + w], [u1 - w, p, y1 - w], [u0 + w, p, y1 - w]].map(way), [0, d, 0.3 * d], { layer: LAYER.render, color: lin(0xffffff), open: 7, seed: HALL, face: [u1 - u0, y1 - y0], uv: () => [0.4, 0.5] });
}

const PANELLED = gloss(0xe6e8e8, 'white', 90);
// The glazed front of a flat or a small terrace house in white plastic (Great Ganilly, P1549): a glass door with a light over it, and beside it tall lights over flat panels, with hinged vents along the top. u0, u1, y0, y1: the opening it
// fills; door: [from, to]; lights: where the others stand, [from, to] each; rail: the height of their sill; over: that of the bar under the vents; kick: of the plinth; open: how far each vent is pushed out, in turn; leaf: false where the door stands open.
export function panelFront(m, f, o, { u0, u1, y0, y1, door: d, lights, rail = y0 + 1.0, over = y1 - 0.36, kick = y0 + 0.16, open = [], leaf = true, look = CASEMENT_WHITE, panel = PANELLED, seed = 1 }) {
  const near = m.level > 2, w = 0.06, glass = (a, b, y, z, k, more) => m.window(f, o - 0.02, { u0: a, u1: b, y0: y, y1: z, style: 'one', make: 'casement', frame: 0.045, paint: look, ajar: false, curtains: false, seed: seed + k, ...more });
  if (m.level < 1) { m.window(f, o, { u0, u1, y0: rail, y1, style: lights.length + 1, paint: look }); m.flat(f, [[u0, o, y0], [u1, o, y0], [u1, o, rail], [u0, o, rail]], [0, 1, 0], panel); return; }
  const post = (a, b, y, z, t = 0.03) => m.box(f, a, b, o - 0.05, o + t, y, z, look, { under: true }); post(u0, u1, y1 - w, y1); post(u0, u1, y0, kick, 0.09); const parts = [d, ...lights].sort((a, b) => a[0] - b[0]); for (const [i, [a]] of parts.entries()) post(a - (i ? w / 2 : 0), a + (i ? w / 2 : w), kick, y1 - w); post(u1 - w, u1, kick, y1 - w);
  for (const [i, [a, b]] of lights.entries()) { m.flat(f, [[a, o - 0.01, kick], [b, o - 0.01, kick], [b, o - 0.01, rail], [a, o - 0.01, rail]], [0, 1, 0], panel); post(a, b, rail - 0.035, rail + 0.035); glass(a + 0.02, b - 0.02, rail + 0.03, over - 0.02, i); post(a, b, over - 0.03, over + 0.03); if (open[i] && near) { m.flat(f, [[a, o - 0.045, over], [b, o - 0.045, over], [b, o - 0.045, y1], [a, o - 0.045, y1]], [0, 1, 0], of('render', 0x2c2c2c)); hungVent(m, f, o, { u0: a + 0.04, u1: b - 0.04, y0: over + 0.03, y1: y1 - w, out: open[i], paint: look }); } else glass(a + 0.02, b - 0.02, over + 0.02, y1 - 0.03, i + 7); }
  const [a, b] = d; glass(a + 0.02, b - 0.02, over + 0.02, y1 - 0.03, 20); post(a, b, over - 0.03, over + 0.03); if (!leaf) { m.flat(f, [[a, o - 0.6, kick], [b, o - 0.6, kick], [b, o - 0.6, over], [a, o - 0.6, over]], [0, 1, 0], of('render', 0x55524d)); m.flat(f, [[a, o - 0.6, kick], [b, o - 0.6, kick], [b, o, kick], [a, o, kick]], [0, 0, 1], of('concrete', 0x6d675e)); return; }
  glassLeaf(m, f, o + 0.005, [a + w / 2, b - w / 2], kick, over - 0.03, { look, seed: seed + 21 });
}
// The leaf of a plastic door: glass over glass, a broad rail between them at the height of its handle. low: glass or a flat panel below; way: which side its handle is on, -1 the left.
export function glassLeaf(m, f, o, [a, b], y0, y1, { look = CASEMENT_WHITE, low = 'glass', seed = 1, way = -1 } = {}) {
  const w = 0.085, r = y0 + (y1 - y0) * 0.42, g = (p, q, k) => m.window(f, o - 0.02, { u0: a + w - 0.01, u1: b - w + 0.01, y0: p, y1: q, style: 'one', make: 'casement', frame: 0.015, paint: look, ajar: false, curtains: false, seed: seed + k }), B = (p, q, y, z) => m.box(f, p, q, o - 0.03, o + 0.03, y, z, look, { under: true, back: true });
  B(a, a + w, y0, y1); B(b - w, b, y0, y1); B(a + w, b - w, y0, y0 + w); B(a + w, b - w, y1 - w, y1); B(a + w, b - w, r - 0.05, r + 0.05); g(r + 0.05, y1 - w, 0); if (low === 'glass') g(y0 + w, r - 0.05, 1); else m.box(f, a + w, b - w, o - 0.015, o + 0.012, y0 + w, r - 0.05, PANELLED, { back: true });
  if (m.level > 2) { const u = way < 0 ? a + 0.045 : b - 0.045, S = gloss(0xa9adb0, 'grey', 90); m.box(f, u - 0.018, u + 0.018, o + 0.03, o + 0.042, r - 0.1, r + 0.13, S); m.mesh.bar(f.at(u, o + 0.04, r + 0.03), f.at(u, o + 0.085, r + 0.03), 0.01, S, 6); m.mesh.bar(f.at(u, o + 0.085, r + 0.03), f.at(u - way * 0.12, o + 0.085, r + 0.03), 0.01, S, 6); }
}

// An opening with a round head, or a flatter one where `rise` is less than r: one arc of a circle. Used as `pointedArch` is, by `archStones`, `leadedLight` and `archedBoards`. steps: how many pieces the wall's own hole is cut in.
export function roundArch({ c, r, foot, spring, rise = r, steps = 9 }) {
  const R = (r * r + rise * rise) / (2 * rise), mid = spring + rise - R, end = Math.asin(Math.min(1, r / R)), top = spring + rise, wide = (y) => (y <= spring ? r : Math.sqrt(Math.max(0, R * R - (y - mid) ** 2)));
  const arc = (n, more = 0) => Array.from({ length: 2 * n + 1 }, (_, i) => { const t = end * (1 - i / n); return [c + (R + more) * Math.sin(t), mid + (R + more) * Math.cos(t)]; });
  const holes = [{ u0: c - r, u1: c + r, y0: foot, y1: spring, style: null, sill: false, deep: 0.01 }]; for (let i = 0; i < steps; i++) { const a = spring + (rise * i) / steps, b = spring + (rise * (i + 1)) / steps, h = Math.max(0.03, wide(a)); holes.push({ u0: c - h, u1: c + h, y0: a, y1: b, style: null, sill: false, deep: 0.01 }); }
  return { c, r, foot, spring, rise, top, wide, arc, holes };
}

// Upright boards cut to the head of an arched opening p (`roundArch` or `pointedArch`), their face at o: a door, or one leaf of two (from, to: its edges). n: how many boards; gaps show dark between them, each has its own shade. back: seen from behind as well.
export function archedBoards(m, f, p, o, { from = p.c - p.r, to = p.c + p.r, n = 6, wood = [0x2e2320, 0x332825, 0x291f1d], thick = 0.045, straps = [], back = false, seed = 1 } = {}) {
  const k = m.level > 2 ? n : m.level > 1 ? 2 : 1, head = (u) => { const d = Math.abs(u - p.c); if (d <= p.wide(p.top - 1e-3)) return p.top; let a = p.spring, b = p.top; for (let i = 0; i < 14; i++) { const y = (a + b) / 2; if (p.wide(y) > d) a = y; else b = y; } return a; };
  const look = (i) => ({ ...gloss(wood[Math.floor(chance(seed + i * 3.7) * wood.length)], 'brown') }), e = k > 2 ? 0.007 : 0;
  for (let i = 0; i < k; i++) { const a = from + ((to - from) * i) / k + e, b = from + ((to - from) * (i + 1)) / k - e, q = k > 2 ? 3 : 6, top = Array.from({ length: q + 1 }, (_, j) => { const u = b + ((a - b) * j) / q; return [u, head(Math.min(Math.max(u, p.c - p.r), p.c + p.r))]; }), z = m.level > 2 ? 0.006 * chance(seed + i * 5) : 0;
    m.flat(f, [[a, o + z, p.foot], [b, o + z, p.foot], ...top.map(([u, y]) => [u, o + z, y])], [0, 1, 0], look(i)); if (back) m.flat(f, [[a, o - thick, p.foot], [b, o - thick, p.foot], ...top.map(([u, y]) => [u, o - thick, y])], [0, -1, 0], look(i + 9));
    if (e || back) for (const [u, s] of [[a, -1], [b, 1]]) m.flat(f, [[u, o - thick, p.foot], [u, o + z, p.foot], [u, o + z, head(u)], [u, o - thick, head(u)]], [s, 0, 0], look(i)); if (back) for (let j = 1; j < top.length; j++) m.flat(f, [[top[j - 1][0], o, top[j - 1][1]], [top[j][0], o, top[j][1]], [top[j][0], o - thick, top[j][1]], [top[j - 1][0], o - thick, top[j - 1][1]]], [0, 0, 1], look(i)); }
  if (!back && m.level > 1) m.flat(f, [[from, o - thick * 0.8, p.foot], [to, o - thick * 0.8, p.foot], ...Array.from({ length: 9 }, (_, j) => { const u = to + ((from - to) * j) / 8; return [u, o - thick * 0.8, head(u)]; })], [0, 1, 0], of('render', 0x0d0b0a));
  if (m.level > 2) for (const y of straps) m.box(f, from + 0.02, from + (to - from) * 0.8, o, o + 0.012, y - 0.022, y + 0.022, gloss(0x1b1a19, 'black'));
}

// The bare holes for a wall that `mullionedLights` fills.
export const lightHoles = ({ lights, y0, y1, deep = 0.16 }) => lights.map(([u0, u1]) => ({ u0, u1, y0, y1, style: null, sill: false, deep }));
// Old square-headed lights side by side in a frame of cut stone with stone mullions between (P246, P1117). lights: [[u0, u1], ...]; band: how broad the stone is round them; net: 'diamond' for leads laid cornerwise, 'bars' for plain panes, null for none; panes: for bars, how many each way; sill: its colour when that differs.
export function mullionedLights(m, f, { lights, y0, y1, deep = 0.16, band = 0.14, tones = [0x8b8170, 0x94897a, 0x7e7566], glass = 0x1e2628, net = 'diamond', panes = [1, 4], lead = gloss(0x7f8886), sill = null, mesh = [0.085, 0.135], seed = 1 }) {
  const a = lights[0][0], b = lights.at(-1)[1], T = shades(tones), look = (i) => ({ layer: LAYER.concrete, color: T[Math.floor(chance(seed + i * 2.9) * T.length)].map((v) => v * (0.93 + 0.14 * chance(seed + i))) }), near = m.level > 2, B = (p, q, c, d, i, k = look(i), o = 0.018) => m.box(f, p, q, -0.06, o, c, d, k, { under: true });
  for (const [p, q] of lights) m.flat(f, [[p, -deep + 0.01, y0], [q, -deep + 0.01, y0], [q, -deep + 0.01, y1], [p, -deep + 0.01, y1]], [0, 1, 0], gloss(glass, 'black')); if (m.level < 1) return;
  for (let i = 1; i < lights.length; i++) m.box(f, lights[i - 1][1], lights[i][0], -deep, 0.012, y0, y1, look(i)); if (m.level < 2) return;
  B(a - band, a, y0, y1, 7); B(b, b + band, y0, y1, 8); B(a - band - 0.05, b + band + 0.05, y1, y1 + band, 9); B(a - band - 0.03, b + band + 0.03, y0 - band * 0.8, y0, 10, sill ? { layer: LAYER.concrete, color: lin(sill) } : look(10), 0.05);
  if (!near || !net) return; const o = -deep + 0.016, w = 0.004;
  for (const [p, q] of lights) {
    if (net === 'bars') { for (let i = 1; i < panes[0]; i++) m.box(f, p + ((q - p) * i) / panes[0] - w, p + ((q - p) * i) / panes[0] + w, o - 0.004, o + 0.004, y0, y1, lead); for (let i = 1; i < panes[1]; i++) m.box(f, p, q, o - 0.004, o + 0.006, y0 + ((y1 - y0) * i) / panes[1] - w, y0 + ((y1 - y0) * i) / panes[1] + w, lead); continue; }
    const k = mesh[1] / mesh[0]; for (const s of [1, -1]) for (let c = -Math.ceil(((q - p) * k) / mesh[1]); c < (y1 - y0) / mesh[1] + 1 + ((q - p) * k) / mesh[1]; c++) { // y = y0 + c step + s k (u - p), cut to the light
      const at = (u) => y0 + c * mesh[1] + s * k * (u - p), un = (y) => p + (y - y0 - c * mesh[1]) / (s * k), us = [p, q].concat([un(y0), un(y1)]).sort((x, y) => x - y).slice(1, 3); if (us[0] < p - 1e-6 || us[1] > q + 1e-6 || us[1] - us[0] < 0.01 || at(us[0]) < y0 - 1e-6 || at(us[0]) > y1 + 1e-6) continue;
      m.flat(f, [[us[0], o, at(us[0]) - w * 1.8], [us[1], o, at(us[1]) - w * 1.8], [us[1], o, at(us[1]) + w * 1.8], [us[0], o, at(us[0]) + w * 1.8]], [0, 1, 0], lead); }
  }
}

// A shop window that stands out from its wall on a stone base, its two sides splayed (Tideline's, P308): sheets of plain glass between square painted posts from y0 to y1, a deep painted fascia over them, and a
// lid of lead leaning back to the wall. u0, u1: at the wall; deep: how far out; splay: how much narrower each side is at its front; foot: where its base ends below; base(g, wall): what makes the base's walls; goods(g, long, i): what each side shows behind its glass, which stands at -0.045.
export function splayedShopWindow(m, f, { u0, u1, y0, y1, deep = 0.55, splay = 0.45, foot, fascia = 0.2, rise = 0.24, look = UPVC_WHITE, lead = of('render', 0x7f8588), base, goods, seed = 1 }) {
  const plan = (d) => [[u0 - d * 0.6, 0], [u0 + splay - d * 0.5, deep + d], [u1 - splay + d * 0.5, deep + d], [u1 + d * 0.6, 0]], near = m.level > 2, P = plan(0), side = (line, i) => { const A = f.at(...line[i], 0), B = f.at(...line[i + 1], 0); return [new Frame(A[0], A[2], B[0] - A[0], B[2] - A[2]), Math.hypot(B[0] - A[0], B[2] - A[2])]; };
  const slab = (d, lo, hi, ink) => { const L = plan(d); for (let i = 0; i < 3; i++) { const [g, l] = side(L, i); m.flat(g, [[0, 0, lo], [l, 0, lo], [l, 0, hi], [0, 0, hi]], [0, 1, 0], ink); } m.flat(f, L.map(([u, o]) => [u, o, hi]), [0, 0, 1], ink); m.flat(f, L.map(([u, o]) => [u, o, lo]), [0, 0, -1], ink); };
  for (let i = 0; i < 3; i++) {
    const [g, l] = side(P, i); goods?.(g, l, i); base(g, { u0: 0, u1: l, y0: foot, top: [[0, y0 - 0.07], [l, y0 - 0.07]] }, i); m.window(g, -0.045, { u0: 0.02, u1: l - 0.02, y0: y0 - 0.02, y1: y1 + 0.02, style: { split: [], curtains: false }, make: 'casement', frame: 0.06, paint: look, ajar: false, seed: seed + i });
    if (m.level > 1) for (const u of [0, l]) block(m, g, u - 0.045, u + 0.045, -0.07, 0.025, y0, y1, look, { c: near ? 0.008 : 0.004, back: true });
  }
  slab(0.06, y0 - 0.075, y0, look); slab(0.03, y1, y1 + fascia, look); slab(0.11, y1 + fascia, y1 + fascia + 0.055, look);
  const T = plan(0.13), y = y1 + fascia + 0.055, K = [[u0 + 0.05, 0, y + rise], [u1 - 0.05, 0, y + rise]]; for (const q of [[T[0], T[1], K[0]], [T[1], T[2], K[1], K[0]], [T[2], T[3], K[1]]]) { const pts = q.map((p) => (p.length > 2 ? p : [...p, y + 0.012])); m.flat(f, pts, [pts.length > 3 ? 0 : q[0] === T[0] ? -1 : 1, 0.6, 1], lead); }
  if (near) for (const t of [0.33, 0.67]) m.mesh.bar(f.at(u0 + splay + (u1 - u0 - 2 * splay) * t, deep + 0.12, y + 0.02), f.at(u0 + (u1 - u0) * t, 0, y + rise), 0.016, lead, 5); // the rolls between its sheets
}

const BEADS = [0xc9b48a, 0xe6e1d2, 0x8a6a48, 0x5d7f8a, 0xb0543a, 0xd8cba6].map((c) => of('render', c));
// Goods in a shop's window, close to only, a finger's breadth before its dark glass at o: strings of beads and shells hung from `hang` ([from u, to u, top, lowest]), and small pots, boxes and bottles standing on `sill`
// ([from u, to u, y, tallest]). tones: what they are coloured.
export function shopGoods(m, f, o, { hang, sill, tones = BEADS, seed = 1 }) {
  if (m.level < 3) return; const pick = (n) => tones[Math.floor(chance(n) * tones.length)];
  if (hang) { const [a, b, top, low] = hang, n = Math.round((b - a) / 0.075); m.mesh.bar(f.at(a, o, top), f.at(b, o, top), 0.008, tones[2], 4); for (let i = 0; i < n; i++) { const u = a + ((b - a) * (i + 0.5)) / n, end = top - (top - low) * (0.35 + 0.65 * chance(seed + i * 3)); m.mesh.bar(f.at(u, o, top), f.at(u, o, end), 0.0025, tones[2], 3); for (let y = top - 0.05, k = 0; y > end; y -= 0.05 + 0.05 * chance(seed + i + k), k++) { const r = 0.007 + 0.011 * chance(seed + i * 5 + k); m.box(f, u - r, u + r, o - r, o + r, y - r, y + r, pick(seed + i * 7 + k), { under: true }); } } }
  if (sill) { const [a, b, y, tall] = sill; for (let u = a + 0.03, i = 0; u < b - 0.06; i++) { const w = 0.05 + 0.1 * chance(seed + i * 4.3), h = tall * (0.3 + 0.7 * chance(seed + i * 2.9)), z = Math.min(b, u + w); if (chance(seed + i * 1.7) < 0.75) block(m, f, u, z, o - 0.012, o + 0.012, y, y + h, pick(seed + i * 6.1), { c: 0.006 }); u = z + 0.02 + 0.05 * chance(seed + i); } }
}

// A T-shirt spread out in a shop's window, `wide` from sleeve to sleeve, its collar at y, before the dark glass at o (P1124); print: the colour of what is printed on its chest.
export function shownShirt(m, f, u, o, y, hex, { wide = 0.72, print = null } = {}) {
  if (m.level < 2) return; const k = wide / 0.72, cloth = of('render', hex), P = (list, d = 0) => list.map(([a, b]) => [u + a * k, o + d, y + b * k]);
  m.flat(f, P([[-0.21, -0.68], [0.21, -0.68], [0.2, -0.2], [-0.2, -0.2]]), [0, 1, 0], cloth); m.flat(f, P([[-0.2, -0.2], [0.2, -0.2], [0.2, -0.02], [0.08, 0], [0, -0.05], [-0.08, 0], [-0.2, -0.02]]), [0, 1, 0], { ...cloth, whole: true });
  for (const s of [-1, 1]) { const q = [[0.2, -0.02], [0.36, -0.2], [0.27, -0.29], [0.2, -0.2]].map(([a, b]) => [a * s, b]); m.flat(f, P(q), [0, 1, 0], { ...cloth, color: cloth.color.map((v) => v * 0.88) }); }
  if (print !== null) m.flat(f, P([[-0.1, -0.34], [0.1, -0.34], [0.1, -0.16], [-0.1, -0.16]], 0.004), [0, 1, 0], of('render', print));
}

const ROLLED = gloss(0x7b868b, 'grey', 150);
// A steel roller shutter, down: curved slats one over another between two guides, a heavier bar at its foot. u0..u1, y0..y1: the opening; o: the wall's face, the slats a little behind it.
export function rollerShutter(m, f, { u0, u1, y0, y1, o = 0, look = ROLLED, slat = 0.095, deep = 0.1 }) {
  const b = o - deep, t = look.color; if (m.level < 3) { const n = m.level > 1 ? Math.round((y1 - y0) / 0.3) : 1; for (let i = 0; i < n; i++) m.flat(f, [[u0, b, y0 + ((y1 - y0) * i) / n], [u1, b, y0 + ((y1 - y0) * i) / n], [u1, b, y0 + ((y1 - y0) * (i + 1)) / n], [u0, b, y0 + ((y1 - y0) * (i + 1)) / n]], [0, 1, 0], { ...look, color: t.map((v) => v * (i % 2 ? 0.95 : 1)) }); if (m.level < 2) return; }
  else { const n = Math.round((y1 - y0 - 0.09) / slat), h = (y1 - y0 - 0.09) / n; for (let i = 0; i < n; i++) { const y = y0 + 0.09 + i * h, line = [[b - 0.008, y], [b + 0.008, y + h * 0.2], [b + 0.014, y + h * 0.5], [b + 0.008, y + h * 0.8], [b - 0.008, y + h]]; for (let k = 1; k < 5; k++) m.flat(f, [[u0, ...line[k - 1]], [u1, ...line[k - 1]], [u1, ...line[k]], [u0, ...line[k]]], [0, line[k][1] - line[k - 1][1], line[k - 1][0] - line[k][0]], look); } }
  m.box(f, u0, u1, b - 0.01, b + 0.03, y0, y0 + 0.09, { ...look, color: t.map((v) => v * 0.9) }, { under: true }); for (const u of [u0, u1 - 0.07]) m.box(f, u, u + 0.07, b - 0.02, b + 0.045, y0, y1, { ...look, color: t.map((v) => v * 1.08) });
}

const PANE = gloss(0x232c36, 'black', 30), UPOVER = gloss(0xe6e8e6), HANDLE = gloss(0x24262a, 'black');
// A garage's up-and-over door: one sheet pressed in level ribs, its lock and handle low in the middle. u0..u1, y0..y1: the opening; o: the wall's face, `deep` in front of the door.
export function upAndOver(m, f, { u0, u1, y0, y1, o = 0, deep = 0.1, look = UPOVER, ribs = 9 }) {
  const b = o - deep, n = m.level > 2 ? ribs : 1, h = (y1 - y0 - 0.1) / n; m.flat(f, [[u0, b, y0], [u1, b, y0], [u1, b, y1], [u0, b, y1]], [0, 1, 0], look); if (m.level < 2) return;
  if (m.level > 2) for (let i = 0; i < n; i++) block(m, f, u0 + 0.07, u1 - 0.07, b, b + 0.014, y0 + 0.05 + i * h + 0.014, y0 + 0.05 + (i + 1) * h - 0.014, look, { c: 0.012 });
  for (const u of [u0, u1 - 0.05]) m.box(f, u, u + 0.05, b, b + 0.03, y0, y1, look); m.box(f, (u0 + u1) / 2 - 0.05, (u0 + u1) / 2 + 0.05, b + 0.014, b + 0.05, y0 + (y1 - y0) * 0.38, y0 + (y1 - y0) * 0.38 + 0.035, HANDLE, { under: true });
}

// A garage door of raised panels under each other in `rows` and `cols`, a dark joint between the rows (the store under Buzza Hill, P102). u0..u1, y0..y1: the opening; o: the wall's face, `deep` in front of the door; joint: how high the dark line is.
export function panelGarage(m, f, { u0, u1, y0, y1, o = 0, deep = 0.1, look = UPOVER, rows = 4, cols = 4, joint = 0.03 }) {
  const b = o - deep, h = (y1 - y0) / rows, w = (u1 - u0 - 0.1) / cols; if (m.level < 2) { m.flat(f, [[u0, b, y0], [u1, b, y0], [u1, b, y1], [u0, b, y1]], [0, 1, 0], look); return; }
  m.flat(f, [[u0, b, y0], [u1, b, y0], [u1, b, y1], [u0, b, y1]], [0, 1, 0], HANDLE);
  for (let i = 0; i < rows; i++) { const p = y0 + i * h, q = p + h - (i < rows - 1 ? joint : 0); m.box(f, u0, u1, b, b + 0.03, p, q, look, { under: true }); if (m.level > 2) for (let j = 0; j < cols; j++) { const a = u0 + 0.05 + j * w; block(m, f, a + 0.05, a + w - 0.05, b + 0.03, b + 0.05, p + 0.07, q - 0.07, look, { c: 0.016 }); } }
}

// A fire station's or workshop's door of broad level panels that slides up under the roof, a row of small dark lights with round corners in one of them (P510). u0..u1, y0..y1: its leaf, which may run on behind the piers; o: the wall's face, `deep` in front of it; lights: [[u0, u1], ...] at y0 `sill` to `head`.
export function sectionalDoor(m, f, { u0, u1, y0, y1, o = 0, deep = 0.4, look = UPOVER, panel = 0.5, lights = [], sill = 0, head = 0 }) {
  const b = o - deep, n = m.level > 2 ? Math.round((y1 - y0) / panel) : 1, h = (y1 - y0) / n, t = look.color; for (let i = 0; i < n; i++) { const y = y0 + i * h; m.flat(f, [[u0, b, y + (n > 1 ? 0.012 : 0)], [u1, b, y + (n > 1 ? 0.012 : 0)], [u1, b, y + h], [u0, b, y + h]], [0, 1, 0], look); if (n > 1) { m.flat(f, [[u0, b - 0.01, y], [u1, b - 0.01, y], [u1, b, y + 0.012], [u0, b, y + 0.012]], [0, 1, 0], { ...look, color: t.map((v) => v * 0.55) }); for (const k of [0.33, 0.66]) m.flat(f, [[u0, b + 0.002, y + h * k], [u1, b + 0.002, y + h * k], [u1, b + 0.002, y + h * k + 0.008], [u0, b + 0.002, y + h * k + 0.008]], [0, 1, 0], { ...look, color: t.map((v) => v * 0.86) }); } }
  if (m.level > 0.5) for (const [a, c] of lights) { const r = 0.07, s = m.level > 2 ? 4 : 1, ring = (g, d) => [[c - r, head - r, 0], [a + r, head - r, 1], [a + r, sill + r, 2], [c - r, sill + r, 3]].flatMap(([u, y, q]) => Array.from({ length: s + 1 }, (_, i) => { const w = ((q + i / s) * Math.PI) / 2; return [u + (r + g) * Math.cos(w), b + d, y + (r + g) * Math.sin(w)]; })); if (m.level > 2) m.flat(f, ring(0.025, 0.008), [0, 1, 0], HANDLE); m.flat(f, ring(0, 0.012), [0, 1, 0], PANE); }
}

// A shop's bay with a broad front and two slanting ends, white posts, panes in thin bars and a flat roof that stands out over it (P1691). u0..u1: where it meets the wall; it stands `deep` out, its ends slant over
// `splay`. foot: where the boards under it end; sill, head: the glass; top: of the flat roof; front: how many windows side by side; panes, side: [across, up] in each of those and in the ends; blind: how far a woven blind hangs.
export function splayedShopBay(m, f, { u0, u1, splay = 0.7, deep = 0.9, foot, sill, head, top, look = WHITE, lead = of('concrete', 0x8c8f90), front = 2, panes = [2, 3], side = panes, blind = 0, over = 0.12, seed = 90 }) {
  const P = [[u0, 0], [u0 + splay, deep], [u1 - splay, deep], [u1, 0]], out = (g) => { const k = g * 0.45; return [[u0 - g * 1.2, 0], [u0 + splay - k, deep + g], [u1 - splay + k, deep + g], [u1 + g * 1.2, 0]]; }, CANE = of('boards', 0x7d5a3d), post = 0.085, near = m.level > 2, fine = m.level > 1;
  const band = (g, a, b, c, d, h, y, z) => m.box(g, a, b, c, d, y, z, look, { under: true });
  for (let k = 1; k < 4; k++) {
    const A = f.at(...P[k - 1], 0), B = f.at(...P[k], 0), L = Math.hypot(B[0] - A[0], B[2] - A[2]), g = new Frame(A[0], A[2], B[0] - A[0], B[2] - A[2]), n = k === 2 ? front : 1, [across, up] = k === 2 ? panes : side, w = (L - post) / n;
    m.wall(g, { u0: 0, u1: L, y0: foot, top: [[0, sill - 0.05], [L, sill - 0.05]], look }); m.wall(g, { u0: 0, u1: L, y0: head + 0.05, top: [[0, top - 0.06], [L, top - 0.06]], look });
    for (let i = 0; i < n; i++) {
      const a = post + i * w, b = a + w - post;
      if (fine) { glazing(m, g, -0.02, { u0: a - 0.02, u1: b + 0.02, y0: sill - 0.04, top: [[a - 0.02, head + 0.04], [b + 0.02, head + 0.04]], at: Array.from({ length: across - 1 }, (_, j) => a + ((b - a) * (j + 1)) / across), rails: Array.from({ length: up - 1 }, (_, j) => sill + ((head - sill) * (j + 1)) / up), look, w: 0.036, seed, bare: true }); if (blind) m.flat(g, [[a, -0.012, head - blind], [b, -0.012, head - blind], [b, -0.012, head], [a, -0.012, head]], [0, 1, 0], CANE); }
      else m.window(g, 0.01, { u0: a, u1: b, y0: sill, y1: head, style: { split: [], grid: [across, up], curtains: false }, make: 'casement', paint: look, ajar: false });
    }
    for (let i = 0; i <= n; i++) band(g, i * w, i * w + post, -0.06, near ? 0.03 : 0.02, 0, sill - 0.05, head + 0.05);
  }
  for (const [g, y, z, l] of [[0.07, sill - 0.09, sill - 0.03, look], [0.03, head + 0.04, head + 0.12, look], [over, top - 0.11, top, look], [over + 0.02, top, top + 0.03, lead]]) { // the sill, a bead, the roof's edge and the lead on it
    const Q = out(g); for (let k = 1; k < 4; k++) m.flat(f, [[...Q[k - 1], y], [...Q[k], y], [...Q[k], z], [...Q[k - 1], z]], [-(Q[k][1] - Q[k - 1][1]), Q[k][0] - Q[k - 1][0], 0], l); m.flat(f, Q.map((q) => [...q, z]), [0, 0, 1], l); m.flat(f, Q.map((q) => [...q, y]), [0, 0, -1], l);
  }
}

const SHADOW = of('render', 0x17191b);
// A half-round hole for air in a thick wall, louvres across it, a sill under it (the Watch House, Tresco, P1316). Give the wall a hole of the same u0, u1, y0, y1 (no `style`); wall: the look of the wall round its head; deep: how far back the louvres stand.
export function lunetteVent(m, f, { u0, u1, y0, y1 }, { o = 0, wall, look, sill, deep = 0.14, n = 5 } = {}) {
  const c = (u0 + u1) / 2, r = (u1 - u0) / 2, h = y1 - y0, N = m.level > 2 ? 14 : 6, at = (k) => { const t = Math.PI * (1 - k / N); return [c + r * Math.cos(t), y0 + h * Math.sin(t)]; };
  m.flat(f, [[u0, o - deep, y0], [u1, o - deep, y0], [u1, o - deep, y1], [u0, o - deep, y1]], [0, 1, 0], m.level > 1 ? SHADOW : look);
  for (let k = 0; k < N; k++) { const [a, p] = at(k), [b, q] = at(k + 1); m.flat(f, [[a, o, p], [b, o, q], [b, o, y1], [a, o, y1]], [0, 1, 0], wall); m.flat(f, [[a, o, p], [b, o, q], [b, o - deep, q], [a, o - deep, p]], [c - (a + b) / 2, 0, y0 - (p + q) / 2], wall); }
  if (m.level > 1) { for (let i = 0; i < n; i++) { const a = y0 + (h * (i + 0.15)) / n, b = a + h / n, w = r * Math.sqrt(Math.max(0, 1 - ((a - y0) / h) ** 2)) - 0.005; m.flat(f, [[c - w, o - deep + 0.07, a], [c + w, o - deep + 0.07, a], [c + w, o - deep + 0.01, b], [c - w, o - deep + 0.01, b]], [0, 1, 0.6], look); } }
  if (sill) m.box(f, u0 - 0.07, u1 + 0.14, o - 0.05, o + 0.09, y0 - 0.1, y0, sill, { under: true });
}

// A doorway standing open, for a hole made with `style: null` and the same h: its frame, the dark room behind, and, with `half`, the lower leaf of a stable door shut across it up to that height (P354).
export function openDoorway(m, f, o, { u0, u1, y0, y1 }, { frame, leaf = frame, half = null, wide = 0.1, room = of('render', 0x17181a) }) {
  m.flat(f, [[u0, o - 0.1, y0], [u1, o - 0.1, y0], [u1, o - 0.1, y1], [u0, o - 0.1, y1]], [0, 1, 0], room); if (m.level < 1) return; const B = (a, b, p, q, c, d, l) => m.box(f, a, b, o + p, o + q, c, d, l, { under: true, back: true });
  B(u0, u0 + wide, -0.1, 0.04, y0, y1, frame); B(u1 - wide, u1, -0.1, 0.04, y0, y1, frame); B(u0 + wide, u1 - wide, -0.1, 0.04, y1 - wide, y1, frame);
  if (half) { const n = m.level > 2 ? 7 : 1, a = u0 + wide, w = (u1 - u0 - 2 * wide) / n; for (let i = 0; i < n; i++) B(a + w * i + 0.002, a + w * (i + 1) - 0.002, -0.07, -0.035, y0 + 0.03, half, leaf); B(a, u1 - wide, -0.075, -0.02, half - 0.05, half, leaf); }
}

// Dressed stones round the openings of a coursed wall: one long stone over each, and up its sides blocks long and short by turns. Gives the places [{ u0, u1, y0, y1, part }] to keep the wall's own stones out of (`skip` of ashlar); hand the same list to `dressed` to draw them.
// over: how far the long stone reaches past each side; high: its height; sides: how wide the long and the short blocks are; tall: how high each; foot: the height of the sill stone, 0 for none.
export const dressings = (holes, { over = 0.2, high = 0.3, sides = [0.42, 0.18], tall = 0.36, foot = 0.1, seed = 1 } = {}) => holes.flatMap((h, i) => {
  const r = (k) => chance(seed + i * 5.3 + k * 2.7), all = [{ u0: h.u0 - over * (0.8 + 0.5 * r(1)), u1: h.u1 + over * (0.8 + 0.5 * r(2)), y0: h.y1, y1: h.y1 + high, part: 'over' }], n = Math.max(1, Math.round((h.y1 - h.y0) / tall)), H = (h.y1 - h.y0) / n;
  for (const s of [-1, 1]) for (let k = 0; k < n; k++) { const w = sides[(k + (s > 0 ? 1 : 0) + i) % 2] * (0.85 + 0.3 * r(k * 2 + s + 9)), u = s < 0 ? h.u0 : h.u1; all.push({ u0: Math.min(u, u + s * w), u1: Math.max(u, u + s * w), y0: h.y0 + H * k, y1: h.y0 + H * (k + 1), part: 'side' }); }
  if (foot) all.push({ u0: h.u0 - 0.1, u1: h.u1 + 0.1, y0: h.y0 - foot, y1: h.y0, part: 'foot' });
  return all;
});
// The stones of `dressings` on a wall at o, their tones (looks) by turns; the sill stands `out` and is as deep as the opening.
export function dressed(m, f, o, list, { tones, sill = tones[0], out = 0.075, deep = 0.12, seed = 1 }) {
  if (m.level < 2) return;
  list.forEach((q, i) => { const e = 0.005, look = q.part === 'foot' ? sill : tones[Math.floor(chance(seed + i * 1.9) * tones.length)]; if (q.part === 'foot') m.box(f, q.u0, q.u1, o - deep, o + out, q.y0, q.y1, look, { under: true }); else block(m, f, q.u0 + e, q.u1 - e, o - 0.06, o + 0.02, q.y0 + e, q.y1 - e, look, { c: 0.006 }); });
}

// The head of a row of lights with round tops, as old shop fronts have (P668, P182): a painted board over n lights between u0 and u1, cut to an arc over each, from `spring` up to y1. The glass is a plain window behind it, of n lights. o: the board's face; post: what stands between two lights; rise: of a flatter arc.
export function roundHeads(m, f, { u0, u1, spring, y1, n, o, look, post = 0.05, edge = 0.05, rise = 9 }) {
  if (m.level < 2) return; const w = (u1 - u0 - 2 * edge + post) / n, N = m.level > 2 ? 10 : 4;
  for (let i = 0; i < n; i++) { const a = u0 + edge + w * i, b = a + w - post, c = (a + b) / 2, r = (b - a) / 2, at = (k) => { const t = Math.PI * (1 - k / N); return [c + r * Math.cos(t), spring + Math.min(r, rise, y1 - spring - 0.03) * Math.sin(t)]; };
    for (let k = 0; k < N; k++) { const [p, h] = at(k), [q, t] = at(k + 1); m.flat(f, [[p, o, h], [q, o, t], [q, o, y1], [p, o, y1]], [0, 1, 0], look); m.flat(f, [[p, o, h], [q, o, t], [q, o - 0.03, t], [p, o - 0.03, h]], [c - (p + q) / 2, 0, spring - (h + t) / 2], look); }
    if (i) m.flat(f, [[a - post, o, spring], [a, o, spring], [a, o, y1], [a - post, o, y1]], [0, 1, 0], look); }
  for (const [a, b] of [[u0, u0 + edge], [u1 - edge, u1]]) m.flat(f, [[a, o, spring], [b, o, spring], [b, o, y1], [a, o, y1]], [0, 1, 0], look);
}

// A plain Georgian door surround (Lyonesse, P182, P668): a flat pilaster each side on a block, a deep frieze, and a broad flat hood on two mouldings. u0, u1: the opening; foot: the pavement; head: the opening's top; top: the hood's; pil: a pilaster's width; out: how far it stands out; over: how far the hood reaches past the pilasters, deep: out from the wall.
export function pilasterDoorcase(m, f, { u0, u1, foot, head, top, pil = 0.34, out = 0.14, over = 0.42, deep = 0.46, look }) {
  const B = (a, b, t, y, z, c = 0.008) => (m.level > 1 ? block(m, f, a, b, -0.02, t, y, z, look, { c }) : m.box(f, a, b, 0, t, y, z, look, { under: true })), a = u0 - pil, b = u1 + pil, slab = top - 0.13;
  for (const [p, q] of [[a, u0], [u1, b]]) { B(p, q, out, foot, head + 0.02); if (m.level < 2) continue; B(p - 0.025, q + 0.025, out + 0.03, foot, foot + 0.3); B(p - 0.03, q + 0.03, out + 0.035, head - 0.1, head - 0.03, 0.012); B(p - 0.015, q + 0.015, out + 0.018, head - 0.03, head + 0.02); m.box(f, p + 0.07, q - 0.07, out, out + 0.014, foot + 0.42, head - 0.2, look); }
  B(a, b, out + 0.01, head + 0.02, slab - 0.1); if (m.level > 1) { B(a - 0.05, b + 0.05, out + 0.07, slab - 0.11, slab - 0.05, 0.02); B(a - 0.14, b + 0.14, out + 0.16, slab - 0.05, slab, 0.02); } B(a - over, b + over, deep, slab, top, 0.03);
}

// Dressed stones up both sides of an opening in a rendered wall, long and short by turns, under one long lintel (the Strand's Catholic church, P182, P668). u0, u1: the opening; y0, y1: its foot and head; o: the wall's face.
export function blockedJambs(m, f, { u0, u1, y0, y1, tones, lintel, high = 0.36, seed = 1, o = 0, over = 0.3 }) {
  if (m.level > 1) for (const [u, s] of [[u0, -1], [u1, 1]]) for (let y = y0, i = 0; y < y1 - 0.1; i++) {
    const h = i && y1 - y < high * 1.4 ? y1 - y : high, l = i % 2 ? 0.34 + 0.06 * chance(i + seed) : 0.1, c = tones[Math.floor(chance(i * 3.7 + seed + s) * tones.length)];
    block(m, f, Math.min(u, u + s * l), Math.max(u, u + s * l), o - 0.3, o + 0.02, y + 0.005, y + h - 0.005, { ...of('concrete', 0), color: c.map((v) => v * (0.9 + 0.2 * chance(i * 2.1 + seed))) }, { c: 0.012 }); y += h; }
  m.box(f, u0 - over, u1 + over, o - 0.3, o + 0.06, y1, y1 + 0.13, lintel, { under: true });
}

// A white sash at the back of a deep opening in a rendered wall, whose sides, head and ledge are painted `look` (the pink house on the Strand, P668, P207). h: the hole, left bare by its wall; deep: how far back the sash stands.
export function paintedReveal(m, f, { u0, u1, y0, y1 }, look, { deep = 0.16, sash = gloss(0xeeefec), across = 2, style } = {}) {
  const D = -deep; m.window(f, D, boxSash(u0 + 0.05, u1 - 0.02, y0 + 0.12, y1 - 0.01, across, { paint: sash, frame: 0.085, style })); if (m.level < 1) return;
  for (const [u, s] of [[u0 + 0.004, 1], [u1 - 0.004, -1]]) m.flat(f, [[u, 0.01, y0], [u, D - 0.01, y0], [u, D - 0.01, y1], [u, 0.01, y1]], [s, 0, 0], look); m.box(f, u0, u0 + 0.06, D - 0.05, D + 0.02, y0, y1, look); m.flat(f, [[u0, 0, y1 - 0.004], [u1, 0, y1 - 0.004], [u1, D, y1 - 0.004], [u0, D, y1 - 0.004]], [0, 0, -1], look);
  m.box(f, u0, u1, D - 0.05, D + 0.03, y0, y0 + 0.13, look); m.box(f, u0 - 0.07, u1 + 0.07, D, 0.07, y0 - 0.06, y0 + 0.01, look, { under: true });
}

const SEAM = gloss(0x3a0d10, 'red');
// Tall folding doors of upright boards, as a boathouse has: u0 to u1, y0 to y1, standing at o. seams: where one leaf meets the next; hinges: [[u, ...], [y, ...]], a pair of plates at every crossing (P458, P128).
export function foldingDoors(m, f, { u0, u1, y0, y1, o = 0, look, seams = [], hinges = [[], []], iron = gloss(0xa79a86, 'grey'), wide = 0.105 }) {
  if (m.level < 3) { m.flat(f, [[u0, o, y0], [u1, o, y0], [u1, o, y1], [u0, o, y1]], [0, 1, 0], look); if (m.level > 1) for (const u of seams) m.flat(f, [[u - 0.015, o + 0.004, y0], [u + 0.015, o + 0.004, y0], [u + 0.015, o + 0.004, y1], [u - 0.015, o + 0.004, y1]], [0, 1, 0], SEAM); }
  else { for (const u of seams) m.flat(f, [[u - 0.008, o - 0.011, y0], [u + 0.008, o - 0.011, y0], [u + 0.008, o - 0.011, y1], [u - 0.008, o - 0.011, y1]], [0, 1, 0], SEAM); const edges = [u0, ...seams, u1]; for (let k = 1; k < edges.length; k++) { const a = edges[k - 1] + 0.006, b = edges[k] - 0.006, n = Math.round((b - a) / wide), w = (b - a) / n; for (let i = 0; i < n; i++) { const p = a + i * w, q = p + w, e = 0.011; // each board with a small slope at either edge
    m.flat(f, [[p + e, o, y0], [q - e, o, y0], [q - e, o, y1], [p + e, o, y1]], [0, 1, 0], look); m.flat(f, [[p, o - 0.011, y0], [p + e, o, y0], [p + e, o, y1], [p, o - 0.011, y1]], [-1, 1, 0], look); m.flat(f, [[q - e, o, y0], [q, o - 0.011, y0], [q, o - 0.011, y1], [q - e, o, y1]], [1, 1, 0], look); } } }
  if (m.level > 1) for (const u of hinges[0]) for (const y of hinges[1]) { for (const s of [-1, 1]) m.box(f, u + s * 0.07 - 0.045, u + s * 0.07 + 0.045, o, o + 0.014, y - 0.055, y + 0.055, iron, { under: true }); if (m.level > 2) m.mesh.bar(f.at(u, o + 0.016, y - 0.06), f.at(u, o + 0.016, y + 0.06), 0.014, iron, 6); }
}

// One stone over an opening from u0 to u1 whose ends run outward as they rise, wider by `splay` at each end at its top (P699); y: its underside. Lies just in front of the wall's own stones.
export const splayedLintel = (m, f, u0, u1, y, { high = 0.3, splay = 0.24, look, out = 0.018, o = 0 } = {}) => { if (m.level < 1) return; const p = o + out; m.flat(f, [[u0 - 0.01, p, y], [u1 + 0.01, p, y], [u1 + splay, p, y + high], [u0 - splay, p, y + high]], [0, 1, 0], look); if (m.level > 2) m.flat(f, [[u0 - 0.01, p, y], [u1 + 0.01, p, y], [u1 + 0.01, o - 0.1, y], [u0 - 0.01, o - 0.1, y]], [0, 0, -1], look); };

const DOORGAP = of('concrete', 0x1f1c19), DOORIRON = gloss(0x3a3633, 'grey', 190);
// Doors of old upright boards let into a boarded wall, one leaf or two, as on a shed (P1607): u0..u1, y0..y1 the opening, its face `deep` behind o; leaves: where two leaves meet, or none; wide: a board; tones: their colours; trim: boards round the opening, { w, look };
// bolt: [u0, u1, y] a bar across; pull: [u, y] a handle; hinges: heights of strap hinges on each leaf's outer side.
export function plankDoors(m, f, { u0, u1, y0, y1, o = 0, deep = 0.08, leaves = [], wide = 0.105, tones = [0x8f897f, 0x857f75, 0x99938a], trim, bolt, pull, hinges = [], seed = 1 }) {
  const d = o - deep, near = m.level > 2, flat = of('render', tones[0]); if (m.level < 1.5) { m.flat(f, [[u0, o + 0.01, y0], [u1, o + 0.01, y0], [u1, o + 0.01, y1], [u0, o + 0.01, y1]], [0, 1, 0], flat); return; }
  m.flat(f, [[u0, d, y0], [u1, d, y0], [u1, d, y1], [u0, d, y1]], [0, 1, 0], near ? DOORGAP : flat); m.flat(f, [[u0, d, y1], [u1, d, y1], [u1, o, y1], [u0, o, y1]], [0, 0, -1], DOORGAP); for (const [u, s] of [[u0, 1], [u1, -1]]) m.flat(f, [[u, d, y0], [u, o, y0], [u, o, y1], [u, d, y1]], [s, 0, 0], flat);
  const ends = [u0, ...leaves, u1], T = 0.016;
  if (near) for (let k = 1; k < ends.length; k++) { const a = ends[k - 1] + 0.008, b = ends[k] - 0.008, n = Math.max(1, Math.round((b - a) / wide)), w = (b - a) / n; for (let i = 0; i < n; i++) { const s = seed + k * 17 + i * 3.1, t = timber(f, tones[Math.floor(chance(s) * tones.length)], 'y', s), v = 0.86 + 0.26 * chance(s + 1), foot = y0 + 0.02 + 0.015 * chance(s + 2); block(m, f, a + i * w + 0.002, a + (i + 1) * w - 0.002, d, d + T, foot, y1 - 0.012, { ...t, color: t.color.map((c) => c * v) }, { c: 0.003 }); }
    for (const y of hinges) { const left = k === 1; block(m, f, left ? a : b - 0.34, left ? a + 0.34 : b, d + T, d + T + 0.006, y - 0.018, y + 0.018, DOORIRON, { c: 0.002 }); } }
  else for (const u of leaves) if (m.level > 1) m.flat(f, [[u - 0.012, d + 0.004, y0], [u + 0.012, d + 0.004, y0], [u + 0.012, d + 0.004, y1], [u - 0.012, d + 0.004, y1]], [0, 1, 0], DOORGAP);
  if (trim && m.level > 1) { const w = trim.w; for (const [a, b, p, q] of [[u0 - w, u0, y0, y1 + w], [u1, u1 + w, y0, y1 + w], [u0, u1, y1, y1 + w]]) block(m, f, a, b, o, o + 0.045, p, q, trim.look, { c: 0.004 }); }
  if (near && bolt) { const [a, b, y] = bolt; m.mesh.bar(f.at(a, d + T + 0.02, y), f.at(b, d + T + 0.02, y), 0.011, DOORIRON, 8); for (const u of [a + 0.06, b - 0.06]) block(m, f, u - 0.02, u + 0.02, d + T, d + T + 0.034, y - 0.025, y + 0.025, DOORIRON, { c: 0.003 }); } if (near && pull) block(m, f, pull[0] - 0.018, pull[0] + 0.018, d + T, d + T + 0.035, pull[1] - 0.07, pull[1] + 0.07, DOORIRON, { c: 0.006 });
}

// A smooth band of cut stone round a square opening h ({ u0, u1, y0, y1 }) in a rough wall: one long lintel, one sill, a tall stone each side, their inner edges cut back at a slant, and their sides going `deep` into the wall (the Masonic Hall, P1144).
// Give the wall the hole `bandHole(h, how)` and set the window at -deep yourself. over, side, foot: how broad the band is; chamfer: the slant's width; out: how far it stands from the wall.
export function stoneBand(m, f, h, { over = 0.24, side = 0.24, foot = 0.24, deep = 0.3, out = 0.022, chamfer = 0.05, tones = [0xb3a68f, 0xaa9d87, 0xbaad97], seed = 1 } = {}) {
  const { u0, u1, y0, y1 } = h, T = shades(tones), look = (i) => ({ layer: LAYER.concrete, color: T[Math.floor(chance(seed + i * 2.3) * T.length)].map((v) => v * (0.94 + 0.12 * chance(seed + i))) }), c = m.level > 1 ? chamfer : 0, q = (p, n, k) => m.flat(f, p, n, k), e = m.level > 2 ? 0.004 : 0;
  [[u0, -1], [u1, 1]].forEach(([u, s], i) => { const a = u + s * c, b = u + s * side, k = look(i); q([[a, out, y0 + e], [b, out, y0 + e], [b, out, y1 - e], [a, out, y1 - e]], [0, 1, 0], k); if (c) q([[a, out, y0 - c], [u, out - c, y0], [u, out - c, y1], [a, out, y1 + c]], [-s, 1, 0], k); q([[u, out - c, y0], [u, -deep, y0], [u, -deep, y1], [u, out - c, y1]], [-s, 0, 0], k); if (c) q([[b, 0, y0], [b, out, y0], [b, out, y1], [b, 0, y1]], [s, 0, 0], k); });
  [[y1, 1, over, look(3)], [y0, -1, foot, look(4)]].forEach(([y, s, w, k]) => { const a = y + s * c, b = y + s * w, l = u0 - side, r = u1 + side, L = u0 - c, R = u1 + c; q([[l, out, b], [r, out, b], [r, out, a], [l, out, a]], [0, 1, 0], k); if (c) for (const [x, z] of [[l, L], [R, r]]) q([[x, out, y], [z, out, y], [z, out, a], [x, out, a]], [0, 1, 0], k); if (c) q([[L, out, a], [R, out, a], [u1, out - c, y], [u0, out - c, y]], [0, 1, -s], k); q([[u0, out - c, y], [u1, out - c, y], [u1, -deep, y], [u0, -deep, y]], [0, 0, -s], k); if (c) q([[l, 0, b], [r, 0, b], [r, out, b], [l, out, b]], [0, 0, s], k); });
}
// The hole in the wall for a `stoneBand` round h, with the same settings.
export const bandHole = (h, { over = 0.24, side = 0.24, foot = 0.24, deep = 0.3 } = {}) => ({ u0: h.u0 - side, u1: h.u1 + side, y0: h.y0 - foot, y1: h.y1 + over, style: null, sill: false, deep });

// The same band round a doorway with an arched head p (`roundArch`, its `holes` the wall's): a tall smooth stone up each side on a foot that stands out, and a few long ones round the head (the Masonic Hall, P1144). ring: how broad; feet: { high, out, wide, look } or null.
export function stoneArch(m, f, p, { ring = 0.26, deep = 0.35, out = 0.03, chamfer = 0.06, tones = [0xb3a68f, 0xaa9d87, 0xbaad97], stones = 5, feet = null, seed = 1 } = {}) {
  const n = m.level > 2 ? 10 : 4, c = m.level > 1 ? chamfer : 0, T = shades(tones), look = (i) => ({ layer: LAYER.concrete, color: T[Math.floor(chance(seed + i * 2.3) * T.length)].map((v) => v * (0.94 + 0.12 * chance(seed + i))) }), line = (w) => { const a = p.arc(n, w); return [[p.c - p.r - w, p.foot], ...(a[0][0] > a.at(-1)[0] ? [...a].reverse() : a), [p.c + p.r + w, p.foot]]; }, A = line(0), B = line(c), C = line(ring);
  for (let i = 1; i < A.length; i++) {
    const k = look(i === 1 ? 0 : i === A.length - 1 ? 1 : 2 + Math.floor(((i - 2) / (A.length - 3)) * stones)), j = i - 1, n1 = [p.c - (A[i][0] + A[j][0]) / 2, 0, i === 1 || i === A.length - 1 ? 0 : p.spring - (A[i][1] + A[j][1]) / 2], up = ([u, y], o) => [u, o, y];
    m.flat(f, [up(B[j], out), up(B[i], out), up(C[i], out), up(C[j], out)], [0, 1, 0], k); if (c) m.flat(f, [up(A[j], out - c), up(A[i], out - c), up(B[i], out), up(B[j], out)], [n1[0], 0.6, n1[2]], k); m.flat(f, [up(A[j], out - c), up(A[i], out - c), up(A[i], -deep), up(A[j], -deep)], n1, k); if (c) m.flat(f, [up(C[j], 0), up(C[i], 0), up(C[i], out), up(C[j], out)], n1.map((v) => -v), k);
  }
  if (feet && m.level > 0.5) for (const s of [-1, 1]) { const a = p.c + s * (p.r - 0.005), b = p.c + s * (p.r + ring + (feet.wide ?? 0.12)); block(m, f, Math.min(a, b), Math.max(a, b), -deep, out + (feet.out ?? 0.05), p.foot - 0.3, p.foot + feet.high, feet.look, { c: 0.05 }); }
}

// A run of n lights close under the eaves between deep stone posts, over one long sill (the Masonic Hall, P1144): plain white frames set far back. Give the wall the hole `runHole(r)`. post: how wide each stone is; deep: how far back the glass is; band: how high the sill's face is.
export function lightRun(m, f, { u0, u1, y0, y1, n, post = 0.2, deep = 0.3, band = 0.2, out = 0.03, tones = [0xbfb29c, 0xb5a892, 0xc8bba6], paint = SASH_WHITE, seed = 1 }) {
  const T = shades(tones), look = (i) => ({ layer: LAYER.concrete, color: T[Math.floor(chance(seed + i * 2.9) * T.length)].map((v) => v * (0.93 + 0.14 * chance(seed + i))) }), w = (u1 - u0 + post) / n, near = m.level > 2;
  if (m.level < 1) { m.window(f, 0.02, { u0, u1, y0, y1, style: n, look: look(0), frame: post * 0.6 }); return; }
  for (let i = 0; i < n; i++) { const a = u0 + w * i, b = a + w - post; m.window(f, -deep + 0.04, { u0: a, u1: b, y0, y1, style: { split: [] }, make: 'casement', paint, frame: 0.05, ajar: false, sill: false }); if (i < n - 1) near ? block(m, f, b, b + post, -deep, 0.012, y0, y1, look(i), { c: 0.012 }) : m.box(f, b, b + post, -deep, 0.012, y0, y1, look(i)); }
  const k = near ? Math.max(1, Math.round((u1 - u0) / 1.3)) : 1; for (let i = 0; i < k; i++) { const a = u0 - 0.1 + ((u1 - u0 + 0.2) * i) / k, b = u0 - 0.1 + ((u1 - u0 + 0.2) * (i + 1)) / k - (near ? 0.006 : 0); m.box(f, a, b, -deep, out, y0 - band, y0, look(i + 20), { under: true }); }
  for (const [u, s] of [[u0, 1], [u1, -1]]) m.flat(f, [[u + s * 0.004, 0, y0], [u + s * 0.004, -deep, y0], [u + s * 0.004, -deep, y1], [u + s * 0.004, 0, y1]], [s, 0, 0], look(s + 9));
}
// The hole in the wall for a `lightRun`.
export const runHole = ({ u0, u1, y0, y1, deep = 0.3 }) => ({ u0, u1, y0, y1, style: null, sill: false, deep });

const HOOD_STONE = shades([0x8a7c68, 0x7e705d, 0x96876f]);
const outline = (p, n, d, foot) => [[p.c + p.r + d, foot], ...p.arc(n, d), [p.c - p.r - d, foot]]; // up one side of an arched opening, over and down the other, d outside it
// A moulding of stone that follows the head of an arched opening p (a `roundArch`) and comes down `legs` below its spring, or to the height `foot` (the Town Hall, P465, P1598): from: how far outside the opening it begins, wide: its breadth, out: how proud it stands, in two steps; stops: how far its feet turn outward; key: { wide, high, out } of a keystone, or null.
export function archHood(m, f, p, { from = 0, wide = 0.2, out = 0.11, legs = 0.25, foot = p.spring - legs, stops = 0, key = { wide: 0.2, high: 0.36, out: 0.17 }, tones = HOOD_STONE, grown = of('concrete', 0x96896e), step = 0.45, seed = 1 } = {}) {
  const n = m.level > 2 ? 9 : m.level > 1 ? 3 : 2, A = outline(p, n, from, foot), M = outline(p, n, from + wide * step, foot), B = outline(p, n, from + wide, foot), low = out * 0.55, look = (i) => ({ layer: LAYER.concrete, color: tones[Math.floor(chance(Math.floor(i / 3) * 3.1 + seed) * tones.length)].map((v) => v * (0.92 + 0.16 * chance(Math.floor(i / 3) + seed))) });
  for (let i = 1; i < A.length; i++) {
    const q = (P, Q, a, b, dir) => m.flat(f, [[P[i - 1][0], a, P[i - 1][1]], [P[i][0], a, P[i][1]], [Q[i][0], b, Q[i][1]], [Q[i - 1][0], b, Q[i - 1][1]]], dir, look(i)), e = [(A[i][0] + A[i - 1][0]) / 2 - p.c, 0, Math.max(0, (A[i][1] + A[i - 1][1]) / 2 - p.spring)];
    if (m.level > 1) { q(A, M, low, low, [0, 1, 0]); q(M, M, low, out, [-e[0], 0, -e[2]]); q(M, B, out, out, [0, 1, 0]); } else q(A, B, out, out, [0, 1, 0]);
    if (m.level < 2) continue; q(A, A, 0, low, [-e[0], 0, -e[2]]); m.flat(f, [[B[i - 1][0], out, B[i - 1][1]], [B[i][0], out, B[i][1]], [B[i][0], 0, B[i][1]], [B[i - 1][0], 0, B[i - 1][1]]], e, i > 2 && i < A.length - 2 ? grown : look(i));
  }
  for (const s of [-1, 1]) { const a = p.c + s * (p.r + from), b = a + s * (wide + stops); if (stops) block(m, f, Math.min(a, b), Math.max(a, b), 0, out + 0.01, foot - wide * 0.5, foot + wide * 0.35, look(1), { c: 0.01, back: false }); else if (m.level > 1) m.flat(f, [[a, 0, foot], [b, 0, foot], [b, out, foot], [a, out, foot]], [0, 0, -1], look(1)); }
  if (key && m.level < 2) { const w = key.wide / 2; m.flat(f, [[p.c - w, key.out, p.top + from], [p.c + w, key.out, p.top + from], [p.c + w, key.out, p.top + key.high], [p.c - w, key.out, p.top + key.high]], [0, 1, 0], look(5)); } else if (key) { const y = p.top + from - 0.015, h = p.top + key.high, w = key.wide / 2, t = look(5); m.flat(f, [[p.c - w * 0.78, key.out, y], [p.c + w * 0.78, key.out, y], [p.c + w, key.out, h], [p.c - w, key.out, h]], [0, 1, 0], t); for (const s of [-1, 1]) m.flat(f, [[p.c + s * w * 0.78, 0, y], [p.c + s * w * 0.78, key.out, y], [p.c + s * w, key.out, h], [p.c + s * w, 0, h]], [s, 0, 0], t); m.flat(f, [[p.c - w * 0.78, 0, y], [p.c + w * 0.78, 0, y], [p.c + w * 0.78, key.out, y], [p.c - w * 0.78, key.out, y]], [0, 0, -1], t); if (m.level > 1) block(m, f, p.c - w - 0.03, p.c + w + 0.03, 0, key.out + 0.03, h, h + 0.06, t, { c: 0.012, back: true }); else m.flat(f, [[p.c - w, 0, h], [p.c + w, 0, h], [p.c + w, key.out, h], [p.c - w, key.out, h]], [0, 0, 1], t); }
}

// A window or a fixed light filling an arched opening p (a `roundArch`), its glass at o behind the wall's face: a painted frame that follows the arch, upright `bars` at shares of its width, a meeting rail at the share `meet` of its height (0: none), the lower sash a little behind the upper. rails: other level bars, as shares; fan: bars like a fan over the spring; low: [share of its height, look] of a panel in its foot; reveal: the sides of the opening. From afar give it an `o` a little in front of the wall, which then needs no hole.
export function archedSash(m, f, p, o, { look = UPVC_WHITE, reveal = of('concrete', 0x8b7d68), frame = 0.075, bar = 0.028, bars = [0.5], meet = 0.5, rails = [], fan = 0, low = null, seed = 1, curtains = true } = {}) {
  const near = m.level > 2, n = near ? 9 : m.level > 1 ? 5 : 2, edge = outline(p, n, 0, p.foot), H = p.top - p.foot, box = { layer: LAYER.render, color: lin(0xffffff), whole: true, seed, face: [2 * p.r, H], uv: (q) => [(q[0] - f.x) * f.t[0] + (q[2] - f.z) * f.t[1] - p.c + p.r, q[1] - p.foot] };
  if (o < 0) for (let i = 1; i < edge.length; i++) { const [a, y] = edge[i - 1], [b, z] = edge[i]; m.flat(f, [[a, 0, y], [b, 0, z], [b, o, z], [a, o, y]], [p.c - (a + b) / 2, 0, i > 1 && i < edge.length - 1 ? p.spring - 0.2 - (y + z) / 2 : 0], reveal); } if (o < 0) m.flat(f, [[p.c - p.r, 0, p.foot], [p.c + p.r, 0, p.foot], [p.c + p.r, o, p.foot], [p.c - p.r, o, p.foot]], [0, 0, 1], reveal);
  m.flat(f, edge.map(([u, y]) => [u, o, y]), [0, 1, 0], m.level < 2 ? { ...box, open: 6, door: (meet ? 10 : 0) + bars.length + 1, color: look.color } : { ...box, open: 7, door: curtains ? 0 : 1 }); if (m.level < 2) { if (low) m.flat(f, [[p.c - p.r, o + 0.02, p.foot], [p.c + p.r, o + 0.02, p.foot], [p.c + p.r, o + 0.02, p.foot + H * low[0]], [p.c - p.r, o + 0.02, p.foot + H * low[0]]], [0, 1, 0], low[1]); return; }
  const inner = outline(p, n, -frame, p.foot + frame * 1.2).map(([u, y]) => [Math.max(p.c - p.r + frame, Math.min(p.c + p.r - frame, u)), y]), F = o + 0.06, B = (a, b, y, z, q = F - 0.012, from = o) => block(m, f, a, b, from, q, y, z, look, { c: near ? 0.005 : 0.003, back: false });
  for (let i = 1; i < edge.length; i++) { const E = (L, k, q) => [L[k][0], q, L[k][1]]; m.flat(f, [E(edge, i - 1, F), E(edge, i, F), E(inner, i, F), E(inner, i - 1, F)], [0, 1, 0], look); m.flat(f, [E(inner, i - 1, F), E(inner, i, F), E(inner, i, o), E(inner, i - 1, o)], [p.c - (inner[i][0] + inner[i - 1][0]) / 2, 0, i > 1 && i < edge.length - 1 ? p.spring - 0.2 - inner[i][1] : 0], look); }
  B(p.c - p.r, p.c + p.r, p.foot, p.foot + frame * 1.2, F + 0.02); const at = (k) => p.foot + H * k, head = (u) => { const d = Math.abs(u - p.c); let a = p.spring - 0.3, b = p.top; for (let i = 0; i < 14; i++) { const y = (a + b) / 2; if (p.wide(y) > d + 0.01) a = y; else b = y; } return a - frame * 0.7; }, L = p.c - p.r + frame, R = p.c + p.r - frame, foot = low ? at(low[0]) : p.foot + frame, top = fan ? p.spring : null;
  for (const t of bars) { const u = L + (R - L) * t; B(u - bar / 2, u + bar / 2, foot, top ?? head(u), F - 0.02); } if (meet) { B(L, R, at(meet) - 0.022, at(meet) + 0.022, F + 0.004); if (near) for (const [s, u] of [[1, L], [-1, R]]) B(Math.min(u, u + s * 0.03), Math.max(u, u + s * 0.03), at(meet) - 0.075, at(meet) - 0.022, F); } for (const k of rails) B(L, R, at(k) - bar / 2, at(k) + bar / 2, F - 0.016);
  if (fan) { B(L, R, p.spring - 0.03, p.spring + 0.03, F); for (let i = 1; i <= fan; i++) { const t = (Math.PI * i) / (fan + 1), c = Math.cos(t), s = Math.sin(t); let k = 0.05; while (k < 3 && p.spring + s * k < p.top - frame && Math.abs(c * k) < p.wide(p.spring + s * k) - frame) k += 0.02; const e = bar / 2; m.flat(f, [[p.c - s * e, F - 0.02, p.spring + c * e], [p.c + s * e, F - 0.02, p.spring - c * e], [p.c + c * k + s * e, F - 0.02, p.spring + s * k - c * e], [p.c + c * k - s * e, F - 0.02, p.spring + s * k + c * e]], [0, 1, 0], look); } }
  if (low) { const y = at(low[0]); block(m, f, L, R, o, F - 0.02, p.foot + frame, y, low[1], { c: 0.004 }); B(L, R, y - 0.025, y + 0.03, F); }
}

// A smooth painted surround that follows an arched opening p (a `roundArch`) from its sill up one side, over and down the other, with a sill of the same under it (the Old Wesleyan Chapel, Hugh Town, P1403): wide: its breadth, out: how proud it stands; sill: how high the sill is, 0 for none, past: how far it reaches beyond the surround.
export function archBand(m, f, p, { wide = 0.12, out = 0.03, sill = 0.12, past = 0.05, look = of('render', 0xeeece5) } = {}) {
  const n = m.level > 2 ? 9 : m.level > 1 ? 5 : 2, A = outline(p, n, 0, p.foot), B = outline(p, n, wide, p.foot), whole = { ...look, whole: true }; if (sill) m.box(f, p.c - p.r - wide - past, p.c + p.r + wide + past, 0, out + 0.06, p.foot - sill, p.foot + 0.01, whole, { under: true });
  for (let i = 1; i < A.length; i++) { const at = (L, k, o) => [L[k][0], o, L[k][1]], e = [(B[i][0] + B[i - 1][0]) / 2 - p.c, 0, i > 1 && i < A.length - 1 ? (B[i][1] + B[i - 1][1]) / 2 - p.spring : 0]; m.flat(f, [at(A, i - 1, out), at(A, i, out), at(B, i, out), at(B, i - 1, out)], [0, 1, 0], whole); if (m.level > 1) m.flat(f, [at(B, i - 1, 0), at(B, i, 0), at(B, i, out), at(B, i - 1, out)], e, look); }
}

// An arched opening p that has been walled up: a smooth panel `deep` behind the wall's face, its sides in `reveal`.
export function blindArch(m, f, p, { deep = 0.12, look = of('render', 0xc9bda0), reveal = of('concrete', 0x8b7d68) } = {}) {
  const n = m.level > 2 ? 9 : m.level > 1 ? 5 : 2, edge = outline(p, n, 0, p.foot); m.flat(f, edge.map(([u, y]) => [u, -deep, y]), [0, 1, 0], look); if (deep <= 0) return;
  for (let i = 1; i < edge.length; i++) { const [a, y] = edge[i - 1], [b, z] = edge[i]; m.flat(f, [[a, 0, y], [b, 0, z], [b, -deep, z], [a, -deep, y]], [p.c - (a + b) / 2, 0, i > 1 && i < edge.length - 1 ? p.spring - 0.2 - (y + z) / 2 : 0], reveal); } m.flat(f, [[p.c - p.r, 0, p.foot], [p.c + p.r, 0, p.foot], [p.c + p.r, -deep, p.foot], [p.c - p.r, -deep, p.foot]], [0, 0, 1], reveal);
}

// A heavy stone sill from u0 to u1, its top at y, on a pair of small corbels (or none, `under` false).
export function corbelSill(m, f, u0, u1, y, { high = 0.14, out = 0.16, under = true, look = of('concrete', 0x877965) } = {}) {
  block(m, f, u0, u1, -0.05, out, y - high, y, look, { c: 0.018 }); if (!under || m.level < 2) return;
  for (const u of [u0 + 0.06, u1 - 0.24]) { block(m, f, u, u + 0.18, -0.02, out * 0.72, y - high - 0.1, y - high, look, { c: 0.02 }); block(m, f, u + 0.03, u + 0.15, -0.02, out * 0.4, y - high - 0.17, y - high - 0.1, look, { c: 0.02 }); }
}

// Papers taped up inside a window or stood on its sill, notices and price lists and a blind half down, drawn on the glass at o: each [u0, u1, y0, y1, its colour, the colour of its writing if it has any] (P36).
export function windowPapers(m, f, o, papers) {
  if (m.level < 2) return; papers.forEach(([u0, u1, y0, y1, hex, ink], i) => { const z = o + 0.0015 * (i % 4); m.flat(f, [[u0, z, y0], [u1, z, y0], [u1, z, y1], [u0, z, y1]], [0, 1, 0], of('concrete', hex)); if (ink !== undefined) writing(m, f, u0 + 0.02, u1 - 0.02, y0 + 0.02, y1 - 0.02, z + 0.001, of('render', ink), 0.032, i * 3.3 + u0); });
}

// Upright slatted blinds, drawn shut behind big panes (the peach house over Porthmellon, P1524): pale strips side by side, each a little darker down one edge, under a dark rail. o: just before the glass; the window's own middle bar stands before them.
export function uprightBlinds(m, f, o, { u0, u1, y0, y1, wide = 0.089, head = 0.07, tones = [0xe3e9ea, 0xdbe3e5, 0xe9edec, 0xd6dfe2], shade = 0xbcc8cc, rail = 0x59605f, seed = 1 }) {
  if (m.level < 1) return; const z = o + 0.012, strip = (a, b, p, q, hex, d = 0) => m.flat(f, [[a, z + d, p], [b, z + d, p], [b, z + d, q], [a, z + d, q]], [0, 1, 0], of('concrete', hex));
  if (m.level > 2) { const n = Math.max(1, Math.round((u1 - u0) / wide)), w = (u1 - u0) / n; for (let i = 0; i < n; i++) { const a = u0 + i * w; strip(a, a + w * 0.84, y0, y1 - head, tones[Math.floor(chance(seed + i * 3.7) * tones.length)]); strip(a + w * 0.84, a + w, y0, y1 - head, shade); } } else strip(u0, u1, y0, y1 - head, tones[1]);
  strip(u0, u1, y1 - head, y1, rail);
}

// A narrow white door of boards with two tall clear lights in its upper half, as garden rooms have (Covean Cottage, P630): y: where its glass begins; flap: [u from its left edge, y over its foot] of a cat's door in it. Its glass is left out close to, like that of `clearLights`.
export function slimLightDoor(m, f, { u0, u1, o = 0, y0, y1, y, paint = WHITE, flap = null }) {
  const near = m.level > 2, B = (a, b, p, q, c, d, l = paint) => block(m, f, a, b, o + p, o + q, c, d, l, { c: 0.005, back: true }), c = (u0 + u1) / 2;
  if (!near) m.flat(f, [[u0, o - 0.02, y], [u1, o - 0.02, y], [u1, o - 0.02, y1], [u0, o - 0.02, y1]], [0, 1, 0], { ...PAINTS.black });
  for (const [a, b] of [[u0, u0 + 0.07], [u1 - 0.07, u1]]) B(a, b, -0.09, 0.05, y0, y1); B(u0 + 0.07, u1 - 0.07, -0.09, 0.05, y1 - 0.06, y1); // its frame
  B(u0 + 0.075, u1 - 0.075, -0.04, 0.02, y0 + 0.01, y); B(u0 + 0.075, u1 - 0.075, -0.04, 0.02, y1 - 0.17, y1 - 0.065); for (const [a, b] of [[u0 + 0.075, u0 + 0.2], [c - 0.03, c + 0.03], [u1 - 0.2, u1 - 0.075]]) B(a, b, -0.04, 0.02, y, y1 - 0.17);
  if (!near) return; m.mesh.bar(f.at(u0 + 0.13, o + 0.02, y - 0.06), f.at(u0 + 0.13, o + 0.06, y - 0.06), 0.016, gloss(0xb59a5a, 'grey'), 8); if (flap) { const [a, h] = [u0 + flap[0], y0 + flap[1]]; B(a, a + 0.16, 0.02, 0.026, h, h + 0.2, PAINTS.black); }
}

// A window in a box of painted boards that stands out from a flat wall at o, as council houses of the 1950s have on the ground floor (Old Town, P1073): a blank cheek at each side, a flat top, its underside in shade.
// rails: heights of the bars across it from side to side; split: where its uprights stand, in u; bars: thin bars as [from u, to u, y] or [u, from y, to y, true]; out: how far it stands from the wall. Give the wall no hole for it.
export function boxedWindow(m, f, { u0, u1, y0, y1, rails = [], split = [(u0 + u1) / 2], bars = [], o = 0, out = 0.32, look = UPVC, under = of('render', 0x3a3936), frame = 0.075, seed = 90 }) {
  const e = o + out; m.box(f, u0, u1, o - 0.02, e - 0.05, y0, y1, look); if (m.level < 2) { m.window(f, e - (m.level < 1 ? -0.03 : 0.03), { u0, u1, y0, y1, style: split.length + 1, paint: look }); return; }
  glazing(m, f, e - 0.012, { u0, u1, y0, top: [[u0, y1], [u1, y1]], at: split, rails, look, w: frame, seed });
  for (const [a, b, c, up] of bars) if (up) m.box(f, a - 0.011, a + 0.011, e - 0.045, e - 0.018, b, c, look); else m.box(f, a, b, e - 0.045, e - 0.018, c - 0.011, c + 0.011, look);
  for (const u of [u0, u1]) m.box(f, u - 0.012, u + 0.012, o - 0.02, e + 0.004, y0, y1, look); m.box(f, u0 - 0.03, u1 + 0.03, o, e + 0.03, y1 - 0.005, y1 + 0.03, look, { under: true });
  m.flat(f, [[u0, o, y0 - 0.022], [u1, o, y0 - 0.022], [u1, e - 0.01, y0 - 0.022], [u0, e - 0.01, y0 - 0.022]], [0, 0, -1], under);
}

const CAST_HEAD = of('render', 0xe9e7e0);
// The flat concrete head of a 1960s window, standing proud of the render, with a thin lip along its top (Godolphin House, P43). list: the openings of a wall that stands at o; high: of the whole; out: how far it stands forward, its lip 7 cm more.
export function slabHeads(m, f, o, list, { look = CAST_HEAD, high = 0.42, out = 0.05, side = 0.12 } = {}) {
  if (m.level > 1) for (const { u0, u1, y1 } of list) { m.box(f, u0 - side, u1 + side, o - 0.01, o + out, y1, y1 + high - 0.06, look, { under: true }); m.box(f, u0 - side - 0.03, u1 + side + 0.03, o - 0.01, o + out + 0.07, y1 + high - 0.06, y1 + high, look, { under: true }); }
}

const BOW_SLATE = [0x4c5156, 0x484d52, 0x51565b, 0x44494e], BOW_LEAD = [0x3d3a35, 0x4a463e, 0x57523f, 0x34322f].map((h) => of('concrete', h));
// A shallow bow two storeys high from a to b (the cottage in Normandy, P558): `lights` windows round its curve on each floor, `rise` forward at its middle, slates hung round the curve between them, a worn hood under the eave. floors: [[y0, y1] below, [y0, y1] above]; light: what its windows are given; sill: the thick rendered one under it all; hood: how high its hood stands.
export function slatedBow(m, f, { a, b, floors: [low, up], rise = 0.3, lights = 4, light = {}, sill = of('render', 0xddd6c2), hood = 0.13, slates = BOW_SLATE, size = [0.15, 0.106], paint = CASEMENT_WHITE, seed = 1 }) {
  const W = b - a, R = (W * W) / 8 / rise + rise / 2, c = (a + b) / 2, half = Math.asin(W / 2 / R), fine = m.level > 1, near = m.level > 2;
  const at = (t, g = 0) => { const q = -half + 2 * half * t; return [c + (R + g) * Math.sin(q), (R + g) * Math.cos(q) - R + rise]; };
  const N = near ? 16 : fine ? 8 : 4, ring = (g, y) => Array.from({ length: N + 1 }, (_, i) => { const [u, o] = at(i / N, g); return [u, Math.max(0, o), y]; });
  const band = (g, y, k, z, look) => { const p = ring(g, y), q = ring(k, z); for (let i = 0; i < N; i++) m.flat(f, [p[i], p[i + 1], q[i + 1], q[i]], [0, 1, g > k ? 0.8 : g < k ? -0.8 : 0], look); }, lid = (g, y, s, look) => m.flat(f, ring(g, y), [0, 0, s], look);
  for (const [y0, y1] of [low, up]) for (let i = 0; i < lights; i++) {
    const [u, o] = at(i / lights), [v, p] = at((i + 1) / lights), P = f.at(u, o, 0), Q = f.at(v, p, 0), side = new Frame(P[0], P[2], Q[0] - P[0], Q[2] - P[2]), L = Math.hypot(v - u, p - o);
    m.window(side, 0, flushCasement(0, L, y0, y1, { split: [], grid: [2, 4] }, { frame: 0.05, paint, ...light })); if (fine && i) m.box(side, -0.028, 0.028, -0.03, 0.04, y0, y1, paint, { under: true });
  }
  const s0 = low[1], s1 = up[0] - 0.05; // the slates: from afar one dark band, near to each by itself, every course lapping the one below
  if (!fine) band(0.03, s0, 0.03, s1, of('slate', slates[1]));
  else { const g0 = near ? 0.004 : -0.05; band(g0, s0, g0, s1, of('slate', 0x24272a)); const rows = Math.max(1, Math.round((s1 - s0) / (near ? size[1] : 0.25))), g = (s1 - s0) / rows, arc = 2 * half * R, n = Math.round(arc / (near ? size[0] : 0.5));
    for (let j = 0; j < rows; j++) for (let i = j % 2 ? -0.5 : 0; i < n; i++) { const k = seed + j * 31.7 + i * 5.3, w = (e) => 0.24 * (chance(Math.round(e * 2) + j * 13 + seed) - 0.5), t0 = Math.max(0, (i + w(i)) / n), t1 = Math.min(1, (i + 1 + w(i + 1)) / n), y = s0 + j * g + 0.012 * (chance(k) - 0.5) * (j ? 1 : 0), e = 0.0016, look = { ...of('concrete', slates[Math.floor(chance(k + 1) * slates.length)]) }; if (t1 - t0 < 0.01) continue; look.color = look.color.map((v) => v * (0.91 + 0.18 * chance(k + 2)));
      const A = at(t0 + e, 0.034), B = at(t1 - e, 0.034 + 0.005 * chance(k + 3)), C = at(t1 - e, 0.016), D = at(t0 + e, 0.016), q = (p, h) => [p[0], Math.max(0.004, p[1]), h]; m.flat(f, [q(A, y), q(B, y), q(C, y + g + 0.01), q(D, y + g + 0.01)], [0, 1, 0.1], look); if (near) m.flat(f, [q(at(t0 + e, 0.006), y), q(at(t1 - e, 0.006), y), q(B, y), q(A, y)], [0, 0, -1], of('slate', 0x1d2022)); } }
  if (m.level < 0.6) return;
  band(0.07, up[0] - 0.055, 0.07, up[0] - 0.01, paint); band(0.07, up[0] - 0.01, -0.02, up[0] + 0.006, paint); lid(0.07, up[0] - 0.055, -1, paint);
  band(0.1, low[0] - 0.15, 0.12, low[0] - 0.12, sill); band(0.12, low[0] - 0.12, 0.12, low[0] - 0.05, sill); band(0.12, low[0] - 0.05, 0.05, low[0] - 0.01, sill); band(0.05, low[0] - 0.01, -0.02, low[0] + 0.006, sill); lid(0.1, low[0] - 0.15, -1, sill);
  const h0 = up[1] - 0.01, h1 = up[1] + 0.055; lid(0.1, h0, -1, BOW_LEAD[3]); if (!near) { band(0.1, h0, 0.11, h1, BOW_LEAD[0]); band(0.11, h1, -0.2, up[1] + hood, BOW_LEAD[1]); return; }
  for (let i = 0, n = 34; i < n; i++) { const t0 = i / n, t1 = (i + 1) / n, j = (k) => 0.018 * (chance(k * 3.1 + seed) - 0.5), P = (t, k, g, y) => { const [u, o] = at(t, g + j(k)); return [u, Math.max(0, o), y + j(k + 50)]; }, look = BOW_LEAD[Math.floor(chance(i * 7.3 + seed) * 4)]; m.flat(f, [P(t0, i, 0.1, h0), P(t1, i + 1, 0.1, h0), P(t1, i + 1, 0.12, h1), P(t0, i, 0.12, h1)], [0, 1, 0], look); m.flat(f, [P(t0, i, 0.12, h1), P(t1, i + 1, 0.12, h1), [at(t1)[0], 0.005, up[1] + hood], [at(t0)[0], 0.005, up[1] + hood]], [0, 0.4, 1], BOW_LEAD[Math.floor(chance(i * 3.7) * 3)]); }
}

// Windows that never were: shallow places of a window's size left in a wall for the look of the front, flat and painted like it (P698). list: the same openings are cut with `style: null, sill: false, deep` in the wall; this fills their backs at `deep` behind o.
export const blankWindows = (m, f, o, list, deep, look) => { for (const w of list) m.flat(f, [[w.u0, o - deep, w.y0], [w.u1, o - deep, w.y0], [w.u1, o - deep, w.y1], [w.u0, o - deep, w.y1]], [0, 1, 0], look); };
// Thick painted sills standing well out from a wall at o under each of `list`, `more` wider than the opening at each side, their upper edge a little rounded.
export const paintedSills = (m, f, o, list, look, { high = 0.11, out = 0.08, more = 0.16 } = {}) => { if (m.level > 0.5) for (const w of list) { if (m.level > 2) block(m, f, w.u0 - more, w.u1 + more, o - 0.02, o + out, w.y0 - high, w.y0, look, { c: 0.015 }); else m.box(f, w.u0 - more, w.u1 + more, o - 0.02, o + out, w.y0 - high, w.y0, look, { under: true }); m.flat(f, [[w.u0, o - (w.deep ?? 0.1), w.y0 + 0.004], [w.u1, o - (w.deep ?? 0.1), w.y0 + 0.004], [w.u1, o, w.y0 + 0.004], [w.u0, o, w.y0 + 0.004]], [0, 0, 1], look); } };

// A many-paned sash under a low arch in an old stone wall, with a fan of cut stones over it and a thin stone sill (Newman House, P1628, P1618): p is its `roundArch`, whose holes the wall has from `m.level > 1`; g looks out of the wall.
// bars, rails: where its thin bars stand, as shares; ring: how tall the stones over it are; deep: how far it stands back; sill: null for none.
export function fannedSash(m, g, p, { look = UPVC_WHITE, bars = [0.25, 0.5, 0.75], rails = [0.27, 0.76], frame = 0.1, ring = 0.3, tones = [0x9f8d76, 0xaa9981, 0x94836d, 0xb2a18a], deep = 0.07, sill = of('concrete', 0x8b7e6c), seed = 1 } = {}) {
  archedSash(m, g, p, m.level > 1 ? -deep : m.level < 1 ? 0.08 : 0.02, { look, bars, rails, frame, bar: 0.024, seed }); if (m.level < 2) return;
  if (ring) archStones(m, g, p, { deep, ring, tones: shades(tones), sides: false, sill: false, seed, mortar: of('concrete', 0x8c7c66) }); if (sill) m.box(g, p.c - p.r - 0.05, p.c + p.r + 0.05, -deep, 0.05, p.foot - 0.06, p.foot, sill, { under: true });
}

// A front door in one paint with small panes over a letter plate and panels (the White House on the Garrison, P1126): u0..u1 by y0..y1, its face at o. panes: across and down; split: where the glass begins, as a share of its height; lock: the side its handle is on.
export function panedDoor(m, f, o, { u0, u1, y0, y1, panes = [3, 3], split = 0.5, look, lock = 'left', seed = 1 }) {
  const W = u1 - u0, H = y1 - y0, g = y0 + H * split, e = W * 0.11; if (m.level < 2) { m.box(f, u0, u1, o - 0.04, o, y0, y1, look); m.window(f, o + 0.01, { u0: u0 + e, u1: u1 - e, y0: g, y1: y1 - e, style: { split: [], grid: panes }, paint: look }); return; }
  for (const [a, b, c, d] of [[u0, u1, y0, g], [u0, u0 + e, g, y1], [u1 - e, u1, g, y1], [u0 + e, u1 - e, y1 - e, y1]]) m.box(f, a, b, o - 0.045, o, c, d, look); m.window(f, o - 0.03, { u0: u0 + e, u1: u1 - e, y0: g, y1: y1 - e, style: { split: [], grid: panes, curtains: false }, make: 'casement', paint: look, frame: 0.03, ajar: false, seed });
  for (const k of [0, 1, 2]) { const w = (W - e * 1.6) / 3, a = u0 + e * 0.8 + w * k; block(m, f, a + 0.025, a + w - 0.025, o, o + 0.012, y0 + 0.14, g - 0.2, look, { c: 0.008 }); } const s = lock === 'left' ? u0 + 0.06 : u1 - 0.06, steel = gloss(0xb9bcbc, 'grey', 90); block(m, f, (u0 + u1) / 2 - 0.13, (u0 + u1) / 2 + 0.13, o, o + 0.014, g - 0.12, g - 0.05, gloss(0x4b4a46, 'grey', 120)); m.box(f, s - 0.02, s + 0.02, o, o + 0.012, g - 0.16, g + 0.06, steel); m.mesh.bar(f.at(s, o + 0.05, g), f.at(s + (lock === 'left' ? 0.12 : -0.12), o + 0.05, g), 0.01, steel, 6);
}

// A glazed screen between a floor and a beam, as halls of about 1990 have in a veranda (Tresco's Community Centre, P1582): tall lights and doors between square posts, each over a flat panel in a paler blue. u0, u1, y0, y1: the opening; posts: where they stand, [from, to]; low: how high the panel under each light is, in turn, or
// one height for all; doors: the numbers of those that open, which get a handle and a broader frame; looks: of the frame and of the panels.
export function framedScreen(m, f, o, { u0, u1, y0, y1, posts = [], low = 0.3, doors = [], look = gloss(0x6f93aa, 'blue'), panel = gloss(0xa9c9dc, 'blue'), seed = 1 }) {
  const w = 0.06, all = [[u0, u0 + w], ...posts, [u1 - w, u1]], B = (a, b, c, d, out = 0.02) => m.box(f, a, b, o - 0.05, o + out, c, d, look, { under: true });
  if (m.level < 1) { m.window(f, o, { u0, u1, y0: y0 + 0.3, y1, style: Math.max(1, posts.length + 1), paint: look }); m.flat(f, [[u0, o, y0], [u1, o, y0], [u1, o, y0 + 0.3], [u0, o, y0 + 0.3]], [0, 1, 0], panel); return; }
  for (const [a, b] of all) B(a, b, y0, y1, 0.03); B(u0, u1, y1 - w, y1); B(u0, u1, y0, y0 + 0.05);
  for (let i = 1; i < all.length; i++) {
    const a = all[i - 1][1], b = all[i][0], h = Array.isArray(low) ? low[i - 1] : low, door = doors.includes(i - 1), e = door ? 0.05 : 0; if (h > 0.06) { m.flat(f, [[a, o, y0 + 0.05], [b, o, y0 + 0.05], [b, o, y0 + h], [a, o, y0 + h]], [0, 1, 0], panel); B(a, b, y0 + h - 0.03, y0 + h + 0.03); }
    if (door) { B(a, a + e, y0 + 0.05, y1 - w, 0.035); B(b - e, b, y0 + 0.05, y1 - w, 0.035); } m.window(f, o - 0.02, { u0: a + e, u1: b - e, y0: y0 + Math.max(0.05, h + 0.02), y1: y1 - w, style: 'one', make: 'casement', frame: 0.03, paint: look, ajar: false, curtains: false, seed: seed + i * 1.7 });
    if (door && m.level > 2) { const u = a + e / 2 + 0.01, S = gloss(0xb5b9bb, 'grey', 90); m.mesh.bar(f.at(u, o + 0.035, y0 + 1.02), f.at(u, o + 0.085, y0 + 1.02), 0.01, S, 6); m.mesh.bar(f.at(u, o + 0.085, y0 + 1.02), f.at(u + 0.12, o + 0.085, y0 + 1.02), 0.01, S, 6); }
  }
}

const GABLE_TIMBER = gloss(0x5f3527, 'varnish');
// A gable glazed from a low sill up to its rafters between stained timbers (the house at Halangy Point, P1703): f looks out of it, its glass at o. mid: its middle; half: to its eaves; sill, eave, peak: heights, the eave's at half out; posts: u of the stout uprights, bars: of the thin ones; rails: heights of the cross rails; rafter: how deep the boards up its edges are; stem: [u0, u1, y0, y1] of a white pier that stands in it; door: [u0, u1, y0, y1] of a door's frame.
export function timberGable(m, f, { mid, half, o = 0, sill, eave, peak, posts = [], bars = [], rails = [], rafter = 0.3, out = 0.12, stem, door, wood = GABLE_TIMBER, pier = of('render', 0xf0efe9), seed = 41 }) {
  const top = (u) => peak - ((peak - eave) * Math.abs(u - mid)) / half, a = mid - half, b = mid + half, B = (u0, u1, y0, y1, d = 0.06, look = wood) => m.box(f, u0, u1, o - 0.05, o + d, y0, y1, look, { under: true });
  glazing(m, f, o, { u0: a, u1: b, y0: sill, top: [[a, eave], [mid, peak], [b, eave]], at: bars, rails, look: wood, w: 0.1, seed });
  for (const [u, v] of [[a, mid], [b, mid]]) { const L = [[u, top(u)], [v, top(v)]], r = rafter; m.flat(f, [[L[0][0], o + out, L[0][1] - r], [L[1][0], o + out, L[1][1] - r], [L[1][0], o + out, L[1][1]], [L[0][0], o + out, L[0][1]]], [0, 1, 0], { ...wood, whole: true }); m.flat(f, [[L[0][0], o + out, L[0][1] - r], [L[1][0], o + out, L[1][1] - r], [L[1][0], o - 0.05, L[1][1] - r], [L[0][0], o - 0.05, L[0][1] - r]], [0, 0, -1], wood); }
  if (m.level > 0.5) for (const u of posts) B(u - 0.1, u + 0.1, sill, top(u) - rafter * 0.5, 0.08); if (stem) B(stem[0], stem[1], stem[2], stem[3], 0.1, pier);
  if (door && m.level > 1) { const [p, q, r, s] = door; for (const [x, y] of [[p, p + 0.1], [q - 0.1, q]]) B(x, y, r, s, 0.07); B(p, q, s - 0.1, s, 0.07); B(p, q, r, r + 0.18, 0.07); }
}

const CASE_WHITE = gloss(0xeef0ee);
// A wide sash between two narrow ones in one white case that stands out from a front wall at o = 0 (Shearwater House, P1389, and the granite terrace beside it, P24). u0, u1: the case; y0, y1: its foot and head; glass: [foot, head] of its lights; out: how far it stands; look: its paint.
export function casedTriple(m, f, u0, u1, { y0 = 4.95, y1 = 6.6, glass: [g0, g1] = [y0 + 0.17, y1 - 0.18], out: O = 0.1, look = CASE_WHITE, side: s = 0.24 } = {}) {
  const a = u0 + 0.15, b = u1 - 0.15, g = { frame: 0.03, deep: 0.03, paint: look, style: { grid: [1, 4] } }, holes = [boxSash(a, a + s, g0, g1, 1, g), boxSash(a + s + 0.1, b - s - 0.1, g0, g1, 3, { frame: 0.05, deep: 0.03, paint: look }), boxSash(b - s, b, g0, g1, 1, g)];
  if (m.level < 1) { m.box(f, u0, u1, 0, O, y0, y1, look, { under: true }); m.window(f, O + 0.01, { ...holes[1] }); } else { m.wall(f, { u0, u1, o: O, y0, top: [[u0, y1], [u1, y1]], look, holes }); for (const [u, n] of [[u0, -1], [u1, 1]]) m.flat(f, [[u, 0, y0], [u, O, y0], [u, O, y1], [u, 0, y1]], [n, 0, 0], look); m.flat(f, [[u0, 0, y0], [u1, 0, y0], [u1, O, y0], [u0, O, y0]], [0, 0, -1], look); m.flat(f, [[u0, 0, y1], [u1, 0, y1], [u1, O, y1], [u0, O, y1]], [0, 0, 1], look); }
  if (m.level > 1) { for (const u of [u0, u1 - 0.13]) block(m, f, u, u + 0.13, O, O + 0.03, y0 + 0.05, y1, look, { c: 0.008 }); block(m, f, u0 - 0.03, u1 + 0.03, 0, O + 0.07, y0 - 0.02, y0 + 0.05, look, { c: 0.008 }); }
}

// The rows of round white dots stuck on large panes so that nobody walks into them (the Island Hall, St Agnes): from u0 to u1 at each height of `ys`, a hand in front of a pane at o. Close to only. every: from dot to dot; r: how large the big ones are, small ones between them.
export function glassDots(m, f, o, u0, u1, ys, { every = 0.07, r = 0.016, look = gloss(0xe6e9e6) } = {}) {
  if (m.level < 3) return; const n = Math.max(1, Math.round((u1 - u0) / every));
  for (const y of ys) for (let i = 0; i < n; i++) { const u = u0 + ((i + 0.5) * (u1 - u0)) / n, k = i % 2 ? r * 0.55 : r; for (const s of [1, -1]) m.flat(f, Array.from({ length: 6 }, (_, j) => [u + k * Math.cos(j * 1.0472), o + 0.004 * s, y + k * Math.sin(j * 1.0472)]), [0, s, 0], look); }
}
const SLATE_GREY = gloss(0x2f353b, 'black'), DARKPANE = { clear: null, frosted: gloss(0x87969c, 'grey', 140) };
// A bay from the floor to its head in dark slim frames, as new halls and offices have: a narrow fixed light and beside it a door of one pane with a steel handle (the Island Hall, St Agnes). at: where the post between them stands; door: 1 where the door is right of it, -1 left, 0 for two fixed lights; frosted: milky panes; dots: heights of the dots on them.
export function slimBay(m, f, o, { u0, u1, y0, y1, at, door = 1, frosted = false, dots = [], look = SLATE_GREY, seed = 1 }) {
  const glass = frosted ? DARKPANE.frosted : DARKPANE.clear, pane = (a, b, d, w, n) => glazing(m, f, o + d, { u0: a, u1: b, y0, top: [[a, y1], [b, y1]], look, w, bare: true, glass, seed: seed + n }); if (m.level < 1) { m.window(f, o + 0.02, { u0, u1, y0, y1, style: 2, look }); return; }
  const [a, b] = door > 0 ? [at, u1] : [u0, at]; if (!door) { pane(u0, at, 0, 0.07, 0); pane(at, u1, 0, 0.07, 1); } else { pane(...(door > 0 ? [u0, at] : [at, u1]), 0, 0.07, 0); pane(a, b, 0.012, 0.12, 1); }
  glassDots(m, f, o, u0 + 0.1, u1 - 0.1, dots); if (m.level < 3 || !door) return; const h = door > 0 ? a + 0.075 : b - 0.075, k = gloss(0xc3c7c9, 'grey', 90); m.box(f, h - 0.014, h + 0.014, o + 0.03, o + 0.045, y0 + 0.95, y0 + 1.15, k); m.mesh.bar(f.at(h, o + 0.075, y0 + 1.08), f.at(h + door * 0.12, o + 0.075, y0 + 1.08), 0.009, k, 6); m.mesh.bar(f.at(h, o + 0.03, y0 + 1.08), f.at(h, o + 0.08, y0 + 1.08), 0.009, k, 6);
}

// A cottage's plain door cut across in two halves, in one paint with its frame, a small square pane of dark glass with a white figure in it high on one side (the smallest house on St Agnes, P1641). u0, u1, y0, y1: the leaf with its frame, its face at o; cut: the height where its halves meet; pane: [u0, u1, y0, y1] of the glass.
export function stableDoor(m, f, o, { u0, u1, y0, y1, cut = (y0 + y1) / 2, pane, look = UPVC_WHITE, foot = gloss(0x1d1e1f, 'black') }) {
  if (m.level < 1) { m.box(f, u0, u1, o - 0.05, o, y0, y1, look); return; } const B = (a, b, p, q, c, d, l = look) => m.box(f, a, b, o + p, o + q, c, d, l, { under: true }); B(u0, u1, -0.1, -0.03, y0, y1); B(u0, u0 + 0.05, -0.04, 0.02, y0, y1); B(u1 - 0.05, u1, -0.04, 0.02, y0, y1); B(u0 + 0.05, u1 - 0.05, -0.04, 0.02, y1 - 0.05, y1);
  B(u0 + 0.055, u1 - 0.055, -0.03, 0, y0 + 0.07, cut - 0.006); B(u0 + 0.055, u1 - 0.055, -0.03, 0, cut + 0.006, y1 - 0.055); if (m.level > 1) B(u0 + 0.05, u1 - 0.05, 0, 0.022, cut - 0.03, cut + 0.012); B(u0, u1, -0.04, 0.03, y0, y0 + 0.065, foot);
  if (pane) { const [a, b, c, d] = pane; B(a, b, 0, 0.008, c, d, gloss(0x15181b, 'black', 60)); if (m.level > 2) { const w = b - a, h = d - c, P = (x, y) => [a + x * w, o + 0.0095, c + y * h]; m.flat(f, [P(0.2, 0.42), P(0.5, 0.3), P(0.85, 0.5), P(0.55, 0.62)], [0, 1, 0], look); m.flat(f, [P(0.42, 0.55), P(0.58, 0.55), P(0.72, 0.88)], [0, 1, 0], look); } }
  if (m.level > 2) { const k = gloss(0x2a2b2c, 'black'); B(u1 - 0.14, u1 - 0.11, 0, 0.03, cut - 0.2, cut - 0.06, k); m.mesh.bar(f.at(u1 - 0.125, o + 0.05, cut - 0.1), f.at(u1 - 0.23, o + 0.05, cut - 0.1), 0.008, k, 5); }
}

// A board standing out over a wide window like a shelf, carried by a white bracket at each side that narrows in a curve to the sill, and a deep sill under it (the slate house below the Garrison, P1126).
// u0..u1, y0..y1: the window's opening; out: how far the board stands from the wall; sill: how far the sill does; wide: a bracket's width.
export function bracketedHead(m, f, o, { u0, u1, y0, y1, out = 0.3, sill = 0.12, wide = 0.11, look = gloss(0xe9ecee) }) {
  const a = u0 - wide, b = u1 + wide; m.box(f, a - 0.04, b + 0.04, o, o + out, y1, y1 + 0.08, look, { under: true }); m.box(f, a - 0.02, b + 0.02, o, o + sill, y0 - 0.1, y0, look, { under: true }); if (m.level < 2) return;
  const n = m.level > 2 ? 9 : 4, reach = (i) => { const t = i / n; return 0.035 + (out - 0.05) * t ** 2.6; }, y = (i) => y0 + ((y1 - y0) * i) / n;
  for (const [l, r] of [[a, u0], [u1, b]]) for (let i = 0; i < n; i++) { const [p, q, v, w] = [o + reach(i), o + reach(i + 1), y(i), y(i + 1)]; m.flat(f, [[l, p, v], [r, p, v], [r, q, w], [l, q, w]], [0, 1, -0.2], look); for (const [u, s] of [[l, -1], [r, 1]]) m.flat(f, [[u, o, v], [u, p, v], [u, q, w], [u, o, w]], [s, 0, 0], look); }
}

// The openings `nichedSashes` needs in its wall: one square hole for each niche, none from afar, where the glass lies on the wall.
export const nicheHoles = (m, niches) => (m.level < 1 ? [] : niches.map(({ u0, u1, y0, y1, deep = 0.2 }) => ({ u0, u1, y0, y1, deep, style: null, sill: false })));
// Round-headed sashes, one or two together, at the back of square-headed niches in a rendered wall, white boards in the corners over their arches (the two houses on Gugh, P1666). niches: [{ u0, u1, y0, y1, deep, arches: [[u0, u1], ...], meet: how far up the rail stands, 0 to 1 }], all at the wall's o; look: their paint; side: the niche's own finish.
export function nichedSashes(m, f, niches, { o = 0, look = UPVC_WHITE, side = look, ledge = of('concrete', 0xd9d6cc), seed = 1 } = {}) {
  niches.forEach(({ u0, u1, y0, y1, deep = 0.2, arches = [[u0, u1]], meet = 0.5, foot = 0.03, head = 0.07 }, i) => {
    const at = f.at(0, m.level < 1 ? o + 0.03 : o - deep + 0.006, 0), g = new Frame(at[0], at[2], ...f.t), ps = arches.map(([a, b]) => { const r = (b - a) / 2; return roundArch({ c: (a + b) / 2, r, foot: y0 + foot, spring: y1 - head - r }); });
    if (m.level >= 1) m.wall(g, { u0, u1, y0, top: [[u0, y1], [u1, y1]], look: side, holes: m.level > 1 ? ps.flatMap((p) => p.holes) : [] });
    ps.forEach((p, j) => archedSash(m, g, p, m.level > 1 ? -0.07 : 0.012, { look, reveal: side, frame: 0.05, bars: [], meet, seed: seed + i * 7 + j * 3 })); if (m.level > 1) m.box(f, u0 - 0.03, u1 + 0.03, o - deep, o + 0.045, y0 - 0.05, y0, ledge, { under: true });
  });
}

// A flat iron hinge on a door of boards, its middle or its pin at u, y, lying on the face o (the garage at Teania, P982): without `strap` a pair of long pointed leaves meeting at a knuckle; with it (1 or -1) one long strap running that way along u from an upright plate. long: how far it reaches.
export function plateHinge(m, f, u, o, y, { strap = 0, long = 0.56, look = gloss(0x8a929a, 'grey') } = {}) {
  if (m.level < 2) return; const p = o + 0.008, a = long / 2, flat = (q) => m.flat(f, q.map(([x, h]) => [u + x, p, y + h]), [0, 1, 0], look), K = (x, h, r) => m.level > 2 && m.mesh.bar(f.at(u + x, p + 0.004, y - h), f.at(u + x, p + 0.004, y + h), r, look, 6);
  if (!strap) { flat([[-a, -0.006], [-0.02, -0.045], [0.02, -0.045], [a, -0.006], [a, 0.006], [0.02, 0.045], [-0.02, 0.045], [-a, 0.006]]); K(0, 0.05, 0.012); return; }
  const s = strap, line = [[0.04 * s, -0.03], [long * s, -0.021], [long * s, 0.021], [0.04 * s, 0.03]]; flat(s > 0 ? line : [line[1], line[0], line[3], line[2]]); flat([[-0.035, -0.085], [0.035, -0.085], [0.035, 0.085], [-0.035, 0.085]]); K(0.02 * s, 0.085, 0.014);
  if (m.level > 2) for (const x of [0.16, 0.5, 0.85]) { const c = f.at(u + x * long * s, p, y), d = f.at(u + x * long * s, p + 0.007, y); m.mesh.bar(c, d, 0.011, look, 6); }
}

// A square bay running up through the storeys of a house, glass on three sides in each: a band of white-framed lights between white corner posts over a stout white sill, and plain wall between one storey and the next (the house with two bays above Old Town, P1178). Its roof is another part's (`hippedRoof`, with `sides`).
// u0, u1, out: its plan; foot, head: of its walls; storeys: [[sill, top of the glass], ...] from the ground up; lights: how wide the lights of its front are, as shares; side: how many lights in each return; wall: the look of its walls; lay(frame, wall, face, storey): or what lays something else there, `storey` counted from 0, 'head' for the strip under the eaves; post: the breadth of its corner posts; ledge: [how high, how far out] its sills are.
export function storeyedBay(m, f, { u0, u1, out, foot, head, storeys, lights = [1, 1.4, 1], side = 1, wall, paint = UPVC_WHITE, post = 0.16, mullion = 0.11, ledge = [0.13, 0.09], lay = (g, w, k) => m.wall(g, { ...w, look: wall }), seed = 1 }) {
  const faces = [[f, u0, u1, out, lights], [f.across(u0, 0, -1), 0, out, 0, Array(side).fill(1)], [f.across(u1, 0, 1), -out, 0, 0, Array(side).fill(1)]];
  faces.forEach(([g, a, b, o, L], k) => {
    let y = foot; const all = L.reduce((p, q) => p + q, 0), room = b - a - post * 2 - mullion * (L.length - 1), plain = (p, q, n) => q > p + 0.01 && lay(g, { u0: a, u1: b, o, y0: p, top: [[a, q], [b, q]] }, k, n);
    storeys.forEach(([p, q], n) => {
      plain(y, p, n); let x = a + post; const holes = L.map((s, i) => { const w = (room * s) / all, h = { u0: x, u1: x + w, y0: p + 0.02, y1: q, style: 'one', make: 'casement', paint, look: paint, frame: 0.055, deep: 0.06, sill: false, ajar: false, seed: seed + n * 11 + k * 3 + i }; x += w + mullion; return h; });
      m.wall(g, { u0: a, u1: b, o, y0: p, top: [[a, q + 0.1], [b, q + 0.1]], look: paint, holes }); y = q + 0.1;
      if (m.level > 0.5) { const [h, d] = ledge; m.box(g, a - (k === 1 ? 0 : d), b + (k === 2 ? 0 : d), o - 0.02, o + d, p - h, p, { ...paint, whole: true }, { under: true }); }
    }); plain(y, head, 'head');
  });
}
