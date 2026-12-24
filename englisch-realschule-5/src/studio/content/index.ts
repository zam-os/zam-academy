// The step-by-step form of the lessons. The text on each step stays short
// because a step shows one thing at a time; quick checks, short answers and
// writing tasks still come from cell.json and lessons.json.
import type { StudioLesson } from "../types";
import { EVERYDAY } from "./everyday";
import { FORMS } from "./forms";
import { LEISURE } from "./leisure";
import { SCHOOL } from "./school";
import { STORIES } from "./stories";
import { TENSES } from "./tenses";
import { WORLD } from "./world";

export const STUDIO: StudioLesson[] = [...WORLD, ...EVERYDAY, ...SCHOOL, ...LEISURE, ...FORMS, ...TENSES, ...STORIES];
export function studioLesson(id: string): StudioLesson {
	const found = STUDIO.find((lesson) => lesson.id === id);
	if (!found) throw new Error(`Missing lesson content: ${id}`);
	return found;
}
