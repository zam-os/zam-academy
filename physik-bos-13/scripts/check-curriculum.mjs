import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import { readFileSync } from "node:fs";

/**
 * Checks coverage.json against the byte-exact LehrplanPLUS snapshots in
 * tests/fixtures: every competence row is found verbatim in the text of its
 * Fachlehrplan (formula images replaced by their alt text, whitespace
 * normalised), and every snapshot still has the SHA-256 the audit recorded.
 *
 *   node scripts/check-curriculum.mjs
 */
const read = (path) => readFileSync(new URL(`../${path}`, import.meta.url));
const coverage = JSON.parse(read("coverage.json"));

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

let total = 0;
for (const plan of ["alt", "neu", "abu"]) {
  const source = coverage.curricula[plan];
  const raw = read(source.file);
  const hash = createHash("sha256").update(raw).digest("hex");
  assert.equal(
    hash,
    source.sha256,
    `snapshot of Fachlehrplan ${plan} changed: ${hash}`,
  );
  const text = stripHtml(raw);
  const rows = coverage.rows.filter((row) => row.plan === plan);
  const missing = rows.filter((row) => !text.includes(normalise(row.competence)));
  assert.deepEqual(
    missing.map((row) => row.competence),
    [],
    `${missing.length} competence row(s) of plan ${plan} are not verbatim in the snapshot`,
  );
  const areas = coverage.areas.filter((area) => area.plan === plan);
  assert.equal(areas.length, plan === "abu" ? 3 : 4, `areas of plan ${plan}`);
  total += rows.length;
  console.log(`${plan}: ${rows.length} rows, 0 not found in the snapshot`);
}
console.log(
  `${total} verbatim competence rows in total; all snapshot SHA-256 hashes match coverage.json.`,
);
