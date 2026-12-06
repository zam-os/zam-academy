import outline from "./outline.json";
import stage1 from "./stage-1.json";
import stage2 from "./stage-2.json";
import stage3 from "./stage-3.json";
import stage4 from "./stage-4.json";
import stage5 from "./stage-5.json";
import stage6 from "./stage-6.json";
import type { Lesson, Source, Stage } from "../types";

export const STAGES = outline.stages as Stage[];
export const SOURCES = outline.sources as Source[];
export const LESSONS = [
	...(stage1 as Lesson[]),
	...(stage2 as Lesson[]),
	...(stage3 as Lesson[]),
	...(stage4 as Lesson[]),
	...(stage5 as Lesson[]),
	...(stage6 as Lesson[]),
];

export const findLesson = (id: string): Lesson | undefined =>
	LESSONS.find((lesson) => lesson.id === id);
