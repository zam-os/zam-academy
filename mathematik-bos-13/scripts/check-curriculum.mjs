import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import { readFileSync } from "node:fs";

/**
 * Checks coverage.json against the byte-exact LehrplanPLUS snapshots in
 * tests/fixtures for Mathematik 13 Berufsoberschule (gültig seit 2019/20):
 * every competence row is found verbatim in the text of its Fachlehrplan
 * (formula images replaced by their alt text, superscripts as ^(...),
 * subscripts as _..., whitespace normalised), the learning areas appear in
 * official order with matching titles and hours, and both snapshots still
 * have the SHA-256 the audit recorded.
 *
 *   node scripts/check-curriculum.mjs
 */
const read = (path) => readFileSync(new URL(`../${path}`, import.meta.url));
const coverage = JSON.parse(read("coverage.json"));
const sources = {
  T: read("tests/fixtures/curriculum-t.html"),
  NT: read("tests/fixtures/curriculum-nt.html"),
};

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
  bdquo: "„",
  ldquo: "“",
  copy: "©",
  shy: "",
};
const decode = (text) =>
  text.replace(/&(#x[\da-f]+;?|#\d+;?|\w+;)/gi, (original, entity) =>
    entity[0] === "#"
      ? String.fromCodePoint(
          entity[1].toLowerCase() === "x"
            ? Number.parseInt(entity.slice(2), 16)
            : Number.parseInt(entity.slice(1), 10),
        )
      : (entities[entity.slice(0, -1)] ?? original),
  );
const normalise = (text) => text.replace(/\s+/g, " ").trim();
/** The page text a learner reads: no scripts, styles or dialogs, formula images as their alt text. */
const stripHtml = (raw) =>
  normalise(
    decode(
      raw
        .toString("utf8")
        .replace(/<(script|style|dialog)\b[^>]*>[\s\S]*?<\/\1>/gi, "")
        .replace(/<img\b[^>]*\balt="([^"]*)"[^>]*>/gi, "$1")
        .replace(/<sup>(.*?)<\/sup>/g, "^($1)")
        .replace(/<sub>(.*?)<\/sub>/g, "_$1")
        .replace(/<[^>]*>/g, ""),
    ),
  );

for (const [track, raw] of Object.entries(sources)) {
  const hash = createHash("sha256").update(raw).digest("hex");
  assert.equal(
    hash,
    coverage.curriculum_sha256[track],
    `snapshot of Fachlehrplan ${track} changed: ${hash}`,
  );
}

let total = 0;
for (const track of Object.keys(sources)) {
  const html = sources[track]
    .toString("utf8")
    .replace(/<dialog\b[^>]*>[\s\S]*?<\/dialog>/g, "");
  const sections = [
    ...html.matchAll(
      /<strong>M13<\/strong>\s*<span>Lernbereich (\d+):<\/span>\s*<span>(.*?)<\/span>([\s\S]*?)(?=<strong>M13<\/strong>|$)/g,
    ),
  ];
  const areas = coverage.areas[track];
  assert.deepEqual(
    sections.map(([, lb]) => lb),
    Object.keys(areas),
    `${track} learning areas in official order`,
  );
  let count = 0;
  for (const [, lb, title, section] of sections) {
    assert.equal(stripHtml(title), areas[lb].title, `${track} LB ${lb} title`);
    assert.equal(
      Number(section.match(/ca\. (\d+) Std\./)?.[1]),
      areas[lb].hours,
      `${track} LB ${lb} hours`,
    );
    const list = section.match(
      />Kompetenzerwartungen<\/h3>[\s\S]*?<ul>([\s\S]*?)<\/ul>/,
    )?.[1];
    assert.ok(list, `${track} LB ${lb} official expectations`);
    const official = [...list.matchAll(/<li[^>]*>([\s\S]*?)<\/li>/g)].map(([, row]) => stripHtml(row));
    assert.deepEqual(
      coverage.rows
        .filter((row) => row.track === track && row.lb === Number(lb))
        .map((row) => row.competence),
      official,
      `${track} LB ${lb} coverage in official order`,
    );
    count += official.length;
  }
  total += count;
  console.log(`${track}: ${sections.length} areas and ${count} rows, 0 not found in the snapshot: ok`);
}
assert.equal(coverage.rows.length, total);
console.log(`ok: ${total} verbatim competence rows in total; both snapshot SHA-256 hashes match coverage.json.`);
