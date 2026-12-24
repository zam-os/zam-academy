// What a step-by-step lesson counts. Stars come only from solved tasks: one
// for the three workshop goals, one for the practice tasks of each level.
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
export const goalKey = (id: string, goal: number): string => `${id}:${goal}`;
export const solvedKey = (id: string, level: Level, task: string): string =>
	`${id}:${level}:${task}`;

/**
 * Level 1 is the quick check and the two short answers of the lesson, whose
 * text stays in cell.json and lessons.json; level 2 holds transfer tasks.
 */
export function practiceTasks(lesson: Lesson, level: Level): PracticeTask[] {
	const studio = studioLesson(lesson.id);
	if (level === 2) return studio.transfer;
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
export function taskSolved(
	progress: Evidence,
	lesson: Lesson,
	level: Level,
	task: string,
): boolean {
	if (task === "quiz") return progress.quizDone.includes(lesson.id);
	// Before the step-by-step form the two short answers were saved as one.
	if (task.startsWith("short-") && progress.practiceDone.includes(lesson.id))
		return true;
	return progress.solved.includes(solvedKey(lesson.id, level, task));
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
export function levelSolved(
	progress: Evidence,
	lesson: Lesson,
	level: Level,
): boolean {
	return practiceTasks(lesson, level).every((task) =>
		taskSolved(progress, lesson, level, task.id),
	);
}
/** Workshop, level 1, level 2. */
export const starsOf = (
	progress: Evidence,
	lesson: Lesson,
): [boolean, boolean, boolean] => [
	goalsReached(progress, lesson.id) === 3,
	levelSolved(progress, lesson, 1),
	levelSolved(progress, lesson, 2),
];
/** The workshop and all tasks of one of the two levels. */
export const studioDone = (progress: Evidence, lesson: Lesson): boolean =>
	goalsReached(progress, lesson.id) === 3 &&
	(levelSolved(progress, lesson, 1) || levelSolved(progress, lesson, 2));
