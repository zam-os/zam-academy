import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import { readFileSync } from "node:fs";
import { gunzipSync } from "node:zlib";

// Checks every competence of coverage.json verbatim against the stored
// snapshots of the three Fachlehrpläne (T, ABU, GH) and their SHA-256.
const read = (path) => readFileSync(new URL(`../${path}`, import.meta.url));
const coverage = JSON.parse(read("coverage.json"));
const entities = { nbsp: " ", hellip: "…", amp: "&", quot: '"', apos: "'", lt: "<", gt: ">", ndash: "–", mdash: "—", bull: "•", minus: "−" };
const decode = (s) =>
  s.replace(/&(#x[\da-f]+|#\d+|\w+);/gi, (original, e) =>
    e[0] === "#"
      ? String.fromCodePoint(e[1].toLowerCase() === "x" ? parseInt(e.slice(2), 16) : Number(e.slice(1)))
      : (entities[e] ?? original),
  );
const normalize = (s) => s.replace(/\s+/g, " ").trim();
let missing = 0;
for (const [track, file] of [["T", "t"], ["ABU", "abu"], ["GH", "gh"]]) {
  const raw = gunzipSync(read(`tests/fixtures/curriculum-${file}.html.gz`));
  assert.equal(createHash("sha256").update(raw).digest("hex"), coverage.curriculum_sha256[track], `SHA-256 ${track}`);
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
  console.log(`${track}: ${rows.length} verbatim competence rows, ${notFound.length} not found; SHA-256 matches.`);
}
assert.equal(missing, 0);
