import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import { readFileSync } from "node:fs";

const root = new URL("../", import.meta.url);
const read = (path) => readFileSync(new URL(path, root));
const hash = (bytes) => createHash("sha256").update(bytes).digest("hex");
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
    .toString()
    .replace(/<(dialog|script|style)\b[^>]*>[\s\S]*?<\/\1>/gi, " ")
    .replace(/<\/?(?:li|ul|ol|br|p|h[1-6]|div)\b[^>]*>/gi, " ")
    .replace(/<[^>]+>/g, " ")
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
assert.equal(coverage.rows.length, 53);
assert.equal(coverage.rows.filter((row) => row.kind === "expectation").length, 42);
assert.equal(coverage.rows.filter((row) => row.kind === "content").length, 11);
assert.equal(coverage.core_lessons + coverage.optional_lessons.length, 56);
assert.deepEqual(coverage.optional_lessons, []);
const text = pageText(source);
const missing = coverage.rows
  .filter((row) => !text.includes(row.competence.replace(/\s+/g, " ").trim()))
  .map((row) => row.code);
assert.deepEqual(missing, [], "Jede Curriculum-Zeile muss wörtlich vorkommen.");
assert.deepEqual(coverage.sequences, ["F1", "F2"]);
for (const neighbour of coverage.neighbours)
  assert.equal(hash(read(neighbour.file)), neighbour.sha256, neighbour.file);

assert.equal(mapping.status, "approved");
assert.equal(mapping.approved, "2026-12-07");
assert.match(mapping.source, /erteile ich sie hiermit/);
assert.equal(cell.replaces, undefined);
assert.equal(cell.retired_items, undefined);
assert.equal(mapping.rows.length, 8);
const itemSlugs = new Set(
  cell.atoms.flatMap((atom) => atom.practice_items.map((item) => item.slug)),
);
for (const source of mapping.sources) {
  const snapshot = read(source.file);
  assert.equal(hash(snapshot), source.sha256, source.file);
  assert.equal(JSON.parse(snapshot).tile_id, source.tile_id);
}
const oldItems = mapping.sources.flatMap((source) =>
  JSON.parse(read(source.file)).atoms.flatMap((atom) =>
    atom.practice_items,
  ),
);
assert.deepEqual(
  mapping.rows.map((row) => row.de_by_id).sort(),
  oldItems.map((item) => item.id).sort(),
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
const oldA = oldItems.find((item) => item.id.endsWith("J01") && item.id.includes("K8GAD"));
const nextA = cell.atoms
  .flatMap((atom) => atom.practice_items)
  .find((item) => item.slug === "fr11-gerondif-check");
assert.equal(nextA.question, oldA.question);
assert.equal(nextA.concept, oldA.concept);
assert.deepEqual(nextA.fast_check, oldA.fast_check);
assert.deepEqual(nextA.replaces, [oldA.id]);

console.log("ok: 53 verbatim rows (42 expectations, 11 contents); 0 missing.");
console.log("ok: Grade 10, Grade 11 and both legacy snapshots match their hashes.");
console.log("ok: 8 legacy items approved: one A transfer and seven C cards active; no retired_items.");
