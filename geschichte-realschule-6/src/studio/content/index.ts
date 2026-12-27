// All studio lessons, in the order of the way through the dig.
import type { StudioLesson } from "../types";
import { CHANGE } from "./change";
import { EGYPT } from "./egypt";
import { GREECE } from "./greece";
import { LIVES } from "./lives";
import { PREHISTORY } from "./prehistory";
import { RESEARCH } from "./research";
import { ROME } from "./rome";
import { TECHNOLOGY } from "./technology";

export const STUDIO: readonly StudioLesson[] = [
	...RESEARCH,
	...PREHISTORY,
	...EGYPT,
	...GREECE,
	...ROME,
	...CHANGE,
	...TECHNOLOGY,
	...LIVES,
];
const byId = new Map(STUDIO.map((lesson) => [lesson.id, lesson]));
export function studioLesson(id: string): StudioLesson {
	const lesson = byId.get(id);
	if (!lesson) throw new Error(`No studio form for ${id}`);
	return lesson;
}
