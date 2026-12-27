"""The first Scillonian (Ailsa, Troon, 1925, in service 1926). python3 scillonian_i.py [--render DIR views...]

There is no plan of her on line, so she is read from two photographs: a port bow view printed in The Engineer in 1956, and
J. Gibson's postcard of her port side leaving Scilly. In the postcard the horizon gives the camera's height and how much
nearer her stern is than her bow; put right for that, a point a fraction s of the way aft is at Z(s). Length 170.7 ft is
the registered one, stem to rudder post, so her counter is added to it. Both photographs are black and white: the colours
are read from their tones and from her successor's. Her hull under water, her starboard side and her deck fittings are estimates.
"""
from kit import *
from out import finish
from scillonian_ii import cowl, boat, full
from scillonian_iv import ensign

LOA = 54.5
Z = lambda s: LOA / 2 - LOA * s
UPPER = [(0, 3.8), (.06, 3.62), (.12, 3.45), (.2, 3.28), (.3, 3.1), (.42, 2.9), (.5, 2.82), (.6, 2.8), (.7, 2.84), (.8, 2.94), (.853, 3.0), (.95, 3.15)]


def build(detail=0):
    s = Ship('scillonian_i', detail)
    for n, c, r in (('hull', '#eeece4', .45), ('white', '#ebe9e1', .5), ('boot', '#23513b', .6), ('bottom', '#5f2820', .65), ('black', '#1c1c1d', .7), ('pine', '#a98458', .85),
                    ('teak', '#5e351d', .45), ('mast', '#8a5a2c', .5), ('buff', '#d2963f', .55), ('cowl_blue', '#2d62a8', .6), ('glass', '#20282b', .12), ('rail', '#e2e0d8', .5), ('wood', '#6b3d22', .5),
                    ('lettering', '#33302b', .5), ('trim', '#c9c7be', .5), ('cover', '#8b8a7c', .85), ('canvas', '#8f8b7e', .9), ('steel', '#75736d', .5), ('orange', '#e6e1d6', .6),
                    ('light_red', '#d02a20', .4), ('light_green', '#158a4a', .4), ('flag', '#c8102e', .8), ('flag_blue', '#12236b', .8), ('flag_white', '#f2f2f2', .8)):
        s.material(n, c, r, two_sided=n.startswith('flag'))
    up = pchip([Z(a) for a, _ in UPPER][::-1], [y for _, y in UPPER][::-1])

    # --- hull: straight stem, counter stern; the side stands to the upper deck, and drops to a bulwark for the last eighth ---
    L = lambda y, p: [(z, y, b) for z, b in p]
    keel = L(-2.6, [(-23.2, 0), (0, 0), (25.6, 0)])
    bilge = L(-2.5, [(-23.2, 0), (-20, .2), (-14, 1.0), (-8, 2.6), (0, 3.5), (8, 2.9), (15, 1.5), (22, .4), (25.8, 0)])
    mid = L(-1.7, [(-23.4, 0), (-23, .15), (-20, .6), (-16, 1.7), (-12, 2.9), (-8, 3.8), (0, 4.2), (8, 3.9), (15, 2.7), (20, 1.35), (24, .5), (26.6, 0)])
    low = L(-.8, [(-23.6, 0), (-23, .25), (-22, .6), (-19, 1.7), (-16, 2.9), (-12, 3.9), (-8, 4.3), (0, 4.35), (8, 4.2), (13, 3.6), (18, 2.35), (22, 1.15), (25, .42), (27.0, 0)])
    boot = L(.15, [(-25.3, 0), (-24.8, .4), (-23.5, 1.15), (-21.5, 2.15), (-19, 3.15), (-16, 3.95), (-12, 4.3), (0, 4.37), (8, 4.28), (13, 3.8), (18, 2.7), (22, 1.5), (25, .6), (27.15, 0)])
    knuckle = [(z, float(np.interp(z, [-27.3, -20, 0, 12, 20, 27.2], [1.02, .78, .6, .75, 1.1, 1.5])), b) for z, b in
               [(-27.2, 0), (-27.1, .45), (-26.8, .95), (-26, 1.75), (-24.5, 2.65), (-22, 3.5), (-18, 4.2), (-12, 4.37), (0, 4.37), (8, 4.31), (13, 3.98), (18, 3.1), (22, 2.0), (25, 1.02), (26.6, .32), (27.2, 0)]]
    cut = Z(.853)
    side = lambda z: float(up(z)) if z > cut else float(np.interp(z, [Z(1), Z(.93), cut - .45, cut - .44], [2.15, 1.98, 1.9, 1.9])) if z < cut - .45 else 1.9 + (float(up(cut)) - 1.9) * (z - cut + .45) / .45
    deck = [(z, side(z), b) for z, b in [(-27.25, 0), (-27.15, .5), (-26.8, 1.05), (-26, 1.9), (-24.5, 2.8), (-22, 3.62), (cut - 1.5, 4.0), (cut - .45, 4.1), (cut - .3, 4.11), (cut - .15, 4.12), (cut, 4.13), (-18, 4.23), (-15, 4.35), (-12, 4.37), (-5, 4.37), (0, 4.37), (8, 4.36),
                                                      (13, 4.18), (18, 3.65), (22, 2.8), (25, 1.72), (26.5, .82), (27.05, .35), (27.25, 0)]]
    n = [1, 2, 2, 2, 2, 5]
    s.hull([{'pts': keel, 'n': n[0], 'sharp': True}, {'pts': bilge, 'n': n[1]}, {'pts': mid, 'n': n[2]}, {'pts': low, 'n': n[3]}, {'pts': boot, 'n': n[4]}, {'pts': knuckle, 'n': n[5], 'sharp': True}, {'pts': deck}],
           nz=70 if detail else 130, bow=1.6, stern=1.5, transom=False, mats=lambda y, z, r: 'bottom' if r < 5 else 'boot' if r < 7 else 'hull')
    rim, kh = s.grid[-1], s.grid[sum(n[:5])]
    half = lambda z: float(np.interp(z, rim[:, 2], rim[:, 0]))
    rim_y = lambda z: float(np.interp(z, rim[:, 2], rim[:, 1]))
    s.box('bottom', -.08, .08, -2.5, .3, Z(.955) - 1.4, Z(.955)); s.box('bottom', -.1, .1, -2.6, -2.45, Z(.955) - .3, -22.6)
    s.tube('steel', (0, -1.35, -23.0), (0, -1.35, -24.0), .2, .12)
    for k in range(4):
        a = k * math.pi / 2 + .3
        c, d = math.cos(a), math.sin(a)
        v = [(c * .1 - d * .16, d * .1 + c * .16, .08), (c * .1 + d * .16, d * .1 - c * .16, -.08), (c * 1.1 + d * .35, d * 1.1 - c * .35, -.12), (c * 1.1 - d * .35, d * 1.1 + c * .35, .12)]
        s.add('steel', [(x, y - 1.35, z - 23.8) for x, y, z in v], [(0, 1, 2, 3), (3, 2, 1, 0)])

    # --- upper deck, its bulwarks and the open well under its after end -------------------------------------------------------
    zz = [cut] + [z for z in rim[:, 2] if cut + .02 < z < 27.24]
    for a, b in zip(zz[:-1], zz[1:]):
        s.poly('pine', [(half(a), up(a), a), (-half(a), up(a), a), (-half(b), up(b), b), (half(b), up(b), b)])
    def bulwark(z0, z1, h, mat='hull', out=0):
        z_ = [z0] + [z for z in rim[:, 2] if z0 + .1 < z < z1 - .1] + [z1]
        for sd in (1, -1):
            sec = []
            for z in z_:
                w, y, i = half(z), rim_y(z), min(half(z), .1)
                b = .1 if z > 26.4 else 0
                sec.append([(w, y, z), (w + out * min(1, w), y + h(z), z), (w + out * min(1, w) - i, y + h(z), z - b), (w - i, y, z - b)])
            for a, b in zip(sec[:-1], sec[1:]):
                for k in range(3):
                    s.add('wood' if k == 1 else mat if k == 0 else 'white', [(sd * x, y, z) for x, y, z in (a[k], b[k], b[k + 1], a[k + 1])], [(3, 2, 1, 0) if sd > 0 else (0, 1, 2, 3)], k != 1)
            for e, flip in ((sec[0], sd > 0), (sec[-1], sd < 0)):
                q = [(sd * x, y, z) for x, y, z in e]
                s.poly('hull', q[::-1] if flip else q)
    bulwark(Z(.122), float(rim[-1][2]), lambda z: 1.0 + .1 * max(0, (z - 22) / 5), out=.05)
    bulwark(Z(.37), Z(.255), lambda z: 1.0)
    well = [z for z in rim[:, 2] if -27.1 < z < cut - .02] + [cut]
    low_half = lambda z: float(np.interp(z, kh[:, 2], kh[:, 0]))  # the counter tucks in below, so the deck in it is narrower
    MAIN = lambda z: float(np.interp(z, [-27, cut], [1.12, .98]))
    for a, b in zip(well[:-1], well[1:]):
        i, j = lambda z: max(0, half(z) - .1), lambda z: max(0, min(half(z), low_half(z)) - .1)
        s.poly('pine', [(j(a), MAIN(a), a), (-j(a), MAIN(a), a), (-j(b), MAIN(b), b), (j(b), MAIN(b), b)])
        for sd in (1, -1):
            q = [(sd * j(a), MAIN(a), a), (sd * j(b), MAIN(b), b), (sd * i(b), rim_y(b), b), (sd * i(a), rim_y(a), a)]
            s.poly('white', q if sd > 0 else q[::-1])
            q = [(sd * i(a), rim_y(a), a), (sd * i(b), rim_y(b), b), (sd * half(b), rim_y(b), b), (sd * half(a), rim_y(a), a)]
            s.poly('wood', q if sd > 0 else q[::-1])
    s.box('white', -half(cut) + .05, half(cut) - .05, 1.0, float(up(cut)) - .1, cut, cut + .1)
    s.box('white', -1.6, 1.6, MAIN(-23), up(-22) - .1, Z(.915), cut)  # the way down to the after saloon
    end = [(4.0, cut + .02), (3.86, Z(.875)), (3.62, Z(.9)), (3.3, Z(.92)), (2.8, Z(.936)), (1.9, Z(.949)), (0, Z(.955))]
    for (x0, z0), (x1, z1) in zip(end[:-1], end[1:]):  # the deck carried on over the well
        for sd in (1, -1):
            y0, y1 = float(up(z0)), float(up(z1))
            v = [(sd * x0, y0, z0), (sd * x1, y1, z1), (0, y1, z1), (0, y0, z0)]
            s.poly('pine', v if sd > 0 else v[::-1])
            w = [(x, y - .16, z) for x, y, z in v]
            s.poly('white', w[::-1] if sd > 0 else w)
            e = [w[0], w[1], v[1], v[0]]
            s.poly('teak', e if sd > 0 else e[::-1])

    # --- the bridge: a teak house on the upper deck, a boarded dodger round the bridge over it, and a long wheelhouse ---------
    H, y0 = 2.55, 2.85
    BR = 5.4
    s.prism('teak', full([(0, Z(.262)), (1.6, Z(.2635)), (2.3, Z(.267)), (H, Z(.273)), (H, Z(.452))]), y0, BR - .1)
    bridge = [(0, Z(.2585)), (1.9, Z(.26)), (2.7, Z(.264)), (2.95, Z(.272)), (2.95, Z(.306))]
    s.slab('white', full([*bridge[:4], (2.95, Z(.455))]), BR - .12, BR, 'pine')
    for sd in (1, -1):
        for a, b in zip(bridge[:-1], bridge[1:]):
            o = [(sd * a[0], a[1]), (sd * b[0], b[1])]; c = [(sd * max(0, a[0] - .07), a[1] - (.07 if a[0] < 2.9 else 0)), (sd * (b[0] - .07), b[1] - (.07 if b[0] < 2.9 else 0))]
            f = lambda p, y: [(p[0][0], y[0], p[0][1]), (p[1][0], y[0], p[1][1]), (p[1][0], y[1], p[1][1]), (p[0][0], y[1], p[0][1])]
            q = f(o, (BR - .12, 6.5)); s.poly('teak', q if sd > 0 else q[::-1])
            q = f(c, (BR, 6.5)); s.poly('teak', q[::-1] if sd > 0 else q)
            q = [(o[0][0], 6.5, o[0][1]), (o[1][0], 6.5, o[1][1]), (c[1][0], 6.5, c[1][1]), (c[0][0], 6.5, c[0][1])]; s.poly('wood', q if sd > 0 else q[::-1])
        s.box('light_red' if sd > 0 else 'light_green', sd * 2.96, sd * 3.1, 5.95, 6.25, Z(.29), Z(.283))
        s.box('teak', sd * 2.86, sd * 2.955, BR - .12, 6.5, Z(.3065), Z(.306) + .02)
        s.rail([(sd * 2.88, BR, Z(.306)), (sd * 2.88, BR, Z(.453)), (0, BR, Z(.453))], 1.0, 3)
        s.stairs((sd * 3.2, float(up(Z(.4))), Z(.445)), (sd * 3.2, BR, Z(.405)), .6, n=9)
    W = 1.75
    s.prism('teak', full([(0, Z(.3035)), (1.3, Z(.3045)), (W, Z(.309)), (W, Z(.434))]), BR, 7.5)
    s.slab('white', full([(0, Z(.301)), (1.4, Z(.302)), (W + .15, Z(.307)), (W + .15, Z(.436))]), 7.5, 7.6)
    s.rail([(-W, 7.6, Z(.42)), (-W, 7.6, Z(.31)), (W, 7.6, Z(.31)), (W, 7.6, Z(.42))], .8, 1, 1.6)
    s.tube('teak', (0, 7.6, Z(.325)), (0, 8.5, Z(.325)), .16, .13, 8); s.ball('steel', (0, 8.55, Z(.325)), .19, 8, 5)

    # --- funnel and the casing round it -------------------------------------------------------------------------------------
    fz = Z(.486)
    s.box('white', -1.9, 1.9, y0 - .1, 4.35, Z(.54), Z(.452)); s.box('canvas', -1.95, 1.95, 4.35, 4.42, Z(.541), Z(.4515))
    rake = lambda y: fz - (y - 4.3) * .035
    s.tube('buff', (0, 4.4, rake(4.4)), (0, 9.95, rake(9.95)), .95, .97, 14 if detail else 28)
    s.tube('buff', (0, 9.75, rake(9.75)), (0, 10.2, rake(10.2)), 1.0, 1.1, 14 if detail else 28)
    s.tube('black', (0, 10.15, rake(10.2)), (0, 10.215, rake(10.2)), .92, .92, 14 if detail else 28)
    s.tube('trim', (0, 4.4, fz + 1.12), (0, 9.1, rake(9.1) + 1.12), .06, n=6); s.tube('steel', (0, 8.9, rake(9) + 1.2), (0, 9.35, rake(9) + 1.2), .1, n=8)
    s.tube('steel', (0, 4.4, fz - 1.15), (0, 10.1, rake(10.1) - 1.18), .08, n=6)
    s.tube('black', (0, 7.45, rake(7.5) - 1.0), (0, 7.45, rake(7.5) - 1.4), .22, .3, 10)

    # --- openings in her side, ports and marks -------------------------------------------------------------------------------
    s.freeze('hull', 'white', 'teak')
    for sd in (1, -1):
        for a, b, round_ in ((.235, .513, .5), (.698, .848, .0)):
            z1, z0 = Z(a), Z(b)
            top = [(z, float(up(z)) - .12) for z in np.linspace(z0, z1, 14)]
            bot = lambda z: float(np.interp(z, [Z(.86), Z(.7), Z(.5), Z(.235)], [1.9, 1.9, 1.92, 2.05]))
            for (za, ya), (zb, yb) in zip(top[:-1], top[1:]):
                la, lb = bot(za), bot(zb)
                if zb == top[-1][0] or za == top[0][0]:  # the ends are cut off at the lower corner
                    e = za == top[0][0]
                    if e and not round_: pts = [(za, la), (zb, lb), (zb, yb), (za, ya)]
                    else: pts = [(za, ya - .1), (zb - .1, lb), (zb, lb), (zb, yb), (za, ya)] if e else [(za, la), (za + .1, la), (zb, yb - .1), (zb, yb), (za, ya)]
                else:
                    pts = [(za, la), (zb, lb), (zb, yb), (za, ya)]
                s.patch('glass', sd, pts, .03)
            for z in np.linspace(z0, z1, 7 if round_ else 6)[1:-1]:
                p, q = s.on(sd, z, bot(z), .05), s.on(sd, z, float(up(z)) - .1, .05)
                s.beam('hull', p, q, .1, .09)
        for a in (.53, .568, .61, .646, .684):
            z = Z(a)
            s.outline('trim', sd, circle(z, 2.3, .17, 10), .05); s.patch('glass', sd, circle(z, 2.3, .13, 10), .025)
        for a in (.052, .066, .080, .094, .107):
            s.patch('glass', sd, circle(Z(a), float(up(Z(a))) - .5, .12, 8), .03)
        s.text('lettering', 'SCILLONIAN', sd, Z(.075), 2.72, .27, FONT, .03, slant=0, width=1.5, rise=.02)
        for a in (.145, .187):  # clamps down each side of the cargo door
            for y in (1.55, 1.95, 2.35, 2.75):
                s.patch('black', sd, circle(Z(a), y, .06, 6), .04)
        s.outline('trim', sd, [(Z(.187) + .15, 1.35), (Z(.145) - .15, 1.35), (Z(.145) - .15, 3.0), (Z(.187) + .15, 3.0)], .03)
        s.patch('black', sd, rounded(Z(.034), 4.3, .75, .36, .16), .03, .3)
        s.outline('trim', sd, rounded(Z(.034), 4.3, .82, .42, .18), .07)
        a, b = s.on(sd, Z(.032), 2.95, .12), s.on(sd, Z(.03), 2.2, .2)
        s.beam('black', a, b, .2)
        for dz in (-.5, .5):
            s.beam('black', b, s.on(sd, Z(.03) + dz, 2.65, .34), .3, .18)
        for a in (.558, .605, .776, .805):  # upright rubbing pieces from the deck to the strake
            pts = [s.on(sd, Z(a), y, .06) for y in (float(up(Z(a))) - .05, 1.7, .65)]
            for p, q in zip(pts[:-1], pts[1:]):
                s.beam('black', p, q, .13, .14)
        # houses
        for a, w in ((.29, .5), (.32, .5), (.35, .5), (.385, .5), (.425, .5)):
            s.window(sd, Z(a), 4.5, w, .5, .03, .05, frame_mat='wood')
        for a, w in ((.32, .6), (.34, .6), (.39, .45), (.415, .45)):
            s.window(sd, Z(a), 6.95, w, .55, .03, .04, frame_mat='wood')
        s.window(sd, Z(.275), 4.5, .4, .5, .03, .05, frame_mat='wood')
    s.end = Z(.2)
    for x in (-1.7, -.6, .6, 1.7):
        s.window(1, x, 4.5, .55, .55, .03, .05, frame_mat='wood', axis='z', step=.3)
    s.end = Z(.29)
    for x in (-1.3, -.65, 0, .65, 1.3):
        s.window(1, x, 7.0, .5, .6, .03, .04, frame_mat='wood', axis='z', step=.3)
    s.end = -60
    s.text('lettering', 'SCILLONIAN', -1, 0, 1.75, .24, axis='z', lift=.05); s.text('lettering', 'SCILLY', -1, 0, 1.42, .24, axis='z', lift=.05)
    s.end = Z(.93)
    for x in (-.8, .8):
        s.patch('teak', -1, [(x - .33, 1.1), (x + .33, 1.1), (x + .33, 2.78), (x - .33, 2.78)], .03, 2, 'z')
    s.end = None

    # --- rubbing strakes -----------------------------------------------------------------------------------------------------------
    def strake(z0, z1, y, out=.17, h=.2):
        z_ = [z for z in kh[:, 2] if z0 <= z <= z1][:: 2 if detail else 1]
        rows = []
        for z in z_:
            p = s.on(1, z, y(z), 0); a, b = s.on(1, max(z - .2, -27.15), y(z), 0), s.on(1, min(z + .2, 27.15), y(z), 0)
            d = Vector((b.z - a.z, 0, a.x - b.x)).normalized()
            rows.append([p + d * u + Vector((0, v, 0)) for u, v in ((-.1, h * .55), (out, h * .35), (out, -h * .45), (-.1, -h * .7))])
        for sd in (1, -1):
            for a, b in zip(rows[:-1], rows[1:]):
                for k in range(3):
                    s.add('black', [(sd * v.x, v.y, v.z) for v in (a[k], b[k], b[k + 1], a[k + 1])], [(0, 1, 2, 3) if sd > 0 else (3, 2, 1, 0)])
            for r, flip in ((rows[0], sd < 0), (rows[-1], sd > 0)):
                q = [(sd * v.x, v.y, v.z) for v in r]
                s.poly('black', q[::-1] if flip else q)
    strake(-27.05, Z(.085), lambda z: float(np.interp(z, [-27.2, -20, 0, 12, Z(.085)], [1.05, .8, .62, .8, 1.25])))
    strake(Z(.142), 27.0, lambda z: float(up(z)) - .12)

    # --- masts, rigging, flags -----------------------------------------------------------------------------------------------------
    fm, mm = Z(.157), Z(.74)
    deck_ = lambda z: float(up(z))
    s.tube('mast', (0, deck_(fm), fm), (0, 12.8, fm - .3), .24, .19, 12); s.tube('mast', (0, 12.6, fm - .3), (0, 19.4, fm - .45), .13, .06, 8)
    s.beam('mast', (-1.25, 17.3, fm - .4), (1.25, 17.3, fm - .4), .09); s.box('mast', -.5, .5, 12.6, 12.75, fm - .7, fm + .1)
    s.tube('mast', (0, deck_(mm), mm), (0, 12.4, mm - .55), .21, .16, 12); s.tube('mast', (0, 12.2, mm - .54), (0, 18.8, mm - .9), .12, .05, 8)
    s.box('black', -.12, .12, 17.0, 17.25, mm - .75, mm - .55)
    s.tube('mast', (0, 4.75, fm - .3), (0, 4.95, Z(.257)), .12, .1, 8)  # the derrick, stowed
    s.box('steel', -.18, .18, 4.55, 4.9, fm - .45, fm - .15); s.box('white', -.1, .1, deck_(Z(.25)), 4.85, Z(.252), Z(.249))
    if not detail:
        st = [((0, 12.7, fm - .3), (0, 4.95, 27.0)), ((0, 19.2, fm - .45), (0, 18.6, mm - .9)), ((0, 12.3, mm - .55), (0, 7.6, Z(.43))), ((0, 18.4, mm - .85), (0, 5.05, Z(.985)))]
        for sd in (1, -1):
            for dz in (-1.5, -.5, .5):
                st += [((sd * .15, 12.7, fm - .3), (sd * (half(fm + dz) - .05), deck_(fm + dz) + (1 if fm + dz > Z(.122) else .1), fm + dz)), ((sd * .15, 12.3, mm - .55), (sd * (half(mm + dz * 1.6) - .05), deck_(mm) + .1, mm + dz * 1.6))]
            for k in range(1, 12):  # ratlines up the fore shrouds
                t = k / 14
                p, q = [Vector((sd * (half(fm + dz) - .05), deck_(fm + dz) + .1, fm + dz)).lerp(Vector((sd * .15, 12.7, fm - .3)), t) for dz in (-1.5, .5)]
                s._bar('black', p, q, .02)
        for a, b in st:
            s._bar('black', Vector(a), Vector(b), .024)
    f0 = Vector((0, 18.75, mm - .92))
    p = lambda u, v: f0 + Vector((.12 * math.sin(u * 5) * u, -.9 * v - .2 * u, -1.4 * u))
    for i, j in ((i, j) for i in range(5) for j in range(3)):
        us, vs = (0, .22, .43, .57, .78, 1), (0, .42, .58, 1)
        s.add('flag_white' if i == 2 or j == 1 else 'flag_blue', [p(us[i], vs[j]), p(us[i + 1], vs[j]), p(us[i + 1], vs[j + 1]), p(us[i], vs[j + 1])], [(0, 1, 2, 3)], True)
    s.tube('wood', (0, 1.2, Z(.98)), (0, 5.1, Z(.99)), .05, .035, 6); ensign(s, (0, 5.0, Z(.99)), (0, 4.0, Z(.9875)), 1.7)
    s.tube('mast', (0, 3.75, Z(.012)), (0, 6.7, Z(.01)), .045, .03, 6)

    # --- boats under round-headed davits, two a side ---------------------------------------------------------------------------------
    for sd in (1, -1):
        for a, b in ((.563, .700), (.722, .848), (.878, .94)):  # the last is a dinghy
            zc, long = Z((a + b) / 2), LOA * (b - a) - .3
            y = deck_(zc) + .62
            x = 3.05 if a < .8 else 2.2
            boat(s, sd * x, y, zc, min(long, 7.2), detail, 1 if a < .8 else .62)
            for dz in (-long * .26, long * .26):
                s.box('white', sd * x - .4, sd * x + .4, y - .62, y + .2, zc + dz - .06, zc + dz + .06)
            for z in (zc - long * .42, zc + long * .42):
                pts = [(x + u, deck_(z) + v) for u, v in ((.9, -.1), (.9, 1.7), (.8, 2.35), (.5, 2.75), (.1, 2.85))]
                for (xa, ya), (xb, yb) in zip(pts[:-1], pts[1:]):
                    s.tube('white', (sd * xa, ya, z), (sd * xb, yb, z), .085, n=8)
                s._bar('black', Vector((sd * (x + .1), deck_(z) + 2.8, z)), Vector((sd * (x + .1), y + 1.25, z)), .05)

    # --- rails, awning stanchions and deck fittings ------------------------------------------------------------------------------------
    def fence(z0, z1, k, h=1.02):
        z_ = np.linspace(z0, z1, k + 1)
        for sd in (1, -1):
            for u, v in zip(z_[:-1], z_[1:]):
                P = lambda z, t: Vector((sd * (half(z) - .07 if z >= cut else np.interp(-z, [-e[1] for e in end], [e[0] for e in end]) - .07), deck_(z) + h * t, z))
                s._bar('wood', P(u, 1), P(v, 1), .08); s._bar('rail', P(u, 0), P(u, 1), .05)
                for t in (.5,) if detail else (.25, .5, .75):
                    s._bar('rail', P(u, t), P(v, t), .03)
                if v == z_[-1]:
                    s._bar('rail', P(v, 0), P(v, 1), .05)
    fence(Z(.255), Z(.122), 5); fence(Z(.93), Z(.37), 21)
    s.rail([(x, deck_(z), z) for x, z in [(3.0, Z(.93)), (1.85, Z(.946)), (0, Z(.952)), (-1.85, Z(.946)), (-3.0, Z(.93))]], 1.02, 3)
    for sd in (1, -1):
        for a in (.875, .9, .92, .936):
            z = Z(a); x = float(np.interp(-z, [-e[1] for e in end], [e[0] for e in end])) - .1
            s.beam('white', (sd * x, MAIN(z), z), (sd * x, deck_(z) - .1, z), .08)
        for a in (.42, .55, .86, .2):
            s.ring('orange', (sd * (half(Z(a)) - .16 if a < .85 else sd * 3.75), deck_(Z(a)) + .6, Z(a)), .34, .07) if a < .85 else None
        for a, x in ((.06, 1.5), (.115, 2.6), (.24, 3.7)):
            s.bitts(sd * x, deck_(Z(a)), Z(a), s=.75)
        s.bitts(sd * 1.9, MAIN(-24.8), -24.8, s=.75)
        cowl(s, sd * 1.5, deck_(Z(.092)), Z(.092), 1.75, .26)
        cowl(s, sd * 1.35, 4.4, Z(.532), 1.75, .36)
        for a, b in ((.57, .6), (.61, .64), (.65, .68)):  # slatted seats down the middle
            x, y = sd * .9, deck_(Z(a))
            s.box('wood', x - .3, x + .3, y + .38, y + .45, Z(b), Z(a)); s.box('wood', x - .32 * sd - .03, x - .32 * sd + .03, y + .45, y + .9, Z(b), Z(a))
            for z in (Z(b) + .15, Z(a) - .15):
                s.box('wood', x - .28, x + .28, y, y + .38, z - .03, z + .03)
        z_ = np.linspace(Z(.975), Z(.88), 6)
        for u, v in zip(z_[:-1], z_[1:]):
            s.prism('wood', [(sd * (half(u) - .15), u), (sd * (half(v) - .15), v), (sd * (half(v) - .6), v), (sd * (half(u) - .6), u)], MAIN(-24), MAIN(-24) + .45, 'wood')
    s.box('white', -1.6, 1.6, 3.0, 3.95, Z(.248), Z(.185)); s.box('canvas', -1.68, 1.68, 3.95, 4.03, Z(.249), Z(.184))  # fore hatch
    y = deck_(Z(.055))
    s.box('black', -.6, .6, y, y + .45, Z(.066), Z(.046)); s.tube('black', (-1.1, y + .65, Z(.055)), (1.1, y + .65, Z(.055)), .2, n=10)
    for x in (-.6, .6):
        s.tube('black', (x - .17, y + .65, Z(.055)), (x + .17, y + .65, Z(.055)), .36, n=12)
    y = deck_(Z(.78))
    s.plate('teak', [(Z(.8), y), (Z(.76), y), (Z(.76), y + .8), (Z(.78), y + 1.1), (Z(.8), y + .8)], -.9, .9)  # skylight to the saloon
    cowl(s, .0, deck_(Z(.715)), Z(.715), 2.1, .3); cowl(s, 1.0, deck_(Z(.83)), Z(.83), 2.0, .28); cowl(s, -1.0, deck_(Z(.83)), Z(.83), 2.0, .28)
    return s


if __name__ == '__main__':
    finish(build, 'scillonian-i')
