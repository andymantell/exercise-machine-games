// Fraggle Rock, Bryher: the stone bar (OpenStreetMap 232244111), the white house under red tiles beside it (232244081) and the bare stone end joined to that (1025182583), with the yard between them.
// Read from P49 (2019, from the lane, sharp) and P269 (2013, from the slope above), both cameras solved together with the laser survey. Where the two differ the newer one is followed: woven chairs, a rail
// fence with buoys and a bed of agapanthus, not the pergola and sunshades of 2013.
// S is the bar's gable to the lane: u from its right-hand corner (so the wall is u -5.08 to 0), o out to the lane. Q is the white house's front to the yard and the sea: u from its lane end, o out.
// Judged, for no photograph shows them near to: every west and north side, the stone end's windows, the low sheds behind (their height is the survey's), the paving under the tables.
import { PAINTS, block, chance, glazing as glaze, gutter, pipe, shiplap } from '../kit.js';
import { boulderWall } from '../drywall.js';
import { Frame, Maker, lin } from '../parts.js';
import { LAYER } from '../textures.js';
import { plant } from '../garden.js';
import { granite, lichen, pantiles } from '../recipes.js';
import { lettering } from './lettering.js';
import own from './own.gen.js';

const of = (layer, hex) => ({ layer: LAYER[layer], color: lin(hex) }), gloss = (hex, like = 'white') => ({ ...PAINTS[like], color: lin(hex) });
const S = new Frame(-1951.58, -5421.165, 0.92717, -0.37464), Q = new Frame(-1949.483, -5430.05, -0.019, -0.99982), B = new Frame(...((p) => [p[0], p[2]])(S.at(-2.538, 0, 0)), -0.37464, -0.92717); // B: along the bar's ridge, inland
const WHITE = PAINTS.white, LIME = of('render', 0xeeebe4), SLATE = of('slate', 0x4a4d54), RIDGE = of('concrete', 0x8a6f3e), DARK = gloss(0x17191a, 'black'), LID = of('concrete', 0x5d6163), WOOD = of('boards', 0x837b6e), PALEWOOD = of('boards', 0x9b9385), STEEL = gloss(0xb9bcbd, 'grey'), GREY = gloss(0x8e9294, 'grey'), CAP = of('concrete', 0x77705f), SALMON = gloss(0xd9a98c), LINTEL = of('concrete', 0x8f8b7e), SILL = of('slate', 0x4d5054), PANE = gloss(0x9fb0b8, 'grey');
const TAN = { tones: [0x73695a, 0x7d7261, 0x696052, 0x877c6b, 0x74675a, 0x74685a, 0x676158, 0x8d8576].map(lin), look: of('coursed', 0x786e5e), mortar: of('concrete', 0x7a7162), high: [0.11, 0.29], long: [0.16, 0.6], rag: 0.055, joint: 0.006, swell: 0.02, rough: 0.012, split: 0.3, vary: 0.26 };
const DUN = { ...TAN, tones: [0x6d675b, 0x7a7365, 0x615c51, 0x837b6b, 0x70675a].map(lin), look: of('coursed', 0x716a5d), mortar: of('concrete', 0x6f6a5f), high: [0.12, 0.28], long: [0.16, 0.5] };
const turned = (f, u, way) => { const g = f.across(u, 0, way), s = Math.sign(g.t[0] * f.n[0] + g.t[1] * f.n[1]); return { g, s, line: (pts) => pts.map(([o, y]) => [s * o, y]).sort((a, b) => a[0] - b[0]), hole: (h) => ({ ...h, u0: Math.min(s * h.u0, s * h.u1), u1: Math.max(s * h.u0, s * h.u1) }) }; };
const sash = (u0, u1, y0, y1, more) => ({ u0, u1, y0, y1, style: { split: [], vent: [0.5], grid: [2, 2] }, make: 'sash', paint: WHITE, frame: 0.07, deep: 0.16, sill: false, ajar: false, ...more });

// A stone over an opening, and a slab of slate under it
const dressed = (m, f, o, h, over, wide = 0.22) => { if (m.level < 2) return; if (over) block(m, f, h.u0 - over[0], h.u1 + over[1], o - 0.02, o + 0.028, h.y1 + 0.01, h.y1 + 0.01 + wide, LINTEL, { c: 0.012 }); block(m, f, h.u0 - 0.07, h.u1 + 0.07, o - 0.1, o + 0.07, h.y0 - 0.05, h.y0, SILL, { c: 0.006 }); };

function bar(m) {
  const some = m.level > 0.5, fine = m.level > 1, near = m.level > 2, W = 5.076, H = W / 2, D = 7.82, E = 9.257, R = 11.376, foot = 4.2, k = (R - E) / H;
  // the gable to the lane, its lintels the only squared stones in it
  const G = [sash(-2.94, -2.21, 8.02, 9.03), sash(-3.07, -2.13, 5.88, 6.9, { style: { split: [], vent: [0.5] } })], F = [sash(-9.14, -8.25, 5.86, 6.82), sash(-6.77, -5.8, 5.72, 6.69)];
  granite(m, S, { u0: -W, u1: 0, o: 0, y0: foot, top: [[-W, E], [-H, R], [0, E]], holes: some ? G : [] }, 'coursed', { ...TAN, seed: 3 }); dressed(m, S, 0, G[0], [0.38, 0.12], 0.3); dressed(m, S, 0, G[1], [0.27, 0.12], 0.27);
  granite(m, S, { u0: -11.6, u1: -W, o: -1.845, y0: foot, top: [[-11.6, 9.2], [-W, 9.2]], holes: some ? F : [] }, 'coursed', { ...TAN, seed: 7 }); for (const h of F) dressed(m, S, -1.845, h, [0.2, 0.2], 0.24);
  { const { g, s } = turned(S, -W, -1); m.wall(g, { u0: Math.min(-1.845 * s, 0), u1: Math.max(-1.845 * s, 0), y0: foot, top: [[Math.min(-1.845 * s, 0), E], [Math.max(-1.845 * s, 0), E]], look: TAN.look }); }
  // the side to the yard: a wide window under the eaves, the door and its sign
  const { g, s, line, hole } = turned(S, 0, 1), bow = hole(sash(-5.05, -2.72, 7.92, 9.0, { style: { split: [0.25, 0.5, 0.75] }, make: 'casement' })), way = hole({ u0: -4.06, u1: -3.2, y0: 4.78, y1: 6.87, style: 'door', leaf: 'boards', paint: gloss(0x3a2420, 'brown'), deep: 0.22, sill: false }), small = hole(sash(-6.15, -5.44, 5.88, 6.88));
  granite(m, g, { u0: Math.min(0, -D * s), u1: Math.max(0, -D * s), y0: foot, top: line([[-D, E], [0, E]]), holes: some ? [bow, way, small] : [] }, 'coursed', { ...TAN, seed: 11 }); dressed(m, g, 0, small, [0.12, 0.12], 0.26); dressed(m, g, 0, bow, null);
  if (some) { const a = s * -3.63; m.box(g, a - 0.95, a + 0.75, 0, 0.75, 4.3, 4.7, of('slate', 0x6d6f70)); if (fine) { block(m, g, a - 0.6, a + 0.6, 0, 0.05, 6.88, 7.02, LINTEL, { c: 0.01 }); block(m, g, a - 0.36, a + 0.28, 0.12, 0.62, 4.7, 4.72, of('render', 0x6a5a48)); } }
  if (fine) { // the painted sign (P49), a lamp, a letter box
    const a = s * -3.83; block(m, g, a - 0.5, a + 0.5, 0, 0.035, 7.03, 7.52, gloss(0xe9ebe9), { c: 0.02 }); const INK = gloss(0x2b2f78, 'blue'); lettering(m, g, 'fraggle', { mid: a + 0.14, o: 0.038, y: 7.3, high: 0.13, wide: 0.5, look: INK }); lettering(m, g, 'rock bar', { mid: a + 0.14, o: 0.038, y: 7.1, high: 0.12, wide: 0.56, look: INK });
    const wave = [[-0.4, 7.1], [-0.3, 7.08], [-0.26, 7.2], [-0.3, 7.32], [-0.2, 7.3], [-0.2, 7.4], [-0.32, 7.46], [-0.41, 7.36]]; for (let i = 1; i < wave.length - 1; i++) m.flat(g, [wave[0], wave[i], wave[i + 1]].map(([u, y]) => [a + u, 0.037, y]), [0, 1, 0], INK);
    m.lamp(g, s * -3.05, 0, 7.1, PAINTS.black); const b = s * -7.0; block(m, g, b - 0.14, b + 0.14, 0, 0.13, 5.85, 6.15, GREY); block(m, g, b - 0.19, b + 0.19, 0, 0.02, 5.8, 6.4, PALEWOOD); block(m, g, b - 0.09, b + 0.07, 0.02, 0.03, 6.2, 6.38, gloss(0x79b7bd, 'blue')); }
  { const e = turned(S, -11.6, -1), T = (o) => 11.4 - Math.abs(o + 4.466) * 0.845, pts = e.line([[-7.2, T(-7.2)], [-4.466, 11.4], [-1.845, T(-1.845)]]); m.wall(e.g, { u0: pts[0][0], u1: pts.at(-1)[0], y0: foot, top: pts, look: TAN.look }); const r = S.back(0, -7.2); m.wall(r, { u0: 0, u1: 11.6, y0: foot, top: [[0, 9.09], [11.6, 9.09]], look: TAN.look, holes: some ? [sash(3, 3.9, 5.8, 6.8), sash(8, 8.9, 5.8, 6.8)] : [] }); const z = B.across(D, 0, 1); m.wall(z, { u0: -H, u1: H, y0: foot, top: [[-H, E], [0, R], [H, E]], look: TAN.look }); }
  // two roofs of slate, white boards along the lane gable, white gutters
  m.roof(B, { u0: -0.22, u1: D + 0.1, mid: 0, ridge: R, front: [H, E], back: [-H, E], cover: SLATE, eaves: 0.16, tiles: RIDGE, spout: WHITE }); m.roof(S, { u0: -11.7, u1: -H - 0.12, mid: -4.466, ridge: 11.4, front: [-1.845, 9.185], back: [-7.2, 9.09], cover: SLATE, eaves: 0.16, tiles: RIDGE, spout: WHITE });
  if (some) for (const e of [-1, 1]) { const o = 0.235, h = 0.18, P = (u, y, q = o) => [-H + e * u, q, y], x = H + 0.17, y = R - x * k; m.flat(S, [P(0, R + 0.05), P(x, y + 0.05), P(x, y - h), P(0, R - h)], [0, 1, 0], WHITE); m.flat(S, [P(0, R - h), P(x, y - h), P(x, y - h, 0), P(0, R - h, 0)], [0, 0, -1], WHITE); }
  m.skylight(S, { u0: -6.65, u1: -5.75, mid: -4.466, ridge: 11.4, o: -1.845, y: 9.185, from: 0.32, to: 0.72 }); m.skylight(S, { u0: -9.5, u1: -8.6, mid: -4.466, ridge: 11.4, o: -1.845, y: 9.185, from: 0.32, to: 0.72 }); m.skylight(B, { u0: 4.4, u1: 5.5, mid: 0, ridge: R, o: H, y: E, from: 0.42, to: 0.82 });
  if (some) { m.mesh.bar(S.at(-2.5, 0.3, 11.1), S.at(-2.56, 0.3, 13.1), 0.03, WHITE, 6); const [x, , z] = S.at(-2.2, -0.85, 0); m.mesh.lathe({ x, z, sides: fine ? 14 : 6, rings: [[0.2, 10.95], [0.13, 11.2], [0.11, 11.25], [0.11, 11.95], [0.13, 11.96], [0.13, 12.04], [0.001, 12.05]], ...STEEL }); }
  if (fine) { pipe(m, S, -0.14, 0.02, 4.6, E - 0.1, WHITE, 0.02); aerial(m, S, -2.55, 0.1, 10.02, 0.75); m.mesh.bar(S.at(-2.1, 0.02, 7.9), S.at(-0.7, 0.02, 6.35), 0.008, DARK, 4); m.mesh.bar(S.at(-0.7, 0.02, 6.35), S.at(-0.1, 0.02, 6.1), 0.008, DARK, 4); }
  // the lower end to the west (its height is the survey's)
  const lo = S; m.wall(lo, { u0: -14.1, u1: -11.6, o: -4.47, y0: foot, top: [[-14.1, 7.35], [-11.6, 7.95]], look: TAN.look }); m.wall(S.back(0, -7.57), { u0: 11.6, u1: 14.1, y0: foot, top: [[11.6, 7.95], [14.1, 7.35]], look: TAN.look }); { const e = turned(S, -14.1, -1), a = Math.min(e.s * -4.47, e.s * -7.57), b = Math.max(e.s * -4.47, e.s * -7.57); m.wall(e.g, { u0: a, u1: b, y0: foot, top: [[a, 7.35], [b, 7.35]], look: TAN.look }); }
  m.flat(S, [[-14.2, -4.37, 7.4], [-11.6, -4.37, 8.0], [-11.6, -7.67, 8.0], [-14.2, -7.67, 7.4]], [-0.2, 0, 1], LID);
  palm(m);
  if (fine) { board(m, S, -1.15, 1.0, 4.9, 0.42, 0.52, -0.2); board(m, S, 1.3, 2.1, 4.78, 0.62, 0.78, 0.12, true); plant(m.mesh, own.gardens.fragglebar, m.level); } else if (m.level > 0) plant(m.mesh, own.gardens.fragglebar.filter((r) => r[4] > 1), m.level);
}
function aerial(m, f, u, o, y, l) { // a television aerial lying flat along a wall
  const b = (p, q, r = 0.007) => m.mesh.bar(f.at(...p), f.at(...q), r, STEEL, 4); b([u - l / 2, o + 0.12, y], [u + l / 2, o + 0.12, y], 0.01); b([u, o, y], [u, o + 0.13, y], 0.012); for (let i = 0; i < 6; i++) { const v = u - l / 2 + (l * i) / 5; b([v, o + 0.12, y - 0.2 + 0.012 * i], [v, o + 0.12, y + 0.2 - 0.012 * i]); }
}
// A blackboard on legs, chalked. big: the bill of hours; otherwise the coffee sign
function board(m, f, u, o, y, w, h, turn, big = false) {
  const g = new Frame(...((p) => [p[0], p[2]])(f.at(u, o, 0)), f.t[0] * Math.cos(turn) - f.t[1] * Math.sin(turn), f.t[1] * Math.cos(turn) + f.t[0] * Math.sin(turn)), CHALK = of('render', 0xe8e6de), F = big ? WOOD : DARK; m.box(g, 0, w, -0.03, 0, y - 0.15, y + h, of('render', 0x24272a), { back: true }); for (const [a, b, c, d] of [[0, 0.035, y - 0.15, y + h], [w - 0.035, w, y - 0.15, y + h], [0, w, y + h - 0.035, y + h]]) m.box(g, a, b, -0.035, 0.012, c, d, F, { back: true, under: true });
  if (!big) { lettering(m, g, 'cornish', { mid: w / 2, o: 0.004, y: y + h - 0.17, high: 0.07, wide: w * 0.76, look: CHALK }); lettering(m, g, 'coffee', { mid: w / 2, o: 0.004, y: y + h - 0.27, high: 0.055, wide: w * 0.6, look: of('render', 0x9a9a96) }); return; }
  lettering(m, g, 'fraggle rock', { mid: w / 2, o: 0.004, y: y + h - 0.15, high: 0.075, wide: w * 0.84, look: CHALK }); lettering(m, g, 'bar open', { mid: w / 2, o: 0.004, y: y + h - 0.25, high: 0.05, wide: w * 0.5, look: CHALK }); for (const [n, v] of [['lunch', 0.45], ['dinner', 0.56]]) { lettering(m, g, n, { mid: 0.17, o: 0.004, y: y + h - v, high: 0.06, wide: 0.22, look: CHALK }); lettering(m, g, n + ' hours', { mid: 0.43, o: 0.004, y: y + h - v, high: 0.045, wide: 0.25, look: CHALK }); }
}
// The cabbage palm at the bar's corner: one stem that parts low into many heads, a great rosette of old leaves at its foot (P49). Places in Q: [u, o, y], and size
const HEADS = [[-9.75, -0.1, 10.0, 1.6], [-9.3, 0.2, 9.85, 1.6], [-8.95, 0.45, 9.2, 1.4], [-10.15, -0.45, 9.6, 1.5], [-10.75, -0.9, 9.75, 1.35], [-10.6, -0.85, 8.85, 1.5], [-10.75, -1.0, 8.15, 1.3], [-9.5, 0.6, 9.6, 1.4], [-9.2, -0.6, 9.3, 1.5], [-9.9, 0.35, 9.2, 1.45], [-9.05, 0.75, 8.55, 1.3], [-10.1, -0.1, 8.5, 1.3]];
function palm(m) {
  if (m.level < 0.5) return; const fine = m.level > 1, BARK = of('concrete', 0x5d5347), at = (u, o, y) => Q.at(u, o, y), fork = [-9.75, -0.2, 7.4], foot = [-9.6, -0.1, 4.6];
  m.mesh.bar(at(...foot), at(...fork), 0.17, BARK, fine ? 9 : 4); HEADS.forEach(([u, o, y, s], i) => { if (fine) { const mid = [fork[0] + (u - fork[0]) * 0.62, fork[1] + (o - fork[1]) * 0.62, fork[2] + (y - fork[2]) * 0.42]; m.mesh.bar(at(...fork), at(...mid), 0.07, BARK, 7); m.mesh.bar(at(...mid), at(u, o, y), 0.055, BARK, 7); } const [x, , z] = at(u, o, 0);
    if (fine) plant(m.mesh, [[i % 3 ? 'darkcrown' : 'saltcrown', x, z, y, s, i * 1.7, 0]], m.level, true); else if (i % 2 === 0) m.mesh.lathe({ x, z, sides: 5, rings: [[0.1, y - s * 0.6], [s * 0.7, y - s * 0.1], [s * 0.5, y + s * 0.3], [0.01, y + s * 0.5]], ...of('render', 0x55613a) }); });
  const [x, , z] = at(-9.55, 0, 0); if (fine) { plant(m.mesh, [['darkcrown', x, z, 6.55, 2.1, 0.4, 0], ['darkcrown', x, z, 6.3, 2.2, 2.4, 0]], m.level, true); const old = [0x9a8a62, 0x86754f, 0xa9996f].map((h) => of('render', h)), n = m.level > 2 ? 150 : 60; for (let i = 0; i < n; i++) { const t = i * 2.4, r = 0.2 + 0.25 * chance(i), R = 0.35 + 0.5 * chance(i * 3.1), a = 6.35 - 0.5 * chance(i * 1.7), l = 0.9 + 0.55 * chance(i * 5.3), c = Math.cos(t), q = Math.sin(t), w = 0.022; m.mesh.blade([[x + c * r - q * w, a, z + q * r + c * w], [x + c * r + q * w, a, z + q * r - c * w], [x + c * R, a - l, z + q * R]], [c, 0.3, q], old[i % 3], [1, 1, 0.7]); } }
  else m.mesh.lathe({ x, z, sides: 6, rings: [[0.5, 4.9], [1.05, 6.2], [0.8, 7.1], [0.01, 7.4]], ...of('render', 0x4c5836) });
}

const EAVE = 8.215, TOP = 10.221, MID = -1.935, L = 13.8, FLAT = 9.42;
function white(m) {
  const some = m.level > 0.5, fine = m.level > 1, foot = 4.0, s0 = turned(Q, 0, -1), g = s0.g, s = s0.s;
  const old = { style: { split: [], vent: [0.5], grid: [2, 2] } }, F = [sash(2.33, 3.28, 6.88, 8.08, old), sash(2.3, 3.19, 5.1, 6.25, old), sash(12.55, 13.13, 7.16, 8.05, { style: { split: [], vent: [0.5] } })];
  m.wall(Q, { u0: 0, u1: L, y0: foot, top: [[0, EAVE], [L, EAVE]], look: LIME, holes: some ? F : [] }); if (fine) for (const h of F.slice(0, 2)) block(m, Q, h.u0 - 0.1, h.u1 + 0.1, -0.1, 0.09, h.y0 - 0.09, h.y0, h.y0 > 6 ? CAP : LIME, { c: 0.01 });
  // the end to the lane, all one white wall up to the stack and on to the flat roof behind
  const pts = s0.line([[-7.75, 9.32], [-2.84, 9.58], [-2.84, 9.6], [MID, TOP], [0, EAVE]]); m.wall(g, { u0: pts[0][0], u1: pts.at(-1)[0], y0: foot, top: pts, look: LIME }); m.wall(Q.back(0, -7.75), { u0: -22.6, u1: 0, y0: foot, top: [[-22.6, FLAT - 0.1], [0, FLAT - 0.1]].map(([u, y]) => [u, u < -14 ? y - 0.5 : y]), look: LIME, holes: some ? [sash(-5, -4.1, 7.2, 8.4), sash(-11, -10.1, 7.2, 8.4), sash(-11, -10.1, 4.9, 6.1)] : [] });
  // red pantiles grey and gold with lichen; the roof behind the ridge is flat
  const clay = [0x62392c, 0x55342a, 0x6c4031, 0x4d322a], growth = [0x7c725f, 0x887d68, 0x6d6555, 0x84603a], how = { clay, growth, wide: 0.27, gauge: 0.32 };
  pantiles(m, Q, { u0: 0.02, u1: L + 0.12, top: [MID, TOP], foot: [0.15, EAVE - 0.15], grown: lichen({ ridge: 0.3, all: 0.33, left: 0.1, long: L, seed: 4 }), seed: 5, ...how }); pantiles(m, Q, { u0: 0.02, u1: L + 0.3, top: [MID, TOP], foot: [-2.75, 9.4], grown: lichen({ ridge: 0.5, all: 0.3 }), seed: 6, ...how });
  if (fine) { const n = 34; for (let i = 0; i < n; i++) m.mesh.bar(Q.at(0.85 + ((L - 0.75) * i) / n, MID, TOP + 0.03), Q.at(0.85 + ((L - 0.75) * (i + 0.97)) / n, MID, TOP + 0.03), 0.1, of('concrete', [0x9c5438, 0x8a4a34, 0x8f6b3a][i % 3]), 8); }
  m.flat(Q, [[-0.1, -2.7, FLAT + 0.16], [22.6, -2.7, FLAT - 0.35], [22.6, -7.9, FLAT - 0.6], [-0.1, -7.9, FLAT - 0.06]], [0, 0, 1], LID);
  if (some) { m.flat(g, [[s * -2.84, 0.1, 9.62], [s * -7.85, 0.1, 9.38], [s * -7.85, 0.1, 9.26], [s * -2.84, 0.1, 9.5]], [0, 1, 0], GREY); m.flat(g, [[s * -2.84, 0.1, 9.62], [s * -7.85, 0.1, 9.38], [s * -7.85, 0, 9.4], [s * -2.84, 0, 9.64]], [0, 0, 1], LID); m.flat(g, [[s * -2.84, 0.1, 9.5], [s * -7.85, 0.1, 9.26], [s * -7.85, 0, 9.28], [s * -2.84, 0, 9.52]], [0, 0, -1], GREY); }
  gutter(m, Q, 0.05, 6.1, 0.19, EAVE - 0.17, WHITE); if (fine) { pipe(m, Q, 0.36, 0.02, 4.6, EAVE - 0.2, WHITE, 0.17); }
  // the stacks: white to the lane with a salmon cowl of two drums; the middle one rough and grey-gold with a cowl and an iron pipe
  m.box(Q, 0, 0.86, -2.84, -1.86, 9.2, 10.42, of('render', 0x8a8677), { back: true }); m.flat(g, [[s * -2.84, 0.012, 9.1], [s * -1.86, 0.012, 9.1], [s * -1.86, 0.012, 10.4], [s * -2.84, 0.012, 10.4]], [0, 1, 0], LIME);
  m.box(Q, -0.06, 0.92, -2.9, -1.8, 10.42, 10.7, CAP, { back: true, under: true }); stub(m, 5.1, 6.05, -2.4, -1.5, 9.6, 10.75);
  if (some) { const a = [0.43, -2.35], n = fine ? 14 : 6, drum = (o, y, r, h) => { const [x, , z] = Q.at(a[0], o, 0); m.mesh.lathe({ x, z, sides: n, rings: [[r * 0.86, y + 0.02], [r, y], [r, y + h], [r * 0.86, y + h], [r * 0.84, y + h - 0.1], [0.001, y + h - 0.1]], ...SALMON }); }; drum(a[1], 10.68, 0.15, 0.32); m.mesh.bar(Q.at(a[0], a[1] - 0.4, 11.08), Q.at(a[0], a[1] + 0.4, 11.14), 0.13, SALMON, n); drum(a[1] - 0.42, 10.86, 0.15, 0.44); drum(a[1] + 0.42, 10.94, 0.15, 0.44);
    const [x, , z] = Q.at(5.4, -2.1, 0), [v, , w] = Q.at(5.75, -1.8, 0); m.mesh.lathe({ x, z, sides: n, rings: [[0.13, 10.8], [0.13, 10.92], [0.17, 10.93], [0.17, 10.97], [0.12, 10.98], [0.12, 11.03], [0.17, 11.04], [0.17, 11.08], [0.12, 11.09], [0.12, 11.14], [0.18, 11.15], [0.05, 11.27], [0.001, 11.28]], ...gloss(0xd8d6cc) }); m.mesh.lathe({ x: v, z: w, sides: n, rings: [[0.09, 10.8], [0.09, 11.4], [0.07, 11.4], [0.001, 11.35]], ...gloss(0x6e3a2a, 'brown') }); }
  if (fine) wallThings(m, g, s);
  porch(m); sunroom(m); yard(m);
  // the low sheds behind, as high as the survey has them
  m.box(Q, 0.6, 6.1, -11.9, -7.75, foot, 6.5, LIME, { back: true }); m.box(Q, 0.5, 6.2, -12, -7.75, 6.5, 6.6, LID, { back: true, under: true });
}
// A rough old stack, thick with yellow lichen, its cap a little wider and rounded off
function stub(m, u0, u1, o0, o1, y0, y1) { m.box(Q, u0, u1, o0, o1, y0, y1 - 0.36, CAP, { back: true }); m.box(Q, u0 - 0.08, u1 + 0.08, o0 - 0.08, o1 + 0.08, y1 - 0.36, y1 - 0.22, CAP, { back: true, under: true }); m.box(Q, u0 + 0.02, u1 - 0.02, o0 + 0.02, o1 - 0.02, y1 - 0.22, y1, of('concrete', 0x8a7c42), { back: true }); }
function wallThings(m, g, s) { // what hangs on the white wall (P49): the boat service's board, the dish, an aerial, meters, the cable
  const o = (v) => s * v, a = o(-4.24), BLUE = gloss(0x1272bd, 'blue'); block(m, g, a - 0.72, a + 0.72, 0.01, 0.045, 5.52, 6.58, BLUE, { c: 0.006 }); lettering(m, g, 'tresco boat', { mid: a, o: 0.048, y: 6.42, high: 0.09, wide: 1.02, look: WHITE }); lettering(m, g, 'boat names', { mid: a, o: 0.048, y: 6.31, high: 0.055, wide: 1.0, look: WHITE }); lettering(m, g, 'telephone', { mid: a - 0.18, o: 0.048, y: 6.18, high: 0.085, wide: 0.62, look: WHITE });
  const d = Math.min(o(-0.55), o(-2.1)), e = Math.max(o(-0.55), o(-2.1)); block(m, g, d, d + 0.62, 0, 0.2, 4.75, 5.62, WHITE); block(m, g, d + 0.66, e, 0, 0.26, 4.9, 5.62, of('render', 0xd9d3bd)); m.mesh.bar(g.at(o(-0.5), 0.1, 5.5), g.at(o(-0.5), 0.1, 5.85), 0.014, DARK, 5);
  const c = [o(-5.75), 0.5, 9.0], N = 16, rim = (i) => { const t = (i / N) * 6.2832; return [c[0] + Math.cos(t) * 0.42, c[1] + Math.sin(t) * 0.07, c[2] + Math.sin(t) * 0.38]; }; for (let i = 0; i < N; i++) { m.flat(g, [rim(i), rim(i + 1), [c[0], c[1] - 0.1, c[2]]], [0, 1, 0], gloss(0x4a4c4f, 'grey')); m.flat(g, [rim(i + 1), rim(i), [c[0], c[1] - 0.11, c[2]]], [0, -1, 0], gloss(0x4a4c4f, 'grey')); }
  m.mesh.bar(g.at(o(-5.3), 0, 8.95), g.at(c[0], c[1] - 0.1, c[2]), 0.025, DARK, 5); m.mesh.bar(g.at(c[0], c[1] - 0.05, c[2] - 0.36), g.at(c[0], c[1] + 0.4, c[2] - 0.15), 0.012, DARK, 4); aerial(m, g, o(-5.5), 0.08, 8.25, 0.7); const w = [[-5.25, 8.9], [-5.2, 8.0], [-5.0, 7.5], [-4.7, 7.3], [-4.3, 7.45], [-3.9, 7.5]]; for (let i = 1; i < w.length; i++) m.mesh.bar(g.at(o(w[i - 1][0]), 0.02, w[i - 1][1]), g.at(o(w[i][0]), 0.02, w[i][1]), 0.008, DARK, 4); m.mesh.bar(g.at(o(-7.0), 0.02, 5.42), g.at(o(-2.2), 0.02, 5.4), 0.01, STEEL, 4);
}

// The porch: pantiles nearly hidden under lichen, a black door in its side, glass between thin bars in its end under a boarded point (P49)
function porch(m) {
  const O = 1.9, a = 4.42, b = 7.32, c = (a + b) / 2, h = (b - a) / 2, E = 6.17, T = 7.75, k = (T - E) / h, some = m.level > 0.5, A = turned(Q, a + 0.1, -1), Z = turned(Q, b - 0.1, 1), edge = (u) => T - Math.abs(u - c) * k;
  const span = (e, p, q) => { const [x, y] = [e.s * p, e.s * q]; return { u0: Math.min(x, y), u1: Math.max(x, y) }; };
  for (const e of [A, Z]) { const f = turned(Q, c, e === A ? -1 : 1); pantiles(m, f.g, { ...span(f, 0, O + 0.12), top: [0, T + 0.04], foot: [h + 0.16, E - 0.13], clay: [0x5a392d, 0x4e342b, 0x644034], growth: [0x827c68, 0x746e5b, 0x928b76], grown: lichen({ ridge: 0.4, all: 0.2, seed: e === A ? 9 : 3 }), wide: 0.25, gauge: 0.3, seed: e === A ? 21 : 22 }); }
  if (!some) { m.wall(Q, { u0: a + 0.1, u1: b - 0.1, o: O, y0: 4.2, top: [[a + 0.1, edge(a + 0.1)], [c, T], [b - 0.1, edge(b - 0.1)]], look: WHITE }); for (const e of [A, Z]) { const w = span(e, 0, O); m.wall(e.g, { ...w, y0: 4.2, top: [[w.u0, E], [w.u1, E]], look: WHITE }); } return; }
  // the end: a white foot, two rows of thin bars, boards laid level in the point, broad white boards along the edges
  m.box(Q, a + 0.1, b - 0.1, O - 0.12, O, 4.2, 5.02, LIME, { back: true }); const bars = Array.from({ length: 7 }, (_, i) => a + 0.1 + ((b - a - 0.2) * (i + 1)) / 8), up = 7.0, U = (T - up) / k; glass(m, Q, O, { u0: a + 0.1, u1: b - 0.1, y0: 5.02, top: [[a + 0.1, edge(a + 0.1) - 0.02], [c - U, up], [c + U, up], [b - 0.1, edge(b - 0.1) - 0.02]], at: bars, rails: [6.18], w: 0.055 });
  m.flat(Q, [[c - U, O + 0.01, up], [c + U, O + 0.01, up], [c, O + 0.01, T]], [0, 1, 0], WHITE); shiplap(m, Q, { o: O + 0.01, y0: up, y1: T - 0.1, span: (y) => [c - (T - y) / k, c + (T - y) / k] }, WHITE, { high: 0.13, thick: 0.018 });
  for (const e of [-1, 1]) { const q = O + 0.14, P = (u, y, v = q) => [c + e * u, v, y], x = h + 0.2, y = T - x * k; m.flat(Q, [P(0, T + 0.1), P(x, y + 0.1), P(x, y - 0.12), P(0, T - 0.2)], [0, 1, 0], WHITE); m.flat(Q, [P(0, T - 0.2), P(x, y - 0.12), P(x, y - 0.12, O), P(0, T - 0.2, O)], [0, 0, -1], WHITE); m.flat(Q, [P(0, T + 0.1), P(x, y + 0.1), P(x, y + 0.1, O + 0.1), P(0, T + 0.1, O + 0.1)], [e * 0.6, 0, 1], WHITE); }
  // its side to the lane: the door next to the house, then three panes over a white foot; the far side is glass and wall
  for (const [e, door] of [[A, true], [Z, false]]) { const from = door ? 0.98 : 0.1, w = span(e, from, O - 0.02), D = span(e, 0.12, 0.92); m.box(e.g, w.u0, w.u1, -0.1, 0, 4.2, 5.0, LIME, { back: true }); glass(m, e.g, 0, { ...w, y0: 5.0, top: [[w.u0, E - 0.12], [w.u1, E - 0.12]], at: [w.u0 + (w.u1 - w.u0) / 3, w.u0 + ((w.u1 - w.u0) * 2) / 3], w: 0.07 });
    const all = span(e, 0, O); m.box(e.g, all.u0, all.u1, -0.06, 0.04, E - 0.14, E - 0.02, WHITE, { under: true }); if (door) { m.wall(e.g, { ...span(e, 0, 0.98), y0: 4.2, top: [[span(e, 0, 0.98).u0, E - 0.1], [span(e, 0, 0.98).u1, E - 0.1]], look: WHITE, holes: [{ ...D, y0: 4.6, y1: 6.02, style: 'door', leaf: 'boards', paint: gloss(0x191b1d, 'black'), deep: 0.05, sill: false }] }); } }
}
const glass = (m, f, o, w) => (m.level > 0.5 ? glaze(m, f, o, w) : null);

// The garden room beyond the porch: a lean-to of white posts and glass on a stone foot, a ribbed roof that lets light through; over its far side a boarded cheek under the tiles' edge
function sunroom(m) {
  const a = 9.2, b = 13.76, O = 3.04, E = 6.25, T = 7.38, some = m.level > 0.5, fine = m.level > 1, A = turned(Q, a, -1), roof = (o) => T - ((T - E) * o) / O, w = { u0: Math.min(0.04 * A.s, O * A.s), u1: Math.max(0.04 * A.s, O * A.s) }, line = A.line([[0.04, roof(0)], [O, E]]);
  if (!some) { m.wall(Q, { u0: a, u1: b, o: O, y0: 4.2, top: [[a, E], [b, E]], look: WHITE }); m.wall(A.g, { ...w, y0: 4.2, top: line, look: WHITE }); } else {
    granite(m, Q, { u0: a, u1: b, o: O, y0: 4.1, top: [[a, 5.15], [b, 5.15]] }, 'coursed', { ...TAN, seed: 31 }); granite(m, A.g, { ...w, o: 0, y0: 4.1, top: [[w.u0, 5.15], [w.u1, 5.15]] }, 'coursed', { ...TAN, seed: 33 });
    glaze(m, A.g, 0, { ...w, y0: 5.17, top: line.map(([u, y]) => [u, y - 0.12]), at: [1, 2].map((i) => A.s * ((O * i) / 3 + 0.02)).sort((p, q) => p - q), w: 0.09 }); const n = 9; glaze(m, Q, O, { u0: a, u1: b - 1.2, y0: 5.17, top: [[a, E - 0.1], [b - 1.2, E - 0.1]], at: Array.from({ length: n - 1 }, (_, i) => a + ((b - 1.2 - a) * (i + 1)) / n), w: 0.06 });
    m.box(Q, b - 1.2, b, O - 0.05, O + 0.012, 4.55, E, WHITE, { back: true }); m.window(Q, O + 0.014, { u0: b - 1.05, u1: b - 0.3, y0: 4.62, y1: E - 0.16, style: { split: [] }, make: 'casement', paint: WHITE }); block(m, A.g, w.u0 - 0.05, w.u1 + 0.05, -0.02, 0.07, 5.12, 5.18, WHITE); block(m, Q, a - 0.05, b - 1.15, O - 0.02, O + 0.07, 5.12, 5.18, WHITE);
  }
  const lay = (o, u, h) => [u, o, roof(o) + h]; m.flat(Q, [lay(0, a - 0.08, 0), lay(O + 0.14, a - 0.08, 0), lay(O + 0.14, b, 0), lay(0, b, 0)], [0, 0.36, 1], { ...PANE, whole: true }); m.flat(Q, [lay(0, a - 0.08, -0.02), lay(O + 0.14, a - 0.08, -0.02), lay(O + 0.14, b, -0.02), lay(0, b, -0.02)], [0, -0.36, -1], PANE);
  if (some) { for (const h of [[a - 0.08, a + 0.0]]) m.flat(A.g, A.line([[0, roof(0) + 0.03], [O + 0.14, roof(O + 0.14) + 0.03]]).map(([u, y]) => [u, 0.085, y]).concat(A.line([[0, roof(0) - 0.13], [O + 0.14, roof(O + 0.14) - 0.13]]).reverse().map(([u, y]) => [u, 0.085, y])), [0, 1, 0], WHITE, h); m.box(Q, a - 0.08, b, O + 0.1, O + 0.16, roof(O + 0.14) - 0.12, roof(O + 0.14) + 0.03, WHITE, { back: true, under: true });
    const n = fine ? 13 : 5; for (let i = 0; i <= n; i++) { const u = a - 0.05 + ((b - a) * i) / n; m.mesh.bar(Q.at(...lay(0.02, u, 0.02)), Q.at(...lay(O + 0.12, u, 0.02)), 0.024, WHITE, 4); } }
  // the cheek: white boards in a point under the edge of the tiles, which run on down here past the eaves
  const C = turned(Q, L, -1), over = (o) => EAVE - 0.05 - o * 0.74, end = 2.2, pt = C.line([[0, over(0)], [end, over(end)]]); m.wall(C.g, { u0: pt[0][0], u1: pt[1][0], y0: 6.0, top: pt, look: WHITE }); shiplap(m, C.g, { o: 0, y0: 6.1, y1: EAVE - 0.2, span: (y) => { const o = Math.min(end, (EAVE - 0.05 - y) / 0.74); return C.s > 0 ? [0, o] : [-o, 0]; } }, WHITE, { high: 0.15, thick: 0.02 });
  pantiles(m, Q, { u0: L - 0.1, u1: 14.25, top: [0.02, over(0) + 0.05], foot: [end + 0.08, over(end + 0.08) + 0.05], grown: lichen({ ridge: 0.2, all: 0.35 }), clay: [0x62392c, 0x55342a, 0x6c4031], growth: [0x7c725f, 0x887d68, 0x6d6555], wide: 0.17, gauge: 0.32, seed: 44 }); m.box(Q, L, 14.12, 0, 2.1, foot0, 6.2, WHITE, { back: false });
}
const foot0 = 4.1;

// The stone end: a flat-topped block of dun stone that stands forward, slates behind it with three old stacks
function stone(m) {
  const some = m.level > 0.5, fine = m.level > 1, a = 14.1, b = 18.3, O = 2.0, T = 8.95, A = turned(Q, a, -1), Z = turned(Q, b, 1), w = (e, p, q) => ({ u0: Math.min(e.s * p, e.s * q), u1: Math.max(e.s * p, e.s * q) }), H = [sash(15.45, 16.3, 7.45, 8.52, { style: { split: [], vent: [0.5] } })], END = 22.6, FR = -1.1, ridge = 10.0, eave = 8.3;
  granite(m, Q, { u0: a, u1: b, o: O, y0: foot0, top: [[a, T], [b, T]], holes: some ? [...H, sash(16.9, 17.7, 5.2, 6.3)] : [] }, 'coursed', { ...DUN, seed: 51 }); dressed(m, Q, O, H[0], [0.12, 0.12], 0.24); const p = w(A, -1.9, O), q = w(Z, FR, O); granite(m, A.g, { ...p, y0: 6.0, top: [[p.u0, T], [p.u1, T]] }, 'coursed', { ...DUN, seed: 52 }); m.wall(Z.g, { ...q, y0: foot0, top: [[q.u0, T], [q.u1, T]], look: DUN.look });
  m.box(Q, a - 0.12, b + 0.12, -2.2, O + 0.14, T, T + 0.13, LID, { back: true, under: true }); if (fine) { gutter(m, Q, a + 0.6, b + 0.1, O + 0.18, T - 0.02, WHITE); pipe(m, Q, b - 0.15, O + 0.02, 4.6, T - 0.06, WHITE, O + 0.16); }
  m.wall(Q, { u0: b, u1: END, o: FR, y0: foot0, top: [[b, eave], [END, eave]], look: DUN.look, holes: some ? [sash(19.6, 20.5, 6.9, 8.0), sash(19.6, 20.5, 5.0, 6.1)] : [] }); const e = turned(Q, END, 1), t = e.line([[-7.75, 8.8], [-4.4, 8.85], [-3, ridge], [FR, eave]]); m.wall(e.g, { u0: t[0][0], u1: t.at(-1)[0], y0: foot0, top: t, look: DUN.look });
  m.roof(Q, { u0: L + 0.15, u1: END + 0.12, mid: -3, ridge, front: [FR, eave], back: [-4.4, 8.85], cover: { ...SLATE, stain: (v) => { const k = Math.max(0, Math.min(0.75, (v[1] - 9.3) * 0.9 + 0.3 * Math.sin(v[2] * 2.1))); return SLATE.color.map((c, i) => Math.round(c + (lin(0x8c7a3c)[i] - c) * k)); } }, eaves: 0.12, tiles: RIDGE, spout: WHITE, gutter: some });
  stub(m, 13.65, 14.5, -3.3, -2.4, 9.4, 10.5); stub(m, 16.6, 17.6, -3.4, -2.5, 9.5, 10.5); stub(m, 20.6, 21.5, -3.4, -2.6, 9.5, 10.9); if (some) { const [x, , z] = Q.at(21.05, -3, 0); m.mesh.lathe({ x, z, sides: fine ? 12 : 6, rings: [[0.14, 10.85], [0.12, 11.0], [0.15, 11.02], [0.001, 11.03]], ...of('concrete', 0x8a7c42) }); }
  m.box(Q, END, 25.2, -7.7, -2.1, foot0, 6.8, DUN.look, { back: true }); m.box(Q, END - 0.1, 25.3, -7.8, -2.0, 6.8, 6.9, LID, { back: true, under: true });
}

// The yard: pale slabs, a dry wall that holds up the bed before the house, a fence of three grey rails with fishing buoys, woven chairs round glass tables, benches of planks
const RING = [[-9.3, 0.9], [-6.7, -0.2], [-6.0, 3.2], [-4.95, 6.5], [-2.4, 7.9], [1.0, 8.5], [3.6, 7.4], [2.9, 4.4], [0.5, 0.2], [0, 0], [0, -7.6], [-1.6, -5.0], [-8.9, -2.3]];
function yard(m) {
  const some = m.level > 0.5, fine = m.level > 1, near = m.level > 2, Y = 4.64; if (m.level < 0.5) return;
  const inside = (u, o) => { let on = false; for (let i = 0, j = RING.length - 1; i < RING.length; j = i++) { const [a, b] = RING[i], [c, e] = RING[j]; if (b > o !== e > o && u < ((c - a) * (o - b)) / (e - b) + a) on = !on; } return on; };
  if (!fine) { for (const t of [[0, 1, 2, 12], [2, 3, 4, 8], [4, 5, 6, 7], [4, 7, 8], [2, 8, 9, 12], [9, 10, 11, 12]]) m.flat(Q, t.map((i) => [...RING[i], Y]), [0, 0, 1], of('concrete', 0xb7b3a6)); }
  else { m.flat(Q, [[-9.2, -0.4, Y - 0.05], [-6.5, -0.4, Y - 0.05], [0, 0.3, Y - 0.05], [0, -7.4, Y - 0.05], [-1.7, -5.0, Y - 0.05], [-8.8, -2.3, Y - 0.05]], [0, 0, 1], of('concrete', 0x8d8a80)); const g = 0.6; for (let u = -10.2; u < 4; u += g) for (let o = -7.8; o < 9; o += g) if (inside(u + g / 2, o + g / 2)) { const brick = u < -4.4 && o < 0.8, c = brick ? [0x8a6f62, 0x7d675c, 0x947a6a, 0x86746a] : [0xb9b5a8, 0xafaa9d, 0xc2beb2, 0xa8a498];
    if (brick && near) for (let i = 0; i < 3; i++) for (let j = 0; j < 6; j++) m.box(Q, u + i * 0.2 + 0.003, u + i * 0.2 + 0.196, o + j * 0.1 + 0.003, o + j * 0.1 + 0.096, Y - 0.06, Y + 0.004 * chance(i + j * 7 + u), of('concrete', c[Math.floor(4 * chance(i * 3.1 + j * 1.7 + u * 5 + o))])); else m.box(Q, u + 0.006, u + g - 0.006, o + 0.006, o + g - 0.006, Y - 0.1, Y + 0.006 * chance(u * 3 + o), of('concrete', c[Math.floor(4 * chance(u * 7.7 + o * 3.1))])); } }
  // the fence: square posts and planks on their edges; its corner post carries the buoys
  const line = [[-6.6, -0.3], [-5.85, 3.2], [-4.9, 6.6], [-2.4, 8.0], [1.2, 8.6]]; for (let i = 1; i < line.length; i++) { const [p, q] = [line[i - 1], line[i]].map(([u, o]) => Q.at(u, o, 0)), f = new Frame(p[0], p[2], q[0] - p[0], q[2] - p[2]), l = Math.hypot(q[0] - p[0], q[2] - p[2]); if (!some) { m.box(f, 0, l, -0.03, 0.03, 4.75, 5.48, WOOD, { back: true }); continue; }
    m.box(f, -0.08, 0.08, -0.08, 0.08, 4.3, 5.42, WOOD, { back: true }); m.box(f, -0.1, l + 0.06, -0.09, 0.09, 5.42, 5.48, PALEWOOD, { back: true, under: true }); for (const h of [4.68, 5.0]) m.box(f, 0, l, 0.08, 0.12, h, h + 0.17, WOOD, { back: true, under: true }); }
  if (some) { const [u, o] = [-5.05, 6.75], ball = (du, dO, y, r, hex) => { const [x, , z] = Q.at(u + du, o + dO, 0), n = fine ? 9 : 4; m.mesh.lathe({ x, z, sides: fine ? 16 : 7, rings: Array.from({ length: n + 1 }, (_, i) => { const t = (Math.PI * i) / n; return [Math.max(0.001, Math.sin(t) * r), y - Math.cos(t) * r * 1.05]; }), ...gloss(hex) }); }; ball(-0.1, 0.12, 4.98, 0.21, 0xf0922a); ball(-0.05, 0.1, 5.27, 0.1, 0x3fb383); ball(-1.05, -3.6, 5.16, 0.085, 0x45c2ae); if (fine) { ball(-0.1, 0.22, 4.72, 0.06, 0xd9b65c); m.mesh.bar(Q.at(u, o, 5.5), Q.at(u - 0.05, o + 0.1, 5.36), 0.012, gloss(0x3f9c84), 4); } }
  if (!fine) { plant(m.mesh, own.gardens.fraggle.filter((r) => r[4] > 1), m.level); return; }
  boulderWall(m, Q, [[0.55, 0.35, 4.5, 5.32], [1.7, 2.6, 4.5, 5.32], [2.9, 4.8, 4.5, 5.3], [3.9, 7.6, 4.45, 5.25]], { looks: [0x84705a, 0x8f7c68, 0x77634e, 0x988570, 0x6d6255].map((h) => of('concrete', h)), side: 1, wide: 0.45, size: 0.27, seed: 5 });
  // the earth behind the wall, up to the porch and the house
  m.flat(Q, [[0.7, 0.05, 5.0], [4.4, 0.05, 5.0], [4.4, 2.2, 4.95], [1.6, 2.2, 5.05]], [0, 0, 1], of('render', 0x59602f)); m.flat(Q, [[1.6, 2.2, 5.05], [4.4, 2.2, 4.95], [7.4, 2.2, 4.8], [5.2, 7.4, 4.8], [4.1, 7.4, 5.05], [3.1, 4.8, 5.05]], [0, 0, 1], of('render', 0x626a35));
  for (const [u, o, a] of [[-4.3, -1.2, 0.3], [-3.2, 2.2, 0.9], [-2.1, 5.6, 0.4]]) { const [x, , z] = Q.at(u, o, 0); table(m, x, Y, z, a); for (let i = 0; i < 4; i++) { const t = a + i * 1.571 + 0.25 * (chance(i * 3 + u) - 0.5), r = 0.86 + 0.15 * chance(i + o); chair(m, x + Math.cos(t) * r, Y, z + Math.sin(t) * r, t + Math.PI); } }
  const row = (kind, u, o, s, t) => { const [x, , z] = Q.at(u, o, 0); plant(m.mesh, [[kind, x, z, Y, s, t, 0]], m.level, true); }; row('picnic', -1.3, 0.6, 1.7, 1.35); row('picnic', 0.7, 5.4, 1.8, 1.2); { const [x, , z] = S.at(0.62, -6.0, 0); lutyens(m, x, Y, z); }
  { const [x, , z] = S.at(0.7, -4.75, 0); m.mesh.lathe({ x, z, sides: 14, rings: [[0.16, Y], [0.2, Y + 0.3], [0.21, Y + 0.31], [0.17, Y + 0.31], [0.001, Y + 0.26]], ...gloss(0x1d2f86, 'blue') }); } plant(m.mesh, own.gardens.fraggle, m.level);
  { const [x, , z] = Q.at(8.2, 4.9, 0); m.mesh.bar([x, 4.6, z], [x, 6.75, z], 0.02, STEEL, 6); m.mesh.lathe({ x, z, sides: 8, rings: [[0.03, 5.3], [0.13, 5.4], [0.1, 6.1], [0.02, 6.7]], ...gloss(0xdfe23a) }); } // the yellow sunshade, shut
}
function table(m, x, y, z, a) { const P = (u, v) => [x + Math.cos(a) * u - Math.sin(a) * v, z + Math.sin(a) * u + Math.cos(a) * v], box = (u, v, l, w, lo, hi, k) => { const [p, q] = P(u, v); m.mesh.box({ x: p, z: q, a, l, w, y0: y + lo, y1: y + hi, ...k }); }; box(0, 0, 0.92, 0.92, 0.7, 0.735, GREY); box(0, 0, 0.84, 0.84, 0.735, 0.742, gloss(0x2f3a40, 'black')); for (const u of [-0.4, 0.4]) for (const v of [-0.4, 0.4]) box(u, v, 0.05, 0.05, 0, 0.7, GREY); }
function chair(m, x, y, z, a) { // grey basketwork, one curve from the seat up the tall back, on tube legs. a: the way its sitter looks
  const c = Math.cos(a), s = Math.sin(a), P = (u, v, h) => [x + c * u - s * v, y + h, z + s * u + c * v], WEAVE = [0xa3a6a6, 0x959899].map((h) => of('concrete', h)), line = [[0.26, 0.43], [-0.05, 0.42], [-0.2, 0.46], [-0.26, 0.62], [-0.31, 0.84], [-0.36, 1.0]], near = m.level > 2;
  for (let i = 1; i < line.length; i++) { const [p, q] = [line[i - 1], line[i]], n = near ? 7 : 1; for (let j = 0; j < n; j++) { const v0 = -0.25 + (0.5 * j) / n, v1 = -0.25 + (0.5 * (j + 1)) / n, f = [P(p[0], v0, p[1]), P(p[0], v1, p[1]), P(q[0], v1, q[1]), P(q[0], v0, q[1])]; m.mesh.poly(f, WEAVE[(i + j) % 2]); m.mesh.poly(f.slice().reverse(), WEAVE[(i + j) % 2]); } }
  for (const v of [-0.25, 0.25]) { m.mesh.bar(P(0.24, v, 0), P(0.24, v, 0.64), 0.012, STEEL, 5); m.mesh.bar(P(-0.24, v, 0), P(-0.24, v, 0.5), 0.012, STEEL, 5); m.mesh.bar(P(0.24, v, 0.64), P(-0.3, v, 0.66), 0.014, STEEL, 5); }
}
function lutyens(m, x, y, z) { // the bench by the bar's door, its back in a tall curve of crossed bars, the wood gone silver; it looks out over the yard
  const t = S.t, n = [-S.n[0], -S.n[1]], f = new Frame(x, z, n[0], n[1]), W = of('boards', 0xb0a697), g = Math.sign(f.n[0] * t[0] + f.n[1] * t[1]) || 1, b = (u0, u1, o0, o1, a, c) => m.box(f, u0, u1, Math.min(g * o0, g * o1), Math.max(g * o0, g * o1), y + a, y + c, W, { back: true, under: true });
  for (let i = 0; i < 6; i++) b(-0.75, 0.75, -0.22 + i * 0.085, -0.15 + i * 0.085, 0.42, 0.445); for (const u of [-0.78, 0.72]) { b(u, u + 0.06, -0.26, -0.2, 0, 0.72); b(u, u + 0.06, 0.24, 0.3, 0, 0.66); b(u, u + 0.06, -0.26, 0.34, 0.64, 0.68); for (const h of [0.5, 0.57]) b(u + 0.01, u + 0.05, -0.24, 0.28, h, h + 0.04); }
  const top = (u) => 0.72 + 0.42 * Math.max(0, 1 - (Math.abs(u) / 0.42) ** 2) ** 0.6; for (let i = 0; i < 20; i++) { const u = -0.72 + i * 0.072, v = u + 0.072; b(u, v, -0.26, -0.21, Math.min(top(u), top(v)), Math.max(top(u), top(v)) + 0.05); } for (const h of [0.52, 0.61, 0.7, 0.79, 0.88, 0.97]) { let r = 0.72; while (r > 0.05 && top(r) < h) r -= 0.03; b(-r, r, -0.25, -0.22, h, h + 0.03); } for (let u = -0.36; u < 0.4; u += 0.12) b(u, u + 0.03, -0.25, -0.22, 0.46, top(u));
}

const by = (build) => (mesh, level) => build(new Maker(mesh, level));
export const FRAGGLE_ROCK = { 232244111: by(bar), 232244081: by(white), 1025182583: by(stone) };
