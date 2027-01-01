// The two white houses between the lane's corner and Monaveen, Hugh Town (OpenStreetMap 992433974, the tall one at the corner, and 992433973, lower, in the middle of the row of three).
// P1186 (about 2024, from the lane) shows both fronts, their glazed porches, the hedge, the wall and the palms; P466 (2015, a long lens from across the bay) the same from further round, with the gable at the corner.
// Both cameras were solved with the row's ridges, gutters, windows and porches together, within 1.3 pixels (P1186's again, and better: the gable it shows had not been used before).
// The porches stand 2.7 and 2.9 m out in both photographs, where the laser survey has nothing: they are newer than it. The newer picture is followed throughout.
// Not seen, so judged: everything behind (depths and heights are the map's and the survey's, which trees muddle there; windows made up), what hedge and bushes hide downstairs, the rooms.
// u runs along the front of the whole row, as in monaveen.js; o out from it; heights are above mean sea level.
import { PAINTS, block, boulder, glazing, gutter, pipe, ridge, slateEdge } from '../kit.js';
import { LAYER } from '../textures.js';
import { Frame, lin } from '../parts.js';
import { lichen, slated } from '../recipes.js';
import { boulderWall } from '../drywall.js';
import { clippedHedge, plant } from '../garden.js';
import own from './own.gen.js';

const F = new Frame(498.018, -426.08, 0.87137, 0.49062), of = (layer, hex) => ({ layer: LAYER[layer], color: lin(hex) }), gloss = (hex, as = 'white') => ({ ...PAINTS[as], color: lin(hex) });
const WALL = of('render', 0xf0f1ef), WHITE = gloss(0xf3f4f3), SILL = of('slate', 0x4d4e52), FELT = of('concrete', 0x77797a), PIPE = of('render', 0xe9ebea), DARK = gloss(0x2c2a28, 'black'), LICHEN = of('concrete', 0xb5ae97), LEAD = of('render', 0x8c9196), POT = of('render', 0x8f4a33), BROWN = of('render', 0x7c4a33), HUNG = of('slate', 0x42464b), CEMENT = of('concrete', 0xa9a294), BOARD = of('boards', 0x8d9194);
const MOTTLED = { slate: [0x4f5154, 0x58595c, 0x46484b, 0x605f5d], growth: [0x8c897a, 0x9a9684, 0x7f7c6e] }, PLAIN = { slate: [0x434448, 0x494a4e, 0x3d3e42, 0x4f4f53], growth: [0x6b685c, 0x736f5f] }, OLD = of('slate', 0x55565a), NEW = of('slate', 0x4a4b4f);
const MID = -2.74, EDGE = 0.15, L = -0.15, J = 9.33, R = 17.94;
const sash = (u0, u1, y0, y1, grid, more) => ({ u0, u1, y0, y1, style: { split: [], vent: [0.5], grid: grid ?? [1, 1] }, make: 'sash', paint: WHITE, frame: 0.085, deep: 0.11, sill: false, ajar: false, ...more });
const inner = (u0, u1, y0, y1) => ({ u0, u1, y0, y1, style: 'door', leaf: 'glazed', paint: WHITE, step: false, deep: 0.1, sill: false });

const HOUSES = {
  992433974: { a: L, b: J, eave: 9.58, top: 11.29, back: -5.2, rear: 9.7, foot: 5.1, floor: 5.95, cover: MOTTLED, look: OLD, wide: 0.3, gauge: 0.2,
    grown: (() => { const g = lichen({ ridge: 0.25, all: 0.2, long: J - L, seed: 8 }); return (u, v) => g(u, v); })(),
    holes: [sash(1.84, 2.7, 7.97, 9.2), sash(4.44, 5.3, 7.97, 9.2), sash(6.93, 7.76, 7.95, 9.18), sash(1.84, 2.7, 6.2, 7.3), sash(4.3, 5.1, 6.1, 7.05, [2, 1]), sash(7.05, 7.9, 6.1, 7.08, [2, 1]), inner(5.5, 6.3, 5.95, 7.1)],
    porch: { u0: 3.2, u1: 6.38, deep: 2.71, eave: 7.1, apex: 7.9, foot: 5.5, base: 5.98, head: 7.25, door: [4.27, 5.23], posts: [3.72, 5.76], rail: 6.63, cover: MOTTLED, hung: true } },
  992433973: { a: J, b: R, eave: 9.15, top: 10.52, back: -5.6, rear: 9.1, foot: 5.5, floor: 6.1, cover: PLAIN, look: NEW, wide: 0.42, gauge: 0.24, grown: () => 0.04,
    holes: [sash(11.2, 11.98, 7.78, 9.03, [2, 1]), sash(15.36, 16.09, 7.78, 9.03, [2, 1]), { ...sash(10.95, 12.2, 6.3, 7.14), style: 'pair', make: 'casement' }, inner(13.3, 14.15, 6.1, 7.3), sash(15.5, 16.3, 6.35, 7.3, [2, 1])],
    porch: { u0: 12.56, u1: 14.9, deep: 2.93, eave: 7.28, apex: 7.99, foot: 5.7, base: 6.5, head: 7.3, door: [13.28, 14.18], posts: [], rail: 7.0, cover: PLAIN } },
};
const face = (m, f, points, out, look) => m.flat(f, points, out, { ...look, whole: true });

function body(m, h) {
  const { a, b, eave, top, back, rear, foot } = h, f = F, some = m.level > 0.5, fine = m.level > 1, near = m.level > 2, up = (top - eave) / (EDGE - MID), down = (top - rear) / (MID - back), box = (p, q, r, s, y, z, look, more) => m.box(f, p, q, r, s, y, z, look, { under: true, ...more }), corner = a === L, from = corner ? a - 0.12 : a, to = corner ? b + 0.12 : b, head = eave - 0.06;
  m.wall(f, { u0: a, u1: b, y0: foot, top: [[a, head], [b, head]], look: WALL, holes: h.holes });
  if (some) for (const q of h.holes.filter((q) => q.style !== 'door')) { const pale = q.u0 === 4.44 || !corner; box(q.u0 - 0.06, q.u1 + 0.08, -0.1, 0.07, q.y0 - (pale ? 0.07 : 0.045), q.y0, pale ? WALL : SILL); }
  m.wall(f.back(0, 0), { u0: -b, u1: -a, o: -back, y0: foot, top: [[-b, rear - 0.03], [-a, rear - 0.03]], look: WALL });
  // the slates, a board or two at the edges, ridge and gutter
  slated(m, f, { left: () => from, right: () => to, top: [MID, top], foot: [EDGE, eave], wide: h.wide, gauge: h.gauge, ...h.cover, grown: h.grown, seed: 17 + a });
  face(m, f, [[from, back - 0.12, rear - 0.08], [to, back - 0.12, rear - 0.08], [to, MID, top + 0.03], [from, MID, top + 0.03]], [0, -down, 1], h.look);
  if (fine) { ridge(m, f, from, to, MID, top + 0.06, up, of('concrete', corner ? 0x5d5b55 : 0x45464a)); box(a, b, 0, 0.05, eave - 0.17, eave - 0.03, of('concrete', 0xc9cbca)); }
  if (near) { slateEdge(m, f, from, to, EDGE, eave, up, h.look, { wide: h.wide }); gutter(m, f, from, to, EDGE - 0.03, eave - 0.03, PIPE); } else if (some) box(from, to, -0.02, 0.21, eave - 0.12, eave + 0.035, PIPE);
}

// A porch of glass under a little gable, its ridge running out from the wall: white posts and rails, a broad white frame for its door.
function porch(m, p) {
  const f = F, { u0, u1, deep, eave, apex, foot, base, head } = p, c = (u0 + u1) / 2, fine = m.level > 1, near = m.level > 2, over = 0.12, fall = (apex - eave) / (c - u0 + over), low = eave + fall * over - 0.05, roof = (u) => apex - 0.05 - fall * Math.abs(u - c);
  const cut = [[u0, low], [c, apex - 0.05], [u1, low]], sides = [[f.across(u0, 0, -1), 0, deep], [f.across(u1, 0, 1), -deep, 0]];
  if (m.level <= 0.5) { const PANE = of('render', 0x8b9496); m.wall(f, { u0, u1, o: deep, y0: foot, top: cut, look: PANE }); for (const [g, a, b] of sides) m.wall(g, { u0: a, u1: b, y0: foot, top: [[a, low], [b, low]], look: PANE }); }
  else {
    // a low wall, then the lights; the door between two broad posts
    const [d0, d1] = p.door, B = (a, b, r, s, y, z, look = WHITE) => block(m, f, a, b, r, s, y, z, look, { c: 0.006, back: true });
    for (const [a, b] of [[u0, d0], [d1, u1]]) { m.wall(f, { u0: a, u1: b, o: deep, y0: foot, top: [[a, base], [b, base]], look: WALL }); const hi = (u) => Math.min(head, roof(u)), pts = [[a, hi(a)], ...(roof(a) < head && roof(b) > head ? [[u0 + (head - low) / fall, head]] : roof(b) < head && roof(a) > head ? [[u1 - (head - low) / fall, head]] : []), [b, hi(b)]]; glazing(m, f, deep, { u0: a, u1: b, y0: base, top: pts, at: p.posts.filter((u) => u > a && u < b), rails: [p.rail], look: WHITE, w: 0.07, seed: 90 }); }
    m.wall(f, { u0: d0 + 0.06, u1: d1 - 0.06, o: deep, y0: foot, top: [[d0 + 0.06, head], [d1 - 0.06, head]], look: WHITE, holes: [{ u0: d0 + 0.1, u1: d1 - 0.1, y0: base - 0.18, y1: head - 0.04, style: 'door', leaf: 'glazed', paint: WHITE, step: false, deep: 0.02, sill: false }] });
    for (const u of [d0 + 0.045, d1 - 0.045]) B(u - 0.055, u + 0.055, deep - 0.05, deep + 0.04, foot, head);
    for (const [g, a, b] of sides) { m.wall(g, { u0: a, u1: b, y0: foot, top: [[a, base], [b, base]], look: WALL }); glazing(m, g, 0, { u0: a, u1: b, y0: base, top: [[a, low], [b, low]], at: [1, 2, 3].map((i) => a + ((b - a) * i) / 4), rails: [p.rail], look: WHITE, w: 0.07, seed: 90 }); }
    // the gable over the head: hung with large dark slates, or glass with a post in its middle
    const g0 = u0 + (head - low) / fall, g1 = u1 - (head - low) / fall;
    if (p.hung) {
      m.flat(f, [[g0, deep - 0.01, head], [g1, deep - 0.01, head], [c, deep - 0.01, apex - 0.05]], [0, 1, 0], HUNG);
      if (near) for (let r = 0, y = head; y < apex - 0.12; r++, y += 0.17) { const e = (y - head) / fall, q0 = g0 + e, q1 = g1 - e, z = Math.min(apex - 0.06, y + 0.175), i = (z - head) / fall; for (let u = q0, k = 0; u < q1 - 0.02; k++) { const w = Math.min(q1, u + (k === 0 && r % 2 ? 0.21 : 0.42)), t = 0.8 + 0.4 * ((k * 7 + r * 5) % 9) / 9, s = (v) => Math.min(g1 - i, Math.max(g0 + i, v)); m.flat(f, [[u + 0.003, deep + 0.022, y], [w - 0.003, deep + 0.022, y], [s(w - 0.003), deep + 0.006, z], [s(u + 0.003), deep + 0.006, z]], [0, 1, 0], { ...HUNG, color: HUNG.color.map((v) => v * t) }); u = w; } }
      B(g0, g1, deep - 0.04, deep + 0.03, head - 0.05, head + 0.02);
    } else if (g1 > g0) { glazing(m, f, deep, { u0: g0 + 0.01, u1: g1 - 0.01, y0: head, top: [[g0 + 0.01, head + 0.02], [c, apex - 0.07], [g1 - 0.01, head + 0.02]], at: fine ? [c] : [], look: WHITE, w: 0.07, seed: 90 }); B(g0, g1, deep - 0.04, deep + 0.03, head - 0.05, head + 0.03); }
    if (fine) m.flat(f, [[u0, 0, base - 0.2], [u1, 0, base - 0.2], [u1, deep, base - 0.2], [u0, deep, base - 0.2]], [0, 0, 1], of('concrete', 0x9a8d7c));
  }
  // its two slopes, each in a frame that looks out at its own side
  const far = deep + over, span = c - u0 + over;
  for (const s of [1, -1]) {
    const g = f.across(c, 0, s), [a, b] = s > 0 ? [-far, 0] : [0, far];
    slated(m, g, { left: () => a, right: () => b, top: [0, apex], foot: [span, apex - fall * span], wide: p.hung ? 0.28 : 0.36, gauge: 0.2, ...p.cover, grown: () => (p.hung ? 0.25 : 0.04), seed: 31 + s + u0 });
    m.flat(g, [[a, 0, apex - 0.03], [b, 0, apex - 0.03], [b, span, apex - fall * span - 0.03], [a, span, apex - fall * span - 0.03]], [0, 0, -1], WHITE);
    if (fine) { m.box(g, a, b, span - 0.03, span, apex - fall * span - 0.13, apex - fall * span - 0.01, WHITE, { under: true, back: true }); block(m, f, 0, span + 0.01, far - 0.03, far, -0.13, 0.01, WHITE, { back: true, c: 0.004, way: ([u, o, y]) => [c + s * u, o, apex - fall * u + y] }); }
  }
  if (fine) ridge(m, f.across(c, 0, 1), -far, 0, 0, apex + 0.06, fall, of('concrete', p.hung ? 0x6a655b : 0x45464a), { r: 0.1, long: 0.36 });
}

// A white stack gone grey with lichen at its head.
function stack(m, a, b, y0, y1, pots) {
  const some = m.level > 0.5, box = (g, y, z, look) => m.box(F, a - g, b + g, MID - 0.42 - g, MID + 0.42 + g, y, z, look, { back: true, under: true }); box(0, y0, y1 - 0.12, WALL); box(-0.01, y1 - 0.12, y1, LICHEN); if (!some) return; box(0.03, y1 - 0.34, y1 - 0.24, LICHEN);
  for (const [u, o, r, h, look] of pots) { const [x, , z] = F.at(u, MID + o, 0); m.mesh.lathe({ x, z, sides: m.level > 2 ? 16 : 6, rings: [[r * 1.1, y1 - 0.02], [r * 1.02, y1 + 0.04], [r, y1 + h - 0.12], [r * 1.16, y1 + h - 0.1], [r * 1.18, y1 + h - 0.02], [r * 1.05, y1 + h], [r * 0.8, y1 + h], [r * 0.78, y1 + h - 0.06]], ...look }); }
}

// Behind: walls and roofs, as the map and the survey have them. u0, u1, near and far o, heights there; ridge: a gable looking back.
function wing(m, u0, u1, near, far, eave, { ridge: top, fall = 0, foot = 5.6, look = OLD, holes = [] } = {}) {
  const B = F.back(0, 0), c = (u0 + u1) / 2, low = eave - fall * (near - far), some = m.level > 0.5; m.wall(B, { u0: -u1, u1: -u0, o: -far, y0: foot, top: top ? [[-u1, eave], [-c, top], [-u0, eave]] : [[-u1, low], [-u0, low]], look: WALL, holes: some ? holes : [] });
  m.wall(F.across(u1, 0, 1), { u0: -near, u1: -far, y0: foot, top: [[-near, eave], [-far, low]], look: WALL }); m.wall(F.across(u0, 0, -1), { u0: far, u1: near, y0: foot, top: [[far, low], [near, eave]], look: WALL });
  if (top) { const k = (top - eave) / (c - u0), inn = Math.min(near + 3, MID); for (const s of [1, -1]) face(m, F, [[c, inn, top + 0.03], [c, far - 0.1, top + 0.03], [c + s * (c - u0 + 0.12), far - 0.1, eave - 0.12 * k + 0.03], [c + s * (c - u0 + 0.12), near, eave - 0.12 * k + 0.03]], [s * k, 0, 1], look); }
  else face(m, F, [[u0 - 0.06, near, eave + 0.03], [u1 + 0.06, near, eave + 0.03], [u1 + 0.06, far - 0.08, low + 0.02], [u0 - 0.06, far - 0.08, low + 0.02]], [0, -fall, 1], fall ? look : FELT);
}

// The dry wall of rough boulders round the corner garden, out to the gate, and on past it as a few big stones on a bank; [u, o, foot, crest].
const STONES = [0x6f685b, 0x625b4f, 0x7c7465, 0x565147, 0x6a604f, 0x857e6f].map((c) => of('concrete', c)), WALL_LINE = [[-0.95, 5.6, 5.45, 6.2], [-0.75, 7.2, 5.45, 6.22], [-0.1, 8.4, 5.45, 6.25], [1.0, 9.05, 5.4, 6.27], [2.6, 9.2, 5.45, 6.27], [4.3, 8.75, 5.5, 6.27], [5.6, 7.8, 5.6, 6.27], [6.15, 7.3, 5.65, 6.3]], BEYOND = [[6.85, 7.25, 5.7, 6.3], [8.3, 7.3, 5.75, 6.25], [10.2, 7.25, 5.85, 6.25], [12.15, 7.1, 5.95, 6.5]];
function wall(m, line, seed) {
  if (m.level < 1) return; const core = of('rubble', 0x6d675b); for (let i = 1; i < line.length; i++) { const [a, b] = [line[i - 1], line[i]], A = F.at(a[0], a[1], 0), Z = F.at(b[0], b[1], 0), g = new Frame(A[0], A[2], Z[0] - A[0], Z[2] - A[2]), l = Math.hypot(Z[0] - A[0], Z[2] - A[2]), t = [a[3] - 0.1, b[3] - 0.1], y = [a[2] - 0.4, b[2] - 0.4], k = m.level > 1 ? 0.08 : 0.3;
    for (const o of [k, -0.22]) m.flat(g, [[0, o, y[0]], [l, o, y[1]], [l, o, t[1]], [0, o, t[0]]], [0, o, 0], core); m.flat(g, [[0, -0.22, t[0]], [l, -0.22, t[1]], [l, k, t[1]], [0, k, t[0]]], [0, 0, 1], core); for (const [u, s, n] of [[0, -1, 0], [l, 1, 1]]) m.flat(g, [[u, -0.22, y[n]], [u, k, y[n]], [u, k, t[n]], [u, -0.22, t[n]]], [s, 0, 0], core); }
  boulderWall(m, F, line, { looks: STONES, side: 1, wide: 0.5, size: 0.3, seed });
}
const stone = (m, u, o, y, box, turn, seed, tones = STONES) => { if (m.level > 0.5) boulder(m, F, u, o, y, box, turn, seed, { tones: tones.map((t) => t.color), sides: m.level > 2 ? [20, 10] : m.level > 1 ? [10, 6] : [6, 4], square: 0.35, rough: 0.09, cut: 7 }); };

// A cabbage palm: a bare stem, its limbs, a head of leaves on each. All places [u, o, y].
function palm(m, { stem, limbs, heads, r }) {
  if (m.level < 1) { for (const [u, o, y, s] of heads) { const [x, , z] = F.at(u, o, 0); m.mesh.lathe({ x, z, sides: 5, rings: [[0.05, y - s * 0.5], [s * 0.5, y], [0.05, y + s * 0.5]], ...of('render', 0x5d5c3a) }); } m.mesh.bar(F.at(...stem[0]), F.at(...stem.at(-1)), r, of('render', 0x7b756a), 3); return; }
  const bark = { layer: LAYER.rubble, color: lin(0x857c6e) }, run = (P, w) => { for (let i = 1; i < P.length; i++) m.mesh.bar(F.at(...P[i - 1]), F.at(...P[i]), Math.max(m.level > 1 ? 0 : 0.105, w * (1 - 0.05 * i)), bark, m.level > 2 ? 9 : 5); }; run(stem, r); for (const P of limbs) run(P, r * 0.72);
  plant(m.mesh, heads.map(([u, o, y, s, kind], i) => { const [x, , z] = F.at(u, o, 0); return [kind ?? 'crown', x, z, y, s, i * 1.9 + u]; }), m.level, true);
}

const EXTRA = {
  992433974(m) {
    const some = m.level > 0.5, fine = m.level > 1, h = HOUSES[992433974], gable = [[0, h.eave - 0.03], [-MID, h.top - 0.05], [-h.back, h.rear - 0.05]]; m.wall(F.across(L, 0, -1), { u0: h.back, u1: 0, y0: h.foot, top: gable.map(([a, y]) => [-a, y]).reverse(), look: WALL }); m.wall(F.across(J, 0, 1), { u0: 0, u1: -h.back, y0: 8.6, top: gable, look: WALL });
    stack(m, -0.2, 0.36, 10.6, 11.76, [[0.06, 0.05, 0.17, 0.66, BROWN]]); stack(m, 9.3, 9.95, 10.1, 11.62, [[9.5, 0.14, 0.14, 0.4, POT], [9.76, -0.1, 0.14, 0.42, POT]]);
    wing(m, 3.77, 9.45, h.back, -9.9, 9.5, { ridge: 11.0, holes: [sash(-8.6, -7.7, 7.9, 9.1), sash(-5.6, -4.7, 7.9, 9.1)] }); wing(m, 0.45, 3.77, h.back, -7.6, 8.8, { fall: 0.32 });
    if (some) { const G = F.across(L, 0, -1); m.box(G, -2.6, -0.95, 0.02, 0.32, 5.2, 6.28, BOARD, { back: true }); m.box(F, L - 0.12, L - 0.02, -5.3, -0.02, 9.35, 9.45, WALL, {}); } // the grey boarded store against the gable
    if (fine) { const G = F.across(L, 0, -1); pipe(m, G, -3.0, 0, 5.8, 9.4, PIPE); m.box(F, -0.36, -0.26, MID - 0.62, MID - 0.5, 11.2, 11.55, DARK, { back: true }); }
    porch(m, h.porch);
    // the hedge, the wall, the white gate, two palms' worth of stem in one
    const G = (u, o) => { const [x, , z] = F.at(u, o, 5.75); return [x, z, 5.75]; };
    if (m.level >= 1) clippedHedge(m.mesh, [G(0.46, 0.9), G(0.46, 3.8), G(0.46, 6.9)], { high: 1.74, wide: 2.55, tint: [0x35441f, 0x2b3a1b, 0x43522a, 0x243017], under: m.level > 1 ? 0x161d0f : 0x2b371c, leaf: 1, coat: 2.4 }, m.level); else m.box(F, -0.8, 1.72, 0.9, 6.9, 5.4, 7.48, of('render', 0x2f3b1d), { back: true });
    wall(m, WALL_LINE, 3); palm(m, { r: 0.1, stem: [[2.5, 1.1, 5.7], [2.44, 1.05, 7.4], [2.3, 1, 8.35], [2.06, 1, 9.22]], limbs: [[[2.06, 1, 9.22], [1.9, 0.98, 9.6], [1.93, 0.95, 10.25], [1.72, 1, 10.7]], [[2.06, 1, 9.22], [2.2, 1.05, 9.85], [2.4, 1.1, 10.55]]], heads: [[1.62, 1, 11.1, 1.05], [1.5, 1.05, 10.95, 1.15, 'saltcrown'], [2.5, 1.1, 11.3, 1.1], [2.5, 1, 11.1, 1.2, 'saltcrown']] });
    if (fine) { const B = (a, b, p, q, y, z, l = WHITE) => block(m, F, a, b, p, q, y, z, l, { c: 0.004, back: true }); for (let i = 0; i < 5; i++) { const u = 6.24 + i * 0.1; B(u, u + 0.06, 7.24, 7.26, 5.72, 6.27 - 0.02 * (i % 2)); } for (const y of [5.86, 6.12]) B(6.2, 6.74, 7.21, 7.24, y, y + 0.06); B(6.7, 6.8, 7.17, 7.27, 5.5, 6.36); } else if (m.level >= 1) m.box(F, 6.24, 6.78, 7.2, 7.24, 5.7, 6.28, WHITE, { back: true });
    plant(m.mesh, fine ? own.gardens.lanecorner : own.gardens.lanecorner.filter((r) => r[4] > 0.9), m.level);
    // across the lane: boulders along the green's edge, a grey post and the white end of a wall by it
    const PINK = [0x9a8c7c, 0x8b7e6f, 0xa5988a, 0x827566].map((c) => of('concrete', c)); for (const [u, o, y, s, t] of [[3.25, 15.6, 6.2, [0.5, 0.36, 0.34], 0.6], [2.35, 16.05, 6.07, [0.5, 0.42, 0.32], 2.2], [2.25, 16.6, 6.0, [0.66, 0.42, 0.34], 0.3], [2.72, 17.05, 6.07, [0.52, 0.42, 0.34], 1.2], [4.9, 15.2, 6.24, [0.5, 0.36, 0.24], 0.5]]) stone(m, u, o, y - 0.08, s, t, u * 7 + o, PINK);
    m.box(F, 2.95, 3.05, 17.55, 17.65, 5.7, 6.52, of('render', 0x8b8a86), { back: true }); if (some) { const E = F.at(3.06, 17.66, 0), g = new Frame(E[0], E[2], ...((a, b) => [b[0] - a[0], b[2] - a[2]])(F.at(3.06, 17.66, 0), F.at(3.6, 18.1, 0))); m.box(g, 0.02, 0.5, -0.06, 0.06, 5.7, 6.22, WALL, { back: true }); } for (const [u, o, y, r] of [[2.84, 17.38, 5.86, 0.4], [2.87, 17.42, 6.05, 0.36], [2.9, 17.46, 6.24, 0.3], [3.19, 17.76, 6.26, 0.28]]) stone(m, u, o, y - 0.08, [r * 1.2, r, r * 0.9], u * 9, o * 3, PINK);
  },
  992433973(m) {
    const some = m.level > 0.5, fine = m.level > 1, h = HOUSES[992433973];
    wing(m, J + 0.2, 13.2, h.back, -9.6, 9.0, { fall: 0.3, look: NEW, holes: [sash(-12.4, -11.5, 6.6, 7.6)] }); wing(m, 13.2, 17.2, h.back, -15.9, 9.0, { ridge: 10.35, look: NEW, holes: [sash(-15.7, -14.7, 7.4, 8.5)] });
    porch(m, h.porch); if (fine) { const P = (a, b, r) => m.mesh.bar(F.at(...a), F.at(...b), r, PIPE, 9); P([10.1, 0.17, 9.08], [10.1, 0.17, 9.0], 0.045); P([10.1, 0.17, 9.01], [10.1, 0.07, 8.88], 0.045); P([10.1, 0.07, 8.9], [10.1, 0.07, 5.9], 0.045); }
    wall(m, BEYOND, 9); stone(m, 11.5, 6.45, 6.0, [0.75, 0.5, 0.72], 0.4, 77); stone(m, 7.25, 6.3, 5.95, [0.45, 0.4, 0.6], 1.2, 51);
    palm(m, { r: 0.085, stem: [[9.72, 6.5, 5.9], [9.74, 6.5, 7.0], [9.76, 6.48, 7.95], [9.86, 6.5, 8.95], [9.88, 6.5, 9.45], [9.66, 6.5, 9.95]], limbs: [], heads: [[9.62, 6.5, 10.14, 0.7], [9.62, 6.45, 10.02, 0.75, 'saltcrown']] });
    if (some) plant(m.mesh, fine ? own.gardens.lanemiddle : own.gardens.lanemiddle.filter((r) => r[4] > 0.9), m.level);
  },
};
export const PORTHCRESSA_ROW = Object.fromEntries(Object.entries(HOUSES).map(([id, h]) => [id, (mesh, level, b, Maker) => { const m = new Maker(mesh, level); body(m, h); EXTRA[id](m); }]));
