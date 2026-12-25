// All lessons in the step-by-step form, in the order of the sites.
import type { StudioLesson } from "../types";
import { AQUEDUCT } from "./aqueduct";
import { CAPITOL } from "./capitol";
import { CIRCUS } from "./circus";
import { COLOSSEUM } from "./colosseum";
import { FORUM } from "./forum";
import { GATE } from "./gate";
import { LIBRARY } from "./library";
import { PANTHEON } from "./pantheon";

export const STUDIO: StudioLesson[] = [...GATE, ...PANTHEON, ...CIRCUS, ...AQUEDUCT, ...COLOSSEUM, ...FORUM, ...CAPITOL, ...LIBRARY];
const byId = new Map(STUDIO.map((lesson) => [lesson.id, lesson]));
export function studioLesson(id: string): StudioLesson {
	const lesson = byId.get(id);
	if (!lesson) throw new Error(`No studio form for ${id}`);
	return lesson;
}
