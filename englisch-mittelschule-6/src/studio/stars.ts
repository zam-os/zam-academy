import type { Lesson } from "../types";
import type { Progress } from "../storage/progress";
import type { PracticeTask } from "./types";

export const requiredTasks = (lesson: Lesson): PracticeTask[] =>
	[lesson.quiz, ...lesson.practice].map((task, i) => ({
		...task,
		id: i ? "guided-" + i : "quiz",
	}));
export const bonusTasks = (lesson: Lesson): PracticeTask[] =>
	lesson.bonus.map((task, i) => ({ ...task, id: "bonus-" + (i + 1) }));
export const practiceTasks = (lesson: Lesson) => [
	...requiredTasks(lesson),
	...bonusTasks(lesson),
];
export const isBonus = (_lesson: Lesson, page: number) => page >= 4;
export const bonusPages = (_lesson: Lesson) => [4, 5];
export const requiredPages = (_lesson: Lesson) => [0, 1, 2, 3];
export const goalKey = (id: string, goal: number) => id + ":" + goal;
export const solvedKey = (lesson: Lesson, page: number) =>
	lesson.id + ":" + practiceTasks(lesson)[page].id;

export const goalReached = (p: Progress, id: string, goal: number) =>
	p.workshopDone.includes(id) || p.goals.includes(goalKey(id, goal));
export const goalsReached = (p: Progress, id: string) =>
	[1, 2, 3].filter((g) => goalReached(p, id, g)).length;
// Only these v0.0 practice groups already had a third short answer.
const threeInOriginal = new Set([
	"e6m-youth-hostel-check-in",
	"e6m-directions-listening",
	"e6m-lost-notices-signs",
	"e6m-ordinals-dates",
	"e6m-plurals-quantities-genitive",
	"e6m-object-indefinite-demo",
	"e6m-phrasal-collocations-gerund",
	"e6m-prepositions-conjunctions",
	"e6m-adjectives-comparison",
	"e6m-present-progressive",
	"e6m-simple-vs-progressive",
	"e6m-adverbs-svo-place-time",
]);
export function pageSolved(p: Progress, lesson: Lesson, page: number): boolean {
	if (!page) return p.quizDone.includes(lesson.id);
	// The original app persisted a single mark for the entire practice group.
	if (
		page <= (threeInOriginal.has(lesson.id) ? 3 : 2) &&
		p.practiceDone.includes(lesson.id)
	)
		return true;
	return p.solved.includes(solvedKey(lesson, page));
}
export const tasksSolved = (p: Progress, l: Lesson) =>
	requiredPages(l).every((i) => pageSolved(p, l, i));
export const starsOf = (
	p: Progress,
	l: Lesson,
): [boolean, boolean, boolean] => [
	goalsReached(p, l.id) === 3,
	tasksSolved(p, l),
	bonusPages(l).every((i) => pageSolved(p, l, i)),
];
