// Council houses of the 1950s at Old Town, St Mary's: three pairs under rolled tiles, each pair's ends rendered white and standing a little proud, its upper floor faced with upright painted boards over a white ground floor, and the bungalow
// between two of them. OpenStreetMap 233166472 and 993655844 (the pale grey pair, A), 993655843 and 233166480 (the red pair, R), 233134944 and 993655845 (the white pair, C), 233134939 (the bungalow, B), 993655847 with 993655846 (the second bungalow with its low link, E).
// Read from P1073 (the fronts, from the road) and P701 (the backs of two, from the field behind), solved together with the laser survey. Each frame's u runs along the front from its north-east end, o out towards the road.
// The three pairs are one design, so what one photograph shows of one pair stands on the others too, mirrored about the party wall. Judged: the red pair's front, the white pair's and the bungalow's backs, the doors in the low links.
import { built, gloss, of, outward } from '../kit/basics.js';
import { ridge } from '../kit.js';
import { Frame } from '../parts.js';
import { lichen, pantiles } from '../recipes.js';
import { boxedWindow, casement, sillsAt } from '../kit/windows.js';
import { openDoorway } from '../kit/windows.js';
import { bargeLine, eaveBoards, fasciaLid, roofCap, solarPanels } from '../kit/roofs.js';
import { uprightBoards } from '../kit/walls.js';
import { paintedStack } from '../kit/chimneys.js';
import { slateLean } from '../kit/porches.js';
import { pipeRun, steelStreetLamp } from '../kit/fittings.js';
import { kerbedPavement } from '../kit/ground.js';
import { flowerpot } from '../kit/furniture.js';
import { grow } from '../kit/planting.js';

export const A = new Frame(1472.37, -214.44, -0.838, 0.5456), B = new Frame(1455.32, -205.63, -0.8307, 0.5568), C = new Frame(1441.67, -202.53, -0.8241, 0.5665), R = new Frame(1486.64, -224.17, -0.8249, 0.5652);
export const FLOOR = { A: 5.14, B: 5.57, C: 5.57, R: 5.12 };
const WHITE = of('render', 0xf0eeea), CREAM = of('render', 0xece8dd), SMOOTH = of('render', 0xf3f2ef), UPVC = gloss(0xf3f4f3), BLACK = gloss(0x23242a, 'black'), SHADE = of('render', 0x4a4844), GREEN = gloss(0x2f6a55), PALE = gloss(0xc7d6cb), CONCRETE = of('concrete', 0xa19c90);
const TILES = { clay: [0x554f48, 0x4b4640, 0x5e5750, 0x46423d, 0x655d54], growth: [0x7f6a3c, 0x746140, 0x876f42, 0x6c6149, 0x6b6656], under: 0x24211e, wide: 0.2, gauge: 0.34 }, CREST = of('concrete', 0x6d6146);
const GREY = [0xdde1e0, 0xe1e4e3, 0xd8dddd], OLDGREY = [0xa9aaa6, 0xb3b4af, 0x9d9f9c, 0xb9b8b1], RED = [0x85352a, 0x8c392d, 0x7e3227], PURE = [0xeceef0, 0xe6e9eb, 0xf1f2f3];
const boards = (tones, vary = 0.05) => { const l = of('render', tones[0]); return { tones, look: l, joint: { ...of('render', tones[0]), color: l.color.map((v) => v * 0.45) }, vary, uneven: 0.7, gap: 0.005, wide: 0.24 }; };

const LONG = 6, D = 8.8, FIN = 0.13, FACE = -0.2, JETTY = 2.23, HEAD = 4.87, EAVE = 5.04, TOP = 7.7, MID = -4.4, EDGE = 0.1, FALL = (TOP - EAVE) / (EDGE - MID), at = (o) => TOP - FALL * Math.abs(o - MID);
const gableLine = (s, y) => { const l = [[-D, at(-D)], [MID, TOP], [0, at(0)]].map(([o, h]) => [s * o, h + y - 0.05]); return s < 0 ? l.reverse() : l; };

// The tiles of a stretch a..b of a roof whose ridge runs along u: slopes [[o, rel], ...] from the ridge down; verges: which ends are open to the wind, where the lichen is thickest.
function tiled(m, f, a, b, [mid, top], feet, verges = [0, 0], seed = 1) {
  feet.forEach(([o, y], i) => pantiles(m, f, { u0: a, u1: b, top: [mid, top - 0.03], foot: [o, y - 0.03], ...TILES, grown: lichen({ ridge: 0.8, all: 0.04, left: 0.3 * verges[0], right: 0.3 * verges[1], long: b - a, seed: seed + i }), seed: seed + i * 7.3 }));
  const fall = Math.abs((top - feet[0][1]) / (mid - feet[0][0])); if (m.level > 1) ridge(m, f, a, b, mid, top + 0.05, fall, CREST, { r: 0.11 }); else m.box(f, a, b, mid - 0.1, mid + 0.1, top - 0.05, top + 0.06, CREST, { back: true });
}

// One house of a pair: end 0 is the one from u = 0 to the party wall at 6, end 1 its mirror twin. S: what this house has of its own.
function half(m, f, y, end, S) {
  const some = m.level > 0.5, fine = m.level > 1, near = m.level > 2, U = (a, b) => (end ? [2 * LONG - b, 2 * LONG - a] : [a, b]), P = (u) => (end ? 2 * LONG - u : u), light = (a, b, c, d, style, more) => casement(...U(a, b), y + c, y + d, style, more);
  const { g, s } = outward(f, P(0), end ? 1 : -1), bars = S.bars ? { grid: [2, 2], head: [2, 1] } : {}, two = { split: [0.5], vent: [0.72, 0.72], ...bars, ...(S.blinds && { net: 'full' }) }, one = { split: [], vent: [0.72] }, paint = boards(S.front), behind = boards(S.back ?? S.front, S.back ? 0.16 : 0.05);
  // the ends, white, as thick as they stand before the boards; the wall between the houses only where it could be seen through
  const ends = some ? [[-4.85, -4.0], [-2.3, -1.45]].map(([p, q]) => casement(Math.min(s * p, s * q), Math.max(s * p, s * q), y + 3.55, y + 4.8, one, { deep: 0.1 })) : [], end0 = s < 0 ? [0, D] : [-D, 0];
  m.wall(g, { u0: end0[0], u1: end0[1], y0: y - 0.7, top: gableLine(s, y), look: S.gable ?? WHITE, holes: ends }); sillsAt(m, g, 0, ends, UPVC, 0.05);
  const [a, b] = U(0, FIN), [c, d] = U(FIN, LONG); for (const [o, n] of [[0, 1], [-D, -1]]) m.flat(f, [[a, o, y - 0.7], [b, o, y - 0.7], [b, o, y + HEAD], [a, o, y + HEAD]], [0, n, 0], S.gable ?? WHITE);
  const inner = P(FIN); if (some) for (const [o, p] of [[FACE, 0], [-D, -D - FACE]]) m.flat(f, [[inner, o, y - 0.7], [inner, p, y - 0.7], [inner, p, y + HEAD], [inner, o, y + HEAD]], [end ? -1 : 1, 0, 0], WHITE);
  if (m.level <= 1) { const h = f.across(LONG, 0, end ? -1 : 1), q = end ? 1 : -1; m.wall(h, { u0: q < 0 ? 0 : -D, u1: q < 0 ? D : 0, y0: y - 0.7, top: gableLine(q, y), look: WHITE }); }
  // the front
  const up = [light(2.88, 4.88, 3.47, 4.8, two, { ajar: S.ajar ?? false })], slit = some ? [light(1.03, 1.95, 1.84, 2.18, { split: [], vent: [0] }, { frame: 0.035, deep: 0.05 })] : [];
  m.wall(f, { u0: c, u1: d, o: FACE, y0: y - 0.7, top: [[c, y + JETTY], [d, y + JETTY]], look: SMOOTH, holes: slit }); uprightBoards(m, f, { u0: c, u1: d, o: FACE + 0.02, y0: y + JETTY - 0.03, top: [[c, y + HEAD], [d, y + HEAD]], holes: up, ...paint, seed: S.seed });
  const bay = U(2.83, 4.85), c0 = (bay[0] + bay[1]) / 2, rails = [y + 0.97, y + 1.86], thin = S.bars ? [[bay[0], c0], [c0, bay[1]]].flatMap(([a, b]) => [[(a + b) / 2, y + 0.45, y + 2.2, true], [a, b, y + 1.42]]) : []; boxedWindow(m, f, { u0: bay[0], u1: bay[1], y0: y + 0.43, y1: y + 2.24, o: FACE, out: 0.33, rails, bars: thin, seed: S.seed * 11 });
  // the back
  const B = f.back(0, 0), M = (h) => ({ ...h, u0: -h.u1, u1: -h.u0 }), ups = [light(0.95, 2.05, 3.5, 4.8, one), light(3.35, 5.4, 3.5, 4.8, two)].map(M), leaf = { ...light(5.05, 5.9, 0.1, 2.08, 'door'), leaf: 'half', paint: S.door ?? GREEN, panes: [1, 1], step: true, deep: 0.05 }, low = [leaf, light(3.3, 4.8, 0.95, 2.05, { split: [0.5], vent: [0, 0.72] }), light(1.1, 1.95, 1.2, 2.05, { split: [], vent: [0] })].map(M);
  m.wall(B, { u0: -d, u1: -c, o: D + FACE, y0: y - 0.7, top: [[-d, y + JETTY], [-c, y + JETTY]], look: S.gable ?? SMOOTH, holes: some ? low : [] }); uprightBoards(m, B, { u0: -d, u1: -c, o: D + FACE + 0.02, y0: y + JETTY - 0.03, top: [[-d, y + HEAD], [-c, y + HEAD]], holes: ups, ...behind, seed: S.seed + 9 });
  if (some) { for (const [F, o, l, r, H] of [[f, FACE, c, d, up], [B, D + FACE, -d, -c, ups]]) { m.box(F, l, r, o - 0.02, o + 0.055, y + JETTY - 0.07, y + JETTY - 0.03, UPVC, { under: true }); sillsAt(m, F, o + 0.03, H, UPVC, 0.05); } sillsAt(m, B, D + FACE, low.slice(1), UPVC, 0.05); }
  // the roof: tiles, white boards at the eaves, plain verges
  const over = end ? [LONG, 2 * LONG + 0.07] : [-0.07, LONG]; tiled(m, f, ...over, [MID, y + TOP], [[EDGE, y + EAVE], [-D - EDGE, y + EAVE]], end ? [0, 1] : [1, 0], S.seed);
  const edge = gableLine(s, y).map(([u, h]) => [u, h + 0.05]); if (some) bargeLine(m, g, edge, 0.06, 0.09, SHADE);
  for (const [o, w] of [[EDGE - 0.07, 1], [-D - EDGE + 0.07, -1]]) eaveBoards(m, f, over[0] + 0.02, over[1] - 0.02, o, y + EAVE - 0.01, { deep: 0.2, inn: 0.3, look: UPVC, spout: UPVC, way: w });
  paintedStack(m, f, { u: P(2.59), o: MID, y0: y + TOP - 0.6, lead: y + TOP + 0.03, y1: y + 8.76, seed: S.seed });
  roofCap(m, f, P(0.72), -0.45, y + at(-0.45)); if (S.sun) solarPanels(m, f, { u0: S.sun[0], u1: S.sun[1], top: [-D - EDGE + S.sun[3] * 0.861, y + EAVE + S.sun[3] * 0.508], foot: [-D - EDGE + S.sun[2] * 0.861, y + EAVE + S.sun[2] * 0.508], across: 2 });
  // pipes down the corners, front and back
  if (some) { if (S.pipe !== false) pipeRun(m, f, [[P(0.33), EDGE - 0.02, y + EAVE - 0.14], [P(0.3), FACE + 0.06, y + EAVE - 0.42], [P(0.3), FACE + 0.06, y]], S.pipe ?? UPVC); pipeRun(m, f, [[P(0.33), -D - EDGE + 0.02, y + EAVE - 0.14], [P(0.3), -D - FACE - 0.06, y + EAVE - 0.42], [P(0.3), -D - FACE - 0.06, y]], UPVC); if (fine) m.box(f, ...U(0.58, 0.74), FACE, FACE + 0.06, y + 2.27, y + 2.38, UPVC, { under: true }); }
  // the porch over the door in the end wall
  const q = (p, r) => [Math.min(s * p, s * r), Math.max(s * p, s * r)], [p0, p1] = q(-2.5, -1.05), [d0, d1] = q(-2.17, -1.4), entry = { u0: d0, u1: d1, y0: y + 0.12, y1: y + 2.07, style: 'door', leaf: 'half', panes: [1, 1], paint: S.entry ?? GREEN, deep: 0.06, sill: false };
  slateLean(m, g, { u0: p0, u1: p1, out: 1.1, y0: y - 0.7, eave: y + 2.17, top: y + 2.62, look: WHITE, front: some ? [entry] : [], edge: gloss(0x8fa39a), seed: S.seed }); if (near && S.step !== false) m.box(g, d0 - 0.15, d1 + 0.15, 1.1, 1.45, y - 0.3, y + 0.09, CONCRETE);
}

// The low roof that joins two houses, or its half: a..b along u, o0 its front, o1 its back, all under one small ridge. open: which of its two ends is left open to a house or to its other half.
function link(m, f, y, { a, b, o0, o1, mid = (o0 + o1) / 2, eave, top, door, more = [], back = [], shut = [], seed = 1 }) {
  const some = m.level > 0.5, H = some && door ? [{ u0: door[0], u1: door[1], y0: y + 0.08, y1: y + 2.1, style: 'door', leaf: 'glazed', paint: GREEN, panes: [1, 2], deep: 0.05, sill: false }, ...more] : [], W = f.back(0, 0);
  m.wall(f, { u0: a, u1: b, o: o0, y0: y - 0.7, top: [[a, y + eave], [b, y + eave]], look: SMOOTH, holes: H }); m.wall(W, { u0: -b, u1: -a, o: -o1, y0: y - 0.7, top: [[-b, y + eave], [-a, y + eave]], look: SMOOTH, holes: some ? back.map((h) => ({ ...h, u0: -h.u1, u1: -h.u0 })) : [] });
  for (const u of m.level <= 1 ? [a, b] : shut) { const w = u === a ? -1 : 1, { g, s } = outward(f, u, w), line = [[o1, eave], [mid, top - 0.05], [o0, eave]].map(([o, h]) => [s * o, y + h]); m.wall(g, { u0: Math.min(s * o0, s * o1), u1: Math.max(s * o0, s * o1), y0: y - 0.7, top: s < 0 ? line.reverse() : line, look: WHITE }); }
  tiled(m, f, a, b, [mid, y + top], [[o0 + 0.15, y + eave + 0.05], [o1 - 0.15, y + eave + 0.05]], [0, 0], seed); for (const [o, w] of [[o0 + 0.1, 1], [o1 - 0.1, -1]]) eaveBoards(m, f, a, b, o, y + eave + 0.03, { deep: 0.15, inn: 0.16, look: UPVC, spout: UPVC, way: w });
}

// The bungalow: its front set back under the eave at the north-east end, the door under a run of the same roof, a strip of three lights beside it; and the low link that joins it to the white pair.
const BL = 7.74, BD = 8.2, BE = 2.47, BT = 4.96, BM = -4.1, BF = (BT - BE) / (0.1 - BM), bat = (o) => BT - BF * Math.abs(o - BM), IN = -1.15, MAIN = -0.06;
// P, for the second of its kind: leaf, its front door; strip, the windows beside it; hood, from where to where the roof runs on over the door; eaves, the gutters beside that; stack: whether it has a chimney; beside: what joins it, in place of the low link; open: the corner set back is open at the end too.
function bungalow(m, f = B, y = FLOOR.B, P = {}) {
  const [h0, h1] = P.hood ?? [2.88, 4.37], some = m.level > 0.5, fine = m.level > 1, near = m.level > 2, L = f.across(0, 0, -1), Rr = f.across(BL, 0, 1), W = f.back(0, 0), list = (l) => (some ? l : []), line = [[-BD, bat(-BD)], [BM, BT], [0, bat(0)]].map(([o, h]) => [o, y + h - 0.05]), turned = line.map(([o, h]) => [-o, h]).reverse(), head = y + BE - 0.06;
  if (P.open) { m.wall(L, { u0: -BD, u1: IN, y0: y - 0.7, top: [...line.slice(0, 2), [IN, y + bat(IN) - 0.05]], look: WHITE }); m.wall(L, { u0: IN, u1: 0, y0: head, top: [[IN, y + bat(IN) - 0.05], line[2]], look: WHITE }); } else m.wall(L, { u0: -BD, u1: 0, y0: y - 0.7, top: line, look: WHITE });
  m.wall(Rr, { u0: 0, u1: BD, y0: y - 0.7, top: turned, look: WHITE });
  const room = P.room ?? [casement(1.2, 2.75, y + 1.2, y + 2.3, { split: [0.5], vent: [0, 0.72] })], strip = P.strip ?? [casement(4.55, 7.1, y + 1.33, y + 2.28, { split: [0.335, 0.665], vent: [0.72, 0, 0.72] })], leaf = P.leaf ?? [{ u0: 3.4, u1: 4.12, y0: y + 0.1, y1: y + 2.12, style: 'door', leaf: 'half', panes: [1, 1], paint: PALE, deep: 0.05, sill: false }];
  if (!P.open) m.flat(f, [[0, 0, y - 0.7], [0.2, 0, y - 0.7], [0.2, 0, head], [0, 0, head]], [0, 1, 0], WHITE); if (!P.open) m.flat(f, [[0.2, 0, y - 0.7], [0.2, IN, y - 0.7], [0.2, IN, head], [0.2, 0, head]], [1, 0, 0], WHITE); m.flat(f, [[3.1, MAIN, y - 0.7], [3.1, IN, y - 0.7], [3.1, IN, head], [3.1, MAIN, head]], [-1, 0, 0], SMOOTH);
  m.wall(f, { u0: P.open ? 0 : 0.2, u1: 3.1, o: IN, y0: y - 0.7, top: [[P.open ? 0 : 0.2, head], [3.1, head]], look: SMOOTH, holes: list(room) }); m.wall(f, { u0: 3.1, u1: BL, o: MAIN, y0: y - 0.7, top: [[3.1, head], [BL, head]], look: SMOOTH, holes: [...strip, ...list(leaf)].sort((p, q) => p.u0 - q.u0) }); sillsAt(m, f, MAIN, strip, UPVC, 0.05); sillsAt(m, f, IN, room, UPVC, 0.05);
  if (some) { m.flat(f, [[0.2, IN, head], [3.1, IN, head], [3.1, 0, head], [0.2, 0, head]], [0, 0, -1], UPVC); m.flat(f, [[0.2, IN, y + 0.06], [3.1, IN, y + 0.06], [3.1, 0, y + 0.06], [0.2, 0, y + 0.06]], [0, 0, 1], CONCRETE); m.flat(f, [[0.2, 0, y - 0.7], [3.1, 0, y - 0.7], [3.1, 0, y + 0.06], [0.2, 0, y + 0.06]], [0, 1, 0], SMOOTH); }
  const rear = list([casement(1.0, 2.6, y + 1.05, y + 2.1, { split: [0.5], vent: [0.72, 0.72] }), { u0: 3.5, u1: 4.3, y0: y + 0.1, y1: y + 2.1, style: 'door', leaf: 'half', panes: [1, 1], paint: PALE, deep: 0.05, sill: false }, casement(5.2, 6.8, y + 1.05, y + 2.1, { split: [0.5], vent: [0.72, 0.72] })]).map((h) => ({ ...h, u0: -h.u1, u1: -h.u0 }));
  m.wall(W, { u0: -BL, u1: 0, o: BD, y0: y - 0.7, top: [[-BL, head], [0, head]], look: SMOOTH, holes: rear });
  tiled(m, f, -0.07, BL + 0.07, [BM, y + BT], [[0.1, y + BE], [-BD - 0.1, y + BE]], [1, 1], 41); if (some) { bargeLine(m, L, line.map(([u, h]) => [u, h + 0.05]), 0.06, 0.09, SHADE); bargeLine(m, Rr, turned.map(([u, h]) => [u, h + 0.05]), 0.06, 0.09, SHADE); }
  for (const [a, b] of [[-0.05, h0], [h1, BL + 0.05]]) eaveBoards(m, f, a, b, 0.04, y + BE, { deep: 0.2, inn: 0.24, look: UPVC, spout: UPVC }); eaveBoards(m, f, -0.05, BL + 0.05, -BD - 0.04, y + BE, { deep: 0.2, inn: 0.24, look: UPVC, spout: UPVC, way: -1 });
  // the roof run on over the door, on a thin edge
  pantiles(m, f, { u0: h0, u1: h1, top: [0.06, y + BE + 0.0], foot: [0.52, y + BE + 0.06 - 0.46 * BF], ...TILES, grown: lichen({ ridge: 0, all: 0.04 }), seed: 3 }); if (some) { eaveBoards(m, f, h0 + 0.02, h1 - 0.02, 0.5, y + 2.24, { deep: 0.12, inn: 0.1, look: UPVC, spout: BLACK }); m.flat(f, [[h0 + 0.02, MAIN, y + 2.2], [h1 - 0.02, MAIN, y + 2.2], [h1 - 0.02, 0.48, y + 2.12], [h0 + 0.02, 0.48, y + 2.12]], [0, 0, -1], UPVC); for (const [u, w] of [[h0 + 0.02, -1], [h1 - 0.02, 1]]) m.flat(f, [[u, MAIN, y + 2.14], [u, 0.5, y + 2.12], [u, 0.5, y + 2.24], [u, MAIN, y + 2.5]], [w, 0, 0], UPVC); }
  if (some) { pipeRun(m, f, [[h0 + 0.39, 0.5, y + 2.1], [h0 + 0.39, MAIN + 0.06, y + 1.92], [h0 + 0.39, MAIN + 0.06, y]], BLACK); if (P.stack !== false) pipeRun(m, f, [[5.7, -5.6, y + bat(-5.6) - 0.1], [5.7, -5.6, y + 6.0]], UPVC, 0.05); } if (near) m.box(f, leaf[0].u0 - 0.2, leaf[0].u1 + 0.18, MAIN, 0.55, y - 0.3, y + 0.07, CONCRETE);
  if (P.stack !== false) paintedStack(m, f, { u: 5.33, o: BM, y0: y + BT - 0.55, lead: y + BT + 0.03, y1: y + 5.98, w: 0.72, l: 0.6, seed: 8 }); roofCap(m, f, ...(P.cap ?? [3.9, -0.5]), y + bat(P.cap?.[1] ?? -0.5)); if (P.beside) { P.beside(m, f, y); return; }
  link(m, f, y, { a: BL, b: 13.07, o0: -0.25, o1: -4.1, eave: 2.4, top: 3.45, door: [8.05, 8.66], more: [casement(8.72, 9.1, y + 0.3, y + 2.1, { split: [], vent: [0] }, { paint: GREEN }), casement(12.1, 12.8, y + 0.25, y + 2.1, { split: [], vent: [0.5] }, { paint: GREEN })], back: [{ u0: 9.2, u1: 10.0, y0: y + 0.1, y1: y + 2.08, style: 'door', leaf: 'boards', paint: GREEN, deep: 0.05, sill: false }, casement(11, 12.2, y + 1.1, y + 2.05, { split: [0.5], vent: [0, 0.72] })], seed: 51 });
  // white stones and a pot or two by the door, and the fence of level boards between this house and the grey pair
  if (fine) for (const [u, o, k] of [[4.6, 0.3, 0.45], [5.1, 0.28, 0.35]]) flowerpot(m, f, u, o, y - 0.03, k);
  grow(m, 'launcestonbungalow');
}

// The second bungalow of the same kind, beyond the white pair (P1073's middle, over the lawn): two glazed doors, one of them in the corner set back, which is open at the end too, one tall dark window, a low link with its ridge nearer the front, and beyond that a white flat-roofed store with two dark openings.
// Read off P1073, the roofs and the depth from the survey, which finds no chimney on it. The blue car beside the store is left out. Judged: its back, the link's back and what the store's openings lead to.
export const E = new Frame(1429.95, -194.35, -0.843, 0.538);
const E1 = 11.25, E2 = 16.25, EBACK = -5.3, ETOP = 2.2;
function beside(m, f, y) {
  link(m, f, y, { a: BL, b: E1, o0: -0.2, o1: -8.2, mid: -3.25, eave: 2.38, top: 3.95, shut: [E1], back: [casement(8.6, 10.2, y + 1.05, y + 2.05, { split: [0.5], vent: [0, 0.72] })], seed: 57 });
  const some = m.level > 0.5, W = f.back(0, 0), End = f.across(E2, 0, 1), head = y + ETOP - 0.1, top = (a, b) => [[a, head], [b, head]], ways = [[E1 + 0.12, E1 + 1.1], [15.1, 16.05]].map(([u0, u1]) => ({ u0, u1, y0: y + 0.02, y1: y + 2.0, style: null }));
  m.wall(f, { u0: E1, u1: E2, o: -0.1, y0: y - 0.7, top: top(E1, E2), look: WHITE, holes: some ? ways : [] }); if (some) for (const h of ways) openDoorway(m, f, -0.1, h, { frame: UPVC });
  m.wall(W, { u0: -E2, u1: -E1, o: -EBACK, y0: y - 0.7, top: top(-E2, -E1), look: WHITE }); m.wall(End, { u0: 0.1, u1: -EBACK, y0: y - 0.7, top: top(0.1, -EBACK), look: WHITE }); fasciaLid(m, f, { u0: E1, u1: E2 + 0.12, o0: EBACK - 0.12, o1: 0.12, y: y + ETOP + 0.05, deep: 0.33, look: UPVC });
  if (some) pipeRun(m, f, [[BL + 0.12, -0.06, y + 2.3], [BL + 0.12, -0.14, y + 2.1], [BL + 0.12, -0.14, y]], BLACK); if (m.level > 1) { for (const [u, k] of [[5.5, 0.35], [6.0, 0.45], [7.35, 0.5]]) flowerpot(m, f, u, 0.35, y - 0.02, k); } grow(m, 'launcestonsecond');
}
const second = (m) => { const y = 5.55; bungalow(m, E, y, { open: true, hood: [3.05, 5.75], stack: false, cap: [1.8, -1.3], beside: () => {}, leaf: [{ u0: 4.35, u1: 5.1, y0: y + 0.1, y1: y + 2.14, style: 'door', leaf: 'half', panes: [1, 1], paint: UPVC, deep: 0.05, sill: false }], room: [casement(0.6, 1.8, y + 1.2, y + 2.3, { split: [0.5], vent: [0, 0.72] }), { u0: 2.25, u1: 2.98, y0: y + 0.1, y1: y + 2.3, style: 'door', leaf: 'half', panes: [1, 1], paint: UPVC, deep: 0.05, sill: false }], strip: [casement(5.95, 6.5, y + 0.85, y + 2.3, { split: [], vent: [0.72] })] }); };

// The flat-roofed room built on behind the white pair's first house: only the map and the survey have it.
function builtOn(m) {
  const f = C, y = FLOOR.C, o0 = -D - FACE - 0.02, o1 = -11.3, top = y + 2.75, some = m.level > 0.5, W = f.back(0, 0), L = f.across(0.5, 0, -1), Rr = f.across(4.7, 0, 1), cap = of('render', 0x8c8d89), H = some ? [{ ...casement(-4.0, -2.0, y + 1.0, y + 2.2, { split: [0.5], vent: [0.72, 0.72] }) }] : [];
  m.wall(W, { u0: -4.7, u1: -0.5, o: -o1, y0: y - 0.7, top: [[-4.7, top], [-0.5, top]], look: SMOOTH, holes: H }); m.wall(L, { u0: o1, u1: o0 + 0.1, y0: y - 0.7, top: [[o1, top], [o0 + 0.1, top]], look: WHITE }); m.wall(Rr, { u0: -o0 - 0.1, u1: -o1, y0: y - 0.7, top: [[-o0 - 0.1, top], [-o1, top]], look: WHITE });
  m.box(f, 0.4, 4.8, o1 - 0.1, o0 + 0.1, top - 0.02, top + 0.12, cap, { under: true, back: true }); sillsAt(m, W, -o1, H, UPVC, 0.05);
}

// The tar before the grey pair: a pavement of the same tar behind a stone kerb, round two sides of the place where the cars stand, and the lamp at its corner.
const KERB = [[-14, 8.6, 5.46], [-7, 8.6, 5.43], [0, 8.6, 5.39], [2.3, 8.6, 5.4], [2.5, 13, 5.4], [2.1, 17, 5.41], [2.0, 19.6, 5.44], [1.0, 21.3, 5.46], [-0.3, 23.5, 5.48], [-2, 27, 5.5]].map(([u, o, h]) => [u, o, h + 0.1]), BEHIND = [[-14, 7.35, 5.5], [-7, 7.35, 5.47], [0, 7.35, 5.45], [3.5, 7.35, 5.43], [3.65, 13, 5.43], [3.25, 17, 5.45], [3.15, 19.6, 5.48], [2.1, 21.9, 5.5], [0.8, 24.1, 5.52], [-0.9, 27.6, 5.54]].map(([u, o, h]) => [u, o, h + 0.06]);
function road(m) { kerbedPavement(m, A, BEHIND, KERB, { look: of('concrete', 0x6a6865), stone: of('concrete', 0x8f8b84), wide: 0.13 }); steelStreetLamp(m, A.across(3.4, 0, -1), 13.2, 0, 5.43, { high: 6.1, post: gloss(0x9aa0a4, 'grey', 120), head: of('render', 0xb9bcbc) }); }

const BLUE = gloss(0x223f6e, 'navy'), NAVY = gloss(0x1b2f60, 'navy'), LOW = { eave: 2.3, top: 3.25, o0: -4.35, o1: -8.75 };
const green = (a, b, y) => [casement(a, b, y + 1.2, y + 2.05, { split: [], vent: [0.5] }, { paint: GREEN })];
const greyFirst = (m) => { const y = FLOOR.A; half(m, A, y, 0, { front: GREY, back: OLDGREY, gable: CREAM, seed: 1, ajar: 0, pipe: false, door: BLUE, sun: [1.5, 3.7, 2.45, 4.1] }); if (m.level > 0.5) pipeRun(m, A, [[-0.06, EDGE, y + EAVE - 0.1], [-0.07, -0.25, y + EAVE - 0.35], [-0.07, -0.25, y]], BLACK); link(m, A, y, { ...LOW, a: -2.78, b: 0, shut: [-2.78], door: [-1.0, -0.2], more: green(-2.3, -1.6, y), seed: 61 }); road(m); if (m.level > 1) { for (const [u, c] of [[-0.45, 0x2f3236], [-1.1, 0x35503f]]) bin(m, A, u, -0.5, y, c); } };
const greySecond = (m) => { half(m, A, FLOOR.A, 1, { front: GREY, back: OLDGREY, seed: 2, bars: true, blinds: true, door: BLUE }); fence(m); };
const redFirst = (m) => half(m, R, FLOOR.R, 0, { front: RED, seed: 3, door: UPVC, sun: [2.9, 4.7, 2.1, 3.8] }), redSecond = (m) => { const y = FLOOR.R; half(m, R, y, 1, { front: RED, seed: 4, door: UPVC }); link(m, R, y, { ...LOW, a: 12, b: 14.78, shut: [14.78], door: [12.2, 13.0], more: green(13.6, 14.3, y), seed: 62 }); };
const whiteFirst = (m) => { const y = FLOOR.C; half(m, C, y, 0, { front: PURE, seed: 5, pipe: BLACK, entry: NAVY }); builtOn(m); if (m.level > 1) for (const [u, k] of [[0.7, 0.55], [2.0, 0.45], [2.6, 0.55], [5.3, 0.5]]) flowerpot(m, C, u, 0.35, y - 0.02, k); grow(m, 'launcestonwhite'); };
const whiteSecond = (m) => { half(m, C, FLOOR.C, 1, { front: PURE, seed: 6 }); if (m.level > 1) flowerpot(m, C, 10.3, 0.35, FLOOR.C - 0.02, 0.55); };
// a wheeled bin by the end door, and the fence of level boards that shuts off the back gardens between the grey pair and the bungalow
function bin(m, f, u, o, y, hex) { const l = gloss(hex, 'grey', 150); m.box(f, u - 0.25, u + 0.25, o - 0.28, o + 0.25, y + 0.06, y + 0.95, l, { back: true }); m.box(f, u - 0.28, u + 0.28, o - 0.32, o + 0.29, y + 0.95, y + 1.03, l, { back: true, under: true }); }
function fence(m) { const y = FLOOR.A, n = 11; if (m.level <= 1) { m.box(A, 12.05, 17.3, -4.13, -3.87, y, y + 1.77, of('boards', 0x8a7461), { back: true }); return; } for (let i = 0; i < n; i++) for (const s of [1, -1]) m.box(s > 0 ? A : A.back(0, 0), ...(s > 0 ? [12.05, 17.3] : [-17.3, -12.05]), s > 0 ? -4.0 : 3.98, s > 0 ? -3.98 : 4.0, y + 0.05 + i * 0.155, y + 0.19 + i * 0.155, of('boards', [0x8a7461, 0x7d6857, 0x94806b][i % 3])); for (let u = 12.1; u < 17.4; u += 1.73) m.box(A, u - 0.05, u + 0.05, -4.1, -3.9, y - 0.3, y + 1.8, of('boards', 0x75624f), { back: true }); }

export const LAUNCESTON_CLOSE = { 233166472: built(greyFirst), 993655844: built(greySecond), 993655843: built(redFirst), 233166480: built(redSecond), 233134944: built(whiteFirst), 993655845: built(whiteSecond), 233134939: built((m) => bungalow(m)), 993655847: built(second), 993655846: built((m) => beside(m, E, 5.55)) };
