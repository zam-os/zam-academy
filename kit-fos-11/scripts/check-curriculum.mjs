import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import { readFileSync } from "node:fs";
import { gunzipSync } from "node:zlib";

// Checks every competence and every content bullet of coverage.json verbatim
// against the stored snapshot of the Fachlehrplan KIT 11 and its SHA-256, and
// fails when the snapshot holds an item that coverage.json does not map.
const read = (path) => readFileSync(new URL("../" + path, import.meta.url));
const coverage = JSON.parse(read("coverage.json"));
const raw = gunzipSync(read("tests/fixtures/curriculum-kit11.html.gz"));
assert.equal(
  createHash("sha256").update(raw).digest("hex"),
  coverage.curriculum_sha256,
  "SHA-256 of the stored curriculum snapshot",
);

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
const decode = (s) =>
  s.replace(/&(#x[\da-f]+|#\d+|\w+);/gi, (original, e) =>
    e[0] === "#"
      ? String.fromCodePoint(
          e[1].toLowerCase() === "x" ? parseInt(e.slice(2), 16) : Number(e.slice(1)),
        )
      : (entities[e] ?? original),
  );
/** The text of an HTML fragment: inline tags drop out, whitespace collapses. */
const normalize = (s) => decode(s.replace(/<[^>]*>/g, "")).replace(/\s+/g, " ").trim();

const html = raw.toString("utf8").replace(/<(script|style|dialog)\b[^>]*>[\s\S]*?<\/\1>/gi, "");

/** The verbatim items of the snapshot, per Lernbereich and kind. */
function snapshotItems() {
  const rows = [];
  const contents = [];
  for (const section of html.split("<section>").slice(1)) {
    const head = section.match(/<h2>([\s\S]*?)<\/h2>/);
    if (!head) continue;
    const lb = normalize(head[1]).match(/Lernbereich (\d):/)?.[1];
    if (!lb) continue;
    for (const block of section.split('<div class="thema_absch ">').slice(1)) {
      const cut = block.split("</section>")[0];
      const title = normalize((cut.match(/<h3 class="plain">([\s\S]*?)<\/h3>/) || [, ""])[1]);
      const kind = title.startsWith("Kompetenzerwartungen")
        ? rows
        : title.startsWith("Inhalte")
          ? contents
          : null;
      if (!kind) continue;
      const items = [...cut.matchAll(/<li>([\s\S]*?)<\/li>/g)].map((match) => normalize(match[1]));
      items.forEach((text, index) => {
        if (kind === rows) rows.push({ lb, position: index + 1, competence: text });
        else contents.push({ lb, content: text });
      });
    }
  }
  return { rows, contents };
}

const snapshot = snapshotItems();
const problems = [];

for (const row of coverage.rows) {
  const hit = snapshot.rows.find(
    (item) => item.lb === row.lb && normalize(item.competence) === normalize(row.competence),
  );
  if (!hit) problems.push("not found (LB " + row.lb + " #" + row.position + "): " + row.competence);
  else if (hit.position !== row.position)
    problems.push(
      "position " + row.position + " is " + hit.position + " in the snapshot (LB " + row.lb + ")",
    );
}
for (const item of coverage.contents ?? []) {
  const hit = snapshot.contents.some(
    (entry) => entry.lb === item.lb && normalize(entry.content) === normalize(item.content),
  );
  if (!hit) problems.push("not found (LB " + item.lb + " content): " + item.content);
}

const mappedRows = new Set(coverage.rows.map((row) => row.lb + "|" + normalize(row.competence)));
for (const item of snapshot.rows) {
  if (!mappedRows.has(item.lb + "|" + normalize(item.competence)))
    problems.push("not mapped (LB " + item.lb + " #" + item.position + "): " + item.competence);
}
const mappedContents = new Set(
  (coverage.contents ?? []).map((item) => item.lb + "|" + normalize(item.content)),
);
for (const item of snapshot.contents) {
  if (!mappedContents.has(item.lb + "|" + normalize(item.content)))
    problems.push("not mapped (LB " + item.lb + " content): " + item.content);
}

for (const line of problems) console.error(line);
console.log(
  snapshot.rows.length +
    " competence rows and " +
    snapshot.contents.length +
    " content bullets in the snapshot, " +
    coverage.rows.length +
    " rows and " +
    (coverage.contents?.length ?? 0) +
    " bullets in coverage.json, " +
    problems.length +
    " problems; SHA-256 matches.",
);
assert.equal(problems.length, 0);
