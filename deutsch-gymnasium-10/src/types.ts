export type Level = 1 | 2;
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
export interface ModelBlock {
	text: string;
	label: string;
	tone: string;
}
/** A scaled bar chart; `emphasis[i]` lists the bars that step i highlights. */
export interface ChartData {
	unit: string;
	max: number;
	ticks: number[];
	bars: { label: string; value: number }[];
	emphasis: [number[], number[], number[]];
}
/** One storyboard frame; step i highlights frame i. */
export interface FrameData {
	label: string;
	shot: "totale" | "halbnah" | "nah" | "gross" | "detail";
	/** Small figures in a long shot (default 1). */
	figures?: 0 | 1 | 2;
	/** Object shown in a detail shot; without it a neutral object. */
	motif?: "brief" | "blatt";
}
/** Figures and their relations; step i highlights relation i. */
export interface ConstellationData {
	figures: string[];
	relations: { from: number; to: number; label: string }[];
}
/** Stations of a plot or a process; step i highlights `active[i]`. */
export interface TimelineData {
	points: string[];
	active: [number, number, number];
}
export interface Lesson {
	id: string;
	stage: string;
	title: string;
	skill: string;
	bindings: string[];
	tracks?: string[];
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
	tasks: Record<Level, Task>;
	visual: {
		kind:
			| "comparison"
			| "sentence"
			| "chart"
			| "storyboard"
			| "constellation"
			| "timeline"
			| "outline";
		title: string;
		steps: {
			label: string;
			text: string;
			detail: string;
			blocks: ModelBlock[];
		}[];
		initial: { blocks: ModelBlock[] };
		chart?: ChartData;
		frames?: FrameData[];
		constellation?: ConstellationData;
		timeline?: TimelineData;
	};
	extension?: string;
}
