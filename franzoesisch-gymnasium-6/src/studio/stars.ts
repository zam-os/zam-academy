// What a step-by-step lesson counts. Stars come only from solved tasks: one
// for the three workshop goals, one for the four required practice tasks and
// one for the two voluntary bonus tasks.
import type { Lesson } from "../types";
import { studioLesson } from "./content";
import type { ChoiceTask, PracticeTask, TypeTask } from "./types";

export interface Evidence {
	quizDone: string[];
	practiceDone: string[];
	workshopDone: string[];
	/** Lessons finished under the rule of version 0.2 (kept finished). */
	earlier: string[];
	goals: string[];
	solved: string[];
}
export type TaskGroup = "1" | "bonus";
export const BONUS_TASKS = 2;

export const goalKey = (id: string, goal: number): string => `${id}:${goal}`;
export const solvedKey = (id: string, group: TaskGroup, task: string): string =>
	`${id}:${group}:${task}`;

/**
 * Exact set of lessons whose frozen quick-check options are written in German
 * (so French TTS and lang="fr" are never applied to German options).
 */
const GERMAN_QUIZ_OPTIONS = new Set([
	"f6-1-routine",
	"f6-1-intentions",
	"f6-1-nombres",
	"f6-1-negation",
	"f6-1-verbes-utiles",
	"f6-1-weekend",
	"f6-1-meteo",
	"f6-1-trajet",
	"f6-1-affiche",
	"f6-1-bd",
	"f6-1-revision",
]);

const optionText = (lesson: Lesson, text: string): string =>
	GERMAN_QUIZ_OPTIONS.has(lesson.id) ? `~${text}` : text;

const shortPrompt = (prompt: string): string => {
	// Prompts that start with German instruction stay plain German; pure French
	// fill-in prompts without German parenthetical hints get *...*.
	if (
		/[äöüß]|Schreibe |Schulbeginn|Der Schluss:|\(Text:|\(danach\)|\(die erste\)|\(nie\)|\(nichts\)|\(geradeaus\)|\(Hintergrund\)|\(mit dir\)|\(kostenlos\)/i.test(
			prompt,
		)
	)
		return prompt;
	return `*${prompt}*`;
};

/**
 * Required tasks: quick check, the two existing short answers from lessons.json,
 * and one additional required task with a tip (4 total).
 */
export function requiredTasks(lesson: Lesson): PracticeTask[] {
	const studio = studioLesson(lesson.id);
	const quick: ChoiceTask = {
		kind: "choice",
		id: "quiz",
		question: lesson.quiz.question,
		answer: optionText(lesson, lesson.quiz.answer),
		wrong: lesson.quiz.wrong.map((w) => optionText(lesson, w)),
		hints: studio.slips,
		explain: lesson.quiz.explanation,
		tip: studio.tips[0],
	};
	const short = lesson.practice.map(
		(item, i): TypeTask => ({
			kind: "type",
			id: `short-${i}`,
			question: shortPrompt(item.prompt),
			answers: item.answers,
			explain: item.feedback,
			tip: studio.tips[i + 1],
		}),
	);
	return [quick, ...short, studio.extra];
}

/** Two harder voluntary bonus tasks without upfront tips. */
export const bonusTasks = (lesson: Lesson): [PracticeTask, PracticeTask] =>
	studioLesson(lesson.id).bonus;

/** One row of 6 tasks: quick check, tasks 1–3 with tips, bonus tasks 4–5 without tips. */
export const taskRow = (lesson: Lesson): PracticeTask[] => [
	...requiredTasks(lesson),
	...bonusTasks(lesson),
];
export const isBonus = (lesson: Lesson, page: number): boolean =>
	page >= requiredTasks(lesson).length;
export const bonusPages = (lesson: Lesson): number[] => {
	const start = requiredTasks(lesson).length;
	return [start, start + 1];
};

/** Whether this specific task was solved directly. */
export function taskSolved(
	progress: Evidence,
	lesson: Lesson,
	page: number,
): boolean {
	const task = taskRow(lesson)[page];
	if (!task) return false;
	if (isBonus(lesson, page))
		return progress.solved.includes(solvedKey(lesson.id, "bonus", task.id));
	if (task.id === "quiz") return progress.quizDone.includes(lesson.id);
	if (task.id.startsWith("short-") && progress.practiceDone.includes(lesson.id))
		return true;
	return progress.solved.includes(solvedKey(lesson.id, "1", task.id));
}

/** Marks shown in the task row: a lesson finished in v0.2 keeps its required tasks done. */
export const rowMarks = (progress: Evidence, lesson: Lesson): boolean[] =>
	taskRow(lesson).map(
		(_, page) =>
			taskSolved(progress, lesson, page) ||
			(!isBonus(lesson, page) && progress.earlier.includes(lesson.id)),
	);

/** The old workshop saved all three goals as one; it keeps counting. */
export const goalReached = (
	progress: Evidence,
	id: string,
	goal: number,
): boolean =>
	progress.workshopDone.includes(id) ||
	progress.goals.includes(goalKey(id, goal));
export const goalsReached = (progress: Evidence, id: string): number =>
	[1, 2, 3].filter((goal) => goalReached(progress, id, goal)).length;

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

/** Workshop, required tasks, bonus. */
export const starsOf = (
	progress: Evidence,
	lesson: Lesson,
): [boolean, boolean, boolean] => [
	goalsReached(progress, lesson.id) === 3,
	tasksSolved(progress, lesson),
	bonusSolved(progress, lesson),
];

/** Workshop and required tasks (bonus never gates completion). */
export const studioDone = (progress: Evidence, lesson: Lesson): boolean =>
	goalsReached(progress, lesson.id) === 3 && tasksSolved(progress, lesson);
