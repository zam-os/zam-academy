export type WritingSlot = 1 | 2;
/** Alias kept for deep-link parsing of older `&level=1|2` addresses. */
export type Level = WritingSlot;

export interface Source {
	id: string;
	label: string;
	url: string;
}

export interface Check {
	question: string;
	answer: string;
	wrong: [string, string];
	explanation: string;
}

export interface Workshop {
	kind: "timeline" | "classify";
	title: string;
	instruction: string;
	categories: string[];
	entries: Array<{ text: string; target: number; feedback: string }>;
	conclusion: string;
}

export interface WrittenTask {
	prompt: string;
	hints: [string, string];
	model: string;
	criteria: [string, string, string];
}

export interface Lesson {
	/** Public contract once published: every card links to this anchor. */
	id: string;
	lb: number;
	title: string;
	period: string;
	intro: string;
	paragraphs: string[];
	takeaway: string;
	sourceIds: string[];
	quiz: Check;
	workshop: Workshop;
	tasks: Record<WritingSlot, WrittenTask>;
	figures?: string[];
	lab?: string;
	/** Earlier school knowledge this lesson repeats, e.g. "Wiederholung aus NT 5". */
	review?: string;
}

export interface Stage {
	lb: number;
	title: string;
	shortTitle: string;
	icon: string;
	/** The actual curriculum label; the visual stage number is not an LB number. */
	lehrplan: string;
}
