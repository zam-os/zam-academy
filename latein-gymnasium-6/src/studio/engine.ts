// Workshop and practice rules, free of any page code so tests can prove every
// goal is reachable, none is reached at the start, and every typed answer works
// without mandatory macrons (and with free Latin word order where marked).
import { normalise } from "../practice";
import type {
	MarkRound,
	MixerRound,
	PlaceRound,
	PracticeTask,
	Round,
	SpotRound,
	TalkRound,
	TuneRound,
} from "./types";

export interface PlaceState {
	kind: "place";
	placed: Record<string, string>;
}
export interface MarkState {
	kind: "mark";
	marked: number[];
}
export interface MixerState {
	kind: "mixer";
	chosen: (number | null)[];
}
export interface TuneState {
	kind: "tune";
	setting: number[];
	done: number;
}
export interface SpotState {
	kind: "spot";
	found: number;
}
export interface TalkState {
	kind: "talk";
	said: number;
}
export type RoundState =
	| PlaceState
	| MarkState
	| MixerState
	| SpotState
	| TuneState
	| TalkState;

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
		case "mixer":
			return { kind: "mixer", chosen: round.lines.map(() => null) };
		case "tune":
			return { kind: "tune", setting: [...round.start], done: 0 };
		case "spot":
			return { kind: "spot", found: 0 };
		case "talk":
			return { kind: "talk", said: 0 };
	}
}

export function roundDone(round: Round, state: RoundState): boolean {
	if (round.kind === "place" && state.kind === "place")
		return round.cards.every((c) => !c.zone || state.placed[c.id] === c.zone);
	if (round.kind === "mark" && state.kind === "mark")
		return state.marked.length >= round.need;
	if (round.kind === "mixer" && state.kind === "mixer")
		return round.lines.every((line, i) => {
			const pick = state.chosen[i];
			return pick !== null && line.options[pick]?.strong === true;
		});
	if (round.kind === "spot" && state.kind === "spot")
		return state.found >= round.calls.length;
	if (round.kind === "tune" && state.kind === "tune")
		return state.done >= round.orders.length;
	if (round.kind === "talk" && state.kind === "talk")
		return state.said >= round.turns.length;
	return false;
}

export function placeCard(
	round: PlaceRound,
	state: PlaceState,
	cardId: string,
	zoneId: string,
): Outcome<PlaceState> {
	const card = round.cards.find((c) => c.id === cardId);
	if (!card || state.placed[cardId]) return { state, ok: false, say: "" };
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

export function chooseOption(
	round: MixerRound,
	state: MixerState,
	line: number,
	option: number,
): Outcome<MixerState> {
	const picked = round.lines[line]?.options[option];
	if (!picked) return { state, ok: false, say: "" };
	const chosen = state.chosen.map((c, i) => (i === line ? option : c));
	return {
		state: { kind: "mixer", chosen },
		ok: picked.strong,
		say: picked.hint,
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

export function turnControl(
	round: TuneRound,
	state: TuneState,
	control: number,
	stop: number,
): TuneState {
	if (!round.controls[control]?.stops[stop]) return state;
	return {
		...state,
		setting: state.setting.map((s, i) => (i === control ? stop : s)),
	};
}

export function checkOrder(
	round: TuneRound,
	state: TuneState,
): Outcome<TuneState> {
	const order = round.orders[state.done];
	if (!order) return { state, ok: false, say: "" };
	if (!order.fits(state.setting)) return { state, ok: false, say: order.hint };
	return { state: { ...state, done: state.done + 1 }, ok: true, say: "" };
}

export function answerTalk(
	round: TalkRound,
	state: TalkState,
	option: number,
): Outcome<TalkState> {
	const picked = round.turns[state.said]?.options[option];
	if (!picked) return { state, ok: false, say: "" };
	return {
		state: picked.strong ? { kind: "talk", said: state.said + 1 } : state,
		ok: picked.strong,
		say: picked.hint,
	};
}

const wordBag = (value: string): string =>
	normalise(value)
		.replace(/[,;:]/g, "")
		.split(/\s+/)
		.filter(Boolean)
		.sort()
		.join(" ");

/** Is the answer to a practice task right? Macrons are never mandatory. */
export function solves(task: PracticeTask, answer: string | number[]): boolean {
	if (task.kind === "type") {
		if (typeof answer !== "string") return false;
		const given = normalise(answer);
		if (task.answers.some((a) => normalise(a) === given)) return true;
		if (task.freeOrder) {
			const bag = wordBag(answer);
			return bag.length > 0 && task.answers.some((a) => wordBag(a) === bag);
		}
		return false;
	}
	if (task.kind === "choice") return answer === task.answer;
	return (
		Array.isArray(answer) &&
		answer.length === task.answers.length &&
		task.answers.every((i) => answer.includes(i))
	);
}

/** Stable answer order so the right option is mixed across tasks. */
export function optionsOf(
	id: string,
	answer: string,
	wrong: string[],
): string[] {
	const options = [answer, ...wrong];
	let seed = 2166136261;
	for (const character of id)
		seed = Math.imul(seed ^ character.charCodeAt(0), 16777619) >>> 0;
	const offset = seed % options.length;
	return [...options.slice(offset), ...options.slice(0, offset)];
}
