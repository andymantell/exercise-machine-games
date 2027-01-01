// Aircraft at St Mary's Airport and Tresco Heliport, coming and going by the day, the hour and the wind that the sea's weather has. docs/aircraft.md.
// createAircraft(ctx, sea) -> { group, update(dt, time), shade(eye), show(what), named() }. ?air=off, or ?air=HH:MM for how things stand at another hour.
import * as THREE from 'three';
import { Craft } from './craft.js';
import { planDay } from './day.js';
import { runwayFor } from './flights.js';
import { AT } from './timetable.js';

const FIRST = 2020; // the year Tresco's helicopter began again, and about when the aircraft came to look as they do here
const NEAR = 700, LOW = 45; // m: the eye within this of one that is no higher than that gives it the sharp shadow
const NAMES = { twinotter: 'Skybus Twin Otter', islander: 'Skybus Islander', helicopter: 'the Tresco helicopter' };

export function createAircraft(ctx, sea) {
  const group = new THREE.Group(); group.name = 'aircraft'; const asked = ctx.query?.get('air') ?? null, off = asked === 'off' || ctx.year < FIRST, fixed = /^\d\d?:\d\d$/.test(asked ?? '') ? AT(asked) : null;
  const pool = { twinotter: [], islander: [], helicopter: [] }, taken = new Map(); let plan = null, planned = null, from = null, said = null, clock = 0, last = null, shown = null, standing = [];
  const craftFor = (key, kind) => { if (!taken.has(key)) { const c = pool[kind].pop() ?? new Craft(kind, ctx); c.fresh = true; if (!c.group.parent) group.add(c.group); taken.set(key, c); } return taken.get(key); };
  const turned = (a, b) => Math.abs(((a - b + 540) % 360) - 180);

  // The day is worked out again when the day changes, or the wind comes to favour another runway or has gone well round. What is in the air then moves to where the new day has it.
  const look = () => {
    const c = sea.conditions, wind = { speed: c.wind?.speed ?? 0, from: c.wind?.from ?? 225 }; if (said !== `${c.date} ${c.time}`) { said = `${c.date} ${c.time}`; clock = fixed ?? (c.time ? AT(c.time) : 43200); }
    if (plan && planned === c.date && plan.runway === runwayFor(wind) && turned(from, wind.from) < 50) return; plan = planDay(c.date ?? '2026-06-20', wind); planned = c.date; from = wind.from;
  };

  const update = (dt, time) => {
    if (off) return; const step = last === null ? 0 : Math.max(0, Math.min(1, time - last)); last = time; look(); clock = (clock + step) % 86400;
    const eye = ctx.camera.position, night = ctx.env.uniforms.uNight.value, now = new Set(); standing = [];
    const put = (key, kind, reg, pose) => { const c = craftFor(key, kind); now.add(key); c.wear(reg); c.put(pose, step, eye, night, time); standing.push({ c, pose }); if (pose.effort > 0.01) ctx.sound?.engine(`aircraft ${key}`, kind, pose.x, pose.y + 2, pose.z, pose.effort); };
    put('islander', 'islander', plan.islander.reg, plan.islander.pose);
    for (const [i, f] of plan.flights.entries()) { const pose = f.at(clock); if (!pose || (shown && (f.kind === shown.kind && (pose !== f.parked || f.stand === shown.stand)))) continue; put(i, f.kind, f.reg, pose); }
    if (shown) put('shown', shown.kind, shown.reg, shown.pose(shown.t));
    ctx.env.aloft = standing.reduce((d, { c }) => Math.min(d, c.group.position.distanceTo(eye) - 14), Infinity); // 14 m: to her wing tip or the end of her tail, and a little over
    for (const [key, c] of taken) if (!now.has(key)) { c.hide(); pool[c.kind].push(c); taken.delete(key); }
  };

  // One flight to watch, whatever the hour: her last kilometres in, a short stop, and out again. While it is shown no other of its kind moves. kind: 'twinotter' or 'helicopter'; null ends it.
  // Gives { long, reg, runway, from, to, set(t), pose(t), stage(t) }; whoever asked moves it on with set.
  const IN = { twinotter: 75, helicopter: 75 }, AWAY = 70, STOP = 15; // s: shown before she is down and after she is off, and how long her engines are still
  const show = (kind) => {
    shown = null; if (!kind || off) return null; look(); const wind = { speed: sea.conditions.wind?.speed ?? 0, from: sea.conditions.wind?.from ?? 225 };
    const day = plan.flights.some((f) => f.kind === kind) ? plan : planDay('2027-07-01', wind), f = day.flights.find((q) => q.kind === kind), { inward: a, outward: b } = f, parts = b.list.slice(0, -1).reduce((t, p) => t + p.seconds, 0), early = kind === 'twinotter' ? 50 : 15; // of standing with engines turning, left out
    const first = a.list[0], touch = kind === 'twinotter' ? first.at.find((p) => p.air === 0).t : a.seconds - 30, start = Math.max(0, touch - IN[kind]), still = a.seconds - start, leaves = still + STOP, moves = leaves + b.list[0].seconds - early, gone = leaves + parts - early + (kind === 'twinotter' ? b.list.at(-1).at.find((p) => p.air > 0).t : 0), long = Math.min(gone + AWAY, leaves + b.seconds - early);
    const pose = (t) => (t < still ? a.pose(start + t) : t < leaves ? f.parked : b.pose(Math.min(b.seconds, t - leaves + early)));
    shown = { kind, stand: f.stand, reg: f.reg, t: 0, pose };
    return { long, reg: f.reg, runway: day.runway, from: f.from, to: f.to, pose, set(t) { if (shown) shown.t = t; }, stage: (t) => (t < touch - start ? 'in' : t < still - 25 ? 'down' : t < moves ? 'standing' : t < gone ? 'leaving' : 'out') };
  };

  // Where the sharp shadow goes, and how wide, when the eye is by an aircraft near the ground; or null.
  const at = new THREE.Vector3(); const shade = (eye) => {
    let best = null, near = NEAR; for (const s of standing) { const d = s.c.group.position.distanceTo(eye); if (d < near && s.pose.y < LOW + 30) { near = d; best = s; } } if (!best) return null;
    let n = 0; at.set(0, 0, 0); for (const s of standing) if (s.c.group.position.distanceTo(best.c.group.position) < 52) { at.add(s.c.group.position); n++; } at.divideScalar(n); return { at, half: n > 1 ? 40 : 18 };
  };
  const named = () => [...taken.values()].map((c) => [c.group, `${NAMES[c.kind]} ${c.reg}`]);
  return { group, update, show, shade, named, get plan() { return plan; }, get clock() { return clock; }, set clock(t) { clock = t; }, settle: () => Promise.all([...taken.values()].map((c) => c.settle())) };
}
