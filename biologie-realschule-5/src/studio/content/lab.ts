// The laboratory: tools, observing, experiments, the microscope, models,
// sources and fair decisions.
import {
	armModel,
	cress,
	FOCUS,
	leaves,
	microscope,
	slide,
	sources,
	tools,
	wolfCase,
} from "../scenes/lab";
import type { StudioLesson } from "../types";
import { c, choice, mark, mixer, order, place, spot, talk, tap, tune, type } from "./make";

const devices: StudioLesson = {
	id: "b5-geraete",
	picture: tools,
	explore: {
		kind: "beats",
		calls: ["Länge messen", "Masse wiegen", "Temperatur messen", "Zeit stoppen", "Vergrößern"],
		captions: [
			"Der *Meterstab* misst die Länge: Die Bohne ist 12 cm hoch.",
			"Die *Waage* misst die Masse: Die Samen wiegen 5 g.",
			"Das *Thermometer* misst die Temperatur: Das Wasser hat 22 °C.",
			"Die *Stoppuhr* misst die Zeit: 30 s sind vergangen.",
			"Die *Lupe* misst nichts. Sie vergrößert den Samen.",
		],
	},
	finalLook: "all",
	hook: "Unser Labortisch ist bereit. Probier die Geräte der Reihe nach aus!",
	found: "Messgeräte liefern einen Wert mit *Einheit*. Die Lupe vergrößert nur.",
	pieces: [
		{
			title: "Messgeräte: Zahl und Einheit",
			text: "Ein *Messgerät* liefert einen Wert. Erst mit der Einheit ist er eindeutig: 14 mm sind etwas anderes als 14 cm.",
			chips: [
				[c("tool", "Meterstab", "Länge"), c("plain", "cm, m")],
				[c("tool", "Waage", "Masse"), c("plain", "g")],
				[c("tool", "Thermometer", "Temperatur"), c("plain", "°C")],
				[c("tool", "Stoppuhr", "Zeit"), c("plain", "s, min")],
			],
		},
		{
			title: "Gefäße für jeden Zweck",
			text: "In der flachen *Petrischale* liegen Proben gut sichtbar. Im *Reagenzglas* beobachtest du Flüssigkeiten. Der enge Hals des *Erlenmeyerkolbens* hilft beim Schwenken: Nichts wird verschüttet.",
			chips: [
				[c("water", "Petrischale", "flach")],
				[c("water", "Reagenzglas", "schmal")],
				[c("water", "Erlenmeyerkolben", "enger Hals")],
			],
		},
		{
			title: "Genau hinsehen",
			text: "Die *Lupe* vergrößert kleine Dinge direkt in deiner Hand. In der *Präparierwanne* untersuchst du Blüten sicher mit dem Präparierbesteck.",
			chips: [
				[c("tool", "Lupe", "vergrößert"), c("plant", "Samen, Blattadern")],
				[c("tool", "Präparierwanne", "sichere Unterlage"), c("plant", "Blüten")],
			],
		},
		{
			title: "Richtig ablesen",
			text: "Schau gerade auf die Skala, auf *Augenhöhe*. Halte den Arbeitsplatz trocken und sauber. So vermeidest du Messfehler.",
			look: "3",
		},
	],
	rounds: [
		place(
			"rows",
			"Welches Gerät holst du?",
			"Lege zu jeder Aufgabe das passende Gerät.",
			[
				["laenge", "Wie lang ist die Keimpflanze?", "plant"],
				["samen", "Samen flach auslegen", "plant"],
				["wasser", "Wie warm ist das Wasser?", "water"],
				["masse", "Wie schwer sind zehn Samen?", "plant"],
				["zeit", "Wie lange dauert es?", "mind"],
			],
			[
				["Meterstab", "laenge", "Der Meterstab misst Längen in Zentimetern."],
				["Petrischale", "samen", "Die Petrischale ist ein flaches Gefäß. Sie misst nichts."],
				["Thermometer", "wasser", "Das Thermometer zeigt Grad Celsius an."],
				["Waage", "masse", "Die Waage zeigt Gramm an."],
				["Stoppuhr", "zeit", "Die Stoppuhr zählt Sekunden und Minuten."],
			],
			"Der Tisch ist fertig gedeckt für jede Untersuchung.",
		),
		place(
			"boxes",
			"Messen oder nur benutzen?",
			"Welche Geräte liefern einen Wert mit Einheit?",
			[
				["mess", "Messgerät", "tool"],
				["labor", "Laborgerät", "water"],
			],
			[
				["Thermometer", "mess", "Es zeigt einen Wert in °C."],
				["Waage", "mess", "Sie zeigt einen Wert in Gramm."],
				["Stoppuhr", "mess", "Sie zeigt einen Wert in Sekunden."],
				["Reagenzglas", "labor", "Es hält eine Flüssigkeit, zeigt aber keinen Wert."],
				["Petrischale", "labor", "Darin liegen Proben. Ein Wert steht nirgends."],
				["Lupe", "labor", "Sie vergrößert nur. Eine Zahl bekommst du nicht."],
			],
			"Messgeräte erkennst du an der Einheit.",
		),
		mixer(
			"Das Protokoll reparieren",
			"In diesem Protokoll stecken Fehler. Stell jede Zeile richtig ein.",
			null,
			[
				[
					"Ich lese das Thermometer",
					[
						["auf Augenhöhe", "Von vorn siehst du genau, wo die Säule endet.", true],
						["schräg von oben", "Von oben sieht der Wert anders aus, als er ist."],
						["von weit weg", "Aus der Ferne erkennst du die Striche nicht."],
					],
					"ab.",
				],
				[
					"Das Wasser hat 22",
					[
						["°C", "Jetzt weiß jeder, was die 22 bedeutet.", true],
						["cm", "Zentimeter gehören zu einer Länge."],
						["(ohne Einheit)", "22 was? Ohne Einheit bleibt der Wert unklar."],
					],
				],
				[
					"Mein Arbeitsplatz ist",
					[
						["trocken und sauber", "So wird keine Probe verfälscht.", true],
						["voller Wassertropfen", "Wasser kann Proben und Messwerte verfälschen."],
					],
				],
			],
			"So kann jeder deine Messung nachvollziehen.",
		),
	],
	tips: [
		"Die Samen sollen nebeneinander liegen. Welches Gefäß ist flach?",
		"Gramm ist die Einheit für die Masse.",
		"14 Millimeter oder 14 Zentimeter? Was fehlt?",
	],
	own: choice(
		"t4",
		"Du willst eine Flüssigkeit kräftig schwenken, ohne etwas zu verschütten. Was nimmst du?",
		"den Erlenmeyerkolben",
		[
			["die Petrischale", "Aus der flachen Schale schwappt alles heraus."],
			["die Präparierwanne", "Darin untersuchst du feste Teile wie Blüten."],
		],
		"Der enge Hals hält die Flüssigkeit beim Schwenken zurück.",
		"Achte auf die Form: Welches Gefäß ist oben eng?",
	),
	bonus: [
		type(
			"seeds",
			"Zehn Bohnensamen wiegen zusammen 5 g.\nIn einer Tüte sind 60 g Bohnensamen.\nWie viele Samen sind das ungefähr?",
			["120", "120 Samen", "120 Bohnen", "120 Bohnensamen", "120 Stück", "ungefähr 120", "etwa 120"],
			"5 g passen 12-mal in 60 g. 12 · 10 Samen sind 120 Samen.",
			"Wie oft passen 5 g in 60 g? Jedes Mal sind es zehn Samen.",
		),
		tap(
			"soak",
			"Romy legt eine Bohne in Wasser. Sie will wissen, wie viel Wasser die Bohne in einer Stunde aufnimmt.\nWelche zwei Messgeräte braucht sie?",
			["Meterstab", "Waage", "Lupe", "Stoppuhr", "Thermometer"],
			[1, 3],
			"Romy wiegt die Bohne vorher und nachher. Der Unterschied ist das Wasser. Die Stoppuhr zeigt, wann die Stunde um ist.",
			"Das aufgenommene Wasser macht die Bohne schwerer. Und woher weiß Romy, wann die Stunde um ist?",
		),
	],
	again: "Die drei Untersuchungen noch einmal lesen",
	jobs: [
		"Nenne für A, B und C je ein Gerät und, wenn gemessen wird, die Einheit.",
		"Erkläre an der Fehlerquelle zwei Regeln für zuverlässige Messwerte.",
	],
	starts: ["Für Untersuchung A passt …", "Die Einheit ist …", "Hier wird nicht gemessen, denn …"],
	note: "12 cm, 5 g, 22 °C, 30 s: Immer mit Einheit!",
};

const observe: StudioLesson = {
	id: "b5-beobachten-vergleichen",
	picture: leaves,
	explore: {
		kind: "finds",
		spots: [
			{ id: "rand", x: 124, y: 160, r: 40, label: "Rand von Blatt 1", ask: "Rand von Blatt 1:", answer: "tief *gebuchtet*." },
			{ id: "glatt", x: 684, y: 190, r: 40, label: "Rand von Blatt 2", ask: "Rand von Blatt 2:", answer: "*glatt* bis leicht gewellt." },
			{ id: "stiel", x: 200, y: 344, r: 36, label: "Stiel von Blatt 1", ask: "Stiel von Blatt 1:", answer: "sehr *kurz*." },
			{ id: "adern", x: 560, y: 200, r: 40, label: "Blattfläche von Blatt 2", ask: "Fläche von Blatt 2:", answer: "deutliche *Seitenadern*." },
		],
	},
	finalLook: "0 rand glatt stiel adern",
	hook: "Zwei Blätter vom Waldrand. Tipp an, was du genau anschauen willst!",
	found: "Blatt 1 stammt von der *Stieleiche*, Blatt 2 von der *Rotbuche*.",
	pieces: [
		{
			title: "Beobachten",
			text: "Du beschreibst nur, was du wirklich wahrnimmst. Dabei helfen feste *Kriterien* wie Blattform, Blattrand oder Fellfarbe.",
			chips: [[c("plant", "Der Rand ist gebuchtet.", "Beobachtung")]],
		},
		{
			title: "Deuten und urteilen ist etwas anderes",
			text: "Eine Vermutung ist schon eine *Deutung*. Ein Gefallen ist ein *Urteil*. Beides gehört nicht in die Beobachtung.",
			chips: [
				[c("mind", "Das Tier hat Angst.", "Deutung")],
				[c("body", "Blatt 1 ist viel hübscher.", "Urteil")],
			],
		},
		{
			title: "Fair vergleichen",
			text: "Prüfe bei beiden Lebewesen *dieselben Kriterien*. Halte fest, was gleich ist und was sich unterscheidet.",
			chips: [
				[c("tool", "Blattrand", "Kriterium"), c("plant", "gebuchtet"), c("plant", "glatt")],
			],
		},
		{
			title: "Bestimmen",
			text: "In einer *Bestimmungshilfe* gleichst du Merkmal für Merkmal mit Bildern ab. Am Ende kennst du den Namen und prüfst, ob der Lebensraum passt.",
			look: "0 rand glatt stiel adern",
		},
	],
	rounds: [
		spot(
			"Merkmale zeigen",
			"Tipp im Bild an, was gesucht ist.",
			"0",
			[
				["rand", 124, 160, "linker Rand von Blatt 1", 40],
				["stiel", 200, 344, "unteres Ende von Blatt 1", 36],
				["adern", 560, 200, "Fläche von Blatt 2", 40],
				["glatt", 684, 190, "rechter Rand von Blatt 2", 40],
			],
			[
				["der gebuchtete Blattrand", "rand", "Buchten sind tiefe Einschnitte am Rand."],
				["deutliche Seitenadern", "adern", "Seitenadern laufen über die Blattfläche von Blatt 2."],
				["der sehr kurze Blattstiel", "stiel", "Der Stiel sitzt ganz unten am Blatt."],
				["der glatte Blattrand", "glatt", "Welcher Rand hat keine Buchten?"],
			],
			"Diese Merkmale kann jeder nachprüfen.",
		),
		place(
			"boxes",
			"Beobachtung oder nicht?",
			"Was kannst du wirklich sehen oder nachmessen?",
			[
				["beob", "Beobachtung", "plant"],
				["deut", "Deutung oder Urteil", "mind"],
			],
			[
				["Der Stiel ist kurz.", "beob", "Das kannst du sehen und messen."],
				["Das Blatt ist hübsch.", "deut", "Was hübsch ist, findet jeder anders."],
				["Das Blatt ist 9 cm lang.", "beob", "Das kannst du nachmessen."],
				["Der Hase hat Angst.", "deut", "Angst siehst du nicht. Du schließt sie aus dem Verhalten."],
				["Der Hase duckt sich.", "beob", "Das siehst du direkt."],
				["Die Form ist langweilig.", "deut", "Langweilig ist ein Urteil."],
			],
			"Beobachtungen kann jeder nachprüfen.",
		),
		place(
			"steps",
			"Einen Baum bestimmen",
			"Bring die Schritte in die richtige Reihenfolge.",
			[
				["s1", "zuerst", "tool"],
				["s2", "dann", "tool"],
				["s3", "danach", "tool"],
				["s4", "zum Schluss", "tool"],
			],
			[
				["Merkmale am Blatt anschauen", "s1", "Ohne Merkmale kannst du nichts vergleichen."],
				["mit den Bildern der Hilfe abgleichen", "s2", "Dafür musst du die Merkmale schon kennen."],
				["den Namen der Art notieren", "s3", "Der Name ergibt sich erst aus dem Abgleich."],
				["prüfen, ob der Standort passt", "s4", "Das geht erst, wenn du die Art kennst."],
			],
			"Schritt für Schritt vom Blatt zum Namen.",
		),
	],
	tips: [
		"Ein Vergleich ist nur fair, wenn du überall auf dasselbe achtest.",
		"Kann man den Blattrand und den Stiel nachprüfen?",
		"Würde das jeder genauso sehen?",
	],
	own: choice(
		"t3",
		"Ein Blatt hat einen tief gebuchteten Rand und einen sehr kurzen Stiel. Wozu passt das?",
		"Stieleiche",
		[
			["Rotbuche", "Die Rotbuche hat einen glatten bis leicht gewellten Rand."],
			["Das lässt sich nie sagen.", "Mit einer Bestimmungshilfe schon."],
		],
		"Buchten und kurzer Stiel sind typische Merkmale der Stieleiche.",
		"Schau im Material nach: Welches der beiden Blätter passt zu dieser Beschreibung?",
	),
	bonus: [
		choice(
			"notes",
			"Eichhörnchen: rotbraunes Fell, tagsüber unterwegs, frisst Nüsse\nIgel: lebt in der Hecke, nachts unterwegs, etwa 1 kg schwer\nWas kannst du mit diesen Notizen fair vergleichen?",
			"wann sie unterwegs sind",
			[
				["was die beiden fressen", "Beim Igel steht nichts über das Futter."],
				["wo die beiden leben", "Beim Eichhörnchen steht kein Lebensraum."],
				["wie schwer die beiden sind", "Beim Eichhörnchen steht kein Gewicht."],
			],
			"Nur zu diesem Kriterium steht bei beiden Tieren etwas. Für die anderen musst du weiter beobachten.",
			"Zu welchem Kriterium steht bei beiden Tieren etwas?",
		),
		choice(
			"key",
			"Schritt 1: Glatter Rand? Dann ist es die Rotbuche. Buchten im Rand? Geh zu Schritt 2.\nSchritt 2: Stiel kürzer als 1 cm? Dann ist es die Stieleiche. Stiel länger? Dann ist es die Traubeneiche.\nDein Blatt hat Buchten und einen 2 cm langen Stiel. Welcher Baum ist es?",
			"Traubeneiche",
			[
				["Stieleiche", "Die Buchten passen. Miss den Stiel noch einmal."],
				["Rotbuche", "Die Rotbuche scheidet schon bei Schritt 1 aus: Ihr Rand ist glatt."],
			],
			"Buchten führen zu Schritt 2. 2 cm sind mehr als 1 cm, also ist es die Traubeneiche.",
			"Geh Schritt für Schritt vor: erst der Rand, dann der Stiel.",
		),
	],
	again: "Die Merkmale beider Blätter noch einmal lesen",
	jobs: [
		"Vergleiche beide Blätter. Warum muss die Zusatznotiz weg?",
		"Beschreibe, wie du einen unbekannten Laubbaum bestimmst.",
	],
	starts: ["Beide Blätter haben …", "Der Blattrand von Blatt 1 ist …, der von Blatt 2 …", "Die Notiz muss weg, weil …"],
	note: "Stieleiche: Buchten, kurzer Stiel. Rotbuche: glatter Rand.",
};

const inquiry: StudioLesson = {
	id: "b5-erkenntnisweg",
	picture: cress,
	explore: {
		kind: "beats",
		calls: ["Frage stellen", "Vermuten", "Versuch starten", "Auswerten"],
		captions: [
			"*Frage:* Braucht Kresse Licht, um zu keimen?",
			"*Hypothese:* Auch im Dunkeln keimen feuchte Samen.",
			"*Untersuchung:* Beide Schalen sind gleich feucht und gleich warm. Nur das Licht ist anders.",
			"*Auswertung:* In beiden Schalen sind Samen gekeimt. Die Hypothese passt.",
		],
	},
	finalLook: "4",
	hook: "Zwei Schalen mit Kressesamen stehen bereit. Was wollen wir herausfinden?",
	found: "Kresse keimt auch im Dunkeln. Dort bleibt sie aber blass und wird lang.",
	pieces: [
		{
			title: "Vier Phasen, ein Weg",
			text: "Naturwissenschaftlerinnen und Naturwissenschaftler gehen in festen Phasen vor.",
			chips: [
				[c("mind", "Beobachtung und Frage", "1")],
				[c("mind", "Hypothese", "2")],
				[c("tool", "Untersuchung planen und durchführen", "3")],
				[c("plant", "Daten auswerten", "4")],
			],
		},
		{
			title: "Hypothese",
			text: "Eine *Hypothese* ist eine begründete Vermutung. Ob sie stimmt, zeigt erst die Untersuchung.",
			look: "2",
		},
		{
			title: "Nur eine Sache ändern",
			text: "Im *Experiment* veränderst du genau einen Faktor. Alles andere bleibt gleich. Die unveränderte Schale ist die *Vergleichsprobe*.",
			look: "3",
		},
		{
			title: "Nicht jede Frage braucht ein Experiment",
			text: "Manchmal genügt es, genau hinzusehen oder zwei Dinge zu vergleichen.",
			chips: [
				[c("animal", "Was tut ein Igel nachts?", "Beobachten")],
				[c("animal", "Wie unterscheiden sich zwei Gebisse?", "Vergleichen")],
				[c("plant", "Wächst eine Bohne ohne Wasser?", "Experimentieren")],
			],
		},
	],
	rounds: [
		place(
			"steps",
			"Den Weg legen",
			"Bring die vier Phasen in die richtige Reihenfolge.",
			[
				["s1", "Phase 1", "mind"],
				["s2", "Phase 2", "mind"],
				["s3", "Phase 3", "tool"],
				["s4", "Phase 4", "plant"],
			],
			[
				["Keimt Kresse auch ohne Licht?", "s1", "Am Anfang steht eine Frage."],
				["Ich vermute: Ja, wenn sie feucht ist.", "s2", "Die Vermutung folgt auf die Frage, noch vor dem Versuch."],
				["Eine Schale hell, eine dunkel aufstellen", "s3", "Den Versuch planst du, wenn die Vermutung steht."],
				["Gekeimte Samen zählen und vergleichen", "s4", "Zählen kannst du erst nach dem Versuch."],
			],
			"Frage, Hypothese, Untersuchung, Auswertung.",
		),
		mixer(
			"Den Versuch retten",
			"In Schale 2 ist mehr als nur das Licht anders. Mach den Versuch fair.",
			null,
			[
				[
					"Schale 1: feuchtes Wattepad. Schale 2:",
					[
						["feuchtes Wattepad", "Jetzt haben beide gleich viel Wasser.", true],
						["trockenes Wattepad", "Dann fehlt auch das Wasser. Woran läge es, wenn nichts keimt?"],
					],
				],
				[
					"Schale 1: 22 °C. Schale 2:",
					[
						["15 °C", "Dann ist auch die Temperatur anders."],
						["22 °C", "Gleiche Wärme für beide Schalen.", true],
					],
				],
				[
					"Schale 1: im Licht. Schale 2:",
					[
						["auch im Licht", "Dann ist gar nichts anders. Was willst du herausfinden?"],
						["lichtdicht abgedeckt", "Das ist die eine Bedingung, die du änderst.", true],
					],
				],
				[
					"Schale 1: 20 Samen. Schale 2:",
					[
						["20 Samen", "So kannst du die gekeimten Samen vergleichen.", true],
						["5 Samen", "Mit verschieden vielen Samen ist der Vergleich unfair."],
					],
				],
			],
			"Jetzt zeigt der Versuch nur die Wirkung des Lichts.",
		),
		place(
			"boxes",
			"Welche Methode passt?",
			"Ordne jede Frage der passenden Methode zu.",
			[
				["b", "Beobachten", "animal"],
				["v", "Vergleichen", "tool"],
				["e", "Experimentieren", "plant"],
			],
			[
				["Wie viele Blütenblätter hat ein Scharbockskraut?", "b", "Hier genügt genaues Hinsehen."],
				["Wächst eine Bohne mit Wasser besser als ohne?", "e", "Du änderst eine Bedingung: das Wasser."],
				["Worin unterscheiden sich Hundezähne und Rinderzähne?", "v", "Du prüfst zwei Gebisse nach denselben Kriterien."],
				["Wann verlässt der Igel sein Versteck?", "b", "Du schaust zu und veränderst nichts."],
				["Keimen Samen bei Kälte langsamer?", "e", "Du änderst eine Bedingung: die Temperatur."],
			],
			"Erst die Frage, dann die Methode.",
		),
	],
	tips: [
		"Sie steht vor dem Versuch und ist noch nicht bewiesen.",
		"Es geht um zwei Tiere und dasselbe Merkmal.",
		"Wie viele Bedingungen sind in Schale 2 anders?",
	],
	own: tap(
		"t2",
		"Tipp die Hypothese an.",
		["Keimen Samen bei Kälte?", "Ich vermute, bei 5 °C keimen weniger Samen als bei 20 °C.", "Ich lege je 20 Samen aus.", "Nach drei Tagen sind 18 gekeimt."],
		[1],
		"Eine Hypothese ist eine begründete Vermutung. Die anderen Sätze sind Frage, Durchführung und Ergebnis.",
		"Suche den Satz, den der Versuch erst noch prüfen soll.",
	),
	bonus: [
		choice(
			"result",
			"Hypothese: Ohne Licht keimt keine Kresse.\nHelle Schale: 18 von 20 Samen sind gekeimt.\nDunkle Schale: 17 von 20 Samen sind gekeimt.\nWas schließt du daraus?",
			"Die Hypothese ist widerlegt.",
			[
				["Die Hypothese stimmt.", "Dann dürfte im Dunkeln kein einziger Samen keimen."],
				["Das Licht war in beiden Schalen gleich.", "Eine Schale stand hell, die andere dunkel."],
				["Der Versuch ist ungültig.", "Nur das Licht war verschieden. Der Versuch war fair."],
			],
			"Im Dunkeln sind 17 Samen gekeimt, fast so viele wie im Licht. Auch eine falsche Hypothese bringt dich weiter.",
			"Was müsste in der dunklen Schale passieren, wenn die Hypothese stimmt?",
		),
		choice(
			"pair",
			"Malik fragt: Brauchen Bohnen Wärme zum Keimen?\nSchale 1: 22 °C, feucht, dunkel, 20 Samen\nWelche Schale 2 passt dazu?",
			"8 °C, feucht, dunkel, 20 Samen",
			[
				["8 °C, trocken, dunkel, 20 Samen", "Jetzt ist auch das Wasser anders."],
				["22 °C, feucht, hell, 20 Samen", "Hier ist das Licht anders. Malik fragt aber nach der Wärme."],
				["8 °C, feucht, dunkel, 5 Samen", "Mit nur 5 Samen kannst du schlecht vergleichen."],
			],
			"Nur die Temperatur ist anders. Dann kommt der Unterschied von der Wärme.",
			"Genau eine Bedingung darf anders sein. Welche will Malik prüfen?",
		),
	],
	again: "Den Plan für die zwei Schalen noch einmal lesen",
	jobs: [
		"Nenne die vier Phasen am Kresse-Beispiel und verbessere Schale 2.",
		"Wähle für drei Fragen die passende Methode und begründe.",
	],
	starts: ["Zuerst steht die Frage: …", "Meine Hypothese lautet: …", "In Schale 2 ändere ich …"],
	note: "Kresse keimt auch im Dunkeln. Nur das Licht war anders!",
};

const lens = ["4", "10", "40"].map(Number);
const eye = [5, 10];
const sharp = (s: number[]): boolean => s[3] === FOCUS[s[2]];
const zoom = (s: number[]): number => eye[s[1]] * lens[s[2]];
const micro: StudioLesson = {
	id: "b5-mikroskop",
	picture: microscope,
	explore: {
		kind: "finds",
		spots: [
			{ id: "oku", x: 192, y: 40, r: 34, label: "Rohr ganz oben", ask: "Oben:", answer: "das *Okular*. Hier schaust du hinein." },
			{ id: "obj", x: 192, y: 182, r: 34, label: "kurze Linsen über dem Präparat", ask: "Über dem Präparat:", answer: "das *Objektiv*. Es entwirft das vergrößerte Bild." },
			{ id: "tisch", x: 118, y: 246, r: 34, label: "Platte mit dem Glasplättchen", ask: "In der Mitte:", answer: "der *Objekttisch*. Klemmen halten das Präparat." },
			{ id: "trieb", x: 292, y: 296, r: 34, label: "Rad an der Seite", ask: "An der Seite:", answer: "*Grobtrieb* und *Feintrieb*. Damit stellst du scharf." },
			{ id: "licht", x: 192, y: 334, r: 34, label: "Fuß mit der Lampe", ask: "Unten:", answer: "die *Lichtquelle*. Das Licht scheint durch das Präparat." },
		],
	},
	finalLook: "0",
	hook: "Rechts siehst du, was das Mikroskop zeigt. Tipp seine Teile an!",
	found: "Das Licht geht durch das Präparat, dann durch *Objektiv* und *Okular* in dein Auge.",
	pieces: [
		{
			title: "Zweimal vergrößert",
			text: "Erst vergrößert das *Objektiv*, dann das *Okular*. Deshalb rechnest du mal.",
			chips: [
				[c("tool", "10", "Okular"), c("plain", "·"), c("tool", "40", "Objektiv"), c("plain", "="), c("light", "400-fach", "Gesamtvergrößerung")],
			],
		},
		{
			title: "Immer klein anfangen",
			text: "Dreh zuerst das kleinste Objektiv ein. Stell mit dem *Grobtrieb* scharf und achte dabei von der Seite auf den Abstand.",
			look: "a0 b1 c0 d6",
		},
		{
			title: "Dann erst stärker",
			text: "Bei starker Vergrößerung ist kaum Platz über dem Glas. Dreh nur noch am *Feintrieb*, sonst bricht das Deckgläschen.",
			look: "a0 b1 c2 d10",
		},
		{
			title: "Ein Frischpräparat",
			text: "Ein dünnes Zwiebelhäutchen kommt in einen Wassertropfen auf den *Objektträger*. Senk das *Deckgläschen* schräg ab. So bleiben keine Luftblasen.",
			picture: slide,
		},
	],
	rounds: [
		tune(
			"Selbst mikroskopieren",
			"Stell das Mikroskop ein. Drück „Passt so“, wenn der Auftrag erfüllt ist.",
			[
				{ id: "a", label: "Präparat", stops: ["Zwiebelhaut", "Mundschleimhaut"] },
				{ id: "b", label: "Okular", stops: ["5-fach", "10-fach"] },
				{ id: "c", label: "Objektiv", stops: ["4-fach", "10-fach", "40-fach"] },
				{ id: "d", label: "Triebrad", stops: Array.from({ length: 11 }, (_, i) => `Stellung ${i}`), slider: true },
			],
			[0, 0, 0, 2],
			(s) => `${eye[s[1]]} · ${lens[s[2]]} = ${zoom(s)}-fach. ${s[2] === 2 && s[3] > 8 ? "Das Objektiv stößt ans Glas!" : sharp(s) ? "Das Bild ist scharf." : "Das Bild ist unscharf."}`,
			[
				["Übersicht: Zeig die Zwiebelhaut scharf bei 40-fach.", (s) => s[0] === 0 && zoom(s) === 40 && sharp(s), "Du brauchst 10 · 4. Dreh dann am Triebrad, bis die Zellwände klar sind."],
				["Jetzt stärker: Zeig eine Zwiebelzelle scharf bei 400-fach.", (s) => s[0] === 0 && zoom(s) === 400 && sharp(s), "Du brauchst 10 · 40. Dreh vorsichtig nach."],
				["Wechsle das Präparat: Zeig die Mundschleimhaut scharf.", (s) => s[0] === 1 && sharp(s), "Wähle die Mundschleimhaut und stell das Bild scharf."],
			],
			"Zwiebelzellen sind eckig, die Zellen aus dem Mund rundlich.",
		),
		place(
			"steps",
			"Ein Frischpräparat herstellen",
			"Bring die Arbeitsschritte in die richtige Reihenfolge.",
			[
				["s1", "zuerst", "tool"],
				["s2", "dann", "tool"],
				["s3", "danach", "tool"],
				["s4", "zum Schluss", "tool"],
			],
			[
				["Wassertropfen auf den Objektträger geben", "s1", "Das Häutchen soll im Wasser liegen. Was muss also zuerst da sein?"],
				["dünnes Zwiebelhäutchen hineinlegen", "s2", "Das Häutchen kommt in den Wassertropfen."],
				["Deckgläschen schräg absenken", "s3", "Das Deckgläschen deckt das fertige Häutchen ab."],
				["mit dem kleinsten Objektiv anschauen", "s4", "Angeschaut wird erst das fertige Präparat."],
			],
			"Dein Präparat ist fertig, ganz ohne Luftblasen.",
		),
		mark(
			"notes",
			"Drei Fehler im Protokoll",
			"Welche drei Notizen beschreiben einen Fehler?",
			[
				["Ich habe sofort das 40-fach-Objektiv gewählt.", "Man beginnt mit dem kleinsten Objektiv.", true],
				["Das Präparat lag auf dem Objekttisch.", "Das ist richtig so."],
				["Ich habe am Grobtrieb nach oben gedreht.", "Bei starker Vergrößerung nimmt man nur den Feintrieb.", true],
				["Dabei habe ich nur durchgeschaut.", "Beim Annähern schaut man von der Seite auf den Abstand.", true],
				["Die Klemmen hielten das Glas fest.", "So verrutscht nichts. Das ist richtig."],
			],
			"Jeder dieser Fehler kann Glas und Linse beschädigen.",
		),
	],
	tips: [
		"Beide Linsen vergrößern nacheinander. Rechnest du plus oder mal?",
		"Rechne 10 · 4.",
		"Was wird unter dem flachen Glas eingeschlossen?",
	],
	own: choice(
		"t3",
		"Warum ist das 40-fach-Objektiv am Anfang gefährlich?",
		"Es steht sehr dicht über dem Deckgläschen und kann es zerdrücken.",
		[
			["Es wird sehr heiß.", "Eine Linse heizt nicht."],
			["Es verkleinert das Bild.", "Es vergrößert am stärksten."],
		],
		"Deshalb stellst du erst mit dem kleinsten Objektiv scharf.",
		"Wie viel Platz bleibt zwischen der Linse und dem Präparat?",
	),
	bonus: [
		tap(
			"pair",
			"Du sollst eine Zelle 200-fach vergrößern.\nWelche zwei Linsen setzt du ein?",
			["5-fach-Okular", "10-fach-Okular", "4-fach-Objektiv", "10-fach-Objektiv", "40-fach-Objektiv"],
			[0, 4],
			"5 · 40 = 200. Mit dem 10-fach-Okular kommst du nur auf 40-, 100- oder 400-fach.",
			"Rechne die Paare durch: Okular mal Objektiv.",
		),
		order(
			"focus",
			"Das Präparat liegt schon auf dem Objekttisch. Du willst eine Zelle 400-fach sehen.\nTipp die Schritte in der richtigen Reihenfolge an.",
			[
				"das kleinste Objektiv eindrehen",
				"mit dem Grobtrieb scharf stellen",
				"das 40-fach-Objektiv eindrehen",
				"nur noch mit dem Feintrieb nachstellen",
			],
			"Erst klein und grob, dann stark und fein. So bleibt das Deckgläschen heil.",
			"Mit welchem Objektiv fängst du immer an? Und welches Triebrad ist bei starker Vergrößerung erlaubt?",
		),
	],
	again: "Die Mikroskopdaten noch einmal lesen",
	jobs: [
		"Beschreibe in Schritten: Präparat herstellen und mit 4-fach scharf stellen.",
		"Warum ist der Protokollfehler gefährlich? Korrigiere das Vorgehen.",
	],
	starts: ["Zuerst gebe ich …", "Dann senke ich …", "Am Mikroskop beginne ich mit …"],
	note: "Zwiebelhaut, 10 · 4 = 40-fach. Wie eine Mauer aus Zellen!",
};

const models: StudioLesson = {
	id: "b5-modelle-protokolle",
	picture: armModel,
	explore: {
		kind: "beats",
		calls: ["Vorn ziehen", "Hinten ziehen", "Was fehlt dem Modell?"],
		captions: [
			"Das vordere Gummiband zieht und die Leiste geht hoch. Im echten Arm zieht ein *Muskel*.",
			"Das hintere Band zieht den Arm wieder gerade. Auch das macht im echten Arm ein Muskel.",
			"Holz und Gummi leben nicht. Sie haben keine *Zellen*, wachsen nicht und heilen nicht.",
		],
	},
	finalLook: "3",
	hook: "Links ein Modell aus Holz und Gummi, rechts ein Arm. Zieh an den Bändern!",
	found: "Das Modell zeigt die Bewegung richtig. Lebendig ist es nicht.",
	pieces: [
		{
			title: "Wozu Modelle?",
			text: "Ein *Modell* zeigt, was zu groß, zu klein oder verborgen ist. Es ist vereinfacht.",
			chips: [
				[c("body", "Bänder ziehen wie Muskeln", "Analogie")],
				[c("tool", "Holz hat keine Zellen", "Grenze")],
			],
		},
		{
			title: "Analogie und Grenze",
			text: "Eine *Analogie* ist eine Gemeinsamkeit mit der Wirklichkeit. Jedes Modell hat aber auch *Grenzen*: Etwas fehlt oder ist aus anderem Material.",
			look: "3",
		},
		{
			title: "Das Protokoll",
			text: "Ein *Protokoll* hat immer dieselben fünf Abschnitte. So kann jeder deinen Versuch nachmachen.",
			chips: [
				[c("mind", "Fragestellung"), c("tool", "Material"), c("tool", "Durchführung")],
				[c("plant", "Beobachtung"), c("light", "Auswertung")],
			],
		},
		{
			title: "Die passende Darstellung",
			text: "Wähle die Form, die deine Ergebnisse am klarsten zeigt.",
			chips: [
				[c("tool", "Tabelle, Säulendiagramm", "Messwerte")],
				[c("plant", "Skizze", "Bauplan")],
				[c("water", "Flussdiagramm", "Ablauf")],
			],
		},
	],
	rounds: [
		place(
			"rows",
			"Modell und Wirklichkeit",
			"Was entspricht welchem Teil im echten Arm?",
			[
				["knochen", "Knochen", "body"],
				["muskel", "Muskel", "body"],
				["gelenk", "Gelenk", "body"],
			],
			[
				["Holzleiste", "knochen", "Die Leiste ist fest und stützt."],
				["Gummiband", "muskel", "Das Band zieht."],
				["Schraube", "gelenk", "An der Schraube dreht sich der Arm."],
			],
			"Das sind die Analogien des Modells.",
		),
		place(
			"steps",
			"Das Protokoll ordnen",
			"Welcher Satz gehört in welchen Abschnitt?",
			[
				["s1", "Fragestellung", "mind"],
				["s2", "Material", "tool"],
				["s3", "Durchführung", "tool"],
				["s4", "Beobachtung", "plant"],
				["s5", "Auswertung", "light"],
			],
			[
				["Wie schnell keimt eine Bohne?", "s1", "Das ist eine Frage."],
				["Samen, Topf, Erde, Meterstab", "s2", "Das ist eine Liste von Dingen."],
				["Samen einlegen, täglich feucht halten", "s3", "Hier steht, was du tust."],
				["Am sechsten Tag kommt der Spross heraus.", "s4", "Hier steht, was du gesehen hast."],
				["Meine Vermutung hat gestimmt.", "s5", "Hier ziehst du einen Schluss."],
			],
			"Beobachtung und Auswertung bleiben getrennt.",
		),
		place(
			"boxes",
			"Welche Darstellung passt?",
			"Ordne zu, wie du es am besten zeigst.",
			[
				["werte", "Tabelle und Diagramm", "tool"],
				["skizze", "Skizze", "plant"],
				["fluss", "Flussdiagramm", "water"],
			],
			[
				["Höhe der Bohne an fünf Tagen", "werte", "Das sind Messwerte."],
				["Bau einer Pflanzenzelle", "skizze", "Hier geht es um den Bauplan."],
				["Ablauf des Keimversuchs", "fluss", "Hier folgt ein Schritt auf den anderen."],
				["Temperatur zu jeder Stunde", "werte", "Das sind Messwerte."],
				["Teile einer Blüte", "skizze", "Hier geht es um den Bauplan."],
			],
			"So sieht man dein Ergebnis auf einen Blick.",
		),
	],
	tips: [
		"Ist ein Modell genau wie das Original oder vereinfacht?",
		"Du hast jeden Tag eine Zahl. Wie zeigst du viele Zahlen übersichtlich?",
		"Was machen Muskeln mit den Knochen? Was machen die Bänder mit dem Holz?",
	],
	own: choice(
		"t3",
		"„Der Spross ist 4 cm lang.“ In welchen Abschnitt des Protokolls gehört das?",
		"Beobachtung",
		[
			["Auswertung", "Dort erklärst du, was das Ergebnis bedeutet."],
			["Durchführung", "Dort steht, was du getan hast."],
		],
		"Gemessen und gesehen: Das ist eine Beobachtung.",
		"Hat jemand hier etwas getan, etwas gemessen oder etwas erklärt?",
	),
	bonus: [
		tap(
			"heart",
			"Malik baut ein Modell vom Herzen: Er drückt einen hohlen Gummiball, und Wasser strömt durch einen Schlauch hinaus.\nWelche zwei Sätze nennen eine Analogie zum echten Herzen?",
			["Der Ball ist innen hohl.", "Der Ball ist aus Gummi.", "Er drückt Flüssigkeit hinaus.", "Eine Hand muss ihn drücken."],
			[0, 2],
			"Auch das Herz ist hohl und pumpt eine Flüssigkeit: das Blut. Gummi und Hand sind Grenzen des Modells, denn das Herz ist ein Muskel und schlägt selbst.",
			"Das Herz ist ein hohler Muskel und pumpt Blut. Was ist beim Ball genauso?",
		),
		choice(
			"growth",
			"Tag 6: 1 cm · Tag 8: 3 cm · Tag 10: 8 cm · Tag 12: 10 cm\nWann ist die Bohne am schnellsten gewachsen?",
			"zwischen Tag 8 und Tag 10",
			[
				["zwischen Tag 6 und Tag 8", "Da sind nur 2 cm dazugekommen."],
				["zwischen Tag 10 und Tag 12", "Am Ende ist sie am höchsten, aber es sind nur 2 cm dazugekommen."],
			],
			"Von 3 cm auf 8 cm sind es 5 cm in zwei Tagen. Im Diagramm ist das der größte Sprung.",
			"Rechne aus, wie viele Zentimeter jedes Mal dazukommen.",
		),
	],
	again: "Den Ablauf des Bohnenversuchs noch einmal lesen",
	jobs: [
		"Zeichne den Bohnenversuch als Flussdiagramm und nenne die fünf Teile eines Protokolls.",
		"Vergleiche Armmodell und echten Arm: zwei Analogien, zwei Grenzen.",
	],
	starts: ["Samen in feuchte Erde legen → …", "Ein Protokoll besteht aus …"],
	note: "Unser Armmodell zieht wie echt. Aber es lebt nicht.",
	ownText: true,
};

const hareSources: StudioLesson = {
	id: "b5-quellen-vortrag",
	picture: sources,
	explore: {
		kind: "choose",
		options: [
			{ text: "Lexikon aufschlagen", say: "Hier stehen Angaben, die man *prüfen* kann: Nahrung, Lebensraum, Körperbau." },
			{ text: "Prospekt lesen", say: "Viele Ausrufezeichen, kein einziger Fakt. Der Prospekt will etwas *verkaufen*." },
		],
	},
	finalLook: "1",
	hook: "Ich halte einen Kurzvortrag über den Feldhasen. Wo finde ich gute Informationen?",
	found: "Eine gute Quelle ist *sachlich*. Werbung will dich zum Kaufen bringen.",
	pieces: [
		{
			title: "Quellen prüfen",
			text: "Stell jeder *Quelle* drei Fragen, bevor du sie nutzt.",
			chips: [
				[c("mind", "Verstehe ich den Text?")],
				[c("mind", "Sind die Bilder eindeutig beschriftet?")],
				[c("mind", "Wer hat das geschrieben?")],
			],
		},
		{
			title: "Wer schreibt?",
			text: "Schulbuch, Museum oder Landesamt sind *fachliche Stellen*. Eine Werbeseite verfolgt ein Verkaufsinteresse.",
			chips: [
				[c("plant", "Schullexikon", "geeignet")],
				[c("body", "Werbeprospekt", "ungeeignet")],
			],
		},
		{
			title: "Der Steckbrief",
			text: "Ordne deine Fakten nach festen Punkten. Das hilft dir auch beim Vortrag.",
			chips: [
				[c("plant", "offene Feldflur", "Lebensraum")],
				[c("plant", "Kräuter, Gräser, Knospen", "Nahrung")],
				[c("animal", "lange Hinterbeine", "Körperbau")],
			],
		},
		{
			title: "Gut begründen",
			text: "„Das stimmt halt“ überzeugt niemanden. Belege deine *Behauptung* mit einem *Fakt* und einem *Beispiel*.",
			chips: [
				[c("mind", "Hecken helfen dem Hasen,", "Behauptung")],
				[c("animal", "weil er Deckung braucht,", "Fakt")],
				[c("plant", "zum Beispiel am Ackerrand.", "Beispiel")],
			],
		},
	],
	rounds: [
		mark(
			"notes",
			"Was gehört in den Steckbrief?",
			"Vier Zettel enthalten Fakten über den Feldhasen. Such sie heraus.",
			[
				["Er lebt in offenen Feldfluren.", "Das ist sein Lebensraum.", true],
				["Das Futter macht jeden Hasen superglücklich!", "Das ist Werbung. Prüfen kann man es nicht."],
				["Er frisst Kräuter, Gräser und Knospen.", "Das ist seine Nahrung.", true],
				["Hasen sind die süßesten Tiere.", "Das ist eine Meinung."],
				["Er hat lange Hinterbeine.", "Das gehört zum Körperbau.", true],
				["Bei Gefahr flieht er sehr schnell.", "Das ist eine Besonderheit.", true],
			],
			"Aus diesen Zetteln wird ein guter Steckbrief.",
		),
		place(
			"boxes",
			"Quelle: ja oder nein?",
			"Welche Quellen taugen für dein Referat?",
			[
				["ja", "geeignet", "plant"],
				["nein", "ungeeignet", "body"],
			],
			[
				["Schulbuch Biologie", "ja", "Fachleute haben es geschrieben und geprüft."],
				["Seite des Landesamts", "ja", "Das ist eine fachliche Stelle."],
				["Infotafel im Museum", "ja", "Museen arbeiten mit Fachleuten."],
				["Anzeige für Hasenfutter", "nein", "Die Anzeige will verkaufen."],
				["Kommentar ohne Namen", "nein", "Du weißt nicht, wer das geschrieben hat."],
			],
			"Gute Quellen nennen, von wem sie stammen.",
		),
		mixer(
			"Eine starke Begründung bauen",
			"Romy will überzeugen: Hecken helfen dem Feldhasen. Bau die Begründung.",
			null,
			[
				[
					"Behauptung:",
					[
						["Hecken am Feldrand helfen dem Feldhasen.", "Klar und deutlich.", true],
						["Hecken sind halt schön.", "Schön ist ein Urteil und hat mit dem Hasen nichts zu tun."],
					],
				],
				[
					"Fakt: Denn",
					[
						["das weiß doch jeder.", "Das ist kein Beleg."],
						["er braucht Deckung vor Füchsen und Greifvögeln.", "Das lässt sich nachprüfen.", true],
						["ich mag Hasen.", "Das ist ein Gefühl, kein Fakt."],
					],
				],
				[
					"Beispiel:",
					[
						["Nach der Ernte findet er in der Hecke Schutz und Kräuter.", "Jetzt kann man es sich vorstellen.", true],
						["Mein Onkel hat auch eine Hecke.", "Das sagt nichts über den Hasen."],
					],
				],
			],
			"Behauptung, Fakt, Beispiel: So überzeugst du.",
		),
	],
	tips: [
		"Eine gute Quelle erklärt. Sie will nichts verkaufen.",
		"Welche Quelle stammt von Fachleuten?",
		"Steht nach der Behauptung noch ein Fakt?",
	],
	own: choice(
		"t3",
		"Unter welchen Punkt im Steckbrief gehört „jagt nachts Insekten“?",
		"Nahrung und Lebensweise",
		[
			["Körperbau", "Dort stehen Merkmale wie Flügel oder Krallen."],
			["Lebensraum", "Dort steht, wo das Tier lebt."],
		],
		"Es geht darum, was das Tier frisst und wann es aktiv ist.",
		"Geht es darum, wie das Tier aussieht, wo es lebt oder was es tut?",
	),
	bonus: [
		choice(
			"match",
			"Behauptung: Der Feldhase ist gut an das Leben auf offenen Feldern angepasst.\nWelcher Fakt stützt genau diese Behauptung?",
			"Er kann sehr schnell fliehen.",
			[
				["Er gehört zu den Säugetieren.", "Das stimmt, aber es sagt nichts über das Leben auf dem Feld."],
				["Er ist das schönste Tier auf dem Feld.", "Das ist ein Urteil und kein Fakt."],
				["Sein Name beginnt mit dem Buchstaben F.", "Das stimmt, hat aber nichts mit der Behauptung zu tun."],
			],
			"Auf offenen Feldern gibt es wenig Deckung. Da hilft es, schnell zu fliehen.",
			"Es reicht nicht, dass ein Satz stimmt. Er muss auch zur Behauptung passen.",
		),
		order(
			"argue",
			"Aus vier Sätzen soll eine starke Begründung werden.\nTipp die Sätze in der richtigen Reihenfolge an.",
			[
				"Hecken sind wichtig für den Igel.",
				"Denn dort findet er Käfer und Verstecke.",
				"In unserem Schulgarten schläft zum Beispiel einer im Laub unter der Hecke.",
				"Deshalb soll die Hecke stehen bleiben.",
			],
			"Behauptung, Fakt, Beispiel, Folgerung: So kann dir jeder folgen.",
			"Zuerst kommt die Behauptung, dann der Fakt, dann das Beispiel. „Deshalb“ steht am Schluss.",
		),
	],
	again: "Die beiden Quellen noch einmal lesen",
	jobs: [
		"Schreib einen Steckbrief zum Feldhasen: Lebensraum, Nahrung, Körpermerkmal.",
		"Begründe: Hecken am Feldrand helfen dem Feldhasen. Mit Fakt und Beispiel.",
	],
	starts: ["Lebensraum: …", "Nahrung: …", "Körpermerkmal: …"],
	note: "Feldhase: Kräuter, offene Felder, lange Hinterbeine.",
};

const wolfDebate: StudioLesson = {
	id: "b5-fakten-bewerten",
	picture: wolfCase,
	explore: {
		kind: "choose",
		options: [
			{ text: "Nichts tun", say: "Ohne Schutz kann der Wolf Schafe reißen. Die Schäferin fürchtet um ihre Herde." },
			{ text: "Elektrozaun aufstellen", say: "Ein *Elektrozaun* hält Wölfe meist fern. Er muss aufgebaut und geprüft werden." },
			{ text: "Zaun und Schutzhunde", say: "*Herdenschutzhunde* helfen zusätzlich. Die Schafe sind besser geschützt, es bleibt aber mehr Arbeit." },
		],
	},
	finalLook: "3",
	hook: "Der Wolf ist zurück in Bayern. Schäferin Lechner macht sich Sorgen. Was könnte sie tun?",
	found: "Zu einem Streit gibt es oft mehr als zwei *Handlungsoptionen*. Jede hat Folgen.",
	pieces: [
		{
			title: "Faktum",
			text: "Ein *Faktum* beschreibt etwas, das du überprüfen kannst.",
			chips: [[c("animal", "Ein Wolf frisst vor allem Rehe, Hirsche und Wildschweine.")]],
		},
		{
			title: "Bewertung",
			text: "Eine *Bewertung* drückt eine Meinung aus. Achte auf Wörter wie „schlecht“, „unbedingt“ oder „auf keinen Fall“. Sie verraten die Absicht.",
			chips: [[c("body", "Der Wolf ist zu gefährlich für unsere Wälder.")]],
		},
		{
			title: "Kriterien helfen entscheiden",
			text: "Mit *objektiven Kriterien* entscheidest du nicht nur nach Gefühl. Das gilt für den Wolf genauso wie für dein Haustier.",
			chips: [
				[c("tool", "Zeit"), c("tool", "Kosten"), c("tool", "Platz")],
				[c("body", "Schaden für Mensch oder Tier")],
			],
		},
		{
			title: "Optionen und Folgen",
			text: "Geh von der Gegenposition aus. Such eine weitere *Handlungsoption* und überleg, was kurz danach passiert.",
			look: "3",
		},
	],
	rounds: [
		place(
			"boxes",
			"Fakt oder Bewertung?",
			"Kannst du es überprüfen oder ist es eine Meinung?",
			[
				["f", "Faktum", "animal"],
				["b", "Bewertung", "body"],
			],
			[
				["In Bayern wurden Wolfsrudel nachgewiesen.", "f", "Nachweise lassen sich prüfen."],
				["Wölfe gehören auf keinen Fall hierher.", "b", "„Auf keinen Fall“ zeigt eine Meinung."],
				["Wölfe fressen Rehe.", "f", "Das kann man untersuchen."],
				["Der Wolf ist das schönste Tier.", "b", "Schönheit empfindet jeder anders."],
				["Ein Hund braucht jeden Tag Auslauf.", "f", "Das lässt sich fachlich belegen."],
				["Kaninchen sind langweilig.", "b", "Das ist ein Urteil."],
			],
			"Wer beides trennt, versteht einen Streit besser.",
		),
		talk(
			"Gespräch auf der Weide",
			"Du bist Romy. Such mit Frau Lechner nach einer Lösung.",
			"lechner",
			"romy",
			[
				[
					"Alle Wölfe müssen weg! Ich habe Angst um meine Schafe.",
					[
						["Ich verstehe Ihre Sorge. Was würde die Herde schützen?", "Du nimmst sie ernst und fragst nach.", true],
						["Wölfe sind aber süß.", "Das ist nur eine Bewertung. Es hilft ihr nicht."],
					],
				],
				[
					"Ein Zaun vielleicht. Aber das kostet Zeit.",
					[
						["Dann lassen Sie es eben.", "So bleibt die Herde ohne Schutz."],
						["Ein Elektrozaun braucht Arbeit, hält aber viele Angriffe ab.", "Du nennst Vorteil und Nachteil.", true],
					],
				],
				[
					"Und wenn ein Wolf doch durchkommt?",
					[
						["Herdenschutzhunde könnten zusätzlich aufpassen.", "Das ist eine weitere Handlungsoption.", true],
						["Das passiert nie.", "Das kannst du nicht versprechen."],
					],
				],
			],
			"Danke, Romy. Den Zaun probiere ich aus.",
			"Ihr habt eine Lösung gefunden, die beiden Seiten hilft.",
		),
		mark(
			"notes",
			"Passt ein Hund zu uns?",
			"Welche drei Kriterien sind objektiv?",
			[
				["Zeit für Auslauf jeden Tag", "Stunden kannst du zählen.", true],
				["Welpen schauen so lieb.", "Das ist ein Gefühl."],
				["Kosten für Futter und Tierarzt", "Kosten kannst du ausrechnen.", true],
				["Alle in der Klasse haben einen.", "Das sagt nichts über eure Familie."],
				["Platz in der Wohnung", "Platz kannst du messen.", true],
			],
			"Gefühle dürfen sein. Entscheiden helfen die Kriterien.",
		),
	],
	tips: [
		"Ein Faktum kann man prüfen. Gefühle spielen keine Rolle.",
		"Kann man einen Nachweis überprüfen?",
		"Was kannst du zählen oder ausrechnen?",
	],
	own: tap(
		"t1",
		"Welcher Teil des Satzes ist eine Bewertung?",
		["Herdenschutzhunde", "bewachen die Schafe", "und sind die besten Hunde der Welt."],
		[2],
		"„Die besten der Welt“ ist ein Urteil. Dass sie Schafe bewachen, lässt sich prüfen.",
		"Welchen Teil kannst du nicht überprüfen?",
	),
	bonus: [
		choice(
			"headline",
			"„Böser Wolf schlägt wieder zu! Zwei arme Schafe tot!“\nWelcher Satz sagt dasselbe, aber neutral?",
			"Ein Wolf hat zwei Schafe gerissen.",
			[
				["Leider sind wieder zwei Schafe tot.", "„Leider“ bewertet, und der Wolf fehlt."],
				["Ein grausamer Wolf hat zwei Schafe gerissen.", "„Grausam“ ist eine Bewertung."],
				["Wölfe reißen viel zu viele Schafe.", "„Viel zu viele“ ist ein Urteil. In der Meldung geht es um zwei Schafe."],
			],
			"Der Satz nennt nur, was man überprüfen kann. „Böse“ und „arm“ fallen weg.",
			"Streich in Gedanken alle Wörter, die ein Gefühl oder ein Urteil zeigen.",
		),
		choice(
			"family",
			"Familie Berger hat am Tag 1 Stunde Zeit und im Monat 60 € für ein Heimtier.\nHund: 2 Stunden, 90 €\nKatze: 1 Stunde, 80 €\nZwei Meerschweinchen: 45 Minuten, 50 €\nWas spricht gegen Katze und Hund?",
			"Katze: Geld. Hund: Zeit und Geld.",
			[
				["Katze: Zeit. Hund: Geld.", "Für die Katze reicht die Stunde genau."],
				["Katze: Zeit und Geld. Hund: Zeit.", "Für die Katze reicht die Stunde. Und der Hund kostet mehr als 60 €."],
				["Katze: nichts. Hund: Zeit und Geld.", "80 € sind mehr als 60 €."],
			],
			"Die Katze ist zu teuer, der Hund braucht zu viel Zeit und Geld. Nur die Meerschweinchen passen nach beiden Kriterien.",
			"Prüf bei jedem Tier beide Kriterien einzeln: erst die Zeit, dann das Geld.",
		),
	],
	again: "Die Aussagen A und B noch einmal lesen",
	jobs: [
		"Trenne Aussage A und B. Nenne drei Kriterien für ein Kaninchen als Heimtier.",
		"Geh von der Forderung der Schäferin aus: andere Option und eine Folge.",
	],
	starts: ["Aussage A ist …, weil …", "Aussage B ist …, weil …", "Für ein Kaninchen prüfe ich …"],
	note: "Zaun und Schutzhunde: mehr Arbeit, aber sicherere Schafe.",
};

export const LAB: StudioLesson[] = [devices, observe, inquiry, micro, models, hareSources, wolfDebate];
