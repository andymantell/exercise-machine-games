// The glass-fronted house on Porthcressa promenade (OpenStreetMap 232912388): cream render under two slopes of zinc gone orange with lichen, two storeys of glass in pale blue frames either side of a tall bay of level
// boards gone grey. P466, P102, P22 and P92, solved together, for its front, its west side and its roof; P446 and P1151 close up. Judged: the whole back, and that the east side, which shows only as a sliver, has no window.
// u runs along the front from left to right as seen from the beach, o out to it; heights are above mean sea level.
import OWN from './own.gen.js';
import { block, glazing } from '../kit.js';
import { Frame } from '../parts.js';
import { built, gloss, mix, of, outward } from '../kit/basics.js';
import { downpipe } from '../kit/fittings.js';
import { plant } from '../garden.js';
import { bargeLine, eaveBoards, seamedZinc } from '../kit/roofs.js';
import { levelBoards, post, wallFlank } from '../kit/walls.js';
import { casement, porthole, portholeDoor } from '../kit/windows.js';

const F = new Frame(456.717, -427.055, 0.9072, 0.4207), W = 11.57, D = 9.55, FOOT = 5.0, FLOOR = 5.74, EDGE = [-0.48, 12.05], EAVE = 10.51, TOP = 12.17, A = 3.6, B = 7.93, BACK = -9.98, LIP = 0.06, HEAD = 12.36;
const CREAM = of('render', 0xded6bd), BLUE = gloss(0x8db7c9, 'blue'), WHITE = gloss(0xf0f1ee), BOARDS = of('boards', 0x656060), FLUE = gloss(0x77787a, 'grey'), FELT = of('concrete', 0x9a958a), GOLD = of('concrete', 0xab7f2e), BOX = gloss(0x5b4634, 'brown');
const left = (u) => EAVE + ((TOP - EAVE) * (u - EDGE[0])) / (A - EDGE[0]), right = (u) => EAVE + ((TOP - EAVE) * (EDGE[1] - u)) / (EDGE[1] - B), under = (u) => Math.min(TOP, left(u), right(u)) - 0.12;

// One side of the front: glass from wall to boards on both floors, a band of render between, the upper glass running up under the slope of the roof. [a, b] the whole side, [p, q] its upper glass, [r, s] its lower; `up`, `low`: where the posts stand, and the french window's two rails.
function side(m, [a, b], [p, q], [r, s], up, high, low) {
  const wall = (pts) => m.flat(F, pts.map(([u, y]) => [u, 0, y]), [0, 1, 0], { ...CREAM, whole: true }), BAND = [7.85, 8.52], SPLIT = 10.64, head = (u) => Math.max(SPLIT, under(u) - 0.2);
  wall([[r, BAND[0]], [s, BAND[0]], [s, BAND[1]], [r, BAND[1]]]); for (const [u, v] of [[a, p], [q, b]]) if (v - u > 0.02) wall([[u, BAND[1]], [v, BAND[1]], [v, under(v)], [u, under(u)]]); for (const [u, v] of [[a, r], [s, b]]) if (v - u > 0.02) wall([[u, FOOT], [v, FOOT], [v, BAND[1]], [u, BAND[1]]]);
  wall([[r, FOOT], [s, FOOT], [s, FLOOR], [r, FLOOR]]); const k = m.level > 1 ? 5 : 1; for (let i = 0; i < k; i++) { const u = p + ((q - p) * i) / k, v = p + ((q - p) * (i + 1)) / k; wall([[u, head(u)], [v, head(v)], [v, under(v)], [u, under(u)]]); }
  const S = 0; glazing(m, F, S, { u0: p, u1: q, y0: BAND[1], top: [[p, SPLIT], [q, SPLIT]], at: up, rails: [], look: BLUE, w: 0.085, seed: 31 }); const t = [[p, head(p)], [q, head(q)]]; if (Math.abs(head(p) - SPLIT) < 0.25) t[0][1] = SPLIT + 0.14; if (Math.abs(head(q) - SPLIT) < 0.25) t[1][1] = SPLIT + 0.14;
  glazing(m, F, S, { u0: p, u1: q, y0: SPLIT, top: t, at: high, rails: [], look: BLUE, w: 0.07, seed: 33 }); glazing(m, F, S, { u0: r, u1: s, y0: FLOOR, top: [[r, BAND[0]], [s, BAND[0]]], at: low, rails: [], look: BLUE, w: 0.09, seed: 35 });
  if (m.level < 2) { const bar = (u, v, y, z) => m.flat(F, [[u, 0.03, y], [v, 0.03, y], [v, 0.03, z], [u, 0.03, z]], [0, 1, 0], { ...BLUE, whole: true }); for (const u of up) bar(u - 0.07, u + 0.07, BAND[1], SPLIT); for (const u of high) bar(u - 0.06, u + 0.06, SPLIT, head(u)); for (const u of [...low, r + 0.07, s - 0.07]) bar(u - 0.07, u + 0.07, FLOOR, BAND[0]); bar(up[0], up[2], BAND[1], BAND[1] + 0.16); } // from afar the posts as flat strips
  if (m.level > 1) { const [, c, e] = up, d = up[0]; for (const [u, v] of [[d, c], [c, e]]) { for (const [g, h] of [[BAND[1] + 0.05, BAND[1] + 0.19], [SPLIT - 0.12, SPLIT - 0.03]]) m.box(F, u + 0.03, v - 0.03, 0, 0.045, g, h, BLUE, { under: true }); for (const g of [u + 0.03, v - 0.1]) m.box(F, g, g + 0.07, 0, 0.045, BAND[1] + 0.05, SPLIT - 0.03, BLUE, { under: true }); } // the french window's two leaves, a rail across them, the small lights that open beside them
    m.mesh.bar(F.at(d, 0.07, 9.62), F.at(e, 0.07, 9.62), 0.018, BLUE, 6); for (const [u, v] of [[p, d], [e, q]]) m.box(F, u + 0.03, v - 0.03, 0, 0.025, 9.68, 9.77, BLUE, { under: true }); }
}

function front(m) {
  side(m, [0, A], [0.45, 3.56], [0, 3.56], [1.15, 1.95, 2.75], [1.95, 2.85], [1.25, 1.95, 3.15]); side(m, [B, W], [B + 0.06, 11.05], [B + 0.06, 11.05], [8.62, 9.5, 10.4], [8.75, 9.6], [8.4, 9.45, 10.7]);
  // the corner pier is thicker below, under a sloping top (P1151)
  block(m, F, W - 0.02, W + 0.34, -0.62, 0.02, FOOT, 7.62, CREAM, { c: 0.01, back: true }); m.flat(F, [[W, 0.02, 7.9], [W + 0.34, 0.02, 7.6], [W + 0.34, -0.62, 7.6], [W, -0.62, 7.9]], [0.6, 0, 1], CREAM); m.flat(F, [[W, 0.021, 7.6], [W + 0.34, 0.021, 7.6], [W, 0.021, 7.9]], [0, 1, 0], CREAM);
  // the bay of boards: three sides, pale posts at its corners
  const P = [[A, 0], [4.6, 0.8], [6.9, 0.8], [B + 0.05, 0]]; for (let i = 0; i < 3; i++) { const [a, b] = [P[i], P[i + 1]], [x, , z] = F.at(...a, 0), [p, , q] = F.at(...b, 0), g = new Frame(x, z, p - x, q - z), L = Math.hypot(b[0] - a[0], b[1] - a[1]); levelBoards(m, g, { u0: 0, u1: L, y0: FOOT, y1: HEAD, look: BOARDS, high: 0.13, seed: 3 + i }); m.flat(g, [[0, -0.14, 11.9], [L, -0.14, 11.9], [L, -0.14, HEAD], [0, -0.14, HEAD]], [0, -1, 0], BOARDS); m.flat(g, [[0, -0.14, HEAD], [L, -0.14, HEAD], [L, 0.03, HEAD], [0, 0.03, HEAD]], [0, 0, 1], BOARDS); }
  for (const [u, o, w, hex] of [[4.6, 0.8, 0.07, 0x9c948b], [6.86, 0.8, 0.12, 0x75675c]]) post(m, F, u - w, u + w, o - 0.05, o + 0.04, FOOT, HEAD, hex);
  const C = F.at(0, 0.8, 0), g = new Frame(C[0], C[2], ...F.t); portholeDoor(m, g, 5.16, 6.08, FLOOR - 0.02, 7.76, { o: 0.05, look: BLUE, port: 1.5, r: 0.14 }); porthole(m, g, 5.5, 10.2, 0.2, { o: 0.03, rim: gloss(0x5f8c80, 'green') }); if (m.level > 1) { block(m, g, 5.56, 5.7, 0.02, 0.13, 9.08, 9.28, gloss(0xe3dfc8), { c: 0.02, back: true }); m.box(g, 5.05, 6.2, 0, 0.32, 5.5, FLOOR - 0.02, of('concrete', 0x9b9588)); }
}

// The west side: a garage, a small door, a flue that runs up past the eave, and the glass of the front room coming round the corner. The east side and the back.
function sides(m) {
  const GARAGE = { u0: -8.05, u1: -5.85, y0: 5.5, y1: 7.6, style: 'door', leaf: 'garage', paint: BLUE, frame: BLUE, deep: 0.08, step: false, sill: false, straps: false }, SMALL = { u0: -5.1, u1: -4.45, y0: 5.55, y1: 7.6, style: 'door', leaf: 'boards', straps: false, paint: BLUE, frame: BLUE, deep: 0.08, step: false, sill: false };
  const { g, s } = wallFlank(m, F, 0, -1, { o0: -D, o1: 0, y0: FOOT, top: left(0) - 0.12, look: CREAM, holes: [GARAGE, SMALL, { u0: -3.45, u1: 0, y0: FLOOR, y1: 7.85, style: null, deep: 0.01, sill: false }] }); glazing(m, g, 0, { u0: Math.min(-3.45 * s, 0), u1: Math.max(-3.45 * s, 0), y0: FLOOR, top: [[-3.45, 7.85], [0, 7.85]], at: [-2.5, -1.25], look: BLUE, w: 0.09, seed: 37 });
  if (m.level > 1) { const pole = (o, a, b, r, look) => m.mesh.bar(F.at(-0.1, o, a), F.at(-0.1, o, b), r, look, m.level > 2 ? 10 : 6); pole(-5.65, 5.3, 11.5, 0.06, FLUE); m.box(g, s * -4.35, s * -4.2, 0, 0.14, 7.75, 7.95, FLUE, { under: true }); m.box(g, s * -8.5, s * -8.3, 0, 0.12, 7.15, 7.45, BOX, { under: true }); m.box(g, -3.45, 0, 0, 0.02, 7.5, 7.85, BLUE, { under: true }); }
  wallFlank(m, F, W, 1, { o0: -D, o1: 0, y0: FOOT, top: right(W) - 0.12, look: CREAM }); downpipe(m, F.across(W, 0, 1), 0.75, 0, 5.3, 8.0, WHITE); if (m.level > 1) m.mesh.bar(F.at(W + 0.08, -0.72, 8), F.at(W + 0.08, -0.72, 10.3), 0.04, WHITE, 6);
  const K = F.back(0, 0); m.wall(K, { u0: -W, u1: 0, o: D, y0: FOOT, top: [[-W, under(W)], [-B, TOP - 0.12], [-A, TOP - 0.12], [0, under(0)]], look: CREAM, holes: [casement(-10.4, -8.9, 8.9, 10.1, { split: [0.5] }, { paint: BLUE }), casement(-6.5, -5.3, 8.9, 10.1, { split: [0.5] }, { paint: BLUE }), casement(-10.2, -9, 6.2, 7.5, { split: [0.5] }, { paint: BLUE })] });
}

function roof(m) {
  for (const [u, way, mid] of [[EDGE[0], -1, A], [EDGE[1], 1, B]]) { const { g, s } = outward(F, u, way), a = Math.min(s * BACK, s * LIP), b = Math.max(s * BACK, s * LIP); seamedZinc(m, g, { u0: a, u1: b, top: [-Math.abs(mid - u), TOP], foot: [0, EAVE], stain: way < 0 ? 0.55 : 0.35, seed: way < 0 ? 4 : 9, thick: 0.1 }); eaveBoards(m, g, a, b, 0, EAVE, { deep: 0.2, inn: 0.46, look: WHITE, spout: WHITE }); }
  for (const [g, k] of [[F, 1], [F.back(0, 0), -1]]) { const o = k > 0 ? LIP : -BACK; bargeLine(m, g, [[k * EDGE[0], EAVE + 0.02], [k * A, TOP + 0.02]], o + 0.01, 0.26, WHITE); bargeLine(m, g, [[k * EDGE[1], EAVE + 0.02], [k * B, TOP + 0.02]], o + 0.01, 0.26, WHITE); }
  // the flat between the slopes, felt under orange lichen, three vents on it
  const n = m.level > 1 ? 4 : 1, k = m.level > 1 ? 9 : 1, lay = ([x, , z]) => mix(FELT.color, GOLD.color, 0.45 + 0.5 * Math.sin(x * 1.9 + z) * Math.sin(z * 1.3 - x * 0.6)); for (let i = 0; i < n; i++) for (let j = 0; j < k; j++) { const a = A + ((B - A) * i) / n, b = A + ((B - A) * (i + 1)) / n, p = BACK - (BACK * j) / k, q = BACK - (BACK * (j + 1)) / k; m.flat(F, [[a, p, TOP], [b, p, TOP], [b, q, TOP], [a, q, TOP]], [0, 0, 1], { ...FELT, color: m.level > 1 ? lay : mix(FELT.color, GOLD.color, 0.5), whole: true }); } m.flat(F, [[A, 0, TOP], [B, 0, TOP], [6.9, 0.8, TOP], [4.6, 0.8, TOP]], [0, 0, 1], FELT); m.flat(F, [[A, BACK, TOP - 0.25], [B, BACK, TOP - 0.25], [B, BACK, TOP], [A, BACK, TOP]], [0, -1, 0], WHITE);
  if (m.level > 1) for (const [u, o] of [[4.6, -3.2], [5.3, -4.4], [5.9, -4.1]]) { const [x, , z] = F.at(u, o, 0); m.mesh.lathe({ x, z, sides: 10, rings: [[0.08, TOP], [0.08, TOP + 0.2], [0.17, TOP + 0.2], [0.15, TOP + 0.3], [0.001, TOP + 0.34]], ...WHITE }); }
}

// A navigation mark on the grass by its corner: an orange diamond on a post, set in a ring of stones.
const ORANGE = gloss(0xd88a1e, 'varnish', 120);
function mark(m) {
  const [u, o, y, t] = [-3.45, 0.5, 5.75, 10.95], pole = of('boards', 0x6f5a3c); m.mesh.bar(F.at(u, o, y - 0.4), F.at(u, o, t), 0.07, pole, m.level > 2 ? 10 : 5); const s = 0.78; for (const k of [1, -1]) m.flat(F, [[u - s * 0.72, o + k * 0.02 + 0.09, 9.95], [u, o + k * 0.02 + 0.09, 9.95 - s], [u + s * 0.72, o + k * 0.02 + 0.09, 9.95], [u, o + k * 0.02 + 0.09, 9.95 + s]], [0, k, 0], ORANGE);
  block(m, F, u - 0.34, u + 0.34, o - 0.3, o + 0.32, y - 0.3, y + 0.28, of('concrete', 0x77706a), { c: 0.07, back: true });
}

export const PORTHCRESSA_GLASS = { 232912388: built(front, sides, roof, mark, (m) => plant(m.mesh, OWN.gardens.porthcressaglass ?? [], m.level)) };
