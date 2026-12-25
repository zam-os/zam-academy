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
	["geogym5-kartenarten",1,{"topografisch":["Wanderkarte mit Wegen und einzelnen Höfen","Amtliche Karte mit jedem Gebäude"],"physisch":["Alpen mit Gipfelhöhen und Höhenschichten","Deutschland: grünes Tiefland, braune Gebirge"],"thematisch":["Wie dicht wohnen die Menschen?","Bayern: Hopfen, Wein und Milchvieh"]}],
	["geogym5-atlas",1,{"1.":["Den Namen im Register nachschlagen"],"2.":["Die genannte Seite aufschlagen"],"3.":["Am Rand Spalte und Zeile suchen"],"4.":["Im Planquadrat den Ort finden"],"5.":["Mit der Legende die Zeichen lesen"]}],
	["geogym5-materialien",0,{"beschreiben":["Es zeigt den Niederschlag von Montag bis Freitag in mm.","Die Werte stammen von der Wetterstation der Schule."],"auswerten":["Am Mittwoch fiel mit 11 mm der meiste Regen.","Am Dienstag fiel kein Niederschlag."],"erklären":["Vermutlich zog am Mittwoch ein Regengebiet durch.","Weil es viel regnete, war der Platz am Donnerstag nass."]}],
	["geogym5-diagramm",1,{"1.":["Messwerte in eine Tabelle eintragen"],"2.":["Größten Wert suchen, Einteilung wählen"],"3.":["Beide Achsen zeichnen und beschriften"],"4.":["Für jeden Wert eine gleich breite Säule zeichnen"],"5.":["Überschrift und Quelle ergänzen, alles prüfen"]}],
	["geogym5-exkursion",0,{"vorbereiten":["Eine Leitfrage formulieren","Material packen, Aufgaben verteilen"],"durchführen":["Ort und Uhrzeit notieren","Die Wassertemperatur messen"],"auswerten":["Aus Zähllisten ein Säulendiagramm zeichnen","Die Leitfrage beantworten"]}],
	["geogym5-exkursion",2,{"hilft weiter":["Länger warten und noch einmal ablesen","Beide Thermometer in dasselbe Glas halten","Beide Werte aufschreiben"],"hilft nicht":["Einfach den schöneren Wert nehmen","Den Unterschied verschweigen"]}],
	["geogym5-sonnensystem",1,{"Gesteinsplanet":["Mars","Erde","Merkur"],"Gasplanet":["Neptun","Saturn","Jupiter"]}],
	["geogym5-sonnensystem",2,{"Drehung um die Achse":["In Japan ist Abend, bei uns Vormittag.","Das dauert etwa 24 Stunden.","Nach der Nacht wird es wieder hell."],"Umlauf um die Sonne":["Ein Jahr ist vorbei.","Das dauert etwa 365 Tage."]}],
	["geogym5-schalenbau",1,{"Erdkruste":["Hier stehen Häuser, hier wachsen Pflanzen.","unter den Ozeanen nur 5 bis 10 km dick"],"Erdmantel":["reicht bis in etwa 2900 km Tiefe","heißes Gestein, das langsam fließt"],"Erdkern":["vor allem Eisen und Nickel","außen flüssig, innen fest"]}],
	["geogym5-kontinente",1,{"Kontinent":["Antarktis","Asien"],"Ozean":["Pazifik","Indischer Ozean"],"Nebenmeer":["Ostsee","Nordsee"]}],
	["geogym5-kontinente",2,{"1. am größten":["Asien"],"2.":["Afrika"],"3.":["Südamerika"],"4.":["Europa"],"5. am kleinsten":["Australien"]}],
	["geogym5-erde-einzigartig",1,{"Lufthülle":["enthält Sauerstoff zum Atmen","schützt vor Strahlung aus dem All"],"Wasser":["Pflanzen, Tiere und Menschen bestehen großteils daraus","füllt Meere, Seen und Flüsse"],"Abstand zur Sonne":["Auf dem Merkur stimmt er nicht: Tags ist es glühend heiß.","Es wird weder zu heiß noch zu kalt."]}],
	["geogym5-erde-schuetzen",0,{"schützt":["Verpackungen in den richtigen Müll werfen","Äpfel aus der Region im Herbst kaufen","mit dem Bus zum Training fahren"],"belastet":["eine Wiese für Parkplätze zubetonieren","den Fernseher nachts im Stand-by lassen","Müll am Seeufer liegen lassen"]}],
	["geogym5-erde-schuetzen",1,{"Luft":["zu Fuß zur Schule gehen"],"Wasser":["Müll am Bach einsammeln"],"Boden":["auf dem Schulhof Pflaster gegen ein Beet tauschen"]}],
	["geogym5-globus-karte",2,{"nur Globus":["zeigt die Größe Grönlands richtig"],"nur Weltkarte":["zeigt alle Kontinente auf einen Blick","passt gefaltet in den Rucksack"],"beide":["ist eine verkleinerte Darstellung der Erde","zeigt den Äquator"]}],
	["geogym5-gradnetz",2,{"geographische Breite":["verläuft parallel zum Äquator","48° N","34° S"],"geographische Länge":["Nullmeridian durch Greenwich","11° O","verläuft von Pol zu Pol"]}],
	["geogym5-massstab",1,{"1.":["6,4 cm auf der Karte messen"],"2.":["6,4 cm · 50 000 = 320 000 cm"],"3.":["320 000 cm = 3200 m"],"4.":["3200 m = 3,2 km"]}],
	["geogym5-massstab",2,{"großer Maßstab":["zeigt einzelne Häuser und Gartenwege","Wanderkarte 1 : 25 000","Stadtplan 1 : 5000"],"kleiner Maßstab":["Deutschlandkarte 1 : 4 500 000","Weltkarte 1 : 90 000 000"]}],
	["geogym5-geomedien",0,{"Stärke":["eine Route mit Ankunftszeit berechnen","vom Stadtplan bis zur Weltkarte zoomen","ein Luftbild über die Karte legen"],"Grenze":["Ohne Akku bleibt der Bildschirm schwarz.","Ein geteilter Standort verrät, wo du bist.","Im tiefen Tal fehlt manchmal der Empfang."]}],
	["geogym5-grosslandschaften",1,{"1. ganz im Norden":["Norddeutsches Tiefland"],"2.":["Mittelgebirgsland"],"3.":["Alpenvorland"],"4. ganz im Süden":["Alpen"]}],
	["geogym5-grosslandschaften",2,{"Tiefland":["„Vom Deich siehst du kilometerweit!“"],"Mittelgebirgsland":["„Unser Tal liegt zwischen den Wäldern der Rhön.“"],"Alpenvorland":["„Hinter den Hügeln glitzert der Chiemsee.“"],"Alpen":["„Im Mai lag auf dem Gipfel noch Schnee.“"]}],
	["geogym5-bayern-naturraum",1,{"Nordsee":["Rhein","Main bei Würzburg","Bach bei Bamberg"],"Schwarzes Meer":["Isar in München","Lech in Augsburg","Donau in Passau"]}],
	["geogym5-bayern-naturraum",2,{"Alpen":["Zugspitze"],"Alpenvorland":["Münchner Ebene","Chiemsee"],"Ostbayerisches Mittelgebirge":["Fichtelgebirge"],"Schichtstufenland":["Mainfränkische Platten bei Würzburg","Fränkische Alb"]}],
	["geogym5-profil",1,{"1.":["Linie von A nach B auf der Karte ziehen"],"2.":["Papierstreifen anlegen und Höhenlinien markieren"],"3.":["Achsenkreuz mit Strecke und Höhe zeichnen"],"4.":["Marken in der richtigen Höhe übertragen"],"5.":["Punkte verbinden und beschriften"]}],
	["geogym5-profil",2,{"Profil":["wird fast immer überhöht","zeigt Höhen entlang einer Linie","Blick von der Seite"],"Kartenskizze":["braucht Nordpfeil und Legende","zeigt Umriss, Flüsse und Städte","Blick von oben"]}],
	["geogym5-kraefte",0,{"endogen":["Schichten werden zu einem Gebirge gefaltet.","Bei einem Erdbeben bebt der Boden.","Lava tritt aus einem Vulkan aus."],"exogen":["Ein Gletscher schleift ein breites Tal aus.","Wind weht feinen Staub fort.","Frost sprengt Brocken von einer Felswand."]}],
	["geogym5-kraefte",2,{"1.":["Wasser sickert in eine Felsspalte."],"2.":["Das Wasser gefriert und sprengt den Fels."],"3.":["Ein Fluss trägt den Schutt ins Tal."],"4.":["Im ruhigen Wasser lagert sich Sand ab."]}],
	["geogym5-gesteine",1,{"Erstarrung":["Basalt aus erkalteter Lava","Granit aus dem Bayerischen Wald"],"Ablagerung":["Kalkstein mit Ammoniten","Sandstein aus verfestigten Körnern"],"Umwandlung":["Gneis, tief unten unter Druck verformt","Marmor, durch Hitze aus Kalkstein entstanden"]}],
	["geogym5-alpen",1,{"1.":["Kalk, Sand und Ton lagern sich im Meer ab."],"2.":["Die Afrikanische Platte rückt auf die Europäische zu."],"3.":["Schichten werden gefaltet und gehoben."],"4.":["Gletscher schleifen Trogtäler und Kare aus."]}],
	["geogym5-alpen",2,{"Fluss":["eng, der Bach füllt fast den ganzen Boden","Querschnitt wie ein V"],"Gletscher":["breiter, flacher Talboden, steile Wände","Querschnitt wie ein U","heißt Trogtal"]}],
	["geogym5-alpenvorland",1,{"1. im Süden":["Alpen"],"2.":["Zungenbecken, oft ein See"],"3.":["Endmoräne, eine Hügelkette"],"4. im Norden":["Schotterebene aus Kies"]}],
	["geogym5-alpenvorland",2,{"Grundmoräne":["Kühe weiden auf saftigen Wiesen."],"Schotterebene":["Auf der großen, ebenen Fläche wächst eine Stadt.","Bagger holen Kies für Beton."],"See im Zungenbecken":["Familien baden und segeln."]}],
	["geogym5-alpen-nutzung",1,{"Nutzen":["Bergbahnen und Hotels schaffen Arbeitsplätze.","Ein Kraftwerk macht Strom aus dem Gefälle."],"Belastung":["Autoschlangen verstopfen am Wochenende die Täler.","Für eine Piste wird Bergwald gerodet."],"Schutz":["Ruhezonen für Wildtiere werden ausgewiesen.","Im Nationalpark hat die Natur Vorrang."]}],
	["geogym5-naturgefahren",1,{"Lawine":["Stahlgitter stützen die Schneedecke.","Schneemassen rutschen einen Hang hinab."],"Hochwasser":["Nach tagelangem Regen tritt die Donau über die Ufer.","Ein Rückhaltebecken fängt Flusswasser auf."],"Sturmflut":["Ein Orkan drückt die Nordsee gegen die Küste."]}],
	["geogym5-naturgefahren",2,{"natürlich":["Aue, in der sich der Fluss ausbreiten darf","Schutzwald am Hang"],"technisch":["Deich am Fluss","Lawinenverbauung aus Stahl"],"Warnung":["Lawinenlagebericht vor der Skitour lesen","Hochwassernachrichtendienst"]}],
	["geogym5-mittelgebirge",1,{"Bruchschollengebirge":["Harz","Schwarzwald und Vogesen","Die Kruste zerbricht in Schollen."],"Schichtstufenland":["steiler Anstieg, flache Rückseite","Weicher Ton wird schneller abgetragen.","Fränkische Alb"]}],
	["geogym5-nationalpark",1,{"schützt":["Umgestürzte Bäume bleiben liegen.","Hunde laufen an der Leine.","Gäste bleiben auf markierten Wegen."],"stört":["Jemand macht im Wald ein Lagerfeuer.","Nach dem Picknick bleibt Müll liegen."]}],
	["geogym5-kueste",1,{"Nordsee":["Halligen: kleine Inseln, die bei Sturmflut überflutet werden","Ost- und Nordfriesische Inseln","Zweimal am Tag fällt das Watt trocken."],"Ostsee":["Kieler Förde","Bodden in Mecklenburg-Vorpommern","Kreidefelsen auf Rügen"]}],
	["geogym5-kueste",2,{"1.":["Ein Gletscher schürft eine lange Rinne aus."],"2.":["Es wird wärmer, das Eis schmilzt."],"3.":["Der Meeresspiegel steigt, Wasser füllt die Rinne."],"4.":["Heute fahren Schiffe tief ins Land bis Kiel."]}],
	["geogym5-wattenmeer",1,{"Gefahr":["Der Meeresspiegel steigt.","Plastikmüll von Schiffen","Ein Tanker verliert Öl."],"Schutz":["Wattführer erklären die Regeln.","ein hoher Deich mit flacher Seeseite","Nationalparks mit Ruhezonen"]}],
	["geogym5-laendlicher-raum",0,{"vor 60 Jahren":["Pferde ziehen Pflug und Wagen.","Fast jede Familie hat Tiere.","Im Ort gibt es Bäcker, Metzger und Schule."],"heute":["Viele fahren zur Arbeit in die Stadt.","Ein Hof bewirtschaftet die Felder vieler früherer Höfe.","Auf dem Scheunendach entsteht Strom."]}],
	["geogym5-wetter-messen",1,{"Temperatur":["Thermometer im Schatten","21 °C"],"Niederschlag":["5 mm","Regenmesser im Schulgarten"],"Wind":["Fahne auf dem Dach dreht sich.","Äste bewegen sich, Blätter rauschen."]}],
	["geogym5-boden",1,{"Sand":["knirscht und rieselt durch die Finger","speichert wenig Nährstoffe"],"Ton":["Nach Regen steht lange das Wasser.","lässt sich zur glänzenden Rolle formen"],"Löss":["sehr fruchtbar, gut für Weizen","gelblicher Staub, vom Wind abgelagert"]}],
	["geogym5-boden",2,{"1.":["Erde in ein hohes Glas füllen, etwa ein Drittel"],"2.":["Wasser dazu, Deckel zu, kräftig schütteln"],"3.":["Ruhig stehen lassen, nicht mehr bewegen"],"4.":["Schichten ansehen, messen und zeichnen"]}],
	["geogym5-einflussfaktoren",1,{"Ackerbau":["fruchtbarer Lössboden","ebene Flächen für große Maschinen","lange Vegetationszeit"],"Grünland":["kühles Klima","hügeliges Gelände","sehr hohe Niederschläge"]}],
	["geogym5-agrarraeume",1,{"Gäuboden":["Weizen, bei Straubing"],"Allgäu":["Grünland und Milch"],"Hallertau":["Hopfen"],"Mainfranken":["Wein"],"Magdeburger Börde":["Ackerbau auf Löss, in Sachsen-Anhalt"]}],
	["geogym5-agrarraeume",2,{"1.":["Auf dem Hof im Allgäu wird gemolken."],"2.":["In der Molkerei wird aus Milch Joghurt."],"3.":["Der Großhandel verteilt die Becher."],"4.":["Du kaufst ihn im Supermarkt."]}],
	["geogym5-oeko-konventionell",0,{"eher konventionell":["Ein chemisches Spritzmittel hält Schädlinge fern.","Mineraldünger erhöht den Ertrag.","Die Lebensmittel sind meist günstiger."],"eher ökologisch":["Mist und Kompost düngen das Feld.","Ein Striegel entfernt Unkraut mit Zinken.","Schweine haben Auslauf ins Freie."]}],
	["geogym5-oeko-konventionell",1,{"Vorteil":["Mehr Insekten und Wildkräuter überleben.","Tiere haben mehr Platz.","Das Grundwasser wird weniger belastet."],"Nachteil":["Für dieselbe Menge braucht man mehr Fläche.","Die Lebensmittel kosten mehr."]}],
	["geogym5-verwaltung",1,{"1. am kleinsten":["Gemeinde Prien"],"2.":["Landkreis Rosenheim"],"3.":["Regierungsbezirk Oberbayern"],"4.":["Bundesland Bayern"],"5. am größten":["Deutschland"]}],
	["geogym5-verwaltung",2,{"Gemeinde":["Prien am Chiemsee"],"Regierungsbezirk":["Schwaben","Oberpfalz"],"Bundesland":["Bayern","Hamburg","Es ist für die Schulen zuständig."]}],
	["geogym5-verdichtungsraeume",1,{"Verdichtungsraum":["Flughafen und Autobahnkreuz","Hochhäuser und viele Büros","Die U-Bahn fährt alle fünf Minuten."],"ländlicher Raum":["Zum nächsten Kino sind es 30 km.","Felder bis zum Horizont","Der Bus kommt dreimal am Tag."]}],
	["geogym5-verdichtungsraeume",2,{"in Bayern":["Augsburg","Nürnberg-Fürth-Erlangen","München"],"außerhalb Bayerns":["Hamburg","Rhein-Main","Stuttgart"]}],
	["geogym5-stadtentwicklung",0,{"1.":["Siedlung an der Brücke"],"2.":["Marktrecht und Stadtmauer"],"3.":["Bahnhof und Fabriken"],"4.":["Wohnblöcke am Stadtrand"],"5.":["Viele ziehen ins Umland."]}],
	["geogym5-stadtentwicklung",2,{"Altstadt":["Marktplatz mit Rathaus","enge, krumme Gassen"],"19. Jahrhundert":["Bahnhof","Fabrik mit Schornstein am Gleis"],"20. Jahrhundert":["Wohnblöcke mit acht Stockwerken","Reihenhäuser mit Garage"]}],
	["geogym5-stadtgliederung",1,{"Innenstadt":["Rathaus, Banken und Museen","Fußgängerzone mit Kaufhäusern"],"Wohngebiet":["Mehrfamilienhäuser mit Spielplatz"],"Gewerbegebiet":["Fabrik mit Gleisanschluss","Lagerhallen an der Autobahnausfahrt"],"Erholungsfläche":["Stadtpark mit Liegewiese"]}],
	["geogym5-suburbanisierung",0,{"Grund":["Bauland ist im Umland günstiger.","Die S-Bahn ist in 20 Minuten in der Stadt.","Die Kinder wünschen sich einen Garten."],"Folge":["Die Gemeinde braucht einen neuen Kindergarten.","Morgens stauen sich die Autos.","Felder werden zu Neubaugebieten."]}],
	["geogym5-stadt-umland",0,{"Stadt für das Umland":["Theater und großes Kino","Gymnasium und Berufsschule","Krankenhaus mit Fachabteilungen"],"Umland für die Stadt":["Trinkwasser aus Brunnen","Wälder und Seen zur Erholung","Milch, Gemüse und Getreide"]}],
	["geogym5-stadtplan",1,{"Stadtplan":["zeigt Parks und Gebäude","Straßenverzeichnis mit Planquadraten","hat eine Maßstabsleiste"],"Netzplan":["Linien sind schnurgerade gezeichnet.","zeigt, wo du umsteigst","Jede Linie hat ihre eigene Farbe."]}],
	["geogym5-stadtplan",2,{"1.":["Im Verzeichnis das Museum nachschlagen: B1"],"2.":["Auf dem Stadtplan die nächste Haltestelle suchen"],"3.":["Auf dem Netzplan Linie und Umstieg wählen"],"4.":["Aussteigen und das letzte Stück mit dem Stadtplan gehen"]}],
	["geogym5-kartierung",0,{"Gelb: Wohnen":["Familie Yilmaz im 1. Stock"],"Rot: Einzelhandel":["Schuhgeschäft","Buchladen"],"Orange: Gastronomie":["Eisdiele"],"Blau: Dienstleistung":["Bank","Zahnarztpraxis"]}],
	["geogym5-kartierung",1,{"1.":["Leitfrage formulieren"],"2.":["Grundkarte und Farblegende vorbereiten"],"3.":["Straße abgehen, jedes Geschoss eintragen"],"4.":["Karte sauber zeichnen und auszählen"],"5.":["Leitfrage beantworten"]}],
	["geogym5-nachhaltige-stadt",1,{"Verkehr":["Der Bus kommt alle zehn Minuten.","Ein Radweg ersetzt eine Autospur."],"Grün und Klima":["Auf dem Parkhausdach wachsen Kräuter.","Eine Reihe schattiger Bäume"],"Zusammenleben":["Platz mit Bänken und Spielgeräten","Wohnungen und Schule auf altem Fabrikgelände"]}],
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
		// A scale and a large number never break in the middle.
		expect(plain("bei 1 : 25 000 oder 320 000 cm")).toBe("bei 1\u00a0:\u00a025\u00a0000 oder 320\u00a0000\u00a0cm");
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
		// Another lesson may show further parts of the same picture on a card.
		for (const other of STUDIO)
			for (const p of other.pieces)
				if (p.picture === picture)
					for (const part of (p.look ?? "0").split(" ")) known.add(part);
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
		const own = new Set(STUDIO.map((s) => s.picture.art));
		for (const [art, used] of others) {
			// Checked above, together with the first step of its lesson.
			if (own.has(art)) continue;
			// "from the third look on" is written with all digits up to nine.
			const top = Math.max(...[...used].filter((u) => /^\d$/.test(u)).map(Number), 0);
			for (const part of partsOf(art))
				if (!(/^\d$/.test(part) && Number(part) > top))
					expect([...used]).toContain(part);
		}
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
	const story = lessonOf("geogym5-kartenarten");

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
			labGoals: ["geogym5-hoehen:0"],
		};
		const progress = parseProgress(JSON.stringify(old));
		const { earlier, ...rest } = progress;
		// The goals of the old models never counted for a lesson and are dropped.
		const { labGoals, ...kept } = old;
		expect(labGoals).toHaveLength(1);
		expect(rest).toEqual({ ...kept, goals: [], solved: [] });
		expect(earlier).toHaveLength(44);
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

describe("the way from space to the town", () => {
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
