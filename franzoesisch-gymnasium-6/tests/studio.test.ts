import { describe, expect, it, vi } from "vitest";
import cell from "../cell.json";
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
} from "../src/storage/progress";
import { STUDIO_LESSONS as STUDIO } from "../src/studio/content";
import { enableDrag } from "../src/studio/drag";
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
import { plain } from "../src/studio/rich";
import { type Picture, pictureHtml } from "../src/studio/scenes/picture";
import {
	bonusTasks,
	isBonus,
	requiredTasks,
	solvedKey,
	starsOf,
	taskRow,
} from "../src/studio/stars";
import { STOPS } from "../src/studio/stops";
import { ticket } from "../src/studio/ticket";
import type {
	Control,
	Explore,
	Round,
	ShuntRound,
	TuneRound,
	Wagon,
} from "../src/studio/types";
import type { Lesson } from "../src/types";
import { PageNode } from "./mini-page";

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
const departures = (round: ShuntRound): string[][] => {
	const green = allOrders(round.wagons.map((w) => w.id)).filter(
		(order) =>
			signalFor(round.core, order) === "go" &&
			(!round.requiredStarts?.length ||
				round.requiredStarts.includes(order[0])),
	);
	return [...new Map(green.map((order) => [order[0], order])).values()];
};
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

/** Independent French grammar pin table for Grade 6 1. Fremdsprache rounds. */
const GRAMMAR: [string, number, Record<string, string[]>][] = [
	["f6-1-nombres", 0, { "Mit -s": ["deux cents", "deux millions"], "Ohne -s": ["deux cent un", "trois mille"] }],
	["f6-1-accord", 1, { "Meist vor dem Nomen": ["beau / belle", "grand / grande", "petit / petite"], "Meist hinter dem Nomen": ["blanc / blanche", "vert / verte"] }],
	["f6-1-demonstratifs", 0, { "ce (m. Kons.)": ["vélo"], "cet (m. Vokal/h)": ["arbre", "hôtel"], "cette (f. Sg.)": ["adresse"], "ces (Plural)": ["chaussures"] }],
	["f6-1-negation", 0, { "nicht mehr": ["ne … plus"], "nie": ["ne … jamais"], "nichts": ["ne … rien"] }],
	["f6-1-relatifs", 0, { "qui (handelt)": ["La fille qui parle est Zoé.", "Le bus qui arrive est plein."], "que / qu’ (Objekt)": ["Le film qu’elle regarde.", "Le livre que Zoé lit est drôle."], "où (Ort)": ["Voilà le parc où je joue."] }],
	["f6-1-verbes-ir", 1, { "Muster finir": ["ils finissent", "nous finissons", "vous finissez"], "Muster sortir": ["je sors", "nous sortons"] }],
	["f6-1-verbes-utiles", 0, { "savoir": ["je sais", "nous savons"], "mettre": ["ils mettent", "nous mettons"], "ouvrir": ["nous ouvrons", "tu ouvres"] }],
	["f6-1-objets-directs", 0, { "le (m. Sg.)": ["le train (prendre)"], "la (f. Sg.)": ["la carte (prendre)"], "l’ (vor Vokal)": ["la radio (écouter)", "le livre (ouvrir)"], "les (Plural)": ["les horaires (montrer)"] }],
	["f6-1-objets-indirects", 0, { "Ohne à (le/la/les)": ["Je regarde mon ami.", "Je vois les filles."], "Mit à (lui/leur)": ["Je parle à mes amis.", "Je téléphone à Léa."] }],
	["f6-1-disjoints", 0, { "mit dir (Tom)": ["toi"], "avec Zoé": ["elle"], "avec Malik et Tom": ["eux"], "avec Sarah et Lina": ["elles"] }],
	["f6-1-avoir-passe", 1, { "mettre": ["mis"], "prendre": ["pris"], "lire": ["lu"], "ouvrir": ["ouvert"] }],
	["f6-1-etre-passe", 1, { "Malik est …": ["arrivé"], "Lina est …": ["arrivée"], "Malik et Lina sont …": ["arrivés"], "Lina et Zoé sont …": ["arrivées"] }],
	["f6-1-ville", 1, { "Paris": ["la Seine · en métro"], "Lyon": ["le Rhône et la Saône"], "Nantes": ["la Loire · en tram"], "Dorf (Bretagne)": ["en car · près du port"] }],
	["f6-1-restaurant", 0, { "Entrée (Vorspeise)": ["soupe de légumes"], "Plat (Hauptgericht)": ["crêpe au fromage"], "Dessert (Nachtisch)": ["salade de fruits"] }],
	["f6-1-sons", 0, { "/y/ oder /u/": ["roue", "rue"], "Nasalvokal": ["bon", "vin"], "Akzent (é / ù)": ["l’école", "où"] }],
];

describe("workshop rounds", () => {
	it("gives every lesson of the package exactly one step-by-step form", () => {
		expect(STUDIO).toHaveLength(28);
		expect(STUDIO.map((s) => s.id).sort()).toEqual(
			LESSONS.map((l) => l.id).sort(),
		);
	});
	it.each(rounds)("$name: open at the start, reachable at the end", ({
		round,
	}) => {
		const states = play(round);
		expect(roundDone(round, states[0])).toBe(false);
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
	it("varies actions across the three rounds of each lesson", () => {
		for (const s of STUDIO) {
			const kinds = new Set(s.rounds.map((r) => r.kind));
			expect(kinds.size, s.id).toBeGreaterThanOrEqual(2);
		}
	});
	it("accepts a card only where French grammar allows it", () => {
		const cards = (id: string, i: number) => {
			const round = STUDIO.find((s) => s.id === id)?.rounds[i];
			if (round?.kind !== "place") throw new Error(`No cards in ${id} ${i}`);
			return Object.fromEntries(
				round.zones.map((zone) => [
					zone.label.replace(/[*­]/g, ""),
					round.cards
						.filter((c) => c.zone === zone.id)
						.map((c) => c.text.replace(/\*/g, ""))
						.sort(),
				]),
			);
		};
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
	it("shows the referenced picture in every round that asks about a map, photo, board, poster, menu, form, comic or pictures", () => {
		const mustShowPicture =
			/(?:^|[^\p{L}])(Foto|Photo|Karte|Karten|Plan|Plakat|Tafel|Formular|Wetterkarte|Balkengrafik|Comic|Bild|Bilder|Bildern|Bildebenen|Skizze|Case 2)(?=$|[^\p{L}])/iu;
		for (const s of STUDIO) {
			s.rounds.forEach((r, i) => {
				const texts = [r.title, r.prompt];
				if (r.kind === "mixer")
					texts.push(...r.lines.flatMap((l) => [l.before, l.after]));
				if (r.kind === "talk") texts.push(...r.turns.map((t) => t.says));
				if (!mustShowPicture.test(texts.join(" "))) return;
				const hasPicture =
					r.kind === "spot" ||
					r.kind === "tune" ||
					(r.kind === "mixer" && Boolean(r.looks)) ||
					(r.kind === "place" && r.look !== undefined) ||
					(r.kind === "talk" && r.look !== undefined);
				expect(
					hasPicture,
					`${s.id} round ${i + 1} (${r.kind}) must show its picture`,
				).toBe(true);
			});
		}
		// Specific review regressions: three scenes that must show their picture/ingredients
		expect((STUDIO.find((s) => s.id === "f6-1-weekend")?.rounds[0] as { look?: string })?.look).toBe("cards");
		expect((STUDIO.find((s) => s.id === "f6-1-restaurant")?.rounds[2] as { look?: string })?.look).toBe("card");
		expect((STUDIO.find((s) => s.id === "f6-1-accord")?.rounds[2] as { looks?: string[] | null })?.looks).toBeTruthy();
	});
	it("marks German dialogue lines with ~ so French TTS never speaks German", () => {
		const germanTalk =
			/\b(Wann|Wohin|Entschuldigung|Danke|Kann|Haben|Ich komme|Muss ich|Und wie|Und was|Gut zu wissen|Vielen Dank|Super, dann|Guter Plan)\b/i;
		for (const s of STUDIO)
			for (const r of s.rounds)
				if (r.kind === "talk")
					for (const line of [...r.turns.map((t) => t.says), r.last])
						if (germanTalk.test(line))
							expect(line.startsWith("~"), `${s.id}: ${line}`).toBe(true);
	});
});

describe("the sentence train", () => {
	const wagons: Wagon[] = [
		{ id: "s", role: "subject", start: "Je", mid: "je" },
		{ id: "v", role: "verb", start: "Rentre", mid: "rentre" },
		{
			id: "t",
			role: "time",
			start: "À seize heures,",
			mid: "à seize heures",
		},
	];
	const core = ["s", "v"];

	it("keeps subject and verb together and lets time lead or follow", () => {
		const orders = allOrders(wagons.map((w) => w.id));
		expect(
			orders
				.filter((o) => signalFor(core, o) === "go")
				.map((o) => o.join(""))
				.sort(),
		).toEqual(["svt", "tsv"]);
		expect(sentenceOf(wagons, [..."tsv"])).toBe("À seize heures, je rentre.");
		expect(sentenceOf(wagons, [..."svt"])).toBe("Je rentre à seize heures.");
	});
	it("requires exact starting wagons when requiredStarts is set (f6-1-routine)", () => {
		const routine = STUDIO.find((s) => s.id === "f6-1-routine");
		const round = routine?.rounds[1];
		if (!round || round.kind !== "shunt") throw new Error("missing shunt");
		expect(round.requiredStarts).toEqual(["s", "t"]);
		const start = startRound(round);
		if (start.kind !== "shunt") throw new Error("state");
		const first = depart(round, { ...start, order: ["s", "v", "t"] });
		expect(first.ok).toBe(true);
		expect(first.fresh).toBe(true);
		expect(roundDone(round, first.state)).toBe(false);
		const repeat = depart(round, { ...first.state, order: ["s", "v", "t"] });
		expect(repeat.fresh).toBe(false);
		const second = depart(round, { ...repeat.state, order: ["t", "s", "v"] });
		expect(roundDone(round, second.state)).toBe(true);
	});
	it("moves a wagon without losing one", () => {
		const order = ["a", "b", "c"];
		expect(moveWagon(order, "c", 0)).toEqual(["c", "a", "b"]);
		expect(moveWagon(order, "a", -1)).toEqual(order);
		expect(moveWagon(order, "a", 9)).toEqual(["b", "c", "a"]);
	});
});

describe("pointer drag without swallowing the next tap", () => {
	it("suppresses only the synthetic drag-end click, never the next tap after a wrong drop or pointercancel", async () => {
		const root = new PageNode("div");
		const card = new PageNode("button");
		card.className = "card";
		const zone = new PageNode("div");
		zone.className = "zone";
		root.append(card);
		root.append(zone);
		let clicks = 0;
		card.addEventListener("click", () => clicks++);
		const drops: [PageNode, PageNode][] = [];
		const win = new EventTarget();
		vi.stubGlobal("document", { elementFromPoint: () => zone });
		vi.stubGlobal("addEventListener", win.addEventListener.bind(win));
		vi.stubGlobal("removeEventListener", win.removeEventListener.bind(win));
		enableDrag(root as unknown as HTMLElement, {
			items: ".card",
			targets: ".zone",
			drop: (item, target) =>
				drops.push([item as unknown as PageNode, target as unknown as PageNode]),
		});
		const pointer = (type: string, x: number, y: number) =>
			Object.assign(new Event(type, { cancelable: true }), {
				button: 0,
				pointerId: 1,
				clientX: x,
				clientY: y,
			});
		card.dispatchEvent(pointer("pointerdown", 10, 10));
		win.dispatchEvent(pointer("pointermove", 40, 10));
		win.dispatchEvent(pointer("pointerup", 40, 10));
		expect(drops).toHaveLength(1);
		await new Promise((r) => setTimeout(r, 10));
		card.click();
		expect(clicks).toBe(1);
		card.dispatchEvent(pointer("pointerdown", 10, 10));
		win.dispatchEvent(pointer("pointermove", 40, 10));
		win.dispatchEvent(pointer("pointercancel", 40, 10));
		await new Promise((r) => setTimeout(r, 10));
		card.click();
		expect(clicks).toBe(2);
		vi.unstubAllGlobals();
	});
});

describe("practice tasks", () => {
	const tasks = STUDIO.map((s) => ({
		id: s.id,
		lesson: lessonOf(s.id),
		list: taskRow(lessonOf(s.id)),
	}));
	it.each(tasks)(
		"$id: six distinct tasks in one row (4 required + 2 bonus)",
		({ list }) => {
			expect(list).toHaveLength(6);
			expect(new Set(list.map((t) => t.id)).size).toBe(list.length);
			expect(new Set(list.map((t) => t.question)).size).toBe(list.length);
		},
	);
	it.each(tasks)("$id: accepts only the right answer", ({ id, list }) => {
		for (const task of list) {
			if (task.kind === "choice") {
				expect(solves(task, task.answer)).toBe(true);
				for (const wrong of task.wrong) expect(solves(task, wrong)).toBe(false);
				const options = optionsOf(id + task.id, task.answer, task.wrong);
				expect(new Set(options).size).toBe(task.wrong.length + 1);
				expect(task.hints).toHaveLength(task.wrong.length);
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
	it("gives required tasks a tip and leaves bonus tasks without upfront tips", () => {
		for (const { lesson, list } of tasks)
			list.forEach((task, page) => {
				expect(Boolean(task.tip), `${lesson.id}#${page}`).toBe(
					!isBonus(lesson, page),
				);
			});
	});
});

describe("pictures", () => {
	const drawn = STUDIO;
	const looksOf = (way: Explore): string[] => {
		if (way.kind === "beats")
			return Array.from({ length: way.calls.length + 1 }, (_, i) => `${i}`);
		if (way.kind === "choose")
			return ["0", ...way.options.map((_, i) => `${i + 1}`)];
		if (way.kind === "slide") return way.stops.map((_, i) => `${i}`);
		if (way.kind === "tune")
			return [
				...new Set(
					settings(way.controls).map((setting) => lookOf(way, setting)),
				),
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
	it("draws a unique picture for every lesson", () => {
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
		const places = rounds.flatMap((r) =>
			r.kind === "place" && r.look !== undefined && !r.picture ? [r.look] : [],
		);
		const talks = rounds.flatMap((r) =>
			r.kind === "talk" && r.look !== undefined && !r.picture ? [r.look] : [],
		);
		const every = (r: TuneRound) =>
			settings(r.controls).map((setting) => lookOf(r, setting));
		const used = [
			finalLook,
			...pieces.map((p) => (p.kind === "text" ? p.look : undefined)),
			...rounds.flatMap((r) => (r.kind === "mixer" ? (r.looks ?? []) : [])),
			...own.map((r) => r.look),
			...places,
			...talks,
			...tunes.filter((r) => !r.picture).flatMap(every),
		].filter((look): look is string => look !== undefined);
		expect(finalLook).toBeTruthy();
		for (const look of used)
			expect(look, `${picture.label}: look "${look}" must use spaces, never "+"`).not.toContain("+");
		const known = new Set(
			[
				...looks,
				...used,
				...own.flatMap((r) => r.targets.map((t) => t.id)),
			].flatMap((look) => look.split(" ")),
		);
		const parts = partsOf(picture.art).filter((part) => !/^\d$/.test(part));
		expect(parts.filter((part) => !known.has(part))).toEqual([]);
		for (const round of tunes) {
			const reach = new Set(every(round).flatMap((look) => look.split(" ")));
			for (const part of partsOf(round.picture?.art ?? ""))
				expect([...reach]).toContain(part);
		}
		const seen = looks.map((look) => pictureHtml(picture, look));
		expect(new Set(seen).size).toBe(looks.length);
	});
	const drawings: { id: string; picture: Picture }[] = drawn.flatMap((s) => [
		{ id: s.id, picture: s.picture },
		...s.rounds.flatMap((r, i) =>
			(r.kind === "spot" ||
				r.kind === "tune" ||
				r.kind === "place" ||
				r.kind === "talk") &&
			r.picture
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
	it("letters its drawings at least 36 units high for a 320px phone screen", () => {
		for (const { id, picture } of drawings)
			for (const [, size] of picture.art.matchAll(/font-size="([\d.]+)"/g))
				expect(Number(size), id).toBeGreaterThanOrEqual(36);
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
	it.each(drawn)(
		"$id: the first step can be finished and every place reached",
		({ explore, rounds }) => {
			if (explore.kind === "beats")
				expect(explore.captions).toHaveLength(explore.calls.length + 1);
			if (explore.kind === "choose")
				expect(explore.options.length).toBeGreaterThanOrEqual(2);
			if (explore.kind === "slide") {
				expect(explore.goal).toBeGreaterThan(0);
				expect(explore.goal).toBeLessThan(explore.stops.length);
			}
			const targets = rounds.flatMap((r) =>
				r.kind === "spot" ? r.targets : [],
			);
			for (const spot of explore.kind === "finds"
				? [...explore.spots, ...targets]
				: targets) {
				const r = spot.r ?? 52;
				expect(spot.x - r).toBeGreaterThanOrEqual(-12);
				expect(spot.x + r).toBeLessThanOrEqual(812);
				expect(spot.y - r).toBeGreaterThanOrEqual(-12);
				expect(spot.y + r).toBeLessThanOrEqual(412);
			}
			if (explore.kind === "tune") {
				expect(explore.goal(explore.start)).toBe(false);
				expect(settings(explore.controls).some(explore.goal)).toBe(true);
				for (const setting of settings(explore.controls))
					expect(explore.read(setting)).not.toMatch(/undefined|NaN/);
			}
		},
	);
});

describe("text rules and ZAM card coverage", () => {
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
	it("marks French words in German sentences in pairs", () => {
		for (const text of strings(STUDIO))
			expect((text.match(/\*/g) ?? []).length % 2).toBe(0);
	});
	it("keeps the words before the first action short", () => {
		for (const s of STUDIO)
			expect(s.hook.split(/\s+/).length, s.id).toBeLessThanOrEqual(20);
	});
	it("puts a card, chip or starter for a German word on the right shelf (~)", () => {
		const items = STUDIO.flatMap((s) => [
			...s.pieces.flatMap((p) =>
				p.kind === "text"
					? (p.chips ?? []).flat().map((chip) => ({
							where: `${s.id} chip`,
							text: chip.text,
						}))
					: [],
			),
			...s.starts.map((text) => ({ where: `${s.id} start`, text })),
			...s.rounds.flatMap((r) =>
				r.kind === "place"
					? r.cards.map((c) => ({ where: `${s.id} card`, text: c.text }))
					: r.kind === "talk"
						? r.turns.flatMap((t) =>
								t.options.map((o) => ({ where: `${s.id} talk`, text: o.text })),
							)
						: r.kind === "mixer"
							? r.lines.flatMap((l) =>
									l.options.map((o) => ({
										where: `${s.id} mixer`,
										text: o.text,
									})),
								)
							: [],
			),
			...[s.extra, ...s.bonus].flatMap((t) =>
				t.kind === "choice"
					? [t.answer, ...t.wrong].map((text) => ({
							where: `${s.id} ${t.id}`,
							text,
						}))
					: t.kind === "tap"
						? t.segments.map((text) => ({
								where: `${s.id} ${t.id}`,
								text,
							}))
						: [],
			),
		]);
		const german =
			/\b(und|nicht|der|die|das|ist|ein|eine|kein|weil|für|neu|Was|Wann|Wo|Thema|Termin|Ort|Sprechblase|Abdecken|Abrufen|Durchgang|Vokabelanhang|Lernheft|Gemeinsam|Unterricht|Freizeit|Atlantik|Zug|jetzt|Neuer|Uhr|Gleis|Teig|Akzente|Karte|Abfahrt|Morgen|decke|Korrigiert)\b|[äöüß]|^↔$/;
		for (const { where, text } of items)
			if (german.test(text))
				expect(text, `${where}: "${text}"`).toMatch(/^~/);
	});
	it("keeps every explanation piece concise", () => {
		for (const s of STUDIO)
			for (const piece of s.pieces)
				expect(
					piece.text.split(/\s+/).length,
					`${s.id}: ${piece.title}`,
				).toBeLessThanOrEqual(38);
	});
	it("teaches every ZAM card answer visibly in the lesson's pieces, takeaway or tasks", () => {
		const fold = (s: string) =>
			plain(s)
				.toLowerCase()
				.replace(/[’']/g, "'")
				.replace(/[^a-zäöüßéèêëàâùûüîïôçœ0-9]+/g, " ");
		const stop = new Set(
			"der die das ein eine einen einem einer und oder mit von vor nach bei zum zur für ist sind heißt bedeutet steht wird werden man dich dein deine zum beispiel etwa".split(
				" ",
			),
		);
		for (const atom of cell.atoms) {
			const lesson = lessonOf(atom.slug);
			const studio = STUDIO.find((s) => s.id === atom.slug)!;
			const visible = fold(
				[
					studio.found,
					lesson.takeaway,
					...studio.pieces.flatMap((p) =>
						p.kind === "text"
							? [p.title, p.text, ...(p.chips ?? []).flat().map((c) => c.text)]
							: [p.title, p.text],
					),
					...taskRow(lesson).flatMap((t) => [
						t.question,
						t.explain,
						t.kind === "choice"
							? t.answer
							: t.kind === "type"
								? t.answers.join(" ")
								: t.segments.join(" "),
					]),
				].join(" "),
			);
			for (const item of atom.practice_items) {
				const words = fold(item.concept)
					.trim()
					.split(/\s+/)
					.filter((w) => w.length >= 2 && !stop.has(w));
				const hits = words.filter((w) => visible.includes(w));
				expect(
					hits.length,
					`${atom.slug}: ZAM card "${item.question}" -> "${item.concept}" missing from visible lesson text`,
				).toBeGreaterThanOrEqual(Math.max(1, Math.ceil(words.length * 0.65)));
			}
		}
	});
	it("keeps the listening piece on all three listening lessons", () => {
		for (const lesson of LESSONS)
			expect(
				STUDIO.find((s) => s.id === lesson.id)?.pieces.some(
					(p) => p.kind === "listen",
				),
				lesson.id,
			).toBe(Boolean(lesson.listening));
	});
});

describe("stars, tickets and journey map", () => {
	it("earns workshop, required and bonus stars cleanly without mixing them", () => {
		const p: Progress = freshProgress();
		const l = lessonOf("f6-1-routine");
		expect(starsOf(p, l)).toEqual([false, false, false]);
		for (const g of [1, 2, 3]) recordGoal(p, l.id, g);
		expect(starsOf(p, l)).toEqual([true, false, false]);
		for (const t of requiredTasks(l)) recordTask(p, l.id, "1", t.id);
		expect(starsOf(p, l)).toEqual([true, true, false]);
		expect(isComplete(p, l.id)).toBe(true);
		for (const b of bonusTasks(l)) recordTask(p, l.id, "bonus", b.id);
		expect(starsOf(p, l)).toEqual([true, true, true]);
	});
	it("requires listening confirmation on listening lessons", () => {
		const p = freshProgress();
		const l = lessonOf("f6-1-meteo");
		for (const g of [1, 2, 3]) recordGoal(p, l.id, g);
		for (const t of requiredTasks(l)) recordTask(p, l.id, "1", t.id);
		expect(isComplete(p, l.id)).toBe(false);
		setPartnerListening(p, l.id, true);
		expect(isComplete(p, l.id)).toBe(true);
	});
	it("renders stamped travel tickets and the eight-stop continuation map", () => {
		const p = freshProgress();
		const l = lessonOf("f6-1-routine");
		const card = ticket(l, STUDIO[0]);
		expect(card).toContain("Nantes");
		expect(card).toContain("diary-page ticket");
		const state: JourneyState = {
			stages: STAGES,
			lessons: LESSONS,
			done: (id) => isComplete(p, id),
			stars: () => "",
			next: l,
			begun: false,
			open: l.stage,
			notice: "",
		};
		const html = journeyHtml(state);
		expect(html).toContain("Zweite Etappe durch Frankreich");
		for (const stop of Object.values(STOPS)) expect(html).toContain(stop.name);
		expect(completion(p)).toEqual({ completed: 0, total: 28, percent: 0 });
		expect(solvedKey(l.id, "bonus", "b1")).toBe("f6-1-routine:bonus:b1");
	});
	it("persists studio goals and solved tasks across reload", () => {
		const store = new Map<string, string>();
		vi.stubGlobal("localStorage", {
			getItem: (k: string) => store.get(k) ?? null,
			setItem: (k: string, v: string) => void store.set(k, v),
		});
		const p = loadProgress();
		const base = structuredClone(p);
		recordGoal(p, "f6-1-routine", 1);
		recordTask(p, "f6-1-routine", "bonus", "b1");
		expect(saveProgress(p, base)).toBe(true);
		const reloaded = parseProgress(store.get(STORAGE_KEY) ?? null);
		expect(reloaded.goals).toContain("f6-1-routine:1");
		expect(reloaded.solved).toContain("f6-1-routine:bonus:b1");
		vi.unstubAllGlobals();
	});
});
