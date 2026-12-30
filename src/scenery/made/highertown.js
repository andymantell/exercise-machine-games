// Higher Town, St Martin's: houses made with the kit (docs/building-kit.md) from photographs, one each. Sizes come from those photographs, laid on the walls'
// lines in OpenStreetMap; roofs from the laser survey of 2018. Their backs and any end not said to be seen are judged. Heights are above mean sea level.
import { chance } from '../kit.js';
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
const TILE = { layer: LAYER.pantile, color: lin(0x5b5650) }, STONE = { layer: LAYER.rubble, color: lin(0x8b8073) }, HUNG = { layer: LAYER.slate, color: lin(0x59605f) }, DARK = { layer: LAYER.slate, color: lin(0x2f3a46) }, CREAM = { layer: LAYER.render, color: lin(0xe6dcc6) }, RUST = lin(0xb07a2c);
function churchtown(m) {
  const { f, stand } = front([2829.8, -5588.4], [2857.3, -5587.0]), u0 = 0.3, spots = [[1.2, -3.2, 2.2], [0.8, -1.2, 1.4], [18.6, -1.9, 1.7], [9.6, -1.8, 0.9], [26.6, -2.6, 1.6], [24.5, -3.1, 1.2]].map(([u, o, r]) => { const [x, , z] = f.at(u, o, 0); return [[x, z], r]; });
  const cover = { ...TILE, stain: (p) => mix(TILE.color, RUST, Math.min(0.6, spots.reduce((t, [q, r]) => t + near(p, q, r), 0)) * (0.25 + 0.75 * chance(p[0] * 3.1 + p[2] * 7.7))) };
  const four = (u, y, w, h) => ({ u, y, w, h, style: { split: [0.21, 0.48, 0.76], vent: [0.67, 0.67, 0.67, 0.67] } }), porch = (u, w, high, rise, n, rails, more) => ({ u0: u - w / 2, u1: u + w / 2, y0: 32.1, deep: 1.35, high, rise, wall: STONE, cover: { layer: LAYER.slate, color: lin(0x6a6963) }, glazed: { dwarf: 0.55, n, sides: 1, rails, side: 'right', from: 0.12, ...more } });
  house(m, { ...stand(u0, 27, 6.2, { base: 32.1, foot: 31.4, eave: 4.8, ridge: 6.95 }), wall: STONE, cover, tiles: { ...LOOK.coping, color: lin(0x8a6f4a) }, hip: { left: 1.7 }, spout: 'white', eaves: 0.2, pipes: [5.36, 14.3, 20.84], deep: 0.14,
    front: [{ u: 2.66, y: 3.24, w: 1.1, h: 1.22, style: 'pair' }, four(7.1, 3.24, 2.04, 1.36), four(7.1, 0.35, 2.04, 1.62), { u: 10.65, y: 3.24, w: 1.67, h: 1.34, style: { split: [0.33, 0.68] } }, { u: 9.15, y: 1.1, w: 0.5, h: 0.95, style: 'one' },
      four(16.2, 3.24, 2.4, 1.4), four(16.2, 0.35, 2.4, 1.62), four(19.57, 3.24, 2.3, 1.4), four(19.57, 0.35, 2.3, 1.62), { u: 24.6, y: 3.06, w: 1.75, h: 1.5, style: { split: [0.32, 0.68] } }, { u: 24.95, y: 0.85, w: 0.64, h: 1.08, style: 'one' }, { u: 25.93, y: 0.85, w: 0.64, h: 1.08, style: 'one' }],
    panels: [{ u: 7.1, y: 2.02, w: 2.1, h: 1.12, look: DARK }, { u: 17.78, y: 2.02, w: 5.96, h: 1.12, look: HUNG }, { u: 17.91, y: 0, w: 0.9, h: 2.02, look: CREAM, out: 0.02 }, { u: 17.91, y: 3.14, w: 0.9, h: 1.56, look: CREAM, out: 0.02 }],
    back: [{ u: 4, y: 3.2, w: 1.2, h: 1.1 }, { u: 9, y: 3.2, w: 1.2, h: 1.1 }, { u: 17, y: 3.2, w: 1.2, h: 1.1 }, { u: 23, y: 3.2, w: 1.2, h: 1.1 }, { u: 12.5, y: 0.9, w: 1.2, h: 1.1 }, { u: 19, y: 0.9, w: 1.2, h: 1.1 }],
    chimneys: [{ u: 3.05, o: -0.6, up: 1.0 }, { u: 9.35, o: 0.45, up: 0.85, w: 0.85, l: 0.8 }, { u: 11.6, o: -0.6, up: 1.0 }, { u: 18.45, o: 0.45, up: 0.95, w: 0.88, l: 0.8 }, { u: 24.95, o: -0.4, up: 0.75 }].map((c) => ({ w: 0.72, l: 0.72, pots: 1, pot: 'short', clay: 'black', look: CREAM, ...c })) });
  if (m.level > 0) { m.porch(f, 0, porch(4.75, 1.8, 2.05, 0.7, 2, [1.25])); m.porch(f, 0, porch(12.55, 2.9, 1.95, 1.05, 4, [1.25])); m.porch(f, 0, porch(22.5, 1.95, 1.95, 0.85, 3, [1.2])); }
  // what stands behind, low: the lean-to's flat roof at the east end shows in the photograph, the rest only in the survey
  const low = (u, o, l, w, high, look = STONE) => { m.box(f, u - l / 2, u + l / 2, o - w / 2, o + w / 2, 31.4, 32.1 + high, look, { back: true }); m.box(f, u - l / 2 - 0.08, u + l / 2 + 0.08, o - w / 2 - 0.08, o + w / 2 + 0.08, 32.1 + high, 32.18 + high, { layer: LAYER.concrete, color: lin(0x5d5d59) }, { back: true }); };
  low(26.2, -7.3, 2.3, 2.4, 2.75); low(5.8, -7.9, 11, 3.5, 3.1);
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
  // the rooms behind, from the survey alone
  const g = new Frame(3111.87, -5561.35, 6.04, -1.42); house(m, { at: [3114.89, -5562.06], along: g.t, l: 6.2, w: 4.2, eave: 3.4, ridge: 5.3, ...all, base: 17.5, back: [one(2, 1.7, 0.9, 1.1)], front: [], chimneys: [], pipes: [] });
  m.box(f, 0.3, 3.9, -15.8, -9.4, 17.5, 22.2, WHITE, { back: true }); m.box(f, 0.2, 4, -15.9, -9.3, 22.2, 22.32, { layer: LAYER.concrete, color: lin(0x5d5d59) }, { back: true });
}

export const HIGHER_TOWN = {
  233563477: by((m) => { churchtown(m); plant(m.mesh, gardens.churchtown, m.level); }),
  233563881: by((m) => { connemara(m); plant(m.mesh, gardens.connemara, m.level); }),
};
