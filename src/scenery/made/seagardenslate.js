// The Sea Garden's rendered houses at Old Grimsby, Tresco, under slate: Seapink, Samphire and Starfish in one terrace, Sea Horse and Sunfish in the next, seaward of it; and the boarded row behind Sunfish, Cowrie to Compass.
// Each has a front of rough render, windows and trim in its own paint, a balcony over oak doors, a garden room with red tiles between granite walls, and a wing behind.
// Read from P1018 (the backs, from the air), P1303, P1309, P1290 and P1297 (the first terrace), P1295, P1352 and P1243 (the second), P46 and P1271 (the row), solved together with the laser survey (photo-tools/house).
// Three frames: u along the front from its left end as seen from the sea, o out from it, metres over mean sea. SLATES holds the first terrace, SHORE the second, BEHIND the row.
// Judged: the rooms, the sides of the garden rooms that no photograph shows, what the hedges and the wings hide. The sheets of clear glass before the balconies can't be drawn, only their edges.
import { PAINTS, block, chance, gutter, pipe, ridge, rolltiles, shiplap, timber } from '../kit.js';
import { Frame, LOOK } from '../parts.js';
import { clippedHedge, plant } from '../garden.js';
import { boulderWall } from '../drywall.js';
import { lettering } from './lettering.js';
import { granite } from '../recipes.js';
import { BLACK, BLUE, BOARDS, CREST, DIM, EDGE, FAR, INNER, LEAF, LOOSE, SILVER, STEEL, STONES, TONES, by, chair, cottage, gloss, hexes, of, on, parasol, paving, pier, post, rowsOf, side, table, tubChair } from './seagarden.js';

const SLATES = [-706.09, -5863.88, 0.8078, -0.5894], SHORE = [-680.99, -5871.01, 0.8078, -0.5895], BEHIND = [-677.91, -5892.19, -0.5754, -0.8179];
const CREAM = of('render', 0xd6cfbd), BEIGE = of('render', 0xc2ab92), OCHRE = of('render', 0xd6c1a3), GOLD = of('render', 0xcfb795), BUFF = of('render', 0xcfc2a8), WHITE = gloss(0xe6e7e4), LINE = of('render', 0xb0a792), CLAY = of('render', 0xb98f66), PALE = of('render', 0xd0c9b4), SOOT = of('render', 0x3a3633);
const SLATE = of('slate', 0x7c8884), DARK = of('slate', 0x58656a), WINGS = of('slate', 0x8b9698), SILL = of('slate', 0x55595c), CAP = of('slate', 0x5c6163), OAK = gloss(0x866748, 'brown'), PALEBLUE = gloss(0x9cb8cc), AQUA = gloss(0x7fc0b6), TRIM = 0x68625b, WEATHERED = 0x928b80, SAND = 0x9a9279;

// What goes in a wall. oak: glazed doors or a fixed window in oak, its uprights at the shares `split`.
const sash = (u0, u1, y0, y1, paint = PALEBLUE, more) => ({ u0, u1, y0, y1, style: { split: [], grid: [2, 2] }, make: 'sash', paint, frame: 0.075, deep: 0.17, sill: false, ledge: true, ajar: false, ...more });
const oak = (u0, u1, y0, y1, split = [], more) => ({ u0, u1, y0, y1, style: { split }, make: 'casement', paint: OAK, frame: 0.09, deep: 0.15, sill: false, ajar: false, ...more });
const flip = (s, h) => ({ ...h, u0: Math.min(s * h.u0, s * h.u1), u1: Math.max(s * h.u0, s * h.u1) }), across = (s, l) => l.map((h) => flip(s, h)).sort((p, q) => p.u0 - q.u0);
const lamp = (m, f, u, y, o = 0) => { const [x, , z] = f.at(u, o + 0.05, 0); m.mesh.lathe({ x, z, sides: m.level > 2 ? 12 : 6, rings: [[0.02, y - 0.09], [0.13, y - 0.06], [0.15, y], [0.13, y + 0.06], [0.02, y + 0.09]], ...BLACK }); };
const ledges = (m, g, holes, o = 0) => { for (const h of holes) if (h.ledge) m.box(g, h.u0 - 0.05, h.u1 + 0.05, o - 0.1, o + 0.05, h.y0 - 0.045, h.y0, h.ledge === true ? SILL : h.ledge, { under: true }); };
const strip = (m, g, a, b, o, y, look = LINE) => m.box(g, a, b, o, o + 0.012, y, y + 0.03, look, { under: true });

// A wall that runs outward: along u, seen from the `way` side (1 from the right), from o0 to o1, up to `top` ([[o, y], ...]). Its holes give their places in o.
function flank(m, f, u, way, { o0, o1, y0, y1, top, look, holes = [], stone, seed = 1 }) {
  const { g, s } = side(f, u, way), a = Math.min(s * o0, s * o1), b = Math.max(s * o0, s * o1), line = top ? top.map(([o, y]) => [s * o, y]).sort((p, q) => p[0] - q[0]) : [[a, y1], [b, y1]], list = across(s, holes);
  if (stone && m.level > 1) granite(m, g, { u0: a, u1: b, y0, top: line }, 'coursed', { ...STONES, seed }); else m.wall(g, { u0: a, u1: b, y0, top: line, look: stone ? STONES.look : look, holes: list });
  return { g, s, a, b, holes: list };
}

// The section of each terrace: its ridge, its two eaves and the wall behind.
const FIRST = { o: -3.39, y: 14.88, front: [0.16, 12.4], back: [-6.92, 12.4], rear: -6.75, foot: 5.9, line: 10.08, drip: 12.1 }, SECOND = { o: -3.28, y: 13.83, front: [0.2, 11.34], back: [-6.98, 11.34], rear: -6.81, foot: 4.9, line: 8.9, drip: 11.05 };
const at = (S, o) => (o > S.o ? S.y - ((S.y - S.front[1]) * (o - S.o)) / (S.front[0] - S.o) : S.y - ((S.y - S.back[1]) * (S.o - o)) / (S.o - S.back[0])) - 0.04;

// One house's stretch of a terrace, from u0 to u1: its walls, the slates over them, ridge, gutters and lines. left, right: the holes of that end wall, where the terrace ends there. behind: holes in the back wall, in u.
function body(m, f, S, { u0, u1, look, paint, slate, front = [], behind = [], left, right, back = look, pipes = [] }) {
  const fine = m.level > 1, near = m.level > 2, W = f.back(0, 0), low = (o) => at(S, o), a = u0 - (left ? 0.12 : 0), b = u1 + (right ? 0.12 : 0), hind = across(-1, behind);
  m.wall(f, { u0, u1, y0: S.foot, top: [[u0, low(0)], [u1, low(0)]], look, holes: [...front].sort((p, q) => p.u0 - q.u0) }); m.wall(W, { u0: -u1, u1: -u0, o: -S.rear, y0: S.foot, top: [[-u1, low(S.rear)], [-u0, low(S.rear)]], look: back, holes: hind });
  m.roof(f, { u0: a, u1: b, mid: S.o, ridge: S.y, front: [0, low(0) + 0.04], back: [S.rear, low(S.rear) + 0.04], cover: slate, eaves: 0.16, spout: BLACK, tiles: null });
  if (near) ridge(m, f, a, b, S.o, S.y + 0.11, 0.7, CREST, { r: 0.12, long: 0.42 }); else if (fine) m.box(f, a, b, S.o - 0.11, S.o + 0.11, S.y + 0.01, S.y + 0.1, CREST);
  m.box(f, u0, u1, 0, 0.1, low(0) - 0.17, low(0), paint, { under: true }); m.box(W, -u1, -u0, -S.rear, 0.1 - S.rear, low(S.rear) - 0.17, low(S.rear), paint, { under: true });
  for (const [u, way, holes] of [[u0, -1, left], [u1, 1, right]]) {
    if (!holes) continue; const { g, s, a: p, b: q, holes: H } = flank(m, f, u, way, { o0: S.rear, o1: 0, y0: S.foot, top: [[S.rear, low(S.rear)], [S.o, low(S.o)], [0, low(0)]], look, holes });
    for (const [o, y] of [S.front, S.back]) m.flat(g, [[s * S.o, 0.12, S.y], [s * o, 0.12, y], [s * o, 0.12, y - 0.2], [s * S.o, 0.12, S.y - 0.24]], [0, 1, 0], paint);
    if (fine) { for (const y of [S.line - 0.1, S.drip + 0.18]) strip(m, g, p, q, 0, y); ledges(m, g, H); }
  }
  if (!fine) return; strip(m, f, u0, u1, 0, S.line); strip(m, f, u0, u1, 0, S.drip); ledges(m, f, front); ledges(m, W, hind, -S.rear);
  for (const [u, back] of pipes) if (back) m.pipe(W, -u, -S.rear, S.foot + 1, low(S.rear), BLACK); else if (near) pipe(m, f, u, 0, S.foot + 0.5, low(0) - 0.1, BLACK, 0.18); else m.pipe(f, u, 0, S.foot + 0.5, low(0), BLACK);
}

// A stack on the ridge from u0 to u1, its slate cap and ringed pot.
function stack(m, f, S, u0, u1, look, pot = CLAY) {
  const top = S.y + 0.96, near = m.level > 2; m.box(f, u0, u1, S.o - 0.38, S.o + 0.38, S.y - 0.6, top, look, { back: true }); if (m.level < 0.6) return;
  m.box(f, u0 - 0.08, u1 + 0.08, S.o - 0.46, S.o + 0.46, top, top + 0.06, CAP, { back: true, under: true }); const [x, , z] = f.at((u0 + u1) / 2, S.o, 0), r = [0.06, 0.31, 0.32, 0.36, 0.37, 0.43, 0.44, 0.48, 0.49, 0.55, 0.56, 0.61, 0.71, 0.72].map((v) => top + v), w = [0.12, 0.11, 0.13, 0.13, 0.11, 0.11, 0.13, 0.13, 0.11, 0.11, 0.14, 0.14, 0.08, 0.01];
  m.mesh.lathe({ x, z, sides: near ? 14 : 6, rings: near ? r.map((y, i) => [w[i], y]) : [[0.12, top + 0.06], [0.12, top + 0.66], [0.01, top + 0.71]], ...pot });
}

// A wing behind, gable end on, between walls at p and q, out to `end`. Above `split` it is boarded white, with dark posts beside its windows, below it of `low`; with no split it is all of `look`.
// end windows `gable` in u; those of its sides, `left` and `right`, in o. open: how far in the lower wall stands, under the boarded room on its posts.
function wing(m, f, S, { p, q, end, top, eave, split, look = WHITE, low = BEIGE, paint = BLUE, slate = WINGS, gable = [], left = [], right = [], open, down = S.foot, pipes = [] }) {
  const fine = m.level > 1, near = m.level > 2, C = (p + q) / 2, H = (q - p) / 2 + 0.12, wy = (u) => top - ((top - eave) * Math.abs(u - C)) / H - 0.04, W = f.back(0, 0), S0 = split ?? down, inner = open ?? end, stone = low === STONES, deep = split ? 0.08 : 0.16;
  const up = (l) => l.filter((h) => !split || h.y0 >= split).map((h) => ({ ...h, deep, ledge: split ? h.paint : true })), lower = (l) => (split ? l.filter((h) => h.y0 < split).map((h) => ({ ...h, deep: stone ? 0.08 : 0.16 })) : []);
  const beside = (l) => l.flatMap((h) => [{ u0: h.u0 - 0.13, u1: h.u0, y0: S0, y1: 20 }, { u0: h.u1, u1: h.u1 + 0.13, y0: S0, y1: 20 }]), clad = (g, o, span, y1, H2) => { if (near && split) shiplap(m, g, { o, y0: S0, y1, span, holes: [...H2, ...beside(H2)] }, look, { high: 0.16, thick: 0.018 }); if (fine && split) for (const h of beside(H2)) post(m, g, h.u0, h.u1, o, o + 0.035, S0 - 0.1, g === W ? wy(-(h.u0 + h.u1) / 2) - 0.05 : wy(p), TRIM); };
  const G = across(-1, up(gable)), L = across(-1, lower(gable)); m.wall(W, { u0: -q, u1: -p, o: -end, y0: S0, top: [[-q, wy(q)], [-C, wy(C)], [-p, wy(p)]], look, holes: G });
  clad(W, -end, (y) => { const h = Math.min(1, (top - 0.04 - y) / (top - eave)) * H; return [Math.max(-q, -C - h), Math.min(-p, h - C)]; }, top - 0.05, G);
  if (split) { if (stone && fine) granite(m, W, { u0: -q, u1: -p, o: -inner, y0: down, top: [[-q, split], [-p, split]] }, 'coursed', { ...STONES, seed: 91 }); else m.wall(W, { u0: -q, u1: -p, o: -inner, y0: down, top: [[-q, split], [-p, split]], look: stone ? STONES.look : low, holes: L }); }
  for (const [u, way, l] of [[p, -1, left], [q, 1, right]]) {
    const { g, s, a, b, holes } = flank(m, f, u, way, { o0: end, o1: S.rear, y0: S0, y1: wy(u), look, holes: up(l) }); clad(g, 0, () => [a, b], wy(u), holes); if (split) { const w = flank(m, f, u, way, { o0: inner, o1: S.rear, y0: down, y1: split, look: low, holes: lower(l), stone, seed: 93 + way }); if (fine) ledges(m, g, w.holes); }
    if (!fine) continue; ledges(m, g, holes); for (const [at2, o] of pipes) if (at2 === way) m.pipe(g, s * o, 0, down + 0.3, wy(u), BLACK);
  }
  const w = new Frame(f.at(C, 0, 0)[0], f.at(C, 0, 0)[2], -f.n[0], -f.n[1]), into = -S.o + ((S.y - top) * (S.o - S.back[0])) / (S.y - S.back[1]) - 0.4;
  m.roof(w, { u0: into, u1: -end + 0.1, mid: 0, ridge: top, front: [H - 0.12, eave + 0.1], back: [0.12 - H, eave + 0.1], cover: slate, eaves: 0.12, spout: BLACK, tiles: null }); if (!fine) return;
  if (near) ridge(m, w, into, 0.1 - end, 0, top + 0.1, 0.8, CREST, { r: 0.11, long: 0.42 }); else m.box(w, into, 0.1 - end, -0.1, 0.1, top + 0.01, top + 0.09, CREST, { back: true });
  for (const k of [1, -1]) m.flat(W, [[-C, 0.1 - end, top], [k * H - C, 0.1 - end, eave], [k * H - C, 0.1 - end, eave - 0.14], [-C, 0.1 - end, top - 0.16]], [0, 1, 0], paint);
  ledges(m, W, G, -end); ledges(m, W, L, -inner);
  if (open) { m.flat(f, [[p, end, split], [q, end, split], [q, open, split], [p, open, split]], [0, 0, -1], DIM); m.box(f, p, q, end, end + 0.16, split - 0.2, split, timber(f, 0x8d887f, 'u'), { under: true, back: true }); for (const u of [p + 0.02, q - 0.18]) post(m, f, u, u + 0.16, end, end + 0.16, down, split - 0.2, 0x9b968c); }
}

// A slated hood over a back door, along the back wall from u0 to u1, y0 at the wall and y1 at its edge.
function hood(m, f, S, { u0, u1, y0 = 10.4, y1 = 9.65, o = -8.0, slate = SLATE, paint, posts = [] }) {
  m.flat(f, [[u0, S.rear, y0], [u1, S.rear, y0], [u1, o, y1], [u0, o, y1]], [0, -1, 1.6], slate); if (m.level < 0.6) return; m.box(f, u0, u1, o - 0.02, o + 0.06, y1 - 0.16, y1, paint, { under: true, back: true });
  m.flat(f, [[u0, S.rear, y0 - 0.05], [u1, S.rear, y0 - 0.05], [u1, o, y1 - 0.08], [u0, o, y1 - 0.08]], [0, 0, -1], DIM); for (const u of [u0, u1]) m.flat(f, [[u, S.rear, y0 - 0.05], [u, S.rear, y0], [u, o, y1], [u, o, y1 - 0.08]], [u === u0 ? -1 : 1, 0, 0], paint); for (const u of posts) post(m, f, u - 0.05, u + 0.05, o + 0.05, o + 0.15, S.foot + 1, y1 - 0.13, 0x8a7a66);
}

// A garden room before the house, gable on: walls at a and z round `mid`, its roof `half` wide to each side, its front at `out`. glass: [u0, u1, sill] each; its left side is glazed near the front, or stone if `shut`; its right side is stone, or boards between posts for the last `plank` metres and render behind; stone: where the front turns to granite.
function gardenRoom(m, f, { a, z, mid, half, out, top, eave, head, floor, foot, glass, stone, shut, plank, paint, seed = 71, boards: cloth = [0x64625f, 0x5a5856, 0x6e6b67], split }) {
  const fine = m.level > 1, near = m.level > 2, gy = (u) => top - ((top - eave) * Math.abs(u - mid)) / half - 0.05, [nx, , nz] = f.at(0, out, 0), N = new Frame(nx, nz, ...f.t), light = (u0, u1, y0, more) => oak(u0, u1, y0, head, [], { frame: 0.07, deep: 0.05, ...more }), end = stone ?? z;
  m.wall(N, { u0: a, u1: end, y0: foot, top: [[a, head], [end, head]], look: BOARDS, holes: glass.map(([p, q, y]) => light(p, q, y ?? floor + 0.05)) });
  if (stone) { const w = { u0: stone, u1: z, y0: foot, top: [[stone, head], [z, head]] }; if (fine) granite(m, N, w, 'coursed', { ...STONES, seed }); else m.wall(N, { ...w, look: STONES.look }); }
  m.wall(N, { u0: a, u1: z, y0: head, top: [[a, gy(a)], [mid, gy(mid)], [z, gy(z)]], look: of('boards', cloth[0]) });
  if (near) for (let i = 0, y = head + 0.16; y < top - 0.2; i++, y += 0.15) { const h = Math.min(1, (top - 0.17 - y) / (top - eave)) * half, p = Math.max(a, mid - h), q = Math.min(z, mid + h); if (q - p > 0.1) m.box(N, p, q, 0, 0.02 + 0.004 * chance(i), y, y + 0.142, { ...timber(N, cloth[i % 3], 'u', i) }, { under: true }); }
  const d = out - 5.4, plain = { y0: foot, y1: head + 0.05 };
  if (shut) flank(m, f, a, -1, { ...plain, o0: 0, o1: out, stone: true, seed: seed + 3 }); else {
    const { g, s } = flank(m, f, a, -1, { ...plain, o0: 1.86 + d, o1: out, look: BOARDS, holes: [light(1.93 + d, 2.68 + d, floor + 0.05), light(3.0 + d, 3.85 + d, floor + 0.03, { style: 'door', leaf: 'glazed', plain: true, frame: OAK }), light(4.12 + d, 4.95 + d, floor + 0.05)] });
    flank(m, f, a, -1, { ...plain, o0: 0, o1: 1.86 + d, stone: true, seed: seed + 3 }); if (fine) for (const [p, q] of [[2.7, 2.96], [3.88, 4.1], [4.98, 5.42]]) post(m, g, Math.min(s * (p + d), s * (q + d)), Math.max(s * (p + d), s * (q + d)), 0, 0.09, floor - 0.15, head, WEATHERED);
  }
  if (plank) { const { g, s } = flank(m, f, z, 1, { ...plain, o0: out - plank, o1: out, look: BOARDS }); flank(m, f, z, 1, { ...plain, o0: 0, o1: out - plank, look: OCHRE }); if (fine) for (const o of [out - 0.09, out - plank / 2, out - plank + 0.09]) post(m, g, s * o - 0.09, s * o + 0.09, 0, 0.07, floor - 0.6, head, WEATHERED); }
  else flank(m, f, z, 1, { ...plain, o0: 0, o1: out, stone: true, seed: seed + 8 });
  const w = new Frame(f.at(mid, 0, 0)[0], f.at(mid, 0, 0)[2], -f.n[0], -f.n[1]), far = -out - 0.18; for (const o of [half, -half]) rolltiles(m, w, { u0: far, u1: 0, mid: 0, ridge: top, o, y: eave, wide: 0.236, rolls: 1, high: 0.045, tones: hexes([...TONES, 0x6f4a38]), far: FAR, seed: seed + 10 + o });
  if (near) ridge(m, w, far, 0, 0, top + 0.12, 0.75, CREST, { r: 0.12, long: 0.42 }); else if (fine) m.box(w, far, 0, -0.1, 0.1, top, top + 0.1, CREST);
  if (fine) for (const k of [1, -1]) { if (near) gutter(m, w, far, -0.05, k * (half - 0.03), eave - 0.03, BLACK, k); m.box(w, far, 0, Math.min(k * (half - 0.12), k * (half - 0.02)), Math.max(k * (half - 0.12), k * (half - 0.02)), eave - 0.2, eave - 0.03, paint, { under: true, back: true }); }
  for (const k of [1, -1]) { m.flat(N, [[mid, 0.2, top - 0.01], [mid + k * half, 0.2, eave - 0.01], [mid + k * half, 0.2, eave - 0.24], [mid, 0.2, top - 0.25]], [0, 1, 0], paint); if (fine) m.flat(N, [[mid, 0, top - 0.2], [mid + k * half, 0, eave - 0.18], [mid + k * half, 0.2, eave - 0.18], [mid, 0.2, top - 0.2]], [0, 0, -1], paint); }
  if (!fine) return; const gaps = [[a - 0.02, glass[0][0]], ...glass.slice(1).map((h, i) => [glass[i][1], h[0]]), [glass.at(-1)[1], end]];
  for (const [p, q] of gaps) post(m, N, p + (p < a ? 0 : 0.015), q - 0.015, 0, 0.09, floor - 0.15, head, WEATHERED); post(m, N, a, end, 0, 0.1, head - 0.04, head + 0.15, 0x89837a, 'u'); m.box(N, a - 0.1, z, 0, 0.35, floor - 0.2, floor, of('slate', 0x5c6468));
  if (split) { const [p, q] = glass.at(-1); m.box(N, p, q, -0.05, 0.02, split - 0.05, split + 0.05, OAK, { under: true }); }
}

// A balcony from b0 to b1, `deep` out from the wall: beam, joists, rails and posts, its ends boarded, sheets of glass before it. rests: the u of each post it stands on, down to `foot`.
function balcony(m, f, { b0, b1, deep = 1.36, deck, rail = deck + 1.1, stands = [], rests = [], foot, seats = [], beam = true }) {
  if (m.level < 2) { m.box(f, b0, b1, 0, deep, deck - 0.2, deck, BOARDS, { under: true }); return; } const near = m.level > 2, D = deep, mids = [b0 + 0.06, ...stands, b1 - 0.06], n = Math.max(5, Math.round((b1 - b0) / 0.5) + 1);
  post(m, f, b0, b1, 0, D, deck - 0.06, deck, 0x847d72, 'u'); if (beam) post(m, f, b0 - 0.12, b1 + 0.05, D - 0.18, D - 0.02, deck - 0.39, deck - 0.12, SAND, 'u'); for (let i = 0; i < n; i++) { const u = b0 + 0.12 + (i * (b1 - b0 - 0.24)) / (n - 1); post(m, f, u - 0.05, u + 0.05, 0, D + 0.18, deck - 0.17, deck - 0.05, 0x8c8468, 'o'); }
  for (const u of mids) post(m, f, u - 0.045, u + 0.045, D - 0.06, D + 0.04, deck - 0.3, rail - 0.05); post(m, f, b0, b1, D - 0.07, D + 0.05, rail - 0.06, rail, 0x8f887e, 'u'); for (const u of [b0 + 0.04, b1 - 0.04]) post(m, f, u - 0.05, u + 0.05, 0, D, rail - 0.06, rail, 0x8f887e, 'o');
  for (const u of [b0, b1]) for (const way of [1, -1]) { const { g, s } = side(f, u, way), high = (rail - deck - 0.08) / 7; for (let i = 0; i < 7; i++) m.box(g, Math.min(0, s * D), Math.max(0, s * D), -0.012, 0.012, deck + 0.02 + i * high, deck + 0.013 + (i + 1) * high, timber(g, [0x6f6e6e, 0x676669, 0x787672][i % 3], 'u', i)); }
  if (near) for (let i = 1; i < mids.length; i++) { const p = mids[i - 1] + 0.06, q = mids[i] - 0.06; for (const y of [deck + 0.03, rail - 0.17]) m.box(f, p, q, D - 0.01, D + 0.002, y, y + 0.01, EDGE, { back: true, under: true }); for (const u of [p, q]) m.box(f, u - 0.005, u + 0.005, D - 0.01, D + 0.002, deck + 0.03, rail - 0.16, EDGE, { back: true }); }
  for (const [u, t] of seats) tubChair(m, f, u, 0.6, deck, t); for (const u of rests) post(m, f, u - 0.08, u + 0.08, D - 0.18, D - 0.02, foot, deck - 0.39, WEATHERED);
}

// --- The first terrace
const terrace = () => new Frame(...SLATES);
function seapink(m) {
  const f = terrace(), S = FIRST; body(m, f, S, { u0: 0, u1: 6.72, look: CREAM, paint: PALEBLUE, slate: SLATE, front: [oak(1.0, 1.85, 10.12, 12.05), sash(2.65, 3.48, 11.0, 12.03, PALEBLUE, { style: { split: [0.5] }, make: 'casement' }), sash(5.95, 6.5, 11.15, 12.05), oak(0.55, 2.75, 7.35, 9.42, [0.28, 0.72])],
    behind: [{ u0: 1.4, u1: 2.3, y0: 7.35, y1: 9.35, style: 'door', leaf: 'glazed', paint: BLUE, frame: BLUE, sill: false, deep: 0.1 }, sash(0.55, 1.4, 10.75, 11.95)], left: [sash(-5.45, -4.62, 10.7, 12.03), sash(-2.05, -1.2, 10.7, 12.03), sash(-2.0, -1.35, 8.75, 9.43)] });
  stack(m, f, S, 4.24, 5.0, CREAM); hood(m, f, S, { u0: 0.1, u1: 3.3, paint: PALEBLUE, posts: [0.2] });
  wing(m, f, S, { p: 3.3, q: 6.72, end: -12.6, top: 13.4, eave: 11.88, split: 9.38, gable: [sash(4.55, 5.45, 8.2, 9.3, BLUE), sash(4.55, 5.45, 10.7, 12.1, BLUE)], left: [sash(-11.15, -10.05, 10.4, 11.55, BLUE), sash(-7.65, -6.95, 10.4, 11.55, BLUE), sash(-9.4, -8.35, 7.7, 9.05, BLUE)], pipes: [[-1, -11.85]] });
  gardenRoom(m, f, { a: 2.87, z: 6.73, mid: 4.8, half: 2.17, out: 5.4, top: 11.24, eave: 9.62, head: 9.5, floor: 7.35, foot: 6.9, glass: [[3.15, 4.05], [4.27, 5.15], [5.41, 5.83, 8.6]], stone: 5.95, paint: PALEBLUE });
  balcony(m, f, { b0: 0.3, b1: 2.66, deck: 10.05, rail: 11.15, stands: [1.48], rests: [2.26], foot: 7.2, seats: [[1.13, 0.5], [2.13, -0.5]] });
  if (m.level > 1) { pier(m, f, -0.42, 0.14, 0.2, 1.5, 7.0, 9.6, 83); lamp(m, f, 2.23, 11.98); lamp(m, f, 1.7, 9.56); }
}
function samphire(m) {
  const f = terrace(), S = FIRST; body(m, f, S, { u0: 6.72, u1: 14.26, look: CREAM, paint: PALEBLUE, slate: SLATE, front: [sash(7.76, 8.6, 10.8, 12.05), oak(9.66, 11.46, 10.25, 12.05, [0.5]), sash(12.41, 13.33, 10.8, 12.05), sash(7.71, 8.59, 8.25, 9.55), oak(9.0, 11.35, 7.35, 9.68, [0.36, 0.64], { deep: 0.2 }), sash(12.26, 13.16, 8.25, 9.55)],
    behind: [sash(11.92, 12.86, 10.75, 12.0, BLUE), sash(11.56, 12.62, 8.4, 9.35, BLUE)], pipes: [[7.49], [13.69], [14.2, true]] });
  stack(m, f, S, 13.45, 14.21, CREAM); wing(m, f, S, { p: 6.85, q: 10.27, end: -14.0, top: 13.45, eave: 12.08, split: 8.12, low: STONES, gable: [sash(8.1, 8.95, 10.75, 12.05, BLUE), sash(8.1, 8.95, 8.2, 9.4, BLUE)], right: [sash(-9.7, -8.4, 10.8, 11.7, BLUE), sash(-13.1, -11.5, 10.8, 11.9, BLUE, { style: { split: [0.5] }, make: 'casement' }), sash(-13.4, -12.0, 8.15, 9.4, BLUE, { style: { split: [0.5] }, make: 'casement' })], down: 6.7 });
  hood(m, f, S, { u0: 10.4, u1: 11.5, paint: PALEBLUE }); balcony(m, f, { b0: 9.28, b1: 11.73, deep: 1.4, deck: 10.2, rail: 11.1, stands: [10.5], seats: [[9.95, 0.5], [11.05, -0.5]], beam: false });
  if (m.level < 2) return; for (const u of [5.75, 7.65]) m.skylight(f, { u0: u, u1: u + 0.45, mid: S.o, ridge: S.y, o: S.back[0], y: S.back[1], from: 0.34, to: 0.56 }); lamp(m, f, 9.3, 12.1); post(m, f, 8.56, 11.76, 0, 0.1, 9.7, 9.92, 0x8d7450, 'u'); for (const [p, q] of [[8.72, 8.98], [11.37, 11.63]]) post(m, f, p, q, 0, 0.08, 7.2, 9.7, 0x9a8059); for (const u of [9.85, 10.5]) post(m, f, u - 0.1, u + 0.1, -0.15, 0.05, 7.3, 9.7, 0x9a8059);
  { const g = f.back(0, 0); m.box(g, -9.95, -9.45, 14.02, 14.05, 8.6, 8.76, SILL, { under: true }); }
}
function starfish(m) {
  const f = terrace(), S = FIRST; body(m, f, S, { u0: 14.26, u1: 21.43, look: OCHRE, paint: AQUA, slate: SLATE, front: [oak(14.86, 16.76, 10.2, 12.05, [0.36, 0.64]), sash(17.49, 18.43, 10.8, 12.05, AQUA), oak(14.7, 16.9, 7.35, 9.55, [0.3, 0.68])],
    behind: [sash(15.42, 16.35, 10.75, 12.05, AQUA), sash(15.0, 15.35, 8.65, 9.43, AQUA, { style: { split: [] }, make: 'casement' }), { u0: 16.47, u1: 17.3, y0: 7.3, y1: 9.1, style: 'door', leaf: 'glazed', paint: AQUA, frame: AQUA, sill: false, deep: 0.1 }], right: [] });
  stack(m, f, S, 18.73, 19.49, OCHRE, SOOT); hood(m, f, S, { u0: 15.6, u1: 17.86, paint: AQUA });
  wing(m, f, S, { p: 17.86, q: 21.08, end: -13.1, top: 13.42, eave: 12.16, split: 9.6, open: -11.69, low: OCHRE, paint: AQUA, gable: [sash(18.95, 19.88, 10.75, 12.1, AQUA), sash(19.04, 19.9, 8.24, 9.4, AQUA)], left: [sash(-11.35, -10.25, 10.75, 11.9, AQUA), sash(-8.0, -7.25, 10.75, 11.9, AQUA), sash(-9.65, -8.65, 8.0, 9.2, AQUA)], pipes: [[-1, -9.95]], down: 6.4 });
  gardenRoom(m, f, { a: 17.33, z: 21.3, mid: 19.33, half: 2.25, out: 5.7, top: 11.14, eave: 9.67, head: 9.42, floor: 7.3, foot: 6.0, glass: [[17.6, 18.32], [18.54, 19.26], [19.5, 20.16], [20.42, 20.82]], split: 8.5, plank: 2.4, paint: AQUA, seed: 131 });
  balcony(m, f, { b0: 14.55, b1: 16.94, deep: 1.28, deck: 10.1, rail: 11.11, stands: [15.75], rests: [16.7], foot: 7.2, seats: [[15.2, 0.5], [16.25, -0.5]] });
  if (m.level < 2) return; lamp(m, f, 17.1, 12.0); lamp(m, f, 15.86, 9.76); pier(m, f, 14.0, 14.66, 0, 0.95, 6.9, 9.78, 137); m.box(f, 13.94, 14.72, 0, 1.02, 9.78, 9.86, SILL, { under: true });
}

// --- The second terrace
const shore = () => new Frame(...SHORE);
function seahorse(m) {
  const f = shore(), S = SECOND; body(m, f, S, { u0: 0, u1: 7.0, look: CREAM, back: OCHRE, paint: PALEBLUE, slate: DARK, front: [oak(0.95, 1.8, 9.2, 11.03), sash(2.58, 3.5, 9.72, 11.0), sash(5.62, 6.45, 10.0, 11.0), oak(0.45, 2.25, 6.42, 8.5, [0.33, 0.67])], left: [sash(-1.7, -0.45, 9.9, 11.05), sash(-5.6, -4.6, 9.9, 11.05)], pipes: [[2.52]] });
  stack(m, f, S, 4.46, 5.22, CREAM);
  wing(m, f, S, { p: 0.77, q: 5.01, end: -12.04, top: 13.19, eave: 11.52, split: 9.2, low: CREAM, gable: [sash(2.4, 3.35, 9.9, 11.3, BLUE), sash(2.53, 3.25, 7.2, 8.5, BLUE)], left: [sash(-9.7, -8.5, 10.1, 11.3, BLUE)], pipes: [[-1, -11.85]], down: 6.0 });
  gardenRoom(m, f, { a: 2.87, z: 6.9, mid: 4.87, half: 2.26, out: 5.51, top: 10.15, eave: 8.61, head: 8.4, floor: 6.42, foot: 5.0, glass: [[3.1, 3.74], [3.97, 4.62], [4.87, 5.27], [5.48, 5.82]], stone: 5.98, split: 7.5, paint: PALEBLUE, seed: 171 });
  balcony(m, f, { b0: 0, b1: 2.4, deep: 1.4, deck: 9.13, rail: 10.08, stands: [1.2], rests: [2.42], foot: 6.3, seats: [[0.6, 0.5], [1.75, -0.5]] });
  if (m.level < 2) return; lamp(m, f, 2.13, 10.93); lamp(m, f, 1.37, 8.68); pier(m, f, -0.6, 0.1, 0, 1.5, 5.2, 8.92, 177); m.box(f, -0.66, 0.16, 0, 1.56, 8.92, 9.0, SILL, { under: true });
}
// The garden room on Sunfish's end wall: one slope of tiles falling from it, glass in oak on granite.
const LEAN = { o0: -6.53, o1: -0.44, u: 18.82, y: (u) => 9.5 - ((u - 15.29) * 1.78) / 3.65, head: 7.55, foot: 4.9 };
function leanTo(m, f) {
  const { o0, o1, u: Z, y, head, foot } = LEAN, A = 15.29, fine = m.level > 1, near = m.level > 2, [nx, , nz] = f.at(0, o1, 0), N = new Frame(nx, nz, ...f.t), stone = (g, u0, u1, y0, y1, o, seed) => { const w = { u0, u1, o, y0, top: [[u0, y1], [u1, y1]] }; if (fine) granite(m, g, w, 'coursed', { ...STONES, seed }); else m.wall(g, { ...w, look: STONES.look }); };
  stone(N, A, 16.02, foot, head, 0, 201); m.wall(N, { u0: 16.02, u1: Z, y0: foot, top: [[16.02, head], [Z, head]], look: BOARDS, holes: [oak(16.05, 16.95, 5.42, head - 0.06, [], { deep: 0.06 }), oak(17.22, 18.55, 5.42, head - 0.06, [0.5], { deep: 0.06, frame: 0.07 })] });
  m.wall(N, { u0: A, u1: Z, y0: head, top: [[A, y(A) - 0.06], [Z, y(Z) - 0.06]], look: BOARDS }); if (near) for (let u = A, i = 0; u < Z - 0.05; u += 0.145, i++) { const b = Math.min(Z, u + 0.139), t = timber(N, SILVER[i % 5], 'y', i * 0.37); m.flat(N, [[u, 0.022, head + 0.12], [b, 0.022, head + 0.12], [b, 0.022, y(b) - 0.06], [u, 0.022, y(u) - 0.06]], [0, 1, 0], { ...t, color: t.color.map((v) => v * (0.88 + 0.24 * chance(i * 3.3))) }); }
  const { g, s } = side(f, Z, 1), P = (a, b) => [Math.min(s * a, s * b), Math.max(s * a, s * b)], [p, q] = P(-3.95, o1), [k, l] = P(o0, -3.95); stone(g, p, q, foot, 5.92, 0.06, 205); stone(g, k, l, foot, head + 0.1, 0, 207);
  m.wall(g, { u0: p, u1: q, y0: 5.9, top: [[p, head + 0.1], [q, head + 0.1]], look: BOARDS, holes: across(s, [[-1.4, -0.68], [-2.24, -1.5], [-3.02, -2.34], [-3.85, -3.12]].map(([a, b]) => oak(a, b, 5.98, head - 0.02, [], { deep: 0.05, frame: 0.07 }))) });
  m.box(g, p, q, 0, 0.14, 5.9, 5.96, SILL, { under: true }); m.wall(f.back(0, 0), { u0: -Z, u1: -A, o: -o0, y0: foot, top: [[-Z, y(Z) - 0.06], [-A, y(A) - 0.06]], look: STONES.look });
  const r = side(f, A, 1), [c, d] = P(o0 - 0.12, o1 + 0.14); rolltiles(m, r.g, { u0: c, u1: d, mid: 0, ridge: 9.5, o: 3.65, y: 7.72, wide: 0.236, rolls: 1, high: 0.045, tones: hexes([...TONES, 0x6f4a38]), far: FAR, seed: 211 }); m.box(r.g, c, d, 0, 0.03, 9.46, 9.62, SILL);
  m.flat(N, [[A, 0.14, y(A)], [18.94, 0.14, y(18.94)], [18.94, 0.14, y(18.94) - 0.22], [A, 0.14, y(A) - 0.24]], [0, 1, 0], AQUA); if (!fine) return; m.flat(N, [[A, 0, y(A) - 0.2], [18.94, 0, y(18.94) - 0.2], [18.94, 0.14, y(18.94) - 0.2], [A, 0.14, y(A) - 0.2]], [0, 0, -1], AQUA);
  if (near) gutter(m, r.g, c, d, 3.62, 7.69, BLACK, 1); m.box(r.g, c, d, 3.53, 3.6, 7.5, 7.68, AQUA, { under: true }); post(m, N, 16.02, Z, 0, 0.09, head, head + 0.14, 0x8f897f, 'u'); for (const [a, b] of [[16.96, 17.2], [18.57, 18.84]]) post(m, N, a, b, 0, 0.09, 5.35, head, WEATHERED); m.box(N, A, 16.02, 0, 0.08, head - 0.03, head + 0.03, SILL, { under: true });
  for (const o of [-0.56, -1.45, -2.29, -3.07, -3.92]) post(m, g, s * o - 0.06, s * o + 0.06, 0, 0.09, 5.96, head + 0.08, WEATHERED); lamp(m, N, 16.5, 7.86); lamp(m, N, 18.05, 7.86);
}
function sunfish(m) {
  const f = shore(), S = SECOND, three = { style: { split: [0.33, 0.67] }, make: 'casement' }; body(m, f, S, { u0: 7.0, u1: 15.29, look: GOLD, back: OCHRE, paint: AQUA, slate: DARK, front: [sash(7.75, 8.6, 10.05, 11.0, AQUA), oak(10.5, 11.4, 9.12, 11.0), sash(12.45, 14.7, 9.55, 11.0, AQUA, three), sash(7.8, 8.7, 6.95, 8.4, AQUA), oak(10.5, 11.3, 6.42, 8.4), oak(12.4, 13.95, 6.42, 8.4, [0.5])],
    behind: [sash(7.45, 8.15, 10.1, 11.1, AQUA), sash(7.4, 8.18, 7.6, 8.6, AQUA)], right: [sash(-1.55, -0.6, 9.7, 11.0, AQUA), sash(-5.6, -4.85, 9.7, 11.0, AQUA)], pipes: [[7.53]] });
  stack(m, f, S, 14.43, 15.36, GOLD, PALE);
  wing(m, f, S, { p: 8.75, q: 14.2, end: -15.3, top: 13.32, eave: 11.38, look: BUFF, slate: WINGS, paint: AQUA, left: [sash(-13.05, -12.4, 10, 11, AQUA), sash(-9.4, -8.7, 9.6, 10.95, AQUA), sash(-11.25, -10.3, 6.95, 8.3, AQUA)],
    right: [sash(-9.9, -8.5, 9.6, 10.85, AQUA, three), sash(-12.24, -11.34, 9.63, 11.0, AQUA), sash(-12.3, -11.4, 7.25, 8.45, AQUA), oak(-14.3, -13.2, 8.95, 11.0, [0.5]), oak(-14.4, -13.0, 6.6, 8.5, [0.5])], pipes: [[-1, -11.65], [1, -10.9]], down: 5.0 });
  leanTo(m, f); { const { g, s } = side(f, 14.2, 1); balcony(m, g, { b0: Math.min(s * -14.6, s * -12.8), b1: Math.max(s * -14.6, s * -12.8), deep: 1.0, deck: 8.9, rail: 10.05, foot: 6, beam: false }); }
  balcony(m, f, { b0: 10.12, b1: 15.12, deep: 1.3, deck: 9.08, rail: 10.05, stands: [11.37, 12.62, 13.87], rests: [10.3, 12.0, 15.0], foot: 6.3, seats: [[12.9, 0.6], [14.3, -0.5]] });
  if (m.level < 2) return; for (const y of [10.9, 8.32]) lamp(m, f, 11.77, y); for (let i = 0; i < 9; i++) post(m, f, 14.98, 15.03, 0.02 + i * 0.125, 0.135 + i * 0.125, 6.3, 8.7, SILVER[i % 5]);
  { const g = f.back(0, 0), b = side(f, 8.75, -1); m.box(b.g, Math.min(b.s * -10, b.s * -8.4), Math.max(b.s * -10, b.s * -8.4), 0.1, 0.5, 6.9, 6.95, timber(b.g, 0x9a8f7e, 'u'), { under: true, back: true }); for (const o of [-9.9, -8.5]) post(m, b.g, b.s * o - 0.04, b.s * o + 0.04, 0.12, 0.48, 6.4, 6.9, 0x8f8474); }
}

// --- The row behind: the Sea Garden's boarded make, a metre lower, its porch roofs lower still.
const ROW = { cowrie: { a: 0, b: 4.25, left: 'plain', mirror: false, vents: [[4.05, 2.55]], seed: 61 }, cockle: { a: 4.25, b: 8.5, mirror: true, vents: [[4.5, 2.55]], seed: 67 }, gimble: { a: 8.5, b: 12.7, mirror: false, vents: [[12.4, 2.55]], seed: 73 }, compass: { a: 12.7, b: 16.95, right: 'plain', mirror: true, vents: [[12.95, 2.55]], seed: 79 } };
const row = (name) => (m) => { const f = new Frame(...BEHIND), h = ROW[name]; cottage(m, f, { ...h, s: h.a + 0.3, up: -1.05, floor: 7.1, low: 10.35 }); m.box(f, h.a, h.b, -9.3, -0.9, 6.2, 6.85, STONES.look, { back: true }); if (m.level > 1) { paving(m, f, h.a, h.b, INNER, 2.4, 7.08); paving(m, f, h.a, h.b, -12.2, -9.38, 7.08); } };

// --- What stands round them. The plants are in tools/scenery/own/seagardenslate.json, read off the photographs seen flat on the ground.
const HEDGE = { leaf: 0.8, coat: 2.4, tint: [0x4f6a30, 0x5e7a3a, 0x415a28, 0x6b8544], under: 0x26351a }, TEAK = of('concrete', 0x9a7a54), TURF = of('concrete', 0x75803f), SOIL = of('concrete', 0x5d5038);
const hedge = (m, f, line, y, how) => clippedHedge(m.mesh, on(f, line, y), { ...HEDGE, ...how }, m.level);
// Steps of old sleepers from (o1, y1) at the top down to (o0, y0), between u0 and u1.
function steps(m, f, u0, u1, o1, y1, o0, y0) { const n = Math.round((y1 - y0) / 0.165); for (let i = 0; i < n; i++) { const o = o1 + ((o0 - o1) * i) / n, y = y1 - ((y1 - y0) * i) / n; m.box(f, u0 + 0.03 * chance(i), u1 - 0.03 * chance(i + 7), Math.min(o, o + (o0 - o1) / n), Math.max(o, o + (o0 - o1) / n) + 0.02, y - 0.75, y, { ...timber(f, [0x94805f, 0x857252, 0xa08d6b][i % 3], 'u', i) }); } }
// A tall grey screen of level boards between two gardens.
function screen(m, f, u, o0, o1, y0, y1) { for (const way of [1, -1]) { const { g, s } = side(f, u, way), a = Math.min(s * o0, s * o1), b = Math.max(s * o0, s * o1), n = Math.round((y1 - y0) / 0.16); for (let i = 0; i < n; i++) m.box(g, a, b, 0, 0.02, y0 + (i * (y1 - y0)) / n, y0 + ((i + 0.95) * (y1 - y0)) / n, timber(g, [0x77736d, 0x6b6762, 0x837e77][i % 3], 'u', i), { under: true }); } for (let o = o0, n = Math.ceil((o1 - o0) / 1.8), i = 0; i <= n; i++) post(m, f, u - 0.06, u + 0.06, o0 + ((o1 - o0) * i) / n - 0.06, o0 + ((o1 - o0) * i) / n + 0.06, y0 - 0.3, y1 + 0.05, WEATHERED); }
// A cream parasol, open.
function shade(m, f, u, o, y, r = 1.2) { const [x, , z] = f.at(u, o, 0), n = m.level > 2 ? 8 : 6, C = of('render', 0xe2d9c4), rim = Array.from({ length: n }, (_, i) => { const t = (i / n) * 6.2832; return [x + Math.cos(t) * r, y + 1.85, z + Math.sin(t) * r]; }), tip = [x, y + 2.32, z]; for (let i = 0; i < n; i++) { const a = rim[i], b = rim[(i + 1) % n]; m.mesh.poly([a, tip, b], C); m.mesh.poly([a, b, tip], { ...C, color: C.color.map((v) => v * 0.8) }); const d = (p) => [p[0], p[1] - 0.14, p[2]]; m.mesh.poly([a, b, d(b), d(a)], C); m.mesh.poly([a, d(a), d(b), b], C); } m.mesh.bar([x, y, z], [x, y + 2.4, z], 0.025, timber(f, 0x8a6f52, 'y'), 6); }
// A lounger: a woven bed on four feet with a pale mattress, its back raised at the end away from `turn`.
function lounger(m, f, u, o, y, turn) { const [x, , z] = f.at(u, o, 0), c = Math.cos(turn), s = Math.sin(turn), g = new Frame(x, z, f.t[0] * c - f.n[0] * s, f.t[1] * c - f.n[1] * s), W = of('boards', 0x8a7556), P = of('render', 0xe3e0d8); m.box(g, -0.36, 0.36, -1.0, 1.0, y + 0.1, y + 0.32, W, { back: true, under: true }); m.box(g, -0.33, 0.33, -0.35, 0.98, y + 0.32, y + 0.4, P, { back: true });
  m.flat(g, [[-0.33, -0.35, y + 0.4], [0.33, -0.35, y + 0.4], [0.33, -0.95, y + 0.92], [-0.33, -0.95, y + 0.92]], [0, 0.7, 0.7], P); m.flat(g, [[-0.33, -0.35, y + 0.32], [0.33, -0.35, y + 0.32], [0.33, -1.0, y + 0.88], [-0.33, -1.0, y + 0.88]], [0, -0.7, -0.7], W); for (const k of [-1, 1]) m.flat(g, [[k * 0.33, -0.35, y + 0.32], [k * 0.33, -0.35, y + 0.4], [k * 0.33, -0.95, y + 0.92], [k * 0.33, -1.0, y + 0.88]], [k, 0, 0], P); }
function kettle(m, f, u, o, y) { const [x, , z] = f.at(u, o, 0); m.mesh.lathe({ x, z, sides: m.level > 2 ? 14 : 6, rings: [[0.06, y + 0.52], [0.24, y + 0.62], [0.29, y + 0.78], [0.29, y + 0.82], [0.24, y + 0.97], [0.08, y + 1.04], [0.01, y + 1.05]], ...BLACK }); for (const t of [0, 2.09, 4.19]) m.mesh.bar([x + 0.12 * Math.cos(t), y + 0.6, z + 0.12 * Math.sin(t)], [x + 0.28 * Math.cos(t), y, z + 0.28 * Math.sin(t)], 0.012, STEEL, 5); }
function flowerpot(m, f, u, o, y) { const [x, , z] = f.at(u, o, 0); m.mesh.lathe({ x, z, sides: m.level > 2 ? 16 : 7, rings: [[0.15, y], [0.2, y + 0.38], [0.23, y + 0.39], [0.23, y + 0.47], [0.18, y + 0.46], [0.01, y + 0.44]], ...of('concrete', 0xa35f41) }); }
// A name in white capitals on a slate, on a wall's stones, looking out to the sea.
function sign(m, f, name, u, o, y, long) { const [x, , z] = f.at(u, o, 0), g = new Frame(x, z, ...f.t); m.box(g, -long / 2 - 0.09, long / 2 + 0.09, -0.02, 0.012, y - 0.075, y + 0.075, of('slate', 0x34383d), { back: true, under: true }); lettering(m, g, name, { mid: 0, o: 0.0145, y: y - 0.035, high: 0.07, wide: long, look: of('render', 0xe6e6e1) }); }
// A bollard light: a squat post with a hooded lamp in its face.
function bollard(m, f, u, o, y) { post(m, f, u - 0.13, u + 0.13, o - 0.13, o + 0.13, y - 0.3, y + 0.75, 0x86817a); lamp(m, f, u, y + 0.58, o + 0.1); }
const dry = (m, f, line, foot, top, how) => boulderWall(m, f, line.map(([u, o, t]) => [u, o, foot, t ?? top]), { looks: LOOSE, side: 1, wide: 0.5, size: 0.42, ...how });
// The core of a dry wall and the edge of the bed it holds.
const core = (m, f, line, foot, top) => { for (let i = 1; i < line.length; i++) { const A = f.at(line[i - 1][0], line[i - 1][1], 0), B = f.at(line[i][0], line[i][1], 0), g = new Frame(A[0], A[2], B[0] - A[0], B[2] - A[2]), t = Math.min(line[i - 1][2] ?? top, line[i][2] ?? top); m.box(g, 0, Math.hypot(B[0] - A[0], B[2] - A[2]), -0.1, 0.1, foot, t - 0.06, STONES.look, { back: true }); } };
const level = (m, f, ring, y, look) => { const p = ring.map(([u, o]) => { const [x, , z] = f.at(u, o, 0); return [x, y, z]; }); let a = 0; for (let i = 0; i < p.length; i++) { const q = p[(i + 1) % p.length]; a += p[i][0] * q[2] - q[0] * p[i][2]; } m.mesh.poly(a < 0 ? p : p.reverse(), look); };

function gardenFirst(m) { // before and behind Samphire and Starfish
  const f = terrace(); rowsOf(m, 'slates'); const low = { high: 0.95, wide: 1.2, tint: [0x5d6d3a, 0x6f7f48, 0x4d5c30, 0x7f8c55] }; hedge(m, f, [[14.4, -17.4], [9.7, -18.6], [5.3, -19.2], [2.6, -17.0], [1.6, -12.4]], 7.3, low); hedge(m, f, [[19.8, -13.8], [17.3, -15.6]], 7.1, low); hedge(m, f, [[13.9, -11.6], [16.2, -11.2]], 7.3, low); hedge(m, f, [[9.4, -15.0], [5.6, -15.2]], 7.3, { ...low, high: 0.7 });
  if (m.level < 2) return; for (const [a, b, o0, o1] of [[6.95, 14.0, 0.02, 7.6], [14.3, 17.2, 0.95, 7.6], [17.2, 21.5, 5.78, 8.2], [12.3, 13.4, -15.5, -6.8], [16.6, 17.8, -12.8, -6.8]]) paving(m, f, a, b, o0, o1, 7.29);
  screen(m, f, 7.0, 5.6, 8.2, 7.25, 8.65); screen(m, f, 14.35, 1.0, 5.4, 7.25, 8.75); screen(m, f, 21.62, 5.9, 8.6, 7.1, 8.6);
  steps(m, f, 8.4, 9.5, 11.2, 7.25, 15.4, 5.85); steps(m, f, 16.4, 17.5, 11.0, 7.22, 14.8, 5.85); shade(m, f, 11.4, 4.6, 7.29); parasol(m, f, 19.6, 7.4, 7.29, 9.6);
  table(m, f, 11.4, 4.6, 7.29, 0.5); for (const [u, t] of [[10.5, -1.5], [12.3, 1.5]]) chair(m, f, u, 4.6, 7.29, t); lounger(m, f, 9.0, 5.6, 7.29, -0.5); lounger(m, f, 15.6, 6.8, 7.29, 1.2); kettle(m, f, 14.9, 5.9, 7.29); tubChair(m, f, 18.2, 6.9, 7.29, 0.3); tubChair(m, f, 20.6, 7.0, 7.29, -0.4);
  for (const l of [[[9.7, 15.1, 6.55], [12.2, 15.4, 6.35], [14.4, 15.3, 6.6], [16.2, 14.9, 7.05]], [[17.65, 14.8, 6.7], [19.2, 15.3, 6.3]]]) { core(m, f, l, 5.6, 6.4); dry(m, f, l, 5.6, 6.5, { seed: 5 + l.length }); }
  for (const l of [[[2.9, 22.0], [6.4, 18.9], [8.2, 16.9], [8.35, 15.7]], [[9.6, 15.9], [10.6, 17.6], [13.3, 19.0], [15.4, 18.6], [16.6, 17.2], [16.4, 15.3]], [[17.7, 15.6], [18.2, 17.4], [21.0, 18.2], [24.0, 17.6]]]) dry(m, f, l, 5.35, 5.84, { size: 0.4, wide: 0.3, seed: 11 + l[0][0] });
  sign(m, f, 'starfish', 15.75, 15.33, 6.78, 0.62); sign(m, f, 'samphire', 10.2, 15.45, 6.4, 0.62); bollard(m, f, 11.9, 17.3, 5.75);
  { let last; for (let u = 5.5; u < 21.6; u += 1.75) { const p = (y) => f.at(u, 10.7, y); if ((u > 8.2 && u < 9.7) || (u > 16.2 && u < 17.7)) { last = null; continue; } post(m, f, u - 0.05, u + 0.05, 10.65, 10.75, 6.9, 8.05, 0x9a958b); if (last) for (const y of [7.55, 7.9]) m.mesh.bar(last(y), p(y), 0.004, STEEL, 4); last = p; } }
}
// The little store between the drive and the backs: rough granite under red tiles (P1018).
function store(m) {
  const f = terrace(), a = 14.9, b = 18.1, o0 = -18.5, o1 = -15.7, mid = (o0 + o1) / 2, top = 9.75, eave = 8.75, y = (o) => top - ((top - eave) * Math.abs(o - mid)) / 1.55 - 0.04, W = f.back(0, 0), w = (g, u0, u1, o, seed, t) => { const v = { u0, u1, o, y0: 6.7, top: t ?? [[u0, y(o0)], [u1, y(o0)]] }; if (m.level > 1) granite(m, g, v, 'coursed', { ...STONES, seed }); else m.wall(g, { ...v, look: STONES.look }); };
  w(f, a, b, o1, 301); w(W, -b, -a, -o0, 303); for (const [u, way] of [[a, -1], [b, 1]]) { const { g, s } = side(f, u, way); w(g, Math.min(s * o0, s * o1), Math.max(s * o0, s * o1), 0, 305 + way, [o0, mid, o1].map((o) => [s * o, y(o)]).sort((p, q) => p[0] - q[0])); }
  for (const k of [1, -1]) rolltiles(m, f, { u0: a - 0.12, u1: b + 0.12, mid, ridge: top, o: mid + k * 1.55, y: eave, wide: 0.236, rolls: 1, high: 0.045, tones: hexes(TONES), far: FAR, seed: 311 + k }); if (m.level > 1) ridge(m, f, a - 0.12, b + 0.12, mid, top + 0.12, 0.65, CREST, { r: 0.12, long: 0.42 });
}

const UPPER = [[-1.5, 0], [-1.7, 5.5], [-1.2, 8.9], [1.5, 9.7], [4.5, 9.9], [7.3, 9.4], [9.6, 9.9], [11.7, 10.1], [11.7, 9.2], [12.9, 9.2], [12.9, 10.2], [14.7, 9.7], [15.5, 7.4], [14.2, 3.6], [15.2, 0]];
function gardenShore(m) { // before Sea Horse and Sunfish, on made ground held by dry walls
  const f = shore(); rowsOf(m, 'shore'); level(m, f, UPPER, 6.12, m.level > 1 ? SOIL : TURF); hedge(m, f, [[7.2, 9.7], [10.6, 14.9]], 5.05, { high: 1.4, wide: 1.9 }); hedge(m, f, [[11.5, 16.2], [11.9, 19.4]], 4.9, { high: 1.4, wide: 2.3 });
  for (const [u, o] of [[1.2, 26.2], [-3.1, 27.6], [-7.2, 29.1], [-12.4, 30.7], [-17.1, 32.4], [-21.1, 34.2]]) hedge(m, f, [[u + 1.35, o - 0.5], [u - 1.35, o + 0.5]], 4.75, { high: 1.1, wide: 1.3, tint: [0x3f5528, 0x4c6331, 0x34481f, 0x597039] });
  const walls = [[[-1.85, 5.2, 6.35], [-1.5, 8.7, 6.15], [1.4, 9.7, 6.0], [4.5, 9.9, 6.05], [7.2, 9.4, 5.95], [9.6, 9.9, 6.0], [11.6, 10.2, 6.2]], [[13.0, 10.3, 6.25], [14.8, 9.8, 6.05], [15.7, 7.4, 6.1], [14.35, 3.6, 6.4]], [[14.3, 3.55, 6.85], [15.3, 0.1, 6.95]]]; for (const l of walls) core(m, f, l, 4.8, 6.1); if (m.level < 2) return; walls.forEach((l, i) => dry(m, f, l, 4.95, 6.1, { seed: 21 + i, ...(i === 2 ? { size: 0.34 } : {}) }));
  level(m, f, [[7.15, 5.5], [13.4, 5.5], [13.2, 7.9], [7.15, 7.9]], 6.3, TURF);
  for (const [a, b, o0, o1] of [[0.4, 2.8, 0.02, 7.5], [2.8, 6.95, 5.6, 7.5], [6.95, 14.2, 0.02, 5.5], [11.75, 12.85, 7.6, 9.3]]) paving(m, f, a, b, o0, o1, 6.4); paving(m, f, 15.35, 19.7, -0.43, 4.3, 5.4); steps(m, f, 11.75, 12.85, 9.2, 6.38, 10.9, 5.15); steps(m, f, -3.1, -2.0, 6.6, 6.3, 9.2, 5.3);
  screen(m, f, 7.0, 5.6, 8.3, 6.35, 7.85); shade(m, f, 4.6, 6.7, 6.4, 1.05); shade(m, f, 9.2, 4.0, 6.4, 1.3); table(m, f, 9.2, 4.0, 6.4, 0.55); for (const [u, o, t] of [[8.2, 4.0, -1.5], [10.2, 4.0, 1.5], [9.2, 5.0, 3.1], [9.2, 3.0, 0]]) chair(m, f, u, o, 6.4, t); table(m, f, 4.6, 6.8, 6.4, 0.5); for (const [u, t] of [[3.7, -1.5], [5.5, 1.5]]) chair(m, f, u, 6.8, 6.4, t);
  lounger(m, f, 12.6, 2.5, 6.4, 0.3); lounger(m, f, 13.5, 2.4, 6.4, 0.3); kettle(m, f, 13.9, 3.2, 6.4); chair(m, f, 0.4, 3.4, 6.4, 0.3); chair(m, f, 1.6, 3.4, 6.4, -0.3); flowerpot(m, f, 19.3, 3.9, 5.4);
  { const [x, , z] = f.at(17.6, 2.5, 0), C = of('boards', 0x7d6a50), T = m.level > 2 ? 24 : 10; m.mesh.lathe({ x, z, sides: T, rings: [[0.6, 5.42], [0.62, 6.08], [0.72, 6.1], [0.72, 6.14], [0.01, 6.15]], ...C }); for (let i = 0; i < 5; i++) { const t = 0.7 + i * 1.257, u = 17.6 + 1.25 * Math.sin(t), o = 2.5 + 1.25 * Math.cos(t); tubChair(m, f, u, o, 5.4, Math.PI - t, 0.42); } } // the round woven table and its seats
  sign(m, f, 'sunfish', 13.35, 10.72, 6.12, 0.55); sign(m, f, 'seahorse', -1.45, 9.25, 6.1, 0.64); bollard(m, f, -3.4, 9.4, 5.4); { const [x, , z] = f.at(20.2, 9.8, 0); m.mesh.lathe({ x, z, sides: 16, rings: [[0.42, 5.1], [0.42, 5.34], [0.01, 5.35]], ...of('concrete', 0x5c6063) }); }
  { const l = [[13.2, 22.2], [15.5, 22], [27.5, 17.5]], y = (u) => 4.72 + (u - 13) * 0.004; for (let i = 1; i < l.length; i++) { const [a, b] = [l[i - 1], l[i]], L = Math.hypot(b[0] - a[0], b[1] - a[1]), n = Math.max(1, Math.round(L / 1.85)), A = f.at(a[0], a[1], 0), B = f.at(b[0], b[1], 0), g = new Frame(A[0], A[2], B[0] - A[0], B[2] - A[2]); for (let k = i > 1 ? 1 : 0; k <= n; k++) post(m, g, (L * k) / n - 0.05, (L * k) / n + 0.05, -0.05, 0.05, y(a[0]) - 0.4, y(a[0]) + 0.95, 0xb09a72); for (const h of [0.35, 0.78]) post(m, g, 0, L, 0.05, 0.085, y(a[0]) + h - 0.06, y(a[0]) + h + 0.06, 0xb8a27a, 'u'); } }
}

// The old cabbage palm by the drive: a stout grey trunk, four arms and a dark head on each (P1558, P1303).
const HEADS = [[-0.8, -0.6, 10.9], [0.5, -0.3, 11.25], [0.95, 0.3, 10.35], [-0.1, -0.25, 9.65]], PALMBARK = of('rubble', 0x8d8377);
function oldPalm(m, f, u, o) {
  const at = (a, b, y) => { const [x, , z] = f.at(u + a, o + b, 0); return [x, y, z]; }, sides = m.level > 2 ? 12 : 6;
  m.mesh.bar(at(0, 0, 6.8), at(0.03, 0, 8.3), 0.17, PALMBARK, sides); m.mesh.bar(at(0.03, 0, 8.25), at(-0.05, -0.05, 9.3), 0.145, PALMBARK, sides);
  for (const [a, b, y] of HEADS) { m.mesh.bar(at(-0.05, -0.05, 9.2), at(a * 0.6, b * 0.6, 9.2 + (y - 9.2) * 0.55), 0.085, PALMBARK, sides); m.mesh.bar(at(a * 0.6, b * 0.6, 9.2 + (y - 9.2) * 0.53), at(a, b, y), 0.07, PALMBARK, sides); }
  plant(m.mesh, HEADS.map(([a, b, y], i) => { const [x, , z] = at(a, b, 0); return ['darkcrown', x, z, y, 1.5, i]; }), m.level);
}

function gardenPink(m) { // Seapink's
  const f = terrace(); rowsOf(m, 'pink'); oldPalm(m, f, -1.2, 10.8); clippedHedge(m.mesh, on(f, [[-3.75, 5.9], [-1.3, 6.3]], 7.35), { high: 1.45, wide: 0.95, leaf: 0.8, coat: 2.4, tint: LEAF, under: 0x2c3620 }, m.level);
  { const l = [[-0.3, 1.4], [-2.6, 3.4], [-4.3, 5.8], [-5.05, 9.2], [-4.25, 9.25]]; for (let i = 1; i < l.length; i++) { const A = f.at(...l[i - 1], 0), B2 = f.at(...l[i], 0), g = new Frame(A[0], A[2], B2[0] - A[0], B2[2] - A[2]); m.box(g, 0, Math.hypot(B2[0] - A[0], B2[2] - A[2]), -0.17, 0.17, 6.7, 7.85, STONES.look, { back: true }); } }
  if (m.level < 2) return; paving(m, f, 0.2, 2.6, 0.02, 5.6, 7.3); boulderWall(m, f, [[-0.3, 1.4], [-2.6, 3.4], [-4.3, 5.8], [-5.05, 9.15]].map(([u, o], i) => [u, o, 6.8, [8.9, 8.1, 7.95, 7.95][i]]), { looks: LOOSE, side: 1, wide: 0.5, size: 0.42, seed: 5 }); boulderWall(m, f, [[-5.05, 9.2], [-4.25, 9.25]].map(([u, o]) => [u, o, 6.8, 7.95]), { looks: LOOSE, side: 1, wide: 0.45, size: 0.4, seed: 9 });
  { const A = f.at(-4.98, 9.52, 0), g = new Frame(A[0], A[2], f.t[0], f.t[1]); m.box(g, 0.2, 0.66, -0.02, 0.012, 7.82, 7.93, of('slate', 0x34383d), { back: true, under: true }); lettering(m, g, 'seapink', { mid: 0.43, o: 0.0145, y: 7.851, high: 0.048, wide: 0.35, look: of('render', 0xe6e6e1) }); }
  { const A = f.at(-4.13, 9.3, 0), B2 = f.at(-3.3, 10.05, 0), g = new Frame(A[0], A[2], B2[0] - A[0], B2[2] - A[2]); for (let i = 0; i < 7; i++) { const u = i * 0.105; m.box(g, u + 0.003, u + 0.102, -0.015, 0.012, 7.05, 8.12 + 0.07 * Math.sin(((i + 0.5) / 7) * Math.PI), timber(g, SILVER[i % 5], 'y', i), { back: true }); } for (const y of [7.35, 7.9]) for (const o of [[-0.05, -0.015]]) m.box(g, 0, 0.74, ...o, y, y + 0.09, timber(g, 0x7f786d, 'u'), { back: true, under: true }); m.box(g, 0.56, 0.78, 0.012, 0.03, 7.98, 8.02, STEEL); m.box(g, -0.1, 0, -0.06, 0.06, 6.9, 8.2, timber(g, 0x8a8378, 'y'), { back: true }); m.box(g, 0.75, 0.86, -0.06, 0.06, 6.9, 8.2, timber(g, 0x8a8378, 'y'), { back: true }); }
  tubChair(m, f, 1.75, 2.9, 7.3, 0.6, 0.62); tubChair(m, f, 2.25, 1.6, 7.3, 2.4, 0.62); { const [x, , z] = f.at(2.2, 5.9, 0); m.mesh.lathe({ x, z, sides: m.level > 2 ? 16 : 7, rings: [[0.17, 7.3], [0.24, 7.62], [0.26, 7.63], [0.26, 7.7], [0.2, 7.69], [0.01, 7.66]], ...of('concrete', 0xa35f41) }); }
}

// The landward gardens of the row, Cowrie to Compass (P1018): a low granite wall between each two pairs, a clipped hedge between neighbours, brick underfoot, a round table and tub chairs at every door.
function gardenBehind(m) {
  const f = new Frame(...BEHIND), y = 7.08; rowsOf(m, 'landward'); for (const u of [4.35, 12.8]) hedge(m, f, [[u, -9.7], [u, -13.2]], y - 0.05, { high: 1.12, wide: 0.9 }); const walls = [[0.15, -13.4, 401], [8.5, -13.2, 411], [16.95, -19.6, 421]];
  if (m.level < 1) { for (const [u, far] of walls) m.box(f, u - 0.19, u + 0.19, far, -9.3, 6.6, 8.06, STONES.look, { back: true }); return; }
  for (const [u, far, seed] of walls) for (const way of [1, -1]) { flank(m, f, u + way * 0.19, way, { o0: far, o1: -9.3, y0: 6.6, y1: 8.05, look: STONES.look, stone: true, seed: seed + way }); if (way > 0) { m.box(f, u - 0.17, u + 0.17, far, -9.3, 7.95, 8.07, STONES.look, { back: true }); m.box(f, u - 0.2, u + 0.2, far - 0.06, far + 0.02, 6.6, 8.06, STONES.look, { back: true }); } }
  // granite below the small windows, a slate sill along it
  { const g = f.back(0, 0); for (const [a, b, seed] of [[0.36, 1.45, 431], [6.75, 8.28, 433], [8.72, 10.0, 435], [15.4, 16.74, 437]]) { const box = { u0: -b, u1: -a, y0: 6.7, top: [[-b, 8.0], [-a, 8.0]] }, q = f.at(0, -9.6, 0), h = new Frame(q[0], q[2], ...g.t); if (m.level > 1) granite(m, h, box, 'coursed', { ...STONES, seed }); else m.wall(h, { ...box, look: STONES.look }); m.box(h, -b, -a, -0.4, 0, 7.98, 8.0, STONES.look); m.box(h, -b - 0.04, -a + 0.04, -0.4, 0.06, 8.0, 8.07, of('concrete', 0xb5b0a6), { back: true, under: true }); } }
  if (m.level < 2) return; paving(m, f, 0.36, 8.28, -13.5, -12.2, y); paving(m, f, 8.7, 16.75, -13.3, -12.2, y); for (const u of [4.35, 12.8]) post(m, f, u - 0.32, u + 0.32, -13.36, -13.26, y - 0.1, y + 1.1, 0xa08e78);
  for (const [u, k] of [[2.5, 1], [7.0, -1], [11.3, 1], [15.4, -1]]) { const [x, , z] = f.at(u, -11.8, 0); m.mesh.lathe({ x, z, sides: m.level > 2 ? 20 : 9, rings: [[0.22, y], [0.05, y + 0.05], [0.05, y + 0.66], [0.52, y + 0.68], [0.52, y + 0.72], [0.01, y + 0.72]], ...of('concrete', 0xa39584) }); tubChair(m, f, u - 0.1 * k, -12.85, y, 0.2 * k); tubChair(m, f, u + 0.98 * k, -11.6, y, 1.4 * k); }
}

export const SEA_GARDEN_SLATE = {
  493958129: by(seapink, gardenPink),
  493958128: by(samphire, gardenFirst),
  493958127: by(starfish, store),
  493958698: by(seahorse),
  493958699: by(sunfish, gardenShore),
  493958701: by(row('cowrie')),
  493958702: by(row('cockle')),
  493958703: by(row('gimble'), gardenBehind),
  493958704: by(row('compass')),
};

// Coral, Pearl and the row from Pebble to Driftwood, inland of them, use the same parts (coralpearl.js, pebblerow.js).
export { SLATE, WHITE, across, core, dry, flank, flowerpot, kettle, lamp, ledges, level, lounger, oak, shade, sign };
