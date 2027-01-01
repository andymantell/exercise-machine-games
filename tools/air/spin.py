# What goes round, each about its own middle with its axis forward: the propellers of the Twin Otter and the Islander, and the two rotors of the S-76.   python3 tools/air/spin.py FOLDER
# Diameters and numbers of blades are the makers'. Judged: twist and the fine parts of the rotor's head; the bands on the main blades are read off one photograph of G-IOSH.
from air import *
OUT = sys.argv[1] if len(sys.argv) > 1 else '/tmp/air'
LOOK = dict(LOOKS, blade=paint((0.05, 0.052, 0.056), 0.4, 0.2), pale=paint((0.6, 0.61, 0.62), 0.4, 0.3), band=paint((0.55, 0.13, 0.1), 0.45, 0.3), tip=paint((0.75, 0.5, 0.05), 0.4, 0.2), belly=paint((0.03, 0.032, 0.036), 0.45, 0.2))

def blade(m, a, rows, n, face, tilt=0.0):  # rows: [radius, chord, twist from flat to the disc (radians), thickness, how far the leading edge stands ahead of the middle]; out along the angle a
    out = V((0, math.cos(a), math.sin(a))); round_ = V((0, -math.sin(a), math.cos(a))); ahead = V((1, 0, 0)); q = []
    for r, c, tw, t, lead in rows: way = round_ * math.cos(tw) + ahead * math.sin(tw); nor = ahead * math.cos(tw) - round_ * math.sin(tw); q.append((out * r + way * lead * c, -way * c, nor, t))
    m.foil(q, 'blade', n=n, camber=0.02, face=face)

def prop(name, R, blades, hub, long, back, chord):
    m = Craft(name); k = np.linspace(0, 1, 14)
    m.turned([(-back, hub * .98), (-back + .03, hub)] + [(long * u, hub * (1 - u ** 2.1) ** .62) for u in k[:-1]] + [(long, .004)], (0, 0, 0), (1, 0, 0), 'white', 40)
    rs = [hub * .8, .2 * R + .06, .35 * R, .5 * R, .65 * R, .8 * R, .9 * R, .935 * R, .97 * R, .992 * R, R]; f = lambda r: np.interp(r / R, (.15, .3, .5, .7, .85, .95, .985, 1), (.55, .85, 1, 1, .92, .78, .55, .25))
    for b in range(blades): blade(m, 2 * math.pi * b / blades + math.pi / 2, [(r, chord * f(r), math.atan(.33 * R / max(r, .15 * R) * .75), np.interp(r / R, (.15, .35, 1), (.34, .14, .07)), .45) for r in rs], 14, lambda i, x, top: 'white' if i >= 7 else 'blade'); m.tube([(0, math.cos(2 * math.pi * b / blades + math.pi / 2) * q, math.sin(2 * math.pi * b / blades + math.pi / 2) * q) for q in (hub * .7, hub + .05)], chord * .3, 'metal', 14)
    finish(m, LOOK, 0, OUT, size=1024, view=[((2.5, 2.2, .8), (0, 0, 0), 50, 800, 800)])
prop('prop3', 1.295, 3, .25, .5, .1, .25); prop('prop2', 1.02, 2, .185, .34, .11, .17)

# the main rotor: four blades on a head of arms, dampers and links. The axis is up when it is in place
m = Craft('s76rotor'); R = 6.705
rs = [.95, 1.15, 1.5, 2.5, 3.3, 3.7, 4.3, 4.75, 4.8, 5.5, 5.6, 6.1, 6.25, 6.35, 6.5, R]; sweep = lambda r: -max(0, r - 6.3) * .62
def face(i, x, top):
    if x < .1 and i > 1: return 'metal' if i < 11 else 'grey'
    if not top: return 'belly' if i < 12 else 'tip'
    return 'pale' if i < 6 else 'band' if i < 10 else 'pale' if i < 12 else 'tip'
for b in range(4):
    a = b * math.pi / 2; c, s = math.cos(a), math.sin(a); at = lambda r, w, h: (h, c * r - s * w, s * r + c * w)
    blade(m, a, [(r, .394 * np.interp(r, (.95, 1.5, 6.3, R), (.5, 1, 1, .62)), .16 - .17 * r / R, np.interp(r, (.95, 1.5, R), (.2, .11, .09)), .3 + sweep(r)) for r in rs], 14, face)
    m.beam(at(.2, 0, 0), at(.62, 0, 0), .2, .16, 'grey', (1, 0, 0), .02); m.tube([at(.55, 0, 0), at(1.02, 0, 0)], [.085, .07], 'white', 16); m.box(*[(min(p), max(p)) for p in zip(at(.92, -.1, -.06), at(1.16, .1, .06))], 'white', .015)
    m.tube([at(.28, .2, .03), at(.72, .19, .02)], .045, 'metal', 14); m.tube([at(.66, .1, 0), at(.66, .24, 0)], .03, 'white', 10); m.tube([at(.52, -.24, -.3), at(.55, -.24, .03)], .018, 'metal', 10); m.tube([at(.55, -.24, .02), at(.6, -.02, .0)], .032, 'white', 10)
    for h in (.07, -.07): m.turned([(0, .06), (.02 if h > 0 else -.02, .055)], at(.58, 0, h), (1, 0, 0), 'metal', 16)
    d = a + math.pi / 4; m.beam((.14, math.cos(d) * .1, math.sin(d) * .1), (.17, math.cos(d) * .5, math.sin(d) * .5), .07, .035, 'grey', (1, 0, 0), .01); m.turned([(-.05, .075), (.05, .075), (.06, .05)], (.17, math.cos(d) * .5, math.sin(d) * .5), (1, 0, 0), 'grey', 16)
m.turned([(-.34, .1), (-.16, .1), (-.14, .3), (-.1, .32), (-.08, .2), (.06, .24), (.1, .22), (.16, .18), (.2, .1)], (0, 0, 0), (1, 0, 0), 'grey', 36); m.turned([(-.32, .5), (-.28, .52), (-.25, .5)], (0, 0, 0), (1, 0, 0), 'metal', 36)
finish(m, LOOK, 0, OUT, size=2048, view=[((3, 2.5, 1.0), (0, 0, 0), 45, 800, 800)])

m = Craft('s76tail')
for b in range(4): blade(m, b * math.pi / 2 + .5, [(r, .165 * (1 if r > .3 else .55), .2 - .1 * r, .12 if r > .3 else .3, .35) for r in (.12, .28, .34, .7, .95, 1.0, 1.1, 1.14, 1.22)], 12, lambda i, x, top: 'metal' if x < .08 else 'pale' if i < 5 else 'tip' if i < 6 else 'pale' if i < 7 else 'tip'); m.tube([(0, 0, 0), (0, math.cos(b * math.pi / 2 + .5) * .3, math.sin(b * math.pi / 2 + .5) * .3)], .04, 'grey', 12)
m.turned([(-.1, .07), (.02, .1), (.07, .09), (.1, .04)], (0, 0, 0), (1, 0, 0), 'grey', 24)
finish(m, LOOK, 0, OUT, size=1024, view=[((1.8, 1.5, .6), (0, 0, 0), 50, 800, 800)])
