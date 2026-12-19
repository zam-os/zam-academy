import { describe, expect, it } from "vitest";
import cell from "../cell.json";
import coverage from "../coverage.json";
import checks from "../source-checks.json";
import mapping from "../replaces-de-by.json";
import legacy10 from "./fixtures/de-by-gymnasium-10-englisch-rhetorik-stil-usa-21st-century-kvt.json";
import legacy8 from "./fixtures/de-by-gymnasium-8-englisch-past-perfect-passive-indirect-speech-usa-kvt.json";
import contract from "./fixtures/public-contract.json";
import { LESSONS, SOURCES, STAGES } from "../src/curriculum";
import { checkPractice, normalise, quizOptions } from "../src/practice";
import { GRAMMAR_REFERENCE } from "../src/reference";
import { workshopPieces } from "../src/workshop";
import { MAP_DATA, SCENE_DATA } from "../src/maps";
import { lessonLink, parseTrainingDeepLink, ZAM_CELL_ID } from "../src/zam/zam-link";

const validUlid = /^[0-7][0-9A-HJKMNP-TV-Z]{25}$/;
type CellItem = {
	id: string;
	slug: string;
	language: string;
	tier: string;
	source_link: string;
	concept?: string;
	question?: string;
	question_segments?: unknown;
	sample_solution?: { text?: string }[];
	fast_check?: { options: string[]; correct_index: number };
	replaces?: string[];
};
type CellAtom = {
	id: string;
	slug: string;
	title: string;
	source_link: string;
	prerequisites: { atom_id: string; type: string }[];
	curricula: { provider: string; subject?: string; grade?: number; topic_code?: string }[];
	practice_items: CellItem[];
};
type LegacyItem = {
	id: string;
	tier: string;
	question?: string;
	concept?: string;
	question_segments?: unknown;
	sample_solution?: unknown;
};
const atoms = cell.atoms as unknown as CellAtom[];
const items = atoms.flatMap((atom) => atom.practice_items);
const legacyTiles = [legacy10, legacy8] as unknown as {
	tile_id: string;
	atoms: { practice_items: LegacyItem[] }[];
}[];
const legacyItems = legacyTiles.flatMap((tile) =>
	tile.atoms.flatMap((atom) => atom.practice_items),
);

describe("curriculum and lesson contracts", () => {
	it("maps the official rows bidirectionally across all learning areas", () => {
		expect(coverage.rows).toHaveLength(39);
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
		expect(coverage.rows.filter((row) => row.status === "implemented")).toHaveLength(23);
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
		expect(STAGES).toHaveLength(8);
		expect(LESSONS.map(({ stage }) => STAGES.findIndex(({ id }) => id === stage))).toEqual(
			[...LESSONS.map(({ stage }) => STAGES.findIndex(({ id }) => id === stage))].sort((a, b) => a - b),
		);
	});

	it("pins every lesson link, item id and curriculum binding", () => {
		expect(LESSONS.map(({ id }) => id)).toEqual(contract.lessons);
		expect(LESSONS).toHaveLength(45);
		expect(cell.tile_id).toBe(ZAM_CELL_ID);
		expect(
			atoms.map(({ slug, id, practice_items }) => ({
				slug,
				id,
				items: practice_items.map(({ slug, id }) => ({ slug, id })),
			})),
		).toEqual(contract.atoms);
		expect(items).toHaveLength(92);
		const ids = [...atoms, ...items].map(({ id }) => id);
		expect(ids.every((id) => validUlid.test(id))).toBe(true);
		expect(new Set(ids).size).toBe(ids.length);
		expect(new Set(items.map(({ slug }) => slug)).size).toBe(items.length);
		expect(cell).not.toHaveProperty("retired_items");
		for (const [index, atom] of atoms.entries()) {
			const lesson = LESSONS[index];
			expect(atom.slug).toBe(lesson.id);
			expect(atom.title).toBe(lesson.title);
			for (const prerequisite of atom.prerequisites) {
				expect(prerequisite.type).toBe("soft");
				expect(prerequisite.atom_id).not.toBe(atom.id);
				const target = atoms.findIndex(({ id }) => id === prerequisite.atom_id);
				expect(target, atom.slug).toBeGreaterThanOrEqual(0);
				expect(target, atom.slug).toBeLessThan(index);
			}
			expect(atom.source_link).toBe(lessonLink(lesson.id));
			expect(parseTrainingDeepLink(new URL(atom.source_link).hash).lessonId).toBe(lesson.id);
			expect(
				atom.curricula
					.filter(({ provider }) => provider === "lehrplanplus-bayern")
					.map(({ subject, grade, topic_code }) => ({ subject, grade, topic_code })),
			).toEqual(lesson.bindings.map((lb) => ({ subject: "englisch", grade: 10, topic_code: `lb${lb}` })));
			expect(atom.curricula.some((entry) => "track" in entry)).toBe(false);
			const expected = [`${lesson.id}-check`, `${lesson.id}-apply`];
			if (lesson.id === "e10-speech-analysis") expected.push("e10-speech-analysis-composite");
			if (lesson.id === "e10-american-dream") expected.push("e10-american-dream-composite");
			expect(atom.practice_items.map(({ slug }) => slug)).toEqual(expected);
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
		for (const text of [
			...lesson.paragraphs,
			lesson.material,
			lesson.takeaway,
			lesson.skill,
			lesson.materialLabel,
			lesson.quiz.question,
			lesson.quiz.answer,
			...lesson.quiz.wrong,
			lesson.quiz.explanation,
			...lesson.practice.map((item) => item.prompt),
			...lesson.practice.map((item) => item.feedback),
			...Object.values(lesson.tasks).flatMap((task) => [task.prompt, task.model, ...task.criteria]),
			...lesson.workshop.goals.flatMap((goal) => [goal.label, goal.explanation]),
			...workshopPieces(lesson.workshop.visual).map((piece) => piece.note),
		])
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

	it("keeps the map, scene and grammar reference tied to the content", () => {
		const [benNevis, glasgow, edinburgh] = MAP_DATA.scotland.places;
		expect(benNevis.point[1]).toBeLessThan(glasgow.point[1]);
		expect(benNevis.point[1]).toBeLessThan(edinburgh.point[1]);
		expect(glasgow.point[0]).toBeLessThan(edinburgh.point[0]);
		expect(benNevis.point[0]).toBeLessThan(edinburgh.point[0]);
		for (const scene of Object.values(SCENE_DATA)) expect(scene.pieces).toHaveLength(3);
		const timeline = (id: string) => {
			const visual = LESSONS.find((lesson) => lesson.id === id)?.workshop.visual;
			if (visual?.kind !== "timeline") throw new Error(`${id} has no timeline`);
			return visual.pieces.map(({ label }) => Number(label.match(/\d{4}/)?.[0] ?? Number.NaN));
		};
		expect(timeline("e10-scotland-history")).toEqual([1603, 1707, 1999]);
		expect(timeline("e10-slavery-civil-war")).toEqual([1619, 1863, 1865]);
		expect(timeline("e10-civil-rights")).toEqual([1955, 1963, 1964]);
		expect(timeline("e10-usa-today").slice(0, 2)).toEqual([2008, 2013]);
		expect(GRAMMAR_REFERENCE).toHaveLength(10);
		for (const { lesson } of GRAMMAR_REFERENCE)
			expect(LESSONS.some(({ id }) => id === lesson)).toBe(true);
	});
});

describe("approved legacy mapping", () => {
	const legacyIds = legacyTiles.flatMap((tile) =>
		tile.atoms.flatMap((atom) => atom.practice_items.map((item) => item.id)),
	);

	it("records Thomas's approval and documents every legacy item once", () => {
		expect(mapping.status).toBe("approved");
		expect(mapping.approved).toBe("2026-12-04");
		expect(mapping.source).toContain("Freigabe erteilt");
		expect(mapping.sources.map(({ tile_id }) => tile_id)).toEqual([legacy10.tile_id, legacy8.tile_id]);
		expect(mapping.rows.map(({ de_by_id }) => de_by_id).sort()).toEqual([...legacyIds].sort());
		for (const row of mapping.rows) {
			expect(row.reason.length, row.de_by_id).toBeGreaterThan(40);
			if (row.category === "C") {
				expect(row.academy_slug).toBeNull();
				expect(row.action).toBe("keep-active");
			} else {
				expect(["A", "B"]).toContain(row.category);
				expect(row.action).toBe("replace");
				expect(items.filter(({ slug }) => slug === row.academy_slug)).toHaveLength(1);
			}
		}
	});

	it("declares exactly the approved replacements and retires nothing", () => {
		const declared = items
			.flatMap(({ slug, replaces }) => (replaces ?? []).map((id) => [id, slug]))
			.sort();
		const approvedRows = mapping.rows
			.filter(({ action }) => action === "replace")
			.map(({ de_by_id, academy_slug }) => [de_by_id, academy_slug])
			.sort();
		expect(declared).toEqual(approvedRows);
		expect(approvedRows).toEqual([
			["01K8G8J0000000000000000J03", "e10-civil-rights-check"],
			["01K8GAB0000000000000000J01", "e10-speech-analysis-check"],
			["01K8GAB0000000000000000J02", "e10-speech-analysis-composite"],
			["01K8GAB0000000000000000J04", "e10-american-dream-composite"],
		]);
		expect(cell).not.toHaveProperty("replaces");
		expect(cell).not.toHaveProperty("retired_items");
		for (const atom of atoms) expect(atom).not.toHaveProperty("replaces");
	});

	it("keeps each A successor on the same retrieval and each B composite whole", () => {
		const anaphora = items.find(({ slug }) => slug === "e10-speech-analysis-check");
		expect(anaphora?.concept).toContain("Anaphora");
		const king = items.find(({ slug }) => slug === "e10-civil-rights-check");
		expect(king?.concept).toBe("Martin Luther King Jr.");
		const oldJ02 = legacyItems.find(({ id }) => id === "01K8GAB0000000000000000J02");
		const rhetoric = items.find(({ slug }) => slug === "e10-speech-analysis-composite") as unknown as Record<string, unknown>;
		expect(rhetoric.question_segments).toEqual(oldJ02?.question_segments);
		expect(rhetoric.sample_solution).toEqual(oldJ02?.sample_solution);
		expect(rhetoric.concept).toBe(oldJ02?.concept);
		const oldJ04 = legacyItems.find(({ id }) => id === "01K8GAB0000000000000000J04");
		const usa = items.find(({ slug }) => slug === "e10-american-dream-composite") as unknown as Record<string, unknown>;
		expect(usa.question).toBe(oldJ04?.question);
		expect(usa.sample_solution).toEqual(oldJ04?.sample_solution);
		expect(usa.concept).toBe(oldJ04?.concept);
	});
});