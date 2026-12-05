import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import { readFileSync } from "node:fs";

const read = (path) =>
	readFileSync(new URL(path, import.meta.url), "utf8");
const coverage = JSON.parse(read("../coverage.json"));
const lessons = JSON.parse(read("../src/curriculum/lessons.json"));
const lessonsById = new Map(lessons.map((lesson) => [lesson.id, lesson]));
const normalise = (value) => value.replace(/\s+/g, " ").trim();
const entities = {
	amp: "&",
	apos: "'",
	auml: "ä",
	hellip: "…",
	nbsp: " ",
	ndash: "–",
	mdash: "—",
	ouml: "ö",
	quot: '"',
	shy: "",
	szlig: "ß",
	uuml: "ü",
};
const text = (markup) =>
	normalise(
		markup
			.replace(/<br\s*\/?>/gi, " ")
			.replace(/<[^>]+>/g, "")
			.replace(/&nbsp;?/gi, " ")
			.replace(/&([a-z]+);/gi, (entity, name) => entities[name] ?? entity)
			.replace(/&#x([0-9a-f]+);/gi, (_, point) =>
				String.fromCodePoint(parseInt(point, 16)),
			)
			.replace(/&#(\d+);/g, (_, point) =>
				String.fromCodePoint(Number(point)),
			),
	);

function officialStatements(html) {
	const assigned = [];
	const markup = html.replace(/<dialog\b[^>]*>[\s\S]*?<\/dialog>/gi, "");
	for (const section of markup.matchAll(
		/<h([234])>\s*<strong>E10<\/strong>([\s\S]*?)<\/h\1>([\s\S]*?)(?=<h[234]>|$)/g,
	)) {
		const heading = text(section[2]);
		for (const [, contents] of section[3].matchAll(
			/<div class="thema_absch [^"]*">([\s\S]*?)<\/div>/g,
		)) {
			const label = contents.includes("Inhalte zu den Kompetenzen:")
				? `${heading} (Themen)`
				: heading;
			for (const item of contents.matchAll(
				/<li\b[^>]*>([\s\S]*?)(?=<\/?li\b)/g,
			)) {
				assigned.push({ section: label, competence: text(item[1]) });
			}
		}
	}
	return assigned;
}

const html = read("../tests/fixtures/curriculum.html");
assert.equal(
	createHash("sha256").update(html).digest("hex"),
	coverage.curriculum_sha256,
);
const title = html.match(/<title[^>]*>([\s\S]*?)<\/title>/i)?.[1];
assert.equal(
	text(title ?? ""),
	"LehrplanPLUS - Mittelschule - 10 - Englisch - Fachlehrpläne",
);
const expected = officialStatements(html);
assert.equal(expected.length, 60);
assert.equal(coverage.checked, "2026-12-05");
assert.equal(coverage.rows.length, expected.length);

const covered = new Set();
for (const [index, row] of coverage.rows.entries()) {
	assert.deepEqual(
		{ section: row.section, competence: row.competence },
		expected[index],
		`M10 row ${index + 1}`,
	);
	assert.equal(row.track, "M");
	assert.ok(["1.1", "1.2", "2", "3", "4", "5"].includes(row.lb));
	assert.ok(["implemented", "supported"].includes(row.status));
	assert.ok(row.evidence.length > 25 && row.lessons.length > 0);
	for (const id of row.lessons) {
		assert.ok(lessonsById.get(id)?.tracks.includes("M"), `Unknown lesson ${id}`);
		covered.add(id);
	}
}
for (const lesson of lessons) assert.ok(covered.has(lesson.id), lesson.id);
console.log(
	`check-curriculum: ${coverage.rows.length} rows, 0 not found; page title and fixture hash verified; all ${lessons.length} lessons mapped.`,
);
