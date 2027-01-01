// Bryher's post office and shop (OpenStreetMap 232244079) and the Richard Pearce Gallery beside it (1025182621): two timber buildings by the lane, and the garden between them and it.
// Read from P702 (the post office over its garden wall) and P1678 (the gallery from the lane), both cameras solved together with the laser survey: corners fall within 3 pixels.
// P: along the post office's gable from its north corner, o out to the lane; A: the same along the gallery's. Heights are metres over mean sea.
// Judged, for no photograph shows them: both buildings' backs and far ends; the verandah beyond its fifth post; the gallery's north side and where its door is. The words on the gallery's blue board and the notices are too small to read, so they are left out.
import { carriageLamp } from '../kit.js';
import { Frame } from '../parts.js';
import { lichen } from '../recipes.js';
import { built, flipped, gloss, of, outward, xz } from '../kit/basics.js';
import { noticeBoard, ovalSign } from '../kit/fittings.js';
import { aBoard, flowerpot, foldingChair, foldingTable } from '../kit/furniture.js';
import { settPath } from '../kit/ground.js';
import { lettering } from '../kit/lettering.js';
import { grow, set } from '../kit/planting.js';
import { ballFinial, bargeLine, crest, slatePitch } from '../kit/roofs.js';
import { levelBoards, verandah } from '../kit/walls.js';
import { boulderLine, boulders } from '../kit/yardwalls.js';

export const P = new Frame(-2098.58, -5082.19, -0.0217, 0.9998), A = new Frame(-2101.58, -5064.07, 0.0007, 1);
const CREAM = gloss(0xbfc4b1, 'cream', 130), LEAF = gloss(0xaab1a0, 'cream', 130), LIGHTS = gloss(0xc4c6a2, 'cream', 130), BOARDS = of('boards', 0x716c68), SHADE = of('boards', 0x68625e), IRON = gloss(0x1d1f21, 'black'), LEAD = of('render', 0xaeb4b9), PAVE = of('concrete', 0x98948c), RIDGE = of('concrete', 0x4a4d50);
const BLUE = { slate: [0x7c838b, 0x868d95, 0x747b83, 0x8e959c], growth: [0x8d8f86, 0x94958a, 0x85877f, 0x9a9a8c] }, NEW = { slate: [0x4f5356, 0x585c5f, 0x484c4f, 0x606467], growth: [0x62655c, 0x6a6c62, 0x5c5f58, 0x70705f] }, CLEAN = lichen({ ridge: 0.05, all: 0.02 });
const FLOOR = 20.38, FOOT = 19.9;
const sash = (u0, u1, y0, y1, more) => ({ u0, u1, y0, y1, style: { split: [], grid: [2, 2] }, make: 'sash', paint: CREAM, frame: 0.085, deep: 0.03, ajar: false, sill: false, ...more });
// A gable's boarded edge: a broad board up each side, the soffit behind it, and a box at each foot. line: three places [u, y]; out: how far the roof stands over the wall
function verges(m, f, line, out, deep, look, boxed = true) {
  line = line.map(([u, y]) => [u, y + 0.045]); bargeLine(m, f, line, out + 0.012, deep, look); for (let i = 1; i < 3; i++) { const [a, p] = line[i - 1], [b, q] = line[i]; m.flat(f, [[a, 0, p - deep * 0.8], [b, 0, q - deep * 0.8], [b, out, q - deep * 0.8], [a, out, p - deep * 0.8]], [0, 0, -1], look); }
  if (boxed && m.level > 0.5) for (const [[a, p], s] of [[line[0], 1], [line[2], -1]]) m.box(f, Math.min(a, a + s * 0.3), Math.max(a, a + s * 0.3), 0, out + 0.004, p - deep - 0.05, p - 0.04, look, { under: true });
}

// The post office: a wing with its gable to the lane, a range that runs south from it under a lower eave, and a verandah along that
const LP = 5.28, PM = 2.64, TOP = 25.37, EDGE = 22.95, SO = 0.23, FO = 0.33, WEND = -17.35, RO = -8.94, RW = -5.39, RE = -12.49, RTOP = 25.3, REDGE = 23.55, REND = 16.55;
function office(m) {
  const fine = m.level > 1, near = m.level > 2, some = m.level > 0.5, k = (TOP - EDGE) / (PM + SO), at = (u) => TOP - Math.abs(u - PM) * k - 0.03, side = outward(P, LP, 1), g = side.g, north = outward(P, 0, -1), E = P.back(0, 0), roof = outward(P, PM, 1).g;
  levelBoards(m, P, { u0: 0, u1: LP, y0: FOOT, y1: TOP, top: [[0, at(0)], [PM, TOP - 0.03], [LP, at(LP)]], holes: some ? [{ u0: 1.78, u1: 3.5, y0: 20.42, y1: 22.33, style: 'door', leaf: 'boards', leaves: 2, straps: false, paint: CREAM, frame: CREAM, deep: 0.05, sill: false, step: false }] : [], look: BOARDS, high: 0.142, seed: 2 });
  levelBoards(m, g, { u0: 0, u1: -WEND, y0: FOOT, y1: at(LP), look: BOARDS, high: 0.142, seed: 3 }); levelBoards(m, north.g, { u0: WEND, u1: 0, y0: FOOT, y1: at(0), holes: some ? flipped(north.s, [sash(-4.6, -3.7, 21.2, 22.3), sash(-8.3, -7.4, 21.2, 22.3), sash(-15, -14.1, 21.2, 22.3)]) : [], look: BOARDS, high: 0.142, seed: 4 });
  levelBoards(m, E, { u0: -LP, u1: 0, o: -WEND, y0: FOOT, y1: TOP, top: [[-LP, at(LP)], [-PM, TOP - 0.03], [0, at(0)]], holes: some ? [sash(-3.1, -2.2, 21.2, 22.3)] : [], look: BOARDS, high: 0.142, seed: 5 });
  for (const s of [1, -1]) slatePitch(m, roof, { u0: -FO, u1: -WEND + FO, top: [0, TOP + 0.03], foot: [s * (PM + SO), EDGE], kind: BLUE, grown: CLEAN, seed: 6 + s, fascia: CREAM, spout: CREAM, high: 0.17, gauge: 0.2, wide: 0.27 });
  const line = [[-SO, EDGE + 0.03], [PM, TOP + 0.05], [LP + SO, EDGE + 0.03]]; verges(m, P, line, FO, 0.22, CREAM); if (some) verges(m, P.back(0, WEND), line.map(([u, y]) => [-u, y]).reverse(), FO, 0.22, CREAM);
  // the range: its ridge as high as the wing's, its roof cut into the wing's along two valleys of lead
  const window = sash(6.95, 7.85, 21.18, 22.2, { frame: 0.1 }), doors = { u0: 9.78, u1: 11.6, y0: FLOOR + 0.02, y1: 22.27, style: 'door', leaf: 'half', leaves: 2, panes: [2, 2], paint: LEAF, frame: LEAF, deep: 0.05, sill: false, step: false, metal: gloss(0xb08a3c) };
  const slope = (RTOP - REDGE) / (RW + 0.42 - RO), h = (o) => RTOP - Math.abs(o - RO) * slope - 0.03;
  levelBoards(m, P, { u0: LP, u1: REND, o: RW, y0: FOOT, y1: h(RW), look: SHADE, high: 0.142, holes: some ? [window, doors] : [], seed: 7 }); levelBoards(m, E, { u0: -REND, u1: -LP, o: -RE, y0: FOOT, y1: h(RE), look: BOARDS, high: 0.142, holes: some ? [sash(-15, -14.1, 21.2, 22.3), sash(-11.5, -10.6, 21.2, 22.3), sash(-8, -7.1, 21.2, 22.3)] : [], seed: 8 });
  const S = outward(P, REND, 1); levelBoards(m, S.g, { u0: -RW, u1: -RE, y0: FOOT, y1: RTOP, top: [[-RW, h(RW)], [-RO, RTOP - 0.03], [-RE, h(RE)]], holes: some ? flipped(S.s, [sash(-9.4, -8.5, 21.2, 22.3)]) : [], look: BOARDS, high: 0.142, seed: 9 });
  slatePitch(m, P, { u0: 2.72, u1: REND + 0.28, top: [RO, RTOP + 0.03], foot: [RW + 0.42, REDGE], kind: BLUE, grown: CLEAN, seed: 11, fascia: CREAM, spout: CREAM, high: 0.15 }); slatePitch(m, P, { u0: 2.72, u1: REND + 0.28, top: [RO, RTOP + 0.03], foot: [RE - 0.42, REDGE], kind: BLUE, grown: CLEAN, seed: 12, fascia: CREAM, spout: CREAM, high: 0.15 });
  verges(m, S.g, [[-RW - 0.42, REDGE + 0.03], [-RO, RTOP + 0.05], [-RE + 0.42, REDGE + 0.03]], 0.28, 0.2, CREAM, false);
  if (fine) for (const o of [RW + 0.42, RE - 0.42]) m.mesh.bar(P.at(PM + (TOP - RTOP) / k, RO, RTOP + 0.05), P.at(PM + (TOP - REDGE) / k, o, REDGE + 0.05), 0.045, LEAD, 5);
  if (fine) { const n = near ? 38 : 6; for (let i = 0; i < n; i++) crest(m, P, [PM, FO - ((FO * 2 - WEND) * i) / n, TOP + 0.05], [PM, FO - ((FO * 2 - WEND) * (i + 0.985)) / n, TOP + 0.05], RIDGE, 0.07); const c = near ? 30 : 5; for (let i = 0; i < c; i++) crest(m, P, [3 + ((REND - 2.72) * i) / c, RO, RTOP + 0.05], [3 + ((REND - 2.72) * (i + 0.985)) / c, RO, RTOP + 0.05], RIDGE, 0.07); ballFinial(m, P, PM, FO - 0.05, TOP + 0.1, IRON, 0.85); }
  verandah(m, P, { o: [RW, -2.64], roof: [[RW, 23.3], [-2.4, 22.43]], u0: 6.2, u1: REND - 0.05, posts: [6.42, 8.07, 9.7, 11.75, 13.4, 15.0, 16.35], open: [[9.7, 11.75]], floor: FLOOR, rail: [0.83, 0.1], look: of('render', 0x9c9788), slates: BLUE, spout: CREAM, seed: 14 });
  m.box(north.g, -12.2, -9.8, 0, 0.8, FOOT, 22.75, BOARDS, { under: true }); // the small room that stands out on the north side
  if (m.level < 1) return;
  for (const [f, u] of [[P, 0], [P, LP - 0.14], [g, 0.004]]) m.box(f, u, u + 0.14, 0, 0.03, FOOT, 22.9, of('boards', 0x8d8377)); // corner posts
  m.box(P, 5.0, REND, RW, -1.9, 20.2, FLOOR, PAVE); m.box(P, LP, 6.9, -2, 0.9, 20.2, FLOOR, PAVE); if (!fine) return;
  carriageLamp(m, P, 1.4, 0.02, 22.58);
  for (const h1 of [window]) for (const [a, b, c, d] of [[h1.u0 - 0.11, h1.u0, h1.y0 - 0.1, h1.y1 + 0.1], [h1.u1, h1.u1 + 0.11, h1.y0 - 0.1, h1.y1 + 0.1], [h1.u0, h1.u1, h1.y1, h1.y1 + 0.1], [h1.u0 - 0.14, h1.u1 + 0.14, h1.y0 - 0.14, h1.y0]]) m.box(P, a, b, RW, RW + 0.045, c, d, CREAM, { under: true }); for (const u of [9.66, 11.6]) m.box(P, u, u + 0.12, RW, RW + 0.05, FLOOR, 22.37, CREAM, { under: true }); m.box(P, 9.66, 11.72, RW, RW + 0.05, 22.27, 22.38, CREAM, { under: true });
  // on the south wall of the wing: the pipe with its bend, the notice board, a paper, sockets and two crates for the recycling
  const pipe = [[0.28, 0.27, 22.84], [0.28, 0.2, 22.7], [0.28, 0.07, 22.56], [0.28, 0.07, 20.5]]; for (let i = 1; i < pipe.length; i++) m.mesh.bar(g.at(...pipe[i - 1]), g.at(...pipe[i]), 0.036, CREAM, near ? 9 : 5);
  noticeBoard(m, g, 0.92, 2.15, 21.28, 22.02, { papers: [[0.12, 0.38, 0.12, 0.2, 0xf0f0ea], [0.78, 0.1, 0.2, 0.3, 0xe9ece8], [1.02, 0.36, 0.13, 0.18, 0xdfe6ee]] }); m.box(g, 3.2, 3.42, 0, 0.012, 21.42, 21.68, of('render', 0xe8e8e3)); for (const u of [3.3, 3.46, 3.62]) m.box(g, u, u + 0.09, 0, 0.04, 20.96, 21.04, gloss(0xe6e6e0), { under: true });
  for (const [u, c] of [[3.35, 0xb63a2e], [4.1, 0x2d5f9c]]) { m.box(g, u, u + 0.66, 0.12, 0.56, FLOOR, FLOOR + 0.28, gloss(0x1e2022, 'black', 170), { back: true }); m.box(g, u + 0.05, u + 0.6, 0.16, 0.52, FLOOR + 0.24, FLOOR + 0.31, gloss(c, 'red', 150), { back: true }); }
  signs(m);
}
function signs(m) {
  const white = of('render', 0xf3f3f0), o = -2.64; m.box(P, 6.5, 7.2, o - 0.012, o + 0.012, 22.03, 22.07, IRON, { under: true, back: true }); m.box(P, 6.47, 6.5, o - 0.015, o + 0.015, 21.72, 22.09, IRON, { back: true }); const arc = [[6.5, 21.84], [6.62, 21.93], [6.78, 22.02]]; for (let i = 1; i < 3; i++) m.mesh.bar(P.at(arc[i - 1][0], o, arc[i - 1][1]), P.at(arc[i][0], o, arc[i][1]), 0.008, IRON, 5); for (const u of [6.8, 7.08]) m.mesh.bar(P.at(u, o, 21.94), P.at(u, o, 22.04), 0.005, IRON, 4);
  ovalSign(m, P, 6.94, o, 21.775, [0.56, 0.43], { face: gloss(0xc9161d, 'red', 90), rim: gloss(0xf4f4f2), words: [['post', 0.025, 0.085, 0.27], ['office', -0.095, 0.085, 0.38]] });
  m.box(P, 8.45, 9.1, RW, RW + 0.03, 21.73, 22.03, of('render', 0xc7ccc6), { under: true }); m.box(P, 11.81, 12.07, o + 0.04, o + 0.055, 21.0, 21.21, of('render', 0x2b74a8), { under: true, back: true }); lettering(m, P, 'sorry', { mid: 11.94, o: o + 0.058, y: 21.13, high: 0.05, wide: 0.15, look: white }); lettering(m, P, 'closed', { mid: 11.94, o: o + 0.058, y: 21.035, high: 0.045, wide: 0.21, look: white });
  aBoard(m, P, 11.05, -1.95, FLOOR, { wide: 0.64, high: 0.9, turn: -0.06, words: [['chalk gallery', 0.66, 0.062, 0.27], ['chalk open', 0.53, 0.062, 0.24]] }); const c = of('render', 0xe6e4da), y = FLOOR + 0.37, p = -1.95 + 0.27; for (const [a, b, q, r] of [[11.0, 11.2, 0, 0], [11.14, 11.2, 0.035, 0], [11.14, 11.2, -0.035, 0]]) m.mesh.bar(P.at(a, p - 0.085 + 0.02, y + q), P.at(b, p - 0.085 + 0.02, y + r), 0.005, c, 4);
}

// The gallery: a tall gable of new boards gone silver, and before it a small low one
const LA = 5.79, AM = 2.895, ATOP = 26.97, AEDGE = 24.63, BACK = -9.39, N0 = 1.37, N1 = 4.59, ND = 3.23, NM = 2.98, NTOP = 24.12, NEDGE = 22.8, TRIM = { look: of('boards', 0xad9f88), w: 0.09, sill: false };
const SILVER = of('boards', 0xaaa197), WARM = of('boards', 0xab9682), PALE = of('boards', 0xc2b6a0);
function gallery(m) {
  const fine = m.level > 1, some = m.level > 0.5, near = m.level > 2, k = (ATOP - AEDGE) / (AM + 0.1), y = (u) => ATOP - Math.abs(u - AM) * k - 0.03, kn = (NTOP - NEDGE) / (1.61 + 0.1), yn = (u) => NTOP - Math.abs(u - NM) * kn - 0.03, w = (u0, u1, y0, y1) => sash(u0, u1, y0, y1, { surround: TRIM, paint: LIGHTS });
  const S = outward(A, LA, 1), N = outward(A, 0, -1), E = A.back(0, 0), wall = (f, q, look = SILVER) => levelBoards(m, f, { y0: 20.4, high: 0.13, look, ...q }), Q = of('concrete', 0xa09c86);
  wall(A, { u0: 0, u1: LA, y1: ATOP, top: [[0, y(0)], [AM, ATOP - 0.03], [LA, y(LA)]], holes: some ? [w(2.45, 3.35, 24.35, 25.35)] : [], seed: 21 }); wall(S.g, { u0: 0, u1: -BACK, y1: y(LA), holes: some ? flipped(S.s, [w(-5.95, -5.1, 21.5, 22.5), w(-2.35, -1.45, 21.5, 22.5)]) : [], seed: 22 }); wall(N.g, { u0: BACK, u1: 0, y1: y(0), seed: 23 }); wall(E, { u0: -LA, u1: 0, o: -BACK, y1: ATOP, top: [[-LA, y(LA)], [-AM, ATOP - 0.03], [0, y(0)]], seed: 24 });
  const s1 = outward(A, N1, 1), s0 = outward(A, N0, -1); wall(A, { u0: N0, u1: N1, o: ND, y1: NTOP, top: [[N0, yn(N0)], [NM, NTOP - 0.03], [N1, yn(N1)]], holes: some ? [w(2.5, 3.4, 21.58, 22.55)] : [], seed: 25 }); wall(s1.g, { u0: -ND, u1: 0, y1: yn(N1), seed: 26 }, WARM);
  wall(s0.g, { u0: 0, u1: ND, y1: yn(N0), holes: some ? [{ u0: 1.1, u1: 2.05, y0: 20.44, y1: 22.45, style: 'door', leaf: 'farm', panes: [2, 2], paint: CREAM, frame: CREAM, deep: 0.05, sill: false, step: false }] : [], seed: 27 });
  for (const [f, a, b, o] of [[A, 0, LA, 0], [S.g, 0, -BACK, 0], [N.g, BACK, 0, 0], [E, -LA, 0, -BACK], [A, N0, N1, ND], [s1.g, -ND, 0, 0], [s0.g, 0, ND, 0]]) m.wall(f, { u0: a, u1: b, o: o - 0.005, y0: 19.5, top: [[a, 20.43], [b, 20.43]], look: Q }); // the concrete it stands on
  const main = outward(A, AM, 1).g, low = outward(A, NM, 1).g; for (const s of [1, -1]) { slatePitch(m, main, { u0: -0.13, u1: -BACK + 0.13, top: [0, ATOP + 0.03], foot: [s * (AM + 0.1), AEDGE], kind: NEW, grown: CLEAN, seed: 30 + s, fascia: IRON, spout: IRON, high: 0.14, gauge: 0.2 }); slatePitch(m, low, { u0: -ND - 0.13, u1: 0.02, top: [0, NTOP + 0.03], foot: [s * 1.71, NEDGE], kind: NEW, grown: CLEAN, seed: 33 + s, fascia: IRON, spout: IRON, high: 0.12, gauge: 0.2 }); }
  const V = A.at(0, ND, 0), W = new Frame(V[0], V[2], ...A.t); verges(m, A, [[-0.1, AEDGE + 0.03], [AM, ATOP + 0.03], [LA + 0.1, AEDGE + 0.03]], 0.13, 0.2, PALE, false); verges(m, A.back(0, BACK), [[-LA - 0.1, AEDGE + 0.03], [-AM, ATOP + 0.03], [0.1, AEDGE + 0.03]], 0.13, 0.2, PALE, false); verges(m, W, [[NM - 1.71, NEDGE + 0.03], [NM, NTOP + 0.03], [NM + 1.71, NEDGE + 0.03]], 0.13, 0.15, PALE, false);
  if (m.level < 1) return; for (const [f, u] of [[A, 0], [A, LA - 0.13], [S.g, 0], [W, N0], [W, N1 - 0.13], [s1.g, -ND]]) m.box(f, u, u + 0.13, 0, 0.032, 20.42, f === W || f === s1.g ? 22.85 : 24.7, PALE);
  for (const a of [2.1, 5.55]) m.skylight(main, { u0: a, u1: a + 0.95, mid: 0, ridge: ATOP - 0.07, o: AM + 0.1, y: AEDGE - 0.1, from: 0.46, to: 0.72, sash: of('render', 0x2e3134) }); if (!fine) return;
  const n = near ? 24 : 5; for (let i = 0; i < n; i++) crest(m, A, [AM, 0.13 - (9.65 * i) / n, ATOP + 0.05], [AM, 0.13 - (9.65 * (i + 0.985)) / n, ATOP + 0.05], RIDGE, 0.075); for (let i = 0; i < n / 3; i++) crest(m, A, [NM, ND + 0.13 - (3.36 * i * 3) / n, NTOP + 0.05], [NM, ND + 0.13 - (3.36 * (i * 3 + 2.95)) / n, NTOP + 0.05], RIDGE, 0.07);
  for (const [f, u, yy] of [[A, AM, ATOP], [W, NM, NTOP]]) { m.box(f, u - 0.07, u + 0.07, 0.05, 0.19, yy - 0.02, yy + 0.12, IRON, { under: true, back: true }); const [x, , z] = f.at(u, 0.16, 0); m.mesh.lathe({ x, z, sides: near ? 12 : 6, rings: [[0.001, yy - 0.36], [0.035, yy - 0.33], [0.045, yy - 0.28], [0.03, yy - 0.22], [0.02, yy - 0.18], [0.02, yy - 0.1]], ...gloss(0xf1f1ec) }); }
  m.pipe(S.g, 0.2, 0.02, 20.3, AEDGE - 0.1, IRON); m.pipe(s1.g, -ND + 0.24, 0.02, 20.3, NEDGE - 0.08, IRON);
  // the blue board by the window: a white sail over a pale strand
  const B = (a, b, c, d, t, look) => m.box(W, a, b, 0.018, t, c, d, look, { under: true }); B(3.98, 4.43, 21.62, 21.93, 0.05, of('render', 0x3d86b8)); m.flat(W, [[4.14, 0.053, 21.82], [4.2, 0.053, 21.82], [4.165, 0.053, 21.91]], [0, 1, 0], of('render', 0xf0f2ee)); m.flat(W, [[4.16, 0.053, 21.78], [4.43, 0.053, 21.78], [4.43, 0.053, 21.805], [4.2, 0.053, 21.8]], [0, 1, 0], of('render', 0xd6d0ac));
  // pots and a trough in the corner between the two
  const Y = 20.26; flowerpot(m, A, 5.0, 0.3, Y, 0.55); flowerpot(m, A, 4.88, 0.62, Y, 0.5); const T = of('boards', 0x9b907e); m.box(A, 4.7, 4.9, 0.85, 1.7, Y, Y + 0.18, T, { back: true }); m.box(A, 4.7, 4.88, 1.85, 2.15, Y, Y + 0.17, T, { back: true }); set(m, A, [['leafy', 5.0, 0.3, Y + 0.25, 0.2, 1], ['geranium', 4.88, 0.62, Y + 0.22, 0.34, 2], ['leafy', 4.8, 1.1, Y + 0.16, 0.12, 3], ['leafy', 4.8, 1.95, Y + 0.15, 0.14, 4]]);
}

// The garden before the post office: the path of setts, the lawn with its table and chairs, the boulders along the lane
function garden(m) {
  settPath(m, P, [[9.95, 11.35, -1.9, 20.4], [10.2, 11.17, -0.4, 20.4], [10.1, 11.24, 3.2, 20.31], [10.35, 11.15, 8.6, 20.17]], { seed: 4 });
  foldingTable(m, P, 8.2, 2.85, 20.33); for (const [u, o, t] of [[7.25, 3.5, 1.9], [7.15, 2.3, 1.35], [8.85, 3.45, -1.75], [9.0, 2.0, -1.3]]) foldingChair(m, P, u, o, 20.32, t);
  if (m.level > 0.5) { boulderLine(m, P, [[9.5, 8.75], [8, 8.85], [5.5, 8.95], [2, 9.05], [-2, 9.1]], 19.6, 20.62, { size: 0.5, wide: 0.55, seed: 5 }); boulderLine(m, P, [[16.2, 8.9], [13.6, 8.8], [11.7, 8.65]], 19.6, 20.55, { size: 0.5, wide: 0.55, seed: 9 }); boulderLine(m, A, [[-1.8, 5.5, 20.45], [0, 5.9, 20.4], [1.6, 6.3, 20.3], [3.0, 6.5, 20.05]], 19.1, 20.3, { size: 0.62, wide: 0.7, seed: 7 }); boulders(m, [[10.0, 8.62, 0.34, 20.66], [9.68, 8.78, 0.2, 20.68], [9.42, 8.75, 0.24, 20.74]].map(([u, o, r, y]) => [...xz(P, u, o), r, y]), { under: 0.9 }); boulders(m, [[3.3, 5.6, 0.42, 20.25], [4.3, 5.7, 0.34, 20.1], [5.0, 5.3, 0.3, 20.08], [5.5, 5.5, 0.24, 20.0], [4.1, 6.4, 0.34, 19.85], [4.9, 6.5, 0.26, 19.8], [3.5, 7.0, 0.3, 19.8]].map(([u, o, r, y]) => [...xz(A, u, o), r, y]), { under: 0.9 }); }
  grow(m, 'bryherpost');
}

export const BRYHER_POST = { 232244079: built(office, garden), 1025182621: built(gallery) };
