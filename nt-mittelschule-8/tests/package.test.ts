import { describe, expect, it } from "vitest";
import cell from "../cell.json";
import coverage from "../coverage.json";
import publication from "../publication.json";
import { ALL_LESSONS, STAGES, continuationLesson, lessonsForTrack, nextLesson, previousLesson } from "../src/curriculum";
import { checkTask, wrongAnswerHint } from "../src/exercises/checker";
import { fmt } from "../src/exercises/format";
import { createRng } from "../src/exercises/rng";
import {
	DIRECTIONS,
	EFFICIENCIES,
	barFieldAngle,
	bounceHeight,
	clipsHeld,
	coilStrength,
	differences,
	energyLeft,
	generatorPeak,
	inductionVoltage,
	levelAtEar,
	lineCurrent,
	lineLossShare,
	lorentzDirection,
	magnetEffect,
	meterReading,
	motorTorque,
	needleNearWire,
	pistonPosition,
	relayLoadOn,
	strokeAt,
	stringFrequency,
	swingSide,
	transformerCurrent,
	transformerVoltage,
} from "../src/lab/physics";
import { antibodies, cyclePhase, pathogensInBody, pregnancyStage, remainingShare, yoghurtPh } from "../src/lab/biology";
import {
	ENERGY_REACTIONS,
	balanceReading,
	catalystRuns,
	energyAt,
	hasNobleGasShell,
	indicatorColour,
	ionicBalance,
	isExothermic,
	octetStep,
	particle,
	precipitate,
	saltReaction,
	shellsOf,
	titrationPh,
} from "../src/lab/chemistry";
import { ZAM_CELL_ID, lessonLink, parseTrainingDeepLink } from "../src/zam/zam-link";

const shared = [
	"hypothesen",
	"bewerten",
	"dauermagnete",
	"magnetfeld",
	"leiterfeld",
	"elektromagnet",
	"elektromagnet-alltag",
	"leiterschaukel",
	"elektromotor",
	"motoren-alltag",
	"induktion",
	"wechselspannung",
	"generator",
	"transformator",
	"energieformen",
	"energieumwandlung",
	"viertaktmotor",
	"leistung",
	"energiemessung",
	"energiesparen",
	"kraftwerke",
	"wirkungsgrad",
	"hochspannung",
	"reaktionsenergie",
	"katalysator",
	"destruenten",
	"lebensmittel-mikroben",
	"infektionen",
	"immunabwehr",
	"schutz-impfung",
	"hiv",
	"sucht-entstehung",
	"suchtmittel",
	"verhaltenssucht",
	"hilfe",
	"zyklus",
	"schwangerschaft",
	"schwangerschaft-schutz",
	"verhuetung",
	"sti-schutz",
	"schall",
	"ohr",
	"tonhoehe",
	"gehoerschutz",
	"atom-ion",
	"edelgasregel",
	"ionenbindung",
	"reaktion-erkennen",
	"dalton-modell",
	"gefahrstoffe",
	"ph-wert",
	"saeuren-herstellen",
	"saeuren-alltag",
	"neutralisation",
	"flammenfaerbung",
	"salze-alltag",
];
const mOnly = [
	"relais",
	"dreifingerregel",
	"amplitude-periode",
	"motor-generator",
	"trafo-stromstaerke",
	"elektrische-energie",
	"kraftwerke-vergleichen",
	"umkehrbarkeit",
	"zellen-vergleichen",
	"spezifische-abwehr",
	"lautstaerke",
	"valenzstriche",
	"salz-formelgleichung",
	"massenerhaltung",
	"protonen",
	"salzbildung",
	"ionennachweis",
];
const ulid = /^[0-7][0-9A-HJKMNP-TV-Z]{25}$/;

describe("learning paths", () => {
	it("pins the lesson ids: 56 for the Regelklasse, 17 more for the M-Zug", () => {
		expect(lessonsForTrack("R").map((lesson) => lesson.id)).toEqual(shared);
		expect(lessonsForTrack("M").filter((lesson) => lesson.tracks.length === 1).map((lesson) => lesson.id)).toEqual(mOnly);
		expect(lessonsForTrack("M")).toHaveLength(73);
		expect(STAGES.map((stage) => stage.id)).toEqual(["arbeiten", "magnetismus", "induktion", "energie", "kraftwerke", "reaktionsenergie", "mikroorganismen", "infektionen", "sucht", "entwicklung", "schall", "materie", "reaktionen", "saeuren", "salze"]);
		expect(STAGES.map((stage) => stage.stageNumber)).toEqual(STAGES.map((_stage, i) => i + 1));
	});

	it("steps over M-only lessons in the Regelklasse path", () => {
		expect(nextLesson("elektromagnet-alltag", "R")?.id).toBe("leiterschaukel");
		expect(nextLesson("elektromagnet-alltag", "M")?.id).toBe("relais");
		expect(previousLesson("generator", "R")?.id).toBe("wechselspannung");
		expect(previousLesson("generator", "M")?.id).toBe("amplitude-periode");
		expect(continuationLesson("relais", "R").id).toBe("hypothesen");
	});

	it("names the Lernbereich of every lesson", () => {
		for (const lesson of ALL_LESSONS) {
			for (const track of lesson.tracks) expect([1, 2, 3, 4]).toContain(lesson.bindings[track]);
			expect(lesson.lehrplan.startsWith(lesson.tracks.length === 2 ? "R8 und M8" : "M8")).toBe(true);
		}
	});
});

describe("curriculum coverage", () => {
	it("maps every covered Kompetenzerwartung to a lesson of its track and every lesson to one", () => {
		expect(coverage.rows.filter((row) => row.track === "R")).toHaveLength(58);
		expect(coverage.rows.filter((row) => row.track === "M")).toHaveLength(63);
		expect(new Set(coverage.rows.map((row) => row.id)).size).toBe(121);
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

	it("covers every section of Natur und Technik 8", () => {
		expect(coverage.scope.sections).toEqual(["1", "2.1", "2.2", "2.3", "2.4", "2.5", "3.1", "3.2", "3.3", "3.4", "3.5", "4.1", "4.2", "4.3", "4.4"]);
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
				expect(binding).toMatchObject({ school_type: "mittelschule", grade: 8, subject: "nt", topic_code: "lb" + lesson.bindings[binding.track as "M" | "R"] });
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
		expect(ids.size).toBe(73 + 219);
	});

	it("writes German card text with decimal commas", () => {
		const text = JSON.stringify(cell.atoms.flatMap((atom) => atom.practice_items.map((item) => [item.question, "concept" in item ? item.concept : "", item.sample_solution ?? ""])));
		expect(text).not.toMatch(/\d\.\d/);
		expect(text).not.toMatch(/(^|\s)-\d/);
	});
});

describe("physics models", () => {
	it("follows the right-hand rule: thumb current, index finger field, middle finger force", () => {
		const name = (n: string) => DIRECTIONS.findIndex((d) => d.name === n);
		expect(lorentzDirection(name("in die Zeichenebene hinein"), name("nach unten"))).toBe("nach links");
		expect(lorentzDirection(name("nach rechts"), name("nach oben"))).toBe("aus der Zeichenebene heraus");
		expect(lorentzDirection(name("nach rechts"), name("nach rechts"))).toBe("keine Kraft");
		expect(swingSide(1, 0)).toBe(-1);
		expect(swingSide(2, 0)).toBe(1);
		expect(swingSide(2, 1)).toBe(-1);
		expect(swingSide(0, 1)).toBe(0);
	});

	it("points the compass along the field of a bar magnet and around a wire", () => {
		expect(barFieldAngle(0)).toBeCloseTo(0);
		expect(barFieldAngle(180)).toBeCloseTo(0);
		expect(barFieldAngle(90)).toBeCloseTo(180);
		expect(needleNearWire(0, 5, 45)).toBeCloseTo(90);
		expect(needleNearWire(1, 1, 90)).toBeLessThan(90);
		expect(needleNearWire(2, 1, 90)).toBeGreaterThan(90);
		expect(magnetEffect(0, 0)).toBe(1);
		expect(magnetEffect(2, 0)).toBe(0);
		expect(magnetEffect(5, 1)).toBe(-1);
	});

	it("keeps the electromagnet and induction models proportional", () => {
		expect(coilStrength(200, 1, 0)).toBe(2);
		expect(coilStrength(400, 1, 0)).toBe(4);
		expect(coilStrength(200, 1, 1)).toBe(16);
		expect(clipsHeld(144)).toBe(40);
		expect(inductionVoltage(0, 5, 1200, 2)).toBe(0);
		expect(inductionVoltage(1, 1, 200, 1)).toBe(2);
		expect(inductionVoltage(2, 2, 400, 1)).toBe(-8);
		expect(generatorPeak(40, 0)).toBeCloseTo(12);
	});

	it("turns the motor on with a commutator and brakes without one", () => {
		expect(motorTorque(0, 1)).toBe(0);
		expect(motorTorque(180, 0)).toBe(0);
		expect(motorTorque(270, 1)).toBeGreaterThan(0);
		expect(motorTorque(270, 0)).toBeLessThan(0);
		expect(relayLoadOn(1, 0)).toBe(true);
		expect(relayLoadOn(1, 1)).toBe(false);
		expect(relayLoadOn(0, 1)).toBe(true);
	});

	it("transforms voltages and currents only with AC", () => {
		expect(transformerVoltage(230, 1000, 50, true)).toBeCloseTo(11.5);
		expect(transformerVoltage(12, 500, 1000, false)).toBe(0);
		expect(transformerCurrent(1, 1200, 6)).toBe(200);
		expect(transformerCurrent(1, 300, 600)).toBe(0.5);
	});

	it("conserves energy shares and matches the worked examples", () => {
		expect(energyLeft(0.8, 1)).toBeCloseTo(0.8);
		expect(200 * energyLeft(0.8, 3)).toBeCloseTo(102.4);
		expect(200 * energyLeft(0.8, 4)).toBeLessThan(100);
		expect(energyLeft(0.55, 5)).toBeGreaterThan(0.05);
		expect(energyLeft(0.55, 6)).toBeLessThan(0.05);
		expect(bounceHeight(0, 0, 150)).toBe(120);
		expect(differences({ ballA: 0, floorA: 0, hA: 100, ballB: 0, floorB: 1, hB: 100 })).toEqual(["Boden"]);
		expect([0, 179, 180, 359, 360, 539, 540, 720].map(strokeAt)).toEqual([0, 0, 1, 1, 2, 2, 3, 3]);
		expect(pistonPosition(0)).toBeCloseTo(0);
		expect(pistonPosition(180)).toBeCloseTo(1);
		expect(meterReading(25, 24)).toBeCloseTo(0.6);
		expect(EFFICIENCIES.map((e) => e.eta)).toEqual([0.4, 0.6, 0.9]);
	});

	it("loses half the power at 20 kV and about 0,14 % at 380 kV", () => {
		expect(lineLossShare(20)).toBeCloseTo(0.5);
		expect(lineLossShare(110) * 100).toBeCloseTo(1.65, 2);
		expect(lineLossShare(380) * 100).toBeCloseTo(0.14, 2);
		expect(lineCurrent(380)).toBeCloseTo(26.3, 1);
	});

	it("tunes the string to 440 Hz and protects the ear below 85 dB", () => {
		expect(stringFrequency(60, 2)).toBeCloseTo(440);
		expect(stringFrequency(30, 2)).toBeCloseTo(880);
		expect(stringFrequency(90, 1)).toBeLessThan(stringFrequency(90, 2));
		expect(levelAtEar(5, 3)).toBe(80);
		expect(levelAtEar(4, 1)).toBe(80);
	});
});

describe("chemistry models", () => {
	it("draws energy diagrams with the activation energy at the top", () => {
		for (const r of ENERGY_REACTIONS) {
			expect(energyAt(r, 0)).toBeCloseTo(r.start);
			expect(energyAt(r, 5)).toBeCloseTo(r.start + r.activation);
			expect(energyAt(r, 10)).toBeCloseTo(r.end);
		}
		expect(ENERGY_REACTIONS.map(isExothermic)).toEqual([true, true, false, false]);
		expect(catalystRuns(0, 30)).toBe(false);
		expect(catalystRuns(1, 30)).toBe(true);
	});

	it("builds shells, ions and the noble-gas rule like the school model", () => {
		expect(shellsOf(11)).toEqual([2, 8, 1]);
		expect(shellsOf(17)).toEqual([2, 8, 7]);
		expect(shellsOf(19)).toEqual([2, 8, 8, 1]);
		expect(octetStep(11)).toBe(1);
		expect(octetStep(12)).toBe(2);
		expect(octetStep(17)).toBe(-1);
		expect(octetStep(8)).toBe(-2);
		expect(octetStep(18)).toBe(0);
		expect(particle(11, -1)).toMatchObject({ electrons: 10, charge: 1 });
		expect(hasNobleGasShell(particle(17, 1).electrons)).toBe(true);
		expect(ionicBalance(2, 1, 2).balanced).toBe(true);
		expect(ionicBalance(1, 1, 1).balanced).toBe(false);
	});

	it("conserves mass in a closed vessel and neutralises at 10 ml", () => {
		expect(balanceReading(1, 100)).toBe(104);
		expect(balanceReading(0, 100)).toBe(103);
		expect(titrationPh(0)).toBeCloseTo(1);
		expect(titrationPh(10)).toBe(7);
		expect(titrationPh(20)).toBeGreaterThan(12);
		expect(indicatorColour(0, 7).name).toBe("grün");
		expect(indicatorColour(0, 2).name).toBe("rot");
		expect(indicatorColour(0, 13).name).toBe("violett");
		expect(saltReaction(1, 0)).toMatchObject({ salt: "Magnesiumchlorid", side: "Wasserstoff" });
		expect([0, 1, 2, 3].map((s) => precipitate(s, 0))).toEqual([true, false, true, false]);
		expect([0, 1, 2, 3].map((s) => precipitate(s, 1))).toEqual([false, true, false, false]);
	});
});

describe("biology models", () => {
	it("follows the textbook course of microbes, defence, cycle and pregnancy", () => {
		expect(remainingShare(0, 12)).toBe(1);
		expect(remainingShare(1, 12)).toBeLessThan(0.05);
		expect(yoghurtPh(1, 42, 6)).toBeCloseTo(4.5);
		expect(yoghurtPh(1, 60, 12)).toBe(6.6);
		expect(yoghurtPh(0, 42, 12)).toBe(6.6);
		expect(pathogensInBody(0, 1, 3)).toBe(0);
		expect(pathogensInBody(1, 0, 3)).toBeGreaterThan(pathogensInBody(1, 1, 3));
		// Memory cells answer faster than the first contact; passive immunisation protects at once and fades.
		expect(antibodies(1, 7)).toBeGreaterThan(antibodies(0, 7));
		expect(antibodies(3, 0)).toBeGreaterThan(30);
		expect(antibodies(3, 28)).toBeLessThan(30);
		expect(antibodies(2, 28)).toBeGreaterThan(30);
		expect(cyclePhase(1).name).toBe("Menstruation");
		expect(cyclePhase(14).name).toBe("Eisprung");
		expect(pregnancyStage(8).name).toBe("Embryo");
		expect(pregnancyStage(9).name).toBe("Fetus");
		expect(pregnancyStage(38).name).toBe("Geburt");
	});
});

describe("plausible tasks", () => {
	it("keeps the next period inside March and names every red-cabbage colour the lab can show", () => {
		const generator = ALL_LESSONS.find((lesson) => lesson.id === "zyklus")!.exercises.find((e) => e.id === "eisprung")!;
		for (let seed = 1; seed <= 200; seed++) {
			const field = generator.make(createRng(seed), 2).fields[0];
			if (field.kind === "number") expect(field.answer).toBeLessThanOrEqual(31);
		}
		const text = ALL_LESSONS.find((lesson) => lesson.id === "ph-wert")!.explanationHtml;
		const cabbage = text.slice(text.indexOf("Blaukrautsaft"));
		for (let ph = 0; ph <= 14; ph++) expect(cabbage).toContain(indicatorColour(1, ph).name);
	});
});

describe("feedback", () => {
	it("gives a targeted hint for typical slips", () => {
		const lesson = ALL_LESSONS.find((entry) => entry.id === "transformator")!;
		const task = lesson.exercises[0].make(createRng(3), 1);
		const field = task.fields[0];
		if (field.kind !== "number") throw new Error("expected a number task");
		const slip = field.slips![0];
		expect(wrongAnswerHint(task, checkTask(task, [fmt(slip.value, 3)]))).toBe(slip.hint);
	});

	it("never asks for more paper clips than the electromagnet model can hold", () => {
		const generator = ALL_LESSONS.find((entry) => entry.id === "elektromagnet")!.exercises[1];
		for (let seed = 1; seed <= 200; seed++) {
			const field = generator.make(createRng(seed), 2).fields[0];
			if (field.kind !== "number") throw new Error("expected a number task");
			expect(field.answer).toBeLessThanOrEqual(40);
		}
	});

	it("writes negative readouts with the real minus sign", () => {
		expect(fmt(-8, 0)).toBe("−8");
	});
});
