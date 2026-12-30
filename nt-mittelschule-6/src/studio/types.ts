import type { Who } from "./people";
import type { Picture } from "./scenes/picture";

// Texts in the lesson content are German. A term stands between asterisks:
// "Wasser hat bei *4 °C* seine größte Dichte."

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
	/** Water and cold. */
	| "cold"
	/** Heat and danger. */
	| "heat"
	/** Energy and light. */
	| "light"
	/** Body, biology and development. */
	| "body"
	/** Healthy, safe, nature, right. */
	| "safe"
	/** Soil, rock, solid matter. */
	| "matter"
	/** Rules, tools, forces and mechanics. */
	| "tool"
	| "plain";
export interface Chip {
	role: Role;
	text: string;
	/** Small line above the text, such as "Organ" or "Einheit". */
	label?: string;
}

export interface Piece {
	title: string;
	text: string;
	chips?: Chip[][];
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
	/** Another picture than the one of the lesson. */
	picture?: Picture;
	lines: { before: string; options: Option[]; after: string }[];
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
	retry?: string;
}
/** A single word, value or unit typed by the learner. */
export interface TypeTask {
	kind: "type";
	id: string;
	question: string;
	answers: string[];
	explain: string;
	tip?: string;
	retry?: string;
}
export type PracticeTask = (ChoiceTask | TapTask | TypeTask) & {
	/** Optional visual representation of the data given in the question. */
	diagram?: Picture;
};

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
	  };

export interface StudioLesson {
	id: string;
	picture: Picture;
	explore: Explore;
	/** The look of the picture in the last step and on the exhibit card. */
	finalLook: string;
	/** What the companion says before the learner touches the picture. */
	hook: string;
	/** What the picture has shown once the learner has used it. */
	found: string;
	pieces: Piece[];
	rounds: [Round, Round, Round];
	/** Help for the quick check. */
	tip: string;
	/** What each wrong answer of the quick check mixes up, matching quiz.wrong[0/1]. */
	slips: [string, string];
	/** Three guided tasks follow the quick check, then two optional bonus challenges. */
	practice: [PracticeTask, PracticeTask, PracticeTask];
	bonus: [PracticeTask, PracticeTask];
	/** Short prompts for the main and optional texts. */
	jobs: [string, string];
	/** Beginnings of sentences for the main text. */
	starts: string[];
	/** The topic in a few words, for the list of lessons. */
	topic: string;
	/** The line under the drawing on the exhibit card. */
	note: string;
}
