import { describe, expect, it, vi } from "vitest";
import { findLesson, LESSONS, STAGES } from "../src/curriculum";
import type { Lesson, Level } from "../src/model/types";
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
	writingKey,
} from "../src/storage/progress";
import { STUDIO, studioLesson } from "../src/studio/content";
import {
	answerTalk,
	checkOrder,
	chooseOption,
	markSegment,
	optionsOf,
	placeCard,
	type RoundState,
	roundDone,
	solves,
	startRound,
	tapTarget,
} from "../src/studio/engine";
import { byTime, FINDS, findCard } from "../src/studio/finds";
import { ICONS } from "../src/studio/icons";
import { type Picture, pictureHtml } from "../src/studio/scenes/picture";
import { practiceTasks, starsOf } from "../src/studio/stars";
import { AREAS, STONES, type TrailState, trailHtml } from "../src/studio/trail";
import type {
	Control,
	Explore,
	Round,
	TuneRound,
} from "../src/studio/types";

const lessonOf = (id: string): Lesson => {
	const lesson = findLesson(id);
	if (!lesson) throw new Error(`Missing lesson ${id}`);
	return lesson;
};
const rounds = STUDIO.flatMap((s) =>
	s.rounds.map((round, i) => ({ name: `${s.id} ${i + 1}`, round })),
);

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
const FACTS: [string, number, Record<string, string[]>][] = [
	["gpg5-sonnensystem", 0, { "1.": ["Merkur"], "2.": ["Venus"], "3.": ["Erde"], "4.": ["Mars"], "5.": ["Jupiter"], "6.": ["Saturn"], "7.": ["Uranus"], "8.": ["Neptun"] }],
	["gpg5-kontinente", 1, { "der größte von allen": ["Pazifik"], "zwischen Europa und Amerika": ["Atlantik"], "östlich von Afrika": ["Indischer Ozean"], "rund um den Nordpol": ["Nordpolarmeer"] }],
	["gpg5-klimazonen", 0, { Tropen: ["Das ganze Jahr heiß, jeden Nachmittag Regen"], Subtropen: ["Sommer heiß und trocken, Winter mild"], "gemäßigte Zone": ["Im Herbst fallen die Blätter"], "polare Zone": ["Im Winter wird es monatelang kaum hell"] }],
	["gpg5-deutschland", 0, { "Norddeutsches Tiefland": ["weite Felder und Deiche"], Mittelgebirgsland: ["Harz, Rhön und Bayerischer Wald"], Alpenvorland: ["Hügel und große Seen wie der Chiemsee"], Alpen: ["die Zugspitze mit 2962 m", "steile Gipfel mit Schnee bis in den Sommer"] }],
	["gpg5-bayern", 1, { München: ["Isar"], Würzburg: ["Main"], Regensburg: ["Donau"], Augsburg: ["Lech"], Nürnberg: ["Pegnitz"] }],
	["gpg5-zeitleiste", 0, { zuerst: ["1200 v. Chr."], "2.": ["800 v. Chr."], "3.": ["30 v. Chr."], "4.": ["50 n. Chr."], "5.": ["800 n. Chr."], heute: ["2026 n. Chr."] }],
	["gpg5-jaeger-bauern", 1, { Vorteil: ["Vorräte für den Winter", "festes Haus bei jedem Wetter", "neue Berufe wie Töpfer"], Nachteil: ["Hunger bei Missernte", "Krankheiten im engen Dorf", "Streit um Besitz"] }],
	["gpg5-nil", 0, { zuerst: ["Starker Regen in Äthiopien"], dann: ["Der Nil überschwemmt die Felder"], danach: ["Fruchtbarer Schlamm bleibt liegen"], "im Herbst": ["Die Bauern säen Getreide"], "im Frühjahr": ["Das reife Getreide wird geerntet"], zuletzt: ["Der Fluss ist niedrig, alle warten"] }],
	["gpg5-nil-heute", 1, { Vorteil: ["Strom aus Turbinen", "Wasser das ganze Jahr", "kein gefährliches Hochwasser"], Nachteil: ["Dörfer mussten weichen", "Schlamm fehlt auf den Feldern", "das Delta wird kleiner"] }],
	["gpg5-rom-reich", 1, { "gehörte dazu": ["Griechenland", "das heutige Spanien", "Ägypten"], "gehörte nicht dazu": ["Irland", "das heutige Dänemark", "die Gegend um Berlin"] }],
	["gpg5-limes", 1, { stimmt: ["Er reichte vom Rhein bis zur Donau.", "Händler durften durch die Tore.", "Zuerst war er aus Holz."], "stimmt nicht": ["Er leitete Wasser in die Städte.", "Er war überall eine Steinmauer.", "Niemand kam je hinüber."] }],
	["gpg5-roemer-spuren", 1, { murus: ["Mauer"], fenestra: ["Fenster"], cellarium: ["Keller"], tegula: ["Ziegel"], vinum: ["Wein"] }],
	["gpg5-pyramide", 0, { Pharao: ["galt als Sohn des Sonnengottes"], Wesir: ["verwaltete das Reich für den Pharao"], Schreiber: ["berechnete Abgaben in Hieroglyphen"], "Handwerker und Händler": ["stellte Schmuck her oder tauschte Waren"], Bauern: ["gab einen Teil der Ernte ab"] }],
	["gpg5-volksversammlung", 0, { "darf mitstimmen": ["Bauer, 30 Jahre, Eltern aus Athen", "Schuster mit Bürgerrecht"], "darf nicht mitstimmen": ["Händler aus Korinth", "Sklave im Silberbergwerk", "Sohn eines Bürgers, zehn Jahre", "Weberin aus Athen"] }],
	["gpg5-demokratie", 0, { "Athen damals": ["Bürger stimmen selbst über Krieg ab.", "Frauen dürfen nicht mitbestimmen."], "Deutschland heute": ["Abgeordnete beschließen Gesetze.", "Alle Staatsbürger ab 18 dürfen wählen."], beides: ["Die Mehrheit entscheidet.", "Wer mitbestimmt, darf frei reden."] }],
	["gpg5-klassensprecher", 0, { zuerst: ["Wer kandidieren möchte, meldet sich"], dann: ["Die Kandidaten stellen ihre Ideen vor"], danach: ["Alle schreiben geheim einen Namen auf"], "als Viertes": ["Die Stimmzettel werden offen gezählt"], "zum Schluss": ["Die gewählte Person nimmt die Wahl an"] }],
	["gpg5-familienformen", 0, { "Ein-Eltern-Familie": ["Emil lebt bei seiner Mutter und besucht den Vater."], Patchworkfamilie: ["Zoe lebt mit Mutter, neuem Partner und dessen Söhnen."], Regenbogenfamilie: ["Finn hat zwei Mütter."], "drei Generationen": ["Bei Ayşe wohnen Oma und Opa mit im Haus."], Pflegefamilie: ["Lukas lebt bei einer Familie, die ihn betreut."] }],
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
	it("accepts a card only where the facts allow it", () => {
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
		for (const [id, i, expected] of FACTS)
			expect(cards(id, i), `${id} ${i}`).toEqual(
				Object.fromEntries(
					Object.entries(expected).map(([zone, texts]) => [
						zone,
						[...texts].sort(),
					]),
				),
			);
	});
});

describe("practice tasks", () => {
	const tasks = STUDIO.flatMap((s) =>
		([1, 2] as Level[]).map((level) => ({
			id: s.id,
			level,
			list: practiceTasks(lessonOf(s.id), level),
		})),
	);
	it.each(tasks)("$id level $level: at least three different tasks", ({
		list,
	}) => {
		expect(list.length).toBeGreaterThanOrEqual(3);
		expect(new Set(list.map((t) => t.id)).size).toBe(list.length);
		expect(new Set(list.map((t) => t.question)).size).toBe(list.length);
	});
	it.each(tasks)("$id level $level: accepts only the right answer", ({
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
	it("helps on level 1 and leaves level 2 to the child", () => {
		for (const { level, list } of tasks)
			for (const task of list) expect(Boolean(task.tip)).toBe(level === 1);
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
		return way.spots.map((_, i) =>
			["0", ...way.spots.slice(0, i + 1).map((s) => s.id)].join(" "),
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
			...pieces.map((p) => (p.picture ? undefined : p.look)),
			...rounds.flatMap((r) => (r.kind === "mixer" && !r.picture ? (r.looks ?? []) : [])),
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
		// A look the child cannot reach alone is an extra one with its own drawing.
		const seen = looks.map((look) => pictureHtml(picture, look));
		const reachable = new Set(looks.flatMap((look) => look.split(" ")));
		for (const look of used)
			if (!look.split(" ").every((part) => reachable.has(part)))
				expect(seen).not.toContain(pictureHtml(picture, look));
		// The picture answers: the first touch already changes what is shown.
		expect(new Set(seen).size).toBe(looks.length);
	});
	it("shows every part of its further pictures somewhere", () => {
		const others = new Map<string, Set<string>>();
		const uses = (picture: Picture | undefined, looks: string[]) => {
			if (!picture) return;
			const parts = others.get(picture.art) ?? new Set<string>();
			for (const look of looks) for (const part of look.split(" ")) parts.add(part);
			others.set(picture.art, parts);
		};
		for (const { pieces, rounds } of STUDIO) {
			for (const p of pieces) uses(p.picture, [p.look ?? "0"]);
			for (const r of rounds) {
				if (r.kind === "spot") uses(r.picture, [r.look, ...r.targets.map((t) => t.id)]);
				if (r.kind === "tune")
					uses(r.picture, settings(r.controls).map((setting) => lookOf(r, setting)));
				if (r.kind === "mixer") uses(r.picture, r.looks ?? ["0"]);
			}
		}
		for (const [art, used] of others)
			for (const part of partsOf(art)) expect([...used]).toContain(part);
	});
	const drawings: { id: string; picture: Picture }[] = drawn.flatMap((s) => [
		{ id: s.id, picture: s.picture },
		...s.rounds.flatMap((r, i) =>
			(r.kind === "spot" || r.kind === "tune" || r.kind === "mixer") && r.picture
				? [{ id: `${s.id}, round ${i + 1}`, picture: r.picture }]
				: [],
		),
		...s.pieces.flatMap((p) =>
			p.picture ? [{ id: `${s.id}, ${p.title}`, picture: p.picture }] : [],
		),
	]);
	it("keeps every word card inside its picture", () => {
		const cards =
			/translate\((\S+) (\S+)\)"><rect x="(\S+)" y="-29" width="(\S+)" height="58"[^>]*\/><text[^>]*>([^<]*)/g;
		let count = 0;
		for (const { id, picture } of drawings)
			for (const [, x, y, left, width, word] of picture.art.matchAll(cards)) {
				count++;
				const from = Number(x) + Number(left);
				expect(from, `${id}: ${word}`).toBeGreaterThan(2);
				expect(from + Number(width), `${id}: ${word}`).toBeLessThan(798);
				expect(Number(y), `${id}: ${word}`).toBeGreaterThanOrEqual(33);
				expect(Number(y), `${id}: ${word}`).toBeLessThanOrEqual(367);
			}
		expect(count).toBeGreaterThan(150);
	});
	it("letters its drawings large enough for a small phone", () => {
		// 40 units are more than 14 pixels in a picture 288 pixels wide.
		for (const { id, picture } of drawings)
			for (const [, size] of picture.art.matchAll(/font-size="([\d.]+)"/g))
				expect(Number(size), id).toBeGreaterThanOrEqual(35);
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
	it("marks terms in pairs", () => {
		for (const text of strings(STUDIO))
			expect((text.match(/\*/g) ?? []).length % 2).toBe(0);
	});
	it("keeps the words before the first action short", () => {
		for (const s of STUDIO)
			expect(s.hook.split(/\s+/).length).toBeLessThanOrEqual(20);
	});
	it("gives every level three tasks of at least two kinds", () => {
		for (const lesson of LESSONS)
			for (const level of [1, 2] as Level[]) {
				const tasks = practiceTasks(lesson, level);
				expect(tasks.length).toBeGreaterThanOrEqual(3);
				expect(
					new Set(tasks.map((task) => task.kind)).size,
					`${lesson.id} ${level}`,
				).toBeGreaterThan(1);
			}
	});
	it("keeps every explanation to a few sentences", () => {
		for (const s of STUDIO)
			for (const piece of s.pieces)
				expect(piece.text.split(/\s+/).length).toBeLessThanOrEqual(32);
	});
});

function solveLevel(progress: Progress, lesson: Lesson, level: Level): void {
	for (const task of practiceTasks(lesson, level))
		recordTask(progress, lesson.id, level, task.id);
}
describe("stars and stored progress", () => {
	const story = lessonOf("gpg5-kontinente");

	it("gives stars only for solved tasks", () => {
		const progress = freshProgress();
		expect(starsOf(progress, story)).toEqual([false, false, false]);
		for (const goal of [1, 2]) recordGoal(progress, story.id, goal);
		expect(starsOf(progress, story)).toEqual([false, false, false]);
		recordGoal(progress, story.id, 3);
		expect(starsOf(progress, story)).toEqual([true, false, false]);
		expect(isComplete(progress, story.id)).toBe(false);
		solveLevel(progress, story, 1);
		expect(starsOf(progress, story)).toEqual([true, true, false]);
		expect(isComplete(progress, story.id)).toBe(true);
		solveLevel(progress, story, 2);
		expect(starsOf(progress, story)).toEqual([true, true, true]);
	});
	it("keeps every mark and text stored before the redesign", () => {
		const text = "Die Erde hat sieben Kontinente und fünf Ozeane.";
		const ids = LESSONS.map((l) => l.id);
		const old = {
			resetAt: 0,
			activeLessonId: ids[3],
			level: 2,
			quizDone: ids,
			workshopDone: ids,
			writingDone: ids.map((id) => writingKey(id, 1)),
			drafts: Object.fromEntries(ids.map((id) => [writingKey(id, 1), text])),
		};
		const progress = parseProgress(JSON.stringify(old));
		expect(progress).toEqual({ ...old, earlier: ids, goals: [], solved: [] });
		for (const lesson of LESSONS) {
			expect(isComplete(progress, lesson.id)).toBe(true);
			// A lesson finished in the first version already has two stars.
			expect(starsOf(progress, lesson)).toEqual([true, true, false]);
		}
	});
	it("keeps a finished lesson finished when the level changes", () => {
		for (const level of [1, 2] as Level[]) {
			const progress = freshProgress();
			progress.level = level;
			for (const goal of [1, 2, 3]) recordGoal(progress, story.id, goal);
			solveLevel(progress, story, level);
			expect(isComplete(progress, story.id)).toBe(true);
			progress.level = level === 1 ? 2 : 1;
			expect(isComplete(progress, story.id)).toBe(true);
			expect(completion(progress).completed).toBe(1);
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
		recordTask(two, story.id, 2, "t1");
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

describe("the trail", () => {
	const page = (done: string[], more: Partial<TrailState> = {}) =>
		trailHtml({
			stages: STAGES,
			lessons: LESSONS,
			done: (id) => done.includes(id),
			begun: done.length > 0,
			stars: () => "",
			next: LESSONS[0],
			open: String(STAGES[0].lb),
			notice: "",
			levelSelect: "",
			...more,
		});
	const count = (html: string, part: string) => html.split(part).length - 1;
	it("has one stone for every lesson, each inside its area and apart from the others", () => {
		expect(STONES).toHaveLength(LESSONS.length);
		LESSONS.forEach((lesson, i) => {
			const [x, y] = STONES[i];
			const { from, to } = AREAS[lesson.lb];
			expect(y).toBeGreaterThan(from);
			expect(y).toBeLessThan(to);
			expect(x).toBeGreaterThanOrEqual(24);
			expect(x).toBeLessThanOrEqual(396);
			for (const [ox, oy] of STONES.slice(0, i))
				expect(Math.hypot(x - ox, y - oy)).toBeGreaterThan(40);
		});
	});
	it("lists every lesson once and opens one area", () => {
		const html = page([]);
		for (const lesson of LESSONS)
			expect(
				count(html, `class="lesson-link " data-lesson="${lesson.id}"`),
			).toBe(1);
		expect(count(html, '<section class="stage"')).toBe(STAGES.length);
		expect(count(html, '" hidden>')).toBe(STAGES.length - 1);
	});
	it("introduces the two companions once and then says where to go on", () => {
		const first = page([]);
		expect(first).toContain("Ich bin Samira");
		expect(first).toContain("ich bin Toni");
		expect(first).toContain("Los geht’s");
		const later = page([LESSONS[0].id], { next: LESSONS[1] });
		expect(later).not.toContain("Ich bin Samira");
		expect(later).toContain("Weiter");
	});
	it("puts one find on its stone and on the time line for every finished lesson", () => {
		expect(count(page([]), 'class="find-card"')).toBe(0);
		const html = page(LESSONS.map((l) => l.id));
		expect(count(html, 'class="find-card"')).toBe(LESSONS.length);
		expect(html).not.toMatch(/NaN|undefined/);
	});
	it("sorts the time line from the oldest to today", () => {
		const names = [...LESSONS].sort(byTime).map((l) => FINDS[l.id].name);
		const order = ["glühende Erde", "Faustkeil", "Tongefäß", "Nilboot", "Ölkranz", "Tonscherbe", "Wachturm", "Adlermünze", "Staudamm", "Rampe"];
		expect(names.filter((n) => order.includes(n))).toEqual(order);
	});
	it("shows the new find on arrival and says when an area is complete", () => {
		const own = LESSONS.filter((l) => l.lb === 1);
		const one = page([own[0].id], { arrival: own[0], next: own[1] });
		expect(one).toContain(`Gefunden: ${FINDS[own[0].id].name}!`);
		const last = own[own.length - 1];
		expect(page(own.map((l) => l.id), { arrival: last })).toContain("alles gefunden!");
	});
	it("gives every lesson an own find with a drawing and a short line", () => {
		expect(new Set(Object.values(FINDS).map((f) => f.name)).size).toBe(LESSONS.length);
		expect(new Set(Object.values(ICONS)).size).toBe(LESSONS.length);
		for (const studio of STUDIO) {
			const html = findCard(lessonOf(studio.id), studio);
			expect(html).toContain(FINDS[studio.id].name);
			expect(html).not.toMatch(/NaN|undefined/);
			expect(studio.note.split(/\s+/).length, studio.id).toBeLessThanOrEqual(12);
			expect(studio.topic.split(/\s+/).length, studio.id).toBeLessThanOrEqual(9);
		}
	});
});

describe("the picture of the society of Egypt", () => {
	it("draws the farmers as the widest layer and the unfree as a small group", () => {
		const { art } = studioLesson("gpg5-pyramide").picture;
		// The five layers come first, from the top to the bottom.
		const layers = [...art.matchAll(/<path d="M([\d.]+) \d+H([\d.]+)L([\d.]+) \d+H([\d.]+)Z"/g)]
			.slice(0, 10)
			.map((m) => m.slice(1).map(Number));
		const widths = layers.filter((_, i) => i % 2 === 0).map((xs) => Math.max(...xs) - Math.min(...xs));
		expect(widths).toHaveLength(5);
		for (let i = 1; i < 5; i++) expect(widths[i]).toBeGreaterThan(widths[i - 1]);
		const unfree = Number(/<rect x="198" y="350" width="(\d+)"/.exec(art)?.[1]);
		expect(unfree).toBeGreaterThan(0);
		expect(unfree).toBeLessThan(widths[4] / 3);
		expect(lessonOf("gpg5-pyramide").quiz.answer).toBe("die Bauern");
	});
});
