// All lessons in the step-by-step form, in the order of the learning path.
import type { StudioLesson } from "../types";
import { FORCES } from "./forces";
import { HOME } from "./home";
import { MAP_LESSONS } from "./maps";
import { SKY } from "./sky";
import { START } from "./start";
import { TOWN } from "./town";

export const STUDIO: StudioLesson[] = [...START, ...SKY, ...MAP_LESSONS, ...FORCES, ...HOME, ...TOWN];
const byId = new Map(STUDIO.map((lesson) => [lesson.id, lesson]));
export function studioLesson(id: string): StudioLesson {
	const lesson = byId.get(id);
	if (!lesson) throw new Error(`No studio form for ${id}`);
	return lesson;
}
