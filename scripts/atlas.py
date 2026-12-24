"""Draws the states of the United States as one map and writes src/View/Components/Atlas.pudu.

    curl -G "https://tigerweb.geo.census.gov/arcgis/rest/services/Generalized_ACS2023/State_County/MapServer/9/query" \
      -d where=1%3D1 -d outFields=STUSAB -d outSR=4326 -d geometryPrecision=4 -d f=geojson -o states.json
    python3 scripts/atlas.py states.json src/View/Components/Atlas.pudu

Shapes: U.S. Census Bureau, public domain. Alaska, Hawaii, and Puerto Rico are moved and scaled into frames.
"""
import json
import math
import re
import sys

WIDTH = 960
STRAY = 0.45


def albers(first, second, latitude, longitude):
    """An equal-area conic projection."""
    a, b, c, d = map(math.radians, (first, second, latitude, longitude))
    n = (math.sin(a) + math.sin(b)) / 2
    k = math.cos(a) ** 2 + 2 * n * math.sin(a)
    r0 = math.sqrt(k - 2 * n * math.sin(c)) / n

    def project(lon, lat):
        if lon > 0:
            lon -= 360
        r = math.sqrt(k - 2 * n * math.sin(math.radians(lat))) / n
        t = n * (math.radians(lon) - d)
        return r * math.sin(t), -(r0 - r * math.cos(t))

    return project


VIEWS = {
    "AK": (albers(55, 65, 50, -154), 430, (128, 520)),
    "HI": (albers(8, 18, 13, -157), 1180, (335, 545)),
    "PR": (albers(8, 18, 14, -66), 2300, (885, 548)),
}
MAIN = (albers(29.5, 45.5, 37.5, -96), 1215, (478, 300))


def rings(geometry):
    shapes = geometry["coordinates"] if geometry["type"] == "MultiPolygon" else [geometry["coordinates"]]
    return [ring for shape in shapes for ring in shape]


def area(points):
    return sum(x * v - u * y for (x, y), (u, v) in zip(points, points[1:] + points[:1])) / 2


def place(code, geometry):
    """The rings of a state as points of the picture."""
    project, scale, (left, top) = VIEWS.get(code, MAIN)
    flat = [[project(*point[:2]) for point in ring] for ring in rings(geometry)]
    if code == "HI":  # the far islets to the northwest would shrink the others
        flat = [ring for ring in flat if min(x for x, _ in ring) > -0.075]
    middle = 0, 0
    if code in VIEWS:
        xs, ys = zip(*[p for ring in flat for p in ring])
        middle = (min(xs) + max(xs)) / 2, (min(ys) + max(ys)) / 2
    placed = []
    for ring in flat:
        points = []
        for x, y in ring:
            point = round((x - middle[0]) * scale + left, 1), round((y - middle[1]) * scale + top, 1)
            if not points or point != points[-1]:
                points.append(point)
        if len(points) > 3:
            placed.append(points[:-1] if points[0] == points[-1] else points)
    most = max(abs(area(points)) for points in placed)
    return [points for points in placed if abs(area(points)) >= min(most, 1.2)]


def simple(points):
    """The points of a line that matter, by how far each strays from the line without it."""
    (ax, ay), (bx, by) = points[0], points[-1]
    span = math.hypot(bx - ax, by - ay)
    far, at = 0, 0
    for i, (x, y) in enumerate(points[1:-1], 1):
        away = abs((bx - ax) * (ay - y) - (ax - x) * (by - ay)) / span if span else math.hypot(x - ax, y - ay)
        if away > far:
            far, at = away, i
    if far <= STRAY:
        return [points[0], points[-1]]
    return simple(points[: at + 1])[:-1] + simple(points[at:])


def shared(states):
    """Every border simplified once, so that two neighbors keep the same line."""
    near = {}
    for _, state in states:
        for ring in state:
            for i, point in enumerate(ring):
                near.setdefault(point, set()).update((ring[i - 1], ring[(i + 1) % len(ring)]))
    joints = {point for point, others in near.items() if len(others) > 2}
    for code, state in states:
        done = []
        for ring in state:
            starts = [i for i, point in enumerate(ring) if point in joints]
            if not starts:
                starts = [ring.index(min(ring)), ring.index(max(ring))]
                starts.sort()
            ends = starts[1:] + [starts[0] + len(ring)]
            line = []
            for a, b in zip(starts, ends):
                arc = [ring[i % len(ring)] for i in range(a, b + 1)]
                kept = simple(arc) if arc[0] <= arc[-1] else simple(arc[::-1])[::-1]
                line += kept[:-1]
            if len(line) >= 3:
                done.append(line)
        yield code, done


def number(value):
    return f"{round(value, 1):g}"


def written(state):
    text = ""
    for ring in state:
        x, y = ring[0]
        text += f"M{number(x)} {number(y)}l"
        steps = []
        for u, v in ring[1:]:
            steps.append(f"{number(u - x)} {number(v - y)}")
            x, y = u, v
        text += re.sub(r"\b0\.", ".", " ".join(steps)).replace(" -", "-") + "z"
    return text


source, target = sys.argv[1:]
features = json.load(open(source))["features"]
states = sorted((f["properties"]["STUSAB"], place(f["properties"]["STUSAB"], f["geometry"])) for f in features)
drawn = [(code, written(state)) for code, state in shared(states)]
# The District of Columbia is too small to point at: it is drawn as a dot over its place, and last.
(x, y), *_ = dict(states)["DC"][0]
drawn = [each for each in drawn if each[0] != "DC"] + [("DC", f"M{number(x - 4)} {number(y)}a4 4 0 1 0 8 0a4 4 0 1 0-8 0z")]
lines = ",\n".join(f'  Shape{{code: "{code}", path: "{path}"}}' for code, path in drawn)
open(target, "w").write(f'''/** @View.Components.Atlas.Shapes — the outline of every state, written by scripts/atlas.py from the Census Bureau's shapes */
module View.Components.Atlas

/** @View.Components.Atlas.Shape — a state by its postal code and its outline */
export type Shape = {{ code: Str, path: Str }}

/// The box every outline is drawn in.
export const BOX: Str = "0 0 {WIDTH} 600"

/// Every state, the District of Columbia, and Puerto Rico.
export const SHAPES: Array[Shape] = [
{lines}
]
''')
