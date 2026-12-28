import { describe, expect, it, vi } from "vitest";
import { findLesson, LESSONS, STAGES } from "../src/curriculum";
import former from "./fixtures/former-answers.json";
import {
	freshProgress,
	isComplete,
	loadProgress,
	parseProgress,
	type Progress,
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
import { MOTTO, type NewsroomState, newsroomHtml, ROOMS } from "../src/studio/newsroom";
import { LOOKS, NAMES } from "../src/studio/people";
import { type Picture, pictureHtml } from "../src/studio/scenes/picture";
import {
	bonusTasks,
	requiredTasks,
	starsOf,
	tasksOpen,
} from "../src/studio/stars";
import type {
	Control,
	Explore,
	Round,
	ShuntRound,
	TuneRound,
} from "../src/studio/types";
import { lookAt } from "../src/studio/lesson";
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
	["d6-hoerbericht",0,{"zuerst":["Das Spiel der sechsten Klassen beginnt."],"dann":["Das Seil reißt."],"danach":["Die Sportlehrerin unterbricht das Spiel."],"zuletzt":["Mit einem neuen Seil geht es weiter."]}],
	["d6-hoerbericht",2,{"gesagt":["Vor dem Weiterspielen gab es eine Kontrolle.","Niemand wurde verletzt."],"offen":["Welche Klasse hat gewonnen?","Warum riss das Seil?"],"erfunden":["Das Seil war uralt und morsch.","Zwei Klassen haben sich gestritten."]}],
	["d6-feedback",0,{"Beobachtung":["Du hast die Fotos schnell weitergeklickt.","Die Ortsnamen hast du sehr leise gesagt."],"Wirkung":["So konnte ich kein Bild zu Ende ansehen.","Darum fehlt mir jetzt der dritte Ort."],"Vorschlag":["Sprich die Namen etwas lauter.","Lass jedes Foto kurz stehen."]}],
	["d6-vorlesen",1,{"leise":["„Pst, das Baby schläft“, hauchte Mia."],"schnell":["„Lauf, der Bus fährt ab!“"],"langsam":["Müde schleppte sich Opa die Treppe hinauf."],"laut":["„Tooor!“, brüllte das ganze Stadion."]}],
	["d6-frei-sprechen",0,{"erzählen":["Keiner fand den Ball, bis Lio unter die Bank kroch.","Da lag er ja, ganz staubig!"],"informieren":["Die Kiste steht auf dem Pausenhof.","Das Spiel muss vor dem Klingeln zurück sein."],"argumentieren":["Lasst es uns eine Woche lang ausprobieren!","Mit zwei Kisten müsste niemand warten."]}],
	["d6-kurzvortrag",0,{"Einstieg":["Wie kommst du ohne Geld an neuen Lesestoff?"],"Schritt 1":["Du bringst ein gut erhaltenes Buch mit."],"Schritt 2":["Am Tisch bekommst du dafür eine Marke."],"Schritt 3":["Mit der Marke suchst du dir ein anderes Buch aus."],"Schluss":["Denk daran: Freitag, und nichts Beschädigtes!"]}],
	["d6-gespraech",0,{"Ich-Botschaft":["Mir ist es hier zu laut zum Rechnen.","Ich möchte auch einmal werfen.","Ich erschrecke, wenn der Ball neben mir aufprallt."],"Vorwurf":["Ihr denkt immer nur an euch.","Ich finde, du bist ein Angeber.","Nie lässt du mich mitspielen!"]}],
	["d6-diskutieren",0,{"Behauptung":["Unsere Hofbank braucht eine Plane."],"Grund":["Nach einem Schauer bleibt sie sonst lange nass."],"Beispiel":["Gestern standen wir alle, obwohl die Sonne schien."],"Appell":["Legt sie bitte nach der Pause auf die Bank."]}],
	["d6-szenisch",0,{"Stimme":["spricht stockend","wird plötzlich laut"],"Mimik":["zieht die Augenbrauen hoch"],"Gestik":["winkt ab","zeigt auf das Heft"],"Haltung":["steht kerzengerade da"]}],
	["d6-szenisch",1,{"Mittel":["leise Stimme","Blick zur Tür"],"Stelle":["nach Jos „Gib es mir!“","bei „Ich bringe es lieber …“"],"Wirkung":["möchte gern weg","unsicher"]}],
	["d6-lesestrategien",0,{"überfliegen":["Welche Abschnitte hat der Artikel?","Lohnt sich dieses Buch für mein Thema?"],"suchen":["Wann fährt der erste Bus am Samstag?","Auf welcher Seite geht es um Dachse?"],"genau lesen":["In welcher Reihenfolge baue ich das Regal auf?","Warum darf Lea das Buch nicht verlängern?"]}],
	["d6-textsorten",0,{"Erzählung":["Als Lea den Deckel hob, roch es nach Meer.","Ben schlich die Treppe hinauf. Oben brannte noch Licht."],"Szene":["BEN (flüstert): Ist da wer?","LEA (hält den Deckel zu): Noch nicht gucken!"],"Gedicht":["Die Treppe seufzt, / wenn keiner geht.","Kiste voll Wind, / wohin willst du?"],"Sachtext":["Das Treppenlicht geht nach zwei Minuten aus.","Kisten bis zehn Kilo dürfen in den Aufzug."]}],
	["d6-ariadne",0,{"wirklicher Ort":["die Stadt Athen","die Insel Kreta"],"Sagenwesen":["ein Wesen, halb Mensch, halb Stier","ein Pferd mit Flügeln"],"gewöhnlicher Gegenstand":["ein Ruder aus Holz","ein Knäuel Wolle"]}],
	["d6-ariadne",1,{"Ariadne gibt Theseus das Knäuel.":["Er geht nicht mit leeren Händen los."],"Theseus bindet das Ende fest.":["Die Spur beginnt genau am Eingang."],"Beim Gehen wickelt er ab.":["Hinter ihm wird der Faden immer länger."],"Er besiegt den Minotauros.":["Niemand versperrt ihm mehr den Weg."]}],
	["d6-figuren",0,{"Beobachtung":["Sami dreht einen Stein um.","Der Stein landet in Samis Tasche."],"Zitat":["„Den kenne ich“","„Schnell steckte er ihn ein“"],"Deutung":["Den Fund will Sami wohl für sich behalten.","Der Stein scheint eine Erinnerung zu wecken."]}],
	["d6-perspektive",0,{"gesehen":["Mina hält ein Blatt fest.","Mina steht im Flur."],"vermutet":["Sie wartet wohl auf ein Zeichen.","Vielleicht ist Mina nervös."],"bleibt verborgen":["Mina denkt gerade an ihren Bruder.","Auf dem Blatt stehen zwölf Zeilen."]}],
	["d6-gedicht",0,{"Reim":["Dach – wach","Haus – raus"],"Lautmalerei":["Klipp, klapp!","Huiii!"],"Personifikation":["Die Tonne schimpft.","Ein Blatt tanzt Walzer."],"Vergleich":["Der Mond hängt da wie ein Teller.","Der Ast knackt wie trockenes Brot."]}],
	["d6-gedicht",2,{"Der Regen klopft ans Fenster.":["Es ist, als wollte jemand herein."],"Der Hof liegt still.":["Draußen rührt sich nichts."],"Plitsch, platsch!":["Man hört die Tropfen aufschlagen."],"Wer hört das Gedicht?":["Die Lesenden fühlen sich angesprochen."]}],
	["d6-ganzschrift",0,{"Ereignis":["Mina findet einen versiegelten Brief.","Mina fragt ihren Bruder um Rat."],"Beleg":["Kap. 3: „Sie steckte den Brief wieder ein“","Kap. 3: „stieg sie zur Luke hinauf“"],"Lesefrage":["Was sieht Mina durch die Luke?","Wer hat den Brief geschrieben?"]}],
	["d6-sachtexte",0,{"Bericht":["Am Freitag pflanzte die 6a zwölf Erdbeeren.","Gegen elf Uhr fiel die Gießkanne um."],"Beschreibung":["Die Kanne ist grün und aus Blech.","Das Beet ist zwei Meter lang und liegt am Zaun."],"Anleitung":["Drück die Erde rund um die Pflanze fest.","Gieß morgens statt in der Mittagssonne."]}],
	["d6-diskontinuierlich",2,{"lässt sich ablesen":["Tiere liegt zwei Stimmen vor Fantasie.","Abenteuer hat doppelt so viele Stimmen wie Fantasie.","Am seltensten wurde Sachbuch gewählt."],"steht nicht darin":["Alle zwanzig lesen jeden Tag.","Nächstes Jahr gewinnt wieder Abenteuer.","Mädchen wählten häufiger Tiere."]}],
	["d6-recherche",0,{"Was bedeutet „Siegel“?":["Wörterbuch"],"Wo steht das Buch über Kreta?":["Katalog der Bücherei"],"Wie lebte man im alten Griechenland?":["Sachbuch"],"Fällt morgen Sport aus?":["Vertretungsplan"]}],
	["d6-recherche",2,{"passt":["Internetseite des Freibads, heute geändert","Aushang an der Kasse: „Diese Woche“"],"veraltet":["Zeitungsartikel von vor vier Jahren","Handzettel vom letzten Sommer"],"nicht zuständig":["Eisdiele in der Nachbarstadt","Fanseite für Schwimmbrillen"]}],
	["d6-medientagebuch",0,{"Ziel":["Ich wollte Vokabeln üben.","Ich wollte Oma Fotos zeigen."],"Dauer":["eine Viertelstunde","von 17:10 bis 17:30 Uhr"],"Wirkung":["Am Ende konnte ich alle zwölf Wörter.","Danach war ich hellwach."]}],
	["d6-film",0,{"Einstellung":["Ein einziges Auge ist zu sehen, riesengroß.","Man überblickt das ganze Dorf im Tal."],"Perspektive":["Wir schauen vom Turm auf die Straße hinunter.","Die Kamera liegt am Boden und blickt hinauf."],"Ton":["Hinter der Wand klirrt ein Schlüssel.","Die Musik bricht plötzlich ab."]}],
	["d6-film",2,{"1":["Totale: Nuri betritt den leeren Flur."],"2":["Nuri bleibt vor der Tür stehen."],"3":["Detail: Eine Hand legt sich auf die Klinke."],"4":["Schwenk: von der Hand hinauf zum Gesicht."]}],
	["d6-schreibplan",0,{"Anleitung":["gegen den Wind loslaufen","Schnur am Drachen festknoten"],"Erzählung":["Plötzlich reißt die Schnur!","Mir rutscht das Herz in die Hose."],"Einladung":["Samstag, 15 Uhr, große Wiese","Sag uns bis Freitag Bescheid."]}],
	["d6-schreibplan",2,{"1":["Ich komme mit meinem Lieblingsbuch zum Tauschtisch."],"2":["Als ich an der Reihe bin, ist die Marke weg."],"3":["Ich durchsuche Ranzen, Jacke und Schuhe."],"4":["Die Marke steckt als Lesezeichen im Buch!"]}],
	["d6-schreibziele",0,{"erzählen":["Beleidigt rollte sich der Igel ein.","Im Laub wisperte es, und Lea hielt den Atem an."],"informieren":["Am Dienstag fanden zwei Kinder einen Igel am Kompost.","Igel fressen gern Käfer und Raupen."],"überzeugen":["Wir sollten nachts nicht mähen, weil Igel dann unterwegs sind.","Lasst das Laub liegen, denn Igel brauchen ein Versteck."]}],
	["d6-schreibziele",2,{"Wir malen nur drei Schilder,":["denn mehr liest im Vorbeigehen niemand."],"Wir nehmen Holz,":["weil der Wind Pappe wegträgt."],"Wir hängen sie morgens auf,":["damit alle vor der ersten Pause Bescheid wissen."],"Wir schreiben groß,":["damit man es vom Tor aus lesen kann."]}],
	["d6-erzaehlung",0,{"1":["Sami soll im Keller Kartoffeln holen."],"2":["Hinter dem Regal kratzt etwas."],"3":["Mit zitternder Hand leuchtet er in die Ecke."],"4":["Zwei grüne Augen blitzen im Lichtkegel auf."],"5":["Die Nachbarskatze flitzt an ihm vorbei nach draußen."]}],
	["d6-erzaehlung",2,{"Am Brief klebt Vogelfutter.":["Er lag jahrelang im Taubenschlag."],"Das Papier riecht nach Zitrone.":["Unter der warmen Lampe erscheint Geheimschrift."],"Eine Ecke ist abgerissen.":["Das fehlende Stück klemmt hinter der Uhr."],"Unter dem Gruß ist ein Anker.":["Geschrieben hat ihn ein Matrose."]}],
	["d6-ereignisbericht",0,{"1":["Am Mittwoch fand Ali in der Turnhalle eine Armbanduhr."],"2":["Er brachte sie sofort zum Hausmeister."],"3":["Dieser hängte einen Zettel an die Hallentür."],"4":["Noch am selben Tag meldete sich die Besitzerin."]}],
	["d6-vorgang",1,{"1":["Schraube den Deckel der Taschenlampe ab."],"2":["Nimm die leere Batterie heraus."],"3":["Lege die volle Batterie an ihre Stelle."],"4":["Schraube den Deckel wieder fest."],"5":["Schalte die Lampe zur Probe ein."]}],
	["d6-anliegen",0,{"Ort und Datum":["Neustadt, 12. Mai"],"Anrede":["Sehr geehrte Frau Aydin,"],"Wunsch":["Wir bitten um einen Fahrradständer am Hintereingang."],"Grund":["Dort versperren jeden Morgen zwanzig Räder den Weg."],"Schlussformel":["Mit freundlichen Grüßen"]}],
	["d6-anliegen",2,{"Brief an die Schulleitung":["Für ein Gespräch stehen wir gern bereit.","Wir schlagen vor, den Bereich am Zaun zu markieren.","Vielen Dank, dass Sie unseren Vorschlag prüfen."],"Nachricht an Jo":["Bring dein Maßband mit!","Bis gleich am Zaun!","Hilfst du mir morgen beim Ausmessen?"]}],
	["d6-ueberarbeiten",0,{"Inhalt":["Der Tag fehlt.","Diese Zahl kommt in keiner Notiz vor."],"Ausdruck":["„Machen“ steht in fünf Sätzen.","„Das Ding“: Was ist gemeint?"],"Rechtschreibung und Zeichen":["„Fahrad“ braucht noch ein r.","Vor „weil“ fehlt das Komma."]}],
	["d6-textverarbeitung",0,{"Überschrift":["Spielenachmittag"],"Zeit und Ort":["Wir treffen uns in Raum 12.","Los geht es am Freitag um 14 Uhr."],"Mitbringen":["Pack dein liebstes Spiel ein.","Etwas zu trinken brauchst du auch."],"Schluss":["Wir freuen uns auf dich!"]}],
	["d6-sprachebenen",1,{"Nachricht an Kim":["Hab deinen Stift, sorry!","Hey, kommst du noch vorbei?"],"Rede vor allen Eltern":["Wir freuen uns, dass Sie da sind.","Bitte nehmen Sie Platz."],"Bei Opa am Steg":["Do hock di her!","Mogst a Brezn?"]}],
	["d6-redensarten",0,{"den Nagel auf den Kopf treffen":["genau das Richtige sagen"],"die Ohren spitzen":["aufmerksam zuhören"],"auf dem Schlauch stehen":["etwas gerade nicht verstehen"],"im selben Boot sitzen":["in derselben Lage sein"]}],
	["d6-wortarten",0,{"Nomen":["Tür","Sagen"],"Verben":["regnet","lesen"],"Pronomen":["wir"],"ändern sich nie":["dort","neben","weil"]}],
	["d6-zeitformen",1,{"Plusquamperfekt":["ich war gesprungen"],"Präteritum":["ich sprang"],"Perfekt":["ich bin gesprungen"],"Präsens":["ich springe"],"Futur I":["ich werde springen"],"Futur II":["ich werde gesprungen sein"]}],
	["d6-aktiv-passiv",1,{"Nuri angelt einen Schuh.":["Ein Schuh wird geangelt."],"Nuri angelte einen Schuh.":["Ein Schuh wurde geangelt."],"Alle bestaunen die Schuhe.":["Die Schuhe werden bestaunt."],"Alle bestaunten die Schuhe.":["Die Schuhe wurden bestaunt."]}],
	["d6-objekte",0,{"wen oder was?":["Nuri sucht den Anker.","Ben angelt einen Stiefel."],"wem?":["Leila hilft dem Koch.","Das Segel gehört Opa."],"wessen?":["Das Boot bedarf der Pflege."],"woran? worüber?":["Mila denkt an Eis.","Jo lacht über den Witz."]}],
	["d6-adverbiale",1,{"Wann?":["nach dem Essen","seit drei Tagen"],"Wo?":["neben dem Anker","hinter der Tür"],"Wie?":["ganz leise","mit zitternden Händen"],"Warum?":["wegen der Kälte","aus Neugier"]}],
	["d6-praedikativ",0,{"Prädikativ":["Mila wird Tischlerin.","Opa bleibt ein Träumer.","Der Tee ist heiß."],"Modaladverbiale":["Aylin schreibt sauber.","Ben lacht laut."],"Akkusativobjekt":["Sami ruft den Hund.","Elif baut einen Drachen."]}],
	["d6-satzverknuepfung",0,{"Satzreihe":["Ben taucht, aber er findet nichts.","Die Möwe schreit, denn sie hat Hunger.","Opa schnarcht, und Tinka hört zu."],"Satzgefüge":["Lea lacht, weil Jo niest.","Ich weiß, dass du kommst.","Als die Glocke schlug, erschrak Nuri."]}],
	["d6-adverbialsaetze",0,{"Wann?":["während Opa schläft","bevor die Sonne untergeht"],"Warum?":["da der Motor streikt","weil Tinka miaut"],"Wozu?":["damit niemand stolpert","damit der Leim hält"],"Wie?":["indem du am Seil ziehst","indem wir Eimer schleppen"]}],
	["d6-subjekt-objektsatz",0,{"Subjektsatz":["Dass es taut, freut alle.","Wer gewinnt, bekommt den Pokal.","Ob sie kommt, ist unklar."],"Objektsatz":["Lio fragt, ob sie kommt.","Kim sieht, dass es taut.","Mila weiß, wer gewinnt."]}],
	["d6-relativsaetze",0,{"Adjektiv":["ein lauter Knall","der rostige Anker"],"Genitiv":["der Hut des Kapitäns","die Kiste der Köchin"],"mit Präposition":["die Suppe ohne Salz","der Schlüssel unter der Matte"],"Relativsatz":["die Tür, die klemmt","ein Lied, das im Kopf bleibt"]}],
	["d6-oberbegriffe",0,{"1":["Dackel"],"2":["Hund"],"3":["Säugetier"],"4":["Tier"],"5":["Lebewesen"]}],
	["d6-oberbegriffe",1,{"eine Art Fahrrad":["Rennrad","Lastenrad","Klapprad"],"ein Teil vom Fahrrad":["Sattel","Kette","Klingel"]}],
	["d6-dehnung",0,{"ohne Zeichen":["Hose","Faden"],"ie":["Spiegel","Ziege"],"Dehnungs-h":["Fahne","Kohle"],"Doppelvokal":["Waage","Schnee"]}],
	["d6-schaerfung",0,{"langer Vokal":["Schal","Höhle","Miete"],"kurzer Vokal":["Mitte","Schall","Hölle"]}],
	["d6-das-dass",0,{"dieses, welches: ein s":["Kennst du … Lied?","Ein Eis, … schmilzt, tropft.","Es ist … schönste Schiff."],"kein Ersatz: zwei s":["Schön, … du da bist!","Es stimmt, … sie singt.","Sag mir, … alles gut ist."]}],
	["d6-nominalisierung",0,{"groß":["alles LIEBE","etwas WARMES","das SCHWIMMEN","vom KLETTERN"],"klein":["wir SCHWIMMEN weit","sie KLETTERN hoch","ein WARMES Bad","der LIEBE Hund"]}],
	["d6-fremdwoerter",0,{"Biologie":["die Wissenschaft vom Leben"],"Thermometer":["ein Gerät, das zeigt, wie warm es ist"],"Autogramm":["eine selbst geschriebene Unterschrift"],"Telegramm":["eine Nachricht aus der Ferne"]}],
	["d6-zeichensetzung",2,{"Aufzählung":["Wir laden Fässer, Taue und Kisten.","Rote, gelbe und blaue Segel leuchten."],"Nebensatz":["Ich friere, weil es zieht.","Tinka, die alles hört, gähnt."],"wörtliche Rede":["„Halt“, rief Opa.","„Wer war das?“, fragte Kim."],"zwei Hauptsätze":["Es donnert, denn ein Gewitter zieht auf.","Mila rudert, aber Ben schläft."]}],
	["d6-schreibstrategien",0,{"verlängern":["g oder k: der Kru_","b oder p: der Sta_","d oder t: der Hun_"],"ableiten":["ä oder e: die Z_hne","äu oder eu: die Tr_me"],"nachschlagen":["ai oder ei: der K_ser","v oder f: der _ogel"]}],
];
/** Gaps in running text, read as the whole sentence they make. */
const SENTENCES: [string, number, string][] = [
	["d6-textverarbeitung",1,"Das Plakat hängt seit gestern am Tor. Kinder, seid ihr dabei? Letztes Jahr war es voll, denn es gab Kuchen."],
	["d6-wortarten",2,"Gestern schenkte Juna ihrem Bruder zwei spannende Bücher."],
	["d6-aehnliche-woerter",0,"Ihr seid schon seit sechs Uhr wach. In der Nacht fiel sehr viel Schnee."],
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
				// Only the finite verb keeps its wagon in the Ersatzprobe.
				expect(
					round.zones
						.filter((z) => !round.cards.some((c) => c.zone === z.id))
						.map((z) => z.id),
				).toEqual(round.replaces ? ["verb"] : []);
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
	it("accepts a card only where German grammar allows it", () => {
		const cards = (id: string, i: number) => {
			const round = STUDIO.find((s) => s.id === id)?.rounds[i];
			if (round?.kind !== "place") throw new Error(`No cards in ${id} ${i}`);
			return Object.fromEntries(
				round.zones.map((zone) => [
					zone.label,
					round.cards
						.filter((c) => c.zone === zone.id)
						.map((c) => c.text)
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
	it("fills the gaps with whole, correct sentences", () => {
		for (const [id, i, sentence] of SENTENCES) {
			const round = STUDIO.find((s) => s.id === id)?.rounds[i];
			if (round?.kind !== "place" || round.layout !== "line")
				throw new Error(`No gaps in ${id} ${i}`);
			const read = round.zones
				.map((z) => z.label + round.cards.find((c) => c.zone === z.id)?.text)
				.join("");
			expect((read + (round.tail ?? "")).startsWith(sentence), `${id}: ${read}`).toBe(true);
		}
	});
	it("puts every card back a second time in the same way", () => {
		// The two tables above cover every round with places.
		const covered = [...GRAMMAR, ...SENTENCES].map(([id, i]) => `${id} ${i + 1}`);
		expect(covered.sort()).toEqual(
			rounds.filter(({ round }) => round.kind === "place").map((r) => r.name).sort(),
		);
	});
	it("shows the map or picture that a round tells the child to read", () => {
		const names = /(^|[^\p{L}])(Karte|Schaubild|Bild|Zeichnung|Plan|Foto)(?!\p{L})/u;
		const blind = STUDIO.flatMap(({ id, rounds }) =>
			rounds.flatMap((r, i) => {
				if (r.kind !== "place" && r.kind !== "mark") return [];
				const words = [r.title, r.prompt];
				const shown = r.kind === "place" && r.picture;
				return names.test(words.join(" ")) && !shown ? [`${id}, round ${i + 1}`] : [];
			}),
		);
		expect(blind).toEqual([]);
	});
	it("stays inside the grammar of Grade 6", () => {
		expect(JSON.stringify(STUDIO)).not.toMatch(/Konjunktiv/);
		// The Gymnasium learns Futur II this year, in the lesson on the tenses.
		for (const s of STUDIO)
			if (s.id !== "d6-zeitformen")
				expect(JSON.stringify(s), s.id).not.toMatch(/Futur II/);
	});
	it("follows the recording from its start to its end", () => {
		const pieces = STUDIO.flatMap((s) =>
			s.pieces.flatMap((p) => (p.kind === "listen" ? [{ id: s.id, ...p }] : [])),
		);
		// The recordings last 21.90 and 10.68 seconds.
		const seconds = { "d6-hoerbericht": 21.5, "d6-gedicht": 10.3 };
		expect([...new Set(pieces.map((p) => p.id))].sort()).toEqual(
			Object.keys(seconds).sort(),
		);
		for (const [id, end] of Object.entries(seconds)) {
			expect(pieces.find((p) => p.id === id)?.text, id).toContain("Computerstimme");
			const played = pieces.flatMap((p) => (p.id === id && p.cues ? [p.cues] : []));
			expect(played, id).toHaveLength(1);
			const [cues] = played;
			expect(cues[0][0]).toBe(0);
			expect(cues[cues.length - 1][0]).toBeLessThan(end);
			for (const [i, [second]] of cues.entries()) {
				if (i) expect(second).toBeGreaterThan(cues[i - 1][0]);
				expect(lookAt(cues, second)).toBe(cues[i][1]);
				expect(lookAt(cues, second + 0.1)).toBe(cues[i][1]);
			}
		}
	});
	it("shows the facts that the text of the lesson names", () => {
		const said = (id: string) => JSON.stringify(studioLesson(id));
		for (const [id, numbers] of [
			["d6-hoerbericht", ["Dienstag", "zehn Uhr", "fünf Minuten"]],
			["d6-diskontinuierlich", ["Abenteuer", "Tiere", "Fantasie", "Sachbuch"]],
		] as const)
			for (const number of numbers) {
				expect(lessonOf(id).material, id).toContain(number);
				expect(said(id), id).toContain(number);
			}
	});
});

describe("the people", () => {
	it("speak under the name the round gives them", () => {
		const talks = rounds.flatMap(({ round }) => (round.kind === "talk" ? [round] : []));
		expect(talks).toHaveLength(10);
		for (const round of talks) {
			const told = `${round.title} ${round.prompt}`;
			expect(told).toContain(`Du bist ${NAMES[round.you]}.`);
			expect(told).toMatch(new RegExp(`\\b${NAMES[round.partner]}s?\\b`, "u"));
			const adults = JSON.stringify(round).match(/(?:Frau|Herr) \p{Lu}\p{Ll}+/gu) ?? [];
			for (const adult of adults) expect(adult).toBe(NAMES[round.partner]);
		}
	});
	it("shows Frau Kaya at the summer party, not somebody else", () => {
		const { art } = studioLesson("d6-sprachebenen").picture;
		expect(art).toContain(LOOKS.kaya.top);
		expect(art).not.toContain(LOOKS.aydin.top);
	});
});

describe("the sentence train", () => {
	const trains = rounds.flatMap(({ round }) =>
		round.kind === "shunt" ? [round] : [],
	);
	it.each(trains.map((round) => ({ title: round.title, round })))(
		"$title: leaves only with the finite verb in second place",
		({ round }) => {
			const verb = round.wagons.find((w) => w.role === "verb")?.id;
			for (const order of allOrders(round.wagons.map((w) => w.id)))
				if (signalFor(round.wagons, order) === "go")
					expect(order.indexOf(verb ?? "")).toBe(1);
			for (const order of departures(round))
				expect(sentenceOf(round.wagons, order)).toMatch(/^\p{Lu}.*\.$/u);
		},
	);
	it("lets every natural sentence leave, also the one of the lesson", () => {
		const [round] = trains;
		const said = (signal: string) =>
			allOrders(round.wagons.map((w) => w.id))
				.filter((order) => order[1] === "carries" && signalFor(round.wagons, order) === signal)
				.map((order) => sentenceOf(round.wagons, order))
				.sort();
		expect(said("go")).toEqual([
			"Am Abend trägt Amira die Flasche vorsichtig.",
			"Am Abend trägt Amira vorsichtig die Flasche.",
			"Amira trägt am Abend die Flasche vorsichtig.",
			"Amira trägt am Abend vorsichtig die Flasche.",
			"Amira trägt die Flasche am Abend vorsichtig.",
			"Die Flasche trägt Amira am Abend vorsichtig.",
			"Vorsichtig trägt Amira am Abend die Flasche.",
		]);
		expect(said("odd")).toHaveLength(24 - 7);
		const start = startRound(round);
		if (start.kind !== "shunt") throw new Error("state");
		expect(signalFor(round.wagons, start.order)).toBe("go");
		expect(start.led).toEqual([]);
	});
	it("counts one departure per leading wagon and has enough of them", () => {
		expect(trains).toHaveLength(1);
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
		expect(new Set(drawn.map((s) => s.picture.art)).size).toBe(LESSONS.length);
		expect(new Set(drawn.map((s) => s.picture.label)).size).toBe(LESSONS.length);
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
			...pieces.flatMap((p) =>
				p.kind === "text" ? [p.look] : (p.cues ?? []).map(([, look]) => look),
			),
			...rounds.flatMap((r) =>
				r.kind === "mixer" && !r.picture ? (r.looks ?? []) : [],
			),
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
		for (const round of rounds)
			if ((round.kind === "place" || round.kind === "mixer") && round.picture) {
				const shown =
					round.kind === "place" ? [round.look ?? "0"] : (round.looks ?? ["0"]);
				for (const part of partsOf(round.picture.art))
					expect(shown.flatMap((look) => look.split(" "))).toContain(part);
			}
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
			"picture" in r && r.picture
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
			// One caption more than calls means: something is said from the start.
			expect([0, 1]).toContain(explore.captions.length - explore.calls.length);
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

describe("tasks beside each other", () => {
	it("no required task repeats the quick check", () => {
		const words = (text: string) =>
			new Set(text.toLowerCase().match(/\p{L}{5,}/gu) ?? []);
		for (const s of STUDIO) {
			const lesson = lessonOf(s.id);
			const quiz = words(`${lesson.quiz.question} ${lesson.quiz.answer}`);
			for (const task of requiredTasks(lesson).slice(1)) {
				const own = words(
					`${task.question} ${task.kind === "choice" ? task.answer : ""}`,
				);
				const shared = [...own].filter((word) => quiz.has(word)).length;
				expect(
					shared / Math.max(1, own.size),
					`${s.id} ${task.id}`,
				).toBeLessThan(0.6);
			}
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
	it("writes German in every picture as well", () => {
		for (const s of STUDIO)
			for (const [, words] of (s.picture?.art ?? "").matchAll(
				/<text[^>]*>([^<]*)</g,
			))
				expect(words).not.toMatch(/\d\.\d/);
	});
	it("uses German number conventions and no page-breaking characters", () => {
		for (const text of strings(STUDIO)) {
			expect(text).not.toMatch(/\d\.\d/);
			expect(text).not.toMatch(/[<>]|undefined|NaN/);
		}
	});
	it("gives every wrong answer and every writing task its own help", () => {
		for (const s of STUDIO) {
			expect(new Set(s.slips).size, s.id).toBe(2);
			expect(new Set(s.jobs).size, s.id).toBe(2);
			for (const slip of s.slips) expect(slip.length).toBeGreaterThan(10);
			expect(s.starts.length, s.id).toBeGreaterThan(0);
			// The help must not simply give the answer away.
			const { answer } = lessonOf(s.id).quiz;
			for (const slip of s.slips)
				expect(slip.toLowerCase(), s.id).not.toContain(answer.toLowerCase());
		}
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
	const story = lessonOf("d6-ariadne");
	const writing = lessonOf("d6-erzaehlung");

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
	it("asks for a text where writing is the competence", () => {
		for (const text of [1, 2] as const) {
			const progress = freshProgress();
			reachGoals(progress, writing.id);
			solve(progress, writing, "required");
			expect(isComplete(progress, writing.id)).toBe(false);
			const key = writingKey(writing.id, text);
			progress.drafts[key] = "Nach dem Unterricht holte Sami die Jacke.";
			progress.writingDone.push(key);
			expect(isComplete(progress, writing.id)).toBe(true);
		}
	});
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
		expect(progress).toEqual({ ...kept, goals: [], solved: [] });
		for (const lesson of LESSONS)
			expect(isComplete(progress, lesson.id)).toBe(true);
		// The quick check and the cases already count towards the second star.
		recordSolved(progress, story.id, "1", studioLesson(story.id).own.id);
		expect(starsOf(progress, story)).toEqual([false, true, false]);
	});
	it("keeps a case solved whose question has changed since", () => {
		const changed = LESSONS.filter((l) => l.cases.some((c) => c.former));
		expect(changed).toHaveLength(18);
		for (const lesson of changed) {
			const stored = (answers: string[]) =>
				parseProgress(JSON.stringify({ cases: { [lesson.id]: answers } }))
					.cases[lesson.id];
			const right = lesson.cases.map((c) => c.answer);
			expect(stored(lesson.cases.map((c) => c.former ?? c.answer))).toEqual(
				right,
			);
			expect(stored(former[lesson.id as keyof typeof former])).toEqual(right);
			// The former answer is no choice any more, and a wrong one stays wrong.
			for (const c of lesson.cases)
				if (c.former) expect(c.options).not.toContain(c.former);
			expect(stored(["Nein", "Nein"])).toEqual(["", ""]);
		}
	});
	it("keeps every lesson finished that version 0.0 had finished", () => {
		// The right answers of version 0.0, copied from its lessons.json.
		expect(Object.keys(former)).toEqual(LESSONS.map((l) => l.id));
		for (const [id, cases] of Object.entries(former))
			for (const level of [1, 2] as const) {
				const key = writingKey(id, level);
				const progress = parseProgress(
					JSON.stringify({
						level,
						quizDone: [id],
						cases: { [id]: cases },
						drafts: { [key]: "Mein eigener Text aus der ersten Version." },
						writingDone: [key],
					}),
				);
				expect(isComplete(progress, id), key).toBe(true);
			}
	});
	it("finishes a former level 2 whose text is still missing with that text", () => {
		// The first version stored one text per level and no tasks.
		for (const lesson of LESSONS) {
			const progress = parseProgress(
				JSON.stringify({
					level: 2,
					quizDone: [lesson.id],
					cases: { [lesson.id]: lesson.cases.map((c) => c.answer) },
					drafts: { [writingKey(lesson.id, 2)]: "Mein Text aus dem alten Level zwei." },
				}),
			);
			expect(isComplete(progress, lesson.id)).toBe(false);
			progress.writingDone.push(writingKey(lesson.id, 2));
			expect(isComplete(progress, lesson.id)).toBe(true);
		}
	});
	it("drops unknown goals and tasks from a damaged state", () => {
		const progress = parseProgress(
			JSON.stringify({
				goals: ["d6-ariadne:1", "d6-ariadne:1", "d6-ariadne:4", "x:1", 7],
				solved: ["d6-ariadne:2:proof", "d6-ariadne:bonus:proof", "d6-ariadne:3:proof", "nope:1:a"],
			}),
		);
		expect(progress.goals).toEqual(["d6-ariadne:1"]);
		expect(progress.solved).toEqual(["d6-ariadne:bonus:proof"]);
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
		recordGoal(one, story.id, 1);
		await saveProgress(one);
		recordGoal(two, story.id, 2);
		recordSolved(two, story.id, "bonus", "against");
		await saveProgress(two);
		const merged = parseProgress(stored.get(STORAGE_KEY) ?? null);
		expect([...merged.goals].sort()).toEqual([
			`${story.id}:1`,
			`${story.id}:2`,
		]);
		expect(merged.solved).toEqual([`${story.id}:bonus:against`]);
		vi.unstubAllGlobals();
	});
});

describe("newsroom", () => {
	const page = (done: string[], more: Partial<NewsroomState> = {}) =>
		newsroomHtml({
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
	it("lists every lesson once and opens one room", () => {
		const html = page([]);
		for (const lesson of LESSONS)
			expect(count(html, `data-lesson="${lesson.id}"`)).toBe(1);
		expect(count(html, '<section class="stage"')).toBe(STAGES.length);
		expect(count(html, '" hidden>')).toBe(STAGES.length - 1);
		expect(Object.keys(ROOMS).sort()).toEqual(STAGES.map((s) => s.id).sort());
	});
	it("introduces the two guides once and then says where to go on", () => {
		const first = page([]);
		expect(first).toContain("Leila");
		expect(first).toContain("Sami");
		expect(first).toContain("Los geht’s");
		const later = page([LESSONS[0].id], { next: LESSONS[1] });
		expect(later).not.toContain("Los geht’s");
		expect(later).toContain("Weiter");
	});
	it("shows the new article on arrival", () => {
		const html = page([LESSONS[0].id], { arrival: LESSONS[0], next: LESSONS[1] });
		expect(html).toContain("Neu in der Pausenpost!");
		expect(html).toContain(studioLesson(LESSONS[0].id).headline);
	});
	it("spells its motto with one letter for every language lesson", () => {
		const letters = MOTTO.join("").replace(/ /g, "");
		const own = LESSONS.filter((l) => l.stage === "sprache").map((l) => l.id);
		expect(letters).toHaveLength(own.length);
		const spelled = (done: string[]) =>
			[...page(done).matchAll(/font-weight="700" fill="#2a2430">(.)<\/text>/g)]
				.map((m) => m[1])
				.join("");
		expect(spelled(own)).toBe(letters);
		expect(spelled(own.slice(0, 3))).toBe("DIE");
	});
	it("shows one thing in the room for every finished lesson", () => {
		const html = page(LESSONS.map((l) => l.id));
		const empty = page([]);
		expect(count(empty, 'class="gain"')).toBe(0);
		expect(count(html, 'class="gain"')).toBe(LESSONS.length);
		expect(count(html, '<i class="on"></i>')).toBe(LESSONS.length);
		expect(html).not.toMatch(/NaN|undefined/);
	});
});
