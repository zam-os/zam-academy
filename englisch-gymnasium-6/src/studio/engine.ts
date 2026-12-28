import { bare } from "./rich";
import { normalise } from "../practice";
import type { PracticeTask, StudioLesson } from "./types";

export const solves = (task: PracticeTask, answer: string) =>
	"answers" in task
		? task.answers.some((a) => normalise(bare(a)) === normalise(answer))
		: answer === task.answer;

/** Keep a stable order for retries. Seed both the rotation and the direction. */
export function mixed<T>(key: string, items: readonly T[]): T[] {
	let seed = 2166136261;
	for (const ch of key)
		seed = Math.imul(seed ^ ch.charCodeAt(0), 16777619) >>> 0;
	const start = seed % items.length;
	const result = [...items.slice(start), ...items.slice(0, start)];
	return seed & 8 ? result.reverse() : result;
}
export const optionsOf = (id: string, answer: string, wrong: string[]) =>
	mixed(id, [answer, ...wrong]);

export type RoundState = number[];
export const targets = (studio: StudioLesson, round: number): number[] =>
	round === 0 ? [0, 1, 2] : round === 1 ? studio.mark.targets : [0];
export const roundDone = (
	studio: StudioLesson,
	round: number,
	state: RoundState,
) => targets(studio, round).every((i) => state.includes(i));

/** Pairs use a card and a destination. Other rounds use a single tap. */
export function attempt(
	studio: StudioLesson,
	round: number,
	state: RoundState,
	item: number,
	zone = item,
) {
	const ok = targets(studio, round).includes(item) && item === zone;
	const next = ok && !state.includes(item) ? [...state, item] : state;
	return { ok, state: next, done: roundDone(studio, round, next) };
}
