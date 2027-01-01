// Where the islands' boats lie when they are not out: the typical boats read from aerial photographs (made/harbours.gen.js) and each island's own launches at home.
// No three.js, so tests and tools can read it. docs/harbours.md says what is seen, judged and guessed.
//
// A place is its mooring: { x, z }. The boat lies back from it, bow up to it, whichever way the wind has her.
import { BOATS, boatsIn } from '../boats/catalogue.js';
import MADE from './made/harbours.gen.js';

export const HARBOURS = [
  { id: 'mary', name: "St Mary's Pool", x: 400, z: -850, reach: 420 },
  { id: 'grimsby', name: 'New Grimsby and Bryher', x: -1480, z: -5300, reach: 560 },
  { id: 'tean', name: 'Tean Sound', x: 1400, z: -6050, reach: 260 },
  { id: 'martins', name: "Higher Town, St Martin's", x: 3230, z: -5190, reach: 230 },
  { id: 'agnes', name: 'Porth Conger, St Agnes', x: -1540, z: 1370, reach: 120 },
];

// The typical boats (tools/close/moorings.py): long, m, and from her bow to her mooring.
export const KINDS = {
  angler: { long: 5.85, lead: 1.7, draught: 0.32 }, pilothouse: { long: 6.4, lead: 1.7, draught: 0.38 }, cuddy: { long: 4.95, lead: 1.7, draught: 0.24 }, punt: { long: 4.25, lead: 1.7, draught: 0.2 },
  rib: { long: 6.3, lead: 1.7, draught: 0.4 }, speedboat: { long: 6.7, lead: 1.7, draught: 0.42 }, launch: { long: 8.4, lead: 1.9, draught: 0.7 }, cruiser: { long: 11.6, lead: 2.2, draught: 0.95 },
  fishing: { long: 8.3, lead: 1.9, draught: 0.8 }, sloop: { long: 9.8, lead: 2.2, draught: 1.1 }, ketch: { long: 12.8, lead: 2.4, draught: 1.3 }, daysailer: { long: 6.3, lead: 1.9, draught: 0.45 },
};

// Where each launch lies at home, as the middle of her with her bow to `bow` (degrees true of the compass, by the grid). sure: 'seen', she is in a photograph there; 'likely', a boat like
// her is; 'told', the harbour is known but not the spot; 'guess', only the island is known.
const mary = (x, z, sure) => ({ at: 'mary', x, z, bow: 209, sure });
export const HOMES = {
  'sea-king': [{ ...mary(505, -942.7, 'seen'), from: 1998 }, { ...mary(505, -942.7, 'guess'), to: 1997 }], 'guiding-star': [mary(336.5, -949.1, 'likely')], seahorse: [mary(475.5, -958.7, 'likely')], 'golden-spray': [mary(384, -1003.4, 'likely')],
  kingfisher: [mary(420.9, -972.4, 'likely')], sapphire: [mary(449.4, -983.9, 'likely')], bluehunter: [mary(430.2, -913.2, 'likely')], crusader: [mary(444.7, -932, 'guess')],
  meridian: [mary(479, -990, 'guess')], osprey: [mary(509, -977, 'guess')], britannia: [{ ...mary(494, -906, 'likely'), from: 1998 }, { ...mary(494, -906, 'guess'), to: 1997 }], surprise: [mary(362, -978, 'guess')],
  calypso: [mary(375.2, -937.6, 'guess')], seaquest: [mary(403, -936, 'guess')], 'swordfish-ii': [mary(421, -940, 'guess')], 'lily-of-laguna': [mary(430.2, -913.2, 'guess')], 'southern-queen': [mary(509, -977, 'guess')],
  'kingsley-ii': [mary(403, -936, 'guess')], buccaneer: [mary(375.2, -937.6, 'guess')], 'black-swan': [mary(444.7, -932, 'guess')], nemo: [mary(444.7, -932, 'guess')], gondolier: [mary(479, -990, 'guess')],
  pegasus: [mary(352, -925, 'told')], gallos: [mary(387.2, -919.9, 'guess')], 'green-ketch': [mary(440, -850, 'guess')],
  karenza: [{ at: 'grimsby', x: -1322, z: -5290, bow: 200, sure: 'guess' }], sc169: [{ at: 'grimsby', x: -1352, z: -5300, bow: 200, sure: 'guess' }],
  voyager: [{ at: 'tean', x: 1338, z: -6150, bow: 209, sure: 'told' }], lightning: [{ at: 'tean', x: 1310, z: -6040, bow: 209, sure: 'told' }], commodore: [{ at: 'tean', x: 1330, z: -6112, bow: 209, sure: 'told' }], 'commodore-brown': [{ at: 'tean', x: 1330, z: -6112, bow: 209, sure: 'told' }],
  enterprise: [{ at: 'tean', x: 1322, z: -6076, bow: 209, sure: 'told', to: 2007 }, { at: 'agnes', x: -1530, z: 1360, bow: 240, sure: 'guess', from: 2008 }],
  'spirit-of-st-agnes': [{ at: 'agnes', x: -1545, z: 1390, bow: 240, sure: 'guess' }],
  cyclone: [{ at: 'grimsby', x: -1330, z: -5330, bow: 200, sure: 'guess' }], faldore: [{ at: 'grimsby', x: -1350, z: -5355, bow: 200, sure: 'guess' }],
  hurricane: [{ at: 'grimsby', x: -1690, z: -5235, bow: 200, sure: 'guess' }], firethorn: [{ at: 'grimsby', x: -1660, z: -5265, bow: 200, sure: 'guess' }],
};
export const LEAD = 3; // m from a launch's stem to her mooring

export const along = (bow) => { const h = ((180 - bow) * Math.PI) / 180; return { x: Math.sin(h), z: Math.cos(h), heading: h }; }; // bow: degrees from north. Heading 0 is +z, south
export const berth = (home, long) => { const d = along(home.bow), l = long / 2 + LEAD; return { x: home.x + d.x * l, z: home.z + d.z * l }; };
// Her middle, with her mooring at x, z, `back` metres ahead of it, and her heading h.
export const lying = (x, z, back, h, out = {}) => { out.x = x - Math.sin(h) * back; out.z = z - Math.cos(h) * back; return out; };

// The launches at home in a year: those in service whose places are known, and the working boats, which are there whatever year the race is (Andy, 2026-12-29). away: ids of those that are out, as when they follow a race.
export function atHome(year, away = new Set()) {
  return [...boatsIn(year, ['ferry', 'pleasure']), ...BOATS.filter((b) => b.kind === 'work')].filter((b) => !away.has(b.id)).flatMap((boat) => {
    const home = HOMES[boat.id]?.find((h) => (h.from ?? -Infinity) <= year && year <= (h.to ?? Infinity));
    const at = home && MADE.launches[`${boat.id} ${home.at}${home.to ? ` to ${home.to}` : ''}`]; // clear of everybody: tools/harbours/layout.mjs
    return at ? [{ boat, home, x: at[0], z: at[1], back: boat.dims.length / 2 + LEAD }] : [];
  });
}
