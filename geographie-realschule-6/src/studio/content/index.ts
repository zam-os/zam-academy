// All 25 five-step lessons for Geographie 6 Realschule, ordered by curriculum LB 1–7.
import type { StudioLesson } from "../types";
import { EUROPE_LESSONS } from "./c1-europe";
import { CLIMATE_LESSONS } from "./c2-climate";
import { FARMING_LESSONS } from "./c3-farming";
import { TRANSPORT_LESSONS } from "./c4-transport";
import { ENERGY_LESSONS } from "./c5-energy";
import { TOURISM_LESSONS } from "./c6-tourism";
import { CURRENT_LESSONS } from "./c7-current";

export const STUDIO_LESSONS: StudioLesson[] = [
	...EUROPE_LESSONS,
	...CLIMATE_LESSONS,
	...FARMING_LESSONS,
	...TRANSPORT_LESSONS,
	...ENERGY_LESSONS,
	...TOURISM_LESSONS,
	...CURRENT_LESSONS,
];

const BY_ID = new Map(STUDIO_LESSONS.map((lesson) => [lesson.id, lesson]));

export function studioLesson(id: string): StudioLesson {
	const found = BY_ID.get(id);
	if (!found) throw new Error(`Missing studio lesson for ${id}`);
	return found;
}
