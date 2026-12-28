import type { Choice, Short, StudioLesson } from "./studio/types";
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
	hue: number;
	optional?: boolean;
}
export interface Task {
	language?: "de" | "en";
	prompt: string;
	model: string;
	criteria: [string, string, string];
}
/** One labelled shape of a drawn scene, in a 620 × 340 picture. */
export interface SceneItem {
	label: string;
	shape: "block" | "round" | "person";
	x: number;
	y: number;
	w: number;
	h: number;
}
export interface Lesson {
	id: string;
	stage: string;
	title: string;
	skill: string;
	bindings: string[];
	optional?: boolean;
	paragraphs: string[];
	takeaway: string;
	material: string;
	materialLabel: string;
	materialLanguage: "de" | "en";
	sourceIds: string[];
	quiz: Choice & { explanation: string };
	practice: [Short, Short, Short];
	bonus: [Choice | Short, Choice | Short];
	studio: StudioLesson;
	tasks: Record<Level, Task>;
	listening?: boolean;
	listeningAccent?: "en-GB" | "en-US";
	speaking?: boolean;
	mapKind?: "uk" | "usa" | "town";
	graphic?: {
		title: string;
		unit: string;
		values: { label: string; value: number }[];
	};
	/** A simple drawn picture to describe prepositions and spatial relations. */
	scene?: {
		title: string;
		items: SceneItem[];
	};
}
