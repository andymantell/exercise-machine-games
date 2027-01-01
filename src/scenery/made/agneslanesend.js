// The grey stone cottage at the lane's end in Higher Town, St Agnes (OpenStreetMap 234965144), its white glass porch behind a white picket gate (P1642, where it is small and far off behind a bare tree).
// One camera, solved on Rose and Myrtle Cottages and this one together to under a pixel, and tied to the laser survey's roofs. Judged, not seen: both ends and the back, plain stone, and the low wing's openings.
// u runs along the front from its west corner, o out from it towards the lane; heights are above mean sea level, the ground at 26.35.
import { lin, Frame } from '../parts.js';
import { glazing } from '../kit.js';
import { fitted } from '../hewn.js';
import { plant } from '../garden.js';
import { built, gloss, of } from '../kit/basics.js';
import { leafMound, oldTree } from '../kit/planting.js';
import { slatePitch } from '../kit/roofs.js';
import { gabledBlock, laidWall, leanBlock } from '../kit/walls.js';
import { pointedGate, heapedWall } from '../kit/yardwalls.js';
import own from './own.gen.js';

const F = () => new Frame(-1637.56, 1699.82, 0.8075, 0.5899), G = 26.35, FOOT = 25.7, WHITE = gloss(0xf1f1ee), BLACK = gloss(0x25272b, 'black'), LEAD = of('render', 0x9aa0a4);
const STONE = { worn: { tones: [0x9d9488, 0x8c8479, 0xa99f91, 0x7d766c, 0xb0a695, 0x928a80, 0x857b6e].map(lin), mortar: of('concrete', 0xa69e90), far: of('rubble', 0x968e82), lay: fitted, size: [0.42, 0.24], joint: 0.014, out: 0.022, pale: 0.25, cell: 0.07 } };
const SLATES = { slate: [0x5d5f63, 0x686a6d, 0x53565b, 0x716f6c], growth: [0x8b8468, 0x978d6c, 0x7c775f], wide: 0.24, gauge: 0.17 };
const light = (u0, u1, style, seed) => ({ u0, u1, y0: 28.75, y1: 29.56, deep: 0.16, style, make: 'casement', paint: WHITE, frame: 0.055, ajar: false, sill: false, ledge: of('slate', 0x4d5055), seed });
function house(m) {
  const f = F(), fine = m.level > 1, near = m.level > 2, stone = { ...STONE }, pair = { split: [0.5], grid: [1, 2] };
  gabledBlock(m, f, { u0: 0.84, u1: 8.6, ridge: [-3.13, 31.5], front: { o: -0.35, eave: [-0.15, 29.8] }, back: { o: -8.6, eave: [-8.75, 28.45] }, foot: FOOT, over: [0.05, 0.05], cover: of('slate', 0x5f6165), slates: SLATES, crest: of('concrete', 0x8d8a82), barge: { look: of('render', 0x8f8b82), high: 0.07 }, spout: BLACK, seed: 6, walls: { front: { ...stone, holes: [light(2.25, 2.95, pair, 3), light(5.55, 6.25, pair, 8)] }, back: { ...stone, holes: [{ u0: 3.6, u1: 4.5, y0: 27.3, y1: 28.1, deep: 0.16, style: 2, paint: WHITE, sill: false }] }, left: { ...stone }, right: { ...stone } } });
  // the low wing at the far end, its one slope falling to the back
  leanBlock(m, f, { u0: 8.6, u1: 11.2, o0: -3.2, o1: -8.3, top: [-3.1, 29.66], foot: [-8.42, 29.0], base: FOOT, over: [-0.02, 0.06], slates: SLATES, spout: BLACK, seed: 9, walls: { right: stone, long: { ...stone, holes: [{ u0: 9.5, u1: 10.3, y0: 27.4, y1: 28.3, deep: 0.16, style: 2, paint: WHITE, sill: false }] } } });
  laidWall(m, f, { u0: 8.6, u1: 11.2, o: -3.2, y0: FOOT, top: [[8.6, 29.55], [11.2, 29.55]] }, { ...stone, holes: [{ u0: 9.3, u1: 10.1, y0: 27.3, y1: 28.3, deep: 0.16, style: 2, paint: WHITE, sill: false }] }, 1, 12);
  porch(m, f, fine, near);
}
// the porch: panes between white posts under a lean-to of slates, a white panel at its right, white boards below
function porch(m, f, fine, near) {
  const a = 3.18, b = 4.98, o = 0.82, head = 27.99, rail = 27.12; slatePitch(m, f, { u0: a - 0.1, u1: b + 0.1, top: [-0.35, 28.47], foot: [o + 0.12, 28.07], kind: SLATES, seed: 4, wide: 0.24, gauge: 0.17, trough: fine, fascia: WHITE, high: 0.1, spout: WHITE }); if (fine) m.box(f, a - 0.1, b + 0.1, -0.35, -0.24, 28.44, 28.56, LEAD);
  const S = [f.across(a, 0, -1), f.across(b, 0, 1)]; m.wall(f, { u0: a, u1: b, o, y0: FOOT, top: [[a, rail], [b, rail]], look: WHITE }); m.box(f, 4.55, b, o - 0.05, o, rail, head + 0.05, WHITE); glazing(m, f, o - 0.03, { u0: a, u1: 4.58, y0: rail, top: [[a, head], [4.58, head]], at: [3.7, 4.16], look: WHITE, w: 0.085, bare: true, seed: 5 });
  S.forEach((g, i) => { const [p, q] = i ? [-o, 0.35] : [-0.35, o]; m.wall(g, { u0: p, u1: q, y0: FOOT, top: [[p, rail], [q, rail]], look: of('boards', 0xefefec) }); glazing(m, g, -0.03, { u0: p, u1: q, y0: rail, top: i ? [[p, 28.0], [q, 28.35]] : [[p, 28.35], [q, 28.0]], at: [(p + q) / 2], look: WHITE, w: 0.075, bare: true, seed: 7 + i }); }); if (near) m.box(f, a + 0.05, b - 0.05, -0.3, o - 0.1, G - 0.1, G + 0.06, of('slate', 0x6a6560));
}
function garden(m) {
  const f = F(), fine = m.level > 1, near = m.level > 2; pointedGate(m, f, 3.0, 4.45, 2.5, G, { high: 1.18, pales: 9, wide: 0.11, post: 0.12, twin: false, paint: WHITE });
  const how = { tones: [0xa59b8c, 0x8f8678, 0xb3a998, 0x7f776a, 0x9b917f].map(lin), shape: { square: 0.55, rough: 0.07, cut: 3, sides: near ? [14, 8] : [8, 5] } };
  for (const [line, n] of [[[[4.62, 2.5, 26.0, 27.15], [6.2, 2.7, 26.0, 27.2], [8.6, 2.9, 26.0, 27.1]], 3], [[[0.7, 2.3, 26.0, 27.35], [2.85, 2.5, 26.0, 27.2]], 8]]) if (fine) { heapedWall(m, f, line, { ...how, side: 1, wide: 0.5, size: 0.34, seed: n }); heapedWall(m, f, line, { ...how, side: -1, wide: 0.4, size: 0.34, seed: n + 5 }); } else for (let i = 1; i < line.length; i++) m.box(f, line[i - 1][0], line[i][0], 2.25, 2.85, 26.0, 27.15, of('rubble', 0x968c7d), { back: true });
  if (m.level < 0.5) return; if (fine) plant(m.mesh, own.gardens?.agneslanesend ?? [], m.level);
  // the bare tree before the door with its many stems, and the brown one beyond it, both leafless in the picture
  const limb = (...pts) => pts.map(([u, o, y], i) => [u, o, y, [0.1, 0.07, 0.035, 0.01][i] * (near ? 1 : 1.6)]), fan = (u, o, seed, k, high, n = 5) => [limb([u, o, 26.1], [u, o, 26.25], [u, o, 26.35], [u, o, 26.45]), ...Array.from({ length: n }, (_, i) => { const a = ((i - (n - 1) / 2) * 2.1) / (n - 1), d = 0.5 * Math.sin(i * 2.3 + seed), t = Math.sin(a) * k, h = high * (0.8 + 0.2 * Math.cos(a) + 0.08 * Math.sin(i * 5 + seed)); return limb([u + t * 0.06, o, 26.2], [u + t * 0.3, o + d * 0.3, 26.2 + h * 0.34], [u + t * 0.68, o + d * 0.7, 26.2 + h * 0.66], [u + t * 0.94, o + d, 26.2 + h * 0.9]); })];
  if (fine) { oldTree(m, f, { stems: fan(2.8, 3.6, 1, 2.3, 4.0), twigs: near ? 3 : 2, reach: 0.95, up: 0.45, from: 0.35, every: 0.3, leaves: 0, bark: 0x75695d, twig: 0x7b6659, seed: 3 }); oldTree(m, f, { stems: [...fan(7.6, 3.9, 4, 2.2, 3.4), ...fan(10.6, 3.2, 7, 2.5, 3.9)], twigs: near ? 3 : 2, reach: 0.9, up: 0.45, from: 0.3, every: 0.36, leaves: near ? 3 : 0, leaf: 0.06, looks: [0x74543c, 0x664a38, 0x836248].map((h) => of('render', h)), bark: 0x6c5d50, twig: 0x7d5a45, seed: 8 }); }
  const put = (u, o, r, h, looks, seed, more) => { const [x, , z] = f.at(u, o, 0); leafMound(m, [x, z, 26.1], r, h, { looks: looks.map((c) => of('render', c)), many: 900, size: 0.07, loose: 1.4, crown: 0.6, seed, ...more }); }, GREEN = [0x4c6a2c, 0x5d7c35, 0x3c5724, 0x6f8c40], RUST = [0x7d6a42, 0x6d6237, 0x8c7448, 0x59602f];
  for (const [u, o, r, h, c, n] of [[5.9, 3.8, 0.95, 1.5, GREEN, 4], [7.0, 4.4, 1.05, 1.9, RUST, 9], [8.3, 4.9, 1.15, 1.7, GREEN, 14], [9.9, 4.6, 1.25, 1.9, GREEN, 21], [11.5, 4.0, 1.3, 2.3, RUST, 26], [1.3, 3.1, 0.7, 1.05, GREEN, 31]]) put(u, o, r, h, c, n);
}

export const AGNES_LANES_END = { 234965144: built(house, garden) };
