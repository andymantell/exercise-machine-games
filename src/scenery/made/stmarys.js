// St Mary's, outside Hugh Town: houses made with the kit (docs/building-kit.md) from photographs, one each. Sizes come from those photographs, laid on the walls'
// lines in OpenStreetMap; roofs from the laser survey of 2018. What no photograph shows is judged, and said to be. Heights are above mean sea level.
import gardens from './gardens.gen.js';
import { clippedHedge, plant } from '../garden.js';
import { PAINTS, block, chance, gutter, ridge, tub } from '../kit.js';
import { house } from '../kit-house.js';
import { LAYER } from '../textures.js';
import { Frame, LOOK, lin } from '../parts.js';

const by = (build) => (mesh, level, b, Maker) => build(new Maker(mesh, level));
// The front wall's line, from its left end to its right as seen from outside, and a house standing behind it.
const front = (p, q) => { const f = new Frame(p[0], p[1], q[0] - p[0], q[1] - p[1]); return { f, stand: (u, l, w, more) => { const [x, , z] = f.at(u + l / 2, -w / 2, 0); return { at: [x, z], along: f.t, l, w, ...more }; } }; };

// Tamarisk (P1390 from its front garden, P1391 from the lawn at its gable): cream render under slates, its gables standing up through the roof under granite copings,
// a great stone chimney on the outside of the south one, dormers dressed in lead, a stone porch, and glazed doors on to a terrace. The north and west ends are judged.
const CREAM = { layer: LAYER.render, color: lin(0xdfd5c0) }, BAND = { layer: LAYER.concrete, color: lin(0xb3a794) }, COPE = { layer: LAYER.concrete, color: lin(0xb5a890) }, RUBBLE = { layer: LAYER.rubble, color: lin(0xaaa297) }, CORNER = { layer: LAYER.concrete, color: lin(0xb3a793) };
const SLATE = { layer: LAYER.slate, color: lin(0x77746e) }, LEAD = { layer: LAYER.render, color: lin(0x7d7f84) }, DUSK = { ...PAINTS.black, color: lin(0x3d3c3f) }, BLACK = { ...PAINTS.black, color: lin(0x1f2022) };
function tamarisk(m) {
  const base = 29.78, small = { split: [], grid: [3, 4] }, band = { look: BAND, w: 0.2, sill: true }, bare = { look: BAND, w: 0.16, sill: false };
  const all = { base, foot: 29.3, wall: CREAM, cover: SLATE, verge: null, eaves: 0.16, deep: 0.2, spout: BLACK, tiles: { ...LEAD } }, sash = (u, y, w, h, more) => ({ u, y, w, h, style: small, make: 'sash', surround: band, ajar: false, ...more });
  const french = (u, w, h) => ({ u, y: 0, w, h, door: 'farm', paint: PAINTS.white, surround: bare, sill: false }), dormer = (u, more) => ({ u, w: 0.92, y: 3.39, h: 1.11, in: 0.7, peak: 0.62, style: small, more: { look: LEAD, cheeks: LEAD, trim: DUSK, wide: 0.19, lip: 0.2, over: 0.24, seams: true, ridge: LEAD, make: 'sash', ajar: false, sill: false }, ...more });
  const east = front([50.4, -464.7], [49.9, -474.8]);
  house(m, { ...east.stand(0, 10.1, 8.22, { eave: 2.64, ridge: 6.12 }), ...all, coped: { look: COPE, kneel: 0.72, up: 0.13 }, pipes: [0.16],
    front: [sash(1.95, 0.74, 0.9, 1.25), sash(7.28, 0.74, 0.9, 1.25)], left: [french(1.88, 1.78, 2.08), { ...french(6.68, 1.14, 2.06), leaves: 2 }], back: [sash(8.75, 1.0, 0.86, 1.0), sash(1.8, 1.0, 0.86, 1.0)],
    dormers: [dormer(1.9), dormer(7.46), dormer(7.95, { back: true })], rooflights: [{ u: 4.68, w: 0.78, from: 0.42, to: 0.68, bar: true }],
    more(n, f) {
      const g = f.across(0, 0, -1), s = Math.sign((g.at(1, 0, 0)[0] - g.at(0, 0, 0)[0]) * f.n[0] + (g.at(1, 0, 0)[2] - g.at(0, 0, 0)[2]) * f.n[1]); // its u runs from west to east
      n.breast(g, 0, { u: 0.07 * s, w: 1.68, neck: 1.28, deep: 0.55, into: 0.37, y0: 29.3, y1: 32.11, y2: 32.42, y3: 36.6, look: RUBBLE, corners: CORNER, cope: COPE });
      n.pipe(f, 6.02, 4.11, 29.4, 31.58, BLACK); n.pipe(f.back(10.1, 0), 9.92, 4.11, 29.4, 32.27, BLACK);
      n.lamp(g, (6.65 - 4.11) * s, 0, 32.17);
      if (n.level > 0) n.porch(f, 4.11, { u0: 3.65, u1: 5.85, y0: 29.83, deep: 1.4, high: 2.0, rise: 1.13, over: 0.29, wall: RUBBLE, cover: SLATE, look: DUSK, blind: true, leaf: 'farm', doorLook: DUSK, wide: 0.8, frame: DUSK, surround: { look: BAND, w: 0.2, sill: false }, tiles: LEAD });
      for (const u of [3.98, 5.4]) n.lamp(f, u, 5.51, 31.6);
    } });
  const west = front([39.5, -467.3], [41.9, -467.5]), wing = { ...all, eaves: 0.14 };
  house(m, { ...west.stand(0, 6.6, 6.5, { eave: 3.12, ridge: 6.0 }), ...wing, joined: ['right'], pipes: [], front: [french(1.22, 1.58, 1.96)], left: [sash(3.25, 3.3, 0.86, 1.1)], back: [sash(1.3, 0.9, 0.86, 1.1)], rooflights: [{ u: 3.86, w: 0.7, from: 0.4, to: 0.64 }],
    more(n, f) { n.lamp(f, 1.18, 3.25, 32.12); if (n.level > 1) n.pipe(f, 2.14, 3.25, 32.28, 32.72, BLACK); } });
  const north = front([47.5, -474.7], [47.0, -480.1]);
  house(m, { ...north.stand(0, 5.45, 6.4, { eave: 2.55, ridge: 5.25 }), ...wing, joined: ['left'], pipes: [5.2], front: [sash(1.35, 0.74, 0.9, 1.25)], right: [sash(3.2, 0.9, 0.9, 1.15)], back: [sash(2.7, 0.9, 0.9, 1.1)] });
  if (m.level > 0) { // the terrace: grey setts round the south end
    const SETTS = { layer: LAYER.coursed, color: lin(0x8f8a85) }, y = 29.82, t = new Frame(0, 0, 1, 0);
    m.flat(t, [[38.9, -467.3, y], [38.9, -463.0, y], [41.2, -462.3, y], [51.6, -462.2, y], [51.9, -464.9, y], [42.1, -464.2, y]], [0, 0, 1], SETTS); m.flat(t, [[38.9, -467.3, y], [42.1, -464.2, y], [41.9, -467.5, y]], [0, 0, 1], SETTS);
  }
}

// Sylina (P1532 from its lane, one camera tied to the survey's ridge and ends): a long white bungalow under one steep roof of blue-black slates with a ridge yellow with lichen;
// a wide boarded gablet over the middle window, arched heads to the older lights, and a small glazed porch under a roof of its own round the left-hand corner. Everything behind is from the
// survey alone, its windows judged, as are the porch's far side and its door. u runs along the front, o out from it towards the lane.
const Y = new Frame(1262.6, -2224.0, -0.2013, -0.9795);
const PLASTER = { layer: LAYER.render, color: lin(0xf6f4ee) }, NIGHT = { layer: LAYER.slate, color: lin(0x565b64) }, OCHRE = { layer: LAYER.concrete, color: lin(0xa38743) }, UPVC = { ...PAINTS.white, color: lin(0xf0f0ee) }, FIRED = { layer: LAYER.concrete, color: lin(0xb5603f) }, PAVED = { layer: LAYER.concrete, color: lin(0xa19c92) }, ROCKS = [0x9f9585, 0x8d8475, 0xaca291, 0x958a7a].map((c) => ({ layer: LAYER.concrete, color: lin(c) }));
function sylina(m) {
  const f = Y, L = 14.91, D = 8.1, mid = -4.05, top = 52.05, wall = 48.68, foot = 45.4, fall = (top - wall) / -mid, eaves = 0.35, lap = 0.36, fine = m.level > 1, at = (o) => wall - fall * o;
  // a window of lights with arched heads: white corners laid over the glass, under the frame's top
  const arches = (g, o, { u0, u1, y1, n = 1, rise = 0.15 }) => { if (!fine) return; const W = u1 - u0, e = Math.min(0.049, W * 0.1), high = y1 - e, S = m.level > 2 ? 8 : 4; for (let i = 0; i < n; i++) { const a = i ? u0 + (W * i) / n + e / 2 : u0 + e, b = i < n - 1 ? u0 + (W * (i + 1)) / n - e / 2 : u1 - e, c = (a + b) / 2, h = (b - a) / 2, Q = (k) => { const t = k / S; return [c + h * (2 * t - 1), high - 0.05 - rise * (1 - Math.sqrt(Math.max(0, 1 - (2 * t - 1) ** 2)))]; }; for (let k = 0; k < S; k++) { const [p, q] = [Q(k), Q(k + 1)]; m.flat(g, [[p[0], o, p[1]], [q[0], o, q[1]], [q[0], o, high], [p[0], o, high]], [0, 1, 0], UPVC); } } };
  const lights = (u0, u1, y0, y1, n, more) => ({ u0, u1, y0, y1, style: n > 1 ? { split: Array.from({ length: n - 1 }, (_, i) => (i + 1) / n) } : 'one', make: 'casement', paint: UPVC, deep: 0.1, ajar: false, ...more });
  const seat = (a, b) => { const p = f.at(a[0], a[1], 0), q = f.at(b[0], b[1], 0); return new Frame(p[0], p[2], q[0] - p[0], q[2] - p[2]); }; // a wall between two points of the plan, from its left end to its right as seen from outside
  m.wall(f, { u0: 0, u1: L, o: 0, y0: foot, top: [[0, wall], [L, wall]], look: PLASTER, holes: [lights(2.74, 4.5, 47.27, 48.33, 3), lights(6.13, 7.46, 47.27, 48.33, 2), lights(8.77, 9.79, 47.3, 48.28, 2), lights(10.47, 11.01, 47.3, 48.28, 1)] });
  arches(f, -0.018, { u0: 2.74, u1: 4.5, y1: 48.33, n: 3 }); arches(f, -0.018, { u0: 8.77, u1: 9.79, y1: 48.28, n: 2 }); arches(f, -0.018, { u0: 10.47, u1: 11.01, y1: 48.28 });
  const left = f.across(0, 0, -1), right = f.across(L, 0, 1), back = f.back(0, 0), gable = [[-D, wall], [mid, top], [0, wall]];
  m.wall(left, { u0: -D, u1: 0, y0: foot, top: gable, look: PLASTER, holes: [lights(-2.3, -0.8, 47.27, 48.3, 2), lights(-7.3, -6.3, 47.27, 48.3, 2)] }); arches(left, -0.018, { u0: -2.3, u1: -0.8, y1: 48.3, n: 2 });
  m.wall(right, { u0: 0, u1: D, y0: foot, top: gable.map(([u, y]) => [-u, y]).reverse(), look: PLASTER, holes: [lights(1.6, 2.9, 47.27, 48.3, 2)] });
  m.wall(back, { u0: -7.62, u1: 0, o: D, y0: foot, top: [[-7.62, wall], [0, wall]], look: PLASTER, holes: [lights(-2.6, -1.4, 47.0, 48.3, 2), { u0: -4.6, u1: -3.7, y0: 45.95, y1: 48.0, style: 'door', leaf: 'half', paint: UPVC, sill: false, deep: 0.1 }, lights(-6.8, -5.6, 47.0, 48.3, 2)] });
  // the roof: whole behind, in three before, for the gablet's gap has neither eaves nor gutter
  const cover = { mid, ridge: top, cover: NIGHT, spout: UPVC, eaves }, [g0, g1, peak, high, out] = [5.08, 8.62, 6.78, 50.02, 0.3];
  m.roof(f, { ...cover, u0: -lap, u1: g0, front: [0, wall], tiles: OCHRE }); m.roof(f, { ...cover, u0: g0, u1: g1, front: [0, wall], eaves: 0, gutter: false, tiles: OCHRE }); m.roof(f, { ...cover, u0: g1, u1: L + 0.2, front: [0, wall], tiles: OCHRE }); m.roof(f, { ...cover, u0: -lap, u1: L + 0.2, back: [-D, wall], tiles: null });
  for (const [u, w] of [[-lap, -1], [L + 0.2, 1]]) for (const s of [1, -1]) { // white boards up the ends, and what is seen under the slates there
    const e = [u, mid + s * (-mid + eaves), wall - fall * eaves], a = [u, mid, top], d = ([x, o, y], h, i = 0) => [x - w * i, o, y + h], inn = w < 0 ? lap : 0.2; m.flat(f, [d(e, 0.05), d(a, 0.05), d(a, -0.13), d(e, -0.13)], [w, 0, 0], UPVC); m.flat(f, [d(e, -0.13), d(a, -0.13), d(a, -0.13, inn), d(e, -0.13, inn)], [0, 0, -1], UPVC);
  }
  const foot0 = at(out), T = 0.07, into = (y) => (wall - y) / fall; // the gablet: boarded, standing out as far as the eaves do; its ridge runs back into the slates
  m.wall(f, { u0: g0, u1: g1, o: 0.01, y0: wall - 0.3, top: [[g0, foot0 + 0.02], [peak, high], [g1, foot0 + 0.02]], look: PLASTER });
  m.flat(f, [[5.55, out - 0.06, 48.87], [8.05, out - 0.06, 48.87], [peak, out - 0.06, high]], [0, 1, 0], { layer: LAYER.boards, color: UPVC.color }); m.flat(f, [[5.55, 0, 48.87], [8.05, 0, 48.87], [8.05, out - 0.06, 48.87], [5.55, out - 0.06, 48.87]], [0, 0, -1], UPVC);
  for (const [u, w] of [[g0, -1], [g1, 1]]) {
    m.flat(f, [[u, out + 0.02, foot0 + T], [peak, out + 0.02, high + T], [peak, into(high) - 0.12, high + T], [u, out - 0.04, foot0 + T]], [w, 0, 1], { ...NIGHT, whole: true });
    m.flat(f, [[u, out + 0.03, foot0 + T], [peak, out + 0.03, high + T], [peak, out + 0.03, high - 0.13], [u - w * 0.02, out + 0.03, foot0 - 0.13]], [0, 1, 0], UPVC); m.flat(f, [[u, out + 0.03, foot0 - 0.13], [peak, out + 0.03, high - 0.13], [peak, 0, high - 0.13], [u, 0, foot0 - 0.13]], [-w, 0, -1], UPVC);
    if (fine) m.mesh.bar(f.at(u, out, foot0 + 0.09), f.at(peak, into(high), high + 0.08), 0.045, { layer: LAYER.render, color: lin(0xb9bdc2) }, 5); // lead in the valley
  }
  if (fine) m.mesh.bar(f.at(peak, out + 0.04, high + 0.1), f.at(peak, into(high), high + 0.1), 0.075, { layer: LAYER.concrete, color: lin(0x7f7768) }, 6);
  if (m.level > 0) m.skylight(f, { u0: 9.47, u1: 10.04, mid, ridge: top + 0.03, o: 0, y: wall + 0.03, from: 0.36, to: 0.51 });
  m.chimney(f, { u: 3.2, o: mid, w: 0.94, l: 0.5, y0: 51.4, y1: 52.9, look: PLASTER, cope: { layer: LAYER.concrete, color: lin(0x8d8a82) }, pots: 2, pot: 'roll', clay: FIRED, drip: false });
  // behind, on the right, a wing under a gable of its own
  const wing = f.across(11.3, 0, 1); m.roof(wing, { u0: 4.6, u1: 10.45, ridge: 51.6, front: [3.68, wall], back: [-3.68, wall], cover: NIGHT, spout: UPVC, eaves: 0.3, tiles: OCHRE });
  m.wall(back, { u0: -14.98, u1: -7.62, o: 10.3, y0: 44.9, top: [[-14.98, wall], [-11.3, 51.6], [-7.62, wall]], look: PLASTER, holes: [lights(-13.9, -12.3, 46.9, 48.2, 2), lights(-10.3, -8.7, 46.9, 48.2, 2)] });
  m.wall(f.across(14.98, 0, 1), { u0: D - 0.05, u1: 10.3, y0: 44.9, top: [[D - 0.05, wall], [10.3, wall]], look: PLASTER }); m.wall(f.across(7.62, 0, -1), { u0: -10.3, u1: -D + 0.05, y0: 44.9, top: [[-10.3, wall], [-D + 0.05, wall]], look: PLASTER });
  // the porch: white, its corner cut off, an arched light in each side, slates hipped down to a deep white eave
  const q = [[0, -5.3], [-0.82, -5.3], [-0.82, -3.3], [-0.55, -2.9], [0, -2.9]], P = [[0, -5.75], [-1.2, -5.75], [-1.2, -2.5], [0, -2.5]], y0 = 48.36, y1 = 49.22, R = [[0, -4.75], [0, -3.5]];
  q.slice(1).forEach((b, i) => { const a = q[i], g = seat(a, b), l = Math.hypot(b[0] - a[0], b[1] - a[1]), door = i === 1, w = i === 2 ? 0.07 : 0.12; m.wall(g, { u0: 0, u1: l, y0: foot, top: [[0, y0], [l, y0]], look: PLASTER, holes: door ? [{ u0: 0.2, u1: 1.06, y0: 46.15, y1: 48.2, style: 'door', leaf: 'half', paint: UPVC, sill: false, deep: 0.06 }, lights(1.24, 1.86, 47.27, 48.25, 1, { deep: 0.06 })] : [lights(w, l - w, 47.27, 48.25, 1, { deep: 0.06 })] }); arches(g, 0.022, door ? { u0: 1.24, u1: 1.86, y1: 48.25 } : { u0: w, u1: l - w, y1: 48.25 }); });
  const V = ([u, o], y) => [u, o, y]; m.flat(f, [V(P[3], y0 + 0.1), V(P[2], y0 + 0.1), V(R[1], y1)], [0, 1, 1], NIGHT); m.flat(f, [V(P[2], y0 + 0.1), V(P[1], y0 + 0.1), V(R[0], y1), V(R[1], y1)], [-1, 0, 1], NIGHT); m.flat(f, [V(P[1], y0 + 0.1), V(P[0], y0 + 0.1), V(R[0], y1)], [0, -1, 1], NIGHT);
  m.flat(f, P.map((p) => V(p, y0 - 0.03)), [0, 0, -1], UPVC); for (const [i, n] of [[0, [0, -1, 0]], [1, [-1, 0, 0]], [2, [0, 1, 0]]]) m.flat(f, [V(P[i], y0 - 0.03), V(P[i + 1], y0 - 0.03), V(P[i + 1], y0 + 0.11), V(P[i], y0 + 0.11)], n, UPVC);
  if (!fine) return;
  for (const [a, b] of [[P[2], R[1]], [P[1], R[0]]]) m.mesh.bar(f.at(...V(a, y0 + 0.12)), f.at(...V(b, y1 + 0.03)), 0.07, OCHRE, 6);
  m.pipe(f, 2.63, 0, foot + 0.2, 48.3, UPVC); m.pipe(f, 8.7, 0, foot + 0.2, 48.3, UPVC);
  m.box(f, 0.58, 0.96, 0, 0.025, 47.52, 47.83, UPVC, { under: true }); m.box(f, 0.6, 0.77, 0.02, 0.03, 47.55, 47.8, { ...PAINTS.white, color: lin(0x3a4f8c) }, { under: true }); m.box(f, 0.55, 0.99, 0, 0.03, 47.3, 47.46, { layer: LAYER.boards, color: lin(0x8a6233) }, { under: true }); // the plaque and the name board
  m.box(f, -1.1, -0.02, -2.88, -2.1, 45.6, 46.08, PAVED, { back: true }); m.box(f, -0.75, -0.02, -2.1, -1.55, 45.6, 45.98, PAVED, { back: true }); // two steps, a blue trough and a pot of flowers by them
  m.box(f, -0.62, -0.08, -0.62, -0.34, 45.87, 46.1, { ...PAINTS.white, color: lin(0x2c3f7a) }, { back: true });
  // the low wall of stones up the drive's edge, and a granite post in the hedge
  const line = [[0.18, 0.7], [0.3, 1.9], [0.55, 3.4], [0.95, 5.1], [1.4, 6.6], [1.62, 7.7]]; for (let k = 1, i = 0; k < line.length; k++) { const [a, b] = [line[k - 1], line[k]], l = Math.hypot(b[0] - a[0], b[1] - a[1]); for (let d = 0; d < l; d += 0.34, i++) for (const r of [0, 1]) { const c = chance(i * 2.3 + r * 9); if (r && c < 0.35) continue; const t = Math.min(1, (d + r * 0.17) / l), x = a[0] + (b[0] - a[0]) * t, o = a[1] + (b[1] - a[1]) * t, w = 0.15 + 0.07 * c; m.box(f, x - 0.13, x + 0.13 + 0.05 * c, o - w, o + w, 45.75 + r * 0.22, 45.75 + (r + 1) * 0.2 + 0.09 * c, ROCKS[(i + r) % 4], { back: true }); } }
  block(m, f, 3.15, 3.4, 5.05, 5.35, 45.8, 46.56, ROCKS[1], { c: 0.05, back: true });
}

// Pednbean (P1533 from its front garden, one camera solved with the house and the survey together: every line within 2 pixels or so): a white rendered house under blue-grey slates,
// two rooms' windows, an open porch with solid sides and a boarded gable, and a stack just over it whose rust has run down the slates. The palm hides everything right of the porch,
// so the window there is judged; the back, its wide dormer, the flat roof behind and the flat-roofed wing to the north are the survey's, their openings judged. u runs north along the front.
const P = new Frame(1257.7, -2341.8, -0.0938, -0.9956), mix = (a, b, t) => a.map((v, i) => Math.round(v + (b[i] - v) * t));
const CHALK = { layer: LAYER.render, color: lin(0xf3f3f1) }, STEEL = { layer: LAYER.slate, color: lin(0x777b84) }, TILE = { layer: LAYER.concrete, color: lin(0x3a3b3f) }, FELT = { layer: LAYER.concrete, color: lin(0x77787a) }, SAGE = { ...PAINTS.sage, color: lin(0x6f8780) }, OXBLOOD = { layer: LAYER.boards, color: lin(0x44261f) }, FLAG = [0xb9ab9a, 0xc4b5a2, 0xaea294].map((c) => ({ layer: LAYER.concrete, color: lin(c) })), GLAZE = { green: { ...PAINTS.white, color: lin(0x1f5444) }, blue: { ...PAINTS.white, color: lin(0x23357c) }, night: { ...PAINTS.white, color: lin(0x1b2436) }, clay: { ...PAINTS.white, color: lin(0x5a3a30) } };
function pednbean(m) {
  const f = P, L = 11.1, base = 41.7, ground = 41.52, foot = 41.0, wall = -0.05, eave = 44.47, top = 47.26, mid = -4.1, half = mid * -1 + wall, fall = (top - eave) / half, fine = m.level > 1, y = (h) => h - base;
  const [x, , z] = f.at(L / 2, mid, 0), rust = ([px, , pz]) => { const u = (px - f.x) * f.t[0] + (pz - f.z) * f.t[1], o = (px - f.x) * f.n[0] + (pz - f.z) * f.n[1], d = Math.max(0, Math.min(1, (o - mid) / half)), c = 6.1 - 0.2 * d, w = 0.4 + 0.55 * d, t = Math.max(0, 1 - Math.abs(u - c) / w); return o < mid ? STEEL.color : mix(STEEL.color, lin(0xa39074), Math.min(1, t * 1.6) * (0.95 - 0.35 * d)); };
  const upvc = (u0, u1, y0, y1, style, more) => ({ u: (u0 + u1) / 2, w: u1 - u0, y: y(y0), h: y1 - y0, style, make: 'casement', paint: UPVC, deep: 0.05, ajar: false, sill: false, ...more }), two = { split: [0.5], vent: [0.7, 0.7] };
  house(m, { at: [x, z], along: f.t, l: L, w: half * 2, base, foot, eave: y(eave), ridge: y(top), wall: CHALK, cover: { ...STEEL, stain: rust }, verge: UPVC, eaves: 0.13, tiles: { layer: LAYER.concrete, color: lin(0x37383b) }, spout: UPVC, pipes: [],
    front: [upvc(1.5, 3.37, 42.57, 43.8, { split: [0.685], vent: [0, 0.715] }), upvc(5.29, 5.92, 42.78, 43.8, 'one'), upvc(9.1, 10.4, 42.57, 43.8, two), { u: 6.69, y: 0, w: 0.94, h: 2.06, door: 'slit', paint: SAGE, pane: [0.17, 1.33, 1.68], lock: 'right', step: false, sill: false, deep: 0.03 }], left: [upvc(3.3, 4.5, 42.6, 43.8, two)], right: [], back: [],
    rooflights: [{ u: 1.83, w: 0.65, from: 0.46, to: 0.69 }, { u: 4.54, w: 0.54, from: 0.49, to: 0.715 }, { u: 7.38, w: 0.54, from: 0.51, to: 0.67 }],
    chimneys: [{ u: 6.1, w: 0.53, l: 0.5, up: 0.36, pots: 1, pot: 'roll', clay: { ...PAINTS.white, color: lin(0x5b2a26) }, plain: true, drip: false, look: CHALK, cope: CHALK }] });
  if (m.level > 0) { m.box(f, 0.02, L - 0.02, wall, 0.03, 44.1, 44.36, UPVC, { under: true }); m.box(f, 0.68, 0.98, wall, wall + 0.02, 43.25, 43.35, { ...PAINTS.black, color: lin(0x23262c) }, { under: true }); } // the board under the gutter; the name plate
  if (fine) for (const [a, b, s] of [[1.5, 3.37, 42.57], [5.29, 5.92, 42.78], [9.1, 10.4, 42.57]]) m.box(f, a - 0.07, b + 0.07, wall - 0.03, wall + 0.05, s - 0.05, s, UPVC, { under: true });

  // behind: the wide dormer let into the back slope, the flat roof beyond it, and the long low wing that comes forward to the front wall's line
  const b = f.back(0, 0), box = (u0, u1, o0, o1, h, holes = []) => { // walls on all four sides and a flat felt roof with a white edge
    m.wall(b, { u0: -u1, u1: -u0, o: -o0, y0: foot, top: [[-u1, h], [-u0, h]], look: CHALK, holes }); m.wall(f.across(u0, 0, -1), { u0: o0, u1: o1, y0: foot, top: [[o0, h], [o1, h]], look: CHALK }); m.wall(f.across(u1, 0, 1), { u0: -o1, u1: -o0, y0: foot, top: [[-o1, h], [-o0, h]], look: CHALK });
    m.box(f, u0 - 0.06, u1 + 0.06, o0 - 0.06, o1 + (o1 > -1 ? 0.06 : 0), h - 0.02, h + 0.13, UPVC, { under: true, back: true }); m.flat(f, [[u0, o0, h + 0.135], [u1, o0, h + 0.135], [u1, o1, h + 0.135], [u0, o1, h + 0.135]], [0, 0, 1], FELT);
  };
  const pane = (u0, u1, y0, y1) => ({ u0: -u1, u1: -u0, y0, y1, style: two, make: 'casement', paint: UPVC, deep: 0.05, ajar: false, sill: false });
  box(0.4, 11.12, -14.3, -8.1, 44.1, [pane(1.6, 3.2, 42.6, 43.8), { u0: -6.4, u1: -4.6, y0: 41.6, y1: 43.65, style: 'door', leaf: 'glazed', paint: UPVC, sill: false, deep: 0.05, leaves: 2 }, pane(8.2, 9.8, 42.6, 43.8)]);
  box(11.12, 13.86, -23.4, 0, 43.4); m.wall(f, { u0: 11.12, u1: 13.86, o: 0, y0: foot, top: [[11.12, 43.4], [13.86, 43.4]], look: CHALK, holes: [{ u0: 11.4, u1: 13.6, y0: 41.35, y1: 43.2, style: 'door', leaf: 'garage', paint: UPVC, sill: false, deep: 0.08, leaves: 1, step: false }] });
  const d0 = 1.6, d1 = 7.6, face = -7.55, head = 46.25, high = 46.98; m.wall(b, { u0: -d1, u1: -d0, o: -face, y0: 44.3, top: [[-d1, head], [-d0, head]], look: STEEL, holes: [pane(2.2, 3.7, 44.95, 46.0), pane(5.5, 7.0, 44.95, 46.0)] });
  for (const [u, s] of [[d0, -1], [d1, 1]]) m.flat(f, [[u, face, 44.3], [u, face, head], [u, mid - 0.4, high], [u, mid - 0.4, 46.6]], [s, 0, 0], STEEL);
  m.flat(f, [[d0 - 0.1, face - 0.15, head + 0.04], [d1 + 0.1, face - 0.15, head + 0.04], [d1 + 0.1, mid - 0.4, high + 0.06], [d0 - 0.1, mid - 0.4, high + 0.06]], [0, -0.2, 1], FELT); if (m.level > 0) m.box(f, d0 - 0.1, d1 + 0.1, face - 0.17, face, head - 0.1, head + 0.04, UPVC, { under: true, back: true });

  if (m.level === 0) return;
  // the porch: white side walls with a slated gable over them, a dark board in its point, two steps' height of black tiles
  const [a, c, p0, p1, out, sill] = [5.98, 6.17, 7.27, 7.42, 1.02, 43.66], ap = 6.69, peak = 44.12, over = 0.13, rise = 0.6, low = peak - rise * 0.87;
  for (const [u0, u1] of [[a, c], [p0, p1]]) m.box(f, u0, u1, wall, out, foot, sill, CHALK);
  m.flat(f, [[c, wall, sill - 0.02], [p0, wall, sill - 0.02], [p0, out, sill - 0.02], [c, out, sill - 0.02]], [0, 0, -1], CHALK); m.flat(f, [[a, out - 0.04, sill - 0.02], [p1, out - 0.04, sill - 0.02], [ap, out - 0.04, peak - 0.1]], [0, 1, 0], OXBLOOD);
  for (const s of [-1, 1]) {
    const e = ap + s * 0.87; m.flat(f, [[ap, out + over, peak + 0.05], [ap, wall, peak + 0.05], [e, wall, low + 0.05], [e, out + over, low + 0.05]], [s * rise, 0, 1], STEEL); m.flat(f, [[ap, out + over, peak - 0.02], [ap, wall, peak - 0.02], [e, wall, low - 0.02], [e, out + over, low - 0.02]], [-s * rise, 0, -1], UPVC);
    block(m, f, 0, 0.87, out + over - 0.03, out + over, -0.13, 0.03, UPVC, { back: true, way: ([l, o, h]) => [ap + s * l, o, peak - rise * l + h] }); m.flat(f, [[e, wall, low - 0.1], [e, out + over, low - 0.1], [e, out + over, low + 0.05], [e, wall, low + 0.05]], [s, 0, 0], UPVC);
  }
  m.box(f, c, p0, wall, out + 0.03, ground - 0.2, base, TILE); if (!fine) return;
  for (const u of [6.54, 6.9]) m.box(f, u - 0.004, u + 0.004, wall, out + 0.032, ground, base + 0.001, { layer: LAYER.concrete, color: lin(0x6c6c6e) }); m.box(f, 6.5, 7.1, 0.3, 0.8, base, base + 0.018, { ...PAINTS.black, color: lin(0x1c1b1b) }); // joints in the tiles, and a mat
  ridge(m, f.across(ap, 0, 1), ...[wall, out + over].map((o) => { const q = f.at(ap, o, 0), g = f.across(ap, 0, 1); return (q[0] - g.x) * g.t[0] + (q[2] - g.z) * g.t[1]; }).sort((i, j) => i - j), 0, peak + 0.13, rise, { layer: LAYER.concrete, color: lin(0x4a4b4e) }, { long: 0.4, r: 0.1 });
  for (let i = 0; i < 3; i++) for (let j = 0; j < 5; j++) m.box(f, 6.0 + i * 0.5, 6.485 + i * 0.5, 1.12 + j * 0.62, 1.725 + j * 0.62, 41.3, 41.55 + 0.006 * chance(i + j * 7), FLAG[(i + j * 2) % 3], { back: true }); // pale flags from the step to the lawn
  // what stands along the wall: a leaning stone, pots and their plants (the gardens' rows have the plants), sticks for a climber, the aerial behind the ridge
  block(m, f, 4.52, 4.9, 0, 0.09, 0, 0.55, { layer: LAYER.concrete, color: lin(0xbdb6a8) }, { c: 0.02, back: true, way: ([u, o, h]) => [u, 0.32 + o - h * 0.62, ground + 0.13 + h * 0.8] }); m.box(f, 4.45, 4.9, 0.0, 0.45, ground, ground + 0.13, PAINTS.black);
  for (const [u, o, w, k] of [[0.55, 0.3, 0.46, 'green'], [1.35, 0.32, 0.36, 'night'], [3.27, 0.3, 0.32, 'night'], [4.12, 0.34, 0.48, 'green'], [5.12, 0.24, 0.36, 'clay'], [5.68, 0.26, 0.26, 'clay'], [5.78, 1.68, 0.4, 'blue']]) tub(m, f, u, o, ground, w, GLAZE[k]);
  for (const [i, u] of [5.62, 5.68, 5.74].entries()) m.mesh.bar(f.at(u, 0.26, ground + 0.2), f.at(5.68 + (i - 1) * 0.02, 0.2, 43.45), 0.008, { layer: LAYER.boards, color: lin(0x5b4b3a) }, 4);
  for (const [u, o, tall, n] of [[0.55, 0.3, 0.55, 12], [4.12, 0.34, 0.62, 30]]) for (let i = 0; i < n; i++) { // stonecrop gone over: brown stalks under flat brown heads
    const q = chance(i * 3.1 + u), t = i * 2.4, r = (0.2 + 0.014 * n * 0.75) * Math.sqrt((i + 0.5) / n), h = ground + 0.35 + tall * (0.6 + 0.4 * q), at = [u + Math.cos(t) * r, o + Math.sin(t) * r * 0.75, h], w = 0.045 + 0.03 * q; m.mesh.bar(f.at(u + Math.cos(t) * 0.06, o + Math.sin(t) * 0.06, ground + 0.36), f.at(...at), 0.006, { layer: LAYER.render, color: lin(0x75503f) }, 3);
    m.mesh.lathe({ x: f.at(...at)[0], z: f.at(...at)[2], sides: 7, rings: [[0.008, h - 0.03], [w, h], [w * 0.7, h + 0.022], [0.001, h + 0.026]], layer: LAYER.render, color: lin([0x5a3230, 0x6b3f38, 0x4a2b28][i % 3]) });
  }
  const mast = { ...PAINTS.white, color: lin(0x9a9da0) }; m.mesh.bar(f.at(0.05, -4.25, 46.9), f.at(0.05, -4.25, 47.95), 0.016, mast, 5); m.mesh.bar(f.at(0.0, -4.25, 47.75), f.at(0.72, -4.25, 47.8), 0.01, mast, 4); for (let i = 0; i < 8; i++) m.mesh.bar(f.at(0.1 + i * 0.085, -4.25, 47.6 + i * 0.006), f.at(0.1 + i * 0.085, -4.25, 47.92 - i * 0.006), 0.005, mast, 3);
}

// Anchor Cottage, Hugh Town (P1359 over its yard wall, one camera solved with the house and the survey together: within 3 pixels): a small white house between a tall granite one and the low
// slated range beside it; blue shutters with a white diamond cut in each, a glazed room across its foot under a glass roof, which turns the corner into a white outhouse with an anchor on its
// wall, and a yard behind granite walls. Behind it other houses join on. Not seen, so judged: the outhouse's far side and its door, the yard's floor. u runs along the front from its left end.
const Q = new Frame(167.4, -634.4, -0.9978, 0.0665);
const COLD = { layer: LAYER.render, color: lin(0xf2f2ef) }, AGED = { layer: LAYER.slate, color: lin(0x6b6a67) }, HUNG = { layer: LAYER.slate, color: lin(0x3f4147) }, COBALT = { ...PAINTS.blue, color: lin(0x1e3287) }, INK = { ...PAINTS.navy, color: lin(0x1b2850) }, SQUARED = { layer: LAYER.squared, color: lin(0xb39c80) }, CEMENT = { layer: LAYER.concrete, color: lin(0xa39d90) }, LICHENED = { layer: LAYER.squared, color: lin(0x8c7559) }, WORN = { layer: LAYER.concrete, color: lin(0x9c9282) }, SILL = { layer: LAYER.concrete, color: lin(0x4c4d50) }, PLUM = { ...PAINTS.brown, color: lin(0x4a2620) }, STEELY = { ...PAINTS.grey, color: lin(0x9aa3ab) }, SHEET = { layer: LAYER.concrete, color: lin(0x5c5e5f) };
const CLEAR = { ...PAINTS.varnish, color: lin(0x8b9da1) }; // the glass roof, frosted and pale from above
function anchorCottage(m) {
  const f = Q, fine = m.level > 1, U = -0.34, V = 6.27, W = 4.58, mid = 2.1, top = 11.62, eave = 9.73, foot = 5.5, C = 5.42, B = 4.92, floor = 5.96, k = (top - eave) / (W - mid);
  const light = (u0, u1, y0, y1, style = 'one', more) => ({ u0, u1, y0, y1, style, make: 'casement', paint: UPVC, deep: 0.05, ajar: false, sill: false, ...more });
  // the house: its slates paler and yellower with lichen towards the ridge
  const old = ([x, y, z]) => mix(AGED.color, lin(0x857d6a), Math.max(0, Math.min(1, (y - 10.4) / 1.3)) * (0.3 + 0.7 * chance(x * 5.3 + z * 2.9 + y)));
  m.wall(f, { u0: U, u1: V, o: W, y0: foot, top: [[U, eave], [V, eave]], look: COLD, holes: [light(1.27, 2.2, 8.72, 9.47, { split: [], grid: [1, 2] }, { deep: 0.13 }), light(3.9, 4.8, 8.72, 9.44, { split: [], grid: [1, 2] }, { deep: 0.13 })] });
  m.wall(f.back(0, 0), { u0: -V, u1: -U, y0: foot, top: [[-V, 10.1], [-U, 10.1]], look: COLD }); for (const [u, s] of [[U, -1], [V, 1]]) m.flat(f, [[u, 0, foot], [u, W, foot], [u, W, eave], [u, mid, top], [u, 0, 10.1]], [s, 0, 0], COLD);
  m.roof(f, { u0: U - 0.06, u1: V, mid, ridge: top - 0.03, front: [W, eave - 0.03], back: [0, 10.07], cover: { ...AGED, stain: old }, eaves: 0.06, spout: UPVC, tiles: { layer: LAYER.concrete, color: lin(0x8c7b68) } });
  m.chimney(f, { u: -0.2, o: 1.75, w: 0.52, l: 0.5, y0: 11.0, y1: 12.28, look: { layer: LAYER.concrete, color: lin(0x8f8570) }, cope: { layer: LAYER.concrete, color: lin(0x85806f) }, pots: 0, plain: true, drip: false });
  m.chimney(f, { u: 5.78, o: 2.2, w: 0.62, l: 0.6, y0: 11.0, y1: 12.1, look: { layer: LAYER.concrete, color: lin(0x8a7f62) }, cope: { layer: LAYER.concrete, color: lin(0x83784f) }, pots: 0, plain: true, drip: false }); // against the granite gable
  if (m.level > 0) {
    m.box(f, U, V - 0.05, W, W + 0.03, 9.57, 9.68, INK, { under: true }); m.pipe(f, -0.03, W, 7.6, 9.58, UPVC);
    for (const u of [0.66, 2.24, 3.37, 4.92]) { // the shutters: boards, with a diamond let in
      if (!fine) m.box(f, u, u + 0.52, W, W + 0.03, 8.68, 9.56, COBALT); else for (let i = 0; i < 5; i++) m.box(f, u + i * 0.104 + 0.001, u + (i + 1) * 0.104 - 0.001, W, W + 0.032, 8.68, 9.56, COBALT, { under: true });
      if (fine) { const c = u + 0.26, y = 9.22; m.flat(f, [[c - 0.075, W + 0.034, y], [c, W + 0.034, y - 0.11], [c + 0.075, W + 0.034, y], [c, W + 0.034, y + 0.11]], [0, 1, 0], UPVC); }
    }
    for (const [a, b] of [[1.27, 2.2], [3.9, 4.8]]) if (fine) { m.box(f, a - 0.1, b + 0.1, W - 0.05, W + 0.07, 8.63, 8.68, SILL, { under: true }); m.box(f, a - 0.06, a, W, W + 0.015, 8.72, 9.53, UPVC); m.box(f, b, b + 0.06, W, W + 0.015, 8.72, 9.53, UPVC); m.box(f, a - 0.06, b + 0.06, W, W + 0.015, 9.47, 9.54, UPVC, { under: true }); }
  }
  // the slated dormer in the corner, over the low roof next door; it falls away from the house
  const D = 3.55, far = -2.33, dy = (u) => 10.16 + (u - U) * 0.464; m.wall(f, { u0: far, u1: U, o: D, y0: 7.3, top: [[far, dy(far)], [U, dy(U)]], look: HUNG, holes: [light(-1.75, -0.96, 8.42, 9.16, 'one', { deep: 0.02 })] });
  m.flat(f, [[far, 0.2, 7.3], [far, D, 7.3], [far, D, dy(far)], [far, 0.2, dy(far)]], [-1, 0, 0], HUNG); m.flat(f, [[far, 0.2, 7.3], [U, 0.2, 7.3], [U, 0.2, dy(U)], [far, 0.2, dy(far)]], [0, -1, 0], HUNG);
  m.flat(f, [[far - 0.08, 0.15, dy(far) + 0.02], [U, 0.15, dy(U) + 0.05], [U, D + 0.07, dy(U) + 0.05], [far - 0.08, D + 0.07, dy(far) + 0.02]], [-0.46, 0, 1], SHEET); if (fine) block(m, f, far - 0.08, U, D + 0.04, D + 0.07, -0.1, 0.04, HUNG, { way: ([u, o, y]) => [u, o, dy(u) + y] });

  // the glazed room: windows with two small lights over each, a half-glazed door, slate sills, all white below
  const y0 = 6.83, bar = 7.57, y1 = 7.97, L = 0.73, R = f.across(B, 0, -1), sg = Math.sign((R.at(1, 0, 0)[0] - R.at(0, 0, 0)[0]) * f.n[0] + (R.at(1, 0, 0)[2] - R.at(0, 0, 0)[2]) * f.n[1]) || 1, r = (a, b) => (sg > 0 ? [a, b] : [-b, -a]);
  const trio = (a, b) => [light(a, b, y0, bar), light(a, b, bar, y1, 2)], [ra, rb] = r(5.5, 6.74), [ha, hb] = r(C, 8.55);
  m.wall(f, { u0: L, u1: B, o: C, y0: foot, top: [[L, 8.08], [B, 8.08]], look: COLD, holes: [...trio(0.95, 2.37), { u0: 2.57, u1: 3.46, y0: floor, y1, style: 'door', leaf: 'half', paint: UPVC, panes: [1, 1], lock: 'right', plain: true, sill: false, deep: 0.05 }, ...trio(3.54, 4.87)] });
  m.wall(R, { u0: ha, u1: hb, y0: foot, top: [[ha, 8.08], [hb, 8.08]], look: COLD, holes: trio(ra, rb) });
  m.flat(f, [[L, W, foot], [L, C, foot], [L, C, 8.08], [L, W, 8.58]], [-1, 0, 0], COLD);
  m.flat(f, [[L + 0.05, W, 8.56], [B - 0.1, W, 8.56], [B - 0.1, C + 0.06, 8.12], [L + 0.05, C + 0.06, 8.12]], [0, 0.5, 1], CLEAR); m.box(f, L - 0.03, B, C, C + 0.05, 7.99, 8.13, UPVC, { under: true });
  if (m.level > 0) { m.flat(f, [[4.72, W + 0.01, 8.59], [B + 0.25, W + 0.01, 8.6], [B + 0.05, C + 0.05, 8.17], [4.75, C + 0.05, 8.15]], [0, 0.5, 1], LOOK.lead); m.box(f, L, B, W, W + 0.03, 8.56, 8.66, LOOK.lead); }
  if (fine) {
    for (const [a, b] of [[0.86, 0.8], [1.95, 1.96], [3.03, 3.08], [4.13, 4.13], [4.7, 4.7]]) m.mesh.bar(f.at(a, W, 8.58), f.at(b, C + 0.06, 8.14), 0.032, UPVC, 4);
    for (const [a, b] of [[0.88, 2.44], [3.5, B]]) m.box(f, a, b, C - 0.02, C + 0.09, y0 - 0.06, y0, SILL, { under: true }); const [sa, sb] = r(C, 6.76); m.box(R, sa, sb, -0.02, 0.09, y0 - 0.06, y0, SILL, { under: true });
    gutter(m, f, L - 0.06, B - 0.05, C + 0.05, 8.09, UPVC, 1); const [ga, gb] = r(C + 0.08, 7.98); gutter(m, R, ga, gb, 0.05, 8.11, UPVC, 1); m.pipe(f, L + 0.07, C, floor, 8.02, UPVC); const [pp] = r(6.98, 6.98); m.pipe(R, pp, 0, floor, 8.02, UPVC);
    const [ca, cb] = r(6.74, 6.9); m.box(R, ca, cb, 0, 0.03, floor - 0.2, 8.02, UPVC); const [lp] = r(6.82, 6.82); m.lamp(R, lp, 0.03, 7.86);
  }
  // the outhouse, one with it: grey felt rising to the granite house, a white board along its edge, its end wall in the lane's stone
  const E = 8.95, X = 7.3, rise = (u) => 8.14 + (u - B) * 0.2; m.flat(f, [[B - 0.1, W, rise(B - 0.1)], [X + 0.1, W, rise(X + 0.1)], [X + 0.1, E + 0.05, rise(X + 0.1)], [B - 0.1, E + 0.05, rise(B - 0.1)]], [-0.2, 0, 1], SHEET);
  m.wall(f, { u0: B, u1: X, o: E, y0: foot - 0.2, top: [[B, rise(B) - 0.03], [X, rise(X) - 0.03]], look: SQUARED }); m.flat(f, [[X, W, foot], [X, E, foot], [X, E, rise(X) - 0.02], [X, W, rise(X) - 0.02]], [1, 0, 0], COLD); m.flat(f, [[B, 8.55, foot - 0.2], [B, E, foot - 0.2], [B, E, 8.11], [B, 8.55, 8.11]], [-1, 0, 0], SQUARED);
  if (m.level > 0) { m.flat(f, [[B - 0.1, W + 0.9, rise(B - 0.1)], [B - 0.1, E + 0.05, rise(B - 0.1)], [B - 0.1, E + 0.05, 7.97], [B - 0.1, W + 0.9, 7.97]], [-1, 0, 0], UPVC); m.flat(f, [[B - 0.1, W + 0.9, 7.97], [B, W + 0.9, 7.97], [B, E + 0.05, 7.97], [B - 0.1, E + 0.05, 7.97]], [0, 0, -1], UPVC); }
  if (fine) {
    block(m, f, B - 0.1, X + 0.1, E + 0.02, E + 0.06, -0.14, 0.01, UPVC, { way: ([u, o, y]) => [u, o, rise(u) + y] });
    m.mesh.bar(f.at(5.6, 6.44, 8.2), f.at(5.6, 6.44, 8.62), 0.055, STEELY, 10); m.box(f, 5.48, 5.72, 6.32, 6.56, 8.62, 8.7, STEELY, { under: true, back: true }); // the flue
    const s = (o, y, out = 0.03) => R.at(r(o, o)[0], out, y), iron = { ...PAINTS.black, color: lin(0x17181a) }, rod = (...p) => { for (let i = 1; i < p.length; i++) m.mesh.bar(s(...p[i - 1]), s(...p[i]), p[i][3] ?? 0.012, iron, 7); }; // the anchor, slung on the wall
    rod([7.73, 7.2], [8.22, 7.53, 0.03, 0.014]); rod([7.66, 7.52], [7.635, 7.42], [7.645, 7.32], [7.68, 7.25], [7.73, 7.2], [7.79, 7.13], [7.85, 7.09], [7.93, 7.065, 0.03, 0.008]); rod([7.625, 7.44], [7.66, 7.48]); rod([8.19, 7.55], [8.26, 7.56]);
    rod(...Array.from({ length: 13 }, (_, i) => [8.24 + 0.05 * Math.cos(i * 0.5236), 7.5 + 0.05 * Math.sin(i * 0.5236), 0.035, 0.006])); const [na, nb] = r(7.8, 8.15); m.box(R, na, nb, 0, 0.02, 7.7, 7.81, { ...PAINTS.varnish, color: lin(0x6d2d18) }, { under: true });
  }
  if (m.level === 0) return;
  // the yard: grey cement underfoot, its wall of squared granite under a rounded cement top, a picket gate, two folding chairs
  m.flat(f, [[0.4, C, 5.93], [B, C, 5.93], [B, 8.95, 5.85], [0.4, 8.95, 5.85]], [0, 0, 1], CEMENT); const [near, back, high] = [8.9, 8.55, 6.97];
  for (const [a, b] of [[0.42, 2.49], [3.14, B]]) {
    const hold = { u0: a, u1: b, o: near, y0: foot - 0.2, top: [[a, high], [b, high]] }, inner = { u0: -b, u1: -a, o: -back, y0: foot - 0.2, top: [[-b, high], [-a, high]] };
    m.wall(f, { ...hold, look: LICHENED }); m.wall(f.back(0, 0), { ...inner, look: LICHENED });
    for (const [u, s] of [[a, -1], [b, 1]]) m.flat(f, [[u, back, foot - 0.2], [u, near, foot - 0.2], [u, near, high], [u, back, high]], [s, 0, 0], LICHENED);
    if (!fine) m.box(f, a, b, back - 0.02, near + 0.03, high, high + 0.05, WORN, { back: true }); else for (let u = a, i = 0; u < b - 0.01; i++) { const e = Math.min(b, u + 0.7 + 0.5 * chance(i + a)); block(m, f, u, b - e < 0.3 ? b : e, back - 0.03, near + 0.04, high - 0.02, high + 0.045 + 0.012 * chance(i * 3 + a), WORN, { c: 0.028, back: true }); if (b - e < 0.3) break; u = e; }
  }
  if (!fine) { m.box(f, 2.5, 3.13, 8.7, 8.74, 5.85, 6.86, PLUM, { back: true }); return; }
  for (const u of [2.5, 3.05]) m.box(f, u, u + 0.085, 8.69, 8.74, 5.8, 6.83, PLUM, { back: true }); // the gate's two stiles, and its pales
  for (let i = 0; i < 7; i++) { const u = 2.6 + i * 0.0655, w = 0.042, h = 6.84 + 0.012 * chance(i * 5), z = 8.72; m.box(f, u, u + w, z, z + 0.02, 5.8, h, PLUM, { back: true }); for (const o of [z, z + 0.02]) m.flat(f, [[u, o, h], [u + w, o, h], [u + w / 2, o, h + 0.028]], [0, o > z ? 1 : -1, 0], PLUM); }
  for (const y of [6.0, 6.6]) m.box(f, 2.5, 3.13, 8.68, 8.72, y, y + 0.08, PLUM, { under: true, back: true });
  block(m, f, 2.52, 3.11, 8.695, 8.72, -0.035, 0.035, PLUM, { back: true, way: ([u, o, y]) => [u, o, 6.06 + (u - 2.52) * 0.95 + y] }); // its brace
  const chair = (u, o, turn) => { // white frame, brown slats; `turn` from facing the lane
    const c = Math.cos(turn), s = Math.sin(turn), at = (a, b, y) => f.at(u + a * c - b * s, o + a * s + b * c, 5.92 + y), bar = (p, q, w = 0.011) => m.mesh.bar(at(...p), at(...q), w, UPVC, 6); for (const a of [-0.2, 0.2]) { bar([a, 0.24, 0], [a, -0.24, 0.86]); bar([a, -0.2, 0], [a, 0.2, 0.45]); bar([a, -0.16, 0.45], [a, 0.22, 0.45]); }
    for (let i = 0; i < 5; i++) m.mesh.bar(at(-0.2, -0.13 + i * 0.08, 0.46), at(0.2, -0.13 + i * 0.08, 0.46), 0.02, PLUM, 4); for (let i = 0; i < 4; i++) { const h = 0.6 + i * 0.075, b = 0.24 - h * 0.558; m.mesh.bar(at(-0.2, b, h), at(0.2, b, h), 0.02, PLUM, 4); } bar([-0.2, -0.24, 0.86], [0.2, -0.24, 0.86]);
  };
  chair(1.02, 6.0, 0.05); chair(2.33, 6.35, -1.1);
}

// The low range beside Anchor Cottage (P1359 shows its slope over the yard: mossy slates, two roof windows, a white gutter and wall). Its ridge, far side and length are the survey's; the
// windows of its lane gable and of its far side are judged. Its outline on the map stands 1.3 m into the yard, where the photograph has none of it. u runs towards the house's back.
const MOSSY = { layer: LAYER.slate, color: lin(0x77705f) };
function anchorRange(m) {
  const f = Q.across(0.3, 0, 1), a = -9.3, b = 2.1, mid = -5.2, D = 7.18, foot = 3.8, top = 10.27, lo = 7.15, hi = 9.06, sash = (u0, u1, y0, y1) => ({ u0, u1, y0, y1, style: 'cross', make: 'sash', paint: UPVC, ajar: false }), moss = ([x, y, z]) => mix(MOSSY.color, lin(0x8c7f3c), Math.max(0, 1 - (y - 7.1) / 2.2) * Math.max(0, chance(Math.round(x * 2.2) * 1.7 + Math.round(z * 1.6) * 3.1) - 0.45) * 1.3);
  const back = f.back(0, 0), gable = [[-D, hi], [mid, top - 0.05], [0, lo]];
  m.wall(f, { u0: a, u1: b, y0: foot, top: [[a, lo], [b, lo]], look: COLD });
  m.wall(back, { u0: -b, u1: -a, o: D, y0: foot, top: [[-b, hi], [-a, hi]], look: COLD, holes: [sash(0.6, 1.45, 7.2, 8.4), sash(4.0, 4.85, 7.2, 8.4), sash(7.2, 8.05, 7.2, 8.4), sash(0.6, 1.45, 4.95, 6.2), sash(7.2, 8.05, 4.95, 6.2), { u0: 4.0, u1: 4.9, y0: 4.4, y1: 6.45, style: 'door', leaf: 'panel', paint: PAINTS.black, deep: 0.12 }] });
  for (const [u, s, holes] of [[a, -1, [sash(2.4, 3.2, 6.3, 7.3), sash(4.9, 5.7, 6.9, 8.1)]], [b, 1, []]]) { // its two gables, as seen from outside each
    const g = f.across(u, 0, s), w = Math.sign((g.at(1, 0, 0)[0] - g.at(0, 0, 0)[0]) * f.n[0] + (g.at(1, 0, 0)[2] - g.at(0, 0, 0)[2]) * f.n[1]), line = gable.map(([o, y]) => [o * w, y]); m.wall(g, { u0: Math.min(0, -D * w), u1: Math.max(0, -D * w), y0: foot, top: w > 0 ? line : line.reverse(), look: COLD, holes: holes.map((h) => (w > 0 ? { ...h, u0: -h.u1, u1: -h.u0 } : h)) });
  }
  m.roof(f, { u0: a - 0.1, u1: b, mid, ridge: top, front: [0, lo], back: [-D, hi], cover: { ...MOSSY, stain: moss }, eaves: 0.12, spout: UPVC, tiles: { layer: LAYER.concrete, color: lin(0x7d7360) } });
  m.chimney(f, { u: a + 0.45, o: mid, w: 0.6, l: 0.8, y0: 9.9, y1: 11.1, look: COLD, cope: CEMENT, pots: 1, drip: false });
  if (m.level > 0) { m.skylight(f, { u0: -5.75, u1: -4.85, mid, ridge: top + 0.02, o: 0, y: lo + 0.02, from: 0.6, to: 0.82 }); m.skylight(f, { u0: -4.2, u1: -3.65, mid, ridge: top + 0.02, o: 0, y: lo + 0.02, from: 0.58, to: 0.74 }); }
  if (m.level > 1) m.pipe(f, -7.35, 0, 5.5, lo - 0.1, UPVC);
}

export const ST_MARYS = { 992434149: by(anchorRange), 233006490: by(anchorCottage), 233411961: by((m) => { pednbean(m); if (m.level > 0 && gardens.pednbean) plant(m.mesh, m.level > 1 ? gardens.pednbean : gardens.pednbean.filter(([, , , , size]) => size > 0.9), m.level); }),
  233004421: by((m) => { tamarisk(m); plant(m.mesh, gardens.tamarisk, m.level); }),
  233411966: by((m) => { sylina(m); if (m.level > 0) clippedHedge(m.mesh, [[3.5, 3.0, 45.95], [6.2, 5.9, 45.95], [9.0, 8.8, 45.95], [11.6, 11.4, 45.85]].map(([u, o, y]) => { const [x, , z] = Y.at(u, o, 0); return [x, z, y]; }), { high: 1.7, wide: 1.2, tint: [0x5d7a2e, 0x4d6a28, 0x6e8a38, 0x415a22] }, m.level); if (gardens.sylina) plant(m.mesh, m.level > 1 ? gardens.sylina : gardens.sylina.filter(([kind, , , , size]) => size > 0.8 && kind !== 'tuft'), m.level); }) };
