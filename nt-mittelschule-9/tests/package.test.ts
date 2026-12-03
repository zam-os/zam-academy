import { describe, expect, it } from "vitest";
import cell from "../cell.json";
import coverage from "../coverage.json";
import publication from "../publication.json";
import { ALL_LESSONS, STAGES, continuationLesson, lessonsForTrack, nextLesson, previousLesson } from "../src/curriculum";
import { checkTask, wrongAnswerHint } from "../src/exercises/checker";
import { fmt } from "../src/exercises/format";
import { createRng } from "../src/exercises/rng";
import { MITOSIS_PHASES, cross, haemophiliaRisk, mitosisCounts, mutate, retention, rulerTime } from "../src/lab/biology";
import {
	alcoholGrams,
	alkaneFormula,
	alkanolFormula,
	alkeneFormula,
	biogasRate,
	bloodAlcohol,
	bloodSugar,
	fractionAt,
	methaneBurn,
	testResult,
	yeastGas,
} from "../src/lab/chemistry";
import { alarmOn, baseVoltage, c14Age, countRate, daughter, energyMix, fissions, ldr, nucleiLeft, ntc, reactor, realDaughter, solarPower, transmitted } from "../src/lab/physics";
import { ZAM_CELL_ID, lessonLink, parseTrainingDeepLink } from "../src/zam/zam-link";

/** Lessons of the Regelklasse path (R9), in order; all but "zellen" are shared with the M-Zug. */
const regel = [
	"messreihe",
	"gefahrstoffe",
	"forschung-bewerten",
	"rohstoffe",
	"kohlenstoffkreislauf",
	"erdoel",
	"methan",
	"alkane",
	"kunststoffe",
	"recycling",
	"ethanol",
	"alkohol-koerper",
	"kohlenhydrate",
	"zucker-ernaehrung",
	"zellen",
	"geschlecht",
	"erbinformation",
	"mutation",
	"erbkrankheit",
	"auslesezuechtung",
	"gentechnik",
	"humangenetik",
	"radioaktivitaet",
	"strahlungsarten",
	"halbwertszeit",
	"strahlung-nutzen",
	"kernspaltung",
	"kernenergie-bewerten",
	"primaerenergie",
	"regenerative-energien",
	"nervensystem",
	"gedaechtnis",
	"nervenschutz",
	"mikrofon-lautsprecher",
	"sensoren",
	"bauteile",
];
/** Lessons only the M-Zug (M9) takes. */
const mOnly = [
	"methan-formelgleichung",
	"isoalkane",
	"alkene",
	"polyethylen",
	"alkanole",
	"zellatmung",
	"mitose",
	"mendel",
	"zerfallsgleichungen",
	"reflexe",
	"vegetatives-nervensystem",
	"schaltung-entwerfen",
];
const ulid = /^[0-7][0-9A-HJKMNP-TV-Z]{25}$/;

describe("learning paths", () => {
	it("pins the lesson ids: 36 for the Regelklasse, 47 for the M-Zug", () => {
		expect(lessonsForTrack("R").map((lesson) => lesson.id)).toEqual(regel);
		expect(lessonsForTrack("M").filter((lesson) => lesson.tracks.length === 1).map((lesson) => lesson.id)).toEqual(mOnly);
		expect(ALL_LESSONS.filter((lesson) => lesson.tracks.length === 1 && lesson.tracks[0] === "R").map((lesson) => lesson.id)).toEqual(["zellen"]);
		expect(lessonsForTrack("M")).toHaveLength(47);
		expect(ALL_LESSONS).toHaveLength(48);
		expect(STAGES.map((stage) => stage.id)).toEqual(["arbeiten", "rohstoffe", "kohlenwasserstoffe", "kunststoffe", "alkohole-kohlenhydrate", "zellen", "genetik", "radioaktivitaet", "kernenergie", "energiewende", "nervensystem", "kommunikation"]);
		expect(STAGES.map((stage) => stage.stageNumber)).toEqual(STAGES.map((_stage, i) => i + 1));
	});

	it("steps over the lessons of the other track", () => {
		expect(nextLesson("methan", "R")?.id).toBe("alkane");
		expect(nextLesson("methan", "M")?.id).toBe("methan-formelgleichung");
		expect(nextLesson("zucker-ernaehrung", "R")?.id).toBe("zellen");
		expect(nextLesson("zucker-ernaehrung", "M")?.id).toBe("zellatmung");
		expect(previousLesson("geschlecht", "R")?.id).toBe("zellen");
		expect(previousLesson("geschlecht", "M")?.id).toBe("mitose");
		expect(continuationLesson("mitose", "R").id).toBe("messreihe");
	});

	it("names the Lernbereich of every lesson", () => {
		for (const lesson of ALL_LESSONS) {
			for (const track of lesson.tracks) expect([1, 2, 3, 4]).toContain(lesson.bindings[track]);
			expect(lesson.lehrplan.startsWith(lesson.tracks.length === 2 ? "R9 und M9" : lesson.tracks[0] + "9")).toBe(true);
		}
	});
});

describe("curriculum coverage", () => {
	it("maps every covered Kompetenzerwartung to a lesson of its track and every lesson to one", () => {
		expect(coverage.rows.filter((row) => row.track === "R")).toHaveLength(43);
		expect(coverage.rows.filter((row) => row.track === "M")).toHaveLength(52);
		expect(new Set(coverage.rows.map((row) => row.id)).size).toBe(95);
		for (const row of coverage.rows) {
			expect(coverage.scope.sections).toContain(row.lb);
			expect(["implemented", "supported"]).toContain(row.status);
			expect(row.evidence.length).toBeGreaterThan(30);
			expect(row.lessons.length).toBeGreaterThan(0);
			for (const id of row.lessons) {
				const lesson = ALL_LESSONS.find((entry) => entry.id === id);
				expect(lesson, id).toBeDefined();
				expect(lesson?.tracks).toContain(row.track);
			}
			// At least one mapped lesson belongs to the row's own section.
			const label = row.lb === "1" ? "LB 1" : row.lb;
			expect(row.lessons.some((id) => ALL_LESSONS.find((lesson) => lesson.id === id)?.lehrplan.includes("NT " + label))).toBe(true);
		}
		for (const lesson of ALL_LESSONS) {
			for (const track of lesson.tracks) {
				expect(coverage.rows.some((row) => row.track === track && row.lessons.includes(lesson.id)), `${lesson.id} (${track})`).toBe(true);
			}
		}
	});

	it("covers every section of Natur und Technik 9", () => {
		expect(coverage.scope.sections).toEqual(["1", "2.1", "2.2", "2.3", "2.4", "3.1", "3.2", "4.1", "4.2", "4.3", "4.4", "4.5"]);
		expect(coverage.scope.not_covered).toEqual([]);
		for (const section of coverage.scope.sections) {
			for (const track of ["R", "M"]) expect(coverage.rows.some((row) => row.lb === section && row.track === track), section + track).toBe(true);
		}
		expect(coverage.curriculum_sha256.R).toMatch(/^[0-9a-f]{64}$/);
		expect(coverage.curriculum_sha256.M).toMatch(/^[0-9a-f]{64}$/);
	});
});

describe("ZAM cell", () => {
	it("starts public at version 0.0 without history transfers", () => {
		expect(publication).toEqual({ schema: 1, status: "ready", version: "0.0" });
		expect(cell.tile_id).toBe(ZAM_CELL_ID);
		expect(cell).not.toHaveProperty("retired_items");
		expect(cell).not.toHaveProperty("replaces");
		expect(cell.sources.map((source) => source.uri)).toEqual([coverage.curriculum.R, coverage.curriculum.M]);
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
			expect(bindings.map((binding) => binding.track)).toEqual(lesson.tracks);
			for (const binding of bindings) {
				expect(binding).toMatchObject({ school_type: "mittelschule", grade: 9, subject: "nt", topic_code: "lb" + lesson.bindings[binding.track as "M" | "R"] });
			}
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
					expect(JSON.stringify(check.options[0])).toBe(JSON.stringify("concept_segments" in item ? item.concept_segments : item.concept));
					expect(JSON.stringify(check.options[1])).not.toBe(JSON.stringify(check.options[0]));
				} else {
					expect(item.tier).toBe("tier2_synthesis");
					expect(item.sample_solution!.length).toBeGreaterThan(40);
				}
			}
		}
		expect(ids.size).toBe(48 + 144);
	});

	it("writes German card text with decimal commas", () => {
		const text = JSON.stringify(cell.atoms.flatMap((atom) => atom.practice_items.map((item) => [item.question, "concept" in item ? item.concept : "", item.sample_solution ?? ""])));
		expect(text).not.toMatch(/\d\.\d/);
		expect(text).not.toMatch(/(^|\s)-\d/);
	});
});

describe("chemistry models", () => {
	it("writes the formulas of the homologous series and balances the methane flame", () => {
		expect(alkaneFormula(1)).toBe("CH₄");
		expect(alkaneFormula(8)).toBe("C₈H₁₈");
		expect(alkeneFormula(2)).toBe("C₂H₄");
		expect(alkanolFormula(2)).toBe("C₂H₅OH");
		expect(methaneBurn(1, 2)).toEqual({ burnt: 1, co2: 1, water: 2, leftMethane: 0, leftOxygen: 0 });
		expect(methaneBurn(2, 3)).toEqual({ burnt: 1, co2: 1, water: 2, leftMethane: 1, leftOxygen: 1 });
	});

	it("sorts the crude-oil fractions by temperature and stops biogas with air", () => {
		expect([20, 100, 200, 300, 400].map(fractionAt)).toEqual([0, 1, 2, 3, 4]);
		for (let s = 0; s < 3; s++) {
			expect(biogasRate(s, 38, 1)).toBe(0);
			for (let t = 10; t <= 60; t += 2) expect(biogasRate(s, t, 0)).toBeLessThanOrEqual(biogasRate(s, 38, 0));
		}
		expect(yeastGas(5, 0)).toBe(20);
		expect(yeastGas(5, 1)).toBeLessThan(yeastGas(5, 0));
	});

	it("matches the worked examples for alcohol, sugar and the starch test", () => {
		expect(alcoholGrams(0, 1)).toBeCloseTo(20, 6);
		expect(bloodAlcohol(alcoholGrams(0, 2), 50, 0.7, 0)).toBeCloseTo(1.14, 2);
		expect(bloodAlcohol(alcoholGrams(0, 2), 50, 0.7, 20)).toBe(0);
		expect(bloodSugar(0, 30)).toBe(150);
		expect(bloodSugar(0, 120)).toBeLessThan(90);
		expect(bloodSugar(2, 120)).toBeGreaterThan(bloodSugar(0, 120));
		expect(testResult(3, 0).positive).toBe(true);
		expect(testResult(2, 1).positive).toBe(false);
	});
});

describe("biology models", () => {
	it("crosses like Mendel and passes haemophilia only to sons", () => {
		expect(cross(1, 1)).toEqual([1, 2, 1]);
		expect(cross(0, 2)).toEqual([0, 4, 0]);
		expect(haemophiliaRisk(1, 0)).toBe(50);
		expect(haemophiliaRisk(1, 1)).toBe(0);
		expect(haemophiliaRisk(0, 0)).toBe(0);
	});

	it("shifts the reading frame on insertion and deletion, not on substitution", () => {
		expect(mutate(0, 4).changed).toBe(0);
		for (let pos = 1; pos <= 7; pos++) {
			expect(mutate(1, pos).changed).toBe(1);
			expect(mutate(2, pos).changed).toBe(8 - pos);
			expect(mutate(3, pos).changed).toBe(8 - pos);
		}
	});

	it("ends mitosis with two cells and keeps spaced repetition ahead", () => {
		expect(mitosisCounts(0).cells).toBe(1);
		// The interphase text ends with doubled chromosomes; the readout must say the same.
		expect(MITOSIS_PHASES[0].text).toContain("zwei gleichen Chromatiden");
		expect(mitosisCounts(0).chromatids).toBe(2);
		expect(mitosisCounts(3).chromatids).toBe(1);
		expect(mitosisCounts(5).cells).toBe(2);
		expect(retention(0, 4, 1, 0)).toBe(0);
		expect(retention(1, 4, 1, 30)).toBeGreaterThan(retention(1, 4, 0, 30));
		expect(rulerTime(15)).toBeCloseTo(0.175, 3);
	});
});

describe("physics models", () => {
	it("follows the decay rules and the half-life", () => {
		expect(daughter(1, 1, 0)).toEqual({ a: 222, z: 86, symbol: "Rn", right: true });
		expect(daughter(4, 0, 3)).toEqual({ a: 14, z: 7, symbol: "N", right: true });
		expect(daughter(4, 1, 0).right).toBe(false);
		expect(realDaughter(2)).toBe("Th‑234");
		expect(nucleiLeft(3)).toBe(125);
		expect(c14Age(50)).toBeCloseTo(5730, 6);
		expect(c14Age(25)).toBeCloseTo(11460, 6);
		expect(transmitted(0, 1)).toBe(0);
		expect(transmitted(2, 3)).toBeGreaterThan(0);
		expect(countRate(0, 30)).toBe(20);
		expect(countRate(3, 2)).toBeGreaterThan(countRate(3, 30));
	});

	it("keeps the chain reaction and the reactor consistent", () => {
		expect(fissions(1, 10)).toBe(1);
		expect(fissions(2, 10)).toBe(1024);
		expect(fissions(0, 2)).toBe(0.25);
		expect(reactor(100, 1).power).toBe(0);
		expect(reactor(50, 0).danger).toBe(true);
		expect(energyMix(25, 10, 15)).toEqual({ oilGas: 50, co2: 60, valid: true });
		expect(energyMix(40, 30, 80).valid).toBe(false);
		expect(solarPower(0, 13)).toBe(60);
		expect(solarPower(2, 22)).toBe(0);
	});

	it("switches the twilight alarm at 0,7 V", () => {
		expect(ldr(0)).toBe(1000);
		expect(ntc(25)).toBe(10);
		expect(baseVoltage(20, 500)).toBeCloseTo(0.78, 2);
		expect(alarmOn(20, 500)).toBe(true);
		expect(baseVoltage(100, 500)).toBeCloseTo(0.17, 2);
		expect(alarmOn(100, 500)).toBe(false);
	});
});

describe("subject wording", () => {
	it("avoids the errors found in review", () => {
		const tasks = ALL_LESSONS.flatMap((lesson) =>
			lesson.exercises.flatMap((generator) =>
				[1, 2].flatMap((level) => Array.from({ length: 40 }, (_s, seed) => JSON.stringify(generator.make(createRng(seed + 1), level as 1 | 2)))),
			),
		);
		const text = ALL_LESSONS.map((lesson) => JSON.stringify({ ...lesson, exercises: undefined, lab: { ...lesson.lab, goals: lesson.lab.goals.map((g) => g.text) } }))
			.concat(tasks)
			.join(" ");
		expect(text).not.toMatch(/monooxid/i); // Kohlenstoffmonoxid
		expect(text).not.toMatch(/Zungenroll|Ohrläppchen/); // no reliable single-gene traits
		// The Gendiagnostikgesetz binds genetic prenatal tests, not every ultrasound scan.
		const prenatal = ALL_LESSONS.find((lesson) => lesson.id === "humangenetik")!;
		expect(prenatal.explanationHtml).not.toContain("nur zu medizinischen Zwecken erlaubt und immer mit Beratung verbunden");
		expect(prenatal.explanationHtml).toContain("Vorgeburtliche genetische Untersuchungen sind nur zu medizinischen Zwecken erlaubt");
	});
});

describe("feedback", () => {
	it("gives a targeted hint for typical slips", () => {
		const lesson = ALL_LESSONS.find((entry) => entry.id === "zucker-ernaehrung")!;
		const task = lesson.exercises.find((e) => e.id === "zuckerwuerfel")!.make(createRng(3), 1);
		const field = task.fields[0];
		if (field.kind !== "number") throw new Error("expected a number task");
		const slip = field.slips![0];
		expect(wrongAnswerHint(task, checkTask(task, [fmt(slip.value, 3)]))).toBe(slip.hint);
	});

	it("writes negative readouts with the real minus sign", () => {
		expect(fmt(-8, 0)).toBe("−8");
	});
});
