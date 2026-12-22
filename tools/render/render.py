"""Render the PAWLAB images with Blender's Cycles engine.

Usage: python render.py OUT_DIR [--scale 1.0] [--only NAME ...]
"""

import argparse
import math
import pathlib

import numpy as np
from PIL import Image

import lib
from cats import cat, paw
from lib import COLORS, ball, cone, group, ground, light, material, mesh, put, reset, shoot, studio, tube
from products import PRODUCTS, plastic, roller, snack, spring, treats

JOBS = {}


def job(name, w, h, alpha=True):
    def wrap(fn):
        JOBS[name] = (fn, w, h, alpha)
        return fn

    return wrap


def fade_edges(path, margin=0.35):
    """Fade the ground shadow so that it doesn't end in a hard line at the image border."""
    a = np.asarray(Image.open(path).convert("RGBA")).copy()
    h, w = a.shape[:2]
    x, y = np.linspace(-1, 1, w)[None, :], np.linspace(-1, 1, h)[:, None]
    k = np.clip((1 - (np.abs(x) ** 3 + np.abs(y) ** 3) ** (1 / 3)) / margin, 0, 1)
    k = k * k * (3 - 2 * k)
    solid = a[..., 3] > 250
    a[..., 3] = np.where(solid, a[..., 3], a[..., 3] * k)
    Image.fromarray(a).save(path)


def product_job(key, color):
    def run(path, w, h):
        ob, bottom = PRODUCTS[key](color)
        cz = {"playbox": 0.62, "bob": 0.12, "snack": 0.02}.get(key, 0)
        ground(-bottom)
        studio(key=(-2.8, -3.6, 6.4), power=400)
        dist = {"playbox": 9.6, "bob": 9.2, "ufo": 8.8, "spring": 8.6, "snack": 8.4}.get(key, 7.8)
        shoot(path, (0, -dist * 0.95, dist * 0.31 + cz), (0, 0, cz), w, h, samples=24)
        fade_edges(path)

    return run


for _key in PRODUCTS:
    for _color in COLORS:
        JOBS[f"{_key}-{_color}"] = (product_job(_key, _color), 800, 800, True)

def detail_job(key, color):
    def run(path, w, h):
        ob, bottom = PRODUCTS[key](color)
        cz = {"playbox": 0.85, "bob": 0.5}.get(key, 0)
        ground(-bottom)
        studio(key=(-2.8, -3.6, 6.4), power=400)
        d = {"playbox": 6.2, "bob": 5.2, "ufo": 6.0}.get(key, 4.7)
        shoot(path, (d * 0.55, -d * 0.7, d * 0.5 + cz), (0, 0, cz), w, h, samples=24)

    return run


for _key in PRODUCTS:
    for _color in COLORS:
        JOBS[f"{_key}-{_color}-detail"] = (detail_job(_key, _color), 800, 800, True)

TABBY = dict(coat="#F5832E", second="#D4530F", patch="#FFF3E2", iris="#C9E04A")


@job("hero-cat", 1500, 1500)
def hero_cat(path, w, h):
    # The left side of the image shows the paw that reaches for the Roller.
    cat(**TABBY, gaze=(-0.62, -0.95, 0.2), pupil=0.85, arms=[((-0.6, 0.0, -1.35), (-1.35, -0.55, -1.0), (-1.95, -0.85, -0.2))])
    studio((0, 0, -0.4), 1.3)
    shoot(path, (-1.6, -11.5, 0.4), (-0.42, 0, -0.62), w, h, lens=92, samples=64)


@job("hero-roller", 800, 800)
def hero_roller(path, w, h):
    g, _ = roller("lavender")
    g.rotation_euler = (0.35, 0.3, 0.5)
    studio()
    shoot(path, (0, -7.4, 1.2), (0, 0, 0), w, h, samples=64)


@job("highlight", 1200, 1200)
def highlight(path, w, h):
    g, _ = snack("lavender", spill=False)
    g.rotation_euler = (0.12, -0.2, 0.05)
    treats(5, [(-1.45, -0.7, 0.75), (1.5, -0.5, 0.95), (1.55, -0.9, -0.55), (-1.35, -0.8, -0.8), (0.55, -1.7, -1.05), (-0.15, 0.6, 1.62)], 0.21)
    studio()
    shoot(path, (0, -9.6, 0.5), (0, 0, 0.08), w, h, lens=86, samples=64)


@job("oskar", 900, 1000)
def oskar(path, w, h):
    def tuxedo(x, y, z):
        return np.clip((0.13 + 0.35 * np.clip(-z + 0.1, 0, 1) - np.abs(x)) / 0.03, 0, 1) * (y < -0.3) * (z < 0.55)

    cat("#4A4F5C", "#4A4F5C", "#FFFDF7", stripes=False, mask=tuxedo, iris="#F2B632", pupil=0.8, gaze=(0.1, -1, 0.12), paws=[(-0.62, -1.05, -1.12), (0.62, -1.05, -1.12)])
    kraft = material("#D3A878", rough=0.9, sss=0)
    import bpy

    def slab(c, s, rot=(0, 0, 0)):
        bpy.ops.mesh.primitive_cube_add(size=1, location=c, rotation=rot)
        bpy.context.object.scale = s
        put(bpy.context.object, kraft)

    slab((0, -0.98, -2.25), (3.2, 0.06, 2))
    slab((0, 1.3, -2.25), (3.2, 0.06, 2))
    slab((-1.6, 0.16, -2.25), (0.06, 2.3, 2))
    slab((1.6, 0.16, -2.25), (0.06, 2.3, 2))
    slab((-1.95, 0.16, -1.1), (0.06, 2.2, 0.85), (0, -0.95, 0))
    slab((1.95, 0.16, -1.1), (0.06, 2.2, 0.85), (0, 0.95, 0))
    studio((0, 0, -0.4), 1.3)
    shoot(path, (0.5, -11, 1.2), (0, 0, -0.5), w, h, lens=98)


@job("luna", 900, 1000)
def luna(path, w, h):
    cat("#2B2A33", "#2B2A33", "#2B2A33", stripes=False, bib=False, iris="#F7E04B", ink="#8A8496", pupil=0.95, gaze=(-0.15, -1, 0.3), whisker="#D8D4E4")
    studio((0, 0, -0.4), 1.3)
    light((-3, 4, 3), (0, 0, 0), 2, 500, (0.8, 0.7, 1))
    light((3.5, 3.5, 2), (0, 0, 0), 2, 400, (0.8, 0.7, 1))
    shoot(path, (-0.8, -11, 0.9), (0, 0, -0.5), w, h, lens=98)


@job("herbert", 900, 1000)
def herbert(path, w, h):
    cat("#E9D9BF", "#C9AE85", "#FFFBF2", iris="#6FB6E0", pupil=0.45, lids=0.62, chub=1.13, gaze=(0, -1, -0.05))
    tie = plastic(lib.rgb("#FF572F"))
    put(mesh("knot", lambda p: cone(p, (0, -0.84, -0.97), (0, -0.88, -1.12), 0.17, 0.1, 0.6), ((-0.4, -1.2, -1.4), (0.4, -0.5, -0.7)), 90), tie)
    put(mesh("tie", lambda p: cone(p, (0, -0.66, -1.15), (0, -0.82, -1.95), 0.1, 0.25, 0.4), ((-0.5, -1.2, -2.4), (0.5, -0.3, -0.9)), 110), tie)
    studio((0, 0, -0.4), 1.3)
    shoot(path, (0.9, -11, 0.7), (0, 0, -0.5), w, h, lens=98)


@job("newsletter-cat", 1000, 700)
def newsletter(path, w, h):
    cat(**TABBY, gaze=(-0.25, -1, 0.35), pupil=0.9, body=False, paws=[(-1.35, -0.8, -0.52), (1.35, -0.8, -0.52)])
    studio((0, 0, 0), 1.3)
    shoot(path, (0, -11, 0.5), (0, 0, 0.22), w, h, lens=112)


@job("success-cat", 900, 900)
def success(path, w, h):
    cat(**TABBY, closed=True, arms=[((-0.6, -0.1, -1.3), (-0.85, -0.65, -1.55), (-0.62, -1.15, -1.35)), ((0.6, -0.1, -1.3), (0.85, -0.65, -1.55), (0.62, -1.15, -1.35))])
    g, _ = roller("lavender")
    g.location, g.scale = (0, -1.3, -1.45), (0.52,) * 3
    studio((0, 0, -0.4), 1.3)
    shoot(path, (0.4, -11.5, 0.8), (0, 0, -0.55), w, h, lens=96)


@job("paw", 300, 900)
def paw_arm(path, w, h):
    paw(TABBY["coat"], TABBY["second"], TABBY["patch"])
    studio((0, 0, -1), 1.2)
    shoot(path, (0, -10, -1.2), (0, 0, -1.25), w, h, lens=95)


@job("printer", 1200, 1200, alpha=False)
def printer(path, w, h):
    import bpy

    # A cat-head outline that grows layer by layer.
    pts = []
    for t in np.linspace(0, math.tau, 360, endpoint=False):
        x, y = 1.75 * math.cos(t), 1.4 * math.sin(t)
        for s in (-1, 1):
            a = abs((t - (math.pi / 2 - s * 0.72) + math.pi) % math.tau - math.pi)
            k = max(0, 1 - a / 0.34)
            x, y = x + s * 0.42 * k, y + 0.95 * k
        pts.append((x, y))
    pts = pts[250:] + pts[:250]
    m = material("#FF572F", rough=0.32, sss=0.15)
    lh, n = 0.115, 12
    for i in range(n):
        part = pts if i < n - 1 else pts[: 332]
        put(tube("bead", [(x, y, (i + 0.5) * lh) for x, y in part], 0.072, cyclic=i < n - 1), m)
    tip = np.array([*pts[331], n * lh - 0.0])

    bpy.ops.mesh.primitive_plane_add(size=60, location=(0, 0, 0))
    put(bpy.context.object, material("#2A2830", rough=0.55, sss=0))
    bpy.ops.mesh.primitive_plane_add(size=60, location=(0, 9, 0), rotation=(math.pi / 2, 0, 0))
    put(bpy.context.object, material("#B9A3FF", rough=0.9, sss=0))

    brass = material("#E0A640", rough=0.22, metal=1, sss=0)
    steel = material("#C9CCD2", rough=0.3, metal=1, sss=0)

    def turned(z0, z1, r0, r1, mat, verts=64):
        bpy.ops.mesh.primitive_cone_add(vertices=verts, radius1=r0, radius2=r1, depth=z1 - z0, location=tip + np.array([0, 0, (z0 + z1) / 2]))
        o = bpy.context.object
        bv = o.modifiers.new("b", "BEVEL")
        bv.width, bv.segments = 0.02, 3
        put(o, mat)

    turned(0.0, 0.42, 0.1, 0.42, brass)
    turned(0.42, 0.85, 0.56, 0.56, brass, 6)
    turned(0.85, 1.0, 0.3, 0.3, steel)
    bpy.ops.mesh.primitive_cube_add(size=1, location=tip + np.array([0.25, 0.1, 1.45]))
    o = bpy.context.object
    o.scale = (1.7, 1.25, 0.9)
    bv = o.modifiers.new("b", "BEVEL")
    bv.width, bv.segments = 0.03, 3
    put(o, steel)
    studio((0, 0, 1), 1.1)
    shoot(path, tip + np.array([-3.4, -7.6, 2.3]), tip + np.array([0.12, 0, -0.1]), w, h, lens=78, samples=64, transparent=False, fstop=0.35, focus=tip)


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("out", type=pathlib.Path)
    ap.add_argument("--scale", type=float, default=1)
    ap.add_argument("--only", nargs="*", help="image names, for example hero-cat or ufo-lime")
    args = ap.parse_args()
    args.out.mkdir(parents=True, exist_ok=True)
    for name in args.only or JOBS:
        fn, w, h, alpha = JOBS[name]
        reset()
        png = (args.out / f"{name}.png").resolve()
        fn(png, int(w * args.scale), int(h * args.scale))
        img = Image.open(png).convert("RGBA" if alpha else "RGB")
        img.save(args.out / f"{name}.webp", quality=84, method=6)
        img.resize((img.width // 2, img.height // 2), Image.LANCZOS).save(args.out / f"{name}-sm.webp", quality=82, method=6)
        png.unlink()
        print("rendered", name, flush=True)


if __name__ == "__main__":
    main()
