// The long shed in the field behind Launceston Close, Old Town, St Mary's (OpenStreetMap 233166474), its walls of level grey boards under grey cement sheets with twenty small lights in two rows, and the builder's yard before it.
// Read from P701, which looks at its long south-east front from the field gate; the back, the far end and the cross wing behind are the map's and the laser survey's, their openings judged.
// S: u runs along the front from its south-west end, o out to the field. Heights are above mean sea level.
import { built, gloss, of } from '../kit/basics.js';
import { corrugated } from '../kit.js';
import { lin } from '../looks.js';
import { Frame } from '../parts.js';
import { levelBoards } from '../kit/walls.js';
import { casement } from '../kit/windows.js';
import { raisedLights } from '../kit/roofs.js';
import { pallets, plasticBarrier, sheetedHeap } from '../kit/quayside.js';
import { concretePostFence } from '../kit/yardwalls.js';
import { waterButt } from '../kit/fittings.js';
import { grow } from '../kit/planting.js';

export const S = new Frame(1520.56, -200.0, 0.8176, -0.5758);
const Y = 4.67, LONG = 23.1, D = 10.8, MID = -7, TOP = Y + 5.25, EAVE = Y + 2.25, EDGE = 0.13, K = (TOP - EAVE) / (EDGE - MID), at = (o) => TOP - K * Math.abs(o - MID), FOOT = Y - 0.6;
const BOARD = of('boards', 0xa09a90), POST = of('boards', 0x4b443c), FRAME = gloss(0x77736b, 'grey'), PALE = gloss(0xe2e0d8), DARK = of('render', 0x171614), SHEET = of('concrete', 0x675e57), OLD = { from: 0.97, color: lin(0xa39a80), all: 0.3 }, VERGE = of('render', 0xb5b2aa);
const lights = (from, step) => Array.from({ length: 10 }, (_, k) => [from + step * k, from + step * k + 0.65]), ROWS = [...lights(0.75, 1.07), ...lights(12.05, 1.05)];
const pane = (a, b, c, d, split, paint = FRAME) => casement(a, b, Y + c, Y + d, { split, vent: [] }, { paint, deep: 0.06, frame: 0.035 }), turned = (list) => list.map((h) => ({ ...h, u0: -h.u1, u1: -h.u0 }));

function shed(m) {
  const f = S, some = m.level > 0.5, fine = m.level > 1, near = m.level > 2, L = f.across(0, 0, -1), R = f.across(LONG, 0, 1), W = f.back(0, 0), head = EAVE - 0.03, line = [[-D, at(-D)], [MID, TOP], [0, at(0)]].map(([o, h]) => [o, h - 0.06]), other = line.map(([o, h]) => [-o, h]).reverse();
  const front = [pane(1.0, 2.7, 1.2, 2.0, [0.47], PALE), pane(3.95, 5.7, 1.2, 2.0, [0.5]), pane(6.95, 8.7, 1.2, 2.0, [0.5]), pane(10.0, 11.8, 1.2, 2.0, [0.5]), pane(13.2, 15.0, 1.2, 2.0, [0.5]), { u0: 16.7, u1: 18.3, y0: Y + 0.05, y1: Y + 2.02, style: null, deep: 0.5, sill: false }, pane(18.9, 21.2, 1.05, 1.85, [0.33, 0.67])], holes = some ? front : [];
  levelBoards(m, f, { u0: 0, u1: LONG, y0: FOOT, y1: head, holes, look: BOARD, high: 0.17, seed: 3, vary: 0.3 }); m.flat(f, [[16.6, -0.5, FOOT], [18.4, -0.5, FOOT], [18.4, -0.5, head], [16.6, -0.5, head]], [0, 1, 0], DARK);
  if (some) for (const u of [0.05, 0.85, 3.85, 6.8, 9.9, 12.8, 16.6, 18.4, 22.95]) m.box(f, u - 0.06, u + 0.06, 0, 0.05, FOOT, head, POST); if (fine) for (const [u, w] of [[1.07, 1.72], [1.87, 2.63]]) m.box(f, u, w, -0.03, -0.01, Y + 1.25, Y + 1.58, of('render', 0xc98243));
  const ends = some ? [{ u0: -6.6, u1: -4.4, y0: Y + 0.05, y1: Y + 2.3, style: 'door', leaf: 'boards', paint: gloss(0x7b766c, 'grey'), sill: false, deep: 0.06 }] : []; levelBoards(m, L, { u0: -D, u1: 0, y0: FOOT, y1: TOP, top: line, holes: ends, look: BOARD, high: 0.17, seed: 11, vary: 0.3 }); levelBoards(m, R, { u0: 0, u1: D, y0: FOOT, y1: TOP, top: other, look: BOARD, high: 0.17, seed: 12, vary: 0.3 });
  const rear = some ? turned([pane(2, 3.7, 1.2, 2.0, [0.5]), pane(4.6, 6.3, 1.2, 2.0, [0.5]), pane(18, 19.7, 1.2, 2.0, [0.5])]) : []; levelBoards(m, W, { u0: -LONG, u1: 0, o: D, y0: FOOT, y1: at(-D) - 0.05, holes: rear, look: BOARD, high: 0.17, seed: 13, vary: 0.3 });
  // the roof of wide-waved sheets in two lengths a slope, lichen along its foot and ridge, its edge boards pale
  const a = -0.14, b = LONG + 0.14; corrugated(m, f, { u0: a, u1: b, o0: MID, y0: TOP, o1: EDGE, y1: EAVE }, SHEET, { pitch: 0.146, deep: 0.05, seed: 2, vary: 0.22, grown: OLD }); corrugated(m, f, { u0: a, u1: b, o0: MID, y0: TOP, o1: -D - 0.13, y1: at(-D - 0.13) }, SHEET, { pitch: 0.146, deep: 0.05, seed: 5, vary: 0.22, grown: OLD });
  m.box(f, a, b, MID - 0.16, MID + 0.16, TOP - 0.03, TOP + 0.09, of('concrete', 0x837a62), { back: true }); if (some) for (const [g, l] of [[L, line], [R, other]]) for (let i = 1; i < 3; i++) { const [p, q] = l[i - 1], [r, s] = l[i]; m.flat(g, [[p, 0.15, q - 0.12], [r, 0.15, s - 0.12], [r, 0.15, s + 0.1], [p, 0.15, q + 0.1]], [0, 1, 0], VERGE); }
  const on = (d) => [EDGE - d * 0.922, EAVE + d * 0.388]; raisedLights(m, f, { at: m.level < 1 ? [[0.75, 11.03], [12.05, 22.15]] : ROWS, top: on(4.1), foot: on(2.95), dull: m.level < 1 ? [] : [1, 2] });
  wing(m, some);
  if (some) yard(m, fine, near); else { m.box(S, -13.7, -0.1, -2.67, -2.38, Y - 0.1, Y + 2.0, of('boards', 0xaaa59c), { back: true }); m.box(S, 8.4, 12.1, 1.1, 2.1, Y, Y + 1.15, BLOCK, { back: true }); m.box(S, 1.8, 3.9, 0.1, 1.5, Y, Y + 1.1, of('render', 0x6d6c69), { back: true }); m.box(S, -8.8, -4.9, 0.3, 1.4, Y + 0.7, Y + 1.77, POST, { back: true, under: true }); m.box(S, -4.5, -0.1, 0.5, 2.5, Y, Y + 0.95, of('render', 0x6b5a55), { back: true }); m.box(S, 6.7, 8.3, 0.9, 2.1, Y, Y + 0.8, BLUE, { back: true }); }
}
// the cross wing behind: lower, its ridge running back from the shed
function wing(m, some) {
  const f = S, a = 7.3, b = 16.7, mid = 12, far = -19.3, top = Y + 3.2, eave = Y + 2.55, k = (top - eave) / (b - mid), L = f.across(a, 0, -1), R = f.across(b, 0, 1), W = f.back(0, 0), G = f.across(mid, 0, -1), H = f.across(mid, 0, 1), from = -D + 0.05;
  levelBoards(m, L, { u0: far, u1: from, y0: FOOT, y1: eave - 0.04, holes: some ? [pane(-17.5, -15.8, 1.2, 2.0, [0.5]), pane(-14.4, -12.7, 1.2, 2.0, [0.5])] : [], look: BOARD, high: 0.17, seed: 21, vary: 0.3 }); levelBoards(m, R, { u0: -from, u1: -far, y0: FOOT, y1: eave - 0.04, holes: some ? [pane(13, 14.7, 1.2, 2.0, [0.5])] : [], look: BOARD, high: 0.17, seed: 22, vary: 0.3 });
  levelBoards(m, W, { u0: -b, u1: -a, o: -far, y0: FOOT, y1: top, top: [[-b, eave - 0.05], [-mid, top - 0.05], [-a, eave - 0.05]], holes: some ? [{ u0: -13.2, u1: -10.8, y0: Y + 0.05, y1: Y + 2.3, style: 'door', leaf: 'boards', paint: gloss(0x7b766c, 'grey'), sill: false, deep: 0.06 }] : [], look: BOARD, high: 0.17, seed: 23, vary: 0.3 });
  const e = b - mid + 0.13, y1 = top - k * e; corrugated(m, G, { u0: far - 0.13, u1: from - 0.1, o0: 0, y0: top, o1: e, y1 }, SHEET, { pitch: 0.146, deep: 0.05, seed: 7, vary: 0.22, grown: OLD }); corrugated(m, H, { u0: -from + 0.1, u1: -far + 0.13, o0: 0, y0: top, o1: e, y1 }, SHEET, { pitch: 0.146, deep: 0.05, seed: 8, vary: 0.22, grown: OLD });
  m.box(f, mid - 0.16, mid + 0.16, far - 0.13, from, top - 0.03, top + 0.09, of('concrete', 0x837a62), { back: true, under: true });
}
// What a builder keeps before the shed (P701): stacks of blocks and pallets, sheets of ply, barriers, heaps under blue and black covers.
const BLOCK = of('concrete', 0xa9a59c), TIMBER = of('boards', 0xb3aa98), BLUE = of('render', 0x2f74b5), PIPE = gloss(0x2c7cc4, 'blue'), RUST = of('concrete', 0x4e2f25), HOSE = gloss(0x1d1e20, 'black');
function yard(m, fine, near) {
  const f = S, y = Y - 0.02, lean = (u, w, h, hex, turn = 0) => m.flat(f, [[u, 0.55 + turn, y], [u + w, 0.6, y], [u + w, 0.14, y + h], [u, 0.12, y + h]], [0, 1, 0.3], of('boards', hex));
  sheetedHeap(m, f, 2.45, 1.0, y, { l: 1.5, w: 1.2, high: 1.1, seed: 4 }); [[3.05, 0.55, 1.75, 0xa3a29c], [3.35, 0.5, 1.7, 0x8f908c], [3.65, 0.45, 1.3, 0xb5b0a4]].forEach(([u, w, h, c], i) => lean(u, w, h, c, i * 0.05));
  sheetedHeap(m, f, 7.5, 1.5, y, { l: 1.7, w: 1.2, high: 0.95, look: BLUE, seed: 9 }); sheetedHeap(m, f, 5.2, 1.3, y, { l: 1.3, w: 1.0, high: 0.75, look: of('render', 0x9b9890), seed: 2 }); sheetedHeap(m, f, -6.2, 2.0, y, { l: 1.4, w: 1.0, high: 0.6, look: of('render', 0x2f7a52), seed: 5 }); sheetedHeap(m, f, -3.4, 2.4, y, { l: 2.1, w: 1.3, high: 0.85, look: of('render', 0x4d5458), seed: 7 });
  for (const [u, o, t] of [[-0.75, 1.5, 0.2], [-0.8, 1.85, 0.1], [-0.65, 2.2, 0.28]]) plasticBarrier(m, f, u, o, y, { turn: t, wide: 1.35, high: 1.15 });
  for (const [u, o] of [[0.55, 1.6], [1.35, 1.5]]) if (fine) for (const h of [0.12, 0.42, 0.72]) for (const s of [-0.35, 0.35]) { m.mesh.bar(f.at(u - 0.36, o + s, y + h), f.at(u + 0.36, o + s, y + h), 0.022, RUST, 5); if (h < 0.2) for (const e of [-0.36, 0.36]) m.mesh.bar(f.at(u + e, o + s, y), f.at(u + e, o + s, y + 0.85), 0.022, RUST, 5); } // steel frames gone to rust
  for (const [u, o, r, h] of [[-1.75, 0.9, 0.4, 0.95], [-2.6, 0.8, 0.42, 1.0], [-3.9, 1.0, 0.36, 1.1]]) waterButt(m, f, u, o, y, { high: h, r, look: of('render', 0x6c7175) });
  // an open rack of posts and planks with tubs and timber on it
  for (const u of [-8.6, -6.9, -5.1]) for (const o of [0.4, 1.3]) m.box(f, u - 0.05, u + 0.05, o - 0.05, o + 0.05, y - 0.2, y + 1.75, POST, { back: true }); for (const [h, l] of [[0.75, POST], [1.7, POST]]) m.box(f, -8.8, -4.9, 0.3, 1.4, y + h, y + h + 0.07, l, { back: true, under: true }); if (fine) for (const [u, w, h, c] of [[-8.2, 0.8, 0.45, 0xd9dcdd], [-7.3, 0.6, 0.4, 0x3d6fa8], [-6.4, 0.7, 0.42, 0xe2e0d6], [-5.6, 0.55, 0.36, 0x7f9fc2]]) m.box(f, u - w / 2, u + w / 2, 0.5, 1.15, y + 0.82, y + 0.82 + h, gloss(c), { back: true });
  pallets(m, f, 11.3, 1.5, y, { high: 6, l: 1.5, seed: 3, paints: [0xa9a195, 0x2b2b2d, 0x9b9184] }); if (fine) for (const [u, h] of [[11.0, 0], [11.65, 0], [11.2, 0.27]]) m.box(f, u - 0.3, u + 0.3, 1.2, 1.7, y + 0.87 + h, y + 1.12 + h, gloss(0xc4472f, 'red', 150), { back: true });
  // blocks in their bands, two stacks, each a pallet's load
  for (const [u, o, rows] of [[8.85, 1.6, 5], [9.82, 1.6, 5]]) for (let j = 0; j < rows; j++) { if (!near) { if (!j) m.box(f, u - 0.46, u + 0.46, o - 0.45, o + 0.45, y, y + 0.1 + rows * 0.22, BLOCK, { back: true }); continue; } for (let i = 0; i < 2; i++) for (let k = 0; k < 4; k++) m.box(f, u - 0.45 + i * 0.455, u - 0.005 + i * 0.455, o - 0.45 + k * 0.226, o - 0.235 + k * 0.226, y + 0.1 + j * 0.218, y + 0.314 + j * 0.218, { ...BLOCK, color: BLOCK.color.map((v) => v * (0.85 + 0.09 * ((i * 3 + k * 5 + j * 7) % 4))) }, { back: true }); }
  if (fine) { for (let i = 0; i < 4; i++) m.mesh.bar(f.at(6.0, 2.35 + i * 0.1, y + 0.06 + (i % 2) * 0.03), f.at(8.4, 2.25 + i * 0.12, y + 0.06), 0.045, PIPE, near ? 8 : 5); let last = null; for (let i = 0; i <= 12; i++) { const t = (Math.PI * i) / 12, p = f.at(6.2 - Math.cos(t) * 0.7, 1.8, y + Math.sin(t) * 1.35); if (last) m.mesh.bar(last, p, 0.075, HOSE, 7); last = p; } }
  waterButt(m, f, 17.2, 1.2, y, { high: 1.15, r: 0.5 }); concretePostFence(m, f, [0, 1.7, 3.4, 5.1, 6.8, 8.5, 10.2, 11.9, 13.6].map((u) => [-u - 0.1, -2.4 - u * 0.02, y - 0.1, y + 2.05]), { gravel: 0.3, tones: [0xb3aea5, 0xaaa59c, 0xbcb7ae, 0xa49f95] });
  const P = (x, z, h) => [x, h, z]; m.mesh.bar(P(1524.8, -196, Y + 0.06), P(1532.6, -200.7, Y + 0.06), 0.09, TIMBER, near ? 6 : 4);
  grow(m, 'longshed');
}
export const LONG_SHED = { 233166474: built(shed) };
