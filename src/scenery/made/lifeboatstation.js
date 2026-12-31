// The old lifeboat station above Periglis, St Agnes: a box of grey concrete with a cornice and a shallow curved roof, wide red doors to the sea, at the head of a long curved slip.
// Read from P485 (the doors and the north side) and P1092 (the slip, the boulders, both sides); solved together with the laser survey, with the shared tools (photo-tools/house): within about 2 pixels.
// In a frame of its own: u along the doors' wall from its north corner, o out from it to the west, heights over mean sea. The slip's edges are the survey's, its groove and beam P1092's.
// The doors are red as in P485; in the later P1092 their paint has weathered to a pale pink. Judged: the back and south walls, how far the boulders run along the beach beyond what P1092 shows, all
// that the grey net over the big boat hides.
import { PAINTS, ashlar, block, chance, timber } from '../kit.js';
import { armour } from '../armour.js';
import { dinghy } from '../dinghy.js';
import { Frame, lin } from '../parts.js';
import { LAYER } from '../textures.js';
import { plant } from '../garden.js';
import own from './own.gen.js';

const of = (layer, hex) => ({ layer: LAYER[layer], color: lin(hex) }), gloss = (hex, like = 'white') => ({ ...PAINTS[like], color: lin(hex) });
const W = 6.472, L = 13.938, FOOT = 5.782, D0 = 1.008, D1 = 5.377, HEAD = 9.188, SIDE = 10.538, CROWN = 10.847, LOW = 4.2;
const RED = gloss(0x6f2322), IRON = gloss(0x611f1e), PIPE = of('concrete', 0x4d463d), DARK = of('render', 0x16140f), CAST = of('concrete', 0x99948a), BAND = of('concrete', 0x8f8a7c), ORANGE = of('concrete', 0xb07a24), FELT = of('concrete', 0x5b5a54), RUST = of('concrete', 0x5f3b26);
const WALL = { tones: [0x9d988b, 0x98938a, 0xa09a8c, 0x959086].map(lin), look: of('concrete', 0x9b968a), mortar: of('concrete', 0x827d72), high: [0.45, 0.46], long: [0.86, 0.94], joint: 0.003, vary: 0.05 };
const SIDES = { ...WALL, tones: [0x908c81, 0x8d897e, 0x928e83, 0x8b877c].map(lin), mortar: of('concrete', 0x7c786d), vary: 0.04 };
export const S = new Frame(-2270.429, 1678.725, 0.3094, 0.9509);

export function lifeboatStation(mesh, level, _, Maker) {
  const m = new Maker(mesh, level), f = S, fine = level > 1, near = level > 2, N = f.across(0, 0, -1), Q = f.across(W, 0, 1), B = f.back(0, -L), curve = (u) => CROWN - (CROWN - SIDE) * ((u - W / 2) / (W / 2)) ** 2, n = near ? 14 : 6, line = Array.from({ length: n + 1 }, (_, i) => (W * i) / n);
  ashlar(m, f, { u0: 0, u1: W, y0: LOW, top: line.map((u) => [u, curve(u) - 0.02]), holes: [{ u0: D0, u1: D1, y0: FOOT, y1: HEAD, style: fine ? null : 'door', leaf: 'boards', paint: RED, sill: false, deep: 0.16 }] }, { ...WALL, seed: 2 });
  ashlar(m, N, { u0: -L, u1: 0, y0: LOW, top: [[-L, SIDE], [0, SIDE]], holes: [{ u0: -10.65, u1: -9.9, y0: 6.45, y1: 8.45, style: null, sill: false, deep: 0.3 }] }, { ...SIDES, seed: 3 }); m.flat(N, [[-10.65, -0.3, 6.45], [-9.9, -0.3, 6.45], [-9.9, -0.3, 8.45], [-10.65, -0.3, 8.45]], [0, 1, 0], DARK); for (const [o, s] of [[-10.648, 1], [-9.902, -1]]) m.flat(N, [[o, -0.03, 6.45], [o, -0.3, 6.45], [o, -0.3, 8.45], [o, -0.03, 8.45]], [s, 0, 0], of('concrete', 0x3c3932));
  ashlar(m, Q, { u0: 0, u1: L, y0: LOW, top: [[0, SIDE], [L, SIDE]] }, { ...SIDES, seed: 4 }); ashlar(m, B, { u0: -W, u1: 0, y0: LOW, top: line.map((u) => [u - W, curve(u) - 0.02]) }, { ...SIDES, seed: 5 });
  // the cornice, two bands right round
  const round = (g, a, b, y0, y1, look) => { const e = g; m.box(f, -a, W + a, 0, e, y0, y1, look, { under: true }); m.box(f, -a, W + a, -L - e, -L, y0, y1, look, { under: true, back: true }); m.box(f, -a, 0, -L, 0, y0, y1, look, { under: true }); m.box(f, W, W + a, -L, 0, y0, y1, look, { under: true }); };
  if (level >= 1) { round(0.069, 0.069, 0, 9.647, 9.838, CAST); round(0.156, 0.156, 0, 9.838, 10.074, BAND); }
  if (near) { // orange lichen along the upper band, and a little under it
    const spot = (g, u, y, l, h, o, k) => m.flat(g, Array.from({ length: 9 }, (_, i) => { const t = (i / 9) * 6.2832, r = 0.6 + 0.6 * chance(k * 9 + i); return [u + (l / 2) * r * Math.cos(t), o, y + (h / 2) * r * Math.sin(t)]; }), [0, 1, 0], { ...ORANGE, color: ORANGE.color.map((v) => v * (0.8 + 0.4 * chance(k))) });
    for (let i = 0; i < 90; i++) { const u = 0.3 + 5.9 * chance(i * 3.7), h = 0.03 + 0.09 * chance(i * 1.3); spot(f, u, 9.87 + 0.17 * chance(i * 5.1), 0.05 + 0.2 * chance(i * 2.9) ** 3, h, 0.1585, i); } for (let i = 0; i < 16; i++) spot(N, -13 + 13 * chance(i * 2.3 + 4), 9.9 + 0.14 * chance(i * 5.3), 0.1 + 0.2 * chance(i * 2.7) ** 2, 0.06, 0.1585, i + 60);
    for (const [u, y] of [[5.5, 6.3], [5.56, 6.05], [5.47, 5.95], [5.6, 7.2], [0.2, 9.3]]) spot(f, u, y, 0.09, 0.16, 0.016, u * 9 + y);
  }
  // the roof: felt on boards, curved, its edge thin, rafters' ends under it in front; a long batten nailed across the face below
  const e = 0.04, out = 0.1, us = line.map((u) => (u === 0 ? -e : u === W ? W + e : u)), top = (u) => curve(Math.min(W, Math.max(0, u))) + 0.03;
  for (let i = 1; i < us.length; i++) { const a = us[i - 1], b = us[i]; m.flat(f, [[a, out, top(a)], [b, out, top(b)], [b, -L - out, top(b)], [a, -L - out, top(a)]], [0, 0, 1], { ...FELT, color: FELT.color.map((v) => v * (0.94 + 0.1 * chance(i))) }); for (const [o, s] of [[out, 1], [-L - out, -1]]) { m.flat(f, [[a, o, top(a) - 0.05], [b, o, top(b) - 0.05], [b, o, top(b)], [a, o, top(a)]], [0, s, 0], CAST); m.flat(f, [[a, o, top(a) - 0.05], [b, o, top(b) - 0.05], [b, s > 0 ? 0 : -L, top(b) - 0.05], [a, s > 0 ? 0 : -L, top(a) - 0.05]], [0, 0, -1], DARK); } }
  for (const [u, s] of [[-e, -1], [W + e, 1]]) m.flat(f, [[u, out, SIDE - 0.05], [u, -L - out, SIDE - 0.05], [u, -L - out, SIDE + 0.03], [u, out, SIDE + 0.03]], [s, 0, 0], CAST);
  if (fine) { m.box(f, 0.02, W - 0.02, 0, 0.045, 10.385, 10.495, timber(f, 0x9b968b, 'u', 1), { under: true }); for (const u of [0.5, 1.35, 2.35, 3.3, 3.62, 3.86, 4.75, 5.6, 6.1]) m.box(f, u - 0.035, u + 0.035, 0, 0.085, curve(u) - 0.12, curve(u) - 0.03, timber(f, 0x8d8779, 'o', u), { under: true }); }
  if (fine) doors(m, f, near);
  m.flat(f, [[0.536, 0.016, 6.829], [D0, 0.016, 6.829], [D0, 0.016, 7.863], [0.536, 0.016, 7.863]], [0, 1, 0], gloss(0xe4e5e1)); // a white square painted by the doors
  if (fine) {
    m.box(N, -10.75, -9.8, -0.02, 0.05, 6.36, 6.45, CAST, { under: true }); for (const [o, l, r] of [[-3.5, 0.55, 0.055], [-6.9, 0.95, 0.045], [-10.3, 1.0, 0.045]]) m.mesh.bar(N.at(o, -0.05, 9.42), N.at(o, l, 9.47), r, PIPE, near ? 8 : 4); // old pipes that stick out under the cornice, a chain on one
    if (near) { for (let y = 7.9, i = 0; y < 9.4; y += 0.055, i++) m.box(N, -4.15 - (i % 2 ? 0.006 : 0.016), -4.15 + (i % 2 ? 0.006 : 0.016), 0.05 - (i % 2 ? 0.016 : 0.006), 0.05 + (i % 2 ? 0.016 : 0.006), y, y + 0.062, RUST); m.mesh.bar(N.at(-4.15, -0.02, 9.42), N.at(-4.15, 0.12, 9.42), 0.05, RUST, 7);
      const crack = (g, pts) => { for (let i = 1; i < pts.length; i++) { const [a, b] = pts[i - 1], [c, d] = pts[i]; m.flat(g, [[a - 0.006, 0.0165, b], [a + 0.006, 0.0165, b], [c + 0.006, 0.0165, d], [c - 0.006, 0.0165, d]], [0, 1, 0], DARK); } };
      crack(f, [[5.42, 9.19], [5.6, 9.26], [5.66, 9.42], [5.55, 9.5], [5.5, 9.64]]); crack(f, [[5.33, 10.08], [5.36, 10.2], [5.31, 10.38]]); crack(f, [[1.42, 9.2], [1.7, 9.27], [2.1, 9.22], [2.6, 9.25], [2.95, 9.2]]); }
  }
  if (level >= 1) { apron(m, f, near); things(m, f, near); plant(mesh, own.gardens.lifeboatstation, level); }
  netted(m, near); slip(m, near); armour(mesh, level, { ...BANK, looks: PALE, seed: 3 });
}

// Two leaves of upright boards, all painted red with their ironwork.
function doors(m, f, near) {
  const back = -0.16, mid = 3.2, o = back + 0.05, top = 9.08, foot = FOOT + 0.03; m.flat(f, [[D0, back, FOOT], [D1, back, FOOT], [D1, back, HEAD], [D0, back, HEAD]], [0, 1, 0], DARK);
  m.box(f, D0, D1, back, back + 0.09, top - 0.06, HEAD, IRON, { under: true }); for (const u of [D0, D1 - 0.09]) m.box(f, u, u + 0.09, back, back + 0.08, FOOT, top, IRON);
  for (const [a, b, s] of [[D0 + 0.1, mid - 0.006, 1], [mid + 0.006, D1 - 0.1, -1]]) {
    const n = Math.round((b - a) / 0.16), hinge = s > 0 ? a : b; for (let i = 0; i < n; i++) { const k = 0.94 + 0.12 * chance(i * 3.1 + a); block(m, f, a + ((b - a) * i) / n + 0.003, a + ((b - a) * (i + 1)) / n - 0.003, back, o + 0.004 * chance(i + a), foot, top - 0.07, { ...RED, color: RED.color.map((v) => v * k) }, { c: 0.006 }); }
    for (const y of [8.86, 5.92]) { m.box(f, a, b, o, o + 0.022, y - 0.05, y + 0.05, IRON, { under: true }); if (near) for (let i = 0; i < 6; i++) m.box(f, a + 0.15 + i * 0.35 - 0.014, a + 0.15 + i * 0.35 + 0.014, o + 0.02, o + 0.034, y - 0.014, y + 0.014, IRON); }
    for (const y of [8.72, 6.1]) { m.box(f, Math.min(hinge, hinge - s * 0.08), Math.max(hinge, hinge - s * 0.08), o, o + 0.06, y - 0.17, y + 0.17, IRON, { under: true }); m.box(f, Math.min(hinge, hinge + s * 0.16), Math.max(hinge, hinge + s * 0.16), o, o + 0.035, y - 0.05, y + 0.05, IRON, { under: true }); }
    m.box(f, s > 0 ? b - 0.05 : a, s > 0 ? b : a + 0.05, o, o + 0.018, foot, top - 0.07, IRON);
  }
}

// The paved slope before the doors, held on its north side by a low wall of rough stone (P485).
const fall = (o) => FOOT - 0.028 * o, NORTH = -0.05;
function apron(m, f, near) {
  const M = near ? 1 : 2.5, looks = [0x8f8577, 0x968b7a, 0x8a7f70, 0x998c78, 0x857c70].map((h) => of('concrete', h));
  for (let o = 0; o < 11.9; o += M) for (let u = NORTH; u < 8.4; u += M) { const e = Math.min(12, o + M), v = Math.min(8.5, u + M), y = (a, b) => fall(b) - (a > 8.4 ? 0.3 : 0) - (b > 11.9 ? 0.2 : 0); m.flat(f, [[u, o, y(u, o)], [v, o, y(v, o)], [v, e, y(v, e)], [u, e, y(u, e)]], [0, 0, 1], looks[Math.floor(chance(o * 3.3 + u * 7.1) * 5)]); }
  const N = f.across(NORTH, 0, -1), stones = { tones: [0x7d7566, 0x8b8272, 0x6f685b, 0x968a75].map(lin), look: of('rubble', 0x857b69), mortar: of('concrete', 0x5f584b), high: [0.14, 0.26], long: [0.25, 0.6], rag: 0.03, joint: 0.008, swell: 0.02, split: 0.4 };
  ashlar(m, N, { u0: 0.02, u1: 11.8, y0: 4.6, top: [[0.02, fall(0)], [11.8, fall(11.8) - 0.1]] }, { ...stones, seed: 7 });
  if (near) for (let o = 1.6, i = 0; o < 9.2; i++) { const l = 0.5 + 0.6 * chance(i * 3.1); block(m, f, NORTH - 0.06, NORTH + 0.32 + 0.12 * chance(i), o, o + l - 0.02, fall(o) - 0.12, fall(o) + 0.03 + 0.05 * chance(i * 7), stones.tones && { layer: LAYER.concrete, color: stones.tones[i % 4] }, { c: 0.03, back: true }); o += l; }
}

// The slip: its north edge from low water up to the yard, x, z, top, how wide. P1092 has its grooves, the raised beam along it and the yellow lichen on its edge; the survey its line and heights.
const SLIP = [[-2337.2, 1656.7, 0.42, 4.6], [-2332.4, 1659.2, 0.95, 4.6], [-2328.6, 1661.3, 1.36, 4.6], [-2324.6, 1663.7, 1.8, 4.6], [-2320.4, 1665.9, 2.3, 4.6], [-2316.2, 1668.4, 2.72, 4.6], [-2312.4, 1670.5, 3.08, 4.6], [-2309, 1672.5, 3.4, 4.6], [-2305.6, 1674.22, 3.75, 4.75], [-2302.3, 1676.08, 4.02, 4.8], [-2299.4, 1677.7, 4.24, 5], [-2296.6, 1679.1, 4.47, 5.6], [-2293.6, 1680.6, 4.68, 6.2], [-2290.2, 1681.6, 4.93, 6.4], [-2286.4, 1682.1, 5.15, 6.4], [-2281.4, 1681.95, 5.42, 5.5]].map(([x, z, y, w]) => ({ x, z, y: y + 0.07, w }));
function slip(m, near) {
  const { level } = m, CONCRETE = of('concrete', 0x84827b), GROOVE = of('concrete', 0x54524c), BEAM = of('concrete', 0x9b988f), LICHEN = of('concrete', 0x957b36), B0 = 1.09, B1 = 1.38, n = SLIP.length;
  const side = SLIP.map((p, i) => { const a = SLIP[Math.max(0, i - 1)], b = SLIP[Math.min(n - 1, i + 1)], l = Math.hypot(b.x - a.x, b.z - a.z); return [-(b.z - a.z) / l, (b.x - a.x) / l]; }); // to its south side
  const at = (i, t, d, up = 0) => { const p = SLIP[i], q = SLIP[Math.min(n - 1, i + 1)], g = (a, b) => a + (b - a) * t, s = side[i], r = side[Math.min(n - 1, i + 1)], w = g(p.w, q.w), k = d > 90 ? w : d; return [g(p.x, q.x) + g(s[0], r[0]) * k, g(p.y, q.y) + up, g(p.z, q.z) + g(s[1], r[1]) * k]; }, F = new Frame(0, 0, 1, 0), quad = (pts, out, look) => m.flat(F, pts.map(([x, y, z]) => [x, z, y]), out, look), ALL = 99;
  for (let i = 0; i < n - 1; i++) {
    const s = side[i], run = Math.hypot(SLIP[i + 1].x - SLIP[i].x, SLIP[i + 1].z - SLIP[i].z), wet = SLIP[i].y < 1.9 ? 0.72 : SLIP[i].y < 2.8 ? 0.88 : 1, tone = (l, k = 1) => ({ ...l, color: l.color.map((v) => v * wet * k) });
    const parts = level > 1 ? [[0, B0], [B0, B1], [B1, ALL]] : [[0, ALL]]; for (const [a, b] of parts) { const beam = a === B0 && i < n - 3, u = beam ? 0.09 : 0; quad([at(i, 0, a, u), at(i, 1, a, u), at(i, 1, b, u), at(i, 0, b, u)], [0, 0, 1], tone(beam ? BEAM : CONCRETE, 0.96 + 0.08 * chance(i * 3 + a))); if (beam) for (const d of [a, b]) quad([at(i, 0, d), at(i, 1, d), at(i, 1, d, u), at(i, 0, d, u)], [s[0] * (d === a ? -1 : 1), s[1] * (d === a ? -1 : 1), 0], tone(BEAM, 0.8)); }
    quad([at(i, 0, 0), at(i, 1, 0), at(i, 1, 0, -2.6), at(i, 0, 0, -2.6)], [-s[0], -s[1], 0], tone(of('concrete', 0x857d6c), wet)); quad([at(i, 0, ALL), at(i, 1, ALL), at(i, 1, ALL, -1.6), at(i, 0, ALL, -1.6)], [s[0], s[1], 0], tone(of('concrete', 0x857d6c), wet)); if (i === n - 2) quad([at(i, 1, 0), at(i, 1, ALL), at(i, 1, ALL, -1), at(i, 1, 0, -1)], [1, 0, 0], tone(CONCRETE)); if (!i) quad([at(0, 0, 0), at(0, 0, ALL), at(0, 0, ALL, -1), at(0, 0, 0, -1)], [-1, -0.5, 0], tone(CONCRETE));
    if (!near) { if (level > 1 && SLIP[i].y > 2.7) quad([at(i, 0, 0, 0.006), at(i, 1, 0, 0.006), at(i, 1, 0.11, 0.006), at(i, 0, 0.11, 0.006)], [0, 0, 1], LICHEN); continue; }
    if (i < n - 4) for (let d = 0.08; d < run; d += 0.155) for (const [a, b] of [[0.02, B0], [B1, SLIP[i].w - 0.02]]) { const t = d / run, e = (d + 0.022) / run, j = 0.004; quad([at(i, t, a, j), at(i, e, a, j), at(i, e, b, j), at(i, t, b, j)], [0, 0, 1], tone(GROOVE)); }
    if (SLIP[i].y > 2.7) for (let k = 0; k < run * 60; k++) { // lichen: small blots, thick at the edge and thin a hand further in, and down the face
      const R = (e) => chance(i * 41 + k * 7.7 + e), d = R(1) * run, c = 0.34 * R(2) ** 2.4, size = 0.014 + 0.06 * R(3) ** 1.6 * (1 - 1.6 * c), look = { ...LICHEN, color: LICHEN.color.map((v) => v * (0.7 + 0.6 * R(4))) }, ring = (y) => Array.from({ length: 7 }, (_, q) => { const g = (q / 7) * 6.2832, z = size * (0.6 + 0.6 * R(5 + q)); return y ? at(i, (d + z * Math.cos(g)) / run, -0.006, -c * 0.9 - size + z * Math.sin(g)) : at(i, (d + 1.3 * z * Math.cos(g)) / run, Math.max(-0.004, c + z * Math.sin(g)), 0.006 + 0.002 * R(13)); });
      quad(ring(false), [0, 0, 1], look); if (k % 3 === 0) quad(ring(true), [-s[0], -s[1], 0], look);
    }
  }
}
// The pale boulders tipped along the bank between the slip and the beach.
const PALE = [0xa3a3a0, 0x8f8f8d, 0xb1b0ab, 0x7f8081, 0xa8a59b].map((h) => of('concrete', h));
const BANK = { crest: [[-2290.8, 4.7, 1679.3], [-2284.6, 5.15, 1677.8], [-2278, 5.2, 1674.6], [-2271, 5.35, 1671.4], [-2264.5, 5.35, 1667.6], [-2258.5, 5.5, 1664.2]], foot: [[-2293.4, 2.3, 1678.9], [-2290.8, 2.0, 1674.4], [-2285.4, 2.3, 1669.8], [-2277.4, 2.7, 1665.8], [-2269, 2.7, 1662.6], [-2262, 3.1, 1660.2]] };

// What stood round it in P485. The small boats, pots and ropes are rows of close.js.
function things(m, f, near) {
  const { mesh } = m, OLD = 0x8f8a74, tyre = (u, o, y, r, w, look = of('render', 0x23221f)) => { const [x, , z] = f.at(u, o, 0); mesh.lathe({ x, z, sides: near ? 20 : 10, rings: [[r * 0.58, y + w * 0.12], [r * 0.62, y], [r * 0.92, y], [r, y + w * 0.2], [r, y + w * 0.8], [r * 0.92, y + w], [r * 0.62, y + w], [r * 0.58, y + w * 0.88]], ...look }); }, y0 = fall(5.2);
  tyre(0.46, 5.25, y0, 0.37, 0.21); tyre(0.5, 5.22, y0 + 0.2, 0.37, 0.21);
  // the mast of the covered dinghy, its stays
  const step = f.at(1.9, 3.3, 6.6), head = f.at(1.97, 3.2, 12.1), SPAR = gloss(0xb9bbb8); mesh.bar(step, head, 0.03, SPAR, near ? 8 : 4); if (near) for (const [u, o] of [[1.2, 3.9], [2.6, 3.1], [2.6, 1.5]]) mesh.bar(f.at(u, o, 6.75), f.at(1.95, 3.22, 11.0), 0.003, of('render', 0x6d6f70), 3);
  // two inflatables: one on its launching wheels before the doors, one stood on its side against the low wall
  dinghy(mesh, m.level, { at: [-2276.5, 5.66, 1682.75], turn: 0.2, wheels: true }); dinghy(mesh, m.level, { at: [-2271.4, 5.0, 1678.15], turn: 2.7, roll: -1.2, wide: 1.25, tube: 0.19, skin: 0x676b72, dark: 0x3c3f44, stripe: 0xcfc67a });
  // two pairs of trestles, a rusty bar and boards against the wall
  for (const [u, o] of [[-1.95, -2.7], [-1.6, -2.5]]) for (const a of [-0.34, 0.34]) { for (const s of [-1, 1]) mesh.bar(f.at(u + s * 0.32, o + a, 5.0), f.at(u, o + a * 0.7, 6.05), 0.03, of('boards', OLD), 4); mesh.bar(f.at(u - 0.16, o + a, 5.5), f.at(u + 0.16, o + a, 5.5), 0.022, of('boards', OLD), 4); }
  if (near) { mesh.bar(f.at(-0.05, 0.6, 5.0), f.at(0.38, 0.12, 6.75), 0.017, RUST, 6); mesh.bar(f.at(0.2, 0.6, 5.75), f.at(0.52, 0.12, 6.6), 0.02, RUST, 6); mesh.bar(f.at(-1.0, -9.2, 5.2), f.at(-0.12, -8.8, 7.1), 0.035, of('boards', 0x7c7a5f), 5); }
  m.box(f, 0.62, 1.05, 0.12, 0.17, 5.78, 6.42, timber(f, 0x9d9c90, 'y', 2)); m.box(f, 0.98, 1.06, 0.17, 0.23, 5.76, 6.4, timber(f, 0xa29a74, 'y', 5));
}
// The big boat on her trailer under green netting tied down with rope, south-west of the doors: the net, its ropes, the tyres and the frame; what lies under it is not shown.
function netted(m, near) {
  const { mesh } = m, g = new Frame(-2272.7, 1684.35, -6.4, 1.6), long = 6.6, NET = [0x2f8272, 0x31897a, 0x2c7a6b, 0x368f80, 0x2e7f77], U = near ? 18 : m.level < 1 ? 3 : 8, V = near ? 20 : m.level < 1 ? 5 : 10, y0 = 5.62;
  const P = (i, j) => { const t = i / U, a = (j / V) * Math.PI, u = long * t + 0.12 * Math.sin(j * 1.3), bow = Math.max(0, (t - 0.72) / 0.28), stern = Math.max(0, (0.12 - t) / 0.12), w = 1.22 * (1 - bow ** 2 * 0.86) * (1 - 0.35 * stern), low = y0 + 0.95 + 0.35 * bow - 0.16 * chance(i * 3.1 + (j < V / 2 ? 0 : 9)), top = y0 + 2.9 + 1.1 * t ** 1.3 + 0.12 * Math.sin(t * 9) - 0.5 * stern, c = Math.cos(a), s = Math.sin(a), q = near ? 0.05 * (chance(i * 7 + j * 3) - 0.5) : 0; return [u, c * w * (1 - 0.16 * s) + q, low + (top - low) * s ** 0.62 + q]; };
  for (let i = 0; i < U; i++) for (let j = 0; j < V; j++) { const a = P(i, j), b = P(i + 1, j), c = P(i + 1, j + 1), d = P(i, j + 1), t = ((j + 0.5) / V) * Math.PI, look = of('concrete', NET[Math.floor(chance(i * 5 + j * 11) * 5)]), out = [0, Math.cos(t), Math.sin(t)]; if (!near) m.flat(g, [a, b, c, d], out, look); else { m.flat(g, [a, b, c], out, look); m.flat(g, [a, c, d], out, look); } }
  for (const i of [0, U]) m.flat(g, Array.from({ length: V + 1 }, (_, j) => P(i, j)), [i ? 1 : -1, 0, 0], of('concrete', NET[i ? 4 : 2]));
  if (!near && m.level < 2) return;
  const HULL = gloss(0x34424a); m.box(g, 0.5, long - 1.2, -0.75, 0.75, y0 + 0.75, y0 + 1.3, HULL, { under: true, back: true }); m.box(g, 0.2, long - 0.6, -0.08, 0.08, y0 + 0.5, y0 + 0.78, of('boards', 0x5a5145), { under: true, back: true });
  for (const u of [1.6, 4.6]) { m.box(g, u - 0.07, u + 0.07, -1.0, 1.0, y0 + 0.36, y0 + 0.5, RUST, { under: true, back: true }); for (const o of [-0.95, 0.95]) { m.box(g, u - 0.06, u + 0.06, o - 0.05, o + 0.05, y0 + 0.45, y0 + 1.5, of('boards', 0x6b6252), { back: true }); wheel(m, g, u + 0.45, o, y0 + 0.02, 0.48, 0.3, near); } }
  for (const u of [0.9, 2.4, 3.9, 5.3]) { const i = Math.round((u / long) * U); let q = null; for (let j = 0; j <= V; j++) { const p = P(i, j), e = [p[0], p[1] * 1.012 + 0.012 * Math.sign(p[1]), p[2] + 0.012]; if (q) mesh.bar(g.at(...q), g.at(...e), 0.011, of('concrete', 0xb9b09a), 4); q = e; } }
}
function wheel(m, g, u, o, y, r, w, near) { // standing on its tread, its axle across g
  const n = near ? 22 : 10, T = of('render', 0x211f1c), at = (i, R, d) => { const t = (i / n) * 6.2832; return [u + R * Math.cos(t), o + d, y + r + R * Math.sin(t)]; };
  for (let i = 0; i < n; i++) { const t = ((i + 0.5) / n) * 6.2832, k = i % 2 ? 0.985 : 1; m.flat(g, [at(i, r * k, -w / 2), at(i + 1, r * k, -w / 2), at(i + 1, r * k, w / 2), at(i, r * k, w / 2)], [Math.cos(t), 0, Math.sin(t)], T); for (const s of [-1, 1]) { m.flat(g, [at(i, r, (s * w) / 2), at(i + 1, r, (s * w) / 2), at(i + 1, r * 0.55, s * w * 0.46), at(i, r * 0.55, s * w * 0.46)], [0, s, 0], T); m.flat(g, [at(i, r * 0.55, s * w * 0.4), at(i + 1, r * 0.55, s * w * 0.4), [u, o + s * w * 0.3, y + r]], [0, s, 0], RUST); } }
}
export const LIFEBOAT_STATION = { 234155724: lifeboatStation };
