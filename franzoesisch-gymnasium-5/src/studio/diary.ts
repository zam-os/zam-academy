// Every finished lesson becomes a page of the travel diary. It shows the
// lesson's own drawing in its last state and one French line.
import { esc } from "../practice";
import type { Lesson } from "../types";
import { hear } from "./rich";
import { pictureHtml } from "./scenes/picture";
import { STOPS } from "./stops";
import type { StudioLesson } from "./types";

const stamp = `<svg class="stamp" viewBox="0 0 60 60" aria-hidden="true"><circle cx="30" cy="30" r="26" fill="none" stroke="var(--page-accent)" stroke-width="3"/><circle cx="30" cy="30" r="19" fill="none" stroke="var(--page-accent)" stroke-width="2" stroke-dasharray="3 3"/><path d="M16 35h28l-4-11H24c-5 0-8 5-8 11Z" fill="var(--page-accent)"/><path d="M26 28h6v4h-6ZM35 28h5v4h-5Z" fill="#fffdf5"/></svg>`;

export const diaryPage = (lesson: Lesson, studio: StudioLesson): string =>
	`<figure class="diary-page" data-stage="${lesson.stage}"><div class="diary-art">${pictureHtml(studio.picture, studio.finalLook)}</div><figcaption>${stamp}<b>${esc(STOPS[lesson.stage].name)} · ${esc(studio.topic)}</b><p lang="fr">${esc(studio.card)}</p>${hear(studio.card)}</figcaption></figure>`;
