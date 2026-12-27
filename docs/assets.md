# External assets

Everything in the game that somebody else made: data, textures, models, fonts, sounds.

| Asset | Where it is used | Source | Author | Licence | Fetched |
|---|---|---|---|---|---|
| Barlow and Barlow Condensed | text on screen, loaded from Google Fonts | <https://fonts.google.com/specimen/Barlow> | Jeremy Tribby | SIL Open Font Licence 1.1 | loaded at run time |
| Land heights (`public/scilly/`), LiDAR terrain model 2023 and composite 2022, 1 m | the islands, see [scilly-map.md](scilly-map.md) | <https://environment.data.gov.uk/survey> | Environment Agency. © Environment Agency copyright and/or database right 2023. All rights reserved. | Open Government Licence v3.0 | 2026-12-27 |
| Seabed depths (`public/scilly/`), EMODnet Digital Bathymetry (DTM 2022) | the seabed | <https://doi.org/10.12770/ff3aff8a-cff1-44a3-a2c8-1910bf109f85> | EMODnet Bathymetry Consortium (2022) | CC BY 4.0, not for navigation | 2026-12-27 |
| OS OpenMap Local, tile SV, foreshore and tide lines | sorts rocks from waves when the map is built | <https://api.os.uk/downloads/v1/products/OpenMapLocal> | Ordnance Survey. Contains OS data © Crown copyright and database right 2026 | Open Government Licence v3.0 | 2026-12-27 |
| Positions of quays, rocks and buoys the courses are laid by (numbers in `src/race/courses.js`) | the race courses | <https://www.openstreetmap.org> | OpenStreetMap contributors | ODbL 1.0 | 2026-12-27 |
| Building footprints, land use, hedges and walls (`public/scenery/`) | the islands' buildings, plants and ground, see [scenery.md](scenery.md) | <https://www.openstreetmap.org>, by Overpass | OpenStreetMap contributors | ODbL 1.0 | 2026-12-27 |
| Roof, tree and hedge heights (`public/scenery/`), LiDAR surface model, 1 m | the same | <https://environment.data.gov.uk/survey> | Environment Agency. © Environment Agency copyright and/or database right 2023. All rights reserved. | Open Government Licence v3.0 | 2026-12-27 |
| Ground colour (`public/scenery/ground.webp`, `cover.png`), Sentinel-2 level 2A, three passes in May | the ground's colour and which plants grow where | <https://registry.opendata.aws/sentinel-2-l2a-cogs/> | Contains modified Copernicus Sentinel data | Copernicus open licence, credit required | 2026-12-27 |
| National Heritage List for England, listed building points | which buildings are old (rules in `tools/scenery/place.py`) | <https://historicengland.org.uk/listing/the-list/data-downloads/> | © Historic England. Contains OS data © Crown copyright and database right | Open Government Licence v3.0 | 2026-12-27 |
| Positions of St Mary's quay, leading lights and channel buoys (numbers in `src/boats/scillonians/passage.js`) | the Scillonians' way in | <https://www.openstreetmap.org> | OpenStreetMap contributors | ODbL 1.0 | 2026-12-27 |
