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
    model: { build: ({ livery }) => shipModel(`scillonian-iii-${livery.model ?? livery.from}`) },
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
