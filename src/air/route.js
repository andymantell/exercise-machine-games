// A way for an aircraft to go, as a list of pieces one after another, each lasting so many seconds: along a line, turning on the spot, rising or sinking where it is, or standing.
// pose(t) says where it is and how it lies. Headings are in radians about +Y, 0 towards +Z (docs/conventions.md); pitch is nose up, bank is the port wing down. No drawing here.
export const G = 9.81, KNOT = 0.514444, FOOT = 0.3048, DEG = Math.PI / 180;
export const headingOf = (dx, dz) => Math.atan2(dx, dz);
export const turnBetween = (a, b) => Math.atan2(Math.sin(b - a), Math.cos(b - a));
// a, but no more than b, bending from the one to the other over about k; 0 stays 0.
export const levelled = (a, b, k) => { const j = k * (1 - Math.exp(-Math.abs(a) / k)); return (a + b - Math.sqrt((a - b) ** 2 + j * j)) / 2; };
// A slope that starts flat: 0 at d = 0, then as steep as `slope`. round: metres over which it bends.
export const easedSlope = (d, slope, round) => slope * (Math.sqrt(d * d + round * round) - round);
const ease = (t) => t * t * (3 - 2 * t), clamp = (v, a, b) => Math.min(b, Math.max(a, v));

// The corners of a line of [x, z, radius?] rounded to arcs; a corner takes at most half of the shorter side next to it.
export function rounded(line, radius) {
  const out = [line[0].slice(0, 2)];
  for (let i = 1; i < line.length - 1; i++) {
    const [p, q, r] = [line[i - 1], line[i], line[i + 1]], a = Math.hypot(q[0] - p[0], q[1] - p[1]), b = Math.hypot(r[0] - q[0], r[1] - q[1]); if (a < 1e-6 || b < 1e-6) continue;
    const u = [(q[0] - p[0]) / a, (q[1] - p[1]) / a], v = [(r[0] - q[0]) / b, (r[1] - q[1]) / b], turn = Math.atan2(u[0] * v[1] - u[1] * v[0], u[0] * v[0] + u[1] * v[1]);
    if (Math.abs(turn) < 0.01) { out.push(q.slice(0, 2)); continue; }
    const half = Math.tan(Math.abs(turn) / 2), cut = Math.min((q[2] ?? radius) * half, a * 0.49, b * 0.49), R = cut / half, s = Math.sign(turn), c = [q[0] - u[0] * cut - u[1] * R * s, q[1] - u[1] * cut + u[0] * R * s], from = [q[0] - u[0] * cut - c[0], q[1] - u[1] * cut - c[1]], n = Math.max(2, Math.ceil(Math.abs(turn) / 0.08));
    for (let k = 0; k <= n; k++) { const t = (turn * k) / n, C = Math.cos(t), S = Math.sin(t); out.push([c[0] + from[0] * C - from[1] * S, c[1] + from[0] * S + from[1] * C]); }
  }
  out.push(line.at(-1).slice(0, 2)); return out;
}

// A piece along a line. line: [x, z] places; step(s): metres between its samples at s along it. cap(s): the greatest speed there, up(s), down(s): how hard it may gain and lose speed.
// from, to: the speeds at its ends. height(s, x, z): where its wheels are. air(s): 0 on the ground to 1 flying, for bank and crab. pitch(s, slope, gain): nose up, from the slope of the way and how fast speed is gained. wind: [x, z] m/s, the way the air goes.
export function along(line, { step, cap, up, down, from = 0, to = 0, height, air, pitch, wind = [0, 0], effort }) {
  const S = [0]; for (let i = 1; i < line.length; i++) S.push(S[i - 1] + Math.hypot(line[i][0] - line[i - 1][0], line[i][1] - line[i - 1][1]));
  const total = S.at(-1), at = []; let k = 1;
  for (let s = 0; ; s = Math.min(total, s + step(s))) { while (k < S.length - 1 && S[k] < s) k++; const t = (s - S[k - 1]) / (S[k] - S[k - 1] || 1); at.push({ s, x: line[k - 1][0] + (line[k][0] - line[k - 1][0]) * t, z: line[k - 1][1] + (line[k][1] - line[k - 1][1]) * t }); if (s >= total) break; }
  const n = at.length, LOW = 0.25, v = at.map((p) => Math.max(LOW, cap(p.s))); v[0] = Math.max(LOW, Math.min(v[0], from)); v[n - 1] = Math.max(LOW, Math.min(v[n - 1], to));
  for (let i = 1; i < n; i++) v[i] = Math.min(v[i], Math.sqrt(v[i - 1] ** 2 + 2 * up(at[i].s) * (at[i].s - at[i - 1].s)));
  for (let i = n - 2; i >= 0; i--) v[i] = Math.min(v[i], Math.sqrt(v[i + 1] ** 2 + 2 * down(at[i].s) * (at[i + 1].s - at[i].s)));
  let t = 0; at.forEach((p, i) => { if (i) t += (2 * (p.s - at[i - 1].s)) / (v[i] + v[i - 1]); p.t = t; p.v = v[i]; p.y = height(p.s, p.x, p.z); p.air = air(p.s); });
  const ways = at.map((_, i) => { const a = at[Math.max(0, i - 1)], b = at[Math.min(n - 1, i + 1)]; return headingOf(b.x - a.x, b.z - a.z); });
  at.forEach((p, i) => { // turned into the wind as far as keeps it on its line
    let h = ways[i]; if (p.air > 0 && p.v > 8) { const across = wind[0] * Math.cos(h) - wind[1] * Math.sin(h); h -= Math.asin(clamp(across / Math.max(25, p.v), -0.5, 0.5)) * p.air * ease(clamp((p.v - 8) / 20, 0, 1)); } p.h = i ? at[i - 1].h + turnBetween(at[i - 1].h, h) : h; });
  let turned = ways[0]; const bend = ways.map((h, i) => (i ? (turned += turnBetween(turned, h)) : h));
  const raw = at.map((p, i) => { const a = Math.max(0, i - 1), b = Math.min(n - 1, i + 1), dt = at[b].t - at[a].t || 1, ds = at[b].s - at[a].s || 1, slope = Math.atan((at[b].y - at[a].y) / ds), gain = (at[b].v - at[a].v) / dt;
    return [Math.atan((p.v * (bend[b] - bend[a])) / dt / G) * p.air, pitch(p.s, slope, gain)]; });
  // no aircraft rolls or pitches at once: each is the mean over about a second and a half either side
  let lo = 0, hi = 0, B = 0, P = 0; const sums = [[0, 0]]; for (const [b, p] of raw) sums.push([(B += b), (P += p)]);
  at.forEach((p, i) => { const reach = 0.25 + 1.5 * p.air; while (at[lo].t < p.t - reach) lo++; while (lo > 0 && at[lo - 1].t >= p.t - reach) lo--; while (hi < n - 1 && at[hi + 1].t <= p.t + reach) hi++; while (hi > i && at[hi].t > p.t + reach) hi--; const w = Math.min(i - lo, hi - i), m = 2 * w + 1; p.bank = (sums[i + w + 1][0] - sums[i - w][0]) / m; p.pitch = (sums[i + w + 1][1] - sums[i - w][1]) / m; p.effort = effort(p.s, p); });
  return { seconds: at.at(-1).t, at, pose(time) { let a = 0, b = n - 1; while (b - a > 1) { const m = (a + b) >> 1; if (at[m].t <= time) a = m; else b = m; } const p = at[a], q = at[b], k = clamp((time - p.t) / (q.t - p.t || 1), 0, 1), o = {}; for (const key of ['x', 'y', 'z', 'h', 'v', 'pitch', 'bank', 'air', 'effort']) o[key] = p[key] + (q[key] - p[key]) * k; return o; } };
}

// Turning on the spot from one pose to face another way, and level by the end if it hovers; about: how far to the side of it the still wheel is (an aeroplane turns about one wheel, a helicopter about itself).
export function turning(p, to, { rate = 20 * DEG, about = 0, effort = 0.2 } = {}) {
  const by = turnBetween(p.h, to), side = Math.sign(by), seconds = Math.max(0.01, (Math.abs(by) / rate) * 1.5), c = [p.x + Math.cos(p.h) * about * side, p.z - Math.sin(p.h) * about * side];
  return { seconds, pose(t) { const h = p.h + by * ease(clamp(t / seconds, 0, 1)); return { ...p, h, ...(p.air > 0.5 && { pitch: p.pitch * (1 - clamp(t / seconds, 0, 1)), bank: 0 }), x: c[0] - Math.cos(h) * about * side, z: c[1] + Math.sin(h) * about * side, v: 0, effort }; } };
}
// Straight up or down.
export const rising = (p, y, seconds, effort) => ({ seconds, pose(t) { const k = ease(clamp(t / seconds, 0, 1)); return { ...p, y: p.y + (y - p.y) * k, v: 0, air: y > p.y ? Math.min(1, k * 4) : Math.min(1, (1 - k) * 4), effort }; } });
// Standing. effort: a number, or a sum of the seconds gone.
export const standing = (p, seconds, effort) => ({ seconds, pose: (t) => ({ ...p, v: 0, effort: typeof effort === 'function' ? effort(t, seconds) : effort }) });

// Pieces one after another. Every piece after the first is made by a sum of the pose where the one before it ends.
export function route(first, ...rest) {
  const list = [first]; for (const r of rest) { const last = list.at(-1); list.push(r(last.pose(last.seconds))); }
  const starts = []; let seconds = 0; for (const p of list) { starts.push(seconds); seconds += p.seconds; }
  return { seconds, list, pose(t) { let i = list.length - 1; while (i > 0 && starts[i] > t) i--; return list[i].pose(t - starts[i]); } };
}
