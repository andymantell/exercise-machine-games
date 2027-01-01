// The field's edge before the old half-round hut near Hell Bay, Bryher (bryhercurvedhut.js), made beside the landmarks as it stands by no house: a post and wire fence, the tall tamarisk behind it, a small dark trough, a white five-barred gate between short white rails, and the pale bush beyond.
// Read from P32, November 2010: places laid from the picture onto the laser survey's ground, which also has the low growth along the fence and the tamarisk, 4 m high by then. The photograph has the tamarisk gold for autumn; here it is in summer's green.
// T: u along the tamarisk from its north end to its south, o out to the west, towards the photograph. G: u along the gate from north to south, o out to the west. Heights are metres over mean sea.
// Judged: how far the fence runs on past the picture's left edge (to the corner the map gives its wall), the wires (too thin to see there), what the dark thing is.
import { Frame } from '../parts.js';
import { gloss, of } from '../kit/basics.js';
import { featheryTree, leafMound } from '../kit/planting.js';
import { barGate } from '../kit/yardwalls.js';

const T = new Frame(-2405.5, -5104, 0.5547, 0.832), G = new Frame(-2389, -5086.6, 0, 1), POST = of('boards', 0xb3a995), WIRE = of('render', 0x8b8a84), DARK = of('boards', 0x35322c), WHITE = gloss(0xeceae2);
const FENCE = [[-2427, -5121.3, 3.1], [-2421.5, -5115, 3.0], [-2417.3, -5107.5, 2.99], [-2413.9, -5101.6, 3.07], [-2410.8, -5096.8, 2.95], [-2407.3, -5092.8, 3.05], [-2404, -5090.6, 3.3], [-2398.4, -5089.7, 3.3], [-2393.5, -5089.3, 3.33], [-2389, -5088.8, 3.2]];
const GREEN = [0x4c5828, 0x5c682e, 0x404c24, 0x727638], LEAF = GREEN.map((h) => of('render', h)), PALE = [0x7d8362, 0x8d9270, 0x6c7355, 0x9c9e7c].map((h) => of('render', h));
const BOUGHS = [[2.9, 0.2, 3.9], [5.0, -0.7, 5.0], [6.9, 0.3, 5.6], [8.7, -0.5, 5.3], [10.6, 0.2, 4.3], [12.6, -0.4, 3.6], [14.7, 0.1, 2.8], [16.8, 0, 2.3]];

export const HUT_FIELD = [-2402, -5096];
export function hutField(mesh, level, b, Make) {
  const m = new Make(mesh, level), close = level > 2;
  for (const [u, o, h] of BOUGHS) {
    if (h > 4.5 || level < 2) featheryTree(m, T, u, o, 3.1, h, 0.55, Math.round(u * 10), GREEN, { wide: 0.8, full: 1.8 });
    const [x, , z] = T.at(u, o, 0); leafMound(m, [x, z, 2.95], 1.55 + h * 0.13, h * (level > 1 ? 0.84 : 0.9), { looks: LEAF, afar: LEAF, inside: of('render', 0x2e3519), many: 220, size: 0.15, loose: 2.4, seed: Math.round(u * 7) });
  }
  leafMound(m, [-2352.5, -5108.8, 3.5], 4, 5.4, { looks: PALE, afar: PALE, inside: of('render', 0x50563f), many: 200, size: 0.16, loose: 1.8, seed: 5 });
  for (let i = 1; i < FENCE.length; i++) {
    const a = FENCE[i - 1], c = FENCE[i], n = Math.max(1, Math.round(Math.hypot(c[0] - a[0], c[1] - a[1]) / 2.9)), at = (k, up) => [a[0] + ((c[0] - a[0]) * k) / n, a[2] + ((c[2] - a[2]) * k) / n + up, a[1] + ((c[1] - a[1]) * k) / n];
    for (let k = i > 1 ? 1 : 0; k <= n; k++) m.mesh.bar(at(k, -0.4), at(k, 1.08 + 0.05 * Math.sin(k * 5 + i * 3)), 0.055, POST, close ? 8 : 4);
    if (level > 1) for (let k = 0; k < n; k++) for (const h of [0.35, 0.68, 1.0]) m.mesh.bar(at(k, h), at(k + 1, h), close ? 0.004 : 0.007, WIRE, 3);
  }
  m.box(G, -1.6, -0.75, 6.6, 7.2, 3.1, 3.72, DARK, { back: true }); // the trough or tub by the track
  const white = (u0, u1, y0, y1, o = 0.05) => m.box(G, u0, u1, -o, o, y0, y1, { ...WHITE, whole: true }, { back: true, under: true });
  for (const [u0, u1, y] of [[0, 2.1, 3.15], [7.5, 9.6, 3.55]]) { for (const u of [u0, u1]) white(u - 0.06, u + 0.06, y - 0.4, y + 1.15, 0.06); for (const h of [0.5, 0.92]) white(u0, u1, y + h, y + h + 0.13, 0.03); }
  if (level < 1) for (const h of [0.35, 0.75, 1.1]) white(4.05, 7.35, 3.35 + h, 3.47 + h, 0.03);
  barGate(m, G, 4.1, 7.3, 0, 3.35, { high: 1.25, hexes: [0xeceae2, 0xe4e1d7, 0xf0eee7], rope: false });
}
