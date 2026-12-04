"""Compare the recorded curriculum coverage with a saved LehrplanPLUS page."""

import hashlib
import html
import json
from pathlib import Path
import re
import sys


def normalize(markup):
    return " ".join(html.unescape(re.sub(r"<[^>]+>", "", markup)).split())


def main(path):
    raw = Path(path).read_bytes()
    package = Path(__file__).resolve().parents[1]
    coverage = json.loads((package / "coverage.json").read_text())
    page = re.sub(r"<dialog\b.*?</dialog>", "", raw.decode(), flags=re.S)
    sections = re.split(
        r"<strong>M10</strong>\s*<span>(\d+)</span>\s*<span>([^<]+)</span>",
        page,
    )
    actual = []
    areas = []
    for index in range(1, len(sections), 3):
        number, title, section = sections[index : index + 3]
        hours = re.search(r"ca\. (\d+) Std\.", section)
        areas.append({"lb": number, "title": normalize(title), "hours": int(hours[1])})
        list_markup = section.split("Kompetenzerwartungen und Inhalte", 1)[1]
        bullets = re.findall(r"<li>\s*(.*?)</li>", list_markup.split("</ul>", 1)[0], re.S)
        actual.extend((number, normalize(bullet)) for bullet in bullets)

    expected = [(row["lb"], row["competence"]) for row in coverage["rows"]]
    missing = [row for row in expected if row not in actual]
    extra = [row for row in actual if row not in expected]
    print(f"{len(expected)} curriculum rows, {len(missing)} not found, {len(extra)} unmapped")
    for number, competence in missing:
        print(f"Not found in area {number}: {competence}")
    for number, competence in extra:
        print(f"Not mapped in area {number}: {competence}")
    if actual != expected or areas != coverage["areas"]:
        return 1
    digest = hashlib.sha256(raw).hexdigest()
    if digest != coverage["curriculum_sha256"]:
        print(f"HTML SHA-256 differs from the recorded snapshot: {digest}")
        return 1
    print(f"HTML SHA-256 matches; {len(areas)} areas and {sum(a['hours'] for a in areas)} hours")
    return 0


if __name__ == "__main__":
    if len(sys.argv) != 2:
        sys.exit("Usage: python3 check-curriculum.py <saved Fachlehrplan HTML>")
    sys.exit(main(sys.argv[1]))
