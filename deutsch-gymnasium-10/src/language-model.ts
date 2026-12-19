import { esc } from "./practice";
import type {
	ChartData,
	ConstellationData,
	FrameData,
	Lesson,
	ModelBlock,
	TimelineData,
} from "./types";

/** German number format with the real minus sign (U+2212). */
export const fmt = (value: number): string =>
	new Intl.NumberFormat("de-DE").format(value).replace(/-/g, "−");

export function modelBlocks(lesson: Lesson, selection: number): ModelBlock[] {
	return lesson.visual.steps[selection]?.blocks ?? lesson.visual.initial.blocks;
}

export function exploredGoals(selections: ReadonlySet<number>): boolean[] {
	return [0, 1, 2].map((index) => selections.has(index));
}

/** Bars are scaled to the chart maximum; the selected step marks its bars. */
export function barChart(chart: ChartData, selection: number): string {
	const marked = new Set(selection >= 0 ? chart.emphasis[selection] : []);
	const label = `${chart.unit}: ${chart.bars.map((bar) => `${bar.label} ${fmt(bar.value)}`).join(", ")}. Skala von ${fmt(chart.ticks[0])} bis ${fmt(chart.max)}.`;
	return `<div class="books-chart" role="img" aria-label="${esc(label)}" style="--ticks: ${chart.ticks.length - 1}"><div class="chart-unit">${esc(chart.unit)}</div>${chart.bars
		.map(
			(bar, index) =>
				`<div class="books-row" data-chart-bar="${index}" data-emphasis="${marked.has(index)}"><span>${esc(bar.label)}</span><div class="books-track"><span style="width: ${Math.round((bar.value / chart.max) * 1000) / 10}%"></span></div><strong>${fmt(bar.value)}</strong></div>`,
		)
		.join(
			"",
		)}<div class="books-axis" aria-hidden="true">${chart.ticks.map((tick) => `<span>${fmt(tick)}</span>`).join("")}</div></div>`;
}

const SHOT_NAMES: Record<FrameData["shot"], string> = {
	totale: "Totale",
	halbnah: "Halbnah",
	nah: "Nah",
	gross: "Groß",
	detail: "Detail",
};

const SMALL_FIGURE_PLACES: Record<number, number[]> = {
	0: [],
	1: [60],
	2: [20, 100],
};

/** A schematic picture whose scale shows the shot size of a film frame. */
function shotDrawing(
	shot: FrameData["shot"],
	figures = 1,
	motif?: FrameData["motif"],
): string {
	const sky = '<rect width="120" height="90" fill="#33476b"/>';
	if (shot === "totale")
		return `${sky}<rect y="62" width="120" height="28" fill="#61748f"/>${(
			SMALL_FIGURE_PLACES[figures] ?? [60]
		)
			.map(
				(x) =>
					`<circle cx="${x}" cy="49" r="4" fill="#f3d9b5"/><path d="M${x} 53v10M${x - 5} 57h10M${x} 63l-4 7M${x} 63l4 7" stroke="#f3d9b5" stroke-width="2"/>`,
			)
			.join("")}`;
	if (shot === "halbnah")
		return `${sky}<circle cx="60" cy="30" r="12" fill="#f3d9b5"/><path d="M38 90q0-42 22-42t22 42z" fill="#c58f5c"/>`;
	if (shot === "nah")
		return `${sky}<circle cx="60" cy="38" r="20" fill="#f3d9b5"/><path d="M24 90q0-30 36-30t36 30z" fill="#c58f5c"/>`;
	if (shot === "gross")
		return `${sky}<circle cx="60" cy="50" r="38" fill="#f3d9b5"/><circle cx="47" cy="44" r="4" fill="#33476b"/><circle cx="73" cy="44" r="4" fill="#33476b"/><path d="M49 66h22" stroke="#33476b" stroke-width="3"/>`;
	if (motif === "blatt")
		return `${sky}<ellipse cx="60" cy="62" rx="48" ry="16" fill="#61748f"/><path d="M38 52q22-34 46-12q-18 26-46 12z" fill="#d9822b"/><path d="M40 51q20-8 42-10" stroke="#8a4a12" stroke-width="2" fill="none"/>`;
	if (motif === "brief")
		return `${sky}<rect x="30" y="22" width="60" height="46" rx="4" fill="#faf8ef"/><path d="M38 34h44M38 44h44M38 54h28" stroke="#61748f" stroke-width="3"/>`;
	return `${sky}<circle cx="60" cy="45" r="30" fill="none" stroke="#faf8ef" stroke-width="3"/><circle cx="60" cy="45" r="10" fill="#faf8ef"/>`;
}

export function storyboard(frames: FrameData[], selection: number): string {
	const label = frames
		.map((frame) => `${SHOT_NAMES[frame.shot]}: ${frame.label}`)
		.join("; ");
	return `<div class="storyboard" data-shot="${selection}" role="img" aria-label="${esc(`Storyboard mit drei Einstellungen. ${label}.`)}">${frames
		.map(
			(frame, index) =>
				`<div class="film-frame" data-frame="${index}"><svg class="film-drawing" viewBox="0 0 120 90" aria-hidden="true">${shotDrawing(frame.shot, frame.figures, frame.motif)}</svg><span><strong>${SHOT_NAMES[frame.shot]}</strong> · ${esc(frame.label)}</span></div>`,
		)
		.join("")}</div>`;
}

const FIGURE_POSITIONS: Record<number, [number, number][]> = {
	3: [
		[70, 150],
		[180, 40],
		[290, 150],
	],
	4: [
		[70, 45],
		[290, 45],
		[290, 160],
		[70, 160],
	],
};

/** Figures on fixed places; the selected step marks one relation. */
export function constellation(
	data: ConstellationData,
	selection: number,
): string {
	const places = FIGURE_POSITIONS[data.figures.length] ?? FIGURE_POSITIONS[3];
	const label = data.relations
		.map(
			(relation) =>
				`${data.figures[relation.from]} und ${data.figures[relation.to]}: ${relation.label}`,
		)
		.join("; ");
	const lines = data.relations
		.map((relation, index) => {
			const [x1, y1] = places[relation.from];
			const [x2, y2] = places[relation.to];
			// Labels never sit on a figure: above a horizontal line, beside a
			// vertical one and just above the middle of a diagonal.
			const [x, y, anchor] =
				y1 === y2
					? [(x1 + x2) / 2, y1 - 24, "middle"]
					: x1 === x2
						? [x1 < 180 ? x1 + 10 : x1 - 10, (y1 + y2) / 2 + 4, x1 < 180 ? "start" : "end"]
						: [(x1 + x2) / 2, (y1 + y2) / 2 - 6, "middle"];
			return `<g class="relation" data-relation="${index}" data-emphasis="${index === selection}"><line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}"/><text x="${x}" y="${y}" text-anchor="${anchor}">${esc(relation.label)}</text></g>`;
		})
		.join("");
	const figures = data.figures
		.map((name, index) => {
			const [x, y] = places[index];
			// The pill grows with the name so longer names stay inside it.
			const width = Math.max(80, Math.round(name.length * 7.6 + 24));
			return `<g class="figure"><rect x="${x - width / 2}" y="${y - 16}" width="${width}" height="32" rx="16"/><text x="${x}" y="${y + 5}" text-anchor="middle">${esc(name)}</text></g>`;
		})
		.join("");
	return `<svg class="constellation" viewBox="0 0 360 200" role="img" aria-label="${esc(`Figurenkonstellation. ${label}.`)}">${lines}${figures}</svg>`;
}

export function timeline(data: TimelineData, selection: number): string {
	const active = selection >= 0 ? data.active[selection] : -1;
	return `<ol class="model-timeline" style="--points: ${data.points.length}" aria-label="${esc(`Ablauf: ${data.points.join(", ")}`)}">${data.points
		.map(
			(point, index) =>
				`<li class="model-time-point ${index === active ? "time-active" : ""}">${esc(point)}</li>`,
		)
		.join("")}</ol>`;
}

export function renderLanguageModel(lesson: Lesson, selection = -1): string {
	const blocks = modelBlocks(lesson, selection);
	const { kind, chart, frames, timeline: points } = lesson.visual;
	let graphic = "";
	if (kind === "chart" && chart) graphic = barChart(chart, selection);
	if (kind === "storyboard" && frames) graphic = storyboard(frames, selection);
	if (kind === "constellation" && lesson.visual.constellation)
		graphic = constellation(lesson.visual.constellation, selection);
	if (kind === "timeline" && points) graphic = timeline(points, selection);

	return `${graphic}<div class="language-model model-${kind}" data-language-model role="group" aria-label="Beispiel">${blocks.map((block) => `<div class="model-block tone-${esc(block.tone)}"><span class="model-label">${esc(block.label)}</span><strong>${esc(block.text)}</strong></div>`).join("")}</div>`;
}

export function renderModelGoals(
	lesson: Lesson,
	selections: ReadonlySet<number> = new Set(),
): string {
	const reached = exploredGoals(selections);
	return `<div class="model-goals" data-model-goals><p class="small">${reached.filter(Boolean).length} von 3 Varianten erkundet</p><ul>${lesson.visual.steps.map((step, i) => `<li class="model-goal" data-model-reached="${reached[i]}"><span aria-hidden="true">${reached[i] ? "✓" : "○"}</span> ${esc(step.label)}</li>`).join("")}</ul></div>`;
}
