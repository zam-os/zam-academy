import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import { readFileSync } from "node:fs";

const read = (path) => readFileSync(new URL(`../${path}`, import.meta.url));
const coverage = JSON.parse(read("coverage.json"));
const raw = read("tests/fixtures/curriculum.html");

assert.equal(
  createHash("sha256").update(raw).digest("hex"),
  coverage.curriculum_sha256,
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

const text = stripHtml(raw);

const missing = coverage.rows.filter(
  (r) => !text.includes(normalize(r.competence)),
);
assert.deepEqual(
  missing.map((r) => r.competence),
  [],
);
const perLb = {};
for (const r of coverage.rows) perLb[r.lb] = (perLb[r.lb] ?? 0) + 1;
console.log(
  `${coverage.rows.length} verbatim competence rows (${Object.entries(perLb)
    .map(([lb, n]) => `LB ${lb}: ${n}`)
    .join(", ")}), 0 not found; curriculum SHA-256 matches.`,
);

const mapping = JSON.parse(read("replaces-de-by.json"));
assert.equal(mapping.status, "proposal-only");
assert.equal(mapping.approved, null);
assert.deepEqual(mapping.sources, []);
assert.deepEqual(mapping.rows, []);
console.log("replaces-de-by.json confirms no legacy PuG/Sozialkunde FOS 12 cells.");
