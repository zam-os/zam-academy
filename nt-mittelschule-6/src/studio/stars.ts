// What a step-by-step lesson counts. Stars come only from solved tasks: one
// for the three workshop goals, one for the required tasks and one for the bonus.
import type { Lesson } from "../model/types";
import { studioLesson } from "./content";
import type { ChoiceTask, PracticeTask } from "./types";

export interface Evidence {
	quizDone: string[];
	workshopDone: string[];
	/** Lessons finished under the two-level rule of version 0.0. */
	earlier: string[];
	goals: string[];
	solved: string[];
}
export type TaskGroup = "1" | "bonus";
export const goalKey = (id: string, goal: number): string => `${id}:${goal}`;
export const solvedKey = (
	id: string,
	group: TaskGroup,
	task: string,
): string => `${id}:${group}:${task}`;

/** Quick check plus three guided tasks with a tip. */
export function requiredTasks(lesson: Lesson): PracticeTask[] {
	const studio = studioLesson(lesson.id);
	const quick: ChoiceTask = {
		kind: "choice",
		id: "quiz",
		question: lesson.quiz.question,
		answer: lesson.quiz.answer,
		wrong: [...lesson.quiz.wrong],
		hints: [...studio.slips],
		explain: lesson.quiz.explanation,
		tip: studio.tip,
	};
	return [quick, ...studio.practice];
}
export const bonusTasks = (lesson: Lesson): PracticeTask[] =>
	studioLesson(lesson.id).bonus;
/** One row of tasks: quick check (0), guided 1–3, voluntary bonus 4–5. */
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
/** Marks shown in the row. A lesson finished in version 0.0 stays finished. */
export const rowMarks = (progress: Evidence, lesson: Lesson): boolean[] =>
	taskRow(lesson).map(
		(_, page) =>
			taskSolved(progress, lesson, page) ||
			(!isBonus(lesson, page) && progress.earlier.includes(lesson.id)),
	);
/** The v0.0 workshop was saved as one mark; it keeps counting for all three goals. */
export const goalReached = (
	progress: Evidence,
	id: string,
	goal: number,
): boolean =>
	progress.workshopDone.includes(id) ||
	progress.goals.includes(goalKey(id, goal));
export const goalsReached = (progress: Evidence, id: string): number =>
	[1, 2, 3].filter((goal) => goalReached(progress, id, goal)).length;
/** How many required tasks are still open. */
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
/** Workshop, required tasks, voluntary bonus. */
export const starsOf = (
	progress: Evidence,
	lesson: Lesson,
): [boolean, boolean, boolean] => [
	goalsReached(progress, lesson.id) === 3,
	tasksSolved(progress, lesson),
	bonusSolved(progress, lesson),
];
/** Workshop and required tasks; the bonus is never needed. */
export const studioDone = (progress: Evidence, lesson: Lesson): boolean =>
	goalsReached(progress, lesson.id) === 3 && tasksSolved(progress, lesson);
