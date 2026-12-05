import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import { readFileSync } from "node:fs";

const read = (file) => readFileSync(file, "utf8");
const coverage = JSON.parse(read("coverage.json"));
const lessons = JSON.parse(read("src/curriculum/lessons-lb1.json"));
const snapshot = read(coverage.snapshot);
const sha256 = (text) => createHash("sha256").update(text).digest("hex");
assert.equal(sha256(snapshot), coverage.snapshot_sha256);

const normalize = (text) => text.replace(/\s+/gu, " ").trim();
const plain = (text) =>
  normalize(
    text
      .replace(/<(dialog|script|style)\b[^>]*>[\s\S]*?<\/\1>/gi, "")
      .replace(/<[^>]+>/g, "")
      .replaceAll("&nbsp;", " ")
      .replaceAll("&amp;", "&"),
  );
const full = process.argv[2] ? read(process.argv[2]) : null;
if (full) assert.equal(sha256(full), coverage.curriculum_sha256);

const coveredLessons = new Set();
const documents = [plain(snapshot), ...(full ? [plain(full)] : [])];
for (const row of [...coverage.rows, ...coverage.content]) {
  const quote = row.competence ?? row.text;
  for (const document of documents)
    assert.ok(document.includes(normalize(quote)), `Missing wording: ${quote}`);
  assert.ok(row.lessons.length > 0);
  for (const id of row.lessons) {
    assert.equal(lessons.find((lesson) => lesson.id === id)?.lb, row.lb, id);
    if (row.competence) coveredLessons.add(id);
  }
  if (row.competence)
    assert.ok(["implemented", "supported"].includes(row.status));
}
assert.deepEqual(
  [...coveredLessons].sort(),
  lessons.map(({ id }) => id).sort(),
);
console.log(
  `${coverage.rows.length} verbatim competences and ${coverage.content.length} content entries, 0 not found; ${full ? "both hashes match" : "excerpt hash matches"}.`,
);
