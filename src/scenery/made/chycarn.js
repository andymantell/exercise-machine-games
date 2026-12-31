// Chy Carn, Hugh Town (P1475, its camera solved with the house, within about 2 pixels): a long white rendered house of a storey and a half under dark slates, its gable clad in red cedar above the
// ground floor, two pairs of cedar dormers on the front slope, a low gabled porch wing, and before it a terrace of pale flags with teak furniture.
// Not in the photograph, so judged: the back, where the laser survey has a wing under a ridge of its own and, at the far end, a low lean-to; all windows there; the porch wing's front and far side; the rooms.
// u runs along the front from its left corner as seen from the terrace, o out to the terrace; heights are above mean sea level.
import { plant } from '../garden.js';
import { PAINTS, block, chance, gutter, ridge, shiplap, timber } from '../kit.js';
import { Frame, lin } from '../parts.js';
import { LAYER } from '../textures.js';

const F = new Frame(734.9, -390.5, 7.5, 5.1), A = -0.1, B = 14.4, O = -0.38, BACK = -9.1, MID = -4.74, TOP = 33.04, OE = -0.17, EAVE = 29.64, VA = -0.24, VB = 14.54, FOOT = 24.7, DRIP = 26.75, CEDAR = 29.7, T = 26.76;
const of = (layer, hex) => ({ layer: LAYER[layer], color: lin(hex) }), gloss = (hex, as = 'white', rough) => ({ ...PAINTS[as], color: lin(hex), ...(rough && { door: rough }) });
const WALL = of('render', 0xf5f4f0), UPVC = gloss(0xf8f9fa), SLATES = of('slate', 0x34373c), RIDGE = of('slate', 0x55565a), LEAD = of('concrete', 0x74787c), DARK = gloss(0x1d1e20, 'black', 150), STEP = of('concrete', 0xd5d0c5), JOINT = of('concrete', 0x9d968a), KERB = of('concrete', 0x9c9b98);
const FLAGS = [0xcfc9bd, 0xc6c1b6, 0xd6d1c6, 0xcac3b4, 0xc2beb6].map((c) => of('concrete', c));
const fall = (TOP - EAVE) / (OE - MID), at = (o) => TOP - Math.abs(o - MID) * fall, down = (y) => OE - (y - EAVE) / fall; // the main roof's height over o, and where its front slope has the height y
const lights = (u0, u1, y0, y1, split, more) => ({ u0, u1, y0, y1, style: { split, ...more?.style }, frame: 0.06, make: 'casement', paint: UPVC, deep: 0.07, sill: false, ajar: false, ...more, ...(more?.style && { style: { split, ...more.style } }) });
const FRONT = [lights(0.54, 2.22, 27.12, 29.01, [0.47]), lights(3.57, 5.35, 27.93, 29.02, [0.31, 0.65]), lights(6.63, 8.45, 28.08, 29.0, [0.31, 0.66])];
const GROUND = [lights(-7.53, -6.96, 27.67, 29.05, []), lights(-5.56, -3.0, 27.68, 29.05, [0.26, 0.52, 0.78]), lights(-1.59, -1.0, 27.68, 29.09, [])], UPPER = lights(-5.58, -2.98, 29.85, 31.4, [0.26, 0.52, 0.78], { style: { vent: [0.53, 0.53, 0.53, 0.53] } });
const DORMERS = [[1.92, 3.53, 2.28, 3.25], [3.77, 5.43, 4.05, 5.11], [10.27, 11.95, 10.58, 11.76], [12.33, 14.0, 12.62, 13.72]];
const P = { a: 9.34, b: 11.83, o: 1.4, out: 1.63, mid: 10.58, top: 30.55, ea: 29.57, L: 9.11, R: 12.05 }, rise = (P.top - P.ea) / (P.mid - P.L); // the porch wing
const W = { a: A, b: 7.2, o: -14.6, mid: 3.55, top: 32.2, ea: 30.0, L: -0.32, R: 7.42 }, pitch = (W.top - W.ea) / (W.mid - W.L); // the wing behind

const slab = (m, f, pts, out, look) => m.flat(f, pts, out, { ...look, whole: true });

function house(m) {
  const f = F, some = m.level > 0.5, fine = m.level > 1, near = m.level > 2, box = (a, b, p, q, y, z, look, more) => m.box(f, a, b, p, q, y, z, look, { under: true, ...more });
  const L = f.across(A, 0, -1), R = f.across(B, 0, 1), rear = f.back(0, 0), head = 29.56, hole = (h) => (some ? h : []);
  // the front, the gable to the garden and the far end; the render stops at a drip, the footing under it stands back
  m.wall(f, { u0: A, u1: P.a, o: O, y0: DRIP, top: [[A, head], [P.a, head]], look: WALL, holes: hole(FRONT) }); m.wall(f, { u0: P.b, u1: B, o: O, y0: 26, top: [[P.b, head], [B, head]], look: WALL });
  m.wall(L, { u0: BACK, u1: O, y0: DRIP, top: [[BACK, CEDAR], [O, CEDAR]], look: WALL, holes: hole(GROUND) }); m.wall(L, { u0: BACK, u1: O - 0.04, o: -0.045, y0: FOOT, top: [[BACK, DRIP + 0.02], [O, DRIP + 0.02]], look: WALL }); m.wall(f, { u0: A + 0.04, u1: 0.6, o: O - 0.045, y0: 26, top: [[A, DRIP + 0.02], [0.6, DRIP + 0.02]], look: WALL });
  if (some) m.flat(L, [[BACK, -0.043, DRIP - 0.075], [O - 0.04, -0.043, DRIP - 0.075], [O - 0.04, -0.043, DRIP], [BACK, -0.043, DRIP]], [0, 1, 0], of('render', 0x6d6c6a)); // the damp line under it
  if (fine) m.flat(L, [[BACK, 0, DRIP], [O, 0, DRIP], [O, -0.05, DRIP], [BACK, -0.05, DRIP]], [0, 0, -1], WALL);
  m.wall(R, { u0: -O, u1: -BACK, y0: 25.4, top: [[-O, at(O) - 0.08], [-MID, TOP - 0.08], [-BACK, at(BACK) - 0.08]], look: WALL });
  // cedar boards laid level from the upper floor to the peak
  const wood = timber(L, 0x70564a, 'u', 2), up = (y) => [Math.max(BACK, MID - (TOP - 0.06 - y) / fall), Math.min(O, MID + (TOP - 0.06 - y) / fall)];
  m.wall(L, { u0: BACK, u1: O, o: 0.004, y0: CEDAR, top: [[BACK, CEDAR + 0.01], [up(CEDAR)[0], CEDAR + 0.02], [MID, TOP - 0.06], [up(CEDAR)[1], CEDAR + 0.02], [O, CEDAR + 0.01]], look: near ? { ...wood, color: wood.color.map((v) => v * 0.5) } : wood, holes: hole([UPPER]) }); if (near) shiplap(m, L, { o: 0.004, y0: CEDAR, y1: TOP - 0.1, span: up, holes: [UPPER] }, wood, { high: 0.142, thick: 0.009, seed: 5, vary: 0.16 });
  if (fine) for (const [g, o, hs, w] of [[f, O, FRONT.slice(1), 0.05], [L, 0, GROUND, 0.045], [L, 0.02, [UPPER], 0.045]]) for (const h of hs) m.box(g, h.u0 - 0.03, h.u1 + 0.03, o, o + w, h.y0 - 0.045, h.y0 + 0.005, UPVC, { under: true });
  if (fine) box(0.5, 2.26, O, O + 0.06, 27.03, 27.12, of('concrete', 0x8f7f78)); // the sliding door's sill, darker, and its handle
  if (near) { block(m, f, 0.61, 0.66, O - 0.03, O + 0.03, 28.02, 28.22, UPVC, { c: 0.01 }); block(m, f, 0.625, 0.645, O + 0.028, O + 0.036, 28.06, 28.18, DARK, { c: 0.003 }); }

  // the slates. The back slope runs down on to the wing behind; each roof is one sheet a side, and one hides what of the other lies under it
  m.roof(f, { u0: VA, u1: VB, mid: MID, ridge: TOP - 0.05, front: [O, at(O) - 0.05], back: null, cover: SLATES, eaves: OE - O, gutter: false, tiles: null });
  const eb = BACK - 0.2; slab(m, f, [[VA, MID, TOP], [VB, MID, TOP], [VB, eb, at(eb)], [VA, eb, at(eb)]], [0, -fall, 1], SLATES);
  if (fine) ridge(m, f, VA, VB, MID, TOP + 0.05, fall, RIDGE, { r: 0.1 });
  for (const [g, s, u] of [[L, -1, VA], [R, 1, VB]]) { // white boards up the gables and the soffit behind them
    const w = Math.abs(u - (s > 0 ? B : A)), k = (o) => -s * o; for (const [o0, o1] of [[OE, MID], [MID, eb]]) { const lo = o1 === MID ? o0 : o1; if (near) block(m, g, 0, 1, w, w + 0.02, -0.24, 0.0, UPVC, { back: true, c: 0.004, way: ([t, p, h]) => { const o = lo + (MID - lo) * t; return [k(o), p, at(o) + h]; } }); else if (some) m.flat(g, [[k(lo), w + 0.01, at(lo)], [k(MID), w + 0.01, TOP], [k(MID), w + 0.01, TOP - 0.24], [k(lo), w + 0.01, at(lo) - 0.24]], [0, 1, 0], UPVC); if (some) m.flat(g, [[k(lo), 0, at(lo) - 0.2], [k(MID), 0, TOP - 0.2], [k(MID), w, TOP - 0.2], [k(lo), w, at(lo) - 0.2]], [0, 0, -1], UPVC); if (near) m.flat(g, [[k(lo), w + 0.022, at(lo) + 0.03], [k(MID), w + 0.022, TOP + 0.03], [k(MID), w + 0.022, TOP - 0.02], [k(lo), w + 0.022, at(lo) - 0.02]], [0, 1, 0], RIDGE); }
  }
  if (some) { // the eaves: a deep white board, and at the gable the box it turns back into
    for (const [a, b] of [[VA, P.a], [P.b, VB]]) { box(a, b, O, OE, 29.4, 29.56, UPVC); if (near) gutter(m, f, a, b, OE, EAVE - 0.02, UPVC); else if (fine) m.box(f, a, b, OE, OE + 0.11, 29.54, 29.63, UPVC, { under: true, back: true }); }
    m.flat(L, [[-0.66, 0.145, 29.4], [OE, 0.145, 29.4], [OE, 0.145, EAVE - 0.05], [-0.66, 0.145, at(-0.66) - 0.05]], [0, 1, 0], UPVC); m.flat(L, [[-0.66, 0, 29.4], [-0.66, 0.145, 29.4], [-0.66, 0.145, 29.9], [-0.66, 0, 29.9]], [-1, 0, 0], UPVC); m.flat(L, [[-0.66, 0, 29.4], [OE, 0, 29.4], [OE, 0.145, 29.4], [-0.66, 0.145, 29.4]], [0, 0, -1], UPVC);
  }
  if (near) { // the pipe leaves the gutter a stride along it and slants back to the corner; at the far corner another, with a waste pipe running into it
    const bar = (p, q, r = 0.034) => m.mesh.bar(f.at(...p), f.at(...q), r, UPVC, 10); bar([0.3, OE + 0.05, 29.6], [0.3, OE + 0.05, 29.35]); bar([0.3, OE + 0.05, 29.37], [0.06, O + 0.06, 29.1]); bar([0.06, O + 0.06, 29.12], [0.06, O + 0.06, 26.84]); for (const y of [28.95, 27.9, 26.95]) bar([0.06, O + 0.06, y], [0.06, O + 0.06, y + 0.06], 0.043);
    bar([A - 0.06, -8.98, 29.9], [A - 0.06, -8.98, 25.2]); m.mesh.bar(f.at(A - 0.05, -8.98, 28.16), f.at(A - 0.05, -7.6, 28.09), 0.02, UPVC, 8); block(m, L, -3.9, -3.79, -0.045, -0.035, 26.28, 26.46, DARK, { c: 0.002 });
  } else if (fine) { m.pipe(f, 0.06, O, 26.84, 29.4, UPVC); m.mesh.bar(f.at(A - 0.06, -8.98, 29.9), f.at(A - 0.06, -8.98, 25.2), 0.034, UPVC, 6); }
  if (fine) for (const [u, y] of [[3.01, 28.89], [9.0, 28.84]]) { // round black lamps, a hood over the upper half and white glass under it
    const n = near ? 20 : 10; m.mesh.bar(f.at(u, O, y), f.at(u, O + 0.075, y), 0.145, DARK, n); m.flat(f, Array.from({ length: n }, (_, i) => [u + Math.cos((i / n) * 6.2832) * 0.145, O + 0.075, y + Math.sin((i / n) * 6.2832) * 0.145]), [0, 1, 0], DARK); m.flat(f, Array.from({ length: n / 2 + 1 }, (_, i) => { const t = Math.PI + (i / (n / 2)) * Math.PI; return [u + Math.cos(t) * 0.112, O + 0.079, y - 0.005 + Math.sin(t) * 0.112]; }), [0, 1, 0], gloss(0xe6e6e2, 'white', 90)); if (near) block(m, f, u - 0.125, u + 0.125, O + 0.07, O + 0.115, y - 0.012, y + 0.02, DARK, { c: 0.008 });
  }

  // behind: the back wall, the wing with its own ridge, and the low lean-to at the far end
  m.wall(rear, { u0: -B, u1: -W.b, o: -BACK, y0: FOOT, top: [[-B, at(BACK) - 0.05], [-W.b, at(BACK) - 0.05]], look: WALL, holes: hole([lights(-12.8, -11.2, 27.6, 28.9, [0.5]), lights(-9.6, -8.7, 27.8, 28.9, [])]) });
  m.wall(L, { u0: W.o, u1: BACK, y0: FOOT, top: [[W.o, W.ea + 0.05], [BACK, W.ea + 0.05]], look: WALL, holes: hole([lights(-12.6, -11.2, 27.6, 28.9, [0.5])]) }); m.wall(f.across(W.b, 0, 1), { u0: -BACK, u1: -W.o, y0: FOOT, top: [[-BACK, W.ea + 0.05], [-W.o, W.ea + 0.05]], look: WALL, holes: hole([{ u0: 10.2, u1: 11.1, y0: 25.75, y1: 27.8, style: 'door', leaf: 'half', paint: UPVC, deep: 0.08, sill: false }]) });
  m.wall(rear, { u0: -W.b, u1: -W.a, o: -W.o, y0: FOOT, top: [[-W.b, W.ea + 0.08], [-W.mid, W.top - 0.06], [-W.a, W.ea + 0.08]], look: WALL, holes: hole([lights(-4.5, -2.6, 29.8, 31.0, [0.34, 0.66]), lights(-6.2, -4.6, 27.0, 28.3, [0.5]), lights(-2.6, -1.0, 27.0, 28.3, [0.5])]) });
  const back = (y) => MID - (TOP - y) / fall, tail = W.o - 0.2; for (const [u, s] of [[W.L, -1], [W.R, 1]]) { slab(m, f, [[W.mid, back(W.top) + 0.05, W.top], [W.mid, tail, W.top], [u, tail, W.ea], [u, back(W.ea) + (s < 0 ? -0.15 : 0.05), W.ea]], [s * pitch, 0, 1], SLATES); if (some) m.flat(f, [[W.mid, tail, W.top], [u, tail, W.ea], [u, tail, W.ea - 0.2], [W.mid, tail, W.top - 0.2]], [0, -1, 0], UPVC); if (fine) m.box(f, Math.min(u, u + s * 0.1), Math.max(u, u + s * 0.1), tail, back(W.ea) - 0.15, W.ea - 0.1, W.ea + 0.01, UPVC, { under: true, back: true }); }
  if (fine) ridge(m, new Frame(...((p) => [p[0], p[2]])(f.at(W.mid, back(W.top), 0)), -f.n[0], -f.n[1]), 0, back(W.top) - tail, 0, W.top + 0.05, pitch, RIDGE, { r: 0.1 });
  const c = 17.0, y0 = 29.6; m.wall(f, { u0: B, u1: c, o: -1.5, y0: 25.8, top: [[B, 31.0], [c, y0]], look: WALL, holes: hole([lights(15.0, 16.2, 27.9, 29.0, [0.5])]) }); m.wall(rear, { u0: -c, u1: -B, o: 7.3, y0: 25.4, top: [[-c, y0], [-B, 31.0]], look: WALL }); m.wall(f.across(c, 0, 1), { u0: 1.5, u1: 7.3, y0: 25.4, top: [[1.5, y0], [7.3, y0]], look: WALL, holes: hole([lights(3.4, 5.4, 27.8, 28.9, [0.34, 0.66])]) });
  slab(m, f, [[B, -1.35, 31.1], [B, -7.45, 31.1], [c + 0.2, -7.45, y0 - 0.02], [c + 0.2, -1.35, y0 - 0.02]], [0.5, 0, 1], SLATES); if (some) { m.flat(f, [[B, -1.35, 31.1], [c + 0.2, -1.35, y0 - 0.02], [c + 0.2, -1.35, y0 - 0.2], [B, -1.35, 30.92]], [0, 1, 0], UPVC); m.box(f, c + 0.18, c + 0.28, -7.45, -1.35, y0 - 0.14, y0 - 0.03, UPVC, { under: true, back: true }); }
}

// A cedar dormer flush in the front slope: boards round a pair of casements and level boards on its cheeks, white boards and gutters under a little roof of slates.
function dormer(m, [a, b, p, q]) {
  const f = F, o = -1.6, near = m.level > 2, fine = m.level > 1, mid = (a + b) / 2, half = (b - a) / 2, ea = 31.88, top = 32.74, over = o + 0.25, h = (top - ea) / (half + 0.1), wood = timber(f, 0xa98a78, 'y', a), side = timber(f.across(a, 0, 1), 0x745a4d, 'u', a), y0 = at(o) - 0.04, back = (y) => down(y) - 0.05;
  m.wall(f, { u0: a, u1: b, o, y0, top: [[a, ea + 0.05], [mid, top - 0.08], [b, ea + 0.05]], look: wood, holes: m.level > 0.5 ? [lights(p, q, 30.77, 31.86, [0.5])] : [] }); if (fine) m.box(f, p - 0.02, q + 0.02, o, o + 0.04, 30.73, 30.78, UPVC);
  if (near) for (const [u, v] of [[a, p], [q, b]]) for (let i = 0, n = Math.round((v - u) / 0.12); i < n; i++) block(m, f, u + ((v - u) * i) / n + 0.002, u + ((v - u) * (i + 1)) / n - 0.002, o, o + 0.018, y0 + 0.02, ea + 0.02, { ...wood, color: wood.color.map((c) => c * (0.9 + 0.2 * chance(u * 7 + i))) }, { c: 0.003 }); // upright boards either side of the window
  for (const [u, s] of [[a, -1], [b, 1]]) {
    const g = f.across(u, 0, s), k = s > 0 ? -1 : 1, cheek = [[k * o, 0, y0], [k * o, 0, ea], [k * back(ea), 0, ea]]; m.flat(g, cheek, [0, 1, 0], near ? { ...side, color: side.color.map((v) => v * 0.5) } : side); if (near) shiplap(m, g, { y0, y1: ea, span: (y) => { const e = [k * o, k * Math.min(o, back(y) - 0.02)]; return [Math.min(...e), Math.max(...e)]; } }, side, { high: 0.142, thick: 0.009, seed: u, vary: 0.16 });
    const e = u + s * 0.1; slab(m, f, [[mid, over, top], [mid, back(top), top], [e, back(ea), ea], [e, over, ea]], [s * h, 0, 1], SLATES); if (m.level > 0.5) m.flat(f, [[mid, over, top - 0.05], [mid, o, top - 0.05], [e, o, ea - 0.05], [e, over, ea - 0.05]], [0, 0, -1], UPVC);
    if (near) { block(m, f, 0, half + 0.1, over - 0.02, over + 0.01, -0.15, 0.0, UPVC, { back: true, c: 0.004, way: ([t, r, y]) => [mid + s * t, r, top - t * h + y] }); m.flat(f, [[mid, over + 0.012, top + 0.025], [e, over + 0.012, ea + 0.025], [e, over + 0.012, ea - 0.015], [mid, over + 0.012, top - 0.015]], [0, 1, 0], RIDGE); const w = f.across(e, 0, s); gutter(m, w, Math.min(k * over, k * (back(ea) + 0.1)), Math.max(k * over, k * (back(ea) + 0.1)), 0, ea, UPVC); }
    else if (m.level > 0.5) m.flat(f, [[mid, over + 0.005, top], [e, over + 0.005, ea], [e, over + 0.005, ea - 0.15], [mid, over + 0.005, top - 0.15]], [0, 1, 0], UPVC);
    if (fine) { m.flat(f, [[e, over, ea - 0.14], [e, back(ea), ea - 0.14], [e, back(ea), ea], [e, over, ea]], [s, 0, 0], UPVC); m.flat(f, [[e, o, ea - 0.14], [u, o, ea - 0.14], [u, back(ea), ea - 0.14], [e, back(ea), ea - 0.14]], [0, 0, -1], UPVC); m.mesh.bar(f.at(mid, over, top), f.at(e, over, ea), 0.004, RIDGE, 3); }
    if (near) m.mesh.bar(f.at(mid, back(top) + 0.03, top + 0.02), f.at(e, back(ea) + 0.03, ea + 0.02), 0.012, LEAD, 5); // lead in the valley
  }
  if (fine) { const [x, , z] = f.at(mid, back(top), 0); ridge(m, new Frame(x, z, f.n[0], f.n[1]), 0, over + 0.02 - back(top), 0, top + 0.03, h, RIDGE, { r: 0.08, long: 0.4 }); }
}

// The porch wing at the front's right, under its own gable: a half-glazed door and a small window in its side to the terrace.
function porch(m) {
  const f = F, { a, b, o, out, mid, top, ea, L, R } = P, some = m.level > 0.5, fine = m.level > 1, near = m.level > 2, y = (u) => top - 0.06 - Math.abs(u - mid) * rise, W0 = f.across(a, 0, -1), E = f.across(b, 0, 1), head = 29.45;
  m.wall(W0, { u0: O, u1: o, y0: 26, top: [[O, head], [o, head]], look: WALL, holes: some ? [{ u0: -0.31, u1: 0.53, y0: 26.88, y1: 28.95, style: 'door', leaf: 'half', paint: UPVC, deep: 0.06, sill: false }, lights(0.62, 1.1, 28.16, 28.95, [], { style: { vent: [0.69] } })] : [] }); if (fine) m.box(W0, 0.59, 1.13, 0, 0.045, 28.11, 28.165, UPVC, { under: true });
  m.wall(f, { u0: a, u1: b, o, y0: 26, top: [[a, y(a)], [mid, y(mid)], [b, y(b)]], look: WALL }); m.wall(E, { u0: -o, u1: -O, y0: 26, top: [[-o, head], [-O, head]], look: WALL, holes: some ? [lights(-0.9, -0.1, 28.1, 28.95, [0.5])] : [] });
  for (const [u, s] of [[L, -1], [R, 1]]) {
    const w = s < 0 ? a : b; slab(m, f, [[mid, out, top], [mid, down(top) - 0.05, top], [u, down(ea) - 0.05, ea], [u, out, ea]], [s * rise, 0, 1], SLATES); if (!some) continue; m.flat(f, [[mid, out, top - 0.05], [mid, o, top - 0.05], [u, o, ea - 0.05], [u, out, ea - 0.05]], [0, 0, -1], UPVC);
    m.box(f, Math.min(u, w), Math.max(u, w), OE, out - 0.02, 29.4, 29.52, UPVC, { under: true }); const len = Math.abs(u - mid); if (near) block(m, f, 0, len, out - 0.02, out + 0.01, -0.2, 0.0, UPVC, { back: true, c: 0.004, way: ([t, r, h]) => [mid + s * t, r, top - t * rise + h] }); else m.flat(f, [[mid, out, top], [u, out, ea], [u, out, ea - 0.2], [mid, out, top - 0.2]], [0, 1, 0], UPVC);
    if (near) { const g = f.across(u, 0, s), k = s > 0 ? [-out, 0.15] : [-0.15, out]; gutter(m, g, k[0], k[1], 0, ea, UPVC); m.flat(f, [[mid, out + 0.012, top + 0.03], [u, out + 0.012, ea + 0.03], [u, out + 0.012, ea - 0.015], [mid, out + 0.012, top - 0.015]], [0, 1, 0], RIDGE); } else if (fine) m.box(f, Math.min(u, u + s * 0.1), Math.max(u, u + s * 0.1), 0, out, ea - 0.1, ea, UPVC, { under: true, back: true });
    if (near) m.mesh.bar(f.at(mid, down(top) + 0.02, top + 0.03), f.at(u, down(ea) + 0.02, ea + 0.03), 0.014, LEAD, 5);
  }
  if (fine) { const [x, , z] = f.at(mid, down(top), 0); ridge(m, new Frame(x, z, f.n[0], f.n[1]), 0, out - down(top), 0, top + 0.05, rise, RIDGE, { r: 0.09 }); }
}

const EDGE = [[0.1, O], [0.24, 1.52], [0.55, 2.66], [9.9, 2.95], [12.0, 2.6], [11.6, 2.25], [9.6, 2.2], [9.34, 1.45], [9.34, O]]; // the flags' edge
function garden(m) {
  const f = F, some = m.level > 0.5, fine = m.level > 1, near = m.level > 2; if (!some) return;
  // the terrace, a hand above the lawn's edge, of flags in courses broken over one another
  m.flat(f, EDGE.map(([u, o]) => [u, o, near ? T - 0.012 : T]), [0, 0, 1], near ? JOINT : FLAGS[0]); for (const [p, q] of [[1, 2], [2, 3], [3, 4], [0, 1]]) { const [a, b] = [EDGE[p], EDGE[q]]; m.flat(f, [[...a, T - 0.5], [...b, T - 0.5], [...b, T], [...a, T]], [a[1] - b[1], b[0] - a[0], 0], KERB); }
  if (near) for (let i = 0, o = O; o < 2.95; i++, o += 0.45) for (let u = 0.02 - 0.62 * chance(i * 3.3), k = 0; u < 11.9; k++) {
    const l = [0.6, 0.6, 0.45, 0.75][Math.floor(chance(i * 5 + k * 2.7) * 4)], hi = Math.min(o + 0.445, 2.66 + Math.min(u, 9.9) * 0.028), left = o < 1.5 ? 0.12 + (o - O) * 0.07 : 0.24 + (o - 1.5) * 0.27, a = Math.max(left, u), right = o < 1.4 ? 9.33 : 11.75, b = Math.min(right, u + l - 0.006), low = b > 9.4 ? Math.max(o, 2.23) : o;
    if (b - a > 0.06 && hi - low > 0.06) block(m, f, a, b, low, hi, T - 0.03, T + 0.004 * chance(i * 9 + k), FLAGS[Math.floor(chance(i * 11 + k * 7) * 5)], { c: 0.004 }); u += l;
  }
  // a round grey kerb at its corner, and the step to the sliding door
  if (fine) m.mesh.bar(f.at(0.24, 1.54, T - 0.06), f.at(0.55, 2.66, T - 0.06), 0.07, KERB, near ? 12 : 6);
  if (near) { block(m, f, 0.35, 2.55, O, 0.42, T - 0.1, 27.02, WALL, { c: 0.01 }); for (let i = 0; i < 4; i++) block(m, f, 0.34 + i * 0.555, 0.34 + (i + 1) * 0.555 - 0.006, O, 0.45, 27.02, 27.065, FLAGS[(i * 3) % 5], { c: 0.005 }); } else m.box(f, 0.35, 2.55, O, 0.42, T - 0.1, 27.06, STEP);
  if (fine) { // teak: a table gone grey, two seats and a chair against the wall, two chairs before it and one at its end
    const top = T + 0.74, wood = timber(f, 0xa09384, 'u', 4), leg = timber(f, 0xa3917c, 'y', 9); if (near) for (let i = 0; i < 7; i++) block(m, f, 3.1, 5.5, 0.85 + i * 0.137, 0.85 + i * 0.137 + 0.133, top - 0.028, top, wood, { c: 0.003, back: true }); else m.box(f, 3.1, 5.5, 0.85, 1.81, top - 0.03, top, wood, { under: true, back: true });
    m.box(f, 3.22, 5.38, 0.93, 1.73, top - 0.12, top - 0.03, wood, { under: true, back: true }); for (const u of [3.2, 5.32]) for (const o of [0.91, 1.67]) m.box(f, u, u + 0.08, o, o + 0.08, T, top - 0.03, leg, { back: true });
    const out = Math.atan2(f.n[1], f.n[0]), seat = (u, o, size, turn) => { const [x, , z] = f.at(u, o, 0); return ['teak', x, z, T + 0.05, size, turn, 0]; };
    plant(m.mesh, [seat(2.8, 0.25, 0.62, out), seat(4.0, 0.12, 1.45, out), seat(6.15, 0.05, 1.35, out), seat(3.95, 2.15, 0.56, out + Math.PI), seat(4.75, 2.15, 0.56, out + Math.PI), seat(6.5, 1.35, 0.62, out + Math.PI / 2)], m.level, true);
  }
  // blue lilies gone to seed along the dark hedge at the garden's end
  const grow = (kind, u, o, size, a = 0) => { const [x, , z] = f.at(u, o, 0); return [kind, x, z, 26.72, size, a, 0]; };
const lily = (list) => list.map(([u, o, size]) => grow('agapanthus', u, o, size));
  plant(m.mesh, [...lily([[16.4, 0.6, 0.9], [17.6, 1.9, 1.0], [17.9, 3.1, 1.1], [17.3, 4.0, 1.1], [18.0, 5.0, 1.0]]), ...(near ? lily([[17.2, 0.4, 0.9], [17.0, 4.8, 1.0], [18.2, 6.1, 1.0], [17.5, 3.5, 1.1], [17.7, 4.4, 1.0], [17.4, 2.6, 1.0], [16.9, 1.2, 0.9], [18.3, 3.9, 1.0]]) : [])], near ? m.level : fine ? 1 : 0.5, true);
}

export const CHY_CARN = { 232911347: (mesh, level, b, Maker) => { const m = new Maker(mesh, level); house(m); if (level > 0.5) for (const d of DORMERS) dormer(m, d); porch(m); garden(m); } };
