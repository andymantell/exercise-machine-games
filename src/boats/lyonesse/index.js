// Lyonesse Lady, the launch that takes the freight on from St Mary's to the off islands. Built by tools/close/lyonesse.py; where she goes is in round.js.
const LISTS = 'https://www.islesofscilly-travel.co.uk/wp-content/uploads/';
export const LAUNCHES = [
  {
    id: 'lyonesse-lady', name: 'Lyonesse Lady', kind: 'ship',
    built: 1991, builder: 'Lochabar Marine', island: "St Mary's",
    service: [{ from: 1991, to: null, role: "St Mary's to the off islands, freight" }],
    dims: { length: 15.5, beam: 5.3, draught: 1.2 },
    model: { url: 'models/close/lyonesse-lite.glb', fine: 'models/close/lyonesse.glb' },
    seats: { seats: [[-0.9, 0.75, 2.6, 2.6, 1]] }, // a hand on deck by the crane; whoever steers is behind her windows
    liveries: [
      { from: 1991, to: 2017, name: 'Teal, white band, yellow roof edge', colours: {}, url: 'models/close/lyonesse-teal-lite.glb', fine: 'models/close/lyonesse-teal.glb' },
      { from: 2018, to: null, name: 'Blue, red below, orange-red roof edge', colours: {} },
    ],
    sources: ['https://en.wikipedia.org/wiki/Isles_of_Scilly_Steamship_Company', 'https://www.vesselfinder.com/vessels/details/235021187', 'https://www.flickr.com/photos/traumahawk/20352370424/', 'https://www.flickr.com/photos/traumahawk/20978681301/',
      'https://www.geograph.org.uk/photo/6285533', 'https://www.geograph.org.uk/photo/3095438', 'https://www.geograph.org.uk/photo/3145241', `${LISTS}2017/06/Launch-list.-19.06.17.pdf`, `${LISTS}2023/11/LL-launch-list-wc-23-11-13.pdf`],
    estimated: ['liveries', 'dims', 'model: what is under water, her deck and her cargo'],
    notes: 'Teal in photographs of 2011 and 2015, blue and red in 2019: 2018 for the change is a guess, and so is her paint before 2011. Her crane was teal in September 2012 and is drawn black throughout. Trackers have 16 m by 6 m in whole metres; the draught marks on her bow, read off a photograph, make her 15.5 m.',
  },
];
