// What a step-by-step lesson counts. Stars come only from solved tasks: one
// for the three workshop goals, one for the tasks with a tip, one for the bonus.
import type { Lesson, Level } from "../types";
import { studioLesson } from "./content";
import type { ChoiceTask, PracticeTask, TypeTask } from "./types";

export interface Evidence {
	quizDone: string[];
	practiceDone: string[];
	workshopDone: string[];
	goals: string[];
	solved: string[];
}
export const BONUS_TASKS = 2;
export const LEGACY_LEVEL2_IDS = ["t1", "t2", "t3", "t4"] as const;
export const LEGACY_LEVEL2_KEY = "legacy";

export const goalKey = (id: string, goal: number): string => `${id}:${goal}`;
export const solvedKey = (id: string, level: Level, task: string): string =>
	`${id}:${level}:${task}`;

/**
 * The quick check and the two short answers of the lesson, with tips. Their
 * wording stays in cell.json and lessons.json.
 */
export function requiredTasks(lesson: Lesson): PracticeTask[] {
	const studio = studioLesson(lesson.id);
	// Where the answer passes a message on in German, the options are German.
	const mark = lesson.quiz.optionLanguage === "de" ? "~" : "";
	const quick: ChoiceTask = {
		kind: "choice",
		id: "quiz",
		question: `*${lesson.quiz.question}*`,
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
			question: `*${item.prompt}*`,
			answers: item.answers,
			explain: item.feedback,
			tip: studio.tips[i + 1],
		}),
	);
	return [quick, ...short];
}
/** Two harder voluntary bonus tasks without tips. */
export function bonusTasks(lesson: Lesson): PracticeTask[] {
	return [...studioLesson(lesson.id).bonus];
}
/** One row: quick check, tasks 1 and 2 with a tip, then bonus tasks 3 and 4. */
export function practiceTasks(lesson: Lesson): PracticeTask[] {
	return [...requiredTasks(lesson), ...bonusTasks(lesson)];
}
export const requiredPages = (lesson: Lesson): number[] =>
	requiredTasks(lesson).map((_, i) => i);
export const bonusPages = (lesson: Lesson): number[] => {
	const offset = requiredTasks(lesson).length;
	return bonusTasks(lesson).map((_, i) => offset + i);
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
	// Before the step-by-step form the two short answers were saved as one.
	if (task.id.startsWith("short-") && progress.practiceDone.includes(lesson.id))
		return true;
	const level: Level = isBonus(lesson, page) ? 2 : 1;
	return progress.solved.includes(solvedKey(lesson.id, level, task.id));
}
/** The old workshop saved its three goals as one; it keeps counting. */
export const goalReached = (
	progress: Evidence,
	id: string,
	goal: number,
): boolean =>
	progress.workshopDone.includes(id) ||
	progress.goals.includes(goalKey(id, goal));
export const goalsReached = (progress: Evidence, id: string): number =>
	[1, 2, 3].filter((goal) => goalReached(progress, id, goal)).length;
/**
 * The quick check and the two tasks with a tip. Whoever solved all four tasks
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
