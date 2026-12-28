// The start page: an illustrated harbour. Each stage is a
// stop on the map, the red route grows with finished lessons, and every
// finished lesson adds a postcard to the album. Drawn from stored progress.
import { esc } from "../practice";
import type { Lesson, Stage } from "../types";
import { head, NAMES, portrait, type Who } from "./people";
import { postcard } from "./postcard";

import { at } from "./art";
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
}
const [LEFT, TOP, WIDTH, HEIGHT] = [0, 0, 400, 404];
const wave = (x: number, y: number): string =>
	`<path d="M${x} ${y}q5-6 10 0t10 0 10 0" fill="none" stroke="#fff" stroke-width="2.4" stroke-linecap="round" opacity=".55"/>`;
const ship = `<path d="M-16 4H16L10 13H-10Z" fill="#a8493c"/><path d="M-1 2V-20" stroke="#5c4632" stroke-width="2.4"/><path d="M1-19C17-14 16-2 1 0Z" fill="#fff"/>`;
/** Ella and Jay look over the pin of the stop where the journey goes on. */
const travellers = `<svg class="here" viewBox="-76 -46 152 92" aria-hidden="true">${at(-34, 4, head("ella"))}${at(34, 6, head("jay"))}</svg>`;

/** The way from stop to stop: red as far as the lessons are finished. */
function route(share: number[]): string {
	const points = Object.values(STOPS).map((s) => s.at);
	return points
		.slice(1)
		.map(([x, y], i) => {
			const [fx, fy] = points[i];
			const d = `M${fx} ${fy} Q${(fx + x) / 2 + (y - fy) * 0.13} ${(fy + y) / 2 - (x - fx) * 0.12} ${x} ${y}`;
			const built = Math.round(share[i] * 100);
			return `<path d="${d}" pathLength="100" fill="none" stroke="#fff" stroke-width="7" stroke-linecap="round" opacity=".85"/><path d="${d}" pathLength="100" fill="none" stroke="#a89a80" stroke-width="3" stroke-linecap="round" stroke-dasharray="1 4"/>${built ? `<path class="way" d="${d}" pathLength="100" fill="none" stroke="#b8332a" stroke-width="5" stroke-linecap="round" stroke-dasharray="${built} 200"/>` : ""}`;
		})
		.join("");
}
function map(state: JourneyState): string {
	const { stages, lessons, done, next, open, arrival } = state;
	const own = stages.map((stage) =>
		lessons.filter((l) => l.stage === stage.id),
	);
	const share = own.map(
		(ls) => ls.filter((l) => done(l.id)).length / ls.length,
	);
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
	return `<div class="map"><svg viewBox="0 0 400 404" aria-hidden="true">
	<defs><linearGradient id="sea" x2="0" y2="1"><stop stop-color="#b2e8ee"/><stop offset="1" stop-color="#53aecf"/></linearGradient></defs>
	<rect width="400" height="404" fill="url(#sea)"/>
	<path fill="#f3d09a" stroke="#fff8d5" stroke-width="9" d="M-5-7H405V140L335 130 271 151Q228 169 239 223T216 310L162 276 181 174Q154 117 76 139L-5 125Z"/>
	<path fill="#7abd87" stroke="#fff8d5" stroke-width="8" d="M-10 245L75 266Q137 260 155 323L236 359 287 289 410 253V418H-10Z"/>
	<g fill="#78af78">${[25, 52, 84, 108, 297, 330, 372].map((x, i) => `<circle cx="${x}" cy="${(i % 2) * 4}" r="23"/>`).join("")}</g>
	<g stroke="#504050" stroke-width="2.5" stroke-linejoin="round">
	${["#e47747", "#368798", "#eea735"].map((color, i) => at(159 + i * 41, 27, `<path fill="#fff5d5" d="M-18 17V-6L0-22 18-6V17Z"/><path fill="${color}" d="M-21-5L0-24 21-5Z"/><path fill="#5181a1" d="M-11-1H-4V6H-11ZM4 17V-1H12V17Z"/>`, 0.89)).join("")}
	<path d="M182 398L194 309H215L227 398Z" fill="#fffae5"/><path fill="#dc5945" d="M190 335H219L222 354H187Z M184 376H224L227 398H182Z"/><path fill="#ffd45c" d="M190 310V291H219V310Z"/><path fill="#dc5945" d="M185 291L205 276 224 291Z"/>
	<path d="M202 271V256M181 278L170 268M228 278L239 268" stroke="#fff5b5" stroke-width="5"/></g>
	${wave(19, 155)}${wave(102, 249)}${wave(282, 250)}${wave(354, 161)}${wave(263, 174)}
	${route(share)}<g class="drift">${at(144, 154, ship, 0.78)}</g>${at(262, 277, ship, 0.84)}
	</svg>${pins}</div>`;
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
		return `<h1>${whole ? `${STOPS[arrival.stage].name} geschafft!` : "Neue Postkarte!"}</h1><div class="print">${postcard(arrival, arrival.studio)}</div>${count}`;
	}
	const head = "<h1>Am Hafen</h1>";
	if (!begun)
		return `${head}${says("ella", '<span lang="en">Hello!</span> Ich bin Ella aus Liverpool.')}${says("jay", '<span lang="en">Hi!</span> Ich bin Jay aus Chicago. Sammle mit uns Postkarten aus Großbritannien und den USA!')}`;
	return `${head}${says("ella", next ? `Weiter geht’s bei ${STOPS[next.stage].name}.` : 'Wir waren überall. <span lang="en">Well done!</span>')}${count}`;
}

export function journeyHtml(state: JourneyState): string {
	const { stages, lessons, done, next, open, begun } = state;
	const of = (id: string) => lessons.filter((l) => l.stage === id);
	const call = !begun
		? "Los geht’s"
		: next
			? "Weiter"
			: "Noch einmal vertiefen";
	const cards = lessons.filter((l) => done(l.id)).reverse();
	return `${state.notice}
	<section class="journey"><div class="journey-text">${greeting(state)}<button type="button" class="button accent" id="continue">${call} →</button>${next ? `<p class="next">${STOPS[next.stage].name}: <span lang="en">${title(next.title)}</span></p>` : ""}</div>${map(state)}</section><p class="small">Reiseskizze mit Themenstationen · Ella, Jay und ihre Gespräche sind erfunden.</p>
	<div class="path-heading"><h2 id="lessons-title">Lektionen</h2><button type="button" class="button secondary" id="all-rooms" aria-pressed="false">Alle Etappen zeigen</button></div>
	<div class="stages">${stages
		.map((stage) => {
			const own = of(stage.id);
			return `<section class="stage" data-stage="${stage.id}" ${stage.id === open ? "" : "hidden"}><div class="stage-header"><svg class="stage-sign" viewBox="-54 -58 108 108" aria-hidden="true">${STOPS[stage.id].sign}</svg><div><h3>${STOPS[stage.id].name} <small>${STOPS[stage.id].part}</small></h3><span class="small">${esc(stage.title)}</span></div><span class="stage-count">${own.filter((l) => done(l.id)).length}/${own.length}</span></div><ol>${own
				.map((l, i) => {
					const complete = done(l.id);
					return `<li><button type="button" class="lesson-link ${complete ? "complete" : ""}" data-lesson="${l.id}"><span class="lesson-line"><span class="lesson-dot" aria-hidden="true">${complete ? "✓" : i + 1}</span><span><strong lang="en">${title(l.title)}</strong><small>${esc(l.studio.topic)}</small>${state.stars(l)}</span></span></button></li>`;
				})
				.join("")}</ol></section>`;
		})
		.join("")}</div>
	${cards.length ? `<section class="album" aria-labelledby="album-title"><h2 id="album-title">Postkarten-Album</h2><div class="album-strip" tabindex="0" role="group" aria-label="Postkarten, neueste zuerst">${cards.map((l) => postcard(l, l.studio)).join("")}</div></section>` : ""}`;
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
