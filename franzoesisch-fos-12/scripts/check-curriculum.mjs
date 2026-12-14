import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import { readFileSync } from "node:fs";
import { gunzipSync } from "node:zlib";
import { JSDOM } from "jsdom";

const root = new URL("../", import.meta.url);
const read = (path) => readFileSync(new URL(path, root));
const hash = (bytes) => createHash("sha256").update(bytes).digest("hex");
const normalize = (text) => text
  .replace(/\[\/?(?:lang|decision)(?:=[^\]]+)?\]/gi, " ")
  .replace(/\s*\.{3}\s*/g, " … ")
  .replace(/\s+/g, " ")
  .trim();

function readStatements(source) {
  const document = new JSDOM(source.toString()).window.document;
  const groups = [...document.querySelectorAll(".thema_absch")].filter((group) =>
    /Kompetenzerwartungen|Inhalte zu den Kompetenzen/.test(group.querySelector("h3,h5")?.textContent ?? ""),
  );
  return groups.flatMap((group) =>
    [...group.querySelectorAll(":scope > ul > li")].map((statement) => {
      for (const br of statement.querySelectorAll("br")) br.replaceWith(" ");
      return normalize(statement.textContent);
    }),
  );
}

const coverage = JSON.parse(read("coverage.json"));
let total = 0;
for (const [track, count] of Object.entries({ G: 54, A: 58, AHR: 52, F: 58 })) {
  const source = gunzipSync(read(coverage.curriculum_file[track]));
  assert.equal(hash(source), coverage.curriculum_sha256[track]);
  const statements = readStatements(source);
  assert.equal(statements.length, count);
  const rows = coverage.rows.filter((row) => row.track === track);
  assert.equal(rows.length, count);
  const missing = rows
    .filter(({ competence }) => !statements.includes(normalize(competence)))
    .map(({ code }) => code);
  assert.deepEqual(missing, [], `${track}: wörtliche Curriculum-Zeilen fehlen`);
  total += rows.length;
  console.log(`${track}: ${rows.length} rows, 0 not found; SHA-256 matches.`);
}
assert.equal(total, 222);
assert.equal(coverage.core_lessons, 87);
console.log("ok: 222 verbatim rows (207 expectations, 15 topic contents), 0 missing.");
