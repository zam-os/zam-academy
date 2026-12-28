import type { Who } from "./people";
import type { Picture } from "./scenes/picture";

// How texts are written in the lesson content:
// - Running texts (hooks, prompts, hints, explanations, zone labels) are
//   German; Latin words inside them stand between asterisks: *Salvē, Rōma!*
// - Cards, chips, options and segments are Latin; a German one starts with
//   a tilde: "~Geschenk".

/** The five steps of a lesson, one on screen at a time. */
export const STEPS = [
	{ id: "discover", label: "Entdecken" },
	{ id: "understand", label: "Verstehen" },
	{ id: "workshop", label: "Werkstatt" },
	{ id: "practice", label: "Üben" },
	{ id: "show", label: "Zeigen" },
] as const;
export type StepId = (typeof STEPS)[number]["id"];

/**
 * Colour roles. A case keeps its colour in every picture and every step, so
 * the ending and the job it does in the sentence belong together.
 */
export type Role =
	| "nom"
	| "gen"
	| "dat"
	| "acc"
	| "abl"
	| "verb"
	/** The part of a word that never changes. */
	| "stem"
	| "plain";

export interface Chip {
	role: Role;
	text: string;
	/** Small German line above the text, such as "Wann?". */
	label?: string;
}

export type Piece =
	| {
			kind: "text";
			title: string;
			text: string;
			chips?: Chip[][];
			/** Shows the picture of the lesson in this look above the chips. */
			look?: string;
	  }
	/** The text to read aloud, with local voice, transcript and partner. */
	| { kind: "recite"; title: string; text: string };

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
	/** Line only: this gap begins a new line. */
	fresh?: boolean;
	/** Stones only: the word stone that waits for its ending. */
	stem?: string;
	/** Stones only: shown once the ending has clicked in, such as the case. */
	reveal?: string;
}
export interface PlaceRound {
	kind: "place";
	/**
	 * "steps" is a path in order, "rows" pairs, "line" gaps in a text; with
	 * "stones" the cards are endings that click into the stone of a word.
	 */
	layout: "boxes" | "stones" | "steps" | "rows" | "line";
	title: string;
	prompt: string;
	zones: Zone[];
	cards: Card[];
	/** Line only: the text behind the last gap. */
	tail?: string;
	/** Optional scene shown alongside this round when it refers to a drawing or map. */
	look?: string;
	picture?: Picture;
	done: string;
}
export interface Segment {
	text: string;
	target: boolean;
	hint: string;
}
export interface MarkRound {
	kind: "mark";
	/** "letters" shows single letters, a space behind one ends the word. */
	layout: "text" | "notes" | "letters" | "chat";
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
	/** Half the width of a frame around a line of text, `r` is half its height. */
	w?: number;
	/** What is there, for people who do not see the picture. */
	label: string;
}
/** Latin sentences or prompts, one after the other, answered by tapping the picture. */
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
/** One thing the learner can set in a picture: a slider or a row of buttons. */
export interface Control {
	/** A short name; the look of the picture is "h0 m2 …". */
	id: string;
	label: string;
	/** What can be set; a long row is shown as a slider. */
	stops: string[];
	slider?: true;
}
/** A model with controls: the learner sets it up for one order after the other. */
export interface TuneRound {
	kind: "tune";
	title: string;
	prompt: string;
	controls: Control[];
	start: number[];
	/** The look of the picture; without it "h0 m2" from ids and stops. */
	look?: (setting: number[]) => string;
	/** Another picture than the one of the lesson. */
	picture?: Picture;
	/** One line below the picture that follows the setting. */
	read: (setting: number[]) => string;
	orders: {
		text: string;
		fits: (setting: number[]) => boolean;
		hint: string;
	}[];
	done: string;
}
/** A conversation: the other person speaks, the learner picks the answer. */
export interface TalkRound {
	kind: "talk";
	title: string;
	prompt: string;
	partner: Who;
	you: Who;
	turns: { says: string; options: Option[] }[];
	/** What the partner says at the end. */
	last: string;
	/** Optional scene shown alongside the dialogue. */
	look?: string;
	picture?: Picture;
	done: string;
}
export type Round =
	| PlaceRound
	| MarkRound
	| MixerRound
	| SpotRound
	| TuneRound
	| TalkRound;

export interface ChoiceTask {
	kind: "choice";
	id: string;
	question: string;
	answer: string;
	wrong: string[];
	/** What a wrong answer shows, in the order of `wrong`. */
	hints?: string[];
	explain: string;
	tip?: string;
}
export interface TapTask {
	kind: "tap";
	id: string;
	question: string;
	segments: string[];
	answers: number[];
	explain: string;
	tip?: string;
	/** Shown only after a wrong try on a bonus task. */
	help?: string;
}
/** A short answer typed by the learner. */
export interface TypeTask {
	kind: "type";
	id: string;
	question: string;
	answers: string[];
	/** When true, any permutation of the Latin words in an accepted answer passes. */
	freeOrder?: true;
	explain: string;
	tip?: string;
	/** Shown only after a wrong try on a bonus task. */
	help?: string;
}
export type PracticeTask = ChoiceTask | TapTask | TypeTask;

export interface Spot extends Target {
	ask: string;
	answer: string;
}
/** How the learner sets the picture in motion in the first step. */
export type Explore =
	/** One button plays the picture beat by beat; the first caption opens. */
	| { kind: "beats"; calls: string[]; captions: string[] }
	/**
	 * Trying an option shows what follows from it: look "1", "2", …
	 * Options with a place can also be tapped in the picture.
	 */
	| {
			kind: "choose";
			options: {
				text: string;
				say: string;
				at?: [x: number, y: number, r?: number, w?: number];
			}[];
	  }
	/** Free controls; the line below follows, and `goal` ends the task. */
	| {
			kind: "tune";
			controls: Control[];
			start: number[];
			look?: (setting: number[]) => string;
			read: (setting: number[]) => string;
			goal: (setting: number[]) => boolean;
	  }
	| { kind: "finds"; spots: Spot[] }
	/** A slider with one look and one caption per stop. */
	| {
			kind: "slide";
			from: string;
			to: string;
			label: string;
			stops: string[];
			goal: number;
	  }
	/** Words that can be exchanged; the look is "a0 b2 …". */
	| {
			kind: "words";
			slots: (string | string[])[];
			/** The look of the sentence that the hook asks for. */
			goal: string;
			say: string;
			/** What other combinations mean, by look. */
			also?: Record<string, string>;
	  };

export interface StudioLesson {
	id: string;
	picture: Picture;
	explore: Explore;
	/** The look of the picture in the last step and on the fresco. */
	finalLook: string;
	/** What the companion says before the learner touches the picture. */
	hook: string;
	/** What the picture has shown once the learner has used it. */
	found: string;
	pieces: Piece[];
	rounds: [Round, Round, Round];
	/** Help for the quick check and the two short answers of the lesson. */
	tips: [string, string, string];
	/** What each wrong answer of the quick check mixes up. */
	slips: [string, string];
	/** Third required task with tip, distinct from quick check and short answers. */
	extra: PracticeTask;
	/** Two voluntary harder bonus tasks without tips. */
	bonus: [PracticeTask, PracticeTask];
	/** Opens the material again in the later steps. */
	again: string;
	/** What to do in the last step, in short German: primary and voluntary extra text. */
	jobs: [string, string];
	/** Beginnings of sentences that help with the primary text. */
	starts: string[];
	/** The topic in a few German words, for the list of lessons. */
	topic: string;
	/** The Latin line on the fresco and what it means. */
	card: [latin: string, german: string];
}
