import { createHash } from "node:crypto";
import { readFileSync } from "node:fs";
import { gunzipSync } from "node:zlib";

const coverage = JSON.parse(readFileSync(new URL("../coverage.json", import.meta.url), "utf8"));
const args = process.argv.slice(2);
if (args.length !== 0 && args.length !== 2)
  throw new Error("Usage: node scripts/check-curriculum.mjs [<gA HTML> <eA HTML>]");
const paths = {
  gA: args[0] ?? new URL("../tests/fixtures/lehrplan-grundlegend.html.gz", import.meta.url),
  eA: args[1] ?? new URL("../tests/fixtures/lehrplan-erhoeht.html.gz", import.meta.url),
};

const entities = { amp: "&", nbsp: " ", quot: '"', apos: "'", ndash: "–", shy: "\u00ad" };
const normalize = (text) =>
  text
    .replace(/<[^>]+>/g, " ")
    .replace(/&(#x[\da-f]+|#\d+|[a-z]+);/gi, (whole, entity) => {
      if (entity.startsWith("#x")) return String.fromCodePoint(parseInt(entity.slice(2), 16));
      if (entity.startsWith("#")) return String.fromCodePoint(Number(entity.slice(1)));
      return entities[entity] ?? whole;
    })
    .replace(/\s+/gu, " ")
    .trim();

let failures = 0;
for (const [track, path] of Object.entries(paths)) {
  const source = readFileSync(path);
  const page = source[0] === 0x1f && source[1] === 0x8b ? gunzipSync(source) : source;
  const bytesMatch =
    createHash("sha256").update(page).digest("hex") === coverage.curriculum_sha256[track];
  if (!bytesMatch) {
    console.error(`${track}: HTML digest differs from the recorded snapshot`);
    failures++;
  }
  const text = normalize(page.toString("utf8"));
  const rows = coverage.rows.filter((row) => row.track === track);
  const missing = rows.filter((row) => !text.includes(normalize(row.competence)));
  const officialCount = [
    ...page
      .toString("utf8")
      .matchAll(/<h[34] class="plain">Kompetenzerwartungen<\/h[34]>[\s\S]*?<ul>([\s\S]*?)<\/ul>/g),
  ].reduce((count, match) => count + (match[1].match(/<li\b/g) ?? []).length, 0);
  if (rows.length !== officialCount) failures++;
  failures += missing.length;
  console.log(
    `${track}: ${rows.length} rows, ${officialCount} official expectations, ${missing.length} not found`,
  );
  for (const row of missing) console.error(`LB ${row.lb}: ${row.competence}`);
}
process.exitCode = failures ? 1 : 0;
