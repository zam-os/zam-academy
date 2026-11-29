import type { Rng } from "../exercises/rng";
import type {
	DifficultyLevel,
	ExerciseGenerator,
	ExerciseTask,
	FormulaEntry,
	LabDefinition,
	Lesson,
	NumberField,
	QuizQuestion,
	Stage,
	Track,
} from "../model/types";

/** The sections of LehrplanPLUS NT 8 (Mittelschule); the package covers all of them. */
export type Section = "1" | "2.1" | "2.2" | "2.3" | "2.4" | "2.5" | "3.1" | "3.2" | "3.3" | "3.4" | "3.5" | "4.1" | "4.2" | "4.3" | "4.4";

export const SECTION_TITLES: Record<Section, string> = {
	"1": "LB 1 Naturwissenschaftliches Arbeiten",
	"2.1": "2.1 Magnetismus, Elektromagnetismus",
	"2.2": "2.2 Elektromagnetische Induktion",
	"2.3": "2.3 Energie und elektrische Leistung",
	"2.4": "2.4 Energieversorgung durch Kraftwerke",
	"2.5": "2.5 Energetische Betrachtung von chemischen Reaktionen",
	"3.1": "3.1 Bedeutung von Mikroorganismen",
	"3.2": "3.2 Infektionskrankheiten",
	"3.3": "3.3 Genussmittel und Drogen, Abhängigkeit",
	"3.4": "3.4 Individualentwicklung und Sexualität",
	"3.5": "3.5 Schall und Gehör",
	"4.1": "4.1 Aufbau der Materie",
	"4.2": "4.2 Chemische Reaktionen",
	"4.3": "4.3 Saure und basische Lösungen (Säuren und Basen)",
	"4.4": "4.4 Salze",
};

/** The Lernbereich a section belongs to, as ZAM binds it (topic_code "lb<n>"). */
export const SECTION_AREA: Record<Section, number> = {
	"1": 1,
	"2.1": 2,
	"2.2": 2,
	"2.3": 2,
	"2.4": 2,
	"2.5": 2,
	"3.1": 3,
	"3.2": 3,
	"3.3": 3,
	"3.4": 3,
	"3.5": 3,
	"4.1": 4,
	"4.2": 4,
	"4.3": 4,
	"4.4": 4,
};

/** A question with one right and two plausible wrong answers. */
export interface Choice {
	q: string;
	right: string;
	wrong: [string, string];
	/** Why the right answer is right; the second solution step. */
	why: string;
}

/** A choice task: the options in random order, the solution in three steps. */
export function choiceTask(
	rng: Rng,
	level: DifficultyLevel,
	choice: Choice,
	hint: string,
): ExerciseTask {
	const options = [...choice.wrong];
	const correctIndex = rng.int(0, 2);
	options.splice(correctIndex, 0, choice.right);
	return {
		prompt: choice.q,
		given: [],
		formulaHint: level === 1 ? hint : undefined,
		fields: [{ kind: "choice", label: "Deine Antwort", options, correctIndex }],
		steps: [
			"Vergleiche jede Antwort mit dem Merksatz und mit dem Modell im Labor.",
			choice.why,
			"<strong>" + choice.right + "</strong>",
		],
	};
}

/**
 * A generator that draws a guided (Level 1) or a transfer question (Level 2)
 * from a small pool, so repeated practice does not show the same question.
 */
export function choicePool(
	id: string,
	hint: string,
	guided: Choice[],
	transfer: Choice[],
): ExerciseGenerator {
	return {
		id,
		make: (rng, level) =>
			choiceTask(rng, level, rng.pick(level === 1 ? guided : transfer), hint),
	};
}

export interface NumberSpec {
	prompt: string;
	given: string[];
	/** The formula or rule shown in Level 1. */
	hint: string;
	answer: number;
	unit: string;
	digits: number;
	/** Approach, calculation, result (in <strong>). */
	steps: [string, string, string];
	label?: string;
	tolerance?: number;
	absTolerance?: number;
	slips?: NumberField["slips"];
	meta?: Record<string, number>;
}

/** A number task; the hint shows only in Level 1. */
export function numberTask(level: DifficultyLevel, spec: NumberSpec): ExerciseTask {
	return {
		prompt: spec.prompt,
		given: spec.given,
		formulaHint: level === 1 ? spec.hint : undefined,
		fields: [
			{
				kind: "number",
				label: spec.label ?? "Ergebnis",
				answer: spec.answer,
				unit: spec.unit,
				digits: spec.digits,
				tolerance: spec.tolerance,
				absTolerance: spec.absTolerance,
				// A typical mistake that happens to give the right number is no mistake.
				slips: spec.slips?.filter((slip) => Math.abs(slip.value - spec.answer) > Math.abs(spec.answer) * 0.02),
			},
		],
		steps: spec.steps,
		meta: spec.meta,
	};
}

export interface LessonSpec {
	/** Public contract: ZAM cards cite #lesson=<id>. */
	id: string;
	title: string;
	subtitle: string;
	section: Section;
	tracks?: Track[];
	why: string;
	/** Paragraphs as HTML; one starting with "<" is taken as it is (a list). */
	text: string[];
	/** The worked example as HTML. */
	example: string;
	/** The key rule, shown as Merksatz and in the collection. */
	rule: string;
	formulas: FormulaEntry[];
	quiz: Choice;
	lab: LabDefinition;
	exercises: [ExerciseGenerator, ExerciseGenerator, ExerciseGenerator];
	done: string;
}

export function makeStage(
	meta: Omit<Stage, "lessons">,
	specs: LessonSpec[],
): Stage {
	const lessons: Lesson[] = specs.map((spec, i) => {
		const tracks = spec.tracks ?? ["R", "M"];
		const quiz: QuizQuestion = {
			question: spec.quiz.q,
			options: [spec.quiz.right, ...spec.quiz.wrong],
			correctIndex: 0,
			explanation: spec.quiz.why,
		};
		const paragraphs = spec.text
			.map((part) => (part.startsWith("<") ? part : "<p>" + part + "</p>"))
			.join("");
		return {
			id: spec.id,
			stageId: meta.id,
			stepNumber: i + 1,
			title: spec.title,
			subtitle: spec.subtitle,
			tracks,
			lehrplan:
				tracks.map((track) => track + "8").join(" und ") +
				" · NT " +
				SECTION_TITLES[spec.section],
			bindings: Object.fromEntries(
				tracks.map((track) => [track, SECTION_AREA[spec.section]]),
			),
			whyItMatters: spec.why,
			explanationHtml:
				paragraphs +
				"<div class='example'><strong>Beispiel</strong><p>" +
				spec.example +
				"</p></div><div class='merke'><strong>Merksatz</strong><p>" +
				spec.rule +
				"</p></div>",
			formulas: spec.formulas,
			quiz,
			lab: spec.lab,
			exercises: spec.exercises,
			requiredCorrect: 3,
			celebrationMessage: spec.done,
		};
	});
	return { ...meta, lessons };
}
