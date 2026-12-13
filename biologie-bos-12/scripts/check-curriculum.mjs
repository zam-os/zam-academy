import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { gunzipSync } from "node:zlib";

const read = (path) => readFileSync(new URL(`../${path}`, import.meta.url));
const sha256 = (bytes) => createHash("sha256").update(bytes).digest("hex");
const coverage = JSON.parse(read("coverage.json"));
const sourceDirectory = process.argv[2];
const siteTrack = { ABU: "abu", GH: "g", S: "s" };
const entities = { nbsp: " ", hellip: "…", amp: "&", quot: '"', apos: "'", lt: "<", gt: ">", ndash: "–", mdash: "—", minus: "−" };

function normalize(text) {
  return text.replace(/<[^>]*>/g, "").replace(/&(#x[\da-f]+|#\d+|\w+);/gi, (original, entity) => {
    if (entity.startsWith("#x")) return String.fromCodePoint(parseInt(entity.slice(2), 16));
    if (entity.startsWith("#")) return String.fromCodePoint(Number(entity.slice(1)));
    return entities[entity] ?? original;
  }).replace(/\s+/g, " ").trim();
}

function extract(html) {
  const clean = html.replace(/<dialog\b[^>]*>[\s\S]*?<\/dialog>/g, "");
  const entries = clean.matchAll(/(<strong>B12<\/strong>[\s\S]*?<\/h[234]>(?:\s*<div class="badge time">[\s\S]*?<\/div>)?)|<h[34] class="plain">Kompetenzerwartungen<\/h[34]>[\s\S]*?<ul>([\s\S]*?)<\/ul>/g);
  const areas = [];
  for (const [, heading, competencies] of entries) {
    if (heading) {
      const [, number, subsection, title] = normalize(heading.split(/<\/h[234]>/)[0])
        .match(/^B12 (?:Lernbereich (\d+): |(\d\.\d) )(.+)$/);
      const hours = heading.match(/ca\. (\d+) Std\./)?.[1];
      areas.push({ section: number ?? subsection, title, hours: hours ? Number(hours) : null, competences: [] });
    } else {
      for (const [, item] of competencies.matchAll(/<li>([\s\S]*?)<\/li>/g)) {
        areas.at(-1).competences.push(normalize(item));
      }
    }
  }
  return areas;
}

const tracks = Object.keys(siteTrack).sort();
assert.deepEqual(Object.keys(coverage.extract_sha256).sort(), tracks);
for (const records of [coverage.areas, coverage.rows]) {
  assert.deepEqual([...new Set(records.map(({ track }) => track))].sort(), tracks);
}

for (const [track, hash] of Object.entries(coverage.extract_sha256)) {
  const snapshot = gunzipSync(read(`tests/fixtures/${track.toLowerCase()}.json.gz`));
  assert.equal(sha256(snapshot), hash, `${track} extract hash`);
  const areas = JSON.parse(snapshot);
  if (sourceDirectory) {
    const source = readFileSync(resolve(sourceDirectory, `12-${siteTrack[track]}.html`));
    assert.equal(sha256(source), coverage.curriculum_sha256[track], `${track} page hash`);
    assert.deepEqual(extract(source.toString("utf8")), areas, `${track} original curriculum text`);
  }
  const headers = ({ section, title, hours }) => ({ section, title, hours });
  assert.deepEqual(coverage.areas.filter((area) => area.track === track).map(headers), areas.map(headers));
  const expected = areas.flatMap(({ section, competences }) =>
    competences.map((competence, index) => ({ section, position: index + 1, competence })),
  );
  const rows = coverage.rows.filter((row) => row.track === track);
  assert.deepEqual(rows.map(({ section, position, competence }) => ({ section, position, competence })), expected,
    `${track} competence text and order`);
  for (const row of rows) {
    assert.ok(row.lessons.length > 0 && row.evidence);
    if (row.status === "supported") assert.ok(row.in_class);
    else assert.equal(row.status, "implemented");
  }
  console.log(`${track}: ${rows.length} verbatim rows, 0 missing; hours and ${sourceDirectory ? "source and extract hashes" : "extract hash"} match.`);
}
