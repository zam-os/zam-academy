// What a step-by-step lesson counts. Stars come only from solved tasks: one
// for the three workshop goals, one for the tasks and one for the bonus.
import { checkCases } from "../practice";
import type { Lesson } from "../types";
import { studioLesson } from "./content";
import { FORMER_LEVEL_1, FORMER_LEVEL_2 } from "./former-level";
import { held } from "./rich";
import type { ChoiceTask, PracticeTask } from "./types";

export interface Evidence {
	quizDone: string[];
	cases: Record<string, string[]>;
	goals: string[];
	solved: string[];
}
/**
 * Where a solved task is stored. "1" and "2" are the two levels the lessons
 * had until version 0.1. The lesson's own task is stored under "1". Nothing is
 * written under "2" any more, so a bonus answer can never complete a level 2
 * that was only half done.
 */
export type TaskGroup = "1" | "2" | "bonus";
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
		question: held(lesson.quiz.question),
		answer: held(lesson.quiz.answer),
		wrong: lesson.quiz.wrong.map(held),
		explain: held(lesson.quiz.explanation),
		tip: held(studio.tips[0]),
	};
	const cases = lesson.cases.map(
		(item, i): ChoiceTask => ({
			kind: "choice",
			id: `case-${i}`,
			question: held(item.prompt),
			answer: held(item.answer),
			wrong: item.options.filter((option) => option !== item.answer).map(held),
			explain: held(item.feedback),
			tip: held(studio.tips[i + 1]),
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
	if (id === "quiz") return progress.quizDone.includes(lesson.id);
	const index = /^case-(\d)$/.exec(id);
	if (index)
		return (
			checkCases(lesson.cases, progress.cases[lesson.id] ?? [])[
				Number(index[1])
			] === true
		);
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
		progress.solved.includes(solvedKey(lesson.id, "1", FORMER_LEVEL_1)) ||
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
