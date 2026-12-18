import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import { readFileSync } from "node:fs";
import { gunzipSync } from "node:zlib";

/*
 * Checks coverage.json word for word against the stored ISB snapshots of both
 * versions of the Fachlehrplan Informatik 13 (Berufsoberschule): every
 * Lernbereich with its hours, every Kompetenzerwartung and every bullet of
 * the Inhalte zu den Kompetenzen, in the official order, each mapped to at
 * least one lesson.
 */

const read = (file) => readFileSync(new URL("../" + file, import.meta.url), "utf8");
const coverage = JSON.parse(read("coverage.json"));

const normalize = (text) => text.replace(/\s+/gu, " ").trim();
const decode = (text) => text
  .replace(/&#(\d+);/g, (_, n) => String.fromCodePoint(Number(n)))
  .replace(/&#x([0-9a-f]+);/gi, (_, h) => String.fromCodePoint(parseInt(h, 16)))
  .replace(/&nbsp;/g, " ")
  .replace(/&ndash;/g, "–")
  .replace(/&lt;/g, "<")
  .replace(/&gt;/g, ">")
  .replace(/&quot;/g, '"')
  .replace(/&amp;/g, "&");

function clean(html) {
  return normalize(decode(html.replace(/<[^>]+>/g, " ")));
}

let rows = 0;
let contents = 0;
for (const [track, source] of Object.entries(coverage.curriculum)) {
  // Verify the retrieved HTML bytes after removing the snapshot compression.
  const raw = gunzipSync(readFileSync(new URL("../" + source.snapshot, import.meta.url)));
  const html = raw.toString("utf8");
  assert.equal(createHash("sha256").update(raw).digest("hex"), source.curriculum_sha256, track);
  assert.match(html, /<title>LehrplanPLUS - Berufsoberschule - 13 - Informatik - Fachlehrpläne/u);
  const sections = html.split(/<strong>Inf13<\/strong>\s*<span>Lernbereich (\d+):<\/span>\s*<span>([^<]+)<\/span>/u);
  const found = [];
  for (let index = 1; index < sections.length; index += 3) {
    const [lb, title, rawSection] = sections.slice(index, index + 3);
    // Cross references sit in <dialog> elements inside the list items; drop them first.
    const section = rawSection.replace(/<dialog[\s\S]*?<\/dialog>/gu, "");
    const hours = Number(section.match(/ca\. (\d+) Std\./u)?.[1]);
    found.push({ track, lb, title: normalize(decode(title)), hours });
    for (const [key, heading, field] of [
      ["rows", "Kompetenzerwartungen", "competence"],
      ["contents", "Inhalte zu den Kompetenzen:", "content"],
    ]) {
      const list = section.split(heading + "</h3>")[1]?.match(/<ul>([\s\S]*?)<\/ul>/u)?.[1];
      assert.ok(list, `${track} LB ${lb} ${heading}`);
      const official = [...list.matchAll(/<li\b[^>]*>([\s\S]*?)<\/li>/gu)].map((match) => clean(match[1]));
      const mapped = coverage[key].filter((row) => row.track === track && row.lb === lb);
      assert.deepEqual(mapped.map((row) => normalize(row[field])), official, `${track} LB ${lb} ${heading}`);
      assert.deepEqual(mapped.map((row) => row.position), official.map((_, index) => index + 1));
      assert.ok(mapped.every((row) => row.lessons.length > 0), `${track} LB ${lb} ${heading}: lessons`);
      if (key === "rows") rows += mapped.length;
      else contents += mapped.length;
    }
  }
  assert.deepEqual(coverage.areas.filter((area) => area.track === track), found);
}

assert.equal(Object.keys(coverage.curriculum).length, 2);
assert.equal(rows, coverage.rows.length);
assert.equal(contents, coverage.contents.length);
console.log(`${coverage.rows.length} competences and ${coverage.contents.length} content bullets match both ISB snapshots.`);
