// What the time of year does to the plants: bracken, thrift, heather, the narcissus fields, the grass, and what flowers in gardens. No three.js and no page, so the
// worker and Node can use it. Sources for the months, and which are judged: docs/seasons.md.
// The islands are modelled as in June and July. Without a date ('drawn': the photo map, and stills that ask for no date) they stay exactly so, with every garden in flower.

const YEAR = [0, 31, 59, 90, 120, 151, 181, 212, 243, 273, 304, 334]; // days before each month
export const dayOf = (date) => { const [m, d] = date.slice(-5).split('-').map(Number); return YEAR[m - 1] + d; }; // 'YYYY-MM-DD' or 'MM-DD': 1 to 365, as in a year without a leap day
export const dateOf = (day) => { const m = YEAR.findLastIndex((n) => n < day); return `${String(m + 1).padStart(2, '0')}-${String(day - YEAR[m]).padStart(2, '0')}`; };

// The date the plants, the tents and whatever else follows the year go by, or null for the islands as modelled. ctx.season: 'drawn', a date, or nothing, for the sea's own day.
export function dateFor(ctx, sea) { return ctx.season === 'drawn' ? null : ctx.season ?? sea?.conditions?.date ?? null; }

// From one day to the next along `knots`, [day, value], round the end of the year.
function along(knots, day) {
  const k = knots.map(([d, v]) => [dayOf(d), v]).sort((a, b) => a[0] - b[0]), i = k.findIndex(([d]) => d > day), b = i < 0 ? [k[0][0] + 365, k[0][1]] : k[i], a = i > 0 ? k[i - 1] : i < 0 ? k.at(-1) : [k.at(-1)[0] - 365, k.at(-1)[1]];
  return a[1] + ((b[1] - a[1]) * (day - a[0])) / (b[0] - a[0]);
}

const DEAD = [['04-28', 1], ['05-12', 0.72], ['05-28', 0.2], ['06-08', 0], ['09-01', 0], ['09-22', 0.35], ['10-15', 0.8], ['11-10', 1]]; // the share of bracken fronds that are dead or dying
const AGE = [['07-10', 0], ['09-25', 0], ['11-01', 0.55], ['12-20', 1], ['04-28', 1.6], ['06-08', 1.6]]; // the colour of those: 0 yellow, 1 russet, 2 grey-brown
const TALL = [['04-28', 0.3], ['05-12', 0.5], ['06-08', 1], ['10-10', 1], ['11-15', 0.75], ['01-10', 0.42]]; // how high it stands: dead fronds sink together
const THRIFT = [['04-08', 0], ['04-28', 0.45], ['05-10', 1], ['06-12', 1], ['07-05', 0.45], ['07-31', 0.08], ['08-12', 0]]; // the share of its heads that are pink
const HEATHER = [['06-20', 0], ['07-20', 0.5], ['08-08', 1], ['09-05', 1], ['10-10', 0]];
const LUSH = [['05-25', 0], ['09-20', 0], ['11-15', 1], ['04-10', 1]]; // how much greener grass is than at midsummer
const LEAF = [['09-25', 0], ['11-01', 0.8], ['12-10', 1], ['04-25', 1], ['06-08', 0]]; // how far up the narcissus leaves are

// The narcissi of the fields: their months by the growers' list; colours (petals, cup) judged from what each kind is like; `share`: how much of the fields each has, judged, with Soleil d'Or the commonest.
// Fields are picked in bud, so a field in its first weeks shows less colour than one let go.
export const NARCISSI = [
  { name: "Soleil d'Or", from: '11-01', to: '02-28', petal: 0xf0c31c, cup: 0xea8a10, share: 0.28 },
  { name: 'Paper White', from: '10-01', to: '02-28', petal: 0xf3f2ea, cup: 0xf1efe2, share: 0.12 },
  { name: 'Innisidgen', from: '10-01', to: '11-30', petal: 0xf0c83a, cup: 0xe88a1c, share: 0.07 },
  { name: 'Hugh Town', from: '11-01', to: '02-28', petal: 0xf2cc2c, cup: 0xe87a14, share: 0.1 },
  { name: 'Grand Primo', from: '12-01', to: '02-28', petal: 0xefeedd, cup: 0xe9dc8c, share: 0.1 },
  { name: 'Avalanche', from: '12-01', to: '03-31', petal: 0xf2f1e8, cup: 0xeecb3c, share: 0.1 },
  { name: 'Erlicheer', from: '12-01', to: '04-30', petal: 0xf1ead2, cup: 0xeadfae, share: 0.05 },
  { name: 'Royal Connection', from: '02-01', to: '03-31', petal: 0xefc92a, cup: 0xe8791a, share: 0.06 },
  { name: 'Geranium', from: '03-01', to: '03-31', petal: 0xf2f1ea, cup: 0xe2701c, share: 0.06 },
  { name: 'Golden Dawn', from: '03-01', to: '04-30', petal: 0xf1d23c, cup: 0xeda51e, share: 0.06 },
];
// How full a kind's fields are on a day, 0 to 1: up over its first three weeks, and gone in ten days after its last.
export function bloomOf({ from, to }, day) {
  const a = dayOf(from), long = (dayOf(to) - a + 365) % 365, t = (day - a + 365) % 365, s = (v) => { const k = Math.min(1, Math.max(0, v)); return k * k * (3 - 2 * k); };
  return t > 365 - 5 ? 0.04 : t < long ? 0.12 + 0.88 * s(t / Math.max(21, long * 0.45)) : 1 - s((t - long) / 10);
}

// What the shaders go by on a date; null gives the islands as modelled.
export function seasonOf(date) {
  if (!date) return { dead: 0, age: 0, tall: 1, thrift: 0, heather: 0, lush: 0, leaf: 0, bloom: NARCISSI.map(() => 0) };
  const d = dayOf(date);
  return { dead: along(DEAD, d), age: along(AGE, d), tall: along(TALL, d), thrift: along(THRIFT, d), heather: along(HEATHER, d), lush: along(LUSH, d), leaf: along(LEAF, d), bloom: NARCISSI.map((n) => bloomOf(n, d)) };
}

// What there is to see on a day, for the menu.
export function plantsOn(date) {
  const s = seasonOf(date), d = dayOf(date), out = [Math.max(...s.bloom) > 0.5 && 'narcissi in the fields', s.thrift > 0.4 && 'thrift by the sea', between(d, '07-01', '09-10') && 'agapanthus in gardens', s.heather > 0.4 && 'heather on the downs', s.dead > 0.95 ? 'bracken brown' : s.dead > 0.1 && (d > 200 ? 'bracken turning' : 'new bracken coming up')].filter(Boolean);
  const words = out.join(', '); return words ? `${words[0].toUpperCase()}${words.slice(1)}.` : 'Everything green.';
}

// Gardens are built as solid shapes by the worker (garden.js), so they change by steps: a plant of a kind here is made as another out of its months. [kind, from, to, otherwise], or two such for one that changes twice.
const WHEN = {
  agapanthus: ['07-01', '09-10', 'agapleaves'], whiteagapanthus: ['07-01', '09-10', 'agapleaves'],
  thrift: ['04-20', '07-20', 'fadedthrift'], foxglove: ['05-25', '09-10', null], montbretia: ['07-10', '09-25', 'tuft'], redmontbretia: ['07-10', '09-25', 'tuft'],
  bluebells: ['04-10', '05-31', null], whitebells: ['01-20', '06-05', null],
};
const LIVING = ['fern', 'brightfern'], DYING = ['goldfern', 'brownfern'];
const between = (day, from, to) => { const a = dayOf(from), b = dayOf(to); return a <= b ? day >= a && day <= b : day >= a || day <= b; };
const fernOn = (day) => (between(day, '05-20', '09-21') ? 'green' : between(day, '09-22', '10-24') ? 'gold' : 'brown');

// The state of everything built so, as one word: squares are made afresh only when it changes. '' is as modelled.
export function gardenState(date) {
  if (!date) return ''; const d = dayOf(date), leaf = along(LEAF, d), sol = bloomOf(NARCISSI[0], d);
  return [Object.values(WHEN).map(([a, b]) => +between(d, a, b)).join(''), fernOn(d), sol > 0.5 ? 'flower' : leaf > 0.4 ? 'leaf' : 'bare'].join(' ');
}
let state = '', out = null;
export function setGarden(now = '') {
  state = now; if (!now) { out = null; return; } const [flags, ferns, field] = now.split(' '); out = { kinds: new Map(), ferns, field };
  Object.entries(WHEN).forEach(([kind, [, , other]], i) => { if (flags[i] === '0') out.kinds.set(kind, other); });
  for (const k of LIVING) if (ferns !== 'green') out.kinds.set(k, `${ferns}fern`);
  for (const k of DYING) if (ferns === 'green') out.kinds.set(k, 'fern'); else out.kinds.set(k, `${ferns}fern`);
}
export const gardenNow = () => state;
// The kind a plant is made as now; null: nothing of it shows.
export const kindNow = (kind) => (out?.kinds.has(kind) ? out.kinds.get(kind) : kind);
export const fernsNow = () => out?.ferns ?? null; // 'green', 'gold', 'brown', or null as modelled
export const fieldNow = () => out?.field ?? 'flower'; // of the narcissus fields made by hand (flowerfield.js), which are Soleil d'Or: 'flower', 'leaf', 'bare'
