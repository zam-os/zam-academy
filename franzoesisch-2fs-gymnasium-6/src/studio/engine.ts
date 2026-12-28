// The rules of the workshops, free of any page code so that tests can prove
// that every goal is reachable and none is reached at the start.
import { normalise } from "../practice";
import type {
	MarkRound,
	MixerRound,
	PlaceRound,
	PracticeTask,
	Round,
	ShuntRound,
	SpotRound,
	TalkRound,
	TuneRound,
	Wagon,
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
export interface ShuntState {
	kind: "shunt";
	order: string[];
	/** Wagons that have led a departed train. */
	led: string[];
}
export interface TuneState {
	kind: "tune";
	setting: number[];
	/** Number of orders already carried out. */
	done: number;
}
export interface SpotState {
	kind: "spot";
	/** Number of commands already answered. */
	found: number;
}
export interface TalkState {
	kind: "talk";
	/** Number of answers already given. */
	said: number;
}
export type RoundState =
	| PlaceState
	| MarkState
	| MixerState
	| ShuntState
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
		case "shunt":
			return { kind: "shunt", order: [...round.order], led: [] };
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
	if (round.kind === "shunt" && state.kind === "shunt")
		return round.requiredStarts?.length
			? round.requiredStarts.every((id) => state.led.includes(id))
			: state.led.length >= round.need;
	if (round.kind === "spot" && state.kind === "spot")
		return state.found >= round.calls.length;
	if (round.kind === "tune" && state.kind === "tune")
		return state.done >= round.orders.length;
	if (round.kind === "talk" && state.kind === "talk")
		return state.said >= round.turns.length;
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

/** The child says that the model is ready for the current order. */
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

export type Signal = "go" | "core" | "inside" | "front";

/**
 * May this train leave? Subject, verb and object keep their order in French,
 * also behind "Demain". Time and place stand in front or at the end; two of
 * them in front would be heavy, so one is enough.
 */
export function signalFor(core: string[], order: string[]): Signal {
	const kept = order.filter((id) => core.includes(id));
	if (kept.some((id, i) => id !== core[i])) return "core";
	const first = order.indexOf(core[0]);
	const last = order.indexOf(core[core.length - 1]);
	if (last - first !== core.length - 1) return "inside";
	return first > 1 ? "front" : "go";
}

export function sentenceOf(wagons: Wagon[], order: string[], end = "."): string {
	const text = order
		.map((id, i) => {
			const wagon = wagons.find((w) => w.id === id);
			return i === 0 ? wagon?.start : wagon?.mid;
		})
		.join(" ")
		.replace(/’ /g, "’");
	return `${text}${end}`;
}

export function moveWagon(order: string[], id: string, to: number): string[] {
	const from = order.indexOf(id);
	if (from < 0) return order;
	const next = order.filter((w) => w !== id);
	next.splice(Math.max(0, Math.min(to, next.length)), 0, id);
	return next;
}

/** A train with a green signal leaves and is counted once per first wagon. */
export function depart(
	round: ShuntRound,
	state: ShuntState,
): Outcome<ShuntState> & { signal: Signal; fresh: boolean } {
	const signal = signalFor(round.core, state.order);
	const first = state.order[0];
	const required = round.requiredStarts;
	const wanted = !required?.length || required.includes(first);
	const fresh = signal === "go" && wanted && !state.led.includes(first);
	let say = "";
	if (signal === "go" && !wanted && required?.length) {
		const missing = required
			.filter((id) => !state.led.includes(id))
			.map((id) => round.wagons.find((w) => w.id === id)?.start)
			.filter(Boolean)
			.map((label) => `*${label}*`)
			.join(" oder ");
		say = `Guter Satz! Für das Ziel starte noch mit ${missing}.`;
	}
	return {
		signal,
		fresh,
		ok: signal === "go",
		say,
		state: fresh ? { ...state, led: [...state.led, first] } : state,
	};
}

/** Is the answer to a practice task right? */
export function solves(task: PracticeTask, answer: string | number[]): boolean {
	if (task.kind === "type")
		return (
			typeof answer === "string" &&
			task.answers.some((a) => normalise(a) === normalise(answer))
		);
	if (task.kind === "choice") return answer === task.answer;
	return (
		Array.isArray(answer) &&
		answer.length === task.answers.length &&
		task.answers.every((i) => answer.includes(i))
	);
}

/** A stable order of the options, so the right one is not always first. */
export function optionsOf(id: string, answer: string, wrong: string[]): string[] {
	const options = [answer, ...wrong];
	let seed = 2166136261;
	for (const character of id)
		seed = Math.imul(seed ^ character.charCodeAt(0), 16777619) >>> 0;
	const offset = seed % options.length;
	return [...options.slice(offset), ...options.slice(0, offset)];
}
