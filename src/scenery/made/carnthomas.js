// The houses below Carn Thomas, Hugh Town, south of Mincarlo (mincarlo.js), and the sea wall and railed path before them all: the yellow bungalow (OpenStreetMap 232829214), the grey house behind it with
// its low stone wing (232829215), the steep gable with a boxed dormer (992434337), the white flat-roofed shop (232829213), and the stone store under a flat cap (992434339).
// P200 and P201 (2011) and P597 (2015) see them along the harbour, P1405, P124, P128 and P131 off the water; cameras and houses solved together with the survey's roofs, within about 2 pixels.
// The sea wall's line and height are the survey's, its stones and railings P1405's and P200's. Not seen, so judged: every back and the sides turned from the beach, the ground floor of the grey house
// where hedges stand before it, what the shop's blue board says (left bare). Left out: parked cars, the boats' ropes over the wall.
// u runs along each front from left to right as seen from outside, o out from it; heights are above mean sea level.
import { gutter } from '../kit.js';
import { plant } from '../garden.js';
import { Frame, lin } from '../parts.js';
import { stoneWall } from '../seawall.js';
import { granite } from '../recipes.js';
import OWN from './own.gen.js';
import { DARK, UPVC } from './mincarlo.js';
import { bargeBoard as barge, flatSlope as slope } from '../kit/roofs.js';
import { casement as light, sillsAt as sills } from '../kit/windows.js';
import { gloss, of } from '../kit/basics.js';

const start = (Maker, mesh, level, f) => { const m = new Maker(mesh, level); return { m, some: m.level > 0.5, fine: m.level > 1, near: m.level > 2, box: (a, c, p, q, y, z, look, more) => m.box(f, a, c, p, q, y, z, look, { under: true, ...more }) }; };
const YELLOW = of('render', 0xf0eab2), SOFFIT = of('render', 0xe9e7dc), CEMENT = of('concrete', 0xb1aa9c), LEAD = of('concrete', 0x8b8c8b), CLAY = of('pantile', 0x9c4a35);
const wave = (x, z) => 0.5 + 0.5 * Math.sin(x * 1.9 + z * 0.7) * Math.sin(z * 2.3 - x * 1.1);
// Interlocking brown tiles, going orange with lichen near the ridge: each square coloured at its corners. left, right: the slope's sides a share t of the way down.
function tiled(m, f, { left, right, top: [o0, y0], foot: [o1, y1] }) {
  const brown = lin(0x5d554b), rust = lin(0x86683f), n = m.level > 1 ? 8 : 1, long = Math.hypot(o1 - o0, y1 - y0), out = [0, (y0 - y1) / (o1 - o0), 1], look = { ...of('slate', 0x5d554b), color: ([x, y, z]) => { const k = Math.min(1, Math.exp(-(((y0 - y) / (y0 - y1)) * long) / 0.5) * (0.2 + 0.55 * wave(x, z)) + 0.08 * wave(z, x)); return brown.map((v, i) => v + (rust[i] - v) * k); } };
  for (let i = 0; i < n; i++) { const t = i / n, s = (i + 1) / n, at = (v) => [o0 + (o1 - o0) * v, y0 + (y1 - y0) * v], k = m.level > 1 ? Math.max(1, Math.ceil((right(s) - left(s)) / 0.7)) : 1; for (let j = 0; j < k; j++) { const u = (v, q) => left(v) + (right(v) - left(v)) * (q / k), P = (v, q) => [u(v, q), ...at(v)]; m.flat(f, [P(t, j), P(t, j + 1), P(s, j + 1), P(s, j)], out, n > 1 ? look : { ...look, color: brown }); } }
}

const Y = new Frame(612.893, -685.723, 2.375, 8.696), YL = 8.95;
function yellow(mesh, level, b, Maker) {
  const f = Y, { m, some, fine, near, box } = start(Maker, mesh, level, f), FOOT = 6.5, RO = -3.59, RY = 13.06, E0 = 0.21, EY = 9.52, FALL = (RY - EY) / (E0 - RO), BK = -6.81, BY = RY - FALL * (RO - BK), W0 = 4.12, W1 = 8.92, C = 6.52, GO = 3.0, GY = 12.05, HW = 2.55, T = 0.04;
  const top = (u, v) => ({ split: [u, v].filter(Boolean), vent: [0.72, 0.72, 0.72].slice(0, 1 + [u, v].filter(Boolean).length) }), two = { split: [0.5], vent: [0.74, 0.74] };
  const front = [light(1.0, 2.6, 7.95, 9.3, two)], slip = [light(3.45, 3.95, 7.9, 9.25, { split: [], vent: [0.74] })], bay = [light(5.55, 7.35, 7.95, 9.2, two)];
  m.wall(f, { u0: 0, u1: W0, y0: FOOT, top: [[0, EY], [W0, EY]], look: YELLOW, holes: [...front, ...slip] }); m.wall(f, { u0: W0, u1: W1, o: GO, y0: FOOT, top: [[W0, EY + 0.08], [C, GY - 0.08], [W1, EY + 0.08]], look: YELLOW, holes: bay }); sills(m, f, 0, [...front, ...slip], SOFFIT); sills(m, f, GO, bay, SOFFIT);
  const S0 = f.across(W0, 0, -1), S1 = f.across(W1, 0, 1), N = f.across(0, 0, -1), S = f.across(YL, 0, 1), B = f.back(0, 0); m.wall(S0, { u0: 0, u1: GO, y0: FOOT, top: [[0, EY], [GO, EY]], look: YELLOW }); m.wall(S1, { u0: -GO, u1: 0, y0: FOOT, top: [[-GO, EY], [0, EY]], look: YELLOW, holes: [light(-2.2, -1.0, 8.1, 9.2, two)] });
  const north = [light(-4.0, -2.9, 10.5, 11.75, { split: [], vent: [0.74] }), light(-5.8, -4.15, 8.05, 9.2, two), light(-2.7, -1.05, 8.05, 9.2, two)]; m.wall(N, { u0: BK, u1: 0, y0: FOOT, top: [[BK, BY - 0.05], [RO, RY - 0.05], [0, EY + 0.15]], look: YELLOW, holes: north }); sills(m, N, 0, north, SOFFIT);
  const south = [light(2.9, 4.0, 10.5, 11.7, two), light(1.4, 2.7, 8.1, 9.2, two)]; m.wall(S, { u0: 0, u1: -BK, y0: FOOT, top: [[0, EY + 0.15], [-RO, RY - 0.05], [-BK, BY - 0.05]], look: YELLOW, holes: south }); sills(m, S, 0, south, SOFFIT);
  const rear = [light(-7.6, -6.2, 8.1, 9.2, two), light(-2.6, -1.4, 8.1, 9.2, two), { u0: -4.9, u1: -4.0, y0: 7.2, y1: 9.25, style: 'door', leaf: 'half', paint: UPVC, sill: false, deep: 0.08 }]; m.wall(B, { u0: -YL, u1: 0, o: -BK, y0: FOOT, top: [[-YL, BY], [0, BY]], look: YELLOW, holes: rear }); sills(m, B, -BK, rear.slice(0, 2), SOFFIT);
  // the roofs: the main one, its front slope cut by the wing's valleys
  const uL = -0.12, uR = YL + 0.14, meet = RO + (RY - GY) / FALL, up = (o) => RY - FALL * (o - RO) + T, G = GO + 0.14;
  tiled(m, f, { left: () => uL, right: () => uR, top: [RO, RY + T], foot: [meet, GY + T] }); tiled(m, f, { left: () => uL, right: (t) => C - HW * t, top: [meet, GY + T], foot: [E0, EY + T] }); tiled(m, B, { left: () => -uR, right: () => -uL, top: [-RO, RY + T], foot: [-BK + 0.2, BY - 0.2 * FALL + T] });
  { const a = f.across(C, 0, 1), c = f.across(C, 0, -1); tiled(m, a, { left: () => -G, right: (t) => -meet - (E0 - meet) * t, top: [0, GY + T], foot: [HW, EY + T] }); tiled(m, c, { left: (t) => meet + (E0 - meet) * t, right: () => G, top: [0, GY + T], foot: [HW, EY + T] }); }
  for (const [u, s] of [[uL, -1], [uR, 1]]) { barge(m, f, [u, RO, RY], [u, s < 0 ? E0 : 0, s < 0 ? EY : up(0) - T], [s, 0, 0]); barge(m, f, [u, RO, RY], [u, BK - 0.2, BY - 0.2 * FALL], [s, 0, 0]); } for (const s of [-1, 1]) barge(m, f, [C, G, GY], [C + s * HW, G, EY], [0, 1, 0]);
  if (some) { const R = of('concrete', 0x8a6238), bar = (p, q) => m.mesh.bar(f.at(...p), f.at(...q), 0.085, R, fine ? 6 : 3); bar([uL, RO, RY + 0.05], [uR, RO, RY + 0.05]); bar([C, G, GY + 0.05], [C, meet, GY + 0.05]); box(uL, W0 - 0.05, 0, E0, EY - 0.15, EY - 0.04, UPVC); for (const [a, c] of [[C - HW, W0], [W1, C + HW]]) box(a, c, 0.2, G, EY - 0.12, EY - 0.03, UPVC); }
  if (near) { gutter(m, f, uL, C - HW, E0 + 0.02, EY - 0.02, UPVC); m.pipe(f, W0 - 0.12, 0, FOOT + 0.4, EY - 0.1, UPVC); m.pipe(S0, GO - 0.12, 0, FOOT + 0.4, EY - 0.1, UPVC); }
  // the wide flat-topped dormer
  { const o = -1.15, foot = 10.84, lid = 12.16, a = 1.05, c = 4.15; m.wall(f, { u0: a, u1: c, o, y0: foot, top: [[a, lid], [c, lid]], look: UPVC, holes: [light(a + 0.17, c - 0.17, foot + 0.16, lid - 0.1, { split: [0.2, 0.55, 0.72] }, { deep: 0.04 })] }); for (const [u, s] of [[a, -1], [c, 1]]) m.flat(f, [[u, o, up(o) - 0.1], [u, o, lid], [u, meet - 0.4, lid]], [s, 0, 0], of('slate', 0x6f665c)); box(a - 0.08, c + 0.08, RO + 0.5, o + 0.12, lid, lid + 0.08, UPVC); m.flat(f, [[a - 0.08, RO + 0.5, lid + 0.085], [c + 0.08, RO + 0.5, lid + 0.085], [c + 0.08, o + 0.12, lid + 0.085], [a - 0.08, o + 0.12, lid + 0.085]], [0, 0, 1], LEAD); }
  m.chimney(f, { u: 6.7, o: RO + 0.25, y0: 12.4, y1: 13.5, l: 0.7, w: 0.6, look: of('render', 0x7a6a5c), pots: 1, pot: 'tall', clay: CLAY, drip: false }); m.chimney(f, { u: 3.5, o: RO - 1.3, y0: 11.4, y1: 13.75, l: 0.9, w: 0.8, look: of('render', 0x7f7062), pots: 1, pot: 'roll', clay: CLAY, drip: false });
  // the pale fence of concrete posts and rails before it
  if (some) { const PALING = of('concrete', 0xc9c4b2), bar = (a, c, y, h) => box(a, c, 4.55, 4.6, y, y + h, PALING, { back: true }); bar(-1.8, 10.6, 7.72, 0.1); bar(-1.8, 10.6, 7.2, 0.09); if (fine) for (let u = -1.8; u < 10.6; u += near ? 0.26 : 0.52) box(u, u + 0.09, 4.52, 4.63, 6.7, 7.98, PALING, { back: true }); }
  if (OWN.gardens.carnyellow) plant(m.mesh, OWN.gardens.carnyellow, m.level);
}

const S = new Frame(631.616, -688.192, 1.526, 6.09), ORANGE = of('render', 0xb79c74), PALEGREY = of('render', 0xb3afa8), CLAD = of('slate', 0x3f4247), SLATE = of('slate', 0x4e4e50), STACK = of('coursed', 0x8a7d6c);
function steep(mesh, level, b, Maker) {
  const f = S, { m, some, fine, box } = start(Maker, mesh, level, f), FOOT = 7.2, C = 2.83, TOP = 15.84, FALL = 1.155, L0 = -0.14, L1 = 6.0, EY = TOP - FALL * (C - L0), BK = -7.0, T = 0.04, y = (u) => TOP - FALL * Math.abs(u - C), N = f.across(0, 0, -1), R = f.across(5.9, 0, 1), B = f.back(0, 0);
  m.wall(f, { u0: 0, u1: 5.9, y0: FOOT, top: [[0, y(0) - 0.05], [C, TOP - 0.05], [5.9, y(5.9) - 0.05]], look: ORANGE }); const two = { split: [0.5] }, side = [light(2.2, 3.4, 9.6, 10.7, two), light(4.6, 5.8, 9.6, 10.7, two)], rear = [light(-3.6, -2.4, 11.9, 13.1, two), light(-4.6, -3.4, 9.2, 10.3, two)];
  m.wall(N, { u0: BK, u1: 0, y0: FOOT, top: [[BK, y(0)], [0, y(0)]], look: PALEGREY }); m.wall(R, { u0: 0, u1: -BK, y0: FOOT, top: [[0, y(5.9)], [-BK, y(5.9)]], look: PALEGREY, holes: side }); sills(m, R, 0, side); m.wall(B, { u0: -5.9, u1: 0, o: -BK, y0: FOOT, top: [[-5.9, y(5.9) - 0.05], [-C, TOP - 0.05], [0, y(0) - 0.05]], look: PALEGREY, holes: rear }); sills(m, B, -BK, rear);
  for (const [u, s] of [[L0, -1], [L1, 1]]) { slope(m, f, [[u, 0.1, y(u) + T], [C, 0.1, TOP + T], [C, BK - 0.1, TOP + T], [u, BK - 0.1, y(u) + T]].map((p) => p), SLATE); barge(m, f, [u, 0.1, y(u)], [C, 0.1, TOP], [0, 1, 0]); barge(m, f, [u, BK - 0.1, y(u)], [C, BK - 0.1, TOP], [0, -1, 0]); if (some) m.flat(f, [[u, 0.1, y(u) - 0.12], [u, BK - 0.1, y(u) - 0.12], [u, BK - 0.1, y(u) + T], [u, 0.1, y(u) + T]], [s, 0, 0], UPVC); }
  if (some) m.mesh.bar(f.at(C, 0.1, TOP + 0.06), f.at(C, BK - 0.1, TOP + 0.06), 0.08, of('concrete', 0x6a6864), 5);
  // the boxed dormer on the harbour side, clad dark, its cheek pale with one narrow light; another, plainer, on the far slope
  const lid = 15.35, o0 = -2.6, o1 = -6.4, u0 = 0.35, hi = C - (TOP - lid) / FALL; m.wall(f.across(u0, 0, -1), { u0: o1, u1: o0, y0: y(u0) - 0.1, top: [[o1, lid], [o0, lid]], look: CLAD, holes: [light(o0 - 1.75, o0 - 0.35, 13.65, 15.0, two, { deep: 0.04 })] });
  m.wall(f, { u0, u1: hi, o: o0, y0: y(u0), top: [[u0, lid], [hi, lid]], look: PALEGREY, holes: some ? [] : [] }); if (some) m.window(f, o0 + 0.012, light(0.75, 1.1, 14.0, 14.95, { split: [] })); m.flat(f, [[u0, o1, y(u0)], [u0, o1, lid], [hi, o1, lid]], [0, -1, 0], CLAD); box(u0 - 0.1, hi + 0.1, o1 - 0.1, o0 + 0.12, lid, lid + 0.1, gloss(0x3a3c40, 'black')); m.flat(f, [[u0 - 0.1, o1 - 0.1, lid + 0.105], [hi + 0.1, o1 - 0.1, lid + 0.105], [hi + 0.1, o0 + 0.12, lid + 0.105], [u0 - 0.1, o0 + 0.12, lid + 0.105]], [0, 0, 1], LEAD);
  { const a = -2.6, c = -4.8, u = 5.3, near2 = C + (TOP - lid) / FALL; m.wall(f.across(u, 0, 1), { u0: -a, u1: -c, y0: y(u) - 0.1, top: [[-a, 15.0], [-c, 15.0]], look: CLAD, holes: [light(3.1, 4.3, 13.6, 14.7, two, { deep: 0.04 })] }); for (const [o, w] of [[a, 1], [c, -1]]) m.flat(f, [[u, o, y(u)], [u, o, 15.0], [near2, o, lid]], [0, w, 0], CLAD); m.flat(f, [[near2, a + 0.1, lid + 0.06], [u + 0.1, a + 0.1, 15.06], [u + 0.1, c - 0.1, 15.06], [near2, c - 0.1, lid + 0.06]], [0.1, 0, 1], LEAD); }
  if (fine) m.skylight(N, { u0: -1.75, u1: -1.05, mid: -C, ridge: TOP + T, o: 0, y: y(0) + T, from: 0.35, to: 0.6 });
  m.chimney(f, { u: 4.3, o: -0.35, y0: 13.2, y1: 15.35, l: 1.0, w: 0.72, look: STACK, pots: 2, pot: 'short', drip: false }); if (some) m.mesh.bar(f.at(4.3, -0.35, 15.3), f.at(4.3, -0.35, 16.6), 0.02, LEAD, 4);
}

const G = new Frame(627.772, -689.296, -7.108, 1.39), DRAB = of('render', 0xb8ab9b), BROWN = gloss(0x3a2a24, 'black'), RUBBLE = of('rubble', 0x94897a), ROCKS = [0x8d8272, 0x9a8f7e, 0x7d7364, 0xa69a87, 0x857762].map(lin), PALETOP = of('concrete', 0x8f8f8b);
function grey(mesh, level, b, Maker) {
  const f = G, { m, some, fine, near, box } = start(Maker, mesh, level, f), FOOT = 7.0, u0 = -1.35, u1 = 6.6, EY = 11.93, RO = -5.6, RY = 13.35, BK = -8.6, BY = 12.0, T = 0.04, F0 = (RY - EY) / -RO, F1 = (RY - BY) / (RO - BK), W = f.across(u1, 0, 1), E = f.across(u0, 0, -1), B = f.back(0, 0), two = { split: [0.5] }, brown = { paint: BROWN };
  const front = [light(0.9, 2.2, 10.8, 11.8, two, brown), light(3.7, 5.1, 10.8, 11.8, two, brown), light(2.0, 3.4, 8.2, 9.7, two), light(5.4, 6.3, 8.2, 9.7, { split: [] })], door = { u0: 4.0, u1: 4.8, y0: 7.75, y1: 9.75, style: 'door', leaf: 'half', paint: UPVC, sill: false, deep: 0.08 }; m.wall(f, { u0, u1, y0: FOOT, top: [[u0, EY], [u1, EY]], look: DRAB, holes: [...front, door] }); sills(m, f, 0, front);
  m.wall(W, { u0: 0, u1: -BK, y0: FOOT, top: [[0, EY], [-RO, RY - 0.03], [-BK, BY]], look: PALEGREY }); m.wall(E, { u0: BK, u1: 0, y0: FOOT, top: [[BK, BY], [RO, RY - 0.03], [0, EY]], look: DRAB }); const rear = [light(-5.4, -4.2, 10.7, 11.7, two), light(-2.0, -0.8, 10.7, 11.7, two), light(-5.4, -4.2, 8.1, 9.3, two), light(-1.4, 0.0, 8.1, 9.3, two)]; m.wall(B, { u0: -u1, u1: -u0, o: -BK, y0: FOOT, top: [[-u1, BY], [-u0, BY]], look: DRAB, holes: rear }); sills(m, B, -BK, rear);
  slope(m, f, [[u0 - 0.12, 0.25, EY - 0.25 * F0 + T], [u1 + 0.12, 0.25, EY - 0.25 * F0 + T], [u1 + 0.12, RO, RY + T], [u0 - 0.12, RO, RY + T]], SLATE); slope(m, f, [[u0 - 0.12, BK - 0.2, BY - 0.2 * F1 + T], [u1 + 0.12, BK - 0.2, BY - 0.2 * F1 + T], [u1 + 0.12, RO, RY + T], [u0 - 0.12, RO, RY + T]], SLATE);
  for (const [u, s] of [[u0 - 0.12, -1], [u1 + 0.12, 1]]) { barge(m, f, [u, 0.25, EY - 0.25 * F0], [u, RO, RY], [s, 0, 0], BROWN, 0.14); barge(m, f, [u, BK - 0.2, BY - 0.2 * F1], [u, RO, RY], [s, 0, 0], BROWN, 0.14); } if (some) { box(u0 - 0.12, u1 + 0.12, 0, 0.27, EY - 0.2, EY - 0.06, BROWN); m.mesh.bar(f.at(u0 - 0.1, RO, RY + 0.06), f.at(u1 + 0.1, RO, RY + 0.06), 0.08, of('concrete', 0x6f665c), 5); } if (fine) m.pipe(f, 6.45, 0, FOOT + 0.3, EY - 0.1, BROWN);
  m.chimney(f, { u: u1 - 0.4, o: RO, y0: 12.5, y1: 14.0, l: 0.9, w: 0.6, look: PALEGREY, pots: 1, drip: false, clay: CLAY });
  // the low wing of rough stone, its roof a flat slab standing out all round
  const [w0, w1, o0, o1, top] = [-3.0, 1.0, 0.3, 8.0, 9.98], panes = [light(-5.6, -4.7, 8.75, 9.75, { split: [0.5], vent: [0.5, 0.5] }), light(-3.5, -1.9, 8.75, 9.75, { split: [0.25, 0.5, 0.75], vent: [0.5, 0.5, 0.5, 0.5] })], stone = (g, w, seed) => (near ? granite(m, g, w, 'packed', { tones: ROCKS, grain: 0.1, seed }) : m.wall(g, { ...w, look: RUBBLE }));
  stone(f.across(w1, 0, 1), { u0: -o1, u1: -o0, y0: FOOT, top: [[-o1, top], [-o0, top]], holes: panes }, 3); stone(new Frame(...((p) => [p[0], p[2]])(f.at(w0, o1, 0)), ...f.t), { u0: 0, u1: w1 - w0, y0: FOOT, top: [[0, top], [w1 - w0, top]], holes: [{ u0: 1.6, u1: 2.5, y0: 7.6, y1: 9.6, style: 'door', leaf: 'boards', sill: false, deep: 0.12 }] }, 5); m.wall(f.across(w0, 0, -1), { u0: o0, u1: o1, y0: FOOT, top: [[o0, top], [o1, top]], look: RUBBLE });
  box(w0 - 0.2, w1 + 0.4, o0 - 0.1, o1 + 0.35, top, top + 0.13, PALETOP, { back: true }); m.flat(f, [[w0 - 0.2, o0 - 0.1, top + 0.135], [w1 + 0.4, o0 - 0.1, top + 0.135], [w1 + 0.4, o1 + 0.35, top + 0.135], [w0 - 0.2, o1 + 0.35, top + 0.135]], [0, 0, 1], LEAD);
}

// The stone store at the end of Mincarlo's terrace, under a cement cap, and the garden wall that runs back from it.
const STORE = [[617.0, -699.3], [616.8, -696.9], [622.2, -696.4], [622.6, -699.0]];
function store(mesh, level, b, Maker) {
  const m = new Maker(mesh, level), top = [9.92, 9.88, 9.9, 9.95]; STORE.forEach(([x, z], i) => { const [x2, z2] = STORE[(i + 1) % 4], l = Math.hypot(x2 - x, z2 - z), g = new Frame(x, z, x2 - x, z2 - z), w = { u0: 0, u1: l, y0: 7.0, top: [[0, top[i]], [l, top[(i + 1) % 4]]] }; if (m.level > 2 && i !== 2) granite(m, g, w, 'packed', { tones: ROCKS, grain: 0.1, seed: 11 + i }); else m.wall(g, { ...w, look: RUBBLE }); if (m.level > 0.5) m.box(g, -0.08, l + 0.08, -0.1, 0.08, top[i] - 0.02, top[i] + 0.12, CEMENT, { under: true }); });
  m.mesh.poly(STORE.map(([x, z], i) => [x, top[i] + 0.12, z]), CEMENT); const wall = new Frame(622.5, -697.6, 2.7, 1.0); if (m.level > 1) stoneWall(m.mesh, [[622.5, -697.6, 9.75, 7.4], [625.2, -696.6, 9.5, 7.6]], { wide: 0.35, both: true, high: [0.12, 0.26], long: [0.2, 0.5], swell: 0.03, lean: 0.02, weed: -9, seed: 31 }, m.level); else m.box(wall, 0, 2.88, -0.17, 0.17, 7.4, 9.6, RUBBLE, { back: true });
}

const W = new Frame(620.62, -666.367, -8.104, 4.932), WHITE = of('render', 0xeae7dd), BLUE = gloss(0x2f86b8), SIGN = gloss(0x3f7fa0), GARAGE = gloss(0x4e3226);
function shop(mesh, level, b, Maker) {
  const f = W, { m, some, fine, box } = start(Maker, mesh, level, f), FOOT = 6.0, L = 8.37, TOP = 12.55, BK = -13.0, E = f.across(L, 0, 1), N = f.across(0, 0, -1), B = f.back(0, 0), three = { split: [0.33, 0.67] }, two = { split: [0.5] }, up = [light(1.05, 3.4, 10.95, 12.0, three), light(5.05, 7.4, 10.95, 12.0, three)];
  const shopfront = [{ u0: 0.75, u1: 1.7, y0: 6.95, y1: 9.0, style: 'door', leaf: 'glazed', paint: UPVC, sill: false, deep: 0.25, step: false }, light(1.85, 3.4, 7.5, 9.0, { split: [] }, { deep: 0.25 })], garage = { u0: 5.1, u1: 7.7, y0: 6.75, y1: 9.15, style: 'door', leaf: 'garage', paint: GARAGE, sill: false, deep: 0.15, step: false };
  m.wall(f, { u0: 0, u1: L, y0: FOOT, top: [[0, TOP - 0.1], [L, TOP - 0.1]], look: WHITE, holes: [...up, ...shopfront, garage] }); sills(m, f, 0, up, WHITE, 0.12); const side = [light(3.0, 4.4, 10.9, 12, two), light(8.0, 9.4, 10.9, 12, two)]; m.wall(E, { u0: 0, u1: -BK, y0: FOOT, top: [[0, TOP - 0.1], [-BK, TOP - 0.1]], look: WHITE, holes: side }); sills(m, E, 0, side, WHITE); const left = [light(-9.6, -8.2, 10.9, 12, two)]; m.wall(N, { u0: BK, u1: 0, y0: FOOT, top: [[BK, TOP - 0.1], [0, TOP - 0.1]], look: WHITE, holes: left });
  const rear = [light(-6.6, -5.2, 10.9, 12, two), light(-3.0, -1.6, 10.9, 12, two)]; m.wall(B, { u0: -L, u1: 0, o: -BK, y0: FOOT, top: [[-L, TOP - 0.1], [0, TOP - 0.1]], look: WHITE, holes: rear }); sills(m, B, -BK, rear, WHITE);
  const RIM = of('concrete', 0xa3a5a4); for (const [g, a, c, o] of [[f, -0.08, L + 0.08, 0], [E, -0.08, -BK + 0.08, 0], [N, BK - 0.08, 0.08, 0], [B, -L - 0.08, 0.08, -BK]]) m.box(g, a, c, o - 0.2, o + 0.08, TOP - 0.3, TOP + 0.06, RIM, { under: true, back: true }); m.flat(f, [[0, BK, TOP], [L, BK, TOP], [L, 0, TOP], [0, 0, TOP]], [0, 0, 1], of('concrete', 0xa6a8a6)); if (some) for (const u of [4.2, 7.4]) box(u - 0.45, u + 0.45, -4.2, -3.2, TOP, TOP + 0.4, RIM, { back: true });
  if (some) { box(0.85, 3.0, 0, 0.05, 9.08, 9.52, SIGN); box(0.85, 3.0, 0.05, 0.06, 9.06, 9.09, UPVC); }
  // its low parts at the left, and the bright door in the gap at the right
  const low = [{ u0: -2.2, u1: -1.35, y0: 7.2, y1: 9.2, style: 'door', leaf: 'half', paint: UPVC, sill: false, deep: 0.08, step: false }, light(-1.1, -0.35, 8.1, 9.2, { split: [] })]; m.wall(f, { u0: -2.7, u1: 0, o: -0.6, y0: FOOT, top: [[-2.7, 9.8], [0, 9.8]], look: WHITE, holes: low }); m.wall(f.across(-2.7, 0, -1), { u0: -12.6, u1: -0.6, y0: FOOT, top: [[-12.6, 9.8], [-0.6, 9.8]], look: WHITE }); m.wall(B, { u0: 0, u1: 2.7, o: 12.6, y0: FOOT, top: [[0, 9.8], [2.7, 9.8]], look: WHITE }); m.flat(f, [[-2.8, -12.7, 9.82], [0, -12.7, 9.82], [0, -0.5, 9.82], [-2.8, -0.5, 9.82]], [0, 0, 1], LEAD); if (some) box(-2.8, 0, -0.62, -0.48, 9.66, 9.86, RIM); box(-2.4, 0, -6.9, -4.6, 9.8, 11.55, WHITE, { back: true }); m.flat(f, [[-2.4, -6.9, 11.56], [0, -6.9, 11.56], [0, -4.6, 11.56], [-2.4, -4.6, 11.56]], [0, 0, 1], LEAD);
  m.wall(f, { u0: L, u1: 9.75, o: -0.35, y0: FOOT, top: [[L, 9.2], [9.75, 9.2]], look: WHITE, holes: [{ u0: 8.6, u1: 9.5, y0: 6.6, y1: 8.7, style: 'door', leaf: 'boards', paint: BLUE, straps: false, sill: false, deep: 0.08, step: false }] }); m.flat(f, [[L, -0.65, FOOT], [9.75, -0.65, FOOT], [9.75, -0.65, 9.2], [L, -0.65, 9.2]], [0, -1, 0], WHITE); m.flat(f, [[L, -0.65, 9.2], [9.75, -0.65, 9.2], [9.75, -0.35, 9.2], [L, -0.35, 9.2]], [0, 0, 1], WHITE);
  if (fine) m.pipe(f, 0.12, 0, 6.6, TOP - 0.3, UPVC);
  shore(m);
}

// The sea wall from Carn Thomas round to the middle of Town Beach: [x, z] of its top's outer edge, 4.3 m up all along; the concrete path on it, a railing of grey tube, and what stands of an older wall
// at the foot of the bank behind.
export const QUAY = [[594.1, -730.4], [596.4, -728.4], [598.8, -725.9], [601.1, -723.2], [603.6, -719.9], [605.6, -717.2], [606.8, -714.3], [608.8, -711.2], [609.0, -708.6], [608.2, -705.9], [607.3, -702.8], [606.7, -699.5], [606.2, -696.3], [605.7, -693.3], [605.0, -690.4], [604.1, -687.4], [603.0, -684.2], [601.7, -681.0], [600.5, -678.2], [598.9, -675.8], [596.7, -673.7], [594.5, -671.4], [592.5, -669.0], [590.1, -666.6], [587.6, -664.3], [585.4, -661.9], [583.3, -659.7], [581.2, -657.9], [578.7, -656.3], [576.4, -654.7], [573.6, -653.0], [570.8, -651.3], [568.2, -649.6], [565.4, -648.3], [563.6, -647.5]];
const TOPY = 4.32, PATH = of('concrete', 0xa89f90), TUBE = gloss(0xa9b2b3), SHOREROCK = [0xa5967e, 0xb3a48c, 0x968872, 0xbbae97, 0x9d8a6e, 0x8d8272].map(lin);
const RISE = [5.08, 5.66, 6.63, 6.43, 5.97, 5.79, 6.28, 6.51, 6.83, 6.85, 6.77, 6.59, 6.38, 5.65, 4.77, 4.63, 4.62], SCRUB = of('concrete', 0x3b4628); // how high the bank stands at 3.5 m behind the wall's edge, post by post from the fifth
const inward = QUAY.map((_, i) => { const a = QUAY[Math.max(0, i - 1)], b = QUAY[Math.min(QUAY.length - 1, i + 1)], l = Math.hypot(b[0] - a[0], b[1] - a[1]); return [(b[1] - a[1]) / l, -(b[0] - a[0]) / l]; });
const off = (i, d) => [QUAY[i][0] + inward[i][0] * d, QUAY[i][1] + inward[i][1] * d];
function shore(m) {
  const some = m.level > 0.5, fine = m.level > 1, n = QUAY.length, end = 18; // the railing stops at the steps
  stoneWall(m.mesh, QUAY.map((_, i) => [...off(i, 0.35), TOPY, 0.9]), { wide: 0.7, high: [0.3, 0.52], long: [0.35, 1.1], lean: 0.07, seed: 7, swell: 0.07, weed: 1.9 }, m.level);
  for (let i = 1; i < n; i++) { const a = off(i - 1, 0.02), b = off(i, 0.02), c = off(i, 2.15), d = off(i - 1, 2.15); m.mesh.poly([[a[0], TOPY + 0.02, a[1]], [b[0], TOPY + 0.02, b[1]], [c[0], TOPY + 0.14, c[1]], [d[0], TOPY + 0.14, d[1]]].reverse(), PATH); }
  for (let k = 1; k < RISE.length; k++) { const i = k + 4, P2 = (j, d, y) => { const [x, z] = off(j, d); return [x, y, z]; }, mid = (j) => TOPY + (RISE[j - 4] - TOPY) * 0.9; m.mesh.poly([P2(i - 1, 1.8, 4.2), P2(i, 1.8, 4.2), P2(i, 2.0, mid(i)), P2(i - 1, 2.0, mid(i - 1))].reverse(), SCRUB); m.mesh.poly([P2(i - 1, 2.0, mid(i - 1)), P2(i, 2.0, mid(i)), P2(i, 3.6, RISE[k] + 0.35), P2(i - 1, 3.6, RISE[k - 1] + 0.35)].reverse(), SCRUB); } // the bank's shaded foot under its bushes
  if (!some) return;
  const high = [0.52, 1.04], P = (i, y) => { const [x, z] = off(i, 0.22); return [x, y, z]; }, sides = fine ? 6 : 3;
  for (let i = 1; i <= end; i++) { for (const h of high) m.mesh.bar(P(i - 1, TOPY + h), P(i, TOPY + h), fine ? 0.026 : 0.035, TUBE, sides); m.mesh.bar(P(i - 1, TOPY), P(i - 1, TOPY + 1.06), 0.03, TUBE, sides); if (fine) { const a = P(i - 1, 0), b = P(i, 0), k = [(a[0] + b[0]) / 2, (a[2] + b[2]) / 2]; m.mesh.bar([k[0], TOPY, k[1]], [k[0], TOPY + 1.06, k[1]], 0.03, TUBE, 6); } }
  // stretches of the old wall: [from, to] along the line in posts, how high
  const along = (t, d) => { const i = Math.min(n - 2, Math.floor(t)), a = off(i, d), b = off(i + 1, d), k = t - i; return [a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k]; };
  for (const [a, b, h, k] of [[6.55, 7.5, 1.15, 0.9], [7.75, 8.3, 1.0, 1.05], [9.7, 11.0, 1.2, 1.05], [11.45, 11.75, 1.0, 1.15], [11.95, 12.3, 1.15, 0.8], [12.75, 13.35, 1.3, 1.1], [15.4, 16.6, 1.25, 1.1], [17.3, 18.9, 1.3, 1.0]]) { const [p, q, r] = [along(a, 1.9), along((a + b) / 2, 1.9), along(b, 1.9)]; stoneWall(m.mesh, [[...p, TOPY + h * k * 0.92, 4.1], [...q, TOPY + h, 4.1], [...r, TOPY + h * 0.86, 4.1]], { wide: 0.35, high: [0.16, 0.34], long: [0.2, 0.6], lean: 0.03, swell: 0.035, weed: -9, seed: Math.round(a * 10) }, m.level); }
  // stone steps: down to the beach in front of the wall, and up beside the road's wall; a white post where the wall begins
  const STEP = of('rubble', 0xa0968a), flight = (t0, t1, d0, d1, y0, y1, count, wide, foot) => { const p = along(t0, d0), q = along(t1, d1), l = Math.hypot(q[0] - p[0], q[1] - p[1]), g = new Frame(p[0], p[1], q[0] - p[0], q[1] - p[1]); for (let i = 0; i < count; i++) m.box(g, (i / count) * l, l + 0.3, -wide / 2, wide / 2, i ? y0 + ((y1 - y0) * i) / count - 0.02 : foot, y0 + ((y1 - y0) * (i + 1)) / count, STEP, { back: true }); };
  flight(17.75, 18.75, -0.5, -0.5, 1.85, TOPY, 12, 1.1, 1.4); flight(19.3, 20.8, 2.6, 2.6, TOPY + 0.1, 6.15, 10, 0.85, 4.2); { const [x, , z] = P(0, 0); m.box(new Frame(x, z, 1, 0), -0.09, 0.09, -0.09, 0.09, TOPY - 0.3, TOPY + 1.25, of('render', 0xe9e6da), { back: true }); }
  // the small pale blue box on a post among the flowers
  const f = new Frame(612.3, -706.2, 0.1, 1); m.box(f, 0.0, 0.62, -0.12, 0.12, 6.72, 7.05, gloss(0xa9c9cf), { under: true, back: true }); m.box(f, -0.04, 0.66, -0.16, 0.16, 7.05, 7.1, UPVC, { under: true, back: true }); m.box(f, 0.27, 0.35, -0.04, 0.04, 5.6, 6.72, UPVC, { back: true });
  plant(m.mesh, [2.3, 2.95, 7.6, 9.4, 12.6, 15.1].map((t) => { const [x, z] = along(t, 1.3), [ix, iz] = inward[Math.round(t)]; return ['teak', x, z, TOPY + 0.12, 1.5, Math.atan2(-iz, -ix)]; }), m.level); // benches along the path, looking out
  if (OWN.gardens.carnbank) plant(m.mesh, OWN.gardens.carnbank, m.level);
}

export const CARN_THOMAS = { 232829214: yellow, 992434337: steep, 232829215: grey, 992434339: store, 232829213: shop };
