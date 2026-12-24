#!/usr/bin/env python3
"""Reads the federal list of health breaches and compares it with what the site publishes. Nothing is published without `publish`.

    scripts/federal.py check      downloads the list, compares it, and leaves the reading and a summary in data/federal/
    scripts/federal.py publish    publishes the last reading that was checked, once a person has read its summary

`check` may run on a schedule: it changes nothing in the database. It ends with 0 when there is nothing new, 10 when a
reading waits for approval, and 1 when something failed.
"""
import csv
import datetime
import hashlib
import html
import http.cookiejar
import io
import json
import pathlib
import re
import subprocess
import sys
import tempfile
import urllib.parse
import urllib.request

HERE = pathlib.Path(__file__).resolve().parent
FOLDER = HERE.parent / "data" / "federal"
PORTAL = "https://ocrportal.hhs.gov"
REPORT = PORTAL + "/ocr/breach/breach_report_hip.jsf"
ENTITIES = {"Healthcare Provider": "proveedor", "Health Plan": "seguro", "Business Associate": "asociado", "Healthcare Clearing House": "compensacion"}
CAUSES = {"Hacking/IT Incident": "ataque", "Unauthorized Access/Disclosure": "acceso", "Theft": "robo", "Loss": "perdida", "Improper Disposal": "desecho", "Other": "otra", "Unknown": "sin-precisar"}
# The columns by their place: the portal writes its own code where two of their names should be.
NAME, STATE, ENTITY, PEOPLE, DAY, CAUSE, ASSOCIATE, WIDTH = 0, 1, 2, 3, 4, 5, 7, 9
# How many added reports the summary names before it only counts them.
NAMED = 200


class Portal:
    """The portal keeps the list in a session, so each step sends back what the page before it gave."""

    def __init__(self):
        self.opener = urllib.request.build_opener(urllib.request.HTTPCookieProcessor(http.cookiejar.CookieJar()))
        self.opener.addheaders = [("User-Agent", "Mozilla/5.0 (compatible; public-data-research/1.0)")]
        front = PORTAL + "/ocr/breach/breach_frontpage.jsf"
        self.page = self.read(front)
        self.page = self.read(front, self.pressed(r"return false\">View HIPAA Breach Reports"))

    def read(self, address, fields=None):
        """A page, or what it answers to the fields of a form."""
        if fields is None:
            request = urllib.request.Request(address)
        else:
            edge = "x9x9x9"
            body = "".join(f'--{edge}\r\nContent-Disposition: form-data; name="{name}"\r\n\r\n{value}\r\n' for name, value in fields.items()) + f"--{edge}--\r\n"
            request = urllib.request.Request(address, body.encode(), {"Content-Type": "multipart/form-data; boundary=" + edge})
        with self.opener.open(request, timeout=90) as answer:
            return answer.read().decode("utf-8", "replace")

    def found(self, pattern, text=None):
        match = re.search(pattern, self.page if text is None else text, re.S)
        if not match:
            raise RuntimeError(f"the portal's page has changed: «{pattern[:60]}» was not found")
        return match[1]

    def fields(self):
        """What the form of the page holds, as a browser would send it."""
        held = {}
        for field in re.findall(r"<input[^>]*>", self.found(r'(<form id="ocrForm".*?</form>)')):
            about = dict(re.findall(r'(\w+)="([^"]*)"', field))
            if about.get("type") in ("hidden", "text") and "name" in about:
                held[about["name"]] = html.unescape(about.get("value", ""))
        return held

    def pressed(self, link, text=None):
        """The fields of the form with one of its links pressed."""
        control = self.found(r"\{'(ocrForm:\w+)':'[^']+'\},''\);" + link, text)
        return {**self.fields(), control: control}

    def export(self, text=None, more=None):
        """The list of the tab in view."""
        body = self.read(REPORT, {**self.pressed(r'return false\"><img[^>]*alt=\"CSV\"', text), **(more or {})})
        lines = list(csv.reader(io.StringIO(body)))
        if len(lines) < 2 or any(len(line) != WIDTH for line in lines) or lines[0][STATE] != "State" or lines[0][DAY] != "Breach Submission Date":
            raise RuntimeError("the portal did not answer with the list")
        return lines[1:]

    def archive(self):
        """The list of the second tab, which the page asks for on its own."""
        tab = self.found(r'name="(ocrForm:\w+)_activeIndex"')
        turned = {f"{tab}_newTab": f"{tab}:archiveTab", f"{tab}_tabindex": "1", f"{tab}_activeIndex": "1"}
        partial = "javax.faces.partial."
        answer = self.read(REPORT, {**self.fields(), partial + "ajax": "true", "javax.faces.source": tab, partial + "execute": tab,
                                    partial + "render": "ocrForm:breachReports ocrForm:results", "javax.faces.behavior.event": "tabChange", partial + "event": "tabChange", **turned})
        state = self.found(r"ViewState[^>]*><!\[CDATA\[([^\]]+)", answer)
        return self.export(answer, {"javax.faces.ViewState": state, f"{tab}_activeIndex": "1"})


def download():
    """The reports under investigation, and those of the archive."""
    portal = Portal()
    return portal.export(), portal.archive()


def written(name):
    """A name without the damage some carry in the list, where an apostrophe became other marks."""
    return " ".join(name.replace("\ufffd\ufffd\ufffd", "’").replace("\x19", "’").split())


def rows(current, archive):
    """Each report as the database compares it; a repeated one is told apart by its turn."""
    made, stray = [], 0
    for listed, investigating in ((current, True), (archive, False)):
        for found in listed:
            state, entity, people = found[STATE].strip(), found[ENTITY].strip(), found[PEOPLE].strip()
            if not state:
                stray += 1
                continue
            kinds = [part.strip() for part in found[CAUSE].split(",") if part.strip()]
            unknown = [kind for kind in kinds if kind not in CAUSES] + ([entity] if entity and entity not in ENTITIES else [])
            if unknown:
                raise RuntimeError(f"the list uses words this program does not know: {unknown}")
            day = datetime.datetime.strptime(found[DAY], "%m/%d/%Y").date().isoformat()
            made.append([state, day, written(found[NAME]), ENTITIES.get(entity, "sin-precisar"), int(people) if people else None,
                         list(dict.fromkeys(CAUSES[kind] for kind in kinds)) or ["sin-precisar"], found[ASSOCIATE].strip() == "Yes", investigating])
    # The turn must not depend on the order of the list, or the same reading would look changed.
    made.sort(key=lambda row: json.dumps(row[3:]))
    turns = {}
    for row in made:
        key = (row[0], row[1], row[2], row[4])
        turns[key] = turns.get(key, 0) + 1
        row.append(turns[key])
    return made, stray


def compared(reading, publish):
    """What the database says of a reading; it changes only when `publish` is true."""
    body = json.dumps(reading["rows"], ensure_ascii=False)
    mark = "$lista_" + hashlib.sha256(body.encode()).hexdigest()[:12] + "$"
    with tempfile.NamedTemporaryFile("w", suffix=".sql", encoding="utf-8") as file:
        file.write(f"select private.usa_sync({mark}{body}{mark}::jsonb, '{reading['readOn']}'::date, {str(publish).lower()}) as result;")
        file.flush()
        ran = subprocess.run([HERE / "database.sh", "query", file.name], capture_output=True, text=True, timeout=300)
    if ran.returncode != 0:
        raise RuntimeError("the database refused the reading: " + ran.stderr.strip()[-400:])
    answer = json.loads(ran.stdout[ran.stdout.index("{") if ran.stdout.lstrip().startswith("{") else ran.stdout.index("["):])
    found = answer["rows"] if isinstance(answer, dict) else answer
    return found[0]["result"]


def told(result, stray):
    """The summary a person reads before approving."""
    lines = [f"# Lista federal leída el {result['readOn']}", ""]
    lines += [f"- Informes nuevos: {len(result['added'])}", f"- Investigaciones cerradas: {result['closed']}", f"- Informes corregidos: {result['corrected']}",
              f"- Informes que ya no figuran en la lista: {len(result['withdrawn'])}", f"- Sin estado indicado, no se cargan: {stray}"]
    rico = result["puertoRico"]
    if rico["before"] != rico["now"]:
        lines += ["", f"**Puerto Rico pasó de {rico['before']} a {rico['now']} informes. Esos casos se revisan y se añaden al registro a mano.**"]
    for title, key in (("Nuevos", "added"), ("Ya no figuran", "withdrawn")):
        if result[key]:
            lines += ["", f"## {title}", ""] + [f"- {state} · {day} · {name} · {'sin precisar' if people is None else f'{people:,}'}" for state, day, name, people in result[key][:NAMED]]
            if len(result[key]) > NAMED:
                lines += [f"- … y {len(result[key]) - NAMED} más"]
    return "\n".join(lines) + "\n"


def isNew(result):
    return bool(result["added"] or result["withdrawn"] or result["closed"] or result["corrected"] or result["puertoRico"]["before"] != result["puertoRico"]["now"])


def check():
    current, archive = download()
    made, stray = rows(current, archive)
    reading = {"readOn": datetime.date.today().isoformat(), "stray": stray, "rows": made}
    result = compared(reading, False)
    FOLDER.mkdir(parents=True, exist_ok=True)
    (FOLDER / "lectura.json").write_text(json.dumps(reading, ensure_ascii=False), "utf-8")
    (FOLDER / "resumen.md").write_text(told(result, stray), "utf-8")
    print(told(result, stray))
    return 10 if isNew(result) else 0


def publish():
    file = FOLDER / "lectura.json"
    if not file.exists():
        raise RuntimeError("there is no reading to publish: run check first")
    reading = json.loads(file.read_text("utf-8"))
    print(told(compared(reading, True), reading["stray"]) + "\nPublicado.")
    file.rename(FOLDER / f"publicada-{reading['readOn']}.json")
    return 0


if __name__ == "__main__":
    actions = {"check": check, "publish": publish}
    if len(sys.argv) != 2 or sys.argv[1] not in actions:
        sys.exit(__doc__)
    try:
        sys.exit(actions[sys.argv[1]]())
    except (RuntimeError, OSError, ValueError, KeyError) as problem:
        print(f"federal.py: {problem}", file=sys.stderr)
        sys.exit(1)
