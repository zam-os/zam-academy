// Every finished lesson adds a stamped French travel ticket (Reise-Ticket / Billet)
// to the learner's ticket collection: final drawing, railway punch stamp, and souvenir line.
import { esc } from "../practice";
import type { Lesson } from "../types";
import { hear } from "./rich";
import { pictureHtml } from "./scenes/picture";
import { STOPS } from "./stops";
import type { StudioLesson } from "./types";

const railwayStamp = `<svg class="stamp" viewBox="0 0 68 60" aria-hidden="true"><rect x="6" y="10" width="56" height="40" rx="6" fill="#fffdf5" stroke="var(--page-accent)" stroke-width="2.5" stroke-dasharray="5 2.5"/><circle cx="6" cy="30" r="5" fill="#fffdf5" stroke="var(--page-accent)" stroke-width="2"/><circle cx="62" cy="30" r="5" fill="#fffdf5" stroke="var(--page-accent)" stroke-width="2"/><path d="M18 35h32l-3-10H25c-4 0-7 4-7 10Z" fill="var(--page-accent)"/><path d="M27 29h6v3h-6ZM36 29h6v3h-6Z" fill="#fffdf5"/><circle cx="24" cy="38" r="2.8" fill="var(--page-accent)"/><circle cx="44" cy="38" r="2.8" fill="var(--page-accent)"/><path d="M18 43h32" stroke="var(--page-accent)" stroke-width="2" stroke-linecap="round"/></svg>`;

export const ticket = (lesson: Lesson, studio: StudioLesson): string =>
	`<figure class="diary-page ticket" data-stage="${lesson.stage}"><div class="diary-art">${pictureHtml(studio.picture, studio.finalLook)}</div><figcaption>${railwayStamp}<b>${esc(STOPS[lesson.stage].name)} · ${esc(studio.topic)}</b><p lang="fr">${esc(studio.card)}</p>${hear(studio.card)}</figcaption></figure>`;
