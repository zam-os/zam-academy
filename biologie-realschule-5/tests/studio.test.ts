import { describe, expect, it, vi } from "vitest";
import { findLesson, LESSONS, STAGES } from "../src/curriculum";
import {
	freshProgress,
	isComplete,
	loadProgress,
	type Progress,
	parseProgress,
	recordGoal,
	recordQuizAnswer,
	recordSolved,
	STORAGE_KEY,
	saveProgress,
	submitCaseAnswers,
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
	turnControl,
} from "../src/studio/engine";
import { fieldPage } from "../src/studio/fieldbook";
import { PLACES } from "../src/studio/places";
import { SOUVENIR_IDS } from "../src/studio/scenes/map";
import { pictureHtml } from "../src/studio/scenes/picture";
import { FORMER_LEVEL_1, FORMER_LEVEL_2 } from "../src/studio/former-level";
import {
	bonusTasks,
	requiredTasks,
	rowMarks,
	solvedKey,
	starsOf,
	taskRow,
	tasksOpen,
} from "../src/studio/stars";
import { stationHtml } from "../src/studio/station";
import type { Explore, Round, TuneRound } from "../src/studio/types";
import type { Lesson } from "../src/types";

const lessonOf = (id: string): Lesson => {
	const lesson = findLesson(id);
	if (!lesson) throw new Error(`Missing lesson ${id}`);
	return lesson;
};
const rounds = STUDIO.flatMap((s) =>
	s.rounds.map((round, i) => ({ name: `${s.id} ${i + 1}`, round })),
);
/** Every position the controls of a model can take. */
const settingsOf = (round: TuneRound): number[][] =>
	round.controls.reduce<number[][]>(
		(all, { stops }) =>
			all.flatMap((setting) => stops.map((_, stop) => [...setting, stop])),
		[[]],
	);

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
			const setting = settingsOf(round).find(order.fits);
			if (!setting) throw new Error(`No setting for: ${order.text}`);
			const ready = setting.reduce(
				(now, stop, i) => turnControl(round, now, i, stop),
				state,
			);
			states.push(checkOrder(round, ready).state);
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

/** Lesson, round and where each card belongs, written down a second time. */
const FACTS: [string, number, Record<string, string>][] = [
	["b5-geraete", 1, { Thermometer: "Messgerät", Waage: "Messgerät", Stoppuhr: "Messgerät", Reagenzglas: "Laborgerät", Petrischale: "Laborgerät", Lupe: "Laborgerät" }],
	["b5-erkenntnisweg", 2, { "Wie viele Blütenblätter hat ein Scharbockskraut?": "Beobachten", "Wann verlässt der Igel sein Versteck?": "Beobachten", "Worin unterscheiden sich Hundezähne und Rinderzähne?": "Vergleichen", "Wächst eine Bohne mit Wasser besser als ohne?": "Experimentieren", "Keimen Samen bei Kälte langsamer?": "Experimentieren" }],
	["b5-kennzeichen-tier", 1, { Hamster: "Lebewesen", Assel: "Lebewesen", Hund: "Lebewesen", Saugroboter: "kein Lebewesen", Salzkristall: "kein Lebewesen", Kerzenflamme: "kein Lebewesen" }],
	["b5-zelle-grundbaustein", 1, { Zellkern: "Tier- und Pflanzenzelle", Zellmembran: "Tier- und Pflanzenzelle", Zellplasma: "Tier- und Pflanzenzelle", Zellwand: "nur Pflanzenzelle", Chloroplasten: "nur Pflanzenzelle", "große Vakuole": "nur Pflanzenzelle" }],
	["b5-organismus-ebenen", 0, { "Muskelzelle des Herzens": "Zelle", Herz: "Organ", Blutkreislaufsystem: "Organsystem", Feldhase: "Organismus" }],
	["b5-organe-arbeitsteilung", 2, { Gehirn: "Schädel", Lunge: "Brustraum", Herz: "Brustraum", Dünndarm: "Bauchraum", Nieren: "Bauchraum", Harnblase: "Beckenraum" }],
	["b5-atmung-kreislauf", 0, { Nase: "Station 1", Rachen: "Station 2", Kehlkopf: "Station 3", Luftröhre: "Station 4", Bronchien: "Station 5", Lungenbläschen: "Station 6" }],
	["b5-verdauung-nerven", 0, { "Mund: kauen und anfeuchten": "Station 1", "Speiseröhre: nach unten schieben": "Station 2", "Magen: weiter zerlegen": "Station 3", "Dünndarm: Nährstoffe ins Blut": "Station 4", "Dickdarm: Wasser entziehen": "Station 5" }],
	["b5-skelett-wirbelsaeule", 1, { Unterkiefer: "Schädel", Rippen: "Rumpfskelett", Wirbel: "Rumpfskelett", Brustbein: "Rumpfskelett", Oberarmknochen: "Gliedmaßenskelett", Fußknochen: "Gliedmaßenskelett" }],
	["b5-muskeln-gelenke", 1, { Sehne: "verbindet Muskel und Knochen", Band: "verbindet Knochen und Knochen", Gelenkknorpel: "polstert die Knochenenden glatt", Gelenkschmiere: "macht das Gelenk rutschig", Muskel: "zieht sich zusammen" }],
	["b5-haustiere-zucht", 0, { Haushund: "Wolf", Hausschwein: "Wildschwein", Hausrind: "Auerochse", Zwergkaninchen: "Wildkaninchen" }],
	["b5-nutztiere-haltung", 1, { "Gras abrupfen und schlucken": "zuerst", "im Pansen einweichen": "dann", "im Maul noch einmal kauen": "danach", "im Labmagen verdauen": "zum Schluss" }],
	["b5-bluetenpflanzen-bau", 1, { "nimmt Mineralsalze auf": "Wurzel", "verankert die Pflanze": "Wurzel", "hebt die Blätter ins Licht": "Sprossachse", "hat Leitungsbahnen von unten nach oben": "Sprossachse", "bildet Zucker": "Laubblatt", "lockt Insekten an": "Blüte" }],
	["b5-bluete-vielfalt", 1, { Kelchblatt: "schützt die Knospe", Kronblatt: "lockt Insekten an", Staubblatt: "bildet den Blütenstaub", Fruchtknoten: "enthält die Samenanlagen", Narbe: "nimmt den Blütenstaub auf" }],
	["b5-wild-kulturpflanzen", 0, { "fester Kopf aus Blättern": "Weißkohl", "dicke Sprossachse": "Kohlrabi", "dicker Blütenstand": "Blumenkohl", "krause Blätter": "Grünkohl" }],
	["b5-nutzpflanzen-getreide", 1, { "Weißbrot und Nudeln": "Weizen", "dunkles Mischbrot": "Roggen", "Malz und Tierfutter": "Gerste", "Flocken fürs Müsli": "Hafer", "Popcorn und Biogas": "Mais" }],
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
		if (round.kind === "tune" && start.kind === "tune")
			for (const setting of settingsOf(round)) {
				const now = { ...start, setting };
				const result = checkOrder(round, now);
				expect(result.ok).toBe(round.orders[0].fits(setting));
				if (result.ok) continue;
				expect(result.state).toEqual(now);
				expect(result.say.length).toBeGreaterThan(10);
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
	it("accepts a card only where biology puts it", () => {
		const cards = (id: string, i: number) => {
			const round = STUDIO.find((s) => s.id === id)?.rounds[i];
			if (round?.kind !== "place") throw new Error(`No cards in ${id} ${i}`);
			const label = (zone: string) =>
				round.zones.find((z) => z.id === zone)?.label;
			return Object.fromEntries(
				round.cards.map((c) => [c.text, label(c.zone)]),
			);
		};
		expect(FACTS.map(([id, i]) => cards(id, i))).toEqual(
			FACTS.map(([, , expected]) => expected),
		);
	});
});

describe("models with controls", () => {
	const models = rounds.flatMap(({ name, round }) =>
		round.kind === "tune" ? [{ name, round }] : [],
	);
	const model = (id: string): TuneRound => {
		const round = studioLesson(id).rounds.find((r) => r.kind === "tune");
		if (round?.kind !== "tune") throw new Error(`No model in ${id}`);
		return round;
	};
	it("keeps the four models of the package and adds the cow shed", () => {
		expect(models.map((m) => m.name.split(" ")[0])).toEqual([
			"b5-mikroskop",
			"b5-zelle-grundbaustein",
			"b5-organe-arbeitsteilung",
			"b5-muskeln-gelenke",
			"b5-nutztiere-haltung",
		]);
	});
	it.each(models)("$name: every order asks for a change", ({ round }) => {
		expect(round.start).toHaveLength(round.controls.length);
		expect(round.orders[0].fits(round.start)).toBe(false);
		// Whatever fulfils one order does not already fulfil the next one.
		round.orders.slice(1).forEach((order, i) => {
			const before = settingsOf(round).filter(round.orders[i].fits);
			expect(before.some((setting) => !order.fits(setting))).toBe(true);
		});
		for (const setting of settingsOf(round))
			expect(round.read(setting)).not.toMatch(/undefined|NaN|\*/);
	});
	it("multiplies the lenses and is sharp at one stop per lens", () => {
		const { read, orders } = model("b5-mikroskop");
		expect([
			[0, 0, 0, 0],
			[0, 1, 0, 6],
			[0, 1, 1, 7],
			[1, 1, 2, 8],
			[1, 1, 2, 10],
		].map(read)).toEqual([
			"5 · 4 = 20-fach. Das Bild ist unscharf.",
			"10 · 4 = 40-fach. Das Bild ist scharf.",
			"10 · 10 = 100-fach. Das Bild ist scharf.",
			"10 · 40 = 400-fach. Das Bild ist scharf.",
			"10 · 40 = 400-fach. Das Objektiv stößt ans Glas!",
		]);
		const all = settingsOf(model("b5-mikroskop"));
		expect(orders.map((o) => all.filter(o.fits))).toEqual([
			[[0, 1, 0, 6]],
			[[0, 1, 2, 8]],
			// The cheek cell may be looked at with any lens, if it is sharp.
			[0, 1].flatMap((eye) => [[1, eye, 0, 6], [1, eye, 1, 7], [1, eye, 2, 8]]),
		]);
	});
	it("builds the three cells and moves the arm with the right muscle", () => {
		const fitting = (id: string) =>
			model(id).orders.map((o) => settingsOf(model(id)).filter(o.fits));
		// Zellwand, Vakuole, Chloroplasten
		expect(fitting("b5-zelle-grundbaustein")).toEqual([
			[[0, 0, 0]],
			[[1, 1, 1]],
			[[1, 1, 0]],
		]);
		const arm = model("b5-muskeln-gelenke");
		expect(arm.controls[0].stops).toEqual([160, 140, 120, 100, 80, 60, 40].map((a) => `${a}°`));
		expect(fitting("b5-muskeln-gelenke")).toEqual([
			[[4], [5], [6]],
			[[0]],
			[[1], [2], [3]],
		]);
	});
});

describe("practice tasks", () => {
	const tasks = STUDIO.flatMap((s) =>
		(["required", "bonus"] as const).map((part) => ({
			id: s.id,
			part,
			list: (part === "bonus" ? bonusTasks : requiredTasks)(lessonOf(s.id)),
		})),
	);
	it.each(tasks)("$id, $part: accepts only the right answer", ({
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
				for (const wrong of ["", "xyz", "0"])
					expect(solves(task, wrong)).toBe(false);
			} else if (task.kind === "tap") {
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
		const models = rounds.flatMap((r) => (r.kind === "tune" ? [r] : []));
		const used = [
			finalLook,
			...pieces.map((p) => p.look),
			...rounds.flatMap((r) => (r.kind === "mixer" ? (r.looks ?? []) : [])),
			...spots.map((r) => r.look),
		].filter((look): look is string => look !== undefined);
		expect(finalLook).toBeTruthy();
		const known = new Set(
			[
				...looks,
				...used,
				...models.flatMap((r) =>
					r.controls.flatMap((c) => c.stops.map((_, k) => `${c.id}${k}`)),
				),
			].flatMap((look) => look.split(" ")),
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
	it("shows something next to every explanation", () => {
		for (const s of STUDIO)
			for (const piece of s.pieces)
				expect(
					Boolean(piece.chips?.length || piece.look || piece.picture),
					`${s.id}: ${piece.title}`,
				).toBe(true);
	});
	const drawings = STUDIO.flatMap((s) => [
		{ id: s.id, picture: s.picture },
		...s.pieces.flatMap(({ title, picture }) =>
			picture ? [{ id: `${s.id}, ${title}`, picture }] : [],
		),
	]);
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
				const r = spot.r ?? 44;
				expect(spot.x - r).toBeGreaterThanOrEqual(-12);
				expect(spot.x + r).toBeLessThanOrEqual(812);
				expect(spot.y - r).toBeGreaterThanOrEqual(-12);
				expect(spot.y + r).toBeLessThanOrEqual(412);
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
	it("uses German number conventions and no page-breaking characters", () => {
		for (const s of STUDIO)
			for (const text of [
				...strings(s),
				...[...s.picture.art.matchAll(/<text[^>]*>([^<]*)</g)].map((m) => m[1]),
			]) {
				expect(text).not.toMatch(/\d\.\d|\d-\d|[<>]|undefined|NaN/);
				// German quotation marks and apostrophes, no straight ones.
				expect(text).not.toMatch(/ ['"]|['"] |\w'\w/);
				expect((text.match(/„/g) ?? []).length).toBe(
					(text.match(/“/g) ?? []).length,
				);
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
	it("keeps every explanation to a few sentences", () => {
		for (const s of STUDIO)
			for (const piece of s.pieces)
				expect(piece.text.split(/\s+/).length).toBeLessThanOrEqual(32);
	});
});

function solve(
	progress: Progress,
	lesson: Lesson,
	part: "required" | "bonus",
): void {
	if (part === "bonus") {
		for (const task of bonusTasks(lesson))
			recordSolved(progress, lesson.id, "bonus", task.id);
		return;
	}
	recordQuizAnswer(progress, lesson.id, true);
	submitCaseAnswers(
		progress,
		lesson.id,
		lesson.cases.map((c) => c.answer),
	);
	recordSolved(progress, lesson.id, "1", studioLesson(lesson.id).own.id);
}
const reachGoals = (progress: Progress, id: string): void => {
	for (const goal of [1, 2, 3]) recordGoal(progress, id, goal);
};
describe("stars and stored progress", () => {
	const first = LESSONS[0];
	const record = lessonOf("b5-modelle-protokolle");

	it("gives stars only for solved tasks", () => {
		const progress = freshProgress();
		expect(starsOf(progress, first)).toEqual([false, false, false]);
		for (const goal of [1, 2]) recordGoal(progress, first.id, goal);
		expect(starsOf(progress, first)).toEqual([false, false, false]);
		recordGoal(progress, first.id, 3);
		expect(starsOf(progress, first)).toEqual([true, false, false]);
		expect(isComplete(progress, first.id)).toBe(false);
		solve(progress, first, "required");
		expect(starsOf(progress, first)).toEqual([true, true, false]);
		expect(isComplete(progress, first.id)).toBe(true);
		solve(progress, first, "bonus");
		expect(starsOf(progress, first)).toEqual([true, true, true]);
	});
	it("needs the third task from a child who starts now", () => {
		for (const lesson of LESSONS) {
			const progress = freshProgress();
			reachGoals(progress, lesson.id);
			recordQuizAnswer(progress, lesson.id, true);
			submitCaseAnswers(
				progress,
				lesson.id,
				lesson.cases.map((c) => c.answer),
			);
			// Saving and loading again must not turn it into a former level 1.
			const again = parseProgress(JSON.stringify(progress));
			for (const state of [progress, again]) {
				expect(tasksOpen(state, lesson)).toBe(1);
				expect(rowMarks(state, lesson).slice(0, 4)).toEqual([true, true, true, false]);
				expect(isComplete(state, lesson.id)).toBe(false);
			}
		}
	});
	it("never finishes a lesson through the bonus", () => {
		for (const lesson of LESSONS) {
			const progress = freshProgress();
			reachGoals(progress, lesson.id);
			solve(progress, lesson, "bonus");
			expect(starsOf(progress, lesson)).toEqual([true, false, true]);
			expect(tasksOpen(progress, lesson)).toBe(4);
			expect(isComplete(progress, lesson.id)).toBe(false);
		}
	});
	it("asks for a text only where keeping a record is the competence", () => {
		expect(STUDIO.filter((s) => s.ownText).map((s) => s.id)).toEqual([record.id]);
		for (const text of [1, 2] as const) {
			const progress = freshProgress();
			reachGoals(progress, record.id);
			solve(progress, record, "required");
			expect(isComplete(progress, record.id)).toBe(false);
			const key = writingKey(record.id, text);
			progress.drafts[key] = "Samen in feuchte Erde legen, dann täglich messen.";
			progress.writingDone.push(key);
			expect(isComplete(progress, record.id)).toBe(true);
		}
	});
	/** Progress as version 0.1 stored it: a level, and what was solved there. */
	const formerProgress = (
		lesson: Lesson,
		{ one = false, two = [] as string[], goals = [1, 2, 3], level = 1 },
	): Progress =>
		parseProgress(
			JSON.stringify({
				level,
				quizDone: one ? [lesson.id] : [],
				cases: one ? { [lesson.id]: lesson.cases.map((c) => c.answer) } : {},
				goals: goals.map((goal) => `${lesson.id}:${goal}`),
				solved: two.map((task) => `${lesson.id}:2:${task}`),
			}),
		);
	const formerTasks = (lesson: Lesson) => FORMER_LEVEL_2[lesson.id].split(" ");
	/** The text a lesson on keeping records needs besides its tasks. */
	const withText = (progress: Progress, lesson: Lesson): Progress => {
		if (!studioLesson(lesson.id).ownText) return progress;
		expect(isComplete(progress, lesson.id)).toBe(false);
		const key = writingKey(lesson.id, 2);
		progress.drafts[key] = "Mein Text aus dem alten Level zwei.";
		progress.writingDone.push(key);
		return progress;
	};
	it("keeps every mark and text stored before the redesign", () => {
		const text = "Mein eigener Text aus dem alten Lernpaket.";
		const old = {
			level: 2,
			quizDone: LESSONS.map((l) => l.id),
			cases: Object.fromEntries(
				LESSONS.map((l) => [l.id, l.cases.map((c) => c.answer)]),
			),
			drafts: Object.fromEntries(LESSONS.map((l) => [`${l.id}:2`, text])),
			writingDone: LESSONS.map((l) => `${l.id}:2`),
		};
		const progress = parseProgress(JSON.stringify(old));
		const { level: _, ...kept } = old;
		expect(progress).toEqual({
			...kept,
			goals: [],
			solved: LESSONS.map((l) => solvedKey(l.id, "1", FORMER_LEVEL_1)),
		});
		for (const lesson of LESSONS) {
			expect(isComplete(progress, lesson.id)).toBe(true);
			// The quick check and the cases earned the star of level 1.
			expect(starsOf(progress, lesson)).toEqual([false, true, false]);
		}
	});
	it("keeps every lesson that was finished on the former level 1", () => {
		for (const lesson of LESSONS) {
			const progress = formerProgress(lesson, { one: true });
			expect(starsOf(progress, lesson)).toEqual([true, true, false]);
			expect(rowMarks(progress, lesson)).toEqual([true, true, true, true, false, false]);
			expect(isComplete(withText(progress, lesson), lesson.id)).toBe(true);
			// The new format holds no level, but it keeps the mark.
			const again = parseProgress(JSON.stringify(progress));
			expect(again).not.toHaveProperty("level");
			expect(isComplete(again, lesson.id)).toBe(true);
			expect(again.solved).toEqual(progress.solved);
		}
	});
	it("keeps the task star when the workshop follows after the update", () => {
		const progress = formerProgress(first, { one: true, goals: [1] });
		expect(starsOf(progress, first)).toEqual([false, true, false]);
		reachGoals(progress, first.id);
		expect(isComplete(progress, first.id)).toBe(true);
	});
	it("does not call a level 1 finished that was half done", () => {
		for (const lesson of LESSONS) {
			const { answer, options } = lesson.cases[1];
			const right = lesson.cases[0].answer;
			const wrong = options.find((o) => o !== answer) ?? "";
			for (const [quiz, cases] of [
				[[lesson.id], [right, wrong]],
				[[lesson.id], [right]],
				[[], [right, answer]],
			] as const) {
				const progress = parseProgress(
					JSON.stringify({
						level: 1,
						quizDone: quiz,
						cases: { [lesson.id]: cases },
						goals: [1, 2, 3].map((goal) => `${lesson.id}:${goal}`),
					}),
				);
				expect(progress.solved).toEqual([]);
				expect(tasksOpen(progress, lesson)).toBe(2);
				expect(isComplete(progress, lesson.id)).toBe(false);
			}
		}
	});
	it("keeps every lesson that was finished on the former level 2", () => {
		for (const lesson of LESSONS) {
			const progress = formerProgress(lesson, {
				two: formerTasks(lesson),
				level: 2,
			});
			expect(starsOf(progress, lesson)).toEqual([true, true, true]);
			expect(rowMarks(progress, lesson)).toEqual(Array(6).fill(true));
			expect(isComplete(withText(progress, lesson), lesson.id)).toBe(true);
		}
	});
	it("counts one task of the former level 2 as one task of the row", () => {
		for (const lesson of LESSONS)
			for (const task of formerTasks(lesson)) {
				const marks = rowMarks(formerProgress(lesson, { two: [task] }), lesson);
				// An old task that is still in the row marks its own place there,
				// any other one the first bonus task.
				const at = taskRow(lesson).findIndex((t) => t.id === task);
				expect(marks).toEqual(
					marks.map((_, page) => page === (at < 0 ? 4 : at)),
				);
			}
	});
	it("does not let a bonus answer complete a half-done level 2", () => {
		for (const lesson of LESSONS)
			for (const open of formerTasks(lesson)) {
				const progress = formerProgress(lesson, {
					two: formerTasks(lesson).filter((task) => task !== open),
				});
				solve(progress, lesson, "bonus");
				expect(starsOf(progress, lesson)).toEqual([true, false, true]);
				expect(isComplete(progress, lesson.id)).toBe(false);
				expect(progress.solved).not.toContain(solvedKey(lesson.id, "2", open));
			}
	});
	it("gives no task the name of the former level", () => {
		for (const lesson of LESSONS)
			expect(taskRow(lesson).map((t) => t.id)).not.toContain(FORMER_LEVEL_1);
	});
	it("drops unknown goals and tasks from a damaged state", () => {
		const { id } = first;
		const progress = parseProgress(
			JSON.stringify({
				goals: [`${id}:1`, `${id}:1`, `${id}:4`, "x:1", 7],
				solved: [`${id}:2:t1`, `${id}:bonus:seeds`, `${id}:3:t1`, "nope:1:a"],
			}),
		);
		expect(progress.goals).toEqual([`${id}:1`]);
		expect(progress.solved).toEqual([`${id}:2:t1`, `${id}:bonus:seeds`]);
	});
	it("merges goals and tasks from two open tabs", async () => {
		const stored = new Map<string, string>();
		vi.stubGlobal("navigator", {});
		vi.stubGlobal("localStorage", {
			getItem: (key: string) => stored.get(key) ?? null,
			setItem: (key: string, value: string) => void stored.set(key, value),
		});
		const one = loadProgress();
		const two = loadProgress();
		recordGoal(one, first.id, 1);
		await saveProgress(one);
		recordGoal(two, first.id, 2);
		recordSolved(two, first.id, "bonus", "seeds");
		await saveProgress(two);
		const merged = parseProgress(stored.get(STORAGE_KEY) ?? null);
		expect([...merged.goals].sort()).toEqual([
			`${first.id}:1`,
			`${first.id}:2`,
		]);
		expect(merged.solved).toEqual([`${first.id}:bonus:seeds`]);
		vi.unstubAllGlobals();
	});
	it("writes the mark of the former level 1 with the first save", async () => {
		const stored = new Map([
			[
				STORAGE_KEY,
				JSON.stringify({
					level: 1,
					quizDone: [first.id],
					cases: { [first.id]: first.cases.map((c) => c.answer) },
				}),
			],
		]);
		vi.stubGlobal("navigator", {});
		vi.stubGlobal("localStorage", {
			getItem: (key: string) => stored.get(key) ?? null,
			setItem: (key: string, value: string) => void stored.set(key, value),
		});
		const progress = loadProgress();
		recordGoal(progress, first.id, 1);
		await saveProgress(progress);
		const raw = JSON.parse(stored.get(STORAGE_KEY) ?? "null");
		expect(raw).not.toHaveProperty("level");
		expect(raw.solved).toEqual([solvedKey(first.id, "1", FORMER_LEVEL_1)]);
		vi.unstubAllGlobals();
	});
});

describe("the research station", () => {
	const page = (done: string[]) =>
		stationHtml({
			stages: STAGES,
			lessons: LESSONS,
			done: (id) => done.includes(id),
			stars: () => "",
			next: LESSONS[0],
			open: STAGES[0].id,
			notice: "",
		});
	const count = (html: string, part: string) => html.split(part).length - 1;
	it("lists every lesson once and opens one place", () => {
		const html = page([]);
		for (const lesson of LESSONS)
			expect(count(html, `data-lesson="${lesson.id}"`)).toBe(1);
		expect(count(html, '<section class="stage"')).toBe(STAGES.length);
		expect(count(html, '" hidden>')).toBe(STAGES.length - 1);
		expect(Object.keys(PLACES)).toEqual(STAGES.map((s) => s.id));
	});
	it("brings one more thing to life for every finished lesson", () => {
		const ids = LESSONS.map((l) => l.id);
		expect([...SOUVENIR_IDS].sort()).toEqual([...ids].sort());
		const map = (done: string[]) =>
			page(done).split('<div class="map">')[1].split("</svg>")[0];
		const sizes = ids.map((_, i) => map(ids.slice(0, i + 1)).length);
		sizes.forEach((size, i) => {
			expect(size).toBeGreaterThan(i ? sizes[i - 1] : map([]).length);
		});
		expect(page(ids)).not.toMatch(/NaN|undefined/);
		expect(count(page([]), 'class="lesson-card"')).toBe(0);
		expect(count(page(ids), 'class="lesson-card"')).toBe(ids.length);
	});
	it("writes a page of the field book for every lesson", () => {
		for (const studio of STUDIO) {
			const lesson = lessonOf(studio.id);
			const html = fieldPage(lesson, studio);
			expect(html).toContain(studio.note);
			expect(html).toContain(PLACES[lesson.stage].name);
			expect(html).not.toMatch(/NaN|undefined/);
			expect(studio.note.split(/\s+/).length).toBeLessThanOrEqual(12);
		}
	});
});
