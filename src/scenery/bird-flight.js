// How a bird flies: numbers only, no drawing. A bird b has x, y, z (m), h its heading (forward is sin h, cos h), v its speed through the air (m/s), up its climb (m/s), bank (radians, left wing down), phase of its wingbeat,
// flap (0 gliding to 1 beating hard) and, for the picture, wing, body and tail as bird-look.js takes them.
// Where the numbers come from: docs/birds.md. Speeds are measured ones from papers; beats a second are worked out, not measured.
const G = 9.81, { sin, cos, atan2, hypot, min, max, abs, PI, exp } = Math;
export const clamp = (v, a, b) => min(b, max(a, v)), lerp = (a, b, k) => a + (b - a) * k, ease = (a, b, v) => { const k = clamp((v - a) / (b - a), 0, 1); return k * k * (3 - 2 * k); }, turn = (a) => atan2(sin(a), cos(a));

// cruise: going somewhere. wheel: going round. beat: wingbeats a second. glides: how much of its time it glides with no wind. arm, hand: how far the wing swings either way, radians. set: the arm and the hand while gliding.
export const AIR = {
  herring: { cruise: 13.4, wheel: 9.5, beat: 3.0, glides: 0.55, arm: 0.52, hand: 0.42, set: [0.14, -0.2], lift: 0.06 }, blackback: { cruise: 13.7, wheel: 10, beat: 2.7, glides: 0.55, arm: 0.5, hand: 0.4, set: [0.13, -0.19], lift: 0.06 },
  lesser: { cruise: 14.4, wheel: 9.5, beat: 3.1, glides: 0.55, arm: 0.52, hand: 0.44, set: [0.14, -0.22], lift: 0.06 }, oystercatcher: { cruise: 15.9, wheel: 13, beat: 6, glides: 0, arm: 0.48, hand: 0.38, set: [0.02, -0.3], lift: -0.02 },
  shag: { cruise: 15.4, wheel: 13, beat: 5.4, glides: 0.04, arm: 0.5, hand: 0.34, set: [0.05, -0.1], lift: 0.0 }, turnstone: { cruise: 14, wheel: 12, beat: 8.5, glides: 0.08, arm: 0.55, hand: 0.4, set: [0.02, -0.25], lift: 0 },
};

// One step of flying: the bird turns by banking until its way through the air is a (ax, az, in m/s), and climbs at `up`. air: { x, z }, the wind, m/s.
export function steer(b, dt, ax, az, up, air, most = 0.75) {
  const want = hypot(ax, az), e = turn(atan2(ax, az) - b.h), target = Math.atan(clamp(e * 1.5, -2.2, 2.2) * b.v / G);
  b.bank += (clamp(target, -most, most) - b.bank) * (1 - exp(-dt * 4)); b.h = turn(b.h + (G * Math.tan(b.bank) / max(4, b.v)) * dt); b.v += (want - b.v) * (1 - exp(-dt * 0.9)); b.up += (up - b.up) * (1 - exp(-dt * 1.8));
  const c = Math.sqrt(max(0.2, 1 - (b.up / max(4, b.v)) ** 2)); b.x += (sin(b.h) * b.v * c + air.x) * dt; b.y += b.up * dt; b.z += (cos(b.h) * b.v * c + air.z) * dt;
}
// The way through the air, at v m/s, that takes a bird over the ground in the direction dx, dz (a unit vector), in this wind. Against more wind than it can hold, it flies faster.
export function through(dx, dz, v, air, out) {
  const along = air.x * dx + air.z * dz, ox = air.x - along * dx, oz = air.z - along * dz, off = hypot(ox, oz), s = max(v, off * 1.15, 3 - along), on = Math.sqrt(s * s - off * off); out.x = dx * on - ox; out.z = dz * on - oz; return out;
}
// A curve from a to b that leaves at velocity u and arrives at velocity w, in T seconds; at k of the way, 0 to 1.
export const arc = (a, u, b, w, T, k) => { const k2 = k * k, k3 = k2 * k; return (2 * k3 - 3 * k2 + 1) * a + (k3 - 2 * k2 + k) * T * u + (3 * k2 - 2 * k3) * b + (k3 - k2) * T * w; };

// The wings at this moment: b.phase goes on, and b.wing, b.tail and b.body are set. hard: 0 to 1, how much beating is wanted. fast: times the usual beat.
export function beat(b, dt, hard, fast = 1) {
  const a = AIR[b.kind]; b.flap += (hard - b.flap) * (1 - exp(-dt * (hard > b.flap ? 7 : 4))); b.phase = (b.phase + dt * a.beat * fast * b.rate * 2 * PI) % (2 * PI);
  const f = b.flap, s = sin(b.phase), c = cos(b.phase), w = b.wing; // c > 0: the wing goes up
  w[0] = lerp(a.set[0], a.lift, f) + f * a.arm * s; w[1] = lerp(a.set[1], -0.06, f) - f * a.hand * c; w[2] = lerp(0.03, 0.06, f) + f * 0.2 * max(0, c); w[3] = -f * 0.22 * c; b.bob = -f * 0.018 * s;
}
// Whether to beat or to glide, in spells. climb: m/s wanted. wind: m/s; a gull glides more the more it blows.
export function spells(b, t, climb, wind, rand) {
  const a = AIR[b.kind]; if (climb > 0.9) return 1; if (climb < -1 && a.glides > 0.2) return 0; if (t > b.spell) { const g = clamp(a.glides + (a.glides > 0.2 ? wind * 0.03 : 0), 0, 0.9); b.beating = rand() > g; b.spell = t + (b.beating ? 1.5 + rand() * 3 : 1.5 + rand() * 4 * (a.glides > 0.2 ? 1 : 0.15)); } return b.beating ? 0.8 : 0;
}
