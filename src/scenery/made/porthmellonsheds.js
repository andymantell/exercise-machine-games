// The boat sheds at the head of Porthmellon beach, St Mary's: the Sailing Centre's (OpenStreetMap 112445611), the gig club's three gables (112445608), the long shed that is the beach cafe, "Speros" in 2015 (112445629), and the
// small boarded one beside it (112445633), as P456 and P457 have them from across the beach in August 2015. The five cameras were solved together with the sheds and the laser survey (P331 of 2012 from the right, P332 and P333 of 1999).
// Made as in 2015: the cafe's sign, its glazed gable and the deck before it with steps are of that year; in 2012 the deck was smaller and the woodwork turquoise, in 1999 there was none.
// Judged: every back wall, and the sides where one shed hides the next (P84, from the air, has only the roofs); what is inside the open doors; the windows of the cafe's far side, taken as those of the near one.
// u runs along the fronts from the left as seen from the beach, o out towards the sea; heights are above mean sea level.
import { block, chance, corrugated, glazing, gutter, pipe, ridge, timber } from '../kit.js';
import { Frame, lin } from '../parts.js';
import { granite, lichen, pantiles } from '../recipes.js';
import { built, flipped, gloss, lineAt, of, outward } from '../kit/basics.js';
import { teakChair, teakTable } from '../kit/furniture.js';
import { lettering } from '../kit/lettering.js';
import { timberSteps } from '../kit/metal.js';
import { grow } from '../kit/planting.js';
import { picturePanel } from '../kit/fittings.js';
import { raisedDeck, squareRails } from '../kit/porches.js';
import { bareMast, drawnGig } from '../kit/quayside.js';
import { bargeLine, outSlope, ridgeFinial } from '../kit/roofs.js';
import { boardAndBatten, GREY_RUBBLE, levelBoards, post, uprightBoards } from '../kit/walls.js';
import { strapLeaf } from '../kit/windows.js';

const G = new Frame(829.761, -742.87, -0.742, 0.6704), FOOT = 3.7, BEAM = 6.42; // BEAM: where doors end and the gables' boards begin
// each roof by its ridge, how far it reaches to each side and falls there, and where it runs from and to
const S = { r: 4.243, y: 7.869, l: [2.79, 1.22], rt: [2.4, 1.05], o: [-12.2, -0.09], wall: -0.15 }, A = { r: 9.312, y: 8.093, l: [2.435, 1.291], rt: [3.207, 1.689], o: [-12.5, -0.08], wall: -0.17 };
const B = { r: 13.993, y: 8.14, l: [2.233, 1.337], rt: [2.11, 1.262], o: [-13.5, -1.5], wall: -1.6 }, C = { r: 18.175, y: 8.096, l: [2.07, 1.22], rt: [2.727, 1.625], o: [-13.5, -1.5], wall: -1.6 };
const D = { r: 25.588, y: 10.284, l: [3.14, 2.363], rt: [3.473, 2.5], o: [-18.05, -1.36], wall: -1.5 }, E = { r: 32.428, y: 8.635, l: [2.43, 1.799], rt: [2.43, 1.799], o: [-13.4, -1.2], wall: -1.32 };
const WHITE = gloss(0xe4e2da), WARM = [0xa98a6b, 0x9c7f63, 0xb39574, 0x917459], KERB = of('concrete', 0x8f887b), LARCH = [0xb3a68f, 0xa79a84, 0xbdb19a, 0x9d907b], SILVERED = [0x9b9286, 0x8f867a, 0xa69d90, 0x847b70], GABLE = of('boards', 0xa89b86), BROWN = [0x6e5846, 0x62503f, 0x79624e, 0x584737], DARK = of('render', 0x171614), FRAME = gloss(0x7f949c), BLUE = gloss(0x2f6ea3), RENDER = of('render', 0xd9d3c3), BARGE = of('boards', 0x5a4535);
const under = (R, d = 0.06) => [[R.r - R.l[0], R.y - R.l[1] - d], [R.r, R.y - d], [R.r + R.rt[0], R.y - R.rt[1] - d]], cut = (line, a, b) => { const at = lineAt(line); return [[a, at(a)], ...line.filter(([u]) => u > a + 1e-3 && u < b - 1e-3), [b, at(b)]]; };
const sides = (m, R, draw, o = R.o) => { outSlope(G, R.r, -1, { o0: o[0], o1: o[1], y: R.y, half: R.l[0], drop: R.l[1] }, draw); outSlope(G, R.r, 1, { o0: o[0], o1: o[1], y: R.y, half: R.rt[0], drop: R.rt[1] }, draw); };
const BLOCKS = { ...GREY_RUBBLE, tones: [0xa8977c, 0x9b8a70, 0xb3a389, 0x8f7f68, 0xa08a6a, 0xb9ab94].map(lin), high: [0.2, 0.36], long: [0.24, 0.66], split: 0.25, look: of('rubble', 0xa39278) };
const rubble = (m, f, w, seed) => (m.level > 2 ? granite(m, f, w, 'coursed', { ...BLOCKS, seed }) : m.wall(f, { ...w, look: BLOCKS.look }));
const flat = (a, b, y) => [[a, y], [b, y]];
// the line of a gable's boards, given along the ridge's own two slopes; out: how far forward
const verge = (m, R, look, deep, out = 0.02, drop = 0) => { const P = (u) => R.y - drop - (u < R.r ? ((R.r - u) * R.l[1]) / R.l[0] : ((u - R.r) * R.rt[1]) / R.rt[0]); bargeLine(m, G, [[R.r - R.l[0], P(R.r - R.l[0])], [R.r, P(R.r)], [R.r + R.rt[0], P(R.r + R.rt[0])]], R.o[1] + out, deep, look); };

// ---- the four gables of the sailing centre and the gig club: rubble piers, level boards over them, pantiles
const CLAY = { clay: [0x613a2f, 0x58342b, 0x694135, 0x502f28], growth: [0x6d4f38, 0x5f4936, 0x7d5c3a, 0x56442f], thick: 0.05 };
function tiled(m, R, seed, parts = {}) {
  const lay = (g, a, b, top, foot, s) => pantiles(m, g, { u0: a, u1: b, top, foot, ...CLAY, grown: lichen({ ridge: 0.75, all: 0.17, seed: seed + s, long: b - a }), seed: seed + s * 3 });
  if (!parts.only || parts.only < 0) outSlope(G, R.r, -1, { o0: R.o[0], o1: R.o[1], y: R.y, half: R.l[0], drop: R.l[1] }, lay); if (!parts.only || parts.only > 0) outSlope(G, R.r, 1, { o0: R.o[0], o1: R.o[1], y: R.y, half: R.rt[0], drop: R.rt[1] }, lay);
  const { g, s } = outward(G, R.r, 1); ridge(m, g, Math.min(s * R.o[0], s * R.o[1]), Math.max(s * R.o[0], s * R.o[1]), 0, R.y + 0.1, R.l[1] / R.l[0], of('pantile', 0x8d6450));
}
function gable(m, R, u0, u1, window, seed, look = GABLE) {
  const top = cut(under(R), u0, u1), hole = { ...window, style: { split: window.split ?? [] }, make: 'casement', paint: window.paint ?? gloss(0x4d463c), frame: 0.045, deep: 0.05, ajar: false, sill: false };
  levelBoards(m, G, { u0, u1, o: R.wall + 0.03, y0: BEAM, y1: Math.max(...top.map((t) => t[1])), top, holes: [hole], look, high: 0.145, seed }); if (m.level > 1) m.box(G, u0, u1, R.wall, R.wall + 0.055, BEAM - 0.06, BEAM + 0.03, timber(G, 0x8d806c, 'u', seed), { under: true });
}
const beyond = (m, a, b, o, y0 = 4.2, y1 = BEAM) => { m.flat(G, [[a, o - 1.3, y0], [b, o - 1.3, y0], [b, o - 1.3, y1], [a, o - 1.3, y1]], [0, 1, 0], DARK); for (const [u, s] of [[a, 1], [b, -1]]) m.flat(G, [[u, o, y0], [u, o - 1.3, y0], [u, o - 1.3, y1], [u, o, y1]], [s, 0, 0], DARK); m.flat(G, [[a, o, y1], [b, o, y1], [b, o - 1.3, y1], [a, o - 1.3, y1]], [0, 0, -1], DARK); m.flat(G, [[a, o, y0], [b, o, y0], [b, o - 1.3, y0], [a, o - 1.3, y0]], [0, 0, 1], of('concrete', 0x6a655c)); }; // the dark inside an open door
const COAST = [[0x9cc3d6, 1, 1, 1], [0xf0f2ee, 0.9, 0.66, 0.84], [0x2b6f8c, 0.72, 0.6, 0.62], [0x38505a, 0.5, 0.52, 0.42], [0xe7e8e2, 0.3, 0.34, 0.14]];

function sailingCentre(m) {
  const some = m.level > 0.5, o = S.wall; tiled(m, S, 3);
  gable(m, S, 1.5, 6.6, { u0: 4.29, u1: 4.69, y0: 6.5, y1: 7.05, paint: WHITE }, 5, of('boards', 0xa8886a)); if (m.level > 1) { m.box(G, 3.72, 4.2, o + 0.04, o + 0.06, 6.46, 7.1, timber(G, 0xb9ac97, 'y', 3), { under: true }); }
  uprightBoards(m, G, { u0: 1.45, u1: 2.9, o, y0: FOOT, top: flat(1.45, 2.9, BEAM), tones: WARM, look: timber(G, 0xa3866a, 'y'), wide: 0.15, seed: 11 }); rubble(m, G, { u0: 5.7, u1: 7.35, o, y0: FOOT, top: flat(5.7, 7.35, BEAM) }, 12);
  strapLeaf(m, G, 2.9, o + 0.02, 1.2, 4.27, BEAM - 0.05, { tones: WARM, seed: 2 }); strapLeaf(m, G, 5.7, o + 0.02, 1.6, 4.27, BEAM - 0.05, { dir: -1, tones: WARM, seed: 7 }); m.wall(G, { u0: 2.9, u1: 5.7, o: o - 0.03, y0: FOOT, top: flat(2.9, 5.7, BEAM), look: KERB });
  const { g, s } = outward(G, 1.5, -1), a = Math.min(s * S.o[0], s * o), b = Math.max(s * S.o[0], s * o); rubble(m, g, { u0: a, u1: b, y0: 4.2, top: flat(a, b, 6.6) }, 15); verge(m, S, of('boards', 0xa18a70), 0.13);
  const k = G.back(0, 0), back = (R, u0, u1) => m.wall(k, { u0: -u1, u1: -u0, o: -R.o[0] - 0.12, y0: 4, top: cut(under(R), u0, u1).map(([u, y]) => [-u, y]).reverse(), look: GREY_RUBBLE.look }); back(S, 1.5, 6.6);
  if (m.level > 1) { const [x, , z] = G.at(6.9, 0.05, 0); m.mesh.bar([x, 5.9, z], [x + 0.2, 10.1, z + 0.06], 0.03, of('concrete', 0xa9a69c), 7); } // the thin pole that leans at the corner
  if (some) { // two masts among the grass of the dune, the boats under them hidden by it
    bareMast(m, [829.4, 5.5, -746.0], 4.4, { lean: [-0.03, 0], boom: [828.9, 6.25, -746.1] }); bareMast(m, [829.2, 5.5, -745.9], 2.2, { lean: [-0.25, -0.07], r: 0.026 });
  }
}

function gigClub(m) {
  const fine = m.level > 1, a = A.wall, b = B.wall;
  // the roofs: the long slope between the first two ends in a valley, but its front runs on to its own eave
  const lay = (k) => (g, p, q, top, foot) => pantiles(m, g, { u0: p, u1: q, top, foot, ...CLAY, grown: lichen({ ridge: 0.75, all: 0.17, seed: k, long: q - p }), seed: k * 3 });
  tiled(m, A, 21, { only: -1 }); const v = 2.45, drop = (v * A.rt[1]) / A.rt[0]; outSlope(G, A.r, 1, { o0: A.o[0], o1: b, y: A.y, half: v, drop }, lay(23)); outSlope(G, A.r, 1, { o0: b, o1: A.o[1], y: A.y, half: A.rt[0], drop: A.rt[1] }, lay(24));
  tiled(m, B, 31); tiled(m, C, 41);
  gable(m, A, 6.95, 12.36, { u0: 8.74, u1: 9.82, y0: 6.63, y1: 7.07, split: [0.5] }, 8); gable(m, B, 12.48, 16.08, { u0: 13.77, u1: 14.59, y0: 6.7, y1: 7.1, split: [0.5] }, 9); gable(m, C, 16.08, 20.85, { u0: 17.75, u1: 18.7, y0: 6.65, y1: 7.08, split: [0.5] }, 10);
  for (const R of [A, B, C]) { verge(m, R, WHITE, 0.17); if (fine) m.box(G, R.r - 0.05, R.r + 0.05, R.o[1] - 0.02, R.o[1] + 0.05, R.y - 0.12, R.y + 0.05, WHITE, { back: true }); }
  // the first: one leaf shut, one swung square out from the wall, with the club's pictures on its inner face
  rubble(m, G, { u0: 10.4, u1: 12.5, o: a, y0: FOOT, top: flat(10.4, 12.5, BEAM) }, 51); beyond(m, 8.85, 10.4, a); m.wall(G, { u0: 7.35, u1: 8.85, o: a - 0.03, y0: FOOT, top: flat(7.35, 8.85, BEAM), look: KERB }); m.wall(G, { u0: 8.85, u1: 10.4, o: a - 0.03, y0: FOOT, top: flat(8.85, 10.4, 4.2), look: of('concrete', 0x8f887b) });
  strapLeaf(m, G, 7.35, a + 0.02, 1.48, 4.27, BEAM - 0.04, { tones: SILVERED, seed: 4 }); const la = strapLeaf(m, G, 10.45, a + 0.03, 1.45, 4.3, BEAM - 0.04, { t: 1.55, dir: -1, tones: BROWN, seed: 14 }).inn;
  const side = outward(G, 12.5, 1), p0 = Math.min(side.s * b, side.s * a), p1 = Math.max(side.s * b, side.s * a); rubble(m, side.g, { u0: p0, u1: p1, y0: FOOT, top: flat(p0, p1, 6.36) }, 52);
  // the two behind: a pier between them, and both right-hand leaves open
  rubble(m, G, { u0: 12.5, u1: 13.0, o: b, y0: FOOT, top: flat(12.5, 13, BEAM) }, 53); rubble(m, G, { u0: 15.6, u1: 17.0, o: b, y0: FOOT, top: flat(15.6, 17, BEAM) }, 54); rubble(m, G, { u0: 19.45, u1: 20.85, o: b, y0: FOOT, top: flat(19.45, 20.85, BEAM) }, 55);
  for (const [h0, j, h1, k] of [[13.0, 14.7, 15.6, 1], [17.0, 18.3, 19.45, 2]]) { beyond(m, j, h1, b); m.wall(G, { u0: h0, u1: j, o: b - 0.03, y0: FOOT, top: flat(h0, j, BEAM), look: KERB }); m.wall(G, { u0: j, u1: h1, o: b - 0.03, y0: FOOT, top: flat(j, h1, 4.2), look: of('concrete', 0x8f887b) }); strapLeaf(m, G, h0, b + 0.02, j - h0 - 0.02, 4.27, BEAM - 0.04, { tones: SILVERED, seed: 60 + k }); }
  const lb = strapLeaf(m, G, 15.6, b + 0.03, 1.55, 4.3, BEAM - 0.04, { t: 2.1, dir: -1, tones: BROWN, seed: 17 }).inn, lc = strapLeaf(m, G, 19.45, b + 0.03, 1.65, 4.3, BEAM - 0.04, { t: 2.53, dir: -1, tones: [0x8a715b, 0x7d6650, 0x967c64, 0x715b48], seed: 18 }).inn;
  const pic = (f, u0, u1, y0, y1, layers, bits) => picturePanel(m, f, { u0, u1, y0, y1, o: 0.046, layers, bits });
  pic(la, 0.14, 1.2, 5.6, 6.3, COAST, [[0xf3efe6, 0.1, 0.5, 0.08, 0.05], [0xf3efe6, 0.24, 0.52, 0.1, 0.05], [0x6d3b32, 0.55, 0.12, 0.26, 0.16]]); pic(la, 0.5, 1.2, 4.75, 5.15, [[0x2f7f83, 1, 1, 1], [0x3f9a98, 0.5, 0.4, 0.6]]);
  pic(lb, 0.2, 1.34, 5.68, 6.3, [[0x86b04a, 1, 1, 1], [0xeef1ec, 0.62, 0.84, 1.1], [0xbcd3dd, 0.5, 0.74, 1], [0x46607a, 0.46, 0.52, 0.56], [0x55a7b0, 0.3, 0.36, 0.44], [0xdfe5e4, 0.3, 0.2, 0.02]], [[0xf2eee6, 0.45, 0.5, 0.12, 0.07], [0xf2eee6, 0.68, 0.53, 0.16, 0.06], [0x2c3438, 0.5, 0.12, 0.2, 0.09]]);
  pic(lb, 0.2, 1.34, 4.9, 5.28, [[0x4f93b4, 1, 1, 1], [0xeef1ec, 0.9, 0.96, 0.84], [0x8fb648, 0.82, 0.86, 0.72]], [[0x3b86ab, 0.78, 0, 0.22, 0.86]]);
  pic(lc, 0.2, 1.34, 5.62, 6.24, [[0x8bb7b0, 1, 1, 1], [0xdfe8e6, 0.82, 0.9, 0.96], [0x8f6a54, 0.62, 0.66, 0.74], [0x4fb0b4, 0.48, 0.5, 0.52]], [[0xf0ebe0, 0.1, 0.5, 0.14, 0.1], [0xb5523c, 0.3, 0.56, 0.16, 0.08], [0xf0ebe0, 0.52, 0.52, 0.2, 0.1], [0xb5523c, 0.76, 0.6, 0.18, 0.08], [0x8d3f34, 0.1, 0.16, 0.5, 0.12]]);
  pic(lc, 0.2, 1.34, 4.86, 5.26, [[0xbcd3dd, 1, 1, 1], [0xf0f2ee, 0.7, 0.86, 1], [0x45606f, 0.52, 0.56, 0.5], [0x5f8ba0, 0.34, 0.36, 0.3]], [[0xa9bf3c, 0.66, 0.06, 0.16, 0.6], [0xf2eee6, 0.2, 0.5, 0.3, 0.1]]); if (m.level > 2) m.box(lc, 0.5, 0.71, 0.046, 0.05, 4.5, 4.78, gloss(0xe9e6de));
  // the outer wall, towards the cafe, and the backs
  const r = outward(G, 20.85, 1), q0 = Math.min(r.s * C.o[0], r.s * b), q1 = Math.max(r.s * C.o[0], r.s * b); m.wall(r.g, { u0: q0, u1: q1, y0: 4, top: flat(q0, q1, 6.42), look: GREY_RUBBLE.look });
  const k = G.back(0, 0), back = (R, u0, u1, line) => m.wall(k, { u0: -u1, u1: -u0, o: -R.o[0] - 0.12, y0: 4, top: line.map(([u, y]) => [-u, y]).reverse(), look: GREY_RUBBLE.look }); back(A, 6.6, 12.1, [[6.6, 6.55], [6.92, 6.75], [A.r, A.y - 0.06], [12.1, 6.56]]); back(B, 12.0, 16.08, cut(under(B), 12.0, 16.08)); back(C, 16.08, 20.85, cut(under(C), 16.08, 20.85));
  if (m.level > 0.5) { // the two dinghies before its doors (their hulls are in close.js): bare masts
    bareMast(m, [827.4, 4.9, -752.0], 4.7, { stays: [[827.4, 4.75, -752.9], [826.5, 4.75, -752.0], [827.9, 4.9, -750.8]] }); bareMast(m, [823.5, 4.3, -751.2], 6.0, { stays: [[823.6, 4.7, -752.1], [822.5, 4.7, -751.2], [824.8, 4.9, -750.0]] });
  }
}

// ---- the long shed that is the cafe
const DECK = 4.48, FLOOR = 3.85; // its boards, and the sand under them
function cafe(m) {
  const fine = m.level > 1, near = m.level > 2, o = D.wall, top = under(D, 0.1), L = D.r - D.l[0] + 0.06, R = D.r + D.rt[0] - 0.06;
  // dark corrugated sheets, gone yellow with moss near the front
  const left = outward(G, D.r, -1).s, bands = m.level < 1 ? [[D.o[0], D.o[1], 0x283035]] : [[D.o[0], -5.0, 0x283035], [-5.0, -4.1, 0x2b3232], [-4.1, -3.3, 0x2f342f], [-3.3, -2.6, 0x34362c], [-2.6, -1.95, 0x3a392a], [-1.95, D.o[1], 0x423d28]];
  bands.forEach(([p, q, moss], i) => sides(m, D, (g, a, b, t, f, s) => { const hex = s === left ? moss : 0x283035;  corrugated(m, g, { u0: a, u1: b, o0: t[0], y0: t[1], o1: f[0], y1: f[1] }, of('concrete', hex), { pitch: 0.15, deep: 0.03, seed: 5 + i }); }, [p, q])); // the slope that looks north has the moss
  const r = outward(G, D.r, 1); if (fine) m.mesh.bar(G.at(D.r, D.o[0], D.y + 0.02), G.at(D.r, D.o[1], D.y + 0.02), 0.085, of('concrete', 0x2b3232), near ? 8 : 5);
  verge(m, D, BARGE, 0.22, 0.03); if (fine) verge(m, D, of('boards', 0x8a745c), 0.07, -0.03, 0.22);
  // the front: boards upright below, boards and battens in the gable, the pointed light in it
  const all = cut(top, L, R), a0 = L + 0.14, a1 = 28.7; boardAndBatten(m, G, { u0: a0, u1: a1, o: o + 0.03, y0: 7.9, top: cut(top, a0, a1), tones: [0x8a7d69, 0x7f725f, 0x93866f], look: timber(G, 0xa0927b, 'y'), wide: 0.2, batten: 0.055, pale: 1.42, seed: 3 });
  uprightBoards(m, G, { u0: L, u1: R, o, y0: FOOT, top: [[L, 7.86], [a0, 7.95], [a1, 7.92], [R, 7.7]], tones: LARCH, look: timber(G, 0xa99c86, 'y'), wide: 0.17, seed: 9 }); if (fine) m.box(G, L, R, o, o + 0.085, 7.84, 7.96, timber(G, 0xa3957d, 'u', 4), { under: true });
  const PALE = gloss(0xa4a8a4), W = o + 0.1, light = { u0: 23.87, u1: 27.68, y0: 8.27, top: [[23.87, 8.36], [25.6, 9.6], [27.68, 8.36]] }; if (m.level > 0) glazing(m, G, W, { ...light, at: fine ? [24.5, 25.05, 25.6, 26.3, 27.0] : [], rails: [9.1], look: PALE, w: 0.085, seed: 41 }); else m.flat(G, [[23.9, W, 8.3], [27.6, W, 8.3], [25.6, W, 9.5]], [0, 1, 0], of('render', 0x3d474c));
  if (near) { m.box(G, 25.35, 25.8, o + 0.08, o + 0.2, 8.01, 8.1, WHITE, { under: true }); }
  // the doors: four tall lights in blue-grey, the board with its name over them
  glazing(m, G, o + 0.06, { u0: 24.2, u1: 26.78, y0: DECK + 0.03, top: flat(24.2, 26.78, 6.92), at: [24.84, 25.49, 26.13], look: FRAME, w: 0.1, seed: 47 }); if (fine) { m.box(G, 26.8, 26.98, o, o + 0.1, DECK, 6.98, BLUE, { under: true }); m.box(G, 24.1, 26.98, o, o + 0.09, 6.92, 7.02, FRAME, { under: true }); if (near) for (const u of [25.42, 25.56]) m.mesh.bar(G.at(u, o + 0.11, 5.35), G.at(u, o + 0.11, 5.75), 0.012, of('concrete', 0xc8c9c6), 6); }
  if (m.level > 0) m.box(G, 24.18, 26.46, o + 0.02, o + 0.06, 7.07, 7.8, gloss(0x74868c), { under: true });
  if (fine) { lettering(m, G, 'speros', { mid: 25.13, o: o + 0.066, y: 7.28, high: 0.33, wide: 1.28, look: WHITE }); for (const [u, y, du, h, w] of [[25.68, 7.17, 0.13, 0.44, 0.05], [25.82, 7.14, 0.08, 0.28, 0.035], [25.93, 7.12, 0.05, 0.16, 0.025]]) m.flat(G, [[u, o + 0.066, y], [u + w, o + 0.066, y], [u + du + w * 0.6, o + 0.066, y + h], [u + du, o + 0.066, y + h]], [0, 1, 0], WHITE); } // and three strokes of the brush, like blades of grass
  const shade = [0x6f6a62, 0x655f58, 0x7a746b, 0x5d5851]; strapLeaf(m, G, 24.1, o + 0.05, 1.45, DECK + 0.06, 7.0, { t: Math.PI - 0.15, tones: LARCH, seed: 22 }); strapLeaf(m, G, 27.05, o + 0.05, 1.45, DECK + 0.06, 7.84, { t: 0.925, dir: -1, tones: shade, seed: 23 });
  if (fine) { post(m, G, L - 0.02, L + 0.16, o - 0.02, o + 0.07, FOOT, 7.9, 0xa99a80); m.box(G, 22.63, 22.9, o + 0.015, o + 0.03, DECK, 7.84, DARK); } // the corner, and a dark slot beside it
  // the long sides: a stretch of boards, then render, three pairs of small windows in each, black gutters
  for (const [u, way] of [[L, -1], [R, 1]]) {
    const { g, s } = outward(G, u, way), eave = way < 0 ? D.y - D.l[1] : D.y - D.rt[1], h = (a, b, y0, y1, more) => ({ u0: a, u1: b, y0, y1, style: { split: [0.5] }, make: 'casement', paint: gloss(0x4b4740), frame: 0.05, deep: 0.1, ajar: false, ...more }), run = (a, b) => [Math.min(s * a, s * b), Math.max(s * a, s * b)];
    const door = { u0: -14.8, u1: -13.9, y0: 5, y1: 7.1, style: 'door', leaf: 'plank', step: false, sill: false, deep: 0.1 }, holes = flipped(s, [h(-10.1, -9.1, 7.0, 7.5), h(-4.85, -3.8, 7.0, 7.5), way > 0 ? h(-15.2, -14.2, 7.0, 7.5) : door]), [a, b] = run(D.o[0] + 0.15, o - 0.65), [c, d] = run(o - 0.65, o);
    m.wall(g, { u0: a, u1: b, y0: FOOT, top: flat(a, b, eave), look: RENDER, holes }); uprightBoards(m, g, { u0: c, u1: d, y0: FOOT, top: flat(c, d, eave), tones: SILVERED, look: timber(g, 0x95897d, 'y'), wide: 0.16, seed: 30 + way });
    if (fine) { const [p, q] = run(D.o[0] + 0.05, D.o[1] - 0.1); gutter(m, g, p, q, 0.06, eave - 0.06, gloss(0x26282b, 'black')); if (near) pipe(m, g, s * (o - 0.95), 0, 4.6, eave - 0.1, gloss(0x26282b, 'black'), 0.1); m.flat(g, [[p, 0, eave + 0.02], [q, 0, eave + 0.02], [q, 0.08, eave - 0.03], [p, 0.08, eave - 0.03]], [0, 0, -1], BARGE); }
  }
  m.wall(G.back(0, 0), { u0: -R, u1: -L, o: -D.o[0] - 0.15, y0: FOOT, top: all.map(([u, y]) => [-u, y]).reverse(), look: RENDER });
}
function deck(m) {
  const fine = m.level > 1, legs = []; for (const u of [22.35, 23.9, 25.45, 27.0, 28.55]) for (const o of [0.6, 2.87]) legs.push([u, o, 3.2]); for (const u of [21.2, 22.1]) legs.push([u, -0.3, 3.5]);
  raisedDeck(m, G, [[22.2, 28.7, D.wall, 3.02], [21.1, 22.2, D.wall, -0.2]], DECK, { legs, braces: [25.45, 27.0, 28.55].map((u) => [[u, 1.6, 3.5], [u, 2.9, 4.22]]) });
  squareRails(m, G, [[21.15, -1.35], [21.15, -0.25]], DECK); squareRails(m, G, [[22.25, -0.15], [22.25, 2.97], [28.65, 2.97], [28.65, -1.3]], DECK);
  timberSteps(m, G, [21.18, 22.12], [0.9, 3.85], [-0.2, DECK], { n: fine ? 5 : 3, tread: of('boards', 0x6f5845), side: of('boards', 0x644e3c), rail: of('boards', 0x6b5442) });
  if (fine) for (const [u, o, l, n] of [[24.0, 1.95, 1.3, 1], [27.0, 1.6, 1.5, 2], [26.6, 0.2, 0.9, 3]]) { teakTable(m, G, u, o, l, 0.75, DECK); for (const [d, s] of [[-0.35, -1], [0.35, -1], [-0.3, 1], [0.4, 1]]) teakChair(m, G, u + d * l * 0.8, o + s * 0.72, DECK, (s > 0 ? Math.PI : 0) + (chance(u + d * 3 + s) - 0.5) * 0.7, 0x8f8069); }
  if (m.level > 0.5) { // the sailboard on the sand before it, her mast raked; and a second mast stuck up further down
    bareMast(m, [818.15, 3.55, -747.2], 3.5, { lean: [-0.55, 0.75], r: 0.024, boom: [816.5, 4.45, -745.4] }); bareMast(m, [810.6, 2.55, -747.1], 2.9, { lean: [0.5, -0.75], r: 0.02 });
  }
}

// ---- the small shed: boards and battens all round, grey sheets, and a gig laid up before it
function smallShed(m) {
  const fine = m.level > 1, near = m.level > 2, o = E.wall, L = 30.2, R = 34.75, top = cut(under(E, 0.07), L, R), BAT = { tones: [0x83796d, 0x786e62, 0x8c8275], wide: 0.25, batten: 0.07, pale: 1.4 };
  sides(m, E, (g, a, b, t, f) => corrugated(m, g, { u0: a, u1: b, o0: t[0], y0: t[1], o1: f[0], y1: f[1] }, of('concrete', 0x95958e), { pitch: 0.15, deep: 0.05, seed: 9, vary: 0.12 }));
  const PALE = [0xb9ac97, 0xaea18b, 0xc3b7a2, 0xa4967f]; boardAndBatten(m, G, { u0: L, u1: R, o: o + 0.03, y0: 6.74, top, tones: [0x9a8d78, 0x8f826e, 0xa39681], look: timber(G, 0xa89b85, 'y'), wide: 0.24, batten: 0.055, pale: 1.3, seed: 5 }); uprightBoards(m, G, { u0: L, u1: R, o, y0: FOOT, top: flat(L, R, 6.74), tones: PALE, look: timber(G, 0xb0a38d, 'y'), wide: 0.16, seed: 6 });
  if (fine) m.box(G, L, R, o, o + 0.075, 6.68, 6.77, timber(G, 0xa79a84, 'u', 8), { under: true }); verge(m, E, of('boards', 0xa89a84), 0.14);
  const DOOR = [0xc6bba6, 0xbcb09a, 0xcfc5b1, 0xb3a68f]; strapLeaf(m, G, 30.9, o + 0.03, 1.48, 4.2, 6.66, { tones: DOOR, seed: 31, straps: [0.2, 0.86] }); strapLeaf(m, G, 33.9, o + 0.03, 1.48, 4.2, 6.66, { dir: -1, tones: DOOR, seed: 32, straps: [0.2, 0.86], hatch: [0.45, 1.15, 5.15, 5.65] });
  for (const [u, way] of [[L, -1], [R, 1]]) { const { g, s } = outward(G, u, way), a = Math.min(s * (E.o[0] + 0.1), s * o), b = Math.max(s * (E.o[0] + 0.1), s * o); boardAndBatten(m, g, { u0: a, u1: b, y0: FOOT, top: flat(a, b, E.y - E.l[1] + 0.02), ...BAT, look: timber(g, 0x94897c, 'y'), seed: 40 + way }); if (fine) m.box(g, a, b, 0, 0.16, E.y - E.l[1] - 0.2, E.y - E.l[1] - 0.06, of('boards', 0x6f6558), { under: true }); }
  const k = { u0: -R, u1: -L, o: -E.o[0] - 0.1, y0: FOOT, top: top.map(([u, y]) => [-u, y]).reverse() }; const q = G.back(0, 0); boardAndBatten(m, q, { ...k, ...BAT, look: timber(q, 0x94897c, 'y'), seed: 47 });
  const wood = of('boards', 0xb9ac97); for (const s of [-1, 1]) if (fine) { const P = (d, q) => [E.r + s * d, q, E.y + 0.07 - (d * E.l[1]) / E.l[0]]; m.flat(G, [P(0, E.o[0]), P(0, E.o[1]), P(0.17, E.o[1]), P(0.17, E.o[0])], [s * 0.6, 0, 1], wood); } // the planks along its ridge
  if (fine) { const [x, , z] = G.at(E.r, E.o[1] - 0.05, 0); m.mesh.lathe({ x, z, sides: near ? 14 : 7, rings: [[0.03, E.y], [0.03, E.y + 0.08], [0.065, E.y + 0.12], [0.075, E.y + 0.17], [0.05, E.y + 0.23], [0.001, E.y + 0.245]], ...wood }); } // a wooden ball on a neck
  const [sx, , sz] = G.at(31.9, 9.9, 0), [bx, , bz] = G.at(32.5, 0.2, 0); drawnGig(m, [sx, sz, 3.38], [bx, bz, 4.35], { name: 'tearaway', from: 0.94 });
  if (m.level > 0.5) for (const [u, oo, y, h, k2] of [[36.9, 4.2, 4.5, 5.6, 0.1], [43.6, 4.4, 4.3, 5.4, -0.2], [46.2, 4.0, 4.4, 5.8, 0.15], [51.6, 4.6, 4.6, 5.5, 0.1], [54.4, 4.8, 4.7, 5.2, -0.1]]) { const [x, , z] = G.at(u, oo, 0), q = (a, b) => { const [p, , w] = G.at(u + a, oo + b, 0); return [p, y + 0.35, w]; }; bareMast(m, [x, y, z], h, { lean: [k2, 0.1], stays: [q(-0.7, 0.5), q(0.7, 0.5), q(0, -1.9)] }); }
}

export const PORTHMELLON_SHEDS = { 112445611: built(sailingCentre), 112445608: built(gigClub), 112445629: built(cafe, deck), 112445633: built(smallShed) };
