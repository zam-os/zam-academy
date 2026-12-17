import { describe, expect, it } from "vitest";
import { findLesson, LESSONS, STAGES } from "../src/curriculum";
import {
	exploredGoals,
	fmt,
	modelBlocks,
	renderLanguageModel,
} from "../src/language-model";
import { esc } from "../src/practice";
import type { FrameData, Lesson } from "../src/types";
import { renderStageIcon, renderVisual } from "../src/visuals";

const SHOT_NAMES: Record<FrameData["shot"], string> = {
	totale: "Totale",
	halbnah: "Halbnah",
	nah: "Nah",
	gross: "Groß",
	detail: "Detail",
};

const byKind = (kind: Lesson["visual"]["kind"]) =>
	LESSONS.filter((lesson) => lesson.visual.kind === kind);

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
		const charts = byKind("chart");
		expect(charts).toHaveLength(3);
		for (const lesson of charts) {
			const chart = lesson.visual.chart;
			if (!chart) throw new Error(`Missing chart for ${lesson.id}`);
			expect(chart.bars.length).toBeGreaterThanOrEqual(3);
			expect(chart.ticks.length).toBeGreaterThanOrEqual(2);
			const start = model(lesson.id, -1);
			expect(start).toContain('class="chart-svg"');
			expect(start).not.toContain('data-emphasis="true"');
			for (const [index, bar] of chart.bars.entries()) {
				expect(bar.value).toBeGreaterThan(0);
				expect(bar.value).toBeLessThan(chart.max);
				const pct = Math.round((bar.value / chart.max) * 1000) / 10;
				expect(start).toContain(
					`data-chart-bar="${index}" data-emphasis="false" data-width-pct="${pct}"`,
				);
			}
			for (const [step, list] of chart.emphasis.entries()) {
				const marked = [
					...model(lesson.id, step).matchAll(
						/data-chart-bar="(\d+)" data-emphasis="true"/g,
					),
				].map((match) => Number(match[1]));
				expect(marked.sort()).toEqual([...list].sort());
			}
		}
	});

	it("marks the selected shot of each storyboard", () => {
		const storyboards = byKind("storyboard");
		expect(storyboards).toHaveLength(1);
		for (const lesson of storyboards) {
			const frames = lesson.visual.frames;
			if (!frames) throw new Error(`Missing frames for ${lesson.id}`);
			expect(frames).toHaveLength(3);
			expect(model(lesson.id, -1)).toContain(
				'class="storyboard" data-shot="-1"',
			);
			for (const [index, frame] of frames.entries()) {
				const html = model(lesson.id, index);
				expect(html).toContain(`class="storyboard" data-shot="${index}"`);
				expect(html).toContain(`<strong>${SHOT_NAMES[frame.shot]}</strong>`);
				expect(html).toContain(`data-frame="${index}"`);
			}
			// A long shot draws one small figure per `figures` entry.
			const drawn = model(lesson.id, 0).split('class="film-frame"').slice(1);
			expect(drawn).toHaveLength(3);
			for (const [index, frame] of frames.entries()) {
				if (frame.shot !== "totale") continue;
				expect(drawn[index].match(/r="4"/g) ?? []).toHaveLength(
					frame.figures ?? 1,
				);
			}
		}
	});

	it("highlights one relation of a figure constellation per step", () => {
		const constellations = byKind("constellation");
		expect(constellations.length).toBeGreaterThan(0);
		for (const lesson of constellations) {
			const data = lesson.visual.constellation;
			if (!data) throw new Error(`Missing constellation for ${lesson.id}`);
			expect([3, 4]).toContain(data.figures.length);
			expect(data.relations).toHaveLength(3);
			const start = model(lesson.id, -1);
			expect(start).not.toContain('data-emphasis="true"');
			const lines = start.match(/<line [^>]*\/>/g) ?? [];
			expect(lines).toHaveLength(3);
			expect(new Set(lines).size).toBe(3);
			for (const [index, relation] of data.relations.entries()) {
				const html = model(lesson.id, index);
				expect(html).toContain(
					`data-relation="${index}" data-emphasis="true"`,
				);
				expect(html.match(/data-emphasis="true"/g)).toHaveLength(1);
				expect(start).toContain(esc(relation.label));
			}
		}
	});

	it("activates the timeline station of each step and renders hierarchical outlines", () => {
		const timelines = byKind("timeline");
		expect(timelines.length).toBeGreaterThan(0);
		for (const lesson of timelines) {
			const data = lesson.visual.timeline;
			if (!data) throw new Error(`Missing timeline for ${lesson.id}`);
			expect(data.points.length).toBeGreaterThanOrEqual(3);
			expect(data.points.length).toBeLessThanOrEqual(5);
			expect(model(lesson.id, -1)).not.toContain('data-active="true"');
			for (const [step, active] of data.active.entries()) {
				const marked = [
					...model(lesson.id, step).matchAll(
						/data-time-point="(\d+)" data-active="true"/g,
					),
				].map((match) => Number(match[1]));
				expect(marked).toEqual([active]);
			}
		}
		const outlines = byKind("outline");
		expect(outlines.length).toBeGreaterThan(0);
		for (const lesson of outlines) {
			let deepRows = 0;
			for (const selection of [-1, 0, 1, 2]) {
				const blocks = modelBlocks(lesson, selection);
				const html = renderLanguageModel(lesson, selection);
				for (const block of blocks) {
					expect(block.label).toMatch(/^\d+(\.\d+)*$/);
					expect(["depth-0", "depth-1", "depth-2"]).toContain(block.tone);
				}
				const deep = blocks.filter(
					(block) => !block.tone.endsWith("depth-0"),
				).length;
				deepRows += deep;
				expect(html.match(/schematic-tree-line/g) ?? []).toHaveLength(deep);
			}
			expect(deepRows).toBeGreaterThan(0);
		}
	});

	it("keeps the labels of a five-station timeline on alternating rows", () => {
		for (const lesson of byKind("timeline")) {
			const points = lesson.visual.timeline?.points ?? [];
			const svg = model(lesson.id, -1);
			const rows = [
				...svg.matchAll(/<text class="timeline-label" x="[^"]*" y="(\d+)"/g),
			].map((match) => Number(match[1]));
			expect(rows).toHaveLength(points.length);
			if (points.length > 4) {
				// On one row the labels of neighbouring stations ran into each other.
				expect(rows).toEqual(
					points.map((_, index) => (index % 2 === 1 ? 100 : 68)),
				);
				expect(svg).toContain('viewBox="0 0 440 124"');
			} else {
				expect(new Set(rows)).toEqual(new Set([68]));
				expect(svg).toContain('viewBox="0 0 440 96"');
			}
		}
	});

	it("branches every comparison from its root and chains the sentence blocks", () => {
		for (const lesson of byKind("comparison")) {
			expect(lesson.visual.initial.blocks[0]?.label.length).toBeGreaterThan(0);
			for (const selection of [-1, 0, 1, 2]) {
				const branches = [
					...model(lesson.id, selection).matchAll(
						/class="schematic-branch" data-emphasis="(true|false)"/g,
					),
				].map((match) => match[1]);
				expect(branches).toHaveLength(3);
				expect(branches.filter((state) => state === "true")).toHaveLength(
					selection >= 0 ? 1 : 0,
				);
			}
		}
		for (const lesson of byKind("sentence")) {
			for (const selection of [-1, 0, 1, 2]) {
				const blocks = modelBlocks(lesson, selection);
				expect(blocks.length).toBeGreaterThanOrEqual(2);
				expect(blocks.length).toBeLessThanOrEqual(5);
				const html = renderLanguageModel(lesson, selection);
				expect(html.match(/class="schematic-arc/g) ?? []).toHaveLength(
					blocks.length - 1,
				);
				expect(html.match(/class="schematic-pill/g) ?? []).toHaveLength(
					blocks.length,
				);
			}
		}
	});
});

describe("Grade 13 examples", () => {
	it("keeps both comparison groups and the missing observations visible", () => {
		const counts = (id: string) =>
			findLesson(id)?.visual.chart?.bars.map((bar) => bar.value);
		expect(counts("dbos13-referat")).toEqual([42, 18, 40]);
		expect(counts("dbos13-daten")).toEqual([72, 18, 10]);
		expect(counts("dbos13-essay")).toEqual([36, 24, 30]);
	});
	it("illustrates the rule against lone subheadings", () => {
		for (const lesson of byKind("outline")) {
			for (const { blocks } of lesson.visual.steps) {
				const [parent, ...children] = blocks;
				expect(children.length).toBeGreaterThanOrEqual(2);
				expect(children.map((child) => child.label)).toEqual(
					children.map((_, i) => `${parent.label}.${i + 1}`),
				);
			}
		}
	});
});
