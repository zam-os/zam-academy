import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import { readFileSync } from "node:fs";
import { gunzipSync } from "node:zlib";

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
		.includes(`<time datetime="${coverage.checked}">${shownDate}</time>`),
	"The displayed curriculum date must match coverage.json.",
);
assert.ok(
	read("src/main.ts")
		.toString("utf8")
		.includes(`Lehrplanabgleich am ${shownDate}.`),
	"The reference note must name the same curriculum date.",
);
const html = gunzipSync(read("tests/fixtures/zam-deutsch-bos12-lehrplan.html.gz"));
assert.equal(hash(html), coverage.curriculum_sha256);

// The neighbouring grades are pinned as snapshots, so that the package can say
// what it builds on (the Vorklasse, grade 10) and what it leaves to grade 13.
for (const neighbour of coverage.neighbours) {
	const snapshot = gunzipSync(
		read(`tests/fixtures/zam-deutsch-bos12-lehrplan-${neighbour.grade}.html.gz`),
	);
	assert.equal(
		hash(snapshot),
		neighbour.sha256,
		`the snapshot of grade ${neighbour.grade} must match coverage.json`,
	);
}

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
function clean(html) {
	return html
		.replace(/<[^>]+>/g, "")
		.replace(/&#(x[\da-f]+|\d+);/gi, (_, n) =>
			String.fromCodePoint(
				n[0].toLowerCase() === "x" ? parseInt(n.slice(1), 16) : Number(n),
			),
		)
		.replace(/&([a-z]+);/gi, (entity, name) => entities[name] ?? entity)
		.replace(/\s+/g, " ")
		.trim();
}

// The curriculum markup wraps some phrases in <mark> and interleaves
// advisory dialogs. Strip the latter before extracting the actual LB lists.
const source = html
	.toString("utf8")
	.replace(/<(dialog|script|style)\b[^>]*>[\s\S]*?<\/\1>/gi, "");
const blocks =
	/<h[23]\b[^>]*>([\s\S]*?)<\/h[23]>|<div class="thema_absch[^"]*"\s*>([\s\S]*?)<\/div>/g;
let lb;
let section;
const areas = [];
const expectations = [];
for (const [, heading, list] of source.matchAll(blocks)) {
	if (heading) {
		const title = clean(heading);
		const stage = /^D12 Lernbereich (\d): (.+)$/.exec(title);
		if (stage) {
			lb = Number(stage[1]);
			section = stage[1];
			areas.push({ lb, title: stage[2], hours: null });
		} else {
			section = /^D12 (\d\.\d) /.exec(title)?.[1] ?? section;
		}
	} else if (list.includes("Die Schülerinnen und Schüler")) {
		const entries = [...list.matchAll(/<li\b[^>]*>([\s\S]*?)<\/li>/g)];
		for (const [index, [, item]] of entries.entries()) {
			const position = index + 1;
			expectations.push({
				id: `${section}.${position}`,
				lb,
				section,
				position,
				competence: clean(item),
			});
		}
	}
}
assert.equal(expectations.length, 61);
assert.deepEqual(coverage.areas, areas);
assert.deepEqual(
	coverage.rows.map(({ id, lb, section, position, competence }) => ({
		id,
		lb,
		section,
		position,
		competence,
	})),
	expectations,
	"Each official expectation must appear once, in order, with verbatim wording after whitespace normalization.",
);

// Every row names existing lessons, and every lesson serves at least one row.
const lessons = ["lb1-sprechen", "lb2-lesen", "lb3-schreiben", "lb4-sprache"].flatMap(
	(file) => json(`src/curriculum/${file}.json`),
);
const lessonIds = new Set(lessons.map((lesson) => lesson.id));
const served = new Set();
for (const row of coverage.rows) {
	assert.ok(row.lessons.length > 0, `${row.id}: no lesson`);
	assert.ok(row.evidence.length > 60, `${row.id}: evidence too short`);
	assert.ok(
		["implemented", "supported"].includes(row.status),
		`${row.id}: unknown status`,
	);
	for (const id of row.lessons) {
		assert.ok(lessonIds.has(id), `${row.id}: unknown lesson ${id}`);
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
	`ok: ${expectations.length} verbatim curriculum rows, 0 missing; ${lessons.length} lessons all mapped; curriculum hash matches.`,
);
