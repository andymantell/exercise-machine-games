// What the water does to a hull: any hull, from a gig to the Scillonian. Six degrees of freedom, worked out on strips
// across the boat (strip theory): each strip floats on the water at its own place, so waves lift, pitch, roll, push and
// turn her without any special cases, and a following sea will carry her along if she is fast enough to catch it.
//
//   buoyancy     each strip's immersed area, pushing square to the water's surface there (Froude and Krylov)
//   heave, pitch damping and added mass per strip; the water's own rise and fall is what they work against
//   roll         stiffness from the metacentric height; the waterplane follows the wave's slope, the weight does not
//   along        ITTC 1957 friction on the wetted area, and wave-making resistance by Froude number
//   across, yaw  slow-speed manoeuvring by Clarke, Gedling and Hine (1983), and cross-flow drag on each strip
//   aground      a keel that meets the seabed is held up and dragged
//
// Stated approximations: sections are a power curve scaled to the hull's length, beam, draught and weight, not her
// lines; metacentric height, damping (in a gig mostly the oars) and the drag of the planking are estimates unless given; the wave made by one
// boat does not lift another; she cannot be swamped or capsized. A gig's resistance is fitted to about 320 N at 7 knots.
import * as THREE from 'three';

const RHO = 1026, G = 9.81, NU = 1.19e-6; // sea water at about 13 C
const STILL = { level: 0, count: 0, ns: 0, streamAt: () => [0, 0], at: () => 20 }, DEEP = () => -20; // a sea without waves, for tests that pass none
const clamp = (x, a, b) => (x < a ? a : x > b ? b : x);

// The resistance that goes into a hull's waves, N, at a speed. A hull that gives no mass is taken to fill about half the
// box round her, as the ships do.
export function waveMaking({ length: L, beam = 0, draught = 0, mass = 0.55 * RHO * L * beam * draught }, u) {
  const cw = 0.028 * Math.pow((10 * Math.cbrt(mass / RHO)) / L, 1.5), r = 0.5 / Math.max(u / Math.sqrt(G * L), 0.05);
  return mass * G * cw * (r > 1 ? Math.exp(-(r * r - 1) * 1.35) : r * r); // past her hump speed a boat rides over her own wave and makes less of it: the fall is estimated
}

export function createHull({ length: L, beam: B, draught: T, freeboard = 0.5, mass, gm, clinker = B < 2.5, rollDamping, strips = 9 }) {
  const position = new THREE.Vector3(), velocity = new THREE.Vector3(), quaternion = new THREE.Quaternion();
  const F = new THREE.Vector3(), e = new THREE.Euler(0, 0, 0, 'YXZ');
  let heading = 0, yawRate = 0, pitch = 0, roll = 0, vp = 0, vr = 0, tx = 0, ty = 0, tz = 0;

  // Strips: place along the boat (+ to the bow), breadth, keel height. Fine at the ends, full amidships.
  const n = strips, ds = L / n, s = [], bs = [], ks = [];
  for (let i = 0; i < n; i++) {
    const q = ((i + 0.5) / n) * 2 - 1;
    s.push((q * L) / 2); bs.push(B * Math.pow(1 - Math.pow(Math.abs(q), 2.2), 0.75)); ks.push(-T * (1 - 0.35 * Math.pow(Math.abs(q), 4)));
  }
  // Section half-breadth grows as (height over keel)^m: find the m that floats her weight at her draught.
  const V = mass / RHO;
  let m = 0.6, lo = 0.03, hi = 3;
  for (let i = 0; i < 40; i++) { m = (lo + hi) / 2; let v = 0; for (let j = 0; j < n; j++) v += (bs[j] * -ks[j] * ds) / (1 + m); if (v > V) lo = m; else hi = m; }
  let trim = 0, wet = 0, I2 = 0; // I2: the waterplane's second moment about the centreline
  for (let j = 0; j < n; j++) { trim += (bs[j] * -ks[j] * ds) / (1 + m); I2 += (bs[j] ** 3 * ds) / 12; }
  const fit = V / trim; // not 1 only if no m would do
  const GM = gm ?? 0.36 * Math.sqrt(B), BM = I2 / V, BG = BM - GM; // weight above the centre of buoyancy
  const Ip = mass * (0.25 * L) ** 2, Ir = mass * (0.38 * B) ** 2 * 1.25, added = bs.map((b) => (RHO * Math.PI * b * b * ds) / 8);
  const aAll = added.reduce((a, b) => a + b, 0), aPitch = added.reduce((a, b, j) => a + b * s[j] * s[j], 0);
  const wr = Math.sqrt((mass * G * GM) / Ir), cr = 2 * (rollDamping ?? (B < 2.5 ? 0.45 : 0.1)) * Ir * wr;
  const heaveDamp = bs.map((b) => 0.42 * RHO * b * ds * Math.sqrt(G * b));
  // Wetted area by Denny and Mumford; a clinker gig's overlapping planks add drag (fitted, see above).
  wet = 1.7 * L * T + V / T;
  const rough = clinker ? 1.72 : 1.15;
  const Cb = clamp(V / (L * B * T), 0.2, 0.85), p0 = Math.PI * (T / L) ** 2;
  const Yv = p0 * (1 + (0.4 * Cb * B) / T) * 0.5 * RHO * L * L, Yr = p0 * (-0.5 + (2.2 * B) / L - (0.08 * B) / T) * 0.5 * RHO * L ** 3;
  const Nv = p0 * (0.5 + (2.4 * T) / L) * 0.5 * RHO * L ** 3, Nr = p0 * Math.max(0.12, 0.25 + (0.039 * B) / T - (0.56 * B) / L) * 0.5 * RHO * L ** 4;
  const mv = mass + p0 * Math.max(0.5, 1 + (0.16 * Cb * B) / T - 5.1 * (B / L) ** 2) * 0.5 * RHO * L ** 3;
  const Iz = Ip + p0 * Math.max(0.03, 1 / 12 + (0.017 * Cb * B) / T - (0.33 * B) / L) * 0.5 * RHO * L ** 5, mu = mass * 1.06;

  // The sea at each strip, from the sea's own waves (see ride below).
  const h = new Float64Array(n), sa = new Float64Array(n), sb = new Float64Array(n), w = new Float64Array(n), va = new Float64Array(n), vb = new Float64Array(n);
  let R = null, I = null, C, S, use, count = 0, waves = null, stream = [0, 0], since = 9, depth = 10, ox = 0, oz = 0;
  const keep = (sea) => {
    const now = sea.waves ?? STILL;
    if (waves !== now) { waves = now; R = new Float64Array(waves.count); I = new Float64Array(waves.count); C = new Float64Array(waves.count); S = new Float64Array(waves.count); use = new Int32Array(waves.count); }
    depth = waves.at(position.x, position.z, R, I); stream = waves.streamAt(position.x, position.z);
    const fx = Math.sin(heading), fz = Math.cos(heading);
    count = 0;
    for (let q = 0; q < waves.count; q++) {
      const k = waves.k[q], a = Math.hypot(R[q], I[q]);
      // A wave shorter than the hull is wide presses on her unevenly and cancels; so does one shallower than her keel.
      const c = Math.abs(waves.ux[q] * fz - waves.uz[q] * fx) * k * B * 0.4, f = (c > 0.05 ? Math.max(0, Math.sin(Math.min(c, Math.PI)) / c) : 1) * Math.exp(-k * T * 0.5);
      if (a * f < 0.0015) continue;
      R[q] *= f; I[q] *= f; use[count++] = q;
      const r = (waves.kx[q] * fx + waves.kz[q] * fz) * ds; C[q] = Math.cos(r); S[q] = Math.sin(r);
    }
  };
  function ride(t) {
    const fx = Math.sin(heading), fz = Math.cos(heading), x0 = position.x + fx * s[0] - ox, z0 = position.z + fz * s[0] - oz;
    h.fill(0); sa.fill(0); sb.fill(0); w.fill(0); va.fill(0); vb.fill(0);
    let dx = 0, dz = 0;
    const mid = n >> 1;
    for (let u = 0; u < count; u++) {
      const q = use[u], kx = waves.kx[q], kz = waves.kz[q], om = waves.w[q], a = kx * x0 + kz * z0 - om * t + waves.ph[q];
      const ca = Math.cos(a), si = Math.sin(a), cq = C[q], sq = S[q];
      let er = R[q] * ca - I[q] * si, ei = R[q] * si + I[q] * ca; // the wave at the sternmost strip, turned along the hull
      const ka = kx * fx + kz * fz, kb = kx * fz - kz * fx, f = q < waves.ns ? Math.min(2.5, 1 / Math.sqrt(Math.tanh(Math.max(waves.k[q] * depth, 0.02)))) : 1, ua = (waves.ux[q] * fx + waves.uz[q] * fz) * om * f, ub = (waves.ux[q] * fz - waves.uz[q] * fx) * om * f;
      for (let j = 0; j < n; j++) {
        h[j] += er; sa[j] -= ei * ka; sb[j] -= ei * kb; w[j] += ei * om; va[j] += er * ua; vb[j] += er * ub;
        if (j === mid) { dx -= ei * waves.ux[q] * f; dz -= ei * waves.uz[q] * f; }
        const x = er * cq - ei * sq; ei = er * sq + ei * cq; er = x;
      }
    }
    // And the solved water close to the eye (near.js), which stands in for the long waves where there is some.
    if (waves.near) for (let j = 0; j < n; j++) {
      const q = waves.near.at(position.x + fx * s[j], position.z + fz * s[j], t); if (!q) continue;
      h[j] += q.w * q.y; sa[j] += q.w * (q.sx * fx + q.sz * fz); sb[j] += q.w * (q.sx * fz - q.sz * fx); w[j] += q.w * q.rise;
      va[j] += q.w * (q.vx * fx + q.vz * fz); vb[j] += q.w * (q.vx * fz - q.vz * fx);
    }
    ox = dx; oz = dz; // the water here came from a little to one side: look there next time
  }

  const hull = {
    position, velocity, quaternion, mass, length: L, beam: B, draught: T, freeboard,
    wetted: wet, aground: false,
    steps: 0, plunge: 0, // plunge: how fast the bow is going into the water, m/s
    speed: 0, // m/s through the water, ahead
    get heading() { return heading; },
    get yawRate() { return yawRate; },
    get pitch() { return pitch; }, // + bow up
    get roll() { return roll; }, // + port side up
    place(x, z, a, speed = 0) {
      heading = a; yawRate = pitch = roll = vp = vr = ox = oz = 0; since = 9;
      position.set(x, hull.level ?? 0, z); velocity.set(Math.sin(a) * speed, 0, Math.cos(a) * speed);
      hull.fresh = true;
      quaternion.setFromEuler(e.set(0, a, 0));
    },
    addForce(f, p) {
      F.add(f);
      const x = p.x - position.x, y = p.y - position.y, z = p.z - position.z;
      tx += y * f.z - z * f.y; ty += z * f.x - x * f.z; tz += x * f.y - y * f.x;
    },
    // Calm-water resistance at a speed, N.
    resistance(u) {
      const a = Math.abs(u); if (a < 0.01) return 0;
      const Cf = 0.075 / (Math.log10(Math.max(1e5, (a * L) / NU)) - 2) ** 2;
      return Math.sign(u) * (0.5 * RHO * wet * Cf * rough * a * a + hull.waveMaking(a));
    },
    // The part of it that goes into her wake.
    waveMaking(u) {
      return waveMaking({ length: L, mass }, u);
    },
    step(dt, sea, t) {
      since += dt; hull.steps++;
      if (since > 0.15) { keep(sea); since = 0; }
      ride(t);
      const level = waves.level, fx = Math.sin(heading), fz = Math.cos(heading), [cx, cz] = stream;
      if (hull.fresh) { position.y = level + h[n >> 1]; hull.fresh = false; }
      let Y = -mass * G, P = 0, Q = 0, A = 0, X = 0, N = 0, wa = 0, wb = 0, ground = 0;
      const vx = velocity.x - cx, vz = velocity.z - cz, u0 = vx * fx + vz * fz, v0 = vx * fz - vz * fx, sp = Math.sin(pitch);
      hull.plunge = w[n - 1] - velocity.y - vp * s[n - 1] + (u0 - va[n - 1]) * sa[n - 1];
      let area = 0; const bed = sea.ground ?? DEEP;
      for (let j = 0; j < n; j++) {
        const y = position.y + ks[j] + sp * s[j], d = level + h[j] - y, full = -ks[j];
        const vy = velocity.y + vp * s[j];
        let a = 0;
        if (d > 0) {
          // Above her marked waterline the sides go straight up; past the gunwale there is nothing more to float her.
          a = ((bs[j] * full) / (1 + m)) * (d < full ? Math.pow(d / full, 1 + m) : 1 + (1 + m) * (Math.min(d, full + freeboard) / full - 1)) * fit;
          const in_ = Math.min(1, d / full), f = RHO * G * a * ds, c = heaveDamp[j] * in_ * (w[j] - vy);
          Y += f + c; P += (f + c) * s[j];
          A -= f * sa[j]; const side = -f * sb[j];
          // Cross-flow past each strip.
          const cross = vb[j] - v0 - yawRate * s[j] * 1, cd = 0.5 * RHO * 0.9 * full * in_ * ds * cross * Math.abs(cross);
          X += side + cd; N += (side + cd) * s[j];
          // The slope turns the waterplane; the push that comes with it acts at the centre of buoyancy, under her weight.
          Q += f * sb[j] * BM + (side + cd * 0.5) * BG; area += f;
        }
        wa += va[j] / n; wb += vb[j] / n;
        const g = bed(position.x + fx * s[j], position.z + fz * s[j]) - y;
        if (g > 0) { const f = Math.max(0, (mass * G * 12 / n / T) * g - (mass * 3 / n) * vy); Y += f; P += f * s[j]; ground += f; Q -= f * roll * 0.5; }
      }
      // Through the water, along the hull (u) and to port (v)
      const u = u0 - wa * 0.8, v = v0 - wb * 0.8, U = Math.abs(u);
      hull.speed = u;
      // Waves met at sea cost speed: a mean push astern with the square of their height (Gerritsma's form; coefficient estimated).
      const sig = h.reduce((q, y) => q + y * y, 0) / n;
      A -= hull.resistance(u) + Math.sign(u) * Math.min(1, U) * RHO * G * sig * ((B * B) / L) * 0.8;
      X -= Yv * U * v + Yr * U * yawRate + mass * 0.02 * v;
      N -= Nv * U * v * Math.sign(u) + Nr * U * yawRate + Iz * 0.05 * yawRate;
      hull.aground = ground > mass * 0.4;
      if (ground > 0) { const k = Math.min(1, (0.5 * ground) / mass / Math.max(0.05, Math.hypot(velocity.x, velocity.z)) * dt); velocity.x *= 1 - k; velocity.z *= 1 - k; yawRate *= 1 - k; }
      // Forces from the crew, in the boat's own directions.
      A += F.x * fx + F.z * fz; X += F.x * fz - F.z * fx; Y += F.y;
      P += -(tx * fz - tz * fx); Q += tz * fz + tx * fx; N += ty;

      const aa = A / mu, ab = X / mv;
      velocity.x += (aa * fx + ab * fz) * dt; velocity.z += (aa * fz - ab * fx) * dt;
      velocity.y += (Y / (mass + aAll)) * dt;
      yawRate += (N / Iz) * dt; heading += yawRate * dt;
      vp += (P / (Ip + aPitch)) * dt; pitch = clamp(pitch + vp * dt, -0.6, 0.6);
      // Roll, about her weight: the righting lever times whatever the water is bearing up at this moment.
      Q += -area * GM * Math.sin(roll) - cr * vr;
      vr += (Q / Ir) * dt; roll = clamp(roll + vr * dt, -0.9, 0.9);
      position.addScaledVector(velocity, dt);
      quaternion.setFromEuler(e.set(-pitch, heading, roll));
      F.set(0, 0, 0); tx = ty = tz = 0;
    },
  };
  return hull;
}
