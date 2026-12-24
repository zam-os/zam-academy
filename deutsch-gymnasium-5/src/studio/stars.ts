// What a step-by-step lesson counts. Stars come only from solved tasks: one
// for the three workshop goals, one for the practice tasks of each level.
import { checkCases } from "../practice";
import type { Lesson, Level } from "../types";
import { studioLesson } from "./content";
import type { ChoiceTask, PracticeTask } from "./types";

export interface Evidence {
	quizDone: string[];
	cases: Record<string, string[]>;
	goals: string[];
	solved: string[];
}
export const goalKey = (id: string, goal: number): string => `${id}:${goal}`;
export const solvedKey = (id: string, level: Level, task: string): string =>
	`${id}:${level}:${task}`;

/**
 * Level 1 starts with the quick check and the two cases of the lesson, whose
 * text stays in cell.json and lessons.json; level 2 holds transfer tasks.
 */
export function practiceTasks(lesson: Lesson, level: Level): PracticeTask[] {
	const studio = studioLesson(lesson.id);
	if (level === 2) return studio.practice[2];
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
	return [quick, ...cases, ...studio.practice[1]];
}
export function taskSolved(
	progress: Evidence,
	lesson: Lesson,
	level: Level,
	task: string,
): boolean {
	if (task === "quiz") return progress.quizDone.includes(lesson.id);
	const index = /^case-(\d)$/.exec(task);
	if (index)
		return (
			checkCases(lesson.cases, progress.cases[lesson.id] ?? [])[
				Number(index[1])
			] === true
		);
	return progress.solved.includes(solvedKey(lesson.id, level, task));
}
export const goalsReached = (progress: Evidence, id: string): number =>
	[1, 2, 3].filter((goal) => progress.goals.includes(goalKey(id, goal))).length;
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
