// Whose maps, surveys and weather these are. Their licences ask for it to be said, so every page that shows the islands has it.
const HTML = `<summary>Maps and credits</summary>
  <p>Not for navigation.</p>
  <p>Land heights: © Environment Agency copyright and/or database right 2023. All rights reserved. <a href="https://www.nationalarchives.gov.uk/doc/open-government-licence/version/3/">Open Government Licence v3.0</a>.</p>
  <p>Foreshore: contains OS data © Crown copyright and database right 2026. Open Government Licence v3.0.</p>
  <p>Shallows: data courtesy of the Southwest Regional Coastal Monitoring Programme, © Teignbridge District Council. Open Government Licence v3.0.</p>
  <p>Tide: <a href="https://doi.org/10.17882/109129">TICON-4</a>, Hart-Davis and others (2025), <a href="https://creativecommons.org/licenses/by/4.0/">CC BY 4.0</a>.</p>
  <p>Harbour and deeper water: contains United Kingdom Hydrographic Office data © Crown copyright and database right (<a href="https://seabed.admiralty.co.uk/">ADMIRALTY Seabed Mapping Service</a>), adapted.</p>
  <p>Seabed between those surveys: <a href="https://doi.org/10.12770/ff3aff8a-cff1-44a3-a2c8-1910bf109f85">EMODnet Bathymetry Consortium (2022), EMODnet Digital Bathymetry</a>, <a href="https://creativecommons.org/licenses/by/4.0/">CC BY 4.0</a>, adapted.</p>
  <p>Quays, rocks, buoys, buildings, hedges and land use: © <a href="https://www.openstreetmap.org/copyright">OpenStreetMap contributors</a>, ODbL.</p>
  <p>Live weather and waves: British Crown copyright 2023-2025, the <a href="https://registry.opendata.aws/met-office-nws-wave/">Met Office</a>, licensed under <a href="https://creativecommons.org/licenses/by-sa/4.0/">CC BY-SA 4.0</a>, adapted.</p>
  <p>Sounds: <a href="https://freesound.org">Freesound</a> recordings by plantmonkey (waves on St Agnes, gulls on Gugh), klankbeeld, straget, LG, wjoojoo, juskiddink, newlocknew and others, and <a href="https://xeno-canto.org">xeno-canto</a> recordings by Tanguy Loïs, Doug Hynes and Jochem Verweij, cut and filtered. <a href="https://creativecommons.org/licenses/by/4.0/">CC BY 4.0</a>, <a href="https://creativecommons.org/licenses/by-sa/4.0/">CC BY-SA 4.0</a> and CC0. Each is listed under the last link here.</p>
  <p>Ground colour: contains modified Copernicus Sentinel data. Listed buildings: © Historic England, Open Government Licence v3.0.</p>
  <p><a href="https://github.com/andymantell/exercise-machine-games/blob/main/docs/assets.md">Everything else, and where it came from</a></p>
`;

// el: a <details>.
export function credits(el) { el.innerHTML = HTML; }
