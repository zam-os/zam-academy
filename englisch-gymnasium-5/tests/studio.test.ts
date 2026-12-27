import { describe, expect, it, vi } from "vitest";
import { findLesson, LESSONS, STAGES } from "../src/curriculum";
import {
	completion,
	freshProgress,
	isComplete,
	loadProgress,
	type Progress,
	parseProgress,
	recordGoal,
	recordTask,
	STORAGE_KEY,
	saveProgress,
	setPartnerListening,
	writingKey,
} from "../src/storage/progress";
import { STUDIO, studioLesson } from "../src/studio/content";
import {
	answerTalk,
	checkOrder,
	chooseOption,
	depart,
	markSegment,
	moveWagon,
	optionsOf,
	placeCard,
	type RoundState,
	roundDone,
	sentenceOf,
	signalFor,
	solves,
	startRound,
	tapTarget,
} from "../src/studio/engine";
import { type JourneyState, journeyHtml } from "../src/studio/journey";
import { postcard } from "../src/studio/postcard";
import { CAPITALS, EAST_SPOTS, REGIONS } from "../src/studio/scenes/london";
import { CITY, type Nation, NATION_COLOURS } from "../src/studio/scenes/map";
import { type Picture, pictureHtml } from "../src/studio/scenes/picture";
import { endingOf, ORDINALS } from "../src/studio/scenes/york";
import {
	bonusPages,
	bonusTasks,
	isBonus,
	LEGACY_LEVEL2_IDS,
	practiceTasks,
	requiredPages,
	requiredTasks,
	solvedKey,
	starsOf,
} from "../src/studio/stars";
import { STOPS } from "../src/studio/stops";
import type {
	Control,
	Explore,
	Round,
	ShuntRound,
	TuneRound,
	Wagon,
} from "../src/studio/types";
import type { Lesson } from "../src/types";

const lessonOf = (id: string): Lesson => {
	const lesson = findLesson(id);
	if (!lesson) throw new Error(`Missing lesson ${id}`);
	return lesson;
};
const rounds = STUDIO.flatMap((s) =>
	s.rounds.map((round, i) => ({ name: `${s.id} ${i + 1}`, round })),
);

const allOrders = (ids: string[]): string[][] =>
	ids.length < 2
		? [ids]
		: ids.flatMap((id) =>
				allOrders(ids.filter((other) => other !== id)).map((rest) => [
					id,
					...rest,
				]),
			);
/** One order with a green signal for every wagon that may lead the train. */
const departures = (round: ShuntRound): string[][] => {
	const green = allOrders(round.wagons.map((w) => w.id)).filter(
		(order) => signalFor(round.wagons, order) === "go",
	);
	return [...new Map(green.map((order) => [order[0], order])).values()];
};
/** Every combination of the stops of some controls. */
const settings = (controls: Control[]): number[][] =>
	controls.reduce<number[][]>(
		(all, control) =>
			all.flatMap((start) => control.stops.map((_, i) => [...start, i])),
		[[]],
	);
const lookOf = (
	way: { controls: Control[]; look?: (setting: number[]) => string },
	setting: number[],
): string =>
	way.look?.(setting) ??
	way.controls.map((control, i) => `${control.id}${setting[i]}`).join(" ");

/** Plays a round with right moves only, as a witness that its goal exists. */
function play(round: Round): RoundState[] {
	const states: RoundState[] = [startRound(round)];
	const last = () => states[states.length - 1];
	if (round.kind === "place")
		for (const card of round.cards.filter((c) => c.zone)) {
			const state = last();
			if (state.kind !== "place") throw new Error("state");
			states.push(placeCard(round, state, card.id, card.zone).state);
		}
	if (round.kind === "mark")
		round.segments.forEach((segment, i) => {
			const state = last();
			if (state.kind !== "mark") throw new Error("state");
			if (segment.target && !roundDone(round, state))
				states.push(markSegment(round, state, i).state);
		});
	if (round.kind === "mixer")
		round.lines.forEach((line, i) => {
			const state = last();
			if (state.kind !== "mixer") throw new Error("state");
			const strong = line.options.findIndex((o) => o.strong);
			states.push(chooseOption(round, state, i, strong).state);
		});
	if (round.kind === "shunt")
		for (const order of departures(round).slice(0, round.need)) {
			const state = last();
			if (state.kind !== "shunt") throw new Error("state");
			states.push(depart(round, { ...state, order }).state);
		}
	if (round.kind === "tune")
		for (const order of round.orders) {
			const state = last();
			if (state.kind !== "tune") throw new Error("state");
			const setting = settings(round.controls).find(order.fits);
			if (!setting) throw new Error(`No setting for ${order.text}`);
			states.push(checkOrder(round, { ...state, setting }).state);
		}
	if (round.kind === "spot")
		for (const call of round.calls) {
			const state = last();
			if (state.kind !== "spot") throw new Error("state");
			states.push(tapTarget(round, state, call.target).state);
		}
	if (round.kind === "talk")
		for (const turn of round.turns) {
			const state = last();
			if (state.kind !== "talk") throw new Error("state");
			const right = turn.options.findIndex((o) => o.strong);
			states.push(answerTalk(round, state, right).state);
		}
	return states;
}

/** Lesson, round, and for each place the cards that belong there. */
const GRAMMAR: [string, number, Record<string, string[]>][] = [
	["e5-hello", 0, { Begrüßung: ["Hello!", "Hi!", "Good morning!"], Abschied: ["Goodbye!", "Bye!"], "Antwort auf ein Angebot": ["Yes, please.", "No, thank you."] }],
	["e5-numbers", 0, { st: ["1", "31"], nd: ["2", "22"], rd: ["23"], th: ["11", "12", "30"] }],
	["e5-time", 1, { "3:00": ["three o’clock"], "3:15": ["quarter past three"], "3:30": ["half past three"], "3:45": ["quarter to four"], "0:00": ["midnight"] }],
	["e5-time", 2, { at: ["seven o’clock", "half past ten"], in: ["the morning", "the evening"], on: ["Monday", "Friday"] }],
	["e5-family", 1, { "ich: … sister": ["my"], "Tom: … bike": ["his"], "Lucy: … room": ["her"], "der Hund: … bed": ["its"], "wir: … parents": ["our"], "Mia und Sam: … balloon": ["their"] }],
	["e5-to-be", 0, { am: ["I"], is: ["my sister", "the rabbit"], are: ["you", "Mia and I", "my parents"] }],
	["e5-have-got", 0, { "have got": ["you", "my friends", "Mia and Sam"], "has got": ["Tom", "his sister", "the house"] }],
	["e5-home", 1, { "There is …": ["a desk.", "one lamp.", "a small kitchen."], "There are …": ["two bedrooms.", "three cupboards.", "some pictures."] }],
	["e5-pets", 0, { "-s": ["hamster", "boy"], "-es": ["box", "watch"], "-ies": ["baby"], Ausnahme: ["mouse", "sheep"] }],
	["e5-pets", 1, { "one mouse": ["two mice"], "one child": ["two children"], "one man": ["two men"], "one woman": ["two women"], "one fish": ["two fish"] }],
	["e5-articles", 0, { a: ["house", "uniform", "rabbit"], an: ["egg", "hour", "old book"] }],
	["e5-pronouns", 0, { I: ["me"], he: ["him"], she: ["her"], we: ["us"], they: ["them"] }],
	["e5-genitive", 0, { "ein Besitzer": ["Tom’s bike", "my sister’s cat"], "mehrere Besitzer": ["my sisters’ cat", "the children’s room"], "mit of": ["the door of the room", "the capital of Canada"] }],
	["e5-some-any", 0, { some: ["There are … sandwiches.", "I’ve got … books for you.", "Would you like … tea?"], any: ["There isn’t … bread.", "Are there … boats?", "We haven’t got … eggs."] }],
	["e5-quantifiers", 0, { "How many …?": ["friends", "sandwiches", "children"], "How much …?": ["milk", "time", "homework"] }],
	["e5-questions", 1, { "ohne do": ["~Wer wohnt hier?", "~Wer spielt Klavier?", "~Was macht diesen Lärm?"], "mit do oder does": ["~Wen kennst du?", "~Was isst Tom?", "~Magst du Tee?"] }],
	["e5-simple-present", 0, { "-s": ["play", "walk"], "-es": ["watch", "go", "do"], "-ies": ["study"] }],
	["e5-progressive", 1, { "einfach -ing": ["play", "read"], "e fällt weg": ["write", "make"], "Buchstabe doppelt": ["sit", "run"] }],
	["e5-modals", 1, { "Ich kann das.": ["I can fly a kite."], "Ich kann das nicht.": ["I can’t fly."], "Du musst das tun.": ["You must be quiet."], "Du darfst das nicht.": ["You mustn’t eat in here."], "Du musst das nicht tun.": ["You needn’t help me."] }],
	["e5-like", 1, { "mag das immer": ["I like cooking.", "Tom likes riding his bike.", "They like singing."], "wünscht sich das jetzt": ["I’d like to go home.", "She’d like to see the lions.", "We want to play."] }],
	["e5-past", 1, { go: ["went"], see: ["saw"], have: ["had"], eat: ["ate"], stop: ["stopped"], like: ["liked"] }],
	["e5-food", 2, { "How much …?": ["… is the juice?", "… milk would you like?", "… are the apples?"], "How many …?": ["… apples would you like?", "… sandwiches are there?", "… eggs have we got?"] }],
	["e5-clothes", 1, { "This … is new.": ["jacket", "dress", "cap"], "These … are new.": ["trousers", "jeans", "shoes"] }],
	["e5-routine", 2, { "vor dem Verb": ["I read in bed.", "She plays chess.", "We go to the park."], "nach am, is, are": ["He is hungry.", "They are late.", "I am tired."] }],
	["e5-uk", 1, { "United Kingdom": ["Scotland", "Wales", "Northern Ireland", "Belfast", "Cardiff"], "Republic of Ireland": ["Dublin"] }],
	["e5-america", 1, { "the USA": ["Alaska", "Hawaii", "New York City", "Washington, D.C."], Canada: ["Ottawa", "Toronto"] }],
	["e5-sounds", 0, { "/ɪ/ wie in ship": ["big", "fish", "six"], "/iː/ wie in sheep": ["green", "tea", "me"] }],
	["e5-sounds", 2, { "/θ/ pusten, wie think": ["three", "Thursday", "thank you"], "/ð/ summen, wie this": ["the", "they", "mother"] }],
	["e5-rhyme", 1, { star: ["car", "far", "are"], sky: ["high", "my", "goodbye"] }],
];
describe("workshop rounds", () => {
	it("gives every lesson of the package exactly one step-by-step form", () => {
		expect(STUDIO.map((s) => s.id).sort()).toEqual(
			LESSONS.map((l) => l.id).sort(),
		);
	});
	it.each(rounds)("$name: open at the start, reachable at the end", ({
		round,
	}) => {
		const states = play(round);
		expect(roundDone(round, states[0])).toBe(false);
		// Not a single step earlier than the last one.
		for (const state of states.slice(0, -1))
			expect(roundDone(round, state)).toBe(false);
		expect(roundDone(round, states[states.length - 1])).toBe(true);
	});
	it.each(rounds)("$name: a wrong move explains itself and changes nothing", ({
		round,
	}) => {
		const start = startRound(round);
		if (round.kind === "place" && start.kind === "place")
			for (const card of round.cards)
				for (const zone of round.zones) {
					const result = placeCard(round, start, card.id, zone.id);
					// Two cards with the same words are interchangeable.
					const fits = round.cards.some(
						(c) => c.text === card.text && c.zone === zone.id,
					);
					expect(result.ok).toBe(fits);
					if (result.ok) continue;
					expect(result.state).toEqual(start);
					expect(result.say.length).toBeGreaterThan(10);
				}
		if (round.kind === "mark" && start.kind === "mark")
			round.segments.forEach((segment, i) => {
				const result = markSegment(round, start, i);
				expect(result.ok).toBe(segment.target);
				expect(result.say.length).toBeGreaterThan(10);
			});
		if (round.kind === "mixer" && start.kind === "mixer")
			round.lines.forEach((line, i) => {
				expect(line.options.filter((o) => o.strong)).toHaveLength(1);
				line.options.forEach((option, k) => {
					const result = chooseOption(round, start, i, k);
					expect(result.ok).toBe(option.strong);
					expect(result.say.length).toBeGreaterThan(10);
				});
			});
		if (round.kind === "tune" && start.kind === "tune")
			round.orders.forEach((order, done) => {
				expect(order.hint.length).toBeGreaterThan(10);
				for (const setting of settings(round.controls)) {
					const now = { ...start, setting, done };
					const result = checkOrder(round, now);
					expect(result.ok).toBe(order.fits(setting));
					if (!result.ok) expect(result.state).toEqual(now);
				}
			});
		if (round.kind === "spot" && start.kind === "spot")
			for (const target of round.targets) {
				const result = tapTarget(round, start, target.id);
				expect(result.ok).toBe(target.id === round.calls[0].target);
				if (!result.ok) expect(result.state).toEqual(start);
			}
		if (round.kind === "talk")
			round.turns.forEach((turn, said) => {
				const now = { kind: "talk" as const, said };
				expect(turn.options.filter((o) => o.strong)).toHaveLength(1);
				turn.options.forEach((option, k) => {
					const result = answerTalk(round, now, k);
					expect(result.ok).toBe(option.strong);
					expect(result.say.length).toBeGreaterThan(10);
					if (!result.ok) expect(result.state).toEqual(now);
				});
			});
	});
	it("fills every place and never needs more finds than there are", () => {
		for (const { round } of rounds) {
			if (round.kind === "place")
				expect(
					round.zones.filter((z) => !round.cards.some((c) => c.zone === z.id)),
				).toEqual([]);
			if (round.kind === "spot")
				for (const call of round.calls) {
					expect(round.targets.map((t) => t.id)).toContain(call.target);
					expect(call.hint.length).toBeGreaterThan(10);
				}
			if (round.kind === "mark")
				expect(
					round.segments.filter((s) => s.target).length,
				).toBeGreaterThanOrEqual(round.need);
		}
	});
	it("accepts a card only where English grammar allows it", () => {
		const cards = (id: string, i: number) => {
			const round = STUDIO.find((s) => s.id === id)?.rounds[i];
			if (round?.kind !== "place") throw new Error(`No cards in ${id} ${i}`);
			return Object.fromEntries(
				round.zones.map((zone) => [
					zone.label.replace(/\*/g, ""),
					round.cards
						.filter((c) => c.zone === zone.id)
						.map((c) => c.text.replace(/\*/g, ""))
						.sort(),
				]),
			);
		};
		// Written down a second time on purpose: a swapped card must fail here.
		for (const [id, i, expected] of GRAMMAR)
			expect(cards(id, i), `${id} ${i}`).toEqual(
				Object.fromEntries(
					Object.entries(expected).map(([zone, texts]) => [
						zone,
						[...texts].sort(),
					]),
				),
			);
	});
	it("gives every day of the month its ending", () => {
		const { explore } = studioLesson("e5-numbers");
		if (explore.kind !== "tune") throw new Error("numbers");
		const days = Array.from({ length: 31 }, (_, i) => i + 1);
		const by = (ending: string) => days.filter((day) => endingOf(day) === ending);
		expect(by("st")).toEqual([1, 21, 31]);
		expect(by("nd")).toEqual([2, 22]);
		expect(by("rd")).toEqual([3, 23]);
		expect(by("th")).toHaveLength(24);
		expect(ORDINALS).toHaveLength(31);
		expect(new Set(ORDINALS).size).toBe(31);
		// The word ends like the short form: "first" with st, "twelfth" with th.
		for (const day of days) expect(ORDINALS[day - 1]).toMatch(new RegExp(`${endingOf(day)}$`));
		for (const day of [5, 8, 9, 12, 20]) expect(ORDINALS[day - 1]).toMatch(/fth|ghth|nth|ieth/);
	});
	it("keeps the capitals where the lesson says they are", () => {
		expect(CITY.Edinburgh[1]).toBeLessThan(CITY.London[1]);
		expect(CITY.Cardiff[0]).toBeLessThan(CITY.London[0]);
		expect(CITY.Belfast[1]).toBeLessThan(CITY.Dublin[1]);
		expect(CITY.Dublin[0]).toBeLessThan(CITY.Cardiff[0]);
		// The map is only moved in the pictures, not scaled.
		const moved = (name: "London" | "Edinburgh" | "Cardiff" | "Belfast" | "Dublin") => {
			const [x, y] = CAPITALS[name.toLowerCase() as "london"];
			return [Math.round(x - CITY[name][0]), Math.round(y - CITY[name][1])];
		};
		for (const name of ["Edinburgh", "Cardiff", "Belfast", "Dublin"] as const)
			expect(moved(name)).toEqual(moved("London"));
	});
	it("colours the right lands for Great Britain and the United Kingdom", () => {
		const { picture, explore } = studioLesson("e5-uk");
		if (explore.kind !== "choose") throw new Error("uk");
		const lit = (look: string) => {
			const parts = pictureHtml(picture, look)
				.split('<g class="when')
				.filter((part) => part.split(">")[0].endsWith(" data-on"));
			return (Object.keys(NATION_COLOURS) as Nation[]).filter((id) =>
				parts.some((part) => part.includes(`fill="${NATION_COLOURS[id]}"`)),
			);
		};
		expect(explore.options.map((o) => o.text)).toEqual([
			"Great Britain",
			"the United Kingdom",
			"Ireland, the island",
			"the Republic of Ireland",
		]);
		expect(["1", "2", "3", "4"].map(lit)).toEqual([
			["england", "scotland", "wales"],
			["england", "scotland", "wales", "northern"],
			["northern", "ireland"],
			["ireland"],
		]);
	});
	it("puts the cities of North America in the right order on the map", () => {
		const { washington, newyork, ottawa } = EAST_SPOTS;
		expect(ottawa[1]).toBeLessThan(newyork[1]);
		expect(newyork[1]).toBeLessThan(washington[1]);
		expect(washington[0]).toBeLessThan(newyork[0]);
		expect(REGIONS.alaska[0]).toBeLessThan(REGIONS.canada[0]);
		expect(REGIONS.canada[1]).toBeLessThan(REGIONS.lower[1]);
		expect(REGIONS.hawaii[0]).toBeLessThan(REGIONS.alaska[0]);
	});
});

describe("the sentence train", () => {
	const wagons: Wagon[] = [
		{ id: "s", role: "subject", start: "Anna", mid: "Anna" },
		{ id: "v", role: "verb", start: "Bought", mid: "bought" },
		{ id: "o", role: "object", start: "A postcard", mid: "a postcard" },
		{ id: "p", role: "place", start: "In the shop", mid: "in the shop" },
		{ id: "t", role: "time", start: "Yesterday", mid: "yesterday" },
	];
	const orders = allOrders(wagons.map((w) => w.id));

	it("keeps subject, verb and object together and lets time lead or follow", () => {
		expect(orders).toHaveLength(120);
		expect(
			orders
				.filter((o) => signalFor(wagons, o) === "go")
				.map((o) => o.join(""))
				.sort(),
		).toEqual(["svopt", "tsvop"]);
	});
	it("holds the German order back after a word of time", () => {
		// "Yesterday bought Anna a postcard in the shop."
		expect(signalFor(wagons, [..."tvsop"])).toBe("verb");
		expect(signalFor(wagons, [..."svtop"])).toBe("object");
		expect(signalFor(wagons, [..."svotp"])).toBe("time");
		expect(signalFor(wagons, [..."psvot"])).toBe("odd");
	});
	it("spells the first wagon with a capital letter", () => {
		expect(sentenceOf(wagons, [..."tsvop"])).toBe(
			"Yesterday Anna bought a postcard in the shop.",
		);
		expect(sentenceOf(wagons, [..."svopt"])).toBe(
			"Anna bought a postcard in the shop yesterday.",
		);
	});
	it("counts one departure per leading wagon and has enough of them", () => {
		const trains = rounds.flatMap(({ round }) =>
			round.kind === "shunt" ? [round] : [],
		);
		expect(trains.length).toBeGreaterThan(0);
		for (const round of trains) {
			const ways = departures(round);
			expect(ways.length).toBeGreaterThanOrEqual(round.need);
			const start = startRound(round);
			if (start.kind !== "shunt") throw new Error("state");
			const once = depart(round, { ...start, order: ways[0] });
			const twice = depart(round, once.state);
			expect([once.fresh, twice.fresh]).toEqual([true, false]);
			expect(twice.state.led).toEqual([ways[0][0]]);
		}
	});
	it("moves a wagon without losing one", () => {
		const order = ["a", "b", "c", "d"];
		expect(moveWagon(order, "d", 0)).toEqual(["d", "a", "b", "c"]);
		expect(moveWagon(order, "a", -1)).toEqual(order);
		expect(moveWagon(order, "a", 9)).toEqual(["b", "c", "d", "a"]);
	});
});

describe("practice tasks", () => {
	const tasks = STUDIO.map((s) => ({
		id: s.id,
		lesson: lessonOf(s.id),
		list: practiceTasks(lessonOf(s.id)),
	}));
	it.each(tasks)("$id: five different tasks (3 required + 2 bonus)", ({
		lesson,
		list,
	}) => {
		expect(requiredTasks(lesson)).toHaveLength(3);
		expect(bonusTasks(lesson)).toHaveLength(2);
		expect(list).toHaveLength(5);
		expect(new Set(list.map((t) => t.id)).size).toBe(list.length);
		expect(new Set(list.map((t) => t.question)).size).toBe(list.length);
	});
	it.each(tasks)("$id: accepts only the right answer", ({ id, list }) => {
		for (const task of list) {
			if (task.kind === "choice") {
				expect(solves(task, task.answer)).toBe(true);
				for (const wrong of task.wrong) expect(solves(task, wrong)).toBe(false);
				const options = optionsOf(id + task.id, task.answer, task.wrong);
				expect(new Set(options).size).toBe(task.wrong.length + 1);
				if (task.hints) expect(task.hints).toHaveLength(task.wrong.length);
			} else if (task.kind === "type") {
				for (const answer of task.answers)
					expect(solves(task, ` ${answer.toUpperCase()}. `)).toBe(true);
				for (const wrong of ["", "xyz"])
					expect(solves(task, wrong)).toBe(false);
			} else {
				expect(solves(task, task.answers)).toBe(true);
				task.segments.forEach((_, i) => {
					expect(solves(task, [i])).toBe(
						task.answers.length === 1 && task.answers[0] === i,
					);
				});
				expect(solves(task, task.segments.map((_, i) => i))).toBe(false);
			}
		}
	});
	it("helps on required tasks and leaves bonus tasks without a tip", () => {
		for (const { lesson, list } of tasks)
			list.forEach((task, page) => {
				expect(Boolean(task.tip)).toBe(!isBonus(lesson, page));
			});
	});
	it("does not always put the right answer first", () => {
		const first = tasks.flatMap(({ id, list }) =>
			list.flatMap((t) =>
				t.kind === "choice"
					? [optionsOf(id + t.id, t.answer, t.wrong)[0] === t.answer]
					: [],
			),
		);
		expect(first).toContain(true);
		expect(first).toContain(false);
	});
});

describe("pictures", () => {
	const drawn = STUDIO;
	/** Every look the first step can produce. */
	const looksOf = (way: Explore): string[] => {
		if (way.kind === "beats")
			return Array.from({ length: way.calls.length + 1 }, (_, i) => `${i}`);
		if (way.kind === "choose") return ["0", ...way.options.map((_, i) => `${i + 1}`)];
		if (way.kind === "slide") return way.stops.map((_, i) => `${i}`);
		if (way.kind === "tune")
			return [
				...new Set(settings(way.controls).map((setting) => lookOf(way, setting))),
			];
		if (way.kind === "finds")
			return way.spots.map((_, i) =>
				["0", ...way.spots.slice(0, i + 1).map((s) => s.id)].join(" "),
			);
		return way.slots
			.filter((slot) => Array.isArray(slot))
			.reduce<string[]>(
				(looks, slot, i) =>
					looks.flatMap((look) =>
						(slot as string[]).map((_, k) => `${look} ${"abcd"[i]}${k}`.trim()),
					),
				[""],
			);
	};
	const partsOf = (art: string): string[] =>
		[...art.matchAll(/data-(?:when|at)="([^"]*)"/g)].flatMap((m) =>
			m[1]
				.split(" ")
				.flatMap((entry) => entry.split(":")[0].split("+"))
				.map((part) => part.replace("!", "")),
		);
	it("draws an own one for every lesson", () => {
		expect(new Set(drawn.map((s) => s.picture.art)).size).toBe(drawn.length);
		expect(new Set(drawn.map((s) => s.picture.label)).size).toBe(drawn.length);
	});
	it.each(drawn)("$id: every part belongs to a look that can appear", ({
		picture,
		explore,
		finalLook,
		pieces,
		rounds,
	}) => {
		const looks = looksOf(explore);
		const spots = rounds.flatMap((r) => (r.kind === "spot" ? [r] : []));
		const own = spots.filter((r) => !r.picture);
		const tunes = rounds.flatMap((r) => (r.kind === "tune" ? [r] : []));
		const every = (r: TuneRound) =>
			settings(r.controls).map((setting) => lookOf(r, setting));
		const used = [
			finalLook,
			...pieces.map((p) => (p.kind === "text" ? p.look : undefined)),
			...rounds.flatMap((r) => (r.kind === "mixer" ? (r.looks ?? []) : [])),
			...own.map((r) => r.look),
			...tunes.filter((r) => !r.picture).flatMap(every),
		].filter((look): look is string => look !== undefined);
		expect(finalLook).toBeTruthy();
		const known = new Set(
			[...looks, ...used, ...own.flatMap((r) => r.targets.map((t) => t.id))].flatMap(
				(look) => look.split(" "),
			),
		);
		// "from the third beat on" is written with all digits up to nine.
		const parts = partsOf(picture.art).filter((part) => !/^\d$/.test(part));
		expect(parts.filter((part) => !known.has(part))).toEqual([]);
		for (const { picture: other, look, targets } of spots)
			for (const part of partsOf(other?.art ?? ""))
				expect([...look.split(" "), ...targets.map((t) => t.id)]).toContain(part);
		for (const round of tunes) {
			const reach = new Set(every(round).flatMap((look) => look.split(" ")));
			for (const part of partsOf(round.picture?.art ?? ""))
				expect([...reach]).toContain(part);
		}
		// A look the child cannot reach alone is an extra one with its own drawing.
		const seen = looks.map((look) => pictureHtml(picture, look));
		const reachable = new Set(looks.flatMap((look) => look.split(" ")));
		for (const look of used)
			if (!look.split(" ").every((part) => reachable.has(part)))
				expect(seen).not.toContain(pictureHtml(picture, look));
		// The picture answers: the first touch already changes what is shown.
		expect(new Set(seen).size).toBe(looks.length);
	});
	const drawings: { id: string; picture: Picture }[] = drawn.flatMap((s) => [
		{ id: s.id, picture: s.picture },
		...s.rounds.flatMap((r, i) =>
			(r.kind === "spot" || r.kind === "tune") && r.picture
				? [{ id: `${s.id}, round ${i + 1}`, picture: r.picture }]
				: [],
		),
	]);
	it("shows something next to every explanation", () => {
		for (const s of STUDIO)
			for (const piece of s.pieces)
				expect(
					piece.kind === "listen" || Boolean(piece.chips?.length || piece.look),
					`${s.id}: ${piece.title}`,
				).toBe(true);
	});
	it("letters its drawings large enough for a small phone", () => {
		// 40 units are more than 14 pixels in a picture 288 pixels wide.
		for (const { id, picture } of drawings)
			for (const [, size] of picture.art.matchAll(/font-size="([\d.]+)"/g))
				expect(Number(size), id).toBeGreaterThanOrEqual(34);
	});
	it.each(drawings)("$id: a well-formed drawing without broken numbers", ({
		picture,
	}) => {
		const { art, label } = picture;
		expect(art).not.toMatch(/NaN|undefined|null|\[object/);
		expect(label).not.toMatch(/[<>"]/);
		const open: string[] = [];
		for (const [, close, tag, self] of art.matchAll(
			/<(\/?)([a-z][\w-]*)[^>]*?(\/?)>/gi,
		)) {
			if (close) expect(open.pop()).toBe(tag);
			else if (!self) open.push(tag);
		}
		expect(open).toEqual([]);
	});
	it.each(drawn)("$id: the first step can be finished and every place reached", ({
		explore,
		rounds,
	}) => {
		if (explore.kind === "beats")
			expect(explore.captions).toHaveLength(explore.calls.length + 1);
		if (explore.kind === "choose")
			expect(explore.options.length).toBeGreaterThanOrEqual(2);
		if (explore.kind === "slide") {
			expect(explore.goal).toBeGreaterThan(0);
			expect(explore.goal).toBeLessThan(explore.stops.length);
		}
		const targets = rounds.flatMap((r) => (r.kind === "spot" ? r.targets : []));
		for (const spot of explore.kind === "finds"
			? [...explore.spots, ...targets]
			: targets) {
				const r = spot.r ?? 52;
				expect(spot.x - (spot.w ?? r)).toBeGreaterThanOrEqual(-12);
				expect(spot.x + (spot.w ?? r)).toBeLessThanOrEqual(812);
				expect(spot.y - r).toBeGreaterThanOrEqual(-12);
				expect(spot.y + r).toBeLessThanOrEqual(412);
			}
		if (explore.kind === "words") {
			const looks = looksOf(explore);
			expect(looks).toContain(explore.goal);
			expect(looks[0]).not.toBe(explore.goal);
			for (const look of Object.keys(explore.also ?? {}))
				expect(looks).toContain(look);
		}
		if (explore.kind === "tune") {
			expect(explore.goal(explore.start)).toBe(false);
			expect(settings(explore.controls).some(explore.goal)).toBe(true);
			for (const setting of settings(explore.controls))
				expect(explore.read(setting)).not.toMatch(/undefined|NaN/);
		}
	});
});

describe("text rules", () => {
	// The drawing itself holds coordinates; its words are checked by the picture.
	const strings = (value: unknown, key = ""): string[] =>
		key === "art"
			? []
			: typeof value === "string"
				? [value]
				: value && typeof value === "object"
					? Object.entries(value).flatMap(([k, v]) => strings(v, k))
					: [];
	it("writes numbers with a decimal comma", () => {
		for (const s of STUDIO)
			for (const text of [
				...strings(s),
				...[...s.picture.art.matchAll(/<text[^>]*>([^<]*)</g)].map((m) => m[1]),
			]) {
				expect(text).not.toMatch(/\d\.\d/);
				expect(text).not.toMatch(/[<>]|undefined|NaN/);
			}
	});
	it("marks English words in German sentences in pairs", () => {
		for (const text of strings(STUDIO))
			expect((text.match(/\*/g) ?? []).length % 2).toBe(0);
	});
	it("keeps the words before the first action short", () => {
		for (const s of STUDIO)
			expect(s.hook.split(/\s+/).length).toBeLessThanOrEqual(20);
	});
	it("gives every lesson five tasks of at least two kinds", () => {
		for (const lesson of LESSONS) {
			const tasks = practiceTasks(lesson);
			expect(tasks).toHaveLength(5);
			expect(new Set(tasks.map((task) => task.kind)).size, lesson.id).toBeGreaterThan(1);
		}
	});
	it("puts a card for a German word on the right shelf", () => {
		const cards = STUDIO.flatMap((s) => [
			...s.rounds.flatMap((r) =>
				r.kind === "place"
					? r.cards.map((c) => c.text)
					: r.kind === "talk"
						? r.turns.flatMap((t) => t.options.map((o) => o.text))
						: r.kind === "mixer"
							? r.lines.flatMap((l) => l.options.map((o) => o.text))
							: [],
			),
			...s.bonus.flatMap((t) =>
				t.kind === "choice"
					? [t.answer, ...t.wrong]
					: t.kind === "tap"
						? t.segments
						: [],
			),
		]);
		// Only running text knows the single asterisk; a card would show it.
		for (const card of cards)
			expect(card.replaceAll("**", "")).not.toContain("*");
		// A German card without its mark would be read out in English.
		const german = /\b(und|nicht|der|das|ist|ein|eine|kein|weil|für)\b|[äß]/;
		for (const card of cards)
			if (german.test(card)) expect(card).toMatch(/^~/);
	});
	it("keeps every explanation to a few sentences", () => {
		for (const s of STUDIO)
			for (const piece of s.pieces)
				expect(piece.text.split(/\s+/).length).toBeLessThanOrEqual(32);
	});
});

function solvePages(progress: Progress, lesson: Lesson, pages: number[]): void {
	for (const page of pages) recordTask(progress, lesson, page);
}
describe("stars and stored progress", () => {
	const story = lessonOf("e5-routine");
	const writing = lessonOf("e5-mediation");
	const hearing = lessonOf("e5-listening");

	it("gives stars only for solved tasks", () => {
		const progress = freshProgress();
		expect(starsOf(progress, story)).toEqual([false, false, false]);
		for (const goal of [1, 2]) recordGoal(progress, story.id, goal);
		expect(starsOf(progress, story)).toEqual([false, false, false]);
		recordGoal(progress, story.id, 3);
		expect(starsOf(progress, story)).toEqual([true, false, false]);
		expect(isComplete(progress, story.id)).toBe(false);
		solvePages(progress, story, requiredPages(story));
		expect(starsOf(progress, story)).toEqual([true, true, false]);
		expect(isComplete(progress, story.id)).toBe(true);
		solvePages(progress, story, bonusPages(story));
		expect(starsOf(progress, story)).toEqual([true, true, true]);
	});
	it("asks for a text where writing is the competence", () => {
		expect(STUDIO.filter((s) => s.ownText).map((s) => s.id)).toEqual([
			"e5-mediation",
			"e5-writing",
		]);
		const progress = freshProgress();
		for (const goal of [1, 2, 3]) recordGoal(progress, writing.id, goal);
		solvePages(progress, writing, requiredPages(writing));
		expect(isComplete(progress, writing.id)).toBe(false);
		const key = writingKey(writing.id, 1);
		progress.drafts[key] = "The zoo is open from 10 am to 4 pm. Tickets cost 4 euros.";
		progress.writingDone.push(key);
		expect(isComplete(progress, writing.id)).toBe(true);
	});
	it("asks for listening where listening is the competence", () => {
		const heard = STUDIO.filter((s) => s.pieces.some((p) => p.kind === "listen"));
		expect(heard.map((s) => s.id)).toEqual(
			LESSONS.filter((l) => l.listening).map((l) => l.id),
		);
		const progress = freshProgress();
		for (const goal of [1, 2, 3]) recordGoal(progress, hearing.id, goal);
		solvePages(progress, hearing, requiredPages(hearing));
		expect(isComplete(progress, hearing.id)).toBe(false);
		setPartnerListening(progress, hearing.id, true);
		expect(isComplete(progress, hearing.id)).toBe(true);
	});
	it("keeps every mark and text stored before the redesign", () => {
		const text = "Hello, my name is Anna and I live in Regensburg.";
		const ids = LESSONS.map((l) => l.id);
		const old = {
			resetAt: 0,
			activeLessonId: ids[3],
			level: 2,
			includeFoundations: false,
			quizDone: ids,
			practiceDone: ids,
			workshopDone: ids,
			writingDone: ids.map((id) => writingKey(id, 1)),
			drafts: Object.fromEntries(ids.map((id) => [writingKey(id, 1), text])),
			listening: Object.fromEntries(
				LESSONS.filter((l) => l.listening).map((l) => [
					l.id,
					{ synthetic: false, partner: true },
				]),
			),
		};
		const progress = parseProgress(JSON.stringify(old));
		const { level: _dropped, ...withoutLevel } = old;
		expect(progress).toEqual({ ...withoutLevel, goals: [], solved: [] });
		for (const lesson of LESSONS) {
			expect(isComplete(progress, lesson.id)).toBe(true);
			// Workshop, quick check and short answers already earn two stars.
			expect(starsOf(progress, lesson)).toEqual([true, true, false]);
		}
	});
	it("keeps a lesson finished that was solved on former level 2 only", () => {
		const old = {
			...freshProgress(),
			level: 2,
			goals: [1, 2, 3].map((g) => `${story.id}:${g}`),
			solved: LEGACY_LEVEL2_IDS.map((tid) => solvedKey(story.id, 2, tid)),
		};
		const progress = parseProgress(JSON.stringify(old));
		expect(isComplete(progress, story.id)).toBe(true);
		expect(completion(progress).completed).toBe(1);
		expect(starsOf(progress, story)).toEqual([true, true, true]);
	});
	it("drops unknown goals and tasks from a damaged state", () => {
		const { id } = story;
		const progress = parseProgress(
			JSON.stringify({
				goals: [`${id}:1`, `${id}:1`, `${id}:4`, "x:1", 7],
				solved: [`${id}:2:t1`, `${id}:3:t1`, `${id}:2:bogus`, "nope:1:a"],
			}),
		);
		expect(progress.goals).toEqual([`${id}:1`]);
		expect(progress.solved).toEqual([`${id}:2:t1`]);
	});
	it("merges goals and tasks from two open tabs", () => {
		const stored = new Map<string, string>();
		vi.stubGlobal("localStorage", {
			getItem: (key: string) => stored.get(key) ?? null,
			setItem: (key: string, value: string) => void stored.set(key, value),
		});
		const one = loadProgress();
		const two = loadProgress();
		const start = freshProgress();
		recordGoal(one, story.id, 1);
		saveProgress(one, start);
		recordGoal(two, story.id, 2);
		recordTask(two, story, bonusPages(story)[0]);
		saveProgress(two, start);
		const merged = parseProgress(stored.get(STORAGE_KEY) ?? null);
		expect([...merged.goals].sort()).toEqual([
			`${story.id}:1`,
			`${story.id}:2`,
		]);
		expect(merged.solved).toEqual([`${story.id}:2:t1`]);
		vi.unstubAllGlobals();
	});
});

describe("the journey", () => {
	const page = (done: string[], more: Partial<JourneyState> = {}) =>
		journeyHtml({
			stages: STAGES,
			lessons: LESSONS,
			done: (id) => done.includes(id),
			begun: done.length > 0,
			stars: () => "",
			next: LESSONS[0],
			open: STAGES[0].id,
			notice: "",
			...more,
		});
	const count = (html: string, part: string) => html.split(part).length - 1;
	it("lists every lesson once and opens one stop", () => {
		const html = page([]);
		for (const lesson of LESSONS)
			expect(count(html, `data-lesson="${lesson.id}"`)).toBe(1);
		expect(count(html, '<section class="stage"')).toBe(STAGES.length);
		expect(count(html, '" hidden>')).toBe(STAGES.length - 1);
		expect(Object.keys(STOPS)).toEqual(STAGES.map((s) => s.id));
	});
	it("introduces the two companions once and then says where to go on", () => {
		const first = page([]);
		expect(first).toContain("Ich bin Mia");
		expect(first).toContain("ich bin Sam");
		expect(first).toContain("Los geht’s");
		const later = page([LESSONS[0].id], { next: LESSONS[1] });
		expect(later).not.toContain("Ich bin Mia");
		expect(later).toContain("Weiter");
	});
	it("adds one postcard for every finished lesson", () => {
		const html = page(LESSONS.map((l) => l.id));
		expect(count(page([]), 'class="postcard"')).toBe(0);
		expect(count(html, 'class="postcard"')).toBe(LESSONS.length);
		expect(html).not.toMatch(/NaN|undefined/);
	});
	it("shows the new postcard on arrival", () => {
		const html = page([LESSONS[0].id], { arrival: LESSONS[0], next: LESSONS[1] });
		expect(html).toContain("Neue Postkarte!");
	});
	it("sends every postcard from the stop of its lesson", () => {
		for (const studio of STUDIO) {
			const card = postcard(lessonOf(studio.id), studio);
			expect(card).toContain(STOPS[lessonOf(studio.id).stage].name);
			expect(card).not.toMatch(/NaN|undefined/);
			expect(studio.card.split(/\s+/).length).toBeLessThanOrEqual(20);
		}
	});
});
