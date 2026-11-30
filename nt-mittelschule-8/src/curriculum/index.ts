import type { Lesson, Stage, Track } from "../model/types";
import { STAGE_ARBEITEN } from "./stage-1-arbeiten";
import { STAGE_MAGNETISMUS } from "./stage-2-magnetismus";
import { STAGE_INDUKTION } from "./stage-3-induktion";
import { STAGE_ENERGIE } from "./stage-4-energie";
import { STAGE_KRAFTWERKE } from "./stage-5-kraftwerke";
import { STAGE_SCHALL } from "./stage-11-schall";
import { STAGE_REAKTIONSENERGIE } from "./stage-reaktionsenergie";
import { STAGE_MIKROORGANISMEN } from "./stage-mikroorganismen";
import { STAGE_INFEKTIONEN } from "./stage-infektionen";
import { STAGE_SUCHT } from "./stage-sucht";
import { STAGE_ENTWICKLUNG } from "./stage-entwicklung";
import { STAGE_MATERIE } from "./stage-materie";
import { STAGE_REAKTIONEN } from "./stage-reaktionen";
import { STAGE_SAEUREN } from "./stage-saeuren";
import { STAGE_SALZE } from "./stage-salze";

/**
 * LehrplanPLUS Natur und Technik 8 (Mittelschule), one stage per section in
 * the order of the Fachlehrplan: LB 1 (Arbeitsweisen), 2.1 to 2.5, 3.1 to 3.5
 * and 4.1 to 4.4. Lessons name their track: Regelklasse (R) and
 * Mittlere-Reife-Klasse (M).
 */
export const STAGES: Stage[] = [
	STAGE_ARBEITEN,
	STAGE_MAGNETISMUS,
	STAGE_INDUKTION,
	STAGE_ENERGIE,
	STAGE_KRAFTWERKE,
	STAGE_REAKTIONSENERGIE,
	STAGE_MIKROORGANISMEN,
	STAGE_INFEKTIONEN,
	STAGE_SUCHT,
	STAGE_ENTWICKLUNG,
	STAGE_SCHALL,
	STAGE_MATERIE,
	STAGE_REAKTIONEN,
	STAGE_SAEUREN,
	STAGE_SALZE,
];
export const ALL_LESSONS: Lesson[] = STAGES.flatMap((stage) => stage.lessons);

export function findLessonById(
	id: string,
): { stage: Stage; lesson: Lesson } | undefined {
	for (const stage of STAGES) {
		const lesson = stage.lessons.find((entry) => entry.id === id);
		if (lesson) return { stage, lesson };
	}
	return undefined;
}

export function findStageById(id: string): Stage | undefined {
	return STAGES.find((stage) => stage.id === id);
}

export function lessonsForTrack(track: Track | "alle"): Lesson[] {
	return track === "alle"
		? ALL_LESSONS
		: ALL_LESSONS.filter((lesson) => lesson.tracks.includes(track));
}

export function nextLesson(
	id: string,
	track: Track | "alle" = "alle",
): Lesson | undefined {
	const position = ALL_LESSONS.findIndex((entry) => entry.id === id);
	return position < 0
		? undefined
		: ALL_LESSONS.slice(position + 1).find(
				(entry) => track === "alle" || entry.tracks.includes(track),
			);
}

export function previousLesson(
	id: string,
	track: Track | "alle" = "alle",
): Lesson | undefined {
	const position = ALL_LESSONS.findIndex((entry) => entry.id === id);
	return position < 0
		? undefined
		: ALL_LESSONS.slice(0, position)
				.reverse()
				.find((entry) => track === "alle" || entry.tracks.includes(track));
}

/** A saved/deep-linked lesson outside the selected path must not hijack Continue. */
export function continuationLesson(id: string, track: Track | "alle"): Lesson {
	const current = findLessonById(id)?.lesson;
	return current && (track === "alle" || current.tracks.includes(track))
		? current
		: lessonsForTrack(track)[0];
}

/** Keep stage numbers consecutive when the other track's stages are absent. */
export function stageNumberForTrack(
	id: string,
	track: Track | "alle",
): number | undefined {
	const visible = STAGES.filter(
		(stage) =>
			track === "alle" ||
			stage.lessons.some((lesson) => lesson.tracks.includes(track)),
	);
	const index = visible.findIndex((stage) => stage.id === id);
	return index < 0 ? undefined : index + 1;
}
