// The lane west of Middletown House, St Martin's, where the campsite's track turns off: a low wall of round granite boulders along its north side with bracken over it, a shorter one at the turning, and the grey-green shrubs that close it in; its hedges are in tools/scenery/own/middletownlane.json.
// Read from P722, looking east up the lane; its camera was solved on the house at the end, and the shrubs and hedge stand where the laser survey has them. Judged: where the north wall starts, west of the photograph, and both walls' far sides.
import { built, hexes, of } from '../kit/basics.js';
import { Frame, lin } from '../parts.js';
import { heapedWall } from '../kit/yardwalls.js';
import { plant } from '../garden.js';
import { sward } from '../thicket.js';
import OWN from './own.gen.js';

const MAP = new Frame(0, 0, 1, 0), marks = (name) => OWN.gardens[`middletown lane ${name}`].map(([, x, z, y]) => [x, z, y]);
const BOULDERS = hexes([0x635e57, 0x6f685e, 0x57534c, 0x746859, 0x504d49, 0x6b5a4b, 0x5e5a55]), SHAPE = { square: 0.42, rough: 0.17, cut: 4, sides: [14, 9], lichen: { color: lin(0xc2bfb2), much: 0.3 } }, CORE = of('rubble', 0x6f675c);

// A wall of boulders in two faces over a core, as plain blocks from afar.
function boulders(m, line, seed, size) {
  for (let i = 1; i < line.length; i++) { const [[a, b, f, t], [p, q, g, s]] = [line[i - 1], line[i]], w = new Frame(a, b, p - a, q - b), l = Math.hypot(p - a, q - b), k = m.level > 1 ? 0.16 : 0.27, d = m.level > 1 ? 0.14 : 0.02; m.box(w, -0.02, l + 0.02, -k, k, Math.min(f, g) - 0.2, Math.min(t, s) - d, CORE, { back: true }); }
  for (const side of [1, -1]) heapedWall(m, MAP, line, { tones: BOULDERS, side, wide: 0.54, size, seed: seed + side, shape: SHAPE });
}
function walls(m) {
  const on = (name, tops) => marks(name).map(([x, z, y], i) => [x, z, y - 0.05, y + tops[i]]);
  boulders(m, on('left', [0.66, 0.8, 0.8, 0.84, 0.78, 0.82, 0.88]), 5, 0.34); boulders(m, on('right', [0.6, 0.62, 0.7, 0.72]), 17, 0.32);
}

const VERGE = [0x58753a, 0x658342, 0x4c6832, 0x7a8c4c].map((v) => of('render', v));
// The three grey-green shrubs, which may be daisy trees, each built of round heads: [x, z, height of its middle, size] from its foot.
const HEADS = [
  [[0, 0, 0.9, 0.75], [-0.38, 0.1, 0.55, 0.55], [0.35, -0.2, 0.75, 0.55], [0.07, 0.07, 1.6, 0.5], [-0.24, -0.24, 1.35, 0.46], [0.35, 0.3, 0.4, 0.5], [-0.14, 0.4, 0.35, 0.45]],
  [[0, 0, 0.6, 0.95], [0.3, 0.35, 1.35, 0.85], [-0.3, -0.3, 1.5, 0.8], [0.1, -0.1, 2.2, 0.68], [0.5, 0.45, 2.05, 0.5], [-0.35, 0.2, 2.6, 0.46], [0.1, 0.25, 3.1, 0.42], [0.3, -0.3, 2.95, 0.34], [0.7, 0.6, 0.45, 0.75], [-0.65, -0.35, 0.45, 0.7], [0.15, -0.75, 1.1, 0.55]],
  [[0, 0, 0.9, 1.1], [0.2, 0.1, 1.9, 0.85], [0.9, -0.3, 0.8, 0.95], [-0.6, 0.3, 0.6, 0.8], [-0.2, -0.2, 2.5, 0.5]],
];
function shrubs(m) {
  marks('shrubs').forEach(([x, z, h], k) => { plant(m.mesh, HEADS[k].filter((_, i) => m.level >= 1 || i < (k === 1 ? 4 : 2)).map(([a, b, up, r], i) => ['olearhead', x + a, z + b, h + up, r, i * 1.3, 0]), m.level); });
}

function growth(m) {
  sward(m, MAP, { ring: [...marks('left').map(([x, z]) => [x + 0.1, z + 0.25]), ...marks('left').reverse().map(([x, z]) => [x + 0.45, z + 0.85])], floor: (() => { const L = marks('left'); return (x) => { let i = 1; while (i < L.length - 1 && L[i][0] < x) i++; const [a, b] = [L[i - 1], L[i]]; return a[2] + ((b[2] - a[2]) * (x - a[0])) / (b[0] - a[0]) - 0.04; }; })(), fine: true, looks: VERGE, wide: 0.004, many: 1700, high: [0.05, 0.2], thin: 0.2, seed: 41 }); // the verge under the wall
  const rows = OWN.gardens['middletown lane']; plant(m.mesh, m.level > 2 ? rows : rows.filter((r, i) => r[4] > 0.6 && (m.level > 1 || i % 2)), m.level > 2 ? m.level : Math.min(m.level, 1.5)); // the small ones only from near
}

export const middletownLane = built(walls, shrubs, growth);
