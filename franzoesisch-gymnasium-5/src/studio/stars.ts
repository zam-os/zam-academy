// What a step-by-step lesson counts. Stars come only from solved tasks: one
// for the three workshop goals, one for the required practice tasks and one
// for the two voluntary bonus tasks.
import type { Lesson } from "../types";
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
export const LEGACY_LEVEL2_KEY = "legacy";

/** Exact v0.1 level 2 transfer IDs for every lesson, used to protect old saves. */
export const LEGACY_LEVEL2_IDS: Record<string, readonly string[]> = {
	"f5-bonjour": ["t1", "t2", "t3"],
	"f5-moi": ["t1", "t2", "t3"],
	"f5-sons": ["t1", "t2", "t3"],
	"f5-classe": ["t1", "t2", "t3"],
	"f5-nombres": ["t1", "t2", "t3"],
	"f5-articles": ["t1", "t2", "t3"],
	"f5-famille": ["t1", "t2", "t3"],
	"f5-animaux": ["t1", "t2", "t3"],
	"f5-maison": ["t1", "t2", "t3"],
	"f5-fiche": ["t1", "t2", "t3"],
	"f5-etre-avoir": ["t1", "t2", "t3"],
	"f5-er": ["t1", "t2", "t3"],
	"f5-er-ecriture": ["t1", "t2", "t3"],
	"f5-re": ["t1", "t2", "t3"],
	"f5-aller-faire": ["t1", "t2", "t3"],
	"f5-questions": ["t1", "t2", "t3"],
	"f5-quel": ["t1", "t2", "t3"],
	"f5-negation": ["t1", "t2", "t3"],
	"f5-objets": ["t1", "t2", "t3"],
	"f5-vouloir-pouvoir": ["t1", "t2", "t3"],
	"f5-ecole": ["t1", "t2", "t3"],
	"f5-loisirs": ["t1", "t2", "t3"],
	"f5-heures": ["t1", "t2", "t3"],
	"f5-futur": ["t1", "t2", "t3"],
	"f5-invitation": ["t1", "t2", "t3"],
	"f5-france": ["t1", "t2", "t3"],
	"f5-paris": ["t1", "t2", "t3"],
	"f5-bretagne": ["t1", "t2", "t3"],
	"f5-voyage": ["t1", "t2", "t3"],
	"f5-achats": ["t1", "t2", "t3"],
	"f5-ecouter-moi": ["t1", "t2", "t3"],
	"f5-ecouter-courses": ["t1", "t2", "t3"],
	"f5-affiche": ["t1", "t2", "t3"],
	"f5-mediation": ["t1", "t2", "t3"],
	"f5-message": ["t1", "t2", "t3"],
	"f5-fetes": ["t1", "t2", "t3"],
	"f5-comptine": ["t1", "t2", "t3"],
	"f5-lexique": ["t1", "t2", "t3"],
	"f5-accents": ["t1", "t2", "t3"],
	"f5-projet": ["t1", "t2", "t3"],
};

export const goalKey = (id: string, goal: number): string => `${id}:${goal}`;
export const solvedKey = (id: string, level: 1 | 2, task: string): string =>
	`${id}:${level}:${task}`;
export const bonusKey = (id: string, task: string): string =>
	`${id}:bonus:${task}`;

/** Required tasks: the quick check and the two short answers with tips. */
export function requiredTasks(lesson: Lesson): PracticeTask[] {
	const studio = studioLesson(lesson.id);
	const quick: ChoiceTask = {
		kind: "choice",
		id: "quiz",
		question: `*${lesson.quiz.question}*`,
		answer: lesson.quiz.answer,
		wrong: lesson.quiz.wrong,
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
export const bonusTasks = (lesson: Lesson): [PracticeTask, PracticeTask] =>
	studioLesson(lesson.id).bonus;

/** One row of tasks: required tasks with tips, followed by two voluntary bonus tasks. */
export const practiceTasks = (lesson: Lesson): PracticeTask[] => [
	...requiredTasks(lesson),
	...bonusTasks(lesson),
];
export const requiredPages = (lesson: Lesson): number[] =>
	requiredTasks(lesson).map((_, i) => i);
export const bonusPages = (lesson: Lesson): number[] => {
	const start = requiredTasks(lesson).length;
	return [start, start + 1];
};
export const isBonus = (lesson: Lesson, page: number): boolean =>
	page >= requiredTasks(lesson).length;

/** True when an older save had already completed all v0.1 level 2 tasks. */
export const legacyLevel2Done = (progress: Evidence, id: string): boolean =>
	progress.solved.includes(solvedKey(id, 2, LEGACY_LEVEL2_KEY));

export function pageSolved(
	progress: Evidence,
	lesson: Lesson,
	page: number,
): boolean {
	const task = practiceTasks(lesson)[page];
	if (!task) return false;
	if (isBonus(lesson, page))
		return progress.solved.includes(bonusKey(lesson.id, task.id));
	if (task.id === "quiz") return progress.quizDone.includes(lesson.id);
	// Before the step-by-step form the two short answers were saved as one.
	if (task.id.startsWith("short-") && progress.practiceDone.includes(lesson.id))
		return true;
	return progress.solved.includes(solvedKey(lesson.id, 1, task.id));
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

/** All required tasks solved, or former level 2 already finished in an old save. */
export const tasksSolved = (progress: Evidence, lesson: Lesson): boolean =>
	legacyLevel2Done(progress, lesson.id) ||
	requiredPages(lesson).every((page) => pageSolved(progress, lesson, page));

/** Both voluntary bonus tasks solved, or former level 2 already finished. */
export const bonusSolved = (progress: Evidence, lesson: Lesson): boolean =>
	legacyLevel2Done(progress, lesson.id) ||
	bonusPages(lesson).every((page) => pageSolved(progress, lesson, page));

/** Workshop, required tasks, bonus. */
export const starsOf = (
	progress: Evidence,
	lesson: Lesson,
): [boolean, boolean, boolean] => [
	goalsReached(progress, lesson.id) === 3,
	tasksSolved(progress, lesson),
	bonusSolved(progress, lesson),
];
/** The workshop and all required tasks (bonus never gates completion). */
export const studioDone = (progress: Evidence, lesson: Lesson): boolean =>
	goalsReached(progress, lesson.id) === 3 && tasksSolved(progress, lesson);
