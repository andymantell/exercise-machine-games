// The Masonic Hall, Hugh Town, and its two neighbours under one granite front: H, the gabled house with the arched door and the date stone (OpenStreetMap 992434257); M, the long hall with its runs of small lights under the eaves (232776302); Q, the square house under a hipped roof (992434256). P1144; the roofs' backs also in P24 and P22.
// One camera (P1144) solved with the laser survey's roofs as ties, to about a pixel.
// Not seen, so judged: everything behind (roofs and the flat-roofed rooms from the survey, openings by rule), the foot of the hall's wall and its west doorway behind the parked car, which is left out. The date stone reads 18 and a shield; what follows lies in shadow and is left smooth.
// u runs along the one front from the corner where the hall meets the gabled house, left to right as seen from the street, o out from the wall's face; heights are above mean sea level.
import { ashlar, pipe } from '../kit.js';
import { Frame } from '../parts.js';
import { lichen } from '../recipes.js';
import { built, gloss, hexes, of } from '../kit/basics.js';
import { taperPot, wornStack } from '../kit/chimneys.js';
import { discLamp, gutterEither, noticeCase, wallCable, wallDish } from '../kit/fittings.js';
import { kerbedPavement } from '../kit/ground.js';
import { flatRoom } from '../kit/porches.js';
import { crossSlope, hippedRoof, oldBarge, slateSlope } from '../kit/roofs.js';
import { shieldStone, wallFlank, wallRear } from '../kit/walls.js';
import { archedBoards, bandHole, boxSash, halfDoor, lightRun, roundArch, runHole, sills, stoneArch, stoneBand } from '../kit/windows.js';

const F = new Frame(452.57, -528.66, 0.9888, -0.1491), FOOT = 3.9, E = 8.24, W = -18.43, WW = -28.61, BACK = -7, BACKH = -7.9;
const WHITE = gloss(0xeef0ee), BLACK = gloss(0x1c1d1f, 'black'), TARRED = gloss(0x0d0e10, 'black', 190), LIMED = of('render', 0xe4e5e1), DULL = of('render', 0xb7b0a2), CEMENT = of('render', 0x7f786c), POT = of('concrete', 0xc7b89a), STEP = of('concrete', 0xa39a88), SLATESILL = of('slate', 0x4b4b4a), SOOT = of('concrete', 0x45413b), CREST = of('slate', 0x4a4d50);
const stone = (tones, look, mortar, more) => ({ tones: hexes(tones), look: of('coursed', look), mortar: of('concrete', mortar), high: [0.17, 0.31], long: [0.2, 0.6], joint: 0.008, rag: 0.012, vary: 0.2, swell: 0.005, rough: 0.009, split: 0.34, ...more });
const PINKISH = stone([0x988c80, 0x8d8176, 0xa39789, 0x857b71, 0xab9e90, 0x928477, 0x998c7f, 0x9b8878, 0x8b8580], 0x968c80, 0x6b645b), GREYER = stone([0x9f9689, 0x938a7d, 0xaba192, 0x8a8277, 0xb2a79b, 0x9a9182], 0x9d9486, 0x686055, { high: [0.11, 0.22], long: [0.2, 0.7], joint: 0.01 }), PALER = stone([0x99917f, 0x8d8678, 0xa39b8b, 0x847d70, 0xa89f8f, 0x968c7c], 0x98907f, 0xaaa292, { high: [0.16, 0.3], joint: 0.012 });
const NEWSLATE = { slate: [0x3f4347, 0x474b4f, 0x393d41, 0x4d5154], growth: [0x5c5b52, 0x68654f, 0x55554e, 0x605d50] }, OLDSLATE = { slate: [0x4b4a48, 0x555350, 0x434240, 0x5c5954], growth: [0x8a7434, 0x95803c, 0x7c6a38, 0xa08a48] };
const masonry = (m, f, wall, how, seed, skip = []) => (m.level < 1 ? m.wall(f, { ...wall, look: how.look }) : ashlar(m, f, wall, { ...how, seed, skip })); // skip: where dressed stones stand in front
const plain = (u0, u1, y0, y1) => ({ u0, u1, y0, y1, style: { split: [0.5] }, make: 'casement', paint: WHITE, frame: 0.07, deep: 0.1, ajar: false, sill: false });

// The main ridge, and the gable's own, which runs out to the street and dies into the back slope carried up (`BEHIND`).
const RIDGE = [-3.51, 10.45], EAVE = [0.23, 8.46], BACKEAVE = [-7.15, 8.52], GE = [-8.05, 8.3], APEX = [5.63, 11.17], LEFT = [0.02, 8.44], RIGHT = [8.47, 9.43], OUT = 0.31;
const front = (y) => EAVE[0] - ((y - EAVE[1]) * (EAVE[0] - RIDGE[0])) / (RIDGE[1] - EAVE[1]), behind = (y) => RIDGE[0] + ((y - RIDGE[1]) * (RIDGE[0] - GE[0])) / (RIDGE[1] - GE[1]);
const vale = (foot) => (e) => { const y = APEX[1] + (foot[1] - APEX[1]) * e; return y > RIDGE[1] ? behind(y) : front(y); }, edge = (foot) => (y) => APEX[0] + ((foot[0] - APEX[0]) * (APEX[1] - y)) / (APEX[1] - foot[1]);
const low = edge(LEFT), high = edge(RIGHT);

// ---- H: the gabled house

const DOOR = roundArch({ c: 1.575, r: 0.725, foot: 4.78, spring: 6.93, rise: 0.38 }), TOPW = { u0: 5.0, u1: 6.28, y0: 8.27, y1: 9.35 }, SMALL = { u0: 2.15, u1: 2.95, y0: 8.33, y1: 9.05 }, LOW = { u0: 4.95, u1: 6.33, y0: 5.98, y1: 7.12 }, BANDS = [[TOPW, { over: 0.25, side: 0.23, foot: 0.22 }], [SMALL, { over: 0.15, side: 0.15, foot: 0.22 }], [LOW, { over: 0.23, side: 0.23, foot: 0.25 }]], SET = -0.27;
function gableHouse(m) {
  const f = F, fine = m.level > 1, near = m.level > 2, head = [[0, 8.3], [APEX[0], 11.05], [E, 9.47]];
  if (m.level < 1) { masonry(m, f, { u0: 0, u1: E, y0: FOOT, top: head }, PINKISH); for (const [h] of BANDS) m.window(f, 0.02, { ...h, style: 2, look: WHITE }); m.window(f, 0.02, { u0: 0.85, u1: 2.3, y0: 4.78, y1: 7.2, style: 'door', leaf: 'plank', paint: BLACK }); }
  else { masonry(m, f, { u0: 0, u1: E, y0: FOOT, top: head, holes: [...BANDS.map(([h, b]) => bandHole(h, b)), ...DOOR.holes] }, PINKISH, 3, [...roundArch({ c: DOOR.c, r: DOOR.r + 0.24, foot: FOOT, spring: DOOR.spring, rise: DOOR.rise + 0.24 }).holes, { u0: 5.2, u1: 6.1, y0: 10.02, y1: 10.46 }, { u0: 3.98, u1: 4.5, y0: 8.28, y1: 8.5 }, { u0: 5.42, u1: 5.8, y0: 8.0, y1: 8.06 }]); for (const [i, [h, b]] of BANDS.entries()) stoneBand(m, f, h, { ...b, seed: i * 4 + 1 }); }
  if (m.level >= 1) {
    for (const h of [TOPW, SMALL]) m.window(f, SET, { ...h, style: { split: [0.5], net: 'full' }, make: 'casement', paint: WHITE, frame: 0.075, ajar: false, sill: false }); m.window(f, SET, { ...boxSash(LOW.u0, LOW.u1, LOW.y0, LOW.y1, 3, { paint: WHITE, frame: 0.1, style: { split: [], grid: [3, 1] } }) }); for (const [h] of BANDS) m.box(f, h.u0, h.u1, SET, SET + 0.11, h.y0, h.y0 + 0.05, WHITE, { under: true });
    door(m, f);
  }
  for (const [u0, u1, papers] of [[2.5, 3.18, [[0.06, 0.48, 0xe3e2da, 0.5, 0.9], [0.1, 0.46, 0xdfe4e4, 0.12, 0.44]]], [3.17, 3.85, [[0.05, 0.45, 0xe6e5df, 0.2, 0.85], [0.5, 0.95, 0xd9dde0, 0.15, 0.9]]]]) noticeCase(m, f, { u0, u1, y0: 5.8, y1: 6.47, papers, back: 0xb9986c, look: gloss(0x20242c, 'black') }); if (fine) m.box(f, 2.44, 3.92, 0, 0.15, 6.47, 6.5, BLACK, { under: true });
  if (fine) { m.box(f, 3.98, 4.5, 0, 0.022, 8.28, 8.5, of('slate', 0x4a4a48), { under: true }); m.flat(f, [[5.42, 0.03, 8.0], [5.8, 0.03, 8.0], [5.8, 0.03, 8.06], [5.42, 0.03, 8.06]], [0, 1, 0], gloss(0x131313, 'black')); shieldStone(m, f, { u0: 5.2, u1: 6.1, y0: 10.02, y1: 10.46, numerals: '18', seed: 2 }); discLamp(m, f, 1.6, 7.5, 0.06, { size: 1.3, look: of('render', 0xa9a69c) }); }
  wallCable(m, f, [[E, 8.62], [7.6, 8.5], [6.42, 8.2], [6.42, 5.95], [6.4, 5.6]], 0.04);
  // the east wall, limed, with the dish; the back; and the lower wing behind (survey)
  wallFlank(m, f, E, 1, { o0: BACKH, o1: 0, y0: FOOT, top: [[BACKH, GE[1]], [RIDGE[0], RIDGE[1] - 0.06], [front(9.5), 9.47], [0, 9.47]], look: LIMED, holes: [plain(-6.3, -5.3, 7.0, 8.1)] }); wallDish(m, f, E, -0.55, 8.95, of('render', 0xc9cbca), 0.3, 1.6, gloss(0x8b8e90, 'grey')); if (near) { pipe(m, f.across(E, 0, 1), 1.0, 0.02, 4.8, 9.3, WHITE); m.box(f, E, E + 0.14, -1.9, -1.5, 5.6, 6.15, WHITE, { under: true }); }
  wallRear(m, f, { u0: 0, u1: E, o: BACKH, y0: FOOT, top: [[0, GE[1]], [E, GE[1]]], look: DULL, holes: [plain(0.7, 1.7, 6.9, 7.9)] }); wallFlank(m, f, 0, -1, { o0: BACKH, o1: BACK + 0.1, y0: FOOT, top: [[BACKH, GE[1]], [BACK + 0.1, 8.75]], look: DULL });
  for (const w of [1, -1]) crossSlope(m, f, 5.0, w, [0, 8.28], [2.55, 7.3], -10.45, BACKH + 0.05, { kind: NEWSLATE, seed: 61 + w, trough: false }); wallRear(m, f, { u0: 2.6, u1: 7.4, o: -10.35, y0: FOOT, top: [[2.6, 7.3], [5, 8.24], [7.4, 7.3]], look: DULL, holes: [plain(3.3, 4.3, 5.9, 6.9), halfDoor(5.4, 6.3, 5.0, 7.0, WHITE, { deep: 0.08 })] }); for (const [u, w] of [[2.6, -1], [7.4, 1]]) wallFlank(m, f, u, w, { o0: -10.35, o1: BACKH, y0: FOOT, top: 7.35, look: DULL });
  // the roof: its two cross slopes, what is left of the main front slope each side, and the back
  const how = { kind: NEWSLATE, gold: lichen({ ridge: 0.1, all: 0.1 }), trough: false, lip: 0.06 };
  crossSlope(m, f, APEX[0], -1, [0, APEX[1]], [APEX[0] - LEFT[0], LEFT[1]], vale(LEFT), OUT - 0.02, { ...how, seed: 5, knees: [0.72 * Math.hypot(5.61, 2.73) / 2.73] }); crossSlope(m, f, APEX[0], 1, [0, APEX[1]], [RIGHT[0] - APEX[0], RIGHT[1]], vale(RIGHT), OUT - 0.02, { ...how, seed: 8, knees: [0.72 * Math.hypot(2.84, 1.74) / 1.74] });
  const fall = (a, b) => { const run = Math.hypot(a[0] - b[0], a[1] - b[1]); return (v) => a[1] + ((b[1] - a[1]) * v) / run; }, mid = [front(RIGHT[1]), RIGHT[1]], top = [behind(APEX[1]), APEX[1]], yf = fall(RIDGE, EAVE), yr = fall(RIDGE, mid), yb = fall(top, GE), knee = (Math.hypot(top[0] - GE[0], top[1] - GE[1]) * 0.72) / (APEX[1] - GE[1]);
  slateSlope(m, f, { ...how, top: RIDGE, foot: EAVE, left: () => 0, right: (v) => Math.max(0.01, low(yf(v))), seed: 11 }); slateSlope(m, f, { ...how, top: RIDGE, foot: mid, left: (v) => Math.min(RIGHT[0] - 0.01, high(yr(v))), right: () => RIGHT[0], seed: 13 });
  slateSlope(m, f, { ...how, top, foot: GE, left: (v) => (v < knee ? low(yb(v)) : 0), right: (v) => (v < knee ? high(yb(v)) : RIGHT[0]), knees: [knee - 0.001, knee + 0.001], seed: 15, lip: 0.14 });
  if (fine) { m.mesh.bar(f.at(APEX[0], OUT, APEX[1] + 0.03), f.at(APEX[0], top[0], APEX[1] + 0.03), 0.07, CREST, 6); for (const [a, b] of [[0, low(RIDGE[1])], [high(RIDGE[1]), RIGHT[0]]]) m.mesh.bar(f.at(a, RIDGE[0], RIDGE[1] + 0.03), f.at(b, RIDGE[0], RIDGE[1] + 0.03), 0.07, CREST, 6); }
  oldBarge(m, f, [[LEFT[0] - 0.02, LEFT[1] + 0.02], [APEX[0], APEX[1] + 0.02], [RIGHT[0], RIGHT[1] + 0.02]], { out: OUT, deep: 0.36, look: TARRED, soffit: TARRED, flakes: 15 }); if (m.level > 0.5) m.box(f, E, RIGHT[0], mid[0] - 0.2, OUT - 0.05, 9.2, 9.36, TARRED, { under: true });
  gutterEither(m, f, 0, RIGHT[0], GE[0], GE[1] - 0.02, BLACK, -1);
  wornStack(m, f, [4.4, 6.85, -4.3, -3.6, 9.9, 11.9], { look: CEMENT, slump: 0.05 }); for (const [i, u] of [4.65, 5.23, 5.81, 6.39].entries()) taperPot(m, f, u, -3.95, 11.9, 0.5 + 0.04 * (i % 2), 0.13, POT);
  wornStack(m, f, [-0.25, 0.45, -3.9, -3.1, 9.9, 11.85], { look: CEMENT, slump: 0.05 }); taperPot(m, f, 0.1, -3.5, 11.85, 0.78, 0.13, POT);
}
// The arched doorway: deep smooth stone on sooty feet, black boards under a white bar, a dark light over it.
function door(m, f) {
  const p = DOOR, D = -0.37, bar = 6.78, k = m.level > 1 ? 0.03 : 0; stoneArch(m, f, p, { ring: 0.25, deep: 0.4, seed: 3, feet: { high: 0.36, out: 0.05, wide: 0.02, look: SOOT } });
  if (m.level < 2) { m.flat(f, [[p.c - p.r, D, p.foot], [p.c + p.r, D, p.foot], [p.c + p.r, D, bar], [p.c - p.r, D, bar]], [0, 1, 0], BLACK); } else { const flat = roundArch({ c: p.c, r: p.r - 0.07, foot: p.foot, spring: bar - 0.02, rise: 0.02 }); archedBoards(m, f, flat, D + 0.03, { n: 8, wood: [0x1b1c1e, 0x202124, 0x18191b], straps: [] }); for (const s of [-1, 1]) m.box(f, p.c + s * (p.r - 0.035) - 0.035, p.c + s * (p.r - 0.035) + 0.035, D, D + 0.07, p.foot, bar, BLACK, { under: true }); }
  const arc = p.arc(m.level > 2 ? 8 : 4), top = arc[0][0] > arc.at(-1)[0] ? arc : [...arc].reverse(); m.flat(f, [[p.c - p.r, D + 0.005, bar], [p.c + p.r, D + 0.005, bar], ...top.map(([u, y]) => [u, D + 0.005, y])], [0, 1, 0], gloss(0x1a1f22, 'black')); m.box(f, p.c - p.r, p.c + p.r, D, D + 0.09, bar - 0.025, bar + 0.025 + k, WHITE, { under: true });
  m.box(f, p.c - p.r - 0.02, p.c + p.r + 0.02, -0.4, 0.06, FOOT, p.foot, STEP); if (m.level > 2) { const g = gloss(0xb9bcbc, 'grey'); m.mesh.bar(f.at(1.5, D + 0.1, 5.85), f.at(1.5, D + 0.1, 6.12), 0.011, g, 6); for (const y of [5.86, 6.11]) m.mesh.bar(f.at(1.5, D + 0.03, y), f.at(1.5, D + 0.1, y), 0.01, g, 5); m.box(f, 2.0, 2.06, D + 0.03, D + 0.045, 5.72, 5.9, g); }
}

// ---- M: the hall

const RUNS = [[-6.05, -2.05], [-11.5, -7.5], [-17.05, -13.1]].map(([u0, u1]) => ({ u0, u1, y0: 7.25, y1: 8.19, n: 6, post: 0.22, deep: 0.2 })), SIDE = { u0: -16.75, u1: -15.35, y0: 4.55, y1: 7.0 };
const SLOTS = [[-1.85, -0.8], [-7.4, -6.35], [-12.75, -11.75], [-18.2, -17.2]];
function hall(m) {
  const f = F, fine = m.level > 1; masonry(m, f, { u0: W, u1: 0, y0: FOOT, top: [[W, 8.32], [0, 8.32]], holes: m.level < 1 ? [] : [...RUNS.map(runHole), { ...SIDE, style: null, sill: false, deep: 0.5 }] }, GREYER, 7, [...RUNS.map((r) => ({ u0: r.u0 - 0.1, u1: r.u1 + 0.1, y0: r.y0 - 0.2, y1: r.y0 })), ...SLOTS.map(([a, b]) => ({ u0: a, u1: b, y0: 7.9, y1: 8.05 }))]); RUNS.forEach((r, i) => lightRun(m, f, { ...r, band: 0.2, seed: i * 9 + 2 }));
  // the west doorway: pale smooth sides, a pale door far back (most of it is behind the car in P1144)
  const PALE = of('render', 0xb9b1a3), { u0, u1, y0, y1 } = SIDE; if (m.level < 1) m.window(f, 0.02, { ...SIDE, style: 'door', leaf: 'plank', paint: PALE }); else { for (const [u, s] of [[u0 + 0.004, 1], [u1 - 0.004, -1]]) m.flat(f, [[u, 0.01, y0], [u, -0.5, y0], [u, -0.5, y1], [u, 0.01, y1]], [s, 0, 0], PALE); m.window(f, -0.49, { ...SIDE, style: 'door', leaf: 'plank', paint: gloss(0xa9a69c), frame: PALE, step: false, leaves: 2 }); m.box(f, u0, u1, -0.5, 0.03, FOOT, y0 + 0.02, STEP); }
  if (fine) for (const [a, b] of SLOTS) { m.box(f, a, b, 0, 0.05, 7.98, 8.05, of('concrete', 0xa89d8b), { under: true }); m.flat(f, [[a + 0.05, 0.022, 7.9], [b - 0.05, 0.022, 7.9], [b - 0.05, 0.022, 7.98], [a + 0.05, 0.022, 7.98]], [0, 1, 0], gloss(0x161514, 'black')); } // a flat stone over a dark slot between the runs
  if (m.level > 0.5) m.box(f, W, 0, 0, EAVE[0] - 0.03, 8.2, 8.42, TARRED, { under: true }); gutterEither(m, f, W, LEFT[0], EAVE[0] - 0.03, EAVE[1] - 0.02, BLACK); if (m.level > 2) pipe(m, f, W + 0.02, 0.02, 4.55, 8.4, BLACK, 0.2); else if (fine) m.pipe(f, W + 0.02, 0, 4.55, 8.4, BLACK);
  const how = { kind: NEWSLATE, gold: lichen({ ridge: 0.08, all: 0.06 }), trough: false, lip: 0.06, left: () => W, right: () => 0 }; slateSlope(m, f, { ...how, top: RIDGE, foot: EAVE, seed: 21 }); slateSlope(m, f, { ...how, top: RIDGE, foot: BACKEAVE, seed: 23, lip: 0.14 }); if (fine) m.mesh.bar(f.at(W, RIDGE[0], RIDGE[1] + 0.03), f.at(0, RIDGE[0], RIDGE[1] + 0.03), 0.07, CREST, 6);
  wallRear(m, f, { u0: W, u1: 0, o: BACK, y0: FOOT, top: [[W, 8.55], [0, 8.55]], look: DULL, holes: [plain(-5.6, -4.5, 6.0, 7.3), plain(-3, -1.9, 6.0, 7.3)] }); gutterEither(m, f, W, 0, BACKEAVE[0], BACKEAVE[1] - 0.02, BLACK, -1); flatRoom(m, f, W, -7.0, 6.95, 10.7, FOOT, 7.72, DULL, [plain(8.2, 9.4, 5.9, 7.0), plain(11.4, 12.6, 5.9, 7.0), halfDoor(14.6, 15.5, 4.95, 6.95, WHITE, { deep: 0.08 })]); flatRoom(m, f, -21.9, -17.0, 10.6, 14.2, FOOT, 7.72, DULL, [plain(18.5, 19.7, 5.9, 7.0)]);
  for (const [u, w] of [[W, -1], [0, 1]]) wallFlank(m, f, u, w, { o0: BACK, o1: 0, y0: FOOT, top: [[BACK, 8.55], [RIDGE[0], RIDGE[1] - 0.07], [0, 8.5]], look: DULL });
}

// ---- Q: the square house

const UPPER = [boxSash(-25.75, -24.95, 8.6, 10.05), boxSash(-22.4, -21.5, 8.6, 10.05)], UNDER = [boxSash(-26.0, -25.1, 6.1, 7.6)], NICHE = roundArch({ c: -22.0, r: 0.5, foot: 4.55, spring: 7.05, rise: 0.45 }), DEEP = 9.6;
function squareHouse(m) {
  const f = F, fine = m.level > 1, wins = [...UPPER, ...UNDER].map((h) => ({ ...h, paint: WHITE, deep: 0.1 }));
  masonry(m, f, { u0: WW, u1: W, y0: FOOT, top: [[WW, 10.5], [W, 10.5]], holes: m.level < 1 ? wins : [...wins, ...NICHE.holes] }, PALER, 31, [...roundArch({ c: NICHE.c, r: NICHE.r + 0.16, foot: FOOT, spring: NICHE.spring, rise: NICHE.rise + 0.16 }).holes, { u0: -23.95, u1: -22.95, y0: 5.44, y1: 6.1 }]); sills(m, f, wins, SLATESILL);
  if (m.level < 1) m.window(f, 0.02, { u0: -22.5, u1: -21.5, y0: 4.55, y1: 7.4, style: 'door', leaf: 'plank', paint: gloss(0x8f897d) }); else { stoneArch(m, f, NICHE, { ring: 0.17, deep: 0.4, out: 0.022, chamfer: 0, tones: [0xa79d8d, 0x9c9283, 0xb0a695], stones: 7, seed: 9 }); archedBoards(m, f, NICHE, -0.36, { n: 7, wood: [0x9b958a, 0x928c81, 0xa29c90] }); m.box(f, -22.5, -21.5, -0.4, 0.05, FOOT, 4.57, STEP); }
  if (fine) { m.box(f, -23.9, -23.0, 0, 0.03, 5.5, 6.1, of('concrete', 0xb5ab9b), { under: true }); m.box(f, -23.95, -22.95, 0, 0.05, 5.44, 5.5, SLATESILL, { under: true }); } // a smooth stone let in beside the doorway, too small in P1144 to read
  if (m.level > 2) for (const u of [WW + 0.25, W - 0.12]) pipe(m, f, u, 0.02, 4.5, 10.4, BLACK, 0.25); else if (fine) for (const u of [WW + 0.25, W - 0.12]) m.pipe(f, u, 0, 4.5, 10.4, BLACK);
  wallFlank(m, f, W, 1, { o0: -DEEP, o1: 0, y0: FOOT, top: 10.5, ...(m.level > 2 ? { stone: PALER } : { look: PALER.look }) }); wallFlank(m, f, WW, -1, { o0: -DEEP, o1: 0, y0: FOOT, top: 10.5, look: PALER.look, holes: [plain(-6.3, -5.4, 8.5, 9.9)] }); wallRear(m, f, { u0: WW, u1: W, o: -DEEP, y0: FOOT, top: [[WW, 10.5], [W, 10.5]], look: PALER.look, holes: [plain(-27.3, -26.3, 8.5, 9.9), plain(-25.2, -24.2, 8.5, 9.9), plain(-27.3, -26.3, 5.9, 7.3)] });
  hippedRoof(m, f, { u0: WW, u1: W, o0: 0, o1: -DEEP, R: [[-23.02, -4.79], [-22.92, -4.79]], top: 13.32, eave: 10.52, over: 0.26, ...OLDSLATE, grown: (u, v) => Math.min(1, 0.85 * Math.exp(-((v / 0.8) ** 2)) + lichen({ ridge: 0, all: 0.07 })(u, v)), fascia: TARRED, hips: CREST, seed: 41 });
  flatRoom(m, f, -22.6, -19.7, 7.7, 11.0, FOOT, 11.4, PALER.look, [plain(20.6, 21.6, 8.6, 9.9)]); // the block behind that stands over the eaves (survey)
}

// The pavement: tar, then concrete before the arched door, then tar again, all behind a worn kerb.
const high2 = (u) => 4.49 + (0.26 * (u - W)) / (E - W), out = (u) => (u < 2.6 ? 2.1 : u < 4 ? 2.1 - ((u - 2.6) * 0.7) / 1.4 : Math.max(1.15, 1.4 - (u - 4) * 0.083)), lay = (m, a, b, look) => { const n = Math.max(1, Math.ceil((b - a) / 1.4)), us = Array.from({ length: n + 1 }, (_, i) => a + ((b - a) * i) / n); kerbedPavement(m, F, us.map((u) => [u, 0, high2(u)]), us.map((u) => [u, out(u), high2(u) - 0.03]), { look, stone: of('concrete', 0x979080), wide: 0.2, drop: 0.08 }); };
const TAR = of('concrete', 0x4f504c), CONCRETE = of('concrete', 0x9b917f);

export const MASONIC_HALL = {
  992434257: built((m) => { gableHouse(m); lay(m, 0, 3.4, CONCRETE); lay(m, 3.4, E, TAR); }), 232776302: built((m) => { hall(m); lay(m, W, -1.6, TAR); lay(m, -1.6, 0, CONCRETE); }), 992434256: built((m) => { squareHouse(m); lay(m, WW, W, TAR); }),
};
