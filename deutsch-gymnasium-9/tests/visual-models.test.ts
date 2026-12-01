import { describe, expect, it } from "vitest";
import { LESSONS, findLesson } from "../src/curriculum";
import {
	exploredGoals,
	fmt,
	modelBlocks,
	renderLanguageModel,
} from "../src/language-model";
import { renderVisual } from "../src/visuals";

function model(id: string, selection: number) {
	const lesson = findLesson(id);
	if (!lesson) throw new Error(`Missing lesson ${id}`);
	return renderLanguageModel(lesson, selection);
}

describe("Interactive visual examples", () => {
	it.each(LESSONS)(
		"$id starts unresolved and has three distinct reachable states",
		(lesson) => {
			expect(exploredGoals(new Set())).toEqual([false, false, false]);
			expect(exploredGoals(new Set([0, 1, 2]))).toEqual([true, true, true]);
			expect(lesson.visual.steps).toHaveLength(3);
			expect(
				new Set(
					[-1, 0, 1, 2].map((selection) =>
						JSON.stringify(modelBlocks(lesson, selection)),
					),
				).size,
			).toBe(4);
			expect(
				new Set(
					[-1, 0, 1, 2].map((selection) =>
						renderLanguageModel(lesson, selection),
					),
				).size,
			).toBe(4);
			expect(renderVisual(lesson).match(/data-visual-step=/g)).toHaveLength(3);
			expect(renderVisual(lesson)).not.toContain('data-model-reached="true"');
			const { kind } = lesson.visual;
			// Each graphic kind carries exactly the data it needs.
			expect(Boolean(lesson.visual.chart)).toBe(kind === "chart");
			expect(Boolean(lesson.visual.frames)).toBe(kind === "storyboard");
			expect(Boolean(lesson.visual.constellation)).toBe(
				kind === "constellation",
			);
			expect(Boolean(lesson.visual.timeline)).toBe(kind === "timeline");
		},
	);

	it("formats numbers with a decimal comma and the real minus sign", () => {
		expect(fmt(-3)).toBe("−3");
		expect(fmt(2.5)).toBe("2,5");
		expect(fmt(1200)).toBe("1.200");
	});

	it("scales the survey bars and highlights the bars each step names", () => {
		const lesson = findLesson("d9-informieren-material");
		const chart = lesson?.visual.chart;
		if (!chart) throw new Error("Missing chart");
		expect(chart.bars.reduce((sum, bar) => sum + bar.value, 0)).toBe(93);
		expect(Math.max(...chart.bars.map((bar) => bar.value))).toBe(chart.max);
		const start = model("d9-informieren-material", -1);
		expect(start).not.toContain('data-emphasis="true"');
		for (const width of ["40%", "60%", "30%", "80%", "100%"])
			expect(start).toContain(`width: ${width}`);
		expect(model("d9-informieren-material", 0)).toContain(
			'data-chart-bar="4" data-emphasis="true"',
		);
		expect(
			model("d9-informieren-material", 1).match(/data-emphasis="true"/g),
		).toHaveLength(2);
		expect(model("d9-informieren-material", 2)).toContain(
			'data-chart-bar="3" data-emphasis="true"',
		);
		// „mehr als dreimal so viele“: 30 is more than three times 9.
		expect(30 / 9).toBeGreaterThan(3);
	});

	it("marks the selected shot of each storyboard", () => {
		expect(model("d9-verfilmung-deutet", 1)).toContain(
			'class="storyboard" data-shot="1"',
		);
		expect(model("d9-verfilmung-deutet", 1)).toContain("Groß</strong>");
		expect(model("d9-mug-wort-bild-ton", 2)).toContain("Detail</strong>");
		expect(model("d9-mug-wort-bild-ton", -1)).toContain('data-shot="-1"');
		// The long shots show two people at the table and an empty playground.
		const frames = (id: string) =>
			model(id, 0).split('class="film-frame"').slice(1);
		expect(frames("d9-verfilmung-deutet")[0].match(/r="4"/g)).toHaveLength(2);
		expect(frames("d9-mug-wort-bild-ton")[0]).not.toContain('r="4"');
		expect(frames("d9-mug-wort-bild-ton")[2]).toContain("#d9822b");
		expect(frames("d9-verfilmung-deutet")[2]).toContain("#faf8ef");
	});

	it("highlights one relation of a figure constellation per step", () => {
		const drama = model("d9-drama-konflikt", 2);
		expect(drama).toContain('data-relation="2" data-emphasis="true"');
		expect(drama.match(/data-emphasis="true"/g)).toHaveLength(1);
		expect(drama).toContain("vermittelt");
		expect(model("d9-szenisch-spielen", -1)).not.toContain(
			'data-emphasis="true"',
		);
		expect(model("d9-szenisch-spielen", 0)).toContain("Mann vom Lande");
	});

	it("activates the timeline station of each step and keeps outlines in order", () => {
		expect(model("d9-debatte", 0)).toContain('time-active">Eröffnung');
		expect(model("d9-debatte", 2)).toContain('time-active">Mitschrift');
		expect(model("d9-handlung-motivierung", 1)).toContain(
			'time-active">Wendepunkt',
		);
		expect(model("d9-mug-ganzschrift", -1)).not.toContain("time-active");
		const lesson = findLesson("d9-eroerterung-gliedern");
		const sanduhr = lesson?.visual.steps[1].blocks.map((block) => block.text);
		expect(sanduhr?.indexOf("Gegen einen freien Tag")).toBeLessThan(
			sanduhr?.indexOf("Für einen freien Tag") ?? -1,
		);
		expect(sanduhr?.at(-2)).toBe("Erholung senkt Stress.");
		expect(model("d9-eroerterung-gliedern", 2)).toContain("2.1");
		expect(model("d9-eroerterung-gliedern", 2)).toContain("tone-depth-1");
	});
});
