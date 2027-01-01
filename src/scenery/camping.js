// Who is camping where on a day of the year: the campsites' pitches, when each site is open, and the parties that come and go. Plain numbers, no three.js: tents.js draws them.
//
// Andy (2026-12-29): the number of tents builds up over the season, and nobody but the long stay row stays for all of it, as holidays differ in length. So a site is lived through day by day
// from the day it opens: some parties go home, and others come until it is as full as that time of year has it (BUSY). The same year always goes the same way.
//
// Known, with where from (looked up 2027-01-01): the days the sites are open and how many pitches they have (ukcampsite.co.uk, camping.info; Pelistry's own page says schools and groups, 36 and 46 to a field).
// Judged: how full each is through the year, how long people stay, which kinds of tent. Where the pitches are is from photographs at St Martin's and Troy Town, and at Bryher and on the Garrison
// along the edges of the fields that are the campsite, as no photograph shows them: fewer there than the real site has. Pelistry's are judged too.

const chance = (n) => { const s = Math.sin(n * 12.9898 + 4.1) * 43758.5453; return s - Math.floor(s); };

// The tents on St Martin's campsite in its season: where they stand from the campsite's video, seen from the air, and from the hill (P817, P987): a ring along the wall, the bank and the hedges,
// often touching, with the middle open, mostly white, cream, grey and blue. An old frame tent and two ridge tents are where photographs of the 1990s have them. [name, x, z, the way in, cloth, second colour, size]
const TENTS = [
  ['tentframe', 1900.6, -6097.0, 0.2, 0xe6e7e3, 0x3a72b4], ['tenttunnel', 1900.8, -6090.8, 0.1, 0x1f2f5c, 0xb9c0c3], ['tentframe', 1901.2, -6084.9, -0.1, 0xe9dfc4, 0xe6e7e3, 0.95], ['tentdome', 1902.0, -6080.0, -0.4, 0xb9c0c3, 0x1f2f5c, 1.1],
  ['tenttunnel', 1906.6, -6098.9, 1.5, 0xb9c0c3, 0x1f2f5c, 0.95], ['tentframe', 1912.4, -6098.3, 1.6, 0xe9dfc4, 0xc3a878, 0.95], ['tentdome', 1917.2, -6098.0, 1.4, 0x93ad88, 0x4a5f4a, 1.1], ['tentdome', 1907.0, -6078.8, -1.2, 0x3a72b4, 0xe6e7e3, 1.1],
  ['tentframe', 1912.0, -6079.3, -1.55, 0xe6e7e3, 0x1f2f5c], ['tenttunnel', 1917.6, -6079.0, -1.6, 0x3a72b4, 0x86add0, 0.95], ['tenttunnel', 1922.0, -6079.6, -1.5, 0xb9c0c3, 0x1f2f5c, 0.9], ['tentdome', 1926.2, -6079.4, -1.7, 0xa8261f, 0x4a1a1c],
  ['tentframe', 1932.6, -6079.8, -1.6, 0xe9dfc4, 0x3a72b4], ['tenttunnel', 1938.4, -6079.6, -1.55, 0x1f2f5c, 0x86add0, 0.95], ['tentdome', 1942.2, -6080.4, -1.4, 0xe6e7e3, 0xb9c0c3, 1.15], ['tentframe', 1947.6, -6080.2, -1.6, 0xe6e7e3, 0xb9c0c3, 0.95],
  ['tenttunnel', 1953.0, -6080.6, -1.75, 0x86add0, 0x1f2f5c], ['tentridge', 1957.0, -6081.2, -1.7, 0xc3a878, 0], ['tentframe', 1961.6, -6082.4, -1.9, 0xb9c0c3, 0x3a72b4, 0.95], ['tenttunnel', 1968.2, -6086.6, 2.95, 0xe6e7e3, 0x3a72b4, 0.95],
  ['tentframe', 1966.2, -6091.6, 2.8, 0xe9dfc4, 0xe6e7e3], ['tentframe', 1964.0, -6097.4, 2.8, 0x3a72b4, 0xe6e7e3], ['tentdome', 1962.2, -6102.2, 2.7, 0x93ad88, 0xb9c0c3, 1.1], ['tentframe', 1960.6, -6107.3, 2.75, 0xe6e7e3, 0x86add0],
  ['tenttunnel', 1958.6, -6112.3, 2.75, 0x1f2f5c, 0x3a72b4, 0.95], ['tentframe', 1957.2, -6117.4, 2.8, 0xe9dfc4, 0xc3a878], ['tenttunnel', 1955.2, -6122.0, 2.75, 0xb9c0c3, 0x93ad88, 0.95], ['tentframe', 1953.4, -6127.3, 2.75, 0xe6e7e3, 0x1f2f5c],
  ['tentbell', 1946.6, -6138.6, 1.9, 0, 0, 0.95], ['tenttunnel', 1950.8, -6133.6, 2.5, 0x86add0, 0xe6e7e3, 0.9], ['tentdome', 1941.8, -6137.0, 1.5, 0x1f2f5c, 0xb9c0c3, 1.1], ['tentframe', 1940.6, -6129.8, 1.0, 0xe9dfc4, 0x3a72b4, 0.95],
  ['tentframe', 1914.2, -6032.0, 0.25, 0xe6e7e3, 0x1f2f5c], ['tentridge', 1920.8, -6036.0, 0.1, 0xc3a878, 0], ['tentridge', 1903.4, -6045.4, 0.5, 0xe3d9bd, 0], ['tentdome', 1906.0, -6025.6, 0.6, 0xd8772a, 0x4a4f52, 0.95],
  ['tentdome', 1934.6, -6047.6, 1.4, 0x93ad88, 0xb8bdb2, 1.05], ['tentframe', 1931.4, -6025.6, -1.5, 0xe9dfc4, 0x3a72b4, 0.95], ['tentbell', 1922.6, -6049.0, 1.8, 0, 0, 0.9], ['tenttunnel', 1939.0, -6027.8, -1.9, 0xe6e7e3, 0xb9c0c3, 0.95],
  ['tentframe', 1908.6, -6047.2, 1.0, 0xe9dfc4, 0xe6e7e3, 0.9],
  ['windbreak', 1906.2, -6093.2, 1.2], ['windbreak', 1919.2, -6029.2, 1.5], ['windbreak', 1943.6, -6085.2, 0.1], ['campkit', 1949.0, -6128.8, 2.9], ['campkit', 1956.2, -6106.0, 2.4], ['campkit', 1959.6, -6096.4, 3.4], ['campkit', 1905.6, -6087.4, 0.7], ['campkit', 1919.4, -6032.4, 0.6], ['campkit', 1935.6, -6085.0, 1.2], ['campkit', 1914.4, -6084.2, 0.3], ['campkit', 1927.8, -6029.4, 2.6],
];
// The same at Troy Town, St Agnes: where P98 has them from the air, and the white bell tent with two others by the bank from P1648.
const TROYTOWN_TENTS = [
  ['tentbell', -2480.6, 1897.2, 1.5, 0, 0], ['tentbell', -2472.4, 1893.0, 1.5, 0, 0], ['tentbell', -2465.3, 1886.6, 1.6, 0, 0, 0.95], ['tentbell', -2460.0, 1900.4, 1, 0, 0], ['tentbell', -2487.2, 1904.8, 1.4, 0, 0], ['tentbell', -2499.7, 1916.1, 1.2, 0, 0, 1.05], ['tentbell', -2503.6, 1928.9, 0.8, 0, 0, 0.9], ['tenttunnel', -2505.0, 1938.9, 0.9, 0x1f4f9e, 0x3a72b4, 1.1], ['tentdome', -2508.8, 1934.0, 0.5, 0xa8261f, 0x4a1a1c, 1.1], ['tentdome', -2511.6, 1925.9, 0.6, 0x4a6a5a, 0x93ad88], ['tenttunnel', -2493.1, 1914.4, 1, 0x6b7458, 0x4a5238], ['tenttunnel', -2491.4, 1905.1, 1.2, 0x2c3a4c, 0x5c6a78, 1.05], ['tentridge', -2482.3, 1911.4, 1, 0xc8602a, 0, 0.9], ['tentdome', -2472.7, 1904.2, 1.1, 0x5a4438, 0x8a6f5a], ['tentframe', -2454.1, 1893.9, 2, 0xe6e7e3, 0xb9c0c3], ['tenttunnel', -2447.2, 1889.6, 2.1, 0xb9c0c3, 0x86add0, 0.95], ['tentframe', -2442.2, 1883.1, 2, 0xe9dfc4, 0x3a72b4], ['tenttunnel', -2434.1, 1880.4, 2, 0x4a5f4a, 0x93ad88], ['tentframe', -2426.4, 1875.6, 2.1, 0xe6e7e3, 0xe6e7e3, 1.05], ['tenttunnel', -2421.4, 1869.0, 2.1, 0x93ad88, 0x4a5f4a], ['tentframe', -2410.3, 1871.7, 2, 0xe6e7e3, 0x3a72b4, 1.1], ['tentframe', -2403.9, 1865.2, 2, 0xf0efe9, 0xb9c0c3, 1.1], ['tentdome', -2457.2, 1914.7, 0.4, 0x3a72b4, 0xb9c0c3], ['tenttunnel', -2394.9, 1867.0, 1.8, 0x3a72b4, 0x86add0], ['tenttunnel', -2410.7, 1861.7, 2, 0x3a72b4, 0x86add0], ['tentdome', -2449.5, 1917.4, -0.4, 0xa8261f, 0x4a1a1c], ['tentbell', -2380.4, 1838.7, 2.2, 0, 0], ['tenttunnel', -2383.7, 1836.2, 2.4, 0x6f7068, 0x8d8f88], ['tenttunnel', -2381.2, 1832.9, 2.3, 0x4a5238, 0x5c6446],
];

// More, to make up the 50 pitches the site has. The long stay row goes on along its hedge to the road (Andy, 2027-01-01): five more there, past the small cross hedge. Four in the lower field. Places judged.
const MORE = [['tentframe', 1944.3, -6146.0, 2.7], ['tentframe', 1940.9, -6152.2, 2.7], ['tentframe', 1936.2, -6161.8, 2.7], ['tentframe', 1933.2, -6168.2, 2.7], ['tentframe', 1929.9, -6174.6, 2.7], ['tenttunnel', 1913.4, -6023.4, -1.5], ['tentdome', 1922.6, -6024.6, -1.6], ['tentdome', 1928.6, -6048.2, 1.5], ['tentdome', 1928.8, -6036.6, 2.9]];

// A row of pitches from one end to the other, `apart` metres from one to the next, their doors facing `way` (from +x towards +z), not quite in line.
function row([x0, z0], [x1, z1], way, apart = 7) {
  const long = Math.hypot(x1 - x0, z1 - z0), n = Math.max(1, Math.round(long / apart));
  return Array.from({ length: n + 1 }, (_, i) => { const t = i / n, a = chance(x0 + i * 3.7), b = chance(z0 + i * 5.3); return { x: x0 + (x1 - x0) * t + (a - 0.5) * 1.1, z: z0 + (z1 - z0) * t + (b - 0.5) * 1.1, turn: way + (a - b) * 0.5, wide: true }; });
}
const WIDE = new Set(['tentframe', 'tentbell']); // what a big tent can stand on
const pitch = ([name, x, z, turn, dye = 0, trim = 0, size = 1]) => ({ x, z, turn, wide: WIDE.has(name), seen: { name, dye, trim, size } }); // seen: the tent a photograph has there
const tents = (list) => list.filter(([n]) => n.startsWith('tent')), gear = (list) => list.filter(([n]) => !n.startsWith('tent')).map(([name, x, z, turn]) => ({ name, x, z, turn }));
const bare = (list) => list.map(([name, x, z, turn]) => ({ x, z, turn, wide: WIDE.has(name) }));

// The long stay row at St Martin's: the one along the hedge, all the way up to the road (Andy, 2027-01-01).
export const LONG_STAY = ({ x, z }) => z < -6084 && x > (z > -6130 ? 1951 : 1942.5 + (z + 6146) * 0.5);

// open: first and last day. full: the most of its pitches taken, in the middle of August. mix: how often each kind of tent comes. gigs: as busy as that over the gig championships, on the first weekend of May.
export const SITES = [
  { id: 'martins', name: "St Martin's", open: ['04-01', '09-30'], full: 0.94, mix: { tentframe: 4, tenttunnel: 4, tentdome: 4, tentridge: 0.7, tentbell: 0.5 }, gear: gear(TENTS), pitches: [...tents(TENTS).map(pitch), ...bare(MORE)].map((p) => ({ ...p, long: LONG_STAY(p) })) },
  { id: 'troytown', name: 'Troytown, St Agnes', open: ['03-01', '10-31'], full: 0.95, mix: { tentframe: 1.5, tenttunnel: 4, tentdome: 4, tentridge: 0.6, tentbell: 0.4 }, gear: [],
    pitches: [...TROYTOWN_TENTS.map((t) => ({ ...pitch(t), stands: t[0] === 'tentbell' })), ...row([-2390.5, 1891], [-2379, 1907], 0.5), ...row([-2373, 1881.5], [-2353, 1892], 1.9), ...row([-2376, 1897], [-2365, 1899], -1.6)] },
  { id: 'bryher', name: 'Bryher', open: ['03-01', '10-31'], full: 0.85, mix: { tentframe: 1, tenttunnel: 4, tentdome: 5, tentridge: 0.5, tentbell: 0.3 }, gear: [], pitches: [ // three bell tents in a row, and the others about them, as P703 has them from the sea in June 2017
    ...row([-2133.5, -5367.5], [-2107.5, -5321.5], -0.5, 7.5), ...row([-2137, -5379], [-2115, -5386], 1.3), ...row([-2110, -5382], [-2098, -5330], 2.85),
    ...row([-2099.5, -5383], [-2083.5, -5332], -0.28), ...row([-2072, -5390], [-2057, -5352], 2.8), ...row([-2095, -5316], [-2064, -5333], -2.05),
    ...row([-2160.5, -5309], [-2141.5, -5278], -0.55), ...row([-2143, -5296.6], [-2121, -5309.5], -2.05)].map((p, i) => (i < 3 ? { ...p, stands: true, seen: { name: 'tentbell', dye: 0, trim: 0, size: 1 } } : p)) },
  { id: 'garrison', name: "the Garrison, St Mary's", open: ['03-01', '10-31'], full: 0.95, gigs: 0.96, mix: { tentframe: 1.5, tenttunnel: 5, tentdome: 5, tentridge: 0.4, tentbell: 0.3 }, gear: [], pitches: [
    ...row([-214, -250], [-177, -250], 1.57), ...row([-214, -239], [-177, -239], -1.57), ...row([-214, -227], [-177, -227], 1.57), ...row([-206, -216], [-189, -216], -1.57),
    ...row([-245, -275], [-250, -241], 0), ...row([-226, -260], [-226, -222], 3.14),
    ...row([-130, -249], [-118, -249], 1.57, 6.5), ...row([-132, -238.5], [-119, -237.5], -1.5, 6.5), ...row([-145, -226], [-120, -222], -1.45), ...row([-150, -210], [-124, -204], -1.4),
    ...row([-106, -233], [-109, -195], 3.1), ...row([-117, -198], [-122, -174], 0.1)] },
  { id: 'pelistry', name: "Pelistry, St Mary's", open: ['05-04', '10-10'], groups: true, mix: {}, gear: [], pitches: [...row([2594, -1940], [2612, -1900], 0.3, 7.5), ...row([2622, -1893], [2641, -1887], 1.9, 7.5), ...row([2652, -1795], [2676, -1806], 1.1, 8)] },
];

export const KINDS = ['tentframe', 'tenttunnel', 'tentdome', 'tentridge', 'tentbell', 'campkit', 'windbreak'];
// Cloth, and its second colour. Frame tents are mostly pale and old; the others take after what is sold now.
const CLOTH = {
  tentframe: [[0xe6e7e3, 0x3a72b4], [0xe9dfc4, 0xe6e7e3], [0xe9dfc4, 0xc3a878], [0x3a72b4, 0xe6e7e3], [0xb9c0c3, 0x3a72b4], [0xe6e7e3, 0x1f2f5c], [0xe9dfc4, 0x6b7458], [0xe6e7e3, 0xb9c0c3]],
  tenttunnel: [[0x1f2f5c, 0xb9c0c3], [0xb9c0c3, 0x1f2f5c], [0x3a72b4, 0x86add0], [0x86add0, 0x1f2f5c], [0x4a5f4a, 0x93ad88], [0x93ad88, 0x4a5f4a], [0x6b7458, 0x4a5238], [0x2c3a4c, 0x5c6a78], [0xc3b48e, 0x6b7458], [0xa8261f, 0x4a1a1c]],
  tentdome: [[0x93ad88, 0x4a5f4a], [0x3a72b4, 0xb9c0c3], [0xa8261f, 0x4a1a1c], [0xb9c0c3, 0x1f2f5c], [0xd8772a, 0x4a4f52], [0x4a6a5a, 0x93ad88], [0x1f2f5c, 0xb9c0c3], [0xe0b32c, 0x4a4f52], [0x2f8a94, 0xb9c0c3], [0x6e5a48, 0xa08a70]],
  tentridge: [[0xc3a878, 0xc3a878], [0xe3d9bd, 0xe3d9bd], [0xc8602a, 0xc8602a], [0x6b7458, 0x6b7458]], tentbell: [[0, 0]],
};
const SIZE = { tentframe: [0.9, 1.05], tenttunnel: [0.88, 1.08], tentdome: [0.9, 1.12], tentridge: [0.9, 1], tentbell: [0.9, 1.05] };

const DAY = 86400e3, day = (date) => Math.round(Date.parse(`${date}T00:00Z`) / DAY);
// How full the sites are through the year, of the most they get to: [day, share]. It climbs from Easter to the school holidays, and goes quickly in September. Judged.
const BUSY = [['03-01', 0.02], ['03-31', 0.06], ['04-15', 0.14], ['05-01', 0.2], ['05-20', 0.3], ['06-10', 0.42], ['07-01', 0.58], ['07-20', 0.8], ['08-10', 1], ['08-26', 0.95], ['09-05', 0.66], ['09-20', 0.38], ['09-30', 0.2], ['10-15', 0.08], ['10-31', 0]];
export function busy(md) {
  const n = (s) => day(`2026-${s}`), d = n(md === '02-29' ? '02-28' : md); if (d <= n(BUSY[0][0])) return BUSY[0][1];
  for (let i = 1; i < BUSY.length; i++) { const [a, p] = BUSY[i - 1], [b, q] = BUSY[i]; if (d <= n(b)) return p + ((q - p) * (d - n(a))) / (n(b) - n(a)); }
  return 0;
}
const STAYS = [[3, 0.14], [4, 0.1], [7, 0.4], [10, 0.1], [14, 0.21], [21, 0.05]]; // nights, and how many of the parties stay so long. Judged

function seeded(text) { let s = 2166136261; for (const c of text) s = Math.imul(s ^ c.charCodeAt(0), 16777619) >>> 0; return () => { s = (s + 0x6d2b79f5) >>> 0; let t = Math.imul(s ^ (s >>> 15), 1 | s); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }
const pick = (R, list) => { let r = R() * list.reduce((n, [, w]) => n + w, 0); for (const [v, w] of list) if ((r -= w) <= 0) return v; return list.at(-1)[0]; };

function party(R, site, p, big) {
  if (p.seen && R() < 0.5) return { ...p.seen, swing: 0, kit: R() < 0.6 }; // as the photographs have it there
  const mix = Object.entries(site.mix).map(([k, w]) => [k, WIDE.has(k) && !p.wide ? 0 : k === 'tentframe' ? w * (big ? 8 : 1) : w]), name = pick(R, mix), [dye, trim] = CLOTH[name][Math.floor(R() * CLOTH[name].length)], [a, b] = SIZE[name];
  return { name, dye, trim, size: +(a + (b - a) * R()).toFixed(2), swing: (R() - 0.5) * 0.3, kit: R() < (big ? 0.7 : 0.35) };
}

// A site's year: [{ pitch, from, to (the day they go, as a number), name, dye, trim, size, swing, kit }], in the order they came.
const years = new Map();
export function yearOf(site, year) {
  const key = `${site.id} ${year}`; if (years.has(key)) return years.get(key);
  const R = seeded(key), first = day(`${year}-${site.open[0]}`), last = day(`${year}-${site.open[1]}`), out = [], until = site.pitches.map(() => -1), n = site.pitches.length, loose = site.pitches.map((p) => !p.long && !p.stands), rest = loose.filter(Boolean).length, liked = site.pitches.map(() => R());
  const come = (i, from, to, who) => { until[i] = to; out.push({ pitch: i, from, to, ...who }); };
  site.pitches.forEach((p, i) => { if (p.stands) come(i, first + Math.round(R() * 20), last - Math.round(R() * 12), { ...p.seen, swing: 0, kit: false }); }); // the site's own bell tents, up all season
  // The long stay row: they come one after another from the day it opens, and are gone by its last.
  site.pitches.forEach((p, i) => { if (p.long) { const big = { ...party(R, site, p, true) }; come(i, first + Math.round(R() * R() * 45), last - Math.round(R() * 16), { ...(p.seen ?? big), swing: 0, kit: R() < 0.8 }); } });
  const may = new Date(Date.UTC(year, 4, 1)).getUTCDay(), gigs = day(`${year}-05-01`) + ((5 - may + 7) % 7); // the first Friday of May: the championships' weekend
  if (site.groups) { // a school or a club at a time, in tents all alike, a week on and some days off; not in the school holidays
    for (let d = first + Math.round(R() * 5); d < last - 5;) {
      const md = new Date(d * DAY).toISOString().slice(5, 10), nights = R() < 0.5 ? 4 : 5; if (md > '07-18' && md < '09-05') { d += 7; continue; }
      const name = R() < 0.6 ? 'tentdome' : 'tentridge', [dye, trim] = CLOTH[name][Math.floor(R() * CLOTH[name].length)], many = Math.round(n * (0.55 + 0.45 * R())); for (let i = 0; i < many; i++) come(i, d, d + nights, { name, dye, trim, size: 1, swing: 0, kit: false });
      d += nights + 2 + Math.round(R() * 8);
    }
  } else for (let d = first; d <= last; d++) {
    const when = new Date(d * DAY), md = when.toISOString().slice(5, 10), sunday = when.getUTCDay() === 0; if (sunday) continue; // the Scillonian does not sail on most Sundays
    const fest = site.gigs && d >= gigs - 2 && d <= gigs + 2, want = Math.round(rest * (fest ? site.gigs * (d - gigs + 4) / 6 : site.full * busy(md)));
    let here = until.filter((u, i) => loose[i] && u > d).length;
    const free = until.map((u, i) => [u > d || !loose[i] ? 2 : liked[i] * 0.6 + R() * 0.4, i]).filter(([k]) => k < 2).sort((a, b) => a[0] - b[0]);
    for (const [, i] of free) { if (here >= want) break; here++; come(i, d, Math.min(last + 1, fest ? Math.max(d + 2, gigs + 3 + Math.round(R() * 2)) : d + pick(R, STAYS)), party(R, site, site.pitches[i], false)); }
  }
  years.set(key, out); return out;
}

// What stands about a tent: where photographs have some, and else a table and chairs to one side of its door. [{ name, x, z, turn }]
export const KIT = new Map(SITES.map((site) => {
  const own = site.pitches.map(() => []); for (const g of site.gear) { const far = site.pitches.map((p) => Math.hypot(p.x - g.x, p.z - g.z)); own[far.indexOf(Math.min(...far))].push(g); }
  return [site, site.pitches.map((p, i) => { if (own[i].length) return own[i]; const c = Math.cos(p.turn), k = Math.sin(p.turn), side = i % 2 ? 1 : -1; return [{ name: 'campkit', x: p.x + c * 4.4 - k * 1.5 * side, z: p.z + k * 4.4 + c * 1.5 * side, turn: p.turn + 2 + side }]; })];
}));
export const groundKey = ({ x, z }) => `${x.toFixed(2)} ${z.toFixed(2)}`; // of made/camps.gen.js

// What stands on a site on a date, 'YYYY-MM-DD': [{ name, x, z, turn, size, dye, trim }], tents and what stands about them.
export function campOn(site, date) {
  const d = day(date), out = [];
  for (const s of yearOf(site, +date.slice(0, 4))) {
    if (s.from > d || d >= s.to) continue;
    const p = site.pitches[s.pitch]; out.push({ name: s.name, x: p.x, z: p.z, turn: p.turn + s.swing, size: s.size, dye: s.dye, trim: s.trim });
    if (s.kit) for (const g of KIT.get(site)[s.pitch]) out.push({ ...g, size: 1 });
  }
  return out;
}
