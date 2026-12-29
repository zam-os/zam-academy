export type Level = 1 | 2;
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

/** Kept for compatibility with the stored lesson JSON files. */
export interface Workshop {
	kind: "timeline" | "classify";
	title: string;
	instruction: string;
	material?: string;
	materialLabel?: string;
	dataTable?: {
		title: string;
		unit: string;
		rows: Array<{ label: string; value: number }>;
		note: string;
	};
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

export interface CriteriaCatalog {
	title: string;
	steps: string[];
}

export interface SourceExcerpt {
	label: string;
	quote: string;
	attribution: string;
}

export interface Lesson {
	/** Public contract once published: every card links to this anchor. */
	id: string;
	/** The Lernbereich (stage) of the learning path, 1–7; see outline.json. */
	lb: number;
	title: string;
	/** Lehrplan label, e.g. "LB 2 · Ägypten – eine frühe Hochkultur". */
	period: string;
	intro: string;
	paragraphs: string[];
	/** Attributed translated historical source excerpt when analyzing written sources. */
	sourceExcerpt?: SourceExcerpt;
	takeaway: string;
	sourceIds: string[];
	quiz: Check;
	workshop: Workshop;
	tasks: Record<TextNumber, WrittenTask>;
	/** Legacy drawing/map ids stored in lessons-lb*.json. */
	figures: string[];
	/** Legacy optional lab id stored in lessons-lb*.json. */
	lab?: string;
	/** Optional vorgegebener knapper Kriterienkatalog for map/object/diagram/portrait analysis. */
	kriterien?: CriteriaCatalog;
	/** Grundlegende Daten und Begriffe highlighted in the lesson and reference view. */
	grundwissen?: string[];
	/** Earlier knowledge revisited inside the lesson. */
	review?: string;
}

export interface Stage {
	lb: number;
	/** Lernbereich code, e.g. "LB 1". */
	code: string;
	hours: string;
	title: string;
	shortTitle: string;
	icon: string;
}
