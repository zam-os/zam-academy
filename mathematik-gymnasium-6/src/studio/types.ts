import type { LabValues, ReadoutValues } from "../model/types";
import type { Picture } from "./scenes/picture";

export interface Piece {
	title: string;
	text: string;
	look: string;
}
export interface Explore {
	calls: [string, string];
	captions: [string, string, string];
}

/** An order for the workshop. Its text and check are the lesson's lab goal. */
export interface Order {
	/** Said when the model does not fit yet. */
	hint: string;
	/** Said when it does: what the setting shows. */
	done: string;
}
export interface StudioLesson {
	id: string;
	picture: Picture;
	explore: Explore;
	/** The look of the picture once everything has been seen. */
	finalLook: string;
	/** What the companion says before the child touches the picture. */
	hook: string;
	/** What the picture has shown once the child has used it. */
	found: string;
	pieces: Piece[];
	/** One line below the model that follows the setting. */
	read: (values: LabValues, readouts: ReadoutValues) => string;
	/** In the order of the lab goals. */
	orders: [Order, Order, Order];
	/** Help for the quick check. */
	tip: string;
	/** What each wrong answer of the quick check mixes up. */
	slips: [string, string];
	/** What to build and explain in the last step. */
	job: string;
	/** The beginning of a sentence that helps to start writing. */
	start: string;
	/** One possible text, for comparing. */
	sample: string;
	/** What a good text says; the child ticks it off. */
	points: [string, string];
	/** The setting on the page of the folder until the child has made its own. */
	plan: LabValues;
	/** The topic in a few words, for the list of lessons. */
	topic: string;
	/** The line under the drawing on the page of the folder. */
	note: string;
}

export const STEPS = [
	{ id: "discover", label: "Entdecken" },
	{ id: "understand", label: "Verstehen" },
	{ id: "workshop", label: "Werkstatt" },
	{ id: "practice", label: "Üben" },
	{ id: "show", label: "Zeigen" },
] as const;
export type StepId = (typeof STEPS)[number]["id"];
