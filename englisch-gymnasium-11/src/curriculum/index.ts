import type { Lesson, Source, Stage } from "../types";
import talk from "./stages/talk.json";
import structures from "./stages/structures.json";
import postcolonial from "./stages/postcolonial.json";
import worldCities from "./stages/world-cities.json";
import global from "./stages/global.json";
import textsMedia from "./stages/texts-media.json";
import future from "./stages/future.json";
import methods from "./stages/methods.json";
import outline from "./outline.json";

// One file per stage keeps each Lernbereich reviewable on its own. The order
// follows outline.json; the content suite checks shape and every identifier.
const byStage: Record<string, unknown[]> = {
	talk,
	structures,
	postcolonial,
	"world-cities": worldCities,
	global,
	"texts-media": textsMedia,
	future,
	methods,
};
export const STAGES = outline.stages as Stage[];
export const SOURCES = outline.sources as Source[];
export const LESSONS = STAGES.flatMap((stage) => byStage[stage.id] ?? []) as unknown as Lesson[];
export const CORE_LESSONS = LESSONS.filter((lesson) => !lesson.optional);
export const findLesson = (id: string): Lesson | undefined =>
	LESSONS.find((lesson) => lesson.id === id);