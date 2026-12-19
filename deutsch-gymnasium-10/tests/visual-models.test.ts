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
		const lesson = findLesson("d10-informieren-material");
		const chart = lesson?.visual.chart;
		if (!chart) throw new Error("Missing chart");
		// 640 respondents; the scale ends at 400, above the largest group.
		expect(chart.bars.reduce((sum, bar) => sum + bar.value, 0)).toBe(640);
		expect(Math.max(...chart.bars.map((bar) => bar.value))).toBeLessThan(
			chart.max,
		);
		const start = model("d10-informieren-material", -1);
		expect(start).not.toContain('data-emphasis="true"');
		for (const width of ["78%", "37%", "24%", "21%"])
			expect(start).toContain(`width: ${width}`);
		expect(model("d10-informieren-material", 0)).toContain(
			'data-chart-bar="0" data-emphasis="true"',
		);
		expect(
			model("d10-informieren-material", 1).match(/data-emphasis="true"/g),
		).toHaveLength(2);
		expect(model("d10-informieren-material", 2)).toContain(
			'data-chart-bar="3" data-emphasis="true"',
		);
		// „knapp die Hälfte“: 312 of 640 is just under one half.
		expect(312 / 640).toBeLessThan(0.5);
		expect(312 / 640).toBeGreaterThan(0.45);
		// The error profile counts 20 errors and stays below its scale.
		const profile = findLesson("d10-rechtschreibung-fehleranalyse")?.visual
			.chart;
		expect(profile?.bars.reduce((sum, bar) => sum + bar.value, 0)).toBe(20);
		expect(
			model("d10-rechtschreibung-fehleranalyse", 0).match(
				/data-emphasis="true"/g,
			),
		).toHaveLength(1);
	});

	it("marks the selected shot of each storyboard", () => {
		expect(model("d10-drama-inszenierung", 2)).toContain(
			'class="storyboard" data-shot="2"',
		);
		expect(model("d10-drama-inszenierung", 2)).toContain("Groß</strong>");
		expect(model("d10-medien-gestaltungsmittel", 1)).toContain(
			"Halbnah</strong>",
		);
		expect(model("d10-mug-ringparabel-inszenieren", -1)).toContain(
			'data-shot="-1"',
		);
		// The long shots show Saladin and Nathan, and one rider on the dike.
		const frames = (id: string) =>
			model(id, 0).split('class="film-frame"').slice(1);
		expect(frames("d10-drama-inszenierung")[0].match(/r="4"/g)).toHaveLength(2);
		expect(
			frames("d10-medien-gestaltungsmittel")[0].match(/r="4"/g),
		).toHaveLength(1);
	});

	it("highlights one relation of a figure constellation per step", () => {
		const drama = model("d10-drama-figuren", 2);
		expect(drama).toContain('data-relation="2" data-emphasis="true"');
		expect(drama.match(/data-emphasis="true"/g)).toHaveLength(1);
		expect(drama).toContain("Parabel");
		expect(model("d10-sach-beziehungsebene", -1)).not.toContain(
			'data-emphasis="true"',
		);
		// Four figures sit in the corners; no two relations share a line.
		for (const id of ["d10-sach-beziehungsebene", "d10-szenisch-interpretieren"]) {
			const lines = model(id, 0).match(/<line [^>]*\/>/g) ?? [];
			expect(lines).toHaveLength(3);
			expect(new Set(lines).size).toBe(3);
		}
	});

	it("activates the timeline station of each step and keeps outlines in order", () => {
		expect(model("d10-ringparabel", 2)).toContain(
			'time-active">Rat des Richters',
		);
		expect(model("d10-sprachwandel", 0)).toContain('time-active">Barock 1658');
		expect(model("d10-sonett", 1)).toContain('time-active">Terzett 1');
		expect(model("d10-mug-schreiben-nach-bild-musik", -1)).not.toContain(
			"time-active",
		);
		const lesson = findLesson("d10-gliederung");
		const numeric = lesson?.visual.steps[1].blocks.map((block) => block.label);
		expect(numeric).toEqual(["1", "2", "2.1", "2.2", "3"]);
		expect(model("d10-gliederung", 2)).toContain("2.2.1");
		expect(model("d10-gliederung", 2)).toContain("tone-depth-2");
	});
});
