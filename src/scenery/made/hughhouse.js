// Hugh House on the Garrison, St Mary's (OpenStreetMap 233004435), the Duchy of Cornwall's office: two tall floors of squared granite over a low one of old brown rubble, a parapet round a hipped slate roof, two broad stacks without pots, a white doorcase
// with the Duchy's arms, and before it a tarred yard, a kerb of long stones with round granite posts, and a gun on its iron carriage on the lawn. Read from P699 (from the lawn) and P1120 (the same, some years on, with the white house beyond); both cameras
// solved together with Veronica Lodge and the laser survey, within 1.3 pixels. P442 and P447, from the sea, show the front small and agree.
// Not in any photograph, so judged: both ends, the back and its windows, and the flat-topped wing behind (its outline is the map's, its height the survey's); the rooms. Left out: the cars, and the plastic box on the small table.
// u runs along the front from its left (south) corner, o out to the east over the yard; heights are metres over mean sea level.
import { ashlar, block, chance, pipe } from '../kit.js';
import { ironGun } from '../cannon.js';
import { lichen } from '../recipes.js';
import { Frame, lin } from '../parts.js';
import { built, flipped, gloss, of, outward, tint } from '../kit/basics.js';
import { bracketLantern, slackWire } from '../kit/fittings.js';
import { graniteKerb } from '../kit/ground.js';
import { grow, hedgeAlong, leafMound, thicket } from '../kit/planting.js';
import { pedimentCase } from '../kit/porches.js';
import { hippedRoof, slateVent } from '../kit/roofs.js';
import { lichenFreckles, lichenPatches } from '../kit/walls.js';
import { hopperPipe } from '../kit/metal.js';
import { boxSash, splayedLintel } from '../kit/windows.js';
import { lichenPost, lineWall, wallGrowth } from '../kit/yardwalls.js';

const F = new Frame(60.245, -492.325, -0.08994, -0.99595), L = 23, D = 8, B = F.back(0, 0), S = outward(F, 0, -1), N = outward(F, L, 1);
const FOOT = 26.3, YARD = 26.95, BAND = 29.0, UP = 29.5, CORNICE = 36.0, COPE = 36.27, TOP = 36.63, WING = { u0: 8.8, u1: 14.2, o: -13.75, y: 37.55 };
const WHITE = gloss(0xf0f1f1), NAVY = gloss(0x16264f, 'navy'), BLACK = gloss(0x1d1e20, 'black'), BRASS = gloss(0x9a8250, 'grey'), LEAD = of('concrete', 0x6f706d), FELT = of('concrete', 0x77766f), SILLS = [0x7f7868, 0x8b8474, 0x756e5f].map((h) => of('concrete', h));
// squared granite in level courses, tan and grey; the older, browner rubble under it; the big stones of the band between
const ASHLAR = { tones: [0xa8a396, 0x9f9a8d, 0xb0ab9e, 0x979387, 0xb5b0a3, 0xa19c90, 0xada494, 0x938f84, 0xbab4a6, 0xa69d8a].map(lin), look: of('coursed', 0xa7a195), mortar: of('concrete', 0x8c8779), high: [0.25, 0.31], long: [0.42, 0.98], joint: 0.006, rag: 0.007, vary: 0.17, swell: 0 };
const RUBBLE = { tones: [0x938a78, 0x9e9483, 0x827969, 0xa59b8b, 0x8f816d, 0x7c7264, 0xa89f8e, 0x968671].map(lin), look: of('coursed', 0x8e8270), mortar: of('concrete', 0x857b6a), high: [0.17, 0.33], long: [0.22, 0.66], split: 0.3, joint: 0.007, rag: 0.022, vary: 0.24, swell: 0.014 };
const SPECK = [0x67655a, 0x736f63, 0x7d796c, 0x5d5b51, 0xb5b2a4].map((h) => of('concrete', h));
const BIG = [0xa79e8a, 0x9a917b, 0xb2a793, 0xa0957c, 0x918875].map(lin), EDGE = [0x9d998d, 0x918d84, 0xa8a496, 0x858174, 0x9a9584].map((h) => of('concrete', h));
const MID = [2.8, 7.62, 11.42, 15.19, 20.15], sash = (c, y0, y1, seed) => boxSash(c - 0.51, c + 0.51, y0, y1, 3, { frame: 0.06, deep: 0.1, seed });
const UPPER = [...MID.map((c, i) => sash(c, 33.4, 35.37, 3 + i * 7)), ...MID.map((c, i) => sash(c, 30.09, 32.07, 40 + i * 5))], LOW = [[2.18, 3.42], [7.08, 8.3], [14.68, 15.9], [19.62, 20.84]].map(([a, b], i) => ({ ...boxSash(a, b, 27.58, 28.8, 4, { frame: 0.1, deep: 0.09, seed: 70 + i * 3 }), style: { split: [], grid: [4, 3] } }));
const DOOR = { u0: 10.67, u1: 12.0, y0: 27.03, y1: 28.66, style: null, sill: false, deep: 0.26 }, see = (m) => ({ some: m.level > 0.5, fine: m.level > 1, near: m.level > 2 });
const laid = (m, f, wall, how) => (m.level > 2 ? ashlar(m, f, wall, how) : m.wall(f, { ...wall, look: how.look }));

// A wall of the house from a to b in its own frame: rubble, the band, squared stone up to the cornice, the cornice and the parapet over it.
function face(m, f, a, b, o, upper, low, seed) {
  if (m.level < 2) [upper, low] = [upper, low].map((list) => list.map((w) => ({ ...w, deep: 0.02 }))); const { some, fine, near } = see(m), flat = (y) => [[a, y], [b, y]]; if (!some) { m.wall(f, { u0: a, u1: b, o, y0: FOOT, top: flat(TOP), look: ASHLAR.look, holes: upper.map((w) => ({ ...w, deep: 0 })) }); return; }
  laid(m, f, { u0: a, u1: b, o, y0: FOOT, top: flat(BAND), holes: low }, { ...RUBBLE, seed }); laid(m, f, { u0: a, u1: b, o, y0: UP, top: flat(CORNICE), holes: upper }, { ...ASHLAR, seed: seed + 3 });
  const row = (y, z, p, l0, l1, k, looks, c = 0.012) => { if (!near) { m.box(f, a, b, o - 0.1, o + p, y, z, { layer: ASHLAR.look.layer, color: looks[0] }, { under: true }); return; } for (let u = a, i = 0; u < b - 0.05; i++) { let v = u + l0 + (l1 - l0) * chance(i * 3.3 + k); if (b - v < l0 * 0.6) v = b; block(m, f, u + 0.003, v - 0.003, o - 0.1, o + p + 0.006 * chance(i + k), y, z, tint({ layer: of('concrete', 0).layer, color: looks[Math.floor(chance(i * 2.1 + k) * looks.length)] }, i * 1.7 + k, 0.16), { c }); u = v; } };
  row(BAND, UP, 0.02, 0.7, 1.5, seed, BIG); const grey = EDGE.map((e) => e.color); row(CORNICE, COPE, 0.055, 0.55, 1.0, seed + 5, grey, 0.02); row(COPE, TOP, -0.01, 0.8, 1.5, seed + 9, grey, 0.02);
  if (fine) for (const w of upper) { block(m, f, w.u0 - 0.14, w.u1 + 0.14, o - 0.09, o + 0.075, w.y0 - 0.13, w.y0, SILLS[Math.round(w.u0 * 7) % 3 || 0] ?? SILLS[0], { c: 0.01 }); splayedLintel(m, f, w.u0, w.u1, w.y1, { o, high: 0.3, splay: 0.25, look: { layer: SILLS[0].layer, color: BIG[Math.abs(Math.round(w.u0 * 3)) % 3] } }); }
  if (fine) for (const w of low) { block(m, f, w.u0 - 0.08, w.u1 + 0.08, o - 0.09, o + 0.07, w.y0 - 0.1, w.y0, SILLS[1], { c: 0.01 }); block(m, f, w.u0 - 0.22, w.u1 + 0.2, o - 0.05, o + 0.024, w.y1, w.y1 + 0.19, { layer: SILLS[0].layer, color: BIG[1] }, { c: 0.01 }); }
  if (near) { const C = (k) => chance(k * 1.7 + seed * 3.1); for (let i = 0; i < (b - a) * 26; i++) { const g = a + 0.3 + (b - a - 0.6) * C(Math.floor(i / 9) + 0.5), h = BAND + 0.4 + 6.2 * C(Math.floor(i / 9) + 9.5), u = g + 0.75 * (C(i + 40) + C(i + 90) - 1), y = h + 0.6 * (C(i + 140) + C(i + 190) - 1), r = 0.02 + 0.06 * C(i + 7) ** 2; if (y < BAND + 0.1 || y > CORNICE - 0.1 || u < a + 0.1 || u > b - 0.1 || [...upper, ...low].some((w) => u > w.u0 - 0.1 && u < w.u1 + 0.1 && y > w.y0 - 0.15 && y < w.y1 + 0.1)) continue; m.flat(f, Array.from({ length: 7 }, (_, k) => { const t = k * 0.8976, e = r * (0.5 + 0.8 * C(i * 3 + k)); return [u + Math.cos(t) * e, o + 0.033 + i * 1e-5, y + Math.sin(t) * e]; }), [0, 1, 0], i % 5 ? SPECK[i % 4] : SPECK[4]); } }
  if (near) lichenFreckles(m, f, { u0: a, u1: b, o, y0: BAND, top: flat(CORNICE), holes: upper }, { many: 9, black: 0.75, pale: [0x8d8a7c, 0x9a978a] });
}

function walls(m) {
  const { some, fine, near } = see(m), rear = [[2.2, 3.1], [5.6, 6.5], [16.5, 17.5], [20.2, 21.2]], back = flipped(-1, rear.flatMap(([a, b], i) => [[33.5, 35.3], [30.3, 32.05]].map(([y0, y1], k) => boxSash(a, b, y0, y1, 3, { frame: 0.07, deep: 0.1, seed: 90 + i * 2 + k })))), end = (G, k) => flipped(G.s, [[-3.4, -2.5], [-6.3, -5.4]].map(([a, b], i) => boxSash(a, b, 30.3, 32.05, 3, { frame: 0.07, deep: 0.1, seed: k + i })));
  face(m, F, 0, L, 0, UPPER, [...LOW.slice(0, 2), DOOR, ...LOW.slice(2)], 5); face(m, B, -L, 0, D, back, [], 31); for (const [G, k] of [[S, 51], [N, 71]]) { const e = [0, -D * G.s].sort((p, q) => p - q); face(m, G.g, e[0], e[1], 0, end(G, k), [], k); }
  if (some) { // the parapet's inner faces and top, and the lead behind it
    const T = 0.36, P = [[0, 0], [L, 0], [L, -D], [0, -D]], Q = [[T, -T], [L - T, -T], [L - T, T - D], [T, T - D]], look = EDGE[1]; P.forEach((p, i) => { const j = (i + 1) % 4; m.flat(F, [[...p, TOP], [...P[j], TOP], [...Q[j], TOP], [...Q[i], TOP]], [0, 0, 1], look); m.flat(F, [[...Q[i], TOP], [...Q[j], TOP], [...Q[j], 36.0], [...Q[i], 36.0]], [L / 2 - (Q[i][0] + Q[j][0]) / 2, -D / 2 - (Q[i][1] + Q[j][1]) / 2, 0], look); });
  }
  // the low granite kerb of the wing behind, flat on top, its upper windows over the yard at the back
  const W = WING, y = W.y - 0.02, w3 = (f, a, b, o, holes) => { laid(m, f, { u0: a, u1: b, o, y0: FOOT + 1, top: [[a, y], [b, y]], holes: fine ? holes : some ? holes.map((w) => ({ ...w, deep: 0.02 })) : [] }, { ...RUBBLE, tones: ASHLAR.tones, mortar: ASHLAR.mortar, look: ASHLAR.look, seed: 91, rag: 0.012, swell: 0 }); if (some) block(m, f, a - 0.03, b + 0.03, o - 0.3, o + 0.04, y - 0.12, y + 0.06, EDGE[2], { back: true }); };
  const g = outward(F, W.u0, -1), h = outward(F, W.u1, 1), run = (G) => [W.o * G.s, -5.3 * G.s].sort((p, q) => p - q), hole = (c, lo, hi, k) => boxSash(c - 0.45, c + 0.45, lo, hi, 3, { frame: 0.07, deep: 0.1, seed: k });
  w3(B, -W.u1, -W.u0, -W.o, [hole(-10.1, 33.5, 35.2, 21), hole(-12.9, 33.5, 35.2, 22), hole(-10.1, 30.5, 32.2, 23), hole(-12.9, 30.5, 32.2, 24)]); w3(g.g, ...run(g), 0, flipped(g.s, [hole(-10.9, 33.5, 35.2, 25), hole(-10.9, 30.5, 32.2, 26)])); w3(h.g, ...run(h), 0, flipped(h.s, [hole(-10.9, 33.5, 35.2, 27), hole(-10.9, 30.5, 32.2, 28)]));
  m.flat(F, [[W.u0, -5.3, y], [W.u1, -5.3, y], [W.u1, W.o, y], [W.u0, W.o, y]], [0, 0, 1], FELT); m.flat(F, [[W.u0, -5.3, y], [W.u1, -5.3, y], [W.u1, -5.3, y - 1], [W.u0, -5.3, y - 1]], [0, 1, 0], LEAD);
  if (near) { // moss and lichen along the parapet's top
    lichenPatches(m, F, { u0: 0.1, u1: L - 0.1, o: -0.03, y0: COPE + 0.05, y1: TOP - 0.02, n: 130, size: [0.02, 0.1], tones: [0xb3a672, 0xa79a66, 0x6b6552, 0xc0bca9, 0x5f5b4c].map((h) => of('concrete', h)), seed: 4 }); lichenPatches(m, F, { u0: 0.1, u1: L - 0.1, o: 0.035, y0: CORNICE + 0.03, y1: COPE - 0.02, n: 90, size: [0.02, 0.09], tones: [0x5f5c50, 0x6e6a5b, 0xb8b4a4].map((h) => of('concrete', h)), seed: 8 });
  }
}

function roof(m) {
  const { some, fine, near } = see(m), R = [[4.1, -3.9], [L - 4.1, -3.9]], top = 38.5, gold = lichen({ ridge: 0.85, all: 0.18, seed: 6 });
  hippedRoof(m, F, { u0: 0.36, u1: L - 0.36, o0: -0.36, o1: 0.36 - D, R, top, eave: 36.2, over: 0, slate: [0x7a7568, 0x827c6e, 0x716c60, 0x8a8474], growth: [0x9a8a52, 0xa5945a, 0x8c7f4e, 0x93896a], grown: gold, wide: 0.3, gauge: 0.2, seed: 3, hips: of('concrete', 0x8c8260) });
  // two broad stacks astride the ridge: stone under old cement, a band near the top, flat and without pots
  for (const [u0, u1, k] of [[4.64, 5.88, 0], [16.98, 18.3, 1]]) { const o0 = -4.5, o1 = -3.27, look = [0x857c6b, 0x8a8170].map((h) => of('concrete', h))[k], how = { ...ASHLAR, tones: [0x8b8271, 0x7f7665, 0x948b79, 0x777060].map(lin), look, mortar: look, high: [0.26, 0.32], long: [0.4, 0.8], seed: 12 + k, vary: 0.1 };
    const E = [[F, u0, u1, o1], [B, -u1, -u0, -o0], ...[[u0, -1], [u1, 1]].map(([u, w]) => { const { g, s } = outward(F, u, w), q = [s * o0, s * o1].sort((p, r) => p - r); return [g, q[0], q[1], 0]; })]; for (const [f, a, b, o] of E) laid(m, f, { u0: a, u1: b, o, y0: 37.2, top: [[a, 39.62], [b, 39.62]] }, how);
    const c = (p, y, z, l) => (fine ? block(m, F, u0 - p, u1 + p, o0 - p, o1 + p, y, z, l, { back: true, c: 0.018 }) : m.box(F, u0 - p, u1 + p, o0 - p, o1 + p, y, z, l, { back: true, under: true })); c(0.07, 39.6, 39.72, EDGE[1]); c(0.035, 39.72, 39.95, EDGE[0]); c(0.06, 39.95, 40.05, EDGE[3]); if (some) m.flat(F, [[u0 - 0.06, o0 - 0.06, 40.052], [u1 + 0.06, o0 - 0.06, 40.052], [u1 + 0.06, o1 + 0.06, 40.052], [u0 - 0.06, o1 + 0.06, 40.052]], [0, 0, 1], of('concrete', 0x8f8450));
  }
  if (near) { slateVent(m, F, 8.5, -2.4, 37.55, 0.64); block(m, F, 8.42, 8.66, -3.0, -2.84, 37.9, 38.12, gloss(0xd9dad6), { back: true }); } void some;
}

// On the front: the doorcase with the Duchy's arms on it, blue doors, two lanterns, a brass plate, and the rain pipes.
const ARMS = gloss(0x17181a, 'black'), GOLD = gloss(0xc9a548, 'grey', 90), RED = gloss(0xa52a2c, 'red');
function arms(m, f, o) {
  if (m.level < 2) return; const c = 11.335, y = 29.33, P = (pts, p, look) => m.flat(f, pts.map(([u, h]) => [c + u, o + p, y + h]), [0, 1, 0], look), W = 0.115; P([[-W, 0.27], [-W, 0.12], [-W * 0.86, 0.06], [-W * 0.5, 0.01], [0, -0.025], [W * 0.5, 0.01], [W * 0.86, 0.06], [W, 0.12], [W, 0.27]], 0.02, ARMS);
  if (m.level > 2) { let n = 0; for (const [row, h] of [[5, 0.238], [4, 0.186], [3, 0.134], [2, 0.082], [1, 0.03]]) for (let i = 0; i < row; i++, n++) { const u = (i - (row - 1) / 2) * 0.043; P(Array.from({ length: 9 }, (_, k) => [u + 0.015 * Math.cos(k * 0.698), h + 0.015 * Math.sin(k * 0.698)]), 0.026, GOLD); } void n;
    P([[-0.07, 0.3], [0.07, 0.3], [0.085, 0.345], [-0.085, 0.345]], 0.022, GOLD); P([[-0.072, 0.345], [0.072, 0.345], [0.05, 0.385], [0, 0.4], [-0.05, 0.385]], 0.02, RED); P([[-0.07, 0.283], [0.07, 0.283], [0.07, 0.302], [-0.07, 0.302]], 0.026, WHITE); }
}
function front(m) {
  const { some, fine, near } = see(m), c = 11.335; pedimentCase(m, F, { u0: DOOR.u0, u1: DOOR.u1, y0: 27.02, head: DOOR.y1, wide: 0.29, frieze: 0.46, over: 0.3, top: 29.83, out: 0.12, look: WHITE, panel: arms });
  for (const [a, b] of [[DOOR.u0, c], [c, DOOR.u1]]) m.door(F, -0.24, { u0: a, u1: b, y0: DOOR.y0, y1: DOOR.y1, kind: 'half', look: NAVY, frame: NAVY, step: false });
  if (some) { block(m, F, 10.3, 12.37, -0.24, 0.5, 26.6, 27.03, EDGE[2], { c: 0.02 }); } if (!fine) { if (some) for (const u of [5.65, 17.35]) m.box(F, u - 0.06, u + 0.06, 0, 0.12, 27, 35.95, BLACK); return; }
  for (const u of [5.65, 17.35]) { hopperPipe(m, F, { u, y0: 26.95, y1: 35.97, look: BLACK, wide: 0.34 }); block(m, F, u - 0.11, u + 0.11, 0, 0.15, 35.52, 35.72, BLACK, { c: 0.03 }); if (near) for (const y of [34.2, 32.4, 30.6, 28.8]) m.box(F, u - 0.095, u + 0.095, 0, 0.13, y - 0.035, y + 0.035, BLACK, { under: true }); }
  for (const u of [9.8, 13.15]) bracketLantern(m, F, u, 0.3, 28.17, 0.62); block(m, F, 9.97, 10.17, 0, 0.03, 28.05, 28.2, BRASS, { c: 0.004 });
  if (near) { block(m, F, 12.52, 12.68, 0, 0.1, 29.02, 29.14, gloss(0xe7e8e6), { c: 0.01 }); for (const u of [c - 0.055, c + 0.055]) m.mesh.bar(F.at(u, -0.24, 27.95), F.at(u, -0.15, 27.95), 0.02, BRASS, 8); }
}

// The yard's edge, the garden walls at each side, and the gun on the lawn.
// The bank between the house and Veronica Lodge: how high its shrubs stood when the laser flew over, in tenths of a metre above 26 m, a square to a metre from x 46.5, z -535.5.
const BANK = ',,,,,,,,,,,,,,,,,,,,,, ,,54,51,52,57,62,61,,,,,,,,,,,,,,, ,53,53,56,62,64,69,71,66,,,,,,44,,,,,,,, 56,57,59,63,67,70,73,73,71,62,52,46,46,45,45,,,,,,,, 64,63,61,62,64,65,67,70,67,57,49,47,45,,,,,,,,,, 67,64,59,58,57,57,56,60,56,56,53,,,,,,38,39,,,,, 64,62,57,54,53,51,51,51,54,57,,,,,,39,39,39,42,,,, 61,60,57,54,52,50,49,50,52,53,54,,,,45,44,43,44,45,,,, 66,63,59,57,,53,53,54,53,52,53,58,59,51,47,49,52,52,50,,,, 77,74,68,,,,60,59,57,56,60,61,59,56,50,53,56,56,53,,,, 81,79,73,,,,61,60,58,56,60,62,60,54,53,54,55,54,51,,,, 80,78,79,,,,56,54,52,50,53,57,,,,,49,48,48,,,, ,73,,,,,,,48,47,46,,,,,,42,45,46,,,, ,,,,,,,,,46,45,,,,,,40,43,45,,,, ,,,,,,,,,46,45,,,,,38,40,43,42,,,, ,,,,53,52,,,48,48,48,47,,,41,41,42,42,40,,,, 65,63,60,56,54,54,54,51,50,50,51,50,48,46,46,45,44,40,36,,,, 65,63,60,57,56,55,55,53,51,50,49,47,45,44,45,46,43,36,31,,,, 63,61,59,57,56,56,54,52,48,46,42,41,36,37,39,41,38,32,27,,,, 63,61,57,,,,,,44,,,,,,34,33,32,29,26,,,, 62,59,,,,,,,,,,,,,,,,,,,,,'.split(' ').map((r) => r.split(',').map((v) => Number(v) * 10));
const POSTS = [[1.98, 12.2], [3.96, 12.05], [6.01, 11.95], [8.14, 11.85], [10.32, 11.6], [14.85, 10.9], [17.32, 10.3], [19.6, 9.9], [21.9, 9.7], [24.3, 9.5], [26.9, 9.45]], edge = (u) => (u < 10.5 ? 12.37 - 0.055 * u : 11.79 - (u - 10.5) * 0.19), KERB = [-5.4, -3.9, -2.2, -0.9, 0.35, 1.5, 3.05, 4.3, 5.9, 7.2, 8.6, 10.2];
const WALLS = { ...RUBBLE, tones: [0x8d8370, 0x9a907c, 0x7d7462, 0xa29884, 0x877a63, 0x918672].map(lin), look: of('coursed', 0x8a806d), mortar: of('concrete', 0x857b67), high: [0.24, 0.42], long: [0.3, 0.85], split: 0.35, rag: 0.03, swell: 0.02 }, TALL = { ...WALLS, tones: [0x999583, 0x8f8b79, 0xa39f8d, 0x85816f, 0xa8a492].map(lin), look: of('coursed', 0x96927f), high: [0.2, 0.36] };
function yard(m) {
  const { some, fine, near } = see(m); if (!some) return; POSTS.forEach(([u, o], i) => lichenPost(m, F, u, o, 26.94, 28.06 + 0.05 * (chance(i * 3.3) - 0.5), { r: 0.15 + 0.015 * chance(i), seed: i + 2, pale: [0.25, 0.35, 0.3, 0.25][i % 4], dark: [0.4, 0.3, 0.42, 0.2][i % 4] }));
  graniteKerb(m, KERB.map((u) => { const [x, , z] = F.at(u, edge(u) - 0.02, 0); return [x, z, 26.93]; }).reverse(), { wide: 0.34, up: 0.05 });
  const cap = [0x8e8674, 0x9b927f, 0x7f7766].map((h) => of('concrete', h)); lineWall(m, F, [[-5, 8.0], [-0.4, 7.95], [1.31, 7.95]], { foot: 26.6, top: [28.1, 27.72], wide: 0.5, seed: 21, how: WALLS, cap }); lineWall(m, F, [[1.28, 7.9], [1.2, 5.4], [0.9, 2.6]], { foot: 26.6, top: [27.7, 27.85], wide: 0.45, seed: 22, how: WALLS, cap });
  lineWall(m, F, [[20.45, 0.4], [20.55, 2.8], [21.5, 5.6], [23.0, 6.75], [25.2, 7.2]], { foot: 26.6, top: [27.62, 27.95], wide: 0.45, seed: 23, how: WALLS, cap }); lineWall(m, F, [[25.2, 7.2], [28.2, 7.35]], { foot: 26.7, top: [28.55, 29.6], wide: 0.45, seed: 24, how: TALL, cap, capLong: [0.2, 0.34] }); lineWall(m, F, [[28.2, 7.35], [33, 7.95]], { foot: 26.9, top: [29.6, 28.95], wide: 0.45, seed: 25, how: TALL, cap });
  ironGun(m, F, 5.583, 16.594, 27.03, { turn: 1.443 });
  if (near) { // the small painted table by the wall, a blue checked cloth over it
    const T = (a, b, p, q, y, z, l) => block(m, F, a, b, p, q, y, z, l, { back: true, c: 0.004 }), y = YARD, blue = [gloss(0x5c83b6), gloss(0xdfe5ec)]; for (const [u, o] of [[1.62, 7.2], [2.1, 7.2], [1.62, 7.66], [2.1, 7.66]]) T(u, u + 0.04, o, o + 0.04, y - 0.05, y + 0.5, WHITE); T(1.6, 2.16, 7.18, 7.72, y + 0.5, y + 0.53, WHITE); T(1.6, 2.16, 7.18, 7.72, y + 0.14, y + 0.16, WHITE);
    for (let i = 0; i < 8; i++) for (let k = 0; k < 8; k++) { const u = 1.57 + i * 0.078, o = 7.14 + k * 0.078, l = (i + k) % 2 ? blue[0] : blue[1]; m.flat(F, [[u, o, y + 0.537], [u + 0.078, o, y + 0.537], [u + 0.078, o + 0.078, y + 0.537], [u, o + 0.078, y + 0.537]], [0, 0, 1], l); if (k < 2) m.flat(F, [[u, 7.77, y + 0.537 - k * 0.078], [u + 0.078, 7.77, y + 0.537 - k * 0.078], [u + 0.078, 7.77, y + 0.459 - k * 0.078], [u, 7.77, y + 0.459 - k * 0.078]], [0, 1, 0], l); }
  }
  slackWire(m, F.at(23.02, -0.3, 32.9), [54.72, 33.6, -547.1], 0.5); void fine;
}
const DARKLEAF = [0x3a4a2a, 0x46562f, 0x2f3d24, 0x54613a, 0x414f31].map((c) => of('render', c)), OLIVE = [0x56603a, 0x646c45, 0x49532f, 0x727a50, 0x4f5936].map((c) => of('render', c));
const FRESH = [0x6f7f35, 0x78883a, 0x5a6c2c, 0x7f8c3c, 0x5d7030, 0x8a9446, 0x66783a].map((c) => of('render', c));
function planting(m) {
  const at = (u, o, y) => { const [x, , z] = F.at(u, o, 0); return [x, z, y]; }, near = m.level > 2;
  const wave = (x, z) => 0.5 * Math.sin(x * 0.9 + 1.2 * Math.sin(z * 0.8)) * Math.sin(z * 0.75 + 0.6), share = (x, z) => (x > 56 && z > -531 ? 0.5 : 0.12); thicket(m, { at: [46.5, -535.5], cell: 1, base: 26, heights: BANK, foot: 27.2, deep: 2.6, wild: wave, brier: FRESH, leaves: 1200, few: share });
  // the big dark shrub by the left corner, and what grows round its foot
  const C = [[-1.2, 5.6, 1.7, 6.4], [-2.6, 3.2, 1.9, 6.0], [-3.2, 5.4, 1.5, 4.6], [0.1, 3.6, 1.1, 3.0], [-0.6, 6.6, 1.1, 3.6], [-0.3, 5.2, 1.0, 5.3], [-2.0, 6.5, 0.9, 5.0], [-1.9, 4.4, 0.9, 6.9], [-3.6, 4.0, 0.9, 5.7], [-0.9, 4.0, 0.8, 5.9]], [x0, , z0] = F.at(-5.2, 0.9, 0), cell = 0.6, heights = Array.from({ length: 12 }, (_, j) => Array.from({ length: 13 }, (_, i) => { const [u, o] = [F.t[0] * (x0 + i * cell - F.x) + F.t[1] * (z0 - j * cell - 0 - F.z), F.n[0] * (x0 + i * cell - F.x) + F.n[1] * (z0 - j * cell - F.z)]; return Math.max(0, ...C.map(([a, b, r, h]) => { const d = Math.hypot(u - a, o - b) / r; return d < 1 ? 100 * h * (1 - d ** 3 * 0.45) : 0; })); })).reverse();
  thicket(m, { at: [x0, z0 - 11 * cell], cell, base: 26.9, heights, foot: 27.0, wild: () => -0.3, bush: DARKLEAF, leaves: 1100 });
  for (const [u, o, y, r, h, looks, many] of [[0.82, 6.1, 27.2, 0.98, 1.85, OLIVE, 2200], [22.4, 3.4, 27.2, 0.9, 1.5, DARKLEAF, 1700], [23.3, 1.6, 27.1, 1.1, 2.3, OLIVE, 1500], [23.9, 3.9, 27.5, 0.85, 1.7, undefined, 1700], [25.3, 5.1, 28.0, 0.8, 1.5, FRESH, 1700], [26.9, 5.9, 28.9, 0.8, 1.2, DARKLEAF, 1700]]) leafMound(m, at(u, o, y), r, h, { looks, many, seed: Math.round(u * 3 + 20) });
  if (m.level > 0.5) hedgeAlong(m, F, [[3.72, 0.85], [5.74, 0.85]], YARD, { high: 2.08, wide: 1.05, tint: [0x5f7f2c, 0x527024, 0x70913a, 0x48641f], under: 0x2c3d18, leaf: 1, back: 1, coat: 1 }); void near; grow(m, 'hughhouse');
  for (const [u, o, r] of [[29.0, 5.9, 1.1], [30.7, 6.2, 1.0], [32.2, 6.5, 0.9]]) leafMound(m, at(u, o, 29.7), r, 1.35, { flowers: 0.16, flower: of('render', 0xc9a59b), many: 1500, seed: Math.round(u) });
}
// The Garrison wall's top in front of the lawn, from public/scenery/walls.json: what grows on it is drawn with the house; further north, with Veronica Lodge.
const GARRISON = [[81.2, -466, 25.8, 2.2], [80.3, -468.6, 25.9, 2.2], [79.4, -471.2, 25.9, 2.2], [78.5, -473.7, 26.2, 2.2], [77.6, -476.3, 26.4, 2.2], [76.7, -478.9, 26.5, 2.2], [75.8, -481.5, 26.6, 2.2], [74.9, -484, 26.8, 2.2], [74, -486.6, 26.9, 2.2], [76, -488.3, 27.1, 2.2], [78, -490.1, 27.1, 2.2], [80, -491.8, 27.1, 2.2], [82, -493.6, 27, 2.2], [84, -495.3, 27, 2.3], [83.7, -498.1, 27, 2.3], [83.3, -500.9, 27, 2.3], [83, -503.8, 27.1, 2.3], [82.7, -506.6, 27.2, 2.3], [82.4, -509.4, 27.2, 2.3], [82, -512.3, 27.2, 2.3], [81.7, -515.1, 27.2, 2.3], [81.4, -517.9, 27.2, 1.8], [79.2, -519.4, 27.2, 1.8], [77, -520.8, 27.3, 1.8], [74.8, -522.3, 27.4, 1.8], [72.6, -523.8, 27.5, 1.8], [70.4, -525.2, 27.5, 2.2], [70.9, -528.2, 27.5, 2.2]];
export const HUGH_HOUSE = { 233004435: built(walls, roof, front, yard, planting, (m) => wallGrowth(m, GARRISON)) };
