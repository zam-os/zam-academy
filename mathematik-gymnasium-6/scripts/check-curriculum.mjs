import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

const read = (path) => readFileSync(new URL(`../${path}`, import.meta.url));
const coverage = JSON.parse(read("coverage.json"));
const source = JSON.parse(read("src/curriculum/source.json"));
assert.deepEqual(
  coverage.rows.map((r) => r.competence),
  source.areas.flatMap((a) => a.competences.map((c) => c.text)),
);
assert.equal(source.url, coverage.curriculum);
assert.equal(source.html_sha256, coverage.curriculum_sha256);
assert.ok(process.env.LIVE, "Pass the downloaded LehrplanPLUS HTML in LIVE");
const raw = readFileSync(process.env.LIVE);
const title = raw.toString("utf8").match(/<title[^>]*>(.*?)<\/title>/is)?.[1];
assert.match(title, /Gymnasium.*6.*Mathematik/);
console.log(title);
const entities = {
  nbsp: " ",
  shy: "",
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
          e[1].toLowerCase() === "x" ? parseInt(e.slice(2), 16) : Number(e.slice(1)),
        )
      : (entities[e] ?? original),
  );
const normalize = (s) => s.replace(/\s+/g, " ").trim();
const text = normalize(
  decode(
    raw
      .toString("utf8")
      .replace(/<(script|style|dialog)\b[^>]*>[\s\S]*?<\/\1>/gi, "")
      .replace(/<img\b[^>]*\balt="([^"]*)"[^>]*>/gi, "$1")
      .replace(/<[^>]*>/g, ""),
  ),
);
const missing = coverage.rows.filter((r) => !text.includes(normalize(r.competence)));
assert.deepEqual(
  missing.map((r) => r.competence),
  [],
);
console.log(
  `${coverage.rows.length} verbatim competence rows, ${missing.length} not found.`,
);
