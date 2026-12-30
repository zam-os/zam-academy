// What a step-by-step lesson counts. Stars come only from solved tasks: one
// for the three workshop orders, one for the tasks, one for the bonus.
import type { DifficultyLevel, Lesson } from "../model/types";

export interface Evidence {
	quizDone: string[];
	/** Reached lab goals per lesson, by their id. */
	labGoals: Record<string, string[]>;
	/** Solved places as they are stored: "lesson:1:1" to "lesson:2:3". */
	places: string[];
}
export const placeKey = (id: string, level: DifficultyLevel, place: number): string =>
	`${id}:${level}:${place}`;

/** One row: page 0 is the quick check, then tasks 1 to 3, then bonus 4 and 5. */
export const BONUS_TASKS = 2;
export const requiredPages = (lesson: Lesson): number[] =>
	Array.from({ length: lesson.requiredCorrect + 1 }, (_, i) => i);
export const bonusPages = (lesson: Lesson): number[] =>
	Array.from({ length: BONUS_TASKS }, (_, i) => lesson.requiredCorrect + 1 + i);
export const practicePages = (lesson: Lesson): number[] => [
	...requiredPages(lesson),
	...bonusPages(lesson),
];
export const isBonus = (lesson: Lesson, page: number): boolean =>
	page > lesson.requiredCorrect;
/**
 * The level and place behind a task of the row. The bonus uses the places that
 * the former level 2 used, so tasks solved there still count.
 */
export const placeOf = (
	lesson: Lesson,
	page: number,
): { level: DifficultyLevel; place: number } =>
	isBonus(lesson, page)
		? { level: 2, place: page - lesson.requiredCorrect }
		: { level: 1, place: page };
export function pageSolved(progress: Evidence, lesson: Lesson, page: number): boolean {
	if (page === 0) return progress.quizDone.includes(lesson.id);
	const { level, place } = placeOf(lesson, page);
	return progress.places.includes(placeKey(lesson.id, level, place));
}

export const goalReached = (
	progress: Evidence,
	lesson: Lesson,
	index: number,
): boolean => (progress.labGoals[lesson.id] ?? []).includes(lesson.lab.goals[index].id);
export const goalsReached = (progress: Evidence, lesson: Lesson): number =>
	lesson.lab.goals.filter((_, i) => goalReached(progress, lesson, i)).length;
/**
 * The quick check and tasks 1 to 3. Whoever solved all three tasks of the
 * former level 2 has done the harder part and keeps the finished lesson; the
 * third place comes only from that time (see movedToBonus in progress.ts).
 */
export function remainingTasks(progress: Evidence, lesson: Lesson): number {
	const previous = [1, 2, 3].every((place) =>
		progress.places.includes(placeKey(lesson.id, 2, place)),
	);
	return requiredPages(lesson).filter(
		(page) => (page === 0 || !previous) && !pageSolved(progress, lesson, page),
	).length;
}
export const tasksSolved = (progress: Evidence, lesson: Lesson): boolean =>
	remainingTasks(progress, lesson) === 0;
export const bonusSolved = (progress: Evidence, lesson: Lesson): boolean =>
	bonusPages(lesson).every((page) => pageSolved(progress, lesson, page));
/** Workshop, tasks, bonus. */
export const starsOf = (
	progress: Evidence,
	lesson: Lesson,
): [boolean, boolean, boolean] => [
	goalsReached(progress, lesson) === lesson.lab.goals.length,
	tasksSolved(progress, lesson),
	bonusSolved(progress, lesson),
];
/** The workshop and the tasks; the bonus is extra. */
export const studioDone = (progress: Evidence, lesson: Lesson): boolean => {
	const [workshop, tasks] = starsOf(progress, lesson);
	return workshop && tasks;
};
