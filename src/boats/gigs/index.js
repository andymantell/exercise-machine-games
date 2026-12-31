// The pilot gigs of Scilly. Entry fields: ../schema.js. What each fact and colour rests on: docs/gigs.md.
//
// The models are built from numbers at load time (build.js), so one set of lines makes every gig, at her own length
// and beam and in the paint she wore that year. Beside the schema's fields:
//   service                           the years she was on Scilly, so not Newquay's years (1953 to 1963) of the old gigs
//   look: { pins?, fender? }          fittings that differ (build.js)
//   training: true                    a club's training gig: the player can choose her, the islands' own field never has her
//   livery.colours                    hull, bottom, band (the top plank), strake (the rubbing strake under it), rail,
//                                     inside, thwart, rudder, rudderEdge?, blade, tip? (of the blade); paint.js says what each covers
//   livery.boot                       how far the bottom paint comes up above the waterline, metres
//   livery.name / transom             the lettering: { text, colour, shadow?, face: 'block' | 'serif' | 'italic', height, gap? }
//   livery.photos                     the photographs the colours were read from (cornishmemory.com/item/<id>)
import { buildGig } from './build.js';

const FT = 0.3048;
const ft = (f, i = 0) => +((f + i / 12) * FT).toFixed(3);
const STANDARD = { length: ft(32), beam: ft(4, 10), draught: 0.3 }; // the racing standard, taken off Treffry (1838)

const STMARYS = 'https://stmarysgigclub.com/our-gigs/';
const STMARTINS = 'https://www.stmartinsscilly.co.uk/gig-racing.html';
const TRESBRY = 'https://trescobryhergigclub.co.uk/gigs/';
const PORTHS = 'https://github.com/pyscajor/PorthsAndGigs';
const ARCHIVE = 'http://www.scillyarchive.com/page/pilot_gigs.html';
const CPGA = 'https://www.cornishmemory.com/collections'; // Cornish Pilot Gig Association and Gibson collections
const CETEWAYO = 'https://www.wpgc.uk/cetewayo.html';

const WHITE = '#ece9df', WOOD = '#a8713a', VARNISH = '#8a5427', PALE = '#d9d5c6', OAR = '#c08a4e', BLACK = '#17181a';
const block = (text, colour, more) => ({ text, colour, face: 'block', height: 0.19, ...more });
const roman = (text, colour, more) => ({ text, colour, face: 'roman', height: 0.215, from: 0.7, ...more });
const sloped = (text, colour, more) => ({ text, colour, face: 'sloped', height: 0.23, from: 0.75, ...more });
const serif = (text, colour, more) => ({ text, colour, face: 'serif', height: 0.21, ...more });

function gig(g) {
  const dims = { ...STANDARD, ...g.dims };
  return {
    kind: 'gig', built: null, builder: null, island: null, sources: [], ...g, dims,
    mass: g.mass ?? 950, // hull about 356 kg (7 cwt), seven people and the gear
    model: { build: (o) => buildGig({ dims, look: g.look, liveries: g.liveries }, o) },
    liveries: g.liveries.map((l) => ({ ...l, colours: { inside: WHITE, thwart: WHITE, rail: l.colours.band ?? l.colours.hull, band: l.colours.hull, rudder: l.colours.hull, blade: OAR, ...l.colours } })),
    estimated: ['dims.draught', 'mass', ...(g.dims ? [] : ['dims (the racing standard)']), ...(g.estimated ?? [])],
  };
}

export const GIGS = [
  gig({
    id: 'dolphin', name: 'Dolphin', built: 1969, builder: 'Tom Chudleigh, St Mary\'s', island: "St Martin's",
    service: [{ from: 1969, to: null }],
    liveries: [
      { from: 1969, to: 2011, boot: 0.07, colours: { hull: '#a9b0b1', bottom: '#4f9fd0', strake: '#2a5c98', inside: '#dfe6ea', rudder: '#b9c4ca' },
        name: block('DOLPHIN', '#f4f5f2', { shadow: '#5f97bd', gap: 2.1 }), transom: { left: 'DOLPHIN', right: 'SCILLY', colour: '#3c4a5c' },
        photos: ['CPGA_GKING_027', 'CPGA_PUDDI_227', 'CPGA_PUDDI_270', 'GIBS94_065', 'CPGA_GAGE_210'] },
      { from: 2011, to: null, boot: 0.07, fender: '#eef0ee', colours: { hull: '#8794a0', bottom: '#1f62ad', strake: '#2475cf', inside: '#dfe6ea', rudder: '#8794a0' },
        name: block('DOLPHIN', '#f4f5f2', { shadow: '#2f6fb5', height: 0.21, stroke: 1.35, gap: 2.35, from: 0.85 }), transom: { left: 'DOLPHIN', right: 'SCILLY', colour: '#f4f5f2' },
        photos: ['six of Andy\'s own, not in the repo'] },
    ],
    sources: [STMARTINS, PORTHS, CPGA], estimated: ['liveries before 1983', 'the year of the bluer paint (2010 has the old one)', 'her rudder and transom in it'],
    notes: 'The club and the Porths and Gigs project say 1969; the captions of the gig association\'s photographs say 1968. Silver grey in every colour photograph found, 1983 to 2010.',
  }),
  gig({
    id: 'serica', name: 'Serica', built: 1967, builder: 'Tom Chudleigh, St Mary\'s', island: "St Mary's",
    service: [{ from: 1967, to: null }],
    liveries: [
      { from: 1967, to: null, boot: 0.06, colours: { hull: '#141c33', bottom: WHITE, strake: '#e2b93b' }, name: block('SERICA', '#e8c23f'),
        photos: ['CPGA_GKING_001', 'CPGA_GKING_016', 'CPGA_PUDDI_332', 'CPGA_PUDDI_060'] },
    ],
    sources: [STMARYS, PORTHS, CPGA], estimated: ['liveries before 1976 and after 1999'],
    notes: 'The first gig built in the 20th century for racing, on the lines of Bonnet (Jenkins, by way of Porths and Gigs). Her letters look white in photographs of 1986.',
  }),
  gig({
    id: 'nornour', name: 'Nornour', built: 1971, builder: 'Gerald Pearn, Looe', island: "St Mary's",
    service: [{ from: 1971, to: null }],
    liveries: [
      { from: 1971, to: null, boot: 0.06, colours: { hull: '#ebe8de', bottom: '#9c3a22', strake: '#ebe8de' }, name: block('NORNOUR', '#b03a24'),
        photos: ['CPGA_GKING_001', 'CPGA_PUDDI_104', 'CPGA_PUDDI_279', 'CPGA_FLE_015'] },
    ],
    sources: [STMARYS, PORTHS, CPGA], estimated: ['liveries before 1976 and after 2011'],
    notes: 'Said by her club to be a plank higher than usual; the model does not show it yet.',
  }),
  gig({
    id: 'shah', name: 'Shah', built: 1873, builder: 'Peters, St Mawes', island: 'St Agnes',
    service: [{ from: 1873, to: 1954 }, { from: 1963, to: null }],
    liveries: [
      { from: 1873, to: 1962, boot: 0.05, colours: { hull: BLACK, bottom: BLACK, strake: PALE, inside: PALE }, name: null },
      { from: 1963, to: null, boot: 0.1, colours: { hull: '#2467a8', bottom: WHITE, strake: WHITE }, name: block('SHAH', '#f2f2ec'),
        photos: ['CPGA_GKING_014', 'GIBS95_207', 'CPGA_PUDDI_047', 'CPGA_HITCH_020', 'CPGA_FLE_036'] },
    ],
    sources: [PORTHS, CPGA, CETEWAYO], estimated: ['liveries before 1978'],
    notes: 'One source gives 1872. Bought by Newquay in 1954, lent back to St Agnes in 1963 and later sold to them.',
  }),
  gig({
    id: 'czar', name: 'Czar', built: 1879, builder: 'Peters, St Mawes', island: 'Bryher',
    service: [{ from: 1879, to: null }],
    liveries: [
      { from: 1879, to: 1961, boot: 0.05, colours: { hull: '#1c1d1f', bottom: '#1c1d1f', strake: PALE, inside: PALE }, name: null, photos: ['NMM G13986 (1910, black and white)'] },
      { from: 1962, to: 2000, boot: 0.06, colours: { hull: '#b3202a', bottom: WHITE, strake: '#e0a63a', band: '#b3202a', rail: '#e0a63a' }, name: block('CZAR', '#f2f2ec'),
        photos: ['CPGA_GKING_017', 'GIBS90_071', 'GIBS94_065'] },
      { from: 2001, to: 2010, boot: 0.06, colours: { hull: '#c81d25', bottom: WHITE, strake: WHITE, rail: WHITE }, name: serif('CZAR', '#f2f2ec'), photos: ['Porths and Gigs, "Czar racing over a century later"'] },
      { from: 2011, to: null, boot: 0.06, fender: '#f1f1ee', colours: { hull: '#a81e1b', bottom: WHITE, band: '#f1f1ee', rail: '#f1f1ee', strake: '#1c2240', head: '#f1f1ee' }, name: sloped('CZAR', '#f2f2ec'), photos: ['one of Andy\'s own, not in the repo'] },
    ],
    sources: [TRESBRY, PORTHS, CPGA], estimated: ['liveries before 1978', 'the years her yellow trim became white and her top plank after it'],
    notes: 'The only historic gig never kept away from Scilly. First fitted for seven oars; raced with six. Kept by Bryher and Tresco together.',
  }),
  gig({
    id: 'golden-eagle', name: 'Golden Eagle', built: 1870, builder: 'Peters, St Mawes', island: "St Mary's",
    dims: { length: ft(30, 4), beam: ft(4, 10) },
    service: [{ from: 1870, to: 1953, island: 'Bryher' }, { from: 1964, to: null }],
    liveries: [
      { from: 1870, to: 1953, boot: 0.05, colours: { hull: BLACK, bottom: BLACK, strake: PALE, inside: PALE }, name: null },
      { from: 1954, to: 1964, boot: 0.05, colours: { hull: '#b4481f', bottom: WHITE, strake: WHITE, rail: WHITE }, name: block('GOLDEN EAGLE', '#e9d9b0', { height: 0.16 }), photos: ['Charles Woolf slide, Newquay 1956 (Porths and Gigs)'] },
      { from: 1965, to: 2005, boot: 0.05, colours: { hull: '#dc9a1c', bottom: '#dcd6c0', strake: '#dc9a1c' }, name: block('GOLDEN EAGLE', '#1d1a14', { height: 0.16 }), photos: ['CPGA_GKING_016', 'CPGA_GKING_032', 'CPGA_PUDDI_283', 'CPGA_PUDDI_028'] },
      { from: 2006, to: null, boot: 0.05, colours: { hull: '#ecd534', bottom: WHITE, strake: WHITE }, name: serif('GOLDEN EAGLE', '#8a7420', { height: 0.16 }), photos: ['CPGA_GAGE_204'] },
    ],
    sources: [STMARYS, PORTHS, CPGA], estimated: ['liveries before 1954', 'the year the yellow was made paler'],
    notes: 'Built 5 ft 2 in wide for Bryher and later narrowed to 4 ft 10 in; the year of that is not known, so she is drawn narrow throughout. Sold back to Scilly in 1964.',
  }),
  gig({
    id: 'bonnet', name: 'Bonnet', built: 1830, builder: 'Peters, St Mawes', island: "St Mary's",
    service: [{ from: 1830, to: 1953, island: "St Martin's, then Bryher and Tresco" }, { from: 1963, to: null }],
    liveries: [
      { from: 1830, to: 1953, boot: 0.05, colours: { hull: BLACK, bottom: BLACK, strake: PALE, inside: PALE }, name: null },
      { from: 1954, to: 1985, boot: 0.06, colours: { hull: '#1f4f37', bottom: WHITE, strake: WHITE, rail: WHITE }, name: block('BONNET', '#f0efe6'), photos: ['Charles Woolf slide, Newquay 1956', 'CPGA_GKING_016', 'CPGA_GKING_022'] },
      { from: 1986, to: null, boot: 0.06, colours: { hull: '#1f7a35', bottom: WHITE, strake: WHITE, band: WHITE, rail: WHITE, thwart: WHITE }, name: block('BONNET', '#f4f4ee'), photos: ['CPGA_DPEARCE_029', 'CPGA_GKING_239'] },
    ],
    sources: [STMARYS, PORTHS, CPGA], estimated: ['liveries before 1954', 'the year the green was made brighter'],
    notes: 'Her club and Porths and Gigs say 1830; some photograph captions say 1838. Newquay lent her back in 1963; sold back in 1973 or 1974.',
  }),
  gig({
    id: 'slippen', name: 'Slippen', built: 1830, builder: 'Peters, St Mawes', island: "St Mary's",
    dims: { length: ft(28), beam: ft(5, 4) },
    service: [{ from: 1830, to: 1869, island: "St Martin's, as Bernice" }, { from: 1869, to: 1953, island: 'St Agnes' }, { from: 1963, to: null, role: 'too heavy to race on a Friday; takes part in the championships' }],
    liveries: [
      { from: 1830, to: 1953, boot: 0.05, colours: { hull: BLACK, bottom: BLACK, strake: PALE, inside: PALE }, name: null },
      { from: 1954, to: 1980, boot: 0.05, colours: { hull: '#dca21f', bottom: '#27577f', strake: '#dca21f' }, name: block('SLIPPEN', '#2b2418'), photos: ['Charles Woolf slide, Newquay 1956'] },
      { from: 1981, to: 2004, boot: 0.06, colours: { hull: '#c23b22', bottom: '#b9d6c9', strake: WHITE, band: WHITE, rail: WHITE }, name: block('SLIPPEN', '#1c1a18'), photos: ['CPGA_GKING_023', 'CPGA_GKING_043'] },
      { from: 2005, to: null, boot: 0.05, colours: { hull: '#1f5fae', bottom: WHITE, strake: WHITE }, name: serif('SLIPPEN', '#f2f2ec'), photos: ['CPGA_GAGE_181'] },
    ],
    sources: [STMARYS, PORTHS, CPGA, ARCHIVE], estimated: ['liveries before 1956', 'the years her colour changed'],
    notes: 'Newquay lent her back in 1963 by the captions, yet she was in Cornwall for filming in 1975; when she came home for good is not settled.',
  }),
  gig({
    id: 'men-a-vaur', name: 'Men-a-Vaur', built: 1983, builder: 'Gerald Pearn, Looe', island: 'Tresco and Bryher',
    service: [{ from: 1983, to: null }],
    liveries: [
      { from: 1983, to: null, boot: 0.05, colours: { hull: '#4f9ac4', bottom: WHITE, strake: WOOD, band: '#4f9ac4', rail: VARNISH, blade: '#efeee8' }, name: block('MEN-A-VAUR', '#13202c', { height: 0.15 }),
        photos: ['CPGA_HITCH_117', 'CPGA_PUDDI_268', 'GIBS95_192'] },
    ],
    sources: [TRESBRY, CPGA], estimated: ['liveries after 1996', 'the lettering (hers is rounded, in lower case)'],
    notes: 'Built to the lines of Shah. Her club says 1983; photograph captions say 1981 and 1983.',
  }),
  gig({
    id: 'islander', name: 'Islander', built: 1989, builder: 'Tom Chudleigh, St Mary\'s', island: "St Mary's",
    service: [{ from: 1989, to: null, role: 'the islands\' championship gig in the 1990s; not raced on Fridays' }],
    liveries: [
      { from: 1989, to: null, boot: 0.06, colours: { hull: '#a51f2b', bottom: WHITE, strake: WHITE }, name: block('ISLANDER', '#f2f2ec', { height: 0.16 }), photos: ['CPGA_PUDDI_274', 'CPGA_FLE_015'] },
    ],
    sources: [STMARYS, ARCHIVE, CPGA], estimated: ['liveries after 2011'],
    notes: 'The first Scilly gig to the 32 ft racing standard, and the last Tom Chudleigh built on the islands. Another source says 1990.',
  }),
  gig({
    id: 'tregarthens', name: "Tregarthen's", built: 1999, builder: 'Jim and Dave Currah, Looe', island: "St Mary's",
    service: [{ from: 1999, to: null, role: 'championship gig' }],
    liveries: [
      { from: 1999, to: null, boot: 0.07, colours: { hull: '#175a70', bottom: WHITE, band: WOOD, rail: VARNISH, strake: '#c8281e' }, name: serif("TREGARTHEN'S", '#f2f2ec'), photos: ['CPGA_GKING_246', 'GIBS99_336', 'CPGA_FLE_040'] },
    ],
    sources: [ARCHIVE, CPGA], estimated: ['liveries after 2014'],
  }),
  gig({
    id: 'dauntless', name: 'Dauntless', built: 2000, builder: 'Richard and Adam Morton', island: "St Martin's",
    service: [{ from: 2000, to: null, role: 'the Morton family\'s' }],
    liveries: [{ from: 2000, to: null, boot: 0.06, colours: { hull: '#e6e3d9', bottom: '#e6e3d9', strake: WOOD, rail: VARNISH }, name: serif('DAUNTLESS', '#2a3340') }],
    sources: [STMARTINS, ARCHIVE, 'https://scillygigs.blogspot.com/2009/'], estimated: ['liveries (no photograph found)', 'which of the Mortons\' two gigs is the one of 2000'],
  }),
  gig({
    id: 'galatea', name: 'Galatea', built: 2001, builder: 'Ralph Bird, Devoran', island: "St Martin's",
    service: [{ from: 2001, to: null }],
    liveries: [
      { from: 2001, to: null, boot: 0.06, fender: '#23379b', colours: { hull: '#1b2f7a', bottom: WHITE, strake: WHITE, rail: WHITE, band: '#b98245', head: WHITE }, name: roman('GALATEA', '#f2f2ec'),
        photos: ['CPGA_FLE_015', 'CPGA_FLE_101', 'six of Andy\'s own, not in the repo'] },
    ],
    sources: [STMARTINS, PORTHS, CPGA], estimated: ['liveries after 2016'],
    notes: 'Carries the transom of Queen (Peters, 1903), the last gig the Peters family built, which lay on St Martin\'s in 1954.',
  }),
  gig({
    id: 'emperor', name: 'Emperor', built: 2002, builder: "Peter Martin, St Mary's", island: 'Tresco and Bryher',
    service: [{ from: 2002, to: null }],
    liveries: [
      { from: 2002, to: null, boot: 0.06, colours: { hull: '#6b2a66', bottom: WHITE, band: '#8a7437', rail: WHITE, strake: '#c2412d', rudder: '#6b2a66' }, name: { text: 'EMPEROR', colour: '#a08c48', face: 'italic', height: 0.2 }, photos: ['CPGA_GAGE_158', 'CPGA_FLE_036', 'CPGA_FLE_061'] },
    ],
    sources: [TRESBRY, CPGA], estimated: ['the lettering (hers is an uncial script)'],
  }),
  gig({
    id: 'emma-louise', name: 'Emma Louise', built: 2004, builder: 'Peter Martin', island: "St Mary's",
    service: [{ from: 2004, to: null }],
    liveries: [
      { from: 2004, to: null, boot: 0, colours: { hull: '#8f5526', bottom: '#8f5526', band: WOOD, rail: VARNISH, strake: VARNISH, inside: '#a5713c', thwart: '#a5713c', rudder: VARNISH }, name: { text: 'Emma Louise', colour: '#efe3c4', face: 'italic', height: 0.17 }, photos: ['CPGA_GKING_260', 'CPGA_BARNI_110', 'CPGA_GAGE_182'] },
    ],
    sources: [PORTHS, CPGA], estimated: ['the lettering'], notes: 'Varnished. The builder is given as of St Mary\'s and as of Gweek.',
  }),
  gig({
    id: 'iron-maid', name: 'Iron Maid', built: 2006, builder: 'Brian Nobbs, Launceston', island: "St Martin's",
    service: [{ from: 2006, to: null, role: 'the Morton family\'s' }],
    liveries: [
      { from: 2006, to: null, boot: 0, colours: { hull: '#5c1a24', bottom: WHITE, band: '#8cc3e6', rail: '#8cc3e6', strake: WHITE }, name: serif('IRON MAID', '#8cc3e6', { height: 0.18 }), photos: ['CPGA_GAGE_146', 'CPGA_GAGE_147'] },
    ],
    sources: [STMARTINS, CPGA], estimated: ['liveries after 2010'],
  }),
  gig({
    id: 'alfie-jenkins', name: 'Alfie Jenkins', built: 2010, builder: "Peter Martin, St Mary's", island: 'Tresco and Bryher',
    service: [{ from: 2010, to: null, role: 'championships only' }],
    liveries: [
      { from: 2010, to: null, boot: 0.06, colours: { hull: '#c8202a', bottom: WHITE, band: WHITE, rail: WHITE, strake: '#1b1c1f' }, name: { text: 'ALFIE JENKINS', colour: '#f2f2ec', face: 'italic', height: 0.2 }, photos: ['CPGA_GAGE_135', 'CPGA_FLE_101'] },
    ],
    sources: [TRESBRY, CPGA], estimated: ['liveries after 2016'],
  }),
  gig({
    id: 'cetewayo', name: 'Cetewayo', built: 2024, builder: 'Patrick Bird', island: 'St Agnes',
    service: [{ from: 2024, to: null }],
    liveries: [
      { from: 2024, to: null, boot: 0.04, colours: { hull: '#eeece4', bottom: '#1b5fb4', band: '#1b66c4', rail: '#1b66c4', strake: '#1b66c4', inside: '#a5662f', thwart: '#a5662f' }, name: { text: 'CETEWAYO', colour: '#1f5c9e', face: 'block', slant: 0.18, height: 0.2 }, photos: ['Porths and Gigs, launch at Perconger 2024 (Julian Pearce)'] },
    ],
    sources: [PORTHS, CETEWAYO],
  }),
  gig({
    id: 'sussex', name: 'Sussex', built: 1886, builder: 'Peters, St Mawes', island: 'Bryher',
    service: [{ from: 1886, to: 1967 }],
    liveries: [
      { from: 1886, to: 1961, boot: 0.05, colours: { hull: BLACK, bottom: BLACK, strake: PALE, inside: PALE }, name: null },
      { from: 1962, to: null, boot: 0.06, colours: { hull: '#e9e6dc', bottom: '#e9e6dc', strake: '#6b4a2c', rail: '#6b4a2c' }, name: block('SUSSEX', '#1c1c1e'), photos: ['BAW_1_044', 'BAW_1_116 (both 1983, black and white)'] },
    ],
    sources: ['https://www.pilotmag.co.uk/pilot-gigs-of-cornwall-and-the-scilly-isles/', CPGA], estimated: ['the year she left Scilly', 'liveries'],
    notes: 'Raced Czar and Campernel in 1962, the race that began the revival on Scilly (Tristan Hick, recorded 2019).',
  }),
  gig({
    id: 'klondyke', name: 'Klondyke', built: 1877, builder: "William Gluyas, St Mary's", island: "St Mary's",
    service: [{ from: 1877, to: 1897, role: 'customs' }, { from: 1897, to: 1938, island: 'St Agnes', role: 'pilots and lighthouse relief' }],
    liveries: [
      { from: 1877, to: null, boot: 0, colours: { hull: '#17191b', bottom: '#17191b', band: '#5c6f78', strake: '#d8cfa8', rail: '#d8cfa8', inside: '#cfc6a4', thwart: '#b99a63' }, name: null, photos: ['CPGA_GAGE_140', 'CPGA_GAGE_145'] },
    ],
    sources: [PORTHS, CPGA], estimated: ['service to 1938', 'dims', 'liveries (as she stands in the museum)'],
  }),
  // St Mary's training gigs (Andy's finding), painted from Andy's photographs of them. Neither is in any championship results posted for 2008 to 2026.
  gig({
    id: 'tearaway', name: 'Tearaway', training: true, island: "St Mary's", look: { fender: false },
    service: [{ from: 2011, to: null, role: 'training' }],
    liveries: [
      { from: 2011, to: null, boot: 0, colours: { hull: '#2a74cc', bottom: '#2a74cc', band: '#f1f1ee', rail: '#f1f1ee', strake: '#f1f1ee', head: '#f1f1ee', blade: '#f2f2ee', tip: '#c9382b' }, name: { text: 'TEARAWAY', colour: '#f2f2ec', face: 'italic', height: 0.2, from: 0.55 }, photos: ['one of Andy\'s own, not in the repo'] },
    ],
    estimated: ['service', 'the paint below the water', 'her shape (taken as the standard one)'],
    notes: 'A St Mary\'s training gig. Her builder and year were not found.',
  }),
  gig({
    id: 'trenya', name: 'Trenya', training: true, island: "St Mary's", look: { fender: false },
    service: [{ from: 2011, to: null, role: 'training' }],
    liveries: [
      { from: 2011, to: null, boot: 0, colours: { hull: '#46aeb0', bottom: '#46aeb0', band: '#f1f1ee', rail: '#f1f1ee', strake: '#5b2f6e', rudderEdge: '#f1f1ee', head: '#f1f1ee' }, name: block('TRENYA', '#f0eef4', { height: 0.2, stroke: 0.8, gap: 1.5, from: 0.75 }), photos: ['one of Andy\'s own, not in the repo'] },
    ],
    estimated: ['service', 'the paint below the water', 'her shape (taken as the standard one)'],
    notes: 'A St Mary\'s training gig. Her builder and year were not found.',
  }),
];
