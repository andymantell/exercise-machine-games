// What a photo's file says of the camera, and the angles that lining a photo up needs.

import { localTime, tideAt, tideFor } from '../../../src/scilly/tide.js';
import { DATUM, words } from '../../../src/race/when.js';

const RAD = Math.PI / 180;
// Latitude and longitude (WGS84) to game metres: a fit to the Ordnance Survey's own conversion, within 0.2 m anywhere in Scilly.
export function toGame(lat, lon) { const u = lon + 6.3, v = lat - 49.93; return [1521 + 71738.5 * u + 6394.5 * v - 1491.2 * u * v + 8.2 * u * u, -2179.1 + 4128.1 * u - 111132.7 * v - 25.3 * u * v - 481.4 * v * v]; }
// and back, by stepping nearer: three steps are good to a millimetre
export function fromGame(x, z) { let lat = 49.93, lon = -6.3; for (let i = 0; i < 4; i++) { const [gx, gz] = toGame(lat, lon), a = x - gx, b = z - gz, d = 71738.5 * -111132.7 - 6394.5 * 4128.1; lon += (a * -111132.7 - 6394.5 * b) / d; lat += (71738.5 * b - 4128.1 * a) / d; } return [lat, lon]; }
// Google Maps from above at a place in the game, k: pixels to the metre. Only for Andy to look at: nothing is read from it.
export const googleMaps = (x, z, k) => { const [lat, lon] = fromGame(x, z); return `https://www.google.com/maps/@?api=1&map_action=map&center=${lat.toFixed(6)}%2C${lon.toFixed(6)}&zoom=${Math.min(20, Math.max(10, Math.round(Math.log2(156543 * Math.cos(lat * Math.PI / 180) * k))))}&basemap=satellite`; };
// How fast the keys move the 3D view, in metres a second: in proportion to how much of the place is in view (Andy, 2026-12-30), so by the distance and the lens. far: to what is looked at. high: above the ground. deg: what it sees from top to bottom. pressed: seconds held. careful: a photo is being lined up.
export function paceOf({ far, high, deg, pressed, careful, fast }) {
  const lens = Math.min(1, Math.tan(deg * Math.PI / 360) / Math.tan(25 * Math.PI / 180)), base = Math.max(1, Math.min(far, 4 + 2.5 * Math.max(0, high)) * 0.9) * lens;
  const ramp = Math.min(1, 0.2 + pressed * 1.2) * (careful ? 0.35 * Math.min(4, Math.max(1, pressed)) : 1); return base * ramp * (fast ? 4 : 1);
}
const scilly = (lat, lon) => (lat > 49.8 && lat < 50.05 && lon > -6.5 && lon < -6.15 ? { at: toGame(lat, lon).map((n) => +n.toFixed(1)) } : {}); // elsewhere is no use here

// How much a photo sees from top to bottom, in degrees, from its lens as if on 35 mm film (whose frame is 43.27 mm across the corners).
export const angleOf = (lens35, w, h) => 2 * Math.atan(21.635 * h / Math.hypot(w, h) / lens35) / RAD;
// The angle of the whole pane when the photo fills `part` of its height, and the other way round.
export const paneAngle = (photo, part) => 2 * Math.atan(Math.tan(photo * RAD / 2) / part) / RAD;
export const photoAngle = (pane, part) => 2 * Math.atan(Math.tan(pane * RAD / 2) * part) / RAD;

// buffer: the start of a JPEG. Returns { taken: '2018-06-28' or '', time: '08:33' by the camera's clock (none if the file has none), shot: { lens35, at: [x, z], up, face, tip } or null }: the lens,
// where it was, and from a drone how far it was above where it took off, which way it faced (degrees from north) and its tilt.
export function readCamera(buffer) {
  const v = new DataView(buffer), out = { taken: '', shot: null }, shot = {}; if (v.byteLength < 12 || v.getUint16(0) !== 0xffd8) return out;
  for (let o = 2; o + 10 < v.byteLength && v.getUint8(o) === 0xff; o += 2 + v.getUint16(o + 2)) {
    if (v.getUint16(o) !== 0xffe1) continue;
    if (v.getUint32(o + 4) !== 0x45786966) { // the other kind of note, which drones write in
      const s = new TextDecoder('latin1').decode(new Uint8Array(buffer, o + 4, Math.min(v.getUint16(o + 2) - 2, v.byteLength - o - 4))), n = (k) => { const m = new RegExp(`${k}(?:="|>)([-+]?[\\d.]+)`).exec(s); return m ? +m[1] : undefined; };
      Object.assign(shot, { up: n('RelativeAltitude'), face: n('GimbalYawDegree'), tip: n('GimbalPitchDegree'), ...scilly(n('GpsLatitude'), n('GpsLongitude')), ...(/IsMergedPanorama(?:="|>)True/.test(s) && { panorama: true }) }); continue;
    }
    const t = o + 10, le = v.getUint16(t) === 0x4949, u2 = (a) => v.getUint16(a, le), u4 = (a) => v.getUint32(a, le), part = (a, i = 0) => u4(a + i * 8) / (u4(a + i * 8 + 4) || 1);
    const find = (dir, tag) => { for (let i = 0, n = u2(dir); i < n; i++) if (u2(dir + 2 + i * 12) === tag) return dir + 2 + i * 12; return 0; }, first = t + u4(t + 4), sub = (tag) => { const e = find(first, tag); return e && t + u4(e + 8); };
    const exif = sub(0x8769), gps = sub(0x8825);
    if (exif) {
      const at = find(exif, 0x9003), lens = find(exif, 0xa405); let s = '';
      if (at) for (let i = 0; i < 16; i++) s += String.fromCharCode(v.getUint8(t + u4(at + 8) + i));
      if (/^(19|20)\d\d:\d\d:\d\d/.test(s)) { out.taken = s.slice(0, 10).replaceAll(':', '-'); if (/ ([01]\d|2[0-3]):[0-5]\d$/.test(s) && !s.endsWith('00:00')) out.time = s.slice(11); } // midnight to the minute is a scanner's or an editor's, not a time
      if (lens && u2(lens + 8) > 5) shot.lens35 = u2(lens + 8);
    }
    if (gps) {
      const deg = (tag, ref, minus) => { const e = find(gps, tag), r = find(gps, ref); if (!e) return NaN; const a = t + u4(e + 8); return (part(a) + part(a, 1) / 60 + part(a, 2) / 3600) * (r && String.fromCharCode(v.getUint8(r + 8)) === minus ? -1 : 1); };
      const lat = deg(2, 1, 'S'), lon = deg(4, 3, 'W'), way = find(gps, 0x11);
      Object.assign(shot, scilly(lat, lon));
      if (way) shot.face ??= +part(t + u4(way + 8)).toFixed(1);
    }
  }
  for (const k in shot) if (shot[k] === undefined || Number.isNaN(shot[k])) delete shot[k];
  if (shot.lens35 || shot.at) out.shot = shot;
  return out;
}

// In words, what a photo's file holds towards placing it, and whether it has to be lined up by hand.
export function holds({ view, shot, link }) {
  if (view) return 'Lined up.';
  const has = [shot?.at && 'where it was taken (GPS)', shot?.face != null && 'which way it faced', shot?.lens35 && 'the lens'].filter(Boolean), list = has.length > 1 ? `${has.slice(0, -1).join(', ')} and ${has.at(-1)}` : has[0];
  if (shot?.at && shot.face != null && shot.lens35) return `The file says ${list}. That is enough for Claude to line it up, so you need not.${shot.panorama ? ' It is a panorama, so it takes a bit longer.' : ''}`;
  if (shot?.at) return `The file says ${list}. Claude can probably line it up from that if the coast or a landmark shows.`;
  return `${has.length ? `The file says only ${list}, not where it was taken.` : 'The file does not say where it was taken.'} Line it up roughly, or put in the note where it is.${link ? '' : ' A copy pasted or saved from a chat often loses this: the original file, or a link to it, may have it.'}`;
}

// The sea when a photo was taken, or null if the file does not say when to the minute: a sandbank dry at low water is no
// sandbank at high. By St Mary's tides, taking the camera's clock as right and on the islands' time (docs/photo-map.md).
// show.tide, read off the photo or set with the slider, goes before the prediction.
export const seaOf = ({ taken, time, show }) => (taken && time ? { date: taken, time, tide: show?.tide || tideFor(taken, time) } : show?.tide ? { tide: show.tide } : null); // show: what is known of a photo from what is in it
// The sea standing at `level` (metres above mean sea level) on a falling spring tide.
export function tideOf(level) { const range = Math.max(5, 2 * Math.abs(level)); return { level, range, hour: +(12.42 / 2 / Math.PI * Math.acos(2 * level / range)).toFixed(1) }; }
// A level in words, in metres above the charts' zero as tide tables give it.
const howHigh = (m) => (m < 1.5 ? 'very low' : m < 2.4 ? 'low' : m < 4 ? 'about half way' : m < 4.9 ? 'high' : 'very high');
export const levelWords = (level) => `${Math.max(0, level + DATUM).toFixed(1)} m, ${howHigh(level + DATUM)}`;
export function tideWords(p) {
  if (p.show?.tide) return `Tide set to ${levelWords(p.show.tide.level)}, to match the photo.`;
  const s = p.taken && p.time ? seaOf(p) : null; if (!s) return p.taken ? 'The file gives no time of day, so the tide is not known. Set it with the slider when lining up.' : '';
  const level = tideAt(localTime(s.date, s.time)) + DATUM;
  return `Taken at ${s.time}. The tide was ${howHigh(level)}: ${words(s.date, s.time, s.tide.level).replace(/^[HL]/, (l) => l.toLowerCase())}`;
}
