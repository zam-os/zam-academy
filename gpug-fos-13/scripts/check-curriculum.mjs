import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import { readFileSync } from "node:fs";

const coverage = JSON.parse(readFileSync(new URL("../coverage.json", import.meta.url), "utf8"));
const html = readFileSync(
  process.argv[2] ?? new URL("../tests/fixtures/lehrplanplus-gpug-fos-13.html", import.meta.url),
  "utf8",
);
const normalise = (value) =>
  value
    .replace(/<[^>]+>/g, "")
    .replace(/&nbsp;?/g, " ")
    .replace(/&amp;/g, "&")
    .replace(/&ndash;/g, "–")
    .replace(/\s+/gu, " ")
    .trim();

const sections = html.split(/<strong>GPuG13<\/strong>\s*<span>/).slice(1);
const rows = [];
const areas = sections.map((section) => {
  const opening = section.match(/^([^<]+)<\/span>\s*<span>([^<]+)<\/span>/);
  assert.ok(opening, "curriculum heading");
  const lb = opening[1].replace(/^Lernbereich |:$/g, "");
  const hours = section.match(/ca\. (\d+) Std\./)?.[1];
  const list =
    section
      .replace(/<dialog\b[\s\S]*?<\/dialog>/g, "")
      .match(/>Kompetenzerwartungen<\/h[34]>[\s\S]*?<ul>([\s\S]*?)<\/ul>/)?.[1] ?? "";
  rows.push(
    ...[...list.matchAll(/<li\b[^>]*>([\s\S]*?)<\/li>/g)].map(([, item]) => ({
      lb,
      competence: normalise(item),
    })),
  );
  return { lb, title: normalise(opening[2]), hours: hours ? Number(hours) : null };
});

assert.deepEqual(areas, coverage.areas);
assert.deepEqual(
  rows,
  coverage.rows.map(({ lb, competence }) => ({ lb, competence })),
);
assert.equal(createHash("sha256").update(html).digest("hex"), coverage.curriculum_sha256);
console.log(
  `${rows.length} exact competence expectations across ${areas.length} headings, 0 missing or changed; SHA-256 matches`,
);
