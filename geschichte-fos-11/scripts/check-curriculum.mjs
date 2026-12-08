import { createHash } from "node:crypto";
import { readFileSync } from "node:fs";

const coverage = JSON.parse(readFileSync(new URL("../coverage.json", import.meta.url), "utf8"));
const input = process.argv[2];
const html = readFileSync(
  input ?? new URL("../tests/fixtures/lehrplanplus-geschichte-fos-11.html", import.meta.url),
  "utf8",
);
const normalise = (value) => value
  .replace(/<[^>]+>/g, "")
  .replace(/&nbsp;/g, " ")
  .replace(/&amp;/g, "&")
  .replace(/\s+/gu, " ")
  .trim();
const areas = html.split(">Kompetenzerwartungen</h3>").slice(1).map((part) => {
  const block = part.split(">Inhalte zu den Kompetenzen")[0].replace(/<dialog\b[\s\S]*?<\/dialog>/g, "");
  const list = block.match(/<ul>([\s\S]*?)<\/ul>/)?.[1] ?? "";
  return [...list.matchAll(/<li\b[^>]*>([\s\S]*?)<\/li>/g)].map((match) => normalise(match[1]));
});
const expected = coverage.areas.map(({ lb }) =>
  coverage.rows.filter((row) => row.lb === lb).map((row) => row.competence),
);
if (JSON.stringify(areas) !== JSON.stringify(expected)) {
  throw new Error("The subject curriculum’s exact expectations differ from coverage.json.");
}
const actualHash = createHash("sha256").update(html).digest("hex");
if (actualHash !== coverage.curriculum_sha256) {
  throw new Error(`HTML SHA-256 differs from the recorded snapshot: ${actualHash}`);
}
console.log(`${coverage.rows.length} expectations across ${areas.length} areas, 0 missing or changed; SHA-256 matches`);
