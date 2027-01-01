// The west end of the terrace on the south side of the Park, Hugh Town: a narrow granite house with a white door (OpenStreetMap 992433965), Shearwater House, pebbledashed with red trim (992433966), and the granite
// house at the corner of the lane (992433967). P1389 and P1140 from the Parade, solved together with the houses across the Park; their fronts from the air, P24, and their backs, P22 and P92.
// Judged: the narrow house's lower window (a tree hides it in P24), its garden wall, the backs' openings, and all behind the porches. Red barriers in P1140 are left out as passing things.
// u runs along the front from left to right as seen from the Parade, o out to it; heights are above mean sea level.
import OWN from './own.gen.js';
import { clippedHedge, plant } from '../garden.js';
import { ashlar, block, brickStack, chance, gutter, hippedDormer, pipe, ridge } from '../kit.js';
import { Frame, lin } from '../parts.js';
import { granite, lichen } from '../recipes.js';
import { BLACK, CEMENT, FOOT, PAVE, SILL, WHITE, behind } from './parade.js';
import { boxSash as sash, sills } from '../kit/windows.js';
import { built as made, gloss, of } from '../kit/basics.js';
import { chimneyPot as pot, shaft } from '../kit/chimneys.js';
import { hippedSlope as side } from '../kit/roofs.js';
import { kerbRailings as rails } from '../kit/metal.js';

const F = new Frame(391.84, -510.53, -0.9992, 0.0389), B = F.back(0, 0), WALL = 9.12, FALL = 0.64, MID = -3.5, slope = (o) => 9.21 - FALL * o, RIDGE = slope(MID), REAR = -7.0, LOW = RIDGE + (REAR - MID) * 0.6, down = (o) => RIDGE + (o - MID) * 0.6, roofed = (o) => (o < MID ? 99 : slope(o));
const RED = gloss(0x7d1c1e, 'red'), DEEP = gloss(0x86191d, 'red'), GREEN = gloss(0x8fa79a, 'grey'), GREY = gloss(0x7b8388, 'grey'), TEAL = gloss(0x2f8a90, 'blue'), CREAMPOT = of('concrete', 0xc9b48c), DASH = of('render', 0x968d80), INSIDE = of('render', 0x9b9d99), BACK = of('squared', 0x8f8574), WASH = of('render', 0xe6e2d8), HUNG = of('slate', 0x9a968c), SLATE = of('slate', 0x5f5c56), OLD = of('concrete', 0x8c8372);
const WARM = [0x8d8172, 0x978a7a, 0x837869, 0xa19484, 0x8b8074, 0x7b7063, 0x9a8e80].map(lin), ROUGH = [0x8b8072, 0x958a7c, 0x7e7569, 0x9f9486, 0x867e74, 0x756d64, 0x8f8476, 0xa89d8f].map(lin), BRICKS = [0x86695a, 0x917262, 0x785d50, 0x9b7a66, 0x8a7260].map((c) => of('concrete', c)), LIME = of('concrete', 0x9a8b78);
const SLATES = { slate: [0x66625c, 0x6e6a64, 0x5e5a55, 0x767168], growth: [0x7e704f, 0x776b51, 0x887852, 0x716852], gauge: 0.2 };
const three = (u0, u1, y0, y1, more) => sash(u0, u1, y0, y1, 3, more), HOUSES = {
  992433965: { a: 0, b: 5.55, up: [three(2.25, 3.05, 7.45, 8.78), three(4.7, 5.52, 7.45, 8.78)], low: [three(1.9, 2.8, 4.95, 6.4)], dormers: [], yard: 4.4 },
  992433966: { a: 5.55, b: 14.8, up: [three(8.0, 8.8, 7.45, 8.78), three(10.46, 11.26, 7.45, 8.78), three(12.83, 13.59, 7.45, 8.78)], low: [], dormers: [8.45, 12.55], yard: 4.4 },
  992433967: { a: 14.8, b: 24.31, up: [three(16.08, 16.94, 7.45, 8.78), three(18.36, 19.2, 7.45, 8.78), three(20.97, 21.87, 7.45, 8.78)], low: [three(16.08, 16.94, 4.9, 6.39), three(20.97, 21.87, 4.9, 6.39)], dormers: [17.48, 21.45], yard: 4.2 },
};

// Painted lattice, bars laid cornerwise in a frame, over a place of a wall's frame. Further off a paler board.
function lattice(m, f, u0, u1, y0, y1, o, step = 0.115) {
  if (m.level < 3) { m.box(f, u0, u1, o - 0.02, o, y0, y1, gloss(0xd3d6d2), { under: true, back: true }); return; }
  for (const [a, b, p, q] of [[u0, u0 + 0.03, y0, y1], [u1 - 0.03, u1, y0, y1], [u0, u1, y0, y0 + 0.03], [u0, u1, y1 - 0.03, y1]]) block(m, f, a, b, o - 0.03, o, p, q, WHITE, { c: 0.003, back: true });
  const W = u1 - u0, H = y1 - y0, w = 0.013; for (const s of [1, -1]) for (let c = -H; c < W; c += step) { // u = c + t (or mirrored), y = t
    const t0 = Math.max(0, -c), t1 = Math.min(H, W - c); if (t1 - t0 < 0.02) continue; const at = (t, e) => [s > 0 ? u0 + c + t + e : u1 - c - t + e, o - 0.012 - (s > 0 ? 0 : 0.008), y0 + t]; for (const n of [1, -1]) m.flat(f, [at(t0, -w), at(t0, w), at(t1, w), at(t1, -w)], [0, n, 0], WHITE); }
}
const cornice = (m, u0, u1, y, out) => { if (m.level < 1) { m.box(F, u0, u1, 0, out, y, y + 0.12, RED, { under: true }); return; } block(m, F, u0 + 0.04, u1 - 0.04, 0, out - 0.05, y - 0.04, y + 0.03, RED, { c: 0.01 }); block(m, F, u0, u1, 0, out, y + 0.03, y + 0.12, RED, { c: 0.018 }); };

// Shearwater's two windows below: a wide sash between two narrow ones in a white case under a red cornice.
function triple(m, u0, u1) {
  const O = 0.1, y0 = 4.95, y1 = 6.6, a = u0 + 0.15, b = u1 - 0.15, s = 0.24, g = { frame: 0.03, deep: 0.03 }, holes = [sash(a, a + s, 5.12, 6.42, 1, { ...g, style: { grid: [1, 4] } }), three(a + s + 0.1, b - s - 0.1, 5.12, 6.42, { frame: 0.05, deep: 0.03 }), sash(b - s, b, 5.12, 6.42, 1, { ...g, style: { grid: [1, 4] } })];
  if (m.level < 1) { m.box(F, u0, u1, 0, O, y0, y1, WHITE, { under: true }); m.window(F, O + 0.01, { ...holes[1] }); } else { m.wall(F, { u0, u1, o: O, y0, top: [[u0, y1], [u1, y1]], look: WHITE, holes }); for (const [u, n] of [[u0, -1], [u1, 1]]) m.flat(F, [[u, 0, y0], [u, O, y0], [u, O, y1], [u, 0, y1]], [n, 0, 0], WHITE); m.flat(F, [[u0, 0, y0], [u1, 0, y0], [u1, O, y0], [u0, O, y0]], [0, 0, -1], WHITE); }
  if (m.level > 1) { for (const u of [u0, u1 - 0.13]) block(m, F, u, u + 0.13, O, O + 0.03, y0 + 0.05, y1, WHITE, { c: 0.008 }); block(m, F, u0 - 0.03, u1 + 0.03, 0, O + 0.07, y0 - 0.02, y0 + 0.05, WHITE, { c: 0.008 }); }
  cornice(m, u0 - 0.13, u1 + 0.13, y1 + 0.02, 0.24);
}

// A porch of lattice before a door: [u0, u1] its front, D deep; the head is kind 'sun' (fans of thin bars) or 'arch' (a round-headed opening).
function porch(m, u0, u1, D, y0, y1, kind) {
  const near = m.level > 2, p = 0.24, H = kind === 'sun' ? 0.36 : 0.3, L = F.across(u0, 0, -1), R = F.across(u1, 0, 1); for (const [g, s] of [[L, 1], [R, -1]]) { const a = s > 0 ? 0 : -D, b = s > 0 ? D : 0; for (const n of [1, -1]) m.flat(g, [[a, n * 0.012, y0], [b, n * 0.012, y0], [b, n * 0.012, y1], [a, n * 0.012, y1]], [0, n, 0], n > 0 ? WHITE : INSIDE); }
  lattice(m, F, u0, u0 + p, y0, y1 - (kind === 'sun' ? H : 0), D); lattice(m, F, u1 - p, u1, y0, y1 - (kind === 'sun' ? H : 0), D);
  if (kind === 'sun') { const n = 3, a = u0, b = u1, w = (b - a) / n; m.box(F, a, b, D - 0.03, D, y1 - 0.03, y1, WHITE, { under: true, back: true }); m.box(F, a, b, D - 0.03, D, y1 - H, y1 - H + 0.03, WHITE, { under: true, back: true }); if (!near) { m.box(F, a, b, D - 0.02, D - 0.01, y1 - H, y1, gloss(0xd3d6d2), { back: true }); } else for (let i = 0; i < n; i++) { const c = [a, a + w, a + w * 2][i], q = c + w, bar = (r, s) => m.mesh.bar(F.at(r[0], D - 0.015, r[1]), F.at(s[0], D - 0.015, s[1]), 0.009, WHITE, 4), lo = y1 - H + 0.03, hi = y1 - 0.03; bar([c, lo], [c, hi]); bar([q, lo], [q, hi]);
    if (i === 1) { const k = (c + q) / 2, h = (lo + hi) / 2; bar([c, h], [k, hi]); bar([k, hi], [q, h]); bar([q, h], [k, lo]); bar([k, lo], [c, h]); bar([c, lo], [k, hi]); bar([q, lo], [k, hi]); } else { const o = i ? [q, lo] : [c, lo], s = i ? -1 : 1; for (let j = 0; j <= 6; j++) { const t = (j / 6) * 1.5708, r = Math.min(w / Math.max(0.001, Math.cos(t)), (hi - lo) / Math.max(0.001, Math.sin(t))); bar(o, [o[0] + s * Math.cos(t) * r, lo + Math.sin(t) * r]); } } } }
  else { const a = u0 + p, b = u1 - p, c = (a + b) / 2, r = (b - a) / 2, s = y1 - H - r * 0.55, n = near ? 12 : 6; m.box(F, u0, u1, D - 0.03, D, y1 - 0.05, y1, WHITE, { under: true, back: true }); // the arch: what is left over it in small upright bars
    for (let i = 0; i < n; i++) { const p0 = a + ((b - a) * i) / n, p1 = a + ((b - a) * (i + 1)) / n, y = (u) => s + r * 0.55 * Math.sqrt(Math.max(0, 1 - ((u - c) / r) ** 2)), bar = (q, v, w2) => m.mesh.bar(F.at(q[0], D - 0.015, q[1]), F.at(v[0], D - 0.015, v[1]), w2, WHITE, 4); if (near) { bar([p0, y(p0)], [p1, y(p1)], 0.018); bar([(p0 + p1) / 2, y((p0 + p1) / 2)], [(p0 + p1) / 2 + (i < n / 2 ? -0.07 : 0.07), y1 - 0.04], 0.009); bar([(p0 + p1) / 2, y((p0 + p1) / 2)], [(p0 + p1) / 2 + (i < n / 2 ? 0.07 : -0.07), y1 - 0.04], 0.009); } else for (const k of [1, -1]) m.flat(F, [[p0, D - 0.01, y(p0)], [p1, D - 0.01, y(p1)], [p1, D - 0.01, y1], [p0, D - 0.01, y1]], [0, k, 0], WHITE); } }
  m.box(F, u0 - 0.03, u1 + 0.03, 0, D + 0.04, y1, y1 + 0.05, kind === 'sun' ? RED : WHITE, { under: true }); if (kind === 'sun') cornice(m, u0 - 0.1, u1 + 0.1, y1 + 0.02, D + 0.12);
}

function dormer(m, c) { hippedDormer(m, F, -1.07, { a0: c - 0.54, a1: c + 0.54, u0: c - 0.54, u1: c + 0.54, y0: 9.86, step: 10.0, eave: 11.13, rise: 0.36, glass: [c - 0.38, c + 0.38, 10.02, 11.03], roof: roofed, look: WHITE, cheeks: HUNG, cover: SLATE, style: { split: [], grid: [3, 4] }, make: 'sash' }); }
function backDormer(m, c) { const e = 10.95, o = -5.3; hippedDormer(m, B, -o, { a0: -c - 0.55, a1: -c + 0.55, u0: -c - 0.55, u1: -c + 0.55, y0: down(o) - 0.05, step: down(o) + 0.1, eave: e, rise: 0.36, glass: [-c - 0.38, -c + 0.38, down(o) + 0.15, e - 0.1], roof: (p) => (p < -MID ? 99 : down(-p)), look: WHITE, cheeks: HUNG, cover: SLATE, style: { split: [], grid: [2, 2] }, make: 'sash' }); }

// The front wall, the roof over it, gutters, the back wall.
function shell(m, id, holes, wall, board) {
  const h = HOUSES[id], { a, b } = h, near = m.level > 2, fine = m.level > 1, some = m.level > 0.5, all = [...h.up, ...h.low, ...holes], w = { u0: a, u1: b, y0: FOOT, top: [[a, WALL], [b, WALL]], holes: all }; wall(w); sills(m, F, [...h.up, ...h.low]);
  const grown = lichen({ ridge: 0.5, all: 0.1, left: 0.5, right: 0.5, long: b - a, seed: a + 2 }); side(m, F, a, b, [MID, RIDGE], [0.2, slope(0.2)], { ...SLATES, grown, seed: a + 5 }); side(m, F, a, b, [MID, RIDGE], [REAR - 0.15, down(REAR - 0.15)], { ...SLATES, grown, seed: a + 8 });
  if (fine) ridge(m, F, a, b, MID, RIDGE + 0.09, 0.62, OLD); if (some) { m.box(F, a, b, 0, 0.09, 9.05, WALL + 0.02, board ?? BLACK, { under: true }); m.box(F, a, b, REAR - 0.18, REAR - 0.06, LOW - 0.14, LOW - 0.05, WHITE, { under: true, back: true }); if (near) gutter(m, F, a, b, 0.09, 9.18, BLACK); else m.box(F, a, b, 0.09, 0.2, 9.09, 9.17, BLACK, { under: true }); }
  for (const c of h.dormers) dormer(m, c);
}
const rear = (m, a, b, us) => { const win = us.flatMap((u) => [sash(-u - 0.42, -u + 0.42, 7.1, 8.4, 2, { deep: 0.08 })]); m.wall(B, { u0: -b, u1: -a, o: -REAR, y0: FOOT, top: [[-b, LOW - 0.02], [-a, LOW - 0.02]], look: BACK, holes: win }); };

function narrow(m) { // 992433965
  const id = 992433965, h = HOUSES[id], fine = m.level > 1, near = m.level > 2, door = { u0: 4.8, u1: 5.52, y0: 4.5, y1: 6.42, style: 'door', leaf: 'twin', paint: WHITE, frame: WHITE, deep: 0.06, step: false, sill: false };
  shell(m, id, [door], (w) => ashlar(m, F, w, { tones: WARM, look: of('squared', 0x8f8474), mortar: of('concrete', 0x7b7062), high: [0.22, 0.36], long: [0.35, 0.95], joint: 0.007, rag: 0.024, vary: 0.14, swell: 0.014, seed: 61, fill: true }), gloss(0x5c4a40, 'brown'));
  if (fine) { m.box(F, 4.95, 5.4, -0.03, 0.0, 6.02, 6.08, WHITE, { under: true }); m.box(F, 5.05, 5.27, -0.04, 0.0, 5.33, 5.37, BLACK, { under: true }); block(m, F, 4.4, 4.72, 0, 0.025, 5.74, 5.97, of('concrete', 0xb5b1a6), { c: 0.006 }); block(m, F, 4.6, 5.55, 0, 0.32, 4.2, 4.48, CEMENT, { c: 0.02 }); } // a bar over its two lights, the letter plate, a stone with the name
  rear(m, 0, 5.55, [1.4, 3.6]); behind(m, F, 1.0, 5.4, -12.4, REAR, 6.7, 6.85, WASH, { holes: [sash(2.4, 3.4, 4.9, 6.0)] }); backDormer(m, 3.4);
  // a grey stack between it and Shearwater, a row of pale pots on it, and a square one at its other end (P1140, P24)
  const cement = of('concrete', 0x89837b); shaft(m, F, 5.42, 6.02, -5.1, -3.4, 10.4, 12.5, cement); for (let i = 0; i < 4; i++) pot(m, F, 5.72, -4.75 + i * 0.38, 12.5, i > 2 ? 0.5 : 0.38, CREAMPOT, 0.115);
  shaft(m, F, 0.05, 0.7, -4.7, -3.4, 10.6, 12.4, cement); pot(m, F, 0.38, -3.9, 12.4, 0.36, CREAMPOT, 0.12);
  // the path to its door between flags, the grey gate with its arched top, a low granite wall
  ground(m, 0, 5.8, h.yard); bank(m, 0, 4.62, 4.75, 4.35, WARM); if (m.level > 1) gate(m, 4.68, 5.6, 4.42, 5.42, GREY, true);
  if (near) { m.box(F, 4.62, 4.68, 3.22, 3.28, 4.3, 5.5, GREY, { back: true }); m.box(F, 5.6, 5.65, 3.22, 3.28, 4.3, 5.5, GREY, { back: true }); }
  m.mesh.bar(F.at(3.6, 1.8, 4.2), F.at(3.6, 1.8, 7.4), 0.07, of('rubble', 0x8c7d68), near ? 8 : fine ? 5 : 3);
  plant(m.mesh, OWN.gardens.narrow, m.level);
}

function shearwater(m) { // 992433966
  const id = 992433966, h = HOUSES[id], near = m.level > 2, fine = m.level > 1, door = { u0: 10.68, u1: 11.36, y0: 4.5, y1: 6.45, style: 'door', leaf: 'panel', paint: DEEP, frame: WHITE, deep: 0.16, step: false, sill: false };
  shell(m, id, [door], (w) => m.wall(F, { ...w, look: DASH }), RED); triple(m, 7.55, 9.2); triple(m, 12.2, 13.82); porch(m, 10.25, 11.55, 0.46, h.yard, 6.6, 'sun'); if (m.level > 0.5) m.box(F, 10.2, 11.6, 0, 0.75, 4.1, h.yard + 0.03, CEMENT);
  if (fine) { near ? pipe(m, F, 14.68, 0, 4.2, 9.08, BLACK, 0.13) : m.pipe(F, 14.68, 0.05, 4.2, 9.05, BLACK); }
  if (near) { // two dark plaques beyond the porch, and hanging baskets on their brackets
    const oval = (u, y, a, b, look) => m.flat(F, Array.from({ length: 16 }, (_, i) => { const t = (i / 16) * 6.2832; return [u + a * Math.cos(t), 0.03, y + b * Math.sin(t)]; }), [0, 1, 0], look); oval(11.88, 6.28, 0.11, 0.17, gloss(0x20262b, 'black')); block(m, F, 11.75, 12.02, 0, 0.03, 5.62, 5.98, gloss(0x20262b, 'black'), { c: 0.004 }); m.box(F, 11.79, 11.98, 0.03, 0.034, 5.83, 5.87, WHITE); m.box(F, 11.79, 11.98, 0.03, 0.034, 5.72, 5.75, WHITE);
    for (const u of [6.3, 7.2, 14.45]) { const bar = (p, q, r = 0.008) => m.mesh.bar(F.at(u, ...p), F.at(u, ...q), r, BLACK, 5); bar([0.02, 6.3], [0.02, 6.6]); bar([0.02, 6.58], [0.3, 6.58]); bar([0.02, 6.35], [0.24, 6.57]); for (const s of [-1, 1]) m.mesh.bar(F.at(u, 0.28, 6.57), F.at(u + 0.12 * s, 0.28, 6.18), 0.004, BLACK, 4); const [x, , z] = F.at(u, 0.28, 0); m.mesh.lathe({ x, z, sides: 12, rings: [[0.001, 6.03], [0.09, 6.05], [0.14, 6.13], [0.15, 6.19]], ...gloss(0x2a2622, 'black') }); }
  }
  // the brick stack on the wall it shares with the corner house, five pale pots
  brickStack(m, F, { u: 14.8, o: -3.9, w: 0.5, l: 1.7, y0: 10.9, y1: 12.75, bricks: BRICKS, mortar: LIME, pots: 0, foot: 0.12, seed: 6 }); for (let i = 0; i < 5; i++) pot(m, F, 14.8, -4.56 + i * 0.33, 12.75, 0.36, CREAMPOT, 0.11);
  if (fine) m.flat(F, [[14.62, 0.1, slope(0.1) + 0.075], [14.76, 0.1, slope(0.1) + 0.075], [14.76, -3, slope(-3) + 0.075], [14.62, -3, slope(-3) + 0.075]], [0, FALL, 1], of('concrete', 0xb3aea2)); // a pale fillet down the join
  rear(m, 5.55, 14.8, [6.8, 9.6]); backDormer(m, 8.9);
  // behind: a wing out to the south, its ridge along it, one side running far down to the west
  const e = -15.6, r = 9.75, c = 12.9; m.wall(B, { u0: -14.8, u1: -11.6, o: -e, y0: FOOT, top: [[-14.8, 8.4], [-c, r], [-11.6, 8.5]], look: WASH, holes: [sash(-13.6, -12.5, 6.6, 7.9), sash(-13.6, -12.5, 4.4, 5.6)] }); m.wall(F.across(11.6, 0, -1), { u0: e, u1: REAR, y0: FOOT, top: [[e, 8.5], [REAR, 8.5]], look: WASH }); m.wall(F.across(14.8, 0, 1), { u0: -REAR, u1: -e, y0: FOOT, top: [[-REAR, 8.4], [-e, 8.4]], look: WASH });
  for (const [u, y] of [[11.45, 8.37], [14.95, 8.3]]) m.flat(F, [[c, e - 0.1, r + 0.06], [c, -6.2, r + 0.06], [u, -6.2, y + 0.06], [u, e - 0.1, y + 0.06]], [Math.sign(u - c) * 0.8, 0, 1], { ...of('slate', 0x4a4e55), whole: true });
  ground(m, 5.8, 14.6, h.yard); bank(m, 6.0, 10.68, 4.78, 4.25, null, RED); bank(m, 11.58, 14.6, 4.68, 4.2, null, RED); if (m.level > 0.5) { block(m, F, 5.66, 6.0, 3.05, 3.4, 3.8, 5.42, of('concrete', 0x8a8377), { c: 0.08, back: true }); for (const u of [10.68, 11.52]) m.box(F, u, u + 0.06, 3.22, 3.28, 4.2, 5.45, RED, { back: true }); } gate(m, 10.75, 11.51, 4.3, 5.36, RED, false);
  for (const [u, o, y, v, p, z, r2] of [[11.2, 1.7, 4.3, 11.2, 1.65, 6.4, 0.06], [12.05, 1.7, 4.3, 12.1, 1.7, 5.85, 0.06], [9.45, 1.2, 4.3, 9.5, 1.15, 6.35, 0.03]]) m.mesh.bar(F.at(u, o, y), F.at(v, p, z), r2, of('rubble', 0x8c7d68), near ? 8 : fine ? 5 : 3);
  m.mesh.bar(F.at(13.95, 2, 4.2), F.at(14, 2, 6.2), 0.07, of('rubble', 0x7d7060), near ? 8 : fine ? 5 : 3);
  plant(m.mesh, OWN.gardens.shearwater, m.level);
}

function corner(m) { // 992433967
  const id = 992433967, h = HOUSES[id], near = m.level > 2, fine = m.level > 1, door = { u0: 18.25, u1: 19.12, y0: 4.32, y1: 6.4, style: 'door', leaf: 'panel', paint: TEAL, frame: WHITE, deep: 0.3, step: false, sill: false }, stone = { tones: ROUGH, look: of('coursed', 0x8c7c68), mortar: of('concrete', 0x6c6051), high: [0.15, 0.29], long: [0.2, 0.56], rag: 0.045, rough: 0.035, swell: 0.035, split: 0.3, vary: 0.24, seed: 71, fill: true };
  shell(m, id, [door], (w) => granite(m, F, w, 'coursed', stone), GREEN); porch(m, 18.02, 19.35, 0.4, h.yard, 6.7, 'arch'); if (m.level > 0.5) m.box(F, 17.95, 19.42, 0, 0.7, 4, h.yard + 0.06, CEMENT);
  const g = F.across(h.b, 0, 1); granite(m, g, { u0: 0, u1: -REAR, y0: FOOT, top: [[0, 9.19], [-MID, RIDGE - 0.02], [-REAR, LOW - 0.02]] }, 'coursed', { ...stone, rough: 0, swell: 0.02, seed: 77 });
  if (fine) { const line = (p, q) => m.mesh.bar(F.at(h.b + 0.02, ...p), F.at(h.b + 0.02, ...q), 0.05, of('concrete', 0xb7ae9e), 6); line([0.15, slope(0.15)], [MID, RIDGE]); line([MID, RIDGE], [REAR, LOW]); near ? pipe(m, F, 23.65, 0, 4.9, 9.08, BLACK, 0.13) : m.pipe(F, 23.65, 0.05, 4.9, 9.05, BLACK); near ? pipe(m, F, 14.95, 0, 4.2, 9.08, WHITE, 0.13) : m.pipe(F, 14.95, 0.05, 4.2, 9.05, WHITE); }
  // the stack on the gable: brick, a row of cream pots
  brickStack(m, F, { u: h.b - 0.27, o: -3.75, w: 0.54, l: 1.6, y0: 10.8, y1: 12.72, bricks: BRICKS, mortar: LIME, pots: 0, seed: 9 }); for (let i = 0; i < 4; i++) pot(m, F, h.b - 0.27, -4.33 + i * 0.38, 12.72, 0.38, CREAMPOT, 0.125);
  if (m.level > 0.5) for (const u of [-22.6, -21.3]) m.skylight(B, { u0: u - 0.35, u1: u + 0.35, mid: -MID, ridge: RIDGE, o: -REAR, y: LOW, from: 0.22, to: 0.52 });
  rear(m, 14.8, h.b, [17.6, 21.3]); behind(m, F, 14.8, 19.2, -13.6, REAR, 6.4, 8.2, WASH, { roof: of('slate', 0x5a5e63) });
  ground(m, 14.6, h.b, h.yard); bank(m, 14.6, 17.9, 4.28, 4.02, null, BLACK, 5.1); bank(m, 18.75, 23.45, 4.24, 3.95, null, BLACK, 5.05); gate(m, 17.95, 18.7, 4.1, 5.08, BLACK, false);
  // the pier at the corner, big blocks under a worn round top, and the wall that runs back from it to the house
  const pier = { tones: ROUGH, look: of('coursed', 0x8c7c68), mortar: of('concrete', 0x857a69), high: [0.2, 0.26], long: [0.3, 0.6], rag: 0.03, vary: 0.16, seed: 5 }, P = [23.52, 24.02], o0 = 2.3, o1 = 4.02, y1 = 5.0; for (const [f, u0, u1, o] of [[F, P[0], P[1], o1], [F.across(P[1], 0, 1), -o1, 0, 0], [F.across(P[0], 0, -1), o0, o1, 0]]) granite(m, f, { u0, u1, o, y0: 3.4, top: [[u0, y1], [u1, y1]] }, 'coursed', pier);
  if (m.level > 0.5) { block(m, F, P[0], P[1] + 0.02, o0, o1 + 0.02, y1 - 0.02, y1 + 0.17, of('concrete', 0x857b6d), { c: 0.13, back: true }); block(m, F, P[1] - 0.32, P[1] + 0.02, 0, o0 + 0.05, y1 - 0.02, y1 + 0.1, of('concrete', 0x7d7365), { c: 0.08, back: true }); } else m.flat(F, [[P[0], 0, y1], [P[1], 0, y1], [P[1], o1, y1], [P[0], o1, y1]], [0, 0, 1], CEMENT);
  m.flat(F, [[P[1] - 0.32, 0, 3.6], [P[1] - 0.32, o0, 3.6], [P[1] - 0.32, o0, y1], [P[1] - 0.32, 0, y1]], [-1, 0, 0], of('coursed', 0x8c7c68));
  const at = ([u, o]) => { const [x, , z] = F.at(u, o, 0); return [x, z, h.yard - 0.05]; }; if (m.level > 0.5) for (const line of [[[14.9, 2.85], [17.75, 2.95]], [[18.95, 2.95], [23.3, 3.05]]]) clippedHedge(m.mesh, line.map(at), { high: 0.86, wide: 0.6, tint: [0x33491f, 0x2a3e1c, 0x3f5828, 0x233318], under: 0x18210f }, m.level);
  plant(m.mesh, OWN.gardens.corner, m.level);
}

// The front garden's earth, the path's flags are the gate's; the pavement outside with its kerb, falling to the west.
const KERBS = [0x949086, 0x88847b, 0x9e9a8f].map((c) => of('concrete', c)), street = (u) => 4.24 - 0.012 * u;
function ground(m, a, b, y) {
  m.flat(F, [[a, 0, y], [b, 0, y], [b, 3.3, y - 0.05], [a, 3.3, y - 0.05]], [0, 0, 1], of('concrete', 0x5b5142)); const path = { 0: [4.68, 5.6], 5.8: [10.6, 11.55], 14.6: [17.95, 19.2] }[a]; if (path) m.flat(F, [[path[0], 0.3, y + 0.015], [path[1], 0.3, y + 0.015], [path[1], 3.4, y - 0.04], [path[0], 3.4, y - 0.04]], [0, 0, 1], of('concrete', 0x8a857b));
  const n = m.level > 1 ? Math.round((b - a) / 0.95) : 2, o1 = 5.3; for (let i = 0; i < n; i++) { const p = a + ((b - a) * i) / n, q = a + ((b - a) * (i + 1)) / n, s = street(p), t = street(q), k = KERBS[(i * 5) % 3]; m.flat(F, [[p, 3.3, s], [q, 3.3, t], [q, o1, t - 0.06], [p, o1, s - 0.06]], [0, 0, 1], PAVE); if (m.level < 1) continue; m.flat(F, [[p + 0.005, o1, s - 0.055], [q - 0.005, o1, t - 0.055], [q - 0.005, o1 + 0.15, t - 0.06], [p + 0.005, o1 + 0.15, s - 0.06]], [0, 0, 1], k); m.flat(F, [[p, o1 + 0.15, s - 0.06], [q, o1 + 0.15, t - 0.06], [q, o1 + 0.15, t - 0.45], [p, o1 + 0.15, s - 0.45]], [0, 1, 0], k); }
}
// A length of the street wall: cement or granite under a worn coping, and railings on it.
function bank(m, a, b, top, foot, tones, iron, rail = 5.3) {
  const near = m.level > 2, look = of('concrete', 0x7f786b), body = { u0: a, u1: b, o: 3.36, y0: foot - 0.5, top: [[a, top - 0.08], [b, top - 0.08]] }; if (tones && near) granite(m, F, body, 'coursed', { tones, high: [0.18, 0.26], seed: 3 }); else m.wall(F, { ...body, look: tones ? of('coursed', 0x8f8474) : look }); m.flat(F, [[a, 3.1, foot - 0.4], [b, 3.1, foot - 0.4], [b, 3.1, top - 0.05], [a, 3.1, top - 0.05]], [0, -1, 0], look); for (const [u, s] of [[a, -1], [b, 1]]) m.flat(F, [[u, 3.1, foot - 0.5], [u, 3.36, foot - 0.5], [u, 3.36, top - 0.05], [u, 3.1, top - 0.05]], [s, 0, 0], look);
  const n = near ? Math.max(1, Math.round((b - a) / 1.1)) : 1; for (let i = 0; i < n; i++) { const p = a + ((b - a) * i) / n, q = a + ((b - a) * (i + 1)) / n, t = 0.94 + 0.12 * chance(i * 3.3 + a), c = of('concrete', 0x8f897c); c.color = c.color.map((v) => v * t); if (near) block(m, F, p + 0.003, q - 0.003, 3.07, 3.4, top - 0.085, top + 0.004 * chance(i), c, { c: 0.018, back: true }); else m.box(F, p, q, 3.07, 3.4, top - 0.085, top, c, { back: true, under: true }); }
  if (iron) rails(m, F, a + 0.05, b - 0.05, 3.25, top, rail, iron);
}
function gate(m, a, b, y0, y1, look, arch) {
  if (m.level < 2) return; const near = m.level > 2, bar = (p, q, r = 0.009) => m.mesh.bar(F.at(p[0], 3.25, p[1]), F.at(q[0], 3.25, q[1]), r, look, near ? 6 : 3), c = (a + b) / 2, top = (u) => y1 + (arch ? 0.14 * (1 - ((u - c) / ((b - a) / 2)) ** 2) : 0), n = near ? 8 : 5;
  for (const y of [y0 + 0.05, y0 + 0.32, ...(arch ? [y1 - 0.02] : [y1])]) m.box(F, a, b, 3.238, 3.262, y - 0.013, y + 0.013, look, { under: true, back: true }); for (let i = 0; i <= n; i++) { const u = a + ((b - a) * i) / n; bar([u, y0], [u, top(u) + (arch ? 0 : 0.1)], i % n ? 0.009 : 0.016); if (arch && i) bar([a + ((b - a) * (i - 1)) / n, top(a + ((b - a) * (i - 1)) / n)], [u, top(u)], 0.012); }
}

export const SHEARWATER = { 992433965: made(narrow), 992433966: made(shearwater), 992433967: made(corner) };
