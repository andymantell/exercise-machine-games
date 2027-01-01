// The Parish Church of St Mary the Virgin, Hugh Town, of 1838: a wide granite nave under one slate roof, a tower at its north-west corner with piers that step in as they rise, a chancel, and the hall behind it (w241993160).
// Solved from seven photographs with the laser survey, within about 1.1 pixels: P394 and P395 (the west front), P1143 (the tower's corner), P206, P463 and P131 (the north side through long lenses), P466 (the south side); P1631 from the air.
// M: u along the west front from the nave's north wall to the south, o out from it to the west, heights over mean sea.
// Judged: the chancel's east wall and its window, the tower's south and east faces (made like its north one), how far down the side windows go, the hall's walls, which show only as dark timber and glass under deep eaves, and the low block's sides.
import { coping, gutter } from '../kit.js';
import { Frame } from '../parts.js';
import { granite, lichen, slated } from '../recipes.js';
import { between, gloss, hexes, lineAt, of, outward } from '../kit/basics.js';
import { belfryLouvres, corbelRow, hoodMould, knobCross, setOff, stainedGlass, towerClock } from '../kit/church.js';
import { bentPipe, flagstaff, georgeFlag } from '../kit/fittings.js';
import { lichenFreckles } from '../kit/walls.js';
import { archStones, archedBoards, leadedLight, pointedArch, roundArch } from '../kit/windows.js';
import { churchHall, frontGarden } from './stmaryschurchyard.js';

export const M = new Frame(642.568, -582.031, 0.50262, 0.86451);
const at = (u, o) => { const [x, , z] = M.at(u, o, 0); return [x, z]; }, wallOf = (a, b) => { const w = between(at(...a), at(...b)); return { f: w.f, long: w.long }; };
const FOOT = 10.6, W = 12.72, E = -22.85, TOWER = { n: -4.75, s: 0.33, w: 1.18, e: -3.96 }, MID = 6.25, RIDGE = 23.42, EAVE = 19.84;
const WEST = { f: M, long: W }, SOUTH = wallOf([W, 0], [W, E]), EAST = wallOf([W, E], [0, E]), NORTH = wallOf([0, E], [0, TOWER.e]);
const FACES = [[[TOWER.n, TOWER.w], [TOWER.s, TOWER.w]], [[TOWER.s, TOWER.w], [TOWER.s, TOWER.e]], [[TOWER.s, TOWER.e], [TOWER.n, TOWER.e]], [[TOWER.n, TOWER.e], [TOWER.n, TOWER.w]]].map((p) => wallOf(...p)); // west, south, east, north

// Granite in courses of big cut blocks, grey and tan by turns, in broad cream pointing; greyer on the north and east, where it stays damp.
const STONE = { high: [0.2, 0.36], long: [0.26, 0.68], rag: 0.022, joint: 0.017, split: 0.22, vary: 0.2, swell: 0, look: of('squared', 0x928c7d), mortar: of('concrete', 0xaaa28e), tones: hexes([0x847f71, 0x8c8577, 0x7c776b, 0x928b7a, 0x817d71, 0x78746b, 0x938d7f, 0x8c8370, 0x807f78, 0x908673]) };
const SHADE = { ...STONE, look: of('squared', 0x827d72), mortar: of('concrete', 0x8d887b), tones: hexes([0x7a766d, 0x827d72, 0x716e67, 0x8a8478, 0x76736c, 0x6b6963, 0x8d887c, 0x807868]) };
const DRESSED = hexes([0x98907f, 0x9e9685, 0x90877c, 0xa29b8b]), CUT = of('concrete', 0x928a7b), CUT_SHADE = of('concrete', 0x7e786d), RUSTY = of('concrete', 0xa98a4a), DARK = of('render', 0x0e0d0c), BLACK = gloss(0x1b1c1e, 'black'), LEAD = of('concrete', 0x83868a);
const stone = (m, f, wall, how, seed, front = false) => { if (m.level < 3 && !front) m.wall(f, { ...wall, look: how.look }); else granite(m, f, wall, 'coursed', { ...how, ...(m.level < 3 && { rag: 0, split: 0, high: [0.27, 0.45], long: [0.5, 1.1] }), seed }); lichenFreckles(m, f, wall, { seed, many: 4, black: 0.12 }); };
const level = (a, b, y) => [[a, y], [b, y]];

const PROUD = (m) => (m.level < 1 ? 0.16 : 0.05); // how far before the wall a dark shape stands for an opening from far off: any nearer, the two flicker through each other
// A tall pointed light: its stones, its hood, its glass. From far off only its dark shape on the wall.
const lancet = (c, r, foot, spring, rise) => pointedArch({ c, r, foot, spring, rise }), holes = (m, list) => (m.level > 1 ? list.flatMap((p) => p.holes) : []);
function light(m, f, p, { ring = 0.16, deep = 0.24, hood = {}, glass = 'plain', seed = 1, look = CUT }) {
  if (m.level < 2) { const z = PROUD(m); m.flat(f, [[p.c - p.r, z, p.foot], [p.c + p.r, z, p.foot], ...p.arc(1).map(([u, y]) => [u, z, y])], [0, 1, 0], gloss(glass === 'stained' ? 0x2b3f55 : 0x23282c, 'black')); return; }
  archStones(m, f, p, { deep, ring, tones: DRESSED, seed, sill: true, mortar: STONE.mortar }); if (hood) hoodMould(m, f, p, { gap: ring, look, ...hood });
  if (glass === 'stained') stainedGlass(m, f, p, 0.02 - deep, { seed }); else if (glass) leadedLight(m, f, p, 0.02 - deep, { glass: 0x1a2226, bars: [p.foot + 1, p.foot + 2, p.foot + 3] });
}
// A narrow round-headed slit, its glass deep in the wall.
const slit = (c, y0, y1, r = 0.11) => roundArch({ c, r, foot: y0, spring: y1 - r, steps: 2 });
function slits(m, f, list) { for (const p of list) { if (m.level < 2) { if (m.level > 0.5) m.flat(f, [[p.c - p.r, 0.02, p.foot], [p.c + p.r, 0.02, p.foot], [p.c + p.r, 0.02, p.top], [p.c - p.r, 0.02, p.top]], [0, 1, 0], DARK); continue; } archStones(m, f, p, { deep: 0.3, ring: 0.07, tones: DRESSED, seed: 3, sill: false, mortar: STONE.mortar }); m.flat(f, [[p.c - p.r, -0.26, p.foot], [p.c + p.r, -0.26, p.foot], [p.c + p.r, -0.26, p.top], [p.c - p.r, -0.26, p.top]], [0, 1, 0], gloss(0x1b2228, 'black')); } }
const moved = (f, o) => { const [x, , z] = f.at(0, o, 0); return new Frame(x, z, ...f.t); }; // the same wall, o further out

// ---- The tower: each side a panel sunk between two corner piers, which step in at three heights.
const PIER = 1.05, STEPS = [[FOOT, 16.3, 0.56], [16.3, 20.69, 0.38], [20.69, 24.8, 0.22], [24.8, 28.45, 0]], PANEL = [[FOOT, 16.42, -0.05], [16.42, 21.72, -0.12], [21.72, 27.85, -0.2]], TOP = 28.45;
function tower(m) {
  const fine = m.level > 1;
  FACES.forEach(({ f, long: L }, side) => {
    const west = side === 0, south = side === 1, north = side === 3, how = west || south ? STONE : SHADE, cut = west || south ? CUT : CUT_SHADE, from = (i, left) => (south && !left ? 2 : 0) <= i; // what the nave hides is left out
    STEPS.forEach(([y0, y1, s], i) => {
      const next = STEPS[i + 1]?.[2] ?? 0, foot = i && fine ? y0 + 0.33 : y0; // from further off the lips between are too small to be drawn, and the sky would show
      for (const left of [true, false]) {
        if (!from(i, left)) continue; const u0 = left ? -s : L - PIER, u1 = left ? PIER : L + s, seed = side * 20 + i * 2 + (left ? 1 : 2), deep = PANEL[i < 1 ? 0 : i < 2 ? 1 : 2][2];
        stone(m, moved(f, s), { u0, u1, y0: foot, top: level(u0, u1, y1 + 0.02) }, how, seed, west);
        { const u = left ? PIER : L - PIER, q = outward(f, u, left ? 1 : -1), a = q.s * (deep - 0.02), b = q.s * s, face = [Math.min(a, b), Math.max(a, b)], out = Math.sign(q.g.n[0] * f.t[0] + q.g.n[1] * f.t[1]); if (out !== (left ? 1 : -1)) throw new Error('a pier turned inside out'); if (fine) stone(m, q.g, { u0: face[0], u1: face[1], y0: y0, top: level(...face, i === 3 ? 27.85 : y1 + 0.3) }, how, seed + 50); else m.flat(f, [[u, s, y0], [u, deep, y0], [u, deep, y1], [u, s, y1]], [left ? 1 : -1, 0, 0], how.look); }
        if (i < 3) setOff(m, f, { u0: left ? [-s - 0.05, -next] : u0, u1: left ? u1 : [L + s + 0.05, L + next], low: s, high: next, y: y1, look: cut, growth: i === 2 && left === (side === 0) && (west || north) ? RUSTY : null, seed });
      }
    });
    const a = PIER - 0.01, b = L - PIER + 0.01, c = L / 2, bells = west ? [lancet(2.07, 0.3, 23.3, 25.1, 0.92), lancet(3.05, 0.3, 23.3, 25.1, 0.92)] : [lancet(c, 0.3, 23.3, 25.1, 0.92)], gaps = [slit(west ? 2.5 : c, 17.7, 19.05, 0.13), ...(north || west || side === 2 ? [slit(west ? 2.5 : c, 13.6, 14.9, 0.13)] : [])];
    PANEL.forEach(([y0, y1, o], i) => {
      if (south && i < 1) return; const g = moved(f, o), list = i === 2 ? bells : [gaps[1 - i]].filter(Boolean), wall = { u0: a, u1: b, y0: i && fine ? y0 + 0.16 : y0, top: level(a, b, y1), holes: i === 0 && north && fine ? [{ u0: c - 0.5, u1: c + 0.5, y0: 10.9, y1: 12.05, style: null, sill: false, deep: 0.25 }, ...holes(m, list)] : holes(m, list) };
      stone(m, g, wall, how, side * 20 + 11 + i, west); if (i < 2) { slits(m, g, list); setOff(m, f, { u0: a, u1: b, low: o, high: PANEL[i + 1][2], y: y1 - 0.02, rise: 0.19, lip: 0.06, thick: 0.07, look: cut }); }
      if (i === 2) for (const [k, p] of bells.entries()) { if (m.level < 2) { const z = PROUD(m); m.flat(g, [[p.c - p.r, z, p.foot], [p.c + p.r, z, p.foot], ...p.arc(1).map(([u, y]) => [u, z, y])], [0, 1, 0], of('render', 0x45443f)); continue; } archStones(m, g, p, { deep: 0.3, ring: 0.14, tones: DRESSED, seed: side + k, mortar: how.mortar }); belfryLouvres(m, g, p, -0.14, { n: 6, seed: side * 3 + k }); hoodMould(m, g, p, { gap: 0.15, wide: 0.1, out: 0.1, look: cut, stops: !west ? [0.22, 0.22] : k ? [0, 0.22] : [0.22, 0], within: !west ? undefined : k ? [2.56, 9] : [-9, 2.56] }); }
      if (i === 0 && north && fine) { const d = (q, r, l, z) => m.flat(g, [[c - 0.5, z, q], [c + 0.5, z, q], [c + 0.5, z, r], [c - 0.5, z, r]], [0, 1, 0], l); d(10.9, 12.05, of('boards', 0x2b2926), -0.22); m.box(g, c - 0.68, c + 0.68, -0.02, 0.03, 12.05, 12.3, CUT_SHADE, { under: true }); }
    });
    stone(m, f, { u0: a, u1: b, y0: 27.85, top: level(a, b, TOP + 0.02) }, how, side * 20 + 17, west); m.flat(f, [[a, 0, 27.85], [b, 0, 27.85], [b, -0.21, 27.85], [a, -0.21, 27.85]], [0, 0, -1], cut); corbelRow(m, f, { u0: a, u1: b, n: 6, w: 0.21, y0: 27.6, y1: 27.86, o0: -0.2, o1: -0.01, look: cut, seed: side * 9 });
    if (west) towerClock(m, moved(f, -0.12), { c: 2.55, y: 20.6 });
    setOff(m, f, { u0: [-0.09, 0.3], u1: [L + 0.09, L - 0.3], low: 0, high: -0.3, y: TOP, rise: 0.42, lip: 0.09, thick: 0.14, look: cut, growth: west || north ? of('concrete', 0xa8987a) : null, seed: side + 70 });
    m.flat(f, [[0.3, -0.3, TOP - 0.4], [L - 0.3, -0.3, TOP - 0.4], [L - 0.3, -0.3, TOP + 0.42], [0.3, -0.3, TOP + 0.42]], [0, -1, 0], how.look);
  });
  const t = FACES[0].f; m.flat(t, [[0.2, -0.2, 28.1], [4.88, -0.2, 28.1], [4.88, -4.94, 28.1], [0.2, -4.94, 28.1]], [0, 0, 1], LEAD); flagstaff(m, t, 0.46, -0.62, 28.1, 33.1, { flag: [1.5, 0.98], turn: -2.7, r: 0.06, draw: georgeFlag });
}

// A pier that clasps a corner, over two walls: a (the corner at its right-hand end) and b (at its left). steps: [from, to, how far out]; flat: its head stands free under a level cap.
function clasp(m, a, b, steps, how, cut, { wide = 1.05, cap = null, seed = 1 }) {
  const A = a.long, back = (f, u, o0, o1, y0, y1, s) => m.flat(f, [[u, o0, y0], [u, o1, y0], [u, o1, y1], [u, o0, y1]], [s, 0, 0], how.look);
  steps.forEach(([y0, y1, s], i) => {
    const next = steps[i + 1]?.[2] ?? 0, foot = i && m.level > 1 ? y0 + 0.3 : y0, top = y1 + (cap && i === steps.length - 1 ? 0 : 0.02), g = (w) => moved(w.f, s); stone(m, g(a), { u0: A - wide, u1: A + s, y0: foot, top: level(A - wide, A + s, top) }, how, seed + i * 2, a === WEST); stone(m, g(b), { u0: -s, u1: wide, y0: foot, top: level(-s, wide, top) }, how, seed + i * 2 + 1);
    back(a.f, A - wide, 0, s, y0, y1, -1); back(b.f, wide, 0, s, y0, y1, 1); if (cap && i === steps.length - 1) return;
    setOff(m, a.f, { u0: A - wide, u1: [A + s + 0.05, A + next], low: s, high: next, y: y1, rise: 0.31, look: cut, seed }); setOff(m, b.f, { u0: [-s - 0.05, -next], u1: wide, low: s, high: next, y: y1, rise: 0.31, look: cut, seed: seed + 3 });
  });
  if (cap) { const s = steps.at(-1)[2], e = s + 0.09; back(a.f, A - wide, -wide, s, 19.5, cap, -1); back(b.f, wide, -wide, s, 19.5, cap, 1); m.box(a.f, A - wide - 0.09, A + e, -wide - 0.09, e, cap, cap + 0.24, cut, { under: true, back: true }); }
}

// ---- The nave
const SIDE = [-20.95, -17.7, -14.5, -11.3, -8.1, -4.9], tall = (c) => lancet(c, 0.3, 13.6, 17.55, 0.95), GABLE = { l: [0.33, 20.42], r: [11.7, 20.62], top: 23.76 };
const LIGHTS = [lancet(4.93, 0.33, 15.65, 19.35, 0.88), lancet(6.2, 0.36, 15.65, 20.62, 1.02), lancet(7.47, 0.33, 15.65, 19.35, 0.88)], SLITS = [slit(2.0, 12.45, 13.3), slit(10.52, 12.45, 13.3)], OUTER = pointedArch({ c: 6.22, r: 1.0, foot: 11.0, spring: 12.97, rise: 1.25 }), INNER = pointedArch({ c: 6.22, r: 0.74, foot: 11.0, spring: 12.9, rise: 1.0 });
function westFront(m) {
  const fine = m.level > 1, a = 0.1, step = 15.2, lower = moved(M, 0.04), lift = fine ? 0 : 0.2;
  stone(m, lower, { u0: a, u1: W, y0: FOOT, top: level(a, W, step + 0.02), holes: holes(m, [OUTER, ...SLITS]) }, STONE, 101, true); slits(m, lower, SLITS); setOff(m, M, { u0: 0.3, u1: 11.67, low: 0.04, high: 0, y: step, rise: 0.27, lip: 0.06, thick: 0.08, look: CUT, seed: 5 });
  stone(m, M, { u0: a, u1: W, y0: fine ? step + 0.2 : step, top: [[a, 20.3 + lift], [MID, GABLE.top - 0.1 + lift], [GABLE.r[0], GABLE.r[1] - 0.02 + lift], [W, GABLE.r[1]]], holes: holes(m, LIGHTS) }, STONE, 103, true);
  LIGHTS.forEach((p, i) => light(m, M, p, { ring: i === 1 ? 0.19 : 0.13, deep: 0.26, glass: 'stained', seed: 11 + i, hood: { gap: i === 1 ? 0.2 : 0.16, stops: i === 1 ? [0, 0] : [0.18, 0.18], out: 0.09, wide: 0.1 } }));
  if (fine) for (const [u0, u1] of [[5.28, 5.83], [6.57, 7.12]]) for (let y = 15.65, i = 0; y < 19.3; i++) { const h = [0.62, 0.8, 0.7, 0.74, 0.9][i % 5], e = Math.min(19.35, y + h); m.box(M, u0, u1, 0, 0.034, y + 0.004, e - 0.004, { layer: CUT.layer, color: DRESSED[(i + (u0 > 6 ? 2 : 0)) % 4] }); y = e; } // the dressed stone that fills between them
  // the doorway: an outer arch, a smaller one behind it, one leaf shut and the way in dark beside it
  if (!fine) { const z = PROUD(m); m.flat(lower, [[OUTER.c - 0.8, z, 11], [OUTER.c + 0.8, z, 11], ...INNER.arc(1).map(([u, y]) => [u, z, y])], [0, 1, 0], of('boards', 0x3d3732)); } else {
    const inner = moved(M, -0.36), T = DRESSED; archStones(m, lower, OUTER, { deep: 0.42, ring: 0.1, tones: T, seed: 21, sides: true, sill: false, mortar: STONE.mortar }); hoodMould(m, lower, OUTER, { gap: 0.14, wide: 0.12, out: 0.12, stops: [0.28, 0.28], look: CUT });
    m.wall(inner, { u0: 5.1, u1: 7.34, y0: 10.9, top: level(5.1, 7.34, 14.4), holes: INNER.holes, look: CUT }); archStones(m, inner, INNER, { deep: 0.3, ring: 0.14, tones: T, seed: 23, sides: true, sill: false, mortar: STONE.mortar });
    const c = INNER.c; archedBoards(m, inner, INNER, -0.2, { to: c, n: 5, wood: [0x857a6c, 0x7a7063, 0x8f8475, 0x6f665a], seed: 4, straps: [11.5, 13.0] }); m.flat(inner, [[c - 0.8, -1.7, 10.9], [c + 1.6, -1.7, 10.9], [c + 1.6, -1.7, 14.1], [c - 0.8, -1.7, 14.1]], [0, 1, 0], DARK); for (const u of [c - 0.02, c + 0.78]) m.flat(inner, [[u, -0.3, 11], [u, -1.7, 11], [u, -1.7, 14], [u, -0.3, 14]], [u > c ? -1 : 1, 0, 0], DARK); m.flat(inner, [[c - 0.8, -0.3, 13.95], [c + 0.8, -0.3, 13.95], [c + 0.8, -1.7, 13.95], [c - 0.8, -1.7, 13.95]], [0, 0, -1], DARK);
    m.flat(inner, [[c - 0.8, 0, 11.02], [c + 0.8, 0, 11.02], [c + 0.8, -1.7, 11.02], [c - 0.8, -1.7, 11.02]], [0, 0, 1], of('concrete', 0x8a5b40)); m.box(M, 5.0, 7.44, -0.4, 0.42, 10.7, 11.0, CUT);
  }
  if (m.level > 2) { m.box(M, 6.2, 6.3, 0.0, 0.016, 22.86, 22.96, DARK); m.box(M, 8.12, 8.5, 0, 0.04, 11.62, 11.9, CUT); } // a hole left by the scaffold's pole
}
function gableEdge(m, f, mid, l, r, top, cut, { flat = null } = {}) { // the copings up a gable and level at its foot
  coping(m, f, 0, { mid, top, ends: [l, r], up: 0.26, thick: 0.28, wide: 0.42, over: 0.13, long: 0.95, look: cut }); if (m.level < 2) for (const [u, y] of [l, r]) m.flat(f, [[mid, 0.13, top + 0.26], [mid, -0.42, top + 0.26], [u, -0.42, y + 0.26], [u, 0.13, y + 0.26]], [Math.sign(u - mid) * 0.5, 0, 1], cut);
  for (const [u, y] of [l, r]) m.flat(f, [[mid, -0.4, top], [u, -0.4, y], [u, -0.4, y - 0.7], [mid, -0.4, top - 0.7]], [0, -1, 0], cut); // what shows of its back over the slates
  if (flat) for (const [a, b, y] of flat) m.box(f, a, b, -0.42, 0.13, y - 0.02, y + 0.26, cut, { under: true, back: true });
}
const SLATES = { wide: 0.34, gauge: 0.25, vary: 0.2, slate: [0x63656a, 0x6b6c70, 0x5b5d63, 0x737377, 0x676468], growth: [0x9a7f4a, 0x8d8672, 0xa08c5c, 0x8f8f88] };
function nave(m) {
  const fine = m.level > 1, near = m.level > 2, n = (o) => o - E, north = SIDE.slice(0, 5).map((o) => tall(n(o))), south = SIDE.map((o) => tall(-o));
  stone(m, NORTH.f, { u0: 0, u1: NORTH.long + 0.4, y0: FOOT, top: level(0, NORTH.long + 0.4, EAVE), holes: holes(m, north) }, SHADE, 111); stone(m, SOUTH.f, { u0: 0, u1: SOUTH.long, y0: FOOT, top: level(0, SOUTH.long, EAVE), holes: holes(m, south) }, STONE, 113);
  north.forEach((p, i) => light(m, NORTH.f, p, { hood: { stops: [0.12, 0.12] }, look: CUT_SHADE, seed: 31 + i })); south.forEach((p, i) => light(m, SOUTH.f, p, { hood: { stops: [0.12, 0.12] }, seed: 41 + i }));
  const e = (u) => W - u; stone(m, EAST.f, { u0: 0, u1: W, y0: FOOT, top: [[0, 20.6], [e(11.7), 20.6], [e(MID), GABLE.top - 0.1], [e(0.95), 20.6], [W, 20.6]] }, SHADE, 115);
  // the roof, its eaves over a row of small corbels
  const L = -E, N = { f: NORTH.f, ridge: -MID }, S = { f: SOUTH.f, ridge: MID - W };
  for (const [{ f, ridge }, a, b, seed, grown] of [[N, 0.38, L - 0.38, 51, lichen({ ridge: 0.5, all: 0.06, seed: 3 })], [S, 0.38, L - 0.38, 52, lichen({ ridge: 0.4, all: 0.07, seed: 8 })]]) {
    slated(m, f, { left: () => a, right: () => b, top: [ridge, RIDGE], foot: [0.36, EAVE], grown, ...SLATES, seed }); const end = f === NORTH.f ? NORTH.long : L - 0.4, start = f === NORTH.f ? 1.0 : 0.4, stop = f === NORTH.f ? end : L - 1.0; m.flat(f, [[start, 0.36, EAVE - 0.14], [stop, 0.36, EAVE - 0.14], [stop, 0.36, EAVE + 0.02], [start, 0.36, EAVE + 0.02]], [0, 1, 0], BLACK); m.flat(f, [[start, 0.36, EAVE - 0.13], [stop, 0.36, EAVE - 0.13], [stop, 0, EAVE - 0.13], [start, 0, EAVE - 0.13]], [0, 0, -1], BLACK);
    if (near) gutter(m, f, start, stop, 0.36, EAVE - 0.02, BLACK); else if (fine) m.box(f, start, stop, 0.36, 0.47, EAVE - 0.12, EAVE - 0.01, BLACK, { under: true, back: true }); if (fine) corbelRow(m, f, { u0: start, u1: stop, n: Math.round((stop - start) / (near ? 0.44 : 0.9)), w: 0.19, y0: EAVE - 0.44, y1: EAVE - 0.13, o1: 0.2, look: f === NORTH.f ? CUT_SHADE : CUT, seed });
  }
  m.box(NORTH.f, 0.38, L - 0.38, -MID - 0.13, -MID + 0.13, RIDGE - 0.06, RIDGE + 0.09, of('concrete', 0x45474b), { under: true });
  gableEdge(m, M, MID, GABLE.l, GABLE.r, GABLE.top, CUT, { flat: [[11.68, 12.9, 20.62]] }); gableEdge(m, EAST.f, e(MID), [e(11.7), 20.6], [e(0.95), 20.6], GABLE.top, CUT_SHADE);
  if (m.level > 0) { knobCross(m, M, MID, -0.14, GABLE.top + 0.22, { high: 1.2, wide: 1.0, look: of('concrete', 0x86816f) }); knobCross(m, EAST.f, e(MID), -0.14, GABLE.top + 0.22, { high: 1.2, wide: 1.0, look: of('concrete', 0x7b776b) }); }
  clasp(m, WEST, SOUTH, [[FOOT, 14.76, 0.43], [14.76, 17.72, 0.22]], STONE, CUT, { seed: 121, wide: 0.97 }); m.box(SOUTH.f, -0.02, 0.42, 0, 0.16, 20.0, 20.62, CUT, { under: true, back: true });
  clasp(m, SOUTH, EAST, [[FOOT, 17.7, 0.6], [17.7, 20.6, 0.42]], SHADE, CUT_SHADE, { seed: 131, cap: 20.6 }); clasp(m, EAST, NORTH, [[FOOT, 17.7, 0.6], [17.7, 20.6, 0.42]], SHADE, CUT_SHADE, { seed: 141, cap: 20.6 });
  if (fine) { bentPipe(m, NORTH.f, [[1.25, 0.42, EAVE - 0.1], [1.25, 0.09, EAVE - 0.55], [1.25, 0.09, 11.2]], BLACK, 0.05); bentPipe(m, SOUTH.f, [[L - 1.25, 0.42, EAVE - 0.1], [L - 1.25, 0.09, EAVE - 0.55], [L - 1.25, 0.09, 11.2]], BLACK, 0.05); }
}

// ---- The chancel, lower and narrower, and the low flat-roofed block against the south wall
function chancel(m) {
  const near = m.level > 2, [n, s, e] = [3.5, 9.4, -25.4], ridge = 21.62, eave = 20.06, A = wallOf([s, E], [s, e]), B = wallOf([s, e], [n, e]), C = wallOf([n, e], [n, E]), l = B.long, c = l / 2, D = A.long, one = lancet(D / 2, 0.3, 14.6, 17.6, 0.95), three = [lancet(c - 1.1, 0.34, 14.3, 17.6, 0.9), lancet(c, 0.38, 14.3, 18.6, 1.05), lancet(c + 1.1, 0.34, 14.3, 17.6, 0.9)];
  stone(m, A.f, { u0: 0, u1: D, y0: FOOT, top: level(0, D, eave), holes: holes(m, [one]) }, STONE, 151); stone(m, C.f, { u0: 0, u1: D, y0: FOOT, top: level(0, D, eave), holes: holes(m, [one]) }, SHADE, 152); stone(m, B.f, { u0: 0, u1: l, y0: FOOT, top: [[0, eave], [c, ridge - 0.02], [l, eave]], holes: holes(m, three) }, SHADE, 153);
  light(m, A.f, one, { hood: {}, seed: 61 }); light(m, C.f, one, { hood: {}, seed: 62, look: CUT_SHADE }); three.forEach((p, i) => light(m, B.f, p, { ring: 0.15, hood: { stops: [0.1, 0.1] }, glass: 'stained', seed: 63 + i, look: CUT_SHADE }));
  for (const [w, k, a, b] of [[A, 71, 0, D - 0.35], [C, 72, 0.35, D]]) { slated(m, w.f, { left: () => a, right: () => b, top: [-c, ridge], foot: [0.3, eave - 0.1], grown: lichen({ ridge: 0.4, all: 0.14, seed: k }), ...SLATES, seed: k }); m.flat(w.f, [[a, 0.3, eave - 0.24], [b, 0.3, eave - 0.24], [b, 0.3, eave - 0.08], [a, 0.3, eave - 0.08]], [0, 1, 0], BLACK); m.flat(w.f, [[a, 0.3, eave - 0.23], [b, 0.3, eave - 0.23], [b, 0, eave - 0.23], [a, 0, eave - 0.23]], [0, 0, -1], BLACK); if (near) gutter(m, w.f, a, b, 0.3, eave - 0.12, BLACK); }
  m.box(A.f, 0, D - 0.35, -c - 0.12, -c + 0.12, ridge - 0.05, ridge + 0.08, of('concrete', 0x45474b), { under: true }); coping(m, B.f, 0, { mid: c, top: ridge, ends: [[0, eave], [l, eave]], up: 0.1, thick: 0.12, wide: 0.4, over: 0.06, look: CUT_SHADE });
  const F = wallOf([14.4, -3.6], [14.4, -7.1]), G = wallOf([W, -3.6], [14.4, -3.6]), H = wallOf([14.4, -7.1], [W, -7.1]), y = 12.85; for (const [w, k] of [[F, 1], [G, 2], [H, 3]]) stone(m, w.f, { u0: 0, u1: w.long, y0: FOOT, top: level(0, w.long, y), holes: k === 2 ? [{ u0: 0.4, u1: 1.25, y0: 11.1, y1: 12.5, style: 'door', leaf: 'boards', sill: false, paint: gloss(0x3a3f3b, 'black'), frame: gloss(0x3a3f3b, 'black') }] : [] }, STONE, 160 + k); m.box(M, W, 14.52, -7.22, -3.48, y, y + 0.16, of('concrete', 0xa3a39c), { under: true, back: true });
}

export function stMarysParishChurch(mesh, level_, _, Maker) { const m = new Maker(mesh, level_); tower(m); westFront(m); nave(m); chancel(m); if (m.level > 0) frontGarden(m, M); }
export const ST_MARYS_PARISH_CHURCH = { 232699474: stMarysParishChurch, 241993160: (mesh, lvl, _, Maker) => churchHall(new Maker(mesh, lvl), M) };
