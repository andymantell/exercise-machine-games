// St Mary's Hospital, above Hugh Town (OpenStreetMap 85826210), as P33 has it in 2010: the flat wing along the road with the ambulances' corner, its signs, the canopy over the main entrance, the boiler's square white chimney, and the row of first-floor windows of the old block behind.
// Solved from P33 within a pixel or so, with the roof and gable of the pair beyond it and the laser survey. The road front has been built out by 2 to 4 m since, and the chimney is gone; here it is as in the photograph.
// Frames: R along the road front from the corner, S along the ambulances' wall up to that corner (the two meet at 80 degrees), Q along the old block's north-east side from its north-west end; o out of each. Heights are above mean sea level.
// Judged, for no photograph shows them: every wall but the two at the corner and the old block's north-east side, so the windows of the wings to the south-east and south-west; those wings' plans and roofs are the map's and the survey's. Left out: the telephone wires over the road.
import { block } from '../kit.js';
import { Frame, lin } from '../parts.js';
import { granite, lichen, slated } from '../recipes.js';
import { between, built, gloss, of } from '../kit/basics.js';
import { airBox } from '../kit/fittings.js';
import { lettering } from '../kit/lettering.js';
import { flatEaves, hippedRoof, rooflightBox } from '../kit/roofs.js';
import { laidWall } from '../kit/walls.js';

const K = [750.529, -345.586], A = [-0.83201, -0.55476], B = [0.68717, -0.7265], R = new Frame(...K, ...A), S = new Frame(...K, ...B), Q = new Frame(737.9, -341.2, -0.70362, -0.71058);
const ROOF = 29.72, FOOT = 25.6, EAST = 18.6;
const CREAM = of('render', 0xe8e3cb), WHITE = of('render', 0xe6e6df), GREY = of('render', 0xc9cccb), PLINTH = of('render', 0x7f858a), UPVC = gloss(0xf1f2f0), FELT = of('concrete', 0x85837a), BOARD = gloss(0x9ba0a2), BLACK = gloss(0x232427, 'black'), SLAB = of('concrete', 0xa09a8c), STEEL = gloss(0xdadcda, 'grey');
const SLATES = { slate: [0x5c5749, 0x575345, 0x615c4e, 0x524e42], growth: [0x5f5d3e, 0x676340], grown: lichen({ ridge: 0.35, all: 0.12, seed: 6 }), wide: 0.33, gauge: 0.25 };
const NAVY = gloss(0x1d2f6b, 'navy'), BLUE = gloss(0x1f4fa3, 'blue'), GREEN = gloss(0x1c7a4a, 'green'), RED = gloss(0xb92f35, 'red'), PALE = gloss(0xe9eae6), INK = gloss(0x2b2f36, 'black');
const pane = (u0, u1, y0, y1, split = [], vent = [], more = {}) => ({ u0, u1, y0, y1, style: { split: split.map((s) => (s - u0) / (u1 - u0)), vent }, make: 'casement', paint: UPVC, frame: 0.06, deep: 0.08, ajar: false, sill: false, ledge: UPVC, ...more });
// a row of plain windows of two lights along a wall `long` metres long
const row = (long, y0, y1, { wide = 1.5, each = 3 } = {}) => { const n = Math.floor((long - 0.8) / each); return Array.from({ length: Math.max(0, n) }, (_, i) => { const c = (long / (n + 1)) * (i + 1); return pane(c - wide / 2, c + wide / 2, y0, y1, [c]); }); };
const wall = (m, f, u0, u1, top, look, holes = [], y0 = FOOT) => laidWall(m, f, { u0, u1, y0, top: [[u0, top], [u1, top]] }, { look, holes: m.level > 0.5 ? holes : [] });
const plate = (m, f, u0, u1, y0, y1, look, o = 0) => { if (m.level > 0.5) m.box(f, u0, u1, o, o + 0.012, y0, y1, { ...look, whole: true }, { under: true }); };
const words = (m, f, name, mid, y, high, wide, look, o = 0.006) => lettering(m, f, name, { mid, o, y, high, wide, look });
const plinth = (m, f, u0, u1, y = 26.94) => m.box(f, u0, u1, 0, 0.025, FOOT, y, PLINTH);

// The flat wing: the road front, the ambulances' wall, and its back.
const BACK = [[728.9, -360.0], [725.2, -355.7], [727.3, -353.9], [717.4, -342.3], [729.0, -332.4], [738.9, -343.96]];
function flatWing(m) {
  const fine = m.level > 1, some = m.level > 0.5, far = Math.hypot(BACK[0][0] - K[0], BACK[0][1] - K[1]);
  wall(m, R, 0, EAST, ROOF, CREAM, [{ u0: 1.55, u1: 2.35, y0: 26.68, y1: 28.87, style: null, deep: 0.09, sill: false }, { u0: 4.5, u1: 5.1, y0: 28.32, y1: 28.87, style: 'tall', paint: gloss(0xb9bcb6), deep: 0.16, sill: false, ledge: of('concrete', 0x8e9089), curtains: false }]);
  wall(m, R, EAST, far, ROOF, WHITE, [pane(21.4, 23.0, 27.9, 29.0, [22.2]), pane(23.6, 25.2, 27.9, 29.0, [24.4])]);
  wall(m, S, -8.9, 0, ROOF, CREAM, []); plinth(m, R, 0, 1.52, 26.95); plinth(m, R, 2.38, EAST, 26.9); plinth(m, S, -8.9, 0.02); plinth(m, R, 20.9, far);
  BACK.slice(0, 5).forEach((p, i) => { const s = between(p, BACK[i + 1]), l = i === 4 ? 7.3 : s.long; wall(m, s.f, 0, l, ROOF, WHITE, row(l, 27.8, 29.1)); flatEaves(m, s.f, 0, l, { y: ROOF + 0.02, over: 0.3, look: BOARD }); });
  const up = (l) => l.map(([x, z]) => [x, z, ROOF + 0.06]), W = new Frame(0, 0, 1, 0), s = S.at(-8.9, 0, 0), T = [s[0], s[2]]; for (const t of [[K, BACK[0], BACK[1]], [K, BACK[1], BACK[2]], [K, BACK[2], T], [BACK[2], BACK[3], BACK[4]], [BACK[2], BACK[4], BACK[5]]]) m.flat(W, up(t), [0, 0, 1], FELT);
  flatEaves(m, R, 0, 8.5, { y: ROOF + 0.02, look: BOARD, ends: [0.41, 0] }); flatEaves(m, S, -8.9, 0, { y: ROOF + 0.02, look: BOARD, ends: [0, 0.41] }); flatEaves(m, R, 22.7, far, { y: ROOF + 0.02, look: BOARD });
  // the boxes over its rooflights, and the boiler's chimney with its flue and the aerial beside it
  for (const u of [-3.85, -7.0]) rooflightBox(m, S, { u0: u, u1: u + 1.75, o0: -3.2, o1: -1.5, y0: ROOF, y1: 30.7, vent: u + 0.8, seed: -u });
  const c = { u0: -8.24, u1: -6.75, o0: -15.35, o1: -13.86 }; m.box(S, c.u0, c.u1, c.o0, c.o1, ROOF, 36.14, WHITE, { back: true }); m.box(S, c.u0 - 0.03, c.u1 + 0.03, c.o0 - 0.03, c.o1 + 0.03, 36.1, 36.22, { ...UPVC, whole: true }, { under: true, back: true });
  if (fine) { const [x, , z] = S.at(-7.5, -14.55, 0), side = S.across(c.u1, 0, 1), RUST = gloss(0x6b4a32, 'brown', 60); m.mesh.lathe({ x, z, sides: m.level > 2 ? 18 : 8, rings: [[0.15, 36.2], [0.14, 36.72], [0.2, 36.76], [0.31, 36.8], [0.31, 36.84], [0.12, 36.93], [0.001, 36.95]], ...RUST });
    for (const y of [31.9, 34.0]) m.box(S, c.u0 - 0.004, c.u1 + 0.004, c.o0, c.o1 + 0.005, y, y + 0.015, GREY, { under: true }); m.mesh.bar(side.at(14.15, 0.03, ROOF), side.at(14.15, 0.03, 35.1), 0.022, UPVC, 6); m.box(side, 14.05, 14.3, 0, 0.12, 35.0, 35.1, UPVC, { under: true });
    for (const [y, a] of [[32.1, 14.6], [33.35, 14.4]]) m.mesh.bar(side.at(a, 0, y), side.at(15.1, 0.42, y + 0.06), 0.018, STEEL, 5); m.mesh.bar(side.at(14.5, 0, 33.0), side.at(15.0, 0.38, 33.4), 0.014, STEEL, 5); const pole = (y) => side.at(15.1, 0.42, y); m.mesh.bar(pole(31.4), pole(35.5), 0.026, gloss(0x5d5f5c, 'grey'), 6); m.mesh.bar(pole(35.45), side.at(15.25, 0.5, 35.85), 0.02, gloss(0x5d5f5c, 'grey'), 5); m.mesh.bar(side.at(15.2, 0.48, 35.75), side.at(15.18, 0.48, 36.5), 0.008, UPVC, 4); }
  if (some) m.box(R, EAST + 0.3, EAST + 1.2, -6.8, -5.9, ROOF, 30.55, WHITE, { back: true });
}

// What hangs on the two walls at the corner.
function signs(m) {
  m.box(R, 1.55, 2.35, -0.14, -0.09, 26.68, 28.87, gloss(0x6f7275, 'grey'));
  if (m.level < 0.5) return; const fine = m.level > 1;
  plate(m, R, 0.12, 1.42, 28.97, 29.42, gloss(0xdfe2dd)); plate(m, R, 0.14, 1.48, 28.74, 29.0, BLUE, 0.012); plate(m, R, 0.3, 1.32, 28.3, 28.72, PALE); plate(m, R, 2.88, 4.12, 28.36, 28.8, PALE); plate(m, R, 4.02, 5.32, 27.92, 28.1, PALE); plate(m, R, 0.08, 0.44, 27.8, 27.94, PALE); plate(m, R, 13.55, 15.0, 27.98, 29.08, PALE); plate(m, S, -0.42, -0.05, 27.8, 27.93, PALE); plate(m, S, -6.15, -4.86, 28.6, 28.96, PALE); plate(m, S, -3.5, -1.93, 28.63, 28.86, PALE);
  words(m, R, 'hospital cornwall', 0.58, 29.2, 0.055, 0.78, INK, 0.014); plate(m, R, 1.04, 1.24, 29.17, 29.28, BLUE, 0.01); words(m, R, 'hospital nhs', 1.14, 29.19, 0.07, 0.16, PALE, 0.024); words(m, R, 'hospital st marys', 0.81, 28.83, 0.085, 0.8, PALE, 0.027); words(m, R, 'hospital main entrance', 0.81, 28.55, 0.1, 0.92, NAVY, 0.015);
  const arrow = (f, a, b, y, look) => { if (fine) { m.flat(f, [[a, 0.014, y - 0.028], [b - 0.1, 0.014, y - 0.028], [b - 0.1, 0.014, y + 0.028], [a, 0.014, y + 0.028]], [0, 1, 0], look); m.flat(f, [[b - 0.12, 0.014, y - 0.065], [b, 0.014, y], [b - 0.12, 0.014, y + 0.065]], [0, 1, 0], look); } };
  arrow(R, 0.5, 1.12, 28.41, NAVY); words(m, R, 'hospital ambulance', 3.5, 28.61, 0.14, 0.94, RED, 0.015); words(m, R, 'hospital turning area', 3.5, 28.42, 0.14, 1.12, RED, 0.015); words(m, R, 'hospital no parking', 4.67, 27.965, 0.1, 1.14, NAVY, 0.015); words(m, R, 'hospital no entry', 0.26, 27.845, 0.045, 0.3, INK, 0.015); words(m, S, 'hospital exit only', -0.235, 27.84, 0.045, 0.32, INK, 0.015); words(m, S, 'hospital main entrance', -5.5, 28.79, 0.1, 1.0, NAVY, 0.015); arrow(S, -5.85, -5.0, 28.7, NAVY); words(m, S, 'hospital ambulance only', -2.71, 28.67, 0.15, 1.46, GREEN, 0.015);
  airBox(m, S, { u0: -1.83, u1: -1.15, y0: 29.0, y1: 29.36 });
  if (!fine) return; const LINE = of('concrete', 0x9a978a);
  // the round light and its cable, the blocked-up opening, the rain pipe with its swan neck and the gully's box
  { const n = m.level > 2 ? 24 : 10, c = [-3.19, 28.98], at = (i, r, o) => { const a = (i / n) * 6.28318; return [c[0] + Math.cos(a) * r, o, c[1] + Math.sin(a) * r * 1.02]; }, L = of('render', 0xddd29a); for (const [r, o, q, p] of [[0.2, 0.01, 0.2, 0.09], [0.2, 0.09, 0.15, 0.13]]) for (let i = 0; i < n; i++) { const a = ((i + 0.5) / n) * 6.28318; m.flat(S, [at(i, r, o), at(i + 1, r, o), at(i + 1, q, p), at(i, q, p)], [Math.cos(a), r === q ? 0 : 1, Math.sin(a)], L); } m.flat(S, Array.from({ length: n }, (_, i) => at(i, 0.15, 0.13)), [0, 1, 0], L); }
  m.mesh.bar(S.at(-3.35, 0.012, 29.0), S.at(-3.9, 0.012, 29.0), 0.01, LINE, 4); m.mesh.bar(S.at(-3.9, 0.012, 29.0), S.at(-3.9, 0.012, 28.2), 0.01, LINE, 4); block(m, S, -3.95, -3.85, 0, 0.05, 28.05, 28.2, GREY, { c: 0.006 });
  for (const [a, b, y, z] of [[-2.02, -2.0, 27.1, 28.9], [-2.3, -1.12, 28.88, 28.9], [-2.02, -1.12, 27.1, 27.115]]) m.box(S, a, b, 0, 0.012, y, z, LINE, { under: true });
  { const bar = (a, b) => m.mesh.bar(S.at(...a), S.at(...b), 0.042, UPVC, 10); bar([-0.95, 0.41, 29.72], [-0.95, 0.41, 29.42]); bar([-0.95, 0.41, 29.43], [-1.02, 0.07, 29.15]); bar([-1.02, 0.07, 29.17], [-1.02, 0.07, 26.75]); for (const y of [29.08, 28.1, 27.1]) m.box(S, -1.1, -0.94, 0, 0.1, y, y + 0.05, UPVC, { under: true }); } block(m, S, -1.25, -0.72, 0, 0.42, FOOT, 26.78, of('concrete', 0x8f9192), { c: 0.02 });
  // the flat grey staff door, its lamp, keypad and step, the cut-off pipes
  m.box(R, 1.88, 2.24, 0, 0.1, 29.08, 29.32, BLACK, { under: true }); m.box(R, 1.92, 2.2, 0.1, 0.13, 29.12, 29.28, gloss(0xc8a53a), { under: true }); block(m, R, 1.34, 1.46, 0, 0.04, 27.97, 28.16, STEEL, { c: 0.006 }); block(m, R, 1.55, 2.35, -0.09, 0.14, 26.3, 26.68, of('concrete', 0x94918a), { c: 0.015 });
  m.box(R, 5.36, 5.46, 0, 0.1, 28.68, 29.5, of('render', 0x96958c), { under: true }); m.mesh.bar(R.at(7.62, 0.14, 26.6), R.at(7.62, 0.14, 27.24), 0.045, UPVC, 8); m.box(R, 8.1, 8.2, 0, 0.05, 26.98, 27.08, BLACK, { under: true }); m.box(R, 7.6, 7.68, 0, 0.04, 29.0, 29.1, BLACK, { under: true });
  if (m.level > 2) for (let i = 0; i < 7; i++) { m.box(R, 13.65 + 0.48 * (i % 3), 14.02 + 0.48 * (i % 3), 0.012, 0.016, 28.72 - 0.34 * Math.floor(i / 3), 28.98 - 0.34 * Math.floor(i / 3), gloss(i % 2 ? 0xb9c4c6 : 0xcfcdbf)); }
}

// The raised pavement along the road front: patched concrete behind a pale kerb that bends in to the corner.
function pavement(m) {
  const Y = 26.58, out = [[-0.1, 0.12], [-0.02, 1.15], [0.35, 1.58], [1.1, 1.82], [4, 1.95], [9.2, 2.0], [20, 2.05], [24, 2.05]], n = out.length - 1, TOP = of('concrete', 0x6e6a60), KERB = of('concrete', 0xa29c8e), c = [1.2, 0];
  m.flat(R, [...out.map(([u, o]) => [u, o, Y]), [24, 0, Y], [c[0], c[1], Y]], [0, 0, 1], TOP);
  for (let i = 0; i < n; i++) { const [p, q] = [out[i], out[i + 1]], a = R.at(...p, 0), b = R.at(...q, 0), g = new Frame(a[0], a[2], b[0] - a[0], b[2] - a[2]), l = Math.hypot(q[0] - p[0], q[1] - p[1]); m.box(g, 0, l, -0.13, 0.005, 26.1, Y + 0.006, KERB); if (m.level > 2) for (let u = 0.9; u < l; u += 0.91) m.box(g, u, u + 0.012, -0.13, 0.008, 26.4, Y + 0.01, of('concrete', 0x5f5b52)); }
  if (m.level > 2) for (const u of [3.1, 5.9, 8.6, 12]) m.box(R, u, u + 0.02, 0.03, 1.85, Y - 0.02, Y + 0.004, of('concrete', 0x5a564d)); if (m.level > 1) for (const [u, o] of [[6.7, 0.9], [7.7, 0.3], [9.0, 1.1]]) m.box(R, u, u + 0.5, o, o + 0.45, Y - 0.02, Y + 0.008, of('concrete', 0x8b8679)); // its joints and covers
}

// The canopy over the main entrance: three thin posts, a bent rail, and the door set in the side of a porch of rough granite.
const STONE = { tones: [0x6f5f4b, 0x7d6c55, 0x635443, 0x8a7a62, 0x584b3d].map(lin), look: of('rubble', 0x6f604d) };
function entrance(m) {
  const fine = m.level > 1, O = 2.08, a = (o) => 8.5 - 0.19 * o, END = 22.7, g = R.across(EAST, 0, -1), at = (u, o) => R.at(u, o, 0), edge = (p, q) => { const A0 = at(...p), B0 = at(...q), l = Math.hypot(B0[0] - A0[0], B0[2] - A0[2]); return [new Frame(A0[0], A0[2], B0[0] - A0[0], B0[2] - A0[2]), l]; };
  m.flat(R, [[a(0), 0, 29.47], [END, 0, 29.47], [END, O, 29.47], [a(O), O, 29.47]], [0, 0, -1], of('render', 0xd6d8d2)); m.flat(R, [[a(0), -0.3, ROOF + 0.07], [END, -0.3, ROOF + 0.07], [END, O, ROOF + 0.07], [a(O), O, ROOF + 0.07]], [0, 0, 1], FELT);
  for (const [f, l] of [edge([a(0.3), 0.3], [a(O), O]), edge([a(O), O], [END, O]), edge([END, O], [END, 0])]) flatEaves(m, f, 0, l, { y: ROOF + 0.02, over: 0.02, deep: 0.28, up: 0.1, look: BOARD });
  // the porch: the door in its near side, granite outside it and along the front
  m.wall(g, { u0: 0, u1: 0.95, y0: FOOT, top: [[0, 29.5], [0.95, 29.5]], look: CREAM, holes: m.level > 0.5 ? [{ u0: 0.08, u1: 0.9, y0: 26.72, y1: 29.0, style: 'door', leaf: 'plank', paint: gloss(0x4a2f22, 'brown'), frame: gloss(0x5b3a2a, 'brown'), deep: 0.1, sill: false, step: false }] : [] }); plate(m, g, 0.04, 0.95, 29.1, 29.42, BLUE); if (fine) { m.box(g, 0.42, 0.64, -0.09, -0.06, 28.05, 28.4, PALE); }
  const line = (f, u0, u1) => { const w = { u0, u1, y0: FOOT, top: [[u0, 29.5], [u1, 29.5]], holes: [] }; if (fine) granite(m, f, w, 'coursed', { ...STONE, seed: 4, swell: 0 }); else m.wall(f, { ...w, look: STONE.look }); }; line(g, 0.95, 1.97); const [front, l] = edge([EAST, 1.97], [END, 1.97]); line(front, 0, l); m.wall(R.across(END, 0, 1), { u0: -1.97, u1: 0, y0: FOOT, top: [[-1.97, 29.5], [0, 29.5]], look: WHITE });
  pavement(m); m.box(R, 9.2, EAST, 0, 2.05, 26.3, 26.7, SLAB); if (m.level < 1) return;
  for (const [u, r] of [[8.75, 0.045], [11.5, 0.032], [14.25, 0.032]]) m.mesh.bar(R.at(u, 1.6, 26.5), R.at(u, 1.6, 29.5), r, { ...UPVC, whole: true }, fine ? 10 : 4);
  if (fine) { const P = [[8.75, 1.6, 27.6], [11.5, 1.6, 27.56], [14.25, 1.6, 27.58], [16.0, 1.62, 27.66], [17.4, 1.7, 27.84], [EAST, 1.78, 28.0]]; for (let i = 1; i < P.length; i++) m.mesh.bar(R.at(...P[i - 1]), R.at(...P[i]), 0.022, UPVC, 8); }
}

// The old block: two storeys under a hipped roof, its first floor one long band of white windows; and the lower wings behind it.
function oldBlock(m) {
  const HI = 32.35, U1 = 0.4, U0 = -15.2, D = 3.3, N = 12, some = m.level > 0.5, f = new Frame(Q.at(0, D, 0)[0], Q.at(0, D, 0)[2], ...Q.t), list = [];
  for (let i = 0; i < N; i++) { const b = -0.12 - 1.235 * i, a = b - 1.02; if (a > U0) list.push(pane(a, b, 31.05, 32.03, [(a + b) / 2], [0.58, 0.58], { ledge: undefined, frame: 0.055, ajar: i === 2 ? 1 : false, curtains: false })); }
  wall(m, f, U0, U1, HI - 0.05, GREY, list); if (some) { m.box(f, U0, U1, 0, 0.05, 30.9, 31.0, UPVC, { under: true }); m.box(f, U0, U1, 0, 0.16, 32.1, 32.3, BOARD, { under: true }); }
  const rear = Q.back(0, -3.9); wall(m, rear, -U1, -U0, HI - 0.05, WHITE, [...row(U1 - U0, 30.9, 32.0).map((h) => ({ ...h, u0: h.u0 - U1, u1: h.u1 - U1, style: { split: [0.5] } })), ...row(U1 - U0, 27.7, 29.0).map((h) => ({ ...h, u0: h.u0 - U1, u1: h.u1 - U1, style: { split: [0.5] } }))]);
  wall(m, Q.across(U1, 0, 1), -D, 3.9, HI - 0.05, GREY); wall(m, Q.across(U0, 0, -1), -3.9, D, HI - 0.05, GREY);
  // a roof, with a dark bed under its slates so that no light comes up between them
  const roof = ({ u0, u1, o0, o1, R: [p, q], top, eave, ...more }) => {
    hippedRoof(m, Q, { ...SLATES, over: 0.2, fascia: UPVC, hips: of('concrete', 0x5b5848), u0, u1, o0, o1, R: [p, q], top, eave, ...more }); const [l, r] = p[0] <= q[0] ? [p, q] : [q, p], [n, k] = p[1] >= q[1] ? [p, q] : [q, p], at = ([u, o], y) => [u, o, y - 0.07], E = [[u0, o0], [u1, o0], [u1, o1], [u0, o1]].map((c) => at(c, eave)), beds = { front: [[E[0], E[1], at(r, top), at(l, top)], [0, 1, 1]], back: [[E[2], E[3], at(l, top), at(r, top)], [0, -1, 1]], right: [[E[1], E[2], at(r[0] === l[0] ? k : r, top), at(r[0] === l[0] ? n : r, top)], [1, 0, 1]], left: [[E[3], E[0], at(r[0] === l[0] ? n : l, top), at(r[0] === l[0] ? k : l, top)], [-1, 0, 1]] };
    if (m.level > 1) for (const side of more.sides ?? ['front', 'right', 'back', 'left']) { const [pts, way] = beds[side]; m.flat(Q, pts.filter((v, i) => !i || v.some((w, j) => Math.abs(w - pts[i - 1][j]) > 1e-6)), way, of('slate', 0x35332c)); }
  }; roof({ u0: U0, u1: U1, o0: D, o1: -3.9, R: [[-14.3, 0], [0, 0]], top: 34.15, eave: HI, sides: ['front', 'back', 'left'], seed: 2 });
  { const g = Q.across(0, 0, 1), low = 32.24, run = Math.hypot(0.6, 34.15 - low); if (m.level > 2) slated(m, g, { left: (v) => (-3.5 * v) / run, right: (v) => (4.1 * v) / run, top: [0, 34.15], foot: [0.6, low], ...SLATES, seed: 3 }); m.flat(Q, [[-0.03, 0, 34.12], [0.57, 3.5, low - 0.03], [0.57, -4.1, low - 0.03]], [1, 0, 0.3], of('slate', 0x57534a)); m.box(Q, 0.35, 0.56, -4.1, 3.5, low - 0.16, low - 0.01, { ...UPVC, whole: true }, { under: true }); } // its steep end over the flat roof
  const block2 = (u0, u1, o0, o1, eave, holesOf = (l) => row(l, 27.7, 29.1)) => { const b = (k, p, q) => { const l = q - p; wall(m, k, p, q, eave - 0.03, WHITE, holesOf(l).map((h) => ({ ...h, u0: h.u0 + p, u1: h.u1 + p, style: { split: [0.5] } }))); }; b(new Frame(Q.at(0, o0, 0)[0], Q.at(0, o0, 0)[2], ...Q.t), u0, u1); b(Q.back(0, o1), -u1, -u0); b(Q.across(u1, 0, 1), -o0, -o1); b(Q.across(u0, 0, -1), o1, o0); };
  block2(-17.7, -10.5, 11.2, 3.3, 29.9); roof({ u0: -17.7, u1: -10.5, o0: 11.2, o1: 3.0, R: [[-14.1, 3.0], [-14.1, 9.0]], top: 32.2, eave: 29.9, sides: ['front', 'right', 'left'], seed: 12 });
  block2(-27.9, -14, 5.1, -2.1, 29.9); roof({ u0: -27.9, u1: -13.5, o0: 5.1, o1: -2.1, R: [[-26.6, 1.5], [-13.5, 1.5]], top: 32.5, eave: 29.9, sides: ['front', 'back', 'left'], seed: 22 });
  block2(-18.7, -11.5, -3.5, -11.8, 29.9); roof({ u0: -18.7, u1: -11.5, o0: -3.5, o1: -11.8, R: [[-15.1, -10.6], [-15.1, -3.0]], top: 32.5, eave: 29.9, sides: ['back', 'right', 'left'], seed: 32 });
  block2(-39.5, -34, 5.5, -3, 29.5); roof({ u0: -39.5, u1: -34, o0: 5.5, o1: -3, R: [[-36.75, -0.6], [-36.75, 3.1]], top: 30.6, eave: 29.5, seed: 42 });
  for (const [u0, u1, o0, o1] of [[-27.7, -17.7, 8.0, 5.1], [-33, -27.9, 4.3, -7.1], [-27.9, -18.7, -2.1, -5.5], [-11.5, -9, -3.9, -9.8]]) { block2(u0, u1, o0, o1, ROOF); m.flat(Q, [[u0, o0, ROOF + 0.06], [u1, o0, ROOF + 0.06], [u1, o1, ROOF + 0.06], [u0, o1, ROOF + 0.06]], [0, 0, 1], FELT); for (const [k, p, q] of [[new Frame(Q.at(0, o0, 0)[0], Q.at(0, o0, 0)[2], ...Q.t), u0, u1], [Q.back(0, o1), -u1, -u0], [Q.across(u1, 0, 1), -o0, -o1], [Q.across(u0, 0, -1), o1, o0]]) flatEaves(m, k, p, q, { y: ROOF + 0.02, over: 0.2, look: BOARD, spout: null }); }
}
export const MARYS_HOSPITAL = { 85826210: built(flatWing, signs, entrance, oldBlock) };
