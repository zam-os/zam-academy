// The rules of the workshops, free of any page code so that tests can prove
// that every goal is reachable and none is reached at the start.
import type {
	MarkRound,
	MixerRound,
	OrderTask,
	PlaceRound,
	PracticeTask,
	Round,
	ShuntRound,
	SpotRound,
	TalkRound,
	TuneRound,
	Wagon,
	WriteTask,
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
export interface MixerState {
	kind: "mixer";
	chosen: (number | null)[];
}
export interface ShuntState {
	kind: "shunt";
	order: string[];
	/** Satzglieder that have led a departed train. */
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
	/** Number of questions already answered. */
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
		return state.led.length >= round.need;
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
	// Two cards can look the same, such as two commas. Then either may land.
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

export type Signal = "go" | "question" | "odd" | "stuck";

/**
 * May this train leave? In a German statement the finite verb is second.
 * Behind it the subject comes first unless it already leads. The time stands
 * before the manner and never closes the sentence; the definite object may
 * stand anywhere among them. Other orders with the verb in second place are
 * not called wrong, only unusual ("odd"). A train with other wagons needs
 * its own look at this rule: `tests/studio.test.ts` lists every sentence.
 */
export function signalFor(wagons: Wagon[], order: string[]): Signal {
	const roles = order.map((id) => wagons.find((w) => w.id === id)?.role);
	const verb = roles.indexOf("verb");
	const subject = roles.indexOf("subject");
	const time = roles.indexOf("time");
	const manner = roles.indexOf("middle");
	const natural =
		time <= 0 || (time < roles.length - 1 && (manner === 0 || time < manner));
	if (verb === 0) return subject === 1 && natural ? "question" : "stuck";
	if (verb !== 1) return "stuck";
	return (subject === 0 || subject === 2) && natural ? "go" : "odd";
}

export function sentenceOf(wagons: Wagon[], order: string[], end = "."): string {
	return `${order
		.map((id, i) => {
			const wagon = wagons.find((w) => w.id === id);
			return i === 0 ? wagon?.start : wagon?.mid;
		})
		.join(" ")}${end}`;
}

export function moveWagon(order: string[], id: string, to: number): string[] {
	const from = order.indexOf(id);
	if (from < 0) return order;
	const next = order.filter((w) => w !== id);
	next.splice(Math.max(0, Math.min(to, next.length)), 0, id);
	return next;
}

/** Press "Abfahrt": a train with a green signal leaves and is counted once. */
export function depart(
	round: ShuntRound,
	state: ShuntState,
): Outcome<ShuntState> & { signal: Signal; fresh: boolean } {
	const signal = signalFor(round.wagons, state.order);
	const first = state.order[0];
	const fresh = signal === "go" && !state.led.includes(first);
	return {
		signal,
		fresh,
		ok: signal === "go",
		say: "",
		state: fresh ? { ...state, led: [...state.led, first] } : state,
	};
}

/** Is the answer to a practice task right? */
export function solves(task: PracticeTask, answer: string | number[]): boolean {
	if (task.kind === "choice") return answer === task.answer;
	if (task.kind === "write")
		return (
			typeof answer === "string" &&
			task.accept.some((right) => tidy(right) === tidy(answer))
		);
	if (!Array.isArray(answer)) return false;
	if (task.kind === "order")
		return (
			answer.length === task.parts.length && answer.every((part, i) => part === i)
		);
	return (
		answer.length === task.answers.length &&
		task.answers.every((i) => answer.includes(i))
	);
}
/**
 * Spaces, the kind of hyphen, a missing full stop and quotation marks copied
 * from the task are no mistakes.
 */
const tidy = (text: string): string =>
	text
		.normalize("NFC")
		.replace(/[\u2010\u2011\u2013]/g, "-")
		.replace(/[„“”"»«]/g, "")
		.replace(/\s*,\s*/g, ", ")
		.replace(/\s+/g, " ")
		.trim()
		.replace(/\s*[.!]$/, "");
/** What to look at when only the capitals or the signs are wrong. */
export function nearly(task: WriteTask, answer: string): string {
	const typed = tidy(answer);
	// Copying the faulty sentence from the task is not nearly right.
	if (!typed || tidy(task.question).includes(typed)) return "";
	const same = (alike: (text: string) => string) =>
		task.accept.some((right) => alike(tidy(right)) === alike(typed));
	if (same((text) => text.toLowerCase()))
		return "Fast richtig! Prüfe große und kleine Buchstaben.";
	if (same((text) => text.replace(/[^\p{L}\p{N} ]/gu, "")))
		return "Fast richtig! Prüfe die Zeichen.";
	return "";
}
/** The parts in a steady mixed order that is never the right one. */
export function laidOut(task: OrderTask): number[] {
	const order = task.parts
		.map((_, i) => i)
		.sort((a, b) => hash(task.parts[a]) - hash(task.parts[b]));
	return order.every((part, i) => part === i)
		? [...order.slice(1), order[0]]
		: order;
}

/** A stable order of the options, so the right one is not always first. */
export function optionsOf(id: string, answer: string, wrong: string[]): string[] {
	const options = [answer, ...wrong];
	const offset = hash(id) % options.length;
	return [...options.slice(offset), ...options.slice(0, offset)];
}
