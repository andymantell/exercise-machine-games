// On the lane behind Green Bay, Bryher: the long low house in its hedges (OpenStreetMap 232451864), the shed under one pale slope by the lane with its open bays (232451863), a garden tunnel behind that (1025182543) and another in the field across the lane (1025182541), the white house with a grey roof, its lean-to and solar panels (232302033), the blue-grey shed beside it (1025182535) and the grey one below (1025182534).
// Read from P94 (from the air to the west), P11 (from the air to the south-east, in evening light), P177 and P81, with the laser survey's roofs; in all of them a metre is 5 to 10 pixels. Heights are metres over mean sea.
// K: the lane shed's open front, u from its south-west end. N: the long low house's side to the west, u from its north end. H: the white house, u from its north gable, o out to the west. D: the blue-grey shed, u from its west end, o to the south. G: the grey shed below, the same way.
// They show: every roof with its steps in colour, the rooflights, the lane shed's posts and white board and its dark back, both tunnels' films and ends, the white house's dark north gable, its white stack and its panels, the white heap and the rust-brown one south of the long house.
// Judged, for no photograph shows it: every window and door and how it is divided, all walls hedges hide, what the panels stand on, what is kept in the open bays. The lane shed's near half is bright blue in P11 and nowhere else: taken here as blue boards.
import { Frame } from '../parts.js';
import { lichen } from '../recipes.js';
import { built, edged, gloss, hexes, of } from '../kit/basics.js';
import { pottedStack } from '../kit/chimneys.js';
import { polytunnel } from '../kit/porches.js';
import { forkedPalm, leafMound, palmMops } from '../kit/planting.js';
import { bulkBag, pallets, sheetedHeap } from '../kit/quayside.js';
import { clearSheets, oldSheets, slatePitch, solarPanels } from '../kit/roofs.js';
import { smallCar } from '../kit/vehicles.js';
import { FAWN_RUBBLE, gabledBlock, openBay, pentBlock } from '../kit/walls.js';
import { casement } from '../kit/windows.js';

const K = new Frame(-2166.22, -4730.01, 0.9167, -0.3997), N = new Frame(-2194.4, -4749.2, 0.1, 0.995), H = new Frame(-2199.1, -4700.2, 0.332, 0.9433), D = new Frame(-2198.3, -4710.1, 0.9424, -0.3345), G = new Frame(-2175.7, -4674.2, 0.9261, -0.3773), box = edged(0.008);
const WHITE = gloss(0xefefeb), BLACK = gloss(0x25272a, 'black'), GREYED = of('boards', 0x8d8b88), LEADEN = gloss(0x6b7077, 'grey'), some = (m, list) => (m.level > 0.5 ? list : []);
const win = (u0, u1, y0, y1, split = [0.5], paint = WHITE) => casement(u0, u1, y0, y1, { split }, { paint, frame: 0.07, deep: 0.1 }), door = (u0, u1, y0, y1, paint, leaf = 'boards') => ({ u0, u1, y0, y1, style: 'door', leaf, paint, frame: paint, sill: false, step: false, straps: false, deep: 0.1 });
const boards = (tones, wide = 0.16) => ({ look: of('boards', tones[0]), boards: { tones, look: of('boards', tones[0]), wide } }), with_ = (w, holes) => ({ ...w, holes });
const sheets = (tones, wide = 1.0, waves = {}) => (m, f, { u0, u1, rows, top, foot, seed = 1 }) => oldSheets(m, f, { u0, u1, rows: rows ?? [top, [(top[0] + foot[0]) / 2, (top[1] + foot[1]) / 2], foot], wide, tones, seed }, { pitch: 0.15, deep: 0.03, ...waves });

// --- the shed by the lane: four lengths of roof, each a hand higher than the last ------------------------------------------------------------
const TARRED = boards([0x5f5a66, 0x56525d, 0x686370, 0x5a5661]), BLUE = boards([0x6f9fc4, 0x6797bd, 0x78a7ca, 0x6f9cbe]), BOARD = gloss(0xe9eae6), POST = { ...gloss(0xe6e7e3), whole: true };
const LENGTHS = [[0, 5.3, 8.33, [0xe9ebec, 0xe2e5e7, 0xeff0f0]], [5.3, 9.2, 8.47, [0xc9cfd6, 0xd3d8dd, 0xbfc6ce]], [9.2, 17.4, 8.64, [0xa9a6a9, 0x9e9ba0, 0xb2afb1, 0xa3a1a6]], [17.4, 20.1, 8.82, [0xd0d4d4, 0xc6cbcc, 0xd9dcdb]]];
const DEEP = 5.0, UP = 1.35, FOOT = 6.0;
function laneShed(m) {
  const fine = m.level > 1, doors = [door(1.3, 2.3, 6.5, 8.15, of('boards', 0x5d8db4)), win(3.3, 4.3, 7.2, 7.95, [0.5])], big = [door(5.9, 8.5, 6.5, 8.25, of('boards', 0x5d8db4))];
  LENGTHS.forEach(([a, b, y, tones], i) => pentBlock(m, K, { u0: a, u1: b, high: [-DEEP, y + UP], low: [0, y], foot: FOOT, over: [i ? 0 : 0.12, i === 3 ? 0.12 : 0, 0.12, 0.22], lay: sheets(tones, 0.95, { hollow: 0.25 }), cover: of('sheet', tones[0]), verge: GREYED, deep: 0.14, under: of('boards', 0x4b4845), seed: 3 + i * 4, walls: { back: TARRED, ...(i === 0 && { left: TARRED }), ...(i === 3 && { right: TARRED }), ...(i < 2 && { front: with_(BLUE, some(m, i ? big : doors)) }) } }));
  if (fine) { m.flat(K, [[17.28, 0.2, 8.66], [17.46, 0.2, 8.68], [17.46, -DEEP - 0.1, 10.11], [17.28, -DEEP - 0.1, 10.09]], [0, 0.26, 1], of('render', 0x3d3f45)); // the dark line before its last length
    clearSheets(m, K, { at: [[18.0, 18.9], [19.05, 19.95]], top: [-DEEP + 0.4, 10.08], foot: [0.1, 8.81], look: of('render', 0xb9c6c6), lift: 0.04, seed: 9 }); }
  // the open half: two dark rooms, white posts before them, a low white board between the posts
  openBay(m, K, { u0: 9.25, u1: 17.35, y0: 6.95, y1: 8.5, o: -0.12, deep: 4.6 }); openBay(m, K, { u0: 17.45, u1: 19.95, y0: 7.15, y1: 8.68, o: -0.12, deep: 4.6 });
  box(m, K, 9.2, 20.1, -0.14, -0.02, FOOT, 7.0, of('concrete', 0x8d877d));
  for (const u of [9.3, 11.1, 12.9, 14.7, 16.3, 17.42]) box(m, K, u - 0.07, u + 0.07, -0.16, 0, FOOT, u > 17 ? 8.75 : 8.56, POST); m.box(K, 19.88, 20.12, -0.22, 0.02, FOOT, 8.78, POST, { back: true });
  m.box(K, 9.2, 17.42, -0.14, 0.0, 8.36, 8.54, BOARD, { back: true, under: true }); m.box(K, 17.42, 20.1, -0.14, 0.0, 8.52, 8.72, BOARD, { back: true, under: true }); m.box(K, 11.1, 17.35, -0.1, -0.05, 6.9, 7.45, BOARD, { back: true });
  if (fine) { pallets(m, K, 10.2, -1.2, 6.97, { high: 6, seed: 3 }); bulkBag(m, K, 18.3, -1.4, 7.17, { seed: 2, turn: 0.3 }); bulkBag(m, K, 19.2, -1.9, 7.17, { seed: 5, turn: 0.9 }); }
}

// A dark car on the drive before it, as in P11
function car(m) { if (m.level > 0.5) smallCar(m, K, 7.9, 4.3, 6.75, { turn: 0.15, look: gloss(0x2b3340, 'navy') }); else m.box(K, 6.1, 9.7, 3.55, 5.05, 6.9, 8.1, of('render', 0x2b3340), { back: true }); }

// --- the tunnels --------------------------------------------------------------------------------------------------------------------------------
const tunnel = (x0, z0, x1, z1, how) => (m) => { const l = Math.hypot(x1 - x0, z1 - z0); polytunnel(m, new Frame(x0, z0, (x1 - x0) / l, (z1 - z0) / l), { u0: 0, u1: l, o: 0, ...how }); };
const fieldTunnel = tunnel(-2139.7, -4729.4, -2132.5, -4709.0, { half: 2.3, y: [6.1, 4.8], high: 2.7, ends: ['open', 'open'], skirt: 0.22, clear: of('render', 0xa9b5ae), seed: 3 }), laneTunnel = tunnel(-2164.65, -4754.15, -2162.85, -4741.65, { half: 2.25, y: [8.9, 7.9], high: 2.5, ends: ['shut', 'open'], door: [0.55, 1.75], beds: [], seed: 5 });

// --- the long low house -----------------------------------------------------------------------------------------------------------------------
const TIRED = [0x8f8a85, 0x86817d, 0x98938d, 0x8b8682], CREAM = of('render', 0xe4e2da);
function longHouse(m) {
  const W = [0.13, 11.75], E = [-6.5, 11.85], R = [-3.35, 12.7], face = (holes) => ({ look: CREAM, holes: some(m, holes) });
  gabledBlock(m, N, { u0: 0, u1: 11.9, ridge: R, front: { o: 0, eave: W }, back: { o: -6.35, eave: E }, foot: 7.2, cover: of('sheet', TIRED[0]), lay: sheets(TIRED, 1.05), crest: of('concrete', 0x8c8781), over: [0.14, 0.14], barge: { look: of('boards', 0xd9d8d2), high: 0.15 }, fascia: of('boards', 0xd9d8d2), spout: BLACK, seed: 41, walls: {
    front: face([win(1.0, 2.3, 10.35, 11.3), win(3.7, 4.6, 10.35, 11.3), win(6.5, 7.8, 10.35, 11.3), win(9.6, 10.8, 10.35, 11.3)]), back: face([win(1.2, 2.4, 10.1, 11.2), door(4.0, 4.9, 9.2, 11.3, of('boards', 0x5f7480), 'half'), win(6.0, 7.5, 10.1, 11.2), win(9.0, 10.3, 10.1, 11.2)]), left: face([win(-3.9, -2.8, 10.55, 11.55)]), right: face([win(-4.2, -2.5, 9.3, 11.4, [0.5])]) } });
  if (m.level > 0.5) for (const [S, us, p, q] of [[W, [2.6, 5.5, 9.55], 0.38, 0.74], [E, [2.9, 5.2, 7.6, 10.7], 0.3, 0.66]]) { const at = (t) => [R[0] + (S[0] - R[0]) * t, R[1] + (S[1] - R[1]) * t], spots = us.map((u) => [u - 0.5, u + 0.5]); // lengths of clear sheet let into it, white with age
    if (m.level > 1) clearSheets(m, N, { at: spots, top: at(p), foot: at(q), look: of('render', 0xe3e8e8), lift: 0.05, vary: 0.05, seed: 7 }); else for (const [a, b] of spots) m.flat(N, [[a, ...at(p)], [b, ...at(p)], [b, ...at(q)], [a, ...at(q)]].map(([u, o, y]) => [u, o, y + 0.08]), [0, Math.sign(S[0] - R[0]) * 0.27, 1], of('render', 0xe3e8e8)); }
}
// South of it, in the open corner of the hedges: something under white sheet and a rust-brown heap
function heaps(m) {
  if (m.level < 0.5) return; const at = (x, z) => { const [a, b] = [x - N.x, z - N.z]; return [a * N.t[0] + b * N.t[1], a * N.n[0] + b * N.n[1]]; };
  sheetedHeap(m, N, ...at(-2184.4, -4731.6), 7.25, { l: 1.5, w: 1.1, high: 1.1, turn: 0.4, look: of('render', 0xe8e9e6), seed: 3 }); for (const [x, z, l, w, h, t, n] of [[-2183.2, -4729.9, 2.3, 1.5, 0.75, 1.2, 4], [-2181.4, -4729.0, 1.9, 1.3, 0.6, 0.5, 6]]) sheetedHeap(m, N, ...at(x, z), 7.05, { l, w, high: h, turn: t, look: of('render', 0x7a4331), seed: n });
}

// --- the white house with a grey roof -----------------------------------------------------------------------------------------------------------
const STONE = { ...FAWN_RUBBLE, tones: hexes([0x75726f, 0x6b6967, 0x817d78, 0x625f5f, 0x7a756f, 0x878179]), mortar: of('concrete', 0x716e6a), far: of('rubble', 0x73706c) };
const SLATE = (slate, growth = [0x9c9d96, 0xa7a396]) => ({ slate, growth }), NORTH = SLATE([0x6a6d7b, 0x636673, 0x727582, 0x676a77]), PALE = SLATE([0x94979c, 0x8c9096, 0x9da0a3, 0x909499]), BROWN = SLATE([0x958a81, 0x8c8178, 0x9e9389, 0x91867c]), LOW = SLATE([0x888c98, 0x808490, 0x9195a0, 0x848894]);
const grown = (all, seed) => lichen({ ridge: 0.08, all, seed }), laid = (kind, seed) => ({ ...kind, wide: 0.28, gauge: 0.21, vary: 0.08, grown: grown(0.05, seed) });
function whiteHouse(m) {
  const a = 1.9, b = 16.8, S = 21.0, R = [-6.6, 10.0], W = { o: -3.82, eave: [-3.68, 7.95] }, E = { o: -9.14, eave: [-9.3, 8.15] }, foot = 3.5, face = (holes) => ({ look: of('render', 0xe6e5df), holes: some(m, holes) }), rim = { look: of('boards', 0xb7b6b1), high: 0.13 };
  const east = [win(3.0, 4.0, 6.4, 7.6), win(5.6, 6.6, 6.4, 7.6), win(8.2, 9.3, 6.4, 7.6), win(14.3, 15.5, 6.4, 7.6)], main = (u0, u1, k, seed, walls, over) => gabledBlock(m, H, { u0, u1, ridge: R, front: W, back: E, foot, cover: of('slate', k.slate[0]), slates: laid(k, seed), crest: of('concrete', 0x8b8c8e), over, barge: rim, fascia: of('boards', 0xb7b6b1), spout: BLACK, seed, walls });
  const part = (p, q) => ({ front: face([]), back: face(east.filter((h) => h.u0 > p && h.u1 < q)) });
  main(a, 7.5, NORTH, 51, { ...part(a, 7.5), left: { worn: STONE, holes: some(m, [win(-7.1, -6.1, 8.3, 9.1, [])]) } }, [0.1, 0]); main(7.5, b, PALE, 55, { ...part(7.5, b), right: face([]) }, [0, 0.1]);
  // the lower end to the south, and the panels on the low roof before it
  gabledBlock(m, H, { u0: b, u1: S, ridge: [-6.7, 8.65], front: { o: -3.1, eave: [-2.98, 6.75] }, back: { o: -8.75, eave: [-8.9, 7.5] }, foot, cover: of('slate', BROWN.slate[0]), slates: laid(BROWN, 59), crest: of('concrete', 0xa09890), over: [0, 0.1], barge: rim, fascia: of('boards', 0xb7b6b1), spout: BLACK, seed: 59, walls: { front: face([]), back: face([win(18.1, 19.3, 5.6, 6.9)]), right: face([win(-7.6, -6.0, 5.1, 6.9), win(-4.9, -4.0, 5.3, 6.3)]) } });
  pentBlock(m, H, { u0: 17.15, u1: 20.95, high: [-3.1, 6.78], low: [-1.0, 5.44], foot, over: [0.06, 0.06, 0, 0.12], cover: of('felt', 0x4d5157), verge: LEADEN, deep: 0.12, seed: 61, walls: { front: with_(boards([0x8f8a83, 0x857f79, 0x99948c]), some(m, [win(18.2, 19.6, 4.6, 5.25)])), left: boards([0x8f8a83, 0x857f79, 0x99948c]), right: boards([0x8f8a83, 0x857f79, 0x99948c]) } });
  for (const [u0, u1, n, c] of [[17.2, 19.7, 2, 0x1a2340], [19.72, 20.9, 1, 0x1f3a47]]) solarPanels(m, H, { u0, u1, top: [-2.95, 6.72], foot: [-0.95, 5.44], across: n, down: 1, cells: gloss(c, 'navy', 70) });
  // the low part along its west side: white sheets to the north, standing out past the gable, grey slates on
  const low = (u0, u1, more) => pentBlock(m, H, { u0, u1, high: [-3.82, 7.84], low: [-0.62, 6.4], foot, deep: 0.13, ...more });
  low(0, 3.2, { over: [0.1, 0, 0, 0.14], lay: sheets([0xeceeed, 0xe5e8e8, 0xf1f2f0], 1.0), cover: of('sheet', 0xeceeed), verge: WHITE, seed: 63, walls: { front: face([win(0.8, 2.0, 5.3, 6.15)]), left: face([door(-2.9, -2.0, 4.9, 6.85, of('boards', 0x6b7b82))]), back: face([]) } });
  low(3.2, b, { over: [0, 0.05, 0, 0.14], lay: (m2, f, { u0, u1, rows: [p, q] }) => slatePitch(m2, f, { u0, u1, top: p, foot: q, kind: LOW, grown: grown(0.05, 65), seed: 65, wide: 0.28, gauge: 0.21, fascia: GREYED, spout: BLACK }), cover: of('slate', LOW.slate[0]), verge: GREYED, seed: 67, walls: { front: face([win(4.4, 5.6, 5.1, 6.1), win(7.4, 8.9, 5.1, 6.1, [0.33, 0.67]), door(10.3, 11.2, 4.2, 6.15, of('boards', 0x6b7b82), 'half'), win(12.6, 14.0, 5.0, 6.05)]), right: face([]) } });
  // the porch to the east
  pentBlock(m, H, { u0: 10.3, u1: 13.3, high: [-9.14, 7.85], low: [-10.7, 7.05], foot, over: [0.08, 0.08, 0, 0.12], lay: (m2, f, { u0, u1, rows: [p, q] }) => { const g = f.back(0, 0); slatePitch(m2, g, { u0: -u1, u1: -u0, top: [-p[0], p[1]], foot: [-q[0], q[1]], kind: PALE, grown: grown(0.04, 69), seed: 69, wide: 0.28, gauge: 0.21, fascia: WHITE, spout: BLACK }); }, cover: of('slate', PALE.slate[0]), verge: WHITE, deep: 0.13, seed: 71, walls: { back: face([door(11.3, 12.2, 4.95, 6.85, of('boards', 0x6b7b82), 'half')]), left: face([win(-10.3, -9.6, 5.9, 6.8, [])]), right: face([win(-10.3, -9.6, 5.9, 6.8, [])]) } });
  pottedStack(m, H, { u0: 16.15, u1: 16.75, o0: -7.0, o1: -6.2, foot: 8.6, top: 10.85, look: of('render', 0xe9e8e2), pots: 2, high: 0.3, clay: of('render', 0xd9d2c4) });
}

// Its garden, as P94 has it: cabbage palms at the south end, pale and spiky before the panels and darker behind, and pink and purple shrubs off its north-east corner
const at = (f, x, z) => { const [a, b] = [x - f.x, z - f.z]; return [a * f.t[0] + b * f.t[1], a * f.n[0] + b * f.n[1]]; };
const PALMS = [[-2195.6, -4680.2, 4.3, 2.5, 1], [-2194.6, -4677.3, 4.2, 3.1, 1], [-2192.0, -4680.4, 4.3, 2.3, 1], [-2190.2, -4676.0, 4.1, 3.3, 1], [-2188.0, -4678.4, 4.2, 3.0, 0], [-2181.6, -4676.2, 3.9, 3.6, 0], [-2179.6, -4673.2, 3.6, 3.2, 0], [-2183.6, -4673.6, 3.7, 2.8, 0]], SHRUBS = [[-2180.3, -4702.0, 1.3, 2.0, 0], [-2182.2, -4700.9, 1.2, 1.7, 1], [-2184.6, -4701.6, 1.1, 1.5, 0], [-2175.3, -4698.3, 1.2, 1.9, 1], [-2178.0, -4700.0, 1.0, 1.4, 0]];
const ROSY = [[0x8a5a66, 0x7a4c5a, 0x9b6a74, 0x6a4a50], [0x6e4358, 0x5f3a4e, 0x7f5266, 0x57424a]].map((k) => k.map((c) => of('render', c)));
const DUSKY = [0x5d4046, 0x54393f, 0x694a4d].map((c) => of('render', c));
function garden(m) {
  if (m.level < 0.5) return;
  PALMS.forEach(([x, z, y, h, pale], i) => { const [u, o] = at(H, x, z), a = i * 1.7, r = 0.55, heads = [0, 1, 2].map((k) => [u + r * Math.cos(a + k * 2.1), o + r * Math.sin(a + k * 2.1), y + h - k * 0.45, 1.8 - k * 0.2]); // from further off each head is a ball of leaves
    if (m.level < 1) { palmMops(m, heads.map(([p, q, v, w]) => { const [X, , Z] = H.at(p, q, 0); return [X, Z, v, w * 1.2]; }), 5); return; }
    if (m.level > 2) forkedPalm(m, H, { at: [u, o], foot: y - 0.2, fork: y + h * 0.45, r: 0.1, kind: pale ? 'saltcrown' : 'darkcrown', heads }); else { if (m.level > 1) m.mesh.bar([x, y - 0.2, z], [x, y + h * 0.6, z], 0.1, of('concrete', 0x7a6b59), 5); palmMops(m, heads.map(([p, q, v, w]) => { const [X, , Z] = H.at(p, q, 0); return [X, Z, v, w]; }), 40); } });
  SHRUBS.forEach(([x, z, r, h, k], i) => leafMound(m, [x, z, 5.4], r, h, { looks: ROSY[k], many: m.level < 1 ? 60 : 1300, size: 0.075, loose: 1.6, crown: 1, inside: of('render', 0x3d2a30), afar: DUSKY, seed: i + 3 }));
}

// --- the two grey sheds -----------------------------------------------------------------------------------------------------------------------
const STEEL = [0x74849a, 0x6c7c92, 0x7c8ba0, 0x708096], ASH = boards([0x8a8880, 0x807e77, 0x949188, 0x868279]), DARK = [0x6d6a76, 0x65626e, 0x75727d, 0x6a6672], SUNNY = [0xb9b6b2, 0xafacaa, 0xc2bfba, 0xb4b0ad];
function blueShed(m) {
  pentBlock(m, D, { u0: 0, u1: 12, high: [-3.5, 8.62], low: [0.65, 7.48], foot: 4.9, over: [0.1, 0.1, 0.12, 0.14], lay: sheets(STEEL, 1.0), cover: of('sheet', STEEL[0]), verge: of('boards', 0x8b939c), deep: 0.13, seed: 81, walls: { front: with_(ASH, some(m, [win(2.0, 3.2, 6.3, 7.1), win(7.5, 8.7, 6.3, 7.1)])), back: with_(ASH, some(m, [door(7.4, 10.0, 6.4, 8.3, of('boards', 0x6d7278)), door(4.6, 5.5, 6.5, 8.3, of('boards', 0x6d7278))])), left: ASH, right: ASH } });
}
function greyShed(m) {
  const face = (holes) => ({ look: of('render', 0xb4b0a8), holes: some(m, holes) }), rim = of('boards', 0xd5d4cf);
  gabledBlock(m, G, { u0: 0.3, u1: 12.9, ridge: [3.5, 6.5], front: { o: 6.3, eave: [6.45, 5.2] }, back: { o: 0.8, eave: [0.65, 5.22] }, foot: 2.3, cover: of('sheet', DARK[0]), lay: (m2, f, w) => sheets(w.foot[0] > w.top[0] ? SUNNY : DARK, 1.05)(m2, f, w), crest: of('concrete', 0xc9c6c1), over: [0.12, 0.12], barge: { look: rim, high: 0.14 }, fascia: rim, spout: null, seed: 91, walls: { front: face([win(1.6, 2.8, 4.0, 4.95), win(4.6, 5.8, 4.0, 4.95), door(11.2, 12.1, 3.1, 5.05, of('boards', 0x6f7c72))]), back: face([win(3.0, 4.2, 4.1, 4.95), win(8.6, 9.8, 4.1, 4.95)]), left: face([door(2.3, 4.5, 3.25, 5.4, of('boards', 0x6f7c72))]), right: face([win(3.0, 4.1, 4.3, 5.3)]) } });
  pentBlock(m, G, { u0: 7.65, u1: 10.3, high: [6.3, 5.14], low: [7.55, 4.72], foot: 2.3, over: [0.08, 0.08, 0, 0.1], lay: sheets(SUNNY, 0.9), cover: of('sheet', SUNNY[0]), verge: rim, deep: 0.12, seed: 95, walls: { front: face([door(8.5, 9.4, 3.05, 4.65, of('boards', 0x6f7c72))]), left: face([]), right: face([]) } });
}

export const BRYHER_LONG_LOW_HOUSE = { 232451863: built(laneShed, car), 232451864: built(longHouse, heaps), 1025182541: built(fieldTunnel), 1025182543: built(laneTunnel), 232302033: built(whiteHouse, garden), 1025182535: built(blueShed), 1025182534: built(greyShed) };
