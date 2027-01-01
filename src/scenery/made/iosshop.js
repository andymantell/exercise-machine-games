// The white corner shop on Hugh Street, Hugh Town (OpenStreetMap 342191894), with "IOS" and two crossed oars over its door: P1124, P1134 and P309 from the street, P1403 and P24 from the air, and the laser survey.
// S: along its front on Hugh Street, left to right, o out to the street; it meets the white house 992434301 at u = JOIN. R: along its side to the Parade from the corner, where it runs to the granite flank of Blues at DEEP. Heights are metres over mean sea.
// Left out as of the day: people; and the small yellow plate of P309, gone in P1124. Judged: the door within its dark entry, the shirts in the window. Its back is in P1403 only, as roofs.
import { lichen, slated } from '../recipes.js';
import { Frame } from '../parts.js';
import { built, edged, gloss, of } from '../kit/basics.js';
import { streetBunting } from '../kit/fittings.js';
import { lettering, solidLettering } from '../kit/lettering.js';
import { shownShirt, sillsAt } from '../kit/windows.js';

const S = new Frame(259.49, -546.74, 0.6881, 0.7256), L = 10.93, DEEP = 5.28, JOIN = 1.1, FOOT = 2.6, EAVE = 7.45, TOP = 9.36, MID = -2.64, APEX = 8.3, BACK = 8.2, BAND = 5.57, R = S.across(L, 0, 1), box = edged(0.008);
const WHITE = of('render', 0xe6e7e7), BLUE = of('render', 0xb4bec9), DARK = gloss(0x33261f, 'brown'), TIMBER = gloss(0x56301c, 'brown', 120), TRIM = gloss(0xeff0ee), SLATE = of('slate', 0x464748), SILL = of('concrete', 0x6d6c6a), GREY = gloss(0x4b4f52, 'grey'), ROOM = of('render', 0x1a1b1d), BOARD = gloss(0x7f93a8, 'blue', 170), INK = gloss(0x1e2226, 'black'), MORTAR = of('concrete', 0x6b6862), FELT = of('concrete', 0x3a3f45);
const SKIN = { slate: [0x3f3c39, 0x46423e, 0x383634, 0x4c4843], growth: [0x6d6656, 0x7a7260], grown: lichen({ ridge: 0.15, all: 0.03 }), wide: 0.3, gauge: 0.22 };
const sash = (u0, u1, y0, y1, more) => ({ u0, u1, y0, y1, style: { split: [], curtains: false }, make: 'sash', ajar: false, deep: 0.24, sill: false, paint: DARK, ...more });

function walls(m) {
  const tilt = { style: { split: [], vent: [0.6], curtains: false }, make: 'casement', ajar: 0 }, up = [sash(2.45, 3.32, 5.84, 7.2, tilt), sash(4.44, 5.33, 5.84, 7.2, tilt), sash(6.38, 7.35, 5.84, 7.2, tilt), sash(8.67, 9.72, 5.84, 7.2)], low = [[2.48, 3.33], [6.33, 7.33], [8.7, 9.7]].map(([a, b]) => sash(a, b, 3.79, 5.06, { make: 'casement' })), entry = { u0: 4.68, u1: 5.27, y0: 3.3, y1: 5.18, style: null, deep: 0.6, sill: false };
  const side = [sash(3.98, 4.82, 6.3, 7.3)], shop = { u0: 1.3, u1: 3.85, y0: 3.92, y1: 5.38, style: null, deep: 0.3, sill: false };
  const banded = (f, a, b, holes) => { m.wall(f, { u0: a, u1: b, y0: BAND, top: [[a, EAVE], [b, EAVE]], look: WHITE, holes: holes.filter((h) => h.y0 > BAND) }); m.wall(f, { u0: a, u1: b, y0: FOOT, top: [[a, BAND], [b, BAND]], look: BLUE, holes: holes.filter((h) => h.y0 < BAND) }); };
  banded(S, JOIN, L, [...up, ...low, entry]); banded(R, 0, DEEP, [...side, shop]);
  m.wall(S.back(0, -DEEP), { u0: -L, u1: -JOIN, y0: FOOT, top: [[-L, EAVE], [-APEX, TOP - 0.05], [-5.7, BACK - 0.05], [-JOIN, BACK - 0.05]], look: WHITE });
  if (m.level > 1) { sillsAt(m, S, 0, up, TRIM, 0.07); sillsAt(m, S, 0, low, SILL, 0.05); sillsAt(m, R, 0, side, TRIM, 0.07); }
  // the entry: a dark room's door between two deep posts of varnished timber under a thin slab, the name standing on it
  m.flat(S, [[4.68, -0.6, 3.3], [5.27, -0.6, 3.3], [5.27, -0.6, 5.18], [4.68, -0.6, 5.18]], [0, 1, 0], ROOM);
  if (m.level > 1) { m.door(S, -0.55, { u0: 4.7, u1: 5.25, y0: 3.36, y1: 5.1, kind: 'glazed', look: GREY, frame: GREY, step: false, plate: false }); m.box(S, 4.66, 5.29, -0.6, 0.02, 3.2, 3.36, SILL); }
  for (const [a, b] of [[4.12, 4.695], [5.255, 5.82]]) box(m, S, a, b, -0.05, 0.15, 3.25, 5.18, TIMBER);
  box(m, S, 3.65, 6.0, -0.05, 0.45, 5.18, 5.225, GREY);
  if (m.level > 1) {
    const o = 0.3, y = 5.225, h = 0.44; m.box(S, 4.0, 5.5, 0.2, 0.36, y, y + 0.05, GREY); solidLettering(m, S, 'ios i', { mid: 4.17, o, y: y + 0.05, high: h, wide: 0.27, deep: 0.07, look: GREY }); solidLettering(m, S, 'ios o', { mid: 4.66, o, y: y + 0.05, high: h, wide: 0.56, deep: 0.07, look: GREY }); solidLettering(m, S, 'ios s', { mid: 5.2, o, y: y + 0.05, high: h, wide: 0.38, deep: 0.07, look: GREY });
    for (const s of [-1, 1]) oar(m, S, 4.66, s, o + (s > 0 ? 0.03 : 0.012), y + 0.05, 0.62, 0.19, GREY, 0.05);
    for (const [y0, y1] of [[3.62, 4.02], [4.06, 4.46], [4.5, 4.9]]) { m.box(S, 3.76, 4.08, 0, 0.03, y0, y1, TRIM, { under: true }); m.flat(S, [[3.8, 0.034, y0 + 0.04], [4.04, 0.034, y0 + 0.04], [4.04, 0.034, y1 - 0.04], [3.8, 0.034, y1 - 0.04]], [0, 1, 0], of('render', 0xb9a98c)); }
    m.box(S, 5.86, 6.16, 0, 0.03, 4.0, 4.75, TRIM, { under: true }); m.flat(S, [[5.89, 0.034, 4.03], [6.13, 0.034, 4.03], [6.13, 0.034, 4.72], [5.89, 0.034, 4.72]], [0, 1, 0], of('render', 0x5d7280));
  }
}
// A flat oar that stands across the O, blade up, leaning to one side: s the side its blade is on.
function oar(m, f, mid, s, o, y, high, half, look, deep) {
  const P = (k, w, d) => { const u = mid + s * half * (2 * k - 1), lean = (2 * half) / high, n = Math.hypot(1, lean); return [u + (w / n), d, y + high * k - (s * w * lean) / n]; }, strip = (a, b, wa, wb) => { const q = [P(a, -wa, o), P(a, wa, o), P(b, wb, o), P(b, -wb, o)], r = q.map(([u, , v]) => [u, o - deep, v]); m.flat(f, q, [0, 1, 0], look); const dim = { ...look, color: look.color.map((v) => v * 0.8) }; if (deep > 0.02) [[0, 1, [0, 0, -1]], [1, 2, [1, 0, 0]], [2, 3, [0, 0, 1]], [3, 0, [-1, 0, 0]]].forEach(([i, j, way]) => m.flat(f, [q[i], q[j], r[j], r[i]], way, dim)); };
  const k = high / 0.62; strip(0, 0.66, 0.015 * k, 0.018 * k); strip(0.66, 0.74, 0.018 * k, 0.045 * k); strip(0.74, 1.04, 0.045 * k, 0.05 * k);
}

function parade(m) { // the side to the Parade: the big window under its slate hood, the painted board, the rain pipe and the white stack
  m.flat(R, [[1.3, -0.3, 3.92], [3.85, -0.3, 3.92], [3.85, -0.3, 5.38], [1.3, -0.3, 5.38]], [0, 1, 0], ROOM); m.window(R, -0.04, { u0: 1.3, u1: 3.85, y0: 3.92, y1: 5.38, style: { split: [], curtains: false }, make: 'casement', paint: DARK, ajar: false });
  for (const [a, b, c, d] of [[1.2, 1.32, 3.83, 5.45], [3.83, 3.95, 3.83, 5.45], [1.32, 3.83, 3.83, 3.94], [1.32, 3.83, 5.36, 5.45]]) box(m, R, a, b, -0.05, 0.1, c, d, DARK);
  slated(m, R, { left: () => 1.06, right: () => 4.04, top: [0, 5.68], foot: [0.3, 5.47], ...SKIN, gauge: 0.12, seed: 9 }); m.flat(R, [[1.06, 0, 5.43], [4.04, 0, 5.43], [4.04, 0.29, 5.43], [1.06, 0.29, 5.43]], [0, 0, -1], SLATE); for (const [u, s] of [[1.06, -1], [4.04, 1]]) m.flat(R, [[u, 0, 5.43], [u, 0.29, 5.43], [u, 0.3, 5.48], [u, 0, 5.69]], [s, 0, 0], SLATE); m.box(R, 1.06, 4.04, 0.27, 0.3, 5.43, 5.48, SLATE, { under: true });
  m.box(R, 1.75, 3.25, 0, 0.035, 6.2, 6.97, BOARD, { under: true }); m.pipe(R, 1.0, 0, 3.45, EAVE - 0.1, TRIM);
  if (m.level > 1) {
    const o = 0.04, y = 6.36; for (const [name, mid, wide] of [['ios board i', 2.0, 0.17], ['ios board o', 2.48, 0.44], ['ios board s', 2.97, 0.28]]) lettering(m, R, name, { mid, o, y, high: 0.36, wide, look: INK }); for (const s of [-1, 1]) oar(m, R, 2.47, s, o + 0.004, y, 0.54, 0.24, INK, 0);
    for (const [u, hex, print, w] of [[1.72, 0x22252b, 0xd8d8d4, 0.5], [2.3, 0xd9dcd9, 0x8fa4b4, 0.75], [2.86, 0x3d5f9c, 0xc9cfd6, 0.75], [3.42, 0x23272e, 0xe3e1da, 0.5]]) shownShirt(m, R, u, 0.005, 5.0, hex, { wide: w, print });
    for (const [a, b, hex] of [[1.45, 1.8, 0xa9382f], [2.3, 2.7, 0x8d8e2e], [3.5, 3.72, 0xb7a53c]]) m.box(R, a, b, -0.03, 0.01, 4.0, 4.13, of('render', hex));
    const tape = of('render', 0xe8e8e4); for (const [p, q] of [[[1.4, 4.0], [3.75, 5.3]], [[1.4, 5.3], [3.75, 4.0]]]) m.flat(R, [[p[0], 0.03, p[1] - 0.025], [q[0], 0.03, q[1] - 0.025], [q[0], 0.03, q[1] + 0.025], [p[0], 0.03, p[1] + 0.025]], [0, 1, 0], tape);
  }
  const a = 2.25, b = 3.12, y = 8.72; m.box(R, a, b, -0.46, 0.005, EAVE - 0.25, y, WHITE, { back: true }); const q = [[a, 0.005], [b, 0.005], [b, -0.46], [a, -0.46]], t = [[a + 0.16, -0.06], [b - 0.16, -0.06], [b - 0.16, -0.4], [a + 0.16, -0.4]];
  q.forEach((p, i) => { const j = (i + 1) % 4; m.flat(R, [[...p, y], [...q[j], y], [...t[j], y + 0.24], [...t[i], y + 0.24]], [[0, 1, 1], [1, 0, 1], [0, -1, 1], [-1, 0, 1]][i], WHITE); }); m.flat(R, t.map((p) => [...p, y + 0.24]), [0, 0, 1], MORTAR);
  const [x, , z] = R.at(a + 0.32, -0.23, 0); m.mesh.lathe({ x, z, sides: m.level > 2 ? 12 : 6, rings: [[0.12, y + 0.2], [0.11, y + 0.42], [0.15, y + 0.44], [0.15, y + 0.5], [0.01, y + 0.56]], ...GREY });
}

function roof(m) {
  const over = 0.16, fall = (TOP - EAVE) / -MID, low = EAVE - over * fall, run = Math.hypot(over - MID, TOP - low), to = (a, b, l = run) => (v) => a + ((b - a) * v) / l, lie = (f, left, right, top, foot, seed) => slated(m, f, { left, right, top, foot, ...SKIN, seed });
  lie(S, () => JOIN, to(APEX, L + over), [MID, TOP], [over, low], 1); lie(R, to(-MID, -over), () => DEEP, [MID + 0.01, TOP], [over, low], 2);
  const B = S.back(0, 0), deep = DEEP + MID, back = Math.hypot(deep, TOP - BACK); lie(B, to(-APEX, -5.7, back), () => -JOIN, [-MID, TOP], [DEEP, BACK], 3); const V = S.across(APEX, 0, -1); lie(V, () => -DEEP, to(MID, -DEEP + 0.02, back), [0, TOP], [deep, BACK], 4);
  for (const [f, a, b] of [[S, JOIN, L + over], [R, -over, DEEP]]) { m.box(f, a, b, over - 0.06, over - 0.02, low - 0.14, low, TRIM, { under: true }); m.flat(f, [[a, 0, low - 0.1], [b, 0, low - 0.1], [b, over - 0.04, low - 0.1], [a, over - 0.04, low - 0.1]], [0, 0, -1], TRIM); if (m.level > 1) m.box(f, a, b, over - 0.02, over + 0.08, low - 0.07, low + 0.02, TRIM, { under: true }); }
  if (m.level > 0.5 && m.level <= 1) m.mesh.bar(S.at(APEX, MID, TOP), S.at(L + over, over, low), 0.06, MORTAR, 3);
  if (m.level > 1) { const bar = (p, q, r = 0.075) => m.mesh.bar(S.at(...p), S.at(...q), r, MORTAR, 6); bar([APEX, MID, TOP + 0.02], [L + over, over, low + 0.03]); bar([JOIN, MID, TOP + 0.02], [APEX, MID, TOP + 0.02]); bar([APEX, MID, TOP + 0.02], [APEX, -DEEP, TOP + 0.02]); m.box(R, DEEP - 0.09, DEEP, MID, over, low, low + 0.02, MORTAR); }
}

// Behind it, a strip under dark felt down to the yard (P1403)
const strip = (m) => { m.wall(S.back(0, -12.5), { u0: -2.3, u1: -JOIN, y0: FOOT, top: [[-2.3, 6.0], [-JOIN, 6.0]], look: WHITE }); m.wall(S.across(2.3, 0, 1), { u0: DEEP, u1: 12.5, y0: FOOT, top: [[DEEP, 6.0], [12.5, 6.0]], look: WHITE }); m.flat(S, [[JOIN, -12.6, 6.03], [2.4, -12.6, 6.03], [2.4, -DEEP, 6.03], [JOIN, -DEEP, 6.03]], [0, 0, 1], FELT); };

// The flags strung over Hugh Street to Mumford's corner window (P1134, to 2 px), and those along its two fronts (P1124, where they are too small to make out on the Hugh Street side: their kinds are judged). The two pictures are of different days.
const strings = (m) => {
  const over = [254.19, 7.9, -540.05]; streetBunting(m, S.at(-0.45, 0.1, 7.67), over, { flags: ['piran'], dip: 0.27, gap: 0.27, wide: 0.19, long: 0.2 }); streetBunting(m, S.at(-0.55, 0.1, 7.62), [over[0], 7.82, over[2]], { dip: 0.5, gap: 0.33, wide: 0.17, long: 0.19, seed: 5 });
  streetBunting(m, S.at(2.3, 0.05, 5.95), S.at(L - 0.03, 0.05, 6.0), { flags: ['gala', 'signal'], dip: 0.32, gap: 0.24, wall: S.n, seed: 8 }); streetBunting(m, R.at(0.05, 0.05, 6.0), R.at(3.7, 0.05, 6.1), { flags: ['piran'], dip: 0.06, gap: 0.21, wide: 0.17, long: 0.19, wall: R.n });
};

export const IOS_SHOP = { 342191894: built(walls, parade, roof, strip, strings) };
