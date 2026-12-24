// The start page: a journey across the British Isles. Each stage is a stop on
// the map, the route grows with finished lessons, and every finished lesson
// leaves a picture postcard. Drawn from stored progress only.
import { esc } from "../practice";
import type { Lesson, Stage } from "../types";
import { studioLesson } from "./content";
import { head } from "./people";
import { isles } from "./scenes/map";
import { at, pictureHtml } from "./scenes/picture";
import { STOPS } from "./stops";

export interface JourneyState {
	stages: Stage[];
	lessons: Lesson[];
	done: (id: string) => boolean;
	stars: (lesson: Lesson) => string;
	next?: Lesson;
	open: string;
	notice: string;
	levelSelect: string;
}
/** The map stands 44 units from the left and 6 from the top of the sea. */
const [LEFT, TOP, WIDTH, HEIGHT] = [44, 6, 400, 412];

const wave = (x: number, y: number): string =>
	`<path d="M${x} ${y}q5-6 10 0t10 0 10 0" fill="none" stroke="#fff" stroke-width="2.4" stroke-linecap="round" opacity=".55"/>`;
const ship = `<path d="M-16 4H16L10 13H-10Z" fill="#a8493c"/><path d="M-1 2V-20" stroke="#5c4632" stroke-width="2.4"/><path d="M1-19C17-14 16-2 1 0Z" fill="#fff"/>`;
const plane = `<path d="M-20 0C-6-5 10-5 20 0 10 4-6 4-20 0Z" fill="#fff"/><path d="M-3-1L-12-14H-6L6-2ZM-3 1L-12 14H-6L6 2ZM-17-1L-22-8H-18L-12-1Z" fill="#c9dbe8"/>`;

/** Mia and Leo look over the pin of the stop where the journey goes on. */
const travellers = `<svg class="here" viewBox="-76 -46 152 92" aria-hidden="true">${at(-34, 4, head("mia"))}${at(34, 6, head("leo"))}</svg>`;

/** The way from stop to stop: solid as far as the stops are finished. */
function route(share: number[]): string {
	const points = Object.values(STOPS).map((s) => s.at);
	return points
		.slice(1)
		.map(([x, y], i) => {
			const [fx, fy] = points[i];
			const d = `M${fx} ${fy}Q${(fx + x) / 2 + (y - fy) * 0.16} ${(fy + y) / 2 - (x - fx) * 0.16} ${x} ${y}`;
			return `<path d="${d}" pathLength="100" fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round" stroke-dasharray="1 7"/><path class="way" d="${d}" pathLength="100" fill="none" stroke="#b8332a" stroke-width="5" stroke-linecap="round" stroke-dasharray="${Math.round(share[i] * 100)} 200" ${share[i] ? "" : 'opacity="0"'}/>`;
		})
		.join("");
}
function map(state: JourneyState): string {
	const { stages, lessons, done, next, open } = state;
	const own = stages.map((stage) => lessons.filter((l) => l.stage === stage.id));
	const share = own.map((ls) => ls.filter((l) => done(l.id)).length / ls.length);
	const here = next?.stage ?? stages[stages.length - 1].id;
	const pins = stages
		.map((stage, i) => {
			const stop = STOPS[stage.id];
			const left = ((stop.at[0] + LEFT) / WIDTH) * 100;
			const top = ((stop.at[1] + TOP) / HEIGHT) * 100;
			const count = own[i].filter((l) => done(l.id)).length;
			return `<button type="button" class="stop ${stop.side} ${share[i] === 1 ? "full" : ""}" data-stage="${stage.id}" data-room="${stage.id}" aria-pressed="${stage.id === open}" style="left:${left.toFixed(1)}%;top:${top.toFixed(1)}%;--share:${share[i].toFixed(3)}"><svg viewBox="-54 -58 108 108" aria-hidden="true">${stop.sign}</svg>${stage.id === here ? travellers : ""}<span>${stop.short ?? stop.name} <small>${count}/${own[i].length}</small></span></button>`;
		})
		.join("");
	return `<div class="map"><svg viewBox="0 0 ${WIDTH} ${HEIGHT}" aria-hidden="true"><defs><linearGradient id="sea" x2="0" y2="1"><stop stop-color="#7cc3de"/><stop offset="1" stop-color="#4f9fc6"/></linearGradient></defs><rect width="${WIDTH}" height="${HEIGHT}" fill="url(#sea)"/><path d="M400 338C376 350 356 372 330 382 316 392 300 412 296 412H400Z" fill="#e4dcc3"/>${wave(24, 60)}${wave(70, 116)}${wave(330, 120)}${wave(20, 300)}${wave(104, 380)}${wave(352, 218)}<g class="drift">${at(66, 372, ship)}</g><g class="drift">${at(338, 60, plane, 1, -14)}</g><g transform="translate(${LEFT} ${TOP})"><g transform="translate(2 5)" opacity=".18">${isles({ england: "#000", scotland: "#000", wales: "#000", northern: "#000", ireland: "#000" })}</g>${isles()}${route(share)}</g></svg>${pins}</div>`;
}

export function journeyHtml(state: JourneyState): string {
	const { stages, lessons, done, next, open } = state;
	const of = (id: string) => lessons.filter((l) => l.stage === id);
	const cards = lessons.filter((l) => done(l.id)).length;
	const stopOf = next ? STOPS[next.stage].name : "";
	return `${state.notice}
	<section class="journey"><div class="journey-text"><h1>Quer über die Britischen Inseln</h1><p>Reise mit Mia und Leo. Jede fertige Lektion wird eine Postkarte.</p><p class="tray"><b>${cards}</b> von ${lessons.length} Postkarten</p><button type="button" class="button accent" id="continue">${next ? `Weiter in ${stopOf === "Oakfield School" ? "der Oakfield School" : stopOf}` : "Noch einmal vertiefen"} →</button>${next ? `<p class="next" lang="en">${esc(next.title)}</p>` : ""}</div>${map(state)}</section>
	<div class="path-heading"><h2 id="lessons-title">Lektionen</h2><button type="button" class="button secondary" id="all-rooms" aria-pressed="false">Alle Orte zeigen</button>${state.levelSelect}</div>
	<div class="stages">${stages
		.map((stage) => {
			const own = of(stage.id);
			return `<section class="stage" data-stage="${stage.id}" ${stage.id === open ? "" : "hidden"}><div class="stage-header"><svg class="stage-sign" viewBox="-54 -58 108 108" aria-hidden="true">${STOPS[stage.id].sign}</svg><div><h3>${STOPS[stage.id].name}</h3><span class="small">${esc(stage.title)}</span></div><span class="stage-count">${own.filter((l) => done(l.id)).length}/${own.length}</span></div><ol>${own
				.map((l, i) => {
					const complete = done(l.id);
					const studio = studioLesson(l.id);
					return `<li><button type="button" class="lesson-link ${complete ? "complete" : ""}" data-lesson="${l.id}">${complete ? `<span class="lesson-card">${pictureHtml(studio.picture, studio.finalLook)}</span>` : ""}<span class="lesson-line"><span class="lesson-dot" aria-hidden="true">${complete ? "✓" : i + 1}</span><span><strong lang="en">${esc(l.title)}</strong><small>${esc(studio.topic)}</small>${state.stars(l)}</span></span></button></li>`;
				})
				.join("")}</ol></section>`;
		})
		.join("")}</div>`;
}

/** Choosing a stop shows its lessons; the list of all stays one tap away. */
export function bindJourney(
	main: HTMLElement,
	chosen: (stage: string) => void,
): void {
	const stops = [...main.querySelectorAll<HTMLElement>("[data-room]")];
	const lists = [...main.querySelectorAll<HTMLElement>(".stage")];
	const every = main.querySelector<HTMLElement>("#all-rooms");
	const show = (stage: string | null) => {
		for (const list of lists)
			list.hidden = stage !== null && list.dataset.stage !== stage;
		for (const stop of stops)
			stop.setAttribute("aria-pressed", String(stop.dataset.room === stage));
		every?.setAttribute("aria-pressed", String(stage === null));
	};
	for (const stop of stops)
		stop.addEventListener("click", () => {
			const stage = stop.dataset.room ?? "";
			show(stage);
			chosen(stage);
			main
				.querySelector("#lessons-title")
				?.scrollIntoView({ block: "nearest" });
		});
	every?.addEventListener("click", () =>
		show(
			every.getAttribute("aria-pressed") === "true"
				? (stops[0]?.dataset.room ?? null)
				: null,
		),
	);
}
