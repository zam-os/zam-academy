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

const svgText = (text: string, maxLen: number): string =>
	text.length <= maxLen ? text : `${text.slice(0, maxLen - 1).trimEnd()}…`;

export function modelBlocks(lesson: Lesson, selection: number): ModelBlock[] {
	return lesson.visual.steps[selection]?.blocks ?? lesson.visual.initial.blocks;
}

export function exploredGoals(selections: ReadonlySet<number>): boolean[] {
	return [0, 1, 2].map((index) => selections.has(index));
}

/** Scaled SVG bar chart; the selected step highlights its named bars. */
export function barChart(chart: ChartData, selection: number): string {
	const marked = new Set(selection >= 0 ? chart.emphasis[selection] : []);
	const label = `${chart.unit}: ${chart.bars.map((bar) => `${bar.label} ${fmt(bar.value)}`).join(", ")}. Skala von ${fmt(chart.ticks[0])} bis ${fmt(chart.max)}.`;
	const left = 136;
	const trackW = 228;
	const rowH = 32;
	const top = 30;
	const bodyH = chart.bars.length * rowH;
	const height = top + bodyH + 26;

	const grid = chart.ticks
		.map((tick) => {
			const x = Math.round((left + (tick / chart.max) * trackW) * 10) / 10;
			return `<line class="chart-grid" x1="${x}" y1="${top - 4}" x2="${x}" y2="${top + bodyH}"/><text class="chart-tick" x="${x}" y="${top + bodyH + 16}" text-anchor="middle">${esc(fmt(tick))}</text>`;
		})
		.join("");

	const rows = chart.bars
		.map((bar, index) => {
			const y = top + index * rowH;
			const barW = Math.round((bar.value / chart.max) * trackW * 10) / 10;
			const pct = Math.round((bar.value / chart.max) * 1000) / 10;
			return `<g class="books-row" data-chart-bar="${index}" data-emphasis="${marked.has(index)}" data-width-pct="${pct}"><text class="chart-label" x="${left - 10}" y="${y + 15}" text-anchor="end">${esc(svgText(bar.label, 18))}</text><rect class="chart-bar" x="${left}" y="${y + 2}" width="${barW}" height="18" rx="4"/><text class="chart-val" x="${left + trackW + 10}" y="${y + 15}" text-anchor="start">${esc(fmt(bar.value))}</text></g>`;
		})
		.join("");

	return `<svg class="chart-svg" viewBox="0 0 420 ${height}" role="img" aria-label="${esc(label)}"><text class="chart-unit-svg" x="210" y="16" text-anchor="middle">${esc(chart.unit)}</text>${grid}${rows}</svg>`;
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
	2: [24, 96],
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
		[160, 166],
		[270, 44],
		[380, 166],
	],
	4: [
		[176, 48],
		[364, 48],
		[364, 172],
		[176, 172],
	],
};

function splitTwoLines(text: string, maxLen = 17): [string, string] {
	if (text.length <= Math.min(14, maxLen)) return [text, ""];
	const mid = Math.ceil(text.length / 2);
	let split = text.lastIndexOf(" ", mid + 3);
	if (split <= 0) split = text.indexOf(" ", mid - 3);
	if (split <= 0) return [svgText(text, maxLen), ""];
	return [svgText(text.slice(0, split), maxLen), svgText(text.slice(split + 1), maxLen)];
}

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
			const mx = (x1 + x2) / 2;
			const my = (y1 + y2) / 2;
			const [x, y, anchor] =
				y1 === y2
					? [mx, y1 < 110 ? y1 - 25 : y1 + 33, "middle"]
					: x1 === x2
						? [x1 < 270 ? x1 - 14 : x1 + 14, my, x1 < 270 ? "end" : "start"]
						: data.figures.length === 3
							? [mx < 270 ? mx - 14 : mx + 14, my - 2, mx < 270 ? "end" : "start"]
							: [mx, my - 10, "middle"];
			const [l1, l2] =
				x1 === x2 || (data.figures.length === 3 && y1 !== y2)
					? splitTwoLines(relation.label)
					: [svgText(relation.label, 28), ""];
			const ty = l2 ? y - 4 : y + 4;
			return `<g class="relation" data-relation="${index}" data-emphasis="${index === selection}"><line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}"/><text x="${x}" y="${ty}" text-anchor="${anchor}">${esc(l1)}${l2 ? `<tspan x="${x}" dy="14">${esc(l2)}</tspan>` : ""}</text></g>`;
		})
		.join("");
	const figures = data.figures
		.map((name, index) => {
			const [x, y] = places[index];
			const shortName = svgText(name, 18);
			const width = Math.min(144, Math.max(80, Math.round(shortName.length * 7.6 + 24)));
			return `<g class="figure"><rect x="${x - width / 2}" y="${y - 16}" width="${width}" height="32" rx="16"/><text x="${x}" y="${y + 5}" text-anchor="middle">${esc(shortName)}</text></g>`;
		})
		.join("");
	return `<svg class="constellation" viewBox="0 0 540 220" role="img" aria-label="${esc(`Figurenkonstellation. ${label}.`)}">${lines}${figures}</svg>`;
}

/** Live timeline SVG highlighting the active station of the selected step. */
export function timeline(data: TimelineData, selection: number): string {
	const active = selection >= 0 ? data.active[selection] : -1;
	const count = data.points.length;
	const xs =
		count === 4
			? [58, 166, 274, 382]
			: count === 3
				? [78, 220, 362]
				: data.points.map((_, i) => 60 + (i * 320) / Math.max(1, count - 1));
	// Five stations leave 80 units between neighbours, too little for a two-line
	// label. Their labels therefore alternate between two rows, so that only
	// every second label shares a row and none runs into its neighbour.
	const staggered = count > 4;
	const rowY = (index: number) => (staggered && index % 2 === 1 ? 100 : 68);
	const height = staggered ? 124 : 96;
	const segments = xs
		.slice(0, -1)
		.map(
			(x, i) =>
				`<line class="timeline-track" x1="${x + 17}" y1="34" x2="${xs[i + 1] - 17}" y2="34"/>`,
		)
		.join("");
	const nodes = data.points
		.map((point, index) => {
			const cx = xs[index];
			const isActive = index === active;
			const [l1, l2] = splitTwoLines(point, staggered ? 18 : 17);
			return `<g class="model-time-point ${isActive ? "time-active" : ""}" data-time-point="${index}" data-active="${isActive}">${isActive ? `<circle class="timeline-halo" cx="${cx}" cy="34" r="20"/>` : ""}<circle class="timeline-dot" cx="${cx}" cy="34" r="14"/><text class="timeline-num" x="${cx}" y="38" text-anchor="middle">${index + 1}</text><text class="timeline-label" x="${cx}" y="${rowY(index)}" text-anchor="middle">${esc(l1)}${l2 ? `<tspan x="${cx}" dy="15">${esc(l2)}</tspan>` : ""}</text></g>`;
		})
		.join("");
	return `<svg class="timeline-svg" viewBox="0 0 440 ${height}" role="img" aria-label="${esc(`Ablauf: ${data.points.join(", ")}`)}">${segments}${nodes}</svg>`;
}

/** Live branching SVG for comparison lessons. */
function comparisonSvg(lesson: Lesson, selection: number): string {
	const rootLabel = svgText(
		lesson.visual.initial.blocks[0]?.label ?? "Ausgangsfrage",
		24,
	);
	const targets = [70, 210, 350];
	const paths = lesson.visual.steps
		.map((step, i) => {
			const tx = targets[i];
			const active = i === selection;
			return `<g class="schematic-branch" data-emphasis="${active}"><path class="schematic-line" d="M210 38 C210 52, ${tx} 46, ${tx} 64"/><rect class="schematic-node" x="${tx - 66}" y="64" width="132" height="36" rx="8"/><text class="schematic-caption" x="${tx}" y="86" text-anchor="middle">${esc(svgText(step.label, 20))}</text></g>`;
		})
		.join("");
	return `<svg class="schematic-svg" viewBox="0 0 420 110" aria-hidden="true"><rect class="schematic-root" x="115" y="10" width="190" height="28" rx="14"/><text class="schematic-root-text" x="210" y="28" text-anchor="middle">${esc(rootLabel)}</text>${paths}</svg>`;
}

/** Live dependency/cohesion arc diagram for sentence and verse lessons. */
function sentenceSvg(blocks: ModelBlock[], selection: number): string {
	const count = Math.max(1, blocks.length);
	const gap = 10;
	const usable = 400 - gap * (count - 1);
	const w = Math.floor(usable / count);
	const totalW = w * count + gap * (count - 1);
	const startX = Math.round((420 - totalW) / 2);
	const arcs = blocks
		.slice(0, -1)
		.map((_, i) => {
			const x1 = startX + i * (w + gap) + w / 2;
			const x2 = startX + (i + 1) * (w + gap) + w / 2;
			const xm = (x1 + x2) / 2;
			return `<path class="schematic-arc ${selection >= 0 ? "arc-active" : ""}" d="M${x1} 42 Q${xm} 16 ${x2} 42"/>`;
		})
		.join("");
	const nodes = blocks
		.map((block, i) => {
			const x = startX + i * (w + gap);
			return `<g class="schematic-pill tone-${esc(block.tone)}"><rect class="schematic-node" x="${x}" y="42" width="${w}" height="46" rx="8"/><line class="schematic-accent-bar" x1="${x + 4}" y1="44" x2="${x + w - 4}" y2="44"/><text class="schematic-meta" x="${x + w / 2}" y="60" text-anchor="middle">${esc(svgText(block.label, 14))}</text><text class="schematic-caption" x="${x + w / 2}" y="77" text-anchor="middle">${esc(svgText(block.text, Math.max(8, Math.floor(w / 7.5))))}</text></g>`;
		})
		.join("");
	return `<svg class="schematic-svg" viewBox="0 0 420 98" aria-hidden="true">${arcs}${nodes}</svg>`;
}

/** Live hierarchical tree SVG for outline lessons. */
function outlineSvg(blocks: ModelBlock[], selection: number): string {
	const rowH = 22;
	const height = Math.max(86, blocks.length * rowH + 18);
	const items = blocks
		.map((block, i) => {
			const depth = block.tone.endsWith("depth-2")
				? 2
				: block.tone.endsWith("depth-1")
					? 1
					: 0;
			const x = 18 + depth * 28;
			const y = 10 + i * rowH;
			const connector =
				depth > 0
					? `<path class="schematic-tree-line" d="M${x - 14} ${y - 4} V${y + 9} H${x}"/>`
					: "";
			return `<g class="schematic-outline-row tone-${esc(block.tone)}" data-emphasis="${selection >= 0}">${connector}<rect class="schematic-node" x="${x}" y="${y}" width="38" height="17" rx="4"/><text class="schematic-meta" x="${x + 19}" y="${y + 12}" text-anchor="middle">${esc(block.label)}</text><text class="schematic-outline-text" x="${x + 46}" y="${y + 12}" text-anchor="start">${esc(svgText(block.text, 40 - depth * 4))}</text></g>`;
		})
		.join("");
	return `<svg class="schematic-svg" viewBox="0 0 420 ${height}" aria-hidden="true">${items}</svg>`;
}

export function renderLanguageModel(lesson: Lesson, selection = -1): string {
	const blocks = modelBlocks(lesson, selection);
	const { kind, chart, frames, timeline: points } = lesson.visual;
	let graphic = "";
	if (kind === "chart" && chart) graphic = barChart(chart, selection);
	else if (kind === "storyboard" && frames)
		graphic = storyboard(frames, selection);
	else if (kind === "constellation" && lesson.visual.constellation)
		graphic = constellation(lesson.visual.constellation, selection);
	else if (kind === "timeline" && points) graphic = timeline(points, selection);
	else if (kind === "comparison") graphic = comparisonSvg(lesson, selection);
	else if (kind === "sentence") graphic = sentenceSvg(blocks, selection);
	else if (kind === "outline") graphic = outlineSvg(blocks, selection);

	return `${graphic}<div class="language-model model-${kind}" data-language-model role="group" aria-label="Beispiel">${blocks.map((block) => `<div class="model-block tone-${esc(block.tone)}"><span class="model-label">${esc(block.label)}</span><strong>${esc(block.text)}</strong></div>`).join("")}</div>`;
}

export function renderModelGoals(
	lesson: Lesson,
	selections: ReadonlySet<number> = new Set(),
): string {
	const reached = exploredGoals(selections);
	return `<div class="model-goals" data-model-goals><p class="small">${reached.filter(Boolean).length} von 3 Varianten erkundet</p><ul>${lesson.visual.steps.map((step, i) => `<li class="model-goal" data-model-reached="${reached[i]}"><span aria-hidden="true">${reached[i] ? "✓" : "○"}</span> ${esc(step.label)}</li>`).join("")}</ul></div>`;
}
