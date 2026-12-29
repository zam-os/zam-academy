// All 40 Grade 6 Latin (2. Fremdsprache) studio lessons, grouped by the 8 stages.
import type { StudioLesson } from "../types";
import { ACI } from "./aci";
import { HISTORIA } from "./historia";
import { MYTHOS } from "./mythos";
import { NOMINA } from "./nomina";
import { ROMA } from "./roma";
import { SALVE } from "./salve";
import { SYNTAX } from "./syntax";
import { VERBA } from "./verba";

export const STUDIO: StudioLesson[] = [
	...SALVE,
	...NOMINA,
	...VERBA,
	...SYNTAX,
	...ACI,
	...ROMA,
	...HISTORIA,
	...MYTHOS,
];

export const STUDIO_BY_ID: Map<string, StudioLesson> = new Map(
	STUDIO.map((lesson) => [lesson.id, lesson]),
);

export function studioLesson(id: string): StudioLesson {
	const found = STUDIO_BY_ID.get(id);
	if (!found) throw new Error(`Missing studio lesson: ${id}`);
	return found;
}
