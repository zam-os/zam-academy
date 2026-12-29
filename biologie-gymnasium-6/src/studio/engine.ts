// The rules of the workshops, free of any page code so that tests can prove
// that every goal is reachable and none is reached at the start.
import type {
	MarkRound,
	OrderTask,
	PlaceRound,
	PracticeTask,
	Round,
	SpotRound,
} from "./types";

export const hash = (value: string): number => {
	let seed = 2166136261;
	for (const character of value)
		seed = Math.imul(seed ^ character.charCodeAt(0), 16777619) >>> 0;
	return seed;
};

export interface PlaceState {
	kind: "place";
	placed: Record<string, string>;
}
export interface MarkState {
	kind: "mark";
	marked: number[];
}
export interface SpotState {
	kind: "spot";
	/** Number of commands already answered. */
	found: number;
}
export type RoundState = PlaceState | MarkState | SpotState;
export interface Outcome<S> {
	state: S;
	ok: boolean;
	say: string;
}

export function startRound(round: Round): RoundState {
	switch (round.kind) {
		case "place":
			return { kind: "place", placed: {} };
		case "mark":
			return { kind: "mark", marked: [] };
		case "spot":
			return { kind: "spot", found: 0 };
	}
}

export function roundDone(round: Round, state: RoundState): boolean {
	if (round.kind === "place" && state.kind === "place")
		return round.cards.every((c) => !c.zone || state.placed[c.id] === c.zone);
	if (round.kind === "mark" && state.kind === "mark")
		return state.marked.length >= round.need;
	if (round.kind === "spot" && state.kind === "spot")
		return state.found >= round.calls.length;
	return false;
}

/** A card stays only where it belongs; otherwise it goes back with a hint. */
export function placeCard(
	round: PlaceRound,
	state: PlaceState,
	cardId: string,
	zoneId: string,
): Outcome<PlaceState> {
	const card = round.cards.find((c) => c.id === cardId);
	if (!card || state.placed[cardId]) return { state, ok: false, say: "" };
	// Two cards can look the same. Then either may land.
	const fits = [card, ...round.cards].find(
		(c) => c.zone === zoneId && c.text === card.text && !state.placed[c.id],
	);
	if (!fits) return { state, ok: false, say: card.hint };
	return {
		state: { kind: "place", placed: { ...state.placed, [fits.id]: zoneId } },
		ok: true,
		say: "",
	};
}

export function markSegment(
	round: MarkRound,
	state: MarkState,
	index: number,
): Outcome<MarkState> {
	const segment = round.segments[index];
	if (!segment || state.marked.includes(index))
		return { state, ok: false, say: "" };
	if (!segment.target) return { state, ok: false, say: segment.hint };
	return {
		state: { kind: "mark", marked: [...state.marked, index] },
		ok: true,
		say: segment.hint,
	};
}

export function tapTarget(
	round: SpotRound,
	state: SpotState,
	target: string,
): Outcome<SpotState> {
	const call = round.calls[state.found];
	if (!call) return { state, ok: false, say: "" };
	if (call.target !== target) return { state, ok: false, say: call.hint };
	return { state: { kind: "spot", found: state.found + 1 }, ok: true, say: "" };
}

/** Is the answer to a practice task right? */
export function solves(task: PracticeTask, answer: string | number[]): boolean {
	if (task.kind === "choice") return answer === task.answer;
	return (
		Array.isArray(answer) &&
		answer.length === task.parts.length &&
		answer.every((part, i) => part === i)
	);
}

/** The parts in a steady mixed order that is never the right one. */
export function laidOut(task: OrderTask): number[] {
	const mixed = task.parts
		.map((_, i) => i)
		.sort((a, b) => hash(task.parts[a]) - hash(task.parts[b]));
	return mixed.every((part, i) => part === i)
		? [...mixed.slice(1), mixed[0]]
		: mixed;
}

/** A stable order of the options, so the right one is not always first. */
export function optionsOf(
	id: string,
	answer: string,
	wrong: string[],
): string[] {
	const options = [answer, ...wrong];
	const offset = hash(id) % options.length;
	return [...options.slice(offset), ...options.slice(0, offset)];
}
