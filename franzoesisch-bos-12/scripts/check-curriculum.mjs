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
  shy: "",
  bdquo: "„",
  ldquo: "“",
  rsquo: "’",
  lsquo: "‘",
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
    .replace(/\[\/?(?:lang|decision)(?:=[^\]]+)?\]/gi, " ")
    .replace(/\s*\.{3}\s*/g, " … ")
    .replace(/\s+/g, " ")
    .trim();

const coverage = JSON.parse(read("coverage.json"));
let total = 0;
for (const track of ["G", "A", "AHR", "F"]) {
  const source = read(coverage.curriculum_file[track]);
  assert.equal(hash(source), coverage.curriculum_sha256[track]);
  const text = pageText(source);
  const rows = coverage.rows.filter((row) => row.track === track);
  const missing = rows
    .filter((row) => {
      const competence = row.competence
        .replace(/\[\/?(?:lang|decision)(?:=[^\]]+)?\]/gi, " ")
        .replace(/\s*\.{3}\s*/g, " … ")
        .replace(/\s+/g, " ")
        .trim();
      return !text.includes(competence);
    })
    .map((row) => row.code);
  assert.deepEqual(missing, [], `${track}: wörtliche Curriculum-Zeilen fehlen`);
  total += rows.length;
  console.log(`${track}: ${rows.length} rows, 0 not found; SHA-256 matches.`);
}
assert.equal(total, 222);
assert.equal(coverage.core_lessons, 75);
console.log("ok: 222 verbatim rows (207 expectations, 15 topic contents), 0 missing.");
