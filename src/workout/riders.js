// Riders: who is rowing. Each keeps a name, an age, their steady watts and an intensity, in this browser's
// localStorage. Age decides which sessions they can pick and how the guide talks (sessions.js isYoung).
import { INTENSITY } from './sessions.js';

const STORE = 'white-water.riders';
const clamp = (v, lo, hi, d) => (Number.isFinite(+v) && v !== '' ? Math.max(lo, Math.min(hi, +v)) : d);

export function cleanRider(r = {}) {
  return {
    id: r.id || Math.random().toString(36).slice(2, 10),
    name: String(r.name ?? 'Rower').slice(0, 24) || 'Rower',
    age: Math.round(clamp(r.age, 0, 120, 0)), // 0: not given, treated as an adult
    steadyWatts: Math.round(clamp(r.steadyWatts, 20, 600, 150)),
    intensity: Math.round(clamp(r.intensity, INTENSITY.min, INTENSITY.max, 100) / INTENSITY.step) * INTENSITY.step,
  };
}

export function loadRiders(storage = globalThis.localStorage) {
  let d = {};
  try { d = JSON.parse(storage?.getItem(STORE) || '{}'); } catch { d = {}; }
  const list = (Array.isArray(d.list) ? d.list : []).map(cleanRider);
  if (!list.length) list.push(cleanRider({ name: 'Rower 1' }));
  return { list, last: list.some((r) => r.id === d.last) ? d.last : list[0].id };
}

export function saveRiders(riders, storage = globalThis.localStorage) {
  try { storage?.setItem(STORE, JSON.stringify(riders)); } catch { /* private mode */ }
}

// Steady watts learned from a session: in a steady session, ten minutes in a row averaged above the rider's
// steady band means their steady is higher than the number says, so it is raised to that average. It is never
// lowered by a session (an easy day says nothing about what they can hold); the rider can lower it by hand.
// The ten minutes and the steady-only rule are chosen, not sourced.
export const LEARN_SECONDS = 600;
export function learnedSteady(rider, workout, session) {
  const steady = session.blocks.every((b) => b.effort === 'steady');
  if (!steady) return null;
  const best = workout.bestAverage(LEARN_SECONDS);
  const top = (rider.steadyWatts * workout.intensity) / 100;
  if (!(best > top)) return null;
  return { from: rider.steadyWatts, to: Math.round(best * 100 / workout.intensity) };
}
