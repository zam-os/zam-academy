export type Level = 1 | 2;
/** In grade 10 the Mittelschule teaches only the Mittlere-Reife-Klasse (M10). */
export type Track = "M";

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
	feedback: string;
}
export interface Task {
	prompt: string;
	model: string;
	criteria: [string, string, string];
}
export interface Diagram {
	title: string;
	steps: { label: string; detail: string }[];
}
export interface Lesson {
	id: string;
	stage: string;
	tracks: Track[];
	title: string;
	skill: string;
	bindings: string[];
	paragraphs: string[];
	material: string;
	diagram: Diagram;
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
	tasks: Record<Level, Task>;
	extension?: string;
}
