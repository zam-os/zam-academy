import { assert, describe, expect, it } from "vitest";
import { LESSONS, LESSON_BY_ID } from "../src/curriculum";
import {
	applyLabOption,
	defaultLabState,
	evaluateLab,
	renderLabSceneSvg,
} from "../src/labs";
import type { LabControl, LabState } from "../src/model/types";

function cartesianStates(controls: ReadonlyArray<LabControl>): LabState[] {
	let acc: LabState[] = [{}];
	for (const ctrl of controls) {
		const next: LabState[] = [];
		for (const base of acc) {
			for (const opt of ctrl.options) {
				next.push({ ...base, [ctrl.key]: opt.value });
			}
		}
		acc = next;
	}
	return acc;
}

describe("Interactive Mitmach-Labore across all 20 stations", () => {
	for (const lesson of LESSONS) {
		it(`Station ${lesson.number} (${lesson.id}): 0/3 goals at start, every witness reaches its goal, all states render cleanly`, () => {
			const init = defaultLabState(lesson);
			const startEval = evaluateLab(lesson, init);
			expect(startEval.reachedGoalIds).toEqual([]);
			expect(startEval.allReached).toBe(false);

			for (const goal of lesson.lab.goals) {
				let state = defaultLabState(lesson);
				for (const [k, v] of Object.entries(goal.witness)) {
					state = applyLabOption(lesson, state, k, v);
				}
				const witnessEval = evaluateLab(lesson, state);
				expect(witnessEval.reachedGoalIds).toContain(goal.id);
			}

			const allStates = cartesianStates(lesson.lab.controls);
			expect(allStates.length).toBeGreaterThanOrEqual(4);
			for (const s of allStates) {
				for (const goal of lesson.lab.goals) {
					let state = s;
					for (const key of goal.controls) {
						state = applyLabOption(lesson, state, key, goal.witness[key]);
					}
					expect(goal.check(state)).toBe(true);
				}
				const ev = evaluateLab(lesson, s);
				expect(ev.readouts.length).toBeGreaterThanOrEqual(2);
				for (const ro of ev.readouts) {
					expect(ro.label.length).toBeGreaterThan(2);
					expect(ro.value.length).toBeGreaterThan(2);
				}
				const svg = renderLabSceneSvg(lesson, s);
				expect(svg).toContain("<svg");
				expect(svg).toContain("</svg>");
			}
		});
	}

	it("Station 12 rewards only getting help for a pan fire and never shows the fire as out", () => {
		const lesson = LESSON_BY_ID.get("feuer-und-brandschutz");
		assert.isDefined(lesson);
		const states = cartesianStates(lesson.lab.controls).filter((s) => s.brand === "fettpfanne");
		expect(states.some((s) => s.loeschmittel === "notruf")).toBe(true);
		for (const state of states) {
			const result = evaluateLab(lesson, state);
			const scene = renderLabSceneSvg(lesson, state);
			const called = state.loeschmittel === "notruf";
			expect(result.reachedGoalIds).toEqual(called ? ["g12-fett"] : []);
			expect(scene.includes("Hilfe gerufen")).toBe(called);
			expect(scene).not.toMatch(/gelöscht|erloschen|✅/);
			expect(result.readouts.some((r) => r.value.includes("112"))).toBe(true);
			if (state.loeschmittel === "wasser") expect(scene).toContain("Fettexplosion");
		}
	});

	it("Station 12 uses water to cool wood only", () => {
		const lesson = LESSON_BY_ID.get("feuer-und-brandschutz");
		assert.isDefined(lesson);
		for (const brand of ["kerze", "lagerfeuer", "fettpfanne"]) {
			const scene = renderLabSceneSvg(lesson, { brand, loeschmittel: "wasser" });
			expect(scene.includes("Flamme erloschen")).toBe(brand === "lagerfeuer");
		}
	});

	it("Station 16 (orientierung-und-kartenlesen): only reports 6 cm = 1,5 km when the 1 : 25 000 hiking map is active", () => {
		const station16 = LESSONS.find(
			(l) => l.id === "orientierung-und-kartenlesen",
		);
		expect(station16).toBeDefined();
		if (!station16) return;

		const onEuropeMap = evaluateLab(station16, {
			nordung: "genordet",
			peilung: "suedost",
			kartenwahl: "weltkarte",
		});
		const peilungEurope = onEuropeMap.readouts.find(
			(r) => r.label === "Peilung zur Hütte",
		);
		expect(peilungEurope?.value).not.toContain("6 cm = 1,5 km");
		expect(peilungEurope?.value).toContain("300 km");

		const onHikingMap = evaluateLab(station16, {
			nordung: "genordet",
			peilung: "suedost",
			kartenwahl: "wanderkarte",
		});
		const peilungHiking = onHikingMap.readouts.find(
			(r) => r.label === "Peilung zur Hütte",
		);
		expect(peilungHiking?.value).toContain("6 cm = 1,5 km");
	});
});
