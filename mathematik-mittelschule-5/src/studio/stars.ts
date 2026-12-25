// What a step-by-step lesson counts. Stars come only from solved tasks: one
// for the three workshop orders, one for the practice tasks of each level.
import type { DifficultyLevel, Lesson } from "../model/types";

export interface Evidence {
	quizDone: string[];
	/** Reached lab goals per lesson, by their id. */
	labGoals: Record<string, string[]>;
	/** Solved practice places, "lesson:level:1" to "lesson:level:3". */
	places: string[];
}
export const placeKey = (
	id: string,
	level: DifficultyLevel,
	place: number,
): string => `${id}:${level}:${place}`;

/** Level 1 opens with the quick check, then come the three generated tasks. */
export const practicePages = (
	lesson: Lesson,
	level: DifficultyLevel,
): number[] => [
	...(level === 1 ? [0] : []),
	...Array.from({ length: lesson.requiredCorrect }, (_, i) => i + 1),
];
export const pageSolved = (
	progress: Evidence,
	id: string,
	level: DifficultyLevel,
	page: number,
): boolean =>
	page === 0
		? progress.quizDone.includes(id)
		: progress.places.includes(placeKey(id, level, page));

export const goalReached = (
	progress: Evidence,
	lesson: Lesson,
	index: number,
): boolean =>
	(progress.labGoals[lesson.id] ?? []).includes(lesson.lab.goals[index].id);
export const goalsReached = (progress: Evidence, lesson: Lesson): number =>
	lesson.lab.goals.filter((_, i) => goalReached(progress, lesson, i)).length;
export const levelSolved = (
	progress: Evidence,
	lesson: Lesson,
	level: DifficultyLevel,
): boolean =>
	practicePages(lesson, level).every((page) =>
		pageSolved(progress, lesson.id, level, page),
	);
/** Workshop, level 1, level 2. */
export const starsOf = (
	progress: Evidence,
	lesson: Lesson,
): [boolean, boolean, boolean] => [
	goalsReached(progress, lesson) === lesson.lab.goals.length,
	levelSolved(progress, lesson, 1),
	levelSolved(progress, lesson, 2),
];
/** The workshop and all tasks of one of the two levels. */
export const studioDone = (progress: Evidence, lesson: Lesson): boolean => {
	const [workshop, one, two] = starsOf(progress, lesson);
	return workshop && (one || two);
};
