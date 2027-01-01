// The granite cottage in the lane behind the Parade, Hugh Town (OpenStreetMap 992434308), and the store with a dark red roof beyond it (992434310): P1163 from the lane, P24 from the air over the harbour, and the laser survey.
// Q: along the cottage's front on the lane, left to right from outside, o out to it. N: along the store's north side. Heights are metres over mean sea; the lane is at about 4.08 by the door.
// Judged: everything on the front right of the door (the photograph ends there): one pair of windows like the left-hand one; the walls of the white part behind; that the store is of stone all round. Left out: the black rubbish bag. In no photograph: the store's doors and windows, so it has none.
import { LAYER } from '../textures.js';
import { lichen, pantiles } from '../recipes.js';
import { Frame } from '../parts.js';
import { between, built, gloss, hexes, of, paint } from '../kit/basics.js';
import { plainPot } from '../kit/chimneys.js';
import { hayrackBasket, plantTrough } from '../kit/fittings.js';
import { flowerpot } from '../kit/furniture.js';
import { set } from '../kit/planting.js';
import { slatePitch, tileSlope } from '../kit/roofs.js';
import { backBlock, gabledBlock, wallFlank, wallRear } from '../kit/walls.js';
import { sillsAt } from '../kit/windows.js';

const Q = new Frame(309.33, -561.24, -0.6104, 0.7921), L = 10.4, FOOT = 3.0, RIDGE = [-2.3, 9.5], SPLIT = 2.6, NEAR = -4.6, FAR = -7.35, back = (o) => RIDGE[1] - (RIDGE[0] - o) * 0.17;
const { f: N, long: LONG } = between([328.3, -561.75], [317.5, -561.35]);
const PVC = gloss(0xf1f2f1), SILL = of('concrete', 0x8b7f70), MAROON = gloss(0x4f1820, 'red', 90), RUST = of('concrete', 0x59402f), CEMENT = of('render', 0x8d8578), JAMB = of('render', 0xbdb5a6), POTS = of('render', 0x8f4a38), WHITE = of('render', 0xdedcd5), YELLOW = gloss(0xc9971f, 'cream');
const PINK = { tones: hexes([0x8f7d6c, 0x867567, 0x988674, 0x7f7063, 0x94806b, 0xa08d79, 0x887767, 0x8c7969]), look: of('coursed', 0x8f7c6b), mortar: of('concrete', 0x77695c), high: [0.16, 0.3], long: [0.3, 0.9], joint: 0.007, rag: 0.03, rough: 0.008, vary: 0.16 };
const HEWN = { tones: hexes([0x8f7a67, 0x857162, 0x98826e, 0x7d6b5d, 0x937b66, 0xa38e79]), mortar: PINK.mortar, high: [0.18, 0.33], long: [1.2, 2.6], slips: 0.25, joint: 0.006, pale: 0.1, cell: 0.1, out: 0.012, rough: 1.3 };
const TILES = { far: 0x4b443d, tones: [0x4b443d, 0x474039, 0x504840], wide: 0.3, gauge: 0.34 };
const DARK = { tones: hexes([0x6f665c, 0x635b52, 0x7a7065, 0x585149]), look: of('coursed', 0x6d645a), mortar: of('concrete', 0x5c544b) };
const BLUISH = { slate: [0x5a646c, 0x646e75, 0x515b63, 0x6d757a], growth: [0x7b7a6a, 0x86846f] };
const pane = (u0, u1, y0, y1) => ({ u0, u1, y0, y1, style: { split: [], grid: [2, 2], net: 'full' }, make: 'sash', paint: PVC, sill: false, ajar: false, deep: 0.1, frame: 0.085 });

function cottage(m) {
  const holes = [pane(1.85, 2.65, 6.37, 7.5), pane(1.8, 2.72, 4.35, 5.72), pane(6.2, 7.0, 6.37, 7.5), pane(6.15, 7.07, 4.35, 5.72), { u0: 3.9, u1: 4.8, y0: 4.05, y1: 5.78, style: 'door', kind: 'half', panes: [3, 3], paint: MAROON, frame: MAROON, sill: false, step: false, deep: 0.14 }];
  const lay = (k, f, { u0, u1, top, foot, seed }) => (foot[0] > top[0] ? tileSlope(k, f, { left: () => u0, right: () => u1, top, foot, kind: TILES, seed }) : slatePitch(k, f, { u0, u1, top, foot, kind: BLUISH, seed, trough: false, grown: lichen({ ridge: 0.2, all: 0.08 }) }));
  gabledBlock(m, Q, { u0: 0, u1: L, ridge: RIDGE, front: { o: 0, eave: [0.14, 7.97] }, back: { o: NEAR, eave: [NEAR - 0.1, back(NEAR - 0.1)] }, foot: FOOT, over: [0.04, 0.04], lay, cover: paint(0x4b443d, LAYER.slate), crest: of('concrete', 0x4a3f38), spout: PVC, seed: 5, walls: { front: { stone: PINK, hewn: HEWN, holes }, back: { look: WHITE }, left: { stone: PINK, hewn: HEWN }, right: { stone: PINK } } });
  // the long low back of its roof, over all but the near end, and a white flat-topped part in the corner that leaves
  const y = back(NEAR), z = back(FAR), up = m.level > 1; if (up) slatePitch(m, Q, { u0: SPLIT, u1: L + 0.04, top: [NEAR, y - 0.02], foot: [FAR - 0.12, z - 0.04], kind: BLUISH, seed: 8, grown: lichen({ ridge: 0, all: 0.08 }), fascia: PVC, spout: PVC }); else m.flat(Q, [[SPLIT, NEAR, y], [L, NEAR, y], [L, FAR - 0.1, z], [SPLIT, FAR - 0.1, z]], [0, -0.17, 1], paint(0x5f6870, LAYER.slate));
  wallRear(m, Q, { u0: SPLIT, u1: L, o: FAR, y0: FOOT, top: [[SPLIT, z - 0.1], [L, z - 0.1]], look: WHITE }); for (const [u, way, look] of [[SPLIT, -1, { look: WHITE }], [L, 1, { stone: PINK, seed: 9 }]]) wallFlank(m, Q, u, way, { o0: FAR, o1: NEAR, y0: FOOT, top: [[FAR, z - 0.1], [NEAR, y - 0.1]], ...look });
  backBlock(m, Q, 0.3, SPLIT, -7.3, NEAR, 6.9, 6.95, WHITE, { foot: FOOT, holes: [{ u0: 0.9, u1: 1.9, y0: 5.2, y1: 6.2, style: 'pair', paint: PVC }] });
  for (const u of [6.15, 7.7]) if (m.level > 0.5) m.skylight(Q, { u0: u - 0.22, u1: u + 0.22, mid: RIDGE[0], ridge: RIDGE[1] + 0.02, o: 0.14, y: 7.99, from: 0.3, to: 0.5 });
  m.box(Q, 0.02, 0.72, -2.7, -1.95, 8.3, 10.2, CEMENT, { back: true }); m.box(Q, -0.03, 0.77, -2.75, -1.9, 10.2, 10.28, CEMENT, { back: true, under: true }); m.box(Q, 0.06, 0.68, -2.66, -1.99, 10.28, 10.38, CEMENT, { back: true }); for (const o of [-2.14, -2.48]) plainPot(m, Q, 0.37, o, 10.34, { high: 0.6, look: POTS });
  if (!up) return;
  sillsAt(m, Q, 0, holes.slice(0, 4), SILL, 0.1); for (const u of [3.78, 4.8]) m.box(Q, u, u + 0.12, 0, 0.02, 3.95, 5.85, JAMB); m.box(Q, 3.78, 4.92, 0, 0.02, 5.78, 5.9, JAMB); m.box(Q, 3.82, 4.88, -0.1, 0.3, 3.9, 4.05, SILL);
  // what stands and hangs along its foot: a rusty arm, a hayrack with its coir, and a row of pots and troughs
  m.mesh.bar(Q.at(3.5, 0, 6.0), Q.at(3.5, 0, 5.72), 0.012, RUST, 4); m.mesh.bar(Q.at(3.5, 0, 5.95), Q.at(3.36, 0.3, 5.95), 0.012, RUST, 4); m.mesh.bar(Q.at(3.5, 0, 5.75), Q.at(3.4, 0.24, 5.94), 0.01, RUST, 4); hayrackBasket(m, Q, 3.1, 3.72, 5.36);
}

function pots(m) {
  if (m.level < 2) return; const g = 3.98, bucket = (u, o, r, h, look) => { const [x, , z] = Q.at(u, o, 0); m.mesh.lathe({ x, z, sides: m.level > 2 ? 12 : 7, rings: [[r * 0.8, g], [r, g + h], [r + 0.015, g + h], [r + 0.015, g + h + 0.02], [r - 0.02, g + h + 0.02], [0.01, g + h - 0.02]], ...look }); };
  flowerpot(m, Q, -0.16, 0.2, g, 0.72); bucket(0.06, 0.42, 0.11, 0.2, WHITE); bucket(0.3, 0.38, 0.13, 0.28, YELLOW); flowerpot(m, Q, 0.66, 0.52, g, 0.62);
  m.box(Q, 0.55, 1.45, 0.04, 0.28, g - 0.1, 4.08, SILL); plantTrough(m, Q, { u0: 0.5, u1: 1.5, y0: 4.08, y1: 4.36, look: of('concrete', 0x84503e) }); plantTrough(m, Q, { u0: 2.2, u1: 3.25, o: 0.06, deep: 0.3, y0: 4.02, y1: 4.24, look: of('boards', 0xd6d3ca) }); for (const u of [2.36, 3.08]) m.box(Q, u - 0.05, u + 0.05, 0.1, 0.32, g - 0.1, 4.03, of('boards', 0x6f675c)); flowerpot(m, Q, 3.66, 0.3, g, 0.6); bucket(3.4, 0.3, 0.13, 0.24, of('concrete', 0x3f4448));
  set(m, Q, [['tuft', -0.16, 0.2, g + 0.3, 0.3], ['leafy', 0.3, 0.38, g + 0.26, 0.24], ['leafy', 0.66, 0.52, g + 0.26, 0.22], ['golddaisies', 1.3, 0.5, g, 0.3], ['golddaisies', 1.05, 0.55, g, 0.26], ['leafy', 0.95, 0.5, g, 0.2], ['golddaisies', 2.45, 0.52, g, 0.28], ['golddaisies', 2.7, 0.56, g, 0.24], ['leafy', 3.4, 0.3, g + 0.2, 0.28], ['tuft', 3.05, 0.2, 4.2, 0.14], ['tuft', 1.9, 0.2, g, 0.18]]);
  for (const [u, o, y, h, du] of [[3.66, 0.28, g + 0.2, 0.9, -0.1], [0.75, 0.16, 4.33, 0.55, 0.05], [1.2, 0.16, 4.33, 0.3, 0.15], [1.0, 0.16, 4.33, 0.24, -0.16]]) m.mesh.bar(Q.at(u, o, y), Q.at(u + du, o - 0.1, y + h), 0.007, RUST, 4); // dead stems
}

function store(m) {
  const lay = (k, f, { u0, u1, top, foot, seed }) => pantiles(k, f, { u0, u1, top, foot, clay: [0x4e2020, 0x562424, 0x471d1d, 0x5c2a27], growth: [0x7a4a3a, 0x6f5648], grown: lichen({ ridge: 0.15, all: 0.06 }), seed });
  gabledBlock(m, N, { u0: 0, u1: LONG, ridge: [-2.95, 9.1], front: { o: 0, eave: [0.14, 6.7] }, back: { o: -5.9, eave: [-6.04, 6.7] }, foot: FOOT, over: [0.05, 0.05], lay, cover: of('pantile', 0x5c2726), crest: of('render', 0x5e2a28), seed: 15, walls: { front: { stone: DARK }, back: { stone: DARK }, left: { stone: DARK }, right: { stone: DARK } } });
  if (m.level > 0.5) for (const u of [5.1, 7.6]) m.skylight(N, { u0: u - 0.33, u1: u + 0.33, mid: -2.95, ridge: 9.14, o: 0.14, y: 6.74, from: 0.48, to: 0.76 });
}

export const LANE_COTTAGE = { 992434308: built(cottage, pots), 992434310: built(store) };
