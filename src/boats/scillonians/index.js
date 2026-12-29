// The Scillonians. Owned by the Scillonian thread. Entry fields: ../schema.js. Models: public/models/scillonians/,
// built by tools/scillonians/. What is known about each ship, and what is not: docs/scillonians.md.
import { shipModel } from './model.js';

const WIKI = 'https://en.wikipedia.org/wiki/';
const GROUP = 'https://islesofscillysteamshipgroup.co.uk/new-vessels/scillonian-4/';

// Newest first: in a year when one took over from another, the new ship is the one that comes in.
export const SCILLONIANS = [
  {
    id: 'scillonian-iii', name: 'Scillonian III', kind: 'ship',
    built: 1977, builder: 'Appledore Shipbuilders, yard no. 421', island: "St Mary's",
    service: [{ from: 1977, to: 2026, role: 'Penzance to St Mary\'s, passengers and cargo' }], // 19 May 1977 to 8 November 2026
    dims: { length: 68.0, beam: 11.85, draught: 2.89 },
    model: { build: ({ livery }) => shipModel(`scillonian-iii-${livery.model ?? livery.from}`, livery.from >= 2010 ? 'scillonian-iii-wear' : 'scillonian-iii-wear-light') },
    liveries: [
      { from: 1977, to: 1989, name: 'As built: white, with buff funnel, crane, davits and masts', colours: {} },
      { from: 1990, to: 1991, name: 'Dark blue lower hull, blue funnel with a white band and the house flag, blue crane and davits', colours: { hull_low: '#344a94', lettering: '#eeeeea' } },
      { from: 1992, to: 1999, model: 1990, name: 'White hull again, still with the blue funnel, crane and davits', colours: {} },
      { from: 2000, to: 2009, name: 'Buff again, with the house flag on the funnel', colours: {} },
      { from: 2010, to: null, name: 'White funnel with a black top and the company\'s mark', colours: {} },
    ],
    sources: ['1977 general arrangement drawings, https://commons.wikimedia.org/wiki/Category:Scillonian_III_(ship,_1977)', `${WIKI}RMV_Scillonian_III`],
    estimated: ['liveries', 'model'],
    notes: 'The order of her colours is recorded but not the years: 1990, 1992 and 2000 are "around 1990" and "the early 2000s" made into numbers. Her lower hull was dark blue for two seasons around 1990: which two is a guess. Her shape under water is a guess between keel, beam and deck.',
  },
  {
    id: 'scillonian-iv', name: 'Scillonian IV', kind: 'ship',
    built: 2026, builder: 'Piriou, Vietnam', island: "St Mary's",
    service: [{ from: 2027, to: null, role: 'Penzance to St Mary\'s, passengers and cargo' }], // due March 2027
    dims: { length: 74.85, beam: 12.8, draught: 3.0 },
    model: { build: () => shipModel('scillonian-iv') },
    liveries: [{ from: 2026, to: null, name: 'As delivered', colours: {} }],
    sources: [GROUP, `${WIKI}Scillonian_IV`, 'https://www.bairdmaritime.com/passenger/ferry/scillonian-iv-ferry-technical-acceptance'],
    estimated: ['service', 'model', 'liveries'],
    notes: '74.85 m is taken to include the hull vane behind her stern: that is the scale at which her published beam and draught also come out right. Her hull alone is then about 72 m, the other length quoted for her. Not in service until March 2027, so the date in `service` is a plan.',
  },
  {
    id: 'scillonian-ii', name: 'Scillonian (1956)', kind: 'ship',
    built: 1955, builder: 'John I. Thornycroft, Woolston', island: "St Mary's",
    service: [{ from: 1956, to: 1977, role: 'Penzance to St Mary\'s, passengers and cargo' }], // 28 March 1956 to 19 May 1977
    dims: { length: 63.55, beam: 9.37, draught: 2.84 },
    model: { build: ({ livery }) => shipModel(`scillonian-ii-${livery.from}`) },
    liveries: [
      { from: 1956, to: 1964, name: 'As built: white with green boot topping, buff funnel and masts', colours: {} },
      { from: 1965, to: null, name: 'With the islands\' crest and blue streaks on her bow', colours: {} },
    ],
    sources: ['I. R. Stair, scale plan and article for Ship Plans, https://freeshipplans.com', `${WIKI}Scillonian_(1955)`, 'http://www.simplonpc.co.uk/IsleOfScillySC.html'],
    estimated: ['liveries'],
    notes: 'The crest and streaks are on some colour postcards and not on the earlier black and white ones: the cards are undated, so 1965 is a guess.',
  },
  {
    id: 'scillonian-i', name: 'Scillonian (1926)', kind: 'ship',
    built: 1925, builder: 'Ailsa Shipbuilding, Troon, yard no. 396', island: "St Mary's",
    service: [{ from: 1926, to: 1956, role: 'Penzance to St Mary\'s, passengers and cargo' }], // 2 February 1926 to March 1956
    dims: { length: 54.5, beam: 8.75, draught: 2.6 },
    model: { build: () => shipModel('scillonian-i') },
    liveries: [{ from: 1926, to: null, name: 'White, with buff funnel and varnished bridge', colours: {} }],
    sources: ['The Engineer, 1956, vol. 201 p. 567, https://www.gracesguide.co.uk/SS_Scillonian', 'J. Gibson postcard no. 652', `${WIKI}Scillonian_(1925)`],
    estimated: ['dims', 'model', 'liveries'],
    notes: 'Read from two black and white photographs. Her registered length is 170.7 ft (52.0 m); the 2.5 m of counter beyond it, her draught, her hull under water, her starboard side and every colour are estimates. How she was painted in the war is not known.',
  },
];

// The freight ship, and when she is the one at the quay. Built by tools/close/gry.py.
const NEWS = 'https://islesofscillysteamshipgroup.co.uk/corporate/latest-news/menawethan-enters-service/';
export const FREIGHT = [
  {
    id: 'gry-maritha', name: 'Gry Maritha', kind: 'ship',
    built: 1981, builder: 'Moen Slip, Norway', island: "St Mary's",
    service: [{ from: 1989, to: 2026, role: 'Penzance to St Mary\'s, freight' }], // Menawethan took over on 13 July 2026
    dims: { length: 37.6, beam: 9.82, draught: 3.63 },
    model: { url: 'models/close/gry-lite.glb', fine: 'models/close/gry.glb' },
    liveries: [
      { from: 1989, to: 1999, name: 'Navy hull, white upperworks and crane', colours: {}, url: 'models/close/gry-1990-lite.glb', fine: 'models/close/gry-1990.glb' },
      { from: 2000, to: null, name: 'Blue hull, buff houses and crane, blue band round the wheelhouse', colours: {} },
    ],
    sources: [`${WIKI}Gry_Maritha`, NEWS, 'https://www.flickr.com/photos/traumahawk/20788379169/', 'https://www.geograph.org.uk/photo/3241852', 'https://www.geograph.org.uk/photo/2174967', 'https://www.geograph.org.uk/photo/2174969',
      'https://www.flickr.com/photos/jhluxton/43115991590/', 'https://www.flickr.com/photos/jhluxton/44213619974/', 'https://www.flickr.com/photos/jhluxton/44934247011/'],
    estimated: ['liveries', 'model: what is under water, the port side of her deck, and her cargo'],
    notes: 'Navy and white in photographs of 1990 and 1993, blue and buff from 2009: 2000 for the change is a guess. Her name on the side was white in 2012 and yellow in 2015, and is drawn yellow for all her blue years.',
  },
];

// Is it her at the quay, and not the Scillonian? Her timetables of November 2023 and March 2024 bring her in on the evenings of Monday, Wednesday and
// Friday and take her out about half past nine the next morning. In winter the Scillonian is laid up, and she is there whatever the hour (judged: weather and tide move her days about).
export function freightIsIn({ year, date = null, time = null }) {
  if (!date || !FREIGHT.some((b) => b.service.some((s) => year >= s.from && year <= s.to))) return false;
  const [, month, day] = date.split('-').map(Number), md = month * 100 + day;
  if (year === 2026 && md >= 713) return false;
  if (md >= 1109 || md < 315) return true;
  if (!time) return false;
  const [h, m] = time.split(':').map(Number), hour = h + m / 60, weekday = new Date(`${date}T12:00Z`).getUTCDay();
  return hour >= 19 ? [1, 3, 5].includes(weekday) : hour < 9.75 && [2, 4, 6].includes(weekday);
}
