// St Mary's, outside Hugh Town: houses made with the kit (docs/building-kit.md) from photographs, one each. Sizes come from those photographs, laid on the walls'
// lines in OpenStreetMap; roofs from the laser survey of 2018. What no photograph shows is judged, and said to be. Heights are above mean sea level.
import gardens from './gardens.gen.js';
import { clippedHedge, plant } from '../garden.js';
import { PAINTS, block, chance } from '../kit.js';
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

// Sylina, McFarland's Down (P1532 from its lane, one camera tied to the survey's ridge and ends): a long white bungalow under one steep roof of blue-black slates with a ridge yellow with lichen;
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

export const ST_MARYS = { 233004421: by((m) => { tamarisk(m); plant(m.mesh, gardens.tamarisk, m.level); }),
  233411966: by((m) => { sylina(m); if (m.level > 0) clippedHedge(m.mesh, [[3.5, 3.0, 45.95], [6.2, 5.9, 45.95], [9.0, 8.8, 45.95], [11.6, 11.4, 45.85]].map(([u, o, y]) => { const [x, , z] = Y.at(u, o, 0); return [x, z, y]; }), { high: 1.7, wide: 1.2, tint: [0x5d7a2e, 0x4d6a28, 0x6e8a38, 0x415a22] }, m.level); if (gardens.sylina) plant(m.mesh, m.level > 1 ? gardens.sylina : gardens.sylina.filter(([kind, , , , size]) => size > 0.8 && kind !== 'tuft'), m.level); }) };
