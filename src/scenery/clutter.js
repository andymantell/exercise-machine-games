// What lies about on working ground by a beach: trailers, lobster pots, fish boxes, buoys, old timbers. Each stands where a photograph shows one; sizes are
// typical ones, by eye. Made in the shared mesh, so they run in the worker too. (m, x, y, z, size, turn, fine), y the ground; turn as for boats (dinghies.js).
import { lin } from './looks.js';
import { LAYER } from './textures.js';

const paint = (hex) => ({ layer: LAYER.render, color: lin(hex) }), STEEL = paint(0x9aa0a2), RUST = paint(0x6e3a28), TYRE = paint(0x24252a), TIMBER = { layer: LAYER.boards, color: lin(0x9b9284) }, DARKWOOD = { layer: LAYER.boards, color: lin(0x4a382b) };
const BLOCK = { layer: LAYER.concrete, color: lin(0xa79c8b) }, WHITE = paint(0xe9e9e4), NET = paint(0x2f4a44), FLOATS = [0xd8574a, 0xe8794a, 0xe8b8b4, 0xe9e4d6].map(paint);
const place = (x, y, z, turn) => { const c = Math.cos(turn), s = Math.sin(turn); return (u, v, h) => [x + c * u - s * v, y + h, z + s * u + c * v]; };
const rand = (n) => { const s = Math.sin(n * 12.9898 + 4.1) * 43758.5453; return s - Math.floor(s); };

// A wheel standing on the ground, its axle across `turn`.
function wheel(m, P, u, v, r, turn, wide = 0.17) {
  const n = 9, rim = (i, w) => { const a = (i / n) * 6.2832; return P(u + Math.cos(a) * r, v + w, r + Math.sin(a) * r); }, s = [-Math.sin(turn), 0, Math.cos(turn)];
  for (let i = 0; i < n; i++) m.blade([rim(i, -wide / 2), rim(i + 1, -wide / 2), rim(i + 1, wide / 2), rim(i, wide / 2)], [Math.cos(turn) * Math.cos((i / n) * 6.28), Math.sin((i / n) * 6.28), Math.sin(turn) * Math.cos((i / n) * 6.28)], TYRE);
  for (const w of [-1, 1]) m.blade(Array.from({ length: n }, (_, i) => rim(i, (w * wide) / 2)), s.map((q) => q * w), TYRE);
}
const ball = (m, x, y, z, r, look) => m.lathe({ x, z, sides: 8, rings: [[0.01, y], [r * 0.7, y + r * 0.3], [r, y + r], [r * 0.7, y + r * 1.7], [0.01, y + r * 2]], ...look });
const beam = (m, p, q, t, look) => m.bar(p, q, t, look, 4);

export const CLUTTER = {
  // A boat trailer: a drawbar, two rails and a pair of wheels. The hitch points along `turn`.
  trailer(m, x, y, z, long, turn, fine, look = STEEL) {
    const P = place(x, y, z, turn), h = 0.42; if (!fine) { m.box({ x, z, a: turn, l: long * 0.7, w: 1.1, y0: y + 0.3, y1: y + 0.42, ...look }); return; }
    wheel(m, P, -0.18 * long, -0.72, 0.27, turn); wheel(m, P, -0.18 * long, 0.72, 0.27, turn);
    beam(m, P(-0.18 * long, -0.72, 0.27), P(-0.18 * long, 0.72, 0.27), 0.05, look);
    for (const s of [1, -1]) { beam(m, P(-0.5 * long, s * 0.55, h), P(0.18 * long, s * 0.55, h), 0.045, look); beam(m, P(0.18 * long, s * 0.55, h), P(0.5 * long, 0, 0.12), 0.045, look); }
    for (const u of [-0.48, -0.18, 0.12]) beam(m, P(u * long, -0.55, h), P(u * long, 0.55, h), 0.04, look);
  },
  // A long rusty launching cradle: a ladder of girders on four wheels, posts at its sides.
  cradle(m, x, y, z, long, turn, fine) {
    const P = place(x, y, z, turn), h = 0.55; if (fine) for (const u of [-0.3, 0.1]) for (const s of [1, -1]) wheel(m, P, u * long, s * 1.05, 0.33, turn, 0.22);
    for (const s of [1, -1]) { beam(m, P(-0.45 * long, s * 0.85, h), P(0.3 * long, s * 0.85, h), 0.09, RUST); beam(m, P(0.3 * long, s * 0.85, h), P(0.5 * long, 0, 0.3), 0.08, RUST); }
    for (const u of [-0.44, -0.2, 0.05, 0.29]) beam(m, P(u * long, -0.85, h), P(u * long, 0.85, h), 0.07, RUST);
    if (fine) for (const u of [-0.42, 0.28]) for (const s of [1, -1]) beam(m, P(u * long, s * 0.9, h), P(u * long, s * 0.95, h + 1.25), 0.045, RUST);
    if (fine) beam(m, P(-0.42 * long, 0.95, h + 0.9), P(0.05 * long, 0.95, h + 0.75), 0.04, STEEL);
  },
  axle(m, x, y, z, size, turn) { const P = place(x, y, z, turn); for (const s of [1, -1]) wheel(m, P, 0, s * 0.7, size, turn, 0.24); beam(m, P(0, -0.7, size), P(0, 0.7, size), 0.06, RUST); },
  cart(m, x, y, z, long, turn, fine) { // a small box trailer, open on top
    if (!fine) { m.box({ x, z, a: turn, l: long, w: 1.1, y0: y + 0.3, y1: y + 0.75, ...STEEL }); return; }
    const P = place(x, y, z, turn), w = 0.55, a = 0.4, b = 0.78, L = long / 2; wheel(m, P, 0, w + 0.1, 0.25, turn); wheel(m, P, 0, -w - 0.1, 0.25, turn);
    const S = Math.sin(turn), C = Math.cos(turn); for (const [p, q, n] of [[[-L, w], [L, w], [-S, 0, C]], [[-L, -w], [L, -w], [S, 0, -C]], [[L, -w], [L, w], [C, 0, S]], [[-L, -w], [-L, w], [-C, 0, -S]]]) m.blade([P(...p, a), P(...q, a), P(...q, b), P(...p, b)], n, STEEL);
    m.blade([P(-L, -w, a + 0.03), P(L, -w, a + 0.03), P(L, w, a + 0.03), P(-L, w, a + 0.03)], [0, 1, 0], paint(0x77797a)); beam(m, P(L, 0, a), P(L + 0.9, 0, 0.1), 0.035, STEEL);
  },
  beam(m, x, y, z, long, turn) { const P = place(x, y, z, turn); beam(m, P(-long / 2, 0, 0.13), P(long / 2, 0, 0.17), 0.17, TIMBER); },
  pole(m, x, y, z, high) { m.bar([x, y - 0.3, z], [x + 0.12, y + high, z], 0.06, paint(0x4f86b4), 6); },
  post(m, x, y, z, high) { m.box({ x, z, l: 0.12, w: 0.12, y0: y - 0.2, y1: y + high, ...WHITE }); },
  board(m, x, y, z, high, turn) { // a painted notice on two legs, facing along `turn`
    const P = place(x, y, z, turn); for (const s of [1, -1]) beam(m, P(0, s * 0.35, -0.2), P(0, s * 0.35, high), 0.035, DARKWOOD);
    m.box({ x, z, a: turn, l: 0.05, w: 0.85, y0: y + high * 0.35, y1: y + high, ...paint(0x2c5f8f) });
  },
  // A heap of `size` lobster pots, about 0.6 m long, domed hoops with netting over them.
  pots(m, x, y, z, size, turn, fine) {
    const each = (px, py, pz, a) => {
      const P = place(px, py, pz, a), n = 5, hoop = (u, i) => { const t = (i / n) * Math.PI; return P(u, Math.cos(t) * 0.23, 0.04 + Math.sin(t) * 0.34); };
      for (let i = 0; i < n; i++) m.blade([hoop(-0.32, i), hoop(0.32, i), hoop(0.32, i + 1), hoop(-0.32, i + 1)], [0, 0.6, 0], NET, [0.6, 0.9, 1, 0.7]);
      for (const u of [-0.32, 0.32]) m.blade(Array.from({ length: n + 1 }, (_, i) => hoop(u, i)), [Math.sign(u) * Math.cos(a), 0.1, Math.sign(u) * Math.sin(a)], paint(0x1f302d));
    };
    const wide = Math.ceil(Math.sqrt(size)), P = place(x, y, z, turn);
    for (let i = 0; i < size; i++) { const row = Math.floor(i / wide) % 2, up = Math.floor(i / (2 * wide)), [px, py, pz] = P((i % wide) * 0.72 - wide * 0.36, row * 0.55 - 0.27, up * 0.38); each(px, py, pz, turn + (rand(i + x) - 0.5) * 0.7); }
  },
  tub(m, x, y, z, size, turn, fine, look = paint(0x2f7fae)) { // a deep plastic fish box
    m.box({ x, z, a: turn, l: size, w: size * 0.75, y0: y, y1: y + 0.62, taper: -0.05, ...look }); if (fine) m.box({ x, z, a: turn, l: size * 0.88, w: size * 0.62, y0: y + 0.6, y1: y + 0.625, ...paint(0x27424f) });
  },
  floats(m, x, y, z, size, turn, fine) { for (let i = 0; i < size; i++) { const a = i * 2.4 + turn, r = 0.24 * Math.sqrt(i); ball(m, x + Math.cos(a) * r, y + (i % 5 === 4 ? 0.22 : 0), z + Math.sin(a) * r, 0.14 + 0.07 * rand(i + z), FLOATS[i % FLOATS.length]); } },
  sacks(m, x, y, z, size, turn) { for (let i = 0; i < 3; i++) m.box({ x: x + 0.05 * i, z, a: turn + 0.1 * i, l: size - 0.1 * i, w: size * 0.7, y0: y + 0.2 * i, y1: y + 0.2 * i + 0.19, taper: 0.06, ...WHITE }); },
  blocks(m, x, y, z, long, turn) { m.box({ x, z, a: turn, l: long, w: 0.45, y0: y - 0.1, y1: y + 0.66, ...BLOCK }); },
  skip(m, x, y, z, size, turn) { // a tipping skip, narrow at the foot, empty
    const P = place(x, y, z, turn), foot = size * 0.32, top = size * 0.6, h = size * 0.62, look = paint(0xc99418), at = (r, i, y0, k = 0.72) => P([-1, 1, 1, -1][i % 4] * r, [-1, -1, 1, 1][i % 4] * r * k, y0);
    for (let i = 0; i < 4; i++) { const o = [[0, -1], [1, 0], [0, 1], [-1, 0]][i], n = [Math.cos(turn) * o[0] - Math.sin(turn) * o[1], -0.4, Math.sin(turn) * o[0] + Math.cos(turn) * o[1]]; m.blade([at(foot, i, 0.05), at(foot, i + 1, 0.05), at(top, i + 1, h), at(top, i, h)], n, look); m.blade([at(foot - 0.04, i, 0.1), at(foot - 0.04, i + 1, 0.1), at(top - 0.04, i + 1, h), at(top - 0.04, i, h)], [-n[0], 0.4, -n[2]], RUST); }
    m.blade([0, 1, 2, 3].map((i) => at(foot, i, 0.12)), [0, 1, 0], RUST);
  },
  gate(m, x, y, z, long, turn) { // a field gate of five bars
    const P = place(x, y, z, turn); for (const u of [-0.5, 0.5]) beam(m, P(u * long, 0, -0.2), P(u * long, 0, 1.25), 0.07, DARKWOOD);
    for (let i = 0; i < 5; i++) beam(m, P(-long / 2, 0, 0.18 + i * 0.22), P(long / 2, 0, 0.18 + i * 0.22), 0.03, DARKWOOD); beam(m, P(-long / 2, 0, 0.18), P(long / 2, 0, 1.06), 0.03, DARKWOOD);
  },
  tyres(m, x, y, z, size, turn) { for (let i = 0; i < size; i++) m.lathe({ x: x + (i % 2) * 0.5, z: z + (i % 3 ? 0 : 0.12), sides: 10, rings: [[0.2, y + Math.floor(i / 2) * 0.2], [0.34, y + Math.floor(i / 2) * 0.2 + 0.02], [0.34, y + Math.floor(i / 2) * 0.2 + 0.17], [0.2, y + Math.floor(i / 2) * 0.2 + 0.19]], ...TYRE }); },
};
export const BIG = new Set(['trailer', 'cradle', 'skip', 'cart']); // seen from further off: the rest is only made close to
