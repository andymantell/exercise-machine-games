// The transmitter on Halangy Down, St Mary's (1969), OpenStreetMap 241990427, drawn by landmarks.js, and the flat white building at its foot, 233422027. From P413, whose camera was solved with the laser survey of the building, the mast and St Martin's shore behind it (each mark within 2 pixels);
// its openings towards the south also show, small, in P409 from Telegraph Tower. The mast: 76.2 m by its planning application (P/24/032), the white aerial on top of it about 9 m by P413 and P1608.
// Judged: the building's north side and what scrub hides of the rest, the height of its windows, the door in its set-back end (a dark opening in P409); what the mast's far sides carry; how far off the dish on its post stands.
// Left out: the cables under the mast, and the fence, if there is one, which the scrub hides.
import { block } from '../kit.js';
import { Frame } from '../parts.js';
import { built, gloss, of } from '../kit/basics.js';
import { gorseBush, leafMound, twigBush } from '../kit/planting.js';
import { edgedFelt } from '../kit/roofs.js';
import { cableLadder, feedDish, latticeTower, panelAerial, towerLeg, towerWalk } from '../kit/metal.js';
import { brickFace } from '../kit/walls.js';
import { casement } from '../kit/windows.js';

// ---- The mast. Its four legs stand on a square turned 26.5 degrees from the map's, by the corners of its bracing at six heights
const AT = [1155.85, -2478.91], FOOT = 34.9, HEAD = 110.9, TIP = 120.2, TURN = 3.604, STEEL = gloss(0x75797b, 'grey', 190), WHITE = gloss(0xeef0ef);
const TOWER = { at: AT, turn: TURN, profile: [[FOOT - 0.4, 7.68], [78.5, 2.33], [93.9, 0.86], [HEAD, 0.76]] }, CORE = { at: AT, turn: TURN, profile: [[FOOT - 0.2, 1.85], [41, 1.62], [55, 1.06], [73.5, 0.74]] };
const WIDE = [38.9, 43.06, 47.55, 52.14, 56.7, 61, 65.03, 69.4, 73.8, 78.4], THIN = [82, 85.4, 88.6, 91.4, 93.9], STEM = Array.from({ length: 13 }, (_, i) => 95.2 + i * 1.3);
const S = (s, y, d = 0) => [AT[0] + 0.5994 * s - 0.8004 * d, y, AT[1] + 0.8004 * s + 0.5994 * d]; // s metres to the right of the mast as P413 sees it, d towards its camera

function mast(m) {
  const near = m.level > 2, fine = m.level > 1, some = m.level >= 1, every = (l) => (some ? l : l.filter((_, i) => i % 2 || i === l.length - 1)), bar = (a, b, r, look = STEEL, n = 5) => m.mesh.bar(a, b, r, look, n);
  latticeTower(m, TOWER, [...every(WIDE), ...every(THIN), ...(some ? STEM : STEM.filter((_, i) => i % 4 === 3))], { r: some ? 0.125 : 0.17, brace: some ? 0.055 : 0.085, look: STEEL, halves: 56.8 });
  if (some) latticeTower(m, CORE, fine ? Array.from({ length: 16 }, (_, i) => 37 + i * 2.43) : [43, 51, 59, 66, 73.4], { r: 0.085, brace: 0.032, look: STEEL });
  for (const [y, d, hole, rail] of [[78.4, 3.5, 2.5, 1.05], [46.6, 1.55, 0.5, 0.9], [94.6, 1.2, 0.5, 0.9]]) towerWalk(m, TOWER, y, d, hole, { rail, look: STEEL });
  // the white aerial on its plate, and the cage of dipoles and arms under it
  m.mesh.lathe({ x: AT[0], z: AT[1], sides: near ? 16 : 8, rings: [[0.7, HEAD - 0.16], [0.72, HEAD + 0.02], [0.02, HEAD + 0.03]], ...gloss(0x4a4d4e, 'black') }); m.mesh.lathe({ x: AT[0], z: AT[1], sides: near ? 16 : 7, rings: [[0.17, HEAD], [0.17, TIP - 0.06], [0.1, TIP], [0.01, TIP]], ...WHITE, whole: true });
  if (!some) { m.mesh.lathe({ x: AT[0], z: AT[1], sides: 8, rings: [[1.3, 105.6], [1.5, 106.4], [1.5, 109.4], [1.1, 110.4]], ...of('concrete', 0x888c8e), whole: true }); return; }
  { const ring = (r, y) => Array.from({ length: 12 }, (_, i) => [AT[0] + r * Math.cos(i * 0.5236), y, AT[1] + r * Math.sin(i * 0.5236)]); for (const y of [106.2, 107.4, 109.3]) { const q = ring(1.45, y); q.forEach((p, i) => bar(p, q[(i + 1) % 12], 0.035)); if (fine) q.forEach((p, i) => i % 3 === 0 && bar([AT[0], y, AT[1]], p, 0.03)); }
    ring(1.05, 0).forEach(([x, , z], i) => bar([x, 105.6 + (i % 2) * 0.8, z], [x, 109.2 + (i % 3) * 0.5, z], 0.045, STEEL, 4)); ring(1.62, 0).forEach(([x, , z], i) => { const y = 105.2 + (i % 3) * 0.7, c = i % 2 ? WHITE : STEEL; bar([x, y, z], [x, y + 3.3, z], 0.05, c, near ? 7 : 4); }); for (const t of [0.3, 1.87, 3.44, 5.01]) { const c = Math.cos(t), s = Math.sin(t); bar([AT[0] + 0.6 * c, 107.7, AT[1] + 0.6 * s], [AT[0] + 2.45 * c, 107.9, AT[1] + 2.45 * s], 0.03); } }
  // two gangways straight through it under dark boards, and the wide cable ladders: up the leg nearest the camera, the far one right of it and the middle column
  const G = new Frame(...AT, Math.cos(TURN + Math.PI * 1.25), Math.sin(TURN + Math.PI * 1.25)); for (const [y, a, b] of [[61.2, -3.7, 4.3], [51.2, -4.85, 4.8]]) { m.box(G, a, b, -0.55, 0.55, y - 0.3, y, { ...of('concrete', 0x3b3a38), whole: true }, { back: true, under: true }); if (fine) for (const o of [-0.52, 0.52]) { bar(G.at(a, o, y + 1), G.at(b, o, y + 1), 0.024); for (let k = 0; k <= 6; k++) bar(G.at(a + ((b - a) * k) / 6, o, y), G.at(a + ((b - a) * k) / 6, o, y + 1), 0.022); } }
  const along = [-0.8004, 0.5994]; // towards the camera: the ladders face it
  cableLadder(m, (y) => { const [x, , z] = towerLeg(TOWER, 3, y); return [x - 0.5994 * 0.3, y, z - 0.8004 * 0.3]; }, [35.5, 78.5, 93.9, 105.6], along, 0.62, { seed: 2 }); cableLadder(m, (y) => { const [x, , z] = towerLeg(TOWER, 2, y); return [x - 0.5994 * 0.3, y, z - 0.8004 * 0.3]; }, [35.5, 78.4], along, 0.5, { seed: 3 }); cableLadder(m, (y) => S(0.35, y, 0.5), [35.5, 78.4], along, 0.55, { seed: 4 });
  // whips at the corners of the walkways, one on a long arm, and poles with short cross bars down the left side
  for (const [s, a, b] of [[-3.4, 78.4, 82.8], [2.97, 78.2, 81.1], [-4.97, 66.9, 70.1], [-4.6, 61.9, 63.9], [4.9, 70.3, 74.2], [6.3, 39.6, 42.1]]) bar(S(s, a), S(s, b), 0.035, WHITE, 6);
  for (const [s, y, t, z] of [[3.1, 70.6, 4.9, 70.35], [-4.97, 67.2, -3.4, 67.0], [-5.1, 65.9, -3.7, 65.7], [-5.5, 61.4, -3.9, 61.3], [-5.7, 59.9, -4.1, 59.7], [-7.55, 37.9, -4.4, 37.95], [6.3, 40.2, 5.4, 40.2]]) bar(S(s, y), S(t, z), 0.035);
  // the white panels, looking out to both sides, and the dishes
  const out = (s) => [0.5994 * Math.sign(s) - 0.4, 0.8004 * Math.sign(s) + 0.3]; for (const [s, y, h] of [[-3.75, 71.9, 2.1], [3.85, 68.2, 2.05], [3.66, 63.25, 2.05], [-5.27, 58.6, 1.3], [4.19, 58.7, 1.2], [4.87, 57.15, 1.35], [-2.9, 71.0, 1.2]]) panelAerial(m, S(s, y), out(s), h, { iron: STEEL });
  for (const [s, y, r] of [[-2.5, 81.8, 0.42], [-3.2, 75.4, 0.5], [4.1, 65.55, 0.5], [4.45, 62.8, 0.5]]) { const n = s < 0 ? [-0.78, 0.22, 0.58] : [0.5, 0, 0.86], c = S(s, y); m.mesh.bar(c.map((v, i) => v - n[i] * 0.22), c.map((v, i) => v + n[i] * 0.1), r, s < 0 ? WHITE : gloss(0xb9b2a4, 'cream'), near ? 20 : 8); bar(c, S(s * 0.75, y), 0.045); }
  for (const [y, r, d] of [[69.4, 0.95, 0.5], [67.9, 0.6, 0.9], [63.1, 0.7, 0.6]]) { const c = S(0.1, y, d); m.mesh.bar(c, S(-0.2, y, d + 0.45), r, gloss(0x4b4a47, 'black'), near ? 18 : 8); } // dark drums in the middle column
  if (fine) for (let i = 0; i < 4; i++) { const [x, , z] = towerLeg(TOWER, i, FOOT), f = new Frame(x, z, Math.cos(TURN), Math.sin(TURN)); block(m, f, -0.65, 0.65, -0.65, 0.65, FOOT - 1.2, FOOT + 0.35, of('concrete', 0x9a968c), { back: true, c: 0.03 }); }
}
export const halangyMast = built(mast);

// ---- The building. B: u along its south side from the west, o out towards the south. Three flat roofs, each a step higher than the last
const B = new Frame(1145.2, -2462.29, 0.9643, -0.2647), LOW = 38.52, MID = 39.0, TOP = 39.25, U1 = 8.6, U2 = 15.35, U3 = 20.05, N = -5.45, F = 0.1, BASE = 34.3;
const PAINT = of('render', 0xeceeed), FASCIA = gloss(0xf1f3f2), LIP = gloss(0x2b2f31, 'black'), FELT = of('concrete', 0x777a79), UPVC = gloss(0xe9ebea), DARK = gloss(0x3b4347, 'black');
const light = (u0, u1, y0, y1, split = []) => casement(u0, u1, y0, y1, { split, curtains: false }, { paint: UPVC, deep: 0.16 });
function building(m) {
  const some = m.level > 0.5, fine = m.level > 1, box = (a, b, p, q, y, z, look) => m.box(B, a, b, p, q, y, z, look, { under: true, back: true }), south = (u0, u1, o, top, look, holes = []) => m.wall(B, { u0, u1, o, y0: BASE, top: [[u0, top], [u1, top]], look, holes: some ? holes : [] }), north = (u0, u1, o, top, holes = []) => m.wall(B.back(0, 0), { u0: -u1, u1: -u0, o: -o, y0: BASE, top: [[-u1, top], [-u0, top]], look: PAINT, holes: some ? holes.map((h) => ({ ...h, u0: -h.u1, u1: -h.u0 })) : [] });
  const side = (u, way, o0, o1, y0, top, look, holes = []) => m.wall(B.across(u, 0, way), way > 0 ? { u0: -o1, u1: -o0, y0, top: [[-o1, top], [-o0, top]], look, holes: some ? holes.map((h) => ({ ...h, u0: -h.u1, u1: -h.u0 })) : [] } : { u0: o0, u1: o1, y0, top: [[o0, top], [o1, top]], look, holes: some ? holes : [] });
  const door = (u0, u1, y1, leaf = 'boards') => ({ u0, u1, y0: y1 - 2.05, y1, style: 'door', leaf, paint: DARK, sill: false, deep: 0.12, straps: false });
  south(0, U1, F, LOW, PAINT, [light(1.5, 2.2, 36.75, 37.78), light(3.75, 4.45, 36.75, 37.72), light(6.8, 7.5, 36.75, 37.68)]); south(U1, 8.95, F, LOW, PAINT); brickFace(m, B, { u0: 8.95, u1: U2, o: F - 0.02, y0: BASE, y1: LOW, holes: some ? [light(12.9, 13.8, 36.9, 37.9)] : [], seed: 7 }); south(U2, U3, -2.2, TOP, PAINT, [door(15.65, 16.6, 38.0)]);
  side(0, -1, N, F, BASE, LOW, PAINT, [door(-4.38, -3.6, 37.45)]); side(U2, 1, -2.2, F, BASE, MID, PAINT); side(U3, 1, -5.85, -2.2, BASE, TOP, PAINT, [light(-4.5, -3.5, 36.9, 37.9, [0.5])]);
  north(0, U2, N, LOW, [light(2, 2.9, 36.9, 37.9), light(5.5, 6.4, 36.9, 37.9), light(10.5, 11.4, 36.9, 37.9)]); north(U2, U3, -5.85, TOP); side(U2, -1, -5.85, N, BASE, TOP, PAINT);
  // the deep white boards under the low roof run on along the middle part, whose own wall rises over them; a dark lip on each roof
  const lid = (u0, u1, o0, o1, y, edge) => edgedFelt(m, B, { u0, u1, o0, o1, y, look: FELT, edge: LIP, high: 0.085, over: edge, sides: [true, true, true, true] });
  m.flat(B, [[-0.16, N - 0.1, LOW - 0.02], [U1, N - 0.1, LOW - 0.02], [U1, F + 0.12, LOW - 0.02], [-0.16, F + 0.12, LOW - 0.02]], [0, 0, 1], FELT); const band = (a, b, p, q, y0 = 38.15) => box(a, b, p, q, y0, LOW - 0.08, { ...FASCIA, whole: true }), lip = (a, b, p, q) => box(a, b, p, q, LOW - 0.085, LOW, { ...LIP, whole: true });
  band(-0.16, U2 + 0.02, F, F + 0.11); band(-0.16, U2, N - 0.1, N); band(-0.16, 0, N - 0.1, F + 0.11); lip(-0.19, U1, F + 0.02, F + 0.14); lip(-0.19, U1, N - 0.13, N); lip(-0.19, -0.02, N - 0.13, F + 0.14);
  for (const [a, b, p, q, top, foot] of [[U1, U2, N, F + 0.02, MID, LOW - 0.1]]) { m.wall(B, { u0: a, u1: b, o: q, y0: foot, top: [[a, top], [b, top]], look: FASCIA }); m.wall(B.back(0, 0), { u0: -b, u1: -a, o: -p, y0: foot, top: [[-b, top], [-a, top]], look: FASCIA }); side(a, -1, p, q, foot, top, FASCIA); lid(a, b, p, q, top + 0.02, 0.05); }
  lid(U2, U3, -5.85, -2.2, TOP + 0.02, 0.06); if (!fine) return;
  // the hood over the west door, a grey box on the wall, a pipe, drips under the boards, a ledge below each window
  box(-0.85, 0, -4.45, -3.52, 37.6, 37.68, { ...DARK, whole: true }); box(-0.13, 0, -0.86, -0.64, 37.08, 37.38, gloss(0x8a9296, 'grey')); m.pipe(B, 5.85, F, BASE, 38.15, gloss(0x9aa0a2, 'grey')); box(8.6, U2, F + 0.02, F + 0.04, 38.49, 38.53, gloss(0xa9adac, 'grey'));
  for (const [a, b] of [[1.5, 2.2], [3.75, 4.45], [6.8, 7.5], [12.9, 13.8]]) box(a - 0.05, b + 0.05, F - 0.05, F + 0.05, (a > 12 ? 36.9 : 36.75) - 0.06, a > 12 ? 36.9 : 36.75, PAINT);
  for (const u of [3.1, 6.2]) { const [x, , z] = B.at(u, -2.7, 0); m.mesh.lathe({ x, z, sides: 10, rings: [[0.16, LOW - 0.02], [0.16, LOW + 0.22], [0.24, LOW + 0.24], [0.2, LOW + 0.34], [0.01, LOW + 0.37]], ...gloss(0xb4b8b8, 'grey') }); }
}
// The satellite dish on a post of its own among the scrub south of the building, looking up to the south-west.
function dish(m) { if (m.level < 1) return; const c = [1151.3, 38.3, -2459.9]; m.mesh.bar([c[0], 35.2, c[2]], [c[0], c[1] - 0.1, c[2]], 0.06, STEEL, 8); feedDish(m, c, [-0.64, 0.42, 0.64], 0.66, { iron: STEEL }); }

// The gorse between P413's camera and the building, as high as the line it draws against the sky: [x, z, ground, half width, height]; further off it is in own/bigmast.json. Bare grey twigs and last year's bracken show between.
const GORSE = [[1105.6, -2443.5, 33.03, 0.98, 1.22], [1107.0, -2442.3, 33.37, 0.9, 1.13], [1107.5, -2440.5, 33.53, 0.85, 1.06], [1106.2, -2445.5, 33.16, 0.88, 1.1], [1107.8, -2443.4, 33.44, 0.97, 1.22], [1108.7, -2441.7, 33.51, 1.08, 1.35], [1109.7, -2440.4, 33.65, 0.9, 1.12], [1107.0, -2446.1, 33.27, 0.85, 1.06], [1108.4, -2445.3, 33.44, 0.89, 1.11], [1110.0, -2444.0, 33.44, 1.27, 1.59], [1110.9, -2442.2, 33.59, 1.13, 1.41], [1108.2, -2448.2, 33.12, 1.01, 1.26], [1110.4, -2447.1, 33.32, 1.24, 1.55], [1111.0, -2445.9, 33.49, 1.15, 1.44], [1111.6, -2444.2, 33.65, 1.24, 1.55], [1112.7, -2441.9, 33.87, 1.06, 1.33], [1109.5, -2449.8, 33.12, 0.93, 1.16], [1110.6, -2448.0, 33.32, 1.13, 1.41], [1112.2, -2447.6, 33.32, 1.18, 1.48], [1113.3, -2445.5, 33.68, 1.19, 1.48], [1113.4, -2443.9, 33.91, 1.2, 1.5], [1114.7, -2442.6, 34.07, 0.97, 1.21], [1109.2, -2450.8, 33.07, 1.09, 1.36], [1111.2, -2449.7, 33.21, 1.12, 1.4], [1112.7, -2448.3, 33.27, 1.21, 1.51], [1113.9, -2447.7, 33.43, 1.38, 1.73], [1114.6, -2445.7, 33.73, 1.38, 1.72], [1116.0, -2444.2, 33.93, 1.27, 1.59], [1115.9, -2442.1, 34.08, 1.16, 1.45], [1110.3, -2452.9, 33.04, 1.11, 1.39], [1111.8, -2451.4, 33.15, 1.15, 1.44], [1113.4, -2450.3, 33.21, 1.2, 1.49], [1114.6, -2448.5, 33.4, 1.36, 1.7], [1116.0, -2447.5, 33.62, 1.39, 1.74], [1117.4, -2445.9, 33.87, 1.35, 1.69], [1117.9, -2444.3, 33.89, 1.2, 1.5], [1118.5, -2441.8, 34.27, 1.04, 1.3]];
const W = new Frame(0, 0, 1, 0);
function scrub(m) {
  GORSE.forEach(([x, z, y, r, h], i) => { const close = Math.hypot(x - 1103.4, z + 2439.6) < 9; leafMound(m, [x, z, y - 0.15], r * 1.12, h + 0.1, { looks: GREENS, many: close ? 1500 : 650, size: close ? 0.04 : 0.06, loose: 2, inside: HEART, core: 0.7, afar: [GREENS[0]], seed: i * 3 + 1 }); if (m.level > 1) gorseBush(m, W, [x, z, y - 0.05], r * 1.1, h - 0.1, { shoots: close ? 90 : 45, looks: GREENS, seed: i * 3 + 2 }); }); if (m.level < 2) return;
  for (const [i, k] of [[13, 1], [17, 2], [24, 3]]) { const [x, z, y, r, h] = GORSE[i % GORSE.length]; twigBush(m, W, x + 0.4, z + 0.5, y, { high: h * 0.85, wide: r * 2, many: 90, tones: [0x6f6557, 0x7d7263, 0x5d5448, 0x54402f], seed: k }); }
}
const GREENS = [0x3c4824, 0x49552b, 0x303b1b, 0x57612f, 0x54452a, 0x414d27].map((h) => of('render', h)), HEART = of('render', 0x2b331c);

export const HALANGY_MAST = { 233422027: built(building, dish, scrub) };
