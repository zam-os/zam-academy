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
import { AREAS, type DigState, digHtml, STOPS } from "../src/studio/dig";
import { exhibit, FINDS } from "../src/studio/museum";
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
	["g6-quellen",0,{"Quelle":["Caesars eigener Bericht über seinen Krieg","Steinaxt aus einem Dorf der Jungsteinzeit","Wandmalerei aus Pompeji"],"Darstellung":["Museumsbild: So sah ein Kastell aus","der Text in deinem Geschichtsbuch"]}],
	["g6-zeitleiste",0,{"zuerst":["um 3300 v. Chr.: Ötzi stirbt in den Alpen."],"dann":["um 3000 v. Chr.: Ägypten wird Hochkultur."],"danach":["753 v. Chr.: Rom wird der Sage nach gegründet."],"später":["27 v. Chr.: Augustus wird Kaiser."],"zuletzt":["800 n. Chr.: Karl der Große wird Kaiser."]}],
	["g6-karten",0,{"Titel":["Der Zug Alexanders, 334 bis 323 v. Chr."],"Legende":["Punkt: von Alexander gegründete Stadt","Rote Linie: Weg des Heeres"],"Maßstab":["So lang sind 2000 km auf der Karte."],"Aussage":["Alexander kam bis an den Indus."]}],
	["g6-archaeologie",0,{"Befund":["Im Magen lag Steinbockfleisch.","Sein Beil hat eine Klinge aus Kupfer."],"Deutung":["Er kam wohl aus einer Gegend mit Ackerbau.","Er war wohl ein angesehener Mann."],"offene Frage":["Wer hat den Pfeil abgeschossen?"]}],
	["g6-informieren",1,{"Auf welchen Seiten steht „Nil“?":["Register"],"Welche Kapitel hat das Buch?":["Inhaltsverzeichnis"],"Was bedeutet „Maat“?":["Lexikon"],"Wie sah eine Barke aus?":["Bild M3"]}],
	["g6-erzaehlen",0,{"durch Funde belegt":["Langhaus aus Holz und Lehm","Mahlstein mit Getreideresten"],"erfunden, passt aber":["Die Bäuerin singt bei der Arbeit.","Zwei Kinder spielen Fangen."],"falsche Zeit":["Ein Bauer zieht einen Eisenpflug.","Ein Junge schreibt einen Brief."]}],
	["g6-zeit-und-quellen",0,{"schriftlich":["Uropas Brief aus dem Urlaub","deine Geburtsurkunde"],"mündlich":["Omas Erzählung vom ersten Schultag"],"bildlich":["Foto von deiner Einschulung"],"gegenständlich":["römischer Ziegel mit Hundepfote"]}],
	["g6-zeit-und-quellen",1,{"Überrest":["Rechnung eines Händlers","Tierknochen an einer Feuerstelle","zerbrochene Schüssel aus einer Abfallgrube"],"Überlieferung":["Chronik über die Taten eines Königs","Inschrift an einem Siegerdenkmal"]}],
	["g6-altsteinzeit",2,{"Nahrung":["Rentierknochen mit Schnittspuren","verkohlte Schalen von Haselnüssen"],"Werkzeug":["Faustkeil aus Feuerstein"],"Kunst":["gemalte Pferde an einer Höhlenwand","kleines Pferd aus Mammutelfenbein"]}],
	["g6-jungsteinzeit",0,{"Altsteinzeit":["Alle schlafen in Zelten aus Fell.","Eine Gruppe folgt den Rentieren."],"Jungsteinzeit":["Eine Frau webt Stoff aus Flachs.","Getreide liegt im Tongefäß für den Winter.","Kinder hüten Ziegen neben dem Dorf."]}],
	["g6-jungsteinzeit",2,{"Mäuse fressen das Korn.":["Gefäß aus gebranntem Ton"],"Bäume stehen im Weg.":["geschliffenes Steinbeil"],"Körner sind steinhart.":["Mahlstein"],"Felle sind im Sommer zu warm.":["Webstuhl"]}],
	["g6-kelten",0,{"Fund aus dem Boden":["Goldmünzen aus Manching","Mauer aus Holz, Erde und Stein"],"Name oder Sprache":["In Wales spricht man Walisisch.","der Flussname Isar"],"Bericht von Fremden":["Ein Römer schreibt über Kelten im Krieg."]}],
	["g6-kelten",1,{"zuerst":["ab 800 v. Chr.: Keltische Stämme leben in Süddeutschland."],"dann":["Manching wächst zur Stadt mit langer Mauer."],"danach":["um 50 v. Chr.: Manching wird aufgegeben."],"zuletzt":["15 v. Chr.: Die Römer erobern das Alpenvorland."]}],
	["g6-nil",0,{"Achet: Flut":["Die Felder stehen unter Wasser.","Viele Bauern helfen auf Baustellen."],"Peret: Aussaat":["Kanäle bringen Wasser zu jungen Pflanzen.","Schafe treten Körner in den Schlamm."],"Schemu: Ernte":["Schreiber zählen volle Getreidesäcke."]}],
	["g6-pharao",1,{"jede Monarchie":["Ein Einzelner herrscht auf Lebenszeit.","Meist erbt ein Kind die Herrschaft."],"nur beim Pharao":["Er bewahrt die Maat.","Er gilt als Sohn des Sonnengottes Re."],"Urteil von heute":["Es ist unfair, dass ihn niemand abwählen kann."]}],
	["g6-pyramiden",1,{"Herrschaft":["Nur ein König bekam so ein riesiges Grab.","Tausende wurden eingeteilt und versorgt."],"Glaube":["Der tote König wurde mumifiziert.","Speisen und Möbel lagen im Grab."],"Wissen":["Die Seiten zeigen genau nach Norden, Osten, Süden und Westen."]}],
	["g6-hochkultur",0,{"Staat":["Ein König lässt Abgaben eintreiben."],"Schrift und Wissen":["Gelehrte beobachten Mond und Sterne.","Schreiber drücken Zeichen in Tontafeln."],"Religion":["Auf dem Stufenturm steht ein Tempel."],"Arbeitsteilung":["Töpfer, Weber und Händler haben eigene Berufe."]}],
	["g6-hochkultur",1,{"nur in Ägypten":["Beamte, die Abgaben zählen","Schrift"],"in beiden":["Felder mit Getreide","Werkzeug aus Kupfer","feste Häuser"]}],
	["g6-polis",0,{"sehe ich auf der Karte":["Überall im Land stehen Berge.","Die Küste hat viele Buchten.","In der Ägäis liegen viele Inseln."],"schließe ich daraus":["Jede Ebene bildete ihre eigene Gemeinschaft.","Man reiste lieber mit dem Schiff."]}],
	["g6-polis",1,{"trennt die Poleis":["eigene Gesetze","ein eigenes Heer"],"verbindet alle Griechen":["Götter wie Zeus und Athene","die Spiele in Olympia","die griechische Sprache"]}],
	["g6-kolonisation",0,{"zuerst":["In der Heimat wird das Land knapp."],"dann":["Die Gruppe fragt das Orakel in Delphi um Rat."],"danach":["Ein Anführer segelt mit der Gruppe los."],"später":["An der fremden Küste baut sie eine Stadt."],"zuletzt":["Die Tochterstadt regiert sich selbst."]}],
	["g6-kolonisation",1,{"nur damals":["Eine Gruppe gründet eine eigene Stadt.","Man fragt ein Orakel."],"nur heute":["Man kann Asyl beantragen."],"damals und heute":["Man hofft auf ein besseres Leben.","Sprache und Rezepte reisen mit."]}],
	["g6-kultur-griechen",1,{"nur damals":["Die Spiele sind ein Gottesdienst für Zeus.","Nur griechische Männer starten."],"nur heute":["Es gibt Gold, Silber und Bronze.","Frauen gewinnen Medaillen."],"damals und heute":["Alle vier Jahre ist es so weit."]}],
	["g6-kunst-griechen",0,{"dorisch":["schlichtes, flaches Kissen oben","steht ohne Fuß auf dem Boden"],"ionisch":["oben zwei eingerollte Schnecken"],"korinthisch":["die prächtigste, bei den Römern beliebt","oben gezackte Blätter"]}],
	["g6-kunst-griechen",1,{"Was ist es?":["dorischer Tempel aus Marmor"],"Wann entstand er?":["447 bis 432 v. Chr."],"Wozu diente er?":["zur Verehrung der Göttin Athene"],"Was schließt du?":["Athen war reich und stolz."]}],
	["g6-verfassungen",2,{"zuerst":["Ein König herrscht."],"dann":["Adelsfamilien regieren, Bauern verschulden sich."],"danach":["Solon verbietet die Schuldsklaverei."],"später":["Peisistratos wird Tyrann."],"zuletzt":["Kleisthenes schafft den Rat der 500."]}],
	["g6-perserkriege",0,{"zuerst":["um 500 v. Chr.: Griechische Städte erheben sich gegen Persien."],"dann":["490 v. Chr.: Hopliten siegen bei Marathon."],"danach":["483 v. Chr.: Athen baut eine Flotte."],"später":["480 v. Chr.: Die Flotte siegt bei Salamis."],"zuletzt":["462 v. Chr.: Der Adelsrat verliert seine Macht."]}],
	["g6-perserkriege",1,{"Hoplit":["kauft Helm, Panzer und Schild selbst","kämpft zu Fuß bei Marathon"],"Ruderer":["braucht nur kräftige Arme","entscheidet die Schlacht bei Salamis","ist oft ein armer Bürger"]}],
	["g6-perikles",1,{"Volksversammlung":["beschließt Gesetze, Krieg und Frieden"],"Los":["verteilt die meisten Ämter zufällig"],"Tagegeld":["hilft Armen, ein Amt zu übernehmen"],"Wahl":["bestimmt die Heerführer"]}],
	["g6-perikles",2,{"nur in Athen":["Es gibt Sklaven ohne Rechte.","Fast alle Ämter werden ausgelost."],"nur heute":["Abgeordnete beschließen Gesetze.","Frauen wählen und werden gewählt."],"beides":["Die Mehrheit entscheidet."]}],
	["g6-rom-anfaenge",1,{"erzählt die Sage":["Die Zwillinge sind Söhne des Kriegsgottes Mars.","Eine Wölfin säugt zwei Kinder.","Romulus erschlägt Remus im Streit."],"zeigen Funde und Forschung":["Auf dem Palatin standen schon früh Hütten.","Das Jahr 753 wurde später ausgerechnet."]}],
	["g6-rom-anfaenge",2,{"zuerst":["753 v. Chr.: Gründung nach der Sage"],"dann":["509 v. Chr.: Der letzte König wird vertrieben."],"danach":["218 v. Chr.: Hannibal zieht mit Elefanten über die Alpen."],"später":["146 v. Chr.: Karthago wird zerstört."],"zuletzt":["117 n. Chr.: Das Reich ist am größten."]}],
	["g6-republik",0,{"Senat":["berät über Krieg, Frieden und Geld","besteht aus Mitgliedern auf Lebenszeit"],"Konsuln":["führen für ein Jahr das Heer"],"Volksversammlung":["wählt die Beamten"],"Volkstribun":["ruft „Veto!“ und schützt die Plebejer"]}],
	["g6-caesar-augustus",1,{"steht in der Quelle":["Augustus hatte das höchste Ansehen.","Er hatte nicht mehr Amtsgewalt als seine Kollegen."],"zeigen andere Belege":["Er befehligte die meisten Legionen.","Senat und Konsuln gab es weiter."],"folgt daraus nicht":["Alle Römer fanden ihn bescheiden."]}],
	["g6-caesar-augustus",2,{"zuerst":["Caesar erobert Gallien."],"dann":["Er überschreitet den Rubikon."],"danach":["Er wird Diktator auf Lebenszeit."],"später":["Senatoren ermorden ihn."],"zuletzt":["Augustus wird Princeps."]}],
	["g6-stadt-rom",1,{"Wasser fehlt":["Aquädukte und Brunnen"],"Brände":["Feuerwehr des Augustus"],"Einstürze":["Höchsthöhe für Häuser"],"Gedränge am Tag":["Fahrverbot für Lastkarren"],"Hunger":["kostenloses Getreide"]}],
	["g6-stadt-rom",2,{"nur im alten Rom":["Der Abfall landet einfach auf der Straße.","Man holt Wasser am Brunnen, weil es in der Wohnung keins gibt."],"nur in München heute":["Abgase von Autos verschmutzen die Luft.","Kläranlagen reinigen das Schmutzwasser."],"in beiden":["Wohnungen sind knapp und teuer."]}],
	["g6-familie",0,{"Pietas: Pflichtgefühl":["Ein Sohn opfert am Hausaltar den Ahnen.","Eine Tochter pflegt ihren alten Vater."],"Fides: Treue":["Ein Freund hilft vor Gericht, wie er es zugesagt hat.","Ein Kaufmann hält sein Versprechen, obwohl es ihn Geld kostet."],"Virtus: Tapferkeit":["Ein Soldat hält im Kampf mutig seinen Platz."]}],
	["g6-familie",2,{"im alten Rom":["Der Vater darf seine Kinder schlagen.","Die Väter vereinbaren die Hochzeit."],"heute in Deutschland":["Beide Eltern entscheiden gemeinsam.","Zwei Frauen können heiraten."],"damals und heute":["Man hält in der Familie zusammen."]}],
	["g6-provinzen",2,{"Militär und Grenze":["Reste von Wachtürmen"],"Wirtschaft und Verkehr":["Via Claudia Augusta über die Alpen","römische Münzen in einem Händlerhaus"],"Alltag und Kultur":["Wörter wie Fenster und Keller","ein Gutshof mit beheiztem Bad"]}],
	["g6-juden",1,{"zuerst":["63 v. Chr.: Pompeius erobert Jerusalem."],"dann":["66 n. Chr.: Ein Aufstand beginnt."],"danach":["70 n. Chr.: Der Tempel wird zerstört."],"später":["135 n. Chr.: Juden dürfen Jerusalem nicht mehr betreten."],"zuletzt":["321 n. Chr.: Ein Erlass nennt Juden in Köln."]}],
	["g6-juden",2,{"Rom duldet":["Juden dürfen ihren Sabbat halten.","Sie müssen dem Kaiser nicht opfern."],"Rom übt Gewalt aus":["Der Leuchter wird als Beute durch Rom getragen.","Jerusalem wird für Juden verboten.","Truppen zerstören den Tempel."]}],
	["g6-christentum",1,{"steht im Brief":["Plinius fragte mehrmals nach.","Wer Christ blieb, wurde abgeführt."],"schließe ich daraus":["Er wollte Beschuldigten Zeit zum Nachgeben lassen.","Schon das Christsein wurde bestraft."],"steht nicht darin":["So machten es alle Statthalter."]}],
	["g6-christentum",2,{"zuerst":["Jesus wird gekreuzigt."],"dann":["Paulus gründet Gemeinden."],"danach":["Nero lässt Christen hinrichten."],"später":["Konstantin erlaubt den Glauben."],"zuletzt":["Das Christentum wird Staatsreligion."]}],
	["g6-erbe-roms",2,{"spricht dafür":["Das Christentum verbreitete sich im Römischen Reich.","Fünf große Sprachen stammen vom Latein ab.","Römisches Recht wirkt in vielen Gesetzen weiter."],"schränkt es ein":["Mathematik und Theater kommen von den Griechen.","Skandinavien war nie römisch."]}],
	["g6-untergang-roms",0,{"innere Ursache":["Die Münzen enthalten immer weniger Silber.","In 50 Jahren gibt es mehr als zwanzig Kaiser."],"äußere Ursache":["Die Hunnen ziehen aus Asien nach Westen.","Westgoten plündern 410 die Stadt Rom."],"blieb nach 476":["Bischöfe leiten die Gemeinden in den Städten.","Gesetze werden auf Latein aufgeschrieben."]}],
	["g6-untergang-roms",2,{"395":["Das Reich wird in West und Ost geteilt."],"410":["Westgoten plündern Rom."],"476":["Der letzte Kaiser im Westen wird abgesetzt."],"1453":["Auch Ostrom geht unter."],"um 375":["Die Hunnen lösen Wanderungen aus."]}],
	["g6-dreiteilung",1,{"Westgoten":["nach Spanien"],"Vandalen":["nach Nordafrika"],"Angeln, Sachsen":["nach Britannien"],"Langobarden":["nach Norditalien"],"Franken":["nach Gallien"]}],
	["g6-dreiteilung",2,{"nur damals":["Bewaffnete Gruppen gründen auf fremdem Boden ein eigenes Reich."],"damals und heute":["Menschen fliehen vor Krieg und Hunger.","Mit der Zeit leben Einheimische und Zugewanderte gemeinsam."],"nur heute":["Viele kommen allein oder als Familie und suchen Arbeit.","Wer bleiben darf, steht in Gesetzen und Verträgen der Staaten."]}],
	["g6-islam",1,{"Schwäche der Nachbarn":["Byzanz und Persien haben jahrzehntelang Krieg geführt.","Viele Christen in Ägypten streiten mit der Kirche in Konstantinopel."],"Stärke der Eroberer":["Der Glaube eint Stämme, die sich vorher bekämpften.","Reiter auf Pferden und Kamelen sind schnell am Ziel."],"Umgang mit den Eroberten":["Juden und Christen dürfen gegen eine Steuer ihren Glauben behalten."]}],
	["g6-islam",2,{"622":["Er zieht nach Medina."],"632":["Er stirbt, Kalifen folgen ihm nach."],"711":["Muslimische Heere setzen nach Spanien über."],"732":["Ein fränkisches Heer hält sie in Gallien auf."],"um 570":["Mohammed wird in Mekka geboren."]}],
	["g6-franken",1,{"germanisch":["Der König muss Siege vorweisen.","Die Krieger schwören ihrem König Treue."],"römisch":["Gesetze schreibt man auf Latein auf.","In den Städten prägt man Münzen."],"christlich":["Bischöfe beraten den König.","Mönche gründen Klöster."]}],
	["g6-karl",1,{"Kontinuität: wie früher":["Der Kaiser will über viele Völker herrschen.","Karl trägt den Titel Kaiser.","Urkunden schreibt man auf Latein."],"Wandel: neu":["Der Hof reist von Pfalz zu Pfalz.","Der Papst setzt ihm die Krone auf.","Gefolgsleute bekommen Land für ihre Treue."]}],
	["g6-karl",2,{"Karls Hof":["Kein König war je so gerecht und stark wie er.","Unser Herr bringt den Heiden endlich den rechten Glauben!"],"ein Sachse":["Er nimmt uns unsere Götter und unsere Freiheit.","Mein Bruder kam 782 nicht mehr zurück."],"Forschende heute":["Er förderte Schulen, führte aber auch grausame Kriege.","Unsere Berichte stammen fast alle von Franken."]}],
	["g6-ueberleben",0,{"Mir ist kalt am Körper.":["Knochennadel und Fell"],"In der Nacht kommen Wölfe.":["Lagerfeuer"],"Wir ziehen morgen weiter.":["Zelt aus Stangen und Fellen"],"Das Rentier ist zu weit weg.":["Speerschleuder"],"Der Baum muss gefällt werden.":["geschliffenes Steinbeil"]}],
	["g6-ueberleben",1,{"1":["trockenen Zunder auflockern"],"2":["Feuerstein auf Schwefelkies schlagen"],"3":["Ein Funke bringt den Zunder zum Glimmen."],"4":["trockenes Gras dazulegen und sanft pusten"],"5":["dünne Zweige, dann dicke Äste auflegen"]}],
	["g6-technik-aegypten",1,{"Wasser nutzen":["Ein Schöpfbalken hebt Eimer um Eimer.","Erdwälle halten das Flutwasser auf dem Feld."],"Messen und Planen":["Eine Treppe mit Strichen zeigt den Wasserstand.","Seile zeigen, wo ein Feld endet."],"Bauen und Bewegen":["Steinblöcke gleiten auf Schlitten über Rampen."]}],
	["g6-technik-aegypten",2,{"zuerst":["Kanäle und Becken bewässern die Felder."],"dann":["Es wächst mehr, als die Bauern selbst brauchen."],"danach":["Beamte ziehen einen Teil als Abgaben ein."],"später":["Der Staat ernährt damit Priester, Handwerker und Soldaten."],"am Ende":["Viele Menschen hängen vom Pharao ab."]}],
	["g6-technik-antike",0,{"ganz unten":["große Steine"],"darüber":["Schotter"],"weiter oben":["feiner Kies mit Mörtel"],"ganz oben":["gewölbtes Pflaster"]}],
	["g6-technik-antike",1,{"Herrschaft":["Legionen marschieren schnell an die Grenze.","Trieren mit drei Reihen Ruderern machen Athen zur Seemacht."],"Alltag":["Die Schraube des Archimedes hebt Wasser auf Felder.","Frisches Wasser fließt in Brunnen und Thermen."],"Folge für die Umwelt":["Für die Heizung der Thermen brennen ganze Wälder.","Schmelzöfen blasen Blei in die Luft."]}],
	["g6-technik-heute",0,{"Alltag":["Eine App zeigt dir, wann dein Bus kommt.","Familien telefonieren per Video mit Verwandten im Ausland."],"Macht":["Ein Staat lässt Kameras Gesichter erkennen.","Eine Firma speichert, wo Millionen Menschen gerade sind."],"Umwelt":["Für Akkus gräbt man in Bergwerken nach Metall.","Rechenzentren brauchen Strom und Kühlwasser."]}],
	["g6-technik-heute",1,{"nur Römerstraßen":["Ein einziger Herrscher lässt es bauen und nutzt es für sein Heer.","Eine Nachricht aus Rom braucht Wochen bis nach Britannien."],"beide":["Das Netz verbindet Menschen in einem großen Gebiet.","Wer das Netz kontrolliert, gewinnt Macht."],"nur Internet":["Es reicht um die ganze Welt."]}],
	["g6-hatschepsut",1,{"machte es möglich":["Hohe Beamte und Priester stehen auf ihrer Seite.","Sie ist Tochter eines Pharaos."],"setzte ihr Grenzen":["Der Thron ist für den Stiefsohn vorgesehen.","Ein Pharao soll ein Mann sein."],"so zeigte sie sich":["Ihr Tempel erzählt von der Fahrt nach Punt.","Statuen zeigen sie mit Königsbart."]}],
	["g6-hatschepsut",2,{"sicher belegt":["Das geschah erst lange nach ihrem Tod.","Ihr Name wurde an vielen Wänden ausgehackt."],"nur vermutet":["Eine Frau als Pharao passte vielen nicht.","Er war sein Leben lang wütend auf sie.","Thutmosis III. wollte seinem Sohn den Thron sichern."]}],
	["g6-alexander",0,{"336 v. Chr.":["Alexander wird König von Makedonien."],"333 v. Chr.":["Er siegt bei Issos."],"331 v. Chr.":["Er gründet Alexandria in Ägypten."],"326 v. Chr.":["Am Indus kehrt das Heer um."],"323 v. Chr.":["Er stirbt in Babylon."]}],
	["g6-alexander",1,{"ein Makedone damals":["Er hat uns Beute, Land und Ruhm gebracht.","Unser König hat das mächtigste Reich der Welt besiegt!"],"eine Perserin damals":["Jetzt herrschen Fremde in unseren Städten.","Sie haben unsere Königsstadt niedergebrannt."],"ein Urteil von heute":["Der Beiname „der Große“ zeigt nur eine Sicht.","Seine Feldzüge waren kühn, kosteten aber sehr viele Leben."]}],
	["g6-staatsmaenner",0,{"Selbstdarstellung":["Auf Münzen steht der Ehrenname Augustus.","Säulen aus Italien schmücken Karls Kapelle."],"Erinnerung heute":["Aachen verleiht den Karlspreis.","Eine bayerische Stadt heißt Augsburg."],"kritische Sicht":["Caesars Krieg tötet sehr viele Menschen in Gallien.","Sächsische Familien verlieren im Krieg ihre Angehörigen."]}],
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
	it("keeps a number and what belongs to it on one line", () => {
		expect(rich("bis zu *40 km* am Tag")).toBe('bis zu <b class="term">40\u00a0km</b> am Tag');
		expect(rich("9 gleiche Krüge")).toBe("9 gleiche Krüge");
		// The page compares what it shows with this text before it speaks again.
		expect(plain("*753 v. Chr.* bis 476 n. Chr.")).toBe("753\u00a0v.\u00a0Chr. bis 476\u00a0n.\u00a0Chr.");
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
	it("shows the map or picture that a round tells the child to read", () => {
		const names = /(^|[^\p{L}])(Karte|Schaubild|Bild|Zeichnung|Plan|Foto)(?!\p{L})/u;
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
				if (r.kind === "mixer") uses(r.picture, r.looks ?? ["0"]);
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
	const story = lessonOf("g6-quellen");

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
	/** Progress as version 0.0 stored it: a level, and one mark for each part. */
	const formerProgress = (marks: {
		quiz?: string[];
		workshop?: string[];
		texts?: string[];
	}): Progress => {
		const { quiz = [], workshop = [], texts = [] } = marks;
		return parseProgress(
			JSON.stringify({
				resetAt: 0,
				activeLessonId: LESSONS[3].id,
				level: 2,
				quizDone: quiz,
				workshopDone: workshop,
				writingDone: texts,
				drafts: Object.fromEntries(
					texts.map((key) => [key, "Eine Quelle stammt aus der Zeit selbst."]),
				),
			}),
		);
	};
	it("keeps every mark and text of version 0.0", () => {
		const ids = LESSONS.map((l) => l.id);
		const texts = ids.flatMap((id) => [writingKey(id, 1), writingKey(id, 2)]);
		const progress = formerProgress({ quiz: ids, workshop: ids, texts });
		expect(progress).not.toHaveProperty("level");
		expect(progress.quizDone).toEqual(ids);
		expect(progress.workshopDone).toEqual(ids);
		expect(progress.writingDone).toEqual(texts);
		expect(Object.keys(progress.drafts)).toEqual(texts);
		expect(progress.earlier).toEqual(ids);
		expect(progress.activeLessonId).toBe(LESSONS[3].id);
		for (const lesson of LESSONS) {
			expect(isComplete(progress, lesson.id)).toBe(true);
			expect(starsOf(progress, lesson)).toEqual([true, true, false]);
			expect(rowMarks(progress, lesson)).toEqual([true, true, true, true, false, false]);
		}
		expect(completion(progress)).toEqual({ completed: 42, total: 42, percent: 100 });
		// The new format keeps the mark after saving and loading again.
		expect(parseProgress(JSON.stringify(progress))).toEqual(progress);
	});
	it("finishes no lesson that version 0.0 called open", () => {
		for (const { id } of LESSONS)
			for (const marks of [
				{ quiz: [id], workshop: [id] },
				{ quiz: [id], workshop: [id], texts: [writingKey(id, 2)] },
				{ quiz: [id], texts: [writingKey(id, 1)] },
				{ workshop: [id], texts: [writingKey(id, 1)] },
			]) {
				const progress = formerProgress(marks);
				expect(progress.earlier).toEqual([]);
				expect(isComplete(progress, id)).toBe(false);
				// What was done still counts: the workshop, and the quick check.
				expect(starsOf(progress, lessonOf(id))).toEqual([
					Boolean(marks.workshop),
					false,
					false,
				]);
				expect(tasksOpen(progress, lessonOf(id))).toBe(marks.quiz ? 3 : 4);
			}
	});
	it("does not take a new lesson with quick check, workshop and text for an old one", () => {
		const progress = freshProgress();
		const key = writingKey(story.id, 1);
		progress.quizDone.push(story.id);
		progress.drafts[key] = "Eine Quelle stammt aus der Zeit selbst.";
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

describe("the dig through the layers of time", () => {
	const page = (done: string[], more: Partial<DigState> = {}) =>
		digHtml({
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
	it("has one stop for every lesson, each in its layer and apart from the others", () => {
		expect(STOPS).toHaveLength(LESSONS.length);
		LESSONS.forEach((lesson, i) => {
			const [x, y] = STOPS[i];
			const { from, to } = AREAS[lesson.lb];
			// The Celts lie higher than the Stone Age: they lived at the time of the Greeks.
			if (lesson.id === "g6-kelten") {
				expect(y - 20).toBeGreaterThanOrEqual(AREAS[4].from);
				expect(y + 20).toBeLessThanOrEqual(AREAS[4].to);
			} else {
				expect(y - 20).toBeGreaterThanOrEqual(from);
				expect(y + 20).toBeLessThanOrEqual(to);
			}
			expect(x).toBeGreaterThanOrEqual(24);
			expect(x).toBeLessThanOrEqual(396);
			for (const [ox, oy] of STOPS.slice(0, i))
				expect(Math.hypot(x - ox, y - oy)).toBeGreaterThan(48);
		});
	});
	it("puts the older layer below the younger one", () => {
		const top = [6, 5, 4, 3, 2].map((lb) => AREAS[lb].from);
		expect(top).toEqual([...top].sort((a, b) => a - b));
	});
	it("lists every lesson once and opens one layer", () => {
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
		expect(first).toContain("Ich bin Frida");
		expect(first).toContain("ich bin Levent");
		expect(first).toContain("Los geht’s");
		const later = page([LESSONS[0].id], { next: LESSONS[1] });
		expect(later).not.toContain("Ich bin Frida");
		expect(later).toContain("Weiter");
	});
	it("brings one find to the museum for every finished lesson", () => {
		expect(count(page([]), 'class="exhibit"')).toBe(0);
		const html = page(LESSONS.map((l) => l.id), { next: undefined });
		expect(count(html, 'class="exhibit"')).toBe(LESSONS.length);
		expect(html).not.toMatch(/NaN|undefined/);
		expect(html).toContain("Dein Museum ist voll!");
	});
	it("shows the new find on arrival and says when a layer is complete", () => {
		const own = LESSONS.filter((l) => l.lb === 1);
		const one = page([own[0].id], { arrival: own[0], next: own[1] });
		expect(one).toContain(`Neuer Fund: ${FINDS[own[0].id]}!`);
		const last = own[own.length - 1];
		expect(page(own.map((l) => l.id), { arrival: last })).toContain("alles gefunden!");
	});
	it("gives every lesson an own find with a drawing and a short line", () => {
		expect(new Set(Object.values(FINDS)).size).toBe(LESSONS.length);
		expect(new Set(Object.values(ICONS)).size).toBe(LESSONS.length);
		expect(Object.keys(ICONS)).toEqual(LESSONS.map((l) => l.id));
		for (const studio of STUDIO) {
			const html = exhibit(lessonOf(studio.id), studio);
			expect(html).toContain(FINDS[studio.id]);
			expect(html).toMatch(/<svg[^>]*role="img"/);
			expect(html).not.toMatch(/NaN|undefined/);
			expect(studio.note.split(/\s+/).length, studio.id).toBeLessThanOrEqual(12);
			expect(studio.topic.split(/\s+/).length, studio.id).toBeLessThanOrEqual(9);
		}
	});
});
