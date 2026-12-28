// Short builders for Grade 6 Latin lesson content.
// Cards are written in solution order; mixed() lays them out deterministically.
import type { Who } from "../people";
import type { Picture } from "../scenes/picture";
import type {
	Card,
	Chip,
	ChoiceTask,
	Control,
	MarkRound,
	MixerRound,
	Option,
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

export const c = (role: Role, text: string, label?: string): Chip => ({
	role,
	text,
	...(label ? { label } : {}),
});

const hash = (value: string): number => {
	let seed = 2166136261;
	for (const character of value)
		seed = Math.imul(seed ^ character.charCodeAt(0), 16777619) >>> 0;
	return seed;
};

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
	extra: { tail?: string; fresh?: string[]; look?: string; picture?: Picture } = {},
): PlaceRound {
	return {
		kind: "place",
		layout,
		title,
		prompt,
		zones: zones.map(([id, label, role]): Zone => ({
			id,
			label,
			role,
			...(extra.fresh?.includes(id) ? { fresh: true } : {}),
		})),
		cards: mixed(
			cards.map(([text, zone, hint], i): Card => ({ id: `c${i}`, text, zone, hint })),
		),
		...(extra.tail ? { tail: extra.tail } : {}),
		...(extra.look !== undefined ? { look: extra.look } : {}),
		...(extra.picture ? { picture: extra.picture } : {}),
		done,
	};
}

type StoneRow = [
	sense: string,
	stem: string,
	ending: string,
	reveal: string,
	role: Role,
	hint: string,
];
export const stones = (
	title: string,
	prompt: string,
	rows: StoneRow[],
	done: string,
	spare: [ending: string, hint: string][] = [],
): PlaceRound => ({
	kind: "place",
	layout: "stones",
	title,
	prompt,
	zones: rows.map(([label, stem, , reveal, role], i): Zone => ({
		id: `z${i}`,
		label,
		role,
		stem,
		reveal,
	})),
	cards: mixed([
		...rows.map(([, , ending, , , hint], i): Card => ({
			id: `c${i}`,
			text: ending,
			zone: `z${i}`,
			hint,
		})),
		...spare.map(([ending, hint], i): Card => ({
			id: `s${i}`,
			text: ending,
			zone: "",
			hint,
		})),
	]),
	done,
});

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

export const spell = (
	words: [word: string, right: string, wrong: string][],
): SegmentRow[] =>
	words.flatMap(([word, right, wrong]) => {
		const letters = [...word.matchAll(/\[([^\]]+)\]|([^[\]])/g)];
		return letters.map(([, target, letter], i): SegmentRow => {
			const text = `${target ?? letter}${i === letters.length - 1 ? " " : ""}`;
			return target ? [text, right, true] : [text, wrong];
		});
	});

type OptionRow = [text: string, hint: string, strong?: true];
const options = (rows: OptionRow[]): Option[] =>
	rows.map(([text, hint, strong]) => ({ text, hint, strong: strong === true }));
type LineRow = [before: string, options: OptionRow[], after?: string];
export const mixer = (
	title: string,
	prompt: string,
	looks: [string, string, string, string] | null,
	lines: LineRow[],
	done: string,
): MixerRound => ({
	kind: "mixer",
	...(looks ? { looks } : {}),
	title,
	prompt,
	lines: lines.map(([before, rows, after = ""]) => ({
		before,
		after,
		options: options(rows),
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
	extra: { look?: string; picture?: Picture } = {},
): TalkRound => ({
	kind: "talk",
	title,
	prompt,
	partner,
	you,
	turns: turns.map(([says, rows]) => ({ says, options: options(rows) })),
	last,
	...(extra.look !== undefined ? { look: extra.look } : {}),
	...(extra.picture ? { picture: extra.picture } : {}),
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
export const reqChoice = (
	id: string,
	question: string,
	answer: string,
	wrong: WrongRow[],
	explain: string,
	tip: string,
): ChoiceTask => ({
	kind: "choice",
	id,
	question,
	answer,
	wrong: wrong.map(([w]) => w),
	hints: wrong.map(([, h]) => h),
	explain,
	tip,
});

export const reqType = (
	id: string,
	question: string,
	answers: string[],
	explain: string,
	tip: string,
	freeOrder?: true,
): TypeTask => ({
	kind: "type",
	id,
	question,
	answers,
	...(freeOrder ? { freeOrder } : {}),
	explain,
	tip,
});

export const bonusChoice = (
	id: string,
	question: string,
	answer: string,
	wrong: WrongRow[],
	explain: string,
): ChoiceTask => ({
	kind: "choice",
	id,
	question,
	answer,
	wrong: wrong.map(([w]) => w),
	hints: wrong.map(([, h]) => h),
	explain,
});

export const bonusTap = (
	id: string,
	question: string,
	segments: string[],
	answers: number[],
	explain: string,
	help: string,
): TapTask => ({
	kind: "tap",
	id,
	question,
	segments,
	answers,
	explain,
	help,
});

export const bonusType = (
	id: string,
	question: string,
	answers: string[],
	explain: string,
	help: string,
	freeOrder?: true,
): TypeTask => ({
	kind: "type",
	id,
	question,
	answers,
	...(freeOrder ? { freeOrder } : {}),
	explain,
	help,
});
