/**
 * The writing tasks of a lesson. Text 1 belongs to the lesson, text 2 is a
 * second, voluntary one. They were the texts of the former levels 1 and 2.
 */
export type TextNumber = 1 | 2;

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

export interface WrittenTask {
	prompt: string;
	hints: [string, string];
	model: string;
	criteria: [string, string, string];
}

/** The text of a lesson; its pictures and tasks are in src/studio/content. */
export interface Lesson {
	/** Public contract once published: every card links to this anchor. */
	id: string;
	lb: number;
	title: string;
	period: string;
	intro: string;
	/** The whole explanation, opened again beneath the later steps. */
	paragraphs: string[];
	takeaway: string;
	sourceIds: string[];
	quiz: Check;
	tasks: Record<TextNumber, WrittenTask>;
	/** Earlier school knowledge this lesson repeats, e.g. "Wiederholung aus HSU 3/4". */
	review?: string;
}

export interface Stage {
	lb: number;
	/** Teilbereich of the Fachlehrplan Natur und Technik 5, e.g. "2.3". */
	code: string;
	title: string;
	shortTitle: string;
}
