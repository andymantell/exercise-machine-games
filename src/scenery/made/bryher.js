// Bryher: houses made with the kit (docs/building-kit.md) from photographs, one each. Sizes come from those photographs, laid on the walls' lines in OpenStreetMap;
// roofs and ground from the laser survey of 2018. What no photograph shows is judged, and said to be. Heights are above mean sea level.
import gardens from './gardens.gen.js';
import { clippedHedge, plant } from '../garden.js';
import { PAINTS, block, chance, glazing, gutter, ridge } from '../kit.js';
import { house } from '../kit-house.js';
import { LAYER } from '../textures.js';
import { Frame, LOOK, lin } from '../parts.js';
import { built as by, gloss, mix, paint } from '../kit/basics.js';
import { roundBoulder as boulder } from '../kit/yardwalls.js';
import { forkedPalm, palmMops } from '../kit/planting.js';


// Chafford (P1457 from its lawn, P1456 and P1629 from the water, P355 from the garden below: four cameras tied to it together and to the survey's roof): a white house of rough painted stone under slates and red ridge tiles; against its south end a garden room, blue framed, glass on two sides
// over a low stone wall, whose roof runs on down over a side door; a brick porch glazed on its south side. The west side, and the porch's front close to, are judged; of the north side P355 shows one small window and a pipe, and P1629 the blue boards of the lower part there.
// s runs north along the house from the garden room's south-west corner, e to the east, so that s and e are a Frame's u and o.
const S = new Frame(-1914.3, -5205.3, 0.1935, -0.9811);
const WHITE = paint(0xe9e7e0, LAYER.limewash), SLATE = paint(0x66646a, LAYER.slate), CLAY = paint(0xa9583c, LAYER.concrete), RUBBLE = paint(0x9c8d76, LAYER.dry), SMOOTH = paint(0xe9e7e0), BRICK = paint(0xc08a70, LAYER.coursed), STACK = paint(0x94604c, LAYER.coursed);
const SKY = gloss(0x86a6c6), SLATY = gloss(0x7089a0), PIPE = gloss(0xe3e4e2), FLAGS = paint(0x9c9288, LAYER.concrete), STONE = paint(0x9b9083, LAYER.concrete), GRANITE = [0xa39c90, 0x968d7e, 0xaba294, 0x8d8474].map((c) => paint(c, LAYER.concrete)), BROWN = [0x8f7d62, 0x9c8a6d, 0x83735c].map((c) => paint(c, LAYER.concrete));
function chafford(m) {
  const fine = m.level > 1, A = 4.57, B = 14.97, F = 0.69, apex = 19.65, base = 13.15, pair = { split: [0.5], grid: [2, 3] }, y = (h) => h - base;
  const win = (s, a, b, w, more) => ({ u: s - A, y: y(a), w, h: b - a, style: pair, make: 'casement', paint: SLATY, deep: 0.15, ajar: false, ...more });
  const [x, , z] = S.at((A + B) / 2, 4.22, 0), west = (s) => B - s;
  house(m, { at: [x, z], along: S.t, l: B - A, w: 7.06, base, foot: 12.4, eave: y(17.45), ridge: y(apex), wall: SMOOTH, ends: WHITE, cover: SLATE, verge: SLATY, eaves: 0.22, tiles: CLAY, spout: PIPE, pipes: [], deep: 0.15,
    front: [win(6.52, 16.25, 17.15, 1.15), win(9.68, 16.25, 17.15, 0.86, { style: { split: [0.5], grid: [1, 3] } }), win(12.83, 16.25, 17.15, 1.15), win(6.48, 13.95, 15.12, 1.4), win(12.85, 13.85, 15.0, 1.4, { style: { split: [0.333, 0.667], grid: [2, 3] } })],
    left: [{ ...win(0, 16.48, 17.54, 1.2), u: 6.08 - F }, { u: 5.95 - F, y: y(13.74), w: 0.78, h: 1.72, door: 'half', paint: gloss(0x3a4656), sill: false }],
    back: [{ ...win(0, 16.3, 17.1, 0.9), u: west(6.4) }, { ...win(0, 16.3, 17.1, 0.9), u: west(12.6) }, { ...win(0, 14.3, 15.3, 1.1), u: west(11.2) }], right: [{ ...win(0, 16.55, 17.35, 0.55, { style: { split: [], grid: [1, 2] } }), u: F + 7.06 - 3.08 }],
    chimneys: [{ u: 8.1 - A, w: 0.64, l: 0.62, up: 0.76, pots: 1, pot: 'roll', clay: gloss(0x8f4a38), look: STACK, cope: paint(0x8a5f4e, LAYER.concrete) }] });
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
    m.wall(S, { u0: p0, u1: p1, o: o + 0.03, y0: 12.3, top: [[p0, head], [c, head + rise], [p1, head]], look: BRICK, holes: [{ u0: c - 0.95, u1: c - 0.5, y0: floor + 0.5, y1: head - 0.02, style: 'one', deep: 0.07, paint: PAINTS.white, ajar: false }, { u0: c - 0.46, u1: c + 0.46, y0: floor, y1: head, style: 'door', leaf: 'half', paint: PAINTS.white, sill: false, deep: 0.07 }, { u0: c + 0.5, u1: c + 0.95, y0: floor + 0.5, y1: head - 0.02, style: 'one', deep: 0.07, paint: PAINTS.white, ajar: false }] });
    m.wall(south, { u0: wide, u1: o, y0: 12.3, top: [[wide, 13.74], [o, 13.74]], look: BRICK }); glazing(m, south, -0.03, { u0: wide, u1: o, y0: 13.76, top: [[wide, head], [o, head]], at: [wide + 0.5, wide + 1.0], look: SKY, w: 0.07, seed: 47 });
    m.wall(north, { u0: -o, u1: -wide, y0: 12.3, top: [[-o, head], [-wide, head]], look: BRICK, holes: [{ u0: -o + 0.35, u1: -wide - 0.35, y0: 13.76, y1: 14.75, style: 'pair', deep: 0.07, paint: PAINTS.white, ajar: false }] });
    m.porch(S, wide, { kind: 'roof', u0: p0, u1: p1, y0: floor, high: head - floor, rise, deep, over: 0.3, cover: SLATE, look: SKY, tiles: CLAY });
  }

  // a lower part on the north end, its east side of blue boards with a small window
  const N = S.across(B, 0, 1), nl = 2.5, l0 = 1.5, l1 = 6.95, a0 = 16.2, a1 = 15.35, half = a0 - (a0 - a1) * 0.5;
  m.wall(N, { u0: -l1, u1: -l0, o: nl, y0: 12.6, top: [[-l1, a1], [-l0, a1]], look: WHITE, holes: [{ u0: -4.8, u1: -3.7, y0: 14.1, y1: 15.1, style: 'pair', paint: PAINTS.white, ajar: false }] }); m.roof(N, { u0: -l1 - 0.08, u1: -l0 + 0.08, mid: 0, ridge: a0, front: [nl, a1], cover: SLATE, eaves: 0.16, spout: PIPE, tiles: null });
  m.wall(S, { u0: B, u1: B + nl, o: l1, y0: 12.6, top: [[B, a0], [B + nl, a1]], look: paint(0x86a6c6, LAYER.boards), holes: [{ u0: B + 0.55, u1: B + 1.15, y0: 14.25, y1: 15.1, style: 'pair', paint: PAINTS.white, ajar: false }] }); if (fine) m.pipe(N, -6.3, 0, 15.9, 17.9, PIPE);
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
  // the clipped hedge down the east side, in two lengths with the porch and its door between: it ends before the porch, and starts again past it and runs on beyond the palms (P1629 and P1456 together, its line and top from the survey)
  for (const run of [[[-14.5, 12.2, 12.75], [-11, 12.2, 12.72], [-6, 11.85, 12.65], [-3, 11.45, 12.72], [0, 11.15, 12.65], [5, 11.25, 12.5], [9.3, 11.2, 12.45]], [[13.5, 11.6, 12.3], [15, 13.2, 12.1], [18, 14.3, 12.05], [21, 14.7, 12.05], [23.7, 14.9, 12.0]]]) clippedHedge(m.mesh, run.map(([s, e, y]) => { const [x, , z] = S.at(s, e, 0); return [x, z, y]; }), { high: 1.95, wide: 1.25 }, m.level);
  // two old cabbage palms north of the house, each a broad head of many crowns
  for (const [s, e, foot, top, r, n] of [[24.5, 6.9, 12.8, 17.9, 1.15, 8], [27, 10.3, 12.4, 18.8, 1.6, 12]]) {
    const heads = Array.from({ length: n }, (_, i) => { const t = i * 2.4, k = Math.sqrt((i + 0.3) / n); return [s + Math.cos(t) * r * k, e + Math.sin(t) * r * 0.85 * k, top - 0.7 - 1.5 * k * k, 1.15 + 0.3 * ((i * 0.61) % 1)]; }); forkedPalm(m, S, { at: [s, e], foot, fork: foot + 1.5, r: 0.19, kind: 'palecrown', afar: 0x6f7a3c, heads });
    if (m.level > 0.5) palmMops(m, heads.flatMap(([a, b, y, z], i) => [[a, b, y - 0.15, z * 1.25], [a + 0.35 * Math.cos(i * 1.9), b + 0.35 * Math.sin(i * 1.9), y - 0.75, z * 1.15]]).map(([a, b, y, z]) => { const [x, , w] = S.at(a, b, 0); return [x, w, y, z]; }), m.level > 2 ? 90 : m.level > 1 ? 55 : 12, [0x5f6a30, 0x737b39, 0x525b2a, 0x848748].map((h) => paint(h)));
  }
  if (gardens.chafford) plant(m.mesh, fine ? gardens.chafford : gardens.chafford.filter(([kind, , , , size]) => kind === 'fatsia' || (kind === 'cordyline' && size > 3.5)), m.level); // small flowers are not seen from far off
}

// A boulder at s, e whose foot is at `foot`: [long, wide, high], worn round, no two alike. skin: its colour, or one of the greys by its number.
function rock(m, s, e, foot, [l, w, h], turn, seed, skin = GRANITE[seed % 4]) {
  const [x, , z] = S.at(s, e, 0), big = l > 1, U = m.level > 1 ? (big ? 16 : 9) : 6, V = m.level > 1 ? (big ? 7 : 4) : 3, c = Math.cos(turn), k = Math.sin(turn), wob = (a, b) => 1 + 0.13 * Math.sin(a * 2 + seed * 1.7) + 0.09 * Math.sin(a * 3 + b * 4 + seed) + 0.05 * Math.sin(a * 5 + b * 7 + seed * 3);
  const P = (i, j) => { const a = ((i % U) / U) * 6.2832, b = (j / V) * 1.5, r = Math.cos(b) ** 0.7 * wob(a, b), u = Math.cos(a) * r * l / 2, v = Math.sin(a) * r * w / 2; return [x + c * u - k * v, foot + h * Math.sin(b) * (0.9 + 0.1 * wob(a * 1.3, b)) - (j ? 0 : 0.15), z + k * u + c * v]; };
  for (let j = 0; j < V; j++) for (let i = 0; i < U; i++) m.mesh.poly([P(i + 1, j), P(i, j), P(i, j + 1), P(i + 1, j + 1)], skin); m.mesh.poly(Array.from({ length: U }, (_, i) => P(i, V)), skin);
}

// A stone worn round by the sea, smooth to the light: its middle at u, o and its foot's height y in a frame. Darker low down, where it goes into the wall.
const FIELD = [0x76695b, 0x5f564c, 0x82786c, 0x6d5f50, 0x8a7c68].map(lin), TOPS = [0x8f857b, 0x857b70, 0x99908a].map(lin);

// What grows on and before Glenhope's wall (P1459): green rosettes as big as plates pressed to the stones, brown-gold creeper over the top, great fountains of agapanthus leaves at its foot down the lane,
// rough grass where the wall turns up the hill, and a tall broad-leaved evergreen over the corner.
const LEEK = [0x7f9a58, 0x6d8c4c, 0x93a866, 0x858f54].map((c) => paint(c)), RUST = [0x8a6a34, 0x75702f, 0x5f6a2c, 0x9a7a3c, 0x6d7a34].map((c) => paint(c)), LUSH = [0x4c7a2a, 0x3d6724, 0x5b8a33, 0x35591f, 0x6b9a40].map((c) => paint(c)), PITT = [0x3d5f26, 0x4c722e, 0x2f4d1f, 0x5f8638, 0x6f9444].map((c) => paint(c)), ROUGH = [0x56702f, 0x465f28, 0x6a7a3a, 0x7d7a48].map((c) => paint(c)), BLUE = [0x6a6cc8, 0x7f80d6, 0x5a58b4].map((c) => paint(c)), STALK = paint(0x5f7a3a), BARE = paint(0x5d5040, LAYER.concrete);
function verge(m, f, P, long, near) {
  const M = m.mesh, W = ([u, o, y]) => f.at(u, o, y), dir = (u, o, y) => [f.t[0] * u + f.n[0] * o, y, f.t[1] * u + f.n[1] * o], along = (u) => { let d = 0; while (d < long && P(d)[0] < u) d += 0.05; return P(d); };
  const leek = (p, face, size, seed) => { // a rosette facing `face`, [u, o, y]
    const l = Math.hypot(...face), n = face.map((v) => v / l), a = Math.abs(n[2]) > 0.9 ? [1, 0, 0] : [0, 0, 1], s = [n[1] * a[2] - n[2] * a[1], n[2] * a[0] - n[0] * a[2], n[0] * a[1] - n[1] * a[0]], sl = Math.hypot(...s), e = s.map((v) => v / sl), t = [n[1] * e[2] - n[2] * e[1], n[2] * e[0] - n[0] * e[2], n[0] * e[1] - n[1] * e[0]];
    for (const [count, r, lift, tip] of near ? [[13, 1, 0.1, 0.18], [10, 0.72, 0.16, 0.34], [7, 0.42, 0.2, 0.42]] : [[7, 1, 0.12, 0.2]]) for (let i = 0; i < count; i++) { const b = (i / count) * 6.283 + seed + r * 5, w = (3.3 / count) * 0.8, at = (k, v, h) => W(p.map((q, j) => q + size * (r * k * (e[j] * Math.cos(b + v) + t[j] * Math.sin(b + v)) + n[j] * h))); M.blade([at(0.1, 0, lift * 0.6), at(0.6, -w, lift), at(0.9, -w * 0.62, lift * 0.75 + tip * 0.35), at(1, 0, lift * 0.5 + tip * 0.6), at(0.9, w * 0.62, lift * 0.75 + tip * 0.35), at(0.6, w, lift)], dir(n[0] + 0.5 * e[0] * Math.cos(b), n[1] + 0.5 * e[1] * Math.cos(b), n[2] + 0.35), LEEK[(i + (seed * 7 | 0)) % 4], [0.45, 0.8, 1, 1.12, 1, 0.8]); }
  };
  for (const [u, up, size, more] of [[12.95, 1.0, 0.15, 4], [13.35, 0.98, 0.17, 5], [13.6, 0.55, 0.16, 4], [14.35, 1.02, 0.18, 6], [14.5, 0.62, 0.2, 7], [14.75, 0.9, 0.19, 6], [15.0, 0.75, 0.16, 5], [15.7, 0.95, 0.18, 6], [16.0, 0.8, 0.19, 5], [14.0, 0.15, 0.16, 5], [12.1, 0.95, 0.15, 3], [10.4, 1.0, 0.15, 3]]) { const [a, o, g, , n] = along(u); for (let i = 0; i < (near ? more : 2); i++) { const q = (k) => chance(u * 9.1 + i * 3.3 + k * 7.7), s = (q(1) - 0.5) * 0.55, h = up + (q(2) - 0.5) * 0.4, out = h > 0.95 ? -0.05 : 0.2 + 0.08 * q(3); leek([a + n[1] * s + n[0] * out, o - n[0] * s + n[1] * out, g + h], [n[0] + 0.5 * (q(4) - 0.5), n[1] + 0.5 * (q(5) - 0.5), h > 0.95 ? 1.3 : 0.45], size * (0.7 + 0.55 * q(6)), u + i); } }
  // small leaves over the top stones, hanging a little down the face
  for (let i = 0, all = near ? 6500 : 300; i < all; i++) { const q = (k) => chance(i * 1.713 + k * 23.1), d = long * q(1), [u, o, g, , n] = P(d), thick = 0.5 + 0.5 * Math.sin(d * 2.1 + 1) * Math.sin(d * 0.9); if (q(2) > thick) continue; const over = q(3) ** 1.5, side = -0.45 + 0.72 * q(4), h = side > 0.16 ? 1.12 - 0.55 * over : 1.16 + 0.1 * q(5), w = (near ? 0.026 : 0.085) * (0.7 + 0.7 * q(6)), t = q(7) * 6.28, c = Math.cos(t) * w, s = Math.sin(t) * w, p = [u + n[0] * side, o + n[1] * side, g + h]; M.blade([W([p[0] - c, p[1] - s, p[2]]), W([p[0] + s * 0.5, p[1] - c * 0.5, p[2] - w * 0.4]), W([p[0] + c, p[1] + s, p[2] + w * 0.7]), W([p[0] - s * 0.5, p[1] + c * 0.5, p[2] + w * 0.3])], dir(n[0] * 0.5, n[1] * 0.5, 0.9), RUST[Math.floor(q(8) * 5)], [0.7, 0.8, 1.1, 0.9]); }
  // a fountain of straps: each rises, arches and hangs over
  const fountain = (u, o, y, size, count, looks, wide, seed) => { for (let i = 0; i < count; i++) { const q = (k) => chance(seed * 3.1 + i * 1.37 + k * 11.3), t = i * 2.39996 + q(1), c = Math.cos(t), s = Math.sin(t), L = size * (0.75 + 0.45 * q(2)), rise = 0.95 - 0.55 * q(3), look = looks[Math.floor(q(4) * looks.length)], row = []; let r = 0.03 + 0.1 * q(5), h = 0, b = Math.asin(rise); const n = near ? 4 : 2; for (let j = 0; j <= n; j++) { const k = j / n, w = wide * (j === n ? 0.08 : 0.6 + 0.55 * Math.sin(k * 2.6)); row.push([[u + c * r - s * w, o + s * r + c * w, y + h], [u + c * r + s * w, o + s * r - c * w, y + h], k]); r += (Math.cos(b) * L) / n; h += (Math.sin(b) * L) / n; b -= (near ? 0.46 : 0.8) + 0.12 * q(6); } for (let j = 1; j <= n; j++) { const A = row[j - 1], B = row[j]; M.blade([W(A[0]), W(A[1]), W(B[1]), W(B[0])], dir(c * 0.4, s * 0.4, 0.9), look, [0.3 + 0.75 * A[2], 0.3 + 0.75 * A[2], 0.3 + 0.75 * B[2], 0.3 + 0.75 * B[2]]); } } };
  for (let u = -1.6, i = 0; u < 13.9; i++) { const [a, o, g, , n] = u < 5.3 ? [u, 3.3, 4.72 + 0.055 * (u + 1.6), 0, [0, 1]] : along(u), q = chance(i * 7.7); for (const [out, s] of [[0.42 + 0.1 * q, 1], [0.86, 0.8]]) if (out < 0.6 || i % 2) fountain(a + n[0] * out + 0.2 * out, o + n[1] * out, g - 0.05, s * (1.12 + 0.25 * q), near ? 92 : 12, LUSH, near ? 0.025 : 0.07, i * 2 + out); // the clumps at the wall's foot, and here and there a globe of blue on a stalk among them
    if (u > 5.3 && i % 3 !== 1) for (let k = 0; k < (i % 2 ? 3 : 2); k++) { const t = i * 1.9 + k * 2.2, U = a + n[0] * 0.4 + 0.35 * Math.cos(t), O = o + n[1] * 0.4 + 0.3 * Math.sin(t), Y = g + 0.92 + 0.25 * chance(i * 3 + k); if (near) M.bar(W([a + n[0] * 0.4, o + n[1] * 0.4, g]), W([U, O, Y]), 0.006, STALK, 3); for (let e = 0; e < (near ? 70 : 8); e++) { const v = ((e + 0.5) / (near ? 70 : 8)) * 1.75 - 0.75, r = Math.sqrt(1 - v * v), b = e * 2.4, w = near ? 0.018 : 0.05, R = 0.085, p = [U + Math.cos(b) * r * R, O + Math.sin(b) * r * R, Y + v * R]; M.blade([W([p[0] - Math.sin(b) * w, p[1] + Math.cos(b) * w, p[2]]), W([p[0] + Math.sin(b) * w, p[1] - Math.cos(b) * w, p[2]]), W([p[0] + Math.cos(b) * r * w * 2.2, p[1] + Math.sin(b) * r * w * 2.2, p[2] + v * w * 2 + 0.01])], dir(Math.cos(b) * r, Math.sin(b) * r, v + 0.4), BLUE[e % 3], [0.75, 0.75, 1.15]); } }
    u += near ? 0.55 + 0.15 * q : 0.75; }
  for (let u = 13.8, i = 0; u < 17.6; i++) { const [a, o, g, , n] = along(Math.min(u, 16.15)), more = Math.max(0, u - 16.15); for (let k = 0; k < 3; k++) { const out = 0.3 + 0.24 * k + 0.1 * chance(i + k * 5), side = more + 0.15 * (chance(i * 3 + k) - 0.5); fountain(a - n[1] * -side * 0.45 + n[0] * out, o + n[1] * out - side * 0.9, g - 0.04 + 0.1 * more, 0.34 + 0.16 * chance(i * 5 + k), near ? 26 : 6, ROUGH, near ? 0.0055 : 0.03, i * 3 + k + 70); } u += 0.2; } // rough grass where the wall turns
  // the evergreen: grey limbs, and leaves as broad as a thumb all through its outer half, paler at the tips. [u, o, foot, half its width, height]
  for (const [u, o, y, r, h, seed] of [[16.05, -0.55, 6.85, 1.35, 3.0, 3], [15.55, 0.55, 6.8, 1.15, 2.1, 7], [17.35, -1.55, 7.0, 1.5, 3.4, 11], [16.75, 0.3, 6.85, 0.95, 1.6, 15], [17.6, -0.5, 7.0, 1.0, 1.9, 19], [17.1, -3.2, 7.0, 1.3, 2.9, 23]]) {
    if (near) for (let k = 0; k < 7; k++) { const t = k * 2.4 + seed, e = 0.25 + 0.45 * chance(k + seed); M.bar(W([u + 0.1 * Math.cos(t), o + 0.1 * Math.sin(t), y - 0.2]), W([u + Math.cos(t) * r * e, o + Math.sin(t) * r * e, y + h * (0.95 - 0.35 * e)]), 0.022, BARE, 4); }
    { const A = near ? 14 : 7, C = near ? 8 : 4, D = paint(near ? 0x26371a : 0x3a5226), at = (i, j) => { const a = ((i % A) / A) * 6.2832, b = -1.2 + (2.75 * j) / C, k = (near ? 0.6 : 0.74) * (1 + 0.16 * Math.sin(a * 3 + seed) * Math.sin(b * 3 + seed) + 0.09 * Math.sin(a * 5 + b * 4)); return W([u + Math.cos(a) * Math.cos(b) * r * k, o + Math.sin(a) * Math.cos(b) * r * k, y + h * 0.5 + Math.sin(b) * h * 0.5 * k]); }; for (let j = 0; j < C; j++) for (let i = 0; i < A; i++) M.poly([at(i + 1, j), at(i, j), at(i, j + 1), at(i + 1, j + 1)], D); } // the dark inside it
    if (near) for (let i = 0, all = Math.round(520 * r * h); i < all; i++) { const q = (k) => chance(seed * 5.3 + i * 2.117 + k * 13.9), v = q(1) * 1.9 - 0.92, t = i * 2.39996, e = Math.sqrt(1 - v * v), k = 0.62 + 0.22 * q(2), c = [u + Math.cos(t) * e * r * k, o + Math.sin(t) * e * r * k, y + h * 0.5 + v * h * 0.5 * k], b = q(3) * 6.28, X = Math.cos(b), Z = Math.sin(b), L = 0.17, w = 0.05, up = q(4) * 1.2 - 0.5, at = (a, d) => W([c[0] + X * L * a - Z * w * d, c[1] + Z * L * a + X * w * d, c[2] + L * a * up]); if (c[2] < y + 0.02) continue; const lit = 0.45 + 0.5 * (k - 0.62) / 0.22 * (0.6 + 0.4 * v); M.blade([at(0, 0), at(0.6, -1), at(1.05, 0), at(0.6, 1)], dir(Math.cos(t) * e, Math.sin(t) * e, 0.5 + 0.4 * v), PITT[Math.floor(q(5) * 3)], [0.8 * lit, lit, 1.1 * lit, lit]); } // shaded leaves behind the outer ones, so that no hollow shows
    const sprays = near ? Math.round(270 * r * h) : 40, each = near ? 9 : 4; for (let i = 0; i < sprays; i++) { const q = (k) => chance(seed * 13.7 + i * 1.931 + k * 17.3), v = q(1) * 1.9 - 0.9, t = i * 2.39996 + seed, e = Math.sqrt(1 - v * v), lump = 1 + 0.16 * Math.sin(t * 3 + seed) * Math.sin(v * 5 + seed) + 0.1 * Math.sin(t * 7 + v * 9), k = (0.76 + 0.3 * q(2) ** 0.7) * lump, c = [u + Math.cos(t) * e * r * k, o + Math.sin(t) * e * r * k, y + h * 0.5 + v * h * 0.5 * k], deep = Math.min(1, Math.max(0.25, (k - 0.6) * 1.9)) * (0.62 + 0.38 * (v * 0.5 + 0.5)); if (c[2] < y + 0.03) continue;
      for (let j = 0; j < each; j++) { const b = j * 2.4 + i, up = 0.25 + 0.85 * q(j + 4), L = near ? 0.1 : 0.4, w = near ? 0.026 : 0.17, X = Math.cos(b), Z = Math.sin(b), g = near ? 0.012 * j : 0.03 * j, a0 = [c[0] + X * 0.008 + Math.cos(t) * g, c[1] + Z * 0.008 + Math.sin(t) * g, c[2] + g], at = (s, d, z) => W([a0[0] + X * L * s - Z * w * d, a0[1] + Z * L * s + X * w * d, a0[2] + L * s * up + z]); M.blade([at(0, 0, 0), at(0.6, -1, 0), at(1, 0, -0.008), at(0.6, 1, 0)], dir(Math.cos(t) * e * 0.7 + X * 0.3, Math.sin(t) * e * 0.7 + Z * 0.3, 0.55 + 0.4 * v), PITT[Math.min(4, Math.floor(q(3) * 3 + (k > 0.98 ? 2 : 0)))], [0.7 * deep, deep, 1.15 * deep, deep]); } }
  }
}

// Glenhope, the long house by the lane above Church Quay (P1459 from up the lane, P1458 and P1625 from below it, P1460 close to: one front, four cameras tied to it together, to the cream house
// behind it and to the ridge, slopes and ends in the survey). Two houses in one, the upper a hand higher, rough granite under slates with red ridge tiles, three squat stacks of bare cement and a stone porch.
// What stands behind is from the survey alone.
const COTTAGE = { layer: LAYER.rubble, color: lin(0x99938a) }, SLAB = { layer: LAYER.squared, color: lin(0x97928a) }, ROOF = { layer: LAYER.slate, color: lin(0x67656a) }, REDTILE = { layer: LAYER.concrete, color: lin(0x8a4a3c) }, DIM = { ...PAINTS.black, color: lin(0x34343a) }, ZINC = { layer: LAYER.render, color: lin(0x9ea3a4) }, SILL = { layer: LAYER.slate, color: lin(0x6b6d70) }, POT = { layer: LAYER.concrete, color: lin(0xb4583c) }, IVY = [0x3a4a26, 0x4c5c30, 0x5d6a3a, 0x2f3d20].map((c) => paint(c)), SOIL = paint(0x50562f, LAYER.concrete), DARK = paint(0x453e34, LAYER.concrete), WALL = paint(0x8f857b, LAYER.dry), STONES = [0x9a8f86, 0x8b7f76, 0xa79c90, 0x857a74, 0x96877c].map((c) => paint(c, LAYER.concrete));
function glenhope(m) {
  const f = new Frame(-2446.2, -4744.87, 0.8435, -0.5372), base = 5.25, wall = -0.08, w = 4.0, mid = wall - w / 2, ridge1 = 11.14, ridge2 = 11.32, step = 9.5, end = 15.53;
  const stand = (u, l) => { const [x, , z] = f.at(u + l / 2, mid, 0); return { at: [x, z], along: f.t, l, w }; }, stain = (top, c, d) => (p) => mix(c, d, Math.min(1, Math.max(0, 1 - (top - p[1]) / 0.55)) * (0.35 + 0.65 * chance(p[0] * 7.1 + p[2] * 3.3 + p[1])));
  const stack = (u, o, w, l, top, ridge, clay) => ({ u, o: o - mid, w, l, up: top - ridge, pots: 1, pot: 'tall', clay, drip: false, plain: true, cope: { layer: LAYER.concrete, color: lin(0x85806b) }, look: { layer: LAYER.concrete, color: stain(top, lin(0x7f7d78), lin(0x87805f)) } });
  const sash = (u0, u1, y0, y1, U, more) => ({ u: (u0 + u1) / 2 - U, y: y0 - base, w: u1 - u0, h: y1 - y0, style: 'tall', make: 'sash', bars: [2, 2], paint: PAINTS.white, deep: 0.09, ajar: false, sill: false, ...more });
  const all = { base, foot: 4.5, wall: COTTAGE, cover: ROOF, verge: null, eaves: 0.12, tiles: REDTILE, spout: ZINC, pipes: [], deep: 0.1 }, u1 = 0.59, u2 = step;
  house(m, { ...stand(u1, step - u1), ...all, eave: 9.6 - base, ridge: ridge1 - base, joined: ['right'],
    front: [sash(2.56, 3.46, 8.23, 9.37, u1), sash(6.66, 7.56, 8.22, 9.39, u1), sash(6.5, 7.33, 5.85, 6.9, u1)], back: [], chimneys: [stack(0.96 - u1, -2.74, 0.6, 0.8, 11.87, ridge1, POT)] });
  house(m, { ...stand(step, end - step), ...all, eave: 9.88 - base, ridge: ridge2 - base, foot: 5.0,
    front: [sash(9.93, 10.69, 6.73, 7.54, u2, { style: { split: [], grid: [2, 2] }, make: 'casement' }), sash(12.74, 13.68, 8.54, 9.66, u2), sash(12.74, 13.68, 6.57, 7.89, u2)],
    chimneys: [stack(9.7 - u2, -2.45, 0.5, 0.73, 11.76, ridge2, POT), stack(15.23 - u2, -2.3, 0.6, 0.75, 11.76, ridge2, POT)] });
  // what goes across the front: slabs of slate for sills, long stones over the lower windows, white boards under the gutters, the pipe at the corner
  for (const [a, b, y] of [[2.56, 3.46, 8.23], [6.66, 7.56, 8.22], [6.5, 7.33, 5.85], [9.93, 10.69, 6.73], [12.74, 13.68, 8.54], [12.74, 13.68, 6.57]]) if (m.level > 1) m.box(f, a - 0.07, b + 0.07, wall - 0.1, wall + 0.09, y - 0.05, y, SILL, { under: true });
  for (const [a, b, y, h] of [[9.65, 10.85, 7.54, 0.3], [12.48, 13.86, 7.89, 0.3], [6.3, 7.55, 6.9, 0.26]]) if (m.level > 1) m.box(f, a, b, wall - 0.05, wall + 0.018, y, y + h, SLAB, { under: true });
  for (const [a, b, y] of [[u1, step, 9.48], [step, end - 0.02, 9.76]]) { m.box(f, a, b, wall, wall + 0.03, y - 0.09, y, PAINTS.white, { under: true }); m.box(f, a, b, wall, wall + 0.1, y, y + 0.05, ZINC, { under: true }); }
  m.pipe(f, 1.17, wall, 4.8, 9.3, PAINTS.white); m.flat(f, [[end, mid - w / 2, 9.88], [end + 0.04, mid, ridge2 + 0.05], [end + 0.04, mid, ridge2 - 0.14], [end, mid - w / 2, 9.7]], [1, 0, 0], DIM); m.flat(f, [[end + 0.04, mid, ridge2 + 0.05], [end + 0.04, wall + 0.13, 9.83], [end + 0.04, wall + 0.13, 9.65], [end + 0.04, mid, ridge2 - 0.14]], [1, 0, 0], DIM);
  m.flat(f, [[step - 0.08, mid, ridge2 + 0.05], [step - 0.08, wall + 0.13, 9.83], [step - 0.08, wall + 0.13, 9.48], [step - 0.08, mid, ridge1]], [-1, 0, 0], DIM); // the edge of the upper roof over the lower one
  // the porch
  if (m.level > 0) {
    m.porch(f, wall, { u0: 4.08, u1: 5.92, y0: base, deep: 1.5, high: 1.8, rise: 0.98, over: 0.13, wall: COTTAGE, cover: { ...ROOF, color: lin(0x55565d) }, look: DIM, trim: DIM, blind: true, leaf: 'half', doorLook: PAINTS.white, wide: 0.85, frame: PAINTS.white, tiles: { ...LOOK.lead, color: lin(0x3c3d42) } });
    if (m.level > 1) { m.box(f, 4.45, 5.5, wall + 1.47, wall + 1.54, 7.06, 7.2, SLAB, { under: true }); m.box(f, 4.78, 5.32, wall + 1.495, wall + 1.53, 7.22, 7.37, DIM, { under: true, back: true }); }
  }
  // behind: a long low roof falling from the back wall, and one that comes further out behind the upper end
  const lean = (u0, u1, o1, y0, y1, foot) => { const o0 = mid - w / 2; m.flat(f, [[u0, o0, y0], [u1, o0, y0], [u1, o1 - 0.15, y1], [u0, o1 - 0.15, y1]], [0, -0.1, 1], ROOF); m.box(f, u0 + 0.05, u1 - 0.05, o1, o1 + 0.2, foot, y1 - 0.02, COTTAGE, { back: true }); for (const [u, s] of [[u0 + 0.05, -1], [u1 - 0.05, 1]]) m.flat(f, [[u, o0, foot], [u, o1, foot], [u, o1, y1 - 0.02], [u, o0, y0 - 0.02]], [s, 0, 0], COTTAGE); m.flat(f, [[u0, o1 - 0.15, y1], [u1, o1 - 0.15, y1], [u1, o1 - 0.15, y1 - 0.1], [u0, o1 - 0.15, y1 - 0.1]], [0, -1, 0], DIM); };
  lean(0.55, 5.7, -7.6, 8.75, 8.05, 4.6); lean(8.75, 14.7, -9.5, 9.2, 8.2, 5.2); lean(5.7, 8.75, -6.1, 8.7, 8.3, 5.0);

  // ivy at both ends of the front, thinning as it climbs
  if (m.level === 0) return; const fine = m.level > 1;
  const ivy = (u, y, w, h, n, seed) => { for (let i = 0; i < (fine ? n : n / 9); i++) { const q = (k) => chance(seed + i * 1.37 + k * 31.7), t = q(1) ** 1.35, a = u + (q(2) - 0.5) * w * (1.1 - 0.55 * t) + 0.12 * Math.sin(t * 9 + seed), b = y + h * t, r = (fine ? 0.045 : 0.15) * (0.7 + 0.7 * q(3)), g = q(4) * 6.28, d = wall + 0.025 + 0.05 * q(5), P = (k, e) => [a + Math.cos(g + k) * r * e, d + 0.02 * (k % 2), b + Math.sin(g + k) * r * e]; m.mesh.blade([P(0, 1.2), P(1.6, 0.8), P(3.14, 0.7), P(4.7, 0.8)].map(([p, o, z]) => f.at(p, o, z)), [f.n[0] * 0.9, 0.4, f.n[1] * 0.9], IVY[i % 4], [1, 0.8, 0.6, 0.8].map((v) => v * (0.75 + 0.4 * q(6)))); } };
  if (m.level >= 1) for (const at of [[0.95, 4.9, 0.75, 4.4, 900, 3], [1.65, 7.1, 0.7, 2.0, 170, 11], [14.75, 6.4, 1.3, 3.0, 620, 19], [11.5, 6.35, 0.2, 1.2, 60, 27], [12.1, 6.35, 0.3, 0.8, 50, 31]]) ivy(...at);
  // the lane's wall: beach boulders laid on one another against a bank of earth, great rounded ones along the top, down to the gate in front of the porch, where a granite post stands. [u, o, ground]
  const line = [[5.25, 3.75, 5.1], [7, 3.8, 5.3], [9, 3.7, 5.5], [11, 3.45, 5.85], [12.5, 3.25, 6.1], [13.7, 3.0, 6.3], [14.5, 2.45, 6.45], [15.15, 1.85, 6.6], [15.75, 1.2, 6.75], [16.2, 0.45, 6.85]], P = (d) => { for (let k = 1; k < line.length; k++) { const [a, b] = [line[k - 1], line[k]], l = Math.hypot(b[0] - a[0], b[1] - a[1]); if (d <= l || k === line.length - 1) { const t = Math.min(1, d / l); return [...a.map((v, i) => v + (b[i] - v) * t), Math.atan2(f.t[1] * (b[0] - a[0]) + f.n[1] * (b[1] - a[1]), f.t[0] * (b[0] - a[0]) + f.n[0] * (b[1] - a[1])), [-(b[1] - a[1]) / l, (b[0] - a[0]) / l]]; } d -= l; } };
  const long = line.slice(1).reduce((t, b, i) => t + Math.hypot(b[0] - line[i][0], b[1] - line[i][1]), 0), high = 1.02;
  for (let k = 1; k < line.length; k++) { // the bank: up steeply behind the stones, then down into the garden
    const A = line[k - 1], B = line[k], n = P(line.slice(1, k + 1).reduce((t, b, i) => t + Math.hypot(b[0] - line[i][0], b[1] - line[i][1]), 0) - 0.01)[4], at = ([u, o, y], d, h) => [u - n[0] * d, o - n[1] * d, y + h];
    for (const [d, h, e, g, up, look = SOIL] of [[0.06, -0.2, 0.24, high - 0.1, [n[0], n[1], 0.2], fine ? DARK : WALL], [0.24, high - 0.1, 0.62, high - 0.12, [0, 0, 1]], [0.62, high - 0.12, 1.25, 0.02, [-n[0], -n[1], 0.7]]]) m.flat(f, [at(A, d, h), at(B, d, h), at(B, e, g), at(A, e, g)], up, look);
  }
  // Each course's stones are worn round and lie deep in shadow at their joints; the top ones are the largest and roundest.
  const near = m.level > 2; if (fine) for (const [row, y, size, tall] of [[0, 0.0, 0.52, 0.36], [1, 0.3, 0.42, 0.27], [2, 0.53, 0.36, 0.25], [3, 0.74, 0.4, 0.22], [4, 0.9, 0.52, 0.36]]) for (let d = 0.1 + 0.17 * (row % 2), i = 0; d < long; i++) {
    const q = chance(i * 3.7 + row * 17), l = size * (0.62 + 0.85 * q), [u, o, g, turn, n] = P(d + l / 2), back = 0.1 + 0.04 * row; boulder(m, f, u - n[0] * back, o - n[1] * back, g + y + 0.12 * (chance(i * 9.1 + row) - 0.5), [l * 1.04, row === 4 ? 0.5 : 0.44, tall * (0.85 + 0.5 * chance(i + row * 5))], turn + 0.25 * (q - 0.5), i * 5 + row, row === 4 ? TOPS[i % 3] : FIELD[(i * 2 + row) % 5]); d += l * (row === 4 ? 1.08 : 0.93);
  }
  if (fine) verge(m, f, P, long, near);
  if (m.level >= 1) m.box(f, 4.95, 5.19, 3.5, 3.74, 4.8, 6.5, STONES[0], { back: true });
  // the clipped hedge below the gate, grown up since the survey, on its line there
  clippedHedge(m.mesh, [[-1.7, 3.2, 4.62], [0.4, 3.2, 4.65], [1.6, 3.2, 4.55], [3.0, 3.2, 4.15]].map(([u, o, y]) => { const [x, , z] = f.at(u, o, 0); return [x, z, y]; }), { high: 2.2, wide: 0.95, leaf: 1.7, coat: 7 }, m.level);
  if (gardens.glenhope) plant(m.mesh, gardens.glenhope, m.level);
}

export const BRYHER = { 232235671: by(chafford), 232374989: by(glenhope) };
