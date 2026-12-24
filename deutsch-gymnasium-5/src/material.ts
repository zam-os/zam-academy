import announcement from "./media/buecherei-durchsage.mp3?inline";
import fable from "./media/fabel.wav?inline";
import { esc } from "./practice";
import { filmSet } from "./studio/scenes/film";
import { pictureHtml } from "./studio/scenes/picture";
import type { Lesson } from "./types";

/** The recording of a listening lesson. */
export const audioOf = (id: string): string =>
	id === "d5-zuhoeren" ? announcement : fable;

/** The two shots of the film lesson, as the picture of the lesson shows them. */
const filmShots = (): string =>
	`<div class="strip">${[
		["a0 b0 c0", "A · Totale"],
		["a2 b1 c1", "B · Detailaufnahme"],
	]
		.map(
			([look, name]) =>
				`<figure>${pictureHtml(filmSet, look)}<figcaption>${name}</figcaption></figure>`,
		)
		.join("")}</div>`;

export function renderMaterial(lesson: Lesson): string {
	const text = `<p class="material">${esc(lesson.material)}</p>`;
	if (lesson.id === "d5-fabelhoeren")
		return `<p>Hör die Fabel zuerst ohne Text. Beim zweiten Hören kannst du Stichwörter notieren. Die Aufnahme nutzt eine Computerstimme; du kannst dir den Text auch vorlesen lassen.</p><audio controls preload="none" aria-label="Hörfabel: Die Maus und das Blatt, mit Computerstimme" src="${esc(fable)}"></audio><details><summary>Hörtext als Text</summary>${text}</details>`;
	if (lesson.id === "d5-zuhoeren") {
		return `<p>Hör die Durchsage zuerst. Schreib beim zweiten Hören die wichtigsten Stichwörter auf.</p>
			<audio controls preload="none" aria-label="Durchsage aus der Schulbücherei" src="${esc(announcement)}"></audio>
			<details><summary>Durchsage als Text</summary>${text}</details>`;
	}
	if (lesson.id === "d5-film") return filmShots() + text;
	if (lesson.id === "d5-sachtext") {
		return `<table class="material-table">
			<caption>Plan für den Büchertausch</caption>
			<thead><tr><th scope="col">Tag</th><th scope="col">Was?</th><th scope="col">Wo?</th></tr></thead>
			<tbody><tr><th scope="row">Dienstag</th><td>Abgabe</td><td>Aula</td></tr>
			<tr><th scope="row">Donnerstag</th><td>Auswahl</td><td>Bücherei</td></tr></tbody>
		</table>${text}`;
	}
	return text;
}
