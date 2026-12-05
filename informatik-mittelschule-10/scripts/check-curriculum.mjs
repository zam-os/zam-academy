import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import { readFileSync } from "node:fs";
import { gunzipSync } from "node:zlib";

const root = new URL("../", import.meta.url);
const coverage = JSON.parse(readFileSync(new URL("coverage.json", root), "utf8"));
const lessons = readFileSync(new URL("src/curriculum/stage-datenbanken.ts", root), "utf8");
const ids = [...lessons.matchAll(/lesson\([^)]*,\s*\{\s*id:\s*"([a-z0-9-]+)"/g)].map((match) => match[1]);
assert.equal(ids.length, coverage.core_lessons);
assert.equal(new Set(ids).size, ids.length);

function decode(text) {
  const named = { nbsp: " ", amp: "&", lt: "<", gt: ">", quot: '"', ndash: "–", mdash: "—" };
  return text
    .replace(/&#(\d+);/g, (_, n) => String.fromCodePoint(Number(n)))
    .replace(/&#x([0-9a-f]+);/gi, (_, hex) => String.fromCodePoint(parseInt(hex, 16)))
    .replace(/&(\w+);/g, (entity, name) => named[name] ?? entity)
    .replace(/\s+/gu, " ")
    .trim();
}

const page = gunzipSync(readFileSync(new URL("tests/fixtures/curriculum-m.html.gz", root)));
assert.equal(createHash("sha256").update(page).digest("hex"), coverage.curriculum_sha256);
const html = page.toString("utf8").replace(/<dialog\b[\s\S]*?<\/dialog>/gi, "");
assert.ok(/<small>Fachlehrplan<\/small>\s*Informatik M10/u.test(html));
const areas = [...html.matchAll(/<strong>Inf10<\/strong>\s*<span>Lernbereich (\d+):<\/span>\s*<span>([^<]+)<\/span>/gu)];
assert.deepEqual(areas.map(([, lb, title]) => [Number(lb), decode(title)]), coverage.learning_areas.map(({ lb, title }) => [lb, title]));
const groups = [...html.matchAll(
  /<h3 class="plain">(Kompetenzerwartungen|Inhalte zu den Kompetenzen:)<\/h3>[\s\S]*?<ul>([\s\S]*?)<\/ul>/gu,
)];
assert.equal(groups.length, 2, "Inf10 has one Lernbereich");

for (const [, heading, list] of groups) {
  const label = heading === "Kompetenzerwartungen" ? "competence" : "content";
  const rows = label === "competence" ? coverage.rows : coverage.content_rows;
  const actual = [...list.matchAll(/<li>([\s\S]*?)<\/li>/gu)].map(([, item]) =>
    decode(item.replace(/<[^>]+>/gu, "")),
  );
  assert.deepEqual(rows.map((row) => row[label]), actual, `Inf10 LB 1: ${label}`);
  for (const row of rows) {
    assert.equal(row.lb, 1);
    assert.ok(row.lessons.length > 0);
    for (const id of row.lessons) assert.ok(ids.includes(id), `Unknown lesson ${id}`);
  }
}
for (const row of coverage.rows) {
  assert.ok(["implemented", "supported"].includes(row.status));
  assert.ok(row.evidence.trim().length);
}
const covered = new Set([...coverage.rows.flatMap((row) => row.lessons), ...coverage.optional_lessons]);
assert.deepEqual(covered, new Set(ids));
console.log(`Inf10 LB 1: ${coverage.rows.length} competencies and ${coverage.content_rows.length} content bullets match the official snapshot verbatim (0 missing).`);
