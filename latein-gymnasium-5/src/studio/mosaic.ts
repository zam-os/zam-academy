// Every finished lesson becomes a mosaic. It shows the lesson's own drawing
// in its last state, a Latin line and what the line means.
import { esc } from "../practice";
import type { Lesson } from "../types";
import { hear } from "./rich";
import { pictureHtml } from "./scenes/picture";
import { SITES } from "./sites";
import type { StudioLesson } from "./types";

export const mosaic = (lesson: Lesson, studio: StudioLesson): string =>
	`<figure class="mosaic" data-stage="${lesson.stage}"><div class="mosaic-art">${pictureHtml(studio.picture, studio.finalLook)}</div><figcaption><b>${esc(SITES[lesson.stage].name)} · ${esc(studio.topic)}</b><p><span lang="la">${esc(studio.card[0])}</span>${hear(studio.card[0])}</p><p class="sense">${esc(studio.card[1])}</p></figcaption></figure>`;
