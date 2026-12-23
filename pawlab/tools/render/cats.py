"""Cats, modeled as if they came out of the same printer as the toys."""

import math

import numpy as np

from lib import ball, cone, ellipsoid, group, material, mesh, mix, put, rgb, smax, smin, sphere, tube


def step(x, soft=0.02):
    return np.clip(x / soft * 0.5 + 0.5, 0, 1)


def limb(p, a, b, c):
    d = smin(cone(p, a, b, 0.33, 0.25), cone(p, b, c, 0.25, 0.23), 0.12)
    c = np.array(c, float)
    f = (c - np.array(b, float)) / np.linalg.norm(np.array(c) - np.array(b))
    d = smin(d, sphere(p, c, 0.29), 0.1)
    side = np.cross(f, (0, 1, 0))
    side = side / (np.linalg.norm(side) + 1e-6)
    for k in (-1, 0, 1):
        t = c + f * (0.22 - 0.04 * abs(k)) + side * 0.17 * k + np.array([0, -0.06, 0])
        d = smin(d, sphere(p, t, 0.115), 0.035)
    return d


def sock(v, elbow, paw):
    """White paint from just behind the paw to the toe tips."""
    f = np.array(paw, float) - np.array(elbow, float)
    f /= np.linalg.norm(f)
    return step(0.42 - np.sqrt(sum((v[i] - paw[i] - 0.14 * f[i]) ** 2 for i in range(3))))


def cat(coat, second, patch, stripes=True, bib=True, iris="#B7D63A", gaze=(0, -1, 0), pupil=0.5,
        lids=0.0, closed=False, body=True, arms=(), paws=(), chub=1.0, whisker="#FFFDF7", ink="#1C1C1C", mask=None):
    """Build a cat with its head at the origin, facing -y.

    `arms` holds (shoulder, elbow, paw) points. `lids` closes the upper eyelids from 0 to 1.
    """
    c1, c2, c3 = rgb(coat), rgb(second), rgb(patch)
    pink = rgb("#F59A9A")
    ear_in = [((x * 0.6, -0.2, 0.62), (x * 0.76, -0.12, 1.08)) for x in (-1, 1)]

    def sdf(p):
        d = ellipsoid(p, (0, 0, 0), (1.02 * chub, 0.85, 0.82))
        for x in (-1, 1):
            d = smin(d, sphere(p, (x * 0.44 * chub, -0.3, -0.27), 0.47), 0.2)
            d = smin(d, sphere(p, (x * 0.15, -0.76, -0.27), 0.2), 0.1)
            i = 0 if x < 0 else 1
            ear = cone(p, (x * 0.58, 0.0, 0.5), (x * 0.8, 0.02, 1.17), 0.4, 0.05, 0.55)
            ear = smax(ear, -cone(p, *ear_in[i], 0.24, 0.03, 0.6), 0.05)
            d = smin(d, ear, 0.1)
        d = smin(d, sphere(p, (0, -0.68, -0.46), 0.16), 0.12)
        if body:
            d = smin(d, ellipsoid(p, (0, 0.28, -1.75), (0.92 * chub, 0.78, 1.25)), 0.2)
        for a in arms:
            d = smin(d, limb(p, *a), 0.12)
        for c in paws:
            d = np.minimum(d, limb(p, (c[0], c[1] + 0.9, c[2] - 0.5), (c[0], c[1] + 0.4, c[2] - 0.05), c))
        return d

    def paint(v):
        x, y, z = v
        t = np.zeros(len(x))
        if stripes:
            top = [step(0.05 - np.abs(np.abs(x) - o) + 0.03 * (z - 0.4)) * step(z - lo) for o, lo in ((0, 0.4), (0.2, 0.34), (0.4, 0.44))]
            wave = np.sin((z + 0.35 * np.abs(x) + 0.05 * np.sin(5 * x)) * 15)
            side = step(wave - 0.35, 0.3) * step(np.abs(x) - 0.74) * (z < 0.35) * (z > -0.8)
            torso = step(np.sin((z + 0.25 * np.abs(x)) * 11) - 0.3, 0.3) * (z < -0.95) * step(np.abs(x) - 0.42)
            t = np.clip(sum(top) * (z < 1) * (y < 0.6) + side + torso, 0, 1)
        col = mix(c1, c2, t[:, None])
        w = step(1 - np.sqrt((x / 0.4) ** 2 + ((z + 0.36) / 0.27) ** 2), 0.06) * (y < -0.4)
        if bib:
            w = np.maximum(w, step(1 - np.sqrt((x / 0.5) ** 2 + ((z + 1.35) / 0.75) ** 2), 0.06) * (y < 0.1))
        if mask:
            w = np.maximum(w, mask(x, y, z))
        for a in arms:
            w = np.maximum(w, sock(v, a[1], a[2]))
        for c in paws:
            w = np.maximum(w, sock(v, (c[0], c[1] + 0.4, c[2] - 0.05), c))
        col = mix(col, c3, w[:, None])
        p = np.zeros(len(x))
        for a, b in ear_in:
            p = np.maximum(p, step(0.012 - np.abs(cone(v, a, b, 0.24, 0.03, 0.6)), 0.02) * (z > 0.62))
        return mix(col, pink, p[:, None])

    pts = [q for a in arms for q in a] + list(paws)
    lo = [min([-1.25, *[q[i] - 0.6 for q in pts]]) if i == 0 else 0 for i in range(3)]
    hi = [max([1.25, *[q[0] + 0.6 for q in pts]]), 1.15, 1.3]
    lo[1] = min([-1.1, *[q[1] - 0.6 for q in pts]])
    lo[2] = -2.6 if body else min([-0.9, *[q[2] - 0.7 for q in paws]])
    skin = put(mesh("cat", sdf, (lo, hi), 270, paint), material(None, rough=0.55, layers=0.5, pitch=0.032))

    obs = [skin]
    g = np.array(gaze, float)
    g /= np.linalg.norm(g)
    ink = material(ink, rough=0.3)
    for s in (-1, 1):
        e = np.array([s * 0.37, -0.63, 0.08])
        if closed:
            arc = [(e[0] + 0.19 * math.cos(t), -0.8 - 0.02 * math.sin(t) + 0.12 * abs(math.cos(t)) * 0.4, e[2] - 0.02 + 0.13 * math.sin(t)) for t in np.linspace(0.15, 2.99, 20)]
            obs.append(put(tube("eye", arc, 0.028), ink))
            continue
        i_col, black = rgb(iris), rgb("#121212")

        def eye_paint(v, e=e):
            d = (v - e[:, None]) / 0.25
            f = d.T @ g
            up = np.array([0, 0, 1]) - g * g[2]
            up /= np.linalg.norm(up)
            side = np.cross(g, up)
            u, w = d.T @ side, d.T @ up
            ring = step(f - 0.5, 0.05)
            pup = step(1 - np.sqrt((u / (0.62 * pupil)) ** 2 + (w / 0.62) ** 2), 0.12) * (f > 0)
            c = mix(black, i_col * (0.75 + 0.35 * np.clip(-w, -1, 1))[:, None], ring[:, None])
            return mix(c, black, pup[:, None])

        lo_e, hi_e = e - 0.28, e + 0.28
        obs.append(put(mesh("eye", lambda p, e=e: sphere(p, e, 0.25), (lo_e, hi_e), 110, eye_paint), material(None, rough=0.06, sss=0, coat=1)))
        if lids:
            cut = 0.25 - lids * 0.42
            lid = mesh("lid", lambda p, e=e, cut=cut, s=s: smax(sphere(p, e, 0.275), e[2] + cut - p[2] + 0.12 * s * (p[0] - e[0]), 0.03), (lo_e - 0.05, hi_e + 0.05), 110)
            obs.append(put(lid, material(coat, rough=0.55, layers=0.5, pitch=0.032)))
    obs.append(put(ball("nose", (0, -0.945, -0.16), 0.085, (1.25, 0.7, 0.8)), material("#E8737B", rough=0.3)))
    for s in (-1, 1):
        obs.append(put(tube("mouth", [(s * 0.085 * (1 - math.cos(t)), -0.955 + 0.02 * t, -0.27 - 0.075 * math.sin(t)) for t in np.linspace(0, 2.9, 16)], 0.016), ink))
        for k in (-1, 0, 1):
            obs.append(put(tube("whisker", [(s * (0.3 + 1.0 * t), -0.84 + 0.25 * t, -0.24 + k * (0.05 + 0.17 * t) - 0.12 * t * t, 1 - 0.75 * t) for t in np.linspace(0, 1, 14)], 0.017), material(whisker, rough=0.4)))
    return group(obs)


def paw(coat, second, patch):
    """A single arm that reaches up along z, seen from behind."""
    c1, c2, c3 = rgb(coat), rgb(second), rgb(patch)
    a, b, c = (0, 0, -3.2), (0, 0, -1.2), (0, 0, 0)

    def paint(v):
        col = mix(c1, c2, (step(np.sin(v[2] * 9) - 0.35, 0.3) * (v[2] < -0.5))[:, None])
        return mix(col, c3, sock(v, b, c)[:, None])

    ob = mesh("paw", lambda p: limb(p, a, b, c), ((-0.6, -0.6, -3.6), (0.6, 0.6, 0.6)), 300, paint)
    return put(ob, material(None, rough=0.55, layers=0.5, pitch=0.032))
