// The back of the boatyard at Porthloo, St Mary's: the long boarded shed (OpenStreetMap 233102506) and the half-round hut (880593806), with what is laid up before them, as P1699 has it past the black and silver sheds (porthloosheds.js). Sizes from the laser survey, 5 to 10 cm; the photo's camera solved on them.
// Seen: the east end of both, and the shed's dark north side. Judged: the roofs, which can't be seen from below (the survey shows both are wavy sheets), the other sides, and the plain door behind the boat. The blue words on the white board are too small to read, so only their lines are drawn.
// u runs along each roof from its west end, o out to the south; heights are above mean sea level.
import { Frame } from '../parts.js';
import { timber } from '../kit.js';
import { built, gloss, of, outward } from '../kit/basics.js';
import { grow, leafMound } from '../kit/planting.js';
import { archedShelter, nissenHut } from '../kit/porches.js';
import { foldedArch, laidUpBoat, stoodBoat, trailerBoat } from '../kit/quayside.js';
import { boardedBarn, levelBoards, uprightBoards } from '../kit/walls.js';
import { postAndRail } from '../kit/yardwalls.js';
import { sward } from '../thicket.js';

const D = new Frame(835.8, -1156.9, 0.9591, -0.283), N = new Frame(834.1, -1167.9, 0.9577, -0.2878), YARD = new Frame(0, 0, 1, 0); // YARD: u and o are the game's own x and z
const GREENED = [0xa5a596, 0x8b8c7d, 0xb3b3a5, 0x97988a, 0x828374, 0xabab9d], SHADED = [0x4f4c47, 0x474440, 0x58554f, 0x3f3d39], WHITE = of('boards', 0xd4d3c9), DARK = of('boards', 0x2c2a27), SHEETS = of('sheet', 0x8c8e8b), NAVY = of('render', 0x18336f), BLUE = of('render', 0x1d479f);

function shed(m) {
  const W = 9.7, L = 18.9, R = [-4.862, 9.95], k = 0.271, eave = (o) => [o, R[1] - k * Math.abs(o - R[0])], fine = m.level > 1;
  boardedBarn(m, D, { u0: 0, u1: L, ridge: R, front: { o: 0, eave: eave(0.18) }, back: { o: -W, eave: eave(-W - 0.18) }, foot: 4.1, cover: { sheet: SHEETS, lengths: [0.5], waves: { hollow: 0.45 } }, tones: GREENED, look: timber(D, 0x9a9b8d, 'y'), wide: 0.2, verge: WHITE, cap: SHEETS, fascia: DARK, over: 0.12, seed: 3,
    walls: { back: { tones: SHADED, look: timber(D, 0x4b4843, 'y') }, right: { tones: GREENED, look: timber(D.across(L, 0, 1), 0x9a9b8d, 'y') } } });
  const { g, s } = outward(D, L, 1), at = (a, b) => [Math.min(s * a, s * b), Math.max(s * a, s * b)], [a, b] = at(-4.09, -5.51), y = [8.93, 9.36];
  { const [p, q] = at(-3.75, -5.85); uprightBoards(m, g, { u0: p, u1: q, o: 0.05, y0: 4.9, top: [[p, 8.8], [q, 8.8]], tones: [0x85846f, 0x7c7b67, 0x8e8d78], look: of('boards', 0x84836e), wide: 0.3, seed: 6 }); if (fine) m.box(g, p - 0.06, q + 0.06, 0, 0.09, 8.8, 8.9, DARK, { under: true }); }
  m.box(g, a, b, 0, 0.07, y[0], y[1], gloss(0xe4e6e8), { under: true }); if (!fine) return; const ink = gloss(0x3a4fa0, 'blue');
  for (const [v, h, words] of [[9.17, 0.11, [[0.1, 0.34], [0.38, 0.72], [0.77, 1.3]]], [9.0, 0.08, [[0.2, 0.56], [0.61, 0.86], [0.92, 1.2]]]]) for (const [p, q] of words) m.box(g, a + p, a + q, 0.07, 0.074, v, v + h, ink, { under: true });
}

function hut(m) {
  const mid = -4.454, r = 4.6, spring = 4.56, L = 12.3; nissenHut(m, N, { u0: 0, u1: L, mid, r, spring, foot: 4.0, tones: [0x8a8f93, 0x83888c, 0x92979a, 0x7d8286, 0x8d8f8e], look: of('render', 0xc3c6c8), low: of('concrete', 0x8c8b86), out: 0.06, seed: 7 });
  const g = N.across(L, mid, 1), R = r - 0.22, low = 5.68, n = m.level > 2 ? 20 : 10, w = Math.sqrt(R * R - (low - spring) ** 2), top = Array.from({ length: n + 1 }, (_, i) => { const u = -w + (2 * w * i) / n; return [u, spring + Math.sqrt(R * R - u * u)]; }); // level boards inside the pale rim of the arch, dark below them
  levelBoards(m, g, { u0: -w, u1: w, o: 0.02, y0: low, y1: spring + R, top, look: of('boards', 0xb4b8bb), high: 0.17, vary: 0.1, seed: 4 }); m.box(g, -R - 0.05, R + 0.05, 0.005, 0.05, 4.3, low, of('boards', 0x36383a), { under: true });
}

// ---- what is laid up there
function laidUp(m) {
  const fine = m.level > 1, some = m.level > 0.5;
  // the white motor boat before the shed's end, a blue cloth over her and her arch let down; a white one and a small one among the bushes
  const S = [860.1, -1171.9, 5.15], B = [856.0, -1168.5, 5.45]; trailerBoat(m, S, B, { beam: 2.1, high: 1.25, keel: 0.95, hull: [0xe3e6e8, 0xe3e6e8, 0xeceeef, 0xeceeef, 0xeceeef], cover: { look: BLUE, sheet: [[0, 0.06], [0.3, 0.12], [0.5, 0.8], [0.8, 0.95], [1, 0.3]], drop: 0.15 }, wheel: [0.45, 0.33], seed: 3 }); foldedArch(m, [857.9, 7.15, -1170.9], [859.85, 8.55, -1173.2], { wide: 0.95, r: 0.1, panel: BLUE });
  if (some) stoodBoat(m, YARD, 856.2, -1166.9, 5.6, { long: 2.9, beam: 1.15, deep: 0.5, turn: 2.2, lean: 0.35, look: of('render', 0xe6e9ea) }); if (some) laidUpBoat(m, YARD, 858.3, -1174.2, 5.0, { long: 2.6, beam: 1.2, deep: 0.5, turn: 0.9, look: of('render', 0xdde3e6), seed: 4 });
  // green boats turned over beside the track, one of them with a white end
  const GREEN = of('render', 0x3c9a4c), PALE = of('render', 0xd9ddd8); for (const [x, z, y, turn, look, long] of [[861.5, -1174.6, 5.02, 0.35, GREEN, 3.6], [859.5, -1175.1, 4.98, 0.6, PALE, 2.6], [863.5, -1175.9, 4.76, 0.3, PALE, 2.4], [864.9, -1176.9, 4.72, 0.5, GREEN, 2.8]]) laidUpBoat(m, YARD, x, z, y, { long, beam: 1.35, deep: 0.5, turn, over: true, look, chocks: false, seed: x });
  // the end of a rail fence on the other side of the track
  if (some) { const WEATHERED = [0x7d7264, 0x716757, 0x887c6d]; postAndRail(m, YARD, [[866.7, -1178.4, 4.6], [869.9, -1180.3, 4.6]], { high: 1.15, rails: 3, gap: 1.8, post: 0.07, tones: WEATHERED, seed: 2 }); m.box(YARD, 866.58, 866.82, -1178.52, -1178.28, 4.3, 5.95, of('boards', 0x6f6555), { back: true }); }
  // dinghies under bright blue sheets by the path, and a hood with its dark mouth to the yard lying on the nearer
  const C = [883.2, -1178.5, 4.75], E = [877.85, -1180.75, 4.55]; trailerBoat(m, C, E, { beam: 1.8, high: 0.65, keel: 0.72, hull: [0x1d3f93, 0x1d3f93, 0x234aa6, 0x234aa6], cover: { look: NAVY, drop: 0.5 }, seed: 9 }); trailerBoat(m, [883.8, -1180.3, 4.72], [878.7, -1181.55, 4.5], { beam: 1.5, high: 0.55, keel: 0.25, hull: [0x1b3a86, 0x1b3a86, 0x2146a0, 0x2146a0], cover: { look: BLUE, drop: 0.3 }, seed: 12 });
  const H = new Frame(878.6, -1180.25, -0.085, 0.996), HOOD = [0x9c9f9a, 0x93968f], IN = of('render', 0x202023), arch = (a, b, r, high, tones) => archedShelter(m, H, a, b, 0, 6.22, { r, high, full: 0.5, tones, inside: IN, pitch: 0.2, seed: 5 }); arch(0, 1.5, 0.64, 0.38, HOOD); arch(-0.05, 0.08, 0.69, 0.42, [0xb4b6b1]); m.flat(H, [[0.45, -0.58, 6.0], [0.45, 0.58, 6.0], [0.45, 0.5, 6.52], [0.45, -0.5, 6.52]], [-1, 0, 0], IN);
  if (fine) sward(m, YARD, { ring: [[879.0, -1182.6], [884.2, -1181.6], [886.4, -1184.4], [883.4, -1186.2], [880.2, -1184.4]], floor: () => 4.72, high: [0.12, 0.38], many: 110, fine: true, seed: 8 });
  const WEEDS = [0x2f4a26, 0x3a5730, 0x28401f, 0x46633a].map((c) => of('render', c)); [[882.3, -1182.3, 0.75, 0.8], [881.0, -1182.5, 0.6, 0.6], [879.9, -1182.5, 0.5, 0.45], [883.8, -1184.2, 0.8, 0.85], [882.1, -1183.9, 0.7, 0.65], [880.7, -1183.6, 0.5, 0.45]].forEach(([x, z, r, h], i) => leafMound(m, [x, z, 4.6], r, h, { looks: WEEDS, many: 1700, size: 0.07, loose: 2, inside: of('render', 0x1d2b17), crown: 0.6, seed: i + 3 })); // rank green by the path
  grow(m, 'porthlooboatyard');
}

export const PORTHLOO_BOATYARD = { 233102506: built(shed, laidUp), 880593806: built(hut) };
