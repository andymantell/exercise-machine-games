// The ways the aircraft fly: in to each runway and out again, and the helicopter in to Tresco and out. Where each number comes from is in docs/aircraft.md.
import { DAYMARK, LANDS_END, RUNWAYS, CROSS, STANDS, TAXI, TRACKS, TRESCO, fieldAt, padAt } from './places.js';
import { along, route, rounded, turning, rising, standing, easedSlope, levelled, headingOf, turnBetween, KNOT, FOOT, DEG } from './route.js';

const towards = (a, b, far) => { const l = Math.hypot(b[0] - a[0], b[1] - a[1]); return [a[0] + ((b[0] - a[0]) * far) / l, a[1] + ((b[1] - a[1]) * far) / l]; };
const far = (line) => { let l = 0; for (let i = 1; i < line.length; i++) l += Math.hypot(line[i][0] - line[i - 1][0], line[i][1] - line[i - 1][1]); return l; };
const facing = ({ h }, x, z) => x * Math.sin(h) + z * Math.cos(h);
export const windOf = ({ speed = 0, from = 225 } = {}) => [-Math.sin(from * DEG) * speed, Math.cos(from * DEG) * speed]; // [x, z], the way the air goes
const into = (w) => headingOf(-w[0], -w[1]);

// The runway for a wind { speed, from }: the one most into it. 14/32, the longer, is kept until the other is better by 2 m/s (judged: the airport's figures for 2015 have it in use two days in three).
export function runwayFor({ speed = 0, from = 225 } = {}) {
  let best = null; for (const [name, r] of Object.entries(RUNWAYS)) { const head = speed * Math.cos((from - r.bearing) * DEG) + (r.strip === 'r32' ? 2 : 0) + (name === '32' ? 0.5 : 0); if (!best || head > best.head) best = { name, head }; }
  return best.name;
}

// The Twin Otter. Speeds over the air, in m/s: 140 knots on the way, the most the charts allow on the turn in; 75 over the fence and off the ground at 70, near what her makers give for her full weight.
const P = { cruise: 140 * KNOT, approach: 75 * KNOT, touch: 66 * KNOT, lift: 70 * KNOT, climb: 95 * KNOT, slope: Math.tan(3.5 * DEG), rise: Math.tan(7 * DEG), aim: 170, wheel: 1.92, turn: 620 };
const HIGH = { 14: 1100, '09': 1100, 27: 1500, 32: 1500 }; // feet, before the slope down begins: circuits are flown at about 1,100, the straight approaches begin at 1,500
const OUT = 1000; // feet, for flights leaving by sight

const LINED = 46; // m from where it turns to where it is lined up
// Round and back along a runway at u, about `o` to each side of its middle; way: the way it comes.
const about = (r, u, way, o = 5.5) => [r.at(u - way * 26, 0), r.at(u - way * 9, o * way), [...r.at(u, o * way), 5.4], [...r.at(u + way * 5.6, o * way), 5.4], [...r.at(u + way * 5.6, -o * way), 5.4], [...r.at(u, -o * way), 5.4], r.at(u - way * 9, -o * way), r.at(u - way * 26, 0), r.at(u - way * LINED, 0)];
// How fast a line may be rolled along at s: what its bends allow, and no more than `most(s)`.
function bends(line, most, side = 1.1) {
  const S = [0]; for (let i = 1; i < line.length; i++) S.push(S[i - 1] + Math.hypot(line[i][0] - line[i - 1][0], line[i][1] - line[i - 1][1]));
  const K = line.map((_, i) => { if (!i || i === line.length - 1) return 99; const [a, b, c] = [line[i - 1], line[i], line[i + 1]], t = Math.abs(Math.atan2((b[0] - a[0]) * (c[1] - b[1]) - (b[1] - a[1]) * (c[0] - b[0]), (b[0] - a[0]) * (c[0] - b[0]) + (b[1] - a[1]) * (c[1] - b[1]))), l = (S[i + 1] - S[i - 1]) / 2; return t < 0.004 ? 99 : Math.sqrt((side * l) / t); });
  let k = 1; return (s) => { if (S[k - 1] > s) k = 1; while (k < S.length - 1 && S[k] < s) k++; return Math.max(1.6, Math.min(most(s), K[k - 1], K[k])); };
}

// On the ground between a runway and a stand, as places to roll over. out: the other way about.
const ways = (stand, by = 'A') => [...TAXI[by], ...STANDS[stand].way];
// From where a landing stops to taxiway A. A landing that runs past its turning rolls on, turns round on the runway and comes back.
function clearing(name, u) {
  const r = RUNWAYS[name], R = RUNWAYS[32];
  if (name === '32') return [R.at(CROSS[32] * 0.5), R.at(8)];
  if (name === '14') return [...about(r, u, 1), R.at(CROSS[14]), R.at(8)];
  return [...about(r, u, r.way), r.at(CROSS[name] + r.way * 22), [...r.at(CROSS[name]), 16], R.at(CROSS[32] - 26), R.at(8)];
}

// In to a stand. wind: { speed, from }. It ends with the aircraft turned on its circle to face the wind.
export function arrival(name, stand, wind) {
  const r = RUNWAYS[name], W = windOf(wind), land = headingOf(r.at(r.way)[0] - r.at(0)[0], r.at(r.way)[1] - r.at(0)[1]), head = -facing({ h: land }, ...W), slow = Math.max(0, head) * 0.9, touch = r.thr + r.way * P.aim;
  const start = name === '32' ? [] : name === '27' ? [towards(TRACKS[27][0], LANDS_END, 3500)] : [towards(TRACKS[name][0], LANDS_END, 6000)], air = [...rounded([...start, ...TRACKS[name], r.at(r.thr - r.way * 200), r.at(touch)], name === '27' || name === '32' ? 1100 : P.turn)];
  const stop = { 14: 330, 32: null, 27: 40, '09': 420 }[name], roll = rounded([r.at(touch), ...clearing(name, stop), ...ways(stand), STANDS[stand].at], 11), D = far(air), ground = fieldAt(...r.at(touch)), line = [...air, ...roll.slice(1)], L = far(line), rolls = bends(roll, (s) => (s > L - D - 120 ? 4.5 : 9)), early = name === '32' ? 330 : Math.abs(stop - touch) - 30;
  const cap = (s) => { const d = D - s; if (d >= 0) return Math.min(P.cruise - slow * 0.5, Math.sqrt((P.touch - slow) ** 2 + 2 * 0.1 * d), d < 2600 ? P.approach - slow + d * 0.002 : 99); return -d < early ? Math.min(P.touch - slow, -d > early - 60 ? 12 : 99) : rolls(-d); };
  const height = (s, x, z) => { const d = D - s; return d <= 0 ? fieldAt(x, z) : ground + levelled(easedSlope(d, P.slope, 60), HIGH[name] * FOOT - ground, 60); };
  return route(along(line, { from: P.cruise, step: (s) => (s < D - 400 ? 24 : 3), cap, up: () => 0.9, down: (s) => (s < D ? 0.7 : s < D + 260 ? 3.2 : 1.1), height, wind: W, air: (s) => Math.min(1, Math.max(0, (D - s) / 90)),
    pitch: (s, slope) => { const d = D - s; return slope + (d < -45 ? 0 : d < 0 ? 5 * DEG * (1 + d / 45) : (1.2 + 3.8 * Math.exp(-((d / 110) ** 2))) * DEG); },
    effort: (s, p) => (s < D ? (s > D - 90 ? 0.12 : p.y < HIGH[name] * FOOT - 25 ? 0.3 : 0.5) : s < D + 130 && s > D + 25 ? 0.65 : 0.16) }),
  (p) => turning(p, into(W), { about: P.wheel, rate: 22 * DEG, effort: 0.22 }), (p) => standing(p, 25, (t) => 0.1 * (1 - t / 25)));
}

// Out from where it stands. Its engines start a minute and a half before it moves.
export const START = 90;
export function departure(name, stand, wind, parked) {
  const r = RUNWAYS[name], W = windOf(wind), go = headingOf(r.at(r.way)[0] - r.at(0)[0], r.at(r.way)[1] - r.at(0)[1]), slow = Math.max(0, -facing({ h: go }, ...W)) * 0.9, R = RUNWAYS[32];
  const turn = { 14: -112, 32: 497, 27: 474, '09': 17 }[name], back = -r.way; // where it turns round to face down the runway
  const out = [...ways(stand, name === '14' ? 'north' : 'A')].reverse(), lane = name === '14' ? [R.at(-62), ...about(r, turn, -1)] : name === '32' ? [R.at(8), ...about(r, turn, 1)] : [R.at(8), R.at(CROSS[32] - 24), [...r.at(CROSS[name]), 15], r.at(CROSS[name] + back * 24), ...about(r, turn, back)];
  const lift = P.lift - slow, run = (lift * lift) / (2 * 2.5), from = turn + r.way * LINED, L = from + r.way * run, ground = fieldAt(...r.at(L)), crest = Math.max(ground, ...Array.from({ length: 30 }, (_, i) => fieldAt(...r.at(Math.max(r.way * L, Math.min(r.way * r.far, r.way * L + i * 12)) * r.way))));
  const end = r.at(L + r.way * 1700), sea = [DAYMARK[0] + 500, DAYMARK[1] + 250], half = go + turnBetween(go, headingOf(sea[0] - end[0], sea[1] - end[1])) / 2, air = rounded([r.at(from), r.at(L), end, [end[0] + Math.sin(half) * 1900, end[1] + Math.cos(half) * 1900], sea, towards(sea, LANDS_END, 9000)], 1150), most = (s, x, z) => (s < run ? fieldAt(x, z) : ground + (crest - ground) * Math.min(1, (s - run) / 120) + levelled(easedSlope(s - run, P.rise, 110), OUT * FOOT - ground, 50));
  const roll = (p) => rounded([[p.x, p.z], ...out, ...lane], 11);
  return route(standing(parked, START, (t) => Math.min(0.12, (t / START) * 0.16)), (p) => turning(p, toFirst(p, out[0]), { about: P.wheel, rate: 22 * DEG, effort: 0.24 }),
    (p) => { const l = roll(p), c = bends(l, (s) => (s < 120 ? 4.5 : 9)); return along(l, { step: () => 3, cap: c, up: () => 0.8, down: () => 1.1, height: (s, x, z) => fieldAt(x, z), air: () => 0, pitch: (s, slope) => slope, effort: () => 0.18 }); },
    (p) => standing(p, 7, (t, n) => 0.18 + 0.82 * (t / n) ** 2),
    () => along(air, { to: P.cruise, step: (s) => (s < run + 400 ? 3 : 24), cap: (s) => (s < run ? 99 : Math.min(P.cruise, lift + 1 + (s - run) * 0.012)), up: (s) => (s < run ? 2.5 : 0.8), down: () => 9, height: most, wind: W, air: (s) => Math.min(1, Math.max(0, (s - run) / 90)),
      pitch: (s, slope) => { const d = s - run; return slope + (d < -60 ? 0 : d < 0 ? 5 * DEG * (1 + d / 60) : (1.5 + 3.5 * Math.exp(-d / 500)) * DEG); }, effort: (s, p) => (p.y > OUT * FOOT - 25 ? 0.55 : p.y > 180 ? 0.82 : 1) }));
}
// Which way to face so that, turned about a wheel, it points at a place.
function toFirst(p, to) { let h = headingOf(to[0] - p.x, to[1] - p.z); for (let i = 0; i < 3; i++) { const q = turning(p, h, { about: P.wheel }), e = q.pose(q.seconds); h = headingOf(to[0] - e.x, to[1] - e.z); } return h; }

// The Islander, which stands all day on her own circle facing the wind.
export const islanderStands = (stand, wind) => { const [x, z] = STANDS[stand].at; return { x, z, y: fieldAt(x, z), h: into(windOf(wind)), pitch: 0, bank: 0, air: 0, v: 0, effort: 0 }; };

// The helicopter: in along the grass strip, over to the pad, and down. Her speed on the way and how high she hovers are judged.
const H = { cruise: 140 * KNOT, high: 1500, out: 1000, hover: 2.6, slope: Math.tan(5 * DEG), rise: Math.tan(8 * DEG), turn: 1150 };
const { west, east } = TRESCO.strip, axis = (u) => towards(west, east, u), LONG = Math.hypot(east[0] - west[0], east[1] - west[1]), PENZANCE = [57500, -23500]; // the heliport there, roughly: only the way towards it is used
export const stripFor = (wind) => { const w = windOf(wind), t = [(east[0] - west[0]) / LONG, (east[1] - west[1]) / LONG]; return w[0] * t[0] + w[1] * t[1] > 0 ? '26' : '08'; }; // the wind going east: in from the east, into it
const ABEAM = (TRESCO.pad[0] - west[0]) * ((east[0] - west[0]) / LONG) + (TRESCO.pad[1] - west[1]) * ((east[1] - west[1]) / LONG);
const padY = padAt(...TRESCO.pad), hoverY = (x, z) => padAt(x, z) + H.hover;
const swing = { rate: 30 * DEG, effort: 0.6 }, hop = (to) => (p) => along([[p.x, p.z], to], { step: () => 2, cap: () => 5, up: () => 0.8, down: () => 0.8, height: (s, x, z) => hoverY(x, z), air: () => 1, pitch: (s, slope, gain) => -gain / 9.81, effort: () => 0.6 });
export function heliArrival(wind) {
  const W = windOf(wind), way = stripFor(wind), at = axis(ABEAM), fix = way === '26' ? axis(LONG + 5400) : axis(-6200);
  const line = rounded(way === '26' ? [towards(fix, PENZANCE, 7000), fix, at] : [[9500, -7600], [3600, -5300], [700, -2000], [-4000, -200], [-7300, -700], fix, at], 1200), D = far(line), ground = hoverY(...at);
  return route(along(line, { from: H.cruise, step: (s) => (s < D - 500 ? 24 : 3), cap: (s) => Math.min(H.cruise, 2 + Math.sqrt(2 * 0.62 * (D - s))), up: () => 1, down: () => 1, wind: W, air: () => 1,
    height: (s, x, z) => Math.max(hoverY(x, z) * (D - s < 300 ? 1 : 0), ground + levelled(easedSlope(D - s, H.slope, 130), H.high * FOOT - ground, 70)), pitch: (s, slope, gain) => -1.5 * DEG - (gain / 9.81) * 1.1, effort: (s) => (D - s < 400 ? 0.7 : 0.5) }),
  (p) => turning(p, headingOf(TRESCO.pad[0] - p.x, TRESCO.pad[1] - p.z), swing), hop(TRESCO.pad), (p) => turning(p, into(W), swing), (p) => rising(p, padY, 7, 0.55), (p) => standing(p, 30, 0.25));
}
export function heliDeparture(wind, parked) {
  const W = windOf(wind), way = stripFor(wind), at = axis(ABEAM), sign = way === '26' ? -1 : 1;
  const line = rounded(way === '26' ? [at, axis(-1900), [-3300, -6600], [1000, -9300], towards([1000, -9300], PENZANCE, 9000)] : [at, axis(LONG + 1700), [4700, -6000], towards([4700, -6000], PENZANCE, 9000)], H.turn), ground = hoverY(...at);
  return route(standing(parked, 40, (t) => 0.25 + 0.2 * (t / 40)), (p) => rising(p, padY + H.hover, 5, 0.75), (p) => turning(p, headingOf(at[0] - p.x, at[1] - p.z), swing), hop(at), (p) => turning(p, headingOf(...[0, 1].map((i) => (axis(1)[i] - axis(0)[i]) * sign)), swing),
    () => along(line, { to: H.cruise, step: (s) => (s < 500 ? 3 : 24), cap: () => H.cruise, up: (s) => (s < 60 ? 1.2 : 1.9), down: () => 9, wind: W, air: () => 1, height: (s, x, z) => Math.max(s < 250 ? hoverY(x, z) : 0, ground + levelled(easedSlope(s, H.rise, 190), H.out * FOOT - ground, 50)), pitch: (s, slope, gain) => -1.5 * DEG - (gain / 9.81) * 0.9, effort: (s) => (s < 1500 ? 0.95 : 0.55) }));
}
