import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import { readFileSync } from "node:fs";
import { gunzipSync } from "node:zlib";

const coverage = JSON.parse(
  readFileSync(new URL("../coverage.json", import.meta.url), "utf8"),
);
const raw = process.argv[2]
  ? readFileSync(process.argv[2])
  : gunzipSync(
      readFileSync(
        new URL("../tests/fixtures/lehrplanplus-m10.html.gz", import.meta.url),
      ),
    );
assert.equal(
  createHash("sha256").update(raw).digest("hex"),
  coverage.curriculum_sha256,
);

const entities = { amp: "&", nbsp: " ", pi: "π", sdot: "⋅" };
function normalize(markup) {
  return markup
    .replace(/<[^>]+>/g, "")
    .replace(/&#(x[\da-f]+|\d+);/gi, (_, value) =>
      String.fromCodePoint(
        value[0].toLowerCase() === "x"
          ? Number.parseInt(value.slice(1), 16)
          : Number(value),
      ),
    )
    .replace(/&([a-z]+);/gi, (entity, name) => entities[name] ?? entity)
    .replace(/\s+/g, " ")
    .trim();
}

const html = raw
  .toString("utf8")
  .replace(/<dialog\b[^>]*>[\s\S]*?<\/dialog>/gi, "");
const sections = html.split(
  /<strong>M10<\/strong>\s*<span>(\d+)<\/span>\s*<span>([^<]+)<\/span>/,
);
const areas = [];
const rows = [];
for (let index = 1; index < sections.length; index += 3) {
  const [lb, title, section] = sections.slice(index, index + 3);
  const hours = /ca\. (\d+) Std\./.exec(section);
  assert.ok(hours, `Missing hours for M10 LB ${lb}`);
  areas.push({ lb, title: normalize(title), hours: Number(hours[1]) });
  const list = section
    .split("Kompetenzerwartungen und Inhalte")[1]
    ?.split("</ul>")[0];
  assert.ok(list, `Missing curriculum list for M10 LB ${lb}`);
  for (const [position, [, item]] of [
    ...list.matchAll(/<li>\s*([\s\S]*?)<\/li>/g),
  ].entries()) {
    rows.push({
      id: `M10-${lb}-${position + 1}`,
      lb,
      competence: normalize(item),
    });
  }
}

assert.deepEqual(areas, coverage.areas);
assert.deepEqual(
  rows,
  coverage.rows.map(({ id, lb, competence }) => ({ id, lb, competence })),
);
const hours = areas.reduce((total, area) => total + area.hours, 0);
console.log(
  `${rows.length} curriculum rows, 0 not found, 0 unmapped. HTML SHA-256 matches; ${areas.length} areas and ${hours} hours.`,
);
