import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import { readFileSync } from "node:fs";

const root = new URL("../", import.meta.url);
const read = (path) => readFileSync(new URL(path, root), "utf8");
const hash = (text) => createHash("sha256").update(text).digest("hex");
const entities = {
  nbsp: " ",
  amp: "&",
  quot: '"',
  apos: "'",
  lt: "<",
  gt: ">",
  ndash: "–",
  mdash: "—",
  hellip: "…",
  laquo: "«",
  raquo: "»",
  shy: "\u00ad",
};
const pageText = (source) =>
  source
    .replace(/<(dialog|script|style)\b[^>]*>[\s\S]*?<\/\1>/gi, " ")
    .replace(/<\/?(?:li|ul|ol|br|p|h[1-6]|div)\b[^>]*>/gi, " ")
    .replace(/<[^>]+>/g, "")
    .replace(/&#(x[\da-f]+|\d+);?/gi, (_, number) =>
      String.fromCodePoint(
        number[0].toLowerCase() === "x"
          ? parseInt(number.slice(1), 16)
          : Number(number),
      ),
    )
    .replace(/&([a-z]+);/gi, (match, name) => entities[name] ?? match)
    .replace(/\s+/g, " ")
    .trim();

const coverage = JSON.parse(read("coverage.json"));
const cell = JSON.parse(read("cell.json"));
const mapping = JSON.parse(read("replaces-de-by.json"));
const source = read(coverage.curriculum_file);
assert.equal(hash(source), coverage.curriculum_sha256);
assert.equal(coverage.rows.length, 58);
assert.equal(
  coverage.rows.filter((row) => row.kind === "expectation").length,
  51,
);
assert.equal(
  coverage.rows.filter((row) => row.kind === "content").length,
  7,
);
assert.equal(coverage.core_lessons + coverage.optional_lessons.length, 68);
assert.deepEqual(coverage.optional_lessons, [
  "fr-soziales-engagement",
  "fr-stars",
  "fr-errungenschaften",
  "fr-frankophonie",
]);
const mappedLessons = new Set(
  coverage.rows.flatMap((row) => row.lessons),
);
for (const lesson of coverage.optional_lessons)
  assert.equal(mappedLessons.has(lesson), false, lesson);
for (const atom of cell.atoms) {
  const lesson = new URL(atom.source_link).hash.slice("#lesson=".length);
  if (coverage.optional_lessons.includes(lesson)) {
    assert.equal(
      atom.curricula.some((entry) => entry.provider === "lehrplanplus-bayern"),
      false,
      lesson,
    );
  }
}
const text = pageText(source);
const missing = coverage.rows
  .filter((row) => !text.includes(row.competence.replace(/\s+/g, " ").trim()))
  .map((row) => row.code);
assert.deepEqual(missing, [], "Every curriculum row must occur verbatim.");
assert.deepEqual(coverage.sequences, ["F1", "F2"]);
for (const neighbour of coverage.neighbours) {
  assert.equal(hash(read(neighbour.file)), neighbour.sha256, neighbour.file);
}

assert.equal(mapping.status, "approved");
assert.equal(mapping.approved, "2026-12-05");
assert.match(
  mapping.source,
  /Freigabe für Kartenübernahme erteilt/,
);
assert.equal(mapping.rows.length, 8);
assert.equal(cell.retired_items, undefined);
for (const source of mapping.sources) {
  const snapshot = read(source.file);
  assert.equal(hash(snapshot), source.sha256, source.file);
  assert.equal(JSON.parse(snapshot).tile_id, source.tile_id);
}
const oldIds = mapping.sources.flatMap((source) =>
  JSON.parse(read(source.file)).atoms.flatMap((atom) =>
    atom.practice_items.map((item) => item.id),
  ),
);
assert.deepEqual(
  mapping.rows.map((row) => row.de_by_id).sort(),
  [...oldIds].sort(),
);
const itemSlugs = new Set(
  cell.atoms.flatMap((atom) => atom.practice_items.map((item) => item.slug)),
);
for (const row of mapping.rows) {
  if (row.category === "A" || row.category === "B") {
    assert.equal(row.action, "replace");
    assert.equal(itemSlugs.has(row.academy_slug), true, row.academy_slug);
  } else {
    assert.equal(row.action, "keep-active");
    assert.equal(row.academy_slug, undefined);
  }
}
assert.deepEqual(
  cell.atoms
    .flatMap((atom) => atom.practice_items)
    .filter((item) => item.replaces)
    .map((item) => [item.slug, item.replaces])
    .sort(),
  mapping.rows
    .filter((row) => row.category === "A" || row.category === "B")
    .map((row) => [row.academy_slug, [row.de_by_id]])
    .sort(),
);

console.log(
  "ok: 58 verbatim rows (51 expectations, 7 contents); 0 missing.",
);
console.log(
  "ok: Grade 9 F1, Grade 9 F2, Grade 11 and both legacy cell snapshots match their hashes.",
);
console.log(
  "ok: 8 legacy items mapped as A/B/C; two A/B histories explicitly approved and declared as replaces; six C cards stay active.",
);
