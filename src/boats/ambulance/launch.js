// Puts Star of Life on the water: at her buoy off St Mary's Quay, or on her way to a patient on St Agnes or Tresco and home (calls.js).
// createAmbulance(ctx, sea) -> { group, hull, out, begin({ year, level, racing, free }), update(dt, t, others, eye) }. ?ambulance=off, or agnes or carn for a call at once, with ambat=seconds into it.
import * as THREE from 'three';
import { AMBULANCES } from './index.js';
import { Risers } from '../../scenery/risers.js';
import { BUOY, CHANCE, ISLANDS, call, facing, lying } from './calls.js';
import { enough } from '../lyonesse/round.js';
import { Motion } from '../scillonians/traffic.js';
import { fling } from '../spray.js';
import { inService, liveryFor } from '../schema.js';
import { loadBoat } from '../load.js';
import { wrap } from '../../app/grid.js';

const LAMP = [0, 4.21, -1.59], ROLLER = [0, 0.86, 5.55]; // her blue light and the roller at her bow, off the model
const BERTH = 45, SIDE = 45, QUIET = 6.2; // m she keeps from others; how far she will leave her line for them; her speed past them, m/s

// The buoy: a cylinder on its side, 1 m by 0.76 m off the photograph of 2018, with an iron through it. Yellow since 2011 at the latest, orange with a white band by each end in 2008.
function buoy(year) {
  const g = new THREE.Group(), R = 0.38, H = 0.5, prof = [[0, -H], [R - 0.05, -H], [R - 0.015, -H + 0.012], [R, -H + 0.05], [R, -0.4], [R, -0.399], [R, -0.301], [R, -0.3], [R, -0.17], [R + 0.008, -0.16], [R + 0.008, -0.14], [R, -0.13], [R, 0.13], [R + 0.008, 0.14], [R + 0.008, 0.16], [R, 0.17], [R, 0.3], [R, 0.301], [R, 0.399], [R, 0.4], [R, H - 0.05], [R - 0.015, H - 0.012], [R - 0.05, H], [0, H]].map(([x, y]) => new THREE.Vector2(x, y));
  const drum = new THREE.LatheGeometry(prof, 40), at = drum.attributes.position, tint = new Float32Array(at.count * 3), c = new THREE.Color(), main = new THREE.Color(year < 2010 ? '#e8501a' : '#e09a10'), weed = new THREE.Color('#3b3a1c'), white = new THREE.Color('#d9d6cc');
  drum.rotateX(Math.PI / 2);
  for (let i = 0; i < at.count; i++) { c.copy(year < 2010 && Math.abs(Math.abs(at.getZ(i)) - 0.35) < 0.0495 ? white : main).lerp(weed, THREE.MathUtils.smoothstep(-at.getY(i), 0, 0.12) * 0.75); c.toArray(tint, i * 3); }
  drum.setAttribute('color', new THREE.BufferAttribute(tint, 3));
  const iron = new THREE.MeshStandardMaterial({ color: '#4a3a30', roughness: 0.85, metalness: 0.4 }), add = (geo, mat, x = 0, y = 0, z = 0) => { const m = new THREE.Mesh(geo, mat); m.position.set(x, y, z); m.castShadow = m.receiveShadow = true; g.add(m); return m; };
  add(drum, new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.5 }));
  add(new THREE.CylinderGeometry(0.03, 0.03, 1.14, 12).rotateX(Math.PI / 2), iron); for (const e of [-1, 1]) { add(new THREE.CylinderGeometry(0.11, 0.11, 0.02, 20).rotateX(Math.PI / 2), iron, 0, 0, e * 0.505); add(new THREE.TorusGeometry(0.065, 0.016, 8, 20).rotateY(Math.PI / 2), iron, 0, 0, e * 0.6); }
  return g;
}

export function createAmbulance(ctx, sea) {
  const [boat] = AMBULANCES, all = new THREE.Group(), group = new THREE.Group(), p = {}, turn = new THREE.Euler(0, 0, 0, 'YXZ'), { length, beam, draught } = boat.dims; all.name = 'mooring'; group.name = 'Star of Life'; all.add(group); all.visible = false;
  const hull = { boat, position: group.position, quaternion: group.quaternion, velocity: new THREE.Vector3(), length, beam, draught, heading: 0, yawRate: 0, speed: 0, pitch: 0, plunge: 0 }, rig = { hull, owed: 0 };
  const n = 32, px = new Uint8Array(n * n * 4); for (let j = 0; j < n; j++) for (let i = 0; i < n; i++) { const a = Math.max(0, 1 - Math.hypot(i - 15.5, j - 15.5) / 15.5) ** 3; px.set([90 * a, 140 * a, 255 * a, 255], (j * n + i) * 4); }
  const map = new THREE.DataTexture(px, n, n); map.colorSpace = THREE.SRGBColorSpace; map.magFilter = THREE.LinearFilter; map.needsUpdate = true;
  const lamp = new THREE.Group(), glow = new THREE.Sprite(new THREE.SpriteMaterial({ map, blending: THREE.AdditiveBlending, depthWrite: false, fog: false })); glow.scale.setScalar(1.4); glow.material.color.setScalar(3); lamp.add(glow, new THREE.Mesh(new THREE.SphereGeometry(0.06, 12, 8), new THREE.MeshBasicMaterial({ color: new THREE.Color(0.6, 1.6, 9), fog: false }))); lamp.position.set(...LAMP);
  // Her two ropes to the buoy: one weedy, one slack. Drawn again as she rides to them.
  const TURNS = 24, ROUND = 7, line = (r, color) => { const g = new THREE.BufferGeometry(), idx = []; g.setAttribute('position', new THREE.BufferAttribute(new Float32Array((TURNS + 1) * ROUND * 3), 3)); g.setAttribute('normal', new THREE.BufferAttribute(new Float32Array((TURNS + 1) * ROUND * 3), 3)); for (let i = 0; i < TURNS; i++) for (let k = 0; k < ROUND; k++) { const a = i * ROUND + k, b = i * ROUND + ((k + 1) % ROUND); idx.push(a, b, a + ROUND, b, b + ROUND, a + ROUND); } g.setIndex(idx); const m = new THREE.Mesh(g, new THREE.MeshStandardMaterial({ color, roughness: 0.95 })); m.frustumCulled = false; m.castShadow = true; m.userData.r = r; all.add(m); return m; };
  const ropes = [line(0.028, '#4c4a22'), line(0.016, '#8f8a78')], a = new THREE.Vector3(), b = new THREE.Vector3(), q = new THREE.Vector3(), side = new THREE.Vector3(), up = new THREE.Vector3(), way = new THREE.Vector3();
  const riser = new Risers(1, (x, z) => sea.ground?.(x, z) ?? -8); all.add(riser.group);
  const hang = (m, from, to, sag) => { // a hanging line, near enough: a parabola
    const { position: P, normal: N } = m.geometry.attributes; way.subVectors(to, from); side.set(way.z, 0, -way.x).normalize();
    for (let i = 0; i <= TURNS; i++) { const u = i / TURNS; q.lerpVectors(from, to, u); q.y -= 4 * sag * u * (1 - u); up.set(way.x, way.y - 4 * sag * (1 - 2 * u), way.z).normalize().cross(side).negate(); if (up.y < 0) up.negate(); for (let k = 0; k < ROUND; k++) { const w = (k / ROUND) * 2 * Math.PI, c = Math.cos(w), s = Math.sin(w), j = i * ROUND + k; N.setXYZ(j, side.x * c + up.x * s, side.y * c + up.y * s, side.z * c + up.z * s); P.setXYZ(j, q.x + N.getX(j) * m.userData.r, q.y + N.getY(j) * m.userData.r, q.z + N.getZ(j) * m.userData.r); } }
    P.needsUpdate = N.needsUpdate = true;
  };
  let on = false, shown = null, motion = null, first = true, last = null, trip = null, clock = 0, starts = Infinity, to = 'agnes', pace = 1, aside = 0, head = null, mark = null, colour = null, level = 0;
  // free(seconds): whether Lyonesse Lady stays at her quay that long, as the two use the same island berths
  const begin = async ({ year, level: tide = 0, racing = false, free = () => true, luck = Math.random }) => {
    const asked = ctx.query.get('ambulance'), was = on; on = asked !== 'off' && inService(boat, year); all.visible = false; trip = null; Object.assign(hull, { speed: 0, yawRate: 0 }); if (!on) { if (was) sea.removeWake(hull); return; }
    if (!was) sea.addWake(hull);
    const livery = liveryFor(boat, year); hull.livery = livery; level = tide;
    if (shown !== livery.name) { group.clear(); group.add(await loadBoat(boat, year), lamp); shown = livery.name; }
    if (colour !== year < 2010) { if (mark) all.remove(mark); all.add((mark = buoy(year))); colour = year < 2010; }
    motion = new Motion(boat.dims, [2.4, 2.8]); motion.roll.d = 0.4; first = true; last = null; head = null; aside = 0; pace = 1; clock = 0; // s: a light, stiff catamaran, estimated
    const wait = 40 + luck() * 300; to = asked in ISLANDS ? asked : luck() < 0.5 ? 'agnes' : 'carn';
    starts = asked in ISLANDS ? 0 : !racing && enough(tide) && luck() < CHANCE && free(wait + 2400) ? wait : Infinity;
    if (asked in ISLANDS) clock = +(ctx.query.get('ambat') ?? 0);
  };
  const update = (dt, t, others = [], eye = null) => {
    if (!on) return;
    const step = last === null ? 0 : Math.max(0, Math.min(1, t - last)), wind = facing(sea.conditions?.wind?.from ?? 240, t); last = t; head ??= wind;
    if (!trip && clock >= starts) { trip = call(to, head); clock -= starts; starts = Infinity; }
    let want = 0, slow = 1;
    if (trip) {
      trip.at(clock, p); const fx = Math.sin(p.heading), fz = Math.cos(p.heading), open = Math.min(1, Math.max(0, (p.speed - 3) / 3)), reach = 40 + Math.max(0, p.speed) * 10;
      if (p.speed > 0.3) for (const o of others) if (o) { // to one side of whoever is on her line, and gently past; close to a quay she waits instead
        const x = o.position.x - p.x, z = o.position.z - p.z, along = x * fx + z * fz, out = x * fz - z * fx, room = BERTH + (o.length ?? 10) / 2; if (along < -25 || along > reach || Math.abs(out) > room) continue;
        const w = out > 0 ? out - room : out + room; if (Math.abs(w) > Math.abs(want)) want = w; if (along < 130) slow = Math.min(slow, QUIET / Math.max(QUIET, p.speed));
        if (along > 0 && along < 45 && Math.abs(out - aside) < 18) slow = Math.min(slow, 0.05);
      }
      want = Math.max(-SIDE, Math.min(SIDE, want)) * open; if (want && sea.ground && sea.ground(p.x + fz * want, p.z - fx * want) > level - draught - 1.2) want = 0;
      pace += Math.max(-step / 5, Math.min(step / 8, slow - pace)); aside += Math.max(-2.5 * step, Math.min(2.5 * step, (want - aside) * Math.min(1, step * 0.5)));
      clock += step * pace; if (clock >= trip.ends) { trip = null; head = p.heading; } else { trip.at(clock, p); p.x += Math.cos(p.heading) * aside; p.z -= Math.sin(p.heading) * aside; }
    } else clock += step;
    if (!trip) { const d = wrap(wind - head) * (1 - Math.exp(-step / 6)); head += d; Object.assign(p, lying(head), { speed: 0, yawRate: step ? d / step : 0, vx: 0, vz: 0 }); pace = 1; aside = 0; }
    const v = p.speed * pace, plane = THREE.MathUtils.smoothstep(v, 4, 10); all.visible = true; motion.step(dt, sea, t, { ...p, speed: v, yawRate: -p.yawRate * pace * 0.5 }, first); first = false; // a planing catamaran leans a little into her turns
    group.position.set(p.x, motion.heave.x + 0.14 * plane, p.z); group.quaternion.setFromEuler(turn.set(motion.pitch.x - 0.045 * plane, p.heading, motion.roll.x));
    hull.velocity.set(p.vx * pace, motion.heave.v, p.vz * pace); Object.assign(hull, { heading: p.heading, yawRate: p.yawRate * pace, speed: v }); lamp.visible = !!trip && ((t % 1) < 0.09 || ((t % 1) > 0.18 && (t % 1) < 0.27));
    if (trip && eye) fling(rig, { long: length, beam }, THREE.MathUtils.smoothstep(v, 3.5, 10.5) * 0.8, Math.min(0.1, step), sea, eye);
    const h = trip ? wind : head, f = (d) => sea.height(BUOY.x + Math.sin(h) * d, BUOY.z + Math.cos(h) * d, t); mark.position.set(BUOY.x, sea.height(BUOY.x, BUOY.z, t) + 0.08, BUOY.z); mark.rotation.set(-Math.atan((f(0.6) - f(-0.6)) / 1.2), h, 0, 'YXZ');
    if (eye) { const w = facing(sea.conditions?.wind?.from ?? 240, 0); riser.begin(eye, ctx.detail?.finer ?? 1, t); riser.add(q.set(0, -0.36, 0).applyQuaternion(mark.quaternion).add(mark.position), BUOY.x, BUOY.z, Math.sin(w), Math.cos(w), sea.conditions?.tide?.level ?? level, 0.04); riser.end(); }
    for (const m of ropes) m.visible = !trip;
    if (!trip) { group.updateMatrixWorld(true); mark.updateMatrixWorld(true); for (const [i, m] of ropes.entries()) { mark.localToWorld(a.set(0, 0, -0.64)); group.localToWorld(b.set(ROLLER[0] + (i ? 0.07 : -0.05), ROLLER[1], ROLLER[2])); hang(m, a, b, i ? 0.42 : 0.2); } }
  };
  return { all, group, hull, get out() { return !!trip; }, begin, update };
}
