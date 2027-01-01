// The birds: gulls on the quays, the roofs and the islands where they breed, oystercatchers and turnstones at the water's edge, shags on the rocks with their wings out, and gulls behind the boats.
// Which are where, how many and in what month is in birds-where.js; docs/birds.md says what was counted and what is judged. bird-flight.js flies them, bird-shapes.js and bird-look.js draw them.
//
// createBirds(ctx, heightAt) resolves to:
//   group                          for the caller to add to the scene; not with what stands still, as they move. No group in a scene, no birds worked out.
//   update(camera, dt, sea, time)  once a frame
//   near(x, z, reach)              those within reach of a place: [{ kind, x, y, z, doing }], doing one of stand, walk, sleep, dry, swim, fly. For sound.
//   all                            every bird there is at the moment, as it is worked with here
// When birds are put up, take off or feel like it, ctx.sound?.call(kind, x, y, z, loudness 0 to 1) is called, if there is one.
import * as THREE from 'three';
import { FAR, FINE, KINDS, MID } from './bird-shapes.js';
import { Flock } from './bird-look.js';
import { AIR, arc, beat, clamp, ease, lerp, spells, steer, through, turn } from './bird-flight.js';
import { dateFor } from './season.js';
import { ORDER, ROCKS, SHORES, TOWN, atRocks, atShore, atTown } from './birds-where.js';

const LIVE = 900, CAP = 40; // m, at detail 1, that a place has its birds from; the most at one place there
const CLOSE = 11, CLEAR = 60, ALIVE = 95; // m at detail 1: the finest model, the middle one, and as far as standing birds stir
// How near they let you come, m: on foot or flying about, and in a boat under way. Judged, but shags and oystercatchers are known to be the first to go.
const SHY = { herring: [2.2, 11], blackback: [6, 18], lesser: [5, 14], oystercatcher: [12, 26], shag: [9, 24], turnstone: [3.5, 9] };
const WASH = 0.34; // m over the tide that waves run up a beach, about, in a middling sea
const GULLS = new Set(['herring', 'lesser', 'blackback']), { sin, cos, atan2, hypot, min, max, abs, PI, floor, round } = Math;
const seeded = (n) => () => { n = (n + 0x6d2b79f5) | 0; let t = Math.imul(n ^ (n >>> 15), 1 | n); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
const hash = (s) => [...s].reduce((h, c) => Math.imul(h ^ c.charCodeAt(0), 16777619), 2166136261);

export async function createBirds(ctx, heightAt) {
  const group = new THREE.Group(), all = []; group.name = 'birds'; if (ctx.query?.get('birds') === '0') return { group, all, update() {}, near: () => [] };
  const baked = await fetch(`${import.meta.env?.BASE_URL ?? '/'}scenery/perches.json`).then((r) => { if (!r.ok) throw new Error(`perches.json: ${r.status}`); return r.json(); });
  const spots = (name, x, z) => { const a = baked.places[name] ?? [], out = []; for (let i = 0; i < a.length; i += 4) out.push({ x: x + a[i] / 20, z: z + a[i + 1] / 20, y: a[i + 2] / 100, flat: !!a[i + 3], by: null }); return out; };
  const places = [
    ...ROCKS.map((r) => ({ name: r[0], x: r[1], z: r[2], r: r[3], sort: 'rocks', counts: (m) => atRocks(r, m), spots: spots(r[0], r[1], r[2]) })), ...TOWN.map((r) => ({ name: r[0], x: r[1], z: r[2], r: r[3], sort: r[5], counts: (m) => atTown(r, m), spots: spots(r[0], r[1], r[2]) })),
    ...SHORES.map((r) => { const [x, z, dx, dz] = baked.shores[r[0]]; return { name: r[0], x, z, dx, dz, r: 70, sort: 'shore', counts: (m) => atShore(r, m), spots: [] }; }),
  ].map((p) => ({ ...p, top: p.spots.reduce((a, s) => max(a, s.y), 2), birds: [], live: false, rand: seeded(hash(p.name)), look: 0 }));

  const flocks = new Map(), flock = (kind, pose, level, still) => { const k = `${kind} ${pose} ${level} ${still}`; if (!flocks.has(k)) { const f = new Flock(kind, pose, level); f.still = still; f.mesh.matrixWorldAutoUpdate = false; group.add(f.mesh); flocks.set(k, f); } return flocks.get(k); };
  const W = { t: 0, tide: 0, wind: { x: 0, z: 0, speed: 0 }, night: false, month: 6, sea: null, cam: new THREE.Vector3(), was: null, fast: 0, hulls: [] }, rand = seeded(7), A = { x: 0, z: 0 };
  let frame = 0, stale = true, gone = false;
  const call = (b, loud) => ctx.sound?.call?.(b.kind, b.x, b.y, b.z, loud), water = (x, z) => (W.sea?.height && hypot(x - W.cam.x, z - W.cam.z) < 260 ? W.sea.height(x, z, W.time) : W.tide), floorAt = (x, z) => max(heightAt(x, z), W.tide);

  function born(kind, place, r = rand) {
    const gull = GULLS.has(kind), b = { kind, place, x: 0, y: 0, z: 0, h: r() * 2 * PI, v: 0, up: 0, bank: 0, phase: r() * 6.28, rate: 0.93 + r() * 0.14, flap: 0, bob: 0, spell: 0, beating: true, wing: [0.05, 0, 1, 0], body: [0, 0, 0, 0], tail: [0, 1, (gull || kind === 'shag') && r() < 0.16 ? 1 : 0, 0.93 + r() * 0.12],
      size: 0.95 + r() * 0.1, pitch: 0, roll: 0, mode: 'stand', doing: 'stand', until: 0, glance: 0, yaw: 0, nod: 0, spot: null, dry: false, at: new THREE.Matrix4(), under: 0, seen: false };
    all.push(b); place?.birds.push(b); return b;
  }
  const lose = (b) => { b.gone = true; gone = true; if (b.spot) b.spot.by = null; };
  const take = (b, s) => { if (b.spot) b.spot.by = null; b.spot = s; if (s) s.by = b; };

  // ---- places to stand
  // The water's edge at a beach, s m along it: how far down the slope from the place's middle.
  function edge(p, s) {
    const x = p.x - p.dz * s, z = p.z + p.dx * s, h = (u) => heightAt(x + p.dx * u, z + p.dz * u) - W.tide - WASH; let u = 0; const way = h(0) > 0 ? 3 : -3; for (let i = 0; i < 50; i++, u += way) if (h(u + way) > 0 !== way > 0) { let a = u, b = u + way; for (let k = 0; k < 7; k++) { const m = (a + b) / 2; if (h(m) > 0 === way > 0) a = m; else b = m; } return (a + b) / 2; }
    return null;
  }
  function shoreSpot(p, kind, r) {
    const high = W.tide > 1.3, gull = GULLS.has(kind); // with the beach gone under, waders sleep in a pack till it comes back
    for (let n = 0; n < 7; n++) {
      const s = high && !gull ? (p.pack ??= (r() - 0.5) * 70) + (r() - 0.5) * 9 : (r() - 0.5) * 130, u = edge(p, s); if (u === null) continue;
      const up = high && !gull ? 3.5 + r() * 4 : gull ? 1 + r() * 9 : kind === 'turnstone' ? r() * 3 : r() * r() * 9, x = p.x - p.dz * s + p.dx * (u - up), z = p.z + p.dx * s + p.dz * (u - up), y = heightAt(x, z); if (y < W.tide + WASH - 0.04 || y > W.tide + 4) continue;
      if (p.birds.every((o) => o.mode === 'fly' || hypot(o.x - x, o.z - z) > (high ? 0.45 : 1.2))) return { x, y, z, flat: true, shore: true, by: null };
    }
    return null;
  }
  function choose(p, kind, r = rand) {
    if (p.sort === 'shore') return shoreSpot(p, kind, r); let best = null, good = -1e9; const low = W.tide + (p.sort === 'rocks' ? 0.9 : 0.5);
    for (let n = min(p.spots.length, 14); n > 0; n--) {
      const s = p.spots[floor(r() * p.spots.length)]; if (s.by || s.y < low) continue;
      const v = r() * 2 + (kind === 'shag' ? -abs(s.y - W.tide - 3.5) * 0.5 : kind === 'turnstone' ? (s.flat ? 0 : 0.6) - s.y * 0.1 : kind === 'blackback' ? s.y * 0.15 : 0); if (v > good) { good = v; best = s; }
    }
    return best;
  }
  const facing = (b) => (W.wind.speed > 3.5 ? atan2(-W.wind.x, -W.wind.z) + (rand() - 0.5) * 0.9 : rand() * 2 * PI);

  function set(b, s) { // on its feet there, at once
    take(b, s); Object.assign(b, { x: s.x, y: s.y, z: s.z, mode: 'stand', h: facing(b), v: 0, up: 0, bank: 0, pitch: 0, roll: 0, home: s }); b.rest = W.t + 20 + rand() * 160; b.dry = false; idle(b, true); stale = true;
  }
  // What a standing bird does next.
  function idle(b, first = false) {
    const r = rand(), p = b.place, t = W.t, shore = b.spot?.shore, high = W.tide > 1.3; b.doing = 'stand'; b.nod = b.yaw = 0; b.until = t + 2 + rand() * 6; if (b.dry) { b.dry = false; stale = true; }
    if (b.kind === 'shag') { if ((first && r < 0.32 && !W.night) || (b.wet && b.wet > t)) { b.dry = true; b.doing = 'dry'; b.until = first ? t + 20 + rand() * 90 : b.wet; stale = true; return; } if (r < 0.4) { b.doing = 'preen'; b.until = t + 4 + rand() * 9; } else if (r < 0.5 || W.night) { b.doing = 'sleep'; b.until = t + 30 + rand() * 60; } return; }
    if (W.night || (high && shore && !GULLS.has(b.kind) && r < 0.85) || r < 0.1) { b.doing = 'sleep'; b.until = t + 25 + rand() * 70; stale = true; return; }
    if (r < 0.28) { b.doing = 'preen'; b.until = t + 3 + rand() * 8; return; }
    if (b.spot?.flat && r < (shore ? (GULLS.has(b.kind) ? 0.45 : 0.97) : b.kind === 'turnstone' ? 0.85 : 0.5)) { walk(b); return; }
    if (GULLS.has(b.kind) && !first && r > 0.965) { b.doing = 'call'; b.until = t + 3.2; b.since = t; call(b, 0.9); }
  }
  function walk(b) {
    const shore = b.spot.shore, far = shore ? 1 + rand() * 4 : 0.35 + rand() * 0.5, r = b.home; let tx, tz;
    for (let n = 0; n < 5; n++) { const a = shore ? b.h + (rand() - 0.5) * 2.4 : rand() * 2 * PI; tx = (shore ? b.x : r.x) + sin(a) * far; tz = (shore ? b.z : r.z) + cos(a) * far; if (!shore) break; const y = heightAt(tx, tz); if (y > W.tide + WASH - 0.06 && y < W.tide + 2.2) break; if (n === 4) return; b.h += 1.3; }
    Object.assign(b, { doing: 'walk', tx, tz, pace: b.kind === 'turnstone' ? 0.45 + rand() * 0.5 : 0.35 + rand() * 0.25, until: W.t + 14 });
  }

  // ---- going up, and coming down
  function off(b, plan, hasty = false) {
    const wind = W.wind, s = b.kind === 'shag' && b.place ? atan2(b.x - b.place.x, b.z - b.place.z) : b.h, h = wind.speed > 2.5 ? atan2(-wind.x, -wind.z) + clamp(turn(s - atan2(-wind.x, -wind.z)), -1, 1) : s, far = b.kind === 'shag' ? 15 : 10, low = b.mode === 'swim', v = max(4, AIR[b.kind].wheel * 0.8 - wind.speed * 0.6), dx = sin(h), dz = cos(h);
    const down = b.kind === 'shag' && !low ? -min(b.y - W.tide - 1.1, 2.5) : low ? (b.kind === 'shag' ? 0.8 : 2) : 3.2, x1 = b.x + dx * far, z1 = b.z + dz * far, ground = floorAt(x1, z1) + (b.kind === 'shag' ? 0.8 : 1.4);
    b.path = { t: 0, T: (2 * far) / (1.5 + v), a: [b.x, b.y, b.z], u: [dx * 1.5, b.kind === 'shag' && !low ? 0.4 : 2.4, dz * 1.5], b: [x1, max(b.y + down, ground), z1], w: [dx * v, 0.8, dz * v], h0: b.h, h1: b.h + turn(h - b.h), low }; take(b, null); b.mode = 'up'; b.doing = 'fly'; b.plan = plan; b.dry = false; b.wet = 0; b.flap = 1; b.phase = 1.2; stale = true; if (hasty || rand() < 0.3) call(b, hasty ? 1 : 0.5);
  }
  const wheel = (b, p, secs, x = p.x, z = p.z) => { const r = rand, far = p.r * 0.45; return { to: 'wheel', x: x + (r() - 0.5) * far, z: z + (r() - 0.5) * far, r: (b.kind === 'shag' ? 40 : 13) + r() * 24, way: r() < 0.5 ? -1 : 1, y: b.kind === 'shag' ? 1.5 : min(p.top, 25) + 5 + r() * r() * 26, until: W.t + secs }; };
  function home(b) { // pick somewhere and go and land
    const p = b.place, s = p && choose(p, b.kind); if (!s) { b.plan = b.plan?.to === 'wheel' ? { ...b.plan, until: W.t + 15 } : wheel(b, p ?? { x: b.x, z: b.z, r: 40, top: 5 }, 15); return; } take(b, s); b.plan = { to: 'land', s, since: W.t };
  }
  function land(b, x, y, z, wet) {
    const w = W.wind, D = hypot(x - b.x, y - b.y, z - b.z), gx = sin(b.h) * b.v + w.x, gz = cos(b.h) * b.v + w.z, g = hypot(gx, gz), h = b.plan.h, on = wet ? 1.6 : 0.5;
    b.path = { t: 0, T: clamp((1.9 * D) / (g + on), 0.9, 4.5), a: [b.x, b.y, b.z], u: [gx, b.up, gz], b: [x, y, z], w: [sin(h) * on, wet ? -0.15 : -0.5, cos(h) * on], h0: b.h, h1: b.h + turn(h - b.h), wet, bank: b.bank }; b.mode = 'down';
  }

  // ---- each way of being
  const go = { up(b, dt) {
    const p = b.path, k = min(1, (p.t += dt) / p.T); b.x = arc(p.a[0], p.u[0], p.b[0], p.w[0], p.T, k); b.y = arc(p.a[1], p.u[1], p.b[1], p.w[1], p.T, k); b.z = arc(p.a[2], p.u[2], p.b[2], p.w[2], p.T, k); b.h = lerp(p.h0, p.h1, ease(0, 0.45, k)); beat(b, dt, 1, 1.25);
    b.wing[2] = max(b.wing[2], 1 - ease(0, 0.14, k)); b.pitch = lerp(0.75, 0.12, ease(0, 0.8, k)); b.body[0] = b.pitch * 0.7; b.body[1] = 0; b.body[2] = lerp(0.3, 1.62, ease(0.1, 0.5, k)); b.body[3] = 0; b.tail[0] = 0.15 * (1 - k); b.tail[1] = lerp(1.5, 1, k); b.roll = 0;
    if (k === 1) { b.mode = 'fly'; b.h = turn(b.h); b.v = hypot(p.w[0] - W.wind.x, p.w[2] - W.wind.z); b.up = p.w[1]; b.bank = 0; }
  }, down(b, dt) {
    const p = b.path, k = min(1, (p.t += dt) / p.T); b.x = arc(p.a[0], p.u[0], p.b[0], p.w[0], p.T, k); b.y = arc(p.a[1], p.u[1], p.b[1], p.w[1], p.T, k); b.z = arc(p.a[2], p.u[2], p.b[2], p.w[2], p.T, k); b.h = lerp(p.h0, p.h1, ease(0, 0.7, k)); b.roll = -p.bank * (1 - ease(0, 0.4, k));
    const f = ease(0.45, 0.9, k); beat(b, dt, k > 0.62 ? 1 : b.kind === 'shag' || b.kind === 'oystercatcher' ? 0.8 : 0.1, 1 + 0.25 * f); b.pitch = lerp(0, 0.72, f); b.body[0] = 0.1 + b.pitch * 0.75; b.body[1] = 0; b.body[2] = lerp(1.62, p.wet ? -0.5 : 0.35, ease(0.3, 0.75, k)); b.body[3] = 0.06; b.tail[0] = 0.45 * f; b.tail[1] = 1 + 0.6 * f;
    if (k === 1) { b.h = turn(b.h); b.v = b.up = b.bank = b.roll = 0; b.t = 0; b.mode = 'fold'; b.wetly = p.wet; }
  }, fold(b, dt) { // the wings shut, on its feet or on the water
    b.t += dt / 0.4; const k = ease(0, 1, b.t), lean = b.wetly ? 0.05 : KINDS[b.kind].shag ? 0.85 : 0.1; b.wing[0] = lerp(0.5, 0.06, k); b.wing[1] = lerp(0.1, 0, k); b.wing[2] = k; b.wing[3] = 0; b.pitch = lerp(0.72, lean, k); b.body[0] = b.pitch * 0.7 + 0.25 * k; b.body[2] = b.wetly ? 1.4 : b.pitch; b.tail[0] = 0.45 * (1 - k); b.tail[1] = lerp(1.6, 1, k); b.bob = 0;
    if (b.wetly) b.y = water(b.x, b.z) + afloat(b); if (b.t < 1) return; b.pitch = 0; b.body.fill(0); b.tail[0] = 0; b.tail[1] = 1;
    if (b.wetly) { b.mode = b.doing = 'swim'; b.until = W.t + (b.stay ?? 12 + rand() * 40); b.next = W.t + 3 + rand() * 5; b.stay = null; return; }
    b.mode = 'stand'; b.home = b.spot; b.rest = W.t + 40 + rand() * 150; stale = true; if (b.kind === 'shag' && b.fished) { b.wet = W.t + 50 + rand() * 120; b.fished = false; } idle(b);
  }, swim(b, dt) {
    if (b.under > 0) { b.under -= dt; if (b.under <= 0) { b.under = 0; b.hidden = false; b.pitch = 0; b.next = W.t + 8 + rand() * 14; const a = rand() * 2 * PI, x = b.x + sin(a) * 9, z = b.z + cos(a) * 9; if (heightAt(x, z) < W.tide - 2) { b.x = x; b.z = z; b.h = a; } } else if (!b.hidden) { b.diving += dt; b.pitch = -1.3 * ease(0, 0.45, b.diving); b.y = water(b.x, b.z) + afloat(b) + 0.16 * sin(min(1, b.diving / 0.4) * PI) - ease(0.3, 0.8, b.diving) * 0.9; b.x += sin(b.h) * dt * 0.7; b.z += cos(b.h) * dt * 0.7; b.hidden = b.diving > 0.8; } return; }
    const drift = 0.02; b.h = turn(b.h + sin(W.t * 0.21 + b.phase) * 0.12 * dt); const v = 0.22 + 0.14 * sin(W.t * 0.3 + b.phase); b.x += (sin(b.h) * v + W.wind.x * drift) * dt; b.z += (cos(b.h) * v + W.wind.z * drift) * dt; b.y = water(b.x, b.z) + afloat(b); b.pitch = 0; b.roll = 0;
    b.body[0] = 0; b.body[2] = 1.5; glance(b, dt); if (b.peck) b.body[0] = max(0, sin(W.t * 4 + b.phase)) ** 3 * 0.9; if (heightAt(b.x, b.z) > W.tide - 0.6) { b.until = 0; }
    if (b.kind === 'shag' && W.t > b.next && W.t < b.until) { b.under = 18 + rand() * 22; b.diving = 0; b.fished = true; } // dives of half a minute or so
    if (W.t > b.until) { b.peck = false; off(b, b.boat ? { to: 'follow' } : b.kind === 'shag' ? { to: 'back' } : wheel(b, b.place ?? { x: b.x, z: b.z, r: 50, top: 4 }, 10 + rand() * 20)); }
  }, stand(b, dt) {
    const k = KINDS[b.kind], t = W.t; b.pitch = 0; b.wing[0] = 0.05; b.wing[1] = 0; b.wing[2] = 1; b.wing[3] = 0; b.body[2] = 0; b.body[3] = 0; b.tail[0] = b.tail[1] = 0; b.tail[1] = 1; if (b.spot.shore && t > (b.felt ?? 0)) { b.felt = t + 0.7; b.spot.y = heightAt(b.x, b.z); } b.y = b.spot.y; // finer ground comes in as the eye does
    if (b.dry) { const s = sin(t * 1.1 + b.phase) * 0.03 + sin(t * 7 + b.phase) * (sin(t * 0.37 + b.phase) > 0.75 ? 0.06 : 0.004); b.wing[0] = s; b.wing[1] = s * 1.5; b.wing[2] = 0; glance(b, dt); return; }
    if (b.doing === 'walk') {
      const dx = b.tx - b.x, dz = b.tz - b.z, d = hypot(dx, dz), e = turn(atan2(dx, dz) - b.h); b.h = turn(b.h + clamp(e, -4 * dt, 4 * dt)); const v = abs(e) < 0.7 ? b.pace : 0.06, leg = k.stand * 0.8, A = 0.42; b.x += sin(b.h) * v * dt; b.z += cos(b.h) * v * dt; b.step = (b.step ?? 0) + (PI * v * dt) / (2 * leg * sin(A)); b.body[3] = sin(b.step) * A;
      if (b.spot.shore) { b.y = b.spot.y = heightAt(b.x, b.z); b.spot.x = b.x; b.spot.z = b.z; } const waders = !GULLS.has(b.kind); b.body[0] = lerp(b.body[0], waders ? 0.5 + 0.12 * sin(b.step * 2) : 0.08 + 0.1 * abs(sin(b.step)), min(1, dt * 8)); b.body[1] *= 1 - min(1, dt * 8);
      if (d < 0.12 || t > b.until) { if (waders || rand() < 0.3) { b.doing = 'feed'; b.since = t; b.until = t + 0.8 + rand() * 2.6; } else idle(b); } return;
    }
    if (b.doing === 'feed') { const s = (t - b.since) * (b.kind === 'turnstone' ? 9 : 6); b.body[0] = 1.0 + 0.22 * max(0, sin(s)); b.body[1] = 0.15 * sin(s * 0.31 + b.phase); b.pitch = -0.16; if (t > b.until) { if (rand() < 0.7) walk(b); if (b.doing === 'feed') idle(b); } return; }
    if (b.doing === 'sleep') { const q = min(1, dt * 2.5), side = b.rate > 1 ? 1 : -1; b.body[0] = lerp(b.body[0], 0.25, q); b.body[1] = lerp(b.body[1], 2.5 * side, q); }
    else if (b.doing === 'preen') { const q = min(1, dt * 5), s = t * 1.3 + b.phase, side = sin(t * 0.4 + b.phase) > 0 ? 1 : -1; b.body[0] = lerp(b.body[0], 0.75 + 0.18 * sin(s * 5), q); b.body[1] = lerp(b.body[1], side * (1.6 + 0.35 * sin(s)), q); }
    else if (b.doing === 'call') { const s = t - b.since; b.body[0] = lerp(b.body[0], s < 0.8 ? 0.95 : -0.75 + 0.1 * sin(s * 20), min(1, dt * 7)); b.body[1] *= 0.9; }
    else glance(b, dt);
    if (t > b.until) idle(b);
  }, fly(b, dt) {
    const p = b.plan, a = AIR[b.kind], w = W.wind; let v = a.wheel, climb = 0, dx, dz, most = 0.75; const level = (y, k = 0.5) => clamp((y - b.y) * k, -2.5, 1.6);
    if (p.to === 'back') { home(b); return go.fly(b, dt); }
    if (p.to === 'wheel') {
      const ox = b.x - p.x, oz = b.z - p.z, d = hypot(ox, oz) || 1, e = clamp((d - p.r) / 12, -1, 1), s = (1 - abs(e) * 0.8) * p.way; dx = (oz / d) * s - (ox / d) * e; dz = (-ox / d) * s - (oz / d) * e; climb = level(p.y); p.x += w.x * 0.05 * dt; p.z += w.z * 0.05 * dt; if (W.t > p.until && (b.place || b.boat)) { if (b.boat) b.plan = { to: 'follow' }; else home(b); }
    } else if (p.to === 'land') {
      const s = p.s, into = w.speed > 2 ? atan2(-w.x, -w.z) : atan2(s.x - b.x, s.z - b.z); p.h ??= into; if (w.speed <= 2 && hypot(s.x - b.x, s.z - b.z) > 30) p.h = into; const late = W.t - p.since > 25, gx = s.x - sin(p.h) * 15 - b.x, gz = s.z - cos(p.h) * 15 - b.z, d = hypot(gx, gz), sx = s.x - b.x, sz = s.z - b.z, D = hypot(sx, sz), e = abs(turn(atan2(sx, sz) - b.h)), y = s.y + (b.kind === 'shag' ? 0.4 : 3.5);
      const clear = b.kind === 'shag' && D > 60 ? W.tide + 1 : y; climb = clamp((clear - b.y) / max(0.6, d / 9), -4, 2.5); v = lerp(a.wheel * 0.85, d > 90 ? a.cruise : a.wheel, ease(15, 60, d)); dx = gx / (d || 1); dz = gz / (d || 1); most = 0.95; if (s.y < W.tide + 0.05 && !p.wet) { home(b); return; }
      if (D < 26 && D > 5 && abs(b.y - y) < 5 && (d < 6 || (e < 0.75 && (d < 14 || late)) || (late && e < 1.3))) { if (abs(turn(b.h - p.h)) > 1 && late) p.h = b.h; land(b, s.x, p.wet ? W.tide + afloat(b) : s.y + KINDS[b.kind].stand * b.size, s.z, p.wet); return; }
      if (W.t - p.since > 70) { home(b); b.plan.since = W.t; }
    } else if (p.to === 'pass') { dx = p.dx; dz = p.dz; v = a.cruise; if (W.t > (b.look ?? 0)) { b.look = W.t + 0.3; const q = 12; p.low = max(floorAt(b.x, b.z), floorAt(b.x + dx * q, b.z + dz * q), floorAt(b.x + dx * q * 3, b.z + dz * q * 3)); } climb = clamp((p.low + p.y - b.y) * 0.9, -2, 3); if (p.gull && W.night) climb = 0; }
    else if (p.to === 'follow') {
      const s = b.boat; if (!s || s.lost) { b.plan = { to: 'pass', dx: sin(b.h), dz: cos(b.h), y: 9, low: 0, gull: true }; b.boat = null; return; }
      const fx = sin(s.heading), fz = cos(s.heading), q = W.t * 0.13 + b.phase, back = 5 + s.length * 0.5 + b.aft * (0.75 + 0.25 * sin(q * 1.7)), side = b.side * (0.8 + 0.4 * sin(q)) + sin(q * 2.3 + b.rate * 9) * 2, X = s.x - fx * back - fz * side, Z = s.z - fz * back + fx * side, Y = W.tide + b.high * (1 + 0.25 * sin(q * 1.3)), bx = s.vx, bz = s.vz, rx = w.x - bx, rz = w.z - bz;
      climb = level(Y, 0.7); const gx = X - b.x, gz = Z - b.z, d = hypot(gx, gz);
      if (d > 70) { dx = gx / d; dz = gz / d; v = a.cruise + hypot(bx, bz) * 0.3; }
      else if (hypot(rx, rz) > 6) { // enough air coming at them to hang in, going along with her
        const k = min(1, 5 / (d || 1)) * 0.55, ux = bx + gx * k - w.x, uz = bz + gz * k - w.z, l = hypot(ux, uz), c = clamp(l, 6, 17) / (l || 1); steer(b, dt, ux * c, uz * c, climb, w, 0.6); pose(b, dt, climb, hypot(rx, rz)); return;
      } else { const e = clamp((d - b.ring) / 8, -1, 1), t = (1 - abs(e) * 0.8) * b.way; const mx = (-gz / (d || 1)) * t + (gx / (d || 1)) * e, mz = (gx / (d || 1)) * t + (gz / (d || 1)) * e; through(mx, mz, a.wheel * 0.9, { x: rx, z: rz }, A); steer(b, dt, A.x, A.z, climb, w, 0.9); pose(b, dt, climb, w.speed); if (s.working && W.t > b.hungry && d < b.ring * 1.5) { b.hungry = W.t + 12 + rand() * 45; const h = atan2(-w.x, -w.z); b.plan = { to: 'land', wet: true, h: w.speed > 2 ? h : b.h, since: W.t, s: { x: s.x - fx * (4 + rand() * 10) - fz * (rand() - 0.5) * 14, z: s.z - fz * (4 + rand() * 10) + fx * (rand() - 0.5) * 14, y: W.tide } }; b.stay = 4 + rand() * 12; b.peck = true; if (rand() < 0.6) call(b, 1); } return; }
    }
    if (p.to !== 'pass' && W.t > (b.look ?? 0)) { b.look = W.t + 0.25; b.low = max(floorAt(b.x, b.z), floorAt(b.x + sin(b.h) * 9, b.z + cos(b.h) * 9)); } if (b.y < (b.low ?? -9) + 1 && p.to !== 'pass' && !(p.to === 'land' && p.wet)) climb = max(climb, 2);
    through(dx, dz, v, w, A); steer(b, dt, A.x, A.z, climb, w, most); pose(b, dt, climb, w.speed);
  } };
  const pose = (b, dt, climb, wind) => { beat(b, dt, b.place === null && b.kind === 'oystercatcher' ? 0.9 : spells(b, W.t, climb, wind, rand)); b.pitch = clamp(b.up / max(5, b.v), -0.5, 0.5) * 0.8 + 0.05; b.roll = -b.bank; b.body[0] = b.pitch * 0.6; b.body[1] = clamp(b.bank * 0.5, -0.5, 0.5) + (b.doing === 'fly' && GULLS.has(b.kind) ? 0.25 * sin(W.t * 0.7 + b.rate * 50) : 0); b.body[2] = 1.62; b.body[3] = 0; b.tail[0] = abs(b.bank) * 0.15; b.tail[1] = 1 + abs(b.bank) * 0.5; };
  const afloat = (b) => (b.kind === 'shag' ? -0.005 : KINDS[b.kind].girth * 0.3) * b.size;
  function glance(b, dt) { if (W.t > b.glance) { b.glance = W.t + 0.5 + rand() * 2.8; b.yaw = (rand() - 0.5) * 2.2; b.nod = (rand() - 0.5) * 0.24; } const q = 1 - Math.exp(-dt * 13); b.body[0] += (b.nod - b.body[0]) * q; b.body[1] += (b.yaw - b.body[1]) * q; }

  // ---- a place comes to life, and goes quiet
  function wake(p) {
    p.live = true; p.rand = seeded(hash(p.name) + W.month); const n = p.counts(W.month), sum = n.reduce((a, c) => a + c, 0), most = round(CAP * ctx.detail.finer ** 1.6), k = min(1, most / max(1, sum)), near = hypot(p.x - W.cam.x, p.z - W.cam.z);
    ORDER.forEach((kind, i) => { let m = n[i] * k; m = floor(m) + (p.rand() < m - floor(m) ? 1 : 0); for (let j = 0; j < m; j++) {
      const b = born(kind, p, p.rand), flying = !W.night && GULLS.has(kind) && p.rand() < p.air; if (flying || (p.sort === 'quay' && kind === 'herring' && p.rand() < 0.25 && float(b, p))) { if (b.mode === 'swim') continue; const w = wheel(b, p, 10 + rand() * 60), a = rand() * 2 * PI; Object.assign(b, { mode: 'fly', doing: 'fly', plan: w, x: w.x + sin(a) * w.r, z: w.z + cos(a) * w.r, y: w.y + (rand() - 0.5) * 4, h: a + (w.way * PI) / 2, v: AIR[kind].wheel, flap: 0 }); continue; }
      const s = choose(p, kind, p.rand); if (s) set(b, s); else lose(b);
    } });
  }
  function float(b, p) { for (let i = 0; i < 6; i++) { const a = p.rand() * 2 * PI, r = p.r * (0.4 + p.rand() * 0.8), x = p.x + sin(a) * r, z = p.z + cos(a) * r; if (heightAt(x, z) < W.tide - 1.2) { Object.assign(b, { x, z, y: W.tide, mode: 'swim', doing: 'swim', until: W.t + 30 + rand() * 200, next: 1e9, wing: [0.05, 0, 1, 0] }); return true; } } return false; }
  const sleepy = (p) => { p.live = false; for (const b of p.birds) lose(b); p.birds = []; };
  // Now and then one goes up, or off to fish, so that at any time about as many are flying as should be.
  function stir(p) {
    if (W.night) return; let up = 0, gulls = 0; for (const b of p.birds) if (GULLS.has(b.kind)) { gulls++; if (b.mode !== 'stand' && b.mode !== 'swim') up++; }
    const b = p.birds[floor(rand() * p.birds.length)]; if (!b || b.mode !== 'stand' || W.t < b.rest) return;
    if (GULLS.has(b.kind)) { if (up < gulls * p.air || rand() < 0.1) off(b, rand() < 0.75 ? wheel(b, p, 18 + rand() * 70) : { to: 'back' }); }
    else if (b.kind === 'shag') { if (b.dry || rand() > 0.35) return; for (let i = 0; i < 6; i++) { const a = atan2(b.x - p.x, b.z - p.z) + (rand() - 0.5) * 2, r = 70 + rand() * 130, x = b.x + sin(a) * r, z = b.z + cos(a) * r; if (heightAt(x, z) < W.tide - 3) { off(b, { to: 'land', wet: true, since: W.t, s: { x, z, y: W.tide } }); b.stay = 50 + rand() * 90; return; } } }
    else if (rand() < 0.25) off(b, { to: 'back' });
  }
  function scare(b, x, z) { off(b, b.kind === 'shag' || !GULLS.has(b.kind) ? { to: 'back' } : wheel(b, b.place, 12 + rand() * 25), true); if (hypot(b.x - x, b.z - z) < 40) b.path.h1 = b.path.h0 + turn(atan2(b.x - x, b.z - z) * 0.5 + b.path.h1 * 0.5 - b.path.h0); }

  // ---- behind the boats, and going by
  const ships = new Map();
  function boats() {
    const t = ctx.traffic?.(), seen = new Set(), list = []; W.hulls.length = 0;
    const add = (o, key, heading, speed, length, want, working) => { const { x, z } = o.position; if (speed > 0.5) W.hulls.push({ x, z, r: length * 0.4 }); if (want <= 0 || W.night || hypot(x - W.cam.x, z - W.cam.z) > 700) return; list.push([key, { ref: o, x, z, heading, speed, length, want, working }]); };
    for (const h of [...(t?.race?.boats?.map((b) => b.hull) ?? []), ...(t?.following ?? [])]) if (h?.position) add(h, h, 0, hypot(h.velocity?.x ?? 0, h.velocity?.z ?? 0), 10, 0, false);
    for (const h of t?.launches ?? []) { const s = hypot(h.velocity?.x ?? 0, h.velocity?.z ?? 0) || abs(h.speed ?? 0); add(h, h, h.heading ?? 0, s, h.length ?? 12, s > 2 && heightAt(h.position.x, h.position.z) < -2 ? 2 : 0, false); }
    if (t?.ship?.position) { const h = t.ship; add(h, h, h.heading ?? 0, abs(h.speed ?? 0), 60, abs(h.speed ?? 0) > 1.5 ? 6 : 0, false); }
    for (const s of ctx.underWay?.boats ?? []) { const working = s.doing === 'hauling' || s.doing === 'shooting'; add(s, s.id, s.heading, abs(s.speed), s.length, s.kind !== 'fishing' || s.doing === 'moored' ? 0 : working ? 16 : 5, working); }
    for (const [key, s] of list) { seen.add(key); const o = ships.get(key) ?? {}; Object.assign(o, s, { vx: sin(s.heading) * s.speed, vz: cos(s.heading) * s.speed, lost: false }); if (!ships.has(key)) ships.set(key, o); }
    for (const [key, s] of ships) if (!seen.has(key)) { s.lost = true; ships.delete(key); }
    for (const s of ships.values()) { const want = round(s.want * ctx.detail.finer ** 0.9), first = s.fresh === undefined; s.fresh = W.t; let has = 0; for (const b of all) if (b.boat === s) has++; if (has > want) { const b = all.find((o) => o.boat === s && o.mode === 'fly'); if (b) { b.boat = null; b.plan = { to: 'pass', dx: sin(b.h), dz: cos(b.h), y: 9, low: 0, gull: true }; } } if (has >= want || (!first && rand() > 0.5)) continue; for (let i = first ? want - has : 1; i > 0; i--) join(s, first); }
  }
  function join(s, first) { // they come from behind her; those with her when she comes in sight are there already
    const kind = rand() < 0.68 ? 'herring' : rand() < 0.55 && W.month > 1 && W.month < 9 ? 'lesser' : 'blackback', b = born(kind, null), a = s.heading + PI + (rand() - 0.5) * 1.6, r = first ? 8 + rand() * 25 : 260 + rand() * 120; Object.assign(b, { boat: s, x: s.x + sin(a) * r, z: s.z + cos(a) * r, h: s.heading, v: 9, mode: 'fly', doing: 'fly', plan: { to: 'follow' }, aft: rand() * 12, side: (rand() - 0.5) * 16, high: 3 + rand() * rand() * 11, ring: 7 + rand() * 9, way: rand() < 0.5 ? 1 : -1, hungry: W.t + rand() * 20 }); b.y = W.tide + b.high;
  }
  let passing = 0, cry = 0;
  function pass() {
    if (W.night || passing >= round(3 * ctx.detail.finer ** 0.7)) return; const r = rand(), kind = r < 0.4 ? 'herring' : r < 0.5 ? 'lesser' : r < 0.62 ? 'blackback' : r < 0.86 ? 'shag' : 'oystercatcher'; if (kind === 'lesser' && (W.month < 2 || W.month > 8)) return;
    const a = rand() * 2 * PI, off = (rand() - 0.5) * 180, dx = sin(a), dz = cos(a), x = W.cam.x - dx * 300 - dz * off, z = W.cam.z - dz * 300 + dx * off, low = kind === 'shag' || kind === 'oystercatcher'; if (abs(W.cam.y - floorAt(W.cam.x, W.cam.z)) > 150) return;
    let sea = 0; for (let i = 0; i <= 12; i++) { const h = heightAt(x + dx * 50 * i, z + dz * 50 * i); if (h < W.tide - 0.3) sea++; } if (low && sea < 13) return; if (!low && !sea && rand() < 0.7) return;
    const many = kind === 'oystercatcher' ? 2 + floor(rand() * 3) : kind === 'shag' && rand() < 0.3 ? 3 : 1, y = kind === 'shag' ? 0.9 + rand() * 0.8 : kind === 'oystercatcher' ? 2 + rand() * 3 : 7 + rand() * rand() * 30;
    for (let i = 0; i < many; i++) { const b = born(kind, null); Object.assign(b, { x: x - dx * i * 2.2 + dz * (i % 2) * 1.6, z: z - dz * i * 2.2 - dx * (i % 2) * 1.6, h: a, v: AIR[kind].cruise, mode: 'fly', doing: 'fly', passing: true, plan: { to: 'pass', dx, dz, y: y + (rand() - 0.5) * 0.5, low: floorAt(x, z) } }); b.y = b.plan.low + b.plan.y; passing++; } if (kind === 'oystercatcher') call(all.at(-1), 0.9);
  }

  // ---- the picture
  const E = new THREE.Euler(0, 0, 0, 'YXZ'), S = new THREE.Vector3(), frustum = new THREE.Frustum(), ball = new THREE.Sphere(), M = new THREE.Matrix4();
  function draw(b, still) {
    const d = hypot(b.x - W.cam.x, b.y - W.cam.y, b.z - W.cam.z) / ctx.detail.finer, level = d < CLOSE ? FINE : d < CLEAR ? MID : FAR, k = KINDS[b.kind], swims = b.mode === 'swim', standing = b.mode === 'stand' || swims, lie = swims && k.shag ? 0.72 : 0; // a shag on the water lies along it, head up
    E.set(-b.pitch + lie, b.h, b.roll); b.at.makeRotationFromEuler(E); S.setScalar(b.size); b.at.scale(S); b.at.setPosition(b.x, b.y + (b.mode === 'stand' ? k.stand * b.size : b.bob), b.z); let body = b.body; if (lie) { body = lay; body[0] = b.body[0] - 0.62; body[1] = b.body[1]; body[2] = 0.75; }
    flock(b.kind, b.dry ? 'dry' : standing ? 'stand' : 'fly', level, still).add(b.at, b.wing, body, b.tail);
  }
  const lay = [0, 0, 0, 0];

  function update(camera, dt, sea, time) {
    if (!group.parent || !sea) return; frame++; W.t += dt; W.time = time; W.sea = sea; camera.updateMatrixWorld(); const was = W.was ??= W.cam.clone().setFromMatrixPosition(camera.matrixWorld); W.cam.setFromMatrixPosition(camera.matrixWorld); const moved = was.distanceTo(W.cam); W.fast = dt > 0 ? moved / dt : 0; was.copy(W.cam); if (moved > 30) stale = true;
    const c = sea.conditions, w = ctx.env.wind; W.tide = c?.tide?.level ?? 0; W.night = ctx.env.uniforms.uNight.value > 0.45; W.wind.speed = min(15, (w?.speed ?? 4) * 0.8); W.wind.x = (w?.x ?? 0) * W.wind.speed; W.wind.z = (w?.z ?? 0) * W.wind.speed; const day = dateFor(ctx, sea), month = day ? +`${day}`.slice(5, 7) - 1 : 6; // by the same date as the plants
    if (month !== W.month) { W.month = month; for (const p of places) if (p.live) sleepy(p); }
    const reach = LIVE * clamp(ctx.detail.finer, 0.6, 1.4);
    for (let i = frame === 1 || moved > 30 ? 0 : frame % 8; i < places.length; i += frame === 1 || moved > 30 ? 1 : 8) { const p = places[i], d = hypot(p.x - W.cam.x, p.z - W.cam.z) - p.r; p.air ??= p.sort === 'rocks' ? 0.2 : p.sort === 'shore' ? 0.06 : 0.3; if (!p.live && d < reach) { wake(p); stale = true; } else if (p.live && d > reach * 1.15) { sleepy(p); stale = true; } else if (p.live && W.t > p.look && p.birds.length) { p.look = W.t + 1.2 + rand() * 1.6; stir(p); } }
    for (const s of ships.values()) { s.x = s.ref.position.x; s.z = s.ref.position.z; } if (frame % 16 === 1) { boats(); for (const b of all) if (b.mode === 'stand' && b.place && W.hulls.length) for (const h of W.hulls) if (hypot(h.x - b.x, h.z - b.z) < SHY[b.kind][1] * (b.place.sort === 'quay' ? 0.3 : 1) + h.r && rand() < 0.5) { scare(b, h.x, h.z); break; } } if (frame % 40 === 7) pass(); if (W.t > cry && all.length) { const b = all[floor(rand() * all.length)], flies = b.mode === 'fly'; cry = W.t + 0.25; if (!W.night && !b.hidden && hypot(b.x - W.cam.x, b.z - W.cam.z) < 260 && rand() < (b.kind === 'shag' ? 0.005 : flies ? 0.3 : 0.05)) { call(b, 0.4 + rand() * 0.5); cry += 1 + rand() * 4; } } // now and then one gives voice
    const alive = ALIVE * ctx.detail.finer, redo = stale || frame % 20 === 0; stale = false; frustum.setFromProjectionMatrix(M.multiplyMatrices(camera.projectionMatrix, camera.matrixWorldInverse)); for (const f of flocks.values()) if (!f.still || redo) f.begin();
    for (let i = 0, n = all.length; i < n; i++) { // those born or gone meanwhile wait for the next frame
      const b = all[i]; if (b.gone) continue; const d = hypot(b.x - W.cam.x, b.y - W.cam.y, b.z - W.cam.z), stands = b.mode === 'stand';
      if (stands && b.near !== (d < alive) && redo) { b.near = d < alive; } const stir = !stands || b.near;
      if (stir) { go[b.mode](b, dt); if (stands && W.fast > 0.3 && W.fast < 90 && d < SHY[b.kind][0] && b.mode === 'stand') scare(b, W.cam.x, W.cam.z); } else if (redo) { if (W.t > b.until) idle(b); go.stand(b, min(1, W.t - (b.stood ?? W.t))); b.stood = W.t; }
      if (stands && (b.near || redo) && b.mode === 'stand' && b.spot.y < W.tide + (b.spot.shore ? WASH - 0.1 : 0.02)) { if (b.spot.shore) { b.h = atan2(-b.place.dx, -b.place.dz); b.tx = b.x - b.place.dx * 3; b.tz = b.z - b.place.dz * 3; b.doing = 'walk'; b.pace = 0.8; b.until = W.t + 8; if (b.spot.y < W.tide + 0.05) off(b, { to: 'back' }); } else off(b, { to: 'back' }); }
      if ((b.passing && hypot(b.x - W.cam.x, b.z - W.cam.z) > 420) || (!b.place && !b.boat && !b.passing && d > 400)) { lose(b); continue; } if (b.hidden) continue;
      if (b.mode === 'stand' && !b.near) { if (redo) draw(b, true); continue; } ball.center.set(b.x, b.y, b.z); ball.radius = 1.2; if (frustum.intersectsSphere(ball) || d < 30) draw(b, false); // near ones throw shadows into view
    }
    for (const f of flocks.values()) if (!f.still || redo) f.end();
    if (gone) { gone = false; let j = 0; passing = 0; for (const b of all) if (!b.gone) { all[j++] = b; if (b.passing) passing++; } else if (b.place) b.place.birds = b.place.birds.filter((o) => o !== b); all.length = j; }
  }
  const near = (x, z, reach) => all.filter((b) => !b.hidden && hypot(b.x - x, b.z - z) < reach).map((b) => ({ kind: b.kind, x: b.x, y: b.y, z: b.z, doing: b.mode === 'swim' ? 'swim' : b.mode === 'stand' ? (b.dry ? 'dry' : b.doing === 'sleep' || b.doing === 'walk' ? b.doing : 'stand') : 'fly' }));
  return { group, all, places, update, near };
}
