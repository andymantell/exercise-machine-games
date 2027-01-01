# The seasons

The plants follow the date: the sea's own day (`sea.conditions.date`), which is today where the weather is live. In explorer mode **Time of year** on the menu changes it. `?season=2026-05-10` shows the plants of a day whatever day the sea has, and `?season=drawn` the islands exactly as modelled, in June and July. The photo map, and `?shot` stills that name no date, have them as drawn, so line-ups and comparisons do not change.

Code: `src/scenery/season.js` (what each day is like; no three.js), `flowerland.js` (where flowers grow, and what the shaders need), `flowers.js` (narcissi and thrift standing near the eye). Anything that follows the year asks `dateFor(ctx, sea)` for the date. `tools/scenery/seasons.cjs` takes stills of one place through the year.

Ground, grass, bracken, heather and flowers change smoothly. Gardens are built as solid shapes, so they change in steps, each a fresh build of the squares in the worker, once the date has rested for 0.6 s.

## When, and how we know

| What | In the game | Source |
| --- | --- | --- |
| Narcissi | October to April, each of ten kinds in its own months | Months by kind, and fields of "a quarter of an acre on average": [Isles of Scilly Travel](https://www.islesofscilly-travel.co.uk/discover/blog/history-flower-farming/). Season: [Visit Isles of Scilly](https://www.visitislesofscilly.com/experience/seasons/winter/the-season-for-scented-narcissi) |
| Thrift | from mid April, full from 10 May to mid June, over by August | April to July: [Plantlife](https://www.plantlife.org.uk/plants-and-fungi/thrift/). Flowering on Scilly by the end of April: [Isles of Scilly Holidays](https://www.islesofscillyholidays.co.uk), plant life |
| Agapanthus | 1 July to 10 September | July: Isles of Scilly Holidays, as above. Full flower "deep into August" as a rule on Tresco: [Abbey Garden diaries, July 2025](https://www.tresco.co.uk/journal/abbey-garden-diaries-july-2025) |
| Bracken | up in May, green from June, turning from September, brown by November, sunk down in winter | Up in May, killed by autumn frosts: [Garden Organic](https://www.gardenorganic.org.uk/weeds/bracken). Yellow, then brown: [Trees for Life](https://treesforlife.org.uk/forest/species-profiles/bracken/). Russet on Scilly in late September: the photographs in [scenery.md](scenery.md) |
| Heather | July to early October, full in August | "Bursts into flower at the end of the summer": [The Wildlife Trusts](https://www.wildlifetrusts.org/node/4638) |
| Foxgloves | late May to early September | June to September on Scilly: [Isles of Scilly Wildlife Trust](https://www.ios-wildlifetrust.org.uk/node/1560) |

## What is estimated

- The exact days things start and stop, and how fast. The sources give months.
- **Which fields grow narcissi, and which kind.** The outlines are OpenStreetMap's farmland; `tools/scenery/flower_fields.py` picks 143 small fields, 51 acres, by rule (St Mary's 33 acres, St Agnes 12, Bryher 4, St Martin's 3). No source says which real fields they are. The way the rows run, their spacing and the share of each kind are judged.
- How full a field looks. They are picked in bud, so a real one may show less colour.
- The colours, and where thrift grows: turf, heath and rock within about 80 m of the sea and 4 to 27 m up.
- Greener grass and fewer daisies in winter, the leaves of the narcissi dying down by June, and the days montbretia and bluebells flower in gardens.

Not done: gorse in flower, trees losing their leaves, thrift's brown heads in the wild, belladonna lilies, and the weeds that flower in bulb fields in summer.

## Building it again

`python3 tools/scenery/flower_fields.py FEATURES.json public/scenery` writes `flowers.json`; FEATURES.json is the OpenStreetMap extract that [scenery.md](scenery.md) describes.
