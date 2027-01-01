// The three houses past Porthcressa View, Hugh Town, facing the green behind the beach (OpenStreetMap 232764298, 992434007 and 992434008, going east): the same builder's plan as the View, each set
// forward of or behind the next, the middle one the other way round, and the first with a slated porch and a walled front garden.
// P447 looks at all three from across the bay, P22 from the sea wall, P1431 from the Garrison, P24 and P1403 from the air; P1400 has the last one's far corner. Solved together with the white house by
// the beach (porthcressabeach.js) and the laser survey's roofs, within about 2 pixels; the heights come out a metre or so above the View's, on the same plan to the centimetre.
// Not seen, so judged: the doors themselves, the small openings at the backs, the rooms, the garden behind its wall.
// u runs along each front from its left end as seen from the green, o out from the stone's face; heights are above mean sea level.
import { ashlar, gutter, ridge, slateEdge } from '../kit.js';
import { plant } from '../garden.js';
import { LAYER } from '../textures.js';
import { Frame, lin } from '../parts.js';
import OWN from './own.gen.js';
import { lineWall } from './garrisongate.js';
import { BACK, BACKHUNG, BRASS, DARK, EAVE, EDGE, FALL, FELT, FOOT, GAP, GRANITE, HANG, HUNG, LEAD, MID, PALE, PIERS, RENDER, RIDGE, SHADES, SOFFIT, WHITE, gablet, hang, light, masonry } from './porthcressaview.js';
import { pier, plain, slates } from './silverstreet.js';

const of = (layer, hex) => ({ layer: LAYER[layer], color: lin(hex) }), SLATE = of('slate', 0x57524d), STEP = of('concrete', 0x9a958a), CUT = [0xa39a88, 0x978e7e, 0xaca28f, 0x8d8576].map((c) => of('concrete', c));
const OUT = { B: [0.6555, -0.7552], D: [0.6683, -0.7439] }, from = (x, z, [a, b], u, o) => new Frame(x + a * u - b * o, z + b * u + a * o, a, b);
const HOUSES = [ // L: how long its front is. up, over: the wide window above and the one under the gablet; c: the gablet's middle; low: the window below; gate: the doorway
  { id: 232764298, f: from(290.206, -478.947, OUT.D, 0, -0.245), L: 6.03, drop: 1.51, ground: 6.15, seed: 71, up: [0.9, 2.74], over: [4.47, 5.73], c: 5.1, low: [0.85, 3.2], porch: [3.85, 6.1] },
  { id: 992434007, f: from(303.688, -483.749, OUT.B, -6.25, -1.63), L: 6.25, drop: 1.05, ground: 5.95, seed: 83, up: [3.8, 5.64], over: [0.9, 2.16], c: 1.53, low: [3.12, 5.47], gate: [0.72, 1.85], turned: true, gable: true },
  { id: 992434008, f: from(303.688, -483.749, OUT.B, 0, -0.43), L: 6.74, drop: 1.08, ground: 5.8, seed: 97, up: [1.06, 2.94], over: [4.43, 5.69], c: 5.06, low: [0.87, 3.2], gate: [4.36, 5.45], flue: true, annex: true },
];
const BASE = 4.6, REACH = 0.45;

function doorway(m, h) {
  const f = h.f, [a, b] = h.gate, y0 = h.ground + 0.2, y1 = 6.85 + h.drop, D = -REACH, s = h.turned ? -1 : 1, edge = h.turned ? b : a, c = edge + s * 0.76, other = h.turned ? a : b;
  if (m.level < 1) { m.flat(f, [[a, 0.03, y0], [b, 0.03, y0], [b, 0.03, y1], [a, 0.03, y1]], [0, 1, 0], DARK); return; }
  for (const [u, way] of [[a, 1], [b, -1]]) { const g = f.across(u, 0, way), [p, q] = way > 0 ? [0, REACH] : [-REACH, 0]; m.wall(g, { u0: p, u1: q, o: -0.012, y0: BASE, top: [[p, y1], [q, y1]], look: GRANITE }); }
  m.flat(f, [[a, 0.02, y1], [b, 0.02, y1], [b, D, y1], [a, D, y1]], [0, 0, -1], WHITE); m.flat(f, [[a, D, y0 - 0.1], [b, D, y0 - 0.1], [b, D, y1], [a, D, y1]], [0, 1, 0], WHITE); m.box(f, a, b, D, 0.05, BASE, y0, STEP);
  const paint = { paint: WHITE, ajar: false, deep: 0 }, [p, q] = [Math.min(edge, c), Math.max(edge, c)], [r, t] = [Math.min(c, other), Math.max(c, other)], mid = y0 + (y1 - y0) * 0.44;
  m.window(f, D + 0.02, { u0: p, u1: q, y0: y0 + 0.02, y1, style: 'door', leaf: 'glazed', panes: [1, 2], ...paint, frame: WHITE, step: false, lock: h.turned ? 'left' : 'right', plate: false }); // the leaf, and beside it a fixed light over a white panel
  m.window(f, D + 0.02, { u0: r, u1: t, y0: mid, y1, style: { split: [] }, make: 'casement', frame: 0.06, ...paint }); m.box(f, r, t, D, D + 0.05, y0 + 0.02, mid, WHITE, { under: true });
}

// The first house's porch: stone piers, white boards in its gable, slates running back into the wall.
function porch(m, h) {
  const f = h.f, [a, b] = h.porch, fine = m.level > 1, near = m.level > 2, O = 1.55, foot = BASE, eave = 8.28, c = (a + b) / 2, half = (b - a) / 2 + 0.1, top = eave + 1.35, T = 0.04, left = f.across(a, 0, -1), y0 = h.ground + 0.15;
  const pane = light(0.35, 1.2, 7.0, 8.05, { split: [] }); if (m.level > 2) ashlar(m, left, { u0: 0, u1: O, y0: foot, top: [[0, eave], [O, eave]], holes: [pane] }, { ...masonry(h), seed: 4 }); else plain(m, left, { u0: 0, u1: O, y0: foot, top: [[0, eave], [O, eave]], look: GRANITE, holes: [pane] });
  m.wall(f.across(b, 0, 1), { u0: -O, u1: 0, y0: foot, top: [[-O, eave], [0, eave]], look: GRANITE });
  const wall = { u0: a, u1: b, o: O, y0: foot, top: [[a, eave - 0.02], [b, eave - 0.02]], holes: [{ u0: a + 0.48, u1: b - 0.3, y0: foot + 0.1, y1: eave - 0.1, style: null, sill: false, deep: 0.1 }] };
  if (near) ashlar(m, f, wall, { ...masonry(h), seed: 14 }); else m.wall(f, { ...wall, look: GRANITE });
  const [p, q] = [a + 0.48, b - 0.3], d = q - 0.34, o = O - 0.12; m.box(f, p, q, o - 0.3, O - 0.02, foot, y0, STEP); m.window(f, o, { u0: p, u1: d, y0, y1: eave - 0.1, style: 'door', leaf: 'glazed', panes: [1, 2], paint: WHITE, frame: WHITE, step: false, lock: 'left', plate: false, ajar: false }); m.window(f, o, { u0: d, u1: q, y0, y1: eave - 0.1, style: { split: [], vent: [0.44] }, make: 'casement', paint: WHITE, frame: 0.06, ajar: false });
  m.flat(f, [[c - half, O + 0.02, eave], [c + half, O + 0.02, eave], [c, O + 0.02, top]], [0, 1, 0], WHITE); if (fine) for (const s of [-1, 1]) m.mesh.bar(f.at(c + s * half, O + 0.13, eave + 0.02), f.at(c, O + 0.13, top + 0.02), 0.05, WHITE, 5); // its barge boards
  for (const s of [-1, 1]) { const e = c + s * (half + 0.06), y = eave - 0.06; m.flat(f, [[c, O + 0.16, top + T], [c, -0.05, top + T], [e, -0.05, y + T], [e, O + 0.16, y + T]], [s, 0, 0.9], { ...SLATE, whole: true }); m.flat(f, [[c, O + 0.16, top - 0.1], [c, O + 0.16, top + T], [e, O + 0.16, y + T], [e, O + 0.16, y - 0.1]], [0, 1, 0], WHITE); m.flat(f, [[e, 0, y - 0.08], [e, O + 0.16, y - 0.08], [e, O + 0.16, y + T], [e, 0, y + T]], [s, 0, 0], WHITE); }
  if (fine) m.mesh.bar(f.at(c, O + 0.16, top + 0.06), f.at(c, 0, top + 0.06), 0.045, SLATE, near ? 8 : 5);
}

function front(m, h) {
  const f = h.f, L = h.L, G = hang(h, m.level, f), d = h.drop, some = m.level > 0.5, fine = m.level > 1, near = m.level > 2, S = SOFFIT + d, foot = FOOT + d, E = EAVE + d, box = (a, b, p, q, y, z, look) => m.box(f, a, b, p, q, y, z, look, { under: true }), bare = (u0, u1, y0, y1) => ({ u0, u1, y0, y1, style: null, sill: false, deep: 0.02 });
  const up = light(...h.up, 8.24 + d, 9.3 + d, { split: [0.36, 0.69], vent: [0, 0.66, 0] }), over = light(...h.over, 8.24 + d, 9.31 + d, { split: [0.5], vent: h.turned ? [0, 0.66] : [0.66, 0] }), low = light(...h.low, 5.55 + d, 6.82 + d, { split: [0.25, 0.5, 0.75], vent: [0.77, 0.77, 0.77, 0.77] }, { deep: 0.03 });
  if (!some) plain(m, f, { u0: 0, u1: L, y0: BASE, top: [[0, foot + 0.03], [L, foot + 0.03]], look: GRANITE, holes: [low] }); else ashlar(m, f, { u0: 0, u1: L, y0: BASE, top: [[0, foot + 0.03], [L, foot + 0.03]], holes: [low, ...(h.gate ? [bare(...h.gate, h.ground - 0.3, 6.85 + d)] : [])] }, masonry(h));
  if (h.gate) doorway(m, h); else porch(m, h); if (fine) box(low.u0 - 0.03, low.u1 + 0.03, 0, 0.075, low.y0 - 0.05, low.y0 + 0.01, WHITE);
  const stone = { f, tones: PIERS, far: GRANITE, foot: BASE, proud: 0.12, swell: 0.008 }; for (const [u, seed] of [[-0.02, h.seed], [L - 0.34, h.seed + 9]]) { pier(m, u, h.ground, foot, seed, 0.36, stone); pier(m, u, foot, S, seed + 4, 0.36, { ...stone, foot, proud: HANG + 0.05 }); }
  // the slates between, and the windows' white cases standing out of them
  const a = 0.33, b = L - 0.33, holes = [up, over, bare(up.u0, up.u1, up.y1 - 0.001, S), bare(over.u0, over.u1, over.y1 - 0.001, S)]; slates(m, G, { u0: a, u1: b, y0: foot, y1: S, holes, round: [up, over], seed: h.seed, size: [0.178, 0.1], uneven: 0.16, tones: SHADES, hung: HUNG, rounded: lin(0xa2a2a5), bands: some ? [0.3, 0.65, 1.12].map((v) => foot + v) : [] });
  m.flat(f, [[0, 0, foot], [L, 0, foot], [L, HANG + 0.09, foot], [0, HANG + 0.09, foot]], [0, 0, -1], DARK);
  const O = HANG + 0.045; if (some) for (const w of [up, over]) { for (const [p, q] of [[w.u0 - 0.04, w.u0 + 0.01], [w.u1 - 0.01, w.u1 + 0.04]]) box(p, q, HANG - 0.05, O, w.y0, w === up ? S : w.y1 + 0.1, WHITE); box(w.u0 - 0.055, w.u1 + 0.055, HANG - 0.05, O + 0.03, w.y0 - 0.045, w.y0 + 0.004, WHITE); }
  m.flat(f, [[up.u0, HANG + 0.012, up.y1 - 0.005], [up.u1, HANG + 0.012, up.y1 - 0.005], [up.u1, HANG + 0.012, S], [up.u0, HANG + 0.012, S]], [0, 1, 0], WHITE);
  // the eaves, broken by the gablet
  for (const [p, q] of [[-0.12, over.u0 - 0.04], [over.u1 + 0.04, L + 0.12]]) {
    m.flat(f, [[p, 0.1, S], [q, 0.1, S], [q, EDGE, S], [p, EDGE, S]], [0, 0, -1], WHITE); m.flat(f, [[p, EDGE, S - 0.01], [q, EDGE, S - 0.01], [q, EDGE, E], [p, EDGE, E]], [0, 1, 0], WHITE); for (const [s, u] of [[-1, p], [1, q]]) m.flat(f, [[u, 0.1, S - 0.01], [u, EDGE, S - 0.01], [u, EDGE, E], [u, 0.1, E + (EDGE - 0.1) * FALL]], [s, 0, 0], WHITE);
    if (near) gutter(m, f, p - 0.02, q + 0.02, EDGE, E - 0.01, WHITE); else if (some) box(p, q, EDGE, EDGE + 0.11, E - 0.08, E - 0.005, WHITE);
  }
  if (fine) for (const u of h.turned ? [0.44] : [0.44, L - 0.44].slice(h.porch ? 0 : 0, h.porch ? 1 : 2)) { const N = near ? 10 : 6, bar = (p, q) => m.mesh.bar(f.at(...p), f.at(...q), 0.034, WHITE, N), t = HANG + 0.09; bar([u, EDGE + 0.05, E - 0.06], [u, t, E - 0.3]); bar([u, t, E - 0.28], [u, t, foot + 0.35]); bar([u, t, foot + 0.36], [u, HANG + 0.135, foot + 0.06]); bar([u, HANG + 0.135, foot + 0.08], [u, 0.075, foot - 0.32]); bar([u, 0.075, foot - 0.3], [u, 0.075, h.ground]); }
  gablet(m, { at: 0, drop: d, seed: h.seed }, over, S, f, h.c);
}

function roof(m, h) {
  const f = h.f, d = h.drop, fine = m.level > 1, near = m.level > 2, a = -0.14, b = h.L + 0.14, T = 0.03, R = RIDGE + d, E = EAVE + d, hi = (o) => E + (EDGE - o) * FALL + T, [l, r] = [h.c - 0.67, h.c + 0.67], E2 = -7.65, down = 0.41, back = R - down * (MID - E2), slate = { ...SLATE, whole: true };
  for (const [p, q, o] of [[a, l, EDGE], [l, r, 0], [r, b, EDGE]]) { m.flat(f, [[p, o, hi(o)], [q, o, hi(o)], [q, MID, R + T], [p, MID, R + T]], [0, FALL, 1], slate); if (o > 0 && near) slateEdge(m, f, p, q, o, hi(o), FALL, SLATE); }
  m.flat(f, [[a, E2, back + T], [b, E2, back + T], [b, MID, R + T], [a, MID, R + T]], [0, -down, 1], slate); m.flat(f, [[a, E2, back - 0.2], [b, E2, back - 0.2], [b, E2, back + T], [a, E2, back + T]], [0, -1, 0], WHITE); m.flat(f, [[a, E2, back - 0.2], [b, E2, back - 0.2], [b, BACK, back - 0.2], [a, BACK, back - 0.2]], [0, 0, -1], WHITE);
  if (near) gutter(m, f.back(0, 0), -b, -a, -E2, back - 0.01, WHITE); if (fine) ridge(m, f, a, b, MID, R + 0.08, FALL, of('slate', 0x6d6248));
  // white boards up both gables
  for (const [u, s] of [[a, -1], [b, 1]]) for (const [o, y] of [[EDGE, E], [E2, back]]) { m.flat(f, [[u, o, y - 0.17], [u, o, y + T], [u, MID, R + T], [u, MID, R - 0.17]], [s, 0, 0], WHITE); m.flat(f, [[u, o, y - 0.17], [u - s * 0.13, o, y - 0.17], [u - s * 0.13, MID, R - 0.17], [u, MID, R - 0.17]], [0, 0, -1], WHITE); if (fine) m.mesh.bar(f.at(u, o, y + T), f.at(u, MID, R + T), 0.02, SLATE, near ? 6 : 4); }
  if (h.flue) { const u = 4.3, o = MID - 0.1; if (fine) { const bar = (p, q, r2, look) => m.mesh.bar(f.at(u, o, R + p), f.at(u, o, R + q), r2, look, near ? 12 : 6); bar(-0.25, 0.55, 0.1, WHITE); bar(0.53, 0.64, 0.07, BRASS); bar(-0.25, 0.0, 0.14, LEAD); } else if (m.level > 0.5) m.box(f, u - 0.1, u + 0.1, o - 0.1, o + 0.1, R - 0.2, R + 0.6, WHITE); }
}

function behind(m, h) {
  const f = h.f, L = h.L, B = f.back(0, 0), d = h.drop, some = m.level > 0.5, back = RIDGE + d - 0.41 * 4.03 - 0.2, head = m.level < 1 ? back + 0.15 : back, low = FOOT + d, side = (a, b) => (h.turned ? [a - L, b - L].map((v) => v) : [-b, -a]), y = [8.2 + d, back - 0.1];
  const wide = light(...side(0.9, 2.8), ...y, { split: [1 / 3, 2 / 3] }, { deep: 0.04 }), two = light(...side(L - 1.5, L - 0.3), ...y, { split: [0.5] }, { deep: 0.04 }), kitchen = light(...side(1.0, 2.5), low - 1.7, low - 0.6, { split: [0.5] }, { deep: 0.08 });
  plain(m, B, { u0: -L, u1: 0, o: -BACK, y0: low, top: [[-L, head], [0, head]], look: BACKHUNG, holes: [wide, two] }); plain(m, B, { u0: -L, u1: 0, o: -BACK, y0: BASE - 0.6, top: [[-L, low], [0, low]], look: PALE, holes: [kitchen] }); if (some) for (const w of [wide, two]) m.box(B, w.u0 - 0.04, w.u1 + 0.04, 7.28, 7.38, w.y0 - 0.05, w.y0, WHITE, { under: true });
  if (h.annex) { const [p, q, o, t] = [3.2, L, -9.2, 7.35]; m.wall(B, { u0: -q, u1: -p, o: -o, y0: 4.0, top: [[-q, t], [-p, t]], look: GRANITE }); for (const [u, s] of [[p, -1], [q, 1]]) m.flat(f, [[u, o, 4], [u, BACK, 4], [u, BACK, t], [u, o, t]], [s, 0, 0], GRANITE); m.flat(f, [[p - 0.1, o - 0.12, t + 0.03], [q + 0.1, o - 0.12, t + 0.03], [q + 0.1, BACK, t + 0.1], [p - 0.1, BACK, t + 0.1]], [0, 0, 1], FELT); if (some) m.box(f, p - 0.1, q + 0.1, o - 0.14, o - 0.1, t - 0.1, t + 0.05, DARK, { under: true, back: true }); }
  // the gable ends: granite, the middle house's near one with a window on each floor, the first house's far one rendered white above
  const line = (s) => [[0, EAVE + d + 0.55 * FALL], [MID, RIDGE + d - 0.02], [BACK, back + 0.1]].map(([o, v]) => [s * o, v]).sort((p, q) => p[0] - q[0]), rock = { ...masonry(h), swell: 0 };
  const near = f.across(0, 0, -1), far = f.across(L, 0, 1), holes = h.gable ? [light(-1.45, -0.35, 9.5, 10.3, { split: [0.5] }, { deep: 0.1 }), light(-1.85, -1.05, 6.8, 7.9, { split: [] }, { deep: 0.1 })] : h.porch ? [light(-4.1, -3.2, 9.9, 10.75, { split: [0.5] }, { deep: 0.1 })] : [];
  const gable = (g, s, hs, seed, top, y0 = BASE - 0.5) => { const wall = { u0: s > 0 ? BACK : 0, u1: s > 0 ? 0 : -BACK, y0, top, holes: hs }; if (m.level > 2) ashlar(m, g, wall, { ...rock, seed }); else plain(m, g, { ...wall, look: GRANITE }); if (some) for (const w of hs) m.box(g, w.u0 - 0.05, w.u1 + 0.05, -0.05, 0.05, w.y0 - 0.06, w.y0, WHITE, { under: true }); };
  gable(near, 1, holes, h.seed + 2, line(1)); if (h.porch) { const t = 9.6; m.wall(far, { u0: 0, u1: -BACK, y0: t, top: line(-1), look: RENDER }); gable(far, -1, [], h.seed + 3, [[0, t], [-BACK, t]]); } else gable(far, -1, [], h.seed + 3, line(-1));
  if (h.turned && some) m.box(far, 6.1, -BACK + 0.02, 0, 0.03, BASE, back, RENDER); // the strip of it that stands behind the next house is white
}

// The first house's front garden: a low wall of the same stone with a white-topped gap for its gate.
function garden(m, h) {
  const f = h.f, runs = [[[[0.3, 2.5], [3.55, 3.95]], [7.15, 7.0], 5], [[[4.45, 4.38], [6.25, 5.2]], [6.95, 6.85], 9]]; if (m.level > 1) for (const [line, top, seed] of runs) lineWall(m, f, line, { foot: 5.2, top, wide: 0.3, seed, how: masonry(h), cap: CUT }); else for (const [[a, b], top] of runs) { const p = f.at(...a, 0), q = f.at(...b, 0), g = new Frame(p[0], p[2], q[0] - p[0], q[2] - p[2]); m.box(g, 0, Math.hypot(a[0] - b[0], a[1] - b[1]), -0.15, 0.15, 5.2, top[1], GRANITE, { back: true }); }
  if (m.level > 1) { const p = f.at(3.6, 3.97, 0), q = f.at(4.42, 4.35, 0), g = new Frame(p[0], p[2], q[0] - p[0], q[2] - p[2]), l = 0.9, green = of('boards', 0x2c4a3e); for (let i = 0; i < 7; i++) m.box(g, 0.04 + i * 0.118, 0.14 + i * 0.118, -0.012, 0.012, 6.2, 7.0, green, { back: true }); for (const y of [6.3, 6.8]) m.box(g, 0.03, l - 0.04, -0.04, -0.012, y, y + 0.08, green, { back: true, under: true }); plant(m.mesh, OWN.gardens.porthcressagreen ?? [], m.level); }
}

const made = (h) => (mesh, level, b, Maker) => { const m = new Maker(mesh, level); front(m, h); roof(m, h); behind(m, h); if (h.porch) garden(m, h); };
export const PORTHCRESSA_GREEN = Object.fromEntries(HOUSES.map((h) => [h.id, made(h)]));
