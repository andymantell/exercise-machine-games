// The old stone barn at the east end of Porthcressa promenade, once the fire station, with its glass-fronted extension (OpenStreetMap 1569475121), and the cafe Dibble & Grub with the white shed beside it (232912392).
// Read from P1151 (the newest, close up), P1603 and P466 (older, along the front and from the sea) and P1430 (the roofs, from the hill behind), solved together with the laser survey (photo-tools/house). The barn is 6.45 m wide, not the map's 7.7: the rest is the extension.
// u runs along the front from left to right as seen from the beach, from the barn's corner; o out to the beach; heights are above mean sea level. Ground, paths: tools/scenery/own/dibbleandgrub.json.
// Judged, for no photograph shows them: the barn's north end and back, the extension's east side and back, the backs of cafe and shed: left without openings. Left out: the ducks and their bowl.
import { Frame } from '../parts.js';
import { block, corrugated, glazing } from '../kit.js';
import { lichen } from '../recipes.js';
import { built, edged, gloss, hexes, landTable, of, outward } from '../kit/basics.js';
import { browLamp, dishAt, festoon } from '../kit/fittings.js';
import { lettering } from '../kit/lettering.js';
import { bowBench, scrollTable } from '../kit/furniture.js';
import { drainCover, gravel, roadLine } from '../kit/ground.js';
import { hopperPipe, tubeRail } from '../kit/metal.js';
import { bargeLine, capTiles, eaveBoards, halfHip, livingRoof, slateSlope } from '../kit/roofs.js';
import { bigQuoins, laidWall, levelBoards, post, sheetGable, wallCrack, wallFace, wallFlank, wallRear } from '../kit/walls.js';
import { casement } from '../kit/windows.js';

const F = new Frame(476.109, -416.493, 0.9118, 0.4106), W = 6.45, N = -18, FOOT = 5.0, GROUND = 5.6, EAVE = 9.18, RIDGE = 12.37, MID = W / 2, OVER = 0.25, HIP = 10.94;
const WHITE = gloss(0xf0f1ee), BLACK = gloss(0x24262a, 'black'), LIME = of('render', 0xd9d8d2), SILVER = of('boards', 0x8d8676), CEDAR = of('boards', 0x80543a), LEAD = of('concrete', 0x7b7c7a), SLATE = of('slate', 0x3f4448), ZINC = gloss(0x8b9196, 'grey'), DARK = of('boards', 0x3c3d3e), DUSK = gloss(0x1b2023, 'black'), STEEL = gloss(0x8f9294, 'grey');
// warm granite, squared by hand, flush in pale pointing; the corner's big stones paler
const WORN = { tones: hexes([0xa08e78, 0x8f7f6c, 0xae9c86, 0x867a6c, 0xa5917a, 0x988d80, 0xb3a18b, 0x8b7c6d, 0x7f766c]), far: of('coursed', 0x988873), mortar: of('concrete', 0xa09481), high: [0.13, 0.3], long: [1.0, 2.3], slips: 0.5, joint: 0.014, out: 0.01, grow: 0.008, pale: 0.28, moss: 0.02, cell: 0.1, fit: true }, STONE = { tones: hexes([0xa39078, 0x95836d, 0xb09d84, 0x8b7c6b, 0xa8947a, 0x9b8f80, 0xb5a087, 0x8f806f]), look: of('coursed', 0x9d8b75), mortar: of('concrete', 0x9b8f7e), high: [0.14, 0.32], long: [0.18, 0.55], rag: 0.03, joint: 0.004, swell: 0.005, rough: 0.008, split: 0.4, vary: 0.22 }, CORNER = hexes([0xac9d88, 0x9d8f7c, 0xb5a893, 0xa4947f]);
const SLATES = { slate: [0x4a4d51, 0x4f5255, 0x45484c, 0x535557], growth: [0xa08236, 0x706c58, 0xa5873a, 0x80734c], thick: 0.022, vary: 0.16 }, CAPS = { tones: [0x85583c, 0x7c523a, 0x8c603f], grown: [0x8f6a39, 0x86613a, 0x98713d], much: 0.5, r: 0.12 };

// The barn: rubble walls, grey boards over the old engine doors on its west side, a slate roof hipped to the beach and half hipped behind.
function barn(m) {
  const near = m.level > 2, head = EAVE - 0.05, sill = { ledge: SLATE, deep: 0.3 };
  wallFace(m, F, { u0: 0, u1: W, y0: FOOT, top: [[0, head], [W, head]], holes: [casement(2.5, 3.8, 5.85, 7.55, { split: [0.5] }, sill), casement(2.8, 3.55, 8.13, 8.97, { split: [] }, { ...sill, frame: 0.09 })], worn: WORN, seed: 3 });
  const ends = [[N, head], [0, head]]; wallFlank(m, F, 0, -1, { o0: N, o1: -3.45, y0: near ? 8 : FOOT, top: [[N, head], [-3.45, head]], stone: STONE, seed: 5 }); wallFlank(m, F, 0, -1, { o0: -3.45, o1: 0, y0: FOOT, top: [[-3.45, head], [0, head]], worn: WORN, seed: 6 });
  wallFlank(m, F, W, 1, { o0: N, o1: -12.9, y0: FOOT, top: [[N, head], [-12.9, head]], stone: STONE, seed: 7 }); wallFlank(m, F, W, 1, { o0: -12.9, o1: 0, y0: FOOT, top: ends.map(([o, y]) => [Math.max(o, -12.9), y]), look: STONE.look });
  const e = ((HIP - EAVE) * (MID + OVER)) / (RIDGE - EAVE); wallRear(m, F, { u0: 0, u1: W, o: N, y0: FOOT, top: [[0, head], [e - OVER, HIP - 0.05], [W + OVER - e, HIP - 0.05], [W, head]], stone: STONE, seed: 9 });
  if (m.level > 1) { bigQuoins(m, F, 0, 0, 1, -1, FOOT, head - 0.1, CORNER, 4); bigQuoins(m, F, W, 0, -1, -1, FOOT, head - 0.1, CORNER, 8, 0.8); block(m, F, 2.1, 4.1, -0.1, 0.02, 7.56, 7.92, { ...STONE.mortar, color: CORNER[1] }, { c: 0.02 }); }
  // the boards, in a frame, where the doors were
  const { g, s } = outward(F, 0, -1), a = Math.min(s * -3.45, s * -0.55), b = Math.max(s * -3.45, s * -0.55); levelBoards(m, g, { u0: a, u1: b, o: 0.03, y0: GROUND, y1: 8.9, look: SILVER, high: 0.155, seed: 4, vary: 0.24 }); if (m.level > 1) { for (const u of [a, b - 0.07]) m.box(g, u, u + 0.07, 0, 0.065, GROUND, 8.9, SILVER); m.box(g, a, b, 0, 0.07, 8.86, 8.98, SILVER, { under: true }); }
  // the slates
  const { g: h, s: t } = outward(F, 0, 1), run = Math.hypot(MID + OVER, RIDGE - EAVE), knee = (run * (RIDGE - HIP)) / (RIDGE - EAVE), TOP = [-16.58, -3.18], back = (v) => TOP[0] + (N - 0.1 - TOP[0]) * Math.min(1, v / knee), front = (v) => TOP[1] + ((OVER - TOP[1]) * v) / run;
  const gold = (seed, all, ridge) => lichen({ ridge, all, seed, long: 1.6 }), slates = (seed, all = 0.05, ridge = 0.16) => ({ kind: SLATES, gold: gold(seed, all, ridge), seed, wide: 0.29, gauge: 0.2, eave: BLACK, lip: 0.24, trough: false });
  for (const [k, d, way, n, all] of [[g, s, -1, 11, 0.07], [h, t, 1, 12, 0.04]]) { const lo = (v) => d * back(v), hi = (v) => d * front(v), eave = way < 0 ? OVER : W + OVER, top = way < 0 ? -MID : MID; slateSlope(m, k, { top: [top, RIDGE], foot: [eave, EAVE], left: d > 0 ? lo : hi, right: d > 0 ? hi : lo, knees: [knee], ...slates(n, all) }); const p = [d * (N - 0.1), d * OVER].sort((x, y) => x - y); eaveBoards(m, k, ...p, eave, EAVE, { deep: 0.24, inn: 0.27, look: BLACK, spout: STEEL }); }
  { const r = Math.hypot(OVER - TOP[1], RIDGE - EAVE); slateSlope(m, F, { top: [TOP[1], RIDGE], foot: [OVER, EAVE], left: (v) => MID - ((MID + OVER) * v) / r, right: (v) => MID + ((MID + OVER) * v) / r, ...slates(13, 0.03, 0.05) }); eaveBoards(m, F, -OVER, W + OVER, OVER, EAVE, { deep: 0.24, inn: 0.27, look: BLACK, spout: STEEL }); }
  const B = F.back(0, N); halfHip(m, B, [-(W + OVER - e), -(e - OVER)], -MID, HIP, TOP[0] - N, RIDGE, { ...SLATES, wide: 0.29, gauge: 0.2, grown: gold(14, 0.05, 0.1), seed: 14 });
  const up = 0.04, P = [MID, TOP[0], RIDGE + up], Q = [MID, TOP[1], RIDGE + up]; capTiles(m, F, P, Q, { ...CAPS, seed: 2 }); for (const [u, n] of [[-OVER, 3], [W + OVER, 4]]) capTiles(m, F, [u, OVER, EAVE + up], Q, { ...CAPS, seed: n }); for (const [u, n] of [[e - OVER, 5], [W + OVER - e, 6]]) capTiles(m, F, [u, N - 0.05, HIP + up], P, { ...CAPS, seed: n });
  if (m.level > 0.5) for (const [p, q] of [[-12.7, -11.7], [-7.75, -6.8], [-5.2, -4.2]]) m.skylight(h, { u0: Math.min(t * p, t * q), u1: Math.max(t * p, t * q), mid: MID, ridge: RIDGE + 0.03, o: W + OVER, y: EAVE + 0.03, from: 0.16, to: 0.42, sash: BLACK });
  if (near) { block(m, F, 1.72, 2.36, 0, 0.16, 6.62, 6.84, { ...STONE.mortar, color: CORNER[1] }, { c: 0.03 }); block(m, F, 2.1, 2.38, 0, 0.1, 7.06, 7.33, WHITE, { c: 0.015 }); bowBench(m, F, 4.35, 6.05, 0.22, 5.62); festoon(m, g, a, b, 0.09, 7.38, { seed: 3 }); }
}

const roofAt = (u) => 9.34 - 0.16 * (u - 7.05);
// The extension beside it: glass from the ground to a deep grey eave that falls away to the east, a stone pier at its end, stonecrop on its roof.
function extension(m) {
  const X = -0.25, BACK = -13.2, E = 11.88, R = [7.05, 12.3], under = (u) => roofAt(u) - 0.46, box = edged(0.01), pale = of('render', 0xb9b6ae);
  const door = m.level > 1 ? { ...casement(6.62, 7.42, GROUND + 0.05, 7.75, { split: [] }, { frame: 0.1, deep: 0.06 }), ledge: undefined, sill: false } : { u0: 6.62, u1: 7.42, y0: GROUND + 0.05, y1: 7.75, style: 'door', leaf: 'glass', paint: WHITE, frame: WHITE, sill: false, step: false };
  m.wall(F, { u0: 6.45, u1: 8.0, o: X, y0: FOOT, top: [[6.45, 7.95], [8.0, 7.95]], look: pale, holes: [door] }); if (m.level > 1) { m.box(F, 6.45, 8.0, X - 0.6, X, 7.9, 7.97, LEAD, { back: true }); box(m, F, 7.58, 7.84, X, X + 0.02, 7.3, 7.5, WHITE); }
  m.wall(F, { u0: 6.45, u1: 8.0, o: X - 0.55, y0: 7.9, top: [[6.45, roofAt(7.05) - 0.1], [7.05, roofAt(7.05) - 0.1], [8.0, roofAt(8) - 0.1]], look: DARK });
  const posts = [8.83, 9.68, 10.48], A = { u0: 8.0, u1: 11.4 }; glazing(m, F, X, { ...A, y0: GROUND, top: [[A.u0, 7.55], [A.u1, 7.55]], at: posts, rails: [], look: WHITE, w: 0.09, seed: 41 }); glazing(m, F, X, { ...A, y0: 7.55, top: [[A.u0, under(A.u0) + 0.05], [A.u1, under(A.u1) + 0.05]], at: posts, rails: [], look: WHITE, w: 0.08, seed: 43 }); m.wall(F, { u0: A.u0, u1: A.u1, o: X, y0: FOOT, top: [[A.u0, GROUND + 0.02], [A.u1, GROUND + 0.02]], look: of('concrete', 0x8d867b) });
  wallFace(m, F, { u0: 11.4, u1: E, o: X, y0: FOOT, top: [[11.4, under(11.4) + 0.05], [E, under(E) + 0.05]], worn: WORN, seed: 21 }); wallFlank(m, F, E, 1, { o0: -3.2, o1: X, y0: FOOT, top: under(E) + 0.05, worn: WORN, seed: 22 }); wallFlank(m, F, E, 1, { o0: BACK, o1: -3.2, y0: FOOT, top: under(E) + 0.05, look: pale });
  wallRear(m, F, { u0: W, u1: E, o: BACK, y0: FOOT, top: [[W, roofAt(7.05) - 0.1], [E, roofAt(E) - 0.1]], look: pale });
  // the roof: a deep eave of grey panels all round
  const Z = [BACK - 0.2, 0.12], line = [[R[0], roofAt(R[0])], [R[1], roofAt(R[1])]]; livingRoof(m, F, { u0: R[0], u1: R[1], o0: Z[0], o1: Z[1], y: roofAt, seed: 5 }); m.flat(F, [[R[0], Z[0], roofAt(R[0]) - 0.47], [R[1], Z[0], roofAt(R[1]) - 0.47], [R[1], Z[1], roofAt(R[1]) - 0.47], [R[0], Z[1], roofAt(R[0]) - 0.47]], [0, 0, -1], LEAD);
  const B = F.back(0, 0), deep = 0.47, rim = 0.03; bargeLine(m, F, line.map(([u, y]) => [u, y + rim]), Z[1], deep + rim, ZINC); bargeLine(m, B, line.map(([u, y]) => [-u, y + rim]).reverse(), -Z[0], deep + rim, ZINC);
  for (const [u, way] of [[R[1], 1], [R[0], -1]]) { const { g, s } = outward(F, u, way); m.flat(g, [[s * Z[0], 0, roofAt(u) - deep], [s * Z[1], 0, roofAt(u) - deep], [s * Z[1], 0, roofAt(u) + rim], [s * Z[0], 0, roofAt(u) + rim]], [0, 1, 0], ZINC); }
  if (m.level > 2) { for (let u = R[0] + 0.95; u < R[1]; u += 0.95) m.flat(F, [[u - 0.012, Z[1] + 0.004, roofAt(u) - deep], [u + 0.012, Z[1] + 0.004, roofAt(u) - deep], [u + 0.012, Z[1] + 0.004, roofAt(u) + rim], [u - 0.012, Z[1] + 0.004, roofAt(u) + rim]], [0, 1, 0], LEAD); }
  if (m.level > 1) { const at = (u, o) => F.at(u, o, 0), [x, , z] = at(9.9, -3), y = roofAt(9.9); m.mesh.lathe({ x, z, sides: m.level > 2 ? 20 : 8, rings: [[0.5, y - 0.1], [0.5, y + 0.14], [0.45, y + 0.2], [0.34, y + 0.31], [0.18, y + 0.37], [0.001, y + 0.39]], ...gloss(0xbfc8cb) }); const [p, , q] = at(9.4, -4.6); m.mesh.lathe({ x: p, z: q, sides: 8, rings: [[0.07, y], [0.07, y + 0.35], [0.12, y + 0.36], [0.001, y + 0.42]], ...STEEL }); }
}

// The cafe: a low glass front under a deep board of cedar, a white gable looking over it, old sheets on the roof behind.
const MOSSY = of('concrete', 0x5f564c), GROWN = { from: 0.45, color: hexes([0x6f634c])[0] }, V = -3.5;
function cafe(m) {
  const near = m.level > 2, fine = m.level > 1, L = -6.0, T = 8.56, P = [-5.95, 0.0];
  m.wall(F, { u0: L, u1: 0, o: V, y0: FOOT, top: [[L, 6.05], [0, 6.05]], look: LIME }); levelBoards(m, F, { u0: L, u1: 0, o: V + 0.04, y0: 7.43, y1: T, look: CEDAR, high: 0.14, seed: 8, vary: 0.3 }); m.box(F, L, 0.0, V - 0.3, V + 0.09, T, T + 0.1, LEAD, { back: true, under: true });
  m.wall(F, { u0: -0.33, u1: 0, o: V + 0.03, y0: FOOT, top: [[-0.33, 7.43], [0, 7.43]], look: CEDAR }); glazing(m, F, V, { u0: L, u1: -0.33, y0: 6.1, top: [[L, 7.43], [-0.33, 7.43]], at: [-4.95, -3.8, -2.7, -1.55], rails: [], look: WHITE, w: 0.1, seed: 51 }); if (fine) { m.box(F, L, -0.33, V - 0.02, V + 0.16, 6.02, 6.1, LIME, { under: true }); m.box(F, -1.49, -0.43, V + 0.005, V + 0.014, 6.2, 7.38, of('render', 0xd9b21c)); m.box(F, L, 0, V - 0.1, V + 0.04, 7.38, 7.43, CEDAR, { under: true }); }
  // the gable, its one window, and the roof's three falls on either side
  const Q = V - 0.07; m.wall(F, { u0: -5.3, u1: -0.7, o: Q, y0: 8.3, top: [[-5.3, 8.5], [-3.65, 9.5], [-2.2, 9.5], [-0.7, 8.52]], look: LIME, holes: [casement(-3.5, -2.35, 9.0, 9.42, { split: [] }, { deep: 0.03, frame: 0.1 })] });
  const far = -17, near0 = Q + 0.05; for (const [k, way, pts] of [[outward(F, 0, -1), -1, [[3.65, 9.55], [5.3, 8.5], [5.95, 7.35]]], [outward(F, 0, 1), 1, [[-2.2, 9.55], [0, 8.2]]]]) { const { g, s } = k, a = Math.min(s * far, s * near0), b = Math.max(s * far, s * near0); for (let i = 1; i < pts.length; i++) { const [o1, y1] = pts[i - 1], [o0, y0] = pts[i]; corrugated(m, g, { u0: a, u1: b, o0, y0, o1, y1 }, MOSSY, { pitch: 0.146, deep: 0.05, seed: 3 + i + way, vary: 0.3, grown: GROWN }); } }
  m.flat(F, [[-3.67, far, 9.6], [-2.18, far, 9.6], [-2.18, near0, 9.6], [-3.67, near0, 9.6]], [0, 0, 1], of('concrete', 0x6f665a)); const edge = [[-5.95, 7.36], [-5.3, 8.53], [-3.65, 9.6], [-2.2, 9.6], [0, 8.24]]; bargeLine(m, F, edge.slice(1), near0 + 0.02, 0.07, LEAD);
  const B = F.back(0, 0); m.wall(B, { u0: 0, u1: 6.0, o: -far, y0: FOOT, top: [[0, 8.2], [2.2, 9.5], [3.65, 9.5], [5.3, 8.5], [5.95, 7.35], [6.0, 7.3]], look: LIME }); wallFlank(m, F, P[0], -1, { o0: far, o1: V, y0: FOOT, top: 7.4, look: LIME }); if (m.level <= 1) wallFlank(m, F, 0, 1, { o0: far, o1: V, y0: FOOT, top: 8.25, look: LIME }); // against the barn: only for the far view, where each house is closed by itself
  if (!near) { if (fine) m.box(F, -5.72, -4.93, V + 0.06, V + 0.1, 7.58, 8.42, of('render', 0xb5bd3a)); return; }
  // its board: a small sun between the two words; lamps, a camera, coloured bulbs
  const S = V + 0.075, mid = -5.325, INK = of('render', 0x3a3a2c), RED = gloss(0xa8242a); block(m, F, -5.74, -4.91, V + 0.05, S + 0.02, 7.56, 8.44, RED, { c: 0.01 }); m.box(F, -5.68, -4.97, S, S + 0.026, 7.62, 8.38, of('render', 0xb9c13c)); const front = S + 0.029;
  lettering(m, F, 'dibble', { mid, o: front, y: 8.18, high: 0.115, wide: 0.56, look: INK }); lettering(m, F, 'dibble and', { mid, o: front, y: 7.965, high: 0.09, look: INK }); lettering(m, F, 'grub', { mid: mid + 0.04, o: front, y: 7.73, high: 0.115, wide: 0.42, look: INK });
  for (let i = 0; i < 18; i++) { const a = (i / 18) * 6.2832, c = Math.cos(a), d = Math.sin(a), r = i % 2 ? 0.14 : 0.165; m.mesh.bar(F.at(mid + c * 0.1, front, 8.01 + d * 0.1), F.at(mid + c * r, front, 8.01 + d * r), 0.0045, of('render', 0x8a5a2a), 4); }
  for (const u of [-4.55, -0.45]) { browLamp(m, F, u, V + 0.06, 7.7, { r: 0.17 }); } block(m, F, -4.3, -4.08, V + 0.06, V + 0.2, 7.62, 7.74, WHITE, { c: 0.02 }); festoon(m, F, L, 0, V + 0.11, 7.42, { seed: 5 });
}

// The shed beside it: old white render, its gable closed with upright sheets of asbestos, the same lying on its roof.
function shed(m) {
  const S = -1.5, L = -10.4, R = -6.05, MIDDLE = -8.35, TOP = 8.8, far = -13.5, WALL = of('render', 0xe2e3e2), SHEET = of('concrete', 0x6f695f), OLD = of('concrete', 0x504b43), fall = (u) => TOP - 0.77 * Math.abs(u - MIDDLE), B = F.back(0, 0), fine = m.level > 1;
  m.wall(F, { u0: L, u1: R, o: S - 0.01, y0: FOOT, top: [[L, 7.2], [L + 0.2, 7.27], [-6.6, 7.27], [R, 6.85]], look: WALL }); if (m.level > 2) for (const [a, b, y] of [[L, -6.6, 7.24], [-6.6, R, 6.85]]) laidWall(m, F, { u0: a, u1: b, o: S, y0: 5.5, top: [[a, y], [b, y]] }, { look: WALL, growth: [0xb9b6ad, 0xc4c2bb, 0xa8a69c, 0xbdbcb8] }, 1, 7); sheetGable(m, F, { o: S - 0.06, y0: 7.2, top: [[L, fall(L) - 0.06], [MIDDLE, TOP - 0.06], [R, fall(R) - 0.06]] }, SHEET, { seed: 6, streaks: 0.45 });
  wallFlank(m, F, L, -1, { o0: far, o1: S, y0: FOOT, top: fall(L), look: WALL }); wallFlank(m, F, R, 1, { o0: far, o1: S, y0: FOOT, top: fall(R) - 0.06, look: WALL }); m.wall(B, { u0: -R, u1: -L, o: -far, y0: FOOT, top: [[-R, fall(R) - 0.06], [-MIDDLE, TOP - 0.06], [-L, fall(L) - 0.06]], look: WALL });
  for (const [way, eave] of [[-1, L + 0.05], [1, R + 0.1]]) { const { g, s } = outward(F, 0, way), a = Math.min(s * (far - 0.1), s * (S + 0.12)), b = Math.max(s * (far - 0.1), s * (S + 0.12)); corrugated(m, g, { u0: a, u1: b, o0: way * eave, y0: fall(eave), o1: way * MIDDLE, y1: TOP }, OLD, { pitch: 0.146, deep: 0.05, seed: 9 + way, vary: 0.35, grown: { from: 0.3, color: hexes([0x70664a])[0] } }); }
  for (const [g, k, o] of [[F, 1, S + 0.14], [B, -1, -far + 0.12]]) for (const eave of [L + 0.05, R + 0.1]) bargeLine(m, g, [[k * eave, fall(eave) + 0.06], [k * MIDDLE, TOP + 0.06]], o, 0.24, OLD); // the capping down both gables, and along the ridge
  m.mesh.bar(F.at(MIDDLE, far - 0.1, TOP + 0.05), F.at(MIDDLE, S + 0.1, TOP + 0.05), 0.1, OLD, fine ? 8 : 4); if (!fine) return; block(m, F, MIDDLE - 0.07, MIDDLE + 0.07, S - 0.05, S + 0.17, TOP - 0.1, TOP + 0.17, of('concrete', 0xb5b1a8), { c: 0.02, back: true });
  const x = F.at(0, S, 0), g = new Frame(x[0], x[2], ...F.t); hopperPipe(m, g, { u: L + 0.33, y0: GROUND, y1: 7.15, look: WHITE, wide: 0.27 }); dishAt(m, F.at(-9.9, -2.9, 8.2), [0.35, 0.3, 0.9]);
  wallCrack(m, F, [[-7.66, 7.27], [-7.64, 6.95], [-7.66, 6.75], [-7.55, 6.66], [-7.52, 6.35], [-7.56, 6.1], [-7.68, 5.8], [-7.7, 5.6]], { o: S, wide: 0.02, stain: of('render', 0xb9b5ab) }); wallCrack(m, F, [[-10.1, 7.2], [-10.05, 6.8], [-10.12, 6.5]], { o: S }); wallCrack(m, F, [[-9.9, 6.0], [-9.7, 5.85], [-9.5, 5.88], [-9.35, 5.7]], { o: S });
}

// The ground as the game draws it there, read off on the spot.
const LAND = landTable([-12, -10.5, -8.3, -6, -3, 0, 3, 6.5, 9.5, 12, 14.5], [-3, -1.5, -0.8, 0, 1, 2, 3, 4], [[5.61, 5.6, 5.56, 5.48, 5.6, 5.69, 5.74, 5.68, 5.61, 5.6, 5.62], [5.63, 5.64, 5.61, 5.56, 5.61, 5.64, 5.67, 5.66, 5.61, 5.61, 5.62], [5.64, 5.64, 5.61, 5.58, 5.6, 5.63, 5.64, 5.64, 5.61, 5.62, 5.64], [5.64, 5.64, 5.61, 5.58, 5.59, 5.62, 5.62, 5.62, 5.62, 5.62, 5.65], [5.63, 5.64, 5.61, 5.58, 5.59, 5.62, 5.6, 5.62, 5.62, 5.63, 5.67], [5.62, 5.63, 5.6, 5.58, 5.58, 5.62, 5.6, 5.61, 5.62, 5.64, 5.68], [5.62, 5.62, 5.56, 5.58, 5.49, 5.58, 5.58, 5.52, 5.59, 5.63, 5.67], [5.55, 5.47, 5.48, 5.21, 5.31, 5.39, 5.39, 5.41, 5.51, 5.61, 5.75]]);
// Before it: tables on the concrete, a rail and a step down by the cafe's glass, pots, drains, joints in the promenade.
function forecourt(m) {
  const CLAY = of('render', 0xa8603c), pot = (u, o, r, h, look) => { const [x, , z] = F.at(u, o, 0); m.mesh.lathe({ x, z, sides: m.level > 2 ? 16 : 6, rings: ((Y) => [[r * 0.72, Y], [r, Y + h], [r * 1.08, Y + h], [r * 1.08, Y + h - 0.05]])(LAND(u, o)), ...look }); };
  if (m.level < 2) return; block(m, F, -5.95, -4.25, V, -2.45, FOOT, GROUND + 0.27, of('concrete', 0x8e8c87), { c: 0.02, back: true });
  tubeRail(m, F, [[-5.6, -2.1, 5.56], [-4.3, -2.1, 5.58]], { high: 1.0, mid: 0.45, look: STEEL, r: 0.022 });
  for (const [u, o, r, long, turn] of [[-3.5, -2.3, 0.5, 0.9, 0.1], [-2.75, -0.95, 0.55, 0, 0], [-1.55, -2.4, 0.5, 0.9, -0.1], [-1.35, -1.05, 0.5, 0.7, 0.2], [-0.75, 0.15, 0.5, 0, 0.4]]) scrollTable(m, F, u, o, LAND(u, o), { r, long, turn });
  pot(-4.1, -1.9, 0.14, 0.3, WHITE); for (const [u, o, r] of [[-0.35, -3.0, 0.17], [-0.34, -2.45, 0.15], [-0.32, -1.8, 0.16], [-0.36, -1.2, 0.18]]) pot(u, o, r, 0.34, CLAY);
  // the promenade's outer slabs, up to the sea wall's top: the land drawn there falls away short of it
  const rim = [[-12, 5.3], [-6.6, 4.68], [-1.63, 4.06], [3.3, 3.5], [8.26, 2.95]], SLAB = of('concrete', 0x9a948e); for (let i = 1; i < rim.length; i++) { const [[a, p], [b, q]] = [rim[i - 1], rim[i]]; m.flat(F, [[a, 1.94, LAND(a, 1.94) + 0.02], [b, 1.94, LAND(b, 1.94) + 0.02], [b, q + 0.1, 5.69], [a, p + 0.1, 5.69]], [0, 0, 1], SLAB); }
  for (const [u, o, h] of [[9.7, 0.45, 1.15], [14.3, 0.4, 1.05]]) block(m, F, u - 0.13, u + 0.13, o - 0.13, o + 0.13, 5.3, LAND(u, o) + h, WHITE, { c: 0.02, back: true }); // two white posts towards the lane
  for (const [u, o] of [[-6.3, 2.8], [3.3, 2.6]]) drainCover(m, F, u, o, 5.66, 0.6, 0.4);
  if (m.level > 2) gravel(m, F, [[-10.5, -1.5], [-8.3, -1.5], [-5.95, -1.5]], [[-10.5, -0.75], [-8.3, -0.8], [-5.9, -0.9]], (u, o) => LAND(u, o) + 0.02, { many: 420, big: 1.5, seed: 3, look: of('concrete', 0x8c8371) });
  const at = (u, o) => { const [x, , z] = F.at(u, o, 0); return [x, z, LAND(u, o)]; }; for (const line of [[[-6.2, -0.8], [-6.2, 1.9]], [[0.2, 0.6], [0.2, 1.9]], [[6.4, 0.9], [6.4, 1.9]], [-10.5, -8.3, -6, -3, 0, 3, 6.5, 9.5, 12].map((u) => [u, 1.9])]) roadLine(m, line.map((p) => at(...p)), { wide: 0.022, look: of('concrete', 0x57534c), up: 0.022 });
}

export const DIBBLE_AND_GRUB = { 1569475121: built(barn, extension), 232912392: built(cafe, shed, forecourt) };
