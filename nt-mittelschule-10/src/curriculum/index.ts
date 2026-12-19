import type { Lesson, Stage, Track } from "../model/types";
import { STAGE_ARBEITEN } from "./stage-1-arbeiten";
import { STAGE_DIGITALTECHNIK } from "./stage-2-digitaltechnik";
import { STAGE_GEHIRN } from "./stage-3-gehirn";
import { STAGE_HORMONE } from "./stage-4-hormone";
import { STAGE_EVOLUTION } from "./stage-5-evolution";
import { STAGE_ZELLKERN } from "./stage-6-zellkern";
import { STAGE_BINDUNGEN } from "./stage-7-bindungen";
import { STAGE_KOHLENSTOFF } from "./stage-8-kohlenstoff";
import { STAGE_BEWEGUNGEN } from "./stage-9-bewegungen";

/**
 * LehrplanPLUS Natur und Technik M10 (Mittelschule), one stage per section in
 * the order of the Fachlehrplan: LB 1 (Naturwissenschaftliches Arbeiten),
 * LB 2 (Lebensgrundlage digitale Technik), 3.1 to 3.4 and 4.1 to 4.3. Only
 * the Mittlere-Reife-Klasse has Grade 10, so every lesson has the track M.
 */
export const STAGES: Stage[] = [
	STAGE_ARBEITEN,
	STAGE_DIGITALTECHNIK,
	STAGE_GEHIRN,
	STAGE_HORMONE,
	STAGE_EVOLUTION,
	STAGE_ZELLKERN,
	STAGE_BINDUNGEN,
	STAGE_KOHLENSTOFF,
	STAGE_BEWEGUNGEN,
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
