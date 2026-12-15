import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import { readFileSync } from "node:fs";

// The two official pages of the joint grade 12/13 plan, byte-exact snapshots,
// plus the neighbouring grade 11 page. Every row of coverage.json must appear
// word for word in the page of its Anforderungsniveau.
const read = (path) => readFileSync(new URL(`../${path}`, import.meta.url));
const coverage = JSON.parse(read("coverage.json"));
const hash = (bytes) => createHash("sha256").update(bytes).digest("hex");

assert.equal(hash(read("tests/fixtures/zam-e12-grundlegend.html")), coverage.curriculum_sha256);
assert.equal(hash(read("tests/fixtures/zam-e12-erhoeht.html")), coverage.curriculum_ea_sha256);
assert.equal(hash(read("tests/fixtures/zam-e11-live.html")), coverage.neighbours.grade11.sha256);

const entities = { nbsp: " ", ndash: "–", mdash: "—", amp: "&", quot: '"', apos: "'", shy: "\u00ad" };
const collapse = (text) => text.replace(/\s+/g, " ").trim();
const plain = (source) =>
	collapse(
		source
			.toString()
			.replace(/<(dialog|script|style)\b[^>]*>[\s\S]*?<\/\1>/gi, " ")
			.replace(/<\/?(?:li|ul|br|p|h[1-6])\b[^>]*>/gi, " ")
			.replace(/<[^>]+>/g, "")
			.replace(/&#(x[\da-f]+|\d+);/gi, (_, n) =>
				String.fromCodePoint(n[0].toLowerCase() === "x" ? parseInt(n.slice(1), 16) : Number(n)),
			)
			.replace(/&([a-z]+);/gi, (match, name) => entities[name] ?? match),
	);
const pages = {
	gA: plain(read("tests/fixtures/zam-e12-grundlegend.html")),
	eA: plain(read("tests/fixtures/zam-e12-erhoeht.html")),
};
const missing = coverage.rows.filter(
	({ track, text }) => !pages[track].includes(collapse(text)),
);
assert.deepEqual(missing.map(({ id }) => id), []);

const mapping = JSON.parse(read("replaces-de-by.json"));
for (const { file, sha256 } of mapping.sources) assert.equal(hash(read(file)), sha256, file);
console.log(
	`ok: ${coverage.rows.length} verbatim curriculum rows found in the gA and eA plans; curriculum, Grade 11 and legacy hashes match.`,
);
