// St Nicholas' Church, Tresco, of 1877 to 1879: a granite nave and two transepts under slate roofs of one height, a rose window in the west gable, a porch on the north, and a square tower in the corner south-east of the crossing with a pyramid of slates on it.
// Solved from eight photographs with the laser survey, within 1 to 2 pixels: P1110 and P285 (the west front, the porch), P1581 and P1579 (from the south-west), P622 (from the field to the east), with P1204, P1205 and P1312 of Thatch across the lane, which tie the heights together.
// W: u along the west front from its north corner to the south, o out from it to the west (the church runs to negative o), heights over mean sea.
// The roofs are those of about 2024 (P622, P1110): even blue-grey slates and red clay ridges; in P1581 and P285, years older, they are mottled brown with grey ones.
// Judged: the nave's second north window, which the porch and the transept hide in every photograph; the short chancel's two side walls, left plain; the tower's north face, left plain; the porch's own door, seen only as a dark arch.
import { coping, gutter, ridge } from '../kit.js';
import { Frame } from '../parts.js';
import { granite, lichen, slated } from '../recipes.js';
import { between, gloss, hexes, of } from '../kit/basics.js';
import { belfryLouvres, knobCross, roseHoles, roseWindow, setOff, splayedArch, splayedLight } from '../kit/church.js';
import { bentPipe } from '../kit/fittings.js';
import { hopperPipe } from '../kit/metal.js';
import { tentRoof } from '../kit/roofs.js';
import { lichenFreckles } from '../kit/walls.js';
import { archStones, archedBoards, pointedArch } from '../kit/windows.js';
import { churchyard } from './stnicholaschurchyard.js';

export const W = new Frame(-791.34, -5423.64, -0.2784, 0.9605);
const at = (u, o) => { const [x, , z] = W.at(u, o, 0); return [x, z]; }, wallOf = (a, b) => { const w = between(at(...a), at(...b)); return { f: w.f, long: w.long }; };
const FOOT = 3.9, B = 6.79, E = -24.6, MID = B / 2, RIDGE = 13.85, EAVE = 8.77, LIP = 0.14, T = { w: -10.02, e: -17.62, n: -2.42, s: 12.3 }, CROSS = (T.w + T.e) / 2, P = { o0: -5.56, o1: -2.78, n: -2.43, ridge: 8.72, eave: 6.25 };
const TOWER = { n: 6.25, s: 11.08, w: -17.06, e: -21.87, top: 16.5 };
// every wall by its name, its u from left to right as one stands before it
const WALL = { west: { f: W, long: B }, south: wallOf([B, 0], [B, T.w]), southWest: wallOf([B, T.w], [T.s, T.w]), southGable: wallOf([T.s, T.w], [T.s, T.e]), southEast: wallOf([T.s, T.e], [B, T.e]), chancelSouth: wallOf([B, TOWER.e + 0.4], [B, E]), east: wallOf([B, E], [0, E]), chancelNorth: wallOf([0, E], [0, T.e]), northEast: wallOf([0, T.e], [T.n, T.e]), northGable: wallOf([T.n, T.e], [T.n, T.w]), northWest: wallOf([T.n, T.w], [0, T.w]), north: wallOf([0, T.w], [0, 0]) };
const SIDES = [[TOWER.n, TOWER.w, TOWER.s, TOWER.w], [TOWER.s, TOWER.w, TOWER.s, TOWER.e], [TOWER.s, TOWER.e, TOWER.n, TOWER.e], [TOWER.n, TOWER.e, TOWER.n, TOWER.w]].map(([a, b, c, d]) => wallOf([a, b], [c, d])); // west, south, east, north

// Granite squared after a fashion, in rough courses between broad raised pointing: pale grey and tan to the west and south, where the sun dries it; darker and greener on the north and east.
const STONE = { high: [0.17, 0.31], long: [0.2, 0.62], rag: 0.03, joint: 0.012, split: 0.4, vary: 0.24, swell: 0, look: of('coursed', 0x918c80), mortar: of('concrete', 0xa9a395), tones: hexes([0x87827a, 0x928c7f, 0x7e7a71, 0x99937f, 0x85817a, 0x77736a, 0x948d7b, 0x8c8677, 0x83827c, 0x9a9486]) };
const SHADE = { ...STONE, look: of('coursed', 0x757163), mortar: of('concrete', 0x8f8978), tones: hexes([0x6b6759, 0x747060, 0x615e53, 0x7c7767, 0x666357, 0x6f6a58, 0x5b5950, 0x777262]) };
const DRESSED = hexes([0xa49d8e, 0xaea798, 0x9b9485, 0xb2ab9b]), CUT = of('concrete', 0x9f9888), CUT_SHADE = of('concrete', 0x89826f), COPE = of('concrete', 0x98927f), GOLDEN = of('concrete', 0xa98a45), BLACK = gloss(0x1b1c1e, 'black'), CLAY = of('concrete', 0xa4583c), LEAD = of('concrete', 0x85888a);
const SLATES = { wide: 0.29, gauge: 0.21, vary: 0.16, slate: [0x646b73, 0x6d747b, 0x5c636b, 0x757b81, 0x686d74], growth: [0x8f8f82, 0x9c8a58, 0x86897f] }, STAINED = [0x26343f, 0x2f4250, 0x3a3038, 0x24382f, 0x48505a, 0x1e2a33, 0x4a4436];
const stone = (m, f, wall, how, seed) => { if (m.level < 3) m.wall(f, { ...wall, look: how.look }); else granite(m, f, wall, 'coursed', { ...how, seed }); lichenFreckles(m, f, wall, { seed, many: 7, black: 0.15, pale: [0xb9b6a8, 0xa9a89c, 0xb0a67c] }); };
const level = (a, b, y) => [[a, y], [b, y]], PROUD = (m) => (m.level < 1 ? 0.16 : 0.05), moved = (f, o) => { const [x, , z] = f.at(0, o, 0); return new Frame(x, z, ...f.t); };
const blank = (m, f, p, look) => { const z = PROUD(m); m.flat(f, [[p.c - p.r, z, p.foot], [p.c + p.r, z, p.foot], ...p.arc(1).map(([u, y]) => [u, z, y])], [0, 1, 0], look); }; // from far off an opening is only its dark shape
const holes = (m, list) => (m.level > 1 ? list.flatMap((p) => p.holes) : []), lancet = (c, r, foot, top, rise = r * 1.65) => pointedArch({ c, r, foot, spring: top - rise, rise }), lights = (m, list) => holes(m, list.map((p) => splayedArch(p)));
function light(m, f, p, { shade = false, stained = false, seed = 1 } = {}) { if (m.level < 2) { blank(m, f, p, gloss(0x22292b, 'black')); return; } splayedLight(m, f, p, { tones: DRESSED, mortar: (shade ? SHADE : STONE).mortar, look: shade ? CUT_SHADE : CUT, ring: shade ? 0.1 : 0.12, stained: stained ? STAINED : null, seed }); }
// What the rain has washed pale down the wall under a window.
const washed = (m, f, u0, u1, y0, y1, seed) => lichenFreckles(m, f, { u0, u1, y0, top: level(u0, u1, y1) }, { seed, many: 300, black: 0, pale: [0xaea899, 0xb6b0a1, 0xa69f90], big: 1.2 });

// The copings up a gable and, at its feet, a carved stone each; what shows of their back over the slates.
function gableEdge(m, f, { mid, half, top, foot, look = COPE, wide = 0.36, long = 0.85 }) {
  const ends = [[mid - half, foot], [mid + half, foot]]; coping(m, f, 0, { mid, top, ends, up: 0.13, thick: 0.21, wide, over: 0.05, long, kneel: 0.34, look });
  for (const [u, y] of ends) { m.flat(f, [[mid, -wide, top + 0.02], [u, -wide, y + 0.02], [u, -wide, y - 0.5], [mid, -wide, top - 0.5]], [0, -1, 0], look); if (m.level < 2) m.flat(f, [[mid, 0.05, top + 0.13], [mid, -wide, top + 0.13], [u, -wide, y + 0.13], [u, 0.05, y + 0.13]], [Math.sign(u - mid) * 0.5, 0, 1], look); }
}
// A slope of slates, and its gutter along the wall below; left, right: how far along the wall it reaches a share t (0 to 1) of the way down.
function slope(m, f, back, left, right, { seed, top = RIDGE, eave = EAVE, grown = lichen({ ridge: 0.25, all: 0.05, seed }), spout = null }) {
  const run = Math.hypot(back + LIP, top - eave); slated(m, f, { left: (v) => left(v / run), right: (v) => right(v / run), top: [-back, top], foot: [LIP, eave], grown, ...SLATES, seed }); const [a, b] = spout ?? [left(1), right(1)];
  m.flat(f, [[a, LIP, eave - 0.13], [b, LIP, eave - 0.13], [b, LIP, eave + 0.02], [a, LIP, eave + 0.02]], [0, 1, 0], BLACK); m.flat(f, [[a, LIP, eave - 0.12], [b, LIP, eave - 0.12], [b, 0, eave - 0.12], [a, 0, eave - 0.12]], [0, 0, -1], BLACK);
  if (m.level > 2) gutter(m, f, a, b, LIP, eave - 0.02, BLACK); else if (m.level > 1) m.box(f, a, b, LIP, LIP + 0.11, eave - 0.12, eave - 0.01, BLACK, { under: true, back: true });
}
const ridgeLine = (m, f, u0, u1, o, y, fall, look) => { if (m.level > 2) ridge(m, f, u0, u1, o, y + 0.05, fall, look, { long: 0.45, r: 0.11 }); else if (m.level > 0.5) m.box(f, u0, u1, o - 0.1, o + 0.1, y - 0.06, y + 0.06, look, { under: true }); };

const ROSE = { u: 3.43, y: 9.2, hole: 1.3 };
function westFront(m) {
  const fine = m.level > 1; stone(m, W, { u0: 0, u1: B, y0: FOOT, top: [[0, 8.93], [MID, 13.78], [B, 8.93]], holes: fine ? roseHoles(ROSE) : [] }, STONE, 11); roseWindow(m, W, { ...ROSE, seed: 3 }); washed(m, W, 2.55, 4.35, 6.9, 7.8, 5);
  m.box(W, -0.08, B + 0.08, 0, 0.08, FOOT, 4.62, STONE.look, { under: true }); if (fine) setOff(m, W, { u0: -0.08, u1: B + 0.08, low: 0.08, high: 0, y: 4.6, rise: 0.15, lip: 0.02, thick: 0.05, look: of('concrete', 0xb7b0a2), seed: 7 });
  gableEdge(m, W, { mid: MID, half: MID + 0.13, top: 13.84, foot: 8.8 }); cross(m, W, MID);
}
// The cross on a gable's point, on a stone that draws in toward it.
function cross(m, f, mid, look = of('concrete', 0x847f6c)) { if (m.level < 0.5) return; const o = -0.15; m.box(f, mid - 0.19, mid + 0.19, o - 0.16, o + 0.16, 13.8, 14.25, look, { back: true }); if (m.level > 1) m.box(f, mid - 0.14, mid + 0.14, o - 0.13, o + 0.13, 14.25, 14.55, look, { back: true }); knobCross(m, f, mid, o, 14.5, { high: 1.05, wide: 0.72, thick: 0.19, look }); }

const SOUTH = [4.12, 6.5, 8.9].map((c) => lancet(c, 0.24, 6.35, 8.4)), TRANSEPT = [1.56, 3.71].map((c) => lancet(c, 0.24, 6.35, 8.4)), NORTH = [2.12, 8.32].map((c) => lancet(c, 0.2, 6.4, 8.4)), EAST = [[1.89, 9.28], [3.39, 10.38], [4.86, 9.28]].map(([c, top]) => lancet(c, 0.29, 7.05, top)), pair = (a, b) => [a, b].map((c) => lancet(c, 0.19, 7.25, 9.45));
function nave(m) {
  const H = 8.92, { south, southWest, chancelSouth, east, chancelNorth, north, northWest, northEast, southEast } = WALL, plain = (w, how, seed, list = [], low = FOOT) => stone(m, w.f, { u0: 0, u1: w.long, y0: low, top: level(0, w.long, H), holes: lights(m, list) }, how, seed);
  plain(south, STONE, 21, SOUTH); plain(southWest, STONE, 22, TRANSEPT); plain(southEast, SHADE, 23); plain(chancelSouth, STONE, 24); plain(chancelNorth, SHADE, 25); plain(northEast, SHADE, 26); plain(northWest, SHADE, 27); plain(north, SHADE, 28, NORTH);
  SOUTH.forEach((p, i) => light(m, south.f, p, { seed: 31 + i })); TRANSEPT.forEach((p, i) => light(m, southWest.f, p, { seed: 35 + i })); NORTH.forEach((p, i) => light(m, north.f, p, { shade: true, seed: 38 + i })); for (const [f, list] of [[south.f, SOUTH], [southWest.f, TRANSEPT]]) list.forEach((p, i) => washed(m, f, p.c - 0.34, p.c + 0.34, 5.6, 6.2, 41 + i));
  stone(m, east.f, { u0: 0, u1: B, y0: FOOT, top: [[0, 8.93], [MID, 13.78], [B, 8.93]], holes: lights(m, EAST) }, { ...STONE, tones: [...STONE.tones, ...SHADE.tones] }, 29); EAST.forEach((p, i) => light(m, east.f, p, { stained: true, seed: 51 + i })); washed(m, east.f, 0.6, 2.4, 4.6, 6.4, 55);
  gableEdge(m, east.f, { mid: MID, half: MID + 0.13, top: 13.84, foot: 8.8 }); cross(m, east.f, MID);
  // its slopes, cut where they run into those of the transepts
  const half = T.w - CROSS + LIP, to = (k) => half * k, S = south.f, N = north.f, w = -CROSS, back = wallOf([0, E], [0, 0]).f, side = wallOf([B, 0], [B, E]).f, long = -E;
  slope(m, side, MID, () => 0.3, (k) => w - to(k), { seed: 61, spout: [0.06, -T.w] }); slope(m, side, MID, (k) => w + to(k), () => long - 0.3, { seed: 62, spout: [-TOWER.e, long - 0.06] });
  slope(m, back, MID, (k) => long - w + to(k), () => long - 0.3, { seed: 63, spout: [long + T.w, long - 0.06] }); slope(m, back, MID, () => 0.3, (k) => long - w - to(k), { seed: 64, spout: [0.06, long + T.e], grown: lichen({ ridge: 0.3, all: 0.12, seed: 9 }) });
  ridgeLine(m, side, 0.3, long - 0.3, -MID, RIDGE, 1.44, CLAY);
}
function transepts(m) {
  const { southGable, northGable, southWest, southEast, northWest, northEast } = WALL, L = T.w - T.e, mid = L / 2, top = [[0, 8.93], [mid, 13.78], [L, 8.93]], south = pair(3.3, 4.8), north = pair(2.95, 4.45);
  stone(m, southGable.f, { u0: 0, u1: L, y0: FOOT, top, holes: lights(m, south) }, STONE, 71); south.forEach((p, i) => light(m, southGable.f, p, { seed: 73 + i })); stone(m, northGable.f, { u0: 0, u1: L, y0: FOOT, top, holes: lights(m, north) }, SHADE, 72); north.forEach((p, i) => light(m, northGable.f, p, { shade: true, seed: 75 + i }));
  gableEdge(m, southGable.f, { mid, half: mid + 0.13, top: 13.84, foot: 8.8 }); gableEdge(m, northGable.f, { mid, half: mid + 0.13, top: 13.84, foot: 8.8, look: of('concrete', 0x8f8a78) });
  const s = T.s - B, n = -T.n, in_ = MID + LIP, a = (k) => in_ * k; // how far from the nave's ridge the valley has come down
  slope(m, southWest.f, mid, (k) => -MID + a(k), () => s - 0.3, { seed: 81, spout: [LIP, s - 0.05] }); slope(m, southEast.f, mid, () => 0.3, (k) => s + MID - a(k), { seed: 82, spout: [0.05, T.s - TOWER.s] });
  slope(m, northWest.f, mid, () => 0.3, (k) => n + MID - a(k), { seed: 83, spout: [0.05, n - LIP] }); slope(m, northEast.f, mid, (k) => -MID + a(k), () => n - 0.3, { seed: 84, spout: [LIP, n - 0.05] });
  ridgeLine(m, southWest.f, -MID, s - 0.3, -mid, RIDGE, 1.29, CLAY); ridgeLine(m, northWest.f, 0.3, n + MID, -mid, RIDGE, 1.29, CLAY);
  if (m.level > 1) { const pipe = (f, u) => bentPipe(m, f, [[u, LIP + 0.06, EAVE - 0.08], [u, 0.07, EAVE - 0.4], [u, 0.07, 4.3]], BLACK, 0.045); pipe(southWest.f, 0.2); pipe(northEast.f, 0.45); pipe(WALL.chancelNorth.f, 0.35); pipe(southEast.f, 0.3); }
}

const PORCH = { front: wallOf([P.n, P.o0], [P.n, P.o1]), east: wallOf([0, P.o0], [P.n, P.o0]), west: wallOf([P.n, P.o1], [0, P.o1]) }, DOOR = pointedArch({ c: 1.37, r: 0.5, foot: 4.3, spring: 6.15, rise: 0.92 });
function porch(m) {
  const { front, east, west } = PORCH, L = front.long, mid = L / 2, D = -P.n, H = 6.38; stone(m, front.f, { u0: 0, u1: L, y0: FOOT, top: [[0, 6.5], [mid, 8.8], [L, 6.5]], holes: holes(m, [DOOR]) }, SHADE, 91);
  for (const [w, s] of [[east, 92], [west, 93]]) stone(m, w.f, { u0: 0, u1: w.long, y0: FOOT, top: level(0, w.long, H) }, SHADE, s);
  gableEdge(m, front.f, { mid, half: mid + 0.13, top: 8.86, foot: 6.36, look: of('concrete', 0x9a8f6c), wide: 0.34, long: 0.6 }); for (const [w, l, r, s] of [[west, 0.28, D, 94], [east, 0, D - 0.28, 95]]) slope(m, w.f, mid, () => l, () => r, { top: P.ridge, eave: P.eave, seed: s }); ridgeLine(m, west.f, 0.28, D, -mid, P.ridge, 1.6, of('concrete', 0x77787a));
  if (m.level < 2) { blank(m, front.f, DOOR, of('render', 0x171614)); return; }
  archStones(m, front.f, DOOR, { deep: 0.3, ring: 0.2, tones: hexes([0x8b8474, 0x958e7c, 0x80796b]), seed: 5, sill: false, mortar: SHADE.mortar }); archedBoards(m, front.f, DOOR, -0.28, { n: 7, wood: [0x2b211c, 0x31261f, 0x261d19], straps: [4.9, 6.0], seed: 6 }); m.box(front.f, 0.7, 2.05, -0.3, 0.35, 4.0, 4.3, CUT_SHADE, { under: true });
  if (m.level > 1) bentPipe(m, WALL.north.f, [[-T.w + P.o1 + 0.14, 0.2, P.eave - 0.02], [-T.w + P.o1 + 0.14, 0.07, P.eave - 0.3], [-T.w + P.o1 + 0.14, 0.07, 4.3]], BLACK, 0.045);
}

const BROWN = of('boards', 0x7a5340);
function tower(m) {
  const fine = m.level > 1, { top } = TOWER;
  SIDES.forEach(({ f, long: L }, i) => {
    const south = i === 1, east = i === 2, how = i > 1 ? SHADE : STONE, cut = i > 1 ? CUT_SHADE : CUT, low = south || east ? FOOT : 9.2, c = south ? 2.4 : east ? 2.43 : 0, bells = c ? [c - 0.68, c + 0.68].map((v) => lancet(v, 0.27, 12.9, 14.67, 0.5)) : [], slit = lancet(2.48, 0.16, 9.65, 10.75), door = pointedArch({ c: 2.46, r: 0.42, foot: 4.4, spring: 6.08, rise: 0.78 }), list = [...bells, ...(east ? [slit, door] : [])];
    const wall = { u0: 0, u1: L, y0: low, top: level(0, L, 15.78), holes: [...holes(m, [...bells, ...(east ? [door] : [])]), ...(east ? lights(m, [slit]) : [])] }; stone(m, f, wall, east ? { ...SHADE, tones: [...SHADE.tones, ...STONE.tones] } : how, 101 + i); stone(m, moved(f, 0.05), { u0: -0.05, u1: L + 0.05, y0: 15.72, top: level(-0.05, L + 0.05, top) }, how, 105 + i);
    // the string course, gold with lichen where it is wet; the band under the parapet; the cap
    if (fine) { m.box(f, -0.07, L + 0.07, 0, 0.07, 11.7, 11.84, south || east ? GOLDEN : cut, { under: true }); m.box(f, -0.11, L + 0.11, 0, 0.11, 15.68, 15.8, cut, { under: true }); }
    for (const [k, p] of bells.entries()) { if (!fine) { blank(m, f, p, of('boards', 0x4a3830)); continue; } archStones(m, f, p, { deep: 0.26, ring: 0.14, tones: DRESSED, seed: 111 + i * 2 + k, mortar: how.mortar }); belfryLouvres(m, f, p, -0.13, { n: 9, deep: 0.16, look: BROWN, seed: 113 + k }); washed(m, f, p.c - 0.35, p.c + 0.35, 12.0, 12.7, 115 + k); }
    if (!east) return; light(m, f, slit, { seed: 121 }); if (!fine) { blank(m, f, door, of('boards', 0x2b2622)); return; } archStones(m, f, door, { deep: 0.24, ring: 0.18, tones: DRESSED, seed: 123, sill: false, mortar: how.mortar }); archedBoards(m, f, door, -0.22, { n: 5, wood: [0x332b26, 0x3a312b, 0x2c2521], straps: [4.95, 5.95], seed: 7 }); m.box(f, 1.9, 3.02, -0.25, 0.3, 4.1, 4.4, CUT, { under: true });
  });
  const f = SIDES[0].f, L = SIDES[0].long, D = SIDES[1].long, e = 0.16; m.box(f, -e, L + e, -D - e, e, top - 0.03, 16.67, of('concrete', 0xa19b8d), { under: true, back: true });
  if (fine) for (const [i, u] of [[0, 3.8], [2, 4.25]]) hopperPipe(m, SIDES[i].f, { u, y0: i ? 4.5 : 10.1, y1: 15.66, look: BLACK, wide: 0.24 });
  const h = 1.72, mid = [(TOWER.n + TOWER.s) / 2, (TOWER.w + TOWER.e) / 2], C = [[-h, h], [h, h], [h, -h], [-h, -h]].map(([a, b]) => at(mid[0] + a, mid[1] + b)), patch = (u, v) => Math.max(0, 1 - ((u - h) / (0.3 + 0.1 * v)) ** 2) * Math.min(1, Math.max(0, v - 0.7)) * (v > 3.1 ? 0.5 : 1); // gold lichen down the middle of every side
  tentRoof(m, C, [...at(...mid), 19.72], 16.68, { over: 0.06, hip: LEAD, thick: 0.045, kind: { slate: [0x6a7076, 0x757a7f, 0x62686e, 0x7d8286], growth: [0xa98336, 0xb98f3a, 0x9c7c3c], vary: 0.18 }, gold: patch, wide: 0.27, gauge: 0.2, trough: false, lip: 0.05, eave: LEAD });
  if (m.level > 0.5) { const [x, z] = at(...mid), r = 0.13, n = m.level > 2 ? 8 : 4; m.mesh.lathe({ x, z, sides: m.level > 2 ? 14 : 6, rings: [[0.1, 19.58], [0.05, 19.72], [0.05, 19.8], ...Array.from({ length: n + 1 }, (_, i) => { const a = -Math.PI / 2 + (Math.PI * i) / n; return [Math.max(0.001, r * Math.cos(a)), 19.89 + r * Math.sin(a)]; })], ...LEAD }); }
}

export function stNicholasChurch(mesh, level_, _, Maker) { const m = new Maker(mesh, level_); westFront(m); nave(m); transepts(m); porch(m); tower(m); churchyard(m, W); }
export const ST_NICHOLAS_CHURCH = { 232610260: stNicholasChurch };
