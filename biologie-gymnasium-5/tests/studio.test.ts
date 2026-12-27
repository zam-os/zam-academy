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
import { fieldPage, FINDS } from "../src/studio/fieldbook";
import { plain, rich } from "../src/studio/rich";
import { ICONS } from "../src/studio/icons";
import { type Picture, pictureHtml } from "../src/studio/scenes/picture";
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
	["bg5-erkenntnisweg",0,{"Frage":["Bildet Hefe bei Wärme mehr Gas?"],"Hypothese":["Ich vermute: Bei 35 °C entsteht mehr Gas als bei 20 °C."],"Untersuchung":["Zwei Kolben, zweimal Wasser, nach 30 Minuten messen."],"Auswertung":["Der Ballon im warmen Wasser war jedes Mal größer."],"Folgerung":["Die Vermutung ist bestätigt."]}],
	["bg5-arbeitstechniken",1,{"im Fachraum":["Schutzbrille tragen, wenn etwas erhitzt wird","Haare zusammenbinden","Proben niemals kosten"],"im Freiland":["geschützte Pflanzen stehen lassen","auf den Wegen bleiben","den Käfer am Fundort freilassen"]}],
	["bg5-fehlerquellen",0,{"beim Messen":["Die leere Waage zeigt schon 3 g.","Mia schaut schräg auf die Skala."],"beim Planen":["Ein Topf steht in der Sonne, der andere im Schatten.","Der Versuch läuft nur ein einziges Mal."],"beim Aufschreiben":["Im Heft fehlt die Wassermenge.","Tim notiert die Werte erst am nächsten Tag."]}],
	["bg5-nachweise",1,{"Iod-Lösung":["Steckt Stärke im Mehl?","Enthalten Nudeln Stärke?"],"Fettfleckprobe":["Ist Fett in der Walnuss?","Ist die Creme wirklich fettfrei?"],"Kalkwasser":["Entsteht beim Gären Kohlenstoffdioxid?","Was ist in der Luft, die ich ausatme?"]}],
	["bg5-mikroskop",1,{"zuerst":["Präparat auf den Objekttisch legen"],"dann":["kleinstes Objektiv wählen und scharf stellen"],"danach":["die spannende Stelle in die Mitte schieben"],"zum Schluss":["stärkeres Objektiv, dann nur am Feintrieb drehen"]}],
	["bg5-praeparat-zeichnen",1,{"passt":["Vergrößerung steht dabei","Linien mit gespitztem Bleistift","wenige Zellen, dafür groß"],"passt nicht":["ein hübscher Rahmen aus Blumen","etwas aus dem Buch ergänzt","so klein wie eine Briefmarke"]}],
	["bg5-modelle",0,{"Gummihaut":["Zwerchfell"],"Luftballons":["Lungenflügel"],"Glasglocke":["Brustkorb"],"Glasrohr":["Luftröhre"]}],
	["bg5-modelle",1,{"Strukturmodell":["ein Skelett aus Kunststoff im Biologiesaal","eine große Blüte zum Auseinandernehmen","ein aufgeklappter Zahn aus Gips"],"Funktionsmodell":["eine Glasglocke, in der sich Ballons füllen","ein Papparm mit Gummibändern zum Bewegen"]}],
	["bg5-protokoll-diagramme",1,{"Durchführung":["Wir legen den Eiswürfel in 100 mL Wasser.","Material: Becherglas, Eis, Thermometer"],"Beobachtung":["Das Thermometer zeigt 14 °C.","Nach 6 Minuten ist kein Eis mehr zu sehen."],"Auswertung":["Das Eis hat dem Wasser Wärme entzogen.","Unsere Vermutung ist bestätigt."]}],
	["bg5-quellen-fachsprache",1,{"Die Biene holt Blütenstaub.":["Die Biene sammelt Pollen."],"Der Muskel schiebt den Arm hoch.":["Der Bizeps verkürzt sich und zieht den Unterarm hoch."],"Im Gerät ist alles größer.":["Das Mikroskop vergrößert 100-fach."],"Man schnauft mehr.":["Die Atmung wird schneller und tiefer."]}],
	["bg5-wissen-wandelt-sich",0,{"1628":["Harvey: Das Herz pumpt das Blut im Kreis."],"1665":["Hooke sieht „Zellen“ im Kork."],"1668":["Redi: Maden kommen aus Fliegeneiern."],"2. Jahrhundert":["Galen: Blut entsteht ständig neu in der Leber."],"heute":["Alle Lebewesen bestehen aus Zellen."]}],
	["bg5-kennzeichen-lebewesen",0,{"Reaktion auf Reize":["Der Igel rollt sich bei Gefahr ein.","Die Schnecke zieht ihre Fühler ein, wenn man sie berührt."],"Stoffwechsel":["Die Kuh frisst Gras und gibt Mist ab."],"Fortpflanzung":["Eine Amsel brütet vier Eier aus."],"Wachstum und Entwicklung":["Aus der Raupe wird ein Schmetterling.","Die Sonnenblume wird zwei Meter hoch."]}],
	["bg5-zellen",1,{"Zellkern":["steuert die Zelle"],"Zellmembran":["regelt, was hinein und hinaus darf"],"Zellwand":["gibt Form und Halt"],"Chloroplast":["stellt mit Licht Nährstoffe her"]}],
	["bg5-zellen",2,{"in beiden Zellen":["Zellmembran","Zellkern","Zellplasma"],"nur in Pflanzenzellen":["große Vakuole","Zellwand","Chloroplasten"]}],
	["bg5-gewebe-organe",0,{"Zelle":["eine Zelle der Magenwand"],"Gewebe":["viele gleiche Zellen der Magenwand"],"Organ":["der Magen"],"Organsystem":["Speiseröhre, Magen und Darm"],"Organismus":["der Mensch"]}],
	["bg5-gewebe-organe",2,{"Gewebe":["Knochengewebe","die Haut einer Zwiebelschuppe"],"Organ":["die Lunge","das Gehirn"],"Organsystem":["Nase, Luftröhre und Lunge","Herz mit allen Blutgefäßen"]}],
	["bg5-sinnesorgane",0,{"Auge":["Du liest eine Nachricht.","Die Ampel springt auf Grün."],"Ohr":["Du merkst, dass du dich im Karussell drehst.","Eine Fahrradklingel ertönt."],"Nase und Zunge":["Es riecht nach frischem Brot."],"Haut":["Die Herdplatte fühlt sich heiß an."]}],
	["bg5-reiz-reaktion",0,{"zuerst":["Rotes Licht trifft das Auge."],"dann":["Ein Nerv leitet Signale zum Gehirn."],"danach":["Das Gehirn entscheidet: stehen bleiben!"],"zuletzt":["Nerven melden es den Muskeln, die Beine bremsen."]}],
	["bg5-reiz-reaktion",2,{"Auge":["Ein Ball fliegt auf dich zu."],"Ohr":["Jemand ruft deinen Namen."],"Nase":["Essensduft lockt dich in die Küche."],"Haut":["Eine Mücke krabbelt auf dem Arm."]}],
	["bg5-reaktionszeit",1,{"macht die Reaktion langsamer":["Alkohol getrunken haben","beim Radfahren eine Nachricht lesen","nach einer zu kurzen Nacht losfahren","laute Musik im Kopfhörer"],"hilft dir, rechtzeitig zu halten":["an unübersichtlichen Stellen langsamer fahren","aufmerksam sein, beide Hände am Lenker"]}],
	["bg5-sinne-schuetzen",1,{"das Gehör":["Ohrstöpsel beim Konzert","Kopfhörer leiser stellen"],"die Augen":["Brille mit UV-Schutz beim Skifahren","nie direkt in die Sonne schauen"],"die Haut":["mittags im Schatten bleiben","Sonnencreme im Freibad"]}],
	["bg5-sinne-schuetzen",2,{"etwa 30 dB":["ein ruhiges Zimmer"],"etwa 60 dB":["ein Fernseher"],"ab etwa 85 dB":["Grenze: Das Gehör kann Schaden nehmen."],"etwa 100 dB":["eine Diskothek"]}],
	["bg5-skelett",1,{"Stütze":["Oberschenkelknochen beim Stehen","Wirbelsäule beim aufrechten Stehen"],"Schutz":["Rippen um Herz und Lunge","Schädel um das Gehirn"],"Bewegung":["Fingerknochen beim Schreiben","Unterarmknochen beim Werfen"]}],
	["bg5-gelenke",1,{"Kugelgelenk":["den Arm zur Seite und nach vorn heben","das Bein in der Hüfte kreisen"],"Scharniergelenk":["den Arm im Ellbogen beugen","einen Finger krümmen"],"Sattelgelenk":["mit dem Daumen den kleinen Finger berühren"],"Drehgelenk":["nach links und rechts schauen"]}],
	["bg5-gelenke",2,{"Knorpel":["glatter Überzug, dämpft Stöße"],"Gelenkschmiere":["lässt die Knochen gleiten wie Öl"],"Bänder":["halten die Knochen zusammen"]}],
	["bg5-gegenspieler",1,{"Bizeps":["einen Apfel zum Mund führen","dich am Klettergerüst hochziehen","eine Hantel anheben"],"Trizeps":["dich aus dem Becken stemmen","einen Liegestütz nach oben drücken","einen Ball nach vorn werfen"]}],
	["bg5-bewegungsapparat-gesund",0,{"zuerst":["Das Gehirn plant den Wurf."],"dann":["Nerven leiten den Befehl zum Arm."],"danach":["Der Trizeps verkürzt sich und zieht an der Sehne."],"zuletzt":["Der Unterarm bewegt sich im Ellbogengelenk."]}],
	["bg5-bewegungsapparat-gesund",1,{"stärkt die Knochen":["Sonnenlicht für Vitamin D","Calcium aus Milch und Käse"],"stärkt die Muskeln":["Eiweiß aus Linsen und Ei"],"beugt Verletzungen vor":["aus den Knien heben","Helm und Schoner tragen","vor dem Sport aufwärmen"]}],
	["bg5-energiebedarf",0,{"Bewegung":["Das Herz schlägt ununterbrochen.","Fußballtraining am Nachmittag"],"Wachstum":["Du wirst fünf Zentimeter größer."],"Regeneration":["Eine Schürfwunde heilt."],"Temperatur halten":["Im Winter bleibst du innen warm.","Du zitterst vor Kälte."]}],
	["bg5-zellatmung",0,{"Ausgangsstoff":["Sauerstoff aus der Atemluft","Traubenzucker aus der Nahrung"],"Endstoff":["Wasser","Kohlenstoffdioxid zum Ausatmen"],"umgewandelte Energie":["Wärme, die dich warm hält","Kraft für einen Muskel"]}],
	["bg5-zellatmung",1,{"1. Stoff":["Traubenzucker (aus der Nahrung)"],"+ 2. Stoff":["Sauerstoff (eingeatmet)"],"→ 3. Stoff":["Kohlenstoffdioxid (ausgeatmet)"],"+ 4. Stoff":["Wasser"]}],
	["bg5-naehrstoffe",1,{"Energie":["Fett aus Nüssen","Stärke aus Kartoffeln"],"Baustoff":["Eiweiß aus Linsen","Calcium aus Joghurt"],"Schutz und Regelung":["Vitamin C aus Paprika"],"Verdauung und Transport":["Ballaststoffe aus Vollkorn"]}],
	["bg5-ausgewogen-essen",1,{"reichlich":["Paprika und Gurke","Mineralwasser","Vollkornbrot"],"mäßig":["Joghurt","Fisch"],"sparsam":["Gummibärchen"]}],
	["bg5-verdauung",0,{"1. Station":["Mund: zerkleinern und einspeicheln"],"2. Station":["Magen: kneten und mit Säure mischen"],"3. Station":["Dünndarm: Bausteine gehen ins Blut"],"4. Station":["Dickdarm: Wasser wird entzogen"]}],
	["bg5-oberflaeche",1,{"ja, viel Fläche":["Millionen Lungenbläschen","feine Wurzelhaare","Darmzotten im Dünndarm","Streuzucker löst sich schneller als ein Würfelzucker."],"nein, andere Aufgabe":["Die Wirbelsäule ist doppelt S-förmig.","Der Schädel umschließt das Gehirn."]}],
	["bg5-oberflaeche",2,{"1 Würfel, 4 cm":["96 cm²"],"8 Würfel, 2 cm":["192 cm²"],"64 Würfel, 1 cm":["384 cm²"]}],
	["bg5-atmung",0,{"zuerst":["durch Nase, Luftröhre und Bronchien"],"dann":["ins Lungenbläschen und hinein ins Blut"],"danach":["Das Herz pumpt das Blut zu den Muskeln."],"zuletzt":["in die Muskelzelle, zur Zellatmung"]}],
	["bg5-atmung",1,{"im Lungenbläschen":["Kohlenstoffdioxid verlässt das Blut.","Sauerstoff geht ins Blut."],"in den Körperzellen":["Sauerstoff verlässt das Blut.","Kohlenstoffdioxid geht ins Blut."]}],
	["bg5-blutkreislauf",0,{"Arterie":["hat eine dicke, elastische Wand","führt vom Herzen weg"],"Vene":["bringt Blut aus dem Bein zum Herzen","führt zum Herzen hin"],"Kapillare":["umspinnt die Lungenbläschen","hat eine hauchdünne Wand"]}],
	["bg5-puls-atmung",1,{"zuerst":["Du sprintest zum Bus."],"deshalb":["Atmung und Herzschlag werden schneller."]}],
	["bg5-herz-gesund",1,{"stärkt Herz und Kreislauf":["mit dem Rad zur Schule","viel Gemüse und Vollkorn","zweimal pro Woche schwimmen"],"belastet Herz und Kreislauf":["rauchen","ständig Chips und Limonade","jeden Tag Stunden am Bildschirm"]}],
	["bg5-rauchen",0,{"schädigt den Körper":["Kohlenmonoxid verdrängt Sauerstoff.","Die Flimmerhärchen werden gelähmt.","Teer lagert sich in der Lunge ab."],"gehört zur Abhängigkeit":["Ohne Zigarette wird man unruhig.","Die Zigarette gehört zur Pause dazu.","Nikotin wirkt nach Sekunden im Gehirn."]}],
	["bg5-rauchen",1,{"Teer":["verklebt die Atemwege"],"Kohlenmonoxid":["verdrängt Sauerstoff im Blut"],"Nikotin":["macht abhängig"]}],
	["bg5-geschlechtsorgane",1,{"zuerst":["In den Hoden entstehen sie."],"dann":["Im Nebenhoden reifen sie und warten."],"danach":["Der Spermienleiter leitet sie weiter."],"zuletzt":["Durch die Harn-Spermien-Röhre gelangen sie nach außen."]}],
	["bg5-geschlechtsorgane",2,{"Keimzellen reifen oder entstehen":["Eierstock","Hoden"],"leitet Keimzellen weiter":["Spermienleiter","Eileiter"],"hier wächst ein Kind":["Gebärmutter"]}],
	["bg5-zyklus-befruchtung",0,{"zuerst":["Menstruation: Die Schleimhaut löst sich."],"dann":["Schleimhaut wächst, eine Eizelle reift."],"etwa in der Mitte":["Eisprung: Die Eizelle gelangt in den Eileiter."],"am Ende":["Die Eizelle geht zugrunde, die nächste Menstruation folgt."]}],
	["bg5-zyklus-befruchtung",2,{"befruchtet":["Die Menstruation bleibt aus.","Sie nistet sich in der Schleimhaut ein.","Die Eizelle teilt sich."],"nicht befruchtet":["Die Schleimhaut wird abgestoßen.","Ein neuer Zyklus beginnt.","Die Eizelle geht zugrunde."]}],
	["bg5-pubertaet",0,{"bei Mädchen":["Die erste Menstruation kommt.","Die Brüste wachsen."],"bei Jungen":["Ein Bart wächst.","Der erste Samenerguss"],"bei allen":["Wachstumsschub","Mehr Schweiß und fettigere Haut","Stimmungen wechseln schneller."]}],
	["bg5-mein-koerper",0,{"alle sind einverstanden":["Zwei Freundinnen umarmen sich, beide wollen es.","Die Ärztin untersucht deinen Bauch und erklärt alles. Deine Mutter ist dabei.","Dein Vater fragt, ob er dich trösten darf. Du sagst Ja."],"Grenze verletzt: Hilfe holen!":["Ein Mitschüler fasst dir gegen deinen Willen an den Po.","Jemand im Chat will Nacktfotos von dir.","Ein Bekannter verlangt ein Geheimnis, das dir Angst macht."]}],
	["bg5-bluete",0,{"Kelchblatt":["schützt die geschlossene Knospe"],"Kronblatt":["lockt mit Farbe und Duft Insekten an"],"Staubblatt":["besteht aus Staubfaden und Staubbeutel","bildet im Staubbeutel den Pollen"],"Fruchtblatt":["enthält im Fruchtknoten die Samenanlage","fängt mit der klebrigen Narbe Pollen auf"]}],
	["bg5-bluete",2,{"zuerst":["grüne Kelchblätter abnehmen"],"dann":["weiße Kronblätter ablösen"],"danach":["Staubblätter vorsichtig abzupfen"],"zuletzt":["Fruchtblatt mit der Lupe ansehen"]}],
	["bg5-bluetendiagramm",1,{"Kirschblüte":["1 Fruchtblatt","viele Staubblätter","5 Kronblätter"],"Rapsblüte":["2 verwachsene Fruchtblätter","4 Kronblätter über Kreuz","6 Staubblätter: 4 lange, 2 kurze"]}],
	["bg5-bestaeubung-befruchtung",0,{"zuerst":["Pollen bleibt an der Biene haften."],"dann":["Die Biene streift Pollen auf der Narbe ab."],"danach":["Ein Pollenschlauch wächst durch den Griffel."],"zuletzt":["Die Keimzelle verschmilzt mit der Eizelle."]}],
	["bg5-bestaeubung-befruchtung",1,{"Bestäubung":["Der Wind weht Pollen auf eine Haselblüte.","Eine Hummel bringt Pollen mit.","Pollen landet auf der Narbe."],"Befruchtung":["Danach entsteht der Samen.","Zwei Zellkerne verschmelzen."]}],
	["bg5-bestaeubung-befruchtung",2,{"beide":["Aus der befruchteten Eizelle wird ein neues Lebewesen.","Zwei Keimzellen verschmelzen."],"nur Kirsche":["Der Keimling ruht im Samen.","Bienen und Hummeln bringen den Pollen."],"nur Mensch":["Das Kind wächst in der Gebärmutter."]}],
	["bg5-wind-tier",0,{"Windbestäubung":["riesige Mengen leichter Pollen","unscheinbare Blüten ohne Kronblätter","hängende Kätzchen, noch bevor Blätter da sind"],"Tierbestäubung":["Nektar als Belohnung","klebriger Pollen, der am Insekt haftet","leuchtende Farben und Duft"]}],
	["bg5-wind-tier",2,{"Kosten und Nachteile":["Nektar herstellen","Ohne Insekten keine Bestäubung","große weiße Kronblätter bilden"],"Nutzen":["Wenig Pollen genügt.","Die Biene fliegt gezielt zur nächsten Kirschblüte."]}],
	["bg5-pflanzenfamilien",0,{"Kreuzblütler":["4 Kronblätter über Kreuz","6 Staubblätter: 4 lange, 2 kurze","Die Frucht ist eine Schote."],"Lippenblütler":["Krone mit Ober- und Unterlippe","vierkantiger Stängel","Blätter stehen sich paarweise gegenüber."]}],
	["bg5-bestimmen",1,{"Löwenzahn":["gelbes Körbchen aus vielen kleinen Blüten","weißer Milchsaft im hohlen Stängel"],"Wiesen-Salbei":["blauviolette Lippenblüten, vierkantiger Stängel"],"Rot-Klee":["dreizählige Blätter mit hellem Fleck","rosarote, kugelige Köpfchen"],"Spitzwegerich":["schmale Blätter mit Längsnerven, braune Ähre"]}],
	["bg5-bestimmen",2,{"zuerst":["Blüte, Stängel und Blätter genau ansehen"],"dann":["die erste Frage lesen und Ja oder Nein wählen"],"danach":["der Antwort zur nächsten Frage folgen"],"zuletzt":["den Artnamen mit einem Bild vergleichen"]}],
	["bg5-lebensraum-wiese",0,{"Lebensraum (unbelebt)":["Temperatur am Boden","feuchter, krümeliger Boden","Niederschlag"],"Lebensgemeinschaft (belebt)":["Wiesen-Salbei","Regenwurm","Hummel"]}],
	["bg5-bewirtschaftung",0,{"ökonomisch: Ertrag, Einkommen":["Der Hof muss weniger Futter kaufen.","Häufiges Mähen liefert mehr Futter.","Förderprogramme zahlen für einen späten Schnitt."],"ökologisch: Natur, Artenvielfalt":["Vögel brüten in ungemähten Wiesen.","Wildbienen finden Nahrung.","Weniger Dünger schont Gewässer."]}],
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
		// "auf null stellen" is a word of the scales, not a broken value.
		expect(art.replace(/auf null/g, "")).not.toMatch(/NaN|undefined|\bnull\b|\[object/);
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
	const story = lessonOf("bg5-erkenntnisweg");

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
	it("keeps every mark and text stored before the redesign", () => {
		const text = "Ein fairer Versuch ändert nur eine einzige Bedingung.";
		const ids = LESSONS.map((l) => l.id);
		const old = {
			resetAt: 0,
			activeLessonId: ids[3],
			level: 2,
			quizDone: ids,
			workshopDone: ids,
			writingDone: ids.map((id) => writingKey(id, 1)),
			drafts: Object.fromEntries(ids.map((id) => [writingKey(id, 1), text])),
			labGoals: ["bg5-mikroskop:0"],
		};
		const progress = parseProgress(JSON.stringify(old));
		const { earlier, ...rest } = progress;
		// The goals of the old models never counted for a lesson and are dropped.
		const { labGoals, level: _, ...kept } = old;
		expect(labGoals).toHaveLength(1);
		expect(rest).toEqual({ ...kept, goals: [], solved: [] });
		expect(earlier).toHaveLength(44);
		for (const lesson of LESSONS) {
			const finished = earlier.includes(lesson.id);
			expect(isComplete(progress, lesson.id)).toBe(finished);
			expect(starsOf(progress, lesson)).toEqual([true, finished, false]);
		}
	});
	it("needs the third task from a child who starts now", () => {
		for (const lesson of LESSONS) {
			const progress = freshProgress();
			reachGoals(progress, lesson.id);
			for (const task of requiredTasks(lesson).slice(0, 3))
				recordTask(progress, lesson.id, "1", task.id);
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
	const formerOne = (lesson: Lesson) => FORMER_LEVEL_1[lesson.id].split(" ");
	const formerTwo = (lesson: Lesson) => FORMER_LEVEL_2[lesson.id].split(" ");
	/** Progress as version 0.1 stored it: a level, and what was solved there. */
	const formerProgress = (
		lesson: Lesson,
		{
			quiz = false,
			one = [] as string[],
			two = [] as string[],
			goals = [1, 2, 3],
			level = 1,
		},
	): Progress =>
		parseProgress(
			JSON.stringify({
				...freshProgress(),
				level,
				quizDone: quiz ? [lesson.id] : [],
				goals: goals.map((goal) => `${lesson.id}:${goal}`),
				solved: [
					...one.map((task) => `${lesson.id}:1:${task}`),
					...two.map((task) => `${lesson.id}:2:${task}`),
				],
			}),
		);
	it("keeps every lesson that was finished on the former level 1", () => {
		for (const lesson of LESSONS) {
			const progress = formerProgress(lesson, {
				quiz: true,
				one: formerOne(lesson),
			});
			expect(starsOf(progress, lesson)).toEqual([true, true, false]);
			expect(rowMarks(progress, lesson)).toEqual([true, true, true, true, false, false]);
			expect(isComplete(progress, lesson.id)).toBe(true);
			// The new format holds no level, but it keeps the mark.
			const again = parseProgress(JSON.stringify(progress));
			expect(again).not.toHaveProperty("level");
			expect(isComplete(again, lesson.id)).toBe(true);
			expect(again.earlier).toEqual([lesson.id]);
		}
	});
	it("keeps the task star when the workshop follows after the update", () => {
		const progress = formerProgress(story, {
			quiz: true,
			one: formerOne(story),
			goals: [1],
		});
		expect(starsOf(progress, story)).toEqual([false, true, false]);
		reachGoals(progress, story.id);
		expect(isComplete(progress, story.id)).toBe(true);
	});
	it("does not call a level 1 finished that was half done", () => {
		for (const lesson of LESSONS) {
			const [first, second] = formerOne(lesson);
			for (const [quiz, one] of [
				[true, [first]],
				[true, [second]],
				[false, [first, second]],
			] as const) {
				const progress = formerProgress(lesson, { quiz, one: [...one] });
				expect(progress.earlier).toEqual([]);
				expect(tasksOpen(progress, lesson)).toBe(2);
				expect(isComplete(progress, lesson.id)).toBe(false);
			}
		}
	});
	it("keeps every lesson that was finished on the former level 2", () => {
		for (const lesson of LESSONS) {
			// The quick check stood on level 2 as well.
			const progress = formerProgress(lesson, {
				two: formerTwo(lesson),
				level: 2,
			});
			expect(starsOf(progress, lesson)).toEqual([true, true, true]);
			expect(rowMarks(progress, lesson)).toEqual(Array(6).fill(true));
			expect(isComplete(progress, lesson.id)).toBe(true);
			expect(completion(progress).completed).toBe(1);
		}
	});
	it("counts one task of the former level 2 as one task of the row", () => {
		for (const lesson of LESSONS)
			for (const task of formerTwo(lesson)) {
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
			for (const open of formerTwo(lesson)) {
				const progress = formerProgress(lesson, {
					two: formerTwo(lesson).filter((task) => task !== open),
				});
				solve(progress, lesson, "bonus");
				expect(starsOf(progress, lesson)).toEqual([true, false, true]);
				expect(isComplete(progress, lesson.id)).toBe(false);
				expect(progress.solved).not.toContain(solvedKey(lesson.id, "2", open));
			}
	});
	it("keeps the two tasks of level 1 in their places", () => {
		for (const lesson of LESSONS)
			expect(requiredTasks(lesson).slice(1, 3).map((t) => t.id)).toEqual(
				formerOne(lesson),
			);
	});
	it("drops unknown goals and tasks from a damaged state", () => {
		const { id } = story;
		const progress = parseProgress(
			JSON.stringify({
				goals: [`${id}:1`, `${id}:1`, `${id}:4`, "x:1", 7],
				solved: [`${id}:2:t1`, `${id}:bonus:heat`, `${id}:3:t1`, "nope:1:a"],
			}),
		);
		expect(progress.goals).toEqual([`${id}:1`]);
		expect(progress.solved).toEqual([`${id}:2:t1`, `${id}:bonus:heat`]);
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
		recordTask(two, story.id, "bonus", "heat");
		saveProgress(two, start);
		const merged = parseProgress(stored.get(STORAGE_KEY) ?? null);
		expect([...merged.goals].sort()).toEqual([
			`${story.id}:1`,
			`${story.id}:2`,
		]);
		expect(merged.solved).toEqual([`${story.id}:bonus:heat`]);
		vi.unstubAllGlobals();
	});
});

describe("the way from the laboratory to the meadow", () => {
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
		expect(first).toContain("Ich bin Romy");
		expect(first).toContain("ich bin Malik");
		expect(first).toContain("Los geht’s");
		const later = page([LESSONS[0].id], { next: LESSONS[1] });
		expect(later).not.toContain("Ich bin Romy");
		expect(later).toContain("Weiter");
	});
	it("fills one page of the field book for every finished lesson", () => {
		expect(count(page([]), 'class="field-page"')).toBe(0);
		const html = page(LESSONS.map((l) => l.id));
		expect(count(html, 'class="field-page"')).toBe(LESSONS.length);
		expect(html).not.toMatch(/NaN|undefined/);
	});
	it("shows the new page on arrival and says when an area is complete", () => {
		const own = LESSONS.filter((l) => l.lb === 1);
		const one = page([own[0].id], { arrival: own[0], next: own[1] });
		expect(one).toContain(`Neue Seite: ${FINDS[own[0].id]}!`);
		const last = own[own.length - 1];
		expect(page(own.map((l) => l.id), { arrival: last })).toContain("alles geschafft!");
	});
	it("gives every lesson an own page with a drawing and a short line", () => {
		expect(new Set(Object.values(FINDS)).size).toBe(LESSONS.length);
		expect(new Set(Object.values(ICONS)).size).toBe(LESSONS.length);
		for (const studio of STUDIO) {
			const html = fieldPage(lessonOf(studio.id), studio);
			expect(html).toContain(FINDS[studio.id]);
			expect(html).toMatch(/<svg[^>]*role="img"/);
			expect(html).not.toMatch(/NaN|undefined/);
			expect(studio.note.split(/\s+/).length, studio.id).toBeLessThanOrEqual(12);
			expect(studio.topic.split(/\s+/).length, studio.id).toBeLessThanOrEqual(9);
		}
	});
});
