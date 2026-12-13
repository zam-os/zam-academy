"""Compare the coverage matrix with both original LehrplanPLUS HTML responses."""

import hashlib
from html import unescape
import json
from pathlib import Path
import re
import sys


def clean(text):
    return " ".join(unescape(re.sub(r"<[^>]+>", "", text)).split())


def outcomes(page, anchor):
    section = page.split(f'<div class="header" id="{anchor}">', 1)[1]
    section = section.split("Kompetenzerwartungen</h3>", 1)[1]
    section = re.sub(r"<dialog\b.*?</dialog>", "", section, flags=re.S)
    first_list = section.split("<ul>", 1)[1].split("</ul>", 1)[0]
    return [clean(item) for item in re.findall(r"<li[^>]*>(.*?)</li>", first_list, re.S)]


def main():
    if len(sys.argv) != 3:
        raise SystemExit("Usage: check-curriculum.py <T HTML> <ABU HTML>")
    coverage = json.loads((Path(__file__).parents[1] / "coverage.json").read_text())
    for track, filename in zip(("T", "ABU"), sys.argv[1:]):
        content = Path(filename).read_bytes()
        digest = hashlib.sha256(content).hexdigest()
        if digest != coverage["curriculum_sha256"][track]:
            raise SystemExit(f"{track}: source SHA-256 differs ({digest})")
        page = content.decode("utf8")
        count = 0
        for area in coverage["areas"]:
            if area["track"] != track:
                continue
            lb = area["lb"]
            expected = outcomes(page, area["anchor"])
            actual = [row["competence"] for row in coverage["rows"] if row["track"] == track and row["lb"] == lb]
            if actual != expected:
                raise SystemExit(f"{track} LB {lb}: coverage differs from the official outcomes")
            count += len(actual)
        print(f"{track}: {count} outcomes match verbatim (normalised whitespace), SHA-256 {digest}")


if __name__ == "__main__":
    main()
