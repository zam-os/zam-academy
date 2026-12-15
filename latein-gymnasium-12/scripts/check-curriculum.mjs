import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import { readFileSync } from "node:fs";

const root = new URL("../", import.meta.url);
const read = (path) => readFileSync(new URL(path, root));
const json = (path) => JSON.parse(read(path));
const hash = (bytes) => createHash("sha256").update(bytes).digest("hex");
const coverage = json("coverage.json");
const mapping = json("replaces-de-by.json");
const entities = {
  nbsp: " ", amp: "&", quot: '"', apos: "'", lt: "<", gt: ">",
  ndash: "–", mdash: "—", hellip: "…", laquo: "«", raquo: "»",
  bdquo: "„", ldquo: "“", rdquo: "”", shy: "\u00ad",
};

function normalize(text) {
  return text.replace(/<br\s*\/?>/gi, " ")
    .replace(/<[^>]+>/g, "")
    .replace(/&#(x[\da-f]+|\d+);/gi, (_, entity) =>
      String.fromCodePoint(entity[0].toLowerCase() === "x"
        ? parseInt(entity.slice(1), 16) : Number(entity)))
    .replace(/&([a-z]+);/gi, (whole, entity) => entities[entity] ?? whole)
    .replace(/\s+/g, " ").trim();
}

for (const [key, plan] of Object.entries(coverage.curriculum)) {
  const snapshot = read(plan.fixture);
  assert.equal(hash(snapshot), plan.sha256);
  const html = snapshot.toString().replace(/<dialog\b[^>]*>[\s\S]*?<\/dialog>/gi, "");
  const sections = [...html.matchAll(/<h[234] class="plain">Kompetenzerwartungen und Inhalte<\/h[234]>\s*<p>Die Schülerinnen und Schüler \.\.\.<\/p>\s*<ul>([\s\S]*?)<\/ul>/g)];
  const sectionCodes = ["1.1", "1.2", "2.1", "2.2", "3"];
  assert.equal(sections.length, sectionCodes.length);
  const course = key === "ga" ? "gA" : "eA";
  for (const [index, section] of sections.entries()) {
    const lb = sectionCodes[index];
    const expected = [...section[1].matchAll(/<li>([\s\S]*?)<\/li>/g)]
      .map(([, item]) => normalize(item));
    const actual = coverage.rows.filter((row) => row.track === course && row.lb === lb);
    assert.deepEqual(actual.map((row) => row.competence), expected, `${course} LB ${lb}`);
  }
}
for (const snapshot of mapping.sources)
  assert.equal(hash(read(snapshot.file)), snapshot.sha256);
console.log(`ok: all ${coverage.rows.length} competences reproduced in order (0 missing), both curriculum checksums and the legacy checksum match.`);
