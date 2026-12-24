// Every finished lesson becomes a picture postcard. It shows the lesson's own
// drawing in its last state and one English line from Mia and Leo.
import { esc } from "../practice";
import type { Lesson } from "../types";
import { STOPS } from "./stops";
import { hear } from "./rich";
import { pictureHtml } from "./scenes/picture";
import type { StudioLesson } from "./types";

const stamp = `<svg class="stamp" viewBox="0 0 60 72" aria-hidden="true"><path d="M4 4h52v64H4Z" fill="#fffdf5" stroke="#b9ab8c" stroke-width="4" stroke-dasharray="4 3"/><path d="M11 11h38v50H11Z" fill="var(--stage-accent)"/><path d="M18 44l7-13 5 8 4-5 8 10Z" fill="#fffdf5"/><circle cx="37" cy="24" r="5" fill="#ffd166"/></svg>`;

export function postcard(lesson: Lesson, studio: StudioLesson): string {
	return `<figure class="postcard" data-stage="${lesson.stage}"><div class="postcard-art">${pictureHtml(studio.picture, studio.finalLook)}</div><figcaption>${stamp}<b>Neue Postkarte aus ${esc(STOPS[lesson.stage].from)}</b><p lang="en">${esc(studio.card)}</p>${hear(studio.card)}</figcaption></figure>`;
}
