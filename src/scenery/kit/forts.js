// Old forts and gun batteries: thick parapets with openings for the guns, gateways of great stones, barred doors. Made first for Woolpack Battery on the Garrison, St Mary's (P689, P690).
import { block, chance } from '../kit.js';
import { hewn, blunt, laid } from '../hewn.js';
import { lin } from '../parts.js';
import { granite } from '../recipes.js';
import { between, gloss, of } from './basics.js';

const EARTHY = of('concrete', 0x5d5446), HEAD_STONE = of('coursed', 0x8d8472), SILL_STONE = [0x9c8a70, 0x8f8069, 0xa59478], IRON = gloss(0x17181a, 'black', 150);

// A thick parapet of squared stone with an opening for each gun, narrow inside and splayed wide outside (Woolpack Battery, P690, P689). f looks out of its INNER face, to the men behind it; the wall runs back from there to o = -thick.
// foot: the ground inside; top: its head; low: where the top has fallen to at the outer corners of each opening; sill: [inside, outside] heights of the openings' floors; cuts: [{ u, half, out }], the middle of each, half its width inside and half its width outside;
// outer: null where something else draws the outer face, or { u0, u1, foot, lean }, how far that leans out at its foot; stone, outside: settings of `granite`; head: what its top looks like; kind: the kind of granite.
export function embrasuredWall(m, f, { u0, u1, foot, top, low = top - 0.3, sill, thick, cuts, outer = null, kind = 'squared', stone = {}, outside = stone, head = HEAD_STONE, seed = 1 }) {
  const some = m.level > 0.5, near = m.level > 2, C = [...cuts].sort((a, b) => a.u - b.u), lay = (g, w, how, n) => (some ? granite(m, g, w, kind, { ...how, seed: n }) : m.wall(g, { ...w, look: how.look ?? HEAD_STONE }));
  // inside: one wall under the sills, and one between every two openings
  lay(f, { u0, u1, y0: foot, top: [[u0, sill[0]], [u1, sill[0]]] }, stone, seed);
  const solid = [u0, ...C.flatMap((c) => [c.u - c.half, c.u + c.half]), u1], wide = [u0, ...C.flatMap((c) => [c.u - c.out, c.u + c.out]), u1];
  for (let i = 0; i < solid.length; i += 2) {
    const [a, b, p, q] = [solid[i], solid[i + 1], wide[i], wide[i + 1]], n = near ? Math.max(1, Math.round((b - a) / 0.8)) : 1, lip = (k) => top + (near ? 0.03 * (chance(seed + i * 3.1 + k * 1.7) - 0.5) : 0);
    lay(f, { u0: a, u1: b, y0: sill[0], top: [[a, top], [b, top]] }, stone, seed + 11 + i);
    // its head, stone by stone, level for the inner third and falling to the outer corners
    const edge = (t) => (t < 1e-6 && i > 0) || (t > 1 - 1e-6 && i < solid.length - 2) ? low : top - 0.06, rows = near ? [0, 0.34, 0.68, 1] : [0, 1], at = (t, r) => { const s = a + (b - a) * t, e = p + (q - p) * t; return [s + (e - s) * r, -thick * r + 0.01 * (1 - r), top - (top - edge(t)) * Math.max(0, (r - 0.3) / 0.7)]; };
    for (let k = 0; k < n; k++) for (let r = 1; r < rows.length; r++) { const P = [at(k / n, rows[r - 1]), at((k + 1) / n, rows[r - 1]), at((k + 1) / n, rows[r]), at(k / n, rows[r])], d = near ? lip(k + r * 5) - top : 0, c = 0.84 + 0.3 * chance(seed + k * 2.3 + r * 7.1 + i); m.flat(f, P.map(([u, o, y]) => [u, o, y + d]), [0, 0, 1], { ...head, whole: true, color: head.color.map((v) => v * c) }); }
  }
  // the cheeks and the floor of each opening, and the long stone at its inner edge
  C.forEach((c, i) => {
    for (const s of [-1, 1]) { const A = f.at(c.u + s * c.half, 0, 0), B = f.at(c.u + s * c.out, -thick, 0), [p, q] = s < 0 ? [A, B] : [B, A], g = between([p[0], p[2]], [q[0], q[2]]), e = [[0, top], [g.long * 0.3, top], [g.long, low]]; lay(g.f, { u0: 0, u1: g.long, y0: sill[1] - 0.05, top: s < 0 ? e : e.map(([u, y]) => [g.long - u, y]).reverse() }, stone, seed + 31 + i * 2 + s); }
    const n = near ? 3 : 1; for (let k = 0; k < n; k++) { const at = (t, s) => { const h = c.half + (c.out - c.half) * t; return [c.u + s * h, -thick * t, sill[0] + (sill[1] - sill[0]) * t]; }, a = k / n, b = (k + 1) / n; m.flat(f, [at(a, -1), at(a, 1), at(b, 1), at(b, -1)], [0, 0, 1], { ...head, whole: true, color: head.color.map((v) => v * (0.9 + 0.2 * chance(seed + i + k * 3.3))) }); }
    if (near) hewn(m, f, blunt(c.u - c.half - 0.22, c.u + c.half + 0.22, sill[0] - 0.19, sill[0] + 0.01, seed + i, 0.6), { color: lin(SILL_STONE[i % 3]) }, { seed: seed + i * 1.9, out: 0.02, cell: 0.06, pale: 0.06, pits: 0.6 });
  });
  if (!outer) return; const { u0: a = u0, u1: b = u1, foot: y0, lean = 0 } = outer, g = f.back(0, -thick), at = g.at.bind(g); g.at = (u, o, y) => at(u, o + lean * Math.max(0, Math.min(1, (top - y) / (top - y0))), y);
  lay(g, { u0: -b, u1: -a, y0, top: [[-b, sill[1]], [-a, sill[1]]] }, outside, seed + 51);
  for (let i = 0; i < wide.length; i += 2) { const p = Math.max(a, wide[i]), q = Math.min(b, wide[i + 1]); if (q - p < 0.05) continue; const d = Math.min(0.9, (q - p) / 3), L = [[-q, wide[i + 1] === u1 || q === b ? top - 0.06 : low], [-q + d, top - 0.06], [-p - d, top - 0.06], [-p, i === 0 || p === a ? top - 0.06 : low]]; lay(g, { u0: -q, u1: -p, y0: sill[1], top: L }, outside, seed + 61 + i); }
}

// A gateway of great rough stones with a low arch of cut ones, standing above the wall on either side (Woolpack Battery, P689). open: [u0, u1] between the piers; piers: how far out either ends, [u0, u1]; foot, spring, top: the ground, where the arch begins, and the head of its corners; rise, ring: how high the arch is and how deep its stones are; thick: from its face at o = 0 back;
// stones: every other stone in the face, { u0, u1, y0, y1, tone } or { line: [[u, y], ...], tone }, either pier's and those over the arch, which cuts them off; jambs: [[y0, y1, tone], ...] the stones up the sides of the opening; ends: the same up its outer ends; crown: how far the key stone stands over the rest; n: stones in the arch; tones: hex colours, which `tone` numbers.
export function stoneGateway(m, f, { open: [a, b], piers: [p, q], foot, spring, top, rise, ring, thick, stones, jambs, ends = jambs, crown = 0.1, n = 13, tones, pale = 0.08, seed = 1 }) {
  const near = m.level > 2, fine = m.level > 1, c = (a + b) / 2, h = (b - a) / 2, R = (h * h + rise * rise) / (2 * rise), cy = spring + rise - R, A = Math.asin(h / R), B = f.back(0, -thick), T = tones.map(lin), P = (t, r) => [c + Math.sin(t) * r, cy + Math.cos(t) * r], k = fine ? n : 4;
  const look = (i, s = 1) => ({ ...HEAD_STONE, color: T[i % T.length].map((v) => v * s) }), dress = { pale, rough: 1.6, cell: 0.05, pits: 1, moss: 0.04, orange: 0.03 }, d = near ? 0.03 : 0;
  // the mass behind the stones, its joints dark
  const face = (g, s) => { const put = (L) => m.flat(g, L.map(([u, y]) => [s * u, -d, y]), [0, 1, 0], { ...(near ? EARTHY : look(1)), whole: true }); put([[p, foot], [a, foot], [a, spring], [p, spring]]); put([[b, foot], [q, foot], [q, spring], [b, spring]]); const e = top - 0.005; for (let i = 0; i < k; i++) { const t = (v) => -A + (2 * A * v) / k, L = P(t(i), R), M = P(t(i + 1), R), lid = (x) => (x[0] < a + 0.3 || x[0] > b - 0.42 ? e : cy + Math.sqrt((R + ring) ** 2 - (x[0] - c) ** 2)); put([L, M, [M[0], lid(M)], [L[0], lid(L)]]); } put([[p, spring], [a, spring], [a, e], [p, e]]); put([[b, spring], [q, spring], [q, e], [b, e]]); };
  face(f, 1); face(B, -1);
  const sides = [[a, 1, jambs], [b, -1, jambs], [p, -1, ends], [q, 1, ends]];
  for (const [u, way, list] of sides) { const g = f.across(u, 0, way), s = way, lo = Math.min(0, s * thick), hi = Math.max(0, s * thick), t1 = list === jambs ? spring : top - 0.02; m.flat(g, [[lo, -d, foot], [hi, -d, foot], [hi, -d, t1], [lo, -d, t1]], [0, 1, 0], { ...(near ? EARTHY : look(0)), whole: true });
    if (near) list.forEach(([y0, y1, tone = 0, split = 0], i) => { const cuts = split ? [lo, lo + (hi - lo) * split, hi] : [lo, hi]; for (let j = 1; j < cuts.length; j++) hewn(m, g, blunt(cuts[j - 1] + 0.003, cuts[j] - 0.003, y0 + 0.003, y1 - 0.003, seed + i * 2.1 + u + j, 0.5), { color: T[(tone + j) % T.length] }, { seed: seed + i * 1.3 + u * 2 + j, out: 0.025, ...dress }); }); }
  for (const [u0, u1] of [[a - 0.08, a + 0.012], [b - 0.012, b + 0.08]]) m.box(f, u0, u1, -thick - d, d, spring - 0.02, spring + 0.03, EARTHY, { back: true, under: true }); // no light between pier and arch
  // the stones of both faces, those over the arch cut off along its back
  const over = ([u, y]) => { const r = R + ring, y1 = Math.abs(u - c) < r ? cy + Math.sqrt(r * r - (u - c) ** 2) + 0.012 : -1e9, on = Math.hypot(u - c, y - cy); return y > spring - 0.02 && on < r && y < y1 ? [u, y1] : [u, y]; };
  if (near) for (const [g, s, e] of [[f, 1, 0], [B, -1, 40]]) stones.forEach((w, i) => {
    let L = w.line ?? blunt(w.u0 + 0.003, w.u1 - 0.003, w.y0 + 0.003, w.y1 - 0.003, seed + i * 1.7, 0.5); if (!w.line && w.over) { const at = Array.from({ length: 7 }, (_, j) => [w.u0 + 0.003 + ((w.u1 - w.u0 - 0.012) * j) / 6, w.y0]).map(over).filter(([, y]) => y < w.y1 - 0.02); L = [...at, [w.u1 - 0.008, w.y1 - 0.003], [w.u0 + 0.008, w.y1 - 0.01]]; }
    hewn(m, g, s > 0 ? L : L.map(([u, y]) => [-u, y]).reverse(), { color: T[(w.tone ?? 0) % T.length] }, { seed: seed + i * 1.37 + e, out: 0.022 + 0.014 * chance(i * 3.3 + e), ...dress });
  });
  for (let i = 0; i < k; i++) { // the arch: its stones in both faces, and the underside
    const t0 = -A + (2 * A * i) / k, t1 = -A + (2 * A * (i + 1)) / k, j = near ? 0.0022 : 0, key = i === Math.floor(k / 2), up = R + ring + (key ? crown : 0), tone = T[(i * 5 + 2) % T.length], L = [P(t0 + j, R), P(t1 - j, R), P(t1 - j, up), P((t0 + t1) / 2, up + 0.005), P(t0 + j, up)];
    if (near) for (const [g, s] of [[f, 1], [B, -1]]) hewn(m, g, s > 0 ? L : L.map(([u, y]) => [-u, y]).reverse(), { color: tone }, { seed: seed + i * 2.9 + s, out: 0.026 + (key ? 0.01 : 0), ...dress });
    else for (const [g, s] of [[f, 1], [B, -1]]) m.flat(g, L.map(([u, y]) => [s * u, 0.004, y]), [0, 1, 0], { ...look(i), whole: true });
    const [u0, y0] = P(t0, R), [u1, y1] = P(t1, R), [u2, y2] = P(t1, up), [u3, y3] = P(t0, up), e = near ? 0.03 : 0; m.flat(f, [[u0, e, y0], [u1, e, y1], [u1, -thick - e, y1], [u0, -thick - e, y0]], [0, 0, -1], { ...look(i * 3, 0.85), whole: true }); m.flat(f, [[u3, e, y3], [u2, e, y2], [u2, -thick - e, y2], [u3, -thick - e, y3]], [0, 0, 1], { ...look(i), whole: true });
    if (key) for (const [u, s] of [[u3, -1], [u2, 1]]) m.flat(f, [[u, e, R + cy], [u, e, y2], [u, -thick - e, y2], [u, -thick - e, R + cy]], [s, 0, 0], look(i));
  }
  for (const [u0, u1, s] of [[p, a + 0.3, 1], [b - 0.42, q, -1]]) { const g = near ? 0.025 : 0; m.flat(f, [[u0 - g, g, top], [u1, g, top], [u1, -thick - g, top], [u0 - g, -thick - g, top]], [0, 0, 1], { ...look(3), whole: true }); const e = s > 0 ? u1 : u0, y = cy + Math.sqrt(Math.max(0, (R + ring) ** 2 - (e - c) ** 2)) - 0.03; m.flat(f, [[e, g, y], [e, g, top], [e, -thick - g, top], [e, -thick - g, y]], [s, 0, 0], { ...look(2), whole: true }); }
}

// An iron door of bars crossing one another in a flat frame, black with the dark room behind it (the pillbox at Woolpack Battery, P690): from u0 to u1 and y0 to y1 in a wall at o; across, up: how many bars stand and lie between the edges; notice: [u0, u1, y0, y1] of a white card wired to it, or null.
export function barredDoor(m, f, { u0, u1, y0, y1, o = 0, across = 4, up = 6, deep = 0.12, notice = null, look = IRON }) {
  const some = m.level > 0.5, near = m.level > 2; m.flat(f, [[u0, o + 0.012, y0], [u1, o + 0.012, y0], [u1, o + 0.012, y1], [u0, o + 0.012, y1]], [0, 1, 0], of('concrete', 0x0d0d0d)); if (!some) return;
  const e = 0.045, p = o + 0.012, q = o + 0.012 + deep * 0.4; for (const [a, b, c, d] of [[u0, u0 + e, y0, y1], [u1 - e, u1, y0, y1], [u0, u1, y0, y0 + e], [u0, u1, y1 - e, y1]]) m.box(f, a, b, p, q, c, d, look, { back: false, under: true });
  if (m.level > 1) { for (let i = 1; i <= across; i++) { const u = u0 + ((u1 - u0) * i) / (across + 1); m.mesh.bar(f.at(u, q - 0.01, y0), f.at(u, q - 0.01, y1), 0.011, look, near ? 6 : 3); } for (let i = 1; i <= up; i++) { const y = y0 + ((y1 - y0) * i) / (up + 1); m.box(f, u0, u1, q - 0.022, q - 0.012, y - 0.014, y + 0.014, look, { under: true }); } }
  if (near) for (const y of [y0 + 0.25, y1 - 0.25]) block(m, f, u1 - 0.02, u1 + 0.07, p, q + 0.02, y - 0.035, y + 0.035, look, { c: 0.003 });
  if (notice && m.level > 1) { const [a, b, c, d] = notice; m.flat(f, [[a, q + 0.012, c], [b, q + 0.012, c], [b, q + 0.012, d], [a, q + 0.012, d]], [0, 1, 0], of('render', 0xeeeeea)); if (near) for (let i = 0; i < 3; i++) { const y = d - 0.25 * (d - c) * (i + 1); m.flat(f, [[a + 0.03, q + 0.014, y - 0.003], [b - 0.03 - 0.04 * i, q + 0.014, y - 0.003], [b - 0.03 - 0.04 * i, q + 0.014, y + 0.003], [a + 0.03, q + 0.014, y + 0.003]], [0, 1, 0], of('render', 0x55585a)); } }
}

// A wall of rough squared stones laid in courses nearly without pointing, each cut and weathered by itself, for a place beside a camera; plain `granite` from further off (the wall at the gateway of Woolpack Battery, P689). w: { u0, u1, y0, top: [[u, y], ...] }; stones: how it is laid, as `laid` in hewn.js takes it; tones: hex colours; far: settings of `granite`.
export function roughCourses(m, f, w, { stones = {}, tones, far = {}, pale = 0.08, mortar = EARTHY, seed = 1 }) {
  if (m.level < 3) { granite(m, f, w, 'coursed', { ...far, seed }); return; }
  const T = tones.map(lin), head = (u) => { const [[a, p], [b, q]] = [w.top[0], w.top.at(-1)]; return p + ((q - p) * (u - a)) / (b - a); }; m.wall(f, { ...w, o: -0.03, look: mortar });
  laid({ ...w, top: head }, { seed, high: [0.2, 0.42], long: [0.35, 1.05], widest: 1, joint: 0.012, slips: 0.3, ...stones }).forEach((p, i) => hewn(m, f, p, { color: T[Math.floor(chance(seed + i * 3.7) * T.length)].map((v) => v * (0.88 + 0.24 * chance(i * 1.9 + seed))) }, { seed: seed + i * 1.3, out: 0.012 + 0.03 * chance(i * 2.9), pale, rough: 1.5, cell: 0.07, moss: 0.05, cap: head }));
}
