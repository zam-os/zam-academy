export const STEPS = [
	{ id: "discover", label: "Entdecken" },
	{ id: "understand", label: "Verstehen" },
	{ id: "workshop", label: "Werkstatt" },
	{ id: "practice", label: "Üben" },
	{ id: "show", label: "Zeigen" },
] as const;
export type StepId = (typeof STEPS)[number]["id"];

// Running text is German with English examples between asterisks.
// Answer choices are English unless prefixed with ~.
export interface Choice {
	explanation?: string;
	excerpt?: string;
	question: string;
	answer: string;
	wrong: [string, string];
	tip: string;
}
export interface Short {
	/** A contracted question tag cannot expand in place before the subject. */
	shortFormOnly?: boolean;
	excerpt?: string;
	question: string;
	answers: string[];
	tip: string;
}
export type PracticeTask = (Choice | Short) & { id: string };
export interface Frame {
	icon: string;
	term: string;
	label: string;
	text: string;
}
export interface StudioLesson {
	topic: string;
	find: { prompt: string; icon: string };
	frames: [Frame, Frame, Frame];
	mark: { prompt: string; segments: string[]; targets: number[]; hint: string };
	talk: Choice;
}
