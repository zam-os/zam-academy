// Registry of all 44 Grade 6 studio lessons across the 8 Roman/Italian stages.
import type { StudioLesson } from "../types";
import { ARCUS } from "./arcus";
import { BASILICA } from "./basilica";
import { MILIARIUM } from "./miliarium";
import { POMPEII } from "./pompeii";
import { ROSTRA } from "./rostra";
import { TABULARIUM } from "./tabularium";
import { THEATRUM } from "./theatrum";
import { THERMAE } from "./thermae";

export const STUDIO: StudioLesson[] = [
	...ARCUS,
	...MILIARIUM,
	...THERMAE,
	...BASILICA,
	...POMPEII,
	...ROSTRA,
	...THEATRUM,
	...TABULARIUM,
];

const BY_ID = new Map(STUDIO.map((lesson) => [lesson.id, lesson]));

export function studioLesson(id: string): StudioLesson {
	const found = BY_ID.get(id);
	if (!found) throw new Error(`Missing studio lesson: ${id}`);
	return found;
}
