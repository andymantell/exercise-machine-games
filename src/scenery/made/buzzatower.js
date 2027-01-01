// Buzza Tower on its hill over Porthcressa, St Mary's: built as a windmill in 1821, on a Bronze Age cairn, and made a memorial of King Edward VII's visit in 1911 and 1912, with covered seats round its foot.
// Read from P1610 (close, from the south-west), P1654 (west), P1609 (east), P472 and P446 (long lenses, from north-east and west), all solved together with the laser survey. Heights are metres over mean sea level; angles are degrees, 0 east, 90 south.
// Every stone P1610 shows, from 90 round to 220, is laid where it is; the others are in the same courses, their lengths by luck. Each of the six bays is seen from somewhere but the one to the south, so the door must be there, under the white sign: its look is judged.
// Judged too: the seats in the bays seen only from far off, the deck behind the parapet, and the white box on top, which is the camera obscura of 2014. What the sign says cannot be read.
import { Maker } from '../parts.js';
import { gloss, hexes, of } from '../kit/basics.js';
import { RoundFrame, corbelRing, lichenSpots, obscuraCabin, ringSlab, roundCoping, roundFace, ringWall, slateRings, stoneFin } from '../kit/round.js';

const X = 644.723, Z = -379.578, R = 2.6, FLOOR = 31.66, at = { x: X, z: Z }, face = (a, r = R) => roundFace(X, Z, r, a), P = (r, a, y) => { const t = (a * Math.PI) / 180; return [X + r * Math.cos(t), y, Z + r * Math.sin(t)]; };
const TONES = hexes([0x908a79, 0x868172, 0x979282, 0x7e7a6c, 0x8c877c, 0x9e9889, 0x837d6b, 0x938a74]), MORTAR = of('concrete', 0xaa9f86), FAR = of('coursed', 0xa39a86), SLAB = of('concrete', 0x8d8779), MAROON = gloss(0x2a1a1b), SOFFIT = of('concrete', 0x3b322c), SEAT = gloss(0x2e2320), TUBE = gloss(0x9aa0a2), WHITE = gloss(0xeef0ec), PIPE = gloss(0x2e3030, 'black');
const FINS = [2.5, 62.5, 122.5, 182.5, 242.5, 302.5], HOLES = [{ a: 131, half: 0.215, y0: 36.95, y1: 37.57 }, { a: 220, half: 0.28, y0: 35.67, y1: 36.58 }, { a: 45, half: 0.21, y0: 34.78, y1: 35.34 }, { a: 45, half: 0.21, y0: 36.95, y1: 37.54 }, { a: 309.5, half: 0.21, y0: 36.99, y1: 37.54 }], DOOR = { a: 82, half: 0.42, y0: FLOOR, y1: 33.55 };
// The joints of P1610, in its own unrolled picture: where each stone ends, along from 219.55 degrees.
const unrolled = (list) => list.map((x) => 219.55 - x / 10.06), YS = [38.14, 37.89, 37.57, 37.25, 36.95, 36.63, 36.31, 35.98, 35.67, 35.36, 35.03, 34.75, 34.46, 34.18], BELOW = [34.18, 33.86, 33.53, 33.2, 32.88, 32.56, 32.24, 31.92, 31.6];
const SEEN = [[47, 175, 247, 372, 408, 497, 588, 657, 690, 785, 848, 993, 1050, 1165, 1240], [33, 155, 293, 452, 602, 768, 988, 1135, 1230], [18, 110, 197, 343, 520, 672, 1055, 1182, 1290], [110, 203, 272, 438, 605, 750, 945, 1085, 1200], [100, 190, 365, 512, 602, 690, 808, 970, 1180, 1280], [60, 190, 245, 497, 610, 738, 888, 1018, 1115, 1232], [140, 297, 357, 535, 667, 800, 968, 1165, 1290], [10, 228, 287, 460, 608, 728, 795, 880, 1080, 1245], [30, 190, 342, 508, 655, 800, 1020, 1145], [100, 252, 432, 582, 730, 848, 970, 1065, 1225], [55, 197, 327, 497, 540, 688, 808, 925, 1022, 1140, 1300], [125, 272, 370, 470, 598, 748, 878, 982, 1112, 1200], [187, 327, 418, 543, 668, 820, 915, 1052, 1155]];
const SPOTS = [[143, 35.47, 0.1], [204, 37.45, 0.12], [111.5, 37.8, 0.13], [163.5, 37.45, 0.07], [131.5, 37.78, 0.05], [185, 36.4, 0.06], [153, 36.42, 0.1], [160, 36.1, 0.07], [127.5, 35.55, 0.05], [168.5, 36.2, 0.08], [196.5, 37.1, 0.13], [145, 37.63, 0.06], [140, 37.8, 0.06], [151, 36.12, 0.07]];
const away = (a, b) => Math.abs(((a - b + 540) % 360) - 180), stain = (a, y) => { let moss = 0; if (away(a, 322) < 11 && y > 34) moss = 0.5 * (1 - away(a, 322) / 11); if (a > 185 && a < 215 && y > 36.6) moss = 0.22; return { moss }; };

function wall(m) {
  const near = m.level > 1, stone = { ...at, tones: TONES, mortar: MORTAR, look: FAR, pale: 0.1 };
  ringWall(m, { ...stone, r: R, holes: [...HOLES, DOOR], tint: stain, special: [{ a: 187.5, y: 34.6, color: hexes([0xa88b58])[0] }, { a: 160, y: 36.1, color: hexes([0xa4967a])[0] }], courses: [{ y: [38.14, 38.4] }, ...SEEN.map((list, i) => ({ y: [YS[i + 1], YS[i]], joints: unrolled(list) })), ...BELOW.slice(1).map((y, i) => ({ y: [y, BELOW[i]] }))], seed: 3 });
  lichenSpots(m, new RoundFrame(X, Z, R, 360), { spots: SPOTS, area: [0, 360, 34.3, 38.1] });
  // the two courses that stand out over the corbels, and the worn coping
  ringWall(m, { ...stone, r: 2.73, courses: [{ y: [38.68, 38.98], joints: unrolled([165, 297, 425, 530, 648, 755, 850, 1002, 1135]) }, { y: [38.4, 38.68], joints: unrolled([110, 248, 407, 560, 724, 888, 1046, 1205]) }], joint: 0.013, wear: 0.7, moss: 0.05, seed: 8 }); ringUnder(m, 2.58, 2.735, 38.4);
  corbelRing(m, { ...at, n: 23, from: 100, a: 2.5, b: 2.74, y: 38.27, r: 0.125, square: 0.9, look: of('concrete', 0x9a937d) });
  roundCoping(m, { ...at, line: [[2.7, 38.96], [2.81, 38.93], [2.855, 38.97], [2.84, 39.05], [2.76, 39.12], [2.6, 39.165], [2.42, 39.18], [2.34, 39.14], [2.32, 38.48]], stones: 19, pale: 0.45, moss: 0.12, color: hexes([0x929080])[0], seed: 4 }); ringTop(m, 2.33, 38.5);
  for (const h of HOLES) { // deep small openings: dark panes in a brown frame; the one to the west is boarded grey, with a sill that stands out
    const f = face(h.a), boarded = h.a === 220, own = { u0: -h.half, u1: h.half, y0: h.y0, y1: h.y1, style: 'one', make: 'casement', paint: boarded ? gloss(0x9b9d98) : gloss(0x3b2a20), frame: 0.05, ajar: false, deep: 0.3, sill: false }; if (!near) { m.window(f, 0.02, own); continue; }
    m.opening(f, -0.008, boarded ? { ...own, style: null } : own, of('concrete', 0x8b8371)); if (boarded) { m.flat(f, [[-h.half, -0.2, h.y0], [h.half, -0.2, h.y0], [h.half, -0.2, h.y1], [-h.half, -0.2, h.y1]], [0, 1, 0], gloss(0x8f918c)); m.box(f, -0.36, 0.36, -0.1, 0.07, 35.55, 35.67, SLAB, { under: true }); }
  }
  const d = face(DOOR.a), door = { u0: -DOOR.half, u1: DOOR.half, y0: DOOR.y0, y1: DOOR.y1, style: 'door', leaf: 'plank', paint: gloss(0x4a5548), frame: gloss(0x4a5548), deep: 0.28, sill: false, step: false }; if (near) m.opening(d, -0.03, door, of('concrete', 0x8b8371)); else m.window(d, 0.02, door);
  if (m.level > 0.5) m.box(face(74), -0.275, 0.275, -0.03, 0.045, 34.47, 34.85, WHITE, { under: true }); // the sign
  if (near) for (const [y0, y1, o] of [[FLOOR, 34.0, 0.06], [34.15, 37.85, 0.06]]) m.mesh.bar(P(R + o, 320, y0), P(R + o, 320, y1), 0.045, PIPE, m.level > 2 ? 10 : 5); // a pipe, down through the roof over the seats
}
const ring = (m, r0, r1, y0, y1, look, up) => { const n = m.level > 1 ? 48 : m.level > 0.5 ? 20 : 14; for (let i = 0; i < n; i++) { const a = (i * 360) / n, b = ((i + 1) * 360) / n, q = [P(r0, a, y0), P(r0, b, y0), P(r1, b, y1), P(r1, a, y1)]; m.mesh.poly(up ? q : q.reverse(), { ...look, whole: true }); } };
const ringUnder = (m, r0, r1, y) => { if (m.level > 0.5) ring(m, r0, r1, y, y, of('concrete', 0x8b8371), false); }, ringTop = (m, r, y) => ring(m, 0.02, r, y, y, of('concrete', 0x6f6e69), true);

function seats(m) {
  const near = m.level > 1, close = m.level > 2, some = m.level > 0.5;
  slateRings(m, { ...at, line: [[2.6, 34.2], [3.1, 33.9], [3.676, 33.625]], seed: 5 }); ring(m, 3.64, 2.6, 33.515, 34.06, SOFFIT, true);
  { const n = near ? 60 : some ? 20 : 14; for (let i = 0; i < n; i++) { const a = (i * 360) / n, b = ((i + 1) * 360) / n; m.mesh.poly([P(3.66, b, 33.507), P(3.66, a, 33.507), P(3.66, a, 33.62), P(3.66, b, 33.62)], { ...MAROON, whole: true }); if (near) m.mesh.poly([P(3.62, a, 33.507), P(3.66, a, 33.507), P(3.66, b, 33.507), P(3.62, b, 33.507)], MAROON); } } // the board round its edge
  if (close) { const f = new RoundFrame(X, Z, 2.62, 0), n = 60; for (let i = 0; i < n; i++) { const a = i * 6, b = a + 6; m.mesh.poly([P(2.62, a, 34.26), P(2.62, b, 34.26), P(2.72, b, 34.145), P(2.72, a, 34.145)], of('concrete', 0x77736a)); } void f; } // mortar where it meets the wall
  FINS.forEach((a, i) => { stoneFin(m, face(a), { half: 0.232, deep: 3.615 - R, foot: 31.3, top: [34.05, 33.52], joints: [33.5, 33.18, 32.83, 32.55, 32.24, 31.95, 31.7], tones: TONES, mortar: MORTAR, look: FAR, pale: 0.2, seed: 20 + i * 9 });
    const mid = a + 30, [x, , z] = P(3.58, mid, 0); m.mesh.bar([x, 31.5, z], [x, 33.52, z], 0.033, TUBE, close ? 12 : near ? 6 : 3); if (close) { m.mesh.bar([x, 33.4, z], [x, 33.52, z], 0.046, TUBE, 12); m.mesh.lathe({ x, z, sides: 12, rings: [[0.07, 31.62], [0.07, 31.635], [0.03, 31.64]], ...TUBE }); }
    if (!some) return; const e = 5.2, from = i === 1 ? DOOR.a + 11 : a + e, to = a + 60 - e; ringSlab(m, { ...at, r0: R, r1: 3.1, a0: from, a1: to, y0: 32.07, y1: 32.12, look: SEAT, under: true }); // the seat, from fin to fin, but for the way to the door
    for (const t of i === 1 ? [0.12, 0.88] : [0.08, 0.5, 0.92]) { const g = face(from + (to - from) * t); m.box(g, -0.11, 0.11, 0, 0.4, 31.6, 32.07, of('concrete', 0x857d6c)); } });
  // the floor: slabs of concrete from fin to fin, their edge a little above the grass
  for (let i = 0; i < (near ? 18 : 1); i++) ringSlab(m, { ...at, r0: 2.5, r1: 3.78, a0: near ? i * 20 + 2.5 + 0.1 : 0, a1: near ? i * 20 + 22.5 - 0.1 : 360, y0: 31.0, y1: FLOOR - (near ? 0.004 * (i % 3) : 0), look: { ...SLAB, color: SLAB.color.map((v) => v * (0.92 + 0.05 * (i % 4))) }, step: 10 });
}

export function buzzaTowerNear(mesh, level, _, Make = Maker) {
  const m = new Make(mesh, level); wall(m); seats(m);
  const c = face(0, 0), [cx, , cz] = c.at(0, 0, 0), g = roundFace(cx - 0.223, cz - 0.332, 0, 62); obscuraCabin(m, g, { wide: 1.86, y0: 38.5, y1: 39.5, peak: 39.76 });
  const [x, z] = [645.48, -377.52]; m.mesh.bar([x, 38.5, z], [x, 42.7, z], level > 1 ? 0.04 : 0.05, { ...WHITE, whole: true }, level > 2 ? 10 : 4); if (level > 1) m.mesh.lathe({ x, z, sides: 10, rings: [[0.01, 42.69], [0.055, 42.7], [0.055, 42.75], [0.01, 42.77]], ...PIPE });
}
export const BUZZA_TOWER = { 241992149: buzzaTowerNear };
