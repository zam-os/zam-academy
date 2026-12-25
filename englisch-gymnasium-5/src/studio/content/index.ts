// All lessons of the journey, in the order of the stops.
import type { StudioLesson } from "../types";
import { ALLTAG } from "./alltag";
import { ANKOMMEN } from "./ankommen";
import { FAMILIE } from "./familie";
import { KOENNEN } from "./koennen";
import { ORTE } from "./orte";
import { SAETZE } from "./saetze";
import { WOERTER } from "./woerter";
import { ZEITEN } from "./zeiten";

export const STUDIO: StudioLesson[] = [
	...ANKOMMEN,
	...FAMILIE,
	...WOERTER,
	...SAETZE,
	...ZEITEN,
	...ALLTAG,
	...ORTE,
	...KOENNEN,
];
const byId = new Map(STUDIO.map((lesson) => [lesson.id, lesson]));

export function studioLesson(id: string): StudioLesson {
	const lesson = byId.get(id);
	if (!lesson) throw new Error(`Lesson without step-by-step form: ${id}`);
	return lesson;
}
