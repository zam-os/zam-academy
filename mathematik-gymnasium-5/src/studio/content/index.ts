import type { StudioLesson } from "../types";
import { S1 } from "./s1";
import { S1B } from "./s1b";
import { S2 } from "./s2";
import { S2B } from "./s2b";
import { S3 } from "./s3";
import { S3B } from "./s3b";
import { S4 } from "./s4";
import { S4B } from "./s4b";

export const STUDIO: StudioLesson[] = [
	...S1,
	...S1B,
	...S2,
	...S2B,
	...S3,
	...S3B,
	...S4,
	...S4B,
];
const BY_ID = new Map(STUDIO.map((lesson) => [lesson.id, lesson]));
/** The staging of a lesson; its knowledge and tasks are in src/curriculum. */
export function studioLesson(id: string): StudioLesson {
	const found = BY_ID.get(id);
	if (!found) throw new Error(`Keine Bühne für ${id}`);
	return found;
}
