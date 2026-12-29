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
    'guiding-star-1963': (lambda: guiding_star(False), dict(hull='#f0eee6', topstrake='#f0eee6', strake='#2b6fae', rail='#2b6fae', deck='#8fb4cc', inside='#cfdcdf', seat='#b79a72', antifoul='#5b2226', stem='#f0eee6')),
    'surprise': (lambda: surprise(True), dict(hull='#7c1722', topstrake='#f0eee8', boot='#f0eee8', antifoul='#1f2f73', strake='#22305e', rail='#23559f', deck='#8cc3de', inside='#8cc8e4', seat='#5ea9d2', roof='#23559f', stem='#7c1722')),
    'surprise-1966': (lambda: surprise(False), dict(hull='#7c1722', topstrake='#f0eee8', boot='#f0eee8', antifoul='#1f2f73', strake='#22305e', rail='#23559f', deck='#8cc3de', inside='#8cc8e4', seat='#5ea9d2', roof='#f0eee8', stem='#7c1722')),
    'surprise-1990s': (lambda: surprise(False), dict(hull='#b01f2b', topstrake='#f0eee8', boot='#f0eee8', antifoul='#1f2f73', strake='#6fb4e0', rail='#3f8fd0', deck='#8cc3de', inside='#8cc8e4', seat='#5ea9d2', roof='#f0eee8', stem='#f0eee8')),
    'golden-spray-1990s': (lambda: golden_spray(False), dict(hull='#8ecbe2', topstrake='#8ecbe2', boot='#7a1f26', antifoul='#7a1f26', strake='#b8d9e2', rail='#a86a58', deck='#a8d8ea', inside='#c4dfe6', seat='#a8c4cc', stem='#7a5a34')),
    'swordfish-ii': (swordfish_ii, dict(hull='#1f4aa8', topstrake='#f1efe8', boot='#f1efe8', antifoul='#5b2226', strake='#a3262b', rail='#a3262b', deck='#6fa3c8', inside='#a9cbd8', seat='#c3ccca', stem='#a3262b')),
    'buccaneer': (buccaneer, dict(hull='#8fd9bb', topstrake='#8fd9bb', boot='#a83330', antifoul='#a83330', strake='#eef0e6', rail='#eef0e6', deck='#c9ddd0', inside='#dfe9e0', seat='#c9bda2', stem='#eef0e6')),
    'kingsley-ii': (kingsley_ii, dict(hull='#efede5', topstrake='#efede5', boot='#2a55a0', antifoul='#2a55a0', strake='#a83a2c', rail='#3f7cc4', deck='#c9d3d8', inside='#cfdde2', seat='#8fc3e2', stem='#efede5')),
    'black-swan': (black_swan, dict(hull='#efe8d2', topstrake='#efe8d2', boot='#1f2a4d', antifoul='#1f2a4d', strake='#1f2a4d', rail='#1f2a4d', deck='#e0dac6', inside='#86bfe2', seat='#86bfe2', roof='#efe8d2', cabin='#efe8d2', stem='#efe8d2')),
    'nemo': (nemo, dict(hull='#ebe9e0', topstrake='#201f1e', boot='#3b4a44', antifoul='#3b4a44', strake='#b7472c', rail='#8a6a43', deck='#a08a66', inside='#6b4327', seat='#8a5a33', stem='#ebe9e0')),
    'gondolier': (gondolier, dict(hull='#5c7c92', topstrake='#1f2226', boot='#c4ccd0', antifoul='#3a2f2c', strake='#1f2226', rail='#8a6a43', deck='#a5794a', inside='#8a5a33', seat='#8a5a33', wood='#8f4a26', stem='#5c7c92')),
    'lily-of-laguna': (lily_of_laguna, dict(hull='#9c4a34', topstrake='#e9e7df', boot='#9c4a34', antifoul='#6d2327', strake='#e9e7df', rail='#a5895f', deck='#a5895f', inside='#e2e2da', seat='#a5895f', stem='#e9e7df')),
    'lily-of-laguna-1990s': (lily_of_laguna_1990s, dict(hull='#a5dcae', topstrake='#f1efe8', boot='#f1efe8', antifoul='#5b2226', strake='#a83a2c', rail='#f1efe8', deck='#cfd8d0', inside='#dfe6e0', seat='#c9bda2', roof='#f1efe8', stem='#f1efe8')),
    'pale-blue-launch': (pale_blue_launch, dict(hull='#6fbfe6', topstrake='#efece2', boot='#6fbfe6', antifoul='#4a2226', strake='#b8402f', rail='#26211f', deck='#c4c9c6', inside='#e6e2d6', seat='#b9b2a2', stem='#efece2')),
    'springfield': (springfield, dict(hull='#f1f2ee', topstrake='#f1f2ee', boot='#4a5560', antifoul='#4a5560', strake='#1f5a3c', rail='#2f8a58', deck='#dfe3dc', inside='#e6e8e0', seat='#c9bda2', roof='#f1f2ee', stem='#f1f2ee')),
    'southern-queen': (southern_queen, dict(hull='#2f5b3c', topstrake='#e9e7df', boot='#ece9e0', antifoul='#5b2226', strake='#e9e7df', rail='#a5895f', deck='#9d9a8c', inside='#d5d8d2', seat='#b79a72', stem='#2f5b3c')),
    'firethorn': (firethorn, dict(hull='#1f62b4', topstrake='#1f62b4', boot='#eceae2', antifoul='#eceae2', rail='#e6e6e0', roof='#1d5aa6', deck='#c9cbc8', inside='#5a3b2e', seat='#8d8a80', stem='#eceae2', sole='#8d8a80')),
}
