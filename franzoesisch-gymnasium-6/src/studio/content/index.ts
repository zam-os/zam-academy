// All 28 lessons of Französisch 6 (1. Fremdsprache, Gymnasium) in journey order.
import type { StudioLesson } from "../types";
import { CULTURE } from "./culture";
import { GRAMMAIRE } from "./grammaire";
import { JOURNEE } from "./journee";
import { OUTILS } from "./outils";
import { PASSE } from "./passe";
import { PRONOMS } from "./pronoms";
import { VOYAGE } from "./voyage";
import { VOYAGER } from "./voyager";

export const STUDIO_LESSONS: StudioLesson[] = [
	...JOURNEE,
	...GRAMMAIRE,
	...PRONOMS,
	...PASSE,
	...VOYAGE,
	...VOYAGER,
	...CULTURE,
	...OUTILS,
];

export const STUDIO = new Map<string, StudioLesson>(
	STUDIO_LESSONS.map((lesson) => [lesson.id, lesson]),
);

export function studioLesson(id: string): StudioLesson {
	const lesson = STUDIO.get(id);
	if (!lesson) throw new Error(`No studio lesson for ${id}`);
	return lesson;
}
