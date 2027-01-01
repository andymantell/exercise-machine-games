// The kit close to: windows, doors, chimneys, porches, gutters and ridge tiles made joint by joint, for any building. parts.js hands over to it at level 3
// (FINE in squares.js), so whatever a photograph gave a building, by hand (made/) or by numbers (fronts.json), gets these near by at no cost in files.
// No two need be alike: sizes, lights, bars and colours come from the building, and small things (which light stands ajar, how old the paint is) from its seed.
// docs/building-kit.md lists every part. All sizes are metres, in a Frame: u along the wall, o out of it, y up. No three.js.
import { lin } from './looks.js';
import { LAYER } from './textures.js';

export const PAINT = 8; // kind of opening in material.js: smooth paint, no stone. Its door byte is how rough it is, of 255
const paint = (hex, rough = 0.42) => ({ layer: LAYER.render, color: lin(hex), open: PAINT, door: Math.round(rough * 255) });
export const PAINTS = { white: paint(0xf1efe8), cream: paint(0xe9dfc4), blue: paint(0x34588a), navy: paint(0x24344f), green: paint(0x2f5a44), sage: paint(0x8fa38c), red: paint(0x8d2f28), grey: paint(0x8b9296), brown: paint(0x5c3c28), black: paint(0x1d1d1e, 0.35), varnish: paint(0x8a5a30, 0.3) };
const DARK = paint(0x0b0b0c, 0.95), IRON = paint(0x1a1a1b, 0.5), BRASS = paint(0xa88a45, 0.25), LEAD = paint(0x858a90, 0.7), CLAY = [0xa5603f, 0x9a5c48, 0xb77a50, 0xc9ab80].map((c) => paint(c, 0.9)), STONE = { layer: LAYER.concrete, color: lin(0xb9ad98) };
const GLASS = { layer: LAYER.render, color: lin(0xffffff), open: 7 };
export const HALL = 90; // the seed of a door's glass, one that never lights after dark (scenery/windows.js), as few leave the light on in the porch
const DOORS = ['blue', 'green', 'white', 'grey', 'navy', 'red', 'sage', 'varnish'];

export const chance = (n) => { const s = Math.sin(n * 12.9898 + 4.1) * 43758.5453; return s - Math.floor(s); };
const seedOf = (f, u, y) => Math.round((f.x + f.t[0] * u) * 10) * 0.37 + Math.round((f.z + f.t[1] * u) * 10) * 0.73 + Math.round(y * 10) * 1.9; // the same window always has the same luck
const same = (p) => p;

// A block with its edges taken off, `c` wide. way: moves a point (u, o, y), for things that lean or turn. back: a face behind too.
export function block(m, f, u0, u1, o0, o1, y0, y1, look, { c = 0.004, back = false, way = same } = {}) {
  c = Math.min(c, (u1 - u0) * 0.3, (y1 - y0) * 0.3, (o1 - o0) * 0.6); if (!(c > 0)) return;
  const p = (u, o, y) => way([u, o, y]), q = (pts, out) => m.flat(f, pts.map((v) => p(...v)), out, look), a = u0 + c, b = u1 - c, d = y0 + c, e = y1 - c, g = o1 - c;
  if (m.level < 3) { q([[u0, o1, y0], [u1, o1, y0], [u1, o1, y1], [u0, o1, y1]], [0, 1, 0]); for (const [s, x] of [[-1, u0], [1, u1]]) q([[x, o0, y0], [x, o1, y0], [x, o1, y1], [x, o0, y1]], [s, 0, 0]); if (m.level > 1) for (const [s, y] of [[-1, y0], [1, y1]]) q([[u0, o0, y], [u1, o0, y], [u1, o1, y], [u0, o1, y]], [0, 0, s]); if (back) q([[u0, o0, y0], [u1, o0, y0], [u1, o0, y1], [u0, o0, y1]], [0, -1, 0]); return; } // from further off
  q([[a, o1, d], [b, o1, d], [b, o1, e], [a, o1, e]], [0, 1, 0]);
  q([[u0, o0, d], [u0, g, d], [u0, g, e], [u0, o0, e]], [-1, 0, 0]); q([[u1, o0, d], [u1, g, d], [u1, g, e], [u1, o0, e]], [1, 0, 0]);
  q([[a, o0, y1], [b, o0, y1], [b, g, y1], [a, g, y1]], [0, 0, 1]); q([[a, o0, y0], [b, o0, y0], [b, g, y0], [a, g, y0]], [0, 0, -1]);
  q([[u0, g, d], [a, o1, d], [a, o1, e], [u0, g, e]], [-1, 1, 0]); q([[u1, g, d], [b, o1, d], [b, o1, e], [u1, g, e]], [1, 1, 0]);
  q([[a, g, y1], [b, g, y1], [b, o1, e], [a, o1, e]], [0, 1, 1]); q([[a, g, y0], [b, g, y0], [b, o1, d], [a, o1, d]], [0, 1, -1]);
  for (const [s, x, i] of [[-1, u0, a], [1, u1, b]]) for (const [t, y, j] of [[-1, y0, d], [1, y1, e]]) { q([[x, o0, j], [x, g, j], [i, g, y], [i, o0, y]], [s, 0, t]); q([[x, g, j], [i, o1, j], [i, g, y]], [s, 1, t]); }
  if (back) q([[u0, o0, d], [u0, o0, e], [a, o0, y1], [b, o0, y1], [u1, o0, e], [u1, o0, d], [b, o0, y0], [a, o0, y0]], [0, -1, 0]);
}

const NET = [0xaeb0aa, 0xbabcb5].map((c) => ({ layer: LAYER.render, color: lin(c) })); // lace as it looks through the glass
const LEAN = (y1, out) => ([u, o, y]) => [u, o + (y1 - y) * out, y]; // hung at its top, y1, and pushed out
const SWING = (u0, turn) => ([u, o, y]) => [u0 + (u - u0) * Math.cos(turn), o + Math.abs(u - u0) * Math.sin(turn), y]; // hinged at its side, u0

// One light: a frame of `bar` round its glass, with small bars. all: the whole window, so that its curtains hang right across every light of it.
function light(m, f, u0, u1, o, y0, y1, look, all, { bar = 0.045, thick = 0.04, grid = [1, 1], way = same, foot = 1.35, net = false } = {}) {
  if (u1 - u0 < bar * 2.2 || y1 - y0 < bar * 2.5) return;
  const b = (a, z, p, q, t = thick, c = 0.004) => block(m, f, a, z, o, o + t, p, q, look, { way, c }), i = u0 + bar, j = u1 - bar, k = y0 + bar * foot, l = y1 - bar, w = 0.011;
  b(u0, i, y0, y1); b(j, u1, y0, y1); b(i, j, y0, k); b(i, j, l, y1);
  for (let n = 1; n < grid[0]; n++) { const c = i + ((j - i) * n) / grid[0]; b(c - w, c + w, k, l, thick * 0.85, 0.006); }
  for (let n = 1; n < grid[1]; n++) { const c = k + ((l - k) * n) / grid[1]; b(i, j, c - w, c + w, thick * 0.8, 0.006); }
  const g = o + thick * 0.4, pts = [[i, g, k], [j, g, k], [j, g, l], [i, g, l]], at = new Map(pts.map((p) => [f.at(...way(p)).join(), [p[0] - all.u0, p[2] - all.y0]]));
  m.flat(f, pts.map(way), [0, 1, 0], { ...GLASS, seed: all.seed, face: all.bare ? [0.6, 1] : [all.u1 - all.u0, all.y1 - all.y0], uv: all.bare ? () => [0.3, 0] : (p) => at.get(p.join()) });
  if (net && m.level > 1) { // a net curtain in folds, close behind the glass
    const N = m.level > 2 ? 2 * Math.round((j - i) / 0.075) : 1, u = (k) => i + ((j - i) * k) / N, d = (k) => g + (k % 2 ? 0.009 : 0.003);
    for (let q = 0; q < N; q++) m.flat(f, [[u(q), d(q), k], [u(q + 1), d(q + 1), k], [u(q + 1), d(q + 1), l], [u(q), d(q), l]], [0, 1, 0], (Array.isArray(net) ? net : NET)[q % 2]);
  }
}

// A window in the hole u0..u1, y0..y1, its back at o. style: as Maker.window has them. make: 'sash' or 'casement', or by its shape. ajar: whether one of its lights may stand open, or the number of the one that does.
export function window(m, f, o, { u0, u1, y0, y1, style = 'cross', frame = 0.065, look, make, ajar = true, bars, seed }) {
  const paint = look && look.open === PAINT ? look : look ? { ...PAINTS.white, color: look.color } : PAINTS.white, own = typeof style === 'object', W = u1 - u0, H = y1 - y0, n = own ? style.split.length + 1 : typeof style === 'number' ? style : { cross: 2, pair: 2, tall: 1, one: 1, door: 2 }[style] ?? 1;
  const s = seedOf(f, u0, y0), all = { u0, u1, y0, y1, seed: seed ?? Math.floor(chance(s) * 255), bare: own && style.curtains === false }, B = (a, b, c, d, t = 0.05, from = 0) => block(m, f, a, b, o + from, o + t, c, d, paint), w = Math.min(frame * 0.75, W * 0.1), edge = [u0 + w];
  m.flat(f, [[u0, o - 0.05, y0], [u1, o - 0.05, y0], [u1, o - 0.05, y1], [u0, o - 0.05, y1]], [0, 1, 0], DARK);
  B(u0, u0 + w, y0, y1, 0.062, -0.05); B(u1 - w, u1, y0, y1, 0.062, -0.05); B(u0 + w, u1 - w, y1 - w, y1, 0.062, -0.05); block(m, f, u0, u1, o - 0.05, o + 0.095, y0, y0 + w * 0.9, paint, { way: ([u, p, y]) => [u, p, y > y0 + 0.02 ? y - (p - o) * 0.16 : y] }); // its own sill falls outward
  for (let i = 1; i < n; i++) { const c = u0 + W * (own ? style.split[i - 1] : i / n); B(c - w * 0.5, c + w * 0.5, y0 + w * 0.9, y1 - w, 0.062, -0.05); edge.push(c); }
  edge.push(u1 - w);
  const told = typeof ajar === 'number', luck = told ? 0.08 : chance(s + 7), open = told ? ajar : ajar && luck < 0.16 ? Math.floor(chance(s + 3) * n) : -1, low = y0 + w * 0.9, high = y1 - w;
  for (let i = 0; i < n; i++) {
    const a = edge[i] + (i ? w * 0.5 : 0), b = edge[i + 1] - (i < n - 1 ? w * 0.5 : 0), wide = b - a, tall = high - low, vent = own ? style.vent?.[i] : style === 'cross' || style === 'tall' ? 0.6 : 0, grid = (own && style.grid) || bars || [1, 1], net = own && style.net === 'full' && (style.cloth ?? true); // cloth: two looks for its folds, if it is not lace
    const sash = make ? make === 'sash' : own ? !!style.grid && tall > wide * 1.25 : style === 'tall' || (n === 1 && tall > wide * 1.3) || (style === 'cross' && tall > wide * 1.7);
    if (sash) { // two sashes, the upper before the lower, with horns on its stiles
      const mid = low + tall * (style.vent?.[i] || 0.5), up = i === open ? 0.05 + chance(s + 5) * Math.min(0.22, tall * 0.2) : 0, g = [grid[0], Math.max(1, Math.round(grid[1] / 2))];
      light(m, f, a, b, o - 0.035, low + up, mid + 0.02 + up, paint, all, { bar: 0.042, thick: 0.034, grid: g, foot: 1.7, net: own && style.net }); light(m, f, a, b, o + 0.004, mid - 0.02, high, paint, all, { bar: 0.042, thick: 0.034, grid: g, foot: 0.9, net: own && style.net === 'full' });
      for (const u of [a, b - 0.034]) block(m, f, u, u + 0.034, o + 0.006, o + 0.034, mid - 0.075, mid - 0.018, paint, { c: 0.01 });
    } else if (vent) { // an opening light over a fixed one; `head`: the small panes of the upper, as `grid` is of the lower (P1506)
      const mid = low + tall * vent; B(a, b, mid - w * 0.42, mid + w * 0.42, 0.058, -0.05);
      light(m, f, a, b, o - 0.005, low, mid - w * 0.42, paint, all, { bar: 0.03, grid, net }); light(m, f, a + 0.003, b - 0.003, o + 0.022, mid + w * 0.42 + 0.003, high - 0.003, paint, all, { bar: 0.045, net, grid: (own && style.head) || [1, 1], way: i === open ? LEAN(high, 0.25 + 0.3 * luck / 0.16) : same });
    } else { // a casement, hung at its outer side
      const opens = n < 3 || i === 0 || i === n - 1, prop = own && style.prop?.[i], way = prop ? LEAN(high, prop) : i === open && opens && wide < 0.8 ? (i ? SWING(b, 0.35 + luck * 2) : SWING(a, 0.35 + luck * 2)) : same; // `prop`: { 5: 0.3 }, lights hung at their heads and propped open so far for each metre down (P354)
      light(m, f, a + (opens ? 0.003 : 0), b - (opens ? 0.003 : 0), opens ? o + 0.022 : o, low + (opens ? 0.003 : 0), high - (opens ? 0.003 : 0), paint, all, { bar: opens ? 0.048 : 0.03, grid, way, net });
    }
  }
}

// The glass of a door with a round head: rows of panes, and over them bars that fan out from a small hub, the leaf's corners cut to the arch.
function sunLight(m, f, u0, u1, o, y0, y1, look, all, { rays = 3, rows = 3, cols = 3, spring = 0.72, net = false }) {
  light(m, f, u0, u1, o, y0, y1, look, all, { bar: 0.045, thick: 0.034, foot: 0.5, net }); const i = u0 + 0.045, j = u1 - 0.045, k = y0 + 0.0225, l = y1 - 0.045, c = (i + j) / 2, r = (j - i) / 2, s = k + (l - k) * spring, high = l - s, F = o + 0.034, w = 0.011, B = (a, b, p, q) => block(m, f, a, b, o, o + 0.029, p, q, look, { c: 0.005 });
  for (let n = 1; n < cols; n++) { const u = i + ((j - i) * n) / cols; B(u - w, u + w, k, s); } for (let n = 1; n <= rows; n++) { const y = k + ((s - k) * n) / rows; B(i, j, y - w, y + w); }
  const N = m.level > 2 ? 8 : 4, at = (t, g = 1) => [c + Math.cos(t) * r * g, s + Math.sin(t) * high * g]; for (const d of [1, -1]) for (let n = 0; n < N; n++) { const [p, q] = [n, n + 1].map((v) => { const t = (v / N) * Math.PI / 2; return at(d > 0 ? t : Math.PI - t); }), e = d > 0 ? j : i; m.flat(f, [[p[0], F, p[1]], [e, F, p[1]], [e, F, q[1]], [q[0], F, q[1]]], [0, 1, 0], look); m.flat(f, [[p[0], F, p[1]], [q[0], F, q[1]], [q[0], o, q[1]], [p[0], o, p[1]]], [c - p[0], 0, s - p[1] - 0.01], look); }
  m.flat(f, Array.from({ length: N + 1 }, (_, n) => { const [u, y] = at((n / N) * Math.PI, 0.27); return [u, F - 0.003, y]; }), [0, 1, 0], look);
  for (let n = 1; n <= rays; n++) { const t = (n / (rays + 1)) * Math.PI, p = at(t, 0.24), q = at(t, 1), d = Math.hypot(q[0] - p[0], q[1] - p[1]), x = (-(q[1] - p[1]) / d) * w, z = ((q[0] - p[0]) / d) * w; m.flat(f, [[p[0] - x, F - 0.005, p[1] - z], [q[0] - x, F - 0.005, q[1] - z], [q[0] + x, F - 0.005, q[1] + z], [p[0] + x, F - 0.005, p[1] + z]], [0, 1, 0], look); }
}

export const doorPaint = (f, u, y) => PAINTS[DOORS[Math.floor(chance(seedOf(f, u, y) + 11) ** 1.3 * DOORS.length)]];

// A door in the hole u0..u1, y0..y1, its back at o. kind: 'farm' (glass in small panes over upright boards), 'boards', 'stable' (in two halves), 'panel', 'half' (glass above), 'glazed', 'twin' (two tall lights over two panels), 'slit' (flat, with a small pane), 'garage', or by its size and luck. lock: the side its handle is on, 'left' or 'right', where a photograph shows it; plain: one flat panel in place of raised ones, as in plastic doors; metal: what its handle is of; plate: [foot, head] of its letter plate above the floor, false for none, of `platelook` (P1381). sun: for a 'half' door whose glass has a round head, { rays, rows, cols, spring, stile, net }: so many bars fan out over a small hub above `spring` (share of the glass's height), with rows and columns of panes below (P1401).
export function door(m, f, o, { u0, u1, y0, y1, kind, look, frame = PAINTS.white, step = true, panes, pane = [0.16, 1.3, 1.67], lock: side, plain = false, boarded = false, straps = true, metal = BRASS, plate, platelook = metal, sun = null, leaves = u1 - u0 > 1.25 ? 2 : 1 }) {
  const W = u1 - u0, s = seedOf(f, u0, y0), k = chance(s + 2); look ??= doorPaint(f, u0, y0); kind ??= W > 1.9 ? 'garage' : W > 1.25 ? 'boards' : k < 0.34 ? 'boards' : k < 0.5 ? 'stable' : k < 0.75 ? 'half' : 'panel';
  const w = Math.min(0.065, W * 0.08), B = (a, b, c, d, t, l = look, from = -0.02, e = 0.004) => block(m, f, a, b, o + from, o + t, c, d, l, { c: e }), all = { u0, u1, y0, y1, seed: HALL };
  m.flat(f, [[u0, o - 0.02, y0], [u1, o - 0.02, y0], [u1, o - 0.02, y1], [u0, o - 0.02, y1]], [0, 1, 0], DARK);
  B(u0, u0 + w, y0, y1, 0.07, frame); B(u1 - w, u1, y0, y1, 0.07, frame); B(u0 + w, u1 - w, y1 - w, y1, 0.07, frame);
  if (step) block(m, f, u0 - 0.03, u1 + 0.03, o - 0.02, o + 0.17, y0 - 0.06, y0 + 0.035, STONE, { c: 0.012 });
  const y = y0 + 0.045, top = y1 - w - 0.004;
  for (let i = 0; i < leaves; i++) {
    const L = (u1 - u0 - 2 * w) / leaves, a = u0 + w + L * i + 0.003, b = a + L - 0.006, right = leaves > 1 ? i === 0 : side ? side === 'right' : k * 7 % 1 < 0.5, H = top - y, lock = right ? b - 0.06 : a + 0.06, hinge = right ? 1 : -1;
    const boards = (p, q) => { const n = Math.max(3, Math.round((b - a) / 0.125)); for (let j = 0; j < n; j++) B(a + ((b - a) * j) / n + 0.001, a + ((b - a) * (j + 1)) / n - 0.001, p, q, 0.026 + 0.002 * chance(s + j)); };
    const strap = (h) => { const e = right ? a : b, l = (b - a) * 0.62; B(Math.min(e, e + hinge * l), Math.max(e, e + hinge * l), h - 0.018, h + 0.018, 0.034, IRON, 0.02, 0.003); };
    if (kind === 'slit' && !pane) { B(a, b, y, top, 0.03); if (plate) B((a + b) / 2 - 0.13, (a + b) / 2 + 0.13, y0 + plate[0], y0 + plate[1], 0.036, platelook, 0.02, 0.003); } // no glass at all: a flush leaf (P698)
    else if (kind === 'slit') { // one flat leaf, or of upright boards if `boarded` (P1393), with a small upright pane high up in its middle: `pane`, [wide, foot, head] above the floor (P1533)
      const [pw, p0, p1] = pane, c = (a + b) / 2, l = c - pw / 2, r = c + pw / 2; const n = boarded ? Math.max(3, Math.round((b - a) / 0.1)) : 0, leaf = (g, h, p, q) => { if (!n) B(g, h, p, q, 0.03); else for (let j = 0; j < n; j++) { const e = Math.max(g, a + ((b - a) * j) / n + 0.0015), d = Math.min(h, a + ((b - a) * (j + 1)) / n - 0.0015); if (d - e > 0.004) B(e, d, p, q, 0.029 + 0.002 * chance(s + j)); } };
      leaf(a, l, y, top); leaf(r, b, y, top); leaf(l, r, y, y0 + p0); leaf(l, r, y0 + p1, top); light(m, f, l - 0.022, r + 0.022, o - 0.004, y0 + p0 - 0.022, y0 + p1 + 0.022, look, all, { bar: 0.022, thick: 0.044, foot: 1 });
    } else if (kind === 'twin') { // two tall lights side by side over two sunk panels, as in a new composite door (P1496)
      const c = (a + b) / 2, e = 0.05, h = y + H * 0.46, t = top - 0.05, P = (g, d, p, q) => B(g, d, p, q, 0.03); P(a, a + e, y, top); P(b - e, b, y, top); P(c - 0.032, c + 0.032, y, top); for (const [g, d] of [[a + e, c - 0.032], [c + 0.032, b - e]]) {
        P(g, d, y, y + 0.09); P(g, d, h - 0.035, h + 0.035); P(g, d, t, top); light(m, f, g, d, o - 0.012, h + 0.035, t, look, all, { bar: 0.012, thick: 0.036, foot: 1 }); B(g, d, y + 0.09, h - 0.035, 0.01); B(g + 0.02, d - 0.02, y + 0.11, h - 0.055, 0.02, look, 0, 0.008); }
    } else if (kind === 'boards' || kind === 'garage') { boards(y, top); if (straps) for (const h of kind === 'garage' ? [0.12, 0.5, 0.88] : [0.14, 0.86]) strap(y + H * h); }
    else if (kind === 'stable') { const h = y + H * 0.52; boards(y, h - 0.003); boards(h + 0.003, top); B(a, b, h - 0.04, h - 0.005, 0.045, look, 0.02); for (const g of [0.1, 0.42, 0.62, 0.92]) strap(y + H * g); }
    else {
      const e = sun?.stile ?? (kind === 'farm' ? 0.075 : 0.1), glass = kind === 'glazed' ? y + 0.2 : kind === 'half' ? y + H * (sun ? 0.42 : 0.46) : kind === 'farm' ? y + H * 0.42 : Infinity, rails = kind === 'panel' ? [y, y + H * 0.42, y + H * 0.76, top] : kind === 'half' || kind === 'farm' ? [y, glass, top] : [y, top];
      B(a, a + e, y, top, 0.03); B(b - e, b, y, top, 0.03); rails.forEach((r, j) => { const h = j === 0 ? [r, r + 0.2] : j === rails.length - 1 ? [r - 0.11, r] : [r - 0.09, r + 0.09]; B(a + e, b - e, h[0], h[1], 0.03); });
      if (sun) sunLight(m, f, a + e - 0.03, b - e + 0.03, o - 0.012, glass + 0.06, top - 0.045, look, all, sun); else if (glass < Infinity) light(m, f, a + e - 0.03, b - e + 0.03, o - 0.012, glass + (kind === 'glazed' ? 0 : 0.06), top - 0.08, look, all, { bar: 0.045, thick: 0.034, grid: panes ?? (kind === 'half' ? [2, k < 0.62 ? 2 : 3] : kind === 'farm' ? [2, 3] : [1, 1]) });
      const c = (a + b) / 2; rails.slice(1).forEach((r, j) => {
        const p = rails[j] + (j ? 0.09 : 0.2), q = r - (j === rails.length - 2 ? 0.11 : 0.09); if (q > glass) return;
        if (plain) { B(a + e, b - e, p, q, 0.012); return; }
        if (kind === 'farm') { const n = Math.max(3, Math.round((b - a - 2 * e) / 0.09)), l = (b - a - 2 * e) / n; for (let t = 0; t < n; t++) B(a + e + l * t + 0.002, a + e + l * (t + 1) - 0.002, p, q, 0.016); return; }
        B(c - 0.045, c + 0.045, p, q, 0.03); for (const [g, h] of [[a + e, c - 0.045], [c + 0.045, b - e]]) { B(g, h, p, q, 0.006); B(g + 0.035, h - 0.035, p + 0.035, q - 0.035, 0.018, look, 0, 0.012); } // a panel, raised in its middle
      });
      if (plate) B(c - 0.13, c + 0.13, y0 + plate[0], y0 + plate[1], 0.036, platelook, 0.02, 0.003); else if (plate !== false && kind !== 'farm' && leaves < 2) B(c - 0.13, c + 0.13, y + H * (kind === 'panel' ? 0.42 : 0.43) - 0.02, y + H * (kind === 'panel' ? 0.42 : 0.43) + 0.02, 0.036, BRASS, 0.02, 0.003);
    }
    if (kind !== 'garage' || i === 0) { const h = y + Math.min(1.02, H * 0.5); B(lock - 0.02, lock + 0.02, h - 0.09, h + 0.09, 0.038, kind === 'boards' || kind === 'stable' ? IRON : metal, 0.02, 0.003); B(lock - (right ? 0.1 : 0.01), lock + (right ? 0.01 : 0.1), h + 0.015, h + 0.035, 0.075, kind === 'boards' || kind === 'stable' ? IRON : metal, 0.055, 0.006); }
  }
}

// Something turned: rings of [radius, y] about (u, o), smooth round. open: a dark hole down its top.
function turned(m, f, u, o, rings, look, { sides = 14, hole = 0 } = {}) {
  const [x, , z] = f.at(u, o, 0), last = rings.at(-1); m.mesh.lathe({ x, z, rings: [...rings, [hole || 0.001, last[1]]], sides, ...look });
  if (hole) m.mesh.poly(Array.from({ length: sides }, (_, i) => { const t = (-i / sides) * Math.PI * 2; return [x + hole * Math.cos(t), last[1] - 0.01, z + hole * Math.sin(t)]; }), DARK);
}

// Chimney pots: a roll top, a taper, a tall one with bands, a square-shouldered one under a cowl.
export const POTS = { roll: [[0.13, 0], [0.115, 0.04], [0.105, 0.26], [0.13, 0.28], [0.135, 0.31], [0.12, 0.33]], taper: [[0.14, 0], [0.14, 0.05], [0.12, 0.06], [0.1, 0.36], [0.115, 0.37], [0.115, 0.4]], tall: [[0.14, 0], [0.125, 0.05], [0.115, 0.3], [0.135, 0.31], [0.135, 0.35], [0.112, 0.37], [0.105, 0.6], [0.13, 0.62], [0.13, 0.66]], short: [[0.12, 0], [0.12, 0.14], [0.135, 0.15], [0.135, 0.18]], rolled: [[0.135, 0], [0.125, 0.04], [0.105, 0.44], [0.13, 0.465], [0.14, 0.49], [0.14, 0.51], [0.12, 0.53]] };

// A chimney from y0 to y1, w along u and l across. look: its shaft's finish. drip: how far up slates are bedded round it to throw the rain clear of the roof.
export function chimney(m, f, { u, o, y0, y1, l = 0.9, w = 0.55, look, pots = 2, pot, clay: fired, drip = true, cope = STONE, plain = false }) {
  const s = seedOf(f, u, o), B = (g, a, b, k, c = 0.012) => block(m, f, u - w / 2 - g, u + w / 2 + g, o - l / 2 - g, o + l / 2 + g, a, b, k, { c, back: true }), names = ['roll', 'taper', 'tall', 'short'], kind = pot ?? names[Math.floor(chance(s) * names.length)];
  if (plain) B(0, y0, y1, look, 0.03); // one block of bare cement
  else { B(0, y0, y1 - 0.14, look, 0.015); B(0.035, y1 - 0.14, y1 - 0.07, look); B(0.06, y1 - 0.07, y1, cope); }
  if (drip) for (const d of [0, 0.016]) B(0.055 - d, y1 - 0.62 + d, y1 - 0.605 + d, LEAD, 0.004);
  const long = l >= w, n = pots; m.flat(f, [[u - w / 2 + 0.02, o - l / 2 + 0.02, y1 + 0.004], [u + w / 2 - 0.02, o - l / 2 + 0.02, y1 + 0.004], [u + w / 2 - 0.02, o + l / 2 - 0.02, y1 + 0.004], [u - w / 2 + 0.02, o + l / 2 - 0.02, y1 + 0.004]], [0, 0, 1], cope);
  for (let i = 0; i < n; i++) {
    const c = (i - (n - 1) / 2) * Math.min(0.42, ((long ? l : w) - 0.1) / n), U = long ? u : u + c, O = long ? o + c : o, rings = POTS[kind], clay = fired?.color ? fired : PAINTS[fired] ?? CLAY[Math.floor(chance(s + 1 + (chance(s + 9) < 0.2 ? i : 0)) * CLAY.length)];
    turned(m, f, U, O, [[0.22, y1], [0.19, y1 + 0.05], [0.125, y1 + 0.1]], cope, { sides: 12 }); turned(m, f, U, O, rings.map(([r, y]) => [r, y1 + 0.04 + y]), clay, { hole: rings.at(-1)[0] - 0.03 });
  }
}

// A chimney of brick, laid brick by brick close to, stretchers with a header now and then: w along u, l across, y0 to y1, two courses standing out round its top. bricks: their colours.
// pots: how many, in a row along its longer side; pot, clay: as in chimney. foot: the height of the lead (or cement) it stands in, over y0; footing: that skirt's look.
export function brickStack(m, f, { u, o, y0, y1, w = 0.45, l = 1.1, bricks, mortar, pots = 2, pot = 'rolled', clay = CLAY[1], foot = 0, footing = LEAD, seed = 1 }) {
  const c = 0.075, box = (g, a, b, look, e = 0.006) => block(m, f, u - w / 2 - g, u + w / 2 + g, o - l / 2 - g, o + l / 2 + g, a, b, look, { c: e, back: true }), mean = [0, 1, 2].map((i) => bricks.reduce((t, b) => t + b.color[i], 0) / bricks.length), near = m.level > 2;
  box(near ? -0.006 : 0, y0, y1, near ? mortar : { ...bricks[0], color: mean }); if (foot) box(0.03, y0, y0 + foot, footing);
  if (m.level > 1) { box(0.03, y1 - 4 * c, y1 - 2 * c, near ? mortar : { ...bricks[0], color: mean }); box(0.012, y1 - 0.02, y1 + 0.03, mortar, 0.02); }
  if (near) for (let y = y1 - c, i = 0; y > y0 + foot - c; y -= c, i++) { // four sides, each its own row, the bond broken from course to course
    const g = i === 2 || i === 3 ? 0.036 : 0, h = Math.max(y, y0 + foot);
    for (const [way, half, wide] of [[0, l / 2, w / 2], [1, w / 2, l / 2], [2, l / 2, w / 2], [3, w / 2, l / 2]]) {
      const side = way === 0 ? new Turn(f, u, o, 1, 0) : way === 1 ? new Turn(f, u, o, 0, -1) : way === 2 ? new Turn(f, u, o, -1, 0) : new Turn(f, u, o, 0, 1), e = wide + g;
      for (let a = -e - (i % 2) * 0.1125, k = 0; a < e - 0.02; k++) { const L = chance(seed + i * 7.1 + k * 3.3 + way) < 0.16 ? 0.1125 : 0.225, p = Math.max(-e, a + 0.005), q = Math.min(e, a + L - 0.005), b = bricks[Math.floor(chance(seed + i * 3.7 + k * 11.3 + way * 5) * bricks.length)]; a += L; if (q - p > 0.02) m.flat(side, [[p, half + g, h + 0.005], [q, half + g, h + 0.005], [q, half + g, y + c - 0.005], [p, half + g, y + c - 0.005]], [0, 1, 0], { ...b, color: b.color.map((v) => v * (0.86 + 0.28 * chance(seed + i * 5.3 + k * 1.9 + way))) }); }
    }
  }
  const long = l >= w, step = Math.min(0.42, ((long ? l : w) - 0.06) / pots), rings = POTS[pot];
  for (let i = 0; i < pots; i++) {
    const d = (i - (pots - 1) / 2) * step, U = long ? u : u + d, O = long ? o + d : o, fat = Math.min(1, step / 0.29), tone = { ...clay, color: clay.color.map((v) => v * (0.85 + 0.3 * chance(seed + i * 2.7))) };
    if (!near) { m.mesh.bar(f.at(U, O, y1), f.at(U, O, y1 + 0.03 + rings.at(-1)[1]), 0.115 * fat, tone, m.level > 1 ? 8 : 4); continue; }
    turned(m, f, U, O, [[0.19 * fat, y1 + 0.02], [0.17 * fat, y1 + 0.06], [0.125 * fat, y1 + 0.1]], mortar, { sides: 12 }); turned(m, f, U, O, rings.map(([r, y]) => [r * fat, y1 + 0.03 + y]), tone, { hole: (rings.at(-1)[0] - 0.03) * fat });
  }
}
// A frame turned about a point of another: its u runs along (du, d0) of that one's u and o, and its o to the right hand of it.
class Turn { constructor(f, u, o, du, d) { const [x, , z] = f.at(u, o, 0); this.x = x; this.z = z; this.t = [f.t[0] * du + f.n[0] * d, f.t[1] * du + f.n[1] * d]; this.n = [-this.t[1], this.t[0]]; } at(u, o, y) { return [this.x + this.t[0] * u + this.n[0] * o, y, this.z + this.t[1] * u + this.n[1] * o]; } }

// A street door set back in a round-headed opening, a broad flat band of plaster round it (P1361). u0, u1: the opening; y0: the leaf's foot; y1: its head; spring: where the round begins;
// deep: how far back the leaf stands; band: the plaster's width, standing `out` from the wall; foot: where the band ends; sill: the look of the step inside. The wall wants the holes archHoles gives.
export const archHoles = ({ u0, u1, spring, foot }) => { const c = (u0 + u1) / 2, r = (u1 - u0) / 2, more = { style: null, sill: false, deep: 0.02 }; return [{ u0, u1, y0: foot, y1: spring + r * 0.7, ...more }, { u0: c - r * 0.7, u1: c + r * 0.7, y0: spring + r * 0.7, y1: spring + r, ...more }]; };
export function archDoor(m, f, o, { u0, u1, y0, y1, spring, deep = 0.45, band = 0.13, out = 0.035, foot, look, sill = STONE, paint: leaf, kind = 'panel', reveal = look, lock }) {
  const c = (u0 + u1) / 2, r = (u1 - u0) / 2, n = m.level > 2 ? 24 : m.level > 1 ? 12 : 6, e = o + out, b = o - deep, at = (i, R) => { const t = Math.PI * (1 - i / n); return [c + R * Math.cos(t), spring + R * Math.sin(t)]; };
  for (const [a, z, s] of [[u0 - band, u0, -1], [u1, u1 + band, 1]]) { m.flat(f, [[a, e, foot], [z, e, foot], [z, e, spring], [a, e, spring]], [0, 1, 0], look); const x = s < 0 ? a : z, i = s < 0 ? z : a; m.flat(f, [[x, o - 0.02, foot], [x, e, foot], [x, e, spring], [x, o - 0.02, spring]], [s, 0, 0], look); m.flat(f, [[i, b, foot], [i, e, foot], [i, e, spring], [i, b, spring]], [-s, 0, 0], reveal); }
  for (let i = 0; i < n; i++) {
    const [p, h] = at(i, r), [q, t] = at(i + 1, r), [p2, h2] = at(i, r + band), [q2, t2] = at(i + 1, r + band), mid = [(p + q) / 2 - c, (h + t) / 2 - spring];
    m.flat(f, [[p, e, h], [q, e, t], [q2, e, t2], [p2, e, h2]], [0, 1, 0], look); m.flat(f, [[p2, o - 0.02, h2], [q2, o - 0.02, t2], [q2, e, t2], [p2, e, h2]], [mid[0], 0, mid[1]], look); m.flat(f, [[p, b, h], [q, b, t], [q, e, t], [p, e, h]], [-mid[0], 0, -mid[1]], reveal);
  }
  // the light over the leaf, its frame, and the leaf
  const R = r - 0.035, base = y1 + 0.06, half = Array.from({ length: n + 1 }, (_, i) => at(i, R)).filter(([, h]) => h > base); if (half.length > 1) { const w = Math.sqrt(Math.max(0, R * R - (base - spring) ** 2)); m.flat(f, [[c - w, b - 0.03, base], ...half.map(([u, h]) => [u, b - 0.03, h]), [c + w, b - 0.03, base]].reverse(), [0, 1, 0], { ...GLASS, seed: HALL, face: [2 * R, R], uv: () => [0.4, 0.3] }); }
  if (m.level > 1) { for (let i = 0; i < n; i++) { const [p, h] = at(i, r), [q, t] = at(i + 1, r), [p2, h2] = at(i, R), [q2, t2] = at(i + 1, R); m.flat(f, [[p2, b, h2], [q2, b, t2], [q, b, t], [p, b, h]], [0, 1, 0], PAINTS.white); } block(m, f, u0, u1, b - 0.05, b + 0.03, y1, base, PAINTS.white); }
  m.door(f, b - 0.03, { u0, u1, y0, y1, kind, look: leaf, step: false, leaves: 1, lock }); block(m, f, u0, u1, b - 0.05, o - 0.1, foot - 0.1, y0, sill, { c: 0.015 });
}

// A dormer that rises flush out of the wall through the eaves, under a small roof hipped in front (P1361): one sash in a broad white board face, narrower where it passes the slates' edge.
// a0, a1: its face over the slates; u0, u1 between y0 and `step`, below them; glass: [u0, u1, y0, y1] of the sash; eave: the foot of its own roof; rise: how high that goes; roof: o => the height of the big slope.
// Standing in the slope, clear of the wall (P192): the same with a0, a1 for u0, u1 and step for y0. lip: how far its roof stands out.
export function hippedDormer(m, f, o, { a0, a1, u0, u1, y0, step, eave, rise = 0.4, glass: [g0, g1, h0, h1], roof, look = PAINTS.white, cheeks, cover, style = { split: [], grid: [3, 4] }, make = 'sash', ajar = false, cap = LEAD, lip = 0.03 }) {
  const e = o + 0.05, far = (y) => { let a = o; while (roof(a) < y && a > o - 4) a -= 0.02; return a; }, B = (a, b, y, z, t = e) => block(m, f, a, b, o - 0.08, t, y, z, look, { c: 0.004 }), c = (a0 + a1) / 2, w = lip, z = o + 0.055 + lip, top = eave + rise;
  if (m.level < 2) { m.flat(f, [[u0, e, y0], [u1, e, y0], [u1, e, step], [a1, e, step], [a1, e, eave], [a0, e, eave], [a0, e, step], [u0, e, step]].slice(0, 4), [0, 1, 0], look); m.flat(f, [[a0, e, step], [a1, e, step], [a1, e, eave], [a0, e, eave]], [0, 1, 0], look); m.window(f, e + 0.01, { u0: g0, u1: g1, y0: h0, y1: h1, style, paint: look }); }
  else { B(u0, g0, y0, step); B(g1, u1, y0, step); B(a0, g0, step, eave); B(g1, a1, step, eave); B(g0, g1, y0, h0); B(g0, g1, h1, eave); m.window(f, o - 0.02, { u0: g0, u1: g1, y0: h0, y1: h1, style, make, paint: look, frame: 0.045, ajar }); B(u0 - 0.03, u1 + 0.03, y0 - 0.035, y0, e + 0.03); }
  const p = far(eave), q = far(top); for (const [s, u] of [[-1, a0], [1, a1]]) {
    m.flat(f, [[u, o + 0.02, roof(o + 0.02) - 0.05], [u, p, eave], [u, o + 0.02, eave]], [s, 0, 0], cheeks);
    if (m.level > 2) for (let y = step + 0.1; y < eave - 0.03; y += 0.12) m.box(f, Math.min(u, u + s * 0.012), Math.max(u, u + s * 0.012), Math.max(p, far(y)), o - 0.085, y, y + 0.012, cheeks, { under: true }); // the laps of what hangs on them
  }
  const l = a0 - w, r = a1 + w, tip = [c, o - (a1 - a0) / 2, top];
  m.flat(f, [[l, z, eave], [r, z, eave], tip], [0, 0.6, 1], cover); for (const [s, u] of [[-1, l], [1, r]]) { m.flat(f, [[u, z, eave], tip, [c, q, top], [u, p, eave]], [s, 0, 1], cover); }
  if (m.level > 1) { m.flat(f, [[l, z, eave - 0.03], [r, z, eave - 0.03], [r, z, eave], [l, z, eave]], [0, 1, 0], cheeks); m.flat(f, [[l, z, eave - 0.03], [r, z, eave - 0.03], [r, p, eave - 0.03], [l, p, eave - 0.03]], [0, 0, -1], lip > 0.05 ? cheeks : look); m.mesh.bar(f.at(c, tip[1] + 0.03, top), f.at(c, q, top), 0.03, cap, 6); for (const u of [l, r]) m.mesh.bar(f.at(u, z, eave), f.at(...tip), 0.022, cover, 5); }
}

// A strip bent to a line of [o, y] points and run from u0 to u1, seen from outside; both: and from inside.
function run(m, f, u0, u1, line, look, both = false) {
  for (let i = 1; i < line.length; i++) {
    const [a, y] = line[i - 1], [b, z] = line[i], n = [0, z - y, a - b];
    for (const s of both ? [1, -1] : [1]) { const g = s < 0 ? 0.004 : 0; m.flat(f, [[u0, a - n[1] * g, y - n[2] * g], [u1, a - n[1] * g, y - n[2] * g], [u1, b - n[1] * g, z - n[2] * g], [u0, b - n[1] * g, z - n[2] * g]], n.map((v) => v * s), look); }
  }
}
const arc = (o, y, r, from, to, n) => Array.from({ length: n + 1 }, (_, i) => { const t = from + ((to - from) * i) / n; return [o + Math.cos(t) * r, y + Math.sin(t) * r]; });

// A half-round gutter hung from o, its rim at y, on brackets, running out to `way`. look: iron black, white or grey plastic.
export function gutter(m, f, u0, u1, o, y, look, way = 1) {
  const r = 0.056, c = o + way * r, line = arc(c, y, r, way > 0 ? 0 : Math.PI, way > 0 ? -Math.PI : Math.PI * 2, 6), paint = { ...PAINTS.black, color: look.color };
  run(m, f, u0, u1, line, paint, true); block(m, f, u0, u1, c + way * r - 0.005, c + way * r + 0.005, y - 0.008, y + 0.004, paint, { c: 0.002 });
  for (const u of [u0, u1]) m.flat(f, line.map(([a, b]) => [u, a, b]), [u === u0 ? -1 : 1, 0, 0], paint);
  for (let u = u0 + 0.3; u < u1; u += 0.9) run(m, f, u - 0.012, u + 0.012, arc(c, y, r + 0.006, way > 0 ? 0 : Math.PI, way > 0 ? -Math.PI : Math.PI * 2, 6), paint);
}

// A rain pipe from the gutter at o1, y1 back to the wall at o and down to y0, with its collars and a shoe.
export function pipe(m, f, u, o, y0, y1, look, o1 = o) {
  const p = { ...PAINTS.black, color: look.color }, r = 0.034, c = o + 0.055, bar = (a, b, q = r) => m.mesh.bar(f.at(u, ...a), f.at(u, ...b), q, p, 10), bend = Math.min(0.35, Math.abs(o1 - c) * 0.9 + 0.05);
  if (o1 > c + 0.03) { bar([o1, y1], [o1, y1 - 0.06]); bar([o1, y1 - 0.05], [c, y1 - 0.05 - bend]); bar([c, y1 - 0.04 - bend], [c, y0 + 0.12]); } else bar([c, y1], [c, y0 + 0.12]);
  bar([c, y0 + 0.13], [c + 0.09, y0 + 0.05]);
  for (let y = y0 + 0.5; y < y1 - bend - 0.2; y += 1.8) { bar([c, y], [c, y + 0.07], r + 0.009); block(m, f, u - 0.075, u + 0.075, o, o + 0.02, y + 0.015, y + 0.055, p, { c: 0.003 }); }
}

// Ridge tiles along o from u0 to u1, their tops at y, laid over slopes that fall `fall` for each metre out. Each one lies its own way, a hair.
export function ridge(m, f, u0, u1, o, y, fall, look, { long = 0.45, r = 0.13 } = {}) {
  if (m.level < 2) return;
  const n = Math.max(1, Math.round((u1 - u0) / long)), l = (u1 - u0) / n, half = Math.atan(fall);
  for (let i = 0; i < n; i++) {
    const s = seedOf(f, u0 + l * i, y), d = (chance(s) - 0.5) * 0.012, tone = 0.86 + 0.28 * chance(s + 1), color = look.color.map((c) => Math.min(255, c * tone));
    const t0 = half * 0.35, line = arc(o, y - r + d, r, t0, Math.PI - t0, 6); line.unshift([o + r * 1.25, y - r * 1.05 + d]); line.push([o - r * 1.25, y - r * 1.05 + d]);
    run(m, f, u0 + l * i + 0.003, u0 + l * (i + 1) - 0.003, line, { layer: look.layer, color }); for (const u of [u0 + l * i + 0.003, u0 + l * (i + 1) - 0.003]) m.flat(f, line.map(([a, b]) => [u, a, b]), [u < u0 + l * (i + 0.5) ? -1 : 1, 0, 0], { layer: look.layer, color: color.map((c) => c * 0.6) });
  }
}

// The slates' own edge along the eaves: a row of thin blocks, none quite in line. o, y: where the roof's top face ends; fall: how far it drops for each metre out.
export function slateEdge(m, f, u0, u1, o, y, fall, look, { wide = 0.28, way = 1 } = {}) {
  if (m.level < 3) return;
  const n = Math.max(1, Math.round((u1 - u0) / wide)), l = (u1 - u0) / n;
  for (let i = 0; i < n; i++) {
    const s = seedOf(f, u0 + l * i, o), over = chance(s) * 0.014, lift = 0.004 + chance(s + 1) * 0.005, tone = 0.75 + 0.45 * chance(s + 2), k = { ...look, open: 0, color: look.color.map((c) => Math.min(255, c * tone)) }, slope = ([u, p, h]) => [u, o + way * (p - 0.2), h - (p - 0.2) * fall];
    block(m, f, u0 + l * i + 0.002, u0 + l * (i + 1) - 0.002, 0, 0.2 + over, y - 0.006, y + lift, k, { c: 0.002, way: slope });
  }
}

// Clay or concrete tiles with rolls in them, laid tile by tile close to, down one side of a roof from its ridge at `mid`, `ridge` to its eave at `o`, `y`; flat and painted from further off.
// wide, courses: how wide a tile is and how many rows show; rolls: how many each has, `high` (two for a double Roman, one for a pantile); tones: a list, or (row, tile) => the list for that one; lichen: { color, much, size } over them;
// from, to: (row, counted from the eave) => where that row begins and ends, for a broken roof; skip: (row, tile) => true for one that is gone; dark: what shows between them; worn: how much paler each is toward its foot, and darker under the one above (P1068).
export function rolltiles(m, f, { u0, u1, mid, ridge: top, o, y, wide = 0.33, courses, rolls = 2, high = 0.032, tones, lichen, far, seed = 1, from = () => u0, to = () => u1, skip = () => false, thick = 0.02, dark = DARK, vary = 1, worn = 0 }) {
  const long = Math.hypot(o - mid, y - top), dn = [(o - mid) / long, (y - top) / long], up = [-dn[1] * Math.sign(o - mid), Math.abs(dn[0])], n = courses ?? Math.max(1, Math.round(long / 0.33)), g = long / n, P = (u, d, h) => [u, mid + dn[0] * d + up[0] * h, top + dn[1] * d + up[1] * h], out = [0, up[0], up[1]], down = [0, dn[0], dn[1]];
  const N = Math.max(1, Math.round((u1 - u0) / wide)), w = (u1 - u0) / N;
  for (let j = 0; j < n; j++) { // the row's bed: all there is from further off
    const a = from(j), b = to(j), d = long - j * g, h = m.level > 2 ? -0.012 : high * 0.5, look = m.level > 2 ? dark : { ...far, whole: true }; if (b - a < 0.02) continue;
    m.flat(f, [P(a, d - g, h), P(b, d - g, h), P(b, d, h), P(a, d, h)], out, look); if (m.level < 3 && m.level > 0.5 && (j === 0 || from(j - 1) > a + 0.05)) m.flat(f, [P(a, d, h), P(b, d, h), P(b, d, h - 0.05), P(a, d, h - 0.05)], down, look);
  }
  if (m.level < 3) return;
  const arch = lichen ? [[0, 0], [0.08, 0.62], [0.2, 1], [0.32, 0.62], [0.4, 0], [0.6, 0], [0.8, 0], [1, 0]] : [[0, 0], [0.1, 0.85], [0.3, 0.85], [0.4, 0], [1, 0]], knots = []; for (let r = 0; r < rolls; r++) for (const [x, h] of arch.slice(r ? 1 : 0)) knots.push([(r + x) / rolls, h * high]); // a roll, then the flat between two
  for (let j = 0; j < n; j++) for (let i = 0; i < N; i++) {
    const a = u0 + i * w, mid2 = a + w / 2; if (mid2 < from(j) || mid2 > to(j) || skip(j, i)) continue;
    const s = seed + j * 57.3 + i * 7.9, list = typeof tones === 'function' ? tones(j, i) : tones, tone = list[Math.floor(chance(s) * list.length)], shade = 1 + vary * (0.3 * chance(s + 1) - 0.16), lift = 0.006 * chance(s + 2), slip = (chance(s + 3) - 0.5) * 0.014, turn = (chance(s + 4) - 0.5) * 0.012, much = lichen ? lichen.much * (0.35 + 1.3 * chance(s + 5)) : 0, rows = lichen ? 6 : worn ? 3 : 1, d1 = long - j * g + slip, d0 = Math.max(0, d1 - g - 0.03);
    const base = tone.map((v) => Math.min(255, v * shade)), look = (c) => ({ layer: LAYER.concrete, color: c }), spot = (k, r, t) => { const c = chance(s + k * 3.1 + r * 11.7 + t * 5.9), c2 = chance(c * 91 + k), n2 = 0.5 + 0.5 * Math.sin(k * 1.7 + s) * Math.cos(r * 1.1 + s * 2.3), q = c * 0.5 + n2 * 0.5 > much ? 0.12 * c2 * c2 : 0.22 + 0.5 * c2; return look(base.map((b, i2) => (b + (lichen.color[i2] - b) * q) * (0.94 + 0.12 * c))); };
    const at = (k, v) => { const [x, h] = knots[k], d = d0 + (d1 - d0) * v; return P(a + 0.003 + (w - 0.006) * x, d + turn * (x - 0.5) * 8 * w, h + (thick + lift) * v); };
    for (let k = 1; k < knots.length; k++) for (let r = 0; r < rows; r++) {
      const v = r / rows, z = (r + 1) / rows, q = [at(k - 1, v), at(k, v), at(k, z), at(k - 1, z)]; if (!lichen) { m.flat(f, q, out, look(worn ? base.map((b) => Math.min(255, b * (1 + worn * (r - 1)))) : base)); continue; }
      const cut = chance(s + k + r * 2.3) < 0.5; m.flat(f, cut ? [q[0], q[1], q[2]] : [q[0], q[1], q[3]], out, spot(k, r, 0)); m.flat(f, cut ? [q[0], q[2], q[3]] : [q[1], q[2], q[3]], out, spot(k, r, 1)); // lichen grows in patches with an edge to them
    }
    const lip = (k) => { const q = at(k, 1), t = thick + 0.004; return [q[0], q[1] - up[0] * t, q[2] - up[1] * t]; };
    for (let k = 1; k < knots.length; k++) m.flat(f, [at(k - 1, 1), at(k, 1), lip(k), lip(k - 1)], down, { layer: LAYER.concrete, color: base.map((v) => v * 0.7) });
  }
}

// Corrugated iron or plastic on one slope, from its head at o0, y0 to its foot at o1, y1: waves of `pitch` close to, in sheets of ten waves whose tones differ and whose sides lap; a flat painted slope from further off. grown: { color, from, all }, lichen that thickens from the share `from` of the slope down to its foot, with `all` of it scattered over the rest (P354). hollow: how much darker the troughs are than the crests, where dirt and shade lie in them (P1018).
export function corrugated(m, f, { u0, u1, o0, y0, o1, y1 }, look, { pitch = 0.076, deep = 0.018, seed = 1, vary = 0.16, grown = null, hollow = 0, under = { layer: LAYER.concrete, color: lin(0x3f3d39) } } = {}) {
  const long = Math.hypot(o1 - o0, y1 - y0), s = Math.sign(o1 - o0), up = [((y0 - y1) / long) * s, Math.abs(o1 - o0) / long], out = [0, up[0], up[1]], P = (u, t, h) => [u, o0 + (o1 - o0) * t + up[0] * h, y0 + (y1 - y0) * t + up[1] * h], foot = [0, s, -0.2];
  if (m.level > 0.5) m.flat(f, [P(u0, 0, -0.012), P(u1, 0, -0.012), P(u1, 1, -0.012), P(u0, 1, -0.012)], [-out[0], -out[1], -out[2]], under);
  const wide = m.level > 1 && m.level < 3 && pitch > 0.12; // wide waves still show from across a field (P701): two faces each there
  if (m.level < 3 && !wide) { for (const [a, b] of grown ? [[0, grown.from], [grown.from, 1]] : [[0, 1]]) m.flat(f, [P(u0, a, deep), P(u1, a, deep), P(u1, b, deep), P(u0, b, deep)], out, { ...look, ...(a && { color: look.color.map((v, q) => v * 0.55 + grown.color[q] * 0.45) }), whole: true }); if (m.level > 0.5) m.flat(f, [P(u0, 1, deep), P(u1, 1, deep), P(u1, 1, -0.012), P(u0, 1, -0.012)], foot, look); return; }
  const n = Math.max(1, Math.round((u1 - u0) / pitch)), w = (u1 - u0) / n, S = wide ? 2 : 4, R = grown ? (wide ? 2 : 9) : 1, skin = { layer: LAYER.concrete };
  for (let i = 0; i < n; i++) {
    const c = Math.floor(i / 10) + seed * 13.7, tone = 1 - vary / 2 + vary * chance(c), lap = i % 10 === 0 ? 0.003 : 0, paint = { ...skin, color: look.color.map((v) => Math.min(255, v * tone * (0.96 + 0.08 * chance(i + c)))) }, slip = 1 + (chance(c + 3) - 0.5) * (0.04 / long);
    for (let k = 0; k < S; k++) { const h = (q) => (deep / 2) * (1 - Math.cos((q / S) * 6.2832)) + lap, a = u0 + (i + k / S) * w, b = u0 + (i + (k + 1) / S) * w; for (let r = 0; r < R; r++) { const p = (slip * r) / R, q = (slip * (r + 1)) / R, t = (r + 0.5) / R, low = hollow && (S < 4 ? k : k === 0 || k === 3) ? { ...paint, color: paint.color.map((v) => v * (1 - hollow)) } : paint, much = grown && Math.min(0.9, Math.max(0, (t - grown.from) / (1 - grown.from)) * (0.35 + 1.1 * chance(Math.floor(i / 3) * 3.1 + r * 7.7 + seed)) + (chance(i * 1.9 + r * 5.3) < grown.all ? 0.45 * chance(i + r * 2.1) : 0)); m.flat(f, [P(a, p, h(k)), P(b, p, h(k + 1)), P(b, q, h(k + 1)), P(a, q, h(k))], out, much ? { ...paint, color: paint.color.map((v, c) => v + (grown.color[c] - v) * much) } : low); } m.flat(f, [P(a, slip, h(k)), P(b, slip, h(k + 1)), P(b, slip, h(k + 1) - 0.006), P(a, slip, h(k) - 0.006)], foot, { ...paint, color: paint.color.map((v) => v * 0.55) }); }
  }
}

// A porch against the wall at o. kind: 'gabled' (closed: low walls, windows, a door in its end), 'open' (a gabled roof on posts), 'hood' (a gabled roof on brackets) or 'lean' (closed, under one slope).
// wall: its low walls' finish; door: 'front' or 'side'.
// Glass in a painted frame from y0 up to `top`, a line of [u, y] from left to right that may slope: posts at `at` (their middles, between u0 and u1), rails right
// across at the heights `rails`. For porches, gables and garden rooms, whose glass is cut to the roof.
export function glazing(m, f, o, { u0, u1, y0, top, at = [], rails = [], look = PAINTS.white, w = 0.075, seed = 90, bare = false, glass = null }) { // bare: no curtains behind it, as in a shop; glass: a look of its own, as for panes that show only the sky in them
  const roof = (u) => { for (let i = 1; i < top.length; i++) if (u <= top[i][0] + 1e-6) { const [a, p] = top[i - 1], [b, q] = top[i]; return p + ((q - p) * (u - a)) / (b - a || 1); } return top.at(-1)[1]; };
  const inside = top.filter(([u, y], i) => u > u0 + 1e-3 && u < u1 - 1e-3 && i), pts = [[u0, y0], [u1, y0], [u1, roof(u1)], ...inside.slice().reverse(), [u0, roof(u0)]].map(([u, y]) => [u, o - 0.03, y]);
  m.flat(f, pts, [0, 1, 0], glass ?? { ...GLASS, seed, face: bare ? [0.6, 1] : [u1 - u0, Math.max(...pts.map((p) => p[2])) - y0], uv: bare ? () => [0.3, 0] : (p) => [(p[0] - f.x) * f.t[0] + (p[2] - f.z) * f.t[1] - u0, p[1] - y0] });
  const h = w / 2, far = m.level < 2, slope = (a, b, d, t) => block(m, f, a, b, o - 0.035, o + t, -d, 0, look, { way: ([u, p, y]) => [u, p, roof(u) + y] });
  for (const [a, b] of [[u0, u0 + w], [u1 - w, u1], ...(far ? [] : at.map((u) => [u - h, u + h]))]) { const H = Math.min(roof(a), roof(b)) - y0; block(m, f, a, b, o - 0.035, o + 0.02, 0, H, look, { way: ([u, p, y]) => [u, p, y > H / 2 ? roof(u) - H + y : y0 + y] }); }
  const line = [u0, ...inside.map((p) => p[0]), u1]; for (let i = 1; i < line.length; i++) slope(line[i - 1], line[i], w, 0.022);
  block(m, f, u0 - 0.02, u1 + 0.02, o - 0.035, o + 0.07, y0 - 0.02, y0 + 0.045, look);
  if (!far) for (const y of rails) { // a rail stops where the roof cuts it off
    let a = u0, b = u1; while (a < b && roof(a) < y + h) a += 0.02; while (b > a && roof(b) < y + h) b -= 0.02;
    if (b - a > 0.15) block(m, f, a, b, o - 0.035, o + 0.014, y - h * 0.8, y + h * 0.8, look);
  }
}

// The glass wall of a garden room (P1457): tall fixed lights between posts at `at` (their middles), over a rail at `rail` a row of small lights hung at their heads. ajar: which of these
// stand open. The glass is one window all along, so the room behind it is one room. head: the depth of the board over it all.
export function lightWall(m, f, o, { u0, u1, y0, y1, at = [], rail, w = 0.075, look = PAINTS.white, vents = look, ajar = [], sill = 0.13, seed = 60 }) {
  const all = { u0, u1, y0, y1, seed }, B = (a, b, p, q, h, t, l = look) => block(m, f, a, b, o + p, o + q, h, t, l, { c: 0.006 }), edge = [u0, ...at, u1], h = w / 2; B(u0 - 0.02, u1 + 0.02, -0.06, 0.09, y0 - sill, y0);
  if (m.level < 2) { light(m, f, u0, u1, o - 0.02, y0, y1, look, all, { bar: w, thick: 0.05, grid: [Math.max(1, Math.round(edge.length / 2)), 1] }); return; }
  for (const u of at) B(u - h, u + h, -0.06, 0.03, y0, y1); if (rail) B(u0, u1, -0.05, 0.022, rail - h, rail + h);
  for (let i = 1; i < edge.length; i++) {
    const a = edge[i - 1] + (i > 1 ? h : 0), b = edge[i] - (i < edge.length - 1 ? h : 0); light(m, f, a, b, o - 0.045, y0, rail ? rail - h : y1, look, all, { bar: 0.02, thick: 0.03 });
    if (rail) light(m, f, a + 0.004, b - 0.004, o - 0.005, rail + h + 0.003, y1 - 0.003, vents, all, { bar: 0.045, thick: 0.035, way: ajar.includes(i - 1) ? LEAN(y1, 0.32) : same });
  }
}

// The walls of a glazed porch: glass over a low wall, `dwarf` high, its front in `n` lights, its door in one side (`side`: 'left' or 'right', `from` out from the house) or none.
function glassWalls(m, f, o, { u0, u1, y0, deep, high, rise, lean, wall, look, foot }, { dwarf = 0.6, n = 3, sides = 2, rails = [], gable = [], side = null, from = 0.06, wide = 0.82, tall = 1.98, leaf = 'glazed', panes, doorLook = look }) {
  const e = o + deep, y1 = y0 + high, low = y0 - foot, c = (u0 + u1) / 2, split = (a, b, k) => Array.from({ length: k - 1 }, (_, i) => a + ((b - a) * (i + 1)) / k), front = new f.constructor(f.at(0, e, 0)[0], f.at(0, e, 0)[2], ...f.t), up = lean ? [[u0, y1], [u1, y1]] : [[u0, y1], [c, y1 + rise], [u1, y1]];
  const under = (g, a, b, at) => { if (b - a < 0.02) return; m.flat(g, [[a, at, low], [b, at, low], [b, at, y0 + dwarf], [a, at, y0 + dwarf]], [0, 1, 0], wall); m.flat(g, [[a, at, y0 + dwarf], [b, at, y0 + dwarf], [b, at - 0.12, y0 + dwarf], [a, at - 0.12, y0 + dwarf]], [0, 0, 1], look); };
  const marks = rails.map((r) => y0 + r); under(front, u0, u1, 0); glazing(m, front, -0.04, { u0, u1, y0: y0 + dwarf, top: up, at: split(u0, u1, n), rails: lean ? marks : [...marks, ...gable.map((r) => y0 + r), y1], look });
  for (const [s, u, name] of [[1, u1, 'right'], [-1, u0, 'left']]) {
    const g = f.across(u, o, s), sg = Math.sign((g.at(1, 0, 0)[0] - g.at(0, 0, 0)[0]) * f.n[0] + (g.at(1, 0, 0)[2] - g.at(0, 0, 0)[2]) * f.n[1]) || 1, R = (a, b) => (sg > 0 ? [a, b] : [-b, -a]), h = (a) => (lean ? y1 + rise * (1 - Math.abs(a) / deep) : y1);
    const glass = (a, b, bottom, k) => { const [p, q] = R(a, b); glazing(m, g, -0.04, { u0: p, u1: q, y0: bottom, top: [[p, h(p)], [q, h(q)]], at: split(p, q, k), rails: bottom > y0 + 1 ? [] : marks, look }); };
    if (side !== name) { const [p, q] = R(0, deep); under(g, p, q, 0); glass(0, deep, y0 + dwarf, sides); continue; }
    const [p, q] = R(from, from + wide), [a, b] = R(0, deep); m.flat(g, [[a, -0.02, low], [b, -0.02, low], [b, -0.02, y0], [a, -0.02, y0]], [0, 1, 0], wall); m.door(g, -0.06, { u0: p, u1: q, y0, y1: y0 + tall, kind: leaf, look: doorLook, panes });
    if (from > 0.2) { const [i, j] = R(0, from); under(g, i, j, 0); glass(0, from, y0 + dwarf, 1); } else if (from > 0.01) { const [i, j] = R(0, from); block(m, g, i, j, -0.08, -0.02, y0, h(from), look); }
    if (deep - from - wide > 0.2) { const [i, j] = R(from + wide, deep); under(g, i, j, 0); glass(from + wide, deep, y0 + dwarf, Math.max(1, sides - 1)); } else { const [i, j] = R(from + wide, deep); block(m, g, i, j, -0.08, 0, y0, h(deep), look); }
    if (h(from + wide) - y0 - tall > 0.12) glass(from, from + wide, y0 + tall, 1);
  }
}

// Coping stones along the top of a gable that stands above its roof, in a frame that looks out of it (f, its face at o): from the ridge at [mid, top] down to `ends`, two
// [u, y] of the roof's line at the walls. up: how far they stand above that line; wide: how far back they reach; kneel: the length of the flat stone at each foot.
export function coping(m, f, o, { mid = 0, top, ends, up = 0.13, wide = 0.3, thick = 0.12, over = 0.04, long = 0.85, kneel = 0, look = STONE }) {
  ends.forEach(([u, y], i) => {
    const s = Math.sign(u - mid), run = Math.abs(u - mid) + over, fall = (top - y) / Math.abs(u - mid), n = m.level > 1 ? Math.max(1, Math.round(run / long)) : 1, slope = ([x, p, h]) => [x, p, top + up - Math.abs(x - mid) * fall + h];
    for (let k = 0; k < n; k++) { const q = chance(k * 3.7 + i * 11 + top), tone = m.level > 2 ? 0.9 + 0.2 * q : 1; const a = mid + s * ((run * k) / n + (k ? 0.002 : 0)), b = mid + s * (run * (k + 1)) / n; block(m, f, Math.min(a, b), Math.max(a, b), o - wide, o + over, -thick, 0.004 * q, { ...look, color: look.color.map((c) => Math.min(255, c * tone)) }, { way: slope, back: true, c: 0.012 }); }
    if (kneel && m.level > 0) block(m, f, Math.min(u - s * (kneel - over * 2), u + s * over * 2), Math.max(u - s * (kneel - over * 2), u + s * over * 2), o - wide, o + over * 0.7, y - 0.2, y + up - thick + 0.02, look, { back: true, c: 0.012 });
  });
}

// A chimney breast on the outside of a wall: `w` wide and `deep` from the ground to y1, drawn in by slated shoulders to `neck` at y2, then a shaft that goes on up to y3,
// reaching `into` the house above the roof. pot: 'cowl' (a clay pot under a round hood) or none; corners: the finish of its larger corner stones.
export function breast(m, f, o, { u, w = 1.7, neck = 1.3, deep = 0.55, into = 0.35, y0, y1, y2, y3, look, corners, cope = STONE, slab = 0.16, pot = 'cowl', slates = { layer: LAYER.slate, color: lin(0x565a5f) } }) {
  const a = w / 2, b = neck / 2, e = o + deep, flat = (pts, out, l = look) => m.flat(f, pts.map(([x, p, y]) => [u + x, p, y]), out, l);
  flat([[-a, e, y0], [a, e, y0], [a, e, y1], [-a, e, y1]], [0, 1, 0]); flat([[-a, e, y1], [a, e, y1], [b, e, y2], [-b, e, y2]], [0, 1, 0]); flat([[-b, e, y2], [b, e, y2], [b, e, y3], [-b, e, y3]], [0, 1, 0]);
  for (const s of [-1, 1]) { flat([[s * a, o, y0], [s * a, e, y0], [s * a, e, y1], [s * a, o, y1]], [s, 0, 0]); flat([[s * a, o, y1], [s * a, e, y1], [s * b, e, y2], [s * b, o, y2]], [s, 0, 1], slates); flat([[s * b, o - into, y2], [s * b, e, y2], [s * b, e, y3], [s * b, o - into, y3]], [s, 0, 0]); }
  flat([[-b, o - into, y2], [b, o - into, y2], [b, o - into, y3], [-b, o - into, y3]], [0, -1, 0]);
  block(m, f, u - b - 0.05, u + b + 0.05, o - into - 0.05, e + 0.05, y3, y3 + slab, cope, { c: 0.015, back: true }); if (m.level < 2) return;
  if (m.level > 2) for (const s of [-1, 1]) block(m, f, 0, Math.hypot(a - b, y2 - y1) + 0.05, o, e + 0.03, 0, 0.018, slates, { way: ([l, p, h]) => { const d = Math.hypot(a - b, y2 - y1), c = (a - b) / d, t = (y2 - y1) / d; return [u + s * (a + 0.03 - l * c + h * t), p, y1 - 0.02 + l * t + h * c]; } }); // a slate laid on each shoulder
  if (corners) for (const [h, p, q] of [[a, y0, y1 - 0.02], [b, y2 + 0.02, y3]]) for (let y = p, i = 0; y + 0.2 < q; i++) { const H = Math.min(q - y, 0.24 + 0.14 * chance(i * 5.1 + h)); for (const s of [-1, 1]) { const l = 0.2 + 0.2 * ((i + (s > 0)) % 2) + 0.06 * chance(i + h + s), g = 0.92 + 0.2 * chance(i * 3 + s), c = { ...corners, color: corners.color.map((v) => Math.min(255, v * g)) }; block(m, f, s > 0 ? u + h - l : u - h - 0.008, s > 0 ? u + h + 0.008 : u - h + l, e - 0.42 + 0.2 * ((i + (s > 0)) % 2), e + 0.008, y + 0.008, y + H - 0.008, c, { c: 0.012 }); } y += H; }
  const O = o + (deep - into) / 2, y = y3 + slab; turned(m, f, u, O, [[0.22, y], [0.2, y + 0.03], [0.13, y + 0.07]], cope); if (pot !== 'cowl') return;
  const clay = paint(0x7b4438, 0.8); turned(m, f, u, O, [[0.12, y + 0.05], [0.12, y + 0.17], [0.09, y + 0.18]], clay); turned(m, f, u, O, [[0.085, y + 0.17], [0.085, y + 0.24]], DARK); turned(m, f, u, O, [[0.09, y + 0.225], [0.18, y + 0.235], [0.17, y + 0.265], [0.07, y + 0.31], [0.05, y + 0.34]], clay);
}

// A bulkhead lamp on a wall at o: a black dome on a short arm, its glass under it. y: the top of the dome.
export function lamp(m, f, u, o, y, look = PAINTS.black) {
  if (m.level < 2) return;
  block(m, f, u - 0.04, u + 0.04, o, o + 0.02, y - 0.13, y - 0.01, look); m.mesh.bar(f.at(u, o + 0.01, y - 0.05), f.at(u, o + 0.1, y - 0.03), 0.014, look, 6);
  turned(m, f, u, o + 0.115, [[0.045, y - 0.23], [0.048, y - 0.15], [0.048, y - 0.075]], { ...PAINTS.cream, color: lin(0xcfccc0) }, { sides: 10 }); turned(m, f, u, o + 0.115, [[0.056, y - 0.09], [0.078, y - 0.08], [0.066, y - 0.035], [0.03, y - 0.005]], look, { sides: 12 });
  if (m.level > 2) for (let i = 0; i < 4; i++) { const t = i * 1.571 + 0.78, [x, , z] = f.at(u, o + 0.115, 0), c = Math.cos(t) * 0.053, s = Math.sin(t) * 0.053; m.mesh.bar([x + c, y - 0.235, z + s], [x + c, y - 0.08, z + s], 0.004, look, 4); }
}

export function porch(m, f, o, { over = 0.12, surround, frame, wide = 0.92, u0, u1, y0, deep = 1.4, high = 2.1, rise = 0.6, kind = 'gabled', wall, cover, look = PAINTS.white, door: where = 'front', leaf, doorLook, glazed, foot = 0.5, tiles, blind = false, trim = look }) {
  const c = (u0 + u1) / 2, e = o + deep, y1 = y0 + high, B = (a, b, p, q, h, t, l = look) => block(m, f, a, b, p, q, h, t, l, { back: true, c: 0.006 }), closed = !glazed && (kind === 'gabled' || kind === 'lean');
  if (glazed) glassWalls(m, f, o, { u0, u1, y0, deep, high, rise, lean: kind === 'lean', wall, look, foot }, glazed);
  if (kind === 'open') for (const u of [u0 + 0.06, u1 - 0.06]) { B(u - 0.05, u + 0.05, e - 0.12, e - 0.02, y0, y1); B(u - 0.07, u + 0.07, e - 0.14, e, y0, y0 + 0.14, STONE); }
  if (kind === 'hood') for (const u of [u0 + 0.05, u1 - 0.05]) { B(u - 0.035, u + 0.035, o, o + 0.05, y1 - 0.65, y1); B(u - 0.035, u + 0.035, o, e - 0.05, y1 - 0.07, y1); m.mesh.bar(f.at(u, o + 0.04, y1 - 0.6), f.at(u, e - 0.12, y1 - 0.06), 0.035, look, 4); }
  if (closed) {
    const sill = y0 + 0.85, side = (s, u) => f.across(u, o, s), W = Math.min(wide, (u1 - u0) * 0.5), at = where === 'front' ? [c - W / 2, c + W / 2] : null, walls = (g, a, b, hole, top) => {
      const holes = []; for (const [p, q] of hole ? [[a, hole[0]], [hole[1], b]] : [[a, b]]) if (!blind && q - p > 0.35) holes.push({ u0: p + 0.12, u1: q - 0.12, y0: sill, y1: y1 - 0.12, deep: 0.08, style: Math.max(1, Math.round((q - p - 0.24) / 0.62)) });
      m.wall(g, { u0: a, u1: b, o: 0, y0: y0 - 0.5, top, look: wall, holes: [...holes, ...(hole ? [{ u0: hole[0], u1: hole[1], y0, y1: y0 + 2, deep: surround ? 0.2 : 0.08, style: 'door', leaf, paint: doorLook, sill: false, surround, frame }] : [])] });
    };
    const front = new f.constructor(f.at(0, e, 0)[0], f.at(0, e, 0)[2], ...f.t), up = kind === 'lean' ? [[u0, y1], [u1, y1]] : [[u0, y1], [c, y1 + rise], [u1, y1]]; walls(front, u0, u1, at, up);
    const lean = (a) => (kind === 'lean' ? y1 + rise * (1 - a / deep) : y1); // a: out from the wall
    for (const [s, u] of [[1, u1], [-1, u0]]) { const g = side(s, u), sg = Math.sign((g.at(1, 0, 0)[0] - g.at(0, 0, 0)[0]) * f.n[0] + (g.at(1, 0, 0)[2] - g.at(0, 0, 0)[2]) * f.n[1]) || 1, [a, b] = sg > 0 ? [0, deep] : [-deep, 0]; walls(g, a, b, where === 'side' && s === 1 ? [(a + b) / 2 - 0.42, (a + b) / 2 + 0.42] : null, [[a, lean(Math.abs(a))], [b, lean(Math.abs(b))]]); }
  }
  // its roof
  const T = 0.05, tile = tiles ?? { layer: LAYER.concrete, color: lin(0x8c6a52) };
  if (kind === 'lean') { const fall = rise / deep, q = (u, a, h) => [u, o + a, y1 + rise - a * fall + h]; m.flat(f, [q(u0 - over, 0, T), q(u1 + over, 0, T), q(u1 + over, deep + over, T), q(u0 - over, deep + over, T)], [0, fall, 1], cover); m.flat(f, [q(u0 - over, 0, 0), q(u1 + over, 0, 0), q(u1 + over, deep + over, 0), q(u0 - over, deep + over, 0)], [0, 0, -1], DARK); slateEdge(m, f, u0 - over, u1 + over, e + over, y1 - over * fall + T, fall, cover); for (const u of [u0 - over, u1 + over - 0.03]) block(m, f, u, u + 0.03, 0, deep + over, -0.1, T - 0.012, look, { c: 0.004, back: true, way: ([a, p, h]) => [a, o + p, y1 + rise - p * fall + h] }); return; }
  const g = f.across(c, e + over, 1), sg = Math.sign((g.at(1, 0, 0)[0] - g.at(0, 0, 0)[0]) * f.n[0] + (g.at(1, 0, 0)[2] - g.at(0, 0, 0)[2]) * f.n[1]) || 1, L = deep + over, [a, b] = sg > 0 ? [-L, 0] : [0, L], half = c - u0 + over, fall = rise / (c - u0), top = y1 + rise + T;
  for (const s of [1, -1]) {
    const q = (u, p, h) => [u, s * p, top - p * fall + h]; m.flat(g, [q(a, 0, 0), q(b, 0, 0), q(b, half, 0), q(a, half, 0)], [0, s * fall, 1], cover); m.flat(g, [q(a, 0, -T), q(b, 0, -T), q(b, half, -T), q(a, half, -T)], [0, 0, -1], look); if (trim !== look) block(m, g, a, b, s > 0 ? half - 0.02 : -half - 0.005, s > 0 ? half + 0.005 : -half + 0.02, top - half * fall - 0.17, top - half * fall - 0.01, trim, { back: true }); slateEdge(m, g, a, b, s * half, top - half * fall, fall, cover, { way: s });
    block(m, f, 0, half + 0.02, e + over - 0.03, e + over, -0.15, 0.0, trim, { back: true, c: 0.004, way: ([u, p, h]) => [c + s * u, p, top - u * fall + h] }); // the boards up its gable
  }
  ridge(m, g, a, b, 0, top + 0.07, fall, tile, { r: 0.1, long: 0.35 });
  if (!closed && !glazed) m.flat(f, [[u0, e - 0.01, y1], [u1, e - 0.01, y1], [c, e - 0.01, y1 + rise]], [0, 1, 0], look);
}

// Squared granite laid in courses, every block its own shade and a finger's breadth proud of the mortar: a wall of the kit with stones over it.
// tones are the blocks' colours, high and long their least and greatest size; `low` the height the darker foot reaches; rag: how far a corner may stray, for stones only roughly squared;
// vary: how unlike each other in shade; skin: the texture of their faces; swell: how far the middle of a stone bellies out before its edges, close to, as rough faces do under paint (P1378).
// skip: { u0, u1, y0, y1 } where something stands out of the wall and no stone may, as a lintel. fill: thin stones in what a course leaves over and under an opening, which is bare mortar otherwise.
const odd = (a, b) => { const t = Math.sin(a * 127.1 + b * 311.7) * 43758.5453; return t - Math.floor(t); };
export function ashlar(m, f, wall, { tones, look: far, mortar, high = [0.24, 0.4], long = [0.35, 0.95], seed = 1, low = 0, joint = 0.011, rag = 0, vary = 0.24, skin = LAYER.concrete, swell = 0, split = 0, rough = 0, skip = [], fill = false } = {}) {
  if (m.level < 2) { m.wall(f, { ...wall, look: far }); return; }
  m.wall(f, { ...wall, look: mortar });
  const { u0, u1, o = 0, y0, top } = wall, holes = [...(wall.holes ?? []), ...skip], roof = (u) => { for (let i = 1; i < top.length; i++) if (u <= top[i][0] + 1e-6) { const [a, p] = top[i - 1], [b, q] = top[i]; return p + ((q - p) * (u - a)) / (b - a || 1); } return top.at(-1)[1]; };
  const most = Math.max(...top.map((t) => t[1])), J = joint, P = o + 0.012;
  for (let y = y0, i = 0; y < most - 0.05; i++) {
    const h = Math.min(high[0] + (high[1] - high[0]) * odd(i, seed), most - y);
    for (let u = u0 - long[1] * odd(i, seed + 9), k = 0; u < u1 - 0.02; k++) {
      const w = long[0] + (long[1] - long[0]) * odd(i * 31 + k, seed + 3), t = tones[Math.floor(odd(i * 17 + k, seed + 5) * tones.length)], shade = (0.98 - vary / 2 + vary * odd(i + k * 13, seed + 7)) * (y < low ? 0.62 : 1), look = { layer: skin, color: t.map((v) => v * shade) };
      // what of the block is left beside the openings, and under a sloping head
      let parts = [[Math.max(u0, u) + J, Math.min(u1, u + w) - J]]; u += w; const [pa, pb] = parts[0];
      if (fill) for (const q of holes) if (q.y0 < y + h - 0.03 && q.y1 > y + 0.03) { const a = Math.max(pa, q.u0), b = Math.min(pb, q.u1); if (b - a < 0.05) continue; if (y + h - q.y1 > 0.05) stone(a, b, q.y1, y + h - q.y1, look, i, k + 50, true); if (q.y0 - y > 0.05) stone(a, b, y, q.y0 - y, look, i, k + 60, true); }
      for (const q of holes) if (q.y0 < y + h - 0.03 && q.y1 > y + 0.03) parts = parts.flatMap(([a, b]) => (q.u1 <= a || q.u0 >= b ? [[a, b]] : [[a, q.u0], [q.u1, b]]));
      // in rough walls one place in the course may hold two stones, one on the other, and the smaller of them two side by side (P1496)
      const cutAt = h > 0.22 && odd(k * 11 + 3, i + seed) < split ? 0.36 + 0.3 * odd(k, i * 9 + seed) : 0, stones = !cutAt ? parts.map(([a, b]) => [a, b, y, h, look, 0]) : parts.flatMap(([a, b]) => { const c = a + (b - a) * (0.35 + 0.3 * odd(k + 5, i + seed)), t2 = tones[Math.floor(odd(i * 7 + k, seed + 11) * tones.length)], other = { layer: skin, color: t2.map((v) => v * shade) }, low2 = cutAt < 0.5 && b - a > 0.3, up2 = !low2 && b - a > 0.3, row = (two, y2, h2, l, n) => (two ? [[a, c - J, y2, h2, l, n], [c + J, b, y2, h2, look, n + 1]] : [[a, b, y2, h2, l, n]]); return [...row(low2, y, h * cutAt, look, 20), ...row(up2, y + h * cutAt, h * (1 - cutAt), other, 30)]; });
      for (const [a, b, y1, h1, look1, own] of stones) stone(a, b, y1, h1, look1, i, k + own, own > 0);
    }
    y += h;
  }
  function stone(a, b, y, h, look, i, k, small) {
    while (a < b && roof(a) < y + J + 0.03) a += 0.02; while (b > a && roof(b) < y + J + 0.03) b -= 0.02; // no stone's foot stands out past a gable's slope
    const p = Math.min(y + h - J, roof(a) - 0.01), q = Math.min(y + h - J, roof(b) - 0.01); if (b - a < 0.05 || Math.max(p, q) < y + J + 0.03) return;
    const e = 0.02 * odd(k, i + seed), c = (v) => Math.max(y + J, v); // a corner knocked off here and there
    if (!rag || b - a < Math.min(0.2, rag * 3.3)) { m.flat(f, [[a, P, y + J], [b, P, y + J + e], [b, P, c(q)], [a, P, c(p - e)]], [0, 1, 0], look); return; }
    const R = small ? Math.min(rag, (h - 2 * J) * 0.26, (b - a) * 0.17) : rag, r = (n) => R * odd(k * 7 + n, i * 3 + seed + n), s = Math.min(0.09, (b - a) * 0.2), F = P + 0.012 * odd(k, i + 40); // eight sides, none quite true, and its face a little forward of its neighbour's
    const ring = [[a + s + r(9), F, y + J + r(1) * 0.4], [b - s - r(10), F, y + J + r(2) * 0.4], [b - r(3) * 0.4, F, y + J + R * 0.4 + r(4) * 1.4 + 0.002], [b - r(5) * 0.4, F, c(q - r(6) * 1.6)], [b - s - r(11), F, c(q - r(7) * 0.4)], [a + s + r(12), F, c(p - r(8) * 0.4)], [a + r(13) * 0.4, F, c(p - r(14) * 1.6)], [a + r(15) * 0.4, F, y + J + r(16) * 1.6]].map(([u, z, v]) => [u, z, Math.min(v, Math.max(p, q))]);
    if (!swell || m.level < 3) { m.flat(f, ring, [0, 1, 0], look); return; }
    if (rough) { // a split stone: full nearly to its edge, its face broken into small uneven planes, `rough` deep (P1381)
      const c0 = (a + b) / 2, c1 = ring.reduce((t, v) => t + v[2], 0) / 8, turn = (n, g, d) => ring.map(([u, , v], j) => { const g2 = g * (0.93 + 0.14 * odd(k * 3 + j, i + seed + n)); return [c0 + (u - c0) * g2, F + swell * d + rough * (odd(j + k * 5, i * 3 + seed + n) - 0.5), c1 + (v - c1) * g2]; }), rows = [ring, turn(1, 0.86, 0.85), turn(2, 0.52, 1)], top = [c0, F + swell + rough * 0.7 * (odd(k, i + seed + 60) - 0.6), c1];
      for (let j = 0; j < 8; j++) { const e2 = (j + 1) % 8; for (const [p2, q2] of [[rows[0], rows[1]], [rows[1], rows[2]]]) { m.flat(f, [p2[j], p2[e2], q2[e2]], [0, 1, 0], look); m.flat(f, [p2[j], q2[e2], q2[j]], [0, 1, 0], look); } m.flat(f, [rows[2][j], rows[2][e2], top], [0, 1, 0], look); }
      return;
    }
    const cu = (a + b) / 2, cy = ring.reduce((t, v) => t + v[2], 0) / 8, out = F + swell * (0.35 + 0.65 * r(17) / R), face = ring.map(([u, , v], n) => { const g = 0.45 + 0.42 * odd(k + n, i * 5 + seed); return [cu + (u - cu) * g, out + swell * 0.8 * (odd(n + k * 3, i + seed) - 0.5), cy + (v - cy) * g]; }), tip = [cu, out, cy];
    ring.forEach((v, n) => { const e2 = (n + 1) % 8; m.flat(f, [v, ring[e2], face[e2], face[n]], [0, 1, 0], look); m.flat(f, [face[n], face[e2], tip], [0, 1, 0], look); });
  }
}

// A wall of rough stones fitted close together, as the old granite walls of the islands are (P980, P983): big ones, small ones packed between, every face worn round, thin pointing. Close to only; from
// further off it is the kit's wall in `look`. size: how far apart the stones are, across and up; big: the share of large ones; joint: the pointing between two stones; swell: how far a face stands out;
// round: 0 leaves the corners sharp, 1 makes boulders; tones: the stones' colours; stain, lichen: what lies over them in patches, a colour and how much of the wall it takes; vary: how unlike in shade;
// grain: how far apart the points of a face are; skip: { u0, u1, y0, y1 } where something stands out of the wall and no stone may, as a lintel.
export function packed(m, f, wall, { tones, look, mortar, size = [0.42, 0.26], big = 0.14, joint = 0.016, swell = 0.045, round = 0.6, stain = null, lichen = null, vary = 0.22, grain = 0.05, skip = [], seed = 1 }) {
  if (m.level < 3) { m.wall(f, { ...wall, look }); return; }
  m.wall(f, { ...wall, look: mortar }); const { u0, u1, o = 0, y0, top } = wall, holes = [...(wall.holes ?? []), ...skip], [W, H] = size, peak = Math.max(...top.map((t) => t[1])), k = W / H, seeds = [], R = (a, b) => odd(a + seed * 1.37, b + seed * 0.71);
  // where the stones are: rough courses, then the large ones push their neighbours out
  for (let y = y0 - H * 0.4, i = 0; y < peak + H; i++) { const h = H * (0.7 + 0.6 * R(i, 1)); for (let u = u0 - W * R(i, 2), j = 0; u < u1 + W; j++) { const w = W * (0.55 + 0.95 * R(i * 41 + j, 3)); seeds.push([u + w / 2, (y + h / 2 + (R(i * 41 + j, 4) - 0.5) * h * 0.3) * k, R(i * 41 + j, 5) < big ? W * (0.75 + 0.45 * R(i * 41 + j, 6)) : 0, i * 41 + j]); u += w; } y += h; }
  const giants = seeds.filter((s) => s[2]), kept = seeds.filter((s) => !giants.some((g) => g !== s && Math.hypot(g[0] - s[0], g[1] - s[1]) < g[2] && (!s[2] || g[3] < s[3])));
  const slopes = top.slice(1).map((q, i) => [top[i], q]).filter(([p, q]) => q[0] - p[0] > 1e-6);
  const clip = (pts, a, b, c) => { const out = []; pts.forEach((p, i) => { const q = pts[(i + 1) % pts.length], s = a * p[0] + b * p[1] - c, t = a * q[0] + b * q[1] - c; if (s <= 0) out.push(p); if (s < 0 !== t < 0 && s !== t) { const r = s / (s - t); out.push([p[0] + (q[0] - p[0]) * r, p[1] + (q[1] - p[1]) * r]); } }); return out; }; // what is left where a·u + b·y is under c
  const lump = (u, y, n) => Math.sin(u * 23 + n * 9.1 + Math.sin(y * 17 + n)) * Math.sin(y * 27 + n * 4.7 + Math.sin(u * 13));
  for (const s of kept) {
    const [su, sy, , id] = s, wide = W * 2.4; let pts = [[su - wide, sy - wide], [su + wide, sy - wide], [su + wide, sy + wide], [su - wide, sy + wide]];
    for (const g of kept) { const a = g[0] - su, b = g[1] - sy, d2 = a * a + b * b; if (g === s || d2 > wide * wide * 2) continue; const own = (s[2] || W * 0.5) ** 2, other = (g[2] || W * 0.5) ** 2, t = 0.5 + (0.32 * (own - other)) / d2; pts = clip(pts, a, b, a * su + b * sy + d2 * Math.max(0.2, Math.min(0.8, t))); if (pts.length < 3) break; }
    pts = pts.map(([a, b]) => [a, b / k]); const Y = sy / k; pts = clip(pts, -1, 0, -u0); pts = clip(pts, 1, 0, u1); pts = clip(pts, 0, -1, -y0);
    for (const [p, q] of slopes) { const g = (q[1] - p[1]) / (q[0] - p[0]); if (slopes.length < 3 || (su >= p[0] && su <= q[0])) pts = clip(pts, -g, 1, p[1] - g * p[0]); }
    for (const q of holes) { const cut = [[q.u0 - su, 1, 0, q.u0], [su - q.u1, -1, 0, -q.u1], [Y - q.y1, 0, -1, -q.y1], [q.y0 - Y, 0, 1, q.y0]].sort((a, b) => b[0] - a[0])[0]; if (pts.some(([a, b]) => a > q.u0 && a < q.u1 && b > q.y0 && b < q.y1) || (Math.min(...pts.map((p) => p[0])) < q.u1 && Math.max(...pts.map((p) => p[0])) > q.u0 && Math.min(...pts.map((p) => p[1])) < q.y1 && Math.max(...pts.map((p) => p[1])) > q.y0)) pts = clip(pts, cut[1], cut[2], cut[3]); }
    pts = pts.filter((p, i) => { const q = pts[(i + 1) % pts.length]; return Math.hypot(p[0] - q[0], p[1] - q[1]) > 0.015; }); if (pts.length < 3) continue;
    let area = 0, cu = 0, cy = 0; pts.forEach((p, i) => { const q = pts[(i + 1) % pts.length], c = p[0] * q[1] - q[0] * p[1]; area += c / 2; cu += ((p[0] + q[0]) * c) / 6; cy += ((p[1] + q[1]) * c) / 6; }); if (area < 0.004) continue; cu /= area; cy /= area;
    // drawn in for the pointing, its corners worn off, its outline a little uneven
    const J = joint * (0.35 + 0.5 * R(id, 7));
    let ring = pts; { const n = pts.length; for (let i = 0; i < n; i++) { const p = pts[i], q = pts[(i + 1) % n], a = q[1] - p[1], b = p[0] - q[0], l = Math.hypot(a, b) || 1; ring = clip(ring, a / l, b / l, (a * p[0] + b * p[1]) / l - J); } } if (ring.length < 3) continue;
    for (const c1 of [0.1 + 0.12 * round, 0.24]) ring = ring.flatMap((p, i) => { const q = ring[(i + 1) % ring.length], l = Math.hypot(q[0] - p[0], q[1] - p[1]), c = Math.min(c1, (0.05 + 0.07 * round) / (l || 1)); return [[p[0] + (q[0] - p[0]) * c, p[1] + (q[1] - p[1]) * c], [q[0] - (q[0] - p[0]) * c, q[1] - (q[1] - p[1]) * c]]; });
    // rings of points from the edge in, about `grain` apart all over the face, so that no fan of long thin pieces shows
    const total = ring.reduce((t, p, i) => t + Math.hypot(p[0] - ring[(i + 1) % ring.length][0], p[1] - ring[(i + 1) % ring.length][1]), 0), reach = Math.sqrt(area), along = (n) => { const out = []; let i = 0, gone = 0; for (let h = 0; h < n; h++) { const want = (total * (h + 0.25)) / n; for (;;) { const p = ring[i % ring.length], q = ring[(i + 1) % ring.length], l = Math.hypot(p[0] - q[0], p[1] - q[1]); if (gone + l >= want || i > ring.length * 2) { const t = l ? (want - gone) / l : 0; out.push([p[0] + (q[0] - p[0]) * t, p[1] + (q[1] - p[1]) * t]); break; } gone += l; i++; } } return out; };
    const T = swell * (0.55 + 0.6 * R(id, 8)) * Math.min(1.3, 0.35 + reach * 1.9), tilt = [(R(id, 9) - 0.5) * 0.09, (R(id, 10) - 0.5) * 0.09], base = tones[Math.floor(R(id, 11) * tones.length)].map((v) => v * (1 - vary / 2 + vary * R(id, 12)));
    const steps = [[1, 0], [1 - Math.min(0.2, 0.016 / reach), 0.6], [1 - Math.min(0.36, 0.05 / reach), 0.95]], deep = Math.max(1, Math.round((reach * 0.5) / grain) - 1); for (let i = 1; i < deep; i++) steps.push([steps[2][0] * (1 - i / deep), 1.05]); const rows = steps.length, P = [], tri = [], N = [], K = [], UV = [], counts = steps.map(([e]) => Math.max(5, Math.round((total * e) / grain))), start = [], rowOf = [];
    counts[1] = counts[0]; const rough = (u, y) => lump(u, y, id) + 0.8 * (chance(Math.round(u * 31) * 1.3 + Math.round(y * 31) * 7.7 + id) - 0.5), face = (p, z) => o + 0.004 + T * z + (z ? (p[0] - cu) * tilt[0] + (p[1] - cy) * tilt[1] + T * 0.36 * z * rough(p[0], p[1]) : 0);
    steps.forEach(([e, z], r) => { start.push(P.length); for (const q of along(counts[r])) { const p = [cu + (q[0] - cu) * e, cy + (q[1] - cy) * e]; P.push([p[0], face(p, z), p[1]]); rowOf.push(r); } }); start.push(P.length); P.push([cu, face([cu, cy], 1.07), cy]); rowOf.push(rows);
    for (let r = 0; r < rows; r++) { const a = counts[r], b = r === rows - 1 ? 0 : counts[r + 1]; if (!b) { for (let i = 0; i < a; i++) tri.push(start[r] + i, start[r] + ((i + 1) % a), start[rows]); continue; } for (let i = 0, h = 0; i < a || h < b;) if (h >= b || (i < a && (i + 1) / a <= (h + 1) / b)) { tri.push(start[r] + (i % a), start[r] + ((i + 1) % a), start[r + 1] + (h % b)); i++; } else { tri.push(start[r] + (i % a), start[r + 1] + ((h + 1) % b), start[r + 1] + (h % b)); h++; } }
    const sum = P.map(() => [0, 0, 0]); for (let i = 0; i < tri.length; i += 3) { const [a, b, c] = [P[tri[i]], P[tri[i + 1]], P[tri[i + 2]]], v = b.map((x, j) => x - a[j]), w = c.map((x, j) => x - a[j]), g = [v[1] * w[2] - v[2] * w[1], v[2] * w[0] - v[0] * w[2], v[0] * w[1] - v[1] * w[0]], s2 = g[1] < 0 ? -1 : 1; for (const j of [0, 1, 2]) for (const h of [0, 1, 2]) sum[tri[i + j]][h] += g[h] * s2; }
    P.forEach((p, i) => {
      const r = rowOf[i], g = sum[i], l = Math.hypot(...g) || 1, [gu, go, gy] = g.map((v) => v / l); N.push([f.t[0] * gu + f.n[0] * go, gy, f.t[1] * gu + f.n[1] * go]);
      let c = base.map((v) => v * (r === 0 ? 0.5 : r === 1 ? 0.84 : 1) * (0.76 + 0.48 * R(id * 3 + i, 13))); const over = (q, t) => { c = c.map((v, j) => v + (q[j] - v) * t); };
      if (stain) over(stain.color, Math.max(0, Math.min(0.75, (lump(p[0] * 0.23, p[2] * 0.21, 3) * 0.5 + 0.5 + 0.35 * (R(id, 14) - 0.5) + stain.much - 1) * 2.2)));
      if (lichen && r > 0 && R(id * 5 + i, 15) < lichen.much) over(lichen.color, 0.35 + 0.45 * R(id * 5 + i, 16)); K.push(c); UV.push([p[0] * 2 + id * 0.37, p[2] * 2 + id * 0.19]);
    });
    m.mesh.patch(P.map(([a, b, c]) => f.at(a, b, c)), N, K, UV, tri, LAYER.concrete);
  }
}

// A boulder worn smooth, for walls and gateways of field stones (P980): as cobble, but round to the eye close to. tones: its colours, one chosen; lichen: as in packed. sides: how many round and up, close to. square: 0 to 1, from an egg towards a squared block with worn edges (P1058); rough: how uneven its face is. way: moves a point [along, across, up], for one that leans or slopes. cut: so many flat faces knocked off it, for broken stone (P1637).
export function boulder(m, f, u, o, y, [l, w, h], turn, seed, { tones, lichen = null, sides = [18, 9], square = 0, rough = 0.05, way = null, cut = 0 }) {
  const faces = Array.from({ length: cut }, (_, i) => { const a = i * 2.39996 + seed * 3.1, b = 1.5 * chance(seed * 2.3 + i * 4.7) - 0.4, r = Math.hypot(1, b); return [Math.cos(a) / r, Math.sin(a) / r, b / r, 0.29 + 0.1 * chance(seed + i * 6.1)]; });
  const knock = (e) => { const s = [e[0] / l, e[1] / w, e[2] / h]; for (const F of faces) { const d = s[0] * F[0] + s[1] * F[1] + s[2] * F[2] - F[3]; if (d > 0) for (let n = 0; n < 3; n++) s[n] -= d * F[n]; } return [s[0] * l, s[1] * w, s[2] * h]; };
  const near = m.level > 2, U = near ? sides[0] : square ? 8 : 7, V = near ? sides[1] : 4, E = (a, b) => a + (b - a) * square, calm = E(1, 0.4), c = Math.cos(turn), k = Math.sin(turn), P = [], N = [], K = [], UV = [], tri = [], base = tones[Math.floor(chance(seed * 3.7) * tones.length)].map((v) => v * (0.88 + 0.24 * chance(seed * 1.9)));
  for (let j = 0; j <= V; j++) for (let i = 0; i <= U; i++) {
    const a = ((i % U) / U) * 6.28318, b = -1.5708 + (j / V) * 3.14159, C = Math.cos(a), S = Math.sin(a), e = (v, q) => Math.sign(v) * Math.abs(v) ** q, q = j % V === 0 ? 1 : 1 + 0.09 * calm * Math.sin(a * 2 + seed * 1.7) + 0.07 * calm * Math.sin(a * 3 + b * 2.4 + seed) + (near && j && j < V ? rough * (chance(i % U + j * 19 + seed * 5) - 0.5) : 0), r = Math.max(0, Math.cos(b)) ** E(0.62, 0.2) * q, up = (h / 2) * e(Math.sin(b), E(0.85, 0.36)) * q, [p, v, z] = (way ?? (cut ? knock : same))([e(C, E(0.8, 0.3)) * r * l / 2, e(S, E(0.8, 0.3)) * r * w / 2, up]);
    P.push(f.at(u + c * p - k * v, o + k * p + c * v, y + z)); const g = rough > 0.1 ? 0.7 + 0.5 * chance(i % U + j * 13 + seed) : 0.86 + 0.26 * chance(i % U + j * 13 + seed), low = 0.72 + 0.28 * Math.min(1, j / V * 2); let t = base.map((x) => x * g * low); if (lichen && j > V / 3 && chance(i % U * 3 + j * 7 + seed * 2) < lichen.much) t = t.map((x, n) => x + (lichen.color[n] - x) * 0.6); K.push(t); UV.push([(i / U) * (l + w) * 1.5 + seed, (j / V) * h * 1.4]);
  }
  for (let j = 0; j < V; j++) for (let i = 0; i < U; i++) { const a = j * (U + 1) + i, b = a + U + 1; if (j) tri.push(a + 1, a, b); if (j < V - 1) tri.push(a + 1, b, b + 1); }
  const sum = new Map(), key = (i) => { const j = Math.floor(i / (U + 1)); return j === 0 || j === V ? -1 - j : j * (U + 1) + (i % (U + 1)) % U; }; for (let i = 0; i < tri.length; i += 3) { const [a, b, d] = [P[tri[i]], P[tri[i + 1]], P[tri[i + 2]]], v = b.map((x, n) => x - a[n]), z = d.map((x, n) => x - a[n]), g = [v[1] * z[2] - v[2] * z[1], v[2] * z[0] - v[0] * z[2], v[0] * z[1] - v[1] * z[0]]; for (const n of [0, 1, 2]) { const q = key(tri[i + n]), t = sum.get(q) ?? [0, 0, 0]; sum.set(q, t.map((x, d2) => x + g[d2])); } }
  P.forEach((_, i) => { const g = sum.get(key(i)) ?? [0, 1, 0], z = Math.hypot(...g) || 1; N.push(g.map((x) => x / z)); }); m.mesh.patch(P, N, K, UV, tri, LAYER.concrete);
}

// The curved head of an opening `w` in a wall (P1478): what the wall fills in above a flat arch that springs `rise` below the hole's top, its underside `depth` deep, and the
// window's own frame following it at the back. Lay it over a hole cut square to the arch's crown.
export function segment(m, f, w, { o = 0, rise = 0.12, look, paint = null, depth = 0.13 }) {
  const n = m.level > 2 ? 12 : 6, W = w.u1 - w.u0, r = (W * W) / 8 / rise + rise / 2, at = (i, g = 0) => { const u = w.u0 + (W * i) / n, d = u - (w.u0 + w.u1) / 2; return [u, w.y1 - r + Math.sqrt(r * r - d * d) - g]; }, back = o - depth, q = (pts, out, l) => m.flat(f, pts, out, l);
  for (let i = 0; i < n; i++) {
    const [a, y] = at(i), [b, z] = at(i + 1); q([[a, o, y], [b, o, z], [b, o, w.y1 + 1e-3], [a, o, w.y1 + 1e-3]], [0, 1, 0], look); q([[a, back, y], [b, back, z], [b, o, z], [a, o, y]], [0, 0, -1], look);
    if (paint) q([[a, back + 0.068, y - 0.05], [b, back + 0.068, z - 0.05], [b, back + 0.068, z], [a, back + 0.068, y]], [0, 1, 0], paint);
  }
}

// A black carriage lamp on a bracket, standing `out` from the wall at o, its cap's foot at y (P1512, P1478).
export function carriageLamp(m, f, u, o, y, out = 0.16) {
  const g = o + out, [x, , z] = f.at(u, g, 0), black = PAINTS.black, lathe = (rings, look, sides = 6) => m.mesh.lathe({ x, z, sides, rings, ...look }); if (m.level < 2) return;
  block(m, f, u - 0.05, u + 0.05, o, o + 0.04, y - 0.22, y - 0.02, black); m.mesh.bar(f.at(u, o + 0.03, y), f.at(u, g, y + 0.03), 0.012, black, 5);
  lathe([[0.04, y - 0.36], [0.06, y - 0.34], [0.065, y - 0.32]], black); lathe([[0.058, y - 0.32], [0.075, y - 0.08]], { ...PAINTS.cream, color: lin(0xb9b7a8) }); lathe([[0.095, y - 0.08], [0.09, y - 0.06], [0.03, y + 0.02], [0.012, y + 0.06], [0.001, y + 0.07]], black);
  if (m.level > 2) for (let i = 0; i < 6; i++) { const a = (i / 6) * 6.2832; m.mesh.bar([x + Math.cos(a) * 0.06, y - 0.32, z + Math.sin(a) * 0.06], [x + Math.cos(a) * 0.078, y - 0.08, z + Math.sin(a) * 0.078], 0.006, black, 4); }
}

// Bare or oiled wood of colour `hex` in frame f: the grain runs along the piece, 'u' the wall's way, 'o' out from it or 'y' upright.
export function timber(f, hex, way = 'u', seed = 0) {
  const flat = (p) => (p[0] - f.x) * f.t[0] + (p[2] - f.z) * f.t[1], out = (p) => (p[0] - f.x) * f.n[0] + (p[2] - f.z) * f.n[1];
  const uv = { u: (p) => [flat(p) * 0.2 + seed, (p[1] + out(p)) * 4.5], o: (p) => [out(p) * 0.2 + seed, (p[1] + flat(p)) * 4.5], y: (p) => [p[1] * 0.2 + seed, (flat(p) + out(p)) * 4.5] }[way];
  return { layer: LAYER.concrete, color: lin(hex), uv };
}

// Shiplap: painted boards laid level, each with a hollow along its top that catches the light and a lip that throws a shadow line. span: y => [left, right], so that a wall may
// narrow, lean or run up into a gable; holes as in Maker.wall, which draws the wall behind and its windows. high: how much of a board shows (P1435: 18.5 cm). vary: how far one board's tone strays from the next's.
export function shiplap(m, f, { o = 0, y0, y1, span, holes = [] }, look, { high = 0.185, thick = 0.02, seed = 1, vary = 0.06 } = {}) {
  if (m.level < 3) return;
  for (let y = y0, i = 0; y < y1 - 0.02; y += high, i++) {
    const h = Math.min(high, y1 - y), k = y + h * 0.84, t = y + h, [a, b] = span(y), [p, q] = span(k), [c, d] = span(t), shade = 1 - vary + 2 * vary * chance(i * 3.7 + seed), tone = (k2) => ({ ...look, color: look.color.map((v) => Math.min(255, v * shade * k2)) }), paint = tone(1), lit = tone(1.3), dim = tone(0.45), z = y + 0.011;
    if (b - a < 0.05) continue;
    let parts = [[-1e9, 1e9]]; for (const g of holes) if (g.y0 < t - 0.02 && g.y1 > y + 0.02) { // what is left of this board over an opening or under it
      for (const [v, w] of [[y, g.y0], [g.y1, t]]) if (w - v > 0.01) m.flat(f, [[g.u0, o + thick, v], [g.u1, o + thick, v], [g.u1, o + thick, w], [g.u0, o + thick, w]], [0, 1, 0], paint); parts = parts.flatMap(([l, r]) => (g.u1 <= l || g.u0 >= r ? [[l, r]] : [[l, g.u0], [g.u1, r]])); }
    for (const [l, r] of parts) {
      const L = (u) => Math.max(l, Math.min(u, r)), P = o + thick, A = [L(a), P, y], B = [L(b), P, y], C = [L(q), P, k], D = [L(p), P, k], E = [L(d), o, t], G = [L(c), o, t]; if (B[0] - A[0] < 0.02) continue;
      const [v, w] = span(z), A2 = [L(v), P, z], B2 = [L(w), P, z]; // the hollow takes the light, the lip lies in its own shadow
      m.flat(f, [A2, B2, C, D], [0, 1, 0], paint); m.flat(f, [A, B, B2, A2], [0, 1, 0], dim); m.flat(f, [D, C, ...(E[0] - G[0] > 0.01 ? [E, G] : [E])], [0, 1, 1], lit); m.flat(f, [[A[0], o, y], [B[0], o, y], B, A], [0, 0, -1], dim);
    }
  }
}

// A line of [u, o] corners moved out by g, square to each stretch of it, its two ends kept on the wall they meet: for sills and cornices that run round something.
export function outset(plan, g) {
  const n = plan.slice(1).map(([u, o], i) => { const du = u - plan[i][0], d = o - plan[i][1], L = Math.hypot(du, d); return [-d / L, du / L]; });
  return plan.map(([u, o], i) => {
    if (i && i < plan.length - 1) { const [a, b] = [n[i - 1], n[i]], k = g / (1 + a[0] * b[0] + a[1] * b[1]); return [u + (a[0] + b[0]) * k, o + (a[1] + b[1]) * k]; }
    const m = n[i ? i - 1 : 0]; return Math.abs(m[0]) < 0.01 ? [u, o + m[1] * g] : [u + g / m[0], o]; // where the moved stretch meets the wall's own line
  });
}

// A moulding run round `plan`: its shape is a line of [out, y] from its foot to its top.
export function moulding(m, f, plan, line, look) {
  for (let i = 1; i < line.length; i++) {
    const [g, y] = line[i - 1], [h, z] = line[i], A = outset(plan, g), B = outset(plan, h);
    for (let k = 1; k < plan.length; k++) { const du = plan[k][0] - plan[k - 1][0], d = plan[k][1] - plan[k - 1][1], L = Math.hypot(du, d); m.flat(f, [[...A[k - 1], y], [...A[k], y], [...B[k], z], [...B[k - 1], z]], [(-d / L) * (z - y), (du / L) * (z - y), g - h], look); }
  }
}
const lid = (m, f, plan, g, y, look, up = 1) => m.flat(f, outset(plan, g).map(([u, o]) => [u, o, y]), [0, 0, up], look);
const CROWN = [[0.012, -0.25], [0.012, -0.16], [0.03, -0.155], [0.03, -0.105], [0.055, -0.1], [0.065, -0.075], [0.1, -0.045], [0.115, -0.03], [0.115, 0]]; // a cornice, down from its top
export function dentils(m, f, plan, g, y0, y1, look, { pitch = 0.062, out = 0.022 } = {}) { // a row of small square teeth under a cornice
  const P = outset(plan, g);
  for (let k = 1; k < P.length; k++) {
    const [a, p] = P[k - 1], [b, q] = P[k], L = Math.hypot(b - a, q - p), t = [(b - a) / L, (q - p) / L], n = [-t[1], t[0]], N = Math.floor(L / pitch), at = (l, o, y) => [a + t[0] * l + n[0] * o, p + t[1] * l + n[1] * o, y];
    for (let i = 0; i < N; i++) { const l = (L - N * pitch) / 2 + pitch * (i + 0.22), r = l + pitch * 0.56; m.flat(f, [at(l, out, y0), at(r, out, y0), at(r, out, y1), at(l, out, y1)], [...n, 0], look); m.flat(f, [at(l, 0, y0), at(r, 0, y0), at(r, out, y0), at(l, out, y0)], [0, 0, -1], look); for (const [e, s] of [[l, -1], [r, 1]]) m.flat(f, [at(e, 0, y0), at(e, out, y0), at(e, out, y1), at(e, 0, y1)], [t[0] * s, t[1] * s, 0], look); }
  }
}

// Cast-iron railings set in a wall's top, as Victorian terraces have (Church Street, P1493): round bars under a flat rail, on each a diamond knob and a spearhead, and a stout turned post at each end asked for.
// They stand along u at o, from foot(u) or foot to rail(u) or rail; ends: [left, right], which have a post. Only near to: further off the bars are too thin to be drawn at all.
export function castRail(m, f, { u0, u1, o = 0, foot, rail, gap = 0.155, look = PAINTS.black, ends = [true, true] }) {
  if (m.level < 2) return;
  const F = typeof foot === 'function' ? foot : () => foot, R = typeof rail === 'function' ? rail : () => rail, near = m.level > 2, n = Math.max(1, Math.round((u1 - u0) / gap)), turnedAt = (u, rings, sides) => { const [x, , z] = f.at(u, o, 0); m.mesh.lathe({ x, z, sides, rings: rings.map(([r, y]) => [r, R(u) + y]), ...look }); };
  const slip = (a, b, lo, hi) => { for (const s of [1, -1]) m.flat(f, [[a, o, lo(a)], [b, o, lo(b)], [b, o, hi(b)], [a, o, hi(a)]], [0, s, 0], look); };
  if (near) block(m, f, u0, u1, o - 0.021, o + 0.021, -0.008, 0.008, look, { c: 0.002, back: true, way: ([u, p, y]) => [u, p, R(u) + y] }); else slip(u0, u1, (u) => R(u) - 0.01, (u) => R(u) + 0.01);
  const w = 0.011;
  for (let i = 0; i <= n; i++) {
    const u = u0 + ((u1 - u0) * i) / n, post = (i === 0 && ends[0]) || (i === n && ends[1]); if ((i === 0 || i === n) && !post) continue;
    if (!near) { slip(u - w * (post ? 2 : 1), u + w * (post ? 2 : 1), F, (v) => R(v) + (post ? 0.3 : 0.22)); if (!post) m.flat(f, [[u - 0.04, o, R(u) + 0.05], [u, o, R(u) + 0.01], [u + 0.04, o, R(u) + 0.05], [u, o, R(u) + 0.09]], [0, 1, 0], look); continue; }
    m.mesh.bar(f.at(u, o, F(u) - 0.03), f.at(u, o, R(u)), post ? 0.027 : 0.0105, look, post ? 10 : 6);
    if (post) turnedAt(u, [[0.04, -0.03], [0.044, 0], [0.04, 0.03], [0.026, 0.045], [0.026, 0.07], [0.05, 0.11], [0.05, 0.13], [0.03, 0.17], [0.024, 0.19], [0.042, 0.215], [0.04, 0.24], [0.02, 0.265], [0.024, 0.285], [0.018, 0.31], [0.001, 0.33]], 10);
    else { turnedAt(u, [[0.014, 0.006], [0.04, 0.05], [0.014, 0.094]], 4); turnedAt(u, [[0.012, 0.092], [0.02, 0.115], [0.013, 0.135], [0.02, 0.152], [0.022, 0.17], [0.001, 0.258]], 6); }
  }
}

// A bay of sashes in painted timber, three sides of it, under a cornice with teeth and a flat lead top (P1371). u0..u1: where it meets the wall; it stands `deep` out and its sides slant
// over `splay`. y0: the underside of its sill; y1: the top of its cornice, under the lead. style: the window of each side; ends: that of the two slanting ones.
// foot: { y, look, in } a wall under it, or what it stands on; top: false where something stands on it. post, rail, head: the timber beside, under and over the glass.
export function sashBay(m, f, o, { u0, u1, deep = 0.6, splay = 0.5, y0, y1, look = PAINTS.white, style = { split: [], grid: [2, 2] }, ends = style, post = 0.1, rail = 0.13, head = 0.3, foot = null, top = true, cap = null, reeds = 0, lead = LEAD, teeth = true }) { // cap: { y, in, over, look, hip }: slates in place of the lead, falling from a flat edge `in` from either end on the wall, at y; reeds: how many round beads run up each corner post
  const plan = [[u0, o], [u0 + splay, o + deep], [u1 - splay, o + deep], [u1, o]], fine = m.level > 1;
  if (foot) { const P = outset(plan, -(foot.in ?? 0.04)); for (let k = 1; k < 4; k++) { const du = P[k][0] - P[k - 1][0], d = P[k][1] - P[k - 1][1]; m.flat(f, [[...P[k - 1], foot.y], [...P[k], foot.y], [...P[k], y0 + 0.01], [...P[k - 1], y0 + 0.01]], [-d, du, 0], foot.look); } }
  for (let k = 1; k < 4; k++) {
    const A = f.at(...plan[k - 1], 0), B = f.at(...plan[k], 0), g = new f.constructor(A[0], A[2], B[0] - A[0], B[2] - A[2]), L = Math.hypot(B[0] - A[0], B[2] - A[2]);
    m.wall(g, { u0: 0, u1: L, o: 0, y0: y0 + 0.06, top: [[0, y1], [L, y1]], look, holes: [{ u0: post, u1: L - post, y0: y0 + 0.07 + rail, y1: y1 - head, deep: 0.035, sill: false, style: k === 2 ? style : ends, make: 'sash', paint: look, ajar: false }] });
    if (reeds && m.level > 2) for (const c of [post / 2, L - post / 2]) for (let i = 0; i < reeds; i++) { const u = c + (i - (reeds - 1) / 2) * (post * 0.62 / reeds); m.mesh.bar(g.at(u, 0.002, y0 + 0.24), g.at(u, 0.002, y1 - 0.34), post * 0.24 / reeds, look, 6); }
  }
  if (fine) { lid(m, f, plan, 0.075, y0, look, -1); moulding(m, f, plan, [[0.075, y0], [0.075, y0 + 0.045], [0.02, y0 + 0.07], [0, y0 + 0.07]], look); moulding(m, f, plan, CROWN.map(([g, y]) => [g, y1 + y]), look); if (teeth) dentils(m, f, plan, 0.012, y1 - 0.215, y1 - 0.165, look); }
  if (cap) {
    const { y, in: far = 0.7, over = 0.17, look: slate, hip = slate } = cap, E = outset(plan, over), T = 0.03, tip = [[u0 + far, o, y], [u1 - far, o, y]], a = E.map(([u, q]) => [u, q, y1 + T]);
    lid(m, f, plan, over, y1, look, -1); moulding(m, f, plan, [[over, y1], [over, y1 + T]], slate); m.flat(f, [a[0], a[1], tip[0]], [-1, 0.6, 1], slate); m.flat(f, [a[1], a[2], tip[1], tip[0]], [0, 1, 1], slate); m.flat(f, [a[2], a[3], tip[1]], [1, 0.6, 1], slate);
    if (fine) { for (const [p, q] of [[a[1], tip[0]], [a[2], tip[1]]]) m.mesh.bar(f.at(...p), f.at(...q), 0.022, hip, m.level > 2 ? 6 : 4); m.box(f, tip[0][0] - 0.05, tip[1][0] + 0.05, o - 0.01, o + 0.03, y - 0.02, y + 0.05, hip); }
    return;
  }
  if (!top) { if (fine) lid(m, f, plan, 0.115, y1, look); return; }
  if (fine) moulding(m, f, plan, [[0.1, y1], [0.135, y1], [0.135, y1 + 0.035]], lead); lid(m, f, plan, fine ? 0.135 : 0, y1 + 0.035, lead);
}

// A street door between pilasters, under a cornice (P1371): the leaf stands back between panelled sides, with a half-round light over it. u0, u1: its opening; y0: the leaf's foot;
// y1: the leaf's head; pil: a pilaster's width, standing `out` from the wall; deep: how far back the leaf is; foot: where the pilasters stand; top: the cornice's top; plinth: the height of their blocks.
export function streetDoor(m, f, o, { u0, u1, y0, y1, pil = 0.33, out = 0.2, deep = 0.18, foot = y0 - 0.3, top, plinth = 0.46, look = PAINTS.white, paint: leaf, kind = 'panel', knocker = true }) {
  const e = o + out, b = o - deep, y2 = top - 0.2, B = (a, c, p, q, h, t, l = look, k = 0.006) => block(m, f, a, c, p, q, h, t, l, { c: k }), W = u1 - u0, fine = m.level > 1;
  for (const [s, a] of [[-1, u0 - pil], [1, u1]]) {
    const c = a + pil, w = pil * 0.09; B(a, c, o - 0.02, e + 0.025, foot, foot + plinth); B(a + w, c - w, o - 0.02, e, foot + plinth, y2, look, 0.012);
    if (fine) { B(a + w - 0.012, c - w + 0.012, o - 0.02, e + 0.012, foot + plinth, foot + plinth + 0.035); for (const [lo, hi, g] of [[0.46, 0.41, 0.02], [0.41, 0.14, 0.055], [0.14, 0.05, 0.085], [0.05, 0, 0.11]]) B(a + w * 0.6, c - w * 0.6, o - 0.02, e + g, y2 - lo, y2 - hi, look, 0.012); } // the block that carries the cornice, stepping out
    const x = s < 0 ? u0 + 0.004 : u1 - 0.004, side = (p, q, h, t, d) => m.flat(f, [[x - s * d, p, h], [x - s * d, q, h], [x - s * d, q, t], [x - s * d, p, t]], [-s, 0, 0], look); side(b, e, foot, y2, 0);
    if (fine) for (const [lo, hi] of [[0.06, 0.24], [0.29, 0.6], [0.65, 0.96]]) { const h = y0 + (y1 - y0) * lo, t = y0 + (y1 - y0) * hi, p = b + 0.07, q = e - 0.05; const r = (p1, q1, h1, t1, d) => side(p1, q1, h1, t1, d); r(p, q, h, t, 0.001); for (const [i, j, k, l] of [[p, q, h, h + 0.02], [p, q, t - 0.02, t], [p, p + 0.02, h, t], [q - 0.02, q, h, t]]) block(m, f, Math.min(x, x - s * 0.003), Math.max(x, x - s * 0.003), i, j, k, l, look, { c: 0.001, back: true }); }
  }
  m.flat(f, [[u0, b, y2], [u1, b, y2], [u1, e, y2], [u0, e, y2]], [0, 0, -1], look); B(u0, u1, o, e - 0.04, y2 - 0.05, y2 + 0.02); // the head of the opening
  // over the leaf: a board cut to a half round, and the glass behind it
  const c = (u0 + u1) / 2, r = W / 2 - 0.075, base = y1 + 0.035, rise = Math.min(r * 0.95, y2 - 0.08 - base), n = m.level > 2 ? 14 : 6, at = (i) => { const t = Math.PI * (1 - i / n); return [c + r * Math.cos(t), base + rise * Math.sin(t)]; };
  if (fine) {
    for (let i = 0; i < n; i++) { const [p, h] = at(i), [q, t] = at(i + 1); m.flat(f, [[p, b, h], [q, b, t], [q, b, y2], [p, b, y2]], [0, 1, 0], look); m.flat(f, [[p, b, h], [q, b, t], [q, b - 0.05, t], [p, b - 0.05, h]], [c - (p + q) / 2, 0, base - (h + t) / 2], look); }
    for (const [p, q] of [[u0, c - r], [c + r, u1]]) m.flat(f, [[p, b, base], [q, b, base], [q, b, y2], [p, b, y2]], [0, 1, 0], look); B(u0, u1, b - 0.05, b + 0.02, y1, base);
    m.flat(f, Array.from({ length: n + 1 }, (_, i) => { const [p, h] = at(i); return [p, b - 0.04, h]; }), [0, 1, 0], { ...GLASS, seed: 3, face: [0.5, 1], uv: () => [0.25, 0.2] });
  } else m.flat(f, [[u0, b, y1], [u1, b, y1], [u1, b, y2], [u0, b, y2]], [0, 1, 0], look);
  m.door(f, b - 0.03, { u0, u1, y0, y1, kind, look: leaf, step: false, leaves: 1 });
  if (knocker && m.level > 2) { const h = y0 + (y1 - y0) * 0.74; B(c - 0.025, c + 0.025, b, b + 0.03, h - 0.02, h + 0.07, BRASS, 0.012); m.mesh.bar(f.at(c - 0.03, b + 0.035, h + 0.02), f.at(c - 0.02, b + 0.04, h - 0.07), 0.008, BRASS, 5); m.mesh.bar(f.at(c + 0.03, b + 0.035, h + 0.02), f.at(c + 0.02, b + 0.04, h - 0.07), 0.008, BRASS, 5); m.mesh.bar(f.at(c - 0.022, b + 0.04, h - 0.07), f.at(c + 0.022, b + 0.04, h - 0.07), 0.012, BRASS, 5); }
  // the cornice, broken forward over each pilaster, and its sheet of lead
  const a = u0 - pil, d = u1 + pil, plan = [[a, o], [a, e + 0.03], [d, e + 0.03], [d, o]];
  if (fine) { lid(m, f, plan, 0, y2, look, -1); moulding(m, f, plan, [[0, y2], [0.012, y2 + 0.03], [0.012, y2 + 0.07], [0.05, y2 + 0.09], [0.075, y2 + 0.13], [0.125, y2 + 0.155], [0.125, top]], look); lid(m, f, plan, 0.13, top, STONE); }
  else m.box(f, a - 0.05, d + 0.05, o, e + 0.1, y2, top, look, { under: true });
}

// A flower tub: a tapering pot under a thick rim, its earth, `size` metres across the rim. Plants are put in it by whoever stands it there.
export function tub(m, f, u, o, y, size = 0.42, look = CLAY[0]) {
  const r = size / 2, h = size * 0.82; turned(m, f, u, o, [[r * 0.68, y], [r * 0.7, y + 0.01], [r * 0.9, y + h - size * 0.17], [r, y + h - size * 0.165], [r, y + h - 0.01], [r * 0.97, y + h], [r * 0.88, y + h]], look, { sides: m.level > 2 ? 18 : 8, hole: r * 0.88 });
}

// One stone of a wall as seen from in front: a pillow with its own uneven outline, so that a boulder wall need not have backs to its stones. At o, its face standing `out`; about 60 triangles close to, 18 from further off (P1507).
export function faced(m, f, u0, u1, o, y0, y1, out, seed, look) {
  const n = m.level > 2 ? 11 : 6, rings = m.level > 2 ? [[1, -0.6], [0.93, 0.35], [0.7, 0.85]] : [[1, -0.4], [0.72, 0.8]], cu = (u0 + u1) / 2, cy = (y0 + y1) / 2, w = (u1 - u0) / 2, h = (y1 - y0) / 2;
  const P = (i, [k, d]) => { const a = ((i % n) / n) * 6.2832 + 0.35, c = Math.cos(a), s = Math.sin(a), r = 1 / (Math.abs(c) ** 5 + Math.abs(s) ** 5) ** 0.2, q = k * r * (0.97 + 0.07 * Math.sin(a * 2 + seed * 1.7) + 0.05 * Math.sin(a * 5 + seed)); return f.at(cu + c * q * w, o + out * (d + 0.25 * Math.sin(a * 3 + seed * 2.3 + k * 4) * (1 - k * 0.6)), cy + s * q * h); };
  for (let j = 1; j < rings.length; j++) for (let i = 0; i < n; i++) m.mesh.poly([P(i, rings[j - 1]), P(i + 1, rings[j - 1]), P(i + 1, rings[j]), P(i, rings[j])], look);
  const tip = f.at(cu + 0.2 * w * Math.sin(seed), o + out, cy + 0.2 * h * Math.cos(seed * 1.3)); for (let i = 0; i < n; i++) m.mesh.poly([P(i, rings.at(-1)), P(i + 1, rings.at(-1)), tip], look);
}

// One of the boulders a wall is laid of: rounded underneath as well as above, its middle at u, o, y in a frame. [long, wide, high]
export function cobble(m, f, u, o, y, [l, w, h], turn, seed, skin) {
  const [x, , z] = f.at(u, o, 0), U = m.level > 2 ? 10 : 7, V = m.level > 2 ? 6 : 4, c = Math.cos(turn), k = Math.sin(turn), P = (i, j) => { const a = ((i % U) / U) * 6.2832, b = -1.25 + (j / V) * 2.65, q = 1 + 0.1 * Math.sin(a * 2 + seed * 1.7) + 0.08 * Math.sin(a * 3 + b * 3 + seed), r = Math.cos(b) ** 0.55 * q, p = Math.cos(a) * r * l / 2, v = Math.sin(a) * r * w / 2; return [x + c * p - k * v, y + (h / 2) * Math.sin(b) * (j === V ? 1 : q), z + k * p + c * v]; };
  for (let j = 0; j < V; j++) for (let i = 0; i < U; i++) { const q = [P(i + 1, j), P(i, j), P(i, j + 1), P(i + 1, j + 1)]; m.mesh.poly(q, skin); } m.mesh.poly(Array.from({ length: U }, (_, i) => P(U - 1 - i, V)), skin);
}
