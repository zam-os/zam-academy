// Short spellings for lesson content. Cards are written in the order of the
// solution; mixed() lays them out differently, the same way every time.
import { hash } from "../engine";
import type { Who } from "../people";
import type { Picture } from "../scenes/picture";
import type {
	Card,
	Chip,
	ChoiceTask,
	Control,
	MarkRound,
	MixerRound,
	OrderTask,
	PlaceRound,
	Role,
	Segment,
	ShuntRound,
	SpotRound,
	TalkRound,
	TapTask,
	TuneRound,
	WriteTask,
	Zone,
} from "../types";

export const c = (role: Role, text: string, label?: string): Chip => ({
	role,
	text,
	...(label ? { label } : {}),
});

/** A steady shuffle that never leaves the cards in the order of the solution. */
export function mixed(cards: Card[]): Card[] {
	const order = [...cards].sort((a, b) => hash(a.text + a.id) - hash(b.text + b.id));
	const same = order.every((card, i) => card === cards[i]);
	return same ? [...order.slice(1), order[0]] : order;
}

type ZoneRow = [id: string, label: string, role: Role, reveal?: string];
type CardRow = [text: string, zone: string, hint: string];
export function place(
	layout: PlaceRound["layout"],
	title: string,
	prompt: string,
	zones: ZoneRow[],
	cards: CardRow[],
	done: string,
	extra: Pick<PlaceRound, "replaces" | "tail" | "picture" | "look"> & {
		fresh?: string[];
	} = {},
): PlaceRound {
	return {
		kind: "place",
		layout,
		title,
		prompt,
		zones: zones.map(([id, label, role, reveal]): Zone => ({
			id,
			label,
			role,
			...(reveal ? { reveal } : {}),
			...(extra.fresh?.includes(id) ? { fresh: true } : {}),
		})),
		cards: mixed(
			cards.map(([text, zone, hint], i): Card => ({ id: `c${i}`, text, zone, hint })),
		),
		...(extra.replaces ? { replaces: true } : {}),
		...(extra.tail ? { tail: extra.tail } : {}),
		...(extra.picture ? { picture: extra.picture } : {}),
		...(extra.look ? { look: extra.look } : {}),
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
	need = rows.filter((r) => r[2]).length,
): MarkRound => ({
	kind: "mark",
	layout,
	title,
	prompt,
	need,
	segments: rows.map(([text, hint, target]): Segment => ({
		text,
		target: target === true,
		hint,
	})),
	done,
});

/** "Kat-ze": each letter becomes a segment, the hyphen marks the right gap. */
export function cuts(words: [word: string, right: string, wrong: string][]): SegmentRow[] {
	return words.flatMap(([word, right, wrong]) => {
		const parts = [...word];
		return parts.flatMap((letter, i): SegmentRow[] => {
			if (letter === "-") return [];
			if (i === parts.length - 1)
				return [[`${letter} `, "Hier ist das Wort zu Ende."]];
			return parts[i + 1] === "-" ? [[letter, right, true]] : [[letter, wrong]];
		});
	});
}

type OptionRow = [text: string, hint: string, strong?: true];
type LineRow = [before: string, options: OptionRow[], after?: string];
export const mixer = (
	title: string,
	prompt: string,
	looks: [string, string, string, string] | null,
	lines: LineRow[],
	done: string,
	picture?: Picture,
): MixerRound => ({
	kind: "mixer",
	...(looks ? { looks } : {}),
	...(picture ? { picture } : {}),
	title,
	prompt,
	lines: lines.map(([before, options, after = ""]) => ({
		before,
		after,
		options: options.map(([text, hint, strong]) => ({
			text,
			hint,
			strong: strong === true,
		})),
	})),
	done,
});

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
	turns: turns.map(([says, rows]) => ({ says, options: rows.map(([text, hint, strong]) => ({ text, hint, strong: strong === true })) })),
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

type WagonRow = [id: string, role: Role, text: string, start?: string];
export const shunt = (
	title: string,
	prompt: string,
	wagons: WagonRow[],
	order: string[],
	need: number,
	done: string,
): ShuntRound => ({
	kind: "shunt",
	title,
	prompt,
	wagons: wagons.map(([id, role, mid, start = mid]) => ({ id, role, start, mid })),
	order,
	need,
	done,
});

export const choice = (
	id: string,
	question: string,
	answer: string,
	wrong: string[],
	explain: string,
	tip: string,
): ChoiceTask => ({ kind: "choice", id, question, answer, wrong, explain, tip });
export const tap = (
	id: string,
	question: string,
	segments: string[],
	answers: number[],
	explain: string,
	tip: string,
): TapTask => ({ kind: "tap", id, question, segments, answers, explain, tip });
export const order = (
	id: string,
	question: string,
	parts: string[],
	explain: string,
	tip: string,
): OrderTask => ({ kind: "order", id, question, parts, explain, tip });
export const write = (
	id: string,
	question: string,
	accept: string[],
	explain: string,
	tip: string,
): WriteTask => ({ kind: "write", id, question, accept, explain, tip });
