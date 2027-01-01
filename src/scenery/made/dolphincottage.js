// Dolphin Cottage at Dolphin Town, Tresco: a granite cottage standing back from the lane in its garden, its front alone painted white, frames and door soft blue.
// Read from P1234 (the front) and P1235 (the back and north gable), solved together with the laser survey (photo-tools/house); P1204 and P1205 show its roofs from the air.
// D: u along the front from its north end, o out to the west, metres over mean sea. The garden: dolphintowngarden.js.
// Judged: the wing's own gable and its far side, which no photograph shows. The roof light stands open in the photograph, and is drawn shut.
import { block, ridge } from '../kit.js';
import { Frame } from '../parts.js';
import { lichen } from '../recipes.js';
import { BLACK, PAINTED, WHITE } from './ivyrose.js';
import { aroundDolphin } from './dolphintowngarden.js';
import { gloss, hexes, of } from '../kit/basics.js';
import { meterBox as meter, nameplate } from '../kit/fittings.js';
import { paintedGap as gap, paintedSash as light, twinDoor as doorway } from '../kit/windows.js';
import { plainPot as pot } from '../kit/chimneys.js';
import { slatePitch as slope } from '../kit/roofs.js';
import { wallFace as face, wallFlank as flank, wallRear as rear } from '../kit/walls.js';

export const D = new Frame(-823.12, -5385.18, -0.3499, 0.9368);
const BLUE = gloss(0x7fa6c4, 'blue'), PALE = gloss(0x9bbccb), SMOOTH = { ...PAINTED, high: [0.2, 0.42], long: [0.3, 1.0], swell: 0.01, rough: 0.006, rag: 0.06, split: 0.35 }, MORTAR = of('concrete', 0xc9c5b8), CEMENT = of('concrete', 0x8a857b), BAND = of('concrete', 0x8d8474), STEEL = of('render', 0xa6acae);
const SQUARED = { tones: hexes([0x8c847b, 0x968e85, 0x827a71, 0x9d948a, 0x8c8072, 0x7c756d, 0x988a7c]), look: of('coursed', 0x94897c), mortar: of('concrete', 0x857b6e), high: [0.17, 0.38], long: [0.22, 0.75], split: 0.55, rag: 0.042, joint: 0.005, swell: 0.018, rough: 0.014, vary: 0.2 };
const RUBBLE = { ...SQUARED, tones: hexes([0x736a60, 0x80756a, 0x645c54, 0x8c8074, 0x786d63, 0x968a80]), look: of('coursed', 0x75695e), mortar: of('concrete', 0x8a8174), high: [0.13, 0.34], long: [0.16, 0.6], split: 0.6, rag: 0.05, swell: 0.022, rough: 0.016 };
const SLATES = { slate: [0x4f4c4b, 0x575352, 0x474546, 0x5e5956], growth: [0x94703e, 0x8d8a82, 0x8a7c50, 0xaaa8a0] };
const L = 9.24, RIDGE = [-2.49, 11.93], FRONT = [0.13, 10.19], MID = [-4.98, 10.13], LOW = [-4.72, 9.99], EAVE = [-7.84, 7.93], BACK = -7.68, W0 = 7.7, WE = -9.52, WR = 8.47, WY = 8.92, WV = 8.1;
const line = (a, b, o) => a[1] + ((b[1] - a[1]) * (o - a[0])) / (b[0] - a[0]) - 0.05;
const GABLE = [[BACK, line(LOW, EAVE, BACK)], [-4.9, line(LOW, EAVE, -4.9)], [-4.89, line(RIDGE, MID, -4.89)], [RIDGE[0], RIDGE[1] - 0.05], [0, line(RIDGE, FRONT, 0)]];

// A stack of old stone: [y0, y1, how much it stands out] a stage.
function stack(m, f, u0, u1, o0, o1, stages, look, pots) { if (m.level < 1) { const e = Math.max(...stages.map((s) => s[2])) / 2; m.box(f, u0 - e, u1 + e, o0 - e, o1 + e, stages[0][0], stages.at(-1)[1], look, { back: true }); return; }
  for (const [y0, y1, e, l = look] of stages) if (m.level > 2) block(m, f, u0 - e, u1 + e, o0 - e, o1 + e, y0, y1, l, { back: true, c: 0.035 }); else m.box(f, u0 - e, u1 + e, o0 - e, o1 + e, y0, y1, l, { back: true }); for (const [u, o, y, high, c] of pots) pot(m, f, u, o, y, { high, look: of('render', c) }); }
function wing(m) {
  const f = D, [x, , z] = f.at(WR, 0, 0), g = new Frame(x, z, -f.n[0], -f.n[1]), half = L + 0.1 - WR, lid = (u) => WY - ((WY - WV) * Math.abs(u - WR)) / 0.77 - 0.05, door = { u0: -8.5, u1: -7.77, y0: 6.45, y1: 8.0, style: 'door', leaf: 'half', panes: [2, 2], paint: WHITE, frame: WHITE, sill: false, deep: 0.1, step: false, plain: true };
  flank(m, f, W0, -1, { o0: WE, o1: BACK, y0: 5.9, top: lid(W0), holes: [door], stone: RUBBLE, seed: 61 }); flank(m, f, L, 1, { o0: WE, o1: BACK, y0: 5.9, top: lid(L), stone: RUBBLE, seed: 63 }); rear(m, f, { u0: W0, u1: L, o: WE, y0: 5.9, top: [[W0, lid(W0)], [WR, lid(WR)], [L, lid(L)]], stone: RUBBLE, seed: 65 });
  for (const k of [1, -1]) slope(m, g, { u0: 6.3, u1: -WE + 0.06, top: [0, WY], foot: [k * half, WY - ((WY - WV) * half) / 0.77], kind: SLATES, grown: lichen({ ridge: 0.9, all: 0.12, seed: 5 }), seed: 67 + k }); if (m.level > 2) ridge(m, g, 6.4, -WE + 0.06, 0, WY + 0.09, 0.9, CEMENT, { r: 0.09, long: 0.4 });
}
// The satellite dish behind, on its bracket from the south gable.
function dish(m, f) { if (m.level < 2) return; const c = f.at(L + 0.48, -5.3, 8.95), n = [0.5, 0.42, 0.76], a = [n[2] / 0.91, 0, -n[0] / 0.91], b = [n[1] * a[2], n[2] * a[0] - n[0] * a[2], -n[1] * a[0]], G = of('render', 0x857c73), k = m.level > 2 ? 18 : 8, rim = (i, d) => { const t = (i * 2 * Math.PI) / k; return [0, 1, 2].map((j) => c[j] + 0.31 * Math.cos(t) * a[j] + 0.35 * Math.sin(t) * b[j] + n[j] * d); }, hub = c.map((v, j) => v - n[j] * 0.05);
  for (let i = 0; i < k; i++) { m.mesh.poly([rim(i, 0.04), rim(i + 1, 0.04), hub], G); m.mesh.poly([rim(i + 1, 0.035), rim(i, 0.035), hub.map((v, j) => v - n[j] * 0.01)], G); } const w = f.at(L, -5.3, 9.05), tip = c.map((v, j) => v + n[j] * 0.42 - (j === 1 ? 0.25 : 0)); m.mesh.bar(w, hub, 0.022, BLACK, 5); m.mesh.bar(rim(Math.round(k * 0.75), 0.02), tip, 0.012, BLACK, 4); m.mesh.bar(tip, tip.map((v, j) => v - n[j] * 0.09), 0.03, BLACK, 6); }
function dolphin(m) {
  const f = D, fine = m.level > 1, near = m.level > 2, windows = [gap(2.25, 3.0, 9.0, 10.03), gap(4.25, 4.95, 9.05, 10.05), gap(6.38, 7.05, 9.08, 10.07), gap(2.2, 2.98, 7.2, 8.27), gap(6.4, 7.08, 7.45, 8.43, { net: true })];
  face(m, f, { u0: 0, u1: L, y0: 6, top: [[0, GABLE[4][1]], [L, GABLE[4][1]]], holes: [...windows, doorway(4.28, 5.05, 6.75, 8.33, BLUE)].sort((p, q) => p.u0 - q.u0), stone: SMOOTH, seed: 41 }); for (const h of windows) light(m, f, h, 0, BLUE); for (const [a, b] of [[0, 4.26], [5.07, L]]) m.box(f, a, b, 0, 0.05, 6.1, 7.0, of('render', 0xe2e3e0));
  { const h = gap(-6.4, -5.5, 7.1, 8.15), { g, holes } = flank(m, f, 0, -1, { o0: BACK, o1: 0, y0: 5.9, top: GABLE, holes: [h], stone: SQUARED, seed: 43 }); light(m, g, holes[0], 0, BLUE); } flank(m, f, L, 1, { o0: BACK, o1: 0, y0: 5.9, top: GABLE, stone: RUBBLE, seed: 47 });
  { const h = gap(2.7, 3.55, 6.95, 7.95), W = rear(m, f, { u0: 0, u1: L, o: BACK, y0: 5.9, top: [[0, GABLE[0][1]], [L, GABLE[0][1]]], holes: [h], stone: SQUARED, seed: 53 }); light(m, W, { ...h, u0: -h.u1, u1: -h.u0 }, -BACK, BLUE); if (m.level > 0.5) m.pipe(W, -0.12, -BACK, 6.5, 7.85, BLACK); }
  const s = { u0: -0.1, u1: L + 0.1, kind: SLATES, wide: 0.3, gauge: 0.22 }, left = lichen({ ridge: 0.25, all: 0.05, left: 0.35, seed: 6 }); slope(m, f, { ...s, top: RIDGE, foot: FRONT, grown: left, seed: 55, fascia: gloss(0x6f8794) }); slope(m, f, { ...s, top: RIDGE, foot: MID, grown: lichen({ ridge: 0.3, all: 0.06, seed: 2 }), seed: 57, trough: false, high: 0.05 }); slope(m, f, { ...s, top: LOW, foot: EAVE, grown: lichen({ ridge: 0.2, all: 0.1, seed: 3 }), seed: 59 });
  m.box(f.back(0, 0), -L - 0.08, 0.08, 4.86, 4.95, 9.8, 10.1, PALE, { under: true }); if (near) ridge(m, f, 0.5, 8.7, RIDGE[0], RIDGE[1] + 0.05, 0.68, MORTAR, { r: 0.085, long: 0.4 }); else if (fine) m.box(f, 0.5, 8.7, RIDGE[0] - 0.09, RIDGE[0] + 0.09, RIDGE[1], RIDGE[1] + 0.09, MORTAR);
  stack(m, f, 0, 0.62, -2.65, -1.85, [[11.2, 12.55, 0], [12.55, 12.75, 0.08, BAND], [12.75, 13.0, -0.03, BAND]], CEMENT, [[0.19, -2.25, 12.95, 0.33, 0x8d5b45], [0.45, -2.25, 12.95, 0.3, 0x99705a]]); stack(m, f, 8.62, L, -2.85, -2.1, [[11.2, 12.1, 0.02], [12.1, 12.17, 0.05, BAND], [12.17, 12.6, -0.1]], CEMENT, [[8.93, -2.48, 12.55, 0.49, 0xb49a72]]);
  wing(m); if (m.level < 1) return; meter(m, f, 3.44, 3.93, 7.2, 7.9); m.skylight(f, { u0: 4.7, u1: 5.35, mid: LOW[0], ridge: LOW[1], o: EAVE[0], y: EAVE[1], from: 0.48, to: 0.77 }); if (!fine) return;
  nameplate(m, f, 5.55, 5.97, 8.16, 8.38, [['dolphin', 8.285, 0.31], ['cottage', 8.19, 0.32]], 0.06); dish(m, f); m.mesh.bar(f.at(5.05, -0.6, 10.6), f.at(5.05, -0.6, 11.15), 0.055, STEEL, near ? 10 : 6);
  // the waste pipes along the foot of the north gable, and the old wire across the front
  { const P = (o, y) => f.at(-0.1, o, y); m.mesh.bar(P(-7.6, 6.72), P(-6.35, 6.6), 0.045, BLACK, 7); m.mesh.bar(P(-7.6, 6.48), P(-6.3, 6.46), 0.05, of('render', 0xd9dad6), 7); m.mesh.bar(P(-6.35, 6.6), P(-6.3, 6.35), 0.05, BLACK, 7); } block(m, f, 0.3, 0.42, 0, 0.06, 9.95, 10.05, BLACK);
}
export const DOLPHIN_COTTAGE = { 232610459: (mesh, level, b, Maker) => { const m = new Maker(mesh, level); dolphin(m); aroundDolphin(m); } };
