// Windows, doors and what goes with them, more than kit.js has: what a wall leaves open (for the `holes` of a wall), sills, and windows with a shape of their own.
import { chance, PAINTS } from '../kit.js';
import { Frame } from '../parts.js';
import { slated } from '../recipes.js';
import { gloss, of } from './basics.js';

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
// A white sash set back in painted boards as wide as the hole, over a painted ledge: h is the `paintedGap` it stands in, o the wall, paint the boards.
export function paintedSash(m, g, h, o, paint) {
  const { u0, u1, y0, y1, bars, band = 0.06, net, tell = 0.08 } = h, D = o - 0.15;
  if (m.level < 2) { m.flat(g, [[u0, D + 0.03, y0], [u1, D + 0.03, y0], [u1, D + 0.03, y1], [u0, D + 0.03, y1]], [0, 1, 0], paint); m.window(g, D + 0.05, { u0: u0 + band, u1: u1 - band, y0: y0 + 0.03, y1: y1 - band, style: 'one', look: WHITE }); return; }
  const e = 0.004; for (const [u, s] of [[u0 + e, 1], [u1 - e, -1]]) m.flat(g, [[u, o, y0], [u, D, y0], [u, D, y1], [u, o, y1]], [s, 0, 0], paint); m.flat(g, [[u0, o, y1 - e], [u1, o, y1 - e], [u1, D, y1 - e], [u0, D, y1 - e]], [0, 0, -1], paint);
  for (const [a, b, c, d] of [[u0, u0 + band, y0, y1], [u1 - band, u1, y0, y1], [u0 + band, u1 - band, y1 - band, y1]]) m.box(g, a, b, D, o - 0.06, c, d, paint, { under: true });
  m.box(g, u0 - 0.07, u1 + 0.07, D, o + tell, y0 - 0.06, y0 + 0.012, paint, { under: true }); m.window(g, D + 0.03, { u0: u0 + band, u1: u1 - band, y0: y0 + 0.012, y1: y1 - band, style: { split: [], grid: bars, net }, make: 'sash', paint: undefined, look: WHITE, frame: 0.05, ajar: false });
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
// shut: [left, right], an end that is wall and not glass. slates: settings of `slated`; hips: what its two hips are covered with.
export function hoodedBay(m, f, { u0, u1, deep = 0.7, splay = 0.3, foot, y0, y1, lights = 3, roof: [top, inn = 0.5, lip = 0.14], paint, wall, slates, cover, hips, shut = [false, false], split, seed = 1 }) {
  const plan = [[u0 - splay, 0], [u0, deep], [u1, deep], [u1 + splay, 0]];
  for (let i = 0; i < 3; i++) { const A = f.at(...plan[i], 0), B = f.at(...plan[i + 1], 0), g = new Frame(A[0], A[2], B[0] - A[0], B[2] - A[2]), L = Math.hypot(B[0] - A[0], B[2] - A[2]), blind = (i === 0 && shut[0]) || (i === 2 && shut[1]); m.wall(g, { u0: 0, u1: L, y0: foot, top: [[0, y1 + 0.1], [L, y1 + 0.1]], look: wall, holes: blind ? [] : [{ u0: 0.03, u1: L - 0.03, y0, y1, style: { split: i === 1 ? split ?? Array.from({ length: lights - 1 }, (_, k) => (k + 1) / lights) : [] }, make: 'casement', paint, frame: 0.1, deep: 0.05, sill: false, ajar: false }] }); if (m.level > 1 && !blind) m.box(g, -0.02, L + 0.02, 0, 0.035, y1 - 0.01, y1 + 0.1, paint, { under: true }); }
  const e = y1 + 0.12, E = [[u0 - splay - lip, 0, e], [u0 - lip * 0.6, deep + lip, e], [u1 + lip * 0.6, deep + lip, e], [u1 + splay + lip, 0, e]], T = [[u0 - splay + inn, 0, top], [u1 + splay - inn, 0, top]], run = Math.hypot(deep + lip, top - e);
  const l = (v) => T[0][0] + ((E[1][0] - T[0][0]) * v) / run, r = (v) => T[1][0] + ((E[2][0] - T[1][0]) * v) / run; if (m.level > 1) slated(m, f, { left: l, right: r, top: [0, top], foot: [deep + lip, e], ...slates, seed }); else m.flat(f, [T[0], T[1], E[2], E[1]], [0, 1, 1], cover);
  m.flat(f, [E[0], E[1], T[0]], [-1, 0.3, 1], cover); m.flat(f, [E[3], E[2], T[1]], [1, 0.3, 1], cover); m.flat(f, [E[0], E[1], E[2], E[3]].map(([a, b, c]) => [a, b, c - 0.02]), [0, 0, -1], paint); if (m.level < 1) return;
  for (let i = 0; i < 3; i++) m.flat(f, [[E[i][0], E[i][1], e - 0.09], [E[i + 1][0], E[i + 1][1], e - 0.09], [E[i + 1][0], E[i + 1][1], e + 0.02], [E[i][0], E[i][1], e + 0.02]], [[-1, 1, 0], [0, 1, 0], [1, 1, 0]][i], paint);
  if (hips && m.level > 1) for (const [a, b] of [[T[0], E[1]], [T[1], E[2]]]) m.mesh.bar(f.at(a[0], a[1], a[2] + 0.02), f.at(b[0], b[1], b[2] + 0.04), 0.055, hips, 6);
}
