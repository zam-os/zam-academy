// The start page: a town under construction. The street winds down through
// seven districts, one for each area of the curriculum, and every lesson has
// a lot beside it. A finished lesson puts its building there and a page into
// the child's folder. Everything is drawn from the stored progress.
import type { LabValues, Lesson, Stage } from "../model/types";
import { esc } from "../practice";
import { building, buildingIcon, buildingName } from "./buildings";
import { studioLesson } from "./content";
import { planPage } from "./folder";
import { figure, NAMES, portrait, type Who } from "./people";
import { rich } from "./rich";
import { crane } from "./scenes/city";
import { times } from "./scenes/ink";
import { at } from "./scenes/picture";

export interface WayState {
	stages: Stage[];
	lessons: Lesson[];
	done: (id: string) => boolean;
	stars: (lesson: Lesson) => string;
	/** What the child has built in a lesson. */
	plan: (id: string) => LabValues | undefined;
	next?: Lesson;
	/** False on the very first visit. */
	begun: boolean;
	/** The lesson that has just brought its building. */
	arrival?: Lesson;
	open: string;
	notice: string;
	levelSelect: string;
}
const [WIDTH, HEIGHT, ROW] = [420, 736, 92];
/** The pavement of a row; its street runs just below. */
const ground = (row: number): number => row * ROW + 74;

interface Area {
	name: string;
	/** Lots per row, top row first. */
	rows: number[];
	/** Left edge and width in percent; two districts share the last row. */
	left?: number;
	width?: number;
	/** Where its street sign hangs: above low buildings, so roofs stay free. */
	sign: string;
	/** The lesson whose building marks the district in the list. */
	emblem: string;
	wall: string;
	far: string;
}
export const AREAS: Record<number, Area> = {
	1: { name: "Zahlen", rows: [5, 4], sign: "left:25%", emblem: "nz-1-zahlenmenge", wall: "#d9ecf7", far: "#bcd9ea" },
	2: { name: "Minuszahlen", rows: [3], sign: "left:.4rem", emblem: "gz-1-negative-zahlen", wall: "#e4e3f6", far: "#cbc9ea" },
	3: { name: "Formen", rows: [4, 3], sign: "left:.4rem", emblem: "ge-1-grundbegriffe", wall: "#e0f1d6", far: "#c2e0b2" },
	4: { name: "Flächen", rows: [4], sign: "left:30%", emblem: "uf-3-flaechen-vergleichen", wall: "#fbe6d3", far: "#f1cdae" },
	5: { name: "Größen", rows: [5], sign: "left:.4rem", emblem: "gr-7-sachaufgaben", wall: "#fdf0c4", far: "#f1dc97" },
	6: { name: "Daten", rows: [2], left: 50, width: 50, sign: "right:.4rem", emblem: "da-1-diagramme", wall: "#f6dfe8", far: "#e8c0d0" },
	7: { name: "Gleichungen", rows: [2], width: 50, sign: "left:.4rem", emblem: "gl-zahlenraetsel", wall: "#d8efe8", far: "#b4dccf" },
};
/** Where the lots of a row lie, from left to right. */
const SPREAD: Record<number, number[]> = {
	5: [48, 127, 206, 285, 364],
	4: [60, 158, 256, 354],
	3: [78, 206, 334],
	2: [52, 154],
};
/** Rows with an odd number are walked from right to left. */
const lots = (row: number, count: number, shift = 0): [number, number][] => {
	const xs = SPREAD[count].map((x) => x + shift);
	return (row % 2 ? xs.reverse() : xs).map((x) => [x, ground(row)]);
};
/** The lots in the order of the lessons. */
export const STOPS: [number, number][] = [
	...lots(0, 5),
	...lots(1, 4),
	...lots(2, 3),
	...lots(3, 4),
	...lots(4, 3),
	...lots(5, 4),
	...lots(6, 5),
	...lots(7, 2, 208),
	...lots(7, 2),
];
/** The top row of a district. */
const firstRow = (area: number): number => [0, 0, 2, 3, 5, 6, 7, 7][area];
const ROWS = 8;
/** The street winds down the page and turns at the end of every row. */
const road = (rows: number, end: number): string =>
	`M-10 ${ground(0) + 9}${times(rows, (row) => `H${row % 2 ? 12 : 408}v${ROW}`)}H${end}`;
const lengthOf = (rows: number, end: number): number =>
	rows * (ROW + 396) + Math.abs(end - (rows % 2 ? 408 : 12));
const WHOLE = road(ROWS - 1, -10);

/** Far houses behind a row. */
const far = (x: number, w: number, y: number, colour: string, turned: boolean): string =>
	`<svg x="${x}" y="${y - 60}" width="${w}" height="60"><path transform="translate(${turned ? 420 : -x} 60)${turned ? " scale(-1 1)" : ""}" d="M0 0V-28h24v-12h20v18h16v-28h26v20h22v-10h28v24h18v-36h22v24h30v-14h22v20h20v-32h26v24h24v-12h28v20h22v-26h26v30h20v-14h26V0Z" fill="${colour}"/></svg>`;
const greenery = (y: number, xs: number[]): string =>
	xs.map((x) => at(x, y, '<path d="M0 0V-10" stroke="#7d5638" stroke-width="2.600"/><circle cy="-15" r="7" fill="#6aa95c"/><circle cx="-4" cy="-12" r="4.500" fill="#6aa95c"/>')).join("");
const scenery = `${Object.entries(AREAS)
	.map(([id, { rows, left, width, wall, far: roofs }]) => {
		const w = width ? 210 : 420;
		const x = left ? 210 : 0;
		return rows
			.map((_, i) => {
				const row = firstRow(Number(id)) + i;
				return `<rect x="${x}" y="${row * ROW}" width="${w}" height="${ROW}" fill="${wall}"/>${far(x, w, ground(row), roofs, i % 2 === 1)}`;
			})
			.join("");
	})
	.join("")}
	${times(ROWS, (row) => `<rect y="${ground(row)}" width="420" height="${ROW - 74}" fill="#d9d2c4"/>`)}
	<path d="${WHOLE}" fill="none" stroke="#cbb088" stroke-width="13" stroke-linejoin="round"/><path d="${WHOLE}" fill="none" stroke="#b3966b" stroke-width="2" stroke-dasharray="1 9" stroke-linecap="round"/>
	${greenery(ground(2), [142, 270])}${greenery(ground(4), [142, 270])}${greenery(ground(3), [109, 305])}${greenery(ground(7), [103, 209, 311])}
	<g fill="#fff" opacity=".85"><path d="M96 20a7 7 0 0 1 3-13 11 11 0 0 1 20-2 8 8 0 0 1 12 6 6 6 0 0 1 0 9Z"/></g>`;

const lot = `<path class="lot" d="M-34 0L-28-9H28L34 0Z" fill="#c9a878" stroke="#fffdf6" stroke-width="1.800" stroke-dasharray="4 3"/>`;
function stops(state: WayState): string {
	const { lessons, done, next, arrival } = state;
	return lessons
		.map((lesson, i) => {
			const [x, y] = STOPS[i];
			const complete = done(lesson.id);
			const art = `<g transform="scale(.57)">${building(lesson.id)}</g>`;
			const inside = complete
				? `<g class="${arrival?.id === lesson.id ? "drop" : ""}">${art}</g>`
				: `${lot}<g opacity=".2">${art}</g>`;
			const site =
				lesson === next
					? `<g class="pulse"><path d="M-36 2V-9H36V2Z" fill="none" stroke="#e8702a" stroke-width="3.500" stroke-linejoin="round"/></g>${at(20, 0, crane(280, 170, 70), 0.2)}`
					: "";
			return at(
				x,
				y,
				`<g class="stop" data-lesson="${lesson.id}"><title>${esc(lesson.title)}</title><rect x="-37" y="-66" width="74" height="72" fill="transparent"/>${inside}${site}</g>`,
			);
		})
		.join("");
}
/** The street is paved as far as the town is built, and a tram runs on it. */
function paved(to: number): string {
	const row = to < 0 ? ROWS - 1 : Math.round((STOPS[to][1] - ground(0)) / ROW);
	const x = to < 0 ? -10 : STOPS[to][0];
	const built = road(row, x);
	const share = (100 * lengthOf(row, x)) / lengthOf(ROWS - 1, -10);
	const tram = `<g class="shuttle" style="offset-path:path('${WHOLE}');--to:${share.toFixed(1)}%;--time:${(3 + share / 4).toFixed(1)}s"><rect x="-13" y="-13" width="26" height="13" rx="3.500" fill="#d2432f"/><path d="M-10-10h5v5h-5ZM-2.500-10h5v5h-5ZM5-10h5v5H5Z" fill="#cfeaf5"/><path d="M-13-3.500H13" stroke="#fffdf6" stroke-width="1.500"/><circle cx="-7" r="2.200" fill="#23303f"/><circle cx="7" r="2.200" fill="#23303f"/></g>`;
	return `<path d="${built}" fill="none" stroke="#6b7480" stroke-width="13" stroke-linejoin="round"/><path d="${built}" fill="none" stroke="#f6f1e4" stroke-width="1.600" stroke-dasharray="7 7"/>${to === 0 ? "" : tram}`;
}
/** A finished district hangs out its flags. */
const flags = (x: number, w: number, y: number): string =>
	`<path d="M${x} ${y}Q${x + w / 2} ${y + 13} ${x + w} ${y}" fill="none" stroke="#5f4a34" stroke-width="1.200"/>${times(Math.floor(w / 21), (i) => {
		const t = (i + 0.5) / Math.floor(w / 21);
		const fy = y + 26 * t * (1 - t);
		return `<path d="M${(x + t * w - 5).toFixed(1)} ${fy.toFixed(1)}h10l-5 9Z" fill="${["#d2432f", "#f7b52c", "#2c7d42", "#2563a8"][i % 4]}"/>`;
	})}`;
function map(state: WayState): string {
	const { stages, lessons, done, next, open } = state;
	const here = next ? lessons.indexOf(next) : -1;
	// With every building in place the two stand at the end of the street.
	const [x, y] = next ? STOPS[here] : [103, ground(7)];
	const pair = `<g class="here">${at(x - 21, y + 7, figure("ida"), 0.19)}${at(x - 3, y + 8, figure("deniz"), 0.19)}</g>`;
	const count = (stage: Stage) =>
		stage.lessons.filter((lesson) => done(lesson.id)).length;
	const festive = stages
		.filter((stage) => count(stage) === stage.lessons.length)
		.map(({ stageNumber: n }) => flags(AREAS[n].left ? 214 : 4, AREAS[n].width ? 202 : 412, firstRow(n) * ROW + 4))
		.join("");
	const areas = stages
		.map((stage) => {
			const n = stage.stageNumber;
			const { name, rows, left = 0, width = 100, sign } = AREAS[n];
			const own = stage.lessons.length;
			return `<button type="button" class="site ${count(stage) === own ? "full" : ""}" data-stage="${n}" data-room="${n}" aria-pressed="${String(n) === open}" style="left:${left}%;width:${width}%;top:${((firstRow(n) * ROW * 100) / HEIGHT).toFixed(1)}%;height:${((rows.length * ROW * 100) / HEIGHT).toFixed(1)}%"><span style="${sign}">${name} <small>${count(stage)}/${own}</small></span></button>`;
		})
		.join("");
	const view = `viewBox="0 0 ${WIDTH} ${HEIGHT}" aria-hidden="true"`;
	return `<div class="map"><svg ${view}>${scenery}${paved(here)}${festive}</svg>${areas}<svg class="stops" ${view}>${stops(state)}${pair}</svg></div>`;
}

const says = (who: Who, text: string): string =>
	`<div class="bubble">${portrait(who)}<p><b class="who">${NAMES[who]}</b>${rich(text)}</p></div>`;
/** The first visit introduces the two; a return shows what has been added. */
function greeting(state: WayState): string {
	const { arrival, begun, next, lessons, stages, done } = state;
	const count = lessons.filter((l) => done(l.id)).length;
	const tray = `<p class="tray"><b>${count}</b> von ${lessons.length} Bauwerken stehen</p>`;
	if (arrival) {
		const stage = stages.find((s) => s.id === arrival.stageId);
		const whole = stage?.lessons.every((l) => done(l.id));
		return `<h1>${whole && stage ? `${esc(AREAS[stage.stageNumber].name)}: alles gebaut!` : `Neu gebaut: ${esc(buildingName(arrival.id))}!`}</h1><div class="laid">${planPage(arrival, studioLesson(arrival.id), state.plan(arrival.id))}</div>${tray}`;
	}
	const head = "<h1>Hier wächst deine Stadt!</h1>";
	if (!begun)
		return `${head}${says("ida", "Hallo! Ich bin Ida, zehn Jahre alt.")}${says("deniz", "Und ich bin Deniz, elf. Bau mit! Jede Lektion wird ein *Bauwerk* in deiner Stadt.")}`;
	return `${head}${says("ida", next ? `Hier geht es weiter: ${studioLesson(next.id).topic}.` : "Deine Stadt ist fertig! Stark!")}${tray}`;
}

export function wayHtml(state: WayState): string {
	const { stages, lessons, done, next, open, begun } = state;
	const call = !begun ? "Los geht’s" : next ? "Weiter" : "Noch einmal vertiefen";
	const ready = lessons.filter((l) => done(l.id));
	return `${state.notice}
	<section class="journey"><div class="journey-text">${greeting(state)}<button type="button" class="button accent" id="continue">${call} →</button>${next ? `<p class="next">Nächste Lektion: ${esc(studioLesson(next.id).topic)}</p>` : ""}</div>${map(state)}</section>
	<div class="path-heading"><h2 id="lessons-title">Lektionen</h2><button type="button" class="button secondary" id="all-rooms" aria-pressed="false">Alle Viertel zeigen</button>${state.levelSelect}</div>
	<div class="stages">${stages
		.map((stage) => {
			const n = String(stage.stageNumber);
			const own = stage.lessons;
			return `<section class="stage" data-stage="${n}" ${n === open ? "" : "hidden"}><div class="stage-header"><span class="stage-sign">${buildingIcon(AREAS[stage.stageNumber].emblem)}</span><div><h3>${esc(stage.title)}</h3><span class="small">Lernbereich ${n}</span></div><span class="stage-count">${own.filter((l) => done(l.id)).length}/${own.length}</span></div><ol>${own
				.map((l, i) => {
					const complete = done(l.id);
					return `<li><button type="button" class="lesson-link ${complete ? "complete" : ""}" data-lesson="${l.id}"><span class="lesson-line"><span class="lesson-dot" aria-hidden="true">${complete ? "✓" : i + 1}</span><span><strong>${esc(l.title.replace(/^\d+\.\d+ /, ""))}</strong><small>${esc(studioLesson(l.id).topic)}</small>${state.stars(l)}</span></span></button></li>`;
				})
				.join("")}</ol></section>`;
		})
		.join("")}</div>
	${ready.length ? `<section class="album" aria-labelledby="album-title"><h2 id="album-title">Dein Bauordner</h2><div class="album-strip" tabindex="0" role="group" aria-label="Pläne im Bauordner">${ready.map((l) => planPage(l, studioLesson(l.id), state.plan(l.id))).join("")}</div></section>` : ""}`;
}

/** Choosing a district shows its lessons; the list of all stays one tap away. */
export function bindWay(
	main: HTMLElement,
	chosen: (stage: string) => void,
): void {
	const sites = [...main.querySelectorAll<HTMLElement>("[data-room]")];
	const lists = [...main.querySelectorAll<HTMLElement>(".stage")];
	const every = main.querySelector<HTMLElement>("#all-rooms");
	const show = (stage: string | null) => {
		for (const list of lists)
			list.hidden = stage !== null && list.dataset.stage !== stage;
		for (const site of sites)
			site.setAttribute("aria-pressed", String(site.dataset.room === stage));
		every?.setAttribute("aria-pressed", String(stage === null));
	};
	for (const site of sites)
		site.addEventListener("click", () => {
			const stage = site.dataset.room ?? "";
			show(stage);
			chosen(stage);
			main
				.querySelector("#lessons-title")
				?.scrollIntoView({ block: "nearest" });
		});
	every?.addEventListener("click", () =>
		show(
			every.getAttribute("aria-pressed") === "true"
				? (sites[0]?.dataset.room ?? null)
				: null,
		),
	);
}
