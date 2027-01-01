// The garden before Glen, Tresco (P1248): a mown lawn with a weathered teak table laid for six, a short stone wall by the house with a pillar at its end and a great fatsia in its lee, a bed of hydrangeas and grey shrubs, tall cabbage palms at both sides, choisya and a dark hedge at the south end.
// Plants that stand on the land, and the ground: tools/scenery/own/glen.json. Judged: how far back the palms stand, the hedge behind the camera's right edge. Left out: the hose on the grass.
import { plant } from '../garden.js';
import { Frame } from '../parts.js';
import { hexes, of } from '../kit/basics.js';
import { barbecue, placeSetting, slattedTable, stoutChair } from '../kit/furniture.js';
import { forkedPalm, hedgeAlong, leafMound } from '../kit/planting.js';
import { lineWall } from '../kit/yardwalls.js';
import OWN from './own.gen.js';

const leaves = (list) => list.map((h) => of('render', h)), CHOISYA = leaves([0x86a02c, 0x9cb438, 0x6c8a28, 0xb4c448, 0x5c7a28, 0xa6b83a]), DARK = leaves([0x35502a, 0x3f5c2f, 0x2c4424, 0x4a6a36, 0x54743c]), RUST = leaves([0xa8705c, 0x94604e, 0xb5836a, 0x7f7a48, 0x8a8a50]), INSIDE = of('render', 0x2c3d1e), RED_INSIDE = of('render', 0x5b4434);
const STONES = { tones: hexes([0xb3aba0, 0xa69d91, 0xbfb8ae, 0x9b9287, 0xaca497]), look: of('coursed', 0xada599), mortar: of('concrete', 0x8f877b), high: [0.24, 0.5], long: [0.26, 0.6], split: 0.2, rag: 0.06, joint: 0.014, swell: 0.04, rough: 0.024, vary: 0.2 };
const COPE = [0xb5aea2, 0xa59d90, 0xc2bbb0].map((h) => of('concrete', h));

export function glenGarden(m) {
  const f = new Frame(-578.35, -5338.20, -0.335, 0.9422), near = m.level > 2, fine = m.level > 1, Y = 4.76, mound = (u, o, y, r, h, more) => { const [x, , z] = f.at(u, o, 0); leafMound(m, [x, z, y], r, h, { inside: INSIDE, size: 0.08, many: 1300, ...more }); };
  // the garden wall, its pillar towards the lawn, and the creeper hanging over it
  lineWall(m, f, [[0.1, 0.05], [0.1, 1.62]], { foot: 4.5, top: [6.72, 6.66], wide: 0.42, seed: 3, how: STONES, cap: COPE }); lineWall(m, f, [[0.1, 1.6], [0.1, 2.1]], { foot: 4.5, top: [6.66, 6.66], wide: 0.56, seed: 7, how: STONES, cap: COPE, capLong: [0.6, 0.7] });
  mound(0.42, 1.25, 6.2, 0.42, 0.52, { looks: RUST, inside: RED_INSIDE, size: 0.05, many: 2600, seed: 4 });
  // choisya against the south end, and the tall dark hedge beyond it
  mound(9.6, -1.0, 4.8, 0.85, 3.2, { looks: CHOISYA, seed: 7 }); mound(9.3, -2.2, 4.8, 0.8, 3.4, { looks: CHOISYA, seed: 9 }); mound(10.2, -0.5, 4.8, 0.75, 1.9, { looks: CHOISYA, seed: 11 });
  for (const [u, o, r, h, s] of [[11.3, -1.9, 1.5, 3.7, 13], [13.0, -0.9, 1.6, 3.6, 15], [14.8, 0.4, 1.6, 3.3, 17], [16.2, 2.4, 1.6, 3.2, 19]]) mound(u, o, 4.8, r, h, { looks: DARK, many: 1000, seed: s });
  hedgeAlong(m, f, [[-5.4, -3.3], [-2.6, -3.6], [-0.3, -3.5]], 4.7, { high: 2.5, wide: 1.5, tint: [0x3f5c2f, 0x35502a, 0x4a6a36, 0x2c4424], coat: 1.3, leaf: 1.2 });
  // the palms: three tall trunks by the house, lower ones behind the bed, one at the south end
  const palm = (at, foot, fork, heads, r = 0.085) => forkedPalm(m, f, { at, foot, fork, r, heads, kind: 'darkcrown', afar: 0x46552a });
  palm([-3.15, -3.0], 4.6, [-2.95, -3.0, 9.3], [[-2.3, -2.9, 11.1, 1.65], [-3.1, -3.1, 11.25, 1.5], [-2.0, -2.8, 10.2, 1.3]]); palm([-3.45, -2.9], 4.6, [-3.5, -2.9, 9.7], [[-3.7, -2.7, 11.0, 1.5], [-4.5, -3.0, 11.0, 1.7], [-3.9, -2.9, 10.3, 1.3]]); palm([-3.95, -2.6], 4.6, [-4.6, -2.6, 8.3], [[-4.9, -2.6, 9.7, 1.8]]);
  palm([-6.2, -2.4], 4.5, [-6.2, -2.4, 7.0], [[-6.7, -2.4, 9.2, 1.5], [-6.0, -2.5, 8.1, 1.4], [-7.0, -2.0, 8.5, 1.3]]); palm([-8.3, -2.6], 4.5, [-8.3, -2.6, 7.0], [[-8.2, -2.6, 8.9, 1.7], [-9.0, -2.4, 8.3, 1.4]]); palm([-9.9, -2.2], 4.5, [-9.9, -2.2, 7.6], [[-9.7, -2.2, 9.5, 1.7], [-10.4, -2.4, 11.0, 1.7]]);
  palm([9.5, -1.35], 4.8, [9.75, -1.35, 8.5], [[9.5, -1.3, 9.35, 1.65], [10.3, -1.4, 9.4, 1.6]]); palm([11.1, -0.9], 4.8, [11.1, -0.9, 7.6], [[11.0, -0.8, 8.9, 1.7], [11.7, -0.5, 8.5, 1.5]]);
  const rows = OWN.gardens.glen, back = (r) => ['roundbush', 'whorlshrub', 'leafy', 'twiggy'].includes(r[0]); if (near) plant(m.mesh, rows, m.level); else if (fine) { plant(m.mesh, rows.filter(back), 1); plant(m.mesh, rows.filter((r) => !back(r)), m.level); } else plant(m.mesh, rows.filter((r) => r[4] > 1.3), m.level); // from the middle distance on the big shrubs behind are drawn simply
  if (!fine) return;
  // the table, laid, and its six old chairs
  slattedTable(m, f, 5.78, 6.86, 6.92, 8.78, Y + 0.12, 0x8f857c);
  for (const [i, [u, o, a]] of [[6.22, 9.12, Math.PI + 0.05], [6.5, 6.45, -0.04], [7.16, 8.3, -Math.PI / 2 - 0.1], [7.22, 7.28, -Math.PI / 2 + 0.06], [5.44, 8.42, Math.PI / 2 + 0.08], [5.42, 7.36, Math.PI / 2 - 0.05]].entries()) stoutChair(m, f, u, o, Y + 0.05, a, { seed: i + 2 });
  for (const [u, o, a] of [[6.3, 8.56, 0], [6.32, 7.14, Math.PI], [6.66, 8.24, Math.PI / 2], [6.66, 7.32, Math.PI / 2], [5.98, 8.24, -Math.PI / 2], [5.98, 7.36, -Math.PI / 2]]) placeSetting(m, f, u, o, Y + 0.856, a);
  barbecue(m, f, 10.9, 0.0, 4.72); m.box(f, 4.3, 5.35, 1.55, 2.1, 4.6, 4.81, of('concrete', 0x8f9294), { back: true });
}
