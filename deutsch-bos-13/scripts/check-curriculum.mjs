import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import { readFileSync } from "node:fs";
import { gunzipSync } from "node:zlib";

const root = new URL("../", import.meta.url);
const read = (path) => readFileSync(new URL(path, root));
const json = (path) => JSON.parse(read(path).toString("utf8"));
const hash = (value) => createHash("sha256").update(value).digest("hex");

checkPlan("coverage.json", "plan", "lehrplan", 61);
checkPlan("coverage-previous.json", "old", "bisher", 48);

function checkPlan(file, snapshotName, sourceId, count) {
	const coverage = json(file);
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
	const html = gunzipSync(read(`tests/fixtures/${snapshotName}-13.html.gz`));
	assert.equal(hash(html), coverage.curriculum_sha256);

	// Pin the corresponding grade 12 curriculum alongside each edition.
	for (const neighbour of coverage.neighbours) {
		const snapshot = gunzipSync(
			read(`tests/fixtures/${snapshotName}-${neighbour.grade}.html.gz`),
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
		.replace(/<(dialog|script|style)\b[^>]*>[\s\S]*?<\/\1>/gi, "")
		// In the archived HTML, hidden icons contain literal <br /> in an attribute.
		.replace(/<img class="lk-kompetenzen"[\s\S]*?"\/>/g, "");
	const blocks =
		/<h[234]\b[^>]*>([\s\S]*?)<\/h[234]>|<div class="thema_absch[^"]*"\s*>([\s\S]*?)<\/div>/g;
	let lb;
	let section;
	const areas = [];
	const expectations = [];
	for (const [, heading, list] of source.matchAll(blocks)) {
		if (heading) {
			const title = clean(heading);
			const stage = /^D13 Lernbereich (\d): (.+)$/.exec(title);
			if (stage) {
				lb = Number(stage[1]);
				section = stage[1];
				areas.push({ lb, title: stage[2], hours: null });
			} else {
				section = /^D13 (\d\.\d) /.exec(title)?.[1] ?? section;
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
	assert.equal(expectations.length, count);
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
			const lesson = lessons.find((entry) => entry.id === id);
			const sections = lesson.lehrplan.split(" · bisher ")[snapshotName === "old" ? 1 : 0];
			assert.ok(sections.split(/ · | \/ /).includes(row.section), id + ": missing " + row.section);
			served.add(id);
		}
	}
	assert.deepEqual(
		[...lessonIds].filter((id) => !served.has(id)),
		[],
		"every lesson must serve at least one expectation",
	);
	assert.deepEqual(coverage.optional_lessons ?? [], []);

	const lehrplan = json("source-checks.json").find(({ id }) => id === sourceId);
	assert.equal(lehrplan?.url, coverage.curriculum);
	assert.equal(lehrplan?.sha256, coverage.curriculum_sha256);
	console.log(
		`ok: ${expectations.length} verbatim curriculum rows, 0 missing; ${lessons.length} lessons all mapped; curriculum hash matches.`,
	);
}
