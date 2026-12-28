import listening from "./media/detektivgeschichte.wav?inline";
import { esc } from "./practice";
import { filmYard } from "./studio/scenes/lesedeck";
import { pictureHtml } from "./studio/scenes/picture";
import type { Lesson } from "./types";

/** The recording of "Der stille Schlüssel"; its lesson plays it. */
export const AUDIO = listening;

/** The two film stills that the film lesson compares. */
const still = (look: string, name: string): string =>
	`<figure>${pictureHtml(filmYard, look)}<figcaption>${name}</figcaption></figure>`;

export function renderMaterial(lesson: Lesson): string {
	const text = `<p class="material">${esc(lesson.material)}</p>`;
	if (lesson.id === "d6-detektivgeschichte")
		return `<audio controls preload="none" aria-label="Hörgeschichte mit Computerstimme" src="${esc(AUDIO)}"></audio>${text}`;
	if (lesson.id === "d6-film")
		return `<div class="film-frames">${still("a0 l0", "A · Totale")}${still("a1 l1", "B · Detailaufnahme")}</div>${text}`;
	if (lesson.id === "d6-sachtext")
		return `<table class="material-table"><caption>Spieleausleihe in der großen Pause</caption><thead><tr><th scope="col">Tag</th><th scope="col">Ausleihen</th></tr></thead><tbody><tr><th scope="row">Montag</th><td>18</td></tr><tr><th scope="row">Dienstag</th><td>12</td></tr></tbody></table>${text}`;
	return text;
}
