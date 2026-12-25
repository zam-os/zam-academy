// What a step-by-step lesson counts. Stars come only from solved tasks: one
// for the three workshop goals, one for the practice tasks of each level.
import type { Lesson, Level } from "../model/types";
import { studioLesson } from "./content";
import type { ChoiceTask, PracticeTask } from "./types";

export interface Evidence {
	quizDone: string[];
	workshopDone: string[];
	/** Lessons that were complete in the first version of the package. */
	earlier: string[];
	goals: string[];
	solved: string[];
}
export const goalKey = (id: string, goal: number): string => `${id}:${goal}`;
export const solvedKey = (id: string, level: Level, task: string): string =>
	`${id}:${level}:${task}`;

/**
 * Level 1 starts with the quick check, whose text stays in the lesson file
 * and in cell.json; level 2 holds transfer tasks.
 */
export function practiceTasks(lesson: Lesson, level: Level): PracticeTask[] {
	const studio = studioLesson(lesson.id);
	if (level === 2) return studio.practice[2];
	const quick: ChoiceTask = {
		kind: "choice",
		id: "quiz",
		question: lesson.quiz.question,
		answer: lesson.quiz.answer,
		wrong: lesson.quiz.wrong,
		hints: studio.slips,
		explain: lesson.quiz.explanation,
		tip: studio.tip,
	};
	return [quick, ...studio.practice[1]];
}
export function taskSolved(
	progress: Evidence,
	lesson: Lesson,
	level: Level,
	task: string,
): boolean {
	// A lesson finished in the first version keeps its star for level 1.
	if (level === 1 && progress.earlier.includes(lesson.id)) return true;
	if (task === "quiz") return progress.quizDone.includes(lesson.id);
	return progress.solved.includes(solvedKey(lesson.id, level, task));
}
/** The old workshop was saved as one mark; it keeps counting for all three. */
export const goalReached = (
	progress: Evidence,
	id: string,
	goal: number,
): boolean =>
	progress.workshopDone.includes(id) ||
	progress.goals.includes(goalKey(id, goal));
export const goalsReached = (progress: Evidence, id: string): number =>
	[1, 2, 3].filter((goal) => goalReached(progress, id, goal)).length;
export function levelSolved(
	progress: Evidence,
	lesson: Lesson,
	level: Level,
): boolean {
	return practiceTasks(lesson, level).every((task) =>
		taskSolved(progress, lesson, level, task.id),
	);
}
/** Workshop, level 1, level 2. */
export const starsOf = (
	progress: Evidence,
	lesson: Lesson,
): [boolean, boolean, boolean] => [
	goalsReached(progress, lesson.id) === 3,
	levelSolved(progress, lesson, 1),
	levelSolved(progress, lesson, 2),
];
/** The workshop and all tasks of one of the two levels. */
export const studioDone = (progress: Evidence, lesson: Lesson): boolean =>
	goalsReached(progress, lesson.id) === 3 &&
	(levelSolved(progress, lesson, 1) || levelSolved(progress, lesson, 2));
