// All lessons of the journey, in the order of the stops.
import type { StudioLesson } from "../types";
import { EVERYDAY } from "./everyday";
import { GRAMMAR1 } from "./grammar1";
import { GRAMMAR2 } from "./grammar2";
import { LEISURE } from "./leisure";
import { SCHOOL } from "./school";
import { WORLD } from "./world";

export const STUDIO: StudioLesson[] = [
	...WORLD,
	...EVERYDAY,
	...SCHOOL,
	...LEISURE,
	...GRAMMAR1,
	...GRAMMAR2,
];
const byId = new Map(STUDIO.map((lesson) => [lesson.id, lesson]));

export function studioLesson(id: string): StudioLesson {
	const lesson = byId.get(id);
	if (!lesson) throw new Error(`Lesson without step-by-step form: ${id}`);
	return lesson;
}
