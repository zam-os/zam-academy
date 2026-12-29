import { resolve } from "node:path";
import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import { readFileSync } from "node:fs";

const root = new URL("../", import.meta.url);
const read = (p) => readFileSync(new URL(p, root), "utf8");
const coverage = JSON.parse(read("coverage.json"));
const source = read("tests/fixtures/lehrplanplus-e6-2fs.html");
const hash = (s) => createHash("sha256").update(s).digest("hex");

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
	shy: "\u00ad",
};
const normalized = (source) =>
	source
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

const resources = JSON.parse(read("source-checks.json"));
for (const [file, url, snapshot, current] of [
	[
		"e6-2fs",
		coverage.curriculum,
		coverage.curriculum_fixture_sha256,
		coverage.curriculum_sha256,
	],
	...Object.entries({
		gs34: "primary",
		"e7-2fs": "grade7_second_language",
		e6: "grade6_first_language",
	}).map(([file, key]) => {
		const n = coverage.neighbours[key];
		return [file, n.url, n.fixture_sha256, n.sha256];
	}),
]) {
	const name = `lehrplanplus-${file}.html`;
	const fixture = read("tests/fixtures/" + name);
	assert.equal(hash(fixture), snapshot, name);
	assert.equal(resources.find((s) => s.url === url)?.sha256, current, name);
	if (process.env.CURRICULUM_DIR) {
		const latest = readFileSync(
			resolve(process.env.CURRICULUM_DIR, name),
			"utf8",
		);
		assert.equal(hash(latest), current, name);
		assert.equal(
			normalized(latest),
			normalized(fixture),
			name + " text changed",
		);
	}
}
for (const s of JSON.parse(read("src/curriculum/outline.json")).sources)
	assert.ok(
		resources.some(
			(r) =>
				r.url === s.url && r.title.length && r.checked === coverage.checked,
		),
		s.url,
	);
const text = normalized(source);
const missing = coverage.rows.filter(
	(row) => !text.includes(row.competence.replace(/\s+/g, " ").trim()),
);
assert.deepEqual(
	missing.map((row) => row.id),
	[],
	"Every expectation must occur verbatim after whitespace normalization.",
);
assert.equal(coverage.rows.length, 39);

const lessons = JSON.parse(read("src/curriculum/lessons.json"));
const mapped = new Set(coverage.rows.flatMap((row) => row.lessons));
const unmapped = lessons
	.filter((lesson) => !mapped.has(lesson.id))
	.map((l) => l.id);
assert.deepEqual(unmapped, [], "Every lesson must map to a curriculum row.");

console.log(
	`ok: ${coverage.rows.length} curriculum rows, ${missing.length} not found; all four source SHA-256 values and all ${lessons.length} lessons match.`,
);
