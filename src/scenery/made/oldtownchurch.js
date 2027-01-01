// The Old Church of St Mary the Virgin, Old Town: what was kept of the medieval church, one low room of granite between two gables with a porch on its north side, and a bell between two worn piers on the west gable.
// Read from five photographs solved together with the laser survey, within about 2 pixels: P246 and P360 (the north side and the porch), P393 (from the north-east), P1117 (the east gable and the graves), P1171 (the porch).
// M: u along the north wall from its east corner to the west, o out from it to the north, heights over mean sea. The two gables are not square to it: each runs further west towards the south.
// Judged: the west gable's face (seen only at a slant in P246: no opening shows) and the south wall, which no photograph shows but for its first metres; both are left plain. What is inside is only dark. The churchyard is oldtownchurchyard.js.
import { block, gutter } from '../kit.js';
import { Frame } from '../parts.js';
import { granite, lichen, slated } from '../recipes.js';
import { noise, stump } from '../hewn.js';
import { between, gloss, hexes, of } from '../kit/basics.js';
import { bentPipe, noticeCase, stoneCross, waterButt } from '../kit/fittings.js';
import { bargeLine, gableCopings } from '../kit/roofs.js';
import { bigQuoins, lichenFreckles } from '../kit/walls.js';
import { archStones, archedBoards, lightHoles, mullionedLights, roundArch } from '../kit/windows.js';
import { hungBell } from '../kit/churchyard.js';
import { churchyard } from './oldtownchurchyard.js';

export const M = new Frame(1114.89, -48.38, -0.9821, 0.1885);
const L = 9.71, W = 8.26, ES = 0.48, WS = 0.81, FOOT = 7.7, R = { o: -4.33, y: 14.9 }, EAVE = { n: 11.61, s: 11.59 }, at = (u, o) => { const [x, , z] = M.at(u, o, 0); return [x, z]; };
const E = between(at(ES, -W), at(0, 0)), X = between(at(L, 0), at(L + WS, -W)), S = M.back(0, -W); // the east gable (its u from the south corner), the west one (from the north corner), the south wall (u turned)
const DARK = of('render', 0x0e0d0b), BLACK = gloss(0x1d1e1f, 'black'), COPE = of('concrete', 0x98968c);
// Field granite, squared after a fashion, grey and brown by turns in wide pale joints.
const WALL = { high: [0.11, 0.24], long: [0.13, 0.5], rag: 0.04, joint: 0.009, split: 0.6, vary: 0.22, swell: 0.02, look: of('coursed', 0x86827a), mortar: of('concrete', 0x8a867d), tones: hexes([0x74726d, 0x7d7a73, 0x6b6a66, 0x858178, 0x787470, 0x706f6c, 0x817d76, 0x777065, 0x676561, 0x8a867e, 0x767571]) };
const PORCH = { ...WALL, look: of('coursed', 0x8e8678), tones: hexes([0x827c71, 0x8b8476, 0x78736a, 0x938c7e, 0x847b6d, 0x7d7971, 0x8e887b, 0x857762, 0x736f67]), high: [0.14, 0.3] };
const SHADE = { ...WALL, look: of('coursed', 0x6f6a61), mortar: of('concrete', 0x807a6f), tones: hexes([0x635e56, 0x6d675c, 0x58554f, 0x777066, 0x6a5f54, 0x605d58, 0x716b62]) };
const DRESSED = hexes([0x8c8374, 0x979081, 0x81796b, 0x9c927f]), SLATES = { wide: 0.3, gauge: 0.2, vary: 0.2, slate: [0x55565a, 0x5d5e61, 0x4e4f54, 0x646467, 0x595759], growth: [0x85827a, 0x95928a, 0x77756c, 0xa09d92] };
const stone = (m, g, wall, how, seed, spots = {}) => { granite(m, g, wall, 'coursed', { ...how, seed }); lichenFreckles(m, g, wall, { seed, many: 26, big: 1.25, ...spots }); };

const NORTH = { lights: [[4.55, 4.83], [5.04, 5.32]], y0: 10.48, y1: 11.27, sill: 0xa9a89e, seed: 2 }, EAST = (list, y0, y1, seed) => ({ lights: list.map(([a, b]) => [W + a, W + b]), y0, y1, net: 'bars', panes: [1, 4], glass: 0x2a3b4c, seed });
const HIGH = EAST([[-4.8, -4.48], [-4.25, -3.92]], 11.55, 12.53, 3), LOW = EAST([[-5.1, -4.72], [-4.5, -4.12], [-3.95, -3.58]], 9.58, 10.5, 4);
const ARCH = roundArch({ c: 7.175, r: 0.675, foot: 8.6, spring: 10.305 }), DOOR = roundArch({ c: 2.635, r: 0.535, foot: 8.33, spring: 10.05, rise: 0.27 });

function room(m, fine, near) {
  const y = EAVE.n - 0.05, top = (a, b) => [[a, y], [b, y]], far = (h) => h.map((q) => ({ ...q, style: 1, deep: 0.05, paint: gloss(0x6b665c) })), lit = (k) => (fine ? lightHoles(k) : m.level > 0.5 ? far(lightHoles(k)) : []);
  const leaf = { u0: ARCH.c - ARCH.r, u1: ARCH.c + ARCH.r, y0: ARCH.foot, y1: ARCH.top - 0.2, style: 'door', leaf: 'boards', sill: false, paint: gloss(0x2a211e, 'black'), frame: gloss(0x2a211e, 'black') };
  stone(m, M, { u0: 0, u1: L, y0: FOOT, top: top(0, L), holes: [...lit(NORTH), ...(fine ? ARCH.holes : [leaf])] }, WALL, 3);
  stone(m, S, { u0: -L - WS, u1: -ES, y0: FOOT, top: top(-L - WS, -ES) }, WALL, 5, { pale: [0xa9a89f, 0xb7a06a] });
  const gable = (g, seed, how, holes, north) => stone(m, g.f, { u0: 0, u1: g.long, y0: FOOT, top: north ? [[0, y], [-R.o, R.y - 0.02], [g.long, y]] : [[0, y], [g.long + R.o, R.y - 0.02], [g.long, y]], holes }, how, seed, seed === 7 ? { many: 40, black: 0.12, big: 1.7, pale: [0xb3b3ad, 0xa5a59f, 0xbdbdb7] } : {});
  gable(E, 7, WALL, [...lit(HIGH), ...lit(LOW)], false); gable(X, 9, SHADE, [], true);
  mullionedLights(m, M, NORTH); mullionedLights(m, E.f, HIGH); mullionedLights(m, E.f, LOW);
  if (fine) { // the round arch, one leaf shut, the other standing out into the yard, and the braced frame of an inner door behind it
    archStones(m, M, ARCH, { deep: 0.34, ring: 0.31, tones: hexes([0x979184, 0x9f998c, 0x8d877a, 0xa5a093]), seed: 4, sides: false, sill: false, mortar: WALL.mortar }); const c = ARCH.c, wood = [0x2d2120, 0x332624, 0x281d1c, 0x392a26];
    archedBoards(m, M, ARCH, -0.2, { to: c, n: 5, wood, seed: 2 }); m.flat(M, [[c - 0.72, -0.75, 8.5], [c + 0.72, -0.75, 8.5], [c + 0.72, -0.75, 11.05], [c - 0.72, -0.75, 11.05]], [0, 1, 0], DARK); for (const u of [c, c + ARCH.r + 0.004]) m.flat(M, [[u, -0.2, 8.6], [u, -0.75, 8.6], [u, -0.75, 11], [u, -0.2, 11]], [u > c ? -1 : 1, 0, 0], DARK);
    const H = M.across(c + ARCH.r + 0.02, 0.02, -1), swung = { ...ARCH, c: 0, wide: (v) => ARCH.wide(v), arc: ARCH.arc }; // its frame runs north from the hinge or from the free edge, whichever the hand of it wants
    const s = Math.sign(H.at(1, 0, 0)[0] * M.n[0] + H.at(1, 0, 0)[2] * M.n[1] - H.at(0, 0, 0)[0] * M.n[0] - H.at(0, 0, 0)[2] * M.n[1]); archedBoards(m, H, { ...swung, c: s * ARCH.r }, 0, { from: s > 0 ? 0 : -ARCH.r, to: s > 0 ? ARCH.r : 0, n: 5, wood: [0x43251f, 0x3b211c, 0x4b2b23], back: true, seed: 6 });
    if (near) { const B = gloss(0x7a4422, 'brown'), b = (...q) => block(m, M, ...q, B, { c: 0.006, back: true }); b(c + 0.02, c + 0.64, -0.5, -0.45, 10.02, 10.12); b(c + 0.02, c + 0.67, -0.5, -0.45, 9.12, 9.21); m.flat(M, [[c + 0.05, -0.45, 9.2], [c + 0.12, -0.45, 9.2], [c + 0.62, -0.45, 10.02], [c + 0.55, -0.45, 10.02]], [0, 1, 0], B); m.flat(M, [[c + 0.03, -0.6, 10.15], [c + 0.27, -0.6, 10.15], [c + 0.27, -0.6, 10.75], [c + 0.03, -0.6, 10.75]], [0, 1, 0], gloss(0x2f6a55, 'black')); m.flat(M, [[c + 0.3, -0.44, 9.13], [c + 0.44, -0.44, 9.13], [c + 0.44, -0.44, 9.19], [c + 0.3, -0.44, 9.19]], [0, 1, 0], gloss(0xe6e6e2)); }
    m.box(M, c - ARCH.r - 0.02, c + ARCH.r + 0.02, -0.5, 0.06, 8.35, 8.6, of('concrete', 0x87837a));
    // where an older opening beside it has been walled up: a straight joint down the wall
    if (near) m.box(M, 8.585, 8.6, -0.01, 0.024, 8.9, 11.2, of('concrete', 0x8c877c));
    // what is fixed to the east gable: a slate tablet, a tall pale slab
    m.box(E.f, W - 6.28, W - 5.3, 0, 0.035, 9.57, 10.2, of('concrete', 0x5f6068), { under: true }); m.box(E.f, W - 3.28, W - 2.72, 0, 0.05, 9.48, 10.6, of('concrete', 0x9d9c94), { under: true });
  }
  for (const [u, o, su, so, k, s] of [[0, 0, 1, -1, WALL, 1], [ES, -W, 1, 1, WALL, 2], [L, 0, -1, -1, WALL, 3], [L + WS, -W, -1, 1, SHADE, 4]]) bigQuoins(m, M, u, o, su, so, 8.0, y - 0.25, k.tones, s);
}

function roofs(m, fine, near) {
  const lean = (k) => (o) => (k * -o) / W, run = Math.hypot(R.o + 0.04, R.y - EAVE.n), out = (v) => R.o + (v / run) * (-0.04 - R.o), back = (v) => R.o - (v / run) * (W + R.o + 0.04), a = (o) => lean(ES)(o) + 0.2, b = (o) => L + lean(WS)(o) - 0.15;
  const grown = (u, v) => 0.05 + 0.18 * Math.max(0, noise(u / 0.9, v / 0.6, 4) - 0.45) + 0.1 * Math.exp(-((v / 0.25) ** 2));
  slated(m, M, { left: (v) => a(out(v)), right: (v) => b(out(v)), top: [R.o, R.y], foot: [-0.04 + 0.09, EAVE.n], grown, ...SLATES, seed: 3 }); slated(m, M, { left: (v) => a(back(v)), right: (v) => b(back(v)), top: [R.o, R.y], foot: [-W - 0.07, EAVE.s], grown: lichen({ ridge: 0.3, all: 0.2, seed: 8 }), ...SLATES, seed: 8 });
  for (const [o, y, s] of [[0.05, EAVE.n, 1], [-W - 0.07, EAVE.s, -1]]) { const p = s > 0 ? 0.2 : ES + 0.2, q = s > 0 ? L - 0.15 : L + WS - 0.15; m.flat(M, [[p, o, y - 0.1], [q, o, y - 0.1], [q, o, y + 0.03], [p, o, y + 0.03]], [0, s, 0], BLACK); m.flat(M, [[p, o, y - 0.1], [q, o, y - 0.1], [q, o - s * 0.07, y - 0.1], [p, o - s * 0.07, y - 0.1]], [0, 0, -1], BLACK); if (near) gutter(m, M, p, q, o, y - 0.01, BLACK, s); else if (fine) m.box(M, p, q, Math.min(o, o + s * 0.11), Math.max(o, o + s * 0.11), y - 0.1, y, BLACK, { under: true, back: true }); }
  m.box(M, 0.5, L - 0.7, R.o - 0.1, R.o + 0.1, R.y - 0.05, R.y + 0.06, of('concrete', 0x77756e));
  const C = { thick: 0.22, look: COPE }; gableCopings(m, E.f, { mid: E.long + R.o, half: [W + R.o + 0.06, -R.o + 0.06], eave: 11.56, top: R.y - 0.06, back: -0.27, front: 0.06, ...C }); gableCopings(m, X.f, { mid: -R.o, half: [-R.o + 0.06, W + R.o + 0.06], eave: 11.5, top: R.y - 0.12, back: -0.2, front: 0.05, ...C, look: of('concrete', 0xaaa9a0) });
  // the lead-grey cross on the east gable, lumpy with age
  const c = E.long + R.o; m.box(E.f, c - 0.17, c + 0.17, -0.26, 0.05, 14.98, 15.16, of('concrete', 0x85847b), { back: true }); { const K = of('concrete', 0x77776f), b = (...q) => (near ? block(m, E.f, ...q, K, { c: 0.035, back: true }) : m.box(E.f, ...q, K, { back: true })), y = 15.14; if (fine) { b(c - 0.1, c + 0.1, -0.2, -0.02, y, 15.66); b(c - 0.23, c + 0.23, -0.19, -0.03, 15.34, 15.53); } else stoneCross(m, E.f, c, -0.1, 15.1, { foot: 0.34, neck: 0.14, arms: 0.36, top: 0.57, wide: 0.45, thick: 0.17 }, K); }
}

// The bell's two piers: one thick wall standing up through the west end of the roof, parted in two, its tops worn round.
function bellGable(m, fine, near) {
  const g = X.f, tones = hexes([0x827b6b, 0x78726a, 0x8c8472, 0x706b62, 0x867a66, 0x7d7970]), how = { ...WALL, tones: [...WALL.tones, ...tones], high: [0.13, 0.25], long: [0.18, 0.5] }, o0 = -0.86, o1 = -0.03;
  const four = (a, b, y0, y1, seed, slim = 0) => { const p = [[a + slim, o1 - slim], [b - slim, o1 - slim], [b - slim, o0 + slim], [a + slim, o0 + slim]].map(([u, o]) => { const [x, , z] = g.at(u, o, 0); return [x, z]; }); p.forEach((q, i) => { const w = between(q, p[(i + 1) % 4]); stone(m, w.f, { u0: 0, u1: w.long, y0, top: [[0, y1], [w.long, y1]] }, how, seed + i, { many: 34, pale: [0xb9b6a8, 0xb89a55, 0xa9a79c] }); }); };
  four(3.28, 5.67, 13.1, 16.12, 21); m.flat(g, [[3.28, o0, 16.12], [5.67, o0, 16.12], [5.67, o1, 16.12], [3.28, o1, 16.12]], [0, 0, 1], of('concrete', 0x807a6b));
  for (const [a, b, top, s] of [[3.3, 4.15, 17.2, 31], [4.8, 5.65, 17.13, 35]]) { four(a, b, 16.1, top - 0.38, s, 0.03); if (m.level > 0.5) stump(m, g, { u0: a + 0.02, u1: b - 0.02, o0: o0 + 0.02, o1: o1 - 0.02, y0: top - 0.42, y1: top }, { courses: [0.2], tones, moss: 0.25, pale: 0.45, ragged: 0.035, lean: s > 31 ? -0.06 : 0.05, seed: s }); else m.box(g, a + 0.05, b - 0.05, o0 + 0.05, o1 - 0.05, top - 0.38, top, how.look, { back: true }); }
  const [x, , z] = g.at(4.475, -0.5, 0), G = new Frame(x, z, ...g.n.map((v) => -v)); hungBell(m, G, 0, 0, 17.0, G.n[0] * g.t[0] + G.n[1] * g.t[1] > 0 ? [-0.36, 0.36] : [0.36, -0.36]);
}

// The porch: its front square to nothing in particular, its ridge running back to the eave a little further east.
const P = { o: 3.08, a: 0.9, b: 4.3, mid: 2.6, back: 2.24, half: 1.79, top: 11.55, eave: 10.02 };
function porch(m, fine, near) {
  const g = new Frame(...at(0, P.o), ...M.t), fall = (P.top - P.eave) / P.half, line = (u) => P.top - 0.06 - fall * Math.abs(u - P.mid), dx = P.mid - P.back, slit = { u0: 1.5, u1: 1.6, y0: 9.4, y1: 9.85, style: null, sill: false, deep: 0.18 };
  stone(m, g, { u0: P.a, u1: P.b, y0: FOOT, top: [[P.a, line(P.a)], [P.mid, P.top - 0.06], [P.b, line(P.b)]], holes: fine ? DOOR.holes : [{ u0: DOOR.c - DOOR.r, u1: DOOR.c + DOOR.r, y0: DOOR.foot, y1: DOOR.top - 0.06, style: 'door', leaf: 'boards', sill: false, paint: gloss(0x2c211c, 'black'), frame: gloss(0x2c211c, 'black') }] }, PORCH, 11);
  const east = between(at(P.a - dx, 0), at(P.a, P.o)), west = between(at(P.b, P.o), at(P.b - dx, 0)), flat = (w) => [[0, P.eave - 0.02], [w.long, P.eave - 0.02]]; stone(m, east.f, { u0: 0, u1: east.long, y0: FOOT, top: flat(east) }, PORCH, 12); stone(m, west.f, { u0: 0, u1: west.long, y0: FOOT, top: flat(west), holes: fine ? [slit] : [] }, PORCH, 13);
  if (fine) { m.flat(west.f, [[1.5, -0.17, 9.4], [1.6, -0.17, 9.4], [1.6, -0.17, 9.85], [1.5, -0.17, 9.85]], [0, 1, 0], DARK); for (const [a, b] of [[1.4, 1.5], [1.6, 1.7]]) m.box(west.f, a, b, -0.05, 0.016, 9.36, 9.88, { layer: COPE.layer, color: DRESSED[1] }); }
  if (fine) { archStones(m, g, DOOR, { deep: 0.2, ring: 0.27, tones: hexes([0x8b8577, 0x958e80, 0x807a6d, 0x908979]), seed: 7, sides: true, sill: false, mortar: WALL.mortar }); archedBoards(m, g, DOOR, -0.13, { n: 6, wood: [0x33251e, 0x3b2c24, 0x2c201b], straps: [8.72, 9.9], seed: 5 }); m.box(g, DOOR.c - 0.58, DOOR.c + 0.58, -0.3, 0.1, 8.1, 8.34, of('concrete', 0x7f7a6e));
    m.box(g, 2.27, 2.82, -0.02, 0.03, 10.68, 10.93, { layer: COPE.layer, color: DRESSED[0] }); if (near) for (let i = 0; i < 4; i++) { const u = 2.36 + i * 0.105, q = of('concrete', 0x6d6557); m.box(g, u, u + 0.018, 0.028, 0.034, 10.74, 10.87, q); m.box(g, u, u + 0.06, 0.028, 0.034, 10.74 + 0.05 * (i % 3), 10.755 + 0.05 * (i % 3), q); } // the year on it is worn past reading
    noticeCase(m, g, { u0: 3.28, u1: 3.87, y0: 9.56, y1: 10.02 }); }
  // its two slopes, running back to the wall
  const from = at(P.mid, P.o), to = at(P.back, 0), D = between(from, to), F = D.f, U = F.back(0, 0), skew = dx / P.o, k = (s) => (v) => (v / Math.hypot(P.half, P.top - P.eave)) * P.half * skew * s, foot = [P.half, P.eave], barge = 0.16, kinds = { ...SLATES, slate: [0x5b6068, 0x646970, 0x535860, 0x6c6e73], gauge: 0.18, wide: 0.27 };
  slated(m, F, { left: (v) => -barge - k(1)(v), right: (v) => D.long - k(1)(v), top: [0, P.top], foot, grown: (u, v) => 0.06 + 0.15 * noise(u / 0.5, v / 0.4, 9), ...kinds, seed: 14 }); slated(m, U, { left: (v) => -D.long - k(1)(v), right: (v) => barge - k(1)(v), top: [0, P.top], foot, grown: (u, v) => 0.06 + 0.15 * noise(u / 0.5, v / 0.4, 19), ...kinds, seed: 15 });
  for (const [f, a, b] of [[F, -barge, D.long], [U, -D.long, barge]]) { const q = P.half * skew; m.flat(f, [[a, 0, P.top - 0.05], [b, 0, P.top - 0.05], [b - q, P.half, P.eave - 0.05], [a - q, P.half, P.eave - 0.05]], [0, -fall, -1], DARK); m.flat(f, [[a - q, P.half, P.eave - 0.12], [b - q, P.half, P.eave - 0.12], [b - q, P.half, P.eave + 0.03], [a - q, P.half, P.eave + 0.03]], [0, 1, 0], BLACK); m.flat(f, [[a - q, P.half, P.eave - 0.12], [b - q, P.half, P.eave - 0.12], [b - q, P.half - 0.12, P.eave - 0.12], [a - q, P.half - 0.12, P.eave - 0.12]], [0, 0, -1], BLACK); if (near) gutter(m, f, a - q + 0.02, b - q - 0.03, P.half, P.eave - 0.01, BLACK, 1); else if (fine) m.box(f, a - q, b - q, P.half, P.half + 0.11, P.eave - 0.1, P.eave, BLACK, { under: true, back: true }); }
  m.box(F, -barge, D.long, -0.09, 0.09, P.top - 0.05, P.top + 0.07, of('concrete', 0x6b6c6e), { under: true }); const edge = [[P.mid - P.half - 0.03, P.eave - 0.01], [P.mid, P.top + 0.03], [P.mid + P.half + 0.03, P.eave - 0.01]]; bargeLine(m, g, edge, barge + 0.01, 0.27, BLACK); if (fine) for (let i = 1; i < 3; i++) { const [a, p] = edge[i - 1], [b, q] = edge[i]; m.flat(g, [[a, barge + 0.01, p], [b, barge + 0.01, q], [b, barge - 0.06, q], [a, barge - 0.06, p]], [0, 0, 1], BLACK); }
  for (const [u, s, v] of [[P.a, 1, 3], [P.b, -1, 4]]) bigQuoins(m, M, u, P.o, s, -1, 8.0, 9.75, PORCH.tones, v + 40);
  if (fine) bentPipe(m, M, [[P.b + 0.15, P.o + 0.03, 9.95], [P.b + 0.15, P.o - 0.02, 9.86], [P.b + 0.06, P.o - 0.08, 9.72], [P.b + 0.06, P.o - 0.08, 8.5]], BLACK, 0.036); if (near) m.box(M, P.b, P.b + 0.11, P.o - 0.13, P.o - 0.03, 9.27, 9.32, BLACK);
  if (fine) { bentPipe(m, M, [[0.3, 0.12, 11.5], [0.3, 0.07, 11.3], [0.3, 0.07, 8.9], [0.3, 0.2, 8.75]], BLACK, 0.036); bentPipe(m, M, [[0.42, 0.14, 9.95], [0.5, 0.1, 9.7], [0.44, 0.09, 9.2], [0.3, 0.09, 9.1]], BLACK, 0.034); }
}

function southEnd(m, fine) { // the rain pipe at the south-east corner, the butt it fills and its stand (P1117)
  if (!fine) return; bentPipe(m, M, [[ES + 0.16, -W - 0.16, 11.5], [ES + 0.16, -W - 0.06, 11.25], [ES + 0.12, -W - 0.06, 9.2], [ES + 0.02, -W - 0.1, 9.0], [ES - 0.35, -W + 0.1, 8.95], [ES - 0.35, -W + 0.1, 8.55]], BLACK, 0.04); m.box(M, ES + 0.3, ES + 1.15, -W - 0.95, -W - 0.05, 8.2, 8.9, of('concrete', 0x8d897d), { back: true }); waterButt(m, M, ES + 0.72, -W - 0.5, 8.9, { high: 1.25, r: 0.34 });
}

export function oldTownChurch(mesh, level, _, Maker) {
  const m = new Maker(mesh, level), fine = level > 1, near = level > 2;
  room(m, fine, near); roofs(m, fine, near); bellGable(m, fine, near); porch(m, fine, near); southEnd(m, fine); churchyard(m, M);
}
export const OLD_TOWN_CHURCH = { 112445625: oldTownChurch };
