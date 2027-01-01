"""The words on signs, as flat shapes for the game: each in the open typeface nearest to what its photograph shows, stretched and spaced to match.

usage: lettering.py FONTS [name ...]   (with names: only these are made and the rest kept, so only their fonts are wanted) writes src/scenery/made/letters.gen.js: { name: [width, [x, y, x, y, x, y, ...]] }
FONTS holds the packages named below, unpacked from npm: npm pack @fontsource/NAME, tar x into FONTS/NAME. All are under the SIL Open Font License,
which lets outlines of words be used freely; no font is shipped. Units are thousandths of a capital's height, three points a triangle, the foot of
the letters at 0.
"""
import glob
import json
import os
import sys

from fontTools.pens.boundsPen import BoundsPen
from fontTools.pens.recordingPen import DecomposingRecordingPen
from fontTools.ttLib import TTFont
from shapely import constrained_delaunay_triangles
from shapely.affinity import affine_transform
from shapely.geometry import Polygon
from shapely.ops import unary_union

# name: text, package, weight, stretch across, extra space between letters, extra between words (shares of a capital), what is added to every stroke
SIGNS = {
    "teania": ("TEANIA", "tinos", 700, 1.0, 0.12, 0.1, 0.0),  # pale capitals on the small black plate at the corner of Teania, Middle Town, St Martin's (P982)
    "boat club old town": ("OLD TOWN", "open-sans", 800, 1.0, 0.03, 0.05, 0.03),  # navy on the plate fixed to a stone by the quay road at Old Town (P1127), as is the next
    "boat club boat": ("Boat Club", "open-sans", 700, 1.0, 0.0, 0, 0.0),
    "customs olde": ("YE OLDE", "tinos", 700, 1.0, 0.1, 0.1, 0.0),  # white, bent round the black oval on the Old Customs House behind The Bank, Hugh Town (P1401), as is the next; the year between them can't be read
    "customs house": ("CUSTOMS HOUSE", "tinos", 700, 1.0, 0.1, 0.1, 0.0),
    "woolpack battery": ("Woolpack Battery", "arimo", 400, 1.0, 0.03, 0, 0.0),  # white on the small green plate on the gateway of Woolpack Battery, the Garrison (P689)
    "bottle vineyard": ("VINEYARD", "arimo", 700, 1.0, 0.1, 0, 0.05),  # white on the blue board cut like a bottle, by the lane below Higher Town, St Martin's (P800), as is the next
    "bottle shop": ("SHOP", "arimo", 700, 1.0, 0.1, 0, 0.05),
    "tregarthens": ("TREGARTHENS", "tinos", 400, 1.0, 0.16, 0, 0.01),  # thin dark capitals with small feet, standing on the white front of Tregarthen's Hotel (P1606)
    "tregarthens hotel": ("TREGARTHENS HOTEL", "arimo", 700, 1.0, 0.12, 0.2, 0.0),  # the same hotel's side to the harbour, heavier and darker, seen only from the water (P928, P762)
    "plains": ("PLAINS", "josefin-sans", 600, 0.86, 0.03, 0, 0.02),  # white on the dark board of the black garden gate at Plains, St Martin's (P1681)
    "apple tree": ("APPLE TREE", "tinos", 700, 1.0, 0.1, 0.1, 0.0),  # pale letters bent round the top of the oval plate at Apple Tree, Middle Town (P981)
    "harrys lookout harrys": ("Harry's", "tinos", 400, 1.0, 0.02, 0, 0.012),  # white on the oval slate by the yellow door of Harry's Lookout (P1422), as is the next
    "harrys lookout lookout": ("Lookout", "tinos", 400, 1.0, 0.02, 0, 0.012),
    "harrys walls": ("HARRY'S WALLS", "cabin", 500, 1.0, 0.16, 0.25, 0.0),  # the black capitals on the white arrow board by the path at Porthloo (P505)
    "gugh private": ("PRIVATE", "arimo", 400, 1.0, 0.08, 0, 0.01),  # dark capitals on the weathered board by the gateway on Gugh (P1666)
    "museum m": ("M", "arimo", 700, 1.0, 0, 0, 0.0),  # the black capitals one above another on the white strip at the corner of the Isles of Scilly Museum (P1568), as are the next three
    "museum u": ("U", "arimo", 700, 1.0, 0, 0, 0.0),
    "museum s": ("S", "arimo", 700, 1.0, 0, 0, 0.0),
    "museum e": ("E", "arimo", 700, 1.0, 0, 0, 0.0),
    "bishop wolf bishop": ("BISHOP", "cabin", 500, 1.0, 0.42, 0, 0.0),  # pale letters stood off the granite of the Bishop & Wolf, far apart (P114, P113), as are the next five; of an older word only T U T S is left
    "bishop wolf and": ("AND", "cabin", 500, 1.0, 0.42, 0, 0.0),
    "bishop wolf wolf": ("WOLF", "cabin", 500, 1.0, 0.42, 0, 0.0),
    "bishop wolf t": ("T", "cabin", 500, 1.0, 0, 0, 0.0),
    "bishop wolf u": ("U", "cabin", 500, 1.0, 0, 0, 0.0),
    "bishop wolf s": ("S", "cabin", 500, 1.0, 0, 0, 0.0),
    "bishop wolf sign the": ("The", "marcellus", 400, 1.0, 0.05, 0, 0.02),  # on the scroll of the same pub's painted board (P114), as are the next two
    "bishop wolf sign bishop": ("BISHOP &", "marcellus", 400, 0.95, 0.03, -0.15, 0.03),
    "bishop wolf sign wolf": ("WOLF", "marcellus", 400, 0.95, 0.03, 0, 0.03),
    "woodcock mumford": ("WOODCOCK & MUMFORD", "cabin", 600, 1.0, 0.13, 0.2, 0.012),  # red letters stood off the pebbledash next door (P114)
    "t shirts t": ("t'", "kaushan-script", 400, 1.0, 0, 0, 0.01),  # brushed in white on the curved shop's board (P45), as is the next
    "t shirts shirts": ("shirts", "kaushan-script", 400, 1.0, 0, 0, 0.01),
    "tamarisk tamarisk": ("Tamarisk", "architects-daughter", 400, 1.0, 0.0, 0, 0.03),  # the gallery's wooden board on the same house (P45), as is the next
    "tamarisk gallery": ("Gallery", "cabin", 500, 1.05, 0.08, 0, 0.0),
    "island tshirt": ("ISLAND T-SHIRT", "marcellus", 400, 1.0, 0.03, 0, 0.0),  # white, on the glass of its windows (P113, P45), as is the next
    "island tshirt company": ("COMPANY", "marcellus", 400, 1.0, 0.2, 0, 0.0),
    "trenoweth higher": ("HIGHER", "tinos", 700, 0.95, 0.06, 0, 0.0),  # pale gold on the black plate by the door of Higher Trenoweth (P335), as is the next
    "trenoweth trenoweth": ("TRENOWETH", "tinos", 700, 0.95, 0.06, 0, 0.0),
    "thatch": ("THATCH", "tinos", 400, 1.1, 0.16, 0, 0.0),  # white capitals cut in a slate by the door of Thatch, Tresco (P1312)
    "war graves one": ("Commonwealth", "nunito-sans", 800, 1.0, 0.02, 0, 0.0),  # white on a green plate on the churchyard wall, St Nicholas, Tresco (P1110), as are the next three
    "war graves two": ("War Graves", "nunito-sans", 800, 1.0, 0.02, 0, 0.0),
    "war graves over": ("At this location there are", "nunito-sans", 600, 1.0, 0.02, 0, 0.0),
    "war graves under": ("www.cwgc.org", "nunito-sans", 800, 1.0, 0.03, 0, 0.0),
    "nicholas one": ("ST NICHOLAS CHURCH", "tinos", 700, 1.0, 0.06, 0.1, 0.0),  # the head of the bronze plate by the churchyard gate (P1110); the small lines under it can't be read
    "nicholas two": ("TRESCO", "tinos", 700, 1.0, 0.06, 0, 0.0),
    "ios i": ("I", "tinos", 700, 1.0, 0, 0, 0.0),  # thick grey letters stood on the slab over a shop's door, and painted on its board (P1134, P1124), as are the next two
    "ios o": ("O", "tinos", 700, 1.0, 0, 0, 0.0),
    "ios s": ("S", "tinos", 700, 1.0, 0, 0, 0.0),
    "ios board i": ("I", "tinos", 400, 1.0, 0, 0, 0.0),  # the same, thinner, as painted on the board on its side
    "ios board o": ("O", "tinos", 400, 1.0, 0, 0, 0.0),
    "ios board s": ("S", "tinos", 400, 1.0, 0, 0, 0.0),
    "novehicles no": ("NO VEHICLES", "arimo", 400, 1.0, 0.12, 0.25, 0.01),  # gold capitals on the navy plate by the gate of Trinity Cottages (P698), line by line
    "novehicles or": ("OR CYCLES", "arimo", 400, 1.0, 0.12, 0.25, 0.01),
    "novehicles allowed": ("ALLOWED", "arimo", 400, 1.0, 0.12, 0, 0.01),
    "novehicles beyond": ("BEYOND", "arimo", 400, 1.0, 0.12, 0, 0.01),
    "novehicles point": ("THIS POINT", "arimo", 400, 1.0, 0.12, 0.25, 0.01),
    "the white house": ("THE WHITE HOUSE", "tinos", 700, 0.95, 0.06, 0.1, 0.01),  # white, on a black board with an arched top, high on a white wall (P1126); too small there to tell its letters, so judged
    "island hall": ("St Martin's Island Hall", "arimo", 700, 1.0, 0.03, 0.05, 0.01),  # black, the one line that can be read on the big white board of the Island Hall, St Martin's (P1660)
    "way coastal": ("COASTAL", "barlow-condensed", 600, 1.12, 0.1, 0, 0.0),  # black, painted by hand on a white board by the boat sheds at Porthloo (P1699), as is the next
    "way path": ("PATH", "barlow-condensed", 600, 1.0, 0.1, 0, 0.0),
    "art": ("ART", "arimo", 700, 1.0, 0.04, 0, 0.0),  # black on a small white board by Porthloo Studios (P1656)
    "dibble": ("dibble", "short-stack", 400, 0.95, 0.12, 0, 0.0),  # a cafe's board: thin round hand lettering over and under a small sun (P1151), as are the next two
    "dibble and": ("&", "short-stack", 400, 1.0, 0, 0, 0.0),
    "grub": ("grub", "short-stack", 400, 0.95, 0.12, 0, 0.0),
    "farmer brown": ("FARMER BROWN'S", "arimo", 700, 0.92, 0.07, 0.12, 0.02),  # black on a white board in the gable of a bulb shop (P1565), as is the next
    "bulb shop": ("BULB SHOP", "arimo", 700, 0.92, 0.07, 0.12, 0.02),
    "closed serif": ("CLOSED", "tinos", 700, 1.05, 0.04, 0, 0),  # black on the white board that leans on Covean Cottage's garden wall (P254)
    "bulbshop one": ("BULBSHOP", "tinos", 700, 1.0, 0.06, 0, 0.02),  # gold on a blue-green board in the gable of the Bulbshop, St Agnes (P1644); two smaller lines under it can't be read
    "periglis cottage": ("PERIGLIS COTTAGE", "tinos", 700, 1.15, 0.12, 0.1, 0.01),  # small dark capitals on the blue board under its window (P51)
    "chirgwin": ("R.CHIRGWIN & SON", "marcellus", 400, 1.0, 0.03, 0.12, 0.022),  # the leaning green and cream board over the shop on Hugh Street (P311), as are the next six
    "chirgwin provision": ("PROVISION", "marcellus", 400, 1.0, 0.06, 0, 0.012),
    "chirgwin merchants": ("MERCHANTS", "marcellus", 400, 1.0, 0.03, 0, 0.012),
    "chirgwin agents": ("AGENTS", "marcellus", 400, 1.0, 0.06, 0, 0.012),
    "chirgwin for": ("FOR", "marcellus", 400, 1.1, 0.12, 0, 0.012),
    "chirgwin gilbey": ("W & A.GILBEY", "marcellus", 400, 1.0, 0.03, 0, 0.012),
    "island style": ("island style", "architects-daughter", 400, 1.1, 0.04, 0.05, 0.01),  # on its blinds
    "mumford m": ("M", "cabin", 700, 0.95, 0, 0, 0.012),  # big white letters stood round the corner of the newsagent, each on its own (P189), as are the next five
    "mumford u": ("U", "cabin", 700, 0.95, 0, 0, 0.012),
    "mumford f": ("F", "cabin", 700, 0.95, 0, 0, 0.012),
    "mumford o": ("O", "cabin", 700, 0.95, 0, 0, 0.012),
    "mumford r": ("R", "cabin", 700, 0.95, 0, 0, 0.012),
    "mumford d": ("D", "cabin", 700, 0.95, 0, 0, 0.012),
    "town hall vr": ("VR", "tinos", 700, 0.92, 0.1, 0, 0),  # cut in the stone shield on the Town Hall's gable (P465), as is the next
    "town hall 1887": ("1887", "gelasio", 700, 0.95, 0.06, 0, 0),
    "galley the galley": ("THE GALLEY", "tinos", 400, 1.0, 0.04, 0.1, 0.012),  # white on the red fascia of the fish and chip shop (P220), as are the next three on its hanging board
    "galley small": ("The Galley", "tinos", 700, 0.95, 0.03, 0.05, 0),
    "galley restaurant": ("RESTAURANT", "tinos", 700, 0.6, 0.03, 0, 0),
    "galley upstairs": ("UPSTAIRS", "tinos", 700, 0.75, 0.03, 0, 0),
    "foredeck i": ("I", "tinos", 700, 1.0, 0, 0, 0),  # the I and S of the brown board at The Foredeck; the O between them has two gig oars across it (P219)
    "foredeck s": ("S", "cinzel", 500, 1.3, 0, 0, 0.01),
    "foredeck the foredeck": ("THE FOREDECK", "uncial-antiqua", 400, 0.75, 0.04, 0.1, 0.02),
    "foredeck from": ("...from the islands since 1972", "open-sans", 800, 1.15, 0.02, 0.05, 0),
    "foredeck blind": ("The Foredeck", "uncial-antiqua", 400, 0.8, 0.03, 0.05, 0.01),  # faded on its green blinds
    "foredeck gallery": ("Gallery", "cabin", "700-italic", 1.0, 0.02, 0, 0.02),  # all that can be read of the blue and white board up the street
    "old town café": ("Old Town Café", "fondamento", "400-italic", 1.12, 0.03, 0.06, 0),  # the cafe's blue board (P1574), and the words that can be read on its painted planks
    "plank oldtowncafe": ("Old Town Cafe", "special-elite", 400, 1.1, 0.06, 0.1, 0.01),
    "plank welcome": ("WELCOME", "special-elite", 400, 1.1, 0.12, 0, 0.03),
    "plank coffee": ("COFFEE", "special-elite", 400, 1.1, 0.12, 0, 0.03),
    "plank cakes": ("CAKES", "special-elite", 400, 1.1, 0.12, 0, 0.03),
    "lighthouse": ("LIGHTHOUSE", "tinos", 400, 1.0, 0.1, 0, 0.01),  # cream on a dark board under the cedar gable (P1257)
    "bay": ("BAY", "tinos", 400, 1.0, 0.1, 0, 0.01),  # white on a slate beside a door, two lines (P1219, P1218), as is the next
    "bay house": ("HOUSE", "tinos", 400, 1.0, 0.1, 0, 0.01),
    "cliff": ("CLIFF", "tinos", 400, 1.0, 0.1, 0, 0.01),  # the same in a porch's gable, over the word `cottage` (P1225)
    "norrard": ("NORRARD", "tinos", 400, 1.0, 0.08, 0, 0),  # white on a slate beside the porch (P1265)
    "townshill": ("TOWNSHILL", "tinos", 400, 1.0, 0.1, 0, 0),  # white on the slate by its door (P1313)
    "rowesfield": ("ROWESFIELD", "tinos", 400, 1.0, 0.08, 0, 0),  # pale on a slate by its west door, seen from the air
    "hill top": ("HILL TOP", "tinos", 400, 1.0, 0.1, 0, 0),  # cut in the oval board on its gate (P1253)
    "speros": ("Speros", "nothing-you-could-do", 400, 1.0, 0.0, 0, 0.045),  # white brush writing on a blue-grey board over the door (P456)
    "tearaway": ("TEARAWAY", "gelasio", "700-italic", 1.0, 0.05, 0, 0),  # a gig's bow (P456 shows its last letters)
    "deck top": ("Top Deck", "tinos", 700, 1.0, 0.03, 0.05, 0),  # white on a dark blue plate by Quarter Deck's door (P1499), as are the next two
    "deck mid": ("Midships", "tinos", 700, 1.0, 0.03, 0.05, 0),
    "deck quarter": ("Quarter Deck", "tinos", 700, 1.0, 0.03, 0.05, 0),
    "albany": ("ALBANY", "besley", 800, 1.1, 0.09, 0, 0),  # cut in marble and blacked, a wide slab serif (P1399), as is the next
    "house": ("HOUSE.", "besley", 800, 1.1, 0.09, 0, 0),
    "number 31": ("31", "arimo", 700, 1.0, 0.03, 0, 0),  # big and black on a white porch (P1568)
    "great": ("Great", "dm-serif-display", 400, 1.0, 0.03, 0, 0),  # white on a slate (P1549), as is the next
    "ganilly": ("Ganilly", "dm-serif-display", 400, 1.0, 0.03, 0, 0),
    "tideline t": ("T", "yanone-kaffeesatz", 700, 1.0, 0, 0, 0),  # the shop Tideline's sign, each letter at its own height over a sand hill (P398), as are the next five
    "tideline i": ("i", "yanone-kaffeesatz", 700, 1.0, 0, 0, 0),
    "tideline d": ("d", "yanone-kaffeesatz", 700, 1.0, 0, 0, 0),
    "tideline e": ("e", "yanone-kaffeesatz", 700, 1.0, 0, 0, 0),
    "tideline l": ("l", "yanone-kaffeesatz", 700, 1.0, 0, 0, 0),
    "tideline n": ("n", "yanone-kaffeesatz", 700, 1.0, 0, 0, 0),
    "blues": ("Blues", "gochi-hand", 400, 1.1, 0.02, 0, 0.004),  # brushed in white on the restaurant's board next door (P308)
    "boat tickets boat": ("BOAT", "open-sans", 700, 0.85, 0.04, 0, 0),  # the boards of the boatmen by Tideline's door (P398)
    "boat tickets tickets": ("TICKETS", "open-sans", 700, 0.85, 0.04, 0, 0),
    "calico": ("calico", "uncial-antiqua", 400, 0.95, 0.06, 0, 0),  # the shop at Quay House, thin uncial letters (P1691)
    "jack": ("jack", "uncial-antiqua", 400, 0.95, 0.06, 0, 0),
    "beware": ("BEWARE", "tinos", 700, 0.85, 0.04, 0, 0),
    "pirates": ("PIRATES", "tinos", 700, 0.85, 0.04, 0, 0),
    "quay": ("QUAY", "tinos", 400, 1.0, 0.06, 0, 0.01),  # over its blue door
    "quayhouse house": ("HOUSE", "tinos", 400, 1.0, 0.06, 0, 0.01),
    "r douglas": ("R. DOUGLAS", "rokkitt", 700, 1.15, 0.06, 0.1, 0.01),  # a broad slab serif (P119)
    "buckingham": ("BUCKINGHAM", "tinos", 700, 0.9, 0.05, 0, 0),
    "binoculars": ("Binoculars", "gelasio", 400, 1.0, 0.03, 0, 0),  # on the blinds
    "cameras": ("Cameras", "gelasio", 400, 1.0, 0.03, 0, 0),
    "toiletries": ("Toiletries", "gelasio", 400, 1.0, 0.03, 0, 0),
    "suncare": ("Suncare", "gelasio", 400, 1.0, 0.03, 0, 0),
    "inn the": ("The", "im-fell-english", 400, 1.0, 0.04, 0, 0.01),  # the Old Town Inn's green sign, big and small capitals (P1545)
    "inn ld": ("LD", "im-fell-english", 400, 1.0, 0.04, 0, 0.01),
    "inn t": ("T", "im-fell-english", 400, 1.0, 0.04, 0, 0.01),
    "inn own": ("OWN", "im-fell-english", 400, 1.0, 0.04, 0, 0.01),
    "inn i": ("I", "im-fell-english", 400, 1.0, 0.04, 0, 0.01),
    "inn nn": ("NN", "im-fell-english", 400, 1.0, 0.04, 0, 0.01),
    "inn oti": ("OTI", "limelight", 400, 1, 0.03, 0.05, 0),  # its white board of 2019 (P48)
    "inn oldtown": ("The Old Town Inn", "special-elite", 400, 1, 0.03, 0.05, 0),
    "inn pub food": ("Traditional Pub Food", "special-elite", 400, 1, 0.03, 0.05, 0),
    "inn cask": ("Cask Ales", "special-elite", 400, 1, 0.03, 0.05, 0),
    "inn beer": ("Large Beer Garden", "special-elite", 400, 1, 0.03, 0.05, 0),
    "inn function": ("& Function Room", "special-elite", 400, 1, 0.03, 0.05, 0),
    "inn superior": ("Superior", "special-elite", 400, 1, 0.03, 0.05, 0),
    "inn old town inn": ("OLD TOWN INN", "patrick-hand-sc", 400, 1, 0.03, 0.05, 0),  # its blackboard (P48)
    "inn food served daily": ("FOOD SERVED DAILY", "patrick-hand-sc", 400, 1, 0.03, 0.05, 0),
    "inn a great selection": ("A GREAT SELECTION", "patrick-hand-sc", 400, 1, 0.03, 0.05, 0),
    "inn of cider real ales": ("OF CIDER & REAL ALES", "patrick-hand-sc", 400, 1, 0.03, 0.05, 0),
    "inn to enjoy in one of": ("TO ENJOY IN ONE OF", "patrick-hand-sc", 400, 1, 0.03, 0.05, 0),
    "inn our beer gardens": ("OUR BEER GARDENS", "patrick-hand-sc", 400, 1, 0.03, 0.05, 0),
    "inn we also serve an": ("WE ALSO SERVE AN", "patrick-hand-sc", 400, 1, 0.03, 0.05, 0),
    "inn amazing sunday": ("AMAZING SUNDAY", "patrick-hand-sc", 400, 1, 0.03, 0.05, 0),
    "inn roast": ("ROAST", "patrick-hand-sc", 400, 1, 0.03, 0.05, 0),
    "the new inn": ("THE NEW INN", "goudy-bookletter-1911", 400, 1.0, 0.06, 0.18, 0.01),  # white on the blue board; the curls on its first and last letters are drawn in newinn.js (P1212, P706)
    "twelve": ("12", "tinos", 400, 1.0, 0.04, 0, 0.01),  # number 12 the Strand's small slate (P1146)
    "lifeboats": ("Lifeboats", "open-sans", 700, 0.96, -0.02, 0, 0),  # white on navy over St Mary's lifeboat station's door, the RNLI's own rounded sans (P458, P975), as is the next
    "marys lifeboat station": ("St Mary's lifeboat station", "open-sans", 700, 0.96, -0.02, 0, 0),
    "rnli r": ("R", "open-sans", 700, 0.92, 0, 0, 0),  # the four letters of the RNLI's flag (P975)
    "rnli n": ("N", "open-sans", 700, 0.92, 0, 0, 0),
    "rnli l": ("L", "open-sans", 700, 0.92, 0, 0, 0),
    "rnli i": ("I", "open-sans", 700, 0.92, 0, 0, 0),
    "high barn": ("HIGH BARN", "domine", 700, 0.95, 0.06, 0.1, 0),  # a small slate by the door (P555)
    "bryher stores bryher": ("BRYHER", "tinos", 400, 1.05, 0.12, 0, 0.005),  # dark blue capitals on two white boards over the old Bryher Stores (P270), as is the next
    "bryher stores stores": ("STORES", "tinos", 400, 1.05, 0.12, 0, 0.005),
    "moonrock": ("MOONROCK", "cabin", 400, 1.0, 0.14, 0, 0),  # cut in a grey board at Moonrock, Bryher (P564), as are the next seven
    "island fish i": ("I", "cinzel", 400, 1.0, 0, 0, 0),
    "island fish sland": ("SLAND", "cinzel", 400, 1.0, 0.05, 0, 0),
    "island fish f": ("F", "cinzel", 400, 1.0, 0, 0, 0),
    "island fish ish": ("ISH", "cinzel", 400, 1.0, 0.05, 0, 0),
    "up the path": ("UP THE PATH", "cabin", 500, 1.0, 0.1, 0.15, 0),
    "new p": ("NEW P", "cabin", 500, 1.0, 0.12, 0.2, 0.01),  # all of it that can be seen
    "post": ("POST", "cabin", 600, 1.0, 0.03, 0, 0),  # the red oval at Bryher's post office (P702), as are the next five
    "office": ("OFFICE", "cabin", 600, 1.0, 0.03, 0, 0),
    "sorry": ("Sorry", "architects-daughter", 400, 1.0, 0.0, 0, 0.05),
    "closed": ("CLOSED", "cabin", 700, 1.0, 0.02, 0, 0.03),
    "chalk gallery": ("Gallery", "architects-daughter", 400, 1.05, 0.02, 0.1, 0),
    "chalk vine": ("Vine", "architects-daughter", 400, 0.8, 0.02, 0.1, 0),  # the Vine Café's board by the lane (P354)
    "chalk cafe": ("Café", "architects-daughter", 400, 0.8, 0.02, 0.1, 0),
    "chalk open": ("OPEN", "architects-daughter", 400, 1.05, 0.08, 0.1, 0),
    "school house": ("SCHOOL HOUSE", "tinos", 700, 0.95, 0.06, 0.05, 0),  # white on a slate over the gate (P1296)
    "greenside": ("GREENSIDE", "tinos", 700, 0.95, 0.06, 0, 0),  # by the door (P1294)
    "seaspray tresco": ("SEASPRAY", "tinos", 700, 0.95, 0.06, 0, 0),  # the same, on the porch next door (P1354)
    "beach cottage": ("BEACH COTTAGE", "tinos", 700, 0.95, 0.06, 0.05, 0),  # on the gable (P1221, P1323)
    "carnwethers": ("Carnwethers", "gelasio", 400, 1.0, 0.05, 0, 0.01),  # a slate by the front door, two lines (P1509)
    "carnwethers house": ("House", "gelasio", 400, 1.0, 0.05, 0, 0.01),
    "the seven": ("THE SEVEN", "tinos", 400, 0.82, 0.03, 0.02, 0.012),  # the Seven Stones, a narrow painted roman (P583, P1003)
    "stones inn": ("STONES INN", "tinos", 400, 0.82, 0.03, 0.02, 0.012),
    "sevenstones": ("SEVENSTONES", "domine", 700, 0.8, 0.0, 0, 0.01),  # yellow on a green board on the gate (P1003)
    "the seven stones": ("The Seven Stones", "architects-daughter", 400, 1.05, 0.02, 0.1, 0),  # in chalk (P1003)
    "boatmens association": ("ST. MARYS B   ATMENS ASSOCIATION", "arimo", 700, 0.98, 0.07, 0, 0.0),  # red on the white board of the hut on the old quay (P202); a ship's wheel stands for the O
    "boatmens board 1": ("WHEN TICKET OFFICE", "arimo", 700, 0.95, 0.06, 0, 0.0),  # the notice in its window, as are the next six
    "boatmens board 2": ("IS CLOSED, TICKETS", "arimo", 700, 0.95, 0.06, 0, 0.0),
    "boatmens board 3": ("ARE AVAILABLE FROM", "arimo", 700, 0.95, 0.06, 0, 0.0),
    "boatmens board 4": ("\"SPORTS MODE\" OR", "arimo", 700, 0.95, 0.06, 0, 0.0),
    "boatmens board 5": ("\"CALICO JACKS\"", "arimo", 700, 0.95, 0.06, 0, 0.0),
    "boatmens board 6": ("THERE IS NO NEED", "arimo", 700, 0.95, 0.06, 0, 0.0),
    "boatmens board 7": ("TO BOOK IN ADVANCE", "arimo", 700, 0.95, 0.06, 0, 0.0),
    "bacon": ("BACON", "cabin", 600, 0.95, 0.08, 0, 0.0),  # white on the old buoy on the old quay (P590)
    "waiting room and": ("Waiting Room and", "cabin", 400, 1.0, 0.03, 0, 0),  # pale letters on the navy board under the Harbourside's deck (P717)
    "luggage store": ("Luggage Store", "cabin", 400, 1.0, 0.03, 0, 0),
    "the harbourside": ("The Harbourside", "architects-daughter", 400, 1.05, 0.02, 0.1, 0),  # pen writing on blue (P199)
    "mermaid inn": ("MERMAID INN", "rokkitt", 800, 1.0, 0.03, 0.05, 0),  # a fat slab serif (P188)
    "mermaid bar": ("BAR & RESTAURANT", "rokkitt", 600, 1.0, 0.06, 0.05, 0),
    "the mermaid": ("THE MERMAID", "tinos", 700, 1.0, 0.03, 0, 0),  # white on the blue boards by the Mermaid door and on its hanging sign (P108), as are the next eleven
    "mermaid welcome to": ("Welcome to", "tinos", 700, 0.85, 0.02, 0, 0),
    "slip inn bar": ("SLIP INN BAR", "tinos", 700, 0.72, 0.02, 0, 0),
    "mermaid the mermaid": ("THE MERMAID", "tinos", 700, 0.72, 0.02, 0, 0),
    "mermaid real ales": ("REAL ALES", "tinos", 700, 0.72, 0.02, 0, 0),
    "mermaid great food": ("GREAT FOOD", "tinos", 700, 0.72, 0.02, 0, 0),
    "mermaid families": ("FAMILIES", "tinos", 700, 0.72, 0.02, 0, 0),
    "mermaid welcome": ("WELCOME", "tinos", 700, 0.72, 0.02, 0, 0),
    "mermaid functions": ("FUNCTIONS", "tinos", 700, 0.72, 0.02, 0, 0),
    "mermaid dog friendly": ("DOG FRIENDLY", "tinos", 700, 0.72, 0.02, 0, 0),
    "mermaid disabled": ("DISABLED", "tinos", 700, 0.72, 0.02, 0, 0),
    "mermaid access": ("ACCESS", "tinos", 700, 0.72, 0.02, 0, 0),
    "harbour office": ("HARBOUR OFFICE", "arimo", 700, 1.0, 0.06, 0.25, 0),  # white on navy at the north end of the Harbourside, St Mary's Quay, before 2015 (P109)
    "atlantic hotel": ("ATLANTIC HOTEL", "open-sans-condensed", 700, 1.0, 0.08, 0.35, 0),  # over the beach (P208)
    "atlantic": ("ATLANTIC", "cabin", 700, 1.08, 0.13, 0, 0.012),  # on the street, a broad round sans with a painted shade (P214)
    "hotel": ("HOTEL", "cabin", 700, 1.08, 0.16, 0, 0.012),
    "atlantic inn": ("ATLANTIC INN", "tinos", 400, 0.84, 0.0, 0.25, 0.014),  # a narrow roman in silver (P190)
    "inn sign atlantic": ("ATLANTIC", "tinos", 700, 0.8, 0.06, 0, 0),  # over the ship on the Inn's hanging sign (P317, P397)
    "inn sign inn": ("INN", "tinos", 700, 0.8, 0.06, 0, 0),
    "hotel sign atlantic": ("Atlantic", "gelasio", 700, 1.0, 0.02, 0, 0),  # on the hotel's picture sign, a faded red (P214, P317)
    "hotel sign hotel": ("Hotel", "gelasio", 700, 1.0, 0.02, 0, 0),
    "kavorna": ("Kavorna", "architects-daughter", 400, 1.0, 0.1, 0, -0.018),  # thin black letters drawn by hand on white boards (P117)
    "kavorna bistro": ("Cafe ~ Bistro", "architects-daughter", 400, 1.0, 0.1, 0.1, -0.018),
    "kavorna takeaway": ("Takeaway", "architects-daughter", 400, 1.0, 0.1, 0, -0.018),
    "kavorna pasties": ("Cornish Pasties ~ Pastries ~ Ice Cream", "architects-daughter", 400, 1.0, 0.08, 0.1, 0),
    "kavorna hunter": ("Blue Hunter", "eb-garamond", 600, 1.0, 0.03, 0, 0.01),
    "lloyds tsb": ("Lloyds TSB", "eb-garamond", 600, 0.84, 0.0, 0, 0.012),  # raised navy letters on the bank at the bend (P117)
    "leumeah": ("LEUMEAH", "cabin", 500, 1.0, 0.1, 0, 0),  # a small slate-grey plate by the door (P1524)
    "santamana": ("Santamana", "gelasio", 600, 1.0, 0.03, 0, 0),  # white on a dark plaque by the porch (P1486)
    "pentland": ("PENTLAND", "tinos", 700, 0.86, 0.06, 0, 0),  # a cast plate by the door (P1371)
    "house": ("HOUSE", "tinos", 700, 0.86, 0.06, 0, 0),
    "sea spray": ("SEA SPRAY", "cabin", 500, 1.05, 0.12, 0.12, 0),  # a small slate-grey plate by the door (P1402)
    "bell": ("BELL", "domine", 700, 1.0, 0.03, 0, 0),  # bronze letters on the wall, a roman with stout feet (P400, P1398)
    "rock": ("ROCK", "domine", 700, 1.0, 0.03, 0, 0),
    "rock hotel": ("HOTEL", "domine", 700, 1.0, 0.03, 0, 0),
    "bell rock hotel": ("BELL ROCK HOTEL", "bebas-neue", 400, 1.0, 0.02, 0.08, 0.018),  # white on the blue board on the road wall (P1398), as are the next seven
    "bell rock web": ("www.bellrockhotel.co.uk", "open-sans-condensed", 700, 1.0, 0.02, 0, 0),
    "bell rock 1": ("\u2022 Relax & enjoy superb food", "open-sans-condensed", 700, 1.0, 0.02, 0.05, 0),
    "bell rock 2": ("\u2022 Spacious waiter service restaurant", "open-sans-condensed", 700, 1.0, 0.02, 0.05, 0),
    "bell rock 3": ("\u2022 Fully licensed bar lounge", "open-sans-condensed", 700, 1.0, 0.02, 0.05, 0),
    "bell rock 4": ("\u2022 Indoor heated pool", "open-sans-condensed", 700, 1.0, 0.02, 0.05, 0),
    "bell rock 5": ("\u2022 All rooms en-suite", "open-sans-condensed", 700, 1.0, 0.02, 0.05, 0),
    "bell rock 6": ("ESTABLISHED FOR OVER 100 YEARS", "bebas-neue", 400, 1.0, 0.16, 0.2, 0),
    "indoor": ("INDOOR", "rokkitt", 700, 0.92, 0.1, 0, 0),  # black on white, a slab serif (P1398)
    "pool": ("POOL", "rokkitt", 700, 0.92, 0.1, 0, 0),
    "methodist 1": ("St. Mary's", "tinos", 700, 1.0, 0.02, 0.03, 0.006),  # white on the chapel's blue board (P1569, P304), as are the next two
    "methodist 2": ("Methodist", "tinos", 700, 1.0, 0.02, 0, 0.006),
    "methodist 3": ("Church", "tinos", 700, 1.0, 0.02, 0, 0.006),
    "methodist stone": ("METHODIST", "tinos", 700, 0.95, 0.12, 0, 0.01),  # cut in the slab under the gable's vent (P1569); the line above it is worn away
    "18": ("18", "tinos", 700, 1.0, 0.08, 0, 0.02),  # the date stones either side of its door (P1569), as is the next
    "99": ("99", "tinos", 700, 1.0, 0.08, 0, 0.02),
    "house 1": ("1", "tinos", 700, 1.0, 0, 0, 0.02),  # black on the white door of the first house beside the chapel (P1373)
    "claremont": ("CLAREMONT", "cabin", 400, 1.1, 0.42, 0, 0),  # thin, widely spaced capitals on a steel plate by the door (P1496)
    "samphire house": ("Samphire", "tinos", 700, 1.05, 0.05, 0, 0),  # white on a small black plate (P1404)
    "harbour lights": ("Harbour Lights", "tinos", 400, 0.98, 0.03, 0.03, 0.006),  # white on slate over the door (P1378)
    "ocean view": ("OCEAN VIEW", "tinos", 400, 0.98, 0.05, 0.1, 0.006),  # white on slate by the door (P1268)
    "seabreeze": ("SEABREEZE", "tinos", 400, 0.98, 0.05, 0, 0.006),  # the same (P1298); too small on it to be sure of the typeface
    "belmont": ("BELMONT", "tinos", 700, 0.92, 0.05, 0, 0.012),  # gold leaf on the board over the door (P1478)
    "2024": ("2024", "libre-baskerville", 400, 0.95, 0.03, 0, 0.012),  # cut in the date stone on Dolphin House's new end (P1202)
    "avoca": ("AVOCA", "tinos", 700, 0.95, 0.06, 0, 0.012),  # small raised letters by the door, too small on the photograph to be sure of them or their typeface (P1413)
    "the": ("THE", "libre-baskerville", 400, 1.02, 0.08, 0, 0.012),  # small white capitals on black plates (P1522), as are the next two
    "tides": ("TIDES", "libre-baskerville", 400, 1.02, 0.08, 0, 0.012),
    "neap tide": ("NEAP TIDE", "libre-baskerville", 400, 0.95, 0.05, 0.05, 0.012),
    "northwethel": ("Northwethel", "tinos", 700, 1.0, 0.04, 0, 0.012),  # white on a small black plate, too small on the photograph to be sure of its typeface (P1485)
    "carntop": ("CARNTOP", "tinos", 400, 1.02, 0.07, 0, 0.012),  # white on slate by the door, a roman (P1482)
    "jasmine": ("JASMINE", "tinos", 400, 0.92, 0.03, 0, 0.02),  # dark red on white by the door, a roman whose first letter is larger (P1476), as is the next
    "jasmine cottage": ("COTTAGE", "tinos", 400, 0.92, 0.03, 0, 0.02),
    "appletree": ("Appletree", "open-sans", 700, 1.0, 0.03, 0, 0),  # white on a small slate; its typeface is a guess, and a second, smaller line cannot be read (P1481)
    "smugglers": ("SMUGGLERS", "tinos", 400, 1.0, 0.12, 0.0, 0.004),  # pale on a dark slate by its window (P1306)
    "smugglers ride": ("Smugglers Ride", "tinos", 400, 0.98, 0.03, 0.03, 0.006),  # white on slate at its corner (P1410, P1420)
    "turks the": ("The", "milonga", 400, 1.0, 0.0, 0, 0.03),  # white on the hanging sign, a pen letter whose capitals curl (P1647, P262), as are the next two
    "turks": ("Turks", "milonga", 400, 0.95, 0.0, 0, 0.032),
    "turks head": ("Head", "milonga", 400, 0.95, 0.0, 0, 0.032),
    "hotel entrance": ("Hotel Entrance", "open-sans", 600, 1.0, 0.02, 0, 0),  # white on the navy sign on Hell Bay's gate (P497); too small on it to be sure of the typeface
    "road bus": ("BUS", "arimo", 700, 1.0, 0.04, 0, 0),  # painted on the road for the bus stop (P320), as is the next
    "road stop": ("STOP", "arimo", 700, 1.0, 0.04, 0, 0),
    **{f"runway {n}": (n, "arimo", 700, 0.8, 0.06, 0, 0) for n in ("32", "14", "27", "09")},  # painted across the ends of St Mary's runways (P433)
    **{f"fire {n}": (n.upper(), "arimo", 700, 1.0, 0.03, 0, 0.01) for n in ("emergency", "services", "rendezvous", "point")},  # white on green on the airport's fire station (P510)
    "fire c": ("C", "arimo", 700, 1.05, 0, 0, 0.03),  # black on yellow beside it
    "star our lady": ("OUR LADY", "arimo", 700, 1.0, 0.06, 0.05, 0),  # white on the Catholic church's black board on the Strand: four lines whose lengths fit these words, too soft to read (P668), as are the next three
    "star of the sea": ("STAR OF THE SEA", "arimo", 700, 1.0, 0.05, 0.05, 0),
    "star catholic": ("CATHOLIC", "arimo", 700, 1.0, 0.06, 0, 0),
    "star church": ("CHURCH", "arimo", 700, 1.0, 0.06, 0, 0),
    "hospital ambulance only": ("AMBULANCE  ONLY", "open-sans-condensed", 700, 1.0, 0.05, 0.25, 0.0),  # green, stuck to the hospital's wall on St Mary's (P33), as are the next nine, each in its own colour
    "hospital ambulance": ("AMBULANCE", "open-sans-condensed", 700, 1.0, 0.03, 0, 0.0),
    "hospital turning area": ("TURNING AREA", "open-sans-condensed", 700, 0.95, 0.02, 0, 0.0),
    "hospital no parking": ("NO PARKING", "arimo", 700, 1.05, 0.06, 0, 0.0),
    "hospital exit only": ("EXIT ONLY", "arimo", 700, 1.0, 0.02, 0, 0.0),
    "hospital no entry": ("NO ENTRY", "arimo", 700, 0.9, 0.02, 0, 0.0),
    "hospital main entrance": ("Main Entrance", "open-sans", 700, 0.9, -0.01, 0, 0.0),
    "hospital st marys": ("St. Mary's Hospital", "open-sans", 600, 0.9, -0.01, 0, 0.0),
    "hospital cornwall": ("Cornwall & Isles of Scilly", "open-sans", 400, 0.95, 0.0, 0, 0.0),
    "hospital nhs": ("NHS", "arimo", "700-italic", 1.05, -0.03, 0, 0.01),
    "anjeric": ("ANJERIC", "arimo", "400-italic", 1.0, 0.16, 0, 0),  # on a white board high on its side (P112), as is the next
    "anjeric guest house": ("GUEST HOUSE", "arimo", 400, 1.0, 0.1, 0.1, 0),
    "man of war": ("Man of War", "manufacturing-consent", 400, 1.0, 0.03, 0.06, 0.012),  # gold black letter on the green board (P1407)
    "bicycle hire": ("Bicycle Hire".upper(), "cabin", 700, 0.92, 0.03, 0.05, 0),  # dark capitals on orange, the first of each word larger; its small line above is too soft to be sure of its typeface (P192), as is the next
    "st marys": ("St Mary's", "tinos", 400, 1.0, 0.05, 0.05, 0),
    "fraggle": ("Fraggle", "architects-daughter", 400, 1.0, 0.0, 0, 0.02),  # pen writing on the bar's painted sign (P49), as is the next; the chalk of its boards below is the same hand here
    "rock bar": ("Rock Bar", "architects-daughter", 400, 1.0, 0.0, 0, 0.02),
    "fraggle rock": ("Fraggle Rock", "architects-daughter", 400, 1.0, 0.0, 0, 0.01),
    "bar open": ("Bar open", "architects-daughter", 400, 1.0, 0.0, 0, 0),
    "lunch": ("Lunch", "architects-daughter", 400, 1.0, 0.0, 0, 0.02),
    "dinner": ("Dinner", "architects-daughter", 400, 1.0, 0.0, 0, 0.02),
    "lunch hours": ("12.00-14.00", "architects-daughter", 400, 1.0, 0.0, 0, 0),
    "dinner hours": ("19.00-20.30", "architects-daughter", 400, 1.0, 0.0, 0, 0),
    "cornish": ("CORNISH", "cabin", 700, 1.05, 0.03, 0, 0),  # on a black sign by the gable (P49), as is the next
    "coffee": ("COFFEE", "cabin", 700, 1.05, 0.03, 0, 0),
    "tresco boat": ("TRESCO BOAT SERVICE", "tinos", 700, 1.0, 0.03, 0.05, 0),  # white on the blue board on the white wall (P49), as are the next two; its number is left out
    "boat names": ("FIRETHORN, HURRICANE AND CALYPSO", "tinos", 700, 1.0, 0.03, 0.05, 0),
    "telephone": ("TELEPHONE", "tinos", 700, 1.0, 0.03, 0, 0),
    "warleggan": ("WARLEGGAN", "tinos", 400, 1.0, 0.06, 0, 0),  # pale letters on small slates by the doors of Church Street's terrace (P1424), as is the next
    "minalto": ("MINALTO", "tinos", 400, 1.0, 0.06, 0, 0),
    "grenofen": ("GRENOFEN", "tinos", 400, 1.0, 0.04, 0, 0),  # white, cut in a slate in the garden wall (P1517)
    "aldersyde": ("Aldersyde", "tinos", 400, 1.0, 0.03, 0, 0.006),  # pale on a small slate by the door; too small to be sure of its typeface (P1383)
    "rose cottage": ("ROSE COTTAGE", "tinos", 400, 1.0, 0.04, 0.05, 0.004),  # white on slate, a Times-like roman, as are the next three (P1254, P1287)
    "coastguards": ("COASTGUARD'S", "tinos", 400, 1.0, 0.05, 0, 0.004),  # white on slate by its door (P1226); the next hangs in the same row (P1266)
    "northend": ("NORTHEND", "tinos", 400, 1.0, 0.05, 0, 0.004),
    "ivy": ("IVY", "tinos", 400, 1.0, 0.05, 0, 0.004),
    "dolphin": ("DOLPHIN", "tinos", 400, 1.0, 0.05, 0, 0.004),  # (P1234)
    "cottage": ("COTTAGE", "tinos", 400, 1.0, 0.05, 0, 0.004),
    "seapink": ("SEAPINK", "tinos", 400, 1.0, 0.05, 0, 0.004),  # white, cut in a slate on the wall by the gate (P1303)
    "samphire": ("SAMPHIRE", "tinos", 400, 1.0, 0.05, 0, 0.004),  # its neighbours' (P1309)
    "starfish": ("STARFISH", "tinos", 400, 1.0, 0.05, 0, 0.004),  # its neighbours' (P1309)
    "islandfish I": ("I", "tinos", 400, 1.05, 0, 0, 0.01),  # green on a white board, small capitals after great ones, on the Island Fish shop, Bryher; as are the next three
    "islandfish SLAND": ("SLAND", "tinos", 400, 1.1, 0.06, 0, 0.012),
    "islandfish F": ("F", "tinos", 400, 1.05, 0, 0, 0.01),
    "islandfish ISH": ("ISH", "tinos", 400, 1.1, 0.06, 0, 0.012),
    "farmhouse": ("FARMHOUSE", "tinos", 400, 1.0, 0.05, 0, 0.004),  # white on small slates by the doors at Abbey Farm, the estate's own (P1241, P1307), as are the next two
    "curlew": ("CURLEW", "tinos", 400, 1.0, 0.05, 0, 0.004),
    "barn flat": ("BARN FLAT", "tinos", 400, 1.0, 0.05, 0, 0.004),  # its neighbours' slates (P1292, P1291)
    "heron": ("HERON", "tinos", 400, 1.0, 0.05, 0, 0.004),
    "snipe": ("SNIPE", "tinos", 400, 1.0, 0.05, 0, 0.004),
    "seahorse": ("SEA HORSE", "tinos", 400, 1.0, 0.05, 0, 0.004),  # its neighbours' (P1295)
    "lobster": ("LOBSTER", "tinos", 400, 1.0, 0.05, 0, 0.004),  # white on slate by the corner of its wing (P1259), as are the next two (P1280, P1215)
    "oyster": ("OYSTER", "tinos", 400, 1.0, 0.05, 0, 0.004),
    "abalone": ("ABALONE", "tinos", 400, 1.0, 0.05, 0, 0.004),
    "sunfish": ("SUNFISH", "tinos", 400, 1.0, 0.05, 0, 0.004),  # its neighbours' (P1352)
    "watch house": ("WATCH HOUSE", "tinos", 400, 1.0, 0.07, 0.1, 0.006),  # white on a dark board over its door (P1316)
    "coral": ("CORAL", "tinos", 400, 1.0, 0.05, 0, 0.004),  # its neighbours' (P1229), as are the next two (P1302, P1238)
    "seagrass": ("SEAGRASS", "tinos", 400, 1.0, 0.05, 0, 0.004),
    "driftwood": ("DRIFTWOOD", "tinos", 400, 1.0, 0.05, 0, 0.004),
    "sandpiper": ("SANDPIPER", "cinzel", 700, 0.86, 0.0, 0, 0),  # in the shop window, a flared roman (P1123)
    "sandpiper wall": ("sandpiper", "uncial-antiqua", 400, 1.0, 0.06, 0, 0),  # pale blue round letters painted under it (P1123)
    "crows": ("CROWS", "tinos", 700, 1.0, 0.08, 0, 0),  # white, on an oval slate by the door (P1130), as is the next
    "nest": ("NEST", "tinos", 700, 1.0, 0.08, 0, 0),
    "daymark": ("TE 1637", "cabin", 700, 0.98, 0.06, 0.12, 0),  # cut in the Daymark's stone and standing out of it under the paint (P1057); plain strokes, their typeface judged
    "old town": ("OLD TOWN", "tinos", 400, 1.0, 0.1, 0.15, 0.01),  # white on a small slate by the door (P1365)
    "cottage": ("COTTAGE", "tinos", 400, 1.0, 0.1, 0, 0.01),
    "calypso": ("CALYPSO", "open-sans-condensed", 700, 1.15, 0.03, 0, 0.02),  # blue, over the list of trips (P1683)
    "v r": ("V R", "tinos", 700, 1.0, 0.0, 2.2, 0),  # either side of the crown on the post box (P1651)
    "old town barn": ("OLD TOWN BARN", "tinos", 700, 1.0, 0.08, 0.1, 0),  # too far off in P1651 to be sure of its typeface
    "bakery back": ("BAKERY", "felipa", 400, 1.22, 0.1, 0, 0.03),  # dark chancery capitals with swashes, on the white board between the Island Bakery's back windows (P1709)
    "bakery the": ("THE", "salsa", 400, 1.0, 0.1, 0, 0),  # cut in the board on the grass and gilded, by a brush (P1049), as are the next two; plainer than the real strokes, whose ends are split
    "bakery island": ("ISLAND", "salsa", 400, 1.12, 0.07, 0, 0.015),
    "bakery bakery": ("BAKERY", "salsa", 400, 1.12, 0.07, 0, 0.015),
    "bakery open": ("Open Monday ~ Saturday / 9am ~ 5pm", "montserrat", 400, 1.0, 0.03, 0.02, 0),  # cut in the same board and left plain, a geometric sans, as are the next two
    "bakery freshly": ("FRESHLY", "montserrat", 300, 1.0, 0.3, 0, 0),
    "bakery breads": ("BAKED ARTISAN BREADS", "montserrat", 300, 1.0, 0.24, 0.1, 0),
    "evergreen": ("EVERGREEN COTTAGE", "bangers", 400, 1.0, 0.06, 0.1, 0),  # leaning comic capitals, white on grey (P1406), as is the next
    "guest house": ("GUEST HOUSE", "bangers", 400, 1.0, 0.06, 0.1, 0),
    "pelistry": ("Pelistry", "im-fell-english-sc", 400, 0.82, 0.02, 0, 0),  # small capitals of an old roman on a glazed tile (P1374), as is the next
    "pelistry cottage": ("Cottage", "im-fell-english-sc", 400, 0.82, 0.02, 0, 0),
    "post office stores": ("PoSt office StoreS", "cinzel-decorative", 400, 1.0, 0.1, 0.3, 0.008),  # cut in grey oak over the shop, in the lettering of 1900; its S curls under (P715), as are the next three
    "stores s": ("S", "cinzel-decorative", 400, 1.0, 0, 0, 0.008),
    "stores t": ("t", "cinzel-decorative", 400, 1.0, 0, 0, 0.012),
    "stores agnes": ("agneS", "cinzel-decorative", 400, 1.0, 0.1, 0, 0.008),
    "post office": ("POST OFFICE", "open-sans-condensed", 700, 1.1, 0.06, 0.1, 0),  # on the hood of a small wall box for letters (P715)
    "eiir": ("EIIR", "tinos", 700, 1.0, 0.1, 0, 0),
    "rosevean": ("ROSEVEAN", "rokkitt", 800, 1.02, 0.16, 0, 0),  # black letters with stout feet cut in a marble plate (P1427)
    "rosevean house": ("HOUSE.", "rokkitt", 800, 1.02, 0.22, 0, 0),
    "rosevean etched": ("ROSEVEAN", "satisfy", 400, 1.1, 0.02, 0, -0.018),  # a round pen script etched on the glass over the door (P1427)
    **{f"iron {c}": (c, "oswald", 500, 1.0, 0, 0, 0) for c in "ABDEFGHILMNORSTUW"},  # single letters for words cut from iron and set along a bow: `bowedIronSign` (P1607)
    "house etched": ("HOUSE", "satisfy", 400, 1.1, 0.02, 0, -0.018),
    "star castle 1593": ("1593", "cinzel", 700, 1.0, 0.16, 0, 0),  # cut in the lintel of its gate (P1570)
    "star castle ER": ("ER", "cinzel", 700, 1.0, 0.02, 0, 0.012),
}
FINE = 0.012  # how far a curve may stray from its chords, in capitals


def outline(font, glyph):
    """The glyph's area: its closed curves flattened, what is inside an odd number of them filled."""
    pen = DecomposingRecordingPen(font.getGlyphSet())
    font.getGlyphSet()[glyph].draw(pen)
    rings, at = [], None
    for op, pts in pen.value:
        if op == "moveTo":
            rings.append([pts[0]])
        elif op == "lineTo":
            rings[-1].append(pts[0])
        elif op == "qCurveTo":  # quadratics with the points between them left out
            if pts[-1] is None:  # a ring with no point of its own on the curve: it begins half way between its last and first
                start = ((pts[0][0] + pts[-2][0]) / 2, (pts[0][1] + pts[-2][1]) / 2)
                rings.append([start])
                pts = (*pts[:-1], start)
            for i, c in enumerate(pts[:-1]):
                a, b = rings[-1][-1], pts[-1] if i == len(pts) - 2 else ((c[0] + pts[i + 1][0]) / 2, (c[1] + pts[i + 1][1]) / 2)
                rings[-1] += [tuple((1 - t) ** 2 * a[k] + 2 * t * (1 - t) * c[k] + t * t * b[k] for k in (0, 1)) for t in (j / 8 for j in range(1, 9))]
        elif op == "curveTo":
            a, (c, d, b) = rings[-1][-1], pts
            rings[-1] += [tuple((1 - t) ** 3 * a[k] + 3 * t * (1 - t) ** 2 * c[k] + 3 * t * t * (1 - t) * d[k] + t ** 3 * b[k] for k in (0, 1)) for t in (j / 10 for j in range(1, 11))]
    area = lambda r: sum(p[0] * q[1] - q[0] * p[1] for p, q in zip(r, r[1:] + r[:1]))
    rings = sorted((r for r in rings if len(r) > 2), key=lambda r: -abs(area(r)))
    solid = Polygon()
    for r in rings:  # the outermost curve's way round is ink, the other way a hole
        p = Polygon(r).buffer(0)
        solid = solid.union(p) if area(r) * area(rings[0]) > 0 else solid.difference(p)
    return solid


here = os.path.dirname(os.path.abspath(__file__))
MADE = f"{here}/../../src/scenery/made/letters.gen.js"
only, out = sys.argv[2:], {}
if only:
    out = json.loads("{" + "".join(line for line in open(MADE) if line.startswith('  "')).rstrip().rstrip(",") + "}")
for name, (text, package, weight, stretch, track, gap, bold) in SIGNS.items():
    if only and name not in only:
        continue
    font = TTFont(sorted(glob.glob(f"{sys.argv[1]}/{package}/package/files/{package}-latin-{weight}{'' if 'italic' in str(weight) else '-normal'}.woff2"))[0])
    glyphs, names = font.getGlyphSet(), font.getBestCmap()
    pen = BoundsPen(glyphs)
    glyphs[names[ord("H")]].draw(pen)
    cap, x, parts = pen.bounds[3], 0, []
    for c in text:
        g = names[ord(c)]
        if c != " ":
            parts.append(affine_transform(outline(font, g), [stretch / cap, 0, 0, 1 / cap, x, -0.28 if c == "~" else 0]))  # a swung dash sits low between its words (Kavorna's board)
        x += glyphs[g].width / cap * stretch + track + (gap if c == " " else 0)
    ink = unary_union(parts).buffer(bold).simplify(FINE)
    left, _, right, _ = ink.bounds
    tris = [round((v - left if k == 0 else v) * 1000) for t in constrained_delaunay_triangles(ink).geoms for p in t.exterior.coords[:3] for k, v in enumerate(p)]
    out[name] = [round((right - left) * 1000), tris]
    print(name, "wide", round(right - left, 2), "triangles", len(tris) // 6)

with open(MADE, "w") as f:
    f.write("// Made by tools/scenery/lettering.py from open typefaces: { name: [width, triangles' x, y] } in thousandths of a capital's height. Do not edit.\nexport default {\n")
    f.writelines(f"  {json.dumps(k)}: {json.dumps(v, separators=(',', ':'))},\n" for k, v in out.items())
    f.write("};\n")
