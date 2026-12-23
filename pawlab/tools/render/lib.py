"""Geometry, material, and scene helpers for the PAWLAB renderings."""

import math

import bpy
import numpy as np
from mathutils import Vector
from skimage.measure import marching_cubes

COLORS = {
    "tangerine": "#FF572F",
    "lavender": "#B49CFF",
    "lime": "#C6EE3A",
    "ocean": "#2F8FE8",
    "bubblegum": "#FF86BE",
}


def rgb(hex_color):
    c = [int(hex_color[i : i + 2], 16) / 255 for i in (1, 3, 5)]
    return np.array([v / 12.92 if v <= 0.04045 else ((v + 0.055) / 1.055) ** 2.4 for v in c])


def mix(a, b, t):
    return a + (b - a) * t


# Signed distance functions. `p` is a tuple of x, y, z arrays.


def smin(a, b, k):
    h = np.clip(0.5 + 0.5 * (b - a) / k, 0, 1)
    return b + (a - b) * h - k * h * (1 - h)


def smax(a, b, k):
    return -smin(-a, -b, k)


def sphere(p, c, r):
    return np.sqrt((p[0] - c[0]) ** 2 + (p[1] - c[1]) ** 2 + (p[2] - c[2]) ** 2) - r


def ellipsoid(p, c, r):
    q = [(p[i] - c[i]) / r[i] for i in range(3)]
    k0 = np.sqrt(q[0] ** 2 + q[1] ** 2 + q[2] ** 2)
    k1 = np.sqrt(sum((q[i] / r[i]) ** 2 for i in range(3))) + 1e-6
    return k0 * (k0 - 1) / k1


def cone(p, a, b, ra, rb, flat=1.0):
    """Capsule with a radius that changes from `ra` to `rb`. `flat` < 1 flattens it along y."""
    a, b = np.array(a, float), np.array(b, float)
    d = b - a
    q = [p[i] - a[i] for i in range(3)]
    t = np.clip(sum(q[i] * d[i] for i in range(3)) / d.dot(d), 0, 1)
    dx, dy, dz = (q[i] - d[i] * t for i in range(3))
    return (np.sqrt(dx**2 + (dy / flat) ** 2 + dz**2) - mix(ra, rb, t)) * min(1, flat * 1.3)


_surfaces = {}


def surface(sdf, bounds, n):
    lo, hi = np.array(bounds[0], float), np.array(bounds[1], float)
    step = (hi - lo).max() / n
    axes = [np.arange(lo[i], hi[i] + step, step, dtype=np.float32) for i in range(3)]
    p = np.meshgrid(*axes, indexing="ij", sparse=True)
    field = np.broadcast_to(sdf(p), [len(a) for a in axes])
    v, f, _, _ = marching_cubes(np.array(field, np.float32), 0, spacing=(step,) * 3)
    return v + lo, f


def mesh(name, sdf, bounds, n=170, color=None, cache=False):
    """Turn an SDF into a smooth mesh, with optional vertex colors from `color(p)`.

    `cache` reuses the surface for later calls from the same source line with the same default
    arguments. Use it only for shapes that depend on nothing else.
    """
    if cache:
        key = (sdf.__code__, sdf.__defaults__, bounds, n)
        if key not in _surfaces:
            _surfaces[key] = surface(sdf, bounds, n)
        v, f = _surfaces[key]
    else:
        v, f = surface(sdf, bounds, n)
    me = bpy.data.meshes.new(name)
    me.vertices.add(len(v))
    me.vertices.foreach_set("co", v.astype(np.float32).ravel())
    me.loops.add(f.size)
    me.loops.foreach_set("vertex_index", f[:, ::-1].astype(np.int32).ravel())
    me.polygons.add(len(f))
    me.polygons.foreach_set("loop_start", np.arange(0, f.size, 3, dtype=np.int32))
    me.update(calc_edges=True)
    me.validate()
    me.shade_smooth()
    ob = bpy.data.objects.new(name, me)
    bpy.context.collection.objects.link(ob)
    if color:
        c = np.ones((len(v), 4), np.float32)
        c[:, :3] = color(v.T)
        me.attributes.new("Col", "FLOAT_COLOR", "POINT").data.foreach_set("color", c.ravel())
    # marching_cubes orients faces by gradient; make sure normals point outward.
    if signed_volume(v, f[:, ::-1]) < 0:
        me.flip_normals()
    return ob


def signed_volume(v, f):
    a, b, c = v[f[:, 0]], v[f[:, 1]], v[f[:, 2]]
    return np.einsum("ij,ij->i", a, np.cross(b, c)).sum()


def tube(name, points, radius, cyclic=False, res=6):
    cu = bpy.data.curves.new(name, "CURVE")
    cu.dimensions = "3D"
    cu.bevel_depth = radius
    cu.bevel_resolution = res
    cu.use_fill_caps = True
    sp = cu.splines.new("POLY")
    sp.points.add(len(points) - 1)
    for i, q in enumerate(points):
        sp.points[i].co = (*q[:3], 1)
        sp.points[i].radius = q[3] if len(q) > 3 else 1
    sp.use_cyclic_u = cyclic
    sp.use_smooth = True
    ob = bpy.data.objects.new(name, cu)
    bpy.context.collection.objects.link(ob)
    return ob


def ball(name, c, r, scale=(1, 1, 1), seg=64):
    bpy.ops.mesh.primitive_uv_sphere_add(radius=r, location=c, segments=seg, ring_count=seg // 2)
    ob = bpy.context.object
    ob.name = name
    ob.scale = scale
    ob.data.shade_smooth()
    return ob


def material(color=None, rough=0.42, layers=0.0, pitch=0.034, sss=0.12, metal=0.0, coat=0.0):
    """Plastic with horizontal print layers. Without `color`, use the vertex colors."""
    m = bpy.data.materials.new("m")
    m.use_nodes = True
    nt = m.node_tree
    b = next(n for n in nt.nodes if n.type == "BSDF_PRINCIPLED")
    b.inputs["Roughness"].default_value = rough
    b.inputs["Metallic"].default_value = metal
    b.inputs["Coat Weight"].default_value = coat
    b.inputs["Subsurface Weight"].default_value = sss
    b.inputs["Subsurface Radius"].default_value = (0.1, 0.07, 0.05)
    b.inputs["Subsurface Scale"].default_value = 0.6
    if color is None:
        a = nt.nodes.new("ShaderNodeAttribute")
        a.attribute_name = "Col"
        nt.links.new(a.outputs["Color"], b.inputs["Base Color"])
    else:
        c = rgb(color) if isinstance(color, str) else color
        b.inputs["Base Color"].default_value = (*c, 1)
    if layers:
        co = nt.nodes.new("ShaderNodeTexCoord")
        sep = nt.nodes.new("ShaderNodeSeparateXYZ")
        mul = nt.nodes.new("ShaderNodeMath")
        mul.operation = "MULTIPLY"
        mul.inputs[1].default_value = math.pi / pitch
        sin = nt.nodes.new("ShaderNodeMath")
        sin.operation = "SINE"
        ab = nt.nodes.new("ShaderNodeMath")
        ab.operation = "ABSOLUTE"
        bump = nt.nodes.new("ShaderNodeBump")
        bump.inputs["Strength"].default_value = layers
        bump.inputs["Distance"].default_value = 0.02
        nt.links.new(co.outputs["Object"], sep.inputs[0])
        nt.links.new(sep.outputs["Z"], mul.inputs[0])
        nt.links.new(mul.outputs[0], sin.inputs[0])
        nt.links.new(sin.outputs[0], ab.inputs[0])
        nt.links.new(ab.outputs[0], bump.inputs["Height"])
        nt.links.new(bump.outputs[0], b.inputs["Normal"])
    return m


def put(ob, mat):
    ob.data.materials.clear()
    ob.data.materials.append(mat)
    return ob


def group(obs, loc=(0, 0, 0), rot=(0, 0, 0), scale=1.0):
    e = bpy.data.objects.new("g", None)
    bpy.context.collection.objects.link(e)
    for o in obs:
        if o.parent is None:
            o.parent = e
    e.location = loc
    e.rotation_euler = [math.radians(a) for a in rot]
    e.scale = (scale,) * 3
    return e


def reset():
    bpy.ops.wm.read_factory_settings(use_empty=True)
    bpy.context.scene.world = bpy.data.worlds.new("w")
    w = bpy.context.scene.world
    w.use_nodes = True
    bg = next(n for n in w.node_tree.nodes if n.type == "BACKGROUND")
    bg.inputs[0].default_value = (1, 0.98, 0.95, 1)
    bg.inputs[1].default_value = 0.55


def light(loc, target, size, power, color=(1, 1, 1)):
    d = bpy.data.lights.new("l", "AREA")
    d.size = size
    d.energy = power
    d.color = color
    o = bpy.data.objects.new("l", d)
    bpy.context.collection.objects.link(o)
    o.location = loc
    o.rotation_euler = (Vector(target) - Vector(loc)).to_track_quat("-Z", "Y").to_euler()


def studio(target=(0, 0, 0), s=1.0, key=(-4, -4, 6), power=520):
    t = Vector(target)
    light(t + Vector(key) * s, t, 3.5 * s, power * s * s, (1, 0.97, 0.92))
    light(t + Vector((5, -3, 2)) * s, t, 4 * s, 130 * s * s, (0.93, 0.95, 1))
    light(t + Vector((2, 5, 4)) * s, t, 2.5 * s, 330 * s * s)


def ground(z):
    bpy.ops.mesh.primitive_plane_add(size=60, location=(0, 0, z))
    bpy.context.object.is_shadow_catcher = True


def shoot(path, cam, target, w, h, lens=85, samples=48, transparent=True, fstop=None, focus=None):
    sc = bpy.context.scene
    c = bpy.data.cameras.new("c")
    c.lens = lens
    o = bpy.data.objects.new("c", c)
    bpy.context.collection.objects.link(o)
    o.location = cam
    o.rotation_euler = (Vector(target) - Vector(cam)).to_track_quat("-Z", "Y").to_euler()
    if fstop:
        c.dof.use_dof = True
        c.dof.aperture_fstop = fstop
        c.dof.focus_distance = (Vector(target if focus is None else focus) - Vector(cam)).length
    sc.camera = o
    sc.render.engine = "CYCLES"
    sc.cycles.device = "CPU"
    sc.cycles.samples = samples
    sc.cycles.use_adaptive_sampling = True
    sc.cycles.adaptive_threshold = 0.04
    sc.cycles.use_denoising = True
    sc.cycles.max_bounces = 5
    sc.cycles.caustics_reflective = sc.cycles.caustics_refractive = False
    sc.render.film_transparent = transparent
    sc.render.resolution_x, sc.render.resolution_y = w, h
    sc.view_settings.view_transform = "Standard"
    sc.render.image_settings.file_format = "PNG"
    sc.render.image_settings.color_mode = "RGBA"
    sc.render.filepath = str(path)
    bpy.ops.render.render(write_still=True)
