// Higher Town, St Martin's: houses made with the kit (docs/building-kit.md) from photographs, one each. Sizes come from those photographs, laid on the walls'
// lines in OpenStreetMap; roofs from the laser survey of 2018. Their backs and any end not said to be seen are judged. Heights are above mean sea level.
import { PAINTS, chance } from '../kit.js';
import { house } from '../kit-house.js';
import { LAYER } from '../textures.js';
import gardens from './gardens.gen.js';
import { plant } from '../garden.js';
import { Frame, LOOK, WALLS, lin } from '../parts.js';

const by = (build) => (mesh, level, b, Maker) => build(new Maker(mesh, level));
const near = (p, q, r) => Math.max(0, 1 - Math.hypot(p[0] - q[0], p[2] - q[1]) / r), mix = (a, b, t) => a.map((v, i) => Math.round(v + (b[i] - v) * t));

// The front wall's line, from its left end to its right as seen from outside, and a house standing behind it.
const front = (p, q) => { const f = new Frame(p[0], p[1], q[0] - p[0], q[1] - p[1]); return { f, stand: (u, l, w, more) => { const [x, , z] = f.at(u + l / 2, -w / 2, 0); return { at: [x, z], along: f.t, l, w, ...more }; } }; };

// Churchtown Farm's terrace (P1437, from its garden): three houses in one long front of brown granite under one roof of concrete tiles, hipped at its west end. Between
// the stone, strips of windows with slates hung between their floors, and a glazed porch to each house.
const TILE = { layer: LAYER.pantile, color: lin(0x5b5650) }, STONE = { layer: LAYER.rubble, color: lin(0x7d766c) }, HUNG = { layer: LAYER.slate, color: lin(0x4b4f4e) }, DARK = { layer: LAYER.slate, color: lin(0x2f3a46) }, CREAM = { layer: LAYER.render, color: lin(0xe6dcc6) }, RUST = lin(0xb07a2c);
function churchtown(m) {
  const { f, stand } = front([2829.8, -5588.4], [2857.3, -5587.0]), u0 = 0.1, spots = [[1.2, -3.2, 2.2], [0.8, -1.2, 1.4], [18.6, -1.9, 1.7], [9.6, -1.8, 0.9], [26.6, -2.6, 1.6], [24.5, -3.1, 1.2]].map(([u, o, r]) => { const [x, , z] = f.at(u, o, 0); return [[x, z], r]; });
  const cover = { ...TILE, stain: (p) => mix(TILE.color, RUST, Math.min(0.6, spots.reduce((t, [q, r]) => t + near(p, q, r), 0)) * (0.25 + 0.75 * chance(p[0] * 3.1 + p[2] * 7.7))) };
  // u in the lists is from the house's left end, u0. Sizes read off P1437, which is a phone's panorama and bends (each column is one bearing from the gate).
  const four = (u, y, w, h) => ({ u: u - u0, y, w, h, style: { split: [0.21, 0.48, 0.76], vent: [0.67, 0.67, 0.67, 0.67] } }), porch = (u, w, high, rise, n, rails, more) => ({ u0: u - w / 2, u1: u + w / 2, y0: 32.1, deep: 1.2, high, rise, wall: STONE, cover: { layer: LAYER.slate, color: lin(0x6a6963) }, glazed: { dwarf: 0.95, n, sides: 1, rails, side: 'right', from: 0.12, ...more } });
  house(m, { ...stand(u0, 27.55, 6.2, { base: 32.1, foot: 31.4, eave: 4.85, ridge: 6.95 }), wall: STONE, cover, tiles: { ...LOOK.coping, color: lin(0x8a6f4a) }, hip: { left: 1.7 }, spout: 'white', eaves: 0.2, pipes: [5.87, 14.8, 21.14].map((u) => u - u0), deep: 0.14,
    front: [{ u: 2.4 - u0, y: 3.54, w: 1.36, h: 1.26, style: 'pair' }, four(7.38, 3.54, 2.2, 1.26), four(7.38, 0.92, 2.2, 1.58), { u: 11.04 - u0, y: 3.6, w: 1.72, h: 1.16, style: { split: [0.33, 0.68] } }, { u: 9.72 - u0, y: 1.6, w: 0.5, h: 0.95, style: 'one' },
      four(16.52, 3.52, 2.42, 1.24), four(16.52, 0.88, 2.42, 1.6), four(19.72, 3.52, 2.34, 1.24), four(19.72, 0.88, 2.34, 1.6), { u: 24.84 - u0, y: 3.46, w: 1.86, h: 1.28, style: { split: [0.32, 0.68] } }, { u: 25.13 - u0, y: 1.4, w: 0.68, h: 1.02, style: 'one', make: 'casement' }, { u: 26.2 - u0, y: 1.4, w: 0.68, h: 1.02, style: 'one', make: 'casement' }],
    panels: [{ u: 7.43, y: 2.5, w: 2.32, h: 1.02, look: DARK }, { u: 18.15, y: 2.5, w: 5.74, h: 1.0, look: HUNG }, { u: 18.14, y: 0, w: 0.76, h: 2.5, look: CREAM, out: 0.02 }, { u: 18.14, y: 3.5, w: 0.76, h: 1.32, look: CREAM, out: 0.02 }].map((p) => ({ ...p, u: p.u - u0 })),
    back: [{ u: 4, y: 3.2, w: 1.2, h: 1.1 }, { u: 9, y: 3.2, w: 1.2, h: 1.1 }, { u: 17, y: 3.2, w: 1.2, h: 1.1 }, { u: 23, y: 3.2, w: 1.2, h: 1.1 }, { u: 12.5, y: 0.9, w: 1.2, h: 1.1 }, { u: 19, y: 0.9, w: 1.2, h: 1.1 }],
    chimneys: [{ u: 3.12, o: -0.5 }, { u: 9.24, o: 0.6, w: 0.56, l: 0.72, up: 0.42 }, { u: 11.65, o: -0.5 }, { u: 18.05, o: 0.52, w: 0.56, l: 0.8, up: 0.42 }, { u: 25.08, o: -0.6 }].map((c) => ({ w: 0.5, l: 0.55, up: 0.5, pots: 1, pot: 'short', clay: 'black', look: CREAM, ...c, u: c.u - u0 })) });
  if (m.level > 0) { m.porch(f, 0, porch(4.72, 1.9, 2.25, 0.72, 2, [1.6], { leaf: 'half' })); m.porch(f, 0, porch(12.98, 2.86, 2.25, 1.02, 4, [1.6], { leaf: 'half' })); m.porch(f, 0, porch(22.6, 1.72, 2.25, 0.7, 3, [1.6])); }
  // what stands behind, low: the lean-to's flat roof at the east end shows in the photograph, the rest only in the survey
  const low = (u, o, l, w, high, look = STONE) => { m.box(f, u - l / 2, u + l / 2, o - w / 2, o + w / 2, 31.4, 32.1 + high, look, { back: true }); m.box(f, u - l / 2 - 0.08, u + l / 2 + 0.08, o - w / 2 - 0.08, o + w / 2 + 0.08, 32.1 + high, 32.18 + high, { layer: LAYER.concrete, color: lin(0x5d5d59) }, { back: true }); };
low(5.8, -7.9, 11, 3.5, 3.1);
  { // the lean-to at the east end, its roof falling away from the house
    const a = 25.0, b = 27.62, back = -6.28, o = -9.1, hi = 35.72, lo = 35.34, east = f.across(b, 0, 1), LEAD = { layer: LAYER.concrete, color: lin(0x5d5d59) }, S = Math.sign((east.at(1, 0, 0)[0] - east.at(0, 0, 0)[0]) * f.n[0] + (east.at(1, 0, 0)[2] - east.at(0, 0, 0)[2]) * f.n[1]);
    const run = [[back, hi], [o, lo]].map(([d, y]) => [d * S, y]).sort((p, q) => p[0] - q[0]); m.wall(east, { u0: run[0][0], u1: run[1][0], y0: 31.4, top: run, look: STONE });
    m.box(f, a, b, o - 0.01, o + 0.2, 31.4, lo - 0.02, STONE, { back: true }); m.flat(f, [[a, back, 31.4], [a, o, 31.4], [a, o, lo], [a, back, hi]], [-1, 0, 0], STONE);
    m.flat(f, [[a - 0.06, back, hi + 0.06], [b + 0.07, back, hi + 0.06], [b + 0.07, o - 0.12, lo + 0.05], [a - 0.06, o - 0.12, lo + 0.05]], [0, -0.1, 1], LEAD); m.flat(f, [[b + 0.07, back, hi + 0.06], [b + 0.07, o - 0.12, lo + 0.05], [b + 0.07, o - 0.12, lo - 0.06], [b + 0.07, back, hi - 0.05]], [1, 0, 0], LOOK.white); m.flat(f, [[a - 0.06, o - 0.12, lo + 0.05], [b + 0.07, o - 0.12, lo + 0.05], [b + 0.07, o - 0.12, lo - 0.06], [a - 0.06, o - 0.12, lo - 0.06]], [0, -1, 0], LOOK.white);
  }
}

// Connemara Farmhouse (P1443, from its yard): white, in two parts of two heights, brown windows, two glazed porches leaning on it and a wall of bare concrete before them.
const BROWN = { ...LOOK.white, color: lin(0x3d2622) }, SLATE = { layer: LAYER.slate, color: lin(0x4c4846) }, WHITE = { layer: LAYER.render, color: lin(0xf3f0e2) };
function connemara(m) {
  const { f, stand } = front([3109.0, -5549.9], [3124.5, -5553.1]), one = (u, y, w, h, more) => ({ u, y, w, h, style: 'tall', make: 'sash', paint: BROWN, ...more }), all = { base: 17.5, foot: 16.7, wall: WHITE, cover: SLATE, verge: null, eaves: 0.18, deep: 0.17, tiles: { ...LOOK.coping, color: lin(0x5b554c) } };
  const STACK = { layer: LAYER.rubble, color: lin(0x5c4836) }, split = 8.95;
  house(m, { ...stand(-0.5, split + 0.5, 5, { eave: 3.95, ridge: 5.6 }), ...all, behind: 5.6, joined: ['right'], pipes: [],
    front: [one(2.6, 2.39, 0.86, 1.31), one(4.9, 2.49, 0.81, 0.98), one(7.35, 2.35, 0.96, 1.4), { u: 7.41, y: 0, w: 1.02, h: 2.0, door: 'glazed', paint: BROWN, lintel: WHITE, sill: false }],
    back: [one(3, 0.75, 0.9, 0.8), one(6, 0.75, 0.9, 0.8)], left: [], chimneys: [{ u: 0.9, up: 1.05, clay: 'grey', w: 0.52, l: 0.8, pots: 1, pot: 'tall', look: { ...STACK, color: lin(0x4a4038) } }] });
  house(m, { ...stand(split, 6.75, 7.8, { eave: 4.25, ridge: 7.0 }), ...all, pipes: [],
    front: [one(1.24, 2.56, 0.93, 1.44), one(4.29, 2.6, 0.93, 1.38), one(4.29, 0.5, 0.96, 1.3, { lintel: WHITE })], right: [one(2.4, 2.6, 0.9, 1.3), one(5.4, 0.9, 1.2, 1.2)], back: [one(2, 2.6, 0.9, 1.2), one(4.8, 2.6, 0.9, 1.2)],
    chimneys: [{ u: 0.36, o: 1.25, up: 0.35, w: 0.6, l: 0.8, pots: 1, pot: 'tall', clay: 'cream', look: STACK }], more: (n, g) => n.level > 1 && n.mesh.bar(g.at(-0.02, -2.9, 23.6), g.at(-0.02, -2.9, 26.8), 0.018, LOOK.lead, 5) });
  const porch = (u, w, deep, n, more) => m.porch(f, 0, { u0: u - w / 2, u1: u + w / 2, y0: 17.5, deep, high: 1.75, rise: 0.55, kind: 'lean', wall: WHITE, cover: SLATE, foot: 0.9, glazed: { dwarf: 0.78, n, sides: 2, ...more } });
  if (m.level > 0) {
    porch(4.05, 2.05, 1.4, 4, { sides: 3 }); porch(10.14, 1.78, 1.6, 4, { side: 'right', from: 0.08, wide: 0.78, tall: 1.72, leaf: 'glazed', panes: [2, 4] });
    for (const [a, b] of [[2.95, 5.1], [9.2, 11.1]]) m.box(f, a, b, -0.02, 0.05, 19.78, 19.94, WHITE, { under: true }); // the band of render over each porch roof
    const GREY = { layer: LAYER.concrete, color: lin(0x625f59) }; for (const [a, b, h] of [[5.5, 9.7, 17.93], [11.1, 16.6, 17.97]]) m.box(f, a, b, 2.1, 2.32, 16.3, h, GREY, { back: true }); // the garden wall
    if (m.level > 1) for (let i = 0; i < 2; i++) m.box(f, 9.7, 11.1, 1.75 + i * 0.32, 2.1 + i * 0.32, 16.4, 17.42 - i * 0.18, GREY, { back: true });
  }
  if (m.level > 1) { // boards' marks in the poured concrete, and the crack down it that P1443 shows
    const MARK = { layer: LAYER.concrete, color: lin(0x47453f) }; for (const [a, b] of [[5.5, 9.7], [11.1, 16.6]]) for (let k = 0; k < 4; k++) m.box(f, a, b, 2.32, 2.324 + 0.004 * chance(k + a), 17.72 - k * 0.21, 17.728 - k * 0.21, MARK, { under: true });
    [[12.55, 17.97], [12.66, 17.8], [12.7, 17.62], [12.86, 17.5], [12.94, 17.3], [13.08, 17.14], [13.1, 16.7]].forEach(([u, y], i, l) => { if (i) m.mesh.bar(f.at(l[i - 1][0], 2.322, l[i - 1][1]), f.at(u, 2.322, y), 0.011, MARK, 4); });
  }
  // the rooms behind, from the survey alone
  const g = new Frame(3111.87, -5561.35, 6.04, -1.42); house(m, { at: [3114.89, -5562.06], along: g.t, l: 6.2, w: 4.2, eave: 3.4, ridge: 5.3, ...all, base: 17.5, back: [one(2, 1.7, 0.9, 1.1)], front: [], chimneys: [], pipes: [] });
  m.box(f, 0.3, 3.9, -15.8, -9.4, 17.5, 22.2, WHITE, { back: true }); m.box(f, 0.2, 4, -15.9, -9.3, 22.2, 22.32, { layer: LAYER.concrete, color: lin(0x5d5d59) }, { back: true });
}

// The long house of Carron Farm on the lane at the top of the town: Top Cottage, seen from its two ends (P1432 from above, P1434 from below), windows up and
// down a front of grey granite with one porch, its woodwork red; and against its lower end an older, lower one of large blocks in yellow mortar, of which only its near edge is seen well.
const GREY = { layer: LAYER.rubble, color: lin(0x827b70) }, GOLD = { layer: LAYER.squared, color: lin(0xae9b7e) }, TIMBER = { ...PAINTS.brown, color: lin(0x3a2820) }, RED = { ...PAINTS.red, color: lin(0x6f2a22) };
function carron(m) {
  const { f, stand } = front([2888.3, -5403.0], [2916.5, -5419.0]), a = 14.85, slate = { layer: LAYER.slate, color: lin(0x55565a) }, sill = 22.9, at = (u0, u1, y0, y1, more) => ({ u: (u0 + u1) / 2 - a, y: y0 - sill, w: u1 - u0, h: y1 - y0, style: { split: [], vent: [0.52] }, paint: TIMBER, ...more }), big = { lintel: { layer: LAYER.ashlar, color: lin(0x8b8476) } };
  house(m, { ...stand(a, 32.4 - a, 5.4, { eave: 4.65, ridge: 6.5 }), base: sill, foot: 21.8, wall: GREY, cover: slate, verge: 'black', eaves: 0.16, deep: 0.2, tiles: { ...LOOK.coping, color: lin(0x6d675d) }, pipes: [17.45], spout: { ...LOOK.lead, color: lin(0x6f7377) }, quoins: { layer: LAYER.ashlar, color: lin(0x8b8476) }, joined: [],
    front: [at(15.65, 16.6, 25.9, 27.32), at(20.0, 20.92, 25.87, 27.32), at(22.0, 23.0, 25.87, 27.32), at(24.1, 25.08, 25.87, 27.32), at(28.6, 29.5, 25.9, 27.32), at(15.8, 16.72, 23.36, 24.94, big), at(20.1, 20.92, 23.58, 24.88, big), at(24.2, 25.15, 23.45, 24.75, big), at(29.5, 30.42, 24.0, 25.1, big)],
    back: [at(17.5, 18.4, 25.6, 26.8), at(22, 22.9, 25.6, 26.8), at(26, 26.9, 25.6, 26.8)], chimneys: [{ u: 0.5, w: 0.62, l: 0.95, up: 0.95, pots: 3, pot: 'short', clay: 'black', look: GREY }, { u: 13.1, w: 0.78, l: 0.78, up: 1.15, pots: 1, pot: 'tall', clay: 'red', look: GREY }] });
  if (m.level > 0) {
    m.porch(f, 0, { u0: 22.45, u1: 23.9, y0: 22.72, deep: 1.25, high: 1.82, rise: 0.72, wall: GREY, cover: slate, look: PAINTS.white, trim: RED, blind: true, leaf: 'boards', doorLook: RED, tiles: { layer: LAYER.concrete, color: lin(0x8a4a38) }, foot: 0.7 });
    for (const s of [0, 1]) m.box(f, s ? 23.89 : 22.43, s ? 23.92 : 22.46, 0.42, 0.78, 24.12, 24.4, { ...PAINTS.green, color: lin(0x24483c) }, { back: true }); // the little vents in its sides
  }
  house(m, { ...stand(1.0, a - 1.0, 5.4, { eave: 4.0, ridge: 5.85 }), base: 21.9, foot: 21.0, wall: GOLD, cover: { ...slate, color: lin(0x676a6e) }, verge: null, eaves: 0.24, joined: ['right'], pipes: [0.2], spout: { ...LOOK.lead, color: lin(0x59656d) }, deep: 0.2,
    front: [[11.6, 0.9, 0.9, 1.55], [8.2, 0.9, 0.9, 1.4], [1.6, 0.9, 0.9, 1.4], [11.4, 2.75, 0.85, 1.05], [7.6, 2.75, 0.85, 1.05], [5.6, 2.75, 0.85, 1.05], [2, 2.75, 0.85, 1.05]].map(([u, y, w, h]) => ({ u, y, w, h, style: 'tall', paint: PAINTS.cream })), back: [], chimneys: [{ u: 0.5, w: 0.6, l: 0.9, up: 0.9, pots: 2, look: GOLD }] });
  if (m.level > 0) m.porch(f, 0, { u0: 4.1, u1: 5.7, y0: 21.7, deep: 1.2, high: 1.95, rise: 0.6, wall: GOLD, cover: slate, blind: true, leaf: 'boards' });
  // the rooms behind, from the survey alone: a flat roof behind the lower house, and lean-tos behind the tall one
  const flat = (u0, u1, o0, y) => { m.box(f, u0, u1, o0, -5.35, 21, y, GOLD, { back: true }); m.box(f, u0 - 0.08, u1 + 0.08, o0 - 0.08, -5.3, y, y + 0.1, { layer: LAYER.concrete, color: lin(0x5d5d59) }, { back: true }); };
  flat(2.6, 12.4, -10.2, 26.5); flat(28.6, 32.3, -7.2, 25.9); flat(22.4, 25, -7.2, 26.0);
}

export const HIGHER_TOWN = {
  233939244: by((m) => { carron(m); plant(m.mesh, gardens.carron, m.level); }),
  233563477: by((m) => { churchtown(m); plant(m.mesh, gardens.churchtown, m.level); }),
  233563881: by((m) => { connemara(m); plant(m.mesh, gardens.connemara, m.level); }),
};
