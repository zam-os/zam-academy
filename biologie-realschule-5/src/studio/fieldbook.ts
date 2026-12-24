// Every finished lesson becomes a page of the field book. It shows the
// lesson's own drawing in its last state and one line in handwriting.
import { esc } from "../practice";
import type { Lesson } from "../types";
import { pictureHtml } from "./scenes/picture";
import { PLACES } from "./places";
import type { StudioLesson } from "./types";

export function fieldPage(lesson: Lesson, studio: StudioLesson): string {
	return `<figure class="field-page" data-stage="${lesson.stage}"><div class="field-art">${pictureHtml(studio.picture, studio.finalLook)}</div><figcaption><b>Neue Seite im Feldbuch</b><p>${esc(studio.note)}</p><small>${esc(PLACES[lesson.stage].name)}</small></figcaption></figure>`;
}
