// Lernbereiche 6 and 7: the school town outside, and one question of today.
import { BENCHES, balance, corner, region, shade, sheet, square, town, trail, twoSources, WAY } from "../scenes/town";
import type { Control, StudioLesson } from "../types";
import { bonusTap, bonusType, choice, mark, mixer, place, spot, talk, tap, tune } from "./make";

const place6: StudioLesson = {
	id: "geo-stadt",
	picture: town,
	explore: {
		kind: "tune",
		controls: [
			{ id: "z", label: "Zeit", stops: ["früher", "heute"] },
			{ id: "u", label: "Tageszeit", stops: ["morgens", "abends"] },
		],
		start: [0, 0],
		read: ([z, u]) =>
			[
				["Früher: Morgens fahren Bauern zum *Markt*. Rundherum schützt eine *Mauer*.", "Früher: Abends geht es zurück ins Dorf, vorbei an Feldern."],
				["Heute: Morgens *pendeln* viele zur Arbeit oder Schule in die Stadt.", "Heute: Abends fahren sie zurück an ihren *Wohnort*."],
			][z][u],
		goal: ([z, u]) => z === 1 && u === 1,
	},
	finalLook: "z1 u1",
	hook: "Dreh an der *Zeit*! Was wurde aus der alten Stadt? Und wohin fahren alle?",
	found: "Der alte *Kern* ist noch da. Außen sind *Wohngebiete* und *Gewerbe* gewachsen. Jeden Tag wird hin und zurück *gependelt*.",
	pieces: [
		{
			title: "Alter Kern, neuer Rand",
			text: "Viele Städte haben einen *alten Kern*: enge Straßen, *Marktplatz*, Rathaus, Reste einer *Stadtmauer*. *Wohngebiete* und *Gewerbe* kamen später außen dazu. Das ist ein Muster, kein Bauplan.",
			look: "z1 u0 namen",
		},
		{
			title: "Was eine Stadt alles leistet",
			text: "Städte haben *Funktionen*: *Wohnen, Arbeiten, Versorgung, Bildung, Erholung, Verkehr*. Eine Schule erfüllt zum Beispiel die Funktion Bildung, ein Park die Funktion Erholung.",
			look: "z1 u0",
		},
		{
			title: "Stadt und Umland",
			text: "Aus dem *Umland* pendeln Menschen zur Arbeit oder Schule. Ihr Wohnort bleibt *derselbe*. Auch Einkäufe, Waren und Freizeit verbinden beide. Prüfe das an *deinem Schulort*!",
			look: "z1 u1",
		},
	],
	rounds: [
		spot(
			"Spuren in der Stadt",
			"Tippe auf die Stelle, zu der der Satz passt.",
			"z1 u0",
			[
				["markt", 400, 236, "Platz mit Marktständen in der Mitte", 40],
				["mauer", 302, 138, "graues Mauerstück links oben am Kern", 26],
				["wohnen", 122, 146, "Häusergruppe links oben", 56],
				["gewerbe", 650, 146, "große Hallen rechts oben", 60],
				["pendeln", 210, 180, "roter Pfeil auf der linken Straße", 34],
			],
			[
				["Hier wird seit Langem eingekauft.", "markt", "Suche die bunten Stände."],
				["Das ist ein Rest der alten Stadtgrenze.", "mauer", "Suche den grauen Bogen am alten Kern."],
				["Dieses Wohngebiet ist erst später entstanden.", "wohnen", "Neue Häuser stehen außerhalb des alten Kerns."],
				["Hier arbeiten viele in großen Hallen.", "gewerbe", "Gewerbegebiete liegen oft an großen Straßen am Rand."],
			],
			"Du liest eine Stadt wie eine Karte!",
		),
		place(
			"boxes",
			"Kern, Funktion oder Umland?",
			"Was beschreibt der Satz? Ordne zu.",
			[["k", "alter Kern", "earth"], ["f", "Funktion heute", "people"], ["u", "Stadt und Umland", "land"]],
			[
				["Eine Stadtmauer steht um einen alten Markt.", "k", "Mauern bauten Städte vor langer Zeit."],
				["Enge Straßen führen zum Rathaus.", "k", "Welcher Teil der Stadt ist eng gebaut?"],
				["In diesem Gebäude wird unterrichtet.", "f", "Hier geht es darum, was dort passiert."],
				["In diesem Park erholen sich Menschen.", "f", "Hier geht es darum, wozu der Ort dient."],
				["Viele fahren täglich aus Nachbarorten her.", "u", "Nachbarorte liegen rund um die Stadt."],
				["Die Läden versorgen auch die Dörfer ringsum.", "u", "Dörfer ringsum gehören zum Umland."],
			],
			"Drei Blicke auf dieselbe Stadt!",
		),
		place(
			"rows",
			"Wozu ist das da?",
			"Welche Funktion erfüllt der Ort vor allem?",
			[["v", "Versorgung", "sun"], ["b", "Bildung", "water"], ["e", "Erholung", "land"], ["w", "Verkehr", "plain"]],
			[
				["Bäckerei", "v", "Dort kaufst du ein."],
				["Wochenmarkt", "v", "Dort kaufst du ein."],
				["Schule", "b", "Dort lernst du."],
				["Bücherei", "b", "Dort leihst du Bücher."],
				["Spielplatz", "e", "Dort verbringst du freie Zeit."],
				["Bahnhof", "w", "Dort fahren Züge ab."],
			],
			"Deine Stadt hat viele Aufgaben!",
		),
	],
	tip: "Morgens hin, abends zurück.",
	slips: ["Bei einer Wanderung zieht man wirklich um.", "Dabei entstehen Berge, keine Fahrten."],
	practice: [
		choice("c1", "Woran erkennst du oft den *alten Kern* einer Stadt?", "am Marktplatz und an engen Straßen", [["an großen Hallen mit Parkplatz", "Die stehen meist außen im Gewerbegebiet."], ["an neuen Reihenhäusern", "Neue Wohngebiete liegen meist außen."]], "Dort stehen oft auch Rathaus und Kirche.", "Was gab es schon vor sehr langer Zeit?"),
		tap("t1", "Welche *Funktionen* erfüllt eine Stadt?", ["Wohnen", "Bildung", "Gebirgsbildung", "Versorgung"], [0, 1, 3], "Gebirge bilden sich im Erdinneren, nicht in der Stadt.", "Eins gehört zu den Platten der Erde."),
	],
	bonus: [
		choice("fabrik", "In einer alten Fabrik am Stadtrand sind heute nur Klassenzimmer. Was trägst du in eine Karte der *heutigen Funktionen* ein?",
			"Bildung, weil dort jetzt Unterricht stattfindet",
			[
				["Industrie, weil das Gebäude als Fabrik gebaut wurde", "Die Karte fragt nach der Nutzung heute."],
				["Wohnen, weil nebenan neue Wohnhäuser stehen", "Die Häuser nebenan verraten noch nicht, was in der Fabrik geschieht."],
			], "Du trägst Bildung ein, weil dort jetzt unterrichtet wird. Die frühere Bauform verrät die heutige Funktion nicht sicher."),
		bonusTap("umland", "Welche beiden Beobachtungen belegen eine Verbindung *zwischen Stadt und Umland*?",
			["Ein Bus verbindet zwei Viertel der Stadt.", "Ein Dorf liefert Gemüse auf den Markt der Stadt.", "Stadtkinder fahren zum Badesee im Nachbardorf.", "In der Altstadt entsteht eine neue Schule."],
			[1, 2], "Gemüse aus dem Dorf für den Stadtmarkt und Stadtkinder am Badesee im Dorf zeigen die Verbindung. Waren und Freizeitwege führen über die Stadtgrenze.",
			"Suche in jeder Beobachtung die zwei Orte. Liegen beide in der Stadt?"),
	],
	jobs: ["Beschreibe am gedachten Schulort: Stadtkern, eine Funktion, eine Verbindung zum Umland.", "In einer alten Fabrik sind heute Wohnungen. Was lernst du daraus für deine Karte?"],
	starts: ["Zum alten Kern gehört …", "Die Schule erfüllt …", "Aus dem Umland …"],
	topic: "Alter Kern, Funktionen und Umland",
	note: "Alter Kern in der Mitte, Neues am Rand.",
};

const trip: StudioLesson = {
	id: "geo-exkursion",
	picture: shade,
	explore: {
		kind: "slide",
		from: "9 Uhr",
		to: "17 Uhr",
		label: "Uhrzeit an einem Sommertag",
		stops: [
			"9 Uhr: Die Sonne steht im *Osten*. *Bank A* liegt im Schatten.",
			"13 Uhr: Die Sonne steht im *Süden*. Jetzt ist *Bank B* schattig.",
			"17 Uhr: Die Sonne steht im *Westen*. Nun liegt *Bank C* im Schatten.",
		],
		goal: 2,
	},
	finalLook: "2",
	hook: "Welche *Bank* liegt im Schatten? Dreh die Uhr weiter und schau genau hin!",
	found: "Alle drei, aber nie *gleichzeitig*! Eine Beobachtung gilt nur für ihre *Uhrzeit*. Schreib sie deshalb immer dazu.",
	pieces: [
		{
			title: "Frage, Route, Bogen",
			text: "Eine *Exkursion* beginnt mit einer *Frage*. Mit dem Stadtplan plant ihr eine *Route* mit *Haltepunkten*. Auf einem *Beobachtungsbogen* notiert ihr, was ihr seht.",
			look: "0",
		},
		{
			title: "Beobachtung oder Meinung?",
			text: "Notiere *Ort, Datum, Uhrzeit und Wetter*. „Bank A liegt im Schatten“ ist eine *Beobachtung*: Andere können sie prüfen. „Hier ist es schön“ ist eine *Meinung*.",
			look: "0",
			picture: sheet,
		},
		{
			title: "Fragen und auswerten",
			text: "Fragen für eine *Befragung* stimmt ihr ab. Mitmachen ist *freiwillig*, *Namen* schreibt ihr nicht auf. Danach zeichnet ihr eine Skizze und nennt, was *offen* ist.",
			look: "2",
		},
	],
	rounds: [
		place(
			"steps",
			"Von der Frage zur Karte",
			"Bringe eure Exkursion in die richtige Reihenfolge.",
			[["1", "1.", "map"], ["2", "2.", "people"], ["3", "3.", "sun"], ["4", "4.", "land"]],
			[
				["Frage festlegen: Wo ist Schatten?", "1", "Ohne Frage weißt du nicht, was du suchst."],
				["Route und Haltepunkte markieren", "2", "Das machst du mit dem Stadtplan, bevor ihr losgeht."],
				["Schatten und Uhrzeit vor Ort notieren", "3", "Das geht erst am Haltepunkt."],
				["Ergebnis in einer Skizze zeigen", "4", "Ausgewertet wird am Schluss."],
			],
			"So wird aus einem Spaziergang Forschung!",
		),
		spot(
			"Es ist 13 Uhr",
			"Tippe auf den Ort, zu dem die Notiz passt.",
			"1",
			[
				...BENCHES.map(([name, x, y]) => [name.toLowerCase(), x, y, `Bank ${name}`, 36] as [string, number, number, string, number]),
				["schule", 33, 318, "rotes Gebäude links", 44],
				["buch", 762, 318, "blaues Gebäude rechts", 44],
			],
			[
				["Hier beginnt eure Route.", "schule", "Ihr startet an der Schule."],
				["Diese Bank liegt *jetzt* im Schatten.", "b", "Schau, wohin die Schatten um 13 Uhr zeigen."],
				["Diese Bank war um 9 Uhr schattig.", "a", "Morgens fallen Schatten nach Westen, also nach links."],
				["Hier wird es erst gegen 17 Uhr schattig.", "c", "Abends fallen Schatten nach Osten, also nach rechts."],
			],
			"Mit Uhrzeit ist jede Notiz etwas wert!",
		),
		mark(
			"notes",
			"Räum den Beobachtungsbogen auf",
			"Tippe auf die drei *Beobachtungen*, die andere nachprüfen können.",
			[
				["9 Uhr: Bank A liegt im Schatten.", "Ja: Ort, Uhrzeit und Merkmal sind klar.", true],
				["Das ist die schönste Bank der Stadt.", "Schön ist eine Meinung."],
				["Neben dem Weg stehen drei Bäume.", "Ja: Das kann jeder nachzählen.", true],
				["Bestimmt sitzt hier nie jemand.", "Das ist eine Vermutung. „Nie“ kannst du nicht sehen."],
				["13 Uhr: Bank C steht in der Sonne.", "Ja: Ort, Uhrzeit und Merkmal sind klar.", true],
			],
			"Meinung raus, Beobachtung rein!",
		),
	],
	tip: "Gesucht ist etwas, das du zählen kannst.",
	slips: ["Du kannst nicht in alle Menschen hineinschauen.", "„Ganz“ und „immer“ kann niemand beobachten."],
	practice: [
		choice("c1", "Was gehört zu *jeder* Beobachtung auf dem Bogen?", "Ort, Datum und Uhrzeit", [["die Namen der Leute auf der Bank", "Namen schreibt ihr nicht auf."], ["ob es dir dort gefällt", "Das ist eine Meinung."]], "Nur so kann jemand deine Beobachtung prüfen.", "Der Schatten wandert. Was musst du also wissen?"),
		tap("t1", "Was braucht ihr *vor* dem Losgehen?", ["eine Frage", "eine Route", "das fertige Ergebnis", "einen Beobachtungsbogen"], [0, 1, 3], "Das Ergebnis kommt erst nach dem Beobachten.", "Eins davon könnt ihr noch nicht haben."),
	],
	bonus: [
		choice("schatten", "Bank A liegt um 9 Uhr im Schatten, Bank B um 13 Uhr in der Sonne. Was fehlt für einen fairen Vergleich der beiden Plätze *um 13 Uhr*?",
			"Ein Eintrag zu Bank A um 13 Uhr am selben Tag",
			[
				["Ein zweiter Eintrag zu Bank A um 9 Uhr", "Damit prüfst du den Morgen. Für welche Uhrzeit brauchst du den Vergleich?"],
				["Ein Eintrag zu Bank B um 9 Uhr am selben Tag", "Damit kannst du beide Bänke morgens vergleichen. Gefragt ist der Mittag."],
			], "Für Bank A fehlt ein Eintrag um 13 Uhr am selben Tag. Der Schatten wandert. Darum brauchst du für beide Bänke eine Beobachtung zur gleichen Zeit."),
		bonusTap("antwortbogen", "Zwei Gruppen befragen Kinder zum Schulweg. Welche zwei Regeln machen die Befragung vergleichbar und schützen die Befragten?",
			["Beide Gruppen verwenden dieselbe Frage.", "Die Gruppen ändern die Frage je nach Antwort.", "Beide Gruppen notieren die Namen zur Kontrolle.", "Alle antworten freiwillig und ohne Namen."],
			[0, 3], "Dieselbe Frage macht die Antworten vergleichbar. Freiwilliges Antworten ohne Namen schützt die Befragten. Namen braucht ihr für die Auswertung nicht.",
			"Was muss bei beiden Gruppen gleich bleiben? Welche persönlichen Angaben braucht ihr gar nicht?"),
	],
	jobs: ["Plane eine Kartierung: Wo gibt es zwischen Schule und Bücherei schattige Sitzplätze?", "Eine Gruppe beobachtet morgens, die andere mittags. Warum passen ihre Schattenkarten nicht zusammen?"],
	starts: ["Unsere Frage lautet …", "Auf der Route …", "Am Haltepunkt notieren wir …"],
	topic: "Eine Exkursion planen und auswerten",
	note: "Schatten wandern. Notiere immer die Uhrzeit!",
};

const BENCH: Control = { id: "b", label: "Bank", stops: ["auf dem Gehweg", "in der Sonne", "unter dem Baum"] };
const DOOR: Control = { id: "z", label: "Eingang", stops: ["Stufen", "Rampe"] };
const better: StudioLesson = {
	id: "geo-lebensqualitaet",
	picture: region,
	explore: {
		kind: "choose",
		options: [
			{ text: "Stadtplan", say: "Er zeigt *Straßen und Einrichtungen*, zum Beispiel Schule und Bücherei." },
			{ text: "Wanderkarte", say: "Sie zeigt *Wege, Gelände und Höhen*. Der Gipfel liegt 640 m hoch." },
			{ text: "Liniennetz", say: "Es zeigt *Linien und Haltestellen*, aber *keine echten Entfernungen*." },
			{ text: "Radkarte", say: "Sie zeigt Wege, die fürs *Radfahren* wichtig sind." },
		],
	},
	finalLook: "3",
	hook: "Dieselbe Gegend, vier *Karten*. Welche nimmst du für den *Bus*, welche für den *Berg*?",
	found: "Die beste Karte ist die, die *deine Frage* beantwortet: das *Liniennetz* für den Bus, die *Wanderkarte* für den Berg.",
	pieces: [
		{
			title: "Erst die Frage, dann die Karte",
			text: "Eine *ÖPNV-Karte* zeigt Linien und Haltestellen von Bus und Bahn. Ein *Linienplan* ist oft *nicht maßstäblich*: Miss dort keine Wege! Abfahrtszeiten stehen im *Fahrplan*.",
			look: "3",
		},
		{
			title: "Gut für wen?",
			text: "Leonie möchte Schatten, Oma Hilde *kurze Wege mit Sitzplätzen*, Luis braucht mit dem Rollstuhl einen *stufenlosen* Eingang. *Lebensqualität* hat viele Seiten.",
			look: "b1 z0",
			picture: corner,
		},
		{
			title: "Ein guter Vorschlag",
			text: "Er nennt *Ort, Betroffene, Belege* und mögliche *Nachteile*. Ob ein Weg wirklich stufenlos und sicher ist, zeigt keine Linie auf der Karte. *Prüft es vor Ort!*",
			look: "b0 z1",
			picture: corner,
		},
	],
	rounds: [
		tune(
			"Verbessere den Platz",
			"Oma Hilde und Luis testen deine Ideen.",
			[BENCH, DOOR],
			[0, 0],
			([b, z]) =>
				`${["Die Bank *versperrt* den Gehweg: Luis kommt nicht vorbei.", "Oma Hilde sitzt in der *Sonne*. Der Gehweg ist frei.", "Oma Hilde sitzt im *Schatten*. Der Gehweg ist frei."][b]} ${z ? (b ? "Luis rollt über die *Rampe* hinein." : "Die Rampe nützt ihm so nichts.") : "Vor dem Eingang sind *Stufen*."}`,
			[
				["Oma Hilde möchte an einem heißen Tag im Schatten sitzen.", ([b]) => b === 2, "Wo wirft der Baum seinen Schatten hin?"],
				["Luis möchte jetzt auch allein in die Bücherei.", ([b, z]) => b === 2 && z === 1, "Lass die Bank unter dem Baum. Was hält Luis noch auf?"],
				["Es wird kühl. Oma Hilde möchte Sonne, Luis freie Fahrt.", ([b, z]) => b === 1 && z === 1, "Die Bank darf den Gehweg nicht versperren."],
			],
			"Ein Platz, an dem alle klarkommen!",
			{ picture: corner },
		),
		place(
			"rows",
			"Welche Karte hilft?",
			"Zu welcher Karte greifst du bei dieser Frage?",
			[["s", "Stadtplan", "water"], ["w", "Wanderkarte", "earth"], ["l", "Liniennetz", "fire"], ["r", "Radkarte", "land"]],
			[
				["In welcher Straße liegt die Bücherei?", "s", "Gesucht sind Straßen und Einrichtungen."],
				["Wie steil wird es bis zum Gipfel?", "w", "Du brauchst Höhenlinien."],
				["Wo steige ich in die Linie 2 um?", "l", "Du brauchst Linien und Haltestellen."],
				["Welcher Bus fährt zum Waldrand?", "l", "Du brauchst Linien und Haltestellen."],
				["Wo gibt es einen eigenen Radweg?", "r", "Du bist mit dem Fahrrad unterwegs."],
			],
			"Für jede Frage die passende Karte!",
		),
		spot(
			"Mit dem Bus zur Bücherei",
			"Lies das Liniennetz. Tippe auf die richtige Haltestelle.",
			"3",
			[
				["start", 130, 320, "Haltestelle ganz unten links, blaue Linie", 30],
				["markt", 330, 110, "großer Kreis, an dem sich beide Linien treffen", 32],
				["buch", 620, 110, "Haltestelle rechts oben, blaue Linie", 30],
				["wald", 716, 250, "letzte Haltestelle rechts, rote Linie", 30],
			],
			[
				["Du startest am Anfang der *Linie 2*, unten links.", "start", "Linie 2 ist blau."],
				["Hier fahren *beide* Linien.", "markt", "Suche den Punkt, an dem sich Rot und Blau treffen."],
				["Hier steigst du für die *Bücherei* aus.", "buch", "Folge der blauen Linie nach rechts."],
				["Danach willst du wandern: Hier endet *Linie 1*.", "wald", "Linie 1 ist rot. Folge ihr nach rechts."],
			],
			"Angekommen, ohne dich zu verfahren!",
		),
	],
	tip: "Du brauchst Linien und Haltestellen.",
	slips: ["Die zeigt, wann Dinosaurier lebten, aber keinen Bus.", "Auf einem Globus findest du keine Haltestelle."],
	practice: [
		choice("c1", "Du willst wissen, wie *steil* eine Wanderung wird. Welche Karte nimmst du?", "eine Wanderkarte mit Höhenlinien", [["ein Liniennetz", "Das zeigt Busse und Bahnen."], ["eine Weltkarte", "Dein Wanderweg ist darauf nicht zu sehen."]], "Eng liegende Höhenlinien bedeuten: Hier ist es steil.", "Denk an die braunen Linien."),
		tap("t1", "Für wen ist ein *stufenloser* Eingang besonders wichtig?", ["für jemanden im Rollstuhl", "für jemanden mit Kinderwagen", "für jemanden mit rotem Schulranzen"], [0, 1], "Räder kommen über Stufen schlecht hinweg.", "Wer ist auf Rädern unterwegs?"),
	],
	bonus: [
		choice("planwechsel", "Im Busplan liegen Schule und Bücherei dicht zusammen. Luis braucht einen kurzen Weg ohne Stufen. Wie prüft er, ob der Weg passt?",
			"Er prüft die Weglänge im Stadtplan mit Maßstab und die Stufen vor Ort.",
			[
				["Er misst den Abstand im Linienplan und prüft die Stufen vor Ort.", "Die Linien im Busplan sind oft verkürzt oder gestreckt."],
				["Er prüft die Länge im Stadtplan und schließt aus der kurzen Strecke auf einen stufenlosen Weg.", "Kann auch auf einem kurzen Weg eine Treppe liegen?"],
			], "Ein Stadtplan mit Maßstab hilft bei der Weglänge. Die Stufen prüft Luis vor Ort. Weder der Abstand im Linienplan noch ein kurzer Weg belegt, dass der Weg stufenlos ist."),
		bonusTap("rastplatz", "Oma Hilde braucht eine Bank, Leonie möchte Schatten. Luis muss mit dem Rollstuhl durchkommen. Welche beiden Standorte passen für alle drei?",
			["Bank im Schatten neben dem freien Weg", "Bank in der Sonne auf einem breiten Platz", "Bank im Baumschatten mit freier Durchfahrt", "Bank im Schatten quer vor der Rampe"],
			[0, 2], "Die Bank im Schatten neben dem freien Weg und die Bank im Baumschatten mit freier Durchfahrt bieten Sitzplatz und Schatten. Luis kann an beiden vorbei.",
			"Prüfe bei jedem Platz drei Dinge. Kann man sitzen, sitzt man im Schatten und bleibt der Weg frei?"),
	],
	jobs: ["Du fährst mit dem Bus zur Bücherei und wanderst danach. Wähle Karten und begründe.", "Am Schulweg soll eine Bank stehen. Bewerte die Idee aus zwei Sichten."],
	starts: ["Für die Busfahrt …", "Für die Wanderung …", "Vor Ort prüfe ich …"],
	topic: "Passende Karten und bessere Wege",
	note: "Liniennetz: gut zum Umsteigen, nicht zum Messen.",
};

const today: StudioLesson = {
	id: "geo-aktuelle-frage",
	picture: square,
	explore: {
		kind: "tune",
		controls: [
			{ id: "z", label: "Der Platz", stops: ["heute", "geplant"] },
			{ id: "w", label: "Fußweg", stops: ["ausblenden", "messen"] },
		],
		start: [0, 0],
		read: ([z, w]) =>
			[
				["Heute: Auf dem Platz parken *Autos*. Zu Fuß musst du außen herum.", `Heute ist der Fußweg von der Schule zur Bücherei *${WAY[0]} m* lang.`],
				["Geplant: *Bäume, Bänke* und ein Weg quer über den Platz.", `Geplant: Der Fußweg ist nur noch *${WAY[1]} m* lang.`],
			][z][w],
		goal: ([z, w]) => z === 1 && w === 1,
	},
	finalLook: "z1 w1",
	hook: "Eine *erfundene* Gemeinde plant einen Platz neu. Was ändert sich für deinen *Weg*?",
	found: `Der Weg wird *${WAY[0] - WAY[1]} m kürzer*. Aus „Neuer Platz“ ist eine Frage geworden, die du *untersuchen* kannst.`,
	pieces: [
		{
			title: "Was, wo, wann, wer?",
			text: "Ein geographisches *Ereignis* hat einen *Ort* und *Folgen im Raum*. Kläre zuerst: *Was* passiert *wo* und *wann*? *Wen* betrifft es?",
			look: "z0 w1",
		},
		{
			title: "Vom Thema zur Frage",
			text: "„Unser Platz“ ist nur ein *Thema*. Eine *Untersuchungsfrage* ist genauer: „Wie verändert der Umbau des Platzes die *Fußwege* der Schulkinder?“",
			look: "z1 w1",
		},
		{
			title: "Dein echtes Ereignis",
			text: "Sucht in der Klasse ein *echtes, aktuelles* Ereignis. Prüft das *Datum*. Belastet dich eine Nachricht? Sprich mit Erwachsenen und nimm ein *anderes Thema*.",
			look: "z1 w0",
		},
	],
	rounds: [
		place(
			"rows",
			"Zerlege die Nachricht",
			"Was erfährst du womit? Ordne zu.",
			[["o", "Wo?", "map"], ["z", "Wann?", "sun"], ["b", "Wen betrifft es?", "people"], ["f", "Was fragst du?", "land"]],
			[
				["auf dem Platz vor der Bücherei", "o", "Das ist ein Ort."],
				["Beratung am 4. Mai", "z", "Das ist ein Datum."],
				["Kinder auf dem Schulweg", "b", "Das sind Menschen."],
				["Leute, die dort parken", "b", "Das sind Menschen."],
				["Welche Fußwege werden kürzer?", "f", "Achte auf das Fragezeichen."],
			],
			"Jetzt weißt du genau, worum es geht!",
		),
		mark(
			"notes",
			"Fragen für Forscher",
			"Tippe auf die drei Fragen, die du auf dem Platz *untersuchen* kannst.",
			[
				["Wie viele Parkplätze fallen weg?", "Ja: Das kannst du am Plan zählen.", true],
				["Ist der neue Platz cool?", "Das ist Geschmackssache."],
				["Wo entsteht neuer Schatten?", "Ja: Das kannst du mit den Bäumen auf dem Plan untersuchen.", true],
				["Wie lang ist der Weg zur Bücherei?", "Ja: Das kannst du messen.", true],
				["Warum gibt es überhaupt Städte?", "Spannend, aber viel zu groß für einen Platz."],
			],
			"Messen, zählen, vergleichen: So wird untersucht!",
		),
		mixer(
			"Baue deine Untersuchungsfrage",
			"Wähle in jeder Zeile, was die Frage genau macht.",
			["z0 w0", "z1 w0", "z0 w1", "z1 w1"],
			[
				["Wie verändert", [["irgendwas", "Nenne das Ereignis genau."], ["der geplante Umbau", "", true], ["das Leben", "Das ist viel zu groß."]]],
				["des Platzes", [["vor der Bücherei", "", true], ["irgendwo", "Nenne den Ort."], ["auf der ganzen Welt", "Der Umbau betrifft nur einen Platz."]]],
				["die", [["ganze Welt", "Das kannst du nicht untersuchen."], ["Sache", "Das ist zu ungenau."], ["Fußwege der Schulkinder", "", true]], "?"],
			],
			"Ereignis, Ort, Folge, Betroffene: eine starke Frage!",
		),
	],
	tip: "Eine der Fragen kannst du auf einer Karte untersuchen.",
	slips: ["Wo und wie willst du das messen?", "Das ist dein Geschmack, dafür brauchst du keine Karte."],
	practice: [
		choice("c1", "Was macht aus einem Thema eine *räumliche* Frage?", "ein Ort und eine Folge, die man prüfen kann", [["möglichst schwierige Wörter", "Einfache Wörter sind besser."], ["ein lustiger Titel", "Der Titel klärt nichts."]], "Du musst wissen, wo du hinschauen sollst und worauf.", "Denk an den Platz und den Fußweg."),
		tap("t1", "Was klärst du *zuerst* über ein Ereignis?", ["Was ist passiert?", "Wo?", "Wer hat das schönste Foto?", "Wann?"], [0, 1, 3], "Schöne Fotos erklären das Ereignis nicht.", "Drei Fragen helfen beim Verstehen."),
	],
	bonus: [
		bonusType("w1", "Heute sind es 140 m, geplant sind 100 m. Wie viele Meter sparst du bei *Hin- und Rückweg* zusammen?",
			["80", "80 m", "80 Meter"], "Hin und zurück sparst du 80 m. Der Plan verkürzt einen Weg um 140 m − 100 m = 40 m. Diese Strecke sparst du zweimal.",
			"Berechne zuerst, wie viel kürzer ein Weg wäre. Wie oft gehst du ihn am Tag?"),
		choice("planstand", "Eine Meldung von März kündigt einen Umbau für Juni an. Im Juli findest du nur diesen Text. Was darfst du in deinem Bericht schreiben?",
			"Für Juni war ein Umbau geplant. Ob er begonnen hat, muss ich noch prüfen.",
			[
				["Der Umbau begann im Juni, weil die Meldung diesen Monat nennt.", "Ist das ein angekündigter oder ein beobachteter Baubeginn?"],
				["Der Umbau wurde abgesagt, weil es keine neue Meldung gibt.", "Du hast keine weitere Meldung gefunden. Belegt das schon eine Absage?"],
			], "Der Umbau war für Juni geplant. Ob er begonnen hat, bleibt offen. Der Text aus März belegt die Ankündigung und kann den späteren Beginn noch nicht bestätigen."),
	],
	jobs: ["Schreibe zum erfundenen Platzumbau eine Untersuchungsfrage. Nenne Ort und Betroffene.", "Ein Artikel ist zwei Jahre alt, die Planung läuft noch. Ist das Thema aktuell?"],
	starts: ["Wie verändert …", "Dazu brauche ich …", "Das Beispiel ist …"],
	topic: "Vom Ereignis zur Untersuchungsfrage",
	note: "Heute und geplant: Was ändert sich im Raum?",
};

const proof: StudioLesson = {
	id: "geo-quellen",
	picture: trail,
	explore: {
		kind: "slide",
		from: "zwei Seiten",
		to: "Ursprung",
		label: "Verfolge die Spur",
		stops: [
			"Seite A und Seite B melden dasselbe. Sind das *zwei Belege*?",
			"Schau genau hin: Der *Wortlaut* ist gleich!",
			"Beide haben dieselbe *Pressemitteilung* übernommen. Das ist nur *eine* Quelle.",
		],
		goal: 2,
	},
	finalLook: "2",
	hook: "Zwei *Webseiten* sagen dasselbe. Dann stimmt es sicher, oder? Verfolge die Spur!",
	found: "Zwei Adressen, aber nur *eine Quelle*! Frag immer: Woher kommt die Nachricht *ursprünglich*?",
	pieces: [
		{
			title: "Plan und Zeitung",
			text: "Der *Gemeindeplan* zeigt, was die Gemeinde *vorhat*. Die *Zeitung* nennt den Anlass und verschiedene *Stimmen*. Beide sind Quellen mit eigenem *Zweck*.",
			look: "0",
			picture: twoSources,
		},
		{
			title: "Vier Prüffragen",
			text: "Prüfe jede Quelle: *Wer* hat sie gemacht? *Wann*? Um *welchen Ort* geht es? Welche *Belege* nennt sie? Das machst du selbst, die App kann es nicht.",
			look: "1",
		},
		{
			title: "Tatsache, Planung, Meinung",
			text: "„Die Sitzung war am 4. Mai“ kannst du *prüfen*. „Es sollen Bäume kommen“ ist eine *Planung*, noch nicht gebaut. „Schön!“ ist eine *Meinung*, kein Beweis.",
			look: "2",
		},
	],
	rounds: [
		spot(
			"Lies beide Quellen",
			"Tippe auf die Stelle, die deine Frage beantwortet.",
			"0",
			[
				["datum", 200, 340, "Zeile unter dem Plan", 40],
				["plan", 200, 194, "Zeichnung mit Weg und Kreisen", 80],
				["gut", 601, 152, "obere Sprechblase in der Zeitung", 34],
				["schlecht", 601, 234, "untere Sprechblase in der Zeitung", 34],
			],
			[
				["Von wann ist der Plan?", "datum", "Suche ein Datum."],
				["Wo sollen Bäume und Weg hin?", "plan", "Das zeigt nur eine Zeichnung."],
				["Wer ist *für* den Umbau?", "gut", "Suche eine freundliche Stimme."],
				["Wer ist *dagegen*?", "schlecht", "Suche eine Stimme, die etwas kritisiert."],
			],
			"Zwei Quellen, zwei Aufgaben!",
			twoSources,
		),
		place(
			"boxes",
			"Tatsache, Planung oder Meinung?",
			"Ordne die Sätze zu.",
			[["t", "Tatsache prüfen", "water"], ["p", "Planung", "map"], ["m", "Meinung", "people"]],
			[
				["Die Sitzung war am 4. Mai.", "t", "Das kannst du nachschlagen."],
				["Heute stehen acht Autos auf dem Platz.", "t", "Das kannst du nachzählen."],
				["Der Entwurf sieht neue Bänke vor.", "p", "„Sieht vor“ heißt: Es ist noch nicht gebaut."],
				["Der Weg soll quer über den Platz führen.", "p", "Achte auf das Wort „soll“."],
				["Oma Hilde findet den Entwurf schön.", "m", "„Findet“ verrät es."],
				["Herrn Brandl ist das zu teuer.", "m", "„Zu teuer“ ist eine Bewertung."],
			],
			"Du trennst sauber, was zusammen in einem Text steht!",
		),
		mark(
			"notes",
			"Abgeschrieben?",
			"Welche drei Spuren verraten eine *gemeinsame Quelle*?",
			[
				["Beide haben genau denselben Wortlaut.", "Ja: So etwas passiert selten zufällig.", true],
				["Seite B hat größere Buchstaben.", "Die Schriftgröße sagt nichts über die Herkunft."],
				["Beide machen denselben Tippfehler.", "Ja: Fehler werden mit abgeschrieben.", true],
				["Unter beiden steht „Quelle: Gemeinde“.", "Ja: Beide nennen denselben Ursprung.", true],
				["Seite A hat ein Foto von einem Hund.", "Der Hund hilft hier leider nicht."],
			],
			"Spurensuche gelungen!",
		),
	],
	tip: "Du hast gerade gesehen, woher beide Texte stammen.",
	slips: ["Beide können voneinander abgeschrieben haben.", "Eine Adresse verrät das Datum nicht."],
	practice: [
		choice("c1", "Was zeigt ein *Gemeindeplan* zum Umbau?", "was die Gemeinde vorhat", [["was alle Anwohner denken", "Stimmen findest du eher in der Zeitung."], ["was schon fertig gebaut ist", "Ein Plan ist noch keine Baustelle."]], "Ein Plan zeigt eine Absicht.", "Das Wort Plan hilft dir."),
		tap("t1", "Was prüfst du bei *jeder* Quelle?", ["Wer hat sie gemacht?", "Von wann ist sie?", "Hat sie bunte Bilder?", "Welche Belege nennt sie?"], [0, 1, 3], "Bunte Bilder machen eine Quelle nicht besser.", "Eine Frage hat nichts mit dem Inhalt zu tun."),
	],
	bonus: [
		choice("drei-berichte", "Die Zeitung übernimmt den Plan der Gemeinde und befragt selbst drei Anwohner. Ein Blog kopiert den Artikel. Was hat die Zeitung als eigenen Beleg gewonnen?",
			"die Aussagen der drei Anwohner",
			[
				["die Angaben im Plan", "Wer hat den Plan aufgestellt?"],
				["eine zweite Bestätigung durch den Blog", "Der Blog hat keine weiteren Menschen befragt."],
			], "Die Aussagen der drei Anwohner hat die Zeitung selbst gesammelt. Der Plan stammt von der Gemeinde. Die Kopie im Blog fügt keinen Beleg hinzu."),
		bonusTap("protokoll", "Im Protokoll steht „Am Dienstag beschloss der Rat in seiner Sitzung, auf dem Platz zwei Bäume zu pflanzen.“ Welche beiden Aussagen belegt das Protokoll?",
			["Am Dienstag fand eine Sitzung statt.", "Die beiden Bäume stehen schon.", "Der Rat hat die Pflanzung zweier Bäume beschlossen.", "Alle Anwohner begrüßen die Bäume."],
			[0, 2], "Die Sitzung am Dienstag und der Beschluss über zwei Bäume sind belegt. Ob sie schon stehen und was die Anwohner denken, bleibt offen.",
			"Unterscheide den Beschluss, seine Umsetzung und die Meinung anderer."),
	],
	jobs: ["Vergleiche Gemeindeplan und Zeitungsbericht zum erfundenen Platzumbau.", "Zwei Berichte haben denselben Wortlaut. Wie prüfst du sie?"],
	starts: ["Der Gemeindeplan zeigt …", "Der Zeitungsbericht nennt …", "Bei beiden prüfe ich …"],
	topic: "Quellen vergleichen und prüfen",
	note: "Zwei Seiten, eine Quelle. Frag nach dem Ursprung!",
};

const WEIGHT = ["egal", "wichtig", "sehr wichtig"];
const verdict: StudioLesson = {
	id: "geo-urteil",
	picture: balance,
	explore: {
		kind: "tune",
		controls: [
			{ id: "w", label: "Kurze Fußwege sind mir", stops: WEIGHT },
			{ id: "p", label: "Parkplätze sind mir", stops: WEIGHT },
		],
		start: [0, 0],
		read: ([w, p]) =>
			w === p
				? w === 0
					? "Nichts liegt auf der Waage: Ohne *Kriterien* gibt es kein Urteil."
					: "Beides zählt gleich viel. Die Waage steht *still*."
				: w > p
					? `Kurze Wege wiegen mehr: Du bist *für den Umbau*.${p ? "" : " Aber was sagen die Autofahrer?"}`
					: `Parkplätze wiegen mehr: Du bist *gegen den Umbau*.${w ? "" : " Aber was sagen die Schulkinder?"}`,
		goal: ([w, p]) => w > 0 && p > 0 && w !== p,
	},
	finalLook: "w2 p1",
	hook: "Umbau: ja oder nein? Lege *beide* Gewichte auf die Waage. Wohin kippt sie bei dir?",
	found: "Der Plan ist gleich geblieben. Nur deine *Gewichte* haben entschieden. Darum musst du sie *begründen*!",
	pieces: [
		{
			title: "Beleg und Kriterium",
			text: `Ein *Beleg* ist eine geprüfte Angabe: „Der Weg wird ${WAY[0] - WAY[1]} m kürzer.“ Ein *Kriterium* ist dein Maßstab, etwa *Erreichbarkeit*. Zusammen ergeben sie eine Begründung.`,
			look: "w1 p0",
		},
		{
			title: "Gleiche Tatsachen, zwei Urteile",
			text: "Oma Hilde wünscht sich kurze Wege, Herr Brandl braucht Parkplätze. Beide lesen *denselben Plan* und urteilen *verschieden*. Fair ist, wer beide Seiten *abwägt*.",
			look: "w1 p2",
		},
		{
			title: "Was bleibt offen?",
			text: "Sag auch, was du *nicht weißt*: Gibt der neue Weg genug Schatten? Zeig der Klasse *Karte, Frage, Quellen, Ergebnis* und *Grenzen*. Dann kann sie dein Urteil prüfen.",
			look: "w2 p1",
		},
	],
	rounds: [
		place(
			"boxes",
			"Beleg, Kriterium oder Grenze?",
			"Welche Aufgabe hat der Satz im Urteil?",
			[["b", "Beleg", "water"], ["k", "Kriterium", "sun"], ["g", "Grenze", "plain"]],
			[
				["Der Plan zeigt einen Weg quer über den Platz.", "b", "Das kannst du auf dem Plan nachsehen."],
				["Acht Parkplätze fallen weg.", "b", "Das kannst du nachzählen."],
				["Kurze Wege sind mir wichtig.", "k", "„Mir wichtig“ zeigt einen Maßstab."],
				["Alle sollen ohne Stufen hinkommen.", "k", "Hier steht, worauf es ankommen soll."],
				["Ob der Schatten reicht, ist noch ungeklärt.", "g", "„Ungeklärt“ heißt: Du weißt es noch nicht."],
				["Was der Umbau kostet, steht nicht im Plan.", "g", "Hier fehlt eine Angabe."],
			],
			"Die Bausteine für ein gutes Urteil!",
		),
		mixer(
			"Baue dein Urteil",
			"Wähle in jeder Zeile den Satzteil, den andere prüfen können.",
			["w0 p0", "w1 p0", "w1 p1", "w2 p1"],
			[
				["Der Umbau hilft beim Kriterium Erreichbarkeit, weil", [["ich ihn toll finde", "Das ist nur dein Geschmack."], [`der Weg ${WAY[0] - WAY[1]} m kürzer wird`, "", true], ["alle das sagen", "Wer sind alle? Das kann niemand prüfen."]], "."],
				["Dagegen spricht, dass", [["acht Parkplätze wegfallen", "", true], ["nichts dagegen spricht", "Fair ist, wer auch die andere Seite nennt."], ["Autos doof sind", "Das ist kein Grund."]], "."],
				["Noch offen ist,", [["gar nichts", "Fast immer fehlt noch eine Angabe."], ["wer recht hat", "Ein Urteil ist kein Wettkampf."], ["ob es genug Schatten gibt", "", true]], "."],
			],
			"Beleg, Gegenseite, Grenze: Das überzeugt!",
		),
		talk(
			"Rede mit Herrn Brandl",
			"Er ist gegen den Umbau. Antworte fair und mit Gründen.",
			"mayor",
			"malin",
			[
				["Der Umbau ist Unsinn! Wo soll ich dann parken?", [["Stimmt, acht Parkplätze fallen weg. Dafür wird der Schulweg kürzer.", "", true], ["Fahren Sie halt Rad!", "Das geht nicht auf sein Problem ein."]]],
				["Woher weißt du, dass der Weg kürzer wird?", [["Das weiß doch jeder.", "Nenne eine Quelle, die er prüfen kann."], ["Ich habe ihn auf dem Gemeindeplan gemessen.", "", true]]],
				["Und im Sommer brennt dort die Sonne!", [["Das weiß ich noch nicht. Das müssen wir prüfen.", "", true], ["Quatsch, da ist immer Schatten.", "Das hast du nicht geprüft."]]],
			],
			"Mit dir kann man gut streiten. Ich denke noch mal nach.",
			"Fair gestritten: mit Belegen und ohne Gebrüll!",
		),
	],
	tip: "Andere sollen dein Urteil nachprüfen können.",
	slips: ["Laut ist kein Grund.", "Ein Bild allein begründet noch nichts."],
	practice: [
		choice("c1", "Was ist ein *Kriterium*?", "ein Maßstab für dein Urteil", [["ein Fehler im Plan", "Das wäre etwas anderes."], ["die Unterschrift der Bürgermeisterin", "Eine Unterschrift hilft beim Abwägen nicht."]], "Zum Beispiel Erreichbarkeit oder Schatten.", "Es lag vorhin auf der Waage."),
		tap("t1", "Was gehört in eine gute *Präsentation*?", ["eine Karte", "deine Quellen", "nur deine Meinung", "offene Fragen"], [0, 1, 3], "Mit Karte, Quellen und offenen Fragen kann die Klasse mitdenken.", "Eins davon reicht allein nicht."),
	],
	bonus: [
		choice("abwaegung", "Ein Plan verkürzt den Schulweg um 40 m und kostet zwei Parkplätze. Welches Urteil wägt *beide* Folgen ab?",
			"Mir ist der kürzere Schulweg wichtiger, auch wenn zwei Stellplätze wegfallen.",
			[
				["Der Plan ist besser, weil die Kinder täglich 40 m sparen.", "Die kürzere Strecke ist belegt. Wessen Nachteil fehlt noch?"],
				["Mir sind die zwei Parkplätze wichtig, deshalb lehne ich den Plan ab.", "Was gewinnen die Schulkinder durch den Umbau?"],
			], "„Mir ist der kürzere Schulweg wichtiger“ erklärt die Entscheidung. Der Verlust der zwei Stellplätze steht als Nachteil dabei. So kannst du beide Seiten vergleichen."),
		bonusTap("t2", "Welche Sätze nennen eine *Grenze* des Urteils?",
			["Die Kosten kenne ich noch nicht.", "Der Weg ist kürzer.", "Ich habe nur mittags gemessen."], [0, 2], "„Die Kosten kenne ich noch nicht“ nennt eine fehlende Angabe. „Ich habe nur mittags gemessen“ begrenzt die Beobachtungszeit. Beides sind Grenzen des Urteils.",
			"Was weißt du noch nicht oder nur für einen Teil des Tages?")
	],
	jobs: ["Urteile über den erfundenen Platzumbau. Nenne einen Beleg und ein Kriterium.", "Plane eine Präsentation zu deinem echten Ereignis. Wie kann die Klasse dein Urteil prüfen?"],
	starts: ["Der Plan zeigt …", "Mir ist wichtig, dass …", "Offen bleibt …"],
	topic: "Ein Urteil begründen und zeigen",
	note: "Gleicher Plan, andere Gewichte, anderes Urteil.",
};

export const TOWN: StudioLesson[] = [place6, trip, better, today, proof, verdict];
