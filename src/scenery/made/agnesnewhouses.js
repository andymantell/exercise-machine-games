// Three new houses round one yard at Higher Town, St Agnes (P499, with P88 from the air; OpenStreetMap 234965138, 883614030, 234965137): a white rendered house of two storeys under slates with a gabled porch, a wing
// joined to it under bright red tiles with a tall sage-green window, and a long white bungalow across the yard. The photograph's camera and the three houses were solved together with the laser survey.
// The dry stone walls with turf on them, the gate, fence, quad bike and trailer in the yard are P499's too. The name boards over the doors can't be read on it, so they carry no words.
// Not seen, so judged: every back wall and the low parts behind, from the map's outline and the survey; the rooms; the yard beyond the walls.
// Each house has its own frame: u along its front from the left as one faces it, o out to the yard; heights are above mean sea level.
import { HALL, block, boulder, chance, glazing, ridge, rolltiles, timber } from '../kit.js';
import { LAYER } from '../textures.js';
import { Frame, lin } from '../parts.js';
import { noise, sheet } from '../hewn.js';
import { BRAMBLE, frond, mound } from '../thicket.js';
import { leafy } from '../../app/air.js';
import { plant } from '../garden.js';
import OWN from './own.gen.js';
import { built as make, gloss, of, xz } from '../kit/basics.js';
import { cowledStack as stack } from '../kit/chimneys.js';
import { glazedPorch as porch } from '../kit/porches.js';
import { mortarVerge as verge, ridgeFinial as finial, simpleSlope as slope, slateVent as vent, sunPanels as solar } from '../kit/roofs.js';
import { smoothBand as dress } from '../kit/windows.js';
import { swanPipe as spout } from '../kit/fittings.js';
import { turfWall as field } from '../kit/yardwalls.js';
import { tyre } from '../kit/furniture.js';

const S = new Frame(-1717.86, 1772.472, 4.895, 6.903), R = new Frame(-1723.099, 1764.86, 5.342, 7.37), B = new Frame(-1741.08, 1777.677, 12.25, -8.59), LS = 8.423, LR = 9.323, LB = 14.984;
const leaf = (hex) => ({ layer: LAYER.render, color: lin(hex).map((v, i) => v * leafy[i] * 1.15) });
const WALL = of('render', 0xf1eee6), BAND = of('render', 0xfaf8f3), WHITE = gloss(0xf6f6f2), SAGE = gloss(0xa3a78a, 'sage'), BLACK = gloss(0x1c1d1f, 'black'), SLATES = of('slate', 0x63686a), CLAY = of('render', 0xb85538), FAR_TILES = of('pantile', 0xc2593a), TIN = of('sheet', 0x3a444c);
const tiles = [0xc65a38, 0xcf6540, 0xbb5032, 0xd26c48].map(lin);
const wash = (look, k) => ({ ...look, color: look.color.map((v) => v * k) });

const sash = (u0, u1, y0, y1, more) => ({ u0, u1, y0, y1, style: { split: [], grid: [2, 2] }, make: 'sash', paint: WHITE, frame: 0.07, deep: 0.08, ajar: false, sill: false, ...more }), lights = (u0, u1, y0, y1, split = [], more) => ({ u0, u1, y0, y1, style: { split }, make: 'casement', paint: WHITE, frame: 0.06, deep: 0.08, ajar: false, sill: false, ...more });


const SR = { mid: -3.1, top: 26.38, e: 0.17, y: 23.94 }; // the white house's roof: its ridge, and its eaves as far out as the gutter hangs
function tall(m) {
  const f = S, W = -6.2, some = m.level > 0.5, fine = m.level > 1, fall = (SR.top - SR.y) / (SR.e - SR.mid), at = (o) => SR.top - Math.abs(o - SR.mid) * fall - 0.05, y0 = 19.0, hole = (h) => (!some ? [] : m.level > 1 ? h : h.map((w) => ({ ...w, deep: 0.02 })));
  const front = [sash(1.38, 2.27, 22.65, 23.72), sash(6.02, 6.92, 22.65, 23.72), sash(1.4, 2.29, 20.4, 21.52), sash(5.97, 6.87, 20.4, 21.52)]; m.wall(f, { u0: 0, u1: LS, y0, top: [[0, at(0)], [LS, at(0)]], look: WALL, holes: hole(front) }); front.forEach((h) => dress(m, f, h));
  const gable = [[-W, at(W)], [-SR.mid, SR.top - 0.06], [0, at(0)]]; m.wall(f.across(LS, 0, 1), { u0: 0, u1: -W, y0, top: [...gable].reverse().map(([n, y]) => [n, y]), look: WALL }); m.wall(f.across(0, 0, -1), { u0: W, u1: 0, y0, top: gable.map(([n, y]) => [-n, y]), look: WALL }); m.wall(f.back(0, W), { u0: -LS, u1: 0, y0, top: [[-LS, at(W)], [0, at(W)]], look: WALL, holes: hole([sash(-7.3, -6.4, 22.65, 23.72), sash(-2.3, -1.4, 22.65, 23.72)]) });
  const A = -0.07, Z = LS + 0.07, back = 2 * SR.mid - SR.e; slope(m, f, A, Z, [SR.mid, SR.top], [SR.e, SR.y], { seed: 3 }); slope(m, f, A, Z, [SR.mid, SR.top], [back, SR.y], { seed: 7 }); if (fine) ridge(m, f, 0.9, LS - 0.9, SR.mid, SR.top + 0.05, fall, CLAY, { r: 0.1, long: 0.45 }); else m.box(f, 0.9, LS - 0.9, SR.mid - 0.09, SR.mid + 0.09, SR.top - 0.05, SR.top + 0.06, CLAY, { back: true });
  for (const [g, k] of [[f.across(LS, 0, 1), -1], [f.across(0, 0, -1), 1]]) verge(m, g, [[k * SR.e, SR.y], [k * SR.mid, SR.top], [k * back, SR.y]], 0.06, 0.075);
  vent(m, f, 2.75, SR.mid, SR.top + 0.1); vent(m, f, 5.15, SR.mid, SR.top + 0.1); solar(m, f, 2.95, 5.4, [SR.mid, SR.top], [SR.e, SR.y], 0.6, 2.85); stack(m, f, LS - 0.92, LS, -3.6, -2.6, 25.3, 26.72, 27.02); stack(m, f, 0, 0.92, -3.6, -2.6, 25.3, 26.72, 27.02); spout(m, f, 0.2, 0, 19.4, SR.y - 0.08, SR.e + 0.05);
  porch(m, f, { a: 3.2, b: 5.5, out: 1.45, y0: 19.5, dwarf: 20.35, eave: 21.55, top: 22.68, door: [3.95, 4.85], panes: [[3.31, 3.86], [4.94, 5.39]], side: true, plate: [4.12, 4.78, 21.6, 21.74] });
  // behind: a low lean-to where the map has one
  const p = [3.2, 5.96, -7.6]; m.wall(f.back(0, p[2]), { u0: -p[1], u1: -p[0], y0, top: [[-p[1], 21.6], [-p[0], 21.6]], look: WALL, holes: hole([lights(-5.2, -4.0, 20.5, 21.4, [0.5])]) }); for (const [u, w] of [[p[0], -1], [p[1], 1]]) { const k = w > 0 ? -1 : 1, q = [[k * W, 22.3], [k * p[2], 21.6]].sort((x, y) => x[0] - y[0]); m.wall(f.across(u, 0, w), { u0: q[0][0], u1: q[1][0], y0, top: q, look: WALL }); } m.flat(f, [[p[0] - 0.08, W, 22.36], [p[1] + 0.08, W, 22.36], [p[1] + 0.08, p[2] - 0.15, 21.6], [p[0] - 0.08, p[2] - 0.15, 21.6]], [0, -0.5, 1], { ...SLATES, whole: true });
}

const RR = { mid: -3.2, top: 25.78, e: 0.17, y: 23.33 };
function wing(m) {
  const f = R, some = m.level > 0.5, fine = m.level > 1, near = m.level > 2, fall = (RR.top - RR.y) / (RR.e - RR.mid), A = 0.27, W = -6.5, D = -9.2, N = 1.35, at = (o) => RR.top - Math.abs(o - RR.mid) * fall - 0.05, y0 = 18.9, yw = at(W), yd = 22.0, hole = (h) => (!some ? [] : m.level > 1 ? h : h.map((w) => ({ ...w, deep: 0.02 })));
  const small = { u0: 6.25, u1: 7.95, y0: 22.45, y1: 23.05 }, low = { u0: 6.25, u1: 7.95, y0: 20.15, y1: 21.42 }, big = { u0: 1.85, u1: 5.0, y0: 19.55, y1: 23.05 }, sage = (w, split) => (fine ? { ...w, style: null, deep: 0.09, sill: false } : lights(w.u0, w.u1, w.y0, w.y1, split, { paint: SAGE }));
  m.wall(f, { u0: A, u1: LR, y0, top: [[A, at(0)], [LR, at(0)]], look: WALL, holes: hole([sage(small, [0.25, 0.5, 0.75]), sage(low, [0.25, 0.5, 0.75]), sage(big, [0.17, 0.33, 0.5, 0.67, 0.83])]) });
  if (fine) { // tall lights in sage paint: six over a boarded band over six, two of them doors
    const o = -0.07, flat = (w, y) => [[w.u0, y], [w.u1, y]], cut = (w, n) => Array.from({ length: n - 1 }, (_, i) => w.u0 + ((w.u1 - w.u0) * (i + 1)) / n); dress(m, f, small, 0, 0); dress(m, f, low, 0, 0); glazing(m, f, o, { ...small, top: flat(small, small.y1), at: cut(small, 4), look: SAGE, w: 0.06, seed: HALL }); glazing(m, f, o, { ...low, top: flat(low, low.y1), at: cut(low, 4), look: SAGE, w: 0.06, seed: HALL }); for (const u of [low.u0 + 0.06, low.u0 + 0.37]) m.box(f, u, u + 0.03, o, o + 0.045, low.y0 + 0.05, low.y1 - 0.05, SAGE);
    glazing(m, f, o, { u0: big.u0, u1: big.u1, y0: 21.83, top: flat(big, big.y1), at: cut(big, 6), look: SAGE, w: 0.07, seed: HALL }); block(m, f, big.u0, big.u1, o - 0.03, o + 0.045, 21.42, 21.83, SAGE, { c: 0.008 }); m.box(f, big.u0, big.u1, o, o + 0.07, 21.42, 21.47, SAGE, { under: true }); m.box(f, big.u0, big.u1, o, o + 0.07, 21.77, 21.83, SAGE, { under: true });
    glazing(m, f, o, { u0: big.u0, u1: big.u1, y0: 19.55, top: flat(big, 21.42), at: [2.33, 2.5, 3.0, 3.5, 4.08, 4.16, 4.75], rails: [20.3], look: SAGE, w: 0.065, seed: HALL }); if (near) { for (const u of [4.1, 4.19]) { block(m, f, u - 0.014, u + 0.014, o + 0.02, o + 0.032, 20.4, 20.62, of('sheet', 0xb9bcbc), { c: 0.003 }); m.mesh.bar(f.at(u, o + 0.07, 20.55), f.at(u + (u > 4.15 ? 0.1 : -0.1), o + 0.07, 20.55), 0.009, of('sheet', 0xb9bcbc), 7); } block(m, f, 5.3, 5.56, 0, 0.02, 20.2, 20.34, of('slate', 0x5a5e61), { c: 0.005 }); }
  }
  else if (some) m.box(f, big.u0, big.u1, -0.02, 0.03, 21.42, 21.83, SAGE, {});
  const L = f.across(A, 0, -1); m.wall(L, { u0: W, u1: 0, y0, top: [[W, yw], [RR.mid, RR.top - 0.06], [0, at(0)]], look: WALL }); m.wall(f.across(LR, 0, 1), { u0: 0, u1: -W, y0: 23, top: [[0, at(0)], [-RR.mid, RR.top - 0.06], [-W, yw]], look: WALL }); m.wall(f.across(LR, 0, 1), { u0: -W, u1: -D, y0, top: [[-W, yw], [-D, yd]], look: WALL }); m.wall(f.across(N, 0, -1), { u0: D, u1: W, y0, top: [[D, yd], [W, yw]], look: WALL });
  m.wall(f.back(0, W), { u0: -N, u1: -A, y0, top: [[-N, yw], [-A, yw]], look: WALL }); m.wall(f.back(0, D), { u0: -LR, u1: -N, y0, top: [[-LR, yd], [-N, yd]], look: WALL, holes: hole([lights(-7.6, -6.0, 20.6, 21.6, [0.33, 0.67]), lights(-4.0, -2.8, 20.6, 21.6, [0.5])]) });
  slope(m, f, A - 0.07, LR - 0.02, [RR.mid, RR.top], [RR.e, RR.y], { clay: true, seed: 5 }); slope(m, f, A - 0.07, LR - 0.02, [RR.mid, RR.top], [W - 0.06, at(W - 0.06) + 0.05], { clay: true, seed: 9 }); { const q = [[N - 0.07, W, yw + 0.05], [LR, W, yw + 0.05], [LR, D - 0.17, yd + 0.02], [N - 0.07, D - 0.17, yd + 0.02]]; if (fine) rolltiles(m, f, { u0: N - 0.07, u1: LR, mid: W, ridge: yw + 0.05, o: D - 0.17, y: yd + 0.02, wide: 0.3, rolls: 1, high: 0.036, tones: tiles, far: FAR_TILES, seed: 13 }); else m.flat(f, q, [0, -0.5, 1], { ...FAR_TILES, whole: true }); }
  if (fine) ridge(m, f, A - 0.07, LR - 0.05, RR.mid, RR.top + 0.06, fall, CLAY, { r: 0.1, long: 0.45 }); verge(m, L, [[W - 0.06, at(W - 0.06) + 0.05], [RR.mid, RR.top + 0.03], [RR.e, RR.y + 0.03]], 0.07, 0.075, BAND); finial(m, f, A + 0.06, RR.mid, RR.top + 0.1); vent(m, f, 2.9, RR.mid, RR.top + 0.11); vent(m, f, 7.0, RR.mid, RR.top + 0.11); solar(m, f, 2.2, 4.6, [RR.mid, RR.top], [RR.e, RR.y], 0.35, 2.6); spout(m, f, A + 0.08, 0, 19.4, RR.y - 0.08, RR.e + 0.05);
}

const BR = { mid: -2.81, top: 23.17, e: 0.17, y: 20.9 };
function bungalow(m) {
  const f = B, some = m.level > 0.5, fine = m.level > 1, fall = (BR.top - BR.y) / (BR.e - BR.mid), W = -5.62, at = (o) => BR.top - Math.abs(o - BR.mid) * fall - 0.05, y0 = 17.9, hole = (h) => (!some ? [] : m.level > 1 ? h : h.map((w) => ({ ...w, deep: 0.02 }))), pair = (u0, u1) => lights(u0, u1, 19.5, 20.75, [0.5], { style: { split: [0.5], grid: [1, 2] } });
  const front = [pair(11.5, 12.55), pair(3.2, 4.3)]; m.wall(f, { u0: 0, u1: LB, y0, top: [[0, at(0)], [LB, at(0)]], look: WALL, holes: hole(front) }); front.forEach((h) => dress(m, f, h)); const gable = [[0, at(0)], [-BR.mid, BR.top - 0.06], [-W, at(W)]];
  m.wall(f.across(LB, 0, 1), { u0: 0, u1: -W, y0, top: gable, look: WALL }); m.wall(f.across(0, 0, -1), { u0: W, u1: 0, y0, top: gable.map(([n, y]) => [-n, y]).reverse(), look: WALL }); m.wall(f.back(0, W), { u0: -LB, u1: 0, y0, top: [[-LB, at(W)], [0, at(W)]], look: WALL, holes: hole([pair(-13.4, -12.3), pair(-4.4, -3.3)]) });
  const back = 2 * BR.mid - BR.e; slope(m, f, -0.07, LB + 0.07, [BR.mid, BR.top], [BR.e, BR.y], { seed: 11 }); slope(m, f, -0.07, LB + 0.07, [BR.mid, BR.top], [back, BR.y], { seed: 17 }); if (fine) ridge(m, f, -0.06, LB + 0.06, BR.mid, BR.top + 0.05, fall, CLAY, { r: 0.1, long: 0.45 }); else m.box(f, 0, LB, BR.mid - 0.09, BR.mid + 0.09, BR.top - 0.05, BR.top + 0.06, CLAY, { back: true });
  for (const [g, k] of [[f.across(LB, 0, 1), -1], [f.across(0, 0, -1), 1]]) verge(m, g, [[k * BR.e, BR.y], [k * BR.mid, BR.top], [k * back, BR.y]], 0.06, 0.075); finial(m, f, LB - 0.06, BR.mid, BR.top + 0.09); spout(m, f, LB - 0.12, 0, 18.4, BR.y - 0.08, BR.e + 0.05);
  if (some) m.box(f, 0, LB, 0, 0.012, y0, 18.5, of('brick', 0xa4593f), {}); // a foot of red brick
  porch(m, f, { a: 7.0, b: 9.4, out: 1.2, y0: 18.45, dwarf: null, eave: 20.62, top: 21.95, door: [7.35, 8.3], panes: [[8.39, 8.8], [8.8, 9.29]], wide: 0.42, side: false, plate: [7.55, 8.1, 20.6, 20.72] });
  // behind, lower: a porch and a store at the far end, from the map
  for (const [a, b, o0, o1, e, t] of [[6.95, 9.5, W, -8.05, 20.5, 21.3], [LB, 19.2, -3.95, -6.1, 20.4, 21.0]]) { const g = f.back(0, o1); m.wall(g, { u0: -b, u1: -a, y0, top: [[-b, e], [-a, e]], look: WALL }); m.wall(f.across(b, 0, 1), { u0: -o0, u1: -o1, y0, top: [[-o0, t], [-o1, e]], look: WALL }); m.wall(f.across(a, 0, -1), { u0: o1, u1: o0, y0, top: [[o1, e], [o0, t]], look: WALL }); if (o0 > W) m.wall(new Frame(...xz(f, 0, o0), ...f.t), { u0: a, u1: b, y0, top: [[a, t], [b, t]], look: WALL }); m.flat(f, [[a - 0.05, o0 + 0.1, t + 0.06], [b + 0.1, o0 + 0.1, t + 0.06], [b + 0.1, o1 - 0.12, e + 0.02], [a - 0.05, o1 - 0.12, e + 0.02]], [0, -0.35, 1], { ...SLATES, whole: true }); if (some) m.box(f, a, b + 0.1, o1 - 0.15, o1 - 0.11, e - 0.14, e + 0.03, BLACK, { under: true, back: true }); }
}

// ---- The yard
const G = new Frame(0, 0, 1, 0); // G: the map's own metres, u along x, o along z
const WOOD = (f, k = 1, way = 'u') => wash(timber(f, 0x73654c, way, 5), k);
// The five-barred gate to the right of the yard between its two great posts, with braces in a V, and the post and rail fence beyond.
function gate(m) {
  const P = [-1718.69, 1788.25], Q = [-1717.72, 1791.3], g = new Frame(...Q, P[0] - Q[0], P[1] - Q[1]), l = Math.hypot(P[0] - Q[0], P[1] - Q[1]), fine = m.level > 1, y = 19.25, post = (u, o, w, top) => { block(m, g, u - w, u + w, o - w, o + w, y - 0.4, top - 0.05, WOOD(g, 0.95, 'y'), { back: true, c: fine ? 0.012 : 0.003 }); m.flat(g, [[u - w, o + w, top - 0.05], [u + w, o + w, top - 0.05], [u, o, top]], [0, 1, 1], WOOD(g)); m.flat(g, [[u + w, o - w, top - 0.05], [u - w, o - w, top - 0.05], [u, o, top]], [0, -1, 1], WOOD(g)); m.flat(g, [[u + w, o + w, top - 0.05], [u + w, o - w, top - 0.05], [u, o, top]], [1, 0, 1], WOOD(g)); m.flat(g, [[u - w, o - w, top - 0.05], [u - w, o + w, top - 0.05], [u, o, top]], [-1, 0, 1], WOOD(g)); };
  if (m.level < 1) { m.box(g, 0, l, -0.03, 0.03, 19.5, 20.2, WOOD(g), { back: true }); return; } post(0, 0, 0.11, 20.42); post(l, 0, 0.1, 20.4); const rail = (a, b, h, w = 0.055, o = 0) => m.box(g, a, b, o - 0.02, o + 0.02, h - w, h + w, WOOD(g, 0.9 + 0.2 * chance(h * 9 + a)), { under: true, back: true });
  for (const h of [19.36, 19.52, 19.7, 19.9]) rail(0.16, l - 0.14, h, 0.042); rail(0.16, l - 0.14, 20.17, 0.055); m.box(g, 0.16, 0.25, -0.035, 0.035, 19.3, 20.24, WOOD(g, 1, 'y'), { under: true, back: true }); m.box(g, l - 0.22, l - 0.14, -0.035, 0.035, 19.3, 20.24, WOOD(g, 1, 'y'), { under: true, back: true });
  if (fine) { const mid = l / 2; for (const [a, b] of [[[0.3, 20.1], [mid - 0.05, 19.36]], [[l - 0.28, 20.1], [mid + 0.05, 19.36]]]) for (const o of [0.03, -0.03]) { const w = 0.045; m.flat(g, [[a[0], o, a[1] - w], [b[0], o, b[1] - w], [b[0], o, b[1] + w], [a[0], o, a[1] + w]], [0, o, 0], WOOD(g, 0.92)); m.flat(g, [[a[0], o, a[1] + w], [b[0], o, b[1] + w], [b[0], 0, b[1] + w], [a[0], 0, a[1] + w]], [0, 0, 1], WOOD(g)); } m.box(g, mid - 0.04, mid + 0.04, 0.02, 0.045, 19.3, 20.2, WOOD(g, 0.9, 'y'), { back: true }); m.mesh.bar(g.at(l - 0.05, 0.04, 20.17), g.at(l - 0.75, 0.032, 20.17), 0.016, of('sheet', 0x777a7a), 5); }
  const h = new Frame(...Q, 3.3, 1.5); for (let i = 1; i < 4; i++) { const u = i * 1.75; m.box(h, u - 0.06, u + 0.06, -0.05, 0.05, y - 0.4, 20.3, WOOD(h, 0.9, 'y'), { back: true }); } for (const e of [19.55, 19.85, 20.17]) m.box(h, 0.1, 5.3, 0.05, 0.085, e - 0.05, e + 0.05, WOOD(h, 0.95), { under: true, back: true });
}
// Boards of new larch upright behind the red-tiled wing.
function behind(m) {
  const g = new Frame(-1730.9, 1759.42, 7.8, -0.32), l = 7.8, fine = m.level > 1; if (fine) for (let i = 0, n = Math.round(l / 0.15); i < n; i++) m.box(g, (i * l) / n + 0.004, ((i + 1) * l) / n - 0.004, -0.01 + 0.012 * (i % 2), 0.012 + 0.012 * (i % 2), 18.9, 20.72 + 0.015 * chance(i), wash(timber(g, 0xc69a68, 'y', i % 5), 0.86 + 0.26 * chance(i * 3.3)), { back: true }); else m.box(g, 0, l, -0.01, 0.02, 18.9, 20.72, of('boards', 0xc69a68), { back: true });
}
// The dark store of ribbed steel beside the white house, which the map has as 234965139: only its near corner shows, so its door is not known.
function store(m) {
  const g = new Frame(-1711.75, 1780.75, 2.3, 2.9), W = 2.85, L = 7.0, top = (o) => 22.52 + 0.02 * -o, y0 = 19.2, fine = m.level > 1, shell = (f, u1, a, b) => m.wall(f, { u0: 0, u1, y0, top: [[0, a], [u1, b]], look: TIN }); shell(g, W, top(0), top(0)); shell(g.back(W, -L), W, top(-L), top(-L)); m.wall(g.across(0, 0, -1), { u0: -L, u1: 0, y0, top: [[-L, top(-L)], [0, top(0)]], look: TIN }); m.wall(g.across(W, 0, 1), { u0: 0, u1: L, y0, top: [[0, top(0)], [L, top(-L)]], look: TIN });
  m.flat(g, [[-0.06, 0.06, top(0) + 0.04], [W + 0.06, 0.06, top(0) + 0.04], [W + 0.06, -L - 0.06, top(-L) + 0.04], [-0.06, -L - 0.06, top(-L) + 0.04]], [0, 0, 1], wash(TIN, 1.2)); m.box(g, -0.06, W + 0.06, 0.0, 0.06, top(0) - 0.05, top(0) + 0.04, wash(TIN, 1.3), { under: true }); m.box(g, -0.06, 0, -L, 0.06, top(0) - 0.05, top(0) + 0.05, wash(TIN, 1.3), { under: true, back: true });
  if (fine) { for (let i = 0; i <= 12; i++) m.box(g, (W * i) / 12 - 0.02, (W * i) / 12 + 0.02, 0, 0.025, y0, top(0) - 0.05, wash(TIN, 0.85)); const s = g.across(0, 0, -1); for (let i = 0; i <= 23; i++) { const u = -L + (L * i) / 23; m.box(s, u - 0.02, u + 0.02, 0, 0.025, y0, top(u) - 0.05, wash(TIN, 0.85)); } }
}
const HUB = of('sheet', 0x8e9192);
// A frame in which everything is k times as large, standing on y.
const scaled = (f, k, y) => Object.assign(Object.create(Object.getPrototypeOf(f)), f, { at: (u, o, h) => f.at(u * k, o * k, y + (h - y) * k) });
// A farm quad parked tail to the camera: green plastic over the wheels, black racks, a red box behind the seat.
function bike(m) {
  const y = 18.77, g = scaled(new Frame(-1722.9, 1790.75, -0.3, -0.95), 0.86, 18.77), GREEN = gloss(0x2b4338, 'green'), DARK = of('render', 0x232425), box = (a, b, p, q, c, d, look, r = 0.02) => block(m, g, a, b, p, q, c, d, look, { back: true, c: m.level > 2 ? r : 0.003 }); if (m.level < 1) { m.box(g, -0.9, 0.9, -0.5, 0.5, y + 0.2, y + 0.9, GREEN, { back: true }); return; }
  for (const [u, r, w] of [[-0.62, 0.3, 0.27], [0.62, 0.3, 0.22]]) { for (const s of [1, -1]) tyre(m, g, u, s * 0.42, y, r, w, HUB, 1); m.mesh.bar(g.at(u, -0.36, y + r), g.at(u, 0.36, y + r), 0.035, DARK, 6); } box(-0.5, 0.55, -0.16, 0.16, y + 0.26, y + 0.56, DARK); box(-0.55, 0.1, -0.15, 0.15, y + 0.72, y + 0.84, DARK, 0.04); box(0.08, 0.5, -0.17, 0.17, y + 0.6, y + 0.86, GREEN, 0.05);
  for (const s of [1, -1]) { for (const [u, e] of [[-0.62, 0.42], [0.62, 0.38]]) { block(m, g, u - e, u + e, s * 0.42 - 0.17, s * 0.42 + 0.17, 0, 0.035, GREEN, { back: true, c: 0.01, way: ([a, b, h]) => [a, b, y + 0.68 - 0.34 * ((a - u) / 0.42) ** 2 * (Math.abs(a - u) > 0.1 ? 1 : 0) + h] }); } box(-0.2, 0.2, s * 0.33 - 0.1, s * 0.33 + 0.1, y + 0.3, y + 0.34, DARK, 0.005); box(-1.02, -0.98, s * 0.36 - 0.06, s * 0.36 + 0.06, y + 0.52, y + 0.6, gloss(0xa31a1c, 'red'), 0.01); }
  const rack = (a, b, h) => { for (let i = 0; i <= 5; i++) { const o = -0.42 + 0.168 * i; m.mesh.bar(g.at(a, o, h), g.at(b, o, h), 0.011, DARK, 5); } for (const u of [a, (a + b) / 2, b]) m.mesh.bar(g.at(u, -0.44, h), g.at(u, 0.44, h), 0.012, DARK, 5); }; rack(-1.0, -0.42, y + 0.8); rack(0.5, 0.98, y + 0.8); box(-0.92, -0.5, -0.3, 0.26, y + 0.82, y + 0.98, gloss(0xb3201f, 'red'), 0.03); box(-1.04, -0.9, -0.14, 0.14, y + 0.42, y + 0.6, HUB, 0.02);
  m.mesh.bar(g.at(0.36, 0, y + 0.8), g.at(0.22, 0, y + 1.04), 0.03, DARK, 6); m.mesh.bar(g.at(0.22, 0, y + 1.04), g.at(0.12, 0.36, y + 1.07), 0.014, DARK, 6); m.mesh.bar(g.at(0.22, 0, y + 1.04), g.at(0.12, -0.36, y + 1.07), 0.014, DARK, 6); for (const s of [1, -1]) m.mesh.bar(g.at(0.13, s * 0.27, y + 1.065), g.at(0.11, s * 0.4, y + 1.075), 0.02, DARK, 7); box(0.2, 0.32, -0.09, 0.09, y + 1.0, y + 1.09, DARK, 0.03);
}
// A small grey tipping trailer with its drawbar down in the grass, a red triangle on its tail board; white fish boxes, and a log for chopping on.
function trailer(m) {
  const y = 18.95, g = scaled(new Frame(-1720.05, 1793.15, 0.95, 0.3), 0.72, 18.95), GREY = of('sheet', 0x8f9188), box = (a, b, p, q, c, d, look) => m.box(g, a, b, p, q, c, d, look, { under: true, back: true }); if (m.level < 1) { box(-0.9, 0.9, -0.5, 0.5, y + 0.25, y + 0.6, GREY); return; }
  const tip = ([u, o, h]) => [u, o, h + u * 0.26], slab = (a, b, p, q, c, d, look, k = 1) => block(m, g, a, b, p, q, c, d, wash(look, k), { back: true, c: m.level > 2 ? 0.006 : 0.003, way: tip }); slab(-0.95, 0.85, -0.52, 0.52, y + 0.32, y + 0.35, GREY, 0.8); for (const s of [1, -1]) { slab(-0.95, 0.85, s * 0.52 - 0.015, s * 0.52 + 0.015, y + 0.32, y + 0.66, GREY); slab(-0.95, 0.85, s * 0.535 - 0.02, s * 0.535 + 0.02, y + 0.64, y + 0.68, GREY, 1.15); } slab(-0.97, -0.94, -0.52, 0.52, y + 0.32, y + 0.66, GREY); slab(0.84, 0.87, -0.54, 0.54, y + 0.26, y + 0.74, GREY, 1.1);
  for (const s of [1, -1]) tyre(m, g, 0.28, s * 0.68, y, 0.21, 0.13); m.mesh.bar(g.at(0.28, -0.66, y + 0.21), g.at(0.28, 0.66, y + 0.21), 0.022, GREY, 6); m.mesh.bar(g.at(-0.9, 0, y + 0.22), g.at(-1.75, 0, y + 0.1), 0.028, GREY, 6); for (const s of [0.36, -0.36]) m.flat(g, [[0.873, s - 0.09, y + 0.56], [0.873, s + 0.09, y + 0.56], [0.873, s, y + 0.71]], [1, 0, 0], gloss(0xc42022, 'red')); m.flat(g, [[0.62, 0.562, y + 0.52], [0.8, 0.562, y + 0.56], [0.71, 0.562, y + 0.69]], [0, 1, 0], gloss(0xc42022, 'red')); // the side's own triangle, which P499 sees
  const w = gloss(0xe9ece8); for (const [x, z, a, t] of [[-1718.77, 1792.4, 0.3, 19.3], [-1720.35, 1788.05, 0.3, 19.1], [-1719.95, 1788.1, 0.15, 19.13]]) { const b = scaled(new Frame(x, z, Math.cos(a), Math.sin(a)), 0.52, t); for (const [p, q, r, s] of [[-0.35, 0.35, 0.18, 0.21], [-0.35, 0.35, -0.21, -0.18], [-0.35, -0.32, -0.2, 0.2], [0.32, 0.35, -0.2, 0.2]]) m.box(b, p, q, r, s, t, t + 0.24, w, { back: true }); m.box(b, -0.35, 0.35, -0.2, 0.2, t - 0.05, t + 0.03, wash(w, 0.7), { back: true }); }
  const n = m.level > 2 ? 16 : 7; m.mesh.bar([-1721.7, 18.9, 1788.0], [-1721.7, 19.32, 1788.0], 0.15, of('boards', 0x8b6a4a), n); m.flat(G, Array.from({ length: n }, (_, i) => [-1721.7 + 0.15 * Math.cos((i / n) * 6.2832), 1788 + 0.15 * Math.sin((i / n) * 6.2832), 19.322]), [0, 0, 1], of('render', 0xb98a5e));
}
// The great upright stones: one golden at the end of the long wall, one grey at the gateway from the lane.
function stones(m) {
  const mono = (x, z, y, l, w, h, turn, seed, hexes) => boulder(m, new Frame(x, z, 1, 0), 0, 0, y, [l, w, h], turn, seed, { tones: hexes.map(lin), square: 0.75, rough: 0.05, sides: m.level > 2 ? [22, 12] : [8, 5], cut: 4 }); mono(-1719.45, 1787.95, 18.95, 0.5, 0.42, 0.95, 0.7, 3.3, [0xbd9257, 0xb08550]);
  const g = new Frame(-1720.46, 1796.85, 0.9, 0.43), n = m.level > 2 ? 40 : m.level > 1 ? 14 : 8, rows = m.level > 2 ? 26 : m.level > 1 ? 6 : 2, GREY = [0x7c6f5b, 0x645a49, 0x94866f].map(lin); // the gatepost of split granite, upright sides and a flat top, leaning a little
  sheet(m, g, rows + 3, n, (i, j) => { const t2 = (j / n) * 6.28318, c = Math.cos(t2), s = Math.sin(t2), e = (c ** 6 + s ** 6) ** (-1 / 6), k = Math.min(1, i / rows), cap = i > rows ? [0.86, 0.5, 0][i - rows - 1] : 1, rough = m.level > 1 ? 0.035 * (noise(j / 3.1, k * 6, 5) - 0.5) + 0.02 * (noise(j, k * 20, 6) - 0.5) : 0; return [(0.27 - 0.035 * k) * e * c * cap + rough * c + 0.03 * k, (0.2 - 0.03 * k) * e * s * cap + rough * s, 18.55 + 0.97 * k + (i > rows ? [0.022, 0.035, 0.03][i - rows - 1] : 0) + 0.05 * k * c + (k > 0.9 && m.level > 1 ? 0.03 * (noise(j / 4, 2, 7) - 0.5) : 0)]; }, (i, j, [u, o, y]) => { const q = noise(u / 0.09 + o / 0.07, y / 0.1, 8), w = noise(u / 0.02 + o / 0.03, y / 0.02, 9); return [0, 1, 2].map((c) => (GREY[1][c] + (GREY[q > 0.6 ? 2 : 0][c] - GREY[1][c]) * Math.min(1, q * 1.4)) * (0.72 + 0.5 * w)); }, { round: true, from: [0, 0, 19.0], layer: LAYER.concrete });
  field(m, [[-1720.12, 1796.62, 18.75, 19.56], [-1717.9, 1796.75, 18.75, 19.6], [-1714.6, 1798.1, 18.55, 19.55]], 0.62, 51, false);
}
function walls(m) { field(m, [[-1727.9, 1783.45, 18.5, 19.27], [-1726.2, 1782.55, 18.55, 19.3], [-1724.5, 1781.7, 18.6, 19.33]], 0.6, 11); field(m, [[-1723.35, 1782.85, 18.8, 19.72], [-1721.5, 1785.45, 18.85, 19.75], [-1719.75, 1787.75, 18.95, 19.75]], 0.62, 31); }
// Brambles and dead bracken heaped at the left of the way in.
const RUST = [0x7a4a2a, 0x8b5a34, 0x6a3f26, 0x93683e, 0x5a4a2a].map(leaf);
function hedge(m) {
  const floor = () => 18.62, spots = [[-1725.4, 1793.4, 0.8, 0.85], [-1725.2, 1794.7, 0.85, 1.0], [-1725.0, 1796.1, 0.85, 1.05], [-1725.1, 1797.5, 0.9, 1.1], [-1725.4, 1798.9, 0.95, 1.2], [-1726.5, 1795.6, 1.1, 1.35]]; spots.forEach(([u, o, r, high], i) => mound(m, G, { u, o, r, high, floor, seed: i * 3.1 + 1, looks: [...BRAMBLE.slice(0, 3), RUST[3], RUST[4]], shade: 0.6, size: 0.05, many: 950 }));
  if (m.level > 2) for (let i = 0; i < 60; i++) { const [u, o, r, high] = spots[i % 6], a = chance(i * 3.3) * 6.2832, k = 0.5 + 0.45 * chance(i * 5.1); frond(m, G, [u + Math.cos(a) * r * k, o + Math.sin(a) * r * k, floor(u, o) + high * Math.sqrt(1 - k * k * 0.8)], { turn: a, long: 0.3 + 0.25 * chance(i), rise: 0.9, fall: 2.0, seed: i + 2, looks: RUST, pairs: 11 }); }
}
const garden = (m) => { if (m.level > 0.5) plant(m.mesh, OWN.gardens.agnesyard, m.level); };

export const AGNES_NEW_HOUSES = { 234965138: make(tall, walls, stones, gate, behind, bike, trailer, hedge, garden), 883614030: make(wing), 234965137: make(bungalow), 234965139: make(store) };
