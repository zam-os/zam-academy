import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import { readFileSync } from "node:fs";
import { gunzipSync } from "node:zlib";
import { extractCurriculum } from "./lehrplan.mjs";

const root = new URL("../", import.meta.url);
const read = (path) => readFileSync(new URL(path, root));
const json = (path) => JSON.parse(read(path).toString("utf8"));
const hash = (value) => createHash("sha256").update(value).digest("hex");

const coverage = json("coverage.json");
const shownDate = new Intl.DateTimeFormat("de-DE", {
	dateStyle: "long",
	timeZone: "UTC",
}).format(new Date(coverage.checked));
assert.ok(
	read("index.html")
		.toString("utf8")
		.includes('<time datetime="' + coverage.checked + '">' + shownDate + "</time>"),
	"The displayed curriculum date must match coverage.json.",
);
assert.ok(
	read("src/main.ts")
		.toString("utf8")
		.includes("Lehrplanabgleich am " + shownDate + "."),
	"The reference note must name the same curriculum date.",
);

const html = gunzipSync(read("tests/fixtures/zam-englisch-fos12-lehrplan.html.gz"));
assert.equal(hash(html), coverage.curriculum_sha256);

const { areas, expectations, topics } = extractCurriculum(html.toString("utf8"));
assert.equal(areas.length, 5);
assert.equal(expectations.length, 30);
assert.deepEqual(coverage.areas, areas);
assert.deepEqual(coverage.topics, topics);
assert.deepEqual(
	coverage.rows.map(({ id, lb, section, group, position, competence }) => ({
		id,
		lb,
		section,
		group,
		position,
		competence,
	})),
	expectations,
	"Each official expectation must appear once, in order, with verbatim wording after whitespace normalisation.",
);

// Every row names existing lessons, and every lesson serves at least one row.
const outline = json("src/curriculum/outline.json");
const lessons = outline.stages.flatMap(({ id }) =>
	json("src/curriculum/stages/" + id + ".json"),
);
const lessonIds = new Set(lessons.map((lesson) => lesson.id));
const served = new Set();
for (const row of coverage.rows) {
	assert.ok(row.lessons.length > 0, row.id + ": no lesson");
	assert.ok(row.evidence.length > 60, row.id + ": evidence too short");
	assert.ok(
		["implemented", "supported"].includes(row.status),
		row.id + ": unknown status",
	);
	for (const id of row.lessons) {
		assert.ok(lessonIds.has(id), row.id + ": unknown lesson " + id);
		served.add(id);
	}
}
assert.deepEqual(
	[...lessonIds].filter((id) => !served.has(id)),
	[],
	"every lesson must serve at least one expectation",
);
assert.deepEqual(coverage.optional_lessons ?? [], []);

const lehrplan = json("source-checks.json").find(({ id }) => id === "lehrplan");
assert.equal(lehrplan?.sha256, coverage.curriculum_sha256);
console.log(
	"ok: " + expectations.length + " verbatim curriculum rows, 0 missing; " +
		lessons.length + " lessons all mapped; curriculum hash matches.",
);
