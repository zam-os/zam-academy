// What a step-by-step lesson counts. Stars come only from solved tasks: one
// for the three workshop goals, one for the tasks with a tip, one for the bonus.
import type { Lesson, Level } from "../types";
import { studioLesson } from "./content";
import type { ChoiceTask, PracticeTask, TypeTask } from "./types";

export interface Evidence {
	quizDone: string[];
	practiceDone: string[];
	goals: string[];
	solved: string[];
}
export const goalKey = (id: string, goal: number): string => `${id}:${goal}`;
export const solvedKey = (id: string, level: Level, task: string): string =>
	`${id}:${level}:${task}`;
/** Newly solved bonus tasks live in their own namespace, separate from legacy `:2:t1..t4`. */
export const bonusKey = (id: string, task: string): string =>
	`${id}:bonus:${task}`;

/** Every lesson in v0.1 stored these four level 2 transfer task ids. */
export const LEGACY_LEVEL2_IDS = ["t1", "t2", "t3", "t4"] as const;
/** Marker saved when all four former level 2 tasks were already solved. */
export const LEGACY_LEVEL2_KEY = "legacy";
export const BONUS_TASKS = 2;

/**
 * The required tasks of a lesson: quick check plus the three short answers
 * with a tip, whose text stays in cell.json and lessons.json.
 */
export function requiredTasks(lesson: Lesson): PracticeTask[] {
	const studio = studioLesson(lesson.id);
	const quick: ChoiceTask = {
		kind: "choice",
		id: "quiz",
		question: `*${lesson.quiz.question}*`,
		answer: lesson.quiz.answer,
		wrong: lesson.quiz.wrong,
		hints: lesson.quiz.wrongFeedback,
		explain: `*${lesson.quiz.explanation}*`,
		tip: studio.tips[0],
	};
	const short = lesson.practice.map(
		(item, i): TypeTask => ({
			kind: "type",
			id: `short-${i}`,
			question: `*${item.prompt}*`,
			answers: item.answers,
			explain: `*${item.feedback}*`,
			tip: studio.tips[i + 1],
		}),
	);
	return [quick, ...short];
}
/** Two harder voluntary bonus tasks without a tip. */
export const bonusTasks = (lesson: Lesson): [PracticeTask, PracticeTask] =>
	studioLesson(lesson.id).bonus;

/** One row: quick check, three tasks with a tip, then two bonus tasks. */
export const practiceTasks = (lesson: Lesson): PracticeTask[] => [
	...requiredTasks(lesson),
	...bonusTasks(lesson),
];
export const requiredPages = (lesson: Lesson): number[] =>
	requiredTasks(lesson).map((_, i) => i);
export const bonusPages = (lesson: Lesson): number[] => {
	const offset = requiredTasks(lesson).length;
	return Array.from({ length: BONUS_TASKS }, (_, i) => offset + i);
};
export const isBonus = (lesson: Lesson, page: number): boolean =>
	page >= requiredTasks(lesson).length;
/**
 * True only when all four tasks of the former level 2 were already solved in
 * an earlier version (captured at load time by migrateLegacyLevel2).
 */
export const legacyLevel2Done = (progress: Evidence, id: string): boolean =>
	progress.solved.includes(solvedKey(id, 2, LEGACY_LEVEL2_KEY));

export function pageSolved(
	progress: Evidence,
	lesson: Lesson,
	page: number,
): boolean {
	const task = practiceTasks(lesson)[page];
	if (!task) return false;
	if (task.id === "quiz") return progress.quizDone.includes(lesson.id);
	// Before the step-by-step form the three short answers were saved as one.
	if (task.id.startsWith("short-") && progress.practiceDone.includes(lesson.id))
		return true;
	if (isBonus(lesson, page))
		return (
			progress.solved.includes(bonusKey(lesson.id, task.id)) ||
			progress.solved.includes(solvedKey(lesson.id, 2, task.id))
		);
	return progress.solved.includes(solvedKey(lesson.id, 1, task.id));
}
export const goalsReached = (progress: Evidence, id: string): number =>
	[1, 2, 3].filter((goal) => progress.goals.includes(goalKey(id, goal))).length;
/**
 * The quick check and the three tasks with a tip. Whoever solved all four tasks
 * of the former level 2 has done the harder part and keeps the finished lesson.
 */
export const tasksSolved = (progress: Evidence, lesson: Lesson): boolean =>
	requiredPages(lesson).every((page) => pageSolved(progress, lesson, page)) ||
	legacyLevel2Done(progress, lesson.id);
export const bonusSolved = (progress: Evidence, lesson: Lesson): boolean =>
	bonusPages(lesson).every((page) => pageSolved(progress, lesson, page)) ||
	legacyLevel2Done(progress, lesson.id);
/** Workshop, tasks, bonus. */
export const starsOf = (
	progress: Evidence,
	lesson: Lesson,
): [boolean, boolean, boolean] => [
	goalsReached(progress, lesson.id) === 3,
	tasksSolved(progress, lesson),
	bonusSolved(progress, lesson),
];
/** The workshop and the tasks with a tip; the bonus is extra. */
export const studioDone = (progress: Evidence, lesson: Lesson): boolean => {
	const [workshop, tasks] = starsOf(progress, lesson);
	return workshop && tasks;
};
