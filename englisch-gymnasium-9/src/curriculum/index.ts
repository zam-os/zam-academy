import type { Lesson, Source, Stage } from "../types";
import downUnder from "./stages/down-under.json";
import languageMethods from "./stages/language-methods.json";
import literature from "./stages/literature.json";
import media from "./stages/media.json";
import schoolWork from "./stages/school-work.json";
import structures from "./stages/structures.json";
import talk from "./stages/talk.json";
import outline from "./outline.json";

// One file per stage keeps each Lernbereich reviewable on its own. The order
// follows outline.json; the content suite checks shape and every identifier.
const byStage: Record<string, unknown[]> = {
	talk,
	structures,
	"down-under": downUnder,
	"school-work": schoolWork,
	media,
	literature,
	"language-methods": languageMethods,
};
export const STAGES = outline.stages as Stage[];
export const SOURCES = outline.sources as Source[];
export const LESSONS = STAGES.flatMap((stage) => byStage[stage.id] ?? []) as unknown as Lesson[];
export const CORE_LESSONS = LESSONS.filter((lesson) => !lesson.optional);
export const findLesson = (id: string): Lesson | undefined =>
	LESSONS.find((lesson) => lesson.id === id);
