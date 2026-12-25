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
import { STUDIO } from "../src/studio/content";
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
import { EXHIBITS, exhibitCard } from "../src/studio/exhibits";
import { plain, rich } from "../src/studio/rich";
import { ICONS } from "../src/studio/icons";
import { ANGLES, pullAt, WEIGHTS } from "../src/studio/scenes/body";
import { seenAs, sharpAt } from "../src/studio/scenes/light";
import { states, WARM } from "../src/studio/scenes/matter";
import { type Picture, pictureHtml } from "../src/studio/scenes/picture";
import { seasonAt } from "../src/studio/scenes/sun";
import { practiceTasks, starsOf } from "../src/studio/stars";
import { type LabState, labHtml, PLACES, ROOMS } from "../src/studio/lab";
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
	["nt5-forscherweg", 0, { "1.": ["beobachten und eine Frage stellen"], "2.": ["eine Vermutung aufstellen"], "3.": ["Sicherheit klären und aufbauen"], "4.": ["Versuch durchführen, genau beobachten"], "5.": ["auswerten und vergleichen"] }],
	["nt5-geraete-und-protokoll", 1, { Beobachtung: ["Es steigen Bläschen auf.", "Es zischt leise.", "Das Thermometer zeigt 17 °C."], Auswertung: ["Beim Auflösen entsteht ein Gas.", "Das Pulver löst sich, also ist es wasserlöslich.", "Meine Vermutung war richtig."] }],
	["nt5-geraete-und-protokoll", 2, { "1.": ["Frage"], "2.": ["Vermutung"], "3.": ["Geräte und Material"], "4.": ["Aufbau und Durchführung"], "5.": ["Beobachtung"], "6.": ["Auswertung"] }],
	["nt5-gefahrstoffe-und-sicherheit", 1, { "Beim Umfüllen spritzt es.": ["Schutzbrille tragen"], "Auf der Flasche ist eine Flamme.": ["weg von Zündquellen"], "Ein Reiniger ist ätzend.": ["Handschuhe, kein Hautkontakt"], "Eine Kerze brennt auf dem Tisch.": ["lange Haare zusammenbinden"] }],
	["nt5-jahreszeiten", 1, { Juni: ["Der Norden neigt sich zur Sonne.", "Die Mittagssonne steht hoch.", "Der Tag ist etwa 16 Stunden lang."], Dezember: ["Nur etwa 8 Stunden ist es hell.", "Die Strahlen verteilen sich auf viel Boden.", "In Australien ist Hochsommer."] }],
	["nt5-sonne-energiequelle", 0, { "Strahlung → Wärme": ["schwarzer Schlauch in der Sonne", "Hohlspiegel erhitzt einen Tiegel"], "Strahlung → Strom": ["Solarzelle auf dem Schuldach", "Solarzelle im Taschenrechner"], "Strom → Bewegung": ["Ventilator läuft", "Motor dreht Räder"] }],
	["nt5-waermeausdehnung", 2, { "dehnt sich aus": ["Eisenbahnschiene in der Sonne", "Thermometer im heißen Tee", "Schraubdeckel unter heißem Wasser"], "zieht sich zusammen": ["Metalldeckel im Eiswasser", "Ball draußen im Schnee"] }],
	["nt5-waermeleiter-isolatoren", 1, { Wärmeleiter: ["Kupferboden am Topf", "Löffel aus Aluminium", "Heizkörper aus Stahl"], Isolator: ["Korkuntersetzer", "Holzstiel am Kochlöffel", "Luft in der Daunenjacke"] }],
	["nt5-waermetransport", 2, { Leitung: ["Der Löffelstiel im Tee wird heiß.", "Die Bank unter dir wird warm."], Strömung: ["Warme Luft steigt über der Heizung auf.", "Im Topf steigen Schlieren auf."], Strahlung: ["Die Sonne wärmt dein Gesicht.", "Am Lagerfeuer wird nur eine Seite heiß."] }],
	["nt5-haut-aufbau-eigenschaften", 0, { Oberhaut: ["hält Schmutz und Keime ab", "bildet Pigmente gegen UV-Licht"], Lederhaut: ["spürt, ob etwas rau oder heiß ist", "gibt Schweiß zum Kühlen ab", "lässt Haare wachsen"], Unterhaut: ["polstert Stöße ab", "hält die Körperwärme fest"] }],
	["nt5-licht-und-schatten", 1, { "volles Licht": ["Licht von A und von B kommt an."], Halbschatten: ["Nur A leuchtet hierher.", "Nur B leuchtet hierher.", "Hier ist es grau, nicht schwarz."], Kernschatten: ["Weder A noch B kommt an.", "Die Säule verdeckt beide Lampen."] }],
	["nt5-reflexion-strassenverkehr", 2, { sicher: ["hinter dem Lkw warten, mit Abstand", "gelbe Weste mit Streifen im Nebel", "Speichenreflektoren und Licht am Rad"], gefährlich: ["rechts am blinkenden Lkw vorbei nach vorn", "dicht vor einem Bus über die Straße", "im November dunkel gekleidet ohne Licht"] }],
	["nt5-spektral-und-koerperfarben", 1, { "reflektiert fast alles": ["weißes T-Shirt", "frischer Schnee"], "absorbiert fast alles": ["schwarzer Asphalt im Juli", "schwarzes Auto"], "reflektiert nur eine Farbe": ["rote Mohnblume", "blaue Mülltonne"] }],
	["nt5-auge-und-brille", 2, { kurzsichtig: ["Die Tafel ist unscharf.", "Der Augapfel ist zu lang.", "Hilfe: Glas, das am Rand dicker ist"], weitsichtig: ["Das Buch ist unscharf.", "Hilfe: Glas, das in der Mitte dicker ist"], "bei allen Augen": ["Das Bild auf der Netzhaut steht kopf."] }],
	["nt5-organsysteme-ueberblick", 1, { Atmung: ["Luftröhre", "gibt Kohlenstoffdioxid ab"], Blutkreislauf: ["Adern", "bringt Sauerstoff bis in die Zehe"], Verdauung: ["Darm"], Nerven: ["Rückenmark", "lässt dich bei Hitze die Hand wegziehen"] }],
	["nt5-weg-der-nahrung", 0, { "1.": ["Mund"], "2.": ["Speiseröhre"], "3.": ["Magen"], "4.": ["Dünndarm"], "5.": ["Dickdarm"], "6.": ["Enddarm"] }],
	["nt5-naehrstoffe-und-energie", 0, { Kohlenhydrate: ["Reis", "Haferflocken"], Fette: ["Rapsöl", "Walnüsse"], Eiweiße: ["Fisch", "Quark"], "Regler und Transport": ["Leitungswasser", "Vitamin C in Paprika"] }],
	["nt5-skelett-aufbau", 0, { Schädel: ["Unterkiefer", "Stirnbein"], Rumpf: ["Rippen", "Becken"], Gliedmaßen: ["Fingerknochen", "Oberschenkelknochen"] }],
	["nt5-gelenke-und-muskeln", 1, { Kugelgelenk: ["Schulter: Arm kreisen", "Hüfte: Bein nach außen drehen"], Scharniergelenk: ["Knie: Fußball schießen", "Ellbogen: Glas zum Mund führen"], Sattelgelenk: ["Daumen: Stift greifen"] }],
	["nt5-haltung-und-sport", 1, { "1.": ["nah an die Kiste stellen"], "2.": ["in die Knie gehen, Rücken gerade"], "3.": ["Kiste eng an den Körper ziehen"], "4.": ["mit den Beinen aufstehen"] }],
	["nt5-reinstoffe-stoffgemische", 1, { Gemenge: ["Müsli", "Salz mit Pfeffer"], Suspension: ["Wasserfarbe mit Farbkörnchen", "Kakaopulver, in Wasser gerührt"], Lösung: ["Zucker, in Tee gelöst"], Emulsion: ["Fetttröpfchen in Milch"] }],
	["nt5-aggregatzustaende", 1, { fest: ["Teilchen auf festen Plätzen", "behält seine Form"], flüssig: ["läuft in jede Ecke des Glases", "Teilchen eng, aber beweglich"], gasförmig: ["Teilchen mit großem Abstand", "füllt den ganzen Raum"] }],
	["nt5-trennverfahren", 0, { "1.": ["Eisen mit dem Magneten holen"], "2.": ["Wasser zugeben, Salz lösen"], "3.": ["Sand abfiltrieren"], "4.": ["Wasser verdampfen, Salz gewinnen"] }],
	["nt5-trennverfahren", 1, { Sieben: ["Klumpen aus dem Mehl holen", "Steinchen aus dem Spielsand holen"], Magnettrennen: ["Nägel aus Sägespänen holen"], Filtrieren: ["Kaffeesatz vom Kaffee trennen"], Verdampfen: ["Salz aus Salzwasser holen"] }],
	["nt5-muell-und-recycling", 1, { Auslesen: ["Eine Kamera erkennt das Material.", "Störende Bretter sind groß und gut zu sehen."], Magnettrennen: ["Eisen ist magnetisch."], Windsichten: ["Folie ist sehr leicht."], Sieben: ["Sand ist kleiner als das Loch."] }],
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

describe("text on the page", () => {
	it("keeps a number and its unit on one line", () => {
		expect(rich("höchstens *10 bis 15 %* und 20 °C")).toBe('höchstens <b class="term">10 bis 15\u00a0%</b> und 20\u00a0°C');
		expect(rich("9 gleiche Gläser")).toBe("9 gleiche Gläser");
		// The page compares what it shows with this text before it speaks again.
		expect(plain("höchstens *10 bis 15 %*")).toBe("höchstens 10 bis 15\u00a0%");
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
	const story = lessonOf("nt5-tag-und-nacht");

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
		const text = "In 24 Stunden dreht sich die Erde einmal um sich selbst.";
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

describe("the laboratory", () => {
	const page = (done: string[], more: Partial<LabState> = {}) =>
		labHtml({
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
	it("has one place on a shelf for every lesson, each in its room and apart from the others", () => {
		expect(PLACES).toHaveLength(LESSONS.length);
		LESSONS.forEach((lesson, i) => {
			const [x, y] = PLACES[i];
			const { from, to } = ROOMS[lesson.lb];
			expect(y - 20).toBeGreaterThanOrEqual(from);
			expect(y + 20).toBeLessThanOrEqual(to);
			expect(x).toBeGreaterThanOrEqual(24);
			expect(x).toBeLessThanOrEqual(396);
			for (const [ox, oy] of PLACES.slice(0, i))
				expect(Math.hypot(x - ox, y - oy)).toBeGreaterThan(48);
		});
	});
	it("lists every lesson once and opens one room", () => {
		const html = page([]);
		for (const lesson of LESSONS)
			expect(
				count(html, `class="lesson-link " data-lesson="${lesson.id}"`),
			).toBe(1);
		expect(count(html, '<section class="stage"')).toBe(STAGES.length);
		expect(count(html, '" hidden>')).toBe(STAGES.length - 1);
	});
	it("introduces the two guides once and then says where to go on", () => {
		const first = page([]);
		expect(first).toContain("Ich bin Nele");
		expect(first).toContain("ich bin Tarek");
		expect(first).toContain("Los geht’s");
		const later = page([LESSONS[0].id], { next: LESSONS[1] });
		expect(later).not.toContain("Ich bin Nele");
		expect(later).toContain("Weiter");
	});
	it("puts one experiment on the table for every finished lesson", () => {
		expect(count(page([]), 'class="exhibit"')).toBe(0);
		const html = page(LESSONS.map((l) => l.id));
		expect(count(html, 'class="exhibit"')).toBe(LESSONS.length);
		expect(html).not.toMatch(/NaN|undefined/);
	});
	it("shows the new experiment on arrival and says when a room is complete", () => {
		const own = LESSONS.filter((l) => l.lb === 1);
		const one = page([own[0].id], { arrival: own[0], next: own[1] });
		expect(one).toContain(`Neu auf dem Tisch: ${EXHIBITS[own[0].id]}!`);
		const last = own[own.length - 1];
		expect(page(own.map((l) => l.id), { arrival: last })).toContain("alles geschafft!");
	});
	it("gives every lesson an own experiment with a drawing and a short line", () => {
		expect(new Set(Object.values(EXHIBITS)).size).toBe(LESSONS.length);
		expect(new Set(Object.values(ICONS)).size).toBe(LESSONS.length);
		for (const studio of STUDIO) {
			const html = exhibitCard(lessonOf(studio.id), studio);
			expect(html).toContain(EXHIBITS[studio.id]);
			expect(html).toMatch(/<svg[^>]*role="img"/);
			expect(html).not.toMatch(/NaN|undefined/);
			expect(studio.note.split(/\s+/).length, studio.id).toBeLessThanOrEqual(12);
			expect(studio.topic.split(/\s+/).length, studio.id).toBeLessThanOrEqual(9);
		}
	});
});

describe("the science behind the pictures", () => {
	it("turns the seasons round between the two halves of the Earth", () => {
		const names = [0, 1, 2, 3].map((m) => [seasonAt(m, 0).name, seasonAt(m, 1).name]);
		expect(names).toEqual([["Frühling", "Herbst"], ["Sommer", "Winter"], ["Herbst", "Frühling"], ["Winter", "Sommer"]]);
		// Midday sun at 49° north: 90 − 49 = 41, in summer and winter 23.5 more or less.
		expect(seasonAt(1, 0).high).toBe(65);
		expect(seasonAt(3, 0).high).toBe(18);
		expect(seasonAt(0, 0).high).toBe(41);
	});
	it("sharpens each eye with its own glass only", () => {
		const table = [0, 1, 2].map((eye) => [0, 1, 2].map((glass) => sharpAt(eye, glass) === 0));
		expect(table).toEqual([[true, false, false], [false, true, false], [false, false, true]]);
	});
	it("shows a colour only when the light holds it", () => {
		// apple, leaf, shirt in white, red and green light
		expect([0, 1, 2].map((thing) => [0, 1, 2].map((light) => seenAs(light, thing)[0]))).toEqual([
			["rot", "rot", "fast schwarz"],
			["grün", "fast schwarz", "grün"],
			["weiß", "rot", "grün"],
		]);
	});
	it("lets each muscle pull on its own side only", () => {
		const pulls = ANGLES.map(pullAt);
		expect(pulls[0]).toBe("triceps");
		expect(pulls[pulls.length - 1]).toBe("biceps");
		expect(new Set(pulls).size).toBe(3);
	});
	it("keeps the light school bag inside the range for 40 kg", () => {
		for (const row of [WEIGHTS[0]]) for (const kg of row) expect(kg).toBeGreaterThan(40 * 0.15);
		for (const kg of WEIGHTS[1]) {
			expect(kg).toBeGreaterThanOrEqual(40 * 0.1);
			expect(kg).toBeLessThanOrEqual(40 * 0.15);
		}
	});
	it("draws the same particles in ice, water and steam, only further apart", () => {
		const art = (look: string) => pictureHtml(states, look);
		expect(new Set(WARM.map((_, i) => art(`t${i}`))).size).toBe(WARM.length);
		expect(WARM.filter((t) => t < 0)).toHaveLength(1);
		expect(WARM.filter((t) => t > 100)).toHaveLength(1);
	});
});
