import type { Lesson, Stage, Track } from "../model/types";
import { STAGE_ARBEITEN } from "./stage-1-arbeiten";
import { STAGE_ROHSTOFFE } from "./stage-2-rohstoffe";
import { STAGE_KOHLENWASSERSTOFFE } from "./stage-3-kohlenwasserstoffe";
import { STAGE_KUNSTSTOFFE } from "./stage-4-kunststoffe";
import { STAGE_ALKOHOLE } from "./stage-5-alkohole";
import { STAGE_ZELLEN } from "./stage-6-zellen";
import { STAGE_GENETIK } from "./stage-7-genetik";
import { STAGE_RADIOAKTIVITAET } from "./stage-8-radioaktivitaet";
import { STAGE_KERNENERGIE } from "./stage-9-kernenergie";
import { STAGE_ENERGIEWENDE } from "./stage-10-energiewende";
import { STAGE_NERVENSYSTEM } from "./stage-11-nervensystem";
import { STAGE_KOMMUNIKATION } from "./stage-12-kommunikation";

/**
 * LehrplanPLUS Natur und Technik 9 (Mittelschule), one stage per section in
 * the order of the Fachlehrplan: LB 1 (Naturwissenschaftliches Arbeiten),
 * 2.1 to 2.4, 3.1 and 3.2, and 4.1 to 4.5. Lessons name their track:
 * Regelklasse (R) and Mittlere-Reife-Klasse (M).
 */
export const STAGES: Stage[] = [
	STAGE_ARBEITEN,
	STAGE_ROHSTOFFE,
	STAGE_KOHLENWASSERSTOFFE,
	STAGE_KUNSTSTOFFE,
	STAGE_ALKOHOLE,
	STAGE_ZELLEN,
	STAGE_GENETIK,
	STAGE_RADIOAKTIVITAET,
	STAGE_KERNENERGIE,
	STAGE_ENERGIEWENDE,
	STAGE_NERVENSYSTEM,
	STAGE_KOMMUNIKATION,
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
