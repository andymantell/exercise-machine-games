// The council's offices beside the Town Hall, Hugh Town: a narrow block of three storeys whose top one is a mansard of grey slates (OpenStreetMap 232919295), the low glass front between the hall and Spanish Ledge, which was
// the One Stop Shop (339433118), and a small white building with slate roof against the hall's other side, by the car park (992434203). P1598 and P401 for the fronts, P1600 for the back, P219 for the side to Silver Street,
// P1599 for the white building, which is as it was in 2018; a flat-roofed shed stood there in 2008 (P1600). Measured in the Town Hall's own frame, with its cameras.
// Judged: what stands in the corner by Spanish Ledge, behind a van in P1598 (a glass door set back), the white building's two sides no photograph shows, all rooms. Left out: the recycling bins before it, cars, a flag on a pole.
import OWN from './own.gen.js';
import { block } from '../kit.js';
import { granite, lichen } from '../recipes.js';
import { built, gloss, hexes, of, outward } from '../kit/basics.js';
import { bentPipe, drumBin, plainBollard } from '../kit/fittings.js';
import { roadStrip } from '../kit/ground.js';
import { mansard, roofCowl } from '../kit/roofs.js';
import { gabledBlock, wallFlank, wallRear } from '../kit/walls.js';
import { roundWindow } from '../kit/windows.js';
import { parkCorner } from './parkcorner.js';
import { HALL as T } from './townhall.js';

const WHITE = gloss(0xf1f2f0), BLACK = gloss(0x1f2123, 'black'), STEEL = gloss(0x9aa3a8, 'grey'), DARK = gloss(0x2f3236, 'black'), BAND = of('render', 0xa69a88), DASH = of('concrete', 0x8f887b), CREAM = of('render', 0xbdb09a), PLUM = gloss(0x3f353b, 'black'), FELT = of('concrete', 0x85898a), PIPE = gloss(0xb9bdbb), FOOT = 3.3;
const ROUGH = { tones: hexes([0x6f5c4b, 0x7d6853, 0x655546, 0x8a745d, 0x75644f]), look: of('rubble', 0x75634f), mortar: of('concrete', 0x5f5344), high: [0.15, 0.3], long: [0.2, 0.55], joint: 0.008, rag: 0.03, vary: 0.25, swell: 0, rough: 0.014, split: 0.4 };
const wide = (u0, u1, y0, y1, more) => ({ u0, u1, y0, y1, style: { split: [0.34, 0.67], vent: [0, 0.74, 0], curtains: true }, make: 'casement', paint: WHITE, frame: 0.07, deep: 0.08, ajar: false, sill: false, ...more }), one = (u0, u1, y0, y1, more) => wide(u0, u1, y0, y1, { style: { split: [], vent: [0.72] }, ...more });

const U0 = 12.12, U1 = 17.6, O0 = -25.8, O1 = -6.9, BELT = [10.05, 10.88], TOP = 13.72;
function offices(m) {
  const fine = m.level > 1, near = m.level > 2, front = [wide(12.28, 13.95, 9.05, 10.05), wide(15.05, 16.85, 9.05, 10.05)], rear = [one(13.55, 14.7, 8.8, 10.05), one(15.65, 16.7, 8.8, 10.05), one(15.0, 16.65, 5.9, 6.85), { u0: 12.55, u1: 13.4, y0: 5.3, y1: 7.15, style: 'door', leaf: 'half', paint: gloss(0x3c3f45, 'grey'), frame: WHITE, deep: 0.1, step: false, sill: false }];
  const wall = { u0: U0, u1: U1, o: O1, y0: FOOT, top: [[U0, BELT[0]], [U1, BELT[0]]], holes: front }; if (near) granite(m, T, wall, 'coursed', { ...ROUGH, seed: 5 }); else m.wall(T, { ...wall, look: ROUGH.look });
  if (fine) for (const h of front) m.box(T, h.u0 - 0.04, h.u1 + 0.04, O1 - 0.02, O1 + 0.06, h.y0 - 0.06, h.y0, WHITE, { under: true });
  wallFlank(m, T, U1, 1, { o0: O0, o1: O1, y0: FOOT, top: BELT[0], look: CREAM }); wallRear(m, T, { u0: U0, u1: U1, o: O0, y0: FOOT, top: [[U0, BELT[0]], [U1, BELT[0]]], look: DASH, holes: rear });
  if (fine) { const B = T.back(0, 0); m.box(B, -14.9, -13.8, -O0, -O0 + 0.03, 5.75, 6.78, of('boards', 0xa9a79f), { under: true }); }
  // the smooth belt under the slates, all round
  for (const [a, b, p, q] of [[U0, U1 + 0.05, O1 - 0.1, O1 + 0.05], [U0, U1 + 0.05, O0 - 0.05, O0 + 0.1], [U1 - 0.1, U1 + 0.05, O0, O1]]) m.box(T, a, b, p, q, ...BELT, BAND, { under: true, back: true });
  if (m.level > 0.5) { m.box(T, U0, U1 + 0.1, O1, O1 + 0.13, BELT[1] - 0.05, BELT[1] + 0.03, STEEL, { under: true, back: true }); m.box(T, U0, U1 + 0.1, O0 - 0.13, O0, BELT[1] - 0.05, BELT[1] + 0.03, PIPE, { under: true, back: true }); m.box(T, U1, U1 + 0.13, O0, O1, BELT[1] - 0.05, BELT[1] + 0.03, PIPE, { under: true, back: true }); }
  mansard(m, T, { u0: U0, u1: U1, o0: O0, o1: O1, y0: BELT[1], y1: TOP, lean: [0.85, 1.2, 0.32, 0.38], seed: 3, slates: { slate: [0x6c737b, 0x5f666e, 0x777e85, 0x666b72], growth: [0x8f8a5f, 0x9c8a50, 0x87835f], grown: lichen({ ridge: 0.03, all: 0.05, right: 0.12 }), wide: 0.2, gauge: 0.19, mid: [1.2, 0.95] }, flat: FELT, sash: DARK, lights: [{ side: 0, a: 12.75, b: 14.0, y0: 11.85, y1: 12.75 }, { side: 0, a: 15.0, b: 16.25, y0: 11.85, y1: 12.75 }, { side: 2, a: 13.45, b: 14.65, y0: 12.0, y1: 12.78 }, { side: 2, a: 15.35, b: 16.5, y0: 12.0, y1: 12.78 }, { side: 1, a: -22.0, b: -20.9, y0: 11.85, y1: 12.7 }] });
  if (!fine) return; const B = T.back(0, 0), { g, s } = outward(T, U1, 1); bentPipe(m, B, [[-17.5, -O0 + 0.07, 10.85], [-17.5, -O0 + 0.07, 5.0]], PIPE, 0.045); bentPipe(m, g, [[s * -22.9, 0.06, 10.85], [s * -22.9, 0.06, 8.85]], PIPE, 0.04); bentPipe(m, T, [[12.28, O1 + 0.07, 10.85], [12.28, O1 + 0.07, 8.2]], STEEL, 0.045);
  m.mesh.bar(T.at(17.45, O0 - 0.15, 9.2), T.at(17.45, O0 - 0.15, 12.9), 0.016, STEEL, 5); // an aerial's pole at the back corner
}

// The glass front: white posts under a grey steel fascia, a higher strip of glass behind it, and a glass door set back beside Spanish Ledge.
const E = 18.24, LO = -0.5; // E: where Spanish Ledge's end wall stands
function link(m) {
  const fine = m.level > 1, clear = { curtains: false }, o = LO, D = -2.3, base = (a, b, q) => { m.box(T, a, b, q - 0.25, q, FOOT, 4.5, PLUM); m.box(T, a, b, q - 0.25, q + 0.04, 4.45, 4.52, WHITE, { under: true }); };
  base(12.12, 15.65, o); m.window(T, o - 0.03, { u0: 12.14, u1: 15.65, y0: 4.5, y1: 6.75, style: { split: [0.033, 0.245, 0.465, 0.688], ...clear }, make: 'casement', paint: WHITE, frame: 0.085, ajar: false });
  if (fine) for (const u of [13.0, 13.77, 14.55, 15.6]) block(m, T, u - 0.055, u + 0.055, o - 0.05, o + 0.05, 4.5, 6.75, WHITE, { c: 0.006, back: true });
  const { g, s } = outward(T, 15.65, 1), a = Math.min(s * D, s * o), b = Math.max(s * D, s * o); m.box(g, a, b, -0.2, 0, FOOT, 4.5, PLUM); m.window(g, -0.02, { u0: a, u1: b, y0: 4.5, y1: 6.75, style: { split: [0.5], ...clear }, make: 'casement', paint: WHITE, frame: 0.085, ajar: false });
  m.window(T, D, { u0: 16.75, u1: E, y0: 3.95, y1: 6.75, style: { split: [0.45], ...clear }, make: 'casement', paint: WHITE, frame: 0.085, ajar: false }); m.window(T, D, { u0: 15.65, u1: 16.75, y0: 3.95, y1: 6.75, style: 'door', leaf: 'glazed', paint: WHITE, frame: WHITE, step: false }); m.box(T, 15.65, E, D, o + 0.1, FOOT, 3.95, of('concrete', 0x85837c));
  m.box(T, 12.1, E, -5.0, o + 0.16, 6.75, 7.08, STEEL, { under: true }); m.flat(T, [[12.1, -5, 7.085], [E, -5, 7.085], [E, o + 0.12, 7.085], [12.1, o + 0.12, 7.085]], [0, 0, 1], FELT);
  // behind, over the roof
  m.box(T, 12.12, E, -5.3, -5.05, 7.0, 7.2, WHITE); m.window(T, -5.05, { u0: 12.2, u1: E, y0: 7.12, y1: 7.96, style: { split: [0.16, 0.42, 0.7], ...clear }, make: 'casement', paint: WHITE, frame: 0.075, ajar: false }); m.box(T, 12.1, E, O1, -4.78, 7.96, 8.25, STEEL, { under: true }); m.flat(T, [[12.1, O1, 8.255], [E, O1, 8.255], [E, -4.8, 8.255], [12.1, -4.8, 8.255]], [0, 0, 1], FELT);
  m.wall(T.across(E, 0, 1), { u0: 4.8, u1: 6.9, y0: 6.9, top: [[4.8, 8], [6.9, 8]], look: BAND }); m.wall(T.back(0, 0), { u0: -E, u1: -U1, o: 6.9, y0: FOOT, top: [[-E, 8.1], [-U1, 8.1]], look: DASH });
  if (fine) for (const u of [14.0, 15.9, 17.4]) m.box(T, u - 0.006, u + 0.006, o + 0.16, o + 0.166, 6.77, 7.07, DARK); // joints of the fascia
  drumBin(m, T, 12.62, -0.12, 3.85);
}

// The small white building: slates, a gable boarded in grey with a round vent in it, two lamps and two black cowls.
const SLATE = { slate: [0x5c636a, 0x545b62, 0x666c73, 0x4f555c], growth: [0x7c7c6c], grown: lichen({ ridge: 0.04, all: 0.03 }), wide: 0.28, gauge: 0.21 };
function store(m) {
  const fine = m.level > 1, L = -3.35, LIME = of('render', 0xe3e0d4), GREY = of('boards', 0xa9aeb2);
  gabledBlock(m, T, { u0: L, u1: 0, ridge: [-15.77, 9.45], front: { o: -13.35, eave: [-13.15, 7.5] }, back: { o: -18.2, eave: [-18.4, 7.5] }, over: [0.12, 0], foot: 4.7, cover: of('slate', 0x5c636a), slates: SLATE, crest: of('concrete', 0x4f5457), spout: BLACK, seed: 17,
    walls: { front: { look: LIME, holes: [{ u0: -2.3, u1: -1.4, y0: 5.3, y1: 7.15, style: 'door', leaf: 'boards', paint: gloss(0x3d4247, 'grey'), frame: WHITE, deep: 0.08, step: false, sill: false }] }, back: { look: LIME }, left: { look: LIME, holes: [one(-16.25, -14.1, 6.3, 7.3, { style: { split: [0.5] } })] } } });
  const { g, s } = outward(T, L, -1), G = (o) => s * o, line = [[G(-18.25), 7.5], [G(-15.77), 9.37], [G(-13.3), 7.5]].sort((p, q) => p[0] - q[0]); m.flat(g, line.map(([u, y]) => [u, 0.02, y]), [0, 1, 0], GREY); // grey boards in the gable
  if (!fine) return; m.box(g, Math.min(G(-18.25), G(-13.3)), Math.max(G(-18.25), G(-13.3)), 0, 0.035, 7.44, 7.52, STEEL, { under: true }); for (let y = 7.66, i = 0; y < 9.2; y += 0.17, i++) { const w = ((9.37 - y) / 1.87) * 2.47; m.box(g, G(-15.77) - w, G(-15.77) + w, 0.02, 0.026, y, y + 0.01, of('boards', 0x858b90)); }
  roundWindow(m, g, G(-16.85), 7.2, 0.0, { r: 0.13, ring: 0.17, frame: BLACK, cement: BLACK, glass: BLACK }); bentPipe(m, g, [[G(-18.1), 0.12, 7.45], [G(-18.1), 0.06, 7.2], [G(-18.1), 0.06, 5.1]], BLACK, 0.04); bentPipe(m, g, [[G(-13.45), 0.12, 7.45], [G(-13.45), 0.06, 7.2], [G(-13.45), 0.06, 5.1]], BLACK, 0.04);
  const B = T.back(0, 0); for (const u of [1.85, 0.95]) { m.box(B, u - 0.07, u + 0.07, 18.2, 18.3, 7.0, 7.28, WHITE, { under: true }); m.box(B, u - 0.05, u + 0.05, 18.3, 18.34, 7.03, 7.25, gloss(0xd9d4c0, 'cream')); } for (const u of [-2.2, -1.5]) roofCowl(m, T, u, -17.1, 8.45, { high: 0.62 });
}
// White lines of a bay kept clear before it, and a row of black bollards (P1599).
function bay(m) { const G = OWN.gardens, uo = ([, x, z]) => { const a = x - T.x, b = z - T.z; return [a * T.t[0] + b * T.t[1], a * T.n[0] + b * T.n[1]]; }; for (const r of G['townhall bollards']) plainBollard(m, T, ...uo(r), r[3]); for (const k of [1, 2, 3, 4]) roadStrip(m, G['townhall lines'].filter((r) => r[4] === k).map(([, x, z, y]) => [x, z, y]), 0.1, of('concrete', 0xc9c9c4)); }
export const COUNCIL_OFFICES = { 232919295: built(offices), 339433118: built(parkCorner, link), 992434203: built(store, bay) };
