// Cows and a few horses in the fields, and grey seals on the outer rocks. What is known and what is judged: docs/animals.md. How they look and bend: animal-body.js; what they do: herds.js and seals.js; where: made/herds.gen.js.
//
// createAnimals(ctx, heightAt) gives { group, stands, update(camera, dt, sea, time, day), settle(camera), shade(camera, otherwise), all() }. group goes in the scene by itself, as what is in it moves; stands, unseen shapes
// for the land's shadow maps, goes with what stands still. ?animals=0 leaves them out. Nothing is fetched, and nobody thinks, until the eye comes within SEEN.
import * as THREE from 'three';
import { createKind } from './animal-body.js';
import { Herd } from './herds.js';
import { Colony } from './seals.js';
import { HERDS, SEALS } from './made/herds.gen.js';

const SEEN = 1500, REACH = [8, 26, 85]; // m at detail 1: how far off one is drawn, and each of the fuller levels
const FOCUS = 46; // m: near enough for the small sharp shadow map
const HEARD = 450; // m

const C = (hex) => new THREE.Color(hex).toArray(), { clamp } = THREE.MathUtils, mix = (a, b, t) => C(`#${new THREE.Color(a).lerp(new THREE.Color(b), t).getHexString()}`);
// { size, paint, pattern, other, own: [wet, how dark the muzzle is, udder drawn up (a horse: a blaze), nothing yet] }. Patterns are in animal-body.js.
export const COATS = {
  ruby: (i, r) => ({ size: 0.97 + 0.08 * r(), paint: mix('#4f271b', '#683723', r()), pattern: 0, other: C('#9a7453'), own: [0, 0.12, 0.45, 0] }),
  dexter: (i, r) => ({ size: 0.78 + 0.05 * r(), paint: r() < 0.8 ? mix('#1d1815', '#2b221c', r()) : mix('#4a2012', '#5c2b17', r()), pattern: 0, other: C('#2c211a'), own: [0, 0.95, 0.4, 0] }),
  house: (i, r) => ({ size: 0.93, paint: mix('#a77a4b', '#8f6238', i % 2), pattern: 1, other: C('#3a2519'), own: [0, 1, 0, 0] }),
  troytown: (i, r) => (i % 2 ? { size: 0.99 + 0.03 * r(), paint: mix('#6b3522', '#7d452e', r()), pattern: 2, other: C('#e4dccd'), own: [0, 0.1, 0, 0] } : { size: 0.91 + 0.03 * r(), paint: mix('#b08355', '#8d6138', r()), pattern: 1, other: C('#3a2519'), own: [0, 1, 0, 0] }),
  young: (i, r) => ({ size: 0.80 + 0.09 * r(), paint: r() < 0.6 ? mix('#6c2f1a', '#84492a', r()) : mix('#8d6138', '#5d3c24', r()), pattern: r() < 0.6 ? 0 : 1, other: C('#3a2519'), own: [0, 0.5, 1, 0] }),
  tresco: (i, r) => { const q = r(), size = 0.97 + 0.11 * r(); return q < 0.62 ? { size, paint: mix('#82522f', '#a47146', r()), pattern: 0, other: C('#a87d50'), own: [0, 0.05, 0.5, 0] } : q < 0.78 ? { size, paint: mix('#5c2c1b', '#74402a', r()), pattern: 3, other: C('#e6ddcd'), own: [0, 0, 0.5, 0] } : q < 0.9 ? { size, paint: mix('#8a5632', '#a4744a', r()), pattern: 0, other: C('#b08a62'), own: [0, 0, 0.5, 0] } : { size, paint: mix('#4f271b', '#613423', r()), pattern: 0, other: C('#a57c56'), own: [0, 0.1, 0.5, 0] }; },
  horse: (i, r) => { const size = 0.86 + 0.16 * r(), blaze = r() < 0.4 ? 1 : 0; return [{ size, paint: mix('#5e3219', '#71401f', r()), pattern: 1, other: C('#14100e'), own: [0, 1, blaze, 0] }, { size, paint: mix('#7c3f1c', '#94512a', r()), pattern: 0, other: mix('#8a4a22', '#b57f4c', r()), own: [0, 0.3, blaze, 0] }, { size, paint: mix('#a9a59e', '#c4c0b8', r()), pattern: 2, other: C('#56524f'), own: [0, 0.9, 0, 0] }, { size: size * 0.95, paint: mix('#3a2013', '#6a391e', r()), pattern: 3, other: C('#d9d3c8'), own: [0, 0.5, 0, 0] }, { size, paint: mix('#3a2116', '#472a1a', r()), pattern: 1, other: C('#120f0d'), own: [0, 1, blaze, 0] }][i % 5]; },
  // A bull is bigger and dark, with a few pale marks; a cow greyer above, pale below and blotched with black
  seal: (i, r) => (r() < 0.3 ? { size: 1.13 + 0.14 * r(), paint: mix('#2b2721', '#47423a', r()), pattern: 1, other: C('#6b6455'), own: [1, 1, 0, 0] } : { size: 0.88 + 0.16 * r(), paint: mix('#77736b', '#97907f', r()), pattern: 0, other: mix('#b9b2a1', '#cfc6b2', r()), own: [1, 1, 0, 0] }),
};

// The same numbers each time for one place, so that a herd does not change its looks between visits
const steady = (seed) => { let a = (seed * 2654435761) >>> 0; return () => { a = (a + 0x6d2b79f5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; };
// Which herds are out in this month, 1 to 12
export const out = (herd, month) => !herd.months || herd.months.includes(month);

export function createAnimals(ctx, heightAt) {
  const group = new THREE.Group(), stands = new THREE.Group(), { query, env } = ctx; group.name = 'animals'; stands.name = 'animals, their shadows'; if (query?.get('animals') === '0') return { group, stands, update() {}, settle: async () => {}, shade: (_, p) => p, all: () => [] };
  const phone = globalThis.matchMedia?.('(pointer: coarse)').matches, still = query?.has('shot'), luck = still ? steady(7) : Math.random, kinds = {}, asked = {};
  const sites = [...HERDS.map((h, i) => ({ h, i, kind: h.kind, x: h.x + h.w, z: h.z + h.h, r: Math.hypot(h.w, h.h) })), ...SEALS.map((h, i) => ({ h, i: 100 + i, kind: 'seal', x: h.x, z: h.z, r: h.r }))];
  const room = { cow: 0, horse: 0, seal: 0 }; for (const s of sites) { s.first = room[s.kind]; room[s.kind] += s.kind === 'seal' ? s.h.spots.length + s.h.swim.length : s.h.n; }
  const want = (name) => (asked[name] ??= createKind(name, room[name], env, { lite: phone }).then((k) => { kinds[name] = k; group.add(...k.levels); stands.add(k.stand); }, (e) => console.warn(`animals: no ${name}`, e)));
  let frame = 0, month = null, focus = null, stirs = 0; const eye = new THREE.Vector3(), way = new THREE.Vector3(), lists = {}, aim = new THREE.Vector3(), sight = new THREE.Matrix4(), view = new THREE.Frustum(), ball = new THREE.Sphere();
  const fill = (s, kind, level) => {
    const coats = steady(s.i * 31 + 5), coat = (i) => COATS[s.kind === 'seal' ? 'seal' : s.h.coat](i, coats); s.group = s.kind === 'seal' ? new Colony(s.h, kind, heightAt, luck, coat, level) : new Herd(s.h, kind, heightAt, luck, coat);
    s.group.all.forEach((a, k) => { a.row = s.first + k; a.owed = 0; a.fresh = true; kind.rows[a.row] = a; kind.colour(a.row, a.paint, a.pattern, a.other, coats(), a.own); });
  };
  const here = [];
  const update = (camera, dt, sea, time, day) => { // day: the date the islands are shown on
    if (!group.parent) return; // the photo map does without them
    const finer = ctx.detail?.finer ?? 1, level = sea?.conditions?.tide?.level ?? env.uniforms.uTide?.value ?? 0, date = day ?? sea?.conditions?.date, now = date ? +String(date).slice(5, 7) || new Date(date).getMonth() + 1 : 6, night = env.uniforms.uNight?.value ?? 0; eye.copy(camera.position); frame++;
    if (now !== month) { month = now; for (const s of sites) if (s.kind !== 'seal') s.away = !out(s.h, month); }
    sight.multiplyMatrices(camera.projectionMatrix, camera.matrixWorldInverse); view.setFromProjectionMatrix(sight);
    for (const k of Object.values(kinds)) { lists[k.name] ??= [[], [], [], [], []]; for (const l of lists[k.name]) l.length = 0; }
    here.length = 0; let boats = null, moved = false; const top = (x, z) => sea?.height?.(x, z, time) ?? level;
    for (const s of sites) {
      const gap = Math.hypot(s.x - eye.x, s.z - eye.z) - s.r; if (gap > SEEN * Math.max(1, finer) || s.away) { if (gap > SEEN * 1.3 * Math.max(1, finer)) s.group = null; continue; }
      const kind = kinds[s.kind]; if (!kind) { want(s.kind); continue; } if (!s.group) fill(s, kind, level);
      if (s.kind === 'seal' && frame % 20 === s.i % 20 && ctx.traffic) { boats ??= afloat(ctx); s.boats = boats.filter((b) => Math.hypot(b.x - s.x, b.z - s.z) < s.r + 250); }
      const list = lists[s.kind];
      for (const a of s.group.all) {
        const d = Math.hypot(a.x - eye.x, a.y - eye.y, a.z - eye.z), l = d < REACH[0] * finer ? 0 : d < REACH[1] * finer ? 1 : d < REACH[2] * finer ? 2 : 3, every = l < 2 ? 1 : l === 2 ? 2 : d < 400 * finer ? 6 : 20; a.d = d; a.owed += dt;
        if (a.fresh || (frame + a.row) % every === 0) {
          const t = Math.min(a.owed, 1); a.owed = 0; const e = { x: eye.x, z: eye.z, d };
          if (s.kind === 'seal') { let boat = null; for (const b of s.boats ?? []) { const q = Math.hypot(b.x - a.x, b.z - a.z); if (!boat || q < boat.d) boat = { x: b.x, z: b.z, d: q }; } if (!a.fresh || t) for (let left = t; left > 0; left -= 0.1) a.step(Math.min(left, 0.1), { eye: e, boat, level, top }); kind.wet(a.row, a.wet); }
          else { for (let left = t; left > 0; left -= 0.1) a.step(Math.min(left, 0.1), e, night); if (d < 400 * finer && (still || (a.felt = (a.felt ?? 0) + t) > 1.5)) { a.felt = 0; a.feel(true); } } // the ground gets finer as the eye comes near
          if (!a.hide) kind.place(a.row, a.bones()); a.fresh = false;
        }
        if (a.hide) continue; here.push(a); a.of = s.kind;
        const quiet = s.kind === 'seal' ? a.does === 'lie' : a.speed < 0.5; // one that is on its way anywhere has no place in a map that is seldom drawn
        if (quiet) { list[4].push(a.row); if (d < 170 && (!a.stood || (a.x - a.stood[0]) ** 2 + (a.z - a.stood[1]) ** 2 > 0.06 || Math.abs((a.down ?? 0) - a.stood[2]) > 0.3)) { moved = true; if (frame - stirs > (phone ? 300 : 45)) a.stood = [a.x, a.z, a.down ?? 0]; } } else if (a.stood) { a.stood = null; moved = true; }
        ball.center.set(a.x, a.y + a.tall, a.z); ball.radius = a.r; if (d < 45 || view.intersectsSphere(ball)) list[l].push(a.row);
      }
      if (gap < HEARD && ctx.sound && (s.group.call -= dt) < 0) speak(s, gap);
    }
    for (const k of Object.values(kinds)) { k.levels.forEach((m, l) => k.list(m, lists[k.name][l])); k.list(k.stand, lists[k.name][4]); k.begun(); }
    if (moved && frame - stirs > (phone ? 300 : 45)) { stirs = frame; env.shade?.stirred?.(); }
  };
  // One of them calls now and then, with its head up
  const speak = (s, gap) => {
    const g = s.group; g.call = s.kind === 'seal' ? 12 + 50 * luck() : 40 + 140 * luck(); const all = g.all.filter((a) => !a.hide && (s.kind === 'seal' ? a.does === 'lie' : a.does !== 'graze')), a = all[Math.floor(luck() * all.length)]; if (!a) return; if (s.kind === 'seal') { a.up = true; a.left = 5; }
    if (s.kind !== 'horse') a.moo = 0; ctx.sound.call?.(s.kind, a.x, a.y + a.tall, a.z);
  };
  return {
    group, stands, update, all: () => here,
    settle: async (camera) => { await Promise.all([...new Set(sites.filter((s) => Math.hypot(s.x - camera.position.x, s.z - camera.position.z) - s.r < SEEN).map((s) => s.kind))].map(want)); },
    // Where the small sharp shadow map should be: round the nearest animal in front of the eye, if that is nearer than what it would be round otherwise
    shade(camera, otherwise) {
      if (!here.length) return otherwise; camera.getWorldDirection(way); let best = null, least = Math.min(FOCUS, otherwise === camera.position ? FOCUS : camera.position.distanceTo(otherwise));
      for (const a of here) { if (a.d > FOCUS) continue; const ahead = ((a.x - eye.x) * way.x + (a.y - eye.y) * way.y + (a.z - eye.z) * way.z) / (a.d || 1), d = a.d * (ahead > 0.75 ? 1 : 2.5) * (a === focus ? 0.8 : 1); if (d < least) { least = d; best = a; } }
      focus = best; if (!best) return otherwise; const k = clamp(best.d * 0.2, 0, 6); return aim.set(best.x + way.x * k, best.y, best.z + way.z * k);
    },
  };
}
// The boats about: what a seal minds
function afloat(ctx) { const t = ctx.traffic(); if (!t) return []; return [...(t.race?.boats ?? []).map((b) => b.hull), ...t.launches, t.ship].filter((h) => h?.position).map((h) => ({ x: h.position.x, z: h.position.z })); }
