import type { Who } from "./people";
import type { Picture } from "./scenes/picture";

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
	| "subject"
	| "verb"
	| "dative"
	| "accusative"
	| "genitive"
	| "time"
	| "place"
	| "start"
	| "middle"
	| "end"
	| "fact"
	| "guess"
	| "plain";
export interface Chip {
	role: Role;
	text: string;
	/** Small line above the text, such as "Wann?". */
	label?: string;
}

export type Piece =
	| {
			kind: "text";
			title: string;
			text: string;
			chips?: Chip[][];
			/** Every row follows from the one above it: an arrow says so. */
			leads?: true;
			/** Shows the picture of the lesson in this look above the chips. */
			look?: string;
	  }
	/**
	 * The recording of the lesson with its text. With `cues` the picture plays
	 * along: from each second on it shows the look beside it.
	 */
	| {
			kind: "listen";
			title: string;
			text: string;
			cues?: [second: number, look: string][];
	  };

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
	/** Shown once the zone is filled, such as the name of the Satzglied. */
	reveal?: string;
	/** Line only: this gap begins a new line. */
	fresh?: boolean;
}
export interface PlaceRound {
	kind: "place";
	/** "steps" is a path in order, "rows" pairs, "line" gaps in a text. */
	layout: "boxes" | "arc" | "train" | "steps" | "rows" | "line";
	title: string;
	prompt: string;
	zones: Zone[];
	cards: Card[];
	/** Train only: a filled wagon shows the card instead of its own words. */
	replaces?: boolean;
	/** Line only: the text behind the last gap. */
	tail?: string;
	/** Stands beside the cards when the round is about something to look at. */
	picture?: Picture;
	look?: string;
	done: string;
}
export interface Segment {
	text: string;
	target: boolean;
	hint: string;
}
export interface MarkRound {
	kind: "mark";
	/** "cut" offers the gap behind each letter, "chat" shows messages. */
	layout: "text" | "notes" | "cut" | "chat";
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
export interface Wagon {
	id: string;
	role: Role;
	/** Spelling at the start of the sentence and further back. */
	start: string;
	mid: string;
}
export interface ShuntRound {
	kind: "shunt";
	title: string;
	prompt: string;
	wagons: Wagon[];
	order: string[];
	/** How many different Satzglieder must have led the train. */
	need: number;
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
/** Sentences, one after the other, answered by tapping the picture. */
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
/** One thing the child can set in a picture: a slider or a row of buttons. */
export interface Control {
	/** A short name; the look of the picture is "h0 m2 …". */
	id: string;
	label: string;
	/** What can be set; a long row is shown as a slider. */
	stops: string[];
	slider?: true;
}
/** A model with controls: the child sets it up for one order after the other. */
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
	| ShuntRound
	| SpotRound
	| TuneRound
	| TalkRound;

interface TaskBase {
	id: string;
	/** The last line asks. Lines above it are the text the task is about. */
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
export interface WriteTask extends TaskBase {
	kind: "write";
	/** Every spelling that is right; the first one is the model. */
	accept: string[];
}
export type PracticeTask = ChoiceTask | TapTask | OrderTask | WriteTask;

export interface Spot extends Target {
	ask: string;
	answer: string;
}
/** How the child sets the picture in motion in the first step. */
export type Explore =
	/**
	 * One button plays the picture beat by beat. With one caption more than
	 * there are calls, the first one stands there from the start.
	 */
	| { kind: "beats"; calls: string[]; captions: string[] }
	/**
	 * Trying an option shows what follows from it: look "1", "2", …
	 * Options with a place can also be tapped in the picture.
	 */
	| {
			kind: "choose";
			options: { text: string; say: string; at?: [x: number, y: number, r?: number, w?: number] }[];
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
			say?: string;
			/** What other combinations mean, by look. */
			also?: Record<string, string>;
	  };

export interface StudioLesson {
	id: string;
	picture: Picture;
	explore: Explore;
	/** The look of the picture in the last step. */
	finalLook: string;
	/** What the companion says before the child touches the picture. */
	hook: string;
	/** What the picture has shown once the child has used it. */
	found: string;
	pieces: Piece[];
	rounds: [Round, Round, Round];
	/** Tips for the quick check and the two cases. */
	tips: [string, string, string];
	/** What each wrong answer of the quick check mixes up. */
	slips: [string, string];
	/** Task 3 of the row, after the quick check and the two cases. */
	own: PracticeTask;
	/** Tasks 4 and 5: harder, voluntary and without a tip. */
	bonus: [PracticeTask, PracticeTask];
	/** Opens the story or plan again in the later steps. */
	again: string;
	/** What to do in the last step, in short, for text 1 and 2. */
	jobs: [string, string];
	/** Beginnings of sentences that help with text 1. */
	starts: string[];
	/** Headline of the article the finished lesson adds to the newspaper. */
	headline: string;
}
