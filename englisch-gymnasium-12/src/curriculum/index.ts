import type { Lesson, Source, Stage, Track } from "../types";
import communicateA from "./stages/communicate-a.json";
import communicateB from "./stages/communicate-b.json";
import language from "./stages/language.json";
import intercultural from "./stages/intercultural.json";
import textsMedia from "./stages/texts-media.json";
import methods from "./stages/methods.json";
import topicsA from "./stages/topics-a.json";
import topicsB from "./stages/topics-b.json";
import outline from "./outline.json";

// One file per Lernbereich keeps each area reviewable on its own; the two
// larger areas are split into two files. The order follows outline.json and
// the content suite checks shape and every identifier.
const byStage: Record<string, unknown[]> = {
	communicate: [...communicateA, ...communicateB],
	language,
	intercultural,
	"texts-media": textsMedia,
	methods,
	topics: [...topicsA, ...topicsB],
};
export const STAGES = outline.stages as Stage[];
export const SOURCES = outline.sources as Source[];
export const LESSONS = STAGES.flatMap((stage) => byStage[stage.id] ?? []) as unknown as Lesson[];
/** Lessons of the chosen Anforderungsniveau; eA lessons include the shared ones. */
export const lessonsFor = (track: Track): Lesson[] =>
	LESSONS.filter((lesson) => lesson.tracks.includes(track));
export const findLesson = (id: string): Lesson | undefined =>
	LESSONS.find((lesson) => lesson.id === id);
export const trackLabel = (track: Track): string =>
	track === "eA" ? "erhöhtes Anforderungsniveau" : "grundlegendes Anforderungsniveau";
export const curriculumUrl = (track: Track): string =>
	track === "eA"
		? "https://www.lehrplanplus.bayern.de/fachlehrplan/gymnasium/12/englisch/erhoeht"
		: "https://www.lehrplanplus.bayern.de/fachlehrplan/gymnasium/12/englisch/grundlegend";
