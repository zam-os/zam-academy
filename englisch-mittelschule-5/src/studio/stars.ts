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
export const goalKey = (id: string, goal: number): string => `${id}:${goal}`;
export const solvedKey = (id: string, level: Level, task: string): string =>
	`${id}:${level}:${task}`;
/** Newly solved bonus tasks live in their own namespace, separate from legacy `:2:t*`. */
export const bonusKey = (id: string, task: string): string =>
	`${id}:bonus:${task}`;

const THREE = ["t1", "t2", "t3"] as const;
const FOUR = ["t1", "t2", "t3", "t4"] as const;
/**
 * Exact level 2 transfer task ids each lesson held in v0.1 (13 lessons with 3
 * tasks, 23 lessons with 4 tasks; 131 total). Used once on load/merge so full
 * legacy level 2 keeps every lesson finished while partial level 2 never does.
 */
export const LEGACY_LEVEL2_IDS: Record<string, readonly string[]> = {
	"e5m-british-isles": FOUR,
	"e5m-world-language": FOUR,
	"e5m-classroom-phrases": THREE,
	"e5m-greetings-politeness": FOUR,
	"e5m-wordbook-grammar-terms": FOUR,
	"e5m-sounds-ipa": FOUR,
	"e5m-family-listening": FOUR,
	"e5m-pets-home-scene": THREE,
	"e5m-meals-daily-routine": THREE,
	"e5m-numbers-prices": FOUR,
	"e5m-shopping-quantities": FOUR,
	"e5m-some-any-no-this-that": FOUR,
	"e5m-school-day-listening": THREE,
	"e5m-timetable-clock": FOUR,
	"e5m-way-to-school": FOUR,
	"e5m-personal-profile": THREE,
	"e5m-wordwebs-flashcards": THREE,
	"e5m-reading-listening-skills": THREE,
	"e5m-hobbies-gerund": FOUR,
	"e5m-wishes-reasons": THREE,
	"e5m-festivals-traditions": THREE,
	"e5m-invitations-letters": FOUR,
	"e5m-mediation-messages": THREE,
	"e5m-riddles-rhymes-stories": THREE,
	"e5m-articles-plurals": FOUR,
	"e5m-irregular-plurals": FOUR,
	"e5m-subject-pronouns": FOUR,
	"e5m-possessives-genitive": FOUR,
	"e5m-to-be": FOUR,
	"e5m-have-got": THREE,
	"e5m-simple-present-statements": FOUR,
	"e5m-simple-present-do-does": FOUR,
	"e5m-wh-questions": FOUR,
	"e5m-imperatives": THREE,
	"e5m-simple-past-was-were-ed": FOUR,
	"e5m-simple-past-did-svo": FOUR,
};
/** Marker saved when all former level 2 tasks of a lesson were already solved. */
export const LEGACY_LEVEL2_KEY = "legacy";
export const BONUS_TASKS = 2;

/**
 * The required tasks of a lesson: quick check plus the two short answers with
 * a tip, whose text stays in cell.json and lessons.json.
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
/** Two harder voluntary bonus tasks without a tip. */
export const bonusTasks = (lesson: Lesson): [PracticeTask, PracticeTask] =>
	studioLesson(lesson.id).bonus;

/** One row: quick check, two tasks with a tip, then two bonus tasks. */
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
 * True only when all tasks of the former level 2 were already solved in an
 * earlier version (captured at load/merge time by migrateLegacyLevel2).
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
	if (isBonus(lesson, page))
		return (
			progress.solved.includes(bonusKey(lesson.id, task.id)) ||
			progress.solved.includes(solvedKey(lesson.id, 2, task.id))
		);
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
/**
 * The quick check and the two tasks with a tip. Whoever solved all tasks of
 * the former level 2 has done the harder part and keeps the finished lesson.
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
/** The workshop and the tasks with a tip; the bonus is voluntary. */
export const studioDone = (progress: Evidence, lesson: Lesson): boolean =>
	goalsReached(progress, lesson.id) === 3 && tasksSolved(progress, lesson);
