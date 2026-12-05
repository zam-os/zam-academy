import { describe, expect, it } from "vitest";
import cell from "../cell.json";
import coverage from "../coverage.json";
import publication from "../publication.json";
import { ALL_LESSONS, STAGES, continuationLesson, lessonsForTrack, nextLesson, previousLesson } from "../src/curriculum";
import { checkTask, wrongAnswerHint } from "../src/exercises/checker";
import { fmt } from "../src/exercises/format";
import { createRng } from "../src/exercises/rng";
import {
	aliveAt,
	bloodSugar,
	combinations,
	conductionTime,
	copyStrand,
	darkShare,
	dopamine,
	hasSymptoms,
	mrnaOf,
	stressLoad,
	synapse,
	translate,
} from "../src/lab/biology";
import {
	ELEMENTS,
	METALS,
	NONMETALS,
	alkaneFormula,
	alkanolFormula,
	alkeneFormula,
	bondType,
	isRuleException,
	crack,
	deltaEN,
	electronsMoved,
	element,
	elementKind,
	fatRemoved,
	groupLabel,
	metalTest,
	period,
	recyclingRating,
	saltFormula,
	saltName,
	stateAt20,
	valence,
	waterReleased,
	waterSolubility,
} from "../src/lab/chemistry";
import { acceleratedPath, gateOutput, levels, meanSpeed, stopping, toBinary, transferTime } from "../src/lab/physics";
import { ZAM_CELL_ID, lessonLink, parseTrainingDeepLink } from "../src/zam/zam-link";

/** The learning path of the Mittlere-Reife-Klasse (M10), in the order of the Fachlehrplan. */
const path = [
	"daten-auswerten",
	"medien-pruefen",
	"bewerten-nachhaltig",
	"digitale-geraete",
	"analog-digital",
	"binaersystem",
	"logische-schaltungen",
	"datenuebertragung",
	"datenspeicher",
	"chancen-risiken",
	"gehirn",
	"nervenzelle",
	"gehirn-erkrankungen",
	"hormone",
	"blutzucker-regelkreis",
	"stress",
	"fossilien",
	"evolutionsfaktoren",
	"stammesgeschichte-mensch",
	"meiose",
	"dna",
	"proteinbiosynthese",
	"gentechnik",
	"humangenetik",
	"periodensystem",
	"ionenbindung",
	"metallbindung",
	"elektronenpaarbindung",
	"wasser",
	"cracken-alkene",
	"molekuel-eigenschaften",
	"kunststoffe-herstellen",
	"kunststoff-recycling",
	"waschmittel",
	"gleichfoermige-bewegung",
	"beschleunigte-bewegung",
	"bewegungen-messen",
	"bremsweg",
];
const ulid = /^[0-7][0-9A-HJKMNP-TV-Z]{25}$/;

describe("learning path", () => {
	it("pins the 38 lesson ids of M10 in nine stages", () => {
		expect(ALL_LESSONS.map((lesson) => lesson.id)).toEqual(path);
		expect(lessonsForTrack("M")).toHaveLength(38);
		expect(lessonsForTrack("alle")).toHaveLength(38);
		expect(STAGES.map((stage) => stage.id)).toEqual(["arbeiten", "digitaltechnik", "gehirn", "hormone", "evolution", "zellkern", "bindungen", "kohlenstoff", "bewegungen"]);
		expect(STAGES.map((stage) => stage.stageNumber)).toEqual(STAGES.map((_stage, i) => i + 1));
	});

	it("steps through the stages in order", () => {
		expect(nextLesson("bewerten-nachhaltig", "M")?.id).toBe("digitale-geraete");
		expect(previousLesson("periodensystem", "M")?.id).toBe("humangenetik");
		expect(nextLesson("bremsweg", "M")).toBeUndefined();
		expect(continuationLesson("wasser", "M").id).toBe("wasser");
	});

	it("names the Lernbereich of every lesson", () => {
		for (const lesson of ALL_LESSONS) {
			expect(lesson.tracks).toEqual(["M"]);
			expect([1, 2, 3, 4]).toContain(lesson.bindings.M);
			expect(lesson.lehrplan.startsWith("M10 · NT ")).toBe(true);
		}
	});
});

describe("curriculum coverage", () => {
	it("maps every Kompetenzerwartung to a lesson and every lesson to one", () => {
		expect(coverage.rows).toHaveLength(38);
		expect(new Set(coverage.rows.map((row) => row.id)).size).toBe(38);
		for (const row of coverage.rows) {
			expect(row.track).toBe("M");
			expect(coverage.scope.sections).toContain(row.lb);
			expect(["implemented", "supported"]).toContain(row.status);
			expect(row.evidence.length).toBeGreaterThan(30);
			expect(row.lessons.length).toBeGreaterThan(0);
			for (const id of row.lessons) expect(ALL_LESSONS.find((entry) => entry.id === id), id).toBeDefined();
			// At least one mapped lesson belongs to the row's own section.
			const label = row.lb.includes(".") ? row.lb : "LB " + row.lb;
			expect(row.lessons.some((id) => ALL_LESSONS.find((lesson) => lesson.id === id)?.lehrplan.includes("NT " + label)), row.id).toBe(true);
		}
		for (const lesson of ALL_LESSONS) expect(coverage.rows.some((row) => row.lessons.includes(lesson.id)), lesson.id).toBe(true);
	});

	it("covers every section of Natur und Technik 10", () => {
		expect(coverage.scope.sections).toEqual(["1", "2", "3.1", "3.2", "3.3", "3.4", "4.1", "4.2", "4.3"]);
		expect(coverage.scope.not_covered).toEqual([]);
		expect(coverage.scope.sections.map((section) => coverage.rows.filter((row) => row.lb === section).length)).toEqual([6, 6, 3, 3, 3, 4, 4, 5, 4]);
		expect(coverage.curriculum_sha256.M).toMatch(/^[0-9a-f]{64}$/);
		expect(Object.keys(coverage.curriculum)).toEqual(["M"]);
	});
});

describe("ZAM cell", () => {
	it("starts public at version 0.0 without history transfers", () => {
		expect(publication).toEqual({ schema: 1, status: "ready", version: "0.0" });
		expect(cell.tile_id).toBe(ZAM_CELL_ID);
		expect(cell).not.toHaveProperty("retired_items");
		expect(cell).not.toHaveProperty("replaces");
		expect(cell.sources.map((source) => source.uri)).toEqual([coverage.curriculum.M]);
	});

	it("keeps one atom per lesson with three cards that cite it", () => {
		expect(cell.atoms.map((atom) => atom.slug)).toEqual(ALL_LESSONS.map((lesson) => lesson.id));
		const ids = new Set<string>();
		for (const [i, atom] of cell.atoms.entries()) {
			const lesson = ALL_LESSONS[i];
			expect(atom.id).toMatch(ulid);
			expect(ids.has(atom.id)).toBe(false);
			expect(atom.atom_uri).toBe("urn:zam:atom:" + atom.id);
			expect(atom.prerequisites.every(({ atom_id, type }) => type === "soft" && ids.has(atom_id))).toBe(true);
			ids.add(atom.id);
			expect(atom.title).toBe(lesson.title);
			expect(atom.source_link).toBe(lessonLink(lesson.id));
			expect(parseTrainingDeepLink(new URL(atom.source_link).hash).lessonId).toBe(lesson.id);
			const bindings = atom.curricula.filter((binding) => binding.provider === "lehrplanplus-bayern");
			expect(bindings).toHaveLength(1);
			expect(bindings[0]).toMatchObject({ school_type: "mittelschule", grade: 10, subject: "nt", track: "M", topic_code: "lb" + lesson.bindings.M });
			expect(atom.curricula.find((binding) => binding.provider === "zam-academy")?.topic_code).toBe("stage" + STAGES.find((stage) => stage.id === lesson.stageId)!.stageNumber);
			expect(atom.practice_items).toHaveLength(3);
			for (const item of atom.practice_items) {
				expect(item.id).toMatch(ulid);
				expect(ids.has(item.id)).toBe(false);
				ids.add(item.id);
				expect(item.slug.startsWith(lesson.id + "-")).toBe(true);
				expect(item.source_link).toBe(atom.source_link);
				expect(item).not.toHaveProperty("replaces");
				expect(item.question.length).toBeGreaterThan(10);
				if (item.tier === "tier1_fast") {
					const check = item.fast_check!;
					expect(check.options).toHaveLength(2);
					expect(check.correct_index).toBe(0);
					expect(check.options[0]).toBe(item.concept);
					expect(check.options[1]).not.toBe(check.options[0]);
				} else {
					expect(item.tier).toBe("tier2_synthesis");
					expect(item.sample_solution!.length).toBeGreaterThan(40);
				}
			}
		}
		expect(ids.size).toBe(38 + 114);
	});

	it("writes German card text with decimal commas and the real minus sign", () => {
		const text = JSON.stringify(cell.atoms.flatMap((atom) => atom.practice_items.map((item) => [item.question, item.concept, item.sample_solution ?? "", item.fast_check?.options ?? []])));
		expect(text).not.toMatch(/\d\.\d/);
		expect(text).not.toMatch(/(^|[\s(])-\d/);
	});
});

describe("chemistry models", () => {
	it("fills the shells of the first 36 elements and orders them in periods and groups", () => {
		for (const element of ELEMENTS) expect(element.shells.reduce((sum, n) => sum + n, 0)).toBe(element.z);
		expect(ELEMENTS).toHaveLength(36);
		expect(period(19)).toBe(4);
		expect(valence(17)).toBe(7);
		expect(groupLabel(9)).toBe("Hauptgruppe VII");
		expect(groupLabel(18)).toBe("Hauptgruppe VIII");
		expect(groupLabel(21)).toBe("Nebengruppe (Gruppe 3)");
		expect(groupLabel(31)).toBe("Hauptgruppe III");
	});

	it("balances the charges of the salts", () => {
		const salt = (m: string, n: string) => [METALS.find((x) => x.symbol === m)!, NONMETALS.find((x) => x.symbol === n)!] as const;
		expect(saltFormula(...salt("Na", "Cl"))).toBe("NaCl");
		expect(saltFormula(...salt("Mg", "Cl"))).toBe("MgCl₂");
		expect(saltFormula(...salt("Al", "O"))).toBe("Al₂O₃");
		expect(electronsMoved(...salt("Al", "O"))).toBe(6);
		expect(saltName(...salt("Fe", "O"))).toBe("Eisen(III)oxid");
		expect(saltFormula(...salt("Fe", "O"))).toBe("Fe₂O₃");
		expect(metalTest(0, 1).good).toBe(true);
		expect(metalTest(3, 2).good).toBe(false);
	});

	it("classifies bonds by the electronegativity difference", () => {
		expect(deltaEN("H", "O")).toBe(1.2);
		expect(bondType("H", "O")).toBe("polare Elektronenpaarbindung");
		expect(bondType("H", "H")).toBe("unpolare Elektronenpaarbindung");
		expect(bondType("C", "H")).toBe("unpolare Elektronenpaarbindung");
		expect(bondType("Na", "Cl")).toBe("Ionenbindung");
		expect(bondType("Na", "H")).toBe("Ionenbindung");
		expect(isRuleException("Na", "H")).toBe(true);
		expect(isRuleException("Na", "Cl")).toBe(false);
	});

	it("cracks alkanes into an alkane and an alkene and links polymers", () => {
		expect(alkaneFormula(16)).toBe("C₁₆H₃₄");
		expect(alkeneFormula(3)).toBe("C₃H₆");
		expect(alkanolFormula(2)).toBe("C₂H₅OH");
		expect(crack(9, 7)).toEqual({ valid: true, alkane: 7, alkene: 2 });
		expect(crack(10, 9).valid).toBe(false);
		expect(stateAt20(0, 4)).toBe("gasförmig");
		expect(stateAt20(0, 5)).toBe("flüssig");
		expect(stateAt20(1, 1)).toBe("flüssig");
		expect(waterSolubility(1, 2)).toBe("gut löslich");
		expect(waterSolubility(1, 8)).toBe("kaum löslich");
		expect(waterReleased(0, 10)).toBe(0);
		expect(waterReleased(2, 6)).toBe(5);
		expect(recyclingRating(1, 1).rating).toBe(2);
		expect(recyclingRating(3, 1).rating).toBe(0);
		expect(recyclingRating(0, 1).rating).toBe(-1);
		expect([0, 2, 4, 6].map(fatRemoved)).toEqual([0, 50, 100, 100]);
	});
});

describe("biology models", () => {
	it("models the synapse, conduction and Parkinson's disease", () => {
		expect(synapse(25, 0)).toMatchObject({ released: 50, bound: 50 });
		expect(synapse(25, 1).bound).toBe(0);
		expect(synapse(25, 2).released).toBe(0);
		expect(synapse(25, 3).bound).toBe(100);
		expect(conductionTime(1, 100)).toBe(10);
		expect(dopamine(80, false)).toBe(20);
		expect(hasSymptoms(80, false)).toBe(true);
		expect(dopamine(80, true)).toBe(50);
		expect(hasSymptoms(80, true)).toBe(false);
	});

	it("brings blood sugar back without diabetes and lowers stress with sport, breaks and sleep", () => {
		expect(bloodSugar(0, 0, 60)).toBe(85);
		expect(bloodSugar(0, 2, 30)).toBeCloseTo(150, 6);
		expect(bloodSugar(0, 2, 180)).toBeLessThan(100);
		expect(bloodSugar(1, 2, 120)).toBeGreaterThan(bloodSugar(0, 2, 120));
		expect(stressLoad(true, true, 8)).toBe(30);
		expect(stressLoad(false, false, 5)).toBe(100);
	});

	it("selects dark moths on dark bark and lists the hominins of a time", () => {
		expect(darkShare(true, true, 0)).toBeCloseTo(0.05, 6);
		expect(darkShare(true, true, 20)).toBeGreaterThan(darkShare(true, true, 10));
		expect(darkShare(false, true, 20)).toBeLessThan(0.05);
		expect(darkShare(true, false, 20)).toBe(0);
		expect(aliveAt(1.8).map((h) => h.name)).toContain("Homo erectus");
		expect(aliveAt(0).map((h) => h.name)).toEqual(["Homo sapiens"]);
	});

	it("follows the pairing rule and the genetic code", () => {
		expect(combinations(23)).toBe(8388608);
		expect(copyStrand(8, false)).toBe("TACGGCAT");
		expect(copyStrand(8, true)).toBe("TATGGCAT");
		expect(translate(mrnaOf(0, false))).toEqual(["Met", "Phe", "Gly"]);
		expect(translate(mrnaOf(0, true))).toEqual(["Met", "Val", "Gly"]);
	});
});

describe("physics models", () => {
	it("converts, switches and transfers digital data", () => {
		expect(toBinary(13)).toBe("1101");
		expect(levels(3)).toBe(8);
		expect([0, 1].flatMap((a) => [0, 1].map((b) => gateOutput(0, a, b)))).toEqual([0, 0, 0, 1]);
		expect([0, 1].flatMap((a) => [0, 1].map((b) => gateOutput(1, a, b)))).toEqual([0, 1, 1, 1]);
		expect(gateOutput(2, 1, 0)).toBe(0);
		expect(transferTime(100, 100)).toBe(8);
	});

	it("computes motions and quadruples the braking distance at twice the speed", () => {
		expect(acceleratedPath(2, 4)).toBe(16);
		expect(meanSpeed(1, 1, 3)).toBeCloseTo(1.2, 9);
		const city = stopping(50, 0, 1);
		expect(city.reaction).toBeCloseTo(13.89, 2);
		expect(city.braking).toBeCloseTo(12.29, 2);
		expect(stopping(100, 0, 1).braking).toBeCloseTo(4 * city.braking, 9);
	});
});

describe("feedback", () => {
	it("gives a targeted hint for typical slips", () => {
		const lesson = ALL_LESSONS.find((entry) => entry.id === "cracken-alkene")!;
		const task = lesson.exercises.find((e) => e.id === "crack-gleichung")!.make(createRng(3), 1);
		const field = task.fields[0];
		if (field.kind !== "number") throw new Error("expected a number task");
		const slip = field.slips![0];
		expect(wrongAnswerHint(task, checkTask(task, [fmt(slip.value, 3)]))).toBe(slip.hint);
	});

	it("writes negative readouts with the real minus sign", () => {
		expect(fmt(-8, 0)).toBe("−8");
	});
});

describe("review fixes", () => {
	it("gives 6 billion base pairs for a body cell and 3 billion only for one chromosome set", () => {
		const lesson = ALL_LESSONS.find((l) => l.id === "dna")!;
		const generator = lesson.exercises.find((e) => e.id === "basen")!;
		const prompts = new Set<string>();
		for (let seed = 1; seed <= 60; seed++) prompts.add(generator.make(createRng(seed), 2).prompt);
		for (const prompt of prompts) {
			if (prompt.includes("Körperzelle")) expect(prompt).toContain("6 Milliarden");
			if (prompt.includes("3 Milliarden")) expect(prompt).toContain("einfachen Chromosomensatz");
		}
		expect([...prompts].some((p) => p.includes("Körperzelle"))).toBe(true);
	});

	it("labels B, Si, Ge and As as semimetals", () => {
		expect(["B", "Si", "Ge", "As"].map((s) => elementKind(ELEMENTS.find((e) => e.symbol === s)!))).toEqual(Array(4).fill("Halbmetall"));
		expect(elementKind(element(17))).toBe("Nichtmetall");
		expect(elementKind(element(26))).toBe("Metall");
	});

	it("names the limit of the species concept where Neanderthals had shared offspring", () => {
		const lesson = ALL_LESSONS.find((l) => l.id === "stammesgeschichte-mensch")!;
		expect(lesson.explanationHtml).toContain("Grenze des Artbegriffs");
	});
});
