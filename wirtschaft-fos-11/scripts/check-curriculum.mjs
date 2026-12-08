import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import { readFileSync } from "node:fs";

/**
 * Checks coverage.json against the byte-exact LehrplanPLUS snapshots in
 * tests/fixtures: every competence row is found verbatim in the text of its
 * Fachlehrplan (whitespace normalised), and both snapshots still have the
 * SHA-256 the audit recorded. The two snapshots are the two subjects (BWL,
 * VWL) of the one Ausbildungsrichtung Wirtschaft (W).
 *
 *   node scripts/check-curriculum.mjs
 */
const read = (path) => readFileSync(new URL(`../${path}`, import.meta.url));
const coverage = JSON.parse(read("coverage.json"));
const sources = {
  BWL: read("tests/fixtures/curriculum-bwl.html"),
  VWL: read("tests/fixtures/curriculum-vwl.html"),
};

const entities = {
  nbsp: " ",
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
/** The page text a learner reads: no scripts, styles or dialogs. */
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

for (const [subject, raw] of Object.entries(sources)) {
  const hash = createHash("sha256").update(raw).digest("hex");
  assert.equal(
    hash,
    coverage.curriculum_sha256[subject],
    `snapshot of Fachlehrplan ${subject} changed: ${hash}`,
  );
}

let total = 0;
for (const subject of Object.keys(sources)) {
  const text = stripHtml(sources[subject]);
  const rows = coverage.rows.filter((row) => row.subject.toUpperCase() === subject);
  const missing = rows.filter((row) => !text.includes(normalise(row.competence)));
  assert.deepEqual(
    missing.map((row) => row.competence),
    [],
    `${missing.length} competence row(s) of ${subject} are not verbatim in the snapshot`,
  );
  total += rows.length;
  console.log(`${subject}: ${rows.length} rows, 0 not found in the snapshot`);
}
console.log(
  `${total} verbatim competence rows in total; both snapshot SHA-256 hashes match coverage.json.`,
);
