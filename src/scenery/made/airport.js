// St Mary's Airport: the terminal with its dipping metal roof over a long glass front, the control tower, the older tiled blocks behind (OpenStreetMap 72498853), and the white hut and fences below the car park (993668553).
// P449 looks at its front through a very long lens from the Peninnis side, 930 m off; P249 and P433 show it small, from the south-west and from the air. The camera was solved on it within 3 pixels (0.2 m), the roofs measured
// with the laser survey. Not seen: the side towards the runway, which is kept plain. Judged: what stands behind the glass, the pavement, the far ends of the fences. Left out: the red fire engine and the parked cars, the lettering on the
// notice, which can't be read, and the people. The minibuses stay: they meet every plane.
// u runs along the front from its north end to the south, o out to the west over the car park; heights are above mean sea level.
import { glazing } from '../kit.js';
import { Frame } from '../parts.js';
import { built, gloss, hexes, of, outward, flipped, edged } from '../kit/basics.js';
import { curvedZinc, tileSlope, bargeBoard, ventStack } from '../kit/roofs.js';
import { lifebuoy, whipAerial } from '../kit/fittings.js';
import { beddedWall, postAndRail } from '../kit/yardwalls.js';
import { picnicTable } from '../kit/furniture.js';
import { tubeRail } from '../kit/metal.js';
import { minibus } from '../kit/vehicles.js';
import OWN from './own.gen.js';

const F = new Frame(1785.5, -437.9, -0.1481, 0.989), LAND = new Frame(0, 0, 1, 0);
const RENDER = of('render', 0xd3cac0), PALE = of('render', 0xe2ddd4), WARMPANEL = of('render', 0xc2b299), ZINC = gloss(0x8f979e, 'grey', 130), NAVY = gloss(0x3d434b, 'grey', 120), SLATS = of('boards', 0x343b43), FRAME = gloss(0x2a3036, 'black', 110), FELT = of('concrete', 0x77756f), TRIM = of('boards', 0x4a3d33), WHITE = gloss(0xeceeed), BLACK = gloss(0x22252a, 'black'), DARKGLASS = gloss(0x243034, 'black', 30), SKYGLASS = gloss(0x66798a, 'grey', 30), TEAL = gloss(0x4d6b6b, 'black', 28), PAVING = of('concrete', 0xa59d90), KERB = of('concrete', 0xc9a227);
const TILES = { far: 0x5d4436, tones: [0x5f4536, 0x563d30, 0x674c3c, 0x4f392d], wide: 0.3, gauge: 0.32 }, FOOT = 33.1, box = edged(0.01);
const marks = (name) => OWN.gardens[`airport ${name}`].map(([, x, z, y]) => [x, z, y]);

// Plain walls round a block, its top a height or, for a gabled end, a line of [o, y] from the back to the front.
function block(m, u0, u1, o0, o1, top, look, { open = '', gables = null, foot = FOOT, front = [], south = [] } = {}) {
  const ends = gables ?? [[o0, top], [o1, top]]; if (!open.includes('w')) m.wall(F, { u0, u1, o: o1, y0: foot, top: [[u0, top], [u1, top]], look, holes: front }); if (!open.includes('e')) { const g = F.back(0, o0), e = ends[0][1]; m.wall(g, { u0: -u1, u1: -u0, y0: foot, top: [[-u1, e], [-u0, e]], look }); }
  for (const [u, way, key] of [[u0, -1, 'n'], [u1, 1, 's']]) if (!open.includes(key)) { const { g, s } = outward(F, u, way), line = ends.map(([o, y]) => [s * o, y]).sort((a, b) => a[0] - b[0]); m.wall(g, { u0: line[0][0], u1: line.at(-1)[0], y0: foot, top: line, look, holes: key === 's' ? flipped(s, south) : [] }); }
}
// One slope of brown tiles with the board at its foot and along its ends, and what is under it.
function pitch(m, u0, u1, top, foot, seed, { n = true, s = true } = {}) {
  const w = Math.sign(foot[0] - top[0]); tileSlope(m, F, { left: () => u0, right: () => u1, top, foot, kind: TILES, seed }); const d = 0.16; m.flat(F, [[u0, top[0], top[1] - d], [u1, top[0], top[1] - d], [u1, foot[0], foot[1] - d], [u0, foot[0], foot[1] - d]], [0, 0, -1], TRIM);
  m.flat(F, [[u0, foot[0], foot[1] - 0.2], [u1, foot[0], foot[1] - 0.2], [u1, foot[0], foot[1] + 0.02], [u0, foot[0], foot[1] + 0.02]], [0, w, 0], TRIM); if (n) bargeBoard(m, F, [u0, ...top], [u0, ...foot], [-1, 0, 0], TRIM, 0.24); if (s) bargeBoard(m, F, [u1, ...top], [u1, ...foot], [1, 0, 0], TRIM, 0.24);
}
const cap = (m, u0, u1, o, y) => { if (m.level > 1) m.box(F, u0, u1, o - 0.1, o + 0.1, y - 0.02, y + 0.07, of('pantile', 0x6a4b3b), { back: true }); };

const DIP = [[-0.2, 38.25], [4, 38.1], [8, 37.9], [12, 37.7], [16, 37.5], [20, 37.33], [24, 37.34], [28, 37.43], [32, 37.57], [36, 37.69], [40, 37.8], [44, 37.9], [48, 38.03], [52, 38.15], [54.7, 38.25]], G = -1.3, BACK = -4.7;
// The hall across the front: a metal roof that dips in the middle, hung over a wall of glass.
function hall(m) {
  const R = curvedZinc(m, F, { back: { o: BACK, line: [[-0.2, 38.28], [54.7, 38.28]] }, front: { o: 0, line: DIP }, pitch: 0.46, look: ZINC, fascia: NAVY, deep: 0.74, soffit: of('render', 0x8d9194), seed: 3 }), top = (u) => R.under(u, G) + 0.02, line = (a, b) => [a, ...DIP.map((p) => p[0]).filter((u) => u > a + 0.05 && u < b - 0.05), b].map((u) => [u, top(u)]), Y = 33.55;
  const panes = (a, b, at) => glazing(m, F, G, { u0: a, u1: b, y0: Y, top: line(a, b), at, look: FRAME, w: 0.07, bare: true, glass: SKYGLASS }) || (m.level === 1 && at.forEach((u) => m.flat(F, [[u - 0.05, G + 0.01, Y], [u + 0.05, G + 0.01, Y], [u + 0.05, G + 0.01, top(u)], [u - 0.05, G + 0.01, top(u)]], [0, 1, 0], { ...FRAME, whole: true }))); panes(26, 49.1, [27.8, 29.1, 30.5, 31.7, 33, 34.4, 35.7, 37, 38.3, 39.6, 40.9, 42.2, 43.5, 44.8, 46.1, 47.6]); panes(51, 54.3, [52.1, 53.1]); panes(11, 17.9, [12.3, 13.6, 15, 16.4]);
  m.box(F, 47.5, 52.4, G - 0.1, G + 0.09, 36.28, 36.52, FRAME, { under: true }); glazing(m, F, G, { u0: 49.1, u1: 51, y0: 36.5, top: line(49.1, 51), look: FRAME, w: 0.07, bare: true, glass: SKYGLASS }); m.box(F, 49.1, 51, G - 1.3, G - 1.2, Y, 36.5, gloss(0x15181a, 'black')); for (const [u, w] of [[49.1, 1], [51, -1]]) m.flat(F, [[u, G - 1.25, Y], [u, G, Y], [u, G, 36.5], [u, G - 1.25, 36.5]], [w, 0, 0], FRAME); m.flat(F, [[49.1, G, 36.5], [51, G, 36.5], [51, G - 1.25, 36.5], [49.1, G - 1.25, 36.5]], [0, 0, -1], FRAME); // the way in, standing open
  const wall = (a, b, look, o = G) => { const t = line(a, b); for (let i = 1; i < t.length; i++) m.flat(F, [[t[i - 1][0], o, FOOT], [t[i][0], o, FOOT], [t[i][0], o, t[i][1]], [t[i - 1][0], o, t[i - 1][1]]], [0, 1, 0], look); }; wall(17.9, 25, WARMPANEL, G + 0.12); for (const [u, w] of [[17.9, -1], [25, 1]]) m.flat(F, [[u, G - 0.05, FOOT], [u, G + 0.12, FOOT], [u, G + 0.12, top(u)], [u, G - 0.05, top(u)]], [w, 0, 0], WARMPANEL); wall(25, 26, FRAME); wall(2, 11, SLATS);
  if (m.level > 1) { for (let u = 2.15; u < 11; u += m.level > 2 ? 0.3 : 0.9) m.box(F, u - 0.035, u + 0.035, G, G + 0.05, Y, top(u) - 0.02, FRAME); for (const [a, b] of [[3.2, 6.4]]) for (const [p, q] of [[Y + 0.1, 36.7], [36.7, Y + 0.1]]) m.mesh.bar(F.at(a, G + 0.1, p), F.at(b, G + 0.1, q), 0.045, FRAME, 6); for (const u of [3.2, 6.4, 8.7]) m.box(F, u - 0.06, u + 0.06, G, G + 0.13, Y, top(u), FRAME); }
  for (const u of [0.8, 1.35]) m.box(F, u - 0.06, u + 0.06, G - 0.1, G + 0.04, FOOT, top(u), FRAME, { back: true }); m.box(F, 0.6, 0.74, BACK, BACK + 0.14, FOOT, 37.5, FRAME, { back: true }); // the posts of its open north end
  { const { g, s } = outward(F, 2, -1), e = [s * BACK, s * G].sort((a, b) => a - b); m.wall(g, { u0: e[0], u1: e[1], y0: FOOT, top: e.map((v) => [v, 37.4]), look: SLATS }); const b = F.back(0, BACK); m.wall(b, { u0: -54.6, u1: -2, y0: FOOT, top: [[-54.6, 37.6], [-2, 37.6]], look: RENDER }); }
  m.box(F, 54.3, 54.62, BACK, -0.25, FOOT, top(54.5) + 0.03, NAVY, { back: true }); // the wall that closes its south end
  m.box(F, -0.1, 54.6, G - 0.1, 3.4, FOOT, 33.66, PAVING); if (m.level > 1) for (const [a, b] of [[3.4, 6.2], [8.2, 11], [13.1, 15.9], [18, 20.8], [23.2, 27.4]]) m.box(F, a, b, 3.4, 3.56, 33.4, 33.68, KERB);
}

// The older blocks behind it: tiled gables round flat roofs, and the block the tower grows out of.
function blocks(m) {
  const flat = (u0, u1, o0, o1, y) => m.flat(F, [[u0, o0, y], [u1, o0, y], [u1, o1, y], [u0, o1, y]], [0, 0, 1], FELT);
  block(m, 8.5, 12, -9, BACK, 37.72, RENDER, { open: 'w' }); flat(8.5, 12, -9, BACK, 37.7); block(m, 12, 17.9, -13, BACK, 37.35, RENDER, { open: 'ws' }); flat(12, 17.9, -13, BACK, 37.33); flat(17.9, 54.6, -8.2, BACK, 37.3);
  // the gable at the north end, its roof running on as a lean-to past the tower's block
  block(m, 12.2, 31.5, -21.3, -13, 37.3, RENDER, { gables: [[-21.3, 36.6], [-16.1, 38.1], [-13, 37.3]], open: 'w' }); pitch(m, 12, 17.9, [-16.1, 38.25], [-12.9, 37.36], 5, { s: false }); pitch(m, 12, 31.7, [-16.1, 38.25], [-21.7, 36.62], 7); cap(m, 12, 17.9, -16.1, 38.27);
  // the tower's block
  const strip = (u0, u1, split) => ({ u0, u1, y0: 38.25, y1: 39.05, style: { split }, make: 'casement', look: WHITE, paint: WHITE, frame: 0.06, deep: 0.07, sill: false, ajar: false });
  block(m, 17.9, 31.6, -18.2, -8.1, 39.4, RENDER, { gables: [[-18.2, 39.4], [-13.2, 41.2], [-8.1, 39.4]], front: [strip(18.5, 22, [0.2, 0.4, 0.6, 0.8]), strip(22.5, 24.1, [0.5]), strip(28.9, 31.2, [0.33, 0.66])] });
  pitch(m, 17.5, 23.9, [-13.2, 41.35], [-7.75, 39.4], 11); pitch(m, 28.5, 31.95, [-13.2, 41.35], [-7.75, 39.4], 13); pitch(m, 17.5, 31.95, [-13.2, 41.35], [-18.6, 39.4], 17); pitch(m, 23.9, 28.5, [-10.7, 40.05], [-7.4, 38.8], 19); cap(m, 17.5, 31.95, -13.2, 41.37); for (const u of [23.9, 28.5]) for (const w of [-1, 1]) m.flat(F, [[u, -13.2, 40], [u, -10.7, 39.9], [u, -7.8, 38.8], [u, -7.8, 39.25], [u, -13.2, 41.2]], [w, 0, 0], RENDER);
  box(m, F, 23.1, 24.25, -10.1, -8.9, 38.9, 41, PALE); box(m, F, 23.05, 24.3, -10.15, -8.85, 41, 41.07, FELT);
  // the long gable to the south, with its four vents
  block(m, 31.6, 54.6, -20.7, -8.2, 37.3, RENDER, { gables: [[-20.7, 36.66], [-18, 36.66], [-13.4, 38.9], [-8.2, 37.3]], open: 'wn' }); pitch(m, 31.6, 54.9, [-13.4, 39.03], [-8.05, 37.33], 23, { n: false }); cap(m, 31.6, 54.9, -13.4, 39.05);
  m.flat(F, [[31.6, -14.3, 37.9], [46, -14.3, 37.9], [46, -14.3, 38.95], [31.6, -14.3, 38.95]], [0, -1, 0], RENDER); m.flat(F, [[31.6, -14.3, 38.95], [46, -14.3, 38.95], [46, -13.4, 39.03], [31.6, -13.4, 39.03]], [0, 0, 1], FELT); pitch(m, 31.6, 46, [-14.3, 37.9], [-18, 36.68], 29, { n: false }); flat(31.6, 46, -20.7, -18, 36.65); pitch(m, 46, 54.9, [-13.4, 39.03], [-18.9, 37.25], 31); flat(46, 54.6, -20.7, -18.7, 36.9); m.flat(F, [[46, -13.4, 39], [46, -18.8, 37.2], [46, -18.8, 36.5], [46, -13.4, 36.5]], [-1, 0, 0], RENDER); block(m, 46, 54.6, -20.7, -18.7, 36.9, RENDER, { open: 'w' }); m.flat(F, [[46, -18.72, 36.6], [54.6, -18.72, 36.6], [54.6, -18.72, 37.25], [46, -18.72, 37.25]], [0, -1, 0], RENDER);
  for (const u of [35.1, 40, 45.3, 50.7]) { ventStack(m, F, u, -9.5, 37.4, 40.1, { wide: 1.0, look: gloss(0x3f454b, 'grey', 150), louvred: 1.3, slats: 9 }); }
  if (m.level > 1) { const [x, , z] = F.at(43.6, -10.4, 0); m.mesh.lathe({ x, z, sides: m.level > 2 ? 18 : 9, rings: [[0.62, 37.9], [0.6, 38.35], [0.42, 38.55], [0.01, 38.62]], ...of('render', 0xd9dbda) }); } // a white dome of a rooflight
  // the flat-topped entrance at the south corner, and the low gable beyond it
  const door = { u0: 56, u1: 56.9, y0: 34.4, y1: 36.05, style: { split: [] }, make: 'casement', paint: BLACK, look: BLACK, frame: 0.06, deep: 0.1, sill: false, ajar: false }; m.wall(F, { u0: 54.6, u1: 57.3, o: -4.8, y0: FOOT, top: [[54.6, 37.5], [57.3, 37.5]], look: RENDER, holes: [door] }); block(m, 54.6, 57.3, -8.2, -4.8, 37.5, PALE, { open: 'w' }); flat(54.65, 57.25, -8.2, -4.9, 37.4);
  const glass = { u0: -13, u1: -12, y0: 33.95, y1: 35.65, style: { split: [] }, make: 'casement', paint: WHITE, look: WHITE, frame: 0.09, deep: 0.09, sill: false, ajar: false }; block(m, 54.6, 57.4, -20.6, -7.9, 36.45, PALE, { gables: [[-20.6, 36.4], [-14, 38.0], [-7.9, 36.45]], south: [glass] }); { const { g, s } = outward(F, 57.4, 1), [w] = flipped(s, [glass]); if (m.level > 1) m.box(g, w.u0 - 0.5, w.u1 + 0.45, 0, 0.02, 33.8, 33.95, WHITE); }
  pitch(m, 54.6, 57.75, [-14, 38.12], [-7.5, 36.42], 37, { n: false }); pitch(m, 54.6, 57.75, [-14, 38.12], [-21, 36.35], 41, { n: false }); cap(m, 54.6, 57.75, -14, 38.14);
  if (m.level > 0.5) tubeRail(m, F, [[54.9, -3.2, 33.72], [56.1, -3.3, 33.8], [57.3, -3.4, 33.95], [58.4, -3.5, 34.02]], { high: 1.0, look: WHITE });
}

// The control tower: a rendered shaft, a walk round it behind black rails, glass leaning out under a pale grey crown, and what listens and looks on the roof.
function tower(m) {
  const near = m.level > 2, [a, b, p, q] = [24.2, 28.1, -15.3, -10.8]; box(m, F, a, b, p, q, 38.9, 42.15, RENDER); m.box(F, 23.35, 29, -16.2, -9.9, 42.13, 42.28, FELT, { under: true, back: true }); m.box(F, 29, 29.65, -14.6, -11.6, 42.13, 42.28, FELT, { under: true, back: true });
  const ring = (d, y, e = d) => [[a - d, p - e, y], [b + d, p - e, y], [b + d, q + e, y], [a - d, q + e, y]], A = ring(0, 42.28), B = ring(0.02, 43.1), C = ring(0.5, 44.66), D = ring(0.44, 44.64), E = ring(0.66, 45.55), OUT = [[0, -1, 0], [1, 0, 0], [0, 1, 0], [-1, 0, 0]], band = (R, S, look, t = 0) => R.forEach((_, i) => { const k = (i + 1) % 4, [u, o] = OUT[i]; m.flat(F, [R[i], R[k], S[k], S[i]], [u, o, t], look); });
  band(A, B, gloss(0x2c2d31, 'black')); band(B, C, TEAL); band(D, E, of('render', 0xc4c6c6)); m.flat(F, E, [0, 0, 1], FELT); m.flat(F, D, [0, 0, -1], of('render', 0xb4b5b3)); if (m.level > 1) { const n = [4, 4, 4, 4], bar = (g, h, r, l = BLACK) => m.mesh.bar(F.at(...g), F.at(...h), r, l, near ? 8 : 4), part = (R, i, t) => { const k = (i + 1) % 4; return R[i].map((v, j) => v + (R[k][j] - v) * t); };
    for (let i = 0; i < 4; i++) for (let j = 0; j < n[i]; j++) bar(part(B, i, j / n[i]), part(C, i, j / n[i]), j ? 0.04 : 0.07); for (const R of [B, C]) for (let i = 0; i < 4; i++) bar(R[i], R[(i + 1) % 4], 0.06); }
  const walk = (line) => tubeRail(m, F, line.map(([u, o]) => [u, o, 42.28]), { high: 1.15, mid: 0.5, r: 0.024, look: BLACK }); walk([[29, -11.6], [29, -10], [27.15, -10], [25.3, -10], [23.45, -10], [23.45, -11.5], [23.45, -13.05], [23.45, -14.6], [23.45, -16.1], [25.3, -16.1], [27.15, -16.1], [29, -16.1], [29, -14.6], [29.55, -14.6], [29.55, -11.6], [29, -11.6]]);
  const [x, , z] = F.at(26.1, -13, 0); m.mesh.lathe({ x, z, sides: near ? 20 : m.level > 1 ? 12 : 7, rings: [[0.62, 45.5], [0.6, 45.75], [0.5, 46.1], [0.42, 47.1], [0.36, 47.25], [0.01, 47.3]], ...of('render', 0xeff0ee) }); // the white drum
  whipAerial(m, F, 23.75, -11.2, 45.5, 47.5, { r: 0.03, look: WHITE }); whipAerial(m, F, 28.3, -11.3, 45.5, 48.6, { r: 0.03 }); if (m.level > 1) { const rod = (g, h, r = 0.018) => m.mesh.bar(F.at(...g), F.at(...h), r, WHITE, near ? 6 : 4); for (const [u, o] of [[24.1, -11.2], [24.8, -11.2], [27.8, -11.1], [28.5, -11.9], [28.4, -14.9], [23.9, -14.9]]) { rod([u, o, 45.5], [u, o, 46.25]); rod([u - 0.35, o, 46.05], [u + 0.35, o, 46.05], 0.014); rod([u - 0.25, o, 46.22], [u + 0.25, o, 46.22], 0.014); } m.box(F, 27.5, 28.2, -12.4, -11.8, 45.5, 45.95, WHITE); rod([27.9, -7.5, 38.9], [28.5, -7.3, 39.55], 0.03); }
  // the tall lamp post behind, over the apron, its head three floodlights
  const M = (o, h, k, l, r) => m.mesh.bar(F.at(38.5, -25, o), F.at(38.5, -25, h), r, GREY, near ? 10 : 5), GREY = { ...gloss(0x8c9296, 'grey'), whole: true }; M(33.5, 44.2, 0, 0, m.level > 1 ? 0.07 : 0.1); m.box(F, 37.5, 39.5, -25.05, -24.95, 44.15, 44.25, GREY, { back: true, under: true }); if (m.level > 0.5) for (const u of [37.6, 38.5, 39.4]) m.box(F, u - 0.22, u + 0.22, -25.2, -24.8, 44.24, 44.5, GREY, { back: true, under: true });
}

const STONEWALL = { hewn: { tones: hexes([0xb9a07c, 0xa88f6d, 0xc6b08c, 0x9a8262, 0xb39c80]), mortar: of('concrete', 0xb7a88c), size: [0.34, 0.17], joint: 0.014, pale: 0.1, cell: 0.14 }, stone: { look: of('coursed', 0xb09a78) }, look: of('coursed', 0xb09a78) };
// The car park before it: the minibuses drawn up nose out, the round stone terrace with its tables, and the fences down the field.
function forecourt(m) {
  marks('vans').forEach(([x, z, y], i) => minibus(m, LAND, x, z, y, { turn: Math.PI - [0.24, 0.3, 0.22, 0.2, 0.26][i], look: i === 3 ? gloss(0x27324a, 'navy') : gloss(0xeceeee), long: [5.7, 5.5, 5.6, 5.0, 5.6][i], high: i === 3 ? 2.35 : 2.55 }));
  const R = Array.from({ length: 13 }, (_, i) => { const t = (70 + i * 20) * (Math.PI / 180); return [1770.5 + 4.25 * Math.cos(t), -392.4 + 4.25 * Math.sin(t), 35.0]; }); beddedWall(m, LAND, R, { foot: 33.0, wide: 0.42, face: STONEWALL, caps: [0xb7a586, 0xa8967a, 0xc2b294], seed: 4 }); beddedWall(m, LAND, [[1772.6, -383.2, 34.95], [1776.8, -384.1, 34.95]], { foot: 33.1, wide: 0.42, face: STONEWALL, caps: [0xb7a586, 0xa8967a], seed: 9 });
  const fence = (name, more) => postAndRail(m, LAND, marks(name), { seed: name.length, ...more }); fence('fence low', { ends: [true, true] }); fence('fence up', { side: 1 }); fence('fence park', { tones: [0x8d8474, 0x7d7566, 0x9a9180] }); fence('fence terrace', { rails: 2, tones: [0x8d8474, 0x7d7566] }); fence('ramp', { tones: [0xd9d5ca, 0xcfcabd], gap: 1.5 });
  for (const [x, z, y] of marks('tables')) picnicTable(m, LAND, x, z, y); marks('lamps').forEach(([x, z, y]) => { if (m.level < 1) return; m.box(LAND, x - 0.06, x + 0.06, z - 0.06, z + 0.06, y - 0.2, y + 2.1, PALE, { back: true }); m.box(LAND, x - 0.13, x + 0.13, z - 0.13, z + 0.13, y + 2.1, y + 2.4, WHITE, { back: true, under: true }); });
  const [[x, z, y]] = marks('notice'); if (m.level > 0.5) { const g = new Frame(x, z, 0, 1); for (const u of [-0.45, 0.45]) m.box(g, u - 0.05, u + 0.05, -0.05, 0.05, y - 0.3, y + 1.9, WHITE, { back: true }); m.box(g, -0.5, 0.5, 0.05, 0.09, y + 0.5, y + 1.85, WHITE, { back: true, under: true }); m.box(g, -0.42, 0.42, 0.09, 0.095, y + 0.58, y + 1.2, gloss(0x2a4f8f, 'blue')); }
}

// The flat-roofed hut below the car park.
function hut(m) {
  const K = new Frame(1748.8, -415, -0.0886, 0.996); // u from its north corner to the south along the front, o out to the west
  m.box(K, 0, 4.5, -6.4, 0, 31.2, 34.35, PALE, { back: true }); m.box(K, -0.1, 4.6, -6.5, 0.1, 34.35, 34.47, of('concrete', 0xb5b1a8), { back: true, under: true }); m.box(K, 1.35, 3.05, 0, 0.05, 31.75, 33.85, gloss(0x2b3a42, 'navy')); if (m.level > 1) { m.box(K, 2.19, 2.21, 0.05, 0.056, 31.8, 33.8, BLACK); m.box(K, 1.28, 3.12, 0, 0.03, 33.85, 33.95, WHITE); const { g, s } = outward(K, 4.5, 1); lifebuoy(m, g, s * -1.6, 0.05, 32.9, 0.36); }
}

export const AIRPORT = { 72498853: built(hall, blocks, tower, forecourt), 993668553: built(hut) };
