// Walls of a house: stone, boards, hung slates, piers, and plain ones with their openings; lower blocks and wings.
import { ashlar, block, chance, shiplap, timber } from '../kit.js';
import { Frame, lin, LOOK } from '../parts.js';
import { granite, POINTING } from '../recipes.js';
import { LAYER } from '../textures.js';
import { between, flipped, gloss, hexes, lineAt, mirrored, of, outward } from './basics.js';
import { lichenSlate } from './roofs.js';
import { ledgesAndHeads } from './windows.js';

const BARE = hexes([0x8f8371, 0x7d7264, 0xa0917b, 0x857a6c, 0x9a8a72]);
// A wall in a frame, of granite or one finish; `top` is [[u, y], ...] from left to right.
export function wallFace(m, f, { u0, u1, o = 0, y0, top, holes = [], stone, look, seed = 1 }) {
  const w = { u0, u1, o, y0, top, holes }; if (stone && m.level > 1) granite(m, f, w, 'coursed', { ...stone, seed }); else m.wall(f, { ...w, look: stone ? stone.look : look }); ledgesAndHeads(m, f, holes, o, stone);
}

// The same for a wall that runs outward from o0 to o1 along u, seen from its `way` side; top and holes give their places in o.
export function wallFlank(m, f, u, way, { o0, o1, y0, top, holes = [], ...more }) {
  const { g, s } = outward(f, u, way), line = typeof top === 'number' ? [[o0, top], [o1, top]] : top, H = flipped(s, holes); wallFace(m, g, { u0: Math.min(s * o0, s * o1), u1: Math.max(s * o0, s * o1), y0, top: line.map(([o, y]) => [s * o, y]).sort((p, q) => p[0] - q[0]), holes: H, ...more }); return { g, s, holes: H };
}

// The wall behind: u0, u1, o and its holes as seen from the front's own frame.
export function wallRear(m, f, { u0, u1, o, top, holes = [], ...more }) { const W = f.back(0, 0), H = flipped(-1, holes); wallFace(m, W, { u0: -u1, u1: -u0, o: -o, top: top.map(([u, y]) => [-u, y]).sort((p, q) => p[0] - q[0]), holes: H, ...more }); return W; }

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
export function uprightBoards(m, f, { u0, u1, o = 0, y0, top, holes = [], tones = SILVER, look = BOARDS, wide = 0.11, seed = 1 }) {
  m.wall(f, { u0, u1, o, y0, top, look: m.level > 2 ? { ...GAP } : look, holes }); if (m.level < 3) return;
  const n = Math.max(1, Math.round((u1 - u0) / wide)), w = (u1 - u0) / n, y = lineAt(top), T = 0.014;
  for (let i = 0; i < n; i++) {
    const a = u0 + i * w + 0.003, b = a + w - 0.006, c = (a + b) / 2, t = timber(f, tones[Math.floor(chance(seed + i * 3.7) * tones.length)], 'y', i * 0.41 + seed), k = 0.86 + 0.26 * chance(seed + i * 5.1), P = o + T + 0.005 * chance(seed + i), skin = { ...t, color: t.color.map((v) => v * k) };
    let from = y0; for (const h of [...holes.filter((h) => h.u0 < c && h.u1 > c).sort((p, q) => p.y0 - q.y0), null]) { const to = h ? h.y0 : null; if (to === null || to > from + 0.02) { m.flat(f, [[a, P, from], [b, P, from], [b, P, to ?? y(b)], [a, P, to ?? y(a)]], [0, 1, 0], skin); m.flat(f, [[b, P, from], [b, o, from], [b, o, to ?? y(b)], [b, P, to ?? y(b)]], [1, 0, 0], { ...skin, color: skin.color.map((v) => v * 0.6) }); } from = h ? h.y1 : 0; }
  }
}

// A rough granite pier: its front, its two sides and loose stones on its head.
export function granitePier(m, f, u0, u1, o0, o1, y0, y1, seed) {
  if (m.level < 2) { m.box(f, u0, u1, o0, o1, y0, y1, GREY_RUBBLE.look); return; }
  const lay = (g, a, b, o, k) => granite(m, g, { u0: a, u1: b, o, y0, top: [[a, y1], [b, y1]] }, 'coursed', { ...GREY_RUBBLE, seed: seed + k }); lay(f, u0, u1, o1, 0);
  for (const [u, way] of [[u0, -1], [u1, 1]]) { const { g, s } = outward(f, u, way); lay(g, Math.min(s * o0, s * o1), Math.max(s * o0, s * o1), 0, way + 3); }
  m.box(f, u0 + 0.03, u1 - 0.03, o0, o1 - 0.03, y1 - 0.12, y1, GREY_LOOSE[1]); if (m.level > 2) for (let i = 0, n = Math.round((o1 - o0) / 0.24); i < n; i++) for (const u of [u0 + 0.1, u1 - 0.1]) { const [x, , z] = f.at(u, o0 + 0.12 + i * 0.24, 0), r = 0.1 + 0.05 * chance(seed + i + u); m.mesh.lathe({ x, z, sides: 7, rings: [[r * 0.8, y1 - 0.03], [r, y1 + r * 0.5], [r * 0.7, y1 + r * 1.05], [0.01, y1 + r * 1.2]], ...GREY_LOOSE[Math.floor(chance(i + u) * 5)] }); }
}

// A post or beam of weathered timber whose grain runs `way` (y up, u along, o out).
export const post = (m, f, u0, u1, o0, o1, y0, y1, hex = 0x8a847a, way = 'y') => m.box(f, u0, u1, o0, o1, y0, y1, timber(f, hex, way, u0), { under: true, back: true });

const JOINT = of('concrete', 0x2b2420);
// A wall of upright boards, no two of one tone, with a dark joint between each and the next. top: u => its height there.
export function tonedBoards(m, f, { u0, u1, o = 0, y0, top, holes = [], hex, seed = 1, wide = 0.145 }) {
  const line = Array.isArray(top) ? top : [[u0, top], [u1, top]], look = m.level > 2 ? JOINT : { layer: LAYER.boards, color: lin(hex) }; m.wall(f, { u0, u1, o: o - (m.level > 2 ? 0.02 : 0), y0, top: line, look, holes: holes.map((h) => ({ ...h, deep: (h.deep ?? 0.05) - (m.level > 2 ? 0.02 : 0) })) }); if (m.level < 3) return;
  const roof = (u) => { for (let i = 1; i < line.length; i++) if (u <= line[i][0] + 1e-6) { const [a, p] = line[i - 1], [b, q] = line[i]; return p + ((q - p) * (u - a)) / (b - a || 1); } return line.at(-1)[1]; }, base = lin(hex), n = Math.max(1, Math.round((u1 - u0) / wide)), w = (u1 - u0) / n;
  for (let i = 0; i < n; i++) {
    const a = u0 + i * w + 0.004, b = a + w - 0.008, t = 0.72 + 0.5 * chance(seed * 3.1 + i * 1.7), warm = 0.96 + 0.1 * chance(seed + i * 5.3), grain = timber(f, hex, 'y', chance(i * 2.3 + seed) * 9), out = o + 0.004 * chance(i * 7.7 + seed), foot = y0;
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
export function levelBoards(m, g, { u0, u1, o = 0, y0, y1, top = [[u0, y1], [u1, y1]], holes = [], look = WEATHER, high = 0.15, seed = 1 }) {
  m.wall(g, { u0, u1, o, y0, top, look, holes }); if (m.level < 3) return;
  const span = (y) => { let a = null, b = null; for (let i = 1; i < top.length; i++) { const [p, v] = top[i - 1], [q, w] = top[i]; if (Math.max(v, w) < y) continue; const at = (v === w) ? null : p + ((q - p) * (y - v)) / (w - v), l = v >= y ? p : at, r = w >= y ? q : at; if (a === null) a = l; b = r; } return a === null ? [0, 0] : [a, b]; };
  shiplap(m, g, { o, y0, y1: Math.max(...top.map((t) => t[1])), span, holes }, look, { high, thick: 0.018, seed, vary: 0.17 });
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
// size: [wide, high] of what shows; uneven: how far their widths differ; bands: heights to cut the wall behind at, where `f` bends it (porthcressaview.js).
export function hungSlates(m, f, { u0, u1, y0, y1, holes, round = [], seed, lip = LIP, size = [0.162, 0.114], uneven = 0.44, tones = SLATES, hung = HUNG, rounded = SCALLOP, bands = [] }) {
  if (m.level < 2) { plainAfar(m, f, { u0, u1, o: lip, y0, top: [[u0, y1], [u1, y1]], look: hung, holes }); return; }
  const near = m.level > 2, high = near ? size[1] : 0.34, wide = near ? size[0] : 0.62; const back = [y0, ...bands, y1]; for (let i = 1; i < back.length; i++) m.wall(f, { u0, u1, o: near ? lip - 0.012 : lip, y0: back[i - 1], top: [[u0, back[i]], [u1, back[i]]], look: near ? BEHIND : hung, holes: i === back.length - 1 ? holes : [] });
  m.flat(f, [[u0, 0, y0], [u1, 0, y0], [u1, lip + 0.012, y0], [u0, lip + 0.012, y0]], [0, 0, -1], BEHIND);
  const pick = (n, grey) => { let r = chance(n) * (grey ? 0.79 : 1); for (const [c, share] of tones) if ((r -= share) < 0) return c; return tones[0][0]; };
  for (let y = y0, i = 0; y < y1 - 0.02; y += high, i++) {
    const t = Math.min(y1, y + high);
    for (let u = u0 - wide * (i % 2 ? 0.5 : 0.05) - 0.03 * chance(seed + i), k = 0; u < u1 - 0.01; k++) {
      const n = seed * 3.1 + i * 17.3 + k * 5.9, w = wide * (1 - uneven / 2 + uneven * chance(n)), patch = chance(seed + Math.floor(u / 0.5 + chance(i) * 0.6) * 3.7 + Math.floor(i / 3) * 9.1), c = pick(n + 1, patch < 0.55), tone = 0.86 + 0.26 * chance(n + 2), look = { layer: near ? LAYER.concrete : LAYER.slate, color: c.map((v) => v * tone) };
      let parts = [[Math.max(u0, u) + 0.0035, Math.min(u1, u + w) - 0.0035]]; u += w; const under = near && round.some((r) => t <= r.y0 - 0.02 && t > r.y0 - 0.02 - high && u - w / 2 > r.u0 && u - w / 2 < r.u1);
      let a1 = t; for (const h of holes) if (h.y0 < t - 0.004 && h.y1 > y + 0.004) { if (h.y0 > y + 0.03 && h.u0 < u && h.u1 > u - w) a1 = Math.min(a1, h.y0); else parts = parts.flatMap(([a, b]) => (h.u1 <= a || h.u0 >= b ? [[a, b]] : [[a, h.u0], [h.u1, b]])); }
      for (const [a, b] of parts) {
        if (b - a < 0.012) continue; if (!near) { m.flat(f, [[a, lip + 0.006, y], [b, lip + 0.006, y], [b, lip + 0.006, a1], [a, lip + 0.006, a1]], [0, 1, 0], look); continue; }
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
