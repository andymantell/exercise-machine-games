// Middle Town, St Martin's: the old stone house below the lane, two roofs side by side with a valley between them, its upper walls rendered over.
// Read from P748 (from the lane by the boulder wall, looking south-west), solved with the laser survey; P1024 and P1025, long views over the fields, for the west gable and the near end of the south wall.
// F is the north front: u from its east corner towards the west, o out of it. Heights are metres over mean sea.
// Judged: the south wall but for its white end, the west gable (white in P1025, its openings too small to see), the porch's west side, where the garden's plants stand beyond the first row.
import own from './own.gen.js';
import { plant } from '../garden.js';
import { Frame, lin } from '../parts.js';
import { block, chance, ridge } from '../kit.js';
import { laid } from '../hewn.js';
import { lichen } from '../recipes.js';
import { airy, sward } from '../thicket.js';
import { built, edged, gloss, of } from '../kit/basics.js';
import { blockStack, turnedPot } from '../kit/chimneys.js';
import { bentPipe } from '../kit/fittings.js';
import { grow, hedgeOrBlock, leafMound, roseClusters, thicket, treeFern } from '../kit/planting.js';
import { outSlope, slatePitch, slateVent, vergeStrip } from '../kit/roofs.js';
import { endWall, rubbleFace, splitStone, streaks } from '../kit/walls.js';

const F = new Frame(2070.2, -6179.21, -0.9878, 0.1559), L = 13.59, FOOT = 6.7, LINE = 10.62, EAVE = 11.5;
const N = { o: -2.32, y: 13.38 }, V = { o0: -4.42, o1: -5.1, y: 12.32 }, S = { o: -7.24, y: 13.42, foot: -9.85, eave: 11.55 };
const WHITE = gloss(0xeceded), BLACK = gloss(0x232428, 'black'), LEAD = of('render', 0x7f868b), DARK = of('render', 0x141517), RENDER = of('render', 0x958d83), DRIP = of('render', 0x5b544c), SILL = of('concrete', 0x8f887b), LIME = of('render', 0xd9d6cc), box = edged(0.008);
const RUBBLE = { tones: [0x93836f, 0x84776a, 0xa08f7a, 0x766d60, 0x9a8672, 0x8d806e, 0xa89780, 0x7d7462].map(lin), mortar: of('concrete', 0xb5a58d), far: of('rubble', 0x96886f), lay: laid, high: [0.19, 0.4], long: [0.75, 1.75], slips: 0.75, joint: 0.042, out: 0.004, pale: 0.3, moss: 0.14, cell: 0.14 }, ROUGH = { ...RUBBLE, cell: 0.25, high: [0.26, 0.44] };
const SLATES = { slate: [0x424347, 0x4a4a4f, 0x3c3e42, 0x504f53, 0x46474b], growth: [0x77715e, 0x857c62, 0x6b6656], vary: 0.13 };

// What looks out on the garden: [u0, u1, y0, y1], all set back in the wall in old white paint.
const sash = (u0, u1, y0, y1, grid, more) => ({ u0, u1, y0, y1, style: { split: [], vent: [0.5], grid }, paint: WHITE, deep: 0.12, frame: 0.075, sill: false, ajar: false, ...more }), pair = (u0, u1, y0, y1) => ({ u0, u1, y0, y1, style: 'pair', paint: WHITE, deep: 0.12, frame: 0.07, sill: false, ajar: false });
const UPPER = [sash(1.68, 2.78, 10.1, 11.42, [2, 4], { ajar: 0, make: 'sash' }), pair(4.5, 5.35, 10.78, 11.4), sash(7.2, 8.35, 10.06, 11.42, [2, 2], { make: 'sash' }), sash(11.27, 12.15, 10.08, 11.18, [2, 2])];
const LOWER = [sash(1.68, 2.72, 7.72, 9.17, [2, 2], { make: 'sash' }), pair(4.4, 5.4, 8.3, 9.18), sash(7.15, 8.3, 7.85, 9.2, [2, 2], { make: 'sash' }), sash(10.0, 10.35, 8.1, 9.05, [1, 2])];
const profile = (d) => [[S.foot, S.eave - d], [S.o, S.y - d], [V.o1, V.y - d], [V.o0, V.y - d], [N.o, N.y - d], [0, EAVE - d]];

function walls(m) {
  const near = m.level > 2, fine = m.level > 1, top = [[0, EAVE], [L, EAVE]], bare = (h) => ({ ...h, style: null, deep: 0.022 }), PROUD = near ? 0.02 : 0.03;
  rubbleFace(m, F, { u0: 0, u1: L, y0: FOOT, top, holes: [...UPPER, ...LOWER] }, { ...RUBBLE, skip: [{ u0: 0, u1: 9.98, y0: LINE, y1: 12 }, { u0: 9.98, u1: L, y0: 9.1, y1: 12 }, { u0: 1.55, u1: 3.25, y0: 9.19, y1: 9.53 }, { u0: 7.0, u1: 8.7, y0: 9.22, y1: 9.5 }] }, 4);
  // the smooth cement above, with a lip along its foot; over the porch it comes lower
  for (const [u0, u1, y0, list] of [[0, 10, LINE, UPPER.slice(0, 3)], [10, L, 9.1, UPPER.slice(3)]]) m.wall(F, { u0, u1, o: PROUD, y0, top: [[u0, EAVE], [u1, EAVE]], look: RENDER, holes: list.map((h) => bare({ ...h, y0: Math.max(h.y0, y0) })) });
  // where the cement stops at W1 and W3 its foot is cut by the windows
  const gaps = [[0, 1.68], [2.78, 7.2], [8.35, 11.27], [12.15, L]]; if (fine) for (const [a, b] of gaps) box(m, F, a, b, 0.0, 0.045, LINE - 0.03, LINE + 0.015, DRIP);
  for (const h of UPPER.concat(LOWER.slice(0, 3))) if (m.level > 0.5) { box(m, F, h.u0 - 0.02, h.u1 + 0.02, -0.12, 0.03, h.y0 - 0.12, h.y0, WHITE); box(m, F, h.u0 - 0.1, h.u1 + 0.1, -0.05, 0.1, h.y0 - 0.2, h.y0 - 0.12, SILL); }
  if (fine) { const STONES = [0x8d7f6e, 0x7d7163].map((c) => of('concrete', c)); splitStone(m, F, 1.58, 3.22, -0.1, 0.02, 9.2, 9.52, STONES[0], 3); splitStone(m, F, 7.03, 8.68, -0.1, 0.02, 9.23, 9.49, STONES[1], 5); }
  // the east gable: stone to the same line, cement above it to the two roofs; the west one all white
  const stone = (g, w) => rubbleFace(m, g, w, RUBBLE, 9), plain = (look) => (g, w) => m.wall(g, { ...w, look });
  endWall(m, F, 0, -1, [[S.foot, LINE], [0, LINE]], stone, FOOT); const [g] = endWall(m, F, -0.018, -1, profile(0.02), plain(RENDER), LINE); if (m.level > 0.5) m.flat(g, [[S.foot, 0, LINE], [0, 0, LINE], [0, -0.05, LINE], [S.foot, -0.05, LINE]], [0, 0, -1], DRIP); if (near) box(m, g, S.foot, 0.02, -0.01, 0.02, LINE - 0.03, LINE + 0.012, DRIP);
  endWall(m, F, L, 1, profile(0.02), plain(LIME), FOOT);
  // behind: white for its first stretch, then darker stone with windows nobody has photographed
  const B = F.back(0, 0), hole = (a, b, y0, y1) => ({ u0: -b, u1: -a, y0, y1, style: { split: [], vent: [0.5], grid: [2, 2] }, paint: WHITE, deep: 0.12, frame: 0.075, ajar: false }), back = [[-L, S.eave], [0, S.eave]];
  rubbleFace(m, B, { u0: -10.1, u1: 0, o: -S.foot, y0: FOOT, top: [[-10.1, S.eave], [0, S.eave]], holes: [hole(2.0, 3.0, 10.0, 11.1), hole(6.6, 7.6, 10.0, 11.1), hole(2.0, 3.0, 7.9, 9.15), { ...hole(4.5, 5.4, 7.45, 9.45), style: 'door', leaf: 'boards', paint: gloss(0x4b5a52, 'green'), sill: false }, hole(6.6, 7.6, 7.9, 9.15)] }, ROUGH, 15);
  m.wall(B, { u0: -L, u1: -10.1, o: -S.foot, y0: FOOT, top: [back[0], [-10.1, S.eave]], look: LIME, holes: [hole(11.4, 12.4, 10.0, 11.1), hole(11.4, 12.4, 7.9, 9.15)] });
  if (!fine) return; const W = [0x8a8278, 0x9f968b, 0x827a70, 0xa39a8f, 0x8e867b].map((c) => of('render', c)); streaks(m, g, { top: [[-5.9, 12.7], [-5.1, 12.25], [-4.42, 12.25], [-3.5, 12.75], [-2.9, 12.9]], foot: 10.7, many: 60, tones: W, o: 0, seed: 3 }); streaks(m, g, { top: [[-9.8, 11.6], [-7.3, 13.3], [-5.3, 12.4]], foot: 11, many: 24, tones: W, seed: 7 }); streaks(m, g, { top: [[-2.6, 13.1], [-0.2, 11.6]], foot: 10.7, many: 30, tones: W, seed: 11 });
  box(m, F, -0.05, 0.05, 0.0, 0.07, 11.06, 11.24, WHITE); // a small white box at the corner, and the wire to it
  if (near) { const q = [[0.02, 0.055, 11.06], [0.03, 0.05, 10.7]]; bentPipe(m, F, q, LEAD, 0.007); }
}

function roofs(m) {
  const near = m.level > 2, fine = m.level > 1, grown = lichen({ ridge: 0.3, all: 0.07, seed: 5 }), a = -0.12, b = L + 0.12, sl = (top, foot, more) => slatePitch(m, F, { u0: a, u1: b, top, foot, kind: SLATES, grown, wide: 0.3, gauge: 0.2, fascia: of('concrete', 0x57534e), high: 0.09, trough: false, ...more });
  sl([N.o, N.y], [0.14, EAVE - 0.07], { seed: 21, trough: true, spout: gloss(0xd9dcda), fascia: WHITE, high: 0.14 }); sl([N.o, N.y], [V.o0, V.y + 0.03], { seed: 23 }); sl([S.o, S.y], [V.o1, V.y + 0.03], { seed: 25 }); sl([S.o, S.y], [S.foot - 0.14, S.eave - 0.07], { seed: 27, trough: true, spout: BLACK });
  m.flat(F, [[a, V.o0 + 0.05, V.y + 0.02], [b, V.o0 + 0.05, V.y + 0.02], [b, V.o1 - 0.05, V.y + 0.02], [a, V.o1 - 0.05, V.y + 0.02]], [0, 0, 1], LEAD);
  if (fine) { const G = F.across(0, 0, -1); m.flat(G, [[V.o1, 0.13, V.y - 0.09], [V.o0, 0.13, V.y - 0.09], [V.o0, 0.13, V.y + 0.03], [V.o1, 0.13, V.y + 0.03]], [0, 1, 0], of('render', 0xb9bfc2)); for (const e of [[[V.o0, V.y], [N.o, N.y], [0.12, EAVE - 0.07]], [[S.foot - 0.12, S.eave - 0.07], [S.o, S.y], [V.o1, V.y]]]) vergeStrip(m, G, e, 0.0, 0.125, 0.05, -0.02, of('concrete', 0x3e3c3a)); } // dark under the slates' edge
  if (fine) { ridge(m, F, 0.48, b, N.o, N.y + 0.07, 0.75, of('concrete', 0x9c7548), { r: 0.12, long: 0.46 }); ridge(m, F, a, b, S.o, S.y + 0.07, 0.7, of('concrete', 0x94754c), { r: 0.12, long: 0.46 }); slateVent(m, F, 4.05, -0.34, 11.92, 0.76); }
  if (near) for (const y of [0]) m.flat(F, [[3.86, -0.5, 12.06 + y], [4.22, -0.5, 12.06], [4.22, -0.32, 11.98], [3.86, -0.32, 11.98]], [0, 0.5, 0.86], DARK);
  // stacks: cement gone green, a red pot each
  const CEMENT = of('concrete', 0x8f8a73), CLAY = of('concrete', 0x9a5b46), pot = (u, o, y, h) => turnedPot(m, F, u, o, [[0.13, y - 0.02], [0.125, y + 0.05], [0.115, y + h * 0.7], [0.135, y + h * 0.74], [0.135, y + h * 0.82], [0.12, y + h * 0.86], [0.13, y + h], [0.085, y + h], [0.08, y + h - 0.1], [0.001, y + h - 0.1]], CLAY);
  const stack = (u, o, w, l, y0, y1) => { blockStack(m, F, u, o, w, l, y0, y1 - 0.1, CEMENT); if (fine) block(m, F, u - w / 2 + 0.015, u + w / 2 - 0.015, o - l / 2 + 0.015, o + l / 2 - 0.015, y1 - 0.14, y1, CEMENT, { back: true, c: 0.06 }); else m.box(F, u - w / 2, u + w / 2, o - l / 2, o + l / 2, y1 - 0.11, y1, CEMENT, { back: true }); };
  stack(0.215, -3.22, 0.47, 0.6, 12.2, 13.95); pot(0.215, -3.22, 13.95, 0.44); stack(9.55, -2.58, 0.7, 0.58, 12.9, 14.02); pot(9.55, -2.58, 14.02, 0.4); stack(9.78, -7.2, 0.66, 0.58, 12.9, 14.25); if (m.level < 1) return;
  const [x, , z] = F.at(9.78, -7.2, 0); m.mesh.lathe({ x, z, sides: near ? 14 : 7, rings: [[0.12, 14.23], [0.11, 14.5], [0.14, 14.52], [0.2, 14.53], [0.22, 14.6], [0.15, 14.68], [0.02, 14.71]], ...of('concrete', 0x7c4a3a) });
  if (fine) { m.mesh.bar(F.at(9.12, -2.5, 13.45), F.at(9.12, -2.5, 13.8), 0.02, DARK, 6); m.mesh.bar(F.at(9.12, -2.5, 13.72), F.at(9.3, -2.5, 13.75), 0.05, DARK, 6); }
}

// The porch at the west end, a slate roof with its gable to the garden and an open doorway in its side.
function porch(m) {
  const P = { a: 10.6, b: 13.4, mid: 12.0, out: 2.15, eave: 9.2, top: 9.8 }, fine = m.level > 1, near = m.level > 2, foot = 7.0, line = (d = 0.03) => [[P.a, P.eave - d], [P.mid, P.top - d], [P.b, P.eave - d]], G = F.across(P.a, 0, -1);
  rubbleFace(m, F, { u0: P.a, u1: P.b, o: P.out, y0: foot, top: line() }, RUBBLE, 31);
  endWall(m, F, P.a, -1, [[0, P.eave], [P.out, P.eave]], (g, w) => rubbleFace(m, g, w, RUBBLE, 33), foot, [{ u0: 0.03, u1: 0.88, y0: 7.35, y1: 9.05, style: null, sill: false, deep: 0.35 }]); endWall(m, F, P.b, 1, [[0, P.eave], [P.out, P.eave]], (g, w) => rubbleFace(m, g, w, ROUGH, 35), foot);
  m.flat(G, [[0.03, -0.35, 7.35], [0.88, -0.35, 7.35], [0.88, -0.35, 9.05], [0.03, -0.35, 9.05]], [0, 1, 0], DARK); // dark inside
  for (const way of [-1, 1]) outSlope(F, P.mid, way, { o0: 0, o1: P.out + 0.12, y: P.top, half: P.mid - P.a + 0.14, drop: P.top - P.eave + 0.03 }, (g, a, b, top, low) => slatePitch(m, g, { u0: a, u1: b, top, foot: low, kind: SLATES, grown: lichen({ ridge: 0.2, all: 0.08, seed: 8 }), seed: 41 + way, wide: 0.28, gauge: 0.19, trough: true, spout: BLACK, fascia: of('concrete', 0x4a4642), high: 0.1 }));
  if (!fine) return; const R = F.across(P.mid, 0, -1); ridge(m, R, 0, P.out + 0.12, 0, P.top + 0.06, 0.43, of('concrete', 0x77695a), { r: 0.1, long: 0.42 });
  if (near) bentPipe(m, G, [[2.1, 0.16, 9.1], [2.08, 0.13, 8.98], [2.0, 0.05, 8.86], [2.0, 0.05, 7.5]], gloss(0xc9cccb, 'grey'), 0.035); else m.box(G, 1.97, 2.04, 0.02, 0.08, 7.5, 9.05, gloss(0xc9cccb, 'grey'), { back: true });
}

// ---- The garden. Roses of one great rambler lie over the boulder wall and out over the verge, as P748 has them; each bunch stands where the photograph shows it.
const WALL = new Frame(2070.75, -6188.36, 0.6386, 0.7696); // along the boulder wall from its north end; o < 0 is towards the lane
const ROSES = [[2074.16,-6186.28,10.35,0.111],[2074.51,-6186.48,10.42,0.071],[2074.1,-6186.44,10.36,0.055],[2074.58,-6186.5,10.42,0.058],[2074.72,-6186.49,10.42,0.055],[2074.65,-6186.74,10.4,0.073],[2074.63,-6186.89,10.38,0.055],[2074.89,-6186.92,10.34,0.055],[2075.15,-6186.84,10.31,0.055],[2075.28,-6186.7,10.32,0.055],[2075.38,-6186.88,10.24,0.055],[2075.09,-6186.42,10.41,0.055],[2075.2,-6186.35,10.42,0.055],[2075.29,-6186.44,10.39,0.055],[2075.39,-6186.78,10.3,0.055],[2074.97,-6186.39,10.42,0.055],[2074.97,-6186.52,10.41,0.082],[2074.88,-6186.62,10.4,0.061],[2074.93,-6186.66,10.39,0.055],[2075.04,-6186.94,10.31,0.055],[2075.09,-6187.06,10.28,0.078],[2075.07,-6187.19,10.24,0.055],[2074.86,-6187.25,10.27,0.102],[2074.9,-6187.25,10.26,0.077],[2074.8,-6187.28,10.29,0.064],[2074.62,-6187.31,10.31,0.075],[2074.45,-6187.26,10.36,0.068],[2074.57,-6187.33,10.32,0.068],[2074.62,-6187.26,10.32,0.069],[2074.43,-6187.41,10.34,0.103],[2074.44,-6187.51,10.32,0.081],[2074.53,-6187.55,10.29,0.085],[2074.54,-6187.61,10.27,0.06],[2074.56,-6187.53,10.28,0.062],[2074.26,-6187.67,10.32,0.055],[2074.12,-6187.75,10.35,0.116],[2074.0,-6187.77,10.36,0.086],[2074.18,-6187.82,10.33,0.078],[2074.33,-6187.83,10.28,0.091],[2074.33,-6187.88,10.28,0.071],[2073.56,-6187.41,10.4,0.148],[2073.22,-6187.39,10.35,0.126],[2073.33,-6187.25,10.35,0.103],[2074.04,-6187.52,10.38,0.066],[2074.02,-6187.37,10.39,0.08],[2073.42,-6187.02,10.43,0.134],[2073.49,-6186.95,10.37,0.094],[2074.04,-6187.2,10.41,0.064],[2074.17,-6187.14,10.4,0.063],[2074.19,-6187.23,10.39,0.075],[2074.2,-6187.09,10.4,0.055],[2074.28,-6186.99,10.4,0.064],[2074.31,-6186.81,10.41,0.068],[2074.43,-6186.87,10.39,0.055],[2074.36,-6186.95,10.4,0.055],[2073.57,-6186.83,10.45,0.061],[2073.87,-6187.12,10.4,0.057],[2073.37,-6187.08,10.35,0.08],[2073.28,-6187.18,10.45,0.059],[2073.06,-6187.45,10.53,0.127],[2073.03,-6187.5,10.45,0.127],[2073.12,-6187.38,10.42,0.097],[2073.73,-6187.67,10.4,0.055],[2074.77,-6187.06,10.32,0.062],[2074.82,-6187.07,10.32,0.055],[2074.69,-6187.06,10.35,0.055],[2074.83,-6187.11,10.3,0.055],[2074.79,-6187.15,10.31,0.055],[2075.07,-6186.75,10.34,0.055],[2074.42,-6186.95,10.39,0.055],[2073.65,-6186.74,10.35,0.055],[2073.74,-6186.64,10.35,0.056],[2073.82,-6187.22,10.41,0.068],[2073.86,-6187.37,10.41,0.055],[2073.81,-6187.57,10.4,0.055]];
const HONEYSUCKLE = [[2075.35,-6185.49,10.62,0.06],[2075.27,-6185.58,10.63,0.06],[2075.09,-6185.01,10.29,0.06],[2075.45,-6185.55,10.46,0.06],[2075.16,-6185.74,10.44,0.06],[2075.42,-6185.95,10.45,0.06],[2075.47,-6185.33,10.55,0.06],[2075.36,-6186.11,10.44,0.06],[2075.52,-6186.08,10.43,0.06]];
// How high the rambler lies over the wall and the verge: [from the wall's line towards the lane, height].
const OVER = [[-0.7, 9.3], [-0.3, 9.75], [0.1, 9.9], [0.6, 10.05], [1.2, 10.3], [1.7, 10.38], [2.1, 10.34], [2.6, 10.2], [2.9, 9.9]], over = (s) => { if (s < OVER[0][0] || s > OVER.at(-1)[0]) return 0; for (let i = 1; i < OVER.length; i++) if (s <= OVER[i][0]) { const [a, p] = OVER[i - 1], [b, q] = OVER[i]; return p + ((q - p) * (s - a)) / (b - a); } };
const sink = (t, s) => 0.06 * Math.max(0, t - 4.2) * Math.max(0, Math.min(1, 2 - s)) - 0.09 * Math.max(0, t - 3.6) * Math.max(0, Math.min(1, s - 1.4)) + 0.3 * Math.max(0, t - 7.2); // lower towards the far end on the garden's side, so that the lawn shows, higher on the lane's, which climbs

const LEAVES = [0x4c6c2a, 0x5f8034, 0x3a5822, 0x759648, 0x88a654, 0x52662c, 0x7d8a44].map((c) => of('render', c));
function rambler(m) {
  if (m.level < 1) { hedgeOrBlock(m, [1.0, 4.6, 8.6].map((t) => { const [x, , z] = WALL.at(t, -0.75, 0); return [x, z, 9.6]; }), { high: 0.8, wide: 2.3 }); return; }
  const at = [2071, -6190], base = 9, heights = Array.from({ length: 24 }, (_, j) => Array.from({ length: 20 }, (_, i) => { const x = at[0] + i * 0.4 - WALL.x, z = at[1] + j * 0.4 - WALL.z, t = x * WALL.t[0] + z * WALL.t[1], s = -(x * WALL.n[0] + z * WALL.n[1]), y = t > 0.9 && t < 9.4 ? over(s) - sink(t, s) : 0; return y > base ? Math.round((y - base - 0.06) * 100) : 0; }));
  thicket(m, { at, cell: 0.4, base, heights, foot: 9.3, leaves: 1500, wild: () => 1, brier: LEAVES }); roseClusters(m, ROSES); roseClusters(m, HONEYSUCKLE, { looks: [0xe8c98a, 0xd98a5a, 0xf0dcae, 0xc96a4e].map((c) => of('render', c)), seed: 3 });
  // more of its bunches over the wall itself, round its far end and thinning out along it: judged, for the picture shows only those towards the lane
  roseClusters(m, Array.from({ length: 60 }, (_, i) => { const wall = i % 3, t = wall ? 1.1 + 6.6 * chance(i * 3.1) : i % 2 ? 1.0 + 0.6 * chance(i * 3.1) : 5.0 + 2.6 * chance(i * 1.7), s = wall ? 0.5 + 1.0 * chance(i * 5.3) : 0.2 + 2.2 * chance(i * 5.3), [x, , z] = WALL.at(t, -s, 0); return [x, z, over(s) - sink(t, s) + 0.03, 0.06 + 0.05 * chance(i * 7.9)]; }), { seed: 5 });
}
function garden(m) {
  if (m.level > 2) grow(m, 'valleyhouse'); else if (m.level > 0.5) plant(m.mesh, own.gardens.valleyhouse.filter((r) => ['bush', 'fern', 'greenechium', 'agapleaves', 'montbretia'].includes(r[0]) && (m.level > 1 || r[4] > 1.1)), m.level); const at = (u, o, y) => { const [x, , z] = F.at(u, o, 0); return [x, z, y]; };
  const GLOSSY = [0x5c7a2c, 0x6f8f36, 0x48651f, 0x86a344, 0x3c561c, 0x9ab04e].map((c) => of('render', c)); leafMound(m, at(-0.8, -1.7, 7.65), 1.25, 3.5, { looks: GLOSSY, size: 0.095, thick: 0.85, core: 1.02, seed: 3 }); // the great glossy shrub against the gable
  leafMound(m, [2064.2, -6185.0, 8.2], 1.35, 3.1, { looks: GLOSSY, size: 0.1, thick: 0.6, core: 1.02, seed: 8 }); // and the round one beyond the echium
  treeFern(m, F, -2.26, -4.9, 8.75, { high: 2.0, trunk: 0.5, seed: 4 });
  airy(m, F, { at: [1.35, 0.75], floor: () => 7.5, stems: [[0.3, 0.16, 0.95], [2.2, 0.2, 0.9], [4.1, 0.14, 1.05], [5.4, 0.3, 0.75], [1.2, 0.34, 0.7]], forks: 4, thick: 0.014, bark: of('render', 0x5f6a3a), looks: [0x7d9f45, 0x93b356, 0x6a8a38, 0xa6c268].map((c) => of('render', c)), size: 0.06, spray: 6, leafy: 3, seed: 2 }); // a young feathery shrub before the first window
  const RED = [0xa81c2e, 0xbd2c3c, 0x8f1426, 0xc8404c].map((c) => of('render', c)), heads = (list, looks, seed) => roseClusters(m, list.map(([u, o, y, r]) => [...at(u, o, y), r]), { looks, seed }); // red roses in the bed along the front
  heads(Array.from({ length: 30 }, (_, i) => [3.0 + 6.3 * chance(i * 2.3), 1.1 + 1.3 * chance(i * 4.1), 8.55 + 0.45 * chance(i * 6.7), 0.05 + 0.03 * chance(i)]), RED, 9);
  if (m.level < 2) return; const STONE = of('concrete', 0x8b8570), T = [[-0.62, -0.02], [-0.95, -0.55]]; // the old stone trough at the corner
  box(m, F, ...T[0], ...T[1].map((v) => v), 7.5, 7.92, STONE); box(m, F, -0.55, -0.09, -0.9, -0.6, 7.9, 7.925, of('concrete', 0x3b3527));
  sward(m, F, { ring: [[-4.2, -2.2], [-2.9, -3.2], [-2.5, 0.2], [-0.4, 0.8], [-0.6, 3.6], [-3.4, 4.6], [-4.6, 1.5]], floor: (u, o) => 7.95 + 0.17 * Math.max(0, -u - 0.3) + 0.02 * o, high: [0.03, 0.09], many: 300, thin: 0.2, seed: 6 });
}

export const VALLEY_HOUSE = { 233562814: built(walls, roofs, porch, garden, rambler) };
