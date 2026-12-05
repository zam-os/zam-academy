import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import { readFileSync } from "node:fs";

const read = (path) => readFileSync(new URL(`../${path}`, import.meta.url));
const coverage = JSON.parse(read("coverage.json"));
const htmlM = read("tests/fixtures/wib10-mittlere-reife-klasse.html");

assert.equal(
  createHash("sha256").update(htmlM).digest("hex"),
  coverage.curriculum_m_sha256,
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
const plainText = (buf) =>
  normalize(
    decode(
      buf
        .toString("utf8")
        .replace(/<(script|style|dialog)\b[^>]*>[\s\S]*?<\/\1>/gi, "")
        .replace(/<img\b[^>]*\balt="([^"]*)"[^>]*>/gi, "$1")
        .replace(/<[^>]*>/g, ""),
    ),
  );

const textM = plainText(htmlM);
const missing = coverage.rows.filter((r) => !textM.includes(normalize(r.competence)));
assert.deepEqual(
  missing.map((r) => `${r.track}: ${r.competence}`),
  [],
);

console.log(
  `${coverage.rows.length} verbatim competence rows (all M10), ${missing.length} not found; the curriculum SHA-256 hash matches.`,
);
