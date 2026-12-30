// Houses made with the kit, none of them real, to show how far apart two from the same recipe can be. sheet.html draws them; test/kit.test.js builds them.
import { PAINTS } from '../../src/scenery/kit.js';
import { WALLS } from '../../src/scenery/looks.js';

const at = (x, z = 0) => ({ at: [x, z], base: 0, foot: -0.4 }), small = { split: [], grid: [3, 4] };
export const EXAMPLES = {
  granite: { type: 'double', ...at(0), quoins: 'ashlar', front: [
    { u: 1.9, y: 0.75, w: 0.95, h: 1.3, style: small }, { u: 4.6, y: 0, w: 0.92, h: 2.05, style: 'door', door: 'panel', paint: PAINTS.navy, sill: false }, { u: 7.3, y: 0.75, w: 0.95, h: 1.3, style: small },
    { u: 1.9, y: 2.55, w: 0.9, h: 1.05, style: small }, { u: 4.6, y: 2.55, w: 0.75, h: 1.05, style: { split: [], grid: [2, 4] } }, { u: 7.3, y: 2.55, w: 0.9, h: 1.05, style: small }].map((o) => ({ ...o, lintel: 'ashlar' })), chimneys: [{ u: 0.4, pot: 'tall' }, { u: 8.8, pot: 'roll' }] },
  white: { type: 'low', ...at(0), l: 8.2, wall: 'limewash', cover: 'scantle', chimneys: [{ u: 0.45, pots: 1, pot: 'taper' }], porch: { u: 4.1, kind: 'gabled', w: 1.9, leaf: 'half', doorLook: PAINTS.blue },
    front: [{ u: 1.5, y: 0.75, w: 1.0, h: 1.05, style: { split: [0.5], grid: [2, 3] }, paint: PAINTS.blue }, { u: 6.8, y: 0.75, w: 1.0, h: 1.05, style: { split: [0.5], grid: [2, 3] }, paint: PAINTS.blue }], dormers: [{ u: 1.7, w: 0.85 }, { u: 6.5, w: 0.85 }], wings: [{ side: 'right', l: 3.0, w: 4.4, eave: 1.95, ridge: 3.3, cover: 'pantile', wall: 'granite', front: [{ u: 1.4, y: 0, w: 1.0, h: 1.8, style: 'door', door: 'stable', paint: PAINTS.green, sill: false }] }] },
  render: { type: 'bungalow', ...at(0), wall: 'cream', porch: { u: 5.2, kind: 'open', w: 2, deep: 1.1, high: 2.2, rise: 0.55 }, rooflights: [{ u: 2.6, from: 0.3, to: 0.55 }] },
  terrace: { type: 'single', ...at(0), l: 5.4, wall: 'paleblue', cover: 'slate', eave: 4.4, ridge: 6.3, front: [{ u: 1.1, y: 0, w: 0.92, h: 2.05, style: 'door', door: 'half', paint: PAINTS.red, sill: false }, { u: 3.6, y: 0.7, w: 1.5, h: 1.35, style: 3 }, { u: 1.2, y: 2.75, w: 0.85, h: 1.15, style: 'tall' }, { u: 3.8, y: 2.75, w: 0.85, h: 1.15, style: 'tall' }], porch: { u: 1.1, kind: 'hood', w: 1.35, deep: 0.65, high: 2.2, rise: 0.4 }, chimneys: [{ u: 4.95, look: 'white', pots: 3, l: 1.25, pot: 'short' }] },
  glazed: { type: 'double', ...at(0), hip: { left: 1.8 }, behind: 3.6, panels: [{ u: 2, y: 2.1, w: 1.2, h: 0.4, look: 'redhung' }], pipes: [0.2, 9], porch: { u: 4.6, w: 2.4, deep: 1.4, high: 2.05, rise: 0.8, glazed: { n: 3, sides: 1, rails: [1.2], side: 'right', panes: [2, 4] } } },
  gabled: { type: 'low', ...at(0), wall: 'cream', verge: null, coped: { kneel: 0.6 }, surround: { w: 0.18 , look: 'concrete' }, left: [{ u: 1.3, y: 0, w: 1.2, h: 2.05, door: 'farm', leaves: 2, paint: PAINTS.white, sill: false }], chimneys: [], dormers: [{ u: 1.9, w: 0.9, more: { trim: PAINTS.black, seams: true, lip: 0.2, over: 0.2 } }],
    more(m, f) { const g = f.across(0, 0, -1); m.breast(g, 0, { u: 0, y0: -0.4, y1: 2.3, y2: 2.6, y3: 5.4, look: WALLS.granite, corners: WALLS.concrete }); m.lamp(f, 3.4, 2.8, 2.2); } },
  garden: { type: 'low', ...at(0), hip: { right: 1.5 }, porch: { u: 4.5, w: 3, deep: 1.8, high: 2, rise: 0.5, kind: 'lean', glazed: { n: 4, sides: 2, side: 'left', from: 0.9 } } },
};
