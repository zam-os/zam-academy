import type { Lesson, Source, Stage } from "../types";
import talk from "./stages/talk.json";
import structures from "./stages/structures.json";
import scotland from "./stages/scotland.json";
import usa from "./stages/usa.json";
import youthMusic from "./stages/youth-music.json";
import textsMedia from "./stages/texts-media.json";
import literature from "./stages/literature.json";
import languageMethods from "./stages/language-methods.json";
import outline from "./outline.json";

// One file per stage keeps each Lernbereich reviewable on its own. The order
// follows outline.json; the content suite checks shape and every identifier.
const byStage: Record<string, unknown[]> = {
	talk,
	structures,
	scotland,
	usa,
	"youth-music": youthMusic,
	"texts-media": textsMedia,
	literature,
	"language-methods": languageMethods,
};
export const STAGES = outline.stages as Stage[];
export const SOURCES = outline.sources as Source[];
export const LESSONS = STAGES.flatMap((stage) => byStage[stage.id] ?? []) as unknown as Lesson[];
export const CORE_LESSONS = LESSONS.filter((lesson) => !lesson.optional);
export const findLesson = (id: string): Lesson | undefined =>
	LESSONS.find((lesson) => lesson.id === id);