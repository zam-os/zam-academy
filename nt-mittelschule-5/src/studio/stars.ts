// The same evidence drives the task row, the lesson, the lab shelves and the experiment table.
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
	"nt5-forscherweg": ["pflanze", "schritte", "falschvermutet"],
	"nt5-geraete-und-protokoll": ["spritzer", "wiederholen", "also"],
	"nt5-gefahrstoffe-und-sicherheit": ["umfuellen", "arbeitsplatz", "spiritus"],
	"nt5-modelle-verstehen": ["teilchen", "grenze", "landkarte"],
	"nt5-fachsprache-und-diagramme": ["ablesen", "vergleich", "quelle"],
	"nt5-tag-und-nacht": ["steht", "telefon", "falsch"],
	"nt5-jahreszeiten": ["senkrecht", "sommer", "boden"],
	"nt5-sonne-energiequelle": ["nachts", "weg", "farbe"],
	"nt5-temperaturskala-thermometer": ["bergsee", "tief", "fehler"],
	"nt5-waermeausdehnung": ["platz", "strom", "flasche"],
	"nt5-waermeleiter-isolatoren": ["eis", "rutsche", "fenster"],
	"nt5-waermetransport": ["decke", "limo", "mond"],
	"nt5-haut-aufbau-eigenschaften": ["wal", "schramme", "spueren"],
	"nt5-hautschutz-hauttypen": ["rechnung", "wolken", "strand", "typ"],
	"nt5-licht-und-schatten": ["sonne", "rohr", "groesser"],
	"nt5-reflexion-strassenverkehr": ["gesamt", "spiegel", "jacke"],
	"nt5-spektral-und-koerperfarben": ["weiss", "buehne", "abend"],
	"nt5-auge-und-brille": ["brille", "dunkel", "netzbild"],
	"nt5-organsysteme-ueberblick": ["aufregung", "wandern", "strohhalm"],
	"nt5-gesund-im-alltag": ["wecker", "regen", "sitzen"],
	"nt5-weg-der-nahrung": ["falten", "danach", "brot"],
	"nt5-naehrstoffe-und-energie": ["baer", "knochen", "fruehstueck"],
	"nt5-ernaehrung-bewerten": ["rechnung", "vergleich", "fest"],
	"nt5-skelett-aufbau": ["gips", "leicht", "rumpf"],
	"nt5-wirbelsaeule": ["federn", "rad", "laehmung"],
	"nt5-gelenke-und-muskeln": ["bein", "roboter", "tuer"],
	"nt5-haltung-und-sport": ["prozent", "koffer", "muskeln"],
	"nt5-reinstoffe-stoffgemische": ["stehen", "schuettel", "gemisch-tap"],
	"nt5-aggregatzustaende": ["spritze", "reifen", "beschlag"],
	"nt5-stoffeigenschaften-steckbrief": ["pulver", "probieren", "dose"],
	"nt5-trennverfahren": ["filterrest", "insel", "reihenfolge"],
	"nt5-muell-und-recycling": ["alu", "becher", "magnetisch"],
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
