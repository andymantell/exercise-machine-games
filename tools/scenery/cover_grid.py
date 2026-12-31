"""The square the ground cover maps over, in game metres. src/scenery/ground.js has the same numbers."""
X0, Z0, SIZE, CELL = -7936, -8448, 13824, 4
CLASSES = ("none", "sand", "shingle", "rock", "heath", "rough", "grass", "field", "wood", "paved", "garden", "marsh", "pool", "bracken", "dune", "weedy", "worn")


def leaves(cover, over):
    """Where what stands on the ground is bushes, though the 4 m map has rock there: whatever stands up in one piece, if most of the piece is where things grow.
    cover: the class of each metre; over: how far the laser's surface is above its ground, m."""
    import numpy as np
    from scipy import ndimage
    grown = np.isin(cover, [CLASSES.index(c) for c in ("heath", "rough", "grass", "field", "wood", "garden", "marsh", "bracken", "dune")])
    piece, n = ndimage.label(over > 0.6, np.ones((3, 3)))
    share = np.bincount(piece.ravel(), grown.ravel(), n + 1) / np.bincount(piece.ravel(), minlength=n + 1)
    return (piece > 0) & (share[piece] > 0.5)
