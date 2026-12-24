"""Draws Assets/Textures/RawprintMarks.png: the skin marks Rawprint leaves on a kitchen.

One 1024 px atlas, white with the drawing in the alpha channel (the print material tints it). The
cells are listed in CELLS below and again, for the Lens, in MARK_CELLS of RawprintSceneContracts.ts:
a whole palm, four fingertips and thumbs, four whole fingers for a hand laid flat, a soft glow and
a sparkle.

A print is drawn as a wave: ridges are the crests of cos(phase), where the phase counts how many
ridges lie between a spot and the core of the pattern. A core line that runs off the pad gives a
loop, a short one gives a whorl. Adding a full turn of phase around a few
chosen spots makes a ridge end or fork there, which is where the "minutiae" of a real print come
from. Eight or nine ridges cross a fingertip: skin has about three times as many, but these have to
stay readable at arm's length on glasses.

    python tools/make_marks_atlas.py [out.png]      (numpy and pillow)
"""
import os
import sys

import numpy as np
from PIL import Image

ATLAS = 1024
SUPERSAMPLE = 4
SPAN = 0.84  # a mark fills this part of its cell; the empty margin keeps mipmaps from bleeding
FILL = 0.12  # faint light under the ridges, so a small mark still reads as one shape
OUT = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "Assets", "Textures", "RawprintMarks.png")

# name: (x, y, width, height) in pixels from the top left
CELLS = {
    "palm": (0, 0, 512, 512),
    "tipLoop": (512, 0, 256, 256),
    "tipWhorl": (768, 0, 256, 256),
    "thumb": (512, 256, 256, 256),
    "tipArch": (768, 256, 256, 256),
    "fingerA": (0, 512, 128, 512),
    "fingerB": (128, 512, 128, 512),
    "fingerC": (256, 512, 128, 512),
    "fingerD": (384, 512, 128, 512),
    "glow": (512, 512, 256, 256),
    "sparkle": (768, 512, 256, 256),
}


def grid(cell, width_cm, length_cm):
    """Centimetres from the middle of the mark for every (supersampled) pixel of a cell, y up."""
    _, _, w, h = CELLS[cell]
    tx = (np.arange(w * SUPERSAMPLE) + 0.5) / (w * SUPERSAMPLE) - 0.5
    ty = (np.arange(h * SUPERSAMPLE) + 0.5) / (h * SUPERSAMPLE) - 0.5
    return np.meshgrid(tx * width_cm / SPAN, -ty * length_cm / SPAN)


def smooth(x, lo, hi):
    t = np.clip((x - lo) / (hi - lo), 0, 1)
    return t * t * (3 - 2 * t)


def waviness(x, y, scale_cm, amount, seed):
    """A slow, seeded wander, so no line is a perfect curve."""
    rng = np.random.default_rng(seed)
    s = np.zeros_like(x)
    for _ in range(7):
        a = rng.uniform(0, 2 * np.pi)
        k = 2 * np.pi / (scale_cm * rng.uniform(0.8, 1.7))
        s += np.sin(k * (x * np.cos(a) + y * np.sin(a)) + rng.uniform(0, 2 * np.pi))
    return amount * s / 7 ** 0.5


def forks(x, y, spots):
    """A full turn of phase around each (x, y, sign): one ridge ends or splits there."""
    s = np.zeros_like(x)
    for fx, fy, sign in spots:
        s += sign * np.arctan2(y - fy, x - fx)
    return s


def near_line(x, y, points):
    """Distance to a polyline."""
    best = np.full_like(x, 99.0)
    for (ax, ay), (bx, by) in zip(points, points[1:]):
        dx, dy = bx - ax, by - ay
        t = np.clip(((x - ax) * dx + (y - ay) * dy) / (dx * dx + dy * dy), 0, 1)
        best = np.minimum(best, np.hypot(x - ax - t * dx, y - ay - t * dy))
    return best


def curve(points, steps=10):
    """A smooth line through the points (Catmull and Rom)."""
    p = np.array([points[0], *points, points[-1]], float)
    out = []
    for i in range(1, len(p) - 2):
        for t in np.linspace(0, 1, steps, endpoint=False):
            out.append(0.5 * (2 * p[i] + (p[i + 1] - p[i - 1]) * t
                              + (2 * p[i - 1] - 5 * p[i] + 4 * p[i + 1] - p[i + 2]) * t ** 2
                              + (3 * p[i] - p[i - 1] - 3 * p[i + 1] + p[i + 2]) * t ** 3))
    out.append(p[-2])
    return [tuple(q) for q in out]


def oval(u, v, power, seed, amount=0.018):
    """1 on the edge of the skin that touches: a squarish oval that is not quite regular."""
    rng = np.random.default_rng(seed)
    a = np.arctan2(v, u)
    w = sum(rng.normal() * np.cos(k * a + rng.uniform(0, 2 * np.pi)) / k for k in range(2, 6))
    return (np.abs(u) ** power + np.abs(v) ** power) ** (1 / power) / (1 + amount * w)


def ink(phase, press, seed, x, y, width):
    """Ridges that are widest where the skin presses hardest and run out to points at the edge."""
    duty = width * press * (1 + waviness(x, y, 0.8, 0.06, seed))
    crest = np.cos(phase) - np.cos(np.pi * np.clip(duty, 0, 0.9))
    return smooth(crest, -0.09, 0.09) * smooth(press, 0.05, 0.18) * (0.90 + 0.10 * press)


def shrink(alpha):
    h, w = alpha.shape[0] // SUPERSAMPLE, alpha.shape[1] // SUPERSAMPLE
    return alpha.reshape(h, SUPERSAMPLE, w, SUPERSAMPLE).mean(axis=(1, 3))


def fingertip(cell, width, length, ridge, core, spots, seed):
    """A pad pressed flat: lines nested around the core line, thinning toward the rim."""
    x, y = grid(cell, width, length)
    count = near_line(x, y, core) / ridge
    phase = 2 * np.pi * count + forks(x, y, spots) + waviness(x, y, 1.1, 0.40, seed)
    u, v = x / (width / 2), y / (length / 2)
    edge = oval(u * (1 + 0.09 * v), v, 2.25, seed + 1)
    glow = FILL * (1 - smooth(edge, 0.84, 1.16))
    return shrink(np.maximum(ink(phase, 1 - smooth(edge, 0.78, 1.0), seed + 2, x, y, 0.57), glow))


def finger(cell, width, length, ridge, core, spots, tilt, seed):
    """A whole finger laid flat: the fingertip and the two pads below it, with dry folds between."""
    x, y = grid(cell, width, length)
    out, glow = np.zeros_like(x), np.zeros_like(x)
    tip = length * 0.355
    for i, (top, size) in enumerate(((0.0, tip), (tip, length * 0.325), (tip + length * 0.325, length * 0.32))):
        mid = length / 2 - top - size / 2
        b = y - mid
        half = width / 2 * (0.94 if i == 0 else 1.0)
        edge = oval(x / half, b / (size / 2 - 0.05), 2.5 if i == 0 else 3.2, seed + i, 0.02)
        if i == 0:
            count = near_line(x, b, core) / ridge
        else:
            count = (b + (tilt if i == 1 else -tilt) * x + 0.10 * x * x) / ridge
        phase = 2 * np.pi * count + waviness(x, y, 1.3, 0.55, seed + 5 + i)
        phase += forks(x, b, spots if i == 0 else [(0.42 - 0.8 * (i - 1), 0.30, 1), (-0.36, -0.34, -1)])
        out = np.maximum(out, ink(phase, 1 - smooth(edge, 0.76, 1.0), seed + 9, x, y, 0.57))
        glow = np.maximum(glow, FILL * (1 - smooth(edge, 0.84, 1.16)))
    return shrink(np.maximum(out, glow))


def palm(cell, width, length, ridge, seed):
    """A right palm, thumb on the left. The hollow in the middle barely touches; the folds stay dry."""
    x, y = grid(cell, width, length)
    u, v = x / (width / 2), y / (length / 2)

    # One outline: broad under the fingers, bulging at the ball of the thumb, narrower at the wrist.
    left = -0.86 - 0.12 * np.exp(-((v + 0.30) / 0.42) ** 2) + 0.10 * smooth(v, 0.2, 1.0) + 0.30 * smooth(-v, 0.62, 1.05)
    right = 0.92 - 0.05 * smooth(v, 0.3, 1.0) - 0.26 * smooth(-v, 0.55, 1.05)
    top = 0.93 - 0.16 * ((u - 0.05) / 0.9) ** 2 - 0.05 * np.cos(np.pi * (u - 0.05) / 0.235) * smooth(v, 0.3, 0.8)
    a = (2 * u - left - right) / (right - left)
    b = np.where(v > 0, v / top, v / 0.96)
    edge = oval(a, b, 4.2, seed, 0.012)
    press = 1 - smooth(edge, 0.86, 1.0)
    hollow = np.exp(-(((u - 0.06) / 0.30) ** 2 + ((v + 0.10 - 0.25 * u) / 0.44) ** 2) ** 1.5)
    gap = np.exp(-(((u - 0.08) / 0.13) ** 2 + ((v + 0.86) / 0.34) ** 2) ** 1.5)
    press = press * (1 - 0.80 * hollow) * (1 - 0.70 * gap)

    # Lines sweep over the whole palm in arcs around the ball of the thumb.
    sweep = np.hypot((x + width * 0.60) * 0.94, (y + length * 0.40) * 0.98 + 0.030 * x * x)
    spots = [(-2.7, 2.5, 1), (0.8, 2.0, -1), (2.5, 2.8, 1), (-0.8, 3.1, -1), (-2.4, -0.9, 1), (-1.7, -2.6, -1),
             (2.3, 0.1, 1), (2.8, -1.8, -1), (1.9, -2.7, 1), (0.9, 0.9, 1), (-0.9, 0.7, -1)]
    phase = 2 * np.pi * sweep / ridge + forks(x, y, spots) + waviness(x, y, 3.0, 0.9, seed + 3)
    lines = ink(phase, press, seed + 4, x, y, 0.56)

    heart = near_line(u, v, curve([(1.0, 0.26), (0.62, 0.24), (0.22, 0.34), (-0.12, 0.52), (-0.30, 0.74)]))
    head = near_line(u, v, curve([(-1.0, 0.38), (-0.62, 0.32), (-0.18, 0.18), (0.24, 0.0), (0.62, -0.24)]))
    life = near_line(u, v, curve([(-1.0, 0.40), (-0.60, 0.28), (-0.26, 0.04), (-0.10, -0.32), (-0.14, -0.70), (-0.24, -1.0)]))
    folds = smooth(np.minimum(np.minimum(heart, head * 1.15), life), 0.016, 0.040)
    glow = FILL * (1 - smooth(edge, 0.92, 1.08)) * (1 - 0.5 * hollow)
    return shrink(np.maximum(lines * folds, glow))


def glow(cell):
    """A round, soft light that fades to nothing at the rim."""
    x, y = grid(cell, 2 * SPAN, 2 * SPAN)
    r = np.hypot(x, y)
    return shrink(np.clip(np.exp(-(r / 0.36) ** 2) - np.exp(-(0.97 / 0.36) ** 2), 0, 1))


def sparkle(cell):
    """Four long points and four short ones, with a bright heart."""
    x, y = grid(cell, 2 * SPAN, 2 * SPAN)
    a, b = np.abs(x), np.abs(y)
    c, d = (a + b) / 2 ** 0.5, np.abs(a - b) / 2 ** 0.5

    def ray(along, across, reach, girth):
        t = np.clip(1 - along / reach, 0, 1)
        return np.clip(1 - across / (girth * t ** 1.6 + 1e-6), 0, 1) ** 0.8 * smooth(t, 0, 0.25)

    rays = np.maximum(np.maximum(ray(a, b, 0.95, 0.12), ray(b, a, 0.95, 0.12)), 0.8 * ray(c, d, 0.42, 0.08))
    return shrink(np.clip(np.maximum(rays, 0) + 0.9 * np.exp(-(np.hypot(x, y) / 0.13) ** 2), 0, 1))


def draw():
    """{cell: alpha} for the whole atlas."""
    swing = curve([(0.02, 0.24), (0.10, -0.10), (0.36, -0.62), (0.86, -1.30)])
    swing_back = [(-px, py) for px, py in swing]
    short = curve([(-0.04, 0.34), (0.02, 0.06), (-0.02, -0.22)])
    tent = curve([(0.0, 0.10), (0.03, -0.40), (0.0, -1.6)])
    wide = curve([(0.10, 0.34), (-0.06, 0.02), (-0.40, -0.56), (-1.10, -1.40)])
    return {
        "palm": palm("palm", 8.4, 8.8, 0.31, 51),
        "tipLoop": fingertip("tipLoop", 1.7, 2.3, 0.192, swing,
                             [(-0.45, 0.62, 1), (0.52, 0.34, -1), (-0.42, -0.50, 1), (0.10, -0.86, -1)], 11),
        "tipWhorl": fingertip("tipWhorl", 1.7, 2.3, 0.192, short,
                              [(0.50, 0.62, 1), (-0.52, 0.30, -1), (-0.38, -0.66, 1), (0.42, -0.58, -1)], 23),
        "thumb": fingertip("thumb", 2.1, 2.8, 0.205, wide,
                           [(0.66, 0.66, -1), (-0.60, 0.52, 1), (0.62, -0.34, -1), (0.28, -0.96, 1), (0.0, 0.98, 1)], 37),
        "tipArch": fingertip("tipArch", 1.7, 2.3, 0.192, tent,
                             [(0.48, 0.50, 1), (-0.50, 0.10, -1), (0.46, -0.44, -1), (-0.30, 0.78, 1)], 41),
        "fingerA": finger("fingerA", 1.7, 7.0, 0.20, swing_back, [(0.40, 0.44, 1), (-0.44, 0.30, -1)], 0.22, 61),
        "fingerB": finger("fingerB", 1.7, 7.0, 0.20, short, [(0.44, 0.44, 1), (-0.42, -0.50, -1)], 0.12, 67),
        "fingerC": finger("fingerC", 1.7, 7.0, 0.20, swing, [(-0.40, 0.48, 1), (0.46, 0.26, -1)], -0.16, 71),
        "fingerD": finger("fingerD", 1.7, 7.0, 0.20, tent, [(0.42, 0.30, 1), (-0.44, 0.20, -1)], -0.24, 79),
        "glow": glow("glow"),
        "sparkle": sparkle("sparkle"),
    }


def main():
    atlas = np.zeros((ATLAS, ATLAS), np.uint8)
    for name, alpha in draw().items():
        x, y, w, h = CELLS[name]
        atlas[y:y + h, x:x + w] = np.uint8(np.clip(alpha, 0, 1) * 255 + 0.5)
    white = np.full_like(atlas, 255)
    out = sys.argv[1] if len(sys.argv) > 1 else OUT
    Image.fromarray(np.dstack([white, white, white, atlas]), "RGBA").save(out)
    print("wrote", out, os.path.getsize(out), "bytes")


if __name__ == "__main__":
    main()
