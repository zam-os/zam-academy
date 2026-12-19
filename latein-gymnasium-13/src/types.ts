export type Level = 1 | 2;

export type StageIconId =
	| "politik"
	| "mythos"
	| "denken"
	| "woerter"
	| "satz"
	| "methode";

export type ArtId = "raffael-athen";

export type Track = "gA" | "eA";

export interface Source {
	id: string;
	label: string;
	url: string;
}

export interface Stage {
	id: string;
	title: string;
	subtitle: string;
	iconId: StageIconId;
	hue: number;
}

export type DiagramKind =
	| "sequence"
	| "flow"
	| "comparison"
	| "timeline"
	| "map"
	| "meter"
	| "syntax";

/** A schematic map names its water, its land region and the shape it draws. */
export interface Geography {
	shape: "italia" | "mittelmeer" | "griechenland";
	water: string;
	region: string;
}

export interface DiagramNode {
	id: string;
	label: string;
	badge: string;
	detail: string;
	latin?: string;
}

export interface LessonDiagram {
	kind: DiagramKind;
	title: string;
	caption: string;
	parts: [DiagramNode, DiagramNode, DiagramNode];
	geography?: Geography;
}

export interface Practice {
	prompt: string;
	answers: string[];
	hint: string;
	feedback: string;
}

export interface Task {
	language?: "de" | "la";
	prompt: string;
	model: string;
	criteria: [string, string, string];
}

export interface WorkshopGoal {
	label: string;
	before: string;
	after: string;
	options: [string, string];
	answer: string;
	explanation: string;
}

export interface Workshop {
	goals: [WorkshopGoal, WorkshopGoal, WorkshopGoal];
}

export interface Lesson {
	id: string;
	stage: string;
	title: string;
	skill: string;
	bindings: string[];
	elevated?: true;
	paragraphs: string[];
	material: string;
	translation: string;
	materialLabel: string;
	materialLanguage: "de" | "la";
	art?: ArtId;
	relatedText?: { label: string; language: "la" | "en" | "de"; text: string };
	sourceIds: string[];
	diagram: LessonDiagram;
	quiz: {
		optionLanguage: "de" | "la";
		question: string;
		answer: string;
		wrong: [string, string];
		hint: string;
		explanation: string;
	};
	takeaway: string;
	workedExample: string;
	practice: Practice[];
	tasks: Record<Level, Task>;
	workshop: Workshop;
}
