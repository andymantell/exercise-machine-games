// The long terrace at New Grimsby, Tresco: six cottages in three stretches, with porches to the shore road and a low lean-to all along behind.
// Read from P166 (2011), P278 (2015) and P1108, solved together with the laser survey (photo-tools/house). One frame: u along the front from its north corner, o out from the front wall. Metres over mean sea.
// The south end is drawn as in 2011 and 2015, rendered grey; P1108 is later and has it white, with blue windows and a larger porch. Judged: the back's openings downstairs, the north end, the downstairs windows behind hedges and porches.
import { PAINTS, block } from '../kit.js';
import { Frame, LOOK, lin } from '../parts.js';
import { LAYER } from '../textures.js';
import { clippedHedge, plant } from '../garden.js';
import { boulderWall } from '../drywall.js';
import { POINTING, granite } from '../recipes.js';
import own from './own.gen.js';

const of = (layer, hex) => ({ layer: LAYER[layer], color: lin(hex) }), tones = (l) => l.map(lin);
const AT = [-1168.41, -5309.71, 0.6964, 0.7177], L = 41.55, J1 = 16.03, J2 = 33.78, TOP = -2.48, FOOT = 3.2;
const STONE = { tones: tones([0x857c6c, 0x7c7364, 0x8d8474, 0x736b5d, 0x877b68, 0x80786b, 0x928a7a]), look: of('coursed', 0x877d6c), mortar: POINTING.tan, high: [0.2, 0.34], long: [0.28, 0.85], split: 0.35 };
const RENDER = of('render', 0x8d8c88), PALE = of('render', 0x8f8a7e), LINTEL = of('concrete', 0x958a76), SILL = of('concrete', 0x5f5a52), WHITE = PAINTS.white, RUBBLE = of('rubble', 0x8f826c), CAPS = of('concrete', 0x857d6e), LICHEN = of('concrete', 0x96793f), SOOT = of('squared', 0x6d675b), LIME = of('render', 0xaaa9a2);
const SOOTY = tones([0x7a7262, 0x6a6356, 0x847a68, 0x5f594f, 0x8a7a55]);
const TILES = of('pantile', 0x7c4c38), GREY = of('slate', 0x5f6160), OLD = of('slate', 0x67655f), DARK = of('slate', 0x4a4e54), RED = of('pantile', 0x532c24), BLUE = of('render', 0x2f333c), LEAD = of('render', 0x8f9599);
// The three stretches: front eave, ridge, the back eave [o, y], the lean-to's head and foot.
const PARTS = [
  { a: 0, b: J1, eave: 8.36, top: 10.25, back: [-5.3, 8.27], lean: [6.85, 6.0], cover: TILES },
  { a: J1, b: J2, eave: 7.96, top: 9.67, back: [-5.3, 7.7], lean: [6.6, 5.7], cover: GREY },
  { a: J2, b: L, eave: 7.34, top: 8.98, back: [-5.0, 7.1], lean: [6.3, 5.3], cover: OLD },
], REAR = -7.55;
const sash = (u0, u1, y0, y1, more) => ({ u0, u1, y0, y1, style: { split: [], grid: [2, 2] }, make: 'sash', paint: WHITE, frame: 0.08, deep: 0.17, sill: false, ajar: false, ...more });
const UPS = [[[0.3, 1.15], [2.25, 3.1], [4.75, 5.6], [8.5, 9.4], [11.0, 11.9], [13.45, 14.35]], [[17.75, 18.55], [20.25, 21.1], [22.75, 23.6], [26.1, 26.96], [28.6, 29.45], [31.15, 32.0]], [[35.1, 35.95], [36.25, 37.05], [38.65, 39.6]]];
const LOWS = [[[4.7, 5.6], [13.4, 14.35]], [[22.65, 23.6], [31.15, 32.1]], [[38.65, 39.6]]], HEADS = [[7.15, 8.1, 4.95, 6.1], [6.93, 7.85, 4.65, 5.76], [6.46, 7.26, 4.58, 5.76]];
const BEHIND = [[[3.8, 7.3], [12.8, 7.3]], [[21.3, 6.92]], []]; // small windows high in the back wall, over the lean-to: seen far off in P1285, as are the lean-to's dark roof and the stack on the south gable

// A gabled porch: its ridge at u, meeting the wall at `peak`; its roof's edges `half` to each side at `eave`.
function porch(m, f, { u, half, out, peak, eave, look, stone, cover, tiles = BLUE, boards = true, front = [], side = [], other = [], foot = FOOT, flash = LEAD, bare = false }) {
  const w = half - 0.17, fall = (peak - eave) / half, y = (d) => peak - fall * d - 0.05, E = f.across(u + w, 0, 1), s = Math.sign((E.at(1, 0, 0)[0] - E.at(0, 0, 0)[0]) * f.n[0] + (E.at(1, 0, 0)[2] - E.at(0, 0, 0)[2]) * f.n[1]);
  const lay = (g, wall, seed) => (stone ? granite(m, g, wall, 'coursed', { ...STONE, high: [0.2, 0.42], long: [0.3, 0.9], split: 0.5, seed }) : m.wall(g, { ...wall, look }));
  lay(f, { u0: u - w, u1: u + w, o: out, y0: foot, top: [[u - w, y(w)], [u, y(0)], [u + w, y(w)]], holes: front }, 5 + u);
  for (const [way, list] of [[1, side], [-1, other]]) { const g = f.across(u + way * w, 0, way), k = way * s, a = Math.min(0, k * out), b = Math.max(0, k * out); lay(g, { u0: a, u1: b, y0: foot, top: [[a, y(w)], [b, y(w)]], holes: list.map(({ o0, o1, ...h }) => ({ ...h, u0: Math.min(k * o0, k * o1), u1: Math.max(k * o0, k * o1) })) }, 9 + u + way); }
  const o1 = out + (boards ? 0.14 : 0.09), T = 0.06;
  for (const q of [1, -1]) {
    const e = u + q * half; m.flat(f, [[u, 0, peak + T], [u, o1, peak + T], [e, o1, eave + T], [e, 0, eave + T]], [q * fall, 0, 1], cover); m.flat(f, [[u, 0, peak], [u, o1, peak], [e, o1, eave], [e, 0, eave]], [-q * fall, 0, -1], LOOK.black);
    m.flat(f, [[e, 0, eave], [e, o1, eave], [e, o1, eave + T], [e, 0, eave + T]], [q, 0, 0], boards ? WHITE : LOOK.black); m.flat(f, [[u, o1, peak - 0.02], [e, o1, eave - 0.02], [e, o1, eave + T], [u, o1, peak + T]], [0, 1, 0], boards ? WHITE : LOOK.black);
    if (boards) { m.flat(f, [[u, o1 + 0.02, peak - 0.17], [e, o1 + 0.02, eave - 0.15], [e, o1 + 0.02, eave + 0.07], [u, o1 + 0.02, peak + 0.09]], [0, 1, 0], WHITE); if (m.level > 1) m.box(f, Math.min(e, e - q * 0.1), Math.max(e, e - q * 0.1), 0, o1, eave - 0.1, eave + 0.02, WHITE, { under: true }); }
    if (m.level > 1) m.flat(f, [[u, 0.015, peak + T], [e, 0.015, eave + T], [e, 0.015, eave + T + 0.17], [u, 0.015, peak + T + 0.19]], [0, 1, 0], flash); // lead or mortar where the roof meets the wall
  }
  if (tiles && m.level > 1) m.box(f, u - 0.09, u + 0.09, 0, o1 - 0.02, peak + T, peak + T + 0.075, tiles, { back: true });
  if (stone && !bare && m.level > 2) block(m, f, u - 0.75, u + 0.75, out - 0.1, out + 0.045, eave - 0.18, eave + 0.17, LINTEL, { c: 0.03 }); // the long stone over the window
}

// A stack of squared blocks: a sloping slab on it, pots where there are any. Its broad side is across the house.
function stack(m, f, u0, u1, y0, y1, pots, look = SOOT) {
  const o0 = -2.76, o1 = -1.68, q = 0.13; granite(m, f, { u0, u1, o: o1, y0, top: [[u0, y1], [u1, y1]] }, 'squared', { ...(look === SOOT && { tones: SOOTY }), seed: u0, look }); m.box(f, u0, u1, o0, o1 - 0.02, y0, y1, look, { back: true });
  if (!m.level) return; const y = y1 + 0.09, h = y + 0.2, P = [[u0 - q, o1 + q], [u1 + q, o1 + q], [u1 + q, o0 - q], [u0 - q, o0 - q]], C = [[u0 + 0.1, o1 - 0.1], [u1 - 0.1, o1 - 0.1], [u1 - 0.1, o0 + 0.1], [u0 + 0.1, o0 + 0.1]]; m.box(f, u0 - q, u1 + q, o0 - q, o1 + q, y1, y, CAPS, { under: true, back: true });
  P.forEach((p, i) => { const n = (i + 1) % 4; m.flat(f, [[...p, y], [...P[n], y], [...C[n], h], [...C[i], h]], [[0, 1, 1], [1, 0, 1], [0, -1, 1], [-1, 0, 1]][i], CAPS); }); m.flat(f, C.map((c) => [...c, h]), [0, 0, 1], CAPS);
  if (m.level > 1) for (const o of pots) { const [x, , z] = f.at((u0 + u1) / 2, o, 0); m.mesh.lathe({ x, z, sides: m.level > 2 ? 12 : 6, rings: [[0.13, h - 0.02], [0.115, h + 0.2], [0.14, h + 0.22], [0.13, h + 0.27], [0.09, h + 0.27]], ...of('render', 0x9b4a34) }); }
}

function house(m) {
  const f = new Frame(...AT), R = f.back(0, 0), fine = m.level > 1;
  PARTS.forEach((p, i) => {
    const [y0, y1, l0, l1] = HEADS[i], ups = UPS[i].map(([a, b]) => sash(a, b, y0, y1)), lows = LOWS[i].map(([a, b]) => sash(a, b, l0, l1)), holes = [...ups, ...lows], line = (a, b) => [[a, p.eave - 0.03], [b, p.eave - 0.03]], in_ = (a, b) => holes.filter((h) => h.u0 >= a && h.u1 <= b);
    if (i === 0) { m.wall(f, { u0: 0, u1: 6.7, y0: FOOT, top: line(0, 6.7), look: RENDER, holes: in_(0, 6.7) }); granite(m, f, { u0: 6.7, u1: J1, y0: FOOT, top: line(6.7, J1), holes: in_(6.7, J1) }, 'coursed', { ...STONE, seed: 3 }); }
    else if (i === 1) granite(m, f, { u0: p.a, u1: p.b, y0: FOOT, top: line(p.a, p.b), holes }, 'coursed', { ...STONE, seed: 13 }); else m.wall(f, { u0: p.a, u1: p.b, y0: FOOT, top: line(p.a, p.b), look: RENDER, holes });
    if (fine) for (const h of holes) { m.box(f, h.u0 - 0.1, h.u1 + 0.1, -0.15, i === 2 ? 0.08 : 0.05, h.y0 - 0.07, h.y0, i === 2 ? WHITE : SILL, { under: true }); if (m.level > 2 && i < 2 && h.u0 > 6.7 && h.y1 < 7) block(m, f, h.u0 - 0.28, h.u1 + 0.25, -0.1, 0.03, h.y1, h.y1 + 0.3, LINTEL, { c: 0.02 }); }
    // behind: the wall under the eave, the lean-to's wall and its roof
    const [o, e] = p.back, [h0, h1] = p.lean, long = p.b - p.a, n = Math.round(long / 3.4), gap = long / n; m.wall(R, { u0: -p.b, u1: -p.a, o: -o, y0: h0 - 0.4, top: [[-p.b, e - 0.03], [-p.a, e - 0.03]], look: PALE, holes: BEHIND[i].map(([u, y]) => sash(-u - 0.3, -u + 0.3, y, y + 0.5, { style: { split: [0.5] }, make: 'casement', deep: 0.1 })) });
    m.wall(R, { u0: -p.b, u1: -p.a, o: -REAR, y0: FOOT, top: [[-p.b, h1 - 0.03], [-p.a, h1 - 0.03]], look: PALE, holes: Array.from({ length: n }, (_, k) => (k % 2 ? { u0: -p.b + gap * (k + 0.5) - 0.45, u1: -p.b + gap * (k + 0.5) + 0.45, y0: 3.75, y1: h1 - 0.12 - Math.max(0, h1 - 5.95), style: 'door', leaf: 'boards', paint: WHITE, sill: false, deep: 0.1 } : sash(-p.b + gap * (k + 0.5) - 0.45, -p.b + gap * (k + 0.5) + 0.45, 4.5, 5.2))) });
    const r = f.back(0, 0); m.roof(r, { u0: -p.b, u1: -p.a, mid: 5.0, ridge: h0 + (h0 - h1) * (-o - 5.0) / (-REAR + o), front: [-REAR, h1], cover: DARK, eaves: 0.15, spout: LOOK.black, tiles: null });
    // the ends: whole where the next roof is lower
    for (const [u, way] of [[p.a, -1], [p.b, 1]]) {
      if (i && way < 0) continue; const g = f.across(u, 0, way), s = Math.sign((g.at(1, 0, 0)[0] - g.at(0, 0, 0)[0]) * f.n[0] + (g.at(1, 0, 0)[2] - g.at(0, 0, 0)[2]) * f.n[1]), up = way > 0 && i < 2 ? 0.1 : 0.03, top = [[0, p.eave + up], [TOP, p.top + up], [o, e + up]].map(([a, b]) => [s * a, b]).sort((a, b) => a[0] - b[0]), whole = i === 2 || way < 0, wall = { u0: top[0][0], u1: top[2][0], y0: whole ? FOOT : 6.4, top, look: whole && way < 0 ? RENDER : undefined };
      if (way < 0) m.wall(g, wall); else granite(m, g, wall, 'coursed', { ...STONE, seed: 23 + i });
      const l = [[o, h0], [REAR, h1]].map(([a, b]) => [s * a, b - 0.03]).sort((a, b) => a[0] - b[0]); m.wall(g, { u0: l[0][0], u1: l[1][0], y0: FOOT, top: l, look: PALE });
      if (way > 0 && i < 2 && fine) { const nx = PARTS[i + 1]; for (const [a, b, c, d] of [[TOP, nx.top, 0.05, nx.eave - 0.03], [TOP, nx.top, nx.back[0], nx.back[1]]]) m.flat(g, [[s * a, 0.02, b + 0.05], [s * c, 0.02, d + 0.05], [s * c, 0.02, d + 0.2], [s * a, 0.02, b + 0.2]], [0, 1, 0], LIME); // the mortar where the lower roof meets it
        for (const [c, d] of [[0.09, p.eave - 0.06], [o - 0.1, e - 0.06]]) m.flat(f, [[u - 0.3, TOP, p.top + 0.12], [u + 0.03, TOP, p.top + 0.12], [u + 0.03, c, d + 0.12], [u - 0.3, c, d + 0.12]], [0, Math.sign(c - TOP), 1], LINTEL); } // and the flat stones along its head
    }
    m.roof(f, { u0: p.a - (i ? 0 : 0.05), u1: p.b + (i === 2 ? 0.05 : 0), mid: TOP, ridge: p.top, front: [0, p.eave], back: [o, e], cover: p.cover, eaves: 0.06, spout: WHITE, tiles: null });
    if (fine) m.box(f, p.a, p.b, TOP - 0.11, TOP + 0.11, p.top + 0.04, p.top + 0.14, i === 0 ? of('concrete', 0x8a5a3f) : i === 1 ? of('concrete', 0x55534f) : BLUE, { back: true });
  });
  stack(m, f, 0.3, 1.0, 9.9, 10.5, []); stack(m, f, 8.4, 9.1, 9.9, 10.75, [-1.85]); stack(m, f, 16.5, 17.25, 9.0, 10.8, []); stack(m, f, 24.95, 25.6, 9.2, 10.15, [], of('squared', 0x7e7665)); stack(m, f, 33.1, 33.8, 9.2, 10.1, []); stack(m, f, L - 0.62, L - 0.06, 8.5, 9.75, []);
  if (fine) { for (const [u, y] of [[6.65, 8.3], [24.4, 7.9]]) m.pipe(f, u, 0.02, FOOT, y, WHITE); const g = f.across(L, 0, 1), s = Math.sign((g.at(1, 0, 0)[0] - g.at(0, 0, 0)[0]) * f.n[0] + (g.at(1, 0, 0)[2] - g.at(0, 0, 0)[2]) * f.n[1]); m.pipe(g, -s * 0.75, 0.02, FOOT, 7.1, WHITE);
    for (const [u, y0, y1] of [[10.6, 6.2, 8.3], [19.3, 6.2, 7.9], [27.3, 6.6, 7.9]]) m.mesh.bar(f.at(u, 0.02, y0), f.at(u, 0.02, y1), 0.012, LOOK.black, 4); // cables down the stone
    m.mesh.bar(f.at(33.5, -1.6, 10.2), f.at(33.5, -1.6, 10.85), 0.016, LEAD, 4); if (m.level > 2) { m.mesh.bar(f.at(33.5, -1.6, 10.78), f.at(33.5, -2.7, 10.98), 0.01, LEAD, 4); for (let k = 0; k < 9; k++) { const o = -1.62 - k * 0.13, y = 10.78 - (o + 1.6) * 0.18; m.mesh.bar(f.at(33.3, o, y), f.at(33.7, o, y), 0.005, LEAD, 3); } } } // the aerial on the south stack
  const pane = (o0, o1, y0, y1, more) => ({ ...sash(0, 1, y0, y1, { deep: 0.08, frame: 0.09 }), o0, o1, ...more }), door = (o0, o1, y1) => ({ o0, o1, y0: 3.7, y1, style: 'door', leaf: 'glazed', paint: WHITE, frame: WHITE, sill: false, deep: 0.1 });
  porch(m, f, { u: 1.6, half: 1.15, out: 1.41, peak: 6.72, eave: 5.75, look: RENDER, cover: RED, tiles: null, side: [pane(0.2, 1.1, 4.75, 5.66)] });
  porch(m, f, { u: 11.45, half: 1.05, out: 1.35, peak: 6.46, eave: 5.68, stone: true, cover: RED, tiles: null, side: [pane(0.12, 0.9, 4.6, 5.6)], bare: true });
  porch(m, f, { u: 19.85, half: 1.22, out: 1.15, peak: 6.26, eave: 5.42, stone: true, cover: DARK, side: [pane(0.1, 0.85, 4.65, 5.35)] });
  porch(m, f, { u: 28.4, half: 1.87, out: 1.72, peak: 6.52, eave: 5.44, stone: true, cover: DARK, front: [sash(28.34, 29.1, 4.55, 5.19, { deep: 0.12 })], side: [door(0.22, 1.05, 5.36)] });
  porch(m, f, { u: 36.4, half: 1.28, out: 1.49, peak: 6.34, eave: 5.66, look: RENDER, cover: OLD, boards: false, flash: LIME });
  if (fine) { // the old dish leaning by the south porch, rusty in its lower half
    const [x, y, z] = f.at(38.75, 0.6, 4.42), side = [f.t[0], 0, f.t[1]], dir = [f.n[0] * 0.9 + f.t[0] * 0.35, 0.18, f.n[1] * 0.9 + f.t[1] * 0.35], ring = (r, d, n = m.level > 2 ? 24 : 10) => Array.from({ length: n }, (_, i) => { const a = (i / n) * 6.2832; return [x + side[0] * Math.cos(a) * r * 1.12 + dir[0] * d, y + Math.sin(a) * r * 0.93 + dir[1] * d, z + side[2] * Math.cos(a) * r * 1.12 + dir[2] * d]; });
    const look = { ...of('render', 0x6b655d), color: ([, h]) => lin(h < y - 0.1 ? 0x74503a : 0x66625c) }, A = ring(0.38, 0.06), B = ring(0.2, 0); A.forEach((p, i) => { const n = (i + 1) % A.length; for (const q of [[p, A[n], B[n], B[i]], [B[i], B[n], A[n], p]]) m.mesh.poly(q, look); m.mesh.poly([B[i], B[n], [x, y, z]], look); m.mesh.poly([B[n], B[i], [x, y, z]], look); }); m.mesh.bar([x, y - 0.6, z], [x, y - 0.1, z], 0.03, LOOK.black, 6);
  }
}

// Before it: the wall of boulders along the road under its cushions of plants, the clipped hedges and a gate, and the south garden with its path (P166, P278). The plants: tools/scenery/own/grimsbyterrace.json.
const LOOKS = [0x8d8674, 0x9b9483, 0x7d7667, 0xa8a18f, 0x877b64].map((h) => of('concrete', h)), PATH = of('concrete', 0x8f897d), PALES = [0x8f8a72, 0x858069, 0x9a957d].map((h) => of('boards', h));
const SPAN = [[-1, 7.6], [8, 7.0], [16, 6.6], [24, 6.1], [29.0, 5.9]], REST = [[30.6, 5.6], [36, 5.35], [48, 5.1]];
function garden(m) {
  const f = new Frame(...AT), w = (u, o) => { const [x, , z] = f.at(u, o, 0); return [x, z]; }, g = 3.55;
  const rows = own.gardens.terrace, big = rows.filter((r) => r[4] > 1.3 && r[0] !== 'cordyline'); plant(m.mesh, m.level > 1 ? rows : big, m.level); if (!m.level) return;
  const hedge = (line, high, wide, y = g, tint) => clippedHedge(m.mesh, line.map(([u, o]) => [...w(u, o), y]), { high, wide, ...(tint && { tint }) }, m.level), leaf = [0x5d7440, 0x4b6234, 0x6c8349, 0x3f552c];
  hedge([[33.0, 1.1], [32.6, 4.4]], 1.6, 1.1, g, leaf); hedge([[31.9, 4.5], [24.5, 5.0]], 1.25, 0.9, g, leaf);
  if (m.level < 2) return;
  boulderWall(m, f, SPAN.map(([u, o]) => [u, o, 3.3, 4.4]), { looks: LOOKS, side: 1, wide: 0.62, size: 0.5, seed: 4 }); boulderWall(m, f, REST.slice(0, 2).map(([u, o]) => [u, o, 3.3, 4.4]), { looks: LOOKS, side: 1, wide: 0.62, size: 0.5, seed: 8 });
  for (const line of [SPAN, REST]) for (let i = 1; i < line.length; i++) { const [a, b] = [w(...line[i - 1]), w(...line[i])], l = Math.hypot(b[0] - a[0], b[1] - a[1]); m.box(new Frame(a[0], a[1], b[0] - a[0], b[1] - a[1]), 0, l, -0.2, 0.2, 3.2, 4.2, RUBBLE, { back: true }); }
  const A = w(29.35, 5.88), B = w(30.35, 5.68), k = new Frame(A[0], A[1], B[0] - A[0], B[1] - A[1]); for (let i = 0; i < 8; i++) m.box(k, i * 0.125, i * 0.125 + 0.09, -0.012, 0.012, 3.55, 4.55 + 0.03 * (i % 3), PALES[i % 3], { back: true }); for (const y of [3.8, 4.3]) m.box(k, 0, 1, 0.012, 0.045, y, y + 0.08, PALES[1], { under: true, back: true });
  for (const [u, o] of [[29.15, 5.9], [30.6, 5.62]]) { const [x, , z] = f.at(u, o, 0); m.mesh.lathe({ x, z, sides: 7, rings: [[0.3, 3.2], [0.29, 3.9], [0.25, 4.35], [0.3, 4.4], [0.26, 4.62], [0.05, 4.68]], ...LOOKS[0] }); }
  // the south garden: a worn cement path, the seat, a stump
  const WAY = [[34.0, 3.35], [35.2, 3.12], [36.4, 3.0], [37.6, 2.98], [38.8, 3.08], [40, 3.22], [41.2, 3.3], [42.4, 3.28], [43.6, 3.2], [45, 3.18]], y = 3.93, edge = (i, q) => { const [a, b] = [WAY[Math.max(0, i - 1)], WAY[Math.min(WAY.length - 1, i + 1)]], l = Math.hypot(b[0] - a[0], b[1] - a[1]), h = q * (0.25 + 0.05 * Math.sin(i * 2.3)); return [WAY[i][0] - ((b[1] - a[1]) / l) * h, WAY[i][1] + ((b[0] - a[0]) / l) * h, y]; };
  for (let i = 1; i < WAY.length; i++) m.flat(f, [edge(i - 1, -1), edge(i, -1), edge(i, 1), edge(i - 1, 1)], [0, 0, 1], PATH); m.flat(f, [[42.35, 3.1, y], [42.95, 3.1, y], [42.85, 1.9, y], [42.4, 1.9, y]], [0, 0, 1], PATH);
  const turn = Math.atan2(f.n[1], f.n[0]), at = (kind, u, o, v, size, t = 0) => { const [x, z] = w(u, o); return [kind, x, z, v, size, turn + t]; }; plant(m.mesh, [at('seat', 40.0, 0.62, 3.9, 1.5)], m.level, true);
  const [x, z] = w(40.1, 1.95); m.mesh.lathe({ x, z, sides: m.level > 2 ? 18 : 8, rings: [[0.36, 3.8], [0.29, 3.98], [0.25, 4.14], [0.22, 4.2], [0.02, 4.17]], ...of('boards', 0x7a7466) });
  if (m.level > 2) for (let i = 0; i < 17; i++) { const a = i * 0.37, r = 0.4 + 0.1 * Math.sin(i * 2.7), t = 0.26 + 0.03 * Math.sin(i * 4.1); m.mesh.bar([x + Math.cos(a) * r, 3.86, z + Math.sin(a) * r], [x + Math.cos(a + 0.12) * t, 4.2 + 0.06 * Math.sin(i * 3.3), z + Math.sin(a + 0.12) * t], 0.045, of('boards', [0x8d8878, 0x6f6a5e, 0x9a9484][i % 3]), 5); } // its weathered ribs
}

export const GRIMSBY_TERRACE = (m) => { house(m); garden(m); };
