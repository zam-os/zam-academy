// One row of tasks per lesson: quick check + three tasks with tips (required),
// followed by two harder voluntary bonus tasks without tips.
import type { Lesson } from "../types";
import { studioLesson } from "./content";
import type { ChoiceTask, PracticeTask, TypeTask } from "./types";

export interface Evidence {
	quizDone: string[];
	practiceDone: string[];
	workshopDone: string[];
	earlier: string[];
	goals: string[];
	solved: string[];
}

export const BONUS_TASKS = 2;
export type TaskGroup = "1" | "bonus";

export const goalKey = (id: string, goal: number): string => `${id}:${goal}`;
export const solvedKey = (
	id: string,
	group: TaskGroup,
	task: string,
): string => `${id}:${group}:${task}`;

/** Four required tasks with tips: quick check, two short answers from lessons.json, and extra task p3. */
export function requiredTasks(lesson: Lesson): PracticeTask[] {
	const studio = studioLesson(lesson.id);
	const mark = lesson.quiz.optionLanguage === "de" ? "~" : "";
	const quick: ChoiceTask = {
		kind: "choice",
		id: "quiz",
		question: lesson.quiz.question,
		answer: mark + lesson.quiz.answer,
		wrong: lesson.quiz.wrong.map((option) => mark + option),
		hints: studio.slips,
		explain: lesson.quiz.explanation,
		tip: studio.tips[0],
	};
	const short = lesson.practice.map(
		(item, i): TypeTask => ({
			kind: "type",
			id: `short-${i}`,
			question: item.prompt,
			answers: item.answers,
			explain: item.feedback,
			tip: studio.tips[i + 1],
		}),
	);
	return [quick, ...short, studio.extra];
}

/** Two voluntary harder bonus tasks without tips. */
export const bonusTasks = (lesson: Lesson): [PracticeTask, PracticeTask] =>
	studioLesson(lesson.id).bonus;

/** Single practice row: 4 required tasks with tips, then 2 voluntary bonus tasks. */
export const taskRow = (lesson: Lesson): PracticeTask[] => [
	...requiredTasks(lesson),
	...bonusTasks(lesson),
];

export const requiredPages = (lesson: Lesson): number[] =>
	requiredTasks(lesson).map((_, i) => i);

export const bonusPages = (lesson: Lesson): number[] => {
	const start = requiredTasks(lesson).length;
	return bonusTasks(lesson).map((_, i) => start + i);
};

export const isBonus = (lesson: Lesson, page: number): boolean =>
	page >= requiredTasks(lesson).length;

export function taskSolved(
	progress: Evidence,
	lesson: Lesson,
	page: number,
): boolean {
	const task = taskRow(lesson)[page];
	if (!task) return false;
	if (task.id === "quiz") return progress.quizDone.includes(lesson.id);
	if (task.id.startsWith("short-") && progress.practiceDone.includes(lesson.id))
		return true;
	const group: TaskGroup = isBonus(lesson, page) ? "bonus" : "1";
	return progress.solved.includes(solvedKey(lesson.id, group, task.id));
}

export const goalReached = (
	progress: Evidence,
	id: string,
	goal: number,
): boolean =>
	progress.workshopDone.includes(id) ||
	progress.goals.includes(goalKey(id, goal));

export const goalsReached = (progress: Evidence, id: string): number =>
	[1, 2, 3].filter((goal) => goalReached(progress, id, goal)).length;

/** All required tasks solved (or already completed in v0.0). */
export function tasksSolved(progress: Evidence, lesson: Lesson): boolean {
	return (
		progress.earlier.includes(lesson.id) ||
		requiredPages(lesson).every((page) => taskSolved(progress, lesson, page))
	);
}

/** Both voluntary bonus tasks solved. */
export function bonusSolved(progress: Evidence, lesson: Lesson): boolean {
	return bonusPages(lesson).every((page) => taskSolved(progress, lesson, page));
}

/** Werkstatt, Aufgaben, Bonus. */
export const starsOf = (
	progress: Evidence,
	lesson: Lesson,
): [boolean, boolean, boolean] => [
	goalsReached(progress, lesson.id) === 3 || progress.earlier.includes(lesson.id),
	tasksSolved(progress, lesson),
	bonusSolved(progress, lesson),
];

/** The workshop and the required tasks with tips; bonus tasks never gate completion. */
export const studioDone = (progress: Evidence, lesson: Lesson): boolean =>
	goalsReached(progress, lesson.id) === 3 && tasksSolved(progress, lesson);
