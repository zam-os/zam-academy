import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import { readFileSync } from "node:fs";

const root = new URL("../", import.meta.url);
const read = (p) => readFileSync(new URL(p, root), "utf8");
const coverage = JSON.parse(read("coverage.json"));
const source = read("tests/fixtures/lehrplanplus-l11.html");
const hash = (s) => createHash("sha256").update(s).digest("hex");

assert.equal(hash(source), coverage.curriculum_sha256);
for (const neighbour of coverage.neighbours)
	assert.equal(hash(read(neighbour.fixture)), neighbour.sha256);
const mapping = JSON.parse(read("replaces-de-by.json"));
for (const fixture of mapping.sources)
	assert.equal(hash(read(fixture.fixture)), fixture.sha256);

const entities = {
	nbsp: " ",
	amp: "&",
	quot: '"',
	apos: "'",
	lt: "<",
	gt: ">",
	ndash: "–",
	mdash: "—",
	hellip: "…",
	laquo: "«",
	raquo: "»",
	bdquo: "„",
	ldquo: "“",
	rdquo: "”",
	shy: "\u00ad",
};

const text = source
	.replace(/<(dialog|script|style)\b[^>]*>[\s\S]*?<\/\1>/gi, " ")
	.replace(/<\/?(?:li|ul|br|p|h[1-6])\b[^>]*>/gi, " ")
	.replace(/<[^>]+>/g, "")
	.replace(/&#(x[\da-f]+|\d+);/gi, (_, n) =>
		String.fromCodePoint(
			n[0].toLowerCase() === "x" ? parseInt(n.slice(1), 16) : Number(n),
		),
	)
	.replace(/&([a-z]+);/gi, (m, n) => entities[n] ?? m)
	.replace(/\s+/g, " ")
	.trim();

const missing = coverage.rows.filter(
	(row) => !text.includes(row.competence.replace(/\s+/g, " ").trim()),
);
assert.deepEqual(
	missing.map((row) => row.id),
	[],
	"Every expectation must occur verbatim after whitespace normalization.",
);
assert.equal(coverage.rows.length, 54);
assert.deepEqual(
	coverage.rows.filter(({ status }) => status === "supported").map(({ id }) => id),
	["L11-08", "L11-19", "L11-53", "L11-54"],
);
assert.equal(mapping.status, "approved");
assert.equal(mapping.approved, "2026-12-06");
console.log(
	`ok: ${coverage.rows.length} curriculum rows, ${missing.length} not found; all ${1 + coverage.neighbours.length + mapping.sources.length} source SHA-256 values match (curriculum, Grades 10 and 12 eA/gA, both legacy cells).`,
);
