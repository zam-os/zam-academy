// The start page: a research station at the edge of the forest. Each stage is
// a place on the map. Every finished lesson adds a page to the field book and
// brings something to life at its place. Drawn from stored progress only.
import { esc } from "../practice";
import type { Lesson, Stage } from "../types";
import { studioLesson } from "./content";
import { portrait } from "./people";
import { PLACES } from "./places";
import { pictureHtml } from "./scenes/picture";
import { SIGNS, stationMap } from "./scenes/map";

export interface StationState {
	stages: Stage[];
	lessons: Lesson[];
	done: (id: string) => boolean;
	stars: (lesson: Lesson) => string;
	next?: Lesson;
	open: string;
	notice: string;
	levelSelect: string;
}
const [WIDTH, HEIGHT] = [800, 590];
const sign = (stage: string): string =>
	`<svg class="stage-sign" viewBox="-50 -50 100 100" aria-hidden="true">${SIGNS[stage]}</svg>`;

function map(state: StationState): string {
	const { stages, lessons, done, open, next } = state;
	const places = stages
		.map((stage) => {
			const { name, box } = PLACES[stage.id];
			const own = lessons.filter((l) => l.stage === stage.id);
			const count = own.filter((l) => done(l.id)).length;
			const [x, y, w, h] = box;
			const style = `left:${(x / WIDTH) * 100}%;top:${(y / HEIGHT) * 100}%;width:${(w / WIDTH) * 100}%;height:${(h / HEIGHT) * 100}%`;
			return `<button type="button" class="spot ${count === own.length ? "full" : ""} ${next?.stage === stage.id ? "next-here" : ""}" data-stage="${stage.id}" data-place="${stage.id}" aria-pressed="${stage.id === open}" style="${style}"><span>${name} <small>${count}/${own.length}</small></span></button>`;
		})
		.join("");
	return `<div class="map"><svg viewBox="0 0 ${WIDTH} ${HEIGHT}" aria-hidden="true">${stationMap(done)}</svg>${places}</div>`;
}

export function stationHtml(state: StationState): string {
	const { stages, lessons, done, next, open } = state;
	const pages = lessons.filter((l) => done(l.id)).length;
	return `${state.notice}
	<section class="station"><div class="station-text"><h1>Die Forschungsstation am Waldrand</h1><div class="team">${portrait("romy")}${portrait("malik")}<p>Forsche mit Romy und Malik. Jede fertige Lektion wird eine Seite in deinem Feldbuch.</p></div><p class="tray"><b>${pages}</b> von ${lessons.length} Seiten</p><button type="button" class="button accent" id="continue">${next ? `Weiter ${PLACES[next.stage].inside}` : "Noch einmal vertiefen"} →</button>${next ? `<p class="next">${esc(next.title)}</p>` : ""}</div>${map(state)}</section>
	<div class="path-heading"><h2 id="lessons-title">Lektionen</h2><button type="button" class="button secondary" id="all-places" aria-pressed="false">Alle Bereiche zeigen</button>${state.levelSelect}</div>
	<div class="stages">${stages
		.map((stage) => {
			const own = lessons.filter((l) => l.stage === stage.id);
			return `<section class="stage" data-stage="${stage.id}" ${stage.id === open ? "" : "hidden"}><div class="stage-header">${sign(stage.id)}<div><h3>${PLACES[stage.id].name}</h3><span class="small">${esc(stage.title)}</span></div><span class="stage-count">${own.filter((l) => done(l.id)).length}/${own.length}</span></div><ol>${own
				.map((l, i) => {
					const complete = done(l.id);
					const studio = studioLesson(l.id);
					return `<li><button type="button" class="lesson-link ${complete ? "complete" : ""}" data-lesson="${l.id}">${complete ? `<span class="lesson-card">${pictureHtml(studio.picture, studio.finalLook)}</span>` : ""}<span class="lesson-line"><span class="lesson-dot" aria-hidden="true">${complete ? "✓" : i + 1}</span><span><strong>${esc(l.title)}</strong>${state.stars(l)}</span></span></button></li>`;
				})
				.join("")}</ol></section>`;
		})
		.join("")}</div>`;
}

/** Choosing a place shows its lessons; the list of all stays one tap away. */
export function bindStation(
	main: HTMLElement,
	chosen: (stage: string) => void,
): void {
	const places = [...main.querySelectorAll<HTMLElement>("[data-place]")];
	const lists = [...main.querySelectorAll<HTMLElement>(".stage")];
	const every = main.querySelector<HTMLElement>("#all-places");
	const show = (stage: string | null) => {
		for (const list of lists)
			list.hidden = stage !== null && list.dataset.stage !== stage;
		for (const place of places)
			place.setAttribute("aria-pressed", String(place.dataset.place === stage));
		every?.setAttribute("aria-pressed", String(stage === null));
	};
	for (const place of places)
		place.addEventListener("click", () => {
			const stage = place.dataset.place ?? "";
			show(stage);
			chosen(stage);
			main
				.querySelector("#lessons-title")
				?.scrollIntoView({ block: "nearest" });
		});
	every?.addEventListener("click", () =>
		show(
			every.getAttribute("aria-pressed") === "true"
				? (places[0]?.dataset.place ?? null)
				: null,
		),
	);
}
