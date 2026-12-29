// The Karma St Martin's hotel at Lower Town. Its shape was solved from seven photographs at once with the ridges in the laser survey
// (they agree to a pixel or two, about 20 cm on the walls). The west front, the great gable and the north-west block were measured window
// by window; the backs, which no photograph shows, are plain. Heights are metres above mean sea level.
import { COVERS, Frame, LOOK, lin, Maker } from '../parts.js';
import { plant } from '../garden.js';
import { LAYER } from '../textures.js';
import gardens from './gardens.gen.js';

const STONE = { layer: LAYER.rubble, color: lin(0xa1957f) }, RENDER = { layer: LAYER.render, color: lin(0xb5a791) }, SLATE = { layer: LAYER.slate, color: lin(0x62646b) };
const FOOT = 6, FLOOR = 7; // the walls go down to one, the doors stand on the other
const up = (u0, u1, y0 = 10.6, y1 = 12.15, more = {}) => ({ u0, u1, y0, y1, ...more }), down = (u0, u1, y0 = 7.65, y1 = 9.2, more = {}) => ({ u0, u1, y0, y1, ...more });

// One bay of a range: a front and a back wall, a roof between, and what is on it.
function bay(m, f, { u0, u1, ridge, front, back, look, holes = [], behind = [] }) {
  m.wall(f, { u0, u1, o: front[0], y0: FOOT, top: [[u0, front[1]], [u1, front[1]]], look, holes: holes.map((h) => ({ lintel: look === STONE ? LOOK.coping : null, ...h })) });
  m.wall(f.back(), { u0: -u1, u1: -u0, o: -back[0], y0: FOOT, top: [[-u1, back[1]], [-u0, back[1]]], look, holes: behind });
  m.roof(f, { u0, u1, ridge, front, back, cover: SLATE });
}

// A gable end that shows, with its coping: at u, looking along `way`. holes are given left to right as seen from outside.
function gable(m, f, { u, way, mid = 0, ridge, front, back, look = STONE, holes = [] }) {
  const g = f.across(u, mid, way), s = way > 0 ? -1 : 1, ends = [[s * (front[0] - mid), front[1]], [s * (back[0] - mid), back[1]]].sort((a, b) => a[0] - b[0]);
  m.wall(g, { u0: ends[0][0], u1: ends[1][0], y0: FOOT, top: [ends[0], [0, ridge], ends[1]], look, holes: holes.map((h) => ({ lintel: LOOK.coping, ...h })) });
  m.parapet(f, { u: u - way * 0.13, mid, ridge, front, back, y0: ridge - 5, look, rise: 0.2, band: 0.3 });
  return g;
}

export function karma(mesh, level) {
  const m = new Maker(mesh, level), A = new Frame(1495.7, -6223.7, 0.22, 0.9755), B = new Frame(1487.97, -6244.09, 0.6182, 0.786);

  // The long west front, from the north: stone bays, and rendered ones that stand forward with a coping at their ends.
  const back = -3.6;
  bay(m, A, { u0: -14, u1: -8.2, ridge: 14.45, front: [3.05, 12.1], back: [back, 11.9], look: STONE, holes: [up(-11.05, -9.7, 10.3, 11.75), down(-11.05, -9.7)] });
  bay(m, A, { u0: -8.2, u1: 0, ridge: 15.05, front: [3.5, 12.5], back: [back, 12.4], look: RENDER, holes: [up(-7.0, -5.65, 10.5, 12.05), down(-7.0, -5.65)] });
  bay(m, A, { u0: 0, u1: 7.8, ridge: 15.05, front: [3.05, 12.7], back: [back, 12.4], look: STONE, holes: [up(1.6, 3.0), up(4.95, 6.3), down(1.6, 3.0), down(4.95, 6.3)] });
  bay(m, A, { u0: 7.8, u1: 17, ridge: 15.45, front: [3.5, 12.95], back: [back, 12.8], look: RENDER, holes: [down(9.75, 11.2), down(13.15, 14.6)] });
  for (const [u0, u1] of [[9.7, 11.3], [13.1, 14.7]]) m.boxWindow(A, 3.5, { u0, u1, y0: 11.0, y1: 12.65 });
  m.parapet(A, { u: -8.2, ridge: 15.05, front: [3.56, 12.45], back: [back, 12.4], y0: FOOT, look: RENDER });
  m.parapet(A, { u: 0, ridge: 15.35, front: [3.4, 12.75], back: [back, 12.5], y0: 10.5, look: STONE });
  m.parapet(A, { u: 7.8, ridge: 15.45, front: [3.56, 12.9], back: [back, 12.8], y0: FOOT, look: RENDER });
  for (const u of [-8.36, 7.64]) m.quoins(A, { u, o: 3.56, y0: FLOOR, y1: 12.5 });
  for (const [u, o, y] of [[-8.6, 3.05, 12], [-4.85, 3.5, 12.4], [0.35, 3.05, 12.6], [7.45, 3.05, 12.6], [8.6, 3.5, 12.9], [12.2, 3.5, 12.9], [15.4, 3.5, 12.9]]) m.pipe(A, u, o, FOOT, y);

  // The small gable on the front.
  const G = { mid: -2.25, half: 2.4, o: 5.7, ridge: 14.3, eave: 12.65 };
  m.wall(A, { u0: G.mid - G.half, u1: G.mid + G.half, o: G.o, y0: FOOT, top: [[G.mid - G.half, G.eave], [G.mid, G.ridge], [G.mid + G.half, G.eave]], look: STONE, holes: [down(-3.0, -1.55, 7.6, 9.3, { lintel: LOOK.coping })] });
  m.bay(A, G.o, { u0: -3.05, u1: -1.45, y0: 10.65, y1: 12.3, deep: 0.45, splay: 0.22, lights: 1, cap: 0.75, cover: SLATE });
  wing(m, A, G, 2.9, [up(0.55, 1.05, 10.6, 12.1, { style: 'tall' }), down(0.55, 1.05, 7.6, 9.2, { style: 'tall' })]);

  // The great gable: the dining room's bay window over the garden, in a lower gable that stands forward of the main one.
  const M = { mid: 20.97, half: 5.33, o: 8.8, ridge: 16.5, eave: 12.95 }, F = { mid: 21.05, half: 3.12, o: 11.12, ridge: 15.15, eave: 13.05 };
  m.wall(A, { u0: M.mid - M.half, u1: M.mid + M.half, o: M.o, y0: FOOT, top: [[M.mid - M.half, M.eave], [M.mid, M.ridge], [M.mid + M.half, M.eave]], look: STONE,
    holes: [up(16.65, 17.55, 10.5, 12.5, { style: 'one', lintel: LOOK.coping }), up(24.2, 25.2, 10.5, 12.5, { style: 'one', lintel: LOOK.coping }), down(16.65, 17.55, 7.1, 9.3, { style: 'one', lintel: LOOK.coping }), down(24.2, 25.2, 7.1, 9.3, { style: 'one', lintel: LOOK.coping })] });
  wing(m, A, M, -29.5, [up(0.6, 1.75, 10.5, 12.4, { style: 'one' }), down(0.6, 1.75, 7.4, 9.2, { style: 'one' })], [up(2.6, 5.8, 9.95, 12.2, { style: 3, sill: false }), down(1.4, 2.4, 7.1, 9.2, { style: 'one' })], true);
  m.wall(A, { u0: F.mid - F.half, u1: F.mid + F.half, o: F.o, y0: FOOT, top: [[F.mid - F.half, F.eave], [F.mid, F.ridge], [F.mid + F.half, F.eave]], look: STONE, holes: [down(19.4, 20.85, 7.1, 9.05, { lintel: LOOK.coping }), down(21.75, 23.15, 7.1, 9.05, { lintel: LOOK.coping })] });
  m.bay(A, F.o, { u0: 19.25, u1: 22.95, y0: 10.4, y1: 12.55, deep: 0.8, splay: 0.75, lights: 3, cap: 0.95, cover: SLATE });
  wing(m, A, F, 8.8, [], [down(0.8, 1.35, 7.4, 9.2, { style: 'one' })]);
  m.pipe(A, 24.4, 8.8, FOOT, 12.8);
  m.chimney(A, { u: 15.2, o: 0.9, y0: 14, y1: 16.6, look: RENDER, pots: 1 });

  // The balcony on its south side, with a stair down to the garden.
  const s = M.mid + M.half;
  m.box(A, s, s + 2.3, 2.6, 7.4, 9.62, 9.86, LOOK.tarred, { under: true, back: true });
  m.railing(A, [[s, 7.36], [s + 2.26, 7.36], [s + 2.26, 3.9]], 9.86); m.railing(A, [[s + 2.26, 3.9, 9.86], [s + 5.6, 3.9, 7.1]], 0); m.railing(A, [[s + 2.26, 2.7, 9.86], [s + 5.6, 2.7, 7.1]], 0);
  for (let i = 0; i < 14; i++) m.box(A, s + 2.3 + i * 0.236, s + 2.3 + (i + 1) * 0.236, 2.72, 3.88, 9.6 - i * 0.197, 9.66 - i * 0.197, LOOK.tarred, { under: true, back: true });
  for (const o of [2.8, 7.2]) m.box(A, s + 2.0, s + 2.22, o - 0.11, o + 0.11, FOOT, 9.62, LOOK.coping, { back: true });

  // The south wing behind it, stepping down twice.
  const S = [{ u0: 21, u1: 33.4, ridge: 15.4, front: [3.8, 11.45], back: [-7.4, 11.5] }, { u0: 33.4, u1: 37.3, ridge: 13.5, front: [1.6, 10.95], back: [-5.2, 11] }, { u0: 37.3, u1: 40.4, ridge: 12.0, front: [1.2, 10], back: [-4.6, 10] }];
  for (const [i, w] of S.entries()) {
    const look = i ? STONE : RENDER, f = new Frame(...pick(A.at(0, -1.85, 0)), 0.22, 0.9755), front = [w.front[0] + 1.85, w.front[1]], b = [w.back[0] + 1.85, w.back[1]];
    bay(m, f, { ...w, front, back: b, look, holes: i === 0 ? [down(29.6, 30.5, 7.8, 9.3, { style: 'tall' }), down(31.4, 32.3, 7.8, 9.3, { style: 'tall' })] : i === 1 ? [down(35, 35.9, 8, 9.4, { style: 'tall' })] : [] });
    gable(m, f, { u: w.u1, way: 1, ridge: w.ridge, front, back: b, look });
    if (!i) m.skylight(f, { u0: 26.55, u1: 27.65, mid: 0, ridge: w.ridge, o: front[0], y: front[1], from: 0.28, to: 0.45 });
  }

  // The north-west block: stone with a balcony at its end, then a rendered bay with two box windows, a chimney on the wall between.
  bay(m, B, { u0: -5.5, u1: 0, ridge: 14.55, front: [3.6, 12.0], back: [-4.2, 11.6], look: STONE, holes: [up(-3.6, -2.35, 9.95, 11.5), down(-3.3, -2.4, 7.8, 9.0)] });
  bay(m, B, { u0: 0, u1: 8, ridge: 14.75, front: [3.95, 12.1], back: [-4.2, 11.8], look: RENDER, holes: [down(1.95, 3.45), down(5.2, 6.7)] });
  for (const [u0, u1] of [[1.9, 3.5], [5.15, 6.75]]) m.boxWindow(B, 3.95, { u0, u1, y0: 10.35, y1: 11.9 });
  for (const u of [0, 8]) m.parapet(B, { u, ridge: 14.75, front: [4.01, 12.05], back: [-4.2, 11.8], y0: FOOT, look: RENDER });
  m.quoins(B, { u: -0.16, o: 4.01, y0: FLOOR, y1: 11.7 });
  m.chimney(B, { u: 0, o: -0.7, y0: 14, y1: 15.55, look: RENDER });
  for (const [u, o] of [[-0.35, 3.6], [1.12, 3.95], [4.3, 3.95], [7.5, 3.95]]) m.pipe(B, u, o, FOOT, 11.95);
  // Its end, from P68: glazed doors under a slate hood onto a balcony that runs from left of them to the corner, a white door and a small window below.
  const N = gable(m, B, { u: -5.5, way: -1, ridge: 14.55, front: [3.6, 12.0], back: [-4.2, 11.6], holes: [up(-1.1, 1.6, 9.42, 11.5, { style: 2, sill: false, lintel: null }), down(-0.2, 1.3, 7.75, 8.95), down(-1.85, -1.05, 7.0, 9.0, { style: 'door', sill: false })] });
  const hood = [[-1.45, 0.02], [-1.15, 0.85], [1.65, 0.85], [1.95, 0.02]]; // hipped, on a white board
  for (let i = 0; i < 3; i++) { const [p, q] = [hood[i], hood[i + 1]], out = i - 1; m.flat(N, [[...p, 11.72], [...q, 11.72], [0.25, 0.02, 13.0]], [out, 1, 1], SLATE); m.flat(N, [[...p, 11.58], [...q, 11.58], [...q, 11.73], [...p, 11.73]], [out, i === 1 ? 1 : 0.3, 0], LOOK.white); }
  m.flat(N, hood.map((p) => [...p, 11.58]), [0, 0, -1], LOOK.white);
  m.box(N, -1.5, 3.55, 0, 1.6, 9.12, 9.4, LOOK.tarred, { under: true });
  m.railing(N, [[-1.46, 0], [-1.46, 1.56], [3.51, 1.56], [3.51, 0]], 9.4);
  m.box(N, -1.48, -1.24, 1.3, 1.54, FOOT, 9.12, LOOK.coping, { back: true });

  // The ranges behind, from the survey: [ridge from x, z, to x, z, half its width, eaves, ridge, finish, which ends show a gable].
  for (const [ax, az, bx, bz, half, eave, ridge, look, ends, holes = [], extra] of [
    [1489.5, -6239.6, 1505.6, -6251.9, 4.1, 11.9, 14.8, RENDER, 2],
    [1495.2, -6227.6, 1513.8, -6232.4, 4.45, 12.4, 15.1, STONE, 0],
    [1512.2, -6232.6, 1523.6, -6230.0, 5.1, 11.9, 14.7, STONE, 2],
    [1486.4, -6272.6, 1494.4, -6263.6, 4.25, 11.8, 14.5, RENDER, 1, [up(1.2, 2.3, 9.9, 11.3), up(3.2, 6.6, 9.4, 11.4, { style: 4, sill: false }), up(8.6, 9.8, 9.9, 11.3), down(1.2, 2.3), down(8.6, 9.8)], 'loft'],
    [1494.4, -6263.6, 1501.4, -6255.9, 4.25, 11.8, 14.4, STONE, 3, [up(3.0, 4.3, 9.9, 11.3), up(7, 8.3, 9.9, 11.3), down(3.0, 4.3), down(7, 8.3)]],
    [1470.9, -6285.1, 1477.6, -6276.0, 4.5, 11.3, 13.5, STONE, 3, [down(1.2, 4.6, 8.7, 10.9, { style: 4, sill: false }), down(6.6, 9.2, 8.7, 10.9, { style: 3, sill: false })]],
    [1477.6, -6276.0, 1483.2, -6268.4, 4.4, 11.1, 13.2, STONE, 3, [down(6.2, 7.2, 8.6, 10.6, { style: 'one' })]],
  ]) {
    const f = new Frame(ax, az, bx - ax, bz - az), L = Math.hypot(bx - ax, bz - az), front = [half, eave], b = [-half, eave];
    bay(m, f, { u0: 0, u1: L, ridge, front, back: b, look, holes });
    if (ends & 1) gable(m, f, { u: 0, way: -1, ridge, front, back: b, look: STONE }); if (ends & 2) gable(m, f, { u: L, way: 1, ridge, front, back: b, look: STONE });
    if (extra === 'loft') { m.box(f, 2.7, 7.2, half, half + 1.3, 9.1, 9.3, LOOK.tarred, { under: true }); m.railing(f, [[2.7, half], [2.7, half + 1.26], [7.2, half + 1.26], [7.2, half]], 9.3); for (const s of [1, -1]) m.flat(f, [[4.9, half + 0.3, 13.1], [4.9, 1.2, 13.1], [4.9 + s * 2.2, 1.2, 11.75], [4.9 + s * 2.2, half + 0.3, 11.75]], [s, 0, 1], SLATE); m.flat(f, [[2.9, half + 0.05, 11.75], [6.9, half + 0.05, 11.75], [4.9, half + 0.05, 13]], [0, 1, 0], LOOK.white); }
  }
  plant(mesh, gardens.karma, level);
  // Flat roofs in the corners between them.
  for (const [ax, az, bx, bz, half, y] of [[1501.2, -6258.8, 1507.5, -6248.4, 2.2, 12], [1503.3, -6222.0, 1505.6, -6210.0, 2.2, 10.9]]) { const f = new Frame(ax, az, bx - ax, bz - az); m.box(f, 0, Math.hypot(bx - ax, bz - az), -half, half, FOOT, y, { ...RENDER }, { back: true }); }
}

const pick = ([x, , z]) => [x, z];

// What stands behind a gable on the front: its two side walls and its roof, running back to `to`. Holes are metres in from the front.
function wing(m, f, { mid, half, o, ridge, eave }, to, left = [], right = [], far = false) {
  const g = new Frame(...pick(f.at(mid, 0, 0)), f.n[0], f.n[1]), flip = ({ u0, u1, ...h }) => ({ lintel: LOOK.coping, ...h, u0: o - u1, u1: o - u0 }); // u runs out towards the front
  // The frame's own right hand is the side at lower u of f.
  const a = { u0: to, u1: o };
  m.wall(g, { ...a, o: half, y0: FOOT, top: [[to, eave], [o, eave]], look: STONE, holes: left.map(flip) });
  m.wall(g.back(), { u0: -o, u1: -to, o: half, y0: FOOT, top: [[-o, eave], [-to, eave]], look: STONE, holes: right.map((h) => { const q = flip(h); return { ...q, u0: -q.u1, u1: -q.u0 }; }) });
  m.roof(g, { ...a, ridge, front: [half, eave], back: [-half, eave], cover: SLATE });
  m.parapet(g, { u: o - 0.15, ridge, front: [half, eave], back: [-half, eave], y0: eave - 0.5, look: STONE, rise: 0.18 });
  if (far) gable(m, g, { u: to, way: -1, ridge, front: [half, eave], back: [-half, eave] });
}
