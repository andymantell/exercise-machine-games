// Avoca, Hugh Town (P1413 and P1479, its camera solved with the house, within about 1 pixel; its side and back from the harbour, P131 and P120): a pale yellow villa of the same design as Belmont next door,
// raised corner blocks, two canted bays, windows in pairs under curved heads. What is its own: a nearly square hipped roof under red tiles with a finial at each end of its short ridge and roof windows but no
// chimney, a black foot, slighter cornices, deep plain reveals, a wing behind, and a wide flat-roofed part at its left called Hoopers. The house is 10.3 m wide, not the map's 18 (Hoopers runs on from it).
// Not in the photographs, so judged: the back of the flat-roofed part and Hoopers' left end (their shape is the survey's, their windows made up), the wall over Hoopers' roof, which plants grow in the beds.
// u runs along the front from its left corner as seen from the drive, o out from it; heights are above mean sea level.
import { buggy } from '../buggy.js';
import { plant } from '../garden.js';
import { PAINTS, block, chance, faced, outset, ridge, segment } from '../kit.js';
import { cantedBay, raised } from '../kit-villa.js';
import { Frame, lin } from '../parts.js';
import { LAYER } from '../textures.js';
import { lettering } from './lettering.js';

const F = new Frame(790.833, -395.735, -0.558523, -0.829489), L = 10.27, G = 24.55, BAND = 24.95, WALL = 30.88, LOW = 30.87, EAVE = 31.0, TOP = 33.9, BACK = -8.34, MID = BACK / 2, OUT = 0.29;
const of = (layer, hex) => ({ layer: LAYER[layer], color: lin(hex) }), gloss = (hex, as = 'white', rough) => ({ ...PAINTS[as], color: lin(hex), ...(rough && { door: rough }) });
const YELLOW = gloss(0xf0e8c4, 'white', 225), RAISED = gloss(0xf4edcd, 'white', 225), FOOT = gloss(0x3d434b, 'white', 205), PAINT = gloss(0xf4f4f1), DOOR = gloss(0x34392f, 'green', 110), LEAD = of('concrete', 0x8f8f86), FLAT = of('concrete', 0x6b6b68), RED = of('concrete', 0x874c3e), DARK = of('concrete', 0x15130f), IRON = gloss(0x2b2f31, 'black', 150);
const STEP = of('concrete', 0x7b4a3a), SLAB = of('concrete', 0x97928a), BRICKS = [0x94694f, 0x84594a, 0xa37a5e, 0x76503f].map((c) => of('concrete', c)), POT = of('concrete', 0x8c523d), BOARDS = of('boards', 0x8d8575), STONES = [0x6f6b5c, 0x5f5b4c, 0x8b877a, 0x56543f, 0x716a55].map((c) => of('concrete', c)), EARTH = of('concrete', 0x2b2519);
const fall = (TOP - EAVE) / (OUT - MID), HIPS = { left: 4.65, right: 4.38 };
// Slates weathered brown in patches, more so towards the ridge.
const COLD = lin(0x5d5d5f), WARM = lin(0x857555), SLATES = { ...of('slate', 0x6a675f), stain: ([x, y, z]) => { const u = (x - F.x) * F.t[0] + (z - F.z) * F.t[1], o = (x - F.x) * F.n[0] + (z - F.z) * F.n[1], k = Math.max(0, Math.min(1, chance(Math.round(u * 1.7) * 3.1 + Math.round(o * 1.7) * 7.7) * 0.6 + ((y - EAVE) / 2.9) * 0.45)); return COLD.map((g, i) => g + (WARM[i] - g) * k); } };
const RISE = 0.14, DEEP = 0.26, sash = (u0, u1, y0, y1, more) => ({ u0, u1, y0, y1, style: { split: [], grid: [2, 2], net: 'full' }, make: 'sash', paint: PAINT, frame: 0.06, deep: DEEP, ajar: false, sill: false, ...more });
const UP = [[1.27, 2.05], [2.48, 3.28], [4.58, 5.6], [6.98, 7.77], [8.22, 8.99]], UP0 = 28.79, UP1 = 30.45;

// What lies on a hole's foot: the white wooden sill before the sash.
const ledge = (m, g, h, d = DEEP) => { if (m.level > 1) block(m, g, h.u0 + 0.005, h.u1 - 0.005, -d, -0.03, h.y0, h.y0 + 0.05, PAINT, { c: 0.008 }); };

function house(m) {
  const f = F, some = m.level > 0.5, fine = m.level > 1, near = m.level > 2, box = (a, b, p, q, y, z, look, more) => m.box(f, a, b, p, q, y, z, look, { under: true, ...more }), door = { u0: 4.55, u1: 5.58, y0: 24.86, y1: 27.62, style: null, deep: 0.45, sill: false };
  const ups = UP.map(([a, b]) => sash(a, b, UP0, UP1)); m.wall(f, { u0: 0, u1: L, y0: BAND, top: [[0, WALL], [L, WALL]], look: YELLOW, holes: [...ups, { ...door, y0: BAND }] }); m.wall(f, { u0: 0, u1: L, o: 0.012, y0: G - 0.5, top: [[0, BAND], [L, BAND]], look: FOOT, holes: [{ ...door, y1: BAND, deep: 0.05 }] });
  if (fine) for (const w of [...ups, door]) { segment(m, f, w, { rise: RISE, look: YELLOW, paint: w === door ? null : PAINT, depth: w === door ? 0.45 : DEEP }); if (w !== door) ledge(m, f, w); }
  if (some) for (const [a, b] of [[1.22, 3.55], [4.5, 5.93], [6.92, 9.24]]) block(m, f, a, b, -0.02, 0.09, 28.63, UP0 + 0.004, RAISED, { c: 0.015 }); // a stone sill under each pair
  // raised blocks up the corners and round every opening on the front
  if (fine) {
    const H = 0.325, { one: B, run } = raised(m, f, RAISED, H), tip = 30.76;
    for (let i = 0, y = tip - H; y > BAND - 0.1; y -= H, i++) { const w = i % 2 ? 0.22 : 0.49, z = Math.max(25.16, y); if (y + H < 25.2) break; B(0, w, Math.max(BAND + 0.01, y), y + H); B(L - w, L, z, y + H); }
    for (const [a, b] of [[1.27, 3.28], [4.58, 5.6], [6.98, 8.99]]) { run(a, -1, UP0, 30.42, 0.4, 0.24); run(b, 1, UP0, 30.42, 0.4, 0.24); }
    for (const [a, b] of [[2.05, 2.48], [7.77, 8.22]]) for (let y = UP0; y < 30.4; y += H) B(a, b, y, Math.min(30.42, y + H));
    run(door.u0, -1, BAND + 0.02, 27.5, 0.36, 0.22); run(door.u1, 1, BAND + 0.02, 27.5, 0.36, 0.22);
    const mid = (door.u0 + door.u1) / 2; for (let k = 0; k < 5; k++) block(m, f, k + 0.012, k + 0.988, -0.01, 0.022, 0.97, 1.3 + (k === 2 ? 0.05 : 0), RAISED, { c: 0.008, way: ([k2, o, r]) => { const t = (k2 / 5 - 0.5) * 1.22; return [mid + Math.sin(t) * r * 1.02, o, 26.63 + Math.cos(t) * r]; } }); // the stones over its door
    block(m, f, L - 0.23, L + 0.03, -0.42, 0.035, G - 0.5, 25.16, FOOT, { c: 0.012, back: true }); // the black foot stands higher and prouder round the corner
  }
  // the door: a dark leaf, a light over it, steps
  const P = -0.45, u0 = door.u0, u1 = door.u1, bar = (a, b, y, z, t, look = PAINT) => block(m, f, a, b, P, P + t, y, z, look, { c: 0.006 });
  m.flat(f, [[u0, P, 24.86], [u1, P, 24.86], [u1, P, 27.62], [u0, P, 27.62]], [0, 1, 0], DOOR); m.flat(f, [[u0, P, 24.862], [u1, P, 24.862], [u1, 0.012, 24.862], [u0, 0.012, 24.862]], [0, 0, 1], STEP);
  if (fine) {
    m.flat(f, [[u0 + 0.07, P + 0.02, 27.21], [u1 - 0.07, P + 0.02, 27.21], [u1 - 0.07, P + 0.02, 27.55], [u0 + 0.07, P + 0.02, 27.55]], [0, 1, 0], { layer: LAYER.render, color: lin(0xffffff), open: 7, whole: true, door: 1, seed: 90, face: [0.9, 0.34], uv: (p) => [(p[0] - f.x) * f.t[0] + (p[2] - f.z) * f.t[1] - u0, p[1] - 27.21] });
    bar(u0, u0 + 0.07, 24.87, 27.58, 0.09); bar(u1 - 0.07, u1, 24.87, 27.58, 0.09); bar(u0 + 0.07, u1 - 0.07, 27.12, 27.21, 0.08); for (const a of [u0 + 0.07, 5.03]) for (const [y, z] of [[24.95, 25.6], [25.75, 27.05]]) for (const [p, q, r, t] of [[0.03, 0.06, y, z], [0.4, 0.43, y, z], [0.06, 0.4, y, y + 0.03], [0.06, 0.4, z - 0.03, z]]) bar(a + p, a + q, r, t, 0.028, DOOR); block(m, f, u0 + 0.11, u0 + 0.13, P + 0.04, P + 0.08, 25.78, 25.95, gloss(0xb59a55, 'varnish', 90)); // two tall panels over two short ones, a pull handle
  }
  block(m, f, 4.6, 5.56, 0, 0.36, 24.4, 24.8, STEP, { c: 0.012 });
  if (fine) { // a white bulkhead lamp by the arch; the name in small raised letters
    const [x, , z] = f.at(5.8, 0.12, 0); block(m, f, 5.73, 5.87, 0, 0.05, 27.2, 27.46, IRON, { c: 0.01 }); m.mesh.lathe({ x, z, sides: near ? 14 : 7, rings: [[0.001, 27.17], [0.075, 27.18], [0.095, 27.22], [0.095, 27.42], [0.07, 27.47], [0.001, 27.49]], ...gloss(0xe9e6da, 'white', 60) }); lettering(m, f, 'avoca', { mid: 4.12, o: 0.03, y: 26.745, high: 0.095, wide: 0.4, look: gloss(0x4b4a40, 'brown', 120) });
  }
  for (const a of [0.94, 6.68]) bay(m, a);
  // the right-hand side: plain walls, single windows, two rain pipes; the left one stands over Hoopers' roof
  const R = f.across(L, 0, 1), r = (o) => { const p = f.at(L, o, 0); return (p[0] - R.x) * R.t[0] + (p[2] - R.z) * R.t[1]; }, S = (o1, o0, y0, y1, more) => { const [a, b] = [r(o0), r(o1)].sort((p, q) => p - q); return sash(a, b, y0, y1, { deep: 0.17, ...more }); }, ends = [r(0), r(BACK)].sort((p, q) => p - q);
  const tall = [S(-1.42, -0.68, 28.82, 30.46), S(-6.55, -5.68, 28.82, 30.43), S(-1.37, -0.63, 25.57, 27.38)], small = [S(-5.92, -5.34, 26.15, 27.43, { style: { split: [], vent: [0.68] }, make: 'casement' }), S(-6.94, -6.34, 26.15, 27.38, { style: { split: [], vent: [0.68] }, make: 'casement' })];
  m.wall(R, { u0: ends[0], u1: ends[1], y0: BAND, top: [[ends[0], WALL], [ends[1], WALL]], look: YELLOW, holes: some ? [...tall, ...small] : [] }); m.wall(R, { u0: ends[0], u1: ends[1], o: 0.012, y0: G - 0.6, top: [[ends[0], BAND], [ends[1], BAND]], look: FOOT });
  if (fine) for (const h of [...tall, ...small]) { segment(m, R, h, { rise: 0.11, look: YELLOW, paint: PAINT, depth: 0.17 }); block(m, R, h.u0 - 0.1, h.u1 + 0.1, -0.02, 0.08, h.y0 - 0.15, h.y0 - 0.02, YELLOW, { c: 0.015 }); ledge(m, R, h, 0.17); }
  m.pipe(R, r(-7.32), 0.012, 24.4, WALL - 0.03, PAINT); if (fine) m.mesh.bar(R.at(r(-5.08), 0.04, 24.5), R.at(r(-5.08), 0.04, 27.8), 0.022, YELLOW, near ? 8 : 5);
  const left = f.across(0, 0, -1), l = (o) => { const p = f.at(0, o, 0); return (p[0] - left.x) * left.t[0] + (p[2] - left.z) * left.t[1]; }, le = [l(0), l(BACK)].sort((p, q) => p - q), w = (o) => { const c = l(o); return sash(c - 0.4, c + 0.4, UP0 + 0.1, UP1, { deep: 0.17 }); }; m.wall(left, { u0: le[0], u1: le[1], y0: 27.8, top: [[le[0], WALL], [le[1], WALL]], look: YELLOW, holes: some ? [w(-1.1), w(-6.1)] : [] });
  const rear = f.back(0, 0); m.wall(rear, { u0: -L, u1: 0, o: -BACK, y0: 27.6, top: [[-L, WALL], [0, WALL]], look: YELLOW, holes: some ? [sash(-2.6, -1.7, 28.9, 30.2, { deep: 0.17 })] : [] });
  // eaves: a boxed white board and gutter all round; the roof, its hips and ridge in red tiles
  m.roof(f, { u0: -OUT, u1: L + OUT, mid: MID, ridge: TOP, front: [0, EAVE + OUT * fall], back: [BACK, EAVE + OUT * fall], cover: SLATES, eaves: OUT, spout: PAINT, tiles: RED, hip: HIPS });
  const ring = [[-OUT, BACK - OUT], [-OUT, OUT], [L + OUT, OUT], [L + OUT, BACK - OUT], [-OUT, BACK - OUT]]; for (let i = 1; i < 5; i++) { const p = f.at(...ring[i - 1], 0), q = f.at(...ring[i], 0), g = new Frame(p[0], p[2], q[0] - p[0], q[2] - p[2]), long = Math.hypot(q[0] - p[0], q[2] - p[2]); m.box(g, 0, long, -0.04, 0, LOW - 0.01, EAVE, PAINT, { under: true }); }
  m.flat(f, ring.slice(0, 4).map(([u, o]) => [u, o, LOW]), [0, 0, -1], PAINT);
  if (fine) for (const [u, h] of [[HIPS.left - OUT + 0.1, 0.36], [L + OUT - HIPS.right - 0.1, 0.24]]) { const [x, , z] = f.at(u, MID, 0), y = TOP + 0.2; m.mesh.lathe({ x, z, sides: near ? 10 : 6, rings: [[0.07, y - 0.06], [0.05, y + 0.02], [0.022, y + 0.06], [0.02, y + h * 0.55], [0.045, y + h * 0.7], [0.045, y + h * 0.82], [0.018, y + h * 0.92], [0.001, y + h]], ...of('concrete', 0x5d3a30) }); } // a finial at each end of the ridge
  // two roof windows on the right-hand slope, one behind
  const hip = f.across(L - HIPS.right, MID, 1), at = (o) => { const p = f.at(L - HIPS.right, o, 0); return (p[0] - hip.x) * hip.t[0] + (p[2] - hip.z) * hip.t[1]; }, span = HIPS.right + OUT; if (some) { for (const o of [-3.42, -4.98]) m.skylight(hip, { u0: at(o) - 0.39, u1: at(o) + 0.39, mid: 0, ridge: TOP, o: span, y: EAVE, from: (TOP - 32.78) / (TOP - EAVE), to: (TOP - 31.95) / (TOP - EAVE) }); m.skylight(rear, { u0: -5.4, u1: -4.62, mid: -MID, ridge: TOP, o: -BACK + OUT, y: EAVE, from: 0.38, to: 0.67 }); }
}

// A bay: a sill all round over the black foot, three sashes, a slight cornice, a flat lead lid.
function bay(m, a) {
  const fine = m.level > 1, w = (k) => (k === 2 ? 0.585 : 0.21);
  cantedBay(m, F, a, { wide: 2.69, splay: 0.545, deep: 0.9, ground: 24.35, band: BAND, top: 28.22, lid: 28.3, over: 0.05, look: YELLOW, foot: FOOT, trim: RAISED, paint: PAINT, lead: LEAD, rise: (k) => (k === 2 ? RISE : 0.1), depth: 0.2,
    win: (l, k) => sash(l / 2 - w(k), l / 2 + w(k), 25.55, 27.48, { deep: k === 2 ? DEEP : 0.12, style: { split: [], grid: k === 2 ? [2, 2] : [1, 2], net: 'full' } }),
    each: (g, l, k) => { ledge(m, g, { u0: l / 2 - w(k), u1: l / 2 + w(k), y0: 25.55 }, k === 2 ? DEEP : 0.12); if (fine && k === 2) for (let i = 0; i < 3; i++) m.box(g, l / 2 - 0.1, l / 2 + 0.1, 0.015, 0.024, 24.68 + i * 0.042, 24.7 + i * 0.042, DARK, { under: true }); },
    sill: [[0, 25.36], [0.05, 25.38], [0.06, 25.4], [0.06, 25.47], [0, 25.5]], plain: [[0, 28.05], [0.06, 28.12], [0.06, 28.22]],
    cornice: [[0, 28.03], [0.025, 28.04], [0.03, 28.08], [0.055, 28.12], [0.065, 28.15], [0.065, 28.22], [0.05, 28.225]] });
}

// Walls along a line of corners with a flat roof's deep white edge at their heads; `holes` by the number of the side.
function flatWalls(m, line, y0, top, look, holes = {}, edge = 0.27) {
  const f = F, ring = m.level > 1 ? outset(line, 0.12) : line;
  for (let i = 1; i < line.length; i++) { const make = (a, b) => { const p = f.at(...a, 0), q = f.at(...b, 0); return [new Frame(p[0], p[2], q[0] - p[0], q[2] - p[2]), Math.hypot(q[0] - p[0], q[2] - p[2])]; }, [g, l] = make(line[i - 1], line[i]), [e, n] = make(ring[i - 1], ring[i]); m.wall(g, { u0: 0, u1: l, y0, top: [[0, top - 0.05], [l, top - 0.05]], look, holes: m.level > 0.5 ? holes[i] ?? [] : [] }); m.box(e, 0, n, -0.14, 0, top - edge, top + 0.03, PAINT, { under: true, back: true }); }
}

function rest(m) {
  const f = F, some = m.level > 0.5, top = (a, b, p, q, y) => m.flat(f, [[a, p, y], [b, p, y], [b, q, y], [a, q, y]], [0, 0, 1], { ...FLAT, whole: true }), pane = (a, b, y0, y1, n = 2, more) => ({ u0: a, u1: b, y0, y1, style: n, paint: PAINT, deep: 0.12, make: 'casement', ajar: false, sill: false, ...more });
  // the wing behind, two storeys under a flat roof, and the lower box against its back
  const Z = -12.55; flatWalls(m, [[L, BACK], [L, Z], [3.7, Z], [3.7, BACK]], G - 0.6, 30.68, YELLOW, { 1: [pane(1.26, 2.26, 28.6, 29.7, 1)], 2: [pane(0.7, 1.6, 28.7, 29.7, 1)] }, 0.23); top(3.7, L, Z, BACK, 30.66);
  flatWalls(m, [[8.1, Z], [8.1, -13.4], [4.4, -13.4], [4.4, Z]], 27.6, 30.22, YELLOW, { 2: [pane(1.9, 2.7, 28.6, 29.6, 1)] }, 0.2); top(4.4, 8.1, -13.4, Z, 30.2);
  // Hoopers, on from the front, stepping back at its left
  const y = 28.05, A = [[-14.8, -14.1], [-14.8, -4.1], [-11.8, -4.1], [-11.8, -3.1], [-6.25, -3.1], [-6.25, 0.1], [0, 0.1], [0, -0.05]]; flatWalls(m, A, G - 0.4, y, YELLOW, { 1: [pane(3, 4.4, 26, 27.2)], 2: [pane(0.8, 2.2, 26, 27.2)], 4: [pane(0.7, 2.1, 26, 27.2), { u0: 3.3, u1: 4.2, y0: 24.9, y1: 27, style: 'door', leaf: 'half', paint: PAINT, deep: 0.12, sill: false }], 6: [pane(0.57, 2.23, 25.96, 27.08, { split: [0.5], net: 'full' }), pane(3.76, 5.91, 25.96, 27.25, { split: [0.27], net: 'full' })] });
  top(-14.8, -11.8, -14.1, -4.1, y - 0.02); top(-11.8, -6.25, -14.1, -3.1, y - 0.02); top(-6.25, 0, -8.34, 0.1, y - 0.02); if (some) m.box(f, -8.6, -7.5, -6.8, -4.8, y - 0.05, 28.8, PAINT);
  if (m.level > 1) for (const [a, b] of [[-5.68, -4.02], [-2.49, -0.34]]) block(m, f, a - 0.04, b + 0.04, -0.03, 0.14, 25.88, 25.96, PAINT, { c: 0.01 });
  // the flat-roofed rooms behind it all
  const z = 27.75, B = [[L, Z], [L, -12.2], [12.5, -12.2], [12.5, -14.2], [10.8, -14.2], [10.8, -19.8], [4.1, -19.8], [4.1, -18.5], [-3, -18.5], [-3.1, -21.5], [-4.6, -21.5], [-9.8, -18.5], [-9.8, -14.1], [-14.8, -14.1]].slice(1);
  flatWalls(m, B, G - 0.4, z, YELLOW, { 1: [{ u0: 0.6, u1: 1.5, y0: 24.8, y1: 26.85, style: 'door', leaf: 'half', paint: PAINT, deep: 0.12, sill: false }], 4: [pane(1.2, 2.6, 26, 27.2)], 5: [pane(1, 2.4, 26, 27.2), pane(4, 5.4, 26, 27.2)], 7: [pane(1.2, 2.6, 26, 27.2), pane(4.2, 5.6, 26, 27.2)] });
  top(L, 12.5, -14.2, -12.2, z - 0.02); top(-9.8, 10.8, -18.5, Z, z - 0.02); top(4.1, 10.8, -19.8, -18.5, z - 0.02); top(-9.8, 3.7, -14.1, -8.34, z - 0.02); m.flat(f, [[-9.8, -18.5, z - 0.02], [-3, -18.5, z - 0.02], [-3.1, -21.5, z - 0.02], [-4.6, -21.5, z - 0.02]], [0, 0, 1], { ...FLAT, whole: true });
}

function garden(m) {
  const f = F, some = m.level > 0.5, fine = m.level > 1, near = m.level > 2, at = (kind, u, o, h, size, a = 0) => { const [x, , z] = f.at(u, o, 0); return [kind, x, z, h, size, a, 0]; };
  if (!some) return;
  block(m, f, -6.2, 4.55, 0.02, 1.4, 24.3, 24.72, SLAB, { c: 0.015 }); // the concrete path before Hoopers and the left bay
  // a boarded screen out from the wall, a pier of bricks by the bay, the buggy
  const s = f.across(-3.34, 0, 1); { const e = [f.at(-3.34, 0.1, 0), f.at(-3.34, 0.95, 0)].map((p) => (p[0] - s.x) * s.t[0] + (p[2] - s.z) * s.t[1]).sort((p, q) => p - q); m.box(s, e[0], e[1], -0.03, 0.03, 24.72, 26.36, BOARDS, { back: true }); if (fine) for (const h of [24.95, 26.1]) m.box(s, e[0], e[1], 0.03, 0.06, h, h + 0.09, BOARDS, { under: true }); }
  if (!fine) m.box(f, 0.02, 0.5, 0.14, 0.6, 24.72, 25.47, BRICKS[0]); else for (let k = 0; k < 10; k++) for (let i = 0; i < 4; i++) { const h = 24.72 + k * 0.075, [a, b, p, q] = k % 2 ? [[0.02, 0.25, 0.14, 0.37], [0.25, 0.48, 0.14, 0.37], [0.02, 0.25, 0.37, 0.6], [0.25, 0.48, 0.37, 0.6]][i] : [[0.02, 0.137, 0.14, 0.6], [0.137, 0.254, 0.14, 0.6], [0.254, 0.37, 0.14, 0.6], [0.37, 0.48, 0.14, 0.6]][i]; block(m, f, a + 0.004, b - 0.004, p + 0.004, q - 0.004, h + 0.004, h + 0.072, BRICKS[Math.floor(chance(k * 4 + i) * 4)], { back: true, c: 0.006 }); }
  buggy(m, f, -0.95, 2.05, 24.6, 0.12);
  // black railings by the side wall, with a trough on them
  m.railing(f, [[L + 0.02, -1.35], [L + 0.9, -1.35], [L + 0.9, -7.2]], 24.55, { high: 0.88, gap: 0.14, board: 0.022, look: IRON }); if (fine) m.box(f, L + 0.8, L + 1.0, -3.76, -2.98, 25.38, 25.57, POT, { under: true, back: true });
  // the lawn's little black lantern, white pebbles where the lawn begins
  if (fine) { const [x, , z] = f.at(16.56, 5.69, 0), g = 23.72, l = (rings, look) => m.mesh.lathe({ x, z, sides: near ? 10 : 6, rings: rings.map(([r, h]) => [r, g + h]), ...look }); l([[0.022, -0.1], [0.022, 0.24], [0.05, 0.25], [0.05, 0.27]], IRON); l([[0.045, 0.27], [0.06, 0.38]], gloss(0xcfd0c6, 'white', 40)); l([[0.085, 0.38], [0.08, 0.395], [0.02, 0.45], [0.012, 0.48], [0.001, 0.49]], IRON); }
  if (near) for (let i = 0; i < 46; i++) { const k = chance(i * 1.7), u = 14.45 - 0.3 * k + (chance(i * 3.1) - 0.5) * 0.3, o = 2.4 - 1.6 * k + (chance(i * 5.9) - 0.5) * 0.2, w = 0.035 + 0.03 * chance(i * 2.3), [x, , z] = f.at(u, o, 0), g = 24.0 + 0.04 * (2.4 - o); m.mesh.lathe({ x, z, sides: 6, rings: [[w, g - 0.02], [w * 0.95, g + w * 0.4], [w * 0.5, g + w * 0.8], [0.001, g + w * 0.9]], ...of('concrete', [0xdcd8cd, 0xc9c4b8, 0xe6e3da][i % 3]) }); }
  // the bank at the drive's left: a rough wall of small boulders, laid stone by stone, its foot on the drive
  const foot = [[17.3, 12.3, 22.75], [16.95, 11.2, 22.98], [16.3, 10.35, 23.12], [15.4, 9.6, 23.3], [14.35, 8.75, 23.48], [13.3, 7.95, 23.7], [12.1, 7.15, 23.9]], tops = [0.95, 0.9, 0.82, 0.72, 0.62, 0.5, 0.36];
  for (let i = foot.length - 1; i > 0; i--) {
    const [a, p, h0] = foot[i - 1], [b, q, h1] = foot[i], A = f.at(a, p, 0), B = f.at(b, q, 0), g = new Frame(A[0], A[2], B[0] - A[0], B[2] - A[2]), l = Math.hypot(b - a, q - p), h = (u) => h0 + ((h1 - h0) * u) / l, t = (u) => tops[i - 1] + ((tops[i] - tops[i - 1]) * u) / l, way = g.n[0] * f.t[0] + g.n[1] * f.t[1] > 0 ? 1 : -1;
    m.flat(g, [[0, -way * 0.06, h0 - 0.3], [l, -way * 0.06, h1 - 0.3], [l, -way * 0.06, h1 + tops[i]], [0, -way * 0.06, h0 + tops[i - 1]]], [0, way, 0], fine ? EARTH : STONES[0]); m.flat(g, [[0, -way * 0.06, h0 + tops[i - 1]], [l, -way * 0.06, h1 + tops[i]], [l, -way * 1.3, h1 + tops[i] + 0.12], [0, -way * 1.3, h0 + tops[i - 1] + 0.12]], [0, 0, 1], EARTH); if (fine) for (const [p0, p1, d0, d1] of [[1.3, 3.1, 0.12, 0.08], [3.1, 4.1, 0.08, -0.9]]) m.flat(g, [[0, -way * p0, h0 + tops[i - 1] + d0], [l, -way * p0, h1 + tops[i] + d0], [l, -way * p1, h1 + tops[i] + d1], [0, -way * p1, h0 + tops[i - 1] + d1]], [0, 0, 1], EARTH);
    if (fine && way > 0) for (let r = 0, y = -0.06; r < 5; r++) { const high = 0.2 + 0.1 * chance(r * 3.3 + i); for (let u = -0.12 * chance(r * 7 + i), k = 0; u < l; k++) { const w = 0.24 + 0.36 * chance(r * 11 + i * 5 + k * 2.7), c = Math.min(l, Math.max(0, u + w / 2)); if (y + high * 0.6 < t(c)) faced(m, g, u, u + w, -0.05, h(c) + y, h(c) + Math.min(y + high, t(c) + 0.06), 0.1 + 0.05 * chance(k * 3.7 + r), i * 9 + r * 5 + k * 1.3, STONES[Math.floor(chance(k * 5.1 + r * 2.3 + i) * 5)]); u += w * 0.96; } y += high * 0.93; }
  }
  // in the bed: clipped conifers, gold and dark, over heathers, daisies and small shrubs
  const rows = [at('goldconifer', 13.7, 12.05, 24.62, 0.82, 1), at('darkconifer', 12.9, 10.4, 24.42, 0.95, 2), at('goldconifer', 11.6, 8.85, 24.42, 0.72, 4), at('darkconifer', 11.95, 9.1, 24.3, 0.8, 5), at('hebe', 13.4, 11.2, 23.9, 0.6, 3), at('rosemary', 12.2, 8.6, 24.1, 0.6, 5), at('heathery', 15.4, 11.6, 23.85, 0.78, 6), at('heathery', 14.6, 10.7, 23.95, 0.7, 7), at('heathery', 14.0, 9.75, 24.0, 0.55, 8), at('hebe', 13.2, 9.1, 24.05, 0.55, 9), at('heathery', 16.0, 12.2, 23.75, 0.7, 2), at('heathery', 11.2, 7.75, 24.1, 0.5, 3), at('heathery', 16.2, 11.3, 23.8, 0.55, 4), at('gazania', 13.05, 8.75, 24.2, 0.42, 1)];
  if (fine) for (const [i, [u, o, h, size]] of [[11.0, 9.3, 24.25, 0.6], [12.0, 10.6, 24.15, 0.7], [12.9, 11.6, 24.1, 0.65], [14.6, 12.7, 23.95, 0.7], [15.6, 13.2, 23.8, 0.65], [13.9, 11.4, 24.0, 0.6], [10.4, 8.4, 24.3, 0.5]].entries()) rows.push(at('heathery', u, o, h, size, i + 3)); // the back of the bed
  if (fine) { rows.push(at('stonecrop', 14.9, 10.0, 23.9, 0.5, 3), at('russet', 14.6, 10.7, 23.9, 0.5, 3), at('stonecrop', 14.0, 9.05, 23.95, 0.45, 6), at('straps', 12.7, 8.4, 24.1, 0.4, 5), at('daisies', 14.6, 10.7, 23.95, 0.7, 5));
    for (let i = 0; i < 17; i++) { const k = (i / 17) * (foot.length - 1), n = Math.floor(k), t = k - n, [a, p, h] = foot[n].map((v, j) => v + (foot[n + 1][j] - v) * t), top = h + tops[n] + (tops[n + 1] - tops[n]) * t, back = 0.15 + 0.7 * chance(i * 3.3); rows.push(at(i % 5 === 3 ? 'hebe' : 'heathery', a - 0.62 * back, p + 0.78 * back, top - 0.08, 0.36 + 0.2 * chance(i * 5.1), i)); } } // low growth all along the wall's head, hanging over it here and there
  // by the door a pot and a low dark shrub; to the right of the drive a tall hydrangea hedge and, before it, mauve and purple heads going brown
  rows.push(at('hebe', 4.0, 0.4, 24.72, 0.34, 1), at('leafy', 5.92, 0.55, 24.72, 0.3, 2)); if (fine) { const [x, , z] = f.at(5.92, 0.55, 0); m.mesh.lathe({ x, z, sides: near ? 18 : 8, rings: [[0.12, 24.4], [0.16, 24.5], [0.2, 24.7], [0.21, 24.74], [0.18, 24.74], [0.001, 24.7]], ...POT }); }
  rows.push(at('fadedhydrangea', 20.75, 10.85, 22.95, 0.92, 1), at('fadedhydrangea', 21.25, 11.5, 22.85, 0.9, 3), at('fadedhydrangea', 20.2, 10.2, 23.1, 0.7, 2), at('fadedhydrangea', 21.5, 10.6, 23.2, 0.95, 4), at('laurel', 21.5, 8.6, 23.5, 1.9, 4), at('laurel', 22.0, 8.5, 24.6, 1.8, 5), at('laurel', 22.5, 8.6, 25.6, 1.5, 8), at('laurel', 24.0, 8.6, 23.6, 2.3, 6), at('laurel', 25.0, 10.6, 23.3, 2.2, 7), at('straps', 17.6, 7.4, 23.4, 0.4, 1), at('stonecrop', 17.9, 8.2, 23.3, 0.4, 2), at('bush', 18.6, 8.8, 23.2, 0.36, 3), at('heathery', 19.3, 9.5, 23.1, 0.4, 3));
  plant(m.mesh, rows, m.level, true);
}

export const AVOCA = { 232913825: (mesh, level, b, Maker) => { const m = new Maker(mesh, level); house(m); rest(m); garden(m); } };
