// The same evidence drives the task row, the lesson, the path and the passport.
import type { Lesson } from "../model/types";
import { studioLesson } from "./content";
import type { ChoiceTask, PracticeTask } from "./types";

export interface Evidence {
	quizDone: string[];
	workshopDone: string[];
	/** Lessons that were complete under version 0.0. */
	earlier: string[];
	goals: string[];
	solved: string[];
}

export const goalKey = (id: string, goal: number): string => `${id}:${goal}`;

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
		tip: studio.tip,
	};
	return [quick, ...studio.practice];
}

export const bonusTasks = (lesson: Lesson): PracticeTask[] =>
	studioLesson(lesson.id).bonus;

export const practiceTasks = (lesson: Lesson): PracticeTask[] => [
	...requiredTasks(lesson),
	...bonusTasks(lesson),
];

export const isBonus = (lesson: Lesson, task: PracticeTask): boolean =>
	bonusTasks(lesson).some((bonus) => bonus.id === task.id);

export const solvedKey = (lesson: Lesson, task: PracticeTask): string =>
	`${lesson.id}:${isBonus(lesson, task) ? "bonus" : "1"}:${task.id}`;

export function taskSolved(
	progress: Evidence,
	lesson: Lesson,
	task: PracticeTask,
): boolean {
	const { id } = lesson;
	if (isBonus(lesson, task))
		return progress.solved.includes(solvedKey(lesson, task));
	if (progress.earlier.includes(id)) return true;
	return task.id === "quiz"
		? progress.quizDone.includes(id)
		: progress.solved.includes(solvedKey(lesson, task));
}

/** The v0.0 workshop was saved as one mark; it counts for all three goals. */
export const goalReached = (
	progress: Evidence,
	id: string,
	goal: number,
): boolean =>
	progress.earlier.includes(id) ||
	progress.workshopDone.includes(id) ||
	progress.goals.includes(goalKey(id, goal));

export const goalsReached = (progress: Evidence, id: string): number =>
	[1, 2, 3].filter((goal) => goalReached(progress, id, goal)).length;

export const tasksSolved = (progress: Evidence, lesson: Lesson): boolean =>
	requiredTasks(lesson).every((task) => taskSolved(progress, lesson, task));

export function bonusSolved(progress: Evidence, lesson: Lesson): boolean {
	const bonus = bonusTasks(lesson);
	return bonus.every((task) =>
		progress.solved.includes(solvedKey(lesson, task)),
	);
}

export const starsOf = (
	progress: Evidence,
	lesson: Lesson,
): [boolean, boolean, boolean] => [
	goalsReached(progress, lesson.id) === 3,
	tasksSolved(progress, lesson),
	bonusSolved(progress, lesson),
];

/** Complete with all three workshop goals and the required tasks — never depends on bonus. */
export const studioDone = (progress: Evidence, lesson: Lesson): boolean =>
	goalsReached(progress, lesson.id) === 3 && tasksSolved(progress, lesson);
