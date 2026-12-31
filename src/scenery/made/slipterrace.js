// The rendered houses of the Flying Boat slip at New Grimsby, Tresco: the two terraces north of it (Flora and Sophie, cream; Gem and Sunbeam, yellow), Endeavour at the south end, and the
// long timber clubhouse behind Colossus. All stand in flyingboat.js's frame F, on places solved with slipcottages.js's: photos and laser survey together.
// Read from P1210 (from the air, the terraces' backs and the clubhouse's roof), P1563 (from the air, the fronts of all), P1331 (Endeavour's back). Heights are metres over mean sea.
// Judged: the clubhouse's walls and all its windows (the photos show its roof, and a boarded gable in shadow), the terraces' ends but for one window, how deep their balconies are, the lower
// half of the fronts where walls and plants hide them, Endeavour's south side but for the little roof there, all rooms.
import { PAINTS } from '../kit.js';
import { plant } from '../garden.js';
import { Frame, lin } from '../parts.js';
import { LAYER } from '../textures.js';
import { F } from './flyingboat.js';
import { boarded, frameOf } from './slipcottages.js';
import { yardBehind } from './slipground.js';

const of = (layer, hex) => ({ layer: LAYER[layer], color: lin(hex) }), gloss = (hex) => ({ ...PAINTS.white, color: lin(hex) });
const BLUE = gloss(0xa6c9da), DEEP = gloss(0x2f78b8), NAVY = gloss(0x1f2b44), BLACK = gloss(0x232427), LEAD = of('render', 0x8f969c), TERRACOTTA = of('render', 0xb05f3c), DARK = of('concrete', 0x2b2420), GREYED = of('boards', 0x8f8674), OAK = of('boards', 0xb29c7c);
const STONE = of('rubble', 0xab9674), CAP = of('slate', 0x7c7d78), BROWN = gloss(0x5a3a26), WEATHERED = 0x68594d;
// slates with the grey-green and orange lichen the sea wind brings; the terraces' have more of it than Endeavour's
const slates = (hex, patch, much) => { const a = lin(hex), b = lin(patch), at = ([x, , z]) => { const s = Math.max(0, Math.sin(x * 1.7 + z * 0.8) * Math.sin(z * 2.2 - x * 0.5) - 0.3) * much; return a.map((v, i) => v + (b[i] - v) * s); }; return { layer: LAYER.slate, color: a, stain: at }; };
const OLD = slates(0x54585a, 0x7a7448, 0.55), CLEAN = slates(0x666a6e, 0x77715c, 0.4);
const casement = (u0, u1, y0, y1, more) => ({ u0, u1, y0, y1, style: { split: [0.5], grid: [1, 2] }, make: 'casement', paint: BLUE, deep: 0.1, sill: false, ajar: false, ...more }), single = (u0, u1, y0, y1, more) => casement(u0, u1, y0, y1, { style: { split: [], grid: [1, 2] }, ...more });
const french = (u0, u1, y0, y1, leaves = 2, more) => ({ u0, u1, y0, y1, style: 'door', leaf: 'glazed', leaves, paint: BLUE, frame: BLUE, sill: false, deep: 0.1, step: false, ...more });
export const turn = (h, more) => ({ ...h, u0: -h.u1, u1: -h.u0, ...more }); // a hole read from left to right in front, on a face seen from behind

// A wing with a gable, running back from a roof it dies into: `a` its ridge along the front, half its width, [ridge, eave], from d0 (where the ridge meets the other roof) to d1.
export function wing(m, f, { a, w, R, E, d0, d1, from, walls: [gable, side], holes = [], left = [], right = [], cover = OLD, foot = 4.7, trim = 0.1, spout = BLACK, tiles = TERRACOTTA }) {
  const S = f.across(a, 0, 1), L = f.across(a - w[0], 0, -1), Q = f.across(a + w[1], 0, 1), B = f.back(0, -d1), k = (R - E) / Math.max(...w), y = (s) => R - k * s;
  m.wall(B, { u0: -a - w[1], u1: -a + w[0], y0: foot, top: [[-a - w[1], y(w[1])], [-a, R], [-a + w[0], y(w[0])]], look: gable, holes: holes.map((h) => turn(h)) });
  m.wall(L, { u0: -d1, u1: -from, y0: foot, top: [[-d1, y(w[0])], [-from, y(w[0])]], look: side, holes: left.map((h) => turn(h)) }); m.wall(Q, { u0: from, u1: d1, y0: foot, top: [[from, y(w[1])], [d1, y(w[1])]], look: side, holes: right });
  m.roof(S, { u0: d0, u1: d1 + 0.07, ridge: R, front: [w[1], y(w[1])], back: [-w[0], y(w[0])], cover, eaves: trim, tiles, spout });
}
// A roof of one slope between s0 and s1 falling from [d0, y0] to [d1, y1] as one goes back, with its boards under and round it.
function lean(m, f, s0, s1, [d0, y0], [d1, y1], cover, board = BLUE) {
  const fall = (y0 - y1) / (d1 - d0), q = (s, t, h) => [s, -(d0 + (d1 - d0) * t), y0 + (y1 - y0) * t + h], S = { ...cover, stain: undefined, color: cover.stain ? cover.stain(f.at(s0, -d0, 0)) : cover.color };
  m.flat(f, [q(s0, 0, 0.05), q(s1, 0, 0.05), q(s1, 1, 0.05), q(s0, 1, 0.05)], [0, -fall, 1], S); m.flat(f, [q(s0, 0, -0.05), q(s1, 0, -0.05), q(s1, 1, -0.05), q(s0, 1, -0.05)], [0, fall, -1], board);
  m.flat(f, [q(s0, 1, -0.06), q(s1, 1, -0.06), q(s1, 1, 0.05), q(s0, 1, 0.05)], [0, -1, 0], board); for (const [s, w] of [[s0, -1], [s1, 1]]) m.flat(f, [q(s, 0, -0.06), q(s, 1, -0.06), q(s, 1, 0.05), q(s, 0, 0.05)], [w, 0, 0], board);
}
const post = (m, f, s, d, y0, y1, look = BLUE) => m.box(f, s - 0.055, s + 0.055, -d - 0.055, -d + 0.055, y0, y1, look, { back: true });
function vents(m, f, list, { mid, R, k }) { for (const [s, d] of list) { const y = R - k * Math.abs(d - mid), g = Math.sign(d - mid) * k; for (const [h, r, look] of [[0.08, 0.13, DARK], [0.1, 0.1, DARK]]) m.flat(f, [[s - r, -(d - r), y + g * r + h], [s + r, -(d - r), y + g * r + h], [s + r, -(d + r), y - g * r + h], [s - r, -(d + r), y - g * r + h]], [0, -g, 1], look); } }
export function rails(m, f, line, y0, y1, look, gap = 0.12) { for (let i = 1; i < line.length; i++) { const [a, b] = [line[i - 1], line[i]], n = Math.round(Math.hypot(b[0] - a[0], b[1] - a[1]) / (m.level > 2 ? gap : gap * 2.4)), P = (t, y) => f.at(a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, y); m.mesh.bar(P(0, y1), P(1, y1), 0.025, look, 5); m.mesh.bar(P(0, y0), P(1, y0), 0.016, look, 4); for (let k = 0; k <= n; k++) m.mesh.bar(P(k / n, y0), P(k / n, y1), 0.008, look, m.level > 2 ? 5 : 3); } }

// The two terraces. s runs along the front from its north corner, d back from it. Each is drawn as two houses, the join at `mid`.
const YELLOW = of('render', 0xd9b679), SHADED = of('render', 0xcdab7c), CREAM = of('render', 0xdccaa4), BUTTER = of('render', 0xdcb980), PINK = of('render', 0xcdb8a2), LICHEN = of('render', 0xa8965a);
const B = { at: [-35.867, -17.282], th: -0.244, L: 13.2, D: 8.2, R: 13.57, E: 10.55, mid: 6.62, look: CREAM, back: PINK, low: [[0.15, 2.05], [6.95, 8.95]], up: [[0.95, 2.4], [7.45, 8.95]], win: [[4.2, 5.1], [10.95, 11.8]], pipe: [6.25, 12.95] };
const A = { at: [-23.473, -23.682], th: -0.256, L: 13.6, D: 8.7, R: 13.41, E: 10.55, mid: 6.8, look: YELLOW, back: YELLOW, low: [[0.35, 2.35], [7.05, 9.0]], up: [[1.1, 2.65], [7.7, 9.2]], win: [[4.35, 5.2], [10.9, 11.75]], pipe: [6.45, 13.3] };

function terrace(m, T, i) {
  const { L, D, R, E, mid, look } = T, f = frameOf(T), [s0, s1] = i ? [mid, L - 0.05] : [0.05, mid], c = D / 2, k = (R - E) / (c - 0.2), fine = m.level > 1, near = m.level > 2, FOOT = 4.7, TOP = m.level < 1 ? E : 10.42, W0 = 0.2, W1 = D - 0.2, g = f.back(0, -W0).back(0, 0), Z = f.back(0, -W1), [u0, u1] = T.up[i], [l0, l1] = T.low[i], [w0, w1] = T.win[i];
  // (from afar the strip over the upper windows is too narrow to be drawn, so they reach the eave: TOP)
  m.wall(g, { u0: s0, u1: s1, y0: FOOT, top: [[s0, E], [s1, E]], look, holes: [french(u0, u1, 8.55, TOP), french(l0, l1, 5.72, 7.75, 4), casement(w0, w1, 9.3, TOP), casement(w0 + 0.05, w1 + 0.05, 6.85, 7.8)] });
  { const G = i ? f.across(s1, 0, 1) : f.across(s0, 0, -1), p = i ? (d) => d : (d) => -d, line = [[p(W0), E], [p(c), R - 0.05], [p(W1), E]].sort((a, b) => a[0] - b[0]); m.wall(G, { u0: line[0][0], u1: line[2][0], y0: FOOT, top: line, look: i ? look : T.back, holes: i || T !== B ? [] : [turn(single(5.62, 6.2, 8.55, 9.85))] }); }
  // the back, with its windows; the wings hide the rest of it
  const rear = T === B ? (i ? [casement(11.35, 12.25, 8.95, 10.1)] : []) : (i ? [single(7.9, 8.5, 8.7, 10.0), single(9.3, 9.95, 8.95, 10.0)] : [casement(1.1, 2.0, 8.6, 10.0)]); m.wall(Z, { u0: -s1, u1: -s0, y0: FOOT, top: [[-s1, E], [-s0, E]], look: T.back, holes: rear.map((h) => turn(h)) });
  m.roof(f, { u0: s0 - (i ? 0 : 0.06), u1: s1 + (i ? 0.06 : 0), mid: -c, ridge: R, front: [-W0, E], back: [-W1, E], cover: OLD, eaves: 0.16, tiles: TERRACOTTA, spout: BLACK });
  { const s = i ? (T === B ? 12.85 : 13.02) : (T === B ? 0.42 : 0.25); m.chimney(f, { u: s, o: -c, y0: R - 0.6, y1: R + 0.72, w: 1.0, l: 0.78, look: LICHEN, pots: 1, pot: 'short', clay: gloss(0x9a4a32), plain: true, drip: false }); if (fine) m.box(f, s - 0.6, s + 0.6, -c - 0.5, -c + 0.5, R + 0.66, R + 0.75, LICHEN, { under: true, back: true }); }
  const meets = (y) => c + (R - y) / k; // how far back the big roof is down to y
  if (T === B) {
    const w = i ? { a: 8.42, w: [1.72, 1.72], hole: [7.92, 8.75], side: { right: [single(10.6, 11.25, 8.8, 9.95)] } } : { a: 5.06, w: [1.81, 1.64], hole: [4.55, 5.4], side: { left: [single(10.6, 11.25, 8.9, 10.0), single(10.55, 11.2, 5.95, 7.3)] } }, end = 12.35;
    wing(m, f, { a: w.a, w: w.w, R: 11.6, E: 10.4, d0: meets(11.65), d1: end, from: W1, walls: [BUTTER, i ? BUTTER : PINK], holes: [casement(...w.hole, 9.05, 10.05)], ...w.side });
    const [a, b] = i ? [mid, 10.12] : [3.4, mid], H = f.back(0, -14.7), wall = i ? BUTTER : PINK; m.wall(H, { u0: -b, u1: -a, y0: FOOT, top: [[-b, 7.42], [-a, 7.42]], look: PINK, holes: i ? [turn(casement(8.95, 9.8, 5.95, 7.05))] : [] }); // the low room behind both, under one slope
    const e = i ? f.across(b, 0, 1) : f.across(a, 0, -1); m.wall(e, i ? { u0: end, u1: 14.7, y0: FOOT, top: [[end, 8.7], [14.7, 7.42]], look: wall } : { u0: -14.7, u1: -end, y0: FOOT, top: [[-14.7, 7.42], [-end, 8.7]], look: wall }); lean(m, f, a - (i ? 0 : 0.1), b + (i ? 0.1 : 0), [end, 8.75], [14.86, 7.36], OLD, BLACK);
    if (fine) { m.box(f, ...(i ? [mid, mid + 0.17] : [mid - 0.17, mid]), -end - 0.1, -meets(10.6), 10.3, 10.56, LEAD, { back: true }); if (!i) { m.box(f, mid - 0.16, mid + 0.16, -end - 0.16, -end, 10.24, 10.42, BLACK, { under: true }); m.pipe(f.back(0, -end), -mid, 0, 8.6, 10.3, BLACK); } }
    if (!i) { lean(m, f, 1.62, 3.25, [W1, 9.1], [10.95, 7.92], OLD, BLUE); post(m, f, 1.75, 10.85, 5.2, 7.92); const N = f.across(3.25, 0, -1); m.box(N, -9.75, -8.8, 0, 0.03, 5.72, 7.72, BROWN); if (fine) { m.box(N, -9.82, -9.75, 0, 0.06, 5.72, 7.8, BLUE); m.box(N, -8.8, -8.73, 0, 0.06, 5.72, 7.8, BLUE); m.box(N, -9.82, -8.73, 0, 0.06, 7.72, 7.8, BLUE); m.box(f, 1.62, 3.25, -W1 - 0.05, -W1, 9.02, 9.18, LEAD); } }
    if (i && m.level > 0) { for (const d of [8.15, 9.1, 10.1]) m.box(f, 10.14, 13.35, -d - 0.05, -d + 0.05, 8.1, 8.26, BLUE, { under: true, back: true }); if (fine) for (let s = 10.4; s < 13.4; s += 0.42) m.box(f, s - 0.03, s + 0.03, -10.3, -7.95, 8.26, 8.36, BLUE, { under: true, back: true }); } // the blue beams over the way through to the yellow house
  } else {
    const w = i ? { a: 12.0, w: [1.74, 1.74], R: 11.27, E: 9.9, holes: [casement(11.45, 12.3, 8.7, 9.72)], left: [single(11.22, 11.88, 8.62, 9.72), single(11.3, 11.95, 5.85, 7.02)] } : { a: 5.22, w: [1.82, 1.82], R: 11.36, E: 9.97, left: [single(11.23, 11.88, 8.75, 9.88), single(9.42, 10.1, 8.78, 9.76)] };
    wing(m, f, { ...w, d0: meets(w.R + 0.05), d1: 12.8, from: W1, walls: [YELLOW, i ? SHADED : YELLOW] });
    if (i) { // a low room with a gable of its own
      wing(m, f, { a: 12.45, w: [1.75, 1.75], R: 8.05, E: 7.0, d0: 12.8, d1: 15.3, from: 12.8, walls: [YELLOW, SHADED], left: [single(14.12, 14.75, 5.8, 6.88)] });
      lean(m, f, 7.04, 8.9, [W1, 8.95], [11.0, 7.75], OLD, BLUE); post(m, f, 8.75, 10.9, 5.2, 7.8); if (m.level > 0) m.box(f.across(10.26, 0, -1), -9.9, -8.95, 0, 0.03, 5.72, 7.72, BROWN);
    } else {
      const [a, b] = [3.4, 7.04], e = 15.45, H = f.back(0, -e); m.wall(H, { u0: -b, u1: -a, y0: FOOT, top: [[-b, 7.22], [-a, 7.22]], look: YELLOW }); m.wall(f.across(a, 0, -1), { u0: -e, u1: -12.8, y0: FOOT, top: [[-e, 7.22], [-12.8, 8.9]], look: YELLOW }); m.wall(f.across(b, 0, 1), { u0: 12.8, u1: e, y0: FOOT, top: [[12.8, 8.9], [e, 7.22]], look: SHADED }); lean(m, f, a - 0.08, b + 0.08, [12.8, 8.97], [e + 0.15, 7.18], CLEAN, BLACK);
      lean(m, f, 1.6, 3.4, [W1, 8.95], [11.1, 7.75], OLD, BLUE); post(m, f, 1.75, 11.0, 5.2, 7.8); if (m.level > 0) m.box(f.across(3.4, 0, -1), -10.05, -9.1, 0, 0.03, 5.72, 7.72, BROWN);
    }
  }
  // the balcony: a deck on a beam, boarded at both ends, on a wall of stone at the north and a post at the south; beside it a stone wall runs out between two gardens
  const b0 = l0 - 0.42, b1 = l0 + 2.72, out = 1.55, o = -W0, e = o + out;
  if (m.level > 0) {
    if (m.level < 2) m.box(f, b0 - 0.1, b1 + 0.1, o, e, 8.03, 8.42, OAK, { under: true }); // from afar deck and beam are one, or both are too narrow to be drawn
    else { m.box(f, b0, b1, o, e, 8.28, 8.42, GREYED, { under: true }); m.box(f, b0 - 0.1, b1 + 0.1, e - 0.2, e, 8.03, 8.28, OAK, { under: true, back: true }); }
    for (const s of [b0, b1]) m.box(f, s - 0.03, s + 0.03, o, e, 8.42, 9.5, GREYED, { back: true }); m.box(f, b0 - 0.35, b0 + 0.02, o, e - 0.05, FOOT, 8.03, STONE); m.box(f, b1 - 0.1, b1 + 0.1, e - 0.2, e, 5.0, 8.03, OAK, { back: true });
    m.box(f, b0 - 0.4, b0 - 0.02, e, e + 2.4, FOOT, 7.05, STONE); if (fine) { m.box(f, b0 - 0.44, b0 + 0.02, e, e + 2.44, 7.05, 7.13, CAP, { under: true }); m.box(f, l1 + 0.05, b1 + 0.02, o, o + 0.12, FOOT, 7.95, STONE); }
  }
  if (!fine) return;
  rails(m, f, [[b0, e - 0.04], [b1, e - 0.04]], 8.5, 9.48, OAK, 0.12); if (near) for (let q = 0.5; q < 3; q += 0.55) m.box(f, b0 + q - 0.04, b0 + q + 0.04, o, e - 0.2, 8.12, 8.28, OAK, { under: true });
  m.pipe(g, T.pipe[i], 0, 5.3, E - 0.1, BLACK); if (T === B) { if (!i) m.pipe(Z, -0.55, 0, 5.3, E - 0.1, BLACK); else m.pipe(f.back(0, -14.7), -9.95, 0, 5.3, 7.3, BLACK); } else if (i) m.pipe(f.across(10.26, 0, -1), -12.6, 0, 5.3, 9.8, BLACK); else m.pipe(Z, -0.45, 0, 5.3, E - 0.1, BLACK);
  if (T === A && !i) m.pipe(f.across(3.4, 0, -1), -12.6, 0, 5.3, 9.8, BLACK); if (T === B && !i) m.pipe(f.across(3.25, 0, -1), -11.6, 0, 5.3, 10.2, BLACK);
  vents(m, f, (i ? [7.6, 9.4, 10.9] : [1.9, 3.6, 5.1]).flatMap((s) => [[s, c + 1.15]]), { mid: c, R, k });
}

// Endeavour: a tall gabled range from sea to land with a wing to the north. In front the wing has a balcony, behind it a door under a small porch.
const E_ = { at: [46.05, -5.2], th: 0.062 }, SAND = of('render', 0xd8c6a4), GREY = of('render', 0xc6b7a6);
function endeavour(m) {
  const f = frameOf(E_), fine = m.level > 1, near = m.level > 2, W = 2.28, R = 12.93, D = 11.0, k = (R - 10.85) / 2.5, y = (s) => R - k * s, FOOT = 4.7, three = (a, b, p, q) => casement(a, b, p, q, { style: 3, paint: DEEP, make: 'casement' }), two = (a, b, p, q) => casement(a, b, p, q, { style: 2, paint: DEEP }), slim = (a, b, p, q) => casement(a, b, p, q, { style: 'one', paint: DEEP });
  const r = 12.86, c = 6.46, e = 10.55, n0 = 3.2, n1 = 10.2, end = -6.62;
  const front = new Frame(f.at(0, -0.2, 0)[0], f.at(0, -0.2, 0)[2], ...f.t), rear = f.back(0, -10.8), N = f.across(-W, 0, -1), S = f.across(W, 0, 1), top = [[-W, y(W)], [0, R], [W, y(W)]];
  m.wall(front, { u0: -W, u1: W, y0: FOOT, top, look: SAND, holes: [three(-1.0, 1.0, 9.1, 10.55), { ...french(-1.35, 1.35, 5.75, 7.75, 4), paint: DEEP, frame: DEEP }] });
  m.wall(rear, { u0: -W, u1: W, y0: FOOT, top, look: GREY, holes: [turn(two(-0.56, 0.48, 9.55, 10.68)), turn(two(0.44, 1.46, 7.0, 8.12)), { u0: 0.3, u1: 1.1, y0: 5.6, y1: 7.66, style: 'door', leaf: 'boards', straps: false, paint: gloss(0x6b3a18), frame: DEEP, sill: false, deep: 0.1, lock: 'right' }] });
  m.wall(N, { u0: -10.8, u1: -0.2, y0: FOOT, top: [[-10.8, y(W)], [-0.2, y(W)]], look: SAND }); m.wall(S, { u0: 0.2, u1: 10.8, y0: FOOT, top: [[0.2, y(W)], [10.8, y(W)]], look: SAND, holes: [two(2.0, 2.95, 9.2, 10.3), two(7.6, 8.55, 9.2, 10.3), { u0: 5.1, u1: 5.95, y0: 5.6, y1: 7.65, style: 'door', leaf: 'half', paint: DEEP, frame: DEEP, sill: false, deep: 0.1 }] });
  const G = f.across(end, 0, -1), kk = (r - e) / (c - n0), wf = new Frame(f.at(0, -n0, 0)[0], f.at(0, -n0, 0)[2], ...f.t), wr = f.back(0, -n1), eb = 10.5;
  m.wall(wf, { u0: end, u1: -W, y0: FOOT, top: [[end, e], [-W, e]], look: SAND, holes: [two(-6.1, -5.0, 9.0, 10.12), { ...french(-4.15, -3.35, 8.4, 10.3, 1), paint: DEEP, frame: DEEP }, three(-5.9, -4.0, 6.2, 7.6)] });
  m.wall(wr, { u0: W, u1: -end, y0: FOOT, top: [[W, eb], [-end, eb]], look: GREY, holes: [turn(slim(-2.93, -2.53, 9.55, 10.36)), turn(two(-5.12, -4.13, 9.2, 10.36)), turn(three(-5.14, -3.38, 6.72, 8.05))] });
  m.wall(G, { u0: -n1, u1: -n0, y0: FOOT, top: [[-n1, eb], [-c, r], [-n0, e]], look: SAND });
  m.roof(f, { u0: end - 0.12, u1: -0.3, mid: -c, ridge: r, front: [-n0, e], back: [-n1, eb], cover: CLEAN, eaves: 0.22, tiles: TERRACOTTA, spout: BLACK }); m.roof(f.across(0, 0, 1), { u0: 0, u1: D, ridge: R, front: [W, y(W)], back: [-W, y(W)], cover: CLEAN, eaves: 0.22, tiles: TERRACOTTA, gutter: false });
  m.chimney(f, { u: -6.03, o: -c, y0: r - 0.55, y1: r + 0.95, w: 0.9, l: 0.62, look: of('render', 0x9c9480), pots: 1, pot: 'short', clay: gloss(0x8a3a28), plain: true, drip: false }); if (fine) m.box(f, -6.58, -5.48, -c - 0.42, -c + 0.42, r + 0.86, r + 0.97, LICHEN, { under: true, back: true });
  if (m.level < 1) return;
  // blue boards up both gables and along the eaves of the wing
  for (const [g, o] of [[f, 0], [f.back(0, -D), 0]]) for (const s of [1, -1]) { const w = 2.5; m.flat(g, [[0, o + 0.02, R + 0.03], [s * w, o + 0.02, y(w) + 0.03], [s * w, o + 0.02, y(w) - 0.2], [0, o + 0.02, R - 0.2]], [0, 1, 0], DEEP); m.flat(g, [[0, o + 0.02, R - 0.2], [s * w, o + 0.02, y(w) - 0.2], [s * w, o - 0.2, y(w) - 0.2], [0, o - 0.2, R - 0.2]], [-s, 0, -1], DEEP); }
  m.box(f, end - 0.12, -2.5, -n1 - 0.24, -n1 - 0.2, eb - 0.3, eb - 0.12, DEEP, { under: true, back: true }); m.box(f, end - 0.12, -2.5, -n0 + 0.2, -n0 + 0.24, e - 0.3, e - 0.12, DEEP, { under: true, back: true });
  // the porch behind: a gable of blue on posts, over the door
  const pd = 12.15, pc = -0.74, pw = 1.06, pr = 9.0, pe = 8.12, P = f.across(pc, 0, 1), pk = (pr - pe) / pw; m.roof(P, { u0: 10.8, u1: pd, ridge: pr, front: [pw - 0.1, pe + 0.1 * pk], back: [-pw + 0.1, pe + 0.1 * pk], cover: CLEAN, eaves: 0.1, tiles: TERRACOTTA, gutter: false });
  for (const s of [pc - 0.86, pc + 0.86]) m.box(f, s - 0.07, s + 0.07, -pd + 0.02, -pd + 0.16, 5.3, 8.12, DEEP, { back: true }); m.box(f, pc - 1.0, pc + 1.0, -pd + 0.01, -pd + 0.15, 7.98, 8.14, DEEP, { under: true, back: true });
  { const g = f.back(0, -pd); for (const s of [1, -1]) m.flat(g, [[-pc, 0.02, pr + 0.03], [-pc + s * pw, 0.02, pe + 0.03], [-pc + s * pw, 0.02, pe - 0.13], [-pc, 0.02, pr - 0.17]], [0, 1, 0], DEEP); }
  // the balcony before the wing, and the little roof over the side door
  m.box(f, -6.95, -W, -n0, -0.35, 8.18, 8.32, GREYED, { under: true }); for (const s of [-6.88, -4.75, -2.62]) m.box(f, s - 0.07, s + 0.07, -0.5, -0.35, 5.0, 9.4, OAK, { back: true }); m.box(f, -6.95, -W, -0.52, -0.33, 9.36, 9.43, OAK, { under: true, back: true }); m.box(f, -6.95, -W, -0.52, -0.33, 8.0, 8.2, OAK, { under: true, back: true });
  { const q = (d, o, h) => [d, o, h]; m.flat(S, [q(4.7, 0, 8.3), q(6.3, 0, 8.3), q(6.3, 1.1, 7.85), q(4.7, 1.1, 7.85)], [0, 0.4, 1], CLEAN); m.flat(S, [q(4.7, 0, 8.2), q(6.3, 0, 8.2), q(6.3, 1.1, 7.75), q(4.7, 1.1, 7.75)], [0, -0.4, -1], DEEP); m.flat(S, [q(4.7, 1.1, 7.75), q(6.3, 1.1, 7.75), q(6.3, 1.1, 7.85), q(4.7, 1.1, 7.85)], [0, 1, 0], DEEP); for (const d of [4.8, 6.2]) { m.box(S, d - 0.03, d + 0.03, 0, 0.05, 7.3, 8.15, DEEP); m.mesh.bar(S.at(d, 0.03, 7.35), S.at(d, 0.95, 7.8), 0.03, DEEP, 4); } }
  if (!fine) return;
  rails(m, f, [[-6.88, -n0], [-6.88, -0.42], [-2.62, -0.42]], 8.4, 9.38, OAK, 0.12); m.pipe(wr, 6.42, 0, 5.3, 10.0, BLACK); m.pipe(S, 0.4, 0, 5.3, 10.8, BLACK); m.box(rear, 1.35, 1.72, 0, 0.025, 7.22, 7.36, BLACK, { under: true }); // the name plate
  for (const [g, a, b, y0] of [[rear, -0.48, 0.56, 9.55], [rear, -1.46, -0.44, 7.0], [wr, 2.53, 2.93, 9.55], [wr, 4.13, 5.12, 9.2], [wr, 3.38, 5.14, 6.72], [front, -1.0, 1.0, 9.1], [wf, -6.1, -5.0, 9.0]]) m.box(g, a - 0.03, b + 0.03, -0.05, 0.05, y0 - 0.07, y0, NAVY, { under: true });
  m.flat(rear, [[-W, 0.003, 8.33], [W, 0.003, 8.33], [W, 0.003, 8.345], [-W, 0.003, 8.345]], [0, 1, 0], DARK); m.flat(wr, [[W, 0.003, 8.33], [-end, 0.003, 8.33], [-end, 0.003, 8.345], [W, 0.003, 8.345]], [0, 1, 0], DARK); vents(m, f, [[-4.6, c + 0.5]], { mid: c, R: r, k: kk });
  if (near) { const at = (s, d) => { const [x, , z] = f.at(s, -d, 0); return [x, z]; }; plant(m.mesh, [['armchair', ...at(-6.1, 1.6), 8.32, 0.95, 0.4]], m.level, true); }
}

// The clubhouse: one long roof of slate from the slip's yard towards the road, its north side falling lower than its south, then a second, lower roof behind it. Two windows and a steel flue in the north slope.
const C_ = { at: [-4.447, -23.245], th: -0.005 };
function clubhouse(m) {
  const f = frameOf(C_), fine = m.level > 1, FOOT = 4.7, R = 13.24, k = 0.687, L = 15.17, n = 5.45, s = 4.3, y = (v) => R - k * v, FR = 0.9, BR = L - 0.3, R2 = 11.5, k2 = 0.68, end = 23.4, y2 = (v) => R2 - k2 * v, wood = WEATHERED;
  const tall = (a, b, p, q) => ({ u0: a, u1: b, y0: p, y1: q, style: 'one', make: 'casement', paint: BLUE, frame: 0.07, deep: 0.05, sill: false, ajar: false }), N = f.across(-n, 0, -1), S = f.across(s, 0, 1), front = new Frame(f.at(0, -FR, 0)[0], f.at(0, -FR, 0)[2], ...f.t), back = f.back(0, -BR), last = f.back(0, -end);
  boarded(m, front, { u0: -n, u1: s, y0: FOOT, top: [[-n, y(n) - 0.12], [0, R - 0.12], [s, y(s) - 0.12]], hex: wood, seed: 61, holes: [{ u0: -1.6, u1: 1.6, y0: 5.4, y1: 7.6, style: 'door', leaf: 'glazed', leaves: 4, paint: BLUE, frame: BLUE, sill: false, deep: 0.05, step: false }, tall(-1.6, -0.55, 8.6, 10.6), tall(-0.55, 0.5, 8.6, 10.6), tall(0.5, 1.55, 8.6, 10.6)] });
  boarded(m, N, { u0: -BR, u1: -FR, y0: FOOT, top: y(n) - 0.12, hex: wood, seed: 63, holes: [tall(-13.2, -12.2, 6.3, 7.6), tall(-4.4, -3.4, 6.3, 7.6)] }); boarded(m, S, { u0: FR, u1: BR, y0: FOOT, top: y(s) - 0.12, hex: wood, seed: 65, holes: [tall(3.2, 4.2, 6.3, 7.6), tall(6.2, 7.2, 6.3, 7.6), tall(9.2, 10.2, 6.3, 7.6), tall(12.2, 13.2, 6.3, 7.6)] });
  boarded(m, back, { u0: -s, u1: n, y0: 7.5, top: [[-s, y(s) - 0.12], [0, R - 0.12], [n, y(n) - 0.12]], hex: wood, seed: 67 });
  m.roof(f.across(0, 0, 1), { u0: 0, u1: L, ridge: R, front: [s, y(s)], back: [-n, y(n)], cover: OLD, eaves: 0.24, tiles: TERRACOTTA, spout: BLACK });
  const n2 = 4.5, s2 = 4.2; boarded(m, last, { u0: -s2, u1: n2, y0: FOOT, top: [[-s2, y2(s2) - 0.1], [0, R2 - 0.1], [n2, y2(n2) - 0.1]], hex: wood, seed: 69, holes: [tall(-1.4, -0.4, 6.2, 7.6), tall(0.8, 1.8, 6.2, 7.6)] }); boarded(m, f.across(-n2, 0, -1), { u0: -end, u1: -BR, y0: FOOT, top: y2(n2) - 0.1, hex: wood, seed: 71 }); boarded(m, f.across(s2, 0, 1), { u0: BR, u1: end, y0: FOOT, top: y2(s2) - 0.1, hex: wood, seed: 73, holes: [tall(17.6, 18.6, 6.0, 7.4), tall(20.4, 21.4, 6.0, 7.4)] });
  m.roof(f.across(0, 0, 1), { u0: BR, u1: end + 0.25, ridge: R2, front: [s2, y2(s2)], back: [-n2, y2(n2)], cover: OLD, eaves: 0.24, tiles: TERRACOTTA, spout: BLACK });
  if (m.level > 0) for (const [g, r, a, b, kk, o] of [[f, R, n, s, k, 0], [f.back(0, -L), R, s, n, k, 0], [f.back(0, -end - 0.25), R2, s2, n2, k2, 0]]) for (const [q, w] of [[-1, a], [1, b]]) { const e = w + 0.24, h = (v) => r - kk * v + 0.04; m.flat(g, [[0, o + 0.03, h(0)], [q * e, o + 0.03, h(e)], [q * e, o + 0.03, h(e) - 0.34], [0, o + 0.03, h(0) - 0.34]], [0, 1, 0], GREYED); m.flat(g, [[0, o, h(0) - 0.2], [q * e, o, h(e) - 0.2], [q * e, o - 0.92, h(e) - 0.2], [0, o - 0.92, h(0) - 0.2]], [-q, 0, -1], GREYED); }
  if (!fine) return;
  const G = f.across(0, 0, 1); for (const d of [11.72, 7.38]) m.skylight(G, { u0: d - 0.5, u1: d + 0.5, mid: 0, ridge: R, o: -n, y: y(n), from: 0.78 / n, to: 1.78 / n });
  { const [x, , z] = f.at(-2.75, -6.3, 0), h = y(2.75); m.mesh.lathe({ x, z, sides: m.level > 2 ? 14 : 6, rings: [[0.24, h - 0.15], [0.13, h + 0.16], [0.1, h + 0.2], [0.1, h + 1.75], [0.16, h + 1.78], [0.16, h + 1.88], [0.02, h + 1.93]], ...gloss(0xb9b7ae) }); } // the steel flue
  vents(m, f.across(0, 0, 1), [[9.2, 0.95], [4.2, 0.95]].map(([d, v]) => [d, v]), { mid: 0, R, k }); m.pipe(N, -14.2, 0, 5.3, 9.2, BLACK);
}

const by = (make) => (mesh, level, b, Maker) => make(new Maker(mesh, level));
export const SLIP_TERRACE = { 494113254: by((m) => { terrace(m, B, 0); yardBehind(m, B, 'slipcream', [[-36.2, -24.6], [-22.8, -28.2], [-24.5, -33.2], [-28.4, -34.9], [-31.2, -34.0], [-36.4, -30.4], [-39.9, -29.4], [-42.8, -26.2], [-41.4, -24.4]], [[0, 13.2, 0, 8], [3.3, 10.1, 8, 14.6]]); }), 494113256: by((m) => terrace(m, B, 1)), 494113258: by((m) => terrace(m, A, 0)), 494113260: by((m) => { terrace(m, A, 1); yardBehind(m, A, 'slipyellow', [[-22.8, -28.2], [-12.4, -31.8], [-13.4, -36.0], [-17.8, -42.4], [-20.8, -42.0], [-27.2, -39.6], [-28.4, -34.9], [-24.5, -33.2]], [[0, 13.6, 0, 8.5], [3.4, 7.0, 8.5, 15.4], [10.3, 13.8, 8.5, 15.3]]); }), 232633139: by(endeavour), 232632902: by(clubhouse) };
