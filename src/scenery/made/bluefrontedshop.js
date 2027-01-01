// The white shop on the corner at the west end of Hugh Street's low white row, Hugh Town, with a blue shop front and one dormer over the street (OpenStreetMap 992434012): a front range along the street, hipped at its west corner, a long range running back from there to the tall gabled house by Porthcressa,
// and a wing that turns east again behind, round a small yard whose ground floor is built over and flat.
// P24 and P1403 look at the front from over the harbour, P22 and P92 at the back and the yard from the air, P44 at the west side over the roofs from the Garrison wall. All solved together with the laser survey's roofs: P24 and P1403 agree about every window within 0.15 m, every corner fits within 2 pixels.
// Judged, as no photograph shows them: how the two openings left of the blue front are divided, the lettering on the thin sign over it (too small to read, so left off), the west side's ground floor, the wing's ground floor, all that stands in the yard. The wing's back wall was red in P92, pale brown boards in P22 (September 2018): the later is made.
// H: u along the front from the join with the cream-fronted house to the west corner, o out to the street. W: the west side, u from the street corner back, o out. Heights are above mean sea level.
import { Frame } from '../parts.js';
import { built, gloss, mirrored, of } from '../kit/basics.js';
import { crest, eaveBoards, slatedDormer, slatedFace } from '../kit/roofs.js';
import { laidFlank, laidWall, plainAfar as plain } from '../kit/walls.js';
import { windowPapers } from '../kit/windows.js';

const H = new Frame(232.425, -526.2, -0.99576, -0.09204), CORNER = H.at(14.7, 0, 0), W = new Frame(CORNER[0], CORNER[2], -0.1289, 0.9924), B = H.back(0, 0), FOOT = 3.5;
const LONG = 14.7, EAVE = 10.34, TOP = 12.94, RIDGE = -3.99, IN = -3.455, EAST = -6.5, BACK = -6.72, CAT = [4.3, -8.1, 9.48], END = 22.48, YARD = 6.85; // IN: the long range's ridge, in from the west side; EAST: its wall to the yard; CAT: where the front range's roof runs on lower behind
const WING = { o: [-22.72, -16.89], ridge: -19.72, u: 3.02, head: 5.79, eave: 9.95 }; // the wing behind: its walls, its ridge, its east end and where the ridge begins
const WHITE = of('render', 0xeeefee), CREAM = of('render', 0xe6dec9), GREY = of('render', 0xa29d97), UPVC = gloss(0xf1f2f2), TRIM = gloss(0xe6e7e5), BLUE = gloss(0x1b4272, 'blue'), NAVY = gloss(0x1d3350, 'blue'), DARK = gloss(0x2b2d2f, 'black'), MAROON = gloss(0x6e2733, 'red'), LEADEN = gloss(0x666b6b), SILL = of('concrete', 0xb9b8b2), PALE = gloss(0xcfdbe4), FELT = of('concrete', 0x8b9091);
const SLATES = { slate: [0x68716b, 0x717a74, 0x5f6862, 0x79827b], growth: [0x838573, 0x8f927e, 0x787b65], vary: 0.16 }, OLDRIDGE = of('concrete', 0x7f6d4c), HIP = of('concrete', 0x8c8f86);
const light = (u0, u1, y0, y1, style = { split: [] }, more) => ({ u0, u1, y0, y1, style, make: 'casement', paint: UPVC, frame: 0.065, deep: 0.09, ajar: false, sill: false, ledge: SILL, ...more }), pane = (u0, u1, y0, y1, split, paint, more) => light(u0, u1, y0, y1, { split, curtains: false }, { paint, frame: 0.07, deep: 0.1, ledge: undefined, ...more }), door = (u0, u1, y0, y1, paint) => ({ u0, u1, y0, y1, style: 'door', leaf: 'glazed', paint, frame: paint, sill: false, step: false, deep: 0.12 });

const BAND = 6.48, SHOP = [8.22, 14.18];
function front(m) {
  const [a, b] = SHOP, head = (u0, u1, y) => [[u0, y], [u1, y]];
  plain(m, H, { u0: 0, u1: LONG, y0: BAND, top: head(0, LONG, EAVE), look: WHITE, holes: [light(0.88, 2.7, 7.94, 8.82, { split: [0.3] }), light(8.44, 10.26, 8.06, 9.16, { split: [0.3] }), light(10.92, 12.0, 7.98, 9.5, { split: [0.5], rails: [0.62] })] });
  // the ground floor: two plain openings in white, then the blue front, then the white corner
  plain(m, H, { u0: 0, u1: a, y0: FOOT, top: head(0, a, BAND), look: WHITE, holes: [pane(0.3, 1.55, 4.45, 5.66, [], DARK), door(1.68, 2.55, FOOT + 0.25, 5.66, DARK), pane(2.68, 3.52, 4.45, 5.66, [], DARK), pane(4.75, 7.36, 4.35, 5.68, [0.5], DARK)] });
  plain(m, H, { u0: a, u1: b, y0: FOOT, top: head(a, b, BAND), look: BLUE, holes: [door(8.4, 9.14, FOOT + 0.25, 6.2, BLUE), pane(9.3, 10.84, 4.58, 6.3, [], BLUE), pane(10.98, 14.02, 4.58, 6.3, [], BLUE)] });
  m.wall(H, { u0: b, u1: LONG, y0: FOOT, top: head(b, LONG, BAND), look: WHITE });
  m.box(H, 0.16, 3.6, 0, 0.24, 5.7, 5.94, { ...MAROON, whole: true }, { under: true }); m.box(H, 9.5, 12.65, 0, 0.13, 6.82, 7.02, NAVY, { under: true }); if (m.level < 1) return;
  m.box(H, 9.24, b - 0.06, 0, 0.04, 4.36, 4.57, PALE, { under: true }); m.box(H, 0, a, 0, 0.035, BAND - 0.05, BAND + 0.03, WHITE, { under: true }); m.box(H, 4.66, 7.45, 0, 0.06, 4.28, 4.35, UPVC, { under: true }); m.box(H, 9.56, 12.59, 0.02, 0.1, 6.7, 6.82, PALE, { under: true });
  // what stands in the windows, low behind the glass, a white blind half up in the tall window, and the two white notices on the blue door
  windowPapers(m, H, 0.012, [[8.62, 8.94, 5.72, 5.98, 0xe9ecee], [8.6, 8.9, 5.0, 5.3, 0xdfe4e8]]);
  windowPapers(m, H, 0.012, [[9.4, 10.72, 4.68, 5.22, 0xa39b7c], [11.1, 13.9, 4.68, 5.16, 0xa89a79], [13.3, 13.9, 5.3, 6.1, 0xb08a52], [5.3, 5.62, 4.6, 5.2, 0xb6a184], [5.78, 5.98, 4.6, 5.3, 0x9c4450], [1.9, 2.3, 4.7, 5.0, 0xe3e6e6], [11.0, 11.92, 8.05, 8.86, 0xd3dde3]]);
}

const toH = (u, o) => [LONG + 0.037 * u + 0.9993 * o, -0.9993 * u + 0.037 * o]; // a place by the west side, told by the front
function walls(m) {
  const up = (o) => TOP - ((TOP - EAVE) * (o - RIDGE)) / -RIDGE, down = (o) => TOP - 0.833 * (RIDGE - o), [lo, hi] = WING.o, corner = toH(16.9, EAST)[0];
  laidFlank(m, H, 0, -1, { o0: CAT[1], o1: 0, y0: FOOT, top: [[CAT[1], down(CAT[1])], [RIDGE, TOP - 0.02], [0, up(0)]] }, { look: WHITE }); // the gable that stands over the next roof
  laidWall(m, W, { u0: 0, u1: END, y0: FOOT, top: [[0, EAVE], [END, EAVE]] }, { look: GREY, holes: [light(15.5, 17.2, 7.65, 9.15, { split: [0.5] }), light(19.1, 20.9, 7.6, 9.13, { split: [0.33, 0.67] })] });
  plain(m, B, { u0: -8.5, u1: -CAT[0], o: -BACK, y0: FOOT, top: [[-8.5, down(BACK)], [-CAT[0], down(BACK)]], look: WHITE, holes: mirrored([light(6.55, 7.0, 9.35, 9.95), door(6.15, 6.95, YARD + 0.1, 8.85, UPVC)]) });
  plain(m, B, { u0: -CAT[0], u1: 0, o: -CAT[1], y0: FOOT, top: [[-CAT[0], down(CAT[1])], [0, down(CAT[1])]], look: WHITE, holes: mirrored([light(1.1, 2.05, 8.2, 8.84, { split: [0.5] })]) }); laidFlank(m, H, CAT[0], 1, { o0: CAT[1], o1: BACK, y0: FOOT, top: [[CAT[1], down(CAT[1])], [BACK, down(BACK)]] }, { look: WHITE });
  const Y = W.back(0, 0); m.wall(Y, { u0: -17.3, u1: -6.3, o: -EAST, y0: FOOT, top: [[-17.3, 10.62], [-6.3, 10.62]], look: WHITE });
  // the wing: cream to the yard and the east, boards behind
  const n = { look: CREAM }; laidWall(m, H, { u0: WING.u, u1: corner + 0.1, o: hi, y0: FOOT, top: [[WING.u, 10.02], [corner + 0.1, 10.02]] }, { ...n, holes: [light(5.75, 8.3, 8.3, 9.35, { split: [0.33, 0.67] })] });
  laidFlank(m, H, WING.u, -1, { o0: lo, o1: hi, y0: FOOT, top: 10.02 }, { ...n, holes: [light(-20.85, -19.58, 8.02, 9.68, { split: [0.5] })] });
  laidWall(m, B, { u0: -9.7, u1: -WING.u, o: -lo, y0: FOOT, top: [[-9.7, 10.02], [-WING.u, 10.02]] }, m.level > 1 ? { boards: { level: true, look: of('boards', 0xb3a685), high: 0.16, vary: 0.13 } } : { look: of('boards', 0xb3a685) });
  // the yard's ground floor, built over and flat
  for (const [u0, u1, o0, o1] of [[WING.u, 8.75, hi, BACK], [0.1, WING.u, -13.4, CAT[1]]]) m.box(H, u0, u1, o0, o1, FOOT, YARD, { ...FELT, whole: true }, { back: true });
}

function roof(m) {
  const how = (seed, much = 0.1) => ({ slates: SLATES, grown: (u, v) => much * (0.6 + 0.8 * Math.abs(Math.sin(u * 1.1 + Math.sin(v * 1.7) * 1.4))), seed }), e = 0.12, low = EAVE - 0.09, off = (u, o, y) => [...toH(u, o), y];
  const hip = [3.87, IN, TOP], h = off(...hip), v1 = [6.6, EAST - e, 10.56], v2 = [17.12, EAST - e, 10.56], j = [19.6, IN, TOP], v3 = [21.96, EAST - e, 10.56], a = off(...v1), c = off(...v2), d = off(...j), g = off(...v3), { ridge, u: wu, head, eave } = WING, [lo, hi] = WING.o, R = [head, ridge, TOP];
  slatedFace(m, H, [[-0.04, e, low], [LONG + e, e, low], [h[0], RIDGE, TOP], [-0.04, RIDGE, TOP]], { ...how(3, 0.5), slates: { ...SLATES, growth: [0x77735f, 0x6c6853, 0x807b67] } }); slatedFace(m, W, [[-e, e, low], hip, [END, IN, TOP], [END, e, low]], how(5));
  slatedFace(m, H, [[CAT[0], RIDGE, TOP], [h[0], RIDGE, TOP], [a[0], a[1], a[2]], [CAT[0], a[1], a[2]]], how(7)); const cat = CAT[1] - e, cy = TOP - 0.833 * (RIDGE - cat); slatedFace(m, H, [[-0.04, RIDGE, TOP], [CAT[0], RIDGE, TOP], [CAT[0], cat, cy], [-0.04, cat, cy]], how(9));
  slatedFace(m, W, [hip, v1, v2, j], how(11)); slatedFace(m, W, [j, v3, [END, EAST - e, 10.56], [END, IN, TOP]], how(13));
  const n = hi + e, s = lo - e, w = wu - e; const t = (TOP - 10.56) / (TOP - eave), hipAt = (o) => [head + (w - head) * t, ridge + (o - ridge) * t, 10.56]; // each of the wing's slopes in two, where the long range's eave ends and its wall goes on below
  slatedFace(m, H, [[d[0], ridge, TOP], c, hipAt(n), R], how(15)); slatedFace(m, H, [c, [c[0], n, eave], [w, n, eave], hipAt(n)], how(16)); slatedFace(m, H, [R, hipAt(s), g, [d[0], ridge, TOP]], how(17)); slatedFace(m, H, [hipAt(s), [w, s, eave], [g[0], s, eave], g], how(18)); slatedFace(m, H, [R, [w, n, eave], [w, s, eave]], how(19));
  const edge = { look: TRIM, spout: TRIM }; eaveBoards(m, H, -0.02, LONG + e, e, low, edge); eaveBoards(m, W, -e, END, e, low, { look: LEADEN, spout: LEADEN }); eaveBoards(m, B, -a[0], -CAT[0], -a[1], a[2], edge); eaveBoards(m, B, -CAT[0], 0.02, -cat, cy, edge); eaveBoards(m, W.back(0, 0), -v2[0], -v1[0], -EAST + e, 10.56, edge);
  eaveBoards(m, H, w, c[0], n, eave, edge); eaveBoards(m, B, -9.6, -w, -s, eave, edge); eaveBoards(m, H.across(wu, 0, -1), s, n, e, eave, edge);
  const up = 0.04, at = ([u, o, y]) => [u, o, y + up];
  crest(m, H, at([-0.04, RIDGE, TOP]), at([h[0], RIDGE, TOP]), OLDRIDGE, 0.09); crest(m, W, at(hip), at([END, IN, TOP]), HIP, 0.09); crest(m, W, at([-e, e, low]), at(hip), HIP, 0.08); crest(m, H, at(R), at([d[0], ridge, TOP]), HIP, 0.09); for (const [p, q] of [[h, a], [d, c], [d, g]]) crest(m, H, at(p).with(2, p[2] + 0.02), at(q).with(2, q[2] + 0.02), LEADEN, 0.05); // lead down the valleys
  for (const o of [n, s]) crest(m, H, at([w, o, eave]), at(R), HIP, 0.08);
}

// A dormer to the street and one to the yard, both white with a gable under slates
function dormers(m) {
  const how = { clad: UPVC, board: UPVC, slates: SLATES, ridge: HIP, over: 0.12 };
  slatedDormer(m, H, { ...how, mid: 1.93, half: 0.98, face: -0.3, back: -2.75, foot: 10.38, eave: 11.5, top: 12.14, lip: 0.2, win: { half: 0.69, y0: 10.55, y1: 11.3, more: { style: { split: [0.56] }, make: 'casement', ajar: false } }, seed: 31 });
  slatedDormer(m, B, { ...how, mid: -1.97, half: 1.08, face: 6.95, back: 4.55, foot: 10.3, eave: 11.84, top: 12.44, lip: 0.14, win: { half: 0.42, y0: 10.72, y1: 11.5, more: { style: { split: [0.5] }, make: 'casement', ajar: false } }, seed: 33 });
}

export const BLUE_FRONTED_SHOP = { 992434012: built(front, walls, roof, dormers) };
