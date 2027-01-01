// Escallonia, a white rendered bungalow on the Garrison (OpenStreetMap 233006946): a hipped slate roof with a wide flat-lidded dormer through it, two white stacks, and a garden room with a hipped glass roof against its
// end, looking over a small lawn. Read from P1535 (front, end, garden room and garden; the camera solved with the house and the laser survey, within about 1.6 pixels); P447, from the sea, shows the second stack and
// that the dormer's lid is flat right across. The survey gives the roof's far side, where the dormer comes out again.
// Not in any photograph, so judged: the windows behind and at the north end, the dormer's far window, the garden room's two other sides, the second stack's pots. Left out: the overhead wires, as where they go is not seen.
// u runs along the front from its left-hand corner, o out to the east; heights are metres over mean sea level.
import { block, chance, glazing, gutter, pipe } from '../kit.js';
import { plant } from '../garden.js';
import { lin } from '../looks.js';
import { Frame } from '../parts.js';
import { lichen, slated } from '../recipes.js';
import { gloss, of } from '../kit/basics.js';
import { bowBench, ovalTrestle } from '../kit/furniture.js';
import { glassHips } from '../kit/roofs.js';
import OWN from './own.gen.js';

const F = new Frame(93.049, -570.205, 1.7, -12.3), L = 12.04, D = 8.53, G = 0.3, S = F.across(0, 0, -1), N = F.across(L, 0, 1), B = F.back(0, 0);
const FOOT = 20.4, BLACK = 22.16, SOFFIT = 24.21, EAVE = 24.3, MID = -D / 2, TOP = 27.17, FALL = 0.72, IN = (TOP - EAVE) / FALL; // the slopes stop, IN from the eaves, under the dormer's flat lid
const WALL = of('render', 0xf7f8f6), TAR = of('render', 0x1f1f20), UPVC = gloss(0xf3f5f5), LID = of('concrete', 0x77797b), LEAD = of('concrete', 0x6d6f71), HIPS = of('concrete', 0x77787a), SLATE = { slate: [0x686b6d, 0x727577, 0x5f6264, 0x7a7c7d], growth: [0x7e7d78, 0x88867c], gauge: 0.2, wide: 0.28, thick: 0.012 }, POT = of('concrete', 0xa8583c), SLAB = of('concrete', 0xa9a396), IRON = gloss(0x2a2b2c, 'black');
const three = { split: [0.335, 0.665] }, pane = (u0, u1, y0, y1, more) => ({ u0, u1, y0, y1, style: three, make: 'casement', paint: UPVC, frame: 0.075, deep: 0.07, sill: false, ajar: false, ...more });
const FRONT = [pane(1.64, 3.35, 22.66, 24.17), pane(8.72, 10.34, 22.66, 24.17)], SIDE = [pane(4.98, 5.56, 22.66, 24.17, { style: { split: [] } }), pane(6.58, 7.1, 22.66, 24.17, { style: { split: [] } })], ENDWIN = pane(-3.07, -1.3, 22.64, 24.17);
const box = (m, f, a, b, p, q, y, z, look, c = 0.008) => (m.level < 2 ? m.box(f, a, b, p, q, y, z, look, { back: true }) : block(m, f, a, b, p, q, y, z, look, { back: true, c }));

function walls(m) {
  const some = m.level > 0.5, fine = m.level > 1, near = m.level > 2, hole = (h) => (fine ? h : some ? h.map((w) => ({ ...w, deep: 0.02 })) : []), top = (a, b) => [[a, SOFFIT + 0.03], [b, SOFFIT + 0.03]], white = (f, a, b, o, holes) => m.wall(f, { u0: a, u1: b, o, y0: FOOT, top: top(a, b), look: WALL, holes: hole(holes) });
  const leaf = { u0: 5.62, u1: 6.52, y0: BLACK - 0.02, y1: 24.17, style: null, sill: false, deep: 0.1 }, rear = [pane(-10.6, -9.0, 22.8, 24.1), { u0: -7.1, u1: -6.2, y0: BLACK, y1: 24.14, style: 'door', leaf: 'half', paint: UPVC, deep: 0.1, sill: false }, pane(-4.7, -3.6, 23.0, 24.1, { style: { split: [0.5] } }), pane(-2.7, -1.2, 22.8, 24.1)], north = [pane(2.6, 4.2, 22.7, 24.15)];
  white(F, 0, L, 0, [...FRONT, ...SIDE, leaf]); white(S, -D, 0, 0, [ENDWIN]); white(N, 0, D, 0, north); white(B, -L, 0, D, rear);
  if (!some) return;
  for (const [f, a, b, o] of [[F, 0, L, 0], [S, -4.23, 0, 0], [N, 0, D, 0], [B, -L, 0, D]]) m.flat(f, [[a - 0.01, o + 0.014, FOOT], [b + 0.01, o + 0.014, FOOT], [b + 0.01, o + 0.014, BLACK], [a - 0.01, o + 0.014, BLACK]], [0, 1, 0], TAR);
  // the front door, a narrow pane with a round head in it, between two side lights with white panels under them
  m.door(F, -0.09, { u0: leaf.u0, u1: leaf.u1, y0: leaf.y0, y1: leaf.y1, kind: 'slit', pane: [0.4, 0.66, 1.66], look: UPVC, step: false });
  if (fine) { const n = near ? 10 : 5, arch = Array.from({ length: n + 1 }, (_, i) => [6.07 - 0.2 * Math.cos((i * Math.PI) / n), -0.055, leaf.y0 + 1.66 + 0.2 * Math.sin((i * Math.PI) / n)]); m.flat(F, arch, [0, 1, 0], gloss(0x2c3136, 'black', 30)); if (near) { for (let i = 0; i < n; i++) m.mesh.bar(F.at(...arch[i]), F.at(...arch[i + 1]), 0.014, UPVC, 6); m.mesh.bar(F.at(5.76, -0.03, 23.1), F.at(5.76, -0.03, 23.32), 0.012, gloss(0xb9bcbe, 'grey'), 6); } }
  for (const [f, o, list] of [[F, 0, FRONT], [F, 0, SIDE], [S, 0, [ENDWIN]], [N, 0, north], [B, D, rear.filter((h) => !h.leaf)]]) for (const w of list) m.box(f, w.u0 - 0.06, w.u1 + 0.06, o - 0.05, o + 0.07, w.y0 - 0.06, w.y0 + 0.004, UPVC, { under: true });
  box(m, F, 5.3, 7.7, 0.01, 0.8, 21.4, 22.04, SLAB, 0.02); // the doorstep
}

function roof(m) {
  const some = m.level > 0.5, fine = m.level > 1, near = m.level > 2, run = Math.hypot(IN, TOP - EAVE), e = (v) => (IN * v) / run, grown = lichen({ ridge: 0.15, all: 0.12, seed: 3 }), a = IN - G, b = L + G - IN, near0 = G - IN, far0 = -D - G + IN, lay = (f, top, foot, left, right, seed) => slated(m, f, { left, right, top: [top, TOP], foot: [foot, EAVE], ...SLATE, grown, seed });
  lay(F, near0, G, (v) => a - e(v), (v) => b + e(v), 11); lay(B, -far0, D + G, (v) => -b - e(v), (v) => -a + e(v), 13); lay(S, near0, G, (v) => far0 - e(v), (v) => near0 + e(v), 15); lay(N, near0, G, (v) => -near0 - e(v), (v) => -far0 + e(v), 17); m.flat(F, [[a, near0, TOP], [b, near0, TOP], [b, far0, TOP], [a, far0, TOP]], [0, 0, 1], LID);
  // eaves: a white soffit, board and gutter all round
  for (const [f, p, q, o, long] of [[F, 0, L, 0, 1], [S, -D, 0, 0], [N, 0, D, 0], [B, -L, 0, D, 1]]) {
    const u0 = p - G, u1 = q + G, w = o + G - 0.03; m.flat(f, [[u0, o, SOFFIT], [u1, o, SOFFIT], [u1, w, SOFFIT], [u0, w, SOFFIT]], [0, 0, -1], UPVC); m.flat(f, [[u0 + 0.03, w, SOFFIT], [u1 - 0.03, w, SOFFIT], [u1 - 0.03, w, EAVE + 0.02], [u0 + 0.03, w, EAVE + 0.02]], [0, 1, 0], UPVC);
    if (near) { gutter(m, f, u0 - 0.06, u1 + 0.06, w, EAVE, UPVC); for (let u = u0 + 0.5; u < u1; u += 1.15) m.box(f, u, u + 0.05, w, w + 0.125, EAVE - 0.065, EAVE + 0.006, UPVC, { under: true }); } else if (fine) m.box(f, u0 - 0.1, u1 + 0.1, w, w + 0.11, EAVE - 0.07, EAVE + 0.01, UPVC, { under: true, back: true });
  }
  if (fine) for (const [u, o, p, q] of [[a, near0, -G, G], [b, near0, L + G, G], [a, far0, -G, -D - G], [b, far0, L + G, -D - G]]) { const n = near ? 14 : 1, at = (k) => F.at(u + (p - u) * k, o + (q - o) * k, TOP + 0.02 + (EAVE - TOP) * k); for (let i = 0; i < n; i++) m.mesh.bar(at(i / n), at((i + 1.02) / n), 0.06, { ...HIPS, color: HIPS.color.map((c) => c * (0.9 + 0.2 * chance(i * 2.3 + u))) }, near ? 8 : 5); }
  // the dormer: a white box from front to back under one flat lid, three lights in its face
  const d0 = 3.87, d1 = 8.51, o = -1.13, far = -D - o, y = 27.14, low = 24.7, lid = 27.27, win = pane(5.0, 7.39, 25.31, 26.81); m.wall(F, { u0: d0, u1: d1, o, y0: low, top: [[d0, y], [d1, y]], look: WALL, holes: m.level >= 1 ? [win] : [] }); m.wall(B, { u0: -d1, u1: -d0, o: -far, y0: low, top: [[-d1, y], [-d0, y]], look: WALL, holes: m.level >= 1 ? [pane(-7.3, -5.1, 25.31, 26.81)] : [] });
  for (const [u, s] of [[d0, -1], [d1, 1]]) m.flat(F, [[u, o, low], [u, far, low], [u, far, y], [u, o, y]], [s, 0, 0], WALL);
  const V = 0.06; m.box(F, d0 - 0.005, d1 + 0.005, far - 0.12, o + 0.12, y, lid - 0.03, UPVC, { under: true, back: true }); m.box(F, d0 - V - 0.03, d1 + V + 0.03, far - 0.12, o + 0.1, lid - 0.045, lid, LID, { back: true });
  if (fine) { for (const [g, p, q, w] of [[F, d0 - V - 0.03, d1 + V + 0.03, o + 0.12], [B, -d1 - V, -d0 + V, -far + 0.12]]) if (near) gutter(m, g, p, q, w, lid - 0.03, UPVC); else m.box(g, p, q, w, w + 0.11, lid - 0.1, lid - 0.02, UPVC, { under: true, back: true });
    m.box(F, win.u0 - 0.05, win.u1 + 0.05, o, o + 0.06, win.y0 - 0.06, win.y0, UPVC, { under: true }); m.flat(F, [[d0 - 0.03, o + 0.012, 24.95], [d1 + 0.03, o + 0.012, 24.95], [d1 + 0.03, o + 0.012, 25.22], [d0 - 0.03, o + 0.012, 25.22]], [0, 1, 0], LEAD);
    const P = (p, q) => m.mesh.bar(F.at(...p), F.at(...q), 0.036, UPVC, near ? 10 : 6), u = d0 - 0.07; P([u, o + 0.17, lid - 0.08], [u, o + 0.17, lid - 0.16]); P([u, o + 0.17, lid - 0.14], [u, o - 0.16, lid - 0.34]); P([u, o - 0.16, lid - 0.32], [u, o - 0.16, 25.22]); }
  // two white stacks with thin caps and a dark flashing at the foot
  for (const [u, w, p, q, head] of [[1.73, 0.81, -4.52, -4.02, 27.62], [8.66, 0.7, -4.5, -3.95, 27.75]]) {
    const foot = Math.min(TOP, EAVE + FALL * (Math.min(u, L - u - w) + G)) - 0.25; box(m, F, u, u + w, p, q, foot, head - 0.06, WALL, 0.015); if (!some) continue; box(m, F, u - 0.05, u + w + 0.05, p - 0.05, q + 0.05, head - 0.06, head, WALL, 0.012);
    if (fine) for (const k of [0.27, 0.73]) { const [x, , z] = F.at(u + w * k, (p + q) / 2, 0), h = k < 0.5 ? 0.5 : 0.4; m.mesh.lathe({ x, z, sides: near ? 18 : 8, rings: [[0.125, head - 0.01], [0.115, head + h * 0.62], [0.145, head + h * 0.66], [0.145, head + h * 0.8], [0.125, head + h * 0.84], [0.13, head + h], [0.095, head + h], [0.085, head + 0.1]], ...POT }); }
    if (fine) { const z = (v) => EAVE + FALL * (Math.min(v, L - v) + G), s = u < 6; for (const g of [q + 0.008, p - 0.008]) m.flat(F, [[u - 0.02, g, z(u) - 0.05], [u + w + 0.02, g, z(u + w) - 0.05], [u + w + 0.02, g, z(u + w) + 0.14], [u - 0.02, g, z(u) + 0.14]], [0, g > MID ? 1 : -1, 0], LEAD); const c = s ? u - 0.01 : u + w + 0.01; m.flat(F, [[c, p, z(c) - 0.05], [c, q, z(c) - 0.05], [c, q, z(c) + 0.14], [c, p, z(c) + 0.14]], [s ? -1 : 1, 0, 0], LEAD); }
  }
  if (fine) pipe(m, S, -0.3, 0, 21.72, EAVE - 0.06, UPVC, G + 0.03); // the rain pipe at the corner
}

// The garden room: white dwarf walls, lights in white frames with a row of small ones over a rail, a half-glazed door by the house, dark glass over it hipped up to a short ridge with a cresting.
const C0 = -4.42, CE = -4.23, CW = -8.5, CILL = 22.81, RAIL = 23.72, PLATE = 24.17;
function room(m) {
  const some = m.level > 0.5, fine = m.level > 1, near = m.level > 2, E = F.across(C0, 0, -1), DARK = gloss(0x1d2733, 'black', 26), pw = CE - CW, rows = [[F, C0, 0, CE, [-3.55, -2.68, -1.83, -0.94]], [E, CW, CE, 0, [CW + pw * 0.2, CW + pw * 0.4, CW + pw * 0.6, CW + pw * 0.8]], [B, 0, -C0, -CW, [0.88, 1.76, 2.65, 3.53]]];
  rows.forEach(([f, a, b, o, at], i) => {
    const w1 = i ? b : -0.94; m.wall(f, { u0: a, u1: w1, o, y0: FOOT, top: [[a, CILL], [w1, CILL]], look: WALL }); if (!some) { m.flat(f, [[a, o - 0.02, CILL], [w1, o - 0.02, CILL], [w1, o - 0.02, PLATE], [a, o - 0.02, PLATE]], [0, 1, 0], DARK); return; }
    m.box(f, a, b, o - 0.02, o + 0.035, FOOT, 21.93, SLAB); glazing(m, f, o, { u0: a, u1: w1, y0: CILL + 0.03, top: [[a, PLATE], [w1, PLATE]], at: fine ? at.filter((u) => u < w1 - 0.1) : [], rails: fine ? [RAIL] : [], look: UPVC, w: 0.085, seed: 40 + i }); m.box(f, a - 0.03, w1 + 0.02, o - 0.06, o + 0.07, CILL - 0.05, CILL + 0.03, UPVC, { under: true });
    if (near) for (const [k, u] of [a, ...at].entries()) { const v = [a, ...at][k + 1] ?? w1; if (v > w1 + 0.01) continue; for (const [y0, y1] of [[CILL + 0.07, RAIL - 0.04], [RAIL + 0.04, PLATE - 0.03]]) { const p = u + 0.05, q = v - 0.05, t = 0.04; m.box(f, p, q, o - 0.02, o + 0.03, y0, y0 + t, UPVC); m.box(f, p, q, o - 0.02, o + 0.03, y1 - t, y1, UPVC, { under: true }); m.box(f, p, p + t, o - 0.02, o + 0.03, y0, y1, UPVC); m.box(f, q - t, q, o - 0.02, o + 0.03, y0, y1, UPVC); } } // each light in a sash of its own
  });
  // its door, panelled below
  if (some) { m.wall(F, { u0: -0.94, u1: 0, o: CE, y0: FOOT, top: [[-0.94, PLATE], [0, PLATE]], look: WALL, holes: [{ u0: -0.9, u1: -0.06, y0: 21.93, y1: 24.1, style: null, deep: 0.05, sill: false }] }); m.door(F, CE - 0.04, { u0: -0.9, u1: -0.06, y0: 21.93, y1: 24.1, kind: 'slit', pane: [0.6, 1.0, 2.03], look: UPVC, step: false }); if (near) for (const [p, q] of [[22.05, 22.4], [22.47, 22.82]]) block(m, F, -0.76, -0.2, CE - 0.045, CE - 0.02, p, q, UPVC, { c: 0.012 }); if (fine) m.box(F, -0.95, -0.05, CE, CE + 0.5, 21.6, 21.87, of('concrete', 0x252423)); } else m.flat(F, [[-0.94, CE, FOOT], [0, CE, FOOT], [0, CE, PLATE], [-0.94, CE, PLATE]], [0, 1, 0], WALL);
  glassHips(m, F, { u0: C0 - 0.12, u1: -0.02, o0: CW - 0.12, o1: CE + 0.12, y: 24.27, top: 25.3, ridge: [-2.74, -1.85], bars: [-3.6, -0.95], glass: DARK });
  if (some) { m.box(F, C0 - 0.12, -0.02, CW - 0.12, CE + 0.12, PLATE - 0.02, 24.27, UPVC, { under: true, back: true }); if (near) { gutter(m, F, C0 - 0.12, -0.02, CE + 0.12, 24.26, UPVC); gutter(m, E, CW - 0.12, CE + 0.12, 0.12, 24.26, UPVC); } else if (fine) m.box(F, C0 - 0.12, -0.02, CE + 0.12, CE + 0.23, 24.19, 24.27, UPVC, { under: true }); }
  if (!fine) return;
  // the cable's bracket on the house's corner over the door
  m.mesh.bar(F.at(-0.12, CE + 0.35, 23.95), F.at(-0.12, CE + 0.35, 24.95), 0.022, IRON, 6); m.mesh.bar(F.at(0.1, CE + 0.35, 24.1), F.at(-0.12, CE + 0.35, 24.45), 0.018, IRON, 6); if (near) for (const y of [24.72, 24.86]) m.mesh.bar(F.at(-0.2, CE + 0.35, y), F.at(-0.04, CE + 0.35, y), 0.035, IRON, 8);
}

// A teak bench with a bowed back against the garden room, and a slatted oval table on splayed legs before it.
function furniture(m) { bowBench(m, F, -4.27, -2.87, CE + 0.14, 21.84); ovalTrestle(m, F, -3.2, -2.75, 21.84); }

// What is left of a bed cut down hard across the path: brown stubs leaning every way, a few green leaves coming (planted in the garden's own list).
function stubs(m) { if (m.level < 2) return; const LOOKS = [0x5a4636, 0x74604a, 0x8a775c].map((h) => of('boards', h)); for (let i = 0, n = m.level > 2 ? 90 : 30; i < n; i++) { const q = (k) => chance(i * 3.3 + k * 7.1), u = -1.2 + 3.8 * q(1), o = 2.7 + 0.5 * q(2), h = 0.18 + 0.3 * q(3); m.mesh.bar(F.at(u, o, 20.75), F.at(u + 0.3 * (q(4) - 0.5), o + 0.3 * (q(5) - 0.5), 21.05 + h), 0.006 + 0.008 * q(6), LOOKS[i % 3], 4); } }

export const ESCALLONIA = { 233006946: (mesh, level, b, Maker) => { const m = new Maker(mesh, level); walls(m); roof(m); room(m); furniture(m); stubs(m); if (OWN.gardens.escallonia) plant(m.mesh, OWN.gardens.escallonia, level > 1 || level < 1 ? level : 0.9); } };
