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
		const checks: [string, number, string[]][] = [
			["d11-medien-visualisieren", 240, ["80%", "60%", "40%", "20%"]],
			["d11-medien-meinungsbildung", 200, ["84%", "52%", "40%", "24%"]],
			["d11-informieren-definieren", 160, ["70%", "60%", "45%", "25%"]],
			["d11-rechtschreibung-normen", 20, ["70%", "60%", "40%", "30%"]],
		];
		for (const [id, total, pcts] of checks) {
			const lesson = findLesson(id);
			const chart = lesson?.visual.chart;
			if (!chart) throw new Error(`Missing chart for ${id}`);
			expect(chart.bars.reduce((sum, bar) => sum + bar.value, 0)).toBe(total);
			expect(Math.max(...chart.bars.map((bar) => bar.value))).toBeLessThan(
				chart.max,
			);
			const start = model(id, -1);
			expect(start).toContain('class="chart-svg"');
			expect(start).not.toContain('data-emphasis="true"');
			for (const pct of pcts)
				expect(start).toContain(`data-width-pct="${pct.replace("%", "")}"`);
			expect(model(id, 0)).toContain('data-chart-bar="0" data-emphasis="true"');
			expect(model(id, 1).match(/data-emphasis="true"/g)?.length).toBeGreaterThanOrEqual(1);
			expect(model(id, 2).match(/data-emphasis="true"/g)?.length).toBeGreaterThanOrEqual(1);
		}
	});

	it("marks the selected shot of each storyboard", () => {
		expect(model("d11-szenisch-interpretieren", 2)).toContain(
			'class="storyboard" data-shot="2"',
		);
		expect(model("d11-szenisch-interpretieren", 2)).toContain("Groß</strong>");
		expect(model("d11-film-graphic-novel", 1)).toContain("Detail</strong>");
		expect(model("d11-film-graphic-novel", -1)).toContain('data-shot="-1"');
		const frames = (id: string) =>
			model(id, 0).split('class="film-frame"').slice(1);
		expect(frames("d11-szenisch-interpretieren")[0].match(/r="4"/g)).toHaveLength(2);
		expect(frames("d11-film-graphic-novel")[0].match(/r="4"/g)).toHaveLength(2);
	});

	it("highlights one relation of a figure constellation per step", () => {
		const emilia = model("d11-aufklaerung-emilia", 2);
		expect(emilia).toContain('data-relation="2" data-emphasis="true"');
		expect(emilia.match(/data-emphasis="true"/g)).toHaveLength(1);
		expect(emilia).toContain("Willkürliches Begehren");
		expect(model("d11-zuhoeren-diskurs", -1)).not.toContain(
			'data-emphasis="true"',
		);
		for (const id of [
			"d11-aufklaerung-emilia",
			"d11-kommunikationsmodell-digital",
			"d11-manipulation-filterblasen",
			"d11-sprache-verstaendigung",
		]) {
			const lines = model(id, 0).match(/<line [^>]*\/>/g) ?? [];
			expect(lines).toHaveLength(3);
			expect(new Set(lines).size).toBe(3);
		}
	});

	it("activates the timeline station of each step and renders hierarchical outlines", () => {
		expect(model("d11-deutungshypothese-kontext", 2)).toContain(
			'data-time-point="2" data-active="true"',
		);
		expect(model("d11-epochen-konstrukt-kanon", 0)).toContain(
			'data-time-point="1" data-active="true"',
		);
		expect(model("d11-grundformen-kombinieren", -1)).not.toContain(
			'data-active="true"',
		);
		const lesson = findLesson("d11-planen-gliederung");
		const numeric = lesson?.visual.steps[1].blocks.map((block) => block.label);
		expect(numeric).toEqual(["2", "2.1", "2.2"]);
		expect(model("d11-planen-gliederung", 0)).toContain("2.2.1");
		expect(model("d11-planen-gliederung", 0)).toContain("tone-depth-2");
		expect(model("d11-planen-gliederung", 0)).toContain("schematic-tree-line");
	});
});
