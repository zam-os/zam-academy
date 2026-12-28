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
	//GRAMMAR
	["d6-vortrag",0,{"Beobachtung":["Du hast den Text abgelesen.","Du hast kaum ins Publikum geschaut."],"Wirkung":["So blieb der Treffpunkt unklar.","Dadurch wurde ich unaufmerksam."],"Vorschlag":["Zeig nur drei große Stichwörter.","Erkläre den Treffpunkt mit eigenen Worten."]}],
	["d6-vorlesen",0,{"erleichtert":["Ihre Schultern sanken.","„Zum Glück.“","Elif atmete aus."],"misstrauisch":["Elif wich einen Schritt zurück.","„Woher hast du ihn?“","Sie ließ den Koffer nicht aus den Augen."]}],
	["d6-gespraech",0,{"gesehen, gehört":["Jo verschränkt die Arme.","Mina sagt: „Ich möchte erst den Text kennen.“","Ari will sofort verteilen."],"nur vermutet":["Jo will die Gruppe ärgern.","Jo hat keine Lust.","Mina will die Hauptrolle."]}],
	["d6-gespraech",2,{"zuerst":["Mina, du möchtest den Text vorher kennen."],"dann":["Jo, brauchst du auch noch etwas?"],"danach":["Lasst uns fünf Minuten lesen und dann verteilen."],"am Ende":["Ist das für alle in Ordnung?"]}],
	["d6-rolle",0,{"nur Jo":["Ich will zuerst an mein Kostüm.","Ich habe den Schlüssel gefunden."],"beide":["Der Schlüssel zur Kiste fehlt.","Mina sucht ihn."],"Mina noch nicht":["Er liegt in Jos Tasche."]}],
	["d6-lernziel",0,{"Ziel":["Ich wollte zwei Belege finden."],"Ergebnis":["Der Beleg zu „hilfsbereit“ passt."],"Was fehlt noch?":["Zu „ehrlich“ habe ich nur die Jacke."],"Neuer Schritt":["Bis Freitag suche ich eine Handlung zu „ehrlich“."]}],
	["d6-detektivgeschichte",0,{"beobachtet":["Nach der Pause war der Pokal weg.","Auf dem Boden lagen nasse Spuren.","Aylin fand den Pokal im Schrank."],"vermutet":["„Jemand hat ihn gestohlen!“"],"bleibt offen":["Wer hat das Fenster geöffnet?"]}],
	["d6-detektivgeschichte",1,{"1":["Der Pokal steht im Regal."],"2":["Regen spritzt durch das offene Fenster."],"3":["Die Hausmeisterin stellt den Pokal in den Schrank."],"4":["Ben ruft: „Gestohlen!“"],"5":["Aylin öffnet den Schrank."]}],
	["d6-lesespuren",0,{"steht im Text":["Das Team füllte beide Kannen nach.","Es gab zwei Kannen."],"bleibt offen":["Wie viele Kinder tranken?","Künftig trinken mehr Kinder."],"steht anders da":["Das Wasser reichte die ganze Pause."]}],
	["d6-klang",0,{"Uhr wie ein Hammer":["harte, gleichmäßige Schläge"],"Schnee wie eine Decke":["bedeckt alles"],"Bus wie ein Bär":["tiefer, rauer Ton"],"Nachricht wie Feuer":["breitet sich schnell aus"]}],
	["d6-lesetagebuch",0,{"steht im Buch":["Jo blickt zur Tür.","Jo legt den Koffer vor Mina ab.","Mina zieht den Reißverschluss auf."],"meine Deutung":["In dem Buch geht es um Vertrauen.","Jo wollte Mina eine Freude machen.","Die beiden werden Freunde."]}],
	["d6-sachtext",0,{"stimmt sicher":["Zusammen waren es 30 Ausleihen.","Am Dienstag fehlte ein Formular."],"nicht geklärt":["Wegen des Formulars wurde weniger ausgeliehen.","Am Dienstag kamen sechs Kinder weniger."],"stimmt nicht":["Die Ausleihe war nur am Montag offen."]}],
	["d6-sachtext",1,{"informieren":["Drei Spiele kamen am Montag zurück.","Die Ausleihe öffnet um 9:30 Uhr."],"auffordern":["Spielt mit und meldet euch an!","Bringt alle Karten vollständig zurück!"],"kritisieren":["Es ist unfair, dass immer Teile fehlen."],"unterhalten":["Unser Würfel ist so faul, er zeigt nur Einser."]}],
	["d6-medienwahl",0,{"Erklären, warum Schatten guttut":["Interview mit einer Gärtnerin"],"Ausmessen, wo die Bank hinpasst":["Bauplan mit Maßen"],"Einen Film für den Filmabend aussuchen":["Trailer"],"Nachsehen, ob es heute regnet":["Wetterbericht von heute"]}],
	["d6-recherche",1,{"führt zum Ziel":["Stadtmuseum Gruppen Regeln","Stadtmuseum Workshop Anmeldung"],"führt in die Irre":["Museum","schönstes Museum der Welt","was machen wir am Freitag"]}],
	["d6-film",0,{"Wo steht das Kind?":["Totale: der ganze Hof"],"Wie schaut das Kind?":["Nahaufnahme: das Gesicht"],"Zittern die Finger?":["Detail: die Hand am Griff"]}],
	["d6-film",2,{"sehe ich":["schwaches Licht","eine Hand am Türgriff"],"höre ich":["Stille vor dem Schreck","plötzliches Knarren"],"erfunden":["Die Katze liest Gedanken."]}],
	["d6-medienzeit",1,{"Aufgaben bleiben liegen":["Erst Aufgaben, dann Bildschirm"],"Einschlafen klappt nicht":["Eine Stunde vor dem Schlafen ist Schluss."],"Handys am Esstisch":["Handys liegen beim Essen im Flur."],"kein Ende finden":["Der Wecker klingelt nach 30 Minuten."]}],
	["d6-chat",1,{"kann ich schreiben":["Mein eigenes Referat ist fertig!","Morgen brauchen wir Kleber."],"nur mit Erlaubnis":["Sams neue Handynummer","das Foto von Mina beim Turnen"],"gar nicht":["ein gemeiner Spitzname für Jo"]}],
	["d6-chat",2,{"Anrede":["Guten Tag, Frau Kaya,"],"Was ist passiert?":["seit Montag bekomme ich gemeine Nachrichten."],"Bitte":["Können wir morgen darüber sprechen?"],"Gruß":["Viele Grüße Jo"]}],
	["d6-sage",0,{"Sage":["Man erzählt, der Turm sei in einer Nacht gewachsen.","Seither heißt der Berg „Teufelstisch“.","In der Quelle soll eine Wasserfrau wohnen."],"Alltagserzählung":["Am Dorfteich verlor Mia ihren Ring.","Früher fuhr hier eine Straßenbahn.","Lukas verpasste den Bus zum Schloss."]}],
	["d6-belege",0,{"steht da":["Draußen ließ sie wieder los.","Der Flur war eng und dunkel."],"gut gestützt":["Draußen fühlt sich Mina wohler.","Mina sucht im Flur Nähe zu Jo."],"zu weit gesprungen":["Mina hat vor jedem Raum Angst.","Jo ist Minas bester Freund."]}],
	["d6-perspektive",0,{"nur das Ich im Flur":["Ob er mich suchte, wusste ich nicht.","Ich legte meine Hand auf die Klinke im Flur."],"nur Jo":["Ich stand draußen und wartete.","Ich dachte an mein Pausenbrot."],"beide":["„Endlich!“ war laut und deutlich zu hören."]}],
	["d6-schreibplan",0,{"Einladung":["Wir treffen uns im Innenhof, bei Regen in der Aula.","Buchspende ist freiwillig."],"Bericht":["Den Gästen gefiel die zweite Lesung am besten.","Es kamen 40 Kinder."],"weglassen":["Am Ende war der Gärtner der Dieb.","Der Vorhang ist rot."]}],
	["d6-schreibplan",1,{"Anlass":["Klasse 6 lädt zum Lesefest ein."],"Orientierung":["Freitag, große Pause, Innenhof"],"Ablauf":["Ihr hört zwei kurze Lesungen."],"Schluss":["Wir freuen uns auf euch!"]}],
	["d6-erzaehlen",0,{"Die Tür ging auf.":["Quietschend schwang die Tür zurück."],"Jemand ging im Flur.":["Schritte schlurften über den Flur."],"Das Licht war an und aus.":["Die Lampe flackerte."],"Lea sagte leise etwas.":["„Ist da wer?“, flüsterte Lea."]}],
	["d6-erzaehlen",1,{"Lea hört":["Hinter der Schranktür schabte es."],"Lea denkt":["War dort jemand eingeschlossen?"],"Lea handelt":["Zögernd zog sie am kühlen Griff."],"Auflösung":["Ein kleiner Zug surrte gegen die Rückwand."]}],
	["d6-weiterschreiben",1,{"weiß es":["Unter der Schwelle liegt ein roter Faden.","Jemand rief: „Bitte nicht aufmachen!“","Die Tür ist verschlossen."],"vermutet es":["Dort drinnen wird geprobt.","Das Klirren kommt von einem Schlüssel."]}],
	["d6-tierbeschreibung",0,{"zu sehen":["weiße Vorderpfoten","dunkler Schwanz"],"nur vermutet":["Sie hat bestimmt Hunger.","Sie gehört wohl niemandem."],"Meinung":["Sie ist wunderschön."]}],
	["d6-brief",0,{"Betreff":["Ablauf der Pausenlesung"],"Anrede":["Sehr geehrte Frau Kaya,"],"Sorge aufgreifen":["vielen Dank für Ihre Nachricht. Andere Kinder sollen nicht gestört werden."],"Vorschlag":["Deshalb lesen wir in zwei kleinen Gruppen."],"Gruß":["Viele Grüße Klasse 6a"]}],
	["d6-ueberarbeiten",0,{"ganzer Text":["Den Ablauf in die richtige Folge bringen","Eine Überschrift ergänzen"],"Satz":["Zwei Sätze mit „weil“ verbinden","Einen halben Satz vollständig machen"],"Wort":["„aula“ großschreiben","„machen“ durch „ausleihen“ ersetzen"]}],
	["d6-handschrift",1,{"Rillen auf der Rückseite":["Stift lockerer halten"],"Wörter kleben zusammen":["Zwischen den Wörtern Platz lassen"],"Schultern sind hochgezogen":["Aufrecht hinsetzen und ausatmen"],"Buchstaben tanzen auf und ab":["Auf der Zeile bleiben"]}],
	["d6-dokument",0,{"Weg zur Aula":["Lageplan mit einem Pfeil"],"Knoten binden":["vier Zeichnungen einer Schnur"],"Amsel erkennen":["Foto mit beschriftetem Schnabel"],"Müll trennen":["Tonnen in Blau, Gelb und Braun"]}],
	["d6-formular",0,{"Nachname":["Yilmaz"],"Vorname":["Deniz"],"Gewünschte Gruppe":["Tischtennis"],"Erfahrung":["Anfänger/in"]}],
	["d6-formular",1,{"Deniz selbst":["die Sportgruppe auswählen","den Vornamen eintragen"],"mit einem Erwachsenen":["der Anmeldung zustimmen"],"gehört nicht ins Formular":["das Passwort vom Handy","die Noten in Mathe"]}],
	["d6-argumentieren",0,{"Behauptung":["Wir brauchen mehr Bänke im Hof.","Im Klassenzimmer soll eine Uhr hängen."],"Grund":["Viele müssen in der Pause stehen.","Man kann sich die Zeit dann besser einteilen."],"Beispiel":["Gestern saßen acht Kinder auf der nassen Treppe.","Bei der letzten Probe fragte Tom dreimal nach der Zeit."]}],
	["d6-aufruf",0,{"Was soll ich tun?":["ein gut erhaltenes Buch mitbringen"],"Wann?":["Donnerstag, große Pause"],"Wo?":["in der Aula"],"Warum lohnt es sich?":["neue Geschichten entdecken, ohne zu kaufen"]}],
	["d6-aufruf",1,{"Flyer":["Tausch dein Buch!","ganz große Schrift für den Termin","eine Zeichnung mit zwei Büchern"],"E-Mail":["Liebe Klasse 6b,","Viele Grüße Klasse 6a","Betreff: Einladung zum Büchertausch"]}],
	["d6-bericht",0,{"belegt":["Nach den Rückgaben gab es 19 neue Ausleihen.","Zuerst war die Schlange lang."],"ungeklärt":["Warum wurde die Schlange kürzer?","Wie viele Kinder kamen?"],"gehört nicht hinein":["Es war der tollste Tag des Jahres!"]}],
	["d6-bericht",1,{"Wann, wo, was?":["Am Freitag fand in der Aula eine Spieleaktion statt."],"Zuerst":["Vor der Rückgabe bildete sich eine lange Schlange."],"Danach":["Nach 24 Rückgaben wurden 19 Spiele neu ausgeliehen."],"Offen":["Die Zahl der Kinder wurde nicht erfasst."]}],
	["d6-vorgang",0,{"Material":["ein rechteckiges Blatt und ein Stift"],"Schritt 1":["Lege die beiden langen Seiten aufeinander."],"Schritt 2":["Streiche die Faltlinie flach."],"Schritt 3":["Schreibe den Buchtitel auf die Vorderseite."],"Schritt 4":["Lege den Streifen zwischen zwei Buchseiten."]}],
	["d6-vorgang",1,{"längs falten":["die langen Seiten aufeinanderlegen"],"quer falten":["die kurzen Seiten aufeinanderlegen"],"die Faltkante":["die Linie, an der das Papier geknickt ist"],"die Vorderseite":["die Seite, die man zuerst sieht"]}],
	["d6-sprachwahl",0,{"Tom ist ganz Ohr.":["Tom hört aufmerksam zu."],"Lea lässt die Katze aus dem Sack.":["Lea verrät ein Geheimnis."],"Sam verliert den Faden.":["Sam weiß nicht mehr weiter."],"Ich drücke dir die Daumen.":["Ich wünsche dir Glück."]}],
	["d6-sprachwahl",1,{"Redensart":["einen Vogel haben","ins Fettnäpfchen treten","auf Wolke sieben schweben"],"Sprichwort":["Wer zuletzt lacht, lacht am besten.","Morgenstund hat Gold im Mund.","Viele Köche verderben den Brei."]}],
	["d6-wortbildung",0,{"zusammengesetzt":["Bücherkiste","eiskalt","Dachrinne"],"abgeleitet":["freundlich","Sammlung","verkaufen"]}],
	["d6-wortbildung",1,{"das Schuhhaus":["ein Laden für Schuhe"],"der Hausschuh":["ein Schuh für daheim"],"das Kartenspiel":["ein Spiel mit Karten"],"die Spielkarte":["eine Karte zum Spielen"]}],
	["d6-satzglieder",1,{"Wann?":["nach dem Unterricht"],"Wo?":["hinter der Turnhalle"],"Wie? Womit?":["mit einem Pinsel","ganz leise"],"Wem?":["der neuen Schülerin","meinem Opa"]}],
	["d6-dehnung",1,{"der Wal":["ein großes Tier im Meer"],"die Wahl":["Man gibt seine Stimme ab."],"malen":["ein Bild mit Farben machen"],"mahlen":["Korn zu Mehl machen"]}],
	["d6-schaerfung",0,{"kurzer Vokal, ein Laut":["Kanne","Brille"],"Wortstamm bleibt":["sie schwimmt","du kannst"],"zwei Wörter treffen sich":["Schifffahrt","Schritttempo"]}],
	["d6-verlaengern",0,{"der Stau_, b oder p?":["staubig"],"der We_, g oder k?":["die Wege"],"tr__men, äu oder eu?":["der Traum"],"die K_lte, ä oder e?":["kalt"]}],
	["d6-verlaengern",1,{"Familie „blau“":["die Blaubeere","bläulich","blaugrün"],"klingt nur ähnlich":["die Bluse","blühen","blass"]}],
	["d6-kommas",1,{"Aufzählung":["Auf dem Tisch liegen Äpfel, Nüsse und Kekse.","Wir kaufen Brot, Käse und Tomaten."],"Nebensatz":["Als es klingelte, sprangen alle auf.","Ich lache, weil der Witz gut ist."],"Gegensatz":["Die Suppe ist heiß, aber lecker.","Tom rennt, aber der Bus ist weg."]}],
	["d6-woerterbuch",0,{"Opa ruht sich auf der Bank aus.":["Sitzmöbel für mehrere"],"Mama hebt bei der Bank Geld ab.":["Geldinstitut"],"In der Schale liegt eine Birne.":["Obst"],"Die Birne in der Lampe ist kaputt.":["Leuchtmittel"]}],
	["d6-woerterbuch",1,{"zuerst":["Schloss"],"dann":["Schluck"],"danach":["Schluss"],"zuletzt":["Schnee"]}],
	["d6-fehlerkartei",0,{"Nomen klein":["im garten","die blume"],"Endlaut":["der Berk","das Kint"],"Merkwort":["Farrad","nemlich"]}],
	["d6-fehlerkartei",1,{"die sonne":["Artikelprobe: die Sonne"],"der Diep":["verlängern: die Diebe"],"er rent":["Grundform: rennen"],"villeicht":["nachschlagen und einprägen"]}],
	["d6-praepositionen",1,{"immer Dativ":["mit","von"],"immer Akkusativ":["für","ohne"],"mal so, mal so":["neben","unter"]}],
	["d6-zeitenfolge",0,{"sie hatte gerufen":["Plusquamperfekt"],"sie rief":["Präteritum"],"sie hat gerufen":["Perfekt"],"sie wird rufen":["Futur I"]}],
	["d6-zeitenfolge",1,{"zuerst":["Der Schaffner pfeift."],"dann":["Der Zug fährt ab."],"danach":["Lea kommt an."],"zuletzt":["Lea nimmt ein Taxi."]}],
	["d6-aktiv-passiv",0,{"Aktiv, jetzt":["Der Bäcker knetet den Teig.","Tom gießt die Blumen."],"Passiv":["Die Blumen werden gegossen.","Der Teig wird geknetet."],"Futur I":["Der Bäcker wird Brot backen.","Wir werden dich anrufen."]}],
	["d6-satzverknuepfung",1,{"Du willst etwas wissen.":["Wann fängt die Lesung an?"],"Du informierst alle.":["Die Lesung beginnt um 10 Uhr."],"Du bittest höflich.":["Bring bitte dein Buch mit."],"Du warnst jemanden.":["Halt, die Stufe ist nass!"]}],
	["d6-satzverknuepfung",2,{"Grund":["Weil der Bus fehlt, laufen wir.","Ich lache, weil du so guckst."],"Zeit":["Als ich klein war, hatte ich Locken.","Es donnerte, als wir ankamen."],"Bedingung":["Wenn du hilfst, werden wir fertig.","Du gewinnst, wenn du triffst."]}],
	["d6-nominalisierung",1,{"GROSS":["Ich mag nichts … (SAURES).","Das … (WARTEN) nervt.","Vom … (LACHEN) tut mir der Bauch weh."],"klein":["Der Apfel ist … (SAUER).","Sie … (LACHEN) laut.","Wir … (WARTEN) auf dich."]}],
	["d6-das-dass",0,{"das":["Kennst du … Spiel?","Das Lied, … ich mag, ist kurz.","… Pferd frisst Heu."],"dass":["Schön, … du da bist!","Mich freut, … es schneit.","Er sagt, … er kommt."]}],
	["d6-getrennt-zusammen",0,{"zwei Wörter":["Eis + essen","Klavier + spielen","Ball + spielen"],"ein Wort":["Klavier + Stunde","Ball + Kleid","Eis + Becher"]}],
	["d6-worttrennung",1,{"trennbar":["Feen","Leiter","Zucker"],"nicht trennbar":["Esel","Schnee","Igel"]}],
	["d6-medienvergleich",0,{"Hörbeitrag":["Hört ihr das Rascheln? Das sind die Bücherkisten.","Stellt euch einen Raum vor, groß wie eine Turnhalle."],"Film":["So wie hier im Bild legt ihr die Bücher ab.","Achtet auf die rote Kiste links."],"Flyer":["Bring ein Buch, nimm ein Buch!","Komm am Freitag in die Aula!"]}],
	["d6-medienvergleich",1,{"Anlieferung am Montag":["Am Montag bringen wir die Kisten."],"Prüfung der Bücher":["Wir sehen uns jedes Buch an."],"Öffnung um 8 Uhr":["Um 8 Uhr machen wir auf."],"Beachtung der Regeln":["Haltet euch bitte an die Regeln."]}],
	["d6-sprachen",0,{"verdunsten":["Eine Flüssigkeit wird langsam gasförmig."],"schmelzen":["Etwas Festes wird flüssig."],"gefrieren":["Eine Flüssigkeit wird fest."],"sich lösen":["Zucker verteilt sich im Tee."]}],
	["d6-sprachen",1,{"zu Freunden":["Hey, ihr zwei!","Hi, Jo!","Na, alles klar?"],"zur neuen Lehrerin":["Good morning, Ms Brown.","Auf Wiedersehen, Frau Kaya.","Guten Morgen, Frau Kaya."]}],
];
/** Gaps in running text, read as the whole sentence they make. */
const SENTENCES: [string, number, string][] = [
	//SENTENCES
	["d6-adjektive",0,"Jo fährt mit dem blauen Wagen zur Aula. Mina malt ein Schild für den blauen Wagen. Dort steht schon der blaue Wagen."],
	["d6-dehnung",0,"Sam senkte das müde Lid. Die Gruppe sang ein Lied. Im Gras lag ein kleines Boot. Dahinter raschelte ein Igel."],
	["d6-schaerfung",1,"Wir packen die Taschen. Kein Platz ist mehr frei. Tom rennt los. Der Wind bläst kräftig."],
	["d6-woertliche-rede",0,"„Ist der Raum frei?“, fragte Mina. „Warte!“, rief Jo. Mina seufzte: „Na gut.“"],
	["d6-praepositionen",0,"Mina hängt die Jacke an den Haken. Nun hängt sie an dem Haken. Danach geht Mina mit dem Hund in den Garten."],
	["d6-satzverknuepfung",0,"Gestern erschrak Sam, als der Wecker klingelte. Sam ist müde, weil das Buch so spannend war. Sam liest heute nur, wenn alle Aufgaben fertig sind."],
	["d6-das-dass",1,"Ich weiß, dass das Heft neu ist. Das Fahrrad, das im Hof steht, ist so laut, dass alle hinschauen."],
	["d6-getrennt-zusammen",1,"Mia will heute Fußball spielen. Danach beginnt das Fußballspiel. Sam kann schon Rad fahren, aber nur auf dem Radweg."],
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
		expect(JSON.stringify(STUDIO)).not.toMatch(/Futur II|Konjunktiv/);
	});
	it("follows the recording from its start to its end", () => {
		const pieces = STUDIO.flatMap((s) =>
			s.pieces.flatMap((p) => (p.kind === "listen" ? [{ id: s.id, ...p }] : [])),
		);
		expect(new Set(pieces.map((p) => p.id))).toEqual(new Set(["d6-detektivgeschichte"]));
		const played = pieces.flatMap((p) => (p.cues ? [p.cues] : []));
		expect(played).toHaveLength(1);
		const [cues] = played;
		expect(cues[0][0]).toBe(0);
		// The recording lasts 24.36 seconds.
		expect(cues[cues.length - 1][0]).toBeLessThan(24);
		for (const [i, [second]] of cues.entries()) {
			if (i) expect(second).toBeGreaterThan(cues[i - 1][0]);
			expect(lookAt(cues, second)).toBe(cues[i][1]);
			expect(lookAt(cues, second + 0.1)).toBe(cues[i][1]);
		}
	});
	it("shows the numbers that the text of the lesson names", () => {
		const said = (id: string) => JSON.stringify(studioLesson(id));
		for (const [id, numbers] of [
			["d6-sachtext", ["18", "12"]],
			["d6-adjektive", ["40 cm", "50 cm", "60 cm"]],
			["d6-medienzeit", ["30", "15"]],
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
		expect(talks).toHaveLength(4);
		for (const round of talks) {
			const told = `${round.title} ${round.prompt}`;
			expect(told).toContain(`Du bist ${NAMES[round.you]}.`);
			expect(told).toMatch(new RegExp(`\\b${NAMES[round.partner]}s?\\b`, "u"));
			const adults = JSON.stringify(round).match(/(?:Frau|Herr) \p{Lu}\p{Ll}+/gu) ?? [];
			for (const adult of adults) expect(adult).toBe(NAMES[round.partner]);
		}
	});
	it("shows Frau Kaya in the library, not somebody else", () => {
		const { art } = studioLesson("d6-brief").picture;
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
				.filter((order) => order[1] === "gives" && signalFor(round.wagons, order) === signal)
				.map((order) => sentenceOf(round.wagons, order))
				.sort();
		expect(said("go")).toEqual([
			"Danach schneidet Kira das Band mit einer Schere.",
			"Danach schneidet Kira mit einer Schere das Band.",
			"Das Band schneidet Kira danach mit einer Schere.",
			"Kira schneidet danach das Band mit einer Schere.",
			"Kira schneidet danach mit einer Schere das Band.",
			"Kira schneidet das Band danach mit einer Schere.",
			"Mit einer Schere schneidet Kira danach das Band.",
		]);
		expect(said("odd")).toHaveLength(24 - 7);
		expect(lessonOf("d6-satzglieder").material).toContain(
			"Danach schneidet sie das Band mit einer Schere.",
		);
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
			// In version 0.0 a case did so in 26 lessons.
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
	const story = lessonOf("d6-sage");
	const writing = lessonOf("d6-erzaehlen");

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
		expect(changed).toHaveLength(26);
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
				goals: ["d6-sage:1", "d6-sage:1", "d6-sage:4", "x:1", 7],
				solved: ["d6-sage:2:proof", "d6-sage:bonus:proof", "d6-sage:3:proof", "nope:1:a"],
			}),
		);
		expect(progress.goals).toEqual(["d6-sage:1"]);
		expect(progress.solved).toEqual(["d6-sage:bonus:proof"]);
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
