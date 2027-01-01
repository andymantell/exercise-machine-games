// The small boarded hut that stands by itself in the field south of the school green, Old Grimsby, Tresco (OpenStreetMap 232671089), in a ring of rough grass and bramble behind a stock fence. Black against the light (P1205, P1204), silver in the sun (P106).
// Read from P106, from the air, at about 7 pixels to a metre, with P1205 and P1204 from the church side and the laser survey for its roof.
// H: u along its south-west side from the north-west end, o out from it. Judged: its back and its south-east end, which no photograph shows, so the door is put at the back; what the pale half of its window is (left as a blind). Left out: what the white trough and the low pale thing by the south end are for; both are plain shapes.
import { Frame } from '../parts.js';
import { built, gloss, hexes, of } from '../kit/basics.js';
import { leafMound, mat } from '../kit/planting.js';
import { gabledBlock } from '../kit/walls.js';
import { stockFence } from '../kit/yardwalls.js';
import OWN from './own.gen.js';

const H = [-702.643, -5341.811, 0.63691, 0.77094], LAND = new Frame(0, 0, 1, 0), G = 5.5, L = 3.96, D = 3.35;
const SILVER = [0xa59c93, 0xb1a89f, 0x978e86, 0xbab1a8, 0x8c847d], LOOK = of('boards', 0xa59c93), FELT = of('concrete', 0x766b64), PALE = gloss(0xdcdad4);
function hut(m) {
  const f = new Frame(...H), fine = m.level > 1, boards = { boards: { tones: SILVER, look: LOOK, wide: 0.15 } }, mid = -D + 0.57 * D;
  const light = { u0: mid - 0.475, u1: mid + 0.475, y0: 6.5, y1: 7.9, style: { split: [0.5] }, paint: LOOK, frame: 0.06, deep: 0.06, sill: false };
  gabledBlock(m, f, { u0: 0, u1: L, ridge: [-D / 2, 9.36], front: { o: 0, eave: [0.13, 8.1] }, back: { o: -D, eave: [-D - 0.13, 8.1] }, foot: G - 0.3, cover: FELT, over: [0.12, 0.12], barge: { look: LOOK, high: 0.14 }, fascia: LOOK, spout: null, seed: 3, walls: {
    front: boards, right: boards, left: { ...boards, holes: m.level > 0.5 ? [light] : [] },
    back: { ...boards, holes: m.level > 0.5 ? [{ u0: 1.55, u1: 2.4, y0: G + 0.1, y1: 7.5, style: 'door', leaf: 'boards', paint: of('boards', 0x8a8179), frame: LOOK, sill: false, step: false, straps: false, deep: 0.05 }] : [] } } });
  for (const o of [0.12, -D - 0.145]) m.box(f, -0.12, L + 0.12, o, o + 0.025, 8.0, 8.12, { ...FELT, whole: true }, { back: true, under: true });
  // laps of the felt down both slopes, and the strip along its ridge
  if (fine) { for (const s of [1, -1]) for (const u of [1.0, 2.0, 3.0]) { const a = -D / 2, b = s > 0 ? 0.13 : -D - 0.13; m.flat(f, [[u, a, 9.375], [u + 0.07, a, 9.375], [u + 0.07, b, 8.115], [u, b, 8.115]], [0, s * 0.7, 1], of('concrete', 0x685e58)); } m.box(f, -0.12, L + 0.12, -D / 2 - 0.1, -D / 2 + 0.1, 9.33, 9.385, of('concrete', 0x6d625b), { back: true }); }
  if (m.level > 0.5) { // the pale half of the window; a white trough along the side, a low pale thing beyond it
    const g = f.across(0, 0, -1), q = g.at(0, 1, 0), s = Math.sign((g.at(1, 0, 0)[0] - g.at(0, 0, 0)[0]) * f.n[0] + (g.at(1, 0, 0)[2] - g.at(0, 0, 0)[2]) * f.n[1]), a = s * (mid + 0.06), b = s * (mid + 0.41); if (q && fine) m.box(g, Math.min(a, b), Math.max(a, b), -0.05, -0.02, 6.58, 7.82, PALE, { back: true });
    tub(m, f, 0.7, 2.05, 0.75, 1.4, G, 0.62); m.box(f, 3.6, 4.9, 0.4, 0.85, G - 0.1, G + 0.3, of('concrete', 0xb9b2a4), { back: true }); }
}
function tub(m, f, u0, u1, o0, o1, y, h) {
  const t = 0.05; m.box(f, u0, u1, o0, o1, y - 0.1, y + h * 0.7, PALE, { back: true }); for (const [a, b, p, q] of [[u0, u1, o0, o0 + t], [u0, u1, o1 - t, o1], [u0, u0 + t, o0, o1], [u1 - t, u1, o0, o1]]) m.box(f, a, b, p, q, y + h * 0.7, y + h, PALE, { back: true });
  m.flat(f, [[u0, o0, y + h * 0.72], [u1, o0, y + h * 0.72], [u1, o1, y + h * 0.72], [u0, o1, y + h * 0.72]], [0, 0, 1], of('render', 0x3a4038));
}
const looks = (list) => list.map((h) => of('render', h)), BRAMBLE = looks([0x535a2f, 0x626538, 0x454d29, 0x6f6a3e, 0x5b5a36]);
// the ring of stakes in the hut's own u and o, and the ground between them: near the hut level with its foot, elsewhere as at the stakes round about
const inHut = ([, x, z, y]) => { const a = x - H[0], b = z - H[1]; return [a * H[2] + b * H[3], b * H[2] - a * H[3], y]; };
const RING = () => OWN.gardens['fieldhuttresco stakes'].map(inHut);
const sideOf = (ring, top) => (u) => { const hits = []; for (let i = 0; i < ring.length; i++) { const [a, p] = ring[i], [b, q] = ring[(i + 1) % ring.length]; if (a > u !== b > u) hits.push(p + ((q - p) * (u - a)) / (b - a)); } return top ? Math.max(...hits) : Math.min(...hits); };
function scrub(m) {
  const f = new Frame(...H), ring = RING(), near = m.level > 2, us = ring.map((p) => p[0]), a = Math.min(...us) + 0.35, b = Math.max(...us) - 0.35;
  const land = (u, o) => { let w = 0, s = 0; for (const [p, q, y] of ring) { const k = 1 / ((u - p) ** 2 + (o - q) ** 2 + 2); w += k; s += k * y; } const d = Math.max(0, -u, u - L, o - 1.6, -D - o), c = Math.min(1, d / 2.5); return (s / w) * c + (G + 0.08) * (1 - c); };
  // rough dead grass over all of it, browner than the field round it
  mat(m, f, [a, b], sideOf(ring, false), sideOf(ring, true), land, { rough: 0.8, thick: 420, tall: 0.9, long: 0.5, leaf: 0.45, step: near ? 0.5 : m.level > 1 ? 0.9 : 2.4, leaves: [0x6a6338, 0x59572f, 0x7c6f45], under: [0x5d5a3a, 0x4d5233, 0x686346], blades: [0x93825a, 0x7c6e48, 0xa8966b, 0x6a6a3a, 0x86764f, 0x575c33] });
  stockFence(m, LAND, OWN.gardens['fieldhuttresco stakes'].map(([, x, z, y]) => [x, z, y]), { closed: true, lone: OWN.gardens['fieldhuttresco lone'].map(([, x, z, y]) => [x, z, y]), high: 1.3, lean: 0.34, seed: 7 });
  for (const [i, [, x, z, y, r, h]] of OWN.gardens['fieldhuttresco mounds'].entries()) leafMound(m, [x, z, y - 0.1], r, h, { looks: BRAMBLE, many: near ? 1100 : 500, size: 0.05, loose: 1.8, crown: 0.9, seed: i + 1, afar: [of('render', 0x555a32)], inside: of('render', 0x37391f) });
}
export const FIELD_HUT_TRESCO = { 232671089: built(hut, scrub) };
