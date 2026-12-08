import type { Lesson, Source, Stage } from "../types";
import skills from "./stages/skills.json";
import language from "./stages/language.json";
import intercultural from "./stages/intercultural.json";
import textsMedia from "./stages/texts-media.json";
import methods from "./stages/methods.json";
import topics from "./stages/topics.json";
import outline from "./outline.json";

// One file per stage keeps each Lernbereich reviewable on its own. The order
// follows outline.json; the content suite checks shape and every identifier.
const byStage: Record<string, unknown[]> = {
	skills,
	language,
	intercultural,
	"texts-media": textsMedia,
	methods,
	topics,
};
export const STAGES = outline.stages as Stage[];
export const SOURCES = outline.sources as Source[];
export const LESSONS = STAGES.flatMap((stage) => byStage[stage.id] ?? []) as unknown as Lesson[];
export const CORE_LESSONS = LESSONS.filter((lesson) => !lesson.optional);
export const findLesson = (id: string): Lesson | undefined =>
	LESSONS.find((lesson) => lesson.id === id);
