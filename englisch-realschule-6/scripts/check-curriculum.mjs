import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import { readFileSync } from "node:fs";

const root = new URL("../", import.meta.url);
const read = (p) => readFileSync(new URL(p, root), "utf8");
const coverage = JSON.parse(read("coverage.json"));
const source = read("tests/fixtures/lehrplanplus-e6.html");
const hash = (s) => createHash("sha256").update(s).digest("hex");

assert.equal(hash(source), coverage.curriculum_sha256);
assert.equal(
	hash(read("tests/fixtures/lehrplanplus-e5.html")),
	coverage.previous.sha256,
);
assert.equal(
	hash(read("tests/fixtures/lehrplanplus-e7.html")),
	coverage.neighbour.sha256,
);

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
const clean = (source) =>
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

const text = clean(source);
// Optional local copies of the three live pages, in grade order.
if (process.argv.length > 2) {
	const files = process.argv.slice(2);
	assert.equal(files.length, 3);
	const live = coverage.live_check;
	for (const [index, expected] of [
		live.previous_sha256,
		live.curriculum_sha256,
		live.neighbour_sha256,
	].entries()) {
		const page = readFileSync(files[index], "utf8");
		assert.equal(hash(page), expected);
		const grade = index + 5;
		assert.equal(
			clean(page) === clean(read(`tests/fixtures/lehrplanplus-e${grade}.html`)),
			true,
			`E${grade} text changed`,
		);
	}
	console.log("ok: three live page hashes and normalized texts match.");
}
const missing = coverage.rows.filter(
	(row) => !text.includes(row.competence.replace(/\s+/g, " ").trim()),
);
assert.deepEqual(
	missing.map((row) => row.id),
	[],
	"Every expectation must occur verbatim after whitespace normalization.",
);
assert.equal(coverage.rows.length, 42);
console.log(
	`ok: ${coverage.rows.length} curriculum rows, ${missing.length} not found; all three LehrplanPLUS SHA-256 values match.`,
);
