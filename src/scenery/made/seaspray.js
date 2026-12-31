// Sea Spray, at the top of Town Beach, Hugh Town (P1402, from the gate; the camera solved with the house and the survey's roof together: within 4 pixels). Yellow, two storeys to the street, with a
// dormer standing flush with its wall, solar panels either side of it, a blue door, and a gate of dark slats in a wall of rough granite. The slates end after two metres at a flat roof.
// The back is from P200 and P201 (2011) and P597 (2015), across the harbour: a yellow end under a white board, and beside it a wing clad in grey boards under a roof of hardly any slope, its long
// window looking down the beach. Not seen, so judged: the wall at the right, the wing's far side, what stands in the yard, the ground at the left of the gate.
// u runs along the front from left to right as seen from the street, o out from it to the street; heights are above mean sea level.
import { plant } from '../garden.js';
import { PAINTS, block, chance, faced } from '../kit.js';
import { LAYER } from '../textures.js';
import { Frame, lin } from '../parts.js';
import { lettering } from './lettering.js';

const F = new Frame(639.6, -684.0, 0.97466, -0.22369), OUT = -0.2256; // OUT: the way +u points, for things that turn
const of = (layer, hex) => ({ layer: LAYER[layer], color: lin(hex) }), gloss = (hex) => ({ ...PAINTS.white, color: lin(hex) });
const YELLOW = of('render', 0xf0e2b0), CREAM = of('render', 0xeae1d0), PLINTH = of('render', 0x26262a), UPVC = gloss(0xf4f4f3), BOARD = of('render', 0xece6d6), BLUE = gloss(0x50708f), STEEL = gloss(0xb4b8bb), BLACK = gloss(0x2a2624), SLATES = of('slate', 0x4c4a48), SILL = gloss(0x393b3e), CEMENT = of('render', 0xb3a68c), FELT = of('concrete', 0x9a9b9b), CLAD = of('boards', 0xb4b3ae), FLAG = of('concrete', 0xb9a26d), GATE = gloss(0x3b3d42), PALE = of('concrete', 0xa9a294), BARK = of('boards', 0x81725f), POST = gloss(0xefeeea);
const FOOT = 7.6, W = 0.01, R = 5.67, VERGE = 6.06, FALL = 0.85, EDGE = -1.95, TOP = 14.54, HEAD = TOP - FALL * (W - EDGE), BACK = -8.24, FLOOR = 9.07, FLAT = 14.42;
const slope = (o) => TOP + 0.05 - FALL * (o - EDGE);
const pane = (u0, u1, y0, y1, split = [], more) => ({ u0, u1, y0, y1, style: { split }, make: 'casement', paint: UPVC, deep: 0.07, ajar: false, sill: false, ...more });

function seaSpray(m) {
  const f = F, fine = m.level > 1, near = m.level > 2, right = f.across(R, 0, 1), rear = f.back(0, 0), box = (a, b, p, q, y, z, look, more) => m.box(f, a, b, p, q, y, z, look, { under: true, ...more });
  // the street front: the wall runs up into the dormer's face
  const [d0, d1] = [2.18, 4.37], JOIN = 0.33;
  m.wall(f, { u0: JOIN, u1: R, o: W, y0: FOOT, top: [[JOIN, HEAD], [d0, HEAD], [d0 + 0.001, 12.79], [d1 - 0.001, 12.79], [d1, HEAD], [R, HEAD]], look: YELLOW, holes: [{ u0: 0.47, u1: 1.46, y0: FLOOR, y1: 11.17, style: 'door', leaf: 'slit', pane: [0.2, 0.95, 1.88], lock: 'right', paint: BLUE, sill: false, deep: 0.05, step: false }, pane(2.34, 4.18, 9.91, 11.19, [], { style: { split: [0.647], vent: [0, 0.7] } })] });
  m.wall(f, { u0: 0, u1: JOIN, o: W, y0: FOOT, top: [[0, HEAD], [JOIN, HEAD]], look: CREAM });
  m.wall(f, { u0: d0, u1: d1, o: W + 0.02, y0: 12.76, top: [[d0, 14.16], [d1, 14.16]], look: UPVC, holes: [pane(2.4, 4.2, 12.83, 14.0, [], { style: { split: [0.653], vent: [0, 0.7] }, deep: 0.05 })] });
  if (fine) {
    m.box(f, JOIN, 0.47, W, W + 0.02, FOOT, 9.05, PLINTH); m.box(f, 1.46, R, W, W + 0.02, FOOT, 9.05, PLINTH); box(2.27, 4.34, W - 0.02, W + 0.07, 9.85, 9.91, SILL);
    m.pipe(f, 0.31, W, 8.95, 12.5, UPVC); box(0.25, 0.37, W + 0.02, W + 0.15, 12.28, 12.52, UPVC);
    m.box(f, 0.82, 1.15, W - 0.02, W + 0.004, 9.865, 9.94, STEEL, { under: true }); box(0.86, 1.11, W + 0.004, W + 0.012, 9.88, 9.925, gloss(0x8f9498)); m.box(f, 1.31, 1.345, W - 0.02, W + 0.006, 10.0, 10.24, STEEL); box(1.21, 1.34, W + 0.03, W + 0.045, 10.13, 10.15, STEEL); // the letter plate and the lever
    box(1.61, 1.94, W, W + 0.012, 10.36, 10.53, gloss(0x7d8084)); lettering(m, f, 'sea spray', { mid: 1.775, o: W + 0.014, y: 10.428, high: 0.032, look: UPVC });
    // the ship's lantern over the door
    const [x, , z] = f.at(1.03, W + 0.17, 0), turned = (rings, look) => m.mesh.lathe({ x, z, sides: near ? 14 : 7, rings, ...look }); turned([[0.001, 11.86], [0.03, 11.85], [0.045, 11.79], [0.06, 11.76], [0.155, 11.7], [0.155, 11.685], [0.05, 11.7], [0.001, 11.7]], BLACK); turned([[0.001, 11.47], [0.04, 11.48], [0.062, 11.53], [0.066, 11.69], [0.001, 11.7]], gloss(0xc9ccc8)); for (const y of [11.52, 11.6, 11.67]) turned([[0.05, y - 0.008], [0.08, y - 0.008], [0.08, y + 0.008], [0.05, y + 0.008]], BLACK); box(1.015, 1.045, W, W + 0.17, 11.84, 11.865, BLACK); m.box(f, 0.98, 1.08, W, W + 0.025, 11.74, 11.92, BLACK);
  }

  // the roof: slates up to the edge of the flat, its gutter and boxed eaves broken where the dormer comes down
  for (const [a, b] of [[0, d0], [d1, VERGE]]) m.roof(f, { u0: a, u1: b, mid: EDGE, ridge: TOP, front: [W, HEAD], cover: SLATES, eaves: 0.28, gutter: false, tiles: null });
  if (m.level > 0) for (const [a, b] of [[0, 2.47], [4.29, VERGE]]) { box(a, b, W, W + 0.26, 12.5, 12.56, BOARD); box(a, b, W + 0.24, W + 0.27, 12.5, 12.66, UPVC); if (near) { const n = Math.ceil((b - a) / 1.1), e = W + 0.28; for (let i = 0; i <= 8; i++) { const p = (i / 8) * Math.PI, q = ((i + 1) / 8) * Math.PI; if (i < 8) for (const s of [1, 0.86]) m.flat(f, [[a, e + 0.055 - 0.055 * s * Math.cos(p), 12.68 - 0.06 * s * Math.sin(p)], [b, e + 0.055 - 0.055 * s * Math.cos(p), 12.68 - 0.06 * s * Math.sin(p)], [b, e + 0.055 - 0.055 * s * Math.cos(q), 12.68 - 0.06 * s * Math.sin(q)], [a, e + 0.055 - 0.055 * s * Math.cos(q), 12.68 - 0.06 * s * Math.sin(q)]], s === 1 ? [0, -Math.cos((p + q) / 2), -Math.sin((p + q) / 2)] : [0, Math.cos((p + q) / 2), Math.sin((p + q) / 2)], UPVC); } for (let i = 0; i <= n; i++) { const u = Math.min(b - 0.05, a + ((b - a) * i) / n); box(u, u + 0.04, e - 0.01, e + 0.118, 12.605, 12.695, UPVC); } } else m.box(f, a, b, W + 0.27, W + 0.39, 12.62, 12.69, UPVC, { under: true, back: true }); }
  m.flat(f, [[VERGE, W + 0.28, slope(W + 0.28)], [VERGE, EDGE, TOP + 0.05], [VERGE, EDGE, TOP - 0.12], [VERGE, W + 0.28, slope(W + 0.28) - 0.17]], [1, 0, 0], UPVC); if (m.level > 0) m.flat(f, [[VERGE, W + 0.28, slope(W + 0.28) - 0.17], [VERGE, EDGE, TOP - 0.12], [R, EDGE, TOP - 0.12], [R, W + 0.28, slope(W + 0.28) - 0.17]], [0, 0, -1], UPVC);
  // the dormer's cheeks, cement above the slates, and its lid, which falls a little to a gutter of its own
  const lid = (o) => 14.63 + ((o + 2.0) / 2.33) * -0.41;
  for (const [u, s] of [[d0, -1], [d1, 1]]) { m.flat(f, [[u, W + 0.02, 12.76], [u, W + 0.02, lid(W) - 0.02], [u, EDGE, lid(EDGE) - 0.02], [u, EDGE, TOP - 0.02]], [s, 0, 0], CEMENT); if (m.level > 0) { m.flat(f, [[u + s * 0.07, W + 0.33, lid(W + 0.33) + 0.02], [u + s * 0.07, EDGE - 0.1, lid(EDGE - 0.1) + 0.02], [u + s * 0.07, EDGE - 0.1, lid(EDGE - 0.1) - 0.16], [u + s * 0.07, W + 0.33, lid(W + 0.33) - 0.16]], [s, 0, 0], UPVC); m.flat(f, [[u + s * 0.07, W + 0.3, lid(W + 0.3) - 0.16], [u + s * 0.07, EDGE, lid(EDGE) - 0.16], [u, EDGE, lid(EDGE) - 0.16], [u, W + 0.3, lid(W + 0.3) - 0.16]], [0, 0, -1], UPVC); if (fine) box(Math.min(u, u - s * 0.12), Math.max(u, u - s * 0.12), W + 0.02, W + 0.06, 12.8, 14.12, UPVC); } }
  m.flat(f, [[d0 - 0.09, W + 0.3, lid(W + 0.3) + 0.03], [d1 + 0.09, W + 0.3, lid(W + 0.3) + 0.03], [d1 + 0.09, -2.2, lid(-2.2) + 0.03], [d0 - 0.09, -2.2, lid(-2.2) + 0.03]], [0, 0.1, 1], SLATES);
  if (m.level > 0) { box(d0 - 0.07, d1 + 0.07, W + 0.02, W + 0.28, 14.05, 14.1, UPVC); m.box(f, d0 - 0.1, d1 + 0.1, W + 0.26, W + 0.37, 14.11, 14.22, UPVC, { under: true, back: true }); }
  if (fine) { box(2.3, 4.28, W + 0.02, W + 0.055, 14.02, 14.06, UPVC); box(2.32, 4.28, W, W + 0.1, 12.765, 12.81, UPVC); }

  // the panels, a hand above the slates
  if (m.level > 0) for (const [a, b] of [[0.42, 1.57], [4.86, 6.0], [0.04, 0.4]]) {
    const o0 = -0.57, o1 = -1.84, up = (o, h) => slope(o) + h, P = (u, o, h) => [u, o, up(o, h)], CELL = { ...PAINTS.black, color: lin(0x3d4a62) }, LINE = gloss(0x9aa3b0); m.flat(f, [P(a, o0, 0.13), P(b, o0, 0.13), P(b, o1, 0.13), P(a, o1, 0.13)], [0, FALL, 1], CELL);
    m.flat(f, [P(a, o0, 0.13), P(b, o0, 0.13), P(b, o0, 0.09), P(a, o0, 0.09)], [0, 1, -0.5], STEEL); for (const [u, s] of [[a, -1], [b, 1]]) m.flat(f, [P(u, o0, 0.13), P(u, o1, 0.13), P(u, o1, 0.09), P(u, o0, 0.09)], [s, 0, 0], STEEL); m.flat(f, [P(a, o0, 0.09), P(b, o0, 0.09), P(b, o1, 0.09), P(a, o1, 0.09)], [0, -FALL, -1], BLACK);
    if (!fine) continue; const thin = (u0, p0, u1, p1, w, h, look) => { const across = Math.abs(u1 - u0) > 0.01; m.flat(f, across ? [P(u0, p0 + w, h), P(u1, p0 + w, h), P(u1, p0 - w, h), P(u0, p0 - w, h)] : [P(u0 - w, p0, h), P(u0 + w, p0, h), P(u0 + w, p1, h), P(u0 - w, p1, h)], [0, FALL, 1], look); };
    for (const u of [a + 0.015, b - 0.015]) thin(u, o0, u, o1, 0.016, 0.136, STEEL); for (const o of [o0 - 0.012, o1 + 0.012]) thin(a, o, b, o, 0.013, 0.136, STEEL); if (near) { for (let k = 1; k < 10; k++) thin(a, o0 + ((o1 - o0) * k) / 10, b, o0, 0.0025, 0.134, LINE); for (let u = b - 0.19; u > a + 0.05; u -= 0.18) thin(u, o0, u, o1, 0.003, 0.134, LINE); }
  }

  // the flat roof behind, and the walls under it
  m.flat(f, [[0, EDGE, FLAT], [VERGE - 0.2, EDGE, FLAT], [VERGE - 0.2, BACK - 0.1, FLAT], [4.45, BACK - 0.1, FLAT], [4.45, -10.45, FLAT], [1.45, -10.45, FLAT], [1.45, -6.35, FLAT], [0, -6.35, FLAT]], [0, 0, 1], FELT); m.box(f, 0, VERGE, EDGE - 0.16, EDGE, 14.3, TOP + 0.1, FELT, { back: true });
  m.wall(right, { u0: -W, u1: -BACK, y0: FOOT, top: [[-W, HEAD - 0.1], [-EDGE, TOP - 0.1], [-EDGE + 0.01, FLAT - 0.1], [-BACK, FLAT - 0.1]], look: YELLOW, holes: [pane(4.4, 5.4, 12.0, 13.1), pane(4.4, 5.4, 9.9, 11.0)] });
  m.wall(rear, { u0: -R, u1: -4.35, o: -BACK, y0: FOOT, top: [[-R, FLAT - 0.1], [-4.35, FLAT - 0.1]], look: YELLOW }); m.wall(f.across(4.35, 0, 1), { u0: -BACK, u1: 10.35, y0: FOOT, top: [[-BACK, FLAT - 0.1], [10.35, FLAT - 0.1]], look: YELLOW });
  m.wall(rear, { u0: -4.35, u1: -1.5, o: 10.35, y0: FOOT, top: [[-4.35, FLAT - 0.1], [-1.5, FLAT - 0.1]], look: YELLOW, holes: [pane(-3.3, -1.9, 10.55, 11.55, [0.5])] }); // its yellow end towards the harbour
  if (m.level > 0) { m.box(rear, -4.47, -1.42, 10.3, 10.47, FLAT - 0.16, FLAT + 0.1, UPVC, { under: true }); m.box(f, 5.74, VERGE - 0.18, BACK - 0.12, EDGE - 0.16, FLAT - 0.16, FLAT + 0.1, UPVC, { under: true }); m.box(rear, -VERGE + 0.2, -4.35, -BACK, -BACK + 0.12, FLAT - 0.16, FLAT + 0.1, UPVC, { under: true }); m.box(f, 4.35, 4.47, -10.45, BACK, FLAT - 0.16, FLAT + 0.1, UPVC, { under: true }); }
  m.flat(f, [[1.5, -6.4, 13.4], [1.5, -10.35, 13.4], [1.5, -10.35, FLAT], [1.5, -6.4, FLAT]], [-1, 0, 0], YELLOW); m.flat(f, [[0, W, HEAD], [0, EDGE, TOP], [0, EDGE, FLAT], [0, -6.4, FLAT], [0, -6.4, 11], [0, W, 11]], [-1, 0, 0], CREAM);

  // the wing behind the neighbour: cream below, silvered boards above, its ridge running to the beach
  const [end, S0, N0, mid, eave, ridge, band] = [-6.5, -6.37, -10.4, -8.3, 13.55, 14.02, 11.32], west = f.across(end, 0, -1), roofAt = (o) => ridge - (Math.abs(o - mid) / 2.1) * (ridge - eave);
  const long = { u0: -9.85, u1: -8.2, y0: 12.12, y1: 13.35 };
  m.wall(west, { u0: N0, u1: S0, y0: FOOT, top: [[N0, band], [S0, band]], look: YELLOW, holes: [pane(-9.35, -7.5, 10.15, 11.05, [0.69])] }); m.wall(west, { u0: N0, u1: S0, o: 0.03, y0: band, top: [[N0, roofAt(N0)], [mid, ridge - 0.03], [S0, roofAt(S0)]], look: CLAD, holes: [pane(long.u0, long.u1, long.y0, long.y1, [0.25, 0.5, 0.75])] });
  m.wall(rear, { u0: -1.5, u1: -end, o: -N0, y0: FOOT, top: [[-1.5, band], [-end, band]], look: YELLOW, holes: [{ u0: 0.2, u1: 1.05, y0: FLOOR, y1: 11.1, style: 'door', leaf: 'half', paint: UPVC, sill: false, deep: 0.07 }, pane(-0.95, -0.35, 10.2, 11.0)] }); m.wall(rear, { u0: -1.5, u1: -end, o: -N0 + 0.03, y0: band, top: [[-1.5, roofAt(N0)], [-end, roofAt(N0)]], look: CLAD, holes: [pane(3.8, 5.95, 12.2, 13.35, [0.25, 0.5, 0.75])] });
  m.wall(f, { u0: end, u1: 0, o: S0, y0: FOOT, top: [[end, roofAt(S0)], [0, roofAt(S0)]], look: CLAD });
  for (const [o, s] of [[S0 + 0.12, 1], [N0 - 0.2, -1]]) { m.flat(f, [[end - 0.2, mid, ridge + 0.05], [1.5, mid, ridge + 0.05], [1.5, o, roofAt(o) + 0.05], [end - 0.2, o, roofAt(o) + 0.05]], [0, s * 0.2, 1], of('concrete', 0x77797b)); m.flat(f, [[end - 0.2, mid, ridge + 0.05], [end - 0.2, o, roofAt(o) + 0.05], [end - 0.2, o, roofAt(o) - 0.06], [end - 0.2, mid, ridge - 0.06]], [-1, 0, 0], of('boards', 0x6f7274)); if (fine) m.flat(f, [[end - 0.2, mid, ridge - 0.06], [end - 0.2, o, roofAt(o) - 0.06], [end, o, roofAt(o) - 0.06], [end, mid, ridge - 0.06]], [0, 0, -1], CLAD); }
  if (m.level > 0) { m.box(rear, -1.5, -end + 0.2, -N0 + 0.19, -N0 + 0.3, 13.42, 13.52, UPVC, { under: true, back: true }); m.box(f, -3.65, -2.85, -11.1, N0, FOOT, 11.6, YELLOW, { back: true }); m.mesh.bar(f.at(-3.4, -10.85, 11.55), f.at(-3.4, -10.85, 15.0), 0.075, STEEL, near ? 10 : 5); if (fine) { m.mesh.bar(f.at(-3.4, -10.85, 15.0), f.at(-3.4, -10.85, 15.12), 0.11, STEEL, 8); m.mesh.bar(f.at(1.6, -10.5, 13.4), f.at(1.6, -10.5, 14.2), 0.036, UPVC, 6); } } // the stove's chimney and flue
  if (near) for (const [g, a, b, o, holes] of [[west, N0, S0, 0.03, [long]], [rear, -1.5, -end, -N0 + 0.03, [{ u0: 3.8, u1: 5.95, y0: 12.2, y1: 13.35 }]]]) for (let y = band; y < 13.95; y += 0.15) { // the boards' edges
    const reach = g === west ? Math.max(0, (ridge - 0.08 - y) / ((ridge - eave) / 2.1)) : 99, p = g === west ? Math.max(a, mid - reach) : a, q = g === west ? Math.min(b, mid + reach) : b; if (q - p < 0.2 || (g !== west && y > 13.4)) continue; let bits = [[p, q]]; for (const h of holes) if (y > h.y0 - 0.02 && y < h.y1 + 0.02) bits = bits.flatMap(([c, d]) => [[c, h.u0], [h.u1, d]]); for (const [c, d] of bits) m.box(g, c, d, o, o + 0.012, y, y + 0.02, CLAD, { under: true });
  }
  // the yard behind, paved at the height of the floor and held up by stone
  m.flat(f, [[-5.8, N0, 9.05], [4.3, N0, 9.05], [4.3, -13.6, 9.05], [-5.8, -13.6, 9.05]], [0, 0, 1], PALE); if (m.level > 0) for (const [p, q, r, s] of [[-6.0, 4.5, -13.9, -13.55], [-6.05, -5.75, -13.7, N0], [4.3, 4.6, -13.7, BACK]]) m.box(f, p, q, r, s, FOOT, 9.95, of('rubble', 0xa39684), { back: true });

  if (m.level === 0) return;
  // before the door: yellow flags along the wall, two steps down to a sloping path, the gate
  m.flat(f, [[JOIN, W, 8.92], [R, W, 8.92], [R, 1.05, 8.92], [JOIN, 1.05, 8.92]], [0, 0, 1], fine ? of('concrete', 0x8a7c5e) : FLAG); m.flat(f, [[JOIN, 1.05, FOOT + 0.3], [R, 1.05, FOOT + 0.3], [R, 1.05, 8.92], [JOIN, 1.05, 8.92]], [0, 1, 0], FLAG); m.flat(f, [[JOIN, W, FOOT], [JOIN, 1.05, FOOT], [JOIN, 1.05, 8.92], [JOIN, W, 8.92]], [-1, 0, 0], FLAG);
  m.flat(f, [[0.9, 1.05, 8.72], [2.45, 1.05, 8.72], [2.45, 3.25, 8.35], [0.9, 3.25, 8.25]], [0, 0.2, 1], of('concrete', 0x9b8d70));
  if (fine) { box(0.42, 1.5, W, 0.36, 8.9, 9.05, FLAG); for (let i = 0; i < (near ? 12 : 6); i++) for (let j = 0; j < 2; j++) { const w = (R - JOIN) / (near ? 12 : 6), t = 0.86 + 0.24 * chance(i * 3.1 + j * 7.3); m.box(f, JOIN + w * i + 0.006, JOIN + w * (i + 1) - 0.006, W + 0.03 + j * 0.53, W + 0.545 + j * 0.53, 8.9, 8.945, { ...FLAG, color: FLAG.color.map((v) => v * t) }); } }
  { const [a, b, o] = [0.93, 2.35, 3.2], n = 10, w = (b - a) / n; if (!fine) m.box(f, a, b, o, o + 0.03, 8.25, 9.27, GATE, { back: true }); else { for (let i = 0; i < n; i++) m.box(f, a + w * i + 0.012, a + w * (i + 1) - 0.012, o, o + 0.022, 8.22 - i * 0.012, 9.25 + i * 0.005 + 0.012 * chance(i * 4.7), GATE, { back: true, under: true }); for (const y of [8.6, 9.02]) m.box(f, a, b, o - 0.045, o, y, y + 0.09, GATE, { back: true, under: true }); }
    m.box(f, 2.38, 2.47, o - 0.05, o + 0.04, FOOT, 9.36, POST, { back: true }); if (fine) block(m, f, 2.365, 2.485, o - 0.065, o + 0.055, 9.36, 9.43, POST, { c: 0.03, back: true }); m.box(f, 0.82, 0.9, o - 0.06, o + 0.02, FOOT, 9.2, GATE, { back: true }); }
  // the wall right of the gate: big rough stones set in pale cement, earth behind them
  const [a, b, o, top] = [2.5, 6.3, 3.15, 8.92]; m.box(f, a, b, o - 0.4, o - (fine ? 0.05 : 0), FOOT, top, PALE, { back: true }); m.flat(f, [[a, 1.05, 8.86], [b, 1.05, 8.9], [b, o - 0.4, 8.9], [a, o - 0.4, 8.86]], [0, 0, 1], of('concrete', 0x5d5140));
  if (fine) { let k = 0; for (const [y, h] of [[7.7, 0.32], [8.0, 0.36], [8.34, 0.34], [8.66, 0.27]]) for (let u = a + 0.03 - 0.15 * (k % 2), i = 0; u < b - 0.1; i++) { const l = 0.34 + 0.36 * chance(i * 3.3 + y), p = Math.max(a + 0.02, u), q = Math.min(b, u + l); if (q - p > 0.12) faced(m, f, p - 0.02, q + 0.02, o - 0.1, y - 0.02 + 0.03 * chance(i + y), y + h * (0.92 + 0.12 * chance(i * 7 + y)), 0.1, i * 1.9 + y, of('concrete', [0x9a8b76, 0x8b8072, 0xa89474, 0x948a7e][Math.floor(chance(k * 5.7 + y) * 4)])); u += l + 0.02; k++; } }

  // what grows there. [what, u, o, y, size, turn]
  const put = (rows) => rows.map(([k, u, p, y, s, t = u * 2.3]) => { const [x, , z] = f.at(u, p, 0); return [k, x, z, y, s, OUT + t]; });
  const stem = (pts, r0, r1) => { for (let i = 1; i < pts.length; i++) m.mesh.bar(f.at(...pts[i - 1]), f.at(...pts[i]), r0 + ((r1 - r0) * i) / pts.length, BARK, near ? 9 : fine ? 6 : 3); };
  stem([[4.45, 1.5, 8.6], [4.42, 1.5, 9.4], [4.72, 1.5, 10.2], [4.78, 1.5, 11.0], [4.9, 1.5, 11.8], [4.93, 1.5, 12.9], [5.2, 1.5, 14.0]], 0.12, 0.06); stem([[4.78, 1.5, 11.0], [4.52, 1.5, 11.75], [3.9, 1.5, 12.3], [3.42, 1.5, 13.1]], 0.085, 0.045); stem([[4.52, 1.5, 11.75], [4.64, 1.5, 11.95], [4.58, 1.5, 12.56]], 0.07, 0.04); stem([[4.9, 1.5, 11.8], [5.3, 1.5, 12.4], [5.7, 1.5, 13.2], [5.75, 1.5, 14.4]], 0.08, 0.05); if (fine) stem([[4.42, 1.5, 9.3], [4.25, 1.6, 9.9], [4.1, 1.7, 10.5]], 0.07, 0.05);
  const heads = [['darkcrown', 4.05, 1.7, 10.75, 2.0], ['darkcrown', 5.77, 1.5, 14.6, 1.7], ['darkcrown', 4.75, 1.8, 10.0, 1.5], ['darkcrown', 5.2, 1.45, 14.15, 1.0]], low = [['straps', 0.55, 2.2, 8.8, 1.4], ['straps', 0.2, 2.1, 8.75, 1.25], ['straps', 0.75, 2.0, 8.6, 1.2], ['straps', 0.4, 1.8, 8.8, 1.3], ['hebe', 0.5, 2.95, 8.2, 1.35], ['hebe', -0.35, 2.9, 8.15, 1.25], ['hebe', 3.0, 2.75, 8.86, 0.85], ['hebe', 3.6, 2.8, 8.86, 0.95], ['hebe', 4.35, 2.75, 8.86, 0.95], ['hebe', 5.1, 2.75, 8.88, 0.9]];
  if (near) plant(m.mesh, put([...heads, ...low, ['tuft', 2.05, 0.12, 8.93, 0.22], ['tuft', 2.5, 0.35, 8.93, 0.2], ['tuft', 3.1, 0.1, 8.93, 0.26], ['bush', 1.75, 0.5, 8.93, 0.14], ['bush', 2.75, 0.12, 8.93, 0.18], ['tuft', 1.7, 1.15, 8.7, 0.24]]), m.level, true);
  else { plant(m.mesh, put(fine ? [...heads, ...low] : [heads[0], heads[1], low[2], low[5]]), 1, true); if (fine) plant(m.mesh, put([...heads, ...low].map((r) => [...r.slice(0, 5), 1.2])), 1, true); }
}

export const SEA_SPRAY = { 232829216: (mesh, level, b, Maker) => seaSpray(new Maker(mesh, level)) };
