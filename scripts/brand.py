#!/usr/bin/env python3
"""Draws the mark, the icons, the still flag, and the pictures of shared links. Needs rsvg-convert, magick, cwebp, and Chrome.

The mark is the flag's triangle with its star and three stripes, the middle one breached and losing its squares.
"""
import math
import os
import pathlib
import subprocess
import tempfile
import urllib.parse

NAVY, RED, WHITE, BRIGHT = "#0b2545", "#c8102e", "#ffffff", "#ff3b52"


def star(x, y, reach):
    # Five points, the first one up; the inner corners are where the lines between points cross.
    corners = [(reach if turn % 2 == 0 else reach * 0.382, math.radians(36 * turn - 90)) for turn in range(10)]
    return "M" + " ".join(f"{x + far * math.cos(angle):.2f} {y + far * math.sin(angle):.2f}" for far, angle in corners) + "Z"


def drawing(triangle, stripes):
    # Stripes start where the triangle's edge leaves them room; every loose square is as tall as a stripe.
    # The star is cut out of the triangle, around its centre, so it takes the colour of whatever is behind.
    return (
        f'<path fill="{triangle}" fill-rule="evenodd" d="M0 0 28 24 0 48Z{star(10.4, 24, 8.8)}"/>'
        f'<path fill="{stripes}" d="M9 0H64V10H20.7ZM20.7 38H64V48H9ZM34 19H43V29H34ZM46 16H54V24H46ZM57 24H64V31H57Z"/>'
    )


def mark(triangle, stripes):
    return f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 48">{drawing(triangle, stripes)}</svg>\n'


def icon(margin, corner=0):
    # The same mark on white, so it reads on light and dark browser tabs alike.
    side = 64 + 2 * margin
    return (
        f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="{-margin} {-margin - 8} {side} {side}">'
        f'<rect x="{-margin}" y="{-margin - 8}" width="{side}" height="{side}" rx="{corner}" fill="{WHITE}"/>{drawing(NAVY, RED)}</svg>\n'
    )


def run(*command):
    subprocess.run([str(part) for part in command], check=True, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)


def picture(target, width, height, title="", line=""):
    address = (here / "pictures.html").as_uri() + "?" + urllib.parse.urlencode({"title": title, "line": line})
    run(CHROME, "--headless=new", "--hide-scrollbars", "--allow-file-access-from-files", "--force-prefers-reduced-motion", "--use-angle=metal",
        "--virtual-time-budget=4000", f"--user-data-dir={work / 'profile'}", f"--window-size={width},{height}", f"--screenshot={target}", address)


CHROME = os.environ.get("CHROME", "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome")
# What each part of the site says when its link is shared; the names match View.Seo.
SHARED = {
    "social": ("¿Sus datos\nfueron expuestos?", "Consulte bancos, hospitales y agencias."),
    "social-caso": ("Brecha de datos\npersonales", "Datos expuestos, fuentes y medidas de protección."),
    "social-guias": ("Medidas de\nprotección", "Qué hacer según el dato expuesto."),
    "social-datos": ("Las brechas,\nen cifras", "Estadísticas, fuentes y datos abiertos."),
    "social-pregunta": ("Consulte\nel registro", "Respuestas con la fuente de cada dato."),
}
here = pathlib.Path(__file__).resolve().parent
public = here.parent / "public"
brand = public / "assets/brand"
(brand / "mark.svg").write_text(mark(NAVY, RED))
(brand / "mark-light.svg").write_text(mark(WHITE, BRIGHT))
(brand / "icon.svg").write_text(icon(2, 10))
with tempfile.TemporaryDirectory() as folder:
    work = pathlib.Path(folder)
    # Phones cut these to their own shape: no corners, and more room around the mark.
    (work / "maskable.svg").write_text(icon(18))
    (work / "touch.svg").write_text(icon(9))
    for name, size, source in [("icon-192", 192, brand / "icon.svg"), ("icon-512", 512, brand / "icon.svg"), ("apple-touch-icon", 180, work / "touch.svg"), ("icon-maskable", 512, work / "maskable.svg")]:
        run("rsvg-convert", "-w", size, "-h", size, source, "-o", brand / f"{name}.png")
    for size in (16, 32, 48):
        run("rsvg-convert", "-w", size, "-h", size, brand / "icon.svg", "-o", work / f"{size}.png")
    run("magick", *[work / f"{size}.png" for size in (16, 32, 48)], public / "favicon.ico")
    for name, width, height in [("flag-wide", 1600, 700), ("flag-narrow", 780, 1100)]:
        picture(work / f"{name}.png", width, height)
        run("cwebp", "-quiet", "-q", 72, work / f"{name}.png", "-o", brand / f"{name}.webp")
        if (brand / f"{name}.webp").stat().st_size < 3500:
            raise SystemExit(f"{name} came out without the flag; run this again")
    for name, (title, line) in SHARED.items():
        picture(work / f"{name}.png", 1200, 630, title, line)
        run("magick", work / f"{name}.png", "-strip", "-interlace", "Plane", "-quality", 88, brand / f"{name}.jpg")
