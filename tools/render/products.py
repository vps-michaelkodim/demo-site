"""The five printed toys and the Playbox set."""

import math

import bpy
import numpy as np

from lib import (COLORS, ball, cone, ellipsoid, group, material, mesh, mix, put, rgb, smax, smin,
                 sphere, tube)


def tones(color):
    base = rgb(COLORS[color])
    return base, mix(base, np.ones(3), 0.45), base * 0.55


def plastic(c):
    return material(c, layers=0.55, sss=0)


def roller(color):
    base, light, _ = tones(color)
    g = (1 + 5**0.5) / 2
    verts = [(x, y, z) for x in (-1, 1) for y in (-1, 1) for z in (-1, 1)]
    for a in (-1 / g, 1 / g):
        for b in (-g, g):
            verts += [(0, a, b), (a, b, 0), (b, 0, a)]
    verts = np.array(verts) / 3**0.5
    edges = [(i, j) for i in range(20) for j in range(i) if abs(np.linalg.norm(verts[i] - verts[j]) - 0.7136) < 0.01]

    def sdf(p):
        r = np.sqrt(p[0] ** 2 + p[1] ** 2 + p[2] ** 2) + 1e-6
        q = [p[i] / r for i in range(3)]
        d = np.float32(9)
        for i, j in edges:
            d = smin(d, cone(q, verts[i], verts[j], 0.085, 0.085), 0.06)
        return smax(d * 0.9, np.abs(r - 0.97) - 0.07, 0.05)

    cage = put(mesh("cage", sdf, ((-1.1,) * 3, (1.1,) * 3), 190, cache=True), plastic(base))
    inner = put(ball("inner", (0.08, -0.05, -0.42), 0.46), plastic(light))
    return group([cage, inner], rot=(0, 0, 14)), 1.04


def spring(color):
    base, _, _ = tones(color)
    pts, turns, n = [], 6.5, 900
    for i in range(n):
        t = i / (n - 1)
        a = t * turns * math.tau
        r = 0.72 + 0.05 * math.cos(t * math.tau)
        pts.append((r * math.cos(a), r * math.sin(a), mix(-1.2, 1.2, t)))
    ob = put(tube("spring", pts, 0.1, res=8), material(base, layers=0.4, pitch=0.026, sss=0))
    return group([ob], rot=(0, 68, 24)), 0.95


def ufo(color):
    base, light, dark = tones(color)

    def body(p):
        r = np.sqrt(p[0] ** 2 + p[1] ** 2)
        d = ellipsoid(p, (0, 0, 0), (1.3, 1.3, 0.34))
        d = smin(d, cone(p, (0, 0, -0.2), (0, 0, -0.5), 0.3, 0.07), 0.2)
        d = smax(d, -(np.sqrt((r - 0.98) ** 2 + (p[2] - 0.29) ** 2) - 0.05), 0.04)
        a = np.arctan2(p[1], p[0])
        k = math.tau / 10
        a = (a + k / 2) % k - k / 2
        return smax(d, -(np.sqrt((r * np.cos(a) - 1.3) ** 2 + (r * np.sin(a)) ** 2 + p[2] ** 2) - 0.13), 0.04)

    disc = put(mesh("disc", body, ((-1.4, -1.4, -0.65), (1.4, 1.4, 0.45)), 230, cache=True), plastic(base))
    dome = put(mesh("dome", lambda p: ellipsoid(p, (0, 0, 0.2), (0.6, 0.6, 0.56)), ((-0.7, -0.7, -0.4), (0.7, 0.7, 0.85)), 120, cache=True), plastic(light))
    eyes = [put(ball("eye", (x, -0.53, 0.42), 0.07, (0.8, 0.5, 1.2)), material("#1C1C1C", rough=0.2)) for x in (-0.17, 0.17)]
    ears = [put(mesh("ear", lambda p, x=x: cone(p, (x * 0.3, 0, 0.62), (x * 0.42, 0, 0.93), 0.17, 0.04, 0.6), ((-0.7, -0.3, 0.3), (0.7, 0.3, 1.1)), 110, cache=True), plastic(light)) for x in (-1, 1)]
    return group([disc, dome, *eyes, *ears], rot=(13, 13, 0)), 0.72


def treats(seed, places, s=0.15):
    """Fish-shaped treats at `places`."""
    rng = np.random.default_rng(seed)
    m = material("#C98A4B", rough=0.75, layers=0.0)

    def sdf(p):
        body = ellipsoid(p, (0, 0, 0), (0.95, 0.35, 0.6))
        tail = np.minimum(cone(p, (0.8, 0, 0), (1.35, 0, 0.45), 0.12, 0.2), cone(p, (0.8, 0, 0), (1.35, 0, -0.45), 0.12, 0.2))
        return smax(smin(body, tail, 0.25), -sphere(p, (-0.5, -0.35, 0.15), 0.12), 0.05)

    src = put(mesh("treat", sdf, ((-1.2, -0.7, -0.9), (1.7, 0.7, 0.9)), 80, cache=True), m)
    out = []
    for i, c in enumerate(places):
        o = src if i == 0 else src.copy()
        if i:
            bpy.context.collection.objects.link(o)
        o.location = c
        o.scale = (s,) * 3
        o.rotation_euler = rng.uniform(-0.7, 0.7, 3) + np.array([0, rng.uniform(0, 6.28), 0])
        out.append(o)
    return out


def snack(color, spill=True):
    base, light, dark = tones(color)
    hole = np.array([0.18, -0.93, -0.12])

    def shell(p):
        d = sphere(p, (0, 0, 0), 1)
        d = smax(d, -sphere(p, (0, 0, 0), 0.87), 0.02)
        d = smax(d, -cone(p, hole * 0.6, hole * 1.4, 0.37, 0.37), 0.06)
        for a in range(5):
            t = a / 5 * math.tau + 0.3
            q = (math.cos(t) * 0.55, math.sin(t) * 0.55, 0.85)
            d = smax(d, -cone(p, np.array(q) * 0.7, np.array(q) * 1.3, 0.1, 0.1), 0.03)
        return smax(d, -(np.abs(p[2] - 0.42) - 0.018 + np.maximum(0, 0.95 - np.sqrt(p[0] ** 2 + p[1] ** 2 + p[2] ** 2))), 0.02)

    ob = put(mesh("shell", shell, ((-1.05,) * 3, (1.05,) * 3), 210, cache=True), plastic(base))
    ears = [put(mesh("ear", lambda p, x=x: cone(p, (x * 0.5, 0, 0.72), (x * 0.68, 0, 1.12), 0.24, 0.06, 0.6), ((-1, -0.4, 0.3), (1, 0.4, 1.3)), 120, cache=True), plastic(light)) for x in (-1, 1)]
    ring = [
        (hole / np.linalg.norm(hole) * 0.93 + 0.40 * (math.cos(t) * np.array([0.98, 0.19, 0]) + math.sin(t) * np.array([0.02, -0.12, 0.99])))
        for t in np.linspace(0, math.tau, 80, endpoint=False)
    ]
    rim = put(tube("rim", ring, 0.055, cyclic=True), plastic(light))
    inside = treats(3, [(0.06, -0.55, -0.42), (0.27, -0.52, -0.4), (0.18, -0.45, -0.32), (-0.05, -0.4, -0.35), (0.32, -0.35, -0.3)], 0.17)
    obs = [ob, rim, *ears, *inside]
    if spill:
        obs += treats(8, [(0.35, -1.25, -0.9), (0.85, -1.0, -0.9), (-0.15, -1.3, -0.9)], 0.15)
    return group(obs, rot=(0, 0, 8)), 1.0


def bob(color):
    base, light, dark = tones(color)

    def body(p):
        d = ellipsoid(p, (0, 0, -0.35), (0.88, 0.88, 0.8))
        d = smin(d, ellipsoid(p, (0, 0, 0.55), (0.66, 0.62, 0.58)), 0.22)
        for x in (-1, 1):
            ear = cone(p, (x * 0.34, 0, 0.92), (x * 0.5, 0, 1.42), 0.24, 0.05, 0.6)
            d = smin(d, smax(ear, -cone(p, (x * 0.36, -0.17, 0.95), (x * 0.48, -0.1, 1.3), 0.14, 0.03, 0.6), 0.03), 0.08)
        return d

    def paint(p):
        belly = np.clip((1 - np.sqrt((p[0] / 0.52) ** 2 + ((p[2] + 0.38) / 0.52) ** 2)) * 14, 0, 1) * (p[1] < 0)
        return mix(base, light, belly[:, None])

    ob = put(mesh("bob", body, ((-1, -1, -1.25), (1, 1, 1.6)), 220, paint, cache=True), material(None, layers=0.55, sss=0))
    ink = material("#1C1C1C", rough=0.25)
    face = [put(ball("eye", (x * 0.24, -0.57, 0.62), 0.085, (0.85, 0.5, 1.15)), ink) for x in (-1, 1)]
    face.append(put(ball("nose", (0, -0.635, 0.5), 0.05, (1.3, 0.6, 0.8)), ink))
    for x in (-1, 1):
        face.append(put(tube("mouth", [(x * 0.055 * (1 - math.cos(t)), -0.625 + 0.01 * t, 0.46 - 0.055 * math.sin(t)) for t in np.linspace(0, 3.1, 14)], 0.013), ink))
        for k in (-1, 0, 1):
            face.append(put(tube("whisker", [(x * (0.42 + 0.36 * t), -0.5 + 0.1 * t, 0.5 + k * (0.05 + 0.06 * t)) for t in np.linspace(0, 1, 6)], 0.012), ink))
    return group([ob, *face], rot=(0, 9, -8)), 1.14


def playbox(color):
    kraft = material("#D9B48A", rough=0.85, sss=0)
    inner = material("#F8F6F0", rough=0.9, sss=0)
    ink = material("#1C1C1C", rough=0.8, sss=0)

    def slab(c, s, m, rot=(0, 0, 0)):
        bpy.ops.mesh.primitive_cube_add(size=1, location=c, rotation=rot)
        o = bpy.context.object
        o.scale = s
        bv = o.modifiers.new("b", "BEVEL")
        bv.width = 0.015
        return put(o, m)

    w, d, h, t = 3.1, 1.7, 1.0, 0.05
    parts = [
        slab((0, 0, 0), (w, d, t), kraft),
        slab((0, -d / 2, h / 2), (w, t, h), kraft),
        slab((0, d / 2, h / 2), (w, t, h), inner),
        slab((-w / 2, 0, h / 2), (t, d, h), kraft),
        slab((w / 2, 0, h / 2), (t, d, h), kraft),
        slab((0, d / 2 + 0.34, h + 0.62), (w, t, 1.4), inner, (-0.5, 0, 0)),
        slab((-w / 2 - 0.22, 0, h + 0.16), (t, d * 0.94, 0.55), inner, (0, -0.95, 0)),
        slab((w / 2 + 0.22, 0, h + 0.16), (t, d * 0.94, 0.55), inner, (0, 0.95, 0)),
    ]
    # Paw print on the front of the box.
    paw = [((0, 0.44), (0.2, 0.16)), ((-0.24, 0.62), (0.075, 0.1)), ((-0.085, 0.72), (0.075, 0.1)), ((0.085, 0.72), (0.075, 0.1)), ((0.24, 0.62), (0.075, 0.1))]
    for (x, z), (rx, rz) in paw:
        parts.append(put(ball("paw", (x, -d / 2 - t / 2, z), 1, (rx, 0.006, rz), 32), ink))
    r, _ = roller(color)
    r.scale, r.location = (0.66,) * 3, (-0.88, -0.05, 0.98)
    s, _ = spring(color)
    s.scale, s.location, s.rotation_euler = (0.62,) * 3, (0.12, 0.2, 1.1), (0.12, 0.2, 0.4)
    u, _ = ufo(color)
    u.scale, u.location, u.rotation_euler = (0.6,) * 3, (0.95, -0.1, 1.12), (0.75, 0.3, -0.1)
    return group([*parts, r, s, u], rot=(0, 0, -16), scale=0.86), 0.03


PRODUCTS = {
    "roller": roller,
    "spring": spring,
    "ufo": ufo,
    "snack": snack,
    "bob": bob,
    "playbox": playbox,
}
