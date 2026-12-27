// Lernbereich 1: how geography asks, and the tools it looks with.
import { atlasGrid, mapKeys } from "../scenes/bonus";
import { atlas, ATLAS_TOWNS, field, meadow, media, toMap } from "../scenes/place";
import type { Control, StudioLesson } from "../types";
import { bonusTap, bonusType, c, choice, mark, mixer, place, spot, tap, tune, type } from "./make";

const river: StudioLesson = {
	id: "geo-geographie",
	picture: meadow,
	explore: {
		kind: "tune",
		controls: [
			{ id: "f", label: "Fläche am Fluss", stops: ["Wiese", "Parkplatz"] },
			{ id: "w", label: "Wetter", stops: ["trocken", "Regen"] },
		],
		start: [0, 0],
		read: ([f, w]) =>
			[
				["Die *Wiese* liegt locker und grün am Fluss.", "Der Regen *versickert* im Boden der Wiese."],
				["Der Parkplatz ist mit *Asphalt* bedeckt.", "Das Wasser kann nicht versickern. Es *fließt schnell ab*, der Fluss steigt."],
			][f][w],
		goal: ([f, w]) => f === 1 && w === 1,
	},
	finalLook: "f1 w1",
	hook: "Mach aus der Wiese einen *Parkplatz* und lass es regnen. Wohin läuft das Wasser?",
	found: "Menschen verändern den Boden, und das Wasser nimmt einen anderen Weg. Genau solche *Zusammenhänge* untersucht die Geographie.",
	pieces: [
		{
			title: "Natur und Mensch",
			text: "Fluss, Boden und Baum gehören zur *Natur*. Häuser, Wege und Parkplätze haben *Menschen* gebaut. Zusammen bilden sie einen *Raum*.",
			look: "f1 w0 namen",
			chips: [[c("land", "Fluss, Boden, Baum", "Natur"), c("people", "Häuser, Wege, Felder", "Mensch")]],
		},
		{
			title: "Sie wirken aufeinander",
			text: "Beeinflussen sich Natur und Mensch, heißt das *Wechselwirkung*. Auf dem Schulhof wirft ein Baum *Schatten* auf die Spielfläche. Asphalt lässt Regen *nicht versickern*.",
			look: "f1 w1",
		},
		{
			title: "So arbeitest du",
			text: "Erst *verorten* und *beschreiben*, dann *Zusammenhänge erklären* und *Folgen abwägen*. Eine Vermutung brauchst du nicht zu glauben: Du suchst *Belege*.",
			look: "f0 w1",
		},
	],
	rounds: [
		place(
			"boxes",
			"Natur, Mensch oder beides?",
			"Ordne die Beobachtungen vom Schulhof zu.",
			[["n", "Natur", "land"], ["m", "Mensch", "people"], ["w", "Wechselwirkung", "water"]],
			[
				["Eine Amsel sitzt im Baum.", "n", "Baum und Amsel hat niemand gebaut."],
				["Der Boden im Beet ist feucht.", "n", "Boden und Wasser gehören zur Natur."],
				["Ein Weg führt zur Turnhalle.", "m", "Wege bauen Menschen."],
				["Der Pausenhof ist gepflastert.", "m", "Pflaster haben Menschen gelegt."],
				["Der Baum kühlt die Spielfläche mit Schatten.", "w", "Hier wirkt die Natur auf einen Ort, den Menschen nutzen."],
				["Auf dem Pflaster versickert kaum Regen.", "w", "Hier verändert der Mensch den Weg des Wassers."],
			],
			"Du siehst, wo Natur und Mensch zusammentreffen!",
		),
		mark(
			"notes",
			"Welche Fragen passen zur Geographie?",
			"Ein neuer Parkplatz ist geplant. Tippe auf die drei geographischen Fragen.",
			[
				["Wo genau soll er liegen?", "Ja: Du verortest zuerst.", true],
				["Welche Farbe hat das Auto von Leonie?", "Das hat nichts mit dem Ort zu tun."],
				["Was wuchs vorher auf der Fläche?", "Ja: Du untersuchst, was sich verändert.", true],
				["Wohin fließt dort künftig der Regen?", "Ja: Bau und Wasser wirken aufeinander.", true],
				["Wie schreibt man „Asphalt“?", "Das ist eine Frage für den Deutschunterricht."],
			],
			"Drei Fragen, mit denen du losforschen kannst!",
		),
		place(
			"steps",
			"In welcher Reihenfolge?",
			"Untersuche den Parkplatz Schritt für Schritt.",
			[["1", "1. verorten", "map"], ["2", "2. beschreiben", "plain"], ["3", "3. erklären", "water"], ["4", "4. abwägen", "people"]],
			[
				["Ich suche ihn im Stadtplan.", "1", "Der Stadtplan zeigt, wo etwas liegt."],
				["Ich notiere: grauer Belag, 40 Plätze.", "2", "Das kannst du sehen und zählen."],
				["Asphalt ist dicht, darum fließt Regen ab.", "3", "Das Wort „darum“ verrät einen Zusammenhang."],
				["Kurze Wege sprechen dafür, mehr Hochwasser dagegen.", "4", "Hier stehen Vorteil und Nachteil nebeneinander."],
			],
			"So arbeitet eine Geographin, so arbeitet ein Geograph!",
		),
	],
	tip: "Suche die Frage, in der ein Bauwerk und ein Vorgang der Natur vorkommen.",
	slips: ["Das ist eine Frage zur Rechtschreibung.", "Buchstaben zählen hat nichts mit dem Fluss selbst zu tun."],
	practice: [
		tap("t1", "Tippe auf alles, was zur *Natur* gehört.", ["Fluss", "Brücke", "Boden", "Straße", "Berg"], [0, 2, 4], "Fluss, Boden und Berg gibt es auch ohne Menschen.", "Frage dich: Haben Menschen das gebaut?"),
		choice("c1", "Was tust du zuerst, wenn du einen Ort untersuchst?", "Ich verorte ihn auf einer Karte.", [["Ich entscheide, ob er mir gefällt.", "Ein Urteil kommt erst ganz am Ende."], ["Ich erkläre alle Folgen.", "Folgen kannst du erst erklären, wenn du den Ort kennst."]], "Erst die Lage, dann die Beschreibung, dann die Erklärung.", "Die Geographie beginnt mit der Frage: Wo?"),
	],
	bonus: [
		choice("regenprobe", "Seit der Hof asphaltiert ist, fließt mehr Wasser in den Bach. Wie prüfst du, ob das am Belag liegt?",
			"Ich vergleiche den Abfluss vor und nach dem Bau bei gleich starkem und gleich langem Regen.",
			[
				["Ich vergleiche einen Regentag vor dem Bau mit einem trockenen Tag danach.", "Dabei änderst du zugleich die Regenmenge."],
				["Ich messe nach dem Bau an zwei Stellen, wie viel Wasser im Bach ist.", "Zwei Stellen zeigen dir noch keine Veränderung seit dem Bau."],
			], "Vergleiche den Abfluss vor und nach dem Bau bei gleichem Regen. So erkennst du eher, was der dichte Asphalt verändert."),
		choice("c3", "Welche Frage *wägt Folgen ab*?",
			"Wem nützt der Parkplatz und wem schadet er?",
			[
				["Wie heißt die Straße neben dem Parkplatz?", "Der Straßenname hilft dir bei der Lage. Wem der Parkplatz nützt, sagt er nicht."],
				["Wie viele Autos stehen gerade dort?", "Die Zahl beschreibt die Nutzung. Welche Nachteile bleiben dabei offen?"],
			], "Die Frage „Wem nützt der Parkplatz und wem schadet er?“ nennt beide Seiten. So kannst du die Folgen abwägen."),
	],
	jobs: ["Untersuche deinen Schulhof: Was ist Natur, was kommt vom Menschen, wo wirkt beides zusammen?", "Aus einer Wiese soll ein Parkplatz werden. Schreibe zwei geographische Fragen dazu."],
	starts: ["Zur Natur gehören …", "Menschen haben … gebaut.", "Beides wirkt zusammen, wenn …"],
	topic: "Wie Natur und Mensch zusammenhängen",
	note: "Asphalt schickt den Regen direkt in den Fluss.",
};

const views: StudioLesson = {
	id: "geo-medien",
	picture: media,
	explore: {
		kind: "choose",
		options: [
			{ text: "Globus", say: "Der *Globus* zeigt die Kugelform der Erde. Dein Ort ist nur ein Punkt." },
			{ text: "Schrägluftbild", say: "Das *Schrägluftbild* blickt von der Seite. Du erkennst Wände, Fenster und den Kirchturm." },
			{ text: "Senkrechtluftbild", say: "Das *Senkrechtluftbild* blickt genau von oben. Du siehst Dächer, Autos und Baumkronen." },
			{ text: "Karte", say: "Die *Karte* lässt vieles weg und setzt Zeichen: Schule, Kirche, Wald, Haltestelle." },
		],
	},
	finalLook: "0",
	hook: "Viermal derselbe Ort! Wechsle das Bild und achte auf die *Schule*.",
	found: "Jedes Medium zeigt etwas gut und lässt anderes weg. Darum wählst du es *passend zur Frage*.",
	pieces: [
		{
			title: "Der Globus",
			text: "Ein *Globus* ist ein verkleinertes *Modell der Erde*. Er zeigt ihre Kugelform und die Lage der Erdteile, aber kaum Einzelheiten.",
			look: "1",
		},
		{
			title: "Zwei Arten von Luftbildern",
			text: "*Schräg* siehst du Wände und Höhen. *Senkrecht* siehst du alles von oben, dafür nur Dächer. Ein Luftbild zeigt genau *einen Augenblick*.",
			look: "2",
			chips: [[c("people", "von der Seite", "schräg"), c("map", "genau von oben", "senkrecht")]],
		},
		{
			title: "Luftbild oder Karte?",
			text: "Das Luftbild zeigt alles, was sichtbar war. Die Karte *vereinfacht*, nennt *Namen* und hebt Wichtiges mit Zeichen hervor. Prüfe immer das *Datum*.",
			look: "0",
		},
	],
	rounds: [
		place(
			"rows",
			"Welches Medium hilft dir?",
			"Lege zu jeder Frage das passende Medium.",
			[["g", "Wie liegen die Erdteile auf der Kugel?", "water"], ["l", "Welche Form haben die Dächer?", "people"], ["k", "Wie heißt die Straße zur Schule?", "map"], ["t", "Wann öffnet die Bücherei?", "plain"]],
			[
				["Globus", "g", "Nur ein Medium ist selbst eine Kugel."],
				["Senkrechtluftbild", "l", "Dächer siehst du am besten genau von oben."],
				["Stadtplan", "k", "Ein Stadtplan nennt Straßennamen."],
				["Text der Bücherei", "t", "Zeiten stehen in einem Text."],
			],
			"Zu jeder Frage das richtige Medium!",
		),
		spot(
			"Finde es im Luftbild",
			"Du schaust genau von oben. Tippe auf die gesuchte Stelle.",
			"3",
			[["bruecke", 165, 258, "Brücke, wo die Straße den Fluss kreuzt", 40], ["hof", 510, 208, "Schulhof mit bunten Punkten", 44], ["wald", 710, 74, "Wald, viele runde Baumkronen", 62], ["schule", 440, 122, "Schule, großes rotes Dach", 60]],
			[
				["Die Straße kreuzt den Fluss.", "bruecke", "Suche die Stelle, an der sich das graue und das blaue Band treffen."],
				["Hier stehen Kinder in der Pause.", "hof", "Menschen sehen von oben aus wie kleine bunte Punkte."],
				["Hier ist das größte Dach: die Schule.", "schule", "Das größte Gebäude hat ein rotes Dach."],
				["Hier wächst ein Wald.", "wald", "Baumkronen sehen von oben rund aus."],
			],
			"Du liest ein Luftbild wie eine Pilotin!",
		),
		mark(
			"notes",
			"Was verrät ein altes Luftbild?",
			"Das Foto zeigt eine Brücke. Es ist acht Jahre alt. Tippe an, was du daraus *sicher* weißt.",
			[
				["Am Tag der Aufnahme gab es die Brücke.", "Das ist auf dem Foto zu sehen.", true],
				["Die Brücke ist morgen geöffnet.", "Ein altes Foto kennt den morgigen Tag nicht."],
				["Die Brücke führte über den Fluss.", "Das ist auf dem Foto zu sehen.", true],
				["Man darf zu Fuß darüber.", "Regeln sieht man von oben nicht."],
			],
			"Fotos belegen nur, was damals sichtbar war!",
		),
	],
	tip: "Überlege, welches der drei Dinge selbst rund ist.",
	slips: ["Ein Stadtplan ist flach.", "Auch ein Luftbild ist ein flaches Foto."],
	practice: [
		choice("c1", "Du siehst auf einem Bild Hauswände, Fenster und Dächer aus der Luft. Was ist es?", "ein Schrägluftbild", [["ein Senkrechtluftbild", "Genau von oben wären keine Wände zu sehen."], ["eine Karte", "Eine Karte zeigt keine Fenster."]], "Wände siehst du nur, wenn du schräg blickst.", "Von genau oben siehst du nur Dächer."),
		tap("t1", "Was zeigt eine *Karte*, ein Luftbild aber nicht?", ["Straßennamen", "Baumkronen", "Kartenzeichen", "parkende Autos"], [0, 2], "Namen und Zeichen trägt erst jemand in die Karte ein.", "Denk an alles, was jemand dazuschreiben muss."),
	],
	bonus: [
		choice("baustelle", "Auf dem Luftbild von Mai führt ein Steg zum Park. Die Gemeinde meldet im Juni eine Sperre bis August. Was weißt du für Juli?",
			"Der Steg ist zu sehen, aber laut Meldung im Juli gesperrt.",
			[
				["Das Foto belegt, dass du den Steg auch im Juli nutzen kannst.", "Das Foto zeigt den Steg im Mai. Was geschah im Juni?"],
				["Die Sperre belegt, dass der Steg im Juli abgebaut ist.", "Eine Sperre sagt nur, ob du den Steg benutzen darfst."],
			], "Im Juli gilt laut Meldung die Sperre. Das ältere Foto zeigt den Steg, sagt aber nichts über die spätere Nutzung."),
		bonusTap("schulplan", "Du sollst die *Form des Schuldachs von oben* und den *Namen der Straße* prüfen. Wähle die beiden passenden Quellen.",
			["Senkrechtluftbild vom Schulgelände", "Foto der Eingangstür", "Stadtplan mit Straßennamen", "Globus mit Städten"],
			[0, 2], "Das Senkrechtluftbild zeigt den Umriss des Dachs. Im Stadtplan steht der Straßenname. Türfoto und Globus liefern diese Angaben nicht.",
			"Du brauchst einmal den Blick genau von oben und einmal eine Beschriftung."),
	],
	jobs: ["Vergleiche Luftbild und Karte: Wie findest du damit dein Schulgebäude?", "Ein älteres Luftbild zeigt eine Brücke. Reicht das für deinen Schulweg morgen? Begründe."],
	starts: ["Auf dem Luftbild erkenne ich …", "Die Karte hebt … hervor.", "Ich prüfe außerdem …"],
	topic: "Derselbe Ort in vier Medien",
	note: "Ein Ort, vier Blicke: Jedes Medium zeigt anderes.",
};

const drawing: StudioLesson = {
	id: "geo-karten",
	picture: toMap,
	explore: {
		kind: "beats",
		calls: ["Wichtiges auswählen", "Formen vereinfachen", "Zeichen setzen", "Legende ergänzen"],
		captions: [
			"Das *Luftbild* zeigt alles: Autos, Kinder, Schatten.",
			"Du *wählst aus*: Gebäude, Fluss, Straße und Wald bleiben.",
			"Du *vereinfachst*: Aus Dächern werden Flächen, die Autos sind weg.",
			"Du setzt *Kartenzeichen* für Schule, Kirche, Wald und Haltestelle.",
			"*Legende*, *Maßstab* und *Nordpfeil* machen die Karte lesbar.",
		],
	},
	finalLook: "4",
	hook: "Verwandle das Luftbild Schritt für Schritt in eine *Karte*. Was verschwindet?",
	found: "Eine Karte ist kein kleines Foto. Jemand hat *ausgewählt*, *vereinfacht* und *Zeichen* gesetzt.",
	pieces: [
		{
			title: "Drei Schritte zur Karte",
			text: "*Auswählen*: nur Wichtiges bleibt. *Vereinfachen*: Umrisse werden glatt. *Zeichen setzen*: Ein Symbol steht für eine Schule. Parkende Autos lässt du weg.",
			look: "2",
			chips: [[c("map", "Wichtiges", "auswählen"), c("map", "glatte Formen", "vereinfachen"), c("map", "Symbole", "Zeichen")]],
		},
		{
			title: "Die Legende erklärt",
			text: "Was ein *Kartenzeichen* bedeutet, steht in der *Legende*. Farben sind nicht überall gleich: Grün kann Wald heißen, in einer Höhenkarte aber *tiefes Land*.",
			look: "4",
		},
		{
			title: "Drei Arten von Karten",
			text: "*Topografische* Karten zeigen Gelände, Wege und Orte. *Physische* Karten betonen Höhen und Gewässer. *Thematische* Karten zeigen ein Thema, etwa Bodennutzung.",
			look: "3",
		},
	],
	rounds: [
		place(
			"boxes",
			"Welcher Schritt ist das?",
			"Leonie zeichnet einen Schulwegplan. Ordne zu.",
			[["a", "auswählen", "people"], ["v", "vereinfachen", "water"], ["z", "Zeichen setzen", "map"]],
			[
				["Sie lässt die parkenden Autos weg.", "a", "Sie entscheidet, was überhaupt auf den Plan kommt."],
				["Sie übernimmt nur Wege und Gebäude.", "a", "„Nur“ verrät: Sie sucht etwas aus."],
				["Sie glättet den zackigen Umriss der Schule.", "v", "Die Form wird einfacher."],
				["Aus dem krummen Zaun wird ein gerader Strich.", "v", "Die Form wird einfacher."],
				["Sie malt ein gelbes H an die Haltestelle.", "z", "Das H steht für etwas anderes: die Haltestelle."],
				["Ein Kreuz steht für die Kirche.", "z", "Ein Symbol ersetzt das Gebäude."],
			],
			"So wird aus einem Foto ein Plan!",
		),
		spot(
			"Lies die Karte",
			"Nutze die Legende. Tippe auf die gesuchte Stelle.",
			"4",
			[["schule", 480, 118, "Rotes Gebäude mit lila Zeichen und Fahne", 50], ["kirche", 680, 318, "Gebäude mit rotem Zeichen und Kreuz", 38], ["wald", 710, 84, "Grüne Fläche mit zwei Nadelbäumen", 54], ["halt", 560, 260, "Gelber Kreis an der Straße", 36], ["nord", 764, 318, "Pfeil rechts unten", 40]],
			[
				["Hier beginnt um acht der Unterricht.", "schule", "Schau in der Legende nach dem Zeichen für die Schule."],
				["Hier steigst du in den Bus.", "halt", "Die Haltestelle liegt an der Straße."],
				["Hier wachsen viele Bäume.", "wald", "Suche das Zeichen mit den Nadelbäumen."],
				["Hier läuten Glocken.", "kirche", "Das Zeichen der Kirche hat ein Kreuz."],
				["Das verrät dir, wo Norden ist.", "nord", "Suche den Pfeil mit dem Buchstaben N."],
			],
			"Ohne Legende wäre das nur Raten!",
		),
		mixer(
			"Baue eine vollständige Karte",
			"Wähle in jeder Zeile, was wirklich auf die Karte gehört.",
			["1", "2", "3", "4"],
			[
				["Die Schule bekommt", [["ein festes Zeichen", "", true], ["ein Foto der Klasse", "Ein Foto ist kein Kartenzeichen."], ["ihren Pausengong", "Töne kann eine Karte nicht zeigen."]], "."],
				["Eine Ecke gehört", [["dem Preis der Karte", "Der Preis hilft beim Lesen nicht."], ["der Legende", "", true], ["dem Wetter von heute", "Das Wetter ändert sich, die Karte bleibt."]], "."],
				["Unten stehen", [["Maßstab und Nordpfeil", "", true], ["die Autos vom Montag", "Autos sind vorübergehend. Sie bleiben weg."], ["alle Schülernamen", "Namen von Personen gehören nicht auf eine Karte."]], "."],
			],
			"Zeichen, Legende, Maßstab, Nordpfeil: fertig!",
		),
	],
	tip: "Auf der Karte gibt es einen Kasten, der alle Zeichen erklärt.",
	slips: ["Dieselbe Farbe kann auf zwei Karten Verschiedenes bedeuten.", "Ein Luftbild hat keine Kartenzeichen."],
	practice: [
		tap("t1", "Was gehört zu einer vollständigen Karte?", ["Titel", "Legende", "parkende Autos", "Maßstab"], [0, 1, 3], "Titel, Legende und Maßstab brauchst du zum Lesen. Autos fahren wieder weg.", "Überlege, was dir beim Lesen der Karte hilft."),
		choice("c1", "Leonie macht aus einem zackigen Gebäude ein glattes Rechteck. Was tut sie?", "Sie vereinfacht.", [["Sie wählt aus.", "Beim Auswählen lässt sie Dinge ganz weg."], ["Sie misst nach.", "Hier wird nichts gemessen."]], "Beim Vereinfachen werden Formen glatter.", "Die Form wird einfacher."),
	],
	bonus: [
		{
			...choice("gruen", "Dieselbe Fläche ist auf Karte A grün und auf Karte B gelb. Was erfährst du aus den beiden Legenden?",
				"A zeigt tiefes Land, B zeigt Grünland.",
				[
					["A zeigt tiefes Land, B zeigt Wald.", "Hast du in beiden Legenden bei Grün nachgesehen? Prüfe die Farbe auf Karte B."],
					["A zeigt hohes Land, B zeigt Grünland.", "Welche Farbe hat die Fläche auf Karte A? Lies dazu die linke Legende."],
				], "Grün steht auf Karte A für tiefes Land, Gelb auf Karte B für Grünland. A zeigt die Höhe, B die Nutzung derselben Fläche."),
			diagram: mapKeys,
		},
		bonusTap("radplan", "Welche zwei Schritte gehören zum *Auswählen*, wenn aus einem Luftbild ein Radwegplan wird?",
			["Umriss des Sees glätten", "Fahrradständer übernehmen", "Schule durch ein Zeichen ersetzen", "Parkende Autos weglassen"],
			[1, 3], "Du wählst aus, wenn du Fahrradständer übernimmst und parkende Autos weglässt. Glätten und Zeichen setzen ändern die Darstellung.",
			"Prüfe bei jedem Schritt, ob du dabei entscheidest, was bleibt und was entfällt."),
	],
	jobs: ["Erkläre an einem Schulwegplan, wie aus einem Luftbild eine Karte wird.", "Eine Karte zeigt große braune Flächen. Darfst du auf viele Wälder schließen? Begründe."],
	starts: ["Zuerst wähle ich … aus.", "Dann vereinfache ich …", "Zum Schluss trage ich … ein."],
	topic: "Wie aus einem Foto eine Karte wird",
	note: "Die Legende verrät, was jedes Zeichen bedeutet.",
};

const COLUMN: Control = { id: "s", label: "Spalte", stops: ["A", "B", "C", "D"] };
const ROW: Control = { id: "z", label: "Zeile", stops: ["1", "2", "3", "4"] };
const inField = ([s, z]: number[]): string => {
	const town = ATLAS_TOWNS.find(([, col, row]) => col === s && row === z);
	const name = `Suchfeld *${"ABCD"[s]}${z + 1}*`;
	return town ? `${name}: Hier liegt *${town[0]}*.` : `${name}: Hier liegt keiner der vier Orte.`;
};
const at = (name: string) => ([s, z]: number[]): boolean =>
	ATLAS_TOWNS.some(([town, col, row]) => town === name && col === s && row === z);
const book: StudioLesson = {
	id: "geo-atlas",
	picture: atlas,
	explore: { kind: "tune", controls: [COLUMN, ROW], start: [0, 0], read: inField, goal: at("Bergstadt") },
	finalLook: "s2 z2",
	hook: "Das Register sagt: *Bergstadt, Seite 24, C3*. Stell Spalte und Zeile ein!",
	found: "Buchstabe und Zahl treffen sich in einem Feld. Dort suchst du den Namen.",
	pieces: [
		{
			title: "Das Register führt dich hin",
			text: "Hinten im Atlas steht das *Ortsregister* mit allen Namen nach dem Alphabet. Es nennt *Seite* und *Suchfeld*. Karten zu einem Thema findest du im *Inhaltsverzeichnis*.",
			look: "s3 z0",
		},
		{
			title: "Was C3 bedeutet",
			text: "*C* ist die Spalte, *3* die Zeile. Das Suchfeld gilt nur für *diese eine Karte*. Für die Lage auf der Erde brauchst du Breiten- und Längengrade.",
			look: "s2 z2",
			chips: [[c("map", "Spalte", "C"), c("map", "Zeile", "3")]],
		},
		{
			title: "Digital suchen",
			text: "In einer digitalen Karte tippst du den Namen ein. Beim *Hineinzoomen* wird der Ausschnitt kleiner und genauer. Gibt es den Namen öfter, vergleichst du *Land und Nachbarorte*.",
			look: "s0 z1",
		},
	],
	rounds: [
		tune(
			"Finde die anderen Orte",
			"Lies im Register nach und stell das Suchfeld ein.",
			[COLUMN, ROW],
			[0, 0],
			inField,
			[
				["Suche Hafenau!", at("Hafenau"), "Hafenau steht im Register bei D1: Spalte D, Zeile 1."],
				["Suche Seedorf!", at("Seedorf"), "Seedorf steht im Register bei A2: Spalte A, Zeile 2."],
				["Suche Talheim!", at("Talheim"), "Talheim steht im Register bei B4: Spalte B, Zeile 4."],
			],
			"Mit Spalte und Zeile findest du jeden Ort!",
		),
		place(
			"rows",
			"Wo schlägst du nach?",
			"Lege zu jeder Frage den richtigen Teil des Atlas.",
			[["i", "Gibt es eine Karte zur Landnutzung?", "land"], ["r", "Auf welcher Seite liegt Bergstadt?", "people"], ["l", "Was heißt die gestrichelte Linie?", "map"]],
			[
				["Inhaltsverzeichnis", "i", "Es listet alle Karten nach Regionen und Themen auf."],
				["Ortsregister", "r", "Es listet Ortsnamen nach dem Alphabet auf."],
				["Legende", "l", "Sie erklärt Zeichen, Linien und Farben."],
			],
			"Du kennst dich in jedem Atlas aus!",
		),
		spot(
			"Umgekehrt: Welches Feld ist es?",
			"Diesmal gibt es keine Markierung. Tippe auf das genannte Feld.",
			"0",
			(
				[["A1", 0, 0], ["B4", 1, 3], ["C2", 2, 1], ["D3", 3, 2], ["A3", 0, 2]] as [string, number, number][]
			).map(([id, col, row]) => [id, field(col, row)[0], field(col, row)[1], `Feld in Spalte ${"ABCD"[col]}, Reihe ${row + 1} von oben`, 38] as [string, number, number, string, number]),
			[
				["Tippe auf D3.", "D3", "Geh erst zur Spalte D, dann drei Zeilen nach unten."],
				["Tippe auf A1.", "A1", "A1 liegt ganz oben links."],
				["Tippe auf C2.", "C2", "Geh erst zur Spalte C, dann zur zweiten Zeile."],
			],
			"Buchstabe zuerst, dann die Zahl!",
		),
	],
	tip: "Schau auf den Kartenrand: Dort stehen Buchstaben und Zahlen.",
	slips: ["Meridiane gehören zum Gradnetz der Erde, nicht zum Suchgitter.", "Entfernungen misst du mit dem Maßstab."],
	practice: [
		choice("c1", "Wo findest du einen Ortsnamen nach dem Alphabet?", "im Ortsregister", [["in der Legende", "Die Legende erklärt Zeichen."], ["auf dem Nordpfeil", "Er zeigt nur nach Norden."]], "Das Register ist wie ein Wörterbuch für Orte.", "Es steht meist ganz hinten im Atlas."),
		type("w1", "Spalte B, Zeile 2: Wie heißt das Suchfeld?", ["B2", "B 2"], "Erst der Buchstabe der Spalte, dann die Zahl der Zeile.", "Schreibe Buchstabe und Zahl zusammen."),
	],
	bonus: [
		choice("c2", "Die digitale Suche findet drei Orte mit gleichem Namen. Was tust du?",
			"Ich vergleiche Land, Region und Nachbarorte.",
			[
				["Ich nehme den ersten Treffer.", "Der erste Treffer kann der falsche sein."],
				["Ich nehme den größten Ort.", "Die Größe verrät nicht, welcher gemeint ist."],
			], "Vergleiche Land, Region und Nachbarorte mit dem, was du über den gesuchten Ort weißt. Sie helfen, gleichnamige Orte auseinanderzuhalten."),
		{ ...bonusType("suchweg", "Im Register steht „Bergsee 32 B2“. Auf Seite 32 liegt die Hütte eine Spalte rechts und zwei Zeilen tiefer. In welchem Feld liegt sie?",
			["C4", "C 4"], "C4 ist das Feld der Hütte. Von B gehst du nach rechts zu C und von Zeile 2 über 3 zu 4.",
			"Beginne bei B2. Nach rechts ändern sich die Buchstaben, nach unten die Zahlen."), diagram: atlasGrid },
	],
	jobs: ["Beschreibe deine Suche nach Bergstadt. Im Register steht: Seite 24, C3.", "Die digitale Suche findet drei Orte gleichen Namens. Wie wählst du den richtigen?"],
	starts: ["Zuerst öffne ich …", "Dann suche ich Spalte … und Zeile …", "Zum Schluss prüfe ich …"],
	topic: "Orte im Atlas schnell finden",
	note: "C3: Spalte C trifft Zeile 3.",
};

export const START: StudioLesson[] = [river, views, drawing, book];
