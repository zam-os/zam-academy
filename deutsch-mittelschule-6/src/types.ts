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
export interface Stage {
	id: string;
	title: string;
	subtitle: string;
	icon: string;
}
export interface Case {
	prompt: string;
	options: string[];
	answer: string;
	/** The right answer of the case that stood here before version 0.1. */
	former?: string;
	feedback: string;
}
export interface Task {
	prompt: string;
	model: string;
	criteria: [string, string, string];
}
export interface Lesson {
	id: string;
	stage: string;
	title: string;
	skill: string;
	bindings: string[];
	paragraphs: string[];
	material: string;
	materialLabel: string;
	sourceIds: string[];
	quiz: {
		question: string;
		answer: string;
		wrong: [string, string];
		explanation: string;
	};
	takeaway: string;
	lehrplan: string;
	cases: Case[];
	tasks: Record<TextNumber, Task>;
	extension?: string;
}
