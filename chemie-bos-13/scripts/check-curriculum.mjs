import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import { readFileSync } from "node:fs";
import { gunzipSync } from "node:zlib";

// Checks every competence of coverage.json verbatim against the stored
// snapshots of the two Fachlehrpläne (T, ABU) AND verifies in reverse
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

function extractAreas(html) {
  const cleaned = html.replace(/<(script|style|dialog)\b[^>]*>[\s\S]*?<\/\1>/gi, "");
  const out = [];
  for (const [, sec] of cleaned.matchAll(/<section\b[^>]*>([\s\S]*?)<\/section>/gi)) {
    const h2 = sec.match(/<h2\b[^>]*>([\s\S]*?)<\/h2>/i);
    if (!h2 || !h2[1].includes("Lernbereich")) continue;
    const heading = normalize(decode(h2[1].replace(/<[^>]*>/g, " ")));
    const duration = sec.match(/ca\.\s*(\d+)\s*Std\./);
    const competencies = [];
    out.push({ heading, hours: duration ? Number(duration[1]) : null, competencies });
    const parts = sec.split(/<h3\b[^>]*>([\s\S]*?)<\/h3>/i);
    for (let i = 1; i < parts.length; i += 2) {
      if (!parts[i].includes("Kompetenzerwartungen")) continue;
      for (const [, li] of (parts[i + 1] ?? "").matchAll(/<li\b[^>]*>([\s\S]*?)<\/li>/gi)) {
        const text = normalize(decode(li.replace(/<[^>]*>/g, " ")));
        if (text) competencies.push(text);
      }
    }
  }
  return out;
}

for (const [track, file] of [["T", "t"], ["ABU", "abu"]]) {
  const raw = gunzipSync(read(`tests/fixtures/curriculum-${file}.html.gz`));
  assert.equal(createHash("sha256").update(raw).digest("hex"), coverage.curriculum_sha256[track], `SHA-256 ${track}`);
  const html = raw.toString("utf8");
  assert.ok(html.includes("<title>LehrplanPLUS - Berufsoberschule - 13 - Chemie - Fachlehrpläne</title>"));
  assert.ok(html.includes(`/fachlehrplan/bos/13/chemie/${file}"`));
  const rows = coverage.rows.filter((row) => row.track === track);
  const areas = extractAreas(html);
  assert.deepEqual(areas, coverage.learning_areas[track].map(({ lb, title, hours }) => ({
    heading: `C13 Lernbereich ${lb}: ${title}`,
    hours,
    competencies: rows.filter((row) => row.lb === lb).map((row) => normalize(row.competence)),
  })), track);
  assert.equal(areas.flatMap((area) => area.competencies).length, rows.length);
  console.log(`${track}: ${areas.length} areas, ${rows.length} verbatim rows, 0 missing or uncovered. Hours and SHA-256 match.`);
}
