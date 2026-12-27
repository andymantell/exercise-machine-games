"""Every ferry and trip boat, one function each. Measurements come from the sources in src/boats/ferries/index.js; the
rest is read off dated photographs, listed in docs/ferries.md with what is uncertain. Each function returns the mesh,
the flag's mesh, the seats and the helmsman's place."""
import math
from yard import *

SANS = '/usr/share/fonts/truetype/liberation/LiberationSans-Bold.ttf'
SERIF = '/usr/share/fonts/truetype/liberation/LiberationSerif-Bold.ttf'
ITALIC = '/usr/share/fonts/truetype/liberation/LiberationSerif-BoldItalic.ttf'


class Boat:
    def __init__(self, hull):
        self.H, self.M, self.cloth, self.seats, self.helm = hull, Mesh(), Mesh(), [], None

    def z(self, s, y=1.0): return self.H.z(s, y)


def well(b, s0, s1, sole, aft='benches', mid='box', seat='seat', planks=0, ribs=0, front='inside', soles='sole', h=.43, gaps=()):
    """The open well where the passengers sit: benches down both sides, a seat across the stern, and down the middle
    either the engine box with seats round it ('box'), slatted benches back to back ('slats') or thwarts."""
    sole = max(sole, .04)  # none sits below the waterline as she floats
    H, M = b.H, b.M
    H.inside(M, s0, s1, sole, planks=planks, ribs=ribs)
    H.floor(M, s0, s1, sole, soles)
    y = sole + h
    z0, z1 = b.z(s0, y) + .05, b.z(s1, y) - .06
    # Side benches in short lengths, so they follow the curve of the side
    n = max(3, round((z1 - z0) / 1.45))
    for side in (1, -1):
        for i in range(n):
            a, c = lerp(z0, z1, i / n), lerp(z0, z1, (i + 1) / n)
            xa, xc = [H.x(H.s_of(q, y), y) - .09 for q in (a, c)]
            if min(xa, xc) < .75: continue
            bench(M, (side * xa, a), (side * xc, c), .4, y, sole, seat, b.seats, -side, front=front)
    w = H.x(H.s_of(z0 + .3, y), y) - .5
    bench(M, (-w, z0), (w, z0), .42, y, sole, seat, b.seats, -1, front=front)
    a, c = z0 + 1.35, z1 - 1.5
    half = min(H.x(H.s_of(q, y), y) for q in (a, c)) - .5 - .5
    if mid == 'box' and half > .3:
        hw = min(.62, half)
        mz = (a + c) / 2
        bl = 1.5
        M.box((0, (sole + y + .16) / 2, mz), (hw * 1.5, y + .16 - sole, bl), front, bevel=.02)
        M.box((0, y + .17, mz), (hw * 1.5 + .06, .035, bl + .06), seat, bevel=.01)
        for q0, q1 in ((a, mz - bl / 2 - .25), (mz + bl / 2 + .25, c)):
            if q1 - q0 < .8: continue
            for side in (1, -1): bench(M, (0, q0), (0, q1), hw, y, sole, seat, b.seats, -side, front=front)
    elif mid == 'slats' and half > .3:
        k = int((c - a) / 1.25)
        for i in range(k):
            q0 = lerp(a, c, i / k) + .12
            q1 = lerp(a, c, (i + 1) / k) - .3
            for d in (1, -1):
                m = (q0 + q1) / 2
                bench(M, (-half, m), (half, m), (q1 - q0) / 2, y, sole, seat, b.seats, -d * -1, slat=4, front=front)
    elif mid == 'thwarts':
        k = max(2, int((c - a) / 1.15))
        for i in range(k):
            q = lerp(a, c, (i + .5) / k)
            bench(M, (-half - .15, q - .15), (half + .15, q - .15), .32, y, sole, seat, b.seats, 1 if i % 2 else -1, front=False)
            M.box((0, (sole + y) / 2, q), (.06, y - sole - .03, .06), front)


def decks(b, fore, aft, sole, drop=.05, deck='deck', face='inside', fore_holes=()):
    """Foredeck and after deck with the bulkheads under them."""
    sole = max(sole, .04)
    H, M = b.H, b.M
    H.floor(M, fore, .985, 0, deck, .05, 14, .05, drop)
    H.floor(M, 0.004, aft, 0, deck, .05, 6, .03, drop)
    H.bulkhead(M, fore, sole, H.sheer(fore) - drop + .02, face, -1)
    H.bulkhead(M, aft, sole, H.sheer(aft) - drop + .02, face, 1)


def flagstaff(b, x=0, s=.03, h=1.15, **k):
    ensign(b.M, (x, b.H.sheer(0) + k.pop('up', 0), b.z(0) + .14), h, cloth=b.cloth, **k)


def fenders(b, places, r=.15, colour=WHITE, sides=(1, -1)):
    for s in places:
        for side in sides: fender(b.M, b.H, s, side, r, colour)


def windscreen(b, s, w, h, y, mat, rake=.18, wing=.75, taper=.8, centre=True, th=.05):
    """A low screen in front of the wheel: two panes ahead and one at each side."""
    M = b.M
    z = b.z(s, y)
    t = taper
    f = [(w / 2, y, z), (-w / 2, y, z), (-w / 2 * t, y + h, z - rake), (w / 2 * t, y + h, z - rake)]
    m = w / 2
    panes = [rect(.07, .06, m - .035, h - .02), rect(m + .035, .06, w - .07, h - .02)] if centre else [rect(.07, .06, w - .07, h - .02)]
    wall(M, f, [rounded(p, .0) for p in panes], mat, th=th, r=.01)
    for side in (1, -1):
        a, c = V(side * w / 2, y, z), V(side * (w / 2 + .1), y, z - wing)
        a1, c1 = V(side * w / 2 * t, y + h, z - rake), V(side * (w / 2 * t + .06), y + h * .92, z - wing)
        L = (a - c).length
        q = (c, a, a1, c1) if side == 1 else (a, c, c1, a1)
        wall(M, q, [rect(.05, .06, L - .06, h - .09)], mat, th=th, r=.02)


def open_house(b, z0, z1, w0, w1, y0, y1, h, mats=('cabin', 'cabin_in', 'roof'), side=None, front=3, rake=.22, tumble=.1, hood=.35, trim=None, wing=None, door=False, camber=.07, sill=.33, split=.26, vee=None):
    """A small wheelhouse open at the back: z0 aft, z1 its front, w0 and w1 its half widths there. y0 and y1 are the
    height of its foot aft and forward, h the height of its eaves above the water."""
    M = b.M
    cab, inn, roof = mats
    k = tumble
    c = w1 * split  # half the middle pane; the outer panes are swept back
    sw = .34 if front == 3 else 0
    A = [(c, z1), (-c, z1)] if front == 3 else [(w1, z1), (-w1, z1)]
    F = [((c, y1, z1), (-c, y1, z1))]
    top = lambda x, z, r=0: (x * (1 - k), h, z - r)
    H1 = h - y1
    def pane(p, q, rp, rq, wins=None):
        P, Q = V(*p), V(*q)
        W = (P - Q).length
        wall(M, (P, Q, V(*top(q[0], q[2], rq)), V(*top(p[0], p[2], rp))), wins or [rect(.06, H1 * sill, W - .06, H1 - .09)], cab, inn, trim=trim)
    if front == 'vee':  # two halves meeting at a peak amidships; `vee` gives the windows of each, port then starboard
        sw = .36
        pane((w1, y1, z1 - sw), (0, y1, z1), rake, rake, vee[0]((w1 ** 2 + sw ** 2) ** .5, H1))
        pane((0, y1, z1), (-w1, y1, z1 - sw), rake, rake, vee[1]((w1 ** 2 + sw ** 2) ** .5, H1))
    elif front == 3:
        pane((c, y1, z1), (-c, y1, z1), rake, rake)
        pane((w1, y1, z1 - sw), (c, y1, z1), rake, rake)
        pane((-c, y1, z1), (-w1, y1, z1 - sw), rake, rake)
    elif front == 2:
        pane((w1, y1, z1), (-w1, y1, z1), rake, rake, [rect(.07, H1 * sill, w1 - .035, H1 - .09), rect(w1 + .035, H1 * sill, 2 * w1 - .07, H1 - .09)])
    for sd in (1, -1):
        p, q = V(sd * w0, y0, z0), V(sd * w1, y1, z1 - sw)
        W = (q - p).length
        tp, tq = V(*top(sd * w0, z0)), V(*top(sd * w1, z1 - sw, rake))
        quad = (p, q, tq, tp) if sd == 1 else (q, p, tp, tq)
        hh = ((tp - p).length + (tq - q).length) / 2
        wins = side(W, hh) if side else [rect(.12, hh * .4, W - .12, hh - .1)]
        if sd == -1: wins = [('open', [(W - u, v) for u, v in w[1]][::-1]) if w[0] == 'open' else [(W - u, v) for u, v in w][::-1] for w in wins]
        wall(M, quad, wins, cab, inn, trim=trim)
    o = .06
    out = [(-(w0 * (1 - k) + o), z0 - hood), (w0 * (1 - k) + o, z0 - hood), (w1 * (1 - k) + o, z1 - sw - rake + o * .5)]
    out += [(c * (1 - k), z1 - rake + o + .04), (-c * (1 - k), z1 - rake + o + .04)] if front == 3 else [(w1 * (1 - k) + o, z1 - rake + o + .04), (-(w1 * (1 - k) + o), z1 - rake + o + .04)]
    out += [(-(w1 * (1 - k) + o), z1 - sw - rake + o * .5)]
    if front == 'vee': out = [out[0], out[1], out[2], (0, z1 - rake + o + .04), out[5]]
    elif front != 3: out = [out[0], out[1], out[3], out[4]]
    slab(M, out, h - .01, h + .035, roof, camber=camber, under=inn)
    if wing:  # the shaped cheek that carries the hood
        for sd in (1, -1):
            x = sd * w0 * (1 - k * .5)
            top_ = V(sd * w0 * (1 - k), h, z0)
            M.sweep([[V(x - .02, y, z), V(x + .02, y, z), V(x + .02, y, z0 + .01), V(x - .02, y, z0 + .01)] for y, z in [(lerp(y0, h, t), z0 - wing * (2 * t - 1) ** 2 * (1 if t > .5 else .5)) for t in [i / 8 for i in range(9)]]], cab)
    b.M.box((0, y0 - .12, z1 - sw - .62), (2 * w1 * .9, .05, .3), inn)
    wheel(b, (.42 * w1, y0 - .02, z1 - sw - .86))


def wheel(b, c, r=.24, mat='#7a4a26'):
    x, y, z = c
    b.M.tube([V(x + r * math.cos(a), y + r * math.sin(a), z) for a in [2 * math.pi * i / 16 for i in range(16)]], .017, mat, 5, closed=True)
    for k in range(3):
        a = math.pi * k / 3
        b.M.tube([V(x - r * 1.25 * math.cos(a), y - r * 1.25 * math.sin(a), z), V(x + r * 1.25 * math.cos(a), y + r * 1.25 * math.sin(a), z)], .012, mat, 4)
    b.M.tube([(x, y, z), (x, y, z + .3)], .025, STEEL, 6)
    b.helm = [x, y - .98, z - .45, 0, 1]


def scilly_mast(b, p, h, mat, dome=True, horn=False):
    M = b.M
    M.tube([p, (p[0], p[1] + h, p[2])], [.03, .02], mat, 7)
    if dome: M.box((p[0], p[1] + h * .7 - .09, p[2] + .16), (.12, .03, .36), mat); radar(M, (p[0], p[1] + h * .7 + .02, p[2] + .26))
    M.box((p[0], p[1] + h * .5, p[2]), (.5, .03, .03), mat)
    M.tube([(p[0], p[1] + h, p[2]), (p[0], p[1] + h + .1, p[2])], .035, WHITE, 6)


# --- St Martin's ----------------------------------------------------------------------------------------------------

def commodore():
    """New Britannic of 1930, renamed Commodore for Scilly. The hull is measured off broadside photographs of her; the
    short house and the colours are from Andy's photograph of her at St Martin's with her name on the house, and one of
    her in slings as she came away from Scilly."""
    H = Hull(16.46, 4.75, .58,
             sheer=[(0, 1.08), (.1, 1.02), (.35, .98), (.6, 1.04), (.68, 1.12), (.76, 1.40), (.84, 1.66), (.92, 1.80), (1, 1.96)],
             strake=[(0, .93), (.1, .88), (.35, .84), (.6, .92), (.68, .99), (.76, 1.06), (.84, 1.18), (.92, 1.33), (1, 1.52)],
             rake=.12, foot=.75, transom=.42,
             form=dict(deck=[(0, .70), (.1, .84), (.28, .97), (.46, 1), (.65, .97), (.8, .82), (.9, .57), (.96, .30), (1, .025)]))
    H.keel, H.stemhead = 1.02, .1
    b = Boat(H); M = b.M
    H.skin(M, boot=lambda s: .13 + .12 * s ** 3)
    fore, aft, sole = .70, .085, -.02
    decks(b, fore, aft, sole, drop=.10)
    well(b, aft, fore, sole, ribs=.42)
    H.bar(M, 'strake', H.strake, .004, .995, (.065, .11), round_=True, transom=True)
    H.bar(M, 'rail', None, .0, .995, (.05, .075), inner=.13, transom=True)
    # the pair of rubbing pieces on her quarters, where she lay alongside
    for y0, a, c in ((.56, .18, .62), (.24, .22, .56)):
        H.bar(M, 'hull', lambda s, y0=y0: y0 + .04 * (s - .4), a, c, (.05, .085), round_=True, n=24)
    z0, z1 = b.z(.715, 1.3), b.z(.835, 1.6)
    open_house(b, z0, z1, 1.42, 1.22, 1.16, 1.60, 2.62, front='vee', rake=.24, tumble=.10, hood=.42, wing=.30, trim='#2b2e33',
               vee=(lambda W, h: [rect(.14, h * .30, W * .50, h * .86), rect(W * .54, h * .30, W - .16, h * .86)],
                    lambda W, h: [rounded(rect(.20, h * .22, W - .16, h * .84), .14, 5)]),
               side=lambda W, h: [rounded([(.42, h * .16), (W * .84, h * .40), (W * .90, h * .80), (.46, h * .80)], .12, 5)])
    for sd in (1, -1):
        # her name on a blue board over the quarter window
        k = .90 + .10 * .06
        p, q = V(sd * 1.42 * k, 2.53, z0 + .30), V(sd * 1.26 * k, 2.53, z1 - .62)
        m, d = (p + q) / 2 + V(sd * .035, 0, 0), (q - p).normalized()
        M.box(tuple(m), (.025, .15, (q - p).length), '#2f4f9a', math.atan2(d.x, d.z))
        flat_text(M, 'COMMODORE', .135, '#e8dfe0', SANS, m + V(sd * .016, 0, 0), d * -sd, (0, 1, 0), 1.05)
        # a porthole under the foredeck, and forward of it one that has been plated over and painted
        for s, y, glass, ring in ((.80, 1.33, BLACK, '#e9e7e0'), (.865, 1.45, 'topstrake', 'topstrake')):
            p = H.at(s, y, sd, 0); n = (H.at(s, y, sd, 1) - p).normalized()
            u = n.cross(V(0, 1, 0)).normalized(); v = u.cross(n)
            M.tube([p - n * .02, p + n * .012], .095, glass, 14)
            M.tube([p + n * .012 + u * .1 * math.cos(a) + v * .1 * math.sin(a) for a in [2 * math.pi * i / 14 for i in range(14)]], .016, ring, 5, closed=True)
    # what the photograph shows lying on the house: long bearers, planks and a folded ladder, and the aerial on its red float
    for x in (-.95, .95): M.tube([(x, 2.74, z0 - .3), (x * .9, 2.74, z1 - .7)], .022, '#5d6066', 5)
    M.box((-.55, 2.75, (z0 + z1) / 2 - .1), (.24, .05, 1.9), '#cfc9ba', .10)
    M.box((-.25, 2.79, (z0 + z1) / 2 - .25), (.20, .05, 1.7), '#8b8577', -.06)
    M.box((.30, 2.77, (z0 + z1) / 2), (.30, .06, 1.6), '#4b4740', .04)
    M.ball((.05, 2.80, z1 - .85), .10, '#d8392b', .9, 10, 7)
    aerial(M, (.05, 2.84, z1 - .85), 1.5, (.0, -.12))
    # the capstan on her foredeck, starboard of the post
    cz = b.z(.905); cy = H.sheer(.905) - .10
    M.tube([(-.34, cy, cz), (-.34, cy + .10, cz), (-.34, cy + .16, cz), (-.34, cy + .34, cz), (-.34, cy + .40, cz), (-.34, cy + .46, cz)], [.17, .16, .10, .11, .17, .13], '#7d838b', 14)
    for z, x in ((b.z(.93), 0),): post(M, (x, H.sheer(.93) - .1, z), .42, .055, '#3a2a20')
    for sd in (1, -1): post(M, (sd * 1.05, H.sheer(.03) - .1, b.z(.045)), .32, .05, '#3a2a20')
    rope_coil(M, (.45, H.sheer(.9) - .06, b.z(.9)))
    flagstaff(b)
    for s, sd in ((.55, 1), (.32, 1), (.55, -1), (.32, -1)): tyre(M, H, s, sd)
    lifebuoy(M, (.62, H.sheer(.04) + .05, b.z(.045)), 'y', base='#c9302a')
    flat_text(M, 'COMMODORE', .16, '#1c1e22', SANS, (0, 1.0, H.z(0, 1.0) - .012), (-1, 0, 0), (0, 1, 0), 1.1)
    return b


def enterprise():
    """PROVISIONAL. Nothing but her build year, her years at St Martin's and St Agnes, and her 66 passengers is known
    to us; no photograph has been found. An open launch of the usual Scilly kind stands in for her, sized to seat 66."""
    H = Hull(13.1, 3.9, .5, sheer=[(0, 1.02), (.35, .94), (.6, 1.02), (.8, 1.3), (1, 1.72)], rake=.45, foot=.6, transom=.2)
    H.keel = .85
    b = Boat(H); M = b.M
    H.skin(M)
    fore, aft, sole = .76, .08, .0
    decks(b, fore, aft, sole)
    well(b, aft, fore, sole)
    H.bar(M, 'strake', H.strake, .004, .995, (.045, .07), round_=True, transom=True)
    H.bar(M, 'rail', None, 0, .995, (.05, .065), inner=.12, transom=True)
    open_house(b, b.z(.70), b.z(.825), 1.1, .98, 1.1, 1.3, 2.35, rake=.25)
    post(M, (0, H.sheer(.93) - .05, b.z(.93)), .34, .05, '#6b4a30')
    flagstaff(b)
    fenders(b, (.2, .4, .6), colour=WHITE)
    for sd in (1, -1): H.text(M, 'ENTERPRISE', .90, 1.36, .17, '#1c1e22', SANS, sd, 1.1, H.strake)
    return b


# --- St Mary's Boatmen's Association: the wooden launches -----------------------------------------------------------

def guiding_star(modern=True):
    H = Hull(15.25, 3.32, .5,
             sheer=[(0, 1.02), (.15, .93), (.4, .90), (.6, .97), (.72, 1.08), (.82, 1.42), (.9, 1.58), (1, 1.76)] if modern else
                   [(0, 1.02), (.15, .93), (.4, .90), (.6, .98), (.8, 1.22), (.9, 1.44), (1, 1.72)],
             strake=[(0, .88), (.15, .76), (.4, .73), (.6, .79), (.72, .86), (.82, .97), (.9, 1.1), (1, 1.28)],
             rake=-.06, foot=.55, transom=.42)
    H.keel, H.stemhead = .92, .12
    b = Boat(H); M = b.M
    H.skin(M, boot=lambda s: .04 + .10 * max(0, s - .4) ** 2 * 2.5)
    fore, aft, sole = .745, .075, -.06
    decks(b, fore, aft, sole, drop=.06)
    well(b, aft, fore, sole, planks=6 if modern else 0, ribs=0 if modern else .4)
    H.bar(M, 'strake', H.strake, .004, .995, (.035, .05), round_=True, transom=True)
    H.bar(M, 'rail', None, 0, .995, (.045, .065), inner=.12, transom=True)
    post(M, (0, H.sheer(.94) - .06, b.z(.94)), .34, .05, 'rail')
    for sd in (1, -1): post(M, (sd * .85, H.sheer(.03) - .05, b.z(.045)), .3, .05, 'rail')
    if modern:
        open_house(b, b.z(.722), b.z(.835), 1.18, .92, 1.08, 1.42, 2.40, rake=.22, hood=.36, wing=.22, camber=.05,
                   side=lambda W, h: [[(.30, h * .36), (W - .16, h * .36), (W - .24, h * .88), (.36, h * .88)]])
        radar(M, (0, 2.68, b.z(.745))); M.box((0, 2.54, b.z(.745)), (.3, .16, .3), 'roof')
        aerial(M, (.6, 2.44, b.z(.80)), 1.5, (.1, .5))
        liferaft(M, (0, 1.62, b.z(.055)), 1.2, .29, 1.0)
        fenders(b, (.10, .24, .40, .55), .13); fenders(b, (.70,), .17); fenders(b, (.815,), .17, '#e8545c')
        for sd in (1, -1): p = H.at(.905, 1.36, sd, .01); M.tube([p, p + V(sd * .01, 0, 0)], .07, '#8c1c22', 12)
        b.M.box((0, .62, b.z(.45)), (.5, .5, .4), 'rail')
        flagstaff(b, x=.55)
    else:
        windscreen(b, .80, 1.7, .5, H.sheer(.80), 'rail'); wheel(b, (.4, 1.15, b.z(.80) - .5))
        flagstaff(b)
        for s in (.3, .55): tyre(M, H, s, 1); tyre(M, H, s, -1)
        lifebuoy(M, (0, .98, b.z(.15)), 'y')
    for sd in (1, -1): H.text(M, 'GUIDING STAR', .935 if modern else .93, 1.42 if modern else 1.30, .15, '#8c1c22', SANS, sd, 1.05, H.strake)
    return b


def britannia(modern=True):
    """A 45 ft Admiralty launch: high straight bow, knuckle rubber low on her side, square transom."""
    H = Hull(14.33, 3.4, .52,
             sheer=[(0, 1.16), (.2, 1.06), (.45, 1.05), (.7, 1.22), (.85, 1.45), (1, 1.80)],
             strake=[(0, .93), (.2, .83), (.45, .82), (.7, .98), (.85, 1.20), (1, 1.52)],
             rake=.30, foot=.35, transom=.22,
             form=dict(deck=[(0, .84), (.12, .92), (.3, .985), (.48, 1), (.65, .965), (.8, .80), (.9, .55), (.96, .30), (1, .03)]))
    H.keel, H.stemhead = .9, .12
    b = Boat(H); M = b.M
    H.skin(M, boot=.05)
    fore, aft, sole = .80, .10, .03
    decks(b, fore, aft, sole, drop=.05)
    well(b, aft, fore, sole, ribs=.45, mid='thwarts')
    H.bar(M, 'strake', H.sheer if modern else H.strake, .0, .995, (.06, .075), round_=True, transom=False)
    H.bar(M, 'rail', None, 0, .995, (.03, .06), inner=.14, transom=True)
    H.bar(M, 'hull', lambda s: .42 + .32 * max(0, s - .3) ** 1.4, .01, .97, (.05, .08), round_=True)
    for sd in (1, -1): post(M, (sd * .9, H.sheer(.05) - .05, b.z(.05)), .3, .065, '#a3232a')
    post(M, (0, H.sheer(.93) - .05, b.z(.93)), .36, .065, '#a3232a')
    if modern:
        # console and a small glass screen to port, radar on a pole
        z = b.z(.80)
        M.box((.55, 1.42, z - .02), (.75, .3, .4), 'rail'); windscreen(b, .815, 1.75, .34, H.sheer(.81) - .02, 'inside', wing=.3)
        wheel(b, (.45, 1.1, z - .36)); scilly_mast(b, (.0, 1.4, z + .1), 1.35, 'rail')
        liferaft(M, (0, 1.62, b.z(.055)), 1.35, .31, 1.12)
        fenders(b, (.12, .22, .33, .44, .56, .74), .13); fenders(b, (.64,), .14, '#e4575a')
        flagstaff(b, h=1.35, lean=.35, x=.62)
        for x, zz in ((.0, .35), (.0, .6)): M.tube([(x, .5, b.z(zz)), (x, 1.75, b.z(zz))], .018, BLACK, 5)
        for q, w in ((.0, 1),):
            M.box((0, 1.05, H.z(0, 1.05) - .008), (.78, .19, .02), WHITE); flat_text(M, 'BRITANNIA', .15, '#a3232a', SANS, (0, 1.05, H.z(0, 1.05) - .02), (-1, 0, 0), (0, 1, 0))
        lifebuoy(M, (.2, .62, b.z(.62)), 'y')
    else:
        windscreen(b, .815, 1.8, .5, H.sheer(.81) - .02, 'strake'); wheel(b, (.45, 1.15, b.z(.80) - .42))
        flagstaff(b)
        for s in (.3, .55): tyre(M, H, s, 1); tyre(M, H, s, -1)
        lifebuoy(M, (0, 1.18, b.z(.05)), 'y')
    for sd in (1, -1): H.text(M, 'BRITANNIA', .935, 1.48, .17, '#a3232a' if modern else WHITE, SANS, sd, 1.05, H.strake)
    return b


def surprise(modern=True):
    H = Hull(14.29, 3.45, .55,
             sheer=[(0, 1.13), (.2, 1.08), (.36, 1.10), (.41, 1.18), (.50, 1.60), (.6, 1.72), (.8, 1.92), (1, 2.18)],
             strake=[(0, 1.05), (.2, 1.02), (.38, 1.06), (.5, 1.14), (.7, 1.34), (.85, 1.56), (1, 1.84)],
             rake=.36, foot=.35, transom=.25)
    H.keel, H.stemhead = .85, .16
    b = Boat(H); M = b.M
    H.skin(M, boot=lambda s: .10 + .10 * s ** 2)
    fore, aft, sole = .665, .10, .02
    decks(b, fore, aft, sole, drop=.07)
    well(b, aft, fore, sole)
    H.bar(M, 'strake', None, 0, .995, (.055, .09), transom=True)
    H.bar(M, 'rail', lambda s: H.sheer(s) + .02, 0, .995, (.01, .05), inner=.13, transom=True)
    H.bar(M, 'hull', lambda s: .55 + .45 * max(0, s - .25) ** 1.4, .01, .96, (.045, .075), round_=True)
    open_house(b, b.z(.54), b.z(.755), 1.36, 1.12, 1.62, 1.86, 2.82, rake=.34, hood=.15, front=3, split=.5,
               side=lambda W, h: [[(.16, h * .16), (W * .50, h * .22), (W * .50, h * .88), (.16, h * .88)], [(W * .55, h * .26), (W - .12, h * .34), (W - .16, h * .88), (W * .55, h * .88)]])
    post(M, (0, H.sheer(.93) - .07, b.z(.93)), .36, .055, 'rail', square=False)
    for sd in (1, -1): post(M, (sd * .9, H.sheer(.04) - .06, b.z(.05)), .26, .05, 'rail')
    lifebuoy(M, (.45, 2.95, b.z(.62)), 'y'); lifebuoy(M, (-.45, 2.95, b.z(.68)), 'y')
    aerial(M, (.6, 2.85, b.z(.6)), 1.9)
    if modern:
        scilly_mast(b, (0, 2.86, b.z(.63)), 1.25, WHITE)
        liferaft(M, (0, 1.60, b.z(.10)), 1.35, .31, 1.1)
        fenders(b, (.12, .52), .17, '#ea5648'); fenders(b, (.82,), .21, '#ef5a5f')
        for s in (.27, .33, .39):
            for sd in (1, -1): sausage(M, H, s, sd, '#23346e', .2, .5, .08)
    flagstaff(b)
    for sd in (1, -1):
        H.text(M, 'SURPRISE', .905, 1.80, .24, '#b3262c', SERIF, sd, 1.08, H.strake)
    return b


def sea_king(modern=True):
    H = Hull(17.37, 4.1, .6,
             sheer=[(0, 1.06), (.2, .98), (.45, .98), (.65, 1.12), (.82, 1.42), (1, 1.86)],
             strake=[(0, .88), (.2, .80), (.45, .80), (.65, .92), (.82, 1.19), (1, 1.56)],
             rake=.42, foot=.7, transom=.62,
             form=dict(deck=[(0, .70), (.12, .86), (.3, .98), (.48, 1), (.65, .97), (.8, .84), (.9, .62), (.96, .37), (1, .03)]))
    H.keel, H.stemhead = 1.0, .10
    b = Boat(H); M = b.M
    H.skin(M, boot=lambda s: .06 + .14 * s ** 2)
    fore, aft, sole = .845, .11, -.05
    decks(b, fore, aft, sole, drop=.03, face='panel')
    well(b, aft, fore, sole, front='panel')
    H.bar(M, 'strake', None, .80, .995, (.06, .10), round_=True)
    H.bar(M, 'rail', None, 0, .995, (.05, .07), inner=.15, transom=True)
    windscreen(b, .865, 2.5, .62, H.sheer(.86) - .02, 'seat', rake=.2, wing=1.15, taper=.86)
    wheel(b, (.5, 1.1, b.z(.845) - .3))
    post(M, (0, H.sheer(.935) - .04, b.z(.935)), .3, .06, 'rail', square=False)
    rope_coil(M, (.35, H.sheer(.91) + .03, b.z(.91)), .26)
    for sd in (1, -1):
        for s in (.16, .5): post(M, (sd * (H.deck(s) - .08), H.sheer(s), b.z(s)), .5 if s > .4 else .3, .03 if s > .4 else .05, 'seat')
    flagstaff(b, x=.7)
    lifebuoy(M, (0, .62, b.z(.62)), 'y')
    if modern:
        liferaft(M, (0, 1.50, b.z(.06)), 1.5, .34, 1.03)
        M.tube([(0, 1.4, b.z(.868)), (0, 3.0, b.z(.868))], .03, '#6b625a', 7); M.box((0, 2.55, b.z(.868)), (.8, .04, .04), WHITE); aerial(M, (0, 3.0, b.z(.868)), .9)
        fenders(b, (.13, .34, .66), .15); fenders(b, (.52, .60, .72), .15, '#e9a02c')
    else:
        for s in (.3, .55): tyre(M, H, s, 1); tyre(M, H, s, -1)
    for sd in (1, -1): H.text(M, 'SEA KING', .935, 1.48, .22, '#b3262c', SERIF, sd, 1.08, H.strake, .15)
    return b


def name_board(b, words, s, below, size, board, ink, side, half=.10, font=SANS, tall=.10):
    """A painted board bent to the bow, `below` the gunwale, with her name on it."""
    H, M = b.H, b.M
    ss = [s - half / 2 + half * k / 9 for k in range(10)]
    P = [H.at(q, H.sheer(q) - below, side, .012) for q in ss]
    for a, c in zip(P, P[1:]):
        M.sweep([[p + V(0, -tall, 0), p + V(side * .02, -tall, 0), p + V(side * .02, tall, 0), p + V(0, tall, 0)] for p in (a, c)], board)
    at = H.at
    H.at = lambda q, y, side=1, out=0.0: at(q, y, side, out + .06)
    H.text(M, words, s, H.sheer(s) - below, size, ink, font, side, 1.05, H.sheer)
    H.at = at


def golden_spray(modern=True):
    H = Hull(13.72, 3.7, .5,
             sheer=[(0, 1.20), (.2, 1.06), (.45, 1.02), (.7, 1.18), (.85, 1.38), (1, 1.72)],
             strake=[(0, 1.10), (.2, .98), (.45, .94), (.7, 1.10), (.85, 1.30), (1, 1.62)],
             rake=.18, foot=.5, transom=.18)
    H.keel, H.stemhead = .85, .14
    b = Boat(H); M = b.M
    H.skin(M, boot=.05)
    fore, aft, sole = .80, .095, .0
    decks(b, fore, aft, sole, drop=.05)
    well(b, aft, fore, sole, ribs=.38, mid='thwarts')
    H.bar(M, 'rail', None, 0, .995, (.045, .07), inner=.13, transom=True)
    H.bar(M, 'strake', lambda s: .62 + .1 * (s - .4) ** 2, .02, .74, (.04, .07), round_=True)
    windscreen(b, .83, 1.6, .55, H.sheer(.83) - .02, 'inside', wing=.55); wheel(b, (.4, 1.15, b.z(.80) - .4))
    post(M, (0, H.sheer(.93) - .05, b.z(.93)), .34, .05, 'rail')
    for sd in (1, -1): post(M, (sd * .95, H.sheer(.05) - .05, b.z(.05)), .3, .055, 'rail')
    flagstaff(b, h=1.3)
    M.box((.3, .72, b.z(.42)), (.4, .55, .35), 'rail')
    if modern:
        liferaft(M, (0, 1.64, b.z(.06)), 1.3, .3, 1.15); scilly_mast(b, (.6, 1.4, b.z(.82)), 1.3, 'rail')
        fenders(b, (.12, .24, .36, .48, .6, .74), .13); fenders(b, (.86,), .15)
        M.tube([(-.6, 1.15, b.z(.09)), (-.6, 2.0, b.z(.09))], .025, 'rail', 6); M.box((-.6, 2.0, b.z(.09)), (.34, .1, .1), WHITE)
    else:
        for s in (.3, .55): tyre(M, H, s, 1); tyre(M, H, s, -1)
    for sd in (1, -1): H.text(M, 'GOLDEN SPRAY III', .90, 1.26, .13, '#a3232a', SANS, sd, 1.05, H.strake) if modern else name_board(b, 'GOLDEN SPRAY', .905, .20, .13, WHITE, '#9a5a52', sd, .115)
    return b


def swordfish_ii():
    """A 45 ft liberty boat off HMS Woolwich, as she was from 1962 until John Hicks put a cabin on her for 1992."""
    H = Hull(13.72, 3.45, .52,
             sheer=[(0, 1.14), (.2, 1.05), (.45, 1.06), (.7, 1.26), (.85, 1.52), (1, 1.90)],
             strake=[(0, .90), (.2, .82), (.45, .83), (.7, 1.00), (.85, 1.23), (1, 1.58)], rake=.34, foot=.35, transom=.25)
    H.keel, H.stemhead = .9, .13
    b = Boat(H); M = b.M
    H.skin(M, boot=lambda s: .05 + .12 * s ** 3)
    fore, aft, sole = .80, .09, .02
    decks(b, fore, aft, sole)
    well(b, aft, fore, sole)
    H.bar(M, 'rail', None, 0, .995, (.05, .07), inner=.13, transom=True)
    H.bar(M, 'hull', lambda s: .42 + .36 * max(0, s - .3) ** 1.4, .01, .97, (.05, .08), round_=True)
    windscreen(b, .845, 1.9, .55, H.sheer(.83) - .02, 'strake', rake=.22, wing=1.0); wheel(b, (.45, 1.15, b.z(.80) - .35))
    post(M, (0, H.sheer(.935) - .05, b.z(.935)), .28, .055, 'strake')
    for sd in (1, -1): post(M, (sd * .9, H.sheer(.05) - .05, b.z(.05)), .28, .055, 'strake')
    lifebuoy(M, (-.25, H.sheer(.885) + .06, b.z(.885)), 'y', base='#d95a2b')
    M.tube([(0, .6, b.z(.13)), (0, 2.2, b.z(.13))], .025, 'strake', 6); M.box((0, 2.1, b.z(.13)), (.7, .05, .05), 'strake')
    for x in (-.28, .28): M.ball((x, 2.22, b.z(.13)), .09, BLACK, 1, 8, 6)
    flagstaff(b, x=.6)
    for sd in (1, -1):
        for s in (.36, .52, .68): sausage(M, H, s, sd, '#23346e', .3, .55, .11)
        H.text(M, 'SWORDFISH II', .93, 1.55, .15, '#a3232a', SANS, sd, 1.08, H.strake)
    return b


def buccaneer():
    """From a photograph of her on her mooring on race day in 1997: pale green, open, two white rubbing strakes and her
    name on a varnished board."""
    H = Hull(13.7, 3.6, .52, sheer=[(0, 1.12), (.2, 1.02), (.45, 1.04), (.7, 1.26), (.85, 1.52), (1, 1.92)],
             strake=[(0, .97), (.2, .88), (.45, .90), (.7, 1.11), (.85, 1.36), (1, 1.75)], rake=.4, foot=.45, transom=.2)
    H.keel, H.stemhead = .9, .1
    b = Boat(H); M = b.M
    H.skin(M, boot=lambda s: .05 + .12 * s ** 3)
    fore, aft, sole = .79, .09, .04
    decks(b, fore, aft, sole)
    well(b, aft, fore, sole)
    H.bar(M, 'strake', H.strake, .004, .995, (.045, .06), round_=True, transom=True)
    H.bar(M, '#a3352c', lambda s: H.strake(s) + .045, .004, .995, (.03, .022), round_=True)
    H.bar(M, 'strake', lambda s: H.strake(s) - .36 - .12 * s, .01, .96, (.05, .07), round_=True)
    H.bar(M, 'rail', None, 0, .995, (.045, .065), inner=.14, transom=True)
    windscreen(b, .84, 1.7, .48, H.sheer(.82), 'hull', wing=.9, centre=False, rake=.3); wheel(b, (.4, 1.15, b.z(.79) - .4))
    M.tube([(0, 1.35, b.z(.875)), (0, 2.35, b.z(.875))], [.045, .035], WHITE, 7); radar(M, (0, 2.45, b.z(.875)))
    post(M, (0, H.sheer(.935) - .05, b.z(.935)), .3, .05, '#8a6a43')
    for sd in (1, -1): post(M, (sd * .85, H.sheer(.05) - .05, b.z(.05)), .26, .05, '#8a6a43')
    M.box((0, H.sheer(.04) + .06, b.z(.045)), (1.1, .1, .4), '#d9692c', bevel=.03)
    flagstaff(b, x=.5)
    for s, c in ((.16, '#e0642f'), (.30, '#c42f3a'), (.44, '#c42f3a'), (.55, WHITE), (.68, '#c42f3a'), (.80, '#c42f3a')): fenders(b, (s,), .15, c)
    for sd in (1, -1):
        name_board(b, 'BUCCANEER', .915, .29, .17, '#c98a35', '#7c1d1a', sd, .085, SERIF, .12)
    return b


def kingsley_ii():
    """From photographs of her at races in the 1990s, one of them dated 1997: white, her bow raised in a curved step,
    blue along the top and a blue framed screen. Other pictures show her with a white house, then a varnished one after
    she left Scilly."""
    H = Hull(15.24, 3.6, .52,
             sheer=[(0, 1.10), (.2, .98), (.45, .96), (.60, 1.03), (.66, 1.10), (.75, 1.50), (.86, 1.68), (1, 2.02)],
             strake=[(0, .80), (.2, .70), (.45, .70), (.62, .80), (.78, .98), (.86, 1.10), (1, 1.36)], rake=.16, foot=.45, transom=.3)
    H.keel, H.stemhead = .9, .06
    b = Boat(H); M = b.M
    H.skin(M, boot=lambda s: .03 + .22 * max(0, s - .5) ** 1.6)
    fore, aft, sole = .725, .085, .04
    decks(b, fore, aft, sole, drop=.06)
    well(b, aft, fore, sole)
    H.bar(M, 'strake', H.strake, .004, .995, (.045, .07), round_=True, transom=True)
    H.bar(M, 'rail', None, 0, .995, (.05, .10), inner=.13, transom=True)
    windscreen(b, .765, 2.2, .62, H.sheer(.75) - .06, 'rail', rake=.16, wing=1.0, taper=.9); wheel(b, (.45, 1.1, b.z(.725) - .35))
    M.tube([(0, 1.5, b.z(.79)), (0, 3.15, b.z(.79) - .25)], [.05, .035], WHITE, 7); M.box((0, 2.72, b.z(.79) - .02), (.3, .03, .4), WHITE); radar(M, (0, 2.84, b.z(.79)))
    post(M, (0, H.sheer(.945) - .05, b.z(.945)), .28, .05, 'rail')
    M.tube([(.35, H.sheer(.8) + .12, b.z(.80)), (.12, H.sheer(1) + .1, b.z(1) + .35)], .035, '#b98a4a', 6)  # the boathook on its rack
    for sd in (1, -1): post(M, (sd * .85, H.sheer(.05) - .05, b.z(.05)), .3, .05, 'rail')
    flagstaff(b)
    fenders(b, (.22, .40, .56), .15, '#ea6a3c'); fenders(b, (.74,), .16)
    for sd in (1, -1): H.text(M, 'KINGSLEY II', .915, 1.62, .16, '#8f9296', SERIF, sd, 1.15, H.strake)
    return b


def black_swan():
    H = Hull(13.72, 3.81, .55,
             sheer=[(0, 1.10), (.2, 1.02), (.42, 1.04), (.50, 1.14), (.57, 1.52), (.7, 1.66), (.85, 1.84), (1, 2.12)],
             strake=[(0, .95), (.2, .89), (.42, .92), (.57, 1.02), (.7, 1.14), (.85, 1.32), (1, 1.58)], rake=.35, foot=.35, transom=.25)
    H.keel, H.stemhead = 1.0, .14
    b = Boat(H); M = b.M
    H.skin(M, boot=.05)
    fore, aft, sole = .64, .10, .02
    decks(b, fore, aft, sole, drop=.06)
    well(b, aft, fore, sole)
    H.bar(M, 'strake', H.strake, .004, .995, (.05, .07), round_=True, transom=True)
    H.bar(M, 'strake', lambda s: .42 + .42 * max(0, s - .3) ** 1.4, .01, .97, (.045, .07), round_=True)
    H.bar(M, 'rail', None, 0, .995, (.05, .08), inner=.13, transom=True)
    open_house(b, b.z(.58), b.z(.79), 1.45, 1.15, 1.56, 1.80, 2.80, rake=.3, hood=.12, split=.5,
               side=lambda W, h: [[(.14, h * .22), (W * .32, h * .24), (W * .32, h * .88), (.14, h * .88)], [(W * .38, h * .26), (W * .66, h * .28), (W * .66, h * .88), (W * .38, h * .88)], [(W * .72, h * .3), (W - .1, h * .32), (W - .13, h * .88), (W * .72, h * .88)]])
    M.tube([(0, 2.84, b.z(.66)), (0, 4.2, b.z(.66))], [.04, .02], WHITE, 7); M.box((0, 3.75, b.z(.66)), (.8, .04, .04), WHITE)
    lifebuoy(M, (.5, 2.94, b.z(.68)), 'y'); lifebuoy(M, (-.5, 2.94, b.z(.68)), 'y')
    post(M, (0, H.sheer(.94) - .06, b.z(.94)), .3, .055, '#1f2a4d')
    for sd in (1, -1):
        for s in (.72, .80, .87): p = H.at(s, 1.42 + (s - .72) * .8, sd, .012); M.tube([p, p + V(sd * .012, 0, 0)], .09, BLACK, 14)
        H.text(M, 'Black Swan', .925, 1.68, .25, '#1c1e22', ITALIC, sd, 1.05, H.strake)
        fender(M, H, .3, sd, .15, WHITE); fender(M, H, .5, sd, .15, WHITE)
    flagstaff(b)
    return b


def nemo():
    """From the coloured postcard of the boats at the Old Quay in about 1960: white, black top strake over a red
    line, a skylight cuddy on her foredeck."""
    H = Hull(11.6, 3.3, .48, sheer=[(0, 1.05), (.3, .92), (.6, 1.02), (.8, 1.28), (1, 1.66)],
             strake=[(0, .87), (.3, .75), (.6, .84), (.8, 1.08), (1, 1.44)], rake=.12, foot=.5, transom=.3)
    H.keel, H.stemhead = .85, .06
    b = Boat(H); M = b.M
    H.skin(M, boot=.03)
    fore, aft, sole = .70, .09, -.02
    decks(b, fore, aft, sole)
    well(b, aft, fore, sole, ribs=.4)
    H.bar(M, 'strake', H.strake, .004, .995, (.04, .06), round_=True, transom=True)
    H.bar(M, 'rail', None, 0, .995, (.04, .06), inner=.11, transom=True)
    z0, z1, y = b.z(.70), b.z(.865), H.sheer(.8) - .05
    for sd in (1, -1):
        q = [(sd * 1.0, y - .22, z0), (sd * .66, y - .1, z1), (sd * .52, y + .42, z1 - .12), (sd * .8, y + .42, z0)]
        wall(M, q if sd == 1 else [q[1], q[0], q[3], q[2]], [], 'wood')
    f = [(.66, y - .1, z1), (-.66, y - .1, z1), (-.52, y + .42, z1 - .12), (.52, y + .42, z1 - .12)]
    wall(M, f, [rounded(rect(.16, .16, .42, .40), .13), rounded(rect(.90, .16, 1.16, .40), .13)], WHITE, trim='#c9c3b4', r=.12)
    wall(M, [(-1.0, y - .22, z0), (1.0, y - .22, z0), (.8, y + .42, z0), (-.8, y + .42, z0)], [], 'wood')
    slab(M, [(-.84, z0 - .04), (.84, z0 - .04), (.56, z1 - .06), (-.56, z1 - .06)], y + .42, y + .46, 'wood', camber=.05)
    for sd in (1, -1):
        for k in range(5): M.box((sd * .42, y + .5, lerp(z0 + .2, z1 - .35, k / 4)), (.5, .012, .05), WHITE)
    b.helm = [.45, sole, z0 - .5, 0, 1]
    post(M, (0, H.sheer(.93) - .05, b.z(.93)), .26, .045, '#6b4a30')
    flagstaff(b, h=1.7, hoist=.6)
    for sd in (1, -1):
        tyre(M, H, .72, sd, .2); tyre(M, H, .64, sd, .2)
        H.text(M, 'NEMO', .92, 1.36, .13, '#e6dfcc', SERIF, sd, 1.15, H.strake)
    return b


def gondolier():
    """The Steamship Company's launch to 1968, from the same postcard: grey blue, varnished deckhouse with ports."""
    H = Hull(14.6, 4.0, .55, sheer=[(0, 1.15), (.3, 1.05), (.6, 1.15), (.8, 1.42), (1, 1.90)],
             strake=[(0, .93), (.3, .83), (.6, .93), (.8, 1.18), (1, 1.62)], rake=.15, foot=.5, transom=.3)
    H.keel, H.stemhead = 1.0, .08
    b = Boat(H); M = b.M
    H.skin(M, boot=lambda s: .03 + .16 * s ** 3)
    fore, aft, sole = .82, .10, .0
    decks(b, fore, aft, sole, face='wood')
    well(b, aft, fore, sole, front='wood')
    H.bar(M, 'strake', H.strake, .004, .995, (.05, .07), round_=True, transom=True)
    H.bar(M, 'rail', None, 0, .995, (.05, .07), inner=.13, transom=True)
    windscreen(b, .845, 2.3, .55, H.sheer(.84), 'wood', rake=.12, wing=.6)
    wheel(b, (.45, 1.1, b.z(.82) - .35))
    z0, z1 = b.z(.60), b.z(.725)
    for q, w in ((((.85, .43, z1), (-.85, .43, z1), (-.85, 1.35, z1), (.85, 1.35, z1)), [rounded(rect(.22, .5, .5, .78), .14), rounded(rect(1.2, .5, 1.48, .78), .14)]),
                 (((-.85, .43, z0), (.85, .43, z0), (.85, 1.35, z0), (-.85, 1.35, z0)), []),
                 (((.85, .43, z0), (.85, .43, z1), (.85, 1.35, z1), (.85, 1.35, z0)), []),
                 (((-.85, .43, z1), (-.85, .43, z0), (-.85, 1.35, z0), (-.85, 1.35, z1)), [])):
        wall(M, q, w, 'wood', trim='#8f8a78' if w else None, r=.13)
    slab(M, [(-.92, z0 - .06), (.92, z0 - .06), (.92, z1 + .06), (-.92, z1 + .06)], 1.35, 1.40, 'wood', camber=.06)
    b.seats = [s for s in b.seats if not (z0 - .4 < s[2] < z1 + .4 and abs(s[0]) < .95)]
    post(M, (0, H.sheer(.935) - .05, b.z(.935)), .3, .055, '#6b4a30')
    flagstaff(b, h=1.7, hoist=.6)
    for sd in (1, -1): H.text(M, 'GONDOLIER', .925, 1.58, .16, '#d0a94a', SERIF, sd, 1.12, H.strake)
    return b


def lily_of_laguna():
    """Built 1927. White topsides over a rust red bottom in the postcard, with an open rail and her name in black."""
    H = Hull(13.7, 3.9, .52, sheer=[(0, 1.25), (.3, 1.10), (.6, 1.15), (.8, 1.35), (1, 1.70)],
             strake=[(0, .66), (.3, .56), (.6, .60), (.8, .74), (1, 1.0)], rake=.2, foot=.5, transom=.25)
    H.keel = .95
    b = Boat(H); M = b.M
    H.skin(M, boot=.03)
    fore, aft, sole = .82, .085, .0
    decks(b, fore, aft, sole)
    well(b, aft, fore, sole, ribs=.42)
    H.bar(M, 'strake', H.strake, .004, .995, (.05, .07), round_=True, transom=True)
    H.bar(M, 'rail', None, 0, .995, (.045, .06), inner=.13, transom=True)
    windscreen(b, .845, 1.8, .45, H.sheer(.84), 'wood'); wheel(b, (.42, 1.1, b.z(.82) - .35))
    post(M, (0, H.sheer(.935) - .05, b.z(.935)), .3, .05, '#6b4a30')
    flagstaff(b, h=1.7, hoist=.6)
    for sd in (1, -1):
        tyre(M, H, .3, sd); tyre(M, H, .55, sd)
        H.text(M, 'LILY OF LAGUNA', .885, 1.20, .15, '#1c1e22', SANS, sd, 1.08, H.strake)
    return b


def lily_of_laguna_1990s():
    """Her last years, from race photographs: pale green, a white raised bow that steps up in a curve, red strake."""
    H = Hull(13.7, 3.9, .52, sheer=[(0, 1.08), (.3, .97), (.55, 1.03), (.63, 1.12), (.71, 1.52), (.8, 1.66), (1, 2.02)],
             strake=[(0, .93), (.3, .82), (.55, .88), (.63, .95), (.71, 1.02), (.8, 1.13), (1, 1.42)], rake=.24, foot=.45, transom=.25)
    H.keel, H.stemhead = .95, .14
    b = Boat(H); M = b.M
    H.skin(M, boot=.05)
    fore, aft, sole = .69, .085, .04
    decks(b, fore, aft, sole, drop=.05)
    well(b, aft, fore, sole)
    H.bar(M, 'strake', H.strake, .004, .995, (.045, .07), round_=True, transom=True)
    H.bar(M, 'topstrake', None, 0, .995, (.04, .06), inner=.13, transom=True)
    # the low top over the foredeck
    z0, z1 = b.z(.70), b.z(.90)
    y = lambda s: H.sheer(s) - .05
    q = [(1.12, y(.70), z0), (.62, y(.90), z1), (.55, 2.02, z1 - .12), (1.0, 1.86, z0)]
    m = lambda p: (-p[0], p[1], p[2])
    wall(M, q, [], 'cabin'); wall(M, [m(q[1]), m(q[0]), m(q[3]), m(q[2])], [], 'cabin')
    wall(M, [q[1], m(q[1]), m(q[2]), q[2]], [], 'cabin'); wall(M, [m(q[0]), q[0], q[3], m(q[3])], [], 'cabin')
    M.poly([[V(*q[3]), V(*q[2]), V(*m(q[2])), V(*m(q[3]))]], 'roof', V(0, 1, 0))
    M.poly([[V(-.34, 1.93, z0 + .5), V(.34, 1.93, z0 + .5), V(.3, 1.99, z0 + 1.15), V(-.3, 1.99, z0 + 1.15)]], '#a3232a', V(0, 1, 0))
    windscreen(b, .735, 1.9, .36, 1.84, 'cabin', rake=.12, wing=.35)
    wheel(b, (.42, 1.15, b.z(.69) - .35))
    M.tube([(-.3, 1.9, b.z(.74)), (-.3, 2.75, b.z(.74))], [.05, .04], WHITE, 7); radar(M, (-.3, 2.86, b.z(.74)), .32)
    post(M, (0, H.sheer(.955) - .05, b.z(.955)), .3, .05, '#b98a4a')
    flagstaff(b)
    for sd in (1, -1):
        for s in (.24, .44, .70): sausage(M, H, s, sd, '#2b4f9b', .3, .55, .1)
        H.text(M, 'Lily of Laguna', .885, 1.50, .24, '#8c2a22', SERIF, sd, 1.06, H.strake)
    return b


def commodore_brown():
    """The later Commodore of St Martin's: Andy knows her by this name, and so did a Scilly writer who met her at
    Falmouth in 2010. Seen at the races in 1994 and through the 1990s with her varnished house. Lines measured off the
    Falmouth picture. No photograph shows her name on her bow, so it is on her stern only, which is a guess."""
    H = Hull(14.3, 3.9, .55,
             sheer=[(0, 1.02), (.2, .95), (.42, .98), (.50, 1.06), (.57, 1.32), (.7, 1.48), (.85, 1.70), (1, 2.02)],
             strake=[(0, .86), (.2, .79), (.42, .81), (.57, .88), (.7, 1.0), (.85, 1.17), (1, 1.42)], rake=.14, foot=.5, transom=.35)
    H.keel, H.stemhead = .95, .12
    b = Boat(H); M = b.M
    H.skin(M, boot=.05)
    fore, aft, sole = .60, .085, .04
    decks(b, fore, aft, sole, drop=.05)
    well(b, aft, fore, sole)
    H.bar(M, 'strake', H.strake, .004, .995, (.05, .075), round_=True, transom=True)
    H.bar(M, 'hull', lambda s: .42 + .10 * max(0, s - .3), .12, .56, (.04, .07), round_=True, n=24)  # the rubbing piece on her quarter
    H.bar(M, 'rail', None, 0, .995, (.05, .07), inner=.14, transom=True)
    open_house(b, b.z(.555), b.z(.80), 1.42, 1.12, 1.24, 1.56, 2.62, mats=('wood', 'wood', 'wood'), rake=.42, tumble=.13, hood=.50, wing=.34, camber=.07, split=.42,
               side=lambda W, h: [[(W * .06, h * .22), (W * .40, h * .27), (W * .40, h * .86), (W * .06, h * .86)], [(W * .45, h * .28), (W * .76, h * .33), (W * .76, h * .86), (W * .45, h * .86)],
                                  [(W * .81, h * .34), (W * .97, h * .37), (W * .97, h * .86), (W * .81, h * .86)]])
    for sd in (1, -1): M.tube([(sd * .95, 2.70, b.z(.55)), (sd * .84, 2.70, b.z(.74))], .02, 'wood', 5)  # grab rails
    M.box((0, 2.80, b.z(.70)), (.34, .16, .34), WHITE); radar(M, (0, 2.95, b.z(.70)), .3)
    M.tube([(.25, 2.66, b.z(.665)), (.25, 3.85, b.z(.665) - .30)], [.05, .035], 'wood', 6); M.box((.25, 3.5, b.z(.665) - .2), (.5, .03, .03), 'wood')
    aerial(M, (-.5, 2.68, b.z(.63)), 1.8)
    post(M, (0, H.sheer(.945) - .05, b.z(.945)), .3, .055, '#6b4a30')
    for sd in (1, -1): post(M, (sd * .95, H.sheer(.05) - .05, b.z(.05)), .28, .055, '#6b4a30')
    rope_coil(M, (.35, H.sheer(.9) - .02, b.z(.9)))
    flagstaff(b)
    fenders(b, (.12, .32), .14, '#d9402f'); fenders(b, (.66,), .2, '#d9402f')
    for sd in (1, -1):
        sausage(M, H, .48, sd, WHITE, .4, .6, .1)
    flat_text(M, 'COMMODORE', .15, WHITE, SANS, (0, .62, H.z(0, .62) - .012), (-1, 0, 0), (0, 1, 0), 1.1)
    return b


def pale_blue_launch():
    """Another regular of the late 1990s photographs (1997 and after) whose yellow name board can't be read: pale blue,
    black and red mouldings, a white house open at the back."""
    H = Hull(14.0, 4.1, .55, sheer=[(0, .92), (.2, .90), (.45, 1.0), (.6, 1.18), (.8, 1.55), (1, 2.05)],
             strake=[(0, .74), (.2, .73), (.45, .83), (.6, 1.0), (.8, 1.36), (1, 1.84)], rake=.30, foot=.35, transom=.15)
    H.keel, H.stemhead = .95, .05
    b = Boat(H); M = b.M
    H.skin(M, boot=.05)
    fore, aft, sole = .52, .05, .05
    decks(b, fore, aft, sole, drop=.06)
    well(b, aft, fore, sole)
    H.bar(M, 'strake', H.strake, .004, .995, (.05, .06), round_=True, transom=True)
    H.bar(M, 'rail', lambda s: H.sheer(s) - .035 * min(1, max(0, (s - .45) * 8)), .40, .995, (.07, .10), round_=True)
    H.bar(M, 'inside', None, 0, .995, (.02, .06), inner=.14, transom=True)
    open_house(b, b.z(.50), b.z(.80), 1.55, 1.18, 1.04, 1.50, 2.72, rake=.5, tumble=.10, hood=.16, wing=.12, camber=.06, split=.45,
               side=lambda W, h: [[(W * .05, h * .30), (W * .20, h * .32), (W * .20, h * .84), (W * .05, h * .84)], [(W * .25, h * .32), (W * .56, h * .38), (W * .56, h * .84), (W * .25, h * .84)],
                                  [(W * .62, h * .39), (W * .94, h * .45), (W * .94, h * .84), (W * .62, h * .84)]])
    for sd in (1, -1): M.box((sd * 1.16, 2.60, b.z(.70)), (.03, .13, .95), '#d9a93a', bevel=.01)
    M.box((0, 2.86, b.z(.66)), (1.5, .05, 2.4), '#a98c5c')  # slatted rack on the roof
    for x in (-.7, .7): M.box((x, 2.80, b.z(.66)), (.05, .1, 2.4), '#a98c5c')
    for z in (.56, .62): lifebuoy(M, (.5, 2.92, b.z(z)), 'y', .26); lifebuoy(M, (-.5, 2.92, b.z(z)), 'y', .26)
    M.tube([(0, 2.7, b.z(.52)), (0, 4.1, b.z(.52))], [.05, .035], WHITE, 7); M.box((0, 3.62, b.z(.52) + .15), (.3, .03, .4), WHITE); radar(M, (0, 3.74, b.z(.52) + .2))
    M.tube([(.45, 2.8, b.z(.52)), (.45, 4.2, b.z(.52))], .025, BLACK, 5)
    post(M, (0, H.sheer(.945) - .05, b.z(.945)), .3, .055, '#8a6a43')
    flagstaff(b, x=.6)
    fenders(b, (.03,), .2, '#ea6f73')
    for sd in (1, -1):
        for s in (.17, .30): sausage(M, H, s, sd, '#22357a', .3, .6, .12)
    return b


def springfield():
    """A small launch with her name to be read in three race photographs of the 1990s: white, with green mouldings."""
    H = Hull(9.0, 3.0, .42, sheer=[(0, .82), (.25, .80), (.40, .86), (.52, 1.14), (.7, 1.32), (1, 1.80)],
             strake=[(0, .74), (.25, .72), (.40, .77), (.52, .92), (.7, 1.01), (1, 1.36)], rake=.30, foot=.3, transom=.12)
    H.keel, H.stemhead = .8, .05
    b = Boat(H); M = b.M
    H.skin(M, boot=.04)
    fore, aft, sole = .52, .07, .06
    decks(b, fore, aft, sole, drop=.05)
    well(b, aft, fore, sole, mid='none', h=.4)
    M.box((0, .36, b.z(.32)), (.8, .5, 1.0), 'inside', bevel=.03)
    H.bar(M, 'strake', H.strake, .004, .995, (.04, .05), round_=True, transom=True)
    H.bar(M, 'rail', None, 0, .50, (.035, .05), inner=.13, transom=True)
    H.bar(M, 'topstrake', None, .50, .995, (.03, .045), inner=.08)
    open_house(b, b.z(.50), b.z(.80), 1.18, .88, 1.08, 1.34, 2.36, rake=.26, tumble=.08, hood=.05, camber=.05, split=.5,
               side=lambda W, h: [[(W * .08, h * .22), (W * .46, h * .28), (W * .46, h * .86), (W * .08, h * .86)], [(W * .53, h * .30), (W * .93, h * .36), (W * .93, h * .86), (W * .53, h * .86)]])
    for sd in (1, -1):
        M.tube([(sd * .92, 2.44, b.z(.51)), (sd * .74, 2.44, b.z(.74))], .018, WHITE, 5)
        P = lambda s, y: V(sd * (H.deck(s) - .1), H.sheer(s) + y, b.z(s))
        M.tube([P(.80, .0), P(.81, .16), P(.88, .16), P(.95, .16), P(.96, 0)], .015, STEEL, 5)
        flat_text(M, 'SPRINGFIELD', .09, '#8d9296', SANS, (sd * .925, 2.26, b.z(.62)), (0, 0, -sd), (0, 1, 0), 1.1)
        H.text(M, 'SPRINGFIELD', .905, 1.45, .13, '#1f4a35', SANS, sd, 1.05, H.strake)
    aerial(M, (.3, 2.42, b.z(.6)), 1.5)
    M.box((0, 2.46, b.z(.68)), (.2, .1, .2), BLACK)
    post(M, (0, H.sheer(.94) - .05, b.z(.94)), .22, .045, '#8a6a43')
    post(M, (.6, H.sheer(.03), b.z(.035)), .26, .05, WHITE)
    fenders(b, (.05, .47, .66), .12)
    return b


def southern_queen():
    """Built 1926, a Folkestone beach boat before she was a Dunkirk Little Ship. No colour photograph of her at work
    in Scilly has been found: the hull is her registered size, the paint is an estimate."""
    H = Hull(15.54, 3.66, .52, sheer=[(0, 1.10), (.25, .95), (.5, .95), (.75, 1.15), (1, 1.70)],
             strake=[(0, .93), (.25, .79), (.5, .79), (.75, .98), (1, 1.50)], rake=.25, foot=.6, transom=.35)
    H.keel, H.stemhead = 1.0, .08
    b = Boat(H); M = b.M
    H.skin(M)
    fore, aft, sole = .81, .085, -.03
    decks(b, fore, aft, sole)
    well(b, aft, fore, sole, ribs=.42)
    H.bar(M, 'strake', H.strake, .004, .995, (.04, .06), round_=True, transom=True)
    H.bar(M, 'rail', None, 0, .995, (.045, .065), inner=.13, transom=True)
    windscreen(b, .835, 1.8, .5, H.sheer(.83), 'wood'); wheel(b, (.42, 1.08, b.z(.81) - .35))
    post(M, (0, H.sheer(.935) - .05, b.z(.935)), .3, .05, '#6b4a30')
    flagstaff(b)
    for sd in (1, -1):
        tyre(M, H, .3, sd); tyre(M, H, .55, sd)
        H.text(M, 'SOUTHERN QUEEN', .895, 1.24, .15, '#1c1e22', SANS, sd, 1.05, H.strake)
    return b


# --- The modern boats -----------------------------------------------------------------------------------------------
K50 = dict(deck=[(0, .90), (.06, .955), (.2, .99), (.45, 1), (.65, .985), (.8, .87), (.9, .64), (.96, .38), (1, .03)],
           bilge=[(0, .84), (.06, .88), (.2, .92), (.45, .93), (.65, .83), (.8, .55), (.9, .29), (.96, .13), (1, .03)],
           bottom=[(0, .55), (.15, .75), (.3, .92), (.5, 1), (.75, 1), (.9, .95), (1, .85)],
           by=[(0, .12), (.3, .02), (.5, .0), (.7, .10), (.85, .32), (1, .6)],
           rise=[(0, .16), (.3, .18), (.5, .2), (.7, .26), (.85, .4), (1, .42)],
           flat=[(0, .84), (.3, .86), (.5, .86), (.7, .74), (.85, .55), (1, .5)])


def k50(strake, stern=1.62):
    H = Hull(15.0, 4.95, .62, sheer=[(0, stern), (.25, 1.56), (.5, 1.58), (.7, 1.75), (.85, 2.02), (1, 2.45)],
             strake=strake, rake=1.35, foot=.6, transom=.08, form=K50, stem=.05)
    H.keel, H.stemhead = 1.05, .0
    b = Boat(H); H.skin(b.M, boot=lambda s: .10 + .10 * s ** 2, n=50)
    return b


def k50_well(b, fore, sole=.52, aft=.0, mid='slats'):
    """The deep white well. The GRP inner moulding runs right forward past the house, with the sole at one level."""
    H, M = b.H, b.M
    H.floor(M, fore, .985, 0, 'deck', .12, 12, 0, .62)
    H.inside(M, fore, .992, H.sheer(fore) - .75, th=.10, n=16)
    H.bulkhead(M, fore, sole, H.sheer(fore) - .62, 'inside', -1, .12)
    H.bulkhead(M, .018, sole, H.sheer(0), 'inside', 1, .1)
    H.floor(M, 0, .02, 0, 'inside', .02, 2, 0, .0)
    well(b, .018, fore, sole, mid=mid, soles='sole')


def rails(b, s0, s1, h=.32, n=7, inset=.12):
    H, M = b.H, b.M
    for sd in (1, -1):
        P = lambda s, y: V(sd * (H.deck(s) - inset), H.sheer(s) + y, H.z(s, H.sheer(s)))
        S = [lerp(s0, s1, i / 16) for i in range(17)]
        M.tube([P(S[0], .02), *[P(s, h) for s in S], P(S[-1], .02)], .019, STEEL, 6)
        for i in range(1, n): s = lerp(s0, s1, i / n); M.tube([P(s, 0), P(s, h)], .014, STEEL, 5, False)


def pulpit(b, s0, h=.5, n=5):
    H, M = b.H, b.M
    P = lambda s, sd, y: V(sd * max(H.deck(s) - .1, .0), H.sheer(s) + y, H.z(s, H.sheer(s)) - .08)
    S = [lerp(s0, .985, i / 10) for i in range(11)]
    M.tube([P(S[0], 1, .02), *[P(s, 1, h) for s in S], *[P(s, -1, h) for s in S[::-1]], P(S[0], -1, .02)], .02, STEEL, 6)
    for i in range(1, n):
        for sd in (1, -1): s = lerp(s0, .97, i / n); M.tube([P(s, sd, 0), P(s, sd, h)], .014, STEEL, 5, False)


def grp_house(b, z0, z1, w, y0, h, front=5, lean=-.22, mats=('cabin', 'cabin_in'), side=None, back='door', sill=.5, wf=None, taper=.05, trim='#1c1f22', foot=None, well_to=None):
    """A closed moulded wheelhouse. lean < 0 slopes the front windows forward at the top. Its back wall stands on the
    sole at y0; the rest stands on the foredeck at `foot`, with a skirt down to the sole as far forward as `well_to`."""
    M = b.M
    cab, inn = mats
    wf = wf or w * .62  # half width of the flat front
    c = .42 if front > 3 else .3
    HH = h - y0
    foot = y0 if foot is None else foot
    low = foot - y0
    down = lambda wins: [[(u, v - low) for u, v in q] for q in wins]
    pts = [(w, z0), (w, z1 - c), (wf, z1), (-wf, z1), (-w, z1 - c), (-w, z0)]
    tz = {z1: -lean, z1 - c: -lean * .8, z0: 0}
    T = lambda p: V(p[0] * (1 - taper), h, p[1] + tz[p[1]])
    B = lambda p, y=None: V(p[0], foot if y is None else y, p[1])
    def side_wins(W, hh): return side(W, hh) if side else [rect(.1, hh * sill, W * .48, hh - .12), rect(W * .53, hh * sill, W - .08, hh - .12)]
    for i in range(5):
        p, q = pts[i], pts[i + 1]
        # seen from outside, left to right is q to p on every wall going this way round
        W = ((B(p) - B(q)).length + (T(p) - T(q)).length) / 2
        hh = ((T(p) - B(p)).length + (T(q) - B(q)).length) / 2 + low
        if i == 2:
            n = 3 if front > 3 else 2 if front == 2 else 1
            wins = [rect(.06 + k * (W - .06) / n, hh * sill, (k + 1) * (W - .06) / n, hh - .12) for k in range(n)]
            quad = (B(q), B(p), T(p), T(q))
        elif i in (1, 3):
            wins = [rect(.06, hh * sill, W - .06, hh - .12)]
            quad = (B(q), B(p), T(p), T(q))
        else:
            wins = side_wins(W, hh)
            quad = (B(q), B(p), T(p), T(q))
            if i == 0: wins = [[(W - u, v) for u, v in w_][::-1] for w_ in wins]
        wall(M, quad, down(wins), cab, inn, trim=trim, r=.07)
    if low:
        for sd in (1, -1): M.box((sd * (w - .03), (y0 + foot) / 2, (z0 + well_to) / 2), (.05, low, well_to - z0), cab)
    p, q = pts[5], pts[0]
    mirror = lambda w_: [(W - u, v) for u, v in w_][::-1]
    W = 2 * w * (1 - taper / 2)
    wins = [rect(W * .56, .05, W * .56 + .72, HH - .1), rect(.15, HH * sill, W * .5, HH - .12)] if back == 'door' else []
    wins = [('open', wins[0]), wins[1]] if wins else []
    wall(M, (B(q, y0), B(p, y0), T(p), T(q)), [('open', mirror(wins[0][1])), mirror(wins[1])] if wins else [], cab, inn, trim=trim, r=.07)
    M.poly([[B(p) + V(0, .01, 0) for p in pts]], 'sole', V(0, 1, 0))
    return [(T(p).x, T(p).z) for p in pts]


def ring(outline):
    """Anticlockwise from above for slab()."""
    a = sum(outline[i - 1][0] * outline[i][1] - outline[i][0] * outline[i - 1][1] for i in range(len(outline)))
    return outline if a < 0 else outline[::-1]


def bus(b, s, y, mat=WHITE): pass


def kingfisher():
    b = k50([(0, .98), (.3, .96), (.6, 1.04), (.8, 1.28), (1, 1.80)])
    H, M = b.H, b.M
    k50_well(b, .74)
    H.bar(M, 'rail', None, 0, .995, (.09, .13), inner=.12, round_=False, transom=True)
    H.bar(M, 'rail', lambda s: .33 + .1 * s ** 2, .0, .74, (.08, .12), round_=True)
    y0 = H.sheer(.76) - .62
    z1, z0 = b.z(.835, 2), b.z(.675, 2)
    out = grp_house(b, z0, z1, 1.08, .52, 3.28, front=2, lean=.22, sill=.60, foot=H.sheer(.74) - .60, well_to=b.z(.74, 1))
    o = ring(grow(out, .16))
    slab(M, o, 3.28, 3.44, 'roof', camber=.06, under='cabin_in')
    M.box((0, 3.36, max(p[1] for p in o) + .01), (1.35, .12, .02), WHITE); flat_text(M, 'KINGFISHER of ST. MARYS', .085, '#2d5f9e', SANS, (0, 3.36, max(p[1] for p in o) + .02), (1, 0, 0), (0, 1, 0))
    b.helm = [.35, 1.2, z1 - .9, 0, 1]
    M.box((0, 3.6, z0 + .3), (.9, .16, .6), '#d9752c', bevel=.04)
    M.box((0, 3.62, z1 - .75), (.7, .22, .35), WHITE); radar(M, (0, 3.82, z1 - .75), .3); M.tube([(0, 3.9, z1 - .75), (0, 4.4, z1 - .75)], .02, WHITE, 6)
    for x in (.95, -.95): aerial(M, (x, 3.45, z0 + .5), 1.9)
    # stern platform and its rails
    M.box((0, .28, b.z(0, .3) - .42), (3.6, .1, .8), WHITE)
    for x in (-1.7, -.6, .6, 1.7): M.tube([(x, .33, b.z(0, .3) - .78), (x, 1.2, b.z(0, .3) - .78)], .018, STEEL, 5)
    for y in (.8, 1.2): M.tube([(-1.7, y, b.z(0, .3) - .78), (1.7, y, b.z(0, .3) - .78)], .018, STEEL, 5)
    for sd in (1, -1):
        for s in (.06, .22, .5, .62): post(M, (sd * (H.deck(s) - .1), H.sheer(s), b.z(s)), .2, .05, '#8d8a80')
        for k in range(6): p = H.at(.08 + k * .075, .70, sd, .008); M.box((p.x, p.y, p.z), (.012, .2, .3), '#7fb4dc')
        H.text(M, 'KINGFISHER of ST. MARYS', .865, 1.63, .21, '#dfe8f0', SANS, sd, 1.0, H.strake)
    flagstaff(b, x=.4)
    return b


def sapphire():
    b = k50([(0, 1.60), (.5, 1.56), (.8, 1.9), (1, 2.43)])
    H, M = b.H, b.M
    k50_well(b, .74)
    H.bar(M, 'strake', lambda s: H.sheer(s) - .08, 0, .995, (.08, .12), round_=True, transom=True)
    H.bar(M, 'rail', None, 0, .99, (.05, .05), inner=.24, transom=True)
    H.bar(M, 'strake', lambda s: .34 + .14 * s ** 2, .0, .72, (.08, .12), round_=True)
    z1, z0 = b.z(.835, 2), b.z(.665, 2)
    out = grp_house(b, z0, z1, 1.42, .52, 3.22, front=5, lean=-.26, sill=.60, foot=H.sheer(.74) - .60, well_to=b.z(.74, 1))
    o = ring(grow(out, .3))
    slab(M, o, 3.22, 3.40, 'roof', camber=.10, under='cabin_in')
    flat_text(M, 'SAPPHIRE', .13, '#dfe3ea', SERIF, (0, 3.31, max(p[1] for p in o) + .015), (1, 0, 0), (0, 1, 0), 1.1)
    b.helm = [.4, 1.2, z1 - .95, 0, 1]
    for x, z in ((.9, z0 + .5), (-.9, z0 + .5), (0, z1 - .35)): lifebuoy(M, (x, 3.56, z), 'y')
    zm = z0 + .75
    for x in (-.22, .22): M.tube([(x, 3.45, zm), (x * .4, 4.75, zm - .1)], .035, WHITE, 6)
    M.box((0, 4.15, zm + .2), (.5, .04, .5), WHITE); radar(M, (0, 4.27, zm + .25), .3); M.box((0, 4.78, zm - .1), (.9, .04, .05), WHITE)
    for x in (-.4, .4): aerial(M, (x, 4.8, zm - .1), 1.5, (x * .4, 0))
    M.box((-.55, 3.56, z0 + .12), (.6, .22, .34), WHITE, bevel=.05)
    rails(b, .03, .60, .28); pulpit(b, .82, .42)
    for sd in (1, -1):
        for s in (.10, .16, .23, .30, .37, .44, .52, .60, .68): p = H.at(s, .98 + .3 * s, sd, .006); M.box((p.x, p.y, p.z), (.02, .05, .34), '#cfd2d8', math.atan2(H.at(s + .01, 1).x * sd - H.at(s - .01, 1).x * sd, .3))
        H.text(M, 'SAPPHIRE', .875, 1.80, .23, '#d9dde6', SERIF, sd, 1.15, H.sheer)
    flagstaff(b, x=.3, up=.05)
    return b


def flybridge(b, name, words, z0, z1, w, roof_y, fly_h, font, canopy, sub=None, name_at=.88, name_size=.34, longer=0.0, band=None, fore=.6):
    H, M = b.H, b.M
    side = lambda W, h: [rect(.1 + k * (W - .12) / 5, h * .58, (k + 1) * (W - .12) / 5, h - .12) for k in range(5)]
    out = grp_house(b, z0, z1, w, .52, roof_y, front=5, lean=.16, side=side, sill=.58, foot=H.sheer(.80) - .60, well_to=b.z(fore, 1))
    o = grow(out, .10)
    slab(M, ring(o), roof_y, roof_y + .06, 'roof', under='cabin_in')
    # The coaming of the upper steering position: flares in, long and low
    base = [(x, roof_y + .06, z) for x, z in o]
    za = min(p[1] for p in o) + .15 - longer
    up = [(x * .82, roof_y + fly_h * (1 if z > (z0 + z1) / 2 else .82), z - .42 if z > z1 - 1 else z + .1) for x, z in o]
    for i in range(5):
        a, c = base[i], base[i + 1]
        wall(M, (c, a, up[i], up[i + 1]), [], 'roof', 'cabin_in', th=.05)
    fz = lambda t: V(0, lerp(base[2][1], up[2][1], t), lerp(base[2][2], up[2][2], t))
    n = V(0, -(up[2][2] - base[2][2]), up[2][1] - base[2][1])
    flat_text(M, words, .30, '#e8eaee', font, fz(.60) + V(0, 0, .015), (1, 0, 0), fz(1) - fz(0))
    if sub: flat_text(M, sub, .14, '#e8eaee', font, fz(.2) + V(0, 0, .015), (1, 0, 0), fz(1) - fz(0))
    if band:
        for i in (0, 4):
            a, c, d, e = [Vector(p) for p in (base[i], base[i + 1], up[i + 1], up[i])]
            q = [a.lerp(e, .30), c.lerp(d, .30), c.lerp(d, .42), a.lerp(e, .42)]
            nn = (q[1] - q[0]).cross(q[3] - q[0]).normalized() * .006
            M.poly([[p + nn for p in q]], band, nn)
    # smoked screen round the front of it
    for i in (1, 2, 3):
        a, c = Vector(up[i]), Vector(up[i + 1])
        M.poly([[a, c, c + V(0, .24, .08), a + V(0, .24, .08)]], 'glass', V(0, .2, 1))
        M.tube([a + V(0, .24, .08), c + V(0, .24, .08)], .014, STEEL, 5)
    b.helm = [.4, roof_y + .08, z1 - 1.15, 0, 1]
    M.box((.4, roof_y + .55, z1 - .72), (.8, .8, .3), 'cabin_in')
    # awning aft of the house, on two legs
    if canopy:
        M.box((0, roof_y + .03, z0 - canopy / 2), (2 * w * .95, .05, canopy), 'roof')
        for sd in (1, -1): M.tube([(sd * w * .9, .9, z0 - canopy + .08), (sd * w * .9, roof_y, z0 - canopy + .08)], .025, STEEL, 6)
    # arch with radar and aerials
    za, ya = z0 + .55, roof_y + .06
    for sd in (1, -1):
        for d in (0, .45): M.tube([(sd * w * .82, ya + fly_h * .5, za + d), (sd * w * .66, ya + 1.75, za + .3)], .022, STEEL, 6)
        lifebuoy(M, (sd * w * .86, ya + .75, za - .1), 'x', base='#e0532f')
    M.box((0, ya + 1.77, za + .3), (w * 1.4, .04, .3), WHITE); radar(M, (0, ya + 1.95, za + .3), .3)
    for x in (-.8, .8): aerial(M, (x, ya + 1.8, za + .3), 1.7)
    rails(b, .03, .52, .26); pulpit(b, .80, .45)
    for sd in (1, -1):
        for s in (.08, .13, .19, .26, .33, .40, .48): p = H.at(s, 1.02 + .2 * s, sd, .006); M.box((p.x, p.y, p.z), (.02, .05, .26), '#c4c8cc')
        for s in (.05, .52): post(M, (sd * (H.deck(s) - .12), H.sheer(s), b.z(s)), .2, .055, '#6d3b26')
    flagstaff(b, x=.3, up=.05)


def osprey():
    b = k50([(0, 1.18), (.3, 1.10), (.6, 1.14), (.8, 1.38), (1, 1.86)])
    H, M = b.H, b.M
    k50_well(b, .62)
    H.bar(M, 'rail', None, 0, .995, (.09, .12), inner=.16, transom=True)
    H.bar(M, 'rail', lambda s: .32 + .14 * s ** 2, .0, .70, (.08, .12), round_=True)
    flybridge(b, 'OSPREY', 'Osprey', b.z(.565, 2), b.z(.84, 2), 1.55, 2.95, .95, SANS, 1.5, 'of St Mary\'s', band='#d9dce2', fore=.62)
    for sd in (1, -1): H.text(M, 'Osprey', .865, 1.80, .40, '#1d2140', SANS, sd, 1.0, H.strake)
    fenders(b, (.70,), .22, '#e9a02c', (1,))
    for sd in (1, -1): sausage(M, H, .012, sd, '#24379a', .55, .8, .17)
    return b


def meridian():
    b = k50([(0, 1.60), (.5, 1.56), (.8, 1.9), (1, 2.43)])
    H, M = b.H, b.M
    k50_well(b, .58)
    H.bar(M, 'strake', None, 0, .995, (.09, .12), inner=.16, transom=True)
    H.bar(M, 'strake', lambda s: .32 + .14 * s ** 2, .0, .78, (.08, .12), round_=True)
    flybridge(b, 'MERIDIAN', 'Meridian', b.z(.515, 2), b.z(.845, 2), 1.55, 2.95, .95, ITALIC, 1.2, fore=.58)
    for sd in (1, -1): H.text(M, 'Meridian', .87, 1.78, .34, '#e6e9e4', ITALIC, sd, 1.0, H.sheer)
    n = 0
    for x in (-.6, 0, .6): b.seats.append([x, 3.45, b.z(.555, 2) + .35, 0, 0])
    M.box((0, 3.43, b.z(.555, 2) + .33), (1.9, .05, .4), 'seat')
    return b


def seahorse():
    H = Hull(17.68, 5.0, .7, sheer=[(0, 1.62), (.25, 1.55), (.5, 1.62), (.75, 1.95), (1, 2.42)],
             strake=[(0, 1.42), (.25, 1.36), (.5, 1.43), (.75, 1.74), (1, 2.18)], rake=1.0, foot=.6, transom=.12,
             form=dict(deck=K50['deck'], flat=[(0, .8), (.3, .86), (.5, .88), (.7, .7), (.85, .5), (1, .5)]))
    H.keel, H.stemhead = 1.2, .16
    b = Boat(H); M = b.M
    H.skin(M, boot=lambda s: .10 + .10 * s ** 2, n=50)
    fore, sole = .36, .45
    H.floor(M, .36, .975, 0, 'deck', .1, 18, .03, .45)
    H.inside(M, .36, .97, 1.2, th=.1, mat='cabin_in')
    H.floor(M, 0, .02, 0, 'inside', .02, 2, 0, 0)
    H.bulkhead(M, .018, sole, H.sheer(0), 'inside', 1, .08)
    H.bulkhead(M, fore, sole, H.sheer(fore) - .4, 'cabin', -1, .1)
    well(b, .018, fore, sole, mid='slats')
    H.bar(M, 'rail', None, 0, .995, (.06, .09), inner=.16, transom=True)
    H.bar(M, 'strake', lambda s: .66 + .1 * s, .02, .74, (.09, .12), round_=True)
    H.bar(M, 'hull', lambda s: .95 + .1 * s, .10, .36, (.05, .07), round_=True, n=20)
    z0, z1, w = b.z(.375, 2), b.z(.815, 2), 1.75
    sw = lambda W, h: [rect(W * a, h * .52, W * c, h - .14) for a, c in ((.02, .08), (.11, .24), (.27, .40), (.45, .52), (.55, .62), (.68, .78), (.83, .88), (.91, .97))]
    y0 = 1.25
    out = grp_house(b, z0, z1, w, y0, 3.25, front=5, lean=.18, side=sw, sill=.52, wf=1.0, taper=.06)
    slab(M, ring(grow(out, .06)), 3.25, 3.33, 'cabin', camber=.06, under='cabin_in')
    # the bridge on top
    bz0, bz1 = b.z(.385, 2), b.z(.60, 2)
    out = grp_house(b, bz0, bz1, 1.15, 3.33, 5.15, front=5, lean=-.24, sill=.52, side=lambda W, h: [rect(W * a, h * .52, W * c, h - .14) for a, c in ((.04, .30), (.36, .62), (.68, .95))])
    o = ring(grow(out, .14))
    slab(M, o, 5.15, 5.30, 'cabin', camber=.05, under='cabin_in')
    flat_text(M, 'SEAHORSE', .11, '#b3262c', SERIF, (0, 5.225, max(p[1] for p in o) + .015), (1, 0, 0), (0, 1, 0), 1.1)
    for sd in (1, -1):
        for y, m in ((3.62, 'strake'), (3.70, '#b3262c')): M.box((sd * 1.165, y, (bz0 + bz1 - .4) / 2), (.02, .06, bz1 - bz0 - .4), m)
    b.helm = [.35, 3.36, bz1 - .9, 0, 1]
    zm = bz0 + .55
    M.sweep([[V(.12, y, zm - .15 - (y - 5.3) * .25), V(.12, y, zm + .15 - (y - 5.3) * .25), V(-.12, y, zm + .15 - (y - 5.3) * .25), V(-.12, y, zm - .15 - (y - 5.3) * .25)] for y in (5.3, 6.5)], WHITE)
    M.box((0, 5.95, zm + .25), (.4, .05, .5), WHITE); M.box((0, 6.08, zm + .3), (1.1, .12, .12), WHITE); M.tube([(0, 6.5, zm - .3), (0, 7.1, zm - .3)], .03, WHITE, 6)
    for x in (-1, 1): aerial(M, (x, 5.3, zm - .2), 1.8, (x * .1, 0))
    liferaft(M, (0, 3.72, b.z(.68, 2)), 1.3, .33, 3.3)
    # upper after deck with its rails
    M.box((0, 3.30, z0 - .55), (3.0, .06, 1.1), 'cabin')
    for y in (3.75, 4.2): M.tube([(1.45, y, z0 + .1), (1.45, y, z0 - 1.05), (-1.45, y, z0 - 1.05), (-1.45, y, z0 + .1)], .02, WHITE, 6)
    for x in (-1.45, -.5, .5, 1.45): M.tube([(x, 3.3, z0 - 1.05), (x, 4.2, z0 - 1.05)], .02, WHITE, 6)
    for sd in (1, -1): M.tube([(sd * 1.4, .5, z0 - 1.0), (sd * 1.4, 3.28, z0 - 1.0)], .03, WHITE, 6); lifebuoy(M, (sd * 1.49, 3.85, z0 - .5), 'x')
    for sd in (1, -1):
        for s in (.05, .30): post(M, (sd * (H.deck(s) - .1), H.sheer(s), b.z(s)), .22, .055, '#2c5fa8')
        H.text(M, 'SEAHORSE', .89, 2.06, .20, '#b3262c', SERIF, sd, 1.1, H.strake)
    # people in the saloon show through its windows
    for z in [z0 + .9 + .8 * i for i in range(7)]:
        for x in (-1.2, -.75, .75, 1.2): b.seats.append([x, 1.95, z, 0, 0])
    for x in (-.98, .98): M.box((x, 1.92, (z0 + z1) / 2 - .2), (.95, .06, z1 - z0 - 1.4), 'seat')
    M.poly([[V(-w * .97, 1.5, z0), V(w * .97, 1.5, z0), V(w * .97, 1.5, z1 - .5), V(-w * .97, 1.5, z1 - .5)]], 'sole', V(0, 1, 0))
    flagstaff(b, x=.0, h=1.5, hoist=.7, fly=1.25)
    return b


def voyager():
    """Voyager of St Martin's, 1996, from Andy's photograph of her off the quay on 30 June 2014. Her size is measured off
    that picture against her lifebuoy and wheelhouse door, so it is good to about a metre in the length."""
    H = Hull(15.5, 5.0, .75, sheer=[(0, 1.95), (.3, 1.98), (.5, 2.10), (.7, 2.32), (.83, 2.56), (.92, 2.86), (1, 3.18)],
             strake=[(0, 1.85), (.3, 1.88), (.5, 2.0), (.7, 2.22), (.83, 2.46), (.92, 2.76), (1, 3.08)], rake=1.95, foot=.45, transom=.05, form=K50, stem=.05)
    H.keel, H.stemhead = 1.25, .0
    b = Boat(H); M = b.M
    H.skin(M, boot=lambda s: .06 + .26 * s ** 3, n=50)
    sole, red = 1.02, lambda s: .84 + .10 * s + .52 * s ** 4
    H.bar(M, 'rail', None, 0, .80, (.045, .07), inner=.17, transom=True)
    H.bar(M, 'hull', None, .80, .995, (.03, .06), inner=.15)
    H.bar(M, 'strake', red, 0, .93, (.07, .10), round_=True, transom=True)
    H.bar(M, BLACK, lambda s: red(s) - .19, .53, .93, (.08, .11), round_=True, n=30)
    H.bar(M, BLACK, lambda s: .15 + .05 * s, 0, .60, (.09, .12), round_=True, n=30, transom=True)
    H.bar(M, BLACK, lambda s: H.sheer(s) - .13, .67, .89, (.10, .14), round_=True, n=24)
    # shell doors in the bulwark, and the freeing ports under them
    for sd in (1, -1):
        for s0, s1 in ((.625, .675), (.205, .245)):
            for s in (s0, s1): M.tube([H.at(s, lerp(red(s) + .08, H.sheer(s) - .04, j / 4), sd, .006) for j in range(5)], .010, '#12254f', 4)
            q = [H.at(s, y, sd, .008) for s, y in ((s0, red(s0) + .07), (s1, red(s1) + .07), (s1, red(s1) + .16), (s0, red(s0) + .16))]
            M.poly([q], '#c9ccca', V(sd, 0, 0))
        for s in (.10, .30, .40, .49):
            q = [H.at(s + a, red(s) + y, sd, .006) for a, y in ((0, .06), (0, .36), (.024, .36), (.024, .06))]
            M.tube(q, .007, '#12254f', 4)
        p = H.at(.19, 1.42, sd, .01); M.tube([p, p + V(sd * .02, 0, 0)], .10, STEEL, 12); M.tube([p, p + V(sd * .024, 0, 0)], .06, BLACK, 10)
        p = H.at(.565, 1.62, sd, .01); M.tube([p, p + V(sd * .02, 0, 0)], .11, STEEL, 12); M.tube([p, p + V(sd * .024, 0, 0)], .07, BLACK, 10)
    # decks: the well aft, side decks at the same level past the house, and a foredeck up in the bows
    aft_, fore = .012, .316
    H.inside(M, aft_, .80, sole, th=.07, n=30)
    H.floor(M, fore, .80, sole, 'deck', .09)
    H.floor(M, .755, .985, 0, 'deck', .07, 12, .03, .48)
    H.inside(M, .75, .99, 1.9, th=.07, n=10)
    H.bulkhead(M, .79, sole, H.sheer(.79) - .48, 'inside', -1)
    H.bulkhead(M, aft_, sole, H.sheer(0) - .04, 'inside', 1)
    well(b, aft_, fore, sole, mid='slats', front=False)
    # the low saloon, with the open deck and its rails on top
    z0, zs, w, top = b.z(.316, 2), b.z(.545, 2), 1.92, 3.30
    L = zs - z0
    for sd in (1, -1):
        quad = (V(sd * w, sole, zs), V(sd * w, sole, z0), V(sd * w * .96, top, z0 + .06), V(sd * w * .96, top, zs)) if sd == 1 else (V(-w, sole, z0), V(-w, sole, zs), V(-w * .96, top, zs), V(-w * .96, top, z0 + .06))
        wins = [rect(.50 + i * (L - .95) / 3, 1.28, .50 + i * (L - .95) / 3 + .72, 2.02) for i in range(3)]
        wins = wins if sd == -1 else [[(L - u, v) for u, v in q][::-1] for q in wins]
        wall(M, quad, wins, 'cabin', 'cabin_in', trim=STEEL, r=.08)
    W = 2 * w
    wall(M, (V(w, sole, z0), V(-w, sole, z0), V(-w * .96, top, z0 + .06), V(w * .96, top, z0 + .06)),
         [('open', rect(W * .52, .05, W * .52 + .8, 1.98)), rect(.35, 1.28, W * .44, 2.02), rect(W * .80, 1.28, W - .2, 2.02)], 'cabin', 'cabin_in', trim=STEEL, r=.08)
    M.box((0, top + .02, (z0 + zs) / 2), (2 * w * .97, .06, L), 'cabin', bevel=.02)
    M.box((0, top + .055, (z0 + zs) / 2), (2 * w * .92, .012, L - .1), '#767b7c')
    M.poly([[V(-w, sole + .01, z0), V(w, sole + .01, z0), V(w, sole + .01, zs), V(-w, sole + .01, zs)]], 'sole', V(0, 1, 0))
    a, c = z0 + .12, zs + .1
    for y in (.30, .62, .98):
        M.tube([(w * .92, top + y, c), (w * .92, top + y, a), (-w * .92, top + y, a), (-w * .92, top + y, c)], .021, WHITE, 6)
    for x, z in [(sd * w * .92, lerp(a, c - .3, i / 3)) for sd in (1, -1) for i in range(4)] + [(-.6, a), (.6, a)]: M.tube([(x, top, z), (x, top + .98, z)], .021, WHITE, 6)
    M.box((w * .60, top + .36, a + .28), (.75, .66, .42), WHITE, bevel=.05); M.box((w * .60, top + .74, a + .24), (.85, .12, .50), WHITE, bevel=.04)
    M.box((-w * .5, top + .42, a + 1.35), (.85, .80, .42), WHITE, bevel=.05)
    # saloon benches: two pairs a side, seen through the windows and the open back
    for z in [z0 + .55 + .78 * i for i in range(4)]:
        for sd in (1, -1):
            M.box((sd * 1.18, sole + .42, z), (1.1, .05, .42), 'seat'); M.box((sd * 1.18, sole + .72, z - .20), (1.1, .5, .05), 'seat')
            for x in (.9, 1.45): b.seats.append([sd * x, sole + .45, z, 0, 0])
    # the low trunk ahead of the wheelhouse
    zt0, zt1, tw, tt = b.z(.68, 2), b.z(.80, 2), 1.55, 3.02
    pts = [(w, zs), (w, zt0 - .1), (tw, zt0 + .25), (tw * .93, zt1 - .28), (tw * .72, zt1), (-tw * .72, zt1), (-tw * .93, zt1 - .28), (-tw, zt0 + .25), (-w, zt0 - .1), (-w, zs)]
    T = lambda p, y=tt: V(p[0] * .97, y, p[1] - (.05 if p[1] > zt0 + .3 else 0))
    for i in range(9):
        p, q = pts[i], pts[i + 1]
        W_ = math.dist(p, q)
        wins = [rect(W_ * .36, 1.42, W_ * .36 + .50, 1.74)] if i in (2, 6) else []
        wall(M, (V(q[0], sole, q[1]), V(p[0], sole, p[1]), T(p), T(q)), wins, 'cabin', 'cabin_in', trim=STEEL, r=.05)
    M.poly([[T(p, tt - .002) for p in pts]], 'cabin', V(0, 1, 0))
    for sd in (1, -1): M.tube([(sd * .95, tt + .02, zt1 - .5), (sd * .95, tt + .22, zt1 - .42)], [.05, .10], WHITE, 8)
    # the wheelhouse
    ww, y0, h = 1.80, tt - .02, 4.24
    zw0, zw1 = zs - .05, b.z(.715, 2)
    pts = [(ww, zw0), (ww, zw1 - .18), (.72, zw1), (-.72, zw1), (-ww, zw1 - .18), (-ww, zw0)]
    T = lambda p: V(p[0] * .98, h, p[1] + (.20 if p[1] > zw0 + .1 else 0))
    for i in range(6):  # the front in three panes and hardly bowed, leaning out over the trunk
        p, q = pts[i], pts[(i + 1) % 6]
        W_, hh = math.dist(p, q), h - y0
        aft = [rect(1.02, .34, W_ - .12, hh - .13)]  # measured from the after end
        flip = lambda ws: [[(W_ - u, v) for u, v in w_][::-1] for w_ in ws]
        front = [rect(.14, .32, W_ - .06, hh - .12)]  # measured from her side
        back = [rect(.5, .42, W_ / 2 - .1, hh - .14), rect(W_ / 2 + .1, .42, W_ - .5, hh - .14)]
        wins = [aft, flip(front), [rect(.06, .32, W_ - .06, hh - .12)], front, flip(aft), back][i]
        wall(M, (V(q[0], y0, q[1]), V(p[0], y0, p[1]), T(p), T(q)), wins, 'cabin', 'cabin_in', trim=STEEL, r=.07)
    out = [(T(p).x, T(p).z) for p in pts]
    for sd in (1, -1):  # a varnished door each side, aft in the wheelhouse, from the deck up
        x = sd * (w + .012); zd = zw0 + .50
        M.box((x, (sole + 4.08) / 2 + .02, zd), (.05, 4.08 - sole, .86), '#4a201b', bevel=.01)
        M.box((x + sd * .018, 3.42, zd), (.03, .98, .54), STEEL, bevel=.01); M.box((x + sd * .026, 3.42, zd), (.03, .90, .46), 'glass')
        M.box((x + sd * .02, 1.95, zd), (.03, 1.3, .56), '#5a2a22', bevel=.01)
        for d in (-.52, .52): M.tube([(x + sd * .03, 2.35, zd + d), (x + sd * .08, 2.4, zd + d), (x + sd * .08, 3.15, zd + d), (x + sd * .03, 3.2, zd + d)], .015, STEEL, 5)
    # the wheelhouse roof: a deep white brow that slopes in to its top
    o = ring(grow(out, .20))
    lo = [V(x, h, z) for x, z in o]; cz = sum(p.z for p in lo) / len(lo)
    hi = [V(p.x * .90, h + .33, cz + (p.z - cz) * .90) for p in lo]
    M.grid([lo + lo[:1], hi + hi[:1]], 'roof', lambda p: p - V(0, h - .3, cz), False)
    M.poly([hi], 'roof', V(0, 1, 0)); M.poly([lo], 'cabin_in', V(0, -1, 0))
    zf, zt = max(p.z for p in lo), max(p.z for p in hi)
    def brow(words, size, mid, right, back):
        up = V(0, .33, 0) + back; flat_text(M, words, size, '#1f2226', SERIF, mid + V(right[2], 0, -right[0]) * -.012, right, up, 1.05)
    brow("VOYAGER OF ST MARTIN'S", .20, V(0, h + .165, (zf + zt) / 2), (1, 0, 0), V(0, 0, zt - zf))
    xs = max(p.x for p in lo); zm = (zw0 + zw1) / 2 - .1
    for sd in (1, -1): brow("ST MARTIN'S BOAT SERVICES", .155, V(sd * xs * .95, h + .165, zm), (0, 0, -sd), V(-sd * xs * .10, 0, 0))
    b.helm = [.45, y0 + .02 - .35, zw1 - 1.0, 0, 1]
    r = h + .33
    # varnished mast, radars, horn, lights
    zz = zm - .15
    M.sweep([[V(x, y, zz + d - (y - r) * .16) for x, d in ((.07, -.20 * k), (.07, .20 * k), (-.07, .20 * k), (-.07, -.20 * k))] for y, k in ((r, 1.25), (r + .5, 1), (r + 1.75, .55))], '#4a201b')
    M.box((0, r + 1.35, zz - .22), (1.5, .05, .09), '#4a201b'); M.tube([(0, r + 1.75, zz - .28), (0, r + 2.0, zz - .28)], .06, BLACK, 8)
    M.box((0, r + .98, zz + .28), (.10, .06, .55), STEEL); radar(M, (0, r + 1.12, zz + .48), .30)
    M.tube([(-.15, r, zz + .85), (-.15, r + .12, zz + .85), (-.15, r + .26, zz + .85)], [.12, .24, .20], WHITE, 12)
    M.box((-.15, r + .37, zz + .85), (1.25, .10, .14), WHITE, .35); M.box((-.15, r + .37, zz + .85), (1.15, .06, .15), '#4f9fc0', .35)
    M.tube([(-.75, r + .16, zz + .8), (-.75, r + .16, zz + 1.2)], [.05, .11], WHITE, 10)
    for sd, c_ in ((1, '#a3202a'), (-1, '#1f7a45')): M.box((sd * xs * .80, r + .08, zm + .25), (.26, .18, .40), BLACK, bevel=.03); M.box((sd * (xs * .80 + .10), r + .09, zm + .27), (.09, .10, .16), c_)
    for x in (.95, -.95): aerial(M, (x, r, zw0 + .1), 2.4, (x * .1, -.35))
    M.tube([(.55, r, zw0 + .5), (.55, r + .22, zw0 + .5), (.55, r + .27, zw0 + .42), (.55, r + .20, zw0 + .34)], .05, WHITE, 7)
    for sd in (1, -1): lifebuoy(M, (sd * (w * .92 + .06), top + .62, zs - .55), 'x', .31, base='#e0482a'); M.tube([(sd * (w + .02), top - .02, zs - .22), (sd * (w + .02), top + .28, zs - .22)], [.09, .05], '#e2bd2c', 8)
    # the liferaft on the stern rail, the davit in the bows, bollards, ensign
    M.box((-.5, H.sheer(0) + .30, b.z(0, 2) + .42), (1.55, .34, .60), WHITE, bevel=.08); M.box((-.5, H.sheer(0) + .30, b.z(0, 2) + .42), (1.60, .03, .64), '#d3d3cc')
    for x in (-1.0, 0): M.box((x, (sole + H.sheer(0) + .13) / 2, b.z(0, 2) + .42), (.08, H.sheer(0) + .13 - sole, .4), WHITE)
    zb = b.z(.965, 3); yb = H.sheer(.965)
    M.tube([(0, yb - .5, zb), (0, yb + .92, zb), (0, yb + 1.0, zb - .08), (0, yb + 1.0, zb - .85)], .035, WHITE, 7); M.tube([(0, yb + .55, zb), (0, yb + 1.0, zb - .5)], .022, WHITE, 6)
    for sd in (1, -1):
        for s in (.03, .22): post(M, (sd * (H.deck(s) - .10), H.sheer(s), b.z(s)), .16, .055, '#2a5fae')
        post(M, (sd * .35, H.sheer(.86) - .45, b.z(.86)), .55, .05, WHITE)
        H.text(M, "VOYAGER OF ST MARTIN'S", .845, 2.30, .18, '#e6e8ec', SERIF, sd, 1.08, lambda s: H.sheer(s) * .8)
    # her balloon fenders, as they hung that day, on the side she lies to the quay
    for s, r_, d in ((.775, .23, .52), (.74, .27, .62), (.71, .26, .95), (.60, .27, 1.25), (.55, .23, .50)): fender(M, H, s, 1, r_, '#e2483c', d)
    fender(M, H, .985, -1, .22, '#e2483c', .6)
    for sd in (1, -1): sausage(M, H, .01, sd, '#22262e', .45, .75, .19)
    flagstaff(b, x=.9, up=.05)
    return b


def firethorn():
    H = Hull(18.0, 5.6, .8, sheer=[(0, 1.75), (.25, 1.60), (.5, 1.62), (.7, 1.85), (.85, 2.15), (1, 2.60)],
             strake=[(0, 1.73), (.5, 1.60), (1, 2.58)], rake=1.1, foot=.7, transom=.1, form=K50)
    H.keel, H.stemhead = 1.3, .05
    b = Boat(H); M = b.M
    H.skin(M, boot=lambda s: .10 + .12 * s ** 2, n=50)
    fore, sole = .40, .55
    H.floor(M, .40, .975, 0, 'deck', .1, 18, .03, .55)
    H.inside(M, .40, .97, 1.2, th=.1)
    H.floor(M, 0, .02, 0, 'inside', .02, 2, 0, 0)
    H.bulkhead(M, .018, sole, H.sheer(0), 'inside', 1, .08)
    H.bulkhead(M, fore, sole, H.sheer(fore) - .5, 'cabin', -1, .1)
    well(b, .018, fore, sole, mid='slats')
    H.bar(M, 'rail', None, 0, .995, (.05, .10), inner=.2, transom=True)
    H.bar(M, 'hull', lambda s: .75 + .12 * s, .01, .72, (.10, .14), round_=True)
    H.bar(M, 'hull', lambda s: .87 + 3.4 * (s - .72), .72, .90, (.09, .12), round_=True, n=14)
    # low saloon forward, wheelhouse behind and above it
    z0, z1 = b.z(.56, 2), b.z(.85, 2)
    sw = lambda W, h: [rect(W * a, h * .5, W * (a + .11), h - .22) for a in (.05, .21, .37, .53, .69, .85)]
    out = grp_house(b, z0, z1, 1.7, 1.25, 2.95, front=2, lean=.2, side=sw, sill=.45, wf=1.2)
    slab(M, ring(grow(out, .05)), 2.95, 3.03, 'cabin', camber=.05, under='cabin_in')
    wz0, wz1 = b.z(.42, 2), b.z(.565, 2)
    out = grp_house(b, wz0, wz1, 1.6, 1.25, 3.75, front=5, lean=.12, sill=.74, wf=1.05)
    o = ring(grow(out, .16))
    slab(M, o, 3.75, 3.97, 'roof', camber=.05, under='cabin_in')
    flat_text(M, 'FIRETHORN  OF  BRYHER', .15, '#e8ecf0', SERIF, (0, 3.86, max(p[1] for p in o) + .015), (1, 0, 0), (0, 1, 0), 1.05)
    b.helm = [.4, 2.05, wz1 - .8, 0, 1]
    zm = (wz0 + wz1) / 2
    M.tube([(0, 4.0, zm), (0, 4.9, zm)], [.28, .14], WHITE, 12); M.tube([(0, 4.9, zm), (0, 5.0, zm)], .3, WHITE, 12); radar(M, (0, 5.12, zm), .28); M.tube([(0, 5.2, zm), (0, 5.8, zm)], .02, WHITE, 6)
    for x in (-1.0, 1.0): lifebuoy(M, (x, 4.12, zm + .3), 'y')
    for sd in (1, -1):
        M.tube([(sd * 1.0, 1.75, z1 + .2), (sd * 1.0, 2.75, z1 + .2), (sd * 1.0, 2.75, z1 - .3)], .035, WHITE, 6)
        H.text(M, 'FIRETHORN', .30, 1.32, .18, '#e8ecf0', SERIF, sd, 1.1, H.sheer)
    fenders(b, (.86,), .24, '#e8472f'); fenders(b, (.1,), .2, '#22305e', (1,)); pulpit(b, .88, .4, 3)
    for z in [z0 + .5 + .8 * i for i in range(5)]:
        for x in (-1.15, -.7, .7, 1.15): b.seats.append([x, 1.95, z, 0, 0])
    M.poly([[V(-1.6, 1.5, z0), V(1.6, 1.5, z0), V(1.4, 1.5, z1 - .3), V(-1.4, 1.5, z1 - .3)]], 'sole', V(0, 1, 0))
    flagstaff(b, x=.0, h=1.4, hoist=.65, fly=1.15)
    return b


# Colours by model file. Names the livery can repaint: hull, topstrake, boot, antifoul, strake, rail, deck, inside,
# seat, cabin, roof, wood, stem, transom.
BASE = dict(stem='#ece9e0', transom=None, antifoul='#6d2327', boot='#ece9e0', strake='#a3232a', rail='#2f6fb5', deck='#b9c4c6', inside='#c9d8da',
            seat='#c3ccca', sole='#8d8576', panel='#d9cda6', cabin='#efede6', cabin_in='#dfe0da', roof='#efede6', wood='#8a4f27', gap='#3a2c20', glass='#22303a')
BLUE1, PALE = '#2f7fc1', '#a9d3e6'
BUILDS = {
    'commodore': (commodore, dict(hull='#3f86bd', topstrake='#eeece4', boot='#eeece4', antifoul='#5a2a26', strake='#c5362c', rail='#3a3d45', stem='#b98b3e', deck='#7e848c', inside='#e4e0cc', seat='#8a5a3c', roof='#8f949a')),
    'enterprise': (enterprise, dict(hull='#e9e7df', topstrake='#e9e7df', boot='#27407a', antifoul='#27407a', strake='#27407a', rail='#27407a', deck='#9db4c4', inside='#d5dde0', seat='#c3ccca')),
    'guiding-star': (lambda: guiding_star(True), dict(hull='#2b86c9', topstrake='#f1efe8', strake='#b3262c', rail='#3a94d2', deck='#3a94d2', inside='#b07a3e', seat='#7fb7d8', antifoul='#5b2226', roof='#3a94d2', stem='#6f5a48', sole='#8d8576')),
    'guiding-star-1963': (lambda: guiding_star(False), dict(hull='#f0eee6', topstrake='#f0eee6', strake='#2b6fae', rail='#2b6fae', deck='#8fb4cc', inside='#cfdcdf', seat='#b79a72', antifoul='#5b2226', stem='#f0eee6')),
    'britannia': (lambda: britannia(True), dict(hull='#1d4fae', topstrake='#f1efe8', boot='#6d2327', strake='#a3232a', rail='#2467c0', deck='#2467c0', inside=PALE, seat='#c4cacc', stem='#1b1c20')),
    'britannia-1967': (lambda: britannia(False), dict(hull='#1d4fae', topstrake='#1d4fae', boot='#ece9e0', strake='#a3232a', rail='#1d4fae', deck='#7fa6c8', inside='#c9d8da', seat='#b79a72', stem='#1d4fae')),
    'surprise': (lambda: surprise(True), dict(hull='#7c1722', topstrake='#f0eee8', boot='#f0eee8', antifoul='#1f2f73', strake='#22305e', rail='#23559f', deck='#8cc3de', inside='#8cc8e4', seat='#5ea9d2', roof='#23559f', stem='#7c1722')),
    'surprise-1966': (lambda: surprise(False), dict(hull='#7c1722', topstrake='#f0eee8', boot='#f0eee8', antifoul='#1f2f73', strake='#22305e', rail='#23559f', deck='#8cc3de', inside='#8cc8e4', seat='#5ea9d2', roof='#f0eee8', stem='#7c1722')),
    'surprise-1990s': (lambda: surprise(False), dict(hull='#b01f2b', topstrake='#f0eee8', boot='#f0eee8', antifoul='#1f2f73', strake='#6fb4e0', rail='#3f8fd0', deck='#8cc3de', inside='#8cc8e4', seat='#5ea9d2', roof='#f0eee8', stem='#f0eee8')),
    'sea-king': (lambda: sea_king(True), dict(hull='#c01f27', topstrake='#f1efe8', boot='#f1efe8', antifoul='#22305e', strake='#1b1c20', rail='#5fa9dc', deck='#9fd0ec', inside='#b81f26', seat='#c3252c', panel='#e8d59c', stem='#f1efe8', transom='#c01f27')),
    'golden-spray': (lambda: golden_spray(True), dict(hull='#f1f0ea', topstrake='#f1f0ea', boot='#7a1f26', antifoul='#7a1f26', strake='#4aa6d8', rail='#4aa6d8', deck='#a8d8ea', inside='#d9eef2', seat='#a8d8ea', stem='#f1f0ea')),
    'golden-spray-1990s': (lambda: golden_spray(False), dict(hull='#8ecbe2', topstrake='#8ecbe2', boot='#7a1f26', antifoul='#7a1f26', strake='#b8d9e2', rail='#a86a58', deck='#a8d8ea', inside='#c4dfe6', seat='#a8c4cc', stem='#7a5a34')),
    'swordfish-ii': (swordfish_ii, dict(hull='#1f4aa8', topstrake='#f1efe8', boot='#f1efe8', antifoul='#5b2226', strake='#a3262b', rail='#a3262b', deck='#6fa3c8', inside='#a9cbd8', seat='#c3ccca', stem='#a3262b')),
    'buccaneer': (buccaneer, dict(hull='#8fd9bb', topstrake='#8fd9bb', boot='#a83330', antifoul='#a83330', strake='#eef0e6', rail='#eef0e6', deck='#c9ddd0', inside='#dfe9e0', seat='#c9bda2', stem='#eef0e6')),
    'kingsley-ii': (kingsley_ii, dict(hull='#efede5', topstrake='#efede5', boot='#2a55a0', antifoul='#2a55a0', strake='#a83a2c', rail='#3f7cc4', deck='#c9d3d8', inside='#cfdde2', seat='#8fc3e2', stem='#efede5')),
    'black-swan': (black_swan, dict(hull='#efe8d2', topstrake='#efe8d2', boot='#1f2a4d', antifoul='#1f2a4d', strake='#1f2a4d', rail='#1f2a4d', deck='#e0dac6', inside='#86bfe2', seat='#86bfe2', roof='#efe8d2', cabin='#efe8d2', stem='#efe8d2')),
    'nemo': (nemo, dict(hull='#ebe9e0', topstrake='#201f1e', boot='#3b4a44', antifoul='#3b4a44', strake='#b7472c', rail='#8a6a43', deck='#a08a66', inside='#6b4327', seat='#8a5a33', stem='#ebe9e0')),
    'gondolier': (gondolier, dict(hull='#5c7c92', topstrake='#1f2226', boot='#c4ccd0', antifoul='#3a2f2c', strake='#1f2226', rail='#8a6a43', deck='#a5794a', inside='#8a5a33', seat='#8a5a33', wood='#8f4a26', stem='#5c7c92')),
    'lily-of-laguna': (lily_of_laguna, dict(hull='#9c4a34', topstrake='#e9e7df', boot='#9c4a34', antifoul='#6d2327', strake='#e9e7df', rail='#a5895f', deck='#a5895f', inside='#e2e2da', seat='#a5895f', stem='#e9e7df')),
    'lily-of-laguna-1990s': (lily_of_laguna_1990s, dict(hull='#a5dcae', topstrake='#f1efe8', boot='#f1efe8', antifoul='#5b2226', strake='#a83a2c', rail='#f1efe8', deck='#cfd8d0', inside='#dfe6e0', seat='#c9bda2', roof='#f1efe8', stem='#f1efe8')),
    'voyager': (voyager, dict(hull='#17356f', topstrake='#17356f', boot='#e9e8e2', antifoul='#23252b', strake='#b5262c', rail='#5a2420', stem='#17356f', deck='#8f9a9c', inside='#e3e4df', seat='#5b2922', sole='#8b9294', cabin='#f0f0ec', roof='#f3f3f0')),
    'commodore-brown': (commodore_brown, dict(hull='#2f7fc4', topstrake='#f1efe8', boot='#2f7fc4', antifoul='#5b2226', strake='#c03a30', rail='#3a2720', wood='#6b3d26', deck='#a9b4b8', inside='#c9d3d2', seat='#b79a72', stem='#2f7fc4')),
    'pale-blue-launch': (pale_blue_launch, dict(hull='#6fbfe6', topstrake='#efece2', boot='#6fbfe6', antifoul='#4a2226', strake='#b8402f', rail='#26211f', deck='#c4c9c6', inside='#e6e2d6', seat='#b9b2a2', stem='#efece2')),
    'springfield': (springfield, dict(hull='#f1f2ee', topstrake='#f1f2ee', boot='#4a5560', antifoul='#4a5560', strake='#1f5a3c', rail='#2f8a58', deck='#dfe3dc', inside='#e6e8e0', seat='#c9bda2', roof='#f1f2ee', stem='#f1f2ee')),
    'southern-queen': (southern_queen, dict(hull='#2f5b3c', topstrake='#e9e7df', boot='#ece9e0', antifoul='#5b2226', strake='#e9e7df', rail='#a5895f', deck='#9d9a8c', inside='#d5d8d2', seat='#b79a72', stem='#2f5b3c')),
    'kingfisher': (kingfisher, dict(hull='#62a0d4', topstrake='#1f3a68', boot='#e9e7df', antifoul='#1c2c5c', rail='#1e2124', roof='#ee8a3a', deck='#e4e4de', inside='#ecebe5', seat='#dcdcd4', stem='#62a0d4', sole='#b4b2a8')),
    'sapphire': (sapphire, dict(hull='#1d1b5e', topstrake='#1d1b5e', boot='#e9e7df', antifoul='#7a1f26', strake='#1b1c20', rail='#a5683a', roof='#24246e', deck='#a6a7a2', inside='#dedad0', seat='#a89f90', stem='#1d1b5e', sole='#84807a')),
    'osprey': (osprey, dict(hull='#1b2360', topstrake='#e9e6da', boot='#3f8a6a', antifoul='#8fb8b4', rail='#3a2c26', roof='#262b74', deck='#c9c8c0', inside='#e6e2d6', seat='#d6d2c4', stem='#1b2360', sole='#a5a298')),
    'meridian': (meridian, dict(hull='#1f5a43', topstrake='#1f5a43', boot='#a9c4c0', antifoul='#8fb0b0', strake='#1b1c20', rail='#1b1c20', roof='#2c6b52', deck='#cfcec6', inside='#e6e2d6', seat='#d6d2c4', stem='#1f5a43', sole='#a5a298')),
    'seahorse': (seahorse, dict(hull='#cc1f25', topstrake='#f1efe8', boot='#f1efe8', antifoul='#22305e', strake='#22375e', rail='#22455f', deck='#c4cdd2', inside='#e6d58c', seat='#c9b98a', stem='#cc1f25', sole='#8d8a80')),
    'firethorn': (firethorn, dict(hull='#1f62b4', topstrake='#1f62b4', boot='#eceae2', antifoul='#eceae2', rail='#e6e6e0', roof='#1d5aa6', deck='#c9cbc8', inside='#5a3b2e', seat='#8d8a80', stem='#eceae2', sole='#8d8a80')),
}
