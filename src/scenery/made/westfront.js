// The west half of Hugh Town's harbour front, from the Mermaid by the quay gate to the Atlantic Hotel on its posts. Openings and heights were read off
// photographs lined up with the game's camera and flattened to elevations in metres (good to about 0.3 m up and 0.5 m along); plans come from the laser
// survey. The street sides, and whatever stands behind another building, are judged. Heights are metres above mean sea level.
import { COVERS, Frame, LOOK, WALLS, lin } from '../parts.js';
import { LAYER } from '../textures.js';
import { lettering } from './lettering.js';

const STONE = { layer: LAYER.squared, color: lin(0xc4b7a3) }, REAR = { layer: LAYER.squared, color: lin(0xbcb1a2) }, COURSED = { layer: LAYER.squared, color: lin(0xccbda2) }, BLOCKS = { layer: LAYER.concrete, color: lin(0xc6b9a2) };
const RENDER = { layer: LAYER.render, color: lin(0xc0b39f) }, WHITE = WALLS.white, SLATES = { layer: LAYER.slate, color: lin(0x75797b) }, ROOF = { layer: LAYER.slate, color: lin(0x6b6c68) }, OLD = { layer: LAYER.slate, color: lin(0x6a655c) };
const FELT = { layer: LAYER.concrete, color: lin(0x8b8c88) }, FRAME = { layer: LAYER.render, color: lin(0x8f8b80) }, DOORS = { layer: LAYER.boards, color: lin(0x77766e) }, DARK = { layer: LAYER.render, color: lin(0x23262a) }, BRICK = { layer: LAYER.render, color: lin(0x96695a) }, PATH = { layer: LAYER.concrete, color: lin(0xa39a8b) }, GREEN = { layer: LAYER.boards, color: lin(0x24463c) };
const SASH = 'tall', PANES = { split: [0.5], vent: [0.5, 0.5], grid: [2, 2] }, TRIPLE = { split: [0.27, 0.73], vent: [0.8, 0, 0.8] };

// A wall between two places, the first on the left as it is seen from outside; `far` turns a distance measured from its right-hand end.
export function side([ax, az], [bx, bz]) { const f = new Frame(ax, az, bx - ax, bz - az), long = Math.hypot(bx - ax, bz - az); return { f, long, far: (u0, u1, y0, y1, style = 2, more) => ({ u0: long - u1, u1: long - u0, y0, y1, style, ...more }) }; }

// A flat-roofed block on a convex plan, its corners in order with each wall's left first. `walls[i]` = { look, holes(side) }; its roof lies `sunk` below the wall head.
export function block(m, plan, { y0, top, look, walls = [], sunk = 0.45, roof = FELT, cope = LOOK.coping, thick = 0.3 }) {
  const n = plan.length, lid = new Frame(0, 0, 1, 0), up = (p, y) => [p[0], p[1], y];
  plan.forEach((p, i) => {
    const s = side(p, plan[(i + 1) % n]), w = walls[i] ?? {};
    m.wall(s.f, { u0: 0, u1: s.long, y0: w.y0 ?? y0, top: [[0, top], [s.long, top]], look: w.look ?? look, holes: w.holes?.(s) ?? [] });
    m.box(s.f, -0.04, s.long + 0.04, -thick, 0.05, top, top + 0.1, cope, { under: true, back: true });
    if (sunk > 0.1) m.flat(s.f, [[0, -thick, top - sunk], [s.long, -thick, top - sunk], [s.long, -thick, top], [0, -thick, top]], [0, -1, 0], w.look ?? look);
  });
  m.flat(lid, plan.map((p) => up(p, top - sunk + 0.02)), [0, 0, 1], roof);
}

// A house under one ridge, from a to b, `half` as deep to each side. Its front is on the right hand of a to b turned to look back: n of the frame b to a.
export function house(m, a, b, half, { y0, eave, ridge, look, cover = ROOF, front = () => [], back = () => [], ends = [], verge = 0.12 }) {
  const { f, long } = side(b, a), line = [[0, eave], [long, eave]];
  m.wall(f, { u0: 0, u1: long, o: half, y0, top: line, look, holes: front(long) });
  m.wall(f.back(0, -half), { u0: -long, u1: 0, y0, top: [[-long, eave], [0, eave]], look, holes: back(long) });
  for (const [way, u, i] of [[-1, 0, 0], [1, long, 1]]) m.wall(f.across(u, 0, way), { u0: -half, u1: half, y0, top: [[-half, eave], [0, ridge], [half, eave]], look, holes: ends[i] ?? [] });
  m.roof(f, { u0: -verge, u1: long + verge, ridge, front: [half, eave], back: [-half, eave], cover });
  return { f, long };
}

export const WET = { layer: LAYER.squared, color: lin(0x9d917d) }, stain = (m, f, u0, u1, y, o = 0) => m.flat(f, [[u0, o + 0.012, 0.3], [u1, o + 0.012, 0.3], [u1, o + 0.012, y - 0.12], [u0, o + 0.012, y]], [0, 1, 0], WET); // the foot of a wall that spring tides reach
export const drain = (m, f, u, o, y0, y1, look = LOOK.white) => { if (m.level > 1) { m.mesh.bar(f.at(u, o + 0.07, y0), f.at(u, o + 0.07, y1), 0.045, look, 6); m.box(f, u - 0.1, u + 0.1, o, o + 0.18, y1, y1 + 0.2, look, { under: true }); } };
const steps = (m, f, u0, u1, o, y0, y1, n, look = STONE) => { for (let i = 0; i < n; i++) m.box(f, u0, u1, o, o + ((n - i) * 0.3), y0, y0 + ((y1 - y0) * (i + 1)) / n - 0.001 * i, look); };
export const guess = (long, y0, high, floors, style = SASH, gap = 3.1) => { const n = Math.max(1, Math.floor(long / gap)), out = []; for (let k = 0; k < n; k++) for (const y of floors) out.push({ u0: ((k + 0.5) * long) / n - 0.5, u1: ((k + 0.5) * long) / n + 0.5, y0: y0 + y, y1: y0 + y + high, style }); return out; };

// A small inflatable standing on its stern, its inside to the sea: two tubes that meet at the bow, a grey floor, a dark board across the foot.
function tender(m, f, u, o, y) {
  const line = [[0.6, 0], [0.62, 1.35], [0.52, 1.85], [0.3, 2.3], [0.08, 2.48]], RUBBER = { layer: LAYER.render, color: lin(0xe9e7e0) }, FLOOR = { layer: LAYER.render, color: lin(0x4d5157) }, r = 0.17;
  m.flat(f, [...line.map(([a, h]) => [u + a, o - 0.08, y + h + 0.1]), ...line.slice().reverse().map(([a, h]) => [u - a, o - 0.08, y + h + 0.1])], [0, 1, 0], FLOOR);
  for (const s of [1, -1]) for (let i = 1; i < line.length; i++) { const [a, h] = line[i - 1], [b, k] = line[i], t = 0.05 / Math.hypot(b - a, k - h); m.mesh.bar(f.at(u + s * (a - (b - a) * t), o, y + h - (k - h) * t), f.at(u + s * (b + (b - a) * t), o, y + k + (k - h) * t), r, RUBBER, m.level > 1 ? 9 : 5); }
  m.box(f, u - 0.46, u + 0.46, o - 0.12, o + 0.16, y + 0.36, y + 0.41, { layer: LAYER.boards, color: lin(0x6b5a48) }, { under: true, back: true });
  m.box(f, u - 0.46, u + 0.46, o - 0.02, o + 0.06, y + 1.05, y + 1.27, { layer: LAYER.boards, color: lin(0x3b3f45) }, { under: true, back: true });
}

// Great squared stones in courses, each its own shade, standing round a darker heart that shows as their joints.
function courses(m, f, u0, u1, o0, o1, y0, y1) {
  if (m.level < 2) { m.box(f, u0, u1, o0, o1, y0, y1, BLOCKS, { back: true }); return; }
  m.box(f, u0 + 0.03, u1 - 0.03, o0 + 0.03, o1 - 0.03, y0, y1, { layer: LAYER.concrete, color: lin(0x5f574b) }, { back: true });
  const n = Math.round((y1 - y0) / 0.5), high = (y1 - y0) / n, odd = (i, k) => { const t = Math.sin(i * 127.1 + k * 311.7) * 43758.5; return t - Math.floor(t); };
  for (let i = 0; i < n; i++) {
    const cuts = i % 2 ? [u0, u0 + (u1 - u0) * (0.3 + 0.12 * odd(i, 1)), u1] : [u0, u0 + (u1 - u0) * (0.2 + 0.1 * odd(i, 2)), u0 + (u1 - u0) * (0.66 + 0.12 * odd(i, 3)), u1];
    for (let k = 1; k < cuts.length; k++) { const c = BLOCKS.color.map((v) => v * (0.72 + 0.4 * odd(i, k + 7))); m.box(f, cuts[k - 1] + 0.012, cuts[k] - 0.012, o0, o1, y0 + i * high + 0.012, y0 + (i + 1) * high - 0.012, { ...BLOCKS, color: c }, { back: true, under: true }); }
  }
}

export function wallTop(m, a, b, y0, y1, wide, look, y2 = y1) { // a free wall with a rough coping, from height y1 to y2
  const { f, long } = side(a, b), w = wide / 2;
  for (const s of [1, -1]) m.flat(f, [[0, s * w, y0], [long, s * w, y0], [long, s * w, y2], [0, s * w, y1]], [0, s, 0], look);
  for (const s of [1, -1]) m.flat(f, [[0, s * (w + 0.05), y1 - 0.02], [long, s * (w + 0.05), y2 - 0.02], [long, s * (w + 0.05), y2 + 0.1], [0, s * (w + 0.05), y1 + 0.1]], [0, s, 0], LOOK.coping);
  m.flat(f, [[0, -w - 0.05, y1 + 0.1], [long, -w - 0.05, y2 + 0.1], [long, w + 0.05, y2 + 0.1], [0, w + 0.05, y1 + 0.1]], [0, 0, 1], LOOK.coping);
  for (const [u, y, s] of [[0, y1, -1], [long, y2, 1]]) m.flat(f, [[u, -w, y0], [u, w, y0], [u, w, y + 0.1], [u, -w, y + 0.1]], [s, 0, 0], look);
  return { f, long };
}

// The Mermaid: the tall old house end on to the quay, a flat-topped wing hung with slates that looks over the beach, and a low stone room beside it.
function mermaid(m) {
  const S = [157, -701.6], N = [149.4, -711.8], half = 3.9, d = side(S, N), n = d.f.n, mid = (p) => [p[0] - n[0] * half, p[1] - n[1] * half];
  const { f, long } = house(m, mid(N), mid(S), half, {
    y0: 2.6, eave: 12.85, ridge: 15.4, look: STONE, verge: 0.05, back: (l) => guess(l, 4.4, 1.5, [0.4, 3.4, 6.2]).map((w) => ({ ...w, u0: w.u0 - l, u1: w.u1 - l })),
    ends: [[], [-1.9, 1].flatMap((u) => [{ u0: u, u1: u + 1, y0: 7.4, y1: 8.9, style: SASH }, { u0: u, u1: u + 1, y0: 10.3, y1: 11.7, style: SASH }, { u0: u, u1: u + 1.1, y0: 4.3, y1: 5.9, style: SASH }])],
  });
  const at = (a, b) => [long - b, long - a], [d0, d1] = at(2.7, 8.7), o = half - 0.75; // the long dormer of two wide windows, felted black
  m.wall(f, { u0: d0, u1: d1, o, y0: 12.8, top: [[d0, 14.35], [d1, 14.35]], look: DARK, holes: [{ u0: d1 - 2.95, u1: d1 - 0.25, y0: 13.2, y1: 14.15, style: TRIPLE, sill: false, deep: 0.06 }, { u0: d0 + 0.25, u1: d0 + 2.55, y0: 13.2, y1: 14.15, style: TRIPLE, sill: false, deep: 0.06 }] });
  for (const [w, u] of [[-1, d0], [1, d1]]) m.flat(f, [[u, o, 13.2], [u, 0.8, 14.35], [u, o, 14.35]], [w, 0, 0], DARK);
  m.box(f, d0 - 0.12, d1 + 0.12, 0.7, o + 0.15, 14.33, 14.47, DARK, { under: true });
  for (const u of [long - 0.7, long - 2.2]) m.skylight(f, { u0: u - 0.35, u1: u + 0.35, mid: 0, ridge: 15.4, o: half, y: 12.85, from: 0.55, to: 0.8 });
  m.chimney(f, { u: 0.35, o: 0, y0: 14.5, y1: 16.1, l: 1.1, w: 0.6, look: STONE });
  const b0 = long - 5.1, b1 = long - 0.2; // the board with its name, under the eaves towards the quay
  m.box(f, b0, b1, half, half + 0.08, 10.95, 12.15, LOOK.black, { under: true });
  lettering(m, f, 'MERMAID INN', { mid: (b0 + b1) / 2, o: half + 0.09, y: 11.55, high: 0.42 }); lettering(m, f, 'BAR & RESTAURANT', { mid: (b0 + b1) / 2, o: half + 0.09, y: 11.13, high: 0.2 });

  // The wing. Its stone goes up to the floor; above that it is hung with slates, under a black fascia.
  const E = [169.3, -714.6], C = [165.5, -720.3], W = [155.5, -717.2], foot = 0.4, floor = 7.1, top = 8.5, e = side(E, C), q = side(C, W);
  const big = e.far(1.68, 4.82, 6.05, 8.45, { split: [0.25, 0.5, 0.75], vent: [0.37, 0.37, 0.37, 0.37] }, { sill: false, deep: 0.1 }), low = e.far(1.66, 4.82, 4.0, 5.3, 4, { deep: 0.1 });
  const lift = (s, holes, u0 = 0, u1 = s.long, y0 = foot) => { m.wall(s.f, { u0, u1, y0, top: [[u0, floor], [u1, floor]], look: STONE, holes: holes.filter((h) => h.y0 < floor).map((h) => ({ ...h, y1: Math.min(h.y1, floor) })).filter((h) => h.y1 < floor) }); };
  lift(e, [low]); // cut round the tall window by hand, as it goes through both
  const hung = (s, holes) => { m.wall(s.f, { u0: 0, u1: s.long, o: 0.05, y0: floor, top: [[0, top], [s.long, top]], look: SLATES, holes }); m.flat(s.f, [[0, 0.05, floor], [s.long, 0.05, floor], [s.long, 0, floor], [0, 0, floor]], [0, 0, -1], LOOK.lead); m.box(s.f, -0.1, s.long + 0.1, 0, 0.2, top, 8.92, LOOK.black, { under: true }); };
  hung(e, []);
  m.box(e.f, big.u0 - 0.05, big.u1 + 0.05, 0, 0.12, big.y0 - 0.05, big.y1, LOOK.white, { under: true }); m.window(e.f, 0.13, { ...big, frame: 0.1 }); // the window stands proud of the slates
  m.box(e.f, big.u0 - 0.1, big.u1 + 0.1, 0, 0.1, 5.32, 6.0, LOOK.black, { under: true });
  m.railing(e.f, [[big.u0 - 0.1, 0.12], [big.u0 - 0.1, 0.42], [big.u1 + 0.1, 0.42], [big.u1 + 0.1, 0.12]], 5.78, { high: 1.12, gap: 0.13, board: 0.03, look: LOOK.lead });
  m.box(e.f, big.u0 - 0.1, big.u1 + 0.1, 0.1, 0.44, 5.72, 5.8, LOOK.lead, { under: true });
  lift(q, [q.far(0.5, 1.5, 3.4, 5.3, 'one', { sill: false }), q.far(4.1, 5.3, 4, 5.3, { split: [0.25, 0.5, 0.75] }), q.far(7.2, 8.4, 4, 5.3, { split: [0.25, 0.5, 0.75] })].map((h) => ({ ...h, u0: q.long - h.u1, u1: q.long - h.u0 })));
  hung(q, [0.9, 3.9, 7.4].map((u) => q.far(q.long - u - 1.0, q.long - u, 7.15, 8.2, 2)));
  drain(m, e.f, e.long - 6.55, 0.05, 2.7, 8.4); drain(m, q.f, q.long - 9.9 + 9.7, 0.05, 6.7, 8.4);
  const y = side(W, N); m.wall(y.f, { u0: 0, u1: y.long, y0: 2.4, top: [[0, 8.8], [y.long, 8.8]], look: STONE, holes: guess(y.long, 4.6, 1.3, [0, 2.7], 2) });
  const I = [162.4, -711.6], K = [161.4, -706.4], lid = new Frame(0, 0, 1, 0), y1 = side(I, E), y2 = side(K, I), y3 = side(S, K); // round its yard
  for (const [s, look] of [[y1, STONE], [y2, STONE], [y3, STONE]]) { m.wall(s.f, { u0: 0, u1: s.long, y0: 3, top: [[0, 8.6], [s.long, 8.6]], look, holes: s === y2 ? [] : guess(s.long, 5.4, 1.2, [0], 2) }); m.box(s.f, 0, s.long, 0, 0.12, 8.5, 8.8, LOOK.black, { under: true }); }
  m.box(y2.f, y2.long - 3.6, y2.long - 0.2, 0, 0.1, 6.9, 8.5, WHITE, { under: true }); // a white boarded screen
  for (const p of [[E, C, W, I], [I, W, N, S, K]]) m.flat(lid, p.map(([x, z]) => [x, z, 8.82]), [0, 0, 1], FELT);

  // The low room, flat on top, with a ramp along its foot and a green door in the gap.
  const A = [174.5, -707.4], B = [169.5, -699.6], G = [168.9, -713.9], J = [165.4, -712.0], Q = [166.0, -701.6];
  block(m, [B, A, G, J, Q], { y0: 0.3, top: 6.2, look: STONE, sunk: 0.15, thick: 0.35, walls: [
    { holes: (s) => [s.far(2.6, 3.7, 4.6, 5.45, PANES), s.far(5.5, 6.6, 4.5, 5.4, { split: [], vent: [0.7] }), s.far(7.6, 9.0, 4, 5.3, { split: [], vent: [0.75] })] },
    { holes: (s) => [s.far(0.95, 2.1, 3.85, 5.2, { split: [], vent: [0.78] }), s.far(3.4, 5.6, 3.85, 5.15, { split: [0.5], vent: [0.8, 0.8] }), s.far(6.75, 7.55, 4.3, 5.1, { split: [], vent: [0.7] })] }] });
  const g = side(A, E); m.box(g.f, g.long - 0.85, g.long + 0.02, -0.15, -0.08, 3.0, 5.0, GREEN); m.box(g.f, g.long - 0.85, g.long + 0.02, -0.15, -0.05, 5.0, 6.0, { layer: LAYER.boards, color: lin(0xb99a62) }, { under: true });
  stain(m, g.f, 0, g.long - 2.4, 2.2); { const t = side(B, A); stain(m, t.f, 0, t.long, 2.05); }
  drain(m, g.f, g.long - 1.25, 0, 3.4, 5.7); drain(m, g.f, 0.3, 0, 3.4, 5.7);
  m.box(g.f, g.long - 2.4, g.long, -0.05, 0.95, 0.6, 2.75, STONE); m.flat(e.f, [[0, 1, 0.6], [e.long, 1, 0.6], [e.long, 1, 2.05], [0, 1, 2.75]], [0, 1, 0], STONE); // the ramp
  m.flat(e.f, [[0, 0, 2.75], [0, 1, 2.75], [e.long, 1, 2.05], [e.long, 0, 2.05]], [0, 0, 1], PATH); m.flat(e.f, [[e.long, 0, 0.6], [e.long, 1, 0.6], [e.long, 1, 2.05], [e.long, 0, 2.05]], [1, 0, 0], STONE);

  // The gate pier at the head of the quay, of great squared blocks.
  const p = new Frame(163.4, -723.0, -0.84, -0.54); courses(m, p, 0, 2.5, -1.9, 0, 0.6, 7.4); m.box(p, -0.1, 2.6, -2.0, 0.1, 7.4, 7.68, BLOCKS, { under: true, back: true });
}

// The backs of three houses on Hugh Street behind one long flat-topped granite wall, with brick stacks standing on it, and their boathouse and garden walls.
function terrace(m) {
  const B = [175.2, -677.6], A = [158, -703], back = 7.9, r = side(B, A), n = r.f.n, inn = (p) => [p[0] - n[0] * back, p[1] - n[1] * back], w = (a, b, y0, y1, style = SASH) => r.far(a, b, y0, y1, style);
  const small = { split: [], vent: [0.5], grid: [3, 2] }, tall = { split: [], vent: [0.5], grid: [3, 4] };
  block(m, [B, A, inn(A), inn(B)], { y0: 1.6, top: 11.95, look: REAR, sunk: 0.55, thick: 0.35, walls: [{ holes: () => [
    w(2.1, 3.2, 8.5, 10.1), w(4.95, 6.05, 8.6, 9.45, { split: [], vent: [0.5] }), w(7.2, 8.3, 8.5, 10.1), w(11.1, 12, 8.8, 10.2), w(16.1, 17.0, 8.8, 10.1), w(21.2, 22.4, 8.8, 10.2, small), w(23.3, 23.9, 9, 9.9, { split: [], grid: [2, 3] }), w(25.1, 26.2, 7.5, 9.6, tall), w(28.0, 29.2, 8.75, 10.1, small),
    w(2.1, 3.2, 6.5, 7.5), w(3.75, 4.55, 6.2, 7.45, 'one'), w(5, 6, 6.5, 7.45), w(7.2, 8.2, 6.6, 7.5), w(11.1, 11.8, 6.3, 7.5), w(16.1, 17.0, 6.2, 7.5), w(21.2, 22.6, 6.2, 7.6, { split: [0.2, 0.8], grid: [1, 3] }), w(23.8, 24.4, 6.4, 7.1, 'one'), w(27.7, 29.2, 6.2, 7.6, { split: [0.2, 0.8], grid: [1, 3] })] },
  {}, { look: STONE, holes: (s) => guess(s.long, 5.4, 1.6, [0.6, 3.6]) }] });
  const f = r.f, u = (x) => r.long - x;
  m.box(f, 0, r.long, 0, 0.05, 10.92, 11.05, LOOK.coping, { under: true }); // the string course where the roofs begin behind it
  for (const [x, look, high, wide] of [[3.9, BRICK, 13.3, 0.8], [8.9, BRICK, 13.3, 0.8], [17.7, STONE, 13.1, 1.2]]) { m.box(f, u(x) - wide / 2, u(x) + wide / 2, 0, 0.03, 10.9, 11.95, look); m.chimney(f, { u: u(x), o: -0.36, y0: 11.4, y1: high, l: 0.75, w: wide, look, pots: 3 }); }
  for (const x of [9.3, 18.3]) m.box(f, u(x) - 0.2, u(x) + 0.2, -back, -0.3, 11.2, 12.1, LOOK.coping);
  if (m.level > 1) { for (const [x, a, b] of [[0.5, 5, 11], [6.35, 7.6, 11], [14.9, 4.6, 11.8], [23.1, 8.2, 12], [23.7, 4.6, 8.0], [29.7, 4.8, 11]]) drain(m, f, u(x), 0, a, b); m.mesh.bar(f.at(u(23.1), 0.07, 8.2), f.at(u(23.7), 0.07, 8.0), 0.045, LOOK.white, 6); m.mesh.bar(f.at(u(4.4), 0.07, 7.75), f.at(u(6.35), 0.07, 7.65), 0.045, LOOK.white, 6); }
  // the closet built out from the middle house: slates, a sloping top, a window of three lights
  const c0 = u(14.3), c1 = u(11.95), co = 2.5, cl = f.across(c0, 0, -1), cr = f.across(c1, 0, 1);
  m.wall(f, { u0: c0, u1: c1, o: co, y0: 3, top: [[c0, 9.2], [c1, 8.65]], look: SLATES, holes: [{ u0: c0 + 0.25, u1: c1 - 0.3, y0: 7.75, y1: 8.7 - 0.12, style: { split: [0.33, 0.67], vent: [0.55, 0.55, 0.55] } }] });
  m.flat(cl, [[0, 0, 3], [co, 0, 3], [co, 0, 9.2], [0, 0, 9.2]], [0, 1, 0], SLATES); m.flat(cr, [[0, 0, 3], [-co, 0, 3], [-co, 0, 8.65], [0, 0, 8.65]], [0, 1, 0], SLATES);
  m.flat(f, [[c0 - 0.1, 0, 9.3], [c0 - 0.1, co + 0.12, 9.3], [c1 + 0.1, co + 0.12, 8.72], [c1 + 0.1, 0, 8.72]], [0, 0, 1], LOOK.lead); m.box(f, c0 - 0.1, c1 + 0.1, co, co + 0.12, 9.05, 9.18, LOOK.white, { under: true });
  // the boathouse, gable to the beach
  const a = [174.3, -692], q = [169.4, -688.7], bh = side(q, a), wide = 2.9, g = bh.f.across(bh.long, 0, 1), high = 6.45, low = 5.0;
  m.wall(g, { u0: -wide, u1: wide, y0: 0.6, top: [[-wide, low], [0, high], [wide, low]], look: COURSED });
  for (const s of [1, -1]) { m.flat(bh.f, [[0, s * wide, 1.4], [bh.long, s * wide, 0.6], [bh.long, s * wide, low], [0, s * wide, low]], [0, s, 0], COURSED); m.flat(bh.f, [[0, 0, high + 0.08], [bh.long - 0.25, 0, high + 0.08], [bh.long - 0.25, s * (wide + 0.12), low + 0.02], [0, s * (wide + 0.12), low + 0.02]], [0, s, 2], OLD); }
  for (const s of [1, -1]) m.flat(g, [[s * (wide + 0.05), 0.06, low + 0.02], [0, 0.06, high + 0.12], [0, -0.3, high + 0.12], [s * (wide + 0.05), -0.3, low + 0.02]], [s, 0, 2], LOOK.coping);
  // wide grey doors, and an inflatable tender stood up on its stern against them, as it was in 2009 (Andy saw what it was)
  m.box(g, -0.97, 0.93, 0, 0.03, 2.65, 5.15, FRAME); m.box(g, -0.88, 0.84, 0.03, 0.05, 2.65, 5.06, DOORS); m.box(g, -0.04, 0, 0.05, 0.07, 2.65, 5.06, FRAME);
  tender(m, g, 0, 0.3, 2.6);
  steps(m, g, -0.95, 0.95, 0, 0.5, 2.55, 6);
  // walls along the top of the beach, a white door in one and a slate-roofed hut behind it
  const J = [175.7, -689.7], P = [181.7, -681.0], mid = side(P, J), dl = mid.long - 7.35 + 0.8, dr = mid.long - 6.0 + 0.8;
  for (const [s, t, y1, y2] of [[0, dl, 5.3, 5.2], [dr, mid.long, 4.75, 4.7]]) { const at = (k) => [mid.f.x + mid.f.t[0] * k, mid.f.z + mid.f.t[1] * k]; wallTop(m, at(s), at(t), 0.5, y1, 0.5, STONE, y2); }
  m.box(mid.f, dl, dr, -0.25, 0.25, 0.5, 3.1, STONE); m.box(mid.f, dl, dr, 0.05, 0.14, 3.1, 5.25, LOOK.white); m.box(mid.f, dl - 0.1, dr + 0.1, -0.3, 0.3, 5.25, 5.45, LOOK.coping, { under: true, back: true }); steps(m, mid.f, dl - 0.1, dr + 0.1, 0.25, 0.4, 3.05, 7);
  const hut = mid.f; m.roof(hut, { u0: dl - 1.1, u1: dr + 1.3, mid: -1.7, ridge: 6.3, front: [-0.3, 5.3], back: [-3.1, 5.3], cover: OLD, gutter: false }); m.box(hut, dl - 1, dr + 1.2, -3, -0.35, 2.5, 5.3, STONE, { back: true });
  for (const [s, x] of [[-1, dl - 1], [1, dr + 1.2]]) m.flat(hut, [[x, -3, 5.3], [x, -0.35, 5.3], [x, -1.7, 6.3]], [s, 0, 0], STONE);
  m.box(mid.f, -0.2, mid.long, 0.2, 0.75, 0.4, 2.15, STONE); // the older, thicker foot of it
  stain(m, mid.f, -0.2, mid.long, 1.6, 0.75); stain(m, g, -wide, wide, 1.9);
  // a black-slated lean-to against the grey block
  m.flat(new Frame(0, 0, 1, 0), [[176.4, -677.6, 6.55], [182.2, -678.6, 6.55], [181.3, -681.4, 5.35], [175.4, -680.6, 5.35]], [0, -1, 2], OLD);
  wallTop(m, [181.4, -681.2], [175.4, -680.5], 2.8, 5.2, 0.3, STONE);
  // from the boathouse on to the Mermaid's low room, open to the yard in the middle
  wallTop(m, [172.9, -694.6], [171.7, -696.4], 0.5, 4.9, 0.5, STONE, 4.6); wallTop(m, [170.9, -697.6], [169.6, -699.6], 0.5, 4.3, 0.5, STONE, 4.8);
  const gap = side([171.7, -696.4], [170.9, -697.6]); m.box(gap.f, 0, gap.long, -0.25, 0.25, 0.5, 2.9, STONE, { back: true }); steps(m, gap.f, 0, gap.long, 0.25, 0.5, 2.85, 6);
}

// Three floors of brown render with wide picture windows, the ground floor stone.
function rendered(m) {
  const S = [186.6, -670.4], C = [183.2, -677.6], W = [175.3, -675.9], T = [168.7, -674], K = [172.8, -664.9], fit = (a) => ((a + 0.6) * 8) / 9;
  const w = (s) => (a, b, y0, y1, style = TRIPLE) => s.far(fit(a), fit(b), y0, y1, style), cap = { layer: LAYER.concrete, color: lin(0xa9a297) };
  const f1 = (s) => [0.45, 0.45].flatMap((u, i) => [{ u0: u, u1: u + 1.5, y0: i ? 6.6 : 9.15, y1: i ? 8.0 : 10.6, style: TRIPLE }]);
  block(m, [S, C, W, T, K], { y0: 0.4, top: 11.2, look: RENDER, sunk: 0.2, cope: cap, walls: [
    { holes: (s) => { const p = w(s); return [p(-0.2, 1.3, 9.15, 10.6), p(2.3, 4.55, 9.2, 10.6), p(6.0, 8.1, 9.3, 10.6), p(-0.1, 1.3, 6.6, 7.95), p(2.3, 4.55, 6.6, 8.0), p(6.3, 7.7, 6.6, 7.95, { split: [0.3, 0.7], grid: [1, 4] }), p(6.3, 7.8, 4.4, 5.5, { split: [0.33, 0.67], vent: [0.75, 0.75, 0.75] }), p(4.5, 4.8, 4.7, 5.3, 'one')]; } },
    { holes: f1 }, {}, { look: STONE, holes: (s) => guess(s.long, 5.6, 1.4, [0.2, 3], 2) }] });
  const s = side(S, C), a = s.long - fit(3.95), b = s.long - fit(2.8);
  m.box(s.f, 0, a, 0, 0.04, 0.8, 5.7, STONE); m.box(s.f, b, s.long, 0, 0.04, 0.8, 5.7, STONE); m.box(s.f, a, b, 0, 0.04, 0.8, 3.4, STONE); m.box(s.f, a, b, 0.0, 0.05, 3.4, 5.4, { layer: LAYER.boards, color: lin(0xb4c3c6) }); m.box(s.f, a - 0.1, b + 0.1, 0, 0.1, 5.4, 5.6, LOOK.tarred, { under: true });
  const g0 = s.long - fit(7.8), g1 = s.long - fit(6.3); m.window(s.f, 0.05, { u0: g0, u1: g1, y0: 4.4, y1: 5.5, style: { split: [0.33, 0.67], vent: [0.75, 0.75, 0.75] } }); // the stone facing stands in front of the wall
  steps(m, s.f, a - 0.1, b + 0.1, 0.04, 0.6, 3.35, 8); drain(m, s.f, s.long - 0.2, 0, 5.8, 11); drain(m, s.f, 0.15, 0, 5.8, 11);
  wallTop(m, [187.9, -671.0], [185.6, -675.9], 0.5, 3.1, 0.4, STONE);
}

// The flats with balconies: stone below a flat roof, set back dark balconies, stairs down to the beach in a white-walled gap; a taller block behind.
function balconies(m) {
  const S = [190.4, -661.3], N = [185.9, -670], NW = [179.8, -667.6], SW = [180.9, -660.2], rail = { high: 0.95, gap: 0.14, board: 0.03, look: LOOK.tarred };
  block(m, [S, N, NW, SW], { y0: 0.4, top: 7.75, look: STONE, sunk: 0.05, cope: LOOK.white, walls: [{ holes: (s) => [[1.1, 3.2, 5.6, 7.6, 2], [1.2, 3.1, 3.6, 5.1, 2], [7.7, 9.6, 5.6, 7.6, 2], [7.8, 9.6, 4.0, 5.4, 2], [3.9, 5.5, 6.3, 7.55, 2], [3.9, 7.0, 3.6, 5.0, 3]].map((q) => s.far(...q, { deep: 1.1, sill: false })) }] });
  const s = side(S, N), u = (x) => s.long - x;
  for (const [a, b, y] of [[1.1, 3.2, 5.6], [7.7, 9.6, 5.6], [1.2, 3.1, 3.6], [7.8, 9.6, 4.0]]) { m.railing(s.f, [[u(b), -0.06], [u(a), -0.06]], y, rail); m.box(s.f, u(b) - 0.05, u(a) + 0.05, -0.1, 0.1, y - 0.2, y, LOOK.tarred, { under: true }); }
  m.box(s.f, u(6.2), u(3.9), 0, 0.12, 5.2, 6.3, RENDER, { under: true }); m.box(s.f, u(7.1), u(5.6), 0, 0.05, 5.1, 7.6, WHITE); m.box(s.f, 0, s.long, 0, 0.16, 7.62, 7.86, LOOK.white, { under: true });
  // stairs from its door down along the wall
  for (let i = 0; i < 9; i++) m.box(s.f, u(5.2 + i * 0.28 + 0.28), u(5.2 + i * 0.28), 0.1, 1.1, 0.8, 3.6 - i * 0.28, STONE);
  m.box(s.f, u(5.2), u(4), 0, 1.1, 0.8, 3.6, STONE); if (m.level > 1) m.mesh.bar(s.f.at(u(5.2), 1.05, 4.5), s.f.at(u(7.7), 1.05, 2.1), 0.03, LOOK.white, 5);
  wallTop(m, [191.5, -661.7], [189.7, -665.2], 0.4, 2.7, 0.45, STONE); wallTop(m, [188.1, -668.2], [187.0, -670.3], 0.4, 2.9, 0.45, STONE);
  house(m, [175.0, -667.2], [179.3, -657.6], 3.0, { y0: 4, eave: 11.55, ridge: 12.95, look: STONE, front: (l) => [[l - 1.7, 10.1, 11.2], [l - 3.9, 10.1, 11.2], [l - 1.6, 8.0, 9.1], [l - 3.9, 8.0, 9.1], [l - 7, 10.1, 11.2], [l - 9.4, 10.1, 11.2]].map(([c, y0, y1]) => ({ u0: c - 0.55, u1: c + 0.55, y0, y1, style: { split: [0.65] } })), back: (l) => guess(l, 6, 1.4, [0.2, 3]).map((w) => ({ ...w, u0: w.u0 - l, u1: w.u1 - l })) });
}

// The long flats with two rows of white windows, by the slip.
function flats(m) {
  const S = [194, -650.2], N = [190.4, -661.5], NW = [184.7, -659.9], SW = [187.3, -648.6], one = { split: [0.24, 0.74], vent: [0.78, 0, 0] }, two = { split: [0.72], vent: [0, 0.7] }, wto = { split: [0.32], vent: [0.7, 0] };
  const rows = [[1.8, 3.85, one], [4.3, 5.8, wto], [6.3, 7.8, two], [8.25, 10.55, one]];
  block(m, [S, N, NW, SW], { y0: 0.4, top: 8.3, look: STONE, sunk: 0.05, cope: LOOK.white, walls: [
    { holes: (s) => rows.flatMap(([a, b, style]) => [s.far(a, b, 6.8, 7.95, style, { sill: false }), s.far(a, b, 4.45, 5.5, style, { sill: false })]) }, {}, {},
    { holes: () => [{ u0: 3.9, u1: 6.0, y0: 6.8, y1: 8.0, style: one }, { u0: 4.2, u1: 5.9, y0: 4.3, y1: 5.5, style: one }] }] });
  const s = side(S, N); m.box(s.f, 0, s.long, 0, 0.14, 8.1, 8.42, LOOK.white, { under: true });
  for (const [a, b] of rows) for (const y of [6.8, 4.45]) m.box(s.f, s.long - b - 0.12, s.long - a + 0.12, 0, 0.13, y - 0.12, y, LOOK.white, { under: true });
  m.box(s.f, 1.0, s.long - 1.4, 0, 0.08, 4.16, 4.3, LOOK.white, { under: true }); drain(m, s.f, s.long - 1.3, 0, 2.7, 8);
  m.box(s.f, -0.5, s.long, 0, 1.3, 0.2, 2.5, STONE); m.box(s.f, -0.5, s.long, 0, 1.4, 2.5, 2.68, PATH, { under: true }); stain(m, s.f, -0.5, s.long, 1.6, 1.3); // the sea wall and its walk
  house(m, [180.3, -658.8], [182.1, -644.8], 3.6, { y0: 3.4, eave: 10.4, ridge: 12.8, look: STONE, front: (l) => guess(l, 8.9, 1.2, [0], 2), back: (l) => guess(l, 4.6, 1.5, [0.2, 3.1]).map((w) => ({ ...w, u0: w.u0 - l, u1: w.u1 - l })), ends: [[-1.8, 1].map((u) => ({ u0: u, u1: u + 0.9, y0: 7.6, y1: 9, style: SASH }))] });
}

// The Atlantic's dining room: a white box on square posts over the beach, its roof a terrace behind glass, with a dark timber stair up its side.
function atlantic(m) {
  const S = [209.6, -638.6], N = [203.3, -648.5], W = [195.6, -644.2], H = [202.9, -633.8], T = [206.2, -634.2], y = 2.95, top = 6.45, s = side(S, N), q = side(N, W);
  const wall = (p, holes = [], y0 = y) => m.wall(p.f, { u0: 0, u1: p.long, y0, top: [[0, top], [p.long, top]], look: WHITE, holes });
  wall(s, [[0.3, 2.7], [3.1, 5.6], [6.0, 8.5], [8.85, 11.3]].map(([u0, u1]) => ({ u0, u1, y0: 4.0, y1: 5.25, style: 2, deep: 0.08, sill: false })));
  if (m.level > 1) for (const [a, b] of [[0.3, 2.7], [3.1, 5.6], [6.0, 8.5], [8.85, 11.3]]) for (const [y0, y1] of [[3.93, 4.0], [5.25, 5.31]]) m.box(s.f, a - 0.05, b + 0.05, 0, 0.04, y0, y1, LOOK.black, { under: true });
  m.wall(q.f, { u0: 0, u1: 4, y0: y, top: [[0, top], [4, top]], look: WHITE, holes: [{ u0: 0.35, u1: 2.8, y0: 3.15, y1: 5.15, style: { split: [0.35, 0.7] }, deep: 0.5, sill: false }] });
  m.wall(q.f, { u0: 4, u1: q.long, y0: y, top: [[4, 5.7], [q.long, 5.7]], look: WHITE }); m.box(q.f, 4, q.long, -0.2, 0.05, 5.7, 5.82, LOOK.white, { under: true });
  m.box(q.f, 7.4, 7.75, 0, 0.02, 3.55, 3.75, BRICK); for (const u of [4.95, 7.6]) m.box(q.f, u - 0.08, u + 0.08, 0, 0.015, 4.95, 5.15, LOOK.tarred);
  for (const p of [side(T, S), side(H, T)]) wall(p, [], 2.4);
  const lid = new Frame(0, 0, 1, 0); m.flat(lid, [S, N, W, H, T].map(([x, z]) => [x, z, 5.9]), [0, 0, 1], PATH); m.flat(lid, [S, N, W, H, T].map(([x, z]) => [x, z, y]), [0, 0, -1], LOOK.tarred);
  m.flat(q.f, [[4, 0, 5.7], [4, 0, top], [4, -0.2, top], [4, -0.2, 5.7]], [1, 0, 0], WHITE);
  m.box(s.f, -0.05, s.long + 0.05, -0.2, 0.05, top, top + 0.08, LOOK.white, { back: true });
  // posts, black to where the tide comes
  const post = (f, u, o, foot = -0.4) => { m.box(f, u, u + 0.75, o - 0.75, o, 1.4, y, WHITE, { back: true }); m.box(f, u - 0.02, u + 0.77, o - 0.77, o + 0.02, foot, 1.4, LOOK.black, { back: true }); };
  for (const u of [0, 2.75, 5.5, 8.25, 10.98]) { post(s.f, u, 0); post(s.f, u, -4.2); }
  post(q.f, 3.7, 0, 0.5); post(q.f, 5.9, 0, 0.8); m.wall(s.f, { u0: 0, u1: s.long, o: -7.0, y0: -0.2, top: [[0, y], [s.long, y]], look: STONE }); m.box(q.f, 6.6, q.long, -3, -0.05, 0.6, y, STONE);
  // its name, its pipes, the glass round the terrace
  m.box(s.f, 3.2, 8.0, 0, 0.07, 5.6, 6.22, LOOK.black, { under: true }); lettering(m, s.f, 'ATLANTIC HOTEL', { mid: 5.6, o: 0.08, y: 5.73, high: 0.36 });
  for (const u of [2.88, 8.55]) drain(m, s.f, u, 0, 2.9, 5.55);
  const STEEL = { layer: LAYER.render, color: lin(0xb6bfc0) }, PANE = { layer: LAYER.render, color: lin(0xa9bcbd) };
  for (const [p, a, b] of [[s, 0, s.long], [q, 0, 3.4]]) { m.box(p.f, a, b, -0.14, -0.09, 7.38, 7.44, STEEL, { under: true, back: true }); if (m.level > 1) for (let u = a; u <= b + 0.01; u += (b - a) / Math.round((b - a) / 1.35)) m.box(p.f, u - 0.025, u + 0.025, -0.14, -0.09, top, 7.4, STEEL, { back: true }); m.box(p.f, a, b, -0.12, -0.11, 6.6, 6.68, PANE, { back: true, under: true }); }
  // the stair: a landing at the dining room door, up to the terrace, and a rail along the wall
  const T0 = LOOK.tarred, o1 = 1.15; m.box(q.f, -0.1, 4.1, 0.05, o1, 2.95, 3.12, T0, { under: true });
  m.railing(q.f, [[-0.05, 0.1], [-0.05, o1 - 0.05], [1.3, o1 - 0.05]], 3.12, { high: 1.0, gap: 0.5, board: 0.09 });
  for (const o of [0.12, o1 - 0.12]) m.flat(q.f, [[1.3, o, 3.0], [1.75, o, 3.0], [4.2, o, 5.55], [4.2, o, 5.9]], [0, 1, 0], T0), m.flat(q.f, [[1.3, o, 3.0], [1.75, o, 3.0], [4.2, o, 5.55], [4.2, o, 5.9]], [0, -1, 0], T0);
  for (let i = 0; i < 12; i++) m.box(q.f, 1.4 + i * 0.235, 1.68 + i * 0.235, 0.1, o1 - 0.1, 3.2 + i * 0.225, 3.26 + i * 0.225, T0, { under: true });
  for (const o of [0.1, o1 - 0.1]) for (const lift of [0.45, 0.72, 1.0]) if (m.level > 1) m.mesh.bar(q.f.at(1.3, o, 3.1 + lift), q.f.at(4.2, o, 5.85 + lift), 0.05, T0, 4);
  const line = [[4.2, 0.05], [q.long, 0.05]]; for (const h of [0.35, 0.68, 1.0]) m.box(q.f, 4.2, q.long, 0.0, 0.06, 5.82 + h - 0.12, 5.82 + h, T0, { under: true, back: true }); if (m.level > 1) for (let u = line[0][0]; u < q.long; u += 1.6) m.box(q.f, u, u + 0.1, -0.05, 0.08, 5.8, 6.86, T0, { back: true });
}

// Windows of a building made by rule, given by where they are: [x, z, height above the sea, width, height, kind].
export function put(b, list) {
  const o = b.outline, out = [];
  for (const [x, z, y, w, h, kind] of list) {
    let best = null;
    o.forEach((p, i) => { const q = o[(i + 1) % o.length], L = Math.hypot(q[0] - p[0], q[1] - p[1]) || 1, t = ((x - p[0]) * (q[0] - p[0]) + (z - p[1]) * (q[1] - p[1])) / L, u = Math.max(0, Math.min(L, t)), far = Math.hypot(p[0] + ((q[0] - p[0]) * u) / L - x, p[1] + ((q[1] - p[1]) * u) / L - z); if (!best || far < best.far) best = { far, i, u }; });
    out.push(best.i, Math.round(best.u * 100), Math.round((y - b.base) * 100), w * 100, h * 100, kind);
  }
  return out;
}

export const WEST_FRONT = {
  232699768: (mesh, level, b, Maker) => mermaid(new Maker(mesh, level)),
  992434318: (mesh, level, b, Maker) => terrace(new Maker(mesh, level)),
  992434319: () => {}, 992434320: () => {}, // both in the terrace
  992434321: (mesh, level, b, Maker) => rendered(new Maker(mesh, level)),
  992434322: (mesh, level, b, Maker) => balconies(new Maker(mesh, level)),
  992434323: (mesh, level, b, Maker) => flats(new Maker(mesh, level)),
  2326999223: (mesh, level, b, Maker) => atlantic(new Maker(mesh, level)),
  // The hotel's stone house: black bargeboards, a white door on to the terrace.
  2326999222: { edit: (b) => ({ ...b, stacks: [], blocks: b.blocks.map((k) => ({ ...k, cover: OLD })), fronts: put(b, [[201.3, -636.1, 7, 1.0, 1.1, 1], [199.5, -639, 7, 0.5, 0.8, 1], [198.6, -640.5, 7, 0.6, 1.0, 1], [195.9, -642.7, 6.1, 0.8, 2.0, 1], [194.6, -641.9, 7.1, 0.7, 1.2, 1], [194.6, -641.9, 9.2, 0.6, 0.8, 1]]), trim: { board: LOOK.black, gutter: LOOK.white, tiles: LOOK.lichen } }) },
};
