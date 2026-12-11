import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import { readFileSync } from "node:fs";

const coverage = JSON.parse(readFileSync(new URL("../coverage.json", import.meta.url), "utf8"));
const filenames = { gA: process.argv[2], eA: process.argv[3] };
for (const [track, filename] of Object.entries(filenames)) {
  const snapshot = JSON.parse(readFileSync(
    new URL(`../tests/fixtures/lehrplanplus-${track}.json`, import.meta.url),
    "utf8",
  ));
  const areas = coverage.areas.filter((area) => area.track === track);
  const rows = coverage.rows.filter((row) => row.track === track);
  assert.deepEqual(areas.map(({ lb, title, hours }) => ({ lb, title, hours })), snapshot.map(
    ({ lb, title, hours }) => ({ lb, title, hours }),
  ));
  for (const { lb, competences } of snapshot) {
    const mapped = rows.filter((row) => row.lb === lb);
    assert.deepEqual(mapped.map((row) => row.position), competences.map((_, index) => index + 1));
    assert.deepEqual(mapped.map((row) => row.competence), competences);
  }
  assert.equal(rows.length, snapshot.reduce((count, area) => count + area.competences.length, 0));
  if (filename) {
    const html = readFileSync(filename, "utf8");
    assert.equal(createHash("sha256").update(html).digest("hex"), coverage.curriculum_sha256[track]);
    const sections = html.split(">Kompetenzerwartungen</h4>").slice(1);
    const normalise = (value) => value.replace(/<[^>]+>/g, "").replace(/&nbsp;/g, " ")
      .replace(/&ndash;/g, "–").replace(/&shy;/g, "­")
      .replace(/&#x([\da-f]+);/gi, (_, code) => String.fromCodePoint(Number.parseInt(code, 16)))
      .replace(/&#(\d+);/g, (_, code) => String.fromCodePoint(Number(code)))
      .replace(/&amp;/g, "&").replace(/\s+/gu, " ").trim();
    assert.deepEqual(sections.map((section) => [...section.replace(/<dialog\b[\s\S]*?<\/dialog>/g, "")
      .split("</ul>", 1)[0].matchAll(/<li\b[^>]*>([\s\S]*?)<\/li>/g)].map(([, item]) => normalise(item))),
    snapshot.map((area) => area.competences));
  }
  console.log(`${track}: ${rows.length} exact competence expectations across ${areas.length} sections${filename ? " (official HTML and SHA-256 verified)" : ""}`);
}
