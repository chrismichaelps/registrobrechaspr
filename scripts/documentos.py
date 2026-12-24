#!/usr/bin/env python3
"""The documents the registry cites, kept as evidence.

    scripts/documentos.py fetch    brings each document, only when its fingerprint is the one on record
    scripts/documentos.py read     draws its pages, writes its sentences with their place, and the index

A document is a source of data/registro.json with a fingerprint. What is brought and drawn goes to
public/assets/documentos/, which is deployed and not committed; the index, model/documentos.tsv, is. A site that
refuses the download is told and left alone: its document is opened at the original address.
"""
import hashlib
import html
import json
import pathlib
import re
import subprocess
import sys
import urllib.request

ROOT = pathlib.Path(__file__).resolve().parent.parent
FILES = ROOT / "public" / "assets" / "documentos"
INDEX = ROOT / "model" / "documentos.tsv"
AGENT = "Mozilla/5.0 (compatible; registro-documentos)"
LARGEST = 20_000_000
# The width of the picture of a page.
DRAWN = 1200
SHORTEST, LONGEST = 12, 600


def cited():
    """The sources that have a fingerprint, by name."""
    sources = json.loads((ROOT / "data" / "registro.json").read_text(encoding="utf-8"))["sources"]
    return {one["id"]: one for one in sources if one.get("document")}


def isSame(body, source):
    return hashlib.sha256(body).hexdigest() == source["document"]["sha256"]


def fetch():
    """Brings what is missing. Says whether every document is in its place."""
    FILES.mkdir(parents=True, exist_ok=True)
    whole = True
    for name, source in cited().items():
        file = FILES / f"{name}.pdf"
        if file.exists() and isSame(file.read_bytes(), source):
            continue
        try:
            with urllib.request.urlopen(urllib.request.Request(source["url"], headers={"User-Agent": AGENT}), timeout=60) as answer:
                body = answer.read(LARGEST)
        except OSError as problem:
            print(f"{name}: {problem}", file=sys.stderr)
            whole = False
            continue
        if not isSame(body, source):
            print(f"{name}: the published file is no longer the one that was read", file=sys.stderr)
            whole = False
            continue
        file.write_bytes(body)
        print(f"{name}: {len(body)} bytes")
    return whole


def words(block):
    """The words of a block of a page: their text and the box each one takes."""
    found = re.findall(r'<word xMin="([\d.]+)" yMin="([\d.]+)" xMax="([\d.]+)" yMax="([\d.]+)">(.*?)</word>', block)
    return [(html.unescape(text), [float(edge) for edge in edges]) for *edges, text in found]


def parted(said):
    """The words of a block, one list for each sentence."""
    sentence = []
    for at, (text, box) in enumerate(said):
        sentence.append((text, box))
        after = said[at + 1][0] if at + 1 < len(said) else ""
        if not after or (re.search(r"[.?!:;]$", text) and not re.fullmatch(r"(\w\.)+|(Inc|No|Núm|Dr|Dra|St|Ave|vs?|al|Jr|Sr)\.", text) and re.match(r"[A-ZÁÉÍÓÚÑ¿“(0-9]", after)):
            yield sentence
            sentence = []


def places(sentence, width):
    """The boxes of a sentence, one for each line it takes, measured in thousandths of the width of the page."""
    lines = []
    for _, (left, top, right, bottom) in sentence:
        last = lines[-1] if lines else None
        if last and abs(last[1] - top) < (bottom - top) / 2 and left >= last[0]:
            last[2], last[3] = max(last[2], right), max(last[3], bottom)
        else:
            lines.append([left, top, right, bottom])
    scale = 1000 / width
    return ";".join(f"{round(left * scale)} {round(top * scale)} {round((right - left) * scale)} {round((bottom - top) * scale)}" for left, top, right, bottom in lines)


def pages(name):
    """The size of every page of a document, and its sentences: page, boxes, text."""
    layout = subprocess.run(["pdftotext", "-enc", "UTF-8", "-bbox-layout", FILES / f"{name}.pdf", "-"], capture_output=True, text=True, check=True, timeout=60).stdout
    sizes, lines = [], []
    for number, (width, height, page) in enumerate(re.findall(r'<page width="([\d.]+)" height="([\d.]+)">(.*?)</page>', layout, re.S), 1):
        sizes.append(str(round(float(height) * 1000 / float(width))))
        for block in re.findall(r"<block.*?</block>", page, re.S):
            for sentence in parted(words(block)):
                text = re.sub(r"\s+", " ", " ".join(text for text, _ in sentence)).strip()
                if len(text) >= SHORTEST and re.search(r"[a-záéíóú]{3}", text):
                    lines.append(f"{number}\t{places(sentence, float(width))}\t{text[:LONGEST]}")
    return sizes, lines


def draw(name):
    """A picture of every page."""
    folder = FILES / name
    folder.mkdir(exist_ok=True)
    for old in folder.iterdir():
        old.unlink()
    subprocess.run(["pdftoppm", "-png", "-scale-to-x", str(DRAWN), "-scale-to-y", "-1", FILES / f"{name}.pdf", folder / "p"], check=True, timeout=120)
    for page in folder.glob("p-*.png"):
        number = int(page.stem.split("-")[1])
        subprocess.run(["cwebp", "-quiet", "-preset", "text", "-q", "60", page, "-o", folder / f"{number}.webp"], check=True, timeout=60)
        page.unlink()


def read():
    """Draws the pages of every document in its place, and writes their sentences and the index."""
    index = ["# nombre, dirección, título, quien lo publica, si es oficial, páginas, bytes, huella y día en que se consultó"]
    for name, source in cited().items():
        if not (FILES / f"{name}.pdf").exists():
            continue
        sizes, lines = pages(name)
        draw(name)
        (FILES / f"{name}.tsv").write_text("\n".join([" ".join(sizes), *lines]) + "\n", encoding="utf-8")
        index.append("\t".join([name, source["url"], source["title"], source["publisher"], "1" if source.get("official") else "0", str(len(sizes)), str(source["document"]["bytes"]), source["document"]["sha256"], source["accessed_on"]]))
        print(f"{name}: {len(sizes)} pages, {len(lines)} sentences")
    INDEX.write_text("\n".join(index) + "\n", encoding="utf-8")
    return True


if __name__ == "__main__":
    task = {"fetch": fetch, "read": read}.get(sys.argv[1] if len(sys.argv) == 2 else "")
    if not task:
        print(__doc__)
        sys.exit(2)
    sys.exit(0 if task() else 1)
