// The start page: a train journey through France. Each stage is a town on the
// map, the line grows with finished lessons, and every finished lesson adds a
// page to the travel diary. Drawn from stored progress only.
import { esc } from "../practice";
import type { Lesson, Stage } from "../types";
import { studioLesson } from "./content";
import { diaryPage } from "./diary";
import { head, NAMES, portrait, type Who } from "./people";
import { ALPS, land, PYRENEES, river } from "./scenes/map";
import { at } from "./scenes/picture";
import { STOPS } from "./stops";

export interface JourneyState {
	stages: Stage[];
	lessons: Lesson[];
	done: (id: string) => boolean;
	stars: (lesson: Lesson) => string;
	next?: Lesson;
	/** False on the very first visit. */
	begun: boolean;
	/** The lesson that has just added its page. */
	arrival?: Lesson;
	open: string;
	notice: string;
	levelSelect: string;
}
/** The land stands 8 units from the left and 18 from the top of the map. */
const [LEFT, TOP, WIDTH, HEIGHT] = [8, 18, 420, 420];

const wave = (x: number, y: number): string =>
	`<path d="M${x} ${y}q5-6 10 0t10 0 10 0" fill="none" stroke="#fff" stroke-width="2.4" stroke-linecap="round" opacity=".55"/>`;
const ship = `<path d="M-16 4H16L10 13H-10Z" fill="#a8493c"/><path d="M-1 2V-20" stroke="#5c4632" stroke-width="2.4"/><path d="M1-19C17-14 16-2 1 0Z" fill="#fff"/>`;
/** The engine that stands where the journey goes on. */
const engine = `<path d="M-20-9H6C16-9 22-2 24 6H-20Z" fill="#2f7fb5"/><path d="M4-5C11-5 15-1 17 3H4Z" fill="#e6f5fb"/><path d="M-16-5h7v6h-7ZM-6-5h7v6h-7Z" fill="#e6f5fb"/><path d="M-20 6H24" stroke="#33303c" stroke-width="3"/><circle cx="-12" cy="9" r="3.500" fill="#33303c"/><circle cx="12" cy="9" r="3.500" fill="#33303c"/>`;

/** Lina and Noé look over the pin of the town where the journey goes on. */
const travellers = `<svg class="here" viewBox="-76 -46 152 92" aria-hidden="true">${at(-34, 4, head("lina"))}${at(34, 6, head("noe"))}</svg>`;

/** The line from town to town: built as far as the lessons are finished. */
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
	const [tx, ty] = STOPS[here].at;
	return `<div class="map"><svg viewBox="0 0 ${WIDTH} ${HEIGHT}" aria-hidden="true"><defs><linearGradient id="sea" x2="0" y2="1"><stop stop-color="#8fd0e8"/><stop offset="1" stop-color="#5aa9d6"/></linearGradient></defs><rect width="${WIDTH}" height="${HEIGHT}" fill="url(#sea)"/>${wave(26, 60)}${wave(20, 250)}${wave(60, 330)}${wave(300, 402)}${wave(36, 392)}<g class="drift">${at(62, 290, ship)}</g><g class="drift">${at(286, 398, ship, 0.8)}</g><g transform="translate(${LEFT} ${TOP})">${land("#d9e8b8", "#fff8e2")}${ALPS}${PYRENEES}${river("loire")}${river("seine")}${river("rhone")}${river("garonne")}${route(share)}${at(tx > 340 ? tx - 34 : tx + 34, ty + 30, engine, 1.1)}</g></svg>${pins}</div>`;
}

const says = (who: Who, text: string): string =>
	`<div class="bubble">${portrait(who)}<p><b class="who">${NAMES[who]}</b>${text}</p></div>`;
/** The first visit introduces the two; a return shows the new page. */
function greeting(state: JourneyState): string {
	const { arrival, begun, next, lessons, done } = state;
	const pages = lessons.filter((l) => done(l.id)).length;
	const count = `<p class="tray"><b>${pages}</b> von ${lessons.length} Seiten im Reisetagebuch</p>`;
	if (arrival) {
		const last = lessons.filter((l) => l.stage === arrival.stage);
		const whole = last.every((l) => done(l.id));
		return `<h1>${whole ? `${STOPS[arrival.stage].name} geschafft!` : "Neue Seite!"}</h1><div class="print">${diaryPage(arrival, studioLesson(arrival.id))}</div>${count}`;
	}
	if (!begun)
		return `<h1>Mit dem Zug durch Frankreich</h1>${says("lina", '<span lang="fr">Salut\u00a0!</span> Ich bin Lina, zehn Jahre alt und aus Lyon.')}${says("noe", "Und ich bin Noé, elf, aus Paris. Wir reisen mit dir. Jede Lektion füllt eine Seite im Reisetagebuch.")}`;
	return `<h1>Mit dem Zug durch Frankreich</h1>${says("lina", next ? `Unser Zug steht in ${STOPS[next.stage].name}.` : "Wir waren überall. <span lang=\"fr\">Bravo\u00a0!</span>")}${count}`;
}

export function journeyHtml(state: JourneyState): string {
	const { stages, lessons, done, next, open, begun } = state;
	const of = (id: string) => lessons.filter((l) => l.stage === id);
	const call = !begun ? "Los geht’s" : next ? "Weiter" : "Noch einmal vertiefen";
	const pages = lessons.filter((l) => done(l.id)).reverse();
	return `${state.notice}
	<section class="journey"><div class="journey-text">${greeting(state)}<button type="button" class="button accent" id="continue">${call} →</button>${next ? `<p class="next">${STOPS[next.stage].name}: <span lang="fr">${esc(next.title)}</span></p>` : ""}</div>${map(state)}</section>
	<div class="path-heading"><h2 id="lessons-title">Lektionen</h2><button type="button" class="button secondary" id="all-rooms" aria-pressed="false">Alle Orte zeigen</button>${state.levelSelect}</div>
	<div class="stages">${stages
		.map((stage) => {
			const own = of(stage.id);
			return `<section class="stage" data-stage="${stage.id}" ${stage.id === open ? "" : "hidden"}><div class="stage-header"><svg class="stage-sign" viewBox="-54 -58 108 108" aria-hidden="true">${STOPS[stage.id].sign}</svg><div><h3>${STOPS[stage.id].name}</h3><span class="small">${esc(stage.subtitle)}</span></div><span class="stage-count">${own.filter((l) => done(l.id)).length}/${own.length}</span></div><ol>${own
				.map((l, i) => {
					const complete = done(l.id);
					return `<li><button type="button" class="lesson-link ${complete ? "complete" : ""}" data-lesson="${l.id}"><span class="lesson-line"><span class="lesson-dot" aria-hidden="true">${complete ? "✓" : i + 1}</span><span><strong lang="fr">${esc(l.title)}</strong><small>${esc(studioLesson(l.id).topic)}</small>${state.stars(l)}</span></span></button></li>`;
				})
				.join("")}</ol></section>`;
		})
		.join("")}</div>
	${pages.length ? `<section class="diary" aria-labelledby="diary-title"><h2 id="diary-title">Reisetagebuch</h2><div class="diary-strip" tabindex="0" role="group" aria-label="Seiten, neueste zuerst">${pages.map((l) => diaryPage(l, studioLesson(l.id))).join("")}</div></section>` : ""}`;
}

/** Choosing a town shows its lessons; the list of all stays one tap away. */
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
