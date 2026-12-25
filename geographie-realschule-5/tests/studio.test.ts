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
import { passportPage, STAMPS } from "../src/studio/passport";
import { plain, rich } from "../src/studio/rich";
import { ICONS } from "../src/studio/icons";
import { type Picture, pictureHtml } from "../src/studio/scenes/picture";
import { practiceTasks, starsOf } from "../src/studio/stars";
import { AREAS, STOPS, type WayState, wayHtml } from "../src/studio/way";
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
	["geo-geographie", 0, { Natur: ["Eine Amsel sitzt im Baum.", "Der Boden im Beet ist feucht."], Mensch: ["Ein Weg führt zur Turnhalle.", "Der Pausenhof ist gepflastert."], Wechselwirkung: ["Auf dem Pflaster versickert kaum Regen.", "Der Baum kühlt die Spielfläche mit Schatten."] }],
	["geo-geographie", 2, { "1. verorten": ["Ich suche ihn im Stadtplan."], "2. beschreiben": ["Ich notiere: grauer Belag, 40 Plätze."], "3. erklären": ["Asphalt ist dicht, darum fließt Regen ab."], "4. abwägen": ["Kurze Wege sprechen dafür, mehr Hochwasser dagegen."] }],
	["geo-medien", 0, { "Wie liegen die Erdteile auf der Kugel?": ["Globus"], "Welche Form haben die Dächer?": ["Senkrechtluftbild"], "Wie heißt die Straße zur Schule?": ["Stadtplan"], "Wann öffnet die Bücherei?": ["Text der Bücherei"] }],
	["geo-karten", 0, { auswählen: ["Sie lässt die parkenden Autos weg.", "Sie übernimmt nur Wege und Gebäude."], vereinfachen: ["Aus dem krummen Zaun wird ein gerader Strich.", "Sie glättet den zackigen Umriss der Schule."], "Zeichen setzen": ["Ein Kreuz steht für die Kirche.", "Sie malt ein gelbes H an die Haltestelle."] }],
	["geo-atlas", 1, { "Gibt es eine Karte zur Landnutzung?": ["Inhaltsverzeichnis"], "Auf welcher Seite liegt Bergstadt?": ["Ortsregister"], "Was heißt die gestrichelte Linie?": ["Legende"] }],
	["geo-sonnensystem", 1, { Stern: ["die Sonne"], Planet: ["der Saturn"], Mond: ["der Begleiter der Erde"], Galaxie: ["die Milchstraße"] }],
	["geo-sonnensystem", 2, { "1. am kleinsten": ["dein Schulort"], "2.": ["die Erde"], "3.": ["das Sonnensystem"], "4. am größten": ["die Milchstraße"] }],
	["geo-erdbewegungen", 2, { "Drehung um die Achse": ["Die Sonne scheint über den Himmel zu wandern.", "In Japan ist Abend, wenn bei uns Vormittag ist.", "Nach der Nacht wird es wieder hell."], "Umlauf mit schräger Achse": ["Australien feiert Weihnachten im Sommer.", "Im Juni sind unsere Tage lang."] }],
	["geo-leben", 1, { Wasser: ["Du trinkst es jeden Tag.", "Fische leben darin."], Sonne: ["Pflanzen wachsen mit ihrem Licht."], Lufthülle: ["Sie enthält Sauerstoff zum Atmen.", "Sie hält einen Teil der Strahlung ab."] }],
	["geo-satelliten", 1, { Nutzen: ["Stürme früh erkennen", "Waldflächen über Jahre vergleichen"], Risiko: ["Die Rakete explodiert beim Start.", "Ein Zusammenstoß erzeugt Trümmer."], Verantwortung: ["Das Ende der Mission vorher planen"] }],
	["geo-satelliten", 2, { "Folie 1": ["Ziel und Untersuchungsgebiet"], "Folie 2": ["Daten, Bilder und Nutzen"], "Folie 3": ["Risiken und Ende der Mission"] }],
	["geo-erdgeschichte", 0, { "1. am ältesten": ["Die Erde entsteht."], "2.": ["Im Meer schwimmen die ersten Fische."], "3.": ["Dinosaurier leben an Land."], "4. am jüngsten": ["Die ersten Menschen leben."] }],
	["geo-erdgeschichte", 2, { Zeitlinie: ["Wann lebten Dinosaurier?", "Was kam vor der Erdneuzeit?"], Schalenbild: ["Was liegt unter der Erdkruste?", "Wo ist der Erdkern?"] }],
	["geo-weltkarte", 2, { Kontinent: ["Antarktika", "Asien"], Ozean: ["Arktischer Ozean"], Entscheidung: ["Der Pazifik kommt in die Mitte.", "Süden steht oben."] }],
	["geo-gradnetz", 2, { "geographische Breite": ["0° am Äquator", "34° Süd", "48° Nord"], "geographische Länge": ["0° durch Greenwich", "11,5° Ost", "78,5° West"] }],
	["geo-massstab", 1, { "1.": ["1 cm entspricht 25 000 cm."], "2.": ["25 000 cm sind 250 m."], "3.": ["8 · 250 m = 2 000 m"], "4.": ["2 000 m = 2 km"] }],
	["geo-massstab", 2, { "1 : 25 000": ["1 cm sind 250 m.", "4 cm sind 1 km."], "1 : 50 000": ["1 cm sind 500 m.", "4 cm sind 2 km."], "nicht sicher": ["vergrößertes Kartenfoto ohne Maßstabsleiste"] }],
	["geo-orientierung", 2, { "Lage zu etwas anderem": ["Der Park liegt neben dem Fluss.", "Die Schule liegt südlich des Bahnhofs."], "genaue Angabe": ["Der Gipfel liegt 800 m hoch.", "Der Ort liegt bei 48° Nord, 11,5° Ost."], Steilheit: ["Die Höhenlinien liegen sehr eng."] }],
	["geo-forschungsreisen", 0, { "nur früher": ["Nur der Wind treibt das Schiff an."], "nur heute": ["Per Funk Hilfe rufen", "Satellitenbilder zeigen das Eis."], beide: ["Genug Essen mitnehmen", "Sich vor Kälte schützen"] }],
	["geo-lebensraeume", 0, { "natürliche Bedingung": ["Es fällt sehr wenig Regen.", "Im Winter bleibt es lange dunkel.", "Nachts kühlt die Luft stark ab."], Anpassung: ["Die Wände sind dick gedämmt.", "Ein Dach spendet Schatten.", "Wasser wird in Tanks gespeichert."] }],
	["geo-lebensraeume", 1, { "starke Sonne": ["schmale, schattige Gassen"], "wenig Wasser": ["Leitungen und Wasserspeicher"], "große Kälte": ["mehrere Schichten Kleidung"], "langes Dunkel": ["helle Lampen und Reflektoren"] }],
	["geo-platten", 2, { "aus dem Erdinneren": ["Die Erde bebt.", "Ein Gebirge faltet sich auf.", "Ein Vulkan bricht aus."], "von außen": ["Ein Fluss trägt sein Ufer ab.", "Wind weht Sand davon."] }],
	["geo-gesteine", 1, { "1.": ["Verwitterung lockert den Fels."], "2.": ["Ein Fluss trägt den Sand fort."], "3.": ["Der Sand lagert sich in einem Becken ab."], "4.": ["Schichten verdichten und verkitten ihn."] }],
	["geo-gesteine", 2, { magmatisch: ["Lava kühlt ab und wird fest.", "Magma erstarrt in der Tiefe."], Sediment: ["Sand wird abgelagert und verkittet.", "Schlamm wird unter neuen Schichten fest."], umgewandelt: ["Gestein verändert sich unter Druck, schmilzt aber nicht."] }],
	["geo-abtragung", 2, { Verwitterung: ["Eis weitet einen Spalt im Fels."], "Abtragung und Transport": ["Ein Bach nimmt Sand mit.", "Wind trägt feinen Boden vom Feld."], Ablagerung: ["In der Sahara wächst eine Düne: Sand bleibt liegen.", "Kies bleibt an einer ruhigen Stelle liegen."] }],
	["geo-naturrisiken", 1, { Nutzen: ["Ein Wasserrad erzeugt Strom.", "Vulkanwärme heizt Häuser."], Vorsorge: ["Die Schule übt den Fluchtweg.", "Neue Häuser stehen außerhalb der Gefahrenzone."], "leeres Versprechen": ["Dieser Deich hält jedes Hochwasser ab.", "Unser Messgerät verhindert den Ausbruch."] }],
	["geo-umwelt", 0, { Parkplatz: ["„Der Bus fährt abends nicht mehr.“", "„Ich finde nie einen Platz für mein Auto.“"], Spielbereich: ["„Wir wollen klettern und toben!“"], Blühfläche: ["„Bienen brauchen Nahrung.“", "„Der Regen soll im Boden versickern.“"] }],
	["geo-deutschland", 1, { Berlin: ["Hauptstadt von ganz Deutschland", "Stadt und Bundesland zugleich"], München: ["Landeshauptstadt Bayerns", "Ziel deiner Zugfahrt an der Isar"], Bayern: ["Bundesland im Südosten", "Bundesland mit Nürnberg und Augsburg"] }],
	["geo-deutschland", 2, { "1.": ["groben Umriss zeichnen"], "2.": ["Nordsee und Ostsee eintragen"], "3.": ["Bayern, Berlin, München einsetzen"], "4.": ["mit dem Atlas prüfen und verbessern"] }],
	["geo-bayern", 2, { Donau: ["An diesem Fluss liegt Regensburg.", "Hier münden Isar und Inn."], Main: ["An diesem Fluss liegt Würzburg.", "Er mündet in den Rhein."], Regierungssitz: ["Für Mittelfranken ist das Ansbach.", "Für Niederbayern ist das Landshut."] }],
	["geo-grosslandschaften", 1, { "1. ganz im Norden": ["Norddeutsches Tiefland"], "2.": ["Mittelgebirge"], "3.": ["Alpenvorland"], "4. ganz im Süden": ["Alpen"] }],
	["geo-grosslandschaften", 2, { Tiefland: ["„Vom Deich siehst du kilometerweit!“"], Mittelgebirge: ["„Unser Tal liegt zwischen bewaldeten Bergen im Harz.“"], Alpenvorland: ["„Der Gletscher hat uns einen See gelassen.“"], Alpen: ["„Im Mai lag auf dem Gipfel noch Schnee.“"] }],
	["geo-themenkarten", 1, { Beobachtung: ["Im Allgäu steht ein Weidezeichen.", "Im Westen liegen Städte dicht beieinander."], Vermutung: ["Der gute Boden könnte Bauern angelockt haben.", "Flüsse haben vielleicht den Handel erleichtert."], "falscher Schluss": ["Wo kein Zeichen ist, lebt niemand."] }],
	["geo-schutzgebiete", 1, { "Bayerischer Wald": ["liegt an der Grenze zu Tschechien", "Totholz bleibt für Käfer und Spechte liegen."], Wattenmeer: ["Seehunde ruhen auf Sandbänken.", "wird von Ebbe und Flut geprägt"], beide: ["Besucher müssen die Regeln vor Ort beachten.", "Natur soll sich nach eigenen Abläufen entwickeln."] }],
	["geo-schutzgebiete", 2, { Lage: ["im Osten Bayerns, bei Tschechien"], Schutzgrund: ["Lebensraum für seltene Waldarten"], "Regel vor Ort": ["auf markierten Wegen bleiben"], Quelle: ["Internetseite der Parkverwaltung"] }],
	["geo-stadt", 1, { "alter Kern": ["Eine Stadtmauer steht um einen alten Markt.", "Enge Straßen führen zum Rathaus."], "Funktion heute": ["In diesem Gebäude wird unterrichtet.", "In diesem Park erholen sich Menschen."], "Stadt und Umland": ["Die Läden versorgen auch die Dörfer ringsum.", "Viele fahren täglich aus Nachbarorten her."] }],
	["geo-stadt", 2, { Versorgung: ["Bäckerei", "Wochenmarkt"], Bildung: ["Bücherei", "Schule"], Erholung: ["Spielplatz"], Verkehr: ["Bahnhof"] }],
	["geo-exkursion", 0, { "1.": ["Frage festlegen: Wo ist Schatten?"], "2.": ["Route und Haltepunkte markieren"], "3.": ["Schatten und Uhrzeit vor Ort notieren"], "4.": ["Ergebnis in einer Skizze zeigen"] }],
	["geo-lebensqualitaet", 1, { Stadtplan: ["In welcher Straße liegt die Bücherei?"], Wanderkarte: ["Wie steil wird es bis zum Gipfel?"], Liniennetz: ["Welcher Bus fährt zum Waldrand?", "Wo steige ich in die Linie 2 um?"], Radkarte: ["Wo gibt es einen eigenen Radweg?"] }],
	["geo-aktuelle-frage", 0, { "Wo?": ["auf dem Platz vor der Bücherei"], "Wann?": ["Beratung am 4. Mai"], "Wen betrifft es?": ["Kinder auf dem Schulweg", "Leute, die dort parken"], "Was fragst du?": ["Welche Fußwege werden kürzer?"] }],
	["geo-quellen", 1, { "Tatsache prüfen": ["Die Sitzung war am 4. Mai.", "Heute stehen acht Autos auf dem Platz."], Planung: ["Der Entwurf sieht neue Bänke vor.", "Der Weg soll quer über den Platz führen."], Meinung: ["Herrn Brandl ist das zu teuer.", "Oma Hilde findet den Entwurf schön."] }],
	["geo-urteil", 0, { Beleg: ["Acht Parkplätze fallen weg.", "Der Plan zeigt einen Weg quer über den Platz."], Kriterium: ["Alle sollen ohne Stufen hinkommen.", "Kurze Wege sind mir wichtig."], Grenze: ["Ob der Schatten reicht, ist noch ungeklärt.", "Was der Umbau kostet, steht nicht im Plan."] }],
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
	const story = lessonOf("geo-karten");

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
		const text = "Eine Karte zeigt nur, was für ihr Thema wichtig ist.";
		const ids = LESSONS.map((l) => l.id);
		const old = {
			resetAt: 0,
			activeLessonId: ids[3],
			level: 2,
			quizDone: ids,
			workshopDone: ids,
			writingDone: ids.map((id) => writingKey(id, 1)),
			drafts: Object.fromEntries(ids.map((id) => [writingKey(id, 1), text])),
			project: { ...freshProgress().project, place: "Marktplatz" },
		};
		const progress = parseProgress(JSON.stringify(old));
		const { earlier, ...rest } = progress;
		expect(rest).toEqual({ ...old, goals: [], solved: [] });
		// Lessons with an old model or the worksheet needed more than these marks.
		expect(earlier).toHaveLength(31 - 9 - 3);
		for (const lesson of LESSONS) {
			const finished = earlier.includes(lesson.id);
			expect(isComplete(progress, lesson.id)).toBe(finished);
			expect(starsOf(progress, lesson)).toEqual([true, finished, false]);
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

describe("the way from space to school", () => {
	const page = (done: string[], more: Partial<WayState> = {}) =>
		wayHtml({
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
	it("has one stop for every lesson, each in its area and apart from the others", () => {
		expect(STOPS).toHaveLength(LESSONS.length);
		LESSONS.forEach((lesson, i) => {
			const [x, y] = STOPS[i];
			const { from, to } = AREAS[lesson.lb];
			expect(y - 20).toBeGreaterThanOrEqual(from);
			expect(y + 20).toBeLessThanOrEqual(to);
			expect(x).toBeGreaterThanOrEqual(24);
			expect(x).toBeLessThanOrEqual(396);
			for (const [ox, oy] of STOPS.slice(0, i))
				expect(Math.hypot(x - ox, y - oy)).toBeGreaterThan(48);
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
	it("introduces the two guides once and then says where to go on", () => {
		const first = page([]);
		expect(first).toContain("Ich bin Malin");
		expect(first).toContain("ich bin Kian");
		expect(first).toContain("Los geht’s");
		const later = page([LESSONS[0].id], { next: LESSONS[1] });
		expect(later).not.toContain("Ich bin Malin");
		expect(later).toContain("Weiter");
	});
	it("stamps one page of the passport for every finished lesson", () => {
		expect(count(page([]), 'class="passport-page"')).toBe(0);
		const html = page(LESSONS.map((l) => l.id));
		expect(count(html, 'class="passport-page"')).toBe(LESSONS.length);
		expect(html).not.toMatch(/NaN|undefined/);
	});
	it("shows the new stamp on arrival and says when an area is complete", () => {
		const own = LESSONS.filter((l) => l.lb === 1);
		const one = page([own[0].id], { arrival: own[0], next: own[1] });
		expect(one).toContain(`Neuer Stempel: ${STAMPS[own[0].id]}!`);
		const last = own[own.length - 1];
		expect(page(own.map((l) => l.id), { arrival: last })).toContain("alles geschafft!");
	});
	it("gives every lesson an own stamp with a drawing and a short line", () => {
		expect(new Set(Object.values(STAMPS)).size).toBe(LESSONS.length);
		expect(new Set(Object.values(ICONS)).size).toBe(LESSONS.length);
		for (const studio of STUDIO) {
			const html = passportPage(lessonOf(studio.id), studio);
			expect(html).toContain(STAMPS[studio.id]);
			expect(html).toMatch(/<svg[^>]*role="img"/);
			expect(html).not.toMatch(/NaN|undefined/);
			expect(studio.note.split(/\s+/).length, studio.id).toBeLessThanOrEqual(12);
			expect(studio.topic.split(/\s+/).length, studio.id).toBeLessThanOrEqual(9);
		}
	});
});
