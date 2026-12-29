// The start page: the research camp in the floodplain forest, with one place for every
// Lernbereich. A finished lesson puts its little picture at its stop on the
// map and hangs a print on the line. Everything is drawn from the progress.
import type { Lesson, Stage } from "../model/types";
import { esc } from "../practice";
import { studioLesson } from "./content";
import { ART } from "./scenes/specimens";
import { figure, NAMES, portrait, type Who } from "./people";
import { PRINTS, print, printIcon } from "./prints";
import { rich } from "./rich";

import { at } from "./scenes/picture";
import { tree } from "./scenes/props";

export interface CampState {
	stages: Stage[];
	lessons: Lesson[];
	done: (id: string) => boolean;
	stars: (lesson: Lesson) => string;
	next?: Lesson;
	/** False on the very first visit. */
	begun: boolean;
	/** The lesson that has just brought its print. */
	arrival?: Lesson;
	open: string;
	notice: string;
}
const [WIDTH, HEIGHT] = [840, 750];
const places = [
	["Labor", "scope", "mikroskop-binokular"],
	["Beet", "sprout", "keimung"],
	["Glashaus", "leaf", "pflanzenteile"],
	["Flugfeld", "hawk", "fliegen"],
	["Lichtung", "hedgehog", "ueberwintern"],
	["Nest", "nest", "nesthocker-nestfluechter"],
	["Höhle", "bat", "sinnesleistungen"],
	["Weide", "pair", "evolution"],
	["Teich", "frog", "gewaesser-lebewesen"],
];
const centre = (n: number) => [
	140 + 280 * (Math.floor(n / 3) === 1 ? 2 - (n % 3) : n % 3),
	165 + 240 * Math.floor(n / 3),
];
const AREAS: Record<number, { name: string; emblem: string }> =
	Object.fromEntries(
		places.map(([name, , id], i) => [i + 1, { name, emblem: "bg6-" + id }]),
	);
const cabin = `<path d="M-83 22V-51L0-99 83-51V22Z" fill="#d58948"/><path d="M-95-41L-95-62 0-119 95-62V-41L0-96Z" fill="#a34139"/><path d="M-25 22V-27H14V22" fill="#6c4331"/><path d="M-66-31h26v26h-26zM33-31h28v26h-28z" fill="#b9ebfc" stroke="white" stroke-width="5"/>`;
const glass = `<path d="M-85 30V-46L0-112 85-46V30Z" fill="#c6efde" stroke="#286653" stroke-width="8"/><path d="M-85-46H85M-41 30V-77M0 30V-109M41 30V-77" stroke="#ffffff" stroke-width="8"/>`;
const field = `<path d="M-103 10L-68-47H73L105 10V32H-103Z" fill="#a36136"/><path d="M-103 10L-71-52H71L105 10Z" fill="#7f5038"/>${[-55, 0, 55].map((x) => at(x, -34, ART.sprout, 0.75)).join("")}`;
const forest = [
	[21, 193],
	[224, 154],
	[551, 170],
	[810, 203],
	[70, 349],
	[297, 428],
	[507, 356],
	[793, 446],
	[270, 663],
	[515, 687],
	[32, 720],
]
	.map(([x, y], i) =>
		at(x, y, tree(i % 2 ? "#458453" : "#69a65f"), 0.55 + (i % 3) * 0.15),
	)
	.join("");
const path =
	"M135 165Q252 240 410 151T697 166Q824 233 688 413Q586 343 415 408T127 411Q25 496 145 656Q292 580 415 637T729 632";
const ground = `<defs><linearGradient id="forest" x2="0" y2="1"><stop stop-color="#98dbe9"/><stop offset=".35" stop-color="#c1df82"/><stop offset="1" stop-color="#81bf70"/></linearGradient></defs><rect width="840" height="750" fill="url(#forest)"/>
<path d="M0 173L114 42 211 116 315 23 465 137 617 13 812 137 840 66V250H0Z" fill="#679e91"/>
<path d="M0 176Q190 98 418 162Q640 78 840 178V430L0 463Z" fill="#afda75"/>
<path d="${path}" fill="none" stroke="#e9bd73" stroke-width="46"/><path d="${path}" fill="none" stroke="#ffdfa1" stroke-width="36"/>
<path d="M840 278Q722 455 808 518Q891 675 663 686T472 790" fill="none" stroke="#58adcf" stroke-width="96"/>
${forest}${at(140, 167, cabin, 0.85)}${at(420, 166, field)}${at(700, 163, glass, 0.84)}
${at(652, 404, ART.grass, 0.96)}${at(750, 427, ART.grass, 0.83)}
${at(145, 422, tree(), 0.8)}
<path d="M28 681Q27 501 152 532Q224 534 247 681Z" fill="#958476"/><path d="M69 681Q67 581 141 583Q208 583 208 681Z" fill="#413c4e"/>
<ellipse cx="695" cy="645" rx="124" ry="66" fill="#58adcf"/>
${at(784, 632, ART.reeds)}${at(622, 650, ART.lily, 0.8)}
${at(361, 632, ART.grass, 0.78)}${at(480, 616, ART.grass, 0.78)}`;

function map(state: CampState): string {
	const { done, lessons, open, stages, next } = state;
	let marks = "";
	const buttons = stages
		.map(({ lb }, i) => {
			const [x, y] = centre(i);
			const [name, art] = places[i];
			const own = lessons.filter((l) => l.lb === lb);
			const count = own.filter((l) => done(l.id)).length;
			const active = next?.lb === lb;
			marks += at(x, y - 20, ART[art], i === 0 || i === 2 ? 0.86 : 1.55);
			if (active)
				marks +=
					at(x - 90, y + 4, figure("romy"), 0.36) +
					at(x - 65, y + 6, figure("malik"), 0.36);
			marks += own
				.map((lesson, j) =>
					at(
						x + 24 * (j - (own.length - 1) / 2),
						y + 53,
						`<circle r="10" stroke="#295242" stroke-width="3" fill="${done(lesson.id) ? "#ffbb40" : "#fff8dd"}"/>${done(lesson.id) ? '<path d="M-5 0L-1 4L6-5" fill="none" stroke="#315440" stroke-width="3"/>' : ""}`,
					),
				)
				.join("");
			return `<button type="button" class="site ${count === own.length ? "full" : ""}" data-stage="${lb}" data-room="${lb}" aria-pressed="${String(lb) === open}" style="left:${(100 * (x - 140)) / WIDTH}%;top:${(100 * (y - 159)) / HEIGHT}%;width:33.33%;height:31%" aria-label="${lb}. ${name}, ${count} von ${own.length} geschafft"><span>${name} <small>${count}/${own.length}</small></span></button>`;
		})
		.join("");
	return `<div class="map"><svg viewBox="0 0 ${WIDTH} ${HEIGHT}" aria-hidden="true">${ground}${marks}</svg>${buttons}</div>`;
}

const says = (who: Who, text: string): string =>
	`<div class="bubble">${portrait(who)}<p><b class="who">${NAMES[who]}</b>${rich(text)}</p></div>`;
/** The first visit introduces the two; a return shows what has been added. */
function greeting(state: CampState): string {
	const { arrival, begun, next, lessons, done } = state;
	const count = lessons.filter((l) => done(l.id)).length;
	const tray = `<p class="tray"><b>${count}</b> von ${lessons.length} Bildern an der Leine</p>`;
	if (arrival) {
		const whole = lessons
			.filter((l) => l.lb === arrival.lb)
			.every((l) => done(l.id));
		return `<h1>${whole ? `${esc(AREAS[arrival.lb].name)}: alles geschafft!` : `Neues Bild: ${esc(PRINTS[arrival.id])}!`}</h1><div class="laid">${print(arrival, studioLesson(arrival.id))}</div>${tray}`;
	}
	const head = "<h1>Forschungscamp im Auwald</h1>";
	if (!begun)
		return `${head}${says("romy", "Ich bin Romy. Komm mit vom Labor bis zum Teich!")}${says("malik", "Und ich bin Malik. Mach mit! Jede Lektion bringt ein *Bild* an deine Leine.")}`;
	return `${head}${says("malik", next ? `Hier forschen wir weiter: ${studioLesson(next.id).topic}.` : "Deine Leine ist voll! Stark!")}${tray}`;
}

export function campHtml(state: CampState): string {
	const { stages, lessons, done, next, open, begun } = state;
	const call = !begun
		? "Los geht’s"
		: next
			? "Weiter"
			: "Noch einmal vertiefen";
	const ready = lessons.filter((l) => done(l.id));
	return `${state.notice}
	<section class="journey"><div class="journey-text">${greeting(state)}<button type="button" class="button accent" id="continue">${call} →</button>${next ? `<p class="next">Nächste Lektion: ${esc(studioLesson(next.id).topic)}</p>` : ""}</div>${map(state)}</section>
	<div class="path-heading"><h2 id="lessons-title">Lektionen</h2><button type="button" class="button secondary" id="all-rooms" aria-pressed="false">Alle Orte zeigen</button></div>
	<div class="stages">${stages
		.map((stage) => {
			const own = lessons.filter((l) => l.lb === stage.lb);
			return `<section class="stage" data-stage="${stage.lb}" ${String(stage.lb) === open ? "" : "hidden"}><div class="stage-header"><span class="stage-sign">${printIcon(AREAS[stage.lb].emblem)}</span><div><h3>${esc(stage.shortTitle)}</h3><span class="small">${esc(AREAS[stage.lb].name)} · Station ${stage.lb}</span></div><span class="stage-count">${own.filter((l) => done(l.id)).length}/${own.length}</span></div><ol>${own
				.map((l, i) => {
					const complete = done(l.id);
					return `<li><button type="button" class="lesson-link ${complete ? "complete" : ""}" data-lesson="${l.id}"><span class="lesson-line"><span class="lesson-dot" aria-hidden="true">${complete ? "✓" : i + 1}</span><span><strong>${esc(PRINTS[l.id])}</strong><small>${esc(studioLesson(l.id).topic)}</small>${state.stars(l)}</span></span></button></li>`;
				})
				.join("")}</ol></section>`;
		})
		.join("")}</div>
	${ready.length ? `<section class="album" aria-labelledby="album-title"><h2 id="album-title">Deine Bilderleine</h2><div class="album-strip" tabindex="0" role="group" aria-label="Bilder an der Leine">${ready.map((l) => print(l, studioLesson(l.id))).join("")}</div></section>` : ""}`;
}

/** Choosing a place shows its lessons; the list of all stays one tap away. */
export function bindCamp(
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
