// Bryher: houses made with the kit (docs/building-kit.md) from photographs, one each. Sizes come from those photographs, laid on the walls' lines in OpenStreetMap;
// roofs and ground from the laser survey of 2018. What no photograph shows is judged, and said to be. Heights are above mean sea level.
import gardens from './gardens.gen.js';
import { clippedHedge, plant } from '../garden.js';
import { PAINTS, block, chance, glazing, gutter, ridge } from '../kit.js';
import { house } from '../kit-house.js';
import { LAYER } from '../textures.js';
import { Frame, LOOK, lin } from '../parts.js';

const by = (build) => (mesh, level, b, Maker) => build(new Maker(mesh, level)), paint = (hex, layer = LAYER.render) => ({ layer, color: lin(hex) }), gloss = (hex) => ({ ...PAINTS.white, color: lin(hex) }), mix = (a, b, t) => a.map((v, i) => Math.round(v + (b[i] - v) * t));

// Chafford (P1457 from its lawn, P1456 from the water): a white house of rough painted stone under slates and red ridge tiles; against its south end a garden room, blue framed, glass on two sides
// over a low stone wall, whose roof runs on down over a side door; a brick porch glazed on its south side. The west and north sides, and the porch's front close to, are judged.
// s runs north along the house from the garden room's south-west corner, e to the east, so that s and e are a Frame's u and o.
const S = new Frame(-1914.3, -5205.3, 0.1935, -0.9811);
const WHITE = paint(0xe9e7e0, LAYER.limewash), SLATE = paint(0x66646a, LAYER.slate), CLAY = paint(0xa9583c, LAYER.concrete), RUBBLE = paint(0x9c8d76, LAYER.dry), SMOOTH = paint(0xe9e7e0), BRICK = paint(0xc08a70, LAYER.coursed), STACK = paint(0xa8674c, LAYER.coursed);
const SKY = gloss(0x86a6c6), SLATY = gloss(0x7089a0), PIPE = gloss(0xe3e4e2), FLAGS = paint(0x9c9288, LAYER.concrete), STONE = paint(0x9b9083, LAYER.concrete), GRANITE = [0xa39c90, 0x968d7e, 0xaba294, 0x8d8474].map((c) => paint(c, LAYER.concrete)), BROWN = [0x8f7d62, 0x9c8a6d, 0x83735c].map((c) => paint(c, LAYER.concrete));
function chafford(m) {
  const fine = m.level > 1, A = 4.3, B = 15.0, F = 0.69, apex = 19.65, base = 13.15, pair = { split: [0.5], grid: [2, 3] }, y = (h) => h - base;
  const win = (s, a, b, w, more) => ({ u: s - A, y: y(a), w, h: b - a, style: pair, make: 'casement', paint: SLATY, deep: 0.15, ajar: false, ...more });
  const [x, , z] = S.at((A + B) / 2, 4.22, 0), west = (s) => B - s;
  house(m, { at: [x, z], along: S.t, l: B - A, w: 7.06, base, foot: 12.4, eave: y(17.45), ridge: y(apex), wall: SMOOTH, ends: WHITE, cover: SLATE, verge: SLATY, eaves: 0.22, tiles: CLAY, spout: PIPE, pipes: [], deep: 0.15,
    front: [win(6.52, 16.25, 17.15, 1.15), win(9.68, 16.25, 17.15, 0.86, { style: { split: [0.5], grid: [1, 3] } }), win(12.83, 16.25, 17.15, 1.15), win(6.48, 13.95, 15.12, 1.4), win(12.85, 13.85, 15.0, 1.4, { style: { split: [0.333, 0.667], grid: [2, 3] } })],
    left: [{ ...win(0, 16.48, 17.54, 1.2), u: 6.08 - F }, { u: 5.95 - F, y: y(13.74), w: 0.78, h: 1.72, door: 'half', paint: gloss(0x3a4656), sill: false }],
    back: [{ ...win(0, 16.3, 17.1, 0.9), u: west(6.4) }, { ...win(0, 16.3, 17.1, 0.9), u: west(12.6) }, { ...win(0, 14.3, 15.3, 1.1), u: west(11.2) }], right: [],
    chimneys: [{ u: 6.0 - A, w: 0.68, l: 0.62, up: 0.62, pots: 1, pot: 'roll', clay: gloss(0xa04a34), look: STACK }] });
  const G = S.across(A, 0, -1), P = 7.62; m.pipe(G, P, 0, 12.95, 17.3, PIPE); // the pipe at the corner, on the gable
  if (fine) { m.box(S, 5.12, 5.28, 7.75, 7.77, 14.74, 14.86, paint(0x55524c), { under: true }); }

  // the garden room: its roof hipped to the south, and falling further on its east side past the glass, over the side door
  const gs = 0.57, ge = 5.31, gw = 0.04, top = 17.75, mid = 3.09, fe = 0.61, fw = 0.47, over = 0.25, eaves = top - fe * (ge - mid), wall = 16.02, n = S.across(gs, 0, -1);
  m.roof(S, { u0: gs - over, u1: A, mid, ridge: top, front: [ge, eaves], back: [gw, top - fw * (mid - gw)], cover: SLATE, eaves: over, gutter: false, tiles: null, hip: { left: 2.3 } }); if (fine) ridge(m, S, gs - over + 2.3, A, mid, top + 0.12, 0.54, CLAY);
  const fy = eaves - fe * over, wy = top - fw * (mid - gw + over), end = 7.08, low = 7.42, stop = 3.05;
  m.roof(S, { u0: stop, u1: A, mid: ge - 0.1, ridge: eaves + fe * 0.1, front: [end, top - fe * (end - mid)], cover: SLATE, eaves: low - end, spout: PIPE, tiles: null });
  if (fine) {
    gutter(m, S, gs - over, stop, ge + over, fy + 0.02, PIPE, 1); gutter(m, n, gw - over, ge + over, over, (fy + wy) / 2 + 0.03, PIPE, 1);
    m.box(S, gs - 0.02, 3.5, ge - 0.12, ge + 0.05, wall, eaves - 0.02, SKY, { under: true }); m.box(n, gw, ge + 0.05, -0.12, 0.05, wall, eaves - 0.02, SKY, { under: true }); // the board under the eaves
    const line = (e) => top + 0.05 - fe * (e - mid), slope = ([s, e, h]) => [s, e, line(e) + h]; block(m, S, stop - 0.035, stop, ge + 0.1, low, -0.24, -0.02, SKY, { back: true, way: slope });
    block(m, S, stop, A, end - 0.01, end + 0.03, line(end) - 0.24, line(end) - 0.09, SKY, { back: true });
    const [a, b] = [S.at(A - 0.12, low + 0.06, 14.98), S.at(A - 0.06, P, 14.6)]; m.mesh.bar(a, b, 0.03, PIPE, 7); // the lower gutter's pipe, into the one at the corner
  }
  // its walls: a white pier at the west end, glass from there to the corner post and up the east side, a low wall of rubble below
  const sill = 14.45, pier = 0.42, K = 0.13;
  m.wall(n, { u0: gw, u1: ge, y0: 13.1, top: [[gw, sill - 0.12], [ge, sill - 0.12]], look: RUBBLE }); m.wall(S, { u0: gs, u1: 3.5, o: ge, y0: 12.9, top: [[gs, sill - 0.12], [3.5, sill - 0.12]], look: RUBBLE });
  m.box(n, gw - 0.02, pier, -0.3, 0.03, 13.1, eaves - 0.03, WHITE); m.wall(S.back(0, 0), { u0: -A, u1: -gs, o: -gw, y0: 13.2, top: [[-A, wy], [-gs, wy]], look: WHITE }); m.wall(S.across(A, 0, 1), { u0: -F, u1: -gw, y0: 13.2, top: [[-F, wy + 0.3], [-gw, wy]], look: WHITE });
  m.lightWall(n, 0, { u0: pier, u1: ge - K, y0: sill, y1: wall, rail: 15.68, at: [1.03, 1.74, 2.44, 3.14, 3.84, 4.54], look: SKY, vents: SLATY, ajar: [0, 1, 2, 3, 4, 5, 6], seed: 41 });
  m.lightWall(S, ge, { u0: gs + K, u1: 3.4, y0: sill, y1: wall, rail: 15.68, at: [1.33, 2.03, 2.77], look: SKY, vents: SLATY, ajar: [0, 1], seed: 43 });
  m.box(S, gs - 0.03, gs + K, ge - K, ge + 0.03, sill - 0.13, wall, SKY);

  // beside it, under the lower roof: a doorway with glass over it, a narrow light, boards along the side; the leaf stands open against the glass
  const d = S.across(3.5, 0, -1), under = (e) => top - fe * (e - mid) - 0.03, foot = 13.72; m.box(d, 5.31, 5.52, -0.1, 0.03, 13.3, under(5.52), SKY); m.box(d, 6.4, 6.47, -0.08, 0.03, foot, 15.3, SKY); m.box(d, 6.85, end, -0.1, 0.03, 13.0, under(end), SKY);
  glazing(m, d, 0, { u0: 5.52, u1: 6.47, y0: 15.3, top: [[5.52, under(5.52)], [6.47, under(6.47)]], look: PAINTS.white, w: 0.05, seed: 44 }); glazing(m, d, 0, { u0: 6.47, u1: 6.85, y0: 14.3, top: [[6.47, under(6.47)], [6.85, under(6.85)]], rails: [15.03], look: SKY, w: 0.06, seed: 45 });
  m.box(d, 6.47, 6.85, -0.06, 0, 13.1, 14.3, paint(0x86a6c6, LAYER.boards)); m.flat(S, [[3.5, end, 12.9], [A, end, 12.9], [A, end, under(end)], [3.5, end, under(end)]], [0, 1, 0], paint(0x86a6c6, LAYER.boards));
  m.flat(S, [[3.4, ge - 0.02, foot], [A, ge - 0.02, foot], [A, ge - 0.02, 16.2], [3.4, ge - 0.02, 16.2]], [0, 1, 0], WHITE); m.flat(S, [[3.38, 5.4, foot], [A, 5.4, foot], [A, end, foot], [3.38, end, foot]], [0, 0, 1], STONE); // within
  if (fine) {
    const leaf = new Frame(...[0, 2].map((i) => S.at(3.46, 5.56, 0)[i]), -S.t[0], -S.t[1]).back(0.74, 0); // it looks east, its hinges to the north
    glazing(m, leaf, 0.02, { u0: 0, u1: 0.74, y0: 14.62, top: [[0, 15.27], [0.74, 15.27]], at: [0.37], rails: [14.92], look: PAINTS.white, w: 0.06, seed: 46 }); block(m, leaf, 0, 0.74, -0.015, 0.03, foot + 0.02, 14.62, PAINTS.white, { back: true }); m.flat(leaf, [[0, -0.02, 14.6], [0.74, -0.02, 14.6], [0.74, -0.02, 15.27], [0, -0.02, 15.27]], [0, -1, 0], PAINTS.white);
  }

  // the porch: brick, its south side all glass over a low wall, a white door between two narrow lights
  const p0 = 8.2, p1 = 11.3, wide = 7.75, deep = 1.5, floor = 13.05, head = 14.9, rise = 0.9, o = wide + deep, c = (p0 + p1) / 2;
  if (m.level > 0) {
    const south = S.across(p0, 0, -1), north = S.across(p1, 0, 1);
    m.wall(S, { u0: p0, u1: p1, o, y0: 12.3, top: [[p0, head], [c, head + rise], [p1, head]], look: BRICK, holes: [{ u0: c - 0.95, u1: c - 0.5, y0: floor + 0.5, y1: head - 0.02, style: 'one', deep: 0.07, paint: PAINTS.white, ajar: false }, { u0: c - 0.46, u1: c + 0.46, y0: floor, y1: head, style: 'door', leaf: 'half', paint: PAINTS.white, sill: false, deep: 0.07 }, { u0: c + 0.5, u1: c + 0.95, y0: floor + 0.5, y1: head - 0.02, style: 'one', deep: 0.07, paint: PAINTS.white, ajar: false }] });
    m.wall(south, { u0: wide, u1: o, y0: 12.3, top: [[wide, 13.74], [o, 13.74]], look: BRICK }); glazing(m, south, -0.03, { u0: wide, u1: o, y0: 13.76, top: [[wide, head], [o, head]], at: [wide + 0.5, wide + 1.0], look: SKY, w: 0.07, seed: 47 });
    m.wall(north, { u0: -o, u1: -wide, y0: 12.3, top: [[-o, head], [-wide, head]], look: BRICK, holes: [{ u0: -o + 0.35, u1: -wide - 0.35, y0: 13.76, y1: 14.75, style: 'pair', deep: 0.07, paint: PAINTS.white, ajar: false }] });
    m.porch(S, wide, { kind: 'roof', u0: p0, u1: p1, y0: floor, high: head - floor, rise, deep, over: 0.3, cover: SLATE, look: PAINTS.white, tiles: CLAY });
  }

  // a lower part on the north end, white, glazed along its east side
  const N = S.across(B, 0, 1), nl = 2.5, l0 = 1.5, l1 = 6.95, a0 = 16.2, a1 = 15.35, half = a0 - (a0 - a1) * 0.5;
  m.wall(N, { u0: -l1, u1: -l0, o: nl, y0: 12.6, top: [[-l1, a1], [-l0, a1]], look: WHITE, holes: [{ u0: -4.8, u1: -3.7, y0: 14.1, y1: 15.1, style: 'pair', paint: PAINTS.white, ajar: false }] }); m.roof(N, { u0: -l1 - 0.08, u1: -l0 + 0.08, mid: 0, ridge: a0, front: [nl, a1], cover: SLATE, eaves: 0.16, spout: PIPE, tiles: null });
  m.wall(S, { u0: B, u1: B + nl, o: l1, y0: 12.6, top: [[B, a0], [B + nl, a1]], look: WHITE, holes: [{ u0: B + 0.3, u1: B + 2.2, y0: 14.0, y1: 15.15, style: 3, make: 'casement', paint: PAINTS.white, ajar: false }] });
  m.wall(S.back(0, 0), { u0: -B - nl, u1: -B, o: -l0, y0: 12.9, top: [[-B - nl, a1], [-B, a0]], look: WHITE, holes: [{ u0: -B - 1.6, u1: -B - 0.75, y0: 13.35, y1: half - 0.42, style: 'door', leaf: 'stable', paint: SLATY, sill: false }] });

  // the terrace of flags before the garden room, a low wall of boulders at its edge, and the things kept there
  if (m.level === 0) return;
  const y0 = 13.72, edge = [[gs, -0.6], [gs, 6.35], [-0.3, 6.75], [-1.35, 7.3], [-1.95, 6.95], [-2.0, 6.2], [-2.75, 5.0], [-3.1, 3.6], [-3.1, -0.6]]; m.flat(S, edge.map(([s, e]) => [s, e, y0]), [0, 0, 1], FLAGS); m.flat(S, [[gs, 5.31, y0 + 0.004], [3.5, 5.31, y0 + 0.004], [3.5, 7.0, y0 + 0.004], [gs, 6.35, y0 + 0.004]], [0, 0, 1], FLAGS);
  for (let i = 0; i < edge.length; i++) { const [a, b] = edge[i], [k, q] = edge[(i + 1) % edge.length], du = k - a, dv = q - b; m.flat(S, [[a, b, y0 - 0.7], [k, q, y0 - 0.7], [k, q, y0], [a, b, y0]], [dv, -du, 0], STONE); }
  if (fine) { // stones: along the terrace's edge, a second course over the first; then the great boulder below it with small ones on either side. [s, e, foot, long, wide, high]
  const run = [[-2.05, 6.6], [-2.12, 6.1], [-2.42, 5.6], [-2.72, 5.1], [-2.92, 4.55], [-3.08, 3.95], [-3.18, 3.35], [-3.2, 2.75], [-3.22, 2.15], [-3.2, 1.55]], low1 = [[0.3, 6.9, 13.28, 0.46, 0.36, 0.3], [-0.12, 7.12, 13.26, 0.4, 0.32, 0.26], [-0.42, 6.86, 13.4, 0.34, 0.28, 0.2], [0.42, 9.62, 12.78, 0.42, 0.32, 0.3], [0.35, 10.05, 12.76, 0.46, 0.34, 0.28], [0.45, 10.5, 12.72, 0.5, 0.36, 0.3], [0.3, 10.95, 12.7, 0.5, 0.36, 0.26]];
  run.forEach(([s, e], i) => { const q = 0.5 + 0.5 * Math.sin(i * 7.3); rock(m, s, e, 13.5, [0.72 + 0.12 * q, 0.5, 0.36 + 0.07 * q], 1.0 + 0.2 * q, i, BROWN[(i + 1) % 3]); if (i < 9 && fine) rock(m, (s + run[i + 1][0]) / 2 + 0.04, (e + run[i + 1][1]) / 2, 13.83, [0.62 + 0.16 * (1 - q), 0.4, 0.15 + 0.07 * (1 - q)], 1.0 - 0.3 * q, i + 20, BROWN[i % 3]); });
  rock(m, 0.28, 8.35, 12.92, [1.8, 0.9, 0.62], 0.12, 51, GRANITE[0]); low1.forEach(([s, e, g, l, w, h], i) => rock(m, s, e, g, [l, w, h], i * 1.3, 70 + i, BROWN[i % 3])); }
  if (fine) { // something square kept under a green sheet
    const q = new Frame(...[0, 2].map((i) => S.at(1.35, 9.85, 0)[i]), S.n[0] + 0.12 * S.t[0], S.n[1] + 0.12 * S.t[1]), C = paint(0x5f6f55), k = [[0.74, 0.42, 12.7], [0.68, 0.38, 13.1], [0.6, 0.33, 13.62], [0.52, 0.26, 13.72]], R = ([a, b, h]) => [[-a, -b, h], [0, -b * 1.06, h], [a, -b, h], [a * 1.04, 0, h], [a, b, h], [0, b * 0.95, h], [-a, b, h], [-a * 0.97, 0, h]];
    for (let j = 1; j < k.length; j++) { const [u, v] = [R(k[j - 1]), R(k[j])]; for (let i = 0; i < 8; i++) { const t = (i + 1) % 8; m.flat(q, [u[i], u[t], v[t], v[i]], [u[i][0] + u[t][0], (u[i][1] + u[t][1]) * 3, 0.1], C); } } m.flat(q, R(k[3]), [0, 0, 1], C);
  }
  // the clipped hedge towards the sea, on its line in the survey
  clippedHedge(m.mesh, [[-11, 12.3, 12.72], [-6, 11.8, 12.65], [-3, 11.4, 12.72], [0, 11.15, 12.6], [6, 11.2, 12.45], [10, 11.3, 12.3], [12.6, 11.8, 12.2]].map(([s, e, y]) => { const [x, , z] = S.at(s, e, 0); return [x, z, y]; }), { high: 1.95, wide: 1.15 }, m.level);
  if (gardens.chafford) plant(m.mesh, fine ? gardens.chafford : gardens.chafford.filter(([kind, , , , size]) => kind === 'fatsia' || (kind === 'cordyline' && size > 3.5)), m.level); // small flowers are not seen from far off
}

// A boulder at s, e whose foot is at `foot`: [long, wide, high], worn round, no two alike. skin: its colour, or one of the greys by its number.
function rock(m, s, e, foot, [l, w, h], turn, seed, skin = GRANITE[seed % 4]) {
  const [x, , z] = S.at(s, e, 0), big = l > 1, U = m.level > 1 ? (big ? 16 : 9) : 6, V = m.level > 1 ? (big ? 7 : 4) : 3, c = Math.cos(turn), k = Math.sin(turn), wob = (a, b) => 1 + 0.13 * Math.sin(a * 2 + seed * 1.7) + 0.09 * Math.sin(a * 3 + b * 4 + seed) + 0.05 * Math.sin(a * 5 + b * 7 + seed * 3);
  const P = (i, j) => { const a = ((i % U) / U) * 6.2832, b = (j / V) * 1.5, r = Math.cos(b) ** 0.7 * wob(a, b), u = Math.cos(a) * r * l / 2, v = Math.sin(a) * r * w / 2; return [x + c * u - k * v, foot + h * Math.sin(b) * (0.9 + 0.1 * wob(a * 1.3, b)) - (j ? 0 : 0.15), z + k * u + c * v]; };
  for (let j = 0; j < V; j++) for (let i = 0; i < U; i++) m.mesh.poly([P(i + 1, j), P(i, j), P(i, j + 1), P(i + 1, j + 1)], skin); m.mesh.poly(Array.from({ length: U }, (_, i) => P(i, V)), skin);
}
// One of the boulders a wall is laid of: rounded underneath as well as above, its middle at u, o, y in a frame. [long, wide, high]
function cobble(m, f, u, o, y, [l, w, h], turn, seed, skin) {
  const [x, , z] = f.at(u, o, 0), U = m.level > 2 ? 10 : 7, V = m.level > 2 ? 6 : 4, c = Math.cos(turn), k = Math.sin(turn), P = (i, j) => { const a = ((i % U) / U) * 6.2832, b = -1.25 + (j / V) * 2.65, q = 1 + 0.1 * Math.sin(a * 2 + seed * 1.7) + 0.08 * Math.sin(a * 3 + b * 3 + seed), r = Math.cos(b) ** 0.55 * q, p = Math.cos(a) * r * l / 2, v = Math.sin(a) * r * w / 2; return [x + c * p - k * v, y + (h / 2) * Math.sin(b) * q, z + k * p + c * v]; };
  for (let j = 0; j < V; j++) for (let i = 0; i < U; i++) { const q = [P(i + 1, j), P(i, j), P(i, j + 1), P(i + 1, j + 1)]; m.mesh.poly(q, skin); } m.mesh.poly(Array.from({ length: U }, (_, i) => P(i, V)), skin);
}

// Glenhope, the long house by the lane above Church Quay (P1459 from up the lane, P1458 from below it, P1460 close to: one front, three cameras tied to it together and to
// the ridge and ends in the survey). Two houses in one, the upper a hand higher, rough granite under slates with red ridge tiles, three squat stacks of bare cement and a stone porch.
// What stands behind is from the survey alone.
const COTTAGE = { layer: LAYER.rubble, color: lin(0x99938a) }, SLAB = { layer: LAYER.squared, color: lin(0x97928a) }, ROOF = { layer: LAYER.slate, color: lin(0x67656a) }, REDTILE = { layer: LAYER.concrete, color: lin(0x8a4a3c) }, DIM = { ...PAINTS.black, color: lin(0x34343a) }, ZINC = { layer: LAYER.render, color: lin(0x9ea3a4) }, SILL = { layer: LAYER.slate, color: lin(0x6b6d70) }, POT = { layer: LAYER.concrete, color: lin(0xb4583c) }, IVY = [0x3a4a26, 0x4c5c30, 0x5d6a3a, 0x2f3d20].map((c) => paint(c)), SOIL = paint(0x50562f, LAYER.concrete), DARK = paint(0x453e34, LAYER.concrete), WALL = paint(0x8f857b, LAYER.dry), STONES = [0x9a8f86, 0x8b7f76, 0xa79c90, 0x857a74, 0x96877c].map((c) => paint(c, LAYER.concrete));
function glenhope(m) {
  const f = new Frame(-2446.4, -4744.9, 13.1, -8.0), base = 5.25, wall = -0.11, w = 4.3, mid = wall - w / 2, ridge1 = 11.08, ridge2 = 11.36, step = 9.32;
  const stand = (u, l) => { const [x, , z] = f.at(u + l / 2, mid, 0); return { at: [x, z], along: f.t, l, w }; }, stain = (top, c, d) => (p) => mix(c, d, Math.min(1, Math.max(0, 1 - (top - p[1]) / 0.55)) * (0.35 + 0.65 * chance(p[0] * 7.1 + p[2] * 3.3 + p[1])));
  const stack = (u, o, l, top, ridge, clay) => ({ u, o: o - mid, w: 0.58, l, up: top - ridge, pots: 1, pot: 'tall', clay, drip: false, plain: true, cope: { layer: LAYER.concrete, color: lin(0x85806b) }, look: { layer: LAYER.concrete, color: stain(top, lin(0x7f7d78), lin(0x87805f)) } });
  const sash = (u0, u1, y0, y1, U, more) => ({ u: (u0 + u1) / 2 - U, y: y0 - base, w: u1 - u0, h: y1 - y0, style: 'tall', make: 'sash', bars: [2, 2], paint: PAINTS.white, deep: 0.09, ajar: false, sill: false, ...more });
  const all = { base, foot: 4.5, wall: COTTAGE, cover: ROOF, verge: null, eaves: 0.12, tiles: REDTILE, spout: ZINC, pipes: [], deep: 0.1 }, u1 = 0.42, u2 = step;
  house(m, { ...stand(u1, step - u1), ...all, eave: 9.72 - base, ridge: ridge1 - base, joined: ['right'],
    front: [sash(2.29, 3.2, 8.4, 9.54, u1), sash(6.41, 7.31, 8.38, 9.56, u1), sash(6.3, 7.14, 5.95, 7.06, u1)], back: [], chimneys: [stack(0.72 - u1, -2.6, 0.73, 12.01, ridge1, POT)] });
  house(m, { ...stand(step, 15.82 - step), ...all, eave: 10.02 - base, ridge: ridge2 - base, foot: 5.0,
    front: [sash(9.83, 10.67, 6.85, 7.7, u2, { style: { split: [], grid: [2, 2] }, make: 'casement' }), sash(12.95, 13.97, 8.74, 9.86, u2), sash(12.95, 13.97, 6.7, 8.05, u2)],
    chimneys: [stack(9.6 - u2, -2.5, 0.7, 11.94, ridge2, POT), stack(15.52 - u2, -2.3, 0.8, 11.95, ridge2, POT)] });
  // what goes across the front: slabs of slate for sills, long stones over the lower windows, white boards under the gutters, the pipe at the corner
  for (const [a, b, y] of [[2.29, 3.2, 8.4], [6.41, 7.31, 8.38], [6.3, 7.14, 5.95], [9.83, 10.67, 6.85], [12.95, 13.97, 8.74], [12.95, 13.97, 6.7]]) if (m.level > 1) m.box(f, a - 0.07, b + 0.07, wall - 0.1, wall + 0.09, y - 0.05, y, SILL, { under: true });
  for (const [a, b, y, h] of [[9.6, 10.95, 7.7, 0.3], [12.7, 14.2, 8.05, 0.3], [6.1, 7.35, 7.06, 0.26]]) if (m.level > 1) m.box(f, a, b, wall - 0.05, wall + 0.018, y, y + h, SLAB, { under: true });
  for (const [a, b, y] of [[0.42, step, 9.62], [step, 15.8, 9.92]]) { m.box(f, a, b, wall, wall + 0.03, y - 0.09, y, PAINTS.white, { under: true }); m.box(f, a, b, wall, wall + 0.1, y, y + 0.05, ZINC, { under: true }); }
  m.pipe(f, 1.02, wall, 4.8, 9.5, PAINTS.white); m.flat(f, [[15.82, mid - w / 2, 10.02], [15.86, mid, ridge2 + 0.05], [15.86, mid, ridge2 - 0.14], [15.82, mid - w / 2, 9.84]], [1, 0, 0], DIM); m.flat(f, [[15.86, mid, ridge2 + 0.05], [15.86, wall + 0.13, 9.96], [15.86, wall + 0.13, 9.78], [15.86, mid, ridge2 - 0.14]], [1, 0, 0], DIM);
  m.flat(f, [[step - 0.08, mid, ridge2 + 0.05], [step - 0.08, wall + 0.13, 9.96], [step - 0.08, wall + 0.13, 9.6], [step - 0.08, mid, ridge1]], [-1, 0, 0], DIM); // the edge of the upper roof over the lower one
  // the porch
  if (m.level > 0) {
    m.porch(f, wall, { u0: 3.68, u1: 5.52, y0: base, deep: 1.5, high: 1.95, rise: 0.98, over: 0.13, wall: COTTAGE, cover: { ...ROOF, color: lin(0x55565d) }, look: DIM, trim: DIM, blind: true, leaf: 'half', doorLook: PAINTS.white, wide: 0.85, frame: PAINTS.white, tiles: { ...LOOK.lead, color: lin(0x3c3d42) } });
    if (m.level > 1) { m.box(f, 4.02, 5.15, 1.36, 1.43, 7.3, 7.44, SLAB, { under: true }); m.box(f, 4.35, 4.92, 1.385, 1.42, 7.48, 7.66, DIM, { under: true, back: true }); }
  }
  // behind: a long low roof falling from the back wall, and one that comes further out behind the upper end
  const lean = (u0, u1, o1, y0, y1, foot) => { const o0 = mid - w / 2; m.flat(f, [[u0, o0, y0], [u1, o0, y0], [u1, o1 - 0.15, y1], [u0, o1 - 0.15, y1]], [0, -0.1, 1], ROOF); m.box(f, u0 + 0.05, u1 - 0.05, o1, o1 + 0.2, foot, y1 - 0.02, COTTAGE, { back: true }); for (const [u, s] of [[u0 + 0.05, -1], [u1 - 0.05, 1]]) m.flat(f, [[u, o0, foot], [u, o1, foot], [u, o1, y1 - 0.02], [u, o0, y0 - 0.02]], [s, 0, 0], COTTAGE); m.flat(f, [[u0, o1 - 0.15, y1], [u1, o1 - 0.15, y1], [u1, o1 - 0.15, y1 - 0.1], [u0, o1 - 0.15, y1 - 0.1]], [0, -1, 0], DIM); };
  lean(0.55, 5.7, -7.6, 8.75, 8.05, 4.6); lean(8.75, 14.7, -9.5, 9.2, 8.2, 5.2); lean(5.7, 8.75, -6.1, 8.7, 8.3, 5.0);

  // ivy at both ends of the front, thinning as it climbs
  if (m.level === 0) return; const fine = m.level > 1;
  const ivy = (u, y, w, h, n, seed) => { for (let i = 0; i < (fine ? n : n / 9); i++) { const q = (k) => chance(seed + i * 1.37 + k * 31.7), t = q(1) ** 1.35, a = u + (q(2) - 0.5) * w * (1.1 - 0.55 * t) + 0.12 * Math.sin(t * 9 + seed), b = y + h * t, r = (fine ? 0.045 : 0.15) * (0.7 + 0.7 * q(3)), g = q(4) * 6.28, d = wall + 0.025 + 0.05 * q(5), P = (k, e) => [a + Math.cos(g + k) * r * e, d + 0.02 * (k % 2), b + Math.sin(g + k) * r * e]; m.mesh.blade([P(0, 1.2), P(1.6, 0.8), P(3.14, 0.7), P(4.7, 0.8)].map(([p, o, z]) => f.at(p, o, z)), [f.n[0] * 0.9, 0.4, f.n[1] * 0.9], IVY[i % 4], [1, 0.8, 0.6, 0.8].map((v) => v * (0.75 + 0.4 * q(6)))); } };
  if (m.level >= 1) for (const at of [[0.78, 4.9, 0.75, 4.5, 900, 3], [1.5, 7.2, 0.7, 2.0, 170, 11], [14.95, 6.4, 1.3, 3.0, 620, 19], [12.55, 6.3, 0.35, 1.6, 90, 27]]) ivy(...at);
  // the lane's wall: beach boulders laid on one another against a bank of earth, great rounded ones along the top, down to the gate in front of the porch, where a granite post stands. [u, o, ground]
  const line = [[5.1, 3.75, 5.1], [7, 3.8, 5.3], [9, 3.7, 5.5], [11, 3.45, 5.85], [12.5, 3.25, 6.1], [13.7, 3.0, 6.3], [14.5, 2.45, 6.45], [15.15, 1.85, 6.6], [15.75, 1.2, 6.75], [16.2, 0.45, 6.85]], P = (d) => { for (let k = 1; k < line.length; k++) { const [a, b] = [line[k - 1], line[k]], l = Math.hypot(b[0] - a[0], b[1] - a[1]); if (d <= l || k === line.length - 1) { const t = Math.min(1, d / l); return [...a.map((v, i) => v + (b[i] - v) * t), Math.atan2(f.t[1] * (b[0] - a[0]) + f.n[1] * (b[1] - a[1]), f.t[0] * (b[0] - a[0]) + f.n[0] * (b[1] - a[1])), [-(b[1] - a[1]) / l, (b[0] - a[0]) / l]]; } d -= l; } };
  const long = line.slice(1).reduce((t, b, i) => t + Math.hypot(b[0] - line[i][0], b[1] - line[i][1]), 0), high = 1.02;
  for (let k = 1; k < line.length; k++) { // the bank: up steeply behind the stones, then down into the garden
    const A = line[k - 1], B = line[k], n = P(line.slice(1, k + 1).reduce((t, b, i) => t + Math.hypot(b[0] - line[i][0], b[1] - line[i][1]), 0) - 0.01)[4], at = ([u, o, y], d, h) => [u - n[0] * d, o - n[1] * d, y + h];
    for (const [d, h, e, g, up, look = SOIL] of [[0.06, -0.2, 0.24, high - 0.1, [n[0], n[1], 0.2], fine ? DARK : WALL], [0.24, high - 0.1, 0.62, high - 0.12, [0, 0, 1]], [0.62, high - 0.12, 1.25, 0.02, [-n[0], -n[1], 0.7]]]) m.flat(f, [at(A, d, h), at(B, d, h), at(B, e, g), at(A, e, g)], up, look);
  }
  if (fine) for (const [row, y, size, tall] of [[0, 0.02, 0.6, 0.4], [1, 0.32, 0.48, 0.34], [2, 0.59, 0.42, 0.3], [3, 0.88, 0.62, 0.42]]) for (let d = 0.1 + 0.17 * (row % 2), i = 0; d < long; i++) {
    const q = chance(i * 3.7 + row * 17), l = size * (0.7 + 0.65 * q), [u, o, g, turn, n] = P(d + l / 2), back = 0.1 + 0.05 * row; cobble(m, f, u - n[0] * back, o - n[1] * back, g + y + 0.1 * (chance(i * 9.1 + row) - 0.5), [l * 1.1, row === 3 ? 0.5 : 0.42, tall * (0.9 + 0.4 * chance(i + row * 5))], turn + 0.2 * (q - 0.5), i * 5 + row, STONES[(i * 2 + row) % 5]); d += l * (row === 3 ? 1.06 : 0.95);
  }
  if (m.level >= 1) m.box(f, 4.52, 4.76, 3.5, 3.74, 4.8, 6.7, STONES[0], { back: true });
  // the clipped hedge below the gate, grown up since the survey, on its line there
  clippedHedge(m.mesh, [[-1.7, 3.6, 5.1], [0.4, 3.55, 4.95], [1.9, 3.5, 4.65], [3.1, 3.45, 4.3]].map(([u, o, y]) => { const [x, , z] = f.at(u, o, 0); return [x, z, y]; }), { high: 2.35, wide: 1.3 }, m.level);
  if (gardens.glenhope) plant(m.mesh, gardens.glenhope, m.level);
}

export const BRYHER = { 232235671: by(chafford), 232374989: by(glenhope) };
