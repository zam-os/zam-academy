import { createHash } from "node:crypto";
import { readFileSync } from "node:fs";

const sourceFile = process.argv[2];
if (!sourceFile)
  throw new Error(
    "Usage: node scripts/check-curriculum.mjs <downloaded LehrplanPLUS HTML>",
  );
const source = readFileSync(sourceFile);
const coverage = JSON.parse(
  readFileSync(new URL("../coverage.json", import.meta.url), "utf8"),
);

const entities = {
  amp: "&",
  lt: "<",
  gt: ">",
  nbsp: " ",
  shy: "",
  quot: '"',
  apos: "'",
};
const decode = (text) =>
  text.replace(/&(#x[\da-f]+|#\d+|[a-z]+);/gi, (whole, entity) => {
    if (entity.startsWith("#x"))
      return String.fromCodePoint(Number.parseInt(entity.slice(2), 16));
    if (entity.startsWith("#"))
      return String.fromCodePoint(Number(entity.slice(1)));
    return entities[entity] ?? whole;
  });
const normalise = (text) => text.replace(/\s+/gu, " ").trim();
const block =
  /<h[34] class="plain">Kompetenzerwartungen<\/h[34]>\s*<p>[\s\S]*?<\/p>\s*<ul>([\s\S]*?)<\/ul>/g;
const groups = [
  ...source
    .toString()
    .replace(/<dialog\b[\s\S]*?<\/dialog>/g, "")
    .matchAll(block),
];
const statements = groups.flatMap(([, list]) =>
  [...list.matchAll(/<li>([\s\S]*?)<\/li>/g)].map(([, item]) =>
    normalise(
      decode(
        item
          .replace(/<sup>(.*?)<\/sup>/g, "^{$1}")
          .replace(/<sub>(.*?)<\/sub>/g, "_{$1}")
          .replace(/<[^>]+>/g, ""),
      ),
    ),
  ),
);
const expected = coverage.rows.map(({ competence }) => normalise(competence));
const mismatches = expected.filter(
  (statement, i) => statement !== statements[i],
);
if (mismatches.length || expected.length !== statements.length) {
  throw new Error(
    `${mismatches.length} mismatched rows; source ${statements.length}, coverage ${expected.length}`,
  );
}
const hash = createHash("sha256").update(source).digest("hex");
console.log(
  `${statements.length} rows, 0 mismatches in ${groups.length} sections`,
);
console.log(
  `SHA-256 ${hash} (${hash === coverage.curriculum_sha256 ? "matches the audit" : "HTML bytes have changed since the audit"})`,
);
