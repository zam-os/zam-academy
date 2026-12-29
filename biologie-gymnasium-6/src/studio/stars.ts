// What a step-by-step lesson counts. Stars come only from solved tasks: one
// for the three workshop goals, one for the tasks and one for the bonus.
import type { Lesson } from "../model/types";
import { studioLesson } from "./content";
import { held } from "./rich";
import type { ChoiceTask, PracticeTask } from "./types";

export interface Evidence {
	quizDone: string[];
	/** Lessons finished under the rule of version 0.1. */
	earlier: string[];
	goals: string[];
	solved: string[];
}
/** Where a solved task is stored: "1" for the required ones. */
export type TaskGroup = "1" | "bonus";
export const goalKey = (id: string, goal: number): string => `${id}:${goal}`;
export const solvedKey = (id: string, group: TaskGroup, task: string): string =>
	`${id}:${group}:${task}`;

/**
 * The quick check, whose text stays in the lesson file and in cell.json, and
 * three tasks with a tip.
 */
export function requiredTasks(lesson: Lesson): PracticeTask[] {
	const studio = studioLesson(lesson.id);
	const quick: ChoiceTask = {
		kind: "choice",
		id: "quiz",
		question:
			(lesson.id === "bg6-phototropismus"
				? "Eine gleich schwere, durchsichtige Kappe erlaubt die Krümmung.\n"
				: lesson.id === "bg6-fortpflanzung-wasser-land"
					? "Betrachte einen typischen Teichfisch.\n"
					: "") + held(lesson.quiz.question),
		answer: held(lesson.quiz.answer),
		wrong: lesson.quiz.wrong.map(held),
		hints: lesson.quiz.hints.map(held),
		explain: held(lesson.quiz.explanation),
		tip: held(studio.tip),
	};
	return [quick, ...studio.practice];
}
export const bonusTasks = (lesson: Lesson): PracticeTask[] =>
	studioLesson(lesson.id).bonus;
/** The one row of tasks: quick check, tasks 1 to 3, bonus tasks 4 and 5. */
export const taskRow = (lesson: Lesson): PracticeTask[] => [
	...requiredTasks(lesson),
	...bonusTasks(lesson),
];
export const isBonus = (lesson: Lesson, page: number): boolean =>
	page >= requiredTasks(lesson).length;

/** Whether this very task was solved. */
export function taskSolved(
	progress: Evidence,
	lesson: Lesson,
	page: number,
): boolean {
	const { id } = taskRow(lesson)[page];
	return id === "quiz"
		? progress.quizDone.includes(lesson.id)
		: progress.solved.includes(
				solvedKey(lesson.id, isBonus(lesson, page) ? "bonus" : "1", id),
			);
}
/** The marks the row shows. A lesson finished in version 0.1 stays finished. */
export const rowMarks = (progress: Evidence, lesson: Lesson): boolean[] =>
	taskRow(lesson).map(
		(_, page) =>
			taskSolved(progress, lesson, page) ||
			(!isBonus(lesson, page) && progress.earlier.includes(lesson.id)),
	);
export const goalReached = (
	progress: Evidence,
	id: string,
	goal: number,
): boolean => progress.goals.includes(goalKey(id, goal));
export const goalsReached = (progress: Evidence, id: string): number =>
	[1, 2, 3].filter((goal) => goalReached(progress, id, goal)).length;
/** How many of the required tasks are still open. */
export const tasksOpen = (progress: Evidence, lesson: Lesson): number =>
	rowMarks(progress, lesson).filter(
		(done, page) => !done && !isBonus(lesson, page),
	).length;
export const tasksSolved = (progress: Evidence, lesson: Lesson): boolean =>
	tasksOpen(progress, lesson) === 0;
export const bonusSolved = (progress: Evidence, lesson: Lesson): boolean =>
	rowMarks(progress, lesson).every(
		(done, page) => done || !isBonus(lesson, page),
	);
/** Workshop, tasks, bonus. */
export const starsOf = (
	progress: Evidence,
	lesson: Lesson,
): [boolean, boolean, boolean] => [
	goalsReached(progress, lesson.id) === 3,
	tasksSolved(progress, lesson),
	bonusSolved(progress, lesson),
];
/** Workshop and tasks; the bonus is never needed. */
export const studioDone = (progress: Evidence, lesson: Lesson): boolean =>
	goalsReached(progress, lesson.id) === 3 && tasksSolved(progress, lesson);
