"""A cow, standing with her neck out level: half way between grazing and looking up, so that neither stretches her much. 1.34 m at the shoulder."""
import numpy as np
from sculpt import Tube, ball, Body

def body():
    P = []
    # barrel: along a line through the middle of the chest and loin. rows: along, half width, up to the back, down to the belly, squareness, taper (wider below is less than nothing)
    P.append(Tube('barrel', [[-0.86, 1.10, 0], [-0.55, 1.06, 0], [0, 0.99, 0], [0.45, 1.0, 0], [0.74, 1.0, 0]],
        [[0, .115, .17, .20, 2.4, 0], [.06, .17, .225, .27, 2.5, .05], [.2, .245, .275, .36, 2.5, .05], [.34, .295, .305, .435, 2.35, -.1], [.5, .345, .335, .48, 2.25, -.15], [.66, .33, .34, .475, 2.2, -.14], [.8, .275, .35, .455, 2.2, -.08], [.92, .225, .31, .43, 2.2, -.05], [1, .15, .22, .36, 2.1, 0]], [('body', 0)], cap=.6))
    P.append(ball('withers', [.44, 1.255, 0], [.30, .085, .085], 'body', .16))
    P.append(ball('hook', [-.50, 1.18, .175], [.17, .085, .08], 'body', .17, mirror=True))
    P.append(ball('pin', [-.825, 1.16, .09], [.06, .07, .05], 'body', .09, mirror=True))
    P.append(ball('rump', [-.68, 1.10, .15], [.20, .16, .10], 'body', .09, mirror=True))
    P.append(ball('tailhead', [-.80, 1.285, 0], [.13, .04, .045], 'body', .06))
    P.append(ball('blade', [.50, .96, .16], [.19, .26, .085], 'body', .2, mirror=True))
    P.append(ball('point', [.66, .90, .13], [.12, .14, .09], 'body', .16, mirror=True))
    P.append(ball('brisket', [.68, .70, 0], [.20, .15, .115], 'body', .17))
    P.append(ball('paunch', [-.08, .80, .16], [.36, .20, .165], 'body', .12, mirror=True))
    # hollows before the hip bone, behind the shoulder and under the flank
    P.append(ball('flank', [-.36, 1.13, .345], [.085, .10, .055], 'body', .09, mirror=True, cut=True))
    P.append(ball('girth', [.315, .93, .395], [.05, .24, .06], 'body', .09, mirror=True, cut=True))
    # udder
    P.append(ball('udder', [-.50, .645, .055], [.165, .125, .095], 'body', .06, mirror=True, mark={'bare': .8}))
    for x in (-.58, -.45): P.append(Tube('teat', [[x, .55, .07], [x + .004, .485, .075]], [[0, .014, .014, .014], [1, .010, .010, .010]], [('body', 0)], .02, True, mark={'bare': 1}))
    # neck: crest and throat, with the dewlap under it
    P.append(Tube('neck', [[.50, 1.07, 0], [.78, 1.125, 0], [1.02, 1.17, 0], [1.20, 1.185, 0]], [[0, .185, .215, .33, 2.1, -.05], [.35, .145, .175, .27, 2.1, -.05], [.68, .110, .140, .195, 2.1, -.05], [1, .094, .105, .135, 2.1, 0]], [('body', 0), ('neck1', .34), ('neck2', .68)], .14, soft=.3))
    P.append(Tube('dewlap', [[.74, .72, 0], [.90, .86, 0], [1.08, 1.0, 0]], [[0, .045, .10, .07, 2], [.5, .024, .09, .05, 2], [1, .016, .06, .03, 2]], [('body', 0), ('neck1', .3), ('neck2', .8)], .07, soft=.4))
    # head: poll to muzzle
    H = lambda a, o, z=0: [1.215 + a * .545 + o * .838, 1.265 - a * .838 + o * .545, z]  # a: down the face, o: out from it
    P.append(Tube('skull', [H(-.01, -.07), H(.12, -.075), H(.28, -.062), H(.42, -.05), H(.475, -.05)], [[0, .085, .075, .07, 2.4, .1], [.12, .112, .083, .09, 2.7, .15], [.34, .116, .080, .125, 2.6, .10], [.52, .090, .066, .125, 2.5, .05], [.72, .073, .057, .095, 2.5, 0], [.88, .082, .056, .080, 2.7, 0], [1, .078, .050, .062, 2.7, 0]], [('head', 0)], .05, cap=.55, mark={'face': 1, 'muzzle': lambda u: np.clip((u - .80) / .10, 0, 1)}))
    P.append(ball('poll', H(-.015, -.05), [.055, .04, .07], 'head', .05, mark={'face': 1}))
    P.append(ball('cheek', H(.155, -.155, .052), [.085, .09, .034], 'head', .05, mirror=True, mark={'face': 1}))
    P.append(Tube('jaw', [H(.17, -.175), H(.30, -.135), H(.43, -.098)], [[0, .055, .04, .045, 2.2], [.5, .043, .035, .030, 2.2], [1, .048, .026, .022, 2.3]], [('jaw', 0)], .03, mark={'face': 1, 'muzzle': lambda u: np.clip((u - .8) / .15, 0, 1)}))
    P.append(ball('brow', H(.125, -.022, .083), [.036, .026, .024], 'head', .03, mirror=True, mark={'face': 1}))
    P.append(ball('socket', H(.158, -.050, .131), [.026, .020, .017], 'head', .016, mirror=True, cut=True))
    P.append(ball('eye', H(.157, -.050, .1035), [.0215, .019, .0165], 'head', .003, mirror=True, mark={'wet': 1, 'eye': 1}))
    P.append(Tube('lid', [H(.131, -.050, .113), H(.148, -.028, .117), H(.170, -.030, .115), H(.184, -.050, .109)], [[0, .006, .006, .006], [.5, .008, .007, .007], [1, .005, .005, .005]], [('head', 0)], .010, True, mark={'face': 1, 'rim': 1}))
    P.append(ball('nostril', H(.452, -.020, .047), [.017, .010, .012], 'head', .012, mirror=True, cut=True))
    P.append(Tube('mouth', [H(.40, -.10, .075), H(.455, -.088, .072), H(.497, -.08, .02)], [[0, .004, .004, .004], [1, .006, .004, .004]], [], .008, True, cut=True))
    P.append(ball('nosepad', H(.468, -.03), [.030, .036, .050], 'head', .03, mark={'face': 1, 'muzzle': 1, 'wet': .55}))
    # ears: a cupped leaf, out to the side
    P.append(Tube('ear', [H(.03, -.085, .09), H(.022, -.095, .155), H(.022, -.105, .225), H(.032, -.115, .30)], [[0, .020, .020, .020, 2], [.25, .040, .017, .017, 2], [.55, .058, .015, .015, 2], [.82, .040, .010, .010, 2], [1, .010, .006, .006, 2]], [('head', 0), ('ear*', .12)], .025, True, side=(.25, .95, 0), mark={'face': 1}))
    P.append(Tube('earhole', [H(.022, -.060, .125), H(.016, -.080, .19), H(.022, -.090, .27)], [[0, .014, .012, .012], [.5, .034, .011, .011], [1, .010, .005, .005]], [], .006, True, cut=True, side=(.25, .95, 0)))
    # fore leg: shoulder to foot
    P.append(Tube('foreleg', [[.60, .88, .155], [.555, .70, .165], [.60, .50, .150], [.625, .385, .140], [.62, .27, .137], [.615, .135, .137], [.645, .07, .137]],
        [[0, .065, .10, .12, 2.1], [.22, .066, .085, .10, 2.1], [.42, .047, .052, .055, 2.1], [.585, .043, .046, .040, 2.5], [.68, .030, .030, .032, 2.2], [.80, .027, .027, .032, 2.2], [.915, .037, .036, .040, 2.2], [1, .038, .040, .038, 2.3]], [('body', 0), ('fore*', .12), ('knee*', .585), ('foot*', .92)], .06, True, soft=.09))
    P.append(ball('elbow', [.505, .735, .150], [.055, .065, .045], 'fore*', .05, mirror=True))
    # hind leg
    P.append(Tube('thigh', [[-.60, 1.00, .165], [-.58, .84, .175], [-.64, .68, .165], [-.735, .56, .150]], [[0, .085, .19, .20, 2.2], [.35, .085, .175, .19, 2.2], [.7, .058, .10, .105, 2.1], [1, .036, .052, .060, 2.1]], [('body', 0), ('thigh*', .25)], .08, True, soft=.4))
    P.append(ball('stifle', [-.43, .80, .185], [.075, .09, .05], 'thigh*', .07, mirror=True))
    P.append(Tube('hindleg', [[-.70, .61, .153], [-.775, .50, .147], [-.765, .40, .143], [-.735, .27, .140], [-.715, .145, .140], [-.685, .07, .140]], [[0, .038, .052, .060, 2.1], [.20, .036, .046, .055, 2.4], [.36, .034, .040, .040, 2.4], [.55, .028, .031, .035, 2.2], [.74, .028, .030, .034, 2.2], [.89, .037, .036, .040, 2.2], [1, .038, .040, .038, 2.3]], [('thigh*', 0), ('hock*', .24), ('hoof*', .88)], .04, True, soft=.12))
    P.append(ball('hockpoint', [-.812, .535, .147], [.028, .05, .021], 'thigh*', .05, mirror=True))
    for x, b in ((.66, 'foot*'), (-.67, 'hoof*')):
        z = .137 if x > 0 else .140
        for e in (-1, 1): P.append(Tube('claw', [[x - .035, .046, z + e * .022], [x + .045, .030, z + e * .024]], [[0, .020, .030, .046, 2.6], [.5, .0225, .028, .032, 2.8], [1, .014, .008, .029, 2.6]], [(b, 0)], .006, True, mark={'horn': 1}))
        for e in (-1, 1): P.append(ball('dewclaw', [x - .075, .105, z + e * .020], [.012, .018, .010], b, .010, mirror=True, mark={'horn': 1}))
        P.append(Tube('cleft', [[x + .06, .06, z], [x + .05, .0, z]], [[0, .0035, .05, .05], [1, .0035, .05, .05]], [], .006, True, cut=True))
    # tail
    P.append(Tube('tail', [[-.86, 1.285, 0], [-.935, 1.19, 0], [-.95, 1.0, 0], [-.94, .78, 0], [-.93, .60, 0]], [[0, .034, .034, .034], [.15, .028, .026, .026], [.5, .018, .018, .018], [1, .014, .014, .014]], [('tail1', 0), ('tail2', .28), ('tail3', .55), ('tail4', .8)], .03, soft=.16))
    return P

JOINTS = {  # bone: its parent, where it turns
    'body': (None, [0, 1.0, 0]), 'neck1': ('body', [.66, 1.07, 0]), 'neck2': ('neck1', [.93, 1.14, 0]), 'head': ('neck2', [1.18, 1.20, 0]), 'jaw': ('head', [1.19, 1.07, 0]),
    **{f'ear{s}': ('head', [1.165, 1.19, z * .10]) for s, z in (('L', 1), ('R', -1))},
    **{f'{n}{s}': (p if p == 'body' else p + s, [x, y, z * w]) for s, z in (('L', 1), ('R', -1)) for n, p, x, y, w in (('fore', 'body', .55, .76, .16), ('knee', 'fore', .622, .395, .14), ('foot', 'knee', .615, .135, .137), ('thigh', 'body', -.56, .93, .17), ('hock', 'thigh', -.775, .495, .147), ('hoof', 'hock', -.715, .14, .14))},
    'tail1': ('body', [-.85, 1.27, 0]), 'tail2': ('tail1', [-.945, 1.10, 0]), 'tail3': ('tail2', [-.947, .93, 0]), 'tail4': ('tail3', [-.937, .75, 0]),
}
BOX = ([-1.02, -.01, 0], [1.62, 1.42, .40])

def dents(p):
    """Ribs, folds of loose skin on the neck, tendons: a few millimetres."""
    x, y, z = p.T; z = np.abs(z); on = lambda v, a, b: np.clip((v - a) / (b - a), 0, 1)
    ribs = .0006 * np.sin((x * 2 + (1.1 - y) * .5) * 46) * on(x, -.25, -.1) * on(-x, -.34, -.2) * on(y, .7, .85) * on(-y, -1.2, -1.05) * on(z, .15, .25)
    neck = .0018 * np.sin((x * 1.5 - (y - 1.0) * .35) * 62 + 2 * np.sin(y * 17)) * on(x, .66, .8) * on(-x, -1.1, -1.0) * on(-y, -1.13, -1.0)
    return ribs + neck

def make(): return Body(body(), dents)
