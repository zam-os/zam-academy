// The step-by-step form of the lessons. The text on each step stays short
// because a step shows one thing at a time; quick checks and cases still come
// from cell.json and lessons.json.
import type { StudioLesson } from "../types";
import { characters, listening, sentenceParts, story } from "./engines";
import { LESEN } from "./lesen";
import { RECHTSCHREIBEN } from "./rechtschreiben";
import { SCHREIBEN } from "./schreiben";
import { SPRACHE } from "./sprache";
import { SPRECHEN } from "./sprechen";

export { DISCOVERY_TRAIN } from "./engines";
export const STUDIO: StudioLesson[] = [
	...SPRECHEN,
	...LESEN,
	...SCHREIBEN,
	...SPRACHE,
	...RECHTSCHREIBEN,
	listening,
	characters,
	story,
	sentenceParts,
];
export function studioLesson(id: string): StudioLesson {
	const found = STUDIO.find((lesson) => lesson.id === id);
	if (!found) throw new Error(`Missing lesson content: ${id}`);
	return found;
}
