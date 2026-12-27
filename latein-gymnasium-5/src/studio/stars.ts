// What a step-by-step lesson counts. Stars come only from solved tasks:
// Werkstatt (three workshop goals), Aufgaben (quick check and two tasks with
// tips) and Bonus (two voluntary harder tasks without tips).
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

/** Number of voluntary bonus tasks at the end of every lesson's practice row. */
export const BONUS_TASKS = 2;

/**
 * Marker stored under `${id}:2:legacy` once all v0.1 level 2 transfer tasks
 * of a lesson were solved, so a finished former level 2 lesson stays finished
 * while any half-done former level 2 can never be completed by bonus answers.
 */
export const LEGACY_LEVEL2_KEY = "legacy";

const FOUR_V01 = ["t1", "t2", "t3", "t4"] as const;

/** Exact v0.1 level 2 transfer task IDs of every lesson (44 lessons × 4 = 176). */
export const LEGACY_LEVEL2_IDS: Record<string, readonly string[]> = {
	"l5-aussprache-betonung": FOUR_V01,
	"l5-grundwortschatz-lernen": FOUR_V01,
	"l5-wortarten-wortfelder": FOUR_V01,
	"l5-wortbildung-kontext": FOUR_V01,
	"l5-wendungen-sentenzen": FOUR_V01,
	"l5-europa-sprachen": FOUR_V01,
	"l5-a-o-deklination": FOUR_V01,
	"l5-dritte-deklination": FOUR_V01,
	"l5-u-e-deklination": FOUR_V01,
	"l5-adjektive-kng": FOUR_V01,
	"l5-pronomina": FOUR_V01,
	"l5-numeralia": FOUR_V01,
	"l5-praesens-konjugationen": FOUR_V01,
	"l5-esse-posse-velle": FOUR_V01,
	"l5-imperfekt-futur1": FOUR_V01,
	"l5-perfektbildung": FOUR_V01,
	"l5-plusquamperfekt-futur2": FOUR_V01,
	"l5-imperfekt-perfekt-gebrauch": FOUR_V01,
	"l5-satzglieder-abfrage": FOUR_V01,
	"l5-rektion-wortstellung": FOUR_V01,
	"l5-kasus-gen-dat-akk": FOUR_V01,
	"l5-ablativ-funktionen": FOUR_V01,
	"l5-satzarten-nebensaetze": FOUR_V01,
	"l5-aci": FOUR_V01,
	"l5-rom-topografie": FOUR_V01,
	"l5-spiele-bauten": FOUR_V01,
	"l5-thermen-aquaedukt-ostia": FOUR_V01,
	"l5-caput-mundi-kunst": FOUR_V01,
	"l5-griechenland-rom": FOUR_V01,
	"l5-senat-werte": FOUR_V01,
	"l5-familie-namen": FOUR_V01,
	"l5-sklaven-gladiatoren": FOUR_V01,
	"l5-schule-schreiben-kleidung": FOUR_V01,
	"l5-kalender-zeit": FOUR_V01,
	"l5-religion-auspizien": FOUR_V01,
	"l5-olympier": FOUR_V01,
	"l5-tod-unterwelt": FOUR_V01,
	"l5-herkules-aeneas": FOUR_V01,
	"l5-romulus-koenige-quellen": FOUR_V01,
	"l5-text-erschliessen": FOUR_V01,
	"l5-uebersetzen-pruefen": FOUR_V01,
	"l5-vortrag-stellungnahme": FOUR_V01,
	"l5-lernplan-hilfsmittel": FOUR_V01,
	"l5-kreativ-gemeinsam": FOUR_V01,
};

export const goalKey = (id: string, goal: number): string => `${id}:${goal}`;
export const solvedKey = (id: string, slot: 1 | 2, task: string): string =>
	`${id}:${slot}:${task}`;
/** Dedicated namespace for solved bonus tasks, disjoint from legacy `:2:<tid>` saves. */
export const bonusKey = (id: string, task: string): string =>
	`${id}:bonus:${task}`;

/** Quick check and the two short answers with tips (whose text stays in lessons.json). */
export function requiredTasks(lesson: Lesson): PracticeTask[] {
	const studio = studioLesson(lesson.id);
	const mark = lesson.quiz.optionLanguage === "de" ? "~" : "";
	const quick: ChoiceTask = {
		kind: "choice",
		id: "quiz",
		question: lesson.quiz.question,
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
			question: item.prompt,
			answers: item.answers,
			explain: item.feedback,
			tip: studio.tips[i + 1],
		}),
	);
	return [quick, ...short];
}

/** Two voluntary harder bonus tasks without tips. */
export const bonusTasks = (lesson: Lesson): [PracticeTask, PracticeTask] =>
	studioLesson(lesson.id).bonus;

/** Single row of tasks: quick check, two with tips, then two voluntary bonus tasks. */
export const practiceTasks = (lesson: Lesson): PracticeTask[] => [
	...requiredTasks(lesson),
	...bonusTasks(lesson),
];

export const requiredPages = (lesson: Lesson): number[] =>
	requiredTasks(lesson).map((_, i) => i);

export const bonusPages = (lesson: Lesson): number[] => {
	const start = requiredTasks(lesson).length;
	return bonusTasks(lesson).map((_, i) => start + i);
};

export const isBonus = (lesson: Lesson, page: number): boolean =>
	page >= requiredTasks(lesson).length;

export const legacyLevel2Done = (progress: Evidence, id: string): boolean =>
	progress.solved.includes(solvedKey(id, 2, LEGACY_LEVEL2_KEY));

export function pageSolved(
	progress: Evidence,
	lesson: Lesson,
	page: number,
): boolean {
	const tasks = practiceTasks(lesson);
	const task = tasks[page];
	if (!task) return false;
	if (task.id === "quiz") return progress.quizDone.includes(lesson.id);
	// Before the step-by-step form the two short answers were saved as one.
	if (task.id.startsWith("short-") && progress.practiceDone.includes(lesson.id))
		return true;
	if (isBonus(lesson, page))
		return progress.solved.includes(bonusKey(lesson.id, task.id));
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

/** Required tasks solved, or a finished former level 2 lesson. */
export function tasksSolved(progress: Evidence, lesson: Lesson): boolean {
	return (
		legacyLevel2Done(progress, lesson.id) ||
		requiredPages(lesson).every((page) => pageSolved(progress, lesson, page))
	);
}

/** Both bonus tasks solved, or a finished former level 2 lesson. */
export function bonusSolved(progress: Evidence, lesson: Lesson): boolean {
	return (
		legacyLevel2Done(progress, lesson.id) ||
		bonusPages(lesson).every((page) => pageSolved(progress, lesson, page))
	);
}

/** Werkstatt, Aufgaben, Bonus. */
export const starsOf = (
	progress: Evidence,
	lesson: Lesson,
): [boolean, boolean, boolean] => [
	goalsReached(progress, lesson.id) === 3,
	tasksSolved(progress, lesson),
	bonusSolved(progress, lesson),
];

/** The workshop and the required tasks; bonus tasks are voluntary. */
export const studioDone = (progress: Evidence, lesson: Lesson): boolean =>
	goalsReached(progress, lesson.id) === 3 && tasksSolved(progress, lesson);
