// Short spellings for lesson content. Cards are written in the order of the
// solution; mixed() lays them out differently, the same way every time.
import { hash } from "../engine";
import type { Who } from "../people";
import { held } from "../rich";
import type { Picture } from "../scenes/picture";
import type {
	Card,
	Chip,
	ChoiceTask,
	Control,
	MarkRound,
	Option,
	OrderTask,
	PlaceRound,
	Role,
	Segment,
	SpotRound,
	TalkRound,
	TapTask,
	TuneRound,
	TypeTask,
	Zone,
} from "../types";

export const c = (role: Role, label: string, text?: string): Chip =>
	text === undefined ? { role, text: label } : { role, label, text };

/** A steady shuffle that never leaves the cards in the order of the solution. */
export function mixed(cards: Card[]): Card[] {
	const order = [...cards].sort((a, b) => hash(a.text + a.id) - hash(b.text + b.id));
	const same = order.every((card, i) => card === cards[i]);
	return same ? [...order.slice(1), order[0]] : order;
}

type ZoneRow = [id: string, label: string, role: Role];
type CardRow = [text: string, zone: string, hint: string];
export function place(
	layout: PlaceRound["layout"],
	title: string,
	prompt: string,
	zones: ZoneRow[],
	cards: CardRow[],
	done: string,
	picture?: Picture,
	look = "0",
): PlaceRound {
	return {
		kind: "place",
		layout,
		title,
		prompt,
		...(picture ? { picture, look } : {}),
		zones: zones.map(([id, label, role]): Zone => ({ id, label, role })),
		cards: mixed(
			cards.map(([text, zone, hint], i): Card => ({ id: `c${i}`, text, zone, hint })),
		),
		done,
	};
}

type SegmentRow = [text: string, hint: string, target?: true];
export const mark = (
	layout: MarkRound["layout"],
	title: string,
	prompt: string,
	rows: SegmentRow[],
	done: string,
	picture?: Picture,
	look = "0",
	need = rows.filter((r) => r[2]).length,
): MarkRound => ({
	kind: "mark",
	layout,
	title,
	prompt,
	...(picture ? { picture, look } : {}),
	need,
	segments: rows.map(([text, hint, target]): Segment => ({
		text,
		target: target === true,
		hint,
	})),
	done,
});

type OptionRow = [text: string, hint: string, strong?: true];
const YES = ["Genau, das passt!", "Ja, so stimmt es!", "Richtig, weiter so!"];
/** A right option needs no words of its own; it is simply confirmed. */
const options = (rows: OptionRow[]): Option[] =>
	rows.map(([text, hint, strong], i) => ({
		text,
		hint: strong ? hint || YES[i % 3] : hint,
		strong: strong === true,
	}));

type TargetRow = [id: string, x: number, y: number, label: string, r?: number, w?: number];
type CallRow = [text: string, target: string, hint: string];
export const spot = (
	title: string,
	prompt: string,
	look: string,
	targets: TargetRow[],
	calls: CallRow[],
	done: string,
	picture?: Picture,
): SpotRound => ({
	kind: "spot",
	title,
	prompt,
	look,
	...(picture ? { picture } : {}),
	targets: targets.map(([id, x, y, label, r, w]) => ({
		id,
		x,
		y,
		label,
		...(r ? { r } : {}),
		...(w ? { w } : {}),
	})),
	calls: calls.map(([text, target, hint]) => ({ text, target, hint })),
	done,
});

type TurnRow = [says: string, options: OptionRow[]];
export const talk = (
	title: string,
	prompt: string,
	partner: Who,
	you: Who,
	turns: TurnRow[],
	last: string,
	done: string,
): TalkRound => ({
	kind: "talk",
	title,
	prompt,
	partner,
	you,
	turns: turns.map(([says, rows]) => ({ says, options: options(rows) })),
	last,
	done,
});

type OrderRow = [
	text: string,
	fits: (setting: number[]) => boolean,
	hint: string,
];
export const tune = (
	title: string,
	prompt: string,
	controls: Control[],
	start: number[],
	read: (setting: number[]) => string,
	orders: OrderRow[],
	done: string,
	extra: Pick<TuneRound, "look" | "picture"> = {},
): TuneRound => ({
	...extra,
	kind: "tune",
	title,
	prompt,
	controls,
	start,
	read,
	orders: orders.map(([text, fits, hint]) => ({ text, fits, hint })),
	done,
});

type WrongRow = [text: string, hint: string];
export const choice = (
	id: string,
	question: string,
	answer: string,
	wrong: WrongRow[],
	explain: string,
	tip: string,
	picture?: Picture,
	look = "0",
): ChoiceTask => ({
	kind: "choice",
	id,
	question: held(question),
	answer: held(answer),
	wrong: wrong.map(([text]) => held(text)),
	hints: wrong.map(([, hint]) => held(hint)),
	explain: held(explain),
	tip: held(tip),
	...(picture ? { picture, look } : {}),
});
export const tap = (
	id: string,
	question: string,
	segments: string[],
	answers: number[],
	explain: string,
	tip: string,
	picture?: Picture,
	look = "0",
): TapTask => ({
	kind: "tap",
	id,
	question: held(question),
	segments: segments.map(held),
	answers,
	explain: held(explain),
	tip: held(tip),
	...(picture ? { picture, look } : {}),
});
/** Parts to put in order, written here in the right one. */
export const order = (
	id: string,
	question: string,
	parts: string[],
	explain: string,
	tip: string,
	picture?: Picture,
	look = "0",
): OrderTask => ({
	kind: "order",
	id,
	question: held(question),
	parts: parts.map(held),
	explain: held(explain),
	tip: held(tip),
	...(picture ? { picture, look } : {}),
});
export const type = (
	id: string,
	question: string,
	answers: string[],
	explain: string,
	tip: string,
	placeholder?: string,
	picture?: Picture,
	look = "0",
): TypeTask => ({
	kind: "type",
	id,
	question: held(question),
	answers,
	explain: held(explain),
	tip: held(tip),
	...(placeholder ? { placeholder } : {}),
	...(picture ? { picture, look } : {}),
});
