// The sea wall of St Mary's Quay, from the quay's head since 2015 back to the gate by The Mermaid, which quays.js leaves to this file (`drawn` in tools/scenery/quays.py). Every stretch is a cross-section measured on the laser survey and set against the photos:
// the head and the stepped concrete behind it (P1118, 2024; P132 and P762 before 2015), the low parapet on its long apron beside the road (P762, P132, P931), and the broad parapet of slabs on edge with the high wall on its sea side, the gate piers and the crash barrier by The Mermaid (P184, P108, P1190, P1138, P403).
// Judged: how the wall goes on under water, the back of the steps in the quay's end, and the stones' own places. Left out: the tanks and the timber lying on the head, the notices on the gate.
import { Mesh } from '../mesh.js';
import { Frame, Maker } from '../parts.js';
import { gloss, of } from '../kit/basics.js';
import { castMass, castStain, castSteps, softCorners } from '../kit/concrete.js';
import { tubeRail } from '../kit/metal.js';
import { gatePaving } from './quaypaving.js';
import { wallGrowth } from '../kit/yardwalls.js';
import { beside, chainRail, coatOf, crashBarrier, sectionWall, slabPier } from '../kit/seawalls.js';

const SEABED = -5.5, TIDE = { tide: [0.9, 2.5], much: 0.7, slime: 0x2b2a1a, brown: 0x463f31 };
const cast = (hex, sea = {}, more = {}) => ({ look: of('concrete', hex), hex, sea, stain: { much: 0.7 }, ...more }), wet = (hex, sea = {}, more = {}) => ({ look: of('concrete', hex), hex, sea: { drips: 0.5, lime: 0.2, ...sea }, stain: TIDE, wrack: true, ...more });
const at = (a, b) => (s, cut) => ({ at: beside(a, b, s), cut });

// The arm's seaward side: the head's new corner, where the new length meets the old, and the ring's corners from there to the yard (quays.py).
const TIP = [275.5, -989], JOIN = [262.9, -970.9], BEND = [242.5, -941], MID = [221.1, -926.6], YARD = [196.2, -912.1], END = [187.3, -908.1];
const PALE = 0xa29d92, GREY = 0x88837a, DARK = 0x6b675f, OLD_STONE = { rows: 3, long: [0.5, 1.2], tones: [0x5f584e, 0x6b6357, 0x544e46, 0x736a5c, 0x655c50], far: of('squared', 0x6a6256), mortar: of('concrete', 0x615a49), pale: 0.2, orange: 0.04, low: [1.9, 0x2f2b22] };

function arm(m, since2015) {
  const from0 = since2015 ? JOIN : [262, -971.5], tip = at(TIP, JOIN), old = at(from0, BEND), run = at(BEND, MID), yard = at(MID, YARD), last = at(YARD, END), K = Math.hypot(20.4, 29.9), Y = Math.hypot(24.9, 14.5), Z = Math.hypot(8.9, 4);
  const BENT = 22.15 + K; // how far along the painted coat the bend lies
  if (since2015) { // one sheer face of pale panels, darker below the deck's line, with a parapet on it that starts a little in from the corner
    const cut = (top, in_) => [[in_, 3.5], [in_, top], [0, top], [0, 3.72], [0, 1.9], [0, SEABED]], bands = [cast(PALE), cast(PALE, { gold: 0.5 }), cast(PALE, { drips: 0.4, lime: 0.35 }, { joints: 4.1 }), cast(GREY, { drips: 1, lime: 0.6 }, { joints: 4.1 }), wet(DARK, { drips: 0.7, lime: 0.35 }, { joints: 4.1 })];
    sectionWall(m, [tip(0, cut(3.83, -0.5)), tip(1.3, cut(3.83, -0.5))], bands, { ends: [true, false], from: 0 }); sectionWall(m, [tip(1.3, cut(5.5, -0.5)), tip(22.2, cut(5.5, -0.5))], bands, { cap: of('concrete', PALE), from: 1.3, seed: 3 });
    if (m.level > 1) { const f = new Frame(...TIP, JOIN[0] - TIP[0], JOIN[1] - TIP[1]); m.flat(f, [[21.95, 0.02, 5.5], [22.3, 0.02, 4.5], [22.35, 0.45, 1.2], [22.0, 0.45, 1.2]], [0, 1, 0.1], { ...of('concrete', 0x6e675a), color: castStain(of('concrete', 0x6e675a), TIDE) }); }
  }
  // the older length: an upright parapet, a rough band that slopes out from its foot, and a pale ledge before it that runs on round the bend
  const older = [cast(GREY), cast(PALE, { gold: 0.6 }), cast(GREY, { drips: 0.85, lime: 0.5 }, { joints: 2.9 }), cast(0x857d6d, { drips: 0.9, lime: 0.75, spots: 0.7, black: [4.2, 2.6, 0.5] }, { rough: 0.16 }), cast(0xaba28c, { drips: 0.2, gold: 0.75, spots: 0.8, black: [2, 1, 0] }), cast(0xa2977c, { drips: 0.3, gold: 1, black: [2, 1, 0] }), wet(0x8f8570, { drips: 0.95, lime: 0.3, gold: 0.6, black: [3.0, 1.5, 0.8] }, { joints: 2.9 })], ledge = (o, y = 3.3) => [[-0.5, 3.9], [-0.5, 5.55], [0, 5.55], [0, 4.45], [0.55, y + 0.1], [o, y], [o + 0.1, y - 0.14], [o + 0.16, SEABED]];
  sectionWall(m, [old(-0.15, [[-0.5, 3.9], [-0.5, 5.55], [0, 5.55], [0.05, 4.4], [0.2, 2], [0.5, SEABED]]), old(0.75, [[-0.5, 3.9], [-0.5, 5.55], [0, 5.55], [0.05, 4.4], [0.2, 2], [0.5, SEABED]])], [cast(GREY), cast(PALE), cast(GREY, { drips: 0.9 }), cast(0x857d6d, { drips: 1 }), wet(GREY)], { ends: [!since2015, true], from: 22, seed: 2 });
  sectionWall(m, [old(0.75, ledge(1.5)), old(12, ledge(1.6)), old(24, ledge(1.7)), { at: BEND, cut: ledge(1.55) }, run(5.2, ledge(1.45))], older, { cap: of('concrete', GREY), from: 22.9, seed: 5 });
  // past the bend the same parapet stands on a darker ledge of its own, with a rough skirt below that goes down into the sea
  const skirt = (e, foot = -0.3, far = 1.7) => [[0, 4.3], [e, 4.25], [e + 0.06, 3.02], [e + 0.2, 2.9], [e + far, foot], [e + far + 0.8, SEABED]], below = [cast(0x69614f, { gold: 0.4, spots: 0.7, black: [2, 1, 0] }), cast(0x4f4a41, { drips: 1, lime: 0.5 }), cast(0x777059, { spots: 0.6 }), wet(0x8d8677, { drips: 0.9, lime: 0.9, spots: 0.8, black: [2.6, 0.9, 0.7] }, { rough: 0.12 }), wet(0x6b6455)];
  const plain = (e) => [[-0.5, 3.9], [-0.5, 5.6], [0, 5.6], ...skirt(e)], from = [cast(GREY), cast(PALE, { gold: 0.6 }), cast(0x7f796d, { drips: 0.9, lime: 0.6 }, { joints: 2.9 }), ...below];
  sectionWall(m, [run(3.3, plain(0.5)), run(13, plain(0.75)), run(25.4, plain(1.45))], from, { cap: of('concrete', GREY), from: BENT + 3.3, seed: 8 });
  // and after that the old wall of dark squared stone, capped with cement: a broad step at the parapet's height, and a higher wall behind
  const tall = (e, top, ...more) => [[-1.6, 3.9], [-1.6, top], [-1.05, top], [-1.05, 5.78], [0, 5.72], ...more, ...(more.length ? [] : skirt(e))], stone = [{ stones: { ...OLD_STONE, rows: 5 } }, cast(0x80796b, { gold: 0.5, spots: 0.7, black: [2, 1, 0] }), { stones: { ...OLD_STONE, rows: 1 } }, cast(0x7d7566, { gold: 0.5, spots: 0.7, black: [2, 1, 0] }), { stones: { ...OLD_STONE, rows: 3 } }];
  sectionWall(m, [run(25.4, tall(1.45, 6.45)), { at: MID, cut: tall(1.5, 6.45) }, yard(7.5, tall(1.8, 6.45))], [...stone, ...below], { cap: of('concrete', DARK), from: BENT + 25.4, seed: 11 });
  sectionWall(m, [yard(7.5, tall(1.8, 6.75)), yard(16.6, tall(1.2, 6.75, [0, 4.3], [1.15, 4.25], [1.21, 3.02], [1.35, 2.9], [2.6, 0.5], [3.4, SEABED]))], [...stone, ...below], { ends: [true, true], cap: of('concrete', DARK), from: BENT + 25.77 + 7.5, seed: 12 });
  const low = (e, foot) => [[-1.6, 3.9], [-1.6, 6.75], [-1.05, 6.75], [-1.05, 5.78], [0, 5.72], [0, 4.45], [e, 4.38], [e + 0.5, 2.6], [e + 1.4, foot], [e + 2, SEABED]], lower = [...stone, cast(0x77705f), { stones: { ...OLD_STONE, rows: 3, tones: [0x6b6459, 0x777062, 0x60594d] } }, wet(0x7b7466, { drips: 0.9, lime: 0.8, spots: 0.8, black: [2.6, 0.9, 0.7] }, { rough: 0.12 }), wet(0x6b6455)];
  sectionWall(m, [yard(16.6, low(0.75, 0.9)), { at: YARD, cut: low(0.7, 1.1) }, last(Z, low(0.6, 1.4))], lower, { cap: of('concrete', DARK), from: BENT + 25.77 + 16.6, seed: 14 });
}

// The head's end since 2015: cast concrete with fenders at its corners, a flight of steps let into it, and posts hung with chains along its edge.
const HEAD = [287.4, -982.5], NOTCH = [1.57, 7.2], DEEP = 1.15;
function head(m) {
  const E = new Frame(...HEAD, 276.5 - HEAD[0], -991.5 - HEAD[1]), L = Math.hypot(10.9, 9), y = (u) => 3.62 + (0.24 * u) / L, bands = (hex) => [cast(hex, { drips: 0.9, lime: 0.75, black: [3.9, 2.2, 0.72] }, { joints: 4.7 }), wet(DARK, { drips: 0.5, lime: 0.3, black: [3.2, 1.9, 0.82] }, { joints: 4.7 })], P = (u, o) => { const p = E.at(u, o, 0); return [p[0], p[2]]; }, wall = (a, b, hex = GREY, seed = 1) => { const t = (u) => [[0, y(u)], [0, 1.9], [0, SEABED]]; sectionWall(m, [{ at: P(...a), cut: t(a[0]) }, { at: P(...b), cut: t(b[0]) }], bands(hex), { ends: [false, false], row: 1, from: 130 + (seed > 21 ? 1.57 : 0) + (seed > 22 ? 1.15 : 0) + (seed > 23 ? 5.63 : 0) + (seed > 24 ? 1.15 : 0), seed }); };
  const [n0, n1] = NOTCH; wall([0, 0], [n0, 0], GREY, 21); wall([n0, 0], [n0, -DEEP], DARK, 22); wall([n0, -DEEP], [n1, -DEEP], DARK, 23); wall([n1, -DEEP], [n1, 0], DARK, 24); wall([n1, 0], [L, 0], GREY, 25);
  sectionWall(m, [{ at: [276.5, -991.5], cut: [[0, 3.86], [0, 1.9], [0, SEABED]] }, { at: TIP, cut: [[0, 3.83], [0, 1.9], [0, SEABED]] }], bands(GREY), { ends: [false, false], row: 1, from: 146.5, seed: 26 });
  // the steps, on a solid flank whose upper edge shows pale
  const s0 = n0 + 0.25, s1 = 6.4, y0 = -0.75, top = y(s0), look = of('concrete', 0x8b8373); castSteps(m, E, { left: [[s0, -DEEP], [s1, -DEEP]], right: [[s0, -0.06], [s1, -0.06]], y0, y1: top, n: 21, look, tread: of('concrete', 0x9c9482) });
  if (m.coat) for (const [a, b, h] of [[n0, s0, top], [s0, s1, y0]]) m.coat.push({ row: 1, s: [132.72 + a - n0, 132.72 + b - n0], d: [0, top - h, top + 3.2, top + 3.2], at: [E.at(a, 0, top), E.at(b, 0, h), E.at(b, 0, -3.2), E.at(a, 0, -3.2)], again: true });
  m.flat(E, [[n0, 0, SEABED], [s1, 0, SEABED], [s1, 0, y0], [s0, 0, top], [n0, 0, top]], [0, 1, 0], { ...of('concrete', 0x5c564b), whole: true, color: castStain(of('concrete', 0x5c564b), TIDE) }); m.flat(E, [[n0, -DEEP, top], [s0, -DEEP, top], [s0, 0, top], [n0, 0, top]], [0, 0, 1], look); m.flat(E, [[s1, -DEEP, y0], [n1, -DEEP, y0], [n1, 0, y0], [s1, 0, y0]], [0, 0, 1], of('concrete', 0x4a4a35)); m.flat(E, [[s1, 0, SEABED], [n1, 0, SEABED], [n1, 0, y0], [s1, 0, y0]], [0, 1, 0], of('concrete', 0x4a4a35));
  const strip = [[s0, 0.02, top + 0.02], [s1, 0.02, y0 + 0.05], [s1, -0.08, y0 + 0.05], [s0, -0.08, top + 0.02]]; m.flat(E, strip, [0.5, 0, 1], of('concrete', 0xa79e8a)); m.flat(E, [[s0, 0.02, top - 0.12], [s1, 0.02, y0 - 0.1], [s1, 0.02, y0 + 0.05], [s0, 0.02, top + 0.02]], [0, 1, 0], of('concrete', 0xa79e8a));
  const STEEL = gloss(0x9aa0a0, 'grey'); if (m.level > 1) { m.mesh.bar(E.at(s0 + 1, -DEEP + 0.06, top + 0.25), E.at(s1, -DEEP + 0.06, y0 + 1.1), 0.022, STEEL, 7); m.box(E, 2.9, 4.1, -DEEP, -DEEP + 0.03, 3.12, 3.42, gloss(0x3f74a8)); }
  // fenders with sloping heads, at both corners and on the seaward side
  const fender = (f, u, w, out, top, hex) => { const look = { ...of('concrete', hex), whole: true, color: castStain(of('concrete', hex), TIDE) }, a = u - w / 2, b = u + w / 2; m.flat(f, [[a, out, SEABED], [b, out, SEABED], [b, out, top - out * 1.1], [a, out, top - out * 1.1]], [0, 1, 0], look); m.flat(f, [[a, out, top - out * 1.1], [b, out, top - out * 1.1], [b, 0, top], [a, 0, top]], [0, 1, 1], look); for (const [v, s] of [[a, -1], [b, 1]]) m.flat(f, [[v, 0, SEABED], [v, out, SEABED], [v, out, top - out * 1.1], [v, 0, top]], [s, 0, 0], look); };
  fender(E, 0.35, 0.6, 0.34, 3.42, 0x4f4a41); fender(E, 1.25, 0.32, 0.2, 3.2, 0x2f2b25); fender(E, 12.1, 0.3, 0.2, 3.25, 0x2f2b25); fender(E, 13.7, 0.5, 0.34, 3.4, 0x5e584d); fender(new Frame(...TIP, JOIN[0] - TIP[0], JOIN[1] - TIP[1]), 0.3, 0.5, 0.34, 3.4, 0x5e584d);
  // the slab let into the deck at the seaward corner, its edge rounded, a little proud of the wall
  const ring = softCorners([[11, -1.5], [L + 0.75, -1.5], [L + 0.3, 0.14], [11, 0.14]], { 2: 1 }); castMass(m, E, { ring, y0: 3.42, top: 3.93, look: of('concrete', 0x7f7665), stain: { much: 1 }, under: true, nose: 0.02 });
  const Q = (u, o) => [...P(u, o), y(u)], far = (k) => [HEAD[0] - 0.603 * k * 1.0 + 0.12, HEAD[1] + 0.798 * k + 0.1, 3.62 + 0.0047 * k]; chainRail(m, [far(24), far(0.3), Q(n0 - 0.15, -0.2)]); chainRail(m, [Q(n0 + 1.3, -DEEP - 0.15), Q(n1 + 0.15, -DEEP - 0.15), Q(n1 + 0.2, -0.2), Q(L - 0.3, -0.2), [275.6, -989.6, 3.85]]);
  const pole = E.at(1, -1.2, 3.6); m.mesh.bar(pole, [pole[0], 8.3, pole[2]], 0.04, { ...gloss(0xd8dad8), whole: true }, m.level > 2 ? 9 : 4); if (m.level > 1) m.mesh.bar(E.at(8.6, -3.2, 3.7), E.at(8.6, -3.2, 4.3), 0.13, gloss(0x1d1f22, 'black'), 9), m.box(E, 8.2, 9, -3.6, -2.8, 3.6, 3.78, gloss(0x3a3530, 'black'), { back: true });
}

// The road's low parapet and the long smooth apron before it, from the yard to the corner by the old quay.
const ROAD = [[178.5, -865.5], [192.5, -829], [189.5, -812], [187.2, -790], [185.5, -750], [183.5, -744.5]];
const PARAPET = { long: [0.45, 1.15], tones: [0x766d5f, 0x686053, 0x827866, 0x5e564b, 0x706654], far: of('squared', 0x71685a), mortar: of('concrete', 0x8b8271), pale: 0.18, orange: 0.08 };
function neck(m) {
  const cut = (i0, o1, e, [a, b, c], top = 5.25) => [[i0, 3.5], [i0, top], [o1, top], [o1 + 0.06, 4.25], [e, 4.15], [a, 2], [b, 0], [c, SEABED]], bands = [{ stones: { ...PARAPET, rows: 4 } }, { stones: { ...PARAPET, rows: 1, long: [0.5, 1.2], orange: 0.2 } }, { stones: { ...PARAPET, rows: 2 } }, cast(0x8b8272, { spots: 0.7, gold: 0.4, black: [2, 1, 0] }), wet(0x857b6a, { drips: 0.7, lime: 0.6, spots: 0.7, black: [3, 0.9, 0.5] }, { rough: 0.05 }), wet(0x776e5f, { lime: 0.4, black: [3, 0.9, 0.6] }, { rough: 0.05 }), wet(0x5f584b)];
  const [A, B, C, D, E, F] = ROAD, p = at(A, B), q = at(B, C), r = at(C, D), s = at(D, E);
  sectionWall(m, [{ at: A, cut: cut(-1.25, -0.3, 0.2, [1.0, 1.7, 2.4], 5.75) }, p(19, cut(-1.25, -0.3, 0.2, [1.05, 1.8, 2.5], 5.75)), p(33, cut(-1.25, -0.3, 0.25, [1.1, 2.0, 2.8], 5.65)), { at: B, cut: cut(-1.3, -0.5, 0.2, [1.3, 2.7, 3.9]) }, q(9, cut(-1.2, -0.35, 0.25, [1.35, 2.75, 4]) ), { at: C, cut: cut(-1.1, -0.15, 0.45, [1.65, 3.0, 4.2]) }, r(11, cut(-0.95, 0.15, 0.85, [2.5, 3.9, 5.1])), { at: D, cut: cut(-0.75, 0.25, 0.95, [2.5, 4, 5.3]) }, s(20, cut(-0.55, 0.5, 1.2, [2.55, 4, 5.3])), s(36, cut(-0.45, 0.55, 1.2, [2.5, 4, 5.3])), { at: E, cut: cut(-0.5, 0.5, 1.1, [2.5, 4, 5.3]) }, { at: F, cut: cut(-1.2, -0.25, 0.4, [1.5, 2.6, 3.6]) }, { at: [181, -742.85], cut: cut(-1.5, -0.6, 0.2, [1.3, 2.4, 3.4], 5.2) }], bands, { cap: of('concrete', 0x7b7263), ends: [true, false], row: 1, seed: 31 });
}

// From the corner to The Mermaid. Along the road stones on end, then a broad slope of long slabs on edge up to the crest; where the wall is high it stands on the seaward half of that. s runs from the gate towards the corner, along the quay's old outline.
const GATE = [136.5, -708.8], TURN = [160, -729], CORNER = [178, -741], LONG = Math.hypot(23.5, 20.2), SECOND = Math.hypot(18, 12);
// how far out from that line: the foot of the stones on end, the foot of the high wall, its outer edge, and the foot on the sand; then the top
const FIRST = [[0, 0.3, 1.55, 2.1, 2.95, 5.32], [6, 0.35, 1.55, 2.1, 3.0, 5.32], [12, 0.4, 1.6, 2.1, 3.1, 5.35], [18.6, 0.3, 1.5, 2.1, 3.1, 5.35], [19.9, 0.2, 1.2, 2.1, 3.1, 6.9], [24, 0.15, 1.1, 1.8, 2.8, 7.0], [26, -0.25, 0.65, 1.35, 2.6, 7.0], [28, -0.65, 0.4, 1.2, 2.5, 7.0]];
const THEN = [[0, -0.85, 0.05, 0.95, 2.3, 7.0], [4, -0.85, 0.25, 0.85, 2.2, 7.0], [12, -1.05, 0.15, 1.0, 2.2, 7.0], [16, -1.35, -0.1, 0.55, 1.9, 7.0], [20, -1.75, -0.95, -0.3, 1.1, 7.0]], AFTER = [[3, -2.45, -1.6, -0.65, 0.6, 6.9], [5.6, -2.0, -1.5, -0.5, 0.6, 5.35]];
const ON_EDGE = { rows: 3, long: [0.6, 1.5], tones: [0x5c5243, 0x4d4437, 0x685c4a, 0x5b4b38, 0x60564a, 0x443c33], far: of('squared', 0x5a5042), mortar: of('concrete', 0xaaa190), pale: 0.08, orange: 0.14, moss: 0.06, gap: 0.026, out: 0.022, rough: 1.3 }, UPRIGHT = { rows: 1, long: [0.24, 0.52], split: 0.35, tones: [0x463f35, 0x38332c, 0x51483b, 0x322e28, 0x4b3f31], far: of('squared', 0x433c32), mortar: of('concrete', 0x9a917e), pale: 0.1, orange: 0.16 };
const COURSED = { rows: 5, long: [0.4, 1.05], tones: [0x655b4c, 0x554d41, 0x716553, 0x4d453a, 0x605441, 0x695c48], far: of('squared', 0x5f5647), mortar: of('concrete', 0x857a67), pale: 0.2, orange: 0.12 }, RAGGED = { ...COURSED, rows: 1, long: [0.4, 0.9], orange: 0.22, out: 0.06, moss: 0.1 };
function gateWall(m) {
  const cut = ([, a, b, c, d, top]) => [[a, 3.5], [a + 0.05, 4.5], [b, 5.2], [b, top - 0.02], [c, top], [c + 0.14, 4.6], [d - 0.1, 2.9], [d + 0.35, 0.4]], bands = [{ stones: UPRIGHT }, { stones: ON_EDGE }, { stones: COURSED }, { stones: RAGGED }, { stones: { ...COURSED, rows: 4 } }, { stones: { ...UPRIGHT, rows: 2, long: [0.3, 0.55] } }, { stones: { ...UPRIGHT, rows: 3, long: [0.3, 0.55], low: [1.8, 0x4d4636] } }];
  // where it is low the slope runs straight up to the crest and over it
  const lowCut = ([, a, b, c, d, top]) => [[a, 3.5], [a + 0.05, 4.5], [c - 0.28, top], [c, top - 0.02], [c + 0.14, 4.6], [d - 0.1, 2.9], [d + 0.35, 0.4]], crest = [bands[0], { stones: ON_EDGE }, { stones: { ...ON_EDGE, rows: 1, long: [0.5, 1.1] } }, ...bands.slice(4)];
  const first = at(GATE, TURN), then = at(TURN, CORNER), after = at(CORNER, [183.5, -744.5]), turned = (list) => [...list].reverse(), cap = of('squared', 0x433c32); // drawn from the sea's side, so from the corner back to the gate
  sectionWall(m, turned([{ at: [133, -706.8], cut: lowCut([0, 0.25, 1.2, 1.7, 2.5, 5.2]) }, ...FIRST.slice(0, 4).map((r) => first(r[0], lowCut(r))), first(20.1, lowCut([0, 0.2, 1.4, 2.1, 3.1, 5.35]))]), crest, { cap, seed: 41 });
  sectionWall(m, turned([...FIRST.slice(4).map((r) => first(r[0], cut(r))), ...THEN.map((r) => then(r[0], cut(r))), ...AFTER.map((r) => after(r[0], cut(r)))]), bands, { cap, seed: 43 });
  // the coped wall by the road west of that, one row of great rounded stones along its top (P108, P1190)
  const coped = [[-0.55, 3.2], [-0.5, 4.75], [-0.42, 5.02], [-0.12, 5.2], [0.3, 5.05], [0.42, 4.75], [0.7, 1.6]], great = { rows: 1, long: [0.42, 0.75], tones: [0x37322b, 0x2c2823, 0x453d33, 0x3d3026], far: of('squared', 0x3a342c), mortar: of('concrete', 0xb5aa96), out: 0.06, rough: 2.4, gap: 0.035, pale: 0.07, orange: 0.12 }, body = { ...COURSED, tones: [0x423b31, 0x332e27, 0x4d4337, 0x45382b], far: of('squared', 0x423b31), pale: 0.08, rows: 5, long: [0.25, 0.6], split: 0.2 };
  sectionWall(m, turned([[116, -705.2], [122, -706.1], [128, -706.5], [131.5, -706.7], [133.4, -707.2]].map((p) => ({ at: p, cut: coped }))), [{ stones: body }, { stones: great }, { stones: great }, { stones: great }, { stones: great }, { stones: { ...body, rows: 7 } }], { cap, seed: 47 });
  // the strip of road between the quay's deck and the wall's foot
  m.flat(new Frame(0, 0, 1, 0), [[...GATE, 3.72], [...beside(GATE, TURN, 24), 3.67], [...beside(GATE, TURN, 24, -0.3), 3.67], [...beside(GATE, TURN, 0, -0.5), 3.72]], [0, 0, 1], { ...of('concrete', 0x7b756c), whole: true });
}

// The gate: a pier against the wall and the great one across the road, each of brown blocks under rough slabs; the barrier along the wall.
function gate(m) {
  const TONES = [0x7f705b, 0x6f624f, 0x8a7a64, 0x665a49, 0x7b6b52, 0x756957], f = new Frame(...GATE, TURN[0] - GATE[0], TURN[1] - GATE[1]); // u towards the corner, o inland
  slabPier(m, f, { u0: 20.3, u1: 21.6, o0: -1.15, o1: 0.35, y0: 3.4, y1: 6.95, slab: 0.26, slabs: 2, course: 0.42, tones: TONES, seed: 3 }); slabPier(m, new Frame(163.4, -723, -0.84, -0.54), { u0: 0, u1: 2.5, o0: -1.9, o1: 0, y0: 0.6, y1: 7.35, slab: 0.34, over: 0.2, course: 0.44, tones: TONES, moss: 0.5, seed: 9 });
  wallGrowth(m, [[162.6, -722.6, 7.72, 1.6], [161.2, -723.5, 7.72, 1.6]], { looks: [0x66782c, 0x7c8a3c, 0x8a7a48, 0x55702a], seed: 4 });
  const inn = (list, a, b, gap = 0.2) => list.map((r) => [...beside(a, b, r[0], -(r[1] - gap)), 3.68]), RUST = of('render', 0x7a4b33), second = inn(THEN, TURN, CORNER);
  const line = [...inn(FIRST.slice(0, 4), GATE, TURN), [...beside(GATE, TURN, 19.9, -0.05), 3.68]], on = [[...beside(GATE, TURN, 22, 0.15), 3.68], ...inn(FIRST.slice(5), GATE, TURN), ...second, ...inn(AFTER.slice(0, 1), CORNER, [183.5, -744.5])];
  crashBarrier(m, line.map((p) => p).reverse(), { pipe: RUST, rust: 0x7a4526 }); crashBarrier(m, on.reverse(), { pipe: RUST, rust: 0x7a4526 });
  // the galvanised rail along the landward kerb, from the great pier to the old quay (P1138)
  const KERB = [[163.9, -726.9], [169, -730.1], [175, -733.7], [183, -736.2], [192.6, -735.3]], W = new Frame(0, 0, 1, 0), posts = KERB.flatMap((a, i) => { const b = KERB[i + 1]; if (!b) return [a]; const n = Math.max(1, Math.round(Math.hypot(b[0] - a[0], b[1] - a[1]) / 2.1)); return Array.from({ length: n }, (_, k) => [a[0] + ((b[0] - a[0]) * k) / n, a[1] + ((b[1] - a[1]) * k) / n]); });
  tubeRail(m, W, posts.map(([x, z]) => [x, z, 3.72]), { look: gloss(0x8b9090, 'grey') });
}

const part = (...fns) => (mesh, level, b, Maker, year = 9999) => { const m = new Maker(mesh, level); for (const fn of fns) fn(m, year >= 2015); };
// Three places, as a landmark may not reach further than 75 m: [name, [x, z], what draws it].
export const QUAY_SEA_WALL = [["Sea wall, St Mary's Quay", [235, -945], part(arm, (m, since) => since && head(m))], ["Parapet by the quay road, Hugh Town", [187, -805], part(neck)], ['Wall and gate piers at the quay, Hugh Town', [160, -727], part(gateWall, gate, gatePaving)]];

// The painted coat on all its concrete (tools/scenery/quay_sea_wall.py, public/scenery/quay-sea-wall.webp): LONG metres across the picture; one strip for the arm, one under it for the road's apron and the head.
export const COAT = { long: 150, rows: [0, 14, 23.5] };
export function coatPieces(since2015) { const m = new Maker(new Mesh(), 1); m.coat = []; arm(m, since2015); if (since2015) head(m); neck(m); return m.coat; }
export const seaWallCoat = (since2015) => coatOf(coatPieces(since2015), COAT);
