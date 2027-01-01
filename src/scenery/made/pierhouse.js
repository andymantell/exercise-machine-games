// Pier House annex, by the quay road in Hugh Town (OpenStreetMap 992434297): an old granite house end on to the road with a cement-rendered stack on its point, and a lower wing of two bays beside it under a
// hipped roof, its far corner standing out past the roof as a rough buttress. Read from P1190 (the gable), P1528 (the wing and its far end), P1606 (along the wing) and P762 (from the water: the side to the
// Mermaid's alley, two dormers over two rows of three windows); the four cameras solved together with the laser survey, within about 1.5 pixels.
// The back, over the yard, from P1426: white paint, black windows, slate and sheet lean-tos, a second stack on the far gable. Not in any photograph, so judged: what the downstairs windows in the alley are like below their heads (P762 shows only those).
// M runs along the gable from the alley's corner, W on along the wing, N along the alley with the road at its right-hand end; o is out, heights are metres over mean sea level.
import { block, chance, gutter, pipe, ridge } from '../kit.js';
import { blunt, hewn, oldwall } from '../hewn.js';
import { lin } from '../looks.js';
import { Frame } from '../parts.js';
import { lichen, slated } from '../recipes.js';
import { gloss, of } from '../kit/basics.js';
import { drumCowl } from '../kit/chimneys.js';
import { steelStreetLamp } from '../kit/fittings.js';

const M = new Frame(136.99, -704.54, -0.7305, 0.6829), W = new Frame(132.65, -700.4, -0.6859, 0.7277), N = M.across(0, 0, -1), S = M.across(5.99, 0, 1), LONG = 9.2, FOOT = 3.6;
const WIDE = 5.99, MID = 2.96, TOP = 11.0, EAVE = 8.97, FALL = (TOP - EAVE) / MID; // the old house: its ridge runs back from the road
const END = 8.35, OUT = 9.0, BACK = -4.3, RIDGE = 10.17, HEAD = 8.7, RO = -2.03, HIP = 5.9, LIP = 0.23, LOW = 8.85, SLOPE = (RIDGE - LOW) / (LIP - RO); // the wing: END of its roof, OUT where the corner stands

const tones = (...l) => l.map(lin), WHITE = gloss(0xf1f2f0), GUTTER = gloss(0xe4e6e5), ALU = gloss(0x9a9da0, 'grey'), IRON = gloss(0x3b4044, 'black'), CEMENT = of('render', 0x7a766d), SKEW = of('concrete', 0x77726a), LINTEL = of('concrete', 0x66707f), SILL = of('concrete', 0x45484b), POT = of('concrete', 0x7d4136), GREYRIDGE = of('concrete', 0x6a675f), LEAD = of('concrete', 0x8b8c8b);
// the gable: squarish stones, grey, buff and a few rusty, in courses; the wing: smaller, rounder, browner ones in broad pale pointing, no courses
const GABLE = tones(0x8c8071, 0x827668, 0x968a79, 0x7a7167, 0x877a6b, 0x9b907f, 0x766e65, 0x8c7a67, 0x857058), WING = tones(0x7a7066, 0x6c655e, 0x83796d, 0x615c59, 0x766a60, 0x897f73, 0x69584f, 0x74706c), BLOCKS = tones(0x6f6a67, 0x77706a, 0x665e5b, 0x7c766f), DUSK = tones(0x6d665b, 0x625c53, 0x78705f, 0x585450), LIME = of('concrete', 0xa89a82), PALE = of('concrete', 0xafa28b);
const OLDSLATE = { slate: [0x77705f, 0x80795f, 0x6e6959, 0x87806c], growth: [0x93814e, 0x9d8c55, 0x867747, 0xa69662], grown: lichen({ ridge: 0.5, all: 0.16, seed: 4 }), gauge: 0.17, wide: 0.25, thick: 0.018 }, DARK = { slate: [0x4e5157, 0x565a61, 0x484b51, 0x5e6167], growth: [0x7d7557, 0x887e5a, 0x6f6a55, 0x958a62], gauge: 0.18, wide: 0.27, thick: 0.014 };

const sash = (u0, u1, y0, y1, more) => ({ u0, u1, y0, y1, style: { split: [], grid: [2, 2] }, make: 'sash', paint: WHITE, frame: 0.085, deep: 0.1, sill: false, ajar: false, ...more });
const ALLEY = [[2.75, 3.65], [4.7, 5.55], [6.6, 7.5]];
const stone = (m, f, wall, look, how) => oldwall(m, f, wall, { tones: look, mortar: LIME, fit: true, pale: 0.1, cell: m.level > 2 ? 0.07 : undefined, ...how });
const box = (m, f, a, b, p, q, y, z, look, c = 0.01) => block(m, f, a, b, p, q, y, z, look, { back: true, c });

// One rake of the gable: a cement fillet a hand deep under the slates' edge, standing a little proud, in lengths.
function skew(m, [u0, y0], [u1, y1]) {
  const n = m.level > 2 ? 6 : 1, at = (t) => [u0 + (u1 - u0) * t, y0 + (y1 - y0) * t];
  for (let i = 0; i < n; i++) {
    const [a, p] = at(i / n), [b, q] = at((i + 1) / n), o = 0.035 + 0.012 * (chance(i * 3.7 + u0) - 0.5), look = { ...SKEW, color: SKEW.color.map((c) => c * (0.88 + 0.24 * chance(i * 5.1 + u1))) };
    m.flat(M, [[a, o, p - 0.12], [b, o, q - 0.12], [b, o, q + 0.02], [a, o, p + 0.02]], [0, 1, 0], look); if (m.level > 1) m.flat(M, [[a, 0, p - 0.12], [b, 0, q - 0.12], [b, o, q - 0.12], [a, o, p - 0.12]], [0, 0, -1], look);
  }
}

const LIMED = of('render', 0xeceeeb), BLACKWOOD = gloss(0x1e2022, 'black');
const black = (u0, u1, y0, y1, n) => ({ u0, u1, y0, y1, style: { split: [] , grid: [n, 1] }, make: 'sash', paint: BLACKWOOD, frame: 0.06, deep: 0.08, sill: false, ajar: false });
// The stack on the far gable: cement, one red pot, a steel cowl (P1426).
function farStack(m) { const a = 2.6, b = 3.3, p = -LONG + 0.02, q = p + 0.62; if (m.level < 0.5) { m.box(M, a, b, p, q, TOP - 0.7, 12.0, CEMENT, { back: true }); return; } box(m, M, a, b, p, q, TOP - 0.7, 11.95, CEMENT, 0.025); box(m, M, a - 0.05, b + 0.05, p - 0.05, q + 0.05, 11.95, 12.05, CEMENT, 0.015); if (m.level > 1) drumCowl(m, M, 2.95, p + 0.31, 12.03, POT); }

// The stack: smooth cement down to a patch on the gable, a thin cap on a drip, one red pot and on it a steel cowl of two upright drums (P1190).
function stack(m) {
  const a = 2.72, b = 3.22, back = -0.64, y = 12.15, some = m.level > 0.5;
  if (!some) { m.box(M, a, b, back, 0.02, TOP - 0.7, y + 0.1, CEMENT, { back: true }); return; }
  box(m, M, a, b, back, 0.025, TOP - 0.75, y, CEMENT, 0.025); m.flat(M, [[a - 0.03, 0.022, 9.63], [b + 0.05, 0.022, 9.66], [b + 0.02, 0.022, TOP], [a, 0.022, TOP]], [0, 1, 0], { ...CEMENT, color: CEMENT.color.map((c) => c * 0.86) });
  box(m, M, a - 0.055, b + 0.055, back - 0.055, 0.08, y, y + 0.075, of('concrete', 0x858069), 0.015); if (m.level < 2) { m.box(M, 2.86, 3.08, -0.42, -0.2, y, y + 0.5, POT, { back: true }); return; }
  drumCowl(m, M, 2.97, -0.31, y + 0.07, POT);
}

function house(m) {
  const some = m.level > 0.5, fine = m.level > 1, near = m.level > 2, B = -LONG, line = [[0, EAVE], [MID, TOP - 0.02], [WIDE, EAVE]];
  stone(m, M, { u0: 0, u1: WIDE, y0: near ? 4.0 : FOOT, top: line, holes: [] }, GABLE, { mortar: PALE, high: near ? [0.15, 0.31] : [0.24, 0.38], long: near ? [1.0, 2.3] : [1.4, 2.4], slips: near ? 0.35 : 0.1, joint: 0.022, seed: 3 });
  // the alley: three windows over three, in the shade
  const holes = some ? ALLEY.flatMap(([a, b]) => [sash(a - LONG, b - LONG, 6.9, 7.95), sash(a - LONG, b - LONG, 5.15, 6.25)]) : [];
  stone(m, N, { u0: B, u1: 0, y0: FOOT, top: [[B, EAVE], [0, EAVE]], holes }, DUSK, { high: [0.18, 0.34], long: [1.1, 2.5], slips: 0.2, joint: 0.022, cell: near ? 0.1 : undefined, seed: 9 });
  if (fine) for (const h of holes) { m.box(N, h.u0 - 0.08, h.u1 + 0.08, -0.05, 0.07, h.y0 - 0.08, h.y0, SILL, { under: true }); if (near) box(m, N, h.u0 - 0.18, h.u1 + 0.18, -0.08, 0.008, h.y1, h.y1 + 0.22, { ...SKEW, color: lin(0x756f64) }); }
  // the back: the gable, and the wall over the yard
  stone(m, M.back(0, -LONG), { u0: -WIDE, u1: 0, y0: FOOT, top: line.map(([u, y]) => [-u, y]).reverse(), holes: [] }, GABLE, { mortar: PALE, high: [0.18, 0.34], long: [1.0, 2.3], slips: 0.2, joint: 0.022, cell: near ? 0.1 : undefined, seed: 13 }); m.wall(S, { u0: 3.9, u1: LONG, y0: FOOT, top: [[3.9, EAVE], [LONG, EAVE]], look: LIMED, holes: some ? [black(5.1, 5.6, 8.0, 8.5, 1), black(6.3, 6.9, 6.6, 7.45, 2), black(5.2, 5.7, 5.8, 6.7, 2)] : [] });
  farStack(m); if (some) { const a = 6.0, b = 7.5, g = S.across(b, 0, 1); m.wall(S.across(a, 0, -1), { u0: 0, u1: 1.0, y0: FOOT, top: [[0, 5.6], [1.0, 5.6]], look: LIMED }); m.wall(g, { u0: -1.0, u1: 0, y0: FOOT, top: [[-1.0, 5.6], [0, 5.6]], look: LIMED }); m.wall(S, { u0: a, u1: b, o: 1.0, y0: FOOT, top: [[a, 5.6], [(a + b) / 2, 6.35], [b, 5.6]], look: LIMED }); for (const w of [-1, 1]) { const c = (a + b) / 2, h = S.across(c, 0, w); m.flat(h, [[-1.1, 0, 6.43], [1.1, 0, 6.43], [1.1, 0.87, 5.58], [-1.1, 0.87, 5.58]], [0, 0.7, 0.7], of('slate', 0x4e5157)); } } // the gabled porch in the yard
  // slates: tan with lichen to the south, where P1528 has the sun on them, dark toward the alley (P762)
  const over = 0.16, foot = EAVE - FALL * over + 0.03, e = 0.055; slated(m, N, { left: () => B - 0.06, right: () => e, top: [-MID, TOP], foot: [over, foot], ...DARK, grown: lichen({ ridge: 0.4, all: 0.1, long: LONG, seed: 7 }), seed: 21 });
  slated(m, S, { left: () => -e, right: () => LONG + 0.06, top: [MID - WIDE, TOP], foot: [over, foot], ...OLDSLATE, seed: 23 }); if (fine) ridge(m, N, B - 0.05, -0.7, -MID, TOP + 0.05, FALL, GREYRIDGE, { r: 0.1 });
  skew(m, [-0.04, EAVE - 0.03], [MID, TOP]); skew(m, [WIDE - 0.02, EAVE + 0.01], [MID, TOP]); stack(m);
  if (some) { m.box(N, B, -0.02, over - 0.05, over - 0.02, foot - 0.14, foot - 0.01, GUTTER, { under: true, back: true }); m.box(S, 4.6, LONG, over - 0.05, over - 0.02, foot - 0.14, foot - 0.01, GUTTER, { under: true, back: true }); }
  if (near) { gutter(m, N, B, -0.03, over - 0.02, foot - 0.01, GUTTER); gutter(m, S, 4.6, LONG, over - 0.02, foot - 0.01, GUTTER); } if (fine) pipe(m, N, 8.35 - LONG, 0, 4.4, foot - 0.07, ALU, over + 0.04);
  // two dormers over the alley, white-faced and boarded white at their sides
  for (const u of [3.5, 7.28]) m.dormer(N, -0.42, { u0: u - LONG - 0.33, u1: u - LONG + 0.33, y0: 9.42, y1: 10.08, peak: 0.36, into: 2.0, wide: 0.12, foot: 0.25, eave: 0.03, style: { split: [0.5] }, make: 'casement', paint: WHITE, look: of('render', 0xe6e7e3), cheeks: of('render', 0xe6e7e3), cover: of('slate', 0x54575d), trim: WHITE, lip: 0.07, over: 0.08, ajar: false, sill: false, ridge: GREYRIDGE });
}

function wing(m) {
  const f = W, some = m.level > 0.5, fine = m.level > 1, near = m.level > 2, holes = some ? [sash(1.05, 1.85, 7.5, HEAD - 0.03), sash(5.12, 5.97, 7.5, HEAD - 0.03), sash(1.05, 1.85, 5.44, 6.56), sash(5.12, 5.97, 5.37, 6.53)] : [];
  const lintels = [{ u0: 0.66, u1: 2.16, y0: 6.57, y1: 6.88 }, { u0: 4.68, u1: 6.28, y0: 6.54, y1: 6.86 }], top = (u) => (u <= END ? HEAD : HEAD - 0.05 - (u - END) * 0.62), shade = near ? WING : WING.map((c) => c.map((v) => v * 0.97));
  // small flattish stones, hardly coursed, in broad pale pointing; up the far corner great squared blocks, long and short by turns
  const how = { mortar: PALE, high: near ? [0.12, 0.27] : [0.2, 0.32], long: near ? [0.9, 2.2] : [1.2, 2.4], slips: near ? 0.5 : 0.1, joint: near ? 0.027 : 0.026, cell: near ? 0.075 : undefined };
  const quoin = [[8.1, 4.75, 5.05], [7.95, 5.07, 5.3], [8.1, 5.33, 5.95], [8.45, 5.98, 6.3], [8.25, 6.33, 6.72], [8.5, 6.75, 7.0], [8.2, 7.03, 7.5], [8.1, 7.53, 7.85], [8.3, 7.88, 8.2]], great = [[6.35, 7.05, 7.3, 7.85], [7.05, 7.6, 7.45, 7.68], [6.45, 7.0, 6.05, 6.4], [3.1, 3.55, 5.2, 5.75], [0.25, 0.65, 7.0, 7.25], [3.55, 4.1, 7.1, 7.38], [2.4, 2.85, 6.2, 6.5], [6.6, 7.0, 5.15, 5.4], [3.0, 3.4, 8.1, 8.45], [2.3, 2.75, 7.5, 7.8], [0.35, 0.8, 5.0, 5.3], [3.7, 4.2, 6.1, 6.33], [6.75, 7.3, 8.2, 8.5]];
  const blocks = some ? [...quoin.map(([a, c, d]) => ({ u0: a, u1: OUT - 0.01, y0: c, y1: d })), ...great.map(([a, b, c, d]) => ({ u0: a, u1: b, y0: c, y1: d }))] : [];
  stone(m, f, { u0: 0, u1: OUT, y0: near ? 4.3 : FOOT, top: [[0, HEAD], [END, HEAD], [END + 0.01, HEAD - 0.05], [OUT, top(OUT)]], holes: fine ? holes : holes.map((h) => ({ ...h, deep: 0.02 })) }, shade, { ...how, skip: [...lintels, ...blocks], seed: 5 });
  if (fine) blocks.forEach((w, i) => hewn(m, f, blunt(w.u0 + 0.012, w.u1 - 0.012, w.y0 + 0.01, w.y1 - 0.01, i + 2), { color: BLOCKS[i % 4] }, { seed: i + 3, out: 0.02, pale: 0.05, cell: near ? 0.07 : 0.3 }));
  const E = f.across(OUT, 0, 1); stone(m, E, { u0: 0, u1: 1.3, y0: FOOT, top: [[0, top(OUT)], [1.3, top(OUT)]], holes: [] }, GABLE, { ...how, seed: 6 });
  m.flat(f, [[END - 0.05, 0, HEAD], [OUT, 0, top(OUT)], [OUT, -1.3, top(OUT)], [END - 0.05, -1.3, HEAD]], [0.5, 0, 1], of('rubble', 0x7b746b)); // the head of the buttress, sloped off under the eaves
  const Q = f.back(0, 0), R = f.across(END, 0, 1); m.wall(R, { u0: 0, u1: -BACK, y0: FOOT, top: [[0, HEAD], [-BACK, HEAD]], look: of('rubble', 0x7f786e) }); m.wall(Q, { u0: -END, u1: 0.3, o: -BACK, y0: FOOT, top: [[-END, HEAD], [0.3, HEAD]], look: LIMED, holes: some ? [black(-2.55, -1.25, 7.4, 8.45, 2), black(-7.45, -6.2, 7.4, 8.45, 2), black(-2.75, -0.85, 4.9, 5.8, 4)] : [] });
  if (some) { // the lean-to roofs below the upstairs windows, slate and then sheets; the black glazed door under them
    for (const [a, b, look] of [[-6.0, 0.2, of('slate', 0x5e5d58)], [-9.0, -6.0, of('concrete', 0x3f4346)]]) { m.flat(Q, [[a, -BACK, 6.65], [b, -BACK, 6.65], [b, -BACK + 1.3, 5.95], [a, -BACK + 1.3, 5.95]], [0, 0.47, 0.88], look); m.flat(Q, [[a, -BACK, 6.58], [b, -BACK, 6.58], [b, -BACK + 1.3, 5.88], [a, -BACK + 1.3, 5.88]], [0, -0.47, -0.88], look); }
    m.door(Q, -BACK + 0.02, { u0: -5.4, u1: -4.4, y0: FOOT, y1: 5.8, kind: 'glazed', look: BLACKWOOD, frame: BLACKWOOD, step: false }); if (fine) { m.mesh.bar(Q.at(-3.7, -BACK + 0.06, 8.5), Q.at(-3.7, -BACK + 0.06, 6.7), 0.036, GUTTER, 7); for (const a of [-5.95, -3.4]) m.box(Q, a, a + 0.1, -BACK + 1.15, -BACK + 1.25, FOOT, 5.9, GUTTER, { back: true }); } }
  if (fine) { for (const w of lintels) box(m, f, w.u0, w.u1, -0.1, 0.012, w.y0, w.y1, LINTEL, 0.012); for (const h of holes) box(m, f, h.u0 - 0.07, h.u1 + 0.07, -0.06, 0.07, h.y0 - 0.07, h.y0, SILL, 0.01); } else if (some) for (const w of lintels) m.flat(f, [[w.u0, 0.012, w.y0], [w.u1, 0.012, w.y0], [w.u1, 0.012, w.y1], [w.u0, 0.012, w.y1]], [0, 1, 0], LINTEL);

  // the roof: dies into the old one at its left in a valley, hipped at its right. Gold-brown by the valley, dark blue toward the hip (P1528)
  const valley = (v) => (EAVE - (LOW + (RIDGE - LOW) * (1 - v))) / FALL - 0.03, run = Math.hypot(LIP - RO, RIDGE - LOW), far = (v) => HIP + (END + LIP - HIP) * v, grown = (u, v) => Math.min(1, 0.06 + 0.75 * Math.exp(-((Math.max(0, u - 0.4) / 3.2) ** 2)) + 0.55 * Math.exp(-((v / 0.35) ** 2))), side = { left: (v) => valley(v / run), right: (v) => far(v / run), ...DARK, grown };
  slated(m, f, { ...side, top: [RO, RIDGE], foot: [LIP, LOW], seed: 31 }); slated(m, f, { ...side, top: [RO, RIDGE], foot: [BACK - 0.2, LOW], seed: 33 });
  const hipRun = Math.hypot(END + LIP - HIP, RIDGE - LOW); slated(m, f.across(0, 0, 1), { left: (v) => -RO + (-LIP + RO) * (v / hipRun), right: (v) => -RO + (-BACK + 0.2 + RO) * (v / hipRun), top: [HIP, RIDGE], foot: [END + LIP, LOW], ...DARK, grown: lichen({ ridge: 0.2, all: 0.05, seed: 8 }), seed: 35 });
  if (fine) { const GOLD = of('concrete', 0x7a6d48), cap = (a, b, look) => { const n = near ? 9 : 1; for (let i = 0; i < n; i++) { const q = (k) => f.at(...a.map((v, j) => v + (b[j] - v) * k)); m.mesh.bar(q(i / n), q((i + 1.01) / n), 0.06, { ...look, color: look.color.map((c) => c * (0.85 + 0.3 * chance(i * 2.3 + a[1]))) }, near ? 8 : 5); } };
    ridge(m, f, valley(0), HIP, RO, RIDGE + 0.04, SLOPE, GOLD, { r: 0.1 }); cap([HIP, RO, RIDGE + 0.02], [END + LIP, LIP, LOW + 0.03], GREYRIDGE); cap([HIP, RO, RIDGE + 0.02], [END + LIP, BACK - 0.2, LOW + 0.03], GREYRIDGE); cap([valley(0), RO, RIDGE + 0.01], [valley(1), LIP, LOW + 0.02], of('concrete', 0x9c8c62)); }
  // white boards and gutter along the front and round the far end, the soffit boxed in at the near one
  if (!some) return; const a = -0.25, b = END + LIP - 0.03, y = LOW - 0.03, lid = some && !fine ? y + 0.06 : y, g = LIP - 0.03, D = f.across(b, 0, 1);
  m.flat(f, [[a, g, y - 0.13], [b, g, y - 0.13], [b, g, lid], [a, g, lid]], [0, 1, 0], GUTTER); m.flat(f, [[a, 0, y - 0.13], [b, 0, y - 0.13], [b, g, y - 0.13], [a, g, y - 0.13]], [0, 0, -1], GUTTER); m.flat(f, [[a, -0.02, y - 0.13], [a, g, y - 0.13], [a, g, y + 0.02], [a, -0.02, y + 0.13]], [-1, 0, 0], WHITE);
  m.flat(D, [[-g, 0, y - 0.13], [1.3, 0, y - 0.13], [1.3, 0, lid], [-g, 0, lid]], [0, 1, 0], GUTTER); m.flat(f, [[END - 0.1, 0, y - 0.13], [b, 0, y - 0.13], [b, -1.3, y - 0.13], [END - 0.1, -1.3, y - 0.13]], [0, 0, -1], GUTTER);
  if (near) { gutter(m, f, a, b + 0.1, g, y + 0.02, GUTTER); gutter(m, D, -g - 0.1, 1.3, 0, y + 0.02, GUTTER); } else if (fine) { m.box(f, a, b + 0.1, g, g + 0.11, y - 0.05, y + 0.03, GUTTER, { under: true, back: true }); m.box(D, -g, 1.3, 0, 0.11, y - 0.05, y + 0.03, GUTTER, { under: true, back: true }); }
  if (fine) { const P = (p, q, r = 0.036) => m.mesh.bar(f.at(...p), f.at(...q), r, GUTTER, near ? 10 : 6); P([-0.17, g + 0.05, y - 0.02], [-0.17, g + 0.05, y - 0.12]); P([-0.17, g + 0.05, y - 0.1], [0.03, 0.06, y - 0.36]); P([0.03, 0.06, y - 0.33], [0.03, 0.06, 4.68]); if (near) { for (const h of [5.9, 7.3, 8.3]) P([0.03, 0.06, h], [0.03, 0.06, h + 0.06], 0.046); m.mesh.bar(f.at(-0.09, 0.04, 4.8), f.at(-0.09, 0.04, 8.5), 0.022, IRON, 6); } } // a black cable pipe beside it
  else m.box(f, 0, 0.07, 0, 0.07, 4.7, y - 0.2, GUTTER);
}

export const PIER_HOUSE = { 992434297: (mesh, level, b, Maker) => { const m = new Maker(mesh, level); house(m); wing(m); steelStreetLamp(m, M, 5.22, 0.22, 4.45, { band: 6.02 }); } };
