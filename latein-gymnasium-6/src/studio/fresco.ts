// Every finished Grade 6 lesson adds a Pompeian wall fresco ("Fresko") to the
// learner's gallery: its own drawing in its final state, a Latin motto with
// local voice playback, and what it means.
import { esc } from "../practice";
import type { Lesson } from "../types";
import { hear } from "./rich";
import { pictureHtml } from "./scenes/picture";
import { SITES } from "./sites";
import type { StudioLesson } from "./types";

export const fresco = (lesson: Lesson, studio: StudioLesson): string =>
	`<figure class="fresco" data-stage="${lesson.stage}"><div class="fresco-art">${pictureHtml(studio.picture, studio.finalLook)}</div><figcaption><b>${esc(SITES[lesson.stage].name)} · ${esc(studio.topic)}</b><p><span lang="la">${esc(studio.card[0])}</span>${hear(studio.card[0])}</p><p class="sense">${esc(studio.card[1])}</p></figcaption></figure>`;
