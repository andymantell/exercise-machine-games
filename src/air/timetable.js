// Which aircraft come and go at St Mary's and Tresco on a day, and when. No drawing here.
//
// St Mary's: the airline's own timetable for the summer of 2027 (1 May to 31 October, as its public booking pages had it on 1 January 2027) and for February 2027, used for the whole of each half year.
// "In" is when a flight is due on its stand and "out" when it is due to leave. Every day but Sunday, when the airport is shut. Newquay's flights really start in March and Exeter's run from March to October.
// Tresco: the helicopter's times are NOT published where a machine can read them: HELI is an estimate. What is known is in docs/aircraft.md.
export const AT = (hhmm) => { const [h, m] = hhmm.split(':'); return h * 3600 + m * 60; };
const LE = 'Land’s End', NQ = 'Newquay', EX = 'Exeter';
export const SUMMER = {
  in: [['08:35', LE], ['08:45', NQ], ['08:50', LE], ['09:55', LE], ['11:20', LE], ['11:50', EX], ['12:55', LE], ['14:25', LE], ['15:05', EX], ['15:45', NQ], ['16:20', LE], ['17:40', LE]],
  out: [['08:50', LE], ['09:00', NQ], ['09:20', EX], ['10:10', LE], ['11:35', LE], ['12:35', EX], ['13:10', LE], ['14:40', LE], ['16:00', NQ], ['16:35', LE], ['17:55', LE]],
};
// Fourth in each: the days of the week (0 Sunday) on which it does not fly.
export const WINTER = { in: [['08:35', LE], ['09:50', LE, [3, 4]], ['14:55', LE], ['16:25', LE, [6]]], out: [['08:50', LE], ['10:10', LE, [3, 4]], ['15:10', LE], ['16:40', LE, [6]]] };
// One more comes in on a summer's day than is down to go out. Judged: she goes home without passengers once the last flight has gone.
export const HOME = '18:10';
export const HELI = { summer: ['09:00', '10:10', '11:20', '13:30', '14:40', '15:50'], winter: ['10:00', '14:30'], stay: 15 * 60 }; // when it is down on the pad, and for how long

export const TWIN_OTTERS = ['G-BIHO', 'G-CEWM', 'G-CBML', 'G-ISSG', 'G-NETS'], ISLANDERS = ['G-SSKY', 'G-BUBN'], HELICOPTERS = ['G-PNZE', 'G-IOSH', 'G-SMRY'];

const dayOf = (date) => { const [y, m, d] = date.split('-').map(Number); return { month: m, week: new Date(Date.UTC(y, m - 1, d)).getUTCDay(), count: Math.round(Date.UTC(y, m - 1, d) / 864e5) }; };
// The day's visits: { from, to, in, out } in seconds after midnight, each an aircraft that comes in, stands and goes, with who she is; and the Islander that stands all day.
export function visits(date) {
  const { month, week, count } = dayOf(date), summer = month >= 5 && month <= 10, table = summer ? SUMMER : WINTER, flies = ([, , not = []]) => !not.includes(week), planes = [], n = (list, k) => list[(((count + k) % list.length) + list.length) % list.length];
  const islander = n(ISLANDERS, 0); if (week === 0) return { planes, helis: [], islander };
  const outs = table.out.filter(flies).map(([t, to]) => ({ t: AT(t), to })), waiting = [];
  // whoever came in last, and from the same place if she can, takes the next flight out, with ten minutes at least to turn round
  const ins = table.in.filter(flies).map(([t, from]) => ({ in: AT(t), from })); for (const o of outs) { const can = ins.filter((i) => i.out === undefined && i.in <= o.t - 600), pick = can.filter((i) => i.from === o.to).at(-1) ?? can.at(-1); if (pick) Object.assign(pick, { out: o.t, to: o.to }); }
  ins.forEach((i, k) => planes.push({ ...i, out: i.out ?? AT(HOME), to: i.to ?? LE, empty: i.out === undefined, reg: n(TWIN_OTTERS, k) }));
  // no two on the ground at once are the same aeroplane
  planes.forEach((p, k) => { for (let j = 0; j < TWIN_OTTERS.length; j++) { const reg = n(TWIN_OTTERS, k + j); if (!planes.slice(0, k).some((q) => q.reg === reg && q.out + 1500 > p.in)) { p.reg = reg; break; } } });
  const helis = HELI[month >= 3 && month <= 10 ? 'summer' : 'winter'].map((t) => ({ in: AT(t), out: AT(t) + HELI.stay, from: 'Penzance', to: 'Penzance', reg: n(HELICOPTERS, 0) }));
  return { planes, helis, islander };
}
