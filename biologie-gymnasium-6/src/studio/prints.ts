// Every finished lesson brings a print for the line in the camp: the drawing
// of its lesson with a name and one sentence, held by two pegs.
import { heading, LESSONS } from "../curriculum";
import type { Lesson } from "../model/types";
import { esc } from "../practice";
import { ICONS } from "./icons";
import { pictureHtml } from "./scenes/picture";
import type { StudioLesson } from "./types";

export const PRINTS: Record<string, string> = Object.fromEntries(
	LESSONS.map((l) => [l.id, heading(l)]),
);
/** The small drawing alone, for example next to the name of a place. */
export const printIcon = (id: string): string =>
	`<svg class="find-icon" viewBox="-54 -54 108 108" aria-hidden="true">${ICONS[id]}</svg>`;
export const print = (lesson: Lesson, studio: StudioLesson): string =>
	`<figure class="exhibit" data-stage="${lesson.lb}"><p class="find-number">Bild ${LESSONS.indexOf(lesson) + 1}</p><div class="exhibit-art">${pictureHtml(studio.picture, studio.finalLook)}</div><figcaption>${printIcon(lesson.id)}<span><b>${esc(PRINTS[lesson.id])}</b><small>${esc(studio.note)}</small></span></figcaption></figure>`;
