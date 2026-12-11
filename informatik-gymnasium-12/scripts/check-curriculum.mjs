import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import { readFileSync } from "node:fs";
import { gunzipSync } from "node:zlib";

const read = (file) => readFileSync(new URL("../" + file, import.meta.url), "utf8");
const coverage = JSON.parse(read("coverage.json"));

const normalize = (text) => text.replace(/\s+/gu, " ").trim();
const decode = (text) => text
  .replace(/&#(\d+);/g, (_, n) => String.fromCodePoint(Number(n)))
  .replace(/&#x([0-9a-f]+);/gi, (_, h) => String.fromCodePoint(parseInt(h, 16)))
  .replace(/&nbsp;/g, " ")
  .replace(/&lt;/g, "<")
  .replace(/&gt;/g, ">")
  .replace(/&quot;/g, '"')
  .replace(/&amp;/g, "&");

function clean(html) {
  return normalize(decode(html.replace(/<[^>]+>/g, " ")));
}

for (const [track, source] of Object.entries(coverage.curriculum)) {
  // Verify the retrieved HTML bytes after removing the snapshot compression.
  const raw = gunzipSync(readFileSync(new URL("../" + source.snapshot, import.meta.url)));
  const html = raw.toString("utf8");
  assert.equal(createHash("sha256").update(raw).digest("hex"), source.curriculum_sha256, track);
  assert.match(html, /<title>LehrplanPLUS - Gymnasium - 12 - Informatik - Fachlehrpläne<\/title>/u);
  const sections = html.split(/<strong>Inf12<\/strong>\s*<span>Lernbereich (\d+):<\/span>\s*<span>([^<]+)<\/span>/u);
  const found = [];
  for (let index = 1; index < sections.length; index += 3) {
    const [lb, title, section] = sections.slice(index, index + 3);
    const hours = Number(section.match(/ca\. (\d+) Std\./u)?.[1]);
    found.push({ track, lb, title, hours });
    for (const [key, heading, field] of [
      ["rows", "Kompetenzerwartungen", "competence"],
      ["contents", "Inhalte zu den Kompetenzen:", "content"],
    ]) {
      const list = section.split(heading + "</h3>")[1]?.match(/<ul>([\s\S]*?)<\/ul>/u)?.[1];
      assert.ok(list, `${track} LB ${lb} ${heading}`);
      const official = [...list.matchAll(/<li\b[^>]*>([\s\S]*?)<\/li>/gu)]
        .map((match) => clean(match[1].split("<dialog")[0]));
      const mapped = coverage[key].filter((row) => row.track === track && row.lb === lb);
      assert.deepEqual(mapped.map((row) => normalize(row[field])), official, `${track} LB ${lb} ${heading}`);
      assert.deepEqual(mapped.map((row) => row.position), official.map((_, index) => index + 1));
      assert.ok(mapped.every((row) => row.lessons.length > 0));
    }
  }
  assert.deepEqual(coverage.areas.filter((area) => area.track === track), found);
}

assert.equal(Object.keys(coverage.curriculum).length, 3);
console.log(`${coverage.rows.length} competences and ${coverage.contents.length} content bullets match all three ISB snapshots.`);

const legacy = JSON.parse(read("replaces-de-by.json"));
const inventory = [...legacy.rows, ...legacy.existing_transfers];
const expected = [];
for (const source of legacy.sources) {
  const raw = readFileSync(new URL("../" + source.file, import.meta.url));
  assert.equal(createHash("sha256").update(raw).digest("hex"), source.sha256, source.file);
  const cell = JSON.parse(raw);
  assert.equal(cell.tile_id, source.tile_id);
  assert.equal(cell.version, source.version);
  for (const atom of cell.atoms) {
    for (const item of atom.practice_items) expected.push(cell.tile_id + ":" + item.id);
  }
}
assert.deepEqual(inventory.map((row) => row.de_by_cell + ":" + row.de_by_id).sort(), expected.sort());
console.log(expected.length + " legacy card IDs accounted for in " + legacy.sources.length + " byte-checked snapshots.");
