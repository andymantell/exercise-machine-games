// Buildings made by hand from photographs, by OpenStreetMap id: (mesh, level) => adds it. They stand in for what buildings.json gives by rule, except far off.
import { HILL_WHITE_HOUSE } from './hillwhitehouse.js';
import { BEACH_ROAD_HOUSE } from './beachroadhouse.js';
import { BEHIND_STRAND } from './behindstrand.js';
import { GARRISON_HILL } from './garrisonhillhouses.js';
import { TREGARTHENS_COTTAGE } from './tregarthenscottage.js';
import { TREGARTHENS_HOTEL } from './tregarthenshotel.js';
import { HARRYS_LOOKOUT } from './harryslookout.js';
import { GREY_ABOVE, THE_WHITE_HOUSE } from './thewhitehouse.js';
import { SLATE_GABLE } from './slategable.js';
import { BANK_HOUSES } from './bankhouses.js';
import { NEWMAN_HOUSE, NEWMAN_SHED, NEWMAN_YARD } from './newmanhouse.js';
import { ABALONE } from './abalone.js';
import { NAUTILUS } from './nautilus.js';
import { LOBSTER_OYSTER } from './lobsteroyster.js';
import { AGNES_NEW_HOUSES } from './agnesnewhouses.js';
import { OLD_LANE } from './oldlane.js';
import { BEHIND_OLD_LANE } from './behindoldlane.js';
import { AGNES_WAITING_ROOM } from './agneswaitingroom.js';
import { AGNES_SOLAR_BARN } from './agnessolarbarn.js';
import { LOWER_TOWN_FARM } from './lowertownfarm.js';
import { GARABEARA } from './garabeara.js';
import { PERIGLIS_COTTAGE } from './perigliscottage.js';
import { BUZZA_LANE_HOUSE } from './buzzalanehouse.js';
import { BUZZA_BALCONIES } from './buzzabalconies.js';
import { BULBSHOP } from './bulbshop.js';
import { NETTED_BARN } from './nettedbarn.js';
import { BEHINDRUINBEACH } from './behindruinbeach.js';
import { OLDGRIMSBYBOARDED } from './oldgrimsbyboarded.js';
import { ROUNDISLAND } from './roundisland.js';
import { VICARAGE } from './vicarage.js';
import { WESTERLY_HOUSE } from './westerlyhouse.js';
import { WESTERLY_SHEDS } from './westerlysheds.js';
import { BRYHER_CURVED_HUT } from './bryhercurvedhut.js';
import { BRYHER_HILL_HOUSE } from './bryherhillhouse.js';
import { NORTH_TRACK_SHED } from './northtrackshed.js';
import { COVEAN_COTTAGE } from './coveancottage.js';
import { THE_BARN } from './thebarn.js';
import { THE_LOOKOUT } from './thelookout.js';
import { BUZZA_TWIN_GABLES } from './buzzatwingables.js';
import { LONGSTONE_TERRACE } from './longstoneterrace.js';
import { FARMER_BROWNS } from './farmerbrowns.js';
import { LONGSTONE } from './longstone.js';
import { SUNNYSIDE_SHEDS } from './sunnysideshed.js';
import { AGNES_STORES } from './agnesstores.js';
import { BESIDE_BAY_TREE } from './besidebaytree.js';
import { OLD_TOWN_CAFE } from './oldtowncafe.js';
import { OLD_TOWN_BAY_HOUSE } from './oldtownbayhouse.js';
import { OLD_TOWN_GABLE } from './oldtowngable.js';
import { OLD_TOWN_INN } from './oldtowninn.js';
import { PORTHMELLON_SHEDS } from './porthmellonsheds.js';
import { PORTHMELLON_ESTATE_SOUTH } from './porthmellonestatesouth.js';
import { OLD_TOWN_STREET } from './oldtownstreet.js';
import { TRESCO_ABBEY } from './trescoabbey.js'; // w232665378 has no row in buildings.json: landmarks.js draws it
import { LAUNCESTON_CLOSE } from './launcestonclose.js';
import { LONG_SHED } from './longshed.js';
import { OLD_TOWN_TERRACE } from './oldtownterrace.js';
import { OLD_TOWN_GRANITE } from './oldtowngranite.js';
import { SCHOOL_HOUSE } from './schoolhouse.js';
import { NORRARD_HOUSE } from './norrard.js';
import { SILVERTREE_HOUSE } from './silvertree.js';
import { BAY_HOUSE } from './bayhouse.js';
import { CLIFF_COTTAGE } from './cliffcottage.js';
import { THE_WARREN } from './thewarren.js';
import { SANDY_LANE } from './sandylane.js';
import { GREENSIDE_HOUSE } from './greenside.js';
import { BEACH_COTTAGE } from './beachcottage.js';
import { BAY_VIEW } from './bayview.js';
import { VALHALLA } from './valhalla.js';
import { ABBEY_COURT } from './abbeygardencourt.js';
import { ABBEY_GLASSHOUSES } from './abbeyglasshouses.js';
import { ISLAND_OFFICE } from './islandoffice.js';
import { FLYING_BOAT_BARNS } from './flyingboatbarns.js';
import { FLYING_BOAT_LANE } from './flyingboatlane.js';
import { TRESCO_FARM_SHEDS } from './trescofarmsheds.js';
import { PENTLE_HOUSE } from './pentlehouse.js';
import { BLOCKHOUSE_COTTAGES } from './blockhousecottages.js';
import { ABOVE_CHURCH } from './abovechurch.js';
import { BEHIND_CHURCH } from './behindchurch.js';
import { PORTHMELLON_SLOPE } from './porthmellonslope.js';
import { BELOW_SANTAMANA } from './belowsantamana.js';
import { JACKSONS_HILL } from './jacksonshill.js';
import { STRAND_SLOPE } from './strandslope.js';
import { BEHIND_STRAND_PAIRS } from './behindstrandpairs.js';
import { DORMER_BAND } from './dormerband.js';
import { YELLOW_ABOVE_PORTHMELLON } from './yellowaboveporthmellon.js';
import { PORTHMELLON_HILL } from './porthmellonhill.js';
import { PORTHMELLON_ESTATE } from './porthmellonestate.js';
import { PORTHMELLON_ESTATE_NORTH } from './porthmellonestatenorth.js';
import { PORTHMELLON_ESTATE_MIDDLE } from './porthmellonestatemiddle.js';
import { BY_HOSPITAL } from './byhospital.js';
import { MARYS_HOSPITAL } from './maryshospital.js';
import { ABBEY_FARM } from './abbeyfarm.js';
import { ABBEY_ROW } from './abbeyrow.js';
import { CARNWETHERS } from './carnwethers.js';
import { CARNWETHERS_GARAGE } from './carnwethersgarage.js';
import { CARNWETHERS_BARNS } from './carnwethersbarns.js';
import { BUS_SHELTER_BUNGALOW } from './busshelterbungalow.js';
import { HARRYS_WALLS_HOUSES } from './harryswallshouses.js';
import { COUNTRY_HOUSE } from './countryhouse.js';
import { BARNS } from './barns.js';
import { AGNES_HIGHER_TOWN } from './agneshighertown.js';
import { AGNES_LOWER_TOWN } from './agneslowertown.js';
import { AGNES_MIDDLE_TOWN } from './agnesmiddletown.js';
import { AGNES_PARSONAGE } from './agnesparsonage.js';
import { AGNES_SCHOOL } from './agnesschool.js';
import { AGNES_PHONE_BOX_STORES } from './agnesphoneboxstores.js';
import { HUGH_TOWN_LEFTOVERS } from './hughtownleftovers.js';
import { PORTHMELLON_INLAND } from './porthmelloninland.js';
import { AGNES_LIGHT_SHEDS } from './agneslightsheds.js';
import { GARRISON_GATE } from './garrisongate.js';
import { GATEHOUSE_COTTAGE } from './gatehousecottage.js';
import { GARRISON_HOUSES } from './garrisonhouses.js';
import { POLREATH } from './polreath.js';
import { ISLAND_BAKERY } from './islandbakery.js';
import { PHONE_BOX_HOUSES } from './phoneboxhouses.js';
import { LANE_COTTAGES } from './lanecottages.js';
import { CONNEMARA_COTTAGE } from './connemaracottage.js';
import { PINE_SHEDS } from './pinesheds.js';
import { VALLEY_HOUSE } from './valleyhouse.js';
import { PARADE } from './parade.js';
import { ALDERSYDE } from './aldersyde.js';
import { STRAND_ROW } from './strandrow.js';
import { RIVIERA_HOUSE } from './riviera.js';
import { PARK_BEHIND } from './parkbehind.js';
import { BEHIND_PORTHCRESSA } from './behindporthcressa.js';
import { SHEARWATER } from './shearwater.js';
import { CHURCH_TERRACE } from './churchterrace.js';
import { DORMER_ROW } from './dormerrow.js';
import { PALE_ROW } from './palerow.js';
import { CHURCH_STREET_STORES } from './churchstreetstores.js';
import { INFORMATION_HOUSES } from './informationhouses.js';
import { MINCARLO } from './mincarlo.js';
import { CARN_THOMAS } from './carnthomas.js';
import { HELL_BAY } from './hellbay.js';
import { HELL_BAY_YARD } from './hellbayyard.js';
import { FRAGGLE_ROCK } from './fragglerock.js';
import { BELOW_THE_TOWN } from './belowthetown.js';
import { BOARDED_BUNGALOW } from './boardedbungalow.js';
import { PORTHMELLON_LANE } from './porthmellonlane.js';
import { LEUMEAH } from './leumeah.js';
import { SANTAMANA } from './santamana.js';
import { LOWER_GANILLY } from './lowerganilly.js';
import { SOLEIL_DOR } from './soleildor.js';
import { MOONROCK } from './moonrock.js';
import { BRYHER_COMMUNITY } from './bryhercommunity.js';
import { BRYHER_HILLSIDE } from './bryherhillside.js';
import { BRYHER_LANE } from './bryherlane.js';
import { BRYHER_DORMER_HOUSE } from './bryherdormerhouse.js';
import { BRYHER_HOTEL_TRACK_SHEDS } from './bryherhoteltracksheds.js';
import { BRYHER_LONG_LOW_HOUSE } from './bryherlonglowhouse.js';
import { BRYHER_NORTH_LANE } from './bryhernorthlane.js';
import { GREAT_PORTH_FARM } from './greatporthfarm.js';
import { GREAT_PORTH_SHORE } from './greatporthshore.js';
import { BRYHER_VERONICA } from './bryherveronica.js';
import { BRYHER_POST } from './bryherpost.js';
import { VINE_CAFE } from './vinecafe.js';
import { VINE_LANE } from './vinelane.js';
import { VINE_HOUSES } from './vinehouses.js';
import { BRYHER_SHORE } from './bryhershore.js';
import { BRYHER_TOWN_HILL } from './bryhertownhill.js';
import { MOONROCK_HOUSES } from './moonrockhouses.js';
import { SOLEIL_BEACH } from './soleilbeach.js';
import { RED_ROOF } from './redroof.js';
import { ALTAMIRA } from './altamira.js';
import { CARNTOP } from './carntop.js';
import { JASMINE } from './jasmine.js';
import { NORTHWETHEL } from './northwethel.js';
import { NEAP_TIDE } from './neaptide.js';
import { PROSPECT } from './prospect.js';
import { CUSTOMS_HOUSE } from './customshouse.js';
import { BAY_TREE } from './baytree.js';
import { BELL_ROCK } from './bellrock.js';
import { MARYS_HALL } from './maryshall.js';
import { BRYHER } from './bryher.js';
import { DOLPHIN_HOUSE } from './dolphinhouse.js';
import { FLYING_BOAT } from './flyingboat.js';
import { SLIP_COTTAGES } from './slipcottages.js';
import { SLIP_TERRACE } from './slipterrace.js';
import { GRANITE_ROW } from './graniterow.js';
import { HARBOUR_LIGHTS } from './harbourlights.js';
import { SMUGGLERS } from './smugglers.js';
import { SMUGGLERS_RIDE } from './smugglersride.js';
import { HARBOURSIDE } from './harbourside.js';
import { HIGHER_TOWN } from './highertown.js';
import { HUGH_STREET } from './hughstreet.js';
import { THE_BANK } from './thebank.js';
import { STRAND_EAST } from './strandeast.js';
import { STRAND_SHELTER } from './strandshelter.js';
import { STRAND_TWELVE } from './strand12.js';
import { PINK_TERRACE } from './pinkterrace.js';
import { BALCONY_HOUSE } from './balconyhouse.js';
import { TRINITY_COTTAGES } from './trinitycottages.js';
import { AGNES_BARN } from './agnesbarn.js';
import { TROYTOWN_CAMPSITE } from './troytowncampsite.js';
import { TURKS_STORE } from './turksstore.js';
import { MARY_LIFEBOAT } from './marylifeboat.js';
import { STRAND_FLAT } from './strandflat.js';
import { karma } from './karma.js';
import { ST_MARYS } from './stmarys.js';
import { PAINTED_TERRACE } from './paintedterrace.js';
import { EVERGREEN } from './evergreen.js';
import { TIDELINE } from './tideline.js';
import { BARN_AND_WHITE_HOUSE } from './barnandwhitehouse.js';
import { IOS_SHOP } from './iosshop.js';
import { LANE_COTTAGE } from './lanecottage.js';
import { CREAM_HOUSE } from './creamhouse.js';
import { OLD_TOWN } from './oldtown.js';
import { CARRON_FARM } from './carronfarm.js';
import { CARRON_ROW } from './carronrow.js';
import { TOWN_PLACE } from './townplace.js';
import { MIDDLE_TOWN_APPLE } from './middletownapple.js';
import { PLAINS_HOUSE } from './plainshouse.js';
import { WEST_LANE_HOUSES } from './westlanehouses.js';
import { SIGNAL_ROCK_WEST } from './signalrockwest.js';
import { SIGNAL_ROCK_BARN } from './signalrockbarn.js';
import { HIGHER_TOWN_LONG } from './highertownlong.js';
import { HUGH_HOUSE } from './hughhouse.js';
import { VERONICA_LODGE } from './veronicalodge.js';
import { CARRON_CHALET } from './carronchalet.js';
import { GREEN_CHALETS } from './greenchalets.js';
import { CONNEMARA_CHALETS } from './connemarachalets.js';
import { CAMPSITE_WHITE_SHED } from './campsitewhiteshed.js';
import { AGNES_ISLAND_HALL } from './agnesislandhall.js';
import { AGNES_SMALLEST_HOUSE } from './agnessmallesthouse.js';
import { AGNES_LANES_END } from './agneslanesend.js';
import { GUGH_HOUSES } from './gughhouses.js';
import { BEHIND_TOWN_HALL } from './behindtownhall.js';
import { ISLAND_HALL } from './islandhall.js';
import { MARTINS_STORES } from './martinsstores.js';
import { CHY_CARN } from './chycarn.js';
import { CHURCH_STREET } from './churchstreet.js';
import { QUARTER_DECK } from './quarterdeck.js';
import { HAYCOCKS } from './haycocks.js';
import { MUSEUM } from './museum.js';
import { BELOW_BUZZA_TOWER } from './belowbuzzatower.js';
import { BUZZA_STREET } from './buzzastreet.js';
import { BUZZA_TANK } from './buzzahill.js';
import { GARRISON_PAVILION } from './garrisonpavilion.js';
import { CROMWELLS_CASTLE } from './cromwellscastle.js'; // w232576709 has no row in buildings.json: landmarks.js draws it
import { GARRISON_TOWER, GARRISON_TOWER_HOUSES } from './garrisontower.js'; // w233008125 has no row in buildings.json: landmarks.js draws it
import { BUZZA_TOWER } from './buzzatower.js'; // w241992149 has no row in buildings.json: landmarks.js draws it
import { CLAREMONT } from './claremont.js';
import { CLAREMONT_ROW } from './claremontrow.js';
import { SAMPHIRE } from './samphire.js';
import { MONAVEEN } from './monaveen.js';
import { MERRICKTOWN } from './merricktown.js';
import { ROSEVEAN } from './rosevean.js';
import { GODOLPHIN } from './godolphin.js';
import { BEHIND_MANSE } from './behindmanse.js';
import { STRAND_BACK_HOUSE } from './strandbackhouse.js';
import { METHODIST_MANSE } from './methodistmanse.js';
import { PORTHCRESSA_ROW } from './porthcressarow.js';
import { CLARENCE } from './clarence.js';
import { PEACEHAVEN } from './peacehaven.js';
import { ESCALLONIA } from './escallonia.js';
import { PIER_HOUSE } from './pierhouse.js';
import { QUAY_HOUSE } from './quayhouse.js';
import { BANK_CORNER } from './bankcorner.js';
import { PENNLYON } from './pennlyon.js';
import { SEA_SPRAY } from './seaspray.js';
import { APPLETREE } from './appletree.js';
import { ASHVALE } from './ashvale.js';
import { AVOCA } from './avoca.js';
import { DIAL_ROCKS } from './dialrocks.js';
import { READING_ROOM } from './readingroom.js';
import { HILLTOP_HOUSE } from './hilltop.js';
import { ROWESFIELD_HOUSE } from './rowesfield.js';
import { BOROUGHFARM_HOUSE } from './boroughfarm.js';
import { RACKET_TOWN } from './rackettown.js';
import { HELIPORT_HOUSES } from './heliport.js';
import { TOWNSHILL_HOUSE } from './townshill.js';
import { GLEN_HOUSE } from './glen.js';
import { COMMUNITY_CENTRE } from './communitycentre.js';
import { SEASPRAY_TRESCO } from './seaspraytresco.js';
import { BEHIND_SEASPRAY } from './behindseaspray.js';
import { FIELD_HUT_TRESCO } from './fieldhuttresco.js';
import { NEW_GRIMSBY_SHEDS } from './newgrimsbysheds.js';
import { BOAT_SHED_NEW_GRIMSBY } from './boatshednewgrimsby.js';
import { TEANIA } from './teania.js';
import { MIDDLE_FORK } from './middlefork.js'; // the big boarded shed on that plot is in ../close.js: only the bank before it is drawn here
import { STONE_HOUSE_NEW_GRIMSBY } from './stonehousenewgrimsby.js';
import { DOLPHIN_ROW } from './dolphinrow.js';
import { WHITE_BY_BAY_HOUSE } from './whitebybayhouse.js';
import { CREAM_ROW } from './creamrow.js';
import { WHITE_TERRACE_NEW_GRIMSBY } from './whiteterracenewgrimsby.js';
import { IVY_ROSE } from './ivyrose.js';
import { DOLPHIN_COTTAGE } from './dolphincottage.js';
import { DOLPHIN_TOWN } from './dolphintown.js';
import { BELMONT } from './belmont.js';
import { HONEYSUCKLE } from './honeysuckle.js';
import { SILVER_STREET } from './silverstreet.js';
import { PORTHCRESSA_VIEW } from './porthcressaview.js';
import { THE_WRASSE } from './thewrasse.js';
import { PORTHCRESSA_CORNER } from './porthcressacorner.js';
import { HUGH_STREET_BACKS } from './hughstreetbacks.js';
import { BLUE_FRONTED_SHOP } from './bluefrontedshop.js';
import { CHAPEL_ROW } from './chapelrow.js';
import { LONG_WHITE_TERRACE } from './longwhiteterrace.js';
import { OLD_WESLEYAN_CHAPEL } from './oldwesleyanchapel.js';
import { HALANGY_POINT } from './halangypoint.js';
import { SPANISH_LEDGE } from './spanishledge.js';
import { TOWN_HALL } from './townhall.js';
import { FOREDECK } from './foredeck.js';
import { SILVER_STREET_TOP } from './silverstreettop.js';
import { GALLEY } from './galley.js';
import { COUNCIL_OFFICES } from './counciloffices.js';
import { COASTGUARDS } from './coastguards.js';
import { LOWER_STRAND } from './lowerstrand.js';
import { STRAND_CHURCH } from './strandchurch.js';
import { STRAND_WEST } from './strandwest.js';
import { TURKS_HEAD } from './turkshead.js';
import { THE_FORGE } from './theforge.js';
import { OLD_QUAY } from './oldquay.js';
import { TOWN_BEACH } from './townbeach.js';
import { MIDDLE } from './middle.js';
import { MIDDLE_TOWN } from './middletown.js';
import { MIDDLE_TOWN_HUTS } from './middletownhuts.js';
import { SHOP_COTTAGE } from './shopcottage.js';
import { SANDY_LANE_CHALET } from './sandylanechalet.js';
import { HILL_ALONE } from './hillalone.js';
import { MIDDLE_TOWN_SLATES } from './middletownslates.js';
import { MIDDLETOWN_HOUSE } from './middletownhouse.js';
import { MIDDLETOWN_SHEDS } from './middletownsheds.js';
import { SEVEN_STONES } from './sevenstones.js';
import { HIGH_BARN } from './highbarn.js';
import { TILED_HOUSE } from './tiledhouse.js';
import { TURF_HOUSE } from './turfhouse.js';
import { NEW_GRIMSBY } from './newgrimsby.js';
import { RED_ROOFS } from './redroofs.js';
import { GARAGE, SEABREEZE } from './seabreeze.js';
import { JUST_HOME, PORTH, TERRACE_GARDEN } from './justhome.js';
import { OCEAN_VIEW } from './oceanview.js';
import { THE_MOORINGS } from './themoorings.js';
import { SEA_GARDEN, by } from './seagarden.js';
import { SEA_GARDEN_BARN } from './seagardenbarn.js';
import { SEA_GARDEN_SLATE } from './seagardenslate.js';
import { CORAL_PEARL } from './coralpearl.js';
import { PEBBLE_ROW } from './pebblerow.js';
import { LIFEBOAT_STATION } from './lifeboatstation.js';
import { SPRINGFIELD } from './springfield.js';
import { METHODIST_CHURCH } from './methodistchurch.js'; // nor has w72499133
import { WOOLPACK_LOOKOUT } from './woolpacklookout.js';
import { WOOLPACK_GUN } from './woolpackgun.js'; // w991175048 has no row in buildings.json: landmarks.js draws it
import { TELEGRAPH } from './telegraph.js'; // w233413389, the tower, has no row either: landmarks.js draws it
import { AGNES_LIGHT } from './agneslight.js'; // w347556590 has no row either: landmarks.js draws it
import { KEEPERS_HOUSE } from './keepershouse.js';
import { LIGHT_GATE } from './lightgate.js';
import { ST_AGNES_CHURCH } from './stagneschurch.js'; // w234155614 has no row in buildings.json: landmarks.js draws it
import { STAR_CASTLE } from './starcastle.js'; // nor has w72499436
import { ST_MARTINS_CHURCH } from './stmartinschurch.js'; // w233563478, the same
import { ST_MARYS_PARISH_CHURCH } from './stmaryschurch.js'; // w232699474 has no row either; its hall w241993160 has
import { THATCH } from './thatch.js'; // the cottage across the lane from it
import { ST_NICHOLAS_CHURCH } from './stnicholaschurch.js'; // St Nicholas' Church, Tresco, which has no row either
import { OLD_TOWN_CHURCH } from './oldtownchurch.js'; // nor has w112445625
import { ALL_SAINTS } from './allsaints.js'; // w232404446 has no row in buildings.json either
import { OLD_BLOCKHOUSE } from './oldblockhouse.js'; // w232670316, the same
import { DAYMARK } from './daymark.js'; // w391275278, the same
import { PAR_BEACH } from './parbeach.js';
import { GRENOFEN } from './grenofen.js';
import { PORTHLOO_LANE } from './porthloolane.js';
import { PORTHLOO_UPPER } from './porthlooupper.js';
import { HUGH_WHITES } from './hughwhites.js';
import { MUMFORDS } from './mumfords.js';
import { WEST_FRONT } from './westfront.js';
import { QUAY_STORES } from './quaystores.js';
import { HARBOUR_WALL_STORE } from './harbourwallstore.js';
import { ROCKY_HILL } from './rockyhill.js';
import { GARDEN_HOUSE } from './gardenhouse.js';
import { STEVAL } from './steval.js';
import { SUNNYSIDE } from './sunnyside.js';
import { BOARDED_HOUSE } from './boardedhouse.js';
import { DIBBLE_AND_GRUB } from './dibbleandgrub.js';
import { TOURIST_INFORMATION } from './touristinformation.js';
import { PORTHCRESSA_LANE } from './porthcressalane.js';
import { PORTHCRESSA_GLASS } from './porthcressaglass.js';
import { PORTHCRESSA_FLATS } from './porthcressaflats.js';
import { NEW_INN } from './newinn.js';
import { COBBLERS } from './cobblers.js';
import { COBBLERS_ROW } from './cobblersrow.js';
import { COBBLERS_BARN } from './cobblersbarn.js';
import { SLIP_HOUSE } from './sliphouse.js';
import { BAKERY_NEIGHBOUR } from './bakeryneighbour.js';
import { TERRACE_FACING } from './terracefacing.js';
import { PORTHCRESSA_BEACH } from './porthcressabeach.js';
import { PORTHCRESSA_GREEN } from './porthcressagreen.js';
import { PENNLYON_WEST } from './pennlyonwest.js';
import { BEACH_ROW } from './beachrow.js';
import { BEACH_BUNGALOWS } from './beachbungalows.js';
import { WEST_BUNGALOWS } from './westbungalows.js';
import { PENNLYON_EAST } from './pennlyoneast.js';
import { BEACH_WHITE_HOUSE } from './beachwhitehouse.js';
import { PORTHCRESSA_BLUE } from './porthcressablue.js';
import { GARRISON_PAIRS } from './garrisonpairs.js';
import { WHITE_HIPPED_PAIRS } from './whitehippedpairs.js';
import { GARRISON_TERRACE } from './garrisonterrace.js';
import { SOLAR_HOUSE } from './solarhouse.js';
import { TERRACE_AND_GABLE } from './terraceandgable.js';
import { GARRISON_GREY } from './garrisongrey.js';
import { GARRISON_PINK } from './garrisonpink.js';
import { GARRISON_WHITE } from './garrisonwhite.js';
import { CREAM_GREY_GABLES } from './creamgreygables.js';
import { OLD_TOWN_RED_ROW } from './oldtownredrow.js';

// A line each, so that two branches adding a place do not clash (.gitattributes).
import { GIG_SHED } from './gigshed.js';
import { ISLAND_FISH } from './islandfish.js';
import { BRYHER_STORES } from './bryherstores.js';
import { CHURCH_QUAY_HOUSE } from './churchquayhouse.js';
import { BRYHER_SHEDS } from './bryhersheds.js';
import { WHITE_HOUSE } from './bryherwhitehouse.js';
import { QUAY_HUT } from './quayhut.js';
import { WATCH_HOUSE } from './watchhouse.js';
import { LIGHTHOUSE_COTTAGE } from './lighthousecottage.js';
import { BAYWATCH_HOUSE } from './baywatch.js';
import { WHITE_BY_BAYWATCH } from './whitebybaywatch.js';
import { ROAD_COTTAGE } from './roadcottage.js';
import { NORMANDY_COTTAGE } from './normandycottage.js';
import { PELISTRY_HOUSES } from './pelistryhouses.js';
import { BOROUGH } from './borough.js';
import { ESTATE_OFFICE } from './estateoffice.js';
import { ROCKPOOL } from './rockpool.js';
import { BEACH_CAFE } from './ruinbeachcafe.js';
import { RAVENS_COTTAGE } from './ravenscottage.js';
import { LEMON_HALL } from './lemonhall.js';
import { MASONIC_HALL } from './masonichall.js';
import { BISHOP_AND_WOLF } from './bishopandwolf.js';
import { CURVED_SHOP } from './curvedshop.js';
import { PORTHLOO_TERRACE } from './porthlooterrace.js';
import { JULIETS_GARDEN } from './julietsgarden.js';
import { PORTHLOO_BOATYARD } from './porthlooboatyard.js';
import { PORTHLOO_BOAT_SHED } from './porthlooboatshed.js';
import { PORTHLOO_SHEDS } from './porthloosheds.js';
import { PORTHLOO_STUDIOS } from './porthloostudios.js';
import { WHITE_BY_CAMBERDOWN } from './whitebycamberdown.js';
import { CAMBERDOWN } from './camberdown.js';
import { AIRPORT } from './airport.js';
import { AIRPORTFIRE } from './airportfire.js';
import { AIRPORTBUNGALOWS } from './airportbungalows.js';
import { NORTHSHOREWHITEHOUSE } from './northshorewhitehouse.js';
import { HILLFOOT } from './hillfootcottage.js';
import { PLASTIC_TUNNELS } from './plastictunnels.js';
import { CREAM_BAY_HOUSE } from './creambayhouse.js';
import { HIGHER_TRENOWETH } from './highertrenoweth.js';
import { PORTH_HELLICK_HOUSE } from './porthhellickhouse.js';
import { BELOW_HIGHER_TOWN } from './belowhighertown.js';
import { RED_DORMER_HOUSE } from './reddormerhouse.js';
import { VINEYARD_BARNS } from './vineyardbarns.js';
import { LITTLE_ARTHUR } from './littlearthur.js';
import { THREE_DORMERS } from './threedormers.js';
import { TWO_DORMERS } from './twodormers.js';
import { HALANGY_MAST } from './halangymast.js';
import { GARRISON_BARN_HOUSE } from './garrisonbarnhouse.js';
import { TREWINCE } from './trewince.js';
import { TREWINCE_LOWER } from './trewincelower.js';
export const MADE = {
  233546431: karma,
  ...TOWN_BEACH,
  ...OLD_QUAY,
  ...DIAL_ROCKS,
  ...READING_ROOM,
  ...HILLTOP_HOUSE,
  ...ROWESFIELD_HOUSE,
  ...BOROUGHFARM_HOUSE,
  ...RACKET_TOWN,
  ...HELIPORT_HOUSES,
  ...TOWNSHILL_HOUSE,
  ...IVY_ROSE,
  ...DOLPHIN_COTTAGE,
  ...DOLPHIN_TOWN,
  ...MARYS_HALL,
  ...HARBOUR_LIGHTS,
  ...SMUGGLERS,
  ...SMUGGLERS_RIDE,
  ...WEST_FRONT,
  ...MUMFORDS,
  ...HUGH_WHITES,
  ...MIDDLE,
  ...NEW_GRIMSBY,
  ...FLYING_BOAT,
  ...DOLPHIN_HOUSE,
  ...PAR_BEACH,
  ...HARBOURSIDE,
  ...QUAY_STORES,
  ...HARBOUR_WALL_STORE,
  ...HUGH_STREET,
  ...HIGHER_TOWN,
  ...ST_MARYS,
  ...BRYHER,
  ...THE_FORGE,
  ...HELL_BAY,
  ...HELL_BAY_YARD,
  ...FRAGGLE_ROCK,
  ...BELOW_THE_TOWN,
  ...BOARDED_BUNGALOW,
  ...SOLEIL_DOR,
  ...SOLEIL_BEACH,
  ...RED_ROOF,
  ...PAINTED_TERRACE, ...EVERGREEN,
  ...TIDELINE, ...BARN_AND_WHITE_HOUSE, ...IOS_SHOP, ...LANE_COTTAGE, ...CREAM_HOUSE,
  ...CHURCH_STREET,
  ...QUARTER_DECK,
  ...HAYCOCKS,
  ...BELOW_BUZZA_TOWER,
  ...BUZZA_STREET,
  ...BUZZA_TANK,
  ...GARRISON_PAVILION,
  ...CROMWELLS_CASTLE,
  ...GARRISON_TOWER,
  ...WOOLPACK_GUN,
  ...WOOLPACK_LOOKOUT,
  ...GARRISON_TOWER_HOUSES,
  ...BUZZA_TOWER,
  ...CLAREMONT,
  ...CLAREMONT_ROW,
  ...SAMPHIRE,
  ...MONAVEEN,
  ...BUZZA_LANE_HOUSE,
  ...BUZZA_BALCONIES,
  ...MERRICKTOWN,
  ...ROSEVEAN,
  ...GODOLPHIN,
  ...BEHIND_MANSE,
  ...STRAND_BACK_HOUSE,
  ...METHODIST_MANSE,
  ...PORTHCRESSA_ROW,
  ...CLARENCE,
  ...CARRON_CHALET,
  ...GREEN_CHALETS,
  ...CONNEMARA_CHALETS,
  ...CAMPSITE_WHITE_SHED,
  ...ISLAND_HALL,
  ...MARTINS_STORES,
  ...PEACEHAVEN,
  ...ESCALLONIA,
  ...PIER_HOUSE,
  ...QUAY_HOUSE,
  ...BANK_CORNER,
  ...PENNLYON,
  ...SEA_SPRAY,
  ...SPANISH_LEDGE,
  ...TOWN_HALL,
  ...FOREDECK,
  ...SILVER_STREET_TOP,
  ...GALLEY,
  ...COUNCIL_OFFICES,
  ...BELL_ROCK,
  ...OLD_TOWN,
  ...HONEYSUCKLE,
  ...BELMONT,
  ...AVOCA,
  ...ALTAMIRA,
  ...CARNTOP,
  ...JASMINE,
  ...NORTHWETHEL,
  ...NEAP_TIDE,
  ...PROSPECT,
  ...CUSTOMS_HOUSE,
  ...BAY_TREE,
  ...APPLETREE,
  ...CHY_CARN,
  ...SLIP_COTTAGES,
  ...SLIP_TERRACE,
  ...COASTGUARDS,
  ...GRANITE_ROW,
  ...MIDDLE_TOWN,
  ...MIDDLETOWN_HOUSE,
  ...MIDDLE_TOWN_HUTS,
  ...SHOP_COTTAGE,
  ...SANDY_LANE_CHALET,
  ...HILL_ALONE,
  ...MIDDLE_TOWN_SLATES,
  ...MIDDLETOWN_SHEDS,
  ...TURF_HOUSE,
  ...SEVEN_STONES,
  ...HIGH_BARN,
  ...TILED_HOUSE,
  ...ASHVALE,
  ...SILVER_STREET,
  ...GRENOFEN,
  ...PORTHLOO_LANE,
  ...PORTHLOO_UPPER,
  ...PORTHCRESSA_VIEW,
  ...THE_WRASSE,
  ...PORTHCRESSA_CORNER,
  ...HUGH_STREET_BACKS,
  ...BLUE_FRONTED_SHOP, ...CHAPEL_ROW, ...OLD_WESLEYAN_CHAPEL,
  ...LONG_WHITE_TERRACE,
  ...HALANGY_POINT,
  ...LOWER_STRAND,
  ...STRAND_CHURCH,
  ...STRAND_WEST,
  ...TURKS_HEAD,
  ...RED_ROOFS,
  1067847993: by(SEABREEZE), // Seabreeze, Ocean View, The Moorings, Porth and Just Home, Old Grimsby
  1135521831: by(GARAGE),
  232633910: by(OCEAN_VIEW),
  493959656: by(THE_MOORINGS),
  493959657: by(PORTH),
  493959658: by(JUST_HOME, TERRACE_GARDEN),
  ...SEA_GARDEN,
  ...SEA_GARDEN_BARN,
  ...BEHINDRUINBEACH,
  ...OLDGRIMSBYBOARDED,
  ...ROUNDISLAND,
  ...VICARAGE,
  ...SEA_GARDEN_SLATE,
  ...CORAL_PEARL,
  ...PEBBLE_ROW,
  ...ST_AGNES_CHURCH,
  ...STAR_CASTLE,
  ...ST_MARTINS_CHURCH,
  ...AGNES_STORES,
  ...AGNES_NEW_HOUSES,
  ...METHODIST_CHURCH,
  ...SPRINGFIELD,
  ...ALL_SAINTS,
  ...TELEGRAPH,
  ...OLD_TOWN_CHURCH,
  ...ST_MARYS_PARISH_CHURCH,
  ...ST_NICHOLAS_CHURCH,
  ...THATCH,
  ...AGNES_LIGHT,
  ...KEEPERS_HOUSE,
  ...LIGHT_GATE,
  ...OLD_BLOCKHOUSE,
  ...DAYMARK,
  ...LIFEBOAT_STATION,
  ...AGNES_HIGHER_TOWN,
  ...AGNES_LOWER_TOWN,
  ...AGNES_MIDDLE_TOWN,
  ...AGNES_PARSONAGE,
  ...AGNES_SCHOOL,
  ...AGNES_PHONE_BOX_STORES,
  ...PORTHMELLON_INLAND,
  ...HUGH_TOWN_LEFTOVERS,
  ...AGNES_LIGHT_SHEDS,
  ...GARRISON_GATE,
  ...GATEHOUSE_COTTAGE,
  ...GARRISON_HOUSES,
  ...POLREATH,
  ...ROCKY_HILL,
  ...GARDEN_HOUSE,
  ...STEVAL,
  ...SUNNYSIDE,
  ...ISLAND_BAKERY,
  ...PHONE_BOX_HOUSES,
  ...PINE_SHEDS,
  ...VALLEY_HOUSE,
  ...PARADE,
  ...RIVIERA_HOUSE,
  ...PARK_BEHIND,
  ...BEHIND_PORTHCRESSA,
  ...SHEARWATER,
  ...CHURCH_TERRACE,
  ...PALE_ROW, ...DORMER_ROW, ...INFORMATION_HOUSES,
  ...LAUNCESTON_CLOSE, ...LONG_SHED,
  ...OLD_TOWN_STREET, ...OLD_TOWN_TERRACE,
  ...OLD_TOWN_GRANITE,
  ...SCHOOL_HOUSE,
  ...NORRARD_HOUSE,
  ...SILVERTREE_HOUSE,
  ...BAY_HOUSE,
  ...CLIFF_COTTAGE,
  ...THE_WARREN,
  ...SANDY_LANE,
  ...GREENSIDE_HOUSE,
  ...BEACH_COTTAGE,
  ...OLD_TOWN_BAY_HOUSE,
  ...OLD_TOWN_GABLE,
  ...OLD_TOWN_INN,
  ...BESIDE_BAY_TREE,
  ...OLD_TOWN_CAFE,
  ...THE_BANK,
  ...BAY_VIEW,
  ...MINCARLO,
  ...CARN_THOMAS,
  ...STRAND_ROW,
  ...STRAND_EAST,
  ...STRAND_SHELTER,
  ...STRAND_TWELVE,
  ...PINK_TERRACE,
  ...BALCONY_HOUSE,
  ...TRINITY_COTTAGES,
  ...AGNES_BARN,
  ...TROYTOWN_CAMPSITE,
  ...TURKS_STORE,
  ...MARY_LIFEBOAT,
  ...STRAND_FLAT,
  ...ALDERSYDE,
  ...ABBEY_FARM,
  ...ABBEY_ROW,
  ...THE_BARN,
  ...THE_LOOKOUT,
  ...BUZZA_TWIN_GABLES,
  ...LONGSTONE_TERRACE,
  ...FARMER_BROWNS,
  ...SUNNYSIDE_SHEDS,
  ...LONGSTONE,
  ...CARNWETHERS,
  ...CARNWETHERS_GARAGE,
  ...CARNWETHERS_BARNS,
  ...BUS_SHELTER_BUNGALOW,
  ...HARRYS_WALLS_HOUSES,
  ...COUNTRY_HOUSE,
  ...BARNS,
  ...LOWER_GANILLY,
  ...MOONROCK,
  ...BRYHER_COMMUNITY,
  ...BRYHER_HILLSIDE,
  ...BRYHER_LANE,
  ...BRYHER_DORMER_HOUSE,
  ...BRYHER_HOTEL_TRACK_SHEDS,
  ...BRYHER_LONG_LOW_HOUSE,
  ...BRYHER_NORTH_LANE,
  ...GREAT_PORTH_FARM,
  ...GREAT_PORTH_SHORE,
  ...BRYHER_VERONICA,
  ...BRYHER_POST,
  ...VINE_CAFE,
  ...VINE_LANE,
  ...VINE_HOUSES,
  ...BRYHER_SHORE,
  ...BRYHER_TOWN_HILL,
  ...MOONROCK_HOUSES,
  ...LEUMEAH,
  ...SANTAMANA,
  ...PORTHMELLON_LANE,
  ...PORTHMELLON_SHEDS,
  ...PORTHMELLON_ESTATE_SOUTH,
  ...PORTHCRESSA_GLASS,
  ...DIBBLE_AND_GRUB,
  ...TOURIST_INFORMATION,
  ...PORTHCRESSA_LANE,
  ...BOARDED_HOUSE,
  ...PORTHCRESSA_FLATS,
  ...NEW_INN,
  ...COBBLERS,
  ...COBBLERS_ROW,
  ...COBBLERS_BARN,
  ...SLIP_HOUSE,
  ...BAKERY_NEIGHBOUR,
  ...TERRACE_FACING,
  ...GIG_SHED,
  ...ISLAND_FISH,
  ...BRYHER_STORES,
  ...CHURCH_QUAY_HOUSE,
  ...BRYHER_SHEDS,
  ...WHITE_HOUSE,
  ...QUAY_HUT,
  ...PORTHCRESSA_BEACH,
  ...PORTHCRESSA_GREEN,
  ...PENNLYON_WEST,
  ...BEACH_ROW,
  ...BEACH_BUNGALOWS,
  ...WEST_BUNGALOWS,
  ...PENNLYON_EAST,
  ...BEACH_WHITE_HOUSE,
  ...PORTHCRESSA_BLUE,
  ...GARRISON_PAIRS,
  ...WHITE_HIPPED_PAIRS,
  ...GARRISON_TERRACE,
  ...SOLAR_HOUSE,
  ...TERRACE_AND_GABLE,
  ...GARRISON_GREY,
  ...GARRISON_PINK,
  ...GARRISON_WHITE,
  ...CREAM_GREY_GABLES,
  ...OLD_TOWN_RED_ROW,
  ...WATCH_HOUSE,
  ...LIGHTHOUSE_COTTAGE,
  ...BAYWATCH_HOUSE,
  ...WHITE_BY_BAYWATCH,
  ...ROAD_COTTAGE,
  ...NORMANDY_COTTAGE,
  ...PELISTRY_HOUSES,
  ...BOROUGH,
  ...ESTATE_OFFICE,
  ...ROCKPOOL,
  ...BEACH_CAFE,
  ...RAVENS_COTTAGE,
  ...CARRON_FARM,
  ...CARRON_ROW,
  ...TOWN_PLACE,
  ...MIDDLE_TOWN_APPLE,
  ...PLAINS_HOUSE,
  ...WEST_LANE_HOUSES,
  ...SIGNAL_ROCK_WEST,
  ...SIGNAL_ROCK_BARN,
  ...HIGHER_TOWN_LONG,
  ...LOBSTER_OYSTER,
  ...ABALONE,
  ...NAUTILUS,
  ...PORTHLOO_BOATYARD,
  ...PORTHLOO_BOAT_SHED,
  ...PORTHLOO_SHEDS,
  ...PORTHLOO_STUDIOS,
  ...CAMBERDOWN,
  ...WHITE_BY_CAMBERDOWN,
  ...HIGHER_TRENOWETH,
  ...PORTH_HELLICK_HOUSE,
  ...HUGH_HOUSE,
  ...VERONICA_LODGE,
  ...OLD_LANE,
  ...BEHIND_OLD_LANE,
  ...AGNES_WAITING_ROOM,
  ...AGNES_SOLAR_BARN,
  ...LOWER_TOWN_FARM,
  ...GARABEARA,
  ...PERIGLIS_COTTAGE,
  ...BULBSHOP,
  ...COVEAN_COTTAGE,
  ...LANE_COTTAGES,
  ...CONNEMARA_COTTAGE,
  ...MASONIC_HALL,
  ...BISHOP_AND_WOLF,
  ...CURVED_SHOP,
  ...PORTHLOO_TERRACE,
  ...JULIETS_GARDEN,
  ...LEMON_HALL,
  ...NETTED_BARN,
  ...WESTERLY_HOUSE,
  ...WESTERLY_SHEDS,
  ...BRYHER_CURVED_HUT,
  ...BRYHER_HILL_HOUSE,
  ...NORTH_TRACK_SHED,
  ...HILL_WHITE_HOUSE,
  ...BEACH_ROAD_HOUSE,
  ...BEHIND_STRAND,
  ...NEWMAN_HOUSE,
  ...NEWMAN_YARD,
  ...NEWMAN_SHED,
  ...THE_WHITE_HOUSE,
  ...HARRYS_LOOKOUT,
  ...GARRISON_HILL,
  ...TREGARTHENS_COTTAGE,
  ...TREGARTHENS_HOTEL,
  ...GREY_ABOVE,
  ...SLATE_GABLE,
  ...BANK_HOUSES,
  ...ISLAND_OFFICE,
  ...FLYING_BOAT_BARNS,
  ...FLYING_BOAT_LANE,
  ...TRESCO_FARM_SHEDS,
  ...VALHALLA,
  ...ABBEY_COURT,
  ...ABBEY_GLASSHOUSES,
  ...PENTLE_HOUSE,
  ...BLOCKHOUSE_COTTAGES,
  ...TRESCO_ABBEY,
  ...ABOVE_CHURCH, ...STRAND_SLOPE,
  ...BEHIND_STRAND_PAIRS,
  ...DORMER_BAND,
  ...YELLOW_ABOVE_PORTHMELLON,
  ...BEHIND_CHURCH,
  ...PORTHMELLON_SLOPE,
  ...BELOW_SANTAMANA,
  ...JACKSONS_HILL,
  ...PORTHMELLON_HILL,
  ...PORTHMELLON_ESTATE,
  ...PORTHMELLON_ESTATE_NORTH,
  ...PORTHMELLON_ESTATE_MIDDLE,
  ...BY_HOSPITAL,
  ...MARYS_HOSPITAL,
  ...AIRPORT,
  ...AIRPORTFIRE,
  ...AIRPORTBUNGALOWS,
  ...NORTHSHOREWHITEHOUSE,
  ...HILLFOOT,
  ...CREAM_BAY_HOUSE,
  ...PLASTIC_TUNNELS,
  ...MUSEUM,
  ...SEASPRAY_TRESCO,
  ...WHITE_TERRACE_NEW_GRIMSBY, ...STONE_HOUSE_NEW_GRIMSBY, ...TEANIA, ...MIDDLE_FORK, ...NEW_GRIMSBY_SHEDS,
  ...BEHIND_SEASPRAY,
  ...FIELD_HUT_TRESCO,
  ...WHITE_TERRACE_NEW_GRIMSBY, ...STONE_HOUSE_NEW_GRIMSBY, ...NEW_GRIMSBY_SHEDS,
  ...BOAT_SHED_NEW_GRIMSBY,
  ...GLEN_HOUSE, ...COMMUNITY_CENTRE,
  ...HALANGY_MAST,
  ...THREE_DORMERS,
  ...TWO_DORMERS,
  ...DOLPHIN_ROW, ...WHITE_BY_BAY_HOUSE,
  ...CREAM_ROW,
  ...AGNES_ISLAND_HALL,
  ...AGNES_SMALLEST_HOUSE,
  ...GUGH_HOUSES,
  ...AGNES_LANES_END,
  ...BEHIND_TOWN_HALL,
  ...BELOW_HIGHER_TOWN,
  ...RED_DORMER_HOUSE,
  ...VINEYARD_BARNS,
  ...GARRISON_BARN_HOUSE,
  ...LITTLE_ARTHUR,
  ...CHURCH_STREET_STORES,
  ...TREWINCE,
  ...TREWINCE_LOWER,
};
