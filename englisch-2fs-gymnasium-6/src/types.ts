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
	kind:
		| "dialogue"
		| "number"
		| "clock"
		| "pairs"
		| "family"
		| "transform"
		| "room"
		| "distance"
		| "quantities"
		| "blocks"
		| "timeline"
		| "frequency"
		| "signs"
		| "schedule"
		| "shop"
		| "outfit"
		| "calendar"
		| "map-uk"
		| "map-london"
		| "map-us"
		| "map-cities"
		| "citycountry"
		| "moods"
		| "layout"
		| "sound"
		| "rhyme";
}
