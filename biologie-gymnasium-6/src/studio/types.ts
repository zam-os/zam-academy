import type { Picture } from "./scenes/picture";

// Texts in the lesson content are German. A term stands between asterisks:
// "Der Frosch ist ein *Amphibium*."

/** The five steps of a lesson, one on screen at a time. */
export const STEPS = [
	{ id: "discover", label: "Entdecken" },
	{ id: "understand", label: "Verstehen" },
	{ id: "workshop", label: "Werkstatt" },
	{ id: "practice", label: "Üben" },
	{ id: "show", label: "Zeigen" },
] as const;
export type StepId = (typeof STEPS)[number]["id"];

/** Colour roles. A role keeps its colour in every picture and every step. */
export type Role =
	/** Plants, food and everything that grows. */
	| "plant"
	| "animal"
	/** The human body, blood and warnings. */
	| "body"
	/** Water, air and cold. */
	| "water"
	/** Light, warmth and energy. */
	| "light"
	/** Thoughts: questions, guesses and values. */
	| "mind"
	/** Tools, methods and measured facts. */
	| "tool"
	| "plain";
export interface Piece {
	title: string;
	text: string;
	/** The picture of the lesson in this look; without it the last look. */
	look?: string;
	/** A drawing of its own where the picture of the lesson cannot help. */
	picture?: Picture;
}

export interface Card {
	id: string;
	text: string;
	/** Empty for a card that belongs nowhere and stays on the table. */
	zone: string;
	/** Said when the card lands in the wrong place. */
	hint: string;
}
export interface Zone {
	id: string;
	label: string;
	role: Role;
}
export interface PlaceRound {
	kind: "place";
	/** "steps" is a path in order, "rows" pairs of two. */
	layout: "boxes" | "steps" | "rows";
	title: string;
	prompt: string;
	/** What the cards talk about, when they are read off a picture. */
	picture?: Picture;
	look?: string;
	zones: Zone[];
	cards: Card[];
	done: string;
}
export interface Segment {
	text: string;
	target: boolean;
	hint: string;
}
export interface MarkRound {
	kind: "mark";
	layout: "text" | "notes";
	title: string;
	prompt: string;
	segments: Segment[];
	need: number;
	done: string;
}
/** A place in the picture that can be tapped. */
export interface Target {
	id: string;
	x: number;
	y: number;
	r?: number;
	/** Half the width of a frame, `r` is half its height. */
	w?: number;
	/** Where it is and how it looks, for people who do not see the picture. */
	label: string;
}
/** Calls, one after the other, answered by tapping the picture. */
export interface SpotRound {
	kind: "spot";
	title: string;
	prompt: string;
	look: string;
	/** Another picture than the one of the lesson. */
	picture?: Picture;
	targets: Target[];
	calls: { text: string; target: string; hint: string }[];
	done: string;
}
export type Round = PlaceRound | MarkRound | SpotRound;

interface TaskBase {
	id: string;
	/** The last line asks. Lines above it are the facts the task is about. */
	question: string;
	explain: string;
	/**
	 * Stands above a required task from the start. A bonus task shows no tip;
	 * there the companion says it after a wrong answer.
	 */
	tip: string;
}
export interface ChoiceTask extends TaskBase {
	kind: "choice";
	answer: string;
	wrong: string[];
	/** What a wrong answer shows, in the order of `wrong`. */
	hints?: string[];
}
export interface OrderTask extends TaskBase {
	kind: "order";
	/** In the right order; the page lays them out differently. */
	parts: string[];
}
export type PracticeTask = ChoiceTask | OrderTask;

export interface Explore {
	kind: "choose";
	options: {
		text: string;
		say: string;
		at: [x: number, y: number, r: number, w: number];
	}[];
}

export interface StudioLesson {
	id: string;
	picture: Picture;
	explore: Explore;
	/** The look of the picture in the last step and on the print on the line. */
	finalLook: string;
	/** What the companion says before the child touches the picture. */
	hook: string;
	/** What the picture has shown once the child has used it. */
	found: string;
	pieces: Piece[];
	rounds: [SpotRound, PlaceRound, MarkRound];
	/** Help for the quick check, whose text stays in the lesson file. */
	tip: string;
	/** What each wrong answer of the quick check mixes up. */
	slips: [string, string];
	/** Tasks 1 to 3 of the row, after the quick check. */
	practice: [PracticeTask, PracticeTask, PracticeTask];
	/** Tasks 4 and 5: harder, voluntary and without a tip. */
	bonus: [PracticeTask, PracticeTask];
	/** What to do in the last step, in short, for text 1 and 2. */
	jobs: [string, string];
	/** The topic in a few words, for the list of lessons. */
	topic: string;
	/** The line under the drawing on the print. */
	note: string;
}
