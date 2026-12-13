import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import { readFileSync } from "node:fs";

/**
 * Checks coverage.json against the byte-exact LehrplanPLUS snapshots in
 * tests/fixtures in BOTH directions:
 *   1. every competence row in coverage.json is found verbatim in its snapshot;
 *   2. every competence item in the snapshot's Kompetenzerwartungen sections is
 *      present in coverage.json (no missed curriculum competences);
 *   3. both snapshots still match the SHA-256 hashes recorded in coverage.json.
 *
 *   node scripts/check-curriculum.mjs
 */
const read = (path) => readFileSync(new URL(`../${path}`, import.meta.url));
const coverage = JSON.parse(read("coverage.json"));
const sources = {
  BWL: read("tests/fixtures/curriculum-bwl.html"),
  VWL: read("tests/fixtures/curriculum-vwl.html"),
};

const entities = {
  nbsp: " ",
  hellip: "…",
  amp: "&",
  quot: '"',
  apos: "'",
  lt: "<",
  gt: ">",
  ndash: "–",
  mdash: "—",
  bull: "•",
  minus: "−",
  bdquo: "„",
  ldquo: "“",
  copy: "©",
  shy: "",
};
const decode = (text) =>
  text.replace(/&(#x[\da-f]+|#\d+|\w+);/gi, (original, entity) =>
    entity[0] === "#"
      ? String.fromCodePoint(
          entity[1].toLowerCase() === "x"
            ? Number.parseInt(entity.slice(2), 16)
            : Number(entity.slice(1)),
        )
      : (entities[entity] ?? original),
  );
const normalise = (text) => text.replace(/\s+/g, " ").trim();
/** The page text a learner reads: no scripts, styles or dialogs. */
const stripHtml = (raw) =>
  normalise(
    decode(
      raw
        .toString("utf8")
        .replace(/<(script|style|dialog)\b[^>]*>[\s\S]*?<\/\1>/gi, "")
        .replace(/<img\b[^>]*\balt="([^"]*)"[^>]*>/gi, "$1")
        .replace(/<[^>]*>/g, ""),
    ),
  );

/** Extract every competence sentence from the snapshot's Kompetenzerwartungen blocks. */
const extractSnapshotCompetences = (raw) => {
  const cleaned = raw
    .toString("utf8")
    .replace(/<(script|style|dialog)\b[^>]*>[\s\S]*?<\/\1>/gi, "")
    .replace(/<img\b[^>]*\balt="([^"]*)"[^>]*>/gi, "$1");
  const blocks = cleaned.split(/(?=Lernbereich \d+:)/).slice(1);
  const found = [];
  for (const block of blocks) {
    const beforeInhalte = block.split(/Inhalte zu den Kompetenzen:/)[0];
    const keSection = beforeInhalte.split(/Kompetenzerwartungen/).slice(-1)[0] ?? "";
    for (const m of keSection.matchAll(/<li\b[^>]*>([\s\S]*?)<\/li>/gi)) {
      let inner = m[1]
        .split(/<div\b[^>]*class="[^"]*(?:meta|kategorie|querverweis|hinweis|tag|kompetenz_info|badge)/i)[0]
        .split(/<ul\b/i)[0];
      inner = normalise(decode(inner.replace(/<[^>]+>/g, "")))
        .split(/\s+(?:Prozessbezogene Kompetenzen:|Gegenstandsbereiche:|Weitere fachliche Kategorien:|Übergreifende Ziele:|Querverweise:)/)[0]
        .trim();
      if (inner.length > 25 && !inner.startsWith("Berufsoberschule ") && !inner.startsWith("Fachoberschule ")) {
        found.push(inner);
      }
    }
  }
  return found;
};

for (const [subject, raw] of Object.entries(sources)) {
  const hash = createHash("sha256").update(raw).digest("hex");
  assert.equal(
    hash,
    coverage.curriculum_sha256[subject],
    `snapshot of Fachlehrplan ${subject} changed: ${hash}`,
  );
}

let total = 0;
for (const subject of Object.keys(sources)) {
  const text = stripHtml(sources[subject]);
  const rows = coverage.rows.filter((row) => row.subject.toUpperCase() === subject);
  const missing = rows.filter((row) => !text.includes(normalise(row.competence)));
  assert.deepEqual(
    missing.map((row) => row.competence),
    [],
    `${missing.length} competence row(s) of ${subject} are not verbatim in the snapshot`,
  );
  // Reverse direction: every competence in the snapshot is covered in coverage.json
  const snapCompetences = extractSnapshotCompetences(sources[subject]);
  const rowSet = new Set(rows.map((row) => normalise(row.competence)));
  const uncovered = snapCompetences.filter((c) => !rowSet.has(c));
  assert.deepEqual(
    uncovered,
    [],
    `${uncovered.length} snapshot competence(s) of ${subject} missing from coverage.json`,
  );
  assert.equal(
    snapCompetences.length,
    rows.length,
    `${subject}: snapshot competence count (${snapCompetences.length}) must equal coverage rows (${rows.length})`,
  );
  total += rows.length;
  console.log(`${subject}: ${rows.length} rows, 0 not found in the snapshot (reverse check: ${snapCompetences.length}/${rows.length})`);
}
console.log(
  `${total} verbatim competence rows in total (bidirectional); both snapshot SHA-256 hashes match coverage.json.`,
);
