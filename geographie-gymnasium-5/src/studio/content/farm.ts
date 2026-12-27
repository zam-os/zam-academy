// Lernbereich 4: the countryside, its weather and soil, and what farms make of it.
import { onBavaria, themes } from "../scenes/home";
import { crop, daily, FARMS, farmMap, farms, field, gauge, jar, seep, station, TEMPS, village, ways } from "../scenes/farm";
import type { Control, StudioLesson } from "../types";
import { bonusTap, bonusType, c, choice, mark, place, spot, talk, tap, tune, type } from "./make";

const rural: StudioLesson = {
	id: "geogym5-laendlicher-raum",
	picture: village,
	explore: {
		kind: "slide",
		from: "vor 60 Jahren",
		to: "heute",
		label: "Zeit",
		stops: [
			"Viele kleine *Höfe*, Arbeit mit *Pferden*, ein Laden im Ort.",
			"Der *Traktor* kommt. Ein Hof hat schon aufgehört.",
			"Eine *große Maschine* schafft alle Felder. *Neue Häuser* entstehen, der Laden ist weg.",
			"*Solarstrom* vom Scheunendach, *Windstrom*. Der Bus bringt *Pendler* in die Stadt.",
		],
		goal: 3,
	},
	finalLook: "3",
	hook: "Oma Hilde erzählt von ihrem Dorf. Spul *60 Jahre* vor! Was verschwindet, was kommt dazu?",
	found: "*Weniger, aber größere Höfe*. Viele wohnen hier und arbeiten in der Stadt.",
	pieces: [
		{
			title: "Was ist ländlicher Raum?",
			text: "*Wenige Einwohner* je Quadratkilometer, Dörfer und kleine Städte, dazwischen viel Fläche für *Felder, Wiesen und Wald*. Früher arbeiteten die meisten hier in der *Landwirtschaft*.",
			look: "0",
		},
		{
			title: "Maschinen verändern alles",
			text: "Wo früher viele Hände nötig waren, reicht heute *eine Maschine*. Kleine Höfe geben auf, größere *pachten* ihr Land. Viele Bewohner *pendeln* zur Arbeit.",
			look: "2",
		},
		{
			title: "Neue Aufgaben, neue Sorgen",
			text: "Neu sind *Wohnen, Erholung, Gewerbe und Energie*. Aber: Läden und Praxen schließen, Busse fahren selten. Mancherorts gründen Bewohner selbst einen *Dorfladen*.",
			look: "3",
		},
	],
	rounds: [
		place(
			"boxes",
			"Früher oder heute?",
			"Aus welcher Zeit stammen die Sätze?",
			[["f", "vor 60 Jahren", "earth"], ["h", "heute", "sun"]],
			[
				["Pferde ziehen Pflug und Wagen.", "f", "Heute ziehen Traktoren."],
				["Fast jede Familie hat Tiere.", "f", "Damals lebten die meisten von der Landwirtschaft."],
				["Im Ort gibt es Bäcker, Metzger und Schule.", "f", "Viele davon haben inzwischen geschlossen."],
				["Viele fahren zur Arbeit in die Stadt.", "h", "Das nennt man pendeln."],
				["Auf dem Scheunendach entsteht Strom.", "h", "Solaranlagen sind noch nicht so alt."],
				["Ein Hof bewirtschaftet die Felder vieler früherer Höfe.", "h", "Das geht nur mit großen Maschinen."],
			],
			"Ein Dorf, zwei Zeiten!",
		),
		mark(
			"notes",
			"Warum gibt es weniger Höfe?",
			"Oma Hilde sucht die Gründe. Tippe auf die, die *stimmen*.",
			[
				["Eine Maschine ersetzt viele Hände.", "Ein Mähdrescher schafft große Felder allein.", true],
				["Große Betriebe pachten das Land der kleinen.", "So werden sie noch größer.", true],
				["Viele arbeiten lieber oder besser bezahlt in der Stadt.", "Dort gibt es viele Arbeitsplätze.", true],
				["Auf dem Land wächst nichts mehr.", "Die Felder sind so ertragreich wie nie."],
				["Bauernhöfe sind verboten.", "Das stimmt nicht."],
			],
			"Oma Hilde nickt: Genau so war es!",
		),
		talk(
			"Ideen für den Ort",
			"Der letzte Laden ist zu, der Bus fährt nur zweimal am Tag. Hilf Herrn Brandl!",
			"mayor",
			"malin",
			[
				["Wo sollen wir jetzt einkaufen?", [["Wir gründen zusammen einen Dorfladen.", "", true], ["Alle ziehen in die Stadt.", "Dann stirbt das Dorf aus."], ["Niemand braucht einen Laden.", "Wer kein Auto hat, schon."]]],
				["Und wer kein Auto hat?", [["Ein Rufbus kommt, wenn man ihn bestellt.", "", true], ["Der muss eben laufen.", "Bis zur Stadt ist es oft weit."], ["Der bekommt eins geschenkt.", "Kinder und manche Ältere fahren nicht."]]],
				["Was hält die Jungen hier?", [["Ein Treffpunkt im alten Hof und schnelles Internet.", "", true], ["Man muss sie zwingen.", "Das geht nicht und hilft nicht."], ["Junge sind unwichtig.", "Ohne sie hat das Dorf keine Zukunft."]]],
			],
			"Das bringe ich in den Gemeinderat!",
			"Ein Dorf mit Zukunft!",
		),
	],
	tip: "Was fuhr „vor 20 Jahren“ über alle Felder?",
	slips: ["Die Felder sind immer noch da.", "Niemand hat sie verboten."],
	practice: [
		tap("t1", "Was ist typisch für den *ländlichen Raum*?", ["Felder und Wald", "Hochhäuser", "wenige Einwohner je km²", "Dörfer"], [0, 2, 3], "Hochhäuser stehen in großen Städten.", "Eines gehört in die Großstadt."),
		choice("c1", "Was ist ein *Pendler*?", "jemand, der regelmäßig zur Arbeit oder Schule hin- und herfährt", [["jemand, der Uhren baut", "Hier geht es ums Fahren."], ["jemand, der einen Hof hat", "Auch das kann sein, aber darum geht es nicht."]], "Viele wohnen im Dorf und arbeiten in der Stadt.", "Wer sitzt morgens im Bus?"),
	],
	bonus: [
		bonusTap(
			"hof",
			"Eine Scheune wird zum Ferienhaus. Auf dem Dach liefern Solarzellen Energie. Welche zwei Aufgaben übernimmt der Hof damit zusätzlich?",
			["Getreide lagern", "Erholung anbieten", "Milch liefern", "Strom erzeugen"],
			[1, 3],
			"Im Ferienhaus können sich Gäste erholen. Die Solaranlage erzeugt Strom. Getreidelagerung und Milchlieferung ergeben sich aus dem Umbau nicht.",
			"Welche Nutzung gehört zu den Gästen, welche zur Anlage auf dem Dach?",
		),
		choice(
			"versorgung",
			"Der letzte Laden schließt. Nur morgens fährt ein Bus in die Stadt. Was ermöglicht Menschen ohne Auto tägliche Einkäufe zu Fuß im Dorf?",
			"Die Bewohner eröffnen gemeinsam einen täglich geöffneten Dorfladen.",
			[["Ein zweiter Bus fährt zum Supermarkt in der Stadt.", "Der Bus verbessert die Verbindung. Wo kann man direkt im Dorf einkaufen?"], ["Ein örtlicher Hof öffnet samstags einen Marktstand.", "Der Markt ist im Dorf. An wie vielen Tagen ist er geöffnet?"]],
			"Ein täglich geöffneter Dorfladen bringt Lebensmittel zurück in den Ort. So können auch Menschen ohne Auto im Dorf einkaufen und sind vom Bus unabhängig.",
		),
	],
	jobs: ["Beschreibe ein Dorf in deiner Umgebung: Merkmale und Wandel.", "Kein Laden mehr, kaum Busse: Entwickle zwei Ideen für das Dorf."],
	starts: ["Früher gab es …", "Heute arbeiten …", "Damit das Dorf attraktiv bleibt, …"],
	topic: "Ein Dorf in vier Bildern",
	note: "Solardach, Windrad, Pendlerbus: das Dorf heute.",
};

const SPOT: Control = { id: "o", label: "Platz", stops: ["sonnige Wand", "Schatten"] };
const HIGH: Control = { id: "h", label: "Höhe", stops: ["am Boden", "2 m hoch"] };
const readStation = ([o, h]: number[]): string =>
	o === 0
		? `*${TEMPS[0][h]} °C*: Hier heizt die Sonne das *Thermometer* auf, nicht nur die Luft.`
		: h === 0
			? `*${TEMPS[1][0]} °C*: Direkt am Boden ist die Luft anders warm als weiter oben.`
			: `*${TEMPS[1][1]} °C*: im Schatten, 2 m hoch. So misst man die *Lufttemperatur*.`;
const weather: StudioLesson = {
	id: "geogym5-wetter-messen",
	picture: station,
	explore: { kind: "tune", controls: [SPOT, HIGH], start: [0, 0], read: readStation, goal: ([o, h]) => o === 1 && h === 1 },
	finalLook: "o1 h1",
	hook: "Wie warm ist die Luft *wirklich*? Such den richtigen Platz für das Thermometer!",
	found: "Zur selben Zeit misst du *ganz verschiedene Werte*. Richtig ist: *im Schatten, 2 m über dem Boden*.",
	pieces: [
		{
			title: "Fünf Wetterelemente",
			text: "*Temperatur* (Thermometer, °C), *Niederschlag* (Regenmesser, mm), *Wind* (Windfahne), *Bewölkung* und *Luftdruck*.",
			look: "o1 h1",
			chips: [[c("fire", "Temperatur", "°C"), c("water", "Niederschlag", "mm"), c("plain", "Wind", "Windfahne")]],
		},
		{
			title: "1 mm ist 1 Liter",
			text: "Zeigt der *Regenmesser* 1 mm, ist auf jeden *Quadratmeter* *1 Liter* Wasser gefallen.",
			picture: gauge,
			look: "r1",
		},
		{
			title: "Das Tagesmittel",
			text: "Miss jeden Tag zu *denselben Zeiten*, etwa 7, 14 und 21 Uhr. Dann rechne: (4 + 11 + 6) : 3 = *7 °C*. Temperatur zeichnest du als *Linie*, Niederschlag als *Säulen*.",
			picture: daily,
			look: "mittel",
		},
	],
	rounds: [
		tune(
			"Es regnet!",
			"Wie viel Wasser fällt auf einen Quadratmeter?",
			[{ id: "r", label: "Regenmesser", stops: ["0 mm", "1 mm", "2 mm", "3 mm", "4 mm", "5 mm"], slider: true }],
			[0],
			([r]) => (r === 0 ? "Noch ist der Regenmesser *leer*." : `${r} mm Niederschlag: *${r} Liter* auf jedem Quadratmeter.`),
			[
				["Auf den Quadratmeter fielen 3 Liter.", ([r]) => r === 3, "1 mm ist 1 Liter."],
				["Nach dem Gewitter: 5 Liter", ([r]) => r === 5, "1 mm ist 1 Liter, also …"],
			],
			"Millimeter und Liter: gleiche Zahl!",
			{ picture: gauge },
		),
		place(
			"boxes",
			"Welches Wetterelement?",
			"Ordne Geräte und Angaben zu.",
			[["t", "Temperatur", "fire"], ["n", "Niederschlag", "water"], ["w", "Wind", "plain"]],
			[
				["Thermometer im Schatten", "t", "Es misst, wie warm die Luft ist."],
				["21 °C", "t", "Grad Celsius"],
				["Regenmesser im Schulgarten", "n", "Er fängt Regen auf."],
				["5 mm", "n", "So viel Liter fallen auf einen Quadratmeter."],
				["Fahne auf dem Dach dreht sich.", "w", "Was dreht sie?"],
				["Äste bewegen sich, Blätter rauschen.", "w", "Was bewegt sie?"],
			],
			"Deine Wetterstation ist bereit!",
		),
		mark(
			"notes",
			"Zwei Schulen vergleichen",
			"Schule A misst an der sonnigen Südwand, Schule B im Schatten, 2 m hoch. Was *stimmt*?",
			[
				["Die Werte von Schule B sind zuverlässiger.", "Dort heizt die Sonne das Gerät nicht auf.", true],
				["Schule A misst an sonnigen Tagen zu hohe Werte.", "Die Sonne erwärmt Wand und Thermometer.", true],
				["Für einen Vergleich müssen beide gleich messen.", "Gleicher Ort, gleiche Höhe, gleiche Uhrzeit.", true],
				["Schule A hat einfach besseres Wetter.", "Der Unterschied kommt vom Platz des Thermometers."],
			],
			"So wird aus Messen ein Vergleich!",
		),
	],
	tip: "1 mm ist 1 Liter. Und 5 mm?",
	slips: ["Milliliter wären nur ein paar Tropfen.", "Hier ist eine Null zu viel."],
	practice: [
		choice("c1", "Wo hängt das Thermometer richtig?", "im Schatten, etwa 2 m hoch", [["in der Sonne an der Wand", "Dann misst du die Hitze der Wand mit."], ["auf dem Boden", "Dort ist die Luft anders warm."]], "Nur so sind Messwerte vergleichbar.", "Es war der letzte Platz im Bild."),
		type("w1", "7 Uhr: 5 °C, 14 Uhr: 12 °C, 21 Uhr: 7 °C. Wie hoch ist das Tagesmittel in °C?", ["8", "8 °C"], "(5 + 12 + 7) : 3 = 24 : 3 = 8.", "Zähle die drei Werte zusammen und teile durch 3."),
	],
	bonus: [
		bonusType(
			"luecke",
			"Drei Messungen ergeben im Mittel 9 °C. Morgens waren es 6 °C, abends 8 °C. Welcher Wert fehlt für mittags, in °C?",
			["13", "13 °C", "13°C", "13 Grad"],
			"Alle drei Werte zusammen ergeben 3 mal 9, also 27. Nach Abzug von 6 und 8 bleiben für mittags 13 °C.",
			"Gehe vom Mittelwert zurück zur Summe der drei Messungen.",
		),
		bonusTap(
			"bericht",
			"Ihr vergleicht Temperatur und Regen über eine Woche. Welche zwei Änderungen machen euren Wetterbericht besser vergleichbar und lesbar?",
			["Temperatur und Regen auf derselben Skala ohne Einheiten zeigen", "jeweils nur beim ersten Sonnenstrahl messen", "jeden Tag zu denselben Zeiten messen", "Temperatur als Linie und Regen als Säulen zeigen"],
			[2, 3],
			"Messungen zu denselben Zeiten lassen sich besser vergleichen. Eine Linie zeigt den Temperaturverlauf, Säulen zeigen die Regenmengen in Millimetern.",
			"Prüfe den Zeitpunkt der Messung und die passende Darstellung für jede Messgröße.",
		),
	],
	jobs: ["Plane eine Messwoche an deiner Schule: Temperatur und Niederschlag.", "Schule A misst an der Südwand, B im Schatten. Welche Werte sind besser?"],
	starts: ["Wir messen jeden Tag um …", "Das Thermometer hängt …", "Die Werte zeichnen wir …"],
	topic: "Messen wie eine Wetterstation",
	note: "21 °C im Schatten, 2 m hoch: richtig gemessen.",
};

const earth: StudioLesson = {
	id: "geogym5-boden",
	picture: jar,
	explore: {
		kind: "slide",
		from: "geschüttelt",
		to: "nach Stunden",
		label: "Wie lange steht das Glas?",
		stops: [
			"Erde und Wasser, kräftig *geschüttelt*: eine braune Brühe.",
			"Schon nach Sekunden liegt unten der grobe *Sand*.",
			"Nach Minuten setzt sich feiner *Schluff* darauf ab.",
			"Zuletzt sinkt winziger *Ton*. *Humus* schwimmt oben.",
		],
		goal: 3,
	},
	finalLook: "3",
	hook: "Eine Hand voll Erde, ein Glas Wasser. Schüttle und *warte*! Was sinkt zuerst?",
	found: "Schwere Körner sinken *zuerst*, winzige *zuletzt*. Das ist die *Schlämmprobe*.",
	pieces: [
		{
			title: "Woraus Boden besteht",
			text: "*Mineralkörner* aus zerkleinertem Gestein, *Humus* aus zersetzten Pflanzen, *Wasser*, *Luft* und unzählige *Lebewesen*. *Boden* ist die oberste, belebte Schicht der Erdkruste.",
			look: "3",
		},
		{
			title: "Sand, Lehm und Ton",
			text: "*Sand*: grob, locker, Wasser versickert schnell, wenig Nährstoffe. *Ton*: dicht, klebrig, speichert viel Wasser und Nährstoffe. *Lehm*: eine Mischung.",
			picture: seep,
			look: "1",
		},
		{
			title: "Fingerprobe und Löss",
			text: "Reibe feuchte Erde: *Sand* knirscht, *Ton* lässt sich zur glänzenden Rolle formen. Besonders fruchtbar ist *Löss*: feiner Staub, vom *Wind* der Eiszeit abgelagert, etwa im *Gäuboden*.",
			picture: seep,
			look: "0",
		},
	],
	rounds: [
		spot(
			"Nach dem Regen",
			"Auf alle drei Böden fiel gleich viel Regen.",
			"1",
			[["sand", 140, 240, "linker Kasten mit groben Körnern", 80], ["lehm", 400, 240, "mittlerer Kasten mit gemischten Körnern", 80], ["ton", 660, 240, "rechter Kasten mit dichten Schichten", 80]],
			[
				["Hier versickert das Wasser am schnellsten.", "sand", "Zwischen groben Körnern ist viel Platz."],
				["Hier steht das Wasser am längsten.", "ton", "Schau, wo das meiste Wasser oben steht."],
				["Hier ist beides gemischt.", "lehm", "Suche große und kleine Körner nebeneinander."],
			],
			"Du liest den Boden!",
			seep,
		),
		place(
			"boxes",
			"Sand, Ton oder Löss?",
			"Ordne die Beobachtungen zu.",
			[["s", "Sand", "sun"], ["t", "Ton", "earth"], ["l", "Löss", "land"]],
			[
				["knirscht und rieselt durch die Finger", "s", "Grobe Körner rieseln."],
				["speichert wenig Nährstoffe", "s", "Wasser spült sie schnell weg."],
				["lässt sich zur glänzenden Rolle formen", "t", "Denk an Knete."],
				["Nach Regen steht lange das Wasser.", "t", "Er ist sehr dicht."],
				["gelblicher Staub, vom Wind abgelagert", "l", "Er stammt aus der Eiszeit."],
				["sehr fruchtbar, gut für Weizen", "l", "Er liegt zum Beispiel im Gäuboden."],
			],
			"Drei Böden, sicher bestimmt!",
		),
		place(
			"steps",
			"Die Schlämmprobe",
			"So führst du den Versuch selbst durch.",
			[["1", "1.", "earth"], ["2", "2.", "water"], ["3", "3.", "plain"], ["4", "4.", "map"]],
			[
				["Erde in ein hohes Glas füllen, etwa ein Drittel", "1", "Ohne Erde kein Versuch."],
				["Wasser dazu, Deckel zu, kräftig schütteln", "2", "Vorher muss Erde im Glas sein."],
				["Ruhig stehen lassen, nicht mehr bewegen", "3", "Jetzt brauchst du Geduld."],
				["Schichten ansehen, messen und zeichnen", "4", "Erst müssen sie sich absetzen."],
			],
			"Das kannst du daheim ausprobieren!",
		),
	],
	tip: "Was lag schon nach Sekunden unten im Glas?",
	slips: ["Ton ist so fein, dass er lange schwebt.", "Humus schwimmt oft oben."],
	practice: [
		tap("t1", "Woraus besteht *Boden*?", ["Mineralkörner", "Humus", "Plastik", "Luft", "Wasser"], [0, 1, 3, 4], "Plastik gehört nicht in den Boden.", "Eines ist Müll."),
		choice("c1", "Was ist *Humus*?", "zersetzte Pflanzenreste", [["ein hartes Gestein", "Er ist weich und dunkel."], ["ein Regenwurm", "Regenwürmer helfen, ihn zu bilden."]], "Er macht den Boden dunkel und fruchtbar.", "Er schwamm oben im Glas."),
	],
	bonus: [
		choice(
			"rolle",
			"Aus einer feuchten Bodenprobe lässt sich eine glänzende Rolle formen. Eine zweite knirscht beim Reiben. In welcher Probe wird Wasser vermutlich schneller versickern?",
			"in der knirschenden Probe, weil sie groben Sand enthält",
			[["in der glänzenden Probe, weil Ton viel Wasser speichert", "Wasser speichern und Wasser schnell durchlassen sind zwei verschiedene Eigenschaften."], ["in beiden gleich schnell, weil beide feucht sind", "Die gleiche Feuchtigkeit sagt wenig über die Größe und Dichte der Körner."]],
			"Die knirschende Probe enthält groben, lockeren Sand. Durch ihn versickert Wasser schneller als durch dichten Ton, der sich zu einer glänzenden Rolle formen lässt.",
		),
		bonusTap(
			"staub",
			"Ein Acker im Gäuboden liegt auf feinem Staub aus der Eiszeit. Welche zwei Einträge passen in den Steckbrief dieser Ablagerung?",
			["aus grobem Kies aufgebaut", "aus abgestorbenen Pflanzen entstanden", "vom Wind gebracht", "besonders fruchtbarer Löss"],
			[2, 3],
			"Der Wind brachte den feinen Staub in der Eiszeit. Daraus entstand der besonders fruchtbare Löss. Zersetzte Pflanzenreste bilden dagegen Humus.",
			"Achte auf Korngröße und Transport. Wie gelangte der Staub in den Gäuboden?",
		),
	],
	jobs: ["Beschreibe die Schlämmprobe: Was brauchst du, was tust du, was siehst du?", "Ein Feld mit Sand, eines mit Löss: Was baust du wo an? Begründe."],
	starts: ["Zuerst fülle ich …", "Ganz unten setzt sich …", "Auf den Löss kommt …"],
	topic: "Was im Glas nach unten sinkt",
	note: "Sand unten, Ton oben, Humus schwimmt.",
};

const WARM: Control = { id: "k", label: "Temperatur", stops: ["kühl", "mild"] };
const WET: Control = { id: "r", label: "Regen", stops: ["mäßig", "sehr viel"] };
const SHAPE: Control = { id: "g", label: "Gelände", stops: ["eben", "hügelig", "steil"] };
const readField = (at: number[]): string =>
	[
		"Mild, mäßig feucht, eben: ideal für *Weizen und Zuckerrüben*.",
		at[2] === 1 ? "Hügelig: Für große Maschinen schwierig, für *Wiesen und Kühe* gut." : at[1] === 1 ? "Sehr viel Regen: *Gras* wächst prächtig, Getreide leidet." : "Kühl: Die Zeit zum Wachsen ist kurz. *Gras* kommt damit zurecht.",
		"Zu steil für Maschinen: Hier bleibt der *Wald*.",
	][crop(at)];
const factors: StudioLesson = {
	id: "geogym5-einflussfaktoren",
	picture: field,
	explore: { kind: "tune", controls: [WARM, WET, SHAPE], start: [0, 1, 2], read: readField, goal: (at) => crop(at) === 0 },
	finalLook: "k1 r0 g0",
	hook: "Hier soll *Weizen* wachsen! Welche drei Dinge musst du ändern?",
	found: "Kein Faktor allein entscheidet. *Temperatur, Regen und Gelände* müssen zusammenpassen, und der *Boden* auch.",
	pieces: [
		{
			title: "Vier natürliche Faktoren",
			text: "*Temperatur* bestimmt die *Vegetationszeit*: wie lange Pflanzen im Jahr wachsen. *Niederschlag* liefert Wasser, *Boden* Wasser und Nährstoffe. Das *Relief* entscheidet, ob Maschinen fahren können.",
			look: "k0 r1 g1",
			chips: [[c("fire", "Temperatur"), c("water", "Niederschlag"), c("earth", "Boden"), c("land", "Relief")]],
		},
		{
			title: "Gäuboden: Ackerbau",
			text: "Bei *Straubing* passt alles: *Lössboden*, ebenes Land, mildes Klima, mäßiger Regen. Dort wachsen *Weizen und Zuckerrüben*.",
			look: "k1 r0 g0",
		},
		{
			title: "Allgäu: Grünland",
			text: "Feuchte Luft steigt an den Alpen auf und *regnet ab*. Dazu ist es kühl und hügelig: gut für *Gras und Milchkühe*. Auch *Menschen* entscheiden mit: Preise, Maschinen, Ideen.",
			look: "k0 r1 g0",
		},
	],
	rounds: [
		tune(
			"Drei Landschaften",
			"Stell die Bedingungen ein, die zur Nutzung passen.",
			[WARM, WET, SHAPE],
			[1, 0, 0],
			readField,
			[
				["Wie im Allgäu: kühl, regenreich und hügelig", (at) => at[0] === 0 && at[1] === 1 && at[2] === 1, "Alle drei Regler müssen passen."],
				["Hier bleibt der Wald, weil keine Maschine fahren kann.", ([, , g]) => g === 2, "Wie muss das Gelände sein?"],
				["Wie im Gäuboden: mild, mäßiger Regen, eben", (at) => crop(at) === 0, "Alle drei Regler müssen passen."],
			],
			"Du verstehst, warum was wo wächst!",
		),
		place(
			"boxes",
			"Acker oder Grünland?",
			"Was begünstigt welche Nutzung?",
			[["a", "Ackerbau", "sun"], ["g", "Grünland", "land"]],
			[
				["fruchtbarer Lössboden", "a", "Weizen braucht viele Nährstoffe."],
				["ebene Flächen für große Maschinen", "a", "Mähdrescher mögen es flach."],
				["lange Vegetationszeit", "a", "Weizen und Zuckerrüben brauchen Zeit."],
				["sehr hohe Niederschläge", "g", "Gras verträgt viel Regen."],
				["hügeliges Gelände", "g", "Kühe kommen mit Hängen zurecht."],
				["kühles Klima", "g", "Gras wächst auch, wenn es kühler ist."],
			],
			"Die Natur gibt viel vor!",
		),
		mark(
			"notes",
			"Allgäu und Gäuboden",
			"Welche Begründungen *stimmen*?",
			[
				["Im Allgäu regnet es viel, weil Wolken an den Alpen abregnen.", "Feuchte Luft muss dort aufsteigen.", true],
				["Der Gäuboden hat fruchtbaren Löss.", "Der Wind hat ihn in der Eiszeit abgelagert.", true],
				["Auch Preise und Maschinen beeinflussen den Anbau.", "Nicht nur die Natur entscheidet.", true],
				["Im Allgäu gibt es Wiesen, weil es dort zu trocken ist.", "Im Allgäu regnet es besonders viel."],
				["Im Gäuboden ist es für Maschinen zu steil.", "Der Gäuboden ist eben."],
			],
			"Sauber begründet!",
		),
	],
	tip: "Wie waren Regen, Temperatur und Gelände bei den Kühen?",
	slips: ["Löss liegt im Gäuboden.", "Im Allgäu regnet es besonders viel."],
	practice: [
		choice("c1", "Was ist die *Vegetationszeit*?", "die Zeit im Jahr, in der Pflanzen wachsen können", [["die Zeit, in der geerntet wird", "Die Ernte ist nur der Schluss."], ["die Schulferien", "Darauf achten Pflanzen nicht."]], "Je wärmer ein Ort, desto länger ist sie.", "Vegetation bedeutet Pflanzenwelt."),
		tap("t1", "Welche sind *natürliche* Einflussfaktoren?", ["Boden", "Relief", "Preis im Laden", "Temperatur"], [0, 1, 3], "Den Preis machen Menschen.", "Eines bestimmen Menschen."),
	],
	bonus: [
		choice(
			"maschinen",
			"Zwei Höfe haben dasselbe Klima und denselben Boden. Hof A liegt in einer Ebene, Hof B am steilen Hang. Warum ist die Ernte mit großen Maschinen bei A leichter?",
			"Auf ebenem Gelände können die Maschinen leichter fahren.",
			[["Die Pflanzen haben bei A wegen des Klimas länger Zeit zum Wachsen.", "Das Klima ist gleich. Welche Eigenschaft des Geländes unterscheidet die Höfe?"], ["Der Boden liefert den Pflanzen bei A mehr Nährstoffe.", "Der Boden ist laut Aufgabe gleich. Was beeinflusst die Fahrt der Maschine?"]],
			"Das Relief macht den Unterschied. Auf der Ebene von Hof A können große Maschinen leichter fahren als am steilen Hang von Hof B.",
		),
		bonusTap(
			"anbau",
			"Ein Betrieb bei Straubing erwägt mehr Weizen. Welche beiden Gründe sprechen dafür, einer aus der Natur und einer vom Markt?",
			["fruchtbarer Lössboden", "ein stark fallender Weizenpreis", "ein steigender Weizenpreis", "steile Hänge für große Maschinen"],
			[0, 2],
			"Fruchtbarer Lössboden begünstigt das Wachstum. Ein steigender Weizenpreis kann den Verkauf lohnender machen. So wirken Natur und Markt zusammen.",
			"Suche eine gute Bedingung für die Pflanzen und einen Anreiz für den Verkauf.",
		),
	],
	jobs: ["Erkläre, warum im Gäuboden vor allem Ackerbau betrieben wird.", "Vergleiche Gäuboden und Allgäu. Erkläre die Unterschiede."],
	starts: ["Im Gäuboden ist der Boden …", "Im Allgäu regnet es …", "Darum wächst dort …"],
	topic: "Warum Weizen hier, Kühe dort?",
	note: "Mild, eben, mäßiger Regen: Weizenland!",
};

const regions: StudioLesson = {
	id: "geogym5-agrarraeume",
	picture: farmMap,
	explore: {
		kind: "choose",
		options: FARMS.map(([name, , , , lon, lat], i) => ({
			text: name,
			say: [
				"*Weizen und Zuckerrüben* auf Lössboden, in Niederbayern.",
				"*Grünland mit Milchkühen*. Daraus werden Käse und Butter.",
				"Das größte zusammenhängende *Hopfengebiet* der Welt!",
				"*Wein* an sonnigen Hängen rund um Würzburg.",
				"*Gemüse* gleich vor den Toren Nürnbergs.",
			][i],
			at: [...onBavaria(lon, lat), 34] as [number, number, number],
		})),
	},
	finalLook: "namen",
	hook: "Was wächst wo in Bayern? Besuche alle *fünf Agrarräume*!",
	found: "Jeder Raum hat seinen *Schwerpunkt*. Solche Gebiete heißen *Agrarräume*.",
	pieces: [
		{
			title: "Fünf Agrarräume in Bayern",
			text: "*Gäuboden*: Weizen, Zuckerrüben. *Allgäu*: Milch. *Hallertau*: Hopfen für Bier. *Mainfranken*: Wein. *Knoblauchsland*: Gemüse.",
			look: "namen",
		},
		{
			title: "Und in Deutschland?",
			text: "Auch die *Magdeburger Börde* hat Lössboden. Sie ist eines der fruchtbarsten *Ackerbaugebiete*. Eine *thematische Karte* zeigt solche Räume mit Farben und Zeichen.",
			picture: themes,
			look: "0",
		},
		{
			title: "Kurze und lange Wege",
			text: "*Milch* aus dem Allgäu: Hof, Molkerei, Großhandel, Laden. *Bananen* reisen wochenlang mit dem *Schiff* aus Mittel- und Südamerika.",
			picture: ways,
			look: "0",
		},
	],
	rounds: [
		spot(
			"Was kommt woher?",
			"Tippe auf das richtige Zeichen.",
			"0",
			FARMS.map(([name, , , , lon, lat], i) => [name, ...onBavaria(lon, lat), ["Ähre im Osten", "Kuh ganz im Südwesten", "grüne Dolde in der Mitte", "Traube im Nordwesten", "Lauchstange im Norden"][i], 30] as [string, number, number, string, number]),
			[
				["Hopfen aus der Hallertau", "Hallertau", "Sie liegt zwischen Ingolstadt und Landshut."],
				["Bergkäse aus dem Allgäu", "Allgäu", "Käse macht man aus Milch."],
				["Wein aus Mainfranken", "Mainfranken", "Suche die Trauben am Main."],
				["Salat aus dem Knoblauchsland", "Knoblauchsland", "Es liegt bei Nürnberg."],
				["Mehl aus dem Gäuboden", "Gäuboden", "Mehl macht man aus Weizen."],
			],
			"Einkaufskorb voll, alles aus Bayern!",
		),
		place(
			"rows",
			"Welche Nutzung prägt den Raum?",
			"Lege zu jedem Raum das passende Kärtchen.",
			[["g", "Gäuboden", "sun"], ["a", "Allgäu", "land"], ["h", "Hallertau", "water"], ["m", "Mainfranken", "map"], ["b", "Magdeburger Börde", "earth"]],
			[
				["Weizen, bei Straubing", "g", "Straubing liegt in Niederbayern."],
				["Grünland und Milch", "a", "Hier regnet es viel."],
				["Hopfen", "h", "Er wächst an hohen Stangen."],
				["Wein", "m", "Er braucht sonnige Hänge."],
				["Ackerbau auf Löss, in Sachsen-Anhalt", "b", "Magdeburg liegt in Sachsen-Anhalt."],
			],
			"Fünf Räume, fünf Schwerpunkte!",
		),
		place(
			"steps",
			"Der Weg des Joghurts",
			"Von der Kuh in deinen Kühlschrank: Bringe die Stationen in Reihenfolge.",
			[["1", "1.", "land"], ["2", "2.", "plain"], ["3", "3.", "map"], ["4", "4.", "people"]],
			[
				["Auf dem Hof im Allgäu wird gemolken.", "1", "Alles beginnt bei der Kuh."],
				["In der Molkerei wird aus Milch Joghurt.", "2", "Dorthin bringt der Milchwagen die Milch."],
				["Der Großhandel verteilt die Becher.", "3", "Der Joghurt ist jetzt fertig."],
				["Du kaufst ihn im Supermarkt.", "4", "Das ist die letzte Station."],
			],
			"Vom Hof bis auf deinen Löffel!",
		),
	],
	tip: "Welches Zeichen lag zwischen Ingolstadt und Landshut?",
	slips: ["Wein wächst in Mainfranken.", "Reis wird in Bayern nicht angebaut."],
	practice: [
		choice("c1", "Was macht man aus Hopfen?", "Bier", [["Käse", "Käse macht man aus Milch."], ["Zucker", "Zucker kommt bei uns aus Zuckerrüben."]], "Hopfen gibt dem Bier seinen Geschmack.", "Es ist ein Getränk für Erwachsene."),
		type("w1", "In welcher bayerischen Region wächst viel Gemüse, gleich bei Nürnberg?", ["Knoblauchsland", "im Knoblauchsland"], "Der Name verrät ein Gemüse.", "Der Name beginnt mit einem Gewürz, das stark riecht."),
	],
	bonus: [
		choice(
			"c3",
			"Gäuboden und Magdeburger Börde haben etwas gemeinsam. Was?",
			"fruchtbaren Lössboden",
			[["viele Almweiden für Milchvieh", "Almweiden passen zum Alpenraum. Was begünstigt den Ackerbau in beiden Gebieten?"], ["große Weinberge an steilen Hängen", "Weinberge kennst du aus Mainfranken. Welche Bodenart teilen die beiden Ackerbaugebiete?"]],
			"Beide Gebiete haben fruchtbaren Lössboden. Deshalb eignen sich der Gäuboden und die Magdeburger Börde besonders gut für Ackerbau.",
		),
		bonusTap(
			"lieferung",
			"Die Milch aus dem Allgäu kommt vom Hof über mehrere Stationen in den Laden. Welche zwei Wege sind direkte Schritte der Lieferkette aus der Lektion?",
			["Hof zum Großhandel", "Hof zur Molkerei", "Großhandel zum Laden", "Laden zur Molkerei"],
			[1, 2],
			"Vom Hof geht die Milch direkt zur Molkerei. Nach der Verarbeitung kommt sie zum Großhandel. Vom Großhandel geht sie direkt zum Laden. Auf beiden gewählten Wegen liegt keine weitere Station dazwischen.",
			"Wer verarbeitet die Milch vor dem Großhandel? Wer verkauft sie am Schluss?",
		),
	],
	jobs: ["Beschreibe drei Agrarräume in Bayern: Lage und typische Nutzung.", "Verfolge einen Joghurt und eine Banane bis in den Supermarkt. Vergleiche."],
	starts: ["Im Gäuboden …", "Im Allgäu …", "Die Banane kommt …"],
	topic: "Weizen, Milch, Hopfen, Wein, Gemüse",
	note: "Fünf Agrarräume auf einer Karte.",
};

const KIND: Control = { id: "b", label: "Der Hof arbeitet", stops: ["konventionell", "ökologisch"] };
const organic: StudioLesson = {
	id: "geogym5-oeko-konventionell",
	picture: farms,
	explore: {
		kind: "tune",
		controls: [KIND],
		start: [0],
		read: ([b]) => (b ? "Mehr *Blumen, Insekten und Platz* für Tiere. Aber weniger Ertrag, höherer Preis." : "*Viel Getreide*, günstiger Preis. Aber kaum Blumen und wenig Platz für Tiere."),
		goal: ([b]) => b === 1,
	},
	finalLook: "b1",
	hook: "Stell den Hof um! Welche *Balken* wachsen, welcher schrumpft?",
	found: "Es gibt keinen Hof, der *überall* gewinnt. Darum lohnt sich genaues *Abwägen*. (Die Balken sind nur ein grobes Modell.)",
	pieces: [
		{
			title: "Konventionell",
			text: "*Mineraldünger* und *chemische Pflanzenschutzmittel* sind erlaubt. *Vorteile*: viel Ertrag auf wenig Fläche, günstige Preise. *Nachteile*: Dünger kann ins *Grundwasser* gelangen, Insekten leiden, manche Ställe sind eng.",
			look: "b0",
		},
		{
			title: "Ökologisch (Bio)",
			text: "Gedüngt wird mit *Mist und Kompost*, die Feldfrüchte *wechseln*, Tiere haben *Auslauf*. *Vorteile*: schont Boden, Wasser und Artenvielfalt. *Nachteile*: weniger Ertrag, mehr Fläche nötig, teurer.",
			look: "b1",
		},
		{
			title: "Beim Einkaufen",
			text: "Bio-Lebensmittel erkennst du am *EU-Bio-Siegel*: ein Blatt aus weißen Sternen auf Grün. Achte auch auf *Region* und *Jahreszeit*: kurze Wege zählen mit.",
			look: "b1",
			picture: ways,
		},
	],
	rounds: [
		place(
			"boxes",
			"Welcher Hof ist das?",
			"Eher konventionell oder eher ökologisch?",
			[["k", "eher konventionell", "sun"], ["o", "eher ökologisch", "land"]],
			[
				["Mineraldünger erhöht den Ertrag.", "k", "Mineralischer Stickstoffdünger ist bei Bio verboten."],
				["Ein chemisches Spritzmittel hält Schädlinge fern.", "k", "Das ist bei Bio verboten."],
				["Die Lebensmittel sind meist günstiger.", "k", "Hoher Ertrag macht sie billiger."],
				["Mist und Kompost düngen das Feld.", "o", "So wird ohne Mineraldünger gedüngt."],
				["Ein Striegel entfernt Unkraut mit Zinken.", "o", "Hier wird nicht gespritzt."],
				["Schweine haben Auslauf ins Freie.", "o", "Tiere brauchen dort mehr Platz."],
			],
			"Zwei Wege, klar unterschieden!",
		),
		place(
			"boxes",
			"Vorteil oder Nachteil?",
			"Bewerte die *ökologische* Landwirtschaft.",
			[["v", "Vorteil", "land"], ["n", "Nachteil", "fire"]],
			[
				["Das Grundwasser wird weniger belastet.", "v", "Es gelangt weniger Dünger hinein."],
				["Mehr Insekten und Wildkräuter überleben.", "v", "Es wird nicht chemisch gespritzt."],
				["Tiere haben mehr Platz.", "v", "Das ist gut für die Tiere."],
				["Für dieselbe Menge braucht man mehr Fläche.", "n", "Der Ertrag je Fläche ist kleiner."],
				["Die Lebensmittel kosten mehr.", "n", "Nicht jede Familie kann das zahlen."],
			],
			"Fair bewertet!",
		),
		talk(
			"Nur noch Bio in der Mensa?",
			"Frau Adu sammelt Argumente. Antworte mit einer Begründung.",
			"teacher",
			"kian",
			[
				["Soll die Mensa auf Bio umstellen?", [["Ein Teil wäre gut: Das schont Boden und Wasser.", "", true], ["Ja, weil Bio cool klingt.", "Das ist keine Begründung."], ["Nein, weil ich Salat nicht mag.", "Das hat mit Bio nichts zu tun."]]],
				["Aber das Essen würde teurer.", [["Dann fangen wir mit wenigen Zutaten an.", "", true], ["Geld spielt keine Rolle.", "Für viele Familien schon."], ["Dann essen wir eben nichts.", "Das hilft niemandem."]]],
				["Was ist mit Bio-Äpfeln aus Neuseeland?", [["Besser sind Äpfel aus der Region, am besten Bio.", "", true], ["Bio ist immer das Beste, egal woher.", "Der lange Weg belastet die Umwelt."], ["Äpfel sind verboten.", "Bestimmt nicht."]]],
			],
			"Das sind überlegte Argumente!",
			"Bio, regional, Preis: an alles gedacht!",
		),
	],
	tip: "Womit düngt und schützt ein Bio-Hof, womit nicht?",
	slips: ["Der Wechsel hält den Boden gesund und gehört zu Bio.", "Mist ist der wichtigste Dünger auf Bio-Höfen."],
	practice: [
		tap("t1", "Womit düngt ein *Bio-Hof*?", ["Mist", "Mineralstickstoff", "Kompost"], [0, 2], "Mineraldünger aus Stickstoff ist bei Bio verboten.", "Es kommt von Tieren und Pflanzen."),
		choice("c1", "Wo ist der Ertrag je Fläche meist höher?", "in der konventionellen Landwirtschaft", [["in der ökologischen Landwirtschaft", "Dort ist er meist niedriger."], ["Er ist immer gleich.", "Vergleiche noch einmal die Balken."]], "Mineraldünger und Pflanzenschutz erhöhen den Ertrag.", "Schau auf den obersten Balken."),
	],
	bonus: [
		bonusType(
			"flaeche",
			"Zwei Höfe wollen je 24 Tonnen Getreide ernten. Der Bio-Hof erntet 4 Tonnen je Hektar, der andere 6. Wie viele Hektar mehr braucht der Bio-Hof hier?",
			["2", "2 ha", "2ha", "2 Hektar"],
			"Für 24 Tonnen braucht der Bio-Hof 24 geteilt durch 4, also 6 Hektar. Der andere braucht 4 Hektar. Der Unterschied beträgt hier 2 Hektar.",
			"Berechne zuerst für jeden Hof die Fläche. Vergleiche dann beide Flächen.",
		),
		bonusTap(
			"einkauf",
			"Du erkennst Bio-Karotten am EU-Bio-Siegel. Welche zwei Angaben brauchst du zusätzlich, um kurze Wege und die passende Jahreszeit zu prüfen?",
			["Farbe des Siegels", "Ort des Anbaus", "Preis pro Kilo", "Erntezeit in der Region"],
			[1, 3],
			"Der Anbauort hilft beim Einschätzen des Wegs. Die Erntezeit in der Region zeigt, wann Karotten hier Saison haben. Siegel und Preis verraten beides nicht.",
			"Woher kommt das Gemüse? Wann wird es bei euch geerntet?",
		),
	],
	jobs: ["Stelle Vorteile und Nachteile beider Arten der Landwirtschaft gegenüber.", "Nur noch Bio in der Mensa? Nimm Stellung: Umwelt, Region, Preis."],
	starts: ["Konventionelle Betriebe …", "Bio-Höfe …", "Ich finde, die Mensa …"],
	topic: "Zwei Höfe im Vergleich",
	note: "Blumen im Feld, Hühner im Freien.",
};

export const FARM: StudioLesson[] = [rural, weather, earth, factors, regions, organic];
