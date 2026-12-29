// Every finished lesson becomes a picture postcard. It shows the lesson's own
// drawing and three English expressions from the journey.
import { esc } from "../practice";
import type { Lesson } from "../types";
import { hear } from "./rich";
import { pictureHtml } from "./picture";
import { motif } from "./art";
import type { StudioLesson } from "./types";

/** The stamp repeats the object from this lesson’s picture search. */
const stamp = (icon: string): string =>
	`<svg class="stamp" viewBox="0 0 74 82" aria-hidden="true"><path d="M8 4H70V78H8Z" fill="#fffdf5" stroke="#156272" stroke-width="4" stroke-dasharray="5 4"/><path d="M14 10H64V72H14Z" fill="#a2e3dd"/><g transform="translate(39 42) scale(.5)">${motif(icon)}</g><g fill="none" stroke="#33303c" stroke-width="2" opacity=".55"><circle cx="16" cy="62" r="14"/><path d="M6 57H26M6 65H26M10 54V68M16 54V68M22 54V68"/></g></svg>`;

export const postcard = (lesson: Lesson, studio: StudioLesson): string =>
	`<figure class="postcard" data-stage="${lesson.stage}"><div class="postcard-art">${pictureHtml(studio, -1)}</div><figcaption>${stamp(studio.find.icon)}<b>${esc(studio.topic)}</b><p lang="en">${esc(studio.frames.map((f) => f.term).join(" · "))}</p>${hear(studio.frames.map((f) => f.term).join(" · "))}</figcaption></figure>`;
