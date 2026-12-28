// What a step-by-step lesson counts. Stars come only from solved tasks: one
// for the three workshop goals, one for the tasks and one for the bonus.
import { checkCases } from "../practice";
import type { Lesson } from "../types";
import { studioLesson } from "./content";
import type { ChoiceTask, PracticeTask } from "./types";

export interface Evidence {
	quizDone: string[];
	cases: Record<string, string[]>;
	goals: string[];
	solved: string[];
}
/** Where a solved task is stored: a required task under "1" or a bonus task. */
export type TaskGroup = "1" | "bonus";
export const goalKey = (id: string, goal: number): string => `${id}:${goal}`;
export const solvedKey = (id: string, group: TaskGroup, task: string): string =>
	`${id}:${group}:${task}`;

/**
 * The quick check and the two cases of the lesson, whose text stays in
 * cell.json and lessons.json, and one task of its own.
 */
export function requiredTasks(lesson: Lesson): PracticeTask[] {
	const studio = studioLesson(lesson.id);
	const quick: ChoiceTask = {
		kind: "choice",
		id: "quiz",
		question: lesson.quiz.question,
		answer: lesson.quiz.answer,
		wrong: lesson.quiz.wrong,
		hints: studio.slips,
		explain: lesson.quiz.explanation,
		tip: studio.tips[0],
	};
	const cases = lesson.cases.map(
		(item, i): ChoiceTask => ({
			kind: "choice",
			id: `case-${i}`,
			question: item.prompt,
			answer: item.answer,
			wrong: item.options.filter((option) => option !== item.answer),
			explain: item.feedback,
			tip: studio.tips[i + 1],
		}),
	);
	return [quick, ...cases, studio.own];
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
	const has = (group: TaskGroup) =>
		progress.solved.includes(solvedKey(lesson.id, group, id));
	if (isBonus(lesson, page)) return has("bonus");
	if (id === "quiz") return progress.quizDone.includes(lesson.id);
	const index = /^case-(\d)$/.exec(id);
	if (index)
		return (
			checkCases(lesson.cases, progress.cases[lesson.id] ?? [])[
				Number(index[1])
			] === true
		);
	return has("1");
}
/** The marks the row shows, one for each task. */
export const rowMarks = (progress: Evidence, lesson: Lesson): boolean[] =>
	taskRow(lesson).map((_, page) => taskSolved(progress, lesson, page));
export const goalsReached = (progress: Evidence, id: string): number =>
	[1, 2, 3].filter((goal) => progress.goals.includes(goalKey(id, goal))).length;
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
