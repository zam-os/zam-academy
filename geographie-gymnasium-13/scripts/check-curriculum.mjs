import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import { readFileSync } from "node:fs";
import { gunzipSync } from "node:zlib";

const read = (path) => readFileSync(new URL(`../${path}`, import.meta.url));
const json = (path) => JSON.parse(read(path));
const coverage = json("coverage.json");
const normalize = (text) => text.replace(/\s+/gu, " ").trim();

const entities = {
  nbsp: " ", amp: "&", quot: '"', apos: "'", lt: "<", gt: ">",
  ndash: "–", mdash: "—", hellip: "…", minus: "−",
};
function plain(markup) {
  return normalize(markup
    .replace(/<(script|style|dialog)\b[^>]*>[\s\S]*?<\/\1>/gi, "")
    .replace(/<[^>]*>/g, "")
    .replace(/&(#x[\da-f]+|#\d+|\w+);/gi, (original, entity) => {
      if (entity.startsWith("#x")) return String.fromCodePoint(parseInt(entity.slice(2), 16));
      if (entity.startsWith("#")) return String.fromCodePoint(Number(entity.slice(1)));
      return entities[entity] ?? original;
    }));
}

for (const track of ["gA", "eA"]) {
  const raw = gunzipSync(read(`tests/fixtures/lehrplan-${track.toLowerCase()}.html.gz`));
  assert.equal(createHash("sha256").update(raw).digest("hex"), coverage.curriculum_sha256[track]);
  const parts = raw.toString("utf8").split(/<strong>Geo13<\/strong>\s*<span>Lernbereich (\d+):<\/span>\s*<span>(.*?)<\/span>/s);
  const counts = { competences: 0, content: 0 };
  for (let i = 1; i < parts.length; i += 3) {
    const lb = Number(parts[i]);
    const sections = parts[i + 2].split(/<h3 class="plain">(?:Kompetenzerwartungen|Inhalte zu den Kompetenzen:?)<\/h3>/);
    const sectionRows = (section) => [...(section?.match(/<ul>([\s\S]*?)<\/ul>/)?.[1] ?? "").matchAll(/<li[^>]*>([\s\S]*?)<\/li>/g)]
      .map((match) => plain(match[1]));
    const area = coverage.areas.find((entry) => entry.track === track && entry.lb === lb);
    assert.equal(area.title, plain(parts[i + 1]));
    assert.equal(area.hours, Number(sections[0].match(/ca\.\s*(\d+)\s*Std\./)?.[1]) || null);
    const competences = coverage.rows.filter((row) => row.track === track && row.lb === lb);
    const content = coverage.contents.filter((row) => row.track === track && row.lb === lb);
    assert.deepEqual(competences.map((row) => row.competence), sectionRows(sections[1]), `${track} LB ${lb} competences`);
    assert.deepEqual(content.map((row) => row.content), sectionRows(sections[2]), `${track} LB ${lb} contents`);
    counts.competences += competences.length;
    counts.content += content.length;
  }
  assert.equal((parts.length - 1) / 3, 5);
  console.log(`${track}: 5 areas, ${counts.competences} verbatim competences, ${counts.content} verbatim content items; SHA-256 matches.`);
}

const mapping = json("replaces-de-by.json");
const cell = json("cell.json");
assert.equal(mapping.status, "approved");
assert.equal(mapping.approved, "2026-12-13");
assert.ok(mapping.source?.includes("Freigabe für Kartenübernahmen erteilt."));
assert.equal(cell.retired_items, undefined);
assert.ok(cell.atoms.every((atom) => atom.practice_items.every((item) => item.replaces === undefined)));
const inventoried = [];
for (const source of mapping.sources) {
  const raw = read(source.file);
  const snapshot = JSON.parse(raw);
  assert.equal(createHash("sha256").update(raw).digest("hex"), source.sha256);
  assert.equal(snapshot.tile_id, source.tile_id);
  assert.equal(snapshot.version, source.version);
  for (const atom of snapshot.atoms) {
    for (const item of atom.practice_items) inventoried.push(`${source.tile_id}/${item.id}`);
  }
}
assert.deepEqual(mapping.rows.map((row) => {
  assert.equal(row.action, "keep-active");
  assert.equal(row.category, "C");
  assert.equal(row.academy_slug, null);
  assert.ok(row.reason);
  return `${row.de_by_cell}/${row.de_by_id}`;
}).sort(), inventoried.sort());
console.log(`${inventoried.length} legacy items accounted for, with both snapshot hashes verified.`);
