// The gate into the field behind Launceston Close, Old Town, St Mary's, with the cattle hurdles set up inside it and the stones turned out beside it (P701), made beside the landmarks as it stands by no house.
// G: u runs along the gate from its left-hand post as P701 sees it, o towards the eye. Heights are above mean sea level, the ground's those the game draws.
import { of, turnedAt } from '../kit/basics.js';
import { cattleHurdles } from '../kit/metal.js';
import { grow } from '../kit/planting.js';
import { Frame } from '../parts.js';
import { bracedGate, looseStone } from '../kit/yardwalls.js';

const G = new Frame(1610.98, -163.7, 0.2739, -0.9618), L = 3.58, POST = of('boards', 0x9a8b74), STONE = [0xa09584, 0x968c7e, 0xaaa294];
export const FIELD_GATE = [1611.5, -165.4];
export function fieldGate(mesh, level, b, Make) {
  const m = new Make(mesh, level), P = ([x, z, y]) => { const dx = x - G.x, dz = z - G.z; return [dx * G.t[0] + dz * G.t[1], dx * G.n[0] + dz * G.n[1], y]; };
  for (const [u, y] of [[-0.05, 5.15], [L + 0.05, 4.93]]) m.box(G, u - 0.11, u + 0.11, -0.11, 0.11, y - 0.5, y + 1.42, POST, { back: true });
  if (level < 1) for (const [a, b] of [[0.1, 0.4], [0.55, 0.8], [0.95, 1.2]]) m.box(G, 0.2, L - 0.2, -0.05, 0.05, 5.0 + a, 5.0 + b, of('boards', 0x4a4438), { back: true, under: true }); // from afar, where its bars are too thin to be drawn
  bracedGate(m, G, [0.2, 0.02], [L - 0.2, 0.02], [5.1, 4.95], { high: 1.2, hex: 0x4a4438, posts: [false, false] });
  cattleHurdles(m, G, [[1607.6, -165.6, 5.0], [1605.2, -166.5, 4.72], [1603, -167.5, 4.47], [1599.9, -169.8, 4.2], [1597.4, -172, 4.05]].map(P)); cattleHurdles(m, G, [[1609.4, -168.6, 4.9], [1606.3, -170.4, 4.6], [1603.2, -172.3, 4.35], [1600.2, -174.3, 4.1], [1597, -176.6, 4.05], [1594.0, -179.4, 4.02]].map(P));
  if (level < 1) return; grow(m, 'oldtownbank'); m.mesh.bar(G.at(L + 0.1, -0.2, 6.25), G.at(L + 3.4, -1.6, 5.05), 0.075, POST, level > 2 ? 8 : 4); // a baulk leant on the post
  if (level > 1) [[-0.7, 0.9, 0.75, 0.5, 0.42, 5.2, 0.4], [-0.1, 1.15, 0.5, 0.4, 0.34, 5.08, 1.2], [0.5, 1.0, 0.45, 0.3, 0.3, 5.05, 2.2], [-1.2, 0.5, 0.55, 0.45, 0.35, 5.3, 0.9], [4.0, 0.5, 0.6, 0.42, 0.42, 4.95, 0.2], [5.6, 1.1, 0.42, 0.3, 0.22, 4.85, 1.7], [8.0, 1.6, 0.5, 0.36, 0.24, 4.75, 0.6]].forEach(([u, o, l, w, h, y, turn], i) => looseStone(m, turnedAt(G, u, o, turn), y - 0.08, { l, w, h }, of('concrete', STONE[i % 3]), i + 1));
}
