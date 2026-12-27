import { describe, expect, it, vi } from "vitest";
import { findLesson, LESSONS, STAGES } from "../src/curriculum";
import {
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
import { STUDIO } from "../src/studio/content";
import {
	answerTalk,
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
import { journeyHtml } from "../src/studio/journey";
import { postcard } from "../src/studio/postcard";
import { pictureHtml } from "../src/studio/scenes/picture";
import { bonusPages, practiceTasks, requiredPages, starsOf } from "../src/studio/stars";
import { STOPS } from "../src/studio/stops";
import type { Explore, Round, ShuntRound, Wagon } from "../src/studio/types";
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

/** Lesson, round and where each card belongs. */
const GRAMMAR: [string, number, Record<string, string>][] = [
	[
		"e5-food-shopping",
		0,
		{
			"bananas": "How many …?",
			"eggs": "How many …?",
			"apples": "How many …?",
			"money": "How much …?",
			"milk": "How much …?",
			"bread": "How much …?",
			"fruit": "How much …?",
		},
	],
	[
		"e5-clothes-shopping",
		1,
		{
			"jumper here": "this",
			"T-shirt in my hand": "this",
			"shoes on my feet": "these",
			"coat over there": "that",
			"boots over there": "those",
			"shorts by the window": "those",
		},
	],
	[
		"e5-way-to-school",
		1,
		{
			"train": "by …",
			"bike": "by …",
			"bus": "by …",
			"underground": "by …",
			"foot": "on …",
		},
	],
	[
		"e5-hobbies-sports",
		0,
		{
			"chess": "play",
			"the piano": "play",
			"cycling": "go",
			"skateboarding": "go",
			"athletics": "do",
			"judo": "do",
		},
	],
	[
		"e5-to-be",
		0,
		{
			"I": "am",
			"the weather": "is",
			"Peter": "is",
			"you": "are",
			"my friends": "are",
			"Leo and Mia": "are",
		},
	],
	[
		"e5-have-got",
		0,
		{
			"we": "have got",
			"Leo and I": "have got",
			"my parents": "have got",
			"the cat": "has got",
			"Ruby": "has got",
			"your brother": "has got",
		},
	],
	[
		"e5-articles-nouns",
		0,
		{
			"uniform": "a",
			"euro coin": "a",
			"house": "a",
			"umbrella": "an",
			"hour": "an",
			"orange": "an",
		},
	],
	[
		"e5-articles-nouns",
		1,
		{
			"boy": "-s",
			"box": "-es",
			"bus": "-es",
			"family": "-y → -ies",
			"mouse": "eigene Form",
			"woman": "eigene Form",
		},
	],
	[
		"e5-genitive-possessives",
		0,
		{
			"the teacher’s desk": "eine Person",
			"my sister’s room": "eine Person",
			"the boy’s bag": "eine Person",
			"the boys’ bag": "mehrere",
			"my parents’ car": "mehrere",
			"my sisters’ room": "mehrere",
		},
	],
	[
		"e5-pronouns-subject-object",
		0,
		{
			"they": "vor dem Verb",
			"we": "vor dem Verb",
			"he": "vor dem Verb",
			"him": "hinter dem Verb",
			"them": "hinter dem Verb",
			"us": "hinter dem Verb",
		},
	],
	[
		"e5-simple-present",
		0,
		{
			"get": "-s",
			"play": "-s",
			"go": "-es",
			"wash": "-es",
			"carry": "-y → -ies",
			"tidy": "-y → -ies",
		},
	],
	[
		"e5-present-progressive",
		0,
		{
			"read": "nur -ing",
			"play": "nur -ing",
			"ride": "e weg",
			"have": "e weg",
			"swim": "verdoppeln",
			"stop": "verdoppeln",
		},
	],
	[
		"e5-simple-past-was-were",
		0,
		{
			"I": "was",
			"the weather": "was",
			"Maya": "was",
			"we": "were",
			"the dinosaurs": "were",
			"you": "were",
		},
	],
	[
		"e5-simple-past-was-were",
		1,
		{
			"visit": "-ed",
			"play": "-ed",
			"arrive": "nur -d",
			"try": "-y → -ied",
			"carry": "-y → -ied",
			"stop": "verdoppeln",
		},
	],
	[
		"e5-simple-past-irregular-did",
		0,
		{
			"went": "go",
			"had": "have",
			"bought": "buy",
			"wrote": "write",
			"took": "take",
			"ate": "eat",
		},
	],
	[
		"e5-pronunciation-ipa",
		1,
		{
			"birthday": "/θ/ zischt",
			"three": "/θ/ zischt",
			"Thursday": "/θ/ zischt",
			"that": "/ð/ summt",
			"brother": "/ð/ summt",
			"weather": "/ð/ summt",
		},
	],
	[
		"e5-poems-rhymes",
		0,
		{
			"sill": "bill",
			"said": "head",
			"sea": "tree",
			"high": "sky",
			"play": "day",
		},
	],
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
			const label = (zone: string) =>
				round.zones.find((z) => z.id === zone)?.label.replace(/\*/g, "");
			return Object.fromEntries(
				round.cards.map((c) => [c.text, label(c.zone)]),
			);
		};
		// Written down a second time on purpose: a swapped card must fail here.
		expect(GRAMMAR.map(([id, i]) => cards(id, i))).toEqual(
			GRAMMAR.map(([, , expected]) => expected),
		);
	});
	it("quotes the poem itself in the marking round", () => {
		const round = STUDIO.find((s) => s.id === "e5-poems-rhymes")?.rounds[1];
		if (round?.kind !== "mark") throw new Error("round");
		const words = (text: string) => text.replace(/[^A-Za-z]+/g, " ").trim();
		expect(words(lessonOf("e5-poems-rhymes").material)).toContain(
			words(round.segments.map((s) => s.text).join(" ")),
		);
	});
});

describe("the sentence train", () => {
	const wagons: Wagon[] = [
		{ id: "s", role: "subject", start: "Mia", mid: "Mia" },
		{ id: "v", role: "verb", start: "Plays", mid: "plays" },
		{ id: "o", role: "object", start: "Hockey", mid: "hockey" },
		{ id: "p", role: "place", start: "In the park", mid: "in the park" },
		{ id: "t", role: "time", start: "On Sundays", mid: "on Sundays" },
	];
	const orders = allOrders(wagons.map((w) => w.id));

	it("lets only the two usual English orders leave", () => {
		expect(orders).toHaveLength(120);
		expect(
			orders
				.filter((o) => signalFor(wagons, o) === "go")
				.map((o) => o.join(""))
				.sort(),
		).toEqual(["svopt", "tsvop"]);
	});
	it("names the reason when a train has to wait", () => {
		const signal = (order: string) => signalFor(wagons, [...order]);
		// German word order: "Am Sonntag spielt Mia Hockey im Park."
		expect(signal("tvsop")).toBe("verb");
		expect(signal("svpot")).toBe("object");
		expect(signal("svotp")).toBe("time");
		// Possible in English, but unusual: not called wrong.
		expect(signal("psvot")).toBe("odd");
	});
	it("spells the first wagon with a capital letter", () => {
		expect(sentenceOf(wagons, [..."tsvop"])).toBe(
			"On Sundays Mia plays hockey in the park.",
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
	it.each(tasks)("$id: one row of four required and two bonus tasks", ({
		list,
	}) => {
		expect(list).toHaveLength(6);
		expect(new Set(list.map((t) => t.id)).size).toBe(list.length);
		expect(new Set(list.map((t) => t.question)).size).toBe(list.length);
	});
	it.each(tasks)("$id: accepts only the right answer", ({
		id,
		list,
	}) => {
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
	it("gives a tip on the required tasks and none on the bonus tasks", () => {
		for (const { lesson, list } of tasks) {
			for (const page of requiredPages(lesson))
				expect(Boolean(list[page].tip)).toBe(true);
			for (const page of bonusPages(lesson))
				expect(list[page].tip).toBeUndefined();
		}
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
		const used = [
			finalLook,
			...pieces.map((p) => (p.kind === "text" ? p.look : undefined)),
			...rounds.flatMap((r) => (r.kind === "mixer" ? (r.looks ?? []) : [])),
			...own.map((r) => r.look),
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
		// A look the child cannot reach alone is an extra one with its own drawing.
		const seen = looks.map((look) => pictureHtml(picture, look));
		const reachable = new Set(looks.flatMap((look) => look.split(" ")));
		for (const look of used)
			if (!look.split(" ").every((part) => reachable.has(part)))
				expect(seen).not.toContain(pictureHtml(picture, look));
		// The picture answers: the first touch already changes what is shown.
		expect(new Set(seen).size).toBe(looks.length);
	});
	it.each(drawn)("$id: a well-formed drawing without broken numbers", ({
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
			expect(explore.captions).toHaveLength(explore.calls.length);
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
				expect(spot.x - r).toBeGreaterThanOrEqual(-12);
				expect(spot.x + r).toBeLessThanOrEqual(812);
				expect(spot.y - r).toBeGreaterThanOrEqual(-12);
				expect(spot.y + r).toBeLessThanOrEqual(412);
			}
		if (explore.kind === "words") {
			const looks = looksOf(explore);
			expect(looks).toContain(explore.goal);
			expect(looks[0]).not.toBe(explore.goal);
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
	it("writes numbers the way each language does", () => {
		for (const s of STUDIO)
			for (const text of [
				...strings(s),
				...[...s.picture.art.matchAll(/<text[^>]*>([^<]*)</g)].map((m) => m[1]),
			]) {
				// A point separates pounds and pence, hours and minutes, nothing else.
				expect(text.replace(/£\d+\.\d\d|\b([01]?\d|2[0-3])\.[0-5]\d\b/g, "")).not.toMatch(
					/\d\.\d/,
				);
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
	it("keeps every explanation to a few sentences", () => {
		for (const s of STUDIO)
			for (const piece of s.pieces)
				expect(piece.text.split(/\s+/).length).toBeLessThanOrEqual(32);
	});
});

function solveRequired(progress: Progress, lesson: Lesson): void {
	for (const page of requiredPages(lesson)) recordTask(progress, lesson, page);
}
function solveBonus(progress: Progress, lesson: Lesson): void {
	for (const page of bonusPages(lesson)) recordTask(progress, lesson, page);
}
describe("stars and stored progress", () => {
	const story = lessonOf("e5-reading-detective");
	const writing = lessonOf("e5-creative-writing");
	const hearing = lessonOf("e5-family-listening");

	it("gives stars only for solved tasks", () => {
		const progress = freshProgress();
		expect(starsOf(progress, story)).toEqual([false, false, false]);
		for (const goal of [1, 2]) recordGoal(progress, story.id, goal);
		expect(starsOf(progress, story)).toEqual([false, false, false]);
		recordGoal(progress, story.id, 3);
		expect(starsOf(progress, story)).toEqual([true, false, false]);
		expect(isComplete(progress, story.id)).toBe(false);
		solveRequired(progress, story);
		expect(starsOf(progress, story)).toEqual([true, true, false]);
		expect(isComplete(progress, story.id)).toBe(true);
		solveBonus(progress, story);
		expect(starsOf(progress, story)).toEqual([true, true, true]);
	});
	it("asks for a text where writing is the competence", () => {
		expect(STUDIO.filter((s) => s.ownText).map((s) => s.id)).toEqual([
			"e5-holiday-postcard",
			"e5-creative-writing",
		]);
		const progress = freshProgress();
		for (const goal of [1, 2, 3]) recordGoal(progress, writing.id, goal);
		solveRequired(progress, writing);
		expect(isComplete(progress, writing.id)).toBe(false);
		const key = writingKey(writing.id, 1);
		progress.drafts[key] = "First, we walked through the quiet park.";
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
		solveRequired(progress, hearing);
		expect(isComplete(progress, hearing.id)).toBe(false);
		setPartnerListening(progress, hearing.id, true);
		expect(isComplete(progress, hearing.id)).toBe(true);
	});
	it("keeps every mark and text stored before the redesign", () => {
		const text = "My own text from the first version of this package.";
		const ids = LESSONS.map((l) => l.id);
		const old = {
			resetAt: 0,
			activeLessonId: ids[3],
			level: 2,
			includeFoundations: false,
			quizDone: ids,
			practiceDone: ids,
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
		const { level: _ignored, ...expected } = old;
		expect(progress).toEqual({ ...expected, goals: [], solved: [] });
		for (const lesson of LESSONS) {
			expect(isComplete(progress, lesson.id)).toBe(true);
			// The quick check and the short answers already earn a star.
			expect(starsOf(progress, lesson)).toEqual([false, true, false]);
		}
	});
	it("drops unknown goals and tasks from a damaged state", () => {
		const { id } = story;
		const progress = parseProgress(
			JSON.stringify({
				goals: [`${id}:1`, `${id}:1`, `${id}:4`, "x:1", 7],
				solved: [`${id}:2:t1`, `${id}:3:t1`, "nope:1:a"],
			}),
		);
		expect(progress.goals).toEqual([`${id}:1`]);
		expect(progress.solved).toEqual([`${id}:bonus:t1`]);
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
		recordTask(two, story, 4);
		saveProgress(two, start);
		const merged = parseProgress(stored.get(STORAGE_KEY) ?? null);
		expect([...merged.goals].sort()).toEqual([
			`${story.id}:1`,
			`${story.id}:2`,
		]);
		expect(merged.solved).toEqual([`${story.id}:bonus:t1`]);
		vi.unstubAllGlobals();
	});
});

describe("the journey", () => {
	const page = (done: string[]) =>
		journeyHtml({
			stages: STAGES,
			lessons: LESSONS,
			done: (id) => done.includes(id),
			stars: () => "",
			next: LESSONS[0],
			open: STAGES[0].id,
			notice: "",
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
	it("adds one picture card for every finished lesson and colours the way", () => {
		const empty = page([]);
		const html = page(LESSONS.map((l) => l.id));
		expect(count(empty, 'class="lesson-card"')).toBe(0);
		expect(count(html, 'class="lesson-card"')).toBe(LESSONS.length);
		expect(count(empty, 'stroke-dasharray="100 200"')).toBe(0);
		expect(count(html, 'stroke-dasharray="100 200"')).toBe(STAGES.length - 1);
		expect(html).not.toMatch(/NaN|undefined/);
	});
	it("writes every postcard from the stop of its lesson", () => {
		for (const studio of STUDIO) {
			const lesson = lessonOf(studio.id);
			const card = postcard(lesson, studio);
			expect(card).toContain(STOPS[lesson.stage].from);
			expect(card).not.toMatch(/NaN|undefined/);
			expect(studio.card.split(/\s+/).length).toBeLessThanOrEqual(20);
		}
	});
});
