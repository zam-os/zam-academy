// All lessons in the step-by-step form, in the order of the trail.
import type { StudioLesson } from "../types";
import { HOME } from "./home";
import { ATHENS } from "./athens";
import { PAST } from "./past";
import { PLANET } from "./planet";
import { TOGETHER } from "./together";

export const STUDIO: StudioLesson[] = [...PLANET, ...HOME, ...PAST, ...ATHENS, ...TOGETHER];
const byId = new Map(STUDIO.map((lesson) => [lesson.id, lesson]));
export function studioLesson(id: string): StudioLesson {
	const lesson = byId.get(id);
	if (!lesson) throw new Error(`No studio form for ${id}`);
	return lesson;
}
