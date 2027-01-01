// Seven houses in one row on the south side of Church Street, Hugh Town, opposite the museum, looking north. From the east: the granite pair, OpenStreetMap 232699696 (green door) and 992433954 (navy door: Top Deck, Midships and Quarter Deck),
// then five tall white ones, 992433955 (number 31), ..956 (Albany House, yellow door), ..957, ..958 (an oriel) and ..959, whose roof is hipped.
// Read from P1499 (Quarter Deck's front and garden), P1399 (Albany House's door), P1568 (along the row from the east), P24 (the fronts from the air over Town Beach) and P22 (the backs over Porthcressa); five cameras solved together with the
// laser survey, within 1.3 pixels on the whole. Measured large: what P1499 and P1399 show. Measured small, to about 0.2 m: all other windows, doors, roofs and stacks.
// Judged: the ground floors of 955, 957, 958 and 959 but for the doors of the last two, the panes of every window above Albany's ground floor, the white houses' front walls, the back wings' openings (outline from the map, heights from the survey),
// the eastern granite house's first bow (made as Quarter Deck's, of which its end is seen), its garden and all rooms.
// u runs along the fronts from the granite pair's east end westward, left to right from the street; o out from the face of the walls; heights are above mean sea level.
import { archHoles, ashlar, block, chance, gutter, pipe, ridge } from '../kit.js';
import { plant } from '../garden.js';
import { Frame, lin } from '../parts.js';
import { lichen, slated } from '../recipes.js';
import OWN from './own.gen.js';
import { sward } from '../thicket.js';
import { built, flipped, gloss, of, outward, tint } from '../kit/basics.js';
import { partyStack } from '../kit/chimneys.js';
import { eggLump } from '../kit/furniture.js';
import { lettering } from '../kit/lettering.js';
import { copingRails, spearGate } from '../kit/metal.js';
import { slopeRib } from '../kit/roofs.js';
import { plainAfar } from '../kit/walls.js';
import { bowSash, boxSash, fanDoor, voussoirs } from '../kit/windows.js';
import { copedWall } from '../kit/yardwalls.js';

const F = new Frame(491.029, -519.857, -40.603, 3.567), B = F.back(0, 0); // B looks out at the back: its u and o are F's turned about
const WHITE = gloss(0xeeeeec), RENDER = of('render', 0xf0efec), WARMWHITE = of('render', 0xeae8e2), SIDE = of('render', 0xe2e0da), BLACK = gloss(0x1c1d1f, 'black'), NAVY = gloss(0x141b31, 'navy'), YELLOW = gloss(0xf0c808), GREEN = gloss(0x21463b, 'green'), OCHRE = of('render', 0xb9a684), CEMENT = of('concrete', 0x8a7d68);
const STONE = { tones: [0xb0a085, 0xaa987e, 0xb6a482, 0xa89a80, 0xb39e7e, 0xad9b80, 0xb8a582, 0xa69880, 0xb49b75, 0xb19f86].map(lin), look: of('coursed', 0xbaa888), mortar: of('concrete', 0xa99b83), high: [0.28, 0.36], long: [0.34, 0.7], rag: 0.006, joint: 0.007, vary: 0.07, swell: 0.007 };
const PALE = [0xb0a79b, 0xa89f93, 0xb6ada1, 0xa29a8e, 0xaea599].map(lin), SILL = of('concrete', 0x83786a), ROUGH = of('concrete', 0x77694f), FELT = of('concrete', 0x8f9296), LID = of('concrete', 0x3a3c40), PLINTH = of('render', 0x8f9294), SLAB = of('concrete', 0x8b8272), COPE = of('concrete', 0x9a8e70), KERB = of('concrete', 0x716650), MARBLE = gloss(0xcfd1d2), PLAQUE = gloss(0x1d2745, 'navy'), INK = gloss(0x1e1f22, 'black'), BRASS = gloss(0xa88a45), CHEEK = of('slate', 0x6c6a62), DARK = of('slate', 0x45474b);
const FOOT = 4.2, YARD = 5.0, ROAD = 4.76, ROW = 40.45;

// The two blocks: eave [o, y] before and behind, and the ridge. The white one stands 1.7 m over the granite one.
const LOW = { front: [0.46, 10.26], mid: [-4.5, 13.65], back: [-9.05, 11.08], rear: -8.85 }, TALL = { front: [0.315, 12.47], mid: [-4.813, 15.35], back: [-9.1, 12.93], rear: -8.9 };
for (const S of [LOW, TALL]) { const k = (S.mid[1] - S.front[1]) / (S.front[0] - S.mid[0]), q = (S.mid[1] - S.back[1]) / (S.mid[0] - S.back[0]); S.k = k; S.q = q; S.at = (o) => (o > S.mid[0] ? S.mid[1] - (o - S.mid[0]) * k : S.mid[1] - (S.mid[0] - o) * q); }
const TOPW = [10.93, 12.13], MIDW = [8.08, 9.92], pane = (u, y, w = 0.95, more) => boxSash(u - w / 2, u + w / 2, y[0], y[1], 3, { frame: 0.065, deep: 0.1, ledge: true, ...more });
const small = (u0, u1, y0, y1, more) => boxSash(u0, u1, y0, y1, 2, { frame: 0.06, deep: 0.1, ledge: true, ...more }), SLATES = { wide: 0.3, gauge: 0.2 };

// a, b: party walls. up, mid: the middles of its windows on the second and first floors; low: those on the ground; arch: its round-headed door [u0, u1, top]; slate, grown: the front of its roof; rear: the back of it; stack: one on the wall at b;
// wing: what is built behind it: { u0, u1, to, eave, ridge, hip } or flat; back: windows of the rear wall [u0, u1, y0, y1].
const HOUSES = [
  { id: 232699696, low: true, a: -0.77, b: 6.07, sash: [[1.53, 2.57], [4.28, 5.31]], bow: [1.95, 3.42], door: { u0: 4.45, u1: 5.37, y0: 5.1, spring: 6.94, top: 6.84, deep: 0.34, leaf: GREEN, frame: GREEN, rows: [[0.06, 0.34], [0.42, 0.7], [0.75, 0.93]], glass: 2, fan: [5, 0], bar: 0.004 }, dormer: [3.2], slate: [0x6a6862, 0x72706a, 0x605e5a, 0x78756c], grown: 0.1,
    wings: [{ u0: 1.95, u1: 6.05, to: -16.8, eave: [9.35, 9.6], ridge: [3.9, 10.25], look: OCHRE }, { u0: 2.1, u1: 5.9, to: -22, flat: 6.95, from: -16.8, look: WARMWHITE }, { u0: -0.68, u1: 1.95, to: -16, flat: 7.15, look: OCHRE }], rear: [[0.1, 1.0, 8.6, 9.8]] },
  { id: 992433954, low: true, a: 6.07, b: 11.68, sash: [[7.48, 8.53], [10.0, 11.04]], bow: [7.28, 8.79], door: { u0: 10.1, u1: 11.02, y0: 5.1, spring: 6.97, top: 6.9, deep: 0.26, leaf: NAVY, frame: NAVY, rows: [[0.07, 0.34], [0.42, 0.5], [0.56, 0.81], [0.87, 0.95]], fan: [7, 0.13, 0, 0.5], bar: 0.004 }, dormer: [7.75, 10.45], slate: [0x6a6862, 0x72706a, 0x605e5a, 0x78756c], grown: 0.12,
    wings: [{ u0: 6.12, u1: 11.68, to: -13.75, lean: [7.7, 6.95], look: OCHRE }], rear: [[7.1, 7.95, 8.5, 9.75], [10.1, 11.0, 8.5, 9.75]] },
  { id: 992433955, a: 11.68, b: 17.86, up: [12.82, 15.35], mid: [12.95, 15.5], low1: [15.9], porch: [12.6, 14.3], slate: [0x5f5a50, 0x676156, 0x57534a, 0x6e675a], grown: 0.5, rearslate: [0x6b6250, 0x746953, 0x625a4a, 0x7c7058], reargrown: 0.75, stack: true, rib: [1, 1],
    wings: [{ u0: 11.85, u1: 17.35, to: -21.4, eave: [7.35, 7.2], ridge: [14.7, 8.1], look: WARMWHITE }], rear: [[14.6, 15.5, 11.35, 12.3], [14.5, 15.5, 8.75, 10.0], [12.05, 12.95, 8.6, 10.0]], pipes: [17.1] },
  { id: 992433956, a: 17.86, b: 23.08, up: [18.75, 21.2], mid: [18.95, 21.2], low1: [], door: { u0: 18.23, u1: 19.3, y0: 5.05, spring: 7.235, top: 7.1, leaf: YELLOW, deep: 0.13, w: 0.05, fan: [4, 0.1, 0.84] }, slate: [0x4a4945, 0x514f4b, 0x43423f, 0x575550], grown: 0.12, rearslate: [0x5e5a52, 0x66625a, 0x56534b, 0x6d6960], reargrown: 0.1, stack: true, rib: [1, 0],
    wings: [{ u0: 18.85, u1: 23.0, to: -17.1, eave: [7.35, 7.6], ridge: [21.0, 8.25], look: WARMWHITE }], rear: [[20.7, 21.6, 11.25, 12.45], [18.1, 18.9, 8.5, 10.05], [20.9, 21.7, 9.0, 10.0]], pipes: [22.9] },
  { id: 992433957, a: 23.08, b: 27.82, up: [24.1, 26.4], mid: [24.15, 26.45], low1: [26.4], door: { u0: 23.7, u1: 24.65, y0: 5.0, spring: 6.75, top: 6.73, leaf: BLACK, deep: 0.13, fan: [4, 0.1, 0.84] }, slate: [0x5d574d, 0x655e53, 0x544f46, 0x6c6558], grown: 0.2, rearslate: [0x625d52, 0x6a6458, 0x59554b, 0x716b5f], reargrown: 0.45, stack: true, rib: [0, 1],
    wings: [{ u0: 23.12, u1: 27.7, to: -17.5, flat: 10.05, look: RENDER }, { u0: 23.2, u1: 26.7, to: -19.9, from: -17.5, flat: 6.85, look: RENDER }], rear: [[23.35, 24.2, 12.0, 12.5], [26.0, 26.9, 11.45, 12.5]] },
  { id: 992433958, a: 27.82, b: 34.04, up: [29.4, 32.0], mid: [29.2], low1: [29.3], oriel: [30.5, 32.55], flatdoor: [31.75, 32.6], slate: [0x5d574d, 0x655e53, 0x544f46, 0x6c6558], grown: 0.15, rearslate: [0x9b978c, 0xa39f94, 0x928e84, 0xa9a59b], reargrown: 0.05, stack: true, rib: [1, 1],
    wings: [{ u0: 27.95, u1: 32.0, to: -24.2, eave: [9.45, 9.55], ridge: [30.0, 10.3], hip: 2, look: RENDER }, { u0: 32.3, u1: 34.0, to: -12, flat: 7.55, look: RENDER }, { u0: 32.0, u1: 34.2, to: -24.2, from: -18.2, flat: 6.6, look: RENDER }], rear: [[28.45, 29.25, 10.95, 12.45], [31.5, 32.35, 11.4, 12.5]], pipes: [33.2] },
  { id: 992433959, a: 34.04, b: ROW, up: [36.6, 39.25], mid: [36.55, 39.3], low1: [36.55], flatdoor: [39.05, 39.95], slate: [0x5a5349, 0x625a4f, 0x514b42, 0x6a6154], grown: 0.3, rearslate: [0x6e6450, 0x776b54, 0x655c4a, 0x7f7258], reargrown: 0.7, hip: 4.15,
    wings: [{ u0: 36.5, u1: 40.5, to: -19, eave: [9.5, 9.6], ridge: [38.4, 10.6], hip: 2, look: RENDER, chimney: [39.5, -15] }], rear: [[35.65, 36.35, 11.45, 12.5], [38.75, 39.55, 11.0, 12.5]], pipes: [] },
];
HOUSES.forEach((h, i) => { h.n = i; h.S = h.low === true ? LOW : TALL; });
const see = (m) => ({ some: m.level > 0.5, fine: m.level > 1, near: m.level > 2 });

// A white sash window's sill: a slab of slate or granite.
const slabs = (m, f, holes, look = SILL, o = 0) => { if (m.level > 0.5) for (const h of holes) if (h.ledge) m.box(f, h.u0 - 0.13, h.u1 + 0.13, o - 0.1, o + 0.09, h.y0 - 0.12, h.y0, h.look2 ?? look, { under: true }); };

const arched = (d) => archHoles({ u0: d.u0, u1: d.u1, spring: d.spring, foot: d.y0 }).map((w) => ({ ...w, deep: 0.003 })); // its sides are the door's own

function granite(m, h) { // the front of one of the pair
  const { some, fine, near } = see(m), { a, b, door: d } = h, c = (d.u0 + d.u1) / 2, ups = h.sash.map(([p, q], i) => boxSash(p, q, 8.0, 9.52, 3, { frame: 0.075, deep: 0.02, ledge: true, style: { net: 'full' }, seed: 31 + i + h.n * 4 }));
  const wall = { u0: a, u1: b, y0: FOOT, top: [[a, 10.45], [b, 10.45]] }; if (!some) { m.wall(F, { ...wall, look: STONE.look }); for (const w of ups) m.window(F, 0.03, w); } else ashlar(m, F, { ...wall, holes: [...ups, ...arched(d)] }, { ...STONE, seed: 7 + h.n * 13 });
  slabs(m, F, ups); const leaf = fanDoor(m, F, { reveal: of('concrete', 0x8d8272), fill: of('concrete', 0x9a9082), ...d });
  if (some) voussoirs(m, F, { c, r: (d.u1 - d.u0) / 2, spring: d.spring, deep: 0.04, n: 7, wide: 0.4, seed: 3 + h.n, tones: PALE });
  bowSash(m, F, { a: h.bow[0], b: h.bow[1], y0: 5.52, y1: 7.16, foot: 4.9, band: 0.33, seed: 40 + h.n });
  if (some) { block(m, F, d.u0 - 0.1, d.u1 + 0.1, -0.24, 0.32, 4.6, d.y0, SLAB, { c: 0.02 }); block(m, F, d.u0 - 0.16, d.u1 + 0.16, 0.3, 0.66, 4.6, d.y0 - 0.1, SLAB, { c: 0.02 }); }
  if (h.n && fine) { // Quarter Deck's handle, letter plate and the blue plaque with the three flats' names
    const o = leaf.o, [x, y, z] = F.at(leaf.l + 0.06, o + 0.05, 6.0); m.box(F, leaf.l + 0.035, leaf.l + 0.085, o, o + 0.012, 5.9, 6.09, BRASS); if (near) { m.mesh.bar(F.at(leaf.l + 0.06, o, 6.0), [x, y, z], 0.01, BRASS, 6); m.mesh.bar([x, y, z], F.at(leaf.l + 0.17, o + 0.05, 5.995), 0.009, BRASS, 6); }
    m.box(F, 9.68, 9.99, 0, 0.03, 6.05, 6.32, PLAQUE, { under: true }); for (const [n, yy, w] of [['deck top', 6.235, 0.22], ['deck mid', 6.16, 0.2], ['deck quarter', 6.085, 0.235]]) lettering(m, F, n, { mid: 9.835, o: 0.033, y: yy, high: 0.043, wide: w, look: gloss(0xdfe2e8) });
  }
  // gutter, and the white pipe between the two
  if (some) m.box(F, a, b, 0, LOW.front[0] - 0.04, LOW.at(0) - 0.33, LOW.front[1] - 0.02, WHITE, { under: true }); if (near) gutter(m, F, a, b, LOW.front[0] - 0.05, LOW.front[1], BLACK); else if (fine) m.box(F, a, b, LOW.front[0] - 0.05, LOW.front[0] + 0.05, LOW.front[1] - 0.08, LOW.front[1], BLACK, { under: true });
  if (h.n) { if (near) pipe(m, F, 6.14, 0.03, 4.9, 10.1, WHITE, LOW.front[0] - 0.05); else if (fine) m.pipe(F, 6.14, 0, 4.9, 10.1, WHITE); }
  for (const u of h.dormer) frontDormer(m, u);
}

function frontDormer(m, c) { // white before, slates on its cheeks, under a low hipped top of slates
  const { some, fine, near } = see(m), o = -1.1, w = 0.62, y = LOW.at(o), y0 = y + 0.12, y1 = y + 1.16, top = y1 + 0.1, e = 0.11, roof = [c, o - 0.75, top + 0.3];
  m.wall(F, { u0: c - w, u1: c + w, o, y0: y - 0.3, top: [[c - w, top], [c + w, top]], look: WHITE, holes: [small(c - w + 0.12, c + w - 0.12, y0, y1, { deep: 0.04, ledge: false })] }); const back = (q) => LOW.mid[0] + (LOW.mid[1] - q) / LOW.k;
  for (const s of [-1, 1]) m.flat(F, [[c + s * w, o, y - 0.05], [c + s * w, o, top], [c + s * w, back(top), top]], [s, 0, 0], CHEEK);
  const g = c - w - e, h = c + w + e, p = o + e, b = back(top + 0.02), tip = [c, back(top + 0.3) + 0.05, top + 0.3]; m.flat(F, [[g, p, top], [h, p, top], roof], [0, 1, 0.5], DARK); for (const [u, s] of [[g, -1], [h, 1]]) m.flat(F, [[u, p, top], [u, b, top], tip, roof], [s, 0, 1], DARK); if (some) { m.box(F, g, h, b, p, top - 0.09, top, WHITE, { under: true }); } if (near) for (const u of [g, h]) m.mesh.bar(F.at(u, p, top + 0.02), F.at(...roof), 0.035, CEMENT, 6);
  if (fine) m.box(F, c - w - 0.03, c + w + 0.03, o - 0.02, o + 0.07, y0 - 0.06, y0, WHITE, { under: true });
}

function white(m, h) { // the front of one of the tall ones: rough white render, sashes with dark slabs under them
  const { some, fine, near } = see(m), { a, b, S } = h, pale = h.n === 4, door = h.door, c = door && (door.u0 + door.u1) / 2, q = h.flatdoor, holes = [...h.up.map((u, i) => pane(u, TOPW, 0.88, { seed: i + h.n * 5 })), ...h.mid.map((u, i) => pane(u, MIDW, 0.92, { seed: 9 + i + h.n * 5 })), ...h.low1.map((u) => pane(u, [5.55, 7.3], 1.0))], look = h.n % 2 ? RENDER : WARMWHITE;
  if (h.n === 3) holes.push(boxSash(20.68, 21.83, 5.55, 7.47, 3, { frame: 0.06, deep: 0.11, ledge: true, look2: ROUGH, seed: 77, style: { split: [], grid: [3, 4], net: true }, curtains: false }));
  if (q) holes.push({ u0: q[0], u1: q[1], y0: 4.95, y1: 6.95, style: 'door', leaf: 'panel', paint: BLACK, deep: 0.16, sill: false, step: false });
  const cut = door ? arched(door) : []; plainAfar(m, F, { u0: a, u1: b, y0: FOOT, top: [[a, 12.62], [b, 12.62]], look, holes: some ? [...holes, ...cut] : holes });
  slabs(m, F, holes, pale ? WHITE : SILL); if (door) { const leaf = fanDoor(m, F, { reveal: look, ...door }); if (h.n === 3) albany(m, leaf); if (some) block(m, F, door.u0 - 0.06, door.u1 + 0.06, -0.15, 0.3, 4.6, door.y0, SLAB, { c: 0.02 }); } if (q && some) block(m, F, q[0] - 0.1, q[1] + 0.1, -0.1, 0.4, 4.4, 4.95, SLAB, { c: 0.02 });
  if (fine) m.box(F, a, b, 0, 0.018, FOOT, 4.98, h.n === 3 ? PLINTH : look); if (pale && fine) for (const y of [TOPW[0] - 0.13, MIDW[0] - 0.13]) m.box(F, a + 0.1, b - 0.05, 0, 0.035, y - 0.09, y, RENDER, { under: true });
  if (h.porch) porch(m, h.porch, look); if (h.oriel) oriel(m, h.oriel, look); if (h.n === 6 && fine) block(m, F, a + 0.1, a + 0.75, -0.02, 0.05, FOOT, 11.9, RENDER, { c: 0.02 });
  const E = h.hip ? b + 0.3 : b; if (some) m.box(F, a, b, 0, S.front[0] - 0.02, S.at(0) - 0.24, S.front[1] - 0.03, WHITE, { under: true }); if (near) gutter(m, F, a, E, S.front[0] - 0.04, S.front[1], BLACK); else if (fine) m.box(F, a, E, S.front[0] - 0.04, S.front[0] + 0.06, S.front[1] - 0.09, S.front[1], BLACK, { under: true });
  for (const u of { 3: [17.95], 5: [27.95], 6: [34.1] }[h.n] ?? []) if (near) pipe(m, F, u, 0.03, 4.9, 12.25, WHITE, S.front[0] - 0.05); else if (fine) m.pipe(F, u, 0, 4.9, 12.25, WHITE);
}

function albany(m, { l, r, o, top }) { // its black ring, letter plate, round knob, lock, and the marble by the door
  const { fine, near } = see(m), H = top - 5.05, y = (k) => 5.05 + H * k, mid = (l + r) / 2; if (!fine) return;
  m.box(F, 19.4, 19.78, 0, 0.022, 6.32, 6.55, MARBLE, { under: true }); for (const [n, yy, w] of [['albany', 6.455, 0.275], ['house', 6.375, 0.245]]) lettering(m, F, n, { mid: 19.592, o: 0.024, y: yy, high: 0.041, wide: w, look: INK });
  if (!near) return; const ring = Array.from({ length: 15 }, (_, i) => F.at(mid + 0.005 + 0.066 * Math.cos(i * 0.4488), o + 0.05, y(0.838) + 0.066 * Math.sin(i * 0.4488))); for (let i = 1; i < 15; i++) m.mesh.bar(ring[i - 1], ring[i], 0.011, INK, 6); m.box(F, mid - 0.022, mid + 0.032, o, o + 0.06, y(0.875), y(0.9), INK, { under: true }); m.box(F, mid - 0.012, mid + 0.022, o, o + 0.045, y(0.795), y(0.812), INK, { under: true });
  const IRONY = gloss(0x77705f, 'grey'); block(m, F, l + 0.075, l + 0.38, o, o + 0.02, y(0.385), y(0.425), IRONY, { c: 0.004 }); m.box(F, l + 0.115, l + 0.34, o + 0.018, o + 0.024, y(0.395), y(0.415), INK);
  eggLump(m, F, [mid - 0.02, o + 0.055, y(0.39)], [0.044, 0.036, 0.044], WHITE); m.mesh.bar(F.at(mid - 0.02, o, y(0.39)), F.at(mid - 0.02, o + 0.03, y(0.39)), 0.02, WHITE, 10);
  block(m, F, r - 0.085, r - 0.035, o, o + 0.016, y(0.47), y(0.535), IRONY, { c: 0.003 }); m.mesh.bar(F.at(r - 0.06, o + 0.045, y(0.51)), F.at(r - 0.15, o + 0.045, y(0.512)), 0.009, INK, 6); m.mesh.bar(F.at(r - 0.06, o, y(0.51)), F.at(r - 0.06, o + 0.045, y(0.51)), 0.009, INK, 6); m.mesh.bar(F.at(r - 0.06, o, y(0.7)), F.at(r - 0.06, o + 0.025, y(0.7)), 0.022, INK, 10);
}

function porch(m, [p, q], look) { // number 31: a small square porch, its door in the side to the east, a dark flat lid
  const { some, fine } = see(m), D = 0.95, { g, s } = outward(F, p, -1), W = outward(F, q, 1), y1 = 7.2; m.wall(g, { u0: Math.min(0, s * D), u1: Math.max(0, s * D), y0: FOOT, top: [[Math.min(0, s * D), y1], [Math.max(0, s * D), y1]], look: WHITE, holes: flipped(s, [{ u0: 0.34, u1: 0.9, y0: 5.05, y1: 7.05, style: 'door', leaf: 'glazed', paint: WHITE, deep: 0.05, sill: false, step: false }]) });
  m.wall(W.g, { u0: Math.min(0, W.s * D), u1: Math.max(0, W.s * D), y0: FOOT, top: [[Math.min(0, W.s * D), y1], [Math.max(0, W.s * D), y1]], look: WHITE }); m.wall(F, { u0: p, u1: q, o: D, y0: FOOT, top: [[p, y1], [q, y1]], look: WHITE, holes: [{ u0: p + 0.25, u1: q - 0.25, y0: 5.9, y1: 7.0, style: 'pair', paint: WHITE, deep: 0.06 }] });
  m.box(F, p - 0.1, q + 0.1, 0, D + 0.1, y1, y1 + 0.13, LID, { under: true }); if (some) block(m, F, p - 0.5, p, 0.3, D, 4.5, 5.0, SLAB, { c: 0.02 }); if (fine) lettering(m, g, 'number 31', { mid: s * 0.17, o: 0.01, y: 6.58, high: 0.27, look: INK });
}

function oriel(m, [p, q], look) { // 958: a square bay hung on the first floor, a sash at each side, under a flat lid
  const { some } = see(m), D = 0.9, y0 = 7.72, y1 = 10.0; for (const [f, a, b] of [[F, p, q], ...[[p, -1], [q, 1]].map(([u, w]) => { const { g, s } = outward(F, u, w); return [g, Math.min(0, s * D), Math.max(0, s * D)]; })]) { const front = f === F, e = front ? 0.16 : 0.14; m.wall(f, { u0: a, u1: b, o: front ? D : 0, y0, top: [[a, y1], [b, y1]], look: WHITE, holes: [boxSash(a + e, b - e, 8.0, 9.8, front ? 4 : 2, { frame: 0.06, deep: 0.05 })] }); }
  m.box(F, p - 0.12, q + 0.12, 0, D + 0.12, y1, y1 + 0.12, WHITE, { under: true }); m.flat(F, [[p - 0.12, 0, y1 + 0.125], [q + 0.12, 0, y1 + 0.125], [q + 0.12, D + 0.12, y1 + 0.125], [p - 0.12, D + 0.12, y1 + 0.125]], [0, 0, 1], FELT); m.flat(F, [[p, 0, y0], [q, 0, y0], [q, D, y0], [p, D, y0]], [0, 0, -1], WHITE);
  if (some) for (const u of [p + 0.3, q - 0.3]) { m.box(F, u - 0.05, u + 0.05, 0, 0.7, y0 - 0.1, y0, WHITE, { under: true }); m.box(F, u - 0.05, u + 0.05, 0, 0.1, y0 - 0.65, y0, WHITE, { under: true }); m.mesh.bar(F.at(u, 0.06, y0 - 0.6), F.at(u, 0.66, y0 - 0.06), 0.04, WHITE, 5); }
}

// The roof of one house, its rear wall, what stands on it, and the ends of the row.
function roof(m, h) {
  const { some, fine, near } = see(m), { a, b, S } = h, hip = h.hip, out = hip ? 0.3 : 0, E = b + (h.low === true ? 0 : out), A = a - (h.n ? 0 : 0.1), slope = (foot, slate, grown, seed) => { const t = (v) => v / Math.hypot(foot[0] - S.mid[0], foot[1] - S.mid[1]); slated(m, F, { left: () => A, right: (v) => (hip ? E - (1 - Math.min(1, t(v))) * (hip + out) : E), top: S.mid, foot, ...SLATES, slate, growth: [0x8a7434, 0x95803c, 0x7c6a38, 0xa08a48], grown: lichen({ ridge: Math.min(1, grown * 1.3), all: grown * 0.55, long: b - a, left: grown, right: grown, seed }), vary: 0.18, seed }); };
  slope(S.front, h.slate, h.grown, 3 + h.n); slope(S.back, h.rearslate ?? h.slate, h.reargrown ?? 0.3, 23 + h.n); const R = hip ? E - hip - out : E; if (fine) ridge(m, F, A, R, S.mid[0], S.mid[1] + 0.08, S.k, CEMENT, { r: 0.1 });
  for (const [[o, y], w] of [[S.front, 0], [S.back, S.rear]]) m.flat(F, [[A, o, y - 0.03], [E, o, y - 0.03], [E, w, y - 0.03], [A, w, y - 0.03]], [0, 0, -1], WHITE);
  if (hip) { // the west end: slates gone gold, running down from the ridge's end
    const G = F.across(E, 0, 1), P = [[E, S.front[0], S.front[1]], [E, S.back[0], S.back[1]], [R, S.mid[0], S.mid[1]]], x = (o) => -o; const run = Math.hypot(hip + out, S.mid[1] - S.front[1]); slated(m, G, { left: (v) => x(S.mid[0]) + (x(S.front[0]) - x(S.mid[0])) * (v / run), right: (v) => x(S.mid[0]) + (x(S.back[0]) - x(S.mid[0])) * (v / run), top: [-hip - out, S.mid[1]], foot: [0, S.front[1] + 0.1], ...SLATES, slate: [0x7a6a45, 0x84724a, 0x6f6140, 0x8d7b50], grown: lichen({ ridge: 0.7, all: 0.5, seed: 91 }), vary: 0.18, seed: 91 });
    if (some) for (const p of P.slice(0, 2)) m.mesh.bar(F.at(p[0], p[1], p[2] + 0.06), F.at(R, S.mid[0], S.mid[1] + 0.08), 0.075, CEMENT, near ? 8 : 4); m.flat(F, [[E, S.front[0], S.front[1] - 0.03], [E, S.back[0], S.front[1] - 0.03], [b, S.rear, S.front[1] - 0.03], [b, 0, S.front[1] - 0.03]], [0, 0, -1], WHITE);
    m.wall(F.across(b, 0, 1), { u0: 0, u1: -S.rear, y0: FOOT, top: [[0, 12.62], [-S.rear, 12.9]], look: SIDE }); if (some) m.box(F, b, E, S.rear, S.front[0], S.front[1] - 0.2, S.front[1] - 0.03, WHITE, { under: true, back: true }); partyStack(m, F, 39.85, [-4.85, -4.2], 13.4, 15.15, SIDE, { wide: 0.6, pots: 1, clay: of('pantile', 0xb5472f), high: 0.6 });
  }
  // rear wall, its gutter, windows, pipes and dormers
  const top = S.at(S.rear) - 0.05, holes = flipped(-1, h.rear.map(([p, q, y0, y1], i) => small(p, q, y0, y1, { seed: 50 + i + h.n * 3, style: y1 - y0 < 0.7 ? { grid: [1, 1] } : {} }))), look = h.low === true ? OCHRE : RENDER; plainAfar(m, B, { u0: -b, u1: -a, o: -S.rear, y0: FOOT, top: [[-b, top], [-a, top]], look, holes }); slabs(m, B, holes, SILL, -S.rear);
  if (near) gutter(m, B, -b, -A, -S.back[0] + 0.02, S.back[1], BLACK); else if (fine) m.box(B, -b, -A, -S.back[0], 0.1 - S.back[0], S.back[1] - 0.09, S.back[1], BLACK, { under: true }); for (const u of h.pipes ?? []) m.pipe(B, -u, -S.rear, 6, S.back[1] - 0.1, u > 30 ? BLACK : WHITE);
  if (!h.n) { // the granite pair's gable to the lane, and the broad flat-topped dormer behind
    const P = [[S.rear, top], [S.mid[0], S.mid[1] - 0.02], [0, S.at(0) - 0.05]]; m.wall(F.across(a, 0, -1), { u0: S.rear, u1: 0, y0: FOOT, top: P, look: of('rubble', 0x8f8168) }); if (some) for (const [p, q] of [[S.back, S.mid], [S.front, S.mid]]) m.flat(F, [[A - 0.01, ...p], [A - 0.01, ...q], [A - 0.01, q[0], q[1] - 0.2], [A - 0.01, p[0], p[1] - 0.2]], [-1, 0, 0], WHITE);
    rearDormer(m, 1.45, 4.5, -8.95, 13.05, [[1.65, 2.5], [2.6, 3.45], [3.5, 4.3]], 11.55);
  }
  if (h.n === 1) rearDormer(m, 7.5, 8.75, -8.5, 12.9, [[7.68, 8.57]], 11.75);
  if (h.n === 2) m.flat(F, [[a, ...S.front], [a, ...S.mid], [a, ...S.back], [a, S.back[0], LOW.at(S.back[0]) - 0.5], [a, LOW.mid[0], LOW.mid[1] - 0.5], [a, S.front[0], LOW.front[1] - 0.5]].map(([u, o, y]) => [u, o, y - 0.01]).slice(0, 6), [-1, 0, 0], RENDER), m.flat(F, [[a, 0.315, 4.2], [a, 0.315, 5], [a, 0, 5], [a, 0, 4.2]], [-1, 0, 0], RENDER);
  if (h.rib) for (const [i, on] of h.rib.entries()) if (on && h.n > 2 - i) { const end = i ? S.back : S.front; slopeRib(m, F, h.n === 2 ? b : i ? b : a, [end[0] - Math.sign(end[0]) * 0.05, end[1] + 0.03], [S.mid[0], S.mid[1]], {}); }
  if (h.n === 2) slopeRib(m, F, a + 0.13, [S.front[0] - 0.05, S.front[1] + 0.03], S.mid, { up: 0.07 });
  if (h.stack) partyStack(m, F, b + (h.n === 3 ? 0 : 0.02), [-5.45, -4.1], S.mid[1], 16.1, h.n === 5 ? of('render', 0xb9ab93) : of('concrete', 0x8d7c60), { pots: h.n === 5 ? 2 : 3, clay: h.n === 5 ? of('pantile', 0xa8492f) : of('pantile', 0x8a6a4c), high: 0.25 });
}

function rearDormer(m, p, q, o, top, lights, sill) { // flat-topped, cream, its window looking over the back yards
  const { some } = see(m), y0 = LOW.at(o + 0.05) - 0.1, look = of('render', 0xd9cfb4), back = LOW.mid[0] - (LOW.mid[1] - top) / LOW.q; m.wall(B, { u0: -q, u1: -p, o: -o, y0, top: [[-q, top - 0.1], [-p, top - 0.1]], look, holes: flipped(-1, lights.map(([u0, u1], i) => ({ u0, u1, y0: sill, y1: top - 0.28, style: 'pair', paint: WHITE, deep: 0.05, sill: false, ajar: false, seed: i + 60 }))) });
  for (const [u, s] of [[p, -1], [q, 1]]) m.flat(F, [[u, o, y0], [u, o, top - 0.1], [u, back, top - 0.1]], [s, 0, 0], of('slate', 0x5d5b55)); m.box(F, p - 0.1, q + 0.1, o - 0.14, back + 0.1, top - 0.1, top, some ? WHITE : FELT, { back: true, under: true }); m.flat(F, [[p - 0.1, o - 0.14, top + 0.004], [q + 0.1, o - 0.14, top + 0.004], [q + 0.1, back + 0.1, top + 0.004], [p - 0.1, back + 0.1, top + 0.004]], [0, 0, 1], FELT);
}

// What is built on behind: outlines from the map, heights from the survey, windows judged.
function wings(m, h) {
  const { some, fine } = see(m); for (const [i, w] of h.wings.entries()) {
    const { u0, u1, to, look } = w, from = w.from ?? h.S.rear, G = F.across(0, 0, 1), C = G.back(0, 0), long = from - to, flat = w.flat ?? (w.lean ? w.lean[1] : 0), [el, er] = w.eave ?? (w.lean ? w.lean : [flat, flat]), hole = (p, y, b = 0.8, z = 1.05) => small(p - b / 2, p + b / 2, y, y + z, { seed: 70 + i + h.n });
    const tall = Math.max(el, er) > 9, sides = long > 5 ? [0.3, 0.7].map((k) => from - long * k) : [], ends = [hole((u0 + u1) / 2, tall ? 7.9 : 5.7), ...(tall ? [hole((u0 + u1) / 2, 5.5, 1.1)] : [])], topL = w.lean ? null : el, topR = w.lean ? null : er;
    const gable = w.ridge && !w.hip ? [[-u1, er], [-w.ridge[0], w.ridge[1] - 0.05], [-u0, el]] : [[-u1, flat || Math.min(el, er)], [-u0, flat || Math.min(el, er)]]; plainAfar(m, B, { u0: -u1, u1: -u0, o: -to, y0: FOOT, top: gable, look, holes: flipped(-1, ends) });
    const side = (f, sgn, u, t) => plainAfar(m, f, { u0: sgn > 0 ? -from : to, u1: sgn > 0 ? -to : from, o: sgn * u, y0: FOOT, top: w.lean ? (sgn > 0 ? [[-from, w.lean[0]], [-to, w.lean[1]]] : [[to, w.lean[1]], [from, w.lean[0]]]) : [[sgn > 0 ? -from : to, t], [sgn > 0 ? -to : from, t]], look, holes: sides.map((o) => hole(-sgn * o, tall ? 7.9 : 5.7)) });
    side(G, 1, u1, topR); side(C, -1, u0, topL);
    if (w.ridge) m.roof(G, { u0: -from - 0.3, u1: -to + (w.hip ? 0.12 : 0.06), mid: w.ridge[0], ridge: w.ridge[1], front: [u1, er], back: [u0, el], eaves: 0.1, cover: { ...of('slate', h.n === 6 ? 0x6b6455 : 0x55544f) }, tiles: CEMENT, spout: BLACK, hip: w.hip ? { right: w.hip } : {} });
    else { const a = w.lean ? w.lean[0] : flat, b = w.lean ? w.lean[1] : flat; m.flat(F, [[u0 - 0.06, from, a + 0.05], [u1 + 0.06, from, a + 0.05], [u1 + 0.06, to - 0.08, b + 0.05], [u0 - 0.06, to - 0.08, b + 0.05]], [0, 0, 1], w.lean ? of('slate', 0x5d5c57) : FELT); if (some) { m.box(F, u0 - 0.06, u1 + 0.06, to - 0.08, to, b - 0.1, b + 0.045, WHITE, { under: true, back: true }); for (const u of w.lean ? [] : [u0 - 0.06, u1]) m.box(F, u, u + 0.06, to, from, b - 0.1, b + 0.045, WHITE, { under: true, back: true }); } }
    if (w.chimney) { const [u, o] = w.chimney; partyStack(m, F, u, [o - 0.3, o + 0.3], 10.0, 11.25, of('concrete', 0xa8906a), { wide: 0.55, pots: 1, high: 0.3 }); } if (fine && w.lean) m.pipe(B, -u1 + 0.3, -to, 4.9, w.lean[1] - 0.1, BLACK);
  }
}

// The street's edge: the granite pair's low wall under its railings, the gate by Quarter Deck's path, and the white houses' own low walls.
const TURF = of('render', 0x5f7a34);
const LINE = 4.42; // the front of the granite wall
function yard(m, h) {
  const { some, fine, near } = see(m); if (h.n < 2) {
    const gate = h.n ? [10.86, 11.62] : [4.35, 5.25], runs = h.n ? [[6.07, gate[0]]] : [[-0.7, gate[0]], [gate[1], 6.07]], deep = 0.3; for (const [a, b] of runs) {
      m.wall(F, { u0: a, u1: b, o: LINE, y0: ROAD - 0.4, top: [[a, 5.08], [b, 5.08]], look: KERB }); m.wall(B, { u0: -b, u1: -a, o: -LINE + deep, y0: ROAD - 0.4, top: [[-b, 5.08], [-a, 5.08]], look: KERB }); for (const [u, w] of [[a, -1], [b, 1]]) m.flat(F, [[u, LINE, ROAD - 0.4], [u, LINE - deep, ROAD - 0.4], [u, LINE - deep, 5.08], [u, LINE, 5.08]], [w, 0, 0], KERB);
      const n = near ? Math.round((b - a) / 1.05) : 1; for (let i = 0; i < n; i++) { const p = a + ((b - a) * i) / n, q = a + ((b - a) * (i + 1)) / n; block(m, F, p + 0.004, q - 0.004, LINE - deep - 0.02, LINE + 0.035, 5.07, 5.2 - 0.008 * chance(i + h.n), tint(COPE, i + h.n * 4, 0.24), { c: 0.035, back: true }); }
      const o = LINE - 0.15, c = (a + b) / 2; copingRails(m, F, [[a + 0.05, o, 5.2, 5.72], ...(b - a > 3 ? [[a + (b - a) * 0.5, o, 5.2, 5.72]] : []), [b - 0.05, o, 5.2, 5.74]], { posts: b - a > 3 ? [0, 1, 2] : [0, 1] });
    } spearGate(m, F, gate[0] + 0.03, gate[1] - 0.03, LINE - 0.15, ROAD + 0.08, 5.9, { mid: 5.0 });
    const d = h.door; if (some) m.flat(F, [[d.u0 - 0.15, 0.3, YARD + 0.012], [d.u1 + 0.15, 0.3, YARD + 0.012], [gate[1], LINE - 0.1, ROAD + 0.06], [gate[0], LINE - 0.1, ROAD + 0.06]], [0, 0, 1], SLAB);
    if (some) for (const ring of h.n ? [[[6.07, 0.1], [9.9, 0.1], [10.7, 4.1], [6.07, 4.1]]] : [[[-0.6, 0.1], [3.9, 0.1], [4.2, 4.1], [-0.6, 4.1]], [[5.45, 4.1], [5.25, 0.1], [6.07, 0.1], [6.07, 4.1]]]) { // the little lawns
      m.flat(F, ring.map(([u, o]) => [u, o, YARD + 0.015]), [0, 0, 1], TURF); if (fine) sward(m, F, { ring, floor: () => YARD + 0.015, many: near ? 700 : 220, high: [0.03, 0.09], thin: 0.1, seed: 5 + h.n });
    }
    if (h.n) { copedWall(m, F, [[11.57, 0, 5.72], [11.57, LINE, 5.6]], ROAD - 0.3, 0.22, RENDER, RENDER); }
  } else { const O = 2.55, d = h.door ? [h.door.u0 - 0.1, h.door.u1 + 0.1] : h.flatdoor ?? [h.porch[0] - 0.75, h.porch[0]], top = 5.38; for (const [a, b] of [[h.a + (h.n === 2 ? 0.05 : 0), d[0]], [d[1], h.b]]) if (b - a > 0.25) { copedWall(m, F, [[a, O, top], [b, O, top]], ROAD - 0.4, 0.2, h.n === 5 ? OCHRE : RENDER, h.n === 5 ? CEMENT : RENDER); }
    if (h.n > 2) copedWall(m, F, [[h.a + 0.02, 0, 5.8], [h.a + 0.02, 1.1, 5.75], [h.a + 0.02, O - 0.1, 5.4]], ROAD - 0.4, 0.2, RENDER, RENDER); if (some) m.flat(F, [[d[0], 0.3, YARD - 0.02], [d[1], 0.3, YARD - 0.02], [d[1], O + 0.1, ROAD + 0.04], [d[0], O + 0.1, ROAD + 0.04]], [0, 0, 1], SLAB); }
  const rows = OWN.gardens[`church${h.id % 1000}`]; if (rows && some) plant(m.mesh, m.level > 1 ? rows : rows.filter((r) => r[3] > 1), m.level);
}

export const QUARTER_DECK = Object.fromEntries(HOUSES.map((h) => [h.id, built((m) => { if (h.low === true) granite(m, h); else white(m, h); roof(m, h); wings(m, h); yard(m, h); })]));
