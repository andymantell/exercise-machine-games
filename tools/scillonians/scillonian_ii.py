"""The second Scillonian (Thornycroft, Woolston, 1956). python3 scillonian_ii.py [--render DIR views...]

Measured off Ian R. Stair's scale drawing for Ship Plans, made with the company's help: a profile, deck plans, end views
and hull sections, at 27.52 pixels a metre. S(px, py) reads the profile, half(p) the deck plan. Colours are from the notes
printed with it and from colour postcards: white topsides, green boot topping, pine decks, light grey hatches with
green covers, buff masts, ventilators, funnel and name, cowls blue inside, varnished rails and window frames.
No drawing or photograph is in the model. Two dates: 1956 as built, and 1965 with the islands' crest and blue streaks on her bow.
"""
import sys

from kit import *
from out import finish
from scillonian_iii import crest
from scillonian_iv import ensign

K = 27.52
Z = lambda px: (px - 1064.5) / K
Y = lambda py: (1099 - py) / K
S = lambda px, py: (Z(px), Y(py))
SX = lambda x, px, py: (x, Y(py), Z(px))
DX = lambda y: (1370.5 - y) / 27.5   # half breadths on the promenade deck plan
BX = lambda y: (329 - y) / 27.5      # and on the bridge deck plan

ROOF, WING = Y(934), Y(904)  # the bridge deck, and the top of the bridge front


def build(detail=0, era=1956):
    s = Ship('scillonian_ii', detail)
    for n, c, r in (('hull', '#f1efe8', .4), ('white', '#efede6', .45), ('boot', '#1f6b45', .55), ('bottom', '#6e2a22', .6), ('black', '#1d1d1e', .65),
                    ('pine', '#b48a5c', .8), ('deck_grey', '#a9adaa', .8), ('deck_green', '#3c6e4c', .8), ('glass', '#27343a', .08), ('wood', '#6b3d22', .45),
                    ('rail', '#ecebe6', .45), ('buff', '#dc9a3c', .5), ('lettering', '#c98a35', .5), ('cowl_blue', '#2d62a8', .6), ('cover', '#4b7350', .8),
                    ('steel', '#75736d', .45), ('trim', '#cfcdc6', .5), ('light_red', '#d02a20', .4), ('light_green', '#158a4a', .4), ('orange', '#d9551f', .5),
                    ('soot', '#4a3524', .8), ('streak', '#2f5fa5', .5),
                    ('crest_edge', '#2a2320', .5), ('crest_sky', '#3f8fc9', .5), ('crest_gold', '#d8a92c', .5), ('crest_green', '#2e8f4e', .5), ('crest_blue', '#2458a8', .5), ('flag', '#c8102e', .8), ('flag_blue', '#12236b', .8), ('flag_white', '#f2f2f2', .8)):
        s.material(n, c, r, two_sided=n.startswith('flag'))

    # --- hull, through the drawing's eight sections ---------------------------------------------------------------------
    L = lambda pts: [(Z(px), Y(py), b) for px, py, b in pts]
    # stations 1 to 8 stand at 355, 542, 727, 1000, 1293, 1442, 1591 and 1727
    keel = L([(205, 1103, 0), (290, 1128, 0), (355, 1147, 0), (374, 1178, 0), (542, 1178, 0), (1000, 1178, 0), (1727, 1178, 0), (1790, 1177, 0)])
    deep = L([(205, 1102.6, 0), (290, 1127, .2), (355, 1145, .3), (542, 1165, 1.2), (727, 1169, 1.9), (1000, 1171, 3.4), (1293, 1171, 2.1), (1442, 1171, .6), (1591, 1171, .15), (1727, 1171, .06), (1818, 1170, 0)])
    mid = L([(204.5, 1102, 0), (240, 1112, .7), (290, 1124, .9), (355, 1140, .8), (542, 1152, 2.3), (727, 1153, 3.35), (1000, 1153, 4.42), (1293, 1153, 3.56), (1442, 1153, 1.93), (1591, 1153, 1.27), (1727, 1153, .4), (1850, 1153, 0)])
    low = L([(204, 1101, 0), (215, 1104, .6), (240, 1108, 1.05), (290, 1115, 1.6), (355, 1125, 1.5), (542, 1128, 3.35), (727, 1128, 4.25), (1000, 1128, 4.68), (1293, 1128, 4.36), (1442, 1128, 3.2), (1591, 1128, 2.2), (1727, 1128, .9), (1869, 1128, 0)])
    # painted about 0.35 m up at load draught: the postcards, with her lighter, show a clear band of green
    boot = L([(px, py - 5.5, b) for px, py, b in [(202, 1095, 0), (205, 1095, .55), (215, 1095, 1.0), (240, 1095.5, 1.5), (290, 1096, 2.05), (355, 1096, 2.55), (460, 1096, 3.6), (542, 1096, 4.2), (727, 1096, 4.63), (1000, 1096, 4.69), (1293, 1095, 4.65),
              (1442, 1094, 3.95), (1591, 1092.5, 2.97), (1700, 1091, 1.72), (1727, 1091, 1.42), (1800, 1090, .72), (1850, 1090, .26), (1884.5, 1089.5, 0)]])
    knuckle = L([(190, 1061, 0), (191, 1061, .45), (194, 1061, .95), (200, 1061.5, 1.45), (220, 1062, 1.98), (240, 1063, 2.44), (260, 1064, 2.8), (300, 1065.5, 3.35), (355, 1068, 3.78), (400, 1070, 4.05), (542, 1076, 4.43), (727, 1080, 4.65),
                 (1000, 1081, 4.69), (1293, 1075, 4.65), (1442, 1069, 4.2), (1591, 1062, 3.5), (1727, 1049, 2.55), (1835, 1029, 1.35), (1880, 1021, .62), (1904, 1017, 0)])
    deck = L([(206, 981, 0), (207, 981, .45), (210, 981, .85), (220, 982, 1.35), (240, 983, 2.0), (260, 984, 2.44), (300, 986, 3.0), (350, 989, 3.52), (400, 991, 3.87), (500, 995, 4.3), (600, 998, 4.46), (700, 999, 4.5), (1000, 1000, 4.53),
              (1240, 996, 4.53), (1400, 990, 4.5), (1500, 983.5, 4.42), (1591, 977, 4.15), (1680, 971, 3.65), (1727, 966, 3.27), (1780, 960, 2.75), (1830, 954, 2.1), (1880, 949, 1.28), (1908, 946.5, .7), (1922, 945.5, .36), (1929, 945, 0)])
    n = [1, 1, 2, 2, 2, 3]
    s.hull([{'pts': keel, 'n': n[0], 'sharp': True}, {'pts': deep, 'n': n[1]}, {'pts': mid, 'n': n[2]}, {'pts': low, 'n': n[3]}, {'pts': boot, 'n': n[4]}, {'pts': knuckle, 'n': n[5], 'sharp': True}, {'pts': deck}],
           nz=56 if detail else 110, bow=1.6, stern=1.7, transom=False, mats=lambda y, z, r: 'bottom' if r < 4 else 'boot' if r < 6 else 'hull')
    rim, kh = s.grid[-1], s.grid[sum(n[:5])]
    half = lambda z: float(np.interp(z, rim[:, 2], rim[:, 0]))
    deck_y = lambda z: float(np.interp(z, rim[:, 2], rim[:, 1]))
    dy = lambda px: deck_y(Z(px))
    for side in (1, -1):
        s.box('bottom', side * 1.5 - .1, side * 1.5 + .1, Y(1172), Y(1112), Z(224), Z(290))
        s.tube('bottom', (side * 1.5, Y(1150), Z(312)), (side * 1.5, Y(1150), Z(490)), .14, .2)
        for k in range(3):
            a = k * 2 * math.pi / 3
            c, d, m = math.cos(a), math.sin(a), (side * 1.5, Y(1149), Z(305))
            v = [(m[0] + c * .1 - d * .16, m[1] + d * .1 + c * .16, m[2] - .08), (m[0] + c * .1 + d * .16, m[1] + d * .1 - c * .16, m[2] + .08),
                 (m[0] + c * 1.0 + d * .35, m[1] + d * 1.0 - c * .35, m[2] + .12), (m[0] + c * 1.0 - d * .35, m[1] + d * 1.0 + c * .35, m[2] - .12)]
            s.add('steel', v, [(0, 1, 2, 3), (3, 2, 1, 0)])

    # --- bulwarks and deck ----------------------------------------------------------------------------------------------
    zs = [z for z in rim[:, 2] if z < Z(300)] + [Z(p) for p in (300, 304, 310, 318, 328)]
    top = pchip([Z(p) for p in (200, 300, 304, 310, 318, 328)], [Y(p) for p in (967, 971, 975, 980, 984, 986.4)])
    aft = [((half(z), deck_y(z), z), (max(0, half(z) - .03), float(top(z)), z + (.14 if z < Z(235) else 0)), (max(0, half(z) - .13), float(top(z)), z + (.24 if z < Z(235) else 0)),
            (max(0, half(z) - .13), deck_y(z), z + (.1 if z < Z(235) else 0))) for z in zs]
    ftop = pchip([Z(p) for p in (1432, 1442, 1452, 1460, 1467, 1600, 1720, 1880, 1939)], [Y(p) for p in (987, 983, 975, 966, 957, 947, 936, 921, 913)])
    th = L([(1432, 0, 4.5), (1500, 0, 4.53), (1560, 0, 4.45), (1620, 0, 4.27), (1680, 0, 4.0), (1727, 0, 3.62), (1780, 0, 3.12), (1830, 0, 2.5), (1880, 0, 1.64), (1910, 0, 1.0), (1930, 0, .46), (1939, 0, 0)])
    hf = pchip([p[0] for p in th], [p[2] for p in th])
    up = lambda z: Z(1432) + (Z(1939) - Z(1432)) * (z - Z(1432)) / (Z(1929) - Z(1432))
    fwd = []
    for z in [Z(p) for p in (1432, 1442, 1452, 1460, 1467)] + [z for z in rim[:, 2] if z > Z(1469)]:
        u, b = up(z), .12 if z > Z(1880) else 0
        fwd.append(((half(z), deck_y(z), z), (float(hf(u)), float(ftop(u)), u), (max(0, float(hf(u)) - .12), float(ftop(u)), u - b), (max(0, half(z) - .12), deck_y(z), z - b)))
    for rows in (aft, fwd):
        for side in (1, -1):
            for a, b in zip(rows[:-1], rows[1:]):
                for k in range(3):
                    s.add('wood' if k == 1 and rows is fwd else 'hull' if k == 0 else 'white', [(side * x, y, z) for x, y, z in (a[k], b[k], b[k + 1], a[k + 1])], [(3, 2, 1, 0) if side > 0 else (0, 1, 2, 3)], k != 1)
    zz = [z for z in rim[:, 2] if Z(207) < z < Z(1928)]
    for a, b in zip(zz[:-1], zz[1:]):  # pine, with the black waterway along each side
        w = lambda z: max(0, half(z) - .3)
        c = .06
        s.poly('pine', [(w(a), deck_y(a) + c, a), (-w(a), deck_y(a) + c, a), (-w(b), deck_y(b) + c, b), (w(b), deck_y(b) + c, b)])
        for side in (1, -1):
            q = [(side * half(a), deck_y(a), a), (side * w(a), deck_y(a) + c, a), (side * w(b), deck_y(b) + c, b), (side * half(b), deck_y(b), b)]
            s.poly('black', q if side > 0 else q[::-1])

    # --- the house on the promenade deck ------------------------------------------------------------------------------------
    H, base = DX(1296), Y(1001)
    fr = [(0, Z(1256)), (1.4, Z(1254.5)), (2.3, Z(1251)), (2.62, Z(1247)), (H, Z(1240)), (H, Z(688))]
    s.prism('white', full(fr), base, ROOF - .1)
    # bridge deck, carried out to the davits and the wings
    s.slab('white', [(H + .12, Z(664)), (H + .12, Z(1190)), (-H - .12, Z(1190)), (-H - .12, Z(664))], ROOF - .16, ROOF, 'deck_grey')
    WX = BX(199)
    wing = [(0, Z(1259)), (2.2, Z(1256)), (3.6, Z(1250)), (4.4, Z(1243)), (WX - .06, Z(1236)), (WX, Z(1228)), (WX, Z(1184))]
    s.slab('white', full(wing), ROOF - .16, ROOF, 'deck_grey')
    for side in (1, -1):  # the bridge front and wing sides, with a flared top edge
        for i, (a, b) in enumerate(zip(wing[:-1], wing[1:])):
            t = lambda p: Y(899) if p[1] > Z(1240) else WING
            f = lambda p, k: (side * (p[0] - k * min(1, p[0])), p[1] - (.09 if k else 0))
            q = [(f(a, 0), ROOF - .16, t(a)), (f(b, 0), ROOF - .16, t(b))]
            o = [(q[0][0][0], q[0][1], q[0][0][1]), (q[1][0][0], q[1][1], q[1][0][1]), (q[1][0][0], q[1][2], q[1][0][1]), (q[0][0][0], q[0][2], q[0][0][1])]
            c, d = f(a, .08), f(b, .08)
            s.add('white', o, [(0, 1, 2, 3) if side > 0 else (3, 2, 1, 0)], True)
            s.add('white', [(c[0], ROOF, c[1]), (d[0], ROOF, d[1]), (d[0], t(b), d[1]), (c[0], t(a), c[1])], [(3, 2, 1, 0) if side > 0 else (0, 1, 2, 3)], True)
            cap = [o[3], o[2], (d[0], t(b), d[1]), (c[0], t(a), c[1])]
            s.poly('wood', cap if side > 0 else cap[::-1])
        a = 'light_red' if side > 0 else 'light_green'
        s.box(a, side * (WX - .07), side * (WX + .02), Y(937), Y(907), Z(1184), Z(1217))
        s.box('white', side * WX, side * (WX + .22), Y(937), Y(905), Z(1184), Z(1187))
        s.beam('white', (side * (WX - .1), ROOF - .1, Z(1230)), (side * H, Y(955), Z(1230)), .1)
    # wheelhouse and the chart room behind it
    WH, top_ = BX(272), Y(870)
    wh = [(0, Z(1240.5)), (1.5, Z(1239)), (1.85, Z(1237)), (WH, Z(1232)), (WH, Z(1115))]
    s.prism('white', full(wh), ROOF, top_)
    s.slab('white', full([(0, Z(1243)), (1.6, Z(1242)), (2.0, Z(1239)), (WH + .1, Z(1234)), (WH + .1, Z(1113))]), top_, top_ + .09)
    s.prism('white', [(1.2, Z(1062)), (1.2, Z(1116)), (-1.2, Z(1116)), (-1.2, Z(1062))], ROOF, Y(872), 'white')
    s.tube('buff', (0, top_, Z(1194)), (0, Y(842), Z(1194)), .11, n=8)
    s.ball('steel', (0, Y(839), Z(1194)), .17, 8, 5)

    # --- funnel ----------------------------------------------------------------------------------------------------------------
    nf = 12 if detail else 26
    def section(x0, x1, w, ya, yf):
        c, a, out = (Z(x0) + Z(x1)) / 2, (Z(x1) - Z(x0)) / 2, []
        for i in range(nf):
            t = 2 * math.pi * i / nf
            z, x = a * math.sin(t), w * math.copysign(abs(math.cos(t)) ** .85, math.cos(t))
            x *= 1 - .22 * max(0, -z / a)  # finer aft
            out.append((x, Y(ya + (yf - ya) * (z / a + 1) / 2), c + z))
        return out
    def loft(mat, rings, cap=True):
        for a, b in zip(rings[:-1], rings[1:]):
            s.add(mat, a + b, [(i, nf + i, nf + (i + 1) % nf, (i + 1) % nf) for i in range(nf)], True)
        if cap:
            s.poly(mat, rings[-1][::-1])
    loft('white', [section(845, 985, 1.38, 934, 934), section(845, 985, 1.38, 925, 925)])
    loft('buff', [section(859, 972, 1.12, 925, 925), section(864, 964, .88, 845, 838)])
    loft('soot', [section(871, 957, .62, 845, 838), section(874, 953, .58, 806, 800)])  # the uptake inside the open top
    for lo, hi, a, b, w in (((839.5, 832), (827, 819.5), 863, 965, .86), ((823, 815.5), (810, 802), 866, 960, .8)):  # two cowls, with a slot under each
        r = [section(a, b, w, *lo), section(a + 1, b - 1.5, w - .03, *hi)]
        loft('buff', r)
        s.poly('buff', r[0])
    for a in (893, 912, 931):
        s.tube('black', (0, Y(806), Z(a)), (0, Y(798), Z(a)), .2, n=8)
    for x in (-.45, -.15, .15, .45):  # louvres in its after side
        s.box('black', x - .06, x + .06, Y(872), Y(851), Z(861.5), Z(866))

    # --- windows, doors and marks -------------------------------------------------------------------------------------------------
    s.freeze('hull', 'white', 'boot', 'buff')
    for side in (1, -1):
        for px, py in ((372, 1009), (433, 1011), (496, 1013), (556, 1014), (619, 1016), (681, 1018), (772, 1019), (897, 1019), (988, 1019), (1050, 1018), (1107, 1017), (1198, 1015)) + (((835, 1019),) if side < 0 else ()):
            s.window(side, *S(px, py), .84, .7, .04, .05)
        if side > 0:
            s.outline('trim', side, [S(823, 1058), S(847, 1058), S(847, 1007), S(823, 1007)])
            s.patch('glass', side, circle(*S(835, 1019), .15, 12), .03)
        for px, py in ((220, 1001), (252, 1004)):
            s.outline('trim', side, circle(*S(px, py), .18, 10), .05); s.patch('glass', side, circle(*S(px, py), .13, 10), .025)
        for px in (348, 410, 453, 471, 519, 563, 611, 687, 749):
            s.patch('black', side, circle(*S(px, float(np.interp(px, [190, 500, 800], [1057, 1067, 1073]))), .1, 8), .03)
        s.outline('trim', side, [S(1441, 1046), S(1486, 1046), S(1486, 993.5), S(1441, 995)], .05, .03)  # cargo doors
        s.patch('trim', side, [S(1462.8, 1046), S(1464.2, 1046), S(1464.2, 994), S(1462.8, 994)], .03, 3)
        for px, w in ((1560, .4), (1877, .42)):
            s.patch('black', side, rounded(*S(px, 973 if px < 1600 else 944), w * 1.3, .38, .18), .03)
        s.text('lettering', 'SCILLONIAN', side, *S(1756, 994), .3, FONT, .03, width=1.35, rise=.09)
        # house: windows with varnished frames, doors, ports
        for px, py in ((713, 954), (774, 954), (834, 954), (1015, 956), (1196, 951), (1227, 951)):
            s.window(side, *S(px, py), .7, .78, .03, .06, frame_mat='wood')
        for px in (984, 1040, 1126):
            s.patch('wood', side, [S(px - 8, 991), S(px + 8, 991), S(px + 8, 943), S(px - 8, 943)], .02, 3)
        for px in (903, 1069):
            s.patch('glass', side, circle(*S(px, 953), .13, 10), .03)
        for px, w in ((1169, .38), (1204, .36), (1222, .36)):
            s.window(side, *S(px, 886), w, .46, .03, .03, frame_mat='wood')
        s.window(side, *S(1079, 886), .4, .46, .03, .03, frame_mat='wood')
    for x in (-1.93, -.7, .65, 1.86):
        s.end = Z(1262)
        s.window(1, x, Y(952), .8, .78, .03, .06, frame_mat='wood', axis='z', step=.3)
    for x, w in ((-1.62, .55), (-.93, .55), (0, .95), (.88, .5), (1.6, .58)):
        s.window(1, x, Y(886), w, .72, .03, .04, frame_mat='wood', axis='z', step=.3)
    s.end = Z(668)
    for x in (-1.55, 1.55):
        s.patch('wood', -1, [(x - .34, Y(994)), (x + .34, Y(994)), (x + .34, Y(943)), (x - .34, Y(943))], .02, 2, 'z')
    s.window(-1, 0, Y(954), .78, .78, .03, .06, frame_mat='wood', axis='z')
    if era >= 1965:
        s.end = 60
        crest(s, Y(930), .62)
    s.end = None
    s.text('lettering', 'SCILLONIAN', -1, 0, Y(1001), .36, axis='z', lift=.05)
    s.text('lettering', 'SCILLY', -1, 0, Y(1014), .36, axis='z', lift=.05)
    for side in (1, -1):
        s.patch('black', -1, rounded(side * .95, Y(975), .5, .26, .12), .04, .2, 'z')

    # --- rubbing strakes ---------------------------------------------------------------------------------------------------------------
    ky = lambda z: float(np.interp(z, kh[:, 2], kh[:, 1]))
    rows = []
    for p, a, b in zip(kh, np.vstack([kh[:1] * (-1, 1, 1), kh[:-1]]), np.vstack([kh[1:], kh[-1:]])):
        if p[2] < Z(1530):
            o = Vector((b[2] - a[2], 0, a[0] - b[0])).normalized()
            q = [Vector(p) + o * d + Vector((0, h, 0)) for d, h in ((-.12, .1), (.2, .07), (.2, -.16), (-.12, -.22))]
            rows.append(q)
    st = []
    for px in np.linspace(1402, 1890, 14):
        y = float(np.interp(px, [1402, 1550, 1672, 1890], [992, 983, 975, 952]))
        p = s.on(1, Z(px), Y(y), 0)
        st.append([p + Vector(d) for d in ((-.1, .07, 0), (.16, .05, 0), (.16, -.1, 0), (-.1, -.14, 0))])
    for r in (rows, st):
        for side in (1, -1):
            for a, b in zip(r[:-1], r[1:]):
                for k in range(3):
                    s.add('black', [(side * v.x, v.y, v.z) for v in (a[k], b[k], b[k + 1], a[k + 1])], [(0, 1, 2, 3) if side > 0 else (3, 2, 1, 0)])
            e = [(side * v.x, v.y, v.z) for v in r[-1]]
            s.poly('black', e[::-1] if side > 0 else e)
            e = [(side * v.x, v.y, v.z) for v in r[0]]
            if r is st:
                s.poly('black', e if side > 0 else e[::-1])
    for side in (1, -1):
        for px in (728, 816, 972, 1059):
            s.beam('black', (side * 4.85, Y(1069), Z(px)), (side * 4.75, Y(1097), Z(px)), .13)
        # the bower anchor, hauled up to the hawse
        a, b = s.on(side, *S(1876, 971), .14), s.on(side, *S(1882, 1000), .2)
        s.beam('black', a, b, .24)
        for px, py in ((1866, 984), (1902, 979)):
            s.beam('black', b, s.on(side, *S(px, py), .36), .34, .2)
        s.outline('buff', side, rounded(*S(1877, 944), .56, .4, .19), .07)
        if era >= 1965:
            for k, long in enumerate((50, 36, 20)):
                line = lambda px: 920.5 + k * 6.2 + (1912 - px) * .13
                s.patch('streak', side, [S(1912, line(1912) + 1.6), S(1912, line(1912) - 1.4), S(1912 - long, line(1912 - long)), S(1912 - long, line(1912 - long) + .8)], .03, .4)
        if not detail:  # tyres hung over the side
            for px in (640, 772, 930, 1010, 1080):
                s.ring('black', (side * (half(Z(px)) + .16), Y(1022), Z(px + 14)), .34, .13)

    # --- masts, derricks, flags ---------------------------------------------------------------------------------------------------------------
    s.tube('buff', SX(0, 1115, 934), SX(0, 1099, 710), .19, .14, 10); s.tube('buff', SX(0, 1099, 710), SX(0, 1077, 523), .11, .05, 8)
    for side in (1, -1):
        s.tube('buff', SX(side * .85, 1063, 872), SX(0, 1097, 712), .1, .08, 8)
    s.box('buff', -.65, .65, Y(766), Y(763), Z(1082), Z(1147))
    s.rail([(-.62, Y(763), Z(1100)), (-.62, Y(763), Z(1145)), (.62, Y(763), Z(1145)), (.62, Y(763), Z(1100))], 1.45, 3, 1.0, 'buff')
    s.tube('buff', SX(0, 1132, 763), SX(0, 1132, 735), .2, n=8); s.box('trim', -.9, .9, Y(734), Y(726), Z(1128), Z(1136))
    s.beam('buff', SX(-1.35, 1088, 612), SX(1.35, 1088, 612), .08)
    for py in (561, 578):
        s.box('black', -.1, .1, Y(py + 5), Y(py - 4), Z(1086), Z(1094))
    fm, km = 1559.5, 1841.5
    s.tube('buff', (0, dy(fm), Z(fm)), (0, Y(848), Z(fm)), .25, n=12); s.tube('buff', (0, Y(848), Z(fm)), (0, Y(724), Z(fm)), .21, .19, 12)
    s.box('buff', -.75, .75, Y(724), Y(719), Z(1546), Z(1573)); s.beam('buff', SX(0, 1560, 722), SX(0, 1561, 710), .1)
    s.box('black', -.12, .12, Y(737), Y(728), Z(1571), Z(1578))
    s.tube('buff', (0, dy(km), Z(km)), (0, Y(818), Z(km)), .15, .14, 10); s.tube('buff', (0, Y(818), Z(km)), (0, Y(752), Z(km)), .06, .03, 6)
    booms = [((0, Y(924), Z(1543)), 10.0, 41, (0, Y(726), Z(1550))), ((0, Y(924), Z(1828)), 9.0, 41, (0, Y(820), Z(1836)))]
    for foot, long, up_, head in booms:
        a = math.radians(up_)
        tip = (0, foot[1] + long * math.sin(a), foot[2] - long * math.cos(a))
        s.tube('buff', foot, tip, .13, .1, 8)
        s.beam('buff', foot, (0, foot[1], foot[2] + .45), .14)
        s._bar('steel', Vector(tip), Vector(head), .05)
        if not detail:
            for x in (-3.6, 3.6):
                s._bar('steel', Vector(tip), Vector((x, dy(1480) + 1.1, foot[2] - 3)), .022)
    if not detail:
        stays = [(SX(0, 1083, 566), SX(0, 1235, 868)), (SX(0, 1845, 822), SX(0, 1884, 921)), (SX(0, 1083, 566), SX(0, 195, 893))]
        for side in (1, -1):
            stays += [(SX(side * .7, 1552, 722), SX(side * 4.2, 1546, 951)), (SX(side * .7, 1566, 722), SX(side * 4.1, 1594, 947)), (SX(side * 1.3, 1088, 612), SX(side * 2.0, 1112, 934)), (SX(0, 1086, 612), SX(side * 2.6, 1055, 934))]
        for a, b in stays:
            s._bar('black', Vector(a), Vector(b), .022)
    # house flag: a white cross on dark blue (it also carried the company's initials in red)
    f0, n_ = Vector(SX(0, 1079, 526)), 6
    p = lambda u, v: f0 + Vector((.12 * math.sin(u * 5) * u, -.95 * v - .2 * u, -1.5 * u))
    for i, j in ((i, j) for i in range(5) for j in range(3)):
        us, vs = (0, .22, .43, .57, .78, 1), (0, .42, .58, 1)
        s.add('flag_white' if i == 2 or j == 1 else 'flag_blue', [p(us[i], vs[j]), p(us[i + 1], vs[j]), p(us[i + 1], vs[j + 1]), p(us[i], vs[j + 1])], [(0, 1, 2, 3)], True)
    s.tube('wood', SX(0, 212, 962), SX(0, 191, 873), .05, .035, 6)
    ensign(s, SX(0, 191.5, 876), SX(0, 197, 900), 1.75)

    # --- lifeboats in their davits ------------------------------------------------------------------------------------------------------------------
    for side in (1, -1):
        for a, b in ((668, 881), (914, 1119)):
            boat(s, side * BX(243.5), Y(926), (Z(a) + Z(b)) / 2, 7.62 if b < 900 else 7.4, detail)
        for px in (690, 856, 937, 1097):
            z = Z(px)
            s.box('buff', side * 2.75, side * 2.93, base, ROOF, z - .11, z + .11)
            s.plate('buff', [(z - .1, ROOF - .05), (z + .1, ROOF - .05), (z + .1, ROOF + .12), (z - .1, ROOF + .12)], side * 1.7, side * 4.05)
            s.beam('buff', (side * 3.8, ROOF + .1, z), (side * 1.95, ROOF + 1.25, z), .2, .16)
            s.beam('buff', (side * 1.95, ROOF + 1.2, z), (side * 2.25, ROOF + 1.95, z), .2, .2); s.beam('buff', (side * 2.25, ROOF + 1.9, z), (side * 3.15, ROOF + 2.95, z), .2, .2)
            s._bar('black', Vector((side * 3.12, ROOF + 2.9, z)), Vector((side * 3.12, ROOF + 1.3, z)), .05)
        for px, x in ((710, BX(290)), (885, BX(270))):
            s.box('trim', side * x - .3, side * x + .3, ROOF, ROOF + .75, Z(px) - .22, Z(px) + .22)
        # ladders up to the bridge wings
        s.stairs((side * 3.55, dy(1158), Z(1155)), (side * 3.55, ROOF, Z(1183)), .7, n=9)
        s.rail([(side * WH + side * .55, ROOF, Z(1120)), (side * WH + side * .55, ROOF, Z(1184))], 1.0, 3)
        s.rail([(side * (WH - .1), top_ + .09, Z(1157)), (side * (WH - .1), top_ + .09, Z(1223)), (0, top_ + .09, Z(1223))], .95, 2, 1.0)
    s.rail([(-WH + .1, top_ + .09, Z(1157)), (WH - .1, top_ + .09, Z(1157))], .95, 2, 1.0)

    # --- rails ------------------------------------------------------------------------------------------------------------------------------------------
    def along(p0, p1, step=36):
        k = max(2, round((p1 - p0) / step))
        return [Z(p) for p in np.linspace(p0, p1, k + 1)]
    for side in (1, -1):
        for a, b, y0, mat in ((328, 1440, None, 'rail'), (212, 328, top, 'rail')):
            z_ = along(a, b, 18 if a < 300 else 36)
            f = lambda z: deck_y(z) if y0 is None else float(y0(z))
            t = lambda z: float(np.interp(z, [Z(p) for p in (212, 300, 640, 900, 1240, 1440)], [Y(p) for p in (955, 958, 968, 969, 966, 958)]))
            for u, v in zip(z_[:-1], z_[1:]):
                P = lambda z, k: Vector((side * (half(z) - .1), f(z) + (t(z) - f(z)) * k, z))
                s._bar('wood', P(u, 1), P(v, 1), .1)
                for k in ((.5,) if y0 is not None else (.25, .5, .75)) if not detail else ((.5,) if y0 is None else ()):
                    s._bar(mat, P(u, k), P(v, k), .035)
                s._bar(mat, P(u, 0), P(u, 1), .05)
        for px in (340, 578, 712, 880, 1112, 1437):
            s.ring('orange', (side * (half(Z(px)) - .2), dy(px) + .62, Z(px)), .33, .06)

    # --- on deck -------------------------------------------------------------------------------------------------------------------------------------------
    def hatch(a, b, h, top_y):
        s.box('deck_grey', -h, h, dy(a) - .1, top_y, Z(a), Z(b))
        s.box('deck_green', -h - .08, h + .08, top_y, top_y + .1, Z(a) - .06, Z(b) + .06)
        if not detail:
            for k in (.12, .5, .88):
                z = Z(a) + (Z(b) - Z(a)) * k
                s.box('trim', -h - .1, h + .1, top_y + .1, top_y + .14, z - .05, z + .05)
    hatch(1282, 1437, 2.25, dy(1360) + .72); hatch(1578, 1711, 1.75, Y(958))
    cowl(s, 1.72, dy(1268), Z(1268), 1.95, .2); cowl(s, -1.72, dy(1268), Z(1268), 1.95, .2)
    cowl(s, 1.3, dy(1556), Z(1556), 2.5, .3); cowl(s, -1.15, dy(1492), Z(1492), 2.45, .3); cowl(s, -1.2, dy(1728), Z(1728), 2.4, .28)
    for px, x in ((1488, 1.8), (1532, -1.8)):
        s.box('wood', x - .38, x + .38, dy(px), dy(px) + .45, Z(px - 25), Z(px + 25)); s.box('wood', x - .04, x + .04, dy(px) + .45, dy(px) + .85, Z(px - 25), Z(px + 25))
    s.box('white', -.45, .45, dy(1510), dy(1510) + 1.1, Z(1500), Z(1520))
    s.box('white', -.4, .4, dy(1800), dy(1800) + .9, Z(1788), Z(1811))
    y = dy(1766)
    s.box('black', -.7, .7, y, y + .5, Z(1740), Z(1778))
    s.tube('black', (-1.25, y + .75, Z(1767)), (1.25, y + .75, Z(1767)), .22, n=10)
    for x in (-.75, .75):
        s.tube('black', (x - .2, y + .75, Z(1767)), (x + .2, y + .75, Z(1767)), .42, n=12)
    # after deck: companion hood and vent, buoyant seats down each side of the middle, benches along the rail
    y = dy(318)
    s.plate('white', [S(302, 990), S(336, 990), S(336, 946), S(304, 958)], -.8, .8)
    s.tube('white', (-.6, y, Z(307)), (-.6, Y(930), Z(307)), .22, n=10); s.tube('white', (-.6, Y(931), Z(307)), (-.6, Y(921), Z(307)), .34, n=10)
    s.tube('black', (0, dy(243), Z(243)), (0, dy(243) + .85, Z(243)), .36, .28, 12); s.tube('black', (0, dy(243) + .75, Z(243)), (0, dy(243) + .9, Z(243)), .42, n=12)
    for side in (1, -1):
        for a, b in ((353, 403), (416, 464), (466, 514), (548, 595), (597, 645)):
            x = side * 1.5
            s.box('wood', x - .4, x + .4, dy(a) + .02, dy(a) + .45, Z(a), Z(b)); s.box('wood', x - .05, x + .05, dy(a) + .45, dy(a) + .9, Z(a), Z(b))
        z_ = along(366, 548, 30)
        for u, v in zip(z_[:-1], z_[1:]):
            q = [(side * (half(u) - .22), u), (side * (half(v) - .22), v), (side * (half(v) - .72), v), (side * (half(u) - .72), u)]
            s.prism('wood', q, deck_y(u), deck_y(u) + .45, 'wood')
        for a, b in ((698, 848), (864, 930), (998 if side < 0 else 942, 1026 if side < 0 else 970), (1052, 1088), (1182, 1236)):  # lockers to sit on, along the house
            s.box('wood', side * (H + .02), side * (H + .5), dy(a), dy(a) + .46, Z(a), Z(b))
        for px, x in ((272, 1.45), (327, 2.75), (660, 4.05), (1255, 4.05), (1590, 3.65), (1800, 1.95)):
            s.bitts(side * x, dy(px), Z(px), s=.8)
        for px in (690, 750):
            s.box('trim', side * .55 - .15, side * .55 + .15, ROOF, ROOF + .5, Z(px) - .3, Z(px) + .3) if px == 690 else None
    s.box('wood', -.95, .95, dy(680), dy(680) + .55, Z(672), Z(687))
    s.box('white', -1.6, 1.6, ROOF, ROOF + .5, Z(823), Z(845))
    s.tube('white', (BX(308), ROOF, Z(1010)), (BX(308), ROOF + 1.15, Z(1010)), .3, n=10); s.tube('white', (BX(308), ROOF + 1.1, Z(1010)), (BX(308), ROOF + 1.45, Z(1010)), .5, n=12)
    s.tube('white', (BX(288), ROOF, Z(904)), (BX(288), ROOF + 1.1, Z(904)), .22, n=10)
    return s


full = lambda p: [q for q in p] + [(-x, z) for x, z in p[::-1] if x]


def cowl(s, x, y, z, h, r):
    """A cowl ventilator, buff with a blue mouth, turned to look forward."""
    s.tube('buff', (x, y, z), (x, y + h - r * 1.6, z), r * .85, n=10)
    R = r * 1.75
    c = (x, y + h - R * .7, z + r * .1)
    s.ball('buff', c, (R * .95, R * .95, R * .95), 12, 8)
    s.tube('buff', (c[0], c[1], c[2] + R * .45), (c[0], c[1], c[2] + R * .95), R * .9, R * 1.05, 12, False)
    s.poly('cowl_blue', [(c[0] + R * 1.04 * math.cos(t), c[1] + R * 1.04 * math.sin(t), c[2] + R * .945) for t in (2 * math.pi * i / 12 for i in range(12))])


def boat(s, x, y, z, L, detail, size=1):
    """A 25 foot clinker lifeboat, sharp at both ends, under its green cover."""
    st = np.linspace(-1, 1, 7 if detail else 11)
    def ring(t):
        b, sh = 1.2 * (1 - abs(t) ** 2.4), .22 * t * t
        return [(0, .08 + .25 * abs(t) ** 6), (b * .62, .25 + sh * .5), (b * .93, .6 + sh), (b, .98 + sh), (b * 1.02, 1.0 + sh), (0, 1.38 + sh * .7)]
    for a, b in zip(st[:-1], st[1:]):
        for side in (1, -1):
            p, q = [[(x + side * u * size, y + v * size, z + t * L / 2) for u, v in ring(t)] for t in (a, b)]
            for k, m in enumerate(('white', 'white', 'white', 'wood', 'cover')):
                s.add(m, [p[k], q[k], q[k + 1], p[k + 1]], [(3, 2, 1, 0) if side > 0 else (0, 1, 2, 3)], True)


if __name__ == '__main__':
    for e in [int(a) for a in sys.argv[1:2] if a.isdigit()] or [1956, 1965]:
        finish(lambda d: build(d, e), f'scillonian-ii-{e}')
