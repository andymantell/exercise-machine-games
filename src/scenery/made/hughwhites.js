// Two white houses on the north side of Hugh Street, Hugh Town, across from the granite terrace: one with two dormers that break through its eaves and a flat-roofed back to the harbour (OpenStreetMap 992434326), and a plain one of three windows near the Parade (992434301).
// Streets sides from P1134 and P189, where both are seen aslant, so places along them are good to about 0.3 m; the back of the first from P24, from the air over the harbour; roofs from P92 and the laser survey. The second stands in line with the corner shop (iosshop.js) and was set again from P1134 with it. Heights are above mean sea level.
// D, E: u along each front from left to right, o out to the street. Judged: the first house's lower left window, and the back of the second.

import { LAYER } from '../textures.js';
import { lichen } from '../recipes.js';
import { hippedDormer } from '../kit.js';
import { between, built, gloss, of, paint } from '../kit/basics.js';
import { farPavement } from './hughpavements.js';
import { T } from './mumfords.js';
import { bentPipe, ovalSign } from '../kit/fittings.js';
import { turnedPot } from '../kit/chimneys.js';
import { hippedRoof } from '../kit/roofs.js';
import { roughJambs } from '../kit/walls.js';

const WHITE = of('render', 0xdcdcd8), PAINT = gloss(0xe9eae8), SLATE = paint(0x4d5155, LAYER.slate), GREY = paint(0x6b6e6e, LAYER.slate), BLACK = gloss(0x1a1b1d, 'black'), BROWN = gloss(0x2f2622, 'brown'), SILL = of('concrete', 0x77736b), MOSS = of('concrete', 0x6a6248), FELT = of('concrete', 0x6d7072), TAN = gloss(0xa99f86, 'cream'), SLAT = gloss(0x3c3936, 'black'), RUST = of('concrete', 0x5a463d), DARK = of('render', 0x15171a), STONE = paint(0x8a8172, LAYER.squared), CLAY = gloss(0x8f4a35, 'red', 200), FOOT = 2.6, NIGHT = paint(0x484a4c, LAYER.slate);
const SLATES = [0x4d5155, 0x565a5d, 0x45494d, 0x5e6060], GROWTH = [0x6f6a50, 0x7d7a62], GROWN = lichen({ ridge: 0.3, all: 0.15 });
const CLAYGREY = of('concrete', 0x77736a);
const D = between([232.3, -572.3], [241.2, -565.0]), E = between([252.59, -554.39], [260.25, -545.94]);

// Walls of a plain block between u0 and u1, back to front o0 to o1, those asked for, and nothing on top.
function walls(m, f, u0, u1, o0, o1, y0, y1, look, { rear = [], left = [], right = [], sides = 'blr' } = {}) {
  const g = f.back(0, o0), flip = (s, l) => l.map((h) => ({ ...h, u0: Math.min(s * h.u0, s * h.u1), u1: Math.max(s * h.u0, s * h.u1) })), L = f.across(u0, 0, -1), R = f.across(u1, 0, 1), flat = (a, b) => [[a, y1], [b, y1]];
  if (sides.includes('b')) m.wall(g, { u0: -u1, u1: -u0, y0, top: flat(-u1, -u0), look, holes: flip(-1, rear) }); if (sides.includes('l')) m.wall(L, { u0: o0, u1: o1, y0, top: flat(o0, o1), look, holes: left }); if (sides.includes('r')) m.wall(R, { u0: -o1, u1: -o0, y0, top: flat(-o1, -o0), look, holes: flip(-1, right) });
}
const lid = (m, f, u0, u1, o0, o1, y, look, edge = PAINT, drop = 0.14) => { m.flat(f, [[u0 - 0.08, o0 - 0.08, y], [u1 + 0.08, o0 - 0.08, y], [u1 + 0.08, o1, y], [u0 - 0.08, o1, y]], [0, 0, 1], look); if (m.level > 0.5) { m.box(f, u0 - 0.1, u1 + 0.1, o0 - 0.1, o0 - 0.04, y - drop, y + 0.03, edge, { under: true, back: true }); for (const [a, b] of [[u0 - 0.1, u0 - 0.04], [u1 + 0.04, u1 + 0.1]]) m.box(f, a, b, o0 - 0.1, o1, y - drop, y + 0.03, edge, { under: true, back: true }); } };

function dormered(m) {
  const { f, long: L } = D, eave = 8.42, top = 10.55, back = -6.7, deep = -3.3, fine = m.level > 1, slope = (o) => eave - o * ((top - eave) / -deep), sash = (c, w, y0, y1, more) => ({ u0: c - w / 2, u1: c + w / 2, y0, y1, style: { split: [], grid: [2, 2] }, make: 'sash', ajar: false, deep: 0.14, sill: false, paint: PAINT, ...more }), cut = (c) => ({ u0: c - 0.42, u1: c + 0.42, y0: 7.18, y1: eave, style: null, deep: 0.1, sill: false });
  const gap = (u0, u1, y1) => ({ u0, u1, y0: 3.15, y1, style: null, deep: 0.5, sill: false }), low = [sash(2.1, 0.8, 4.2, 5.7), sash(7.9, 0.8, 4.2, 5.7)], door = { u0: 4.55, u1: 5.4, y0: 3.3, y1: 5.45, style: 'door', leaf: 'panel', paint: BLACK, sill: false, deep: 0.16, step: false }, mid = sash(5.0, 0.72, 7.15, 8.2), pass = [gap(9.35, 10.15, 5.85), gap(10.72, 11.2, 5.6)];
  m.wall(f, { u0: 0, u1: L, y0: FOOT, top: [[0, eave], [L, eave]], look: WHITE, holes: [cut(2.1), cut(7.9), mid, ...low, door, ...pass] }); for (const c of [2.1, 7.9]) m.flat(f, [[c - 0.42, -0.1, 7.18], [c + 0.42, -0.1, 7.18], [c + 0.42, -0.1, eave], [c - 0.42, -0.1, eave]], [0, 1, 0], DARK);
  for (const h of pass) { m.flat(f, [[h.u0, -0.5, h.y0], [h.u1, -0.5, h.y0], [h.u1, -0.5, h.y1], [h.u0, -0.5, h.y1]], [0, 1, 0], DARK); if (fine) for (const [u, s] of [[h.u0, -1], [h.u1, 1]]) roughJambs(m, f, u, s, h.y0, h.y1, 7 + u, { out: 0.03, wide: [0.12, 0.28] }); }
  walls(m, f, 0, L, back, 0, FOOT, eave, WHITE);
  const R = [[2.6, deep], [L - 2.6, deep]]; hippedRoof(m, f, { u0: 0, u1: L, o0: 0, o1: back, R, top, eave, slate: SLATES, growth: GROWTH, grown: GROWN, over: 0.2, seed: 5, hips: SLATE, fascia: BLACK, notch: [2.1, 7.9].map((c) => [c - 0.53, c + 0.53]) });
  for (const c of [2.1, 7.9]) hippedDormer(m, f, 0, { a0: c - 0.72, a1: c + 0.72, u0: c - 0.52, u1: c + 0.52, y0: 7.18, step: eave + 0.02, eave: 8.98, rise: 0.5, glass: [c - 0.4, c + 0.4, 7.25, 8.82], roof: slope, look: PAINT, cheeks: WHITE, cover: SLATE, style: { split: [], grid: [2, 2] }, cap: SLATE, lip: 0.16 });
  if (fine) {
    for (const [a, b, y] of [...[2.1, 7.9].map((c) => [c - 0.5, c + 0.5, 7.18]), [4.56, 5.44, 7.15], ...low.map((h) => [h.u0 - 0.1, h.u1 + 0.1, 4.2])]) m.box(f, a, b, -0.1, 0.09, y - 0.07, y, SILL, { under: true });
    for (const u of [3.3, 6.5]) bentPipe(m, f, [[u - 0.35, 0.26, eave - 0.12], [u - 0.1, 0.24, eave - 0.24], [u, 0.08, eave - 0.5], [u, 0.08, 3.2]], BLACK, 0.045);
    m.box(f, 3.75, 6.1, 0, 0.55, 6.05, 6.15, PAINT, { under: true }); m.box(f, 3.75, 6.1, 0, 0.5, 5.97, 6.05, SILL, { under: true }); for (const u of [4.0, 5.85]) m.box(f, u - 0.03, u + 0.03, 0, 0.4, 5.75, 5.97, PAINT, { under: true }); m.box(f, 4.45, 5.5, 0, 0.2, FOOT, 3.3, SILL);
    m.mesh.bar(f.at(7.15, 0.02, 6.62), f.at(7.15, 0.85, 6.62), 0.018, BLACK, 5); for (const h of [f.across(7.16, 0, 1), f.across(7.14, 0, -1)]) { const s = Math.abs(h.at(0.5, 0, 0)[0] - f.at(7.15, 0.5, 0)[0]) < 0.1 ? 1 : -1; ovalSign(m, h, 0.5 * s, 0.005, 6.28, [0.58, 0.58], { face: gloss(0x3f9fce, 'blue'), rim: gloss(0xbfe0ee, 'blue') }); } // the blue shop sign
  }
  // the back: a white block under a flat roof gone to moss, with one broad window to the harbour (P24)
  const B = [5.0, 10.6, -16.9], y = 9.0; walls(m, f, B[0], B[1], B[2], back, FOOT, y, WHITE, { rear: [{ u0: 6.5, u1: 9.8, y0: 6.95, y1: 8.45, style: { split: [], curtains: false }, make: 'casement', paint: TAN, sill: false, deep: 0.1, ajar: false }] }); lid(m, f, B[0], B[1], B[2], back + 0.6, y + 0.06, MOSS);
  m.box(f, 7.1, 7.75, -9.4, -8.8, 8.8, 10.1, WHITE, { back: true }); m.box(f, 7.03, 7.82, -9.47, -8.73, 10.1, 10.2, SILL, { back: true, under: true }); for (const u of [7.28, 7.57]) turnedPot(m, f, u, -9.1, [[0.11, 10.18], [0.1, 10.5], [0.12, 10.54], [0.01, 10.52]], CLAY);
  if (fine) m.mesh.bar(f.at(7.42, -9.4, 9.9), f.at(7.42, -9.4, 12.6), 0.02, gloss(0x8d9194), 5); // an aerial
  // beside it a slated range with a box window under its eave, and a low shed roofed in rusty sheets with two dark doors
  walls(m, f, 1.6, B[0], -9.0, back, FOOT, 8.95, WHITE, { sides: 'bl' }); hippedRoof(m, f, { u0: 1.6, u1: B[0], o0: -5.5, o1: -9.0, R: [[3.3, -4.2], [3.3, -7.3]], top: 10.0, eave: 8.95, slate: SLATES, growth: GROWTH, grown: GROWN, seed: 9, hips: SLATE, sides: ['right', 'back', 'left'], fascia: PAINT });
  m.box(f, 2.0, 4.6, -9.55, -9.0, 7.2, 8.86, PAINT, { back: true, under: true }); const g = f.back(0, -9.55); m.window(g, 0.005, { u0: -4.45, u1: -2.15, y0: 7.45, y1: 8.6, style: { split: [0.27, 0.73], grid: [1, 2] }, make: 'casement', paint: PAINT, ajar: false }); m.box(f, 1.85, 4.75, -9.75, -9.0, 8.84, 8.95, PAINT, { back: true, under: true });
  const doors = [[3.6, 4.5], [1.5, 2.4]].map(([a, b]) => ({ u0: a, u1: b, y0: 3.15, y1: 5.1, style: 'door', leaf: 'boards', paint: BLACK, sill: false, deep: 0.1, step: false })); walls(m, f, 0.5, B[0], -16.6, -12.2, FOOT, 5.75, WHITE, { rear: doors, sides: 'bl' }); m.flat(f, [[0.4, -16.8, 5.72], [B[0], -16.8, 5.72], [B[0], -12.1, 6.1], [0.4, -12.1, 6.1]], [0, 0, 1], RUST); m.flat(f, [[0.5, -12.2, 5.7], [0.5, -16.6, 5.7], [0.5, -12.2, 6.08]], [-1, 0, 0], WHITE);
  walls(m, f, 0.5, B[0], -12.2, -9.0, FOOT, 6.1, WHITE, { sides: 'l' }); m.flat(f, [[0.5, -12.2, 6.1], [B[0], -12.2, 6.1], [B[0], -9.0, 6.1], [0.5, -9.0, 6.1]], [0, 0, 1], FELT);
  // the terrace above it, behind a fence of dark slats
  if (fine) { for (const u of [0.6, 2.05, 3.5, 4.9]) m.box(f, u - 0.05, u + 0.05, -12.2, -12.1, 6.1, 7.15, SLAT, { back: true }); for (let y = 6.2; y < 7.1; y += 0.16) { m.box(f, 0.55, 4.95, -12.24, -12.2, y, y + 0.1, SLAT, { back: true, under: true }); m.box(f, 0.55, 0.59, -12.2, -9.0, y, y + 0.1, SLAT, { back: true, under: true }); } }
  else { m.box(f, 0.55, 4.95, -12.24, -12.2, 6.1, 7.1, SLAT, { back: true }); m.box(f, 0.55, 0.59, -12.2, -9.0, 6.1, 7.1, SLAT, { back: true }); }
  m.box(f, 0.02, 0.5, -3.9, -2.7, 8.3, 10.7, WHITE, { back: true }); m.box(f, -0.05, 0.57, -3.97, -2.63, 10.7, 10.8, SILL, { back: true, under: true }); // the tall white stack at the end
  walls(m, f, B[1], 11.9, -12.2, -8.4, FOOT, 5.9, WHITE, { rear: [{ u0: 11.0, u1: 11.6, y0: 4.9, y1: 5.5, style: 'one' }], sides: 'br' }); m.flat(f, [[B[1], -12.4, 6.9], [12.05, -12.4, 5.85], [12.05, -8.3, 5.85], [B[1], -8.3, 6.9]], [0.6, 0, 1], GREY); for (const [o, s] of [[-12.2, -1], [-8.4, 1]]) m.flat(f, [[B[1], o, 5.9], [11.9, o, 5.9], [B[1], o, 6.9]], [0, s, 0], WHITE);
  m.wall(f, { u0: B[1], u1: 11.9, o: -8.4, y0: FOOT, top: [[B[1], 5.9], [11.9, 5.9]], look: WHITE });
}

function plain(m) {
  const { f, long: L } = E, eave = 7.85, back = -5.5, top = 10.0, mid = -2.85, fine = m.level > 1, hole = (c, w, y0, y1, more) => ({ u0: c - w / 2, u1: c + w / 2, y0, y1, style: { split: [], grid: [1, 2] }, make: 'sash', ajar: false, deep: 0.2, sill: false, paint: BROWN, ...more });
  const holes = [hole(2.87, 0.85, 6.45, 7.72), hole(5.68, 0.85, 6.45, 7.72), hole(8.39, 0.85, 6.45, 7.72), hole(2.87, 0.9, 4.06, 5.4), hole(8.37, 0.9, 4.06, 5.4), { u0: 5.25, u1: 6.09, y0: 3.3, y1: 5.4, style: 'door', leaf: 'panel', paint: BROWN, sill: false, deep: 0.22, step: false }];
  m.wall(f, { u0: 0, u1: L, y0: FOOT, top: [[0, eave], [L, eave]], look: WHITE, holes }); m.wall(f.back(0, back), { u0: -L, u1: 0, y0: FOOT, top: [[-L, eave], [0, eave]], look: WHITE, holes: [{ u0: -3.4, u1: -2.5, y0: 6.3, y1: 7.4, style: { split: [], grid: [2, 2] }, make: 'sash', deep: 0.1 }] });
  for (const [u, w] of [[0, -1], [L, 1]]) { const g = f.across(u, 0, w), s = w < 0 ? 1 : -1, line = [[s * back, eave], [s * mid, top - 0.03], [0, eave]].sort((p, q) => p[0] - q[0]); m.wall(g, { u0: line[0][0], u1: line[2][0], y0: FOOT, top: line, look: WHITE }); }
  m.roof(f, { u0: -0.05, u1: L + 0.05, mid, ridge: top, front: [0, eave], back: [back, eave], cover: NIGHT, eaves: 0.14, spout: PAINT, gutter: true, tiles: CLAYGREY });
  if (fine) { for (const h of holes) if (h.make) m.box(f, h.u0 - 0.1, h.u1 + 0.1, -0.15, 0.09, h.y0 - 0.07, h.y0, SILL, { under: true }); m.box(f, 5.2, 6.14, -0.2, 0.1, FOOT, 3.3, SILL); m.box(f, 0, L, 0, 0.05, eave - 0.14, eave, PAINT, { under: true }); m.skylight(f, { u0: 6.2, u1: 6.9, mid, ridge: top, o: 0, y: eave, from: 0.35, to: 0.65 }); }
  // the stone stack at the far end: a slab, a tall ringed pot with a cap and two short ones
  m.box(f, 0.02, 0.72, mid - 0.62, mid + 0.62, 9.0, 11.2, STONE, { back: true }); m.box(f, -0.08, 0.82, mid - 0.72, mid + 0.72, 11.2, 11.3, SILL, { back: true, under: true }); m.box(f, 0.05, 0.69, mid - 0.58, mid + 0.58, 11.3, 11.38, SILL, { back: true });
  turnedPot(m, f, 0.37, mid + 0.36, [[0.15, 11.36], [0.14, 11.42], [0.12, 11.5], [0.11, 11.86], [0.13, 11.88], [0.13, 11.92], [0.11, 11.94], [0.16, 12.0], [0.17, 12.06], [0.1, 12.14], [0.01, 12.17]], CLAY); for (const o of [-0.05, -0.4]) turnedPot(m, f, 0.37, mid + o, [[0.13, 11.36], [0.12, 11.58], [0.13, 11.6], [0.01, 11.56]], CLAY);
  m.flat(f, [[-0.1, -0.05, 3.285], [-0.1, 0.95, 3.285], [9.5, 0.12, 3.285], [9.5, -0.05, 3.285]], [0, 0, 1], of('concrete', 0x8a867f)); // the pavement, up to the wall where it bends back
  // behind it: a low slated part, and a long felted one down the side, white
  walls(m, f, 4.7, L, -8.7, back, FOOT, 7.6, WHITE, { rear: [{ u0: 5.6, u1: 6.8, y0: 5.9, y1: 6.9, style: 'pair' }] }); m.flat(f, [[4.6, -8.85, 7.58], [L + 0.05, -8.85, 7.58], [L + 0.05, back, 8.5], [4.6, back, 8.5]], [0, 0, 1], NIGHT); for (const [u, s] of [[4.7, -1], [L, 1]]) m.flat(f, [[u, -8.7, 7.6], [u, back, 7.6], [u, back, 8.5]], [s, 0, 0], WHITE); m.flat(f, [[4.7, back, eave - 0.2], [L, back, eave - 0.2], [L, back, 8.5], [4.7, back, 8.5]], [0, 1, 0], WHITE); m.flat(f, [[4.6, back + 0.02, 8.5], [L + 0.05, back + 0.02, 8.5], [L + 0.05, back + 0.02, 8.42], [4.6, back + 0.02, 8.42]], [0, 1, 0], GREY);
  walls(m, f, 8.6, L, -17.3, -8.7, FOOT, 6.0, WHITE, { rear: [{ u0: 8.7, u1: 9.8, y0: 4.2, y1: 5.3, style: 'pair' }], left: [[-15.8, -14.6], [-12.4, -11.2]].map(([a, b]) => ({ u0: a, u1: b, y0: 4.2, y1: 5.3, style: 'pair' })) }); lid(m, f, 8.6, L, -17.3, -8.7, 6.05, of('concrete', 0x3a3f45));
}

export const HUGH_WHITES = { 992434326: built(dormered, (m) => farPavement(m, T, 5, 15)), 992434301: built(plain, (m) => farPavement(m, T, 0, 5, 0.3)) };
