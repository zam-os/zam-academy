// Registry of all 38 five-step Grade 6 NT studio lessons.
import type { StudioLesson } from "../types";
import { METHODS_LESSONS } from "./c1-methods";
import { WATER_A_LESSONS } from "./c2-water-a";
import { WATER_B_LESSONS } from "./c2-water-b";
import { AQUATIC_LESSONS } from "./c3-aquatic";
import { SOIL_LESSONS } from "./c4-soil";
import { HEALTH_LESSONS } from "./c5-health";
import { MECHANICS_LESSONS } from "./c6-mechanics";
import { MOTION_LESSONS } from "./c7-motion";

export const STUDIO_LESSONS: StudioLesson[] = [
	...METHODS_LESSONS,
	...WATER_A_LESSONS,
	...WATER_B_LESSONS,
	...AQUATIC_LESSONS,
	...SOIL_LESSONS,
	...HEALTH_LESSONS,
	...MECHANICS_LESSONS,
	...MOTION_LESSONS,
];

const BY_ID = new Map(STUDIO_LESSONS.map((lesson) => [lesson.id, lesson]));

export function studioLesson(id: string): StudioLesson {
	const found = BY_ID.get(id);
	if (!found) throw new Error(`Missing studio lesson: ${id}`);
	return found;
}
