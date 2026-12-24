// The step-by-step form of the lessons. The text on each step stays short
// because a step shows one thing at a time; quick checks, short answers and
// tasks still come from lessons.json, the cards from cell.json.
import type { StudioLesson } from "../types";
import { BODY } from "./body";
import { ANIMALS, PLANTS } from "./outside";
import { LAB } from "./lab";
import { LIFE } from "./life";

export const STUDIO: StudioLesson[] = [...LAB, ...LIFE, ...BODY, ...ANIMALS, ...PLANTS];
export function studioLesson(id: string): StudioLesson {
	const found = STUDIO.find((lesson) => lesson.id === id);
	if (!found) throw new Error(`Missing lesson content: ${id}`);
	return found;
}
