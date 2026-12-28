// Lesedeck: Lesen und Medien.
import {
	bookVotes,
	brightDoor,
	busStop,
	doorWatch,
	gardenFilm,
	giantStep,
	libraryNotice,
	mediaMeter,
	meterDesk,
	paperRoll,
	rainWindow,
	readingWeek,
	swapTable,
	threeSources,
	threeWorlds,
	twoViews,
	wordPress,
} from "../scenes/lesedeck";
import type { Control, StudioLesson } from "../types";
import { c, choice, mark, mixer, order, place, spot, talk, tap, tune, write } from "./make";

/* ---------- Lesestrategien ---------- */
const lesestrategien: StudioLesson = {
	id: "d6-lesestrategien",
	picture: libraryNotice,
	explore: {
		kind: "choose",
		options: [
			{ text: "„Worum geht es hier?“", say: "Ein Blick auf die Überschrift genügt: Es geht um die Schulbücherei." },
			{ text: "„Wann ist offen?“", say: "Leilas Augen springen über den Aushang und bleiben bei „Di und Do“ hängen." },
			{ text: "„Darf ich verlängern?“", say: "Jetzt zählt jedes Wort. Ohne den wenn-Satz wäre die Antwort falsch." },
		],
	},
	finalLook: "3",
	again: "Den Aushang noch einmal lesen",
	headline: "Ein Aushang, drei Arten zu lesen",
	hook: "Leila steht vor dem Aushang der Bücherei. Gib ihr eine Frage mit. Wohin wandern ihre Augen?",
	found:
		"Überblick, einzelne Angabe, genaue Bedingung: Der Aushang blieb gleich. Dein Ziel hat das Lesen verändert.",
	pieces: [
		{
			kind: "text",
			title: "Erst das Ziel, dann das Lesen",
			text: "Was willst du herausfinden? Danach entscheidet sich, ob du springst, suchst oder Wort für Wort liest.",
			chips: [
				[c("start", "Worum geht es?", "überfliegen")],
				[c("time", "Wann ist offen?", "suchen")],
				[c("fact", "Unter welcher Bedingung?", "genau lesen")],
			],
		},
		{
			kind: "text",
			title: "Ein kleines Wort mit Folgen",
			text: "„Verlängern ist möglich“ stimmt nur halb. Wer den wenn-Satz überspringt, steht vielleicht umsonst am Tresen.",
			chips: [
				[c("plain", "Verlängern ist möglich,"), c("fact", "wenn niemand das Buch vorgemerkt hat.", "Bedingung")],
			],
		},
		{
			kind: "text",
			title: "Hängen geblieben?",
			text: "Lies den Satz davor und danach noch einmal. Hilft das nicht, schlag nach. Zum Schluss erklärst du die Stelle selbst.",
			leads: true,
			chips: [
				[c("start", "Zusammenhang nutzen")],
				[c("middle", "Wörterbuch fragen")],
				[c("end", "mit eigenen Worten erklären")],
			],
		},
	],
	rounds: [
		place(
			"boxes",
			"Welches Lesen passt?",
			"Sortiere die Leseziele: überfliegen, suchen oder genau lesen?",
			[
				["skim", "überfliegen", "start"],
				["scan", "suchen", "time"],
				["close", "genau lesen", "fact"],
			],
			[
				["Lohnt sich dieses Buch für mein Thema?", "skim", "Dafür reichen Titel, Überschriften und Bilder."],
				["Welche Abschnitte hat der Artikel?", "skim", "Überschriften zeigen den Aufbau."],
				["Wann fährt der erste Bus am Samstag?", "scan", "Du brauchst nur eine Uhrzeit."],
				["Auf welcher Seite geht es um Dachse?", "scan", "Deine Augen halten nach einem einzigen Wort Ausschau."],
				["Warum darf Lea das Buch nicht verlängern?", "close", "Dafür musst du eine Regel ganz verstehen."],
				["In welcher Reihenfolge baue ich das Regal auf?", "close", "Ein übersprungener Schritt, und das Regal wackelt."],
			],
			"Jedes Ziel hat seine Art zu lesen. Oft brauchst du nacheinander alle drei.",
		),
		mark(
			"text",
			"Sparsam markieren",
			"Ali möchte eine Kamera ausleihen. Markiere nur die beiden Bedingungen, die er erfüllen muss.",
			[
				["Die Schule besitzt vier Kameras.", "Das ist gut zu wissen, aber keine Bedingung."],
				["Ausleihen darf sie,", "Gleich danach wird es spannend: Wer darf?"],
				["wer an der Einführung teilgenommen hat", "Genau: Ohne Einführung keine Kamera.", true],
				["und die Unterschrift der Eltern mitbringt.", "Genau: Auch die Unterschrift muss da sein.", true],
				["Die Kameras liegen im Medienraum.", "Das hilft beim Abholen. Erlaubt wird damit nichts."],
				["Zu jeder gehört eine blaue Tasche.", "Schön, aber für die Frage unwichtig."],
			],
			"Zwei Markierungen reichen. Der Rest darf weiß bleiben.",
		),
		spot(
			"Augen auf beim Aushang",
			"Tippe an, wo die Antwort steht.",
			"0",
			[
				["title", 520, 64, "Schulbücherei", 28, 210],
				["days", 596, 128, "Di und Do", 28, 122],
				["term", 596, 188, "3 Wochen", 28, 122],
				["rule", 520, 287, "Verlängern nur, wenn nicht vorgemerkt.", 48, 228],
			],
			[
				["Du willst wissen, ob der Aushang dich überhaupt betrifft.", "title", "Wo steht das Thema?"],
				["Heute ist Mittwoch. Lohnt sich der Weg?", "days", "Such nach Wochentagen."],
				["Wie lange darf das Buch bei dir bleiben?", "term", "Gesucht ist eine Dauer."],
				["Zwei Kinder warten schon auf dein Buch. Darfst du es behalten?", "rule", "Das ist eine Frage nach einer Bedingung."],
			],
			"Überfliegen, suchen, genau lesen: In vier Fragen hast du alles gebraucht.",
		),
	],
	tips: [
		"Eine Bedingung steckt selten in der Überschrift.",
		"Wonach halten deine Augen Ausschau, wenn du nur zwei Tage brauchst?",
		"Lies den Satz über das Verlängern bis zum Punkt.",
	],
	slips: [
		"Die Überschrift nennt das Thema. Steht dort schon eine Bedingung?",
		"Wenn alles bunt ist, fällt die wichtige Stelle nicht mehr auf.",
	],
	jobs: ["Beantworte zwei Fragen zum Aushang und nenne deine Strategie.", "Plane, wie du einen langen Sachtext für einen Vortrag liest."],
	starts: ["Für die Öffnungstage habe ich …", "Die Bedingung lautet: …", "Dafür musste ich … lesen."],
	own: choice(
		"badger",
		"Im Lexikonartikel über Dachse willst du nur wissen, wie schwer ein Dachs wird. Wonach hältst du Ausschau?",
		"Nach Zahlen, hinter denen „kg“ steht.",
		["Nach dem Absatz mit den längsten Sätzen.", "Nach allen Wörtern, die mir neu sind."],
		"Ein Gewicht erkennst du an der Einheit. So findest du die Stelle, ohne den ganzen Artikel zu lesen.",
		"Wie sieht ein Gewicht aus, wenn es gedruckt ist?",
	),
	bonus: [
		choice(
			"games",
			"Am Spieleschrank hängt:\n„Verleih nur mittags. Wer noch ein Spiel daheim hat, bekommt kein zweites. Kaputtes kommt in die rote Kiste.“\nBen fragt mittags. Sein Quiz liegt noch daheim. Was gilt?",
			"Heute bekommt er keines, erst muss das Quiz zurück.",
			[
				"Er bekommt eines, denn es ist Mittag.",
				"Er bekommt eines, sobald das Quiz in der roten Kiste liegt.",
				"Morgen Mittag bekommt er ganz sicher eines.",
			],
			"Beide Bedingungen müssen stimmen: Mittag ist es, aber zu Hause liegt noch ein Spiel. Die rote Kiste ist nur für Kaputtes da, und Warten allein ändert nichts.",
			"Prüfe Bens Lage an jedem der drei Sätze.",
		),
		order(
			"lighthouse",
			"Mia hält einen Vortrag über Leuchttürme. Ordne ihren Leseplan.",
			[
				"Eine Frage festlegen: Wie kommt das Licht so weit?",
				"Das Inhaltsverzeichnis überfliegen",
				"Das Kapitel „Licht und Linsen“ genau lesen",
				"Das Buch zuklappen und die Antwort selbst erklären",
				"Im Kapitel nachsehen, ob die Erklärung stimmt",
			],
			"Ohne Frage weiß Mia nicht, welches Kapitel sie braucht. Und ob sie es verstanden hat, zeigt sich erst beim Erklären und Nachprüfen.",
			"Was muss Mia wissen, bevor sie ein Kapitel auswählt?",
		),
	],
};

/* ---------- Kerninhalte mit eigenen Worten sichern ---------- */
const kernaussagen: StudioLesson = {
	id: "d6-kernaussagen",
	picture: wordPress,
	explore: {
		kind: "slide",
		from: "locker",
		to: "fest",
		label: "Druck der Wortpresse",
		stops: [
			"Vier lange Sätze zur Tauschregel. Wer soll sich das merken?",
			"Es knirscht: Beispiele und Wiederholungen spritzen heraus.",
			"Perfekt! Drei Notizen, und nichts Wichtiges fehlt.",
			"Zu fest! Jetzt darf jeder Bücher nehmen, sogar gegen ein zerrissenes.",
		],
		goal: 3,
	},
	finalLook: "2",
	again: "Den Text über die Tauschregel noch einmal lesen",
	headline: "Presse quetscht Regel zu Brei",
	hook: "Elif hat eine Wortpresse gebaut. Dreh sie langsam zu. Wann ist der Text kurz genug, und wann zu kurz?",
	found: "Eine gute Notiz liegt dazwischen: Alles Überflüssige ist weg, aber jede Bedingung steht noch da.",
	pieces: [
		{
			kind: "text",
			title: "Was darf raus?",
			text: "Wiederholungen und Beispiele darfst du meistens streichen. Bedingungen bleiben. Fachwörter behältst du und erklärst sie, wenn jemand sie nicht kennt.",
			chips: [
				[c("fact", "nur gut erhaltene Bücher", "bleibt: Bedingung")],
				[c("guess", "zum Beispiel ein Krimi", "kann weg: Beispiel")],
			],
		},
		{
			kind: "text",
			title: "Pfeile statt Sätze",
			text: "Eine Ablaufgrafik zeigt auf einen Blick, was nacheinander passiert. In jedem Kasten stehen nur ein paar Wörter.",
			leads: true,
			chips: [
				[c("start", "Buch prüfen", "gut erhalten?")],
				[c("middle", "Tauschmarke bekommen")],
				[c("end", "ein anderes Buch aussuchen")],
			],
		},
		{
			kind: "text",
			title: "Was bedeutet der Pfeil?",
			text: "Ein Pfeil kann „dann“ heißen oder „deshalb“. Könnte man das verwechseln? Dann schreib das Wort dazu.",
			chips: [
				[c("time", "Marke holen → Buch aussuchen", "dann")],
				[c("guess", "Regen → nasser Schulhof", "deshalb")],
			],
		},
	],
	rounds: [
		mark(
			"text",
			"Streichkonzert",
			"Dieser Text ist zu lang. Tippe die zwei Stellen an, die du streichen kannst.",
			[
				["In der Fahrradwerkstatt reparierst du dein Rad selbst.", "Darum geht es im ganzen Text. Das muss bleiben."],
				["Werkzeug bekommst du nur gegen Pfand.", "„Nur gegen Pfand“ ist eine Bedingung."],
				["Neulich war zum Beispiel Toms Klingel dran.", "Genau: Ein Beispiel, ohne das man alles versteht.", true],
				["Den Pfandschein gibt es im Sekretariat.", "Ohne diese Angabe steht man ohne Werkzeug da."],
				["Ohne Pfand gibt es also kein Werkzeug.", "Genau: Das stand weiter oben schon einmal.", true],
			],
			"Ein Beispiel und eine Wiederholung sind weg. Vermisst sie jemand?",
		),
		place(
			"boxes",
			"Dann oder deshalb?",
			"Was heißt der Pfeil: „dann“ oder „deshalb“?",
			[
				["then", "dann", "time", "Reihenfolge"],
				["so", "deshalb", "guess", "Ursache"],
			],
			[
				["Teig rühren → Kuchen backen", "then", "Das Rühren ist nicht der Grund für das Backen. Es kommt nur davor."],
				["Kapitel 1 → Kapitel 2", "then", "Hier geht es um die Reihenfolge."],
				["Anmelden → Platz suchen → hinsetzen", "then", "Drei Schritte, einer nach dem anderen."],
				["Wochenlang kein Wasser → Pflanze welkt", "so", "Frag: Warum welkt die Pflanze?"],
				["Akku leer → Handy geht aus", "so", "Frag: Warum geht das Handy aus?"],
				["Seil morsch → Seil reißt", "so", "Frag: Warum reißt das Seil?"],
			],
			"Klappt die Frage „Warum?“, dann heißt der Pfeil „deshalb“.",
		),
		mixer(
			"Kurz und trotzdem richtig",
			"Welche Notiz ist knapp und lässt nichts Wichtiges aus?",
			null,
			[
				[
					"„Kinder unter zehn Jahren dürfen nur mit einem Erwachsenen klettern.“",
					[
						["Kinder: nur mit Erwachsenen", "Gilt das auch für eine Zwölfjährige? Das Alter fehlt."],
						["unter 10: nur mit Erwachsenen", "Alter und Bedingung stehen noch da.", true],
						["Klettern erst ab 10", "Auch Jüngere dürfen klettern, nur nicht allein."],
					],
				],
				[
					"„Der Kurs kostet nichts, nur das Material kostet drei Euro.“",
					[
						["alles kostenlos", "Dann steht jemand ohne die drei Euro da."],
						["Kurs: 3 €", "Die drei Euro gelten nicht für den Kurs."],
						["Kurs gratis, Material 3 €", "Zwei Angaben, zwei Preise, kein Fehler.", true],
					],
				],
				[
					"„Bei Regen fällt der Lauf aus, bei Wind findet er statt.“",
					[
						["Lauf: nur bei Regen nicht", "Bei Wind wird gelaufen. Das sagt „nur“ mit.", true],
						["Lauf: nur bei schönem Wetter", "Auch bei Wind wird gelaufen."],
						["Lauf: bei Wind und Regen", "Bei Regen bleiben alle zu Hause."],
					],
				],
			],
			"Drei Notizen, die niemanden in die Irre führen.",
		),
	],
	tips: [
		"Denk an die Presse: Was ging bei zu viel Druck verloren?",
		"Die Überschrift soll sagen, wobei die Grafik hilft.",
		"Welches Wort kennt jemand nicht, der zum ersten Mal kommt?",
	],
	slips: [
		"Das ist eine Meinung. Mit ihr kann niemand tauschen.",
		"So wäre es kein Tausch mehr. Was muss man vorher tun?",
	],
	jobs: ["Zeichne drei Kästen mit Pfeilen und erkläre sie.", "Vergleiche eine Stichwortliste mit der Ablaufgrafik."],
	starts: ["Zuerst …", "Dafür bekommst du …", "Mit der Marke …"],
	own: choice(
		"core",
		"„Im Herbst fressen sich Igel eine Fettschicht an, zum Beispiel mit Käfern und Würmern. Von diesem Fett leben sie den ganzen Winterschlaf lang.“\nWas ist die Kernaussage?",
		"Igel leben im Winterschlaf von ihrem Fett.",
		["Igel fressen gern Käfer und Würmer.", "Im Herbst sind viele Igel unterwegs."],
		"Käfer und Würmer sind Beispiele. Dass Igel im Herbst unterwegs sind, steht gar nicht da. Das Wesentliche ist, wozu das Fett dient.",
		"Streich das Beispiel. Worauf läuft der Rest hinaus?",
	),
	bonus: [
		choice(
			"cause",
			"„Seit September sind Handys im Unterricht verboten. Die Noten sind besser geworden. Warum, weiß noch niemand.“\nJemand notiert: „Handyverbot → bessere Noten“. Was stört daran?",
			"Der Pfeil sieht nach einer Ursache aus, aber der Text lässt den Grund offen.",
			[
				"Die Notiz ist zu kurz, denn es fehlen die ganzen Sätze.",
				"Der Pfeil müsste andersherum zeigen, von den Noten zum Verbot.",
				"Der Monat September fehlt, ohne ihn versteht man nichts.",
			],
			"Zwei Dinge geschehen nacheinander. Ob das eine das andere verursacht, weiß laut Text niemand. Ein Pfeil ohne Beschriftung behauptet hier zu viel.",
			"Lies den Pfeil einmal als „dann“ und einmal als „deshalb“. Was davon steht im Text?",
		),
		write(
			"push",
			"„Wer mit dem Rad kommt, steigt am Tor ab. Fahren ist überall auf dem Gelände verboten, auch nach dem Unterricht.“\nErgänze die Notiz mit einem Wort: „Rad auf dem Hof: nur …“",
			["schieben", "geschoben"],
			"„Nur schieben“ fasst beide Sätze zusammen: Absteigen muss jeder, aber das Rad darf mit. „Auch nach dem Unterricht“ steckt schon in „überall verboten“ und „nur“.",
			"Was ist als Einziges erlaubt?",
		),
	],
};

/* ---------- Sagenwelten unterscheiden ---------- */
const sagen: StudioLesson = {
	id: "d6-sagen",
	picture: threeWorlds,
	explore: {
		kind: "finds",
		spots: [
			{ id: "rock", x: 140, y: 214, r: 82, label: "der Felsen bei Nacht", ask: "Was ist mit dem Felsen?", answer: "In stillen Nächten soll dort eine versunkene Glocke läuten." },
			{ id: "hero", x: 400, y: 250, r: 82, label: "die Gestalt vor dem Drachen", ask: "Wer traut sich da vor?", answer: "Siegfried. Er wird den Drachen besiegen." },
			{ id: "bull", x: 660, y: 280, r: 82, label: "der weiße Stier am Meer", ask: "Woher kommt der Stier?", answer: "Es ist gar kein Stier. Es ist Zeus, der höchste griechische Gott." },
		],
	},
	finalLook: "0 rock hero bull",
	again: "Die vier Beispiele noch einmal lesen",
	headline: "Drei Sagen und ein stiller Felsen",
	hook: "Drei Bilder, drei alte Geschichten. Tippe jedes an und finde heraus, was darin nicht mit rechten Dingen zugeht.",
	found: "Ein Ort, eine Heldentat, ein Gott: Jede Geschichte hat einen anderen Schwerpunkt. Daran erkennst du die Sagenart.",
	pieces: [
		{
			kind: "text",
			title: "Drei Arten von Sagen",
			text: "Frag nach dem Schwerpunkt: Wird ein Ort erklärt? Vollbringt jemand eine große Tat? Oder handeln Götter? Manchmal passt mehreres.",
			chips: [
				[c("place", "So kam der Felsen zu seinem Namen.", "Heimatsage")],
				[c("subject", "Er besiegt den Drachen.", "Heldensage")],
				[c("guess", "Zeus wird zum Stier.", "Göttersage")],
			],
		},
		{
			kind: "text",
			title: "Drei berühmte Geschichten",
			text: "Siegfried tötet einen Drachen. Eine Wölfin säugt Romulus und Remus. Zeus entführt Europa nach Kreta. Sie wollte das nicht: Es ist eine Entführung, keine Reise.",
			chips: [
				[c("subject", "Siegfried", "germanisch")],
				[c("place", "Romulus und Remus", "römisch")],
				[c("guess", "Zeus und Europa", "griechisch")],
			],
		},
		{
			kind: "text",
			title: "Erzählt oder nachgewiesen?",
			text: "Den Felsen kannst du vielleicht besuchen. Dass dort eine Glocke läutet, ist damit nicht bewiesen. Eine Sage zeigt, was sich Menschen vorstellten.",
			chips: [
				[c("fact", "Der Felsen ist vier Meter hoch.", "kann man messen")],
				[c("guess", "Nachts läutet es im Stein.", "wird erzählt")],
			],
		},
	],
	rounds: [
		place(
			"boxes",
			"Sechs Sagen, drei Regale",
			"Worum geht es vor allem? Stell jede Sage ins passende Regal.",
			[
				["home", "Heimatsage", "place"],
				["brave", "Heldensage", "subject"],
				["gods", "Göttersage", "guess"],
			],
			[
				["Im Nixenloch soll eine Nixe wohnen. Daher hat der Teich seinen Namen.", "home", "Die Sage erklärt, warum ein Ort so heißt."],
				["Neben der Kirche liegt ein Stein. Ein Riese soll ihn dorthin geworfen haben.", "home", "Hier wird etwas erklärt, das man im Dorf sehen kann."],
				["Eine Kriegerin hält allein eine Brücke gegen ein ganzes Heer.", "brave", "Im Mittelpunkt steht eine außergewöhnliche Tat."],
				["Ein Königssohn besiegt ein Ungeheuer, vor dem alle fliehen.", "brave", "Schau auf den Mut und die Tat."],
				["Poseidon ist zornig und lässt das Meer toben.", "gods", "Poseidon ist der griechische Gott des Meeres."],
				["Thor schleudert seinen Hammer, und es donnert.", "gods", "Thor ist der germanische Gott des Donners."],
			],
			"Ort, Tat, Gott: Mit drei Fragen findest du das Regal.",
		),
		mark(
			"text",
			"Mit Maßband und Kamera",
			"Eine Sage aus Moorbach. Welche zwei Angaben könntest du an Ort und Stelle nachprüfen?",
			[
				["Am Dorfrand steht ein gespaltener Felsen.", "Genau: Hingehen und nachsehen genügt.", true],
				["Ein Riese schlug ihn vor langer Zeit entzwei.", "Davon gibt es kein Foto. Das wird erzählt."],
				["Er ärgerte sich über den Lärm der Kirchenglocken.", "Was ein Riese fühlte, kann niemand messen."],
				["Der Spalt ist einen Meter breit.", "Genau: Dafür reicht ein Maßband.", true],
				["Bei Vollmond hört man den Riesen noch schnarchen.", "Vielleicht hörst du etwas. Dass es ein Riese ist, weißt du nicht."],
			],
			"Felsen und Spalt sind da. Der Riese gehört zur Geschichte.",
		),
		mixer(
			"Erfinde eine Heimatsage",
			"Im Bild liegt ein seltsamer See. Wähle die Sätze, die eine Heimatsage daraus machen.",
			["m0", "m1", "m2", "m3"],
			[
				[
					"Der Anfang:",
					[
						["Es war einmal ein See in einem fernen Land.", "So fängt ein Märchen an. Eine Heimatsage nennt den Ort."],
						["Bei Moorbach liegt ein See, der wie ein Fuß aussieht.", "Ein bestimmter Ort mit einer Besonderheit.", true],
						["Irgendwo gab es irgendwann Wasser.", "Welcher Ort soll das sein?"],
					],
				],
				[
					"Das Unglaubliche:",
					[
						["Hier trat ein Riese auf, als er über die Berge stieg.", "Etwas Übernatürliches erklärt die Form.", true],
						["Ein Bagger hob den See aus.", "Das könnte sogar stimmen. Sagenhaft ist es nicht."],
						["Der See hat sauberes Wasser.", "Das erklärt nicht, warum er so aussieht."],
					],
				],
				[
					"Die Spur bis heute:",
					[
						["Und wenn sie nicht gestorben sind, …", "Der Schluss gehört zum Märchen."],
						["Das Baden kostet zwei Euro.", "Das steht auf einem Schild, nicht in einer Sage."],
						["Darum heißt er bis heute „Riesentritt“.", "Der Name erinnert an die Geschichte.", true],
					],
				],
			],
			"Ort, Wunder, Name bis heute: Deine Sage könnte im Heimatbuch stehen.",
			giantStep,
		),
	],
	tips: [
		"Wer handelt in dieser Geschichte?",
		"Was erklärt die Geschichte mit der Glocke?",
		"Bei welchem der vier Texte könntest du alles nachmessen?",
	],
	slips: [
		"Eine Verwandlung lässt sich nicht messen. Und eine Anleitung gibt es hier nicht.",
		"Auch Sagen nennen echte Orte. Sachlich werden sie dadurch nicht.",
	],
	jobs: ["Ordne A, B und C einer Sagenart zu.", "Vergleiche die Sage von Rom mit einem Bericht."],
	starts: ["A ist eine …, weil …", "B zeigt …", "In C handelt …"],
	own: choice(
		"rome",
		"Eine Wölfin rettet Romulus und Remus. Später gründet Romulus der Sage nach die Stadt Rom.\nWas können wir daraus lernen?",
		"Wie sich Menschen in Rom den Anfang ihrer Stadt erzählten",
		["Wie die Stadt Rom wirklich gebaut wurde", "Wie man junge Wölfe großzieht"],
		"Die Sage beweist den Ursprung der Stadt nicht. Sie zeigt aber, auf welchen besonderen Anfang man dort stolz war.",
		"Ist das ein Nachweis oder eine Erzählung? Und wer erzählte sie?",
	),
	bonus: [
		choice(
			"herakles",
			"Herakles ist ein Sohn des Zeus. Ein Löwe bedroht das Land, und keine Waffe kann ihn verletzen. Da erwürgt Herakles ihn mit bloßen Händen.\nWelche Zuordnung ist am besten begründet?",
			"Heldensage, denn alles läuft auf seine außergewöhnliche Tat hinaus.",
			[
				"Göttersage, denn in der Geschichte kommt der Name Zeus vor.",
				"Heimatsage, denn der Löwe lebt in einem bestimmten Land.",
				"Sachtext, denn Löwen gibt es auch in Wirklichkeit.",
			],
			"Merkmale können sich überschneiden: Ein Gott wird genannt, ein Land auch. Entscheidend ist der Schwerpunkt, und das ist der Kampf mit dem Löwen.",
			"Wovon handeln die meisten Sätze? Danach richtet sich die Sagenart.",
		),
		tap(
			"trace",
			"Ein Märchen spielt irgendwann und irgendwo. Eine Sage knüpft an etwas Bestimmtes an.\nWelche zwei Stellen sprechen hier für eine Sage?",
			[
				"Bei der alten Mühle von Moorbach",
				"lebte einst ein Müller.",
				"Eines Nachts klopfte es dreimal.",
				"Den Abdruck der Hand",
				"zeigt man noch heute im Mühlstein.",
				"Da erschrak er sehr.",
			],
			[0, 4],
			"Ein bestimmter Ort und eine Spur, die man angeblich heute noch sehen kann: Beides verankert die Geschichte in der wirklichen Welt. Ein Klopfen in der Nacht gäbe es auch im Märchen.",
			"Such eine Angabe zum Ort und eine, die bis in die Gegenwart reicht.",
		),
	],
};

/* ---------- Den Witz eines Schwanks erklären ---------- */
const schwank: StudioLesson = {
	id: "d6-schwank",
	picture: doorWatch,
	explore: {
		kind: "beats",
		calls: ["Der Hausmeister geht los", "Er kommt zurück", "Und was sagt Jona?"],
		captions: [
			"Der Hausmeister holt zwei Kisten. Jona soll inzwischen auf die Tür achten.",
			"Jona holt sich einen Stuhl und starrt die Tür an.",
			"Der Hausmeister ist wieder da, beide Arme voll. Die Tür bleibt zu.",
			"„Ich sollte sie doch nur im Auge halten“, sagt Jona.",
		],
	},
	finalLook: "3",
	again: "Den Schwank von der Tür noch einmal lesen",
	headline: "Tür bestens bewacht, leider zu",
	hook: "„Halte die Tür im Auge!“ Eine einfache Bitte. Was soll da schon schiefgehen? Schau zu.",
	found: "Du hast geahnt, was Jona tun sollte. Er tat etwas anderes. Aus diesem Unterschied entsteht der Witz.",
	pieces: [
		{
			kind: "text",
			title: "So ist ein Schwank gebaut",
			text: "Zuerst erwartest du etwas. Dann kommt es anders. Am Schluss steht die Pointe, oft nur ein einziger Satz.",
			leads: true,
			chips: [
				[c("start", "Jona wird beim Tragen helfen.", "Erwartung")],
				[c("middle", "Er schaut nur zu.", "Wendung")],
				[c("end", "„Ich sollte sie doch nur …“", "Pointe")],
			],
		},
		{
			kind: "text",
			title: "Eine Schwäche, die viele kennen",
			text: "Ein Schwank zeigt gern, wie Menschen sind: Sie prahlen, urteilen zu schnell oder hören nur halb hin. Erkläre, welche Schwäche du entdeckst.",
			chips: [[c("guess", "prahlen"), c("time", "vorschnell urteilen"), c("plain", "nur halb hinhören")]],
		},
		{
			kind: "text",
			title: "Fairer Spott",
			text: "Lachen darfst du über das, was jemand tut. Unfair wird es, wenn über Herkunft, Körper oder Können gelacht wird.",
			chips: [
				[c("fact", "Er prahlt und fällt damit herein.", "fair")],
				[c("guess", "Er spricht mit Akzent.", "unfair")],
			],
		},
	],
	rounds: [
		place(
			"steps",
			"Till Eulenspiegel in der Backstube",
			"Diesen Schwank erzählt man sich seit 500 Jahren. Bring ihn in die richtige Folge.",
			[
				["a", "Ausgangslage", "start"],
				["b", "Spott", "middle"],
				["c", "Wendung", "middle"],
				["d", "Schluss", "end"],
			],
			[
				["Till hilft in einer Bäckerei und fragt, was er backen soll.", "a", "Damit fängt es an: Wer ist wo, und was will er?"],
				["„Eulen und Meerkatzen!“, spottet der Bäcker.", "b", "Der Bäcker antwortet auf eine Frage. Auf welche?"],
				["Am Morgen liegt der Laden voller Eulen und Meerkatzen aus Teig.", "c", "Das geht nur, wenn jemand das Wort „Eulen“ schon gesagt hat."],
				["Der Bäcker tobt. Till verkauft die Tiere und verdient gut daran.", "d", "Erst muss es etwas zu verkaufen geben."],
			],
			"Der Bäcker wollte sich lustig machen. Am Ende lacht Till.",
		),
		mark(
			"text",
			"Der Held im Wirtshaus",
			"Tippe die zwei Stellen an, die überhaupt nicht zusammenpassen.",
			[
				["Ein Reisender rief: „Ich fürchte mich vor nichts!“", "Genau: Hier nimmt er den Mund sehr voll.", true],
				["Alle im Wirtshaus staunten.", "Das zeigt nur, dass man ihm glaubte."],
				["Da huschte eine Maus über den Boden.", "Die Maus löst die Wendung aus. Was tut der Mann?"],
				["Er sprang mit einem Schrei auf den Tisch.", "Genau: So sieht also Furchtlosigkeit aus.", true],
				["„Nur aus Vorsicht“, sagte er, „ich wollte sie nicht erschrecken.“", "Das ist die Ausrede am Schluss, also die Pointe."],
			],
			"Große Worte, kleine Maus: Der Schwank nimmt die Prahlerei aufs Korn.",
		),
		mixer(
			"Beim Wort genommen",
			"Schreib drei Pointen: Wähle, was jemand tut, der alles wörtlich nimmt.",
			null,
			[
				[
					"„Nehmen Sie bitte Platz!“, sagt Frau Kaya. Der Besucher …",
					[
						["setzt sich auf den Stuhl.", "So war es gemeint. Dann lacht aber niemand."],
						["klemmt sich den Stuhl unter den Arm und geht.", "Er „nimmt“ den Platz wirklich mit.", true],
						["fragt nach der Uhrzeit.", "Das hat mit dem Satz nichts zu tun."],
					],
				],
				[
					"„Fass dich kurz!“, bittet Lea. Tom …",
					[
						["tippt sich eine Sekunde lang an die Nase.", "Er „fasst sich“, und zwar kurz.", true],
						["erzählt nur das Wichtigste.", "Genau so hat Lea es gemeint. Wo bleibt der Witz?"],
						["holt sein Pausenbrot.", "Das kommt nicht aus dem Satz."],
					],
				],
				[
					"„Leg einen Zahn zu!“, ruft die Trainerin. Ben …",
					[
						["rennt schneller.", "Das wollte die Trainerin. Eine Pointe ist es nicht."],
						["bindet sich die Schuhe zu.", "Das wäre auch ohne ihren Ruf passiert."],
						["sucht auf dem Rasen nach einem Zahn.", "Er denkt an echte Zähne.", true],
					],
				],
			],
			"Dreimal beim Wort genommen, dreimal etwas zu lachen.",
		),
	],
	tips: [
		"Was wollte der Hausmeister, und was tat Jona?",
		"Es geht um eine einzelne Schwäche und nicht um alle Menschen.",
		"Eine Deutung geht weiter als „lustig“. Wo kommst du selbst darin vor?",
	],
	slips: [
		"Über die Farbe der Kisten lacht niemand. Schau auf die Tür.",
		"Aus einer einzigen Geschichte folgt nichts über alle Kinder.",
	],
	jobs: ["Erkläre die Pointe in drei Sätzen.", "Erfinde einen Schwank zu „Wirf einen Blick hinein“."],
	starts: ["Der Hausmeister erwartet …", "Jona aber …", "Der Schwank zeigt, wie …"],
	own: choice(
		"fish",
		"„Ich kann jedes Tier nachmachen!“, prahlt ein Mann. „Dann mach einen Fisch nach“, sagt ein Kind. Der Mann überlegt lange und schweigt. „Großartig“, ruft das Kind, „genau so klingt er!“\nWelche Schwäche wird hier vorgeführt?",
		"die Angeberei des Mannes",
		["die Langeweile des Kindes", "die Stummheit der Fische"],
		"Der Mann hat zu viel versprochen. Das Kind entlarvt ihn, ohne ihn zu beschimpfen.",
		"Wer verspricht hier mehr, als er halten kann?",
	),
	bonus: [
		order(
			"reader",
			"Dieser Schwank ist durcheinandergeraten. Ordne ihn so, dass die Pointe am Schluss steht.",
			[
				"„Ich lese jedes Buch an einem Tag“, prahlte Herr Klug.",
				"Da drückte ihm ein Mädchen einen dicken Band in die Hand.",
				"Am nächsten Tag brachte er ihn stolz zurück.",
				"„Und, worum ging es?“, fragte das Mädchen.",
				"„Um sieben war ich fertig“, sagte er. „Mehr weiß ich nicht.“",
			],
			"Die Prahlerei steht vorn, die Probe folgt. Die Pointe spielt mit „um“: Das Mädchen fragt nach dem Inhalt, Herr Klug nennt eine Uhrzeit.",
			"Such zuerst den Satz mit der Prahlerei. Welche Antwort passt nicht zur Frage?",
		),
		choice(
			"unfair",
			"Der Schwank mit dem Fisch soll umgeschrieben werden. Welche Änderung macht den Spott unfair?",
			"Alle lachen den Mann aus, weil er einen Sprachfehler hat.",
			[
				"Der Mann prahlt noch lauter und verspricht auch Pflanzen.",
				"Das Kind fragt nach einem Regenwurm statt nach einem Fisch.",
				"Am Ende muss auch der Mann über sich selbst lachen.",
			],
			"Für seine Prahlerei kann der Mann etwas, für einen Sprachfehler nicht. Die drei anderen Änderungen spotten weiter nur über das, was er tut.",
			"Wofür kann der Mann etwas und wofür nicht?",
		),
	],
};

/* ---------- Figuren und Orte ---------- */
const figuren: StudioLesson = {
	id: "d6-figuren",
	picture: brightDoor,
	explore: {
		kind: "beats",
		calls: ["Was denkt sie?", "Jo schaut her", "Und jetzt?"],
		captions: [
			"Mina steht im dunklen Flur. Ihr Blatt hält sie mit beiden Händen fest.",
			"„Vielleicht lachen sie“, denkt Mina.",
			"Jo entdeckt sie und lächelt.",
			"Mina richtet sich auf und tritt ein.",
		],
	},
	finalLook: "3",
	again: "Die Szene im Flur noch einmal lesen",
	headline: "Was zwei Hände verraten",
	hook: "Niemand sagt dir, wie es Mina geht. Herausfinden kannst du es trotzdem. Begleite sie bis ins Klassenzimmer.",
	found: "Kein Satz hat Minas Gefühl genannt. Du hast es aus Händen, Gedanken und Schritten gelesen.",
	pieces: [
		{
			kind: "text",
			title: "Erst sehen, dann deuten",
			text: "Das Wort „unsicher“ steht nirgends. Es ist deine Deutung. Sie überzeugt, wenn du eine Stelle dazu zeigst.",
			leads: true,
			chips: [
				[c("start", "Sie hält ihr Blatt fest.", "beobachtet")],
				[c("middle", "„Vielleicht lachen sie“", "zitiert")],
				[c("end", "Mina wirkt unsicher.", "gedeutet")],
			],
		},
		{
			kind: "text",
			title: "Vorsichtige Wörter",
			text: "In Minas Kopf kannst du nicht schauen. „Wirkt“, „scheint“ und „vielleicht“ zeigen, dass du deutest.",
			chips: [
				[c("guess", "Mina ist ein Angsthase.", "behauptet")],
				[c("fact", "Mina scheint sich zu fürchten.", "gedeutet")],
			],
		},
		{
			kind: "text",
			title: "Orte erzählen mit",
			text: "Dunkler Flur, helles Zimmer: Das passt zu Minas Weg. Eine feste Regel ist es nicht. Dunkelheit kann auch gemütlich sein.",
			look: "3",
		},
	],
	rounds: [
		place(
			"boxes",
			"Sami und der Stein",
			"Sami drehte den Stein um. „Den kenne ich“, murmelte er. Schnell steckte er ihn ein. – Was ist was?",
			[
				["seen", "Beobachtung", "start"],
				["quote", "Zitat", "middle"],
				["sense", "Deutung", "end"],
			],
			[
				["Sami dreht einen Stein um.", "seen", "Das tut Sami. Es steht so da, nur nicht wörtlich."],
				["Der Stein landet in Samis Tasche.", "seen", "Das wird erzählt, hier in deinen Worten."],
				["„Den kenne ich“", "quote", "Vergleiche die Wörter und die Anführungszeichen."],
				["„Schnell steckte er ihn ein“", "quote", "Wort für Wort aus dem Text."],
				["Den Fund will Sami wohl für sich behalten.", "sense", "„Wohl“ verrät: Hier schließt jemand etwas."],
				["Der Stein scheint eine Erinnerung zu wecken.", "sense", "Davon steht nichts da. Es ist ein Gedanke zum Text."],
			],
			"Beobachtung und Zitat stehen im Text. Die Deutung kommt von dir.",
		),
		mark(
			"text",
			"Belege sammeln",
			"Tippe zwei Stellen an, die zu „Mina wirkt am Anfang unsicher“ passen.",
			[
				["Mina stand vor dem hellen Klassenzimmer.", "Das nennt nur, wo sie steht."],
				["Sie hielt ihr Blatt mit beiden Händen fest.", "Genau: Wer unsicher ist, hält sich gern an etwas fest.", true],
				["„Vielleicht lachen sie“, dachte sie.", "Genau: Ihr Gedanke verrät die Sorge.", true],
				["Jo lächelte sie an.", "Das tut Jo. Du brauchst Stellen über Mina."],
				["Mina richtete sich auf", "Hier verändert sich schon etwas."],
				["und trat ein.", "Das passt eher zu Mut."],
			],
			"Eine Handlung und ein Gedanke: Mit zwei Belegen steht deine Deutung fest.",
		),
		mixer(
			"Eine Deutung, die hält",
			"Schreib über Minas Veränderung. Wähle, was sich belegen lässt.",
			["1", "2", "2", "3"],
			[
				["Nach Jos Lächeln", [["wirkt Mina mutiger.", "Vorsichtig und trotzdem klar.", true], ["ist Mina die Mutigste von allen.", "Von den anderen weißt du nichts."]]],
				["Das zeigt die Stelle", [["„Mina war nun sehr mutig“.", "Dieser Satz steht nicht im Text."], ["„richtete sie sich auf“.", "Wort für Wort aus dem Text.", true]]],
				["Vielleicht", [["hat ihr Jos freundlicher Blick geholfen.", "„Vielleicht“ passt: Es ist ein guter Schluss.", true], ["steht auf dem Blatt ein Geheimnis.", "Dazu gibt der Text keinen Hinweis."]]],
			],
			"Aussage, Beleg, vorsichtige Deutung: Daran ist nichts zu rütteln.",
		),
	],
	tips: [
		"Zu welcher Aussage kannst du mit dem Finger auf eine Stelle zeigen?",
		"Vergleiche Wort für Wort mit dem Übungstext.",
		"Wer kann in einen fremden Kopf schauen? Such die Aussage, die das nicht behauptet.",
	],
	slips: [
		"Woher willst du wissen, wie Mina sonst ist? Der Text zeigt nur diesen Moment.",
		"Ein dunkler Flur macht niemanden wütend. Was denkt Mina?",
	],
	jobs: ["Beschreibe, wie sich Mina verändert, mit einem Zitat.", "Erkläre, wie Flur und Klassenzimmer zur Szene passen."],
	starts: ["Am Anfang wirkt Mina …", "Das zeigt die Stelle „…“.", "Später scheint sie …"],
	own: choice(
		"phone",
		"„Opa legte das Telefon weg und sah lange aus dem Fenster.“\nWelche Aussage beobachtet nur?",
		"Er schaut eine Weile hinaus.",
		["Er hat schlechte Nachrichten bekommen.", "Er wäre jetzt lieber draußen."],
		"Dass Opa hinausschaut, steht da. Warum er das tut, bleibt offen. Die beiden anderen Sätze sind Vermutungen.",
		"Was könnte eine Kamera aufnehmen?",
	),
	bonus: [
		choice(
			"ticket",
			"„Lea lachte laut. Ihre Finger zerdrückten dabei die Eintrittskarte.“\nWelche Deutung passt zu beiden Sätzen?",
			"Lea lacht zwar, scheint aber angespannt zu sein.",
			[
				"Lea freut sich sehr, denn wer laut lacht, ist immer fröhlich.",
				"Lea ärgert sich darüber, was die Karte gekostet hat.",
				"Lea hat große Kraft, weil sie Karten zerdrücken kann.",
			],
			"Das Lachen klingt fröhlich, die Finger erzählen etwas anderes. Eine gute Deutung nimmt beide Beobachtungen ernst und bleibt vorsichtig.",
			"Welche Deutung lässt keinen der beiden Sätze weg?",
		),
		tap(
			"toomuch",
			"Ein Kind schreibt über Mina. Zwei Sätze behaupten mehr, als der Text hergibt. Tippe sie an.",
			[
				"Mina hält ihr Blatt fest.",
				"Auf dem Blatt steht ein trauriges Lied.",
				"Sie fürchtet offenbar, dass jemand lacht.",
				"Nach Jos Lächeln tritt sie ein.",
				"Seitdem hat sie nie wieder Angst.",
			],
			[1, 4],
			"Was auf dem Blatt steht, erfährt man nicht. Und der Text endet an der Tür: Über Minas Zukunft sagt er nichts.",
			"Such zu jedem Satz die Stelle. Wo findest du keine?",
		),
	],
};

/* ---------- Perspektivwechsel ---------- */
const perspektive: StudioLesson = {
	id: "d6-perspektive",
	picture: twoViews,
	explore: {
		kind: "choose",
		options: [
			{ text: "Mit Minas Augen", say: "Du siehst Jo lächeln. Und du weißt genau, was auf deinem Blatt steht." },
			{ text: "Mit Jos Augen", say: "Du siehst Mina und die Rückseite ihres Blattes. Was darauf steht, bleibt dir verborgen." },
		],
	},
	finalLook: "2",
	again: "Die Szene an der Tür noch einmal lesen",
	headline: "Was Jo nicht wissen kann",
	hook: "Eine offene Tür, zwei Köpfe. Schlüpf in beide hinein. Was weißt du jeweils?",
	found: "Dieselbe Tür, derselbe Moment. Aber Mina weiß etwas, das Jo nicht weiß. Beim Erzählen zählt genau das.",
	pieces: [
		{
			kind: "text",
			title: "Was bleibt, was wird neu?",
			text: "Flur, Blatt, Lächeln, Eintreten: Die Handlung behältst du. Neu sind die Augen, durch die wir sie sehen.",
			chips: [
				[c("plain", "Jo sah Mina im Flur.", "Erzählstimme")],
				[c("subject", "Ich sah Mina im Flur.", "Jo")],
				[c("time", "Ich sah Jo durch die Tür.", "Mina")],
			],
		},
		{
			kind: "text",
			title: "Vermuten ist erlaubt",
			text: "Minas Gedanken kennt Jo nicht. Raten darf Jo trotzdem, wenn man merkt, dass es geraten ist.",
			chips: [
				[c("guess", "Mina hatte Angst.", "zu sicher")],
				[c("fact", "Vielleicht hatte Mina Angst.", "vermutet")],
			],
		},
		{
			kind: "text",
			title: "Neues Wissen braucht ein Ereignis",
			text: "Soll Jo das Blatt später kennen? Dann muss vorher etwas passieren.",
			leads: true,
			chips: [
				[c("start", "Jo kennt das Blatt nicht.")],
				[c("middle", "Mina zeigt es Jo.")],
				[c("end", "Jetzt weiß Jo Bescheid.")],
			],
		},
	],
	rounds: [
		place(
			"boxes",
			"In Jos Kopf",
			"Was hat Jo gesehen? Was kann Jo vermuten? Was bleibt verborgen?",
			[
				["seen", "gesehen", "fact"],
				["guess", "vermutet", "time"],
				["hidden", "bleibt verborgen", "guess"],
			],
			[
				["Mina steht im Flur.", "seen", "Die Tür ist offen."],
				["Mina hält ein Blatt fest.", "seen", "Das sieht man von der Tür aus."],
				["Vielleicht ist Mina nervös.", "guess", "„Vielleicht“ macht den Satz erlaubt."],
				["Sie wartet wohl auf ein Zeichen.", "guess", "„Wohl“ zeigt: Jo rät."],
				["Auf dem Blatt stehen zwölf Zeilen.", "hidden", "So nah war Jo nicht dran."],
				["Mina denkt gerade an ihren Bruder.", "hidden", "Gedanken kann man nicht sehen."],
			],
			"Gesehenes darf Jo erzählen, Vermutetes kennzeichnen, Verborgenes weglassen.",
		),
		mark(
			"text",
			"Ertappt!",
			"Ein Kind schreibt aus Jos Sicht. Zwei Stellen kann Jo gar nicht wissen. Tippe sie an.",
			[
				["Ich wartete im Klassenzimmer.", "Das hat Jo selbst erlebt."],
				["Durch die Tür sah ich Mina.", "Das konnte Jo sehen."],
				["Sie dachte an einen schlechten Traum.", "Genau: In Minas Kopf kann Jo nicht schauen.", true],
				["Ich lächelte ihr zu.", "Das tut Jo selbst."],
				["Auf ihrem Blatt stand ein Lied,", "Genau: Jo hat das Blatt nie gelesen.", true],
				["und sie kam herein.", "Das hat Jo gesehen."],
			],
			"Zwei Sätze zu viel gewusst. Ohne sie stimmt die Perspektive.",
		),
		mixer(
			"Aus „Jo“ wird „ich“",
			"Schreib die Sätze so um, dass Jo selbst erzählt.",
			["0", "0", "0", "2"],
			[
				["„Jo wartete im Klassenzimmer.“ →", [["Ich wartete im Flur.", "Dann stünde Jo ja bei Mina. Der Ort bleibt gleich."], ["Ich wartete im Klassenzimmer.", "Neue Sicht, gleicher Ort.", true]]],
				["„Jo lächelte.“ →", [["Ich lächelte sie an.", "Jo ist jetzt „ich“.", true], ["Jo lächelte mich an.", "So würde Mina erzählen."]]],
				["„Was auf dem Blatt stand, wusste Jo nicht.“ →", [["Auf dem Blatt stand ihr Gedicht.", "Das weiß Jo nicht."], ["Was wohl auf dem Blatt stand?", "Eine Frage zeigt die Lücke.", true]]],
			],
			"Handlung behalten, Augen gewechselt, Lücke gelassen.",
		),
	],
	tips: [
		"Ein Ich kann keine Gedanken lesen. Welcher Satz käme ohne diese Gabe aus?",
		"Kannte Jo den Text auf dem Blatt, als die Szene endete?",
		"Bei welcher Methode musst du überlegen, was eine Figur weiß?",
	],
	slips: [
		"Gedanken lesen kann Jo nicht. Wie klingt es, wenn Jo nur rät?",
		"Dieser Satz widerspricht sich selbst.",
	],
	jobs: ["Erzähl die Szene als Jo, mit einer Vermutung.", "Erzähl weiter: Jo erfährt etwas Neues über das Blatt."],
	starts: ["Ich sah …", "Vielleicht …", "Was auf dem Blatt stand, …"],
	own: choice(
		"minaview",
		"Jetzt erzählt Mina. Welcher Satz geht?",
		"Jo lächelte. Ob meine zitternden Hände auffielen?",
		["Jo lächelte und dachte: Die schafft das.", "Ich sah, wie ich bleich im Flur stand."],
		"Als Mina kannst du dich fragen, was Jo bemerkt. Jos Gedanken und dein eigenes Gesicht siehst du nicht.",
		"Stell dich in den Flur. Was siehst du von dort?",
	),
	bonus: [
		tap(
			"slip",
			"Tom soll selbst erzählen. An zwei Stellen rutscht die Geschichte aus seinem Kopf heraus. Tippe sie an.",
			[
				"Hinter der Tür überlegte Frau Kaya, ob sie rufen sollte.",
				"Ich drückte mich an die Wand.",
				"„Tom?“, sagte sie und freute sich heimlich.",
				"Mein Herz klopfte.",
				"Ich nickte.",
			],
			[0, 2],
			"Was Frau Kaya überlegt und worüber sie sich heimlich freut, kann Tom nicht wissen. Wand, Herz und Nicken erlebt er selbst.",
			"Prüfe jeden Satz: Hat Tom das gesehen, gehört oder gefühlt?",
		),
		choice(
			"newevent",
			"Jo erzählt am Ende: „Auf dem Blatt stand ein Rätsel.“\nWelcher Satz muss vorher kommen, damit das passt?",
			"Mina setzte sich neben mich und hielt mir das Blatt hin.",
			[
				"Mina hatte das Blatt am Abend vorher ganz allein in ihrem Zimmer beschrieben.",
				"Ich mag Rätsel, seit ich lesen kann.",
				"Das Blatt war aus kariertem Papier, das sah ich sofort.",
			],
			"Jo muss den Text zu sehen bekommen. Vom Abend in Minas Zimmer weiß Jo nichts, und Karopapier oder Rätselliebe verraten den Inhalt nicht.",
			"Wodurch bekommt Jo den Text zu Gesicht?",
		),
	],
};

/* ---------- Klang und Bilder ---------- */
const gedicht: StudioLesson = {
	id: "d6-gedicht",
	picture: rainWindow,
	explore: {
		kind: "words",
		slots: ["Der Regen", ["fällt", "klopft"], "ans Fenster", ["leise,", "sacht,"], "der Hof liegt still in dunkler Nacht."],
		goal: "a1 b1",
		say: "Jetzt klopft jemand an, und „sacht“ klingt mit „Nacht“ zusammen.",
		also: {
			"a0 b0": "So weit stimmt alles. Aber es klingt noch wie ein Wetterbericht.",
			"a1 b0": "Der Regen klopft an. Nur das Versende passt noch nicht zu „Nacht“.",
			"a0 b1": "Es reimt sich. Der Regen selbst ist noch blass.",
		},
	},
	finalLook: "a1 b1",
	again: "Das Regengedicht noch einmal lesen",
	headline: "Wenn der Regen anklopft",
	hook: "Zwei Wörter sind noch blass. Tausche sie, bis der Regen anklopft und sich die Verse reimen.",
	found: "Ein Verb hat den Regen lebendig gemacht. Ein Wort am Versende hat zwei Zeilen verbunden.",
	pieces: [
		{
			kind: "listen",
			title: "Hör dem Regen zu",
			text: "Eine Computerstimme liest vier Verse. Achte auf die Wörter am Ende und auf das Geräusch im dritten Vers.",
			cues: [
				[0, "v1"],
				[2.4, "v2"],
				[5, "v3"],
				[8.3, "v4"],
			],
		},
		{
			kind: "text",
			title: "Benennen und erklären",
			text: "Den Namen des Mittels zu kennen ist der Anfang. Sag auch, was man dadurch hört oder vor sich sieht.",
			chips: [
				[c("time", "sacht – Nacht", "Reim")],
				[c("dative", "Plitsch, platsch!", "Lautmalerei")],
				[c("subject", "Der Regen klopft.", "Personifikation")],
			],
		},
		{
			kind: "text",
			title: "Mit „wie“ oder ohne?",
			text: "Der Vergleich stellt zwei Dinge nebeneinander. Die Personifikation lässt ein Ding handeln wie einen Menschen.",
			chips: [
				[c("place", "Der Wind klingt wie eine Flöte.", "Vergleich")],
				[c("subject", "Der Wind flüstert.", "Personifikation")],
			],
		},
	],
	rounds: [
		place(
			"boxes",
			"Sturm im Hof",
			"Schnipsel aus einem Sturmgedicht. Welches Mittel steckt darin?",
			[
				["rhyme", "Reim", "time"],
				["sound", "Lautmalerei", "dative"],
				["person", "Personifikation", "subject"],
				["compare", "Vergleich", "place"],
			],
			[
				["Haus – raus", "rhyme", "Lies die beiden Wörter laut hintereinander."],
				["Dach – wach", "rhyme", "Zwei Versenden, ein Klang."],
				["Klipp, klapp!", "sound", "So klingt der Deckel der Mülltonne."],
				["Huiii!", "sound", "Das Wort ahmt den Wind nach."],
				["Ein Blatt tanzt Walzer.", "person", "Tanzen können sonst Menschen."],
				["Die Tonne schimpft.", "person", "Eine Tonne, die schimpft?"],
				["Der Mond hängt da wie ein Teller.", "compare", "Zwei Dinge, verbunden durch ein kleines Wort."],
				["Der Ast knackt wie trockenes Brot.", "compare", "Such das Wort, das Ast und Brot verbindet."],
			],
			"Klang für die Ohren, Bilder für die Augen. Ein Sturm braucht beides.",
		),
		mixer(
			"Das Gewitter kommt",
			"Such für jede Lücke das Stärkere: einen Reim, ein Geräusch, ein Bild.",
			null,
			[
				["„Die Wolke ist so schwarz wie Teer,“", [["„der Regen kommt dann später auch.“", "Hör hin: „Teer“ und „auch“ klingen nicht zusammen."], ["„der Regen läuft ihr hinterher.“", "„Teer“ und „hinterher“: Das reimt sich.", true]]],
				["Dann das Geräusch:", [["„Krach! Rumms!“", "Das hört man schon beim Lesen.", true], ["„Es war ziemlich laut.“", "Das sagt nur, dass etwas laut war."]]],
				["Und der Blitz?", [["„Der Blitz ist hell.“", "Das stimmt, malt aber kein Bild."], ["„Der Blitz malt Zacken an die Wand.“", "Der Blitz wird zum Maler: eine Personifikation.", true]]],
			],
			"Reim, Geräusch, Bild: So zieht ein Gewitter durch drei Zeilen.",
		),
		place(
			"rows",
			"Und was bewirkt das?",
			"Ordne jedem Vers zu, was er vor Augen oder Ohren stellt.",
			[
				["knock", "Der Regen klopft ans Fenster.", "subject"],
				["still", "Der Hof liegt still.", "place"],
				["plop", "Plitsch, platsch!", "dative"],
				["who", "Wer hört das Gedicht?", "time"],
			],
			[
				["Es ist, als wollte jemand herein.", "knock", "Wer klopft sonst ans Fenster?"],
				["Draußen rührt sich nichts.", "still", "Welcher Vers handelt von Ruhe?"],
				["Man hört die Tropfen aufschlagen.", "plop", "Welcher Vers macht selbst ein Geräusch?"],
				["Die Lesenden fühlen sich angesprochen.", "who", "Welcher Vers endet mit einer Frage?"],
			],
			"Genau das ist eine Wirkung: was der Vers bei dir auslöst.",
		),
	],
	tips: [
		"Sprich die beiden Wörter laut. Woran erinnern sie dich?",
		"Such den Satz, in dem zwei Dinge nebeneinanderstehen.",
		"Stell dir vor, wer sonst an dein Fenster klopft.",
	],
	slips: [
		"Gemessen wird in Zahlen. Hier klingt etwas.",
		"Ein Reim steht am Ende zweier Verse, und nicht jedes Gedicht hat einen.",
	],
	jobs: ["Finde Reim, Lautmalerei und Bild und erkläre eines genauer.", "Schreib vier Verse über ein Wettergeräusch."],
	starts: ["Im Gedicht reimen sich …", "Das Wort „…“ ahmt … nach.", "Dadurch stelle ich mir vor, …"],
	own: choice(
		"moonrhyme",
		"„Der Mond steht überm Schlossturm rund,“\nWie geht es weiter, damit ein Paarreim entsteht?",
		"„und bellend grüßt ihn unser Hund.“",
		["„und leise schläft die ganze Stadt.“", "„und rundherum ist alles still.“"],
		"Beim Paarreim klingen zwei Verse hintereinander gleich aus: „rund“ und „Hund“. Ein „rund“ mitten im Vers genügt nicht.",
		"Lies nur die letzten Wörter der Verse laut.",
	),
	bonus: [
		choice(
			"stairs",
			"„Die alte Treppe stöhnt bei jedem Schritt.“\nWas leistet dieses Bild?",
			"Man hört das Knarren und spürt, wie müde die Treppe ist.",
			[
				"Man erfährt, dass die Treppe viele Stufen hat und steil ist.",
				"Es vergleicht zwei Treppen miteinander, eine alte und eine neue.",
				"Es reimt sich auf „Schritt“ und klingt deshalb schön.",
			],
			"„Stöhnen“ tut sonst ein erschöpfter Mensch. Das Verb bringt ein Geräusch und ein Gefühl zugleich mit. Ein Reim oder ein Vergleich steckt hier nicht.",
			"Wer stöhnt sonst, und wie klingt das?",
		),
		tap(
			"busride",
			"In welchen Versen handelt ein Ding wie ein Mensch? Tippe sie an.",
			[
				"Der Bus kommt wie ein Käfer an,",
				"der Fahrer winkt mir freundlich zu.",
				"Die Ampel zwinkert dann und wann,",
				"die Straße gähnt und gibt noch Ruh.",
				"Ich setze mich ans Fenster.",
			],
			[2, 3],
			"Ampel und Straße sind Dinge, die zwinkern und gähnen: Personifikationen. „Wie ein Käfer“ ist ein Vergleich, und der Fahrer ist wirklich ein Mensch.",
			"Frag bei jedem Vers: Wer handelt, ein Mensch oder ein Ding?",
		),
	],
};

/* ---------- Zwei Bücher lesen und Erfahrungen teilen ---------- */
const perDay = [5, 10, 15, 20];
const perWeek = [3, 5, 7];
const PAGES = 180;
/** The week in which the last page is read. */
const lastWeek = (s: number[]) => Math.ceil(PAGES / (perDay[s[0]] * perWeek[s[1]]));
const leserolle: StudioLesson = {
	id: "d6-leserolle",
	picture: paperRoll,
	explore: {
		kind: "slide",
		from: "zu",
		to: "ausgezogen",
		label: "Papierstreifen in der Rolle",
		stops: [
			"Zwei alte Papprollen, zwei Papierstreifen. Was steht darauf?",
			"Zuerst der Titel und wer das Buch geschrieben hat.",
			"Dann kurz, was passiert, und eine Stelle als Beleg.",
			"Eine Frage, die dich beim Lesen beschäftigt, und dein Urteil.",
			"Rolle 1 ist voll. Rolle 2 ist noch leer. Was fehlt?",
		],
		goal: 4,
	},
	finalLook: "4",
	again: "Die Vorlage für die Lesekarte noch einmal lesen",
	headline: "Zwei Bücher passen in zwei Rollen",
	hook: "Leila sammelt ihre Leseerlebnisse in Papprollen. Zieh den Streifen langsam heraus. Was kommt zum Vorschein?",
	found: "Fünf Felder erzählen von einem Buch. Die zweite Rolle füllt sich erst, wenn du weiterliest.",
	pieces: [
		{
			kind: "text",
			title: "Zwei ganze Bücher",
			text: "In diesem Schuljahr liest du mindestens zwei Bücher von vorn bis hinten, und zwar von verschiedenen Autorinnen oder Autoren. Ein Ausschnitt zählt nicht.",
			look: "4",
		},
		{
			kind: "text",
			title: "Inhalt und Meinung trennen",
			text: "Schreib auf, was im Buch geschieht, und daneben, was du davon hältst. Mit „weil“ wird aus deiner Meinung ein Urteil.",
			chips: [
				[c("fact", "Nika findet drei Hinweise.", "Inhalt")],
				[c("guess", "Mir gefällt das, weil ich mitraten kann.", "Urteil")],
			],
		},
		{
			kind: "text",
			title: "Für wen ist das Buch?",
			text: "Eine Empfehlung passt zu bestimmten Leuten. Sag, für wen sie gilt und warum. Den Schluss behältst du für dich.",
			leads: true,
			chips: [
				[c("subject", "Wer Rätsel mag, …", "für wen")],
				[c("middle", "… denn jedes Kapitel bringt einen neuen Hinweis.", "warum")],
			],
		},
	],
	rounds: [
		place(
			"rows",
			"Vier Kinder, vier Bücher",
			"Welches Buch passt zu wem? Ordne zu.",
			[
				["lio", "Lio löst gern Rätsel.", "subject"],
				["alex", "Alex will wissen, wie Vulkane entstehen.", "place"],
				["mila", "Mila will lachen.", "time"],
				["nuri", "Nuri hat jeden Tag nur zehn Minuten.", "middle"],
			],
			[
				["In jedem Kapitel ist ein Hinweis versteckt.", "lio", "Hier kann man mitraten."],
				["Ein Sachbuch mit Zeichnungen und Register", "alex", "Für eine Sachfrage hilft kein Roman."],
				["Der Hund der Schulleiterin frisst alle Einladungen.", "mila", "Stell dir das vor. Wer hätte daran Spaß?"],
				["40 Kapitel, und keines ist länger als vier Seiten", "nuri", "Kurze Kapitel passen in kurze Pausen."],
			],
			"Interesse, Frage, Laune, Zeit: Danach kannst du auch deine zwei Bücher auswählen.",
		),
		tune(
			"Dein Leseplan",
			"Das Buch hat 180 Seiten. Stell den Plan so ein, dass er zu den Wünschen passt.",
			[
				{ id: "s", label: "Seiten am Tag", stops: perDay.map(String) },
				{ id: "d", label: "Lesetage in der Woche", stops: ["Mo, Mi, Fr", "Mo bis Fr", "jeden Tag"] },
			],
			[0, 0],
			(s) => `${perDay[s[0]] * perWeek[s[1]]} Seiten in der Woche. Ausgelesen in der ${lastWeek(s)}. Woche.`,
			[
				[
					"Nur Montag, Mittwoch, Freitag. In der 4. Woche soll das Buch ausgelesen sein.",
					(s) => s[1] === 0 && lastWeek(s) <= 4,
					"Bleib bei drei Tagen und lies dafür mehr Seiten.",
				],
				[
					"Mehr als 10 Seiten am Tag sind dir zu viel. Trotzdem: fertig in der 4. Woche.",
					(s) => perDay[s[0]] <= 10 && lastWeek(s) <= 4,
					"Wenn es nicht mehr Seiten werden dürfen, brauchst du mehr Tage.",
				],
				[
					"In zwei Wochen stellst du das Buch vor. Das Wochenende bleibt frei.",
					(s) => s[1] < 2 && lastWeek(s) <= 2,
					"Samstag und Sonntag fallen weg. Wie viele Seiten schaffst du an den anderen Tagen?",
				],
			],
			"Mit einem Plan wird aus 180 Seiten ein kleines Stück für jeden Tag.",
			{ picture: readingWeek },
		),
		talk(
			"Ein Buch für Tom",
			"Du bist Leila. Tom sucht etwas zum Lesen. Empfiehl ihm dein Buch „Nebel über Block 9“.",
			"tom",
			"leila",
			[
				[
					"Und, ist das Buch gut?",
					[
						["Ja, voll!", "Und warum? Tom braucht ein Beispiel."],
						["Ich musste ständig mitraten, wer die Fahrräder stiehlt.", "Du sagst, wie das Buch auf dich gewirkt hat.", true],
						["Es hat 180 Seiten.", "Das stimmt. Aber ist es deswegen gut?"],
					],
				],
				[
					"Worum geht es denn?",
					[
						["Am Ende war es der Hausmeister.", "Jetzt muss Tom es nicht mehr lesen."],
						["Lies doch selbst.", "Tom hat dich gefragt. Mach ihn neugierig!"],
						["Nachts verschwinden Räder, und Nika legt sich auf die Lauer.", "Tom weiß genug, und die Lösung bleibt geheim.", true],
					],
				],
				[
					"Hm, eigentlich lese ich nur Comics.",
					[
						["Dann hast du keine Ahnung von Büchern.", "So greift Tom nie zu."],
						["Die Kapitel sind kurz, und zu jedem gibt es eine Zeichnung.", "Du gehst darauf ein, was Tom mag.", true],
						["Comics sind doch keine Bücher.", "Damit redest du Toms Geschmack schlecht."],
					],
				],
			],
			"Kurze Kapitel und Bilder? Gib mal her!",
			"Eindruck, Inhalt ohne Lösung, auf Tom eingegangen: So empfiehlt man ein Buch.",
		),
	],
	tips: [
		"Zwei Rollen, zwei Bücher: Darf dieselbe Person beide geschrieben haben?",
		"Such die Antwort, die sagt, warum das Buch so wirkt.",
		"Was hilft dir, wenn du etwas nachschlagen und verstehen willst?",
	],
	slips: [
		"Ein Klappentext macht neugierig. Gelesen ist das Buch damit nicht.",
		"Ein Übungstext ist kurz. Für eine ganze Rolle reicht er nicht.",
	],
	jobs: ["Fülle eine Lesekarte aus oder mach einen Leseplan.", "Vergleiche zwei Bücher oder plane den Vergleich."],
	starts: ["Titel und Autorin oder Autor: …", "Bis Seite … geschieht …", "Mir gefällt …, weil …"],
	own: tap(
		"reasons",
		"In Rolle 1 stehen fünf Urteile.\nTippe die zwei an, die schon begründet sind.",
		[
			"Das Ende war toll.",
			"Ich mag Nika, weil sie Fehler zugibt.",
			"Kapitel 4: gähn!",
			"Dank der kurzen Kapitel bin ich drangeblieben.",
			"Bestes Buch der Welt!",
		],
		[1, 3],
		"„Weil sie Fehler zugibt“ und „dank der kurzen Kapitel“ nennen einen Grund. Die drei anderen sagen nur, dass etwas gut oder langweilig war.",
		"Ein Grund braucht nicht immer das Wort „weil“.",
	),
	bonus: [
		choice(
			"compare",
			"Du stellst zwei Bücher nebeneinander.\nWelcher Satz vergleicht sie wirklich?",
			"Beide Hauptfiguren ziehen um, aber nur Nika erzählt selbst davon.",
			[
				"Buch 1 handelt von Nika, und Buch 2 hat 240 Seiten.",
				"Buch 1 finde ich gut, und Buch 2 finde ich auch gut.",
				"In Buch 1 regnet es oft, in Buch 2 gibt es einen Hund.",
			],
			"Ein Vergleich betrachtet dasselbe Merkmal in beiden Büchern: hier den Umzug und wer davon erzählt. Inhalt und Seitenzahl lassen sich nicht vergleichen, und „auch gut“ sagt nichts über die Bücher.",
			"Prüfe, ob beide Hälften des Satzes über dasselbe Merkmal sprechen.",
		),
		order(
			"talk",
			"Leilas Buchvorstellung ist durcheinandergeraten. Ordne sie.",
			[
				"Mein Buch heißt „Nebel über Block 9“.",
				"Darin verschwinden jede Nacht Fahrräder aus demselben Hof.",
				"Deshalb legt sich Nika dort auf die Lauer.",
				"Was sie im Nebel sieht, verrate ich euch nicht.",
				"Wer selbst gern ermittelt, kann das Buch bei mir ausleihen.",
			],
			"„Darin“ braucht den Titel, „deshalb“ und „dort“ brauchen den Diebstahl im Hof. Die Empfehlung steht am Schluss, wenn alle neugierig sind.",
			"Achte auf „darin“, „deshalb“ und „dort“. Worauf beziehen sie sich?",
		),
	],
};

/* ---------- Bericht, Beschreibung, Anleitung ---------- */
const sachtexte: StudioLesson = {
	id: "d6-sachtexte",
	picture: swapTable,
	explore: {
		kind: "choose",
		options: [
			{ text: "Was geschah?", say: "Ein Bericht antwortet: Am Montag eröffnete die 6b im Schulhaus den Tauschtisch." },
			{ text: "Wie sieht er aus?", say: "Eine Beschreibung antwortet: Der Tisch ist rechteckig, hell und einen Meter breit." },
			{ text: "Wie geht das?", say: "Eine Anleitung antwortet: Leg dein Buch ab und nimm eine Tauschmarke." },
		],
	},
	finalLook: "3",
	again: "Die drei Tischtexte noch einmal lesen",
	headline: "Drei Fragen an einen Tisch",
	hook: "Ein Tisch, drei Fragen. Stell sie nacheinander und schau, welcher Text dir antwortet.",
	found: "Dreimal ging es um denselben Tisch. Erst die Frage dahinter zeigt, was für ein Text es ist.",
	pieces: [
		{
			kind: "text",
			title: "Drei Fragen, drei Texte",
			text: "Ein Bericht hält ein Ereignis fest, eine Beschreibung Merkmale, eine Anleitung Schritte zum Nachmachen.",
			chips: [
				[c("time", "Was geschah?", "Bericht")],
				[c("place", "Wie ist es?", "Beschreibung")],
				[c("start", "Wie geht es?", "Anleitung")],
			],
		},
		{
			kind: "text",
			title: "Ein Verb reicht nicht",
			text: "„Kommt herein!“ kann auch in einem Bericht stehen, wenn es jemand gerufen hat. Prüfe Zweck, Aufbau und Sprache zusammen.",
			look: "1",
		},
		{
			kind: "text",
			title: "Laut wem?",
			text: "Dreißig Bücher am ersten Tag: Woher weiß man das? „Laut“ nennt die Quelle. Was niemand weiß, lässt du offen.",
			chips: [
				[c("fact", "Laut Klassenleitung wurden dreißig Bücher getauscht.", "mit Quelle")],
				[c("guess", "Alle waren begeistert.", "ohne Quelle")],
			],
		},
	],
	rounds: [
		place(
			"boxes",
			"Rund ums Schulbeet",
			"Bericht, Beschreibung oder Anleitung? Sortiere die Sätze.",
			[
				["report", "Bericht", "time"],
				["describe", "Beschreibung", "place"],
				["guide", "Anleitung", "start"],
			],
			[
				["Am Freitag pflanzte die 6a zwölf Erdbeeren.", "report", "Wer tat was, und wann?"],
				["Gegen elf Uhr fiel die Gießkanne um.", "report", "Hier ist etwas passiert."],
				["Das Beet ist zwei Meter lang und liegt am Zaun.", "describe", "Es geschieht nichts. Du erfährst Länge und Lage."],
				["Die Kanne ist grün und aus Blech.", "describe", "Farbe und Material sind Merkmale."],
				["Drück die Erde rund um die Pflanze fest.", "guide", "Der Satz fordert dich zu etwas auf."],
				["Gieß morgens statt in der Mittagssonne.", "guide", "Das sollst du so machen."],
			],
			"Ein Beet, drei Textsorten. Die Frage dahinter hat entschieden.",
		),
		mark(
			"text",
			"Zwei Sätze haben sich verirrt",
			"Hier soll nur ein Regal beschrieben werden. Tippe die beiden Sätze an, die nicht passen.",
			[
				["Das Regal ist zwei Meter hoch.", "Eine Höhe ist ein Merkmal. Der Satz passt."],
				["Es hat fünf Böden aus Holz.", "Anzahl und Material: Das beschreibt."],
				["Am Dienstag fiel ein Buch herunter.", "Genau: Das ist ein Ereignis und gehört in einen Bericht.", true],
				["Die Kanten sind abgerundet.", "So sieht das Regal aus. Der Satz passt."],
				["Stell schwere Bücher nach unten.", "Genau: Das ist eine Aufforderung aus einer Anleitung.", true],
				["Oben hängt ein gelbes Schild.", "Ein sichtbares Merkmal. Der Satz passt."],
			],
			"Ohne die beiden ist die Beschreibung sauber.",
		),
		mixer(
			"Eine Meldung bauen",
			"Die Schülerzeitung meldet den Tauschtisch. Wähle, was in einen Bericht gehört.",
			["0", "0", "0", "1"],
			[
				["Überschrift:", [["Ein ganz toller Tag", "Welcher Tag, und was war los?"], ["6b eröffnet Büchertauschtisch", "Wer und was, auf einen Blick.", true]]],
				["Einstieg:", [["Am Montag stellte die 6b im Schulhaus einen Tauschtisch auf.", "Wer, was, wann, wo: alles da.", true], ["Also, erst haben alle nur gelacht.", "So fängt eine Plauderei an."]]],
				["Zahl:", [["Bestimmt waren es über hundert Bücher.", "„Bestimmt“ heißt hier: geraten."], ["Laut Klassenleitung wurden dreißig Bücher getauscht.", "Mit Quelle, zum Nachfragen.", true]]],
			],
			"Überschrift, Einstieg, Zahl mit Quelle. Das kann in den Druck.",
		),
	],
	tips: [
		"Könntest du beim Lesen gleich mitmachen?",
		"Such im Text die Stelle mit „laut“.",
		"Text A hält ein Ereignis fest. Welche Überschrift nennt es?",
	],
	slips: [
		"Ist hier schon etwas passiert, oder sollst erst du etwas tun?",
		"Eine Farbe kommt nicht vor. Achte auf die beiden Verben.",
	],
	jobs: ["Ordne A, B und C zu und notiere vier W-Angaben.", "Plane einen kurzen Vortrag über den Tauschtisch."],
	starts: ["Text A ist ein …", "Wer: … Was: …", "Text C erkenne ich an …"],
	own: choice(
		"yard",
		"Du sollst den Schulhof beschreiben. Welcher Satz passt?",
		"Neben der Turnhalle stehen drei Tischtennisplatten.",
		["Gestern rutschte ein Ball aufs Dach der Turnhalle.", "Geh am Brunnen vorbei und dann links."],
		"Lage und Anzahl beschreiben den Hof. Der Ball auf dem Dach ist ein Ereignis, der Weg am Brunnen eine Anleitung.",
		"Welcher Satz stimmt gestern, heute und morgen?",
	),
	bonus: [
		choice(
			"shelf",
			"In der Schülerzeitung steht: „Ein Regal fiel um. Vermutlich hat jemand daran gerüttelt.“ Du sollst davon erzählen. Was sagst du?",
			"Ein Regal fiel um. Warum, steht nicht fest, die Zeitung vermutet ein Rütteln.",
			[
				"Jemand hat ein Regal umgeworfen, so steht es schwarz auf weiß in der Schülerzeitung.",
				"Ein Regal fiel um, weil es schlecht gebaut war.",
				"Gar nichts, denn einer Zeitung darf man nie glauben.",
			],
			"„Vermutlich“ musst du mitnehmen, sonst wird aus einer Vermutung eine Tatsache. Dass das Regal schlecht gebaut war, hat niemand behauptet.",
			"Was ist mit dem Wort „vermutlich“ passiert?",
		),
		order(
			"hedgehog",
			"Ordne den Zeitungsbericht so, wie er gedruckt wird.",
			[
				"Igel stoppt Schulbus",
				"Am Mittwochmorgen hielt ein Igel in Neudorf die Buslinie 4 auf.",
				"Der Fahrer hatte das Tier vor dem Rad entdeckt und trug es in eine Hecke.",
				"Danach fuhr der Bus mit zehn Minuten Verspätung weiter.",
				"Deshalb begann auch die erste Stunde später.",
			],
			"Erst die Überschrift, dann der Einstieg mit Wer, Was, Wann und Wo. „Danach“ und „deshalb“ führen zum Ablauf und zu den Folgen.",
			"Welcher Satz beantwortet gleich vier W-Fragen?",
		),
	],
};

/* ---------- Fahrplan und Schaubild ---------- */
const stopTimes = ["14:05 Uhr", "14:20 Uhr", "14:35 Uhr"];
const rides: { name: string; from: number; to: string }[] = [
	{ name: "Fahrt A", from: 10, to: "14:28 Uhr" },
	{ name: "Fahrt B", from: 30, to: "14:48 Uhr" },
	{ name: "Fahrt C", from: 50, to: "15:08 Uhr" },
];
const waiting = ([t, r]: number[]) => rides[r].from - [5, 20, 35][t];
const diskontinuierlich: StudioLesson = {
	id: "d6-diskontinuierlich",
	picture: busStop,
	explore: {
		kind: "slide",
		from: "früher",
		to: "später",
		label: "Uhrzeit an der Haltestelle",
		stops: [
			"14:05 Uhr: Alle drei Fahrten stehen dir offen. Zuerst kommt A.",
			"14:20 Uhr: A ist weg. Mit B bist du um 14:48 Uhr am Museum.",
			"14:35 Uhr: Nur C fährt noch. Ankunft: 15:08 Uhr. Das ist zu spät!",
			"14:55 Uhr: Alle drei sind weg.",
		],
		goal: 2,
	},
	finalLook: "2",
	again: "Fahrplan und Buchwahl noch einmal ansehen",
	headline: "Der Bus kommt, nur zu spät",
	hook: "Sami will vor 15 Uhr im Museum sein. Schieb die Uhr weiter: Ab wann klappt es nicht mehr?",
	found: "Um 14:35 Uhr fährt noch ein Bus. Trotzdem hilft er Sami nicht, denn er kommt um 15:08 Uhr an.",
	pieces: [
		{
			kind: "text",
			title: "Erst die Köpfe, dann die Zahlen",
			text: "Was steht in der Zeile, was in der Spalte? „Ab“ heißt Abfahrt, „an“ heißt Ankunft. Danach suchst du deine Zeit.",
			look: "1",
		},
		{
			kind: "text",
			title: "Zwei Bedingungen",
			text: "Eine Fahrt passt nur, wenn du sie noch erreichst und wenn sie rechtzeitig ankommt.",
			chips: [
				[c("start", "ab 14:30 Uhr", "erreichbar?")],
				[c("end", "an 14:48 Uhr", "rechtzeitig?")],
			],
		},
		{
			kind: "text",
			title: "Wen hat man gefragt?",
			text: "Acht von zwanzig Kindern wählten Abenteuer. Das gilt für diese zwanzig, nicht für alle Kinder.",
			chips: [
				[c("fact", "In dieser Gruppe liegt Abenteuer vorn.", "belegt")],
				[c("guess", "Alle Kinder lieben Abenteuer.", "zu weit")],
			],
		},
	],
	rounds: [
		spot(
			"Uhrzeiten fangen",
			"Tippe im Fahrplan auf die richtige Uhrzeit.",
			"0",
			[
				["a1", 550, 128, "Abfahrt A, 14:10 Uhr", 27, 67],
				["a2", 698, 128, "Ankunft A, 14:28 Uhr", 27, 67],
				["b1", 550, 186, "Abfahrt B, 14:30 Uhr", 27, 67],
				["b2", 698, 186, "Ankunft B, 14:48 Uhr", 27, 67],
				["c1", 550, 244, "Abfahrt C, 14:50 Uhr", 27, 67],
				["c2", 698, 244, "Ankunft C, 15:08 Uhr", 27, 67],
			],
			[
				["Wann kommt Fahrt A am Museum an?", "a2", "Zeile A, Spalte „an“."],
				["Um 14:48 Uhr steigst du aus. Wann bist du eingestiegen?", "b1", "Such 14:48 und geh in der Zeile nach links."],
				["Das ist die letzte Abfahrt im Plan.", "c1", "Spalte „ab“, ganz nach unten."],
				["Diese Ankunft liegt nach 15 Uhr.", "c2", "Vergleiche nur die Spalte „an“."],
			],
			"Zeile und Spalte: Wo sie sich treffen, steht deine Antwort.",
		),
		tune(
			"Samis Reiseplan",
			"Stell ein, wann Sami an der Haltestelle ist und welche Fahrt es wird.",
			[
				{ id: "t", label: "Sami ist da um", stops: stopTimes },
				{ id: "r", label: "Sami nimmt", stops: rides.map((r) => r.name) },
			] satisfies Control[],
			[0, 2],
			(s) => {
				const wait = waiting(s);
				return wait < 0
					? `${rides[s[1]].name} ist um ${stopTimes[s[0]]} schon weg.`
					: `${wait} Minuten warten, Ankunft um ${rides[s[1]].to}.`;
			},
			[
				["Sami will nur fünf Minuten warten.", (s) => waiting(s) === 5, "Vergleiche die Zeit an der Haltestelle mit der Abfahrt."],
				["Sami wartet zehn Minuten und ist vor 15 Uhr am Museum.", (s) => waiting(s) === 10, "Welche Abfahrt liegt genau zehn Minuten nach einer der drei Zeiten?"],
				["Sami kommt erst um 14:35 Uhr und fährt trotzdem noch mit.", (s) => s[0] === 2 && waiting(s) >= 0, "Welche Abfahrt liegt nach 14:35 Uhr?"],
			],
			"Drei Pläne, zwei Bedingungen: noch erreichen und rechtzeitig ankommen.",
			{ look: ([t]) => String(t) },
		),
		place(
			"boxes",
			"Was zeigt das Schaubild?",
			"Zwanzig Kinder haben gewählt. Was steht im Schaubild, was nicht?",
			[
				["yes", "lässt sich ablesen", "fact"],
				["no", "steht nicht darin", "guess"],
			],
			[
				["Abenteuer hat doppelt so viele Stimmen wie Fantasie.", "yes", "Vergleiche die Säulen: acht und vier."],
				["Tiere liegt zwei Stimmen vor Fantasie.", "yes", "Sechs minus vier."],
				["Am seltensten wurde Sachbuch gewählt.", "yes", "Such die niedrigste Säule."],
				["Mädchen wählten häufiger Tiere.", "no", "Wer gewählt hat, ist nicht getrennt eingetragen."],
				["Nächstes Jahr gewinnt wieder Abenteuer.", "no", "Das Schaubild kennt nur eine einzige Wahl."],
				["Alle zwanzig lesen jeden Tag.", "no", "Gefragt wurde nach der Buchart."],
			],
			"Ablesen und vergleichen darfst du. Dazuerfinden nicht.",
			{ picture: bookVotes },
		),
	],
	tips: [
		"Streich zuerst, was um 14:12 Uhr schon abgefahren ist.",
		"Zähl von 14:30 Uhr bis 14:48 Uhr.",
		"Wer hat hier abgestimmt?",
	],
	slips: [
		"Dieser Bus ist seit zwei Minuten unterwegs.",
		"Im Plan stehen drei Fahrten. Und C ist nicht die nächste, die du erreichst.",
	],
	jobs: ["Wähle eine Fahrt und begründe sie mit zwei Uhrzeiten.", "Beschreibe die Buchwahl und prüfe eine spätere Ankunft."],
	starts: ["Ich nehme Fahrt …", "Sie fährt um … ab und kommt um … an.", "Fahrt A geht nicht, weil …"],
	own: choice(
		"halfpast",
		"Du bist um 14 Uhr an der Schule und musst um 14:30 Uhr am Museum sein.\nA 14:10–14:28 · B 14:30–14:48 · C 14:50–15:08 Uhr\nWas nimmst du?",
		"Fahrt A, denn sie ist um 14:28 Uhr dort.",
		["Fahrt B, denn sie fährt um 14:30 Uhr.", "Egal, denn alle brauchen gleich lang."],
		"Es kommt auf die Ankunft an. Um 14:30 Uhr fährt B erst los.",
		"Welche Spalte sagt dir, wann du am Museum bist?",
	),
	bonus: [
		order(
			"duration",
			"Vier Wege zum See. Ordne sie nach der Fahrzeit, die kürzeste zuerst.",
			["Rad: 9:45 bis 10:00 Uhr", "Zug: 9:50 bis 10:15 Uhr", "Tram: 9:55 bis 10:30 Uhr", "Bus: 9:40 bis 10:25 Uhr"],
			"Rad 15, Zug 25, Tram 35 und Bus 45 Minuten. Weder die früheste Abfahrt noch die früheste Ankunft verrät die Dauer.",
			"Rechne für jede Zeile Ankunft minus Abfahrt.",
		),
		choice(
			"share",
			"6a: 10 von 20 Kindern wählen Tiere.\n6b: 10 von 30 Kindern wählen Tiere.\nWas lässt sich sicher sagen?",
			"In der 6a ist es die halbe Klasse, in der 6b nur ein Drittel.",
			[
				"Tiere sind in beiden Klassen gleich beliebt, denn zehn ist zehn.",
				"In der 6b sind Tiere beliebter, weil die Klasse größer ist.",
				"In beiden Klassen zusammen wählt mehr als die Hälfte Tiere.",
			],
			"Zehn Stimmen bedeuten bei zwanzig Kindern mehr als bei dreißig. Zusammen sind es 20 von 50, also weniger als die Hälfte.",
			"Schau bei jeder Zehn auch auf die Zahl dahinter.",
		),
	],
};

/* ---------- Recherche ---------- */
const recherche: StudioLesson = {
	id: "d6-recherche",
	picture: threeSources,
	explore: {
		kind: "choose",
		options: [
			{ text: "Der Aushang", say: "Vom Büchereiteam, aktuell und mit den Zeiten, die du suchst.", at: [140, 168, 118, 110] },
			{ text: "Lenas Blog", say: "Täglich geöffnet? Der Eintrag ist drei Jahre alt und privat.", at: [420, 214, 74, 112] },
			{ text: "Die Schulordnung", say: "Viele Regeln, aber kein Wort zur Bücherei.", at: [680, 240, 116, 100] },
		],
	},
	finalLook: "1",
	again: "Die drei Fundstellen noch einmal lesen",
	headline: "Der Aushang schlägt den Blog",
	hook: "Wann hat die Bücherei offen? Drei Fundstellen melden sich. Prüfe sie der Reihe nach.",
	found: "Gewonnen hat nicht der Treffer mit den schönsten Zeiten, sondern der zuständige, aktuelle und passende.",
	pieces: [
		{
			kind: "text",
			title: "Drei Prüffragen",
			text: "Ein Treffer ist ein Wegweiser und noch kein Beweis. Frag ihn aus, bevor du ihm glaubst.",
			chips: [
				[c("subject", "Wer schreibt das?", "zuständig")],
				[c("time", "Von wann ist es?", "aktuell")],
				[c("fact", "Steht meine Antwort darin?", "passend")],
			],
		},
		{
			kind: "text",
			title: "Abgeschrieben zählt einmal",
			text: "Zwei Seiten, derselbe Satz? Vielleicht hat eine von der anderen kopiert. Such jemanden, der selbst nachgesehen hat.",
			chips: [
				[c("guess", "Ein Blog kopiert den anderen.", "eine Quelle")],
				[c("fact", "Museum und Sachbuch prüfen selbst.", "zwei Quellen")],
			],
		},
		{
			kind: "text",
			title: "Vom Suchwort ins Regal",
			text: "Im Katalog suchst du nach Thema, Titel oder Autor. Der Treffer nennt eine Signatur, und die führt dich zum Buch.",
			leads: true,
			chips: [
				[c("start", "Labyrinth", "Suchwort")],
				[c("middle", "G 12 Lab", "Signatur")],
				[c("end", "Regal G", "Standort")],
			],
		},
	],
	rounds: [
		place(
			"rows",
			"Wo schlägst du nach?",
			"Ordne jeder Frage die beste Anlaufstelle zu.",
			[
				["word", "Was bedeutet „Siegel“?", "start"],
				["where", "Wo steht das Buch über Kreta?", "place"],
				["topic", "Wie lebte man im alten Griechenland?", "fact"],
				["today", "Fällt morgen Sport aus?", "time"],
			],
			[
				["Wörterbuch", "word", "Gesucht ist die Bedeutung eines Wortes."],
				["Katalog der Bücherei", "where", "Dort findest du die Signatur."],
				["Sachbuch", "topic", "So eine Frage braucht mehrere Seiten."],
				["Vertretungsplan", "today", "Wer weiß, was morgen an deiner Schule los ist?"],
			],
			"Vier Fragen, vier Anlaufstellen. Das Internet ist nur eine von vielen.",
		),
		mark(
			"text",
			"Drei Wörter genügen",
			"Aus der langen Frage wird eine Suche. Tippe die drei Wörter an, die du eingibst.",
			[
				["Kannst", "Die Suchmaschine braucht keine Höflichkeit."],
				["du mir bitte sagen,", "Nett, hilft aber nicht beim Finden."],
				["was", "Dieses Wort steht auf fast jeder Seite."],
				["Dachse", "Genau: Das ist das Thema.", true],
				["denn so im", "Füllwörter kannst du weglassen."],
				["Winter", "Genau: Das grenzt die Suche ein.", true],
				["fressen?", "Genau: Das willst du wissen.", true],
			],
			"Dachse Winter fressen: kurz, genau und ohne Drumherum.",
		),
		place(
			"boxes",
			"Hat das Freibad schon offen?",
			"Welcher Treffer hilft dir? Sortiere.",
			[
				["good", "passt", "fact"],
				["old", "veraltet", "time"],
				["other", "nicht zuständig", "guess"],
			],
			[
				["Internetseite des Freibads, heute geändert", "good", "Zuständig und frisch."],
				["Aushang an der Kasse: „Diese Woche“", "good", "Vom Freibad selbst und für jetzt."],
				["Zeitungsartikel von vor vier Jahren", "old", "Sieh auf das Datum."],
				["Handzettel vom letzten Sommer", "old", "Seitdem ist ein Jahr vergangen."],
				["Fanseite für Schwimmbrillen", "other", "Dort geht es um Brillen, nicht um dein Freibad."],
				["Eisdiele in der Nachbarstadt", "other", "Was weiß die Eisdiele von eurem Bad?"],
			],
			"Zwei von sechs bleiben übrig. Prüfen spart dir den Weg vor eine geschlossene Tür.",
		),
	],
	tips: [
		"Wer entscheidet, wann die Bücherei öffnet?",
		"Woher hat die zweite Seite ihre Meldung?",
		"Wer könnte die Frage heute noch sicher beantworten?",
	],
	slips: [
		"In drei Jahren kann sich viel ändern. Und wer schreibt da überhaupt?",
		"Auch eine ernsthafte Seite hilft nicht, wenn deine Antwort fehlt.",
	],
	jobs: ["Wähle eine Quelle und begründe sie dreifach.", "Entwirf einen Rechercheplan mit zwei Quellentypen."],
	starts: ["Ich wähle Quelle …, denn …", "Zuständig ist …", "Die anderen beiden …"],
	own: tap(
		"reference",
		"Du hast ein Sachbuch benutzt. Was gehört in deine Quellenangabe? Tippe drei Angaben an.",
		["der Titel", "die Farbe des Umschlags", "wer es geschrieben hat", "die Seite mit der Fundstelle", "wie dick es ist"],
		[0, 2, 3],
		"Mit Titel, Namen und Seite findet jeder die Stelle wieder. Farbe und Dicke helfen dabei nicht.",
		"Was braucht jemand, der deine Stelle nachlesen will?",
	),
	bonus: [
		choice(
			"maze",
			"Buch: „Im Labyrinth gibt es nur einen Weg.“\nInternetseite: „Im Labyrinth verirrt man sich leicht.“\nWas klärst du zuerst?",
			"Ob beide mit „Labyrinth“ dasselbe meinen.",
			[
				"Ob mir die eine Antwort für den Vortrag besser gefällt.",
				"Welche der beiden Quellen mehr Bilder hat.",
				"Welche ich zuerst entdeckt habe.",
			],
			"Manche nennen nur einen verschlungenen Weg ohne Abzweigung „Labyrinth“ und alles mit Sackgassen „Irrgarten“. Dann reden die Quellen von Verschiedenem und widersprechen sich gar nicht.",
			"Können zwei Sätze beide stimmen, die so verschieden klingen?",
		),
		order(
			"beaver",
			"Von der Frage bis zur Fundstelle: Ordne die Schritte.",
			[
				"„Wie bauen Biber ihre Burg?“ aufschreiben",
				"„Biber“ in den Katalog eingeben",
				"Die Signatur des Treffers notieren",
				"Das Buch am Regal heraussuchen",
				"Im Inhaltsverzeichnis das Kapitel zur Burg finden",
				"Titel, Namen und Seite festhalten",
			],
			"Aus der Frage kommt das Suchwort, aus dem Katalog die Signatur, und mit ihr findest du das Buch. Die Seite kennst du erst, wenn du die Stelle gelesen hast.",
			"Was brauchst du am Regal, und woher bekommst du es?",
		),
	],
};

/* ---------- Medien nach ihrem Zweck nutzen ---------- */
const medienfunktionen: StudioLesson = {
	id: "d6-medienfunktionen",
	picture: mediaMeter,
	explore: {
		kind: "choose",
		options: [
			{ text: "Seite des Museums", say: "Öffnungszeiten, Preise, Ausstellung: Das Messgerät für Wissen schießt nach oben." },
			{ text: "Hörgeschichte", say: "Ein Abenteuer auf hoher See. Du hörst zu, weil es Spaß macht." },
			{ text: "Videoanruf mit Opa", say: "Hier reden zwei miteinander. Und Opa macht nebenbei Witze." },
			{ text: "Quiz mit Erklärungen", say: "Zwei Geräte schlagen aus! Raten macht Spaß, und zu jeder Antwort erfährst du etwas." },
		],
	},
	finalLook: "4",
	again: "Die vier Beispiele noch einmal lesen",
	headline: "Messgerät schlägt doppelt aus",
	hook: "Wozu ist das gut? Tippe vier Angebote an und schau, welche Messgeräte sich bewegen.",
	found: "Manche Angebote haben einen klaren Zweck. Andere mischen zwei. Dann entscheidet, was überwiegt.",
	pieces: [
		{
			kind: "text",
			title: "Drei Aufgaben von Medien",
			text: "Medien unterhalten dich, informieren dich oder bringen dich mit anderen ins Gespräch. Das nennt man ihre Funktionen.",
			chips: [
				[c("time", "Hörspiel, Komödie, Comic", "unterhalten")],
				[c("fact", "Lexikon, Fahrplan, Anleitung", "informieren")],
				[c("place", "Anruf, Chat, Brief", "sich austauschen")],
			],
		},
		{
			kind: "text",
			title: "Gemischt ist erlaubt",
			text: "Ein lustiges Erklärvideo informiert und unterhält. Frag nach dem Schwerpunkt: Was bliebe übrig, wenn du die Witze streichst?",
			look: "4",
		},
		{
			kind: "text",
			title: "Erst das Ziel, dann das Medium",
			text: "Überleg vorher, was du erreichen willst. Prüfe danach, ob es geklappt hat.",
			leads: true,
			chips: [
				[c("start", "Ich will wissen, wann das Freibad öffnet.", "Ziel")],
				[c("middle", "Seite des Freibads", "Medium")],
				[c("end", "Uhrzeit gefunden, Stand von heute", "geprüft")],
			],
		},
	],
	rounds: [
		tune(
			"Stell die Messgeräte ein",
			"Wie viel Spaß, Wissen und Austausch stecken darin? Stell die Geräte passend ein.",
			[
				{ id: "a", label: "Spaß", stops: ["aus", "etwas", "viel"] },
				{ id: "b", label: "Wissen", stops: ["aus", "etwas", "viel"] },
				{ id: "c", label: "Austausch", stops: ["aus", "etwas", "viel"] },
			],
			[0, 0, 0],
			(s) => {
				const on = ["unterhält", "informiert", "verbindet Leute"].filter((_, i) => s[i] > 0);
				return on.length ? `Dieses Angebot ${on.join(" und ")}.` : "Alle Geräte stehen auf null.";
			},
			[
				["Der Wetterbericht im Radio", (s) => s[1] === 2 && s[0] < 2 && s[2] === 0, "Der Sprecher will dir etwas mitteilen. Antworten kannst du ihm nicht."],
				["Ein witziges Video, das erklärt, warum Katzen schnurren", (s) => s[0] > 0 && s[1] > 0 && s[2] === 0, "Zwei Geräte schlagen aus. Welches bleibt aus?"],
				["Eine Chatgruppe plant das Zeltlager", (s) => s[2] === 2 && s[0] < 2 && s[1] < 2, "Alle schreiben und antworten. Welches Gerät steht dann ganz oben?"],
			],
			"Wetter, Katzenvideo, Zeltlager: drei Angebote, drei ganz verschiedene Mischungen.",
			{ picture: meterDesk },
		),
		place(
			"rows",
			"Samis Nachmittag",
			"Sami hat vier Ziele. Welches Medium hilft ihm jeweils?",
			[
				["pool", "wissen, ob das Freibad heute offen ist", "fact"],
				["train", "auf der Zugfahrt lachen", "time"],
				["cousin", "der Cousine in Ankara vom Turnier erzählen", "place"],
				["wolf", "für das Referat nachlesen, was Wölfe fressen", "middle"],
			],
			[
				["Internetseite des Freibads", "pool", "Wer weiß am sichersten, was heute gilt?"],
				["Comic über einen tollpatschigen Ritter", "train", "Hier geht es nur um gute Laune."],
				["Sprachnachricht", "cousin", "Sami möchte, dass jemand Bestimmtes ihn hört und antwortet."],
				["Sachbuch über Wildtiere", "wolf", "Für ein Referat brauchst du geprüftes Wissen."],
			],
			"Erst das Ziel, dann das Medium: So verliert Sami keine Zeit.",
		),
		mark(
			"chat",
			"Wer wartet auf Antwort?",
			"Im Klassenchat geht alles durcheinander. Auf welche zwei Nachrichten sollte jemand antworten?",
			[
				["Eva: Mein Kater schläft gerade in meinem Schulranzen!", "Das soll zum Schmunzeln bringen. Eine Antwort braucht Eva nicht."],
				["Ben: Kann mir jemand Seite 14 schicken?", "Genau: Ben bittet um etwas und wartet.", true],
				["Mila: Kraken haben übrigens drei Herzen.", "Das ist eine Information. Man darf staunen, muss aber nicht antworten."],
				["Lio: Wer bringt morgen den Ball mit?", "Genau: Ohne Antwort gibt es morgen kein Spiel.", true],
				["Eva: Gute Nacht zusammen!", "Ein Gruß. Niemand wartet hier auf etwas."],
			],
			"Ein Chat dient dem Austausch, und trotzdem stecken Spaß und Wissen darin.",
		),
	],
	tips: [
		"Wer schreibt die Nachricht, und worauf wartet diese Person?",
		"Denk an die beiden Messgeräte beim Quiz.",
		"Wer weiß am besten, wann geöffnet ist?",
	],
	slips: [
		"Beim Treffpunkt müssen sich alle einigen. Geht das ohne Austausch?",
		"Eine Frage ist noch kein geprüftes Wissen. Was will sie erreichen?",
	],
	jobs: ["Ordne A bis C zu und begründe die Mischung in D.", "Plane drei Medien für einen Museumsbesuch."],
	starts: ["A dient vor allem …", "Bei C geht es um …", "D verbindet …"],
	own: tap(
		"exchange",
		"Welche zwei Angebote nutzt du vor allem, um dich mit jemandem auszutauschen?",
		["ein Brief an die Tante", "ein Lexikonartikel", "ein Telefonat", "ein Hörspiel", "ein Busfahrplan"],
		[0, 2],
		"Beim Brief und beim Telefonat gibt es jemanden, der antworten kann. Lexikon und Fahrplan informieren, ein Hörspiel unterhält.",
		"Frag dich: Wer könnte mir hier antworten?",
	),
	bonus: [
		choice(
			"ad",
			"Ein Video zeigt zwei Minuten lang verrückte Tricks mit einem Skateboard. Am Ende steht: „Nur diese Woche: jetzt bestellen!“\nWas ist der eigentliche Zweck?",
			"Es will etwas verkaufen. Der Spaß soll dir Lust darauf machen.",
			[
				"Es will nur unterhalten, denn die Tricks sind lustig.",
				"Es informiert neutral darüber, welche Skateboards es gibt.",
				"Es will, dass Skater miteinander ins Gespräch kommen.",
			],
			"Das Video unterhält wirklich, aber dafür wurde es nicht gemacht. „Jetzt bestellen!“ verrät die Absicht: Es ist Werbung.",
			"Achte auf den Schluss des Videos. Wem nützt er?",
		),
		tap(
			"blog",
			"Ein Blogeintrag soll vor allem unterhalten. Zwei Sätze darin geben trotzdem verlässliche Auskunft für andere Besucher. Welche?",
			[
				"Popcorn im Haar, und das im Planetarium!",
				"Die Vorführung beginnt täglich um 17 Uhr.",
				"Mein Bruder schnarchte lauter als der Urknall.",
				"Kinder unter sechs Jahren zahlen nichts.",
				"So einen Abend erlebst du nie wieder.",
			],
			[1, 3],
			"Beginn und Preis kann jeder nachprüfen und nutzen. Popcorn, Schnarchen und der letzte Satz erzählen vom Erlebnis.",
			"Welche Sätze könnten auch auf der Seite des Planetariums stehen?",
		),
	],
};

/* ---------- Medien begründet bewerten ---------- */
const medienkritik: StudioLesson = {
	id: "d6-medienkritik",
	picture: gardenFilm,
	explore: {
		kind: "finds",
		spots: [
			{ id: "soil", x: 128, y: 278, r: 78, label: "ein Kind mit Schubkarre im Dunkeln", ask: "Wer steht links im Dunkeln?", answer: "Sam. Er hat zwei Tage lang Erde geschleppt." },
			{ id: "water", x: 574, y: 278, r: 68, label: "ein Kind mit Gießkanne im Dunkeln", ask: "Wer hält die Gießkanne?", answer: "Lina. Sie hat jeden Morgen gegossen." },
			{ id: "plan", x: 706, y: 278, r: 62, label: "ein Kind mit einem Plan im Dunkeln", ask: "Und wer steht ganz rechts?", answer: "Tom. Von ihm stammt der Plan für die Beete." },
		],
	},
	finalLook: "0 soil water plan",
	again: "Die Filmszene noch einmal lesen",
	headline: "Drei Namen fehlen im Abspann",
	hook: "Der Garten ist gerettet, die Heldin jubelt. Hat sie das allein geschafft? Tippe ins Dunkle.",
	found: "Der Film feiert eine Person. Wer genau hinschaut, entdeckt drei weitere. Darüber lohnt sich eine Rezension.",
	pieces: [
		{
			kind: "text",
			title: "Was in eine Rezension gehört",
			text: "Erzähl knapp, worum es geht. Bewerte dann und nenn zu jedem Urteil ein Beispiel. Zum Schluss sagst du, für wen sich der Film lohnt.",
			leads: true,
			chips: [
				[c("start", "Eine Gruppe rettet einen Garten.", "Inhalt")],
				[c("middle", "Die Nebenfiguren bleiben blass.", "Urteil")],
				[c("middle", "Im Schlussbild fehlen sie ganz.", "Beispiel")],
				[c("end", "Für alle, die Abenteuer mögen.", "Empfehlung")],
			],
		},
		{
			kind: "text",
			title: "Womit misst du?",
			text: "„Gut“ und „doof“ sind Geschmack. Mit Kriterien wird daraus ein Urteil, das andere verstehen können.",
			chips: [
				[c("fact", "Versteht man es?", "Verständlichkeit"), c("fact", "Für wen ist es?", "Zielgruppe")],
				[c("fact", "Bleibt man dran?", "Unterhaltung"), c("fact", "Was habe ich davon?", "Nutzen")],
			],
		},
		{
			kind: "text",
			title: "Vorbilder prüfen",
			text: "Du darfst eine Figur mögen und trotzdem fragen: Was zeigt der Film nicht? Welche Folgen hätte das im Alltag? Will ich so handeln?",
			chips: [
				[c("fact", "mutig, gibt nicht auf", "das gefällt mir")],
				[c("guess", "dankt niemandem", "das nicht")],
			],
		},
	],
	rounds: [
		place(
			"steps",
			"Eine Rezension bekommt Ordnung",
			"Es geht um den Film „Das schnellste Floß“. Leg die vier Sätze in eine sinnvolle Folge.",
			[
				["a", "Inhalt", "start"],
				["b", "Urteil", "middle"],
				["c", "Beispiel dazu", "middle"],
				["d", "Empfehlung", "end"],
			],
			[
				["Zwei Geschwister bauen ein Floß für ein Rennen.", "a", "Dieser Satz bewertet nicht. Er sagt, worum es geht."],
				["Der Film ist lustig, aber etwas zu lang.", "b", "Hier steht eine Bewertung. Wo gehört sie hin?"],
				["Allein der Start des Rennens dauert zwölf Minuten.", "c", "Das belegt, warum der Film zu lang wirkt."],
				["Trotzdem lohnt er sich für alle, die gern basteln.", "d", "„Für alle, die …“ nennt ein Publikum."],
			],
			"Inhalt, Urteil, Beispiel, Empfehlung: Damit kann jeder entscheiden, ob er ins Kino geht.",
		),
		mixer(
			"Vom Geschmack zum Urteil",
			"Drei Kinder waren im Kino. Such zu jedem Ausruf die begründete Fassung.",
			null,
			[
				[
					"„Voll langweilig!“",
					[
						["Der Film ist wirklich sehr, sehr langweilig.", "Das ist derselbe Ausruf, nur länger."],
						["Zwanzig Minuten lang reparieren die beiden stumm ihr Floß.", "Jetzt weiß man, woran es liegt.", true],
						["Im Kino war es warm.", "Das sagt etwas über den Saal, nicht über den Film."],
					],
				],
				[
					"„Die Musik war super!“",
					[
						["Die Trommeln werden schneller, je näher das Ziel kommt.", "Du nennst ein Mittel und eine Stelle.", true],
						["Alle fanden die Musik super.", "Hast du alle gefragt? Und warum fanden sie das?"],
						["Es gab Musik von Anfang bis Ende.", "Das beschreibt nur, dass Musik da war."],
					],
				],
				[
					"„Das kapiert doch keiner!“",
					[
						["Die Zuschauer sind selber schuld.", "Das greift Leute an und bewertet nicht den Film."],
						["Man müsste ihn zweimal ansehen.", "Warum? Der Grund fehlt noch."],
						["Wer Teil 1 nicht kennt, weiß nicht, wer Kapitän Rost ist.", "So prüft man die Verständlichkeit.", true],
					],
				],
			],
			"Drei Ausrufe, drei Belege: Darüber kann man reden.",
		),
		talk(
			"Tom und der Videostar",
			"Du bist Mira. Tom schwärmt von Turbo-Theo, der im Internet gefährliche Sprünge zeigt. Bring ihn zum Nachdenken.",
			"tom",
			"mira",
			[
				[
					"Theo ist vom Garagendach gesprungen und einfach weitergelaufen!",
					[
						["Theo ist blöd.", "Dann verteidigt Tom ihn nur."],
						["Was zeigt das Video wohl nicht?", "Du fragst nach dem, was fehlt.", true],
						["Cool, das machen wir auch!", "Im Alltag kann das im Krankenhaus enden."],
					],
				],
				[
					"Na ja, da ist ein Schnitt drin. Vielleicht lag unten eine Matte.",
					[
						["Dann ist alles an Theo gelogen.", "Das weißt du nicht. Bleib bei dieser einen Szene."],
						["Matten sind langweilig.", "Genau die Matte schützt ihn vielleicht."],
						["Und wer ohne Matte springt, sieht im Video nichts davon.", "Du nennst die Folge, die im Video fehlt.", true],
					],
				],
				[
					"Trotzdem ist er mein Vorbild. Darf ich ihn jetzt nicht mehr mögen?",
					[
						["Doch. Sein Mut gefällt mir auch, der Sprung nicht.", "Mögen und prüfen geht zusammen.", true],
						["Nein, das ist verboten.", "Niemand muss eine Figur ganz ablehnen."],
						["Mach einfach alles nach, was er tut.", "Ein Vorbild ist keine Anleitung."],
					],
				],
			],
			"Stimmt. Ich schaue seine Videos, aber aufs Dach steige ich nicht.",
			"Tom mag Theo noch immer. Nur glaubt er nicht mehr alles.",
		),
	],
	tips: [
		"Such den Satz mit einem Urteil und einer Einschränkung.",
		"Wer im Dunkeln stand, sah man erst auf den zweiten Blick. Was könnte noch fehlen?",
		"Eine gute Empfehlung passt nicht für jeden. Wo steht, für wen?",
	],
	slips: [
		"Das ist Begeisterung ohne Grund. Was genau war gut?",
		"Mögen und nachmachen sind zweierlei. Und wo steht hier eine Bewertung?",
	],
	jobs: ["Schreib eine kurze Rezension der Gartenszene.", "Erfinde einen Schluss, in dem alle vorkommen."],
	starts: ["Die Szene erzählt …", "Gut gelungen ist …, denn …", "Ich empfehle sie …"],
	own: choice(
		"measure",
		"„Die Sätze sind kurz, und jedes Fachwort wird erklärt.“\nWonach wurde das Sachbuch hier beurteilt?",
		"nach der Verständlichkeit",
		["nach der Spannung", "nach dem Preis"],
		"Kurze Sätze und erklärte Fachwörter helfen beim Verstehen. Ob das Buch spannend ist oder was es kostet, steht nicht da.",
		"Was wird leichter, wenn Wörter erklärt werden?",
	),
	bonus: [
		choice(
			"missing",
			"In einer Serie lernt Kai nie und schreibt trotzdem nur Einsen. Alle bewundern ihn dafür.\nWelche Frage prüft dieses Vorbild am besten?",
			"Was müsste jemand im echten Leben für solche Noten tun?",
			[
				"Welche Noten hatte der Schauspieler früher in der Schule?",
				"Wie viele Folgen der Serie gibt es schon?",
				"Warum heißt die Figur ausgerechnet Kai?",
			],
			"Die Serie blendet die Arbeit hinter dem Erfolg aus. Wer nach dem Alltag fragt, merkt das. Der Schauspieler ist nicht die Figur, und Name oder Folgenzahl prüfen kein Verhalten.",
			"Welche Frage hat mit dem zu tun, was die Serie weglässt?",
		),
		tap(
			"groundless",
			"In dieser Rezension fehlen Begründungen.\nWelche zwei Sätze bewerten, ohne ein Beispiel zu nennen?",
			[
				"Der Film dauert 80 Minuten.",
				"Die Musik ist der Hammer.",
				"Weil alle zugleich reden, versteht man den Plan erst spät.",
				"Die Schauspieler sind ganz okay.",
				"Er läuft seit Donnerstag.",
			],
			[1, 3],
			"„Der Hammer“ und „ganz okay“ sind Urteile ohne Beispiel. Dauer und Starttag bewerten nichts. Der Satz mit „weil“ nennt schon seinen Grund.",
			"Streiche erst alle Sätze, die gar nicht bewerten.",
		),
	],
};

export const LESEN: StudioLesson[] = [
	lesestrategien,
	kernaussagen,
	sagen,
	schwank,
	figuren,
	perspektive,
	gedicht,
	leserolle,
	sachtexte,
	diskontinuierlich,
	recherche,
	medienfunktionen,
	medienkritik,
];
