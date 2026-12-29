// Kayakers off the campsite beach on St Martin's. Four kayaks live there. Each visit some of them are out: they set off from the water's edge, paddle round the bay together and
// come back, or cross to Tean and leave the boats on the sand there for a while; the rest lie drawn up on the sand. Who paddles what changes from one trip to the next. With the tide out there is no water to paddle in, so all four are on the sand.
// Where things come from and what is judged: docs/kayakers.md. Models: tools/close/kayaks.py. The people: paddler.js.
//
// createKayakers(ctx, heightAt) resolves to { group, update(camera, dt, sea, time), settle(camera), shade(camera, otherwise) }.
import * as THREE from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import { MeshoptDecoder } from 'three/addons/libs/meshopt_decoder.module.js';
import { mirror } from './close.js';
import { dress } from './people-look.js';
import { Paddler, paddleMesh } from './paddler.js';
import FIT from './kayaks-fit.js';

const FROM = 2003; // the newest of the four boats came out in 2002
const SEEN = 1500, REACH = 45, MID = 0.9, FINE = 1.3; // m: drawn to, and the fuller models at detail 1; the least detail that gets each of those
const FACE = 14; // m, at detail 1: the full people, from nearer than this
const DEEP = 0.3; // m of water a route needs: they draw 0.14
// The two beaches: a place at the top of each, and the way down it (a unit vector). And the water they keep to: the bay, or all the way to the west end of Tean, round outside the moorings in the Sound
export const BEACH = { x: 1984, z: -5950, dx: 0, dz: 1 }, TEAN = { x: 540, z: -6396, dx: 0.923, dz: 0.385 };
const BAY = { x0: 1690, x1: 2210, z0: -5964, z1: -5500, cell: 8 }, SOUND = { x0: 540, x1: 2210, z0: -6420, z1: -5500, cell: 12, keep: { x: 1400, z: -6050, r: 275 } };
const LOOPS = [[[1900, -5760], [1900, -5600], [2040, -5610], [2065, -5760]], [[1860, -5780], [1740, -5740], [1740, -5610], [1880, -5590]], [[2050, -5780], [2110, -5640], [1960, -5570], [1900, -5740]]]; // round the rock in the middle, off to the west, and to the east
const { clamp, smoothstep, lerp } = THREE.MathUtils;

export const PADDLES = {
  red: { blade: '#c02a22', shaft: '#17181b', feather: 1.1 }, orange: { blade: '#e0502a', shaft: '#17181b', feather: 1.0 }, white: { blade: '#e6e7e6', shaft: '#2a2c30', middle: '#a9adb1', feather: 0.0 },
  navy: { blade: '#1d3a6b', shaft: '#1b1c20', middle: '#a9adb1', feather: 0.8, mark: true },
};
// Five people, by what they have on; what they look like is in tools/close/people.py. Their models are person-NAME
export const PEOPLE = { cap: { size: 1.0 }, shades: { size: 1.0 }, wetsuit: { size: 0.94 }, whitehat: { size: 0.93 }, greenhat: { size: 0.93 } };
// The boats: hips is how far along and how high whoever is in her sits; feet for the one that is open
export const KAYAKS = {
  tekno: { hips: [0.985, 0.17], deck: '#17181a', paddle: 'red', rate: 0.5, waggle: 0.1 }, charleston: { hips: [2.06, 0.16], deck: '#6c7074', paddle: 'orange', rate: 0.42, waggle: 0.02 },
  freedom: { hips: [1.63, 0.262], feet: { x: 2.40, y: 0.24, z: 0.17 }, paddle: 'white', rate: 0.42, waggle: 0.025 }, dancer: { hips: [1.66, 0.155], deck: '#1b1c1f', paddle: 'navy', rate: 0.45, waggle: 0.035 },
};
// Who goes out together, and in what: the only groups there are. The orange boat's paddler goes with any of the others; without that one, only the yellow and the white boat go out, as a pair.
// The white boat and the blue one change hands. Four boats, so never more than four people.
export const TRIPS = [
  { tekno: 'cap', charleston: 'shades' }, { freedom: 'greenhat', charleston: 'shades' }, { tekno: 'cap', freedom: 'wetsuit' }, { tekno: 'cap', dancer: 'wetsuit' },
  { tekno: 'cap', charleston: 'shades', freedom: 'wetsuit', dancer: 'whitehat' }, { tekno: 'cap', dancer: 'whitehat' }, { tekno: 'cap', freedom: 'wetsuit', dancer: 'whitehat' }, { tekno: 'cap', freedom: 'greenhat' },
  { tekno: 'cap', charleston: 'shades', freedom: 'greenhat' }, { tekno: 'cap', charleston: 'shades', freedom: 'wetsuit' }, { tekno: 'cap', charleston: 'shades', dancer: 'whitehat' },
  { tekno: 'cap', freedom: 'greenhat', dancer: 'wetsuit' }, { tekno: 'cap', freedom: 'greenhat', dancer: 'whitehat' },
  { tekno: 'cap', charleston: 'shades', freedom: 'greenhat', dancer: 'wetsuit' }, { tekno: 'cap', charleston: 'shades', freedom: 'greenhat', dancer: 'whitehat' },
];

// A way by water through these places in turn, over ground at least DEEP under this level; null if there is none. Points about 4 m apart.
export function route(heightAt, level, stops, area = BAY, deep = DEEP) {
  const { x0, x1, z0, z1, cell, keep } = area, w = Math.round((x1 - x0) / cell) + 1, h = Math.round((z1 - z0) / cell) + 1, wet = new Uint8Array(w * h), at = (x, z) => clamp(Math.round((z - z0) / cell), 0, h - 1) * w + clamp(Math.round((x - x0) / cell), 0, w - 1);
  for (let i = 0; i < w * h; i++) wet[i] = level - heightAt(x0 + (i % w) * cell, z0 + Math.floor(i / w) * cell) > deep ? 1 : 0;
  if (keep) for (let i = 0; i < w * h; i++) if (Math.hypot(x0 + (i % w) * cell - keep.x, z0 + Math.floor(i / w) * cell - keep.z) < keep.r) wet[i] = 0;
  // Cells beside dry ones are left alone too, but at the beaches themselves.
  const narrow = wet.slice(); for (let i = 0; i < w * h; i++) if (narrow[i] && [stops[0], stops.at(-1)].every(([x, z]) => Math.hypot(x0 + (i % w) * cell - x, z0 + Math.floor(i / w) * cell - z) > 30)) for (const d of [1, -1, w, -w]) if (narrow[i + d] === 0) wet[i] = 0;
  const place = (i) => [x0 + (i % w) * cell, z0 + Math.floor(i / w) * cell], dry = (x, z) => level - heightAt(x, z) <= deep;
  const clear = ([ax, az], [bx, bz]) => { const n = Math.ceil(Math.hypot(bx - ax, bz - az) / 3); for (let k = 1; k < n; k++) if (!wet[at(ax + ((bx - ax) * k) / n, az + ((bz - az) * k) / n)]) return false; return true; };
  const leg = (a, b) => { // the fewest cells, then pulled straight
    const from = at(...a), to = at(...b), back = new Int32Array(w * h).fill(-1), queue = [to]; back[to] = to;
    for (let q = 0; q < queue.length && back[from] < 0; q++) { const i = queue[q], c = i % w; for (const d of [1, -1, w, -w, w + 1, w - 1, 1 - w, -w - 1]) { const j = i + d; if (j < 0 || j >= w * h || Math.abs((j % w) - c) > 1 || back[j] >= 0 || !wet[j]) continue; back[j] = i; queue.push(j); } }
    if (back[from] < 0) return null; const cells = [a]; for (let i = from; i !== to; i = back[i]) cells.push(place(i)); cells.push(b);
    const out = [a]; for (let i = 0; i < cells.length - 1;) { let j = cells.length - 1; while (j > i + 1 && !clear(cells[i], cells[j])) j--; out.push(cells[j]); i = j; } return out;
  };
  let way = [stops[0]]; for (let i = 0; i + 1 < stops.length; i++) { if (dry(...stops[i + 1])) return null; const l = leg(stops[i], stops[i + 1]); if (!l) return null; way.push(...l.slice(1)); }
  way = way.flatMap((p, i) => { const q = way[i + 1]; if (!q) return [p]; const n = Math.max(1, Math.round(Math.hypot(q[0] - p[0], q[1] - p[1]) / 25)); return Array.from({ length: n }, (_, k) => [lerp(p[0], q[0], k / n), lerp(p[1], q[1], k / n)]); }); // so that a curve keeps close to its straights
  const curve = new THREE.CatmullRomCurve3(way.filter((p, i) => !i || Math.hypot(p[0] - way[i - 1][0], p[1] - way[i - 1][1]) > 0.5).map(([x, z]) => new THREE.Vector3(x, 0, z)), false, 'catmullrom', 0.25);
  return curve.getSpacedPoints(Math.max(8, Math.round(curve.getLength() / 4))).map((p) => [p.x, p.z]);
}
// The water's edge off the beach: the first place, going out, with enough water to float in. null if that is far out over the sand.
export function edge(heightAt, level, { x, z, dx, dz } = BEACH, deep = DEEP) { const wet = (d) => level - heightAt(x + dx * d, z + dz * d) > deep; for (let d = -10; d < 110; d++) if (wet(d) && wet(d + 6)) return [x + dx * (d + 2), z + dz * (d + 2)]; return null; }
// A trip: out from the edge, round one of the loops, and back. null when the tide is too low.
export function trip(heightAt, level, n) { const a = edge(heightAt, level); if (!a) return null; for (let i = 0; i < LOOPS.length; i++) { const way = route(heightAt, level, [a, ...LOOPS[(n + i) % LOOPS.length], a]); if (way) return way; } return null; }
export function crossing(heightAt, level) { const a = edge(heightAt, level), b = edge(heightAt, level, TEAN); return a && b && route(heightAt, level, [a, b], SOUND); }
// Where they pull the boats up on Tean: beyond the tide, but not far. The order and the way they point are a photograph's.
export function hauled(heightAt, level) { let d = 52; while (d > 0 && heightAt(TEAN.x + TEAN.dx * d + 1.3, TEAN.z + TEAN.dz * d + 2.7) < level + 0.35) d--; return [TEAN.x + TEAN.dx * d, TEAN.z + TEAN.dz * d]; }
const ROW = { freedom: [0, 3.3], tekno: [1.15, 3.28], charleston: [2.05, 3.08], dancer: [3.0, 2.95] }; // m further down the beach, and which way

const base = import.meta.env?.BASE_URL ?? './', hash = (n) => { const s = Math.sin(n * 127.1 + 3.7) * 43758.5453; return s - Math.floor(s); };

export async function createKayakers(ctx, heightAt = () => -20, luck = Math.random) {
  const group = new THREE.Group(), loader = new GLTFLoader(); group.name = 'kayakers'; loader.setMeshoptDecoder(MeshoptDecoder); const { query } = ctx;
  const load = async (name, dress = (m) => mirror(m, ctx.env)) => { const { scene } = await loader.loadAsync(`${base}models/close/${name}.glb`); scene.traverse((o) => { if (o.isMesh) { o.castShadow = o.receiveShadow = true; dress(o.material); } }); return scene; };
  const boats = Object.entries(KAYAKS).map(([name, k], i) => {
    const own = new THREE.Group(); own.name = 'a kayak'; own.visible = false; group.add(own); const fit = FIT[name];
    return { name, i, own, fit, ...k, models: {}, asked: {}, people: {}, who: null, along: 0, off: 0, h: 0, v: 0, turn: hash(i) * 6, effort: 0, x: 0, z: 0, lie: null, hull: { position: new THREE.Vector3(), velocity: new THREE.Vector3(), heading: 0, speed: 0, yawRate: 0, pitch: 0, plunge: 0, length: fit.long, beam: 2 * Math.max(...fit.half), draught: fit.sits } };
  });
  const want = (b, kind) => (b.asked[kind] ??= load(`kayak-${b.name}${kind === 'full' ? '' : `-${kind}`}`).then((s) => { b.models[kind] = s; b.own.add(s); s.visible = false; }, (e) => console.warn(`kayaks: ${b.name}, ${kind}, did not load`, e)));
  const seat = (b, who) => (b.people[who] ??= (() => { const { fit, hips: [x, y] } = b, p = new Paddler({ ...PEOPLE[who], deck: b.deck, paddle: PADDLES[b.paddle] }, { x, y, water: fit.sits, rim: fit.rim, feet: b.feet }); b.own.add(p.mesh, p.person); p.mesh.visible = p.person.visible = false; return p; })());
  // A person, 'full' or 'lite'. Nobody is shown until there is one.
  const wantPerson = (p, who, kind) => ((p.versions ??= {})[kind] ??= load(`person-${who}${kind === 'full' ? '' : '-lite'}`, () => {}).then((s) => { const g = p.wear(s, dress); g.visible = false; p.versions[kind] = g; }, (e) => console.warn(`kayakers: ${who} did not load`, e)));
  // state: 'ashore', all on the sand; 'waiting', afloat at the edge; 'out'; 'landed', the boats pulled up on Tean and nobody with them. back: on the way home from there
  const day = { state: null, way: null, long: 0, s: 0, wait: 0, trips: Math.floor(luck() * 60), crew: {} }, asked = query?.get('kayaks'), which = query?.get('kayakers');
  const u = new THREE.Vector3(), up = new THREE.Vector3(), v = new THREE.Vector3(), m = new THREE.Matrix4(), p2 = new THREE.Vector3(); let looked = 0, woke = false, water = null;
  const on = (s) => { const { way } = day, f = clamp(s / 4, 0, way.length - 1.001), i = Math.floor(f), k = f - i, [a, b] = [way[i], way[i + 1]]; return [lerp(a[0], b[0], k), lerp(a[1], b[1], k)]; };
  const fair = (sea) => ctx.env.uniforms.uSunDir.value.y > 0.03 && (sea.conditions.wind?.speed ?? 0) < 11; // nobody sets off in the dark, or in a strong wind
  const land = (level) => { day.state = 'landed'; day.wait = 240; day.high = level; day.s = day.long; };
  const begin = (sea, first) => {
    const level = sea.conditions.tide.level; day.tean = asked === 'tean' || (!asked && hash(day.trips * 1.7 + 2) < 0.35); day.way = asked === 'ashore' || (!asked && !fair(sea)) ? null : day.tean ? crossing(heightAt, level) : trip(heightAt, level, day.trips); day.crew = {}; day.back = false; day.level = level;
    const there = day.tean && first && (asked === 'tean' || (fair(sea) && luck() < 0.5)); // on Tean already, perhaps since before the tide went out
    if (!day.way && !there) { day.state = 'ashore'; day.wait = 30; return; }
    day.crew = TRIPS[which === null || which === undefined ? Math.floor(hash(day.trips * 3.1) * TRIPS.length) : +which % TRIPS.length]; day.long = ((day.way?.length ?? 1) - 1) * 4; day.wait = 25;
    const under = first && (asked === 'out' || (asked !== 'start' && luck() < 0.65)) && day.way; day.state = under ? 'out' : 'waiting'; day.s = under ? day.long * (asked === 'out' ? 0.3 : 0.1 + 0.75 * luck()) : 0;
    if (there) land(level);
    let k = 0; const n = Object.keys(day.crew).length; for (const b of boats) if (day.crew[b.name]) { b.lane = (k - (n - 1) / 2) * 2.1; b.lag = k % 2 ? 1.6 : 0; k++; b.lie = null; b.fresh = true; }
  };
  const pose = (own, turn, x, z, { y, pitch, roll }, back) => { // back: how far her stern is from x, z
    const c = Math.cos(turn), s = Math.sin(turn); u.set(c, pitch, s).normalize(); v.set(-s, roll, c); up.crossVectors(v, u).normalize(); v.crossVectors(u, up); own.position.set(x, y, z).addScaledVector(u, -back); own.quaternion.setFromRotationMatrix(m.makeBasis(u, up, v));
  };
  const update = (camera, dt = 0, sea = null, t = 0) => {
    const waits = [], year = ctx.year ?? 2026, finer = ctx.detail?.finer ?? 1, { x: cx0, y: cy0, z: cz0 } = camera.position, from = (x, z) => Math.hypot(cx0 - x, cy0, cz0 - z), d0 = from(1950, -5780); dt = clamp(dt, 0, 0.5); if (sea) water = [sea, t];
    group.visible = year >= FROM && from(clamp(cx0, 560, 2200), clamp(cz0, -6400, -5500)) < SEEN; if (!group.visible || !sea?.conditions) { if (woke) for (const b of boats) { if (b.waked) sea?.removeWake?.(b.hull); b.waked = false; } woke = false; return waits; }
    woke = true; const level = sea.conditions.tide.level;
    if (!day.state) begin(sea, true);
    else if (day.state === 'ashore') { if ((day.wait -= dt) < 0) begin(sea, false); }
    else if (day.state === 'landed') {
      if ((day.wait -= dt) < 0) { day.wait = 20; const way = from(600, -6365) > 300 && asked !== 'tean' && crossing(heightAt, level); if (way) Object.assign(day, { way: way.reverse(), long: (way.length - 1) * 4, s: 0, state: 'out', back: true, level }); }
    } else if (day.state === 'waiting') { if ((day.wait -= dt) < 0) day.state = 'out'; }
    else { day.s += dt * 1.3; if (day.s > day.long - 1 && day.tean && !day.back) { if (from(600, -6365) > 300) land(level); else { day.back = true; day.way.reverse(); day.s = 0; day.state = 'waiting'; day.wait = 70; } } // nobody is seen to climb out
      else if (day.s > day.long - 1) { if (d0 > 400) day.trips++; begin(sea, false); if (day.state === 'waiting') day.wait = 70; } }
    if (day.way && day.state === 'waiting' && level - day.level > 0.35) day.state = 'out'; // the tide is being run up fast: off they go
    if (day.way && day.state !== 'landed' && level - day.level < -0.35) { // it has been changed under them, as the menus can: another way, in deeper water
      const s = day.s / day.long, { state: was, back } = day; begin(sea, false); if (day.way && was === 'out') { day.state = 'out'; day.s = s * day.long; if (back) { day.back = true; day.way.reverse(); } }
    }
    if ((looked -= dt) < 0) looked = 1; let sand = 0; const landed = day.state === 'landed'; if (landed && (level > day.high + 0.1 || !day.haul || day.hauled !== day.high)) { day.high = Math.max(level, day.high); day.hauled = day.high; day.haul = hauled(heightAt, day.high); }
    for (const b of boats) {
      const { own, fit } = b, who = day.crew[b.name] ?? null, long = fit.long;
      const over = landed && who; if (b.who !== who || b.over !== over) { b.who = who; b.over = over; b.lie = null; } for (const k in b.people) { const p = b.people[k], on = k === who && !over && p.person.children.length > 0; p.mesh.visible = p.person.visible = on; }
      if (!who || over) { // on the sand above the tide, side by side, bows a little down the beach
        const n = over ? 9 : sand++, [down, way] = ROW[b.name], x = over ? day.haul[0] + 0.42 * down : BEACH.x - 13 + n * 1.35 + (n % 2) * 0.2, z = over ? day.haul[1] + 0.9 * down : BEACH.z - 2.2 + 0.5 * hash(n + 5), turn = over ? way : 0.95 + 0.16 * (hash(n + 2) - 0.5), c = Math.cos(turn), s = Math.sin(turn);
        if (!b.lie || b.dry !== n || looked === 1 || !dt) { b.dry = n; const at = (a, o) => heightAt(x + c * a * long - s * o, z + s * a * long + c * o), f = at(0.3, 0), r = at(-0.3, 0), l = at(0, -0.25), q = at(0, 0.25); b.lie = { y: (f + r) / 2 - 0.055, pitch: (f - r) / (0.6 * long), roll: (q - l) / 0.5 }; }
        pose(own, turn, x, z, b.lie, long / 2); b.x = x; b.z = z; if (b.waked) { sea.removeWake(b.hull); b.waked = false; }
        if (!b.spare) { b.spare = paddleMesh(PADDLES[b.paddle]); b.spare.castShadow = b.spare.receiveShadow = true; const rim = fit.rim, top = rim ? Math.max(...rim.map((q) => q[2])) + 0.025 : 0.34; b.spare.position.set(b.hips[0] + 0.25, top, 0.1); b.spare.rotation.y = 1.15; own.add(b.spare); } b.spare.visible = true;
      } else {
        if (b.spare) b.spare.visible = false; const p = seat(b, who);
        // Along the route beside the others, drifting ahead and behind. At the edge they lie bows out.
        const s = clamp(day.s - b.lag + (day.state === 'out' ? smoothstep(day.s, 5, 40) * 1.5 * Math.sin(t * 0.045 + b.i * 2) : 0), 0, day.long - 0.1), [ax, az] = on(s), [fx, fz] = on(Math.min(day.long - 0.01, s + 4)), [gx, gz] = on(Math.max(0, Math.min(s, day.long - 4.1) - 0.5)), l = Math.hypot(fx - gx, fz - gz) || 1, cx = (fx - gx) / l, cz = (fz - gz) / l, lane = b.lane + 0.4 * Math.sin(t * 0.06 + b.i * 1.7);
        const x = ax - cz * lane, z = az + cx * lane, aim = Math.atan2(cz, cx); if (b.fresh || Math.hypot(x - b.x, z - b.z) > 15) { b.h = aim; b.x = x; b.z = z; b.fresh = false; b.v = 0; }
        const k = dt ? 1 - Math.exp(-dt / 0.9) : 0, dh = Math.atan2(Math.sin(aim - b.h), Math.cos(aim - b.h)), vx = dt ? (x - b.x) / dt : 0, vz = dt ? (z - b.z) / dt : 0; b.h += dh * k; if (dt) b.v += (Math.hypot(vx, vz) - b.v) * Math.min(1, dt * 2); b.x = x; b.z = z;
        // Now and then they stop paddling and glide.
        const easy = Math.sin(t * 0.05 + b.i * 1.3) > 0.93 ? 0 : 1, go = day.state === 'out' && day.s < day.long - 3 ? easy : 0; b.effort += (go - b.effort) * Math.min(1, dt * 1.6); const was = b.turn; b.turn += dt * b.rate * Math.PI * 2 * Math.max(0.15, b.effort) * (b.effort > 0.02 ? 1 : 0);
        const away = Math.hypot(camera.position.x - x, camera.position.y - level, camera.position.z - z);
        const swing = b.waggle * b.effort * Math.cos(b.turn), turn = b.h + swing, c = Math.cos(turn), n = Math.sin(turn), w = b.hull.beam * 0.4, a = long * 0.36, H = (o, q) => sea.height(x + c * o - n * q, z + n * o + c * q, t), f = H(a, 0), r = H(-a, 0), mid = H(0, 0), e = H(0, w), q = H(0, -w), bed = heightAt(x, z);
        const now = { y: Math.max((f + r + mid) / 3 - fit.sits, bed), pitch: (f - r) / (2 * a), roll: (e - q) / (2 * w) - 0.03 * Math.sin(b.turn) * b.effort }, soft = !b.lie || !dt ? 1 : 1 - Math.exp(-dt / 0.16); b.lie ??= { ...now }; for (const g in now) b.lie[g] += (now[g] - b.lie[g]) * soft;
        pose(own, turn, x, z, b.lie, long / 2); if (away < 400 || dt === 0) p.pose(b.turn, b.effort);
        const { hull } = b; hull.position.set(x, b.lie.y, z); hull.velocity.set(vx, 0, vz); hull.heading = Math.PI / 2 - b.h; hull.speed = b.v; hull.yawRate = dt ? (-dh * k) / dt : 0; if (!b.waked && sea.addWake) { sea.addWake(hull); b.waked = true; }
        if (away < 130 && b.effort > 0.6 && dt && sea.splash) for (const [at, i] of [[0.35, 0], [2.7, 0], [Math.PI + 0.35, 1], [Math.PI + 2.7, 1]]) { const full = Math.PI * 2, before = (((was - at) % full) + full) % full, after = (((b.turn - at) % full) + full) % full; if (after < before) { own.updateMatrixWorld(); p2.copy(p.tips[i]).applyMatrix4(own.matrixWorld); sea.splash({ x: p2.x, z: p2.z, vx: vx * 0.4, vz: vz * 0.4, strength: 0.16 }); } }
      }
      const d = Math.hypot(camera.position.x - b.x, camera.position.y - level, camera.position.z - b.z), kind = d > REACH * finer || finer < MID ? 'lite' : finer >= FINE ? 'full' : 'mid'; own.visible = d < SEEN; b.d = d; if (!own.visible) continue;
      if (who && !over) { // the face, nearer to
        const p = b.people[who], k = d < FACE * finer && finer >= MID ? 'full' : 'lite'; if (!p.versions?.[k]?.isObject3D) waits.push(wantPerson(p, who, k)); const show = p.versions[k].isObject3D ? k : Object.keys(p.versions).find((q) => p.versions[q].isObject3D); for (const q in p.versions) if (p.versions[q].isObject3D) p.versions[q].visible = q === show;
      }
      if (!b.models[kind]) waits.push(want(b, kind)); const show = b.models[kind] ? kind : Object.keys(b.models)[0]; for (const q in b.models) b.models[q].visible = q === show;
    }
    return waits;
  };
  // The small sharp shadow map goes with the player's boat (app/env.js). When the camera is over here and away from that, these may have it.
  const shade = (camera, otherwise) => { const d = camera.position.distanceTo(otherwise); if (!group.visible || (d > 0.01 && d < 60)) return otherwise; const near = boats.filter((b) => b.own.visible && b.d < 90).sort((a, b) => a.d - b.d)[0]; return near ? near.own.position : otherwise; };
  return { group, boats, day, update, shade, settle: (camera) => Promise.all(water ? update(camera, 0, ...water) : []) };
}
