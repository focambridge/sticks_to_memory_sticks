"""Make the presentation's figures: 1600x1000 PNGs on white, from the PDF's figures.

The charts are redrawn from the numbers in the PDF (same curves, tangents and
annotations, higher resolution, no baked-in titles or captions) so every
image shares one size and one plot frame. The engraving is the PDF's own
image, cleaned and centred.

Usage: python3 make_figures.py <engraving.png> <out-dir>
"""
import sys
from pathlib import Path

import matplotlib
matplotlib.use("Agg")
import matplotlib.pyplot as plt
import numpy as np
from PIL import Image, ImageFilter, ImageOps

W, H, DPI = 8, 5, 200            # 1600 x 1000 px
BLUE = "#3a56a5"
RED = "#b0392e"                  # flat tangents
ORANGE = "#d4892a"               # leaning tangents
INK = "#222222"
GREY = "#8c8c8c"
FRAME = (0.12, 0.14, 0.84, 0.80)  # left, bottom, width, height: same plot frame on every chart

plt.rcParams.update({
    "font.family": "DejaVu Sans",
    "font.size": 15,
    "axes.labelsize": 16,
    "axes.edgecolor": INK,
    "axes.labelcolor": INK,
    "xtick.color": INK,
    "ytick.color": INK,
    "axes.spines.top": False,
    "axes.spines.right": False,
    "savefig.facecolor": "white",
})


def new_axes():
    fig = plt.figure(figsize=(W, H), dpi=DPI, facecolor="white")
    ax = fig.add_axes(FRAME)
    return fig, ax


def save(fig, path):
    fig.savefig(path, dpi=DPI, facecolor="white")
    plt.close(fig)
    im = Image.open(path).convert("RGB")
    assert im.size == (1600, 1000), im.size
    im.save(path, optimize=True)


def tangent(ax, x0, y0, slope, half, color, lw=4):
    xs = np.array([x0 - half, x0 + half])
    ax.plot(xs, y0 + slope * (xs - x0), color=color, lw=lw, solid_capstyle="round", zorder=3)
    ax.plot([x0], [y0], "o", color=color, ms=10, zorder=4)


def quadratic(out):
    fig, ax = new_axes()
    t = np.linspace(0, 6, 400)
    ax.plot(t, -t**2 + 6 * t, color=BLUE, lw=3.5)
    tangent(ax, 3, 9, 0, 0.9, RED)
    tangent(ax, 5, 5, -4, 0.7, ORANGE)
    ax.annotate("flat tangent\n(t = 3, the peak)", (3, 9), xytext=(3.15, 10.0), color=RED, fontsize=14)
    ax.annotate("leaning tangent\n(t = 5)", (5, 5), xytext=(5.15, 5.6), color=ORANGE, fontsize=14)
    ax.set_xlim(-0.3, 6.6)
    ax.set_ylim(-1, 12)
    ax.set_xlabel("time (seconds)")
    ax.set_ylabel("height (metres)")
    save(fig, out)


def cubic(out):
    fig, ax = new_axes()
    x = np.linspace(-2.3, 2.3, 400)
    ax.plot(x, x**3 - 3 * x, color=BLUE, lw=3.5)
    tangent(ax, -1, 2, 0, 0.6, RED)
    tangent(ax, 1, -2, 0, 0.6, RED)
    ax.annotate("flat tangent\n(hilltop)", (-1, 2), xytext=(-0.9, 2.5), color=RED, fontsize=14)
    ax.annotate("flat tangent\n(dip)", (1, -2), xytext=(1.1, -1.4), color=RED, fontsize=14)
    ax.set_xlim(-2.5, 2.5)
    ax.set_ylim(-5.8, 5.8)
    ax.set_xlabel("distance along the road (km, centred)")
    ax.set_ylabel("elevation change (m)")
    save(fig, out)


def bayes_bars(out):
    ps = np.array([0.3, 0.5, 0.7])
    like = ps**8 * (1 - ps)**2
    post = like / like.sum()
    fig, ax = new_axes()
    x = np.arange(3)
    w = 0.36
    ax.bar(x - w / 2, [1 / 3] * 3, w, color=GREY, label="belief before (prior)")
    ax.bar(x + w / 2, post, w, color=BLUE, label="belief after 8 heads in 10 flips")
    for xi, v in zip(x, post):
        ax.text(xi + w / 2, v + 0.015, f"{v:.0%}" if v >= 0.01 else "<1%", ha="center", color=BLUE, fontsize=14)
    ax.set_xticks(x, ["p = 0.3\n(rigged tails)", "p = 0.5\n(fair)", "p = 0.7\n(rigged heads)"])
    ax.set_ylim(0, 0.95)
    ax.set_ylabel("belief (probability)")
    ax.legend(loc="upper left", frameon=False, fontsize=14)
    save(fig, out)
    return post


def bayes_curve(out):
    p = np.linspace(0, 1, 500)
    k = 495.0                       # 1 / B(9, 3): makes p^8 (1-p)^2 a density
    d = k * p**8 * (1 - p)**2
    fig, ax = new_axes()
    ax.fill_between(p, d, color=BLUE, alpha=0.08)
    ax.plot(p, d, color=BLUE, lw=3.5)
    peak = k * 0.8**8 * 0.2**2
    tangent(ax, 0.8, peak, 0, 0.12, RED)
    y5 = k * 0.5**8 * 0.5**2
    s5 = k * (8 * 0.5**7 * 0.5**2 - 2 * 0.5**8 * 0.5)
    tangent(ax, 0.5, y5, s5, 0.09, ORANGE)
    ax.annotate("flat tangent\n(most believed: p = 0.8)", (0.8, peak), xytext=(0.47, 3.55), color=RED, fontsize=14)
    ax.annotate("steep tangent\n(p = 0.5 is losing belief fast)", (0.5, y5), xytext=(0.03, 1.25), color=ORANGE, fontsize=14)
    ax.set_xlim(-0.03, 1.03)
    ax.set_ylim(0, 4.4)
    ax.set_xlabel("possible true rate of heads, p")
    ax.set_ylabel("belief density")
    save(fig, out)


def descent(out):
    xs = np.array([1, 2, 3, 4])      # hours studied: sum of squares 30, so the error curve is 30 (w - 2)^2
    ys = 2 * xs                      # exam scores in the toy data: the best multiplier is w = 2
    loss = lambda w: ((ys - w * xs) ** 2).sum()
    grad = lambda w: (-2 * xs * (ys - w * xs)).sum()
    wgrid = np.linspace(-0.55, 4, 400)
    fig, ax = new_axes()
    ax.plot(wgrid, [loss(w) for w in wgrid], color=BLUE, lw=3.5)
    w, path = 0.0, [0.0]
    for _ in range(12):
        w = w - 0.01 * grad(w)
        path.append(w)
    for a, b in zip(path[:5], path[1:6]):
        ax.annotate("", (b, loss(b)), (a, loss(a)), arrowprops=dict(arrowstyle="->", color=GREY, lw=1.8))
    tangent(ax, 0, loss(0), grad(0), 0.32, RED)
    tangent(ax, path[-1], loss(path[-1]), 0, 0.35, ORANGE)
    ax.annotate("steep tangent\n(first guess, w = 0)", (0, loss(0)), xytext=(0.12, 135), color=RED, fontsize=14)
    ax.annotate(f"flat tangent\n(settled, w ≈ {path[-1]:.2f})", (path[-1], 0), xytext=(1.0, 62), color=ORANGE, fontsize=14,
                arrowprops=dict(arrowstyle="-", color=ORANGE, lw=1.2, shrinkB=8))
    ax.set_xlim(-0.7, 4.2)
    ax.set_ylim(-8, 200)
    ax.set_xlabel("guessed slope w (predicted score per hour studied)")
    ax.set_ylabel("total error (loss)")
    save(fig, out)
    return path[-1]


def triad(out):
    """The core idea: a fixed pin, the curve its stick traces, the stick as the tangent."""
    fig = plt.figure(figsize=(W, H), dpi=DPI, facecolor="white")
    ax = fig.add_axes((0.03, 0.03, 0.94, 0.94))
    ax.set_axis_off()
    x = np.linspace(-1.5, 1.78, 300)
    ax.plot(x, 1 + x**2, color=BLUE, lw=4, zorder=2)
    marks = np.linspace(-1.45, 1.75, 22)
    ax.plot(marks, 1 + marks**2, "o", color=BLUE, ms=4.5, zorder=2)
    ax.plot([-0.12, 1.6], [-0.24, 3.2], color=ORANGE, lw=6, solid_capstyle="round", zorder=3)  # y = 2x, tangent at (1, 2)
    ax.plot([1], [2], "o", color=ORANGE, ms=15, zorder=4)
    ax.plot([0], [0], "o", color=INK, ms=22, zorder=5)
    ax.plot([0], [0], "o", color="white", ms=8, zorder=6)
    ax.text(0.16, -0.32, "constraint", color=INK, fontsize=24, va="center")
    ax.text(0.16, -0.62, "something fixed", color=GREY, fontsize=17, va="center")
    ax.text(-1.1, 4.1, "curve", color=BLUE, fontsize=24)
    ax.text(-1.1, 3.78, "the shape that follows", color=GREY, fontsize=17)
    ax.text(1.2, 1.55, "tangent", color=ORANGE, fontsize=24)
    ax.text(1.2, 1.23, "its lean at one point", color=GREY, fontsize=17)
    ax.set_xlim(-1.75, 2.95)
    ax.set_ylim(-0.95, 4.6)
    save(fig, out)


def engraving(src, out):
    im = Image.open(src).convert("L")
    px = im.load()
    w, h = im.size
    for yy in range(h - 36, h):          # remove a stray grey badge in the bottom-left corner
        for xx in range(15):
            if px[xx, yy] > 70:
                px[xx, yy] = 255
    im = ImageOps.autocontrast(im, cutoff=1)
    im = im.point(lambda v: 255 if v > 232 else v)
    scale = 940 / h
    big = im.resize((round(w * scale), 940), Image.LANCZOS).filter(ImageFilter.UnsharpMask(radius=2, percent=80, threshold=2))
    canvas = Image.new("RGB", (1600, 1000), "white")
    canvas.paste(big.convert("RGB"), ((1600 - big.width) // 2, 30))
    canvas.save(out, optimize=True)


if __name__ == "__main__":
    src, outdir = Path(sys.argv[1]), Path(sys.argv[2])
    outdir.mkdir(parents=True, exist_ok=True)
    triad(outdir / "core-idea.png")
    engraving(src, outdir / "van-schooten.png")
    quadratic(outdir / "quadratic.png")
    cubic(outdir / "cubic.png")
    post = bayes_bars(outdir / "bayes-three-guesses.png")
    bayes_curve(outdir / "bayes-curve.png")
    settled = descent(outdir / "gradient-descent.png")
    print("posterior", [round(v, 4) for v in post], "settled w", round(settled, 4))
