// Spray from a boat at speed, for the lifeboats and the boat ambulance.
// fling(r, { long, beam }, q, dt, sea, eye): r is { hull, owed }, q how hard she is going, 0 to 1, eye where it is seen from.
// Water thrown off her: sheets from under her shoulders, falling away on each side, and what her propellers throw up astern. Rates, speeds and sizes are by eye.
export const fling = (r, { long, beam }, q, dt, sea, eye) => {
  const { spray } = sea, { position: p, heading: h, velocity: w } = r.hull, R = Math.random, far = Math.hypot(p.x - eye.x, p.z - eye.z); if (!spray || q < 0.05 || far > 900) return;
  const fx = Math.sin(h), fz = Math.cos(h), y = p.y, throw_ = (a, o, out, up, on, size, life, kind) => spray.emit(p.x + fx * a - fz * o, y + 0.15, p.z + fz * a + fx * o, w.x * on - fz * out, up, w.z * on + fx * out, size, life, kind, R() * dt);
  r.owed += dt * 620 * q * (0.35 + 0.65 * spray.rich) * (far > 350 ? 0.5 : 1);
  for (; r.owed >= 1; r.owed--) {
    const side = R() < 0.5 ? -1 : 1, k = R(), a = long * (0.27 - 0.5 * k), o = side * beam * (0.3 + 0.16 * Math.min(1, k * 2)), hard = (1 - 0.55 * k) * (0.6 + 0.4 * q), kind = R();
    if (R() < 0.24) throw_(-long * 0.5 - 1 - R() * 3, (R() - 0.5) * beam * 0.75, (R() - 0.5) * 1.5, (1.2 + 2.6 * R()) * q, 0.25, 0.35 + 0.5 * R(), 0.8 + 0.6 * R(), kind < 0.6 ? 2 : 1);
    else if (kind < 0.5) throw_(a, o, side * (2.6 + 4 * R()) * hard, (2 + 4 * R()) * hard, 0.42, 0.35 + 0.55 * R(), 0.9 + 0.7 * R(), 2);
    else if (kind < 0.72) throw_(a, o, side * (2.5 + 3 * R()) * hard, (2.2 + 4 * R()) * hard, 0.35, 0.4 + 0.6 * R(), 1 + 1 * R(), 1);
    else throw_(a, o, side * (2.5 + 5 * R()) * hard, (2 + 4.5 * R()) * hard, 0.45, 0.015 + 0.025 * R(), 1.4, 0);
  }
};
