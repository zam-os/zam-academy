// Registry of all 19 studio lessons for GPG 6 Mittelschule.
import type { StudioLesson } from "../types";
import { LB1 } from "./lb1";
import { LB2 } from "./lb2";
import { LB3 } from "./lb3";
import { LB4 } from "./lb4";

export const STUDIO: StudioLesson[] = [...LB1, ...LB2, ...LB3, ...LB4];
const byId = new Map(STUDIO.map((lesson) => [lesson.id, lesson]));

export function studioLesson(id: string): StudioLesson {
	const found = byId.get(id);
	if (!found) throw new Error(`Missing studio lesson: ${id}`);
	return found;
}
