// Walls of a house: stone, boards, hung slates, piers, and plain ones with their openings; lower blocks and wings.
import { blunt, hewn, fitted, oldwall } from '../hewn.js';
import { ashlar, block, boulder, chance, ridge, shiplap, timber, corrugated, gutter } from '../kit.js';
import { Frame, lin, LOOK } from '../parts.js';
import { granite, lichen, POINTING, slated } from '../recipes.js';
import { LAYER } from '../textures.js';
import { between, edged, flipped, gloss, hexes, lineAt, mirrored, of, outward, paint, tint, xz } from './basics.js';
import { crossSlope, eaveBoards, hippedRoof, lichenSlate, milkyStrip, rolledRidge, sheetVerge, slatePitch } from './roofs.js';
import { boardTrim, ledgesAndHeads } from './windows.js';

const BARE = hexes([0x8f8371, 0x7d7264, 0xa0917b, 0x857a6c, 0x9a8a72]);
// A wall in a frame, of granite, of old masonry (`worn`, settings of `rubbleFace`) or one finish; `top` is [[u, y], ...] from left to right.
export function wallFace(m, f, { u0, u1, o = 0, y0, top, holes = [], stone, worn, look, seed = 1 }) {
  const w = { u0, u1, o, y0, top, holes }; if (worn) rubbleFace(m, f, w, worn, seed); else if (stone && m.level > 1) granite(m, f, w, 'coursed', { ...stone, seed }); else m.wall(f, { ...w, look: stone ? stone.look : look }); ledgesAndHeads(m, f, holes, o, stone);
}

// The same for a wall that runs outward from o0 to o1 along u, seen from its `way` side; top and holes give their places in o.
export function wallFlank(m, f, u, way, { o0, o1, y0, top, holes = [], ...more }) {
  const { g, s } = outward(f, u, way), line = typeof top === 'number' ? [[o0, top], [o1, top]] : top, H = flipped(s, holes); wallFace(m, g, { u0: Math.min(s * o0, s * o1), u1: Math.max(s * o0, s * o1), y0, top: line.map(([o, y]) => [s * o, y]).sort((p, q) => p[0] - q[0]), holes: H, ...more }); return { g, s, holes: H };
}

// The wall behind: u0, u1, o and its holes as seen from the front's own frame.
export function wallRear(m, f, { u0, u1, o, top, holes = [], ...more }) { const W = f.back(0, 0), H = flipped(-1, holes); wallFace(m, W, { u0: -u1, u1: -u0, o: -o, top: top.map(([u, y]) => [-u, y]).sort((p, q) => p[0] - q[0]), holes: H, ...more }); return W; }

// A low part built on behind a house (or, with o1 before o0, in front of it) under one slope of slates, its two ends and its long wall by `laidWall` (Hilltop, P1285, P548). o0: the house's own wall; o1: the long wall; top: where the slates meet the house, [o, y]; foot: where they end; walls: { left, right, long }, holes in the house's own o and u; over: how far the slates stand out past the ends; slates: as for `slatePitch`.
export function leanBlock(m, f, { u0, u1, o0, o1, top, foot, base, walls, over = [0.05, 0.05], slates, grown, spout = null, fascia = spout ?? LINE, seed = 1 }) {
  const way = Math.sign(o1 - o0), at = (o) => top[1] + ((foot[1] - top[1]) * (o - top[0])) / (foot[0] - top[0]) - 0.07; slatePitch(m, f, { u0: u0 - over[0], u1: u1 + over[1], top, foot, kind: slates, ...(grown && { grown }), seed, trough: Boolean(spout), ...(spout && { spout }), fascia });
  for (const [u, k, w] of [[u0, -1, walls.left], [u1, 1, walls.right]]) { if (!w) continue; const { g, s } = outward(f, u, k), line = [[o0, at(o0)], [o1, at(o1)]].map(([o, y]) => [s * o, y]).sort((p, q) => p[0] - q[0]); laidWall(m, g, { u0: line[0][0], u1: line[1][0], y0: w.foot ?? base, top: line }, w, s, seed + 3 * k); }
  const g = way < 0 ? f.back(0, 0) : f, [a, b] = way < 0 ? [-u1, -u0] : [u0, u1]; laidWall(m, g, { u0: a, u1: b, o: way * o1, y0: walls.long.foot ?? base, top: [[a, at(o1)], [b, at(o1)]] }, walls.long, way, seed + 7);
}

// A wall of painted boards laid level: flat, with a shadow line to each board close to. top: a line of [u, y] if it is not square.
export const paintedBoards = (m, g, o, u0, u1, y0, y1, look, holes = [], top) => { m.wall(g, { u0, u1, o, y0, top: top ?? [[u0, y1], [u1, y1]], look: { ...of('boards', 0), color: look.color }, holes }); if (m.level > 2) shiplap(m, g, { o, y0, y1, span: top ? (y) => { const at = (k) => { for (let i = 1; i < top.length; i++) { const [a, p] = top[k > 0 ? i - 1 : top.length - i], [b, q] = top[k > 0 ? i : top.length - i - 1]; if (Math.max(p, q) > y && p !== q) return p >= y ? a : a + ((b - a) * (y - p)) / (q - p); if (p >= y) return a; } return (u0 + u1) / 2; }; return [at(1) + 0.01, at(-1) - 0.01]; } : () => [u0, u1], holes }, look, { high: 0.15, thick: 0.018 }); };

// Rough grey granite for `granite(..., 'coursed', { ...GREY_RUBBLE, seed })`, its `look` for further off.
export const GREY_RUBBLE = { tones: hexes([0xa1968a, 0x93887b, 0xaca093, 0x857a6d, 0x9b8c78, 0xb3a99b, 0x8d8272]), look: of('rubble', 0x9b8f80), mortar: POINTING.tan, high: [0.14, 0.32], long: [0.18, 0.6], split: 0.45 };


// Loose stones of the same granite, for `boulderWall`.
export const GREY_LOOSE = [0xa1968a, 0x93887b, 0xaca093, 0x857a6d, 0x9b8c78].map((h) => of('concrete', h));

const SILVER = [0x918b83, 0x857f77, 0x9b958c, 0x7b756d, 0x8b8479];
const BOARDS = of('boards', 0x857f76);
const GAP = of('render', 0x2c2824);
// Upright boards on a wall from u0 to u1, cut to the line `top` ([u, y], left to right) and round `holes`, each board of its own shade; one flat wall from further off.
export function uprightBoards(m, f, { u0, u1, o = 0, y0, top, holes = [], tones = SILVER, look = BOARDS, wide = 0.11, seed = 1, joint = GAP, vary = 0.26, uneven = 0, gap = 0.003, from = 3 }) { // from: the level at which they are drawn one by one, 2 for a big pale shed seen from a field away; joint: what shows between two boards; vary: how far their shades lie apart; uneven: how unlike their widths, 0 to 0.8; gap: half the joint
  m.wall(f, { u0, u1, o, y0, top, look: m.level >= from ? { ...joint } : look, holes }); if (m.level < from) return;
  const n = Math.max(1, Math.round((u1 - u0) / wide)), w = (u1 - u0) / n, y = lineAt(top), T = 0.014;
  for (let i = 0; i < n; i++) {
    const edge = (k) => u0 + (k + (k > 0 && k < n ? uneven * (chance(seed + k * 4.3) - 0.5) : 0)) * w, a = edge(i) + gap, b = edge(i + 1) - gap, c = (a + b) / 2, t = timber(f, tones[Math.floor(chance(seed + i * 3.7) * tones.length)], 'y', i * 0.41 + seed), k = 0.99 - vary / 2 + vary * chance(seed + i * 5.1), P = o + T + 0.005 * chance(seed + i), skin = { ...t, color: t.color.map((v) => v * k) };
    const cuts = wide < 0.2 ? [] : holes.flatMap((h) => [h.u0, h.u1]).filter((u) => u > a + 0.01 && u < b - 0.01), ends = [a, ...cuts.sort((p, q) => p - q), b]; // a broad board is cut to the opening's edge
    for (let q = 1; q < ends.length; q++) { const a = ends[q - 1], b = ends[q], c = (a + b) / 2; let from = y0; for (const h of [...holes.filter((h) => h.u0 < c && h.u1 > c).sort((p, q) => p.y0 - q.y0), null]) { const to = h ? h.y0 : null; if (to === null || to > from + 0.02) { m.flat(f, [[a, P, from], [b, P, from], [b, P, to ?? y(b)], [a, P, to ?? y(a)]], [0, 1, 0], skin); m.flat(f, [[b, P, from], [b, o, from], [b, o, to ?? y(b)], [b, P, to ?? y(b)]], [1, 0, 0], { ...skin, color: skin.color.map((v) => v * 0.6) }); } from = h ? h.y1 : 0; } }
  }
}

// A rough granite pier: its front, its two sides and loose stones on its head.  how.loose: false leaves the loose stones out.
export function granitePier(m, f, u0, u1, o0, o1, y0, y1, seed, how = GREY_RUBBLE) {
  if (m.level < 2) { m.box(f, u0, u1, o0, o1, y0, y1, how.look); return; }
  const lay = (g, a, b, o, k) => granite(m, g, { u0: a, u1: b, o, y0, top: [[a, y1], [b, y1]] }, 'coursed', { ...how, seed: seed + k }); lay(f, u0, u1, o1, 0);
  for (const [u, way] of [[u0, -1], [u1, 1]]) { const { g, s } = outward(f, u, way); lay(g, Math.min(s * o0, s * o1), Math.max(s * o0, s * o1), 0, way + 3); }
  m.box(f, u0 + 0.03, u1 - 0.03, o0, o1 - 0.03, y1 - 0.12, y1, GREY_LOOSE[1]); if (m.level > 2 && how.loose !== false) for (let i = 0, n = Math.round((o1 - o0) / 0.24); i < n; i++) for (const u of [u0 + 0.1, u1 - 0.1]) { const [x, , z] = f.at(u, o0 + 0.12 + i * 0.24, 0), r = 0.1 + 0.05 * chance(seed + i + u); m.mesh.lathe({ x, z, sides: 7, rings: [[r * 0.8, y1 - 0.03], [r, y1 + r * 0.5], [r * 0.7, y1 + r * 1.05], [0.01, y1 + r * 1.2]], ...GREY_LOOSE[Math.floor(chance(i + u) * 5)] }); }
}

// A post or beam of weathered timber whose grain runs `way` (y up, u along, o out).
export const post = (m, f, u0, u1, o0, o1, y0, y1, hex = 0x8a847a, way = 'y') => m.box(f, u0, u1, o0, o1, y0, y1, timber(f, hex, way, u0), { under: true, back: true });

const JOINT = of('concrete', 0x2b2420);
// A wall of upright boards, no two of one tone, with a dark joint between each and the next. top: u => its height there; vary: how far their tones stray, little for boards under one coat of paint (P36).
export function tonedBoards(m, f, { u0, u1, o = 0, y0, top, holes = [], hex, seed = 1, wide = 0.145, vary = 0.5 }) {
  const line = Array.isArray(top) ? top : [[u0, top], [u1, top]], look = m.level > 2 ? JOINT : { layer: LAYER.boards, color: lin(hex) }; m.wall(f, { u0, u1, o: o - (m.level > 2 ? 0.02 : 0), y0, top: line, look, holes: holes.map((h) => ({ ...h, deep: (h.deep ?? 0.05) - (m.level > 2 ? 0.02 : 0) })) }); if (m.level < 3) return;
  const roof = (u) => { for (let i = 1; i < line.length; i++) if (u <= line[i][0] + 1e-6) { const [a, p] = line[i - 1], [b, q] = line[i]; return p + ((q - p) * (u - a)) / (b - a || 1); } return line.at(-1)[1]; }, base = lin(hex), n = Math.max(1, Math.round((u1 - u0) / wide)), w = (u1 - u0) / n;
  for (let i = 0; i < n; i++) {
    const a = u0 + i * w + 0.004, b = a + w - 0.008, t = 1 + vary * (chance(seed * 3.1 + i * 1.7) - 0.56), warm = 0.96 + 0.1 * chance(seed + i * 5.3), grain = timber(f, hex, 'y', chance(i * 2.3 + seed) * 9), out = o + 0.004 * chance(i * 7.7 + seed), foot = y0;
    const look = { ...grain, color: ([x, y, z]) => { const wet = Math.min(1, Math.max(0, (y - foot - 0.35) / 1.4)), run = 0.93 + 0.12 * Math.sin(y * 1.3 + i * 2.1) * Math.sin(y * 0.6 + i); return base.map((c, k) => c * t * run * (0.74 + 0.26 * wet) * (k === 0 ? warm : k === 2 ? 2 - warm : 1)); } };
    const cuts = [a, b, ...line.map((p) => p[0]), ...holes.flatMap((h) => [h.u0, h.u1])].filter((u) => u >= a && u <= b).sort((p, q) => p - q);
    for (let j = 1; j < cuts.length; j++) { const c = cuts[j - 1], d = cuts[j], mid = (c + d) / 2; if (d - c < 0.004) continue; let y = y0; const piece = (lo, l, r) => { const mid2 = lo + 2.2; let s = lo; while (s < Math.min(l, r) - 2.6) { m.flat(f, [[c, out, s], [d, out, s], [d, out, s + 2.2], [c, out, s + 2.2]], [0, 1, 0], look); s += 2.2; } m.flat(f, [[c, out, s], [d, out, s], [d, out, r], [c, out, l]], [0, 1, 0], look); };
      for (const h of holes.filter((g) => g.u0 < mid && g.u1 > mid).sort((p, q) => p.y0 - q.y0)) { if (h.y0 > y + 0.01) piece(y, h.y0, h.y0); y = h.y1; } piece(y, roof(c + 1e-6), roof(d - 1e-6)); }
  }
}

// A wall that runs outward: along u, seen from the `way` side (1 from the right), from o0 to o1, up to `top` ([[o, y], ...]). Its holes give their places in o.
export function sideWall(m, f, u, way, { o0, o1, y0, y1, top, look, holes = [], stone, seed = 1 }) {
  const { g, s } = outward(f, u, way), a = Math.min(s * o0, s * o1), b = Math.max(s * o0, s * o1), line = top ? top.map(([o, y]) => [s * o, y]).sort((p, q) => p[0] - q[0]) : [[a, y1], [b, y1]], list = flipped(s, holes);
  if (stone && m.level > 1) granite(m, g, { u0: a, u1: b, y0, top: line }, 'coursed', { ...GREY_RUBBLE, seed }); else m.wall(g, { u0: a, u1: b, y0, top: line, look: stone ? GREY_RUBBLE.look : look, holes: list });
  return { g, s, a, b, holes: list };
}

const WEATHER = of('boards', 0x7c7369);
// Boards laid level on a wall, gone silver in the weather, each a little its own shade. top: a line of [u, y], which may peak once.
export function levelBoards(m, g, { u0, u1, o = 0, y0, y1, top = [[u0, y1], [u1, y1]], holes = [], look = WEATHER, high = 0.15, seed = 1, vary = 0.17, thick = 0.018 }) {
  m.wall(g, { u0, u1, o, y0, top, look, holes }); if (m.level < 3) return;
  const span = (y) => { let a = null, b = null; for (let i = 1; i < top.length; i++) { const [p, v] = top[i - 1], [q, w] = top[i]; if (Math.max(v, w) < y) continue; const at = (v === w) ? null : p + ((q - p) * (y - v)) / (w - v), l = v >= y ? p : at, r = w >= y ? q : at; if (a === null) a = l; b = r; } return a === null ? [0, 0] : [a, b]; };
  shiplap(m, g, { o, y0, y1: Math.max(...top.map((t) => t[1])), span, holes }, look, { high, thick, seed, vary });
}

const FRAME = 0x6e5d43;
// Oak posts at the edges of openings, from y0 to y1.
export const jambs = (m, g, list, o, y0, y1, w = 0.12, hex = FRAME, deep = 0.06) => { if (m.level > 1) for (const u of list) post(m, g, u - w / 2, u + w / 2, o, o + deep, y0, y1, hex); };

// From afar a wall is one piece with its windows laid on it: strips too narrow to be drawn at that distance would leave gaps beside them.
export function plainAfar(m, f, { holes = [], ...wall }) { if (m.level >= 1) { m.wall(f, { ...wall, holes }); return; } m.wall(f, wall); for (const h of holes) if (h.style) m.window(f, (wall.o ?? 0) + 0.02, h); }

const HUNG = of('slate', 0x737a80);
const BEHIND = of('render', 0x23262a);
// the slates' colours, with how many of a hundred have each: most blue-grey, the rest gone brown, ochre or rust
const SLATES = [[0x7b8187, 26], [0x8a8f93, 20], [0x696f75, 16], [0x9b9c9a, 9], [0x575d63, 8], [0x807a70, 8], [0x6f675e, 5], [0x7f7363, 4], [0x7b6554, 2.5], [0x4c5055, 1.5]].map(([c, n]) => [lin(c), n / 100]);
const SCALLOP = lin(0x7f7c79);
const LIP = 0.045;
// Slates hung on a wall one by one, about 16 by 11 cm showing, none quite true, each course breaking the joints of the one below; brown and ochre ones keep company. round: windows with a course of rounded slates under them.
// size: [wide, high] of what shows; uneven: how far their widths differ; under: [[u, y], ...], a sloping edge they are cut to, as under a low gable (P268); vary: how far their shades differ; bands: heights to cut the wall behind at, where `f` bends it (porthcressaview.js).
export function hungSlates(m, f, { u0, u1, y0, y1, holes, round = [], seed, lip = LIP, size = [0.162, 0.114], uneven = 0.44, tones = SLATES, hung = HUNG, rounded = SCALLOP, bands = [], under: edge = [[u0, y1], [u1, y1]], vary = 0.26 }) {
  const cut = lineAt(edge); if (m.level < 2) { plainAfar(m, f, { u0, u1, o: lip, y0, top: edge, look: hung, holes }); return; }
  const near = m.level > 2, high = near ? size[1] : 0.34, wide = near ? size[0] : 0.62; const back = [y0, ...bands, y1]; for (let i = 1; i < back.length; i++) m.wall(f, { u0, u1, o: near ? lip - 0.012 : lip, y0: back[i - 1], top: i === back.length - 1 ? edge : [[u0, back[i]], [u1, back[i]]], look: near ? BEHIND : hung, holes: i === back.length - 1 ? holes : [] });
  m.flat(f, [[u0, 0, y0], [u1, 0, y0], [u1, lip + 0.012, y0], [u0, lip + 0.012, y0]], [0, 0, -1], BEHIND);
  const pick = (n, grey) => { let r = chance(n) * (grey ? 0.79 : 1); for (const [c, share] of tones) if ((r -= share) < 0) return c; return tones[0][0]; };
  for (let y = y0, i = 0; y < y1 - 0.02; y += high, i++) {
    const t = Math.min(y1, y + high);
    for (let u = u0 - wide * (i % 2 ? 0.5 : 0.05) - 0.03 * chance(seed + i), k = 0; u < u1 - 0.01; k++) {
      const n = seed * 3.1 + i * 17.3 + k * 5.9, w = wide * (1 - uneven / 2 + uneven * chance(n)), patch = chance(seed + Math.floor(u / 0.5 + chance(i) * 0.6) * 3.7 + Math.floor(i / 3) * 9.1), c = pick(n + 1, patch < 0.55), tone = vary === 0.26 ? 0.86 + 0.26 * chance(n + 2) : 0.99 - vary / 2 + vary * chance(n + 2), look = { layer: near ? LAYER.concrete : LAYER.slate, color: c.map((v) => v * tone) };
      let parts = [[Math.max(u0, u) + 0.0035, Math.min(u1, u + w) - 0.0035]]; u += w; const under = near && round.some((r) => t <= r.y0 - 0.02 && t > r.y0 - 0.02 - high && u - w / 2 > r.u0 && u - w / 2 < r.u1);
      let whole = t; for (const h of holes) if (h.y0 < t - 0.004 && h.y1 > y + 0.004) { if (h.y0 > y + 0.03 && h.u0 < u && h.u1 > u - w) whole = Math.min(whole, h.y0); else parts = parts.flatMap(([a, b]) => (h.u1 <= a || h.u0 >= b ? [[a, b]] : [[a, h.u0], [h.u1, b]])); }
      for (const [a, b] of parts) {
        if (b - a < 0.012) continue; const a1 = Math.min(whole, cut(a), cut(b)); if (a1 < y + 0.012) continue; if (!near) { m.flat(f, [[a, lip + 0.006, y], [b, lip + 0.006, y], [b, lip + 0.006, a1], [a, lip + 0.006, a1]], [0, 1, 0], look); continue; }
        const P = lip + 0.011 + 0.006 * chance(n + 3), e = 0.006 * (chance(n + 4) - 0.5), d = 0.006 * (chance(n + 5) - 0.5), Q = lip - 0.004;
        m.flat(f, [[a, P, y + e], [b, P, y + d], [b, Q, a1 + 0.004], [a, Q, a1 + 0.004]], [0, 1, 0.1], look); m.flat(f, [[a, lip - 0.012, y + e], [b, lip - 0.012, y + d], [b, P, y + d], [a, P, y + e]], [0, 0, -1], BEHIND);
        if (under) { const c2 = (a + b) / 2, r = (b - a) / 2, O = P + 0.012, drop = 0.055, arc = Array.from({ length: 9 }, (_, j) => { const v = Math.PI * (1 + j / 8); return [c2 + r * Math.cos(v), O, a1 - 0.035 + drop * Math.sin(v)]; }); m.flat(f, [...arc, [b, O - 0.01, a1 + 0.03], [a, O - 0.01, a1 + 0.03]], [0, 1, 0.1], { ...look, color: rounded.map((v) => v * tone) }); }
      }
    }
  }
}

// One dressed stone with a split face: a block, and close to the broken face laid on it.
export function splitStone(m, f, u0, u1, o0, o1, y0, y1, look, seed, swell = 0.024) {
  if (m.level < 3) { block(m, f, u0, u1, o0, o1, y0, y1, look); return; }
  block(m, f, u0, u1, o0, o1 - 0.018, y0, y1, look, { c: 0.012 });
  ashlar(m, f, { u0, u1, o: o1 - 0.03, y0, top: [[u0, y1], [u1, y1]] }, { tones: [look.color], look, mortar: look, high: [y1 - y0, y1 - y0], long: [90, 90], joint: 0.004, rag: 0.026, vary: 0, swell, rough: 0.024, seed });
}

const GRANITE = of('rubble', 0x887b6b);
const PIER_JOINT = of('concrete', 0x695f54);
const PIERS = [0x908270, 0x867969, 0x998a75, 0x7e7367, 0x8d7e6b].map((c) => of('concrete', c));
// A pier of single granite stones standing a hand's breadth out of the wall, from the street to the soffit.
export function stonePier(m, f, u, y0, y1, seed, { w = 0.31, foot, tones = PIERS, far = GRANITE, proud = 0.09, swell }) {
  if (m.level < 2) { m.box(f, u, u + w, -0.02, proud + 0.01, foot, y1, { ...far }); return; }
  m.box(f, u + 0.012, u + w - 0.012, -0.02, proud - 0.012, foot, y1, PIER_JOINT);
  for (let y = y0 - 0.1, i = 0; y < y1 - 0.02; i++) { const h = Math.min(y1 - y, 0.2 + 0.26 * chance(seed + i * 3.3)), t = 0.88 + 0.24 * chance(seed + i * 1.7), look = tones[Math.floor(chance(seed + i * 5.1) * tones.length)], j = 0.014 * chance(seed + i * 2.9); splitStone(m, f, u + j, u + w - 0.014 * chance(seed + i * 7.7), -0.02, proud + 0.022 * chance(seed + i), y + 0.007, y + h - 0.007, { ...look, color: look.color.map((v) => v * t) }, seed + i * 3, swell); y += h; }
}

const PLASTIC = gloss(0xe6e7e4);
const FELT = of('concrete', 0x8d9294);
// A plain block built on behind, down to `foot`, under a flat roof or a lean of slates: o0 is its far wall, o1 the wall it stands against; y0, y1 its height at each.
export function backBlock(m, f, u0, u1, o0, o1, y0, y1, look, { holes = [], roof = FELT, ends = [true, true], foot }) {
  const B = f.back(0, 0); m.wall(B, { u0: -u1, u1: -u0, o: -o0, y0: foot, top: [[-u1, y0], [-u0, y0]], look, holes: holes.map((h) => ({ ...h, u0: -h.u1, u1: -h.u0 })) });
  if (ends[0]) m.wall(f.across(u0, 0, -1), { u0: o0, u1: o1, y0: foot, top: [[o0, y0], [o1, y1]], look }); if (ends[1]) m.wall(f.across(u1, 0, 1), { u0: -o1, u1: -o0, y0: foot, top: [[-o1, y1], [-o0, y0]], look });
  const k = (y1 - y0) / (o1 - o0), e = 0.1; m.flat(f, [[u0 - 0.04, o0 - e, y0 - k * e + 0.07], [u1 + 0.04, o0 - e, y0 - k * e + 0.07], [u1 + 0.04, o1, y1 + 0.07], [u0 - 0.04, o1, y1 + 0.07]], [0, -k, 1], roof); if (m.level > 0.5) m.box(f, u0 - 0.05, u1 + 0.05, o0 - e - 0.03, o0 - e + 0.05, y0 - k * e - 0.07, y0 - k * e + 0.075, PLASTIC, { under: true, back: true });
}

// Weathered brown and pink rubble that reads as rough stone and not as pebbles, for `granite(..., 'coursed', { ...OLD_RUBBLE, seed })`.
export const OLD_RUBBLE = { tones: [0x78736a, 0x837c71, 0x706c64, 0x867b6d, 0x7c6f64, 0x8a8479, 0x696660, 0x7e7366].map(lin), look: of('coursed', 0x81776d), mortar: of('concrete', 0x7b7063), high: [0.19, 0.38], long: [0.22, 0.66], rag: 0.038, joint: 0.004, swell: 0.008, rough: 0.006, split: 0.24, vary: 0.26 };

const OLD_FELT = { layer: LAYER.concrete, color: lin(0x8b8c88) };
// A flat-roofed block on a convex plan, its corners in order with each wall's left first. `walls[i]` = { look, holes(side) }; its roof lies `sunk` below the wall head.
export function flatBlock(m, plan, { y0, top, look, walls = [], sunk = 0.45, roof = OLD_FELT, cope = LOOK.coping, thick = 0.3 }) {
  const n = plan.length, lid = new Frame(0, 0, 1, 0), up = (p, y) => [p[0], p[1], y];
  plan.forEach((p, i) => {
    const s = between(p, plan[(i + 1) % n]), w = walls[i] ?? {}; if (w.none) return; // none: made elsewhere
    m.wall(s.f, { u0: 0, u1: s.long, y0: w.y0 ?? y0, top: [[0, top], [s.long, top]], look: w.look ?? look, holes: w.holes?.(s) ?? [] });
    m.box(s.f, -0.04, s.long + 0.04, -thick, 0.05, top, top + 0.1, cope, { under: true, back: true });
    if (sunk > 0.1) m.flat(s.f, [[0, -thick, top - sunk], [s.long, -thick, top - sunk], [s.long, -thick, top], [0, -thick, top]], [0, -1, 0], w.look ?? look);
  });
  m.flat(lid, plan.map((p) => up(p, top - sunk + 0.02)), [0, 0, 1], roof);
}

const ROOF = { layer: LAYER.slate, color: lin(0x6b6c68) };
// A house under one ridge, from a to b, `half` as deep to each side. Its front is on the right hand of a to b turned to look back: n of the frame b to a.
export function plainHouse(m, a, b, half, { y0, eave, ridge, look, cover = ROOF, front = () => [], back = () => [], ends = [], verge = 0.12 }) {
  const { f, long } = between(b, a), line = [[0, eave], [long, eave]];
  m.wall(f, { u0: 0, u1: long, o: half, y0, top: line, look, holes: front(long) });
  m.wall(f.back(0, -half), { u0: -long, u1: 0, y0, top: [[-long, eave], [0, eave]], look, holes: back(long) });
  for (const [way, u, i] of [[-1, 0, 0], [1, long, 1]]) m.wall(f.across(u, 0, way), { u0: -half, u1: half, y0, top: [[-half, eave], [0, ridge], [half, eave]], look, holes: ends[i] ?? [] });
  m.roof(f, { u0: -verge, u1: long + verge, ridge, front: [half, eave], back: [-half, eave], cover });
  return { f, long };
}

const SASH = 'tall';
// Openings where no photograph shows them: as many as fit, evenly, on each of `floors` (heights over y0). Say so where you use it.
export const evenWindows = (long, y0, high, floors, style = SASH, gap = 3.1) => { const n = Math.max(1, Math.floor(long / gap)), out = []; for (let k = 0; k < n; k++) for (const y of floors) out.push({ u0: ((k + 0.5) * long) / n - 0.5, u1: ((k + 0.5) * long) / n + 0.5, y0: y0 + y, y1: y0 + y + high, style }); return out; };

const GUTTER_BLACK = gloss(0x232427);
const TERRACOTTA = of('render', 0xb05f3c);
const OLD = lichenSlate(0x54585a, 0x7a7448, 0.55);
// A wing with a gable, running back from a roof it dies into: `a` its ridge along the front, half its width, [ridge, eave], from d0 (where the ridge meets the other roof) to d1.
export function gabledWing(m, f, { a, w, R, E, d0, d1, from, walls: [gable, side], holes = [], left = [], right = [], cover = OLD, foot = 4.7, trim = 0.1, spout = GUTTER_BLACK, tiles = TERRACOTTA }) {
  const S = f.across(a, 0, 1), L = f.across(a - w[0], 0, -1), Q = f.across(a + w[1], 0, 1), B = f.back(0, -d1), k = (R - E) / Math.max(...w), y = (s) => R - k * s;
  m.wall(B, { u0: -a - w[1], u1: -a + w[0], y0: foot, top: [[-a - w[1], y(w[1])], [-a, R], [-a + w[0], y(w[0])]], look: gable, holes: mirrored(holes) });
  m.wall(L, { u0: -d1, u1: -from, y0: foot, top: [[-d1, y(w[0])], [-from, y(w[0])]], look: side, holes: mirrored(left) }); m.wall(Q, { u0: from, u1: d1, y0: foot, top: [[from, y(w[1])], [d1, y(w[1])]], look: side, holes: right });
  m.roof(S, { u0: d0, u1: d1 + 0.07, ridge: R, front: [w[1], y(w[1])], back: [-w[0], y(w[0])], cover, eaves: trim, tiles, spout });
}

// Upright boards set edge to edge with a narrow batten nailed over each joint (Moonrock, Bryher, P564). top: [[u, y], ...] left to right; gap: from batten to batten; look: its paint; out: how far a batten stands proud.
export function battenWall(m, g, { u0, u1, o = 0, y0, top, holes = [], look, gap = 0.29, batten = 0.05, out = 0.026, from = u0 + 0.06, seed = 1 }) {
  m.wall(g, { u0, u1, o, y0, top, look, holes }); if (m.level < 2) return; const y = lineAt(top);
  const gap0 = { ...look, color: look.color.map((v) => v * 0.42) }, cut = (a, b, list) => { let low = y0; for (const h of [...list, null]) { const high = h ? h.y0 : Math.min(y(a), y(b)) - 0.01; if (high > low + 0.05) m.flat(g, [[a, o + 0.003, low], [b, o + 0.003, low], [b, o + 0.003, high], [a, o + 0.003, high]], [0, 1, 0], gap0); low = h ? h.y1 : 0; } }; // the dark line where board and batten meet
  for (let u = from, i = 0; u < u1 - batten; i++, u += gap * (0.94 + 0.12 * chance(seed + i * 2.3))) {
    const a = u, b = u + batten, list = holes.filter((h) => h.u0 < b + 0.01 && h.u1 > a - 0.01).sort((p, q) => p.y0 - q.y0), skin = { ...look, color: look.color.map((v) => v * (0.94 + 0.1 * chance(seed + i))) }; let low = y0 - 0.012;
    for (const h of [...list, null]) { const high = h ? h.y0 - 0.05 : Math.min(y(a), y(b)) - 0.01; if (high > low + 0.05) m.box(g, a, b, o, o + out, low, high, skin, { under: true }); low = h ? h.y1 + 0.02 : 0; }
    if (m.level > 2) for (const e of [a - 0.009, b]) cut(e, e + 0.009, list);
  }
}

// A verandah under a lean of slates against a wall: square posts with a small cap under a beam, a rail on thin balusters between them but where one walks in, and a boarded ceiling (Bryher's post office, P702). o: [the wall, the posts]; roof: its [o, y] at the wall and at the eaves; posts: where they stand along u; open: pairs of posts with no rail between.
export function verandah(m, f, { o: [back, front], roof: [top, foot], u0, u1, posts, open = [], floor, rail = [0.82, 0.09], look, slates, spout, seed = 1, gap = 0.13 }) {
  const fine = m.level > 1, w = 0.05, head = foot[1] - 0.13, B = (...q) => m.box(f, ...q, look, { under: true, back: true });
  slatePitch(m, f, { u0, u1, top, foot, kind: slates, seed, fascia: look, spout, high: 0.16 }); if (m.level < 1) return;
  B(u0 + 0.04, u1 - 0.04, front - 0.05, front + 0.05, head - 0.13, head); m.flat(f, [[u0, back, head], [u1, back, head], [u1, foot[0], head], [u0, foot[0], head]], [0, 0, -1], look);
  for (const u of posts) { B(u - w, u + w, front - w, front + w, floor, head - 0.13); if (fine) { B(u - w - 0.025, u + w + 0.025, front - w - 0.025, front + w + 0.025, head - 0.2, head - 0.14); B(u - w - 0.02, u + w + 0.02, front - w - 0.02, front + w + 0.02, floor, floor + 0.16); } }
  for (let i = 1; i < posts.length; i++) { const a = posts[i - 1] + w, b = posts[i] - w; if (open.some(([p, q]) => p < (a + b) / 2 && q > (a + b) / 2)) continue; for (const y of rail) B(a, b, front - 0.035, front + 0.035, floor + y - 0.035, floor + y + 0.035); if (!fine) continue; const n = Math.round((b - a) / gap); for (let k = 1; k < n; k++) { const u = a + ((b - a) * k) / n; m.box(f, u - 0.018, u + 0.018, front - 0.018, front + 0.018, floor + rail[1], floor + rail[0], look, { back: true }); } }
}

const LIME_FLAKES = [0xbab4a6, 0xc6c0b3, 0xaca594].map((c) => of('render', c));
// The last of an old limewash on a stone wall, in flakes that hang together in patches, from u0 to u1 and y0 to y1 on a wall at o. many: how many flakes.
export function limeFlakes(m, g, { u0, u1, o = 0, y0, y1, many = 300, patches = 7, seed = 1 }) {
  if (m.level < 3) return;
  for (let i = 0; i < many; i++) {
    const q = (k) => chance(seed + i * 4.7 + k * 13.1), c = Math.floor(q(9) * patches), w = (u1 - u0) / patches, u = u0 + (c + 0.5 + 0.9 * (q(1) + q(2) - 1)) * w, y = y0 + (y1 - y0) * (0.6 * ((c * 0.37 + seed) % 1) + 0.45 * q(3)), r = 0.03 + 0.1 * q(4) ** 1.5; if (u < u0 + r || u > u1 - r || y > y1 - r) continue;
    m.flat(g, Array.from({ length: 7 }, (_, k) => { const t = (k / 7) * 6.283, e = r * (0.6 + 0.6 * q(20 + k)); return [u + Math.cos(t) * e, o + 0.03 + i * 2e-5, y + Math.sin(t) * e * 1.35]; }), [0, 1, 0], LIME_FLAKES[i % 3]);
  }
}

const STREAKS = [0x88898a, 0x88898a, 0x989a9b].map((c) => of('render', c));
// Weather run down a smooth cement gable, from under its roof: top is a line of [u, y], foot how low the longest may reach. tones: some darker than the wall, some paler.
export function streaks(m, g, { top, foot, o = 0, many = 46, tones = STREAKS, seed = 1 }) {
  if (m.level < 3) return; const u0 = top[0][0] + 0.1, u1 = top.at(-1)[0] - 0.1, line = lineAt(top);
  for (let i = 0; i < many; i++) { const q = (k) => chance(seed + i * k), u = u0 + (u1 - u0) * q(3.7), t = line(u) - 0.1 - 0.3 * q(5.1), b = Math.max(foot, t - (0.3 + 1.1 * q(7.3)) * 0.9), w = 0.012 + 0.05 * q(1.9), e = o + 0.003 + i * 2e-5; if (t > b) m.flat(g, [[u - w, e, t], [u + w, e, t], [u + w * 0.3, e, b], [u - w * 0.4, e, b]], [0, 1, 0], tones[i % tones.length]); }
}

// A wall bent into a tube round a place [cx, cz], for a mill or a tower: r(y) its radius; draw(m, f) lays it on the flat, and every corner is carried round.
export function bentRound(m, [cx, cz], r, draw) {
  const flat = new Frame(0, 0, 1, 0), bend = ([x, y, z]) => { const R = r(y), a = Math.PI / 2 - x / r(0); return [cx + (R + z) * Math.cos(a), y, cz + (R + z) * Math.sin(a)]; };
  const mesh = Object.create(m.mesh); mesh.poly = (p, look) => { const q = p.map(bend); m.mesh.poly(q, typeof look.color === 'function' ? { ...look, color: (w) => look.color(p[Math.max(0, q.findIndex((v) => v[0] === w[0] && v[1] === w[1] && v[2] === w[2]))]) } : look); };
  draw(Object.assign(Object.create(m), { mesh }), flat);
}

// What lies in `p`, a polygon on the flat (x along, y up), between x = a and x = b.
const between2 = (p, a, b) => [[a, 1], [b, -1]].reduce((q, [x, s]) => q.flatMap((v, i) => { const w = q[(i + 1) % q.length], d = s * (v[0] - x), e = s * (w[0] - x), t = d / (d - e || 1); return [...(d >= 0 ? [v] : []), ...(d * e < -1e-12 ? [v.map((k, j) => k + (w[j] - k) * t)] : [])]; }), p);
// The picture's places over an upright polygon p, from those of its first three corners: a window's glass knows only its own corners, not those where it is cut.
const across = ([a, b, c], uv) => { const A = uv(a), B = uv(b), C = uv(c), d = (b[0] - a[0]) * (c[1] - a[1]) - (c[0] - a[0]) * (b[1] - a[1]) || 1; return ([x, y]) => { const s = ((x - a[0]) * (c[1] - a[1]) - (c[0] - a[0]) * (y - a[1])) / d, t = ((b[0] - a[0]) * (y - a[1]) - (x - a[0]) * (b[1] - a[1])) / d; return [0, 1].map((i) => A[i] + (B[i] - A[i]) * s + (C[i] - A[i]) * t); }; };
// A front that goes round a corner of the street in a curve (Mumford's, P189): A and B are the frames of its two straight walls, left and right of the corner as seen from outside, r the radius between them. Lays out one long wall: its u is A's as far as the curve, then runs on round it and along B.
// Gives { start, end: where the curve begins and ends, after(u): a place on B as a place along the whole, at(u, o): a frame that touches it there, draw(m, f => ...): what is drawn in f on the flat is cut at the curve and carried round. Only flat pieces (walls, windows, boxes, letters), not bars or turned things }.
export function roundedCorner(A, B, r) {
  const X = ([p, q], [s, t]) => p * t - q * s, d = [B.x - A.x, B.z - A.z], a = X(d, B.t) / X(A.t, B.t), b = X(d, A.t) / X(A.t, B.t), turn = Math.acos(A.t[0] * B.t[0] + A.t[1] * B.t[1]), L = r * Math.tan(turn / 2), start = a - L, end = start + r * turn, shift = end - (b + L), O = A.at(start, -r, 0);
  const at = (u, o = 0) => { if (u <= start) { const p = A.at(u, o, 0); return new Frame(p[0], p[2], ...A.t); } if (u >= end) { const p = B.at(u - shift, o, 0); return new Frame(p[0], p[2], ...B.t); } const k = (u - start) / r, c = Math.cos(k), s = Math.sin(k), n = [A.n[0] * c + A.t[0] * s, A.n[1] * c + A.t[1] * s]; return new Frame(O[0] + n[0] * (r + o), O[2] + n[1] * (r + o), A.t[0] * c - A.n[0] * s, A.t[1] * c - A.n[1] * s); };
  const draw = (m, make) => {
    const n = m.level > 2 ? 14 : m.level > 1 ? 7 : 4, cuts = Array.from({ length: n + 1 }, (_, i) => start + ((end - start) * i) / n), bend = ([x, y, z]) => { const g = at(x, z); return [g.x, y, g.z]; }, mesh = Object.create(m.mesh);
    mesh.poly = (p, look) => {
      const lo = Math.min(...p.map((v) => v[0])), hi = Math.max(...p.map((v) => v[0])), uv = look.uv && across(p, look.uv), lines = [lo, ...cuts.filter((c) => c > lo + 1e-4 && c < hi - 1e-4), hi];
      for (let i = 1; i < lines.length; i++) { const q = lines.length > 2 ? between2(p, lines[i - 1], lines[i]) : p; if (q.length < 3) continue; const w = q.map(bend), flat = uv && ((v) => uv(q[Math.max(0, w.findIndex((e) => e[0] === v[0] && e[1] === v[1] && e[2] === v[2]))])); m.mesh.poly(w, { ...look, whole: look.whole || lines.length > 2, ...(flat && { uv: flat }) }); }
    };
    make(Object.assign(Object.create(m), { mesh }), new Frame(0, 0, 1, 0));
  };
  return { start, end, after: (u) => u + shift, at, draw };
}

// Half a column against a wall: its round face from y0 to y1 about u, a square cap and foot (Mumford's, P189).
export function halfColumn(m, f, u, r, y0, y1, look, { o = 0, cap = 0.12 } = {}) {
  const n = m.level > 2 ? 10 : m.level > 1 ? 5 : 3, at = (i) => { const t = Math.PI * (1 - i / n); return [u + r * Math.cos(t), o + r * 0.8 * Math.sin(t)]; };
  for (let i = 0; i < n; i++) { const [a, p] = at(i), [b, q] = at(i + 1); m.flat(f, [[a, p, y0], [b, q, y0], [b, q, y1], [a, p, y1]], [(a + b) / 2 - u, (p + q) / 2 - o, 0], look); }
  if (cap) for (const [g, h, t] of [[0.02, y1 - cap, y1 - cap * 0.55], [0.05, y1 - cap * 0.55, y1], [0.03, y0, y0 + cap]]) m.box(f, u - r - g, u + r + g, o - 0.02, o + r * 0.8 + g, h, t, look, { under: true });
}

// A frame that touches a round tower of radius r about [cx, cz] where it looks towards `a` (radians from +x towards +z): u to the right as seen from outside, o out of the wall.
export const onRound = ([cx, cz], r, a) => new Frame(cx + r * Math.cos(a), cz + r * Math.sin(a), Math.sin(a), -Math.cos(a));
// A round wall of squared stone in courses, true to the curve, for a tower or a mill, with flat windows let into it. r: [its radius at y0, at y1]; stone: as for `ashlar`, its `look` for further off;
// holes: { a: the way it looks, half: half its width, y0, y1, head: how high the long stone over it is, sill: a stone under it, and the rest as for a window }, `deep` from the wall to its frame;
// weather(a, y): [red, green, blue], how much darker or redder the stone is there; joints(a, y): the same for the mortar; seam: where the courses begin and end, clear of every window.
export function roundWall(m, [cx, cz], { r: [r0, r1], y0, y1, holes = [], stone, weather = () => [1, 1, 1], joints = weather, seam = 0, sill = of('concrete', 0x8a8274), cut = m.level > 2 ? 0.34 : m.level > 1 ? 0.5 : m.level > 0.5 ? 0.9 : 1.3 }) {
  const P = 2 * Math.PI * r0, flat = new Frame(0, 0, 1, 0), turn = (u) => seam - u / r0, R = (y) => r0 + ((r1 - r0) * (Math.min(y1, Math.max(y0, y)) - y0)) / (y1 - y0), bend = ([x, y, z]) => { const a = turn(x), q = R(y) + z; return [cx + q * Math.cos(a), y, cz + q * Math.sin(a)]; };
  let worn = weather; const mesh = Object.create(m.mesh), times = (c, k) => c.map((v, i) => Math.min(255, v * k[i]));
  mesh.poly = (p, look) => {
    const xs = p.map((q) => q[0]), a = Math.min(...xs), b = Math.max(...xs), n = Math.max(1, Math.ceil((b - a) / cut - 0.15)), mid = worn(turn((a + b) / 2), p.reduce((s, q) => s + q[1], 0) / p.length), wide = b - a > 1.5;
    for (let i = 0; i < n; i++) { const q = n > 1 ? between2(p, a + ((b - a) * i) / n, a + ((b - a) * (i + 1)) / n) : p; if (q.length < 3) continue; const k = wide ? worn(turn(a + ((b - a) * (i + 0.5)) / n), q.reduce((s, v) => s + v[1], 0) / q.length) : mid; m.mesh.poly(q.map(bend), { ...look, color: times(typeof look.color === 'function' ? look.color(q[0]) : look.color, k) }); }
  };
  const w = Object.assign(Object.create(m), { mesh }), H = holes.map((h) => ({ ...h, mid: (((seam - h.a) % (2 * Math.PI)) + 2 * Math.PI) % (2 * Math.PI) * r0, w: Math.asin(h.half / R(h.y0)) * r0 })), gaps = H.map((h) => ({ u0: h.mid - h.w, u1: h.mid + h.w, y0: h.y0, y1: h.y1, deep: (h.deep ?? 0.14) + 0.06, sill: false, style: null })), top = [[0, y1], [P, y1]];
  const heads = m.level > 1 ? H.filter((h) => h.head).map((h) => ({ u0: h.mid - h.w - 0.24, u1: h.mid + h.w + 0.24, y0: h.y1, y1: h.y1 + h.head })) : [];
  if (m.level > 1) { worn = joints; w.wall(flat, { u0: 0, u1: P, o: -0.012, y0, top, look: stone.mortar, holes: gaps }); worn = weather; const bare = Object.assign(Object.create(w), { wall() {} }); ashlar(bare, flat, { u0: 0, u1: P, y0, top, holes: gaps }, { ...stone, skip: heads }); heads.forEach((h, i) => { const t = stone.tones[i % stone.tones.length]; w.flat(flat, [[h.u0 + 0.008, 0.016, h.y0], [h.u1 - 0.008, 0.016, h.y0], [h.u1 - 0.008, 0.016, h.y1 - 0.01], [h.u0 + 0.008, 0.016, h.y1 - 0.01]], [0, 1, 0], { layer: stone.skin ?? LAYER.concrete, color: t }); }); } else w.wall(flat, { u0: 0, u1: P, y0, top, look: stone.look, holes: gaps });
  for (const h of H) {
    const { a, half, mid, head, deep = 0.14, sill: ledge = true, w: wide, ...more } = h; if (more.style !== null) m.window(onRound([cx, cz], Math.sqrt(R(h.y0) ** 2 - half * half) - deep, a), 0, { ...more, u0: -half, u1: half });
    if (ledge && m.level > 0.5) w.box(flat, mid - wide - 0.11, mid + wide + 0.11, -deep, 0.085, h.y0 - 0.1, h.y0, ledge === true ? sill : ledge, { under: true });
  }
}

const box = edged(0.01);
// A wall across a frame at u, looking along `way`, its top a line of [o, y]; holes in o too. make(g, wall): what makes it, given the wall's own frame.
export function endWall(m, f, u, way, line, make, foot, holes = []) {
  const g = f.across(u, 0, way), s = -way, top = line.map(([o, y]) => [s * o, y]).sort((p, q) => p[0] - q[0]);
  make(g, { u0: top[0][0], u1: top.at(-1)[0], y0: foot, top, holes: holes.map((h) => ({ ...h, u0: Math.min(s * h.u0, s * h.u1), u1: Math.max(s * h.u0, s * h.u1) })) });
  return [g, (a, b, ...q) => box(m, g, Math.min(s * a, s * b), Math.max(s * a, s * b), ...q)];
}

// Bigger stones up a front's two corners, long and short by turns, standing a little proud of both faces.
export function quoins(m, f, u0, u1, right, left, { y0, y1, high = 0.34 }) {
  if (m.level < 2) return; for (const [u, s, how] of [[u0, 1, left], [u1, -1, right]]) if (how) for (let y = y0, i = 0; y < y1 - 0.12; i++) {
    const h = Math.min(y1 - y, high * (0.75 + 0.5 * chance(i * 3.1 + u))), long = i % 2, l = (long ? 0.52 : 0.3) * (0.85 + 0.3 * chance(i * 7.7 + u)), d = (long ? 0.28 : 0.55) * (0.85 + 0.3 * chance(i * 5.3 + u)), c = how.tones[Math.floor(chance(i * 1.9 + u) * how.tones.length)].map((v) => v * (0.92 + 0.16 * chance(i + u)));
    block(m, f, Math.min(u - s * 0.017, u + s * l), Math.max(u - s * 0.017, u + s * l), -d, 0.007, y + 0.008, y + h - 0.012, { ...of('concrete', 0), color: c }, { back: true, c: 0.022 }); y += h; }
}

// Large stones at a corner, long and short by turns; su, so: which way the walls run from it.
export function bigQuoins(m, f, u, o, su, so, y0, y1, tones, seed, big = 1) {
  if (m.level < 3) return; for (let y = y0, i = 0; y < y1 - 0.12; i++) { const h = Math.min(y1 - y, (0.2 + 0.2 * chance(i * 3.3 + seed)) * big), a = (i % 2 ? 0.3 : 0.62) * big + 0.12 * chance(i + seed), b = (i % 2 ? 0.56 : 0.28) * big + 0.12 * chance(i * 7 + seed), e = 0.026 + 0.012 * chance(i * 5 + seed), t = tones[Math.floor(chance(i * 9.1 + seed) * tones.length)], look = { layer: LAYER.concrete, color: t.map((v) => v * (0.82 + 0.24 * chance(i * 2 + seed))) };
    const p = u - su * e, q = o - so * e; block(m, f, Math.min(p, u + su * a), Math.max(p, u + su * a), Math.min(q, o + so * b), Math.max(q, o + so * b), y + 0.006, y + h - 0.006, look, { c: 0.018, back: true }); y += h; }
}

// What makes old granite out here look grey: spots of pale lichen and of black on the stones, a few to each (P1081, P143). Close to only. holes: none fall there; black: their share of black ones; big: how large they grow, 1 for a thumb's breadth or two.
export function lichenFreckles(m, g, { u0, u1, o = 0, y0, top, holes = [] }, { many = 24, black = 0.35, pale = [0xa9a89f, 0xb7b6ad, 0x9a9a90], dark = [0x3b3a36, 0x45443f], big = 1, seed = 1 } = {}) {
  if (m.level < 3) return; const P = pale.map((h) => of('concrete', h)), D = dark.map((h) => of('concrete', h)), hi = Math.max(...top.map((v) => v[1])), roofAt = (u) => { for (let i = 1; i < top.length; i++) if (u <= top[i][0]) { const [a, p] = top[i - 1], [b, q] = top[i]; return p + ((q - p) * (u - a)) / (b - a); } return top.at(-1)[1]; };
  for (let i = 0, n = Math.round((u1 - u0) * (hi - y0) * many); i < n; i++) { const q = (k) => chance(i * 1.37 + k * 23.1 + seed * 7.7), u = u0 + 0.06 + (u1 - u0 - 0.12) * q(1), y = y0 + (hi - y0) * q(2), r = (0.008 + 0.042 * q(3) ** 4) * big; if (y > roofAt(u) - 0.15 || holes.some((h) => u > h.u0 - 0.06 && u < h.u1 + 0.06 && y > h.y0 - 0.06 && y < h.y1 + 0.06) || Math.sin(u * 2.3 + seed) * Math.sin(y * 2.9 + u) < q(7) * 1.1 - 0.75) continue; const list = q(5) < black ? D : P, k = 5 + Math.floor(q(6) * 3);
    m.flat(g, Array.from({ length: k }, (_, j) => { const a = (j / k) * 6.2832 + q(8), e = r * (0.6 + 0.7 * q(10 + j)); return [u + e * Math.cos(a) * 1.2, o + 0.034, y + e * Math.sin(a)]; }), [0, 1, 0], list[Math.floor(q(9) * list.length)]); }
}

const BIG = [0x7b6f5b, 0x716755, 0x837761, 0x6a6152, 0x887b62, 0x746854].map((c) => of('concrete', c));
// The big rough stones at a corner, long and short by turns, standing out from both walls. su, so: which way the walls run from it.
export function roughQuoins(m, f, u, o, su, so, y0, y1, seed) {
  if (m.level < 3) return; for (let y = y0, i = 0; y < y1 - 0.1; i++) { const h = Math.min(y1 - y, 0.3 + 0.08 * chance(i * 3.3 + seed)), long = i % 2, a = (long ? 0.62 : 0.3) + 0.08 * chance(i + seed), b = (long ? 0.3 : 0.62) + 0.08 * chance(i * 7 + seed), e = 0.05 + 0.02 * chance(i * 5 + seed), look = tint(BIG[Math.floor(chance(i * 9.1 + seed) * 6)], i * 2 + seed, 0.3), p = u - su * e, q = o - so * e;
    block(m, f, Math.min(p, u + su * a), Math.max(p, u + su * a), Math.min(q, o + so * b), Math.max(q, o + so * b), y + 0.008, y + h - 0.008, look, { c: 0.03, back: true }); // and a worn face on each of its two sides
    for (const [g, c, l, d] of [[so < 0 ? f : f.back(0, 0), so < 0 ? u : -u, so < 0 ? su : -su, a], [su > 0 ? f.across(0, 0, -1) : f.across(0, 0, 1), su > 0 ? o : -o, su > 0 ? so : -so, b]]) { const face = so < 0 && g === f ? q : g !== f && Math.abs(g.t[0] * f.t[0] + g.t[1] * f.t[1]) > 0.5 ? -q : su > 0 ? -p : p, [x, , z] = g.at(0, face, 0), G = new Frame(x, z, ...g.t), u0 = c - l * (e - 0.02), u1 = c + l * d; hewn(m, G, blunt(Math.min(u0, u1), Math.max(u0, u1), y + 0.012, y + h - 0.012, i + seed * 5), look, { seed: i * 3 + seed, out: 0.022, pale: 0.07, grow: 0 }); } y += h; }
}

const BLOCKS = [0x9a8a70, 0x8c7d66, 0xa39276, 0x94836a, 0x877963].map((c) => of('concrete', c));
// Rough stones that stand out at a side of an opening or a corner, short and long by turns. s: which way they run from u.
export function roughJambs(m, f, u, s, y0, y1, seed, { out = 0.07, wide = [0.24, 0.46], skip = 0 } = {}) {
  if (m.level < 3) return; for (let y = y0, i = 0; y < y1 - 0.08; i++) { const h = Math.min(y1 - y, 0.27 + 0.05 * chance(i * 3.7 + seed)), w = wide[i % 2] * (0.9 + 0.2 * chance(i + seed * 3)); if (!skip || i % 2) hewn(m, f, blunt(s > 0 ? u : u - w, s > 0 ? u + w : u, y + 0.006, y + h - 0.006, i + seed * 3), tint(BLOCKS[Math.floor(chance(i * 9.3 + seed) * 5)], i + seed, 0.24), { seed: i * 7 + seed, out: out * (0.8 + 0.4 * chance(i * 5 + seed)), pale: 0.08, grow: 0 }); y += h; }
}

// One long rough stone across a wall from u0 to u1, standing `out` of it.
export const roughCourse = (m, f, u0, u1, y0, y1, seed, out = 0.07) => (m.level > 2 ? hewn(m, f, blunt(u0, u1, y0 + 0.004, y1 - 0.004, seed), tint(BLOCKS[Math.floor(chance(seed) * 5)], seed), { seed, out, pale: 0.08, grow: 0 }) : m.box(f, u0, u1, -0.04, out, y0, y1, BLOCKS[1], { under: true }));

// Slates hung cornerwise, each row lapping the one under it, on a slope that flares outward to its foot: [a, b] along its foot, [p, q] along its top.
export function slateSkirt(m, g, [a, b, p, q], y0, y1, flare, seed) {
  const at = (s, t, e = 0) => [a + (b - a) * s + (p + (q - p) * s - a - (b - a) * s) * t, flare * (1 - t) ** 1.4 + 0.012 + e, y0 + (y1 - y0) * t], look = of('slate', 0x8b8878); if (m.level < 3) { m.flat(g, [at(0, 0), at(1, 0), at(1, 1), at(0, 1)], [0, 1, 0.2], look); return; }
  m.flat(g, [at(0, 0, -0.01), at(1, 0, -0.01), at(1, 0.5, -0.01), at(0, 0.5, -0.01)], [0, 1, 0.2], of('concrete', 0x605d51)); m.flat(g, [at(0, 0.5, -0.01), at(1, 0.5, -0.01), at(1, 1, -0.01), at(0, 1, -0.01)], [0, 1, 0.2], of('concrete', 0x605d51));
  const n = Math.max(2, Math.round((b - a) / 0.17)), rows = 9, r = 1 / rows, T = [0x8f8c7c, 0x84816f, 0x989484, 0x7a7869, 0x8c8673, 0xa09b88].map(lin);
  for (let j = rows; j >= 0; j--) for (let i = 0; i <= n; i++) { const s = (i + (j % 2 ? 0.5 : 0)) / n, e = 0.5 / n - 0.0035, clip = (v) => Math.min(1, Math.max(0, v)), t0 = Math.max(0, (j - 1) * r + 0.004), t1 = j * r, t2 = Math.min(1, (j + 1) * r), o = 0.004 + 0.007 * chance(i * 3 + j * 7 + seed), c = T[Math.floor(chance(i * 7.1 + j * 3.3 + seed) * 6)].map((v) => v * (0.88 + 0.24 * chance(i + j * 11 + seed)));
    const pts = [[s, t0, o + 0.004], [s + e, t1, o], [s, t2, 0], [s - e, t1, o]].map(([u, t, k]) => at(clip(u), clip(t), k)); if (s - e >= 1 || s + e <= 0 || t1 > 1) continue; m.flat(g, [pts[0], pts[1], pts[2]], [0, 1, 0.2], { layer: LAYER.concrete, color: c }); m.flat(g, [pts[0], pts[2], pts[3]], [0, 1, 0.2], { layer: LAYER.concrete, color: c }); }
}

// Patches of lichen, each a flat ragged ring a hair off the wall: n of them between u0 and u1, y0 and y1, out of the `holes`; rag: how ragged, 0 to 1.
export function lichenPatches(m, f, { u0, u1, o, y0, y1, n, size = [0.015, 0.11], tones, seed = 1, holes = [], rag = 0.35 }) {
  if (m.level < 3) return;
  for (let i = 0; i < n; i++) {
    const c = (k) => chance(i * 5.17 + k * 1.31 + seed), r = size[0] + (size[1] - size[0]) * c(1) ** 3, u = u0 + r + (u1 - u0 - 2 * r) * c(2), y = y0 + r + (y1 - y0 - 2 * r) * c(3) ** 0.8, sides = rag > 0.4 ? 12 : 7; if (holes.some((h) => u > h.u0 - r && u < h.u1 + r && y > h.y0 - r && y < h.y1 + r)) continue;
    m.flat(f, Array.from({ length: sides }, (_, k) => { const a = (k / sides) * 6.2832, q = r * (1.1 - rag + rag * c(k + 5)); return [u + Math.cos(a) * q, o + 0.03 + i * 2e-6, y + Math.sin(a) * q]; }), [0, 1, 0], tones[Math.floor(c(4) * tones.length)]);
  }
}

// Rounds of white lichen on the stones: [u, y, across].
export function lichenRounds(m, g, list) { if (m.level < 3) return; list.forEach(([u, y, d], i) => m.flat(g, Array.from({ length: 9 }, (_, k) => { const t = (k / 9) * 6.2832, r = (d / 2) * (0.75 + 0.45 * chance(i * 9 + k)); return [u + r * Math.cos(t), 0.047, y + r * Math.sin(t)]; }), [0, 1, 0], of('concrete', 0xa3a298))); }

const LICHEN = { color: lin(0xa9a89c), much: 0.3 };
// ---- The ruins. Walls of thin flat stones laid dry-looking, their tops broken off in steps.
const COURSES = { tones: [0x827f77, 0x747169, 0x94918a, 0x64625b, 0x888174, 0x7a7569, 0xa09d94, 0x6d6a60].map(lin), look: of('dry', 0x85817a), mortar: of('concrete', 0x37342d), high: [0.055, 0.17], long: [0.13, 0.62], joint: 0.008, rag: 0.034, split: 0.2, vary: 0.5, swell: 0.045, rough: 0.04 };
// A broken stretch of wall from u0 to u1, o0 to o1 across, standing on `foot`, as high as `line` says, [u, y] from left to right. holes and skip are for its front, at o1.
export function brokenWall(m, f, [u0, u1], [o0, o1], foot, line, { holes = [], skip = [], seed = 1 } = {}) {
  const at = (u) => { for (let i = 1; i < line.length; i++) if (u <= line[i][0] + 1e-6) { const [a, p] = line[i - 1], [b, q] = line[i]; return p + ((q - p) * (u - a)) / (b - a || 1); } return line.at(-1)[1]; };
  const step = m.level > 1 ? 0.34 : 0.7, n = Math.max(1, Math.round((u1 - u0) / step)), cut = Array.from({ length: n + 1 }, (_, i) => u0 + ((u1 - u0) * (i + (i && i < n ? 0.5 * (chance(i * 3.1 + seed) - 0.5) : 0))) / n), tops = cut.slice(1).map((b, i) => at((cut[i] + b) / 2) + (m.level > 1 ? 0.07 * (chance(i * 5.7 + seed) - 0.5) - 0.04 : 0)), stair = tops.flatMap((h, i) => [[cut[i] + (i ? 0.0005 : 0), h], [cut[i + 1], h]]), mirror = stair.map(([u, h]) => [-u, h]).reverse(), sides = { ...COURSES, seed };
  ashlar(m, f, { u0, u1, o: o1, y0: foot, top: stair, holes }, { ...sides, skip }); ashlar(m, f.back(0, 0), { u0: -u1, u1: -u0, o: -o0, y0: foot, top: mirror }, { ...sides, seed: seed + 20 });
  const ends = [[f.across(u1, 0, 1), -o1, -o0, tops.at(-1), 5], [f.across(u0, 0, -1), o0, o1, tops[0], 7]]; for (const [g, a, b, h, k] of ends) ashlar(m, g, { u0: a, u1: b, y0: foot, top: [[a, h], [b, h]] }, { ...sides, seed: seed + k, long: [0.2, 0.5] });
  tops.forEach((h, i) => { // the broken top: a riser where it steps, and loose flat stones lying on it
    const a = cut[i], b = cut[i + 1]; m.flat(f, [[a, o0, h], [b, o0, h], [b, o1, h], [a, o1, h]], [0, 0, 1], m.level > 1 ? COURSES.mortar : COURSES.look);
    if (i) { const p = tops[i - 1]; if (Math.abs(p - h) > 0.01) { if (m.level > 1 && Math.abs(p - h) > 0.12) { const g = p > h ? f.across(a, 0, 1) : f.across(a, 0, -1), [q0, q1] = p > h ? [-o1, -o0] : [o0, o1]; ashlar(m, g, { u0: q0, u1: q1, y0: Math.min(p, h), top: [[q0, Math.max(p, h)], [q1, Math.max(p, h)]] }, { ...sides, long: [0.2, 0.5], seed: seed + i + 40 }); } else m.flat(f, [[a, o0, p], [a, o1, p], [a, o1, h], [a, o0, h]], [Math.sign(p - h), 0, 0], m.level > 1 ? COURSES.mortar : COURSES.look); } }
    if (m.level < 2) return; const deep = o1 - o0, k = chance(i * 2.9 + seed); for (const [o, w] of k < 0.35 ? [[(o0 + o1) / 2, deep * 1.04]] : [[o0 + deep * 0.26, deep * 0.52], [o1 - deep * 0.25, deep * 0.5]]) boulder(m, f, (a + b) / 2 + 0.05 * (k - 0.5), o, h + 0.035, [(b - a) * 1.08, w, 0.1 + 0.05 * chance(i + o * 9)], 0.16 * (k - 0.5), i * 7 + seed + Math.round(o * 10), { tones: COURSES.tones, lichen: LICHEN, sides: [12, 6], square: 0.8 });
  });
}

const GREY = [0x726f68, 0x64615b, 0x7e7b74, 0x595751, 0x6d685e].map(lin);
// A large squared stone of a wall by its face, going `deep` into it.
export function greatStone(m, f, u0, u1, y0, y1, o, deep, seed, tones = GREY, lichen = LICHEN) { boulder(m, f, (u0 + u1) / 2, o - deep / 2, (y0 + y1) / 2, [u1 - u0, deep, y1 - y0], 0, seed, { tones, lichen, sides: [26, 14], square: 0.96, rough: 0.12 }); }

// Stones one by one close to; from the middle distance only in the walls that say `far`, for there each is still two triangles.
export const ashlarFar = (m, f, wall, how) => (m.level > 2 ? ashlar(m, f, wall, how) : m.level > 1 && how.far ? ashlar(m, f, wall, { ...how, rag: 0, high: how.high.map((v) => v * 1.3), long: how.long.map((v) => v * 1.4) }) : m.wall(f, { ...wall, look: how.look }));

// A wall of painted boards laid level, each drawn close to; band: the look of the boards round its openings
export function boardedWall(m, f, w, look, band) {
  m.wall(f, { ...w, look }); const holes = w.holes ?? [], o = w.o ?? 0, ends = (y) => { let a = w.u0, b = w.u1; for (let i = 1; i < w.top.length; i++) { const [p, q] = [w.top[i - 1], w.top[i]]; if (p[1] < y && q[1] > y) a = p[0] + ((q[0] - p[0]) * (y - p[1])) / (q[1] - p[1]); if (p[1] > y && q[1] < y) b = p[0] + ((q[0] - p[0]) * (p[1] - y)) / (p[1] - q[1]); } return [a, b]; };
  shiplap(m, f, { o, y0: w.y0 + 0.4, y1: Math.max(...w.top.map((t) => t[1])), span: ends, holes }, look, { high: 0.175, thick: 0.022, seed: w.u0 + 3, vary: 0.035 });
  if (band) for (const h of holes) boardTrim(m, f, o + 0.02, h, band, !h.door);
}

const HUNG_BAYSLATES = paint(0x4b5058, LAYER.render);
const LEAD = paint(0x9aa1a2);
// Slates hung in three rows round a bay, a strip of lead at each corner.
export function baySlates(m, f, { u0, u1, deep, splay }, y0, y1) {
  const g = 0.045, P = [[u0 + g, 0], [u0 + splay + g * 0.4, deep - g], [u1 - splay - g * 0.4, deep - g], [u1 - g, 0]];
  for (let k = 1; k < 4; k++) {
    const [a, p] = P[k - 1], [b, q] = P[k], l = Math.hypot(b - a, q - p), t = [(b - a) / l, (q - p) / l], n = [-t[1], t[0]], at = (s, o, y) => [a + t[0] * s + n[0] * o, p + t[1] * s + n[1] * o, y], N = Math.round(l / 0.24), rows = 3, h = (y1 - y0) / rows;
    for (let r = 0; r < rows; r++) for (let i = r % 2 ? -0.5 : 0; i < N; i++) {
      const s0 = Math.max(0, (l * i) / N) + 0.003, s1 = Math.min(l, (l * (i + 1)) / N) - 0.003, y = y0 + r * h, v = Math.sin(i * 7.3 + r * 3.1 + k * 5) * 0.5 + 0.5; if (s1 - s0 < 0.03) continue;
      const look = { ...HUNG_BAYSLATES, color: HUNG_BAYSLATES.color.map((c) => c * (0.8 + 0.45 * v)) }, low = y - 0.012 * v; m.flat(f, [at(s0, 0.024, low), at(s1, 0.024, low), at(s1, 0.006, y + h), at(s0, 0.006, y + h)], [...n, 0.05], look); m.flat(f, [at(s0, 0, low), at(s1, 0, low), at(s1, 0.024, low), at(s0, 0.024, low)], [0, 0, -1], look);
    }
    if (k > 1) { const [x, , z] = f.at(a, p + 0.01, 0); m.mesh.bar([x, y0, z], [x, y1, z], 0.032, LEAD, 6); }
  }
}

const BLOCKS_GREATCOURSES = { layer: LAYER.concrete, color: lin(0xc6b9a2) };
// Great squared stones in courses, each its own shade, standing round a darker heart that shows as their joints.
export function greatCourses(m, f, u0, u1, o0, o1, y0, y1) {
  if (m.level < 2) { m.box(f, u0, u1, o0, o1, y0, y1, BLOCKS_GREATCOURSES, { back: true }); return; }
  m.box(f, u0 + 0.03, u1 - 0.03, o0 + 0.03, o1 - 0.03, y0, y1, { layer: LAYER.concrete, color: lin(0x5f574b) }, { back: true });
  const n = Math.round((y1 - y0) / 0.5), high = (y1 - y0) / n, odd = (i, k) => { const t = Math.sin(i * 127.1 + k * 311.7) * 43758.5; return t - Math.floor(t); };
  for (let i = 0; i < n; i++) {
    const cuts = i % 2 ? [u0, u0 + (u1 - u0) * (0.3 + 0.12 * odd(i, 1)), u1] : [u0, u0 + (u1 - u0) * (0.2 + 0.1 * odd(i, 2)), u0 + (u1 - u0) * (0.66 + 0.12 * odd(i, 3)), u1];
    for (let k = 1; k < cuts.length; k++) { const c = BLOCKS_GREATCOURSES.color.map((v) => v * (0.72 + 0.4 * odd(i, k + 7))); m.box(f, cuts[k - 1] + 0.012, cuts[k] - 0.012, o0, o1, y0 + i * high + 0.012, y0 + (i + 1) * high - 0.012, { ...BLOCKS_GREATCOURSES, color: c }, { back: true, under: true }); }
  }
}

const WET = { layer: LAYER.squared, color: lin(0x9d917d) };
// The dark foot of a wall that spring tides reach, up to y.
export const tideStain = (m, f, u0, u1, y, o = 0) => m.flat(f, [[u0, o + 0.012, 0.3], [u1, o + 0.012, 0.3], [u1, o + 0.012, y - 0.12], [u0, o + 0.012, y]], [0, 1, 0], WET);

const CEDAR = [0x9c755a, 0x8d684f, 0xaa8368, 0x7f5c46];
const CLAD = of('boards', 0x94705a);
// Upright cedar boards on a wall between two of its u's.
export const cedarBoards = (m, g, p, tones = CEDAR) => uprightBoards(m, g, { look: CLAD, wide: 0.13, tones, holes: [], ...p });

const LINE = of('render', 0x8d8578);
// Render with lichen in patches, as on an old stack: in squares whose corners each have their own colour.
function mottled(m, g, { u0, u1, o, y0, top }, { look, growth }, seed) {
  const y1 = top[0][1], n = Math.round((u1 - u0) / 0.11), k = Math.round((y1 - y0) / 0.11), G = growth.map(lin), r = (i, j, s) => { const v = Math.sin(i * 12.9898 + j * 78.233 + s * 37.7) * 43758.5453; return v - Math.floor(v); }, soft = (x, y, s) => { const i = Math.floor(x), j = Math.floor(y), a = x - i, b = y - j; return (r(i, j, s) * (1 - a) + r(i + 1, j, s) * a) * (1 - b) + (r(i, j + 1, s) * (1 - a) + r(i + 1, j + 1, s) * a) * b; };
  const at = (i, j) => [u0 + ((u1 - u0) * i) / n, o, y0 + ((y1 - y0) * j) / k], paint = (i, j) => { const t = Math.max(0, Math.min(1, (soft(i * 0.38, j * 0.38, seed) * 0.7 + soft(i * 0.9, j * 0.9, seed + 3) * 0.45 - 0.5) * 3)), q = G[Math.floor(r(i, j, seed + 5) * G.length)], d = 0.9 + 0.2 * r(i, j, seed + 9); return look.color.map((v, c) => (v + (q[c] - v) * t) * d); };
  for (let i = 0; i < n; i++) for (let j = 0; j < k; j++) { const P = [[i, j], [i + 1, j], [i + 1, j + 1], [i, j + 1]], key = new Map(P.map(([a, b]) => [g.at(...at(a, b)).join(), paint(a, b)])); m.flat(g, P.map(([a, b]) => at(a, b)), [0, 1, 0], { ...look, color: (w) => key.get(w.join()) }); }
}
// One wall and what is on it. w: { look } for render or boards, { stone } for granite (with { hewn } too: near to, real stones one by one, as `oldwall` in hewn.js takes it, blockPale: how much lichen is on its `blocks`), { worn: { far, ... } } for old masonry flush with its pointing on a wall at any o (`rubbleFace`; rugged: true gives its `blocks` the same rough faces, not smooth ones), { look, stain: { ... } } for old render (`stainedRender`), or { boards: { tones, look, wide } } for upright boards laid one by one (lapped: true for every other one over its neighbours, as `lappedBoards`; level: true for boards laid level, as `levelBoards`), or { look, hung: { size, tones, ... } } for slates hung on it (`hungSlates`); holes; blocks: long stones [u0, u1, y0, y1]; lines: level lines in render; drip: a dark line over each opening.
export function laidWall(m, g, { u0, u1, o = 0, y0, top }, w, s = 1, seed = 1) {
  const fine = m.level > 1, holes = flipped(s, w.holes ?? []), blocks = flipped(s, (w.blocks ?? []).map(([a, b, p, q]) => ({ u0: a, u1: b, y0: p, y1: q }))), wall = { u0, u1, o, y0, top, holes }, at = o ? g.at(0, o, 0) : null, face = at ? new Frame(at[0], at[2], ...g.t) : g; // worn stones are laid on a frame that stands at o itself
  if (w.hung && fine) hungSlates(m, face, { u0, u1, y0, y1: Math.max(...top.map((p) => p[1])), under: top, holes, hung: w.look, ...w.hung, seed }), [[u0, -1, top[0][1]], [u1, 1, top[top.length - 1][1]]].forEach(([u, d, y]) => m.flat(face, [[u, 0, y0], [u, (w.hung.lip ?? LIP) + 0.01, y0], [u, (w.hung.lip ?? LIP) + 0.01, y], [u, 0, y]], [d, 0, 0], w.look)); else if (w.boards?.level) levelBoards(m, g, { ...wall, ...w.boards, seed }); else if (w.boards) (w.boards.lapped ? lappedBoards : uprightBoards)(m, g, { ...wall, ...w.boards, seed }); else if (w.stain && m.level > 2) stainedRender(m, g, wall, { look: w.look, seed, ...w.stain }); else if (w.worn) rubbleFace(m, g, wall, { ...w.worn, skip: blocks }, seed); else if (w.growth && m.level > 2) mottled(m, g, wall, w, seed); else if (w.hewn && m.level > 2) oldwall(m, face, { ...wall, o: 0 }, { ...w.hewn, seed, skip: blocks }); else if (w.stone && fine) granite(m, g, wall, 'coursed', { ...w.stone, seed, skip: blocks }); else m.wall(g, { ...wall, look: w.stone ? w.stone.look : w.look });
  if (!fine) return;
  for (const b of blocks) if (w.worn?.rugged && m.level > 2) hewn(m, face, blunt(b.u0 + 0.008, b.u1 - 0.008, b.y0, b.y1, b.y0), { color: w.worn.tones[Math.floor(chance(b.y0 * 7.1 + b.u0) * w.worn.tones.length)] }, { seed: b.y0 * 3.1 + b.u0, pale: w.worn.blockPale ?? 0.3, cell: 0.12, out: w.worn.out ?? 0.03, rough: w.worn.rough }); else if (w.hewn && m.level > 2) hewn(m, face, blunt(b.u0 + 0.01, b.u1 - 0.01, b.y0, b.y1, b.y0), { color: w.block.color }, { seed: b.y0 * 3.1, pale: w.hewn.blockPale ?? 0.35, cell: 0.13, out: 0.02 }); else block(m, g, b.u0, b.u1, o - 0.1, o + 0.02, b.y0, b.y1, w.block, { c: 0.02 });
  for (const h of holes) { if (h.ledge) m.box(g, h.u0 - 0.06, h.u1 + 0.06, o - 0.1, o + 0.06, h.y0 - 0.055, h.y0, h.ledge, { under: true }); if (w.drip) m.box(g, h.u0 - 0.12, h.u1 + 0.12, o, o + 0.014, h.y1 + 0.05, h.y1 + 0.075, w.drip, { under: true }); }
  for (const y of w.lines ?? []) m.box(g, u0, u1, o, o + 0.012, y, y + 0.025, w.drip ?? LINE, { under: true });
}

// A thick old wall of mortared rubble left standing roofless, both its faces built, its openings cut right through and its broken top of loose stones bedded flat (the Old Blockhouse, P375, P1592). u0..u1 along, o0..o1 across; foot: of the face at o1, back: of the one at o0; top: [u, y] from left to right; worn: the stones, as `laidWall` takes them; holes: { u0, u1, y0, y1 }, or with `blind: depth` only a recess in the face at o1; blocks: long stones [u0, u1, y0, y1] in that face; ends: whether the left and the right end are built; loose: how high the stones along its top stand; stand: how far the long stones come out of the face.
export function ruinWall(m, f, { u0, u1, o0, o1, foot, back = foot, top, holes = [], blocks = [], worn, block: dressed, ends = [true, true], loose = 0.13, stand = 0.045, seed = 1 }) {
  const wide = o1 - o0, cut = (h, deep) => ({ style: null, sill: false, ...h, deep }), near = m.level > 2, line = lineAt(top);
  laidWall(m, f, { u0, u1, o: o1, y0: foot, top }, { worn, block: dressed, blocks, holes: holes.map((h) => cut(h, h.blind ?? wide)) }, 1, seed);
  laidWall(m, f.back(0, 0), { u0: -u1, u1: -u0, o: -o0, y0: back, top: top.map(([u, y]) => [-u, y]).reverse() }, { worn, holes: holes.filter((h) => !h.blind).map((h) => cut(h, 0.01)) }, -1, seed + 11);
  if (near) for (const [a, b, p, q] of blocks) greatStone(m, f, a + 0.005, b - 0.005, p + 0.005, q - 0.005, o1 + stand, Math.min(0.5, wide), a * 7 + p, worn.tones);
  for (const h of holes) if (h.blind) m.flat(f, [[h.u0, o1 - h.blind, h.y0], [h.u1, o1 - h.blind, h.y0], [h.u1, o1 - h.blind, h.y1], [h.u0, o1 - h.blind, h.y1]], [0, 1, 0], { ...worn.far, color: worn.far.color.map((v) => v * 0.45) });
  ends.forEach((on, i) => { if (on) laidFlank(m, f, i ? u1 : u0, i ? 1 : -1, { o0, o1, y0: Math.min(foot, back), top: top.at(i ? -1 : 0)[1] }, { worn }, seed + 23 + i); });
  for (let i = 1; i < top.length; i++) { const [a, p] = top[i - 1], [b, q] = top[i]; m.flat(f, [[a, o0, p], [b, o0, q], [b, o1, q], [a, o1, p]], [0, 0, 1], near ? worn.mortar : worn.far); }
  if (m.level < 2) return;
  for (let u = u0, i = 0; u < u1 - 0.08; i++) { // the stones that lie along it, one or two across
    const long = Math.min(u1 - u, 0.24 + 0.34 * chance(i * 3.1 + seed)), mid = u + long / 2, y = line(mid), k = 0.35 + 0.3 * chance(i * 5.3 + seed), lean = (line(Math.min(u1, mid + 0.1)) - line(Math.max(u0, mid - 0.1))) / 0.2; u += long;
    for (const [o, w] of near ? [[o0 + (wide * k) / 2, wide * k], [o1 - (wide * (1 - k)) / 2, wide * (1 - k)]] : [[(o0 + o1) / 2, wide]]) { const n = i * 7 + seed + o * 13, high = loose * (0.6 + 0.9 * chance(n)); boulder(m, f, mid, o, y + high * 0.3, [long * 1.06, w * 1.06, high + 0.05], 0.1 * (chance(n + 2) - 0.5), n, { tones: worn.tones, sides: [14, 8], square: 0.72, rough: 0.09, way: ([p, q, r]) => [p, q, r + p * Math.max(-1.2, Math.min(1.2, lean))] }); }
  }
}

const BLACK = gloss(0x24262a, 'black');
// A wall by `laidWall` that runs outward from o0 to o1 along u, seen from its `way` side; top (a height, or [[o, y], ...]), its openings and blocks give their places in o. w: as for `laidWall`.
export function laidFlank(m, f, u, way, { o0, o1, y0, top }, w, seed = 1) { const { g, s } = outward(f, u, way), line = typeof top === 'number' ? [[o0, top], [o1, top]] : top; laidWall(m, g, { u0: Math.min(s * o0, s * o1), u1: Math.max(s * o0, s * o1), y0, top: line.map(([o, y]) => [s * o, y]).sort((p, q) => p[0] - q[0]) }, w, s, seed); }

// A plain block under a hipped roof whose eaves stand well out, walls and roof in one call (the white pairs below the Garrison, P447, P1121, P1430). u0, u1, o0, o1: its walls, o0 the front; foot: where they start;
// eave: the roof's height straight over the walls; top: the ridge's; inn: how far in from each end wall the ridge begins; over: how far the eaves stand out; walls: what `laidWall` takes for { front, back, left, right }, or one for all
// (openings at the back and on the end walls in the house's own u and o); slates: settings of `hippedRoof` (slate, growth, grown, bed ...); parts: [[sides, settings]] where slopes differ, as when one was slated again; hips, fascia: their looks.
export function hippedBlock(m, f, { u0, u1, o0, o1, foot, eave, top, inn = (o0 - o1) / 2, over = 0.35, walls, slates = {}, parts = [[['front', 'right', 'back', 'left'], {}]], hips, fascia, soffit = fascia, seed = 1 }) {
  const w = (k) => walls[k] ?? walls, mid = (o0 + o1) / 2, head = eave - 0.02, line = (a, b) => [[a, head], [b, head]], flip = (v) => (v.holes ? { ...v, holes: mirrored(v.holes) } : v);
  laidWall(m, f, { u0, u1, o: o0, y0: foot, top: line(u0, u1) }, w('front'), 1, seed); laidWall(m, f.back(0, 0), { u0: -u1, u1: -u0, o: -o1, y0: foot, top: line(-u1, -u0) }, flip(w('back')), 1, seed + 1);
  laidFlank(m, f, u0, -1, { o0: o1, o1: o0, y0: foot, top: head }, w('left'), seed + 2); laidFlank(m, f, u1, 1, { o0: o1, o1: o0, y0: foot, top: head }, w('right'), seed + 3);
  parts.forEach(([sides, how], i) => hippedRoof(m, f, { u0, u1, o0, o1, R: [[u0 + inn, mid], [u1 - inn, mid]], top, eave, over, wide: 0.27, gauge: 0.2, fascia, soffit, seed, ...slates, ...how, sides, hips: (side, k) => (side === 'ridge' && i ? null : hips) }));
  if (m.level < 1) for (const [o, way] of [[o0 + over, 1], [o1 - over, -1]]) eaveBoards(m, f, u0 - over, u1 + over, o, eave - (over * (top - eave)) / (o0 - mid), { look: fascia, spout: null, way });
}

// A whole block under one ridge: walls by `laidWall`, roof, gables and gutters. spout: null leaves it without gutters. ridge: [o, y]; front, back: where each side ends, { eave: [o, y], ... }; over: how far its slates stand out at each end; barge: { look, high } boards there; slates: settings of `slated`, for a roof seen from near, with `back` for what the far slope has different; lay: or what lays something else there, tiles say: (m, f, { u0, u1, top, foot, seed }); cover: the plain one.
export function gabledBlock(m, f, { u0, u1, ridge: [om, ym], front, back, foot, walls, over = [0, 0], gaps, barge, fascia, cover, slates, lay, crest, spout = BLACK, seed = 1 }) {
  const near = m.level > 2, fine = m.level > 1, T = near ? 0.05 : 0.09, steep = (S) => (ym - S.eave[1]) / Math.abs(S.eave[0] - om), y = (o) => ym - steep(o > om ? front : back) * Math.abs(o - om), low = (o) => y(o) - 0.05, a = u0 - over[0], b = u1 + over[1], W = f.back(0, 0), own = near && (slates || lay) ? 0.05 : 0, tile = (p, q, top, foot, n, how) => (lay ? lay(m, f, { u0: p, u1: q, top, foot, seed: n }) : slated(m, f, { left: () => p, right: () => q, top, foot, ...slates, ...how, seed: n }));
  for (const S of [front, back]) {
    const plain = [S.o, y(S.o) - T - own], short = [S.o - 0.4, y(S.o - 0.4) - T - own], F = S === front, cut = F && gaps, stop = S.o - 0.4, e = cut ? [stop, y(stop)] : S.eave, far = Math.abs(S.eave[0] - S.o); m.roof(f, { u0: a, u1: b, mid: om, ridge: ym - T - own, front: F ? (cut ? short : plain) : null, back: F ? null : plain, cover, eaves: cut ? 0 : far, gutter: !cut && !!spout, spout, tiles: null });
    if (own) tile(a, b, [om, ym - 0.03], [e[0], e[1] - 0.03], seed + S.eave[0], F ? {} : slates?.back);
    if (cut) { const ends = [a, ...gaps.flat(), b]; for (let i = 0; i < ends.length; i += 2) { m.roof(f, { u0: ends[i], u1: ends[i + 1], mid: stop, ridge: y(stop) - T - own, front: plain, back: null, cover, eaves: far, gutter: !!spout, spout, tiles: null }); if (own) tile(ends[i], ends[i + 1], [stop, y(stop) - 0.03], [S.eave[0], S.eave[1] - 0.03], seed + i, { grown: () => 0.03 }); } }
    if (walls.right?.open) m.flat(f, [[a, om, ym - T - 0.1], [b, om, ym - T - 0.1], [b, S.eave[0], S.eave[1] - T - 0.1], [a, S.eave[0], S.eave[1] - T - 0.1]], [0, 0, -1], walls.right.look);
    if (fascia) { const s = F ? 1 : -1, o = S.o + s * Math.max(0.03, Math.abs(S.eave[0] - S.o) - 0.05); m.box(f, a, b, Math.min(S.o, o), Math.max(S.o, o), y(o) - 0.21, y(o) - (own ? T + own + 0.01 : 0.07), fascia, { under: true, back: true }); }
  }
  if (crest) { if (near) ridge(m, f, a, b, om, ym + 0.05, steep(front), crest, { r: 0.12, long: 0.42 }); else if (fine) m.box(f, a, b, om - 0.11, om + 0.11, ym - 0.02, ym + 0.07, crest); }
  if (walls.front) laidWall(m, f, { u0, u1, o: front.o, y0: walls.front.foot ?? foot, top: [[u0, low(front.o)], ...(gaps ?? []).flatMap(([p, q]) => [[p, low(front.o)], [p + 0.002, walls.front.sill], [q - 0.002, walls.front.sill], [q, low(front.o)]]), [u1, low(front.o)]] }, walls.front, 1, seed);
  if (walls.back) laidWall(m, W, { u0: -u1, u1: -u0, o: -back.o, y0: walls.back.foot ?? foot, top: [[-u1, low(back.o)], [-u0, low(back.o)]] }, walls.back, -1, seed + 3);
  for (const [u, way, w, out] of [[u0, -1, walls.left, over[0]], [u1, 1, walls.right, over[1]]]) {
    if (!w) continue; const { g, s } = outward(f, u, way), line = [[back.o, low(back.o)], [om, low(om)], [front.o, low(front.o)]].map(([o, v]) => [s * o, v]).sort((p, q) => p[0] - q[0]);
    if (!w.open) laidWall(m, g, { u0: line[0][0], u1: line[2][0], y0: w.foot ?? foot, top: line }, w, s, seed + 7 * way);
    const { look, high } = barge ?? { look: w.verge ?? LINE, high: 0.07 }; for (const S of [front, back]) {
      const [e, v] = S.eave; m.flat(g, [[s * om, out + 0.012, ym + 0.01], [s * e, out + 0.012, v + 0.01], [s * e, out + 0.012, v - high], [s * om, out + 0.012, ym - high - 0.02]], [0, 1, 0], look);
      if (out > 0.03) m.flat(g, [[s * om, 0, ym - high + 0.03], [s * e, 0, v - high + 0.05], [s * e, out + 0.012, v - high + 0.05], [s * om, out + 0.012, ym - high + 0.03]], [0, 0, -1], look);
    }
  }
}

// The half of a gable that is built out before the other half, from the ridge to one eave, with the roof carried out over it: a plain wall that hides a hearth beside a boarded half (behind Ruin Beach, P1318, P1345).
// The gable looks out along o; u0, u1: the half's two sides; o0, o1: the gable's own wall and this one's face; foot; ridge, eave: [u, y] of the slope over it; from: where the wing's own roof ends; over: how far this one stands out past the face; w: the wall, as `laidWall` takes it; cover, slates, barge: as for `gabledBlock`.
export function proudGable(m, f, { u0, u1, o0, o1, foot, ridge: [ur, yr], eave: [ue, ye], from = o0, over = 0.12, w, cover, slates, barge = { look: LINE, high: 0.12 }, seed = 1 }) {
  const near = m.level > 2, k = (yr - ye) / Math.abs(ue - ur), y = (u) => yr - k * Math.abs(u - ur), g = f.across(ur, 0, -1), s = Math.sign((g.at(0, 1, 0)[0] - g.at(0, 0, 0)[0]) * f.t[0] + (g.at(0, 1, 0)[2] - g.at(0, 0, 0)[2]) * f.t[1]), e = s * (ue - ur), q = e > 0 ? g : g.back(0, 0), d = Math.abs(ue - ur), line = (d0) => [u0, ...(ur > u0 && ur < u1 ? [ur] : []), u1].map((u) => [u, y(u) - d0]), end = o1 + over;
  const along = (o) => (e > 0 ? 1 : -1) * ((g.at(1, 0, 0)[0] - g.at(0, 0, 0)[0]) * f.n[0] + (g.at(1, 0, 0)[2] - g.at(0, 0, 0)[2]) * f.n[1]) * o, a = Math.min(along(from), along(end)), b = Math.max(along(from), along(end));
  laidWall(m, f, { u0, u1, o: o1, y0: foot, top: line(0.06) }, w, 1, seed); for (const [u, way] of [[u0, -1], [u1, 1]]) laidFlank(m, f, u, way, { o0, o1, y0: foot, top: y(u) - 0.06 }, { ...w, holes: [] }, seed + way);
  if (near && slates) slated(m, q, { left: () => a, right: () => b, top: [0, yr - 0.03], foot: [d, ye - 0.03], ...slates, seed }); else m.flat(q, [[a, 0, yr], [b, 0, yr], [b, d, ye], [a, d, ye]], [0, k, 1], { ...cover, whole: true });
  m.flat(f, [[ur, end + 0.01, yr + 0.02], [ue, end + 0.01, ye + 0.02], [ue, end + 0.01, ye - barge.high], [ur, end + 0.01, yr - barge.high]], [0, 1, 0], barge.look); m.flat(f, [[ur, from, yr - 0.07], [ue, from, ye - 0.07], [ue, end, ye - 0.07], [ur, end, yr - 0.07]], [0, 0, -1], barge.look); m.flat(f, [[ue, from, ye - 0.07], [ue, end, ye - 0.07], [ue, end, ye + 0.02], [ue, from, ye + 0.02]], [Math.sign(ue - ur), 0, 0], barge.look);
}

// The same for a wing that runs out from a house, `way` along o. walls: { low, high, end }: the sides towards less and more u (holes in o), and its gable (holes in u). Its gable's `blocks` are not turned: give them from its middle, as mid - u where way is 1 and u - mid where it is -1.
export function gabledCross(m, f, { way, mid, half, from, to, top, eave, walls, over = 0.1, ...more }) {
  const g = way > 0 ? f.across(mid, 0, -1) : f.across(mid, 0, 1), U = (o) => way * o, O = (u) => (way > 0 ? mid - u : u - mid), runs = (w) => w && { ...w, holes: (w.holes ?? []).map((h) => ({ ...h, u0: Math.min(U(h.u0), U(h.u1)), u1: Math.max(U(h.u0), U(h.u1)) })) }, ends = (w) => w && { ...w, holes: (w.holes ?? []).map((h) => ({ ...h, u0: Math.min(O(h.u0), O(h.u1)), u1: Math.max(O(h.u0), O(h.u1)) })) };
  gabledBlock(m, g, { u0: U(from), u1: U(to), ridge: [0, top], front: { o: half, eave }, back: { o: -half, eave: [-eave[0], eave[1]] }, over: [0, over], walls: { [way > 0 ? 'front' : 'back']: runs(walls.low), [way > 0 ? 'back' : 'front']: runs(walls.high), right: ends(walls.end) }, ...more });
}

// Upright boards, every other one laid over its neighbours' edges, on a wall from u0 to u1, cut to the line `top` ([u, y], left to right) and round `holes`; one flat wall from further off.
// wide: how much of each shows; out: how far the outer ones stand off the inner; tones: hex colours, a board each; shade: how light the inner ones are, which lie in the outer ones' shadow.
export function lappedBoards(m, f, { u0, u1, o = 0, y0, top: line, holes = [], look = BOARDS, wide = 0.19, out = 0.024, tones = [0xa09a92, 0x938c84, 0xaaa49c, 0x8b857e], shade = 0.78, seed = 1 }) {
  m.wall(f, { u0, u1, o, y0, top: line, look: m.level > 2 ? GAP : look, holes }); if (m.level < 2) return; const top = lineAt(line);
  const n = Math.max(1, Math.round((u1 - u0) / wide)), w = (u1 - u0) / n;
  for (let i = 0; i < n; i++) {
    const a = u0 + i * w, b = a + w, over = i % 2 === 0, lap = over ? 0.006 : -0.014, p = o + 0.014 + (over ? out : 0), look = timber(f, tones[Math.floor(chance(seed + i * 3.7) * tones.length)], 'y', seed + i * 0.31), tone = (over ? 0.9 : shade) + 0.26 * chance(seed + i * 5.3), wood = { ...look, color: look.color.map((v) => v * tone) };
    let parts = [[a - lap, b + lap, y0, null]];
    for (const h of holes) parts = parts.flatMap(([l, r, y, t]) => { if (h.u1 <= l || h.u0 >= r) return [[l, r, y, t]]; const bits = []; if (h.u0 > l + 0.01) bits.push([l, h.u0, y, t]); if (h.u1 < r - 0.01) bits.push([h.u1, r, y, t]); const c = Math.max(l, h.u0), d = Math.min(r, h.u1); if (h.y0 > y) bits.push([c, d, y, t === null ? h.y0 : Math.min(t, h.y0)]); if (t === null || h.y1 < t) bits.push([c, d, Math.max(y, h.y1), t]); return bits; });
    for (const [l, r, y, t] of parts) { const [s, e] = t === null ? [top(l), top(r)] : [t, t]; if (Math.max(s, e) < y + 0.01 || r - l < 0.005) continue;
      m.flat(f, [[l, p, y], [r, p, y], [r, p, e], [l, p, s]], [0, 1, 0], wood); if (over) for (const [u, k, g] of [[l, -1, s], [r, 1, e]]) m.flat(f, [[u, o, y], [u, p, y], [u, p, g], [u, o, g]], [k, 0, 0], { ...wood, color: wood.color.map((v) => v * 0.7) }); m.flat(f, [[l, o, y], [r, o, y], [r, p, y], [l, p, y]], [0, 0, -1], wood);
      if (m.level > 2 && over && r - l > 0.1) for (let k = y + 0.08; k < Math.min(s, e) - 0.05; k += 0.62) for (const q of [0.3, 0.7]) { const u = l + (r - l) * q, z = 0.004; m.flat(f, [[u - z, p + 0.001, k - z], [u + z, p + 0.001, k - z], [u + z, p + 0.001, k + z], [u - z, p + 0.001, k + z]], [0, 1, 0], of('concrete', 0x4b443d)); } } // nails
  }
}

// The frame of a wall that leans back as it rises (a battered wall, as forts have): head and foot are its top and bottom lines, each [[x, z], [x, z]] with the left end first as it is seen from outside, at heights y1 and y0; above y1 it stands upright. u runs along the head, so any wall part can be handed it.
export function batter(head, foot, y0, y1) {
  const { f, long } = between(...head), at = f.at.bind(f);
  f.at = (u, o, y) => { const k = Math.max(0, (y1 - y) / (y1 - y0)), t = u / long, p = at(u, o, y); return [0, 2].reduce((q, i) => { const j = i / 2, h = head[0][j] + (head[1][j] - head[0][j]) * t, g = foot[0][j] + (foot[1][j] - foot[0][j]) * t; q[i] += (g - h) * k; return q; }, p); };
  return f;
}
// Stones showing where the render has come off a wall, in patches, from u0 to u1 and y0 to y1 on a wall at o. much: how much of it is bare, 0 to 1.
export function bareStones(m, f, { u0, u1, o = 0, y0, y1, much = 0.35, size = 0.34, tones = BARE, holes = [], seed = 1 }) {
  if (m.level < 2) return; const near = m.level > 2, S = near ? size : size * 2.2, H = S * 0.62, cols = Math.max(1, Math.round((u1 - u0) / S)), rows = Math.max(1, Math.round((y1 - y0) / H));
  for (let j = 0; j < rows; j++) for (let i = 0; i < cols; i++) {
    const s = seed + i * 7.3 + j * 31.1, u = u0 + ((i + 0.5 + 0.3 * (chance(s) - 0.5) + (j % 2 ? 0.25 : -0.25)) * (u1 - u0)) / cols, y = y0 + ((j + 0.5 + 0.2 * (chance(s + 1) - 0.5)) * (y1 - y0)) / rows, n = 0.5 + 0.3 * Math.sin(u * 1.1 + seed) * Math.sin(y * 1.5 + seed * 2) + 0.2 * Math.sin(u * 2.7 - y * 1.9 + seed), a = S * (0.36 + 0.14 * chance(s + 2)), b = H * (0.34 + 0.14 * chance(s + 3));
    if (n + 0.25 * (chance(s + 4) - 0.5) > much || u - a < u0 || u + a > u1 || y - b < y0 || y + b > y1 || holes.some((h) => u + a > h.u0 - 0.12 && u - a < h.u1 + 0.12 && y + b > h.y0 - 0.12 && y - b < h.y1 + 0.12)) continue;
    const c = tones[Math.floor(chance(s + 5) * tones.length)].map((v) => v * (0.85 + 0.3 * chance(s + 6)));
    m.flat(f, Array.from({ length: near ? 8 : 5 }, (_, k) => { const t = ((k + 0.5) / (near ? 8 : 5)) * 6.28318, r = 0.88 + 0.24 * chance(s + k * 1.7), q = (v) => Math.sign(v) * Math.abs(v) ** 0.6; return [u + a * r * q(Math.cos(t)), o + 0.008, y + b * r * q(Math.sin(t))]; }), [0, 1, 0], { layer: LAYER.concrete, color: c });
  }
}

// Upright boards with a batten over each joint, in one old paint, hung from a sloping edge: top and foot are lines of [u, y] from left to right, so a gable's foot may step or curve over a porch.
export function battenBoards(m, f, { top, foot, o = 0, look, wide = 0.16, vary = 0.26, seed = 1 }) {
  const u0 = top[0][0], u1 = top.at(-1)[0], hi = lineAt(top), lo = lineAt(foot), near = m.level > 2, n = Math.max(1, Math.round((u1 - u0) / (near ? wide : m.level > 1 ? 0.3 : 0.7))), w = (u1 - u0) / n;
  if (!near) { const cut = top.map((t) => t[0]), all = [...cut, ...Array.from({ length: n - 1 }, (_, i) => u0 + (i + 1) * w).filter((u) => cut.every((c) => Math.abs(c - u) > 0.27))].sort((p, q) => p - q); for (let i = 1; i < all.length; i++) for (const s of [1, -1]) { const c = all[i - 1], d = all[i], q = o + (s < 0 ? -0.02 : 0); m.flat(f, [[c, q, lo(c)], [d, q, lo(d)], [d, q, hi(d)], [c, q, hi(c)]], [0, s, 0], look); } return; } // from further off: no piece too narrow to be drawn
  for (let i = 0; i < n; i++) {
    const a = u0 + i * w, b = a + w, k = 1 - vary / 2 + vary * chance(seed + i * 3.7), p = [a, ...top.map((t) => t[0]).filter((u) => u > a + 1e-3 && u < b - 1e-3), b], skin = { ...look, color: look.color.map((v) => Math.min(255, v * k)) };
    for (let j = 1; j < p.length; j++) for (const s of [1, -1]) { const [c, d] = [p[j - 1], p[j]], q = o + (s < 0 ? -0.02 : 0); m.flat(f, [[c, q, lo(c)], [d, q, lo(d)], [d, q, hi(d)], [c, q, hi(c)]], [0, s, 0], skin); }
    if (!i || hi(a) - lo(a) < 0.05) continue; const e = 0.021, t = o + 0.02, y = Math.min(hi(a - e), hi(a + e)), v = { ...look, color: look.color.map((c) => Math.min(255, c * (k + 0.1))) };
    m.flat(f, [[a - e, t, lo(a)], [a + e, t, lo(a)], [a + e, t, y], [a - e, t, y]], [0, 1, 0], v); for (const s of [1, -1]) m.flat(f, [[a + s * e, o, lo(a)], [a + s * e, t, lo(a)], [a + s * e, t, y], [a + s * e, o, y]], [s, 0, 0], v);
  }
}

// Rough granite under many coats of white, for `wallFace` and its like: every stone still stands out, the joints filled with the same paint (P1254, P1226).
export const PAINTED_RUBBLE = { tones: hexes([0xecedea, 0xe5e7e4, 0xf1f2ef, 0xe8eae6]), look: of('coursed', 0xe4e5e2), mortar: of('render', 0xe1e3e0), skin: LAYER.render, high: [0.15, 0.36], long: [0.24, 0.85], split: 0.45, joint: 0.004, rag: 0.05, vary: 0.05, swell: 0.026, rough: 0.012 };

// Old rubble with no courses (`oldwall` with `lay: fitted`, or whatever else `how` says) on a wall that may stand at o; how.far: the one look it has from further off than the stones can be told apart.
export function rubbleFace(m, f, { o = 0, ...wall }, { far, ...how }, seed = 1) {
  const c = f.at(0, o, 0), g = new Frame(c[0], c[2], ...f.t); if (m.level > 2) oldwall(m, g, wall, { ...how, seed }); else m.wall(g, { ...wall, look: far });
}

// A very old wall whose big stones are where the photograph has them: stones [u0, u1, y0, y1, colour], each worn and flat faced; between and round them smaller ones, each fitted to the next. more: as for `oldwall` (hewn.js).
export function tracedWall(m, f, wall, stones, { seed = 1, cell = 0.06, pale = 0.2, ...more } = {}) {
  oldwall(m, f, wall, { seed, cell, pale, lay: fitted, size: [0.24, 0.15], joint: 0.03, ...more, skip: stones.map(([u0, u1, y0, y1]) => ({ u0: u0 - 0.02, u1: u1 + 0.02, y0: y0 - 0.015, y1: y1 + 0.015 })) }); if (m.level < 2) return;
  stones.forEach(([u0, u1, y0, y1, hex], i) => hewn(m, f, blunt(u0, u1, y0, y1, seed + i * 3.1), { color: lin(hex) }, { seed: seed + i * 1.7, pale: pale * (0.6 + chance(i * 2.3)), cell, grow: 0.008 }));
}

// Boards set upright edge to edge with a batten nailed over each joint (P456, P331), cut to the line `top` and round `holes`. wide: from joint to joint; tones: the boards' colours, pale: how much lighter the battens are.
export function boardAndBatten(m, f, { u0, u1, o = 0, y0, top, holes = [], tones = SILVER, look = BOARDS, wide = 0.25, batten = 0.055, thick = 0.028, pale = 1.06, seed = 1 }) {
  uprightBoards(m, f, { u0, u1, o, y0, top, holes, tones, look, wide, seed }); if (m.level < 2) return;
  const n = Math.max(1, Math.round((u1 - u0) / wide)), w = (u1 - u0) / n, roof = lineAt(top), h = batten / 2, P = o + thick + 0.018; // the boards behind are in the battens' shade
  for (let i = 0; i <= n; i++) {
    const c = Math.min(u1 - h, Math.max(u0 + h, u0 + i * w)), t = timber(f, tones[Math.floor(chance(seed + i * 2.9) * tones.length)], 'y', i * 0.37 + seed), skin = { ...t, color: t.color.map((v) => Math.min(255, v * pale * (0.92 + 0.16 * chance(seed + i * 7.3)))) }; let from = y0;
    for (const g of [...holes.filter((q) => q.u0 < c && q.u1 > c).sort((p, q) => p.y0 - q.y0), null]) { const a = g ? g.y0 : roof(c - h), b = g ? g.y0 : roof(c + h); if (Math.min(a, b) > from + 0.03) { m.flat(f, [[c - h, P, from], [c + h, P, from], [c + h, P, b], [c - h, P, a]], [0, 1, 0], skin); for (const [u, s, y] of [[c - h, -1, a], [c + h, 1, b]]) m.flat(f, [[u, o, from], [u, P, from], [u, P, y], [u, o, y]], [s, 0, 0], { ...skin, color: skin.color.map((v) => v * 0.8) }); } from = g ? g.y1 : 0; }
  }
}

// A barn or shed of upright boards under one ridge. ridge: [o, y]; front, back: { o: its wall, eave: [o, y] }; cover: { sheet: a look } for corrugated sheets or { slates: a kind, grown } for slates; walls: for front, back, left and right (the sides at u0 and u1) what is
// other than boards of `tones`: { look } painted or rendered, { tones, look } other boards, { look, sheets } upright corrugated sheets (settings of `sheetGable`; doors on them stand proud, as `railDoor`), holes (places in u, or in o for the sides), open: no wall there, and dark inside. verge, cap: the boards up the gables and along the ridge, null for a ridge drawn by something else (`rolledRidge`); fascia: the board under the eaves, one look or { front, back }; cover.lengths: [shares of the slope], where one length of sheets laps the next (P1018). lapped: settings of `lappedBoards`, for every other board laid over its neighbours.
export function boardedBarn(m, f, { u0, u1, ridge: [om, ym], front, back, foot, cover, walls = {}, tones = SILVER, look = BOARDS, wide = 0.16, verge = look, cap = verge, fascia = verge, over = 0.14, inside = of('render', 0x1c1a19), spout, lapped = false, seed = 1 }) {
  const near = m.level > 2, fine = m.level > 1, drop = (S) => (ym - S.eave[1]) / Math.abs(S.eave[0] - om), y = (o) => ym - 0.09 - drop(o > om ? front : back) * Math.abs(o - om), a = u0 - over, b = u1 + over;
  const wall = (g, s, place, w, k) => { const W = { ...place, holes: m.level > 0.5 ? flipped(s, w.holes ?? []) : [] }; if (w.open) return; if (w.sheets && !W.holes.length) sheetGable(m, g, { o: W.o, y0: W.y0, top: W.top }, w.look, { seed: seed + k, ...w.sheets }); else if (w.look && !w.tones) m.wall(g, { ...W, look: w.look }); else (lapped ? lappedBoards : uprightBoards)(m, g, { ...W, tones: w.tones ?? tones, look: w.look ?? look, wide, seed: seed + k, ...lapped }); };
  const R = f.back(0, 0), F = walls.front ?? {}, B = walls.back ?? {};
  wall(f, 1, { u0, u1, o: front.o, y0: foot, top: [[u0, y(front.o)], [u1, y(front.o)]] }, F, 1); wall(R, -1, { u0: -u1, u1: -u0, o: -back.o, y0: foot, top: [[-u1, y(back.o)], [-u0, y(back.o)]] }, B, 2);
  for (const [u, way, w] of [[u0, -1, walls.left ?? {}], [u1, 1, walls.right ?? {}]]) { const { g, s } = outward(f, u, way), line = [[back.o, y(back.o)], [om, y(om)], [front.o, y(front.o)]].map(([o, v]) => [s * o, v]).sort((p, q) => p[0] - q[0]); wall(g, s, { u0: line[0][0], u1: line[2][0], y0: foot, top: line }, w, 3 + way);
    const edge = [back.eave, [om, ym], front.eave].map(([o, v]) => [s * o, v + 0.035]).sort((p, q) => p[0] - q[0]), deep = m.level < 1 ? 0.28 : 0.2; for (let i = 1; i < 3; i++) { const [[p, h], [q, k]] = [edge[i - 1], edge[i]]; m.flat(g, [[p, over + 0.01, h], [q, over + 0.01, k], [q, over + 0.01, k - deep], [p, over + 0.01, h - deep]], [0, 1, 0], verge); m.flat(g, [[p, 0, h - deep], [q, 0, k - deep], [q, over + 0.01, k - deep], [p, over + 0.01, h - deep]], [0, 0, -1], verge); } }
  if (F.open || B.open || walls.left?.open || walls.right?.open) { m.box(f, u0 + 0.12, u1 - 0.12, back.o + 0.1, front.o - 0.1, foot, foot + 0.02, inside, { back: true }); for (const S of [front, back]) m.flat(f, [[u0, om, ym - 0.12], [u1, om, ym - 0.12], [u1, S.o, y(S.o) - 0.03], [u0, S.o, y(S.o) - 0.03]], [0, 0, -1], inside); const dark = { ...inside }; for (const [g, p, q, h] of [[f, u0, u1, back.o + 0.1], [R, -u1, -u0, -front.o + 0.1]]) if (!(g === f ? B.open : F.open)) m.wall(g, { u0: p, u1: q, o: h, y0: foot, top: [[p, y(g === f ? back.o : front.o) - 0.05], [q, y(g === f ? back.o : front.o) - 0.05]], look: dark }); for (const [u, way, w] of [[u0 + 0.12, 1, walls.left], [u1 - 0.12, -1, walls.right]]) if (!w?.open) { const { g, s } = outward(f, u, way), line = [[back.o, y(back.o) - 0.05], [om, y(om) - 0.05], [front.o, y(front.o) - 0.05]].map(([o, v]) => [s * o, v]).sort((p, q) => p[0] - q[0]); m.wall(g, { u0: line[0][0], u1: line[2][0], y0: foot, top: line, look: dark }); } }
  for (const [S, k] of [[front, 1], [back, 2]]) { const e = S.eave, way = Math.sign(e[0] - om), lip = fine ? -0.01 : 0.03; // from afar the sheets' own thin edge is not drawn
    if (cover.slates) { slatePitch(m, f, { u0: a, u1: b, top: [om, ym], foot: e, kind: cover.slates, ...(cover.grown && { grown: cover.grown }), seed: seed + k, wide: 0.3, gauge: 0.22, fascia: verge, spout: spout ?? verge, trough: Boolean(spout) }); continue; }
    const cuts = fine && cover.lengths ? [0, ...cover.lengths, 1] : [0, 1], along = (t, up) => [om + (e[0] - om) * t, ym + (e[1] - ym) * t + up], edge = S === front ? fascia.front ?? fascia : fascia.back ?? fascia;
    for (let i = 1; i < cuts.length; i++) { const P = along(cuts[i - 1] - (i > 1 ? 0.03 : 0), 0), Q = along(cuts[i], i < cuts.length - 1 ? 0.022 : 0); corrugated(m, f, { u0: a, u1: b, o0: P[0], y0: P[1], o1: Q[0], y1: Q[1] }, cover.sheet, { pitch: 0.15, deep: 0.028, seed: seed + k + i * 5 - 5, vary: 0.1, ...cover.waves });
      if (i > 1 && near) { const A = along(cuts[i - 1] - 0.01, 0.005), D = along(cuts[i - 1] + 0.006, 0.005); corrugated(m, f, { u0: a, u1: b, o0: A[0], y0: A[1], o1: D[0], y1: D[1] }, { ...cover.sheet, color: cover.sheet.color.map((v) => v * 0.45) }, { pitch: 0.15, deep: 0.028, vary: 0.1, ...cover.waves }); } } // the shadow under each lap
    m.flat(f, [[a, om, ym - 0.05], [b, om, ym - 0.05], [b, e[0], e[1] - 0.05], [a, e[0], e[1] - 0.05]], [0, 0, -1], verge); m.flat(f, [[a, e[0] - way * 0.02, e[1] - 0.17], [b, e[0] - way * 0.02, e[1] - 0.17], [b, e[0] - way * 0.02, e[1] + lip], [a, e[0] - way * 0.02, e[1] + lip]], [0, way, 0], edge); }
  if (fine && cap) for (const S of [front, back]) { const w = near ? 0.17 : 0.2, s = Math.sign(S.eave[0] - om); m.flat(f, [[a, om, ym + 0.075], [b, om, ym + 0.075], [b, om + s * w, ym + 0.065 - w * drop(S)], [a, om + s * w, ym + 0.065 - w * drop(S)]], [0, s * drop(S), 1], cap); }
}

// The dressed stones round openings, as `blocks` for `laidWall`: up each side of every hole big ones and small ones in turn, and one long one over it (P829, P1434). long: how far the big and the small ones reach into the wall; high: about how tall each is; over: the lintel's height, 0 for none; keep: [from, to] along the wall that no stone may pass.
export function jambStones(holes, { long: [far, short] = [0.5, 0.3], high = 0.42, over = 0.36, keep = [-1e9, 1e9] } = {}) {
  return holes.flatMap((h, j) => { const n = Math.max(1, Math.round((h.y1 - h.y0 + 0.1) / high)), e = (h.y1 - h.y0 + 0.1) / n, cut = (a, b, y, t) => (b < keep[0] + 0.12 || a > keep[1] - 0.12 ? [] : [[Math.max(a, keep[0]), Math.min(b, keep[1]), y, t]]);
    const near = (u) => Math.min(...holes.filter((q) => q !== h && q.y0 < h.y1 && q.y1 > h.y0).map((q) => Math.max(q.u0 - u, u - q.u1)).filter((d) => d > 0), 9) / 2; // not into the next hole's own
    const sides = Array.from({ length: n }, (_, i) => { const y = h.y0 - 0.1 + i * e, w = (k) => Math.min(near(k > 0 ? h.u1 : h.u0), (((i + j + (k > 0)) % 2 ? far : short) * (0.85 + 0.3 * chance(i * 3.1 + j * 7.7 + k)))); return [...cut(h.u0 - w(-1), h.u0 - 0.012, y + 0.008, y + e - 0.008), ...cut(h.u1 + 0.012, h.u1 + w(1), y + 0.008, y + e - 0.008)]; }).flat();
    return over ? [...sides, ...cut(h.u0 - 0.14, h.u1 + 0.16, h.y1 + 0.012, h.y1 + over)] : sides; });
}

const WING_RIDGE = of('slate', 0x6d675a);
// A wing behind a house: its ridge runs back at u = mid to o0, slates to both sides, a plain gable at its end. half: half its width; top, eave: heights; o0..o1: how far back it goes; end, side, other: the openings of its gable, of the wall on the side of more u and of the other, in the front's own u and o; slates: `slateSlope`'s kind; foot: its foundations.
export function backWing(m, f, { mid, half, top, eave, o0, o1, look, slates, end = [], side = [], other = [], foot, seed = 11, over: e = 0.14, trough = true, lip = 0.1 }) {
  const fall = (top - eave) / half, low = eave - e * fall, how = { kind: slates, trough, lip, seed, gold: lichen({ ridge: 0.2, all: 0.08 }) };
  for (const w of [1, -1]) crossSlope(m, f, mid, w, [0, top], [half + e, low], o0 - 0.1, o1, how); if (m.level > 1) m.mesh.bar(f.at(mid, o0 - 0.1, top + 0.05), f.at(mid, o1, top + 0.05), 0.09, WING_RIDGE, 6);
  wallRear(m, f, { u0: mid - half, u1: mid + half, o: o0, y0: foot, top: [[mid - half, eave], [mid, top], [mid + half, eave]], look, holes: end }); wallFlank(m, f, mid + half, 1, { o0, o1, y0: foot, top: eave, look, holes: side }); wallFlank(m, f, mid - half, -1, { o0, o1, y0: foot, top: eave, look, holes: other });
}

// A whole block under a gambrel roof: each side of it falls gently from the ridge to a knee and then steeply to the eave (beside Garrison Tower, P1685). Its ridge runs along u at o = mid, `top` high; knee, eave: [how far out from the ridge, y]; half: where its side walls stand;
// over: how far the slates stand out past each end; walls: front, back, left and right (the gables), by `laidWall`, with openings as on `gabledBlock`; slates: settings of `slated`; barge: { look, high } boards up the gables.
export function gambrelBlock(m, f, { u0, u1, mid = 0, top, knee, eave, half, foot, walls, over = [0, 0], slates, barge, crest: tiles, spout = BLACK, under = of('render', 0x33322f), seed = 1 }) {
  const a = u0 - over[0], b = u1 + over[1], low = eave[1] + ((knee[1] - eave[1]) * (eave[0] - half)) / (eave[0] - knee[0]) - 0.07, T = 0.07, line = [[-half, low], [-knee[0], knee[1] - T], [0, top - T], [knee[0], knee[1] - T], [half, low]];
  for (const s of [1, -1]) {
    const at = (p) => [mid + s * p[0], p[1]], R = at([0, top]), K = at(knee), E = at(eave), run = Math.hypot(eave[0] - knee[0], eave[1] - knee[1]), dip = [(eave[0] - knee[0]) / run, (knee[1] - eave[1]) / run]; // the upper slates lip over the lower ones at the knee
    slated(m, f, { left: () => a, right: () => b, top: R, foot: [K[0] + s * 0.06, K[1] - 0.025], ...slates, seed: seed + s }); slated(m, f, { left: () => a, right: () => b, top: [K[0] - s * 0.02, K[1] - 0.05], foot: E, ...slates, seed: seed + s * 3 });
    for (const [p, q, out] of [[R, K, [0, -s * 0.4, -1]], [K, E, [0, -s * dip[1], -dip[0]]]]) m.flat(f, [[a, p[0], p[1] - 0.05], [b, p[0], p[1] - 0.05], [b, q[0], q[1] - 0.05], [a, q[0], q[1] - 0.05]], out, under);
    m.flat(f, [[a, E[0], E[1] - 0.12], [b, E[0], E[1] - 0.12], [b, E[0], E[1] + 0.03], [a, E[0], E[1] + 0.03]], [0, s, 0], barge?.look ?? LINE); m.flat(f, [[a, mid + s * (half - 0.02), E[1] - 0.12], [b, mid + s * (half - 0.02), E[1] - 0.12], [b, E[0], E[1] - 0.12], [a, E[0], E[1] - 0.12]], [0, 0, -1], barge?.look ?? LINE);
    if (m.level > 1) { if (m.level > 2) gutter(m, f, a, b, E[0], E[1] - 0.02, spout, s); else m.box(f, a, b, Math.min(E[0], E[0] + s * 0.11), Math.max(E[0], E[0] + s * 0.11), E[1] - 0.09, E[1], spout, { under: true, back: true }); }
  }
  if (tiles && m.level > 1) { if (m.level > 2) ridge(m, f, a, b, mid, top + 0.05, (top - knee[1]) / knee[0], tiles, { r: 0.12, long: 0.42 }); else m.box(f, a, b, mid - 0.1, mid + 0.1, top, top + 0.07, tiles, { back: true }); }
  const W = f.back(0, 0); if (walls.front) laidWall(m, f, { u0, u1, o: mid + half, y0: foot, top: [[u0, low], [u1, low]] }, walls.front, 1, seed); if (walls.back) laidWall(m, W, { u0: -u1, u1: -u0, o: half - mid, y0: foot, top: [[-u1, low], [-u0, low]] }, walls.back, -1, seed + 3);
  for (const [u, way, w, out] of [[u0, -1, walls.left, over[0]], [u1, 1, walls.right, over[1]]]) { if (!w) continue; const { g, s } = outward(f, u, way), to = ([p, y]) => [s * mid + p, y]; laidWall(m, g, { u0: s * mid - half, u1: s * mid + half, y0: foot, top: line.map(to) }, w, s, seed + 7 * way);
    const { look, high } = barge ?? { look: w.verge ?? LINE, high: 0.08 }, edge = [[-eave[0], eave[1]], [-knee[0], knee[1]], [0, top], [knee[0], knee[1]], eave].map(to); for (let i = 1; i < edge.length; i++) { const [[p, h], [q, k]] = [edge[i - 1], edge[i]]; m.flat(g, [[p, out + 0.012, h + 0.02], [q, out + 0.012, k + 0.02], [q, out + 0.012, k - high], [p, out + 0.012, h - high]], [0, 1, 0], look); if (out > 0.02) m.flat(g, [[p, 0, h - high], [q, 0, k - high], [q, out + 0.012, k - high], [p, out + 0.012, h - high]], [0, 0, -1], look); } }
}

// A date stone let into a gable: smooth, its edge a little proud, with a pair of numerals cut in relief at its left (only 1 and 8 are drawn) and a shield with a band across beside them (the Masonic Hall, P1144).
export function shieldStone(m, f, { u0, u1, y0, y1, numerals = '', look = of('concrete', 0xaa9c84), edge = of('concrete', 0x8f826c), seed = 1 }) {
  if (m.level < 2) return; m.box(f, u0, u1, 0, 0.03, y0, y1, look, { under: true }); if (m.level < 3) return; const o = 0.034, H = (y1 - y0) * 0.5, c = (y0 + y1) / 2, r = 0.011, bar = (a, b) => m.mesh.bar(f.at(a[0], o, a[1]), f.at(b[0], o, b[1]), r, edge, 5), ring = (u, y, a, b) => { for (let i = 0; i < 12; i++) { const p = (k) => [u + a * Math.cos((k * Math.PI) / 6), y + b * Math.sin((k * Math.PI) / 6)]; bar(p(i), p(i + 1)); } };
  [...numerals].forEach((n, i) => { const u = u0 + 0.1 + i * 0.13; if (n === '1') { bar([u, c - H / 2], [u, c + H / 2]); bar([u - 0.035, c - H / 2], [u + 0.035, c - H / 2]); bar([u, c + H / 2], [u - 0.035, c + H / 2 - 0.04]); } else if (n === '8') { ring(u, c + H * 0.24, 0.036, H * 0.22); ring(u, c - H * 0.25, 0.044, H * 0.25); } });
  const s = (u0 + u1) / 2, w = 0.15, t = c + H * 0.62, k = c - H * 0.7, line = [[s - w, t], [s + w, t], [s + w, c], [s + w * 0.6, k + 0.06], [s, k], [s - w * 0.6, k + 0.06], [s - w, c]]; line.forEach((p, i) => bar(p, line[(i + 1) % line.length])); m.flat(f, line.map(([u, y]) => [u, o, y]), [0, 1, 0], { ...look, color: look.color.map((v) => v * (1.05 + 0.02 * chance(seed))) }); bar([s - w, c + 0.03], [s + w, c + 0.03]); bar([s - w, c - 0.015], [s + w, c - 0.015]);
}

// A moulded cornice along the head of a rendered front, stepping out as it rises, breaking forward over the pilasters and turning the corners (Lemon Hall, P1142): u0 to u1, y0 its underside, y1 its top; steps: [how far out, share of its height where that step begins], from below; breaks: [[u0, u1], ...], each `proud` further out; turn: how far it runs back along the sides; looks: one for each step where the weather has greyed some of them; cope: the look of its weathered top.
export function steppedCornice(m, f, { u0, u1, y0, y1, steps = [[0.08, 0], [0.2, 0.3], [0.3, 0.52], [0.42, 0.68]], breaks = [], proud = 0.12, turn = 0.4, look, looks = null, cope = look }) {
  const S = m.level > 1 ? steps : [[steps.at(-1)[0], 0.35]], H = y1 - y0, lay = (a, b, more) => S.forEach(([d, t], i) => { const top = y0 + H * (S[i + 1]?.[1] ?? 1), o = d + more; m.box(f, a - d, b + d, -turn, o, y0 + H * t, top, looks ? looks[i % looks.length] : look, { under: true, back: true }); });
  lay(u0, u1, 0); if (m.level > 0.5) for (const [a, b] of breaks) lay(a, b, proud); const d = S.at(-1)[0]; m.flat(f, [[u0 - d, d, y1 + 0.004], [u1 + d, d, y1 + 0.004], [u1 + d, -turn, y1 + 0.05], [u0 - d, -turn, y1 + 0.05]], [0, 0.1, 1], cope); if (m.level > 1) for (const [a, b] of breaks) m.flat(f, [[a - d, d + proud, y1 + 0.006], [b + d, d + proud, y1 + 0.006], [b + d, 0, y1 + 0.05], [a - d, 0, y1 + 0.05]], [0, 0.1, 1], cope);
}

const DRESSED = hexes([0x8f806b, 0x82745f, 0x9a8b76, 0x776a58, 0x8a7a64]);
const ofTone = (tones, n) => ({ layer: LAYER.concrete, color: tones[Math.floor(chance(n * 3.1) * tones.length)].map((v) => v * (0.86 + 0.24 * chance(n * 1.7))) });
// A broken face laid on a dressed stone, close to: a..b by y..z of frame g, its foot at o.
const brokenFace = (m, g, a, b, o, y, z, look, seed) => { if (m.level < 3 || b - a < 0.05) return; const [x, , w] = g.at(0, o, 0); hewn(m, new Frame(x, w, ...g.t), blunt(a, b, y, z, seed, 0.55), look, { seed, out: 0.024, rough: 2, pale: 0.05, grow: 0, cell: 0.095 }); };
// Dressed corner stones with broken faces, in even courses, long and short by turns, standing proud of both walls (the Town Hall, P465). The corner is at u on the face o = 0 of f, its front running `su` along, its side running back. high: a course; long, short: how far they reach; out: how proud.
export function rockQuoins(m, f, u, su, { y0, y1, high = 0.35, long = 0.66, short = 0.36, out = 0.045, tones = DRESSED, seed = 1 }) {
  if (m.level < 2) return; const n = Math.max(1, Math.round((y1 - y0) / high)), H = (y1 - y0) / n, { g, s } = outward(f, u, -su);
  for (let i = 0; i < n; i++) {
    const a = (i % 2 ? short : long) * (0.94 + 0.12 * chance(i * 3 + seed)), b = (i % 2 ? long : short) * (0.94 + 0.12 * chance(i * 7 + seed)), y = y0 + i * H + 0.005, z = y0 + (i + 1) * H - 0.005, look = ofTone(tones, i * 5.3 + seed), e = m.level > 2 ? out - 0.022 : out, p = u - su * e, q = u + su * a;
    block(m, f, Math.min(p, q), Math.max(p, q), -b, e, y, z, look, { c: 0.016, back: true });
    for (const [h, r, t] of [[f, p, q], [g, s * e, -s * b]]) brokenFace(m, h, Math.min(r, t) + 0.014, Math.max(r, t) - 0.014, e - 0.004, y + 0.014, z - 0.014, look, i * 3 + seed + (h === g ? 50 : 0));
  }
}

// A band of long stones with broken faces across a wall from u0 to u1 (a string course, or a plinth): y0 to y1, `out` proud of the wall at o = 0; long: [shortest, longest] stone.
export function rockCourse(m, f, u0, u1, y0, y1, { out = 0.07, long = [0.4, 0.95], tones = DRESSED, seed = 1, skip = [] } = {}) {
  const spans = []; let a = u0; for (const [p, q] of [...skip].sort((x, y) => x[0] - y[0])) { if (p > a) spans.push([a, p]); a = Math.max(a, q); } if (a < u1) spans.push([a, u1]);
  for (const [p, q] of spans) { if (m.level < 3) { m.box(f, p, q, -0.02, out, y0, y1, ofTone(tones, 1), { under: true }); continue; } for (let u = p, i = 0; u < q - 0.02; i++) { let w = long[0] + (long[1] - long[0]) * chance(i * 2.9 + seed + p); if (q - u - w < long[0] * 0.6) w = q - u; const look = ofTone(tones, i * 4.7 + seed); block(m, f, u + 0.003, u + w - 0.003, -0.02, out - 0.024, y0, y1, look, { c: 0.014 }); brokenFace(m, f, u + 0.016, u + w - 0.016, out - 0.028, y0 + 0.014, y1 - 0.014, look, i * 7 + seed * 3); u += w; } }
}

// A moulded cornice across a front from u0 to u1: a fillet, a sloping bed and a deep upper slab, `out` proud at its top, lichen on what the rain reaches. It returns a little round both ends.
export function stoneCornice(m, f, u0, u1, y0, y1, { out = 0.3, look = of('concrete', 0x8c7e69), grown = of('concrete', 0x9a906f), seed = 1 } = {}) {
  const h = y1 - y0, a = y0 + h * 0.28, b = y0 + h * 0.56, c = y0 + h * 0.9, in1 = out * 0.3;
  m.box(f, u0, u1, 0, in1, y0, a, look, { under: true }); m.flat(f, [[u0, in1, a], [u1, in1, a], [u1, out * 0.9, b], [u0, out * 0.9, b]], [0, 1, -1], look); for (const [s, u] of [[-1, u0], [1, u1]]) m.flat(f, [[u, 0, a], [u, in1, a], [u, out * 0.9, b], [u, 0, b]], [s, 0, 0], look);
  const n = m.level > 2 ? Math.max(1, Math.round((u1 - u0) / 1.15)) : 1; for (let i = 0; i < n; i++) { const p = u0 + ((u1 - u0) * i) / n, q = u0 + ((u1 - u0) * (i + 1)) / n, t = n > 1 ? 0.9 + 0.16 * chance(i * 5.3 + seed) : 1; block(m, f, p + 0.002, q - 0.002, 0, out, b, c, { ...look, color: look.color.map((v) => v * t) }, { c: 0.014, back: true }); }
  m.flat(f, [[u0, out, c - 0.002], [u1, out, c - 0.002], [u1, 0, y1], [u0, 0, y1]], [0, 0.3, 1], grown);
}

// Tawny granite of every size laid in mortar with no courses, some of it rusty: the Sea Garden's own, for `worn` of `laidWall`, `terraceWall` and `stoneStorey` (Abalone, P1215).
export const TAWNY_RUBBLE = { tones: [0xb39e82, 0xa58f74, 0xbda98c, 0x98846b, 0xb19170, 0xa69a86, 0xc0af94, 0xa37d58, 0x938571, 0xb7a486].map(lin), mortar: of('concrete', 0xa49070), far: of('rubble', 0xa8947a), lay: fitted, size: [0.36, 0.25], big: 0.26, small: 0.34, joint: 0.032, pale: 0.16, cell: 0.075 };
// The same, greyer, a stone here and there rusty (Lobster and Oyster, P1259, P1280).
export const FAWN_RUBBLE = { ...TAWNY_RUBBLE, tones: [0xb0a594, 0xa29888, 0xbdb3a3, 0x968d80, 0xb3a08a, 0xa8a297, 0xc4bcae, 0xa98d70, 0x918a80, 0xb6aa98].map(lin), mortar: of('concrete', 0xa39885), far: of('rubble', 0xa99f90) };
// The lower storey of a wing that runs out from a house, `way` along o: walls of stone that stand proud of the walls over them, under a ledge of slate that falls outward (Lobster and Oyster, P1259, P1280).
// half: of its width at its foot; step: how far the wall over it stands in; to: its end, at its foot; y1: the stone's top, where the ledge's edge is; y2: where the ledge meets the wall over it; walls: { low, high, end }, each what `laidWall` takes, its holes in o, o and u.
export function stoneStorey(m, f, { way, mid, half, from, to, y0, y1, y2, step = 0.15, lip = 0.12, ledge = of('slate', 0x7f8886), walls, seed = 1 }) {
  const g = way > 0 ? f.across(mid, 0, -1) : f.across(mid, 0, 1), W = g.back(0, 0), U = (o) => way * o, a = U(from), b = U(to), turn = (w, to2) => w && { ...w, holes: (w.holes ?? []).map((h) => ({ ...h, u0: Math.min(to2(h.u0), to2(h.u1)), u1: Math.max(to2(h.u0), to2(h.u1)) })) }, line = (p, q) => [[p, y1], [q, y1]], [front, back] = way > 0 ? [walls.low, walls.high] : [walls.high, walls.low];
  if (front) laidWall(m, g, { u0: a, u1: b, o: half, y0, top: line(a, b) }, turn(front, U), 1, seed); if (back) laidWall(m, W, { u0: -b, u1: -a, o: half, y0, top: line(-b, -a) }, turn(back, U), -1, seed + 3);
  if (walls.end) laidWall(m, g.across(b, 0, 1), { u0: -half, u1: half, y0, top: line(-half, half) }, turn(walls.end, (u) => (way > 0 ? u - mid : mid - u)), 1, seed + 7);
  const i = half - step, e = half + lip, B = b + lip, I = b - step, S = m.level > 2 ? 0.02 : 0; for (const s of [1, -1]) { m.flat(g, [[a, s * i, y2], [I, s * i, y2], [B, s * e, y1 + S], [a, s * e, y1 + S]], [0, s * (y2 - y1), e - i], ledge); if (m.level > 1) m.flat(g, [[a, s * e, y1 - 0.01], [B, s * e, y1 - 0.01], [B, s * e, y1 + S], [a, s * e, y1 + S]], [0, s, 0], ledge); m.flat(g, [[a, s * half, y1 - 0.01], [b, s * half, y1 - 0.01], [B, s * e, y1 - 0.01], [a, s * e, y1 - 0.01]], [0, 0, -1], ledge); }
  m.flat(g, [[I, -i, y2], [I, i, y2], [B, e, y1 + S], [B, -e, y1 + S]], [y2 - y1, 0, e - i], ledge); m.flat(g, [[b, -half, y1 - 0.01], [b, half, y1 - 0.01], [B, e, y1 - 0.01], [B, -e, y1 - 0.01]], [0, 0, -1], ledge); if (m.level > 1) m.flat(g, [[B, -e, y1 - 0.01], [B, e, y1 - 0.01], [B, e, y1 + S], [B, -e, y1 + S]], [1, 0, 0], ledge);
}

// The gable of a shed closed with upright corrugated sheets, cut to the roof (the shed by the cafe on Porthcressa, P1151). top: its line of [u, y] from left to right; pitch: one wave's width; streaks: how much one wave differs from the next. One flat sheet from further off.
export function sheetGable(m, g, { o = 0, y0, top }, look, { pitch = 0.146, deep = 0.045, streaks = 0.3, seed = 1 } = {}) {
  // a roof that comes down below y0 cuts the sheets off at their foot
  top = top.flatMap(([u, y], i) => { const [p, q] = top[i ? i - 1 : 1], foot = [u + ((p - u) * (y0 + 0.01 - y)) / (q - y || 1), y0 + 0.01]; return y > y0 ? [[u, y]] : q > y0 ? [foot] : []; });
  const u0 = top[0][0], u1 = top.at(-1)[0], at = lineAt(top); if (m.level < 3) { m.wall(g, { u0, u1, o, y0, top, look }); return; }
  const n = Math.round((u1 - u0) / pitch), w = (u1 - u0) / n; for (let i = 0; i < n; i++) { const a = u0 + i * w, tone = 1 - streaks / 2 + streaks * chance(i * 3.7 + seed), paint = { ...look, color: look.color.map((v) => Math.min(255, v * tone)) }; for (let k = 0; k < 6; k++) { const p = a + (k * w) / 6, q = a + ((k + 1) * w) / 6, h = (t) => o + (deep / 2) * (1 - Math.cos(t * 6.2832)); m.flat(g, [[p, h(k / 6), y0], [q, h((k + 1) / 6), y0], [q, h((k + 1) / 6), at(q)], [p, h(k / 6), at(p)]], [-Math.sin(((k + 0.5) / 6) * 6.2832) * 0.9, 1, 0], paint); } }
}

// The same gable with openings left in it for doors (the white shed on Tresco's farm, P1260): holes: [{ u0, u1, y0, y1 }], not overlapping along u, each from y0 or the foot up to y1; the sheets stand beside and over them.
export function piercedGable(m, g, { o = 0, y0, top, holes = [] }, look, how = {}) {
  const at = lineAt(top), cut = (a, b, foot) => { if (b - a > 0.05) sheetGable(m, g, { o, y0: foot, top: [[a, at(a)], ...top.filter(([u]) => u > a + 0.02 && u < b - 0.02), [b, at(b)]] }, look, { ...how, seed: (how.seed ?? 1) + a }); };
  let u = top[0][0]; for (const h of holes.toSorted((p, q) => p.u0 - q.u0)) { cut(u, h.u0, y0); cut(h.u0, h.u1, h.y1); if (h.y0 > y0 + 0.05) m.wall(g, { u0: h.u0, u1: h.u1, o, y0, top: [[h.u0, h.y0], [h.u1, h.y0]], look }); u = h.u1; } cut(u, top.at(-1)[0], y0);
}

const RAILSTEEL = of('sheet', 0x6b7076);
// A big sliding door of ribbed sheets on the face of a shed (the sheds on Porthmellon estate, P84; judged, they are seen from the air only): its leaves hang side by side from a steel rail that runs on past them, each in a frame of flat steel. u0..u1, y0..y1: the leaves; o: the wall's face; leaves: how many; way: the side to which the rail runs on, 1 to more u, 0 for neither; look: the sheets' paint; trim: the frame's.
export function railDoor(m, f, { u0, u1, y0, y1, o = 0, leaves = 2, way = 1, look = of('sheet', 0x59616a), trim = look, rail = RAILSTEEL, pitch = 0.2, seed = 1 }) {
  if (m.level < 1) return; const w = (u1 - u0) / leaves, d = o + 0.06; if (m.level < 2) { m.box(f, u0, u1, o, d + 0.03, y0, y1, look, { under: true }); return; }
  m.box(f, u0 - (way < 0 ? w : 0.1), u1 + (way > 0 ? w : 0.1), o, d + 0.07, y1 + 0.02, y1 + 0.14, rail, { under: true });
  for (let i = 0; i < leaves; i++) { const a = u0 + i * w, b = a + w - 0.02, q = d + (i % 2) * 0.03, e = 0.07; m.box(f, a, b, o, q, y0, y1, look, { under: true }); sheetGable(m, f, { o: q + 0.002, y0: y0 + e, top: [[a + e, y1 - e], [b - e, y1 - e]] }, look, { pitch, deep: 0.03, streaks: 0.1, seed: seed + i * 7 });
    for (const [p, r, h, k] of [[a, a + e, y0, y1], [b - e, b, y0, y1], [a + e, b - e, y0, y0 + e], [a + e, b - e, y1 - e, y1]]) m.box(f, p, r, q, q + 0.036, h, k, trim, { under: true }); }
}

const ESTATE_SHEET = of('concrete', 0x8b8884), ESTATE_LIGHT = gloss(0xd3d8d8, 'grey', 130), ESTATE_BOARD = of('boards', 0x5a5853);
// A gabled shed under wavy cement sheets, as stand side by side on a working estate (Porthmellon, P84, P1154): its ridge runs along u at [o, y]. front, back: { o: its wall, eave: [o, y] }; foot: of the walls. walls: front, back, left and right (the gables), each either { sheet: a look, streaks, bands } for upright wavy sheets (bands: old ones of several colours side by side, [metres wide, colour], over and over from the left) or a wall as `laidWall` takes it, its holes in u or, on a gable, in o; left out where another building stands.
// sheet: the roof's look, or { front, back }, each a look or a list of looks, one for each length of sheets from the ridge down; lengths: the shares of the slope where one length of sheets laps the next; lights: clear sheets let into the roof, { side: 1 for the front or -1, u0, u1, from, to }, metres out from the ridge; caps: stretches of ridge in another look, [u0, u1, look]; over: how far the sheets stand out past each gable; golden: lichen up the verges, { left, right } from which share of the slope down; spout: gutters.
export function sheetShed(m, f, { u0, u1, ridge: [om, ym], front, back, foot, walls = {}, sheet = ESTATE_SHEET, lengths = [0.52], waves = {}, lights = [], light = ESTATE_LIGHT, ridgeLook, caps = [], over = 0.16, golden = {}, verge = ESTATE_BOARD, spout = null, seed = 1 }) {
  const fall = (S) => (ym - S.eave[1]) / Math.abs(S.eave[0] - om), head = (o) => ym - 0.07 - fall(o > om ? front : back) * Math.abs(o - om), a = u0 - over, b = u1 + over, pitch = 0.146, [F, B] = sheet.front ? [sheet.front, sheet.back] : [sheet, sheet], W = f.back(0, 0), fine = m.level > 1, crest = ridgeLook ?? (Array.isArray(F) ? F[0] : F);
  const wall = (g, s, place, w, k) => {
    if (!w.sheet) { laidWall(m, g, place, w, s, seed + k); return; } const how = { streaks: w.streaks ?? 0.25, seed: seed + k }; if (!w.bands) { sheetGable(m, g, place, w.sheet, how); return; }
    const at = lineAt(place.top), end = place.top.at(-1)[0]; let p = place.top[0][0]; for (let i = 0; p < end - 0.01; i++) { const [wide, color] = w.bands[i % w.bands.length], q = end - p - wide < 0.3 ? end : p + wide; sheetGable(m, g, { ...place, top: [[p, at(p)], ...place.top.filter(([u]) => u > p + 0.02 && u < q - 0.02), [q, at(q)]] }, { ...w.sheet, color: lin(color) }, how); p = q; }
  };
  if (walls.front) wall(f, 1, { u0, u1, o: front.o, y0: walls.front.foot ?? foot, top: [[u0, head(front.o)], [u1, head(front.o)]] }, walls.front, 1); if (walls.back) wall(W, -1, { u0: -u1, u1: -u0, o: -back.o, y0: walls.back.foot ?? foot, top: [[-u1, head(back.o)], [-u0, head(back.o)]] }, walls.back, 2);
  for (const [u, way, w] of [[u0, -1, walls.left], [u1, 1, walls.right]]) if (w) { const { g, s } = outward(f, u, way), line = [back.o, om, front.o].map((o) => [s * o, head(o)]).sort((p, q) => p[0] - q[0]); wall(g, s, { u0: line[0][0], u1: line[2][0], y0: w.foot ?? foot, top: line }, w, 4 + way); }
  for (const [S, look, k] of [[front, F, 1], [back, B, 2]]) {
    const [e, v] = S.eave, way = Math.sign(e - om), at = (t, up = 0) => [om + (e - om) * t, ym + (v - ym) * t + up], rows = Array.isArray(look) ? look : [look], skin = (i) => rows[Math.min(i, rows.length - 1)], cuts = fine || rows.length > 1 ? [0, ...lengths, 1] : [0, 1];
    for (let i = 1; i < cuts.length; i++) { const P = at(cuts[i - 1] - (i > 1 ? 0.02 : 0)), Q = at(cuts[i], i < cuts.length - 1 ? 0.022 : 0); corrugated(m, f, { u0: a, u1: b, o0: P[0], y0: P[1], o1: Q[0], y1: Q[1] }, skin(i - 1), { pitch, deep: 0.04, seed: seed + k * 3 + i * 7, vary: 0.14, hollow: 0.22, ...waves }); }
    m.flat(f, [[a, om, ym - 0.05], [b, om, ym - 0.05], [b, e, v - 0.05], [a, e, v - 0.05]], [0, -way * fall(S), -1], verge);
    const low = head(S.o) + 0.03; m.box(f, u0, u1, Math.min(S.o, S.o + way * 0.05), Math.max(S.o, S.o + way * 0.05), low - (m.level < 1 ? 0.3 : 0.16), low, verge, { under: true }); // the board under the eave, against the wall
    if (spout && fine) gutter(m, f, a, b, e, v - 0.03, spout, way);
    for (const [u, side, from] of [[a, -1, golden.left], [b, 1, golden.right]]) sheetVerge(m, f, u, side, [om, ym], [e, v], { look: skin(0), from: from ?? 1.2, seed: seed + side });
    for (const l of lights.filter((q) => q.side === way)) { const t = (d) => at(d / Math.abs(e - om)); milkyStrip(m, f, { u0: l.u0, u1: l.u1, top: t(l.from), foot: t(l.to), look: l.look ?? light, lift: fine ? 0.05 : 0.1, pitch }); }
  }
  const cuts = caps.length ? [] : [[a, b, crest]]; let u = a; if (caps.length) { for (const [p, q, l] of caps) { if (p > u + 0.05) cuts.push([u, p, crest]); cuts.push([p, q, l]); u = q; } if (b > u + 0.05) cuts.push([u, b, crest]); }
  for (const [p, q, l] of cuts) rolledRidge(m, f, p, q, om, ym, (fall(front) + fall(back)) / 2, l, { pitch, wide: 0.24, seed });
}

// The inside of a shed or store whose front stands open (the red-roofed store at Porthmellon, P1632): its floor, its walls and its ceiling seen from within, all in one dark look unless `floor` or `walls` say otherwise. u0..u1 by o0..o1, from the floor y0 up to y1; open: the side left out, 'front' at o1 or 'back' at o0.
export function darkRoom(m, f, { u0, u1, o0, o1, y0, y1, open = 'front', look = of('render', 0x211f1c), walls = look, floor = look }) {
  const [e, n] = open === 'front' ? [o0, 1] : [o1, -1]; m.flat(f, [[u0, e, y0], [u1, e, y0], [u1, e, y1], [u0, e, y1]], [0, n, 0], walls);
  for (const [u, s] of [[u0, 1], [u1, -1]]) m.flat(f, [[u, o0, y0], [u, o1, y0], [u, o1, y1], [u, o0, y1]], [s, 0, 0], walls); for (const [y, s, l] of [[y0, 1, floor], [y1, -1, look]]) m.flat(f, [[u0, o0, y], [u1, o0, y], [u1, o1, y], [u0, o1, y]], [0, 0, s], l);
}

// A crack run through old render, with a stain either side of it: line of [u, y] from top to foot. Close to only.
export function wallCrack(m, f, line, { o = 0, wide = 0.012, look = of('render', 0x4d4a46), stain = null } = {}) {
  if (m.level < 3) return; for (let i = 1; i < line.length; i++) { const [a, p] = line[i - 1], [b, q] = line[i]; for (const [w, d, l] of [...(stain ? [[wide * 5, 0.003, stain]] : []), [wide, 0.005, look]]) m.flat(f, [[b - w / 2, o + d, q], [b + w / 2, o + d, q], [a + w / 2, o + d, p], [a - w / 2, o + d, p]], [0, 1, 0], l); }
}

const LIMED = of('render', 0xe9e9e6);
// Stones of a rubble wall that stand proud of its white render and are painted with it (the old Bryher Stores, P1676, P270): list [u, y, wide, high] their middles on a wall at o; out: how far they stand out. Close to only.
export function proudStones(m, f, list, { o = 0, out = 0.055, look = LIMED, seed = 1 } = {}) {
  if (m.level < 2) return; const n = m.level > 2 ? 9 : 5;
  list.forEach(([u, y, w, h], i) => {
    const s = seed + i * 5.7, ring = (k, p, up) => Array.from({ length: n }, (_, j) => { const a = (j / n) * 6.2832, r = 0.86 + 0.28 * chance(s + j * 1.9), q = (v) => Math.sign(v) * Math.abs(v) ** 0.7; return [u + (w / 2) * k * r * q(Math.cos(a)), o + p, y + up + (h / 2) * k * r * q(Math.sin(a))]; });
    const d = out * (0.7 + 0.6 * chance(s)), A = ring(1, 0, 0), B = ring(0.82, d * 0.75, h * 0.04), C = ring(0.5, d, h * 0.08), skin = tint(look, s, 0.08);
    for (let j = 0; j < n; j++) { const k = (j + 1) % n, a = ((j + 0.5) / n) * 6.2832, c = Math.cos(a), t = Math.sin(a); m.flat(f, [A[j], A[k], B[k], B[j]], [c, 0.3, t], skin); m.flat(f, [B[j], B[k], C[k], C[j]], [c * 0.5, 1, t * 0.5], skin); } m.flat(f, C, [0, 1, 0], skin);
  });
}

const BARE_BLOCKS = [0x8d8a80, 0x868379, 0x959286, 0x7f7c73, 0x8a8880];
// A wall of bare concrete blocks in courses, the joints half way over each other, one block a little darker than the next (Pelistry, P1068). As `laidWall` takes its wall; holes in the wall's own u; size: a block with its joint.
export function blockwork(m, g, { u0, u1, o = 0, y0, top, holes = [] }, { tones = BARE_BLOCKS, mortar = 0xa19d90, size = [0.45, 0.225], look = of('concrete', 0x8a877d), seed = 1 } = {}) {
  const near = m.level > 2; m.wall(g, { u0, u1, o, y0, top, holes, look: near ? of('concrete', mortar) : look }); if (!near) return;
  const roof = lineAt(top), high = Math.max(...top.map((t) => t[1])), [w, h] = size, J = 0.005, P = o + 0.006;
  for (let y = y0, j = 0; y < high; y += h, j++) for (let u = u0 - (j % 2 ? w / 2 : 0), i = 0; u < u1; u += w, i++) {
    const s = seed + j * 23.7 + i * 7.1, c = tones[Math.floor(chance(s) * tones.length)], k = 0.9 + 0.2 * chance(s + 1), look2 = { ...of('concrete', c) }; look2.color = look2.color.map((v) => v * k);
    let parts = [[Math.max(u0, u) + J, Math.min(u1, u + w) - J, y + J, y + h - J]];
    for (const q of holes) parts = parts.flatMap(([a, b, p, r]) => (q.u1 <= a || q.u0 >= b || q.y1 <= p || q.y0 >= r ? [[a, b, p, r]] : [[a, q.u0, p, r], [q.u1, b, p, r], [Math.max(a, q.u0), Math.min(b, q.u1), p, q.y0], [Math.max(a, q.u0), Math.min(b, q.u1), q.y1, r]]));
    for (const [a, b, p, r] of parts) { if (b - a < 0.02 || r - p < 0.02) continue; const ra = Math.min(r, roof(a)), rb = Math.min(r, roof(b)); if (Math.min(ra, rb) < p + 0.02) continue; m.flat(g, [[a, P, p], [b, P, p], [b, P, rb], [a, P, ra]], [0, 1, 0], look2); }
  }
}

// Old render that the damp sea air has marked: soft grey-black blotches and speckle, no edges to them, thicker low down and under the eave (P558). Its wall as `laidWall` has it; marks: the colours of the marks; much: how much of it they take, 0 to 1; cell: metres from one colour to the next; dash: how far the pebbles of a dashed wall stand out of it, 0 for a smooth one (Seaspray, Tresco, P1304: cell 0.09, dash 0.016).
export function stainedRender(m, g, { u0, u1, o = 0, y0, top, holes = [] }, { look, marks = [0x6f6b60, 0x7d786a, 0x5f5c53], much = 0.35, cell = 0.09, dash = 0, seed = 1 } = {}) {
  const roof = lineAt(top), y1 = Math.max(...top.map((t) => t[1])), M = marks.map(lin), cuts = (a, b, more) => { const n = Math.max(1, Math.round((b - a) / cell)), l = [...Array.from({ length: n + 1 }, (_, i) => a + ((b - a) * i) / n), ...more.filter((v) => v > a && v < b)].sort((p, q) => p - q); return l.filter((v, i) => !i || v - l[i - 1] > 1e-4); }, U = cuts(u0, u1, [...holes.flatMap((h) => [h.u0, h.u1]), ...top.map((t) => t[0])]), Y = cuts(y0, y1, holes.flatMap((h) => [h.y0, h.y1]));
  const r = (i, j, s) => { const v = Math.sin(i * 12.9898 + j * 78.233 + (s + seed) * 37.7) * 43758.5453; return v - Math.floor(v); }, soft = (x, y, s) => { const i = Math.floor(x), j = Math.floor(y), a = x - i, b = y - j, p = a * a * (3 - 2 * a), q = b * b * (3 - 2 * b); return (r(i, j, s) * (1 - p) + r(i + 1, j, s) * p) * (1 - q) + (r(i, j + 1, s) * (1 - p) + r(i + 1, j + 1, s) * p) * q; };
  const paint = (u, y) => { const broad = soft(u * 0.9, y * 0.7, 1), mid = soft(u * 4.3, y * 3.1, 2), fine = soft(u * 8.5, y * 7, 3), edge = 0.16 * Math.max(0, 1 - (y - y0) / 1.8) + 0.1 * Math.max(0, 1 - (roof(u) - y) / 0.5), t = Math.max(0, Math.min(1, (broad * 0.4 + mid * 0.3 + fine * 0.52 + edge - (0.98 - much * 0.75)) * 2.4)) * 0.62, c = M[Math.floor(soft(u * 1.7, y * 1.7, 5) * M.length * 0.999)], d = 0.97 + 0.06 * soft(u * 5, y * 5, 7); return look.color.map((v, k) => (v + (c[k] - v) * t) * d); };
  for (let i = 1; i < U.length; i++) for (let j = 1; j < Y.length; j++) {
    const a = U[i - 1], b = U[i], p = Y[j - 1], q = Y[j], ra = roof(a + 1e-6), rb = roof(b - 1e-6), x = (a + b) / 2, z = (p + q) / 2; if (p >= Math.max(ra, rb) - 1e-4 || holes.some((h) => x > h.u0 && x < h.u1 && z > h.y0 && z < h.y1)) continue;
    const P = [[a, Math.min(p, ra)], [b, Math.min(p, rb)], [b, Math.min(q, rb)], [a, Math.min(q, ra)]].filter((v, k, l) => { const w = l[(k + 3) % 4]; return Math.hypot(v[0] - w[0], v[1] - w[1]) > 1e-4; }); if (P.length < 3) continue; const pts = P.map(([u, y]) => [u, o, y]), tone = new Map(pts.map((v) => [g.at(...v).join(), paint(v[0], v[2])])); if (!dash) { m.flat(g, pts, [0, 1, 0], { ...look, whole: true, color: (w) => tone.get(w.join()) }); continue; }
    const out = pts.map(([u, , y]) => [u, o + dash * r(Math.round(u * 977), Math.round(y * 991), 11), y]); for (let k = 2; k < out.length; k++) { const [A, B, C] = [out[0], out[k - 1], out[k]], [d, e] = [B, C].map((v) => v.map((w, n) => w - A[n])), n = [d[1] * e[2] - d[2] * e[1], d[2] * e[0] - d[0] * e[2], d[0] * e[1] - d[1] * e[0]], f = n[1] < 0 ? -1 : 1; out.forEach((v, c) => tone.set(g.at(...v).join(), paint(pts[c][0], pts[c][2]))); m.flat(g, [A, B, C], n.map((v) => v * f), { ...look, whole: true, color: (w) => tone.get(w.join()) }); }
  }
  for (const h of holes) m.opening(g, o, h, look);
}

// Boards nailed on a slant across a door or a panel, as on the sliding doors of a shed (Garabeara, P1671), cut to its edges: u0 to u1 and y0 to y1 on a wall at o. way: 1 where they climb to the right, -1 to the left; wide: a board's width; slope: how steeply; tones: their colours.
export function slantedBoards(m, f, { u0, u1, o = 0, y0, y1, way = 1, wide = 0.16, slope = 1, tones = SILVER, look = BOARDS, seed = 1 }) {
  m.flat(f, [[u0, o, y0], [u1, o, y0], [u1, o, y1], [u0, o, y1]], [0, 1, 0], m.level > 2 ? GAP : look); if (m.level < 3) return;
  const L = Math.hypot(1, slope), run = wide * L, from = way > 0 ? y0 - slope * (u1 - u0) : y0, n = Math.ceil((y1 - y0 + slope * (u1 - u0)) / run), cut = (p, k, v, s) => { const out = []; p.forEach((a, i) => { const b = p[(i + 1) % p.length], x = s * (a[k] - v), y = s * (b[k] - v); if (x <= 0) out.push(a); if (x < 0 !== y < 0 && x !== y) { const t = x / (x - y); out.push([a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t]); } }); return out; };
  for (let i = 0; i < n; i++) { const c = from + i * run, at = (u, y) => [u, y + (way > 0 ? slope * (u - u0) : slope * (u1 - u))], q = cut(cut([at(u0, c + 0.006), at(u1, c + 0.006), at(u1, c + run - 0.006), at(u0, c + run - 0.006)], 1, y0, -1), 1, y1, 1); if (q.length < 3) continue; const t = timber(f, tones[Math.floor(chance(seed + i * 3.7) * tones.length)], 'u', seed + i * 0.41), k = 0.86 + 0.26 * chance(seed + i * 5.1); m.flat(f, q.map(([u, y]) => [u, o + 0.014 + 0.005 * chance(seed + i), y]), [0, 1, 0], { ...t, color: t.color.map((v) => v * k) }); }
}

// A flat-roofed block whose walls are made by `laidWall` (Newman House's wings, P462, P450): u0..u1 by o0..o1, from y0 to `top`, a dark board round its edge and a lid of felt. walls: { front, back, left, right }, each what `laidWall` takes, its holes in u, u, o and o; left out where another wall hides it.
// edge: the board's look, high: how deep it is; up: how far its top stands over the walls.
export function laidBox(m, f, { u0, u1, o0, o1, y0, top, walls, edge = gloss(0x2c2d2e, 'black'), high = 0.16, lid = of('concrete', 0x8f8a7e), seed = 1 }) {
  const level = (a, b) => [[a, top], [b, top]], e = 0.09;
  if (walls.front) laidWall(m, f, { u0, u1, o: o1, y0, top: level(u0, u1) }, walls.front, 1, seed); if (walls.back) laidWall(m, f.back(0, 0), { u0: -u1, u1: -u0, o: -o0, y0, top: level(-u1, -u0) }, walls.back, -1, seed + 3);
  for (const [u, way, w] of [[u0, -1, walls.left], [u1, 1, walls.right]]) if (w) { const { g, s } = outward(f, u, way), [a, b] = [s * o0, s * o1].sort((p, q) => p - q); laidWall(m, g, { u0: a, u1: b, y0, top: level(a, b) }, w, s, seed + 7 * way); }
  m.box(f, u0 - e, u1 + e, o0 - e, o1 + e, top - high * 0.4, top + high * 0.6, edge, { under: true, back: true }); m.flat(f, [[u0 - 0.03, o0 - 0.03, top + high * 0.6 + 0.006], [u1 + 0.03, o0 - 0.03, top + high * 0.6 + 0.006], [u1 + 0.03, o1 + 0.03, top + high * 0.6 + 0.006], [u0 - 0.03, o1 + 0.03, top + high * 0.6 + 0.006]], [0, 0, 1], lid);
}

// A dormer hung with slates under one slope of slates that runs up into the big roof (behind the church, P466, P124): f looks out of it. Its face stands at o from u0 to u1, y0 up to y1; slope: how far the big roof climbs for each metre back, rise: how far its own does; the two meet behind. holes: its windows; board: the white board under its slates; slates: settings of `slated`; hung: [size of a hung slate, their far look]; cut: where a cheek's slates end below, if not at y0.
export function slateFacedDormer(m, f, { u0, u1, o, y0, y1, slope, rise = 0.4, holes = [], slates, board = gloss(0xf1f2f1), size = [0.3, 0.19], tones = SLATES, hung = HUNG, over = 0.1, lip = 0.12, high = 0.17, seed = 1 }) {
  if (m.level < 2) { high = Math.max(high, 0.27); lip = Math.max(lip, 0.27); } // or from afar its edge is too thin to be drawn
  const back = (y1 - y0) / (slope - rise), yb = y1 + rise * back, p = o + lip, tip = y1 - rise * lip, hang = { size, uneven: 0.12, tones, hung }, n = [0, rise, 1];
  hungSlates(m, new Frame(...xz(f, 0, o), ...f.t), { ...hang, u0, u1, y0, y1, holes: m.level > 0.5 ? holes : [], seed });
  for (const [u, s] of [[u0, -1], [u1, 1]]) {
    const { g, s: w } = outward(f, u, s), a = w * o, b = w * (o - back), line = a < b ? [[a, y1], [b, yb]] : [[b, yb], [a, y1]]; hungSlates(m, g, { ...hang, u0: line[0][0], u1: line[1][0], y0, y1: yb, under: line, holes: [], seed: seed + 5 + s });
  }
  const a = u0 - over, b = u1 + over; if (m.level > 2 && slates) slated(m, f, { left: () => a, right: () => b, top: [o - back, yb + 0.03], foot: [p, tip + 0.03], ...slates, seed }); m.flat(f, [[a, p, tip], [b, p, tip], [b, o - back - 0.1, yb + 0.02], [a, o - back - 0.1, yb + 0.02]], n, hung); m.flat(f, [[a, p, tip - 0.05], [b, p, tip - 0.05], [b, o - back, yb - 0.05], [a, o - back, yb - 0.05]], n.map((v) => -v), board);
  m.box(f, a, b, o, p, tip - high, tip + 0.01, { ...board, whole: true }, { under: true }); for (const [u, s] of [[a, -1], [b, 1]]) m.flat(f, [[u, p, tip - high * 0.7], [u, p, tip + 0.02], [u, o - back, yb + 0.02], [u, o - back, yb - high * 0.7]], [s, 0, 0], { ...board, whole: true });
}

const SEAMED = gloss(0x8b979f, 'grey', 120);
// Sheet metal hung upright on a wall, a raised seam between each tray and the next (Harry's Lookout, P1385): from u0 to u1 on a wall at o, from y0 up to the line `top` ([u, y], left to right), cut round `holes`. pitch: from seam to seam; from: where the first one stands; edge: the strip that closes its foot.
export function seamedWall(m, f, { u0, u1, o = 0, y0, top, holes = [], pitch = 0.305, from = u0 + pitch / 2, look = SEAMED, edge = look, seed = 1 }) {
  const line = lineAt(top), shade = (i) => look.color.map((v) => v * (0.93 + 0.14 * chance(seed + i * 4.7))), cuts = holes.map((h) => ({ ...h, style: null, sill: false, deep: h.deep ?? 0.03 })), us = [], ridge = { ...look, color: look.color.map((v) => v * 0.72) }; for (let u = from; u < u1 - 0.02; u += pitch) us.push(u);
  if (m.level < 3) m.wall(f, { u0, u1, o, y0, top, look, holes: cuts }); else {
    const edges = [...new Set([u0, u1, ...us, ...top.map(([u]) => u), ...cuts.flatMap((h) => [h.u0, h.u1])])].filter((u) => u >= u0 && u <= u1).sort((a, b) => a - b);
    for (let i = 1; i < edges.length; i++) { const a = edges[i - 1], b = edges[i], c = (a + b) / 2, tray = { ...look, color: shade(us.filter((u) => u < c).length), whole: true }, lay = (p, q, r) => m.flat(f, [[a, o, p], [b, o, p], [b, o, r], [a, o, q]], [0, 1, 0], tray); let y = y0; for (const h of cuts.filter((h) => h.u0 < c && h.u1 > c).sort((p, q) => p.y0 - q.y0)) { if (h.y0 > y) lay(y, h.y0, h.y0); y = h.y1; } lay(y, line(a), line(b)); }
    for (const h of cuts) m.opening(f, o, h, look);
  }
  if (m.level < 2) return; m.box(f, u0, u1, o - 0.01, o + 0.022, y0 - 0.03, y0 + 0.012, edge, { under: true });
  for (const u of us) { let y = y0; for (const h of cuts.filter((c) => c.u0 - 0.01 < u && c.u1 + 0.01 > u).sort((p, q) => p.y0 - q.y0)) { if (h.y0 > y) m.box(f, u - 0.011, u + 0.011, o, o + 0.038, y, h.y0, ridge); y = h.y1; } m.box(f, u - 0.011, u + 0.011, o, o + 0.038, y, line(u) - 0.01, ridge); }
}

// The frame of a wall that leans back as it rises (the gun platform at Cromwell's Castle, P155): u along the head of the wall, which runs from 0 to `long` at the height `head` and comes forward by `lean` for every metre below it. ends: how far its two ends run on for each metre down, so that two such walls meet at their corner all the way: see `leaningRing`.
export const leaningFrame = (f, { long, head, lean, ends = [0, 0] }) => ({ x: f.x, z: f.z, t: f.t, n: f.n, at: (u, o, y) => { const d = head - y, k = Math.min(1, Math.max(0, u / long)); return f.at(u + d * (ends[1] * k - ends[0] * (1 - k)), o + lean * d, y); } });
// Such frames for the walls round a platform: corners [x, z] so that each wall runs from one to the next and looks out on the side its frame does, leans: one for each wall (0 for one that stands upright), closed: whether the last corner joins the first. Gives [{ f, long }, ...].
export function leaningRing(corners, head, leans, closed = false) {
  const n = corners.length - (closed ? 0 : 1), F = Array.from({ length: n }, (_, i) => { const a = corners[i], b = corners[(i + 1) % corners.length]; return { g: new Frame(a[0], a[1], b[0] - a[0], b[1] - a[1]), long: Math.hypot(b[0] - a[0], b[1] - a[1]), lean: leans[i] }; }), dot = (p, q) => p[0] * q[0] + p[1] * q[1];
  const meet = (a, b) => (!a || !b ? 0 : (b.lean - a.lean * dot(a.g.n, b.g.n)) / dot(a.g.t, b.g.n)); // along a, for each metre down
  return F.map((w, i) => { const next = F[i + 1] ?? (closed ? F[0] : null), last = F[i - 1] ?? (closed ? F[n - 1] : null); return { f: leaningFrame(w.g, { long: w.long, head, lean: w.lean, ends: [-meet(w, last), meet(w, next)] }), long: w.long }; });
}

const PROUD = { tones: [0x8b8478, 0x978e80, 0x7d776c, 0x9c9180, 0x857d73].map(lin), lichen: { color: lin(0xaaa797), much: 0.3 } };
// Boulders left standing out of a built wall, as the masons of Pentle House had them (P1276): each of list [u, y, long, high, how far it stands out], on a wall at o; half of each is in the wall. tones, lichen: as for `boulder`.
export function proudBoulders(m, f, list, { o = 0, tones = PROUD.tones, lichen = PROUD.lichen, seed = 1 } = {}) {
  if (m.level < 2) return; list.forEach(([u, y, l, h, out], i) => boulder(m, f, u, o, y, [l, out * 1.3, h], 0, seed + i * 3.7, { tones, lichen, rough: 0.11, square: 0.6, cut: 6, sides: [18, 10] }));
}

// A wall of flat painted sheets, hardboard or cement, butted edge to edge with a dark open joint between (the store behind the phone box on St Agnes, P1638). Its wall as `laidWall` has it; joints: where they are along u; wide: of a joint; vary: how much one sheet differs from the next.
export function flatSheets(m, g, { u0, u1, o = 0, y0, top, holes = [] }, { look, joints = [], wide = 0.014, dark = of('render', 0x3c4247), vary = 0.08, seed = 1 } = {}) {
  if (m.level < 2) { m.wall(g, { u0, u1, o, y0, top, holes, look }); return; }
  const at = lineAt(top), cuts = [u0, ...joints, u1]; for (let i = 1; i < cuts.length; i++) { const [a, b] = [cuts[i - 1], cuts[i]], tone = { ...look, color: look.color.map((v) => v * (1 - vary / 2 + vary * chance(seed + i * 3.9))) }; m.wall(g, { u0: a, u1: b, o, y0, top: [[a, at(a)], ...top.filter(([u]) => u > a + 0.001 && u < b - 0.001), [b, at(b)]], holes: holes.filter((h) => h.u0 >= a && h.u1 <= b), look: tone }); }
  for (const u of joints) m.flat(g, [[u - wide / 2, o + 0.004, y0], [u + wide / 2, o + 0.004, y0], [u + wide / 2, o + 0.004, at(u)], [u - wide / 2, o + 0.004, at(u)]], [0, 1, 0], dark);
}

const IN_SHADE = of('render', 0x1d1e22), BARE_FLOOR = of('concrete', 0x5b5954);
// The dark room seen through an open bay of a workshop (Porthmellon estate, P84): back, sides, head and floor behind an opening u0..u1, y0..y1 in a wall at o. The wall needs a hole there with `style: null`. deep: how far in its back stands; look: the walls in shade; floor: what one stands on.
export function openBay(m, f, { u0, u1, y0, y1, o = 0, deep = 2.6, look = IN_SHADE, floor = BARE_FLOOR }) {
  if (m.level < 1) { m.flat(f, [[u0, o + 0.02, y0], [u1, o + 0.02, y0], [u1, o + 0.02, y1], [u0, o + 0.02, y1]], [0, 1, 0], look); return; } const b = o - deep;
  m.flat(f, [[u0, b, y0], [u1, b, y0], [u1, b, y1], [u0, b, y1]], [0, 1, 0], look); for (const [u, n] of [[u0, 1], [u1, -1]]) m.flat(f, [[u, b, y0], [u, o, y0], [u, o, y1], [u, b, y1]], [n, 0, 0], look);
  m.flat(f, [[u0, b, y1], [u1, b, y1], [u1, o, y1], [u0, o, y1]], [0, 0, -1], look); m.flat(f, [[u0, b, y0 + 0.01], [u1, b, y0 + 0.01], [u1, o, y0 + 0.01], [u0, o, y0 + 0.01]], [0, 0, 1], floor);
}

// A shed or a range under a single slope (the farm shed below the lighthouse on St Agnes, P88): walls by `laidWall`, a roof that falls from `high` to `low`, each [o, y] of the slope at a wall, either way round. walls: { front, back, left, right }, front the one at the larger o, its holes in u, u, o and o; left out where another building stands.
// over: how far the roof stands out past [left, right, its high side, its low side]; lay: what lies on it, (m, f, { u0, u1, rows: [o, y] from its top edge to its foot }); cover: the same from far off; verge: the boards round its edge, deep: how deep they are; under: what shows from below.
export function pentBlock(m, f, { u0, u1, high: [oh, yh], low: [ol, yl], foot, walls = {}, over: [pl, pr, ph, pe] = [0.1, 0.1, 0.1, 0.15], lay, cover, verge = of('boards', 0xa9a294), deep = 0.16, under = of('concrete', 0x3f3d39), seed = 1 }) {
  const fall = (yh - yl) / Math.abs(ol - oh), way = Math.sign(ol - oh), y = (o) => yh - fall * (o - oh) * way, [o0, o1] = [Math.min(oh, ol), Math.max(oh, ol)], a = u0 - pl, b = u1 + pr, A = [oh - way * ph, yh + fall * ph], B = [ol + way * pe, yl - fall * pe], D = m.level < 1 ? Math.max(0.28, deep) : deep, T = 0.06, head = (o) => y(o) - T;
  if (walls.front) laidWall(m, f, { u0, u1, o: o1, y0: foot, top: [[u0, head(o1)], [u1, head(o1)]] }, walls.front, 1, seed); if (walls.back) laidWall(m, f.back(0, 0), { u0: -u1, u1: -u0, o: -o0, y0: foot, top: [[-u1, head(o0)], [-u0, head(o0)]] }, walls.back, -1, seed + 3);
  for (const [u, s, w] of [[u0, -1, walls.left], [u1, 1, walls.right]]) if (w) laidFlank(m, f, u, s, { o0, o1, y0: foot, top: [[o0, head(o0)], [o1, head(o1)]] }, w, seed + 7 * s);
  if (lay && m.level > 1) lay(m, f, { u0: a, u1: b, rows: [A, B] }); else m.flat(f, [[a, ...A], [b, ...A], [b, ...B], [a, ...B]], [0, way * fall, 1], cover);
  m.flat(f, [[a, A[0], A[1] - T], [b, A[0], A[1] - T], [b, B[0], B[1] - T], [a, B[0], B[1] - T]], [0, -way * fall, -1], under);
  for (const [[o, v], n] of [[A, -way], [B, way]]) m.flat(f, [[a, o, v + 0.01], [b, o, v + 0.01], [b, o, v - D], [a, o, v - D]], [0, n, 0], verge); for (const [u, n] of [[a, -1], [b, 1]]) for (const k of [0, 1]) m.flat(f, [[u - n * 0.03 * k, A[0], A[1] + 0.02], [u - n * 0.03 * k, B[0], B[1] + 0.02], [u - n * 0.03 * k, B[0], B[1] - D], [u - n * 0.03 * k, A[0], A[1] - D]], [k ? -n : n, 0, 0], verge);
}

// The upper front of a house of about 1970 whose middle stands back between two end bays under one straight eave (the four houses on Buzza Hill, P102, P131).
// u0, u1: the front's ends; from, to: where the middle begins and ends; o: the bays' face; back: how far the middle stands behind it; y0, top: foot and head of it all; look: the bays; panels: what the middle is made of, [u, look] from left to right, each from its u to the next; holes: as a wall has them, each drawn on the face it falls on; soffit: the board over the middle.
export function recessedFront(m, f, { u0, u1, from, to, o, back = 0.5, y0, top, look, panels = [[from, look]], holes = [], soffit = LINE, seed = 1 }) {
  const on = (a, b) => (m.level > 0.5 ? holes.filter((h) => h.u0 >= a && h.u1 <= b) : []), wall = (a, b, p, w, n) => laidWall(m, f, { u0: a, u1: b, o: p, y0, top: [[a, top], [b, top]] }, { look: w, holes: on(a, b) }, 1, seed + n);
  wall(u0, from, o, look, 0); wall(to, u1, o, look, 1); panels.forEach(([a, w], i) => wall(a, panels[i + 1]?.[0] ?? to, o - back, w, 2 + i));
  for (const [u, way] of [[from, 1], [to, -1]]) m.flat(f, [[u, o - back, y0], [u, o, y0], [u, o, top], [u, o - back, top]], [way, 0, 0], look);
  m.flat(f, [[from, o - back, top], [to, o - back, top], [to, o, top], [from, o, top]], [0, 0, -1], soffit);
}

// A long front some of whose stretches stand back behind the rest, as open porches or a loggia under the same eave (the white houses under the Garrison wall, P444, P447): plain walls, the cheeks, and a floor and a ceiling where it stands back.
// runs: from left to right, { u1, back, look, holes }: where each ends, how far behind o it stands (0 if it doesn't), its own look if it has one, and its holes in u. u0, o: the front's left end and its face; y0, top: foot and head; floor: how high the porches' floors lie, the wall below them being flush with the front; under: holes in that lower wall; paving, soffit: looks of floor and ceiling.
export function porchedFront(m, f, { u0, o, runs, y0, top, floor, look, under = [], paving = ROOF, soffit = LINE, seed = 1 }) {
  let a = u0; runs.forEach(({ u1, back = 0, look: own = look, holes = [] }, i) => {
    const wall = (p, lo, hi, w, list) => laidWall(m, f, { u0: a, u1, o: p, y0: lo, top: [[a, hi], [u1, hi]] }, { look: w, holes: list }, 1, seed + i), low = under.filter((h) => h.u0 >= a && h.u1 <= u1);
    if (!back) wall(o, y0, top, own, [...holes, ...low]); else {
      wall(o - back, floor, top, own, holes); wall(o, y0, floor, look, low);
      for (const [u, way] of [[a, 1], [u1, -1]]) m.flat(f, [[u, o - back, floor], [u, o, floor], [u, o, top], [u, o - back, top]], [way, 0, 0], look);
      m.flat(f, [[a, o - back, floor], [u1, o - back, floor], [u1, o, floor], [a, o, floor]], [0, 0, 1], paving); m.flat(f, [[a, o - back, top], [u1, o - back, top], [u1, o, top], [a, o, top]], [0, 0, -1], soffit);
    }
    a = u1;
  });
}

const RED_FACINGS = [0x94605a, 0x9d6a62, 0x8a5650, 0xa3746b, 0x8f5d55].map((h) => of('concrete', h)), FACING_JOINT = of('concrete', 0xb9aea4);
// A wall of plain facing brick, stretchers only, inside u0..u1, y0..y1 on the face `o` (the flat building under the big mast, P413): each brick to itself close to, one coloured face from further off. holes: as Maker.wall takes them; tones, joint: looks for the bricks and for what is between them; seed: a whole number.
export function brickFace(m, f, { u0, u1, o = 0, y0, y1, holes = [], tones = RED_FACINGS, joint = FACING_JOINT, seed = 1 }) {
  const near = m.level > 2; m.wall(f, { u0, u1, o, y0, top: [[u0, y1], [u1, y1]], look: near ? joint : tones[0], holes }); if (!near) return; let n = seed; const W = 0.225, H = 0.075, p = o + 0.006;
  for (let j = 0, y = y0; y + 0.065 <= y1; j++, y += H) for (let u = u0 - (j % 2) * (W / 2); u < u1; u += W) { let spans = [[Math.max(u0, u), Math.min(u1, u + W - 0.01)]]; for (const h of holes) if (y < h.y1 && y + 0.065 > h.y0) spans = spans.flatMap(([a, b]) => [[a, Math.min(b, h.u0)], [Math.max(a, h.u1), b]]); n++; const look = tones[Math.floor(chance(n) * tones.length)]; for (const [a, b] of spans) if (b - a > 0.02) m.flat(f, [[a, p, y], [b, p, y], [b, p, y + 0.065], [a, p, y + 0.065]], [0, 1, 0], look); }
}

const VALLEY_LEAD = of('concrete', 0x7c7f80);
// A block under two ridges side by side, its two gables joined at a valley (the cream house below the church, P124, P463; the Chaplaincy). ridges: the two [o, y], the one nearer the front first; valley: [o, y] where their slopes meet; front, back, walls and the rest as `gabledBlock` takes them,
// the holes of an end wall in one list for both gables. short: [front block's u1, back block's u1], for two halves of unlike length; lead: the look of the gutter along the valley.
export function valleyBlock(m, f, { u0, u1, ridges: [A, B], valley, front, back, walls, short = [u1, u1], lead = VALLEY_LEAD, seed = 1, ...more }) {
  const V = { o: valley[0], eave: valley }, half = (w, fore) => (w && { ...w, holes: (w.holes ?? []).filter((h) => (h.u0 + h.u1) / 2 > valley[0] === fore) });
  const inner = (from, to) => (to > from + 0.05 ? [from, to] : null), long = inner(Math.min(...short), Math.max(...short));
  gabledBlock(m, f, { ...more, u0, u1: short[0], ridge: A, front, back: V, walls: { front: walls.front, left: half(walls.left, true), right: half(walls.right, true) }, spout: more.spout, seed });
  gabledBlock(m, f, { ...more, u0, u1: short[1], ridge: B, front: V, back, walls: { back: walls.back, left: half(walls.left, false), right: half(walls.right, false) }, seed: seed + 20 });
  if (long) { const g = short[0] > short[1] ? f.back(0, 0) : f, w = { look: (walls.front ?? walls.back).look }, [a, b] = long, s = short[0] > short[1] ? -1 : 1; laidWall(m, g, { u0: Math.min(s * a, s * b), u1: Math.max(s * a, s * b), o: s * valley[0], y0: more.foot, top: [[Math.min(s * a, s * b), valley[1] - 0.05], [Math.max(s * a, s * b), valley[1] - 0.05]] }, w, s, seed + 9); }
  m.box(f, u0 - 0.02, Math.min(...short) + 0.02, valley[0] - 0.14, valley[0] + 0.14, valley[1] - 0.16, valley[1] + 0.05, lead, { back: true });
}

// The wall between two houses of a row, drawn only from far off, so that a house looked at by itself is not open at its side: at u, looking `way`. ridge, front, back: [o, y] of the roof over it; it stops short of the fronts and under the slates, or a pale thread would show at every join.
export function partyWall(m, f, u, way, { foot, ridge: [om, ym], front: [p, yp], back: [q, yq], look, short = 0.25, under = 0.22 }) {
  const { g, s } = outward(f, u, way), y = (o) => (o > om ? ym - ((ym - yp) * (o - om)) / (p - om) : ym - ((ym - yq) * (om - o)) / (om - q)) - under, [a, b] = [q + short, p - short], line = [[a, y(a)], [om, ym - under], [b, y(b)]].map(([o, h]) => [s * o, h]).sort((i, j) => i[0] - j[0]); m.wall(g, { u0: line[0][0], u1: line[2][0], y0: foot, top: line, look });
}
