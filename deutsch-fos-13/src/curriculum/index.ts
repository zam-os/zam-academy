import cell from "../../cell.json";
import type { Lesson, Source, Stage } from "../types";
import lb1 from "./lb1-sprechen.json";
import lb2 from "./lb2-lesen.json";
import lb3 from "./lb3-schreiben.json";
import lb4 from "./lb4-sprache.json";
import outline from "./outline.json";

/** One lesson file per Lernbereich, in the order of the learning path. */
export const LESSON_FILES = [lb1, lb2, lb3, lb4];

// A lesson reuses its tier-1 cell item for the quick check. Card questions
// and answers live only in cell.json; the lesson adds feedback and one
// additional workshop option, not a second card list.
export const LESSONS: Lesson[] = LESSON_FILES.flat().map(
	({ check, ...lesson }) => {
		const atom = cell.atoms.find((candidate) => candidate.slug === lesson.id);
		const item = atom?.practice_items.find(
			(candidate) => candidate.tier === "tier1_fast",
		);
		const fast = item?.fast_check;
		if (!item || !fast || fast.options.length !== 2 || fast.correct_index !== 0)
			throw new Error(`Missing valid quick check for ${lesson.id}`);
		return {
			...lesson,
			visual: lesson.visual as Lesson["visual"],
			tasks: lesson.tasks as Lesson["tasks"],
			quiz: {
				question: item.question,
				answer: item.concept,
				wrong: [fast.options[1], check.wrong],
				hint: check.hint,
				explanation: check.explanation,
			},
		};
	},
);
/** Number of ZAM practice cards in the cell; the ZAM dialog states it. */
export const CARD_COUNT = cell.atoms.reduce(
	(total, atom) => total + atom.practice_items.length,
	0,
);
export const STAGES = outline.stages as Stage[];
export const SOURCES = outline.sources as Source[];
export const findLesson = (id: string): Lesson | undefined =>
	LESSONS.find((lesson) => lesson.id === id);
