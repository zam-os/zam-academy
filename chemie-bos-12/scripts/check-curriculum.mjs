import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import { readFileSync } from "node:fs";
import { gunzipSync } from "node:zlib";

// Checks every competence of coverage.json verbatim against the stored
// snapshots of the three Fachlehrpläne (T, ABU, GH) AND verifies in reverse
// that no Kompetenzerwartung from any fixture is missing in coverage.json.
const read = (path) => readFileSync(new URL(`../${path}`, import.meta.url));
const coverage = JSON.parse(read("coverage.json"));
const entities = { nbsp: " ", hellip: "…", amp: "&", quot: '"', apos: "'", lt: "<", gt: ">", ndash: "–", mdash: "—", bull: "•", minus: "−" };
const decode = (s) =>
  s.replace(/&(#x[\da-f]+|#\d+|\w+);/gi, (original, e) =>
    e[0] === "#"
      ? String.fromCodePoint(e[1].toLowerCase() === "x" ? parseInt(e.slice(2), 16) : Number(e.slice(1)))
      : (entities[e] ?? original),
  );
const normalize = (s) => s.replace(/\s+/g, " ").trim();

function extractCompetencies(html) {
  const cleaned = html.replace(/<(script|style|dialog)\b[^>]*>[\s\S]*?<\/\1>/gi, "");
  const out = [];
  for (const [, sec] of cleaned.matchAll(/<section\b[^>]*>([\s\S]*?)<\/section>/gi)) {
    const h2 = sec.match(/<h2\b[^>]*>([\s\S]*?)<\/h2>/i);
    if (!h2 || !h2[1].includes("Lernbereich")) continue;
    const parts = sec.split(/<h3\b[^>]*>([\s\S]*?)<\/h3>/i);
    for (let i = 1; i < parts.length; i += 2) {
      if (!parts[i].includes("Kompetenzerwartungen")) continue;
      for (const [, li] of (parts[i + 1] ?? "").matchAll(/<li\b[^>]*>([\s\S]*?)<\/li>/gi)) {
        const text = normalize(decode(li.replace(/<[^>]*>/g, " ")));
        if (text) out.push(text);
      }
    }
  }
  return out;
}

let missing = 0;
let uncovered = 0;
for (const [track, file] of [["T", "t"], ["ABU", "abu"], ["GH", "gh"]]) {
  const raw = gunzipSync(read(`tests/fixtures/curriculum-${file}.html.gz`));
  assert.equal(createHash("sha256").update(raw).digest("hex"), coverage.curriculum_sha256[track], `SHA-256 ${track}`);
  const html = raw.toString("utf8");
  const text = normalize(
    decode(
      html
        .replace(/<(script|style|dialog)\b[^>]*>[\s\S]*?<\/\1>/gi, "")
        .replace(/<[^>]*>/g, " "),
    ),
  );
  const rows = coverage.rows.filter((r) => r.track === track);
  const notFound = rows.filter((r) => !text.includes(normalize(r.competence)));
  for (const r of notFound) console.error(`not found (${track}): ${r.competence}`);
  missing += notFound.length;

  const rowSet = new Set(rows.map((r) => normalize(r.competence)));
  const fixtureItems = extractCompetencies(html);
  const missingInCoverage = fixtureItems.filter((item) => !rowSet.has(item));
  for (const item of missingInCoverage) console.error(`uncovered in coverage.json (${track}): ${item}`);
  uncovered += missingInCoverage.length;

  console.log(`${track}: ${rows.length} verbatim competence rows (${fixtureItems.length} in fixture), ${notFound.length} not found, ${missingInCoverage.length} uncovered; SHA-256 matches.`);
}
assert.equal(missing, 0);
assert.equal(uncovered, 0);
