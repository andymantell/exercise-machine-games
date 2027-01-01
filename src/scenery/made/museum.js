// The Isles of Scilly Museum on Church Street, Hugh Town: a flat-roofed block of the 1960s, the museum below and two-storey flats over it (OpenStreetMap 72499117).
// Read from P1568 (the street front and the east end, 2010 or so), P80 (the back, from Buzza Hill with a long lens) and P102 (the west end, far off). The front's line and the length come from the laser survey; each camera was then solved alone: 0.6, 1.6 and 0.7 pixels.
// P1568 is a small picture, some 40 pixels to a metre at the near end and 15 at the far one: the near three bays are read, the far three are the same with what differs plainly.
// Judged: the lower row of windows behind the parked cars in four of the bays (one is seen), the door in the entrance at the west end, the ground floor at the back, the west end's lower half.
// u runs along the street front from its west end to its east; o out to the south; heights are above mean sea level.
import { ashlar } from '../kit.js';
import { Frame } from '../parts.js';
import { built, gloss, of, hexes } from '../kit/basics.js';
import { letterColumn, wallDish } from '../kit/fittings.js';
import { kerbedPavement } from '../kit/ground.js';
import { hopperPipe } from '../kit/metal.js';
import { slabBalcony } from '../kit/porches.js';
import { edgedFelt } from '../kit/roofs.js';
import { uprightBoards, wallFlank, wallRear } from '../kit/walls.js';
import { casement } from '../kit/windows.js';

const M = new Frame(464.453, -531.064, 25.832, -5.912), L = 26.6, D = -8.05, TOP = 14.62, FOOT = 4.5, BAY = 4.25, FIRST = 0.55;
const WHITE = gloss(0xeeeee9), PEBBLE = of('render', 0xb9a88c), END = of('render', 0x8d8069), DARKEND = of('render', 0x75695a), WESTEND = of('render', 0xa29d97), BEAM = of('concrete', 0x766a58), FIN = gloss(0xe6e2d6), YELLOW = of('render', 0xe9bd79), SOFFIT = of('render', 0x9a7a55), CEILING = of('render', 0xb5a68c), FELT = of('concrete', 0x8a8c8b), RIM = gloss(0x45433f, 'grey'), ALLOY = gloss(0xa9aba4, 'grey'), RAIL = gloss(0x7f878a, 'grey', 150), DRIP = of('concrete', 0x5f564a), REDBOARD = of('boards', 0x4f2721), PALEREAR = of('render', 0xd6d2c6), GREYREAR = of('render', 0x8f897d), PALEGREEN = gloss(0xb4bba4), PALEEDGE = gloss(0xc9d3da), BALCONYWHITE = gloss(0xecece8);
const STONE = { tones: hexes([0xa78353, 0x997a4c, 0xb09062, 0x8b7350, 0x9c8768, 0xab8b5a]), look: of('coursed', 0x9f8155), mortar: of('concrete', 0x7b6a50), high: [0.26, 0.42], long: [0.3, 0.6], joint: 0.012, rag: 0.008, vary: 0.2, rough: 0.005, swell: 0.012 };
const see = (m) => ({ some: m.level > 0.5, fine: m.level > 1, near: m.level > 2 });
const white = (u0, u1, y0, y1, style = { split: [] }, more) => casement(u0, u1, y0, y1, style, { paint: WHITE, ...more });

// Each bay from the west: how its top windows are divided, the first floor's window, its balcony [from, to, infill].
const BAYS = [
  { top: { split: [0.3, 0.62] }, rail: [1.65, 'bars'] },
  { top: { split: [0.34, 0.56, 0.78] }, rail: [1.65, 'sheets'] },
  { top: { split: [0.34, 0.56, 0.78] }, rail: [1.65, 'bars'] },
  { top: { split: [0.33, 0.68], vent: [0, 0.76, 0] }, rail: [1.6, 'sheets'] },
  { top: { split: [0.33, 0.68], vent: [0, 0.76, 0] }, rail: [1.85, 'boards'] },
  { top: { split: [0.2, 0.36, 0.66, 0.82], vent: [0.68, 0, 0, 0, 0.68] }, rail: [2.15, 'bars'] },
];

function bay(m, i) {
  const { some, fine, near } = see(m), { top, rail } = BAYS[i], a = FIRST + BAY * i, b = a + BAY, l = a + 0.1, r = b - 0.1, mid = a + 2.35, last = i === 5, U = (t) => a + t;
  // the top floor: a band of glass under the roof's beam and a panel of pebbledash below it
  m.wall(M, { u0: a, u1: b, o: -0.06, y0: 11.45, top: [[a, 14.3], [b, 14.3]], look: PEBBLE, holes: [white(l, r, 13.1, 14.24, top, { deep: 0.05 })] });
  // the first floor: glazed on the left, a loggia let in on the right; the end flat has glass all across
  const back = 1.3, cut = last ? [white(l, U(3.45), 10.3, 11.4, { split: [0.18, 0.52] }, { deep: 0.06 }), white(U(3.45), r, 9.42, 11.4, { split: [] }, { deep: 0.06 })] : [white(l, mid, 10.35, 11.4, { split: i === 3 ? [0.38, 0.68] : [0.3, 0.55] }, { deep: 0.06 }), ...(some ? [{ u0: mid + 0.08, u1: r, y0: 9.42, y1: 11.4, style: null, sill: false, deep: back }] : [white(mid + 0.08, r, 9.42, 11.4, { split: [0.5] }, { deep: 0.06, paint: DARKEND })])];
  if (last) cut.splice(0, 2, white(l, U(2.3), 10.3, 11.4, { split: [0.34, 0.5] }, { deep: 0.06 }), white(U(2.3), U(3.4), 9.42, 11.4, { split: [] }, { deep: 0.04, frame: 0.11 }), white(U(3.4), r, 9.42, 11.4, { split: [] }, { deep: 0.08, paint: DARKEND }));
  m.wall(M, { u0: a, u1: b, o: -0.06, y0: 9.3, top: [[a, 11.5], [b, 11.5]], look: last ? DARKEND : PEBBLE, holes: cut });
  if (!last && some) { m.window(M, -0.06 - back + 0.01, { u0: mid + 0.3, u1: r - 0.1, y0: 9.5, y1: 11.3, style: { split: [0.42] }, make: 'casement', paint: WHITE, frame: 0.07, ajar: false, seed: 40 + i }); m.window(M.across(mid + 0.095, 0, 1), 0, { u0: 0.22, u1: back - 0.02, y0: 9.55, y1: 11.2, style: { split: [0.5] }, make: 'casement', paint: DARKEND, frame: 0.05, ajar: false, seed: 50 + i }); if (fine) m.flat(M, [[mid + 0.08, -0.07, 11.39], [r, -0.07, 11.39], [r, -0.06 - back, 11.39], [mid + 0.08, -0.06 - back, 11.39]], [0, 0, -1], CEILING); }
  const solid = rail[1] === 'boards'; slabBalcony(m, M, { u0: U(rail[0]), u1: b + 0.25, o: -0.06, out: 0.56, y: 9.5, high: 0.93, deep: 0.25, infill: rail[1], steel: RAIL, ...(solid && { sheet: BALCONYWHITE, side: PEBBLE }) });
  if (some) m.box(M, a, b, -0.3, 0.02, 9.02, 9.32, i === 4 ? FIN : BEAM, { under: true }); // the edge of the floor
  // the museum: a strip of glass, a plain wall and low windows near the pavement, a little behind the stone piers
  const c = a + 0.19, d = b - 0.19, o = -0.13; if (!i) return entrance(m, c, d);
  m.wall(M, { u0: a, u1: b, o, y0: FOOT, top: [[a, 9.06], [b, 9.06]], look: YELLOW, holes: [...(some ? [white(c + 0.02, c + 0.92, 8.2, 8.97, { split: [] }, { frame: 0.09, deep: 0.03, curtains: false }), white(c + 0.95, d - 0.02, 8.2, 8.97, { split: [0.34, 0.67] }, { paint: ALLOY, frame: 0.045, deep: 0.05, curtains: false })] : [white(c + 0.02, d - 0.02, 8.2, 8.97, { split: [0.25, 0.5, 0.75] }, { deep: 0.05 })]), white(c + 0.02, d - 0.02, 5.32, 5.95, { split: [0.27, 0.52, 0.76] }, { deep: 0.06, curtains: false })] });
  if (fine) { m.box(M, c, d, o, o + 0.05, 8.1, 8.17, DRIP, { under: true }); m.flat(M, [[c, o, 9.03], [d, o, 9.03], [d, 0, 9.03], [c, 0, 9.03]], [0, 0, -1], SOFFIT); } if (near) m.box(M, c, d, o, o + 0.04, 5.25, 5.31, DRIP, { under: true });
}

function entrance(m, c, d) { // dark and deep, with a glazed door set back and a dark light over it
  const { some } = see(m), e = -1.5, dark = of('render', 0x4c443b); if (!some) { m.wall(M, { u0: FIRST, u1: FIRST + BAY, o: -0.13, y0: FOOT, top: [[FIRST, 9.06], [FIRST + BAY, 9.06]], look: dark }); return; }
  m.wall(M, { u0: FIRST, u1: FIRST + BAY, o: -0.13, y0: FOOT, top: [[FIRST, 9.06], [FIRST + BAY, 9.06]], look: dark, holes: [{ u0: c, u1: d, y0: FOOT, y1: 8.95, style: null, sill: false, deep: -e - 0.13 }] });
  m.wall(M, { u0: c, u1: d, o: e, y0: FOOT, top: [[c, 9], [d, 9]], look: dark, holes: [white(c + 0.1, d - 0.1, 7.35, 8.6, { split: [0.33, 0.66] }, { paint: RIM, curtains: false, deep: 0.05 }), { u0: c + 1.0, u1: d - 1.0, y0: 4.85, y1: 7.2, style: 'door', leaf: 'glazed', paint: RIM, frame: RIM, leaves: 2, deep: 0.08, step: false, sill: false }] });
}

function front(m) {
  const { some, fine } = see(m); for (let i = 0; i < 6; i++) bay(m, i);
  for (let i = 0; i < 7; i++) { // stone piers below, white fins above
    const u = FIRST + BAY * i, edge = i === 0 || i === 6, w = 0.19; if (edge) { const [p, q] = i ? [u - w, L] : [0, u + w]; ashlar(m, M, { u0: p, u1: q, o: 0, y0: FOOT, top: [[p, 9.06], [q, 9.06]], holes: [] }, { ...STONE, seed: 3 + i }); m.wall(M, { u0: p + (i ? 0.2 : 0), u1: q - (i ? 0 : 0.2), o: 0, y0: 9.05, top: [[p + (i ? 0.2 : 0), 14.3], [q - (i ? 0 : 0.2), 14.3]], look: DARKEND }); if (some) m.flat(M, i ? [[p, 0, FOOT], [p, -0.3, FOOT], [p, -0.3, 9.06], [p, 0, 9.06]] : [[q, 0, FOOT], [q, -0.3, FOOT], [q, -0.3, 9.06], [q, 0, 9.06]], [i ? -1 : 1, 0, 0], STONE.look); }
    else { ashlar(m, M, { u0: u - w, u1: u + w, o: 0, y0: FOOT, top: [[u - w, 9.06], [u + w, 9.06]], holes: [] }, { ...STONE, seed: 3 + i }); if (some) for (const s of [-1, 1]) m.flat(M, [[u + s * w, 0, FOOT], [u + s * w, -0.3, FOOT], [u + s * w, -0.3, 9.06], [u + s * w, 0, 9.06]], [s, 0, 0], STONE.look); }
    m.box(M, u - 0.125, u + 0.125, -0.1, 0.05, 11.45, 14.28, { ...FIN, whole: true }, { under: true }); if (!edge) m.box(M, u - 0.1, u + 0.1, -0.1, 0.03, 9.3, 11.45, { ...(i > 4 ? FIN : BEAM), whole: true });
  }
  for (const [p, q, look] of [[0, FIRST + BAY * 4, BEAM], [FIRST + BAY * 4, FIRST + BAY * 5, FIN], [FIRST + BAY * 5, L, BEAM]]) m.box(M, p, q, -0.3, 0.04, 14.24, 14.52, { ...look, whole: true }, { under: true });
  if (fine) for (let i = 0; i < 6; i++) m.box(M, FIRST + BAY * i + 0.12, FIRST + BAY * (i + 1) - 0.12, -0.08, 0.03, 13.01, 13.1, WHITE, { under: true });
}

const rough = (m, u, way, o0, o1, y0, y1, look, more) => wallFlank(m, M, u, way, { o0, o1, y0, top: y1, look, ...more });
function ends(m) {
  const { some, fine } = see(m), door = { u0: -5.3, u1: -2.35, y0: 4.95, y1: 8.7, style: null, deep: 0.12, step: false, sill: false };
  const { g, s } = rough(m, L, 1, D, -0.75, FOOT, TOP, END, { holes: [door] }); rough(m, L - 0.05, 1, -0.75, 0, 9.06, TOP, DARKEND); wallFlank(m, M, L - 0.05, 1, { o0: -0.75, o1: 0, y0: FOOT, top: 9.06, look: STONE.look, stone: some ? STONE : undefined });
  const [d0, d1] = [s * door.u0, s * door.u1].sort((a, b) => a - b), dm = (d0 + d1) / 2; for (const [p, q, k] of [[d0, dm - 0.008, 1], [dm + 0.008, d1, 2]]) uprightBoards(m, g, { u0: p, u1: q, o: -0.1, y0: door.y0, top: [[p, door.y1], [q, door.y1]], tones: [0xb4bba4, 0xb0b7a0, 0xb8bfa9], look: PALEGREEN, wide: 0.14, vary: 0.05, seed: k, joint: of('boards', 0xa0a690) }); if (fine) m.box(g, dm - 0.03, dm + 0.03, -0.1, -0.06, door.y0, door.y1, PALEGREEN);
  const at = (o) => s * o, span = (p, q) => [Math.min(at(p), at(q)), Math.max(at(p), at(q))]; const [b0, b1] = span(-0.56, -0.08), [c0, c1] = span(-0.5, -0.2);
  letterColumn(m, g, { u0: b0, u1: b1, y0: 6.98, y1: 8.98, o: 0.02, strip: [c0, c1, 7.05, 8.92], names: ['m', 'u', 's', 'e', 'u', 'm'].map((c) => `museum ${c}`), high: 0.2 });
  if (some) hopperPipe(m, g, { u: at(-0.7), y0: FOOT, y1: 14.5, look: gloss(0xc2c0b8), wide: 0.16 }); if (fine) { const [p, q] = span(-7.38, -7.33); m.box(g, p, q, 0, 0.012, 5, TOP - 0.1, DARKEND); }
  wallDish(m, g, at(-0.72), 0.03, 9.75, { ...gloss(0x8a4438), whole: true }, 0.36, at(0.5));
  // the west end, much the same and as plain
  rough(m, 0, -1, D, -0.75, FOOT, TOP, WESTEND); rough(m, 0.05, -1, -0.75, 0, 9.06, TOP, WESTEND); if (some) hopperPipe(m, M.across(0, 0, -1), { u: -0.85, y0: FOOT, y1: 14.5, look: gloss(0xd8d6cd), wide: 0.16 }); wallFlank(m, M, 0.05, -1, { o0: -0.75, o1: 0, y0: FOOT, top: 9.06, look: STONE.look, stone: some ? STONE : undefined });
}

// Behind: piers [from, to], and between them the top floor's windows [from, to, sill], with boards painted dark red between and below.
const PIERS = [[0, 1.3], [4.65, 5.2], [8.55, 9.4], [12.85, 13.6], [17, 17.9], [21.25, 22.4], [26.15, L]];
const REAR = [[[1.7, 2.8], [3.85, 4.6]], [[5.3, 6.4], [7.5, 8.5]], [[9.5, 10.6], [11.7, 12.8]], [[13.7, 14.8], [15.95, 16.95]], [[18, 19.5, 12.7], [20.1, 21.2]], [[22.9, 24.1], [24.9, 26.1]]];
const LOWER = [[[1.6, 3.2, 9.5], [3.4, 4.5, 10.2]], [[5.5, 7.2, 9.5], [7.4, 8.4, 10.2]], [[9.6, 11.4, 9.5], [11.6, 12.7, 10.2]], [[13.8, 14.8, 10.2], [15, 16.8, 9.5]], [[18.2, 19, 10.2], [19.2, 21.2, 9.5]], [[22.5, 23.9, 9.5], [24.2, 26.1, 10.1]]];
function rear(m) {
  const { some, fine } = see(m);
  REAR.forEach((list, i) => { const a = PIERS[i][1], b = PIERS[i + 1][0], red = i ? REDBOARD : GREYREAR; wallRear(m, M, { u0: a, u1: b, o: D + 0.12, y0: 11.5, top: [[a, 14.35], [b, 14.35]], look: red, holes: list.map(([p, q, y = 13.05]) => white(p, q, y, 14.22, { split: [0.5] }, { deep: 0.03 })) });
    wallRear(m, M, { u0: a, u1: b, o: D + 0.12, y0: FOOT, top: [[a, 11.5], [b, 11.5]], look: i === 4 ? PALEREAR : i === 5 ? of('render', 0x4c4239) : DARKEND, holes: LOWER[i].map(([p, q, y]) => white(p, q, y, 11.35, y < 10 ? { split: [0.5] } : { split: [0.4] }, { deep: 0.05 })) }); if (fine) m.box(M, a, b, D - 0.02, D + 0.12, 11.38, 11.52, PALEEDGE, { under: true, back: true }); });
  PIERS.forEach(([p, q], i) => { const look = i === 4 || i === 5 ? PALEREAR : i % 2 ? PALEREAR : GREYREAR; m.box(M, p, q, D, D + 0.2, FOOT, 14.35, { ...look, whole: true }, { back: true }); });
  m.box(M, 0.9, L - 0.12, D - 0.1, D + 0.3, 14.3, 14.5, WHITE, { under: true, back: true }); if (some) for (const u of [4.9, 13.1, 21.5]) { m.mesh.bar(M.at(u, D - 0.08, 9.4), M.at(u, D - 0.08, 14.95), 0.05, WHITE, 6); }
  // the museum's own rooms run further back under a flat roof, which is the flats' terrace behind a rail
  const o = -10.2, y = 9.38; wallRear(m, M, { u0: 0.3, u1: L, o, y0: FOOT, top: [[0.3, y], [15.9, y], [15.9, 9.9], [L, 9.9]], look: GREYREAR, holes: [white(18, 19.5, 8, 8.7, { split: [0.5] }), white(19.8, 21.2, 8, 8.7, { split: [0.5] })] });
  rough(m, L, 1, o, D, FOOT, [[o, 9.85], [o + 0.45, 9.85], [o + 0.451, y], [D, y]], GREYREAR); rough(m, 0.3, -1, o, D, FOOT, y, GREYREAR); m.flat(M, [[0.3, o, y], [L, o, y], [L, D + 0.2, y], [0.3, D + 0.2, y]], [0, 0, 1], FELT);
  m.flat(M, [[15.9, o + 0.18, y], [L, o + 0.18, y], [L, o + 0.18, 9.9], [15.9, o + 0.18, 9.9]], [0, 1, 0], GREYREAR); m.box(M, 15.8, L + 0.03, o - 0.04, o + 0.22, 9.88, 9.96, { ...WHITE, whole: true }, { under: true, back: true }); m.box(M, L - 0.2, L + 0.03, o + 0.2, D, y - 0.02, y + 0.06, WHITE, { back: true });
}

// The glazed room that stands out at the back of the end flat but one.
function glassroom(m) {
  const B = M.back(0, 0), a = 21.95, b = 23.0, e = D - 0.95; if (m.level > 0.5) { m.lightWall(B, -e, { u0: -b, u1: -a, y0: 10.0, y1: 11.3, at: [-22.47], rail: 10.95 }); for (const [u, w] of [[a, -1], [b, 1]]) { const g = M.across(u, 0, w), [p, q] = w < 0 ? [e, D + 0.1] : [-D - 0.1, -e]; m.lightWall(g, 0, { u0: p, u1: q, y0: 10.0, y1: 11.3, rail: 10.95 }); m.wall(g, { u0: p, u1: q, y0: 9.3, top: [[p, 9.9], [q, 9.9]], look: PALEREAR }); } }
  m.box(M, a, b, e, D + 0.1, 9.3, m.level > 0.5 ? 9.9 : 11.3, PALEREAR, { back: true }); m.box(M, a - 0.05, b + 0.05, e - 0.06, D + 0.1, 11.3, 11.42, { ...WHITE, whole: true }, { back: true, under: true });
}

// The pavement before it, rising with the street to the one before Lemon Hall's garden, dropped at the drive to the big doors.
const pavement = (m) => { const at = [[-1.5, 4.76], [4, 4.84], [12, 4.96], [20, 5.03], [26.4, 5.09], [27.2, 5.07], [29.8, 5.1], [30.55, 5.34]], out = (u) => (u > 30 ? 2.34 : 1.6), walk = at.filter((_, i) => m.level > 1 || i % 2 || i > 4); kerbedPavement(m, M, walk.map(([u, y]) => [u, -0.14, y + 0.03]), walk.map(([u, y]) => [u, out(u), y]), { look: of('concrete', 0x736d64), stone: of('concrete', 0x8c7f6c), wide: 0.15, drop: 0.09 }); };

const roof = (m) => { edgedFelt(m, M, { u0: 0, u1: L, o0: D, o1: 0, y: 14.66, look: FELT, edge: { ...RIM, whole: true }, high: 0.16, over: 0.07 }); if (m.level <= 0.5) m.box(M, 0, L, D, 0, 14.4, 14.64, RIM, { back: true }); };

export const MUSEUM = { 72499117: built(front, ends, rear, glassroom, roof, pavement) };
