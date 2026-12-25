// The start page: a balloon trip across the United Kingdom. Each stage is a
// stop on the map, the red route grows with finished lessons, and every
// finished lesson adds a postcard to the album. Drawn from stored progress.
import { esc } from "../practice";
import type { Lesson, Stage } from "../types";
import { studioLesson } from "./content";
import { head, NAMES, portrait, type Who } from "./people";
import { postcard } from "./postcard";
import { isles } from "./scenes/map";
import { at } from "./scenes/picture";
import { title } from "./rich";
import { STOPS } from "./stops";

export interface JourneyState {
	stages: Stage[];
	lessons: Lesson[];
	done: (id: string) => boolean;
	stars: (lesson: Lesson) => string;
	next?: Lesson;
	/** False on the very first visit. */
	begun: boolean;
	/** The lesson that has just added its postcard. */
	arrival?: Lesson;
	open: string;
	notice: string;
	levelSelect: string;
}
/** The islands stand 44 units from the left and 6 from the top of the sea. */
const [LEFT, TOP, WIDTH, HEIGHT] = [44, 6, 400, 412];

const wave = (x: number, y: number): string =>
	`<path d="M${x} ${y}q5-6 10 0t10 0 10 0" fill="none" stroke="#fff" stroke-width="2.4" stroke-linecap="round" opacity=".55"/>`;
const ship = `<path d="M-16 4H16L10 13H-10Z" fill="#a8493c"/><path d="M-1 2V-20" stroke="#5c4632" stroke-width="2.4"/><path d="M1-19C17-14 16-2 1 0Z" fill="#fff"/>`;
const gull = `<path d="M-14 0Q-7-9 0 0 7-9 14 0" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round"/>`;
const cloud = `<path d="M-30 10a12 12 0 0 1 4-23 19 19 0 0 1 35-5 13 13 0 0 1 21 10 10 10 0 0 1 1 18Z" fill="#fff" opacity=".82"/>`;

/** Mia and Sam float in their balloon above the stop where the trip goes on. */
const travellers = `<svg class="here" viewBox="-66 -150 132 172" aria-hidden="true"><path d="M0-148C44-148 66-116 60-84 55-58 34-40 22-24H-22C-34-40-55-58-60-84-66-116-44-148 0-148Z" fill="#d2423a"/><path d="M0-148C22-148 36-116 33-84 31-58 20-40 13-24H-13C-20-40-31-58-33-84-36-116-22-148 0-148Z" fill="#ffd35c"/><path d="M0-148C8-148 12-116 11-84 10-58 6-40 4-24H-4C-6-40-10-58-11-84-12-116-8-148 0-148Z" fill="#2f66b0"/><path d="M-60-88Q-30-74 0-74T60-88" fill="none" stroke="#fff" stroke-width="4" opacity=".75"/><path d="M-22-24L-28 4M22-24L28 4M-10-24V-8M10-24V-8" stroke="#5c4632" stroke-width="2.500"/>${at(-13, -2, head("mia"), 0.4)}${at(13, -1, head("sam"), 0.4)}<path d="M-32 6H32L27 20H-27Z" fill="#a8703a"/><path d="M-32 6H32" stroke="#6f4a2e" stroke-width="4" stroke-linecap="round"/><path d="M-18 8l2 12M-4 8v12M10 8l-1 12M22 8l-3 12" stroke="#7d5128" stroke-width="2"/></svg>`;

/** The way from stop to stop: red as far as the lessons are finished. */
function route(share: number[]): string {
	const points = Object.values(STOPS).map((s) => s.at);
	return points
		.slice(1)
		.map(([x, y], i) => {
			const [fx, fy] = points[i];
			const d = `M${fx} ${fy}Q${((fx + x) / 2 + (y - fy) * 0.12).toFixed(1)} ${((fy + y) / 2 - (x - fx) * 0.12).toFixed(1)} ${x} ${y}`;
			const built = Math.round(share[i] * 100);
			return `<path d="${d}" pathLength="100" fill="none" stroke="#fff" stroke-width="7" stroke-linecap="round" opacity=".85"/><path d="${d}" pathLength="100" fill="none" stroke="#a89a80" stroke-width="3" stroke-linecap="round" stroke-dasharray="1 4"/>${built ? `<path class="way" d="${d}" pathLength="100" fill="none" stroke="#b8332a" stroke-width="5" stroke-linecap="round" stroke-dasharray="${built} 200"/>` : ""}`;
		})
		.join("");
}
function map(state: JourneyState): string {
	const { stages, lessons, done, next, open, arrival } = state;
	const own = stages.map((stage) => lessons.filter((l) => l.stage === stage.id));
	const share = own.map((ls) => ls.filter((l) => done(l.id)).length / ls.length);
	const here = next?.stage ?? stages[stages.length - 1].id;
	const pins = stages
		.map((stage, i) => {
			const stop = STOPS[stage.id];
			const left = ((stop.at[0] + LEFT) / WIDTH) * 100;
			const top = ((stop.at[1] + TOP) / HEIGHT) * 100;
			const count = own[i].filter((l) => done(l.id)).length;
			return `<button type="button" class="stop ${stop.side} ${share[i] === 1 ? "full" : ""} ${arrival?.stage === stage.id ? "fresh" : ""}" data-stage="${stage.id}" data-room="${stage.id}" aria-pressed="${stage.id === open}" style="left:${left.toFixed(1)}%;top:${top.toFixed(1)}%;--share:${share[i].toFixed(3)}"><svg viewBox="-54 -58 108 108" aria-hidden="true">${stop.sign}</svg>${stage.id === here ? travellers : ""}<span>${stop.name} <small>${count}/${own[i].length}</small></span></button>`;
		})
		.join("");
	const shadow = { england: "#000", scotland: "#000", wales: "#000", northern: "#000", ireland: "#000" };
	return `<div class="map"><svg viewBox="0 0 ${WIDTH} ${HEIGHT}" aria-hidden="true"><defs><linearGradient id="sea" x2="0" y2="1"><stop stop-color="#8fd0e8"/><stop offset="1" stop-color="#5aa9d6"/></linearGradient></defs><rect width="${WIDTH}" height="${HEIGHT}" fill="url(#sea)"/><path d="M400 338C376 350 356 372 330 382 316 392 300 412 296 412H400Z" fill="#e4dcc3"/>${wave(24, 60)}${wave(70, 116)}${wave(330, 120)}${wave(14, 330)}${wave(104, 392)}${wave(352, 218)}<g class="drift">${at(72, 372, ship)}</g>${at(330, 200, gull, 0.8)}${at(352, 186, gull, 0.6)}<g transform="translate(${LEFT} ${TOP})"><g transform="translate(2 5)" opacity=".16">${isles(shadow)}</g>${isles()}${route(share)}</g><g class="drift">${at(338, 66, cloud)}</g><g class="drift">${at(62, 92, cloud, 0.8)}</g></svg>${pins}</div>`;
}

const says = (who: Who, text: string): string =>
	`<div class="bubble">${portrait(who)}<p><b class="who">${NAMES[who]}</b>${text}</p></div>`;
/** The first visit introduces the two; a return shows the new postcard. */
function greeting(state: JourneyState): string {
	const { arrival, begun, next, lessons, done } = state;
	const cards = lessons.filter((l) => done(l.id)).length;
	const count = `<p class="tray"><b>${cards}</b> von ${lessons.length} Postkarten im Album</p>`;
	if (arrival) {
		const whole = lessons
			.filter((l) => l.stage === arrival.stage)
			.every((l) => done(l.id));
		return `<h1>${whole ? `${STOPS[arrival.stage].name} geschafft!` : "Neue Postkarte!"}</h1><div class="print">${postcard(arrival, studioLesson(arrival.id))}</div>${count}`;
	}
	const head = "<h1>Im Ballon über die Inseln</h1>";
	if (!begun)
		return `${head}${says("mia", '<span lang="en">Hello!</span> Ich bin Mia, elf Jahre alt.')}${says("sam", '<span lang="en">Hi!</span> Und ich bin Sam, zehn. Wir fliegen mit dir im Ballon. Für jede Lektion bekommst du eine Postkarte.')}`;
	return `${head}${says("mia", next ? `Unser Ballon schwebt über ${STOPS[next.stage].name}.` : 'Wir sind überall gelandet. <span lang="en">Well done!</span>')}${count}`;
}

export function journeyHtml(state: JourneyState): string {
	const { stages, lessons, done, next, open, begun } = state;
	const of = (id: string) => lessons.filter((l) => l.stage === id);
	const call = !begun ? "Los geht’s" : next ? "Weiter" : "Noch einmal vertiefen";
	const cards = lessons.filter((l) => done(l.id)).reverse();
	return `${state.notice}
	<section class="journey"><div class="journey-text">${greeting(state)}<button type="button" class="button accent" id="continue">${call} →</button>${next ? `<p class="next">${STOPS[next.stage].name}: <span lang="en">${title(next.title)}</span></p>` : ""}</div>${map(state)}</section>
	<div class="path-heading"><h2 id="lessons-title">Lektionen</h2><button type="button" class="button secondary" id="all-rooms" aria-pressed="false">Alle Orte zeigen</button>${state.levelSelect}</div>
	<div class="stages">${stages
		.map((stage) => {
			const own = of(stage.id);
			return `<section class="stage" data-stage="${stage.id}" ${stage.id === open ? "" : "hidden"}><div class="stage-header"><svg class="stage-sign" viewBox="-54 -58 108 108" aria-hidden="true">${STOPS[stage.id].sign}</svg><div><h3>${STOPS[stage.id].name} <small>${STOPS[stage.id].part}</small></h3><span class="small">${esc(stage.title)}</span></div><span class="stage-count">${own.filter((l) => done(l.id)).length}/${own.length}</span></div><ol>${own
				.map((l, i) => {
					const complete = done(l.id);
					return `<li><button type="button" class="lesson-link ${complete ? "complete" : ""}" data-lesson="${l.id}"><span class="lesson-line"><span class="lesson-dot" aria-hidden="true">${complete ? "✓" : i + 1}</span><span><strong lang="en">${title(l.title)}</strong><small>${esc(studioLesson(l.id).topic)}</small>${state.stars(l)}</span></span></button></li>`;
				})
				.join("")}</ol></section>`;
		})
		.join("")}</div>
	${cards.length ? `<section class="album" aria-labelledby="album-title"><h2 id="album-title">Postkarten-Album</h2><div class="album-strip" tabindex="0" role="group" aria-label="Postkarten, neueste zuerst">${cards.map((l) => postcard(l, studioLesson(l.id))).join("")}</div></section>` : ""}`;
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
