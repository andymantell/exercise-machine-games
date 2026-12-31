// A whole house from a short list of sizes and choices, for made/: `112233: cottage({ ... })`. Start from one of TYPES, change what a photograph shows to be
// different, and say nothing of the rest. It is drawn at every level, from the flat windows seen from afar to the joints of kit.js. docs/building-kit.md has the list.
import { COVERS, WALLS, lin } from './looks.js';
import { Frame, LOOK } from './parts.js';

// at: the middle of the house, [x, z]; along: the way its length runs, as [dx, dz], so that the front looks to its right hand (as Frame's n). Heights are above the floor, `base`; foot: the ground's lowest.
// Openings by side: front, back, left, right (the ends, seen from outside), each { u: its middle from the left end of that wall, y: its foot, w, h, style | door, lintel, sill, bars, make, paint }.
const RIDGE = { layer: LOOK.coping.layer, color: lin(0x8c7f6e) };
const PLAIN = { l: 9, w: 5.6, eave: 3.9, ridge: 5.9, wall: 'granite', cover: 'slate', front: [], back: [], left: [], right: [], chimneys: [], dormers: [], eaves: 0.16, verge: 'white', gutter: true, deep: 0.16, trim: 'white' };

const win = (u, y, w = 0.9, h = 1.15, more) => ({ u, y, w, h, style: 'tall', ...more }), door = (u, more) => ({ u, y: 0, w: 0.92, h: 2.05, style: 'door', sill: false, ...more });
// What houses out here commonly are. Each is only a beginning.
export const TYPES = {
  // two up, two down, its door in the middle, a chimney on each end
  double: { l: 9.2, front: [win(1.9, 0.75, 0.95, 1.25), door(4.6), win(7.3, 0.75, 0.95, 1.25), win(1.9, 2.55, 0.9, 1.05), win(4.6, 2.55, 0.8, 1.05), win(7.3, 2.55, 0.9, 1.05)], back: [win(2.2, 0.9), win(6.8, 0.9)], chimneys: [{ u: 0.45 }, { u: 8.75 }] },
  // one room wide, for a terrace: its door to one side
  single: { l: 5.2, front: [door(1.1), win(3.5, 0.75, 1.0, 1.25), win(1.2, 2.55, 0.85, 1.05), win(3.7, 2.55, 0.85, 1.05)], back: [win(2.6, 0.9)], chimneys: [{ u: 4.8 }] },
  // low, its upper windows in the roof
  low: { l: 9, eave: 2.5, ridge: 4.7, front: [win(1.7, 0.7, 1.0, 1.1), door(4.5), win(7.3, 0.7, 1.0, 1.1)], dormers: [{ u: 1.9, w: 0.9 }, { u: 7.1, w: 0.9 }], back: [win(3, 0.9)], chimneys: [{ u: 0.45 }, { u: 8.55 }] },
  // of the last seventy years: rendered, wide windows, a shallow roof
  bungalow: { l: 11.5, w: 7.4, eave: 2.45, ridge: 4.5, wall: 'white', cover: 'asbestos', eaves: 0.35, front: [win(2.1, 0.85, 2.1, 1.2, { style: { split: [0.3, 0.7], vent: [0.7, 0, 0.7] } }), door(5.2, { door: 'glazed' }), win(8.6, 0.85, 2.3, 1.2, { style: { split: [0.3, 0.7], vent: [0.7, 0, 0.7] } })], back: [win(3, 1, 1.2, 1.0, { style: 'cross' }), win(8, 1, 1.2, 1.0, { style: 'cross' })], chimneys: [{ u: 6.6, w: 0.6, l: 0.6, pots: 1 }] },
};

const finish = (k, all) => (typeof k === 'string' ? all[k] : k);

export function house(m, given) {
  const s = { ...PLAIN, ...TYPES[given.type], ...given }, wall = finish(s.wall, WALLS), ends = finish(s.ends ?? s.wall, WALLS), cover = finish(s.cover, COVERS), [dx, dz] = s.along ?? [1, 0], len = Math.hypot(dx, dz), half = s.w / 2, rear = s.behind ?? half, y = (h) => s.base + h, foot = s.foot ?? s.base - 0.4;
  const f = new Frame(s.at[0] - (dx / len) * s.l / 2, s.at[1] - (dz / len) * s.l / 2, dx, dz), board = s.verge && (s.verge.color ? s.verge : WALLS[s.verge] ? LOOK.white : LOOK[s.verge] ?? LOOK.white), fall = (s.ridge - s.eave) / half;
  const holes = (list, L, flip) => list.map(({ u, y: v, w, h, door: leaf, style = 'tall', ...o }) => { const c = flip ? L - u : u; return { deep: s.deep, surround: s.surround, ...o, ...((o.surround ?? s.surround) && { surround: { ...(o.surround ?? s.surround), look: finish((o.surround ?? s.surround).look, WALLS) } }), lintel: o.lintel ?? s.lintel ? finish(o.lintel ?? s.lintel, WALLS) : null, leaf, style: leaf ? 'door' : style, u0: c - w / 2, u1: c + w / 2, y0: y(v), y1: y(v + h) }; });
  const eaveB = s.ridge - (rear === half ? s.ridge - s.eave : fall * rear), hip = s.hip ?? {}, hipped = (way) => (way > 0 ? hip.right : hip.left); // behind: how far back the rear wall stands from under the ridge, when the roof runs lower there
  const back = f.back(s.l, 0), side = (way) => f.across(way > 0 ? s.l : 0, 0, way), runs = (g) => Math.sign((g.at(1, 0, 0)[0] - g.at(0, 0, 0)[0]) * f.n[0] + (g.at(1, 0, 0)[2] - g.at(0, 0, 0)[2]) * f.n[1]);
  m.wall(f, { u0: 0, u1: s.l, o: half, y0: foot, top: [[0, y(s.eave)], [s.l, y(s.eave)]], look: wall, holes: holes(s.front, s.l) });
  m.wall(back, { u0: 0, u1: s.l, o: rear, y0: foot, top: [[0, y(eaveB)], [s.l, y(eaveB)]], look: finish(s.rear ?? s.wall, WALLS), holes: holes(s.back, s.l) });
  for (const [way, list] of [[1, s.right], [-1, s.left]]) {
    if (s.joined?.includes(way > 0 ? 'right' : 'left')) continue; // the next house stands there
    const g = side(way), S = runs(g), [L, R] = S > 0 ? [rear, half] : [half, rear], [yl, yr] = S > 0 ? [eaveB, s.eave] : [s.eave, eaveB], list2 = holes(list, half + rear).map((h) => ({ ...h, u0: h.u0 - L, u1: h.u1 - L }));
    m.wall(g, { u0: -L, u1: R, o: 0, y0: foot, top: hipped(way) ? [[-L, y(yl)], [R, y(yr)]] : [[-L, y(yl)], [0, y(s.ridge)], [R, y(yr)]], look: ends, holes: list2 });
    if (s.coped && s.coped[way > 0 ? 'right' : 'left'] !== false) m.coping(g, 0, { ...s.coped, ...(s.coped.look && { look: finish(s.coped.look, WALLS) }), mid: 0, top: y(s.ridge), ends: [[-L, y(yl)], [R, y(yr)]] }); // a gable standing up through the roof under coping stones
    else if (board && !hipped(way)) for (const q of [1, -1]) { const e = (q > 0 ? R : L) + s.eaves; m.flat(g, [[0, 0.06, y(s.ridge) + 0.07], [q * e, 0.06, y(s.ridge - fall * e) + 0.07], [q * e, 0.06, y(s.ridge - fall * e) - 0.11], [0, 0.06, y(s.ridge) - 0.11]], [0, 1, 0], board); m.flat(g, [[0, 0, y(s.ridge) - 0.11], [q * e, 0, y(s.ridge - fall * e) - 0.11], [q * e, 0.06, y(s.ridge - fall * e) - 0.11], [0, 0.06, y(s.ridge) - 0.11]], [0, 0, -1], board); }
  }
  const lap = 0.07, cut = (k) => (s.joined?.includes(k) ? 0 : s.coped && s.coped[k] !== false ? -0.2 : lap), a = hip.left ? -s.eaves : -cut('left'), b = s.l + (hip.right ? s.eaves : cut('right')), tiles = s.tiles ? finish(s.tiles, LOOK) : RIDGE;
  m.roof(f, { u0: a, u1: b, ridge: y(s.ridge), front: [half, y(s.eave)], back: [-rear, y(eaveB)], cover, eaves: s.eaves, gutter: s.gutter, tiles, hip, ...(s.spout && { spout: finish(s.spout, LOOK) }) });
  const spout = s.spout && finish(s.spout, LOOK); for (const u of s.pipes ?? (s.joined?.length ? [] : [0.18])) if (s.gutter && m.level > 1) m.pipe(f, u, half, foot + 0.1, y(s.eave - fall * s.eaves), spout || undefined); // pipes: where the downpipes stand along the front
  for (const p of s.panels ?? []) { const g = p.back ? back : f, look = finish(p.look, WALLS), o = p.back ? rear : half; m.box(g, p.u - p.w / 2, p.u + p.w / 2, o - 0.01, o + (p.out ?? 0.03), y(p.y), y(p.y + p.h), look, { under: true }); } // bands of another finish on a wall: slates hung between windows, a strip of render
  for (const c of s.chimneys) { const w = c.w ?? 0.62, u = Math.min(s.l - w / 2, Math.max(w / 2, c.u)), o = c.o ?? 0, look = finish(c.look ?? (wall.layer === LOOK.white.layer ? wall : 'granite'), WALLS); m.chimney(f, { l: 0.95, pots: 2, ...c, u, o, w, y0: y(s.ridge - fall * (Math.abs(o) + (c.l ?? 0.95) / 2) - 0.1), y1: y(s.ridge) + (c.up ?? 0.95), look }); }
  for (const d of s.dormers) { const g = d.back ? back : f, h = d.h ?? 0.95, v = d.y ?? s.eave + 0.28, o = half - (d.in ?? 0.45), into = Math.min(o + half * 0.1, Math.max(0.6, (v + h + 0.16 - (s.ridge - fall * o)) / fall + 0.25)); m.dormer(g, o, { u0: d.u - d.w / 2, u1: d.u + d.w / 2, y0: y(v), y1: y(v + h), peak: d.peak ?? 0.42, into: d.into ?? into, wide: 0.12, style: d.style ?? 'tall', cover, foot: Math.max(0.15, v - (s.ridge - fall * o) + 0.15), ...d.more, ...(d.cheeks && { cheeks: finish(d.cheeks, WALLS) }) }); }
  for (const r of s.rooflights ?? []) { const g = r.back ? back : f; m.skylight(g, { u0: r.u - (r.w ?? 0.6) / 2, u1: r.u + (r.w ?? 0.6) / 2, mid: 0, ridge: y(s.ridge) + 0.02, o: half, y: y(s.eave) + 0.02, bar: r.bar, from: r.from ?? 0.35, to: r.to ?? 0.62 }); }
  if (s.porch) { const p = s.porch, w = p.w ?? 1.9; if (m.level > 0) m.porch(f, half, { y0: s.base, high: 2.15, wall, cover, ...p, ...(p.wall && { wall: finish(p.wall, WALLS) }), ...(p.cover && { cover: finish(p.cover, COVERS) }), u0: p.u - w / 2, u1: p.u + w / 2 }); }
  for (const w of s.wings ?? []) { // a lower part built on: { side: 'left' | 'right' | 'back', l, w, eave, ridge, ... } with openings of its own; at the back it stands across, at u
    const bk = w.side === 'back', way = w.side === 'left' ? -1 : 1, o = w.o ?? 0, p = bk ? f.at(w.u, -half - w.l / 2 + 0.05, 0) : f.at(way > 0 ? s.l + w.l / 2 : -w.l / 2, o, 0);
    house(m, { wall: s.wall, cover: s.cover, verge: s.verge, eaves: s.eaves, deep: s.deep, foot, base: s.base + (w.step ?? 0), chimneys: [], front: [], back: [], ...w, wings: null, at: [p[0], p[2]], along: bk ? [-f.n[0], -f.n[1]] : [dx, dz], joined: bk ? ['left'] : [way > 0 ? 'left' : 'right'], ...(w.joined && { joined: w.joined }) });
  }
  if (s.quoins && m.level > 1) for (const [u, way] of [[0, 1], [s.l, -1]]) m.quoins(f, { u, o: half, y0: foot, y1: y(s.eave) - 0.1, way, look: finish(s.quoins, WALLS) });
  s.more?.(m, f, s); // whatever is this house's alone
}

export const cottage = (spec) => (mesh, level, b, Maker) => house(new Maker(mesh, level), { ...(b && { base: b.base, foot: b.foot }), ...spec });
