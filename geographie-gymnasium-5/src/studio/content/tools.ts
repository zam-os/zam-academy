// Lernbereich 1: the tools of geography, from three kinds of map to the brook.
import { atlasGrid, mapKeys } from "../scenes/bonus";
import { ATLAS_TOWNS, atlas, field } from "../scenes/place";
import { axis, bars, brook, column, kinds, photo, rain, sheet } from "../scenes/tools";
import type { Control, StudioLesson } from "../types";
import { bonusTap, bonusType, c, choice, mark, place, spot, tap, tune, type } from "./make";

const KIND: Control = { id: "k", label: "Kartenart", stops: ["topografisch", "physisch", "thematisch"] };
const threeMaps: StudioLesson = {
	id: "geogym5-kartenarten",
	picture: kinds,
	explore: {
		kind: "choose",
		options: [
			{ text: "topografisch", say: "Diese Karte zeigt *viele Einzelheiten*: Häuser, Wege, Wald und Höhenlinien." },
			{ text: "physisch", say: "Diese Karte zeigt vor allem das *Relief*: wo das Land tief und wo es hoch liegt." },
			{ text: "thematisch", say: "Diese Karte zeigt *ein Thema*: was die Bauern hier anbauen." },
		],
	},
	finalLook: "3",
	hook: "Dreimal dasselbe Tal! Probiere alle Karten aus. Was zeigt jede *besonders gut*?",
	found: "Fluss, See und Stadt bleiben gleich. Aber jede Kartenart beantwortet *eine andere Frage*.",
	pieces: [
		{
			title: "Topografische Karte",
			text: "Sie zeigt *viele Einzelheiten*: Siedlungen, Straßen, Wege, Flüsse, Wald und *Höhenlinien*. Wanderkarten und die amtlichen Karten im *BayernAtlas* sind topografisch.",
			look: "1",
		},
		{
			title: "Physische Karte",
			text: "Sie zeigt das *Relief*: *Grün* heißt tief, *Gelb und Braun* heißt höher, *Weiß* steht für die höchsten Gebirge. Dazu kommen Gewässer und große Städte.",
			look: "2",
			chips: [[c("land", "tief", "Grün"), c("earth", "höher", "Gelb, Braun"), c("plain", "Hochgebirge", "Weiß")]],
		},
		{
			title: "Thematische Karte",
			text: "Sie zeigt *ein Thema*, zum Beispiel Landwirtschaft, Klima oder Tourismus. *Grün* kann hier „Weide“ heißen statt „tief“. Erst *Titel und Legende* sagen, was gemeint ist.",
			look: "3",
		},
	],
	rounds: [
		tune(
			"Welche Karte hilft?",
			"Drei Fragen, drei Karten. Stell jedes Mal die passende ein.",
			[KIND],
			[0],
			([k]) =>
				[
					"Einzelne *Häuser*, ein gestrichelter *Weg*, enge Höhenlinien.",
					"*Farben* von Grün bis Weiß zeigen tief und hoch.",
					"Weizen, Weide, Wein: Die *Legende* erklärt die Zeichen.",
				][k],
			[
				["Wo weiden hier Kühe?", ([k]) => k === 2, "Das ist ein Thema. Suche die Karte mit den Zeichen für Tiere und Pflanzen."],
				["Welcher Fußweg führt zum Gipfel?", ([k]) => k === 0, "Für Wege brauchst du viele Einzelheiten."],
				["Wo liegt das Land am höchsten?", ([k]) => k === 1, "Suche die Karte, deren Farben die Höhe zeigen."],
			],
			"Erst die Frage, dann die Karte!",
			{ look: ([k]) => String(k + 1) },
		),
		place(
			"boxes",
			"Welche Kartenart ist das?",
			"Lies genau, was auf der Karte zu sehen ist.",
			[["t", "topografisch", "map"], ["p", "physisch", "earth"], ["m", "thematisch", "land"]],
			[
				["Wanderkarte mit Wegen und einzelnen Höfen", "t", "Wege und Höfe sind Einzelheiten."],
				["Amtliche Karte mit jedem Gebäude", "t", "Wer jedes Gebäude zeigt, zeigt viele Einzelheiten."],
				["Deutschland: grünes Tiefland, braune Gebirge", "p", "Hier geht es um tief und hoch."],
				["Alpen mit Gipfelhöhen und Höhenschichten", "p", "Höhenschichten zeigen das Relief."],
				["Wie dicht wohnen die Menschen?", "m", "Das ist ein einzelnes Thema."],
				["Bayern: Hopfen, Wein und Milchvieh", "m", "Hier geht es nur um Landwirtschaft."],
			],
			"Du erkennst jede Kartenart!",
		),
		mark(
			"notes",
			"Grün ist nicht immer gleich",
			"Kian zeigt auf eine grüne Fläche und sagt: „Hier liegt das Land tief!“ Was muss Kian *vorher prüfen*?",
			[
				["den Titel der Karte", "Er verrät das Thema.", true],
				["die Legende", "Sie sagt, was Grün hier bedeutet.", true],
				["ob die Karte schön aussieht", "Schönheit verrät nichts über die Bedeutung."],
				["wie viele Seiten der Atlas hat", "Die Seitenzahl hilft hier nicht."],
			],
			"Titel und Legende zuerst, dann die Farben!",
		),
	],
	tip: "Bei welcher Karte bedeuten die Farben „tief“ und „hoch“?",
	slips: ["Sie zeigt, wo viele Menschen wohnen, nicht wie hoch das Land liegt.", "Er zeigt Straßen und Gebäude einer Stadt, aber keine Gebirge in ganz Deutschland."],
	practice: [
		tap("t1", "Was findest du auf einer *topografischen* Karte?", ["Feldwege", "Höhenlinien", "Niederschlag im Jahr", "einzelne Höfe"], [0, 1, 3], "Der Niederschlag ist ein Thema: Dafür gibt es eine thematische Karte.", "Suche nach Einzelheiten der Landschaft."),
		type("w1", "Auf der physischen Karte ist Brandenburg grün. Liegt es hoch oder tief?", ["tief", "es liegt tief"], "Grün steht auf der physischen Karte für Tiefland.", "Welche Farbe haben hohe Gebirge?"),
	],
	bonus: [
		{ ...choice(
			"kartenpaar",
			"Ein Gebiet ist auf Karte A gelb und auf Karte B grün. Was verraten beide Legenden zusammen?",
			"hoch gelegen und bewaldet",
			[["tief gelegen und bewaldet", "Lies die Höhe auf Karte A ab. Grün auf B zeigt die Nutzung."], ["hoch gelegen und als Grünland genutzt", "In der Legende von B hat Grünland ein gelbes Zeichen."]],
			"Gelb auf der Höhenkarte A bedeutet hohes Land. Grün auf der Nutzungskarte B steht für Wald. Das Gebiet liegt also hoch und ist bewaldet.",
		), diagram: mapKeys },
		bonusTap(
			"belege",
			"Eine Karte zeigt Städte, Flüsse und farbige Flächen. Welche zwei Legenden würden sie eindeutig als *thematische* Karte ausweisen?",
			["Farben für Getreidearten", "Farben für die Zahl der Gäste", "Linien für Höhenstufen", "Kreise für größere Städte"],
			[0, 1],
			"Getreidearten zeigen Landwirtschaft, Gästezahlen zeigen Tourismus. Jede dieser Legenden nennt ein eigenes Thema. Höhen und Städte findest du auch auf physischen Karten.",
			"Welche Zeichen stellen ein bestimmtes Thema neben den Formen der Landschaft dar?",
		),
	],
	jobs: ["Woran erkennst du die drei Kartenarten? Nenne zu jeder ein Beispiel.", "Radtour im Altmühltal mit Museum: Welche Karte hilft bei welcher Frage?"],
	starts: ["Eine topografische Karte zeigt …", "Auf der physischen Karte bedeuten die Farben …", "Eine thematische Karte …"],
	topic: "Drei Kartenarten für drei Fragen",
	note: "Dieselbe Gegend, ein Thema: die Landwirtschaft.",
};

const COLUMN: Control = { id: "s", label: "Spalte", stops: ["A", "B", "C", "D"] };
const ROW: Control = { id: "z", label: "Zeile", stops: ["1", "2", "3", "4"] };
const inField = ([s, z]: number[]): string => {
	const town = ATLAS_TOWNS.find(([, col, row]) => col === s && row === z);
	const name = `${"ABCD"[s]}${z + 1}`;
	return town ? `Planquadrat ${name}: Hier liegt *${town[0]}*!` : `Planquadrat ${name}: Hier ist kein Ort aus dem Register.`;
};
const toTown =
	(name: string) =>
	([s, z]: number[]): boolean =>
		ATLAS_TOWNS.some(([town, col, row]) => town === name && col === s && row === z);
const book: StudioLesson = {
	id: "geogym5-atlas",
	picture: atlas,
	explore: { kind: "tune", controls: [COLUMN, ROW], start: [0, 0], read: inField, goal: toTown("Bergstadt") },
	finalLook: "s2 z2",
	hook: "Im Register steht: *Bergstadt 24 C3*. Finde Bergstadt auf Seite 24!",
	found: "Spalte C und Zeile 3 kreuzen sich in *einem* Feld. Dort liegt Bergstadt.",
	pieces: [
		{
			title: "Vorne und hinten",
			text: "Vorne steht das *Inhaltsverzeichnis*: Karten nach Räumen und Themen. Hinten steht das *Register*: alle Namen nach dem Alphabet, mit *Seite* und *Planquadrat*.",
			look: "s3 z0",
			chips: [[c("map", "23", "Seite"), c("water", "F5", "Planquadrat")]],
		},
		{
			title: "Das Planquadrat",
			text: "Am Kartenrand stehen *Buchstaben* für die Spalten und *Zahlen* für die Zeilen. „*Passau 23 F5*“ heißt: Seite 23, Spalte F, Zeile 5.",
			look: "s2 z2",
		},
		{
			title: "Zeichen am Ort lesen",
			text: "Ein *Dreieck mit Zahl* ist ein Berg mit seiner Höhe: Großer Arber, 1456 m. *Kreise* verschiedener Größe sind Städte, ein *Flugzeug* ist ein Flughafen. Die Legende erklärt alles.",
			look: "s0 z1",
		},
	],
	rounds: [
		tune(
			"Drei Orte nachschlagen",
			"Lies rechts im Register nach. Stell dann Spalte und Zeile ein.",
			[COLUMN, ROW],
			[0, 0],
			inField,
			[
				["Suche Hafenau!", toTown("Hafenau"), "Hafenau steht bei D1: Spalte D, Zeile 1."],
				["Suche Seedorf!", toTown("Seedorf"), "Seedorf steht bei A2: Spalte A, Zeile 2."],
				["Suche Talheim!", toTown("Talheim"), "Talheim steht bei B4: Spalte B, Zeile 4."],
			],
			"So findest du jeden Ort im Atlas!",
		),
		place(
			"steps",
			"Der Weg zum Ort",
			"Bringe deine Suche in die richtige Reihenfolge.",
			[["1", "1.", "map"], ["2", "2.", "map"], ["3", "3.", "map"], ["4", "4.", "map"], ["5", "5.", "land"]],
			[
				["Den Namen im Register nachschlagen", "1", "Ohne Seitenzahl müsstest du alles durchblättern."],
				["Die genannte Seite aufschlagen", "2", "Die Seitenzahl steht gleich hinter dem Namen."],
				["Am Rand Spalte und Zeile suchen", "3", "Buchstabe und Zahl stehen am Kartenrand."],
				["Im Planquadrat den Ort finden", "4", "Jetzt ist die Suchfläche klein."],
				["Mit der Legende die Zeichen lesen", "5", "Zum Schluss erfährst du, was dort ist."],
			],
			"Register, Seite, Planquadrat, Legende: perfekt!",
		),
		spot(
			"Umgekehrt: Tippe das Feld an",
			"Diesmal ist nichts markiert. Finde das Planquadrat.",
			"0",
			(
				[["A1", 0, 0], ["B4", 1, 3], ["C2", 2, 1], ["D3", 3, 2], ["A3", 0, 2]] as [string, number, number][]
			).map(([id, col, row]) => [id, field(col, row)[0], field(col, row)[1], `Feld in Spalte ${"ABCD"[col]}, Reihe ${row + 1} von oben`, 38] as [string, number, number, string, number]),
			[
				["Tippe auf D3.", "D3", "Geh erst zur Spalte D, dann drei Zeilen nach unten."],
				["Tippe auf B4.", "B4", "B ist die zweite Spalte, 4 die unterste Zeile."],
				["Tippe auf C2.", "C2", "Geh erst zur Spalte C, dann zur zweiten Zeile."],
			],
			"Buchstabe zuerst, dann die Zahl!",
		),
	],
	tip: "Der Buchstabe gehört zu einer Spalte, die Zahl zu einer Zeile.",
	slips: ["Die Auflage steht vorne im Atlas, nie hinter einem Ortsnamen.", "Einwohner nennt das Register nicht. Die Legende zeigt sie mit Kreisen."],
	practice: [
		choice("c1", "Wo suchst du „Zugspitze“ nach dem Alphabet?", "im Register", [["im Inhaltsverzeichnis", "Dort stehen Karten, keine einzelnen Namen."], ["in der Legende", "Sie erklärt Zeichen."]], "Das Register ist ein Wörterbuch für Orte, Berge und Flüsse.", "Es steht ganz hinten."),
		type("w1", "Im Register steht „Kempten 21 C8“. Auf welcher Seite schlägst du auf?", ["21", "Seite 21"], "Zuerst kommt die Seite, dann das Planquadrat.", "Das Planquadrat hat einen Buchstaben."),
	],
	bonus: [
		{ ...bonusType(
			"see",
			"Der Bergsee liegt in B2. Die Hütte liegt zwei Spalten nach rechts und eine Zeile tiefer. Wie heißt ihr Planquadrat?",
			["D3", "D 3"],
			"Zwei Spalten von B nach rechts führen über C zu D. Eine Zeile unter 2 liegt 3. Die Hütte steht in D3.",
			"Geh zuerst waagrecht zum neuen Buchstaben, dann senkrecht zur neuen Zahl.",
		), diagram: atlasGrid },
		choice(
			"c2",
			"Du findest viele Einträge für „Neustadt“. Wie findest du den richtigen?",
			"Ich achte auf Zusätze wie „an der Aisch“ und prüfe die Nachbarorte.",
			[["Ich nehme die Seite mit dem größten Stadtkreis.", "Die Kreisgröße verrät die Größe einer Stadt. Gesucht ist ein bestimmter Ort."], ["Ich nehme das erste Neustadt im Alphabet.", "Das Alphabet ordnet die Namen. Mehrere Orte können denselben Namen haben."]],
			"Ein Zusatz wie „an der Aisch“ grenzt den Namen ein. Ein Vergleich der Nachbarorte auf der Karte bestätigt, ob es das gesuchte Neustadt ist.",
		),
	],
	jobs: ["Du suchst die Zugspitze und ihre Höhe. Beschreibe jeden Schritt.", "Im Register steht oft „Neustadt“. Wie findest du das richtige?"],
	starts: ["Zuerst schlage ich …", "Dann suche ich das Planquadrat …", "Neben dem Dreieck steht …"],
	topic: "Orte im Atlas schnell finden",
	note: "Spalte C trifft Zeile 3: Bergstadt gefunden.",
};

const reading: StudioLesson = {
	id: "geogym5-materialien",
	picture: rain,
	explore: {
		kind: "beats",
		calls: ["Beschreiben", "Auswerten", "Erklären"],
		captions: [
			"Fünf Säulen. Aber was bedeuten sie? Noch fehlt etwas Wichtiges.",
			"*Beschreiben*: Der Titel nennt Thema, Einheit und Zeitraum. Es geht um Niederschlag in mm.",
			"*Auswerten*: Am Mittwoch fiel am meisten, 11 mm. Am Dienstag fiel nichts.",
			"*Erklären*: Vermutlich zog am Mittwoch ein Regengebiet über den Ort.",
		],
	},
	finalLook: "3",
	hook: "Säulen ohne Titel sagen gar nichts! Geh das Diagramm in *drei Schritten* durch.",
	found: "Beschreiben, auswerten, erklären: *Erst* der Titel, *dann* die Werte, *zum Schluss* der Grund.",
	pieces: [
		{
			title: "Drei Schritte für jedes Diagramm",
			text: "*Beschreiben*: Titel, Ort, Zeit, Einheit. *Auswerten*: größter und kleinster Wert, Unterschiede. *Erklären*: Woran könnte das liegen?",
			look: "2",
			chips: [[c("map", "Worum geht es?", "beschreiben"), c("water", "Was fällt auf?", "auswerten"), c("people", "Warum?", "erklären")]],
		},
		{
			title: "Tabelle und Text",
			text: "Bei einer *Tabelle* liest du zuerst Titel, Einheit und *Quelle*. Einen *Sachtext* liest du zweimal: erst ganz, dann mit Stift. Markiere *Schlüsselwörter* und gib jedem Absatz eine Überschrift.",
			picture: sheet,
			look: "0",
		},
		{
			title: "Bilder: von vorn nach hinten",
			text: "Beschreibe ein Foto vom *Vordergrund* zum *Hintergrund*. Frag dich: Was ist zu sehen? Wo könnte das sein? Was fällt auf?",
			picture: photo,
			look: "0",
		},
	],
	rounds: [
		place(
			"boxes",
			"Welcher Schritt ist das?",
			"Sechs Sätze zum Regen-Diagramm. Sortiere sie.",
			[["b", "beschreiben", "map"], ["a", "auswerten", "water"], ["e", "erklären", "people"]],
			[
				["Es zeigt den Niederschlag von Montag bis Freitag in mm.", "b", "Hier wird nur das Thema genannt."],
				["Die Werte stammen von der Wetterstation der Schule.", "b", "Das ist die Quelle."],
				["Am Mittwoch fiel mit 11 mm der meiste Regen.", "a", "Hier werden Werte verglichen."],
				["Am Dienstag fiel kein Niederschlag.", "a", "Das liest du am kleinsten Wert ab."],
				["Vermutlich zog am Mittwoch ein Regengebiet durch.", "e", "„Vermutlich“ leitet einen Grund ein."],
				["Weil es viel regnete, war der Platz am Donnerstag nass.", "e", "„Weil“ nennt einen Grund."],
			],
			"Du hältst die drei Schritte sauber auseinander!",
		),
		spot(
			"Lies die Säulen",
			"Tippe auf den gesuchten Tag.",
			"1",
			[["mo", 232, 290, "erste Säule von links, niedrig", 40], ["di", 336, 290, "zweiter Platz von links, ohne Säule", 40], ["mi", 440, 210, "dritte Säule, die höchste", 44], ["do", 544, 256, "vierte Säule, halb so hoch wie die höchste", 42], ["fr", 648, 296, "fünfte Säule ganz rechts, sehr niedrig", 40]],
			[
				["Hier fiel der meiste Niederschlag.", "mi", "Suche die höchste Säule."],
				["Hier blieb es trocken.", "di", "0 mm heißt: keine Säule."],
				["Hier zeigt die Achse etwa 6 mm.", "do", "6 liegt knapp über der Linie bei 5."],
				["Hier fielen 3 mm.", "mo", "Zwei Säulen sind niedrig. Diese ist etwas höher als die andere."],
			],
			"Alle Werte richtig abgelesen!",
		),
		mark(
			"notes",
			"Faktencheck",
			"In der Zeitung steht: „Diese Woche hat es *jeden Tag* geregnet.“ Welche Aussagen passen zum Diagramm?",
			[
				["Am Dienstag wurden 0 mm gemessen.", "Schau auf den Dienstag: keine Säule.", true],
				["Der Satz in der Zeitung ist falsch.", "Ein Tag ohne Regen genügt.", true],
				["Es hat an vier Tagen geregnet.", "Zähle die Säulen.", true],
				["Am Freitag war es am nassesten.", "Am Freitag fielen nur 2 mm."],
			],
			"Mit Zahlen prüfst du jede Behauptung!",
		),
	],
	tip: "Ohne diese Angaben weißt du nicht, was die Säulen bedeuten.",
	slips: ["Der höchste Wert kommt erst beim Auswerten dran.", "Farben sagen erst etwas, wenn du das Thema kennst."],
	practice: [
		tap("t1", "Was gehört zum *Beschreiben*?", ["Titel", "Einheit", "Ursache", "Zeitraum"], [0, 1, 3], "Die Ursache gehört zum Erklären.", "Was steht schon auf dem Blatt?"),
		choice("c1", "Wie beschreibst du ein Landschaftsfoto geordnet?", "vom Vordergrund zum Hintergrund", [["vom hellsten zum dunkelsten Punkt", "Dabei springst du im Bild hin und her."], ["nur das Schönste", "Dann fehlt vieles."]], "So hat deine Beschreibung eine klare Reihenfolge.", "Denk an vorn und hinten."),
	],
	bonus: [
		bonusType(
			"w1",
			"Mo 3, Di 0, Mi 11, Do 6, Fr 2 mm: Wie viel Millimeter fielen in der ganzen Schulwoche?",
			["22", "22 mm"],
			"Für die ganze Woche zählst du die Tagesmengen zusammen. 3 + 0 + 11 + 6 + 2 ergibt 22 mm.",
			"Auch die Tage vor und nach dem stärksten Regen zählen zur Wochensumme.",
		),
		choice(
			"c2",
			"Welcher Satz *erklärt* etwas?",
			"Vermutlich brachte ein Regengebiet am Mittwoch so viel Wasser.",
			[["Am Mittwoch fielen 11 mm, am Donnerstag nur 6 mm.", "Der Vergleich wertet aus. Welcher Satz nennt einen möglichen Grund?"], ["Am Mittwoch war die Regenmenge am größten.", "Das ist ein Höchstwert. Was könnte ihn verursacht haben?"]],
			"„Vermutlich brachte ein Regengebiet am Mittwoch so viel Wasser“ nennt eine mögliche Ursache. Der höchste Wert allein sagt noch nichts über den Grund.",
		),
	],
	jobs: ["Werte das Regen-Diagramm in drei Schritten aus.", "Zeitung: „Es hat jeden Tag geregnet.“ Prüfe das mit den Messwerten."],
	starts: ["Das Diagramm zeigt …", "Am meisten Niederschlag …", "Vermutlich …"],
	topic: "Diagramme, Tabellen und Bilder verstehen",
	note: "Mittwoch war der nasseste Tag der Woche.",
};

const DIVISION: Control = { id: "e", label: "1 cm auf der Achse steht für", stops: ["1 mm", "2 mm", "5 mm"] };
const WIDTHS: Control = { id: "b", label: "Säulen", stops: ["verschieden breit", "gleich breit"] };
const drawing: StudioLesson = {
	id: "geogym5-diagramm",
	picture: axis,
	explore: {
		kind: "tune",
		controls: [DIVISION, WIDTHS],
		start: [0, 0],
		read: ([e, b]) =>
			`${["Der Mittwoch braucht *11 cm*. So hoch ist das Blatt nicht.", "Der Mittwoch wird *5,5 cm* hoch. Das passt gut.", "Der Mittwoch wird nur *2,2 cm* hoch. Unterschiede sieht man kaum."][e]} ${b ? "Alle Säulen sind gleich breit." : "Verschiedene Breiten täuschen das Auge."}`,
		goal: ([e, b]) => e === 1 && b === 1,
	},
	finalLook: "e1 b1",
	hook: "Hier läuft etwas schief! Stell das Diagramm so ein, dass es *gut lesbar* ist.",
	found: "Der *größte Wert* bestimmt die Einteilung. Und nur gleich breite Säulen sind fair.",
	pieces: [
		{
			title: "Zuerst die Tabelle",
			text: "Sie braucht eine *Überschrift*, beschriftete Spalten, die *Einheit* und das Datum. Bei einem Diagramm kommt die *Quelle* dazu.",
			picture: sheet,
			look: "0",
		},
		{
			title: "Dann die Achsen",
			text: "Unten stehen die *Tage*, links die *Werte*. Steht 1 cm für 2 mm, wird die Säule für 11 mm genau *5,5 cm* hoch: 11 : 2 = 5,5.",
			look: "e1 b1",
			chips: [[c("water", "11 mm", "Messwert"), c("map", "11 : 2", "geteilt"), c("land", "5,5 cm", "Säule")]],
		},
		{
			title: "Säulen oder Balken?",
			text: "*Säulen* stehen senkrecht, *Balken* liegen waagrecht. Balken sind praktisch, wenn die Beschriftung *lang* ist, zum Beispiel bei Bergnamen.",
			picture: bars,
			look: "0",
		},
	],
	rounds: [
		tune(
			"Zeichne die Säule",
			"1 cm steht für 2 mm Niederschlag. Wie hoch wird die Säule?",
			[{ id: "h", label: "Höhe der Säule", stops: ["1 cm", "2 cm", "3 cm", "4 cm", "5 cm", "6 cm"] }],
			[0],
			([h]) => `${h + 1} cm hoch: Das sind *${(h + 1) * 2} mm* Niederschlag.`,
			[
				["Zeichne 6 mm.", ([h]) => h === 2, "Teile 6 durch 2."],
				["Zeichne 10 mm.", ([h]) => h === 4, "Teile 10 durch 2."],
				["Zeichne 4 mm.", ([h]) => h === 1, "Teile 4 durch 2."],
			],
			"Messwert geteilt durch zwei: genau richtig!",
			{ picture: column },
		),
		place(
			"steps",
			"So entsteht ein Diagramm",
			"Ordne die Arbeitsschritte.",
			[["1", "1.", "map"], ["2", "2.", "map"], ["3", "3.", "map"], ["4", "4.", "map"], ["5", "5.", "land"]],
			[
				["Messwerte in eine Tabelle eintragen", "1", "Ohne geordnete Werte geht es nicht."],
				["Größten Wert suchen, Einteilung wählen", "2", "Erst dann weißt du, wie hoch die Achse wird."],
				["Beide Achsen zeichnen und beschriften", "3", "Die Säulen brauchen einen Rahmen."],
				["Für jeden Wert eine gleich breite Säule zeichnen", "4", "Säulen kommen nach den Achsen."],
				["Überschrift und Quelle ergänzen, alles prüfen", "5", "Am Ende wird kontrolliert."],
			],
			"Ein sauberer Bauplan für jedes Diagramm!",
		),
		mark(
			"notes",
			"Was fehlt Luis?",
			"Luis hat fünf Säulen gezeichnet. Links stehen nur Zahlen, oben steht nichts. Was *muss* noch dazu?",
			[
				["eine Überschrift", "Sonst weiß niemand, worum es geht.", true],
				["die Einheit an der Achse", "11 was? Millimeter, Grad, Kinder?", true],
				["die Quelle", "Woher kommen die Werte?", true],
				["bunte Sterne am Rand", "Schmuck macht nichts verständlicher."],
				["Säulen in fünf Breiten", "Verschiedene Breiten täuschen."],
			],
			"Jetzt versteht jeder das Diagramm!",
		),
	],
	tip: "Wie oft passen 2 mm in 6 mm?",
	slips: ["Dann stünde 1 cm für 1 mm.", "Hier wurde mal 2 gerechnet statt geteilt durch 2."],
	practice: [
		choice("c1", "Wonach richtest du die Einteilung der Achse?", "nach dem größten Wert", [["nach dem kleinsten Wert", "Dann passt der größte vielleicht nicht aufs Blatt."], ["nach dem Datum", "Das Datum hat mit der Höhe nichts zu tun."]], "Der größte Wert muss noch gut auf das Blatt passen.", "Welche Säule könnte oben herausragen?"),
		tap("t1", "Was gehört an ein Säulendiagramm?", ["Überschrift", "Einheit", "Lieblingsfarbe", "beschriftete Achsen"], [0, 1, 3], "Diese drei Angaben machen es verständlich.", "Eine Sache ist nur Schmuck."),
	],
	bonus: [
		bonusTap(
			"vergleich",
			"Zwei Diagramme zeigen Regenmengen. Bei A bedeutet 1 cm genau 2 mm Regen, bei B genau 4 mm. Welche zwei Aussagen stimmen bei 3 cm Höhe?",
			["B zeigt doppelt so viel Regen wie A.", "Beide zeigen dieselbe Regenmenge.", "A zeigt 6 mm und B zeigt 12 mm.", "A zeigt doppelt so viel Regen wie B."],
			[0, 2],
			"Bei A sind es 3 mal 2, also 6 mm. Bei B sind es 3 mal 4, also 12 mm. B zeigt trotz gleicher Säulenhöhe doppelt so viel Regen wie A.",
			"Vergleiche die Skalen der beiden Blätter. Was bedeutet dieselbe Höhe jeweils?",
		),
		choice(
			"c2",
			"Du vergleichst Zugspitze, Watzmann, Feldberg, Großer Arber und Brocken. Warum passen Balken gut?",
			"Neben Balken ist Platz für die langen Namen.",
			[["Balken brauchen keine beschriftete Achse.", "Auch ein liegender Balken braucht eine Skala mit Einheit."], ["Nur bei Balken darf die Achse in großen Schritten zählen.", "Die Schritte hängen bei beiden Formen vom größten Wert ab."]],
			"Bei waagrechten Balken ist links neben jedem Balken Platz für den langen Bergnamen. Unter schmalen Säulen würden die Namen leicht aneinanderstoßen.",
		),
	],
	jobs: ["Mo 8, Di 10, Mi 7, Do 5, Fr 9 °C: Wie machst du daraus ein Säulendiagramm?", "Fünf Berge vergleichen: Säulen oder Balken? Begründe und wähle eine Einteilung."],
	starts: ["Zuerst lege ich eine Tabelle …", "Der größte Wert ist …", "1 cm steht für …"],
	topic: "Eigene Messwerte sauber zeichnen",
	note: "1 cm für 2 mm: So passt alles aufs Blatt.",
};

const outside: StudioLesson = {
	id: "geogym5-exkursion",
	picture: brook,
	explore: {
		kind: "finds",
		spots: [
			{ id: "messen", x: 424, y: 268, r: 52, label: "Malin mit einem langen Thermometer im Bach", ask: "Was macht Malin?", answer: "Malin *misst* die Wassertemperatur und schreibt Ort und Uhrzeit dazu." },
			{ id: "zeichnen", x: 110, y: 262, r: 52, label: "Luis mit einem Zeichenbrett am Ufer", ask: "Was macht Luis?", answer: "Luis zeichnet eine *Kartenskizze* des Ufers." },
			{ id: "foto", x: 652, y: 250, r: 52, label: "Kian mit einer Kamera vor einem Gebüsch mit Zweigen", ask: "Was fotografiert Kian?", answer: "Kian fotografiert *Spuren von Hochwasser*: Zweige und Müll hängen hoch im Gebüsch." },
		],
	},
	finalLook: "0 messen zeichnen foto",
	hook: "Drei Kinder am Bach, drei Aufgaben. Tippe sie an! Was finden sie *gemeinsam* heraus?",
	found: "Messen, zeichnen, fotografieren: Alle drei arbeiten an *einer Leitfrage*.",
	pieces: [
		{
			title: "Vorbereiten",
			text: "Am Anfang steht die *Leitfrage*. Danach verteilt ihr *Aufgaben*, packt das *Material* und vereinbart Treffpunkt und *Regeln*: zusammenbleiben, auf den Verkehr achten, Privatgrund und Natur respektieren.",
			look: "vor",
		},
		{
			title: "Durchführen",
			text: "Vor Ort *beobachtet, messt und zählt* ihr. Jede Beobachtung bekommt *Ort und Uhrzeit*. Sonst könnt ihr sie später nicht vergleichen.",
			look: "0",
		},
		{
			title: "Auswerten",
			text: "In der Schule entstehen *Tabellen, Diagramme und Skizzen*. Ihr beantwortet die *Leitfrage*, präsentiert das Ergebnis und überlegt, was beim nächsten Mal besser geht.",
			look: "aus",
		},
	],
	rounds: [
		place(
			"boxes",
			"Wann passiert was?",
			"Ordne die Arbeiten den drei Phasen zu.",
			[["v", "vorbereiten", "map"], ["d", "durchführen", "water"], ["a", "auswerten", "land"]],
			[
				["Eine Leitfrage formulieren", "v", "Sie legt fest, was ihr draußen sucht."],
				["Material packen, Aufgaben verteilen", "v", "Das muss vor dem Losgehen fertig sein."],
				["Die Wassertemperatur messen", "d", "Das geht nur am Bach."],
				["Ort und Uhrzeit notieren", "d", "Das schreibst du sofort auf."],
				["Aus Zähllisten ein Säulendiagramm zeichnen", "a", "Dafür brauchst du alle Ergebnisse."],
				["Die Leitfrage beantworten", "a", "Die Antwort kommt am Schluss."],
			],
			"Drei Phasen, klar getrennt!",
		),
		mark(
			"notes",
			"Rucksack packen",
			"Ihr wollt wissen: *Wie warm ist der Bach an verschiedenen Stellen?* Was braucht ihr?",
			[
				["ein Thermometer", "Damit messt ihr.", true],
				["eine Karte des Bachs", "Darauf tragt ihr die Messstellen ein.", true],
				["Klemmbrett und Stift", "Ohne Notizen sind die Werte weg.", true],
				["wettergerechte Kleidung", "Am Bach wird es nass und kühl.", true],
				["einen Fernseher", "Der hilft am Bach nicht."],
				["eine Schneeschaufel", "Sie passt nicht zur Leitfrage."],
			],
			"Gut gepackt! Ihr könnt los.",
		),
		place(
			"boxes",
			"9 °C oder 12 °C?",
			"Zwei Thermometer an derselben Stelle zeigen verschiedene Werte. Was hilft, was hilft nicht?",
			[["j", "hilft weiter", "land"], ["n", "hilft nicht", "fire"]],
			[
				["Beide Thermometer in dasselbe Glas halten", "j", "So merkst du, ob eines falsch geht."],
				["Länger warten und noch einmal ablesen", "j", "Ein Thermometer braucht Zeit."],
				["Beide Werte aufschreiben", "j", "Abweichungen gehören ins Protokoll."],
				["Einfach den schöneren Wert nehmen", "n", "Das wäre geschummelt."],
				["Den Unterschied verschweigen", "n", "Dann kann niemand den Fehler finden."],
			],
			"So arbeiten Forscherinnen und Forscher!",
		),
	],
	tip: "Ohne sie wüsstet ihr nicht, was ihr messen sollt.",
	slips: ["Fotografiert wird erst draußen, beim Durchführen.", "Die Präsentation kommt ganz am Ende."],
	practice: [
		choice("c1", "Was schreibst du zu *jeder* Beobachtung dazu?", "Ort und Uhrzeit", [["deine Schuhgröße", "Sie ist für die Auswertung egal."], ["die Hausaufgabe", "Sie gehört nicht ins Protokoll."]], "Nur so könnt ihr Beobachtungen vergleichen.", "Wo war es? Wann war es?"),
		tap("t1", "Was sind gute *Regeln* für einen Unterrichtsgang?", ["zusammenbleiben", "über Privatgrund abkürzen", "auf den Verkehr achten", "Pflanzen ausreißen"], [0, 2], "Privatgrund und Natur werden respektiert.", "Denk an Sicherheit und Rücksicht."),
	],
	bonus: [
		choice(
			"c2",
			"Welche Leitfrage könnt ihr an *einem Vormittag* am Bach beantworten?",
			"Ist das Wasser im Schatten kälter als in der Sonne?",
			[["Wann im Jahr führt der Bach am meisten Wasser?", "Für einen Jahresvergleich fehlen Beobachtungen aus den anderen Monaten."], ["Regnet es am Bach häufiger als im Nachbarort?", "Für die Häufigkeit braucht ihr viele Tage und für den Vergleich einen zweiten Ort."]],
			"Ob das Wasser im Schatten kälter ist als in der Sonne, prüft ihr am selben Vormittag. Vergleicht dazu die Temperaturen an beiden Stellen zur gleichen Zeit.",
		),
		bonusTap(
			"bach",
			"Um 10 Uhr messt ihr 12 °C an der Brücke und 15 °C an der Mühle. Welche Aussagen belegt das Protokoll?",
			["An der Mühle schien die Sonne.", "An der Brücke war es um 10 Uhr kühler.", "Der Unterschied betrug um 10 Uhr 3 °C.", "Die Brücke blieb den ganzen Tag kühler."],
			[1, 2],
			"12 °C sind weniger als 15 °C. An der Brücke war es um 10 Uhr also 3 °C kühler. Über Sonne oder andere Uhrzeiten steht nichts im Protokoll.",
			"Trenne die Messwerte von Vermutungen über ihre Ursache oder den ganzen Tag.",
		),
	],
	jobs: ["Plane einen Unterrichtsgang zum Bach: eine Leitfrage und drei Aufgaben für Gruppen.", "Zwei Thermometer, dieselbe Stelle, 3 °C Unterschied. Woran kann das liegen?"],
	starts: ["Unsere Leitfrage lautet …", "Die erste Gruppe misst …", "In der Schule werten wir …"],
	topic: "Eine Erkundung planen und auswerten",
	note: "Messen, zeichnen, fotografieren: ein Team.",
};

export const TOOLS: StudioLesson[] = [threeMaps, book, reading, drawing, outside];
