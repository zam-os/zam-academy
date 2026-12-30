// The start page: a town under construction. The railway winds down through
// six districts, one for each area of the curriculum, and every lesson has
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
}
const [WIDTH, ROW] = [420, 92];
/** The pavement of a row; its railway runs just below. */
const ground = (row: number): number => row * ROW + 74;

interface Area {
	name: string;
	/** Lots per row, top row first. */
	rows: number[];
	/** Left edge and width in percent. */
	left?: number;
	width?: number;
	/** Where its railway sign hangs: above low buildings, so roofs stay free. */
	sign: string;
	/** The lesson whose building marks the district in the list. */
	emblem: string;
	wall: string;
	far: string;
}
export const AREAS: Record<number, Area> = {
	"1": {
		name: "Zahlen",
		rows: [5, 4, 5, 5],
		emblem: "rz-1-warum-brueche",
		sign: "left:.4rem",
		wall: "#c7e9ef",
		far: "#8bb7cf",
	},
	"2": {
		name: "Spiegelung",
		rows: [3, 3],
		emblem: "as-1-eigenschaften",
		sign: "left:.4rem",
		wall: "#e1ddfa",
		far: "#aea5d3",
	},
	"3": {
		name: "Flächen",
		rows: [3, 3],
		emblem: "fl-1-parallelogramm",
		sign: "left:.4rem",
		wall: "#d7f0d7",
		far: "#9bc99d",
	},
	"4": {
		name: "Körper",
		rows: [4],
		emblem: "rg-1-rauminhalt",
		sign: "left:.4rem",
		wall: "#fee2c7",
		far: "#f7b991",
	},
	"5": {
		name: "Terme",
		rows: [4, 3],
		emblem: "tg-1-terme-aufstellen",
		sign: "left:.4rem",
		wall: "#f9efc2",
		far: "#f4ce81",
	},
	"6": {
		name: "Zuordnungen",
		rows: [5],
		emblem: "dp-1-zuordnungen",
		sign: "left:.4rem",
		wall: "#d2e6ff",
		far: "#9abde5",
	},
};
const ROWS = Object.values(AREAS).reduce((total, area) => total + area.rows.length, 0);
const HEIGHT = ROWS * ROW;
const firstRow = (area: number) =>
	Object.values(AREAS)
		.slice(0, area - 1)
		.reduce((sum, a) => sum + a.rows.length, 0);
/** Along the railway the train reverses direction after each terrace. */
export const STOPS: [number, number][] = Object.values(AREAS)
	.flatMap((a) => a.rows)
	.flatMap((n, row) =>
		Array.from({ length: n }, (_, i): [number, number] => [
			210 + (i - (n - 1) / 2) * (row % 2 ? -1 : 1) * Math.min(120, 390 / n),
			ground(row),
		]),
	);
/** The railway winds down the page and turns at the end of every row. */
const road = (rows: number, end: number): string =>
	`M-10 ${ground(0) + 9}${times(rows, (row) => `H${row % 2 ? 12 : 408}v${ROW}`)}H${end}`;
const lengthOf = (rows: number, end: number): number =>
	rows * (ROW + 396) + Math.abs(end - (rows % 2 ? 408 : 12));
const WHOLE = road(ROWS - 1, -10);

/** Far houses behind a row. */
const far = (
	x: number,
	w: number,
	y: number,
	colour: string,
	turned: boolean,
): string =>
	`<svg x="${x}" y="${y - 60}" width="${w}" height="60"><path transform="translate(${turned ? 420 : -x} 60)${turned ? " scale(-1 1)" : ""}" d="M0 0V-28h24v-12h20v18h16v-28h26v20h22v-10h28v24h18v-36h22v24h30v-14h22v20h20v-32h26v24h24v-12h28v20h22v-26h26v30h20v-14h26V0Z" fill="${colour}"/></svg>`;
const greenery = (y: number, xs: number[]): string =>
	xs
		.map((x) =>
			at(
				x,
				y,
				'<path d="M0 0V-10" stroke="#7d5638" stroke-width="2.600"/><circle cy="-15" r="7" fill="#6aa95c"/><circle cx="-4" cy="-12" r="4.500" fill="#6aa95c"/>',
			),
		)
		.join("");
const scenery = `${Object.entries(AREAS)
	.map(([id, { rows, left, width, wall, far: roofs }]) => {
		const w = width ? 210 : 420;
		const x = left ? 210 : 0;
		return rows
			.map((_, i) => {
				const row = firstRow(Number(id)) + i;
				return `<rect x="${x}" y="${row * ROW}" width="${w}" height="${ROW}" fill="${wall}"/><g transform="translate(0 ${row * ROW})"><path d="M0 72L91 12L171 68L260 5L367 64L420 35V74H0Z" fill="${roofs}"/><path d="M62 31L91 12L118 31L93 24L86 32L80 26ZM225 30L260 5L293 24L267 20L256 29L251 19Z" fill="#fffdf3"/></g>${far(x, w, ground(row), roofs, i % 2 === 1)}`;
			})
			.join("");
	})
	.join("")}
	${times(ROWS, (row) => `<rect y="${ground(row)}" width="420" height="${ROW - 74}" fill="#9ccba9"/>`)}
	<path d="${WHOLE}" fill="none" stroke="#9d8b7b" stroke-width="13" stroke-linejoin="round"/><path d="${WHOLE}" fill="none" stroke="#edfff6" stroke-width="7" stroke-dasharray="2 7" stroke-linecap="round"/>
	${greenery(ground(6), [46, 376])}${greenery(ground(9), [34, 386])}
 ${times(ROWS, (i) => at(i % 2 ? 25 : 395, ground(i), '<path d="M-14 0L0-40L14 0Z" fill="#287555"/><path d="M-9-13L0-44L10-13Z" fill="#499965"/>'))}`;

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
/** The railway is paved as far as the town is built, and a train runs on it. */
function paved(to: number): string {
	const row = to < 0 ? ROWS - 1 : Math.round((STOPS[to][1] - ground(0)) / ROW);
	const x = to < 0 ? -10 : STOPS[to][0];
	const built = road(row, x);
	const share = (100 * lengthOf(row, x)) / lengthOf(ROWS - 1, -10);
	const train = `<g class="shuttle" style="offset-path:path('${WHOLE}');--to:${share.toFixed(1)}%;--time:${(3 + share / 4).toFixed(1)}s"><rect x="-13" y="-10" width="27" height="13" rx="4" fill="#c2402c"/><path d="M-10-6H-4M-2-6H4M6-6H11" stroke="white" stroke-width="4"/><circle cx="-8" cy="3" r="3" fill="#282d32"/><circle cx="8" cy="3" r="3" fill="#282d32"/></g>`;
	return `<path d="${built}" fill="none" stroke="#544a40" stroke-width="13" stroke-linejoin="round"/><path d="${built}" fill="none" stroke="#f6f1e4" stroke-width="1.600" stroke-dasharray="7 7"/>${to === 0 ? "" : train}`;
}
/** A finished district hangs out its flags. */
const flags = (x: number, w: number, y: number): string =>
	`<path d="M${x} ${y}Q${x + w / 2} ${y + 13} ${x + w} ${y}" fill="none" stroke="#5f4a34" stroke-width="1.200"/>${times(
		Math.floor(w / 21),
		(i) => {
			const t = (i + 0.5) / Math.floor(w / 21);
			const fy = y + 26 * t * (1 - t);
			return `<path d="M${(x + t * w - 5).toFixed(1)} ${fy.toFixed(1)}h10l-5 9Z" fill="${["#d2432f", "#f7b52c", "#2c7d42", "#2563a8"][i % 4]}"/>`;
		},
	)}`;
function map(state: WayState): string {
	const { stages, lessons, done, next, open } = state;
	const here = next ? lessons.indexOf(next) : -1;
	// With every building in place the two stand at the end of the railway.
	const [x, y] = next ? STOPS[here] : [66, ground(ROWS - 1)];
	const pair = `<g class="here">${at(x - 21, y + 7, figure("juna"), 0.19)}${at(x - 3, y + 8, figure("mika"), 0.19)}</g>`;
	const count = (stage: Stage) =>
		stage.lessons.filter((lesson) => done(lesson.id)).length;
	const festive = stages
		.filter((stage) => count(stage) === stage.lessons.length)
		.map(({ stageNumber: n }) =>
			flags(AREAS[n].left ? 214 : 4, AREAS[n].width ? 202 : 412, firstRow(n) * ROW + 4),
		)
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
	const head = "<h1>Bau die Bergstadt!</h1>";
	if (!begun)
		return `${head}${says("juna", "Ich bin Juna. Vom Tal bis zur Sternwarte fehlen uns 47 Bauwerke.")}${says("mika", "Und ich bin Mika. Mit jeder Lektion wächst unsere *Stadt*.")}`;
	return `${head}${says("juna", next ? `Hier geht es weiter: ${studioLesson(next.id).topic}.` : "Die Bergbahn fährt bis zum Gipfel!")}${tray}`;
}

export function wayHtml(state: WayState): string {
	const { stages, lessons, done, next, open, begun } = state;
	const call = !begun ? "Los geht’s" : next ? "Weiter" : "Noch einmal vertiefen";
	const ready = lessons.filter((l) => done(l.id));
	return `${state.notice}
	<section class="journey"><div class="journey-text">${greeting(state)}<button type="button" class="button accent" id="continue">${call} →</button>${next ? `<p class="next">Nächste Lektion: ${esc(studioLesson(next.id).topic)}</p>` : ""}</div>${map(state)}</section>
	<div class="path-heading"><h2 id="lessons-title">Lektionen</h2><button type="button" class="button secondary" id="all-rooms" aria-pressed="false">Alle Viertel zeigen</button></div>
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
	${ready.length ? `<section class="album" aria-labelledby="album-title"><h2 id="album-title">Dein Stadtatlas</h2><div class="album-strip" tabindex="0" role="group" aria-label="Pläne im Stadtatlas">${ready.map((l) => planPage(l, studioLesson(l.id), state.plan(l.id))).join("")}</div></section>` : ""}`;
}

/** Choosing a district shows its lessons; the list of all stays one tap away. */
export function bindWay(main: HTMLElement, chosen: (stage: string) => void): void {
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
			main.querySelector("#lessons-title")?.scrollIntoView({ block: "nearest" });
		});
	every?.addEventListener("click", () =>
		show(
			every.getAttribute("aria-pressed") === "true"
				? (sites[0]?.dataset.room ?? null)
				: null,
		),
	);
}
