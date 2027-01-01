// A day's flying worked out: which aircraft is where at any second of it, for a wind. Made from timetable.js and flights.js; no drawing here.
import { visits } from './timetable.js';
import { TWIN_STANDS, ISLANDER_STAND } from './places.js';
import { arrival, departure, heliArrival, heliDeparture, islanderStands, runwayFor, START } from './flights.js';

// wind: { speed, from }. Gives { runway, islander: { reg, pose }, flights: [...] }; each flight has kind, reg, from, to (places), begins, lands (on her stand), leaves, ends, and at(t): her pose, or null when she is away.
export function planDay(date, wind) {
  const { planes, helis, islander } = visits(date), runway = runwayFor(wind), flights = [], made = new Map(), once = (key, make) => { if (!made.has(key)) made.set(key, make()); return made.get(key); };
  for (const p of planes) {
    const stand = TWIN_STANDS.find((s) => !flights.some((f) => f.stand === s && f.leaves + 240 > p.in - 240 && f.lands - 240 < p.out + 240)) ?? TWIN_STANDS.at(-1);
    flights.push(visit({ kind: 'twinotter', stand, ...p }, once(`in ${stand}`, () => arrival(runway, stand, wind)), (pose) => once(`out ${stand}`, () => departure(runway, stand, wind, pose)), START, 25));
  }
  for (const h of helis) flights.push(visit({ kind: 'helicopter', ...h }, once('heli in', () => heliArrival(wind)), (pose) => once('heli out', () => heliDeparture(wind, pose)), 40, 30));
  return { runway, flights, islander: { kind: 'islander', reg: islander, pose: islanderStands(ISLANDER_STAND, wind) } };
}
// wait: how long its engines turn before it moves off; cool: and after it has stopped.
function visit(f, inward, out, wait, cool) {
  const parked = { ...inward.pose(inward.seconds), v: 0, air: 0, effort: f.kind === 'helicopter' ? 0.25 : 0 }, outward = out(parked), begins = f.in + cool - inward.seconds, starts = f.out - wait, ends = starts + outward.seconds;
  return { ...f, begins, lands: f.in, leaves: f.out, ends, inward, outward, parked, at: (t) => (t < begins || t > ends ? null : t < f.in + cool ? inward.pose(t - begins) : t < starts ? parked : outward.pose(t - starts)) };
}
