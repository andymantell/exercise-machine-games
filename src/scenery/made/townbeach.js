// The row of buildings on Town Beach, Hugh Town, as an aerial photograph from over the harbour shows it. Openings were measured on it (tools/scenery/fronts.json,
// good to about 0.3 m) and roofs by the laser survey; here is what those two do not hold: bays, balconies, dormers, a roof of tiles that leans back, garden
// walls. Depths, and everything on the sides and backs, are judged. Heights are metres above mean sea level unless they follow `b.base`.
import { COVERS, Frame, LOOK, WALLS, lin } from '../parts.js';
import { plant } from '../garden.js';
import { LAYER } from '../textures.js';
import gardens from './gardens.gen.js';

const TILES = { layer: LAYER.slate, color: lin(0x8a7048) }, HUNG = { layer: LAYER.slate, color: lin(0x74787a) }, WHITE = WALLS.white, STONE = { layer: LAYER.rubble, color: lin(0xb5a68c) };
const FELT = { layer: LAYER.concrete, color: lin(0x98a0a5) }, LICHENED = { layer: LAYER.slate, color: lin(0x77705f) }, TEAL = { layer: LAYER.render, color: lin(0x5d8f93) }, ORANGE = { layer: LAYER.concrete, color: lin(0xb4643a) };
const STYLE = { 1: 1, 2: 2, 40: { split: [0.66], vent: [0, 0.7] }, 41: { split: [0.34], vent: [0.7, 0] }, 42: { split: [0.22, 0.78], vent: [0.7, 0, 0.7] }, 43: { split: [], vent: [0.74] }, 46: { split: [0.5], vent: [0.45, 0.45] } };

// Wall e of a building: its frame, u from the left as seen from outside, its length, and what fronts.json has on it.
function face(b, e) {
  const o = b.outline, p = o[e], q = o[(e + 1) % o.length], long = Math.hypot(q[0] - p[0], q[1] - p[1]), marks = [];
  let area = 0; o.forEach((r, i) => { const s = o[(i + 1) % o.length]; area += r[0] * s[1] - s[0] * r[1]; });
  const turned = area > 0, f = turned ? new Frame(q[0], q[1], p[0] - q[0], p[1] - q[1]) : new Frame(p[0], p[1], q[0] - p[0], q[1] - p[1]);
  for (let i = 0; i < b.fronts.length; i += 6) if (b.fronts[i] === e) {
    const [, mid, y, w, h, kind] = b.fronts.slice(i, i + 6), m = turned ? long - mid / 100 : mid / 100;
    marks.push({ u0: m - w / 200, u1: m + w / 200, y0: b.base + y / 100, y1: b.base + (y + h) / 100, kind, style: STYLE[kind] ?? (kind % 10 || 1) });
  }
  return { f, long, marks };
}

// The two blocks of flats: white walls, the top floor hung with tiles that lean back, its windows standing out of them in white boxes,
// a flat felt roof with battens. `bays` are the groups of windows below that stand out from the wall.
function flats(e, { battens, bays, lean = 0.75, plinth }) {
  return (m, level, b) => {
    const { f, long, marks } = face(b, e), k = b.blocks[0], deep = Math.min(k.l, k.w), top = b.base + k.ridge, tiles = marks.find((w) => w.kind === 50).y0, glass = marks.filter((w) => w.kind < 50), low = glass.filter((w) => w.y1 < tiles + 0.3), high = glass.filter((w) => w.y1 >= tiles + 0.3);
    const inBay = (w) => bays.find((a) => w.u0 > a.u0 - 0.2 && w.u1 < a.u1 + 0.2 && w.y0 > a.y0 - 0.2 && w.y1 < a.y1 + 0.2);
    m.wall(f, { u0: 0, u1: long, y0: b.foot, top: [[0, tiles], [long, tiles]], look: WHITE, holes: low.filter((w) => !inBay(w)) });
    const side = [[1, long], [-1, 0]].map(([way, u]) => [way, u, f.across(u, 0, way)]);
    for (const [way, , g] of side) {
      const far = way > 0 ? 0 : -deep, lineTop = way > 0 ? [[0, tiles], [lean, top], [deep, top]] : [[-deep, top], [-lean, top], [0, tiles]]; // on the right u runs back, on the left forward
      const holes = [0.3, 0.68].flatMap((t) => [1.6, 4.3].map((h) => ({ u0: far + deep * t - 0.5, u1: far + deep * t + 0.5, y0: b.base + h, y1: b.base + h + 1.1, style: 1 }))); // guessed
      m.wall(g, { u0: far, u1: far + deep, y0: b.foot, top: lineTop, look: WHITE, holes });
    }
    const back = f.back(0, -deep), n = Math.floor(long / 3);
    m.wall(back, { u0: -long, u1: 0, y0: b.foot, top: [[-long, top], [0, top]], look: WHITE, holes: Array.from({ length: n * 3 }, (_, i) => { const u = -long + (Math.floor(i / 3) + 0.5) * (long / n), y = b.base + 1.5 + (i % 3) * 2.7; return { u0: u - 0.6, u1: u + 0.6, y0: y, y1: y + 1.1, style: 2 }; }) }); // guessed
    // the tiles, with a drip board at their foot
    m.flat(f, [[-0.03, 0.1, tiles - 0.05], [long + 0.03, 0.1, tiles - 0.05], [long + 0.03, -lean, top], [-0.03, -lean, top]], [0, 1, 0.3], TILES);
    m.box(f, 0, long, 0, 0.09, tiles - 0.16, tiles - 0.05, LOOK.white, { under: true });
    for (const w of high) {
      const g = 0.2, a = w.u0 - g, z = w.u1 + g;
      m.wall(f, { u0: a, u1: z, o: 0.16, y0: w.y0 - g, top: [[a, w.y1 + g], [z, w.y1 + g]], look: LOOK.white, holes: [{ ...w, deep: 0.05, sill: false }] });
      for (const [s, u] of [[-1, a], [1, z]]) m.flat(f, [[u, 0.16, w.y0 - g], [u, -lean, w.y0 - g], [u, -lean, w.y1 + g], [u, 0.16, w.y1 + g]], [s, 0, 0], LOOK.white);
      m.box(f, a - 0.05, z + 0.05, -lean, 0.24, w.y1 + g - 0.02, w.y1 + g + 0.08, LOOK.white, { under: true });
      m.flat(f, [[a, 0.16, w.y0 - g], [z, 0.16, w.y0 - g], [z, -0.1, w.y0 - g], [a, -0.1, w.y0 - g]], [0, 0, -1], LOOK.white);
    }
    // the flat roof
    m.flat(f, [[-0.1, -lean + 0.12, top + 0.05], [long + 0.1, -lean + 0.12, top + 0.05], [long + 0.1, -deep - 0.1, top + 0.05], [-0.1, -deep - 0.1, top + 0.05]], [0, 0, 1], FELT);
    m.box(f, -0.14, long + 0.14, -lean, -lean + 0.17, top - 0.16, top + 0.09, LOOK.white, { under: true, back: true });
    for (const u of [-0.14, long]) m.box(f, u, u + 0.14, -deep - 0.1, -lean + 0.1, top - 0.14, top + 0.09, LOOK.white, { under: true });
    for (let i = 1; i <= battens; i++) { const u = (long * i) / (battens + 1); m.box(f, u - 0.05, u + 0.05, -deep, -lean + 0.1, top + 0.04, top + 0.13, LOOK.lead, { back: true }); }
    if (plinth) m.box(f, 0, long, 0, 0.05, b.foot, plinth, WALLS.bluegrey);
    for (const u of [0.18, long - 0.18]) m.pipe(f, u, 0, b.foot, tiles);
    for (const a of bays) {
      const d = a.deep, own = low.filter((w) => inBay(w) === a);
      m.wall(f, { u0: a.u0, u1: a.u1, o: d, y0: a.y0, top: [[a.u0, a.y1], [a.u1, a.y1]], look: LOOK.white, holes: own.map((w) => ({ ...w, deep: 0.05, sill: false })) });
      for (const [s, u] of [[-1, a.u0], [1, a.u1]]) m.flat(f, [[u, d, a.y0], [u, 0, a.y0], [u, 0, a.y1], [u, d, a.y1]], [s, 0, 0], LOOK.white);
      m.box(f, a.u0 - 0.08, a.u1 + 0.08, 0, d + 0.1, a.y1, a.y1 + 0.12, LOOK.white, { under: true });
      m.flat(f, [[a.u0, 0, a.y0], [a.u1, 0, a.y0], [a.u1, d, a.y0], [a.u0, d, a.y0]], [0, 0, -1], LOOK.lead);
      for (const [y0, y1] of a.hung) m.box(f, a.u0 - 0.04, a.u1 + 0.04, 0, d + 0.05, y0, y1, HUNG, { under: true });
    }
  };
}

const wrap = (build) => (mesh, level, b, Maker) => build(new Maker(mesh, level), level, b);

// The gabled house at the west end of the park: one roof with its gable clipped, a second beside it, a slate lean-to of glazed doors on
// a yard, and a tall stone wing down to the beach with a wall across to it.
function parkHouse(m) {
  const f = new Frame(410.3, -580, -6.3, 1.7), foot = 2.6, yard = 3.5, slate = LICHENED, grey = { layer: LAYER.render, color: lin(0x8b918d) }, sash = (u0, u1, y0 = 7.65, y1 = 9.65) => ({ u0, u1, y0, y1, style: 'tall', lintel: null });
  const A = { r: 5.3, y: 12.45, clip: 10.1, back: -14.2 }, l = (u) => 12.45 - (5.3 - u) * 0.7, r = (u) => 12.45 - (u - 5.3) * 0.5; // the first roof's two slopes
  const a0 = 1.95, v = 8.4, B = { r: 11.0, y: 12.15, back: -18 }, e2 = 13.6, q = (u) => 12.15 - (u - 11) * 0.85, s = (u) => 12.15 - (11 - u) * ((12.15 - r(v)) / (11 - v));
  m.wall(f, { u0: 0, u1: a0, y0: foot, top: [[0, l(0)], [a0, A.clip]], look: WHITE, holes: [{ u0: 0.5, u1: 1.1, y0: 6.9, y1: 7.8, style: 'pair' }, { u0: 0.3, u1: 1.4, y0: yard + 0.1, y1: yard + 2.1, style: 2 }] });
  m.wall(f, { u0: a0, u1: v, y0: foot, top: [[a0, A.clip], [v, A.clip]], look: grey, holes: [sash(3.9, 4.85), sash(6.1, 7.05), { u0: 3.4, u1: 5.9, y0: yard, y1: 5.65, style: { split: [0.25, 0.5, 0.75], grid: [1, 4] }, sill: false }, { u0: 7, u1: 7.9, y0: yard, y1: 5.65, style: { split: [0.5], grid: [1, 4] }, sill: false }] });
  m.wall(f, { u0: v, u1: e2, y0: foot, top: [[v, A.clip], [e2, q(e2)]], look: WHITE, holes: [sash(9.2, 10.15, 7.6, 9.6), sash(11.9, 12.85, 7.6, 9.6)] });
  // roofs: the fronts lean back above the walls
  const lip = 0.22, T = 0.1, tip = (o) => [A.r, o, A.y + T], in1 = -2.6, in2 = -2.8;
  m.flat(f, [[-lip, lip, l(-lip) + T], [a0, lip, l(a0) + T], tip(in1), tip(A.back), [-lip, A.back, l(-lip) + T]], [-1, 0, 1], slate);
  m.flat(f, [tip(in1), tip(A.back), [v, A.back, r(v) + T], [v, -0.9, r(v) + T]], [1, 0, 1], slate);
  m.flat(f, [[a0, lip, A.clip + T], [v - 0.1, lip, A.clip + T], [v, -0.9, r(v) + T], tip(in1)], [0, 1, 1], slate);
  m.flat(f, [[v, -0.9, s(v) + T], [B.r, in2, B.y + T], [B.r, B.back, B.y + T], [v, B.back, s(v) + T]], [-1, 0, 1], slate);
  m.flat(f, [[B.r, in2, B.y + T], [B.r, B.back, B.y + T], [e2 + lip, B.back, q(e2 + lip) + T], [e2 + lip, lip, q(e2 + lip) + T]], [1, 0, 1], slate);
  m.flat(f, [[v - 0.1, lip, A.clip + T], [e2 + lip, lip, q(e2 + lip) + T], [B.r, in2, B.y + T], [v, -0.9, s(v) + T]], [0, 1, 1], slate);
  m.box(f, a0, e2 + lip, 0, lip, 9.98, A.clip + T - 0.01, LOOK.white, { under: true });
  m.box(f, a0, e2 + lip, lip, lip + 0.1, 10.05, A.clip + T, LOOK.black, { under: true });
  for (const [u, o, tilt] of [[A.r, in1, A], [B.r, in2, B]]) {
    m.box(f, u - 0.14, u + 0.14, tilt.back, o, tilt.y + 0.06, tilt.y + 0.2, LOOK.lichen);
    m.skylight(f, { u0: u - 0.35, u1: u + 0.35, mid: o, ridge: tilt.y, o: lip, y: A.clip, from: 0.45, to: 0.75 });
    m.chimney(f, { u: u - 0.4, o: o - 0.9, y0: 11.5, y1: 14, l: 0.7, w: 2, look: WHITE, pots: 1 });
    if (m.level > 1) for (const k of [-1, -0.3, 0.4]) m.mesh.bar(f.at(u - 0.4 + k * 0.8, o - 0.9, 14.1), f.at(u - 0.4 + k * 0.8, o - 0.9, 14.5), 0.12, { layer: LAYER.render, color: lin(0xa8583c) }, 8);
  }
  const W = f.across(0, 0, -1), E = f.across(e2, 0, 1); // the sides and the back
  m.wall(W, { u0: A.back, u1: 0, y0: foot, top: [[A.back, l(0)], [0, l(0)]], look: WHITE, holes: [-12, -8, -4].flatMap((u) => [4.6, 7.1].map((y) => ({ u0: u, u1: u + 0.9, y0: y, y1: y + 1.35, style: 'tall' }))) });
  m.wall(E, { u0: 0, u1: -B.back, y0: foot, top: [[0, q(e2)], [-B.back, q(e2)]], look: WHITE, holes: [3, 8, 13].map((u) => ({ u0: u, u1: u + 0.9, y0: 7.4, y1: 8.8, style: 'tall' })) });
  const K = f.back(), kb = (a, b, o, top, holes = []) => m.wall(K, { u0: -b, u1: -a, o, y0: foot, top, look: WHITE, holes });
  kb(0, v, -A.back, [[-v, r(v)], [-A.r, A.y], [0, l(0)]], [-6.5, -3].map((u) => ({ u0: u, u1: u + 0.9, y0: 7.3, y1: 8.7, style: 'tall' })));
  kb(v, e2, -B.back, [[-e2, q(e2)], [-B.r, B.y], [-v, s(v)]], [{ u0: -11.5, u1: -10.6, y0: 7.3, y1: 8.7, style: 'tall' }]);
  m.flat(f, [[v, A.back, foot], [v, B.back, foot], [v, B.back, s(v)], [v, A.back, s(v)]], [-1, 0, 0], WHITE);
  // the lean-to
  const lo = 2.2, ly = 6.0;
  m.flat(f, [[1.7, 0, 7.35], [9, 0, 7.35], [9, lo + 0.15, ly - 0.05], [1.7, lo + 0.15, ly - 0.05]], [0, 1, 1], slate);
  m.box(f, 1.7, 9, lo, lo + 0.2, ly - 0.2, ly - 0.07, LOOK.white, { under: true, back: true });
  for (const u of [3.9, 5.7, 7.6]) m.skylight(f, { u0: u, u1: u + 0.65, mid: 0, ridge: 7.27, o: lo, y: ly - 0.08, from: 0.25, to: 0.68 });
  m.wall(f, { u0: 1.9, u1: 9, o: lo - 0.1, y0: foot, top: [[1.9, ly - 0.05], [9, ly - 0.05]], look: WHITE, holes: [{ u0: 3.4, u1: 5.9, y0: yard, y1: 5.55, style: { split: [0.25, 0.5, 0.75], grid: [1, 4] }, sill: false }, { u0: 7, u1: 7.9, y0: yard, y1: 5.55, style: { split: [0.5], grid: [1, 4] }, sill: false }] });
  m.flat(f, [[1.9, 0, foot], [1.9, lo - 0.1, foot], [1.9, lo - 0.1, ly], [1.9, 0, 7.25]], [-1, 0, 0], WHITE);
  // the wing on the right: one slope falling to the yard, between stone walls
  const w0 = 9, w1 = 12.4, wf = 9.3, hi = 7.0, lw = 5.75;
  m.flat(f, [[w0 - 0.15, 0, lw + 0.35], [w1, 0, hi + 0.35], [w1, wf - 0.2, hi], [w0 - 0.15, wf - 0.2, lw]], [-1, 0, 2], { layer: LAYER.slate, color: lin(0x6d8288) });
  m.flat(f, [[w0, 0, foot], [w0, wf, foot], [w0, wf, lw], [w0, 0, lw + 0.35]], [-1, 0, 0], WHITE);
  wallTop(m, f, [[w1 + 0.2, 0, hi + 0.7], [w1 + 0.2, wf + 0.3, hi + 0.3]], foot, 0.4, STONE);
  wallTop(m, f, [[w0 - 0.2, wf + 0.3, 5.5], [w1 + 0.4, wf + 0.3, 6.6]], foot - 0.5, 0.45, STONE);
  // the yard, its wall to the beach with the boat doors, red leaves folded back
  m.flat(f, [[-3.5, wf + 0.3, yard], [w0, wf + 0.3, yard], [w0, lo - 0.1, yard], [-3.5, lo - 0.1, yard]], [0, 0, 1], { layer: LAYER.concrete, color: lin(0x9c9484) });
  const d0 = 4.7, d1 = 7.0, dy = 4.55, wo = wf + 0.5, RED = { layer: LAYER.boards, color: lin(0xb06034) };
  wallTop(m, f, [[-3.6, wf + 0.3, 5.0], [w0 - 0.2, wf + 0.3, 5.3]], 1.6, 0.45, STONE);
  m.box(f, d0, d1, wo, wo + 0.06, 2.35, dy, LOOK.white, { under: true }); m.window(f, wo + 0.07, { u0: d0 + 0.05, u1: d1 - 0.05, y0: 2.4, y1: dy - 0.05, style: { split: [0.5] }, frame: 0.09 });
  for (const [a, z] of [[d0 - 1.2, d0 - 0.04], [d1 + 0.04, d1 + 1.2]]) m.box(f, a, z, wo, wo + 0.07, 2.35, dy, RED, { under: true });
  wallTop(m, f, [[-3.6, wf + 0.3, 5.0], [-3.6, 3.5, 6.0], [-1, 0, 7.4]], foot - 0.6, 0.4, WHITE);
  // the garden wall on to the next house, with its door
  const g = new Frame(395.2, -585.9, -9.1, 2.8);
  wallTop(m, g, [[-0.4, 0, 4.6], [1.2, 0, 4.6]], 2, 0.4, STONE); wallTop(m, g, [[2.2, 0, 4.55], [9.4, 0, 4.7]], 2, 0.4, STONE);
  m.box(g, 1.2, 2.2, -0.05, 0.02, 2.6, 4.3, { layer: LAYER.boards, color: lin(0x7fa3b4) }, { back: true });
  m.box(g, 6.7, 7.8, 0.18, 0.24, 2.5, 4.4, { layer: LAYER.boards, color: lin(0x23302f) }); m.box(g, 6.55, 7.95, 0.18, 0.3, 4.4, 4.6, LOOK.coping, { under: true });
}

// A free wall along [u, o, top] points, `wide` thick, with a rough coping.
function wallTop(m, f, line, y0, wide, look) {
  for (let i = 1; i < line.length; i++) {
    const [a, p, h] = line[i - 1], [b, q, k] = line[i], P = f.at(a, p, 0), Q = f.at(b, q, 0), g = new Frame(P[0], P[2], Q[0] - P[0], Q[2] - P[2]), L = Math.hypot(b - a, q - p), w = wide / 2;
    for (const s of [1, -1]) {
      m.flat(g, [[0, s * w, y0], [L, s * w, y0], [L, s * w, k], [0, s * w, h]], [0, s, 0], look);
      m.flat(g, [[0, s * (w + 0.05), h], [L, s * (w + 0.05), k], [L, s * (w + 0.05), k + 0.1], [0, s * (w + 0.05), h + 0.1]], [0, s, 0], LOOK.coping);
    }
    m.flat(g, [[0, -w - 0.05, h + 0.1], [L, -w - 0.05, k + 0.1], [L, w + 0.05, k + 0.1], [0, w + 0.05, h + 0.1]], [0, 0, 1], LOOK.coping);
    for (const [u, y, s] of [[0, h, -1], [L, k, 1]]) m.flat(g, [[u, -w, y0], [u, w, y0], [u, w, y + 0.1], [u, -w, y + 0.1]], [s, 0, 0], look);
  }
}

// The boats drawn up on the sand go with the house in the middle of them.
const withBoats = (build) => (mesh, level, b, Maker) => { build(new Maker(mesh, level), level, b); plant(mesh, gardens.townbeach, level); };

const keep = (b, drop) => { const out = []; for (let i = 0; i < b.fronts.length; i += 6) { const w = b.fronts.slice(i, i + 6); if (!drop(w)) out.push(...w); } return out; };
const block = (b, i, more) => b.blocks.map((k, j) => (j === i ? { ...k, ...more } : k));

export const TOWN_BEACH = {
  232927544: wrap(parkHouse),
  992434342: () => {}, // its roof is the second of the two in parkHouse
  232913828: wrap(flats(2, { battens: 3, plinth: 3.95, bays: [{ u0: 1.42, u1: 4.68, y0: 6.55, y1: 9.0, deep: 0.45, hung: [[6.5, 7.22]] }, { u0: 12.65, u1: 15.9, y0: 6.55, y1: 9.0, deep: 0.45, hung: [[6.5, 7.22]] }] })),
  992434336: withBoats(flats(1, { battens: 2, bays: [{ u0: 8.95, u1: 15.2, y0: 3.95, y1: 9.02, deep: 0.55, hung: [[6.35, 7.2]] }] })),
  // The big stone house: by the laser survey its front part is 8 m wide, not the map's 11, and flat.
  232829948: {
    edit(b) {
      const at = b.outline.findIndex(([x, z]) => Math.abs(x - 389) < 0.2 && Math.abs(z + 585.2) < 0.2), outline = b.outline.slice(), faces = [...b.faces], fronts = b.fronts.slice();
      outline.splice(at, 1, [389.8, -571.9], [386.2, -584.4]); faces.splice(at, 0, '2');
      for (let i = 0; i < fronts.length; i += 6) if (fronts[i] >= at) { if (fronts[i] === at) fronts[i + 1] -= 290; fronts[i]++; }
      return { ...b, wall: 'coursed', outline, faces: faces.join(''), fronts, blocks: block(b, 0, { x: 384.2, z: -576.8, w: 8.1, cover: { layer: LAYER.concrete, color: lin(0x6e655b) } }), trim: { board: LOOK.white, gutter: LOOK.white, tiles: LOOK.lichen } };
    },
  },
  232913852: { edit: (b) => ({ ...b, trim: { board: LOOK.white, gutter: LOOK.white, tiles: LOOK.lichen } }) },
  // The narrow house with a clipped gable, orange tiles on its ridge and a timber balcony.
  992434333: {
    edit: (b) => ({ ...b, wall: 'coursed', stacks: [], blocks: block(b, 0, { roof: 4, eave: 5.9, ridge: 8.9 }), trim: { board: LOOK.tarred, gutter: LOOK.black, tiles: ORANGE } }),
    add(m, b) {
      const { f } = face(b, 1), y = b.base + 2.65, u0 = 1.05, u1 = 4.95;
      m.box(f, u0, u1, 0, 0.95, y - 0.16, y, LOOK.tarred, { under: true }); m.railing(f, [[u0 + 0.05, 0.05], [u0 + 0.05, 0.9], [u1 - 0.05, 0.9], [u1 - 0.05, 0.05]], y, { high: 0.95 });
      for (const u of [u0 + 0.1, u1 - 0.2]) m.box(f, u, u + 0.12, 0, 0.8, y - 0.36, y - 0.16, LOOK.tarred, { under: true });
      const t = b.base + 4.55; m.box(f, 1.9, 3.95, 0, 0.45, t - 0.1, t, LOOK.tarred, { under: true }); m.railing(f, [[1.95, 0.02], [1.95, 0.42], [3.9, 0.42], [3.9, 0.02]], t, { high: 0.85, gap: 0.16, board: 0.04 });
    },
  },
  // Stone, with slate between its windows, and a gable hung with it.
  992434332: {
    edit: (b) => ({ ...b, wall: 'coursed', dormers: [], stacks: [], blocks: [{ ...b.blocks[1], roof: 1, eave: 7.0, ridge: 9.9 }], fronts: [...b.fronts, 1, 485, 698, 970, 300, 53], trim: { board: LOOK.white, gutter: LOOK.white, tiles: LOOK.lichen } }),
    add(m, b) {
      const { f, long } = face(b, 1), y = b.base, mid = long / 2, at = { mid, ridge: y + 9.9, y: y + 7 };
      const roof = f.across(mid, 0, 1); // its o runs against u; its u runs back from the front
      for (const [s, u, k] of [[1, 3, 0.25], [1, 4.6, 0.55], [-1, 2.6, 0.3]]) m.skylight(roof, { u0: u, u1: u + 0.75, mid: 0, ridge: at.ridge, o: s * mid, y: at.y, from: k, to: k + 0.24 });
    },
  },
  // Stone in front under one slope; behind it a floor higher with a strip of windows.
  992434331: {
    edit: (b) => ({ ...b, wall: 'coursed', blocks: block(b, 0, { roof: 3, turn: 1, eave: 6.62, ridge: 7.6, cover: LICHENED }), trim: { board: LOOK.white, gutter: LOOK.white } }),
    add(m, b) {
      const k = b.blocks[1], n = [Math.sin(k.a), -Math.cos(k.a)], t = [Math.cos(k.a), Math.sin(k.a)], s = t[0] < 0 ? 1 : -1, v = Math.abs(n[1]) > Math.abs(t[1]);
      const dir = v ? t.map((x) => x * s) : n.map((x) => x * (n[0] < 0 ? 1 : -1)), wide = v ? k.l : k.w, deep = v ? k.w : k.l, g = new Frame(k.x - (dir[0] * wide) / 2, k.z - (dir[1] * wide) / 2, ...dir), o = deep / 2, y = b.base + 7.75;
      m.box(g, 0.1, 2.0, o, o + 0.06, y - 0.1, b.base + 9.45, TILES); m.box(g, 2.0, 9.4, o, o + 0.07, y - 0.1, y + 1.6, LOOK.white, { under: true });
      for (const [u0, u1, style] of [[2.15, 4.3, { split: [0.3], vent: [0.7, 0] }], [4.5, 6.2, 1], [6.3, 8.0, { split: [0.62], vent: [0, 0.7] }], [8.3, 9.25, 1]]) m.window(g, o + 0.08, { u0, u1, y0: y + 0.05, y1: y + 1.4, style });
    },
  },
  // The cream gable and the wing with two dormers.
  992434330: {
    edit: (b) => ({ ...b, wall: 'peach', dormers: [], trim: { board: LOOK.white, gutter: LOOK.white, tiles: LOOK.lichen } }),
    add(m, b) {
      const { f } = face(b, 7), y = b.base + 8.15;
      for (const u of [1.35, 4.3]) m.dormer(f, -0.55, { u0: u - 0.55, u1: u + 0.55, y0: y + 0.35, y1: y + 1.75, peak: 0.95, into: 3, style: 2, look: WALLS.peach });
    },
  },
  // The long cream house: a bay with a balcony on its roof.
  992434329: {
    edit: (b) => ({ ...b, wall: 'palepeach', fronts: keep(b, (w) => w[5] === 42), trim: { board: LOOK.white, gutter: LOOK.white, tiles: LOOK.lead } }),
    add(m, b) {
      const { f } = face(b, 0), y0 = b.base + 2.2, y1 = b.base + 4.25, u0 = 6.1, u1 = 9.2, d = 0.75;
      m.wall(f, { u0, u1, o: d, y0, top: [[u0, y1], [u1, y1]], look: LOOK.white, holes: [{ u0: u0 + 0.12, u1: u1 - 0.12, y0: y0 + 0.22, y1: y1 - 0.1, style: STYLE[42], deep: 0.05, sill: false }] });
      for (const [s, u] of [[-1, u0], [1, u1]]) m.window(f.across(u, d, s), 0, { u0: s > 0 ? -d : 0, u1: s > 0 ? 0 : d, y0: y0 + 0.2, y1, style: 1 }), m.flat(f, [[u, 0, y0], [u, d, y0], [u, d, y0 + 0.2], [u, 0, y0 + 0.2]], [s, 0, 0], LOOK.white);
      m.flat(f, [[u0, 0, y0], [u1, 0, y0], [u1, d, y0], [u0, d, y0]], [0, 0, -1], LOOK.lead);
      m.box(f, u0 - 0.1, u1 + 0.1, 0, d + 0.12, y1, y1 + 0.16, LOOK.lead, { under: true });
      m.railing(f, [[u0, 0.04], [u0, d], [u1, d], [u1, 0.04]], y1 + 0.16, { high: 1, gap: 0.13, board: 0.025, look: LOOK.lead });
      m.pipe(f, 9.72, 0, b.foot, b.base + 6.8);
    },
  },
  992434327: { edit: (b) => ({ ...b, trim: { board: LOOK.white, gutter: LOOK.white } }) },
  // The boat shed: one long slope of dark sheets, patched with pale ones, over white walls with three raised panels.
  992434328: {
    edit: (b) => ({ ...b, wall: 'white', fronts: [], blocks: [{ ...b.blocks[0], roof: 3, turn: 2, eave: 2.75, ridge: 3.6, cover: { layer: LAYER.sheet, color: lin(0x5f5a52) } }], trim: { board: LOOK.white, gutter: LOOK.lead } }),
    add(m, b) {
      const { f, long } = face(b, 0), y = b.base, k = b.blocks[0], h = (o) => y + 2.75 - (o / k.w) * 0.85 + 0.03;
      for (const u of [3.13, 7.98, 12.84]) { m.box(f, u - 1.5, u + 1.5, 0, 0.07, y + 0.85, y + 2.55, LOOK.white, { under: true }); m.box(f, u - 1.55, u + 1.55, 0, 0.1, y + 0.76, y + 0.85, LOOK.black, { under: true }); }
      for (const [u, o, w, d, c] of [[2.2, -1.2, 1.1, 1.9, 0x9aa09f], [4.1, -0.9, 0.6, 1.6, 0x9aa09f], [5.1, -2.9, 0.7, 2, 0x8d9494], [6.1, -0.9, 0.65, 1.6, 0x9aa09f], [7.2, -2.5, 0.7, 1.7, 0xe4e8e6], [8.4, -0.9, 0.6, 1.6, 0x9aa09f], [9.6, -2.6, 0.6, 1.5, 0xc9cfcd], [10.3, -1.1, 1.2, 1.7, 0x8d9494], [12.1, -2.4, 0.7, 1.6, 0xe4e8e6], [13.5, -0.8, 0.7, 1.7, 0xe4e8e6]]) {
        m.flat(f, [[u, o, h(o)], [u + w, o, h(o)], [u + w, o - d, h(o - d)], [u, o - d, h(o - d)]], [0, 0, 1], { layer: LAYER.sheet, color: lin(c) });
      }
      for (const u of [0.5, long - 0.5]) m.pipe(f, u, 0, b.foot, y + 2.7);
    },
  },
};
