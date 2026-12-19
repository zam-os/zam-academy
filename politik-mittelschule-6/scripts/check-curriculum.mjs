import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import { readFileSync } from "node:fs";

const read = (path) => readFileSync(new URL(`../${path}`, import.meta.url));
const coverage = JSON.parse(read("coverage.json"));
const raw = read("tests/fixtures/curriculum.html");
assert.equal(
	createHash("sha256").update(raw).digest("hex"),
	coverage.curriculum_sha256,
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
};
const decode = (s) =>
	s.replace(/&(#x[\da-f]+|#\d+|\w+);/gi, (original, e) =>
		e[0] === "#"
			? String.fromCodePoint(
					e[1].toLowerCase() === "x"
						? parseInt(e.slice(2), 16)
						: Number(e.slice(1)),
				)
			: (entities[e] ?? original),
	);
const normalize = (s) => s.replace(/\s+/g, " ").trim();
// A substring check alone would miss a dropped, duplicated or shortened row.
const page = raw.toString("utf8")
	.replace(/<(script|style|dialog)\b[^>]*>[\s\S]*?<\/\1>/gi, "")
	.replace(/<img\b[^>]*\balt="([^"]*)"[^>]*>/gi, "$1");
const sections = page.matchAll(/Kompetenzerwartungen<\/h3>\s*<p>[^]*?<ul>([^]*?)<\/ul>/g);
const expected = Array.from(sections).flatMap((section, index) =>
	Array.from(section[1].matchAll(/<li>([^]*?)<\/li>/g), (item, i) => ({
		lb: index + 1,
		position: i + 1,
		competence: normalize(decode(item[1].replace(/<[^>]*>/g, ""))),
	})),
);
assert.equal(expected.length, 14);
assert.deepEqual(
	coverage.rows.map(({ lb, position, competence }) => ({
		lb, position, competence: normalize(competence),
	})),
	expected,
);
console.log(
	`${expected.length} verbatim competence rows, 0 not found; curriculum SHA-256 matches.`,
);
