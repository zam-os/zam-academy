// Every finished lesson becomes a picture postcard. It shows the lesson's own
// drawing in its last state and one English line from the journey.
import { esc } from "../practice";
import type { Lesson } from "../types";
import { hear } from "./rich";
import { pictureHtml } from "./scenes/picture";
import { STOPS } from "./stops";
import type { StudioLesson } from "./types";

/** The stamp carries the sign of the stop, with a postmark over its edge. */
const stamp = (stage: string): string =>
	`<svg class="stamp" viewBox="0 0 74 82" aria-hidden="true"><path d="M8 4H70V78H8Z" fill="#fffdf5" stroke="#b9ab8c" stroke-width="4" stroke-dasharray="5 4"/><path d="M14 10H64V72H14Z" fill="#d9edf5"/><g transform="translate(39 42) scale(.5)">${STOPS[stage].sign}</g><g fill="none" stroke="#33303c" stroke-width="2" opacity=".55"><circle cx="16" cy="62" r="14"/><path d="M4 58h24M4 66h24"/></g></svg>`;

export const postcard = (lesson: Lesson, studio: StudioLesson): string =>
	`<figure class="postcard" data-stage="${lesson.stage}"><div class="postcard-art">${pictureHtml(studio.picture, studio.finalLook)}</div><figcaption>${stamp(lesson.stage)}<b>${esc(STOPS[lesson.stage].name)} · ${esc(studio.topic)}</b><p lang="en">${esc(studio.card)}</p>${hear(studio.card)}</figcaption></figure>`;
