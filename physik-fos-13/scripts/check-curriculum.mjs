import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import { readFileSync } from "node:fs";

/**
 * Checks coverage.json against the byte-exact LehrplanPLUS snapshot in
 * tests/fixtures: every competence row is found verbatim in the text of its
 * Fachlehrplan (formula images replaced by their alt text, whitespace
 * normalised), and the snapshot still has the SHA-256 the audit recorded.
 *
 *   node scripts/check-curriculum.mjs
 */
const read = (path) => readFileSync(new URL(`../${path}`, import.meta.url));
const coverage = JSON.parse(read("coverage.json"));
const sources = {
  T: read("tests/fixtures/curriculum-t.html"),
};

const entities = {
  nbsp: " ",
  uuml: "ü",
  auml: "ä",
  ouml: "ö",
  Uuml: "Ü",
  Auml: "Ä",
  Ouml: "Ö",
  szlig: "ß",
  hellip: "…",
  amp: "&",
  quot: '"',
  apos: "'",
  lt: "<",
  gt: ">",
  ndash: "–",
  mdash: "—",
  bull: "•",
  minus: "−",
  bdquo: "„",
  ldquo: "“",
  rdquo: "”",
  copy: "©",
  shy: "",
};
const decode = (text) =>
  text.replace(/&(#x[\da-f]+|#\d+|\w+);/gi, (original, entity) =>
    entity[0] === "#"
      ? String.fromCodePoint(
          entity[1].toLowerCase() === "x"
            ? Number.parseInt(entity.slice(2), 16)
            : Number(entity.slice(1)),
        )
      : (entities[entity] ?? original),
  );
const normalise = (text) => text.replace(/\s+/g, " ").trim();
/** The page text a learner reads: no scripts, styles or dialogs, formula images as their alt text. */
const stripHtml = (raw) =>
  normalise(
    decode(
      raw
        .toString("utf8")
        .replace(/<(script|style|dialog)\b[^>]*>[\s\S]*?<\/\1>/gi, "")
        .replace(/<img\b[^>]*\balt="([^"]*)"[^>]*>/gi, "$1")
        .replace(/<[^>]*>/g, ""),
    ),
  );

for (const [track, raw] of Object.entries(sources)) {
  const hash = createHash("sha256").update(raw).digest("hex");
  assert.equal(
    hash,
    coverage.curriculum_sha256[track],
    `snapshot of Fachlehrplan ${track} changed: ${hash}`,
  );
}

let total = 0;
for (const track of Object.keys(sources)) {
  const text = stripHtml(sources[track]);
  const rows = coverage.rows.filter((row) => row.track === track);
  const missing = rows.filter(
    (row) => !text.includes(normalise(row.competence)),
  );
  assert.deepEqual(
    missing.map((row) => row.competence),
    [],
    `${missing.length} competence row(s) of ${track} are not verbatim in the snapshot`,
  );
  total += rows.length;
  console.log(`${track}: ${rows.length} rows, 0 not found in the snapshot`);
}
console.log(
  `${total} verbatim competence rows in total; snapshot SHA-256 matches coverage.json.`,
);
