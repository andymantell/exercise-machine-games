// Leumeah, a holiday bungalow below Jackson's Hill, St Mary's (P1524 from the corner of its yard and P1502 from the lane, both cameras solved together with the house within a pixel; OpenStreetMap 232961111):
// smooth white walls with rough blocks of made stone at the corners and round the door, a long low roof of dark rolled tiles that runs further out over the left-hand room, white plastic windows and gutters,
// a yard of gravel and ochre flags, and green boards on galvanised posts down a concrete ramp from the lane. Where the two photographs differ the later-looking P1524 is followed: white stacks, and the lamp right of the door.
// Seen only from far off in an aerial photograph (P84): the three storeys behind, cut into the slope. Judged: both ends' openings (none drawn), that side's finer parts, and the lane rail past its first post.
// u runs along the front from its left corner as seen from the lane, o out to the lane; heights are above mean sea level.
import { plant } from '../garden.js';
import { PAINTS, block, chance, gutter, pipe, rolltiles } from '../kit.js';
import { netChair } from '../kit/furniture.js';
import { boardRail } from '../kit/yardwalls.js';
import { Frame, lin } from '../parts.js';
import { LAYER } from '../textures.js';
import { lettering } from './lettering.js';
import own from './own.gen.js';

const F = new Frame(814.33, -595.62, 0.5344, 0.8452), L = 11.72, K = 3.4, W = 0.6, B = -9.8, B1 = -12.3, B2 = -15.3, MID = -4.84, RIDGE = 15.7, FALL = 0.295, YARD = 11.62;
const of = (layer, hex) => ({ layer: LAYER[layer], color: lin(hex) }), gloss = (hex, as = 'white', rough) => ({ ...PAINTS[as], color: lin(hex), ...(rough && { door: rough }) });
const WHITE = of('render', 0xf0f1f1), PINK = of('render', 0xd9c3b0), UPVC = gloss(0xf3f4f3), BLACK = gloss(0x1b1c1f, 'black', 90), FELT = of('concrete', 0x55524c), CEMENT = of('concrete', 0x847c71), STONES = [0x979087, 0xa0988d, 0x8e877e, 0xa59b8e, 0x938a81].map((h) => of('concrete', h)), JOINT = of('concrete', 0x6f685f);
const TILES = { tones: [0x3f3a37, 0x4a4440, 0x38342f, 0x524a42, 0x443f3b].map(lin), lichen: { color: lin(0x8f7f4c), much: 0.05 }, far: of('pantile', 0x49433e) };
const pane = (u0, u1, y0, y1, split = [], more) => ({ u0, u1, y0, y1, style: { split: split.map((s) => (s - u0) / (u1 - u0)) }, make: 'casement', paint: UPVC, frame: 0.075, deep: 0.09, ajar: false, sill: false, ...more });
const top = (o) => RIDGE - Math.abs(o - MID) * FALL;

// Blocks of made stone, rough-faced, pinkish grey, a little proud of the wall and no two quite alike.
function stones(m, list, o, seed) {
  list.forEach(([a, b, y, z], i) => { const j = (k) => (chance(seed + i * 7.3 + k) - 0.5) * 0.016, look = STONES[Math.floor(chance(seed + i * 3.1) * 5)]; if (m.level > 1) block(m, F, a + j(0), b + j(1), o - 0.02, o + 0.032 + j(2) * 0.5, y + 0.007, z - 0.007, look, { c: 0.014 }); else m.box(F, a, b, o, o + 0.03, y, z, look, { under: true }); });
}
const quoins = (u, o, y0, y1, way, lean = 0) => { const out = []; for (let y = y1, i = lean; y > y0; i++) { const h = i % 2 ? 0.34 : 0.3, w = i % 2 ? 0.4 : 0.25, z = Math.max(y0, y - h); out.push(way > 0 ? [u, u + w, z, y] : [u - w, u, z, y]); y = z; } return out; };

function house(m) {
  const f = F, some = m.level > 0.5, fine = m.level > 1, near = m.level > 2, list = (l) => (some ? l : []), box = (a, b, p, q, y, z, look, more) => m.box(f, a, b, p, q, y, z, look, { under: true, ...more }), bar = (p, q, r, look, n = 6) => m.mesh.bar(f.at(...p), f.at(...q), r, look, near ? n : 4), rear = f.back(0, 0), R = f.across(L, 0, 1), Q = f.across(0, 0, -1), S = 14.0, T = 13.79;
  // R: its u is -o; Q: its u is o; rear: its u is -u
  m.wall(f, { u0: 0, u1: K, o: W, y0: 10.9, top: [[0, T + 0.1], [K, T + 0.1]], look: WHITE, holes: [pane(0.8, 2.66, 12.34, 13.76, [1.72], { style: { split: [0.5], vent: [0.69, 0.69] } })] });
  m.wall(f, { u0: K, u1: L, o: 0, y0: 10.9, top: [[K, S + 0.1], [L, S + 0.1]], look: WHITE, holes: [pane(4.02, 4.9, 13.46, 13.9), { u0: 5.44, u1: 6.85, y0: 11.66, y1: 13.75, style: { split: [] }, make: 'casement', paint: UPVC, frame: 0.05, deep: 0.1, ajar: false, sill: false, ...(fine ? { blank: true } : {}) }, pane(8.18, 10.42, 12.73, 13.9, [9.27], { style: { split: [0.49], vent: [0.67, 0.67] }, ajar: fine ? 1 : false })] });
  m.wall(f.across(K, 0, 1), { u0: -W, u1: 0, y0: 10.9, top: [[-W, T + 0.1], [0, T + 0.1]], look: WHITE });
  // the ends, pink on the left, and the three storeys behind, each standing out below the last
  const gable = (s, a, b) => [[a, top(s * a) - 0.07], [s * MID, RIDGE - 0.07], [b, top(s * b) - 0.07]];
  m.wall(Q, { u0: B, u1: W, y0: 8.6, top: gable(1, B, W), look: PINK }); m.wall(R, { u0: 0, u1: -B, y0: 8.6, top: gable(-1, 0, -B), look: WHITE });
  const glass = (a, b, y, z, n = 2, more) => pane(-b, -a, y, z, n === 2 ? [-(a + b) / 2] : [], more), door = (a, b, y, z) => ({ u0: -b, u1: -a, y0: y, y1: z, style: 'door', leaf: 'glazed', paint: UPVC, frame: UPVC, sill: false, deep: 0.08, step: false });
  m.wall(rear, { u0: -L, u1: 0, o: -B, y0: 11.5, top: [[-L, top(B) - 0.05], [0, top(B) - 0.05]], look: WHITE, holes: list([glass(9.1, 11.0, 12.5, 13.5), glass(2.8, 4.7, 12.5, 13.5), door(8.2, 9.05, 11.72, 13.5), door(1.9, 2.75, 11.72, 13.5)]) });
  const low = (a, b, o, p, y0, y1, holes) => { m.wall(rear, { u0: -b, u1: -a, o: -o, y0, top: [[-b, y1], [-a, y1]], look: WHITE, holes: list(holes) }); m.wall(f.across(a, 0, -1), { u0: o, u1: p, y0, top: [[o, y1], [p, y1]], look: WHITE }); m.wall(f.across(b, 0, 1), { u0: -p, u1: -o, y0, top: [[-p, y1], [-o, y1]], look: WHITE }); m.flat(f, [[a - 0.08, o - 0.1, y1], [b + 0.08, o - 0.1, y1], [b + 0.08, p, y1], [a - 0.08, p, y1]], [0, 0, 1], FELT); box(a - 0.08, b + 0.08, o - 0.1, o + 0.02, y1 - 0.16, y1, UPVC, { back: true }); };
  low(0, 11.5, B1, B, 5.6, 11.72, [glass(9.1, 10.9, 9.9, 10.95), pane(-7.3, -5.5, 9.62, 11.0, [-6.4], { bars: [0, 0] }), glass(1.7, 3.6, 9.8, 10.9)]);
  low(0.7, 8.3, B2, B1, 5.0, 9.6, [glass(6.0, 7.7, 7.5, 8.8), { u0: -5.15, u1: -4.35, y0: 6.5, y1: 8.45, style: 'door', leaf: 'half', paint: UPVC, frame: UPVC, sill: false, deep: 0.08, step: false }, { u0: -3.2, u1: -1.2, y0: 6.5, y1: 8.7, style: 'door', leaf: 'garage', paint: gloss(0x6a4a34, 'brown', 130), frame: gloss(0x6a4a34, 'brown', 130), sill: false, deep: 0.08, step: false }]);
  // the roof, its front edge in two: lower and further out over the left-hand room
  const E1 = 1.13, E2 = 0.72, BE = -10.25, tiles = (a, b, o, seed) => rolltiles(m, f, { u0: a, u1: b, mid: MID, ridge: RIDGE, o, y: top(o), wide: 0.3, rolls: 1, high: 0.045, courses: Math.round(Math.abs(o - MID) / 0.33), ...TILES, seed });
  if (some) { tiles(-0.38, 3.8, E1, 21); tiles(3.8, L + 0.24, E2, 22); tiles(-0.38, L + 0.24, BE, 23); for (let i = 0, n = fine ? 27 : 1, l = (L + 0.6) / n; i < n; i++) { const a = -0.37 + i * l, g = 0.9 + 0.25 * chance(i * 3.7), r = 0.13; for (let k = 0; k < (near ? 6 : 3); k++) { const N = near ? 6 : 3, t = (v) => Math.PI * (v / N), p = (v) => [MID + Math.cos(t(v)) * r, RIDGE - 0.02 + Math.sin(t(v)) * 0.11]; m.flat(f, [[a + 0.004, ...p(k)], [a + l - 0.004, ...p(k)], [a + l - 0.004, ...p(k + 1)], [a + 0.004, ...p(k + 1)]], [0, Math.cos(t(k + 0.5)), Math.sin(t(k + 0.5)) + 0.1], { ...of('concrete', 0x4d4640), color: lin(i % 5 === 2 ? 0x6b5f45 : 0x4b4540).map((v) => v * g) }); } } }
  else for (const [a, b, o] of [[-0.38, 3.8, E1], [3.8, L + 0.24, E2], [-0.38, L + 0.24, BE]]) m.flat(f, [[a, MID, RIDGE], [b, MID, RIDGE], [b, o, top(o)], [a, o, top(o)]], [0, Math.sign(o - MID) * FALL, 1], { ...TILES.far, whole: true });
  box(-0.35, 3.77, W - 0.02, 1.04, T - 0.01, top(1.04) - 0.04, UPVC, { back: true }); box(3.77, L + 0.2, -0.02, 0.63, S - 0.12, top(0.63) - 0.04, UPVC, { back: true }); box(-0.35, L + 0.2, BE + 0.06, B + 0.02, top(BE) - 0.24, top(BE) - 0.03, UPVC, { back: true });
  if (some) { for (const [g, s, u] of [[Q, 1, 0.37], [R, -1, 0.23]]) for (const [a, b] of [[s > 0 ? E1 : E2, MID], [MID, BE]]) { m.flat(g, [[s * a, u, top(a) - 0.16], [s * b, u, top(b) - 0.16], [s * b, u, top(b) + 0.01], [s * a, u, top(a) + 0.01]], [0, 1, 0], UPVC); m.flat(g, [[s * a, 0, top(a) - 0.16], [s * b, 0, top(b) - 0.16], [s * b, u, top(b) - 0.16], [s * a, u, top(a) - 0.16]], [0, 0, -1], UPVC); } box(3.77, 3.8, 0.5, 1.06, T, top(1) - 0.02, UPVC, { back: true }); }
  if (fine) { gutter(m, f, -0.39, 3.8, E1 - 0.09, 13.93, UPVC); gutter(m, f, 3.77, L + 0.26, E2 - 0.09, 14.06, UPVC); gutter(m, rear, -L - 0.2, 0.35, -BE - 0.05, top(BE), UPVC); } else if (some) { box(-0.39, 3.8, 1.04, 1.14, 13.84, 13.93, UPVC); box(3.8, L + 0.24, 0.63, 0.74, 13.97, 14.06, UPVC); }
  // two square stacks just behind the ridge, a slab and a cowl on each
  for (const [u, o] of [[5.15, -5.05], [10.45, -5.6]]) { box(u - 0.27, u + 0.27, o - 0.25, o + 0.25, top(o) - 0.3, 16.18, WHITE, { back: true }); box(u - 0.33, u + 0.33, o - 0.31, o + 0.31, 16.18, 16.25, CEMENT, { back: true }); if (some) { const [x, , z] = f.at(u, o, 0); m.mesh.lathe({ x, z, sides: near ? 14 : 6, rings: [[0.14, 16.25], [0.11, 16.32], [0.11, 16.40]], ...CEMENT }); if (fine) { m.mesh.lathe({ x, z, sides: near ? 14 : 6, rings: [[0.16, 16.41], [0.17, 16.43], [0.05, 16.50], [0.001, 16.51]], ...CEMENT }); box(u - 0.33, u + 0.33, o - 0.27, o + 0.27, top(o) - 0.02, top(o) + 0.12, gloss(0x85898c, 'grey', 160), { back: true }); } } }
  if (!some) return;
  // the blocks at the corners and round the door, the lintel's wedges over it
  stones(m, quoins(0, W, 11.3, T, 1, 1), W, 3); stones(m, quoins(K, W, 11.3, T, -1, 0), W, 11); stones(m, quoins(L, 0, 11.3, S - 0.02, -1, 0), 0, 19);
  if (fine) { for (const [g, u, s, y1] of [[Q, W, -1, T], [f.across(K, 0, 1), -W, 1, T], [R, 0, 1, S - 0.02]]) quoins(0, 0, 11.3, y1, 1, g === Q ? 0 : 1).forEach(([, b, y, z], i) => { const w = b * (g === Q || g === R ? 1 : 1); block(m, g, s > 0 ? u - 0.03 : u - w, s > 0 ? u + Math.min(w, g === R ? 1 : W) : u + 0.03, -0.02, 0.03, y + 0.007, z - 0.007, STONES[(i * 3) % 5], { c: 0.014 }); }); }
  const jamb = (u, way, lean) => quoins(u, 0, 11.64, 13.77, way, lean); stones(m, jamb(5.44, -1, 1), 0, 31); stones(m, jamb(6.85, 1, 1), 0, 47);
  { const n = 7, a = 5.05, b = 7.23; if (!fine) box(a, b, 0, 0.03, 13.77, 13.91, STONES[0]); else for (let i = 0; i < n; i++) { const k0 = a + ((b - a) * i) / n, k1 = a + ((b - a) * (i + 1)) / n, t = (k) => (k - 6.14) * 0.12, h = 13.77, H = 13.99; m.flat(f, [[k0 + 0.006, 0.034, h], [k1 - 0.006, 0.034, h], [Math.min(b, k1 - 0.006 + t(k1)), 0.034, H], [Math.max(a, k0 + 0.006 + t(k0)), 0.034, H]], [0, 1, 0], STONES[(i * 2) % 5]); } box(a, b, 0, 0.028, 13.765, 13.99, JOINT); }
  for (const [a, b, o, y] of [[0.7, 2.78, W, 12.34], [3.97, 5.0, 0, 13.46], [8.1, 10.5, 0, 12.73]]) { block(m, f, a, b, o - 0.05, o + 0.07, y - 0.05, y, UPVC, { c: 0.006 }); box(a + 0.04, b - 0.04, o, o + 0.03, y - 0.09, y - 0.05, UPVC); }
  if (fine) { // the door: a dark light at its side over the letter plate and a black panel, small panes in the leaf
    const d = -0.07, dark = { ...gloss(0x16181b, 'black', 40) }, y0 = 11.71; box(5.48, 6.8, d - 0.02, d, 11.67, 13.73, dark); box(5.91, 6., d, d + 0.05, 11.67, 13.73, UPVC); box(5.48, 5.92, d, d + 0.05, 12.43, 12.61, UPVC); block(m, f, 5.56, 5.86, d + 0.05, d + 0.06, 12.48, 12.55, gloss(0xdfe2e2, 'grey', 90), { c: 0.003 }); box(5.43, 6.85, d, 0.06, 11.64, y0, CEMENT);
    for (const [a, b, p, q] of [[6., 6.1, y0, 13.67], [6.68, 6.78, y0, 13.67], [6.1, 6.68, 13.56, 13.67], [6.1, 6.68, y0, 12.39]]) box(a, b, d, d + 0.045, p, q, UPVC); for (const u of [6.29, 6.485]) box(u - 0.008, u + 0.008, d, d + 0.012, 12.39, 13.56, UPVC); for (let i = 1; i < 3; i++) box(6.1, 6.68, d, d + 0.012, 12.39 + i * 0.39 - 0.008, 12.39 + i * 0.39 + 0.008, UPVC);
    for (const [a, b, y, z, hex] of [[5.51, 5.62, 12.64, 12.85, 0xaecbd6], [5.65, 5.84, 12.67, 12.99, 0xc3dbe2]]) m.flat(f, [[a, d + 0.006, y], [b, d + 0.006, y], [b, d + 0.006, z], [a, d + 0.006, z]], [0, 1, 0], of('render', hex)); // the notes in the glass
    bar([6.73, d + 0.05, 12.59], [6.73, d + 0.09, 12.59], 0.012, gloss(0xb59a5c, 'varnish', 50)); bar([6.73, d + 0.09, 12.59], [6.62, d + 0.09, 12.59], 0.011, gloss(0xb59a5c, 'varnish', 50)); box(6.715, 6.745, d + 0.045, d + 0.052, 12.49, 12.71, gloss(0xb59a5c, 'varnish', 50));
    // the name, the lamp, the meter's vent; the wire from the pole
    block(m, f, 7.13, 7.42, 0, 0.018, 13.05, 13.16, gloss(0x55595c, 'black', 140), { c: 0.004 }); lettering(m, f, 'leumeah', { mid: 7.275, o: 0.022, y: 13.077, high: 0.055, wide: 0.24, look: of('render', 0xd9dcdb) });
    block(m, f, 7.42, 7.52, 0, 0.03, 13.58, 13.76, BLACK, { c: 0.01 }); bar([7.47, 0.03, 13.68], [7.47, 0.11, 13.70], 0.014, BLACK); bar([7.47, 0.11, 13.68], [7.50, 0.17, 13.56], 0.042, BLACK, 10); bar([7.47, 0.11, 13.76], [7.47, 0.11, 13.80], 0.03, BLACK, 8);
    const wire = [[5.0, 0.05, 13.82], [4.96, 0.12, 13.62], [4.88, 0.2, 13.7], [4.92, 0.7, 14.06], [4.3, 1.6, 15.1], [3.4, 2.9, 16.7]]; for (let i = 1; i < wire.length; i++) bar(wire[i - 1], wire[i], 0.005, BLACK, 4);
    pipe(m, f, -0.1, W - 0.35, 11.6, 13.9, UPVC, E1 - 0.02); pipe(m, f, L + 0.1, -0.15, 11.6, 14.04, UPVC, E2 - 0.02);
  }
}

const SLING = of('boards', 0x1c1e21), ALLOY = gloss(0xb6babc, 'grey', 90);

function yard(m) {
  const f = F, some = m.level > 0.5, fine = m.level > 1, near = m.level > 2, box = (a, b, p, q, y, z, look, more) => m.box(f, a, b, p, q, y, z, look, { back: true, ...more }), bar = (p, q, r, look, n = 6) => m.mesh.bar(f.at(...p), f.at(...q), r, look, near ? n : 4), slab = (pts, look, foot) => { m.flat(f, pts, [0, 0, 1], look); if (foot !== undefined) for (let i = 0; i < pts.length; i++) { const [a, p, y] = pts[i], [b, q, z] = pts[(i + 1) % pts.length]; m.flat(f, [[a, p, foot], [b, q, foot], [b, q, z], [a, p, y]], [q - p, -(b - a), 0], of('concrete', 0x77695a)); } };
  // gravel along the wall, a row of ochre flags beyond it
  slab([[-0.3, W - 0.05, YARD], [-0.3, 1.5, YARD], [L + 1.2, 2.2, YARD], [L + 1.2, -0.2, YARD], [K, -0.05, YARD]].reverse(), of('concrete', 0x857b70));
  if (near) for (let i = 0; i < 5200; i++) { const u = 2.6 + 10.2 * chance(i * 1.13), o = 0.03 + (1.5 + 0.055 * u) * chance(i * 2.57); if (u < K && o < W) continue; const a = chance(i * 5.9) * 6.28, r = 0.014 + 0.016 * chance(i * 7.1), h = 0.006 + 0.012 * chance(i * 3.7), P = (k, q, y) => f.at(u + Math.cos(a + k) * r * q, o + Math.sin(a + k) * r * q, YARD + y); const look = of('concrete', [0x968b80, 0x7b726a, 0xa89c90, 0x6a625c, 0x8f7d70][i % 5]); m.mesh.blade([P(0, 1, 0), P(1.5, 0.8, h), P(3.1, 1, 0.002), P(4.7, 0.8, 0)], [0, 1, 0], look, [0.9, 1.1, 1, 0.8]); }
  if (fine) for (let i = 0; i < 9; i++) for (let j = 0; j < 2; j++) { const a = 6.2 + i * 0.72 + (j ? 0.3 : 0), t = 0.9 + 0.2 * chance(i * 3 + j * 7); block(m, f, a, a + 0.71, 1.86 + i * 0.04 + j * 0.42, 1.86 + i * 0.04 + j * 0.42 + 0.41, YARD - 0.06, YARD + 0.022, { ...of('concrete', 0xb08a52), color: lin(0xb08a52).map((v) => v * t) }, { c: 0.008, back: true }); } else if (some) slab([[12.7, 2.2, YARD + 0.02], [6.2, 1.86, YARD + 0.02], [6.2, 2.7, YARD + 0.02], [12.7, 3.05, YARD + 0.02]], of('concrete', 0xb08a52));
  // the concrete ramp from the lane and its landing, where the path turns down to the right
  const MADE = of('concrete', 0x7d776e); slab([[1.55, 7.0, 12.33], [2.3, 4.65, 12.14], [4.62, 3.78, 12.05], [4.0, 6.85, 12.41]], CEMENT, 11.3); slab([[4.0, 6.85, 12.41], [4.62, 3.78, 12.05], [5.65, 4.3, 11.72], [5.6, 5.8, 11.76]], CEMENT, 11.3); slab([[1.55, 7.0, 12.33], [4.0, 6.85, 12.41], [4.7, 8.7, 12.5], [1.1, 8.7, 12.33]], MADE, 11.8); slab([[5.65, 4.3, 11.72], [7.0, 2.75, 11.645], [7.9, 3.2, 11.645], [5.6, 5.8, 11.76]], CEMENT, 11.3);
  if (some) { boardRail(m, f, [[-3.0, 6.1, 11.9, 12.85], [0.05, 6.5, 11.95, 13.13], [1.53, 7.0, 12.3, 13.4]]); boardRail(m, f, [[2.3, 4.6, 12.1, 13.25], [4.57, 3.8, 12.05, 13.19], [5.6, 4.32, 11.66, 12.55], [6.0, 4.52, 11.6, 12.2]]); boardRail(m, f, [[3.92, 6.9, 12.4, 13.6], [6.6, 7.3, 12.5, 13.85], [9.4, 7.75, 12.8, 14.15]]); } // the last of these follows the lane out of both pictures
  if (!fine) return;
  const lathe = (u, o, rings, look, n = 20) => { const [x, , z] = f.at(u, o, 0); m.mesh.lathe({ x, z, sides: near ? n : 8, rings, ...look }); };
  lathe(2.45, 5.15, [[0.21, 12.15], [0.25, 12.35], [0.25, 12.7], [0.27, 12.72], [0.27, 12.77], [0.23, 12.85], [0.12, 12.91], [0.04, 12.93]], gloss(0x45494c, 'grey', 150)); // a round bin of dark plastic behind the rail
  // the black chest by the door, its lid gone brown
  block(m, f, 3.53, 4.51, 0.08, 0.6, YARD, YARD + 0.42, gloss(0x1f2022, 'black', 120), { c: 0.02, back: true }); block(m, f, 3.49, 4.55, 0.05, 0.64, YARD + 0.42, YARD + 0.5, gloss(0x4a3024, 'brown', 150), { c: 0.015, back: true }); for (const u of [3.64, 4.02, 4.40]) block(m, f, u - 0.03, u + 0.03, 0.6, 0.65, YARD + 0.36, YARD + 0.46, BLACK, { c: 0.006 }); for (let i = 0; i < 6; i++) box(3.59 + i * 0.16, 3.62 + i * 0.16, 0.6, 0.615, YARD + 0.03, YARD + 0.36, BLACK);
  { const r = 0.27, n = near ? 14 : 6; lathe(10.25, 1.45, Array.from({ length: n + 1 }, (_, i) => { const a = (Math.PI * i) / n; return [Math.max(0.004, Math.sin(a) * r), YARD + r - Math.cos(a) * r]; }), of('concrete', 0xddd6c6), 26); } // the big white ball
  netChair(m, f, 8.4, 2.3, YARD + 0.03, 2.5); netChair(m, f, 9.5, 2.45, YARD + 0.03, 2.1);
  for (let i = 0; i < 4; i++) { const u = 9.5 + i * 0.22, lean = 0.1 + i * 0.03; for (const d of [0, 0.42]) bar([u + d * 0.25, 0.75 - d * 0.6 + lean, YARD], [u + 0.1 + d * 0.25, 0.3 - d * 0.6 + 0.06, YARD + 1.0 - i * 0.06], 0.012, ALLOY); bar([u + 0.05, 0.5, YARD + 0.5], [u + 0.155, 0.25, YARD + 0.5], 0.01, ALLOY); m.flat(f, [[u + 0.03, 0.66, YARD + 0.25], [u + 0.13, 0.42, YARD + 0.25], [u + 0.19, 0.12, YARD + 0.95], [u + 0.1, 0.3, YARD + 0.95]], [-1, 0.3, 0], SLING); m.flat(f, [[u + 0.03, 0.66, YARD + 0.25], [u + 0.13, 0.42, YARD + 0.25], [u + 0.19, 0.12, YARD + 0.95], [u + 0.1, 0.3, YARD + 0.95]], [1, -0.3, 0], SLING); } // folded chairs leaning by the corner
  lathe(10.9, 0.45, [[0.2, YARD], [0.24, YARD + 0.6], [0.26, YARD + 0.62], [0.26, YARD + 0.68], [0.05, YARD + 0.72]], BLACK);
}

export const LEUMEAH = { 232961111: (mesh, level, b, Maker) => { const m = new Maker(mesh, level), rows = own.gardens.leumeah; house(m); yard(m); plant(m.mesh, level > 1 ? rows : rows.filter((r) => r[4] > 1.2), level > 2 ? 3 : level > 1 ? 1.5 : level, true); } };
