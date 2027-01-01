// Higher Town, St Martin's, round the phone box: the slate house with its low west wing and lean-to, the low wide shed across the yard, and the long patched shed up the side of the lane that leads to the bakery.
// Read from P710 (the house and the lean-to, looking east) and P831 (the wing, the yard shed's gable and the long shed's gable, looking west), solved together with the laser survey; P1709 for the long shed's back roofs, P1708's left edge for its far end, P287 and P289 for the house's east gable, P54 from the air for the south side and the yard shed's roof, P337 for its gable.
// M is the house's wall on the lane, N the lean-to's, W the wing's: u from the left as each is seen from the lane, o out of it. E is the yard shed's wall on the lane, D the long shed's on its yard: u from the lane inward, o = 0 along the field wall's line. Heights are metres over mean sea.
// Judged: the house's south side but for the openings P54 shows, its west gable and the roof between house and wing (the survey has one there), the wing's back; the yard shed's south and west sides; the long shed's yard side beyond its first door.
import { brickStack, chance, corrugated, gutter, pipe, ridge, rolltiles } from '../kit.js';
import { Frame, lin } from '../parts.js';
import { laid } from '../hewn.js';
import { lichen, slated } from '../recipes.js';
import { sward } from '../thicket.js';
import { built, edged, gloss, of, paint, turnedAt } from '../kit/basics.js';
import { drumCowl, pipeStem, tiledPot } from '../kit/chimneys.js';
import { bentPipe, gutterEither, slackWire, telegraphPole } from '../kit/fittings.js';
import { pedestalTable } from '../kit/furniture.js';
import { flowerTray, grow, set } from '../kit/planting.js';
import { bargeLine, mossClumps, oldSheets, slatePitch, sunPanels, twoSlopes, vergeSlates, vergeStrip } from '../kit/roofs.js';
import { backBlock, endWall, levelBoards, limeFlakes, rubbleFace, splitStone, uprightBoards } from '../kit/walls.js';
import { looseStone } from '../kit/yardwalls.js';

const M = new Frame(3031.056, -5540.786, -0.7387, 0.6741), N = new Frame(3025.89, -5541.555, -0.7387, 0.6741), W = new Frame(3022.097, -5539.773, -0.9017, 0.4324), E = new Frame(3012.481, -5535.985, -0.8806, 0.4738), D = new Frame(3011.15, -5539.836, -0.512, -0.859), S0 = new Frame(3011.15, -5539.836, 0.859, -0.512), BOX = new Frame(3023.321, -5540.741, -0.8838, 0.4679);
const WHITE = gloss(0xe6e7e3), PEELED = gloss(0x9b998e), GUTTER = gloss(0x828a8e, 'grey'), BLACK = gloss(0x232428, 'black'), LEAD = of('render', 0x848c93), DARK = of('render', 0x141517), CEMENT = of('concrete', 0x8b877c), box = edged(0.006);
const stone = (tones, mortar, far, more = {}) => ({ tones: tones.map(lin), mortar: of('concrete', mortar), far: of('rubble', far), lay: laid, pale: 0.35, cell: 0.07, ...more });
// Grey-green squared blocks in broad pale lime, with pins between them (P710); the wing greyer and rougher; the lean-to brown and lichened; the long shed's gable under the rags of its limewash.
const BLOCKS = stone([0x77776c, 0x6b6c62, 0x838074, 0x5f6159, 0x7c7869, 0x8a8678], 0x9a917f, 0x7b7a70, { high: [0.22, 0.4], long: [1.0, 1.9], slips: 0.8, joint: 0.034, pale: 0.2, moss: 0.3, cell: 0.05 }), WING = stone([0x837d73, 0x746e65, 0x918a7e, 0x68635b, 0x8b8070, 0x9a9386], 0xa09684, 0x817b71, { high: [0.1, 0.26], long: [1.1, 2.9], slips: 0.6, joint: 0.032 }), LOW = stone([0x6f675a, 0x7d7464, 0x5f594e, 0x857b6a, 0x70695f], 0x8d7f69, 0x736b5f, { high: [0.14, 0.27], long: [1.0, 2.2], slips: 0.7, joint: 0.032, pale: 0.4, moss: 0.25 }), LIMED = stone([0xd6d1c6, 0xc2bcb0, 0xdfdbd2, 0xb0a99c, 0xcdc4b5, 0xe4e1d9], 0xe3dfd6, 0xd0cbc1, { high: [0.1, 0.24], long: [1.1, 2.8], slips: 0.6, joint: 0.034 }), PIER = stone([0x8d877c, 0x7f796e, 0x9a9488, 0x757067], 0x9d9585, 0x88827a, { high: [0.26, 0.46], long: [1.0, 1.6], slips: 0.3, joint: 0.018 });
const SLATES = { slate: [0x33363a, 0x393c3f, 0x2f3235, 0x3d3f41, 0x36383b], growth: [0x7a6a34, 0x8a7436, 0x6c6138], vary: 0.14 }, NARROW = { slate: [0x383a3d, 0x313337, 0x3f4143, 0x2d2f32], growth: [0x6d6338, 0x5d5a38], vary: 0.14 };
const wall = (how, seed) => (m) => (g, w) => (how.tones ? rubbleFace(m, g, w, how, seed) : m.wall(g, { ...w, look: how }));
const HUNG = { looks: [0x3e434a, 0x464b52, 0x373b41, 0x4c5056].map((h) => of('concrete', h)), wide: 0.3, deep: 0.17 }, RENDER = of('render', 0xb9a998);

// ---- The house
const H = { L: 14.2, d: -4.29, mid: -2.145, top: 32.4, eave: 30.56, foot: 27.3, low: 26.2 }, over = (o) => H.top - ((H.top - H.eave) * Math.abs(o - H.mid)) / 2.145;
const gable = (r, drop = 0.05) => [[r.d, r.eave - drop], [r.mid, r.top - drop], [0, r.eave - drop]];
function house(m) {
  const f = M, near = m.level > 2, fine = m.level > 1, B = f.back(0, 0);
  rubbleFace(m, f, { u0: 0, u1: H.L, y0: H.foot, top: [[0, H.eave - 0.05], [H.L, H.eave - 0.05]] }, BLOCKS, 3);
  endWall(m, f, 0, -1, gable(H), wall({ ...WING, cell: 0.1 }, 5)(m), H.low); endWall(m, f, H.L, 1, gable(H), wall({ ...WING, cell: 0.1 }, 7)(m), H.low);
  const one = { style: 'one', paint: WHITE, deep: 0.12, frame: 0.07 }, hole = (a, b, y0, y1, more) => ({ u0: -b, u1: -a, y0, y1, ...one, ...more });
  m.wall(B, { u0: -H.L, u1: 0, o: -H.d, y0: H.low, top: [[-H.L, H.eave - 0.05], [0, H.eave - 0.05]], look: RENDER, holes: [hole(11.5, 12.5, 29.35, 30.2, { style: 'pair' }), hole(11.5, 12.5, 27.5, 28.5, { style: 'pair' }), hole(9.45, 10.5, 26.72, 28.75, { style: 'pair', sill: false })] });
  backBlock(m, f, 4.3, 7.5, H.d - 1.5, H.d, 28.1, 28.75, RENDER, { roof: of('slate', 0x4a4c50), foot: H.low });
  // dark slates, lichen along the top; a ridge of pale tiles furred with lichen
  const grown = lichen({ ridge: 0.28, all: 0.05, seed: 4 });
  for (const s of [1, -1]) slatePitch(m, f, { u0: -0.05, u1: H.L + 0.05, top: [H.mid, H.top], foot: [s > 0 ? 0.12 : H.d - 0.12, H.eave - 0.1], kind: SLATES, grown, seed: 11 + s, wide: 0.3, gauge: 0.2, spout: GUTTER, fascia: of('concrete', 0x6e6a62), high: 0.1 });
  if (fine) { ridge(m, f, 0.85, 5.72, H.mid, H.top + 0.07, 0.86, of('concrete', 0x8d8a78), { r: 0.12, long: 0.46 }); ridge(m, f, 6.5, H.L + 0.05, H.mid, H.top + 0.07, 0.86, of('concrete', 0x8d8a78), { r: 0.12, long: 0.46 }); }
  if (near) for (const [u, n] of [[0.95, 16], [5.3, 14], [6.9, 14]]) for (let i = 0; i < n; i++) { const o = H.mid + 0.45 + 0.9 * chance(i + u), l = 0.05 + 0.13 * chance(i * 3 + u), a = u - 0.9 + 0.9 * chance(i * 7 + u), w = 0.02 + 0.03 * chance(i * 5), P = (q, v) => [q, o + v, over(o + v) + 0.043]; m.flat(f, [P(a, 0), P(a + w, 0.02), P(a + w * 0.7, l), P(a + w * 0.2, l)], [0, 0.65, 0.75], of('slate', 0x5f6264)); } // lime washed down from the stacks
  stacks(m); if (!fine) return;
  pipe(m, B, -0.15, -H.d, 26.7, 30.4, WHITE, -H.d + 0.14);
  if (near) bentPipe(m, f, [[2.83, 0.03, 30.5], [2.8, 0.025, 29.7]], BLACK, 0.007);
}
function stacks(m) {
  const f = M, near = m.level > 2, BRICKS = [0x634036, 0x6f4a3e, 0x56372f, 0x775445, 0x4d3029].map((h) => of('concrete', h)), LIME = of('concrete', 0x8f8676), CLAY = of('concrete', 0x783a2e);
  brickStack(m, f, { u: 0.5, o: H.mid, y0: 31.6, y1: 33.0, w: 0.62, l: 0.88, bricks: BRICKS, mortar: LIME, pots: 0, foot: 0.62, footing: LEAD, seed: 3 }); brickStack(m, f, { u: 6.12, o: H.mid, y0: 31.6, y1: 33.05, w: 0.72, l: 0.88, bricks: BRICKS, mortar: LIME, pots: 0, foot: 0.62, footing: LEAD, seed: 8 });
  tiledPot(m, f, 0.42, H.mid, 33.0, { high: 0.42, look: CLAY }); if (m.level < 1) return; drumCowl(m, f, 5.95, H.mid, 33.05, CLAY, { look: CLAY, wide: 0.42 }); tiledPot(m, f, 6.34, H.mid, 33.05, { high: 0.45, look: CLAY });
  if (m.level < 2) return; m.mesh.bar(f.at(0.6, H.mid + 0.5, 31.9), f.at(0.66, H.mid + 0.46, 34.82), 0.019, GUTTER, 8); for (const y of [32.5, 32.85]) box(m, f, 0.55, 0.69, H.mid + 0.4, H.mid + 0.52, y, y + 0.03, GUTTER);
  // the second stack is bound with a strap of galvanised steel under its top
  if (near) { const a = 5.72, b = 6.52, p = H.mid - 0.485, q = H.mid + 0.485; for (const y of [32.66, 32.8]) { box(m, f, a, b, q, q + 0.008, y, y + 0.035, GUTTER); box(m, f, a, b, p - 0.008, p, y, y + 0.035, GUTTER); box(m, f, a - 0.008, a, p, q, y, y + 0.035, GUTTER); box(m, f, b, b + 0.008, p, q, y, y + 0.035, GUTTER); } }
}

// ---- The wing, one storey, its gable end to the phone box
const BARE = { split: [], curtains: false }; // one pane, nothing hung behind it
const V = { L: 6.5, d: -4.19, mid: -2.095, top: 31.39, eave: 29.66, foot: 27.2 };
function wing(m) {
  const f = W, near = m.level > 2, fine = m.level > 1, B = f.back(0, 0), one = { style: BARE, paint: WHITE, frame: 0.075, deep: 0.1, sill: false };
  rubbleFace(m, f, { u0: 0, u1: V.L, y0: V.foot, top: [[0, V.eave - 0.05], [V.L, V.eave - 0.05]], holes: [{ u0: 1.3, u1: 1.95, y0: 28.62, y1: 29.52, ...one }, { u0: 4.05, u1: 4.5, y0: 28.62, y1: 29.52, ...one }] }, WING, 13);
  const pane = { u0: -2.64, u1: -1.64, y0: 29.05, y1: 30.3 }; endWall(m, f, 0, -1, gable(V), wall(WING, 15)(m), V.foot, [{ ...pane, ...one, style: BARE, frame: 0.085, deep: 0.07 }]); endWall(m, f, V.L, 1, gable(V), wall({ ...WING, cell: 0.1 }, 17)(m), V.foot);
  rubbleFace(m, B, { u0: -V.L, u1: 0, o: -V.d, y0: V.foot, top: [[-V.L, V.eave - 0.05], [0, V.eave - 0.05]] }, { ...WING, cell: 0.1 }, 19);
  for (const s of [1, -1]) slatePitch(m, f, { u0: -0.1, u1: V.L + 0.08, top: [V.mid, V.top], foot: [s > 0 ? 0.14 : V.d - 0.14, V.eave - 0.11], kind: NARROW, grown: lichen({ ridge: 0.12, all: 0.05, seed: 6 }), seed: 21 + s, wide: 0.3, gauge: 0.19, spout: WHITE, fascia: WHITE, high: 0.15 });
  if (fine) ridge(m, f, -0.1, V.L + 0.08, V.mid, V.top + 0.06, 0.82, of('concrete', 0x45464a), { r: 0.11, long: 0.45 });
  // up the gable a bed of cement under the slates' edge, and slates hung flat below it
  const G = f.across(0, 0, -1), low = [0.14, V.eave - 0.11], far = [V.d - 0.14, V.eave - 0.11], peak = [V.mid, V.top]; bargeLine(m, G, [far, peak, low].map(([o, y]) => [o, y + 0.0]), 0.105, 0.075, CEMENT); if (m.level > 0.5) { vergeSlates(m, G, [far[0] + 0.1, far[1]], [peak[0], peak[1] - 0.09], 3, HUNG); vergeSlates(m, G, [peak[0], peak[1] - 0.09], [low[0] - 0.1, low[1]], 5, HUNG); }
  if (m.level > 0.5) { pipeStem(m, f, 2.43, -0.5, 29.85, 30.6, 0.055, WHITE); pipeStem(m, f, 2.43, -0.5, 30.56, 30.69, 0.085, WHITE); } if (!fine) return;
  box(m, G, pane.u0 - 0.1, pane.u1 + 0.06, -0.02, 0.07, pane.y0 - 0.05, pane.y0, of('slate', 0x4b4b4a)); box(m, G, pane.u0 - 0.06, pane.u1 + 0.1, -0.05, 0.025, pane.y1, pane.y1 + 0.11, of('boards', 0x77716a)); box(m, G, pane.u0 - 0.35, pane.u1 + 0.2, -0.02, 0.06, pane.y1 + 0.14, pane.y1 + 0.165, of('slate', 0x54534f));
  m.flat(f, [[2.3, -0.38, 30.02], [2.56, -0.38, 30.02], [2.56, -0.62, 30.22], [2.3, -0.62, 30.22]], [0, 0.64, 0.77], LEAD); m.mesh.bar(f.at(2.43, -0.5, 29.86), f.at(2.43, -0.5, 30.1), 0.095, LEAD, near ? 14 : 7); for (const u of [1.3, 4.05]) box(m, f, u - 0.05, u + (u < 2 ? 0.7 : 0.5), -0.05, 0.05, 28.57, 28.62, of('slate', 0x55544f));
  pipe(m, f, 6.42, 0, 27.95, 29.46, WHITE, 0.16);
  // the roof over the gap between wing and house, and the wall that closes it
}
function gap(m) {
  const f = M, [a, b, c, d] = [[8.5, 1.28], [12.9, 2.6], [12.9, 0], [8.85, 0]].map(([u, o], i) => [u, o, i < 2 ? 29.62 : 29.8]); m.flat(f, [a, b, c, d], [0, 0.1, 1], of('concrete', 0x4f5052)); m.flat(f, [a, d, [d[0], 0, 28.6], [a[0], a[1], 28.6]], [-1, -0.3, 0], LEAD);
  endWall(m, f, 12.9, 1, [[0, 29.8], [2.6, 29.62]], wall({ ...WING, cell: 0.1 }, 23)(m), 27.0);
}

// ---- The lean-to between them: slates on a wall not a stride high. Its eaves drop a little towards the phone box, while its top runs level along the house, so the roof is drawn in a frame that twists the same way.
const DEEP = 4.02, sag = (u, o) => 0.1 * u * Math.max(0, Math.min(1.05, 1 + o / DEEP)), T = { t: N.t, n: N.n, at: (u, o, y) => N.at(u, o, y - sag(u, o)) }, Z = { eave: 28.66, fall: 0.219 };
const GABLE = (o) => 4.37 - 0.307 * o; // where the wing's gable stops it
const leanAt = (f, u, o) => { const [x, , z] = f.at(u, o, 0), a = x - N.x, b = z - N.z, p = a * N.t[0] + b * N.t[1], q = a * N.n[0] + b * N.n[1]; return Z.eave - Z.fall * q - sag(p, q); }; // the roof's height under a place of another wall's frame
function leanto(m) {
  const near = m.level > 2, fine = m.level > 1, run = DEEP, k = Math.hypot(1, Z.fall), top = [-run, Z.eave + Z.fall * run], foot = [0.14, Z.eave - Z.fall * 0.14], v2o = (v) => top[0] + v / k, left = (v) => 0.05 + v2o(v) * 0.182, right = (v) => GABLE(v2o(v)) - 0.02;
  slated(m, T, { left, right, top, foot, ...NARROW, grown: lichen({ ridge: 0, all: 0.07, seed: 9 }), wide: 0.36, gauge: 0.24, thick: 0.02, seed: 31, backed: false });
  for (let i = 0; i < 3; i++) for (let j = 0; j < 2; j++) { const at = (a, b) => { const o = -DEEP + ((DEEP + 0.1) * b) / 2, l = 0.05 + o * 0.182; return [l + ((GABLE(o) - l) * a) / 3, o, Z.eave - Z.fall * o - 0.035]; }; m.flat(T, [at(i, j), at(i + 1, j), at(i + 1, j + 1), at(i, j + 1)], [0, Z.fall, 1], DARK); }
  rubbleFace(m, N, { u0: 0.05, u1: 4.37, y0: 27.4, top: [[0.05, 28.5], [4.37, 28.07]] }, LOW, 33); const end = N.at(0.05 - DEEP * 0.182, -DEEP, 0), F = new Frame(end[0], end[2], N.x + N.t[0] * 0.05 - end[0], N.z + N.t[1] * 0.05 - end[2]); rubbleFace(m, F, { u0: 0, u1: 4.08, y0: 27.4, top: [[0, 29.42], [4.08, 28.52]] }, { ...LOW, cell: 0.1 }, 35); if (m.level < 1) return;
  const seg = [0.05, 1.3, 2.9, 4.3], A = W.across(0, 0, -1), e = Z.eave - 0.03; for (let i = 1; i < seg.length; i++) { const [a, b] = [seg[i - 1], seg[i]], low = e - 0.13; m.flat(T, [[a, 0.11, low], [b, 0.11, low], [b, 0.11, e + 0.02], [a, 0.11, e + 0.02]], [0, 1, 0], PEELED); m.flat(T, [[a, 0, low], [b, 0, low], [b, 0.11, low], [a, 0.11, low]], [0, 0, -1], PEELED); m.mesh.bar(T.at(a - (i < 2 ? 0.06 : 0), 0.17, e - 0.13), T.at(b, 0.17, e - 0.13), 0.042, GUTTER, near ? 12 : 6); }
  { const P = (o, h) => [0.045 + o * 0.182, o, Z.eave - Z.fall * o + h]; m.flat(T, [P(0.11, -0.16), P(-DEEP, -0.16), P(-DEEP, 0.02), P(0.11, 0.02)], [-1, 0.18, 0], PEELED); }
  // lead where it meets the house and the wing
  const lead = (g, pts, hi) => { for (let i = 1; i < pts.length; i++) { const [[a, p], [b, q]] = [pts[i - 1], pts[i]]; m.flat(g, [[a, 0.025, p - 0.02], [b, 0.025, q - 0.02], [b, 0.025, q + hi], [a, 0.025, p + hi]], [0, 1, 0], LEAD); m.flat(g, [[a, 0.025, p + 0.05], [b, 0.025, q + 0.05], [b, 0.15, q + 0.045], [a, 0.15, p + 0.045]], [0, 0.3, 1], LEAD); } };
  lead(M, [2.6, 4, 5.5, 7, 8.5].map((u) => [u, leanAt(M, u, 0)]), 0.12); lead(A, [-4.19, -3, -2, -1.2].map((o) => [o, leanAt(W, 0, o)]), 0.13); if (!fine) return;
  if (near) for (const u of [0.1, 1.9, 3.4]) m.mesh.bar(T.at(u - 0.05, 0.17, e - 0.13), T.at(u + 0.05, 0.17, e - 0.13), 0.052, GUTTER, 12);
  bentPipe(m, N, [[0.06, 0.17, 28.49], [0.06, 0.16, 28.38], [0.0, 0.08, 28.02], [0.0, 0.2, 27.95]], GUTTER, 0.038);
  mossClumps(m, T, [[-0.4, -2.95, 0.22, 110], [-0.05, -3.5, 0.3, 200], [0.5, -3.35, 0.35, 170], [0.1, -2.6, 0.2, 50], [1.4, -3.6, 0.4, 150], [2.1, -3.4, 0.4, 90]], (o) => Z.eave - Z.fall * o + 0.03, { seed: 3 });
}

// ---- Before the house: the sloping slab under the lean-to, the phone box's corner, kerb stones, the flower stall, the pole
function forecourt(m) {
  const near = m.level > 2, SLAB = of('concrete', 0x77746c), EARTH = of('concrete', 0x5f5a4f);
  const up = [0, 0.2, 1], slab = (u, o) => [u, o, 28.0 - 0.13 * o]; for (const [p, q] of [[-0.33, 0.75], [0.75, 1.6], [1.6, 2.4]]) { const out = (u) => 0.36 + 0.6 * (u + 0.33); m.flat(N, [slab(p, 0), slab(q, 0), slab(q, out(q)), slab(p, out(p))], up, SLAB); } m.flat(N, [[2.38, 0, 27.84], [4.4, 0, 27.84], [3.46, 2.66, 27.84], [2.38, 2.0, 27.84]], [0, 0, 1], SLAB);
  m.flat(W, [[-0.9, 0, 27.84], [6.5, 0, 27.86], [6.5, 1.5, 27.93], [-0.9, 1.5, 27.85]], [0, 0, 1], EARTH);
  if (m.level >= 1) box(m, BOX, -0.04, 0.95, -0.95, 0.05, 27.5, 27.8, of('concrete', 0x6a6757)); // the plinth of the phone box
  const POLE = [3022.15, -5540.05], TARRED = of('concrete', 0x4f4236); telegraphPole(m, POLE, 27.6, 35.6, { turn: 2.1, look: TARRED, r: 0.115 }); if (m.level < 1) return; slackWire(m, [3022.15, 35.3, -5540.05], [3061, 40.3, -5527.4], 0.9, 0.006); slackWire(m, [3022.15, 35.1, -5540.05], M.at(2.83, 0.06, 30.52), 0.12, 0.006); if (m.level < 2) return;
  { const P = new Frame(3022.15, -5540.05, -0.52, -0.854); for (const [y, h, w] of [[29.34, 0.055, 0.09], [29.2, 0.11, 0.1]]) box(m, P, -w / 2, w / 2, 0.1, 0.125, y, y + h, WHITE); }
  const kerb = [[-4.75, 0.78], [-3.9, 0.96], [-3.0, 1.13], [-2.2, 1.28], [-1.4, 1.42], [-0.6, 1.53], [0.3, 1.62]]; for (let i = 1; i < kerb.length; i++) { const [a, b] = [kerb[i - 1], kerb[i]], p = W.at(...a, 0), q = W.at(...b, 0), l = Math.hypot(q[0] - p[0], q[2] - p[2]), g = new Frame(p[0], p[2], q[0] - p[0], q[2] - p[2]); splitStone(m, g, 0.02, l - 0.03, -0.24, 0.0, 27.7, 27.95 + 0.021 * (a[0] + b[0]) * 0.5 + 0.02 * chance(i), of('concrete', [0x8a867b, 0x7c786e, 0x948f83][i % 3]), i, 0.01); }
  // for sale by the wall: trays of petunias on an old oak table and a trestle, buckets and a blue crate below
  const PET = ['petunias', 'petunias', 'redpetunias', 'darkpetunias', 'pinkdaisies']; pedestalTable(m, W, 2.95, 0.75, 27.86, { long: 1.3, wide: 0.8, high: 0.68 }); const top = 28.54, OLD = of('boards', 0x8b8478);
  flowerTray(m, W, [2.25, 2.85], [0.38, 1.12], top, ['petunias', 'darkpetunias', 'pinkdaisies'], { seed: 2 }); flowerTray(m, W, [2.9, 3.55], [0.38, 1.12], top, PET, { seed: 5, high: 0.3 });
  const trestle = (u0, u1, o0, o1, y) => { for (const o of [o0, o1 - 0.1]) box(m, W, u0, u1, o, o + 0.1, y - 0.05, y, OLD); for (const u of [u0 + 0.12, u1 - 0.12]) { box(m, W, u - 0.05, u + 0.05, o0, o1, y - 0.13, y - 0.05, OLD); for (const [o, d] of [[o0 + 0.05, -0.1], [o1 - 0.05, 0.1]]) m.mesh.bar(W.at(u, o, y - 0.08), W.at(u + (u > (u0 + u1) / 2 ? 0.12 : -0.12), o + d, 27.88), 0.03, OLD, 4); } };
  trestle(2.95, 4.5, 1.18, 1.62, 28.42); flowerTray(m, W, [3.0, 4.45], [1.18, 1.62], 28.42, ['petunias', 'redpetunias', 'pinkdaisies'], { seed: 9, high: 0.28 }); trestle(3.7, 5.9, 0.5, 1.1, 28.5); flowerTray(m, W, [3.72, 4.8], [0.48, 1.12], 28.5, ['redpetunias', 'petunias', 'redpetunias'], { seed: 15, high: 0.32 }); flowerTray(m, W, [4.85, 5.88], [0.48, 1.12], 28.5, ['petunias', 'pinkdaisies', 'redpetunias', 'darkpetunias'], { seed: 19, high: 0.34 });
  for (const [u, o, k] of [[2.7, 1.28, 0], [3.1, 1.08, 1]]) { const [x, , z] = W.at(u, o, 0); m.mesh.lathe({ x, z, sides: near ? 16 : 7, rings: [[0.02, 27.89], [0.11, 27.89], [0.15, 28.17], [0.155, 28.18], [0.135, 28.175], [0.11, 28.0]], ...gloss(k ? 0xe3e5e2 : 0xd5d8d6) }); } { const BLUE = gloss(0x2544a0); for (const q of [[4.9, 5.4, 1.1, 1.13], [4.9, 5.4, 1.47, 1.5], [4.9, 4.93, 1.13, 1.47], [5.37, 5.4, 1.13, 1.47]]) box(m, W, ...q, 27.92, 28.2, BLUE); box(m, W, 4.9, 5.4, 1.1, 1.5, 27.92, 27.95, BLUE); }
  flowerTray(m, W, [1.9, 2.5], [0.75, 1.15], 27.88, ['petunias', 'darkpetunias'], { seed: 12, high: 0.28 });
  const slabAt = (o) => 28.005 - 0.13 * o; mossClumps(m, N, [[0.3, 0.14, 0.2, 120], [0.9, 0.16, 0.3, 260], [1.5, 0.16, 0.3, 240], [2.1, 0.18, 0.28, 160], [0.5, 0.5, 0.25, 90], [1.4, 0.5, 0.3, 60]], slabAt, { seed: 21, looks: [0x5b5a2c, 0x4c4c26, 0x676134, 0x454423] }); // moss on the slab under the drip of the eaves
}
// Grass that has crept over the kerb, straw and green (P710), round the phone box's foot, over the strip between lane and track, and rank before the long shed's door (P831).
function verges(m) {
  const looks = [0x6d7a3a, 0x8a8a4c, 0xa39a5e, 0x5f7034, 0x7c8342, 0xb0a670, 0x55692f].map((h) => of('render', h)), lane = (u) => 27.985 + 0.021 * Math.min(u, 0) + 0.006 * Math.max(u, 0), yard = (u) => 28.05 - 0.02 * Math.max(0, u - 9), grass = (f, ring, floor, high, many, thin, seed, fresh) => sward(m, f, { ring, floor, high, many, thin, seed, wide: 0.0035, fine: true, looks: fresh ? looks.filter((_, i) => i % 3 !== 2) : looks });
  grass(W, [[-6.3, 0.1], [-4.75, 0.72], [-3.0, 1.06], [-1.4, 1.36], [-0.5, 1.45], [-0.5, 1.72], [-1.5, 1.72], [-3.0, 1.44], [-4.7, 1.12], [-6.3, 0.55]], lane, [0.05, 0.19], 1700, 0.18, 2); grass(W, [[-0.5, 1.52], [2, 1.6], [6.3, 1.55], [6.3, 1.72], [2, 1.78], [-0.5, 1.72]], lane, [0.03, 0.12], 700, 0.45, 3);
  grass(BOX, [[-0.3, -0.1], [-0.05, 0.02], [0.95, 0.06], [1.15, -0.2], [1.1, 0.35], [0.4, 0.55], [-0.2, 0.4]], () => 27.84, [0.05, 0.22], 900, 0.3, 4);
  grass(S0, [[10.9, 1.25], [11.9, 1.6], [13.2, 2.1], [14.9, 2.75], [14.9, 3.5], [13.2, 2.7], [11.8, 2.05], [10.9, 1.7]], yard, [0.04, 0.17], 1500, 0.15, 5, true); grass(S0, [[3.4, 0.1], [8.0, -0.2], [8.2, 0.5], [3.5, 0.75]], yard, [0.08, 0.3], 900, 0.15, 6, true); grass(S0, [[9.2, -1.0], [12.3, -0.9], [12.4, 0.2], [10.8, 1.1], [9.4, 0.3]], yard, [0.08, 0.3], 800, 0.15, 7, true);
}
const garden = (m) => grow(m, 'phoneboxhouse');

// ---- The low shed across the yard: sheets on a shallow roof, two of its bays under solar panels
const Y = { L: 10.9, d: -9.95, mid: -4.975, top: 31.44, eave: 29.29, foot: 26.9 }, RED = of('boards', 0x6f2f28), PALE = of('render', 0xc4beb1);
function yardshed(m) {
  const f = E, near = m.level > 2, fine = m.level > 1, B = f.back(0, 0), G = f.across(0, 0, -1), fall = (Y.top - Y.eave) / 4.975, roof = (o) => Y.top - fall * Math.abs(o - Y.mid), line = (a, b) => [[a, roof(a) - 0.1], ...(a < Y.mid && b > Y.mid ? [[Y.mid, Y.top - 0.1]] : []), [b, roof(b) - 0.1]];
  rubbleFace(m, f, { u0: 0, u1: Y.L, y0: 27.5, top: [[0, Y.eave - 0.08], [Y.L, Y.eave - 0.08]] }, { ...PIER, cell: 0.09 }, 41); endWall(m, f, Y.L, 1, line(Y.d, 0), wall(PALE)(m), Y.foot);
  m.wall(B, { u0: -Y.L, u1: 0, o: -Y.d, y0: 26.6, top: [[-Y.L, Y.eave - 0.08], [0, Y.eave - 0.08]], look: PALE, holes: [[-9.8, -6.9], [-6.3, -3.6], [-2.9, -1.2]].map(([a, b]) => ({ u0: a, u1: b, y0: 27.5, y1: 28.85, style: 3, paint: WHITE, frame: 0.07, deep: 0.1 })) });
  // the gable: a pier of granite, red boards, an open bay with a white shelf, then a plain wall
  rubbleFace(m, G, { u0: -0.66, u1: 0, y0: 27.5, top: line(-0.66, 0) }, PIER, 43); m.wall(G, { u0: Y.d, u1: -2.1, y0: Y.foot, top: line(Y.d, -2.1), look: PALE, holes: [{ u0: -5.2, u1: -4.2, y0: 27.35, y1: 29.35, style: 'door', leaf: 'boards', paint: gloss(0x6a2d27), sill: false, deep: 0.12 }, { u0: -8.4, u1: -6.9, y0: 28.2, y1: 29.2, style: 2, paint: WHITE, deep: 0.1 }] });
  levelBoards(m, G, { u0: -1.3, u1: -0.66, y0: 27.5, y1: 29.5, top: line(-1.3, -0.66), look: RED, high: 0.13, seed: 3 }); m.wall(G, { u0: -2.1, u1: -1.3, y0: 27.5, top: line(-2.1, -1.3), look: DARK });
  if (fine) { box(m, G, -0.74, -0.64, -0.02, 0.05, 27.5, roof(-0.7) - 0.14, WHITE); box(m, G, -1.34, -1.27, -0.02, 0.05, 27.5, roof(-1.3) - 0.14, WHITE); box(m, G, -2.1, -2.03, -0.02, 0.05, 27.5, roof(-2.06) - 0.14, WHITE); box(m, G, -2.1, -1.3, -0.02, 0.1, 28.5, 28.58, WHITE); box(m, G, -2.1, -1.3, -0.02, 0.04, 28.95, 29.0, WHITE); m.window(G, 0.01, { u0: -2.03, u1: -1.34, y0: 29.0, y1: 29.72, style: 'pair', frame: 0.04, paint: WHITE }); }
  // the roof
  const GREY = [0x8b8a80, 0x807f76, 0x97958b, 0x77766d], CLEAR = [0xb9c3c3, 0xc3cbc9, 0xaab6b8, 0xcdd2cf], P = (s, o) => [o, roof(o) + 0.02], waves = { pitch: near ? 0.146 : 0.3, deep: 0.045 };
  oldSheets(m, f, { u0: -0.16, u1: Y.L + 0.12, rows: [P(1, Y.mid), P(1, -2.4), P(1, 0.16)], tones: GREY, seed: 5 }, waves); oldSheets(m, f, { u0: 4.6, u1: Y.L + 0.12, rows: [P(1, Y.mid), P(1, -7.5), P(1, Y.d - 0.16)], tones: CLEAR, seed: 7 }, waves); oldSheets(m, f, { u0: -0.16, u1: 4.6, rows: [P(1, Y.mid), P(1, -7.5), P(1, Y.d - 0.16)], tones: GREY, seed: 9 }, waves);
  for (const u of [0.65, 2.8]) if (m.level > 0.5) sunPanels(m, f.back(0, 0), -u - 1.85, -u, [-Y.mid, Y.top + 0.1], [-Y.d, Y.eave + 0.1], 0.5, 4.3);
  if (fine) { m.flat(f, [[-0.16, Y.mid, Y.top + 0.1], [Y.L + 0.12, Y.mid, Y.top + 0.1], [Y.L + 0.12, Y.mid + 0.25, Y.top], [-0.16, Y.mid + 0.25, Y.top]], [0, 0.4, 1], of('sheet', 0x8d8c83)); m.flat(f, [[-0.16, Y.mid, Y.top + 0.1], [Y.L + 0.12, Y.mid, Y.top + 0.1], [Y.L + 0.12, Y.mid - 0.25, Y.top], [-0.16, Y.mid - 0.25, Y.top]], [0, -0.4, 1], of('sheet', 0x8d8c83)); }
  bargeLine(m, G, [[Y.d - 0.14, roof(Y.d - 0.14) + 0.01], [Y.mid, Y.top + 0.01], [0.12, roof(0.12) + 0.01]], 0.15, m.level < 1 ? 0.28 : 0.2, WHITE); if (m.level < 1) return;
  pipeStem(m, f, 2.2, -4.0, 30.85, 31.55, 0.085, of('concrete', 0x8b4a38)); mossClumps(m, f, [[0.2, -0.3, 0.5, 90], [1.2, -0.1, 0.5, 80], [0.1, -1.6, 0.4, 50], [2.6, -0.1, 0.5, 60]], (o) => roof(o) + 0.055, { seed: 8 });
  if (fine) gutterEither(m, f, 0, Y.L, Y.d - 0.18, Y.eave - 0.05, WHITE, -1);
}

// ---- The long shed: three roofs in a row, mended with whatever was to hand
const S = { a: 5.6, b: 10.8, L: 19.3, wall: 5.3, ridge: [3.65, 31.28], yard: [6.27, 30.1], field: [-0.1, 29.81], tall: [6.1, 32.15] }, BLUE = [0x5d6b7c, 0x58667a, 0x64727f], ASBESTOS = [0x5d5950, 0x57534a, 0x625d54, 0x544f47, 0x676257, 0x5a564c], waves = { pitch: 0.146, deep: 0.05 };
const shedTop = (o) => (o < S.ridge[0] ? 31.28 - 0.392 * (S.ridge[0] - o) : 31.28 - 0.45 * (o - S.ridge[0])), tallTop = (o) => (o > 6.1 ? 32.15 - 0.86 * (o - 6.1) : o > 3.7 ? 32.15 - 0.479 * (6.1 - o) : 30.95 - 0.4 * (3.7 - o));
function longshed(m) {
  const f = D, near = m.level > 2, fine = m.level > 1, B = f.back(0, 0), G = f.across(0, 0, -1), ends = (way, u, pts, how, seed, foot, holes) => endWall(m, f, u, way, pts, wall(how, seed)(m), foot, holes), slope = (o, h) => [o, h(o)];
  // the lane gable, whitewashed once; its field shoulder, its yard corner of big blocks
  ends(-1, 0, [[0, shedTop(0) - 0.06], [...S.ridge].map((v, i) => v - i * 0.06), [S.wall, shedTop(S.wall) - 0.06]], LIMED, 51, 27.6); if (near) limeFlakes(m, G, { u0: 0.1, u1: 5.1, o: 0.05, y0: 28.1, y1: 29.9, many: 420, patches: 12, seed: 3 });
  rubbleFace(m, B, { u0: -S.L, u1: 0, y0: 28, top: [[-S.L, 29.42], [-S.b, 29.42], [-S.b + 0.01, shedTop(0) - 0.06], [0, shedTop(0) - 0.06]] }, { ...WING, cell: 0.12 }, 53);
  // the yard side: a pier, the black boarded door with its glazed top, boards beyond; then walls set forward under the two other roofs
  const eave = shedTop(S.wall) - 0.06, door = { u0: 0.82, u1: 1.72, y0: 28.08, y1: 29.92 }; rubbleFace(m, f, { u0: 0, u1: 0.68, o: S.wall, y0: 27.6, top: [[0, eave], [0.68, eave]] }, PIER, 55);
  const TAR = [0x1d1c1d, 0x242224, 0x19191b]; uprightBoards(m, f, { u0: 0.68, u1: S.a, o: S.wall, y0: 27.7, top: [[0.68, eave], [S.a, eave]], holes: [{ ...door, style: null, deep: 0.05, sill: false }, { u0: 2.6, u1: 4.6, y0: 28.9, y1: 29.8, style: 3, paint: BLACK, deep: 0.05 }], tones: TAR, look: of('boards', 0x201f21), wide: 0.14, seed: 4 });
  const Q = f.at(0, S.wall, 0), K = new Frame(Q[0], Q[2], ...f.t); m.window(K, -0.04, { u0: door.u0 + 0.12, u1: door.u1 - 0.1, y0: 29.05, y1: 29.84, style: 'one', frame: 0.05, paint: BLACK }); if (m.level > 0.5) m.wall(K, { u0: door.u0, u1: door.u1, o: -0.05, y0: door.y0, top: [[door.u0, door.y1], [door.u1, door.y1]], look: of('boards', 0x222124) }); if (fine) { box(m, K, 0.72, 0.8, -0.02, 0.05, 28, 30.3, of('concrete', 0x6d5a50)); box(m, K, door.u0, door.u1, -0.06, -0.035, 28.9, 29.02, BLACK); m.mesh.bar(K.at(1.45, -0.03, 28.95), K.at(1.58, -0.01, 28.95), 0.012, GUTTER, 6); }
  ends(-1, S.a, [[S.wall, 31.1], [7.1, 31.05]], PALE, 0, 27.9); uprightBoards(m, f, { u0: S.a, u1: S.b, o: 7.1, y0: 27.9, top: [[S.a, 31.05], [S.b, 31.05]], holes: [{ u0: 6.5, u1: 8.1, y0: 29.6, y1: 30.4, style: 2, paint: WHITE, deep: 0.06 }], seed: 8, wide: 0.15 });
  rubbleFace(m, f, { u0: S.b, u1: S.L, o: 7.1, y0: 28.2, top: [[S.b, 31.25], [S.L, 31.25]], holes: [{ u0: 12.2, u1: 13.1, y0: 29.75, y1: 30.6, style: 2, paint: WHITE, deep: 0.14 }, { u0: 15.6, u1: 16.55, y0: 29.0, y1: 30.9, style: 'door', leaf: 'boards', paint: gloss(0x3a4438, 'green'), sill: false, deep: 0.16 }] }, { ...PIER, cell: 0.1 }, 57);
  const tall = [[0, 29.42], [3.7, 30.88], [3.71, 30.94], [6.1, 32.09], [7.1, 31.23]]; ends(-1, S.b, tall, of('concrete', 0x8d877b), 0, 28.6); ends(1, S.L, tall, of('render', 0xb0a592), 0, 28.6);
  // the roofs
  const U = near ? { pitch: 0.1, deep: 0.03, vary: 0.05 } : { pitch: 0.2 }, top = (o, h = shedTop, e = 0.02) => [o, h(o) + e];
  for (const [o, s] of [[S.yard[0], 1], [S.field[0], -1]]) oldSheets(m, f, { u0: -0.02, u1: S.a + 0.06, rows: [top(S.ridge[0]), top(o)], tones: s > 0 ? BLUE : ASBESTOS, wide: 2.0, seed: 3 + s }, U);
  box(m, f, S.a, S.b, 7.1, 7.135, 30.9, 31.05, of('boards', 0x6d665c)); oldSheets(m, f, { u0: S.a + 0.04, u1: S.b, rows: [top(S.ridge[0]), top(-0.1)], tones: ASBESTOS, seed: 11 }, waves); oldSheets(m, f, { u0: S.a + 0.04, u1: S.b, rows: [[3.66, 31.3], [7.25, 31.06]], tones: [0x8b8c8a, 0x7e807f], seed: 13 }, waves);
  oldSheets(m, f, { u0: S.b - 0.05, u1: S.L - 0.02, rows: [top(3.7, tallTop, -0.02), [1.75, tallTop(1.75)], [-0.14, tallTop(-0.14)]], tones: [0x55514a, 0x5b574f, 0x504c45], seed: 17, slips: { '0,0': [0.05, 0, 0xa9a29a], '1,0': [0, 0, 0x8f8981], '0,2': [0.32, 0.22, 0xb5aea8], '1,2': [0.1, -0.12, 0x948e87], '1,3': [0, 0, 0x77726a], '0,7': [0.04, 0, 0x9c8f88] } }, waves);
  oldSheets(m, f, { u0: S.b - 0.05, u1: S.L - 0.02, rows: [top(6.1, tallTop), top(3.55, (o) => 32.15 - 0.479 * (6.1 - o))], tones: ASBESTOS, seed: 19, slips: { '0,0': [0.12, 0.2, 0x8f8880], '0,1': [0, 0, 0x7d776d], '0,7': [0.03, 0, 0xa39a93] } }, waves); oldSheets(m, f, { u0: S.b - 0.05, u1: S.L - 0.02, rows: [top(6.1, tallTop), top(7.3, tallTop)], tones: ASBESTOS, seed: 23 }, waves);
  m.flat(G, [[3.66, 0.03, 31.3], [6.35, 0.03, shedTop(6.35) + 0.01], [6.35, 0.03, shedTop(6.35) - 0.3], [5.3, 0.03, shedTop(5.3) - 0.34], [3.66, 0.03, 30.98]], [0, 1, 0], gloss(0xe4e2dc)); m.wall(f, { u0: 0, u1: S.a, o: 6.2, y0: 29.88, top: [[0, 30.12], [S.a, 30.12]], look: BLACK }); if (m.level > 0.5) m.flat(f, [[0, S.wall, 29.9], [S.a, S.wall, 29.9], [S.a, 6.2, 29.9], [0, 6.2, 29.9]], [0, 0, -1], BLACK);
  if (!fine) return; box(m, G, 5.3, 6.22, -0.1, 0.02, 29.88, 30.12, BLACK);
  // ridges: folded sheet with a wavy white filler under it at the lane end, asbestos furred with lichen behind, one white piece in it
  const cap = (u0, u1, [o, y], l, r, look) => { for (const [s, k] of [[1, r], [-1, l]]) m.flat(f, [[u0, o, y + 0.1], [u1, o, y + 0.1], [u1, o + s * 0.24, y + 0.1 - 0.24 * k], [u0, o + s * 0.24, y + 0.1 - 0.24 * k]], [0, s * k, 1], look); };
  cap(-0.05, S.a, S.ridge, 0.39, 0.45, of('sheet', 0x39424e)); cap(S.a, S.b, S.ridge, 0.39, 0.07, of('sheet', 0x85806f)); for (let i = 0; i < 9; i++) cap(S.b - 0.05 + i * 0.95, S.b + 0.91 + i * 0.95 > S.L ? S.L - 0.02 : S.b + 0.91 + i * 0.95, [6.1, 32.16 + 0.012 * (i % 2)], 0.479, 0.86, i === 7 ? of('render', 0xe2dfe0) : of('sheet', [0x8f887c, 0x857b5e, 0x7d7560][i % 3]));
  if (near) for (let i = 0; i < 55; i++) { const u = 0.02 + i * 0.1, y = (o) => shedTop(o) + 0.052; m.flat(f, [[u, 3.9, y(3.9)], [u + 0.06, 3.9, y(3.9)], [u + 0.085, 4.02, y(4.02)], [u + 0.03, 4.08, y(4.08)], [u - 0.025, 4.02, y(4.02)]], [0, 0.45, 1], gloss(0xe4e6e6)); }
  if (near) set(m, f, Array.from({ length: 17 }, (_, i) => ['tuft', S.b + 0.3 + 4.2 * chance(i * 3.3), 3.62 + 0.1 * chance(i), 30.94, 0.16 + 0.14 * chance(i * 7), i])); // grass in the joint of the two slopes (P1709)
}
function bank(m) { grow(m, 'phoneboxsheds'); if (m.level > 1) set(m, S0, [['valerian', 0.9, 0.05, 29.35, 0.35, 0], ['stonecrop', 1.2, 0.04, 29.6, 0.2, 1], ['leafy', 0.5, 0.04, 29.1, 0.22, 2], ['valerian', 4.95, 0.05, 29.45, 0.45, 1], ['stonecrop', 5.1, 0.05, 29.75, 0.25, 2], ['leafy', 1.6, 0.03, 29.9, 0.18, 4]]); } // what grows out of the gable's joints

// Two or three field stones set on end of each other at the yard's mouth (P831), and the boulders by the lean-to's corner (P710).
function stones(m) {
  if (m.level < 1) return; const [x, , z] = W.at(-1.04, 5.17, 0), at = (dx, dz, turn) => turnedAt(new Frame(x + dx, z + dz, ...W.t), 0, 0, turn), LOOK = [0x8e8a80, 0x7f7b72, 0x9b968a].map((h) => of('concrete', h));
  for (const [dx, dz, turn, y, l, w, h, lean, k] of [[-0.05, 0.05, 0.25, 27.95, 0.95, 0.55, 0.26, 0.05, 0], [-0.1, 0.0, -0.1, 28.2, 0.8, 0.45, 0.14, -0.18, 2], [-0.6, -0.2, -0.3, 27.9, 0.6, 0.45, 0.28, 0, 1], [0.35, 0.3, 0.9, 27.9, 0.42, 0.34, 0.2, 0.05, 1], [-0.5, 0.3, 0.6, 27.9, 0.5, 0.4, 0.22, 0, 2]]) looseStone(m, at(dx, dz, turn), y, { l, w, h, lean }, LOOK[k], 3 + k + dx * 9);
  for (const [u, o, t, y, l, w, h, k] of [[-0.38, 0.0, 0.2, 27.9, 0.55, 0.4, 0.3, 0], [-0.3, 0.3, -0.1, 27.9, 0.42, 0.34, 0.17, 1], [-0.85, 0.15, 0.4, 27.85, 0.5, 0.4, 0.26, 2], [-0.1, 0.5, 0.8, 27.85, 0.3, 0.26, 0.13, 1], [-0.7, 0.55, 0.3, 27.85, 0.36, 0.28, 0.14, 0]]) looseStone(m, turnedAt(N, u, o, t), y, { l, w, h }, LOOK[k], 11 + k + u * 3);
}

export const PHONE_BOX_HOUSES = { 233563875: built(house, wing, gap, leanto, forecourt, stones, verges, garden), 1329040053: built(yardshed), 233563878: built(longshed, bank) };
