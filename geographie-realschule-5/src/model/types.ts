export type WritingSlot = 1 | 2;

/** The three parts of the shared research worksheet in Lernbereich 7. */
export type ProjectStep = "question" | "evidence" | "judgment";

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
	tasks: Record<WritingSlot, WrittenTask>;
	/** This lesson works on one part of the research worksheet. */
	projectStep?: ProjectStep;
}

export interface Stage {
	lb: number;
	title: string;
	shortTitle: string;
	/** Hours the curriculum plans for this Lernbereich. */
	hours: number;
}
