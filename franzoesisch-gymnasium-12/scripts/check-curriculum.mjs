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

assert.equal(coverage.rows.length, 240);
assert.equal(coverage.rows.filter((row) => row.track === "gA").length, 84);
assert.equal(coverage.rows.filter((row) => row.track === "eA").length, 96);
assert.equal(coverage.rows.filter((row) => row.track === "spaet").length, 60);
assert.equal(coverage.rows.filter((row) => row.kind === "content").length, 24);
assert.equal(coverage.core_lessons + coverage.optional_lessons.length, 59);
for (const track of ["gA", "eA", "spaet"])
  assert.equal(hash(read(coverage.curricula[track].file)), coverage.curricula[track].sha256);
for (const neighbour of coverage.neighbours)
  assert.equal(hash(read(neighbour.file)), neighbour.sha256, neighbour.file);

const missing = coverage.rows
  .filter((row) => !snapshotByTrack[row.track].includes(row.competence.replace(/\s+/g, " ").trim()))
  .map((row) => `${row.track}:${row.code}`);
assert.deepEqual(missing, [], "Jede Curriculum-Zeile muss wörtlich vorkommen.");

assert.equal(mapping.status, "approved");
assert.equal(mapping.approved, "2026-12-09");
assert.match(mapping.source, /Mapping freigegeben/);
assert.equal(cell.retired_items, undefined);
assert.equal(mapping.rows.length, 4);
assert.equal(mapping.rows.filter((row) => row.category === "A").length, 2);
assert.equal(mapping.rows.filter((row) => row.category === "C").length, 2);
const itemSlugs = new Set(
  cell.atoms.flatMap((atom) => atom.practice_items.map((item) => item.slug)),
);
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
for (const row of mapping.rows) {
  if (row.category === "A" || row.category === "B") {
    assert.equal(row.action, "replace");
    assert.equal(itemSlugs.has(row.academy_slug), true, row.academy_slug);
  } else {
    assert.equal(row.action, "keep-active");
    assert.equal(row.academy_slug, undefined);
  }
}
const newItems = cell.atoms.flatMap((atom) => atom.practice_items);
for (const row of mapping.rows.filter((candidate) => candidate.category === "A")) {
  const oldItem = oldItems.find((item) => item.id === row.de_by_id);
  const next = newItems.find((item) => item.slug === row.academy_slug);
  assert.equal(next.question, oldItem.question);
  assert.equal(next.concept, oldItem.concept);
  assert.deepEqual(next.fast_check, oldItem.fast_check);
  assert.deepEqual(next.replaces, [row.de_by_id]);
}

console.log("ok: 240 verbatim rows (216 expectations, 24 contents); 0 missing.");
console.log("ok: gA, eA, spät-beginnend und F11-Nachbar-Snapshot match their hashes.");
console.log("ok: 4 legacy items of the grade-12 cell approved: 2 A transfers and 2 C active; no retired_items. The grade-13 cell is mapped in franzoesisch-gymnasium-13.");
