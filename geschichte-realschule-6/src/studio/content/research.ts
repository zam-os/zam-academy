// Lernbereich 1: how we find out about the past.
import { centuries, comic, diagram, discovery, film, gear, historyMap, origins, storyboard, textbook, timeline, trench } from "../scenes/research";
import type { Control, StudioLesson } from "../types";
import { c, choice, mark, order, place, spot, talk, tap, tune, type } from "./make";

const sources: StudioLesson = {
	id: "g6-quellen",
	picture: origins,
	explore: {
		kind: "choose",
		options: [
			{ text: "Goldmünze", say: "Geprägt *zur Zeit* des Augustus. Die Münze ist eine *Quelle*." },
			{ text: "Bericht Caesars", say: "Caesar schrieb selbst über seinen Krieg. Auch das ist eine *Quelle*, und sie zeigt *seine Sicht*." },
			{ text: "Schulbuch", say: "Geschrieben *heute*, viele Jahrhunderte später. Das Schulbuch ist eine *Darstellung*." },
			{ text: "Bild vom Wachturm", say: "Gezeichnet *heute*, nach Funden. Es ist eine *Darstellung*." },
		],
	},
	finalLook: "1",
	hook: "Vier Dinge erzählen von den Römern. Wann wurden sie gemacht? Tipp sie an und schau durch das *Zeitfenster*!",
	found: "Aus der Zeit selbst: eine *Quelle*. Später darüber gemacht: eine *Darstellung*.",
	pieces: [
		{
			title: "Drei Arten von Quellen",
			text: "Eine *Quelle* stammt aus der Zeit, die du untersuchst. Eine *Darstellung* erzählt erst später davon, zum Beispiel dein Schulbuch, ein Sachbuch oder eine Doku.",
			look: "1",
			chips: [[c("law", "Textquelle", "Brief, Gesetz"), c("sun", "Bildquelle", "Wandmalerei"), c("earth", "Sachquelle", "Steinaxt, Münze")]],
		},
		{
			title: "Vier Fragen an jede Quelle",
			text: "Am Anfang steht deine Frage, etwa: *Wie lebten Kinder in Rom?* Dann suchst du Quellen und fragst sie aus.",
			look: "2",
			chips: [[c("people", "Wer hat sie gemacht?"), c("water", "Wann?")], [c("land", "Für wen?"), c("fire", "Warum?")]],
		},
		{
			title: "Jede Quelle hat eine Sicht",
			text: "Caesar lobt sich als klugen, gerechten Feldherrn. Von den besiegten *Galliern* gibt es keinen eigenen Bericht. Frage deshalb: Wer urteilt hier, und was hat er davon?",
			look: "2",
		},
	],
	rounds: [
		place(
			"boxes",
			"Quelle oder Darstellung?",
			"Wann ist das Material entstanden? Leg die Karten in die richtige Kiste.",
			[["q", "Quelle", "earth"], ["d", "Darstellung", "water"]],
			[
				["Steinaxt aus einem Dorf der Jungsteinzeit", "q", "Die Axt wurde damals hergestellt und benutzt."],
				["Caesars eigener Bericht über seinen Krieg", "q", "Caesar war selbst dabei. Er schrieb damals."],
				["Wandmalerei aus Pompeji", "q", "Sie wurde in der Römerzeit gemalt."],
				["Museumsbild: So sah ein Kastell aus", "d", "Das Bild wurde heute nach Funden gezeichnet."],
				["der Text in deinem Geschichtsbuch", "d", "Heutige Fachleute haben ihn geschrieben."],
			],
			"Die Entstehungszeit entscheidet!",
		),
		mark(
			"notes",
			"Frag die Quelle aus",
			"Ein Vater ließ für seine tote Tochter eine *Grabinschrift* meißeln. Welche vier Fragen helfen dir weiter?",
			[
				["Wer ließ sie machen?", "Der Vater. Das verrät viel über den Ton.", true],
				["Wann entstand sie?", "So weißt du, welche Zeit sie zeigt.", true],
				["Für wen war sie gedacht?", "Alle, die am Grab vorbeikamen, sollten sie lesen.", true],
				["Warum entstand sie?", "Der Vater wollte an sein Kind erinnern.", true],
				["Ist sie schöner als mein Heft?", "Das sagt nichts über die Vergangenheit."],
				["Gefällt sie mir?", "Dein Geschmack verrät nichts über das alte Rom."],
			],
			"Mit diesen vier Fragen knackst du jede Quelle!",
		),
		talk(
			"Caesar will gelobt werden",
			"Das Gespräch ist erfunden. Was antwortest du Caesar?",
			"caesar",
			"frida",
			[
				["Lies nur meinen Bericht! Ich war immer gerecht.", [["Du hast ihn selbst geschrieben. Da lobt man sich leicht.", "", true], ["Dann muss es ja stimmen.", "Caesar hatte einen Grund, sich gut darzustellen."], ["Bücher lügen nie.", "Auch ein Buch zeigt nur die Sicht seines Verfassers."]]],
				["Und wer sagt etwas anderes?", [["Die Gallier. Aber von ihnen gibt es keinen eigenen Bericht.", "", true], ["Niemand, also hast du recht.", "Dass jemand fehlt, macht deine Sicht nicht wahr."], ["Mein Schulbuch von heute, das war damals dabei.", "Ein Schulbuch ist erst heute entstanden."]]],
				["Was willst du denn noch?", [["Weitere Quellen, zum Beispiel Funde aus gallischen Dörfern.", "", true], ["Einen zweiten Bericht von dir.", "Auch der käme wieder von Caesar."], ["Gar nichts mehr.", "Mit einer einzigen Sicht kannst du nicht fair urteilen."]]],
			],
			"Hm. Du fragst wie ein Richter!",
			"Du glaubst nicht alles, du prüfst es.",
		),
	],
	tip: "Welches Material gab es schon, als Augustus lebte?",
	practice: [
		choice("c1", "Ein Schulbuchtext erzählt *später* über die Vergangenheit. Wie nennt man so ein Material?", "Darstellung", [["Sachquelle", "Eine Sachquelle ist ein Gegenstand aus der Zeit selbst."], ["Textquelle", "Eine Textquelle wurde in der untersuchten Zeit geschrieben."]], "Eine Darstellung stellt die Vergangenheit im Nachhinein dar.", "Das Wort steckt in: Jemand stellt etwas dar."),
		tap("t1", "Was sind Quellen zum *alten Rom*?", ["Spielpuppe aus einem römischen Grab", "Römerfilm aus dem Kino", "Wandbild aus Pompeji", "Sachbuch über Gladiatoren", "römisches Gesetz auf Bronze"], [0, 2, 4], "Diese drei stammen aus der Römerzeit. Film und Sachbuch entstanden viel später.", "Es sind drei. Welche Dinge gab es schon damals?"),
		choice("c2", "Was für eine Quelle ist ein *Brief* eines römischen Soldaten?", "eine Textquelle", [["eine Bildquelle", "In einem Brief stehen Worte, keine Bilder."], ["eine Darstellung", "Der Soldat schrieb damals selbst."]], "Ein Brief besteht aus Worten: Er ist eine Textquelle.", "Woraus besteht ein Brief vor allem?"),
	],
	bonus: [
		choice("b1", "Deine Frage: Was dachten die Menschen im Jahr 1900 über das alte Rom?\nVor dir liegt ein Schulbuch von 1900 über das alte Rom.\nWas ist das Buch für deine Frage?", "eine Quelle, denn es stammt aus dem Jahr 1900", [["eine Darstellung, denn Schulbücher sind nie Quellen", "Es kommt darauf an, welche Zeit du untersuchst."], ["eine Quelle, denn es zeigt genau, wie Rom war", "Über Rom selbst erzählt das Buch nur im Nachhinein."], ["unbrauchbar, weil es so alt ist", "Gerade das Alter macht es hier wertvoll."]], "Für das alte Rom wäre das Buch eine Darstellung. Du fragst aber nach dem Jahr 1900: Aus dieser Zeit stammt es selbst.", "Welche Zeit untersuchst du mit dieser Frage?"),
		tap("b2", "Augustus ließ Münzen prägen. Darauf ist er jung und trägt einen Siegerkranz, auch als er schon alt war.\nWas verrät dir die Münze *sicher*?", ["wie Augustus gesehen werden wollte", "wie er im Alter wirklich aussah", "dass er sich als Sieger zeigte", "dass alle Römer ihn liebten"], [0, 2], "Die Münze zeigt, was Augustus zeigen wollte. Über sein wahres Gesicht oder die Gefühle der Leute sagt sie nichts Sicheres.", "Wer hat entschieden, was auf der Münze zu sehen ist?"),
	],
	jobs: ["Warum darfst du Caesars Bericht nicht einfach glauben?", "Wie spielten Kinder in Rom? Finde Quelle und Darstellung."],
	starts: ["Caesar hat den Bericht …", "Er wollte in Rom …", "Es fehlt die Sicht der …"],
	topic: "Quelle oder Darstellung?",
	note: "Geprägt zur Zeit des Augustus: eine echte Quelle!",
};

const CENTURY: Control = { id: "c", label: "Jahrhundert", stops: ["1.", "2.", "3.", "4.", "5.", "6.", "7.", "8."] };
const SIDE: Control = { id: "v", label: "vor oder nach Christus", stops: ["v. Chr.", "n. Chr."] };
const time: StudioLesson = {
	id: "g6-zeitleiste",
	picture: timeline,
	explore: {
		kind: "slide",
		from: "früher",
		to: "heute",
		label: "Zeitpunkt auf dem Zeitstrahl",
		stops: [
			"Der Mann aus dem Eis, *Ötzi*, lebt um *3300 v. Chr.* in den Alpen.",
			"In *Ägypten* entsteht um *3000 v. Chr.* ein großes Reich.",
			"Nach der Sage wird *753 v. Chr.* die Stadt *Rom* gegründet.",
			"*Athen* blüht um *450 v. Chr.*",
			"*Augustus* wird *27 v. Chr.* der erste römische Kaiser.",
			"*Karl der Große* wird *800 n. Chr.* zum Kaiser gekrönt.",
			"Du lernst Geschichte. *Heute!*",
		],
		goal: 5,
	},
	finalLook: "5",
	hook: "Schieb den Regler von Ötzi bis zu Karl dem Großen. Wohin zeigt der Pfeil?",
	found: "Vor Christi Geburt zählt man *rückwärts*, danach *vorwärts*.",
	pieces: [
		{
			title: "Zwei Richtungen",
			text: "Wir zählen ab *Christi Geburt*. Davor zählt man rückwärts: 3000 v. Chr. ist *länger her* als 753 v. Chr. Danach wachsen die Zahlen bis heute.",
			look: "geburt",
		},
		{
			title: "Ein Jahr 0 gibt es nicht",
			text: "Auf *1 v. Chr.* folgt direkt *1 n. Chr.* Von 753 v. Chr. bis 14 n. Chr. vergehen deshalb 753 + 14 − 1 = *766 Jahre*.",
			chips: [[c("water", "2 v. Chr."), c("water", "1 v. Chr."), c("sun", "1 n. Chr."), c("sun", "2 n. Chr.")]],
			look: "4",
		},
		{
			title: "Jahrhunderte finden",
			text: "Teile durch 100 und runde *auf*: 753 : 100 = 7,53, also *8. Jahrhundert* v. Chr. Glatte Hunderter bleiben: 500 v. Chr. gehört zum *5. Jahrhundert*.",
			picture: centuries,
			look: "v0 c7",
		},
	],
	rounds: [
		place(
			"steps",
			"Die Reise durch die Zeit",
			"Ordne die Ereignisse. Das älteste kommt zuerst.",
			[["s1", "zuerst", "earth"], ["s2", "dann", "sun"], ["s3", "danach", "fire"], ["s4", "später", "water"], ["s5", "zuletzt", "law"]],
			[
				["um 3300 v. Chr.: Ötzi stirbt in den Alpen.", "s1", "Die größte Zahl vor „v. Chr.“ ist am längsten her."],
				["um 3000 v. Chr.: Ägypten wird Hochkultur.", "s2", "Das liegt etwa 300 Jahre nach Ötzi."],
				["753 v. Chr.: Rom wird der Sage nach gegründet.", "s3", "753 ist kleiner als 3000, also später."],
				["27 v. Chr.: Augustus wird Kaiser.", "s4", "Das ist kurz vor Christi Geburt."],
				["800 n. Chr.: Karl der Große wird Kaiser.", "s5", "Als Einziges liegt es nach Christi Geburt."],
			],
			"Über 4000 Jahre richtig sortiert!",
		),
		tune(
			"Die Jahrhundert-Kiste",
			"Öffne das Fach, in das die Jahreszahl gehört.",
			[CENTURY, SIDE],
			[2, 1],
			([n, side]) =>
				side
					? `Das *${n + 1}. Jahrhundert n. Chr.* reicht von ${n * 100 + 1} bis ${(n + 1) * 100}.`
					: `Das *${n + 1}. Jahrhundert v. Chr.* reicht von ${(n + 1) * 100} bis ${n * 100 + 1}.`,
			[
				["Wohin gehört das Jahr *753 v. Chr.*?", ([n, side]) => n === 7 && side === 0, "753 : 100 = 7,53. Runde auf und achte auf v. Chr."],
				["Augustus starb *14 n. Chr.* Welches Fach?", ([n, side]) => n === 0 && side === 1, "Die ersten hundert Jahre nach Christus sind das 1. Jahrhundert."],
				["Und das Jahr *500 v. Chr.*?", ([n, side]) => n === 4 && side === 0, "500 : 100 = 5, genau. Hier wird nicht aufgerundet."],
			],
			"Jede Zahl liegt im richtigen Fach!",
			{ picture: centuries, look: ([n, side]) => `v${side} c${n}` },
		),
		mark(
			"text",
			"Finde die Rechenfehler",
			"Ein Mitschüler hat einen Zettel geschrieben. Welche drei Sätze sind *falsch*?",
			[
				["Auf 1 v. Chr. folgt 1 n. Chr.", "Das stimmt: Ein Jahr 0 gibt es nicht."],
				["200 v. Chr. ist länger her als 700 v. Chr.", "Falsch! Vor Christus ist die größere Zahl länger her.", true],
				["Ein Jahrhundert hat hundert Jahre.", "Das stimmt genau."],
				["Das Jahr 0 war Christi Geburt.", "Falsch! In unserer Zählung gibt es kein Jahr 0.", true],
				["Das Jahr 750 n. Chr. liegt im 7. Jahrhundert.", "Falsch! 7,5 wird aufgerundet: 8. Jahrhundert.", true],
				["800 n. Chr. liegt nach Christi Geburt.", "Das stimmt: n. Chr. heißt nach Christus."],
			],
			"Fehler gefunden, Zeitstrahl gerettet!",
		),
	],
	tip: "Teile durch 100 und runde auf.",
	practice: [
		choice("c1", "Welches Jahr folgt direkt auf *1 v. Chr.*?", "das Jahr 1 n. Chr.", [["das Jahr 0", "Ein Jahr 0 gibt es in unserer Zählung nicht."], ["das Jahr 2 v. Chr.", "Vor Christus zählt man rückwärts. 2 v. Chr. war früher."]], "Ohne Jahr 0 folgt auf 1 v. Chr. sofort 1 n. Chr.", "Eine bestimmte Zahl fehlt in unserer Zählung."),
		order("o1", "Ordne von *früher* nach *später*.", ["3000 v. Chr.", "753 v. Chr.", "14 n. Chr.", "800 n. Chr."], "Vor Christus werden die Zahlen kleiner, nach Christus größer.", "Fang mit der größten Zahl vor „v. Chr.“ an."),
		type("t1", "In welchem Jahrhundert n. Chr. liegt das Jahr *476 n. Chr.*? Tipp die Zahl ein.", ["5", "5.", "fünftes", "im 5.", "5. Jahrhundert", "im 5. Jahrhundert"], "476 : 100 = 4,76. Aufgerundet ist das das 5. Jahrhundert.", "Teile 476 durch 100 und runde auf."),
	],
	bonus: [
		type("b1", "Augustus wurde 63 v. Chr. geboren.\nEr starb 14 n. Chr.\nWie viele Jahre liegen dazwischen?", ["76", "76 Jahre"], "63 + 14 − 1 = 76. Ein Jahr fällt weg, weil es kein Jahr 0 gibt.", "Zähle beide Seiten zusammen. Welches Jahr gibt es nicht?"),
		choice("b2", "Auf einer Zeitleiste ist 1 cm so lang wie 200 Jahre.\nWie viele Zentimeter liegen etwa zwischen 3000 v. Chr. und 800 n. Chr.?", "19 cm", [["11 cm", "Du hast 800 abgezogen. Liegen beide Jahre auf derselben Seite von Christi Geburt?"], ["38 cm", "Das wäre richtig, wenn 1 cm nur 100 Jahre zeigte."], ["15 cm", "So weit ist es nur bis Christi Geburt. Danach geht es noch weiter."]], "Zusammen sind es rund 3000 + 800 = 3800 Jahre. 3800 : 200 = 19.", "Wie viele Jahre sind es vor Christus, wie viele danach?"),
	],
	jobs: ["Ordne drei Jahreszahlen und erkläre, wie du vorgehst.", "Prüfe die Rechnung: 500 v. Chr. bis 500 n. Chr. = 1000 Jahre?"],
	starts: ["Die Reihenfolge ist …", "Vor Christi Geburt zählt man …", "Alle Jahre mit n. Chr. …"],
	topic: "Vor und nach Christi Geburt",
	note: "Karl der Große: 800 Jahre nach Christi Geburt.",
};

const maps: StudioLesson = {
	id: "g6-karten",
	picture: historyMap,
	explore: {
		kind: "finds",
		spots: [
			{ id: "titel", x: 400, y: 32, r: 30, w: 390, label: "Zeile ganz oben auf der Karte", ask: "Ganz oben:", answer: "der *Titel*. Er nennt *Thema* und *Zeit*." },
			{ id: "legende", x: 147, y: 325, r: 66, w: 138, label: "Kasten unten links mit Zeichen", ask: "Kasten mit Zeichen:", answer: "die *Legende*. Sie erklärt, was Farben, Linien und Punkte bedeuten." },
			{ id: "mass", x: 698, y: 358, r: 42, w: 104, label: "Leiste unten rechts mit einer Kilometerzahl", ask: "Leiste mit Kilometern:", answer: "der *Maßstab*. Damit schätzt du *Entfernungen*." },
			{ id: "weg", x: 520, y: 186, r: 52, w: 200, label: "rote Linie quer über die Karte", ask: "Rote Linie:", answer: "der *Weg des Heeres*, von Makedonien bis an den Indus und zurück." },
		],
	},
	finalLook: "0 weg",
	hook: "Eine Karte verrät viel, wenn du ihre Teile kennst. Tipp die *vier Bausteine* an!",
	found: "Erst Titel, Legende und Maßstab lesen, dann den *Inhalt*. So sprichst du sicher über eine Karte.",
	pieces: [
		{
			title: "Eine Karte wurde heute gezeichnet",
			text: "Eine *Geschichtskarte* zeigt einen Raum zu einer bestimmten *Zeit*. Fachleute haben sie heute gezeichnet. Also ist sie eine *Darstellung*, keine Quelle.",
			look: "0 titel",
		},
		{
			title: "Fünf Fragen, dann die Aussage",
			text: "Lies zuerst alle fünf Bausteine. Danach sagst du in *einem Satz*, was die Karte zeigt: Alexander zog in elf Jahren von Griechenland bis nach Indien.",
			look: "0 weg",
			chips: [[c("sun", "Thema?"), c("water", "Zeit?"), c("land", "Raum?")], [c("fire", "Legende?"), c("law", "Maßstab?"), c("plain", "→"), c("people", "Aussage")]],
		},
		{
			title: "Schaubilder lesen",
			text: "Ein *Schaubild* zeigt mit Kästen und Pfeilen, wie etwas zusammenhängt. Achte auf die Wörter an den Pfeilen. Ausnahmen lässt es weg, denn es *vereinfacht*.",
			picture: diagram,
		},
	],
	rounds: [
		place(
			"boxes",
			"Welcher Baustein ist das?",
			"Lies die Karte. Wo steht das?",
			[["t", "Titel", "sun"], ["l", "Legende", "fire"], ["m", "Maßstab", "law"], ["a", "Aussage", "people"]],
			[
				["Der Zug Alexanders, 334 bis 323 v. Chr.", "t", "Hier stehen Thema und Zeit."],
				["Rote Linie: Weg des Heeres", "l", "Hier wird ein Zeichen erklärt."],
				["Punkt: von Alexander gegründete Stadt", "l", "Auch Punkte sind Zeichen."],
				["So lang sind 2000 km auf der Karte.", "m", "Hier geht es um Entfernungen."],
				["Alexander kam bis an den Indus.", "a", "Das hast du selbst aus der Karte herausgelesen."],
			],
			"Du findest dich auf jeder Karte zurecht!",
			historyMap,
			"0 name",
		),
		spot(
			"Lies das Schaubild",
			"Tipp in das Schaubild.",
			"0",
			[["pharao", 260, 62, "oberer Kasten", 40, 122], ["beamte", 260, 200, "mittlerer Kasten", 40, 122], ["bauern", 260, 338, "unterer Kasten", 40, 122], ["ernennt", 552, 130, "Wort am oberen Pfeil", 34, 96], ["kontrolliert", 552, 268, "Wort am unteren Pfeil", 34, 130]],
			[
				["Wer steht *ganz oben* und hat die meiste Macht?", "pharao", "Lies von oben nach unten."],
				["Was macht der Pharao mit den Beamten?", "ernennt", "Such das Wort am Pfeil zwischen Pharao und Beamten."],
				["Wer kontrolliert die Bauern?", "beamte", "Von welchem Kasten geht der untere Pfeil aus?"],
			],
			"Kästen und Pfeile gelesen!",
			diagram,
		),
		talk(
			"War Rom immer so groß?",
			"Levent hat im Atlas eine Karte vom Römischen Reich im Jahr *117 n. Chr.* gefunden.",
			"pupil",
			"levent",
			[
				["So groß war Rom also immer!", [["Nein. Die Karte zeigt nur das Jahr 117 n. Chr.", "", true], ["Ja, das sieht man doch.", "Schau auf den Titel: Welches Jahr steht dort?"], ["Nein, Karten sind immer falsch.", "Die Karte stimmt, aber nur für eine bestimmte Zeit."]]],
				["Und woher weiß ich, wie es vorher war?", [["Du brauchst Karten aus mehreren Zeiten.", "", true], ["Du schaust auf den Maßstab.", "Der Maßstab hilft bei Entfernungen, nicht bei der Zeit."], ["Das kann man nicht wissen.", "Doch: Es gibt Karten für viele Zeitpunkte."]]],
				["Was heißt denn das Rot?", [["Das steht in der Legende.", "", true], ["Rot heißt immer Krieg.", "Farben bedeuten auf jeder Karte etwas anderes."], ["Das ist nur Verzierung.", "Auf einer Karte hat jede Farbe eine Bedeutung."]]],
			],
			"Stimmt, dann hole ich noch zwei Karten.",
			"Titel, Legende und Zeit: alles im Blick!",
		),
	],
	tip: "Welcher Teil der Karte erklärt Zeichen?",
	practice: [
		type("t1", "Welche Angabe brauchst du, um *Entfernungen* zu schätzen?", ["Maßstab", "der Maßstab", "den Maßstab", "Massstab", "der Massstab", "den Massstab"], "Der Maßstab zeigt, wie viele Kilometer ein Stück der Karte lang ist.", "Das Wort besteht aus Maß und Stab."),
		tap("t2", "Was gehört zu *jeder* guten Geschichtskarte?", ["Titel mit Zeitangabe", "Legende", "Foto des Zeichners", "Maßstab", "Preis"], [0, 1, 3], "Titel, Legende und Maßstab brauchst du, um die Karte zu verstehen.", "Drei Bausteine helfen dir beim Lesen."),
		choice("c1", "Ist eine Geschichtskarte zum *Alexanderzug* eine Quelle?", "Nein, sie wurde erst heute gezeichnet.", [["Ja, denn sie zeigt eine alte Zeit.", "Auch ein Film zeigt alte Zeiten. Wann entstand die Karte?"], ["Ja, denn Alexander hat sie für seinen Zug bestellt.", "So genaue Karten gab es damals nicht."]], "Geschichtskarten sind Darstellungen von heute.", "Wann wurde sie gemacht?"),
	],
	bonus: [
		type("b1", "Auf einer Karte steht: 1 cm entspricht 300 km.\nVon Babylon bis zum Indus misst du 8 cm.\nWie viele Kilometer sind das?", ["2400", "2400 km", "2 400", "2.400", "2400 Kilometer"], "8 · 300 km = 2400 km. Das ist die Luftlinie, der Weg des Heeres war viel länger.", "Für jeden Zentimeter rechnest du 300 km."),
		choice("b2", "Karte A: Römisches Reich, 117 n. Chr.\nKarte B: Römisches Reich, 400 n. Chr.\nAuf Karte B fehlt ein Gebiet nördlich der Donau.\nWelche Aussage kannst du *sicher* machen?", "Um 400 gehörte das Gebiet nicht mehr zum Reich.", [["Im Jahr 118 ging das Gebiet verloren.", "Zwischen den Karten liegen fast 300 Jahre. Das genaue Jahr zeigen sie nicht."], ["Ein Volk hat das Gebiet erobert.", "Warum es fehlt, zeigen die Karten nicht."], ["Das Reich wurde seit 117 von Jahr zu Jahr immer kleiner.", "Was dazwischen geschah, weißt du nicht."]], "Zwei Karten sind wie zwei Fotos. Du siehst einen Unterschied, aber nicht, wann und warum er entstand.", "Was siehst du wirklich, und was denkst du dir dazu?"),
	],
	jobs: ["Welche vier Fragen stellst du jeder Geschichtskarte?", "„So groß war Rom immer.“ Was entgegnest du?"],
	starts: ["Zuerst frage ich …", "In der Legende steht …", "Das ist wichtig, weil …"],
	topic: "Titel, Legende, Maßstab",
	note: "Von Makedonien bis an den Indus und zurück.",
};

const digging: StudioLesson = {
	id: "g6-archaeologie",
	picture: discovery,
	explore: {
		kind: "beats",
		calls: ["Fundort sichern", "Im Labor untersuchen", "Was folgt daraus?"],
		captions: [
			"*1991* sehen Wanderer in den Ötztaler Alpen einen Toten im Eis. Was tun?",
			"Nichts verschieben! Erst *messen, fotografieren, aufschreiben*. Das ist der *Befund*.",
			"Das Röntgenbild zeigt eine *Pfeilspitze* in der linken Schulter.",
			"Ötzi wurde vermutlich getötet. Sein *Kupferbeil* war wertvoll: Vielleicht war er *angesehen*.",
		],
	},
	finalLook: "3",
	hook: "Ein Toter im Eis, rund *5300 Jahre* alt! Begleite die Forschenden Schritt für Schritt.",
	found: "Erst *sichern*, dann *untersuchen*, dann *deuten*. Nie umgekehrt!",
	pieces: [
		{
			title: "Der Befund zählt",
			text: "Archäologen schreiben genau auf, *was wo lag*. Die Erdschicht verrät das Alter: Meist liegt *tiefer*, was *älter* ist. Wer etwas verschiebt, zerstört Wissen.",
			picture: trench,
		},
		{
			title: "Was wir über Ötzi wissen",
			text: "Er lebte um *3300 v. Chr.*, in der späten Jungsteinzeit. Das Alter zeigte die *Radiokarbonmethode*. In seinem Magen lagen Steinbockfleisch und Getreide.",
			picture: gear,
			look: "0 beil pfeil schuh korn bogen",
		},
		{
			title: "Befund, Deutung, offene Frage",
			text: "Der Pfeil in der Schulter ist *sicher*. Dass Ötzi getötet wurde, ist gut *begründet*. Wer schoss, bleibt *offen*.",
			look: "2",
			chips: [[c("earth", "Pfeilspitze", "Befund"), c("plain", "→"), c("people", "wohl getötet", "Deutung"), c("plain", "→"), c("fire", "Wer war es?", "offen")]],
		},
	],
	rounds: [
		place(
			"boxes",
			"Wie sicher ist das?",
			"Gefunden, daraus geschlossen oder unbekannt?",
			[["b", "Befund", "earth"], ["d", "Deutung", "people"], ["o", "offene Frage", "fire"]],
			[
				["Im Magen lag Steinbockfleisch.", "b", "Das hat das Labor nachgewiesen."],
				["Sein Beil hat eine Klinge aus Kupfer.", "b", "Das Beil wurde gefunden und untersucht."],
				["Er war wohl ein angesehener Mann.", "d", "Das schließen Forschende aus dem wertvollen Beil."],
				["Er kam wohl aus einer Gegend mit Ackerbau.", "d", "Das schließt man aus dem Getreide im Magen."],
				["Wer hat den Pfeil abgeschossen?", "o", "Dafür gibt es bis heute keinen Beleg."],
			],
			"Sauber getrennt wie im Labor!",
		),
		spot(
			"Was verrät welcher Fund?",
			"Tipp auf den passenden Fund.",
			"0",
			[["beil", 152, 178, "Beil mit rötlicher Klinge", 86, 80], ["pfeil", 300, 204, "spitzer Stein an einem Stab", 58], ["schuh", 456, 206, "Schuh mit Halmen", 62, 74], ["korn", 606, 214, "kleine gelbe Körner", 54], ["bogen", 718, 204, "langer gebogener Stab mit Sehne", 90, 40]],
			[
				["Ötzi hielt seine Füße mit *Heu* warm.", "schuh", "Such die Halme."],
				["Dieses Metall war damals *selten und wertvoll*.", "beil", "Kupfer glänzt rötlich."],
				["Er kannte Menschen, die *Felder* bestellten.", "korn", "Was wächst auf einem Feld?"],
			],
			"Funde erzählen, wenn man sie fragt!",
			gear,
		),
		talk(
			"Der Bauer und die Scherben",
			"Ein Bauer hat beim Pflügen alte Scherben gefunden.",
			"worker",
			"frida",
			[
				["Schau, die habe ich gleich mitgenommen!", [["Oh nein, jetzt weiß niemand mehr, wie sie lagen.", "", true], ["Super, dann sind sie sicher.", "Die Lage im Boden ist jetzt für immer verloren."], ["Wasch sie und verkauf sie.", "Damit ginge noch mehr Wissen verloren."]]],
				["Ist doch egal, wo eine Scherbe liegt!", [["Nein. Schicht und Nachbarfunde verraten ihr Alter.", "", true], ["Stimmt, Scherbe ist Scherbe.", "Ohne Fundort sagt eine Scherbe nur sehr wenig."], ["Hauptsache, sie ist hübsch.", "Es geht um Wissen, nicht um Schönheit."]]],
				["Was soll ich nächstes Mal tun?", [["Liegen lassen und das Denkmalamt anrufen.", "", true], ["Tiefer pflügen.", "Dann zerbricht noch mehr."], ["Alles wieder zudecken und schweigen.", "Dann erfährt niemand von dem Fund."]]],
			],
			"Gut, das mache ich!",
			"Ein Fund ohne Fundort ist fast stumm.",
		),
	],
	tip: "Was ist sicher zu sehen, und was denkt man sich nur dazu?",
	practice: [
		choice("c1", "Wann lebte *Ötzi*?", "um 3300 v. Chr.", [["um 330 v. Chr.", "Da lebte Alexander der Große, viel später."], ["um 33 000 v. Chr.", "So alt ist er nicht: Er lebte am Ende der Jungsteinzeit."]], "Er ist rund 5300 Jahre alt: etwa 3300 Jahre vor Christus und 2000 danach.", "Er ist heute rund 5300 Jahre alt. Zieh 2000 Jahre ab."),
		order("o1", "Bring die Arbeit der *Archäologen* in die richtige Reihenfolge.", ["vorsichtig freilegen", "messen und fotografieren", "im Labor untersuchen", "deuten und ausstellen"], "Erst wenn alles aufgeschrieben ist, darf der Fund bewegt werden.", "Was muss geschehen, bevor ein Fund ins Labor kommt?"),
		tap("t1", "Was ist ein *Befund*, also sicher festgestellt?", ["Pfeilspitze in der Schulter", "Ötzi war mutig.", "Kupferbeil neben ihm", "Er hatte Streit im Dorf.", "Heu in den Schuhen"], [0, 2, 4], "Befunde kann man sehen, messen oder im Labor nachweisen.", "Drei davon kann man anfassen oder sehen."),
	],
	bonus: [
		choice("b1", "In einer Grube liegen übereinander:\noben: eine Münze von 1950\nMitte: römische Scherben\nunten: ein geschliffenes Steinbeil\nEin Maulwurfsgang führt von oben nach unten. Ganz unten liegt darin ein Plastikknopf.\nWas schließt du?", "Der Knopf ist jung und nach unten gerutscht.", [["Schon in der Steinzeit gab es Plastik.", "Plastik ist eine Erfindung aus neuerer Zeit."], ["Die Römer haben das Steinbeil gebaut und hier verloren.", "Das Beil liegt tiefer, also in einer älteren Schicht."], ["Alle Funde sind gleich alt.", "Dann lägen sie nicht in verschiedenen Schichten."]], "Meist gilt: tiefer ist älter. Aber Tiere, Wurzeln oder Bauarbeiten bringen die Schichten durcheinander. Deshalb zeichnen Archäologen auch jeden Gang auf.", "Wozu wird der Maulwurfsgang wohl erwähnt?"),
		choice("b2", "Befund: Der Pfeil traf Ötzi von hinten in die Schulter.\nBefund: Sein wertvolles Kupferbeil lag noch neben ihm.\nWelche Deutung wird durch *beide* Befunde zusammen unwahrscheinlich?", "Es war ein Raubüberfall.", [["Er wurde aus der Ferne getroffen.", "Das passt gut zu einem Pfeil."], ["Er kannte den Täter.", "Darüber sagen die Befunde nichts."], ["Es war ein Unfall mit dem Beil.", "Von einer Wunde durch das Beil ist nicht die Rede."]], "Ein Räuber hätte das wertvolle Beil wohl mitgenommen. Sicher ist das nicht, aber die Deutung „Raub“ passt schlecht.", "Was hätte ein Räuber mit dem Beil gemacht?"),
	],
	jobs: ["Erkläre am Kupferbeil: Was ist Befund, was Deutung?", "Warum sollte der Bauer die Scherben liegen lassen?"],
	starts: ["Der Befund ist …", "Daraus schließt man …", "Unsicher bleibt …"],
	topic: "Der Mann aus dem Eis",
	note: "Ötzi mit Kupferbeil und Bogen, um 3300 v. Chr.",
};

const reading: StudioLesson = {
	id: "g6-informieren",
	picture: textbook,
	explore: {
		kind: "choose",
		options: [
			{ text: "Inhaltsverzeichnis", say: "Ganz vorn: Es zeigt alle *Kapitel* mit Seitenzahl. Gut für den Überblick.", at: [110, 176, 100, 88] },
			{ text: "Autorentext", say: "Er erklärt das Thema. Geschrieben haben ihn *heutige Fachleute*: eine Darstellung.", at: [303, 176, 100, 88] },
			{ text: "Material", say: "Bilder, Karten und Quellentexte. Sie sind nummeriert: *M1, M2* und so weiter.", at: [496, 176, 100, 88] },
			{ text: "Register", say: "Ganz hinten: *Stichwörter* von A bis Z mit allen Seiten. So findest du „Pharao“ am schnellsten!", at: [689, 176, 100, 88] },
		],
	},
	finalLook: "4",
	hook: "Du suchst schnell das Wort *Pharao*. Welcher Teil des Buches hilft dir? Probier alle vier!",
	found: "Für ein einzelnes Stichwort ist das *Register* am schnellsten.",
	pieces: [
		{
			title: "In vier Schritten zur Antwort",
			text: "Du fragst: *Wie wurden die Pyramiden gebaut?* So findest du die Antwort im Schulbuch.",
			look: "4",
			chips: [[c("law", "Register", "Stichwort suchen"), c("plain", "→"), c("water", "Autorentext", "lesen")], [c("plain", "→"), c("sun", "Material", "auswerten"), c("plain", "→"), c("people", "Lexikon", "Wörter klären")]],
		},
		{
			title: "Wer steckt dahinter?",
			text: "Bei Sachbuch, Doku oder Video fragst du: *Wer* hat es gemacht? *Woher* stammt das Wissen? Einem Museum traust du mehr als einem Video ohne Absender.",
			look: "2",
		},
		{
			title: "Spielfilme erfinden viel",
			text: "Ein *Spielfilm* will unterhalten. Kleidung und Werkzeug passen oft zu Funden. *Namen, Gespräche und Streit* sind aber erfunden. Auch Comics mischen beides.",
			picture: film,
			look: "0 schlitten baeck streit klatsch",
		},
	],
	rounds: [
		spot(
			"Am Filmset",
			"Ein Film über den Pyramidenbau. Tipp ins Bild!",
			"0",
			[["schlitten", 306, 296, "Steinblock auf einem Holzschlitten", 56, 92], ["baeck", 736, 236, "Gebäude mit Ofen", 58, 54], ["streit", 128, 200, "Mann, der ruft und den Arm hebt", 56, 60], ["klatsch", 640, 318, "König mit gestreiftem Kopftuch", 66, 44]],
			[
				["Auf alten Bildern sieht man, wie Lasten so gezogen wurden.", "schlitten", "Wie bewegt man einen schweren Steinblock?"],
				["Bei Gizeh hat man die Siedlung der Arbeiter ausgegraben, *mit Öfen*.", "baeck", "Wofür braucht man einen Ofen?"],
				["Der Film gibt ihm einen Namen und einen *Streit mit dem Bruder*. Erfunden!", "streit", "Wer schimpft hier gerade?"],
				["Dass er jeden Abend kommt und *klatscht*, ist nirgends belegt.", "klatsch", "Wer trägt ein königliches Kopftuch?"],
			],
			"Du trennst Funde von Filmzauber!",
			film,
		),
		place(
			"rows",
			"Wo schlägst du nach?",
			"Leg zu jeder Suche den Teil des Buches.",
			[["s1", "Auf welchen Seiten steht „Nil“?", "law"], ["s2", "Welche Kapitel hat das Buch?", "land"], ["s3", "Was bedeutet „Maat“?", "people"], ["s4", "Wie sah eine Barke aus?", "sun"]],
			[
				["Register", "s1", "Es listet Stichwörter mit Seitenzahlen auf."],
				["Inhaltsverzeichnis", "s2", "Es steht vorn und zeigt den Aufbau."],
				["Lexikon", "s3", "Es erklärt schwierige Wörter."],
				["Bild M3", "s4", "Das Aussehen zeigt dir ein Material."],
			],
			"So sparst du viel Zeit!",
		),
		mark(
			"notes",
			"Traust du dem Video?",
			"Im Netz heißt es: „Außerirdische bauten die Pyramiden!“ Welche drei Dinge machen dich misstrauisch?",
			[
				["Niemand sagt, wer das Video gemacht hat.", "Ohne Absender kannst du nichts nachprüfen.", true],
				["Es nennt keinen einzigen Fund.", "Behauptungen ohne Beleg sind wertlos.", true],
				["Museen schreiben etwas ganz anderes.", "Der Vergleich mit Fachleuten hilft immer.", true],
				["Das Video ist in Farbe.", "Farbe sagt nichts darüber, ob es stimmt."],
				["Es dauert nur fünf Minuten.", "Auch kurze Videos können gut sein."],
			],
			"Absender, Belege, Vergleich: Fall gelöst!",
		),
	],
	tip: "Welcher Teil listet Stichwörter auf?",
	practice: [
		type("t1", "Welche Seiten im Schulbuch zeigen dir alle *Kapitel* auf einen Blick?", ["Inhaltsverzeichnis", "das Inhaltsverzeichnis", "im Inhaltsverzeichnis", "Inhalt"], "Im Inhaltsverzeichnis steht jedes Kapitel mit seiner Seitenzahl. Gut für den Überblick.", "Du findest sie ganz vorn. Das Wort beginnt mit Inhalt."),
		order("o1", "Wie wurden die Pyramiden gebaut? Ordne deine Suche im *Schulbuch*.", ["Stichwort im Register suchen", "die Seite aufschlagen", "Autorentext lesen", "Materialien anschauen"], "Vom Stichwort zur Seite, vom Überblick zu den Einzelheiten.", "Womit findest du die richtige Seite?"),
		choice("c1", "Welcher Information über Ägypten traust du am *meisten*?", "der Internetseite eines Ägypten-Museums", [["einem Spielfilm mit bekannten Stars", "Spielfilme erfinden Figuren und Gespräche."], ["einem Video mit vielen Klicks, aber ohne Namen", "Ohne Absender weißt du nicht, wer dahintersteckt."]], "Ein Museum nennt seinen Namen und stützt sich auf Funde.", "Wer kann sein Wissen belegen?"),
	],
	bonus: [
		tap("b1", "Aus einem Comic: „Im Jahr 50 v. Chr. verteidigt sich ein kleines gallisches Dorf gegen Caesars Legionen. Ein Trank macht die Bewohner unbesiegbar.“\nWas davon ist *wirklich belegt*?", ["Caesars Krieg in Gallien", "der Zaubertrank", "die römischen Legionen", "das unbesiegbare Dorf"], [0, 2], "Caesar führte wirklich Krieg in Gallien, mit Legionen. Trank und unbesiegbares Dorf sind erfunden.", "Was könntest du in einem Sachbuch wiederfinden?"),
		choice("b2", "Du suchst im Register nach „Pyramide“ und findest:\nPyramide 34, 48–51, 112\nDu willst wissen, wie Pyramiden gebaut wurden.\nWo liest du zuerst?", "auf den Seiten 48 bis 51", [["auf Seite 34, weil sie zuerst genannt wird", "Die Seiten stehen der Reihe nach da, nicht nach Wichtigkeit."], ["auf Seite 112, weil sie die letzte ist", "Eine einzelne Seite erwähnt das Wort oft nur kurz."], ["ganz vorn auf Seite 1", "Dafür hast du ja das Register benutzt."]], "Vier Seiten am Stück bedeuten: Hier geht es ausführlich um das Thema. Auf einzelnen Seiten kommt das Wort oft nur kurz vor.", "Wo geht es wohl am längsten um Pyramiden?"),
	],
	jobs: ["Wie findest du etwas über den Pyramidenbau im Schulbuch?", "Pyramiden von Außerirdischen? Wie prüfst du das Video?"],
	starts: ["Ich schaue im Register …", "Dann lese ich …", "Unbekannte Wörter …"],
	topic: "Schulbuch, Sachbuch und Film",
	note: "Am schnellsten findest du Stichwörter im Register.",
};

const telling: StudioLesson = {
	id: "g6-erzaehlen",
	picture: comic,
	explore: {
		kind: "finds",
		spots: [
			{ id: "rad", x: 196, y: 226, r: 48, w: 66, label: "Ding mit zwei Rädern neben dem Haus", ask: "Zwei Räder:", answer: "ein *Fahrrad*! Das gibt es erst seit etwa 200 Jahren. Weg damit!" },
			{ id: "helm", x: 690, y: 226, r: 48, label: "Kopfbedeckung des großen Mannes", ask: "Auf dem Kopf:", answer: "ein *Eisenhelm*. Eisen verarbeitete man hier erst Jahrtausende später." },
			{ id: "buch", x: 570, y: 332, r: 46, label: "Ding in den Händen des Kindes", ask: "In den Händen:", answer: "ein *Buch*. In Mitteleuropa gab es damals noch keine Schrift." },
			{ id: "mahl", x: 90, y: 330, r: 56, label: "Frau an einem runden Stein", ask: "Am Stein:", answer: "Sie *mahlt Getreide*. Mahlsteine hat man gefunden: *belegt*." },
			{ id: "spiel", x: 334, y: 334, r: 54, label: "zwei Kinder", ask: "Zwei Kinder:", answer: "Sie *spielen*. Das ist erfunden, *passt aber* in die Zeit." },
		],
	},
	finalLook: "0 helm buch rad mahl spiel",
	hook: "Ein Dorf um *5000 v. Chr.* Drei Dinge gehören hier nicht hin. Findest du sie?",
	found: "Etwas in der *falschen Zeit* heißt *Anachronismus*. Erfundenes ist erlaubt, wenn es passt.",
	pieces: [
		{
			title: "Erzählen heißt verbinden",
			text: "Ein *Comic*, ein Dialog oder ein *Rollenspiel* verbindet einzelne Belege zu einer Geschichte. Lücken darfst du füllen, aber es muss zu den Quellen passen.",
			picture: storyboard,
		},
		{
			title: "Woher kennt man die Häuser?",
			text: "Von den *Langhäusern* blieben nur dunkle Flecken im Boden. Dort standen die *Holzpfosten*. Forschende zeichnen daraus ein *Rekonstruktionsbild*.",
			look: "0 rad helm buch",
		},
		{
			title: "So bleibt deine Geschichte ehrlich",
			text: "Sammle erst *Belege*. Erfinde dann passende Namen und Gefühle. Ein *Anachronismus* versetzt etwas in die falsche Zeit: Den streichst du.",
			look: "0",
			chips: [[c("earth", "belegt"), c("land", "erfunden, passt"), c("fire", "Anachronismus")]],
		},
	],
	rounds: [
		place(
			"boxes",
			"Prüfe deine Ideen",
			"Du zeichnest ein Dorf um 5000 v. Chr. Wohin gehört jede Idee?",
			[["b", "durch Funde belegt", "earth"], ["e", "erfunden, passt aber", "land"], ["a", "falsche Zeit", "fire"]],
			[
				["Langhaus aus Holz und Lehm", "b", "Die Pfostenlöcher im Boden beweisen es."],
				["Mahlstein mit Getreideresten", "b", "Solche Steine wurden in Siedlungen gefunden."],
				["Zwei Kinder spielen Fangen.", "e", "Kein Fund zeigt das, aber es ist gut vorstellbar."],
				["Die Bäuerin singt bei der Arbeit.", "e", "Ein Lied hinterlässt keine Spuren. Passen würde es."],
				["Ein Bauer zieht einen Eisenpflug.", "a", "Eisen kam erst Jahrtausende später."],
				["Ein Junge schreibt einen Brief.", "a", "Eine Schrift gab es hier noch nicht."],
			],
			"Dein Bild besteht die Prüfung!",
		),
		mark(
			"text",
			"Rette den Dialog!",
			"Zwei Kinder in einem *Römerkastell* am Limes. Welche drei Stellen sind Anachronismen?",
			[
				["Marcus: „Ein Händler bringt Wein aus Italien.", "Römische Händler brachten wirklich Wein."],
				["Er hat mir schon eine Nachricht geschickt, aufs Handy.“", "Handys gibt es erst seit wenigen Jahrzehnten.", true],
				["Lucia: „Vater hat heute Wache am Limes.", "Wachdienst am Limes ist gut belegt."],
				["Er friert auf dem Turm.", "Das ist erfunden, passt aber gut."],
				["Bringst du ihm Pommes mit Ketchup?“", "Kartoffeln und Tomaten kamen erst viel später nach Europa.", true],
				["Marcus: „Ja, gleich um fünf nach halb zwei.“", "So genau zeigte damals keine Uhr die Zeit an.", true],
			],
			"Jetzt könnte das Gespräch damals stattgefunden haben!",
		),
		talk(
			"Der Steinzeit-Comic",
			"Levent zeichnet Jäger der *Altsteinzeit*. Hilf ihm!",
			"levent",
			"frida",
			[
				["Womit jagen sie denn?", [["Mit Speeren. Die hat man gefunden.", "", true], ["Mit Gewehren.", "Gewehre gibt es erst seit wenigen Hundert Jahren."], ["Mit Eisenschwertern.", "Eisen kannte in der Altsteinzeit niemand."]]],
				["Und wo wohnen sie?", [["In Zelten aus Fell, mit einem Feuer davor.", "", true], ["In einem Langhaus am Feld.", "Feste Häuser und Felder brachte erst die Jungsteinzeit."], ["In einer Burg.", "Burgen kamen erst viel, viel später."]]],
				["Darf ich dem Jungen einen Namen geben?", [["Klar, das ist erfunden, stört aber nicht.", "", true], ["Nein, erfinden ist immer verboten.", "Passende Erfindungen sind erlaubt."], ["Ja, nenn ihn Pharao Kevin.", "Pharaonen gab es in der Altsteinzeit nicht."]]],
			],
			"Danke! Das wird ein guter Comic.",
			"Belege sammeln, passend erfinden: gelungen!",
		),
	],
	tip: "Was gab es in der Jungsteinzeit noch nicht?",
	practice: [
		choice("t1", "Du zeichnest einen Comic über die *Jungsteinzeit*. Was darfst du dafür erfinden?", "den Namen eines Mädchens", [["eine Ritterburg neben den Langhäusern", "Burgen gab es erst Jahrtausende später."], ["einen Pflug mit einer Spitze aus Eisen", "Eisen kannte in der Jungsteinzeit niemand."]], "Namen und Gefühle darfst du erfinden. Häuser und Werkzeuge müssen zu den Funden passen.", "Was kann niemand mehr ausgraben?"),
		tap("t2", "Was darf in einem Comic über die *Altsteinzeit* vorkommen?", ["Speere", "Getreidefeld", "Zelt aus Fell", "Lagerfeuer", "Burg"], [0, 2, 3], "Felder und feste Bauten kamen erst später.", "Drei Dinge kannten die Jäger und Sammler schon."),
		choice("c1", "Woher wissen wir, wie groß die *Langhäuser* waren?", "von dunklen Flecken alter Pfosten im Boden", [["von alten Fotos", "Fotos gibt es erst seit etwa 200 Jahren."], ["aus Briefen, die sich die Bauern geschrieben haben", "Diese Bauern hatten noch keine Schrift."]], "Wo ein Holzpfosten verfault ist, bleibt der Boden dunkler.", "Was bleibt im Boden, wenn Holz verfault?"),
	],
	bonus: [
		choice("b1", "Ein Film zeigt Rom im Jahr *50 n. Chr.*\nIm Hintergrund steht das Kolosseum. Es wurde 80 n. Chr. eröffnet.\nEin Senator isst Weintrauben. Zwei Kinder spielen mit Nüssen.\nWas ist hier der Anachronismus?", "das Kolosseum", [["die Weintrauben", "Wein und Trauben kannten die Römer gut."], ["das Spiel mit Nüssen", "Mit Nüssen spielten römische Kinder wirklich."], ["der Senator", "Senatoren gab es auch in der Kaiserzeit."]], "30 Jahre reichen für einen Anachronismus: Im Jahr 50 n. Chr. stand das Kolosseum noch nicht.", "Vergleiche die beiden Jahreszahlen."),
		tap("b2", "Aus einer Geschichte: „Im Oppidum Manching wartet Senna am Tor. Die Mauer ist sieben Kilometer lang. Senna ist traurig, denn ihr Bruder ist mit den Händlern fort.“\nWelche Teile musst du als *erfunden* kennzeichnen?", ["der Name Senna", "die lange Mauer", "ihre Trauer", "der Bruder", "die Stadt Manching"], [0, 2, 3], "Stadt und Mauer sind ausgegraben. Name, Gefühl und Bruder hat die Erzählerin dazuerfunden, aber passend.", "Was könnte man ausgraben, und was nicht?"),
	],
	jobs: ["Plane einen Steinzeit-Comic: Was zeigst du, was nicht?", "Schreibe einen Dialog im Kastell. Was ist belegt?"],
	starts: ["Ich zeige …", "Belegt ist das durch …", "Vermeiden muss ich …"],
	topic: "Comic, Bild und Rollenspiel",
	note: "Ein Dorf ohne Fahrrad: So passt das Bild!",
};

export const RESEARCH: readonly StudioLesson[] = [sources, time, maps, digging, reading, telling];
