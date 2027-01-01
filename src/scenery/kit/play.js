// What stands in a playground: timber swings, a log frame, a look-out on posts, play houses, a shelter. Each stands at u, o of a frame, at height y; `turn` is round from the way the frame looks.
import { chance, timber } from '../kit.js';
import { gloss, of, turnedAt } from './basics.js';

const LARCH = 0xa9977e, IRON = gloss(0x3c3e40, 'black'), SEAT = gloss(0x26282a, 'black'), TAN = [0xb79a62, 0xa98c56, 0xc4a86e], NEW_PINE = 0xbda26e;
const stick = (m, g, a, b, r, hex, seed = 0) => m.mesh.bar(g.at(...a), g.at(...b), r, { ...timber(g, hex, 'y', seed), whole: true }, m.level > 2 ? 10 : 4);

// A timber swing: a beam along u on two pairs of legs spread like an A, its seats on chains (Tresco's Community Centre, P1582). long: of the beam; high: its top; spread: how far apart a pair's feet stand; lean: how far the feet stand out past the beam's ends; seats: where they hang, from the middle.
export function timberSwing(m, f, u, o, y, { long = 3.2, high = 2.2, spread = 1.7, lean = 0.35, turn = 0, seats = [-0.75, 0.75], wood = LARCH, r = 0.055 } = {}) {
  if (m.level < 1) return; const g = turnedAt(f, u, o, turn), h = long / 2, top = y + high - r; stick(m, g, [-h - 0.08, 0, top], [h + 0.08, 0, top], r, wood, 1);
  for (const e of [-1, 1]) { for (const s of [-1, 1]) stick(m, g, [e * (h + lean), (s * spread) / 2, y - 0.1], [e * (h - 0.04), s * 0.05, top + 0.02], r, wood, e + s * 2); if (m.level > 1) stick(m, g, [e * (h + lean * 0.18), -spread * 0.09, top - 0.2], [e * (h + lean * 0.18), spread * 0.09, top - 0.2], r * 0.7, wood, 9); }
  if (m.level < 2) return; for (const c of seats) { const low = y + 0.48; for (const d of [-0.21, 0.21]) { m.mesh.bar(g.at(c + d, 0, top), g.at(c + d, 0.02, low + 0.02), 0.008, IRON, 4); m.mesh.bar(g.at(c + d, 0, top - 0.08), g.at(c + d, 0, top - 0.02), 0.02, IRON, 5); } m.box(g, c - 0.23, c + 0.23, -0.07, 0.11, low - 0.015, low + 0.015, SEAT, { under: true, back: true }); }
}

// Two peeled logs stood up with a third across their heads, its ends running on past them (P1582): a goal, or a frame to hang a rope from. u0, u1: where its posts stand; past: how far the cross log runs on at each end; rope: where one hangs, if any.
export function logFrame(m, f, { u0, u1, o = 0, y, high = 1.9, r = 0.075, past = [0.1, 0.3], rope = null, wood = 0xa8987c }) {
  if (m.level < 1) return; for (const u of [u0, u1]) stick(m, f, [u, o, y - 0.3], [u, o, y + high - r * 1.6], r, wood, u); stick(m, f, [u0 - past[0], o, y + high - r], [u1 + past[1], o, y + high - r * 0.8], r * 0.95, wood, 5);
  if (m.level > 2 && rope !== null) m.mesh.bar(f.at(rope, o, y + high - r * 2), f.at(rope, o, y + 0.6), 0.014, of('render', 0xb8a888), 5);
}

// A look-out on four posts: a deck with boarded sides, a hipped roof of boards over it, a ladder on one side and a slide down another (seen from the air, P106). wide: of its deck; deck, eave, peak: their heights over y; ladder, slide: which side each is on, 0 the front and on round by quarters, or null.
export function playTower(m, f, u, o, y, { wide = 1.5, deck = 1.3, eave = 2.55, peak = 3.15, turn = 0, ladder = 0, slide = 1, wood = LARCH, tones = TAN, chute = gloss(0xb9bdbf, 'grey', 120) } = {}) {
  const g = turnedAt(f, u, o, turn), h = wide / 2, near = m.level > 2, e = h + 0.14, W = (s, w = 'y') => ({ ...timber(g, wood, w, s), whole: true });
  for (const [a, b] of [[[-e, e], [e, e]], [[e, e], [e, -e]], [[e, -e], [-e, -e]], [[-e, -e], [-e, e]]]) m.flat(g, [[...a, y + eave], [...b, y + eave], [0, 0, y + peak]], [a[0] + b[0], a[1] + b[1], 2], { ...timber(g, tones[Math.round(Math.abs(a[0] + b[1]) * 3) % 3], 'u', a[0]), whole: true }); m.flat(g, [[-e, -e, y + eave], [e, -e, y + eave], [e, e, y + eave], [-e, e, y + eave]], [0, 0, -1], of('boards', 0x75664d));
  for (const a of [-h, h]) for (const b of [-h, h]) m.box(g, a - 0.05, a + 0.05, b - 0.05, b + 0.05, y - 0.1, y + eave, W(a + b), { back: true }); m.box(g, -h, h, -h, h, y + deck - 0.08, y + deck, W(3, 'u'), { under: true, back: true }); if (m.level < 1) { m.box(g, -h, h, -h, h, y + deck, y + deck + 0.7, W(4), { back: true }); return; }
  for (let k = 0; k < 4; k++) { // its four sides, each in a frame of its own
    const s = turnedAt(g, 0, 0, (k * Math.PI) / 2), way = k === ladder || k === slide, n = Math.round(wide / 0.12); if (!way) { if (!near) m.box(s, -h, h, h - 0.03, h, y + deck, y + deck + 0.72, W(k)); else for (let i = 0; i < n; i++) { const a = -h + (wide * i) / n; m.box(s, a + 0.006, a + wide / n - 0.006, h - 0.02, h + 0.005 * (i % 2), y + deck - 0.1, y + deck + 0.72 + 0.03 * chance(i + k), { ...timber(s, tones[i % 3], 'y', i) }, { back: true }); } m.box(s, -h, h, h - 0.05, h + 0.02, y + deck + 0.68, y + deck + 0.76, W(k, 'u'), { under: true, back: true }); }
    if (k === ladder && m.level > 1) { for (const a of [-0.24, 0.24]) stick(m, s, [a, h + 0.55, y - 0.05], [a, h + 0.02, y + deck + 0.5], 0.035, wood, a); for (let i = 1; i < 5; i++) { const t = (i * 0.27) / (deck + 0.55); stick(m, s, [-0.24, h + 0.55 - 0.53 * t, y + i * 0.27], [0.24, h + 0.55 - 0.53 * t, y + i * 0.27], 0.022, wood, i); } }
    if (k === slide) { const L = deck * 1.55, line = [[h - 0.02, deck + 0.02], [h + 0.25, deck - 0.03], [h + L * 0.82, 0.3], [h + L, 0.24]]; for (let i = 1; i < line.length; i++) { const [p, q] = line[i - 1], [v, w] = line[i], fall = [0, (q - w) / (v - p), 1]; m.flat(s, [[-0.22, p, y + q], [0.22, p, y + q], [0.22, v, y + w], [-0.22, v, y + w]], fall, chute); m.flat(s, [[-0.22, p, y + q - 0.02], [0.22, p, y + q - 0.02], [0.22, v, y + w - 0.02], [-0.22, v, y + w - 0.02]], fall.map((x) => -x), chute); for (const a of [-0.22, 0.22]) for (const d of [-1, 1]) m.flat(s, [[a, p, y + q - 0.02], [a, v, y + w - 0.02], [a, v, y + w + 0.14], [a, p, y + q + 0.14]], [d, 0, 0], chute); } if (m.level > 1) for (const a of [-0.2, 0.2]) m.mesh.bar(s.at(a, h + L * 0.82, y + 0.3), s.at(a, h + L * 0.82, y - 0.05), 0.02, IRON, 5); }
  }
}

// A play house: four white walls, a door without a leaf, a window beside it, a pitched roof (from the air, P106). Its front looks along +o. l: its front; w: how deep.
export function playHouse(m, f, u, o, y, { l = 1.9, w = 1.6, eave = 1.25, top = 1.95, turn = 0, look = of('boards', 0xe9e7e0), roof = of('boards', 0xdedcd5), dark = of('render', 0x35312c) } = {}) {
  const g = turnedAt(f, u, o, turn), a = l / 2, b = w / 2, e = 0.12, k = (top - eave) / a, gable = (o, s) => m.flat(g, [[-a, o, y - 0.05], [a, o, y - 0.05], [a, o, y + eave], [0, o, y + top], [-a, o, y + eave]], [0, s, 0], look); gable(b, 1); gable(-b, -1);
  for (const s of [-1, 1]) { m.flat(g, [[s * a, -b, y - 0.05], [s * a, b, y - 0.05], [s * a, b, y + eave], [s * a, -b, y + eave]], [s, 0, 0], look); const P = (t, q, d) => [s * (a + e) * t, q * (b + e), y + top - k * (a + e) * t + d]; for (const [d, n] of [[0.05, 1], [0, -1]]) m.flat(g, [P(0, -1, d), P(0, 1, d), P(1, 1, d), P(1, -1, d)], [s * k * n, 0, n], roof); if (m.level > 1) for (const q of [-1, 1]) m.flat(g, [P(0, q, -0.03), P(1, q, -0.03), P(1, q, 0.05), P(0, q, 0.05)], [0, q, 0], roof); }
  if (m.level < 1) return; const hole = (p, q, c, d) => { m.flat(g, [[p, b + 0.006, c], [q, b + 0.006, c], [q, b + 0.006, d], [p, b + 0.006, d]], [0, 1, 0], dark); if (m.level > 1) for (const [x, z, v, t] of [[p - 0.05, p, c, d], [q, q + 0.05, c, d], [p - 0.05, q + 0.05, d, d + 0.05]]) m.box(g, x, z, b, b + 0.025, v, t, roof, { under: true }); }; hole(-a + 0.25, -a + 0.8, y, y + 1.1); hole(0.15, 0.62, y + 0.55, y + 0.98);
}

// A shelter of new pine, four posts under a lean of boards (P1582). long: along u; deep: back from o; high: [its front, its back]; past: how far the roof stands out at each side.
export function pineShelter(m, f, u, o, y, { long = 2.4, deep = 1.6, high = [1.95, 1.6], turn = 0, past = 0.2, wood = NEW_PINE } = {}) {
  const g = turnedAt(f, u, o, turn), h = long / 2, near = m.level > 2, L = (s, w) => ({ ...timber(g, wood, w, s), whole: true }), k = (high[0] - high[1]) / deep, Y = (q) => y + high[0] + k * q;
  for (const a of [-h, h]) for (const q of [0, -deep]) m.box(g, a - 0.045, a + 0.045, q - 0.045, q + 0.045, y - 0.1, Y(q), L(a + q, 'y'), { back: true }); const n = near ? 9 : 1, A = past, B = -deep - past;
  for (let i = 0; i < n; i++) { const p = A + ((B - A) * i) / n, q = A + ((B - A) * (i + 1)) / n + (near ? 0.01 : 0), a = -h - past, b = h + past, P = (d) => [[a, p, Y(p) + d], [b, p, Y(p) + d], [b, q, Y(q) + d], [a, q, Y(q) + d]]; m.flat(g, P(0.05), [0, -k, 1], L(i, 'u')); m.flat(g, P(0), [0, k, -1], L(i + 20, 'u')); for (const [x, s] of [[a, -1], [b, 1]]) m.flat(g, [[x, p, Y(p)], [x, q, Y(q)], [x, q, Y(q) + 0.05], [x, p, Y(p) + 0.05]], [s, 0, 0], L(i, 'u')); }
  for (const [q, s] of [[A, 1], [B, -1]]) m.flat(g, [[-h - past, q, Y(q) - 0.06], [h + past, q, Y(q) - 0.06], [h + past, q, Y(q) + 0.05], [-h - past, q, Y(q) + 0.05]], [0, s, 0], L(40, 'u'));
}

// A seat of one long dressed stone across two or three short ones, as left over from a gate or a quay (P1582). high: of its top.
export function slabSeat(m, f, u, o, y, { long = 2.6, wide = 0.42, high = 0.34, turn = 0, feet = [-0.8, 0.35], look = of('concrete', 0x9b978c) } = {}) {
  if (m.level < 1) return; const g = turnedAt(f, u, o, turn), h = long / 2; m.box(g, -h, h, -wide / 2, wide / 2, y + high - 0.17, y + high, look, { under: true, back: true }); for (const a of feet) m.box(g, a - 0.24, a + 0.24, -wide / 2 + 0.03, wide / 2 - 0.03, y - 0.1, y + high - 0.17, look, { back: true });
}

const GOAL_WHITE = gloss(0xeceeee, 'white', 100), NETTING = of('render', 0xc9cbc8);
// A football goal standing on a field, its mouth towards +o: posts and bar of white tube, stays that run down behind it, a net (Tresco's playing field, P106). wide, high: its mouth; deep: how far its foot runs back.
export function footballGoal(m, f, u, o, y, { wide = 3, high = 1.9, deep = 1.1, turn = 0, r = 0.04, net = true, look = GOAL_WHITE } = {}) {
  if (m.level < 1) return; const g = turnedAt(f, u, o, turn), h = wide / 2, top = y + high, near = m.level > 2, B = (a, b, q = r, l = look) => m.mesh.bar(g.at(...a), g.at(...b), q, { ...l, whole: true }, near ? 8 : 4);
  B([-h, 0, top], [h, 0, top]); B([-h, -deep, y + 0.03], [h, -deep, y + 0.03], r * 0.7); for (const a of [-h, h]) { B([a, 0, y - 0.1], [a, 0, top]); B([a, 0, top], [a, -deep * 0.35, top - 0.02], r * 0.7); B([a, -deep * 0.35, top - 0.02], [a, -deep, y], r * 0.7); B([a, 0, y + 0.03], [a, -deep, y + 0.03], r * 0.7); }
  if (!near || !net) return; const n = Math.round(wide / 0.2), P = (t) => (t < 0.18 ? [-deep * 0.35 * (t / 0.18), top] : [-deep * (0.35 + (0.65 * (t - 0.18)) / 0.82), top - ((high - 0.05) * (t - 0.18)) / 0.82]), line = (a, b) => m.mesh.bar(g.at(...a), g.at(...b), 0.004, NETTING, 3);
  for (let i = 0; i <= n; i++) { const a = -h + (wide * i) / n; line([a, ...P(0)], [a, ...P(0.18)]); line([a, ...P(0.18)], [a, ...P(1)]); } for (let j = 1; j < 11; j++) { const [q, z] = P(j / 11); line([-h, q, z], [h, q, z]); for (const a of [-h, h]) line([a, 0, z], [a, q, z]); }
}

const TOY_YELLOW = gloss(0xe0a81c, 'varnish'), TOY_BLACK = gloss(0x1d1e20, 'black'), TOY_TYRE = of('render', 0x242322), TOY_RED = gloss(0xb8352a, 'red');
// A child's tractor of yellow and black plastic to sit on and pedal (P1679). Its nose points `turn` round from the way the frame looks.
export function toyTractor(m, f, u, o, y, turn = 0) {
  if (m.level < 2) return; const g = turnedAt(f, u, o, turn), near = m.level > 2, k = near ? 18 : 8, B = (...q) => m.box(g, ...q, { back: true, under: true });
  const wheel = (q, p, r, w, hub) => { const at = (i, z, d) => { const t = (i / k) * 6.2832; return [q + d, p + z * Math.cos(t), y + r + z * Math.sin(t)]; }; for (let i = 0; i < k; i++) { const t = ((i + 0.5) / k) * 6.2832, c = i % 2 ? 0.96 : 1; m.flat(g, [at(i, r * c, -w / 2), at(i + 1, r * c, -w / 2), at(i + 1, r * c, w / 2), at(i, r * c, w / 2)], [0, Math.cos(t), Math.sin(t)], TOY_TYRE); for (const e of [1, -1]) { m.flat(g, [at(i, r, (e * w) / 2), at(i + 1, r, (e * w) / 2), at(i + 1, r * 0.5, e * w * 0.5), at(i, r * 0.5, e * w * 0.5)], [e, 0, 0], TOY_TYRE); m.flat(g, [at(i, r * 0.5, e * w * 0.4), at(i + 1, r * 0.5, e * w * 0.4), [q + e * w * 0.45, p, y + r]], [e, 0, 0], hub); } } };
  for (const s of [-1, 1]) { wheel(s * 0.21, 0.28, 0.115, 0.1, TOY_BLACK); wheel(s * 0.23, -0.3, 0.16, 0.12, TOY_YELLOW); B(s * 0.21 - 0.07, s * 0.21 + 0.07, 0.17, 0.41, y + 0.245, y + 0.29, TOY_YELLOW); B(s * 0.23 - 0.07, s * 0.23 + 0.07, -0.46, -0.16, y + 0.335, y + 0.37, TOY_YELLOW); }
  B(-0.13, 0.13, -0.02, 0.4, y + 0.13, y + 0.4, TOY_BLACK); B(-0.14, 0.14, 0.36, 0.42, y + 0.19, y + 0.27, TOY_YELLOW); B(-0.16, 0.16, -0.45, -0.02, y + 0.15, y + 0.25, TOY_BLACK); B(-0.15, 0.15, -0.42, -0.14, y + 0.3, y + 0.34, TOY_BLACK); B(-0.15, 0.15, -0.46, -0.4, y + 0.3, y + 0.58, TOY_BLACK);
  const c = g.at(0, 0.02, y + 0.54); m.mesh.bar(g.at(0, 0.12, y + 0.38), c, 0.015, TOY_BLACK, 5); const n = near ? 14 : 7, rim = (i) => { const t = (i / n) * 6.2832; return g.at(0.13 * Math.cos(t), 0.02 + 0.07 * Math.sin(t), y + 0.55 + 0.1 * Math.sin(t)); }; for (let i = 0; i < n; i++) m.mesh.bar(rim(i), rim(i + 1), 0.014, TOY_BLACK, 5); m.mesh.bar(c, g.at(0, -0.01, y + 0.57), 0.03, TOY_RED, 8);
}
