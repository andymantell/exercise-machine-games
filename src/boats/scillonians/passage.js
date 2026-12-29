// The Scillonian's passage in to St Mary's quay and out again: where she is, which way she points and how fast she is
// going, at any time. No three.js, so tests and tools can read it.
//
// What is known, and from where (docs/scillonians.md has the links):
// - She comes in by St Mary's Sound on 307 true (Mincarlo in line with Great Minalto), clear of Woodcock Ledge, and picks up
//   the harbour's leading lights in line on 097 true, between the Newman and Bacon Ledge buoys.
// - She turns to starboard into the Pool and lies starboard side to, bow in, at the outer end of the quay.
// - She leaves stern first, and turns in the water west of the lifeboat's mooring.
// - The harbour's speed limit is 3 knots.
// Judged, not sourced: her speeds before the harbour, the radius of each turn, and how long each move takes.
import { wrap } from '../../app/grid.js';

export const KNOT = 0.514444;

// Game x, z, worked from latitude and longitude through Ordnance Survey's OSTN15 grid: the chart's lead in the Sound, and
// OpenStreetMap's lights, buoys and quay.
export const QUAY = { root: { x: 228.6, z: -904.2 }, head: { x: 287.4, z: -982.5 } }; // its harbour face, as it is since 2015, off the laser survey
const LEAD = { x: 849.7, z: -952.9 }, LEAD_REAR = { x: 951.0, z: -934.9 }; // the two leading lights: 097 true, 100 on the grid
const SOUND = [{ x: 1423.1, z: 2107.4 }, { x: -771.4, z: 196.7 }, { x: -1387.5, z: -768.2 }];
const BOW_FROM_ROOT = 17; // m of quay ahead of her stem: judged from photographs to about 5 m, and set at the deeper end, where the surveyed bed is 0.7 m lower
const FENDER = 0.6; // m between her side and the quay's face

const cross = (ax, az, bx, bz) => ax * bz - az * bx;
// Where two lines meet, each a point and a heading.
function meet(p, h, q, k) {
  const ux = Math.sin(h), uz = Math.cos(h), vx = Math.sin(k), vz = Math.cos(k);
  const s = cross(q.x - p.x, q.z - p.z, vx, vz) / cross(ux, uz, vx, vz);
  return { x: p.x + ux * s, z: p.z + uz * s };
}

// Where she lies: her middle, and her heading.
export function berthFor({ length, beam }) {
  const dx = QUAY.root.x - QUAY.head.x, dz = QUAY.root.z - QUAY.head.z, l = Math.hypot(dx, dz), ux = dx / l, uz = dz / l;
  const back = BOW_FROM_ROOT + length / 2, off = beam / 2 + FENDER;
  // Facing the root of the quay, the quay is on her starboard hand and the Pool on her port: port of (sin h, cos h) is (cos h, -sin h).
  return { x: QUAY.root.x - ux * back + uz * off, z: QUAY.root.z - uz * back - ux * off, heading: Math.atan2(ux, uz) };
}

// Straight legs joined by arcs. Returns points a metre or so apart: { x, z, h, s }.
export function track(corners, step = 2) {
  const out = [];
  let from = corners[0], s = 0;
  const put = (x, z, h) => {
    const p = out.at(-1);
    if (p) s += Math.hypot(x - p.x, z - p.z);
    out.push({ x, z, h, s });
  };
  const leg = (a, b) => {
    const L = Math.hypot(b.x - a.x, b.z - a.z), n = Math.max(1, Math.round(L / step)), h = Math.atan2(b.x - a.x, b.z - a.z);
    for (let i = out.length ? 1 : 0; i <= n; i++) put(a.x + ((b.x - a.x) * i) / n, a.z + ((b.z - a.z) * i) / n, h);
  };
  for (let i = 1; i < corners.length - 1; i++) {
    const a = from, c = corners[i], b = corners[i + 1];
    const h0 = Math.atan2(c.x - a.x, c.z - a.z), h1 = Math.atan2(b.x - c.x, b.z - c.z), turn = wrap(h1 - h0);
    const t = c.r * Math.tan(Math.abs(turn) / 2), side = Math.sign(turn);
    const p = { x: c.x - Math.sin(h0) * t, z: c.z - Math.cos(h0) * t };
    leg(a, p);
    const cx = p.x + side * Math.cos(h0) * c.r, cz = p.z - side * Math.sin(h0) * c.r;
    const n = Math.max(2, Math.round((Math.abs(turn) * c.r) / step));
    for (let k = 1; k <= n; k++) {
      const h = h0 + (turn * k) / n;
      put(cx - side * Math.cos(h) * c.r, cz + side * Math.sin(h) * c.r, h);
    }
    from = out.at(-1);
  }
  leg(from, corners.at(-1));
  return out;
}

export const smooth = (t) => { const u = Math.min(1, Math.max(0, t)); return u * u * u * (u * (6 * u - 15) + 10); };

// Runs a track at the speeds asked for, no faster than she can gather and lose way, and returns a row every `dt` seconds.
export function run(points, limit, { dt = 0.5, up = 0.05, down = 0.035, astern = false, rows, start = 0, through = false }) {
  const total = points.at(-1).s;
  let s = 0, i = 0, t = rows.length ? rows.at(-1).t : 0, v = start;
  while (s < total - 0.02) {
    const left = total - s;
    let want = Math.min(limit(left, s), through ? Infinity : Math.sqrt(2 * down * left) + 0.02);
    // slow down in time for a lower limit further on
    for (let a = 25; a < Math.min(left, 900); a += 25) want = Math.min(want, Math.sqrt(limit(left - a, s + a) ** 2 + 2 * down * a));
    v += Math.min(up * dt, Math.max(-down * 1.6 * dt, want - v));
    v = Math.max(v, 0.03);
    s = Math.min(total, s + v * dt);
    t += dt;
    while (i < points.length - 2 && points[i + 1].s < s) i++;
    const a = points[i], b = points[i + 1], u = (s - a.s) / Math.max(1e-6, b.s - a.s);
    rows.push({ t, x: a.x + (b.x - a.x) * u, z: a.z + (b.z - a.z) * u, h: a.h + wrap(b.h - a.h) * u + (astern ? Math.PI : 0), v: astern ? -v : v });
  }
  return rows;
}

// A row's worth of standing still, or of turning on the spot with the thrusters.
export function hold(rows, seconds, turnTo = null, dt = 0.5) {
  const a = rows.at(-1), n = Math.round(seconds / dt), d = turnTo === null ? 0 : wrap(turnTo - a.h);
  for (let i = 1; i <= n; i++) rows.push({ ...a, t: a.t + i * dt, h: a.h + d * smooth(i / n), v: 0 });
}

/**
 * Her timetable in and out. dims = { length, beam }.
 * Returns { at(t, out), arrives, sails, ends, berth }: t is seconds from first showing off the Sound; she is alongside
 * from `arrives` to `sails`, `stay` seconds later.
 */
export function passage(dims, { stay = 600 } = {}) {
  const berth = berthFor(dims), inbound = Math.atan2(LEAD_REAR.x - LEAD.x, LEAD_REAR.z - LEAD.z), out = inbound + Math.PI;
  const roads = meet(SOUND[1], Math.atan2(SOUND[2].x - SOUND[1].x, SOUND[2].z - SOUND[1].z), LEAD, inbound);
  const turn = meet(LEAD, inbound, berth, berth.heading);
  const STAND_OFF = 5; // she comes up a little off the quay and is set bodily in
  const abeam = { x: Math.cos(berth.heading), z: -Math.sin(berth.heading) }; // to port, away from the quay
  const inn = track([SOUND[0], { ...SOUND[1], r: 420 }, { ...roads, r: 230 }, { ...turn, r: 62 }, berth]);
  const rows = [];
  run(inn, (left) => (left > 3200 ? 14 : left > 2100 ? 11 : left > 1150 ? 8 : left > 560 ? 5 : left > 230 ? 3 : 2.2) * KNOT, { rows, start: 14 * KNOT });
  const inEnd = rows.length;
  hold(rows, 45);
  const arrives = rows.at(-1).t;
  hold(rows, stay);
  const sails = rows.at(-1).t;
  // set off the quay, astern clear of the head, round to starboard, and away on the leading line
  hold(rows, 40);
  const SHORT = 16; // m short of the leading line, so her stern swings clear of the lifeboat on its mooring
  const outStart = rows.length, clear = { x: turn.x + Math.sin(berth.heading) * SHORT, z: turn.z + Math.cos(berth.heading) * SHORT };
  run(track([berth, clear]), () => 2.6 * KNOT, { rows, astern: true });
  hold(rows, 75, out);
  run(track([clear, { ...roads, r: 230 }, { ...SOUND[1], r: 420 }, SOUND[0]]), (left, s) => (s < 330 ? 3 : s < 700 ? 6 : s < 1900 ? 10 : 14) * KNOT, { rows, up: 0.045, through: true });
  // The sideways part, on top of the track.
  for (let i = 0; i < rows.length; i++) {
    const r = rows[i];
    let k = 0;
    if (i < inEnd) k = 1;
    else if (r.t < arrives) k = 1 - smooth((r.t - rows[inEnd - 1].t) / 45);
    else if (r.t > sails && i < outStart) k = smooth((r.t - sails) / 40);
    else if (i >= outStart) k = 1 - smooth((r.t - rows[outStart].t) / 90);
    if (i < inEnd) k = smooth((r.t - (rows[inEnd - 1].t - 150)) / 110); // off the line only as she comes up to the quay
    r.x += abeam.x * STAND_OFF * k;
    r.z += abeam.z * STAND_OFF * k;
  }
  return timetable(rows, { berth, arrives, sails });
}

// The rows as something to ask: where is she at t?
export function timetable(rows, { berth, arrives, sails }) {
  const dt = 0.5, table = [{ ...rows[0], t: 0 }, ...rows];
  return {
    berth, arrives, sails, ends: rows.at(-1).t,
    at(t, o = {}) {
      const q = Math.min(table.length - 1.0001, Math.max(0, t / dt)), i = Math.floor(q), u = q - i, a = table[i], b = table[i + 1];
      o.x = a.x + (b.x - a.x) * u; o.z = a.z + (b.z - a.z) * u;
      o.heading = a.h + wrap(b.h - a.h) * u;
      o.speed = a.v + (b.v - a.v) * u; // ahead, m/s; negative going astern
      o.yawRate = wrap(b.h - a.h) / dt;
      o.vx = (b.x - a.x) / dt; o.vz = (b.z - a.z) / dt;
      o.state = t >= this.ends ? 'away' : t > sails ? 'sailing' : t >= arrives ? 'alongside' : 'arriving';
      return o;
    },
  };
}

// The freight ship lies the other way about, bow out and port side to, part way along the same face: so in photographs of
// 2009, 2010, 2012 and 2018 (docs/scillonians.md). How far along is read off them to about 5 m.
const STERN_FROM_ROOT = 30;
export function freightBerth({ length, beam }) {
  const dx = QUAY.head.x - QUAY.root.x, dz = QUAY.head.z - QUAY.root.z, l = Math.hypot(dx, dz), ux = dx / l, uz = dz / l;
  const along = STERN_FROM_ROOT + length / 2, off = beam / 2 + FENDER;
  return { x: QUAY.root.x + ux * along - uz * off, z: QUAY.root.z + uz * along + ux * off, heading: Math.atan2(ux, uz) };
}

/**
 * The freight ship's morning: alongside from the start, then off after `stay` seconds, ahead round the head of the quay and
 * out by the way the Scillonian comes in. Her coming in is not drawn: no photograph shows how she turns to berth bow out.
 */
export function freightPassage(dims, { stay = 600 } = {}) {
  const berth = freightBerth(dims), inbound = Math.atan2(LEAD_REAR.x - LEAD.x, LEAD_REAR.z - LEAD.z);
  const roads = meet(SOUND[1], Math.atan2(SOUND[2].x - SOUND[1].x, SOUND[2].z - SOUND[1].z), LEAD, inbound), turn = meet(LEAD, inbound, berth, berth.heading);
  const abeam = { x: -Math.cos(berth.heading), z: Math.sin(berth.heading) }, STAND_OFF = 5; // to starboard, away from the quay
  const rows = [{ t: 0, x: berth.x, z: berth.z, h: berth.heading, v: 0 }];
  hold(rows, stay);
  const sails = rows.at(-1).t;
  hold(rows, 40);
  run(track([berth, { ...turn, r: 62 }, { ...roads, r: 230 }, { ...SOUND[1], r: 420 }, SOUND[0]]), (left, s) => (s < 230 ? 2.6 : s < 560 ? 5 : 8.5) * KNOT, { rows, up: 0.045, through: true });
  for (const p of rows) {
    const k = smooth((p.t - sails) / 40) * (1 - smooth((p.t - sails - 100) / 110));
    p.x += abeam.x * STAND_OFF * k; p.z += abeam.z * STAND_OFF * k;
  }
  return timetable(rows, { berth, arrives: 0, sails });
}
