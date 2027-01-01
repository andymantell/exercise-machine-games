// Pennlyon, near Porthcressa, Hugh Town (P1412, from its lawn; the camera solved with the house, its deck and the survey's roof together: within 4 pixels). White, one storey and a big flat-topped
// dormer in a roof of small brown slates, hipped at the right; a deck of grey boards along the front with tables and chairs, and a lawn between hedges.
// With it the right half of the house that shares its roof at the left, as far as the palm lets it be seen.
// Not seen, so judged: both backs (the survey's shape, openings made up), Pennlyon's right end, and everything of the house next door left of the photograph.
// u runs along the front from left to right as seen from the lawn, o out from it to the lawn; heights are above mean sea level.
import { clippedHedge, plant } from '../garden.js';
import { PAINTS, block, chance, cobble } from '../kit.js';
import { LAYER } from '../textures.js';
import { Frame, lin } from '../parts.js';

const F = new Frame(237.17, -454.86, 0.98826, -0.15277), OUT = -0.1534; // OUT: the way +u points, for things that turn
const of = (layer, hex) => ({ layer: LAYER[layer], color: lin(hex) }), gloss = (hex) => ({ ...PAINTS.white, color: lin(hex) }), mix = (a, b, t) => a.map((v, i) => Math.round(v + (b[i] - v) * t));
const WHITE = of('render', 0xf6f6f4), UPVC = gloss(0xf4f4f2), BOARD = gloss(0xe6e7e4), BROWN = gloss(0x3b211b), DARK = gloss(0x1d1a1b), GREY = of('boards', 0x9a9184), WORN = of('boards', 0x7d7264), CEMENT = of('concrete', 0x8d8478), FELT = of('concrete', 0x6f6d69), CLAY = of('concrete', 0xb0602f), BARK = of('boards', 0x6d5f4c), IRON = gloss(0x4a4a4a), SLATES = of('slate', 0x776c60), TILES = of('concrete', 0x827a6e), LEAD = of('render', 0x8c8d8c);
const FOOT = 4.2, W = -1.82, L = -0.81, R = 8.15, MID = -4.5, TOP = 10.27, FALL = 0.837, HEAD = TOP + FALL * (MID - W), BACK = -8.7, LOW = 7.62, FLOOR = 5.25;
const slope = (o) => TOP + 0.05 - FALL * (o - MID); // the top of the slates in front

// slates of the two houses: brown-grey, each its own shade, ochre with lichen under the dormer
const stain = ([x, , z]) => { const u = (x - F.x) * F.t[0] + (z - F.z) * F.t[1], o = (x - F.x) * F.n[0] + (z - F.z) * F.n[1], q = chance(Math.round(u * 2.7) * 3.1 + Math.round(o * 4) * 7.7), patch = Math.max(0, 1 - Math.hypot((u - 1.1) / 0.7, (o + 2.35) / 0.5)) + Math.max(0, 1 - Math.hypot((u - 3.7) / 0.9, (o + 2.2) / 0.3)); return mix(mix(SLATES.color, lin(0x645b51), q * 0.8), lin(0xa8803a), Math.min(1, patch) * 0.7); };
const COVER = { ...SLATES, stain };
const pane = (u0, u1, y0, y1, split = [], more) => ({ u0, u1, y0, y1, style: { split }, make: 'casement', paint: UPVC, deep: 0.08, ajar: false, sill: false, ...more });

function pennlyon(m) {
  const f = F, fine = m.level > 1, near = m.level > 2, right = f.across(R, 0, 1), rear = f.back(0, 0), box = (a, b, p, q, y, z, look, more) => m.box(f, a, b, p, q, y, z, look, { under: true, ...more });
  // the walls: two windows, each a small light over a big one, and the door between them
  const [w1, w2] = [[0.94, 2.12, 5.96, 7.28], [5.65, 6.81, 5.99, 7.31]], lights = [w1, w2].map(([a, b, y, z]) => pane(a, b, y, z, [], { style: { split: [], vent: [0.72] } }));
  m.wall(f, { u0: L, u1: R, o: W, y0: FOOT, top: [[L, HEAD], [R, HEAD]], look: WHITE, holes: [...lights, { u0: 3.45, u1: 4.33, y0: FLOOR, y1: 7.6, style: null, sill: false, deep: 0.12 }] });
  m.wall(right, { u0: -W, u1: -BACK, y0: FOOT, top: [[-W, HEAD - 0.08], [-BACK, LOW]], look: WHITE, holes: [pane(3.4, 4.3, 6.1, 7.2)] });
  m.wall(rear, { u0: -R, u1: -L, o: -BACK, y0: FOOT, top: [[-R, LOW], [-L, LOW]], look: WHITE, holes: [pane(-1.0, -0.1, 6.1, 7.1)] });
  if (fine) {
    for (const [a, b, y] of [[0.88, 2.14, 5.96], [5.62, 6.86, 5.99]]) box(a, b, W - 0.02, W + 0.09, y - 0.075, y, UPVC);
    box(L, R, W, W + 0.018, 7.84, HEAD - 0.03, BOARD); // the board under the gutter
    // blue-lined curtains drawn right across the left window
    const blue = [0xa9bdd8, 0xc3d1e4, 0x93abcb, 0xb6c6dd].map((c) => of('render', c)), n = near ? 26 : 8; for (const [y, z, d] of [[6.03, 6.86, 0.024], [6.98, 7.21, 0.045]]) for (let i = 0; i < n; i++) { const a = 1.01 + (1.04 * i) / n, b = 1.01 + (1.04 * (i + 1)) / n, o = W - 0.08 + d; m.flat(f, [[a, o + (i % 2) * 0.006, y], [b, o + ((i + 1) % 2) * 0.006, y], [b, o + ((i + 1) % 2) * 0.006, z], [a, o + (i % 2) * 0.006, z]], [0, 1, 0], blue[(i * 7) % 4]); }
  }

  // the door: dark brown boards under a dark light, with a sailing boat in a small pane
  if (m.level === 0) m.flat(f, [[3.45, W - 0.05, FLOOR], [4.33, W - 0.05, FLOOR], [4.33, W - 0.05, 7.6], [3.45, W - 0.05, 7.6]], [0, 1, 0], BROWN); else {
    const o = W - 0.1, B = (a, b, y, z, t, look = BROWN) => m.box(f, a, b, o, o + t, y, z, look, { under: true }), glass = (a, b, y, z, d) => m.flat(f, [[a, o + d, y], [b, o + d, y], [b, o + d, z], [a, o + d, z]], [0, 1, 0], { layer: LAYER.render, color: lin(0xffffff), open: 7, whole: true, door: 1, seed: 90, face: [b - a, z - y], uv: (p) => [(p[0] - f.x) * f.t[0] + (p[2] - f.z) * f.t[1] - a, p[1] - y] });
    B(3.45, 3.5, FLOOR, 7.6, 0.08, DARK); B(4.28, 4.33, FLOOR, 7.6, 0.08, DARK); B(3.5, 4.28, 7.55, 7.6, 0.08, DARK); B(3.5, 4.28, 7.23, 7.3, 0.08, DARK); glass(3.5, 4.28, 7.3, 7.55, 0.02);
    if (!near) B(3.5, 4.28, FLOOR + 0.02, 7.23, 0.04); else { const n = 7, k = 0.78 / n; for (let i = 0; i < n; i++) B(3.5 + k * i + 0.001, 3.5 + k * (i + 1) - 0.001, FLOOR + 0.03, 7.23, 0.04); B(3.5, 4.28, FLOOR, FLOOR + 0.03, 0.07, DARK); }
    if (fine) { m.flat(f, [[3.77, o + 0.044, 6.53], [3.99, o + 0.044, 6.53], [3.99, o + 0.044, 6.89], [3.77, o + 0.044, 6.89]], [0, 1, 0], DARK); for (const [a, b, y, z] of [[3.75, 3.775, 6.51, 6.91], [3.985, 4.01, 6.51, 6.91], [3.75, 4.01, 6.89, 6.915], [3.75, 4.01, 6.51, 6.535]]) B(a, b, y, z, 0.054);
      const s = (pts) => m.flat(f, pts.map(([u, y]) => [u, o + 0.048, y]), [0, 1, 0], UPVC); s([[3.8, 6.63], [3.872, 6.63], [3.872, 6.86]]); s([[3.882, 6.63], [3.965, 6.63], [3.882, 6.87]]); s([[3.82, 6.58], [3.94, 6.58], [3.965, 6.615], [3.79, 6.615]]);
      B(4.215, 4.25, 6.05, 6.22, 0.05, gloss(0xb59a58)); B(4.13, 4.24, 6.13, 6.15, 0.085, gloss(0xb59a58)); B(4.22, 4.245, 6.41, 6.45, 0.05, gloss(0xb59a58));
      box(3.45, 4.33, W - 0.1, W + 0.03, FLOOR - 0.02, FLOOR + 0.02, DARK); }
  }
  if (fine) {
    // the round white lamp, the floodlight and the small figure over the door, the trellis at the left
    { const n = near ? 14 : 8, P = (i, r, d) => { const a = (i / n) * 6.2832, k = i % 2 ? 0.94 : 1; return [2.895 + Math.cos(a) * r * k, W + d, 6.71 + Math.sin(a) * r * k]; }; for (let i = 0; i < n; i++) for (const [r, d, s, e, look] of [[0.125, 0.004, 0.115, 0.04, UPVC], [0.115, 0.04, 0.075, 0.05, LEAD], [0.075, 0.05, 0.05, 0.09, UPVC], [0.05, 0.09, 0.001, 0.1, UPVC]]) m.flat(f, [P(i, r, d), P(i + 1, r, d), P(i + 1, s, e), P(i, s, e)], [0, 1, 0], look); }
    box(3.82, 3.95, W, W + 0.1, 7.76, 7.83, UPVC); box(3.86, 3.91, W, W + 0.06, 7.7, 7.77, DARK); box(3.685, 3.7, W, W + 0.008, 7.66, 7.75, DARK);
    for (let i = -2; i < 5; i++) for (const s of [1, -1]) { const u = (t) => 0.4 + s * (t - 0.5) * 0.4 + 0.165, y = (t) => 6.22 + i * 0.105 + t * 0.26, [a, b] = [Math.max(0, (6.3 - y(0)) / 0.26), Math.min(1, (6.82 - y(0)) / 0.26)]; if (b - a > 0.1) m.mesh.bar(f.at(u(a), W + 0.03, y(a)), f.at(u(b), W + 0.03, y(b)), 0.009, IRON, 4); }
    m.pipe(right, 2.0, 0, FOOT + 0.5, HEAD - 0.3, UPVC);
  }

  // the roof, hipped at its right end
  const gutter = of('render', 0xe9e8e2);
  m.roof(f, { u0: L, u1: R + 0.15, mid: MID, ridge: TOP, front: [W, HEAD], back: [BACK, LOW], cover: COVER, eaves: 0.2, spout: gutter, tiles: TILES, hip: { right: 3.51 } });

  // the dormer: white boards round one wide window with a light at each side, a flat felt lid standing out all round
  const [a, b, face, lid] = [1.29, 4.03, -2.38, 9.98], end = MID + 0.2;
  m.wall(f, { u0: a, u1: b, o: face, y0: 8.5, top: [[a, lid], [b, lid]], look: UPVC, holes: [pane(1.5, 3.87, 8.65, 9.72, [], { style: { split: [0.236, 0.751], vent: [0.71, 0, 0.71] }, deep: 0.05 })] });
  for (const [u, s] of [[a, -1], [b, 1]]) m.flat(f, [[u, face, slope(face) - 0.05], [u, face, lid], [u, end, lid], [u, end, slope(end) - 0.05]], [s, 0, 0], UPVC);
  if (m.level > 0) { box(1.18, 4.12, MID + 0.1, face + 0.2, lid, lid + 0.045, BOARD); box(1.16, 4.14, MID + 0.1, face + 0.22, lid + 0.045, lid + 0.15, LEAD); if (fine) { box(1.46, 3.91, face, face + 0.06, 8.6, 8.645, UPVC); m.flat(f, [[a - 0.06, face + 0.02, slope(face + 0.02) + 0.03], [b + 0.06, face + 0.02, slope(face + 0.02) + 0.03], [b + 0.06, face + 0.17, slope(face + 0.17) + 0.012], [a - 0.06, face + 0.17, slope(face + 0.17) + 0.012]], [0, 1, 1], of('concrete', 0x8a7450)); } } else m.box(f, 1.18, 4.12, end, face + 0.2, lid, lid + 0.15, LEAD);

  // the stack, rendered, bedded in pale mortar, with two clay pots
  m.box(f, -0.21, 0.26, -4.95, -3.75, 9.4, 10.78, of('render', 0x8a7d6a), { back: true });
  if (m.level > 0) { m.flat(f, [[-0.31, -3.55, slope(-3.55) + 0.02], [0.36, -3.55, slope(-3.55) + 0.02], [0.28, -3.745, slope(-3.745) + 0.13], [-0.23, -3.745, slope(-3.745) + 0.13]], [0, 1, 1], of('concrete', 0xc4b6a0));
    for (const [o, h] of [[-4.0, 0.3], [-4.6, 0.33]]) { const [x, , z] = f.at(0.03, o, 0); m.mesh.lathe({ x, z, sides: near ? 14 : 6, rings: [[0.125, 10.76], [0.12, 10.76 + h * 0.7], [0.135, 10.76 + h * 0.75], [0.135, 10.76 + h], [0.1, 10.76 + h], [0.001, 10.7 + h]], ...CLAY }); } }

  // the low flat-roofed part behind
  { const [p, q, e, h] = [1.3, 7.76, -11.4, 7.5]; m.wall(rear, { u0: -q, u1: -p, o: -e, y0: FOOT, top: [[-q, h], [-p, h]], look: WHITE, holes: [pane(-7.1, -5.9, 5.9, 7.0, [0.5]), { u0: -4.6, u1: -3.75, y0: 4.75, y1: 6.8, style: 'door', leaf: 'half', paint: UPVC, sill: false, deep: 0.08 }, pane(-2.9, -2.1, 6.1, 7.0)] });
    m.wall(f.across(q, 0, 1), { u0: -BACK, u1: -e, y0: FOOT, top: [[-BACK, h], [-e, h]], look: WHITE }); m.wall(f.across(p, 0, -1), { u0: e, u1: BACK, y0: FOOT, top: [[e, h], [BACK, h]], look: WHITE }); m.flat(f, [[p - 0.1, BACK + 0.15, h + 0.06], [q + 0.1, BACK + 0.15, h + 0.06], [q + 0.1, e - 0.1, h + 0.02], [p - 0.1, e - 0.1, h + 0.02]], [0, 0, 1], FELT); if (m.level > 0) m.box(f, p - 0.1, q + 0.1, e - 0.12, e - 0.08, h - 0.12, h + 0.04, UPVC, { back: true, under: true }); }

  if (m.level === 0) return;
  // the deck: boards laid out from the house on a beam, a low rail along its edge either side of two steps, boulders in the shade below
  const [d0, d1, edge] = [-0.5, 7.7, 1.3];
  if (!fine) box(d0, d1, W, edge, 5.04, FLOOR, GREY); else {
    const n = Math.round((d1 - d0) / (near ? 0.145 : 0.29)), k = (d1 - d0) / n; for (let i = 0; i < n; i++) { const c = 0.86 + 0.2 * chance(i * 3.7), y = FLOOR - 0.004 * chance(i * 5.1); m.box(f, d0 + k * i + 0.003, d0 + k * (i + 1) - 0.003, W, edge + 0.02, y - 0.035, y, { ...GREY, color: GREY.color.map((v) => v * c) }); }
    box(d0, d1, edge - 0.05, edge, 5.04, FLOOR - 0.045, GREY); m.flat(f, [[d0, edge - 0.35, FOOT], [d1, edge - 0.35, FOOT], [d1, edge - 0.35, 5.2], [d0, edge - 0.35, 5.2]], [0, 1, 0], DARK); m.flat(f, [[d1, W, FOOT], [d1, edge - 0.35, FOOT], [d1, edge - 0.35, 5.2], [d1, W, 5.2]], [1, 0, 0], DARK); m.flat(f, [[d0, W, FOOT], [d0, edge - 0.35, FOOT], [d0, edge - 0.35, 5.2], [d0, W, 5.2]], [-1, 0, 0], DARK);
    for (const [p, q, posts] of [[4.75, d1, [4.85, 5.99, 6.72, 7.6]], [d0, 3.0, [-0.42, 0.7, 1.8, 2.9]]]) { box(p, q, edge - 0.09, edge + 0.01, 5.515, 5.55, GREY); for (const u of posts) box(u - 0.045, u + 0.045, edge - 0.08, edge, FLOOR, 5.515, GREY); }
    for (const [y, o] of [[5.07, 1.33], [4.88, 1.6]]) { box(3.34, 4.27, o, o + 0.27, y - 0.05, y, GREY); if (near) for (const u of [3.5, 4.1]) box(u - 0.025, u + 0.025, o + 0.02, o + 0.1, FOOT + 0.3, y - 0.05, WORN); }
    m.box(f, 3.3, 4.3, 1.95, 2.35, 4.5, 4.74, of('concrete', 0x9d968a));
    for (const [i, [u, l]] of [[5.6, 0.3], [5.95, 0.36], [6.42, 0.26], [6.75, 0.32], [7.1, 0.36], [7.45, 0.3]].entries()) if (near || i % 2) cobble(m, f, u, 1.42, 4.74, [l, 0.24, 0.2], i * 1.3, i * 2.1, of('concrete', [0xa79d8f, 0xb3a898, 0x9a8f80][i % 3]));
    m.mesh.bar(f.at(0.42, -0.6, FLOOR), f.at(0.42, -0.6, 6.1), 0.022, UPVC, 6); m.mesh.bar(f.at(5.52, -0.95, FLOOR), f.at(5.52, -0.95, 6.33), 0.014, UPVC, 6); m.box(f, 5.46, 5.54, -0.965, -0.935, 6.31, 6.33, UPVC, { under: true, back: true }); // two thin white posts
  }
  if (fine) m.box(f, 6.0, 6.45, 4.95, 5.55, 4.6, 4.76, of('concrete', 0xb3aa98)); // a slab in the lawn's edge

  // what stands on the deck, and the garden. [what, u, o, y, size, turn from +u towards the lawn]
  const put = (rows) => rows.map(([k, u, o, y, s, t = u * 2.3]) => { const [x, , z] = f.at(u, o, 0); return [k, x, z, y, s, OUT + t]; });
  if (fine) {
    plant(m.mesh, put([['picnic', 5.2, -0.5, FLOOR, 1.42, 0.3], ['picnic', 6.88, -0.5, FLOOR, 1.42, 0.3], ['armchair', 0.8, -0.75, FLOOR, 1, 0.95], ['armchair', 1.82, -0.75, FLOOR, 1, 1.6], ['armchair', 2.62, -0.65, FLOOR, 1, 2.05], ['armchair', 3.42, -0.4, FLOOR, 1, 2.5], ['geranium', 2.95, -0.1, 5.43, 0.26]]), m.level, true);
    for (const [u, o, r, h, look] of [[1.02, -0.2, 0.17, 0.2, gloss(0x24425e)], [2.95, -0.1, 0.12, 0.19, CLAY]]) { const [x, , z] = f.at(u, o, 0); m.mesh.lathe({ x, z, sides: 12, rings: [[r * 0.7, FLOOR], [r, FLOOR + h], [r * 0.88, FLOOR + h], [0.001, FLOOR + h - 0.03]], ...look }); }
  }
  const stem = (pts, r0, r1) => { for (let i = 1; i < pts.length; i++) m.mesh.bar(f.at(...pts[i - 1]), f.at(...pts[i]), r0 + ((r1 - r0) * i) / pts.length, BARK, near ? 9 : fine ? 6 : 3); };
  stem([[0.48, 4.95, 4.6], [0.45, 4.95, 5.6], [0.4, 4.95, 7.0]], 0.13, 0.1); if (fine) stem([[0.45, 4.95, 5.4], [0.62, 4.85, 6.2], [0.75, 4.8, 6.8]], 0.09, 0.08);
  stem([[8.9, 2.2, 4.5], [8.86, 2.2, 6.2], [8.7, 2.2, 7.6]], 0.13, 0.11); stem([[8.72, 2.2, 7.5], [8.4, 2.2, 8.0], [8.2, 2.2, 8.5]], 0.1, 0.08); if (fine) stem([[8.72, 2.2, 7.5], [8.95, 2.25, 8.1], [9.0, 2.3, 8.55]], 0.09, 0.07);
  const crowns = [['darkcrown', 0.4, 4.95, 7.35, 2.2], ['darkcrown', 0.95, 4.8, 6.9, 1.9], ['darkcrown', 8.15, 2.2, 8.7, 2.4], ['darkcrown', 9.0, 2.3, 8.75, 2.1], ['darkcrown', 0.2, 5.0, 6.5, 2.1], ['darkcrown', 0.6, 5.0, 6.0, 1.7]], low = [['euonymus', 2.86, 1.65, 4.74, 1.0], ['euonymus', 4.83, 1.7, 4.74, 1.12], ['plume', -0.45, 5.0, 6.75, 0.85], ['plume', -0.95, 5.0, 6.05, 0.6], ...[[-0.1, 1.75, 0.9], [0.5, 1.75, 0.95], [1.1, 1.7, 0.95], [1.65, 1.75, 0.98], [2.15, 1.75, 0.85]].map(([u, o, s]) => ['rosemary', u, o, 4.7, s])];
  if (near) plant(m.mesh, put([...crowns, ...low]), m.level, true); else { plant(m.mesh, put(fine ? [...crowns, ...low] : [crowns[0], crowns[2], low[0], low[1]]), 1, true); if (fine) plant(m.mesh, put([...crowns.slice(0, 4), ...low.slice(0, 2)].map((p) => [...p.slice(0, 5), 1.2])), 1, true); } // further off, each made plainly twice over
  const hedge = (line, high, wide) => clippedHedge(m.mesh, line.map(([u, o]) => { const [x, , z] = f.at(u, o, 0); return [x, z, 4.72]; }), { high, wide, tint: [0x56722a, 0x456324, 0x6f8a34, 0x365020], coat: near ? 1.2 : 0.22 }, m.level);
  hedge([[7.5, 2.5], [7.3, 5.0], [7.05, 7.8]], 1.45, 2.0); hedge([[-1.45, 3.6], [-1.3, 8.6]], 1.35, 1.9);
}

// The house that shares the roof: its long row of lights under a felt lid, and a white room built out below them under a lower slope of the same slates.
function nextDoor(m) {
  const f = F, fine = m.level > 1, [a, b] = [-8.5, L], rear = f.back(0, 0), left = f.across(a, 0, -1), step = -3.0, out = 0.09, eave = 7.72, face = -2.6, box = (p, q, o, e, y, z, look, more) => m.box(f, p, q, o, e, y, z, look, { under: true, ...more });
  m.wall(f, { u0: step, u1: b, o: W, y0: FOOT, top: [[step, HEAD], [b, HEAD]], look: WHITE, holes: [pane(-2.3, -1.4, 6.0, 7.2)] });
  m.wall(f, { u0: a, u1: step, o: out, y0: FOOT, top: [[a, eave], [step, eave]], look: WHITE, holes: [pane(-5.9, -3.5, 5.7, 6.97, [0.32, 0.66])] }); if (m.level > 0) box(-5.95, -3.45, out, out + 0.12, 6.98, 7.38, UPVC); if (m.level > 2) for (let y = 7.05; y < 7.35; y += 0.08) box(-5.95, -3.45, out + 0.12, out + 0.128, y, y + 0.07, UPVC); // a shutter's box over its window
  m.wall(f.across(step, 0, 1), { u0: -out, u1: -W, y0: FOOT, top: [[-out, eave], [-W, HEAD - 0.05]], look: WHITE });
  m.wall(left, { u0: BACK, u1: out, y0: FOOT, top: [[BACK, LOW], [MID, TOP - 0.03], [face, 8.6], [out, eave]], look: WHITE });
  m.wall(rear, { u0: -b, u1: -a, o: -BACK, y0: FOOT, top: [[-b, LOW], [-a, LOW]], look: WHITE, holes: [pane(0.95, 1.6, 6.0, 7.1)] });
  m.roof(f, { u0: step, u1: b, mid: MID, ridge: TOP, front: [W, HEAD], cover: COVER, eaves: 0.2, spout: of('render', 0xe9e8e2), tiles: null }); m.roof(f, { u0: a, u1: b, mid: MID, ridge: TOP, back: [BACK, LOW], cover: COVER, eaves: 0.2, spout: UPVC, tiles: TILES });
  const foot = slope(face) + 0.02, e = out + 0.18, y = eave - 0.03; m.flat(f, [[a, face - 0.1, foot], [step + 0.1, face - 0.1, foot], [step + 0.1, e, y], [a, e, y]], [0, 0.3, 1], { ...COVER, stain: undefined, whole: true }); if (m.level > 0) { m.flat(f, [[step + 0.1, face - 0.1, foot], [step + 0.1, e, y], [step + 0.1, e, y - 0.1], [step + 0.1, face - 0.1, foot - 0.4]], [1, 0, 0], UPVC); box(a, step + 0.1, e, e + 0.1, y - 0.08, y + 0.02, UPVC, { back: true }); box(a, step + 0.1, out, out + 0.02, eave - 0.2, eave - 0.05, BOARD); }
  // the glazed room before its west half (P22, P1431): glass on two sides and overhead between white bars
  { const [p, q, o, y0, y1] = [-8.3, -6.0, 1.1, 7.0, 7.78], g = f.across(p, 0, -1), e = f.across(q, 0, 1), pale = of('render', 0xa9b4b4), glass = gloss(0x3c4a4a); m.wall(f, { u0: p, u1: q, o, y0: FOOT, top: [[p, y0], [q, y0]], look: UPVC, holes: [pane(p + 0.1, q - 0.1, 5.3, 6.85, [0.5])] });
    m.wall(g, { u0: out, u1: o, y0: FOOT, top: [[out, y1 - 0.3], [o, y0]], look: UPVC, holes: [pane(out + 0.12, o - 0.1, 5.3, 6.8)] }); m.wall(e, { u0: -o, u1: -out, y0: FOOT, top: [[-o, y0], [-out, y1 - 0.3]], look: UPVC, holes: [pane(-o + 0.1, -out - 0.12, 5.3, 6.8)] });
    m.flat(f, [[p - 0.06, face + 0.9, y1 + 0.3], [q + 0.06, face + 0.9, y1 + 0.3], [q + 0.06, o + 0.1, y0 + 0.04], [p - 0.06, o + 0.1, y0 + 0.04]], [0, 0.3, 1], glass); m.flat(f, [[p - 0.06, o + 0.1, y0 - 0.06], [q + 0.06, o + 0.1, y0 - 0.06], [q + 0.06, o + 0.1, y0 + 0.04], [p - 0.06, o + 0.1, y0 + 0.04]], [0, 1, 0], pale);
    if (fine) for (let i = 0; i < 5; i++) { const u = p + ((q - p) * i) / 4; m.mesh.bar(f.at(u, face + 0.9, y1 + 0.32), f.at(u, o + 0.1, y0 + 0.06), 0.045, UPVC, 4); } }
  // the row of lights, in pairs
  const pairs = [-8.1, -6.72, -5.46, -3.98, -2.7].map((u) => [u, u + 1.38]), sill = 8.8, top = 9.75, holes = pairs.map(([u, v]) => pane(u, v - 0.18, sill, top, [0.5], { deep: 0.05 })).filter((h) => h.u1 < b - 0.05);
  m.wall(f, { u0: a, u1: b - 0.05, o: face, y0: 8.4, top: [[a, 9.87], [b - 0.05, 9.87]], look: UPVC, holes }); for (const [u, s] of [[a, -1], [b - 0.05, 1]]) m.flat(f, [[u, face, 8.4], [u, face, 9.87], [u, MID + 0.45, 9.87]], [s, 0, 0], UPVC);
  { const e = face + 0.17, y = 9.88, up = TOP + 0.09, LID = of('slate', 0x4d5258); m.flat(f, [[a - 0.05, MID + 0.05, up], [b + 0.03, MID + 0.05, up], [b + 0.03, e, y + 0.05], [a - 0.05, e, y + 0.05]], [0, 0.2, 1], { ...LID, whole: true }); m.box(f, a - 0.05, b + 0.03, e - 0.03, e, y - 0.08, y + 0.04, UPVC, { under: true }); for (const [u, s] of [[a - 0.05, -1], [b + 0.03, 1]]) m.flat(f, [[u, MID + 0.05, up - 0.15], [u, MID + 0.05, up + 0.01], [u, e, y + 0.06], [u, e, y - 0.08]], [s, 0, 0], UPVC); } // its slated lid falls from the ridge (P1431, P22) if (fine) { box(a, b - 0.05, face, face + 0.05, sill - 0.05, sill, UPVC); box(a, b - 0.05, face, face + 0.03, sill - 0.17, sill - 0.05, LEAD); }
  // two flat-roofed parts behind
  for (const [p, q, d, h] of [[-7.6, -5.46, -11.62, 6.6], [-5.46, -1.82, -11.65, 7.6]]) { m.wall(rear, { u0: -q, u1: -p, o: -d, y0: FOOT, top: [[-q, h], [-p, h]], look: WHITE, holes: [pane(-q + 0.5, -q + 1.5, 5.6, 6.4)] }); for (const [u, s] of [[p, -1], [q, 1]]) m.flat(f, [[u, BACK, FOOT], [u, d, FOOT], [u, d, h], [u, BACK, h]], [s, 0, 0], WHITE); m.flat(f, [[p - 0.06, BACK + 0.1, h + 0.05], [q + 0.06, BACK + 0.1, h + 0.05], [q + 0.06, d - 0.08, h + 0.02], [p - 0.06, d - 0.08, h + 0.02]], [0, 0, 1], FELT); }
}

const by = (build) => (mesh, level, b, Maker) => build(new Maker(mesh, level));
export const PENNLYON = { 992434018: by(pennlyon), 233003466: by(nextDoor) };
