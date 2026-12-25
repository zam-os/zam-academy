// All studio lessons, in the order of the way through the station.
import type { StudioLesson } from "../types";
import { CELLS } from "./cells";
import { ENERGY } from "./energy";
import { FLOWERS } from "./flowers";
import { GROWING } from "./growing";
import { LAB } from "./lab";
import { MEADOW } from "./meadow";
import { MOVE } from "./move";
import { SENSES } from "./senses";

export const STUDIO: readonly StudioLesson[] = [
	...LAB,
	...CELLS,
	...SENSES,
	...MOVE,
	...ENERGY,
	...GROWING,
	...FLOWERS,
	...MEADOW,
];
const byId = new Map(STUDIO.map((lesson) => [lesson.id, lesson]));
export function studioLesson(id: string): StudioLesson {
	const lesson = byId.get(id);
	if (!lesson) throw new Error(`No studio form for ${id}`);
	return lesson;
}
