import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import { readFileSync } from "node:fs";

const read = (path) => readFileSync(new URL(`../${path}`, import.meta.url));
const coverage = JSON.parse(read("coverage.json"));
const fixture = read("tests/fixtures/curriculum.html");
assert.equal(
	createHash("sha256").update(fixture).digest("hex"),
	coverage.curriculum_sha256,
);
// A fresh download may contain new navigation or page metadata. Check
// its teaching text without replacing the evidence for the published cell.
const raw = process.argv[2] ? readFileSync(process.argv[2]) : fixture;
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
const text = normalize(
	decode(
		raw
			.toString("utf8")
			.replace(/<(script|style|dialog)\b[^>]*>[\s\S]*?<\/\1>/gi, "")
			.replace(/<img\b[^>]*\balt="([^"]*)"[^>]*>/gi, "$1")
			.replace(/<[^>]*>/g, ""),
	),
);
const missing = coverage.rows.filter(
	(r) => !text.includes(normalize(r.competence)),
);
assert.deepEqual(
	missing.map((r) => r.competence),
	[],
);
if (process.argv[2])
	console.log(
		"Compared curriculum SHA-256",
		createHash("sha256").update(raw).digest("hex"),
	);
console.log(
	`${coverage.rows.length} verbatim competence rows, ${missing.length} not found; fixture SHA-256 matches.`,
);
