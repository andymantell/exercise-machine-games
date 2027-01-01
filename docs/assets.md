# External assets

Everything in the game that somebody else made: data, textures, models, fonts, sounds.

| Asset | Where it is used | Source | Author | Licence | Fetched |
|---|---|---|---|---|---|
| Barlow and Barlow Condensed | text on screen, loaded from Google Fonts | <https://fonts.google.com/specimen/Barlow> | Jeremy Tribby | SIL Open Font Licence 1.1 | loaded at run time |
| Fira Sans, Cabin and Barlow Semi Condensed | the lettering on the lifeboat, turned into shapes in her model (`public/models/close/lifeboat*.glb`); the fonts themselves are not shipped | <https://fonts.google.com> | Carrois Apostrophe; Pablo Impallari, Rodrigo Fuenzalida; Jeremy Tribby | SIL Open Font Licence 1.1 | 2026-12-28 |
| Caudex, Buenard and Carlito | the lettering on the old sign at St Martin's campsite, turned into shapes in its model (`public/models/close/campsign*.glb`); the fonts themselves are not shipped | <https://fonts.google.com> | Hjort Nidudsson; The Buenard Project Authors; Łukasz Dziedzic | SIL Open Font Licence 1.1 | 2026-12-29 |
| Liberation Sans | the registrations on the aircraft, as outlines (`src/air/letters.gen.js`), and small words on them | <https://github.com/liberationfonts/liberation-fonts> | Red Hat | SIL Open Font Licence 1.1 | 2027-01-01 |
| Bodoni Moda | "Penzance" on the helicopter, turned into paint in her model (`public/models/air/s76*.glb`); the font itself is not shipped | <https://fonts.google.com/specimen/Bodoni+Moda> | Owen Earl | SIL Open Font Licence 1.1 | 2027-01-01 |
| Damion | the names on two of the kayaks, turned into shapes in their models (`public/models/close/kayak-freedom*.glb`, `kayak-dancer*.glb`); the font itself is not shipped | <https://fonts.google.com/specimen/Damion> | Vernon Adams | SIL Open Font Licence 1.1 | 2026-12-29 |
| MakeHuman's base mesh, its shapes for age, sex, features and expression (from the add-on MPFB 2.0.18), its rig's weights, and the place of the eyes from its "system assets" | the kayakers (`public/models/close/person-*.glb`, made by `tools/close/people.py`); none of its program code is used | <https://extensions.blender.org/add-ons/mpfb/>, <https://static.makehumancommunity.org/assets/assetpacks/makehuman_system_assets.html> | Data Collection AB, Joel Palmius, Jonas Hauquier and the MakeHuman community | CC0 ([their licence page](https://static.makehumancommunity.org/about/license.html)) | 2026-12-29 |
| Eyebrows 01, 02 and 05 by Mindfront, from MakeHuman's asset pack "eyebrows01" | the shape of the kayakers' eyebrows, painted into their skin | <https://static.makehumancommunity.org/assets/assetpacks/eyebrows01.html> | Mindfront | CC0 (stated in each file) | 2026-12-29 |
| Tinos and Gelasio | the roman and italic names on the gigs, turned into outlines (`src/boats/gigs/names.gen.js`); the fonts themselves are not shipped | <https://fonts.google.com> | Steve Matteson; Eben Sorkin | SIL Open Font Licence 1.1 | 2026-12-29 |
| Position of the RNLI's mooring (numbers in `src/scenery/lifeboat.js`) | where the lifeboat lies | <https://www.openstreetmap.org> | OpenStreetMap contributors | ODbL 1.0 | 2026-12-27 |
| Places of the stands, taxiways, grass strip and helicopter's pad (numbers in `src/air/places.js`) | where aircraft roll and stand | <https://www.openstreetmap.org> | OpenStreetMap contributors | ODbL 1.0 | 2027-01-01 |
| Land heights (`public/scilly/`), LiDAR terrain model 2023 and composite 2022, 1 m | the islands, see [scilly-map.md](scilly-map.md) | <https://environment.data.gov.uk/survey> | Environment Agency. © Environment Agency copyright and/or database right 2023. All rights reserved. | Open Government Licence v3.0 | 2026-12-27 |
| Seabed depths (`public/scilly/`), EMODnet Digital Bathymetry (DTM 2022) | the seabed | <https://doi.org/10.12770/ff3aff8a-cff1-44a3-a2c8-1910bf109f85> | EMODnet Bathymetry Consortium (2022) | CC BY 4.0, not for navigation | 2026-12-27 |
| Laser survey of the shallows, 17 and 18 June 2015, 1 m (`public/scilly/`) | the seabed and the drying flats, see [scilly-map.md](scilly-map.md) | <https://coastalmonitoring.org/cco/> | Data courtesy of the Southwest Regional Coastal Monitoring Programme. © Teignbridge District Council. Flown by Pelydryn | Open Government Licence v3.0, not to be used for navigational purposes | 2026-12-27 |
| Echo sounder surveys (`public/scilly/`): "2017 2017-199108 Scilly Isles", "2025 2025-317649 Isles of Scilly St Marys Harbour", "2016 HI1470" and "2017 HI1505" at 2 m | the harbour, the Road, Crow Sound and deeper water outside | <https://seabed.admiralty.co.uk/> | Contains United Kingdom Hydrographic Office data © Crown copyright and database right | UKHO Bathymetry Data Licence v1.0, not for navigation (the surveys' own metadata says Open Government Licence) | 2026-12-27 |
| Tidal constants for St Mary's (numbers in `src/scilly/tide.js`) | the tide's height | <https://doi.org/10.17882/109129> | TICON-4: Hart-Davis, Dettmering and Seitz (2025), by way of the [Neaps tide database](https://github.com/openwatersio/tide-database) | CC BY 4.0, rounded | 2026-12-27 |
| `@neaps/tide-predictor` | works the tide out from those constants | <https://github.com/openwatersio/neaps> | the Neaps authors | MIT | 2026-12-27 |
| Positions, colours and lights of buoys, beacons and leading marks (`src/scilly/marks-data.js`) | the sea marks | <https://www.openstreetmap.org> | OpenStreetMap contributors | ODbL 1.0 | 2026-12-27 |
| OS OpenMap Local, tile SV, foreshore and tide lines | sorts rocks from waves when the map is built | <https://api.os.uk/downloads/v1/products/OpenMapLocal> | Ordnance Survey. Contains OS data © Crown copyright and database right 2026 | Open Government Licence v3.0 | 2026-12-27 |
| Positions of quays, rocks and buoys the courses are laid by (numbers in `src/race/courses.js`) | the race courses | <https://www.openstreetmap.org> | OpenStreetMap contributors | ODbL 1.0 | 2026-12-27 |
| Positions and names of the islands, rocks, beaches and quays where birds are (numbers in `src/scenery/birds-where.js`) | the birds | <https://www.openstreetmap.org> | OpenStreetMap contributors | ODbL 1.0 | 2027-01-01 |
| Building footprints, land use, hedges and walls (`public/scenery/`), road names on the photo map (`tools/photomap/page/roads.json`) | the islands' buildings, plants and ground, see [scenery.md](scenery.md) | <https://www.openstreetmap.org>, by Overpass | OpenStreetMap contributors | ODbL 1.0 | 2026-12-27 |
| Roof, tree, hedge and wall heights, boulders (`public/scenery/`), LiDAR surface model, 1 m | the same | <https://environment.data.gov.uk/survey> | Environment Agency. © Environment Agency copyright and/or database right 2023. All rights reserved. | Open Government Licence v3.0 | 2026-12-27 |
| Ground colour (`public/scenery/ground.webp`, `cover.png`), Sentinel-2 level 2A, four passes in June and July and two in March | the ground's colour and which plants grow where | <https://registry.opendata.aws/sentinel-2-l2a-cogs/> | Contains modified Copernicus Sentinel data | Copernicus open licence, credit required | 2026-12-27 |
| National Heritage List for England, listed building points | which buildings are old (rules in `tools/scenery/place.py`) | <https://historicengland.org.uk/listing/the-list/data-downloads/> | © Historic England. Contains OS data © Crown copyright and database right | Open Government Licence v3.0 | 2026-12-27 |
| Positions of St Mary's quay, leading lights and channel buoys (numbers in `src/boats/scillonians/passage.js`) | the Scillonians' way in | <https://www.openstreetmap.org> | OpenStreetMap contributors | ODbL 1.0 | 2026-12-27 |
| Live wind, cloud, visibility, rain and waves (`src/sea/live.js`), and 31 days of them in 2026 (`tools/sea/days-2026.json`) | the "Live now" sea | Met Office open data on AWS: <https://registry.opendata.aws/met-office-nws-wave/>, <https://registry.opendata.aws/met-office-uk-deterministic/>, <https://registry.opendata.aws/met-office-uk-marine-observations/> | British Crown copyright 2023-2025, the Met Office, adapted | CC BY-SA 4.0 | read at run time; the 31 days on 2026-12-28 |
| Scanned surfaces baked into the models in `public/models/close/`: rust_coarse_01 (Dimitrios Savva, Rico Cilliers), black_painted_planks (Dimitrios Savva), weathered_planks (Dario Barresi, Dimitrios Savva), white_stucco (Amal Kumar), lichen_rock (Rico Cilliers) | the detailed boats, trailers, hut, sheds, kayaks and skip, see [scenery.md](scenery.md) | <https://polyhaven.com/textures> | as named | CC0 | 2026-12-28 |
| Scanned surfaces of the buildings and walls and of the ground (`public/scenery/scans/`, packed by `tools/scenery/scans.py`): rock_boulder_dry (Dimitrios Savva, Rico Cilliers), seaside_rock (Dimitrios Savva), dense_sand (Dimitrios Savva), grass_ground (Charlotte Baglioni), asphalt_01 (Dario Barresi, Charlotte Baglioni), gravel_ground_01 (Rob Tuytel), broken_wall (Rob Tuytel), roof_slates_03 (Rob Tuytel), painted_plaster_wall (Amal Kumar), ceramic_roof_01 (Rob Tuytel), corrugated_iron_02 (Jenelle van Heerden, Sergej Majboroda), green_rough_planks (Rob Tuytel), concrete_floor_worn_001 (Dimitrios Savva, Rico Cilliers), rough_concrete (Dimitrios Savva), gravel_concrete (Dario Barresi, Charlotte Baglioni), rough_plasterbrick_05 (Rob Tuytel), lichen_rock (Rico Cilliers) | walls, roofs, quays and field walls on machines with power to spare, see [scenery.md](scenery.md) | <https://polyhaven.com/textures> | as named | CC0 | 2026-12-29 |
| The Bright Star Catalogue, 5th revised edition | the stars' places, brightness and colours (`public/sky/stars.bin`, made by `tools/sea/night.py`) | <http://tdc-www.harvard.edu/catalogs/bsc5.html> | D. Hoffleit and W. H. Warren Jr (1991), Yale University Observatory, as kept by the Harvard-Smithsonian Center for Astrophysics | no licence stated; a published table of measurements | 2026-12-29 |
| Deep Star Maps 2020, the Milky Way alone, shrunk | the Milky Way (`public/sky/milkyway.webp`) | <https://svs.gsfc.nasa.gov/4851> | NASA/Goddard Space Flight Center Scientific Visualization Studio. Gaia DR2: ESA/Gaia/DPAC | NASA media, free to use with credit | 2026-12-29 |
| CGI Moon Kit, colour map, shrunk | the moon's face (`public/sky/moon.webp`) | <https://svs.gsfc.nasa.gov/4720> | NASA's Scientific Visualization Studio, from Lunar Reconnaissance Orbiter Camera data | NASA media, free to use with credit | 2026-12-29 |

## Sounds

The recordings that `public/sound/*.mp3` are cut from by `tools/sound/build.py`: shortened, filtered, evened out and made small. All were fetched on 2027-01-01, those on Freesound as the site's own mp3 of each.
A file cut from a CC BY-SA recording is under CC BY-SA 4.0 too: `blackback.mp3` and `turnstone.mp3`.

| File | What it is for | Recording | By | Licence |
|---|---|---|---|---|
| lap | small waves on sand | [Gentle small waves lapping on shore](https://freesound.org/s/352356/) | Alex_hears_things | CC0 |
| lap, sand | waves on sand, recorded on St Agnes, Isles of Scilly | [Waves on a sand bar](https://freesound.org/s/459813/) | plantmonkey | CC0 |
| shingle | waves on shingle | [Waves on Pebble Beach](https://freesound.org/s/501132/) | derjuli | CC0 |
| rock | seas breaking on rock | [Waves crashing on rocks spray CU storm at sea Irving Nature Park](https://freesound.org/s/574542/) | TRP | CC0 |
| rock | the same, at Long Rock near Penzance | [RockySeaShoreSTEREO](https://freesound.org/s/131276/) | soundmanfilms | CC0 |
| slap | water against a quay | [bubble lapping wave on concrete pier](https://freesound.org/s/838025/) | bruno.auzet | CC0 |
| surf | all the shore together | [Waves on the beach (close to the sand)](https://freesound.org/s/868874/) | felix.blume | CC0 |
| roar | big seas far off | [Surf Rumble, Distant, Constant, No Waves, LtRt](https://freesound.org/s/870558/) | CHallSmith | CC0 |
| ripple | water moving close by | [Sea waves on the rocks - Close-up recording](https://freesound.org/s/838667/) | HarmonicMess | CC0 |
| grass | wind in the grass | [wind blows through marram grass](https://freesound.org/s/768410/) | klankbeeld | CC BY 4.0 |
| rigging | wind in yachts' rigging, at Watchet | [Storm wind whistling through harbour boat masts](https://freesound.org/s/463373/) | dangale | CC0 |
| halyard | halyards on masts | [halyards clattering port](https://freesound.org/s/538010/) | bruno.auzet | CC0 |
| colony | the gulls' nests on Gugh, recorded there | [Gulls on The isles of Scilly](https://freesound.org/s/377107/) | plantmonkey | CC0 |
| herring | herring gull | [Herring Gull 2](https://freesound.org/s/538015/) | Canardo55 | CC0 |
| herring | herring gull | [Herring Gull 1](https://freesound.org/s/538016/) | Canardo55 | CC0 |
| lesser | lesser black-backed gull | [Lesser Black-backed Gull 0729 AM](https://freesound.org/s/773617/) | klankbeeld | CC BY 4.0 |
| blackback | great black-backed gull | [Great Black-backed Gull](https://xeno-canto.org/671334) | Doug Hynes | CC BY-SA 4.0 |
| blackback | great black-backed gull | [Great Black-backed Gull](https://xeno-canto.org/903032) | Jochem Verweij | CC BY-SA 4.0 |
| oystercatcher | oystercatcher, in Shetland | [Oystercatcher](https://freesound.org/s/437035/) | straget | CC BY 4.0 |
| oystercatcher | oystercatcher in flight | [Eurasian Oystercatcher over head](https://freesound.org/s/797983/) | klankbeeld | CC BY 4.0 |
| turnstone | turnstone, at Molène in Brittany | [Ruddy Turnstone](https://xeno-canto.org/943483) | Tanguy Loïs | CC BY-SA 4.0 |
| cow | cow | [Cow mooing in south of France](https://freesound.org/s/163727/) | felix.blume | CC0 |
| cow | cows in Pembrokeshire | [Cow moo #8](https://freesound.org/s/513565/) | spurioustransients | CC0 |
| horse | horse | [horse's whinny](https://freesound.org/s/347036/) | Kubuzz | CC0 |
| horse | horse | [Horse_Whinny](https://freesound.org/s/149024/) | foxen10 | CC0 |
| seal | grey seals, in Orkney | [Grey seals off Burray](https://freesound.org/s/638047/) | macpanda | CC0 |
| launch | launches' engines | [Diesel engine boat 100214](https://freesound.org/s/90337/) | LG | CC BY 4.0 |
| fishing | a fishing boat's engine | [fishing boat slow speed waves throaty engine](https://freesound.org/s/451401/) | kyles | CC0 |
| outboard | outboard | [Outboard motor on lake](https://freesound.org/s/102827/) | juskiddink | CC BY 4.0 |
| ship | the Scillonian's engines (a Texas ferry's) | [bolivar_boarding_ferry](https://freesound.org/s/258369/) | wjoojoo | CC BY 4.0 |
| islander | Islander aircraft (a stand-in: the type recorded is not known) | [Propeller plane](https://freesound.org/s/515293/) | Breviceps | CC0 |
| twinotter | Twin Otter (a stand-in: an unnamed turboprop) | [Turboprop plane flies by](https://freesound.org/s/610271/) | newlocknew | CC BY 4.0 |
| helicopter | helicopter (a stand-in: the type is not known) | [R03-02-Helicopter Flying in Place](https://freesound.org/s/479511/) | craigsmith | CC0 |
