import { describe, expect, it } from "vitest";
import cell from "../cell.json";
import coverage from "../coverage.json";
import publication from "../publication.json";
import mapping from "../replaces-de-by.json";
import {
	CARD_COUNT,
	LESSONS,
	SOURCES,
	STAGES,
	findLesson,
	lessonsForTrack,
} from "../src/curriculum";
import {
	canAccept,
	canReview,
	checkPractice,
	isReferenceLanguageLesson,
	quizOptions,
} from "../src/practice";
import { renderWorkshop, workshopGoals } from "../src/workshop";
import {
	lessonLink,
	parseTrainingDeepLink,
	trainingBaseUrl,
	ZAM_CELL_ID,
} from "../src/zam/zam-link";
import contract from "./fixtures/public-contract.json";

const ULID = /^[0-7][0-9A-HJKMNP-TV-Z]{25}$/;
const ids = LESSONS.map((lesson) => lesson.id);
const byId = (id: string) => {
	const lesson = findLesson(id);
	if (!lesson) throw new Error(`Missing lesson ${id}`);
	return lesson;
};
const mOnly = [
	"e9-speech-fillers",
	"e9-mediation-repair",
	"e9-complex-inference",
	"e9-m-leaving-transition",
];
const copiedGrade = ["e", "8"].join("");
const copiedPackage = ["englisch-mittelschule", "8"].join("-");
const copiedStorage = ["ms", "8"].join("");
const rGerundPattern = /\b(before|without)\s+\w+ing\b/i;
const stringValues = (value: unknown): string[] => {
	if (typeof value === "string") return [value];
	if (Array.isArray(value)) return value.flatMap(stringValues);
	if (value && typeof value === "object")
		return Object.values(value).flatMap(stringValues);
	return [];
};

describe("Grade 9 English curriculum and practice", () => {
	it("offers five stages and the applicable lessons for each track", () => {
		expect(STAGES).toHaveLength(5);
		expect(new Set(STAGES.map((stage) => stage.hue)).size).toBe(5);
		expect(new Set(ids).size).toBe(36);
		expect(lessonsForTrack("all")).toHaveLength(36);
		expect(lessonsForTrack("R")).toHaveLength(32);
		expect(lessonsForTrack("M")).toHaveLength(36);
		expect(
			LESSONS.filter((lesson) => !lesson.tracks.includes("R")).map(
				(lesson) => lesson.id,
			),
		).toEqual(mOnly);
		expect(
			STAGES.map(
				(stage) =>
					LESSONS.filter((lesson) => lesson.stage === stage.id).length,
			),
		).toEqual([8, 13, 6, 4, 5]);
	});

	it("keeps the curriculum inventory exact and maps every lesson", () => {
		expect(coverage.checked).toBe("2026-12-04");
		expect(coverage.rows).toHaveLength(124);
		expect(coverage.rows.filter((row) => row.track === "R")).toHaveLength(
			62,
		);
		expect(coverage.rows.filter((row) => row.track === "M")).toHaveLength(
			62,
		);
		expect(coverage.curriculum_r_sha256).toBe(
			"4634e447728477036c1724c7c8ef19d1e85685f50c3492e3b6268c14e889231f",
		);
		expect(coverage.curriculum_m_sha256).toBe(
			"e4f3d73562aa37adbfec21ca1c360700e8e975d27813be010d3e6be4e66e7314",
		);
		const mapped = new Set(coverage.rows.flatMap((row) => row.lessons));
		expect([...mapped].sort()).toEqual([...ids].sort());
		for (const row of coverage.rows) {
			expect(row.competence.length).toBeGreaterThan(5);
			expect(row.evidence.length).toBeGreaterThan(25);
			for (const id of row.lessons) {
				expect(byId(id).tracks).toContain(row.track);
			}
		}
	});

	it.each(LESSONS)(
		"checks the worked example, choices, workshop and two levels of $id",
		(lesson) => {
			expect(STAGES.some(({ id }) => id === lesson.stage)).toBe(true);
			expect(lesson.sourceIds).toContain(
				lesson.tracks.includes("R") ? "r9" : "m9",
			);
			expect(
				lesson.sourceIds.every((id) =>
					SOURCES.some(
						(source) => source.id === id && source.url.startsWith("https://"),
					),
				),
			).toBe(true);
			expect(lesson.bindings.length).toBeGreaterThan(0);
			expect(lesson.diagram?.tiles).toHaveLength(3);
			expect(lesson.paragraphs.join(" ").length).toBeGreaterThan(120);
			expect(lesson.takeaway.length).toBeGreaterThan(30);
			expect(lesson.material.length).toBeGreaterThan(65);
			expect("teacherVideo" in lesson).toBe(false);

			expect(quizOptions(lesson).sort()).toEqual(
				[lesson.quiz.answer, ...lesson.quiz.wrong].sort(),
			);
			expect(new Set(quizOptions(lesson)).size).toBe(3);
			expect(lesson.quiz.explanation.length).toBeGreaterThan(20);
			expect(lesson.practice).toHaveLength(2);
			expect(
				checkPractice(
					lesson.practice,
					lesson.practice.map((item) => item.answers[0]),
				),
			).toEqual([true, true]);
			expect(checkPractice(lesson.practice, ["unrelated", ""])).toEqual([
				false,
				false,
			]);

			const goals = lesson.workshop.goals;
			expect(goals).toHaveLength(3);
			expect(workshopGoals(lesson.workshop, ["", "", ""])).toEqual([
				false,
				false,
				false,
			]);
			for (const [index, goal] of goals.entries()) {
				expect(new Set(goal.options).size).toBe(3);
				expect(goal.options).toContain(goal.answer);
				expect(goal.explanation.length).toBeGreaterThan(18);
				const witness = ["", "", ""];
				witness[index] = goal.answer;
				expect(
					workshopGoals(lesson.workshop, witness).filter(Boolean),
				).toHaveLength(1);
			}
			expect(
				workshopGoals(
					lesson.workshop,
					goals.map((goal) => goal.answer),
				),
			).toEqual([true, true, true]);
			expect(renderWorkshop(lesson)).toContain("0 von 3 Zielen erreicht");
			expect(renderWorkshop(lesson)).toContain("learning-diagram");

			expect(lesson.tasks[1].prompt).not.toEqual(lesson.tasks[2].prompt);
			expect(lesson.tasks[1].model).not.toEqual(lesson.tasks[2].model);
			for (const task of Object.values(lesson.tasks)) {
				expect(task.criteria).toHaveLength(3);
				expect(canAccept(task.model, [true, true, true])).toBe(true);
			}
		},
	);

	it("covers the E9 tense, passive, condition and vocabulary focus without importing Grade 10 structures", () => {
		const passive = byId("e9-passive-receptive");
		expect(Object.values(passive.tasks).every(({ language }) => language === "de"))
			.toBe(true);
		expect(passive.material).toContain("is called");
		expect(byId("e9-past-progressive").material).toContain("was waiting");
		expect(byId("e9-present-perfect").takeaway).toContain("since");
		expect(byId("e9-future-forms").material).toContain("am going to");
		expect(byId("e9-future-forms").material).toContain("starts at ten");
		expect(byId("e9-if-type-one").material).toContain("can ask");
		expect(byId("e9-comment-adverbs").material).toContain("However");
		expect(byId("e9-phrasal-verbs").material).toContain("count on");
		expect(byId("e9-collocations").material).toContain("complete a form");
		expect(byId("e9-gerund-patterns").material).toContain(
			"looking forward to visiting",
		);
		expect(passive.material).toContain(
			"The group members were born in different countries",
		);
		expect(passive.material).not.toContain("The group was born");
		expect(byId("e9-contrast-and-modals").material).toContain("may visit");
		expect(byId("e9-subjunctive-expressions").material).toContain(
			"I wish I were",
		);
		expect(isReferenceLanguageLesson(passive)).toBe(true);
		expect(
			isReferenceLanguageLesson(byId("e9-dictionary-and-sound")),
		).toBe(true);
		expect(
			isReferenceLanguageLesson(byId("e9-apprenticeship-interview")),
		).toBe(false);
		const fullText = JSON.stringify(LESSONS);
		expect(fullText).not.toMatch(
			/\bif-clauses? type ii\b|\btype 2\b|if i had.+would have/i,
		);
	});

	it("keeps the four review corrections internally consistent", () => {
		const presentPerfect = byId("e9-present-perfect");
		expect(presentPerfect.tasks[1].model).toContain(
			"Since March I have helped in a garden",
		);
		expect(presentPerfect.tasks[1].model).toContain(
			"I have learned to organise tools for six months",
		);
		expect(presentPerfect.tasks[1].model).not.toContain(
			"since March for six months",
		);

		const contrast = byId("e9-comment-adverbs").workshop.goals.find(
			({ label }) => label === "Gegensatz",
		);
		expect(contrast).toMatchObject({
			before: "The second bus arrived on time;",
			answer: "However,",
		});
		expect(contrast?.after).toContain("missed the welcome talk");

		const sound = byId("e9-dictionary-and-sound").workshop.goals.find(
			({ label }) => label === "Lautschrift lesen",
		);
		expect(sound?.answer).toBe("the primary stress mark ˈ");
		expect(sound?.explanation).toContain("IPA-Hauptbetonungszeichen");
		expect(JSON.stringify(sound)).not.toContain("apostrophe mark");

		const service = byId("e9-service-text-structure").tasks[2].model;
		expect(service).toContain("The doors were still closed.");
		expect(service).not.toContain("had not opened");
	});

	it("renders a real local table with bars and bases all evidence tasks on it", () => {
		const lesson = byId("e9-infographic-evidence");
		expect(lesson.dataTable).toEqual({
			title: "Main project-planning choice in class 9b",
			caption: "Fictional one-week survey · 12 pupils · one main choice each",
			headers: ["Method", "Main choices", "Share of answers"],
			unit: "pupils",
			rows: [
				{ label: "Timeline", value: 6 },
				{ label: "Question wall", value: 4 },
				{ label: "Recorded voice note", value: 2 },
			],
		});
		const html = renderWorkshop(lesson);
		expect(html).toContain('<table class="data-table">');
		expect(html).toContain("<caption>Fictional one-week survey");
		expect(html).toContain('<th scope="row">Timeline</th>');
		expect(html).toContain("6 pupils");
		expect(html).toContain("4 pupils");
		expect(html).toContain("2 pupils");
		expect(html).toContain("50&nbsp;%");
		expect(html).toContain("33&nbsp;%");
		expect(html).toContain("17&nbsp;%");
		expect(html).toContain('class="data-bar" aria-hidden="true"');
		expect(lesson.material).toContain("Read the local table and its bars");
		expect(lesson.tasks[2].model).toContain("six of twelve");
		expect(lesson.tasks[1].prompt).toContain("Grafik");
	});

	it("uses an English career/service source and a substantive German Level 2 summary", () => {
		const lesson = byId("e9-careers-conversation");
		expect(lesson.materialLanguage).toBe("en");
		expect(lesson.material.length).toBeGreaterThan(700);
		expect(lesson.material).toContain("Fictional careers information");
		expect(lesson.material).toContain("training workshop route");
		expect(lesson.tasks[2].language).toBe("de");
		expect(lesson.tasks[2].prompt).toContain(
			"sinngemäß auf Deutsch zusammen",
		);
		expect(lesson.tasks[2].model).toContain("Gartencenter");
		expect(lesson.tasks[2].model).toContain("Werkstattweg");
		expect(lesson.tasks[2].model).toContain("Aufgaben und Fahrzeit");
		for (const track of ["R", "M"] as const) {
			const row = coverage.rows.find(
				(entry) =>
					entry.track === track &&
					entry.section === "Sprachmittlung" &&
					entry.competence.includes("auf Deutsch zusammen"),
			);
			expect(row?.status).toBe("implemented");
			expect(row?.lessons).toContain(lesson.id);
			expect(row?.evidence).toContain("sinngemäß auf Deutsch");
		}
	});

	it("includes a fact-safe fictional police-station service throughout the lesson", () => {
		const lesson = byId("e9-health-service");
		const values = stringValues(lesson).join("\n");
		expect(values).toContain("Police station front desk");
		expect(values).toContain("local reporting procedures can differ");
		expect(lesson.workshop.goals.some(({ label }) => label.includes("Polizeistation"))).toBe(true);
		expect(lesson.tasks[2].prompt).toContain("Schalter einer Polizeistation");
		expect(lesson.tasks[2].criteria.join(" ")).toContain("örtlich");
		for (const track of ["R", "M"]) {
			const row = coverage.rows.find(
				(entry) =>
					entry.track === track &&
					entry.competence.includes("Polizeistation"),
			);
			expect(row?.status).toBe("implemented");
			expect(row?.lessons).toContain(lesson.id);
			expect(row?.evidence).toContain("Polizeischalter");
		}
	});

	it("keeps M9 degree and gerund additions out of shared R9 lessons", () => {
		const comment = byId("e9-comment-adverbs");
		const gerund = byId("e9-gerund-patterns");
		const speech = byId("e9-speech-fillers");
		const transition = byId("e9-m-leaving-transition");
		const commentText = stringValues(comment).join("\n");
		const gerundText = stringValues(gerund).join("\n");
		const speechText = stringValues(speech).join("\n");
		const transitionText = stringValues(transition).join("\n");

		expect(comment.tracks).toEqual(["R", "M"]);
		expect(commentText).not.toMatch(/\bcompletely\b|\babsolutely\b/i);
		expect(gerund.tracks).toEqual(["R", "M"]);
		expect(gerundText).not.toMatch(/\bbefore applying\b|\bwithout checking\b/i);
		expect(speech.tracks).toEqual(["M"]);
		expect(speechText).toMatch(/\bcompletely\b/);
		expect(speechText).toMatch(/\babsolutely\b/);
		expect(transition.tracks).toEqual(["M"]);
		expect(transitionText).toContain("Before applying");
		expect(transitionText).toContain("Without checking");

		const r19 = coverage.rows.find(
			(row) =>
				row.track === "R" &&
				row.competence.startsWith("weitere, auch kommentierende"),
		)!;
		const m19 = coverage.rows.find(
			(row) =>
				row.track === "M" &&
				row.competence.includes("completely, absolutely"),
		)!;
		const r22 = coverage.rows.find(
			(row) => row.track === "R" && row.competence.startsWith("Gerund:"),
		)!;
		const m22 = coverage.rows.find(
			(row) =>
				row.track === "M" &&
				row.competence.startsWith("Gerund:") &&
				row.competence.includes("without"),
		)!;
		expect(r19.lessons).toEqual(["e9-comment-adverbs"]);
		expect(m19.lessons).toEqual([
			"e9-comment-adverbs",
			"e9-speech-fillers",
		]);
		expect(r22.lessons).toEqual(["e9-gerund-patterns"]);
		expect(m22.lessons).toEqual([
			"e9-gerund-patterns",
			"e9-m-leaving-transition",
		]);
	});

	it("keeps every R-visible lesson and R-relevant ZAM card free of before/without + -ing", () => {
		for (const lesson of LESSONS.filter((entry) =>
			entry.tracks.includes("R"),
		)) {
			expect(stringValues(lesson).join("\n"), lesson.id).not.toMatch(
				rGerundPattern,
			);
		}
		for (const atom of cell.atoms) {
			const isRRelevant = atom.curricula.some(
				(entry) =>
					entry.provider === "lehrplanplus-bayern" &&
					entry.track === "R",
			);
			if (!isRRelevant) continue;
			for (const card of atom.practice_items) {
				expect(stringValues(card).join("\n"), card.slug).not.toMatch(
					rGerundPattern,
				);
			}
		}
		const transition = byId("e9-m-leaving-transition");
		expect(transition.tracks).toEqual(["M"]);
		expect(stringValues(transition).join("\n")).toMatch(
			/\bbefore applying\b/i,
		);
		expect(stringValues(transition).join("\n")).toMatch(
			/\bwithout checking\b/i,
		);
	});

	it("maps a real Freedom Day context and regional role models to both leisure rows", () => {
		const source = SOURCES.find(({ id }) => id === "sa-freedom-day");
		expect(source).toEqual({
			id: "sa-freedom-day",
			label: "South African Government · Freedom Day 2013",
			url: "https://www.gov.za/freedom-day",
		});
		const southAfrica = byId("e9-south-africa-perspectives");
		expect(southAfrica.sourceIds).toContain("sa-freedom-day");
		expect(southAfrica.paragraphs.join(" ")).toContain("27. April 1994");
		expect(southAfrica.material).toContain("first democratic elections in 1994");
		expect(southAfrica.material).toContain("Nelson Mandela");
		expect(
			southAfrica.workshop.goals.some(
				({ answer }) =>
					answer === "the first democratic elections in 1994",
			),
		).toBe(true);
		expect(southAfrica.tasks[2].model).toContain("27 April");
		expect(southAfrica.tasks[2].model).toContain("local oral histories");

		const leisureLessons = [
			"e9-club-disagreement",
			"e9-south-africa-perspectives",
			"e9-india-multiple-lives",
			"e9-australia-place-and-care",
			"e9-new-zealand-aotearoa",
		];
		for (const track of ["R", "M"]) {
			const row = coverage.rows.find(
				(entry) =>
					entry.track === track &&
					entry.competence.startsWith(
						"Aspekte der Freizeitgestaltung",
					),
			);
			expect(row?.status).toBe("implemented");
			for (const id of leisureLessons) expect(row?.lessons).toContain(id);
			expect(row?.evidence).toContain("Freedom Day");
			expect(row?.evidence).toContain("Kalpana Chawla");
			expect(row?.evidence).toContain("Cathy Freeman");
			expect(row?.evidence).toContain("Dame Whina Cooper");
		}
		expect(cell.sources).toContainEqual({
			uri: "https://www.gov.za/freedom-day",
			label: "South African Government · Freedom Day 2013",
			checked: "2026-12-04",
		});
	});

	it("uses natural stereotype wording and preserves separate story evidence", () => {
		const stereotype = byId("e9-stereotypes-and-fair-distance");
		const goal = stereotype.workshop.goals.find(
			({ label }) => label === "Pauschale Aussage zerlegen",
		)!;
		expect(goal.answer).toBe(
			"which person, place and situation the source describes",
		);
		expect(goal.options).toContain(goal.answer);
		expect(`${goal.before} ${goal.answer} ${goal.after}`).toBe(
			"Ask which person, place and situation the source describes instead of speaking for everyone.",
		);

		const transform = byId("e9-transform-a-story");
		expect(transform.tasks[2].model).toContain(
			"The folder gave me only a class name",
		);
		expect(transform.tasks[2].model).toContain(
			"The separate board note said",
		);
		expect(transform.tasks[2].model).toContain("may point to the same group");
		expect(transform.tasks[2].model).not.toContain(
			"Both mentioned Year 9",
		);
		expect(transform.tasks[2].criteria.join(" ")).toContain(
			"Trenne die Klassenangabe",
		);
	});

	it("keeps task quantities aligned for infographic and word-family work", () => {
		const infographic = byId("e9-infographic-evidence");
		expect(infographic.tasks[1].prompt).toContain(
			"alle drei sichtbaren Werte",
		);
		expect(infographic.tasks[1].criteria.join(" ")).toContain(
			"alle drei Werte",
		);
		for (const value of [
			"six",
			"a timeline",
			"four",
			"a question wall",
			"two",
			"a voice note",
		]) {
			expect(infographic.tasks[1].model.toLocaleLowerCase("en")).toContain(
				value,
			);
			expect(infographic.tasks[2].model.toLocaleLowerCase("en")).toContain(
				value,
			);
		}
		expect(infographic.tasks[2].prompt).toContain("alle drei Methoden");
		expect(infographic.tasks[2].criteria.join(" ")).toContain(
			"alle drei Methoden und Werte",
		);

		const wordFamily = byId("e9-word-families");
		expect(wordFamily.tasks[2].prompt).toContain(
			"drei Wortfamilienformen",
		);
		expect(wordFamily.tasks[2].criteria.join(" ")).toContain("drei Formen");
		expect(wordFamily.tasks[2].model).toContain("apply, applicant and application");
	});

	it("makes the four required regions substantive and treats stereotypes critically", () => {
		const regions = [
			"e9-south-africa-perspectives",
			"e9-india-multiple-lives",
			"e9-australia-place-and-care",
			"e9-new-zealand-aotearoa",
		];
		for (const id of regions) {
			expect(byId(id).stage).toBe("culture");
			expect(byId(id).paragraphs.join(" ").length).toBeGreaterThan(150);
			expect(byId(id).material.length).toBeGreaterThan(200);
		}
		expect(byId("e9-global-english").material).toContain("online school project");
		expect(byId("e9-stereotypes-and-fair-distance").material).toContain(
			"one family on one holiday",
		);
		expect(byId("e9-stereotypes-and-fair-distance").takeaway).toContain(
			"pauschale Aussagen",
		);
	});

	it("uses German decimal and minus typography and package-specific identifiers", () => {
		for (const lesson of LESSONS) {
			const tasks = Object.values(lesson.tasks);
			const germanText = [
				...lesson.paragraphs,
				lesson.takeaway,
				lesson.materialLabel,
				...(lesson.materialLanguage === "de" ? [lesson.material] : []),
				lesson.quiz.explanation,
				...(lesson.quiz.optionLanguage === "de"
					? [
							lesson.quiz.question,
							lesson.quiz.answer,
							...lesson.quiz.wrong,
						]
					: []),
				...lesson.practice.map(({ feedback }) => feedback),
				...tasks.flatMap(({ prompt, criteria, language, model }) => [
					prompt,
					...criteria,
					...(language === "de" ? [model] : []),
				]),
				...lesson.workshop.goals.flatMap(
					({ label, explanation }) => [label, explanation],
				),
			].join("\n");

			expect(germanText, lesson.id).not.toMatch(
				/\d\.\d|(?<![A-Za-z0-9])-\d/,
			);
			expect(JSON.stringify(lesson), lesson.id).not.toMatch(
				new RegExp(
					`\\b${copiedGrade}-|${copiedPackage}|\\b${copiedStorage}\\b`,
					"i",
				),
			);
		}
	});

	it.each([
		{
			id: "e9-apprenticeship-interview",
			index: 0,
			equivalent: ["at 8:30", "at half past eight"],
			wrong: "at 8",
		},
		{
			id: "e9-health-mediation",
			index: 0,
			equivalent: ["until 6 pm", "until six p.m."],
			wrong: "at 6",
		},
		{
			id: "e9-club-disagreement",
			index: 0,
			equivalent: ["three", "3"],
			wrong: "two",
		},
		{
			id: "e9-application-form-email",
			index: 0,
			equivalent: ["Year 9", "Year nine"],
			wrong: "Year 8",
		},
		{
			id: "e9-infographic-evidence",
			index: 0,
			equivalent: ["four", "4"],
			wrong: "five",
		},
		{
			id: "e9-dictionary-and-sound",
			index: 0,
			equivalent: ["noun", "n"],
			wrong: "verb",
		},
		{
			id: "e9-complex-inference",
			index: 0,
			equivalent: ["three", "3"],
			wrong: "two",
		},
	])(
		"accepts equivalent answer forms in $id",
		({ id, index, equivalent, wrong }) => {
			const prompt = byId(id).practice[index];
			for (const answer of equivalent)
				expect(checkPractice([prompt], [answer])).toEqual([true]);
			expect(checkPractice([prompt], [wrong])).toEqual([false]);
		},
	);

	it("requires all three self-checks on a substantive answer", () => {
		expect(canReview("just a word")).toBe(false);
		expect(canAccept("An answer that is long enough", [true, false, true]))
			.toBe(false);
		expect(
			canAccept("An answer that is long enough", [true, true, true]),
		).toBe(true);
	});
});

describe("Academy cell contract", () => {
	it("pins atom and item IDs and gives every card a source and a lesson", () => {
		expect(publication).toMatchObject({ status: "ready", version: "0.0" });
		expect(cell.tile_id).toBe(ZAM_CELL_ID);
		expect(contract.tile_id).toBe(ZAM_CELL_ID);
		expect(cell.version).toBe("2026.12.1");
		expect(cell.atoms.map((atom) => atom.slug)).toEqual(ids);
		const allIds = cell.atoms.flatMap((atom) => [
			atom.id,
			...atom.practice_items.map((item) => item.id),
		]);
		expect(allIds.every((id) => ULID.test(id))).toBe(true);
		expect(new Set(allIds).size).toBe(allIds.length);
		expect(
			cell.atoms.reduce(
				(sum, atom) => sum + atom.practice_items.length,
				0,
			),
		).toBe(CARD_COUNT);
		for (const [index, atom] of cell.atoms.entries()) {
			const url = lessonLink(atom.slug);
			expect(atom.title).toBe(byId(atom.slug).title);
			expect(atom.source_link).toBe(url);
			expect(atom.atom_uri).toBe(`urn:zam:atom:${atom.id}`);
			expect(
				atom.prerequisites.every(({ atom_id }) =>
					cell.atoms.some((entry) => entry.id === atom_id),
				),
			).toBe(true);
			expect(contract.atoms[index]).toEqual({
				slug: atom.slug,
				id: atom.id,
				items: atom.practice_items.map(({ slug, id }) => ({ slug, id })),
			});
			const bindings = new Set(
				coverage.rows
					.filter((row) => row.lessons.includes(atom.slug))
					.map((row) => `${row.track}:lb${row.lb}`),
			);
			const gradeBindings = atom.curricula.filter(
				(entry) => entry.provider === "lehrplanplus-bayern",
			);
			expect(
				new Set(
					gradeBindings.map(
						(entry) => `${entry.track}:${entry.topic_code}`,
					),
				),
			).toEqual(bindings);
			for (const entry of gradeBindings) {
				expect(entry.grade).toBe(9);
				expect(entry.exam_relevant).toBe(entry.track === "R");
			}
			for (const card of atom.practice_items) {
				expect(card.source_link).toBe(url);
				expect(card.question).not.toMatch(/[<>]/);
				if (card.tier === "tier1_fast") {
					const lesson = byId(atom.slug);
					expect(card.question).toBe(lesson.quiz.question);
					expect(card.concept).toBe(lesson.quiz.answer);
					expect(card.fast_check?.options).toHaveLength(2);
					expect(
						card.fast_check?.options[card.fast_check.correct_index],
					).toBe(card.concept);
					expect(new Set(card.fast_check?.options).size).toBe(2);
				} else {
					expect(card.tier).toBe("tier2_synthesis");
					expect(card.sample_solution?.length).toBeGreaterThan(20);
				}
			}
		}
	});

	it("keeps review cards aligned with the corrected lesson scopes", () => {
		const item = (atomSlug: string, itemSlug: string) => {
			const atom = cell.atoms.find((entry) => entry.slug === atomSlug);
			const card = atom?.practice_items.find(
				(entry) => entry.slug === itemSlug,
			);
			if (!card) throw new Error(`Missing cell card ${itemSlug}`);
			return card;
		};

		const summary = item(
			"e9-careers-conversation",
			"e9-careers-conversation-apply",
		);
		expect(summary.language).toBe("de");
		expect(summary.concept).toContain("sinngemäß");

		const police = item("e9-health-service", "e9-health-service-check");
		expect(police.question).toContain("police front desk");
		expect(police.concept).toContain("Where and when");

		const comment = item(
			"e9-comment-adverbs",
			"e9-comment-adverbs-apply",
		);
		expect(comment.concept).not.toMatch(/\bcompletely\b|\babsolutely\b/i);
		const gerund = item(
			"e9-gerund-patterns",
			"e9-gerund-patterns-apply",
		);
		expect(gerund.question).not.toMatch(/\bbefore\b|\bwithout\b/i);

		const speech = item(
			"e9-speech-fillers",
			"e9-speech-fillers-apply",
		);
		expect(speech.concept).toContain("completely");
		expect(speech.concept).toContain("absolutely");
		const transition = item(
			"e9-m-leaving-transition",
			"e9-m-leaving-transition-apply",
		);
		expect(transition.concept).toContain("before applying");
		expect(transition.concept).toContain("without checking");

		const infographic = item(
			"e9-infographic-evidence",
			"e9-infographic-evidence-apply",
		);
		expect(infographic.question).toContain("Tabelle und Balken");
		expect(infographic.concept).toContain("Spaltenüberschriften");
		expect(stringValues(cell).join("\n")).not.toContain("The group was born");
	});

	it("declares no history changes and preserves section links after navigation", () => {
		expect(mapping).toEqual({
			schema: 1,
			status: "proposal-only",
			approved: null,
			source_repository: "https://github.com/zam-os/zam",
			source_commit: "d1fcaaa1a391c7945f55c7808a6e68bd382706df",
			source:
				"Inventory checked 2026-12-04: the recursive tree at zam-os/zam main contains neither a de-by-mittelschule-…-englisch fixture nor a legacy de-by English 9 cell for the Mittelschule.",
			sources: [],
			rows: [],
		});
		expect(cell).not.toHaveProperty("retired_items");
		for (const atom of cell.atoms) {
			expect(atom).not.toHaveProperty("replaces");
			for (const item of atom.practice_items)
				expect(item).not.toHaveProperty("replaces");
		}
		expect(
			parseTrainingDeepLink(
				"#lesson=e9-mediation-repair&level=2",
			),
		).toEqual({ lessonId: "e9-mediation-repair", level: 2 });
		expect(
			parseTrainingDeepLink("#lesson=%3Cscript%3E&level=3"),
		).toEqual({});
		expect(
			trainingBaseUrl(
				"/englisch-mittelschule-9/",
				"?lesson=e9-mediation-repair&level=2&from=zam",
			),
		).toBe("/englisch-mittelschule-9/?from=zam");
	});
});
