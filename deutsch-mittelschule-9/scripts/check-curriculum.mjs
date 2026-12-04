import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import { readFileSync } from "node:fs";
import { gunzipSync } from "node:zlib";

const read = (path) => readFileSync(new URL(`../${path}`, import.meta.url));
const coverage = JSON.parse(read("coverage.json"));
const lessons = JSON.parse(read("src/curriculum/lessons.json"));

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
	shy: "\u00ad",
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
const extractText = (raw) =>
	normalize(
		decode(
			raw
				.toString("utf8")
				.replace(/<(script|style|dialog)\b[^>]*>[\s\S]*?<\/\1>/gi, "")
				.replace(/<img\b[^>]*\balt="([^"]*)"[^>]*>/gi, "$1")
				.replace(/<[^>]*>/g, ""),
		),
	);

const tracks = [
	{ track: "R", file: "tests/fixtures/curriculum-r.html.gz", shaKey: "curriculum_r_sha256" },
	{ track: "M", file: "tests/fixtures/curriculum-m.html.gz", shaKey: "curriculum_m_sha256" },
];

function subsectionRows(raw) {
 const cleaned = raw.toString("utf8").replace(/<(script|style|dialog)\b[^>]*>[\s\S]*?<\/\1>/gi, "");
 const rows = [];
 for (const section of cleaned.split(/<h3\b[^>]*>/i).slice(1)) {
  const match = extractText(section.split("</h3>", 1)[0]).match(/^D9 (\d\.\d) /);
  if (!match) continue;
  const list = section.match(/class="thema_absch[^"]*"[^>]*>\s*<h4[^>]*>Kompetenzerwartungen und Inhalte<\/h4>\s*<p>[\s\S]*?<\/p>\s*<ul>([\s\S]*?)<\/ul>/i);
  assert.ok(list, `missing official list for ${match[1]}`);
  for (const [, item] of list[1].matchAll(/<li\b[^>]*>([\s\S]*?)<\/li>/gi))
   rows.push([match[1], extractText(item)]);
 }
 return rows;
}

const texts = new Map();
for (const { track, file, shaKey } of tracks) {
	const raw = gunzipSync(read(file));
 const expected = subsectionRows(raw);
 const covered = coverage.rows.filter((row) => row.track === track);
 assert.equal(covered.length, track === "R" ? 63 : 64);
 assert.deepEqual(covered.map(({ lb, competence }) => [lb, competence]), expected,
  `incomplete or modified curriculum rows for ${track}`);
	assert.equal(createHash("sha256").update(raw).digest("hex"), coverage[shaKey]);
	texts.set(track, extractText(raw));
}

const byId = new Map(lessons.map((l) => [l.id, l]));
const coveredLessons = new Set();
const missing = [];

for (const row of coverage.rows) {
	assert.ok(row.track === "R" || row.track === "M", `invalid track: ${row.track}`);
	assert.ok(["implemented", "supported"].includes(row.status), `invalid status: ${row.status}`);
	assert.ok(row.lessons.length > 0, `row has no lessons: ${row.competence}`);
	if (!texts.get(row.track).includes(normalize(row.competence))) {
		missing.push(`${row.track} ${row.lb}: ${row.competence}`);
	}
	for (const id of row.lessons) {
		const lesson = byId.get(id);
		assert.ok(lesson, `unknown lesson ${id}`);
		assert.ok(
			lesson.tracks.includes(row.track),
			`lesson ${id} missing track ${row.track}`,
		);
		assert.ok(
			lesson.bindings.includes(row.lb),
			`lesson ${id} missing binding ${row.lb}`,
		);
		coveredLessons.add(id);
	}
}

assert.deepEqual(missing, []);
assert.deepEqual([...coveredLessons].sort(), [...byId.keys()].sort());
console.log(
	`${coverage.rows.length} verbatim R/M competence rows, 0 not found; both curriculum SHA-256 hashes match.`,
);
