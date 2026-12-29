import type { StudioLesson } from "../types";
import { LB1 } from "./lb1";
import { LB2 } from "./lb2";
import { LB3 } from "./lb3";
import { LB4 } from "./lb4";
import { LB5 } from "./lb5";
import { LB6 } from "./lb6";
import { LB7 } from "./lb7";

export const STUDIO: StudioLesson[] = [
	...LB1,
	...LB2,
	...LB3,
	...LB4,
	...LB5,
	...LB6,
	...LB7,
];

export const STUDIO_BY_ID: Record<string, StudioLesson> = Object.fromEntries(
	STUDIO.map((lesson) => [lesson.id, lesson]),
);

export function studioLesson(id: string): StudioLesson {
	const found = STUDIO_BY_ID[id];
	if (!found) throw new Error(`Missing studio lesson for ${id}`);
	return found;
}
