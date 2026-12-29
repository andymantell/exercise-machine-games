// Star of Life, the boat ambulance of the Isles of Scilly. Built by tools/close/star.py; where she lies and goes is in calls.js. Sources and guesses: docs/ferries.md, "Star of Life".
export const AMBULANCES = [
  {
    id: 'star-of-life', name: 'Star of Life', kind: 'ship',
    built: 2003, builder: 'Alnmaritec', island: "St Mary's",
    service: [{ from: 2003, to: null, role: 'Boat ambulance for the off islands' }],
    dims: { length: 11.4, beam: 4.9, draught: 0.55 },
    model: { url: 'models/close/star-lite.glb', fine: 'models/close/star.glb' },
    liveries: [
      { from: 2003, to: 2009, name: 'Yellow over a green hull, green chequers, AMBULANCE along her side', colours: {}, url: 'models/close/star-old-lite.glb', fine: 'models/close/star-old.glb' },
      { from: 2010, to: null, name: 'All yellow, green blocks along the roof', colours: {} },
    ],
    sources: ['https://www.ukemergency.co.uk/?p=3227', 'https://www.geograph.org.uk/photo/305054', 'https://www.geograph.org.uk/photo/2373517', 'https://www.geograph.org.uk/photo/3095433', 'https://www.geograph.org.uk/photo/5849645', 'https://www.geograph.org.uk/photo/6285534',
      'https://www.simplonpc.co.uk/Scilly2008.html', 'https://www.find-tender.service.gov.uk/Notice/058714-2025'],
    estimated: ['liveries', 'dims: beam and draught', 'model: her starboard side where no photograph shows it, and what is inside'],
    notes: 'Green hull in photographs of 2003, 2006 and July 2008, all yellow by April 2011: 2010 for the change is a guess. New in 2003 she had a higher rail at her bow and a metal gate in her side, both gone by 2006 and not drawn. The beam, over her fenders, is measured from six photographs.',
  },
];
