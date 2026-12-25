// All lessons in the step-by-step form, in the order of the learning path.
import type { StudioLesson } from "../types";
import { BODY } from "./body";
import { LIGHT } from "./light";
import { MATTER } from "./matter";
import { METHOD } from "./method";
import { MOVING } from "./moving";
import { WARMTH } from "./warmth";

export const STUDIO: StudioLesson[] = [...METHOD, ...WARMTH, ...LIGHT, ...BODY, ...MOVING, ...MATTER];
const byId = new Map(STUDIO.map((lesson) => [lesson.id, lesson]));
export function studioLesson(id: string): StudioLesson {
	const lesson = byId.get(id);
	if (!lesson) throw new Error(`No studio form for ${id}`);
	return lesson;
}
