// St Mary's, outside Hugh Town: houses made with the kit (docs/building-kit.md) from photographs, one each. Sizes come from those photographs, laid on the walls'
// lines in OpenStreetMap; roofs from the laser survey of 2018. What no photograph shows is judged, and said to be. Heights are above mean sea level.
import gardens from './gardens.gen.js';
import { plant } from '../garden.js';
import { PAINTS } from '../kit.js';
import { house } from '../kit-house.js';
import { LAYER } from '../textures.js';
import { Frame, LOOK, lin } from '../parts.js';

const by = (build) => (mesh, level, b, Maker) => build(new Maker(mesh, level));
// The front wall's line, from its left end to its right as seen from outside, and a house standing behind it.
const front = (p, q) => { const f = new Frame(p[0], p[1], q[0] - p[0], q[1] - p[1]); return { f, stand: (u, l, w, more) => { const [x, , z] = f.at(u + l / 2, -w / 2, 0); return { at: [x, z], along: f.t, l, w, ...more }; } }; };

// Tamarisk (P1390 from its front garden, P1391 from the lawn at its gable): cream render under slates, its gables standing up through the roof under granite copings,
// a great stone chimney on the outside of the south one, dormers dressed in lead, a stone porch, and glazed doors on to a terrace. The north and west ends are judged.
const CREAM = { layer: LAYER.render, color: lin(0xdfd5c0) }, BAND = { layer: LAYER.concrete, color: lin(0xb3a794) }, COPE = { layer: LAYER.concrete, color: lin(0xb5a890) }, RUBBLE = { layer: LAYER.rubble, color: lin(0xaaa297) }, CORNER = { layer: LAYER.concrete, color: lin(0xb3a793) };
const SLATE = { layer: LAYER.slate, color: lin(0x77746e) }, LEAD = { layer: LAYER.render, color: lin(0x7d7f84) }, DUSK = { ...PAINTS.black, color: lin(0x3d3c3f) }, BLACK = { ...PAINTS.black, color: lin(0x1f2022) };
function tamarisk(m) {
  const base = 29.78, small = { split: [], grid: [3, 4] }, band = { look: BAND, w: 0.2, sill: true }, bare = { look: BAND, w: 0.16, sill: false };
  const all = { base, foot: 29.3, wall: CREAM, cover: SLATE, verge: null, eaves: 0.16, deep: 0.2, spout: BLACK, tiles: { ...LEAD } }, sash = (u, y, w, h, more) => ({ u, y, w, h, style: small, make: 'sash', surround: band, ajar: false, ...more });
  const french = (u, w, h) => ({ u, y: 0, w, h, door: 'farm', paint: PAINTS.white, surround: bare, sill: false }), dormer = (u, more) => ({ u, w: 0.92, y: 3.39, h: 1.11, in: 0.7, peak: 0.62, style: small, more: { look: LEAD, cheeks: LEAD, trim: DUSK, wide: 0.19, lip: 0.2, over: 0.24, seams: true, ridge: LEAD, make: 'sash', ajar: false, sill: false }, ...more });
  const east = front([50.4, -464.7], [49.9, -474.8]);
  house(m, { ...east.stand(0, 10.1, 8.22, { eave: 2.64, ridge: 6.12 }), ...all, coped: { look: COPE, kneel: 0.72, up: 0.13 }, pipes: [0.16],
    front: [sash(1.95, 0.74, 0.9, 1.25), sash(7.28, 0.74, 0.9, 1.25)], left: [french(1.88, 1.78, 2.08), { ...french(6.68, 1.14, 2.06), leaves: 2 }], back: [sash(8.75, 1.0, 0.86, 1.0), sash(1.8, 1.0, 0.86, 1.0)],
    dormers: [dormer(1.9), dormer(7.46), dormer(7.95, { back: true })], rooflights: [{ u: 4.68, w: 0.78, from: 0.42, to: 0.68, bar: true }],
    more(n, f) {
      const g = f.across(0, 0, -1), s = Math.sign((g.at(1, 0, 0)[0] - g.at(0, 0, 0)[0]) * f.n[0] + (g.at(1, 0, 0)[2] - g.at(0, 0, 0)[2]) * f.n[1]); // its u runs from west to east
      n.breast(g, 0, { u: 0.07 * s, w: 1.68, neck: 1.28, deep: 0.55, into: 0.37, y0: 29.3, y1: 32.11, y2: 32.42, y3: 36.6, look: RUBBLE, corners: CORNER, cope: COPE });
      n.pipe(f, 6.02, 4.11, 29.4, 31.58, BLACK); n.pipe(f.back(10.1, 0), 9.92, 4.11, 29.4, 32.27, BLACK);
      n.lamp(g, (6.65 - 4.11) * s, 0, 32.17);
      if (n.level > 0) n.porch(f, 4.11, { u0: 3.65, u1: 5.85, y0: 29.83, deep: 1.4, high: 2.0, rise: 1.13, over: 0.29, wall: RUBBLE, cover: SLATE, look: DUSK, blind: true, leaf: 'farm', doorLook: DUSK, wide: 0.8, frame: DUSK, surround: { look: BAND, w: 0.2, sill: false }, tiles: LEAD });
      for (const u of [3.98, 5.4]) n.lamp(f, u, 5.51, 31.6);
    } });
  const west = front([39.5, -467.3], [41.9, -467.5]), wing = { ...all, eaves: 0.14 };
  house(m, { ...west.stand(0, 6.6, 6.5, { eave: 3.12, ridge: 6.0 }), ...wing, joined: ['right'], pipes: [], front: [french(1.22, 1.58, 1.96)], left: [sash(3.25, 3.3, 0.86, 1.1)], back: [sash(1.3, 0.9, 0.86, 1.1)], rooflights: [{ u: 3.86, w: 0.7, from: 0.4, to: 0.64 }],
    more(n, f) { n.lamp(f, 1.18, 3.25, 32.12); if (n.level > 1) n.pipe(f, 2.14, 3.25, 32.28, 32.72, BLACK); } });
  const north = front([47.5, -474.7], [47.0, -480.1]);
  house(m, { ...north.stand(0, 5.45, 6.4, { eave: 2.55, ridge: 5.25 }), ...wing, joined: ['left'], pipes: [5.2], front: [sash(1.35, 0.74, 0.9, 1.25)], right: [sash(3.2, 0.9, 0.9, 1.15)], back: [sash(2.7, 0.9, 0.9, 1.1)] });
  if (m.level > 0) { // the terrace: grey setts round the south end
    const SETTS = { layer: LAYER.coursed, color: lin(0x8f8a85) }, y = 29.82, t = new Frame(0, 0, 1, 0);
    m.flat(t, [[38.9, -467.3, y], [38.9, -463.0, y], [41.2, -462.3, y], [51.6, -462.2, y], [51.9, -464.9, y], [42.1, -464.2, y]], [0, 0, 1], SETTS); m.flat(t, [[38.9, -467.3, y], [42.1, -464.2, y], [41.9, -467.5, y]], [0, 0, 1], SETTS);
  }
}

export const ST_MARYS = { 233004421: by((m) => { tamarisk(m); plant(m.mesh, gardens.tamarisk, m.level); }) };
