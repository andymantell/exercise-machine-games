// What stands and grows round the Coastguard Cottages, St Agnes, off the photographs in coastguards.js: before the garden room a lawn and a concrete yard, a bank held by boulders with a silver shrub, stonecrop and sour figs on it (P47, P477);
// along the lane to the north a boulder wall with agapanthus behind it (P250). Places are solved from two photographs where both show the thing (the manhole lids, the washing post), otherwise along one's lines of sight.
// Judged: each plant's own place, how the bank goes on past the edges of the photographs, the lawn's west side. Left out: bin bags, a wheelie bin, a hose, overhead wires, the dark lid of something behind the plants at the west end (P250).
import { boulderWall } from '../drywall.js';
import { plant } from '../garden.js';
import { PAINTS, block, chance } from '../kit.js';
import { lin } from '../parts.js';
import { LAYER } from '../textures.js';

const of = (layer, hex) => ({ layer: LAYER[layer], color: lin(hex) }), gloss = (hex, as = 'white', rough) => ({ ...PAINTS[as], color: lin(hex), ...(rough && { door: rough }) });
const GREY = [0x8d877b, 0xa09786, 0x79746a, 0x9c8b7a, 0x858074, 0xaaa294, 0x6f6b60].map((h) => of('concrete', h)), TAN = [0xb0a48e, 0xa69a84, 0xbab09c, 0x958b78, 0xa8957c, 0x8c8474].map((h) => of('concrete', h)), WOOD = of('boards', 0x9a948a), SOIL = of('concrete', 0x5a4c3a), RUST = gloss(0x6a3a28, 'brown', 200);
const at = (f, kind, u, o, y, size, turn = 0, up = 0) => { const [x, , z] = f.at(u, o, 0); return [kind, x, z, y, size, turn, up]; };
const lathe = (m, f, u, o, rings, look, sides = m.level > 2 ? 20 : 9) => { const [x, , z] = f.at(u, o, 0); m.mesh.lathe({ x, z, sides, rings, ...look }); };
const grow = (m, big, small) => plant(m.mesh, m.level > 1 ? [...big, ...small] : big, m.level > 2 ? m.level : m.level > 1 ? 2 : m.level > 0.5 ? 1 : 0.5, true);

export const NORTH = [[-16.3, -17.1, 23.75, 25.25], [-14, -17.45, 23.8, 25.25], [-5, -17.05, 23.85, 25.22], [3.9, -16.72, 23.95, 25.2]]; // the lane's wall
export const SOUTH = [[16.2, 15.15, 23.7, 24.15], [20, 15.3, 23.72, 24.2], [24, 15.35, 23.7, 24.24], [27, 15.1, 23.5, 24.3], [30.3, 14.5, 23.2, 24.5], [33.5, 13.6, 22.6, 24.6]]; // the bank's

export function laneSide(m, f) { // the west house's: the wall along the lane and what grows behind it
  if (m.level < 1) return; for (let i = 1; i < NORTH.length; i++) { const [a, b] = [NORTH[i - 1], NORTH[i]]; for (const [p, q, h, g] of [[0.1, 0.9, 25.08, 25.0], [0.9, 1.9, 25.0, 24.2]]) m.flat(f, [[a[0], a[1] + p, h], [b[0], b[1] + p, h], [b[0], b[1] + q, g], [a[0], a[1] + q, g]], [0, h - g, 1], SOIL); }
  boulderWall(m, f, NORTH, { looks: GREY, side: -1, size: 0.36, seed: 3 });
  const big = [], small = [], line = (u) => -17.05 + (u + 5) * 0.036;
  for (let u = -13.5, i = 0; u < 3.6; i++) { const q = chance(i * 3.7 + 2), gap = u > -7.4 && u < -4.9; if (!gap) (i % 2 ? small : big).push(at(f, 'agapleaves', u, line(u) + 0.5 + 0.4 * q, 24.98, 0.9 + 0.2 * q, i)); u += 0.3 + 0.12 * q; }
  for (let u = -12.6, i = 0; u < 3; u += 0.9, i++) small.push(at(f, 'agapleaves', u, line(u) + 1.15 + 0.25 * chance(i), 24.8, 0.8 + 0.2 * chance(i * 3), i));
  big.push(at(f, 'laurel', -5.6, line(-5.6) + 0.75, 24.85, 0.85), at(f, 'mirrorbush', -6.7, line(-6.7) + 0.75, 24.85, 0.75), at(f, 'leafy', -4.6, line(-4.6) + 0.55, 24.9, 0.7));
  small.push(...[[-3.7, 0.42], [-2.9, 0.5], [-2.2, 0.4], [-1.2, 0.36], [0.4, 0.4], [-4.7, 0.3]].map(([u, s], i) => at(f, 'rustcrop', u, line(u) + 0.12, 25.1, s, i)), at(f, 'mesem', -6.5, line(-6.5) + 0.35, 25.05, 0.45), at(f, 'straps', -6.9, line(-6.9) + 0.5, 24.95, 1.0), at(f, 'tuft', -4.0, line(-4) - 0.55, 23.85, 0.42), at(f, 'tuft', -2.3, line(-2.3) - 0.55, 23.85, 0.35), at(f, 'straps', 2.2, line(2.2) - 0.6, 23.9, 0.8));
  grow(m, big, small);
}

export function gardenSide(m, f) { // the east house's
  if (m.level < 0.5) return; const fine = m.level > 1, near = m.level > 2, G = 24.36;
  boulderWall(m, f, SOUTH, { looks: TAN, side: 1, size: 0.3, seed: 8 });
  for (let i = 1; i < SOUTH.length; i++) { const [a, b] = [SOUTH[i - 1], SOUTH[i]]; m.flat(f, [[a[0], a[1] + 0.02, a[2] - 0.1], [b[0], b[1] + 0.02, b[2] - 0.1], [b[0], b[1] + 0.02, b[3] - 0.05], [a[0], a[1] + 0.02, a[3] - 0.05]], [0, 1, 0], fine ? SOIL : of('rubble', 0xa89d8a)); m.flat(f, [[a[0], a[1] + 0.02, a[3] - 0.05], [b[0], b[1] + 0.02, b[3] - 0.05], [b[0], b[1] - 2.2, 24.3], [a[0], a[1] - 2.2, 24.05]], [0, 0, 1], SOIL); }
  // the washing post with its arm, the water butt at the garden room's corner, two manhole lids in the yard, a pipe's white end, a turquoise planter
  const B = (p, q, r, look = WOOD) => m.mesh.bar(f.at(...p), f.at(...q), r, look, near ? 9 : 4); B([18.7, 7.5, 24.2], [18.7, 7.5, 26.1], 0.055); B([16.9, 7.55, 26.13], [18.82, 7.48, 26.15], 0.035); if (fine) for (const u of [17.05, 17.6, 18.2]) B([u, 7.52, 26.17], [u - 0.5, 13.6, 26.0], 0.004, gloss(0x4c6a50, 'green', 200));
  lathe(m, f, 15.9, 1.65, [[0.25, 24.3], [0.29, 24.55], [0.31, 24.9], [0.29, 25.15], [0.3, 25.17], [0.3, 25.21], [0.12, 25.25], [0.001, 25.26]], gloss(0x64806c, 'grey', 190), near ? 24 : 8);
  if (fine) {
    for (const [u, o] of [[25.36, 3.05], [26.2, 3.0]]) lathe(m, f, u, o, [[0.33, G - 0.05], [0.33, G + 0.012], [0.3, G + 0.016], [0.001, G + 0.016]], RUST);
    B([24.92, -0.42, G], [24.92, -0.42, 24.98], 0.022, gloss(0xe9e8e2)); block(m, f, 24.3, 24.72, 1.5, 1.8, G, G + 0.3, gloss(0x4fa39c, 'white', 150), { c: 0.02, back: true }); block(m, f, 24.27, 24.75, 1.47, 1.83, G + 0.27, G + 0.31, gloss(0x5bb0a8, 'white', 150), { c: 0.01, back: true }); block(m, f, 24.35, 24.5, 1.95, 2.07, G, G + 0.12, of('concrete', 0xb8b0a2), { c: 0.01, back: true });
  }
  const big = [ // the shrub heaped on the bank (its crest off P47), the big evergreens beside the yard (P477), the straps against the garden room and under the hedge, a small tree by the house
    ...[[17.4, 13.4, 0.7, 24.1], [18.3, 14.0, 0.85, 24.1], [19.2, 13.4, 0.9, 24.15], [20.1, 13.9, 0.95, 24.2], [20.9, 13.3, 1.0, 24.2], [21.3, 14.2, 0.8, 24.15], [22.0, 13.8, 0.7, 24.15]].map(([u, o, s, y], i) => at(f, 'silverbush', u, o, y, s, i)),
    ...[[28.4, 8.0, 2.0], [28.9, 9.4, 2.1], [29.7, 10.4, 1.7], [28.0, 9.3, 1.6]].map(([u, o, s], i) => at(f, 'mirrorbush', u, o, 24.4, s, i)), ...[[31.5, 6.6, 1.9, 0], [31.9, 7.4, 1.7, 1.0], [31.4, 5.9, 1.6, 1.3], [31.8, 6.6, 1.5, 2.3]].map(([u, o, s, up], i) => at(f, 'mirrorbush', u, o, 24.5, s, i, up)),
    ...Array.from({ length: 7 }, (_, i) => at(f, 'agapleaves', 20.85 + i * 0.42, 3.2 + 0.3 * chance(i), 24.35, 0.85 + 0.15 * chance(i * 3), i)), at(f, 'agapleaves', 19.0, 6.5, 24.35, 1.0, 1), at(f, 'agapleaves', 19.5, 6.4, 24.35, 0.9, 2),
    ...[[15.9, 3.4, 1.6, 2.2], [16.6, 3.2, 1.5, 2.7], [15.5, 3.9, 1.5, 1.3], [16.3, 3.8, 1.3, 1.6]].map(([u, o, s, up], i) => at(f, 'laurel', u, o, 24.3, s, i, up)),
    ...Array.from({ length: 14 }, (_, i) => at(f, 'rustcrop', 22.5 + i * 0.165, 14.95 - 0.55 * (i % 3) + 0.2 * chance(i), 24.13, 0.46 + 0.14 * chance(i * 3), i)), ...[[24.95, 13.7, 0.6], [25.4, 13.2, 0.75], [25.7, 13.9, 0.8], [26.3, 13.3, 0.9], [26.9, 13.9, 0.95], [27.6, 13.3, 1.0], [28.3, 13.7, 0.9]].map(([u, o, s], i) => at(f, 'sourfig', u, o, 24.3, s, i)),
  ];
  const small = [
    ...Array.from({ length: 6 }, (_, i) => at(f, 'agapleaves', 21.05 + i * 0.42, 3.65 + 0.25 * chance(i * 5), 24.35, 0.75 + 0.15 * chance(i * 7), i + 9)), at(f, 'agapleaves', 19.2, 6.1, 24.35, 0.85, 5), at(f, 'stonecrop', 23.7, 3.1, 24.36, 0.45), at(f, 'heathery', 24.0, 2.95, 24.36, 0.35), at(f, 'heathery', 24.5, 1.65, 24.62, 0.45), at(f, 'rosemary', 24.6, 1.65, 24.62, 0.3),
    ...[[22.7, 15.3, 0.36, 24.02], [23.1, 15.45, 0.34, 23.9], [23.4, 15.5, 0.3, 23.78], [24.0, 15.4, 0.36, 24.0], [24.7, 15.3, 0.38, 24.05]].map(([u, o, s, y], i) => at(f, 'rustcrop', u, o, y, s, i + 4)), at(f, 'sourfig', 24.3, 15.45, 23.85, 0.4, 1), at(f, 'sourfig', 25.4, 15.2, 23.95, 0.55, 2), at(f, 'sourfig', 26.4, 15.0, 24.0, 0.6, 3), at(f, 'silverbush', 18.0, 14.7, 24.0, 0.55), at(f, 'silverbush', 19.6, 14.8, 24.0, 0.6), at(f, 'silverbush', 20.9, 14.9, 24.0, 0.5),
    ...[[27.9, 2.35], [28.4, 2.2], [27.5, 2.45], [26.4, 0.9]].map(([u, o], i) => at(f, 'stonecrop', u, o, G - 0.04, 0.2, i)), at(f, 'tuft', 21.9, 15.9, 23.8, 0.35), at(f, 'tuft', 20.6, 15.9, 23.8, 0.4), at(f, 'tuft', 25.4, 15.8, 23.7, 0.3),
  ];
  if (m.level < 1) for (const [u, o, r, y0, y1] of [[16.05, 3.55, 1.05, 25.5, 27.9], [31.7, 6.7, 1.45, 24.3, 28.1], [28.8, 9.3, 1.5, 24.2, 26.1]]) lathe(m, f, u, o, [[r * 0.7, y0], [r, y0 * 0.6 + y1 * 0.4], [r * 0.6, y1], [0.001, y1]], of('render', 0x43562a), 6); // the tree and the tall evergreens from afar, too open as lumps of leaves alone
  grow(m, big, small); if (m.level > 0.5) B([16.1, 3.5, 24.1], [16.1, 3.4, 26.8], 0.07, of('concrete', 0x5a5044));
}
