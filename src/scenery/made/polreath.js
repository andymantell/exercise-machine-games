// Polreath, Higher Town, St Martin's: the granite house, the glass lean-to and low sheds behind and beside it, and the glasshouse on its terrace.
// Read from P1446 (the front over the lawn, solved with the laser survey), P1447 (the glasshouse), P54, P337 and P367 (roofs, the south-east gable and the back from the air).
// House and sheds stand in F: u along the front from its west corner, o out from the front wall. S is the row of sheds, seen from the yard; G the glasshouse, seen from its door. Heights are metres over mean sea.
// The porch in the yard looks out from the corner where the survey has a low roof; its place there, the front door and the feet of the ground floor windows (the shrubs hide them), the lean-to at the north-west, the backs' small windows, the sheds' far sides, the fence, all rooms: judged.
import { PAINTS, block, chance, corrugated, glazing, pipe, shiplap, tub } from '../kit.js';
import { Frame, Maker, lin } from '../parts.js';
import { LAYER } from '../textures.js';
import { plant } from '../garden.js';
import { boulderWall } from '../drywall.js';
import own from './own.gen.js';
import { granite, oldBoards } from '../recipes.js';

const of = (layer, hex) => ({ layer: LAYER[layer], color: lin(hex) }), gloss = (hex, like = 'white') => ({ ...PAINTS[like], color: lin(hex) });
const F = new Frame(2907.311, -5512.86, 0.7191, 0.6949), S = new Frame(2932.9, -5523.3, -16.5, 17.7), G = new Frame(2926.4, -5521.8, 2.2, -4);
const BLUE = gloss(0x3f86bd), WHITE = gloss(0xf0efe9), LEAD = of('render', 0xa3a6a6), BLACK = gloss(0x222325, 'black'), LIME = of('render', 0xe6e6e0), CAST = of('concrete', 0x6d6358), SILL = of('concrete', 0x85796c), SLATE = { layer: LAYER.slate, color: lin(0x4d4b57) }, OLDSLATE = { layer: LAYER.slate, color: lin(0x5f6064) }, RIDGE = of('concrete', 0x4f4c50);
const STONE = { tones: [0x74675c, 0x695d53, 0x82746a, 0x5f554c, 0x7a6b5b, 0x8a7d70].map(lin), look: of('squared', 0x786b60), mortar: of('concrete', 0x4f463d), high: [0.2, 0.29], long: [0.26, 0.7], joint: 0.013, rag: 0.022, vary: 0.24, swell: 0.02, split: 0.2 };
const RUBBLE = { tones: [0x8f8374, 0x7f7466, 0xa09482, 0x746a5d, 0x978a72].map(lin), look: of('rubble', 0xa89a86) };
const L = 9.31, MID = -3.82, REAR = -8.1, R = 40.45, EAVE = 37.34, BACK = 37.16, FLOOR = 31.9, FOOT = 31.2;
const front = (o) => R + ((EAVE - R) * (o - MID)) / (0.12 - MID), back = (o) => R + ((BACK - R) * (MID - o)) / (MID - REAR);
const sash = (u0, u1, y0, y1, more) => ({ u0, u1, y0, y1, style: { split: [], grid: [2, 2] }, make: 'sash', paint: BLUE, frame: 0.12, deep: 0.1, sill: false, ajar: false, ...more });
// An end wall across a house at u, looking along `way`, its top a line of [o, y]. holes: in o too.
function side(m, f, u, way, line, make, holes = [], foot = FOOT) {
  const g = f.across(u, 0, way), s = -way, top = line.map(([o, y]) => [s * o, y]).sort((p, q) => p[0] - q[0]);
  make(g, { u0: top[0][0], u1: top.at(-1)[0], y0: foot, top, holes: holes.map((h) => ({ ...h, u0: Math.min(s * h.u0, s * h.u1), u1: Math.max(s * h.u0, s * h.u1) })) });
}
const plain = (m, look) => (g, w) => m.wall(g, { ...w, look }), stone = (m, seed) => (g, w) => granite(m, g, w, 'coursed', { ...RUBBLE, seed });
const box = (m, f, ...q) => (m.level > 2 ? block(m, f, ...q, { c: 0.008, back: true }) : m.box(f, ...q, { under: true, back: true }));

function house(m) {
  const f = F, fine = m.level > 1, near = m.level > 2, T = front(0) - 0.03, ups = [[1.68, 2.72], [4.2, 5.1], [6.7, 7.72]].map(([a, b]) => sash(a, b, 35.25, 36.95)), lows = [[1.6, 2.65], [6.65, 7.72]].map(([a, b]) => sash(a, b, 32.75, 34.45));
  granite(m, f, { u0: 0, u1: L, y0: FOOT, top: [[0, T], [L, T]], holes: [...ups, ...lows, { u0: 4.1, u1: 5.05, y0: FLOOR + 0.08, y1: 34.42, style: 'door', leaf: 'glazed', paint: BLUE, frame: BLUE, deep: 0.22, sill: false }] }, 'squared', { ...STONE, seed: 5 });
  const line = [[0, T], [MID, R - 0.03], [REAR, back(REAR) - 0.03]];
  side(m, f, L, 1, line, plain(m, LIME), [sash(-1.45, -0.9, 35.5, 36.75, { style: { split: [], grid: [1, 2] }, frame: 0.07 }), sash(-7.25, -6.7, 35.5, 36.75, { style: { split: [], grid: [1, 2] }, frame: 0.07 })]);
  side(m, f, 0, -1, line, plain(m, LIME));
  const W = f.back(0, 0); granite(m, W, { u0: -L, u1: 0, o: -REAR, y0: FOOT, top: [[-L, back(REAR) - 0.03], [0, back(REAR) - 0.03]], holes: [sash(-2.95, -2.0, 35.3, 36.5), sash(-7.2, -6.5, 35.3, 36.5), sash(-2.3, -1.3, 32.9, 34.1)] }, 'coursed', { ...RUBBLE, seed: 9 });
  m.roof(f, { u0: -0.03, u1: L + 0.03, mid: MID, ridge: R, front: [0, front(0)], back: [REAR, back(REAR)], cover: SLATE, eaves: 0.13, tiles: RIDGE, spout: BLACK });
  // the two dormers, each under a flat lid of lead with a white edge
  for (const [a, b] of [[1.45, 2.67], [6.45, 7.68]]) { m.dormer(f, -0.65, { u0: a + 0.1, u1: b - 0.1, y0: 38.1, y1: 39.42, into: 2.0, wide: 0.1, foot: 0.3, look: BLUE, cheeks: SLATE, style: { split: [], grid: [2, 2] }, make: 'sash', paint: BLUE, frame: 0.1, deep: 0.05, sill: false, ajar: false }); if (fine) { box(m, f, a - 0.12, b + 0.12, -2.6, -0.5, 39.56, 39.71, LEAD); box(m, f, a - 0.13, b + 0.13, -0.52, -0.49, 39.63, 39.7, WHITE); box(m, f, a - 0.05, b + 0.05, -0.68, -0.52, 38.0, 38.06, LEAD); } }
  for (const u of [0.31, 9.0]) m.chimney(f, { u, o: -3.85, y0: R - 1.2, y1: 40.95, l: 1.1, w: 0.6, look: CAST, pots: 1, pot: 'roll', cope: CAST, clay: gloss(0xc9b08a) });
  if (!fine) return;
  m.skylight(f, { u0: 3.4, u1: 4.4, mid: MID, ridge: R + 0.03, o: REAR, y: back(REAR) + 0.03, from: 0.28, to: 0.5 });
  for (const h of [...ups, ...lows]) { box(m, f, h.u0 - 0.1, h.u1 + 0.1, -0.08, 0.06, h.y0 - 0.15, h.y0, SILL); box(m, f, h.u0 - 0.24, h.u1 + 0.24, -0.02, 0.012, h.y1, h.y1 + (h.y1 > 35 ? 0.24 : 0.32), of('concrete', 0x8d7f72)); }
  box(m, f, 3.95, 5.2, -0.02, 0.4, FLOOR - 0.12, FLOOR + 0.06, SILL); if (near) pipe(m, f, 6.2, 0, FLOOR, front(0) - 0.12, BLACK, 0.12); else m.pipe(f, 6.2, 0, FLOOR, EAVE, BLACK);
}

// Against the north-west gable a low lean-to; against the south-east one the long glass roof on blue posts.
function leans(m) {
  const f = F, fine = m.level > 1, near = m.level > 2;
  { const y = (u) => 36.0 + 0.5 * u, top = [[-2.2, y(-2.2) - 0.04], [0, y(0) - 0.04]], W = f.back(0, 0); m.wall(f, { u0: -2.2, u1: 0, o: -2.2, y0: FOOT, top, look: LIME, holes: [sash(-1.6, -0.8, 33, 34.2)] }); m.wall(W, { u0: 0, u1: 2.2, o: 7.2, y0: FOOT, top: [[0, y(0) - 0.04], [2.2, y(-2.2) - 0.04]], look: LIME }); side(m, f, -2.2, -1, [[-7.2, y(-2.2) - 0.04], [-2.2, y(-2.2) - 0.04]], plain(m, LIME), [sash(-5.4, -4.4, 33, 34.1)]);
    const g = f.across(0, 0, -1); m.roof(g, { u0: -7.3, u1: -2.1, mid: 0, ridge: 36.0, front: [2.2, y(-2.2)], cover: SLATE, eaves: 0.12, tiles: null, spout: BLACK }); }
  const a = L + 0.04, b = 15.4, o0 = -1.2, o1 = -4.6, y0 = 34.2, y1 = 35.45, foot = 31.4, sill = 32.55, glass = { layer: LAYER.glasshouse, color: lin(0xd3dcdc) }, y = (o) => y0 + ((y1 - y0) * (o0 - o)) / (o0 - o1);
  m.wall(f, { u0: a, u1: 13, o: o0 - 0.05, y0: foot, top: [[a, sill], [13, sill]], look: LIME }); side(m, f, b, 1, [[o0 - 0.05, y(o0) - 0.05], [o1, y1 - 0.05]], plain(m, LIME), [], foot);
  m.flat(f, [[a, o0 + 0.12, y0 - 0.04], [b, o0 + 0.12, y0 - 0.04], [b, o1, y1], [a, o1, y1]], [0, 1, 2.7], glass); m.flat(f, [[a, o1, foot], [b, o1, foot], [b, o1, y1], [a, o1, y1]], [0, 1, 0], LIME); m.flat(f, [[a, o1, foot], [b, o1, foot], [b, o1, y1], [a, o1, y1]], [0, -1, 0], RUBBLE.look);
  if (!fine) { m.flat(f, [[a, o0 - 0.05, sill], [b, o0 - 0.05, sill], [b, o0 - 0.05, y0], [a, o0 - 0.05, y0]], [0, 1, 0], glass); return; }
  // bars down the glass, the plate and its posts, a door of blue at the far end
  const n = 11; for (let i = 0; i <= n; i++) { const u = a + ((b - a) * i) / n; m.mesh.bar(f.at(u, o0 + 0.12, y0 - 0.02), f.at(u, o1, y1 + 0.02), 0.026, WHITE, 4); } box(m, f, a, b, o0 - 0.1, o0 + 0.03, y0 - 0.16, y0 - 0.05, BLUE); box(m, f, a, b, o1, o1 + 0.12, y1 - 0.02, y1 + 0.08, LEAD);
  glazing(m, f, o0 - 0.02, { u0: a, u1: 13, y0: sill, top: [[a, y0 - 0.1], [13, y0 - 0.1]], at: [10.2, 11.1, 12.05], look: BLUE, w: 0.08, seed: 91 }); box(m, f, a, 13.05, o0 - 0.1, o0 + 0.08, sill - 0.05, sill + 0.03, BLUE);
  glazing(m, f, o0 - 0.02, { u0: 13.95, u1: b - 0.1, y0: 32.7, top: [[13.95, y0 - 0.1], [b - 0.1, y0 - 0.1]], at: [14.6], look: BLUE, w: 0.08, seed: 92 }); oldBoards(m, f, { u0: 13.95, u1: b, o: o0 - 0.05, y0: foot, y1: 32.7, wood: [0x3f86bd, 0x3a7eb4, 0x468dc2], loose: 0.2, nails: false, seed: 3 });
  glazing(m, f, o0 - 0.06, { u0: 13.08, u1: 13.92, y0: 32.6, top: [[13.08, 33.95], [13.92, 33.95]], look: BLUE, w: 0.1, seed: 90 }); box(m, f, 13.08, 13.92, o0 - 0.1, o0 - 0.05, foot, 32.6, BLUE); for (const u of [13.02, 13.96, b - 0.05]) box(m, f, u - 0.05, u + 0.05, o0 - 0.12, o0 + 0.04, foot, y0 - 0.1, BLUE); box(m, f, 13.02, 13.96, o0 - 0.1, o0 + 0.02, 33.95, 34.08, BLUE);
}

// The row across the yard: slates and a boarded porch at the house end, grey sheets beyond.
function sheds(m) {
  const f = S, fine = m.level > 1, near = m.level > 2, foot = 31.3, A = 13.6, B = 20.6, rb = 35.15, eb = 33.62, rc = 34.45, ec = 33.57, W = f.back(0, 0), GREY = of('sheet', 0x9a9c98), slope = (rb - eb) / 2.4, fall = 0.62;
  const bLine = [[0, eb - 0.04], [-2.4, rb - 0.04], [-4.1, rb - slope * 1.7 - 0.04]], cLine = [[-1, ec - 0.05], [-2.7, rc - 0.05], [-4.1, rc - 0.52 * 1.4 - 0.05]];
  granite(m, f, { u0: A, u1: B, y0: foot, top: [[A, eb - 0.04], [B, eb - 0.04]], holes: [sash(18.2, 19.1, 32.5, 33.4, { style: { split: [0.5] }, make: 'casement', frame: 0.08 })] }, 'coursed', { ...RUBBLE, seed: 21 }); granite(m, W, { u0: -B, u1: 0, o: 4.1, y0: foot, top: [[-B, bLine[2][1]], [-A, bLine[2][1]], [-A + 0.001, cLine[2][1]], [0, cLine[2][1]]], holes: [] }, 'coursed', { ...RUBBLE, seed: 23 });
  side(m, f, A, -1, bLine, stone(m, 25), [], foot); side(m, f, B, 1, bLine, stone(m, 27), [], foot); side(m, f, 0, -1, cLine, stone(m, 29), [], foot);
  m.roof(f, { u0: A - 0.08, u1: B, mid: -2.4, ridge: rb, front: [0, eb], back: [-4.1, rb - slope * 1.7], cover: OLDSLATE, eaves: 0.2, tiles: RIDGE, spout: BLACK });
  // the porch in the corner where the row meets the wing, looking out over the yard: stone cheeks, blue boards in the point, a white door. In the house's frame, from behind
  { const w0 = F.back(0, 0), Q = 10.7, face = Q + 1, p0 = -11.45, p1 = -9.65, c = (p0 + p1) / 2, ap = 34.72, y = ap - fall * 0.9, e = ap - fall * 1.12, top = [[p0, y - 0.04], [c, ap - 0.05], [p1, y - 0.04]];
    granite(m, w0, { u0: p0, u1: p1, o: face, y0: foot, top, holes: [{ u0: c - 0.45, u1: c + 0.45, y0: 31.8, y1: 33.72, style: 'door', leaf: 'glazed', paint: WHITE, frame: WHITE, deep: 0.08, sill: false }] }, 'coursed', { ...RUBBLE, seed: 31 }); for (const [u, w] of [[p0, -1], [p1, 1]]) side(m, w0, u, w, [[Q, y - 0.04], [face, y - 0.04]], stone(m, 33 + w), [], foot);
    m.roof(w0.across(c, 0, -1), { u0: Q - 1.35, u1: face + 0.16, mid: 0, ridge: ap, front: [0.92, ap - fall * 0.92], back: [-0.92, ap - fall * 0.92], cover: OLDSLATE, eaves: 0.2, gutter: false, tiles: RIDGE });
    if (near) for (const [y0, y1, w] of [[y - 0.38, y - 0.12, 0.88], [y - 0.12, y + 0.12, 0.6], [y + 0.12, y + 0.34, 0.24]]) oldBoards(m, w0, { u0: c - w, u1: c + w, o: face + 0.03, y0, y1, wood: [0x34699a, 0x3a72a4, 0x2f6190], loose: 0, nails: false, seed: 8 });
    if (fine) { m.flat(w0, [[p0 + 0.02, face + 0.02, y - 0.38], [p1 - 0.02, face + 0.02, y - 0.38], [p1 - 0.02, face + 0.02, y], [c, face + 0.02, ap - 0.05], [p0 + 0.02, face + 0.02, y]], [0, 1, 0], BLUE); for (const s of [-1, 1]) for (const [o, w] of [[face + 0.17, 1], [face + 0.14, -1]]) m.flat(w0, [[c, o, ap + 0.05], [c + s * 1.12, o, e + 0.05], [c + s * 1.12, o, e - 0.13], [c, o, ap - 0.13]], [0, w, 0], gloss(0x2f6496)); box(m, w0, c - 0.6, c + 0.6, face, face + 0.35, 31.6, 31.78, SILL); } }
  // the sheeted part: front of old boards painted light blue next to the porch, stone beyond
  corrugated(m, f, { u0: -0.1, u1: A - 0.08, o0: -2.7, y0: rc, o1: -0.82, y1: ec - 0.09 }, GREY, { seed: 3 }); corrugated(m, f, { u0: -0.1, u1: A - 0.08, o0: -2.7, y0: rc, o1: -4.3, y1: rc - 0.52 * 1.6 }, GREY, { seed: 5 }); if (fine) box(m, f, -0.1, A - 0.08, -2.85, -2.55, rc + 0.0, rc + 0.05, GREY);
  granite(m, f, { u0: 0, u1: 10.6, o: -1, y0: foot, top: [[0, ec - 0.05], [10.6, ec - 0.05]], holes: [sash(3.2, 4.2, 32.5, 33.3, { style: { split: [0.5] }, make: 'casement', frame: 0.08, paint: WHITE }), { u0: 7, u1: 7.95, y0: 31.75, y1: 33.42, style: 'door', leaf: 'boards', paint: BLUE, deep: 0.08, sill: false }] }, 'coursed', { ...RUBBLE, seed: 35 });
  const PALE = [0x6fa9cf, 0x68a1c7, 0x78b1d5]; if (near) oldBoards(m, f, { u0: 10.6, u1: A, o: -1, y0: foot, y1: ec - 0.05, wood: PALE, loose: 0.4, seed: 12 }); else m.wall(f, { u0: 10.6, u1: A, o: -1, y0: foot, top: [[10.6, ec - 0.05], [A, ec - 0.05]], look: of('boards', PALE[0]) }); if (fine) box(m, f, A - 0.12, A, -1.02, -0.9, foot, ec - 0.05, BLUE);
}

// The low wing behind the house and the arm that runs north from it, a slatted fence at its corner.
function wing(m) {
  const f = F, fine = m.level > 1, W = f.back(0, 0), foot = 31.3, r = 34.32, e = 33.6, a = 3, b = 11.4, o0 = REAR - 0.02, o1 = -10.7, mid = -9.4, n = -16;
  granite(m, W, { u0: -b, u1: -5.6, o: -o1, y0: foot, top: [[-b, e], [-5.6, e]], holes: [sash(-9.4, -8.4, 32.5, 33.4, { style: { split: [0.5] }, make: 'casement', frame: 0.08 }), { u0: -7.6, u1: -6.7, y0: 31.8, y1: 33.5, style: 'door', leaf: 'boards', paint: BLUE, deep: 0.08, sill: false }] }, 'coursed', { ...RUBBLE, seed: 41 });
  if (b > L) granite(m, f, { u0: L, u1: b, o: o0, y0: foot, top: [[L, e], [b, e]] }, 'coursed', { ...RUBBLE, seed: 43 });
  side(m, f, b, 1, [[o0, e], [mid, r - 0.04], [o1, e]], stone(m, 45), [], foot); side(m, f, a, -1, [[o0, e], [n, e]], stone(m, 47), [sash(-12.6, -11.8, 32.5, 33.4, { style: { split: [0.5] }, make: 'casement', frame: 0.08 })], foot); side(m, f, 5.6, 1, [[o1, e], [n, e]], stone(m, 49), [], foot);
  granite(m, W, { u0: -5.6, u1: -a, o: -n, y0: foot, top: [[-5.6, e], [-a, e]] }, 'coursed', { ...RUBBLE, seed: 51 });
  const both = { cover: OLDSLATE, eaves: 0.14, spout: BLACK, tiles: LEAD }; m.roof(f, { u0: 4.3, u1: b + 0.05, mid, ridge: r, front: [o0, e + 0.03], back: [o1, e + 0.03], ...both, gutter: false });
  const g = f.across(4.3, 0, -1); m.roof(g, { u0: n - 0.14, u1: mid + 1.3, mid: 0, ridge: r + 0.02, front: [1.3, e + 0.03], back: [-1.3, e + 0.03], hip: { left: 1.3 }, ...both, gutter: false });
  // the fence of silver slats beside the passage, its blue post
  if (fine) { const N = f.back(0, 0); oldBoards(m, N, { u0: -7.5, u1: -5.7, o: 14.9, y0: 31.75, y1: 33.75, wide: 0.07, gap: 0.02, loose: 0.3, nails: false, seed: 61 }); for (const h of [32.1, 33.3]) box(m, N, -7.5, -5.7, 14.82, 14.88, h, h + 0.08, of('boards', 0x9b9384)); box(m, N, -7.62, -7.52, 14.82, 14.94, 31.5, 33.95, BLUE); }
}

// Ochre slabs of about 0.6 m, wet and dry shades of one stone. ring: four corners [u, o], y its face.
const SLABS = [0x86693d, 0x8c7043, 0x7f6339, 0x8f754a, 0x836740].map((h) => of('concrete', h)), BED = of('concrete', 0x5f5138);
function paving(m, f, u0, u1, o0, o1, y, seed) {
  if (m.level < 1) return; box(m, f, u0, u1, o0, o1, y - 0.4, y - 0.012, m.level > 2 ? BED : SLABS[0]); if (m.level < 3) return;
  const a = Math.round((u1 - u0) / 0.6), b = Math.round((o1 - o0) / 0.6), w = (u1 - u0) / a, d = (o1 - o0) / b; for (let i = 0; i < a; i++) for (let j = 0; j < b; j++) { const h = y + 0.005 * chance(seed + i * 3.1 + j * 5.7), u = u0 + i * w + 0.006, o = o0 + j * d + 0.006; m.flat(f, [[u, o, h], [u + w - 0.012, o, h], [u + w - 0.012, o + d - 0.012, h], [u, o + d - 0.012, h]], [0, 0, 1], SLABS[Math.floor(chance(seed + i * 7.3 + j * 2.9) * 5)]); }
}

// The glasshouse (P1447): a low stone wall, three lights each side of a grey door, weatherboards in the point, a lead ridge. Close to the glass is not drawn, being clear: the bars and what grows inside show.
const FRAME = gloss(0xb2afa5), DOOR = gloss(0xbdbcb4), YG = 31.85, W4 = 4.56, D = 8.3, EG = 33.1, RG = 34.75, LOW = 32.65;
function glasshouse(m) {
  const f = G, near = m.level > 2, mid = W4 / 2, foot = 31.4, k = (RG - EG) / mid, top = (u) => RG - k * Math.abs(u - mid), glass = { layer: LAYER.glasshouse, color: lin(0xccd6d4) }, d0 = 1.72, d1 = 2.84, W = f.back(0, 0), door = [d0 + 0.08, d1 - 0.08];
  const low = (g, w, seed) => granite(m, g, { y0: foot, ...w }, 'coursed', { ...RUBBLE, seed });
  low(f, { u0: 0, u1: d0, top: [[0, LOW], [d0, LOW]] }, 71); low(f, { u0: d1, u1: W4, top: [[d1, LOW], [W4, LOW]] }, 73); side(m, f, 0, -1, [[0, EG - 0.12], [-D, EG - 0.12]], stone(m, 75), [], foot); side(m, f, W4, 1, [[0, EG - 0.12], [-D, EG - 0.12]], stone(m, 77), [], foot);
  m.wall(W, { u0: -W4, u1: 0, o: D, y0: foot, top: [[-W4, EG - 0.05], [-mid, RG - 0.05], [0, EG - 0.05]], look: LIME });
  if (m.level < 1.5) { m.flat(f, [[0, 0, LOW], [W4, 0, LOW], [W4, 0, EG], [mid, 0, RG], [0, 0, EG]], [0, 1, 0], glass); for (const [u, w] of [[-0.1, -1], [W4 + 0.1, 1]]) m.flat(f, [[u, 0.05, top(u)], [u, -D, top(u)], [mid, -D, RG], [mid, 0.05, RG]], [w * k, 0, 1], glass); return; }
  // inner faces of the low walls and the whitewashed far wall, seen through the glass
  m.flat(f, [[0.25, -D + 0.05, foot], [W4 - 0.25, -D + 0.05, foot], [W4 - 0.25, -D + 0.05, EG], [mid, -D + 0.05, RG - 0.1], [0.25, -D + 0.05, EG]], [0, 1, 0], LIME); for (const [u, w] of [[0.25, 1], [W4 - 0.25, -1]]) { m.flat(f, [[u, -0.2, foot], [u, -D, foot], [u, -D, EG - 0.12], [u, -0.2, EG - 0.12]], [w, 0, 0], LIME); box(m, f, Math.min(u, u - w * 0.27), Math.max(u, u - w * 0.27), -D, 0, EG - 0.12, EG - 0.05, FRAME); } m.flat(f, [[0.25, 0, YG], [W4 - 0.25, 0, YG], [W4 - 0.25, -D, YG], [0.25, -D, YG]], [0, 0, 1], of('concrete', 0x8b8272));
  for (const [a, b] of [[0, d0], [d1, W4]]) { box(m, f, a - 0.02, b, -0.2, 0.05, LOW - 0.05, LOW, FRAME); m.flat(f, [[a, -0.22, foot], [b, -0.22, foot], [b, -0.22, LOW], [a, -0.22, LOW]], [0, -1, 0], LIME); }
  const bar = (p, q, w, t) => { const [u0, o0, y0] = p, [u1, , y1] = q, l = Math.hypot(u1 - u0, y1 - y0), du = (u1 - u0) / l, dy = (y1 - y0) / l, P = (h, k2, z) => [u0 + (u1 - u0) * h - dy * k2 * w, o0 + z, y0 + (y1 - y0) * h + du * k2 * w]; for (const e of [-0.5, 0.5]) m.flat(f, [P(0, e, 0), P(1, e, 0), P(1, e, t), P(0, e, t)], [-dy * Math.sign(e), 0, du * Math.sign(e)], FRAME); for (const z of [0, t]) m.flat(f, [P(0, -0.5, z), P(1, -0.5, z), P(1, 0.5, z), P(0, 0.5, z)], [0, z ? 1 : -1, 0], FRAME); };
  for (const u of [0.04, 0.6, 1.16, W4 - 1.16, W4 - 0.6, W4 - 0.04]) box(m, f, u - 0.035, u + 0.035, -0.05, 0.03, LOW, top(u) - 0.05, FRAME); for (const u of [d0 + 0.04, d1 - 0.04]) box(m, f, u - 0.045, u + 0.045, -0.06, 0.045, foot + 0.4, top(u) - 0.05, FRAME);
  for (const u of [-0.16, W4 + 0.16]) bar([u, 0.02, top(u) - 0.04], [mid, 0.02, RG - 0.04], 0.2, 0.05); const count = 13; for (let i = 1; i <= count; i++) { const o = -(D * i) / count; for (const u of [-0.12, W4 + 0.12]) bar([u, o - 0.016, top(u)], [mid, o - 0.016, RG], 0.05, 0.032); }
  for (const s of [-1, 1]) for (const t of [0.35, 0.7]) box(m, f, mid + s * mid * t - 0.02, mid + s * mid * t + 0.02, -D, 0, top(mid + s * mid * t) - 0.06, top(mid + s * mid * t) - 0.01, FRAME); box(m, f, mid - 0.03, mid + 0.03, -D, 0.02, RG - 0.16, RG - 0.02, FRAME); for (const s of [-1, 1]) m.flat(f, [[mid, 0.1, RG + 0.05], [mid, -D - 0.05, RG + 0.05], [mid + s * 0.16, -D - 0.05, RG - 0.09], [mid + s * 0.16, 0.1, RG - 0.09]], [s, 0, 1], of('render', 0x4d5054));
  // over the door a panel of weatherboards; the door itself, glass above and boards below
  const head = 33.92, hold = { u0: d0 + 0.08, u1: d1 - 0.08, o: -0.01, y0: head, top: [[d0 + 0.08, top(d0) - 0.1], [mid, RG - 0.14], [d1 - 0.08, top(d1) - 0.1]], look: FRAME }; m.wall(f, hold); if (near) shiplap(m, f, { o: 0, y0: head, y1: RG - 0.18, span: (y) => { const w = Math.min((d1 - d0) / 2 - 0.08, Math.max(0.02, (RG - 0.12 - y) / k)); return [mid - w, mid + w]; } }, FRAME, { high: 0.125, seed: 5 }); box(m, f, d0, d1, -0.05, 0.05, head - 0.1, head, FRAME);
  box(m, f, ...door, -0.045, 0, YG + 0.04, 32.95, DOOR); for (const [a, b] of [[door[0], door[0] + 0.12], [door[1] - 0.12, door[1]]]) box(m, f, a, b, -0.045, 0, 32.95, head - 0.1, DOOR); box(m, f, ...door, -0.045, 0, head - 0.24, head - 0.1, DOOR); box(m, f, mid - 0.012, mid + 0.012, -0.03, -0.005, 32.95, head - 0.2, DOOR); for (const y of [32.05, 32.86]) box(m, f, door[0], door[1], 0, 0.014, y, y + 0.09, DOOR); m.mesh.bar(f.at(door[1] - 0.06, 0.02, 32.8), f.at(door[1] - 0.06, 0.07, 32.8), 0.022, BLACK, 6);
  // inside: staging of slats, red geraniums and green things on it
  const rows = []; for (const [a, b] of [[0.35, 1.1], [W4 - 1.1, W4 - 0.35]]) { box(m, f, a, b, -D + 0.5, -0.4, 32.52, 32.57, of('boards', 0x9b9384)); for (let i = 0; i < 11; i++) { const o = -0.75 - i * 0.66, u = (a + b) / 2 + 0.15 * (i % 2 ? 1 : -1); if (near) tub(m, f, u, o, 32.57, 0.2, of('concrete', 0xa5603f)); rows.push([i % 3 ? 'leafy' : 'geranium', u, o, 32.72, i % 3 ? 0.5 + 0.2 * chance(i) : 0.45]); } } set(m, f, rows);
}
const set = (m, f, rows) => plant(m.mesh, rows.map(([kind, u, o, y, size, turn = 0]) => { const [x, , z] = f.at(u, o, 0); return [kind, x, z, y, size, turn + Math.atan2(f.n[1], f.n[0]), 0]; }), m.level, true);

// A silver tree (Leucadendron argenteum, P1447): a grey ringed trunk that forks low, and at every twig's end an upright brush of narrow silver leaves.
function silverTree(m, f, u, o, y, high) {
  const near = m.level > 2, bark = of('rubble', 0x7a6d60), looks = [0x64785f, 0x788b76, 0x526650, 0x90a08c, 0x43563f].map((h) => of('render', h)); let n = 0; const r = () => chance(++n * 1.73 + 4);
  const brush = (p, d, size) => { const k = near ? 30 : 5; for (let i = 0; i < k; i++) { const t = i / k, a = i * 2.39996 + n, tilt = 0.2 + 1.6 * t, c = Math.cos(a) * Math.sin(tilt), s = Math.sin(a) * Math.sin(tilt), up = Math.cos(tilt), e = [c + d[0] * 0.5, up + 0.15, s + d[2] * 0.5], l = Math.hypot(...e), long = size * (0.75 + 0.4 * r()), w = near ? 0.021 : 0.13, q = [-Math.sin(a) * w, 0, Math.cos(a) * w], b = [p[0], p[1] - 0.22 * t * size, p[2]], at = (h, v) => b.map((x, j) => x + (e[j] / l) * long * h + q[j] * v); m.mesh.blade([at(0, 0), at(0.55, 1), at(1, 0), at(0.55, -1)], [c * 0.4, 1, s * 0.4], looks[(i + n) % 5], [0.6, 1, 1.15, 1]); } };
  const grow = (p, d, long, thick, depth) => { const bits = 3; for (let i = 0; i < bits; i++) { const q = p.map((v, j) => v + (d[j] * long) / bits); if (depth < 3 || near) m.mesh.bar(p, q, thick * (1 - 0.12 * i), bark, near ? (depth < 2 ? 9 : 5) : 4); p = q; d = [d[0] + (r() - 0.5) * 0.3, d[1] + 0.08, d[2] + (r() - 0.5) * 0.3]; const l = Math.hypot(...d); d = d.map((v) => v / l); if (depth > 2 && near) brush(p, d, 0.3); } if (depth === (near ? 4 : 3)) { brush(p, d, near ? 0.34 : 0.6); return; } const kids = depth ? 3 : 3, turn = r() * 6.28; for (let i = 0; i < kids; i++) { const a = turn + (i / kids) * 6.28, e = [d[0] * 0.7 + Math.cos(a) * 0.62, d[1] * 0.8 + 0.12, d[2] * 0.7 + Math.sin(a) * 0.62], l = Math.hypot(...e); grow(p, e.map((v) => v / l), long * (0.68 + 0.14 * r()), thick * 0.62, depth + 1); } };
  if (m.level < 2) { m.mesh.bar(f.at(u, o, y - 0.2), f.at(u, o, y + high * 0.5), 0.15, bark, 5); lump(m, f.at(u, o, y + high * 0.42), high * 0.38, high * 0.55, 0x7f8f7c); return; } grow(f.at(u, o, y - 0.15), [0.02, 1, 0.03], high * 0.25, 0.17, 0);
}
// The terrace before the glasshouse and the paved way past the sheds; pots, seats and the picnic table on the lawn behind.
function terrace(m) {
  const g = G, f = F, y = YG, clay = [0xa85c3c, 0xb56a48, 0x9b5538].map((h) => of('concrete', h)), rows = [];
  paving(m, g, -1.1, 5.3, 0.75, 4.0, y, 3); paving(m, f, 5.75, 11.4, -16.6, -10.9, 31.78, 5); if (m.level > 1) boulderWall(m, g, [[5.5, 0.3, 31.3, 33.1], [5.6, 4.2, 31.3, 32.9]], { looks: RUBBLE.tones.map((color) => ({ layer: LAYER.concrete, color })), side: -1, wide: 0.45, size: 0.28, seed: 81 }); if (m.level > 0) m.box(g, 5.52, 5.78, 0.3, 4.2, 31.2, 32.85, RUBBLE.look, { back: true });
  silverTree(m, g, 4.75, 1.0, 31.8, 5.6); if (m.level < 2) return;
  for (const [u, o, s, kind, big] of [[-0.75, 1.65, 0.3, 'geranium', 0.42], [-0.2, 1.75, 0.29, 'geranium', 0.4], [0.35, 1.6, 0.28, 'geranium', 0.42], [0.95, 1.75, 0.3, 'geranium', 0.38], [1.3, 1.45, 0.26, 'leafy', 0.42], [1.7, 1.75, 0.3, 'geranium', 0.46], [1.55, 1.2, 0.27, 'geranium', 0.36], [2.75, 1.05, 0.25, 'geranium', 0.36], [3.1, 1.2, 0.24, 'leafy', 0.36], [3.35, 1.3, 0.27, 'geranium', 0.4], [3.75, 1.45, 0.27, 'geranium', 0.4], [4.05, 1.65, 0.27, 'geranium', 0.4], [4.4, 1.85, 0.29, 'geranium', 0.42], [4.15, 0.95, 0.5, 'leafy', 0.62]]) { tub(m, g, u, o, y, s, clay[Math.floor(chance(u * 7) * 3)]); rows.push([kind, u, o, y + s * 0.72, big]); }
  // the clipped little tree by the door
  tub(m, g, 1.62, 0.72, y, 0.36, clay[1]); m.mesh.bar(g.at(1.62, 0.72, y + 0.2), g.at(1.66, 0.72, y + 1.05), 0.022, of('rubble', 0x7a6a58), 6); set(m, g, rows); lemon(m, g.at(1.66, 0.72, y + 1.0));
}
// Its head: thin twigs, and small bright leaves with air between them.
function lemon(m, p) {
  const near = m.level > 2, looks = [0x6f9a3a, 0x5a8430, 0x83ad48, 0x4b7029].map((h) => of('render', h)), wood = of('rubble', 0x7a6a58), r = (k) => chance(k * 1.93 + 2); for (let i = 0, n = near ? 26 : 9; i < n; i++) { const a = i * 2.39996, e = 0.25 + 0.75 * r(i), q = [p[0] + Math.cos(a) * 0.5 * e, p[1] + 0.85 * (0.15 + 0.85 * r(i + 30)) * (1.1 - 0.4 * e), p[2] + Math.sin(a) * 0.5 * e]; m.mesh.bar(p, q, 0.007, wood, 3);
    for (let j = 0, k = near ? 62 : 8; j < k; j++) { const t = 0.3 + 0.75 * r(i * 40 + j), c = q.map((v, d) => p[d] + (v - p[d]) * t + (r(i * 7 + j * 3 + d * 11) - 0.5) * 0.26), b = r(i + j * 5) * 6.28, l = near ? 0.042 : 0.1, w = near ? 0.018 : 0.06, x = Math.cos(b), z = Math.sin(b), h = r(j + i * 9) - 0.6; m.mesh.blade([[c[0] - x * l, c[1] - h * l, c[2] - z * l], [c[0] - z * w, c[1], c[2] + x * w], [c[0] + x * l, c[1] + h * l, c[2] + z * l], [c[0] + z * w, c[1], c[2] - x * w]], [0.3 * x, 1, 0.3 * z], looks[(i + j) % 4]); } }
}
// The big cabbage palm before the front: one trunk that forks at the upper floor, its two heads grown into one dome.
function palm(m) {
  const f = F, bark = of('rubble', 0x75685a), k = m.level > 2 ? 10 : 6, foot = f.at(2.65, 3.5, 31.5), fork = f.at(2.72, 3.5, 36.35); m.mesh.bar(foot, fork, 0.15, bark, k);
  for (const [u, o, y] of [[1.9, 3.45, 37.6], [3.35, 3.6, 37.75]]) { const elbow = f.at(2.72 + (u - 2.72) * 0.6, 3.5, 36.75); m.mesh.bar(fork, elbow, 0.11, bark, k); m.mesh.bar(elbow, f.at(u, o, y), 0.09, bark, k); }
  set(m, f, m.level > 1 ? [[1.4, 3.5, 37.55, 1.65], [1.9, 2.9, 37.95, 1.8], [1.95, 4.1, 37.85, 1.8], [2.6, 3.5, 38.15, 1.9], [3.2, 2.9, 38.0, 1.8], [3.3, 4.1, 37.85, 1.8], [3.85, 3.5, 37.55, 1.65]].filter((_, i) => m.level > 2 || i % 2 === 0).flatMap(([u, o, y, s], i) => [['darkcrown', u, o, y, s, i], ['saltcrown', u, o, y - 0.3, s, i + 2], ...(i % 2 ? [] : [['shadecrown', u, o, y - 0.45, s, i + 3]])]) : [['darkcrown', 1.9, 3.5, 37.7, 2.4], ['darkcrown', 3.4, 3.5, 37.8, 2.5, 1]]);
  // the younger one at the corner of the lawn: one head, and the skirt of dead leaves it has not dropped
  m.mesh.bar(f.at(12.9, 2.9, 31.4), f.at(12.95, 2.9, 37.0), 0.11, bark, k); set(m, f, m.level > 1 ? [['darkcrown', 12.95, 2.9, 37.25, 2.3], ['crown', 12.95, 2.95, 37.0, 1.9, 2], ['saltcrown', 13.2, 2.95, 36.1, 1.9, 1], ['shadecrown', 13.05, 2.9, 35.6, 1.5, 3], ['saltcrown', 13.0, 2.9, 35.2, 1.3, 4]] : [['darkcrown', 12.95, 2.9, 37.1, 2.6]]);
}
// Osteospermums (P1446): bright narrow leaves, and on long stalks daisies half shut, white inside and rose behind.
export function osteospermums(m, u, o, y, size, seed, f = F, pink = 0.55) {
  const small = pink < 0.3 ? 0.55 : 1, near = m.level > 2, wide = near ? 1 : 1.8, leaf = [0x5a8a34, 0x4a7a2e, 0x6d9c40, 0x3f6a2a].map((h) => of('render', h)), inner = [0xf3eef2, 0xe7cfe2, 0xf0e6ee, 0xd3a5cc].map((h) => of('render', h)), behind = [0xb67aa8, 0xc592b6, 0x9c5f92, 0xb58a86].map((h) => of('render', h)), stem = of('render', 0x55702f), R = size * 0.6, r = (k) => chance(seed + k * 1.31), up = (h) => y + h;
  for (let i = 0, n = Math.round(((near ? 230 : 90) * size * size) / small ** 1.6); i < n; i++) { const a = i * 2.39996, q = R * Math.sqrt((i + 0.5) / n), t = a + (r(i) - 0.5) * 3, l = (0.13 + 0.13 * r(i + 7)) * small, h = 0.05 + 0.24 * r(i + 3) * (1 - 0.5 * (q / R)), p = [u + Math.cos(a) * q, o + Math.sin(a) * q], c = Math.cos(t), s = Math.sin(t), w = 0.016 + 0.01 * r(i + 5), lift = 0.35 + 0.6 * r(i + 9), at = (k, v, d) => f.at(p[0] + c * l * k * (1 - lift * 0.5) - s * w * v, p[1] + s * l * k * (1 - lift * 0.5) + c * w * v, up(h + l * k * lift - d)); m.mesh.blade([at(0, 0, 0), at(0.6, wide, 0), at(1, 0, 0.02), at(0.6, -wide, 0)], [0.2 * c, 1, 0.2 * s], leaf[i % 4], [0.55, 1, 1.15, 1]); }
  for (let i = 0, n = Math.round(24 * size * size); i < n; i++) {
    const a = i * 2.39996 + 1, q = R * Math.sqrt(r(i + 40)) * 1.05, h = 0.32 + 0.2 * r(i + 50), lean = [(r(i + 60) - 0.5) * 0.14, (r(i + 70) - 0.5) * 0.14], b = [u + Math.cos(a) * q, o + Math.sin(a) * q], top = [b[0] + lean[0], b[1] + lean[1]], open = (0.3 + 0.95 * r(i + 80)) * (pink < 0.3 ? 0.5 : 1) + (pink < 0.3 ? 0.75 : 0), long = 0.036 + 0.012 * r(i + 90), k = near ? 12 : 6, broad = near ? 0.0068 : 0.013, white = r(i + 95) > pink ? (i % 2) * 2 : 1 + (i % 2) * 2; m.mesh.bar(f.at(b[0], b[1], y), f.at(top[0], top[1], up(h)), 0.0028, stem, 3);
    for (let j = 0; j < k; j++) { const t = (j / k) * 6.2832, c = Math.cos(t), s = Math.sin(t), out = Math.sin(open), high = Math.cos(open), at = (e, v) => f.at(top[0] + c * long * e * out - s * broad * v, top[1] + s * long * e * out + c * broad * v, up(h) + long * e * high); const quad = [at(0.08, 0.3), at(0.7, 1), at(1.05, 0), at(0.7, -1)]; m.mesh.blade(quad, [-c * high, out, -s * high], inner[white], [0.7, 1, 1, 1]); m.mesh.blade(quad.map((p) => [p[0], p[1] - 0.0015, p[2]]).reverse(), [c, 0.2, s], behind[(i + j) % 4], [0.7, 1, 1, 1]); }
    m.mesh.bar(f.at(top[0], top[1], up(h) - 0.004), f.at(top[0], top[1], up(h) + 0.007), 0.007, of('render', 0x4d3550), 6);
  }
}
// Tree aeoniums in flower (P1446): red-stalked rosettes of thick leaves, each head a tall cone of small yellow stars.
function yellowAeonium(m, u, o, y, size, seed) {
  const near = m.level > 2, gold = [0xd0ba20, 0xbda71b, 0xdccb38, 0xa8951c, 0x969028].map((h) => of('render', h)), thick = [0x5e7d38, 0x6f8c3f, 0x8a6a34, 0x4d6a30].map((h) => of('render', h)), stalk = of('render', 0x6b4630), r = (k) => chance(seed + k * 1.71), [x, , z] = F.at(u, o, 0), lobes = [[0, 0, 0.36, 0.29], [0.24, 0.05, 0.2, 0.22], [-0.17, 0.2, 0.17, 0.23], [-0.1, -0.23, 0.22, 0.21], [0.04, 0.02, 0.6, 0.2], [0.15, -0.14, 0.42, 0.17], [-0.15, -0.02, 0.45, 0.17]];
  m.mesh.bar([x, y - 0.7, z], [x, y + 0.1, z], 0.013, stalk, 5);
  for (const [a, b, c, q] of lobes) { const X = x + a * size, Y = y + c * size, Z = z + b * size, R = q * size; m.mesh.lathe({ x: X, z: Z, sides: 9, rings: [[0.01, Y - R * 0.8], [R * 0.72, Y - R * 0.45], [R * 0.86, Y], [R * 0.6, Y + R * 0.6], [0.01, Y + R * 0.92]], ...of('render', 0x8a7a1a) }); const n = Math.round((near ? 420 : 110) * (R / 0.12) ** 1.2); for (let i = 0; i < n; i++) { const h = 1 - (2 * (i + 0.5)) / n, t = i * 2.39996 + seed, e = Math.sqrt(1 - h * h), g = R * (0.82 + 0.3 * r(i)), d = [Math.cos(t) * e, h, Math.sin(t) * e], p = [X + d[0] * g, Y + d[1] * g, Z + d[2] * g], w = (0.005 + 0.0035 * r(i + 3)) * (near ? 1 : 1.9), v = r(i + 9) * 6.28, c1 = [Math.cos(v) * w, Math.sin(v) * w * 0.7, Math.sin(v + 1) * w], c2 = [-Math.sin(v) * w, Math.cos(v) * w, Math.cos(v + 1) * w]; m.mesh.blade([p.map((k, j) => k - c1[j]), p.map((k, j) => k - c2[j]), p.map((k, j) => k + c1[j]), p.map((k, j) => k + c2[j])], [d[0], d[1] + 0.4, d[2]], gold[Math.floor(r(i + 21) * 5)]); } }
  for (let k = 0; k < 4; k++) { const a = k * 1.7 + seed, X = x + Math.cos(a) * size * 0.42, Z = z + Math.sin(a) * size * 0.42, Y = y - 0.12 - 0.1 * r(k); m.mesh.bar([x, y - 0.5, z], [X, Y, Z], 0.011, stalk, 5); for (let i = 0; i < 26; i++) { const t = i * 2.39996, q = i / 26, l = 0.05 + 0.07 * q, c = Math.cos(t), s = Math.sin(t), rise = 0.9 - 0.95 * q, w = 0.018, at = (e, v) => [X + c * l * e - s * w * v, Y + l * e * rise, Z + s * l * e + c * w * v]; m.mesh.blade([at(0.1, 0.4), at(0.7, 1), at(1, 0), at(0.7, -1), at(0.1, -0.4)], [c * -rise, 1, s * -rise], thick[i % 4], [0.7, 1, 1.1, 1, 0.7]); } }
}
// A tall feathery tree, a tamarisk by its look: boughs that all reach upwards, thin green sprays along the twigs. leaf: how much of it is in leaf.
function feathery(m, u, o, y, high, leaf, seed) {
  if (m.level < 2) { if (m.level < 1) return; const b = of('rubble', 0x5b4e40), g = of('render', 0x4c5a34); m.mesh.bar(F.at(u, o, y), F.at(u, o, y + high * 0.9), 0.07, b, 4); for (let i = 0; i < 26; i++) { const a = i * 2.4, k = i / 26, h = y + high * (0.3 + 0.6 * k), q = high * 0.3 * (1 - 0.7 * k), c = Math.cos(a), e = Math.sin(a), w = 0.12 + 0.3 * leaf; m.mesh.blade([F.at(u, o, h), F.at(u + c * q * 0.6 - e * w, o + e * q * 0.6 + c * w, h + q * 0.7), F.at(u + c * q, o + e * q, h + q * 1.3), F.at(u + c * q * 0.6 + e * w, o + e * q * 0.6 - c * w, h + q * 0.7)], [c, 0.6, e], g); } return; }
  const near = m.level > 2, bark = of('rubble', 0x5b4e40), greens = [0x4c5a34, 0x5c6b3c, 0x3f4c2c, 0x6e7a48].map((h) => of('render', h)); let n = seed; const r = () => chance(++n * 1.37), P = F.at(u, o, y - 0.2), lean = (r() - 0.5) * 0.1;
  const spray = (p, d, size) => { for (let i = 0, k = Math.round((near ? 9 : 5) * leaf); i < k; i++) { const e = d.map((v, j) => v * 0.8 + (r() - 0.5) * 1.1 + (j === 1 ? 0.25 : 0)), l = Math.hypot(...e), g = size * (0.6 + 0.7 * r()), w = near ? 0.009 : 0.022, s = [-e[2] / l, 0, e[0] / l], at = (t, v) => p.map((x, j) => x + (e[j] / l) * g * t + s[j] * w * v); m.mesh.blade([at(0, 0), at(0.5, 1), at(1, 0), at(0.5, -1)], [e[0] * 0.3, 1, e[2] * 0.3], greens[Math.floor(r() * 4)], [0.7, 1, 1.1, 1]); } };
  const twig = (p, d, long, thick, depth) => { const bits = depth ? 4 : 6; for (let i = 0; i < bits; i++) { const q = p.map((v, j) => v + (d[j] * long) / bits); m.mesh.bar(p, q, thick * (1 - (0.75 * i) / bits), bark, near ? (depth ? 4 : 8) : 3); const kids = depth === 0 ? (i ? 4 : 0) : depth === 1 ? (near ? 3 : 2) : 0; for (let k = 0; k < kids; k++) { const a = r() * 6.28, e = [d[0] * 0.6 + Math.cos(a) * 0.55, 0.55 + d[1] * 0.35, d[2] * 0.6 + Math.sin(a) * 0.55], l = Math.hypot(...e); twig(q, e.map((v) => v / l), depth ? 0.55 + 0.35 * r() : long * (0.42 - 0.045 * i), thick * (depth ? 0.45 : 0.36), depth + 1); } if (depth) spray(q, d, 0.3); p = q; d = [d[0] + (r() - 0.5) * 0.16, d[1] + 0.05, d[2] + (r() - 0.5) * 0.16]; const l = Math.hypot(...d); d = d.map((v) => v / l); } };
  twig(P, [lean, 1, lean], high * 0.92, high * 0.017, 0);
}
function bank(m) {
  feathery(m, -8.75, 23.5, 30.8, 7.3, 1, 3); feathery(m, -7.4, 22.4, 30.8, 5.6, 0.35, 11); if (m.level < 2) return;
  for (const [u, o, t] of [[-7.55, 24.8, 34.05], [-6.95, 24.3, 34.0], [-6.5, 23.9, 33.7]]) box(m, F, u - 0.07, u + 0.07, o - 0.07, o + 0.07, 30.6, t, of('boards', 0x6a5a4a));
  // what grows by the photographer: fewer and larger leaves at the middle level, for it is near enough to be missed
  for (const [u, o, y, s] of [[-8.95, 32.7, 32.35, 0.42], [-8.78, 32.2, 32.3, 0.42], [-9.05, 32.25, 32.6, 0.4], [-8.75, 31.4, 32.3, 0.44], [-8.55, 31.0, 32.0, 0.42], [-8.95, 32.9, 31.95, 0.4], [-8.5, 32.3, 31.85, 0.36], [-8.2, 31.2, 32.3, 0.44], [-7.95, 30.7, 32.35, 0.5], [-8.1, 30.2, 32.25, 0.46], [-7.8, 30.3, 31.95, 0.38], [-8.45, 31.8, 31.75, 0.34]]) yellowAeonium(m, u, o, y, s, u * 3 + o);
  for (const [u, o, y, s] of [[-8.55, 33.35, 31.42, 0.8], [-8.15, 33.1, 31.38, 0.85], [-7.8, 33.35, 31.3, 0.8], [-8.35, 32.55, 31.45, 0.8], [-7.75, 32.6, 31.3, 0.9], [-7.95, 31.8, 31.5, 0.9], [-7.5, 31.6, 31.35, 0.9], [-7.75, 30.8, 31.55, 0.9], [-7.3, 30.6, 31.35, 0.9], [-7.4, 29.7, 31.45, 0.9], [-6.95, 29.3, 31.3, 0.9], [-6.9, 28.2, 31.35, 0.9]]) osteospermums(m, u, o, y, s, u * 5 + o);
}
// A shrub or a crown as seen from afar, the same at the plain and the light level: a shut dome of one colour.
const lump = (m, [x, y, z], r, h, hex) => m.mesh.lathe({ x, z, sides: 5, rings: [[r * 0.8, y - 0.1], [r, y + h * 0.4], [r * 0.6, y + h * 0.85], [0.01, y + h]], ...of('render', hex) });
function garden(m) {
  const rows = own.gardens.polreath; if (m.level > 1) plant(m.mesh, rows, m.level); else for (const [kind, x, z, y, size, , up = 0] of rows) if (size > 2.15 && ['bush', 'leafy', 'laurel', 'olearia'].includes(kind)) lump(m, [x, y + up, z], size * 0.58, size * 0.74, kind === 'leafy' ? 0x4f6e34 : 0x3c5029);
  palm(m);
}
const make = (...parts) => (mesh, level, b, M = Maker) => { const m = new M(mesh, level); for (const p of parts) p(m); };
export const POLREATH = { 233563872: make(house, leans, sheds, wing, garden, bank), 233563879: make(glasshouse, terrace) };
