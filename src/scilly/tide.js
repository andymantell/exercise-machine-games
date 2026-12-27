// The tide at St Mary's: what the sun and moon do to the sea's level, for any time past or to come. The weather's share
// (a surge, a high barometer) is not in it and can be a few tenths of a metre.
// The constants are from the harbour's own gauge, 1973 to 1989 (TICON-4: docs/assets.md). Not for navigation.
import { createTidePredictor } from '@neaps/tide-predictor';

// name, amplitude in metres, phase in degrees
const CONSTANTS = [
  ['M2', 1.7581, 131.2], ['S2', 0.6034, 172.2], ['N2', 0.3441, 111.9], ['K2', 0.172, 169.7], ['NU2', 0.0726, 103.8],
  ['L2', 0.0669, 129.4], ['M4', 0.0633, 185.9], ['SA', 0.059, 234.5], ['K1', 0.0556, 99.3], ['O1', 0.0535, 342.3],
  ['2N2', 0.0481, 93.6], ['MU2', 0.0442, 141.2], ['MS4', 0.0385, 241.8], ['T2', 0.0358, 166.9], ['LAMBDA2', 0.0254, 126.2],
  ['MN4', 0.0229, 155.6], ['MSF', 0.0193, 231.4], ['P1', 0.0187, 101.1], ['3L2', 0.0185, 275.2], ['Q1', 0.0182, 284.7],
  ['SSA', 0.0172, 182.8], ['2MS6', 0.0149, 56.3], ['MB2', 0.0149, 137.7], ['M3', 0.0136, 36.6], ['MF', 0.0136, 173.0],
  ['M6', 0.0136, 358.2], ['2SM2', 0.0135, 26.1], ['EP2', 0.0119, 125.6], ['MA2', 0.0083, 65.3], ['MSQM', 0.0071, 163.2],
  ['MTM', 0.0063, 197.8], ['M1', 0.005, 352.7], ['S4', 0.0048, 308.2], ['RHO1', 0.0045, 300.7], ['2Q1', 0.0043, 244.7],
  ['N4', 0.004, 127.5], ['MKS2', 0.0037, 189.0], ['S1', 0.0034, 323.6], ['R2', 0.0033, 117.5], ['3N2', 0.0031, 284.1],
  ['T3', 0.003, 217.6], ['S3', 0.0024, 175.9], ['MM', 0.0023, 57.5], ['SGM', 0.0021, 93.9], ['2MK5', 0.002, 277.8],
  ['R3', 0.0019, 16.5], ['OO1', 0.001, 189.3], ['J1', 0.0009, 189.5], ['M8', 0.0007, 284.0], ['2MO5', 0.0007, 3.8],
].map(([name, amplitude, phase]) => ({ name, amplitude, phase }));

const tide = createTidePredictor(CONSTANTS);

// The islands' clocks: '2026-07-10', '19:30' (GMT or British Summer Time, whichever holds that day) as a Date.
export function localTime(date, time = '12:00') {
  const utc = new Date(`${date}T${time}:00Z`);
  const part = Object.fromEntries(new Intl.DateTimeFormat('en-GB', { timeZone: 'Europe/London', hour: 'numeric', day: 'numeric', hourCycle: 'h23' }).formatToParts(utc).map((p) => [p.type, +p.value]));
  const ahead = (part.hour - utc.getUTCHours() + 24) % 24;
  return new Date(+utc - ahead * 3600e3);
}

// Metres above mean sea level, the game's y = 0. when: a Date.
export const tideAt = (when) => tide.getWaterLevelAtTime({ time: when }).level;

// Metres an hour, rising positive.
export const tideRate = (when) => tideAt(new Date(+when + 1800e3)) - tideAt(new Date(+when - 1800e3));

// The high and low waters of the day after `when` (hours, 24 by default): [{ time, level, high }].
export const turns = (when, hours = 24) => tide.getExtremesPrediction({ start: when, end: new Date(+when + hours * 3600e3) })
  .map(({ time, level, high }) => ({ time, level, high }));

// What the sea needs for a race (conditions.tide): level; hour, from the nearest high water, negative before it; and
// range, from the low water to the high water either side of that moment.
export function tideFor(date, time) {
  const when = localTime(date, time), near = turns(new Date(+when - 14 * 3600e3), 28);
  const next = near.findIndex((e) => e.time > when), high = near.filter((e) => e.high).reduce((a, b) => (Math.abs(b.time - when) < Math.abs(a.time - when) ? b : a));
  return { level: tideAt(when), hour: (when - high.time) / 3600e3, range: Math.abs(near[next].level - near[next - 1].level) };
}
