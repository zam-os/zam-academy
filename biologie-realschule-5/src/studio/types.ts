import type { Who } from "./people";
import type { Picture } from "./scenes/picture";

// Texts in the lesson content are German. A term stands between asterisks:
// "Der *Beuger* spannt sich an."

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
	| "plant"
	| "animal"
	/** Muscles, blood, organs. */
	| "body"
	| "water"
	| "light"
	/** Questions, thoughts, nerves. */
	| "mind"
	| "tool"
	| "plain";
export interface Chip {
	role: Role;
	text: string;
	/** Small line above the text, such as "Aufgabe". */
	label?: string;
}

export interface Piece {
	title: string;
	text: string;
	chips?: Chip[][];
	/** Shows the picture of the lesson in this look above the chips. */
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
export interface Option {
	text: string;
	strong: boolean;
	hint: string;
}
export interface MixerRound {
	kind: "mixer";
	title: string;
	prompt: string;
	/** The look of the picture for 0, 1, 2 and 3 strong choices. */
	looks?: [string, string, string, string];
	lines: { before: string; options: Option[]; after: string }[];
	done: string;
}
/** A place in the picture that can be tapped. */
export interface Target {
	id: string;
	x: number;
	y: number;
	r?: number;
	/** Where it is and how it looks, for people who do not see the picture. */
	label: string;
}
/** Calls, one after the other, answered by tapping the picture. */
export interface SpotRound {
	kind: "spot";
	title: string;
	prompt: string;
	look: string;
	targets: Target[];
	calls: { text: string; target: string; hint: string }[];
	done: string;
}
/** A model with controls: the child sets it up for one order after the other. */
export interface Control {
	/** One letter; the look of the picture is "a0 b2 …". */
	id: string;
	label: string;
	/** What can be set; a long row is shown as a slider. */
	stops: string[];
	slider?: true;
}
export interface TuneRound {
	kind: "tune";
	title: string;
	prompt: string;
	controls: Control[];
	start: number[];
	/** One line below the picture that follows the setting. */
	read: (setting: number[]) => string;
	orders: {
		text: string;
		fits: (setting: number[]) => boolean;
		hint: string;
	}[];
	done: string;
}
/** A conversation: the other person speaks, the child picks the answer. */
export interface TalkRound {
	kind: "talk";
	title: string;
	prompt: string;
	partner: Who;
	you: Who;
	turns: { says: string; options: Option[] }[];
	/** What the partner says at the end. */
	last: string;
	done: string;
}
export type Round =
	| PlaceRound
	| MarkRound
	| MixerRound
	| SpotRound
	| TuneRound
	| TalkRound;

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
export interface TapTask extends TaskBase {
	kind: "tap";
	segments: string[];
	answers: number[];
}
export interface OrderTask extends TaskBase {
	kind: "order";
	/** In the right order; the page lays them out differently. */
	parts: string[];
}
/** A single word or number typed by the child. */
export interface TypeTask extends TaskBase {
	kind: "type";
	/** Every spelling that is right; the first one is the model. */
	answers: string[];
}
export type PracticeTask = ChoiceTask | TapTask | OrderTask | TypeTask;

export interface Spot extends Target {
	ask: string;
	answer: string;
}
/** How the child sets the picture in motion in the first step. */
export type Explore =
	/** One button plays the picture beat by beat. */
	| { kind: "beats"; calls: string[]; captions: string[] }
	/** Trying an option shows what follows from it: look "1", "2", … */
	| { kind: "choose"; options: { text: string; say: string }[] }
	| { kind: "finds"; spots: Spot[] }
	/** A slider with one look and one caption per stop. */
	| {
			kind: "slide";
			from: string;
			to: string;
			label: string;
			stops: string[];
			goal: number;
	  };

export interface StudioLesson {
	id: string;
	picture: Picture;
	explore: Explore;
	/** The look of the picture in the last step and in the field book. */
	finalLook: string;
	/** What the companion says before the child touches the picture. */
	hook: string;
	/** What the picture has shown once the child has used it. */
	found: string;
	pieces: Piece[];
	rounds: [Round, Round, Round];
	/** Tips for the quick check and the two cases. */
	tips: [string, string, string];
	/** Task 3 of the row, after the quick check and the two cases. */
	own: PracticeTask;
	/** Tasks 4 and 5: harder, voluntary and without a tip. */
	bonus: [PracticeTask, PracticeTask];
	/** Opens the material again in the later steps. */
	again: string;
	/** What to do in the last step, in short, for text 1 and 2. */
	jobs: [string, string];
	/** Beginnings of sentences that help with text 1. */
	starts: string[];
	/** The line under the drawing in the field book. */
	note: string;
	/** Lessons on keeping records count only with an own, compared text. */
	ownText?: true;
}
