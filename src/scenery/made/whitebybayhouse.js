// The long white house past Bay House, New Grimsby, Tresco: one range of two storeys under new blue-black slates with three broad cement stacks astride its ridge, two slated porches to the sea, a wing out behind its south end, and behind that low felt-roofed rooms in white and tarred board.
// Read from P104 (the back, from the air), P1256 (the front, over the sea), P1216 and P1337 (the south side), P136 and P137 (the front square on, from Bryher) and P99, seven cameras solved together with the laser survey (photo-tools/house). P136, P137, P99 and P1209 are older and show brown slates gone gold; the newer roof is built.
// M: u along the front from its north end, o out to the sea. Metres over mean sea. Hedges, trees and ground: tools/scenery/own/whitebybayhouse.json.
// Judged, not seen: the doors in the porches, the front downstairs where hedges hide it, the north gable, what opens in the east ends of the low rooms, which are only dark in P104.
import { Frame } from '../parts.js';
import { slated } from '../recipes.js';
import { built, gloss, hexes, of } from '../kit/basics.js';
import { laidStack } from '../kit/chimneys.js';
import { ovalLamp } from '../kit/fittings.js';
import { boulder } from '../kit.js';
import { seaCobbles } from '../kit/ground.js';
import { leafMound, pampas } from '../kit/planting.js';
import { uncutWalls } from '../kit/parapets.js';
import { gabledBlock, gabledCross, laidWall, leanBlock } from '../kit/walls.js';
import { boxSash, halfDoor, lightPane, twinDoor } from '../kit/windows.js';

export const WHITE_BY_BAY = [-1010.842, -5031.078, -0.1005, 0.9949];
const L = 26.15, R = -2.87, TOP = 12.35, B = -6.36, FOOT = 5.7, FLOOR = 6.3, W0 = 20.58, WE = -10.9, MID = (W0 + L) / 2, HALF = (L - W0) / 2, RW = 12.47;
const LIME = { look: of('render', 0xeaedec) }, WHITE = gloss(0xeef0ef), DARK = gloss(0x4b5358, 'grey'), BLACK = gloss(0x23272b, 'black'), LEDGE = of('concrete', 0xd6d8d5), DOOR = gloss(0x3d4a52, 'grey'), PALEBLUE = gloss(0xa9c4d2, 'blue');
const COVER = of('slate', 0x2b333e), SLATES = { slate: [0x2a323d, 0x323a46, 0x252c36, 0x36404b], growth: [0x46505a], wide: 0.25, gauge: 0.18, vary: 0.06, grown: () => 0 }, CREST = of('concrete', 0x343b44);
const CEMENT = { look: of('render', 0xa09b90), growth: [0x928d81, 0xa3967a, 0xaba48f, 0x868176] }, CAP = of('render', 0xa9a292), POT = of('concrete', 0x8a5a42), FELT = of('concrete', 0x464546), TAR = { tones: [0x2a2a2b, 0x323130, 0x242425, 0x3a3836], look: of('boards', 0x2c2b2b), wide: 0.15 };
const sash = (u, y0, y1, w = 0.8) => boxSash(u - w / 2, u + w / 2, y0, y1, 3, { paint: DARK, frame: 0.055, deep: 0.1, ledge: LEDGE, style: { grid: [3, 2] } });
const pane = (a, b, c, d, paint = DARK) => lightPane(Math.min(a, b), Math.max(a, b), c, d, paint, { frame: 0.055, deep: 0.1, ledge: LEDGE }), slit = (a, b, c, d) => ({ u0: a, u1: b, y0: c, y1: d, style: { split: [] }, make: 'casement', paint: DARK, frame: 0.05, deep: 0.08, sill: false, ajar: false });

function house(m) {
  const f = new Frame(...WHITE_BY_BAY), fine = m.level > 1, near = m.level > 2, roof = { foot: FOOT, cover: COVER, slates: SLATES, crest: CREST, spout: BLACK }, upper = (us) => us.map((u) => sash(u, 9.52, 10.18));
  gabledBlock(m, f, { ...roof, u0: 0, u1: L, ridge: [R, TOP], front: { o: 0, eave: [0.15, 10.25] }, back: { o: B, eave: [B - 0.14, 10.2] }, over: [0.08, 0.1], barge: { look: WHITE, high: 0.17 }, fascia: WHITE, seed: 5, walls: {
    front: { ...LIME, holes: [...upper([3.2, 7.35, 9.5, 13.85, 19.05, 24.05]), pane(5.12, 5.48, 9.85, 10.15), ...[3.2, 9.5, 13.4, 19.3, 24.0].map((u) => sash(u, 7.08, 7.98, 0.86))] },
    back: { ...LIME, holes: [pane(4.5, 5.2, 9.3, 9.95), pane(10.5, 11.2, 9.3, 9.95), pane(16.1, 16.8, 9.3, 9.95), { ...twinDoor(4.25, 5.15, FLOOR, 8.35, DOOR), deep: 0.1 }, { ...halfDoor(16.0, 16.9, FLOOR, 8.35, DOOR), deep: 0.1 }] },
    left: { ...LIME, holes: [pane(-3.3, -2.5, 9.5, 10.4)] }, right: { ...LIME, holes: [boxSash(-2.85, -2.1, 9.5, 10.45, 2, { paint: WHITE, frame: 0.07, deep: 0.1, ledge: LEDGE }), pane(-5.35, -4.97, 9.58, 10.1)] } } });
  // the wing behind, its south wall in one face with the gable
  gabledCross(m, f, { ...roof, way: -1, mid: MID, half: HALF, from: B + 0.06, to: WE, top: RW, eave: [HALF + 0.14, 10.1], over: 0.1, barge: { look: WHITE, high: 0.15 }, fascia: WHITE, seed: 9, walls: {
    low: { ...LIME, holes: [pane(-8.4, -7.7, 9.35, 10.0)] }, high: { ...LIME, holes: [pane(-7.35, -6.65, 9.2, 9.95), pane(-10.25, -9.6, 9.25, 9.95), pane(-7.35, -6.6, 7.3, 8.15), pane(-10.1, -9.3, 7.2, 8.05)] }, end: { ...LIME, holes: [pane(MID - 0.35, MID + 0.35, 10.3, 11.0)] } } });
  wingOnRoof(m, f);
  // two slated porches to the sea, and one by the south gable
  for (const [a, b, seed] of [[4.45, 7.5, 11], [14.55, 17.5, 13]]) leanBlock(m, f, { u0: a, u1: b, o0: 0, o1: 1.95, top: [0, 9.05], foot: [2.12, 8.12], base: FOOT, slates: SLATES, spout: BLACK, seed, walls: { left: { ...LIME }, right: { ...LIME, holes: [{ ...halfDoor(0.55, 1.4, FLOOR, 8.15, DOOR), deep: 0.09 }] }, long: { ...LIME, holes: [pane(a + 0.5, a + 1.25, 7.0, 7.85), pane(b - 1.25, b - 0.5, 7.0, 7.85)] } } });
  leanBlock(m, f.across(L, 0, 1), { u0: 3.95, u1: 6.35, o0: 0, o1: 1.35, top: [0, 8.65], foot: [1.5, 7.85], base: FOOT, slates: SLATES, spout: BLACK, seed: 17, walls: { left: { ...LIME, holes: [] }, right: { ...LIME }, long: { ...LIME, holes: [{ ...halfDoor(4.7, 5.55, FLOOR - 0.1, 7.78, DOOR), deep: 0.09 }] } } });
  for (const [u, o, wu, wo, top, pots, seed] of [[0.47, R, 0.82, 1.5, 13.95, [-0.35, 0.35], 31], [12.3, R, 0.95, 1.95, 14.15, [-0.6, 0, 0.6], 33], [21.75, R, 0.95, 1.95, 14.25, [-0.6, 0, 0.6], 35], [MID, -8.3, 0.66, 0.66, 14.1, [0], 37]]) laidStack(m, f, { u0: u - wu / 2, u1: u + wu / 2, o0: o - wo / 2, o1: o + wo / 2, y0: 11.3, y1: top - 0.14 }, CEMENT, { look: CAP, high: 0.14, hip: 0.05, over: 0.09 }, pots.map((d) => [u, o + d, 'low']), POT, seed);
  outbuildings(m, f);
  if (!fine) return;
  m.pipe(f, 19.7, -6.95, 9.0, 9.75, WHITE); m.box(f, 19.52, 19.88, -7.13, -6.77, 9.75, 9.83, WHITE, { back: true, under: true }); // a white flue on the flat roof
  m.pipe(f, 25.88, 0.04, FLOOR - 0.2, 10.1, BLACK); m.pipe(f, 11.0, 0.04, FLOOR - 0.2, 10.1, BLACK); m.pipe(f.across(L, 0, 1), 9.05, 0.04, FLOOR - 0.2, 10.0, WHITE); m.pipe(f.across(L, 0, 1), 10.84, 0.05, FLOOR - 0.2, 11.0, WHITE);
  ovalLamp(m, f, 4.0, 8.8, { wide: 0.16, high: 0.16, deep: 0.12 }); for (const u of [5.97, 16.0]) ovalLamp(m, f, u, 7.95, { o: 1.95, wide: 0.18, high: 0.14, deep: 0.12 });
  { const g = f, c = [22.7, 9.5], n = near ? 12 : 6; m.flat(g, Array.from({ length: n }, (_, i) => [c[0] + 0.12 * Math.cos((i / n) * 6.2832), 0.012, c[1] + 0.12 * Math.sin((i / n) * 6.2832)]), [0, 1, 0], DARK); } // the small round vent
}

// The two slopes of the wing where they run on over the main roof's own, each narrowing up to the ridge.
function wingOnRoof(m, f) {
  const g = f.across(MID, 0, 1), k = (RW - 10.1) / (HALF + 0.14), K = (TOP - 10.2) / (R - B + 0.14), end = -B, far = (RW - (TOP - K * (end + R))) / k, run = Math.hypot(far, k * far), from = (v) => Math.min(end - 0.02, Math.max(-R, -R + (TOP - RW + (k * far * v) / run) / K));
  for (const s of [1, -1]) slated(m, g, { left: from, right: () => end, top: [0, RW - 0.03], foot: [s * far, RW - k * far - 0.03], ...SLATES, seed: 71 + s });
  m.box(f, MID - 0.1, MID + 0.1, B, R, RW - 0.12, RW + 0.06, CREST, { back: true });
}

// The low rooms behind: three under shallow felt roofs side by side, white to the south and dark boards at their ends, and a flatter one wrapped round the wing.
function outbuildings(m, f) {
  const edge = of('boards', 0x45403c), fine = m.level > 1;
  for (const [a, b, mid, seed, white] of [[11.4, 15.5, 13.45, 51, true], [6.4, 10.3, 8.35, 53, true], [-0.35, 3.65, 1.65, 55, true]]) {
    const half = (b - a) / 2, top = 9.26, low = top - 0.25 * (half + 0.12);
    gabledCross(m, f, { way: -1, mid, half, from: B, to: -13.3, top, eave: [half + 0.12, low], foot: FOOT, cover: FELT, over: 0.12, barge: { look: edge, high: 0.15 }, spout: null, fascia: edge, seed, walls: {
      high: { ...(white ? LIME : { look: TAR.look }), holes: [slit(-7.75, -7.35, 7.3, 8.3), slit(-8.25, -7.87, 7.3, 8.3), { ...twinDoor(-10.85, -9.95, FLOOR, 8.35, DOOR), deep: 0.07 }, slit(-12.05, -11.6, 7.3, 8.3)] }, low: { ...LIME, holes: [slit(-9.9, -9.2, 7.5, 8.3)] },
      end: { boards: TAR, holes: [{ ...twinDoor(mid - 0.95, mid - 0.05, FLOOR, 8.3, DOOR), deep: 0.06 }, pane(mid + 0.15, mid + 1.1, 6.95, 8.3)] } } });
    if (fine) for (const s of [0, 1]) m.box(f, s ? b - 0.14 : a, s ? b : a + 0.14, -13.34, -13.29, FLOOR - 0.3, low - 0.14, WHITE, { back: true });
  }
  // round the wing: a strip along its end and one up its north side, one flat of felt over both
  const P = { u0: 17.45, u1: 26.0, o: -13.35, y: 9.02, fall: -8.82 }, W = f.back(0, 0), lid = { ...FELT, whole: true };
  m.flat(f, [[17.37, B, 9.08], [W0, B, 9.08], [W0, WE, 9.04], [17.37, WE, 9.04]], [0, 0, 1], lid); m.flat(f, [[17.37, WE, 9.04], [26.05, WE, 9.04], [26.05, P.o - 0.14, 8.86], [17.37, P.o - 0.14, 8.86]], [0, 0, 1], lid);
  m.box(f, 17.37, 26.05, P.o - 0.16, P.o - 0.1, 8.68, 8.88, { ...edge, whole: true }, { back: true, under: true }); m.box(f, 17.35, 17.41, P.o - 0.16, B, 8.68, 9.0, { ...edge, whole: true }, { back: true, under: true });
  const bays = [[17.75, 18.85, 'glass'], [18.95, 19.6, 'door'], [19.7, 20.2, 'blue'], [20.35, 21.45, 'glass'], [21.6, 22.3, 'blue'], [22.45, 23.55, 'glass'], [23.7, 24.6, 'door'], [24.75, 25.7, 'glass']].map(([a, b, k]) => (k === 'glass' ? pane(-b, -a, 6.95, 8.45) : k === 'door' ? { ...twinDoor(-b, -a, FLOOR, 8.45, DOOR), deep: 0.06 } : { ...lightPane(-b, -a, 6.7, 8.45, PALEBLUE, { frame: 0.08, deep: 0.05 }) }));
  laidWall(m, W, { u0: -P.u1, u1: -P.u0, o: -P.o, y0: FOOT, top: [[-P.u1, 8.72], [-P.u0, 8.72]] }, { boards: TAR, holes: bays }, 1, 57);
  const S = f.across(P.u1, 0, 1), N = f.across(P.u0, 0, -1); laidWall(m, S, { u0: -WE, u1: -P.o, y0: FOOT, top: [[-WE, 9.0], [-P.o, 8.8]] }, { ...LIME, holes: [{ ...pane(11.35, 12.75, 7.2, 8.35, WHITE), style: { split: [], grid: [1, 2] } }] }, 1, 59); laidWall(m, N, { u0: P.o, u1: B, y0: FOOT, top: [[P.o, 8.8], [B, 9.02]] }, { ...LIME, holes: [pane(-9.6, -8.6, 7.3, 8.3)] }, 1, 61);
}

// The two small white sheds up in the scrub behind, under pale felt.
function shed([u0, u1, o0, o1], top, foot, seed) {
  return (m) => { const f = new Frame(...WHITE_BY_BAY), W = f.back(0, 0), edge = { ...of('concrete', 0x8c8c86), whole: true }, wall = (g, a, b, o, holes = []) => laidWall(m, g, { u0: a, u1: b, o, y0: foot, top: [[a, top], [b, top]] }, { ...LIME, holes }, 1, seed);
    wall(f, u0, u1, o1); wall(W, -u1, -u0, -o0); wall(f.across(u1, 0, 1), -o1, -o0, 0, [{ ...twinDoor(-o1 + 0.5, -o1 + 1.4, foot + 0.4, top - 0.15, DOOR), deep: 0.05 }]); wall(f.across(u0, 0, -1), o0, o1, 0);
    m.flat(f, [[u0 - 0.1, o0 - 0.1, top + 0.06], [u1 + 0.1, o0 - 0.1, top + 0.06], [u1 + 0.1, o1 + 0.1, top + 0.14], [u0 - 0.1, o1 + 0.1, top + 0.14]], [0, 0, 1], of('concrete', 0x9a9992));
    for (const [a, b, c, d] of [[u0 - 0.1, u1 + 0.1, o0 - 0.12, o0 - 0.04], [u0 - 0.1, u1 + 0.1, o1 + 0.04, o1 + 0.12], [u0 - 0.12, u0 - 0.04, o0 - 0.1, o1 + 0.1], [u1 + 0.04, u1 + 0.12, o0 - 0.1, o1 + 0.1]]) m.box(f, a, b, c, d, top - 0.06, top + 0.14, edge, { back: true, under: true }); };
}

// The garden: a summer house of pinkish cedar and glass at the top of it, shrubs round the corners, a bed of pale stones on the lawn behind, and the overgrown strip before the front with plumes of pampas grass at its north end.
const leaves = (list) => list.map((h) => of('render', h)), DEEP = leaves([0x2f4226, 0x384d2c, 0x27381f, 0x435934]), FRESH = leaves([0x6a7434, 0x7c8540, 0x58652c, 0x8b8a48]), ROSY = leaves([0x8a6f58, 0x7a6a48, 0x967a66, 0x6b6640]), CEDAR = of('boards', 0xb29c8e);
function garden(m) {
  const f = new Frame(...WHITE_BY_BAY), fine = m.level > 1, on = (u, o, y, r, h, looks, seed, more) => { const [x, , z] = f.at(u, o, 0); leafMound(m, [x, z, y - 0.1], r, h, { looks, afar: looks, many: 700, size: 0.09, inside: of('render', 0x232f1a), seed, ...more }); };
  { // the summer house: a low gable to the south, glazed above boards
    const a = -11.9, b = -9.45, o0 = -16.6, o1 = -14.0, mid = (o0 + o1) / 2, pink = gloss(0xb89f90, 'brown'), lights = (p, q, n) => Array.from({ length: n }, (_, i) => lightPane(p + ((q - p) * i) / n + 0.05, p + ((q - p) * (i + 1)) / n - 0.05, 10.1, 11.15, pink, { frame: 0.05, deep: 0.04 })), side = { look: CEDAR };
    gabledBlock(m, f, { u0: a, u1: b, ridge: [mid, 12.05], front: { o: o1, eave: [o1 + 0.12, 11.3] }, back: { o: o0, eave: [o0 - 0.12, 11.3] }, foot: 9.1, cover: of('concrete', 0x7b7977), barge: { look: CEDAR, high: 0.12 }, over: [0.1, 0.12], spout: null, fascia: CEDAR, seed: 91, walls: { front: { ...side, holes: lights(a, b, 3) }, back: { ...side, holes: lights(a, b, 3) }, left: { ...side }, right: { ...side, holes: [...lights(o0, o0 + 0.85, 1).map((h) => ({ ...h, u0: o0 + 0.08, u1: o0 + 0.8 })), { ...twinDoor(mid - 0.42, mid + 0.42, 9.5, 11.25, pink), deep: 0.04 }, ...lights(0, 1, 1).map((h) => ({ ...h, u0: o1 - 0.8, u1: o1 - 0.08 }))] } } });
  }
  for (const [u, o, y, r, h, k, n, more] of [[-1.2, 3.6, 6.1, 1.3, 1.5, FRESH, 11], [1.1, 4.6, 6.0, 1.2, 1.1, ROSY, 12], [3.4, 5.2, 5.9, 1.3, 1.1, FRESH, 13], [5.9, 4.9, 5.9, 1.15, 0.95, FRESH, 14], [8.6, 5.4, 5.9, 1.3, 1.0, ROSY, 15], [11.2, 4.9, 5.9, 1.25, 1.1, FRESH, 16], [13.6, 5.5, 5.9, 1.2, 0.95, ROSY, 17], [16.2, 5.2, 5.9, 1.3, 1.1, FRESH, 18], [18.9, 4.8, 5.9, 1.25, 1.15, FRESH, 19], [21.5, 4.4, 6.0, 1.3, 1.3, DEEP, 20], [24.0, 3.9, 6.0, 1.4, 1.5, DEEP, 21], [26.3, 3.2, 6.1, 1.4, 1.8, DEEP, 22]].filter((p, i) => fine || i % 2 === 0)) on(u, o, y, fine ? r : r * 1.3, h, k, n, more);
  if (fine) for (const [u, o, y, high, r, n] of [[-3.4, 5.6, 5.9, 2.3, 1.1, 1], [-5.6, 6.9, 5.8, 2.5, 1.2, 2], [-1.2, 6.9, 5.8, 2.1, 1.0, 3], [-3.6, 8.7, 5.7, 2.2, 1.1, 4]]) pampas(m, f, u, o, y, { high, r, plumes: 13, tones: [0x8c8a5a, 0x7a7c4c, 0x9c9666, 0x6c7044], plume: [0xc9b48c, 0xbaa67e, 0xd6c49e] });
  else for (const [u, o, r, n] of [[-3.4, 5.6, 1.1, 1], [-5.6, 6.9, 1.2, 2], [-1.2, 6.9, 1.0, 3], [-3.6, 8.7, 1.1, 4]]) on(u, o, 5.8, r, 1.9, leaves([0x9a9262, 0x8a8656]), n);
  // the bed of pale stones, low dry plants round its rim
  if (m.level === 1) for (let i = 0; i < 16; i++) { const a = i * 2.4, r = Math.sqrt((i + 0.5) / 16), l = 0.5 + 0.35 * ((i * 0.618) % 1); boulder(m, f, 22 + 1.9 * r * Math.cos(a), -22.6 + 2.8 * r * Math.sin(a), 7.42, [l, l * 0.75, l * 0.5], a, i, { tones: hexes([0xcfc8b8, 0xbdb5a4, 0xded8ca]), sides: [5, 3], rough: 0.05 }); } // the same bed from further off
  if (fine) seaCobbles(m, f, Array.from({ length: 12 }, (_, i) => [22.0 + 2.0 * Math.cos(i * 0.5236), -22.6 + 2.9 * Math.sin(i * 0.5236)]), () => 7.36, { many: 8, size: [0.2, 0.62], tones: hexes([0xcfc8b8, 0xbdb5a4, 0xded8ca, 0xa9a292]), seed: 7 });
  if (fine) for (let i = 0; i < 16; i++) { const a = (i / 16) * 6.2832; on(22.0 + Math.cos(a) * 2.35, -22.6 + Math.sin(a) * 3.35, 7.4, 0.42 + 0.14 * Math.sin(i * 5), 0.42 + 0.16 * Math.sin(i * 3.3), i % 3 ? FRESH : ROSY, 60 + i); }
}

export const WHITE_BY_BAY_HOUSE = { 232632554: built((m) => house(uncutWalls(m)), garden), 1301801524: built(shed([1.75, 4.3, -26.2, -22.6], 10.05, 7.9, 81)), 1301801525: built(shed([4.45, 6.5, -28.6, -25.6], 10.2, 7.9, 83)) };
