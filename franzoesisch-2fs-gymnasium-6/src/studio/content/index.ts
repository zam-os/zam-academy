// All 46 Grade 6 (2nd foreign language) lessons in their learning-world form,
// ordered along the eight stops of the France train tour.
import type { StudioLesson } from "../types";
import { COMPRENDRE } from "./comprendre";
import { ECHANGES } from "./echanges";
import { FRANCE } from "./france";
import { JOURNEE } from "./journee";
import { OUTILS } from "./outils";
import { RENCONTRES } from "./rencontres";
import { VERBES } from "./verbes";
import { VIE } from "./vie";

export const STUDIO_LESSONS: StudioLesson[] = [
	...RENCONTRES,
	...VIE,
	...VERBES,
	...ECHANGES,
	...JOURNEE,
	...FRANCE,
	...COMPRENDRE,
	...OUTILS,
];

export const STUDIO: StudioLesson[] = STUDIO_LESSONS;

const BY_ID = new Map(STUDIO_LESSONS.map((lesson) => [lesson.id, lesson]));

export function studioLesson(id: string): StudioLesson {
	const found = BY_ID.get(id);
	if (!found) throw new Error(`Missing studio lesson: ${id}`);
	return found;
}
