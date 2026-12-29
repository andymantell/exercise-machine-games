// New Grimsby, Tresco: the houses round the harbour, its sea wall, and the cafe on the quay with its garden. Openings and heights were read off photographs
// of 2011 lined up with the game's camera and flattened to elevations in metres (good to about 0.2 m up and 0.4 m along); plans and ridges come from the laser
// survey. Backs, and downstairs windows behind hedges, are judged. Heights are above mean sea level.
import { Earcut } from 'three/src/extras/Earcut.js';
import { COVERS, Frame, LOOK, WALLS, lin } from '../parts.js';
import { plant } from '../garden.js';
import { stoneWall } from '../seawall.js';
import { LAYER } from '../textures.js';
import { drain, guess, house, side } from './westfront.js';

const GRANITE = { layer: LAYER.squared, color: lin(0xa39a8b) }, GREY = { layer: LAYER.squared, color: lin(0x9a958b) }, DUN = { layer: LAYER.render, color: lin(0xa39a89) }, ROUGHCAST = { layer: LAYER.render, color: lin(0xefece2) };
const TILES = { layer: LAYER.pantile, color: lin(0x8a5440) }, DULL = { layer: LAYER.pantile, color: lin(0x6f4537) }, SLATES = { layer: LAYER.slate, color: lin(0x63666a) }, PALE = { layer: LAYER.slate, color: lin(0x7f8a8a) }, MOSSY = { layer: LAYER.slate, color: lin(0x6b685e) }, SHEET = { layer: LAYER.sheet, color: lin(0x8a7458) };
const STACK = { layer: LAYER.squared, color: lin(0x9c9179) }, BOARD = { layer: LAYER.boards, color: lin(0xeeece4) }, GREEN = { layer: LAYER.render, color: lin(0x2d5f4c) }, DOOR = { layer: LAYER.render, color: lin(0x6d7478) }, SHELL = { layer: LAYER.concrete, color: lin(0xd2c4ab) }, SLAB = { layer: LAYER.concrete, color: lin(0x6f7a7d) }, PLANK = { layer: LAYER.boards, color: lin(0x6b4a44) }, POST = { layer: LAYER.boards, color: lin(0x7b7264) }, BLOCK = { layer: LAYER.concrete, color: lin(0xa39178) }, CEMENT = { layer: LAYER.concrete, color: lin(0xa8a498) };
const SASH = 'tall', win = (u0, u1, y0, y1, style = SASH) => ({ u0, u1, y0, y1, style });
const row = (list, wide, y0, y1) => list.map((u) => win(u - wide / 2, u + wide / 2, y0, y1));

// A porch on a front wall that stands at `o`: a small gabled roof with white boards, on walls of the house's stone.
function porch(m, f, o, { u, half = 1.05, out = 1.7, y0, eave, peak, look, cover = SLATES, door = true }) {
  const e = o + out;
  m.wall(f, { u0: u - half, u1: u + half, o: e, y0, top: [[u - half, eave], [u, peak], [u + half, eave]], look, holes: door ? [{ u0: u - 0.42, u1: u + 0.42, y0: y0 + 0.1, y1: Math.min(eave - 0.05, y0 + 2.05), style: 'door', sill: false }] : [win(u - 0.35, u + 0.35, y0 + 0.9, eave - 0.1, 1)] });
  for (const s of [1, -1]) {
    m.flat(f, [[u + s * half, o, y0], [u + s * half, e, y0], [u + s * half, e, eave], [u + s * half, o, eave]], [s, 0, 0], look);
    const x = u + s * (half + 0.18), fall = (peak - eave) / half, y = eave - fall * 0.18;
    m.flat(f, [[u, o, peak + 0.08], [u, e + 0.15, peak + 0.08], [x, e + 0.15, y + 0.08], [x, o, y + 0.08]], [s * fall, 0, 1], cover);
    m.flat(f, [[u, e + 0.16, peak - 0.1], [x, e + 0.16, y - 0.1], [x, e + 0.16, y + 0.1], [u, e + 0.16, peak + 0.1]], [0, 1, 0], LOOK.white);
  }
}

// The long terrace: a stretch under red tiles, one under slate, a lower one at the south end.
function terrace(m) {
  const N = [-1167.2, -5311.9], S = [-1137.9, -5281.8], { f, long } = side(N, S), p = (u) => { const q = f.at(u, 0, 0); return [q[0], q[2]]; }, half = 3.5, foot = 3.6;
  const part = (a, b, eave, ridge, cover, look, ups, y, downs, ends) => house(m, p(b), p(a), half, { y0: foot, eave, ridge, look, cover, verge: 0.06, ends, front: () => [...row(ups.map((u) => u - a), 0.68, y, y + 0.92), ...row(downs.map((u) => u - a), 0.75, 4.75, 5.85)], back: (l) => guess(l, 4.9, 1, [0, 2.4], SASH, 3.4).map((w) => ({ ...w, u0: w.u0 - l, u1: w.u1 - l })) });
  part(0, 17, 8.45, 10.5, TILES, GRANITE, [2.6, 4.7, 7.6, 9.9, 12.4, 15.0], 7.15, [2.6, 7.6, 9.9, 15.0], [[win(-0.4, 0.4, 7.3, 8.3)], []]);
  part(17, 34, 8.15, 10.0, SLATES, GREY, [19, 21.4, 23.7, 26.9, 29.2, 31.5], 7.0, [19, 25.4, 27.6], [[], []]);
  part(34, long, 7.55, 9.1, MOSSY, DUN, [35, 37, 39.3], 6.55, [35.2, 39.8], [[], [win(-1.4, -0.7, 6.5, 7.4)]]);
  for (const [u, eave, peak] of [[22.4, 5.5, 6.55], [31.4, 5.55, 6.75], [37.6, 5.45, 6.4]]) porch(m, f, half, { u, y0: foot, eave, peak, look: GREY, half: 1.25, out: 2.2 });
  for (const [u, y] of [[0.5, 10.5], [8.3, 10.5], [16.6, 10.5], [24.2, 10.0], [33.6, 10.0], [39.0, 9.1]]) m.chimney(f, { u, o: 0, y0: y - 0.5, y1: y + 0.85, l: 1.0, w: 0.72, look: STACK, pots: 1 });
  drain(m, f, 25.3, half, foot, 7.9, LOOK.white); drain(m, f, 16.8, half, foot, 8.2, LOOK.black);
}

// Four low cottages in a row under slate, the roof in three stretches with a white upstand between them.
function cottages(m) {
  const N = [-1075.2, -5234.7], S = [-1090.6, -5212.7], { f, long } = side(N, S), half = 2.7, foot = 3.7, p = (u) => { const q = f.at(u, 0, 0); return [q[0], q[2]]; }, u = (from) => long - from, w = (a, b, y0, y1) => win(u(b), u(a), y0, y1);
  const parts = [[0, u(17.9), 9.0, 10.6, SLATES], [u(17.9), u(8.6), 8.55, 10.45, SLATES], [u(8.6), long, 8.5, 10.25, MOSSY]];
  const holes = [w(24.2, 24.95, 7.7, 8.6), w(20.4, 21.15, 7.7, 8.65), w(15.15, 15.95, 7.55, 8.4), w(13.1, 13.9, 7.5, 8.4), w(10.95, 11.75, 7.55, 8.35), w(6.45, 7.25, 7.3, 8.2), w(4.35, 5.15, 7.35, 8.2), w(2.35, 3.1, 7.3, 8.1)];
  const down = [w(24.2, 25, 5, 6.1), w(20.4, 21.2, 5, 6.1), w(15.1, 15.95, 5, 6.1), w(6.4, 7.25, 5, 6.1), w(2.3, 3.15, 5, 6.1), { ...w(18.6, 19.5, 4.4, 6.4), style: 'door', sill: false }, { ...w(4.4, 5.3, 4.4, 6.4), style: 'door', sill: false }];
  for (const [a, b, eave, ridge, cover] of parts) house(m, p(b), p(a), half, { y0: foot, eave, ridge, look: GREY, cover, verge: 0.05, front: () => [...holes, ...down].filter((h) => h.u0 >= a && h.u1 <= b).map((h) => ({ ...h, u0: h.u0 - a, u1: h.u1 - a })), back: (l) => guess(l, 4.8, 0.95, [0, 2.5], SASH, 4).map((h) => ({ ...h, u0: h.u0 - l, u1: h.u1 - l })), ends: b === long ? [[], []] : [] });
  porch(m, f, half, { u: u(11.4), y0: foot, eave: 6.4, peak: 7.75, look: GREY, half: 1.35, out: 1.9 });
  for (const from of [8.6, 17.9]) for (const s of [1, -1]) m.flat(f, [[u(from) - 0.12, 0, 10.66], [u(from) + 0.12, 0, 10.66], [u(from) + 0.12, s * (half + 0.2), 8.72], [u(from) - 0.12, s * (half + 0.2), 8.72]], [0, s * 0.7, 1], LOOK.white);
  for (const from of [0.4, 8.7, 17.7, 26.3]) m.chimney(f, { u: u(from), o: 0, y0: 9.9, y1: 11.1, l: 0.95, w: 0.62, look: STACK, pots: 1 });
}

// The shop: a red tiled shed end on to the harbour, white boards in its gable over a green sign and a shopfront, a stone corner and a lean-to on its right.
function shop(m) {
  const L = [-1129.4, -5263.2], R = [-1125.0, -5257.3], g = side(L, R), mid = g.long / 2 + 0.05, k = mid, deep = 13.2, foot = 3.2; // the gable, left to right as the harbour sees it
  const eave = 5.95, ridge = 8.1, a = 0, b = g.long;
  m.wall(g.f, { u0: a, u1: b, y0: 6.0, top: [[a, 6.0], [k, ridge], [b, 6.0]], look: BOARD, holes: [{ u0: k - 0.75, u1: k - 0.12, y0: 6.45, y1: 7.5, style: { split: [], vent: [0] } }, { u0: k + 0.12, u1: k + 0.75, y0: 6.45, y1: 7.5, style: { split: [], vent: [0] } }] });
  m.box(g.f, a, k + 2.1, 0, 0.1, 5.55, 6.0, GREEN, { under: true });
  m.wall(g.f, { u0: a, u1: k + 2.1, y0: foot, top: [[a, 5.55], [k + 2.1, 5.55]], look: GREEN, holes: [{ u0: a + 0.25, u1: k - 0.9, y0: 3.95, y1: 5.45, style: { split: [0.5], vent: [0, 0] } }, { u0: k - 0.75, u1: k + 0.85, y0: 3.95, y1: 5.45, style: { split: [0.5], vent: [0, 0] } }, { u0: k + 1.0, u1: k + 1.9, y0: foot + 0.15, y1: 5.45, style: 'door', sill: false }] });
  m.wall(g.f, { u0: k + 2.1, u1: b, o: 0.02, y0: foot, top: [[k + 2.1, 6.0], [b, 6.0]], look: WALLS.granite });
  for (const [u, way] of [[a, -1], [b, 1]]) m.flat(g.f, [[u, 0, foot], [u, -deep, foot], [u, -deep, eave + 0.05], [u, 0, eave + 0.05]], [way, 0, 0], way < 0 ? WALLS.render : WALLS.granite);
  m.wall(g.f.back(0, -deep), { u0: -b, u1: -a, y0: foot, top: [[-b, eave], [-k, ridge], [-a, eave]], look: GRANITE });
  for (const s of [1, -1]) {
    const o = s > 0 ? b : a, x = o + s * 0.25, y = eave - 0.14;
    m.flat(g.f, [[k, 0.3, ridge + 0.1], [k, -deep - 0.1, ridge + 0.1], [x, -deep - 0.1, y + 0.1], [x, 0.3, y + 0.1]], [s * 0.6, 0, 1], TILES);
    m.flat(g.f, [[k, 0.31, ridge - 0.14], [x, 0.31, y - 0.14], [x, 0.31, y + 0.12], [k, 0.31, ridge + 0.12]], [0, 1, 0], LOOK.white);
    m.flat(g.f, [[k, 0.3, ridge], [k, 0, ridge], [x, 0, y], [x, 0.3, y]], [-s * 0.6, 0, -1], LOOK.white);
  }
  if (m.level > 1) m.box(g.f, k - 0.14, k + 0.14, -deep - 0.1, 0.3, ridge + 0.08, ridge + 0.2, LOOK.lichen, { back: true });
  // the lean-to
  m.wall(g.f, { u0: b, u1: b + 2.1, o: -0.5, y0: foot, top: [[b, 5.8], [b + 2.1, 5.15]], look: WALLS.granite }); m.flat(g.f, [[b + 2.1, -0.5, foot], [b + 2.1, -6, foot], [b + 2.1, -6, 5.15], [b + 2.1, -0.5, 5.15]], [1, 0, 0], WALLS.granite); m.flat(g.f, [[b, -6, foot], [b + 2.1, -6, foot], [b + 2.1, -6, 5.15], [b, -6, 5.8]], [0, -1, 0], WALLS.granite);
  m.flat(g.f, [[b, -0.25, 5.95], [b, -6.1, 5.95], [b + 2.35, -6.1, 5.2], [b + 2.35, -0.25, 5.2]], [0.3, 0, 1], TILES); m.box(g.f, b, b + 2.35, -0.26, -0.2, 5.1, 5.24, LOOK.white, { under: true });
}

// The stone house end on to the harbour, a great chimney on its gable, its south roof running down almost to the ground.
function gable(m) {
  const f = new Frame(-1094.5, -5200.8, 14.4, 3.6), long = 14.8, foot = 3.6, top = 10.65, n = [-2.65, 8.15], s = [5.4, 6.25], g = f.across(0, 0, -1), h = f.across(long, 0, 1); // g looks at the harbour, its u from the north to the south
  const hole = (from, to, y0, y1, style = SASH) => win(6.3 - to, 6.3 - from, y0, y1, style); // read from the south end
  m.wall(g, { u0: n[0], u1: s[0], y0: foot, top: [n, [0, top], s], look: GREY, holes: [hole(6.05, 6.8, 7.55, 8.45), hole(6.05, 6.8, 5.2, 6.25), hole(4.3, 4.95, 7.65, 8.05, 1), hole(2.4, 3.1, 5.3, 6.0, 1), hole(6.2, 6.5, 9.55, 9.9, 1)] });
  m.wall(h, { u0: -s[0], u1: -n[0], y0: foot, top: [[-s[0], s[1]], [0, top], [-n[0], n[1]]], look: GREY });
  m.wall(f, { u0: 0, u1: long, o: s[0], y0: foot, top: [[0, s[1]], [long, s[1]]], look: GREY, holes: [win(3, 3.8, 4.6, 5.6), win(9, 9.8, 4.6, 5.6)] });
  m.wall(f.back(0, n[0]), { u0: -long, u1: 0, y0: foot, top: [[-long, n[1]], [0, n[1]]], look: GREY, holes: guess(long, 4.7, 1, [0, 2.5], SASH, 3.6).map((w) => ({ ...w, u0: w.u0 - long, u1: w.u1 - long })) });
  m.roof(f, { u0: -0.03, u1: long + 0.1, ridge: top, front: s, cover: SLATES }); m.roof(f, { u0: -0.03, u1: long + 0.1, ridge: top, back: n, cover: DULL });
  m.chimney(f, { u: 0.36, o: 0, y0: 9.9, y1: 11.75, l: 1.1, w: 0.7, look: STACK, pots: 0 }); m.chimney(f, { u: long - 0.4, o: 0, y0: 9.9, y1: 11.6, l: 1.0, w: 0.7, look: STACK, pots: 1 });
  if (m.level > 1) m.box(g, n[0] + 0.05, n[0] + 0.15, 0, 0.1, foot, 8, LOOK.black, { under: true });
}

// The two-storey cottages south of the harbour.
function pair(m) {
  const S = [-1098.5, -5133.3], N0 = [-1090.5, -5151.1], L0 = Math.hypot(8, 17.8), k = 16.8 / L0, N = [S[0] + 8 * k, S[1] - 17.8 * k], half = 2.6, foot = 4.6, w = (a, b, y0, y1) => win(16.8 - b, 16.8 - a, y0, y1);
  const { f } = house(m, S, N, half, { y0: foot, eave: 9.15, ridge: 11.0, look: GREY, cover: PALE, verge: 0.08, back: (l) => guess(l, 5.8, 1, [0, 2.4], SASH, 3.5).map((h) => ({ ...h, u0: h.u0 - l, u1: h.u1 - l })),
    front: () => [w(2.6, 3.35, 7.9, 8.95), w(5.45, 6.2, 7.95, 8.95), w(9.7, 10.45, 8.15, 9.05), w(13.8, 14.55, 8.15, 9.05), w(2.5, 3.3, 6.05, 7.1), w(6.85, 7.35, 6.1, 7.1), w(9.6, 10.45, 6.5, 7.5), w(13.8, 14.6, 6.5, 7.5)] });
  porch(m, f, half, { u: 16.8 - 11.5, y0: foot, eave: 7.6, peak: 8.1, look: GREY, half: 0.8, out: 1.5, cover: PALE });
  m.wall(f, { u0: 16.8 - 6.7, u1: 16.8 - 3.5, o: half + 1.7, y0: foot, top: [[16.8 - 6.7, 6.9], [16.8 - 3.5, 6.9]], look: GREY });
  for (const [u, s] of [[16.8 - 6.7, -1], [16.8 - 3.5, 1]]) m.flat(f, [[u, half, foot], [u, half + 1.7, foot], [u, half + 1.7, 6.9], [u, half, 7.8]], [s, 0, 0], GREY);
  m.flat(f, [[16.8 - 6.9, half, 7.95], [16.8 - 3.3, half, 7.95], [16.8 - 3.3, half + 1.95, 6.85], [16.8 - 6.9, half + 1.95, 6.85]], [0, 0.5, 1], PALE);
  for (const from of [0.5, 8.5, 16.3]) m.chimney(f, { u: 16.8 - from, o: 0, y0: 10.5, y1: 11.65, l: 0.95, w: 0.65, look: STACK, pots: 1 });
}

// The quay cafe: roughcast walls, an old corrugated roof gone brown with lichen, a low room on its north end.
function cafe(m) {
  const S = [-1302.35, -5283.7], N = [-1306.95, -5292.5], half = 3.25, foot = 2.9, { f, long } = house(m, N, S, half, { y0: foot, eave: 5.5, ridge: 7.35, look: ROUGHCAST, cover: SHEET, verge: 0.18,
    ends: [[win(-2.2, -1.0, 4.0, 5.2, 2)], []] });
  m.box(f, long - 8.7, long - 5.9, half, half + 0.85, 5.1, 5.2, LOOK.lead, { under: true }); m.box(f, long - 5.4, long - 4.4, half, half + 0.05, 3.9, 4.6, GREEN, { under: true });
  m.box(f, long - 2.85, long - 1.15, half, half + 0.05, 3.95, 5.1, LOOK.white, { under: true }); m.box(f, long - 8.1, long - 7.22, half, half + 0.05, 3.1, 5.05, LOOK.white); m.box(f, long - 7.18, long - 6.3, half, half + 0.05, 3.1, 5.05, LOOK.white);
  const o = half - 0.2, b = long + 3.1; // the low room
  m.wall(f, { u0: long, u1: b, o, y0: foot, top: [[long, 5.4], [b, 4.75]], look: ROUGHCAST }); m.box(f, long + 0.12, long + 0.95, o, o + 0.04, 3.05, 5.0, DOOR);
  m.flat(f, [[b, o, foot], [b, -2.4, foot], [b, -2.4, 4.75], [b, o, 4.75]], [1, 0, 0], ROUGHCAST); m.flat(f, [[long, -2.4, foot], [b, -2.4, foot], [b, -2.4, 4.75], [long, -2.4, 5.4]], [0, -1, 0], ROUGHCAST);
  m.flat(f, [[long, o + 0.12, 5.5], [b + 0.12, o + 0.12, 4.83], [b + 0.12, -2.5, 4.83], [long, -2.5, 5.5]], [0.2, 0, 1], CEMENT);
  garden(m); boulders(m, CARN);
}

// The granite the garden runs up to: worn boulders, patched with orange lichen. [x, z, radius, top].
const CARN = [[-1302.4, -5276, 1.25, 3.95], [-1304.3, -5274.7, 1.3, 4], [-1300.6, -5274.7, 1.1, 3.9], [-1302.6, -5273.4, 1.3, 4.2], [-1299.6, -5272.8, 1.1, 4.1], [-1298.4, -5271, 1.4, 4.5], [-1300.9, -5271.2, 1.4, 4.4], [-1296.2, -5270.6, 1.1, 4.6], [-1303.6, -5271.4, 1.5, 4.3], [-1305.8, -5272.6, 1.3, 4]];
export function boulders(m, stones, { under = 1.4, pale = false } = {}) { // each runs down `under` metres or more below its top; pale ones lie clean on sand
  const lichen = lin(0xa8803f), grey = lin(pale ? 0xb9b0a0 : 0x8f8a80), dark = lin(pale ? 0xa39a8a : 0x5f5c55), round = m.level > 1 ? 14 : 4, tall = m.level > 1 ? 7 : 2;
  stones.forEach(([x, z, r, top], n) => {
    const wave = (a, b, c) => Math.sin(a * 2 + n * 1.7) * 0.5 + Math.sin(a * 3 + b * 4 + n * 2.9) * 0.3 + Math.sin(c * 7 + a * 5 + n) * 0.2, square = (a) => 1 / Math.max(Math.abs(Math.cos(a + n)), Math.abs(Math.sin(a + n))) ** 0.75; // granite weathers from blocks, so its corners still show
    const at = (i, k) => { const a = (i / round) * 6.2832, e = Math.min(1.57, (k / tall) * 1.5708), swell = 0.85 * square(a) + 0.18 * wave(a * (k < tall ? 1 : 0), e, k), low = Math.min(top - under, stones === CARN ? 2.4 : 99); return [x + Math.cos(a) * r * swell * Math.cos(e) ** 0.45, low + (top - low) * Math.sin(e) ** 0.55 * (1 + 0.05 * wave(a, e, i) * Math.cos(e)), z + Math.sin(a) * r * swell * Math.cos(e) ** 0.45 * 0.8]; };
    const color = ([px, y, pz]) => { const spot = Math.sin(px * 5.1 + n) * Math.sin(pz * 4.3 + y * 6), t = Math.max(0, Math.min(1, (spot - 0.35) * 3)) * (pale ? 0 : y > top - 0.7 ? 0.4 : 0.1), base = grey.map((v, i) => dark[i] + (v - dark[i]) * Math.min(1, Math.max(0, (y - top + 1.3) / 0.9))); return base.map((v, i) => v + (lichen[i] - v) * t); };
    for (let k = 0; k < tall; k++) for (let i = 0; i < round; i++) {
      const a = at(i, k), b = at(i + 1, k), c = at(i + 1, k + 1), d = at(i, k + 1), look = { layer: LAYER.concrete, color, uv: (p) => [p[0] + p[1] * 0.7, p[2] + p[1] * 0.7] };
      m.mesh.poly([a, d, b], look); if (k < tall - 1) m.mesh.poly([b, d, c], look);
    }
  });
}

// The cafe's garden: a drystone wall with a coping of lichened stones on end, tables of slate on blocks of granite, long plank benches gone from dark red.
function garden(m) {
  const y = 3.17, floor = [[-1308.6, -5281.4], [-1305, -5281.9], [-1299.2, -5285.4], [-1297.9, -5284.4], [-1298.4, -5281], [-1296, -5275.6], [-1294.4, -5272.6], [-1297, -5272.6], [-1301.6, -5276.4], [-1305.4, -5276.4], [-1308.6, -5278]], lid = new Frame(0, 0, 1, 0);
  for (let t = Earcut.triangulate(floor.flat()), i = 0; i < t.length; i += 3) m.flat(lid, [0, 1, 2].map((k) => [...floor[t[i + k]], y]), [0, 0, 1], SHELL);
  floor.forEach((p, i) => { const q = floor[(i + 1) % floor.length], o = side(p, q); m.flat(o.f, [[0, 0, 0.5], [o.long, 0, 0.5], [o.long, 0, y], [0, 0, y]], [0, 1, 0], WALLS.granite); m.flat(o.f, [[0, 0, 0.5], [o.long, 0, 0.5], [o.long, 0, y], [0, 0, y]], [0, -1, 0], WALLS.granite); });
  stoneWall(m.mesh, [[-1298.6, -5283.6, 4.05, 2.9], [-1299.2, -5283.1, 4.05, 2.9], [-1299.3, -5282.2, 4.1, 2.9], [-1298.5, -5280.7, 4.1, 2.9], [-1297.2, -5278.2, 4.1, 2.9], [-1296, -5275.5, 4.15, 2.9], [-1294.6, -5273, 4.2, 2.9]].reverse(), { wide: 0.45, high: [0.1, 0.2], long: [0.2, 0.55], coping: 'stones', both: true, lean: 0.03, seed: 5, swell: 0.03, weed: -9 }, m.level);
  stoneWall(m.mesh, [[-1301.6, -5285.4, 4.0, 2.9], [-1300.5, -5284.9, 4.0, 2.9]].reverse(), { wide: 0.45, high: [0.1, 0.22], long: [0.18, 0.5], coping: 'stones', both: true, lean: 0.02, seed: 9, swell: 0.03, weed: -9 }, m.level);
  if (m.level < 2) return; // the tables and seats are only for close to
  const lie = (x, z, a) => new Frame(x, z, Math.cos(a), Math.sin(a)), put = (x, z, a, l, w) => {
    const f = lie(x, z, a); m.box(f, -l / 2, l / 2, -w / 2, w / 2, y + 0.68, y + 0.75, SLAB, { under: true, back: true });
    for (const s of l > 1.6 ? [-1, 1] : [0]) m.box(f, s * l * 0.3 - 0.24, s * l * 0.3 + 0.24, -0.2, 0.2, y - 0.2, y + 0.68, BLOCK, { back: true });
  };
  const gable = new Frame(-1305, -5281.8, 0.886, -0.463); // seats along the cafe's end wall, a drain between them
  for (const [u0, u1] of [[-0.6, 1.1], [1.9, 5.4]]) { m.box(gable, u0, u1, -0.05, 0.4, y + 0.3, y + 0.37, PLANK, { under: true, back: true }); m.box(gable, u0 + 0.1, u1 - 0.1, 0.02, 0.33, y - 0.2, y + 0.3, BLOCK, { back: true }); }
  put(-1301.2, -5278.9, 1, 1.5, 0.85); put(-1299.7, -5276.7, 1, 1.5, 0.85); put(-1298.3, -5273.8, 1.1, 1.5, 0.85); put(-1305.7, -5277.9, 0.5, 1.5, 0.95); put(-1306.4, -5280, 0.9, 1.7, 1);
  for (const [x, z, a, l] of [[-1298.35, -5278.9, 1.1, 3.2], [-1296.9, -5275.9, 1.13, 3.2]]) {
    const f = lie(x, z, a); for (const o of [-0.17, 0.02]) m.box(f, -l / 2, l / 2, o, o + 0.16, y + 0.4, y + 0.46, PLANK, { under: true, back: true });
    for (const s of [-1, 0, 1]) m.box(f, s * l * 0.4 - 0.14, s * l * 0.4 + 0.14, -0.14, 0.14, y - 0.2, y + 0.4, BLOCK, { back: true });
  }
}

// The stone house above the quay, and the tiled store between it and the cafe, which the map leaves out.
function quayHouse(m) {
  const S = [-1301.4, -5306.8], N = [-1301.5, -5316.4], half = 3.35, foot = 4.0, hole = (u0, u1, y0, y1, style) => win(u0, u1, y0, y1, style);
  const { f, long } = house(m, N, S, half, { y0: foot, eave: 8.65, ridge: 11.1, look: GRANITE, cover: SLATES, verge: 0.06, front: () => [hole(1.75, 2.6, 7.2, 8.3), hole(4.1, 4.95, 7.2, 8.3), hole(6.35, 7.2, 7.2, 8.3), hole(1.5, 2.35, 4.9, 5.95), hole(6.3, 7.3, 4.9, 5.9)], back: (l) => guess(l, 4.9, 1.05, [0, 2.3], SASH, 3.3).map((h) => ({ ...h, u0: h.u0 - l, u1: h.u1 - l })), ends: [[], [win(-0.4, 0.4, 7.2, 8.2)]] });
  porch(m, f, half, { u: 3.9, y0: foot, eave: 6.0, peak: 6.95, look: GRANITE, half: 0.95, out: 1.5 });
  for (const u of [0.4, long - 0.4]) m.chimney(f, { u, o: 0, y0: 10.6, y1: 12.1, l: 1.1, w: 0.72, look: STACK, pots: 1 });
  drain(m, f, 0.12, half, foot, 8.4, LOOK.lead);
  house(m, [-1302.0, -5306.7], [-1301.9, -5299.7], 2.4, { y0: 3.1, eave: 6.15, ridge: 7.7, look: GRANITE, cover: TILES, verge: 0.05, front: () => [hole(3.6, 4.35, 4.55, 5.75, 1)], back: () => [], ends: [] });
  const d = side([-1299.55, -5299.7], [-1299.55, -5306.7]); for (const [u0, u1] of [[2.0, 2.9], [5.05, 5.9], [5.95, 6.8]]) m.box(d.f, u0, u1, 0, 0.06, 3.5, 5.6, LOOK.white);
  plant(m.mesh, Array.from({ length: m.level > 1 ? 12 : 4 }, (_, i) => ['bush', -1294.6 - 0.25 * Math.sin(i * 2.1), -5307 - i * (m.level > 1 ? 0.95 : 3.1), 4.25, m.level > 1 ? 1.75 : 2.6, i]), m.level, true); // the clipped hedge before it
}

// The sea wall from the quay round to the gap below the shop, and from the gap to the slip: [x, z, top, foot]. Listed from the south.
const QUAYSIDE = [[-1251, -5321.0, 4.0, 2.2], [-1258.8, -5319.9, 4.0, 1.9], [-1265.3, -5318.1, 4.0, 1.6], [-1270.6, -5316.0, 3.95, 1.4], [-1275.2, -5314.3, 3.85, 1.3], [-1281.8, -5311.4, 3.7, 1.2], [-1284.0, -5308.0, 3.7, 1.1], [-1286.2, -5305.0, 3.7, 1.0], [-1287.6, -5301, 3.6, 0.8], [-1288.6, -5296, 3.5, 0.5]];
const NORTH = [[-1135.6, -5255.0, 4.5, 1.2], [-1137.2, -5257, 4.5, 1.2], [-1141, -5261, 4.45, 1.2], [-1145, -5264.8, 4.4, 1.2], [-1149, -5268.5, 4.35, 1.2], [-1154, -5273.2, 4.3, 1.2], [-1157.5, -5277, 4.3, 1.2], [-1160.3, -5280, 4.25, 1.3], [-1165.5, -5283.7, 4.15, 1.4], [-1170, -5287, 4.1, 1.5], [-1174.5, -5290.7, 4.1, 1.6], [-1178.5, -5294, 4.1, 1.7], [-1183, -5298, 4.1, 1.8], [-1187, -5301, 4.0, 1.9], [-1190, -5303.5, 3.95, 1.9], [-1195, -5306.7, 3.95, 2.0], [-1199.5, -5309.5, 3.95, 2.0], [-1203, -5311, 3.95, 2.0], [-1209, -5314.3, 4.0, 2.1], [-1214, -5316, 4.0, 2.2], [-1219, -5318, 4.05, 2.3], [-1224, -5319.5, 4.1, 2.4], [-1230, -5321, 4.1, 2.5], [-1251, -5321.0, 4.0, 2.2]];
const SOUTH = [[-1109, -5219, 4.9, 1.3], [-1110.5, -5221.7, 4.9, 1.2], [-1112.5, -5225, 4.85, 1.2], [-1114.8, -5228, 4.8, 1.2], [-1117, -5231.5, 4.8, 1.2], [-1119.5, -5235, 4.75, 1.2], [-1121.5, -5238, 4.7, 1.2], [-1123.5, -5241, 4.65, 1.2], [-1126, -5244.2, 4.6, 1.2], [-1128, -5247.3, 4.55, 1.2], [-1130, -5250, 4.5, 1.2], [-1133.0, -5253.2, 4.5, 1.2]];
for (const line of [QUAYSIDE, NORTH, SOUTH]) line.reverse(); // the water on the right hand
export const SEA_WALLS = [QUAYSIDE, NORTH, SOUTH];

// Old timber posts in the sand in front of the wall, where a photograph from the beach meets the ground.
const POSTS = [[-1173.5, -5287.5], [-1169.3, -5284], [-1164.5, -5280], [-1160.5, -5276], [-1156.5, -5272.5], [-1152.5, -5268.5], [-1148.5, -5264.5], [-1144.6, -5261], [-1139.8, -5256.6], [-1134.6, -5251.6], [-1130.8, -5247.4], [-1127.6, -5243], [-1124.2, -5238.8], [-1120.8, -5234.5], [-1116.4, -5229], [-1111.5, -5220.8]];
function front(m) {
  for (const [i, [x, z]] of POSTS.entries()) { const h = 3.0 + 0.35 * Math.sin(i * 2.7), r = 0.11 + 0.03 * Math.sin(i * 5.1); m.mesh.lathe({ x, z, sides: m.level > 1 ? 7 : 4, rings: [[r * 1.1, 0.8], [r, h - 0.05], [r * 0.7, h], [0.01, h + 0.01]], ...POST }); }
  // the way down to the sand through the gap: a sloping slab along the foot of the wall
  const g = side([-1134.4, -5254.1], [-1129.6, -5248.6]), up = 3.35, low = 1.75; m.flat(g.f, [[-0.6, 0.35, up], [0.6, 0.35, up], [0.6, 1.9, up], [-0.6, 1.9, up]], [0, 0, 1], CEMENT);
  m.flat(g.f, [[0.6, 0.35, up], [6.6, 0.35, low], [6.6, 1.9, low], [0.6, 1.9, up]], [0.2, 0, 1], CEMENT); m.flat(g.f, [[-0.6, 1.9, 1], [6.6, 1.9, 1], [6.6, 1.9, low], [0.6, 1.9, up], [-0.6, 1.9, up]], [0, 1, 0], GREY); m.flat(g.f, [[-0.6, 0.35, 1], [-0.6, 1.9, 1], [-0.6, 1.9, up], [-0.6, 0.35, up]], [-1, 0, 0], GREY);
}

export const NEW_GRIMSBY = {
  232603878: (mesh, level, b, Maker) => { const m = new Maker(mesh, level); terrace(m); stoneWall(mesh, NORTH, { seed: 2, road: 0.85 }, level); },
  232603977: (mesh, level, b, Maker) => { const m = new Maker(mesh, level); cottages(m); stoneWall(mesh, SOUTH, { seed: 3, road: 1.1 }, level); front(m); },
  232603973: (mesh, level, b, Maker) => shop(new Maker(mesh, level)),
  232609994: (mesh, level, b, Maker) => gable(new Maker(mesh, level)),
  232609982: (mesh, level, b, Maker) => pair(new Maker(mesh, level)),
  232619159: (mesh, level, b, Maker) => { cafe(new Maker(mesh, level)); stoneWall(mesh, QUAYSIDE, { seed: 4, coping: 'cement', wide: 0.8, road: 0.17 }, level); },
  232619158: (mesh, level, b, Maker) => quayHouse(new Maker(mesh, level)),
};
