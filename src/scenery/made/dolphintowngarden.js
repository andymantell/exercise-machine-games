// What stands round Ivy, Rose and Dolphin Cottages at Dolphin Town, Tresco: the gravel and its stone kerb along the lane, tubs, garden walls, the bin stores, the lane's poles and wires, and Dolphin Cottage's garden
// with its palms, terrace and chairs (P1254, P1287, P1336, P707, P1234, P1235). R and D: the frames of ivyrose.js and dolphincottage.js. Plants and the lane itself: tools/scenery/own/dolphintown.json.
// Judged: how the walls run where leaves hide them, the far side of the terrace. Left out: people, a handcart, the wires that go on beyond the second pole.
import { block, chance, cobble, tub, timber } from '../kit.js';
import { Frame } from '../parts.js';
import { plant } from '../garden.js';
import { brickPaving as paving, flags } from '../kit/ground.js';
import { dryWall as drystone, lineWall } from '../kit/yardwalls.js';
import { gloss, hexes, of } from '../kit/basics.js';
import { growBig as plants, hedgeAlong as hedge } from '../kit/planting.js';
import { steamer, sunshade, teakTable as board } from '../kit/furniture.js';

const R = new Frame(-838.85, -5386.02, 0.2353, -0.9719), D = new Frame(-823.12, -5385.18, -0.3499, 0.9368);
const KERB = [0x6b5f54, 0x5c5249, 0x786c60, 0x4f4841, 0x80766c].map((h) => of('concrete', h)), PEBBLES = of('concrete', 0x9c978f), GRIT = [0x7f7c78, 0xb9b5ad, 0x8f8a84, 0xc9c5bc, 0x6d6b69].map((h) => of('concrete', h)), STONES = [0x9c9184, 0x8b8074, 0xaaa093, 0x80766b].map((h) => of('concrete', h)), POT = of('render', 0x9d6b4e), IRON = of('concrete', 0x55524e), RED = [0x45292a, 0x4e2f2e, 0x3b2424], GREY = of('boards', 0x8a7f6f), POLE = of('boards', 0x877a68), WIRE = gloss(0x25272a, 'black');
const PINKISH = { tones: hexes([0x8f8070, 0x9c8c7b, 0x82746a, 0xa89a8a, 0x8a7669, 0x77706a]), look: of('coursed', 0x8f8274), mortar: of('concrete', 0x857868), high: [0.15, 0.34], long: [0.2, 0.62], split: 0.5, rag: 0.045, joint: 0.006, swell: 0.02, rough: 0.014, vary: 0.24 };
const GROUND = [[-10, 7.95], [-6, 7.45], [-3, 7.05], [0, 6.68], [2, 6.5], [4, 6.33], [7, 6.17], [10, 6.02], [12, 5.93], [15, 5.83], [18, 5.76], [20, 5.7], [24, 5.58], [28, 5.45], [32, 5.33], [46, 5.1]], ground = (u) => { const i = Math.max(1, GROUND.findIndex((p) => p[0] >= u)), [a, p] = GROUND[i - 1], [b, q] = GROUND[i]; return p + ((q - p) * (u - a)) / (b - a); };
const along = (line, u) => { for (let i = 1; i < line.length; i++) if (u <= line[i][0]) { const [a, p] = line[i - 1], [b, q] = line[i]; return p + ((q - p) * (u - a)) / (b - a); } return line.at(-1)[1]; };
const EDGE = [[0.3, 1.5], [1, 1.72], [3, 1.62], [7.6, 1.5], [9.5, 1.45], [12, 1.3], [14.5, 1.1], [17.5, 0.72], [18.8, 0.45], [19.6, -0.3]];

// A terracotta tub with two raised hoops and curling leaves between them.
function potted(m, u, o) {
  const y = ground(u) + 0.04, near = m.level > 2, [x, , z] = R.at(u, o, 0), r = 0.32, rings = [[0.29, y], [0.3, y + 0.03], [0.3, y + 0.06], [0.285, y + 0.08], [r, y + 0.56], [r + 0.02, y + 0.57], [r + 0.025, y + 0.63], [r, y + 0.65], [r - 0.05, y + 0.65], [r - 0.06, y + 0.6], [0.01, y + 0.6]]; m.mesh.lathe({ x, z, sides: near ? 26 : 9, rings, ...POT }); if (!near) return;
  for (let i = 0; i < 9; i++) for (const s of [1, -1]) { const a0 = i * 0.698, at = (t) => { const a = a0 + s * 0.24 * Math.sin(t * 3.6) * (1 - 0.4 * t), h = 0.13 + 0.36 * t, q = 0.292 + 0.06 * t; return [x + q * Math.cos(a), y + h, z + q * Math.sin(a)]; }; for (let k = 0; k < 6; k++) m.mesh.bar(at(k / 6), at((k + 1) / 6), 0.014, POT, 4); }
}
// A cabbage palm (from afar with thicker stems, or they would not be drawn) as its photograph has it: trunks from the fork to each head, [u, o, height over the sea, how wide across].
export function cabbage(m, f, u, o, y, fork, heads) {
  if (m.level < 1) { m.mesh.bar(f.at(u, o, y), f.at(u, o, fork), 0.17, GREY, 3); for (const h of heads.slice(0, 3)) m.mesh.bar(f.at(u, o, fork), f.at(h[0], h[1], h[2]), 0.16, GREY, 3); return; } const B = of('rubble', 0x8d7f6d), far = m.level < 2, q = f.at(u, o, fork); m.mesh.bar(f.at(u, o, y - 0.3), q, 0.16, B, far ? 4 : 9);
  (far ? heads.slice(0, 3) : heads).forEach(([a, b, h, s], i) => { const t = f.at(a, b, h), k = [0, 1, 2].map((j) => q[j] * 0.45 + t[j] * 0.55 + (j === 1 ? -0.15 : 0)); m.mesh.bar(q, k, 0.095, B, far ? 3 : 7); m.mesh.bar(k, t, 0.075, B, far ? 3 : 7); plant(m.mesh, [['crown', t[0], t[2], t[1], s, i * 1.7]], m.level, true); });
}
// A store for bins: dark red boards with gaps between them, under a sloping lid of the same. Its front is at o.
function binstore(m, f, u0, u1, o, y, high, doors) {
  const d = 0.85, W = (i, way = 'y') => timber(f, RED[i % 3], way, i); if (m.level < 2) { m.box(f, u0, u1, o - d, o, y, y + high, of('boards', RED[0]), { back: true }); return; } m.box(f, u0 + 0.03, u1 - 0.03, o - d + 0.03, o - 0.03, y, y + high - 0.06, of('boards', 0x2a1514), { back: true });
  const n = Math.round((u1 - u0) / 0.115); for (let i = 0; i < n; i++) m.box(f, u0 + ((u1 - u0) * i) / n + 0.008, u0 + ((u1 - u0) * (i + 1)) / n - 0.008, o - 0.03, o, y + 0.04, y + high - 0.05, W(i), { back: true }); for (let i = 0; i < 7; i++) for (const [a, b] of [[u0 - 0.02, u0 + 0.03], [u1 - 0.03, u1 + 0.02]]) m.box(f, a, b, o - d + i * 0.122 + 0.006, o - d + (i + 1) * 0.122 - 0.006, y + 0.04, y + high - 0.05, W(i + 3), { back: true });
  const g = [[u0 - 0.06, o + 0.06, y + high - 0.04], [u1 + 0.06, o + 0.06, y + high - 0.04], [u1 + 0.06, o - d - 0.05, y + high + 0.1], [u0 - 0.06, o - d - 0.05, y + high + 0.1]]; m.flat(f, g, [0, 0.2, 1], W(1, 'u')); m.box(f, u0 - 0.06, u1 + 0.06, o + 0.03, o + 0.06, y + high - 0.12, y + high - 0.035, W(2, 'u'), { under: true });
  for (const [a, b, pane] of doors) { for (const [p, q, r, s] of [[a, a + 0.07, 0.06, high - 0.16], [b - 0.07, b, 0.06, high - 0.16], [a, b, 0.06, 0.15], [a, b, high - 0.25, high - 0.16]]) m.box(f, p, q, o, o + 0.025, y + r, y + s, W(5), { back: true }); for (const h of [0.25, high - 0.35]) m.box(f, a, a + 0.3, o + 0.025, o + 0.035, y + h, y + h + 0.04, of('render', 0xb9bcbc)); if (pane) m.box(f, (a + b) / 2 - 0.12, (a + b) / 2 + 0.12, o, o + 0.03, y + high * 0.52, y + high * 0.52 + 0.3, of('render', 0xcfd3d2)); }
}
function wire(m, a, b, sag) { if (m.level < 2) return; const at = (t) => [0, 1, 2].map((i) => a[i] + (b[i] - a[i]) * t - (i === 1 ? sag * 4 * t * (1 - t) : 0)), n = m.level > 2 ? 14 : 6; for (let i = 0; i < n; i++) m.mesh.bar(at(i / n), at((i + 1) / n), 0.014, WIRE, 3); }

// What stands along the lane, and round Dolphin Cottage, at every level: from afar plain bodies.
function lane(m, f) {
  drystone(m, f, [[-7.6, -0.9, 7.3, 8.85], [-5.4, 0.9, 7.0, 8.6], [-2.8, 1.55, 6.7, 8.25], [0.2, 1.3, 6.3, 7.95]], 1, 5, 0.43);
  for (const [a, b, h0, h1, seed] of [[[9.4, 8.15], [13.6, 6.95], 7.7, 7.4, 3], [[13.6, 6.95], [19.6, 5.4], 7.4, 7.2, 5], [[19.6, 5.4], [25.2, 3.55], 7.2, 7.0, 7], [[25.2, 3.55], [32.6, 1.15], 7.0, 6.65, 9], [[32.6, 1.15], [39, 0.95], 6.65, 6.5, 11]]) lineWall(m, f, [a, b], { foot: 5.0, top: [h0, h1], wide: 0.5, seed, how: PINKISH, sides: [-1] });
  hedge(m, f, [[9.3, 9.0], [5, 9.3], [1.2, 9.7]], 6.75, { high: 1.15, wide: 0.9, tint: [0x54702f, 0x445f27, 0x6a863c, 0x38501f], coat: 1.6, leaf: 1.1 });
  drystone(m, f, [[25.5, -7.1, 5.4, 6.45], [33.1, -5.95, 5.2, 6.5]], 1, 21, 0.4); drystone(m, f, [[34.0, -5.85, 5.2, 6.5], [41, -5.5, 5.1, 6.35], [47, -4.3, 5.0, 6.2]], 1, 23, 0.4);
  binstore(m, f, 36.5, 40.5, -4.35, 5.2, 1.3, [[37.5, 38.45], [38.5, 39.45, 1], [39.5, 40.45]]); binstore(m, f, 42.3, 43.9, -3.7, 5.12, 1.05, [[42.4, 43.1], [43.1, 43.8]]);
  cabbage(m, f, 31, -7.9, 5.4, 9.3, [[31.1, -7.2, 11.2, 3.2], [29.7, -8.6, 10.3, 2.8], [32.0, -8.2, 10.6, 2.9], [30.9, -6.4, 9.7, 2.4]]); cabbage(m, f, 7.2, 9.4, 6.6, 8.7, [[6.3, 8.8, 10.1, 1.9], [7.7, 9.2, 10.6, 1.9], [6.6, 10.1, 11.2, 2.0], [7.9, 10.2, 9.8, 1.8]]); cabbage(m, f, 12.6, 9.0, 6.3, 8.6, [[12.3, 8.5, 9.9, 1.8], [13.1, 9.3, 10.4, 1.8], [12.0, 9.7, 10.2, 1.7]]); cabbage(m, f, -5.2, -2.6, 7.1, 9.8, [[-5.0, -1.6, 11.3, 2.0], [-5.2, -3.1, 11.9, 2.1], [-4.6, -2.6, 10.5, 1.8]]);
  for (const [u, o, y, top] of [[21.9, -5.7, 5.5, 13.8], [14.75, 8.9, 6, 14.3]]) m.mesh.bar(f.at(u, o, y), f.at(u, o, top), m.level < 1 ? 0.17 : 0.11, POLE, m.level < 1 ? 3 : m.level > 1 ? 9 : 4);
}
function palms(m, f) {
  cabbage(m, f, 3.7, 3.2, 6.6, 9.4, [[4.0, 3.2, 12.7, 2.3], [3.7, 4.3, 12.1, 2.4], [4.5, 3.2, 11.8, 2.1], [3.2, 3.2, 10.4, 1.7], [4.1, 2.9, 9.8, 1.6]]); cabbage(m, f, -4.9, 3.2, 6.4, 9.6, [[-4.9, 2.9, 10.8, 2.0], [-4.8, 3.9, 11.3, 2.1]]); cabbage(m, f, -5.5, -0.9, 6.3, 8.7, [[-5.5, -1.5, 10.3, 2.0]]); cabbage(m, f, -1.9, -1.7, 6.3, 8.6, [[-2.1, -2.0, 10.3, 1.7], [-1.4, -2.3, 10.8, 1.7], [-2.5, -1.5, 9.9, 1.5]]);
  cabbage(m, f, 3.35, -9.5, 6.2, 8.1, [[4.4, -9.4, 11.0, 1.8], [5.3, -9.7, 10.3, 1.8], [2.1, -9.3, 9.8, 1.7], [1.5, -9.7, 9.2, 1.5], [3.2, -9.2, 9.1, 1.6]]); cabbage(m, f, -8.2, -1.2, 6.2, 8.6, [[-7.2, -1.2, 11.2, 2.3], [-7.9, -0.9, 9.9, 2.0], [-6.9, -1.6, 10.3, 1.9]]);
}
export function aroundIvyRose(m) {
  const f = R, near = m.level > 2, fine = m.level > 1; plants(m, 'dolphinlane'); if (m.level < 1) { lane(m, f); return; }
  // gravel from the wall to the kerb, and the kerb's rough stones
  { const us = EDGE.map((p) => p[0]), inner = (u) => (u < 17.87 ? -0.05 : -0.05 - (u - 17.87) * 0.3); for (let u = us[0]; u < 19.59; ) { const v = Math.min(19.6, u + 0.9); m.flat(f, [[u, inner(u), ground(u) + 0.05], [v, inner(v), ground(v) + 0.05], [v, along(EDGE, v), ground(v) + 0.045], [u, along(EDGE, u), ground(u) + 0.045]], [0, 0, 1], PEBBLES); u = v; } }
  if (near) for (let i = 0; i < 5200; i++) { const u = 0.5 + 18.6 * chance(i * 1.37), k = chance(i * 2.91 + 5), o = 0.03 + k * (along(EDGE, u) - 0.12), y = ground(u) + 0.047, s = 0.013 + 0.02 * chance(i * 7.7) ** 2, a = i * 2.4, q = (t, d, h) => { const p = f.at(u + Math.cos(a + t) * d, o + Math.sin(a + t) * d * 0.8, y + h); return p; }, tip = q(0, 0, s * 0.8), G = GRIT[i % 5]; for (let j = 0; j < 4; j++) m.mesh.poly([q(-j * 1.57, s, 0), q(-(j + 1) * 1.57, s, 0), tip].reverse(), G); } // the larger stones of it
  if (fine) for (let u = 0.35, i = 0; u < 19.5; i++) { const w = 0.26 + 0.3 * chance(i * 3.7), c = Math.min(19.55, u + w / 2), o = along(EDGE, c), [dx, dz] = [0.3, along(EDGE, Math.min(19.6, c + 0.3)) - o], a = Math.atan2(f.t[1] * dx + f.n[1] * dz, f.t[0] * dx + f.n[0] * dz); cobble(m, f, c, o + 0.04, ground(c) + 0.015 + 0.02 * chance(i), [w * 1.02, 0.15, 0.15], a + 0.12 * (chance(i * 9) - 0.5), i, KERB[i % 5]); u += w; } else m.box(f, 1, 17.5, 1.3, 1.45, 5.7, 5.95, KERB[1]);
  for (const [u, o] of [[6.5, 0.62], [11.75, 0.58], [18.95, 0.25]]) potted(m, u, o);
  if (fine) for (const [a, b, p, q] of [[7.35, 8.25, 2.05, 2.85], [8.27, 9.15, 2.0, 2.8]]) { const y = (u) => ground(u) + 0.03, lid = (c, d, e, g, h, look) => m.flat(f, [[c, e, y(c) + h], [d, e, y(d) + h], [d, g, y(d) + h], [c, g, y(c) + h]], [0, 0, 1], look); lid(a, b, p, q, 0, IRON); if (near) for (let i = 0; i < 9; i++) lid(a + 0.04 + i * 0.093, a + 0.075 + i * 0.093, p + 0.06, q - 0.06, 0.008, of('concrete', 0x6b6761)); } // the covers over the drain, lying with the lane
  // the boulder wall before Rose's garden, and the slatted fence from its end to the house
  lane(m, f); if (fine) { const g = f.across(-0.12, 0, 1), s = Math.sign((g.at(1, 0, 0)[0] - g.at(0, 0, 0)[0]) * f.n[0] + (g.at(1, 0, 0)[2] - g.at(0, 0, 0)[2]) * f.n[1]); for (let i = 0; i < 9; i++) { const c = s * (0.06 + i * 0.125); m.box(g, c - 0.045, c + 0.045, -0.012, 0.012, 6.72, 7.62 + 0.03 * chance(i), timber(g, [0x7d7364, 0x8b8070][i % 2], 'y', i), { back: true }); } for (const y of [6.95, 7.4]) m.box(g, Math.min(0, s * 1.15), Math.max(0, s * 1.15), -0.04, -0.012, y, y + 0.07, GREY, { back: true }); }
  // the granite wall and the hedge across the lane
  // the strip of lawn beyond Ivy: boulders along the lane, a low dry wall with a gate in it, the bin stores
  if (fine) [[24.3, -0.95, 0.75], [25.0, -1.15, 0.6], [26.6, -1.35, 0.42], [28.4, -1.75, 0.5], [30.4, -2.05, 0.45], [32.2, -2.3, 0.4], [34.6, -2.5, 0.42], [37, -2.5, 0.36], [39.6, -2.5, 0.4], [42.4, -2.2, 0.36], [45.3, -1.9, 0.4]].forEach(([u, o, s], i) => cobble(m, f, u, o, ground(u) + s * 0.16, [s, s * 0.72, s * 0.55], i * 1.3, i + 40, STONES[i % 4]));
  if (fine) { for (const u of [33.13, 33.9]) m.box(f, u, u + 0.07, -5.94, -5.87, 5.2, 6.5, timber(f, RED[0]), { back: true }); for (let i = 0; i < 6; i++) m.box(f, 33.22 + i * 0.115, 33.31 + i * 0.115, -5.92, -5.9, 5.4, 6.38, timber(f, 0x6b3a2c, 'y', i), { back: true }); }
  // palms: behind Ivy, and over the hedge across the lane
  for (const [u, o, y, top] of [[21.9, -5.7, 5.5, 13.8], [14.75, 8.9, 6, 14.3]]) if (fine) for (const s of [-1, 1]) { m.mesh.bar(f.at(u, o, top - 0.4), f.at(u + 0.1 * s, o + 0.17 * s, top - 0.36), 0.015, IRON, 4); m.mesh.bar(f.at(u + 0.1 * s, o + 0.17 * s, top - 0.38), f.at(u + 0.1 * s, o + 0.17 * s, top - 0.26), 0.035, WIRE, 6); }
  wire(m, f.at(21.9, -5.6, 13.45), f.at(14.75, 8.8, 13.95), 0.45);
}
export function aroundDolphin(m) {
  const f = D, near = m.level > 2, fine = m.level > 1, Y = 6.3; plants(m, 'dolphin'); if (m.level < 1) { palms(m, f); return; }
  flags(m, f, [[0.9, -7.7], [7.7, -7.7], [7.7, -12.4], [1.9, -12.4], [0.7, -10.6]], Y, 3); paving(m, f, 1.6, 9.5, 0.05, 1.05, 6.56); if (fine) m.box(f, 4.2, 5.12, 0, 0.42, 6.5, 6.73, of('concrete', 0x9b958a));
  palms(m, f);
  sunshade(m, f, 5.5, -10.95, Y, { top: 2.45, r: 1.75 }); if (!fine) return;
  board(m, f, 4.6, -11.2, 1.9, 1.0, Y); { const at = (u, o, turn) => armchair(m, f, u, o, Y, turn); at(3.1, -11.3, -Math.PI / 2); at(3.9, -10.25, Math.PI); at(5.1, -10.2, Math.PI); at(4.2, -12.05, 0); at(5.3, -12.05, 0); }
  steamer(m, f, -4.5, -8.6, 6.12, 2.03); steamer(m, f, -3.7, -7.15, 6.15, 2.0); tub(m, f, 2.55, -9.1, Y - 0.05, 0.5, POT);
  { const [x, , z] = f.at(7.05, -11.0, 0), K = of('render', 0x1c1d1f); m.mesh.lathe({ x, z, sides: near ? 14 : 7, rings: [[0.02, Y + 0.5], [0.2, Y + 0.56], [0.28, Y + 0.7], [0.28, Y + 0.76], [0.2, Y + 0.92], [0.03, Y + 0.98], [0.01, Y + 1.02]], ...K }); for (let i = 0; i < 3; i++) { const a = i * 2.094; m.mesh.bar([x + 0.3 * Math.cos(a), Y, z + 0.3 * Math.sin(a)], [x + 0.14 * Math.cos(a), Y + 0.56, z + 0.14 * Math.sin(a)], 0.012, K, 4); } }
  for (let i = 0; i < 13; i++) { const u = 8.35 + 0.17 * i + 0.1 * chance(i), o = 1.75 - 0.3 * Math.sin(i * 0.7) - 0.06 * i, [x, , z] = f.at(u, o, 0), y = 7.0 + 0.28 * chance(i * 5); m.mesh.lathe({ x, z, sides: near ? 9 : 5, rings: [[0.065, 6.3], [0.06, y], [0.055, y + 0.005]], ...of('boards', 0x7a6a58) }); m.mesh.lathe({ x, z, sides: near ? 9 : 5, rings: [[0.056, y + 0.004], [0.01, y + 0.008]], ...of('render', 0xd6cbb6) }); } // logs stood on end along the bed
}
// A garden armchair of teak gone grey: slats up its back and along its seat. turn: 0 faces along +o.
function armchair(m, f, u, o, y, turn) {
  const [x, , z] = f.at(u, o, 0), c = Math.cos(turn), s = Math.sin(turn), g = new Frame(x, z, f.t[0] * c - f.n[0] * s, f.t[1] * c - f.n[1] * s), W = (i) => timber(g, [0x877d70, 0x7b7165, 0x958b7d][i % 3], i % 2 ? 'u' : 'y', i), b = (i, ...a) => m.box(g, ...a, W(i), { back: true, under: true });
  for (const p of [-0.29, 0.23]) { b(0, p, p + 0.06, -0.26, -0.2, y, y + 0.96); b(2, p, p + 0.06, 0.22, 0.28, y, y + 0.64); b(1, p - 0.01, p + 0.07, -0.24, 0.32, y + 0.64, y + 0.67); } for (let i = 0; i < 6; i++) b(1, -0.27, 0.27, -0.18 + i * 0.08, -0.115 + i * 0.08, y + 0.42, y + 0.44); for (let i = 0; i < 7; i++) b(2, -0.2 + i * 0.062, -0.165 + i * 0.062, -0.24, -0.22, y + 0.47, y + 0.88); b(1, -0.27, 0.27, -0.26, -0.2, y + 0.88, y + 0.97); b(3, -0.27, 0.27, 0.22, 0.25, y + 0.36, y + 0.42); b(5, -0.27, 0.27, -0.26, -0.22, y + 0.4, y + 0.47);
}
