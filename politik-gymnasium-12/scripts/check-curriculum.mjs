import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import { readFileSync } from "node:fs";

const read = (path) => readFileSync(new URL(`../${path}`, import.meta.url));
const coverage = JSON.parse(read("coverage.json"));
const rawGa = read("tests/fixtures/curriculum-grundlegend.html");
const rawEa = read("tests/fixtures/curriculum-erhoeht.html");

assert.equal(
  createHash("sha256").update(rawGa).digest("hex"),
  coverage.curriculum_sha256,
);
assert.equal(
  createHash("sha256").update(rawEa).digest("hex"),
  coverage.curriculum_ea_sha256,
);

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
};
const decode = (s) =>
  s.replace(/&(#x[\da-f]+|#\d+|\w+);/gi, (original, e) =>
    e[0] === "#"
      ? String.fromCodePoint(
          e[1].toLowerCase() === "x"
            ? parseInt(e.slice(2), 16)
            : Number(e.slice(1)),
        )
      : (entities[e] ?? original),
  );
const normalize = (s) => s.replace(/\s+/g, " ").trim();
const stripHtml = (raw) =>
  normalize(
    decode(
      raw
        .toString("utf8")
        .replace(/<(script|style|dialog)\b[^>]*>[\s\S]*?<\/\1>/gi, "")
        .replace(/<img\b[^>]*\balt="([^"]*)"[^>]*>/gi, "$1")
        .replace(/<[^>]*>/g, ""),
    ),
  );

const textGa = stripHtml(rawGa);
const textEa = stripHtml(rawEa);

const missingGa = coverage.rows.filter(
  (r) => r.track === "gA" && !textGa.includes(normalize(r.competence)),
);
const missingEa = coverage.rows.filter(
  (r) => r.track === "eA" && !textEa.includes(normalize(r.competence)),
);
assert.deepEqual(
  missingGa.map((r) => r.competence),
  [],
);
assert.deepEqual(
  missingEa.map((r) => r.competence),
  [],
);
console.log(
  `${coverage.rows.length} verbatim competence rows (${coverage.rows.filter((r) => r.track === "gA").length} gA, ${coverage.rows.filter((r) => r.track === "eA").length} eA), 0 not found; both curriculum SHA-256 hashes match.`,
);

const mapping = JSON.parse(read("replaces-de-by.json"));
assert.equal(mapping.status, "proposal-only");
assert.equal(mapping.approved, null);
assert.deepEqual(mapping.sources, []);
assert.deepEqual(mapping.rows, []);
console.log("replaces-de-by.json confirms no legacy PuG/Sozialkunde Gymnasium 12 cells.");
