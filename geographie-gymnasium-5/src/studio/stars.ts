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

/** Exact ids of the former second set in v0.1. Only old saves can complete it. */
const former: Record<string, string[]> = {
	"geogym5-kartenarten": ["c1", "c2", "t2"],
	"geogym5-atlas": ["c2", "c3", "t1"],
	"geogym5-materialien": ["w1", "c2", "t2"],
	"geogym5-diagramm": ["c2", "w1", "c3"],
	"geogym5-exkursion": ["c2", "c3", "t2"],
	"geogym5-sonnensystem": ["c1", "c2", "t2"],
	"geogym5-schalenbau": ["c2", "c3", "w1"],
	"geogym5-kontinente": ["c1", "t2", "c3"],
	"geogym5-erde-einzigartig": ["c2", "c3", "t2"],
	"geogym5-erde-schuetzen": ["c2", "c3", "t2"],
	"geogym5-globus-karte": ["c2", "c3", "w1"],
	"geogym5-himmelsrichtungen": ["w1", "c2", "c3"],
	"geogym5-gradnetz": ["c2", "c3", "w1"],
	"geogym5-hoehen": ["c2", "c3", "t1"],
	"geogym5-massstab": ["w2", "c2", "c3"],
	"geogym5-geomedien": ["c2", "c3", "t2"],
	"geogym5-grosslandschaften": ["c2", "c3", "t1"],
	"geogym5-bayern-naturraum": ["c2", "c3", "w1"],
	"geogym5-profil": ["c2", "c3", "w1"],
	"geogym5-kraefte": ["c2", "c3", "w1"],
	"geogym5-gesteine": ["c2", "c3", "w1"],
	"geogym5-alpen": ["c2", "c3", "t1"],
	"geogym5-alpenvorland": ["c2", "c3", "w1"],
	"geogym5-alpen-nutzung": ["c2", "c3", "t2"],
	"geogym5-naturgefahren": ["c2", "c3", "t2"],
	"geogym5-mittelgebirge": ["c2", "c3", "w1"],
	"geogym5-nationalpark": ["c2", "c3", "t2"],
	"geogym5-kueste": ["c2", "c3", "w1"],
	"geogym5-wattenmeer": ["c2", "c3", "t1"],
	"geogym5-laendlicher-raum": ["c2", "c3", "t2"],
	"geogym5-wetter-messen": ["c2", "c3", "t1"],
	"geogym5-boden": ["c2", "c3", "w1"],
	"geogym5-einflussfaktoren": ["c2", "c3", "w1"],
	"geogym5-agrarraeume": ["c2", "c3", "t1"],
	"geogym5-oeko-konventionell": ["c2", "c3", "t2"],
	"geogym5-verwaltung": ["c2", "w1", "c3"],
	"geogym5-verdichtungsraeume": ["c2", "c3", "t2"],
	"geogym5-stadtentwicklung": ["c2", "c3", "t1"],
	"geogym5-stadtgliederung": ["c2", "c3", "t2"],
	"geogym5-suburbanisierung": ["c2", "c3", "w1"],
	"geogym5-stadt-umland": ["c2", "c3", "w1"],
	"geogym5-stadtplan": ["c2", "c3", "t1"],
	"geogym5-kartierung": ["c2", "c3", "t1"],
	"geogym5-nachhaltige-stadt": ["c2", "c3", "t2"],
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
