import type { StudioLesson } from "../types";
import { S1 } from "./s1";
import { S2 } from "./s2";
import { S3 } from "./s3";
import { S4 } from "./s4";
import { S5 } from "./s5";
import { S6 } from "./s6";
import { S7 } from "./s7";

export const STUDIO: StudioLesson[] = [
	...S1,
	...S2,
	...S3,
	...S4,
	...S5,
	...S6,
	...S7,
];
const BY_ID = new Map(STUDIO.map((lesson) => [lesson.id, lesson]));
/** The staging of a lesson; its knowledge and tasks are in src/curriculum. */
export function studioLesson(id: string): StudioLesson {
	const found = BY_ID.get(id);
	if (!found) throw new Error(`Keine Bühne für ${id}`);
	return found;
}
