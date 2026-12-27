// Every finished lesson adds a French postcard to the learner's postcard album.
// It shows the lesson's own drawing in its final look, a postage stamp and one line.
import { esc } from "../practice";
import type { Lesson } from "../types";
import { hear } from "./rich";
import { pictureHtml } from "./scenes/picture";
import { STOPS } from "./stops";
import type { StudioLesson } from "./types";

const postage = `<svg class="stamp" viewBox="0 0 68 60" aria-hidden="true"><path d="M2 18q6-4 12 0t12 0M2 28q6-4 12 0t12 0M2 38q6-4 12 0t12 0" fill="none" stroke="var(--page-accent)" stroke-width="2" opacity=".55"/><rect x="24" y="5" width="40" height="48" rx="3" fill="#fffdf5" stroke="var(--page-accent)" stroke-width="2.5" stroke-dasharray="4 2.5"/><circle cx="44" cy="24" r="10" fill="var(--page-accent)" opacity=".2"/><path d="M32 34h24l-3-9H38c-4 0-6 4-6 9Z" fill="var(--page-accent)"/><path d="M40 28h5v3h-5ZM47 28h4v3h-4Z" fill="#fffdf5"/><path d="M31 44h26" stroke="var(--page-accent)" stroke-width="2" stroke-linecap="round"/></svg>`;

export const postcard = (lesson: Lesson, studio: StudioLesson): string =>
	`<figure class="diary-page postcard" data-stage="${lesson.stage}"><div class="diary-art">${pictureHtml(studio.picture, studio.finalLook)}</div><figcaption>${postage}<b>${esc(STOPS[lesson.stage].name)} · ${esc(studio.topic)}</b><p lang="fr">${esc(studio.card)}</p>${hear(studio.card)}</figcaption></figure>`;
