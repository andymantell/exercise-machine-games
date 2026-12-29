// The weather and the sea off Scilly as they are now, straight from the Met Office's open data on Amazon's servers: no
// key, no server of ours, and any page may read it. docs/sea.md "Live from the Met Office" has the sources.
//   - the wave model of the north-west European shelf (WAVEWATCH III, 1.5 km, a run every six hours): swell and wind sea
//   - the UKV weather model (2 km, a run every hour): wind, cloud, visibility, rain
//   - the Seven Stones light vessel between Scilly and Land's End, for what was measured there
// Each file covers the whole country, 1 to 15 MB, so only the bytes that hold Scilly are fetched. They are HDF5 files; the
// little of that format needed to find one block in them is `entry` and `find` below. If the Met Office changes how it writes
// them, this throws, and the caller goes on without.
const S3 = (bucket) => `https://${bucket}.s3.eu-west-2.amazonaws.com/`;
const WAVES = S3('met-office-nws-wave-model-data'), WEATHER = S3('met-office-atmospheric-model-data'), SEEN = S3('met-office-marine-observations-data');
const HOUR = 3600e3, two = (n) => String(n).padStart(2, '0');
const stamp = (t) => { const d = new Date(t); return `${d.getUTCFullYear()}${two(d.getUTCMonth() + 1)}${two(d.getUTCDate())}T${two(d.getUTCHours())}00Z`; };
const fail = (why) => { throw new Error(`Met Office: ${why}`); };

async function bytes(get, url, from, to) {
  const r = await get(url, { headers: { Range: `bytes=${from}-${to}` } });
  if (!r.ok) fail(`${r.status} for ${url}`);
  return r;
}
const view = async (r) => new DataView(await r.arrayBuffer());

// A block's place in the file, from a node of the tree that lists them: `at` is the block's first row, column and so
// on. Returns the entry's address, size and level (over 0: another node to read), or null if this is not its node.
export function entry(d, o, at) {
  if (o + 24 > d.byteLength || d.getUint32(o) !== 0x54524545 || d.getUint8(o + 4) !== 1) return null; // 'TREE', of blocks
  const level = d.getUint8(o + 5), used = d.getUint16(o + 6, true), wide = 8 + 8 * (at.length + 1), step = wide + 8;
  let found = null;
  for (let i = 0; i < used; i++) {
    const k = o + 24 + i * step; if (k + step > d.byteLength) return null;
    const start = [...at, 0].map((_, q) => Number(d.getBigUint64(k + 8 + 8 * q, true)));
    if (start[at.length] !== 0) return null; // a tree of some other shape
    const order = start.slice(0, at.length).map((s, q) => s - at[q]).find((x) => x !== 0) ?? 0;
    if (order === 0 || (level && order < 0)) found = { level, size: d.getUint32(k, true), address: Number(d.getBigUint64(k + wide, true)) };
  }
  return found;
}
// Every tree in the first bytes of a file, tried in turn..
export function find(d, at) {
  let best = null;
  for (let o = 0; o + 24 < d.byteLength; o++) {
    if (d.getUint8(o) !== 0x54) continue;
    const e = entry(d, o, at), used = e && d.getUint16(o + 6, true);
    if (e && e.address > 0 && e.size > 0 && (!best || used > best.used)) best = { ...e, used };
  }
  return best ?? fail('a file is not laid out as expected');
}
// The first `want` bytes of a compressed block; what lies beyond is not waited for.
async function unpack(body, want) {
  const out = new Uint8Array(want), reader = body.pipeThrough(new DecompressionStream('deflate')).getReader();
  let n = 0;
  while (n < want) {
    const { value, done } = await reader.read();
    if (done) fail('a block came up short');
    out.set(value.subarray(0, want - n), n); n += value.length;
  }
  reader.cancel().catch(() => {});
  return out;
}

// The wave model's grid: 0.0135 degrees north by 0.0303 east from 46 N 16 W, one block an hour, 24 hours a file.
const ROWS = 1240, COLS = 958, NORTH = 74, EAST = 33; // cells a degree
const TOP = Math.round((50.2 - 46) * NORTH) + 1; // the last row wanted: 50.2 N, clear of the islands
export async function waveField(get, run, hour, name, scale) {
  const url = `${WAVES}nws-wave/${run.slice(0, 4)}/${run.slice(4, 6)}/${run.slice(6, 8)}/${run.slice(8)}/b${run}_hi${run}-wave_uk_standard_v1-level_1-${name}.nc`;
  const e = find(await view(await bytes(get, url, 0, 49151)), [hour, 0, 0]), all = ROWS * COLS;
  // Two bytes a value, stored as all the low bytes and then all the high ones.
  const raw = await unpack((await bytes(get, url, e.address, e.address + e.size - 1)).body, all + TOP * COLS);
  return (lat, lon) => {
    const o = Math.round((lat - 46) * NORTH) * COLS + Math.round((lon + 16) * EAST), v = ((raw[o] | (raw[all + o] << 8)) << 16) >> 16;
    return v < 0 ? null : v * scale;
  };
}

// The weather model's grid is 2 km on a map projection of its own (Lambert's equal-area, centred at 54.9 N 2.5 W): the
// cell for 49.90 N 6.45 W, open sea just west of the islands, worked out once.
const CELL = { row: 244, col: 437 }, TILE = 128;
async function weather(get, run, at, name) {
  const lead = Math.round((at - run) / HOUR), url = `${WEATHER}uk-deterministic-2km/${stamp(run)}/${stamp(at)}-PT${String(lead).padStart(4, '0')}H00M-${name}.nc`;
  const tile = [CELL.row - (CELL.row % TILE), CELL.col - (CELL.col % TILE)];
  let e = find(await view(await bytes(get, url, 0, 16383)), tile);
  while (e.level) e = entry(await view(await bytes(get, url, e.address, e.address + 2623)), 0, tile) ?? fail('a file is not laid out as expected');
  const o = ((CELL.row % TILE) * TILE + (CELL.col % TILE)) * 4;
  return new DataView((await unpack((await bytes(get, url, e.address, e.address + e.size - 1)).body, o + 4)).buffer).getFloat32(o, true);
}

// The newest run that is out yet: try(run) for each, newest first.
async function newest(first, step, tries, attempt) {
  let last;
  for (let i = 0; i < tries; i++) try { return await attempt(first - i * step); } catch (e) { last = e; }
  throw last;
}

const inside = (v, lo, hi, what) => (v !== null && v >= lo && v <= hi ? v : fail(`${what} reads ${v}`));
const CENTRE = [49.93, -6.33], M_LAT = 111320;
// 22 km off the islands on the bearing the waves come from, so that nothing of Scilly stands in their way.
export function upwave(from, km = 22) {
  const a = (from * Math.PI) / 180;
  return [CENTRE[0] + (Math.cos(a) * km * 1000) / M_LAT, CENTRE[1] + (Math.sin(a) * km * 1000) / (M_LAT * Math.cos((CENTRE[0] * Math.PI) / 180))];
}

async function sea(get, now) {
  const at = Math.round(now / HOUR) * HOUR;
  return newest(Math.floor((now - 2 * HOUR) / (6 * HOUR)) * 6 * HOUR, 6 * HOUR, 3, async (run) => {
    const f = (name, scale) => waveField(get, stamp(run), Math.round((at - run) / HOUR), name, scale), H = 'wave_significant_height';
    const [one, two, wind, from] = await Promise.all([f(`primary_swell_${H}`, 0.002), f(`secondary_swell_${H}`, 0.002), f(`wind_${H}`, 0.002), f('wave_mean_direction', 0.1)]);
    // All of it read at one place: the model gives its trains different names from one place to the next, and read
    // apart they would be counted twice.
    const p = upwave(from(...upwave(270)) ?? 270), read = async (which, height) => {
      const hs = height(...p) ?? 0; if (hs < 0.2) return null;
      const [dir, tp, spread] = await Promise.all([f(`${which}_swell_wave_mean_direction`, 0.1), f(`${which}_swell_wave_peak_period`, 0.01), f(`${which}_swell_wave_directional_spread`, 0.1)]);
      return { hs: +inside(hs, 0, 25, 'swell').toFixed(2), tp: +inside(tp(...p), 2, 30, 'period').toFixed(1), from: Math.round(inside(dir(...p), 0, 360, 'direction')), spread: Math.round(inside(spread(...p), 1, 90, 'spread')) };
    };
    const swell = (await Promise.all([read('primary', one), read('secondary', two)])).filter(Boolean);
    return { at, run, swell, wind: +inside(wind(...p), 0, 20, 'wind sea').toFixed(2) };
  });
}
async function air(get, now) {
  const at = Math.round(now / HOUR) * HOUR;
  return newest(Math.floor(now / HOUR - 2) * HOUR, HOUR, 8, async (run) => {
    const [speed, from, cloud, visibility, rain] = await Promise.all(['wind_speed_at_10m', 'wind_direction_at_10m', 'cloud_amount_of_total_cloud', 'visibility_at_screen_level', 'rainfall_rate'].map((n) => weather(get, run, at, n)));
    return { at, run, speed: inside(speed, 0, 80, 'wind'), from: Math.round(inside(from, 0, 360, 'wind direction')), cloud: inside(cloud, 0, 1.01, 'cloud'), visibility: inside(visibility, 0, 2e5, 'visibility'), rain: inside(rain, 0, 1, 'rain') * 3.6e6 };
  });
}

// What the Seven Stones light vessel last measured, or null: { hs, at, name }.
export async function measured(get, now) {
  const d = new Date(now - 4 * HOUR), from = `${stamp(d).slice(0, 8)}${two(d.getUTCHours())}`;
  const list = await (await get(`${SEEN}?list-type=2&start-after=${from}`)).text(), keys = [...list.matchAll(/<Key>([^<]*\/seven_stones[^<]*)</g)].map((m) => m[1]).sort();
  for (const key of keys.reverse()) {
    const [head, ...rows] = (await (await get(SEEN + key)).text()).trim().split(/\r?\n/).map((l) => l.split('|')), last = rows.at(-1), v = (n) => last?.[head.indexOf(n)];
    if (+v('significant_wave_height_heave') > 0) return { hs: +v('significant_wave_height_heave'), at: +new Date(v('timestep')) };
  }
  return null;
}

// Conditions for src/sea/conditions.js's shape, all but the tide. now: ms. Throws if the Met Office cannot be read.
export async function liveConditions({ now = Date.now(), get = globalThis.fetch.bind(globalThis) } = {}) {
  const [s, a, m] = await Promise.all([sea(get, now), air(get, now), measured(get, now).catch(() => null)]);
  const day = new Intl.DateTimeFormat('en-CA', { timeZone: 'Europe/London' }).format(now);
  return { name: 'Live now', live: true, date: day, time: hourIn(Math.round(now / 600e3) * 600e3), at: s.at, runs: { sea: s.run, weather: a.run }, seen: m,
    wind: { speed: +a.speed.toFixed(1), from: a.from, hs: s.wind }, swell: s.swell,
    cloud: Math.min(1, +a.cloud.toFixed(2)), visibility: Math.round(Math.max(60, a.visibility)), rain: +a.rain.toFixed(1) };
}

const FORCE = [[0.3, 'Calm'], [1.6, 'Light air'], [3.4, 'Light breeze'], [5.5, 'Gentle breeze'], [8, 'Moderate breeze'], [10.8, 'Fresh breeze'], [13.9, 'Strong breeze'], [17.2, 'Near gale'], [20.8, 'Gale'], [24.5, 'Strong gale'], [28.5, 'Storm'], [32.7, 'Violent storm'], [Infinity, 'Hurricane force']];
const STATE = [[0.1, 'smooth'], [0.5, 'smooth'], [1.25, 'slight'], [2.5, 'moderate'], [4, 'rough'], [6, 'very rough'], [9, 'high'], [14, 'very high'], [Infinity, 'phenomenal']]; // the Met Office's sea states, by Hs
const POINTS = 'north north-east east south-east south south-west west north-west'.split(' '), point = (b) => POINTS[Math.round(b / 45) % 8];
const upTo = (list, v) => list.findIndex(([top]) => v < top), hourIn = (t) => new Intl.DateTimeFormat('en-GB', { timeZone: 'Europe/London', hour: '2-digit', minute: '2-digit', hourCycle: 'h23' }).format(t);
// The wind and the swell in a few words, for any weather.
export function inShort(c) {
  const f = upTo(FORCE, c.wind.speed), hs = Math.hypot(...c.swell.map((s) => s.hs));
  return `${f ? `Force ${f} wind from the ${point(c.wind.from)}` : "Hardly any wind"}, ${hs.toFixed(1)} m of swell in the open sea.`;
}
// A line or two for the menu.
export function describe(c) {
  const f = upTo(FORCE, c.wind.speed), hs = Math.hypot(c.wind.hs, ...c.swell.map((s) => s.hs)), top = [...c.swell].sort((a, b) => b.hs - a.hs)[0];
  return `${FORCE[f][1]}, force ${f}, from the ${point(c.wind.from)}. The open sea is ${STATE[upTo(STATE, hs)][1]}, ${hs.toFixed(1)} m${top ? `, with ${top.hs.toFixed(1)} m of swell every ${Math.round(top.tp)} seconds from the ${point(top.from)}` : ''}. Met Office models for ${hourIn(c.at)}.${c.seen ? ` Seven Stones light vessel measured ${c.seen.hs.toFixed(1)} m at ${hourIn(c.seen.at)}.` : ''}`;
}
