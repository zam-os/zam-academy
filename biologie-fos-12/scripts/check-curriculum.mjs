import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import { readFileSync } from "node:fs";
import { gunzipSync } from "node:zlib";

const read = (path) => readFileSync(new URL(`../${path}`, import.meta.url));
const coverage = JSON.parse(read("coverage.json"));
const entities = { nbsp: " ", hellip: "…", amp: "&", quot: '"', apos: "'", lt: "<", gt: ">", ndash: "–", mdash: "—", minus: "−" };
function normalize(text) {
  return text.replace(/<[^>]*>/g, "").replace(/&(#x[\da-f]+|#\d+|\w+);/gi, (original, entity) => {
    if (entity.startsWith("#x")) return String.fromCodePoint(parseInt(entity.slice(2), 16));
    if (entity.startsWith("#")) return String.fromCodePoint(Number(entity.slice(1)));
    return entities[entity] ?? original;
  }).replace(/\s+/g, " ").trim();
}

for (const [track, hash] of Object.entries(coverage.curriculum_sha256)) {
  const snapshot = gunzipSync(read(`tests/fixtures/${track.toLowerCase()}.html.gz`));
  assert.equal(createHash("sha256").update(snapshot).digest("hex"), hash);
  const html = snapshot.toString("utf8").replace(/<dialog\b[^>]*>[\s\S]*?<\/dialog>/g, "");
  const entries = html.matchAll(/(<strong>B12<\/strong>[\s\S]*?<\/h[234]>(?:\s*<div class="badge time">[\s\S]*?<\/div>)?)|<h[34] class="plain">Kompetenzerwartungen<\/h[34]>[\s\S]*?<ul>([\s\S]*?)<\/ul>/g);
  let section = "";
  const areas = [];
  const expected = [];
  for (const entry of entries) {
    if (entry[1]) {
      const text = normalize(entry[1].split(/<\/h[234]>/)[0]);
      const [, number, subsection, title] = text.match(/^B12 (?:Lernbereich (\d+): |(\d\.\d) )(.+)$/);
      section = number ?? subsection;
      const hours = entry[1].match(/ca\. (\d+) Std\./)?.[1];
      areas.push({ section, title, hours: hours ? Number(hours) : null });
      continue;
    }
    let position = 0;
    for (const match of entry[2].matchAll(/<li>([\s\S]*?)<\/li>/g)) {
      expected.push({ section, position: ++position, competence: normalize(match[1]) });
    }
  }
  assert.deepEqual(coverage.areas.filter((area) => area.track === track).map(
    ({ section, title, hours }) => ({ section, title, hours }),
  ), areas, `${track} learning areas and hours`);
  const rows = coverage.rows.filter((row) => row.track === track);
  assert.deepEqual(rows.map(({ section, position, competence }) => ({ section, position, competence })), expected,
    `${track} competence text and order`);
  for (const row of rows) {
    assert.ok(row.lessons.length > 0 && row.evidence);
    if (row.status === "supported") assert.ok(row.in_class);
    else assert.equal(row.status, "implemented");
  }
  console.log(`${track}: ${rows.length} verbatim rows, 0 missing; hours and snapshot SHA-256 match.`);
}
