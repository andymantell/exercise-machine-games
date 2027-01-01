// The small things every house made by hand begins with: colours, where a wall faces, and how a house is handed over.
import { LAYER } from '../textures.js';
import { chance, PAINTS, block } from '../kit.js';
import { Frame, Maker, lin } from '../parts.js';

// A surface and its colour: of('concrete', 0x8b867b). Names of surfaces: LAYER in textures.js.
export const of = (layer, hex) => ({ layer: LAYER[layer], color: lin(hex) });
// Gloss paint, plastic or metal of any colour; `as`: the paint of PAINTS whose sheen it has; rough: its roughness, 0 to 255, when that is not right.
export const gloss = (hex, as = 'white', rough) => ({ ...PAINTS[as], color: lin(hex), ...(rough && { door: rough }) });
// A colour on a surface given by its number, render if none is said: paint(0xcfc8b8, LAYER.concrete).
export const paint = (hex, layer = LAYER.render) => ({ layer, color: lin(hex) });
// Colours for `tones`: hexes([0x8a7c69, 0x7b6e5c]).
export const hexes = (list) => list.map(lin);
// A colour t of the way from a to b.
export const mix = (a, b, t) => a.map((v, i) => Math.round(v + (b[i] - v) * t));
// The same surface a little lighter or darker, by luck `n`: no two stones alike.
export const tint = (look, n, by = 0.2) => ({ ...look, color: look.color.map((v) => Math.min(255, v * (1 - by / 2 + by * chance(n)))) });

// A place of a frame on the ground, [x, z].
export const xz = (f, u, o) => { const [x, , z] = f.at(u, o, 0); return [x, z]; };
// A line of [u, o] places as [x, z, y], all at height y, as hedges and paths want them.
export const placed = (f, line, y) => line.map(([u, o]) => { const [x, , z] = f.at(u, o, 0); return [x, z, y]; });
// A wall that runs outward at u, seen from its `way` side (1 from the right, -1 from the left): its frame g, and s, by which a distance out is turned into g's own u.
export const outward = (f, u, way) => { const g = f.across(u, 0, way), s = Math.sign((g.at(1, 0, 0)[0] - g.at(0, 0, 0)[0]) * f.n[0] + (g.at(1, 0, 0)[2] - g.at(0, 0, 0)[2]) * f.n[1]); return { g, s }; };
// Openings given in the front's own u or o, turned for the frame of a wall seen from behind (s -1) or from the side (`outward`'s s), left to right.
export const flipped = (s, holes) => holes.map((h) => ({ ...h, u0: Math.min(s * h.u0, s * h.u1), u1: Math.max(s * h.u0, s * h.u1) })).sort((p, q) => p.u0 - q.u0);
// The same for a back wall, in the order they were given.
export const mirrored = (holes) => holes.map((h) => ({ ...h, u0: -h.u1, u1: -h.u0 }));
// A wall between two places on the ground [x, z], the first on the left as it is seen from outside; `far` turns a distance measured from its right-hand end.
export function between([ax, az], [bx, bz]) { const f = new Frame(ax, az, bx - ax, bz - az), long = Math.hypot(bx - ax, bz - az); return { f, long, far: (u0, u1, y0, y1, style = 2, more) => ({ u0: long - u1, u1: long - u0, y0, y1, style, ...more }) }; }
// A frame of its own for a thing that stands at u, o of f: `turn`, in radians, from the way f looks towards more u.
export const turnedAt = (f, u, o, turn) => { const [x, , z] = f.at(u, o, 0), c = Math.cos(turn), s = Math.sin(turn); return new Frame(x, z, f.t[0] * c - f.n[0] * s, f.t[1] * c - f.n[1] * s); };
// The same, turned towards less u.
export const facing = (f, u, o, turn) => { const [x, , z] = f.at(u, o, 0), c = Math.cos(turn), s = Math.sin(turn); return new Frame(x, z, f.t[0] * c + f.n[0] * s, f.t[1] * c + f.n[1] * s); };
// A stretch of wall or fence between two places [u, o] of a frame: [its own frame, u from the first place, looking as f does where it runs towards more u; its length].
export const stretch = (f, [a, p], [b, q]) => { const A = f.at(a, p, 0), B = f.at(b, q, 0); return [new Frame(A[0], A[2], B[0] - A[0], B[2] - A[2]), Math.hypot(b - a, q - p)]; };
// The height of a line of [u, y] at u: lineAt(line)(u).
export const lineAt = (top) => (u) => { for (let i = 1; i < top.length; i++) if (u <= top[i][0] + 1e-6) { const [a, p] = top[i - 1], [b, q] = top[i]; return p + ((q - p) * (u - a)) / (b - a || 1); } return top.at(-1)[1]; };
// Is [u, o] inside a ring of such places?
export const inside = (ring, u, o) => { let odd = false; for (let i = 0, j = ring.length - 1; i < ring.length; j = i++) { const [a, p] = ring[i], [b, q] = ring[j]; if (p > o !== q > o && u < a + ((b - a) * (o - p)) / (q - p)) odd = !odd; } return odd; };

// The height of the land from a table of it: us and os are its columns and rows, both rising, rows[j][i] the height at us[i], os[j]; in between it slopes evenly: landTable(us, os, rows)(u, o).
export const landTable = (us, os, rows) => (u, o) => { const at = (list, v) => { let i = 0; while (i < list.length - 2 && v > list[i + 1]) i++; return [i, Math.min(1, Math.max(0, (v - list[i]) / (list[i + 1] - list[i])))]; }, [i, p] = at(us, u), [j, q] = at(os, o), row = (r) => r[i] + (r[i + 1] - r[i]) * p; return row(rows[j]) + (row(rows[j + 1]) - row(rows[j])) * q; };

// A box whose edges are taken off by c close to, and a plain one from further off: const box = edged(0.008), then box(m, f, u0, u1, o0, o1, y0, y1, look).
export const edged = (c) => (m, f, ...q) => (m.level > 2 ? block(m, f, ...q, { c, back: true }) : m.box(f, ...q, { under: true, back: true }));
// A wall of one finish, for parts that are handed a way to make their walls.
export const sheet = (m, look) => (g, w) => m.wall(g, { ...w, look });
// A house out of the functions that draw it, for made/index.js: { 112233: built(walls, roof, garden) }. m.year is the year the islands are shown as, for what has come or gone since.
export const built = (...draw) => (mesh, level, b, Make = Maker, year = 9999) => { const m = new Make(mesh, level); m.year = year; for (const d of draw) d(m); };
// The same drawing set `by` metres higher: for a house whose roofs and ground were measured from two different levels.
export const raised = (by, ...draw) => (m) => { const p = m.mesh.position, from = p.length; for (const d of draw) d(m); for (let i = from + 1; i < p.length; i += 3) p[i] += by; };

// Heights between measured ones: grid[i][j] stands at u0 + i * step, o0 + j * step. Gives (u, o) => y, for paths and gardens that are the model's own over the game's ground.
export const surveyed = (grid, u0, o0, step = 2) => (u, o) => { const n = grid.length - 1, k = grid[0].length - 1, a = Math.max(0, Math.min(n - 1e-3, (u - u0) / step)), b = Math.max(0, Math.min(k - 1e-3, (o - o0) / step)), i = Math.floor(a), j = Math.floor(b), s = a - i, t = b - j; return (grid[i][j] * (1 - t) + grid[i][j + 1] * t) * (1 - s) + (grid[i + 1][j] * (1 - t) + grid[i + 1][j + 1] * t) * s; };
