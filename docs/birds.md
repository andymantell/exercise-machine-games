# Birds round the islands

Herring gulls, great and lesser black-backed gulls, shags, oystercatchers and turnstones, where each is found in Scilly and in about the numbers of the month. They stand, walk, feed, preen, sleep, call, take off, go round, fish and land by themselves, and gulls follow the fishing boat, the ferries and the *Scillonian*.
No other birds are in yet: no puffins, fulmars, kittiwakes, storm petrels, gannets, terns, land birds or ducks.

| File | What |
|---|---|
| `src/scenery/birds-where.js` | the places, and how many of each kind by month |
| `src/scenery/birds.js` | what each bird does, and which are drawn how finely; `scenery.birds` |
| `src/scenery/bird-flight.js` | flying: turning by banking, the wind, the wingbeat |
| `src/scenery/bird-shapes.js`, `bird-look.js` | the models, made in code, and the shader that bends wings, neck, legs and tail |
| `public/scenery/perches.json` | 62 rocks, quays and roofs with spots to stand on, and 41 beaches with the way down each. Made by `tools/birds/perches.cjs` from what the game itself draws, seen from above |
| `tools/birds/look.cjs` | a still of the models by themselves |

Switches: `?birds=0` leaves them out. `__game.scenery.birds.all` is every bird there is, `near(x, z, reach)` says which are close to a place and what they do.

## What was counted
- **Breeding gulls and shags, by island.** The [2023 survey](https://ios-wildlifetrust.org.uk/sites/default/files/2024-06/IoS%20Seabird%20Survey%202023%20-%20Final%20report.pdf) of the Isles of Scilly Wildlife Trust: 655 pairs of shags, 1,040 of lesser black-backed gulls, 607 of great black-backed gulls and 336 of herring gulls, 18 of those
  on St Mary's, on the roofs of Hugh Town. Each island has the pairs counted there. No common terns bred. Steeple Rock (5 pairs) is left out, as the game has no rock there.
- **Birds ashore for a pair:** 1.43 in the breeding season (Corregidor-Castro and others 2022, as used in the survey).
- **The shore in winter, by island.** [Lock 1999](https://www.ios-wildlifetrust.org.uk/sites/default/files/2025-11/Assessment%20of%20the%20importance%20of%20Winter%20Waterfowl%20and%20Wader%20populations%20on%20the%20Isles%20of%20ScillyAugust%201999%20Leigh%20Lock.pdf): 754 oystercatchers and 347 turnstones in January 1998, 1,765 herring and 656
  great black-backed gulls in January 1997. These counts are old; no newer whole count was found. Oystercatchers bred in 105 pairs in 2023.
- **Herring gulls in Hugh Town:** about 50 come for food, and some 500 attended a trawler in The Roads in December 1995. Lesser black-backed gulls are scarce in winter and come back from late February. Both from [The Birds of the Isles of Scilly](https://www.ios-wildlifetrust.org.uk/sites/default/files/2025-11/The%20Birds%20of%20the%20Isles%20of%20Scilly%202003_0.pdf) (2003).
- **Speeds through the air** going somewhere, in m/s: herring gull 13.4, lesser black-backed 14.4, oystercatcher 15.9 (the table in [PMC3730693](https://pmc.ncbi.nlm.nih.gov/articles/PMC3730693/)).

## What is judged
- **How many of them you see.** A place shows at most about 40 birds at detail 1 (a phone) and 200 on a strong machine, its kinds in their right shares. So the big colonies (Annet, Samson, Gugh) are thinner than in life.
- The share of a year's birds in each month outside the breeding season; how an island's shore birds are divided among its beaches (the best places Lock names have more); gulls on each off island's quay.
- Which rock, roof or wall top a bird stands on: any that is level enough, with shags low by the sea. Where in an island's ground the nests are is not followed.
- Wingbeats: herring gull 3.0 a second, great black-backed 2.7, lesser 3.1, shag 5.4, oystercatcher 6, turnstone 8.5. Worked out from weight and wing size, not measured. The shag's speed (15.4) and the turnstone's (14) too.
- Lengths, wingspans and colours are typical ones from general knowledge, not measured from birds in Scilly. One gull or shag in six is a young brown one.
- How near they let you come (2 m for a town herring gull, 9 m for a shag, more for a boat), how long they stay, how many are in the air at once, and how many follow: 16 or so behind a boat hauling pots, 5 when she steams, 6 behind the *Scillonian*, 2 behind a launch, more on a strong machine.
- None fly at night. In truth some do.

## How they behave
- Birds face the wind when it blows, land and take off into it, and glide more the more there is. With enough air coming at them they hang behind a boat; otherwise they go round and round her, and drop on the water by her stern while she hauls.
- Shags fly low over the water, dive for 20 to 40 seconds at a time, come back to a rock, and hang their wings out to dry.
- Waders feed along the water's edge as the tide moves it. With the tide high (1.3 m over mean sea level, judged) they sleep in a pack at the top.
- Birds pass by wherever you are, so a race has some too. They are put in 300 m off.
- They rise when the eye flies close, or when a boat does.

## Cost
A place has birds while it is within about 900 m. Standing ones far off cost next to nothing: they are drawn from a list that is made again three times a second. Measured in Node in the cloud, 45 to 420 birds take 0.04 to 0.5 ms a frame, in 7 to 20 draws, with 9,000 to 70,000 triangles when none is near; a bird within 11 m (at detail 1) has about 7,500.
Not yet timed on a real phone or PC.
