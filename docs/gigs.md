# The gigs: what they rest on

The data is `src/boats/gigs/index.js`; the model is built from it at load time by `lines.js`, `paint.js` and `build.js`.
Each boat's own notes, sources, photograph numbers and list of estimates are in her entry. Here is what they share.

## Sources

| Source | What it gave |
|---|---|
| [St Mary's](https://stmarysgigclub.com/our-gigs/), [St Martin's](https://www.stmartinsscilly.co.uk/gig-racing.html), [Tresco and Bryher](https://trescobryhergigclub.co.uk/gigs/) clubs | builders, years, islands |
| [Porths and Gigs](https://github.com/pyscajor/PorthsAndGigs) | histories of single gigs, some citing Alf Jenkins's *Gigs and Cutters of the Isles of Scilly*; Cetewayo's launch; Charles Woolf's 1956 colour slide |
| [Cornish Memory](https://www.cornishmemory.com/collections): Cornish Pilot Gig Association, Gibson and other collections | about 160 photographs with captions, 1970s to 2010s; the colours were read from them. `CPGA_…`, `GIBS…` and `BAW_…` are item numbers: `cornishmemory.com/item/<number>` |
| [Scilly Archive](http://www.scillyarchive.com/page/pilot_gigs.html) | builders and roles of the later gigs |
| [Pilot Mag](https://www.pilotmag.co.uk/pilot-gigs-of-cornwall-and-the-scilly-isles/), [Weymouth's page on Cetewayo](https://www.wpgc.uk/cetewayo.html) | the working gigs |

The photographs are copyright and were looked at only. Nothing in the game is taken from them: no texture, no tracing.

## Where sources disagree

| Boat | The disagreement | Used |
|---|---|---|
| Dolphin | club and Porths and Gigs 1969; photograph captions 1968 | 1969 |
| Bonnet | club 1830; some captions 1838 | 1830 |
| Shah | 1872 or 1873 | 1873 |
| Men-a-Vaur | club 1983; captions 1981 and 1983 | 1983 |
| Islander | 1989 or 1990 | 1989 |
| Slippen | lent back to Scilly in 1963 by the captions, but in Cornwall in 1975 | 1963, not settled |

## Colours

- Read by eye from colour photographs of different films, ages and light, so a hue is near, not exact.
- A colour is dated from photographs either side of the change; the year of change itself is an estimate, and says so.
- **Before 1954 no colour evidence was found.** Black and white photographs show dark hulls with a light rubbing strake.
  Black is a guess for all of them.
- Dolphin's present paint (bluer grey, bright blue rail, white letters shadowed in blue) and Galatea's (navy, varnished top
  plank, thin roman letters) are from Andy's own photographs, which are not in the repository. The year Dolphin changed is
  not known: after 2010, drawn from 2011.
- Czar's present paint (white top plank over a navy line, leaning roman letters) is from one of Andy's photographs, undated:
  drawn from 2011, a guess.
- **Visitors.** Tearaway and Trenya are from Andy's photographs of them off Scilly. Their clubs, builders and years were not
  found, and neither is in the [2019](https://www.gigrower.co.uk/wp-content/uploads/2019/05/19_final_results.pdf) or
  [2026](http://www.wpgc.uk/uploads/1/2/9/6/129648054/2026_wpgc_results.pdf) championship results. The player can choose
  them from 2011 (a guess); they never join the islands' own field.
- Name lettering follows the photographs in place, size, colour and kind. The roman and italic names are outlines made by
  `tools/gigs/names.py` from open typefaces, so every machine draws the same letters. Men-a-Vaur's (rounded, lower case) and
  Emperor's (uncial) are stood in for by the nearest plain letter.
- Dauntless: no photograph was found. Her colours are a placeholder.

Not modelled, for want of a photograph or dimensions: Campernel, Queen, and the lost gigs of the 19th century.

## The model

No lines plan that is free to use was found, so the shape is measured off photographs and set to float right.

| Part | Rests on |
|---|---|
| 32 ft by 4 ft 10 in | the racing standard, taken off Treffry (1838). Golden Eagle (30 ft 4 in) and Slippen (28 ft by 5 ft 4 in) have their own |
| Planks 1/4 in; hull about 7 cwt; elm; thwarts on a centre pillar; fixed rudder and yoke | published descriptions of the standard |
| Draught 12 in with her crew, 950 kg all up | estimated. The section's fullness is set so she displaces it; `test/gigs.test.js` checks this |
| Sheer, stem, stern | Iron Maid square on (CPGA_GAGE_146) |
| Plan shape | Bonnet and Alfie Jenkins from the ends (CPGA_GKING_239, CPGA_GAGE_159) |
| Heart-shaped transom | Dolphin (GIBS94_065) and three gigs ashore (BAW_1_010) |
| 13 strakes a side | counted, as near as can be, on Tregarthen's (CPGA_GKING_246) |
| Places of the thwarts and pins | side views of Dolphin and Shah (CPGA_PUDDI_270, GIBS95_207), good to about 0.2 m |
| Bow, 3 and 5 to port; 2, 4 and stroke to starboard | photographs of Dolphin, Shah and Alfie Jenkins |
| Hard and soft thole pins; 13 ft oars | published descriptions. The inboard length, 1.05 m, is judged |
| White fender on the stem | seen on racing gigs from about 1990, so drawn from then; not checked boat by boat. Dolphin and Galatea have the horned one in their photographs, lashed either side at the rubbing strake |
| Rib spacing, knees, stretchers, bottom boards | photographs for the look; sizes estimated |

Every gig but Golden Eagle and Slippen has the same shape. The older boats did differ (Nornour is said to be a plank
higher), but no measurements were found.

`tools/gigs/view.html` shows any gig in any year (`?gig=dolphin&year=1985`, or `?fleet&year=1985`), with
`npm run dev` running; `tools/gigs/shot.cjs` takes stills of it.
