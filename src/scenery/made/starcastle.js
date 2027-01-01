// Star Castle, St Mary's, 1593: a fort on an eight-pointed star, now an hotel. A leaning rampart of big stones, guard rooms in its points, a lawn on top, a ditch, and in the middle the keep under two hipped roofs.
// Read from P1367 (from the air, east), P473 (north), P326 (north west), P639 (west) and P1572 (south east), solved together with the survey, mostly within 1 to 5 pixels, and P1686 (the guard room in the east point, from the lawn) and P1570 (the gate).
// In a frame of its own with its middle at nothing: u to the east-south-east, v to the south-south-west, heights over mean sea. The star's corners go by number: 0 the east point, then every other one is a point, clockwise.
// Judged: the rampart between the south east and west points (only its top shows), the keep's west side (windows as on the east), the ditch and its floor, the gate's passage. Left out: the white board by the gate, cars, garden chairs, the plank gate of P1686.
import { block, brickStack, carriageLamp, chance } from '../kit.js';
import { Frame, lin } from '../parts.js';
import { LAYER } from '../textures.js';
import { granite, lichen } from '../recipes.js';
import { sward } from '../thicket.js';
import { between, gloss, hexes, of, tint, xz } from '../kit/basics.js';
import { cowl, oldStack, plainPot } from '../kit/chimneys.js';
import { downpipe, flagstaff } from '../kit/fittings.js';
import { panelSunshade } from '../kit/furniture.js';
import { lettering } from '../kit/lettering.js';
import { thinRails, timberSteps } from '../kit/metal.js';
import { ivyCoat } from '../kit/planting.js';
import { crest, leadDormer, slateSlope, tentRoof } from '../kit/roofs.js';
import { bareStones, batter, streaks } from '../kit/walls.js';
import { crag } from '../kit/yardwalls.js';
import own from './own.gen.js';

const C = new Frame(-81.4994, -641.7867, Math.cos(0.30593), Math.sin(0.30593));
const TIPS = [20.97, 16.83, 20.55, 16.7, 20.9, 16.7, 20.9, 16.7, 21.05, 16.27, 21.34, 16.07, 20.8, 16.7, 20.5, 16.52], ASIDE = { 1: -0.67, 10: 0.6, 11: 0.26 };
const S = TIPS.map((r, i) => { const t = (i * Math.PI) / 8, a = ASIDE[i] ?? 0; return [r * Math.cos(t) - a * Math.sin(t), r * Math.sin(t) + a * Math.cos(t)]; });
// A ring of corners moved outward by d (inward if less than nothing).
const moved = (ring, d) => ring.map((p, i) => {
  const a = ring.at(i - 1), b = ring[(i + 1) % ring.length], n = (q, r) => { const l = Math.hypot(r[0] - q[0], r[1] - q[1]); return [(r[1] - q[1]) / l, (q[0] - r[0]) / l]; }, [e, f] = [n(a, p), n(p, b)], k = d / (1 + e[0] * f[0] + e[1] * f[1]); return [p[0] + (e[0] + f[0]) * k, p[1] + (e[1] + f[1]) * k];
});
const W = (p) => xz(C, ...p), LEDGE = 38.8, DECK = 38.6, FOOT = 33, THICK = 0.7, FLOOR = 36.4;
const TOPS = { 0: 40.3, 1: 40.3 }, topOf = (i) => TOPS[i] ?? 40.56; // the sides to the south east are a little lower (P1572)
const LAID = moved(S, 0.72), INNER = moved(S, -THICK);
const K = [[7.61, 0.47], [6.9, 2.43], [6.37, 7.34], [2.89, 6.97], [0, 8.1], [-2.89, 6.97], [-6.5, 6.5], [-6.97, 2.89], [-7.56, 0], [-6.97, -2.89], [-6.6, -6.6], [-2.89, -6.97], [0.16, -7.5], [2.89, -6.97], [5.61, -6.65], [7.14, -3.4]], HEAD = 43.2;
const DITCH = [[9.7, 0], [9, 3.1], [8.6, 8.9], [3.3, 9.2], [0, 10.3], [-3.3, 9.2], [-8.5, 8.6], [-9, 3], [-9.7, 0], [-9, -3], [-8.5, -8.6], [-3, -9], [0, -9.6], [3, -9], [7.7, -8.4], [9.1, -4]];

const BIG = { high: [0.28, 0.5], long: [0.28, 0.9], rag: 0.045, joint: 0.006, split: 0.6, vary: 0.36, swell: 0, mortar: of('concrete', 0x82786a), look: of('coursed', 0x7d7163) };
const BROWN = { ...BIG, tones: hexes([0x857869, 0x776b5f, 0x918475, 0x7d6b58, 0x8c7e6e, 0x6c635b, 0x9b8e80, 0x826f62]) }, PALE = { ...BIG, high: [0.26, 0.45], tones: hexes([0xa69a83, 0x9a8d78, 0xb0a48c, 0x8f826e, 0xa5967c]), look: of('coursed', 0xa09378), mortar: of('concrete', 0xaaa08c) };
const SMALL = { ...BROWN, high: [0.2, 0.36], long: [0.22, 0.62], rag: 0.034, joint: 0.005 };
const CAP = of('concrete', 0x8b8273), DARK = of('render', 0x15140f), CEMENT = of('render', 0x9a9489), LEAD = of('render', 0x85888a), WHITE = gloss(0xeeece6), TURF = of('limewash', 0x66703a), COBBLES = of('concrete', 0x7c7568);
const SLATES = { slate: [0x7c7b76, 0x757470, 0x84827b, 0x797770], growth: [0x928a74, 0x8c846e, 0x989078, 0x9a8a60], vary: 0.16 }, SMALLSLATES = { slate: [0x6f6b64, 0x7b766c, 0x656159, 0x827c70], growth: [0x8c8165, 0x80775c, 0x968a6c, 0x8a7c55], vary: 0.2 }, NEWSLATES = { slate: [0x35383c, 0x3c3f43, 0x2f3236, 0x43464a], growth: [0x4a4c48, 0x505148, 0x46483f, 0x55554a] }, RIDGE = of('concrete', 0xa8a294);
const PATHSTONES = hexes([0xb5ab97, 0xa59a86, 0xc0b6a2, 0x9a8c78]);
const LICHENED = { tones: hexes([0x766a58, 0x6a5f4f, 0x807460, 0x6f5f4c]), pale: 0.2, moss: 0.08, far: of('concrete', 0x746957) };
const BRICKS = [0x7c4c3e, 0x6c4538, 0x875646, 0x745042, 0x5f4338].map((h) => of('concrete', h)), OLDBRICKS = [0x6b5545, 0x5d4b3f, 0x766049, 0x67533f, 0x7a6a50].map((h) => of('concrete', h)), LIME = of('concrete', 0xa09686);

// Guard rooms: how far each runs along the side clockwise of its point and the other, its eaves, and the top of its roof [u, v, y].
const ROOMS = { 0: { a: 4.3, b: 4.3, eave: 40.5, tip: [17.13, -0.66, 42.42] }, 2: { a: 2.5, b: 1.5, eave: 40.85, tip: [13.7, 13.6, 41.6] }, 4: { a: 3.9, b: 3.9, eave: 41.1 }, 8: { a: 4.3, b: 4.3, eave: 41.15, tip: [-17.9, -0.24, 42.86] }, 12: { a: 4.3, b: 4.3, eave: 40.85, tip: [0.02, -17.69, 42.57] } };
const LONGROOM = 6.1; // the west one goes on under a lower ridge
const toward = (p, q, d) => { const l = Math.hypot(q[0] - p[0], q[1] - p[1]); return [p[0] + ((q[0] - p[0]) * d) / l, p[1] + ((q[1] - p[1]) * d) / l]; };
const room = (k, a, b) => { const t = S[k], A = toward(t, S[(k + 1) % 16], a), B = toward(t, S.at(k - 1), b); return [A, t, B, [A[0] + B[0] - t[0], A[1] + B[1] - t[1]]]; }; // its corners, each side's left first as seen from outside
// Side i runs from corner i + 1, on its left from outside, to corner i. What of it is under a room: [from, to] is the rest.
const side = (i) => { const j = (i + 1) % 16, head = [W(S[j]), W(S[i])], { f, long } = between(...head), l = ROOMS[j], r = ROOMS[i]; return { f, long, head, foot: [W(LAID[j]), W(LAID[i])], from: l ? l.b : 0, to: long - (r ? (i === 8 ? LONGROOM : r.a) : 0), left: l, right: r }; };
// Ivy, side by side: u from the left end, y; how thick it grows there (P1367, P473, P326, P639, P1572).
const wavy = (u, s) => 0.5 * Math.sin(u * 1.3 + s) + 0.3 * Math.sin(u * 3.1 + s * 2), clump = (u0, y0, w, h) => (u, y) => 2.2 - 2.2 * Math.hypot((u - u0) / w, (y - y0) / h), most = (...f) => (u, y) => Math.max(...f.map((g) => g(u, y)));
const strands = (u, s) => 0.9 * Math.sin(u * 4.1 + s) * Math.sin(u * 1.7 + s * 3) + 0.35 * Math.sin(u * 9.7 + s), drawn = (y, top, much = 1) => Math.min(1.4, (top - y) * much);
const IVY = {
  0: (u, y) => Math.min(drawn(y, (u > 3.9 ? 38.9 : 39.9) + 0.55 * strands(u, 1), 1.3), (8.1 - u) * 4), 1: (u, y) => drawn(y, 39.7 + 0.7 * strands(u, 2), 1.6), 2: (u, y) => drawn(y, 39.9 + 0.6 * strands(u, 3)), 4: (u, y) => drawn(y, 38.4 + wavy(u, 4) * 2, 0.9), 6: (u, y) => drawn(y, 37.6 + wavy(u, 5) * 2, 0.9),
  8: (u, y) => Math.min(1.4, (u - 0.1) * 3, (5.2 + wavy(y, 1) - u) * 1.6, (41.1 + wavy(u, 3) * 0.4 - y) * 3), 9: (u, y) => Math.min((6.3 + wavy(y, 2) * 0.7 - u) * 1.5, drawn(y, 40 + 0.4 * strands(u, 6), 2), (u - 0.25 + wavy(y, 5) * 0.3) * 3), 10: most(clump(5.2, 36.7, 1.3, 2.3), clump(0.5, 39.3, 0.7, 1.6)), 11: most(clump(7.8, 39.4, 0.5, 1.5), clump(3.9, 36.9, 0.5, 1.7), clump(5, 36.2, 0.45, 0.8)),
  12: clump(5.3, 36.6, 0.6, 1.1), 14: (u, y) => Math.min(drawn(y, 40.5 + 0.12 * strands(u, 7), 4), (8.45 - u + wavy(y, 4) * 0.2) * 4), 15: (u, y) => Math.min(drawn(y, (u < 4 ? 40.2 : 39.4) + 0.5 * strands(u, 8), 2), (7.6 + wavy(y, 3) * 0.6 - u) * 1.5) };
const HIDDEN = new Set([1, 14]); // behind its ivy no stone is worth laying

// A wall of stones laid one by one close to, and from further off one sheet of them.
const stones = (m, f, w, how, seed) => (m.level > 2 ? granite(m, f, w, 'coursed', { ...how, seed }) : m.wall(f, { ...w, look: how.look }));
const coped = (m, f, u0, u1, o0, o1, y, seed, thick = 0.16) => { if (m.level < 1) { m.flat(f, [[u0, o0, y], [u1, o0, y], [u1, o1, y], [u0, o1, y]], [0, 0, 1], CAP); return; } if (m.level < 3) { m.box(f, u0, u1, o0, o1, y - thick, y, CAP, { back: true }); return; } for (let u = u0, i = 0; u < u1 - 0.05; i++) { const e = u1 - u < 1.1 ? u1 : u + 0.45 + 0.55 * chance(seed + i * 3.1); block(m, f, u + 0.006, e - 0.006, o0 - 0.03 * chance(seed + i), o1 + 0.03 * chance(seed + i * 2), y - thick, y + 0.05 * (chance(seed + i * 5) - 0.4), tint(CAP, seed + i * 1.7, 0.3), { c: 0.03, back: true }); u = e; } };
const flat = (m, ring, y, look) => { for (let i = 1; i < ring.length - 1; i++) m.flat(C, [ring[0], ring[i], ring[i + 1]].map((p) => [...p, y]), [0, 0, 1], look); };

function rampart(m) {
  const near = m.level > 2, fine = m.level > 1;
  for (let i = 0; i < 16; i++) {
    const TOP = topOf(i), { f, long, head, foot, from, to, left, right } = side(i), how = i < 2 || i > 14 ? PALE : BROWN, line = [[0, left ? left.eave : TOP]], far = { ...how.look };
    if (left) line.push([from, left.eave], [from + 1e-3, TOP]); if (right) line.push([to, TOP], [to + 1e-3, right.eave]); line.push([long, right ? right.eave : TOP]);
    const low = batter(head, foot, FOOT, LEDGE), gate = i === 13, door = gate && fine ? [{ u0: 3.38, u1: 4.62, y0: 36.35, y1: 38.45, style: null, sill: false, deep: 0.02 }] : [];
    const slits = []; if (fine) { const n = 4; for (let k = 0; k < n; k++) { const u = (long * (k + 0.75)) / (n + 0.5); if (gate && u < 5.2) continue; slits.push({ u0: u - 0.09, u1: u + 0.09, y0: TOP - 0.84, y1: TOP - 0.56, style: null, sill: false, deep: THICK }); } }
    const stone = (g, w, more) => (near && !HIDDEN.has(i) ? granite(m, g, w, 'coursed', { ...how, ...more, seed: i * 11 + 3 }) : m.wall(g, { ...w, look: far }));
    stone(low, { u0: 0, u1: long, y0: i > 9 && i < 14 ? 33.6 : FOOT, top: [[0, LEDGE], [long, LEDGE]], holes: door }, { low: 34.6 }); stone(f, { u0: 0, u1: long, y0: LEDGE, top: line, holes: slits }, { high: [0.28, 0.44], long: [0.3, 0.8] });
    if (fine) { const n = Math.round(long / 0.9); for (let k = 0; k < n; k++) if (!IVY[i] || IVY[i]((long * (k + 0.5)) / n, LEDGE) < 0.5) coped(m, f, (long * k) / n - 0.03, (long * (k + 1)) / n + 0.03, -0.05, 0.1, LEDGE + 0.06, i * 3 + k, 0.13); for (const s of slits) if (s.u0 < from || s.u1 > to) m.flat(f, [[s.u0, -THICK + 0.02, s.y0], [s.u1, -THICK + 0.02, s.y0], [s.u1, -THICK + 0.02, s.y1], [s.u0, -THICK + 0.02, s.y1]], [0, 1, 0], DARK); }
    // the parapet's inner face and its top
    const at = (p) => { const [x, z] = W(p); return (x - f.x) * f.t[0] + (z - f.z) * f.t[1]; }, a = left ? from : Math.max(0, at(INNER[(i + 1) % 16])), b = right ? to : Math.min(long, at(INNER[i])), back = f.back(0, -THICK), holes = slits.filter((s) => s.u0 > a && s.u1 < b).map((s) => ({ ...s, u0: -s.u1, u1: -s.u0, deep: 0.01 }));
    if (b - a > 0.1) { const w = { u0: -b, u1: -a, y0: DECK - 0.05, top: [[-b, TOP], [-a, TOP]], holes }; stones(m, back, w, SMALL, i + 60); coped(m, f, left ? from : -0.02, right ? to : long + 0.02, -THICK - 0.04, 0.05, TOP + 0.08, i * 7 + 1); }
    if (IVY[i]) { const spread = IVY[i]; ivyCoat(m, low, { u0: -0.06, u1: long + 0.06, y0: 33.8, y1: LEDGE, spread, seed: i + 1 }); ivyCoat(m, f, { u0: -0.06, u1: long + 0.06, y0: LEDGE, y1: 41.2, spread, seed: i + 31 }); }
  }
}

function deck(m) {
  const fine = m.level > 1, n = m.level > 2 ? 5 : fine ? 2 : 1, mid = (p, q, t) => [p[0] + (q[0] - p[0]) * t, p[1] + (q[1] - p[1]) * t];
  for (let i = 0; i < 16; i++) {
    const j = (i + 1) % 16, P = (s, t) => mid(mid(DITCH[i], DITCH[j], s), mid(INNER[i], INNER[j], s), t);
    for (let a = 0; a < n; a++) for (let b = 0; b < n; b++) { const q = [P(a / n, b / n), P((a + 1) / n, b / n), P((a + 1) / n, (b + 1) / n), P(a / n, (b + 1) / n)]; m.flat(C, q.map((p) => [...p, DECK]), [0, 0, 1], { ...TURF, color: TURF.color.map((v) => v * (0.86 + 0.28 * chance(i * 9 + a * 3.3 + b * 7.1))) }); }
    if (m.level > 2) sward(m, C, { ring: [DITCH[i], INNER[i], INNER[j], DITCH[j]], floor: () => DECK, many: 13, high: [0.05, 0.13], seed: i + 2 });
    // the ditch: its wall, seen from the keep, and the low wall along its edge
    const inn = between(W(DITCH[i]), W(DITCH[j])), out = between(W(DITCH[j]), W(DITCH[i])), L = inn.long, rim = 39.75, wall = (g, y0, o = 0) => { const w = { u0: 0, u1: L, o, y0, top: [[0, rim], [L, rim]] }; stones(m, g, w, SMALL, i + 80); };
    const open = i === 14 || i === 4; if (fine) { const w = { u0: 0, u1: L, y0: FLOOR - 0.1, top: [[0, open ? DECK : rim], [L, open ? DECK : rim]] }; stones(m, inn.f, w, SMALL, i + 80); }
    if (!open && m.level > 0.5) { wall(out.f, DECK - 0.05, 0.45); coped(m, out.f, -0.05, L + 0.05, -0.03, 0.48, rim + 0.06, i * 5 + 2, 0.14); }
  }
  if (fine) flat(m, [[0, 0], ...DITCH, DITCH[0]], FLOOR, COBBLES);
  { // the flag's battery on the north west point, and the broad steps up to it (P1367)
    const t = S[10], A = toward(t, S[11], 2.3), B = toward(t, S[9], 6), I = [-12.3, -9.7], high = 40.45; flat(m, [A, t, B, I], high, TURF);
    for (const [p, q] of [[B, I], [I, A]]) { const { f, long } = between(W(p), W(q)), w = { u0: 0, u1: long, y0: DECK - 0.1, top: [[0, high + 0.1], [long, high + 0.1]] }; stones(m, f, w, SMALL, 91); coped(m, f, 0, long, -0.45, 0.05, high + 0.18, 44); }
    if (fine) { const { f, long } = between(W(I), W(A)), n = 8; for (let i = 0; i < n; i++) block(m, f, long - 1.9, long - 0.3, 0, 0.34 * (n - i), DECK + ((high + 0.1 - DECK) * i) / n - 0.02, DECK + ((high + 0.1 - DECK) * (i + 1)) / n, tint(CAP, i + 7), { c: 0.02, back: true }); }
    flagstaff(m, C, -12.8, -12.6, 40.3, 48.75, { guys: [[-16.6, -12, 40.5], [-9.6, -9.8, 38.8], [-9.5, -16.4, 40.6], [-18.5, -17, 35.2]], hold: 46.3, flag: [1.35, 0.78], turn: 3 });
  }
}

function guards(m) {
  const fine = m.level > 1;
  for (const [key, { a, b, eave, tip }] of Object.entries(ROOMS)) {
    const k = +key, [A, T, B, I] = room(k, k === 8 ? LONGROOM : a, b), how = k ? SMALL : { ...SMALL, tones: hexes([0x6e675c, 0x7b7266, 0x857b6c, 0x655e55, 0x8c8070]) };
    for (const [n, p, q] of [[0, B, I], [1, I, A]]) { // its two walls on the lawn
      const { f, long } = between(W(p), W(q)), holes = k === 0 && n === 0 ? [{ u0: 1.66, u1: 2.5, y0: 39.52, y1: 40.36, style: { split: [0.3, 0.7], vent: [0.5, 0, 0.5] }, deep: 0.07, paint: WHITE }] : tip && k !== 2 && n ? [{ u0: 1.5, u1: 2.35, y0: DECK, y1: eave - 0.1, style: 'door', leaf: 'boards', deep: 0.12, paint: gloss(0x4f6a5c), sill: false }] : [], top = k === 4 ? [[0, 40.2], [long * 0.3, 41.3], [long * 0.6, 40.7], [long, 41.1]] : [[0, eave], [long, eave]], w = { u0: 0, u1: long, y0: DECK - 0.1, top, holes };
      stones(m, f, w, how, k * 5 + n + 40);
      if (k === 4) { const g = f.back(0, -0.55); m.wall(g, { ...w, u0: -long, u1: 0, top: top.map(([u, y]) => [-u, y]).reverse(), look: how.look }); m.box(f, 0, long, -0.55, 0, 40, 40.15, CAP, { back: true }); ivyCoat(m, f, { u0: 0, u1: long, y0: DECK, y1: 41.3, spread: (u, y) => (y - 39.6 + wavy(u, 9)) * 1.2, seed: 12 + n }); }
    }
    if (!tip) continue; const main = k === 8 ? room(k, a, b) : [A, T, B, I], how2 = { kind: k ? SMALLSLATES : NEWSLATES, gold: lichen({ ridge: k ? 0.35 : 0.1, all: k ? 0.16 : 0.05, seed: k }), gauge: 0.17, wide: 0.24, trough: false, seed: k + 3, over: 0.13, hip: k ? RIDGE : of('concrete', 0x4a4b4a), thick: k ? 0.06 : 0.045, eave: k ? of('concrete', 0x6d665b) : WHITE, lip: k ? 0.06 : 0.1 };
    tentRoof(m, main.map(W), [...W(tip.slice(0, 2)), tip[2]], eave, how2);
    if (k === 8) { // the lower roof beside it, its ridge along the rampart and a gable at its end
      const { f, long } = between(W(A), W(T)), deep = b / 2, ridge = 42.1, u1 = long - a + 1.5, e = { left: () => -0.1, right: () => u1, kind: SMALLSLATES, gold: how2.gold, gauge: 0.17, wide: 0.24, trough: false, eave: how2.eave, lip: 0.06 }, off = -b * 0.49; // the room is a square a little askew
      slateSlope(m, f, { ...e, top: [-deep, ridge], foot: [0.13, eave - 0.06], seed: 5 }); const g = f.back(0, 0); slateSlope(m, g, { ...e, left: () => -u1, right: () => 0.1, top: [deep, ridge], foot: [-2 * off + 0.13, eave - 0.06], seed: 6 });
      const end = f.across(0, 0, -1), w = { u0: -b, u1: 0, y0: 40, top: [[-b, eave], [-deep, ridge - 0.04], [0, eave]] }, s = Math.sign((end.at(1, 0, 0)[0] - end.at(0, 0, 0)[0]) * f.n[0] + (end.at(1, 0, 0)[2] - end.at(0, 0, 0)[2]) * f.n[1]); if (s < 0) { w.u0 = 0; w.u1 = b; w.top = [[0, eave], [deep, ridge - 0.04], [b, eave]]; } stones(m, end, w, SMALL, 77);
    }
    if (k === 0) { // its chimney stands in the very point: rough stone, brick above
      const [u, v] = toward(T, [0, 0], 0.52), d = 0.3; oldStack(m, C, [u - d, u + d, v - d, v + d, 39.6, 41.5], LICHENED); if (fine) brickStack(m, C, { u, o: v, y0: 41.4, y1: 43.05, w: 0.52, l: 0.52, bricks: OLDBRICKS, mortar: LIME, pots: 0, seed: 4 }); else m.box(C, u - 0.27, u + 0.27, v - 0.27, v + 0.27, 41.4, 43.05, OLDBRICKS[0], { back: true });
      if (m.level > 2) for (const [p, q] of [[B, I], [I, A]]) { const { f, long } = between(W(p), W(q)); m.mesh.bar(f.at(-0.1, 0.2, eave - 0.03), f.at(long + 0.15, 0.2, eave - 0.03), 0.05, WHITE, 8); }
    }
  }
  const [u, v] = [8.6, -10.1], d = 1.8, ring = [[u + d, v + d], [u + d, v - d], [u - d, v - d], [u - d, v + d]], ends = ring.map(W); // the low roof over the way in from the gate
  ring.forEach((_, i) => { const { f, long } = between(ends[i], ends[(i + 1) % 4]), w = { u0: 0, u1: long, y0: DECK - 1, top: [[0, 39.2], [long, 39.2]] }; stones(m, f, w, SMALL, i + 20); });
  tentRoof(m, ends, [...W([u, v]), 41], 39.2, { kind: SMALLSLATES, trough: false, eave: of('concrete', 0x6d665b), lip: 0.06, hip: RIDGE, thick: 0.06 });
  for (const [x, z, s] of [[-14.6, 11.2, 0.3], [-11.2, -6.6, 1]]) if (fine) panelSunshade(m, C, x, z, DECK, { r: 1.35, high: 2.75, seed: s, colours: [0x2f6b57, 0x2b6351] });
}

const sash = (u0, u1, y0 = 40.55, y1 = 41.68, grid = [3, 2]) => ({ u0, u1, y0, y1, style: { split: [], grid }, make: 'sash', deep: 0.11, paint: WHITE, frame: 0.075 });
const WINDOWS = { 0: [sash(0.65, 1.6, 40.45, 41.7, [4, 3])], 1: [sash(2.08, 3.05)], 3: [sash(1, 1.9)], 15: [sash(0.25, 1.05), sash(2.95, 3.75)], 13: [sash(0.8, 1.75)], 12: [sash(1.55, 2.49)], 11: [sash(0.6, 1.05, 40.55, 41.68, [1, 2])], 5: [sash(1.3, 2.25)], 6: [sash(1.3, 2.25)], 8: [sash(0.7, 1.6)], 9: [sash(1.5, 2.45)] };
function keep(m) {
  const fine = m.level > 1;
  for (let i = 0; i < 16; i++) {
    const { f, long } = between(W(K[(i + 1) % 16]), W(K[i])), holes = WINDOWS[i] ?? []; m.wall(f, { u0: 0, u1: long, y0: fine ? FLOOR - 0.1 : DECK - 0.4, top: [[0, HEAD], [long, HEAD]], look: CEMENT, holes });
    m.box(f, -0.04, long + 0.04, -0.42, 0.05, HEAD - 0.1, HEAD + 0.03, tint(CEMENT, i, 0.1), { under: fine, back: true }); if (!fine) continue;
    m.box(f, 0, long, -0.01, 0.035, 42.56, 42.64, CEMENT, { under: true }); m.wall(f.back(0, -0.4), { u0: -long, u1: 0, y0: 42.5, top: [[-long, HEAD - 0.05], [0, HEAD - 0.05]], look: CEMENT });
    bareStones(m, f, { u0: 0.05, u1: long - 0.05, y0: FLOOR, y1: 42.5, much: i > 9 && i < 15 ? 0.5 : 0.24, holes, seed: i + 1 }); if (m.level > 2) streaks(m, f, { top: [[0.05, HEAD - 0.12], [long - 0.05, HEAD - 0.12]], foot: 39.6, o: 0.01, many: Math.round(long * 22), tones: [0x8a8378, 0x8f887d, 0x9b9489, 0x857e73].map((h) => of('render', h)), seed: i + 5 });
    if (i === 15) downpipe(m, f, 1.6, 0, FLOOR, 42.2, gloss(0x24262a, 'black')); if (i === 10) m.pipe(f, 0.3, 0, FLOOR, 43.05);
  }
  flat(m, [[0, 0], ...K, K[0]], 42.56, LEAD);
  // two roofs side by side with a gutter between
  const R = 46.95, E = 42.72, V = 44.82, e = 2, w = -2.35, v = -0.17, N = C.back(), Ea = C.across(0, 0, 1), We = C.across(0, 0, -1), how = { kind: SLATES, trough: false, eave: of('concrete', 0x6d665b), lip: 0.05, gauge: 0.2, wide: 0.3 };
  const slope = (f, top, foot, [l0, l1, lk], [r0, r1, rk], seed, more) => { const run = Math.hypot(foot[0] - top[0], foot[1] - top[1]), K2 = lk ?? rk, knee = K2 && run * K2, go = (a, b, k) => (d) => (k ? a + (b - a) * Math.min(1, d / (run * k)) : a + ((b - a) * d) / run); slateSlope(m, f, { ...how, top, foot, left: go(l0, l1, lk), right: go(r0, r1, rk), knees: knee ? [knee] : [], gold: lichen({ ridge: 0.2, all: 0.14, seed }), seed, ...more }); };
  slope(N, [1.8, R], [6.2, E], [-e, -6.35], [-e, -v, 0.5], 1); slope(N, [1.8, R], [6.2, E], [-w, -v, 0.5], [-w, 6.35], 2); slope(C, [3, R], [6.6, E], [e, v, 0.5], [e, 6.35], 3); slope(C, [3, R], [6.6, E], [w, -6.35], [w, v, 0.5], 4);
  slope(Ea, [e, R], [6.35, E], [-3, -6.6], [1.8, 6.2], 5); slope(We, [-w, R], [6.35, E], [-1.8, -6.2], [3, 6.6], 6, { gold: lichen({ ridge: 0.75, all: 0.14, seed: 6 }) }); slope(We, [-e, R], [-v, V], [-1.8, -4], [3, 4.8], 7); slope(Ea, [w, R], [v, V], [-3, -4.8], [1.8, 4], 8);
  for (const [u, s] of [[e, 1], [w, -1]]) { crest(m, C, [u, -1.8, R], [u, 3, R], RIDGE, 0.09); for (const [p, q, y] of [[6.35 * s, -6.2, E], [6.35 * s, 6.6, E], [v, -4, V], [v, 4.8, V]]) crest(m, C, [u, q < 0 ? -1.8 : 3, R], [p, q, y + 0.03], RIDGE, 0.085); }
  // chimneys
  const brick = (u, o, y0, y1, a, l, seed, pots = 0) => (fine ? brickStack(m, C, { u, o, y0, y1, w: a, l, bricks: BRICKS, mortar: LIME, pots, seed }) : m.box(C, u - a / 2, u + a / 2, o - l / 2, o + l / 2, y0, y1, BRICKS[0], { back: true }));
  brick(1.8, 2.4, 45.6, 47.36, 0.62, 0.9, 1); if (fine) { m.box(C, 1.46, 2.14, 1.92, 2.88, 46.98, 47.1, of('render', 0xc9c4b8), { back: true, under: true }); plainPot(m, C, 1.8, 2.4, 47.34, { high: 0.5, look: of('concrete', 0x8c4634) }); cowl(m, C, 1.8, 2.4, 47.86); } brick(-2.1, -0.7, 45.6, 47.53, 0.62, 0.9, 2);
  oldStack(m, C, [1.28, 1.92, -0.98, -0.02, 45.4, 47.5], LICHENED); oldStack(m, C, [-2.54, -1.86, 1.72, 2.68, 45.4, 47.62], LICHENED); oldStack(m, C, [-1.79, -1.21, -6.66, -6.08, 42.5, 44.85], LICHENED); m.box(C, -1.84, -1.16, -6.71, -6.03, 44.8, 45.05, tint(CAP, 3), { back: true, under: true }); m.box(C, -1.74, -1.26, -6.61, -6.13, 45.05, 45.23, tint(CAP, 5), { back: true });
  brick(5.55, -6.3, 42.5, 44.2, 0.45, 0.5, 3); if (fine) { const { f, long } = between(W(K[15]), W(K[14])); m.wall(f, { u0: long - 1, u1: long, o: 0.02, y0: 40.9, top: [[long - 1, 43.1], [long, 43.1]], look: of('concrete', 0x76594a) }); }
  // dormers
  const light = { rise: 0.12, into: 1.1 };
  if (m.level > 0.5) for (const u of [-3.95, -0.25]) leadDormer(m, Ea, 5.8, { u0: u - 0.36, u1: u + 0.36, y0: 43.02, y1: 43.58, ...light });
  if (m.level > 0.5) for (const u of [0.75, 1.9]) leadDormer(m, C, 6.1, { u0: u - 0.38, u1: u + 0.38, y0: 43.25, y1: 43.9, ...light });
  leadDormer(m, N, 5.75, { u0: -3, u1: -1.72, y0: 43.22, y1: 44.02, style: 4, rise: 0.03, into: 1.4 });
  if (fine) { // the outside stair, from the lawn over the ditch to the leads
    const p = [-2, 12.1], q = [-4.6, 8.3], l = Math.hypot(q[0] - p[0], q[1] - p[1]), a = W(p), b = W(q), g = new Frame(a[0], a[1], b[1] - a[1], a[0] - b[0]); timberSteps(m, g, [-0.5, 0.5], [0, DECK], [l, 42.3], { n: 19, tread: of('boards', 0x5a5046), side: of('boards', 0x40382f), rail: of('boards', 0x4a4138) });
    m.box(C, -5.9, -3, 7, 9.4, 42.2, 42.34, of('boards', 0x4a4138), { under: true, back: true }); for (const u of [-5.7, -3.2]) m.box(C, u - 0.07, u + 0.07, 9.1, 9.24, FLOOR, 42.2, of('boards', 0x40382f), { back: true });
    thinRails(m, C, [[-6.3, 6.6], [-5.8, 9.2], [-3.2, 9.5]], 42.35, 43.4, gloss(0x2a2c2e, 'black'));
  }
}

function gate(m) { // read from P1570, close to
  const { f } = side(13), fine = m.level > 1, mid = 4, half = 0.62, a = mid - 0.86, b = mid + 0.86, wide = 1.08, out = 0.3, eave = 41.05, STONE = of('concrete', 0x958a77), box = (u0, u1, o0, o1, y0, y1, look) => m.box(f, u0, u1, o0, o1, y0, y1, look, { under: true, back: true });
  // a round of the block's three sides in squared stones: [half its width, how far out, foot, head]
  const coat = (w, o, y0, y1, holes, seed) => { const g = new Frame(...xz(f, 0, o), ...f.t), how = { ...SMALL, high: [0.24, 0.36], tones: hexes([0x948975, 0x9d927d, 0x8a7f6c, 0xa39781, 0x857a68]), look: of('coursed', 0x928773) }; stones(m, g, { u0: mid - w, u1: mid + w, y0, top: [[mid - w, y1], [mid + w, y1]], holes }, how, seed); for (const [u, way] of [[mid - w, -1], [mid + w, 1]]) { const e = f.across(u, 0, way), [p, q] = way < 0 ? [-1.6, o] : [-o, 1.6]; stones(m, e, { u0: p, u1: q, y0, top: [[p, y1], [q, y1]] }, how, seed + way); } };
  const slit = fine ? [{ u0: mid - 0.05, u1: mid + 0.05, y0: 39.86, y1: 40.14, style: null, deep: 0.25, sill: false }] : [], niche = fine ? [{ u0: mid - 0.24, u1: mid + 0.24, y0: 40.52, y1: 40.95, style: null, deep: 0.1, sill: false }] : [];
  coat(b - mid, out, 38.95, 40.3, slit, 5); coat(wide, out + 0.2, 40.42, eave, niche, 9); m.wall(f.back(0, -1.6), { u0: -mid - wide, u1: -mid + wide, y0: DECK, top: [[-mid - wide, eave], [-mid + wide, eave]], look: SMALL.look });
  box(mid - wide - 0.1, mid + wide + 0.1, -1.7, out + 0.31, eave, eave + 0.14, tint(STONE, 2)); tentRoof(m, [[mid - wide, -1.6], [mid - wide, out + 0.2], [mid + wide, out + 0.2], [mid + wide, -1.6]].map(([u, o]) => xz(f, u, o)), [...xz(f, mid, -0.55), 41.72], eave + 0.15, { kind: SMALLSLATES, trough: false, over: 0.1, eave: of('concrete', 0x6d665b), lip: 0.04, hip: RIDGE, thick: 0.035 });
  if (!fine) { m.flat(f, [[mid - half, 0.55, 36.35], [mid + half, 0.55, 36.35], [mid + half, 0.4, 38.42], [mid - half, 0.4, 38.42]], [0, 1, 0], DARK); box(mid - wide, mid + wide, 0, out + 0.2, 40.2, 40.42, STONE); }
  if (fine) {
    for (const [k, y] of [[0, 40.2], [0.07, 40.28], [0.15, 40.36]]) box(a - k, b + k, -0.3, out + 0.05 + k, y, y + 0.09, tint(STONE, y * 3)); // stepping out under the block
    m.flat(f, [[mid - 0.06, out - 0.24, 39.8], [mid + 0.06, out - 0.24, 39.8], [mid + 0.06, out - 0.24, 40.2], [mid - 0.06, out - 0.24, 40.2]], [0, 1, 0], DARK); m.flat(f, [[mid - 0.25, out + 0.1, 40.5], [mid + 0.25, out + 0.1, 40.5], [mid + 0.25, out + 0.1, 40.96], [mid - 0.25, out + 0.1, 40.96]], [0, 1, 0], tint(STONE, 7)); box(mid - 0.05, mid + 0.05, out - 0.01, out + 0.006, 39.95, 39.98, DARK); box(mid - 0.09, mid + 0.09, out, out + 0.016, 40.03, 40.12, DARK);
    // the Queen's letters in a moulded frame under a small cornice, and the year in the lintel
    const CUT = of('concrete', 0xa99d87), SHADE = of('concrete', 0x6b6252), P = [mid - 0.43, mid + 0.43, 39.06, 39.58], o = out + 0.012; box(P[0], P[1], out - 0.05, o, P[2], P[3], tint(STONE, 11)); for (const [e, h] of [[0, 0.05], [0.09, 0.025]]) for (const [u0, u1, y0, y1] of [[P[0] + e, P[1] - e, P[2] + e, P[2] + e + h], [P[0] + e, P[1] - e, P[3] - e - h, P[3] - e], [P[0] + e, P[0] + e + h, P[2] + e, P[3] - e], [P[1] - e - h, P[1] - e, P[2] + e, P[3] - e]]) box(u0, u1, o - 0.01, o + 0.03, y0, y1, CUT);
    lettering(m, f, 'star castle ER', { mid: mid + 0.012, o: o + 0.004, y: 39.185, high: 0.265, wide: 0.47, look: SHADE }); lettering(m, f, 'star castle ER', { mid, o: o + 0.02, y: 39.195, high: 0.265, wide: 0.47, look: CUT });
    for (const [k, y] of [[0.03, 39.6], [0.08, 39.65], [0.13, 39.7]]) box(P[0] - k - 0.04, P[1] + k + 0.04, out - 0.05, out + 0.04 + k, y, y + 0.055, tint(STONE, y * 5));
    for (const [s, e] of [[-half - 0.22, -half], [half, half + 0.22]]) for (let y = 34.6, i = 0; y < 38.44; i++) { const h = Math.min(38.45 - y, i === 2 || i === 0 ? 1.1 : 0.85); box(mid + s, mid + e, -0.2, out, y, y + h - 0.006, tint(STONE, i * 1.3 + s, 0.16)); if (m.level > 2) box(s < 0 ? mid + e - 0.05 : mid + s, s < 0 ? mid + e : mid + s + 0.05, out - 0.02, out + 0.022, y, y + h, tint(STONE, i + s, 0.16)); y += h; }
    for (const [u0, u1] of [[mid - half - 0.24, mid - half + 0.01], [mid + half - 0.01, mid + half + 0.24]]) box(u0, u1, -0.2, out + 0.16, 34.6, 36.95, tint(STONE, u0)); // the jambs' feet stand out past the wall's slope
    box(mid - half - 0.22, mid + half + 0.22, -0.2, out, 38.45, 38.82, tint(STONE, 4)); box(mid - half - 0.03, mid + half + 0.03, out - 0.02, out + 0.022, 38.45, 38.5, STONE); lettering(m, f, 'star castle 1593', { mid, o: out + 0.006, y: 38.57, high: 0.17, wide: 0.66, look: SHADE }); for (const [k, y] of [[0.05, 38.82], [0.1, 38.88]]) box(a - k, b + k, -0.1, out + k, y, y + 0.065, tint(STONE, y * 7));
    const D = [mid - half, mid + half]; for (const [u, n] of [[D[0], 1], [D[1], -1]]) m.flat(f, [[u, out - 0.02, 36.3], [u, -1.9, 36.3], [u, -1.9, 38.46], [u, out - 0.02, 38.46]], [n, 0, 0], of('concrete', 0x5d554a)); m.flat(f, [[D[0], out - 0.02, 38.45], [D[1], out - 0.02, 38.45], [D[1], -1.9, 38.45], [D[0], -1.9, 38.45]], [0, 0, -1], of('concrete', 0x4a443b)); m.flat(f, [[D[0], 0.5, 36.36], [D[1], 0.5, 36.36], [D[1], -1.9, 36.36], [D[0], -1.9, 36.36]], [0, 0, 1], COBBLES); m.flat(f, [[D[0], -1.9, 36.3], [D[1], -1.9, 36.3], [D[1], -1.9, 38.46], [D[0], -1.9, 38.46]], [0, 1, 0], DARK);
  }
  { // the bell in its arch on the wall's top beside it: squared piers with a moulding at their heads, a round arch of cut stones
    const c = 0.78, w = 0.73, r = 0.35, y = topOf(13), spring = 41.82, o0 = -0.95, n = fine ? 12 : 4, arc = (R, i, o) => { const t = (i / n) * Math.PI; return [c - R * Math.cos(t), o, spring + 0.08 + R * Math.sin(t)]; }, top = 0.62;
    box(c - w - 0.1, c + w + 0.1, o0 - 0.06, 0.06, y, y + 0.12, tint(STONE, 1));
    for (const [p, q] of [[c - w, c - r], [c + r, c + w]]) { for (let i = 0; i < (fine ? 3 : 1); i++) { const N = fine ? 3 : 1, h = (spring - y - 0.12) / N; box(p, q, o0, 0, y + 0.12 + h * i, y + 0.12 + h * (i + 1) - (fine ? 0.006 : 0), tint(STONE, i * 3 + p, 0.2)); } box(p - (p < c ? 0.07 : 0.02), q + (p < c ? 0.02 : 0.07), o0 - 0.05, 0.05, spring, spring + 0.08, tint(STONE, p)); }
    for (let i = 0; i < n; i++) { const l = tint(STONE, i * 2.3, 0.14), at = ((i + 0.5) / n) * Math.PI, d = [-Math.cos(at), 0, Math.sin(at)]; for (const [o, s] of [[0, 1], [o0, -1]]) m.flat(f, [arc(r, i, o), arc(r, i + 1, o), arc(top, i + 1, o), arc(top, i, o)], [0, s, 0], l); m.flat(f, [arc(top, i, 0.03), arc(top, i + 1, 0.03), arc(top, i + 1, o0 - 0.03), arc(top, i, o0 - 0.03)], d, l); m.flat(f, [arc(r, i, 0), arc(r, i + 1, 0), arc(r, i + 1, o0), arc(r, i, o0)], d.map((v) => -v), l); }
    if (fine) { const [x, , z] = f.at(c, -0.48, 0), IRON = gloss(0x24241f, 'black'), Y = 41.38; m.mesh.lathe({ x, z, sides: m.level > 2 ? 18 : 8, rings: [[0.001, Y + 0.02], [0.17, Y + 0.02], [0.19, Y], [0.19, Y + 0.02], [0.155, Y + 0.07], [0.125, Y + 0.16], [0.11, Y + 0.26], [0.09, Y + 0.31], [0.001, Y + 0.33]], ...IRON }); box(c - r, c + r, -0.53, -0.43, Y + 0.33, Y + 0.45, IRON); m.mesh.bar(f.at(c + 0.22, -0.48, Y + 0.4), f.at(c + 0.3, -0.48, Y + 0.02), 0.014, IRON, 5); m.mesh.bar(f.at(c, -0.48, Y + 0.05), f.at(c, -0.48, Y - 0.05), 0.03, IRON, 6); }
  }
  bridge(m, f);
}

function bridge(m, f) { // the way in: cobbles between rough walls, with a return to the right at its end, and worn steps down to the drive past a pier with a lantern
  const fine = m.level > 1, L = 7.2, y = 36.3, a = 3.3, b = 4.9, t = 0.45, end = 11.2, low = 33.9, top = 37.05;
  m.flat(f, [[a, 0.4, y], [b, 0.4, y], [b, L, y], [a, L, y]], [0, 0, 1], COBBLES);
  const free = (p, q, ...more) => along(xz(f, ...p), xz(f, ...q), ...more), along = (A, B, foot, head, seed, wide = t) => { for (const [c, d, o] of [[A, B, 0], [B, A, wide]]) { const { f: g, long } = between(c, d); stones(m, g, { u0: 0, u1: long, o, y0: foot, top: [[0, head], [long, head]] }, SMALL, seed + o); } const { f: g, long } = between(A, B); coped(m, g, -0.02, long + 0.02, -wide - 0.03, 0.03, head + 0.1, seed * 3, 0.14); for (const [u, s] of [[0, -1], [long, 1]]) m.flat(g, [[u, 0, foot], [u, -wide, foot], [u, -wide, head], [u, 0, head]], [s, 0, 0], SMALL.look); };
  free([a, 0.3], [a, L - 0.4], 33.2, top, 31); free([b + t, 0.3], [b + t, L], 33.2, top, 32); free([b + t, L], [b + 3, L], 33.2, 36.95, 33);
  if (m.level > 0.5) { const line = [[-65.2, -664.4], [-67, -667], [-72.2, -670.8], [-77.2, -674.4]]; line.slice(1).forEach((q, i) => along(q, line[i], 32.6, 34.75 - i * 0.12, 34 + i)); along([-61.3, -657.4], [-59.2, -660.9], 32.8, 34.9, 38); } // the bank's wall along the drive (P473, P1367)
  // Steps worn round at their edges, each of two or three long stones, the upper two bowed.
  const N = fine ? 9 : 3, rise = (y - low) / N, tread = (end - L) / N; for (let i = 0; i < N; i++) {
    const q = y - rise * i, p = L + tread * i, u0 = a - 0.1 - Math.max(0, i - 1) * 0.1, u1 = b + 0.35 + i * 0.1, cuts = m.level > 2 ? [u0, u0 + (u1 - u0) * (0.3 + 0.25 * chance(i * 3.3)), u1] : [u0, u1]; if (m.level < 2) { m.box(f, u0, u1, p, p + tread + 0.06, 33, q, tint(CAP, i * 1.9, 0.25)); continue; }
    for (let k = 1; k < cuts.length; k++) { const c = cuts[k - 1], d = cuts[k], bow = (u) => (i < 2 ? 0.22 * (1 - (2 * (u - u0) / (u1 - u0) - 1) ** 2) : 0); block(m, f, c + 0.006, d - 0.006, p - 0.1, p + tread + 0.05, q - rise - 0.12, q, tint(of('concrete', 0x948a78), i * 1.9 + k, 0.22), { c: 0.055, way: ([u, o, h]) => [u, o + (o > p + 0.1 ? bow(u) : 0), h - (h > q - 0.1 ? 0.025 * Math.sin(u * 3 + i) ** 2 : 0)] }); }
  }
  // The pier at the left wall's end, as high as a door, its lantern on a board of red paint, and a granite trough at its foot.
  const u0 = a - 1, u1 = a, o0 = L - 0.4, o1 = L + 0.6, c = (u0 + u1) / 2, GRIT = { ...BROWN, tones: hexes([0x9c907b, 0x8f836e, 0xa69a84, 0x938166]), high: [0.5, 0.8], long: [0.8, 1.3], split: 0.15, swell: 0.03, rag: 0.04, look: of('coursed', 0x978b76) }, head = 37.35;
  for (const [g, w] of [[f, [u0, u1, o1]], [f.back(0, 0), [-u1, -u0, -o0]], [f.across(0, 0, 1), [-o1, -o0, u1]], [f.across(0, 0, -1), [o0, o1, -u0]]]) stones(m, g, { u0: w[0], u1: w[1], o: w[2], y0: 33, top: [[w[0], head], [w[1], head]] }, GRIT, 41 + w[0]); m.box(f, u0 - 0.02, u1 + 0.02, o0, o1 + 0.02, head - 0.02, head + 0.1, tint(CAP, 4), { back: true, under: true });
  if (fine) { const R = of('concrete', 0x7d5546), ring = (w, h, o, look) => m.flat(f, [[c, h], [c + w, h * 0.5], [c + w * 0.8, -h * 0.8], [c, -h], [c - w * 0.8, -h * 0.8], [c - w, h * 0.5]].map(([u, v]) => [u, o, 36.45 + v]), [0, 1, 0], look); ring(0.13, 0.27, o1 + 0.045, R); carriageLamp(m, f, c, o1 + 0.04, 36.62, 0.14); }
  if (fine) { const [p, q, r, s, h] = [a - 0.68, a + 0.02, o1 + 0.03, o1 + 0.48, 35.3], G = of('concrete', 0xa39c8c), put = (...v) => m.box(f, ...v, G, { back: true, under: true }); put(p, q, r, s, h - 0.42, h - 0.1); for (const v of [[p, q, r, r + 0.07], [p, q, s - 0.07, s], [p, p + 0.07, r, s], [q - 0.07, q, r, s]]) put(...v, h - 0.12, h); m.box(f, p + 0.06, q - 0.06, r, s - 0.05, 33, h - 0.42, tint(CAP, 8)); }
}

// The pale rocks set along both sides of the path (P1572), from tools/scenery/own/starcastle.json.
const stonesByPath = (m) => { if (m.level > 1) own.gardens.starcastle.forEach(([, x, z, y, size], i) => crag(m, [x, y, z], size * 0.8, y + size * (0.7 + 0.5 * chance(i)), i + 3, PATHSTONES)); };
export const starCastle = (mesh, level, _, Maker) => { const m = new Maker(mesh, level); for (const part of [rampart, deck, guards, keep, gate, stonesByPath]) part(m); };
export const STAR_CASTLE = { 72499436: starCastle, 991175217: () => {} }; // the second: a shed the map has by the gate, which no photograph shows; the gate's own block was probably taken for it
