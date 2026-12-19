import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import { existsSync, readFileSync } from "node:fs";
import { gunzipSync } from "node:zlib";

// Checks every competence of coverage.json verbatim against the stored
// snapshots of both Biologie 12 Fachlehrpläne (gA and eA) and their SHA-256 hashes,
// without Unicode normalisation: the page writes some umlauts decomposed, and
// coverage.json keeps those code points.
// plus the SHA-256 hashes of any legacy cell fixtures in replaces-de-by.json.
const read = (path) => readFileSync(new URL(`../${path}`, import.meta.url));
const coverage = JSON.parse(read("coverage.json").toString("utf8"));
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
  psi: "ψ",
  sup2: "²",
  sup3: "³",
};
const decode = (s) =>
  s
    .replace(/&sup2\b;?/g, "²")
    .replace(/&(#x[\da-f]+|#\d+|\w+);/gi, (original, e) =>
      e[0] === "#"
        ? String.fromCodePoint(
            e[1].toLowerCase() === "x" ? parseInt(e.slice(2), 16) : Number(e.slice(1)),
          )
        : (entities[e] ?? original),
    );
const normalize = (s) => s.replace(/\s+/g, " ").trim();

let missing = 0;
for (const [track, file] of [
  ["gA", "ga"],
  ["eA", "ea"],
]) {
  const raw = gunzipSync(read(`tests/fixtures/curriculum-${file}.html.gz`));
  assert.equal(
    createHash("sha256").update(raw).digest("hex"),
    coverage.curriculum_sha256[track],
    `SHA-256 ${track}`,
  );
  const text = normalize(
    decode(
      raw
        .toString("utf8")
        .replace(/<(script|style|dialog)\b[^>]*>[\s\S]*?<\/\1>/gi, "")
        .replace(/<[^>]*>/g, " "),
    ),
  );
  const rows = coverage.rows.filter((r) => r.track === track);
  const notFound = rows.filter((r) => !text.includes(normalize(r.competence)));
  for (const r of notFound) console.error(`not found (${track}): ${r.competence}`);
  missing += notFound.length;
  console.log(
    `${track}: ${rows.length} verbatim competence rows, ${notFound.length} not found; SHA-256 matches.`,
  );
}
assert.equal(missing, 0);

const mappingUrl = new URL("../replaces-de-by.json", import.meta.url);
if (existsSync(mappingUrl)) {
  const mapping = JSON.parse(readFileSync(mappingUrl, "utf8"));
  for (const source of mapping.sources ?? []) {
    const bytes = read(source.file);
    assert.equal(
      createHash("sha256").update(bytes).digest("hex"),
      source.sha256,
      `SHA-256 ${source.file}`,
    );
  }
  console.log(`Legacy fixtures: ${mapping.sources?.length ?? 0} SHA-256 hashes match.`);
}
