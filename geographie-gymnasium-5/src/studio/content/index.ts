// All lessons in the step-by-step form, in the order of the learning path.
import type { StudioLesson } from "../types";
import { CITY } from "./city";
import { FARM } from "./farm";
import { NATURE } from "./nature";
import { PLANET } from "./planet";
import { TOOLS } from "./tools";

export const STUDIO: StudioLesson[] = [...TOOLS, ...PLANET, ...NATURE, ...FARM, ...CITY];
const byId = new Map(STUDIO.map((lesson) => [lesson.id, lesson]));
export function studioLesson(id: string): StudioLesson {
	const lesson = byId.get(id);
	if (!lesson) throw new Error(`No studio form for ${id}`);
	return lesson;
}
