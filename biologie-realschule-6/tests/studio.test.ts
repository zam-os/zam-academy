import { describe, expect, it, vi } from "vitest";
import { findLesson, LESSONS, STAGES } from "../src/curriculum";
import type { Lesson } from "../src/model/types";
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
import { FORMER_MODELS, MODEL_ROUND } from "../src/storage/former";
import { STUDIO } from "../src/studio/content";
import {
	answerTalk,
	checkOrder,
	markSegment,
	optionsOf,
	placeCard,
	type RoundState,
	roundDone,
	solves,
	startRound,
	tapTarget,
} from "../src/studio/engine";
import { AREAS, type CampState, campHtml, STOPS } from "../src/studio/camp";
import { print, PRINTS } from "../src/studio/prints";
import { plain, rich } from "../src/studio/rich";
import { ICONS } from "../src/studio/icons";
import { type Picture, pictureHtml } from "../src/studio/scenes/picture";
import {
	bonusTasks,
	requiredTasks,
	rowMarks,
	starsOf,
	tasksOpen,
} from "../src/studio/stars";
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
	["b6-forschen", 0, {"Schritt 1":["Frage und Vermutung aufschreiben"],"Schritt 2":["Versuch und Kontrolle planen"],"Schritt 3":["durchführen und Protokoll führen"],"Schritt 4":["vergleichen und die Vermutung prüfen"]}],
	["b6-mikroskop", 1, {"Schritt 1":["eine dünne Zwiebelhaut auflegen"],"Schritt 2":["mit dem kleinsten Objektiv scharf stellen"],"Schritt 3":["vorsichtig stärker vergrößern"],"Schritt 4":["zeichnen und beschriften"]}],
	["b6-mikroskop", 2, {"kommt hinein":["der Name „Zellkern“ mit einem Strich","die Vergrößerung: 100-fach","die Zellwände, die sie sieht"],"bleibt draußen":["Chloroplasten, weil Pflanzen sie oft haben","Farben, damit es schöner aussieht"]}],
	["b6-bestimmen", 0, {"sichtbares Merkmal":["Auf dem Rücken liegen Schuppen.","Das Tier hat Federn.","Die Haut glänzt feucht."],"nur ein Eindruck":["Bestimmt ist es ein Säugetier.","Das Tier sieht nett aus.","Es wirkt irgendwie gefährlich."]}],
	["b6-bestimmen", 1, {"A":["Amsel"],"B":["Igel"],"C":["Bachforelle"],"D":["Grasfrosch"],"E":["Zauneidechse"]}],
	["b6-quellen", 0, {"Frage":["Wie schnell wächst ein Bohnenspross?"],"Material":["Topf, Erde, Bohne, Lineal"],"Durchführung":["Ich messe an Tag 1, 3 und 5."],"Beobachtung":["An Tag 5 ist der Spross 7 cm lang."],"Auswertung":["Er wuchs am Ende schneller als am Anfang."]}],
	["b6-quellen", 2, {"spricht für sie":["Name und Jahr stehen dabei.","Sie vergleicht mit und ohne das Mittel.","Sie zeigt Messwerte mit Einheiten."],"macht misstrauisch":["Dort steht nur „Super!“.","Sie will etwas verkaufen."]}],
	["b6-bewerten", 0, {"Beschreibung":["An der Straße wurden zwölf Kröten gezählt.","Die Lampe steht drei Meter neben dem Ufer.","Fledermäuse jagen in der Nacht."],"Bewertung":["Den Kröten zu helfen ist uns besonders wichtig.","Ein heller Weg ist besser als ein dunkler.","Nachts sollte das Licht aus sein."]}],
	["b6-merkmale", 0, {"erworben oder gelernt":["Fahrrad fahren können","ein Loch für den Ohrring","eine Narbe nach einem Sturz"],"Anlagen und Umwelt":["das Gewicht eines Hundes","die Höhe einer Sonnenblume","die Körpergröße eines Menschen"]}],
	["b6-keimzellen", 0, {"Mensch":["Ein Spermium schwimmt zur Eizelle."],"beide":["Erbinformation wird neu gemischt.","Zwei Keimzellen verschmelzen."],"Samenpflanze":["Die Eizelle liegt in einer Samenanlage.","Ein Pollenschlauch wächst."]}],
	["b6-keimzellen", 2, {"zuerst":["Pollen landet auf der Narbe."],"dann":["Ein Pollenschlauch wächst nach unten."],"danach":["Männliche Keimzellen erreichen die Eizelle."],"am Ende":["Zwei Keimzellen verschmelzen."]}],
	["b6-pubertaet", 0, {"primäres Merkmal":["Die Eierstöcke sind schon angelegt.","Die Hoden sind schon angelegt."],"sekundäres Merkmal":["Die Brust entwickelt sich.","Die Stimme wird tiefer."],"Gefühle und Wünsche":["Der Wunsch, allein zu entscheiden, wächst.","Die Laune wechselt schneller."]}],
	["b6-organe", 1, {"1 Hoden":["Hier entstehen Spermien."],"2 Nebenhoden":["Hier reifen sie und warten."],"3 Samenleiter":["Er führt die Spermien nach oben."],"4 Drüsen":["Hier kommt Flüssigkeit dazu."],"5 Harnröhre":["Durch sie gelangen Spermien nach außen."]}],
	["b6-organe", 2, {"tut gut":["bei Schmerzen in die Arztpraxis gehen","jeden Tag frische Unterwäsche","äußere Geschlechtsorgane sanft waschen"],"lieber nicht":["die Vagina innen ausspülen","starkes Parfüm auf die Haut sprühen"]}],
	["b6-verantwortung", 0, {"stimmt":["Auch beim ersten Mal ist eine Schwangerschaft möglich.","Bei medizinischen Fragen hilft die Arztpraxis.","Ein Ja darf man zurücknehmen."],"Irrtum":["Die Pille schützt vor Infektionen.","Ein Kondom schützt vor jedem Risiko.","Wer Ja gesagt hat, muss weitermachen."]}],
	["b6-verantwortung", 1, {"gegen Schwangerschaft":["Das Kondom hält Spermien zurück.","Die Pille verhindert den Eisprung."],"gegen Infektionen":["Das Kondom hält Erreger zurück."],"Einverständnis":["Beide sagen freiwillig Ja.","Ein Nein wird sofort geachtet."]}],
	["b6-vermehrung", 0, {"geschlechtlich":["Aus einem Bohnensamen wächst ein Keimling.","Nach der Befruchtung entsteht ein Kirschkern."],"ungeschlechtlich":["Aus einer Kartoffelknolle wächst eine neue Pflanze.","Ein Trieb der Minze bekommt im Glas Wurzeln.","Eine Erdbeere bildet am Ausläufer eine neue Pflanze."]}],
	["b6-vermehrung", 1, {"vom Ausläufer":["Pflanze A","Pflanze C"],"aus einem Samen":["Pflanze B","Pflanze D"]}],
	["b6-vermehrung", 2, {"Schritt 1":["Die Mutterpflanze schickt einen langen Trieb aus."],"Schritt 2":["Der Trieb berührt die Erde und bildet Wurzeln."],"Schritt 3":["Mit den Wurzeln versorgt sich die Jungpflanze selbst."],"Schritt 4":["Die Verbindung zur Mutterpflanze vertrocknet."]}],
	["b6-bluete", 0, {"schützen oder anlocken":["Kelchblätter","Kronblätter"],"Pollen bilden":["Staubbeutel"],"gehört zum Stempel":["Fruchtknoten","Griffel","Narbe"]}],
	["b6-bestaeubung", 0, {"Schritt 1":["Pollen gelangt auf die passende Narbe."],"Schritt 2":["Ein Pollenschlauch wächst zur Samenanlage."],"Schritt 3":["Männliche Keimzelle und Eizelle verschmelzen."],"Schritt 4":["Samen und Frucht entwickeln sich."]}],
	["b6-bestaeubung", 1, {"Hasel: Windblüte":["blüht, bevor die Blätter kommen","lange, hängende Kätzchen","streut sehr viel leichten Pollen"],"Kirsche: Insektenblüte":["auffällige weiße Kronblätter","duftet und bietet Nektar"]}],
	["b6-fruechte", 0, {"mit dem Wind":["Ahornfrucht mit Flügeln","Löwenzahnfrucht mit Haarkranz"],"außen am Tier":["Klettfrucht mit Haken"],"gefressen":["Holunderbeere mit kleinen Kernen","saftige Kirsche mit hartem Kern"]}],
	["b6-fruechte", 2, {"Klette: Haken":["Klettverschluss am Schuh"],"Löwenzahn: Schirm":["Fallschirm"],"Ahorn: drehender Flügel":["Rotor eines Hubschraubers"]}],
	["b6-keimung", 0, {"Keimung möglich":["feucht, Luft, 20 °C, im dunklen Schrank","feuchtes Papier, Luft, 20 °C"],"keimt kaum":["feucht, Luft, im Kühlschrank bei 5 °C","tief unter Wasser, 20 °C","trockenes Papier, Luft, 20 °C"]}],
	["b6-keimung", 1, {"schon zum Keimen":["Sauerstoff aus der Luft","Wasser zum Quellen","geeignete Wärme"],"erst zum Weiterwachsen":["Licht auf den Blättern","Mineralsalze aus dem Boden"]}],
	["b6-wirbeltierklassen", 0, {"Fische":["Schuppen unter einer Schleimschicht"],"Amphibien":["dünne, feuchte Haut mit Drüsen"],"Reptilien":["trockene Schuppen aus Horn"],"Vögel":["Federn"],"Säugetiere":["Haare oder Fell"]}],
	["b6-wirbeltierklassen", 2, {"verrät die Klasse":["Es hat Federn.","Es säugt seine Jungen."],"sagt zu wenig":["Es kann fliegen.","Es lebt im Wasser.","Es legt Eier."]}],
	["b6-fische", 0, {"Schritt 1":["Wasser strömt durch das offene Maul."],"Schritt 2":["Das Wasser fließt an den Kiemen vorbei."],"Schritt 3":["Sauerstoff geht ins Blut über."],"Schritt 4":["Das Blut bringt ihn zu den Muskeln."]}],
	["b6-fische", 1, {"Kiemen":["Sauerstoff aufnehmen"],"Schwanzflosse":["den Fisch vorwärtstreiben"],"Schwimmblase":["auf einer Höhe schweben"],"schmaler Körper":["das Wasser wenig bremsen lassen"]}],
	["b6-amphibien", 0, {"zuerst":["Laichballen im Wasser"],"dann":["Kaulquappe ohne Beine"],"danach":["Kaulquappe mit Hinterbeinen"],"später":["vier Beine, kurzer Schwanz"],"zuletzt":["junger Frosch an Land"]}],
	["b6-amphibien", 1, {"Kaulquappe":["atmet mit Kiemen","rudert mit dem Schwanz","schabt Algen von Steinen"],"erwachsener Frosch":["atmet mit Lungen und Haut","springt mit langen Hinterbeinen"]}],
	["b6-reptilien", 0, {"Zauneidechse":["Eier mit Hülle in warmer Erde","Junge sehen aus wie kleine Erwachsene","trockene Hornschuppen"],"Grasfrosch":["Junge leben als Kaulquappen","Laich im Weiher","dünne, feuchte Haut"]}],
	["b6-reptilien", 1, {"A: Blindschleiche":["Schuppen aus Horn","ein Kopf mit Auge","eine Wirbelsäule"],"B: Regenwurm":["innen keine Knochen","viele Ringe am Körper"]}],
	["b6-voegel", 0, {"fliegen":["bei Pinguinen ganz kurz, denn sie heben nie ab","lang und fest, sitzt am Flügel"],"wärmen":["flauschig, liegt nah an der Haut","steckt auch in Winterjacken"],"schützen":["glatt, liegt außen wie ein Dachziegel"]}],
	["b6-saeugetiere", 0, {"gilt für alle":["Die Jungen trinken Milch.","Sie atmen mit Lungen.","Sie haben eine Wirbelsäule."],"gilt nur für manche":["Sie bringen lebende Junge zur Welt.","Sie laufen auf vier Beinen.","Sie leben an Land."]}],
	["b6-saeugetiere", 2, {"Maulwurf":["breite Schaufel zum Graben"],"Fledermaus":["Flughaut zwischen langen Fingern"],"Delfin":["glatte Flosse zum Steuern"],"Pferd":["langes Bein mit Huf zum Laufen"]}],
	["b6-temperatur", 0, {"gleichwarm":["Amsel","Igel","Mensch"],"wechselwarm":["Blindschleiche","Forelle","Grasfrosch"]}],
	["b6-temperatur", 1, {"Kurve A":["bleibt den ganzen Tag bei etwa 41 °C","passt zu einer Amsel"],"Kurve B":["ist um 6 Uhr am niedrigsten","passt zu einer Eidechse","steigt am Vormittag stark an"]}],
	["b6-verhalten", 0, {"innerartlich":["Ein Amselmännchen singt, ein anderes hält Abstand.","Ein Küken piept, die Henne kommt.","Eine Biene zeigt den anderen tanzend den Weg."],"zwischenartlich":["Eine Blüte lockt mit ihrer Farbe eine Biene an.","Eine Katze faucht einen Hund an."]}],
	["b6-verhalten", 1, {"Gesang im Frühjahr":["Revier anzeigen und Partnerin anlocken"],"Jungvögel betteln":["Die Eltern bringen Futter."],"Warnruf der Amsel":["Andere fliehen vor der Katze."],"Stare fliegen im Schwarm":["Der Einzelne wird seltener erwischt."]}],
	["b6-lebensraum", 0, {"Biotop":["das Licht am Mittag","das Regenwasser","die Temperatur am Boden"],"Biozönose":["Pilze im alten Laub","der Haselstrauch","die Amsel im Nest"]}],
	["b6-lebensraum", 1, {"Nahrung":["Die Amsel pickt rote Beeren."],"Schutz":["Ein Nest liegt zwischen Dornen versteckt."],"Konkurrenz":["Zwei Sträucher drängen sich zum Licht."],"Die Hecke verändert ihr Biotop.":["Im Schatten bleibt der Boden feucht."]}],
	["b6-jahreszeiten", 0, {"Jahresrhythmus":["Im Herbst fällt das Laub.","Im Januar ist der Weiher zugefroren.","Im März kommen die Stare zurück."],"langfristiger Wandel":["Seit zehn Jahren wird die Senke jeden Sommer trockener.","Wo 1990 Wiese war, stehen heute 40 Häuser."]}],
	["b6-jahreszeiten", 1, {"zeigt es":["2017 stand den ganzen Juni über Wasser in der Senke.","2025 waren es nur noch 4 Tage.","Von Säule zu Säule wurden es weniger Tage."],"zeigt es nicht":["Im Dezember ist die Senke voll.","Schuld ist die neue Straße."]}],
	["b6-nischen", 0, {"Futter":["Raupen, im Winter auch Samen"],"Platz für Junge":["Baumhöhle oder Nistkasten"],"Tageszeit":["Sie sucht im Hellen."],"Feind":["Der Sperber jagt sie."]}],
	["b6-nischen", 2, {"darf ich sagen":["Hier ist es wohl oft feucht.","Ich messe die Feuchte nach.","Ich schaue nach einer Woche noch einmal."],"geht zu weit":["Das Moos wollte in den Schatten.","Hier fließt immer sauberes Wasser."]}],
	["b6-insekten", 0, {"Insekt":["Tier A","Tier D"],"kein Insekt":["Tier B","Tier C","Tier E"]}],
	["b6-insekten", 1, {"zuerst":["Das Weibchen legt Eier auf ein Blatt."],"dann":["Eine Raupe schlüpft und frisst."],"danach":["Die Raupe wird zur Puppe und ruht."],"zuletzt":["Ein Falter schlüpft und entfaltet seine Flügel."]}],
	["b6-nahrungsnetz", 0, {"Gras → Hase":["Der Hase frisst Gras."],"Hase → Fuchs":["Der Fuchs frisst den Hasen."],"Mücke → Fledermaus":["Die Fledermaus fängt Insekten."],"Apfel → Mensch":["Du bist Teil eines Nahrungsnetzes."]}],
	["b6-nahrungsnetz", 1, {"Produzent":["Alge im Weiher","Gras","Haselstrauch"],"Konsument":["Mensch","Raupe","Sperber"]}],
	["b6-stoffkreislauf", 0, {"Schritt 1":["Ein Blatt fällt zu Boden."],"Schritt 2":["Asseln und Würmer zerkleinern es."],"Schritt 3":["Pilze und Bakterien bauen die Reste ab."],"Schritt 4":["Mineralsalze werden frei."],"Schritt 5":["Wurzeln nehmen sie auf."]}],
	["b6-stoffkreislauf", 1, {"kreist":["Mineralsalze im Boden","Wasser: Regen, Pflanze, Luft, Regen"],"fließt hindurch":["Energie aus dem Sonnenlicht","Wärme, die ein Tier abgibt"]}],
	["b6-schutz", 0, {"Eingriff":["Bagger entfernen die Sträucher."],"erste Folge":["Die Sonne scheint auf den Boden."],"dann":["Der Boden wird warm und trocken."],"am Ende":["Asseln und Regenwürmer ziehen sich zurück."]}],
	["b6-schutz", 1, {"Beleg":["Am 3. Juni lag ein Nest mit drei Eiern in der Hecke.","Unter der Hecke waren es mittags 18 °C, daneben 27 °C."],"Maßstab":["Der Schulweg soll sicher sein.","Kein Tier soll seinen Brutplatz verlieren."],"offene Frage":["Wie breit muss der Weg wirklich sein?"]}],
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

/** The sentences that are right, read again one by one apart from the lessons. */
const RIGHT_SENTENCES: Record<string, string[]> = {
	"b6-forschen/t2": ["die Menge Wasser","die Temperatur","die Zahl der Bohnen"],
	"b6-forschen/b2": ["Das Ergebnis ließ sich wiederholen.","Trocken keimte in keiner Gruppe ein Same."],
	"b6-mikroskop/t2": ["die Beine eines Käfers","die Äste einer Feder"],
	"b6-mikroskop/b2": ["Ich habe beim Drehen nicht von der Seite geschaut.","Ich habe gleich das längste Objektiv genommen."],
	"b6-bestimmen/t2": ["Wie atmet das Tier?","Wie entwickeln sich die Jungen?","Womit ist der Körper bedeckt?"],
	"b6-bestimmen/b2": ["Hat das Tier Flossen?","Hat das Tier vier Beine?"],
	"b6-quellen/t2": ["Welche Belege nennt er?","Wer hat ihn geschrieben?","Wie alt ist er?"],
	"b6-quellen/b2": ["Wie hoch wurden Tomaten ohne das Mittel?","Wie viele Pflanzen wurden gemessen?"],
	"b6-bewerten/t2": ["Alle sollten beim Tragen helfen.","Kröten zu retten ist wichtiger als ein schöner Rasen."],
	"b6-bewerten/b2": ["Fledermäuse in Nächten mit Licht","Fledermäuse in Nächten ohne Licht"],
	"b6-merkmale/t2": ["das Schwimmenkönnen","eine Narbe am Knie","einen gebrochenen Arm"],
	"b6-merkmale/b2": ["in der Kraft ihrer Arme","in einer Narbe am Ellenbogen"],
	"b6-keimzellen/t2": ["Die Anlagen werden neu gemischt.","Es gibt Eizellen."],
	"b6-pubertaet/t2": ["der Wunsch nach mehr Freiheit","schnelles Wachsen","wechselnde Gefühle"],
	"b6-pubertaet/b2": ["Bei Lia begann sie mit 11, bei Noah erst mit 13.","Der Beginn ist von Mensch zu Mensch verschieden."],
	"b6-organe/b2": ["Eileiter","Gebärmutter"],
	"b6-verantwortung/t2": ["Sie ist ein Thema für die Arztpraxis.","Sie wirkt auf den Eisprung."],
	"b6-verantwortung/b2": ["„Alle anderen machen es doch.“","„Wenn du mich magst, tust du das.“"],
	"b6-vermehrung/t2": ["Ausläufer der Erdbeere","Steckling der Minze"],
	"b6-vermehrung/b2": ["Auch gute Anlagen brauchen Sonne und Wasser.","Ausläufer haben fast dieselben Anlagen."],
	"b6-bluete/b2": ["Der Wind kann ihren Pollen leicht mitnehmen.","Große Narben fangen Pollen aus der Luft."],
	"b6-bestaeubung/t2": ["Duft","leuchtende Farben","süßer Nektar"],
	"b6-fruechte/t2": ["dünne Flügel","ein Haarkranz","geringes Gewicht"],
	"b6-fruechte/b2": ["Klebrige Samen bleiben an Ästen hängen.","Vögel fressen die Beeren."],
	"b6-keimung/t2": ["Er ist blass.","Er ist lang und dünn.","Er ist schwach."],
	"b6-wirbeltierklassen/t2": ["Fledermaus","Igel","Wal"],
	"b6-fische/t2": ["glatter Schleim","kräftige Schwanzflosse","schmaler Körper"],
	"b6-amphibien/t2": ["Schatten unter Blättern","ein Bad im Weiher","feuchtes Moos"],
	"b6-amphibien/b2": ["Nicht jede Amphibie braucht einen Teich zum Laichen.","Seine Entwicklung passt zum Leben ohne Tümpel."],
	"b6-reptilien/t2": ["Blindschleiche","Kreuzotter","Meeresschildkröte"],
	"b6-reptilien/b2": ["Im Körper bekommen die Eier mehr Wärme.","Nicht alle Reptilien legen ihre Eier ab."],
	"b6-voegel/t2": ["Dotter und Eiweiß","Luft durch die Schale","Wärme"],
	"b6-voegel/b2": ["Hält die Feder warm?","Wie schlägt ein Vogel mit den Flügeln?"],
	"b6-saeugetiere/t2": ["Finger","Oberarm","Unterarm"],
	"b6-saeugetiere/b1": ["das Fell","die Milch"],
	"b6-temperatur/t2": ["Grasfrosch","Zauneidechse"],
	"b6-temperatur/b2": ["Es ist vermutlich wechselwarm.","Seine Temperatur änderte sich um 22 Grad."],
	"b6-verhalten/t2": ["mit Duft","mit Lauten","mit der Körperhaltung"],
	"b6-verhalten/b2": ["Ihr Aussehen wirkt als Signal auf andere Arten.","Vögel meiden sie, weil sie schon Wespen kennen."],
	"b6-lebensraum/t2": ["Bodenart","Regen","Wind"],
	"b6-jahreszeiten/t2": ["das Laub der Buchen","die Tageslänge","die Temperatur"],
	"b6-nischen/t2": ["Er braucht Laub für den Winter.","Er frisst Käfer und Schnecken.","Er ist nachts unterwegs."],
	"b6-insekten/t2": ["Sie bestäuben Blüten.","Sie fressen totes Laub.","Sie sind Nahrung für Vögel."],
	"b6-insekten/b2": ["Ihre Entwicklung gleicht mehr der Heuschrecke.","Junge und Alte leben in verschiedenen Lebensräumen."],
	"b6-nahrungsnetz/b2": ["Beim Sperber kommt am wenigsten Energie an.","Ein einziger Produzent kann sehr viele Tiere ernähren."],
	"b6-stoffkreislauf/t2": ["Assel","Regenwurm","Schimmelpilz"],
	"b6-stoffkreislauf/b2": ["Bei jedem Lebewesen einen Pfeil „Wärme“ nach außen malen.","Einen Pfeil von der Sonne zu den Pflanzen malen."],
	"b6-schutz/t2": ["auf dem Weg bleiben","den Hund im Frühjahr anleinen","keinen Müll hineinwerfen"],
	"b6-schutz/b2": ["das Abwasser in die Kläranlage leiten","das Rohr finden und schließen"],
};

describe("practice tasks", () => {
	it("takes exactly the sentences that are right", () => {
		const found = STUDIO.flatMap((s) =>
			[...s.practice, ...s.bonus].flatMap((t) =>
				t.kind === "tap"
					? [[`${s.id}/${t.id}`, t.answers.map((i) => t.segments[i]).sort()]]
					: [],
			),
		);
		expect(Object.fromEntries(found)).toEqual(RIGHT_SENTENCES);
	});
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
	it("spreads the sentences to tap, so that no place gives them away", () => {
		const taps = LESSONS.flatMap((l) => [...requiredTasks(l), ...bonusTasks(l)])
			.filter((t) => t.kind === "tap")
			.filter((t) => t.segments.length === 4);
		for (const size of [2, 3]) {
			const some = taps.filter((t) => t.answers.length === size);
			expect(some.length).toBeGreaterThan(15);
			for (const place of [0, 1, 2, 3]) {
				const share =
					some.filter((t) => t.answers.includes(place)).length / some.length;
				expect(Math.abs(share - size / 4), `${size} at ${place}`).toBeLessThan(0.15);
			}
			const sets = some.map((t) => t.answers.join());
			for (const set of new Set(sets))
				expect(sets.filter((x) => x === set).length / sets.length).toBeLessThan(0.35);
		}
	});
});

describe("text on the page", () => {
	it("keeps a number and what belongs to it on one line", () => {
		expect(rich("bis zu *18 °C* am Tag")).toBe('bis zu <b class="term">18\u00a0°C</b> am Tag');
		expect(rich("9 gleiche Töpfe")).toBe("9 gleiche Töpfe");
		// The page compares what it shows with this text before it speaks again.
		expect(plain("um *14 Uhr* 7 cm, nach 10 Tagen 1 200 ml")).toBe("um 14\u00a0Uhr 7\u00a0cm, nach 10\u00a0Tagen 1\u00a0200\u00a0ml");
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
		// Another lesson may show further parts of the same picture on a card.
		for (const other of STUDIO)
			for (const p of other.pieces)
				if (p.picture === picture)
					for (const part of (p.look ?? "0").split(" ")) known.add(part);
		for (const r of STUDIO.flatMap((other) => other.rounds))
			if (r.kind === "place" && r.picture === picture)
				for (const part of (r.look ?? "0").split(" ")) known.add(part);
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
	it("shows the picture that a round tells the child to read", () => {
		const names = /(^|[^\p{L}])(Bild|Schaubild|Diagramm|Foto|Kurven?|Säulen?|Tafel|Beet|Blüten|Schlüssel)(?!\p{L})/u;
		const blind = STUDIO.flatMap(({ id, rounds }) =>
			rounds.flatMap((r, i) => {
				if (r.kind !== "place" && r.kind !== "mark") return [];
				const words = [r.title, r.prompt, ...(r.kind === "place" ? r.zones.map((z) => z.label) : [])];
				const shown = r.kind === "place" && r.picture;
				return names.test(words.join(" ")) && !shown ? [`${id}, round ${i + 1}`] : [];
			}),
		);
		expect(blind).toEqual([]);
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
				if (r.kind === "place") uses(r.picture, [r.look ?? "0"]);
				if (r.kind === "spot") uses(r.picture, [r.look, ...r.targets.map((t) => t.id)]);
				if (r.kind === "tune")
					uses(r.picture, settings(r.controls).map((setting) => lookOf(r, setting)));
			}
		}
		const own = new Set(STUDIO.map((s) => s.picture.art));
		const idle: string[] = [];
		for (const [art, used] of others) {
			// Checked above, together with the first step of its lesson.
			if (own.has(art)) continue;
			// "from the third look on" is written with all digits up to nine.
			const top = Math.max(...[...used].filter((u) => /^\d$/.test(u)).map(Number), 0);
			for (const part of partsOf(art))
				if (!(/^\d$/.test(part) && Number(part) > top) && !used.has(part))
					idle.push(`${part} in ${art.slice(0, 60)}`);
		}
		expect(idle).toEqual([]);
	});
	const drawings: { id: string; picture: Picture }[] = drawn.flatMap((s) => [
		{ id: s.id, picture: s.picture },
		...s.rounds.flatMap((r, i) =>
			r.kind !== "mark" && r.kind !== "talk" && r.picture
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
		expect(art).not.toMatch(/NaN|undefined|\bnull\b|\[object/);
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
	// Accepted answers are compared, never shown: a child may type "31.5.".
	const strings = (value: unknown, key = ""): string[] =>
		key === "art" || key === "answers"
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
	it("asks in at least two ways among the required tasks", () => {
		for (const lesson of LESSONS)
			expect(
				new Set(requiredTasks(lesson).map((task) => task.kind)).size,
				lesson.id,
			).toBeGreaterThan(1);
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
	const [tasks, group] =
		part === "bonus"
			? ([bonusTasks(lesson), "bonus"] as const)
			: ([requiredTasks(lesson), "1"] as const);
	for (const task of tasks) recordTask(progress, lesson.id, group, task.id);
}
const reachGoals = (progress: Progress, id: string): void => {
	for (const goal of [1, 2, 3]) recordGoal(progress, id, goal);
};
describe("stars and stored progress", () => {
	const story = lessonOf("b6-forschen");

	it("gives stars only for solved tasks", () => {
		const progress = freshProgress();
		expect(starsOf(progress, story)).toEqual([false, false, false]);
		for (const goal of [1, 2]) recordGoal(progress, story.id, goal);
		expect(starsOf(progress, story)).toEqual([false, false, false]);
		recordGoal(progress, story.id, 3);
		expect(starsOf(progress, story)).toEqual([true, false, false]);
		expect(isComplete(progress, story.id)).toBe(false);
		solve(progress, story, "required");
		expect(starsOf(progress, story)).toEqual([true, true, false]);
		expect(isComplete(progress, story.id)).toBe(true);
		solve(progress, story, "bonus");
		expect(starsOf(progress, story)).toEqual([true, true, true]);
	});
	/** Progress as version 0.0 stored it: marks per lesson, a model's goals and
	 * the field sheet. */
	const formerProgress = (marks: {
		quiz?: string[];
		workshop?: string[];
		texts?: string[];
		models?: Record<string, string[]>;
		project?: Record<string, string>;
	}): Progress => {
		const { quiz = [], workshop = [], texts = [], models = {}, project = {} } = marks;
		return parseProgress(
			JSON.stringify({
				resetAt: 0,
				activeLessonId: LESSONS[3].id,
				level: 2,
				quizDone: quiz,
				workshopDone: workshop,
				writingDone: texts,
				explored: models,
				project,
				drafts: Object.fromEntries(
					texts.map((key) => [key, "Ein Versuch ändert nur eine Bedingung."]),
				),
			}),
		);
	};
	const SHEET = {
		place: "Hecke am Sportplatz",
		question: "Ist der Boden unter der Hecke feuchter?",
		date: "2026-10-04",
		conditions: "Sonnig, 14 Uhr, zwei Messorte, gleiche Tiefe.",
		observations: "Unter der Hecke war der Boden dunkel und kühl, daneben hell.",
		source: "Eigene Messung mit der Klasse",
		judgment: "Roden oder abschnittsweise pflegen: Ich bin für das Pflegen, weil Verstecke bleiben.",
		limits: "Wir haben nur einmal gemessen, ohne Regen.",
		presentation: "Zuerst die Frage, dann die Tabelle, dann die Antwort.",
	};
	const ids = LESSONS.map((l) => l.id);
	it("keeps every mark, text and field of version 0.0", () => {
		const texts = ids.flatMap((id) => [writingKey(id, 1), writingKey(id, 2)]);
		const progress = formerProgress({
			quiz: ids,
			workshop: ids,
			texts,
			models: FORMER_MODELS,
			project: SHEET,
		});
		expect(progress).not.toHaveProperty("level");
		expect(progress.quizDone).toEqual(ids);
		expect(progress.writingDone).toEqual(texts);
		expect(Object.keys(progress.drafts)).toEqual(texts);
		expect(progress.project).toEqual(SHEET);
		expect(progress.earlier).toEqual(ids);
		expect(progress.activeLessonId).toBe(LESSONS[3].id);
		for (const lesson of LESSONS) {
			expect(isComplete(progress, lesson.id)).toBe(true);
			expect(starsOf(progress, lesson)).toEqual([true, true, false]);
			expect(rowMarks(progress, lesson)).toEqual([true, true, true, true, false, false]);
		}
		expect(completion(progress)).toEqual({ completed: 30, total: 30, percent: 100 });
		// The new format keeps the marks after saving and loading again.
		expect(parseProgress(JSON.stringify(progress))).toEqual(progress);
	});
	it("finishes no lesson that version 0.0 called open", () => {
		for (const { id } of LESSONS) {
			const all = {
				quiz: [id],
				workshop: [id],
				texts: [writingKey(id, 1)],
				models: { [id]: FORMER_MODELS[id] ?? [] },
				project: SHEET,
			};
			const open: Parameters<typeof formerProgress>[0][] = [
				{ ...all, texts: [] },
				{ ...all, texts: [writingKey(id, 2)] },
				{ ...all, workshop: [] },
				{ ...all, quiz: [] },
			];
			if (id in FORMER_MODELS)
				open.push({ ...all, models: { [id]: FORMER_MODELS[id].slice(1) } });
			if (lessonOf(id).projectStep) open.push({ ...all, project: {} });
			expect(isComplete(formerProgress(all), id)).toBe(true);
			for (const marks of open) {
				const progress = formerProgress(marks);
				expect(progress.earlier).toEqual([]);
				expect(isComplete(progress, id)).toBe(false);
				expect(tasksOpen(progress, lessonOf(id))).toBe(marks.quiz?.length ? 3 : 4);
			}
		}
	});
	it("turns the sorting task and the model of before into workshop goals", () => {
		for (const { id } of LESSONS) {
			const sorted = formerProgress({ workshop: [id] });
			const model = id in FORMER_MODELS;
			expect(sorted.goals).toEqual((model ? [1, 2] : [1, 2, 3]).map((goal) => `${id}:${goal}`));
			if (!model) continue;
			expect(formerProgress({ models: { [id]: FORMER_MODELS[id] } }).goals).toEqual([`${id}:3`]);
			// Every goal of the model counted, not one of them.
			expect(formerProgress({ models: { [id]: FORMER_MODELS[id].slice(0, 2) } }).goals).toEqual([]);
		}
	});
	it("offers the model of before as the third workshop round", () => {
		for (const id of Object.keys(FORMER_MODELS)) {
			const round = STUDIO.find((s) => s.id === id)?.rounds[MODEL_ROUND - 1];
			expect(round?.kind, id).toBe("tune");
			if (round?.kind === "tune")
				expect(round.orders.length, id).toBeGreaterThanOrEqual(FORMER_MODELS[id].length);
		}
	});
	it("does not take a new lesson with quick check, workshop and text for an old one", () => {
		const progress = freshProgress();
		const key = writingKey(story.id, 1);
		progress.quizDone.push(story.id);
		progress.drafts[key] = "Ein Versuch ändert nur eine Bedingung.";
		progress.writingDone.push(key);
		reachGoals(progress, story.id);
		const again = parseProgress(JSON.stringify(progress));
		expect(again.earlier).toEqual([]);
		expect(isComplete(again, story.id)).toBe(false);
	});
	it("needs the third task from a child who starts now", () => {
		for (const lesson of LESSONS) {
			const progress = freshProgress();
			reachGoals(progress, lesson.id);
			for (const task of requiredTasks(lesson).slice(0, 3))
				recordTask(progress, lesson.id, "1", task.id);
			// Saving and loading again must not turn it into a finished one.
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
	it("drops unknown goals and tasks from a damaged state", () => {
		const { id } = story;
		const progress = parseProgress(
			JSON.stringify({
				goals: [`${id}:1`, `${id}:1`, `${id}:4`, "x:1", 7],
				solved: [`${id}:1:coin`, `${id}:bonus:film`, `${id}:2:t1`, "nope:1:a"],
			}),
		);
		expect(progress.goals).toEqual([`${id}:1`]);
		expect(progress.solved).toEqual([`${id}:1:coin`, `${id}:bonus:film`]);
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
		recordTask(two, story.id, "bonus", "film");
		saveProgress(two, start);
		const merged = parseProgress(stored.get(STORAGE_KEY) ?? null);
		expect([...merged.goals].sort()).toEqual([
			`${story.id}:1`,
			`${story.id}:2`,
		]);
		expect(merged.solved).toEqual([`${story.id}:bonus:film`]);
		vi.unstubAllGlobals();
	});
});

describe("the camp by the pond", () => {
	const page = (done: string[], more: Partial<CampState> = {}) =>
		campHtml({
			stages: STAGES,
			lessons: LESSONS,
			done: (id) => done.includes(id),
			begun: done.length > 0,
			stars: () => "",
			next: LESSONS[0],
			open: String(STAGES[0].lb),
			notice: "",
			...more,
		});
	const count = (html: string, part: string) => html.split(part).length - 1;
	it("has one stop for every lesson, each at its place and apart from the others", () => {
		expect(STOPS).toHaveLength(LESSONS.length);
		LESSONS.forEach((lesson, i) => {
			const [x, y] = STOPS[i];
			const [left, top, width, height] = AREAS[lesson.lb].box;
			expect(x - 22, lesson.id).toBeGreaterThanOrEqual(left);
			expect(x + 22, lesson.id).toBeLessThanOrEqual(left + width);
			expect(y - 23, lesson.id).toBeGreaterThanOrEqual(top);
			expect(y + 23, lesson.id).toBeLessThanOrEqual(top + height);
			for (const [ox, oy] of STOPS.slice(0, i))
				expect(Math.hypot(x - ox, y - oy), lesson.id).toBeGreaterThan(48);
		});
	});
	it("keeps the four places apart", () => {
		const boxes = STAGES.map((stage) => AREAS[stage.lb].box);
		for (const [i, [x, y, w, h]] of boxes.entries()) {
			expect(x + w).toBeLessThanOrEqual(600);
			expect(y + h).toBeLessThanOrEqual(640);
			for (const [ox, oy, ow, oh] of boxes.slice(0, i))
				expect(x >= ox + ow || ox >= x + w || y >= oy + oh || oy >= y + h).toBe(true);
		}
	});
	it("lists every lesson once and opens one place", () => {
		const html = page([]);
		for (const lesson of LESSONS)
			expect(
				count(html, `class="lesson-link " data-lesson="${lesson.id}"`),
			).toBe(1);
		expect(count(html, '<section class="stage"')).toBe(STAGES.length);
		expect(count(html, "hidden>")).toBe(STAGES.length - 1);
	});
	it("introduces the two guides once and then says where to go on", () => {
		const first = page([]);
		expect(first).toContain("Ich bin Romy");
		expect(first).toContain("ich bin Malik");
		expect(first).toContain("Los geht’s");
		const later = page([LESSONS[0].id], { next: LESSONS[1] });
		expect(later).not.toContain("Ich bin Romy");
		expect(later).toContain("Weiter");
	});
	it("hangs one print on the line for every finished lesson", () => {
		expect(count(page([]), 'class="exhibit"')).toBe(0);
		const html = page(LESSONS.map((l) => l.id), { next: undefined });
		expect(count(html, 'class="exhibit"')).toBe(LESSONS.length);
		expect(html).not.toMatch(/NaN|undefined/);
		expect(html).toContain("Deine Leine ist voll!");
	});
	it("shows the new print on arrival and says when a place is complete", () => {
		const own = LESSONS.filter((l) => l.lb === 1);
		const one = page([own[0].id], { arrival: own[0], next: own[1] });
		expect(one).toContain(`Neues Bild: ${PRINTS[own[0].id]}!`);
		const last = own[own.length - 1];
		expect(page(own.map((l) => l.id), { arrival: last })).toContain("alles geschafft!");
	});
	it("gives every lesson an own print with a drawing and a short line", () => {
		expect(new Set(Object.values(PRINTS)).size).toBe(LESSONS.length);
		expect(new Set(Object.values(ICONS)).size).toBe(LESSONS.length);
		expect(Object.keys(ICONS)).toEqual(LESSONS.map((l) => l.id));
		for (const studio of STUDIO) {
			const html = print(lessonOf(studio.id), studio);
			expect(html).toContain(PRINTS[studio.id]);
			expect(html).toMatch(/<svg[^>]*role="img"/);
			expect(html).not.toMatch(/NaN|undefined/);
			expect(studio.note.split(/\s+/).length, studio.id).toBeLessThanOrEqual(12);
			expect(studio.topic.split(/\s+/).length, studio.id).toBeLessThanOrEqual(9);
		}
	});
});
