// The start page: an illustrated railway. Each stage is a
// stop on the map, the red route grows with finished lessons, and every
// finished lesson adds a postcard to the album. Drawn from stored progress.
import { esc } from "../practice";
import type { Lesson, Stage } from "../types";
import { head, NAMES, portrait, type Who } from "./people";
import { postcard } from "./postcard";

import { at, motif } from "./art";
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
/** Ivy and Max look over the pin of the stop where the journey goes on. */
const travellers = `<svg class="here" viewBox="-76 -46 152 92" aria-hidden="true">${at(-34, 4, head("ivy"))}${at(34, 6, head("max"))}</svg>`;

/** The way from stop to stop: red as far as the lessons are finished. */
function route(share: number[]): string {
	const points = Object.values(STOPS).map((s) => s.at);
	return points
		.slice(1)
		.map(([x, y], i) => {
			const [fx, fy] = points[i];
			const d = `M${fx} ${fy} Q${(fx + x) / 2 + (y - fy) * 0.13} ${(fy + y) / 2 - (x - fx) * 0.12} ${x} ${y}`;
			const built = Math.round(share[i] * 100);
			return `<path d="${d}" pathLength="100" fill="none" stroke="#36415e" stroke-width="9" stroke-linecap="round" opacity=".85"/><path d="${d}" pathLength="100" fill="none" stroke="#fff0c8" stroke-width="5" stroke-dasharray="5 3"/>${built ? `<path class="way" d="${d}" pathLength="100" fill="none" stroke="#b8332a" stroke-width="5" stroke-linecap="round" stroke-dasharray="${built} 200"/>` : ""}`;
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
	<rect width="400" height="404" fill="#afe4f3"/>
<circle cx="242" cy="51" r="36" fill="#ffdb67"/>
<path d="M0 68L76 9L153 84L194 31L283 124L339 61L400 110V404H0Z" fill="#708ca4"/>
<path d="M41 36L76 9L103 35L81 28L68 39L60 27ZM171 60L194 31L220 58L201 53L189 61L183 51" fill="#fffcf3"/>
<path d="M0 97Q92 45 189 115T400 86V405H0Z" fill="#92c785"/>
<path d="M0 133Q134 201 272 127L400 95V404H0Z" fill="#c2db81"/>
<path d="M0 221Q98 139 253 210T400 176V406H0Z" fill="#6ba77d"/>
<path d="M285 94C109 160 355 212 197 246S114 338 229 427" stroke="#fdf5ce" stroke-width="50" fill="none"/>
<path d="M285 94C109 160 355 212 197 246S114 338 229 427" stroke="#56bbd9" stroke-width="41" fill="none"/>
${[
	[31, 107],
	[344, 103],
	[298, 189],
	[80, 210],
	[62, 292],
	[284, 295],
	[351, 383],
	[35, 379],
]
	.map(
		([x, y]) =>
			at(x, y, motif("tree"), 0.45) + at(x + 21, y + 5, motif("tree"), 0.34),
	)
	.join("")}
${at(160, 280, motif("bridge"), 0.68)}${at(192, 100, motif("train"), 0.7)}${at(217, 195, motif("castle"), 0.41)}${at(213, 383, motif("boat"), 0.37)}
${route(share)}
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
	const head = "<h1>Alle einsteigen!</h1>";
	if (!begun)
		return `${head}${says("ivy", '<span lang="en">Hello!</span> Ich bin Ivy aus York.')}${says("max", '<span lang="en">Hi!</span> Ich bin Max aus Boston. Sammle mit uns Postkarten auf unserer Reise!')}`;
	return `${head}${says("ivy", next ? `Weiter geht’s bei ${STOPS[next.stage].name}.` : 'Wir waren überall. <span lang="en">Well done!</span>')}${count}`;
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
	<section class="journey"><div class="journey-text">${greeting(state)}<button type="button" class="button accent" id="continue">${call} →</button>${next ? `<p class="next">${STOPS[next.stage].name}: <span lang="en">${title(next.title)}</span></p>` : ""}</div>${map(state)}</section><p class="small">Themenreise · Figuren, Dialoge, Fahrpläne und Beispielpreise sind erfunden.</p>
	<div class="path-heading"><h2 id="lessons-title">Lektionen</h2><button type="button" class="button secondary" id="all-rooms" aria-pressed="false">Alle Etappen zeigen</button></div>
	<div class="stages">${stages
		.map((stage) => {
			const own = of(stage.id);
			return `<section class="stage" data-stage="${stage.id}" ${stage.id === open ? "" : "hidden"}><div class="stage-header"><svg class="stage-sign" viewBox="-54 -58 108 108" aria-hidden="true">${STOPS[stage.id].sign}</svg><div><h3>${STOPS[stage.id].name} <small>${STOPS[stage.id].part}</small></h3><span class="small" lang="en">${esc(stage.title)}</span></div><span class="stage-count">${own.filter((l) => done(l.id)).length}/${own.length}</span></div><ol>${own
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
