import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import { readFileSync, readdirSync } from "node:fs";
import { gunzipSync } from "node:zlib";

const read = (file) => readFileSync(new URL("../" + file, import.meta.url), "utf8");
const coverage = JSON.parse(read("coverage.json"));

const normalize = (text) => text.replace(/\s+/gu, " ").trim();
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
  minus: "−",
  bdquo: "„",
  ldquo: "“",
  rdquo: "”",
  sbquo: "‚",
  lsquo: "‘",
  rsquo: "’",
  auml: "ä",
  ouml: "ö",
  uuml: "ü",
  Auml: "Ä",
  Ouml: "Ö",
  Uuml: "Ü",
  szlig: "ß",
};
const decode = (text) =>
  text.replace(/&(#x[\da-f]+|#\d+|\w+);/giu, (original, entity) =>
    entity[0] === "#"
      ? String.fromCodePoint(
          entity[1].toLowerCase() === "x"
            ? parseInt(entity.slice(2), 16)
            : Number(entity.slice(1)),
        )
      : (entities[entity] ?? original),
  );

function clean(html) {
  return normalize(decode(html.replace(/<[^>]+>/gu, " ")));
}

for (const [track, source] of Object.entries(coverage.curriculum)) {
  const raw = gunzipSync(readFileSync(new URL("../" + source.snapshot, import.meta.url)));
  assert.equal(createHash("sha256").update(raw).digest("hex"), source.curriculum_sha256, track);
  const stripped = raw
    .toString("utf8")
    .replace(/<(script|style|dialog)\b[^>]*>[\s\S]*?<\/\1>/giu, "");
  assert.match(
    stripped,
    /<title>LehrplanPLUS - Berufsoberschule - 12 - Informatik - Fachlehrpläne<\/title>/u,
  );
  const sections = stripped.split(
    /<strong>Inf12<\/strong>\s*<span>Lernbereich (\d+):<\/span>\s*<span>([^<]+)<\/span>/u,
  );
  const found = [];
  for (let index = 1; index < sections.length; index += 3) {
    const [lb, rawTitle, section] = sections.slice(index, index + 3);
    const title = decode(rawTitle).trim();
    const hours = Number(section.match(/ca\.\s*(\d+)\s*Std\./u)?.[1]);
    found.push({ track, lb, title, hours });
    for (const [key, heading, field] of [
      ["rows", "Kompetenzerwartungen", "competence"],
      ["contents", "Inhalte zu den Kompetenzen:", "content"],
    ]) {
      const list = section.split(heading + "</h3>")[1]?.match(/<ul>([\s\S]*?)<\/ul>/u)?.[1];
      assert.ok(list, `${track} LB ${lb} ${heading}`);
      const official = [...list.matchAll(/<li\b[^>]*>([\s\S]*?)<\/li>/gu)].map((match) =>
        clean(match[1]),
      );
      const mapped = coverage[key].filter((row) => row.track === track && row.lb === lb);
      assert.deepEqual(
        mapped.map((row) => normalize(row[field])),
        official,
        `${track} LB ${lb} ${heading}`,
      );
      assert.deepEqual(
        mapped.map((row) => row.position),
        official.map((_, i) => i + 1),
      );
      assert.ok(mapped.every((row) => row.lessons.length > 0));
      if (key === "rows") {
        assert.ok(
          mapped.every((row) => row.status === "implemented" || row.status === "supported"),
          `${track} LB ${lb}: status must be implemented or supported`,
        );
        assert.ok(
          mapped.every((row) => typeof row.evidence === "string" && row.evidence.length > 20),
          `${track} LB ${lb}: evidence required`,
        );
      }
    }
  }
  assert.deepEqual(
    coverage.areas.filter((area) => area.track === track),
    found,
    `${track}: areas match official ISB snapshot`,
  );
}

const curriculumDir = new URL("../src/curriculum/", import.meta.url);
const lessons = readdirSync(curriculumDir)
  .filter((name) => /^stages-.*\.ts$/u.test(name))
  .flatMap((name) =>
    Array.from(
      readFileSync(new URL(name, curriculumDir), "utf8").matchAll(
        /\bid:\s*"(inf12-[a-z0-9-]+)"/gu,
      ),
      (match) => match[1],
    ),
  );
const mapped = new Set([
  ...coverage.rows.flatMap((row) => row.lessons),
  ...coverage.contents.flatMap((row) => row.lessons),
  ...coverage.optional_lessons,
]);
assert.deepEqual([...mapped].sort(), [...new Set(lessons)].sort());
console.log(
  `${coverage.rows.length} competences and ${coverage.contents.length} content bullets match both ISB BOS 12 snapshots verbatim (0 not found) across ${lessons.length} lessons.`,
);
