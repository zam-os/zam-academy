import type { StudioLesson } from "../types";
import { COMPRENDRE } from "./comprendre";
import { ECHANGES } from "./echanges";
import { FRANCE } from "./france";
import { JOURNEE } from "./journee";
import { OUTILS } from "./outils";
import { RENCONTRES } from "./rencontres";
import { VERBES } from "./verbes";
import { VIE } from "./vie";

/** Everything the step-by-step lessons add to the published lesson texts. */
export const STUDIO: StudioLesson[] = [
	...RENCONTRES,
	...VIE,
	...VERBES,
	...ECHANGES,
	...JOURNEE,
	...FRANCE,
	...COMPRENDRE,
	...OUTILS,
];

const byId = new Map(STUDIO.map((lesson) => [lesson.id, lesson]));
export function studioLesson(id: string): StudioLesson {
	const lesson = byId.get(id);
	if (!lesson) throw new Error(`Missing lesson content: ${id}`);
	return lesson;
}
