// All studio lessons in the order of the camp.
import type { StudioLesson } from "../types";
import { ECOSYSTEM } from "./ecosystem";
import { HUMAN } from "./human";
import { METHODS } from "./methods";
import { PLANTS } from "./plants";
import { VERTEBRATES } from "./vertebrates";

export const STUDIO: StudioLesson[] = [...METHODS, ...HUMAN, ...PLANTS, ...VERTEBRATES, ...ECOSYSTEM];
export const studioLesson = (id: string): StudioLesson => {
	const found = STUDIO.find((lesson) => lesson.id === id);
	if (!found) throw new Error(`Keine Lernwelt zu ${id}`);
	return found;
};
