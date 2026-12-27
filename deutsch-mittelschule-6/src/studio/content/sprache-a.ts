// Wortwerkstatt, erste Hälfte: Sprachgebrauch und Rechtschreiben.
import {
	castleLock,
	errorCards,
	lampGift,
	lidLied,
	shipDock,
	stoneHeart,
	twoCarts,
	wanderingTag,
	waterTank,
	wheelFamily,
	whoIsRight,
} from "../scenes/wortwerkstatt";
import type { StudioLesson } from "../types";
import { c, choice, mark, mixer, place, shunt, tap, write } from "./make";

/* ---------- Worte für die richtige Situation ---------- */
const sprachwahl: StudioLesson = {
	id: "d6-sprachwahl",
	picture: stoneHeart,
	explore: {
		kind: "choose",
		options: [
			{ text: "Wort für Wort nehmen", say: "Autsch! So wörtlich hat Jo das sicher nicht gemeint." },
			{ text: "Als Redensart verstehen", say: "Mina kennt die Redensart: Jo ist sehr erleichtert." },
			{ text: "Sachlich in die E-Mail schreiben", say: "An die Büchereileitung geht nur die Nachricht. Der Stein bleibt draußen." },
		],
	},
	finalLook: "2",
	again: "Das Gespräch nach der Probe noch einmal lesen",
	headline: "Stein fällt, niemand verletzt",
	hook: "Jo sagt: „Mir fällt ein Stein vom Herzen!“ Was passiert da? Probiere drei Lesarten.",
	found:
		"Redensarten malen ein Bild und meinen ein Gefühl. Freunde verstehen das. In einer sachlichen Mail sagst du es direkt.",
	pieces: [
		{
			kind: "text",
			title: "Redensart oder Sprichwort?",
			text: "Eine Redensart baust du in deinen Satz ein. Ein Sprichwort ist schon ein ganzer Satz mit einem Rat.",
			chips: [
				[c("place", "ein Stein vom Herzen fallen", "Redensart")],
				[c("time", "Übung macht den Meister.", "Sprichwort")],
			],
		},
		{
			kind: "text",
			title: "Ein Sprichwort ist kein Gesetz",
			text: "„Übung macht den Meister“ macht Mut. Es verspricht nicht, dass alles sofort klappt. Hilfe ist trotzdem erlaubt.",
			chips: [
				[c("fact", "Üben hilft meistens.", "gemeint")],
				[c("guess", "Wer übt, kann es sofort.", "zu viel")],
			],
		},
		{
			kind: "text",
			title: "Zu wem sprichst du?",
			text: "Mit Jo darfst du Bilder, Umgangssprache und halbe Sätze benutzen. Frau Kaya bekommt in der E-Mail ganze Sätze und vor allem die Information.",
			look: "3",
		},
	],
	rounds: [
		place(
			"rows",
			"Was ist wirklich gemeint?",
			"Lege zu jeder Redensart die Bedeutung.",
			[
				["ears", "Tom ist ganz Ohr.", "subject"],
				["cat", "Lea lässt die Katze aus dem Sack.", "dative"],
				["thread", "Sam verliert den Faden.", "time"],
				["thumbs", "Ich drücke dir die Daumen.", "accusative"],
			],
			[
				["Tom hört aufmerksam zu.", "ears", "Was machst du mit den Ohren?"],
				["Lea verrät ein Geheimnis.", "cat", "Etwas war versteckt und kommt nun heraus."],
				["Sam weiß nicht mehr weiter.", "thread", "Stell dir vor, der Faden einer Geschichte reißt."],
				["Ich wünsche dir Glück.", "thumbs", "Das sagst du vor einer Prüfung."],
			],
			"Vier Bilder, vier Bedeutungen. Und keine Katze kam zu Schaden.",
		),
		place(
			"boxes",
			"Redensart oder Sprichwort?",
			"Sortiere. Tipp: Ein Sprichwort ist ein fertiger Satz mit einer Erfahrung.",
			[
				["idiom", "Redensart", "place"],
				["proverb", "Sprichwort", "time"],
			],
			[
				["auf Wolke sieben schweben", "idiom", "Hier fehlt noch, wer schwebt."],
				["einen Vogel haben", "idiom", "Das musst du erst in einen Satz einbauen."],
				["ins Fettnäpfchen treten", "idiom", "Wer tritt? Das ist noch kein Satz."],
				["Wer zuletzt lacht, lacht am besten.", "proverb", "Ein ganzer Satz mit einer Erfahrung."],
				["Viele Köche verderben den Brei.", "proverb", "Das gilt nicht nur in der Küche. Es ist ein Rat."],
				["Morgenstund hat Gold im Mund.", "proverb", "Ein fertiger Satz, der sich sogar reimt."],
			],
			"Bausteine links, fertige Sätze rechts.",
		),
		mixer(
			"Zwei Nachrichten, ein Koffer",
			"Schreibe an Jo und an Frau Kaya. Triff beide Male den Ton.",
			["0", "2", "2", "3"],
			[
				[
					"An Jo:",
					[
						["Mir fällt ein Stein vom Herzen, der Koffer ist da!", "Herzlich und unter Freunden genau richtig.", true],
						["Hiermit teile ich dir den Fund des Koffers mit.", "Jo würde denken, du bist krank."],
					],
				],
				[
					"An Frau Kaya:",
					[
						["Hi, der Koffer ist wieder am Start!", "Zu locker für die Büchereileitung."],
						["Guten Tag, Frau Kaya, der Koffer wurde gefunden.", "Höflich und sachlich.", true],
					],
				],
				[
					"Und weiter:",
					[
						["Wir können ihn am Mittwoch abholen.", "Eine klare Information.", true],
						["Sie glauben ja nicht, was los war!", "Und wann holt ihr ihn ab?"],
					],
				],
			],
			"Zweimal dieselbe Neuigkeit, jedes Mal in der passenden Sprache.",
		),
	],
	tips: [
		"Wie fühlst du dich, wenn etwas Verlorenes wieder auftaucht?",
		"Was hat Nina die ganze Zeit getan?",
		"Mina hat gestockt, und die Freundin will ihr Mut machen.",
	],
	slips: [
		"Der Stein ist nur ein Bild. Getragen hat ihn niemand.",
		"Wer wütend ist, dem fällt kein Stein vom Herzen.",
	],
	jobs: [
		"Erkläre beide Wendungen und nenne eine passende Situation.",
		"Schreibe den Kofferfund einmal persönlich und einmal sachlich.",
	],
	starts: ["Die Redensart bedeutet …", "Das Sprichwort rät …", "Man kann sie benutzen, wenn …"],
	own: choice(
		"nose",
		"Tom sagt nach der vierten Absage: „Ich habe die Nase voll.“ Was meint er?",
		"Er hat genug davon.",
		["Er hat Schnupfen.", "Er ist sehr stolz auf sich."],
		"Nach vier Absagen ist Tom genervt. Von einer Erkältung steht nichts da, und Stolz passt nicht zu einer Absage.",
		"Was ist kurz vorher viermal passiert?",
	),
	bonus: [
		choice(
			"limit",
			"Mia übt seit zwei Wochen Geige und trifft den Ton noch nicht. Ein Freund sagt: „Übung macht den Meister. Also übst du wohl nicht.“\nWas ist an dem Schluss falsch?",
			"Das Sprichwort sagt nicht, wie schnell es geht.",
			["Das Sprichwort gilt nur für Handwerker mit Meisterprüfung.", "Geige kann man nicht üben."],
			"Das Sprichwort macht Mut zum Dranbleiben. Dass man nach zwei Wochen fertig ist, behauptet es nicht. Es gilt auch nicht nur im Handwerk.",
			"Lies das Sprichwort noch einmal. Steht da etwas von zwei Wochen?",
		),
		tap(
			"tone",
			"Diese E-Mail geht an den Hausmeister. Welche zwei Stellen passen nicht zum Ton?",
			[
				"Guten Tag, Herr Lang,",
				"in Zimmer 12 tropft der Wasserhahn.",
				"Echt voll nervig, ey!",
				"Können Sie ihn bitte reparieren?",
				"Tschüssikowski",
			],
			[2, 4],
			"„Echt voll nervig, ey“ und „Tschüssikowski“ sagst du unter Freunden. Anrede, Problem und Bitte passen zu einer höflichen Mail.",
			"Welche Stellen würdest du nur einem Freund schreiben?",
		),
	],
};

/* ---------- Mit Adjektiven vergleichen ---------- */
const adjektive: StudioLesson = {
	id: "d6-adjektive",
	picture: twoCarts,
	explore: {
		kind: "finds",
		spots: [
			{ id: "h", x: 410, y: 210, r: 40, w: 112, label: "Oberkante des blauen Wagens", ask: "Höhe:", answer: "Der blaue ist höher als der rote." },
			{ id: "l", x: 280, y: 366, r: 32, w: 250, label: "Räder beider Wagen", ask: "Länge:", answer: "Der blaue ist so lang wie der rote." },
			{ id: "f", x: 676, y: 318, r: 52, w: 96, label: "Leeres Regalfach", ask: "Passt ins Fach:", answer: "nur der kleinere rote Wagen" },
		],
	},
	finalLook: "h l",
	again: "Die Werkstattnotiz noch einmal lesen",
	headline: "Größer heißt noch lange nicht besser",
	hook: "Zwei Wagen, ein Regalfach. Vergleiche Höhe und Länge. Welcher passt ins Fach?",
	found:
		"Der blaue Wagen ist höher. Fürs Fach war trotzdem der rote richtig. Ein Vergleich gilt immer nur für ein Merkmal.",
	pieces: [
		{
			kind: "text",
			title: "„als“ oder „wie“?",
			text: "Bei einem Unterschied steht „als“. Sind zwei gleich, steht „so … wie“. Mehr musst du dir nicht merken.",
			chips: [
				[c("start", "höher"), c("verb", "als"), c("plain", "Unterschied")],
				[c("start", "so lang"), c("verb", "wie"), c("plain", "gleich")],
			],
		},
		{
			kind: "text",
			title: "Das Adjektiv geht mit",
			text: "„Mit“ verlangt den Dativ, „für“ den Akkusativ. Begleiter und Adjektive ändern dann gemeinsam ihre Endung.",
			chips: [
				[c("plain", "mit"), c("dative", "dem kleinen roten Wagen", "Wem?")],
				[c("plain", "für"), c("accusative", "den kleinen roten Wagen", "Wen?")],
			],
		},
		{
			kind: "text",
			title: "Besser? Wofür denn?",
			text: "„Höher“ kann man messen. „Besser“ hängt davon ab, was du vorhast. Sag deshalb immer dazu, wofür.",
			look: "f",
		},
	],
	rounds: [
		place(
			"line",
			"Mit oder für?",
			"Setze die passende Wortgruppe in den Satz ein.",
			[
				["with", "Jo fährt mit ", "dative"],
				["for", " zur Aula. Mina malt ein Schild für ", "accusative"],
				["subject", ". Dort steht schon ", "subject"],
			],
			[
				["dem blauen Wagen", "with", "„Mit“ verlangt den Dativ: mit wem oder was?"],
				["den blauen Wagen", "for", "„Für“ verlangt den Akkusativ: für wen oder was?"],
				["der blaue Wagen", "subject", "Wer oder was steht dort? Das ist der Nominativ."],
			],
			"Ein Wagen, drei Fälle, drei Endungen.",
			{ tail: "." },
		),
		mark(
			"notes",
			"Vergleichs-Unfälle",
			"Auf drei Zetteln stimmt der Vergleich nicht. Finde sie.",
			[
				["Der blaue Wagen ist höher als der rote.", "50 cm sind mehr als 40 cm, und „als“ stimmt auch."],
				["Mein Rad ist schneller wie deins.", "Genau: Bei einem Unterschied steht „als“.", true],
				["Beide Wagen sind gleich lang.", "Beide sind 60 cm lang. Das stimmt."],
				["Die Tasche ist so schwer als ein Stein.", "Genau: Bei „so“ steht „wie“.", true],
				["Heute ist es am kältesten.", "Eine richtige Höchststufe."],
				["Das ist der einzigste Stift.", "Genau: Mehr als einzig geht nicht. Es heißt „der einzige“.", true],
			],
			"Drei Unfälle repariert.",
		),
		mixer(
			"Empfehlung für die Werkstatt",
			"Hilf Mina, die Wagen sachlich zu vergleichen.",
			["0", "h", "h l", "h l f"],
			[
				[
					"Der blaue Wagen ist",
					[
						["höher als der rote.", "Das kann man messen.", true],
						["viel cooler als der rote.", "Cool kann man nicht messen."],
					],
				],
				[
					"Beide sind",
					[
						["länger als der andere.", "Das geht gar nicht. Beide messen 60 cm."],
						["gleich lang.", "Stimmt: 60 cm und 60 cm.", true],
					],
				],
				[
					"Für das niedrige Fach nehmen wir",
					[
						["den kleineren roten Wagen.", "Akkusativ, und er passt hinein.", true],
						["der kleinere rote Wagen.", "Wen oder was nehmen wir? Das verlangt „den“."],
					],
				],
			],
			"Sachlich verglichen, und der Zweck steht dabei.",
		),
	],
	tips: [
		"Setze ein anderes Wort ein: mit dem Hund, mit den Hund, mit der Hund?",
		"Lies die Zahlen genau: Welche ist bei beiden gleich?",
		"Setz ein einfaches Wort ein: Das Futter ist für … Hund.",
	],
	slips: [
		"Nach „mit“ kommt nie „den“, wenn nur ein Wagen gemeint ist.",
		"So sieht das Subjekt aus. Hier steht aber „mit“ davor.",
	],
	jobs: [
		"Schreibe zwei Vergleiche und einen Satz mit „für“.",
		"Beschreibe beide Wagen und erkläre, wann welcher passt.",
	],
	starts: ["Der blaue Wagen ist … als …", "Er ist so … wie …", "Die Karte ist für …"],
	own: write(
		"comparative",
		"Lina ist 1 m 50 groß, Emil 1 m 55. Ergänze: „Emil ist … … Lina.“ Schreib nur die zwei fehlenden Wörter.",
		["größer als", "Emil ist größer als Lina.", "Emil ist größer als Lina"],
		"Es gibt einen Unterschied, also Komparativ mit „als“. Aus „groß“ wird „größer“ mit ö.",
		"Unterschied oder gleich? Danach richtet sich das zweite Wort.",
	),
	bonus: [
		tap(
			"allowed",
			"Messwerte: Rucksack A wiegt 1 kg und fasst 20 Liter. Rucksack B wiegt 2 kg und fasst 30 Liter.\nWelche zwei Sätze sind durch die Werte gedeckt?",
			[
				"B ist schwerer als A.",
				"B ist besser als A.",
				"A fasst weniger als B.",
				"A geht schneller kaputt.",
			],
			[0, 2],
			"Gewicht und Volumen stehen da. „Besser“ hängt vom Zweck ab, und wie lange A hält, wurde nicht gemessen.",
			"Zeig bei jedem Satz auf die zwei Zahlen, die ihn beweisen.",
		),
		write(
			"ending",
			"Ergänze die Endungen: „Wir fahren mit ein___ schnell___ Zug.“\nSchreib die Wortgruppe ab „mit“ vollständig auf.",
			["mit einem schnellen Zug", "mit einem schnellen Zug.", "Wir fahren mit einem schnellen Zug."],
			"„Mit“ verlangt den Dativ. Es heißt „der Zug“, also „mit einem schnellen Zug“.",
			"Mit wem? Setze zum Vergleich „mit einem Freund“ ein.",
		),
	],
};

/* ---------- Wörter ableiten und zusammensetzen ---------- */
const wortbildung: StudioLesson = {
	id: "d6-wortbildung",
	picture: waterTank,
	explore: {
		kind: "beats",
		calls: ["„Wasser“ davorsetzen", "„Regen“ davorsetzen", "Deckel drauf"],
		captions: [
			"Ein Speicher. Aber wofür? Korn, Strom, Bilder?",
			"Ein Wasserspeicher: Jetzt weißt du, was drin ist.",
			"Ein Regenwasserspeicher: Nun weißt du auch, woher das Wasser kommt.",
			"Man deckt ihn ab, also hat er eine Abdeckung. Aus dem Verb wird ein Nomen.",
		],
	},
	finalLook: "3",
	again: "Den Werkstatttext noch einmal lesen",
	headline: "Neunzehn Buchstaben, kein Problem",
	hook: "Das Wort „Regenwasserspeicher“ sieht schwierig aus. Bau es dir Stück für Stück zusammen.",
	found:
		"Das Wort wurde länger, aber es blieb immer ein Speicher. Lies lange Wörter deshalb von hinten.",
	pieces: [
		{
			kind: "text",
			title: "Hinten sitzt der Chef",
			text: "Das letzte Wort heißt Grundwort. Es sagt, was es ist, und bestimmt den Artikel. Alles davor macht es genauer.",
			chips: [
				[c("plain", "Regen"), c("plain", "wasser"), c("subject", "speicher", "Grundwort")],
				[c("subject", "der Speicher"), c("end", "der Regenwasserspeicher")],
			],
		},
		{
			kind: "text",
			title: "Ableiten: ein Stück anbauen",
			text: "Beim Ableiten kommt ein Baustein dazu, der allein kein Wort ist: „un-“, „ver-“, „-ung“, „-lich“.",
			chips: [
				[c("start", "abdecken"), c("verb", "-ung"), c("end", "die Abdeckung")],
				[c("verb", "un-"), c("start", "brauchbar"), c("end", "unbrauchbar")],
			],
		},
		{
			kind: "text",
			title: "Neue Wörter erfinden",
			text: "„Lesefunkenkiste“ steht in keinem Wörterbuch. Erfinden darfst du es trotzdem, wenn du erklärst, was gemeint ist.",
			leads: true,
			chips: [
				[c("plain", "Lese"), c("plain", "funken"), c("subject", "kiste")],
				[c("fact", "eine Kiste, die Lust auf Bücher macht", "Erklärung")],
			],
		},
	],
	rounds: [
		place(
			"boxes",
			"Zusammengesetzt oder abgeleitet?",
			"Zwei ganze Wörter oder ein Wort mit Baustein?",
			[
				["compound", "zusammengesetzt", "subject"],
				["derived", "abgeleitet", "verb"],
			],
			[
				["Bücherkiste", "compound", "Bücher und Kiste gibt es beide als Wort."],
				["eiskalt", "compound", "Eis und kalt gibt es beide als Wort."],
				["Dachrinne", "compound", "Dach und Rinne gibt es beide als Wort."],
				["Sammlung", "derived", "„-ung“ allein ist kein Wort."],
				["freundlich", "derived", "„-lich“ allein ist kein Wort."],
				["verkaufen", "derived", "„ver-“ allein ist kein Wort."],
			],
			"Der Trick: Steht jedes Teil auch allein im Wörterbuch?",
		),
		place(
			"rows",
			"Was ist es wirklich?",
			"Lies von hinten. Lege die passende Erklärung dazu.",
			[
				["shoehouse", "das Schuhhaus", "place"],
				["houseshoe", "der Hausschuh", "subject"],
				["cardgame", "das Kartenspiel", "time"],
				["gamecard", "die Spielkarte", "accusative"],
			],
			[
				["ein Laden für Schuhe", "shoehouse", "Hinten steht „Haus“."],
				["ein Schuh für daheim", "houseshoe", "Hinten steht „Schuh“."],
				["ein Spiel mit Karten", "cardgame", "Hinten steht „Spiel“."],
				["eine Karte zum Spielen", "gamecard", "Hinten steht „Karte“."],
			],
			"Gleiche Teile, andere Reihenfolge, neues Ding.",
		),
		mixer(
			"Tag des offenen Wortes",
			"Erkläre einem Gast die drei Wörter so, dass er sie versteht.",
			["0", "1", "2", "3"],
			[
				[
					"Der Regenwasserspeicher ist",
					[
						["ein Regen, der gespeichert spricht.", "Lies von hinten: Was für ein Ding ist es?"],
						["ein Speicher für Wasser vom Dach.", "Grundwort zuerst, dann die Erklärung.", true],
					],
				],
				[
					"Die Abdeckung kommt von",
					[
						["abdecken.", "Aus dem Verb wird mit „-ung“ ein Nomen.", true],
						["Decke und Dung.", "„Dung“ ist etwas ganz anderes. Zerlege: Abdeck-ung."],
					],
				],
				[
					"Die Lesefunkenkiste ist",
					[
						["ein Fachbegriff aus der Physik.", "Das Wort ist erfunden."],
						["unser erfundener Name für eine Kiste mit Buchtipps.", "Erfunden und erklärt.", true],
					],
				],
			],
			"Drei lange Wörter, drei kurze Erklärungen.",
		),
	],
	tips: [
		"Decke den vorderen Teil zu. Was bleibt übrig?",
		"Ist es ein Wasser oder eine Flasche? Dieses Wort steht hinten.",
		"Steht dieses Wort in einem Wörterbuch? Woher sollen Gäste es kennen?",
	],
	slips: [
		"Regen steht vorne. Er macht den Speicher nur genauer.",
		"Wasser steht in der Mitte. Der Chef sitzt hinten.",
	],
	jobs: [
		"Erkläre beide Wörter aus dem Text und nenne eine Ableitung.",
		"Erfinde einen Namen für eine Bücherkiste und erkläre ihn.",
	],
	starts: ["Das Grundwort ist …", "Abdeckung kommt von …", "Ich nenne die Kiste …, weil …"],
	own: write(
		"umbrella",
		"Wie nennt man einen Schirm, der gegen die Sonne schützt? Schreib ein zusammengesetztes Nomen.",
		["Sonnenschirm", "der Sonnenschirm", "ein Sonnenschirm"],
		"Grundwort ist „Schirm“, davor kommt „Sonne“. Dazwischen steht ein n, damit man es gut sprechen kann.",
		"Das Grundwort steht hinten. Dazwischen brauchst du noch ein n.",
	),
	bonus: [
		choice(
			"captain",
			"Ein Fachtext spricht von einer „Hochwasserschutzmauer“.\nWas ist das?",
			"eine Mauer, die vor Hochwasser schützt",
			["Hochwasser, das eine Mauer schützt", "ein hoher Schutz aus Wasser"],
			"Hinten steht „Mauer“, also ist es eine Mauer. „Schutz“ sagt, wozu sie da ist, und „Hochwasser“ sagt, wovor.",
			"Beginne beim letzten Teil und lies nach vorne.",
		),
		write(
			"freedom",
			"Bilde aus dem Adjektiv „krank“ ein Nomen mit Nachsilbe. Schreib es mit Artikel.",
			["die Krankheit"],
			"„Krank“ und „-heit“ ergeben „die Krankheit“. Nomen mit „-heit“ sind immer weiblich und groß.",
			"Zur Auswahl stehen „-heit“, „-keit“ und „-ung“. Sprich alle drei aus.",
		),
	],
};

/* ---------- Satzglieder finden und verschieben ---------- */
const satzglieder: StudioLesson = {
	id: "d6-satzglieder",
	picture: lampGift,
	explore: {
		kind: "words",
		slots: [
			["Am Mittag", "Am frühen Abend"],
			"gibt Kira ihrem Bruder",
			["im Keller", "im Garten"],
			["hastig", "vorsichtig"],
			"die neue Lampe.",
		],
		goal: "a1 b1 c1",
		say: "Wann, wo und wie: Drei Angaben haben die ganze Szene verändert.",
		also: {
			"a0 b0 c0": "Mittags im Keller fliegt die Lampe durch die Luft. Oje!",
			"a1 b1 c0": "Der Garten ist schön. Aber hastig? Halt die Lampe fest!",
			"a1 b0 c1": "Vorsichtig, und trotzdem im Keller. Draußen ist es schöner.",
			"a0 b1 c1": "Eine Lampe in der Mittagssonne? Am Abend leuchtet sie besser.",
		},
	},
	finalLook: "a1 b1 c1",
	again: "Die Sätze über Kira und die Lampe noch einmal lesen",
	headline: "Kira rettet die Lampe",
	hook: "Vorsicht, die Lampe! Tausche Zeit, Ort und Art, bis es ein schöner Gartenabend wird.",
	found:
		"Kira, der Bruder und die Lampe blieben gleich. Wann, wo und wie sind eigene Satzglieder, die du austauschen kannst.",
	pieces: [
		{
			kind: "text",
			title: "Drei Fragen, drei Angaben",
			text: "Wann? Das ist eine Angabe der Zeit. Wo? Das ist eine Angabe des Ortes. Wie? Das ist die Art und Weise.",
			chips: [
				[c("time", "am frühen Abend", "temporal"), c("place", "im Garten", "lokal")],
				[c("middle", "vorsichtig", "modal")],
			],
		},
		{
			kind: "text",
			title: "Dativ allein reicht nicht",
			text: "„Mit einer Schere“ steht im Dativ. Trotzdem ist es kein Dativobjekt. Es sagt, womit Kira schneidet.",
			chips: [
				[c("dative", "Kira hilft ihrem Bruder.", "Wem? Objekt")],
				[c("middle", "Kira schneidet mit einer Schere.", "Womit? Angabe")],
			],
		},
		{
			kind: "text",
			title: "Drei Proben",
			text: "Umstellen: Was zusammen wandert, ist ein Satzglied. Ersetzen: „ihrem Bruder“ wird „ihm“. Weglassen: Angaben sind oft entbehrlich.",
			chips: [
				[c("place", "Im Garten"), c("verb", "gibt"), c("subject", "Kira"), c("dative", "ihm"), c("accusative", "die Lampe.")],
			],
		},
	],
	rounds: [
		shunt(
			"Kiras Satz wird umgebaut",
			"Stelle den Satz um. Drei verschiedene Satzglieder sollen einmal vorne stehen.",
			[
				["kira", "subject", "Kira"],
				["gives", "verb", "schneidet"],
				["when", "time", "danach", "Danach"],
				["what", "accusative", "das Band", "Das Band"],
				["how", "middle", "mit einer Schere", "Mit einer Schere"],
			],
			["kira", "gives", "when", "what", "how"],
			3,
			"Viermal ein anderer Anfang, und das Verb blieb immer auf Platz zwei.",
		),
		place(
			"boxes",
			"Welche Frage passt?",
			"Aus welchen Fragen ergeben sich diese Satzglieder?",
			[
				["when", "Wann?", "time"],
				["where", "Wo?", "place"],
				["how", "Wie? Womit?", "middle"],
				["whom", "Wem?", "dative"],
			],
			[
				["nach dem Unterricht", "when", "Das nennt eine Zeit."],
				["hinter der Turnhalle", "where", "Das nennt einen Ort."],
				["ganz leise", "how", "So wird etwas getan."],
				["mit einem Pinsel", "how", "Das ist ein Werkzeug: womit?"],
				["der neuen Schülerin", "whom", "Setze ein: Ich helfe …"],
				["meinem Opa", "whom", "Setze ein: Ich danke …"],
			],
			"Der Pinsel ist kein Empfänger, sondern ein Werkzeug. Gut aufgepasst!",
		),
		mark(
			"notes",
			"Echte Dativobjekte",
			"In drei Sätzen steht ein Dativobjekt. Tippe sie an.",
			[
				["Lea dankt dem Fahrer.", "Ja: Wem dankt Lea? Dem Fahrer.", true],
				["Tom malt mit dem Bleistift.", "Womit malt Tom? Das ist ein Mittel, kein Empfänger."],
				["Der Schal gehört der Trainerin.", "Ja: Wem gehört der Schal? Der Trainerin.", true],
				["Wir warten auf dem Bahnhof.", "Wo warten wir? Das ist ein Ort."],
				["Opa schickt den Kindern eine Karte.", "Ja: Wem schickt Opa eine Karte? Den Kindern.", true],
				["Mia kommt mit dem Bus.", "Womit kommt Mia? Der Bus ist ein Mittel."],
			],
			"„Wem?“ ohne Präposition davor: Das ist die sichere Spur.",
		),
	],
	tips: [
		"Frag mit jedem Fragewort: Kira gibt … wann? wem? wie?",
		"Lies den Satz dreimal und lass jedes Mal etwas anderes aus.",
		"Bekommt die Schere etwas geschenkt?",
	],
	slips: [
		"Eine Zeit wäre „am Abend“. „Vorsichtig“ kann man nicht auf der Uhr ablesen.",
		"Empfänger ist der Bruder. „Vorsichtig“ ist keine Person.",
	],
	jobs: [
		"Bestimme vier Satzglieder und stelle den Satz um.",
		"Vergleiche Dativobjekt und Angabe mit Proben.",
	],
	starts: ["Wann? …", "Wem? …", "Im Garten …"],
	own: tap(
		"local",
		"Tippe die Angabe des Ortes an.",
		["Am Montag", "übt", "die Band", "im Musikraum", "ein neues Stück."],
		[3],
		"Wo übt die Band? Im Musikraum. „Am Montag“ beantwortet die Frage „Wann?“.",
		"Frag: Wo übt die Band?",
	),
	bonus: [
		choice(
			"object",
			"Satz 1: „Der Hund folgt dem Kind.“\nSatz 2: „Der Hund schläft neben dem Kind.“\nIn welchem Satz ist „dem Kind“ allein ein Satzglied?",
			"nur in Satz 1",
			["nur in Satz 2", "in beiden Sätzen"],
			"In Satz 1 fragst du: Wem folgt der Hund? In Satz 2 gehört „neben“ dazu: „neben dem Kind“ antwortet auf die Frage „Wo?“ und bleibt beim Umstellen zusammen.",
			"Stelle beide Sätze um. Welche Wörter müssen mitwandern?",
		),
		write(
			"replace",
			"„Vorsichtig gibt Kira ihrem Bruder die neue Lampe.“\nErsetze „Kira“ und „ihrem Bruder“ durch Fürwörter. Schreib den ganzen Satz.",
			["Vorsichtig gibt sie ihm die neue Lampe.", "Vorsichtig gibt sie ihm die neue Lampe"],
			"„Kira“ ist das Subjekt und wird zu „sie“. „Ihrem Bruder“ ist das Dativobjekt und wird zu „ihm“.",
			"Wer gibt? Wem? Setze für beide ein kurzes Wort ein.",
		),
	],
};

/* ---------- Lange Vokale richtig schreiben ---------- */
const dehnung: StudioLesson = {
	id: "d6-dehnung",
	picture: lidLied,
	explore: {
		kind: "choose",
		options: [
			{ text: "Das müde Lid senkte sich.", say: "Das Augenlid klappt zu. So macht der Satz Sinn." },
			{ text: "Das müde Lied senkte sich.", say: "Ein Gesang, der einschläft? Klingt gleich, bedeutet Unsinn." },
		],
	},
	finalLook: "1",
	again: "Den Vorlesetext mit den Lücken noch einmal lesen",
	headline: "Müdes Lied schläft ein",
	hook: "Hör genau hin: „Das müde …“ Zwei Wörter klingen gleich. Probiere beide im Satz.",
	found:
		"Dein Ohr hört keinen Unterschied. Erst der Satz verrät, ob das Auge oder die Musik gemeint ist.",
	pieces: [
		{
			kind: "text",
			title: "Ein Klang, viele Schreibungen",
			text: "Einen langen Vokal kann man auf vier Arten schreiben. Welche stimmt, musst du dir beim Wort merken.",
			chips: [
				[c("genitive", "Tal, Igel", "ohne Zeichen"), c("genitive", "Brief, Lied", "ie")],
				[c("genitive", "Zahn, Uhr", "mit h"), c("genitive", "Boot, Saal", "doppelt")],
			],
		},
		{
			kind: "text",
			title: "Der Satz entscheidet",
			text: "Bei Zwillingen wie „Lid“ und „Lied“ frag nach der Bedeutung: Geht es ums Auge oder ums Singen?",
			chips: [
				[c("subject", "das Lid", "am Auge"), c("time", "das Lied", "zum Singen")],
			],
		},
		{
			kind: "text",
			title: "Die Familie hält zusammen",
			text: "Kennst du ein Wort, kennst du auch die Verwandten: „fahren“, „Fahrt“, „Fähre“, „Fahrrad“. Das h bleibt überall.",
			chips: [
				[c("start", "fahren"), c("middle", "Fahrt"), c("end", "Fahrrad")],
			],
		},
	],
	rounds: [
		place(
			"line",
			"Der Vorlesetext",
			"Setze die Wörter in die Lücken ein.",
			[
				["eye", "Sam senkte das müde ", "genitive"],
				["song", ". Die Gruppe sang ein ", "genitive"],
				["boat", ". Im Gras lag ein kleines ", "genitive"],
				["animal", ". Dahinter raschelte ein ", "genitive"],
			],
			[
				["Lid", "eye", "Gemeint ist der Teil am Auge."],
				["Lied", "song", "Das kann man singen."],
				["Boot", "boat", "Es ist aus Holz und schwimmt."],
				["Igel", "animal", "Dieses Tier hat Stacheln."],
			],
			"Vier lange Vokale, vier verschiedene Schreibungen.",
			{ tail: "." },
		),
		place(
			"rows",
			"Zwillinge auseinanderhalten",
			"Sie klingen gleich. Lege die richtige Bedeutung dazu.",
			[
				["whale", "der Wal", "subject"],
				["vote", "die Wahl", "time"],
				["paint", "malen", "verb"],
				["grind", "mahlen", "place"],
			],
			[
				["ein großes Tier im Meer", "whale", "Das Tier kommt ohne h aus."],
				["Man gibt seine Stimme ab.", "vote", "Das Wort gehört zu „wählen“."],
				["ein Bild mit Farben machen", "paint", "Dazu gehört „der Maler“."],
				["Korn zu Mehl machen", "grind", "Dazu gehört „das Mehl“, auch mit h."],
			],
			"Bei „wählen“ und „Mehl“ siehst du, woher das h kommt.",
		),
		mark(
			"text",
			"Vier Fehler im Strandbericht",
			"Markiere die vier Wörter, die falsch geschrieben sind.",
			[
				["Am", "Das ist richtig."],
				["Meehr", "Genau: Es heißt „Meer“. Das doppelte e reicht.", true],
				["schien", "Langes i mit ie, richtig."],
				["die Sonne.", "Das stimmt."],
				["Wier", "Genau: Es heißt „Wir“, ohne e.", true],
				["liefen", "Das kommt von „laufen“ und hat ie. Richtig."],
				["über den Sand", "Auch das stimmt."],
				["und", "Das ist richtig."],
				["namen", "Genau: Es heißt „nahmen“, denn es kommt von „nehmen“.", true],
				["ein Bad.", "Richtig, langes a ohne Zeichen."],
				["Mein Zan", "Genau: Es heißt „Zahn“, mit h.", true],
				["klapperte.", "Das ist richtig."],
			],
			"Der Strandbericht ist sauber. Und jetzt schnell ein Handtuch!",
		),
	],
	tips: [
		"Geht es im Satz um Musik oder um Müdigkeit?",
		"Such das h, das in der ganzen Familie bleibt.",
		"Schreibst du auch „Broot“ und „Toon“?",
	],
	slips: [
		"Das kann man singen. Am Auge hängt es nicht.",
		"Diese Schreibung gibt es gar nicht.",
	],
	jobs: [
		"Fülle die drei Lücken und begründe jede Schreibung.",
		"Schreibe einen Text mit Lid, Lied und Boot.",
	],
	starts: ["Sam senkte …", "Hier ist … gemeint, weil …", "„Boot“ schreibt man …"],
	own: choice(
		"family",
		"Du bist unsicher: „die Ernärung“ oder „die Ernährung“? Welches Wort hilft dir?",
		"nahrhaft",
		["Närrin", "nördlich"],
		"„Nahrhaft“ und „Nahrung“ sind mit „Ernährung“ verwandt, das h bleibt. „Närrin“ und „nördlich“ klingen nur ein bisschen ähnlich.",
		"Bei welchem Wort geht es auch ums Essen?",
	),
	bonus: [
		write(
			"wide",
			"Zwei Wörter klingen gleich: „mehr“ und „Meer“.\nErgänze beide der Reihe nach: „Ich möchte … Zeit am … verbringen.“",
			["mehr Meer", "mehr, Meer", "mehr und Meer", "Ich möchte mehr Zeit am Meer verbringen.", "mehr / Meer"],
			"„Mehr Zeit“ ist eine Menge, mit h und klein. „Am Meer“ ist das Gewässer, mit ee und groß.",
			"Welches Wort meint eine Menge, welches ein Gewässer?",
		),
		choice(
			"rule",
			"Tim behauptet: „Vor l, m, n und r steht nach langem Vokal immer ein h.“\nWelches Wort beweist, dass das nicht stimmt?",
			"Ton",
			["Stuhl", "Lehrer"],
			"„Ton“ hat ein langes o vor n, aber kein h. „Stuhl“ und „Lehrer“ haben ein h und passen zu Tims Behauptung.",
			"Such ein Wort mit langem Vokal vor l, m, n oder r, in dem kein h steht.",
		),
	],
};

/* ---------- Kurze Vokale, Doppelkonsonanten, ck und tz ---------- */
const schaerfung: StudioLesson = {
	id: "d6-schaerfung",
	picture: shipDock,
	explore: {
		kind: "slide",
		from: "getrennt",
		to: "zusammen",
		label: "Die beiden Schiffsteile",
		stops: [
			"Links steht „Schiff“ mit zwei f. Rechts beginnt „Fahrt“ mit einem f.",
			"Gleich legen sie an. Fällt ein f ins Wasser?",
			"Nein! Alle drei bleiben an Bord: Schifffahrt.",
		],
		goal: 2,
	},
	finalLook: "2",
	again: "Die Werkstattnotizen zur Schifffahrt noch einmal lesen",
	headline: "Alle drei f an Bord",
	hook: "Darf ein Wort drei f hintereinander haben? Schieb die beiden Schiffsteile zusammen.",
	found:
		"„Schiff“ bringt ff mit, „Fahrt“ bringt f mit. Beim Zusammensetzen geht kein Buchstabe über Bord.",
	pieces: [
		{
			kind: "text",
			title: "Kurz und nur ein Laut? Verdoppeln!",
			text: "Kommt nach einem kurzen betonten Vokal nur ein Konsonant, wird er verdoppelt. Klatsch mit: „Hü-te“, „Hüt-te“. Aus kk wird ck, aus zz wird tz.",
			chips: [
				[c("dative", "Hü-te", "Silbe offen: lang"), c("genitive", "Hüt-te", "Silbe zu: kurz")],
				[c("genitive", "Kanne", "ein Laut: nn"), c("dative", "Kante", "zwei Laute: n, t")],
				[c("genitive", "Zucker", "ck"), c("genitive", "Mütze", "tz")],
			],
		},
		{
			kind: "text",
			title: "Der Stamm bleibt treu",
			text: "Bei „rennt“ hörst du nach dem e zwei Laute. Trotzdem steht nn, weil das Wort von „rennen“ kommt.",
			chips: [
				[c("start", "rennen"), c("end", "er rennt")],
				[c("start", "kommen"), c("end", "du kommst")],
			],
		},
		{
			kind: "text",
			title: "An der Nahtstelle nachsehen",
			text: "Bei zusammengesetzten Wörtern schreibst du jeden Teil so, wie er allein aussieht. Dann treffen sich manchmal drei gleiche Buchstaben.",
			look: "2",
		},
	],
	rounds: [
		place(
			"boxes",
			"Warum steht da so viel?",
			"Sortiere die Wörter nach ihrem Grund.",
			[
				["short", "kurzer Vokal, ein Laut", "start"],
				["stem", "Wortstamm bleibt", "middle"],
				["seam", "zwei Wörter treffen sich", "end"],
			],
			[
				["Kanne", "short", "Kurzes a, danach hörst du nur n."],
				["Brille", "short", "Kurzes i, danach hörst du nur l."],
				["sie schwimmt", "stem", "Denk an die Grundform."],
				["du kannst", "stem", "Denk an „können“."],
				["Schifffahrt", "seam", "Zerlege das Wort: Schiff und …"],
				["Schritttempo", "seam", "Zerlege das Wort: Schritt und …"],
			],
			"Drei Gründe, und jeder hat seine eigene Probe.",
		),
		place(
			"line",
			"Am Hafen",
			"Setze die fehlenden Buchstaben ein.",
			[
				["pack", "Wir pa", "genitive"],
				["seat", "en die Taschen. Kein Pla", "genitive"],
				["run", " ist mehr frei. Tom re", "verb"],
				["wind", "t los. Der Wi", "dative"],
			],
			[
				["ck", "pack", "Kurzes a und ein k-Laut: Statt „kk“ steht …"],
				["tz", "seat", "Kurzes a und ein z-Laut: Statt „zz“ steht …"],
				["nn", "run", "Denk an die Grundform „rennen“."],
				["nd", "wind", "Hier folgen zwei verschiedene Laute."],
			],
			"Alles gepackt, alles richtig. Leinen los!",
			{ tail: " bläst kräftig." },
		),
		mark(
			"text",
			"Vier Fehler im Logbuch",
			"Markiere die vier Wörter, die falsch geschrieben sind.",
			[
				["Um sechs", "Das ist richtig."],
				["klinngelt", "Genau: Nach dem i folgen n und g. Also „klingelt“.", true],
				["der Wecker.", "Kurzes e, ck: richtig."],
				["Kapitän Lotte", "Das stimmt."],
				["komt", "Genau: „kommt“ behält mm aus „kommen“.", true],
				["an Deck.", "Richtig mit ck."],
				["Die Kaze", "Genau: Kurzes a, z-Laut: „Katze“.", true],
				["sitzt", "Das kommt von „sitzen“. Richtig."],
				["auf dem", "Das stimmt."],
				["Betuch.", "Genau: Bett und Tuch ergeben „Betttuch“.", true],
			],
			"Das Logbuch stimmt. Die Katze bleibt liegen.",
		),
	],
	tips: [
		"Wie heißt die Grundform von „rennt“?",
		"Zwei z hintereinander gibt es in deutschen Wörtern fast nie. Was steht dafür?",
		"Zerlege das lange Wort in zwei kurze.",
	],
	slips: [
		"Es heißt ja auch „bunt“ und „Zelt“ ohne Verdopplung.",
		"„Rennt“ ist ein Verb und besteht nur aus einem Wort.",
	],
	jobs: [
		"Verbessere den Entwurf und begründe beide Änderungen.",
		"Erkläre mit drei Wörtern, warum „kurz = doppelt“ nicht reicht.",
	],
	starts: ["Er rennt …", "„Rennt“ behält nn, weil …", "In „Schifffahrt“ stecken …"],
	own: write(
		"stem",
		"Setze „kennen“ richtig ein: „Mia … den Weg.“ Schreib nur das Verb.",
		["kennt", "Mia kennt den Weg.", "Mia kennt den Weg"],
		"Der Stamm von „kennen“ hat nn. Er bleibt auch in „kennt“.",
		"Schreib zuerst die Grundform auf und tausch nur die Endung.",
	),
	bonus: [
		write(
			"seam",
			"Setze zusammen: Stoff + Fetzen.\nSchreib das Wort in der Einzahl mit Artikel.",
			["der Stofffetzen"],
			"„Stoff“ endet mit ff, „Fetzen“ beginnt mit f. Zusammen sind es drei f: „Stofffetzen“. Der Artikel kommt von „der Fetzen“.",
			"Lass keinen Buchstaben weg. Welches Wort bestimmt den Artikel?",
		),
		choice(
			"trap",
			"„Er hat den Ball weit ge…t.“ Die Grundform heißt „kicken“.\nWelche Form ist richtig geschrieben?",
			"gekickt",
			["gekikt", "gekickkt"],
			"„Gekickt“ gehört zu „kicken“: Das ck aus dem Stamm bleibt, auch wenn danach noch ein t kommt. Ein weiteres k braucht es nicht.",
			"Nimm den Stamm aus der Grundform und setze „ge“ und „t“ darum.",
		),
	],
};

/* ---------- Wörter verlängern und ableiten ---------- */
const verlaengern: StudioLesson = {
	id: "d6-verlaengern",
	picture: wheelFamily,
	explore: {
		kind: "choose",
		options: [
			{ text: "Rad", say: "Volltreffer! Aus a wird ä, die Familie hält zusammen: Räder." },
			{ text: "raten", say: "Klingt ähnlich, hat mit Rädern aber nichts zu tun." },
			{ text: "Räuber", say: "Der ist nur zufällig ins Bild geraten. Kein Verwandter!" },
		],
	},
	finalLook: "1",
	again: "Die Fehlernotiz und die Prüfangebote noch einmal lesen",
	headline: "Räuber gibt sich als Rad-Verwandter aus",
	hook: "Schreibt man „Räder“ mit ä oder mit e? Teste, welches Wort wirklich verwandt ist.",
	found:
		"Ähnlich klingen reicht nicht. Ein Prüfwort muss zur selben Familie gehören, also auch etwas Ähnliches bedeuten.",
	pieces: [
		{
			kind: "text",
			title: "Verlängern macht den Endlaut hörbar",
			text: "Am Wortende klingen b und p gleich. Häng etwas an, dann hörst du es: „gelb“, „gelbes Blatt“.",
			chips: [
				[c("start", "gelb"), c("end", "das gelbe Blatt", "b!")],
				[c("start", "Rad"), c("end", "Räder", "d!")],
			],
		},
		{
			kind: "text",
			title: "Ableiten erklärt ä und äu",
			text: "Gibt es ein verwandtes Wort mit a oder au? Dann schreibst du ä oder äu.",
			chips: [
				[c("start", "blau"), c("end", "bläulich")],
				[c("start", "Rand"), c("end", "Ränder")],
			],
		},
		{
			kind: "text",
			title: "Zwei Proben, zwei Aufgaben",
			text: "Bei „Räder“ hilft „Rad“ beim ä. Bei „Rad“ hilft „Räder“ beim d. Überleg erst, welcher Buchstabe unsicher ist.",
			look: "1",
		},
	],
	rounds: [
		place(
			"rows",
			"Das richtige Prüfwort",
			"Lege zu jedem Wort die Form, die den unsicheren Buchstaben klärt.",
			[
				["dust", "der Stau_, b oder p?", "genitive"],
				["way", "der We_, g oder k?", "genitive"],
				["dream", "tr__men, äu oder eu?", "verb"],
				["cold", "die K_lte, ä oder e?", "dative"],
			],
			[
				["staubig", "dust", "Hier hörst du ein b."],
				["die Wege", "way", "Hier hörst du ein g."],
				["der Traum", "dream", "Ein Verwandter mit au."],
				["kalt", "cold", "Ein Verwandter mit a."],
			],
			"Zweimal verlängert, zweimal abgeleitet.",
		),
		place(
			"boxes",
			"Verwandt oder nur ähnlich?",
			"Gehört das Wort zur Familie von „blau“?",
			[
				["family", "Familie „blau“", "subject"],
				["stranger", "klingt nur ähnlich", "guess"],
			],
			[
				["bläulich", "family", "Das bedeutet: ein bisschen blau."],
				["die Blaubeere", "family", "Welche Farbe hat sie?"],
				["blaugrün", "family", "Zwei Farben, eine davon ist gemeint."],
				["blühen", "stranger", "Das tun Blumen, auch gelbe und rote."],
				["blass", "stranger", "Das heißt: fast ohne Farbe."],
				["die Bluse", "stranger", "Ein Kleidungsstück in jeder Farbe."],
			],
			"Auf die Bedeutung kommt es an, nicht auf den Klang.",
		),
		mark(
			"text",
			"Vier Fehler am Radweg",
			"Markiere die vier Wörter, die falsch geschrieben sind.",
			[
				["Der Weg", "Richtig: die Wege."],
				["ist staubik.", "Genau: „staubig“, denn man sagt „ein staubiger Weg“.", true],
				["Zwei Reder", "Genau: „Räder“ kommt von „Rad“.", true],
				["lehnen am Zaun.", "Das stimmt."],
				["Ein Hunt", "Genau: „Hund“, denn es heißt „die Hunde“.", true],
				["gähnt.", "Das ist richtig."],
				["Die Beume", "Genau: „Bäume“ kommt von „Baum“.", true],
				["werfen Schatten.", "Das ist richtig."],
			],
			"Vier Fehler, vier Prüfwörter. Gute Fahrt!",
		),
	],
	tips: [
		"Du willst das b hören. Welche Form hat danach einen Vokal?",
		"Such eine Form, in der nach dem Laut noch ein Vokal kommt.",
		"„Bläulich“ bedeutet „ein wenig …“?",
	],
	slips: [
		"Hier geht es um eine andere Farbe.",
		"Ein Rad hat mit „gelb“ nichts zu tun.",
	],
	jobs: [
		"Verbessere die Fehlernotiz und erkläre zwei Wörter.",
		"Schreibe drei Sätze und erkläre, warum „raten“ nicht hilft.",
	],
	starts: ["Die Räder sind …", "Man hört das b in …", "„Bläulich“ kommt von …"],
	own: write(
		"end",
		"„Gib mir die Han_!“ Ergänze den letzten Buchstaben. Schreib das ganze Wort.",
		["Hand", "die Hand"],
		"Verlängere: „die Hände“. Dort hörst du ein d, also schreibt man „Hand“ mit d.",
		"Bilde die Mehrzahl. Was hörst du?",
	),
	bonus: [
		choice(
			"advice",
			"„Oma gab mir einen guten R…: Das vordere R… braucht Luft.“\nGemeint sind ein Ratschlag und ein Teil vom Fahrrad. Welches Prüfwort hilft beim Ratschlag?",
			"beraten",
			["Räder", "Rand"],
			"Der Ratschlag gehört zu „raten“ und „beraten“, also schreibt man „Rat“ mit t. „Räder“ würde zu „Rad“ führen, und „Rand“ ist nicht verwandt.",
			"Was tut jemand, der dir einen Ratschlag gibt?",
		),
		tap(
			"nohelp",
			"Bei zwei Wörtern findest du keinen Verwandten mit a oder au. Man muss sie sich merken. Welche sind es?",
			["Bär", "Häuser", "Käse", "Nächte"],
			[0, 2],
			"„Häuser“ kommt von „Haus“, „Nächte“ von „Nacht“. Zu „Bär“ und „Käse“ gibt es kein solches Wort, es sind Merkwörter.",
			"Suche zu jedem Wort die Einzahl oder ein verwandtes Wort.",
		),
	],
};

/* ---------- Wörtliche Rede richtig setzen ---------- */
const woertlicheRede: StudioLesson = {
	id: "d6-woertliche-rede",
	picture: wanderingTag,
	explore: {
		kind: "slide",
		from: "vorne",
		to: "hinten",
		label: "Platz des Begleitsatzes",
		stops: [
			"Vorne: Nach dem Begleitsatz steht ein Doppelpunkt.",
			"In der Mitte: Zwei Kommas, beide außerhalb der Anführungszeichen. Danach geht es klein weiter.",
			"Hinten: Nach dem schließenden Zeichen steht ein Komma. Der Punkt der Rede fällt weg.",
		],
		goal: 2,
	},
	finalLook: "1",
	again: "Die Szene ohne Redezeichen noch einmal lesen",
	headline: "Begleitsatz sucht seinen Platz",
	hook: "Jo sagt immer dasselbe. Schieb das gelbe Schild und beobachte die Zeichen.",
	found:
		"Jos Worte blieben gleich. Gewandert ist nur das gelbe Schild, und mit ihm Doppelpunkt und Kommas.",
	pieces: [
		{
			kind: "text",
			title: "Fragen und Rufe behalten ihr Zeichen",
			text: "Das Fragezeichen gehört zur Frage, also steht es innen. Danach kommt noch das Komma, außen.",
			chips: [
				[c("subject", "„Ist der Raum frei?“"), c("verb", ","), c("plain", "fragte Mina.")],
				[c("subject", "„Warte!“"), c("verb", ","), c("plain", "rief Jo.")],
			],
		},
		{
			kind: "text",
			title: "Mitten im Satz",
			text: "Schiebt sich „erklärte Jo“ in die Rede, stehen links und rechts Kommas. Der Satz geht klein weiter.",
			look: "1",
		},
		{
			kind: "text",
			title: "Nicht immer nur „sagte“",
			text: "Fragte, rief, flüsterte, erklärte: Der Begleitsatz verrät, wie etwas gesagt wird.",
			chips: [
				[c("verb", "fragte"), c("verb", "rief"), c("verb", "flüsterte"), c("verb", "brummte")],
			],
		},
	],
	rounds: [
		place(
			"line",
			"Zeichen für Mina und Jo",
			"Setze die fehlenden Zeichen ein.",
			[
				["ask", "„Ist der Raum frei", "subject"],
				["after", "“", "verb"],
				["call", " fragte Mina. „Warte", "accusative"],
				["colon", "“, rief Jo. Mina seufzte", "time"],
			],
			[
				["?", "ask", "Mina will etwas wissen."],
				[",", "after", "Zwischen Rede und Begleitsatz fehlt noch etwas."],
				["!", "call", "Jo ruft laut."],
				[":", "colon", "Der Begleitsatz steht hier vor der Rede."],
			],
			"Vier Zeichen, und die Szene klingt richtig.",
			{ tail: " „Na gut.“" },
		),
		mark(
			"notes",
			"Drei Zeilen mit Fehlern",
			"In drei Zeilen stimmt ein Zeichen nicht. Finde sie.",
			[
				["„Kommst du?“, fragte Tom.", "Fragezeichen innen, Komma außen: richtig."],
				["„Hilfe“! rief Lea.", "Genau: Das Ausrufezeichen gehört nach innen, dann folgt ein Komma.", true],
				["Opa brummte: „Schon wieder.“", "Doppelpunkt vor der Rede: richtig."],
				["„Heute“, sagte Mia, „Regnet es.“", "Genau: Der Satz geht weiter, also „regnet“ klein.", true],
				["„Ich komme gleich.“, rief Sam.", "Genau: Der Punkt der Rede fällt vor dem Begleitsatz weg.", true],
				["„Prima!“, jubelte Ari.", "Ausrufezeichen innen, Komma außen: richtig."],
			],
			"Alle drei gefunden, auch den heimlichen Punkt.",
		),
		mixer(
			"Eine Szene vor dem Probenraum",
			"Wähle die Fassung mit den richtigen Zeichen.",
			["0", "2", "2", "1"],
			[
				[
					"",
					[
						["„Darf ich rein?“, flüsterte Mina.", "Frage innen, Komma außen.", true],
						["„Darf ich rein“, flüsterte Mina?", "Mina fragt, nicht der Erzähler."],
					],
				],
				[
					"",
					[
						["„Noch nicht.“, sagte Jo.", "Der Punkt der Aussage fällt hier weg."],
						["„Noch nicht“, sagte Jo.", "Kein Punkt in der Rede, dafür ein Komma dahinter.", true],
					],
				],
				[
					"",
					[
						["„In fünf Minuten“, versprach Jo, „bist du dran.“", "Zwei Kommas außen, dann klein weiter.", true],
						["„In fünf Minuten,“ versprach Jo „bist du dran.“", "Beide Kommas stehen außerhalb der Anführungszeichen."],
					],
				],
			],
			"Fünf Minuten später geht die Tür auf.",
		),
	],
	tips: [
		"Wer fragt: Mina oder der Erzähler? Dort steht das Fragezeichen.",
		"Wie spricht jemand, der Ruhe haben will?",
		"Ist nach „erklärte Jo“ ein neuer Satz dran oder der alte?",
	],
	slips: [
		"Das Fragezeichen ist nach draußen gerutscht.",
		"Fast! Zwischen Rede und Begleitsatz fehlt ein Zeichen.",
	],
	jobs: [
		"Setze in allen drei Zeilen die Redezeichen.",
		"Schreibe die Auskunft als Bericht und als Dialog.",
	],
	starts: ["„Ist …“", "„Warte …“", "Nach der Frage folgen …"],
	own: choice(
		"front",
		"Welche Fassung stimmt?",
		"Lea rief: „Der Bus kommt!“",
		["Lea rief, „Der Bus kommt!“", "Lea rief: der Bus kommt!"],
		"Steht der Begleitsatz vorne, folgt ein Doppelpunkt, und die Rede steht in Anführungszeichen. Ein Komma reicht hier nicht.",
		"Der Begleitsatz steht vorne. Welches Zeichen kündigt die Rede an?",
	),
	bonus: [
		write(
			"insert",
			"„Morgen gehen wir ins Museum.“\nSchiebe „sagte Opa“ nach dem ersten Wort ein. Schreib den ganzen Satz mit allen Zeichen.",
			["„Morgen“, sagte Opa, „gehen wir ins Museum.“"],
			"Nach „Morgen“ schließt die Rede, dann folgt ein Komma. Nach „Opa“ steht das zweite Komma, und „gehen“ bleibt klein.",
			"Du brauchst zwei Paar Anführungszeichen und zwei Kommas außen.",
		),
		choice(
			"two",
			"„Ich habe Hunger“, sagte Ben. „Gibt es noch Suppe?“\nWarum beginnt „Gibt“ hier groß?",
			"Nach dem Punkt beginnt ein neuer Satz.",
			["Nach einem Begleitsatz schreibt man immer groß.", "Fragewörter schreibt man immer groß."],
			"Hinter „Ben“ steht ein Punkt, die Frage ist ein eigener Satz. Würde derselbe Satz weitergehen, stünde ein Komma, und das nächste Wort bliebe klein.",
			"Welches Zeichen steht hinter „Ben“?",
		),
	],
};

/* ---------- Kommas in Listen und Sätzen ---------- */
const kommas: StudioLesson = {
	id: "d6-kommas",
	picture: whoIsRight,
	explore: {
		kind: "choose",
		options: [
			{ text: "ein Komma nach „sagt“", say: "Frau Aydin spricht, und Jo bekommt die Krone." },
			{ text: "Kommas um „sagt Jo“", say: "Jetzt spricht Jo, und Frau Aydin hat recht." },
		],
	},
	finalLook: "2",
	again: "Den Entwurf ohne Kommas noch einmal lesen",
	headline: "Zwei Kommas stehlen Jo die Krone",
	hook: "Wer hat hier recht? Setze die Kommas auf zwei Arten und schau, wer die Krone bekommt.",
	found:
		"Dieselben sechs Wörter, zwei Bedeutungen. Kommas zeigen, wo ein Satzteil endet und ein neuer beginnt.",
	pieces: [
		{
			kind: "text",
			title: "Komma am Nebensatz",
			text: "Such das Einleitewort: wenn, weil, als, dass. Der Nebensatz reicht bis zu seinem Verb. Dort sitzt das Komma.",
			chips: [
				[c("time", "Wenn der Regen aufhört"), c("verb", ","), c("plain", "gehen wir hinaus.")],
			],
		},
		{
			kind: "text",
			title: "Komma in der Aufzählung",
			text: "Zwischen den Teilen steht ein Komma. Nur vor dem „und“ steht keins.",
			chips: [
				[c("accusative", "Papier"), c("verb", ","), c("accusative", "Stifte"), c("plain", "und"), c("accusative", "Kleber")],
			],
		},
		{
			kind: "text",
			title: "Komma vor „aber“",
			text: "„Aber“ stellt zwei Dinge gegeneinander. Wo es sie verbindet, steht davor ein Komma.",
			chips: [
				[c("start", "Mina holt den Wagen"), c("verb", ","), c("end", "aber die Tür ist zu.")],
			],
		},
	],
	rounds: [
		mark(
			"text",
			"Wo fehlt ein Komma?",
			"Tippe auf die vier Stellen, hinter denen ein Komma stehen muss.",
			[
				["Wenn der Regen", "Der Nebensatz ist noch nicht zu Ende. Such sein Verb."],
				["aufhört", "Ja: Hier endet der Wenn-Satz.", true],
				["tragen wir", "Der Hauptsatz läuft weiter."],
				["Papier", "Ja: Hier beginnt die Aufzählung.", true],
				["Stifte", "Danach kommt „und“, also kein Komma."],
				["und Kleber hinaus.", "Hier endet der Satz."],
				["Jo wartet drinnen", "Ja: Danach beginnt der Weil-Satz.", true],
				["weil die Plakate noch trocknen.", "Hier endet der Satz mit einem Punkt."],
				["Mina holt den Wagen", "Ja: Danach kommt „aber“.", true],
				["aber die Tür ist verschlossen.", "Fertig, hier steht schon der Punkt."],
			],
			"Vier Kommas, drei Gründe. Der Entwurf ist fertig.",
		),
		place(
			"boxes",
			"Warum steht hier ein Komma?",
			"Ordne jeden Satz seinem Grund zu.",
			[
				["list", "Aufzählung", "accusative"],
				["sub", "Nebensatz", "time"],
				["but", "Gegensatz", "verb"],
			],
			[
				["Wir kaufen Brot, Käse und Tomaten.", "list", "Hier werden Dinge aufgezählt."],
				["Auf dem Tisch liegen Äpfel, Nüsse und Kekse.", "list", "Was liegt da alles? Es wird aufgezählt."],
				["Ich lache, weil der Witz gut ist.", "sub", "Such das Einleitewort."],
				["Als es klingelte, sprangen alle auf.", "sub", "Der Satzteil mit „als“ steht vorne."],
				["Die Suppe ist heiß, aber lecker.", "but", "Zwei Eigenschaften stehen gegeneinander."],
				["Tom rennt, aber der Bus ist weg.", "but", "Achte auf das Wort hinter dem Komma."],
			],
			"Wer den Grund kennt, setzt kein Komma nach Gefühl.",
		),
		mixer(
			"Einkaufszettel mit Folgen",
			"Wähle die richtige Fassung.",
			null,
			[
				[
					"",
					[
						["Weil Oma kommt, backen wir.", "Der Nebensatz steht vorne und wird abgetrennt.", true],
						["Weil Oma, kommt backen wir.", "Der Nebensatz reicht bis zu seinem Verb „kommt“."],
					],
				],
				[
					"",
					[
						["Wir brauchen Mehl, Eier, und Milch.", "Vor „und“ steht in der Aufzählung keins."],
						["Wir brauchen Mehl, Eier und Milch.", "Ein Komma, dann „und“.", true],
					],
				],
				[
					"",
					[
						["Der Laden hat offen, aber die Eier sind aus.", "Vor „aber“ steht ein Komma.", true],
						["Der Laden hat offen aber, die Eier sind aus.", "Das Komma steht vor „aber“, nicht danach."],
					],
				],
			],
			"Dann eben Omas Lieblingskuchen ohne Eier.",
		),
	],
	tips: [
		"Lies laut. Wo machst du von selbst eine kleine Pause?",
		"Such in jedem Satz eine Liste oder ein Wort wie „wenn“.",
		"Such das Wort, das den Gegensatz ankündigt.",
	],
	slips: [
		"Vor und nach „und“ bleibt es in dieser Aufzählung ruhig.",
		"„Der Regen“ gehört zusammen. Das trennt man nicht.",
	],
	jobs: [
		"Setze alle Kommas im Entwurf und nenne drei Gründe.",
		"Schreibe drei Sätze: mit „aber“, mit „wenn“ und mit „weil“.",
	],
	starts: ["Wenn der Regen …", "Hier endet der Nebensatz, deshalb …", "Vor „aber“ …"],
	own: write(
		"call",
		"Setze das fehlende Komma: „Mira gib mir bitte die Schere.“ Schreib den Satz ab.",
		["Mira, gib mir bitte die Schere.", "Mira, gib mir bitte die Schere"],
		"„Mira“ ist eine Anrede. Sie wird mit einem Komma vom Satz getrennt.",
		"Wen sprichst du an? Danach steht das Komma.",
	),
	bonus: [
		choice(
			"guests",
			"„Es kommen meine Tante, Lisa und Tom.“\n„Es kommen meine Tante Lisa und Tom.“\nWie viele Gäste kommen?",
			"erst drei, dann zwei",
			["beide Male drei", "erst zwei, dann drei"],
			"Mit Komma sind Tante, Lisa und Tom drei Gäste. Ohne Komma heißt die Tante Lisa, dann sind es zwei.",
			"Heißt die Tante Lisa? Lies beide Sätze laut.",
		),
		write(
			"double",
			"Setze alle fehlenden Kommas und schreib den Satz ab:\n„Als wir ankamen waren Tee Kuchen und Obst schon da.“",
			["Als wir ankamen, waren Tee, Kuchen und Obst schon da.", "Als wir ankamen, waren Tee, Kuchen und Obst schon da"],
			"Das erste Komma trennt den Als-Satz ab, das zweite steht in der Aufzählung zwischen Tee und Kuchen. Vor „und“ steht keins.",
			"Du brauchst zwei Kommas: eins für den Nebensatz und eins für die Liste.",
		),
	],
};

/* ---------- Im Wörterbuch gezielt nachschlagen ---------- */
const woerterbuch: StudioLesson = {
	id: "d6-woerterbuch",
	picture: castleLock,
	explore: {
		kind: "choose",
		options: [
			{ text: "Bedeutung 1 einsetzen", say: "Ein ganzes Gebäude am Koffer? Den hebt Mina nie hoch." },
			{ text: "Bedeutung 2 einsetzen", say: "Klick, zu! Hier ist der Verschluss gemeint." },
		],
	},
	finalLook: "2",
	again: "Die Wörterbucheinträge noch einmal lesen",
	headline: "Koffer mit eigenem Königspalast",
	hook: "„Mina prüft das Schloss am Koffer.“ Im Wörterbuch stehen zwei Bedeutungen. Setze beide ein.",
	found:
		"Ein Wort, zwei Bedeutungen. Welche stimmt, sagt nicht das Wörterbuch, sondern dein Satz.",
	pieces: [
		{
			kind: "text",
			title: "Erst die Grundform",
			text: "„Schlösser“ findest du unter „Schloss“, „gefunden“ unter „finden“, „größer“ unter „groß“. Verben stehen in der Grundform.",
			chips: [
				[c("start", "gefunden"), c("end", "finden")],
				[c("start", "Schlösser"), c("end", "Schloss")],
			],
		},
		{
			kind: "text",
			title: "Dann alle Bedeutungen lesen",
			text: "Nimm nicht gleich die erste. Setze jede in deinen Satz ein und behalte die, die passt.",
			chips: [
				[c("guess", "1 großes Gebäude"), c("fact", "2 Verschluss")],
			],
		},
		{
			kind: "text",
			title: "Ersatzwörter testen",
			text: "Ein Thesaurus schlägt für „Schloss“ auch „Palast“ vor. Lies den Satz damit laut. Klingt er komisch, nimm ein anderes Wort.",
			look: "1",
		},
	],
	rounds: [
		place(
			"rows",
			"Welche Bedeutung passt?",
			"Lies die Sätze und lege die passende Bedeutung dazu.",
			[
				["sit", "Opa ruht sich auf der Bank aus.", "place"],
				["money", "Mama hebt bei der Bank Geld ab.", "time"],
				["fruit", "In der Schale liegt eine Birne.", "accusative"],
				["light", "Die Birne in der Lampe ist kaputt.", "subject"],
			],
			[
				["Sitzmöbel für mehrere", "sit", "Hier setzt sich jemand hin."],
				["Geldinstitut", "money", "Hier geht es um Geld."],
				["Obst", "fruit", "Das kann man essen."],
				["Leuchtmittel", "light", "Das soll leuchten."],
			],
			"Vier Sätze, zwei Wörter, keine Verwechslung.",
		),
		place(
			"steps",
			"In der richtigen Reihenfolge",
			"In welcher Reihenfolge stehen diese Wörter im Wörterbuch?",
			[
				["a", "zuerst", "start"],
				["b", "dann", "middle"],
				["c", "danach", "middle"],
				["d", "zuletzt", "end"],
			],
			[
				["Schloss", "a", "Vergleiche die Buchstaben nach „Schl“: o, u, ü …"],
				["Schluck", "b", "„Schlu“, dann c."],
				["Schluss", "c", "„Schlu“, dann s. Das kommt nach c."],
				["Schnee", "d", "Das n kommt nach dem l."],
			],
			"Buchstabe für Buchstabe. So findest du jedes Wort in Sekunden.",
		),
		mark(
			"notes",
			"Falsch nachgeschlagen",
			"Bei drei Zetteln sucht jemand unter der falschen Form. Finde sie.",
			[
				["„Bücher“ suche ich unter „Buch“.", "Richtig: Nomen stehen in der Einzahl."],
				["„lief“ suche ich unter „lief“.", "Genau: Nachschlagen musst du unter „laufen“.", true],
				["„am schönsten“ suche ich unter „schön“.", "Richtig: Adjektive stehen in der Grundstufe."],
				["„gebracht“ suche ich unter „G“.", "Genau: Die Grundform heißt „bringen“, also unter B.", true],
				["„Mäuse“ suche ich unter „Maus“.", "Richtig: Einzahl."],
				["„isst“ suche ich unter „I“.", "Genau: Die Grundform heißt „essen“, also unter E.", true],
			],
			"Erst die Grundform bilden, dann blättern.",
		),
	],
	tips: [
		"Woran hängt das Schloss? Das verrät die Größe.",
		"Setz „das“ vor „Schloss“ und lies es laut.",
		"Lies den Satz mit jedem Ersatzwort laut vor.",
	],
	slips: [
		"In den Koffer passt vielleicht ein Kleid für den Ball, aber kein Gebäude.",
		"„Schloss“ ist hier ein Nomen: das Schloss.",
	],
	jobs: [
		"Ersetze „prüft“ und erkläre die Bedeutung von „Schloss“.",
		"Schreibe zwei Sätze mit zwei Bedeutungen von „Schloss“.",
	],
	starts: ["Vor der Fahrt …", "„Schloss“ bedeutet hier …", "Nicht gemeint ist …"],
	own: write(
		"base",
		"Unter welchem Wort schlägst du „sie schwamm“ nach?",
		["schwimmen"],
		"Verben stehen im Wörterbuch in der Grundform. Zu „schwamm“ gehört „schwimmen“. Unter „Schwamm“ findest du das Ding zum Tafelwischen.",
		"Ergänze: Wir gehen heute …",
	),
	bonus: [
		choice(
			"entry",
			"Erfundener Eintrag: „Interview, das; -s, -s“.\nDie zweite Angabe nennt die Mehrzahl. Wie heißt sie?",
			"die Interviews",
			["die Interviewe", "die Interview"],
			"Hinter dem Artikel steht zuerst die Form „des Interviews“, danach die Endung der Mehrzahl: „-s“. Also „die Interviews“.",
			"Häng die zweite Endung an das Wort an.",
		),
		tap(
			"synonym",
			"„Der Hund läuft über die Wiese.“ Der Thesaurus schlägt vier Wörter vor. Welche zwei passen in diesen Satz?",
			["rennt", "funktioniert", "flitzt", "tropft"],
			[0, 2],
			"„Rennen“ und „flitzen“ sind Bewegungen. „Funktionieren“ passt zu einem Motor, der läuft, „tropfen“ zu einer Nase, die läuft.",
			"Was tut ein Hund, was eine Maschine, was eine Nase?",
		),
	],
};

/* ---------- Aus Fehlern einen Übungsplan machen ---------- */
const fehlerkartei: StudioLesson = {
	id: "d6-fehlerkartei",
	picture: errorCards,
	explore: {
		kind: "finds",
		spots: [
			{ id: "n", x: 140, y: 190, r: 84, w: 110, label: "Kartenstapel Nomen", ask: "Nomen:", answer: "von 3 auf 1, die Artikelprobe hilft" },
			{ id: "e", x: 400, y: 216, r: 56, w: 110, label: "Kartenstapel Endlaut", ask: "Endlaut:", answer: "1 bleibt 1" },
			{ id: "m", x: 660, y: 206, r: 66, w: 110, label: "Kartenstapel Merkwort", ask: "Merkwörter:", answer: "2 bleiben 2, hier fehlt eine Übung" },
		],
	},
	finalLook: "n e m",
	again: "Die Auswertung der beiden Übungstexte noch einmal lesen",
	headline: "Zwei Stapel wollen nicht schrumpfen",
	hook: "Text A war vor dem Üben, Text B danach. Welcher Stapel ist kleiner geworden?",
	found:
		"Geübt wurde nur die Artikelprobe, und nur der Nomen-Stapel schrumpfte. Jede Fehlerart braucht ihre eigene Übung.",
	pieces: [
		{
			kind: "text",
			title: "Fehler haben Familien",
			text: "Sortiere deine Fehler nach Arten. Dann siehst du, woran es liegt, statt dich über jeden einzelnen zu ärgern.",
			chips: [
				[c("subject", "hund", "Nomen"), c("dative", "Hunt", "Endlaut")],
				[c("time", "villeicht", "Merkwort")],
			],
		},
		{
			kind: "text",
			title: "Zu jeder Art eine Strategie",
			text: "Artikelprobe für Nomen. Verlängern für Endlaute. Merkwörter schlägst du nach und schreibst sie öfter ohne Vorlage.",
			chips: [
				[c("subject", "der Hund", "Artikel"), c("dative", "Hunde", "verlängern")],
				[c("time", "vielleicht", "merken")],
			],
		},
		{
			kind: "text",
			title: "Vorsichtig jubeln",
			text: "Von drei auf einen ist ein Fortschritt. Ob es hält, zeigt erst der nächste Text. Er sollte etwa gleich lang sein.",
			look: "n",
		},
	],
	rounds: [
		place(
			"boxes",
			"Welche Fehlerart ist das?",
			"Lege jede Fehlerkarte in den richtigen Kasten.",
			[
				["noun", "Nomen klein", "subject"],
				["end", "Endlaut", "dative"],
				["learn", "Merkwort", "time"],
			],
			[
				["die blume", "noun", "Es steht ein Artikel davor."],
				["im garten", "noun", "„Im“ enthält den Artikel „dem“."],
				["der Berk", "end", "Verlängere: die Ber…e."],
				["das Kint", "end", "Verlängere: die Kin…er."],
				["Farrad", "learn", "Hier hilft kein Verlängern. Schlag nach: Fahrrad."],
				["nemlich", "learn", "Das Wort ohne h musst du dir einprägen: nämlich."],
			],
			"Sechs Karten, drei Kästen. Jetzt weißt du, was zu üben ist.",
		),
		place(
			"rows",
			"Fehler und Hilfe",
			"Lege zu jedem Fehler die Probe, die hilft.",
			[
				["sun", "die sonne", "subject"],
				["thief", "der Diep", "dative"],
				["run", "er rent", "verb"],
				["maybe", "villeicht", "time"],
			],
			[
				["Artikelprobe: die Sonne", "sun", "Ein Artikel zeigt das Nomen."],
				["verlängern: die Diebe", "thief", "So hörst du den letzten Laut."],
				["Grundform: rennen", "run", "Der Stamm verrät die Verdopplung."],
				["nachschlagen und einprägen", "maybe", "Hier gibt es keine Probe."],
			],
			"Zu jedem Schloss der passende Schlüssel.",
		),
		mixer(
			"Dein Übungsplan",
			"Werte die Stapel aus und plane die nächste Woche.",
			["0", "n", "n e m", "n e m"],
			[
				[
					"Die Artikelprobe",
					[
						["hat bei den Nomen geholfen.", "Von 3 auf 1, das sieht man am Stapel.", true],
						["hat alle Fehler beseitigt.", "Zwei Stapel sind gleich hoch geblieben."],
					],
				],
				[
					"Für die Merkwörter",
					[
						["mache ich noch mehr Artikelproben.", "Die Probe hilft bei „vielleicht“ nicht."],
						["schlage ich nach und schreibe neue Sätze.", "Das passt zu dieser Fehlerart.", true],
					],
				],
				[
					"In einer Woche",
					[
						["schreibe ich wieder etwa 80 Wörter und vergleiche.", "Gleiche Länge, fairer Vergleich.", true],
						["werfe ich die Kartei weg.", "Dann weißt du nicht, ob es geholfen hat."],
					],
				],
			],
			"Ein Plan, der auf deine Fehler passt.",
		),
	],
	tips: [
		"Welche Fehler sind noch genauso viele wie vorher?",
		"Lies die drei Zahlen von A und B paarweise.",
		"Wann hast du die Übung nicht mehr frisch im Kopf?",
	],
	slips: [
		"Zwei Merkwörter waren doch wieder falsch.",
		"Vor „vielleicht“ kann kein Artikel stehen.",
	],
	jobs: [
		"Vergleiche A und B und nenne den nächsten Schritt.",
		"Plane eine Woche mit einer Strategie pro Fehlerart.",
	],
	starts: ["Die Nomenfehler …", "Gleich geblieben …", "Als Nächstes übe ich …"],
	own: choice(
		"card",
		"Was schreibst du auf eine gute Fehlerkarte?",
		"das richtige Wort und eine Prüfhilfe",
		["nur das falsche Wort, dick und rot", "die Note der letzten Probe"],
		"Du willst dir die richtige Form einprägen. Das falsche Wort prägt sich sonst mit ein, und eine Note erklärt keinen Fehler.",
		"Was sollst du dir merken: den Fehler oder die Lösung?",
	),
	bonus: [
		choice(
			"unfair",
			"Text A: 200 Wörter, 10 Fehler. Text B: 50 Wörter, 5 Fehler.\nLena jubelt: „Nur noch halb so viele Fehler!“ Was hat Lena übersehen?",
			"Text B ist viel kürzer und hat pro Wort mehr Fehler.",
			["Fünf ist gar nicht die Hälfte von zehn.", "Fehler darf man nicht zählen."],
			"In A kommt auf 20 Wörter ein Fehler, in B schon auf 10 Wörter. Vergleichen kann man nur Texte, die ähnlich lang sind.",
			"Auf wie viele Wörter kommt in jedem Text ein Fehler?",
		),
		tap(
			"pattern",
			"Vier Fehler von Ben: „Walt“, „der Kruk“, „das hemd“, „er schreipt“.\nWelche drei Wörter kann er mit derselben Strategie prüfen?",
			["Walt (Wald)", "Kruk (Krug)", "hemd (Hemd)", "schreipt (schreibt)"],
			[0, 1, 3],
			"Verlängern hilft bei Wälder, Krüge und schreiben. Bei „hemd“ stimmt der Endlaut, hier fehlt das große H. Dafür gibt es die Artikelprobe.",
			"Bei welchen Wörtern ist der Laut vor der Endung oder am Ende falsch?",
		),
	],
};

export const SPRACHE_A: StudioLesson[] = [
	sprachwahl,
	adjektive,
	wortbildung,
	satzglieder,
	dehnung,
	schaerfung,
	verlaengern,
	woertlicheRede,
	kommas,
	woerterbuch,
	fehlerkartei,
];
