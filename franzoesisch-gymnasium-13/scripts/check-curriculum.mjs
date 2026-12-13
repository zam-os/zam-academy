import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import { readFileSync } from "node:fs";

const root = new URL("../", import.meta.url);
const read = (path) => readFileSync(new URL(path, root));
const hash = (bytes) => createHash("sha256").update(bytes).digest("hex");
const entities = {
  nbsp: " ", amp: "&", quot: '"', apos: "'", lt: "<", gt: ">",
  ndash: "–", mdash: "—", hellip: "…", laquo: "«", raquo: "»", shy: "\u00ad",
};
const pageText = (source) =>
  source
    .toString()
    .replace(/<(dialog|script|style)\b[^>]*>[\s\S]*?<\/\1>/gi, " ")
    .replace(/<\/?(?:li|ul|ol|br|p|h[1-6]|div)\b[^>]*>/gi, " ")
    .replace(/<[^>]+>/g, " ")
    .replace(/&#(x[\da-f]+|\d+);?/gi, (_, number) =>
      String.fromCodePoint(number[0].toLowerCase() === "x"
        ? parseInt(number.slice(1), 16)
        : Number(number)))
    .replace(/&([a-z]+);/gi, (match, name) => entities[name] ?? match)
    .replace(/\s+/g, " ")
    .trim();

const coverage = JSON.parse(read("coverage.json"));
const cell = JSON.parse(read("cell.json"));
const mapping = JSON.parse(read("replaces-de-by.json"));
const snapshotByTrack = {
  gA: pageText(read(coverage.curricula.gA.file)),
  eA: pageText(read(coverage.curricula.eA.file)),
  spaet: pageText(read(coverage.curricula.spaet.file)),
};

assert.equal(coverage.rows.length, 236);
assert.equal(coverage.rows.filter((row) => row.track === "gA").length, 84);
assert.equal(coverage.rows.filter((row) => row.track === "eA").length, 96);
assert.equal(coverage.rows.filter((row) => row.track === "spaet").length, 56);
assert.equal(coverage.rows.filter((row) => row.kind === "content").length, 23);
assert.equal(coverage.core_lessons + coverage.optional_lessons.length, 51);
for (const track of ["gA", "eA", "spaet"])
  assert.equal(hash(read(coverage.curricula[track].file)), coverage.curricula[track].sha256);
for (const neighbour of coverage.neighbours)
  assert.equal(hash(read(neighbour.file)), neighbour.sha256, neighbour.file);

const missing = coverage.rows
  .filter((row) => !snapshotByTrack[row.track].includes(row.competence.replace(/\s+/g, " ").trim()))
  .map((row) => `${row.track}:${row.code}`);
assert.deepEqual(missing, [], "Jede Curriculum-Zeile muss wörtlich vorkommen.");

// Approved by Thomas on 2026-12-13: exactly the J01 history moves, C stays active.
assert.equal(mapping.status, "approved");
assert.equal(mapping.approved, "2026-12-13");
assert.match(mapping.source, /Freigabe für Kartenübernahmen erteilt/);
assert.equal(cell.retired_items, undefined);
const items = cell.atoms.flatMap((atom) => atom.practice_items);
assert.equal(mapping.rows.length, 4);
for (const source of mapping.sources) {
  const snapshot = read(source.file);
  assert.equal(hash(snapshot), source.sha256, source.file);
  assert.equal(JSON.parse(snapshot).tile_id, source.tile_id);
}
const oldItems = mapping.sources.flatMap((source) =>
  JSON.parse(read(source.file)).atoms.flatMap((atom) => atom.practice_items));
assert.deepEqual(
  mapping.rows.map((row) => row.de_by_id).sort(),
  oldItems.map((item) => item.id).sort(),
);
const slugs = new Set(items.map((item) => item.slug));
for (const row of mapping.rows) {
  if (row.category === "A" || row.category === "B") {
    assert.equal(row.action, "replace");
    assert.equal(slugs.has(row.academy_slug), true, row.academy_slug);
    const oldItem = oldItems.find((item) => item.id === row.de_by_id);
    const next = items.find((item) => item.slug === row.academy_slug);
    assert.equal(next.question, oldItem.question);
    assert.equal(next.concept, oldItem.concept);
    assert.deepEqual(next.fast_check, oldItem.fast_check);
    assert.deepEqual(next.replaces, [row.de_by_id]);
  } else {
    assert.equal(row.action, "keep-active", row.de_by_id);
    assert.equal(row.academy_slug, null);
  }
}
assert.deepEqual(
  items.filter((item) => item.replaces).map((item) => item.slug),
  ["fr13-francophonie-outre-mer-check"],
);

const rows = coverage.rows.length;
console.log(`ok: ${rows} verbatim rows (${rows - 23} expectations, 23 contents); 0 missing.`);
console.log("ok: gA, eA and spät snapshots of grade 13 and the F12 spät neighbour match their hashes.");
console.log("ok: 4 legacy items approved: 1 A transfer (J01) and 3 C active; no retired_items.");
