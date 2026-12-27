// What a step-by-step lesson counts. Stars come only from solved tasks: one
// for the three workshop goals, one for the tasks and one for the bonus.
import type { Lesson } from "../model/types";
import { studioLesson } from "./content";
import { FORMER_LEVEL_2 } from "./former-level";
import { held } from "./rich";
import type { ChoiceTask, PracticeTask } from "./types";

export interface Evidence {
	quizDone: string[];
	workshopDone: string[];
	/** Lessons whose required tasks were finished under an earlier rule. */
	earlier: string[];
	goals: string[];
	solved: string[];
}
/**
 * Where a solved task is stored. "1" and "2" are the two levels the lessons
 * had until version 0.1. Required tasks are stored under "1". Nothing is
 * written under "2" any more, so a bonus answer can never complete a level 2
 * that was only half done.
 */
export type TaskGroup = "1" | "2" | "bonus";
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
		question: held(lesson.quiz.question),
		answer: held(lesson.quiz.answer),
		wrong: lesson.quiz.wrong.map(held),
		hints: studio.slips.map(held),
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
	if (id === "quiz") return progress.quizDone.includes(lesson.id);
	const has = (group: TaskGroup) =>
		progress.solved.includes(solvedKey(lesson.id, group, id));
	// A task that came from level 2 unchanged kept its id and its mark.
	return has(isBonus(lesson, page) ? "bonus" : "1") || has("2");
}
const formerTasks = (lesson: Lesson): string[] =>
	(FORMER_LEVEL_2[lesson.id] ?? "").split(" ").filter(Boolean);
const formerSolved = (progress: Evidence, lesson: Lesson): string[] =>
	formerTasks(lesson).filter((task) =>
		progress.solved.includes(solvedKey(lesson.id, "2", task)),
	);
/** Either whole former level finished a lesson, and it still does. */
const formerLevelDone = (progress: Evidence, lesson: Lesson): boolean => {
	const all = formerTasks(lesson);
	return (
		progress.earlier.includes(lesson.id) ||
		(all.length > 0 && formerSolved(progress, lesson).length === all.length)
	);
};
/**
 * The marks the row shows. A task of the former level 2 that is no longer in
 * the row still counts: it marks a bonus task that is open.
 */
export function rowMarks(progress: Evidence, lesson: Lesson): boolean[] {
	const row = taskRow(lesson);
	const former = formerLevelDone(progress, lesson);
	const marks = row.map((_, page) => taskSolved(progress, lesson, page));
	let spare = formerSolved(progress, lesson).filter(
		(id) => !row.some((task) => task.id === id),
	).length;
	return marks.map((done, page) => {
		if (done) return true;
		if (!isBonus(lesson, page)) return former;
		return spare-- > 0;
	});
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
