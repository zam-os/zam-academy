// The step-by-step form of the lessons. The text on each step stays short
// because a step shows one thing at a time; quick checks and cases still come
// from cell.json and lessons.json.
import type { StudioLesson } from "../types";
import { LESEN } from "./lesen";
import { SCHREIBEN } from "./schreiben";
import { SPRACHE_A } from "./sprache-a";
import { SPRACHE_B } from "./sprache-b";
import { SPRECHEN } from "./sprechen";

export const STUDIO: StudioLesson[] = [
	...SPRECHEN,
	...LESEN,
	...SCHREIBEN,
	...SPRACHE_A,
	...SPRACHE_B,
];
export function studioLesson(id: string): StudioLesson {
	const found = STUDIO.find((lesson) => lesson.id === id);
	if (!found) throw new Error(`Missing lesson content: ${id}`);
	return found;
}
