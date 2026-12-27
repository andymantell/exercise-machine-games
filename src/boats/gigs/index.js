// The pilot gigs. Owned by the gigs thread. Entry fields: ../schema.js. Models: public/models/gigs/.
//
// The placeholder is a gig of the standard racing size, for a race before any real gig is in. It is no real boat.
export const GIGS = [
  {
    id: 'placeholder-gig', name: 'Placeholder gig', kind: 'gig', built: null, builder: null, island: null,
    service: [{ from: null, to: null }],
    dims: { length: 9.75, beam: 1.47, draught: 0.3 }, // 32 ft by 4 ft 10 in
    model: null,
    liveries: [{ from: null, to: null, colours: { hull: '#e9e4d6', strake: '#1f4e79', inside: '#b58a55' } }],
    sources: [], estimated: ['everything'],
  },
];
