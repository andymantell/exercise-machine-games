// Ivy and Rose Cottages at Dolphin Town, Tresco: two old granite cottages end to end on the lane, painted thick white, with mint frames and doors, Rose's old slates standing above Ivy's newer ones.
// Read from P1254, P1287, P1336, P41 and P707 (front, gables and lane) and P1205 (the backs, from the air), solved together with the laser survey (photo-tools/house).
// R: u along the front from Rose's south end to Ivy's north one, o out to the lane, metres over mean sea. What stands round them: dolphintowngarden.js.
// Judged: the backs below their eaves, where the air photograph shows only Ivy's three windows, and Rose's low lean-to there, which only the survey has.
import { LAYER } from '../textures.js';
import { PAINTS, block, gutter, ridge } from '../kit.js';
import { Frame } from '../parts.js';
import { lichen, slated } from '../recipes.js';
import { lettering } from './lettering.js';
import { flank, face, rear } from './abbeyfarm.js';
import { gloss, hexes, of, side } from './seagarden.js';
import { aroundIvyRose } from './dolphintowngarden.js';

export const R = new Frame(-838.85, -5386.02, 0.2353, -0.9719);
export const WHITE = PAINTS.white, BLACK = gloss(0x26282b, 'black'), LEAD = of('concrete', 0x868d93), SLATY = gloss(0x2f3438, 'black'), LETTER = of('render', 0xe8e8e4), FLUE = of('render', 0xe6e7e5), CLAY = of('render', 0xa4543c);
const MINT = gloss(0xc8e1da), WET = of('boards', 0x57402f), BOX = of('render', 0xe2e3e1), RUBBER = of('render', 0x1d1e20), CABLE = of('render', 0xd9dad7), BACK = of('render', 0xbcc4cb);
// Rough granite under many coats of white: every stone still stands out, the joints filled with the same paint.
export const PAINTED = { tones: hexes([0xecedea, 0xe5e7e4, 0xf1f2ef, 0xe8eae6]), look: of('coursed', 0xe4e5e2), mortar: of('render', 0xe1e3e0), skin: LAYER.render, high: [0.15, 0.36], long: [0.24, 0.85], split: 0.45, joint: 0.004, rag: 0.05, vary: 0.05, swell: 0.026, rough: 0.012 };
const AGED = { slate: [0x55544f, 0x605f59, 0x4b4a47, 0x69675f], growth: [0xa6a59e, 0x92918b, 0xb5b4ad, 0x8f8765] }, NEWER = { slate: [0x595755, 0x615f5c, 0x52504f, 0x676461], growth: [0x9a6a2c, 0x86776a, 0xb07a30, 0x7c7268] };

// A slope of slates from `top` [o, y] to `foot`, its eaves, and a gutter along it.
export function slope(m, f, { u0, u1, top, foot, kind, grown = lichen({ ridge: 0.4, all: 0.07 }), seed = 1, wide = 0.27, gauge = 0.19, trough = true, fascia = BLACK, high = 0.13, spout = BLACK }) {
  const way = Math.sign(foot[0] - top[0]), run = Math.hypot(foot[0] - top[0], foot[1] - top[1]), n = [0, (way * (top[1] - foot[1])) / run, Math.abs(foot[0] - top[0]) / run]; slated(m, f, { left: () => u0, right: () => u1, top, foot, wide, gauge, thick: 0.016, ...kind, grown, seed });
  const d = 0.05; m.flat(f, [[u0, top[0], top[1] - d], [u1, top[0], top[1] - d], [u1, foot[0], foot[1] - d], [u0, foot[0], foot[1] - d]], n.map((v) => -v), SLATY); for (const [u, s] of [[u0, -1], [u1, 1]]) m.flat(f, [[u, top[0], top[1] - d], [u, foot[0], foot[1] - d], [u, foot[0], foot[1] + 0.03], [u, top[0], top[1] + 0.03]], [s, 0, 0], SLATY);
  m.flat(f, [[u0, foot[0], foot[1] - high], [u1, foot[0], foot[1] - high], [u1, foot[0], foot[1] + 0.03], [u0, foot[0], foot[1] + 0.03]], [0, way, 0], fascia);
  if (trough) { if (m.level > 2) gutter(m, f, u0, u1, foot[0], foot[1] - 0.03, spout, way); else if (m.level > 1) m.box(f, u0, u1, Math.min(foot[0], foot[0] + way * 0.11), Math.max(foot[0], foot[0] + way * 0.11), foot[1] - 0.1, foot[1] + 0.01, spout, { under: true, back: true }); }
}
// What a wall leaves open for `light`, and the light itself: a white sash set back in painted boards as wide as the hole, over a painted ledge. bars: panes across and down. way: the sign of a flank's own u.
export const gap = (u0, u1, y0, y1, more) => ({ u0, u1, y0, y1, style: null, sill: false, deep: 0.15, bars: [2, 2], ...more });
export function light(m, g, h, o, paint) {
  const { u0, u1, y0, y1, bars, band = 0.06, net, tell = 0.08 } = h, D = o - 0.15;
  if (m.level < 2) { m.flat(g, [[u0, D + 0.03, y0], [u1, D + 0.03, y0], [u1, D + 0.03, y1], [u0, D + 0.03, y1]], [0, 1, 0], paint); m.window(g, D + 0.05, { u0: u0 + band, u1: u1 - band, y0: y0 + 0.03, y1: y1 - band, style: 'one', look: WHITE }); return; }
  const e = 0.004; for (const [u, s] of [[u0 + e, 1], [u1 - e, -1]]) m.flat(g, [[u, o, y0], [u, D, y0], [u, D, y1], [u, o, y1]], [s, 0, 0], paint); m.flat(g, [[u0, o, y1 - e], [u1, o, y1 - e], [u1, D, y1 - e], [u0, D, y1 - e]], [0, 0, -1], paint);
  for (const [a, b, c, d] of [[u0, u0 + band, y0, y1], [u1 - band, u1, y0, y1], [u0 + band, u1 - band, y1 - band, y1]]) m.box(g, a, b, D, o - 0.06, c, d, paint, { under: true });
  m.box(g, u0 - 0.07, u1 + 0.07, D, o + tell, y0 - 0.06, y0 + 0.012, paint, { under: true }); m.window(g, D + 0.03, { u0: u0 + band, u1: u1 - band, y0: y0 + 0.012, y1: y1 - band, style: { split: [], grid: bars, net }, make: 'sash', paint: undefined, look: WHITE, frame: 0.05, ajar: false });
}
export const doorway = (u0, u1, y0, y1, paint, more) => ({ u0, u1, y0, y1, style: 'door', leaf: 'twin', paint, frame: paint, sill: false, deep: 0.15, step: false, lock: 'left', ...more });
// A rendered stack with a flat slab for its cap, lead round its foot and one red pot, whose top is at `tip`.
export function flue(m, f, { u0, u1, o0, o1, foot, cap, tip, look = FLUE, over = 0.13 }) {
  if (m.level < 0.6) { const e = over / 2; m.box(f, u0 - e, u1 + e, o0 - e, o1 + e, foot, cap + 0.12, look, { back: true }); return; } // from afar its slab is too thin to be drawn
  m.box(f, u0, u1, o0, o1, foot, cap, look, { back: true }); m.box(f, u0 - over, u1 + over, o0 - over, o1 + over, cap, cap + 0.12, look, { back: true, under: true }); if (m.level > 1) m.box(f, u0 - 0.02, u1 + 0.02, o0 - 0.03, o1 + 0.03, foot, foot + 0.72, LEAD, { back: true });
  const [x, , z] = f.at((u0 + u1) / 2, (o0 + o1) / 2, 0), y = cap + 0.12; m.mesh.lathe({ x, z, sides: m.level > 2 ? 16 : 6, rings: [[0.13, y - 0.02], [0.125, tip - 0.1], [0.15, tip - 0.09], [0.15, tip], [0.09, tip], [0.085, tip - 0.1], [0.01, tip - 0.1]], ...CLAY });
}
// A slate with a cottage's name on it, each line of it in white letters: [name, foot, how wide].
export function nameplate(m, f, u0, u1, y0, y1, lines, high, o = 0) { if (m.level < 2) return; block(m, f, u0, u1, o, o + 0.045, y0, y1, SLATY, { c: 0.004 }); for (const [n, y, wide] of lines) lettering(m, f, n, { mid: (u0 + u1) / 2, o: o + 0.047, y, high, wide, look: LETTER }); }
const cable = (m, f, pts, o = 0.035) => { if (m.level > 2) for (let i = 1; i < pts.length; i++) m.mesh.bar(f.at(pts[i - 1][0], o, pts[i - 1][1]), f.at(pts[i][0], o, pts[i][1]), 0.006, CABLE, 4); };
export function meter(m, f, u0, u1, y0, y1, stripe) { if (m.level < 1) return; block(m, f, u0, u1, 0, 0.24, y0, y1, BOX, { c: 0.012 }); if (m.level < 2) return; block(m, f, u0 - 0.012, u1 + 0.012, 0.19, 0.262, y0 + 0.01, y1 + 0.012, BOX, { c: 0.006 }); if (stripe) m.box(f, u0 + 0.16, u1 + 0.005, 0.25, 0.268, y0 + 0.36, y0 + 0.4, of('render', 0x6d7278)); else m.box(f, u0 + 0.08, u0 + 0.11, 0.25, 0.27, y1 - 0.22, y1 - 0.18, RUBBER); }
function doorstep(m, f, u0, u1, y, mat) { if (m.level < 2) return; m.box(f, u0 - 0.02, u1 + 0.02, -0.14, 0.13, y - 0.1, y + 0.03, WET); m.box(f, u0 - 0.06, u1 + 0.02, 0.18, 0.72, mat - 0.05, mat + 0.02, RUBBER); }

// --- Rose: its section, then the house
const A = { o: -2.4, y: 12.04, front: [0.13, 10.17], back: [-4.95, 10.13] }, B = { o: -2.26, y: 11.71, front: [0.15, 9.9], knee: [-3.05, 11.12], back: [-6.3, 9.55] }, JOIN = 6.52, END = 15.29, N = 17.87;
const on = (S, o) => (o > S.o ? S.y - ((S.y - S.front[1]) * (o - S.o)) / (S.front[0] - S.o) : S.knee && o < S.knee[0] ? S.knee[1] - ((S.knee[1] - S.back[1]) * (S.knee[0] - o)) / (S.knee[0] - S.back[0]) : S.y - ((S.y - (S.knee ?? S.back)[1]) * (S.o - o)) / (S.o - (S.knee ?? S.back)[0])) - 0.05;
function rose(m) {
  const f = R, near = m.level > 2, windows = [gap(2.4, 3.37, 9.0, 10.02), gap(5.2, 6.14, 9.03, 10.02), gap(2.38, 3.42, 7.15, 8.33)], top = (o) => [[0, on(A, o)], [JOIN, on(A, o)]];
  face(m, f, { u0: 0, u1: JOIN, y0: 5.6, top: top(0), holes: [...windows, doorway(5.25, 6.1, 6.33, 8.17, MINT)].sort((p, q) => p.u0 - q.u0), stone: PAINTED, seed: 3 }); for (const h of windows) light(m, f, h, 0, MINT);
  flank(m, f, 0, -1, { o0: -4.7, o1: 0, y0: 5.6, top: [[-4.7, on(A, -4.7)], [A.o, on(A, A.o)], [0, on(A, 0)]], stone: PAINTED, seed: 11 }); flank(m, f, JOIN, 1, { o0: -4.7, o1: 0, y0: 9.3, top: [[-4.7, on(A, -4.7)], [A.o, on(A, A.o)], [0, on(A, 0)]], look: of('render', 0xe2e4e3) });
  rear(m, f, { u0: 0, u1: JOIN, o: -4.7, y0: 5.6, top: top(-4.7), look: BACK });
  slope(m, f, { u0: -0.07, u1: JOIN + 0.13, top: [A.o, A.y], foot: A.front, kind: AGED, grown: lichen({ ridge: 0.5, all: 0.3, seed: 4 }), seed: 5, wide: 0.22, gauge: 0.15 }); slope(m, f, { u0: -0.07, u1: JOIN + 0.13, top: [A.o, A.y], foot: A.back, kind: AGED, grown: lichen({ ridge: 0.4, all: 0.25, seed: 7 }), seed: 9, wide: 0.22, gauge: 0.15 });
  if (near) ridge(m, f, 0.62, 6.2, A.o, A.y + 0.055, 0.75, LEAD, { r: 0.08, long: 0.9 }); else if (m.level > 1) m.box(f, 0.6, 6.2, A.o - 0.1, A.o + 0.1, A.y, A.y + 0.09, LEAD);
  flue(m, f, { u0: 0, u1: 0.6, o0: -2.9, o1: -2.3, foot: 11.5, cap: 12.58, tip: 13.14 }); flue(m, f, { u0: 6.25, u1: 6.85, o0: -2.9, o1: -2.3, foot: 11.4, cap: 12.6, tip: 12.84 });
  // the low lean-to along the back
  { const a = -4.7, b = -7.2, y = (o) => 8.78 - (a - o) * 0.33; slope(m, f, { u0: -0.05, u1: JOIN, top: [a, y(a)], foot: [b - 0.12, y(b - 0.12)], kind: NEWER, seed: 13 }); rear(m, f, { u0: 0, u1: JOIN, o: b, y0: 5.6, top: [[0, y(b) - 0.05], [JOIN, y(b) - 0.05]], look: PAINTED.look }); for (const [u, w] of [[0, -1], [JOIN, 1]]) flank(m, f, u, w, { o0: b, o1: a, y0: 5.6, top: [[b, y(b) - 0.05], [a, y(a) - 0.05]], stone: w < 0 ? PAINTED : null, look: PAINTED.look, seed: 15 }); }
  if (m.level < 1) return; meter(m, f, 4.15, 4.78, 7.0, 7.67); m.pipe(f, 0.13, 0, 6.2, 10.05, BLACK); doorstep(m, f, 5.25, 6.1, 6.33, 6.29);
  nameplate(m, f, 6.48, 7.15, 7.53, 7.67, [['rose cottage', 7.572, 0.56]], 0.058, 0.06); cable(m, f, [[4.78, 7.55], [4.95, 7.6], [4.98, 10.0]]); cable(m, f, [[4.6, 7.0], [4.68, 6.9], [4.86, 7.0], [4.96, 7.6]]);
}
function ivy(m) {
  const f = R, fine = m.level > 1, near = m.level > 2, O = 0.03, windows = [gap(8.35, 9.06, 8.45, 9.53), gap(10.36, 11.12, 8.45, 9.53), gap(12.46, 13.25, 8.45, 9.53), gap(8.33, 9.14, 6.78, 7.9), gap(11.94, 13.28, 6.48, 7.98, { bars: [3, 2], band: 0.09, tell: 0.14 })];
  face(m, f, { u0: JOIN, u1: END, o: O, y0: 5.2, top: [[JOIN, on(B, O)], [END, on(B, O)]], holes: [...windows, doorway(10.35, 11.15, 6.0, 7.87, MINT)].sort((p, q) => p.u0 - q.u0), stone: PAINTED, seed: 21 }); for (const h of windows) light(m, f, h, O, MINT);
  const line = [[-6.1, on(B, -6.1)], [B.knee[0], on(B, B.knee[0])], [B.o, on(B, B.o)], [O, on(B, O)]]; flank(m, f, END, 1, { o0: -6.1, o1: O, y0: 5.2, top: line, stone: PAINTED, seed: 27 });
  { const back = [gap(7.6, 8.75, 8.3, 9.25, { bars: [3, 2] }), gap(10.5, 11.1, 8.4, 9.25), gap(12.8, 14.0, 8.3, 9.25, { bars: [3, 2] })], W = rear(m, f, { u0: JOIN, u1: END, o: -6.1, y0: 5.2, top: [[JOIN, on(B, -6.1)], [END, on(B, -6.1)]], holes: back, look: BACK }); for (const h of back) light(m, W, { ...h, u0: -h.u1, u1: -h.u0 }, 6.1, WHITE); if (m.level > 0.5) for (const u of [9.6, 12.0]) m.pipe(W, -u, 6.1, 6, 9.5, BLACK); flank(m, f, JOIN, -1, { o0: -6.1, o1: -4.7, y0: 5.6, top: [[-6.1, on(B, -6.1)], [-4.7, on(B, -4.7)]], look: BACK }); }
  const grown = lichen({ ridge: 0.7, all: 0.035, seed: 8 }), s = { u0: JOIN - 0.05, u1: END + 0.1, kind: NEWER, grown, wide: 0.3, gauge: 0.21 }; slope(m, f, { ...s, top: [B.o, B.y], foot: B.front, seed: 23 }); slope(m, f, { ...s, top: [B.o, B.y], foot: B.knee, seed: 24, trough: false, high: 0 }); slope(m, f, { ...s, top: B.knee, foot: B.back, seed: 25 });
  if (near) ridge(m, f, 6.85, 14.48, B.o, B.y + 0.065, 0.75, of('concrete', 0x767c80), { r: 0.095, long: 0.45 }); else if (fine) m.box(f, 6.85, 14.48, B.o - 0.1, B.o + 0.1, B.y, B.y + 0.09, LEAD);
  flue(m, f, { u0: 14.5, u1: 15.07, o0: -2.55, o1: -1.97, foot: 11.2, cap: 12.4, tip: 12.77 });
  // the lean-to on its north end, flush with the front, falling away from it
  { const { g, s: k } = side(f, END, 1), Y = (u) => 9.2 - ((u - END) * 1.51) / 2.58, back = -4.4, p = Math.min(k * back, k * 0.12), q = Math.max(k * back, k * 0.12), t = [0, 9.2], e = [N + 0.1 - END, Y(N + 0.1)];
    face(m, f, { u0: END, u1: N, o: O, y0: 5.2, top: [[END, Y(END) - 0.06], [N, Y(N) - 0.06]], stone: PAINTED, seed: 31 }); flank(m, f, N, 1, { o0: back, o1: O, y0: 5.2, top: Y(N) - 0.06, stone: PAINTED, seed: 33 }); rear(m, f, { u0: END, u1: N, o: back, y0: 5.2, top: [[END, Y(END) - 0.06], [N, Y(N) - 0.06]], look: PAINTED.look }); slope(m, g, { ...s, u0: p, u1: q, top: t, foot: e, seed: 35 });
    m.flat(f, [[END, 0.125, Y(END) - 0.11], [N + 0.1, 0.125, Y(N + 0.1) - 0.11], [N + 0.1, 0.125, Y(N + 0.1) + 0.04], [END, 0.125, Y(END) + 0.04]], [0, 1, 0], BLACK); }
  m.box(f, JOIN - 0.05, JOIN + 0.02, -0.1, O + 0.02, 5.4, 9.8, of('render', 0xe0e1de));
  if (m.level < 1) return; meter(m, f, 9.45, 9.98, 6.65, 7.27, true); m.pipe(f, 15.12, O, 5.75, 9.8, BLACK); doorstep(m, f, 10.35, 11.15, 6.02, 6.06); if (!fine) return;
  nameplate(m, f, 11.42, 11.86, 7.5, 7.75, [['ivy', 7.645, 0.14], ['cottage', 7.545, 0.34]], 0.07, 0.06); block(m, f, 9.0, 9.1, 0, 0.1, 6.72, 6.9, BOX); m.box(f, 12.22, 12.58, 0, 0.045, 5.9, 5.99, of('render', 0xb9bbb9)); if (near) for (let i = 0; i < 9; i++) for (const y of [5.925, 5.962]) m.box(f, 12.245 + i * 0.037, 12.263 + i * 0.037, 0.04, 0.047, y - 0.008, y + 0.008, RUBBER);
  cable(m, f, [[10.02, 9.7], [10.03, 7.35], [9.98, 7.1]], 0.065); cable(m, f, [[9.98, 7.0], [10.12, 7.05], [10.25, 7.2]], 0.065); cable(m, f, [[9.05, 6.72], [9.1, 6.45], [9.6, 6.5], [9.9, 6.45], [10.03, 6.7], [10.03, 7.3]], 0.065); cable(m, f, [[6.9, 9.78], [10.0, 9.72], [15.1, 9.76]], 0.065); block(m, f, 9.93, 10.02, 0, 0.1, 9.5, 9.72, BOX);
}
export const IVY_ROSE = { 493960315: (mesh, level, b, Maker) => rose(new Maker(mesh, level)), 232610458: (mesh, level, b, Maker) => { const m = new Maker(mesh, level); ivy(m); aroundIvyRose(m); } };
