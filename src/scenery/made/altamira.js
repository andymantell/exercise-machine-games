// Altamira, Porthloo (P1514, from the lane under its hedge, the camera solved with the house, within about 2 pixels; P700 from the boat park, P133 from the water; OpenStreetMap 233102093):
// a square granite house on its terrace above the bay: even courses of squared, rock-faced stone, two canted bays of dark red timber one storey on the other, a hipped slate roof on boxed cream eaves
// with no chimney, a roof window standing open, a low slated range at its left, and before it a bank under a creeping hedge with agapanthus gone to seed along the top.
// Not in the photographs, so judged: everything behind (its shape is the survey's: a wing under a gable at the right, a long lean-to, the range), all windows there, and the door.
// u runs along the front from its left corner as seen from the lane, o out to the lane; heights are above mean sea level.
import { clippedHedge, plant } from '../garden.js';
import { PAINTS, ashlar, block, chance, gutter, moulding, outset, shiplap } from '../kit.js';
import { Frame, lin } from '../parts.js';
import { LAYER } from '../textures.js';

const F = new Frame(1023.36, -1421.03, 0.77930, 0.62665), L = 12.26, FOOT = 19.4, SOFFIT = 25.97, EAVE = 26.1, OUT = 0.29, RIDGE = 28.35, MID = -3.45, BACK = -6.9, Z = -12.5, W = 5.95;
const of = (layer, hex) => ({ layer: LAYER[layer], color: lin(hex) }), gloss = (hex, as = 'white', rough) => ({ ...PAINTS[as], color: lin(hex), ...(rough && { door: rough }) });
const STONES = [0x98806a, 0xa18a70, 0x8f7a63, 0xa7927a, 0x957c60, 0x9b8a74, 0x8b765c].map(lin), GRANITE = of('squared', 0xa08763), POINTING = of('concrete', 0xa3967f), SILL = of('concrete', 0xa89778), PLINTH = of('concrete', 0x8b8375);
const RED = gloss(0x4d1a16, 'varnish', 80), DARK = gloss(0x2f1413, 'varnish', 80), CREAM = gloss(0xe6dcc4), WHITE = gloss(0xf0efea), SLATE = of('slate', 0x6c6b70), TILES = of('concrete', 0x77767a), LID = of('concrete', 0x5b4a46), IRON = gloss(0x24272a, 'black', 130), FELT = of('concrete', 0x77787a);
const BLOCKS = { look: GRANITE, mortar: POINTING, tones: STONES, high: [0.25, 0.27], long: [0.28, 0.56], joint: 0.007, rag: 0.012, vary: 0.13, swell: 0.012 };
const sash = (u0, u1, y0, y1, more) => ({ u0, u1, y0, y1, style: { split: [], grid: [1, 2] }, make: 'sash', paint: RED, frame: 0.075, deep: 0.13, ajar: false, sill: false, seed: 12, ...more }); // the seed: panes that show no curtains, as in the photograph
const UP = sash(5.6, 6.68, 24.06, 25.74, { style: { split: [], grid: [2, 2] } }), LOW = sash(5.62, 6.7, 21.47, 22.93);

function bay(m, a) { // two storeys of sashes round three sides, four boards between them, a heavy moulding under the eaves
  const f = F, fine = m.level > 1, near = m.level > 2, D = 0.69, plan = [[a - 0.55, 0], [a, D], [a + 1.29, D], [a + 1.84, 0]], wide = outset(plan, 0.03), SILLS = [[0, 23.79], [0.07, 23.8], [0.075, 23.85], [0.01, 23.875]], FOOTS = [[0, 20.6], [0.055, 20.61], [0.06, 20.67], [0.01, 20.7]];
  for (let k = 1; k < 4; k++) {
    const side = (p) => { const A = f.at(...p[k - 1], 0), B = f.at(...p[k], 0); return [new Frame(A[0], A[2], B[0] - A[0], B[2] - A[2]), Math.hypot(p[k][0] - p[k - 1][0], p[k][1] - p[k - 1][1])]; }, [g, l] = side(plan), [h, n] = side(wide), e = k === 2 ? 0.12 : 0.1;
    m.wall(g, { u0: 0, u1: l, y0: 23.78, top: [[0, 25.7], [l, 25.7]], look: RED, holes: [sash(e, l - e, 23.86, 25.6, { deep: 0.05, frame: 0.06 })] });
    m.wall(h, { u0: 0, u1: n, y0: 20.6, top: [[0, 23.0], [n, 23.0]], look: RED, holes: [sash(e, n - e, 20.69, 22.93, { deep: 0.05, frame: 0.06 })] });
    m.wall(h, { u0: 0, u1: n, y0: 22.98, top: [[0, 23.8], [n, 23.8]], look: RED }); shiplap(m, h, { y0: 22.99, y1: 23.8, span: () => [0, n] }, RED, { high: 0.2025, thick: 0.022, seed: a + k, vary: 0.09 });
    ashlar(m, g, { u0: 0, u1: l, o: -0.02, y0: FOOT, top: [[0, 20.6], [l, 20.6]] }, { ...BLOCKS, seed: 11 + k + Math.round(a) });
  }
  if (fine) { moulding(m, f, plan, SILLS, DARK); moulding(m, f, wide, FOOTS, RED); }
  moulding(m, f, plan, near ? [[0, 25.6], [0.02, 25.62], [0.025, 25.68], [0.06, 25.72], [0.065, 25.77], [0.1, 25.8], [0.105, 25.87], [0.09, 25.885]] : [[0, 25.6], [0.09, 25.78], [0.1, 25.88]], DARK);
  const rim = outset(plan, 0.095); m.flat(f, [...rim.map(([u, o]) => [u, o, 25.885 + (o < 0.1 ? 0.06 : 0)])], [0, 0, 1], LID);
}

function house(m) {
  const f = F, some = m.level > 0.5, fine = m.level > 1, near = m.level > 2, box = (a, b, p, q, y, z, look, more) => m.box(f, a, b, p, q, y, z, look, { under: true, ...more }), R = f.across(L, 0, 1), Q = f.across(0, 0, -1), rear = f.back(0, 0), list = (l) => (some ? l : []);
  // R: its u is -o; Q: its u is o; rear: its u is -u
  ashlar(m, f, { u0: 0, u1: L, y0: FOOT, top: [[0, SOFFIT], [L, SOFFIT]], holes: [UP, LOW] }, { ...BLOCKS, seed: 3 });
  m.box(f, -0.03, 0.9, -0.2, 0.03, FOOT, 20.5, PLINTH); // a cement skirting at the left corner
  ashlar(m, Q, { u0: BACK, u1: 0, y0: FOOT, top: [[BACK, SOFFIT], [0, SOFFIT]] }, { ...BLOCKS, seed: 5 });
  ashlar(m, R, { u0: 0, u1: -Z, y0: FOOT, top: [[0, SOFFIT], [-Z, SOFFIT]], holes: list([sash(8.2, 9.1, 24.1, 25.6), sash(10.6, 11.4, 24.1, 25.6), sash(8.2, 9.1, 21.6, 23.1)]) }, { ...BLOCKS, seed: 7 });
  if (some) { block(m, f, 5.52, 6.8, -0.1, 0.06, 23.93, 24.05, SILL, { c: 0.012 }); block(m, f, 5.54, 6.78, -0.1, 0.06, 21.34, 21.47, SILL, { c: 0.012 }); }
  if (near) for (const [a, b, y, z] of [[5.71, 5.78, 21.55, 22.84], [6.54, 6.61, 21.55, 22.84], [5.78, 6.54, 22.77, 22.84]]) m.flat(f, [[a, -0.118, y], [b, -0.118, y], [b, -0.118, z], [a, -0.118, z]], [0, 1, 0], WHITE); // the lower one has a white window behind the red
  bay(m, 2.1); bay(m, 8.88);
  // boxed eaves, the roof, and the wing's roof running back from the ridge's right end
  const fall = (RIDGE - EAVE) / (OUT - MID), HR = 3.6, WM = L + OUT - HR, side = (RIDGE - EAVE) / HR, meet = EAVE + OUT * fall;
  m.roof(f, { u0: -OUT, u1: L + OUT, mid: MID, ridge: RIDGE, front: [0, meet], back: [BACK, meet], cover: SLATE, eaves: OUT, spout: CREAM, tiles: TILES, hip: { left: 3.5, right: HR } });
  m.roof(R, { u0: -MID, u1: -Z + 0.12, mid: WM - L, ridge: RIDGE + 0.012, front: [0, EAVE + OUT * side + 0.012], back: [W - L, RIDGE - (WM - W) * side + 0.012], cover: SLATE, eaves: OUT, gutter: false, tiles: TILES });
  if (fine) gutter(m, R, 7.2, -Z + 0.1, OUT, EAVE + 0.02, CREAM); else if (some) m.box(R, 7.2, -Z + 0.1, OUT, OUT + 0.1, EAVE - 0.07, EAVE + 0.05, CREAM);
  const ring = [[-OUT, BACK], [-OUT, OUT], [L + OUT, OUT], [L + OUT, Z - 0.1]]; m.flat(f, [[-OUT, 0, SOFFIT], [L + OUT, 0, SOFFIT], [L + OUT, OUT, SOFFIT], [-OUT, OUT, SOFFIT]], [0, 0, -1], CREAM); m.flat(f, [[L, 0, SOFFIT], [L + OUT, 0, SOFFIT], [L + OUT, Z, SOFFIT], [L, Z, SOFFIT]], [0, 0, -1], CREAM); m.flat(f, [[-OUT, 0, SOFFIT], [0, 0, SOFFIT], [0, BACK, SOFFIT], [-OUT, BACK, SOFFIT]], [0, 0, -1], CREAM);
  for (let i = 1; i < 4; i++) { const p = f.at(...ring[i - 1], 0), q = f.at(...ring[i], 0); m.box(new Frame(p[0], p[2], q[0] - p[0], q[2] - p[2]), 0, Math.hypot(q[0] - p[0], q[2] - p[2]), -0.03, 0.012, SOFFIT - 0.04, EAVE + 0.02, CREAM, { under: true }); }
  // the roof window, its light standing open over the slates
  if (some) {
    const y = (o) => EAVE + (OUT - o) * fall, [a, b, p, q] = [5.6, 6.6, -1.95, -3.0]; m.skylight(f, { u0: a, u1: b, mid: MID, ridge: RIDGE, o: OUT, y: EAVE, from: (MID - q) / (MID - OUT), to: (MID - p) / (MID - OUT) });
    if (fine) { const t = [q + 0.02, y(q) + 0.2], s = [p + 0.12, y(p) + 0.4], P = (u, [o, h]) => [u, o, h]; for (const [d, n] of [[0, 1], [-0.05, -1]]) m.flat(f, [P(a, [t[0], t[1] + d]), P(b, [t[0], t[1] + d]), P(b, [s[0], s[1] + d]), P(a, [s[0], s[1] + d])], [0, n * fall, n], IRON); m.flat(f, [P(a, [s[0], s[1] - 0.05]), P(b, [s[0], s[1] - 0.05]), P(b, s), P(a, s)], [0, 1, 0], IRON); for (const u of [a + 0.06, b - 0.06]) m.mesh.bar(f.at(u, p, y(p) + 0.12), f.at(u, s[0] - 0.05, s[1] - 0.04), 0.012, IRON, 5); }
  }
  // behind: the back wall, the wing's gable and side
  m.wall(rear, { u0: -W, u1: 0, o: -BACK, y0: FOOT, top: [[-W, SOFFIT], [0, SOFFIT]], look: GRANITE });
  const gy = (u) => RIDGE - Math.abs(u - WM) * side - 0.05; m.wall(rear, { u0: -L, u1: -W, o: -Z, y0: 20.6, top: [[-L, gy(L)], [-WM, RIDGE - 0.05], [-W, gy(W)]], look: GRANITE, holes: list([sash(-9.6, -8.6, 24.0, 25.5), sash(-8.3, -7.3, 21.9, 23.2), { u0: -11.3, u1: -10.35, y0: 21.45, y1: 23.5, style: 'door', leaf: 'half', paint: RED, deep: 0.13, sill: false }]) });
  const V = f.across(W, 0, -1); m.wall(V, { u0: Z, u1: BACK, y0: FOOT, top: [[Z, gy(W)], [BACK, gy(W)]], look: GRANITE, holes: list([sash(-11.3, -10.4, 24.6, 25.7)]) });
  if (some) for (const s of [1, -1]) { const e = s > 0 ? L + OUT : W - OUT; m.flat(rear, [[-WM, -Z + 0.13, RIDGE - 0.12], [-WM, -Z + 0.13, RIDGE + 0.06], [-e, -Z + 0.13, gy(e) + 0.11], [-e, -Z + 0.13, gy(e) - 0.07]], [0, 1, 0], CREAM); }
  // the lean-to along the back, then the low range at the left under a roof of its own: granite, white boards up its verge, a dark way in beside the house
  const lean = (o) => 25.35 + (o - BACK) * 0.34, N = -12.35; m.flat(f, [[2.1, BACK, lean(BACK)], [W, BACK, lean(BACK)], [W, N - 0.2, lean(N - 0.2)], [2.1, N - 0.2, lean(N - 0.2)]], [0, -0.34, 1], { ...SLATE, whole: true }); m.wall(rear, { u0: -W, u1: 0, o: -N, y0: 20.8, top: [[-W, lean(N) - 0.06], [0, lean(N) - 0.06]], look: GRANITE, holes: list([sash(-5.0, -4.0, 22.2, 23.2, { style: { split: [0.5] }, make: 'casement' })]) });
  const T = 24.45, S = -5.95, E = -12.9, k = 0.435, low = (u) => T - Math.abs(u) * k; for (const [a, b, p, q] of [[-4.25, 0, S + 0.1, -9.6], [-2.6, 0, -9.6, E - 0.1], [0, 2.2, BACK, E - 0.1]]) { const o = a < 0 ? a : b; m.flat(f, [[0, p, T], [0, q, T], [o, q, low(o)], [o, p, low(o)]], [Math.sign(o) * k, 0, 1], { ...SLATE, whole: true }); }
  m.flat(f, [[-6.85, S + 0.05, 22.12], [-4.1, S + 0.05, 22.5], [-4.1, -8.5, 22.5], [-6.85, -8.5, 22.12]], [-0.1, 0, 1], FELT); m.wall(f, { u0: -6.8, u1: -4.0, o: S - 0.02, y0: 20, top: [[-6.8, 22.08], [-4, 22.46]], look: GRANITE }); m.wall(Q, { u0: -8.45, u1: S, o: 6.8, y0: 20, top: [[-8.45, 22.08], [S, 22.08]], look: GRANITE, holes: list([sash(-7.6, -6.8, 21.3, 21.9, { style: { split: [] }, make: 'casement' })]) }); m.wall(rear, { u0: 4, u1: 6.8, o: 8.45, y0: 20.2, top: [[4, 22.46], [6.8, 22.08]], look: GRANITE });
  ashlar(m, f, { u0: -4.1, u1: 0, o: S, y0: 20, top: [[-4.1, low(4.1) - 0.05], [0, T - 0.05]], holes: list([{ u0: -1.45, u1: -0.35, y0: 20.4, y1: 22.6, style: 'door', leaf: 'boards', straps: false, paint: DARK, deep: 0.3, sill: false }]) }, { ...BLOCKS, seed: 9, rag: 0.03, split: 0.3 });
  m.wall(Q, { u0: -9.6, u1: S, o: 4.1, y0: 20, top: [[-9.6, low(4.1) - 0.05], [S, low(4.1) - 0.05]], look: GRANITE }); m.wall(rear, { u0: 2.5, u1: 4.1, o: 9.55, y0: 20.6, top: [[2.5, low(2.5) - 0.05], [4.1, low(4.1) - 0.05]], look: GRANITE }); m.wall(Q, { u0: E, u1: -9.5, o: 2.5, y0: 20.6, top: [[E, low(2.5) - 0.05], [-9.5, low(2.5) - 0.05]], look: GRANITE, holes: list([sash(-11.7, -10.8, 22.2, 23.1, { style: { split: [0.5] }, make: 'casement' })]) });
  m.wall(rear, { u0: -2.2, u1: 2.5, o: -E, y0: 21, top: [[-2.2, low(2.2) - 0.05], [0, T - 0.05], [2.5, low(2.5) - 0.05]], look: GRANITE });
  if (some) for (const [p, g, a, b, o] of [[f, 1, -4.25, 0, S + 0.1], [rear, -1, -2.2, 0, -E + 0.1], [rear, -1, 0, 2.6, -E + 0.1]]) m.flat(p, [[a, o, low(a) - 0.14], [b, o, low(b) - 0.14], [b, o, low(b) + 0.03], [a, o, low(a) + 0.03]], [0, 1, 0], WHITE);
  // a black lamp on a swan's neck out from the left-hand end
  if (fine) { const n = near ? 9 : 4, at = (i) => { const t = i / n; return f.at(-0.02 - 0.42 * t, -0.12, 22.86 + 0.17 * Math.sin(t * 2.6)); }; for (let i = 0; i < n; i++) m.mesh.bar(at(i), at(i + 1), 0.012, IRON, near ? 6 : 4); const [x, y, z] = at(n); m.mesh.lathe({ x, z, sides: near ? 12 : 6, rings: [[0.055, y - 0.2], [0.06, y - 0.1], [0.025, y - 0.03], [0.001, y]], ...IRON }); m.mesh.lathe({ x, z, sides: 8, rings: [[0.001, y - 0.26], [0.04, y - 0.24], [0.045, y - 0.18]], ...gloss(0xd9d6c8, 'white', 60) }); }
}

// The bank over the lane, its face under a close creeping hedge, and what stands along its top.
function garden(m) {
  if (m.level < 1) return; const f = F, fine = m.level > 1, near = m.level > 2, top = [[-10.2, 5.55, 20.5], [-4, 5.4, 20.42], [0, 5.35, 20.38], [3.4, 5.35, 20.2], [7, 5.35, 20.0], [12.7, 5.35, 19.85]], at = (kind, u, o, y, size, turn = u * 3 + o) => { const [x, , z] = f.at(u, o, 0); return [kind, x, z, y, size, turn, 0]; };
  const row = (list, coat) => clippedHedge(m.mesh, list.map(([u, o, y]) => { const [x, , z] = f.at(u, o, 0); return [x, z, y - 2.3]; }), { high: 2.3, wide: 1.3, tint: [0x46502c, 0x5a5438, 0x35432a, 0x6e6246], under: 0x26291a, leaf: 1.35, back: 0.15, coat: near ? coat : 0.17 }, m.level);
  row(top.slice(0, 2), 1.2); row(top.slice(1), 3.2); // ivy and cotoneaster, small in the leaf: closest where the lane passes under the house
  const rows = []; for (let i = 0; i < 26; i++) { const u = 5.1 + i * 0.3 + 0.2 * chance(i * 3.1); rows.push(at('straps', u, 3.9 + 0.75 * chance(i * 5.7), 19.85, 1.1 + 0.3 * chance(i * 2.3))); }
  for (const [u, o, y, s] of [[-3.6, 4.6, 19.95, 0.8], [-2.2, 4.4, 19.95, 0.9], [-0.9, 4.5, 19.9, 0.8], [0.6, 4.2, 19.85, 0.85], [2.0, 4.3, 19.85, 0.7], [3.4, 4.4, 19.8, 0.7]]) rows.push(at('bush', u, o, y, s));
  plant(m.mesh, fine ? rows : rows.filter((_, i) => i % 3 === 0), near ? 3 : 1, true);
  // the seed heads, dry and pale, some leaning out over the lane
  if (!fine) return; const DRY = of('render', 0xb39a78), STALK = of('render', 0x9d9468);
  for (const [u, o, y, r, lean] of [[9.34, 4, 21.35, 0.1, 0.2], [9.1, 4.3, 20.9, 0.09, -0.3], [8.55, 4.1, 21.1, 0.09, 0.1], [10.1, 4.9, 20.42, 0.12, 0.9], [9.2, 4.8, 20.4, 0.08, 0.6], [6.3, 4.1, 21.0, 0.08, -0.2], [7.7, 4.2, 21.2, 0.08, 0.25], [1.82, 4.2, 20.7, 0.09, 0.1], [5.4, 4.4, 20.9, 0.07, -0.3], [11.2, 4.4, 21.0, 0.09, 0.3]]) {
    const c = f.at(u, o, y), foot = f.at(u - lean * 0.5, o - 0.35, 19.85), n = near ? 34 : 8; m.mesh.bar(foot, c, 0.007, STALK, 4);
    for (let i = 0; i < n; i++) { const v = 1 - (1.7 * (i + 0.5)) / n, a = i * 2.39996 + u, e = Math.sqrt(1 - v * v), d = [Math.cos(a) * e, v, Math.sin(a) * e], q = c.map((w, j) => w + d[j] * r), w = near ? 0.0035 : 0.02, s = [-d[2], 0, d[0]]; m.mesh.blade([[c[0] - s[0] * 0.002, c[1], c[2] - s[2] * 0.002], [c[0] + s[0] * 0.002, c[1], c[2] + s[2] * 0.002], [q[0] + s[0] * w * 2.4, q[1], q[2] + s[2] * w * 2.4], [q[0] - s[0] * w * 2.4, q[1], q[2] - s[2] * w * 2.4]], [0, 1, 0], DRY); }
  }
}

export const ALTAMIRA = { 233102093: (mesh, level, b, Maker) => { const m = new Maker(mesh, level); house(m); garden(m); } };
