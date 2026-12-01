import { describe, expect, it } from "vitest";
import cell from "../cell.json";
import coverage from "../coverage.json";
import checks from "../source-checks.json";
import mapping from "../replaces-de-by.json";
import legacy9 from "./fixtures/de-by-gymnasium-9-englisch-participles-gerund-british-empire-commonwealth-kvt.json";
import legacy8 from "./fixtures/de-by-gymnasium-8-englisch-past-perfect-passive-indirect-speech-usa-kvt.json";
import contract from "./fixtures/public-contract.json";
import { LESSONS, SOURCES, STAGES } from "../src/curriculum";
import { checkPractice, normalise, quizOptions } from "../src/practice";
import { GRAMMAR_REFERENCE } from "../src/reference";
import { workshopPieces } from "../src/workshop";
import { MAP_DATA, SCENE_DATA } from "../src/maps";
import { lessonLink, parseTrainingDeepLink, ZAM_CELL_ID } from "../src/zam/zam-link";

const validUlid = /^[0-7][0-9A-HJKMNP-TV-Z]{25}$/;
type Item = { id: string; slug: string; replaces?: string[] };
const items = cell.atoms.flatMap((atom) => atom.practice_items) as Item[];

describe("curriculum and lesson contracts", () => {
	it("maps the official rows bidirectionally across all learning areas", () => {
		expect(coverage.rows).toHaveLength(42);
		expect([...new Set(coverage.rows.map((row) => row.lb))]).toEqual([
			"1.1",
			"1.2",
			"2",
			"3",
			"4",
			"5",
		]);
		for (const row of coverage.rows) {
			expect(["implemented", "supported"]).toContain(row.status);
			expect(row.evidence.length, row.id).toBeGreaterThan(20);
			expect(row.lessons.length, row.id).toBeGreaterThan(0);
			for (const id of row.lessons)
				expect(LESSONS.find((lesson) => lesson.id === id)?.bindings, row.id).toContain(row.lb);
		}
		expect(coverage.rows.filter((row) => row.status === "implemented")).toHaveLength(26);
		expect(coverage.rows.filter((row) => row.status === "supported")).toHaveLength(16);
		for (const lesson of LESSONS) {
			expect(lesson.bindings, lesson.id).toEqual([
				...new Set(
					coverage.rows.filter((row) => row.lessons.includes(lesson.id)).map((row) => row.lb),
				),
			]);
			expect(STAGES.some((stage) => stage.id === lesson.stage)).toBe(true);
			expect(lesson.sourceIds.every((id) => SOURCES.some((source) => source.id === id))).toBe(true);
		}
		expect(SOURCES.map(({ url }) => url)).toEqual(checks.map(({ url }) => url));
		expect(STAGES).toHaveLength(7);
		// Every stage file holds only its own lessons, in path order.
		expect(LESSONS.map(({ stage }) => STAGES.findIndex(({ id }) => id === stage))).toEqual(
			[...LESSONS.map(({ stage }) => STAGES.findIndex(({ id }) => id === stage))].sort((a, b) => a - b),
		);
	});

	it("pins every lesson link, item id and first-language curriculum binding", () => {
		expect(LESSONS.map(({ id }) => id)).toEqual(contract.lessons);
		expect(LESSONS).toHaveLength(44);
		expect(cell.tile_id).toBe(ZAM_CELL_ID);
		expect(
			cell.atoms.map(({ slug, id, practice_items }) => ({
				slug,
				id,
				items: practice_items.map(({ slug, id }) => ({ slug, id })),
			})),
		).toEqual(contract.atoms);
		expect(items).toHaveLength(88);
		const ids = [...cell.atoms, ...items].map(({ id }) => id);
		expect(ids.every((id) => validUlid.test(id))).toBe(true);
		expect(new Set(ids).size).toBe(ids.length);
		expect(new Set(items.map(({ slug }) => slug)).size).toBe(items.length);
		expect(cell).not.toHaveProperty("retired_items");
		for (const [index, atom] of cell.atoms.entries()) {
			const lesson = LESSONS[index];
			expect(atom.slug).toBe(lesson.id);
			expect(atom.title).toBe(lesson.title);
			for (const prerequisite of atom.prerequisites) {
				expect(prerequisite.type).toBe("soft");
				expect(prerequisite.atom_id).not.toBe(atom.id);
				const target = cell.atoms.findIndex(({ id }) => id === prerequisite.atom_id);
				expect(target, atom.slug).toBeGreaterThanOrEqual(0);
				expect(target, atom.slug).toBeLessThan(index);
			}
			expect(atom.source_link).toBe(lessonLink(lesson.id));
			expect(parseTrainingDeepLink(new URL(atom.source_link).hash).lessonId).toBe(lesson.id);
			expect(
				atom.curricula
					.filter(({ provider }) => provider === "lehrplanplus-bayern")
					.map(({ subject, grade, topic_code }) => ({ subject, grade, topic_code })),
			).toEqual(lesson.bindings.map((lb) => ({ subject: "englisch", grade: 9, topic_code: `lb${lb}` })));
			expect(atom.curricula.some((entry) => "track" in entry)).toBe(false);
			expect(atom.practice_items.map(({ slug }) => slug)).toEqual([
				`${lesson.id}-check`,
				`${lesson.id}-apply`,
			]);
			for (const item of atom.practice_items) {
				expect(item.source_link).toBe(atom.source_link);
				expect(["de", "en"]).toContain(item.language);
				if (item.tier === "tier1_fast") {
					expect(item.fast_check?.options).toHaveLength(2);
					expect(item.fast_check?.correct_index).toBe(0);
					expect(item.fast_check?.options[0]).toBe(item.concept);
					expect(item.fast_check?.options[1]).not.toBe(item.concept);
				} else expect(item.sample_solution?.[0].text).toBeTruthy();
			}
		}
	});

	it.each(LESSONS)("checks guided and open practice for $id", (lesson) => {
		expect(lesson.paragraphs.length).toBeGreaterThanOrEqual(2);
		for (const germanField of [
			...lesson.paragraphs,
			lesson.skill,
			lesson.takeaway,
			lesson.quiz.question,
			lesson.quiz.explanation,
			lesson.tasks[1].prompt,
			lesson.tasks[2].prompt,
		]) {
			expect(germanField).not.toMatch(/\d\.\d/);
		}
		for (const text of [...lesson.paragraphs, lesson.material, lesson.takeaway])
			expect(text, lesson.id).not.toMatch(/'/);
		expect(new Set(quizOptions(lesson)).size).toBe(3);
		const pieces = workshopPieces(lesson.workshop.visual);
		const ids = pieces.map((piece) => piece.id);
		expect(ids).toHaveLength(3);
		expect(new Set(ids).size).toBe(3);
		const targets = lesson.workshop.goals.map(({ answer }) => answer);
		expect(new Set(targets).size).toBe(3);
		for (const goal of lesson.workshop.goals) {
			expect(ids, goal.label).toContain(goal.answer);
			expect(goal.explanation.length).toBeGreaterThan(15);
			const duplicate = lesson.practice.some(({ prompt }) =>
				normalise(prompt).includes(normalise(goal.label)),
			);
			expect(duplicate, goal.label).toBe(false);
		}
		expect(lesson.practice).toHaveLength(2);
		expect(
			checkPractice(
				lesson.practice,
				lesson.practice.map((item) => item.answers[0]),
			),
		).toEqual([true, true]);
		expect(checkPractice(lesson.practice, ["", ""])).toEqual([false, false]);
		expect(lesson.tasks[1].prompt).not.toBe(lesson.tasks[2].prompt);
		for (const task of Object.values(lesson.tasks)) {
			expect(new Set(task.criteria).size).toBe(3);
			expect(task.model.length).toBeGreaterThan(30);
		}
		if (lesson.listening) {
			expect(["en-GB", "en-US", "en-AU", "en-NZ"]).toContain(lesson.accent);
			expect(lesson.materialLanguage).toBe("en");
		}
	});

	it("places quiz answers and workshop goal targets at varying positions across lessons", () => {
		const quizPositions = [0, 0, 0];
		const patterns = new Set<string>();
		const goalPosCounts = [
			[0, 0, 0],
			[0, 0, 0],
			[0, 0, 0],
		];
		for (const lesson of LESSONS) {
			quizPositions[quizOptions(lesson).indexOf(lesson.quiz.answer)]++;
			const ids = workshopPieces(lesson.workshop.visual).map((p) => p.id);
			const pat = lesson.workshop.goals.map((g) => ids.indexOf(g.answer));
			pat.forEach((idx, gIdx) => goalPosCounts[gIdx][idx]++);
			patterns.add(pat.join(""));
		}
		expect(quizPositions.every((c) => c >= 8)).toBe(true);
		expect(patterns.size).toBeGreaterThanOrEqual(5);
		for (const counts of goalPosCounts) {
			expect(counts.every((c) => c >= 5)).toBe(true);
		}
	});

	it("keeps the maps, chart, timelines and grammar reference tied to the content", () => {
		const [canberra, uluru, reef] = MAP_DATA.australia.places;
		expect(uluru.point[0]).toBeLessThan(canberra.point[0]);
		expect(reef.point[1]).toBeLessThan(canberra.point[1]);
		expect(reef.point[1]).toBeLessThan(uluru.point[1]);
		expect(reef.point[0]).toBeGreaterThan(uluru.point[0]);
		const [waitangi, wellington, alps] = MAP_DATA["new-zealand"].places;
		expect(waitangi.point[1]).toBeLessThan(wellington.point[1]);
		expect(wellington.point[1]).toBeLessThan(alps.point[1]);
		expect(alps.point[0]).toBeLessThan(wellington.point[0]);
		for (const scene of Object.values(SCENE_DATA)) expect(scene.pieces).toHaveLength(3);
		const chart = LESSONS.find(({ id }) => id === "e9-survey-talk")?.workshop.visual;
		expect(chart?.kind).toBe("bars");
		if (chart?.kind !== "bars") throw new Error("Bar chart missing");
		expect(chart.pieces.map(({ value }) => value)).toEqual([11, 9, 5]);
		expect(chart.pieces.reduce((sum, { value }) => sum + value, 0)).toBe(25);
		const years = (id: string) => {
			const visual = LESSONS.find((lesson) => lesson.id === id)?.workshop.visual;
			if (visual?.kind !== "timeline") throw new Error(`${id} has no timeline`);
			return visual.pieces.map(({ label }) => Number(label.match(/\d{4}/)?.[0] ?? Number.NaN));
		};
		expect(years("e9-australia-history")).toEqual([1770, 1788, 1901]);
		expect(years("e9-first-australians").slice(1)).toEqual([1992, 2008]);
		expect(GRAMMAR_REFERENCE).toHaveLength(12);
		for (const { lesson } of GRAMMAR_REFERENCE)
			expect(LESSONS.some(({ id }) => id === lesson)).toBe(true);
	});
});

describe("approved legacy mapping", () => {
	const legacyIds = [legacy9, legacy8].flatMap((tile) =>
		tile.atoms.flatMap(({ practice_items }) => practice_items.map(({ id }) => id)),
	);

	it("records Thomas's approval and documents every legacy item once", () => {
		expect(mapping.status).toBe("approved");
		expect(mapping.approved).toBe("2026-11-30");
		expect(mapping.source).toContain("Ich gebe die Kartenzuordnung frei");
		expect(mapping.source).toContain("ich nehme auch die Vorschläge zur Nachbarschaft an");
		expect(mapping.sources.map(({ tile_id }) => tile_id)).toEqual([legacy9.tile_id, legacy8.tile_id]);
		expect(mapping.rows.map(({ de_by_id }) => de_by_id).sort()).toEqual([...legacyIds].sort());
		for (const row of mapping.rows) {
			expect(row.reason.length, row.de_by_id).toBeGreaterThan(40);
			if (row.category === "C") {
				expect(row.academy_slug).toBeNull();
				expect(row.action).toBe("keep-active");
			} else {
				expect(row.category).toBe("A");
				expect(row.action).toBe("replace");
				expect(items.filter(({ slug }) => slug === row.academy_slug)).toHaveLength(1);
			}
		}
	});

	it("declares exactly the approved replacements and retires nothing", () => {
		const declared = items
			.flatMap(({ slug, replaces }) => (replaces ?? []).map((id) => [id, slug]))
			.sort();
		const approved = mapping.rows
			.filter(({ action }) => action === "replace")
			.map(({ de_by_id, academy_slug }) => [de_by_id, academy_slug])
			.sort();
		expect(declared).toEqual(approved);
		expect(approved).toEqual([
			["01K8G8J0000000000000000J01", "e9-reported-statements-check"],
			["01K8G9J0000000000000000J01", "e9-ing-forms-check"],
			["01K8G9J0000000000000000J03", "e9-commonwealth-check"],
		]);
		expect(cell).not.toHaveProperty("replaces");
		expect(cell).not.toHaveProperty("retired_items");
		for (const atom of cell.atoms) expect(atom).not.toHaveProperty("replaces");
	});

	it("keeps each successor on the same tier and answer as its legacy item", () => {
		type LegacyTile = { atoms: { practice_items: { id: string; tier: string }[] }[] };
		const legacyItems = [legacy9, legacy8].flatMap((tile) =>
			(tile as unknown as LegacyTile).atoms.flatMap(({ practice_items }) => practice_items),
		);
		for (const item of cell.atoms.flatMap((atom) => atom.practice_items)) {
			for (const oldId of (item as Item).replaces ?? []) {
				const old = legacyItems.find(({ id }) => id === oldId);
				expect(old?.tier, oldId).toBe(item.tier);
				expect(item.fast_check?.options).toHaveLength(2);
			}
		}
		const reported = items.find(({ slug }) => slug === "e9-reported-statements-check") as
			| (Item & { concept: string })
			| undefined;
		expect(reported?.concept).toBe("Peter said that he had bought a new car the day before.");
	});
});
