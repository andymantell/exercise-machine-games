// Carron Farm's chalet, Higher Town (P1435, its west end and the side by the door): one storey of dark red shiplap on concrete blocks, under a low roof of felt. Its end walls run
// out past the sides as fins that widen from nothing at the foot to 40 cm under the eaves. The roof's height, fall and size are the laser survey's; the rest is read off the photograph.
// The east end has the window and the white door that show from Par Beach (docs/scenery.md, "What the 360s show"); its fittings, and the whole south side, are judged.
// The same make of chalet stands elsewhere on St Martin's: `chalet(m, more)` builds it with what differs said in `more` (greenchalets.js); CARRON has all that can be said.
// u runs along the west end from left to right as seen from outside, o out from it; heights are above mean sea level.
import { plant } from '../garden.js';
import { PAINTS, ashlar, block, chance, pipe, shiplap } from '../kit.js';
import { LAYER } from '../textures.js';
import { Frame, lin } from '../parts.js';
import gardens from './gardens.gen.js';

const of = (layer, hex) => ({ layer: LAYER[layer], color: lin(hex) }), gloss = (hex, as = 'brown') => ({ ...PAINTS[as], color: lin(hex) });
const BROWN = gloss(0x2f2220), EDGE = gloss(0x232426, 'black'), BLOCKS = [0x918d84, 0x87837a, 0x9a968c].map(lin), CONCRETE = of('concrete', 0x8b877c), OLD = of('concrete', 0x6a675e), WHITE = gloss(0xf0efe9, 'white'), STEEL = gloss(0xa9adb0, 'grey');
const L = 0.557, R = 7.563, MID = 4.043, W = -0.707, E = -6.676, FOOT = 22.38, GROUND = 21.1, TOP = 25.73, FIN = 0.186;
const wide = (y) => FIN * (y - FOOT);

// An end wall in frame f, its middle at `mid`: boards out to the fins' edges, cover strips over the joints, a board up each slope of the roof.
function end(m, f, o, mid, holes, strips, nails, { FALL, HEAD, under, BARGE }) {
  const some = m.level > 0.5, fine = m.level > 1, near = m.level > 2, half = (R - L) / 2, a = mid - half, b = mid + half, top = [[a, HEAD], [mid, under(MID)], [b, HEAD]], box = (...p) => m.box(f, ...p, { under: true });
  m.wall(f, { u0: a, u1: b, o, y0: FOOT, top, look: m.boards, holes });
  const y1 = HEAD - 0.08, w = wide(y1), T = 0.1; for (const [u, s] of [[a, -1], [b, 1]]) { // the fins, a hand thick
    m.flat(f, [[u, o, FOOT], [u, o, HEAD], [u + s * w, o, y1]], [0, 1, 0], m.boards); m.flat(f, [[u, o - T, FOOT], [u, o - T, HEAD], [u + s * w, o - T, y1]], [0, -1, 0], m.red); m.flat(f, [[u, o + 0.02, FOOT], [u, o - T, FOOT], [u + s * w, o - T, y1], [u + s * w, o + 0.02, y1]], [s, 0, -0.2], m.red);
  }
  const rise = (y) => (y < HEAD ? half + wide(Math.min(y, y1)) : Math.min(half + w, (under(MID) - y) / FALL)); shiplap(m, f, { o, y0: FOOT, y1: under(MID) - 0.03, span: (y) => [mid - rise(y), mid + rise(y)], holes }, m.red, { seed: mid });
  if (fine) { for (const [u0, u1, y] of strips) box(u0, u1, o, o + 0.032, y, under(MID + (u0 + u1) / 2 - mid) - 0.02, m.red); if (near) for (const u of nails) box(u - 0.018, u + 0.018, o, o + 0.03, FOOT - 0.02, FOOT + 0.2, m.red); }
  // the board under the roof's edge, a deeper block at each foot
  if (some) for (const s of [-1, 1]) { const E1 = 3.96, V = o + 0.33, y = (d) => TOP - 0.06 - FALL * d, face = [[mid, V, y(0)], [mid + s * E1, V, y(E1)], [mid + s * E1, V, y(E1) - 0.155], [mid + s * (E1 - 0.26), V, y(E1) - 0.155], [mid + s * (E1 - 0.36), V, y(E1 - 0.36) - 0.1], [mid, V, y(0) - 0.1]];
    for (const part of [[0, 1, 4, 5], [1, 2, 3, 4]].map((l) => l.map((i) => face[i]))) { m.flat(f, part, [0, 1, 0], BARGE); if (fine) m.flat(f, part.map(([u, , h]) => [u, V - 0.03, h]), [0, -1, 0], BARGE); }
    m.flat(f, [[mid, o - 0.02, y(0) - 0.03], [mid + s * E1, o - 0.02, y(E1) - 0.03], [mid + s * E1, V, y(E1) - 0.03], [mid, V, y(0) - 0.03]], [0, 0, -1], m.red); if (fine) { for (let i = 1; i < 5; i++) { const [p, q] = [face[i], face[i + 1]]; m.flat(f, [p, q, [q[0], V - 0.03, q[2]], [p[0], V - 0.03, p[2]]], i === 1 ? [s, 0, 0] : [0, 0, -1], BARGE); } }
    m.flat(f, [[mid, V + 0.03, TOP + 0.006], [mid + s * E1, V + 0.03, TOP - FALL * E1 + 0.006], [mid + s * E1, V + 0.03, TOP - FALL * E1 - 0.065], [mid, V + 0.03, TOP - 0.065]], [0, 1, 0], EDGE); }
}
// A window's boards: a strip each side and over it, a deep sill.
const cased = (m, f, o, { u0, u1, y0, y1 }) => { if (m.level < 2) return; const b = (...p) => m.box(f, ...p, m.red, { under: true }); b(u0 - 0.055, u0, o, o + 0.045, y0 - 0.02, y1); b(u1, u1 + 0.055, o, o + 0.045, y0 - 0.02, y1); b(u0 - 0.07, u1 + 0.07, o, o + 0.055, y1, y1 + 0.045); m.box(f, u0 - 0.01, u1 + 0.03, o, o + 0.085, y0 - 0.045, y0, BROWN, { under: true }); };
const pane = (u0, u1, y0, y1, split, vent, paint = BROWN) => ({ u0, u1, y0, y1, style: { split, vent, net: true }, make: 'casement', paint, frame: 0.085, deep: 0.03, ajar: false, sill: false });
// Curtains drawn back from the big window's middle, in folds behind the glass.
const drapes = (m, f, o, spans, y0, y1) => { if (m.level > 2) for (const [a, b] of spans) { const n = Math.round((b - a) / 0.035); for (let i = 0; i < n; i++) { const p = a + ((b - a) * i) / n, q = a + ((b - a) * (i + 1)) / n, c = 150 + 60 * chance(i * 1.9 + a); m.flat(f, [[p, o + (i % 2) * 0.006, y0], [q, o + ((i + 1) % 2) * 0.006, y0], [q, o + ((i + 1) % 2) * 0.006, y1], [p, o + (i % 2) * 0.006, y1]], [0, 1, 0], { layer: LAYER.render, color: [c, c, c * 0.95] }); } } };

const CARRON = {
  at: [2840.1, -5374.2, 2, 7.7], paint: 0x6b3427, fall: 0.218, barge: { ...gloss(0x76382b), door: 165 }, felt: of('concrete', 0x36383b), seams: lin(0x2b2d30), gutter: BROWN, frames: BROWN, blocks: BLOCKS,
  big: [0.83, 3.05, 23.18, 24.63, [0.245, 0.735], [0.745, 0, 0.745]], small: [5.41, 7.13, 23.64, 24.61, [0.635], [0, 0.61]], strips: [[3.17, 3.25, FOOT + 0.1], [4.96, 5.07, FOOT + 0.06], [4.05, 4.09, 24.81]], // the west end's windows, and the strips over its boards' joints
  drapes: [[-0.012, [[0.93, 1.3], [2.54, 2.94]], 23.33, 24.2], [0.01, [[0.95, 1.28], [2.56, 2.92]], 24.35, 24.51], [-0.012, [[2.12, 2.36]], 23.33, 24.55], [-0.012, [[5.5, 5.58], [6.58, 6.72]], 23.78, 24.16]],
  south: [[1.3, 2.7, 23.55, 24.6, [0.5], [0, 0.62]], [4.0, 4.75, 23.75, 24.6, [], [0]]], pipes: ['north'], flue: null, aerial: true, slab: true, // `flue`: where a white pipe stands up the east end, metres from its left, and how high it ends
};
export function chalet(m, more = {}) {
  const c = { ...CARRON, ...more }, FALL = c.fall, HEAD = TOP - 0.07 - FALL * (MID - L), under = (u) => TOP - 0.09 - FALL * Math.abs(u - MID), roof = { FALL, HEAD, under, BARGE: c.barge }, FELT = c.felt;
  const f = new Frame(...c.at), some = m.level > 0.5, fine = m.level > 1, near = m.level > 2, bar = (g, a, b, r, look, n = 6) => m.mesh.bar(g.at(...a), g.at(...b), r, look, n);
  m.boards = of('boards', c.paint); m.red = { ...gloss(c.paint), door: 165 };
  // the west end
  const big = pane(...c.big, c.frames), small = pane(...c.small, c.frames);
  end(m, f, W, MID, [big, small], c.strips, [1.41, 2.6, 3.46, 5.37, 7.12], roof); for (const w of [big, small]) cased(m, f, W, w);
  for (const [o, spans, y0, y1] of c.drapes) drapes(m, f, W + o, spans, y0, y1);
  // the east end and the south side
  const g = f.back(0, 0), e = (u) => -u, white = { ...pane(e(6.42), e(5.56), 23.79, 24.62, [0.5], [0.62, 0], c.frames) }, way = { u0: e(4.9), u1: e(3.98), y0: 22.62, y1: 24.62, style: 'door', leaf: 'half', paint: WHITE, panes: [1, 1], sill: false, deep: 0.03, step: false };
  end(m, g, -E, -MID, [white, way], [[e(5.07), e(4.96), FOOT + 0.06], [e(3.25), e(3.17), FOOT + 0.06]], [e(6.7), e(5.4), e(2.6), e(1.4)], roof); cased(m, g, -E, white);
  if (some) { m.box(g, e(5.05), e(3.8), -E, -E + 0.95, GROUND, 22.5, CONCRETE, { back: true }); m.box(g, e(5.05), e(3.8), -E + 0.95, -E + 1.27, GROUND, 22.2, CONCRETE, { back: true }); }
  const long = W - E - 0.1, side = (h, holes, strips) => { m.wall(h, { u0: 0.05, u1: 0.05 + long, y0: FOOT, top: [[0.05, HEAD], [0.05 + long, HEAD]], look: m.boards, holes }); shiplap(m, h, { y0: FOOT, y1: HEAD - 0.1, span: () => [0.05, 0.05 + long], holes }, m.red, { seed: 4 }); if (fine) for (const [a, b] of strips) m.box(h, a, b, 0, 0.032, FOOT, HEAD - 0.05, m.red, { under: true }); };
  const n0 = f.at(L, E, 0), n1 = f.at(L, W, 0), north = new Frame(n0[0], n0[2], n1[0] - n0[0], n1[2] - n0[2]), N = (o) => o - E, door = { u0: N(-5.6), u1: N(-4.68), y0: 22.63, y1: 24.65, style: 'door', leaf: 'half', paint: BROWN, frame: BROWN, panes: [1, 1], lock: 'left', sill: false, deep: 0.03, step: false };
  side(north, [door], [[N(-3.75), N(-3.67)]]); const s0 = f.at(R, W, 0), s1 = f.at(R, E, 0), south = new Frame(s0[0], s0[2], s1[0] - s0[0], s1[2] - s0[2]), wins = c.south.map((w) => pane(...w, c.frames)); side(south, wins, [[3.0, 3.08]]); for (const w of wins) cased(m, south, 0, w);
  if (fine) { m.box(north, door.u0 - 0.05, door.u1 + 0.05, 0, 0.07, 22.57, 22.64, BROWN, { under: true }); m.box(north, N(-6.45), N(-5.62), 0.25, 0.55, 21.9, 22.42, EDGE, { back: true }); if (near) { m.box(north, N(-6.41), N(-5.66), 0.29, 0.51, 22.36, 22.425, of('concrete', 0x3a2f26)); } m.box(north, N(-5.62), N(-4.5), 0, 0.75, GROUND, 22.3, CONCRETE, { back: true }); }
  // blocks under it, an air brick; the older slab it stands on shows along the west end
  const base = (h, u0, u1, o) => ashlar(m, h, { u0, u1, o, y0: GROUND, top: [[u0, FOOT], [u1, FOOT]] }, { tones: c.blocks, look: CONCRETE, mortar: of('concrete', 0x77746b), high: [0.215, 0.216], long: [0.44, 0.441], seed: 3, joint: 0.004, vary: 0.05 });
  base(north, 0, W - E, -0.03); base(south, 0, W - E, -0.03); base(g, e(R), e(L), -E - 0.03); base(f, L, R, W - 0.03);
  if (near) { m.box(north, N(-2.24), N(-2.0), -0.03, -0.012, 22.29, 22.37, of('concrete', 0x9a5a3c)); for (let i = 0; i < 3; i++) m.box(north, N(-2.22), N(-2.02), -0.02, -0.009, 22.302 + i * 0.022, 22.312 + i * 0.022, EDGE); }
  if (some && c.slab) { const lip = [[0.3, 22.2], [0.75, 22.29], [2.6, 22.34], [7.62, 22.33]]; for (let i = 1; i < lip.length; i++) { const [a, p] = lip[i - 1], [b, q] = lip[i]; block(m, f, a, b, W - 0.05, W + 0.31, GROUND - 0.2, q, OLD, { c: 0.03, back: true, way: ([u, o, y]) => [u, o, y > 22 ? y + ((p - q) * (b - u)) / (b - a) : y] }); }
    if (fine) m.mesh.bar(f.at(0.62, W + 0.2, 22.36), f.at(0.84, W + 0.13, 22.38), 0.05, of('boards', 0xb9a077), near ? 10 : 5); } // a cut log lies on it
  // the roof, in sheets of felt; brown gutters, a rain pipe at the near corner
  const r = f.across(MID, 0, 1), half = MID - L; m.roof(r, { u0: 0.36, u1: 6.99, ridge: TOP - 0.05, front: [half, TOP - 0.05 - FALL * half], back: [-half, TOP - 0.05 - FALL * half], cover: FELT, eaves: 0.4, gutter: true, tiles: null, spout: c.gutter });
  if (fine) for (const s of [-1, 1]) for (let d = 0.02; d < 3.9; d += 0.93) m.flat(r, [[0.36, s * d, TOP + 0.012 - FALL * d], [6.99, s * d, TOP + 0.012 - FALL * d], [6.99, s * (d + 0.09), TOP + 0.006 - FALL * (d + 0.09)], [0.36, s * (d + 0.09), TOP + 0.006 - FALL * (d + 0.09)]], [0, s * FALL, 1], { ...FELT, color: c.seams });
  if (near && c.pipes.includes('north')) pipe(m, north, N(-1.02), 0, 22.0, HEAD - 0.12, c.gutter, 0.36);
  if (fine && c.pipes.includes('south')) pipe(m, south, 0.2, 0, 21.9, HEAD - 0.12, c.gutter, 0.36);
  if (some && c.flue) { const [u, y] = c.flue, o = -E + 0.42, n = near ? 12 : 6; bar(g, [u, -E, 23.6], [u, o, 23.6], 0.055, WHITE, n); bar(g, [u, o, 23.55], [u, o, y], 0.055, WHITE, n); if (near) { bar(g, [u, o, y - 0.02], [u, o, y + 0.07], 0.085, WHITE, n); for (const h of [23.9, 24.9]) m.box(g, u - 0.07, u + 0.07, -E, o, h, h + 0.02, STEEL, { under: true }); } }
  // the television aerial on its bracket by the gable's top
  if (fine && c.aerial) { const a = (u, o, y) => [u, W + o, y - 0.15], b = (p, q, t = 0.008) => bar(f, p, q, t, STEEL, near ? 6 : 3); b(a(3.36, 0.05, 25.1), a(3.36, 0.05, 25.58), 0.014); b(a(3.3, 0.16, 25.32), a(4.24, 0.3, 25.37), 0.01); b(a(3.36, 0.04, 25.33), a(3.4, 0.2, 25.33), 0.012); if (near) { for (let i = 0; i < 9; i++) { const t = 0.32 + i * 0.075, u = 3.3 + 0.94 * t, o = 0.16 + 0.14 * t; b(a(u, o - 0.09, 25.34 + 0.05 * t), a(u, o + 0.09, 25.34 + 0.05 * t), 0.004); } b(a(3.62, 0.2, 25.58), a(3.47, 0.2, 25.34), 0.007); b(a(3.47, 0.2, 25.34), a(3.62, 0.2, 25.1), 0.007); } }
}

export const CARRON_CHALET = { 233939245: (mesh, level, b, Maker) => { const m = new Maker(mesh, level); chalet(m); if (gardens.carronchalet) plant(m.mesh, gardens.carronchalet, level); } };
