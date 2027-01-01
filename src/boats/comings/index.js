// The boats that come and go: visiting yachts that leave their buoys in St Mary's Pool and New Grimsby Sound, sail away and are followed by others coming in, and a fishing boat that hauls her pots and goes home.
// The boats on their moorings are scenery/harbour.js's. One that goes out is lent to this (b.out) until she is back. Where they go and when: plan.js. What is known and what is made up: docs/comings.md.
//
// createComings(ctx, sea, { harbour, heightAt }) -> { group, begin({ year, racing }), update(dt, t, camera, others), hulls, boats }
//   begin: who is out at the start. In a race nobody crosses its water.   others: hulls they give way to, { position, speed }.
//   ctx.underWay.boats, for anything that follows a boat, as gulls do: { id, name, kind: 'yacht' or 'fishing', position, heading, speed, length, doing }.
//     doing: 'leaving', 'sailing', 'motoring', 'mooring'; the fishing boat's are 'steaming', 'hauling', 'shooting'.
// ?comings=off, or to begin with: leave, arrive, sail, haul, shoot; &comingsat= so many seconds along.
import * as THREE from 'three';
import { wrap } from '../../app/grid.js';
import { lying } from '../../scenery/moorings.js';
import { Risers } from '../../scenery/risers.js';
import { VISITORS, MOORING } from '../../scenery/lifeboat.js';
import { mirror } from '../../scenery/close.js';
import { BUOY } from '../ambulance/calls.js';
import { KNOT, QUAY } from '../scillonians/passage.js';
import { Motion } from '../scillonians/traffic.js';
import { FISHING, draw } from './fleet.js';
import { arriving, gate, leaving, passageOf, water, work } from './plan.js';
import { felt, trim } from './sails.js';
import { DEEPS, STRINGS, WAYS } from './ways.gen.js';

const FIRST = 1970; // as the moored boats
const MOST = 14, KEEP = 5; // m/s of wind in which nobody sets out (a near gale); how many yachts are under way at once, at most
const EVERY = [70, 170]; // s from one setting out, or coming in, to the next
const ENOUGH = 2600, FAR = 5000; // m from the harbour's mouth at which a yacht that nobody is looking at has gone, or comes from; m from the eye beyond which she is not missed anyway
const STEAM = 6.5 * KNOT, REST = [240, 600]; // the fishing boat's speed; s she lies at home between trips
const { clamp, lerp, smoothstep } = THREE.MathUtils;

export function createComings(ctx, sea, { harbour, heightAt }) {
  const group = new THREE.Group(), asked = ctx.query.get('comings'), shot = ctx.query.has('shot'); group.name = 'boats under way'; let seed = shot ? 5 : Math.floor(Math.random() * 1e9);
  const luck = () => { seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0; return seed / 2 ** 32; }, between = ([a, b]) => a + (b - a) * luck(), pick = (l) => l[Math.floor(luck() * l.length)];
  const { fisher } = harbour, goers = [...harbour.boats.filter((b) => b.goes), ...(fisher ? [fisher] : [])], crafts = new Map(), out = [], hulls = [], seen = (ctx.underWay = { boats: [] }); // crafts: by boat, kept once made. out: those under way
  let on = false, racing = false, next = 0, last = null, turnOf = 0, job = null; const frustum = new THREE.Frustum(), sight = new THREE.Matrix4(), ball = new THREE.Sphere(), turn = new THREE.Euler(0, 0, 0, 'YXZ'), q = new THREE.Quaternion(), p = {};
  const placeOf = (b) => b.harbour.id, fishes = (b) => b === fisher, windFrom = () => Math.PI - (sea.conditions.wind.from * Math.PI) / 180, draughtOf = (b) => (fishes(b) ? 1 : 1.75 * b.size);

  const craft = async (b) => {
    let c = crafts.get(b); if (c) return c; c = { b, state: 'home', clock: 0, way: 1 }; crafts.set(b, c); Object.assign(c, await draw(b, ctx.env, ctx.year)); group.add(c.group);
    c.beam = b.long * (fishes(b) ? 0.37 : 0.33); c.hull = { boat: { id: `under way ${goers.indexOf(b)}`, name: fishes(b) ? b.boat.name : 'a visiting yacht' }, position: c.group.position, quaternion: c.group.quaternion, velocity: new THREE.Vector3(), length: b.long, beam: c.beam, draught: b.draught, heading: 0, yawRate: 0, speed: 0 };
    c.told = { id: c.hull.boat.id, name: c.hull.boat.name, kind: fishes(b) ? 'fishing' : 'yacht', position: c.group.position, heading: 0, speed: 0, length: b.long, doing: 'leaving' }; c.rig = { main: 0, jib: 0, boom: 0, clew: 0, cover: 1, heel: 0 }; return c;
  };
  const enter = (c, state, table, clock = 0) => { Object.assign(c, { state, table, clock, berth: undefined }); if (!out.includes(c)) { out.push(c); hulls.push(c.hull); seen.boats.push(c.told); sea.addWake(c.hull); c.motion = new Motion({ length: c.b.long, beam: c.beam }, [2.2, 3.2]); c.first = true; c.b.out = true; c.way = 1; table.at(clock, p); c.group.position.set(p.x, sea.conditions.tide.level, p.z); c.hull.heading = c.told.heading = p.heading; } };
  const gone = (c) => { for (const [l, x] of [[out, c], [hulls, c.hull], [seen.boats, c.told]]) { const i = l.indexOf(x); if (i >= 0) l.splice(i, 1); } sea.removeWake(c.hull); c.group.visible = false; c.state = 'away'; c.hull.speed = c.told.speed = 0; if (job?.c === c) job = null; };

  // --- who is in the way in a harbour
  const around = (b, t) => {
    const wind = sea.conditions.wind, list = [], add = (o) => { const h = harbour.lie(o, t, wind); for (const k of [-0.36, 0, 0.36]) list.push({ ...lying(o.x, o.z, o.back - k * o.long, h), r: o.long * 0.17 + 0.35 + 0.1 * o.back * 0.5 }); list.push({ x: o.x, z: o.z, r: 0.8 }); }; // a little more room for her sheering meanwhile
    for (const o of [...harbour.boats, ...harbour.launches()]) { if (o === b || o.harbour !== b.harbour) continue; if (!o.out && harbour.there(o)) add(o); else list.push({ x: o.x, z: o.z, r: 0.8 }); }
    if (placeOf(b) === 'mary') { for (const v of VISITORS) for (const k of [0, 0.25, 0.5, 0.75, 1]) list.push({ x: v.x - Math.cos(v.turn) * v.long * k, z: v.z - Math.sin(v.turn) * v.long * k, r: 3 }); for (let k = 0; k <= 1; k += 0.1) list.push({ x: lerp(QUAY.root.x, QUAY.head.x, k), z: lerp(QUAY.root.z, QUAY.head.z, k), r: 22 }); list.push({ x: MOORING.x, z: MOORING.z, r: 22 }, { x: BUOY.x, z: BUOY.z, r: 17 }); }
    return list;
  };
  const lieOf = (b, t) => { const h = harbour.lie(b, t, sea.conditions.wind); return { ...lying(b.x, b.z, b.back, h), h }; };
  const breath = () => new Promise((r) => { setTimeout(r, shot ? 0 : 8); });
  const plan = async (c, t, from) => { const { b } = c, lie = lieOf(b, t), mouth = gate(placeOf(b)), g = water({ heightAt, level: sea.conditions.tide.level, draught: draughtOf(b), others: around(b, t), from: from ?? lie, to: from ? lie : mouth }); const tries = from ? arriving({ from, lie, long: b.long, beam: c.beam, g }) : leaving({ lie, long: b.long, beam: c.beam, gate: mouth, g }); for (;;) { const { done, value } = tries.next(); if (done) return value; await breath(); } };

  // --- the ways at sea
  const clear = (pts) => { const { course } = ctx; if (!racing || !course) return true; for (let i = 0; i + 1 < pts.length; i++) { const [a, b] = [pts[i], pts[i + 1]], n = Math.ceil(Math.hypot(a[0] - b[0], a[1] - b[1]) / 60); for (let k = 0; k <= n; k++) if (course.project(a[0] + ((b[0] - a[0]) * k) / n, a[1] + ((b[1] - a[1]) * k) / n).d < 190) return false; } return true; };
  const wayOf = (b) => { const { tide } = sea.conditions, l = Object.keys(WAYS).filter((k) => k.startsWith(`${placeOf(b)} `) && DEEPS[k] + tide.level > draughtOf(b) + 0.8 && clear(WAYS[k])); return l.length ? WAYS[pick(l)] : null; };
  const voyage = (c, pts, from, home) => passageOf({ pts: home ? [...pts].reverse() : pts, from, long: c.b.long, wind: sea.conditions.wind, home });
  const asIs = () => ({ x: p.x, z: p.z, h: p.heading, v: Math.max(0.2, p.speed) });
  const fair = () => sea.conditions.wind.speed < MOST && ctx.env.uniforms.uNight.value < 0.4 && ctx.year >= FIRST;

  const setOut = async (b, t) => { if (b.out || !harbour.there(b)) return false; const c = await craft(b); if (b.out) return false; c.route = fishes(b) ? null : wayOf(b); if (!c.route && !fishes(b)) return false; const table = await plan(c, t, null); if (!table || b.out || !on) return false; c.rig.main = c.rig.jib = 0; c.rig.cover = 1; enter(c, 'leaving', table); return true; };
  // One that comes in from the sea, `short` of the harbour's mouth in metres. Hidden till nobody would see her appear, unless it is the start.
  const comeIn = async (b, short, start, camera) => {
    if (!b || !harbour.there(b)) return false; const c = await craft(b); if (out.includes(c)) return false; c.route = wayOf(b); if (!c.route) return false; const table = voyage(c, c.route, null, true), clock = table.when(Math.max(0, table.long - short)); table.at(clock, p);
    if (!start && camera && visible(p.x, p.z, camera)) return false; if (b.guest) b.hull.copy(pick(goers.filter((o) => !fishes(o)).map((o) => o.first ??= o.hull.clone()))); enter(c, 'coming', table, clock); c.ready = true; return true;
  };
  const sailOut = async (b, past) => { if (!b || !harbour.there(b)) return false; const c = await craft(b); c.route = wayOf(b); if (!c.route) return false; const table = voyage(c, c.route, null, false); enter(c, 'going', table, table.when(past)); c.ready = true; return true; };
  const visible = (x, z, camera) => { const d = Math.hypot(x - camera.position.x, z - camera.position.z); if (d > FAR) return false; if (d < 900) return true; ball.center.set(x, 4, z); ball.radius = 25; return frustum.intersectsSphere(ball); };

  // --- the fishing boat
  const grounds = () => STRINGS.map((s, i) => ({ ...s, i })).filter((s) => clear([s.at, s.to]));
  const toWork = (c, s, from) => { c.string = s; enter(c, 'working', work({ from, at: s.at, to: s.to, hauler: [FISHING.hauler[0], FISHING.hauler[2]], aft: -FISHING.over[2] })); job = { c, s }; };
  const steam = (c, pts, from, home) => passageOf({ pts, from, long: c.b.long, wind: null, top: STEAM, home, turn: 30 });

  const begin = async ({ year, racing: r = false }) => {
    for (const c of [...out]) gone(c); for (const b of goers) b.out = false; job = null; last = null; racing = r; on = false; if (asked === 'off' || year < FIRST) { floats.visible = false; return; }
    const guests = goers.filter((b) => b.guest), others = goers.filter((b) => !b.guest && !fishes(b)); guests.forEach((b, i) => { b.out = i % 3 === 2; }); // two in three of the buoys that visitors use are taken to begin with
    const at = +(ctx.query.get('comingsat') ?? 0), calm = fair() || !!asked;
    if (calm && fisher) { const l = grounds(), s = racing ? l[0] : asked ? l[0] : pick(l); if (s) { const c = await craft(fisher), u = [s.to[0] - s.at[0], s.to[1] - s.at[1]], n = Math.hypot(...u); toWork(c, s, { x: s.at[0] - (u[0] / n) * 80, z: s.at[1] - (u[1] / n) * 80, h: Math.atan2(u[0], u[1]), v: 2 }); c.clock = asked === 'haul' ? 70 + at : asked === 'shoot' ? c.table.pots.at(-1).shot - 25 + at : 40 + luck() * 260; c.ready = true; } }
    if (calm) { // some are on their way already
      if (asked === 'sail') await sailOut(guests[2], 900 + at); await comeIn(guests.find((b) => b.out), asked === 'arrive' ? 1 : 420 + 500 * luck(), true); await sailOut(guests.filter((b) => b.out)[1], 700 + 900 * luck()); await comeIn(guests.filter((b) => b.out)[2], 2300, true); if (others.length) await sailOut(pick(others), 300 + 1400 * luck());
    }
    next = asked === 'leave' ? 0 : 20 + 50 * luck(); turnOf = 0; on = true; floats.visible = true; if (asked && at && asked === 'arrive') out.find((c) => c.state === 'coming').skip = at;
  };

  // --- the buoys at the ends of each string, which are there whether she is or not
  const floats = new THREE.InstancedMesh(new THREE.LatheGeometry([[0, -0.2], [0.13, -0.16], [0.2, -0.04], [0.2, 0.06], [0.14, 0.17], [0.05, 0.23], [0.04, 0.3], [0, 0.3]].map(([a, b]) => new THREE.Vector2(a, b)), 16), mirror(new THREE.MeshStandardMaterial({ roughness: 0.45 }), ctx.env), STRINGS.length * 2), ropes = new Risers(STRINGS.length * 2, heightAt, (m) => mirror(m, ctx.env)), m4 = new THREE.Matrix4(), top = new THREE.Vector3(), size = new THREE.Vector3(), lean = new THREE.Quaternion(), s0 = {};
  floats.frustumCulled = false; floats.visible = false; STRINGS.forEach((_, i) => [0, 1].forEach((k) => floats.setColorAt(i * 2 + k, new THREE.Color(k ? 0xe0621a : 0xe06a86)))); group.add(floats, ropes.group);
  const mark = (t, camera) => {
    const level = sea.conditions.tide.level, a = windFrom(); ropes.begin(camera.position, ctx.detail?.finer ?? 1, t);
    STRINGS.forEach((s, i) => [s.at, s.to].forEach(([x, z], k) => {
      const d = Math.hypot(camera.position.x - x, camera.position.z - z), e = job?.s.i === i ? job.c.table.buoys?.[k] : null, aboard = e && job.c.clock > e[0] && job.c.clock < e[1]; if (aboard || d > 900) { floats.setMatrixAt(i * 2 + k, m4.makeScale(0, 0, 0)); return; }
      if (d < 250) sea.sample(x, z, t, s0); const near = d < 250; top.set(x, near ? s0.y : level, z); lean.setFromUnitVectors(THREE.Object3D.DEFAULT_UP, size.set(near ? s0.nx : 0, 1, near ? s0.nz : 0).normalize()); floats.setMatrixAt(i * 2 + k, m4.compose(top, lean, size.setScalar(1.15))); top.y -= 0.18; ropes.add(top, x, z, Math.sin(a), Math.cos(a), level, 0.012);
    })); floats.instanceMatrix.needsUpdate = true; ropes.end();
  };

  // --- one boat's next step
  // Coming in, she looks for her way through the moorings a little before she is at the mouth, as it may take some finding. c.berth: the way, or null if there is none.
  const look = (c, t) => { if (c.berth !== undefined) return; c.berth = 'asked'; const e = c.table.at(c.table.ends, {}), table = c.table; plan(c, t, { x: e.x, z: e.z, h: e.heading, v: Math.max(0.2, e.speed) }).then((w) => { if (c.table === table) c.berth = w; }, (e) => { console.error('no way in:', e); c.berth = null; }); };
  const onward = (c, t) => { // she has come to the end of what she was doing
    const { b } = c, f = asIs();
    if (fishes(b)) {
      if (c.state === 'leaving') { const s = pick(grounds()); if (!s) return enter(c, 'working', steam(c, [...STRINGS[0].way], f, false)); c.string = s; const w = s.way.slice(0, -1), u = [s.to[0] - s.at[0], s.to[1] - s.at[1]], n = Math.hypot(...u); return enter(c, 'going', steam(c, [...w, [s.at[0] - (u[0] / n) * 75, s.at[1] - (u[1] / n) * 75]], f, false)); }
      if (c.state === 'going') return toWork(c, c.string, f);
      if (c.state === 'working') { if (racing) return toWork(c, c.string, f); job = null; return enter(c, 'coming', steam(c, [[f.x, f.z], ...[...c.string.way].slice(0, -1).reverse()], f, true)); }
    }
    if (c.state === 'leaving') return enter(c, 'going', voyage(c, c.route, f, false));
    if (c.state === 'going') return gone(c);
    if (c.state === 'coming') { const { table } = c; if (c.berth === undefined || c.berth === 'asked') { c.clock = table.ends; look(c, t); return; } const in_ = c.berth; c.berth = undefined; if (in_) return enter(c, 'mooring', in_, c.skip ?? 0); if (fishes(b)) return enter(c, 'coming', steam(c, [[f.x, f.z], [150, -1330], [345, -1215]], f, true)); return enter(c, 'going', voyage(c, c.route, f, false)); } // no room today: away again
    if (c.state === 'mooring') { b.out = false; harbour.come(b, { p: c.group.position, q: c.group.quaternion }, t); gone(c); c.state = 'home'; c.until = t + between(REST); }
  };
  const GIVES = (c, others) => { // is there anybody close ahead of her?
    const v = Math.max(1, c.hull.speed), x = c.hull.position.x + Math.sin(c.hull.heading) * (c.b.long * 0.5 + v * 8), z = c.hull.position.z + Math.cos(c.hull.heading) * (c.b.long * 0.5 + v * 8), me = out.indexOf(c);
    for (const o of others) { const big = (o.length ?? 10) > 30; if (o.speed > (big ? 0.3 : 1) && Math.hypot(o.position.x - x, o.position.z - z) < (big ? 110 : 20 + v * 6)) return true; }
    return out.some((o, i) => o !== c && (i < me || o.hull.speed < 0.5) && Math.hypot(o.hull.position.x - x, o.hull.position.z - z) < 14 + v * 2);
  };
  const splash = (c) => (x, z, hard) => { if (c.far > 300) return; const h = c.hull.heading, k = c.b.size ?? 1, a = Math.sin(h), b = Math.cos(h); sea.splash({ x: c.hull.position.x + (x * b + z * a) * k, z: c.hull.position.z + (z * b - x * a) * k, vx: c.hull.velocity.x, vz: c.hull.velocity.z, strength: 0.7 * hard }); };

  const move = (c, step, t, camera, others) => {
    const { b, hull: h, rig, told } = c; c.way += clamp((GIVES(c, others) ? 0.05 : 1) - c.way, -step / 5, step / 9); c.clock += step * c.way; c.table.at(Math.min(c.clock, c.table.ends), p); if (c.clock >= c.table.ends) { onward(c, t); if (!out.includes(c)) return; c.table.at(c.clock, p); }
    if (c.state === 'coming' && c.table.ends - c.clock < 15) look(c, t);
    const speed = p.speed * c.way, far = (c.far = Math.hypot(camera.position.x - p.x, camera.position.y, camera.position.z - p.z)), wind = sea.conditions.wind, finer = ctx.detail?.finer ?? 1;
    if (!fishes(b) && (c.state === 'going' || c.state === 'coming')) { const m = gate(placeOf(b)); if (c.state === 'going' && Math.hypot(p.x - m.x, p.z - m.z) > ENOUGH && !visible(p.x, p.z, camera)) return gone(c); }
    // her sails: set at sea where the wind serves, the mainsail alone while she motors into it
    if (c.sails) {
      const off = wrap(windFrom() - p.heading), w = felt(off, wind.speed * 0.85, speed), a = Math.abs(w.angle), at = c.table.sail, up = at && c.clock > at[0] && c.clock < at[1] && wind.speed > 2.6, draws = up && Math.abs(off) > 0.72, reef = 1 - 0.3 * smoothstep(wind.speed, 9, 13), ease = (k, to, seconds) => { rig[k] = c.ready ? to : rig[k] + clamp(to - rig[k], -step / seconds, step / seconds); };
      ease('main', up ? reef : 0, 40); ease('jib', draws ? 1 - 0.55 * smoothstep(wind.speed, 8, 13) : 0, 14); if (rig.main > 0) rig.cover = 0; else if (c.state === 'mooring' && c.clock > c.table.ends - 20) rig.cover = 1; const set = trim(w.angle), idle = rig.main < 0.03;
      ease('boom', idle ? 0 : set.boom, 5); ease('clew', set.jib, 4); ease('heel', Math.sign(w.angle) * 0.34 * Math.min(1.1, (w.speed / 10) ** 1.5) * Math.sin(Math.min(a, 2.6)) ** 1.2 * (rig.main * 0.55 + rig.jib * 0.45), 6); c.drive = draws && rig.main > 0.5 ? 0 : c.state === 'leaving' || c.state === 'mooring' ? 0.2 + 0.1 * Math.min(1, speed) : 0.5;
      const shake = idle ? 0 : clamp((0.5 - a) * 4, 0, 1); if (far < 2500) c.sails.set({ ...rig, shake, t: far < 400 ? t : 0 });
    } else c.drive = c.state === 'working' ? 0.22 : clamp(speed / STEAM, 0.1, 0.7);
    c.ready = false; c.group.visible = far < 9000;
    // how she sits on the water: in full near to, by its height alone far off
    let y, pitch = 0, roll = 0; if (far < 500 * finer) { p.speed = speed; c.motion.step(step, sea, t, p, c.first); c.first = false; y = c.motion.heave.x; pitch = c.motion.pitch.x; roll = c.motion.roll.x; } else { y = far < 2500 ? lerp(sea.conditions.tide.level, sea.height(p.x, p.z, t), 0.6) : sea.conditions.tide.level; c.first = true; }
    const bed = heightAt(p.x, p.z) + b.draught * 0.9; c.group.position.set(p.x, Math.max(y, bed), p.z); c.group.quaternion.setFromEuler(turn.set(pitch, p.heading, roll + rig.heel));
    // let go of, or taken up by, her mooring bit by bit
    const held = c.state === 'leaving' ? 1 - smoothstep(c.clock, 0.5, 5) : c.state === 'mooring' ? smoothstep(c.clock, c.table.ends - 16, c.table.ends - 1) : 0; if (held > 0) { const r = harbour.rides(b, sea, t); c.group.position.lerp(r.p, held); c.group.quaternion.slerp(r.q, held); }
    h.velocity.set(p.vx * c.way, 0, p.vz * c.way); h.heading = p.heading; h.yawRate = p.yawRate * c.way; h.speed = speed; told.heading = p.heading; told.speed = speed;
    told.doing = c.state === 'working' ? (c.clock < c.table.buoys[1][0] ? 'hauling' : 'shooting') : c.state === 'leaving' || c.state === 'mooring' ? c.state : fishes(b) ? 'steaming' : c.drive ? 'motoring' : 'sailing';
    c.gear?.show(c.state === 'working' ? c.table : null, c.clock, Math.max(0, speed), splash(c)); c.show(far, finer);
    if (c.drive) ctx.sound?.engine(told.id, fishes(b) ? 'fishing' : 'launch', c.group.position.x, c.group.position.y, c.group.position.z, c.drive);
  };

  let busy = false;
  const update = (dt, t, camera, others = []) => {
    if (!on) return; const step = last === null ? 0 : clamp(t - last, 0, 1); last = t; camera.updateMatrixWorld(); frustum.setFromProjectionMatrix(sight.multiplyMatrices(camera.projectionMatrix, camera.matrixWorldInverse));
    for (const c of [...out]) move(c, step, t, camera, others); mark(t, camera);
    next -= step; if (next > 0 || busy || !(fair() || asked)) return; next = between(EVERY); if (racing) return;
    busy = true; (async () => { // somebody sets out, or comes in, by turns; the busier harbour for visitors more often
      const yachts = out.filter((c) => !fishes(c.b)).length, home = crafts.get(fisher); if (fisher && !fisher.out && home?.state === 'home' && t > (home.until ?? 0) && await setOut(fisher, t)) return;
      if (yachts >= KEEP && asked !== 'leave') { next = 30; return; } const l = goers.filter((b) => !fishes(b) && (b.guest || luck() < 0.5)), leaving = turnOf++ % 2 === 0, tries = l.filter((b) => !!b.out !== leaving).sort(() => luck() - 0.5).slice(0, 4); for (const b of tries) if (leaving ? await setOut(b, t) : await comeIn(b, ENOUGH - 300 + 500 * luck(), false, camera)) return; next = 15;
    })().catch((e) => console.error('boats that come and go:', e)).finally(() => { busy = false; });
  };
  return { group, begin, update, hulls, get boats() { return out; }, goers, plan: async (b, t, from) => plan(await craft(b), t, from) };
}
