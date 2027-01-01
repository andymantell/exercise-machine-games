// St Martin's Stores and Post Office, Higher Town, as it stood in 2011 (P36, solved with P54 from the air and the laser survey): a long low shop of painted boards in two parts under felt roofs, the red part with the
// roller shutter, the shop door and the post office sign, the grey-brown part beyond it standing 0.9 m back, its two windows full of notices. With what stood before it: the letter box, two red signs, the bench, the telegraph pole.
// Read off P36: the front and the gable to the south-east. Judged: the back and the far end, which no photograph shows, drawn as plain boards without windows; what the notices say.
// f runs along the front from the red gable to the grey end, o out towards the lane; heights are above mean sea level, and the yard before the wall lies at 32.57.
import { block } from '../kit.js';
import { Frame, lin } from '../parts.js';
import { gloss, of, outward } from '../kit/basics.js';
import { heatPump, letterBoxOnPost, ovalSign, slackWire, steppedPole } from '../kit/fittings.js';
import { litterBin, seat, swingSign } from '../kit/furniture.js';
import { plant } from '../garden.js';
import { bargeLine } from '../kit/roofs.js';
import { tonedBoards } from '../kit/walls.js';
import { rollerShutter, windowPapers } from '../kit/windows.js';
import { lattice } from '../kit/yardwalls.js';
import { pipe } from '../kit.js';
import own from './own.gen.js';

const RED = 0x74342c, GREY = 0x5a5354, TRIM = gloss(0xc9cac6), FRAME = gloss(0xeeefeb), SHUTTER = gloss(0x8e2f30, 'red', 150), SIGNRED = gloss(0xa81a2a, 'red'), FELT = of('concrete', 0x6f7d80), SEAM = lin(0x5b686b), DARK = gloss(0x25282a, 'black', 200), CONCRETE = of('concrete', 0x86827a), STONE = of('rubble', 0x4f4a44);
const PAPER = 0xe6e8ea, INK = 0x6a6e78, GREEN = 0x6cc22c;
const L = 9.16, W = 15.07, S = -0.91, B = -10.38, YARD = 32.0, V = 0.28;
// The two roofs: where the ridge and the eaves are, as their top faces were measured.
const R = { mid: -5.085, top: 36.4, front: [V, 35.45], back: [B - V, 35.34] }, G = { mid: -5.72, top: 36.16, front: [S + V, 35.34], back: [B - V, 35.34] };
const on = ({ mid, top, front, back }) => (o) => { const e = o > mid ? front : back; return top - ((top - e[1]) * Math.abs(o - mid)) / Math.abs(e[0] - mid); };
const light = (u0, u1, y0, y1, split, vent, more) => ({ u0, u1, y0, y1, style: { split, vent, curtains: false }, make: 'casement', paint: FRAME, frame: 0.085, deep: 0.05, ajar: false, sill: false, ...more });

// A roof in long sheets of felt, laid along it, over a dark edge, with a white board under each eave.
function felted(m, f, u0, u1, r) {
  const y = on(r), T = 0.05, fine = m.level > 1;
  m.roof(f, { u0, u1, mid: r.mid, ridge: r.top - T, front: [r.front[0], r.front[1] - T], back: [r.back[0], r.back[1] - T], cover: FELT, eaves: 0, gutter: false, tiles: null });
  if (!fine) return; for (const s of [1, -1]) { const e = (s > 0 ? r.front : r.back)[0], long = Math.abs(e - r.mid), fall = (r.top - (s > 0 ? r.front : r.back)[1]) / long; for (let d = 0.9, i = 0; d < long - 0.2; d += 0.95, i++) { const o = (k) => r.mid + s * k, lip = 0.05; m.flat(f, [[u0, o(d), y(o(d)) + 0.008], [u1, o(d), y(o(d)) + 0.008], [u1, o(d + lip), y(o(d + lip)) + 0.004], [u0, o(d + lip), y(o(d + lip)) + 0.004]], [0, s * fall, 1], { ...FELT, color: SEAM }); } }
}

function shop(m) {
  const f = new Frame(2867.472, -5549.704, -0.4695, -0.8829), some = m.level > 0.5, fine = m.level > 1, near = m.level > 2, box = (...p) => m.box(f, ...p, { under: true }), red = on(R), grey = on(G), paint = (hex, seed) => ({ hex, seed, wide: 0.15, vary: 0.13 });
  // the red part: shutter, two windows and the door
  const way = { u0: 0.38, u1: 2.72, y0: 32.55, y1: 34.72 }, first = light(3.72, 5.44, 33.55, 34.93, [0.63], [0, 0.74]), second = light(7.3, 8.95, 33.57, 34.95, [0.62], [0, 0.74]), door = { u0: 5.53, u1: 7.2, y0: 32.72, y1: 34.73, style: { split: [0.5], vent: [0.42, 0.42], curtains: false }, make: 'casement', paint: FRAME, frame: 0.12, ajar: false, sill: false, deep: 0.05 };
  tonedBoards(m, f, { u0: 0, u1: L, y0: YARD, top: red(0) - 0.05, holes: [{ ...way, style: null, deep: 0.12, sill: false }, first, door, second], ...paint(RED, 3) });
  rollerShutter(m, f, { ...way, deep: 0.07, look: SHUTTER, slat: 0.085 }); box(way.u0 - 0.03, way.u1 + 0.04, -0.01, 0.05, way.y1, way.y1 + 0.055, TRIM);
  if (fine) { m.box(f, 6.43, 6.45, 0, 0.07, 33.55, 33.72, DARK, { back: true }); box(1.42, 1.58, -0.08, -0.03, 33.39, 33.42, DARK); box(door.u0 - 0.02, door.u1, -0.02, 0.035, door.y1, 34.94, of('boards', 0x6f7274)); for (const h of [first, second]) box(h.u0 - 0.03, h.u1 + 0.03, 0, 0.075, h.y0 - 0.05, h.y0, FRAME); }
  ovalSign(m, f, 3.21, 0.02, 34.66, [0.68, 0.49], { face: gloss(0xb8432a, 'red'), rim: gloss(0x9a7f4a), ink: gloss(0xd9a83a), words: [['post', 0.02, 0.1], ['office', -0.13, 0.1]] });
  windowPapers(m, f, 0.004, [[3.8, 4.77, 34.33, 34.86, 0xb9b8a4], [3.81, 4.05, 33.63, 34.0, PAPER, INK], [4.09, 4.33, 33.63, 34.0, GREEN], [4.38, 4.55, 33.63, 33.72, 0x8a3f6a], [4.4, 4.74, 33.72, 33.8, 0xa9adb8], [4.52, 4.73, 33.8, 33.9, 0x4a4f80], [4.9, 5.1, 33.63, 33.69, 0xb9bcc0], [5.15, 5.37, 33.63, 33.96, PAPER, INK], [5.15, 5.37, 33.98, 34.32, PAPER, INK],
    [7.38, 8.26, 33.65, 34.88, 0x8a5b34], [8.39, 8.89, 33.65, 34.56, 0x6e4a2e], [7.72, 8.27, 34.1, 34.43, PAPER, INK], [7.58, 7.72, 34.12, 34.36, 0xc9ccd0], [7.4, 7.84, 33.65, 33.9, 0xd9dcdf, INK], [8.42, 8.88, 33.74, 34.07, PAPER, INK]]);
  windowPapers(m, f, 0.032, [[4.9, 5.36, 34.72, 34.85, 0xaaa996], [8.42, 8.88, 34.74, 34.87, 0x6e4a2e], [5.78, 6.03, 34.33, 34.41, 0xaecbe6], [6.52, 6.72, 34.38, 34.6, 0x8c93a6, INK], [6.52, 6.72, 34.16, 34.32, GREEN], [6.85, 7.06, 34.05, 34.6, PAPER, INK], [6.52, 6.72, 33.72, 34.0, 0xd5cfd6, INK], [6.9, 7.06, 33.72, 33.93, 0xcfc4c8, INK]]);
  // the grey part, and the red one's end that stands out before it and above its roof
  const notes = [light(10.0, 11.5, 33.66, 35.0, [0.5], [0, 0]), light(11.72, 13.25, 33.66, 35.0, [0.5], [0, 0])]; tonedBoards(m, f, { u0: L, u1: W, o: S, y0: YARD, top: grey(S) - 0.05, holes: notes, hex: GREY, seed: 8, vary: 0.24 });
  if (fine) for (const h of notes) box(h.u0 - 0.04, h.u1 + 0.04, S, S + 0.08, h.y0 - 0.06, h.y0, FRAME);
  if (near) { // the notices: sheets in rows, no two rows alike, a few coloured ones among them
    const sheets = [], odd = [0xe6d43c, 0x3f5aa8, 0x9c2f4a, 0xc9d8ea], add = (u0, u1, n, cols, k0) => { const w = (u1 - u0) / cols, h = 1.16 / n; for (let c = 0; c < cols; c++) for (let r = 0; r < n; r++) { const k = k0 + c * 5 + r * 3; if (k % 7 === 2) continue; const colour = k % 6 === 4 ? odd[k % 4] : [PAPER, 0xdfe6ea, 0xeeece4][k % 3], a = u0 + w * c + 0.015 + 0.02 * ((k * 7) % 3), y = 33.75 + h * r + 0.01 * (k % 3); sheets.push([a, Math.min(u0 + w * (c + 1) - 0.01, a + w * (k % 4 === 1 ? 0.72 : 0.9)), y, y + h * (k % 5 === 1 ? 0.7 : 0.88), colour, colour === PAPER || k % 3 ? INK : undefined]); } };
    sheets.push([10.16, 10.36, 34.62, 34.92, PAPER, INK], [10.16, 10.5, 34.2, 34.48, PAPER, INK], [10.34, 10.5, 33.84, 34.14, PAPER, INK]); add(10.82, 11.42, 4, 3, 1); add(11.82, 12.42, 4, 3, 4); add(12.72, 12.98, 3, 1, 9); windowPapers(m, f, S + 0.004, sheets);
  }
  box(L, W, S, S + 0.06, YARD, 32.6, STONE);
  const step = f.across(L, 0, 1); tonedBoards(m, step, { u0: 0, u1: -S + 0.05, y0: YARD, top: red(S) - 0.05, ...paint(RED, 5) }); m.wall(step, { u0: -S, u1: -B, y0: 34.9, top: [[-S, red(S) - 0.05], [-R.mid, R.top - 0.05], [-B, red(B) - 0.05]], look: of('boards', RED) });
  // the gable to the south-east: a white window, a boarded one, and the shop's cooling plant on a shelf over them
  const { g } = outward(f, 0, -1), side = light(-8.1, -5.9, 34.15, 34.87, [0.48], [0, 0], { paint: gloss(0xb9bfc2) }); tonedBoards(m, g, { u0: B, u1: 0, y0: YARD, top: [[B, red(B) - 0.05], [R.mid, R.top - 0.05], [0, red(0) - 0.05]], holes: [side], ...paint(RED, 11) });
  if (some) { m.box(g, -4.85, -2.7, 0, 0.03, 34.12, 34.87, of('boards', 0x7d7671), { under: true }); m.box(g, -5.5, -3.2, 0, 0.47, 35.17, 35.21, of('boards', 0xb9a890), { under: true, back: true }); }
  if (fine) {
    windowPapers(m, g, 0.004, [[-8.0, -7.2, 34.25, 34.8, 0xc9cfd2], [-6.55, -6.0, 34.4, 34.8, 0xb5bcc0]]);
    heatPump(m, g, -4.87, 0.08, 35.2, { w: 0.98, high: 0.5, deep: 0.32 });
    for (const u of [-3.78, -3.32]) m.box(g, u - 0.03, u + 0.03, 0.03, 0.09, 35.21, 35.58, TRIM, { back: true }); for (const u of [-5.1, -3.6]) { m.box(g, u - 0.03, u + 0.03, 0, 0.42, 35.1, 35.17, DARK, { under: true, back: true }); m.mesh.bar(g.at(u, 0.03, 34.86), g.at(u, 0.38, 35.12), 0.02, DARK, 4); } m.box(g, -4.2, -3.2, 0, 0.1, 34.92, 35.1, of('boards', 0x4b423c), { under: true });
  }
  // the far end and the back: plain boards
  const end = outward(f, W, 1).g, e = (o) => (end.at(1, 0, 0)[0] - end.at(0, 0, 0)[0]) * f.n[0] + (end.at(1, 0, 0)[2] - end.at(0, 0, 0)[2]) * f.n[1] > 0 ? o : -o; tonedBoards(m, end, { u0: e(S), u1: e(B), y0: YARD, top: [[e(S), grey(S) - 0.05], [e(G.mid), G.top - 0.05], [e(B), grey(B) - 0.05]], hex: GREY, seed: 21, vary: 0.24 });
  const back = f.back(0, 0); tonedBoards(m, back, { u0: -W, u1: -L, o: -B, y0: YARD, top: grey(B) - 0.05, hex: GREY, seed: 25, vary: 0.24 }); tonedBoards(m, back, { u0: -L, u1: 0, o: -B, y0: YARD, top: red(B) - 0.05, ...paint(RED, 29) });
  // the roofs, their white boards and gutters
  felted(m, f, L - 0.2, W + 0.2, G); felted(m, f, -0.16, L + 0.18, R);
  if (some) {
    const eave = (u0, u1, o, y, s) => { const a = Math.min(o, o - s * 0.05), b = Math.max(o, o - s * 0.05); box(u0, u1, a, b, y - 0.2, y - 0.05, TRIM); if (fine) box(u0 - 0.02, u1 + 0.02, s > 0 ? o : o - 0.1, s > 0 ? o + 0.1 : o, y - 0.17, y - 0.07, TRIM); };
    eave(-0.16, L + 0.18, V, R.front[1], 1); eave(L + 0.02, W + 0.2, S + V, G.front[1], 1); eave(-0.16, L, B - V, R.back[1], -1); eave(L, W + 0.2, B - V, G.back[1], -1);
    for (const [h, r, at, k] of [[g, R, 0.17, (o) => o], [end, G, 0.21, e]]) { const line = [r.back, [r.mid, r.top], r.front].map(([o, y]) => [k(o), y - 0.045]).sort((p, q) => p[0] - q[0]); bargeLine(m, h, line, at, 0.13, TRIM); if (fine) bargeLine(m, h, line.map(([u, y]) => [u, y + 0.05]), at + 0.015, 0.06, DARK); }
    bargeLine(m, step, [[0 - V, R.front[1] - 0.045], [-R.mid, R.top - 0.045], [-R.back[0], R.back[1] - 0.045]], 0.19, 0.1, DARK);
  }
  if (near) { m.box(g, 0.02, V + 0.02, 0.1, 0.19, R.front[1] - 0.3, R.front[1] - 0.1, TRIM, { under: true, back: true }); pipe(m, f, -0.03, 0.02, 32.6, 35.28, TRIM, V + 0.05); pipe(m, f, W - 0.02, S, 32.3, 35.17, DARK, S + V + 0.05); }
}

// What stands before it.
function yard(m) {
  const f = new Frame(2867.472, -5549.704, -0.4695, -0.8829), fine = m.level > 1;
  // the concrete ramp up to the door
  if (m.level > 0.5) { const P = [[5.35, 0, 32.72], [7.9, 0, 32.72], [7.9, 0.5, 32.72], [5.35, 0.5, 32.72]], Q = [[5.35, 1.5, 32.5], [7.9, 1.5, 32.5]]; m.flat(f, P, [0, 0, 1], CONCRETE); m.flat(f, [P[3], P[2], Q[1], Q[0]], [0, 0.2, 1], CONCRETE); for (const [u, s] of [[5.35, -1], [7.9, 1]]) m.flat(f, [[u, 0, 32.3], [u, 0, 32.72], [u, 0.5, 32.72], [u, 1.5, 32.5], [u, 1.5, 32.3]], [s, 0, 0], CONCRETE); }
  letterBoxOnPost(m, f, 2.92, 0.95, 32.58, { foot: 33.41, head: 34.0 });
  swingSign(m, f, 0.27, 0.9, 32.57, { frame: SIGNRED, paper: 0xc3c6bf, turn: -0.12, bands: [[0.95, 0.72, 0.62, 0xb8263a], [0.42, 0.44, 0.1, 0xa9c48a], [0.3, 0.36, 0.05, 0xd8dccb], [0.2, 0.3, 0.02, 0xb9414a], [0.0, 0.18, 0.2, 0xc9b26a]] });
  litterBin(m, f, 8.62, 0.5, 32.57, { wide: 0.32, high: 0.86, look: SIGNRED });
  if (fine) { const h = Object.create(f); h.at = (u, o, y) => f.at(u, o - (y - 32.6) * 0.22, y); lattice(m, h, 0.03, 0.36, 32.95, 33.55, 0.22, 0.12, gloss(0x9c2f38, 'red')); }
  if (m.level > 2) { const c = Object.create(f); c.at = (u, o, y) => f.at(u, o - (y - 32.72) * 0.25, y); m.box(c, 6.5, 6.98, 0.2, 0.215, 32.73, 33.16, gloss(0xe4e2dc), { back: true, under: true }); windowPapers(m, c, 0.217, [[6.5, 6.98, 32.74, 33.15, 0xe4e2dc, 0x3a3634]]); }
  seat(m, f, 11.05, -0.45, 32.57, { wide: 1.28, wood: 0x4f3429, back: 0.86 });
  const foot = [11.6, 0.35], head = [11.6, 0.4, 38.02]; steppedPole(m, f, ...foot, 32.5, head, { r: 0.12, steps: 2.3, hex: 0x6f675a });
  if (fine) { block(m, f, head[0] - 0.09, head[0] + 0.09, head[1] + 0.09, head[1] + 0.2, head[2] - 0.55, head[2] - 0.25, DARK, { back: true }); slackWire(m, f.at(head[0], head[1], head[2] - 0.15), f.at(L, R.mid, R.top + 0.02), 0.12); }
  plant(m.mesh, own.gardens.martinsstores ?? [], m.level);
}

export const MARTINS_STORES = { 233563481: (mesh, level, b, Maker) => { const m = new Maker(mesh, level); shop(m); yard(m); } };
