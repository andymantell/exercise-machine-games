// What stands round the Turk's Head (turkshead.js, whose frame it uses). Along the front, off P1647: lifebuoys, a ship's propeller, glass floats, pots. On the garden side, off P261 and the photographs in the council's planning register
// (P/24/005, 2023): the lane's mortared wall under lichen with the white gate in it, terrace chairs, furled sunshades, cabbage palms, a brushwood screen, the table on the kitchen roof.
// Judged: how many tables and chairs, each plant's own place, the wall's far end. Left out: menu boards, a golf buggy, a bicycle, beer kegs and pallets, the makers' names on the sunshades.
import { plant } from '../garden.js';
import { ashlar, block, chance, cobble, tub } from '../kit.js';
import { Frame, lin } from '../parts.js';
import { gloss, of, facing as turned } from '../kit/basics.js';
import { armlessChair as chair, furledShade as furled, slattedRoundTable as roundTable } from '../kit/furniture.js';
import { hoop } from '../kit/fittings.js';
// Moved to the kit on 2027-01-01; still to be had here for work begun before that. Take them from the kit.
export { hoop } from '../kit/fittings.js';

const GLAZE = gloss(0x2a4470, 'blue', 70), NAVY = gloss(0x1f2c5c, 'navy', 60), CLAY = gloss(0xa4583a, 'brown', 220), WHITE = gloss(0xf0efe9), RED = gloss(0xb5241f, 'red', 120), STEEL = of('concrete', 0x83888a), IRON = gloss(0x2a2622, 'black', 170), TEAK = of('boards', 0x8d8776);
const WALLSTONE = [0x7a7365, 0x877e6c, 0x6c6659, 0x928977, 0x7d7252, 0x949584, 0x736a5c, 0xa09d8c, 0x827350].map(lin), TOPS = [0x8f8a76, 0xa0a08a, 0x7f7a64, 0x9a9468, 0xaaa998].map((h) => of('concrete', h));
const at = (f, kind, u, o, y, size, turn = 0, up = 0) => { const [x, , z] = f.at(u, o, 0); return [kind, x, z, y, size, turn, up]; };
const grow = (m, big, small) => plant(m.mesh, m.level > 1 ? [...big, ...small] : big, m.level > 2 ? m.level : m.level > 1 ? 2 : m.level > 0.5 ? 1 : 0.5, true);


export function furniture(m, f) {
  if (m.level < 1) return; const fine = m.level > 1, near = m.level > 2, lathe = (u, o, rings, look, sides = near ? 18 : 8) => { const [x, , z] = f.at(u, o, 0); m.mesh.lathe({ x, z, sides, rings, ...look }); };
  if (!fine) return;
  // along the wing (P1647)
  const O = -0.83, G = 8.06; hoop(m, f, 8.27, 9.53, O + 0.09, 0.29, 0.085, (t) => (Math.floor(t * 4 + 0.5) % 2 ? RED : WHITE)); hoop(m, f, 12.35, G + 0.47, O + 0.33, 0.39, 0.085, (t, i) => of('concrete', [0x96625a, 0xa98e86, 0x8f544b, 0xb4a59b, 0xa07a72][Math.floor(chance(i * 3.1) * 5)]), 0.26);
  for (const [y, r, c] of [[9.75, 0.115, 0x1f6d63], [9.43, 0.125, 0xd0a12c]]) { lathe(12.93, O + 0.14, Array.from({ length: 9 }, (_, i) => [Math.max(0.001, r * Math.sin((i / 8) * 3.1416)), y - r * Math.cos((i / 8) * 3.1416)]), gloss(c, 'green', 60)); } m.mesh.bar(f.at(12.93, O + 0.12, 10.02), f.at(12.93, O + 0.12, 9.5), 0.006, gloss(0x3f6f6a, 'green', 200), 4);
  const blade = (u, y, a, l, w, tilt) => { const n = near ? 14 : 8, P = (i, k) => { const t = (i / n) * 6.2832, x = (0.5 + 0.5 * Math.cos(t) * k) * l, v = Math.sin(t) * w * k * (0.65 + 0.35 * (x / l)); return f.at(u + Math.cos(a) * x - Math.sin(a) * v, O + 0.2 + tilt * v + (1 - k) * 0.03, y + Math.sin(a) * x + Math.cos(a) * v); }, back = (i) => { const p = P(i, 1), q = f.n; return [p[0] - q[0] * 0.02, p[1], p[2] - q[1] * 0.02]; }; for (let i = 0; i < n; i++) { m.mesh.poly([P(i, 1), P(i + 1, 1), P(i + 1, 0.5), P(i, 0.5)], STEEL); m.mesh.poly([back(i), back(i + 1), P(i + 1, 1), P(i, 1)], STEEL); } m.mesh.poly(Array.from({ length: n }, (_, i) => P(i, 0.5)), STEEL); };
  blade(10.72, 8.47, 1.12, 0.56, 0.15, 0.5); blade(10.76, 8.43, -0.62, 0.5, 0.24, -0.4); { const g = f.at(10.72, O + 0.12, 8.45), h = f.at(10.72, O + 0.3, 8.45); m.mesh.bar(g, h, 0.075, STEEL, 10); m.mesh.bar(h, f.at(10.72, O + 0.315, 8.45), 0.035, IRON, 8); }
  lathe(10.36, O + 0.27, [[0.17, G - 0.05], [0.21, G + 0.4], [0.21, G + 0.42], [0.18, G + 0.42], [0.17, G + 0.3], [0.001, G + 0.3]], gloss(0x4a4c4b, 'black', 200)); // a dented iron bucket
  const POT = [[7.98, -0.52, 0.34, NAVY, 'leafy', 0.34], [8.78, -0.5, 0.42, CLAY, 'euonymus', 0.42], [11.0, -0.42, 0.42, GLAZE, 'straps', 0.4], [12.03, -0.3, 0.48, NAVY, 'marigold', 0.4], [1.62, -0.12, 0.34, GLAZE, 'leafy', 0.3], [2.3, 0.02, 0.44, GLAZE, 'heathery', 0.42], [3.62, 0.0, 0.36, GLAZE, 'daisies', 0.3]], P = [];
  POT.forEach(([u, o, s, look, kind, big], i) => { tub(m, f, u, o, G - 0.02, s, look); P.push(at(f, kind, u, o, G + s * 0.8, big, i)); if (kind === 'daisies') P.push(at(f, 'bush', u, o, G + s * 0.8, big * 0.9, i)); }); plant(m.mesh, P, m.level, true);
  // on the kitchen's roof: a round table with its chairs, two black tubs, a ladder laid along the glass (2023)
  const D = 10.475; roundTable(m, f, -3.75, -9.9, D, 0.62); chair(m, f, -3.7, -11.1, D, 0.15); chair(m, f, -3.55, -8.8, D, 3.0); for (const [u, o] of [[-4.65, -13.1], [-4.1, -13.25]]) tub(m, f, u, o, D, 0.42, gloss(0x202224, 'black', 160)); plant(m.mesh, [at(f, 'leafy', -4.1, -13.25, D + 0.3, 0.36)], m.level, true);
  const ALU = gloss(0xb4b8ba, 'grey', 80); for (const u of [-2.55, -2.9]) block(m, f, u - 0.015, u + 0.015, -13.4, -10.7, D, D + 0.07, ALU, { c: 0.003, back: true }); if (near) for (let i = 0; i < 10; i++) m.mesh.bar(f.at(-2.55, -13.25 + i * 0.27, D + 0.035), f.at(-2.9, -13.25 + i * 0.27, D + 0.035), 0.013, ALU, 6);
}

export function yard(m, f) {
  if (m.level < 0.5) return; const fine = m.level > 1, near = m.level > 2, G = 8.2;
  // the lane's wall: rough stones in mortar with round ones along the top, up to the white gate and on
  for (const [u0, o0, u1, o1, top, seed] of [[-7.85, 0.5, 0.2, -0.02, 9.46, 5], [-13.05, 0.62, -8.88, 0.54, 9.5, 6], [-20.2, 0.8, -13.05, 0.62, 10.16, 7]]) {
    const [ax, , az] = f.at(u0, o0, 0), [bx, , bz] = f.at(u1, o1, 0), g = new Frame(ax, az, bx - ax, bz - az), W = Math.hypot(bx - ax, bz - az), deep = 0.52, wall = (u, v, o) => ({ u0: u, u1: v, o, y0: 7.7, top: [[u, top - 0.08], [v, top - 0.08]], look: of('rubble', 0x7d745f) }), style = { tones: WALLSTONE, look: of('rubble', 0x7d745f), mortar: of('concrete', 0x7a7364), high: [0.16, 0.36], long: [0.18, 0.52], joint: 0.004, rag: 0.042, vary: 0.24, swell: near ? 0.017 : 0, split: 0.4 };
    if (fine) { ashlar(m, g, wall(0, W, 0), { ...style, seed }); ashlar(m, g.back(0, 0), wall(-W, 0, deep), { ...style, swell: 0, seed: seed + 9 }); ashlar(m, g.across(W, 0, 1), wall(0, deep, 0), { ...style, seed: seed + 3 }); ashlar(m, g.across(0, 0, -1), wall(-deep, 0, 0), { ...style, seed: seed + 5 }); }
    else m.box(g, 0, W, -deep, 0, 7.7, top, of('rubble', 0x857b66), { back: true });
    m.flat(g, [[0, 0, top - 0.08], [W, 0, top - 0.08], [W, -deep, top - 0.08], [0, -deep, top - 0.08]], [0, 0, 1], of('concrete', 0x565136));
    if (fine) for (let u = 0.1, i = 0; u < W - 0.1; i++) { const q = chance(i * 3.7 + seed), l = 0.3 + 0.3 * q; for (const [o, w] of q < 0.35 ? [[-0.26, 0.54]] : [[-0.13, 0.3], [-0.39, 0.3]]) cobble(m, g, Math.min(W - 0.15, u + l / 2), o, top - 0.06 + 0.04 * chance(i * 5 + o), [l * 1.06, w, 0.24 + 0.1 * chance(i * 7)], g.t[1] ? Math.atan2(g.t[1], g.t[0]) + 0.2 * (q - 0.5) : 0, i * 5 + seed, TOPS[Math.floor(chance(i * 7.7 + o * 9) * 5)]); u += l; }
  }
  if (fine) { const g = turned(f, -8.88, 0.3, 0), P = (a, b, y, z, t = 0.02) => block(m, g, a, b, -t, 0.01, y, z, WHITE, { back: true, c: 0.004 }); for (const a of [0.0, 0.94]) P(a, a + 0.08, 8.15, 9.3, 0.08); P(0.08, 0.94, 8.45, 8.52, 0.035); P(0.08, 0.94, 8.98, 9.05, 0.035); for (let i = 0; i < 8; i++) P(0.1 + i * 0.106, 0.17 + i * 0.106, 8.28, 9.2 + 0.03 * (i % 2)); }
  // on the terrace: grey teak chairs round their tables, furled sunshades stood against the pub's wall
  if (fine) {
    for (const [u, o, a] of [[-3.6, -2.2, 0.2], [-6.4, -2.6, -0.3]]) { roundTable(m, f, u, o, G + 0.08, 0.55); for (let i = 0; i < 4; i++) { const t = a + i * 1.571 + 0.12 * chance(i + u), r = 0.95; chair(m, f, u + Math.sin(t) * r, o - Math.cos(t) * r, G + 0.08, t); } }
    for (const [o, look, h] of [[-1.15, gloss(0x24264a, 'navy', 220), 2.3], [-1.5, gloss(0x4d9bd0, 'blue', 220), 2.42], [-1.88, gloss(0x24264a, 'navy', 220), 2.35], [-0.86, gloss(0x1f7d8c, 'blue', 220), 2.0]]) furled(m, f, -0.12, o, G, h, look);
    // the brushwood screen before the kitchen's door
    for (let i = 0, n = near ? 90 : 0; i < n; i++) { const u = -5.6 + (i / n) * 3.1, q = chance(i * 3.3), o = -5.75 + 0.05 * chance(i * 7); m.mesh.bar(f.at(u, o, G), f.at(u + 0.06 * (q - 0.5), o + 0.03 * (chance(i) - 0.5), G + 1.3 + 0.22 * q), 0.017, of('boards', i % 3 ? 0x3a2f28 : 0x4a3d33), 4); } m.box(f, -5.62, -2.5, -5.8, -5.76, G, G + 1.3, of('boards', 0x352b25), { back: true }); for (const u of [-5.6, -4.0, -2.52]) m.box(f, u - 0.04, u + 0.04, -5.85, -5.72, G, G + 1.6, TEAK);
  }
  // the black water tank behind the pub, ribbed
  { const [x, , z] = f.at(1.5, -19.2, 0), rings = [[1.02, 11.0]]; for (let i = 0; i < 9; i++) rings.push([1.02, 11.05 + i * 0.23], [1.05, 11.12 + i * 0.23], [1.05, 11.2 + i * 0.23]); rings.push([0.95, 13.2], [0.3, 13.35], [0.28, 13.45], [0.001, 13.46]); m.mesh.lathe({ x, z, sides: near ? 30 : 10, rings: fine ? rings : [[1.03, 11.0], [1.03, 13.15], [0.3, 13.35], [0.001, 13.4]], ...gloss(0x17181b, 'black', 120) }); }
  const big = [at(f, 'cabbage', -3.1, -4.9, G, 3.9, 0.6), at(f, 'mophead', -3.7, -5.3, G, 1.5, 2.2), ...[[-6.6, -6.2, 1.2], [-7.6, -6.5, 1.3], [-8.7, -6.3, 1.2], [-5.9, -6.6, 1.0], [-9.8, -6.6, 1.3], [-7.1, -7.4, 1.2], [-8.3, -7.6, 1.3]].map(([u, o, s], i) => at(f, 'mirrorbush', u, o, G + 0.1, s, i))];
  const small = [...[[-3.2, 0.32], [-2.75, 0.3], [-2.3, 0.26], [-3.6, 0.24]].map(([u, s], i) => at(f, 'yellowcrop', u, 0.0, 9.5, s, i)), ...[[-1.8, 0.2], [-1.2, 0.18], [-0.6, 0.2], [-4.3, 0.2], [-5.2, 0.2]].map(([u, s], i) => at(f, 'stonecrop', u, -0.1, 9.46, s, i)), ...Array.from({ length: 13 }, (_, i) => at(f, 'leafy', -7.0 + i * 0.52, 0.72 - (i * 0.52) * 0.065, 7.98, 0.42 + 0.14 * chance(i * 3), i)), ...[[-5.2, -4.9], [-5.9, -5.2], [-2.4, -5.5]].map(([u, o], i) => at(f, 'agapleaves', u, o, G, 0.9, i)), at(f, 'heathery', -1.6, -5.6, G, 0.5), at(f, 'leafy', -0.85, -2.9, G, 0.5)];
  grow(m, big, small); if (m.level < 1) for (const [u, o, r] of [[-6.3, -6.5, 1.2], [-8.4, -6.9, 1.5], [-9.8, -6.6, 1.1]]) { const [x, , z] = f.at(u, o, 0); m.mesh.lathe({ x, z, sides: 5, rings: [[r, G], [r, G + 0.9], [0.001, G + 1.5]], ...of('render', 0x43562a) }); } // the shrubs from afar
}
