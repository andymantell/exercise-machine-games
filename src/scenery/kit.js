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
const DOORS = ['blue', 'green', 'white', 'grey', 'navy', 'red', 'sage', 'varnish'];

export const chance = (n) => { const s = Math.sin(n * 12.9898 + 4.1) * 43758.5453; return s - Math.floor(s); };
const seedOf = (f, u, y) => Math.round((f.x + f.t[0] * u) * 10) * 0.37 + Math.round((f.z + f.t[1] * u) * 10) * 0.73 + Math.round(y * 10) * 1.9; // the same window always has the same luck
const same = (p) => p;

// A block with its edges taken off, `c` wide. way: moves a point (u, o, y), for things that lean or turn. back: a face behind too.
export function block(m, f, u0, u1, o0, o1, y0, y1, look, { c = 0.004, back = false, way = same } = {}) {
  c = Math.min(c, (u1 - u0) * 0.3, (y1 - y0) * 0.3, (o1 - o0) * 0.6); if (!(c > 0)) return;
  const p = (u, o, y) => way([u, o, y]), q = (pts, out) => m.flat(f, pts.map((v) => p(...v)), out, look), a = u0 + c, b = u1 - c, d = y0 + c, e = y1 - c, g = o1 - c;
  if (m.level < 3) { q([[u0, o1, y0], [u1, o1, y0], [u1, o1, y1], [u0, o1, y1]], [0, 1, 0]); for (const [s, x] of [[-1, u0], [1, u1]]) q([[x, o0, y0], [x, o1, y0], [x, o1, y1], [x, o0, y1]], [s, 0, 0]); if (m.level > 1) for (const [s, y] of [[-1, y0], [1, y1]]) q([[u0, o0, y], [u1, o0, y], [u1, o1, y], [u0, o1, y]], [0, 0, s]); return; } // from further off
  q([[a, o1, d], [b, o1, d], [b, o1, e], [a, o1, e]], [0, 1, 0]);
  q([[u0, o0, d], [u0, g, d], [u0, g, e], [u0, o0, e]], [-1, 0, 0]); q([[u1, o0, d], [u1, g, d], [u1, g, e], [u1, o0, e]], [1, 0, 0]);
  q([[a, o0, y1], [b, o0, y1], [b, g, y1], [a, g, y1]], [0, 0, 1]); q([[a, o0, y0], [b, o0, y0], [b, g, y0], [a, g, y0]], [0, 0, -1]);
  q([[u0, g, d], [a, o1, d], [a, o1, e], [u0, g, e]], [-1, 1, 0]); q([[u1, g, d], [b, o1, d], [b, o1, e], [u1, g, e]], [1, 1, 0]);
  q([[a, g, y1], [b, g, y1], [b, o1, e], [a, o1, e]], [0, 1, 1]); q([[a, g, y0], [b, g, y0], [b, o1, d], [a, o1, d]], [0, 1, -1]);
  for (const [s, x, i] of [[-1, u0, a], [1, u1, b]]) for (const [t, y, j] of [[-1, y0, d], [1, y1, e]]) { q([[x, o0, j], [x, g, j], [i, g, y], [i, o0, y]], [s, 0, t]); q([[x, g, j], [i, o1, j], [i, g, y]], [s, 1, t]); }
  if (back) q([[u0, o0, d], [u0, o0, e], [a, o0, y1], [b, o0, y1], [u1, o0, e], [u1, o0, d], [b, o0, y0], [a, o0, y0]], [0, -1, 0]);
}

const LEAN = (y1, out) => ([u, o, y]) => [u, o + (y1 - y) * out, y]; // hung at its top, y1, and pushed out
const SWING = (u0, turn) => ([u, o, y]) => [u0 + (u - u0) * Math.cos(turn), o + Math.abs(u - u0) * Math.sin(turn), y]; // hinged at its side, u0

// One light: a frame of `bar` round its glass, with small bars. all: the whole window, so that its curtains hang right across every light of it.
function light(m, f, u0, u1, o, y0, y1, look, all, { bar = 0.045, thick = 0.04, grid = [1, 1], way = same, foot = 1.35 } = {}) {
  if (u1 - u0 < bar * 2.2 || y1 - y0 < bar * 2.5) return;
  const b = (a, z, p, q, t = thick, c = 0.004) => block(m, f, a, z, o, o + t, p, q, look, { way, c }), i = u0 + bar, j = u1 - bar, k = y0 + bar * foot, l = y1 - bar, w = 0.011;
  b(u0, i, y0, y1); b(j, u1, y0, y1); b(i, j, y0, k); b(i, j, l, y1);
  for (let n = 1; n < grid[0]; n++) { const c = i + ((j - i) * n) / grid[0]; b(c - w, c + w, k, l, thick * 0.85, 0.006); }
  for (let n = 1; n < grid[1]; n++) { const c = k + ((l - k) * n) / grid[1]; b(i, j, c - w, c + w, thick * 0.8, 0.006); }
  const g = o + thick * 0.4, pts = [[i, g, k], [j, g, k], [j, g, l], [i, g, l]], at = new Map(pts.map((p) => [f.at(...way(p)).join(), [p[0] - all.u0, p[2] - all.y0]]));
  m.flat(f, pts.map(way), [0, 1, 0], { ...GLASS, seed: all.seed, face: [all.u1 - all.u0, all.y1 - all.y0], uv: (p) => at.get(p.join()) });
}

// A window in the hole u0..u1, y0..y1, its back at o. style: as Maker.window has them. make: 'sash' or 'casement', or by its shape. ajar: whether one of its lights may stand open.
export function window(m, f, o, { u0, u1, y0, y1, style = 'cross', frame = 0.065, look, make, ajar = true, bars }) {
  const paint = look && look.open === PAINT ? look : look ? { ...PAINTS.white, color: look.color } : PAINTS.white, own = typeof style === 'object', W = u1 - u0, H = y1 - y0, n = own ? style.split.length + 1 : typeof style === 'number' ? style : { cross: 2, pair: 2, tall: 1, one: 1, door: 2 }[style] ?? 1;
  const s = seedOf(f, u0, y0), all = { u0, u1, y0, y1, seed: Math.floor(chance(s) * 255) }, B = (a, b, c, d, t = 0.05, from = 0) => block(m, f, a, b, o + from, o + t, c, d, paint), w = Math.min(frame * 0.75, W * 0.1), edge = [u0 + w];
  m.flat(f, [[u0, o - 0.05, y0], [u1, o - 0.05, y0], [u1, o - 0.05, y1], [u0, o - 0.05, y1]], [0, 1, 0], DARK);
  B(u0, u0 + w, y0, y1, 0.062, -0.05); B(u1 - w, u1, y0, y1, 0.062, -0.05); B(u0 + w, u1 - w, y1 - w, y1, 0.062, -0.05); block(m, f, u0, u1, o - 0.05, o + 0.095, y0, y0 + w * 0.9, paint, { way: ([u, p, y]) => [u, p, y > y0 + 0.02 ? y - (p - o) * 0.16 : y] }); // its own sill falls outward
  for (let i = 1; i < n; i++) { const c = u0 + W * (own ? style.split[i - 1] : i / n); B(c - w * 0.5, c + w * 0.5, y0 + w * 0.9, y1 - w, 0.062, -0.05); edge.push(c); }
  edge.push(u1 - w);
  const luck = chance(s + 7), open = ajar && luck < 0.16 ? Math.floor(chance(s + 3) * n) : -1, low = y0 + w * 0.9, high = y1 - w;
  for (let i = 0; i < n; i++) {
    const a = edge[i] + (i ? w * 0.5 : 0), b = edge[i + 1] - (i < n - 1 ? w * 0.5 : 0), wide = b - a, tall = high - low, vent = own ? style.vent?.[i] : style === 'cross' || style === 'tall' ? 0.6 : 0, grid = (own && style.grid) || bars || [1, 1];
    const sash = make ? make === 'sash' : own ? !!style.grid && tall > wide * 1.25 : style === 'tall' || (n === 1 && tall > wide * 1.3) || (style === 'cross' && tall > wide * 1.7);
    if (sash) { // two sashes, the upper before the lower, with horns on its stiles
      const mid = low + tall * (style.vent?.[i] || 0.5), up = i === open ? 0.05 + chance(s + 5) * Math.min(0.22, tall * 0.2) : 0, g = [grid[0], Math.max(1, Math.round(grid[1] / 2))];
      light(m, f, a, b, o - 0.035, low + up, mid + 0.02 + up, paint, all, { bar: 0.042, thick: 0.034, grid: g, foot: 1.7 }); light(m, f, a, b, o + 0.004, mid - 0.02, high, paint, all, { bar: 0.042, thick: 0.034, grid: g, foot: 0.9 });
      for (const u of [a, b - 0.034]) block(m, f, u, u + 0.034, o + 0.006, o + 0.034, mid - 0.075, mid - 0.018, paint, { c: 0.01 });
    } else if (vent) { // an opening light over a fixed one
      const mid = low + tall * vent; B(a, b, mid - w * 0.42, mid + w * 0.42, 0.058, -0.05);
      light(m, f, a, b, o - 0.005, low, mid - w * 0.42, paint, all, { bar: 0.03, grid }); light(m, f, a + 0.003, b - 0.003, o + 0.022, mid + w * 0.42 + 0.003, high - 0.003, paint, all, { bar: 0.045, way: i === open ? LEAN(high, 0.25 + 0.3 * luck / 0.16) : same });
    } else { // a casement, hung at its outer side
      const opens = n < 3 || i === 0 || i === n - 1, way = i === open && opens && wide < 0.8 ? (i ? SWING(b, 0.35 + luck * 2) : SWING(a, 0.35 + luck * 2)) : same;
      light(m, f, a + (opens ? 0.003 : 0), b - (opens ? 0.003 : 0), opens ? o + 0.022 : o, low + (opens ? 0.003 : 0), high - (opens ? 0.003 : 0), paint, all, { bar: opens ? 0.048 : 0.03, grid, way });
    }
  }
}

export const doorPaint = (f, u, y) => PAINTS[DOORS[Math.floor(chance(seedOf(f, u, y) + 11) ** 1.3 * DOORS.length)]];

// A door in the hole u0..u1, y0..y1, its back at o. kind: 'farm' (glass in small panes over upright boards), 'boards', 'stable' (in two halves), 'panel', 'half' (glass above), 'glazed', 'garage', or by its size and luck.
export function door(m, f, o, { u0, u1, y0, y1, kind, look, frame = PAINTS.white, step = true, panes, leaves = u1 - u0 > 1.25 ? 2 : 1 }) {
  const W = u1 - u0, s = seedOf(f, u0, y0), k = chance(s + 2); look ??= doorPaint(f, u0, y0); kind ??= W > 1.9 ? 'garage' : W > 1.25 ? 'boards' : k < 0.34 ? 'boards' : k < 0.5 ? 'stable' : k < 0.75 ? 'half' : 'panel';
  const w = Math.min(0.065, W * 0.08), B = (a, b, c, d, t, l = look, from = -0.02, e = 0.004) => block(m, f, a, b, o + from, o + t, c, d, l, { c: e }), all = { u0, u1, y0, y1, seed: Math.floor(k * 255) };
  m.flat(f, [[u0, o - 0.02, y0], [u1, o - 0.02, y0], [u1, o - 0.02, y1], [u0, o - 0.02, y1]], [0, 1, 0], DARK);
  B(u0, u0 + w, y0, y1, 0.07, frame); B(u1 - w, u1, y0, y1, 0.07, frame); B(u0 + w, u1 - w, y1 - w, y1, 0.07, frame);
  if (step) block(m, f, u0 - 0.03, u1 + 0.03, o - 0.02, o + 0.17, y0 - 0.06, y0 + 0.035, STONE, { c: 0.012 });
  const y = y0 + 0.045, top = y1 - w - 0.004;
  for (let i = 0; i < leaves; i++) {
    const L = (u1 - u0 - 2 * w) / leaves, a = u0 + w + L * i + 0.003, b = a + L - 0.006, right = leaves > 1 ? i === 0 : k * 7 % 1 < 0.5, H = top - y, lock = right ? b - 0.06 : a + 0.06, hinge = right ? 1 : -1;
    const boards = (p, q) => { const n = Math.max(3, Math.round((b - a) / 0.125)); for (let j = 0; j < n; j++) B(a + ((b - a) * j) / n + 0.001, a + ((b - a) * (j + 1)) / n - 0.001, p, q, 0.026 + 0.002 * chance(s + j)); };
    const strap = (h) => { const e = right ? a : b, l = (b - a) * 0.62; B(Math.min(e, e + hinge * l), Math.max(e, e + hinge * l), h - 0.018, h + 0.018, 0.034, IRON, 0.02, 0.003); };
    if (kind === 'boards' || kind === 'garage') { boards(y, top); for (const h of kind === 'garage' ? [0.12, 0.5, 0.88] : [0.14, 0.86]) strap(y + H * h); }
    else if (kind === 'stable') { const h = y + H * 0.52; boards(y, h - 0.003); boards(h + 0.003, top); B(a, b, h - 0.04, h - 0.005, 0.045, look, 0.02); for (const g of [0.1, 0.42, 0.62, 0.92]) strap(y + H * g); }
    else {
      const e = kind === 'farm' ? 0.075 : 0.1, glass = kind === 'glazed' ? y + 0.22 : kind === 'half' ? y + H * 0.46 : kind === 'farm' ? y + H * 0.42 : Infinity, rails = kind === 'panel' ? [y, y + H * 0.42, y + H * 0.76, top] : kind === 'half' || kind === 'farm' ? [y, glass, top] : [y, top];
      B(a, a + e, y, top, 0.03); B(b - e, b, y, top, 0.03); rails.forEach((r, j) => { const h = j === 0 ? [r, r + 0.2] : j === rails.length - 1 ? [r - 0.11, r] : [r - 0.09, r + 0.09]; B(a + e, b - e, h[0], h[1], 0.03); });
      if (glass < Infinity) light(m, f, a + e - 0.03, b - e + 0.03, o - 0.012, glass + (kind === 'glazed' ? 0 : 0.06), top - 0.08, look, all, { bar: 0.045, thick: 0.034, grid: panes ?? (kind === 'half' ? [2, k < 0.62 ? 2 : 3] : kind === 'farm' ? [2, 3] : [1, 1]) });
      const c = (a + b) / 2; rails.slice(1).forEach((r, j) => {
        const p = rails[j] + (j ? 0.09 : 0.2), q = r - (j === rails.length - 2 ? 0.11 : 0.09); if (q > glass) return;
        if (kind === 'farm') { const n = Math.max(3, Math.round((b - a - 2 * e) / 0.09)), l = (b - a - 2 * e) / n; for (let t = 0; t < n; t++) B(a + e + l * t + 0.002, a + e + l * (t + 1) - 0.002, p, q, 0.016); return; }
        B(c - 0.045, c + 0.045, p, q, 0.03); for (const [g, h] of [[a + e, c - 0.045], [c + 0.045, b - e]]) { B(g, h, p, q, 0.006); B(g + 0.035, h - 0.035, p + 0.035, q - 0.035, 0.018, look, 0, 0.012); } // a panel, raised in its middle
      });
      if (kind !== 'farm') B(c - 0.13, c + 0.13, y + H * (kind === 'panel' ? 0.42 : 0.43) - 0.02, y + H * (kind === 'panel' ? 0.42 : 0.43) + 0.02, 0.036, BRASS, 0.02, 0.003);
    }
    if (kind !== 'garage' || i === 0) { const h = y + Math.min(1.02, H * 0.5); B(lock - 0.02, lock + 0.02, h - 0.09, h + 0.09, 0.038, kind === 'boards' || kind === 'stable' ? IRON : BRASS, 0.02, 0.003); B(lock - (right ? 0.1 : 0.01), lock + (right ? 0.01 : 0.1), h + 0.015, h + 0.035, 0.075, kind === 'boards' || kind === 'stable' ? IRON : BRASS, 0.055, 0.006); }
  }
}

// Something turned: rings of [radius, y] about (u, o), smooth round. open: a dark hole down its top.
function turned(m, f, u, o, rings, look, { sides = 14, hole = 0 } = {}) {
  const [x, , z] = f.at(u, o, 0), last = rings.at(-1); m.mesh.lathe({ x, z, rings: [...rings, [hole || 0.001, last[1]]], sides, ...look });
  if (hole) m.mesh.poly(Array.from({ length: sides }, (_, i) => { const t = (-i / sides) * Math.PI * 2; return [x + hole * Math.cos(t), last[1] - 0.01, z + hole * Math.sin(t)]; }), DARK);
}

// Chimney pots: a roll top, a taper, a tall one with bands, a square-shouldered one under a cowl.
export const POTS = { roll: [[0.13, 0], [0.115, 0.04], [0.105, 0.26], [0.13, 0.28], [0.135, 0.31], [0.12, 0.33]], taper: [[0.14, 0], [0.14, 0.05], [0.12, 0.06], [0.1, 0.36], [0.115, 0.37], [0.115, 0.4]], tall: [[0.14, 0], [0.125, 0.05], [0.115, 0.3], [0.135, 0.31], [0.135, 0.35], [0.112, 0.37], [0.105, 0.6], [0.13, 0.62], [0.13, 0.66]], short: [[0.12, 0], [0.12, 0.14], [0.135, 0.15], [0.135, 0.18]] };

// A chimney from y0 to y1, w along u and l across. look: its shaft's finish. drip: how far up slates are bedded round it to throw the rain clear of the roof.
export function chimney(m, f, { u, o, y0, y1, l = 0.9, w = 0.55, look, pots = 2, pot, clay: fired, drip = true, cope = STONE }) {
  const s = seedOf(f, u, o), B = (g, a, b, k, c = 0.012) => block(m, f, u - w / 2 - g, u + w / 2 + g, o - l / 2 - g, o + l / 2 + g, a, b, k, { c, back: true }), names = Object.keys(POTS), kind = pot ?? names[Math.floor(chance(s) * names.length)];
  B(0, y0, y1 - 0.14, look, 0.015); B(0.035, y1 - 0.14, y1 - 0.07, look); B(0.06, y1 - 0.07, y1, cope);
  if (drip) for (const d of [0, 0.016]) B(0.055 - d, y1 - 0.62 + d, y1 - 0.605 + d, LEAD, 0.004);
  const long = l >= w, n = pots; m.flat(f, [[u - w / 2 + 0.02, o - l / 2 + 0.02, y1 + 0.004], [u + w / 2 - 0.02, o - l / 2 + 0.02, y1 + 0.004], [u + w / 2 - 0.02, o + l / 2 - 0.02, y1 + 0.004], [u - w / 2 + 0.02, o + l / 2 - 0.02, y1 + 0.004]], [0, 0, 1], cope);
  for (let i = 0; i < n; i++) {
    const c = (i - (n - 1) / 2) * Math.min(0.42, ((long ? l : w) - 0.1) / n), U = long ? u : u + c, O = long ? o + c : o, rings = POTS[kind], clay = PAINTS[fired] ?? CLAY[Math.floor(chance(s + 1 + (chance(s + 9) < 0.2 ? i : 0)) * CLAY.length)];
    turned(m, f, U, O, [[0.22, y1], [0.19, y1 + 0.05], [0.125, y1 + 0.1]], cope, { sides: 12 }); turned(m, f, U, O, rings.map(([r, y]) => [r, y1 + 0.04 + y]), clay, { hole: rings.at(-1)[0] - 0.03 });
  }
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

// A porch against the wall at o. kind: 'gabled' (closed: low walls, windows, a door in its end), 'open' (a gabled roof on posts), 'hood' (a gabled roof on brackets) or 'lean' (closed, under one slope).
// wall: its low walls' finish; door: 'front' or 'side'.
// Glass in a painted frame from y0 up to `top`, a line of [u, y] from left to right that may slope: posts at `at` (their middles, between u0 and u1), rails right
// across at the heights `rails`. For porches, gables and garden rooms, whose glass is cut to the roof.
export function glazing(m, f, o, { u0, u1, y0, top, at = [], rails = [], look = PAINTS.white, w = 0.075, seed = 90 }) {
  const roof = (u) => { for (let i = 1; i < top.length; i++) if (u <= top[i][0] + 1e-6) { const [a, p] = top[i - 1], [b, q] = top[i]; return p + ((q - p) * (u - a)) / (b - a || 1); } return top.at(-1)[1]; };
  const inside = top.filter(([u, y], i) => u > u0 + 1e-3 && u < u1 - 1e-3 && i), pts = [[u0, y0], [u1, y0], [u1, roof(u1)], ...inside.slice().reverse(), [u0, roof(u0)]].map(([u, y]) => [u, o - 0.03, y]);
  m.flat(f, pts, [0, 1, 0], { ...GLASS, seed, face: [u1 - u0, Math.max(...pts.map((p) => p[2])) - y0], uv: (p) => [(p[0] - f.x) * f.t[0] + (p[2] - f.z) * f.t[1] - u0, p[1] - y0] });
  const h = w / 2, far = m.level < 2, slope = (a, b, d, t) => block(m, f, a, b, o - 0.035, o + t, -d, 0, look, { way: ([u, p, y]) => [u, p, roof(u) + y] });
  for (const [a, b] of [[u0, u0 + w], [u1 - w, u1], ...(far ? [] : at.map((u) => [u - h, u + h]))]) { const H = Math.min(roof(a), roof(b)) - y0; block(m, f, a, b, o - 0.035, o + 0.02, 0, H, look, { way: ([u, p, y]) => [u, p, y > H / 2 ? roof(u) - H + y : y0 + y] }); }
  const line = [u0, ...inside.map((p) => p[0]), u1]; for (let i = 1; i < line.length; i++) slope(line[i - 1], line[i], w, 0.022);
  block(m, f, u0 - 0.02, u1 + 0.02, o - 0.035, o + 0.07, y0 - 0.02, y0 + 0.045, look);
  if (!far) for (const y of rails) { // a rail stops where the roof cuts it off
    let a = u0, b = u1; while (a < b && roof(a) < y + h) a += 0.02; while (b > a && roof(b) < y + h) b -= 0.02;
    if (b - a > 0.15) block(m, f, a, b, o - 0.035, o + 0.014, y - h * 0.8, y + h * 0.8, look);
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
