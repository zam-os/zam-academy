import { describe, expect, it } from "vitest";
import { findLesson, LESSONS, STAGES } from "../src/curriculum";
import {
	exploredGoals,
	fmt,
	modelBlocks,
	renderLanguageModel,
} from "../src/language-model";
import { renderStageIcon, renderVisual } from "../src/visuals";

function model(id: string, selection: number) {
	const lesson = findLesson(id);
	if (!lesson) throw new Error(`Missing lesson ${id}`);
	return renderLanguageModel(lesson, selection);
}

describe("Interactive visual examples", () => {
	it.each(LESSONS)(
		"$id starts unresolved, renders an inline SVG, and has three distinct reachable states",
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
			const renderedStates = [-1, 0, 1, 2].map((selection) =>
				renderLanguageModel(lesson, selection),
			);
			expect(new Set(renderedStates).size).toBe(4);
			for (const html of renderedStates) expect(html).toContain("<svg");
			expect(renderVisual(lesson).match(/data-visual-step=/g)).toHaveLength(3);
			expect(renderVisual(lesson)).not.toContain('data-model-reached="true"');
			const { kind } = lesson.visual;
			expect(Boolean(lesson.visual.chart)).toBe(kind === "chart");
			expect(Boolean(lesson.visual.frames)).toBe(kind === "storyboard");
			expect(Boolean(lesson.visual.constellation)).toBe(
				kind === "constellation",
			);
			expect(Boolean(lesson.visual.timeline)).toBe(kind === "timeline");
		},
	);

	it("renders crisp inline SVG icons for all four learning areas", () => {
		for (const stage of STAGES) {
			const icon = renderStageIcon(stage.id);
			expect(icon).toContain("<svg");
			expect(icon).toContain('class="stage-svg"');
		}
	});

	it("formats numbers with a decimal comma and the real minus sign", () => {
		expect(fmt(-3)).toBe("−3");
		expect(fmt(2.5)).toBe("2,5");
		expect(fmt(1200)).toBe("1.200");
	});

	it("scales all bar charts accurately and highlights the named bars per step", () => {
		const chartLessons = LESSONS.filter((l) => l.visual.kind === "chart");
		expect(chartLessons.length).toBeGreaterThanOrEqual(4);
		for (const lesson of chartLessons) {
			const chart = lesson.visual.chart;
			if (!chart) throw new Error(`Missing chart for ${lesson.id}`);
			expect(Math.max(...chart.bars.map((bar) => bar.value))).toBeLessThan(
				chart.max,
			);
			const start = renderLanguageModel(lesson, -1);
			expect(start).toContain('class="chart-svg"');
			expect(start).not.toContain('data-emphasis="true"');
			for (const bar of chart.bars) {
				const pct = Math.round((bar.value / chart.max) * 1000) / 10;
				expect(start).toContain(`data-width-pct="${pct}"`);
			}
			for (const selection of [0, 1, 2]) {
				expect(
					renderLanguageModel(lesson, selection).match(/data-emphasis="true"/g)
						?.length,
				).toBeGreaterThanOrEqual(1);
			}
		}
		// A pinned chart: Medienwahl sums to 245 and scales against 100.
		const medien = findLesson("d12-medien-praesentation")?.visual.chart;
		expect(medien?.bars.reduce((sum, bar) => sum + bar.value, 0)).toBe(245);
	});

	it("marks the selected shot of each storyboard", () => {
		expect(model("d12-szenisch-interpretieren", 2)).toContain(
			'class="storyboard" data-shot="2"',
		);
		expect(model("d12-szenisch-interpretieren", 2)).toContain("Detail</strong>");
		expect(model("d12-film-multimediale-texte", 1)).toContain("Nah</strong>");
		expect(model("d12-film-multimediale-texte", -1)).toContain('data-shot="-1"');
		const frames = (id: string) =>
			model(id, 0).split('class="film-frame"').slice(1);
		// The totale of the staging lesson shows two small figures.
		expect(frames("d12-szenisch-interpretieren")[0].match(/r="4"/g)).toHaveLength(2);
		expect(frames("d12-film-multimediale-texte")[0]).toContain("Totale</strong>");
	});

	it("highlights one relation of a figure constellation per step", () => {
		const sandmann = model("d12-schauerromantik-sandmann", 2);
		expect(sandmann).toContain('data-relation="2" data-emphasis="true"');
		expect(sandmann.match(/data-emphasis="true"/g)).toHaveLength(1);
		expect(model("d12-zuhoeren-diskurs", -1)).not.toContain(
			'data-emphasis="true"',
		);
		for (const id of [
			"d12-schauerromantik-sandmann",
			"d12-kafka-verwandlung",
			"d12-erinnerungskultur-vorleser",
			"d12-sprachphilosophie",
			"d12-kommunikation-macht",
		]) {
			const lines = model(id, 0).match(/<line [^>]*\/>/g) ?? [];
			expect(lines).toHaveLength(3);
			expect(new Set(lines).size).toBe(3);
		}
	});

	it("activates the timeline station of each step and renders hierarchical outlines", () => {
		expect(model("d12-deutungshypothese-kontext", 2)).toContain(
			'data-time-point="2" data-active="true"',
		);
		expect(model("d12-epochen-kanon", 0)).toContain(
			'data-time-point="0" data-active="true"',
		);
		expect(model("d12-grundformen-kombinieren", -1)).not.toContain(
			'data-active="true"',
		);
		const lesson = findLesson("d12-planen-gliederung");
		const numeric = lesson?.visual.steps[1].blocks.map((block) => block.label);
		expect(numeric).toEqual(["2", "2.1", "2.1.1", "3"]);
		expect(model("d12-planen-gliederung", 1)).toContain("2.1.1");
		expect(model("d12-planen-gliederung", 1)).toContain("tone-depth-2");
		expect(model("d12-planen-gliederung", 1)).toContain("schematic-tree-line");
	});
});
