// Carnwethers, a guest house near Pelistry, St Mary's (OpenStreetMap 390420341), with its pool house (390420342) and the long glass-sided shed by its front door (390420343).
// P1510 and P1511 from the air over its garden, P1509 from under the tree before its door; the three cameras solved together with the survey's roofs, within about 2 pixels. The pool house is newer than
// the survey, so its roof is those two photographs' alone. Not seen, so judged: every wall turned to the south and east, and the shed's north and west sides. Left out: a low lean-to behind the south
// range that the survey has and the photographs, which are newer, don't; people, washing.
// u runs along the garden front from its east end (left, seen from the lawn), o out to the lawn, so the front door is at the far right end; heights are above mean sea level.
import { corrugated, glazing, gutter, rolltiles } from '../kit.js';
import { clippedHedge, plant } from '../garden.js';
import { Frame, lin } from '../parts.js';
import { granite, lichen, slated } from '../recipes.js';
import OWN from './own.gen.js';
import { lettering } from './lettering.js';
import { LEAD, UPVC, barge, gloss, light, of, sills, slope } from './mincarlo.js';

const start = (Maker, mesh, level) => { const m = new Maker(mesh, level); return { m, some: m.level > 0.5, fine: m.level > 1, near: m.level > 2, box: (f, a, c, p, q, y, z, look, more) => m.box(f, a, c, p, q, y, z, look, { under: true, ...more }) }; };
const F = new Frame(2451.32, -1842.49, -0.9268, 0.3756), B = F.back(0, 0), W = F.across(0, 0, 1), E = F.across(0, 0, -1); // W looks along +u and has its o: its u is -o. E looks along -u, its u is o
const WHITE = of('render', 0xeeebe2), CREAM = of('render', 0xe6dfc6), GREY = of('render', 0xb9bab8), PAVING = of('concrete', 0xb3aba0), CONCRETE = of('concrete', 0xa9a59c), BLACK = gloss(0x1d1d1f, 'black'), TEAL = gloss(0x263a48), RUBBLE = of('coursed', 0x8c7b66), STONES = [0x93826c, 0x836f5b, 0xa08d76, 0x766857, 0x9b7f68, 0xab9a84, 0x6d6154].map(lin), STEEL = gloss(0x8f9395), GLASSBOX = gloss(0x34383b, 'black');
const two = { split: [0.5] }, three = { split: [0.25, 0.75] };
// Interlocking concrete tiles, each tone with the orange of lichen over it
const KINDS = {
  brown: { far: 0x5d564e, tones: [0x5d564e, 0x59524a, 0x625a51], wide: 0.3, gauge: 0.34 },
  dark: { far: 0x3f3c39, tones: [0x45413d, 0x413e3a, 0x494540], wide: 0.3, gauge: 0.34 },
  warm: { far: 0x675f53, tones: [0x686054, 0x625a4f, 0x6e6558, 0x706450], wide: 0.36, gauge: 0.38 },
};
// One slope of them. left, right: where its sides are, a share t of the way down from its top to its foot.
export function tiles(m, f, { left, right, top: [o0, y0], foot: [o1, y1], kind = 'brown', seed = 1 }) {
  const K = KINDS[kind] ?? kind, long = Math.hypot(o1 - o0, y1 - y0), far = lin(K.far), at = (t) => [o0 + (o1 - o0) * t, y0 + (y1 - y0) * t], out = [0, ((y0 - y1) / long) * Math.sign(o1 - o0), Math.abs(o1 - o0) / long];
  if (m.level > 2) { const n = Math.max(1, Math.round(long / K.gauge)), u0 = Math.min(left(0), left(1)), u1 = Math.max(right(0), right(1)), t = (j) => 1 - (j + 0.5) / n; rolltiles(m, f, { u0, u1, mid: o0, ridge: y0, o: o1, y: y1, wide: K.wide, rolls: K.rolls ?? 1, courses: n, high: 0.03, tones: K.tones.map(lin), far: of('slate', K.far), from: (j) => left(t(j)), to: (j) => right(t(j)), seed, vary: 0.45 }); return; }
  const n = m.level > 1 ? Math.max(2, Math.round(long / 0.7)) : 1; for (let i = 0; i < n; i++) { const a = i / n, b = (i + 1) / n, tone = n > 1 ? 0.95 + 0.1 * ((i * 7 + seed) % 3) / 2 : 1, p = [[left(a), ...at(a)], [right(a), ...at(a)], [right(b), ...at(b)], [left(b), ...at(b)]].filter((q, k, l) => !k || Math.abs(q[0] - l[k - 1][0]) + Math.abs(q[1] - l[k - 1][1]) > 1e-3); if (p.length > 2) m.flat(f, p, out, { ...of('slate', K.far), color: far.map((v) => v * tone), whole: true }); }
}
const to = (a, b) => (t) => a + (b - a) * t, flatTop = (m, f, [a, c, p, q], y, look) => m.flat(f, [[a, p, y], [c, p, y], [c, q, y], [a, q, y]], [0, 0, 1], look);
const line = (m, a, b, r, look) => m.mesh.bar(F.at(...a), F.at(...b), r, look, m.level > 2 ? 8 : 4);
// A garden table `long` by `wide`, its chairs round it: [along, across, which way each looks as a turn].
function table(m, [u, o, y], turn, long, wide, look, chairs, seat = look) {
  const c = Math.cos(turn), s = Math.sin(turn), g = new Frame(...((p) => [p[0], p[2]])(F.at(u, o, 0)), F.t[0] * c + F.n[0] * s, F.t[1] * c + F.n[1] * s), box = (f, a, b, p, q, h, k, l) => m.box(f, a, b, p, q, y + h, y + k, l, { under: true, back: true }), fine = m.level > 1;
  if (!fine) { const top = (f, a, b, p, q, h, l) => m.flat(f, [[a, p, y + h], [b, p, y + h], [b, q, y + h], [a, q, y + h]], [0, 0, 1], l); top(g, -long / 2, long / 2, -wide / 2, wide / 2, 0.735, look); for (const [p, q, t] of chairs) { const [x, , z] = g.at(p, q, 0), k = Math.cos(t), r = Math.sin(t), h = new Frame(x, z, g.t[0] * k + g.n[0] * r, g.t[1] * k + g.n[1] * r); top(h, -0.25, 0.25, -0.24, 0.24, 0.45, seat); for (const w of [1, -1]) m.flat(h, [[-0.25, -0.24, y + 0.4], [0.25, -0.24, y + 0.4], [0.25, -0.24, y + 0.92], [-0.25, -0.24, y + 0.92]], [0, w, 0], seat); } return; }
  if (m.level > 2) { const n = Math.round(wide / 0.13); for (let i = 0; i < n; i++) box(g, -long / 2, long / 2, -wide / 2 + (i * wide) / n + 0.004, -wide / 2 + ((i + 1) * wide) / n - 0.004, 0.7, 0.735, look); } else box(g, -long / 2, long / 2, -wide / 2, wide / 2, 0.69, 0.735, look);
  for (const a of [-1, 1]) for (const b of [-1, 1]) box(g, a * (long / 2 - 0.1) - 0.035, a * (long / 2 - 0.1) + 0.035, b * (wide / 2 - 0.1) - 0.035, b * (wide / 2 - 0.1) + 0.035, -0.05, 0.69, look);
  for (const [p, q, t] of chairs) { const [x, , z] = g.at(p, q, 0), k = Math.cos(t), r = Math.sin(t), h = new Frame(x, z, g.t[0] * k + g.n[0] * r, g.t[1] * k + g.n[1] * r); box(h, -0.25, 0.25, -0.24, 0.24, 0.41, 0.45, seat); for (const a of [-0.23, 0.23]) { box(h, a - 0.022, a + 0.022, 0.19, 0.235, -0.05, 0.62, seat); box(h, a - 0.022, a + 0.022, -0.25, -0.205, -0.05, 0.92, seat); box(h, a - 0.03, a + 0.03, -0.23, 0.25, 0.62, 0.645, seat); } if (m.level > 2) for (let i = 0; i < 4; i++) box(h, -0.23, 0.23, -0.24, -0.215, 0.5 + i * 0.11, 0.58 + i * 0.11, seat); else box(h, -0.23, 0.23, -0.24, -0.21, 0.5, 0.92, seat); }
}
const sides = (long, wide, n, ends) => [...Array.from({ length: n }, (_, i) => [[((i + 0.5) / n - 0.5) * (long - 0.1), wide / 2 + 0.28, Math.PI], [((i + 0.5) / n - 0.5) * (long - 0.1), -wide / 2 - 0.28, 0]]).flat(), ...(ends ? [[long / 2 + 0.3, 0, Math.PI / 2], [-long / 2 - 0.3, 0, -Math.PI / 2]] : [])];
const TEAKWOOD = of('boards', 0xa08262), PLASTIC = gloss(0xf0f0ec), CAP = of('concrete', 0x6f665b), GOLD = of('concrete', 0x86765c);
const pane = (m, f, mid, [o0, y0], [o1, y1], w, from, long, sash) => { const L = Math.hypot(o1 - o0, y1 - y0); if (m.level > 1) m.skylight(f, { u0: mid - w / 2, u1: mid + w / 2, mid: o0, ridge: y0, o: o1, y: y1, from: from / L, to: (from + long) / L, ...(sash ? { sash } : {}) }); };

function house(mesh, level, b, Maker) {
  const { m, some, fine, near, box } = start(Maker, mesh, level), FOOT = 31.7, FLOOR = 32.95;
  // ---- the long low range along the lawn
  const A = { eave: 35.02, top: [-5.14, 36.41], pitch: 1.39 / 5.14 }, w0 = 0.35, w1 = 20.9, face = -0.35, under = A.eave - 0.02;
  const front = [{ u0: 1.0, u1: 1.85, y0: FLOOR, y1: 34.85, style: 'door', leaf: 'glazed', paint: UPVC, sill: false, deep: 0.08, step: false }, light(2.1, 2.75, 33.7, 34.6, { split: [], grid: [2, 3] }), light(4.9, 5.95, 34.05, 34.55, two), light(7.35, 9.0, 33.65, 34.6, three), light(11.2, 11.65, 33.95, 34.55, { split: [] }), light(12.65, 13.05, 33.95, 34.55, { split: [] }), { u0: 13.2, u1: 14.8, y0: FLOOR, y1: 34.75, style: 'door', leaf: 'glazed', leaves: 2, paint: UPVC, sill: false, deep: 0.08, step: false }, light(16.3, 18.0, 33.7, 34.6, three)];
  m.wall(F, { u0: w0, u1: w1, o: face, y0: FOOT, top: [[w0, under], [w1, under]], look: WHITE, holes: front }); sills(m, F, face, front.filter((w) => w.style !== 'door'), WHITE);
  const east = [light(-3.2, -2.1, 33.8, 34.75, two)]; m.wall(E, { u0: -5.14, u1: face, o: -w0, y0: FOOT, top: [[-5.14, under], [face, under]], look: WHITE, holes: east }); sills(m, E, -w0, east, WHITE);
  m.wall(W, { u0: -face, u1: 5.14, o: w1, y0: FOOT, top: [[-face, under], [5.14, A.top[1] - 0.06]], look: WHITE }); m.wall(B, { u0: -2.9, u1: -w0, o: 5.14, y0: FOOT, top: [[-2.9, 36.2], [-w0, under]], look: WHITE });
  tiles(m, F, { left: to(3.4, 0), right: () => 21.19, top: A.top, foot: [0, A.eave], seed: 3 }); tiles(m, E, { left: () => -5.3, right: to(-5.14, 0), top: [-3.4, A.top[1]], foot: [0, A.eave], seed: 5 });
  if (some) { line(m, [0, 0, A.eave + 0.06], [3.4, -5.14, A.top[1] + 0.06], 0.09, CAP); box(F, 0.05, 21.15, -0.4, 0.0, A.eave - 0.15, A.eave - 0.03, UPVC); box(E, -5.2, -0.3, -0.4, 0.0, A.eave - 0.15, A.eave - 0.03, UPVC); box(F, 2.9, 21.19, -5.14, -5.0, A.top[1] - 0.02, A.top[1] + 0.05, LEAD); }
  barge(m, F, [21.19, 0, A.eave], [21.19, ...A.top], [1, 0, 0], UPVC, 0.24); pane(m, F, 2.45, A.top, [0, A.eave], 0.95, 1.9, 1.35, STEEL);
  if (near) { gutter(m, F, 0, 21.19, 0.02, A.eave - 0.02, UPVC); for (const u of [4.2, 12.1]) m.pipe(F, u, face, 32.8, A.eave - 0.15, BLACK); m.pipe(F, 20.6, face, 32.8, A.eave - 0.15, UPVC); }
  // ---- the tall north range, its strip of bedroom windows over that roof
  const hi = 37.9, n = -5.14, upper = [light(6.2, 7.8, 36.85, 37.72, three), light(9.72, 10.3, 36.93, 37.55, two), light(10.97, 11.55, 36.93, 37.55, two), light(12.8, 14.45, 36.85, 37.72, three), light(18.85, 20.1, 36.85, 37.72, two)];
  m.wall(F, { u0: 2.9, u1: 21.2, o: n, y0: 36.1, top: [[2.9, hi - 0.05], [21.2, hi - 0.05]], look: WHITE, holes: upper }); sills(m, F, n, upper, WHITE);
  m.wall(E, { u0: -9.3, u1: n, o: -2.9, y0: FOOT, top: [[-9.3, 37.68], [n, 37.68]], look: WHITE, holes: [light(-7.9, -6.8, 36.3, 37.3, two), { u0: -7.5, u1: -6.65, y0: FLOOR - 0.1, y1: 35, style: 'door', leaf: 'half', paint: UPVC, sill: false, deep: 0.08 }] });
  m.wall(B, { u0: -10, u1: -2.9, o: 9.3, y0: FOOT, top: [[-10, hi - 0.05], [-2.9, hi - 0.05]], look: WHITE, holes: [light(-8.6, -7.5, 36.7, 37.6, two), light(-5.6, -4.5, 36.7, 37.6, two)] });
  box(F, 2.7, 4.0, -9.5, -4.92, 37.68, 37.78, UPVC); flatTop(m, F, [2.75, 4.0, -9.45, -4.97], 37.785, LEAD);
  const R = [-7.3, 39.65], RE = 6.2;
  tiles(m, F, { left: to(RE, 3.9), right: to(19.0, 21.46), top: R, foot: [-4.92, hi], kind: 'dark', seed: 7 });
  slope(m, F, [[17.5, ...R], [18.3, -8.0, 40.24], [19.02, ...R]], of('slate', KINDS.dark.far));
  tiles(m, B, { left: to(-17.4, -15.25), right: to(-RE, -3.9), top: [7.3, 39.65], foot: [9.5, hi], kind: 'dark', seed: 9 }); tiles(m, E, { left: to(-7.3, -9.5), right: to(-7.3, -4.92), top: [-RE, 39.65], foot: [-3.9, hi], kind: 'dark', seed: 11 });
  // ---- the west range across its end, grey slates gone gold along the ridge
  const C = 18.3, RY = 40.26, SL = { slate: [0x777a7c, 0x6e7173, 0x818382, 0x737372], growth: [0xa5793c, 0x946c38, 0xb08646, 0x8a7350], wide: 0.3, gauge: 0.22 }, run = Math.hypot(3.16, 2.4), share = (d) => d / run;
  slated(m, W, { left: (d) => 8 - 3.08 * share(d), right: (d) => 15 + 2.6 * share(d), top: [C, RY], foot: [21.46, 37.86], grown: lichen({ ridge: 0.45, all: 0.05, long: 11, seed: 3 }), ...SL, seed: 13 });
  { const g = lichen({ ridge: 1, all: 0.42, long: 11, seed: 5 }), L = Math.hypot(0.8, 0.61), M = Math.hypot(2.25, 1.75), eave = [-15.25, hi - 0.02]; // its other slope, narrowing between the two valleys
    slated(m, E, { left: (d) => -15 - 0.5 * (d / L), right: (d) => -8 + 0.7 * (d / L), top: [-C, RY], foot: [-17.5, 39.65], grown: g, ...SL, seed: 15 }); slated(m, E, { left: (d) => -15.5 + 2.06 * (d / M), right: (d) => -7.3 - 2.2 * (d / M), top: [-17.5, 39.65], foot: eave, grown: g, ...SL, seed: 17 }); }
  // the cream box of a dormer on it
  box(F, 16.15, 18.2, -13.0, -11.2, 38.3, 39.98, CREAM, { back: true }); box(F, 16.05, 18.3, -13.1, -11.1, 39.98, 40.08, of('concrete', 0xbdb196), { back: true }); flatTop(m, F, [16.05, 18.3, -13.1, -11.1], 40.085, of('concrete', 0xb8ab8e)); if (fine) m.window(E, -16.15 + 0.01, light(-12.75, -11.45, 38.95, 39.85, two));
  // ---- the south range
  const Q = [-15.5, 39.65], QE = 11.65;
  tiles(m, F, { left: to(QE, 9.7), right: to(17.5, 15.25), top: Q, foot: [-13.44, hi + 0.05], kind: 'dark', seed: 19 }); tiles(m, B, { left: to(-18.85, -21.46), right: to(-QE, -9.7), top: [15.5, 39.65], foot: [17.6, hi], kind: 'dark', seed: 21 }); slope(m, F, [[17.5, ...Q], [18.3, -15, RY], [18.9, ...Q]], of('slate', 0x777a7c));
  tiles(m, E, { left: to(-15.5, -17.6), right: to(-15.5, -13.44), top: [-QE, 39.65], foot: [-9.7, hi + 0.02], kind: 'dark', seed: 23 });
  const south = [light(-19.8, -18.2, 36.5, 37.5, two), light(-16.2, -14.6, 36.5, 37.5, two), light(-12.6, -11.4, 36.5, 37.5, two), light(-19.6, -18.0, 33.9, 35.1, two), light(-13.2, -11.6, 33.9, 35.1, two), { u0: -16.4, u1: -15.5, y0: FLOOR, y1: 35, style: 'door', leaf: 'half', paint: UPVC, sill: false, deep: 0.08 }];
  m.wall(B, { u0: -21.2, u1: -10, o: 17.4, y0: FOOT, top: [[-21.2, hi - 0.05], [-10, hi - 0.05]], look: WHITE, holes: south }); sills(m, B, 17.4, south.slice(0, 5), WHITE); m.wall(E, { u0: -17.4, u1: -9.3, o: -10, y0: FOOT, top: [[-17.4, hi - 0.05], [-9.3, hi - 0.05]], look: WHITE });
  // ---- its west face, under the eaves over the front door's roof
  const west = [light(7.85, 9.05, 36.42, 37.35, two), light(10.85, 12.05, 36.42, 37.35, two), light(13.8, 15.0, 36.42, 37.35, two)];
  m.wall(W, { u0: 5.14, u1: 17.4, o: 21.2, y0: FOOT, top: [[5.14, hi - 0.06], [17.4, hi - 0.06]], look: CREAM, holes: west }); sills(m, W, 21.2, west, WHITE);
  if (some) {
    for (const [f, a, c, o] of [[F, 3.9, 21.46, -4.92], [W, 4.92, 17.6, 21.46], [B, -21.46, -9.7, 17.6]]) box(f, a, c, o - 0.28, o - 0.02, hi - 0.17, hi - 0.05, UPVC);
    line(m, [RE, -7.3, 39.72], [17.5, -7.3, 39.72], 0.1, GOLD); line(m, [RE, -7.3, 39.71], [3.9, -4.92, hi + 0.05], 0.09, CAP); line(m, [RE, -7.3, 39.71], [3.9, -9.5, hi + 0.05], 0.09, CAP); line(m, [C, -8, RY + 0.04], [21.46, -4.92, hi + 0.05], 0.09, GOLD); line(m, [C, -8, RY + 0.06], [C, -15, RY + 0.06], 0.11, GOLD); line(m, [C, -15, RY + 0.05], [21.46, -17.6, hi + 0.04], 0.09, CAP);
    line(m, [QE, -15.5, 39.72], [17.5, -15.5, 39.72], 0.1, CAP); line(m, [QE, -15.5, 39.71], [9.7, -13.44, hi + 0.08], 0.09, CAP); line(m, [QE, -15.5, 39.71], [9.7, -17.6, hi + 0.05], 0.09, CAP);
  }
  if (near) { gutter(m, F, 3.9, 21.46, -4.9, hi - 0.03, UPVC); gutter(m, W, 4.92, 17.6, 21.48, hi - 0.05, UPVC); m.pipe(W, 9.4, 21.2, 36.3, hi - 0.15, UPVC); m.pipe(F, 5.3, n, 36.45, hi - 0.15, UPVC); }
  // ---- the white flat roof between the ranges, with its dome and vent; two glazed hatches on the slope behind it
  flatTop(m, F, [9.9, 15.35, -13.5, -9.35], hi - 0.03, of('concrete', 0xdfe2e2)); if (some) { box(F, 9.85, 10.05, -13.4, -9.4, hi - 0.15, hi + 0.06, of('concrete', 0xc9cdcd)); box(F, 11.55, 12.65, -12.2, -11.2, hi - 0.03, hi + 0.2, UPVC, { back: true }); if (fine) { box(F, 11.65, 12.55, -12.1, -11.3, hi + 0.2, hi + 0.23, gloss(0x6f9cc0), { back: true }); box(F, 13.85, 14.15, -11.55, -11.25, hi - 0.03, hi + 0.25, LEAD, { back: true }); } }
  for (const [a, c] of [[8.5, 11.2], [11.9, 14.7]]) { if (fine) { m.flat(B, [[-c, 8.2, 39.1], [-a, 8.2, 39.1], [-a, 9.25, 38.28], [-c, 9.25, 38.28]], [0, 0, 1], GLASSBOX); for (const u of [a, (a + c) / 2, c]) line(m, [u, -8.2, 39.12], [u, -9.25, 38.3], 0.035, STEEL); for (const [o, y] of [[-8.2, 39.12], [-9.25, 38.3]]) line(m, [a, o, y], [c, o, y], 0.035, STEEL); } }
  // ---- the low roofs east of it: corrugated sheets, and the clear ones of the garden room behind
  corrugated(m, F, { u0: 3.5, u1: 10, o0: -9.3, y0: 36.3, o1: -14.3, y1: 36.0 }, of('concrete', 0x7d7368), { pitch: 0.15, deep: 0.035, seed: 4 });
  for (let i = 0; i < 6; i++) corrugated(m, F, { u0: 3.4 + i * 1.1, u1: 3.4 + i * 1.1 + 1.1, o0: -14.2, y0: 35.62, o1: -20.1, y1: 35.0 }, gloss([0xc3c6c2, 0xb2b7b4, 0xced1cd][i % 3]), { pitch: 0.18, deep: 0.03, seed: 6 + i, vary: 0.08 });
  m.wall(E, { u0: -19.9, u1: -9.3, o: -3.6, y0: FOOT, top: [[-19.9, 34.95], [-14.3, 35.5], [-14.25, 35.95], [-9.3, 36.2]], look: WHITE }); m.wall(F, { u0: 3.6, u1: 10, o: -14.25, y0: 35.4, top: [[3.6, 36.0], [10, 36.0]], look: GREY }); m.wall(B, { u0: -10, u1: -3.6, o: 19.9, y0: FOOT, top: [[-10, 33.5], [-3.6, 33.5]], look: WHITE }); m.wall(W, { u0: 17.4, u1: 19.9, o: 10, y0: FOOT, top: [[17.4, 33.5], [19.9, 33.5]], look: WHITE });
  if (some) { glazing(m, B, 19.9, { u0: -10, u1: -3.6, y0: 33.5, top: [[-10, 35.0], [-3.6, 35.0]], at: [-8.4, -6.8, -5.2], rails: [34.5], look: UPVC }); glazing(m, W, 10, { u0: 17.4, u1: 19.9, y0: 33.5, top: [[17.4, 35.25], [19.9, 35.0]], at: [18.65], rails: [], look: UPVC }); for (let i = 0; i < 7; i++) line(m, [3.4 + i * 1.1, -14.3, 35.68], [3.4 + i * 1.1, -20.1, 35.06], 0.03, UPVC); }
  // ---- the east wing, towards the pool
  const G = { ridge: [-16.59, 36.72], n: [-11.11, 34.4], s: [-19.3, 35.0], a: -8.96, c: 3.54 }, gn = [light(-7.9, -7.1, 33.5, 34.2, two), light(-4.9, -3.9, 33.4, 34.2, two), light(-1.25, -0.3, 33.35, 34.2, { split: [0.5], grid: [2, 3] }), { u0: 1.0, u1: 1.85, y0: 32.9, y1: 34.3, style: 'door', leaf: 'half', paint: UPVC, sill: false, deep: 0.08 }];
  m.wall(F, { u0: -8.8, u1: 3.5, o: -11.4, y0: FOOT, top: [[-8.8, 34.42], [3.5, 34.42]], look: CREAM, holes: gn }); sills(m, F, -11.4, gn.slice(0, 3), WHITE); const pool = [light(-15.2, -14.0, 34.0, 35.1, two)]; m.wall(E, { u0: -19.05, u1: -11.4, o: 8.8, y0: FOOT, top: [[-19.05, 35.05], [-16.59, 36.66], [-11.4, 34.45]], look: CREAM, holes: pool }); sills(m, E, 8.8, pool, WHITE);
  m.wall(B, { u0: -3.5, u1: 8.8, o: 19.05, y0: FOOT, top: [[-3.5, 35.05], [8.8, 35.05]], look: CREAM, holes: [light(-1.5, -0.2, 33.7, 34.75, two), light(3.0, 4.3, 33.7, 34.75, two)] }); m.wall(W, { u0: 11.4, u1: 19.05, o: 3.5, y0: 34, top: [[11.4, 34.45], [16.59, 36.66], [19.05, 35.05]], look: CREAM });
  tiles(m, F, { left: () => G.a, right: () => G.c, top: G.ridge, foot: G.n, kind: 'warm', seed: 31 }); tiles(m, B, { left: () => -G.c, right: () => -G.a, top: [-G.ridge[0], G.ridge[1]], foot: [-G.s[0], G.s[1]], kind: 'warm', seed: 33 });
  for (const [u, s] of [[G.a, -1], [G.c, 1]]) { barge(m, F, [u, ...G.n], [u, ...G.ridge], [s, 0, 0], UPVC, 0.17); barge(m, F, [u, ...G.s], [u, ...G.ridge], [s, 0, 0], UPVC, 0.17); } if (some) { line(m, [G.a, -16.59, 36.78], [G.c, -16.59, 36.78], 0.11, GOLD); box(F, G.a, G.c, -11.4, -11.13, G.n[1] - 0.14, G.n[1] - 0.02, UPVC); }
  for (const [u, o, w, h] of [[-5.5, -12.1, 0.8, 1.0], [-3.0, -12.05, 0.8, 1.0], [-0.45, -14.3, 0.6, 0.8], [2.0, -12.25, 0.8, 1.0]]) pane(m, F, u, G.ridge, G.n, w, ((-16.59 - o) / -5.48) * 5.95 - h / 2, h, STEEL); if (fine) { line(m, [-0.72, -14.66, 35.8], [-0.72, -14.66, 36.25], 0.09, UPVC); line(m, [-0.72, -14.66, 36.25], [-0.72, -14.66, 36.32], 0.15, UPVC); } if (near) gutter(m, F, G.a, G.c, -11.09, G.n[1] - 0.02, UPVC);

  entrance(m, { some, fine, near, box, FOOT, FLOOR });
  // ---- stacks
  m.chimney(F, { u: 18.3, o: -6.0, y0: 38.3, y1: 39.95, l: 0.7, w: 0.55, look: of('render', 0x7f6d58), pots: 1, pot: 'roll', clay: of('pantile', 0x9c5a3c), drip: false }); m.chimney(F, { u: 18.2, o: -17.05, y0: 37.8, y1: 39.8, l: 0.75, w: 0.55, look: of('render', 0x6c6966), pots: 1, pot: 'short', drip: false }); if (some) { line(m, [12.05, -8.5, 38.5], [12.05, -8.5, 40.15], 0.1, BLACK); line(m, [12.05, -8.5, 40.15], [12.05, -8.5, 40.3], 0.16, BLACK); }
  if (fine) { const a = [18.55, -6, 40], t = 41.9; line(m, a, [18.55, -6, t], 0.02, STEEL); line(m, [18.0, -6.5, t], [19.1, -5.5, t], 0.012, STEEL); for (let i = 0; i < 6; i++) { const k = i / 5, u = 18.0 + 1.1 * k, o = -6.5 + k; line(m, [u - 0.16, o + 0.17, t], [u + 0.16, o - 0.17, t], 0.007, STEEL); } }
  lawn(m, { some, fine, near, box });
}

// The front door's low range on the west side: a wide tiled roof, two bays of tall lights, the dark door between them at the top of tiled steps.
function entrance(m, { some, fine, near, box, FOOT, FLOOR }) {
  const TOP = [21.46, 36.18], EAVE = [25.2, 35.1], fall = (36.18 - 35.1) / 3.74, n = 4.93, s = 17.2, w = 24.35, bay = 24.72, head = 34.95, y = (u) => 36.18 - (u - 21.46) * fall - 0.05;
  const door = { u0: 10.72, u1: 11.56, y0: FLOOR, y1: head, style: 'door', leaf: 'twin', paint: TEAL, sill: false, deep: 0.12, step: false }, notice = light(12.5, 12.9, 34.15, 34.9, { split: [] }); // W's u is -o
  m.wall(W, { u0: n, u1: s, o: w, y0: FOOT, top: [[n, y(w)], [s, y(w)]], look: CREAM, holes: [{ ...door, u0: 10.4, u1: 11.85, style: null, deep: 0.14, sill: false }, notice] });
  if (fine) { m.door(W, w - 0.1, { ...door, kind: 'twin', look: TEAL, frame: TEAL, plain: false, u0: 10.66, u1: 11.6 }); for (const [a, c] of [[10.4, 10.66], [11.6, 11.85]]) glazing(m, W, w - 0.08, { u0: a, u1: c, y0: 33.6, top: [[a, head], [c, head]], look: TEAL, w: 0.05 }); for (const [a, c] of [[10.4, 10.66], [11.6, 11.85]]) box(W, a, c, w - 0.12, w - 0.07, FLOOR, 33.6, TEAL); box(W, 11.02, 11.24, w - 0.045, w - 0.03, 33.72, 33.8, gloss(0xc9b070)); } else m.flat(W, [[10.4, w - 0.1, FLOOR], [11.85, w - 0.1, FLOOR], [11.85, w - 0.1, head], [10.4, w - 0.1, head]], [0, 1, 0], TEAL);
  // the bays: white posts, a low white sill, the glass between
  for (const [a, c, posts] of [[13.95, 16.6, [14.65, 15.25, 15.85]], [5.25, 8.5, [5.85, 6.5, 7.15, 7.8]]]) { m.wall(W, { u0: a, u1: c, o: bay, y0: FOOT, top: [[a, 33.0], [c, 33.0]], look: UPVC }); if (some) glazing(m, W, bay, { u0: a, u1: c, y0: 33.0, top: [[a, head], [c, head]], at: fine ? posts : [], look: UPVC, w: 0.12, seed: a * 9 }); else m.flat(W, [[a, bay, 33], [c, bay, 33], [c, bay, head], [a, bay, head]], [0, 1, 0], of('render', 0x55606a)); for (const [u, way] of [[a, -1], [c, 1]]) m.flat(W, [[u, w, FOOT], [u, bay, FOOT], [u, bay, head], [u, w, head]], [way, 0, 0], UPVC); if (some) box(W, a - 0.05, c + 0.05, w, bay + 0.05, head, 35.06, UPVC); }
  for (const [f, a, b2, o] of [[F, 21.2, w, -n], [B, -w, -21.2, s]]) { const g = (u) => y(Math.abs(u)); m.wall(f, { u0: a, u1: b2, o, y0: FOOT, top: [[a, g(a)], [b2, g(b2)]], look: WHITE }); }
  tiles(m, W, { left: () => n, right: () => s, top: TOP, foot: EAVE, seed: 41 }); barge(m, F, [21.46, -n, 36.18], [25.2, -n, 35.1], [0, 1, 0], UPVC, 0.24); barge(m, F, [21.46, -s, 36.18], [25.2, -s, 35.1], [0, -1, 0], UPVC, 0.24);
  if (some) { box(W, n, s, w, 25.18, 34.97, 35.05, UPVC); box(W, n, s, 21.2, 21.5, 36.16, 36.24, LEAD); } if (near) { gutter(m, W, n, s, 25.22, 35.08, UPVC); m.pipe(W, 13.55, w, 32.8, 34.95, UPVC); } pane(m, W, 8.57, TOP, EAVE, 0.6, 0.4, 0.8); pane(m, W, 11.0, TOP, EAVE, 0.6, 0.4, 0.8);
  // stone: the pier by the steps with plants on it, the one at the corner and the lower wall past it
  const stone = (a, c, p, q, top, seed) => { for (const [f, l, r, o] of [[W, a, c, q], [F, p, q, -a], [B, -q, -p, c], [E, -c, -a, -p]]) if (near) granite(m, f, { u0: l, u1: r, o, y0: FOOT + 0.6, top: [[l, top], [r, top]] }, 'coursed', { tones: STONES, seed: seed + l, high: [0.1, 0.22], long: [0.14, 0.4] }); else m.wall(f, { u0: l, u1: r, o, y0: FOOT, top: [[l, top], [r, top]], look: RUBBLE }); flatTop(m, F, [p, q, -c, -a], top, RUBBLE); };
  if (some) { stone(12.3, 12.9, w, 25.9, 33.65, 1); stone(16.62, 17.15, w, 25.0, 34.95, 3); stone(17.15, 18.1, 24.5, 25.0, 34.35, 5); }
  for (let i = 0; i < 3; i++) { const a = 25.2 + i * 0.32, t = FLOOR - 0.02 - i * 0.1; if (some) { box(W, 10.15, 12.3, w, a + 0.3, FOOT + 0.5, t - 0.035, of('concrete', 0x9a6a50)); box(W, 10.13, 12.3, w, a + 0.32, t - 0.035, t, of('concrete', 0x8f5138)); } }
  if (fine) { box(W, 9.4, 9.95, w, w + 0.025, 34.16, 34.48, of('slate', 0x33373c)); lettering(m, W, 'carnwethers', { mid: 9.675, o: w + 0.028, y: 34.345, high: 0.062, look: of('render', 0xe6e6e1) }); lettering(m, W, 'carnwethers house', { mid: 9.675, o: w + 0.028, y: 34.225, high: 0.062, look: of('render', 0xe6e6e1) }); const [x, , z] = W.at(10.24, w + 0.06, 0); m.mesh.lathe({ x, z, sides: near ? 12 : 7, rings: [[0.001, 34.2], [0.06, 34.22], [0.085, 34.3], [0.06, 34.38], [0.001, 34.4]], ...BLACK }); box(W, 12.05, 12.28, w, w + 0.02, 34.4, 34.75, gloss(0xe9ead8)); }
}

// What stands on the lawn side: the paved patio and deck with their tables, the clipped hedge, sunbeds, the cabbage palm, and beds under the west windows.
const BARK = of('concrete', 0x8a7c6a), Y = 32.65;
function lawn(m, { some, fine, near, box }) {
  box(F, 10.9, 15.1, -0.35, 2.05, 32.3, 32.93, PAVING); if (some) box(F, 10.85, 15.15, 2.0, 2.16, 32.3, 32.95, WHITE); box(F, 11.75, 13.2, 2.1, 5.25, 32.3, 32.72, PAVING);
  const deck = of('boards', 0x8a6a4c); box(F, 0.9, 3.6, -0.35, 2.6, 32.3, 32.86, deck); if (near) for (let i = 1; i < 18; i++) box(F, 0.9 + i * 0.15 - 0.006, 0.9 + i * 0.15 + 0.006, -0.35, 2.6, 32.86, 32.863, of('boards', 0x3e2d20));
  clippedHedge(m.mesh, [[-1.45, 3.55], [7.9, 3.55]].map(([u, o]) => { const [x, , z] = F.at(u, o + 0.3, 0); return [x, z, Y]; }), { high: 2.0, wide: 2.1, tint: [0x648a34, 0x527731, 0x789c42, 0x436426] }, m.level);
  // the palm by the corner of the patio
  { const S = near ? 10 : fine ? 6 : 4, p = [[9.95, 0.9, 32.4], [9.9, 0.75, 35.5], [9.85, 0.6, 37.6]]; for (let i = 1; i < 3; i++) line(m, p[i - 1], p[i], 0.17 - i * 0.015, BARK, S); const heads = [[9.3, 0.9, 38.3, 1.5], [10.4, 0.4, 38.5, 1.5], [9.8, 1.2, 38.9, 1.5], [9.9, -0.1, 38.4, 1.4]]; for (const [u, o, y, s] of heads) { if (some) line(m, p[2], [u, o, y - 0.15], 0.09, BARK); if (!fine) { const [x, , z] = F.at(u, o, 0); m.mesh.lathe({ x, z, sides: 5, rings: [[0.001, y - s * 0.6], [s * 0.6, y - s * 0.15], [s * 0.45, y + s * 0.38], [0.001, y + s * 0.55]], ...of('render', 0x7f8446) }); } } if (fine) plant(m.mesh, heads.flatMap(([u, o, y, s], i) => { const [x, , z] = F.at(u, o, 0); return [['crown', x, z, y, s * 1.3, i * 1.7, 0], ['tanplume', x, z, y + 0.2, s * 0.5, i, 0]]; }), m.level, true); }
  table(m, [2.7, 1.35, 32.87], 0, 1.0, 1.0, PLASTIC, []); table(m, [14.0, 0.75, 32.93], 0, 1.7, 0.75, PLASTIC, []); if (fine) for (const o of [0.1, 1.4]) box(F, 13.15, 14.85, o - 0.15, o + 0.15, 33.33, 33.37, PLASTIC); table(m, [-6.4, 9.7, 32.62], 0.15, 2.0, 1.1, TEAKWOOD, sides(2.0, 1.1, 2, true));
  for (const [u, o, t] of [[8.75, 3.7, 0.35], [9.95, 3.35, 0.35]]) sunbed(m, [u, o, 32.63], t);
  // the clothes airer behind, four arms and its lines
  if (some) { const c = [13.25, -25.9], t = 34.5, arm = [[1, 1], [1, -1], [-1, -1], [-1, 1]]; line(m, [...c, 32.6], [...c, t], 0.025, STEEL); arm.forEach(([a, b], i) => { const e = (k) => [c[0] + a * k, c[1] + b * k, t - 0.25 + 0.25 * k]; line(m, [...c, t - 0.45], e(1.15), 0.015, STEEL); const [p, q] = arm[(i + 1) % 4]; if (fine) for (const k of [0.45, 0.68, 0.91, 1.14]) line(m, e(k), [c[0] + p * k, c[1] + q * k, t - 0.25 + 0.25 * k], 0.005, UPVC); }); }
  if (some) { const [x, , z] = F.at(34.0, -10.7, 0); m.mesh.lathe({ x, z, sides: near ? 12 : 6, rings: [[0.065, 32.4], [0.06, 33.55], [0.045, 33.57], [0.001, 33.57]], ...of('boards', 0xb7a78a) }); } // the round post by the path in
  if (OWN.gardens.carnwethers) plant(m.mesh, fine ? OWN.gardens.carnwethers : OWN.gardens.carnwethers.filter(([k, , , , s]) => s > 1.3 && !/picnic|dining|lounger|bench|teak/.test(k)), m.level, true);
}

// A dark green folding sunbed with its back up, foot towards +o.
function sunbed(m, [u, o, y], turn, look = gloss(0x1f4a44, 'black'), frame = look) {
  if (m.level <= 1) return; const c = Math.cos(turn), s = Math.sin(turn), P = (a, b, h) => F.at(u + a * c + b * s, o - a * s + b * c, y + h), lie = [[1.05, 0.34], [0.3, 0.34], [-0.25, 0.3], [-0.8, 0.85]];
  for (let i = 1; i < 4; i++) { const [b, h] = lie[i - 1], [d, k] = lie[i], q = [P(-0.3, b, h), P(0.3, b, h), P(0.3, d, k), P(-0.3, d, k)]; m.mesh.poly(q, look); m.mesh.poly([...q].reverse(), look); for (const a of [-0.31, 0.31]) m.mesh.bar(P(a, b, h), P(a, d, k), 0.018, frame, 5); }
  for (const a of [-0.3, 0.3]) for (const b of [0.9, -0.2]) m.mesh.bar(P(a, b, 0.33), P(a, b + 0.1, -0.03), 0.016, frame, 5);
}

// The pool house: one wide slope of grey sheets facing the pool, three big roof windows, and behind it a long lean-to of clear and white ones; the pool before it, its paving, seats and the palms beside.
const DECK = 33.35;
function poolhouse(mesh, level, b, Maker) {
  const { m, some, fine, near, box } = start(Maker, mesh, level), FOOT = 32.0, a = -28.5, c = -19.7, top = [-19.2, 35.7], foot = [-13.0, 34.1], SHEET = of('concrete', 0x8b8e90), CLAD = of('boards', 0x9a9b98);
  corrugated(m, F, { u0: a, u1: c, o0: top[0], y0: top[1], o1: foot[0], y1: foot[1] }, SHEET, { pitch: 0.18, deep: 0.04, seed: 8, vary: 0.1 }); for (const u of [-27.2, -24.5, -22.1]) pane(m, F, u, top, foot, 1.15, 2.5, 1.4, UPVC);
  m.wall(F, { u0: a + 0.15, u1: c - 0.15, o: -13.25, y0: FOOT, top: [[a + 0.15, 34.1], [c - 0.15, 34.1]], look: CLAD, holes: [light(-27.4, -25.6, 33.35, 34, three), light(-23.6, -21.8, 33.35, 34, three)] }); m.wall(W, { u0: 13.25, u1: 19.4, o: c - 0.15, y0: FOOT, top: [[13.25, 34.1], [19.2, 35.64], [19.4, 35.6]], look: CLAD, holes: [{ u0: 14.0, u1: 15.6, y0: DECK, y1: 34.25, style: null, deep: 0.12, sill: false }, { u0: 16.6, u1: 17.5, y0: DECK, y1: 34.9, style: 'door', leaf: 'boards', straps: false, paint: gloss(0x7c8487), sill: false, deep: 0.06, step: false }] }); m.flat(W, [[14, c - 0.27, DECK], [15.6, c - 0.27, DECK], [15.6, c - 0.27, 34.25], [14, c - 0.27, 34.25]], [0, 1, 0], of('render', 0x2b2c2c));
  m.wall(E, { u0: -19.4, u1: -13.25, o: -a - 0.15, y0: FOOT, top: [[-19.4, 35.6], [-19.2, 35.64], [-13.25, 34.1]], look: CLAD }); for (const [u, s] of [[a, -1], [c, 1]]) barge(m, F, [u, ...foot], [u, ...top], [s, 0, 0], STEEL, 0.16);
  const sheets = [0xaeb2b0, 0x9a9e9d, 0xe3e5e2, 0xb5b9b7, 0x8f9393, 0xe6e7e4, 0xa9adab], N = fine ? 15 : some ? 8 : 1, k = 17.5 / N; for (let i = 0; i < N; i++) corrugated(m, F, { u0: -28.7 + i * k, u1: -28.7 + (i + 1) * k, o0: -19.3, y0: 35.3, o1: -22.6, y1: 34.4 }, gloss(N > 1 ? sheets[i % 7] : 0xb9bcba), { pitch: 0.18, deep: 0.03, seed: 20 + i, vary: 0.06 });
  m.wall(B, { u0: 11.3, u1: 28.6, o: 22.4, y0: FOOT, top: [[11.3, 34.4], [28.6, 34.4]], look: CLAD }); m.wall(F, { u0: c, u1: -11.3, o: -19.4, y0: FOOT, top: [[c, 35.2], [-11.3, 35.2]], look: CLAD }); m.wall(W, { u0: 19.4, u1: 22.4, o: -11.3, y0: FOOT, top: [[19.4, 35.2], [22.4, 34.4]], look: CLAD }); m.wall(E, { u0: -22.4, u1: -19.4, o: 28.55, y0: FOOT, top: [[-22.4, 34.4], [-19.4, 35.2]], look: CLAD }); if (some) { box(B, 11.2, 28.7, 22.45, 22.66, 34.27, 34.38, UPVC); box(F, c, -11.2, -19.42, -19.28, 35.2, 35.32, UPVC); }
  // the pool
  const [p0, p1, q0, q1] = [-16.8, -12.2, -14.5, -4.5], WATER = gloss(0x25afcf), LINER = of('render', 0x9fd6df), COPE = of('concrete', 0xe6e4dd), STONE = of('concrete', 0xc4b6a8);
  flatTop(m, F, [p0, p1, q0, q1], DECK - 0.16, WATER); for (const [f, l, r, o] of [[B, -p1, -p0, -q0], [F, p0, p1, q1]]) m.flat(f, [[l, o, DECK - 0.2], [r, o, DECK - 0.2], [r, o, DECK], [l, o, DECK]], [0, -1, 0], LINER); for (const [u, s] of [[p0, 1], [p1, -1]]) m.flat(F, [[u, q0, DECK - 0.2], [u, q1, DECK - 0.2], [u, q1, DECK], [u, q0, DECK]], [s, 0, 0], LINER);
  const around = (g, y, look, r) => { for (const [x0, x1, z0, z1] of [[p0 - g, p1 + g, q0 - g, q0 - r], [p0 - g, p1 + g, q1 + r, q1 + g], [p0 - g, p0 - r, q0 - r, q1 + r], [p1 + r, p1 + g, q0 - r, q1 + r]]) flatTop(m, F, [x0, x1, z0, z1], y, look); }; around(0.3, DECK + 0.015, COPE, 0);
  const slabs = (x0, x1, z0, z1, seed) => { const u = near ? 0.9 : fine ? 1.8 : 99, nx = Math.max(1, Math.round((x1 - x0) / u)), nz = Math.max(1, Math.round((z1 - z0) / (u * 0.7))); flatTop(m, F, [x0, x1, z0, z1], DECK - (near ? 0.012 : 0), of('concrete', near ? 0x8d8378 : 0xb9aca0)); if (near) for (let i = 0; i < nx; i++) for (let j = 0; j < nz; j++) { const t = 0.88 + 0.2 * Math.abs(Math.sin((i * 12.9 + j * 78.2 + seed) * 43.7)), w = (x1 - x0) / nx, d = (z1 - z0) / nz; flatTop(m, F, [x0 + i * w + 0.008, x0 + (i + 1) * w - 0.008, z0 + j * d + 0.008, z0 + (j + 1) * d - 0.008], DECK, { ...STONE, color: STONE.color.map((v) => v * t) }); } };
  slabs(-20.0, p0 - 0.3, -18.9, -3.4, 1); slabs(p1 + 0.3, -10.9, -18.9, -3.4, 2); slabs(p0 - 0.3, p1 + 0.3, -18.9, q0 - 0.3, 3); slabs(p0 - 0.3, p1 + 0.3, q1 + 0.3, -3.4, 4);
  box(F, -20.05, -10.8, -19.0, -18.9, 32.4, DECK - 0.01, of('coursed', 0x9a8d7c), { back: true }); box(F, -20.05, -19.95, -18.9, -3.4, 32.4, DECK - 0.01, of('coursed', 0x9a8d7c), { back: true }); box(F, -11.05, -10.8, -18.9, -3.4, 32.0, DECK + 0.25, of('coursed', 0x9a8d7c), { back: true }); box(F, -20.0, -10.8, -3.45, -3.2, 32.0, DECK + 0.1, of('coursed', 0x9a8d7c), { back: true }); for (const [u, o] of [[-18.5, -9.5], [-18.45, -8.15], [-18.3, -5.8]]) sunbed(m, [u, o, DECK], -Math.PI / 2 - 0.06, PLASTIC); if (some) { box(F, p0 - 0.15, p1 + 0.15, -15.15, -14.65, DECK, DECK + 0.38, of('render', 0xd8ccba), { back: true }); if (fine) { for (const u of [p0 + 0.25, p0 + 0.75]) line(m, [u, q1 + 0.45, DECK], [u, q1 + 0.35, DECK + 0.75], 0.022, STEEL); } box(F, -19.5, -19.1, -17.2, -12.4, DECK, DECK + 0.4, of('coursed', 0xa29585), { back: true }); }
  palms(m, fine, near); table(m, [-14.8, -16.7, DECK], 0, 2.1, 1.0, PLASTIC, sides(2.1, 1.0, 3, true), TEAKWOOD); const G = OWN.gardens.carnpool; if (G && some) plant(m.mesh, fine ? G : G.filter(([k, , , , s]) => s > 1.3 && !/dining/.test(k)), m.level, true);
}

// The thicket of old cabbage palms beside the pool, more plume than leaf in June: [u, o, how high its heads stand, how wide]
const THICKET = [[-22.6, -9.2, 39.2, 1.9], [-24.4, -11.0, 39.9, 2.1], [-26.3, -12.3, 39.4, 2.1], [-28.4, -11.2, 38.6, 2.0], [-25.2, -8.4, 39.6, 2.2], [-27.4, -8.6, 39.0, 2.0], [-23.4, -6.6, 38.3, 1.8], [-29.8, -13.6, 38.4, 2.1], [-31.9, -15.6, 37.9, 2.0], [-30.4, -9.6, 37.6, 1.8], [-26.2, -6.0, 37.8, 1.8]];
const BUFF = [0xc3b184, 0xb19c6c, 0xcfc096, 0x9f8a5e, 0xd6c9a4].map((h) => of('concrete', h)), rnd = (n) => { const v = Math.sin(n * 91.7) * 43758.5453; return v - Math.floor(v); };
// Their flowers: loose plumes of thin sprigs standing out of a head, each plume an arching stalk with the sprigs all round it.
function spray(m, [x, y, z], r, plumes, sprigs, seed) {
  for (let p = 0; p < plumes; p++) { const a = seed + p * 6.2832 / plumes + rnd(seed + p), c = Math.cos(a), s = Math.sin(a), L = r * (1.15 + 0.3 * rnd(seed + p * 3)), at = (t) => [x + c * L * t, y + L * (0.75 * t - 0.45 * t * t) + 0.1, z + s * L * t];
    for (let i = 0; i < sprigs; i++) { const t = 0.3 + 0.7 * rnd(seed * 1.3 + i * 2.1 + p), q = at(t), b = i * 2.4, k = r * (0.34 - 0.12 * t) * (0.6 + 0.6 * rnd(i + seed)), d = [Math.cos(b) * 0.8 + c * 0.4, 0.75 * Math.sin(b * 1.7) + 0.1, Math.sin(b) * 0.8 + s * 0.4], w = sprigs > 40 ? 0.035 : 0.055; m.mesh.blade([[q[0] - s * w, q[1], q[2] + c * w], [q[0] + s * w, q[1], q[2] - c * w], [q[0] + d[0] * k, q[1] + d[1] * k, q[2] + d[2] * k]], [d[0] * 0.5, 0.8, d[2] * 0.5], BUFF[(i + p) % 5], [0.75, 0.75, 1]); } }
}
function palms(m, fine, near) {
  const rows = []; THICKET.forEach(([u, o, y, s], i) => { const a = i * 2.4; m.mesh.bar(F.at(u + 0.5 * Math.cos(a), o + 0.5 * Math.sin(a), 32.4), F.at(u, o, y - s * 0.3), m.level > 0.5 ? 0.16 : 0.2, BARK, near ? 8 : m.level > 0.5 ? 4 : 3);
    const heads = [[0, 0, 0.35], [0.75, 0.2, 0], [-0.6, 0.6, -0.1], [-0.3, -0.75, -0.05]].map(([p, q, h]) => [u + p * s * 0.55, o + q * s * 0.55, y + h * s * 0.6, s * 0.62]);
    if (fine) for (const [k, d] of [[1, 1.5], [2, 2.9], [3, 4.1]]) { const t = i * 1.9 + k * 2.2, [x, , z] = F.at(u + Math.cos(t) * 0.9, o + Math.sin(t) * 0.9, 0); rows.push(['crown', x, z, y - d, 1.75, t, 0]); if (k < 3) spray(m, F.at(u + Math.cos(t) * 0.9, o + Math.sin(t) * 0.9, y - d + 0.1), 1.1, 3, near ? 40 : 24, t); } // lower heads, younger stems
    for (const [p, q, h, r] of heads) { const [x, , z] = F.at(p, q, 0); if (fine) { rows.push(['crown', x, z, h, r * 1.45, i + p, 0]); spray(m, F.at(p, q, h + r * 0.15), r, near ? 4 : 3, near ? 60 : 30, i * 7 + p); } }
    if (!fine) { const [x, , z] = F.at(u, o, 0); m.mesh.lathe({ x, z, sides: 6, rings: [[0.001, y - s * 0.7], [s * 0.9, y - s * 0.2], [s * 0.7, y + s * 0.4], [0.001, y + s * 0.65]], ...of('render', 0x8e8658) }); } });
  plant(m.mesh, rows, m.level, true);
}

// The long shed by the front door: clear ribbed sheets one way, brown and white ones the other, rubble and a run of windows below.
function shed(mesh, level, b, Maker) {
  const { m, some, fine, near, box } = start(Maker, mesh, level), FOOT = 31.9, a = 23.18, c = 29.97, RO = -0.62, RY = 35.44, S = [-4.34, 34.6], N = [3.6, 34.6], inS = -4.05, WOOD = gloss(0x8f958f), TAN = of('concrete', 0x8d8174);
  const n = fine ? 9 : 3, k = (c - a) / n; for (let i = 0; i < n; i++) { corrugated(m, F, { u0: a + i * k, u1: a + (i + 1) * k, o0: RO, y0: RY, o1: N[0], y1: N[1] }, i % 2 ? gloss(0xdcdedb) : TAN, { pitch: 0.16, deep: 0.035, seed: 30 + i, vary: 0.05 }); } corrugated(m, F, { u0: a, u1: c, o0: RO, y0: RY, o1: S[0], y1: S[1] }, of('concrete', 0xb9ae98), { pitch: 0.2, deep: 0.04, seed: 50, vary: 0.12 });
  const wall = (f, w, seed) => (near ? granite(m, f, w, 'coursed', { tones: STONES, seed, high: [0.1, 0.24], long: [0.16, 0.45] }) : m.wall(f, { ...w, look: RUBBLE })), yo = (o) => (o > RO ? RY - ((o - RO) * (RY - N[1])) / (N[0] - RO) : RY - ((RO - o) * (RY - S[1])) / (RO - S[0])) - 0.06, u0 = a + 0.2, u1 = c - 0.2, no = 3.4;
  const g0 = 24.2, g1 = 27.55; wall(B, { u0: -g0, u1: -u0, o: -inS, y0: FOOT, top: [[-g0, yo(inS)], [-u0, yo(inS)]] }, 61); wall(B, { u0: -g1, u1: -g0, o: -inS, y0: FOOT, top: [[-g1, 33.35], [-g0, 33.35]] }, 63); wall(B, { u0: -u1, u1: -g1, o: -inS, y0: FOOT, top: [[-u1, yo(inS)], [-g1, yo(inS)]] }, 65);
  if (some) glazing(m, B, -inS - 0.06, { u0: -g1, u1: -g0, y0: 33.35, top: [[-g1, yo(inS)], [-g0, yo(inS)]], at: fine ? [-27.15, -26.45, -25.7, -25.0] : [], look: WOOD, w: 0.09 }); else m.flat(B, [[-g1, -inS, 33.35], [-g0, -inS, 33.35], [-g0, -inS, 34.5], [-g1, -inS, 34.5]], [0, 1, 0], of('render', 0x59605f));
  wall(W, { u0: -no, u1: -inS, o: u1, y0: FOOT, top: [[-no, yo(no)], [-RO, RY - 0.06], [-inS, yo(inS)]] }, 67); m.wall(E, { u0: inS, u1: no, o: -u0, y0: FOOT, top: [[inS, yo(inS)], [RO, RY - 0.06], [no, yo(no)]], look: RUBBLE, holes: [{ u0: -2.4, u1: -1.5, y0: 32.7, y1: 34.65, style: 'door', leaf: 'boards', paint: WOOD, sill: false, deep: 0.08, step: false }] }); m.wall(F, { u0, u1, o: no, y0: FOOT, top: [[u0, yo(no)], [u1, yo(no)]], look: RUBBLE, holes: [light(25.3, 27.9, 33.5, 34.4, three)] });
  if (some) { box(F, 21.19, a + 0.1, -0.78, -0.64, 35.2, 35.36, UPVC); line(m, [a, RO, RY + 0.03], [c, RO, RY + 0.03], 0.07, of('concrete', 0x9b9488)); } if (near) gutter(m, B, -c, -a, 4.36, 34.58, BLACK);
  table(m, [32.0, -2.2, 32.7], 1.2, 1.5, 0.9, PLASTIC, sides(1.5, 0.9, 2, true)); table(m, [32.3, 1.4, 32.7], 0.4, 0.9, 0.9, PLASTIC, sides(0.9, 0.9, 1, true));
  if (OWN.gardens.carnshed && some) plant(m.mesh, fine ? OWN.gardens.carnshed : OWN.gardens.carnshed.filter((r) => r[4] > 1.3 && r[0] !== 'dining'), m.level, true);
}

export const CARNWETHERS = { 390420341: house, 390420342: poolhouse, 390420343: shed };
