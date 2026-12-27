// The same evidence drives the task row, the lesson, the trail and the timeline.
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
	"gpg5-sonnensystem": ["pluto", "landung", "reihe"],
	"gpg5-erde-entstehung": ["mars", "falsch", "abstand"],
	"gpg5-kontinente": ["aequator", "tier", "weg"],
	"gpg5-globus-karte": ["wandern", "sued", "karte"],
	"gpg5-klimazonen": ["urlaub", "berg", "kleidung"],
	"gpg5-karten-lesen": ["strecke", "farbe", "treffen"],
	"gpg5-deutschland": ["ferien", "nachbarn", "main"],
	"gpg5-bayern": ["grenze", "boot", "stadt"],
	"gpg5-bayern-kueste": ["wanderung", "arbeit", "beide"],
	"gpg5-energie": ["schule", "solar", "fehler"],
	"gpg5-umwelt-alltag": ["winter", "rad", "ordnung"],
	"gpg5-zeitleiste": ["spaeter", "haus", "rom"],
	"gpg5-altsteinzeit": ["zelt", "fehler", "gletscher"],
	"gpg5-jungsteinzeit": ["topf", "fund", "grund"],
	"gpg5-jaeger-bauern": ["urteil", "heute", "kette"],
	"gpg5-nil": ["aethiopien", "kemet", "wohnen"],
	"gpg5-nil-leistungen": ["kairo", "ohne", "vermesser"],
	"gpg5-nil-heute": ["abusimbel", "delta", "gleich"],
	"gpg5-rom-reich": ["reise", "grenze", "strasse"],
	"gpg5-limes": ["fluss", "name", "reihe"],
	"gpg5-roemer-spuren": ["scherbe", "fragen", "wort"],
	"gpg5-aegypten-alltag": ["jaeger", "flut", "frauen"],
	"gpg5-pyramide": ["aufstieg", "abgaben", "wenig"],
	"gpg5-volksversammlung": ["frau", "mehrheit", "schutz"],
	"gpg5-demokratie": ["klasse", "vertreter", "urteil"],
	"gpg5-griechen-erbe": ["alltag", "rathaus", "polis"],
	"gpg5-konflikte": ["auslachen", "tun", "chat"],
	"gpg5-streit-loesen": ["verwandeln", "neutral", "gewalt"],
	"gpg5-regeln": ["bus", "besser", "wo"],
	"gpg5-klassensprecher": ["freund", "stimmen", "eigenschaften"],
	"gpg5-klassenrat": ["musik", "vergessen", "begruendet"],
	"gpg5-familienformen": ["mehrere", "satz", "ohne"],
	"gpg5-familienwandel": ["umzug", "quelle", "frueher"],
	"gpg5-inklusion": ["kino", "hilfe", "rampe"],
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
