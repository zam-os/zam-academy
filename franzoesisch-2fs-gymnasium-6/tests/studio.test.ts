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
import { STUDIO } from "../src/studio/content";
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
import { postcard } from "../src/studio/postcard";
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
			(!round.requiredStarts?.length || round.requiredStarts.includes(order[0])),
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

/** Independent French grammar pin table covering core & Grade 6 2FS-only rounds. */
const GRAMMAR: [string, number, Record<string, string[]>][] = [
	["f6-2-sons", 0, { "/y/ wie ü": ["salut", "tu", "une"], "/u/ wie u": ["bonjour", "nous", "vous"] }],
	["f6-2-nombres", 1, { "60 + 10": ["soixante-dix"], "60 + 12": ["soixante-douze"], "4 · 20": ["quatre-vingts"], "4 · 20 + 10": ["quatre-vingt-dix"], "10 · 10": ["cent"] }],
	["f6-2-articles", 0, { "le": ["livre", "stylo"], "la": ["table", "trousse"], "l’": ["école"], "les": ["cahiers"] }],
	["f6-2-famille", 0, { "mon": ["amie", "frère", "père"], "ma": ["famille", "mère"], "mes": ["parents"] }],
	["f6-2-animaux", 0, { "Plural mit -s": ["chat", "chien", "livre"], "Plural mit -x": ["animal", "cadeau", "jeu"] }],
	["f6-2-accord", 0, { "meist vor dem Nomen": ["beau / belle", "grand / grande", "petit / petite"], "meist hinter dem Nomen": ["blanc / blanche", "rouge", "vert / verte"] }],
	["f6-2-demonstratifs", 0, { "ce": ["lieu", "sac"], "cet": ["arbre", "hôtel"], "cette": ["rue", "veste"], "ces": ["chaussures"] }],
	["f6-2-maison", 1, { "à + le parc": ["au parc"], "à + les enfants": ["aux enfants"], "à + la maison": ["à la maison"], "de + le jardin": ["du jardin"] }],
	["f6-2-fiche", 2, { "1.": ["avril"], "2.": ["mai"], "3.": ["juin"], "4.": ["juillet"], "5.": ["août"] }],
	["f6-2-etre-avoir", 0, { "être (sein)": ["sommes", "sont", "êtes"], "avoir (haben)": ["avez", "avons", "ont"] }],
	["f6-2-er", 0, { "tu aim…": ["-es"], "elle aim…": ["-e"], "nous aim…": ["-ons"], "vous aim…": ["-ez"], "ils aim…": ["-ent"] }],
	["f6-2-er", 1, { "Endung hörbar": ["nous parlons", "vous parlez"], "Endung stumm": ["elle aime", "ils parlent", "je parle", "tu parles"] }],
	["f6-2-er-ecriture", 0, { "mit è": ["ils achètent", "j’achète", "tu préfères"], "wie im Infinitiv": ["nous achetons", "vous achetez", "vous préférez"] }],
	["f6-2-re", 0, { "je …": ["vends"], "elle …": ["vend"], "nous …": ["vendons"], "vous …": ["vendez"], "ils …": ["vendent"] }],
	["f6-2-aller-faire", 0, { "aller": ["allons", "vais", "vont"], "faire": ["fait", "faites", "font"] }],
	["f6-2-quel", 0, { "quel": ["jour", "prénom"], "quelle": ["classe", "heure"], "quels": ["jeux"], "quelles": ["langues"] }],
	["f6-2-negation", 1, { "de": ["Il n’a pas … cahier.", "Je n’ai pas … chat.", "Tu n’as pas … livre."], "le · la · les": ["Elle n’aime pas … pluie.", "Il n’aime pas … chats.", "Je n’aime pas … tennis."] }],
	["f6-2-negation-suite", 0, { "ne … plus": ["~nicht mehr"], "ne … jamais": ["~nie"], "ne … rien": ["~nichts"] }],
	["f6-2-objets", 0, { "direkt: COD": ["Elle écrit une carte.", "Je lis un livre.", "Nous attendons Lina."], "mit à: COI": ["Elle écrit à Sam.", "Je parle à Lina.", "Nous écrivons à Zoé."] }],
	["f6-2-objets-directs", 0, { "le": ["le train", "son vélo"], "la": ["la carte", "la ligne 2"], "les": ["les horaires", "les photos"] }],
	["f6-2-vouloir-pouvoir", 0, { "je (wollen)": ["veux"], "nous (wollen)": ["voulons"], "ils (wollen)": ["veulent"], "il (können)": ["peut"], "nous (können)": ["pouvons"] }],
	["f6-2-ecole", 0, { "lire": ["il lit", "ils lisent"], "dire": ["nous disons", "vous dites"], "écrire": ["j’écris", "nous écrivons"] }],
	["f6-2-loisirs", 0, { "je": ["prends"], "il / elle": ["prend"], "nous": ["prenons"], "vous": ["prenez"], "ils / elles": ["prennent"] }],
	["f6-2-france", 1, { "Paris": ["la Seine"], "Lyon": ["le Rhône"], "Nantes": ["la Loire"], "Marseille": ["la Méditerranée"] }],
	["f6-2-chemin", 1, { "1. Fragen": ["Excusez-moi, pour aller à la bibliothèque ?"], "2. Bis zum Café": ["Allez tout droit jusqu’au café."], "3. Abbiegen": ["Puis tournez à gauche !"], "4. Danken": ["Merci ! – Je vous en prie."] }],
	["f6-2-achats", 0, { "mit de": ["beaucoup ___ pommes", "combien ___ livres ?", "un peu ___ pain"], "mit d’": ["beaucoup ___ eau", "un peu ___ orange"], "ohne de": ["deux ___ pommes"] }],
	["f6-2-bd", 0, { "Case 1": ["Salut, Sam !"], "Case 2": ["Où est le chat ?"], "Case 3": ["Le chat est dans le sac."] }],
];

describe("workshop rounds", () => {
	it("gives every lesson of the package exactly one step-by-step form", () => {
		expect(STUDIO).toHaveLength(46);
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
	it("varies actions across the three rounds of each lesson (never three identical kinds)", () => {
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
					zone.label.replace(/\*/g, ""),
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
	it("builds the poem of the stage from the published lines", () => {
		const { material } = lessonOf("f6-2-comptine");
		const studio = STUDIO.find((s) => s.id === "f6-2-comptine");
		if (studio?.explore.kind !== "beats") throw new Error("poem");
		const spoken = studio.explore.captions
			.slice(1)
			.map((caption) => /\*([^*]+)\*/.exec(caption)?.[1]);
		expect(material.split("\n").slice(0, 6)).toEqual(spoken);
	});
});

describe("the sentence train", () => {
	const wagons: Wagon[] = [
		{ id: "s", role: "subject", start: "Nous", mid: "nous" },
		{ id: "v", role: "verb", start: "Jouons", mid: "jouons" },
		{ id: "o", role: "object", start: "Au tennis", mid: "au tennis" },
		{ id: "t", role: "time", start: "Demain,", mid: "demain" },
	];
	const core = ["s", "v", "o"];
	const orders = allOrders(wagons.map((w) => w.id));

	it("keeps subject, verb and object together and lets time lead or follow", () => {
		expect(orders).toHaveLength(24);
		expect(
			orders
				.filter((o) => signalFor(core, o) === "go")
				.map((o) => o.join(""))
				.sort(),
		).toEqual(["svot", "tsvo"]);
	});
	it("holds the German order back after a word of time", () => {
		expect(signalFor(core, [..."tvso"])).not.toBe("go");
		expect(signalFor(core, [..."svto"])).not.toBe("go");
	});
	it("spells the first wagon with a capital letter", () => {
		expect(sentenceOf(wagons, [..."tsvo"])).toBe(
			"Demain, nous jouons au tennis.",
		);
		expect(sentenceOf(wagons, [..."svot"])).toBe(
			"Nous jouons au tennis demain.",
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
	it("requires the exact starting wagons when requiredStarts is set (f6-2-futur)", () => {
		const futur = STUDIO.find((s) => s.id === "f6-2-futur");
		const round = futur?.rounds[2];
		if (!round || round.kind !== "shunt") throw new Error("missing shunt");
		expect(round.requiredStarts).toEqual(["t", "s"]);
		const start = startRound(round);
		if (start.kind !== "shunt") throw new Error("state");
		// Starting with "Au parc," (p) is a valid sentence, but must not count toward ["t", "s"].
		const withPlace = depart(round, { ...start, order: ["p", "s", "h", "v", "t"] });
		expect(withPlace.ok).toBe(true);
		expect(withPlace.fresh).toBe(false);
		expect(withPlace.say).toContain("Demain");
		const withNous = depart(round, { ...withPlace.state, order: ["s", "h", "v", "p", "t"] });
		expect(roundDone(round, withNous.state)).toBe(false);
		const withDemain = depart(round, { ...withNous.state, order: ["t", "s", "h", "v", "p"] });
		expect(roundDone(round, withDemain.state)).toBe(true);
	});
	it("shows the referenced picture in every round that asks about a map, sign, photo or comic", () => {
		const mustShowPicture = /\b(mithilfe der Karte|auf dem Schild|Bretagne-Bilder|sur cette photo|zum Bild|Case 2|Mini-Comic)\b/i;
		for (const s of STUDIO) {
			s.rounds.forEach((r, i) => {
				const texts = [r.title, r.prompt];
				if (r.kind === "mixer")
					texts.push(...r.lines.flatMap((l) => [l.before, l.after]));
				if (r.kind === "talk")
					texts.push(...r.turns.map((t) => t.says));
				if (!mustShowPicture.test(texts.join(" "))) return;
				const hasPicture =
					r.kind === "spot" ||
					r.kind === "tune" ||
					(r.kind === "mixer" && Boolean(r.looks)) ||
					(r.kind === "place" && r.look !== undefined) ||
					(r.kind === "talk" && r.look !== undefined);
				expect(hasPicture, `${s.id} round ${i + 1} (${r.kind}) must show its picture`).toBe(true);
			});
		}
	});
	it("uses feminine articles for baguette across all studio texts", () => {
		for (const s of STUDIO) {
			const blob = JSON.stringify(s);
			expect(blob, s.id).not.toMatch(/\bun baguette\b/i);
		}
	});
	it("marks German dialogue lines with ~ so French TTS never speaks German", () => {
		const germanTalk = /\b(steht|Schild|geholfen|Danke|wieder|raus|Fest|Ausgang)\b/i;
		for (const s of STUDIO)
			for (const r of s.rounds)
				if (r.kind === "talk")
					for (const line of [...r.turns.map((t) => t.says), r.last])
						if (germanTalk.test(line))
							expect(line.startsWith("~"), `${s.id}: ${line}`).toBe(true);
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
		vi.stubGlobal("document", {
			elementFromPoint: () => zone,
		});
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

		// 1. Real drag onto zone -> drop fires; subsequent tap after tick works!
		card.dispatchEvent(pointer("pointerdown", 10, 10));
		win.dispatchEvent(pointer("pointermove", 40, 10));
		win.dispatchEvent(pointer("pointerup", 40, 10));
		expect(drops).toHaveLength(1);
		await new Promise((r) => setTimeout(r, 10));
		card.click();
		expect(clicks).toBe(1);

		// 2. Cancelled drag (e.g. touch scroll cancel) -> next tap is NEVER swallowed!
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
		const every = (r: TuneRound) =>
			settings(r.controls).map((setting) => lookOf(r, setting));
		const used = [
			finalLook,
			...pieces.map((p) => (p.kind === "text" ? p.look : undefined)),
			...rounds.flatMap((r) => (r.kind === "mixer" ? (r.looks ?? []) : [])),
			...own.map((r) => r.look),
			...places,
			...tunes.filter((r) => !r.picture).flatMap(every),
		].filter((look): look is string => look !== undefined);
		expect(finalLook).toBeTruthy();
		const known = new Set(
			[
				...looks,
				...used,
				...own.flatMap((r) => r.targets.map((t) => t.id)),
			].flatMap((look) => look.split(" ")),
		);
		const parts = partsOf(picture.art).filter((part) => !/^\d$/.test(part));
		expect(parts.filter((part) => !known.has(part))).toEqual([]);
		for (const { picture: other, look, targets } of spots)
			for (const part of partsOf(other?.art ?? ""))
				expect([...look.split(" "), ...targets.map((t) => t.id)]).toContain(
					part,
				);
		for (const round of tunes) {
			const reach = new Set(every(round).flatMap((look) => look.split(" ")));
			for (const part of partsOf(round.picture?.art ?? ""))
				expect([...reach]).toContain(part);
		}
		const seen = looks.map((look) => pictureHtml(picture, look));
		const reachable = new Set(looks.flatMap((look) => look.split(" ")));
		for (const look of used)
			if (!look.split(" ").every((part) => reachable.has(part)))
				expect(seen).not.toContain(pictureHtml(picture, look));
		expect(new Set(seen).size).toBe(looks.length);
	});
	const drawings: { id: string; picture: Picture }[] = drawn.flatMap((s) => [
		{ id: s.id, picture: s.picture },
		...s.rounds.flatMap((r, i) =>
			(r.kind === "spot" || r.kind === "tune" || r.kind === "place") &&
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
	it("gives every lesson six tasks of at least two kinds", () => {
		for (const lesson of LESSONS) {
			const tasks = taskRow(lesson);
			expect(tasks).toHaveLength(6);
			expect(
				new Set(tasks.map((task) => task.kind)).size,
				lesson.id,
			).toBeGreaterThan(1);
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
			...[s.extra, ...s.bonus].flatMap((t) =>
				t.kind === "choice"
					? [t.answer, ...t.wrong]
					: t.kind === "tap"
						? t.segments
						: [],
			),
		]);
		const german = /\b(und|nicht|der|das|ist|ein|eine|kein|weil|für)\b|[äß]/;
		for (const card of cards)
			if (german.test(card)) expect(card).toMatch(/^~/);
	});
	it("keeps every explanation piece concise", () => {
		for (const s of STUDIO)
			for (const piece of s.pieces)
				expect(piece.text.split(/\s+/).length, `${s.id}: ${piece.title}`).toBeLessThanOrEqual(32);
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
					`${atom.slug}/${item.slug}: "${item.concept}" missing in visible content`,
				).toBeGreaterThanOrEqual(Math.min(1, words.length));
			}
		}
	});
});

function solveRequired(progress: Progress, lesson: Lesson): void {
	for (const task of requiredTasks(lesson))
		recordTask(progress, lesson.id, "1", task.id);
}
function solveBonus(progress: Progress, lesson: Lesson): void {
	for (const task of bonusTasks(lesson))
		recordTask(progress, lesson.id, "bonus", task.id);
}
describe("stars and stored progress", () => {
	const story = lessonOf("f6-2-france");
	const hearing = lessonOf("f6-2-ecouter-moi");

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
	it("asks for listening where listening is the competence", () => {
		const heard = STUDIO.filter((s) =>
			s.pieces.some((p) => p.kind === "listen"),
		);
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
	it("completes a lesson without needing bonus tasks", () => {
		const progress = freshProgress();
		for (const goal of [1, 2, 3]) recordGoal(progress, story.id, goal);
		solveRequired(progress, story);
		expect(isComplete(progress, story.id)).toBe(true);
		expect(completion(progress).completed).toBe(1);
		expect(starsOf(progress, story)).toEqual([true, true, false]);
	});
	it("drops unknown goals and tasks from a damaged state", () => {
		const { id } = story;
		const progress = parseProgress(
			JSON.stringify({
				goals: [`${id}:1`, `${id}:1`, `${id}:4`, "x:1", 7],
				solved: [`${id}:bonus:b1`, `${id}:3:t1`, "nope:1:a"],
			}),
		);
		expect(progress.goals).toEqual([`${id}:1`]);
		expect(progress.solved).toEqual([solvedKey(id, "bonus", "b1")]);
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
		recordTask(two, story.id, "bonus", "b1");
		saveProgress(two, start);
		const merged = parseProgress(stored.get(STORAGE_KEY) ?? null);
		expect([...merged.goals].sort()).toEqual([`${story.id}:1`, `${story.id}:2`]);
		expect(merged.solved).toEqual([solvedKey(story.id, "bonus", "b1")]);
		vi.unstubAllGlobals();
	});
});

describe("the journey and postcards", () => {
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
	it("introduces Léa and Sam once and then says where to go on", () => {
		const first = page([]);
		expect(first).toContain("Ich bin Léa");
		expect(first).toContain("ich bin Sam");
		expect(first).toContain("Los geht’s");
		const later = page([LESSONS[0].id], { next: LESSONS[1] });
		expect(later).not.toContain("Ich bin Léa");
		expect(later).toContain("Weiter");
	});
	it("adds one postcard for every finished lesson", () => {
		const html = page(LESSONS.map((l) => l.id));
		expect(count(page([]), 'class="diary-page postcard"')).toBe(0);
		expect(count(html, 'class="diary-page postcard"')).toBe(LESSONS.length);
		const single = postcard(LESSONS[0], STUDIO[0]);
		expect(single).toContain(plain(STUDIO[0].card));
		expect(single).toContain(STOPS[LESSONS[0].stage].name);
	});
});
