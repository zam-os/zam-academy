// The same evidence drives the task row, the lesson, the path and the passport.
import type { Lesson } from "../model/types";
import { studioLesson } from "./content";
import type { ChoiceTask, PracticeTask } from "./types";

export interface Evidence {
	quizDone: string[];
	workshopDone: string[];
	/** Lessons that were complete in the first version of the package. */
	earlier: string[];
	goals: string[];
	solved: string[];
}
export const goalKey = (id: string, goal: number): string => `${id}:${goal}`;

/** Exact ids of the former second set in v0.1. Only those old saves can
 * complete it. In particular, erosion had four questions, not three. */
const former: Record<string, string[]> = {
	"geo-geographie": ["c2", "t2", "c3"],
	"geo-medien": ["c2", "t2", "w1"],
	"geo-karten": ["c2", "c3", "t2"],
	"geo-atlas": ["c2", "t1", "c3"],
	"geo-sonnensystem": ["c1", "t2", "c2"],
	"geo-erdbewegungen": ["c2", "w1", "t2"],
	"geo-leben": ["c2", "t2", "c3"],
	"geo-satelliten": ["c2", "t2", "c3"],
	"geo-erdgeschichte": ["c2", "t2", "w1"],
	"geo-weltkarte": ["c1", "c2", "t2"],
	"geo-gradnetz": ["c2", "c3", "w1"],
	"geo-massstab": ["w2", "c2", "c3"],
	"geo-orientierung": ["c2", "c3", "t2"],
	"geo-forschungsreisen": ["c2", "t2", "c3"],
	"geo-lebensraeume": ["c2", "t2", "c3"],
	"geo-platten": ["c2", "c3", "t2"],
	"geo-gesteine": ["c2", "w1", "c3"],
	"geo-abtragung": ["c2", "c3", "c4", "t2"],
	"geo-naturrisiken": ["c2", "c3", "t2"],
	"geo-umwelt": ["c2", "w1", "t2"],
	"geo-deutschland": ["w1", "c2", "t2"],
	"geo-bayern": ["c2", "w1", "t2"],
	"geo-grosslandschaften": ["c2", "c3", "t2"],
	"geo-themenkarten": ["c2", "c3", "t2"],
	"geo-schutzgebiete": ["c2", "c3", "t2"],
	"geo-stadt": ["c2", "w1", "t2"],
	"geo-exkursion": ["c2", "c3", "w1"],
	"geo-lebensqualitaet": ["c2", "c3", "t2"],
	"geo-aktuelle-frage": ["c2", "w1", "c3"],
	"geo-quellen": ["c2", "c3", "t2"],
	"geo-urteil": ["c2", "c3", "t2"],
};

export const formerAnswers = (progress: Evidence, id: string): string[] =>
	former[id].filter((task) => progress.solved.includes(`${id}:2:${task}`));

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
export const practiceTasks = (lesson: Lesson): PracticeTask[] => [
	...requiredTasks(lesson),
	...studioLesson(lesson.id).bonus,
];

export const isBonus = (lesson: Lesson, task: PracticeTask): boolean =>
	studioLesson(lesson.id).bonus.some((bonus) => bonus.id === task.id);

// New answers never write a :2: key, even for an unchanged question.
// This keeps partial saves partial across reloads and merges between tabs.
export const solvedKey = (lesson: Lesson, task: PracticeTask): string =>
	`${lesson.id}:${isBonus(lesson, task) ? "bonus" : "1"}:${task.id}`;

export function taskSolved(
	progress: Evidence,
	lesson: Lesson,
	task: PracticeTask,
): boolean {
	const { id } = lesson;
	if (isBonus(lesson, task))
		return progress.solved.includes(solvedKey(lesson, task)) ||
			formerAnswers(progress, id).includes(task.id);
	if (progress.earlier.includes(id) ||
		formerAnswers(progress, id).length === former[id].length) return true;
	return task.id === "quiz"
		? progress.quizDone.includes(id)
		: progress.solved.includes(solvedKey(lesson, task));
}

/** The old workshop was saved as one mark. It counts for all three goals. */
export const goalReached = (
	progress: Evidence,
	id: string,
	goal: number,
): boolean =>
	progress.workshopDone.includes(id) ||
	progress.goals.includes(goalKey(id, goal));
export const goalsReached = (progress: Evidence, id: string): number =>
	[1, 2, 3].filter((goal) => goalReached(progress, id, goal)).length;

export const tasksSolved = (progress: Evidence, lesson: Lesson): boolean =>
	requiredTasks(lesson).every((task) => taskSolved(progress, lesson, task));

/** Removed questions still earn credit towards the star. Only an identical
 * question can light up a particular dot, and it counts at most once. */
export function bonusSolved(progress: Evidence, lesson: Lesson): boolean {
	const earned = new Set(formerAnswers(progress, lesson.id));
	const { bonus } = studioLesson(lesson.id);
	for (const task of bonus)
		if (progress.solved.includes(solvedKey(lesson, task))) earned.add(task.id);
	return earned.size >= bonus.length;
}

export const starsOf = (
	progress: Evidence,
	lesson: Lesson,
): [boolean, boolean, boolean] => [
	goalsReached(progress, lesson.id) === 3,
	tasksSolved(progress, lesson),
	bonusSolved(progress, lesson),
];
export const studioDone = (progress: Evidence, lesson: Lesson): boolean =>
	goalsReached(progress, lesson.id) === 3 && tasksSolved(progress, lesson);
