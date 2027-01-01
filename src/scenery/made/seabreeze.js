// Seabreeze, Old Grimsby, Tresco, and its garage: honey rubble to the sea with an oak porch, a glazed link, and a cedar room with a balcony under an oak gable; behind, ochre render with two gabled wings, a pergola and a walled garden.
// Read from P1298, P1299, P1355, P1356 and P1267, solved together with the laser survey (photo-tools/house).
// u runs along the front from the joint of stone and glass's left as seen from the sea, o out from it. Metres over mean sea.
// Judged: how deep the balcony is (1.8 m, where two photographs agree best), the far side of the garage, the right-hand gable behind its tree. Clear glass before the balcony can't be drawn, only its edges.
import { Frame } from '../parts.js';
import { chance, glazing, timber } from '../kit.js';
import { POINTING } from '../recipes.js';
import { clippedHedge, plant } from '../garden.js';
import { boulderWall } from '../drywall.js';
import { lettering } from './lettering.js';
import { BLACK, EDGE, boards, hexes, of, on, pier, post, side } from './seagarden.js';
import { LEAD, SILL, doors, flags, gabled, gloss, leaf, pane, sash, stack, teakChair, teakSet, wing } from './oldgrimsby.js';
import own from './own.gen.js';

const AT = [-672.463, -5633.683, -0.6452, -0.764], GAR = [-693.71, -5615.691, 0.6816, 0.7317], UL = -6.6, US = 2.07, LB = 13.99, O = -2.8, BACK = -5.51, FOOT = 3.4, FLOOR = 4.15;
const TEAL = gloss(0x67a5ae), OCHRE = of('render', 0xcfb190), LINE = of('render', 0xa98a60), STACK = of('render', 0xdcd0b8), BUFF = of('concrete', 0xc9b596), CAP = of('slate', 0x70777a), SLATE = of('slate', 0x82939a), DARK = of('slate', 0x565f68), CREST = of('slate', 0x4c535b), METAL = of('render', 0x5b6168), EARTH = of('concrete', 0x5d5340);
const NEWSLATE = { slate: [0x82939a, 0x8a9ba2, 0x7b8c93, 0x91a1a7], wide: 0.3, gauge: 0.2, vary: 0.08, grown: () => 0.01 }, STONE = { tones: hexes([0xab9a88, 0x917f70, 0xbfb2a2, 0x7c6e64, 0xa8886f, 0xcdc2b3, 0x8d837a, 0xb09478]), look: of('rubble', 0xa39078), mortar: of('concrete', 0xbfa988), high: [0.17, 0.33], long: [0.18, 0.58], split: 0.45, rag: 0.036, joint: 0.006, rough: 0.008, vary: 0.34 }, LINTEL = of('concrete', 0xab987c);
const CEDAR = [0x9c755a, 0x8d684f, 0xaa8368, 0x7f5c46], GREYED = [0x9a8272, 0x8c7566, 0xa68f7f, 0x7f6a5c], CLAD = of('boards', 0x94705a), OAK = 0xc3a079, FENCE = of('boards', 0x9a8068);
const teal = (a, b, c, d, more) => sash(a, b, c, d, TEAL, more), light = (a, b, c, d, more) => pane(a, b, c, d, TEAL, more), lamp = (m, f, u, y, o = 0) => { const [x, , z] = f.at(u, o + 0.05, 0); m.mesh.lathe({ x, z, sides: m.level > 2 ? 12 : 6, rings: [[0.02, y - 0.13], [0.08, y - 0.11], [0.09, y], [0.08, y + 0.11], [0.02, y + 0.13]], ...of('render', 0x8c8880) }); };
// Upright cedar boards on a wall between two of its u's.
const clad = (m, g, p, tones = CEDAR) => boards(m, g, { look: CLAD, wide: 0.13, tones, holes: [], ...p });

function body(m) {
  const f = new Frame(...AT), fine = m.level > 1, W = f.back(0, 0), ochre = { look: OCHRE, drip: LINE };
  gabled(m, f, { u0: US, u1: LB, ridge: [O, 11.15], front: { o: 0, eave: [0.15, 9.07] }, back: { o: BACK, eave: [BACK - 0.15, 9.07] }, foot: FOOT, cover: SLATE, slates: NEWSLATE, crest: CREST, fascia: TEAL, over: [0.06, 0.12], seed: 121, walls: {
    front: { stone: STONE, block: LINTEL, holes: [[3.9, 4.85], [6.7, 7.8], [9.5, 10.6], [11.75, 12.75]].map(([a, b]) => teal(a, b, 7.25, 8.7)).concat([[3.82, 4.85], [6.65, 7.75], [9.45, 10.6]].map(([a, b]) => teal(a, b, 4.6, 6.15)), [leaf(11.8, 12.72, FLOOR, 6.2, TEAL)]), blocks: [[3.5, 5.2, 6.17, 6.48], [6.3, 8.1, 6.17, 6.48], [9.1, 10.95, 6.17, 6.5], [11.5, 13.0, 6.22, 6.45]] },
    back: { ...ochre, lines: [6.8], holes: [[1.15, 2.15], [3.4, 4.4], [6.2, 7.2], [9.0, 10.0]].map(([a, b]) => teal(LB - b, LB - a, 7.3, 8.72)).concat([leaf(LB - 2.1, LB - 1.15, FLOOR, 6.25, TEAL), teal(LB - 4.4, LB - 3.35, 4.6, 6.15), pane(LB - 10.1, LB - 6.15, FLOOR, 6.2, gloss(0x3c3f42, 'black'), { style: { split: [0.25, 0.5, 0.75] }, frame: 0.05 })]) },
    left: { stone: STONE, foot: 8.2 }, right: { stone: STONE } } });
  // the link and the cedar end beyond it, under one lower roof
  const glass = [light(-0.22, 0.38, 6.55, 8.35), light(0.42, 0.85, 6.55, 8.35), light(1.05, 1.5, 6.55, 8.35), light(1.55, 2.0, 6.55, 8.35), light(-0.2, 0.84, 4.5, 6.3, { style: { split: [0.5] } }), doors(1.05, 2.03, FLOOR - 0.1, 6.3, TEAL, { style: { split: [0.5] } })];
  gabled(m, f, { u0: UL, u1: US, ridge: [O, 10.78], front: { o: 0, eave: [0.15, 8.76] }, back: { o: BACK, eave: [BACK - 0.15, 8.9] }, foot: FOOT, cover: SLATE, slates: NEWSLATE, crest: CREST, fascia: TEAL, over: [0.2, 0], barge: { look: of('boards', 0xa98e78), high: 0.2 }, seed: 127, walls: {
    back: { ...ochre, holes: [light(-0.25, 0.9, 7.3, 8.45, { style: { split: [0.5] } }), light(1.0, 2.0, 7.3, 8.45, { style: { split: [0.5] } }), light(-6.4, -5.65, 6.95, 8.6), light(-6.4, -5.65, 4.35, 6.1)] } } });
  const roof = (o) => (o > O ? 10.78 - ((o - O) * 2.02) / 2.95 : 10.78 + ((o - O) * 1.88) / 2.86) - 0.1;
  clad(m, f, { u0: UL, u1: US, y0: FOOT, top: [[UL, roof(0)], [US, roof(0)]], holes: [light(-6.25, -5.68, 6.95, 8.5), light(-6.25, -5.68, 4.6, 6.2), ...glass], seed: 3 }); if (fine) for (const u of [-0.32, 0.86, 2.0]) m.box(f, u, u + 0.16, 0.015, 0.1, FLOOR - 0.1, 8.6, TEAL, { under: true });
  { const { g, s } = side(f, UL, -1), P = (o) => s * o, ln = [[BACK, roof(BACK)], [O, roof(O)], [0, roof(0)]].map(([o, y]) => [P(o), y]).sort((p, q) => p[0] - q[0]), hole = (a, b, c, d) => light(Math.min(P(a), P(b)), Math.max(P(a), P(b)), c, d, { style: { split: [0.55] } });
    clad(m, g, { u0: ln[0][0], u1: ln[2][0], y0: FOOT, top: ln, holes: [hole(BACK + 2.35, BACK + 3.3, 8.7, 9.85), hole(BACK + 2.5, BACK + 3.4, 4.9, 6.1)], seed: 9 }, [0x8b7464, 0x7d6757, 0x998272, 0x70594b]); if (fine) for (const [a, b, y] of [[BACK, BACK + 4.7, 8.42], [BACK, 0, 6.5]]) m.box(g, Math.min(P(a), P(b)), Math.max(P(a), P(b)), 0.01, 0.05, y, y + 0.2, timber(g, 0x6d5a4c, 'u'), { under: true }); }
  stack(m, f, { u0: LB - 0.95, u1: LB - 0.1, o0: O - 0.4, o1: O + 0.4, y0: 10.2, y1: 12.05 }, { look: STACK }, { look: CAP, high: 0.07, over: 0.1 }, [[LB - 0.52, O, 'ringed']], BUFF, 131);
  // the two wings behind, each lower than the last
  wing(m, f, { way: -1, mid: -2.96, half: 2.52, from: O - 1, to: -11.32, top: 10.82, eave: [2.64, 8.84], foot: FOOT, cover: DARK, slates: { ...NEWSLATE, slate: [0x565f68, 0x5f6870, 0x4e5760, 0x68717a] }, crest: CREST, fascia: TEAL, barge: { look: TEAL, high: 0.24 }, seed: 137, walls: { high: { ...ochre, lines: [7.05], holes: [light(-9.81, -9.21, 7.5, 8.6, { ledge: SILL })] }, low: ochre, end: { ...ochre, lines: [7.05], holes: [light(-1.9, -1.5, 7.75, 8.65, { ledge: SILL }), light(-4.5, -4.1, 7.75, 8.65, { ledge: SILL })] } } });
  wing(m, f, { way: -1, mid: -2.94, half: 2.6, from: -11.2, to: -16.08, top: 8.14, eave: [2.73, 6.17], foot: FOOT, cover: DARK, slates: { ...NEWSLATE, slate: [0x565f68, 0x5f6870, 0x4e5760, 0x68717a] }, crest: CREST, fascia: TEAL, barge: { look: TEAL, high: 0.24 }, seed: 139, walls: { high: { ...ochre, holes: [light(-14.6, -13.6, 4.9, 5.9)] }, low: ochre, end: { ...ochre, holes: [doors(-3.72, -2.22, FLOOR - 0.1, 6.33, TEAL, { style: { split: [0.5] } })] } } });
  stack(m, f, { u0: -3.75, u1: -2.2, o0: -7.35, o1: -6.6, y0: 10, y1: 11.75 }, { look: STACK }, { look: CAP, high: 0.07, over: 0.1 }, [[-3.35, -6.98, 'ringed'], [-2.6, -6.98, 'ringed']], BUFF, 141);
  if (!fine) return; for (const u of [-5.1, -0.9]) lamp(m, W, -u, 6.05, 16.08); m.pipe(f, 2.75, 0.02, FOOT + 0.7, 8.9, BLACK); m.pipe(W, -(LB - 2.75), -BACK + 0.02, FOOT + 0.7, 8.9, BLACK); m.pipe(f, -5.5, 0.02, FOOT + 0.7, 8.5, BLACK);
  { const { g, s } = side(f, -0.44, 1); m.pipe(g, s * -10.9, 0.02, 6.4, 8.7, BLACK); const w = f.across(-2.96, 0, 1); m.skylight(w, { u0: 8.3, u1: 8.85, mid: 0, ridge: 10.82, o: -2.64, y: 8.84, from: 0.42, to: 0.8 }); }
  for (const [u, y] of [[LB - 2.4, 5.85], [LB - 5.25, 5.85], [LB - 10.75, 5.85]]) lamp(m, W, -u, y, -BACK); for (const [u, y] of [[LB - 3.1, 6.55], [LB - 11.4, 6.5]]) m.box(W, -u - 0.1, -u + 0.1, -BACK, 0.12 - BACK, y - 0.13, y + 0.13, of('render', 0xe2e0da), { under: true });
  m.box(f, 2.14, 2.62, 0, 0.03, 5.14, 5.3, of('slate', 0x3a4046), { under: true }); if (m.level > 2) lettering(m, f, 'seabreeze', { mid: 2.38, o: 0.033, y: 5.19, high: 0.058, wide: 0.38, look: of('render', 0xd8d6ce) }); lamp(m, f, 3.0, 6.0);
}

// The balcony: four oak posts, a floor on joists, rails with sheets of glass, and the open gable over it, before a cedar room with glazed doors; two broken-off piers of rubble stand at its sides.
function balcony(m) {
  const f = new Frame(...AT), fine = m.level > 1, near = m.level > 2, mid = -2.9, out = 2.83, room = 1.05, deck = 6.7, half = 2.45, top = 10.74, eave = 8.77, gy = (u) => top - ((top - eave) * Math.abs(u - mid)) / 2.64 - 0.14;
  wing(m, f, { way: 1, mid, half, from: O + 0.2, to: out, top, eave: [2.64, eave], foot: FOOT, cover: SLATE, slates: NEWSLATE, crest: CREST, over: 0.3, barge: { look: of('boards', 0xc9ae8d), high: 0.24 }, seed: 151, walls: { end: { look: CLAD, open: true } } });
  // the room behind
  clad(m, f, { u0: mid - half, u1: mid + half, o: room, y0: FOOT, top: [[mid - half, gy(mid - half)], [mid, gy(mid)], [mid + half, gy(mid + half)]], holes: [light(-4.25, -2.15, deck + 0.05, 8.6, { style: { split: [0.28, 0.72] } }), light(-4.2, -2.3, FLOOR - 0.1, 6.2, { style: { split: [0.36, 0.68] } })], seed: 15 });
  for (const [u, way] of [[mid - half, -1], [mid + half, 1]]) { const { g, s } = side(f, u, way); clad(m, g, { u0: Math.min(0, s * room), u1: Math.max(0, s * room), y0: FOOT, top: [[Math.min(0, s * room), 8.7], [Math.max(0, s * room), 8.7]], seed: 19 + way }); }
  if (m.level < 1) return; const P = [mid - 2.38, mid - 1.5, mid + 1.5, mid + 2.38], W = 0.2; for (const [i, u] of P.entries()) post(m, f, u - W / 2, u + W / 2, out - W, out, i % 3 ? FLOOR - 0.3 : 6.3, i % 3 ? 8.95 : gy(u), OAK);
  post(m, f, P[0] - 0.1, P[3] + 0.1, out - W, out - 0.02, deck - 0.28, deck - 0.05, OAK, 'u'); post(m, f, P[0] - 0.1, P[3] + 0.1, out - W, out - 0.01, 8.82, 9.05, OAK, 'u'); post(m, f, mid - 0.07, mid + 0.07, out - W, out - 0.02, 9.05, gy(mid), OAK);
  m.box(f, mid - half, mid + half, room, out - 0.05, deck - 0.05, deck, CLAD, { under: true }); if (!fine) return;
  for (const k of [-1, 1]) m.mesh.bar(f.at(mid + k * 2.5, out - 0.1, gy(mid + 2.5) - 0.02), f.at(mid, out - 0.1, gy(mid) - 0.02), 0.1, timber(f, OAK, 'u', k), 4); for (let i = 0; i < 11; i++) { const u = P[0] + 0.1 + (i * (P[3] - P[0] - 0.2)) / 10; post(m, f, u - 0.035, u + 0.035, room, out + 0.06, deck - 0.2, deck - 0.05, 0x8d5f41, 'o'); }
  const rail = (a, b) => { post(m, f, a, b, out - 0.16, out - 0.04, deck + 1.02, deck + 1.07, OAK, 'u'); if (near) { for (const y of [deck + 0.06, deck + 0.95]) m.box(f, a + 0.05, b - 0.05, out - 0.11, out - 0.1, y, y + 0.012, EDGE, { back: true, under: true }); for (const u of [a + 0.05, b - 0.06]) m.box(f, u, u + 0.012, out - 0.11, out - 0.1, deck + 0.06, deck + 0.96, EDGE, { back: true }); } };
  rail(P[0] + 0.1, P[1] - 0.1); rail(P[1] + 0.1, mid - 0.75); rail(mid - 0.65, mid + 0.65); rail(mid + 0.75, P[2] - 0.1); rail(P[2] + 0.1, P[3] - 0.1); for (const u of [mid - 0.7, mid + 0.7]) post(m, f, u - 0.05, u + 0.05, out - 0.15, out - 0.05, deck - 0.25, deck + 1.02, OAK);
  for (const u of [P[0], P[3]]) { post(m, f, u - 0.03, u + 0.03, room, out - 0.1, deck + 1.02, deck + 1.07, OAK, 'o'); } for (const [u, t] of [[-3.5, 0.3], [-1.6, -0.3]]) teakChair(m, f, u, 1.9, deck, t, 0x9b8a78);
  for (const [u, s] of [[P[0] - 0.05, -1], [P[3] + 0.05, 1]]) { pier(m, f, u - 0.4, u + 0.36, 2.15, 2.95, FOOT, 6.28, 161 + s); pier(m, f, u - 0.58, u + 0.4, 2.1, 3.03, FOOT, 5.75, 165 + s); pier(m, f, u - 0.72, u + 0.44, 2.05, 3.12, FOOT, 5.15, 169 + s); }
}

// The oak porch over the front door.
function porch(m) {
  const f = new Frame(...AT), mid = 12.35, half = 1.25, out = 1.5, top = 7.12, eave = 6.35, fine = m.level > 1, y = (u) => top - ((top - eave) * Math.abs(u - mid)) / 1.45 - 0.1;
  wing(m, f, { way: 1, mid, half, from: -0.1, to: out, top, eave: [1.45, eave], foot: FOOT, cover: SLATE, slates: NEWSLATE, crest: CREST, over: 0.15, barge: { look: of('boards', 0xb08b68), high: 0.15 }, seed: 171, walls: { end: { look: CLAD, open: true } } });
  for (const u of [mid - half, mid + half - 0.14]) { post(m, f, u, u + 0.14, out - 0.14, out, FLOOR - 0.1, y(u) - 0.02, OAK); if (fine) { const k = u < mid ? 1 : -1; m.mesh.bar(f.at(u + 0.07, out - 0.07, 5.75), f.at(u + 0.07 + k * 0.5, out - 0.07, 6.3), 0.045, timber(f, OAK, 'u', u), 4); } } post(m, f, mid - half, mid + half, out - 0.13, out - 0.01, 6.22, 6.36, OAK, 'u'); if (!fine) return;
  for (const k of [-1, 1]) m.mesh.bar(f.at(mid + k * 1.2, out - 0.07, y(mid + 1.2)), f.at(mid, out - 0.07, y(mid)), 0.06, timber(f, OAK, 'u', k), 4); pier(m, f, mid + half + 0.02, mid + half + 0.4, 0, 1.45, FOOT, 5.15, 175); m.box(f, mid - 1.1, mid + 1.1, 0, 1.6, FLOOR - 0.4, FLOOR - 0.02, of('concrete', 0xb0aa9e), { back: true });
}

// Behind: the glazed corner under a roof of rolled lead, and the pergola of peeled posts beside it.
function yard(m) {
  const f = new Frame(...AT), W = f.back(0, 0), fine = m.level > 1, near = m.level > 2, D = -BACK, Y = FLOOR - 0.03, a = -2.45, b = 0.44, glassAt = 8.55, lead = (o) => 7.25 - ((o - D) * 0.33) / 4.1;
  m.flat(W, [[a - 0.1, D, lead(D)], [b, D, lead(D)], [b, 9.65, lead(9.65)], [a - 0.1, 9.65, lead(9.65)]], [0, 0.08, 1], METAL); m.flat(W, [[a - 0.1, D, lead(D) - 0.1], [b, D, lead(D) - 0.1], [b, 9.65, lead(9.65) - 0.1], [a - 0.1, 9.65, lead(9.65) - 0.1]], [0, 0, -1], of('boards', 0x6f6258)); m.box(W, a - 0.1, b, 9.6, 9.66, 6.72, 6.94, of('boards', 0x8d8378), { under: true });
  if (fine) for (let u = a + 0.1; u < b; u += 0.56) m.mesh.bar(W.at(u, D, lead(D) + 0.015), W.at(u, 9.65, lead(9.65) + 0.015), 0.018, METAL, 4);
  const front = [light(a + 0.1, a + 1.2, Y, 6.5, { style: 'door', leaf: 'glazed', plain: true }), light(a + 1.3, -0.05, Y + 0.02, 6.5, { style: { split: [0.5] } })]; m.wall(W, { u0: a, u1: b, o: glassAt, y0: FOOT, top: [[a, 6.75], [b, 6.75]], look: TEAL, holes: front });
  { const { g, s } = side(W, a, -1), p = Math.min(s * D, s * glassAt), q = Math.max(s * D, s * glassAt); m.wall(g, { u0: p, u1: q, y0: FOOT, top: [[p, 6.9], [q, 6.9]], look: TEAL, holes: [light(p + 0.12, p + 1.45, Y + 0.02, 6.5), light(p + 1.6, q - 0.12, Y + 0.02, 6.5)] }); }
  if (m.level < 2) return; const POSTS = [7.9, 6.4, 5.05, 3.7, 2.29, 0.83], R = 9.45, GREY = [0x9c9082, 0x8b7f72, 0xaaa092];
  for (const [i, u] of POSTS.entries()) { const [x, , z] = W.at(-u, R, 0); m.mesh.lathe({ x, z, sides: near ? 10 : 6, rings: [[0.13, Y - 0.3], [0.12, Y + 1], [0.105, 6.0], [0.1, 6.97], [0.01, 6.98]], ...of('boards', GREY[i % 3]) }); m.mesh.lathe({ x, z, sides: 8, rings: [[0.17, Y - 0.2], [0.17, Y + 0.12], [0.02, Y + 0.13]], ...of('concrete', 0x8f8980) }); if (u > 2.4) for (const k of [-0.14, 0.14]) post(m, W, -u + k - 0.03, -u + k + 0.03, D, R + 0.25, 6.62, 6.82, 0x94745a, 'o'); }
  post(m, W, -8.5, 0.4, R - 0.06, R + 0.06, 6.6, 6.76, 0x9a8d80, 'u'); for (let i = 0, o = D + 0.15; o < R + 0.25; i++, o += 0.2) post(m, W, -8.55, a - 0.12, o - 0.06, o + 0.06, 6.83, 6.865, GREY[i % 3], 'u');
  // the flagged yard with what stands in it
  const STONES = [0xa39f99, 0x95918b, 0xb0aca6, 0x8c8882].map((h) => of('concrete', h)); flags(m, W, -13.5, a, D + 0.02, 11.2, Y, STONES, { size: 0.75, seed: 41 }); flags(m, W, a, b - 0.1, glassAt + 0.05, 10.4, Y, STONES, { size: 0.75, seed: 43 }); for (let i = 0; i < 4; i++) for (const u of [-3.35, -2.55, -1.75]) flags(m, W, u, u + 0.7, 10.5 + i * 0.78, 11.18 + i * 0.78, Y - 0.05, STONES, { size: 0.7, seed: 45 + i + u });
  teakSet(m, W, -7.2, -3.9, 7.1, 8.05, Y, { side: 4, hex: 0x8c8378 });
  const CLAY = of('concrete', 0xb3714f); for (const u of [8.35, 6.7, 5.3, 3.9, 2.5]) { const g = new Frame(W.at(-u, 9.95, 0)[0], W.at(-u, 9.95, 0)[2], ...W.t); for (const [r0, r1, p, q] of [[0.2, 0.28, 0, 0.72], [0.31, 0.31, 0.72, 0.84]]) { const c = (r, y) => [[-r, -r, y], [r, -r, y], [r, r, y], [-r, r, y]], A = c(r0, Y + p), B = c(r1, Y + q); for (let i = 0; i < 4; i++) m.flat(g, [A[i], A[(i + 1) % 4], B[(i + 1) % 4], B[i]], [[0, -1, 0], [1, 0, 0], [0, 1, 0], [-1, 0, 0]][i], CLAY); m.flat(g, B, [0, 0, 1], q > 0.8 ? EARTH : CLAY); } }
  egg(m, W, -9.35, 8.1, Y); { const [x, , z] = W.at(-11.6, 6.3, 0); m.mesh.lathe({ x, z, sides: 10, rings: [[0.18, Y], [0.24, Y + 0.42], [0.25, Y + 0.45], [0.02, Y + 0.42]], ...CLAY }); }
}
// A chair of woven cane like an egg, hung from a bent pole.
function egg(m, f, u, o, y) {
  const CANE = of('boards', 0x3b3431), at = (a, b, c) => f.at(u + a, o + b, y + c), n = m.level > 2 ? 16 : 7, rings = [[0.1, 0.42], [0.32, 0.55], [0.44, 0.8], [0.47, 1.05], [0.43, 1.35], [0.3, 1.65], [0.1, 1.85]]; const P = (i, [r, h]) => { const t = (i / n) * 6.2832; return at(Math.cos(t) * r, Math.sin(t) * r * 0.85, h); };
  for (let i = 0; i < n; i++) for (let j = 1; j < rings.length; j++) { const open = Math.sin(((i + 0.5) / n) * 6.2832) > 0.25 && rings[j][1] > 0.85; if (!open) m.mesh.bar(P(i, rings[j - 1]), P(i, rings[j]), 0.009, CANE, 3); if (!open || j === rings.length - 1) m.mesh.bar(P(i, rings[j]), P(i + 1, rings[j]), 0.009, CANE, 3); }
  m.box(f, u - 0.3, u + 0.3, o - 0.25, o + 0.25, y + 0.55, y + 0.68, of('render', 0x77706a), { back: true, under: true }); const pole = [[0, -0.55, 0.03], [0, -0.68, 1.0], [0, -0.55, 1.75], [0, -0.25, 2.1], [0, 0, 2.1], [0, 0, 1.85]]; for (let i = 1; i < pole.length; i++) m.mesh.bar(at(...pole[i - 1]), at(...pole[i]), 0.025, BLACK, 6); const [x, , z] = at(0, 0, 0); m.mesh.lathe({ x, z, sides: 12, rings: [[0.5, y], [0.5, y + 0.04], [0.02, y + 0.05]], ...BLACK });
}

// The garage, boarded in cedar gone grey, its back to the road.
export function GARAGE(m) {
  const f = new Frame(...GAR), L = 7.1, B = -5.95, low = 5.5, tones = GREYED; gabled(m, f, { u0: 0, u1: L, ridge: [-3.0, 7.25], front: { o: 0, eave: [0.15, 5.6] }, back: { o: B, eave: [B - 0.15, 5.6] }, foot: 3, cover: SLATE, slates: NEWSLATE, crest: CREST, over: [0.25, 0.25], barge: { look: of('boards', 0x8f7867), high: 0.16 }, seed: 181, walls: {} });
  clad(m, f, { u0: 0, u1: L, y0: 3.6, top: [[0, low], [L, low]], holes: [light(2.95, 3.6, 4.9, 5.42)], seed: 31 }, tones); clad(m, f.back(0, 0), { u0: -L, u1: 0, o: -B, y0: 3.6, top: [[-L, low], [0, low]], holes: [light(-2.2, -1.25, 4.0, 5.3)], seed: 37 }, tones);
  for (const [u, way] of [[0, -1], [L, 1]]) { const { g, s } = side(f, u, way), t = [[B, low], [-3.0, 7.12], [0, low]].map(([o, y]) => [s * o, y]).sort((p, q) => p[0] - q[0]), c = -s * 3, holes = way > 0 ? [{ u0: c - 1.3, u1: c + 1.3, y0: 3.72, y1: 5.75, style: 'door', leaf: 'garage', paint: of('boards', 0x8b7160), sill: false, deep: 0.06, step: false }] : []; clad(m, g, { u0: t[0][0], u1: t[2][0], y0: 3.6, top: t, holes, seed: 41 + way }, tones); }
  m.box(f, -0.04, L + 0.04, B - 0.04, 0.05, 3.1, 3.78, of('concrete', 0xb3aca0), { back: true }); if (m.level > 1) m.pipe(f, 6.45, 0.03, 3.5, 5.45, BLACK);
}

// The gardens. Before: a wall of boulders along the road with two oak gates, a long table. Behind: the lawn, white daisies within a curving wall, cedar fences round the drive, rows of oak stubs.
const LOOKS = [0xb0a08c, 0x9f8f7c, 0xc1b29f, 0x91836f, 0xa89882].map((h) => of('concrete', h)), TONES = [0xa89a86, 0x988b79, 0xb9ac99, 0x8a7f6f].map((h) => of('concrete', h));
function fence(m, f, line, y0, y1, seed) {
  for (let i = 1; i < line.length; i++) { const A = f.at(...line[i - 1], 0), B = f.at(...line[i], 0), g = new Frame(A[0], A[2], B[0] - A[0], B[2] - A[2]), l = Math.hypot(B[0] - A[0], B[2] - A[2]); if (m.level < 3) { m.box(g, 0, l, -0.05, 0.05, y0, y1, FENCE, { back: true }); continue; } for (const s of [1, -1]) { const h = s > 0 ? g : new Frame(B[0], B[2], A[0] - B[0], A[2] - B[2]); boards(m, h, { u0: 0, u1: l, o: 0.03, y0, top: [[0, y1], [l, y1]], tones: GREYED, look: FENCE, wide: 0.14, seed: seed + i + s }); } m.box(g, 0, l, -0.07, 0.07, y1, y1 + 0.04, timber(g, 0xa9978a, 'u', i), { under: true, back: true }); }
}
function gate(m, f, a, b, o, y) { const n = 7, w = (b - a) / n; for (let i = 0; i < n; i++) { const k = (i + 0.5) / n - 0.5; post(m, f, a + i * w + 0.01, a + (i + 1) * w - 0.015, o - 0.02, o + 0.02, y, y + 1.18 - 0.5 * k * k, [0xb98f68, 0xa97f5a, 0xc39a73][i % 3]); } for (const h of [0.25, 0.9]) post(m, f, a, b, o - 0.06, o - 0.02, y + h, y + h + 0.09, 0xab815c, 'u'); }
function garden(m) {
  const f = new Frame(...AT), rows = own.gardens.seabreeze; plant(m.mesh, m.level > 1 ? rows : rows.filter((r) => r[4] > 1.7), m.level);
  const hedge = (line, y, how) => clippedHedge(m.mesh, on(f, line, y), { leaf: 0.85, coat: 1.9, tint: [0x6a7846, 0x7e8c55, 0x56633a, 0x919e68], under: 0x2b331f, ...how }, m.level); if (m.level > 0) { hedge([[-0.4, -29.9], [4, -30], [8, -28.9], [11.2, -26.4]], 4.2, { high: 0.85, wide: 1.1 }); hedge([[-10.4, 9.4], [-5.3, 8.5]], 4.0, { high: 1.15, wide: 1.0 }); }
  fence(m, f, [[-7.1, -23.9], [-10.0, -23.9], [-9.9, -15], [-8.7, 1.5]], 3.6, 5.85, 51); if (m.level >= 1) fence(m, f, [[-10.05, -26.9], [-13.2, -17.2], [-14.3, -13.5]], 3.4, 5.15, 57); if (m.level < 2) return;
  const wall = (line, how) => boulderWall(m, f, line, { looks: LOOKS, wide: 0.55, size: 0.5, ...how }); wall([[-9, 7.75, 3.8, 4.75], [-0.15, 7.75, 3.8, 4.8]], { side: 1, seed: 3 }); wall([[1.2, 7.75, 3.8, 4.85], [8.0, 7.75, 3.8, 4.85]], { side: 1, seed: 5 }); wall([[9.2, 7.75, 3.8, 4.9], [15.5, 7.3, 3.7, 4.9]], { side: 1, seed: 7 });
  for (const [a, b] of [[-9, -0.15], [1.2, 8.0], [9.2, 15.5]]) m.box(f, a, b, 7.05, 7.85, 3.5, 4.55, EARTH, { back: true }); gate(m, f, 0.02, 1.05, 7.7, 4.05); gate(m, f, 8.12, 9.1, 7.7, 4.08); const STEP = of('concrete', 0xb9b2a5); m.box(f, -0.1, 1.2, 7.4, 8.2, 3.6, 4.02, STEP, { back: true }); m.box(f, 8.0, 9.2, 7.4, 8.15, 3.6, 4.05, STEP, { back: true }); m.box(f, 8.0, 9.2, 8.15, 8.6, 3.6, 3.96, STEP, { back: true });
  teakSet(m, f, 4.3, 7.5, 2.6, 3.55, FLOOR, { side: 4, hex: 0xc39a76 }); for (const [u, t] of [[-5.6, -0.3], [-4.3, 0.35]]) lounge(m, f, u, 4.4, 4.3, t);
  // behind
  const back = (line, how) => wall(line, { side: 1, ...how }); back([[-0.6, -31.9, 3.4, 4.9], [3, -32.0, 3.4, 4.95], [7.5, -30.7, 3.4, 4.9], [11.2, -28.0, 3.4, 4.9], [13.6, -24.6, 3.3, 4.9], [13.4, -21.5, 3.4, 5.2]], { side: 1, seed: 11 }); for (const s of [1, -1]) back([[13.4, -21, 3.5, 5.0], [14.1, -13.6, 3.6, 5.5]], { side: s, seed: 13 + s, wide: 0.7 });
  for (const [u, o] of [[2.2, -23.6], [2.85, -23.7], [3.5, -23.8], [4.15, -23.9], [4.8, -24], [5.45, -24.1], [6.1, -24.2]]) m.box(f, u - 0.06, u + 0.06, o - 0.9, o + 0.8, 3.6, 3.98, timber(f, 0xa99c8f, 'o', u), { back: true }); for (const [u, o, h] of [[-6.4, -17.2, 1.25], [-6.9, -16.7, 1.5], [-7.4, -17.1, 1.35], [-8.4, -17.1, 1.5], [-8.8, -16.9, 1.15], [-9.1, -16.5, 1.4], [-9.5, -16.3, 1.1]]) post(m, f, u - 0.05, u + 0.05, o - 0.12, o + 0.12, 3.8, 4.0 + h * 0.62, 0xa2968b);
  flags(m, f, -0.2, 1.9, -30.5, -17.5, 3.93, [0xaba79f, 0x9d9991, 0xb7b3ab].map((h) => of('concrete', h)), { size: 1.0, seed: 61 }); m.mesh.lathe({ x: f.at(-13.2, -23.6, 0)[0], z: f.at(-13.2, -23.6, 0)[2], sides: 14, rings: [[0.36, 3.5], [0.36, 3.62], [0.01, 3.63]], ...of('concrete', 0x6a4a38) });
  for (let i = 0; i < 13; i++) { const o = -28.5 - (i > 9 ? (i - 9) * 0.3 : 0), u = -1.2 - i * 0.42, [x, , z] = f.at(u, -28.7 + 0.08 * Math.sin(i * 2), 0); m.mesh.lathe({ x, z, sides: 7, rings: [[0.2, 3.5], [0.22, 3.72], [0.15, 3.88], [0.02, 3.92]], ...LOOKS[i % 5] }); }
}
// A low broad chair of boards with wide arms, pale oak.
function lounge(m, f, u, o, y, turn) {
  const [x, , z] = f.at(u, o, 0), c = Math.cos(turn), s = Math.sin(turn), g = new Frame(x, z, f.t[0] * c - f.n[0] * s, f.t[1] * c - f.n[1] * s), W = timber(g, 0xc4ab8b, 'y', u); for (let i = 0; i < 5; i++) { const a = -0.28 + i * 0.115, h = 0.95 - 0.02 * (i - 2) ** 2; for (const [k, d] of [[0, 1], [0.03, -1]]) m.flat(g, [[a, -0.2 - k, y + 0.28], [a + 0.1, -0.2 - k, y + 0.28], [a + 0.1, -0.55 - k, y + h], [a, -0.55 - k, y + h]], [0, d, 0.4 * d], W); }
  m.flat(g, [[-0.28, -0.22, y + 0.28], [0.28, -0.22, y + 0.28], [0.28, 0.32, y + 0.4], [-0.28, 0.32, y + 0.4]], [0, 0, 1], W); m.box(g, -0.28, 0.28, 0.3, 0.33, y + 0.05, y + 0.4, W, { back: true }); for (const p of [-0.4, 0.28]) { m.box(g, p, p + 0.12, -0.4, 0.4, y + 0.56, y + 0.59, W, { back: true, under: true }); for (const q of [-0.35, 0.28]) m.box(g, p + 0.03, p + 0.07, q, q + 0.08, y, y + 0.56, W, { back: true }); }
}
// The yard's kitchen, along the wall by the back door: cupboards of grey boards and a stone oven block under slate tops, and over them what is left of an older building, its chimney breast broken off.
function kitchen(m) {
  const f = new Frame(...AT), near = m.level > 2, Y = FLOOR - 0.03, TOP = of('slate', 0x6d7073), DEEP = of('concrete', 0x2c2723); if (m.level < 1) return;
  pier(m, f, 14.15, 14.75, -9.0, -5.55, FOOT, 6.15, 191); pier(m, f, 14.15, 14.8, -12.3, -9.0, FOOT, 6.35, 193); pier(m, f, 14.2, 14.75, -12.0, -9.1, 6.3, 6.75, 195); pier(m, f, 14.25, 14.7, -11.6, -9.25, 6.7, 7.1, 197); if (m.level < 2) return;
  pier(m, f, 13.6, 14.2, -10.7, -8.3, FOOT, 5.02, 199); pier(m, f, 13.75, 14.3, -13.9, -10.7, FOOT, 5.45, 201); pier(m, f, 13.85, 14.2, -6.0, -5.6, FOOT, 6.1, 203);
  const h = side(f, 13.6, -1); m.box(f, 13.64, 14.2, -8.3, BACK - 0.02, Y, 5.02, of('boards', 0x94877a), { back: true }); if (near) for (let i = 0, o = -8.3; i < 20; i++, o += 0.139) post(m, f, 13.6, 13.64, o + 0.004, Math.min(BACK - 0.02, o + 0.135), Y + 0.06, 4.98, GREYED[i % 4]);
  for (const [a, b] of [[-10.75, -8.32], [-8.3, BACK]]) m.box(f, 13.52, 14.2, a, b, 5.02, 5.09, TOP, { under: true, back: true }); { const q = h.s; m.box(h.g, Math.min(q * -10.1, q * -9.5), Math.max(q * -10.1, q * -9.5), -0.54, -0.52, 5.3, 5.85, DEEP); pier(m, f, 14.02, 14.2, -10.35, -9.25, 5.85, 6.1, 205); } // its oven's mouth
  for (const s of [1, -1]) { boulderWall(m, f, [[14.3, -22.3, 3.5, 4.85], [13, -21.6, 3.5, 4.9], [11.8, -20.5, 3.5, 4.8]], { looks: LOOKS, wide: 0.8, size: 0.36, side: s, seed: 207 + s }); boulderWall(m, f, [[12.4, -23.6, 3.5, 4.7], [11, -23.7, 3.5, 4.7], [9.8, -22.9, 3.5, 4.65]], { looks: LOOKS, wide: 0.6, size: 0.36, side: s, seed: 211 + s }); }
}
// The old tree by the front door, its stems read off P1356 and its height and place off P1356 and P1355: several bare grey trunks from one foot, leaning apart, under a broad open crown.
// Each stem's points: along the sea front as P1356 sees it, nearer or farther, and up.
const STEMS = [[[0.15, 0, -0.2], [-0.3, 0.1, 0.6], [-1.55, 0.3, 1.8], [-1.9, 0.5, 2.9], [-1.65, 0.6, 3.9], [-2.3, 0.8, 4.9], [-2.6, 1.2, 6.6]], [[0, 0, -0.2], [0.15, -0.1, 1.2], [0.05, -0.2, 2.5], [0.2, -0.2, 3.9], [-0.2, -0.5, 5.6], [0.3, -0.9, 7.6]], [[0.55, 0.3, -0.2], [1.0, 0.5, 1.4], [1.5, 0.8, 2.5], [1.45, 1.1, 3.4], [2.0, 1.5, 5.4], [2.6, 1.4, 7.0]], [[-0.9, 0.9, -0.2], [-1.2, 1.1, 0.8], [-1.0, 1.3, 2.2], [-1.15, 1.6, 4.0], [-0.9, 2.2, 6.4]], [[-0.2, -0.1, 0.9], [-0.1, -0.5, 1.9], [-0.55, -0.9, 3.2], [-0.4, -1.6, 5.2], [-1.0, -2.2, 6.9]], [[0.1, -0.2, 2.6], [0.7, -0.7, 3.3], [1.1, -1.3, 4.6], [1.6, -1.9, 6.4]]];
function bigTree(m) {
  const f = new Frame(...AT), y = 4, at = ([a, d, h]) => f.at(13 + a * 0.72 + d * 0.7, 5.5 + a * 0.7 - d * 0.72, y + h), fine = m.level > 1, BARK = [0x8d8272, 0x7d7263, 0x998e7d].map((c) => of('boards', c)), crown = [-1.0, 0, 6.9], R = 3.4, H = 3.5, r = (n) => chance(n * 1.7 + 5);
  if (m.level < 1) { const [x, , z] = at(crown); m.mesh.bar(at([0, 0, -0.2]), at([-0.2, 0, 5]), 0.3, BARK[0], 4); m.mesh.lathe({ x, z, sides: 7, rings: [[0.5, y + 4], [R * 0.9, y + 5.6], [R, y + 7.4], [R * 0.6, y + 9.7], [0.01, y + 10.4]], ...of('render', 0x2f3d25) }); return; }
  const ends = []; for (const [i, S] of STEMS.entries()) { const big = [0.25, 0.27, 0.23, 0.28, 0.15, 0.13][i]; for (let k = 1; k < S.length; k++) m.mesh.bar(at(S[k - 1]), at(S[k]), big * (1.05 - (0.75 * k) / S.length), BARK[(i + k) % 3], fine ? 8 : 3); if (fine) for (let k = 1; k < S.length - 1; k++) { const [x, h, z] = at(S[k]), q = big * (1.05 - (0.75 * (k + 0.4)) / S.length); m.mesh.lathe({ x, z, sides: 8, rings: [[0.01, h - q], [q * 0.8, h - q * 0.55], [q, h], [q * 0.8, h + q * 0.55], [0.01, h + q]], ...BARK[(i + k) % 3] }); } ends.push(S.at(-1), S.at(-2)); }
  const rows = [], N = fine ? 84 : 9; for (let i = 0; i < N; i++) { const u = 1 - (1.75 * (i + 0.5)) / N, a = i * 2.39996, e = Math.sqrt(Math.max(0.05, 1 - u * u)), k = fine ? 0.62 + 0.38 * Math.sqrt(r(i)) : 0.7, p = [crown[0] + Math.cos(a) * e * R * k, Math.sin(a) * e * R * k, crown[2] + u * H * k + (r(i + 90) - 0.5) * 0.5], [x, h, z] = at(p); rows.push(['bough', x, z, h, fine ? 0.62 + 0.4 * r(i + 30) : 1.7, 0]);
    if (fine) { const b = ends.reduce((n, q) => (Math.hypot(q[0] - p[0], q[1] - p[1], q[2] - p[2]) < Math.hypot(n[0] - p[0], n[1] - p[1], n[2] - p[2]) ? q : n)), mid = b.map((v, c) => (v + p[c]) / 2 - (c === 2 ? 0.15 : 0)); m.mesh.bar(at(b), at(mid), 0.04, BARK[i % 3], 4); m.mesh.bar(at(mid), at(p), 0.022, BARK[i % 3], 3); } }
  plant(m.mesh, rows, m.level, true);
}
export const SEABREEZE = (m) => { body(m); balcony(m); porch(m); yard(m); garden(m); kitchen(m); bigTree(m); };
