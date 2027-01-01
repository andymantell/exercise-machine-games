// The lighthouse keepers' house, St Agnes: two Victorian wings side by side with a range between them, white under slates, coped gables, and stone chimneys of eight sides.
// Read from P1193 (north and west, a long lens), P1086 (over the garden wall) and P88 (from the air), solved together with the lighthouse. Frame K and the finishes are agneslight.js's; heights over mean sea.
// Judged: the whole of the south-east wing's front, which the tower and trees hide, every wall below P1086's garden wall, the windows' bars, the low room between the wings, and how the garden room joins the house.
import { block, chance, gutter, ridge } from '../kit.js';
import { Frame, Maker } from '../parts.js';
import { granite, slated } from '../recipes.js';
import { OLD, gloss, of } from './garrisongate.js';
import { CAPSTONE, K, LIGHTSLATE, LIME, copings } from './agneslight.js';

const WHITE = gloss(0xf1f2f0), POT = of('concrete', 0x7a6650), DARK = of('concrete', 0x35332f), PALE = of('render', 0xc9d2d8), STONE = [0x7f745c, 0x8a7e66, 0x756b57, 0x867a5f];
const EAVE = 31.2, TOP = 33.2, HALF = 2.35, FALL = (TOP - EAVE) / HALF, BACK = -8.9, LOW = 24.9, WINGS = [2.41, 11.58], MID = -5.06;
// A shaft of eight flat sides: rings of [half its width, y].
export function octagon(m, f, u, o, rings, look, seed = 1) {
  if (m.level < 2) look = { ...look, whole: true }; // its sides are narrow, and must not be dropped one by one from far off
  const n = 8, k = 1 / Math.cos(Math.PI / 8), P = (r, i, y) => { const a = ((i + 0.5) / n) * 2 * Math.PI; return [u + r * k * Math.cos(a), o + r * k * Math.sin(a), y]; };
  for (let j = 1; j < rings.length; j++) for (let i = 0; i < n; i++) { const [a, y] = rings[j - 1], [b, z] = rings[j], c = ((i + 1) / n) * 2 * Math.PI, tone = m.level > 2 ? 0.92 + 0.14 * chance(seed + j * 3.1 + i * 7.3) : 1; m.flat(f, [P(a, i, y), P(a, i + 1, y), P(b, i + 1, z), P(b, i, z)], [Math.cos(c), Math.sin(c), (a - b) / (Math.abs(z - y) + 0.001)], { ...look, color: look.color.map((v) => v * tone) }); }
  const [r, y] = rings.at(-1); m.flat(f, Array.from({ length: n }, (_, i) => P(r, i, y)), [0, 0, 1], look);
}
// One of the house's chimneys: a shaft with a moulded foot and head, and a short pot.
function shaft(m, f, u, o, r, y0, y1, pot, seed) {
  const look = of('concrete', STONE[seed % 4]), h = m.level > 1; octagon(m, f, u, o, h ? [[r * 1.32, y0], [r * 1.32, y0 + 0.13], [r, y0 + 0.24], [r * 0.95, y1 - 0.42], [r * 1.14, y1 - 0.36], [r * 1.14, y1 - 0.28], [r, y1 - 0.24], [r * 1.02, y1 - 0.17], [r * 1.3, y1 - 0.07], [r * 1.3, y1]] : [[r * 1.1, y0], [r * 0.97, y1 - 0.3], [r * 1.25, y1 - 0.2], [r * 1.25, y1]], look, seed);
  if (pot && m.level > 0.5) { const [x, , z] = f.at(u, o, 0); m.mesh.lathe({ x, z, sides: m.level > 2 ? 14 : 7, rings: [[r * 0.62, y1 - 0.02], [r * 0.5, y1 + 0.12], [r * 0.46, y1 + pot - 0.08], [r * 0.58, y1 + pot - 0.05], [r * 0.58, y1 + pot]], ...POT }); }
}
const pair = (u0, u1, y0, y1) => ({ u0, u1, y0, y1, style: { split: [0.5], grid: [1, 2] }, make: 'casement', paint: WHITE, frame: 0.06, ajar: false, deep: 0.16, sill: false });
const sills = (m, f, hs) => { if (m.level > 1) for (const h of hs) m.box(f, h.u0 - 0.08, h.u1 + 0.08, -0.05, 0.06, h.y0 - 0.1, h.y0 - 0.005, LIME, { under: true }); };

function wing(m, c, seed) {
  const f = K, some = m.level > 0.5, fine = m.level > 1, near = m.level > 2, first = c < 6, a = c - HALF, b = c + HALF, front = [[a, EAVE], [c, TOP], [b, EAVE]];
  m.wall(f, { u0: a, u1: b, y0: LOW, top: front, look: LIME }); copings(m, f, { mid: c, half: HALF, eave: EAVE + 0.02, top: TOP + 0.04 });
  const B = f.back(0, BACK), up = pair(-c - 0.45, -c + 0.45, 29.5, 30.8), low = pair(-c - 0.45, -c + 0.45, 27.0, 28.2); m.wall(B, { u0: -b, u1: -a, y0: LOW, top: front.map(([u, y]) => [-u, y]).reverse(), look: LIME, holes: [up, low] }); sills(m, B, [up, low]); copings(m, B, { mid: -c, half: HALF, eave: EAVE + 0.02, top: TOP + 0.04 });
  const L = f.across(a, 0, -1), R = f.across(b, 0, 1), outer = first ? L : R, s = first ? 1 : -1; // u of L is o, of R -o
  const holes = first ? [] : [pair(2.1, 3.0, 29.8, 30.9)]; m.wall(L, { u0: BACK, u1: 0, y0: LOW, top: [[BACK, EAVE], [0, EAVE]], look: LIME }); m.wall(R, { u0: 0, u1: -BACK, y0: LOW, top: [[0, EAVE], [-BACK, EAVE]], look: LIME, holes }); sills(m, R, holes);
  for (const [g, q] of [[L, 1], [R, -1]]) { const o0 = Math.min(q * -0.3, q * (BACK + 0.3)), o1 = Math.max(q * -0.3, q * (BACK + 0.3)), over = 0.14; slated(m, g, { left: () => o0, right: () => o1, top: [-HALF, TOP], foot: [over, EAVE - over * FALL], ...LIGHTSLATE, wide: 0.29, gauge: 0.19, seed: seed + q });
    if (some) { m.flat(g, [[o0, over, EAVE - over * FALL - 0.04], [o1, over, EAVE - over * FALL - 0.04], [o1, 0, EAVE - 0.05], [o0, 0, EAVE - 0.05]], [0, 0, -1], LIME); if (near && g === outer) gutter(m, g, o0, o1, over - 0.02, EAVE - over * FALL + 0.02, WHITE); } }
  if (fine) ridge(m, f.across(c, 0, 1), 0.3, -BACK - 0.3, 0, TOP + 0.075, FALL, CAPSTONE, { r: 0.1, long: 0.42 });
  // the stack on the front gable: the white gable broadens into its square foot
  const y = TOP - 0.25; m.box(f, c - 0.62, c + 0.62, -0.7, 0.03, y - 0.42, y - 0.02, LIME, { back: true }); m.box(f, c - 0.56, c + 0.56, -0.72, 0.06, y - 0.04, y + 0.22, CAPSTONE, { back: true, under: true }); shaft(m, f, c, -0.33, 0.33, y + 0.2, first ? 35.12 : 35.2, 0.16, seed);
  // the three on the outer wall, on a breast of bare brown stone that stands up out of the eaves
  const d0 = -7.65, d1 = -5.6, h = 32.8, brown = { ...OLD, tones: [0x7d725d, 0x877b65, 0x716752, 0x8c8069].map((k) => of('concrete', k).color), look: of('coursed', 0x7d725d), mortar: of('concrete', 0x8a7f6a), high: [0.2, 0.3], long: [0.3, 0.55], seed }, u0 = Math.min(s * d0, s * d1), u1 = Math.max(s * d0, s * d1);
  const rect = (g, p, q, o) => granite(m, g, { u0: p, u1: q, o, y0: EAVE - 0.25, top: [[p, h], [q, h]] }, 'coursed', brown); rect(outer, u0, u1, 0.03); rect(outer.back(0, -1.0), -u1, -u0, 0); { const e = f.back(0, d0), g = f; const [p, q] = first ? [a - 0.03, a + 1.0] : [b - 1.0, b + 0.03]; rect(e, -q, -p, 0); granite(m, g, { u0: p, u1: q, o: d1, y0: EAVE - 0.25, top: [[p, h], [q, h]] }, 'coursed', brown); }
  m.box(outer, u0 - 0.05, u1 + 0.05, -1.05, 0.08, h - 0.02, h + 0.12, CAPSTONE, { under: true, back: true }); for (let i = 0; i < 3; i++) shaft(m, outer, (u0 + u1) / 2 + (i - 1) * 0.68, -0.48, 0.23, h + 0.1, first ? 34.8 : 34.95, first ? 0.24 : 0.58, i + seed);
}
function between(m) {
  const f = K, near = m.level > 2, some = m.level > 0.5, half = 2.3, [a, b] = WINGS, fore = MID + half, aft = MID - half, e = EAVE, run = Math.hypot(half + 0.12, TOP - e + 0.12 * FALL), u0 = a + HALF, u1 = b - HALF, over = 0.12, slip = (v) => ((v / run) * (TOP - e + over * FALL)) / FALL;
  m.wall(f, { u0, u1, o: fore, y0: LOW, top: [[u0, e], [u1, e]], look: LIME }); m.wall(f.back(0, 0), { u0: -u1, u1: -u0, o: -aft, y0: LOW, top: [[-u1, e], [-u0, e]], look: LIME });
  for (const s of [1, -1]) slated(m, f, { left: (v) => a + slip(v), right: (v) => b - slip(v), top: [MID, TOP], foot: [MID + s * (half + over), e - over * FALL], ...LIGHTSLATE, wide: 0.29, gauge: 0.19, seed: 40 + s });
  if (m.level > 1) ridge(m, f, a, b, MID, TOP + 0.075, FALL, CAPSTONE, { r: 0.1, long: 0.42 });
  for (const [i, u] of [5.3, 5.98, 6.66].entries()) { const look = of('concrete', STONE[i]); m.box(f, u - 0.26, u + 0.26, MID - 0.28, MID + 0.28, TOP - 0.35, 34.42, look, { back: true }); if (some) { m.box(f, u - 0.31, u + 0.31, MID - 0.33, MID + 0.33, 34.4, 34.6, look, { back: true, under: true }); const [x, , z] = f.at(u, MID, 0); m.mesh.lathe({ x, z, sides: near ? 14 : 6, rings: [[0.15, 34.58], [0.12, 34.68], [0.12, 34.8], [0.15, 34.83]], ...POT }); } }
  // the low room in the angle at the back, open to the north under a sloping roof
  const B = f.back(0, BACK + 0.25), hi = 29.05, lo = 27.95, deep = aft - BACK - 0.25; slated(m, B, { left: () => -u1, right: () => -u0, top: [-deep, hi], foot: [0.12, lo], ...LIGHTSLATE, wide: 0.29, gauge: 0.2, seed: 47 }); if (!some) return;
  m.wall(B, { u0: -u1, u1: -u0, y0: LOW, top: [[-u1, lo + 0.03], [-u0, lo + 0.03]], look: LIME, holes: [{ u0: -8.3, u1: -6.6, y0: 25.5, y1: 27.55, style: null, deep: 0.25, sill: false }] }); m.flat(B, [[-8.3, -0.24, 25.5], [-6.6, -0.24, 25.5], [-6.6, -0.24, 27.55], [-8.3, -0.24, 27.55]], [0, 1, 0], DARK); m.flat(B, [[-u1, 0.12, lo - 0.03], [-u0, 0.12, lo - 0.03], [-u0, 0, lo], [-u1, 0, lo]], [0, 0, -1], LIME);
}
// The garden room by the east corner: eight white-framed sides on a low wall under a faceted roof of pale sheets (P88).
function garden(m) {
  const C = [17.45, -3.3], f = K, R = 2.3, side = 2 * R * Math.tan(Math.PI / 8), foot = 25.7, low = 26.55, eave = 28.05, tip = 29.6, near = m.level > 2, some = m.level > 0.5, k = (R + 0.12) / Math.cos(Math.PI / 8), P = (i, r, y) => { const a = ((i - 0.5) / 8) * 2 * Math.PI; return [C[0] + r * Math.cos(a), C[1] + r * Math.sin(a), y]; };
  for (let i = 0; i < 8; i++) {
    const a = (i / 8) * 2 * Math.PI, n = [Math.cos(a), Math.sin(a)], [x, , z] = f.at(C[0] + R * n[0], C[1] + R * n[1], 0), w = [f.t[0] * n[0] + f.n[0] * n[1], f.t[1] * n[0] + f.n[1] * n[1]], g = new Frame(x, z, w[1], -w[0]), h = side / 2;
    if (i === 4) { m.wall(g, { u0: -h, u1: h, y0: foot - 0.8, top: [[-h, eave], [h, eave]], look: LIME }); } // the side towards the house
    else m.wall(g, { u0: -h, u1: h, y0: foot - 0.8, top: [[-h, eave], [h, eave]], look: LIME, holes: [{ u0: -h + 0.07, u1: h - 0.07, y0: low, y1: eave - 0.1, style: { split: [0.5], vent: [0.74, 0.74] }, make: 'casement', paint: WHITE, frame: 0.055, ajar: false, deep: 0.06, sill: false }] });
    m.flat(f, [P(i, k, eave), P(i + 1, k, eave), [...C, tip]], [n[0], n[1], 1], { ...PALE, color: PALE.color.map((v) => v * (0.94 + 0.08 * chance(i))) }); if (some) { m.flat(f, [P(i, k, eave - 0.09), P(i + 1, k, eave - 0.09), P(i + 1, k, eave), P(i, k, eave)], [n[0], n[1], 0], WHITE); m.mesh.bar(f.at(...P(i, k, eave + 0.01)), f.at(...C, tip + 0.01), 0.022, WHITE, near ? 6 : 3);
      if (near) for (const t of [0.25, 0.5, 0.75]) { const p = P(i, k, eave), q = P(i + 1, k, eave), e = [0, 1, 2].map((j) => p[j] + (q[j] - p[j]) * t), top = Math.abs(t - 0.5) < 0.1 ? 0.06 : 0.5; m.mesh.bar(f.at(...e), f.at(e[0] + (C[0] - e[0]) * (1 - top), e[1] + (C[1] - e[1]) * (1 - top), eave + (tip - eave) * (1 - top)), 0.013, WHITE, 4); } }
  }
  if (some) { const [x, , z] = f.at(...C, 0); m.mesh.lathe({ x, z, sides: near ? 12 : 6, rings: [[0.12, tip - 0.06], [0.09, tip + 0.05], [0.04, tip + 0.09], [0.05, tip + 0.18], [0.01, tip + 0.26]], ...WHITE }); }
  m.box(f, WINGS[1] + HALF, C[0] - R + 0.05, C[1] - 0.95, C[1] + 0.95, foot - 0.8, 28.1, LIME, { back: true }); m.box(f, WINGS[1] + HALF, C[0] - R + 0.05, C[1] - 1.05, C[1] + 1.05, 28.05, 28.2, WHITE, { back: true, under: true });
}
export function keepersHouse(mesh, level, _, Make = Maker) { const m = new Make(mesh, level); wing(m, WINGS[0], 1); wing(m, WINGS[1], 6); between(m); garden(m); }
export const KEEPERS_HOUSE = { 234332496: keepersHouse };
