// Archiv: Lesen – mit Texten und weiteren Medien umgehen.
import {
	brookAtNight,
	divingBird,
	dogAtTheShed,
	fourTexts,
	livingRoom,
	searchHits,
	threeSheets,
} from "../scenes/archiv";
import { filmSet } from "../scenes/film";
import type { StudioLesson } from "../types";
import { c, choice, mark, mixer, place, tap } from "./make";

const lesespuren: StudioLesson = {
	id: "d5-lesespuren",
	scene: "picture",
	picture: divingBird,
	explore: {
		kind: "beats",
		calls: ["Weiterlesen", "Weiterlesen", "Weiterlesen"],
		captions: [
			"„Der Eisvogel sitzt auf einem Ast und wartet.“",
			"„Dann taucht er nach kleinen Fischen.“",
			"„Gleich danach ist er wieder oben.“",
		],
	},
	finalLook: "3",
	again: "Den Aushang noch einmal lesen",
	headline: "Drei Tage, eine Bücherkiste",
	hook: "Lies den Text über den Eisvogel. Was passiert dabei auf dem Zettel oben?",
	found:
		"Aus drei Sätzen sind drei Wörter mit Pfeilen geworden. Damit kannst du den ganzen Ablauf nacherzählen.",
	pieces: [
		{
			kind: "text",
			title: "Vor dem Lesen",
			text: "Schau auf Überschrift und Aufbau. Was weißt du schon? Was willst du wissen?",
			chips: [
				[c("plain", "Der Eisvogel", "Überschrift")],
				[c("genitive", "Was frisst der Eisvogel?", "deine Frage")],
			],
		},
		{
			kind: "text",
			title: "Beim Lesen",
			text: "Lies Abschnitt für Abschnitt. Markiere nur die Stelle, die deine Frage beantwortet.",
			chips: [
				[
					c("plain", "Er"),
					c("accusative", "taucht nach kleinen Fischen.", "markiert"),
				],
			],
		},
		{
			kind: "text",
			title: "Ein unbekanntes Wort?",
			text: "Lies den Satz davor und danach. Oft hilft der Zusammenhang. Sonst schlägst du das Wort nach.",
			chips: [
				[c("genitive", "übrige Bücher")],
				[c("fact", "Bücher, die noch da sind", "aus dem Zusammenhang")],
			],
		},
		{
			kind: "text",
			title: "Nach dem Lesen",
			text: "Mach den Ablauf sichtbar. Wenige Wörter und Pfeile reichen.",
			look: "3",
		},
	],
	rounds: [
		mark(
			"text",
			"Lies mit einer Frage",
			"„Was mache ich an welchem Tag?“ Markiere im Aushang die drei Tage.",
			[
				["Dienstag:", "Der erste Tag. Danach steht, was du tust.", true],
				["Bücher in der Aula abgeben.", "Das ist die Tätigkeit. Gesucht ist zuerst der Tag."],
				["Mittwoch:", "Der zweite Tag. Hier ist die Klasse dran.", true],
				["Die Klasse sortiert nach Themen.", "Hier steht, wer etwas tut. Such den Tag davor."],
				["Donnerstag:", "Der dritte Tag. Jetzt wird ausgesucht.", true],
				["Alle dürfen sich ein Buch aussuchen.", "Das passiert an dem gesuchten Tag. Wie heißt er?"],
				["Übrige Bücher werden gespendet.", "Das geschieht am Ende. Such lieber die Wochentage."],
			],
			"Drei Tage gefunden. Jeder ist eine Station.",
		),
		place(
			"steps",
			"Zeichne die Lesespur",
			"Lege zu jedem Tag, was geschieht.",
			[
				["di", "Dienstag", "start"],
				["mi", "Mittwoch", "middle"],
				["do", "Donnerstag", "end"],
			],
			[
				["abgeben in der Aula", "di", "Bevor man sortieren kann, müssen Bücher da sein."],
				["nach Themen sortieren", "mi", "Das macht die Klasse, wenn alle Bücher da sind."],
				["ein Buch aussuchen", "do", "Das geht erst, wenn alles sortiert ist."],
				["den Rest spenden", "do", "Ein Rest bleibt erst nach dem Aussuchen."],
			],
			"Deine Lesespur zeigt den ganzen Ablauf auf einen Blick.",
		),
		place(
			"boxes",
			"Steht es da oder nicht?",
			"Welche Fragen beantwortet der Aushang?",
			[
				["yes", "steht im Aushang", "fact"],
				["no", "bleibt offen", "guess"],
			],
			[
				["Wo gebe ich Bücher ab?", "yes", "Lies die Zeile zum Dienstag noch einmal."],
				["Wer sortiert die Bücher?", "yes", "Lies die Zeile zum Mittwoch noch einmal."],
				["Was passiert mit übrigen Büchern?", "yes", "Lies die letzte Zeile noch einmal."],
				["Wie viele Bücher darf ich bringen?", "no", "Such eine Zahl im Aushang. Findest du eine?"],
				["Wer bekommt die Spende?", "no", "Der Aushang sagt nur, dass gespendet wird."],
			],
			"Zwei Fragen bleiben offen. Die kannst du jetzt gezielt stellen.",
		),
	],
	tips: [
		"Lies die Zeile: Was erfährst du über den Mittwoch?",
		"Denk an die Wochentage: Dienstag, Mittwoch, Donnerstag.",
		"„Übrig“ heißt: Es ist noch etwas da.",
	],
	practice: {
		1: [
			tap(
				"where",
				"Welche Stelle beantwortet die Frage „Wo gebe ich mein Buch ab?“",
				["Dienstag:", "Bücher", "in der Aula", "abgeben."],
				[2],
				"„Wo“ fragt nach dem Ort. Der Ort ist die Aula.",
				"Such einen Ort, keinen Tag.",
			),
		],
		2: [
			choice(
				"arrow",
				"„Der Igel sucht im Herbst einen Laubhaufen. Dort schläft er bis zum Frühling. Dann geht er wieder auf Futtersuche.“ Welche Lesespur passt?",
				"Laubhaufen suchen → schlafen → Futter suchen",
				["schlafen → Laubhaufen suchen → Futter suchen", "Futter suchen → schlafen → Laubhaufen suchen"],
				"Die Wörter „im Herbst“, „bis zum Frühling“ und „dann“ geben die Reihenfolge vor.",
			),
			choice(
				"word",
				"„Der Bach war versiegt. Wir liefen trocken über die Steine.“ Was heißt „versiegt“?",
				"Er führte kein Wasser mehr.",
				["Er war sehr laut.", "Er war zugefroren."],
				"„Trocken über die Steine“ verrät es: Da ist kein Wasser mehr.",
			),
			tap(
				"open",
				"„Am Freitag zeigt die Klasse 5b ihr Theaterstück.“ Welche zwei Fragen bleiben offen?",
				["Welche Klasse spielt?", "Um wie viel Uhr geht es los?", "An welchem Tag ist es?", "Was kostet der Eintritt?"],
				[1, 3],
				"Klasse und Tag stehen im Satz. Uhrzeit und Eintritt fehlen.",
			),
		],
	},
};

const textsorten: StudioLesson = {
	id: "d5-textsorten",
	scene: "picture",
	picture: fourTexts,
	explore: {
		kind: "choose",
		options: [
			{
				text: "Es war einmal …",
				say: "Ein Schloss und ein Stein, der spricht: Das klingt nach einem Märchen.",
			},
			{
				text: "„Ich bin die Beste!“",
				say: "Eine Krähe gibt an wie ein Mensch, und der Fuchs wartet schon. Eine Fabel!",
			},
			{
				text: "Blätter tanzen durch die Nacht",
				say: "Kurze Zeilen und ein Bild im Kopf: Das ist ein Gedicht.",
			},
			{
				text: "Krähen sind Rabenvögel.",
				say: "Hier erfährst du etwas Wirkliches. Das ist ein Sachtext.",
			},
		],
	},
	finalLook: "2",
	again: "Die vier kurzen Texte noch einmal lesen",
	headline: "Zwei Krähen, zwei Textarten",
	hook: "Vier Anfänge warten im Buch. Öffne sie alle. Woran erkennst du, was für ein Text es ist?",
	found:
		"Ein paar Wörter reichen, und du ahnst die Textart. Jetzt schauen wir, welche Merkmale dich darauf bringen.",
	pieces: [
		{
			kind: "text",
			title: "Märchen",
			text: "Märchen erzählen oft von Prüfungen und Wundern. Tiere und Dinge können sprechen, und niemand wundert sich darüber.",
			look: "1",
		},
		{
			kind: "text",
			title: "Fabel",
			text: "In einer Fabel handeln Tiere wie Menschen. Meist geraten sie in einen Konflikt, aus dem du eine Lehre ziehen kannst.",
			look: "2",
		},
		{
			kind: "text",
			title: "Gedicht",
			text: "Ein Gedicht besteht meist aus Versen. So heißen seine Zeilen. Es kann sich reimen, muss aber nicht.",
			look: "3",
		},
		{
			kind: "text",
			title: "Sachtext",
			text: "Ein Sachtext informiert über etwas Wirkliches. Ein Tier allein macht einen Text also noch nicht zur Fabel.",
			look: "4",
		},
	],
	rounds: [
		place(
			"boxes",
			"Vier Fächer im Archiv",
			"In welches Fach gehört jeder Text?",
			[
				["tale", "Märchen", "genitive"],
				["fable", "Fabel", "verb"],
				["poem", "Gedicht", "subject"],
				["fact", "Sachtext", "dative"],
			],
			[
				["Es war einmal ein Kind, das fand einen sprechenden Stein.", "tale", "„Es war einmal“ und ein Wunder: Woher kennst du das?"],
				["Vor lauter Prahlen übersah die Krähe den Fuchs am Futter.", "fable", "Ein Tier gibt an wie ein Mensch und zahlt dafür."],
				["Blätter tanzen durch die Nacht. / Hat der Wind sie aufgeweckt?", "poem", "Der Schrägstrich trennt zwei Verse."],
				["Krähen gehören zu den Rabenvögeln.", "fact", "Das kannst du in einem Tierlexikon nachlesen."],
			],
			"Alles einsortiert. Du hast auf Merkmale geachtet, nicht nur auf die Tiere.",
		),
		place(
			"rows",
			"Merkmal gesucht",
			"Welches Merkmal verrät die Textart?",
			[
				["tale", "Märchen", "genitive"],
				["fable", "Fabel", "verb"],
				["poem", "Gedicht", "subject"],
				["fact", "Sachtext", "dative"],
			],
			[
				["Wunder geschehen einfach so", "tale", "Denk an den sprechenden Stein."],
				["Tiere handeln, und man lernt etwas daraus", "fable", "Denk an die prahlende Krähe."],
				["Verse statt langer Absätze", "poem", "Denk daran, wie der Text auf der Seite aussieht."],
				["Informationen, die man nachprüfen kann", "fact", "Denk an das Tierlexikon."],
			],
			"Vier Merkmale, vier Textarten.",
		),
		mark(
			"text",
			"Die Krähe verrät sich",
			"Markiere die drei Stellen, an denen die Krähe wie ein Mensch handelt.",
			[
				["Eine Krähe saß auf einem Ast.", "Das tun wirkliche Krähen auch."],
				["„Ich bin die Schönste von allen“,", "Ja. Wirkliche Krähen reden nicht.", true],
				["prahlte sie.", "Ja. Prahlen ist menschlich.", true],
				["Unter dem Baum lagen Nüsse.", "Das ist möglich. Such weiter."],
				["Sie nahm sich vor, morgen noch lauter anzugeben.", "Ja. Einen solchen Plan fasst nur eine Fabelkrähe.", true],
				["Dann flog sie davon.", "Das tun wirkliche Krähen auch."],
			],
			"Reden, prahlen, planen: So erkennst du eine Fabelfigur.",
		),
	],
	tips: [
		"Ein Tier kommt auch im Lexikon vor. Was macht dieses hier besonders?",
		"In Märchen geschehen Wunder.",
		"Lies noch einmal die Erklärung zum Gedicht: Was muss sein, was kann sein?",
	],
	practice: {
		1: [
			choice(
				"lesson",
				"Die Krähe prahlt und verliert ihr Futter. Welche Lehre passt?",
				"Wer nur mit sich angibt, übersieht leicht etwas Wichtiges.",
				["Krähen fressen gern Nüsse.", "Füchse können nicht fliegen."],
				"Eine Lehre gilt auch für Menschen. Die beiden anderen Sätze sind Sachinformationen.",
				"Welcher Satz könnte auch einem Menschen helfen?",
			),
		],
		2: [
			choice(
				"both",
				"Welcher Satz über einen Igel gehört in einen Sachtext?",
				"Igel suchen ihre Nahrung meistens nachts.",
				["Der Igel schwor, nie wieder zu lügen.", "Der Igel öffnete die goldene Tür."],
				"Nur dieser Satz informiert über wirkliche Igel.",
			),
			tap(
				"tale",
				"Welche zwei Stellen sprechen für ein Märchen?",
				["Ein Mädchen ging in den Wald.", "Der Brunnen flüsterte ihren Namen.", "Es war kühl.", "Drei Prüfungen musste sie bestehen."],
				[1, 3],
				"Ein flüsternder Brunnen ist ein Wunder, und Prüfungen sind typisch für Märchen.",
			),
			choice(
				"poem",
				"„Regen auf dem Dach. / Ich zähle Tropfen / bis zum Schlaf.“ Ist das ein Gedicht?",
				"Ja, es hat Verse und ein Bild, auch ohne Reim.",
				["Nein, denn es reimt sich nicht.", "Nein, denn es ist zu kurz."],
				"Ein Reim ist möglich, aber nicht nötig. Auch kurze Gedichte sind Gedichte.",
			),
		],
	},
};

const klang: StudioLesson = {
	id: "d5-klang",
	scene: "picture",
	picture: brookAtNight,
	explore: {
		kind: "finds",
		spots: [
			{
				id: "water",
				x: 190,
				y: 284,
				r: 58,
				label: "Den Bach am Stein antippen",
				ask: "Der Bach",
				answer: "flüstert leise am Stein.",
			},
			{
				id: "leaf",
				x: 400,
				y: 96,
				label: "Das Blatt antippen",
				ask: "Ein Blatt",
				answer: "fällt in die Wellen hinein.",
			},
			{
				id: "pebble",
				x: 566,
				y: 346,
				label: "Den Kiesel antippen",
				ask: "Ein Kiesel",
				answer: "macht „Klack!“, springt und lacht.",
			},
			{
				id: "moon",
				x: 690,
				y: 70,
				label: "Den Mond antippen",
				ask: "Die Nacht",
				answer: "wird still.",
			},
		],
	},
	finalLook: "0 water leaf pebble moon",
	again: "Das Gedicht noch einmal lesen",
	headline: "Klack! macht der Kiesel",
	hook: "Tippe im Bild an, was leuchtet. Welche Geräusche hörst du in deinem Kopf?",
	found:
		"Du hast das Gedicht „Am Bach“ gefunden. Es lässt dich hören und sehen, obwohl nur Wörter dastehen.",
	pieces: [
		{
			kind: "text",
			title: "Vers und Strophe",
			text: "Eine Gedichtzeile heißt Vers. Mehrere Verse, die zusammengehören, bilden eine Strophe.",
			chips: [
				[c("subject", "Der Bach flüstert leise am Stein,", "Vers 1")],
				[c("subject", "ein Blatt fällt in die Wellen hinein.", "Vers 2")],
			],
		},
		{
			kind: "text",
			title: "Reim",
			text: "Reimwörter klingen vom letzten betonten Vokal an gleich oder ähnlich. Sprich sie laut, dann hörst du es.",
			chips: [
				[c("accusative", "Stein"), c("accusative", "hinein")],
				[c("dative", "lacht"), c("dative", "Nacht")],
			],
		},
		{
			kind: "text",
			title: "Lautmalerei",
			text: "Manche Wörter machen ein Geräusch nach. „Klack“ klingt so kurz und hart wie der Stein, der aufschlägt.",
			look: "0 pebble",
		},
		{
			kind: "text",
			title: "Bilder aus Wörtern",
			text: "Ein Bach kann nicht flüstern. Trotzdem hörst du ihn sofort. Mit „wie“ wird daraus ein Vergleich.",
			chips: [
				[c("genitive", "Der Bach flüstert.", "sprachliches Bild")],
				[c("genitive", "Der Bach klingt wie leises Flüstern.", "Vergleich")],
			],
		},
	],
	rounds: [
		place(
			"rows",
			"Reimpaare",
			"Welches Wort reimt sich?",
			[
				["stein", "Stein", "accusative"],
				["lacht", "lacht", "dative"],
				["wellen", "Wellen", "subject"],
				["still", "still", "genitive"],
			],
			[
				["hinein", "stein", "Sprich beide Wörter laut. Klingt „-ein“ am Ende?"],
				["Nacht", "lacht", "Sprich beide Wörter laut. Klingt „-acht“ am Ende?"],
				["Quellen", "wellen", "Sprich beide Wörter laut. Klingt „-ellen“ am Ende?"],
				["will", "still", "Sprich beide Wörter laut. Klingt „-ill“ am Ende?"],
			],
			"Vier Paare, die gleich klingen.",
		),
		mark(
			"text",
			"Wörter, die Geräusche machen",
			"Markiere drei lautmalerische Wörter.",
			[
				["Platsch!", "Ja, so klingt Wasser.", true],
				["Ein Frosch springt in den Teich.", "Hier wird erzählt. Das Geräusch steht davor."],
				["Die Tür geht auf:", "Du weißt, was passiert. Aber wo hörst du es?"],
				["Quietsch!", "Ja, so klingt eine alte Tür.", true],
				["Dann schlägt die Uhr:", "Die Uhr wird genannt. Ihr Klang kommt gleich."],
				["Dong!", "Ja, so schlägt eine große Uhr.", true],
				["Es ist spät.", "Dieser Satz ist ganz leise."],
			],
			"Platsch, Quietsch, Dong. Man hört sie beim Lesen.",
		),
		mixer(
			"Dichte am Bach weiter",
			"Wähle Wörter, die man hört oder sieht.",
			["0", "0 water", "0 water pebble", "0 water leaf pebble moon"],
			[
				[
					"Der Regen",
					[
						["ist da", "Das stimmt, aber man sieht und hört nichts."],
						["trommelt aufs Dach", "Jetzt hört man ihn, als hätte er Hände.", true],
					],
				],
				[
					"Ein Tropfen macht",
					[
						["Plitsch!", "Das Wort klingt wie der Tropfen.", true],
						["ein Geräusch.", "Welches denn? Mach es hörbar."],
					],
				],
				[
					"Der Mond steht",
					[
						["am Himmel", "Dort steht er immer. Such ein Bild."],
						["wie eine Laterne am Himmel", "Ein Vergleich mit „wie“. Man sieht ihn leuchten.", true],
					],
				],
			],
			"Sprachbild, Lautmalerei, Vergleich: Du hast alle drei benutzt.",
		),
	],
	tips: [
		"Sprich die Wörter laut. Welches klingt selbst wie ein Geräusch?",
		"Reimwörter stehen hier am Ende der Verse.",
		"Lies die Verse laut: erst „Klack!“, dann „still“.",
	],
	practice: {
		1: [
			tap(
				"verse",
				"„Klack! Ein Kiesel springt und lacht, / dann wird es still in dieser Nacht.“ Tippe die zwei Reimwörter an.",
				["Klack", "lacht", "still", "Nacht"],
				[1, 3],
				"„lacht“ und „Nacht“ klingen vom a an gleich.",
				"Schau auf die letzten Wörter der beiden Verse.",
			),
		],
		2: [
			choice(
				"image",
				"„Der Wind klopft ans Fenster und will herein.“ Was macht das Bild mit dem Wind?",
				"Es lässt ihn wie einen Menschen handeln.",
				["Es nennt seine genaue Geschwindigkeit.", "Es macht ihn zu einem Reimwort."],
				"Klopfen und hineinwollen, das tun sonst Menschen.",
			),
			tap(
				"sound",
				"Welche zwei Wörter sind lautmalerisch?",
				["summen", "blau", "zischen", "Tisch"],
				[0, 2],
				"„summen“ klingt wie eine Biene, „zischen“ wie heißer Dampf.",
			),
			choice(
				"effect",
				"„Alles schläft. / Rumms! / Alles wach.“ Wie wirkt das Wort „Rumms“?",
				"Es schreckt auf, weil es zuvor ganz ruhig war.",
				["Es beruhigt.", "Es sorgt für einen Reim."],
				"Der Gegensatz macht die Wirkung: erst Stille, dann ein lautes Geräusch.",
			),
		],
	},
};

const lesetagebuch: StudioLesson = {
	id: "d5-lesetagebuch",
	scene: "picture",
	picture: dogAtTheShed,
	explore: {
		kind: "choose",
		options: [
			{
				text: "Was passiert?",
				say: "„Kapitel 2: Ein Hund taucht vor der Gartenlaube auf.“ Das ist das Ereignis.",
			},
			{
				text: "Was denke ich dazu?",
				say: "„Ich finde es mutig, dass Amira erst wartet.“ Das ist dein Eindruck.",
			},
			{
				text: "Was will ich noch wissen?",
				say: "„Wem gehört der Hund?“ Das ist deine Frage. Sie lässt dich weiterlesen.",
			},
		],
	},
	finalLook: "3",
	again: "Den Eintrag aus dem Lesetagebuch lesen",
	headline: "Wem gehört der Hund?",
	hook: "In Amiras Geschichte ist etwas passiert. Stell dem Bild drei Fragen.",
	found:
		"Ereignis, Eindruck, Frage: Aus diesen drei Bausteinen besteht ein guter Eintrag ins Lesetagebuch.",
	pieces: [
		{
			kind: "text",
			title: "Ein Buch aussuchen",
			text: "Lies den Klappentext und eine Seite aus dem Buch. Gefällt dir das Thema? Magst du die Figuren? Wie wird erzählt?",
			chips: [[c("subject", "Thema"), c("dative", "Figuren"), c("accusative", "Erzählweise")]],
		},
		{
			kind: "text",
			title: "Der Eintrag",
			text: "Schreib zuerst Kapitel oder Seite auf. Dann folgen Ereignis, eigener Eindruck und eine Frage.",
			chips: [
				[c("time", "Kapitel 2", "Fundstelle"), c("fact", "Ein Hund taucht auf.", "Ereignis")],
				[c("guess", "Amira ist vorsichtig.", "Eindruck"), c("verb", "Wem gehört er?", "Frage")],
			],
		},
		{
			kind: "text",
			title: "Eindruck mit Grund",
			text: "Zeig, wie du auf deinen Eindruck kommst. Das Wort „weil“ hilft dir dabei.",
			chips: [
				[
					c("guess", "Ich finde Amira vorsichtig,", "Eindruck"),
					c("fact", "weil sie nicht gleich zugreift.", "Grund"),
				],
			],
		},
		{
			kind: "text",
			title: "Das Buch vorstellen",
			text: "Nenn Titel, Autorin oder Autor, die Ausgangslage und die Figuren. Begründe deine Empfehlung. Verrate das Ende nicht!",
			look: "1",
		},
	],
	rounds: [
		place(
			"boxes",
			"Drei Fächer im Tagebuch",
			"Sortiere die Sätze zu Kapitel 5.",
			[
				["event", "Ereignis", "fact"],
				["view", "Eindruck", "guess"],
				["ask", "Frage", "verb"],
			],
			[
				["Amira stellt dem Hund Wasser hin.", "event", "Das passiert in der Geschichte."],
				["Der Hund läuft ihr nach Hause nach.", "event", "Auch das passiert in der Geschichte."],
				["Ich finde Amira fürsorglich.", "view", "„Ich finde“ verrät es."],
				["Mir tat der Hund leid.", "view", "Hier geht es um dein Gefühl."],
				["Darf Amira ihn behalten?", "ask", "Schau auf das Satzzeichen."],
			],
			"So weißt du später noch, was passiert ist und was du gedacht hast.",
		),
		place(
			"rows",
			"Woran merkst du das?",
			"Welche Stelle begründet welchen Eindruck?",
			[
				["careful", "Amira ist vorsichtig.", "guess"],
				["shy", "Der Hund hat Angst.", "guess"],
				["kind", "Amira ist hilfsbereit.", "guess"],
				["tense", "Es ist spannend.", "guess"],
			],
			[
				["Sie bleibt erst einmal stehen.", "careful", "Wer so handelt, prüft die Lage."],
				["Er zieht den Schwanz ein.", "shy", "So zeigt ein Tier seine Furcht."],
				["Sie holt eine Schüssel Wasser.", "kind", "Wer das tut, denkt an andere."],
				["Hinter der Laube knackt ein Ast.", "tense", "Jetzt will man wissen, wer da ist."],
			],
			"Jeder Eindruck hat jetzt einen Beleg.",
		),
		mark(
			"notes",
			"Nichts verraten!",
			"Du stellst das Buch vor. Streiche, was den anderen die Spannung nimmt.",
			[
				["Titel und Autorin nennen", "Das müssen die anderen wissen."],
				["Amira findet einen fremden Hund.", "Damit beginnt die Geschichte. Das darfst du erzählen."],
				["Am Ende gehört der Hund dem Nachbarn.", "Genau. Das sollen die anderen selbst herausfinden.", true],
				["Kapitel 2 vorlesen", "Eine frühe Stelle macht neugierig."],
				["So löst Amira das Rätsel: …", "Genau. Die Lösung bleibt im Buch.", true],
				["Mir gefällt, wie mutig sie ist.", "Eine Empfehlung braucht deinen Eindruck."],
			],
			"Jetzt wollen alle wissen, wie es ausgeht.",
		),
	],
	tips: [
		"Ein Eintrag soll dir auch in drei Wochen noch helfen.",
		"Such den Satz, in dem jemand sagt, wie er etwas findet.",
		"Beim Austausch dürfen beide verschiedener Meinung sein.",
	],
	practice: {
		1: [
			tap(
				"own",
				"Tippe die zwei Sätze an, die einen Eindruck zeigen.",
				["Ich musste laut lachen.", "Der Hund bellt.", "Das Kapitel war mir zu lang.", "Amira geht in den Garten."],
				[0, 2],
				"Lachen und „zu lang“ sagen etwas über dich als Leserin oder Leser.",
				"In welchen Sätzen geht es um dich?",
			),
		],
		2: [
			choice(
				"recommend",
				"Welche Empfehlung ist gut begründet?",
				"„Lies es, wenn du Tiere magst. Im ersten Kapitel wartet Amira eine Stunde neben dem Hund.“",
				["„Lies es, es ist einfach super.“", "„Lies es, es hat 180 Seiten.“"],
				"Die Stelle zeigt, warum das Buch zu Tierfreunden passt.",
			),
			choice(
				"choose",
				"Du magst kurze, lustige Texte. Wie prüfst du, ob ein Buch passt?",
				"Ich lese den Klappentext und eine Seite Probe.",
				["Ich nehme das Buch mit dem schönsten Umschlag.", "Ich zähle die Bilder."],
				"Erst beim Lesen merkst du, wie erzählt wird und ob es dich zum Lachen bringt.",
			),
			choice(
				"entry",
				"„Kapitel 3 war spannend.“ Was fehlt diesem Eintrag?",
				"das Ereignis, das spannend war",
				["die Farbe des Umschlags", "die Meinung eines anderen Kindes"],
				"Ohne das Ereignis weißt du später nicht mehr, was dich gefesselt hat.",
			),
		],
	},
};

const sachtext: StudioLesson = {
	id: "d5-sachtext",
	scene: "picture",
	picture: threeSheets,
	explore: {
		kind: "finds",
		spots: [
			{
				id: "plan",
				x: 156,
				y: 190,
				r: 84,
				label: "Den Plan antippen",
				ask: "Der Plan",
				answer: "sagt dir, wann und wo etwas ist.",
			},
			{
				id: "poster",
				x: 402,
				y: 176,
				r: 92,
				label: "Das Plakat antippen",
				ask: "Das Plakat",
				answer: "will, dass du mitmachst.",
			},
			{
				id: "paper",
				x: 646,
				y: 190,
				r: 84,
				label: "Die Schülerzeitung antippen",
				ask: "Die Zeitung",
				answer: "bringt dich zum Lachen.",
			},
		],
	},
	finalLook: "0 plan poster paper",
	again: "Plan, Plakat und Zeitung noch einmal lesen",
	headline: "400 Seiten sparen die Hanteln",
	hook: "Drei Zettel, ein Büchertausch. Tippe sie an: Was will jeder von dir?",
	found:
		"Alle drei handeln vom Büchertausch. Trotzdem will jeder Text etwas anderes erreichen. Das ist seine Absicht.",
	pieces: [
		{
			kind: "text",
			title: "Eine Tabelle lesen",
			text: "Such zuerst die passende Zeile. Geh dann nach rechts bis zur richtigen Spalte. Dort steht die Antwort.",
			chips: [
				[c("time", "Donnerstag", "Zeile"), c("subject", "Auswahl", "Was?"), c("place", "Bücherei", "Wo?")],
			],
		},
		{
			kind: "text",
			title: "Fließtext und Plakat",
			text: "Im Fließtext helfen dir Überschriften und Absätze. Auf dem Plakat steht am größten, was du zuerst sehen sollst.",
			look: "0 poster",
		},
		{
			kind: "text",
			title: "Vier Absichten",
			text: "Texte wollen informieren, auffordern, kritisieren oder unterhalten. Frag dich: Was soll ich danach tun oder denken?",
			chips: [
				[c("subject", "Abgabe: Dienstag", "informieren"), c("verb", "Bring ein Buch mit!", "auffordern")],
				[c("accusative", "Der Termin ist ungünstig.", "kritisieren"), c("genitive", "Jetzt spare ich mir die Hanteln.", "unterhalten")],
			],
		},
		{
			kind: "text",
			title: "Weitergeben",
			text: "Sag die Angaben mit eigenen Worten oder zeichne sie als Pfeilskizze.",
			chips: [[c("time", "Di: Aula, abgeben"), c("plain", "→"), c("time", "Do: Bücherei, aussuchen")]],
		},
	],
	rounds: [
		place(
			"boxes",
			"Fülle den Plan",
			"Lies nach und lege jede Angabe an den richtigen Tag.",
			[
				["tue", "Dienstag", "time"],
				["thu", "Donnerstag", "place"],
			],
			[
				["Abgabe", "tue", "Such das Wort im Plan und geh in der Zeile nach links."],
				["Aula", "tue", "Such den Ort im Plan und geh in der Zeile nach links."],
				["Auswahl", "thu", "Such das Wort im Plan und geh in der Zeile nach links."],
				["Bücherei", "thu", "Such den Ort im Plan und geh in der Zeile nach links."],
			],
			"Zeile und Spalte: So findest du in jeder Tabelle, was du brauchst.",
		),
		place(
			"boxes",
			"Was will der Text?",
			"Sortiere nach der wichtigsten Absicht.",
			[
				["info", "informieren", "subject"],
				["call", "auffordern", "verb"],
				["critic", "kritisieren", "accusative"],
				["fun", "unterhalten", "genitive"],
			],
			[
				["Die Aula ist ab 8 Uhr offen.", "info", "Hier erfährst du eine Uhrzeit."],
				["Mach mit und tausch dein Buch!", "call", "Schau auf den Befehl am Anfang."],
				["Schade, dass Buskinder nicht mitmachen können.", "critic", "Hier ist jemand mit etwas nicht zufrieden."],
				["Mein neues Buch ist so dick, es braucht einen eigenen Sitzplatz.", "fun", "Darüber sollst du schmunzeln."],
				["Übrige Bücher werden gespendet.", "info", "Hier erfährst du, was geschieht."],
			],
			"Dasselbe Thema, vier Absichten.",
		),
		mark(
			"text",
			"Was fällt zuerst auf?",
			"Du gestaltest das Plakat. Markiere die drei Teile, die groß gedruckt werden.",
			[
				["BÜCHERTAUSCH", "Ja. Das Thema muss man von Weitem sehen.", true],
				["Wir haben lange überlegt, wie wir das machen.", "Das ist für das Plakat nicht wichtig."],
				["Dienstag, Aula", "Ja. Ohne Tag und Ort kann niemand kommen.", true],
				["Das Plakat wurde mit Filzstiften gemalt.", "Das sieht man auch so."],
				["Bring ein Buch mit!", "Ja. Diese Aufforderung ist der Zweck des Plakats.", true],
			],
			"Thema, Termin, Aufforderung: Das Plakat funktioniert.",
		),
	],
	tips: [
		"„Bring …!“ ist ein Befehl. Was will er bewirken?",
		"Such die Zeile „Donnerstag“ und geh nach rechts.",
		"Kritisch heißt: Jemand findet etwas nicht gut und sagt, warum.",
	],
	practice: {
		1: [
			choice(
				"fun",
				"„Wenigstens spare ich mir damit die Hanteln.“ Wozu steht der Satz in der Schülerzeitung?",
				"Er soll zum Schmunzeln bringen.",
				["Er soll Hanteln verkaufen.", "Er soll den Termin ändern."],
				"Ein Buch mit 400 Seiten ist schwer. Aus dieser Übertreibung entsteht der Witz.",
				"Stell dir vor, wie jemand mit dem dicken Buch turnt.",
			),
		],
		2: [
			tap(
				"table",
				"Plan: Montag – Chor – Raum 3. Mittwoch – Theater – Aula. Welche zwei Aussagen stimmen?",
				["Der Chor singt in Raum 3.", "Das Theater ist am Montag.", "Am Mittwoch ist die Aula belegt.", "Der Chor singt in der Aula."],
				[0, 2],
				"Lies jede Zeile für sich: Chor, Montag, Raum 3. Theater, Mittwoch, Aula.",
			),
			choice(
				"purpose",
				"„Unser Pausenhof hat nur eine einzige Bank. Das reicht nicht für 300 Kinder.“ Welche Absicht hat der Text?",
				"Er kritisiert etwas und nennt einen Grund.",
				["Er lädt zu einem Fest ein.", "Er erzählt eine lustige Geschichte."],
				"„Das reicht nicht“ zeigt die Kritik. Die Zahlen begründen sie.",
			),
			choice(
				"turn",
				"„Der Büchertausch ist am Dienstag.“ Wie wird daraus eine Aufforderung?",
				"„Komm am Dienstag und tausch dein Buch!“",
				["„Am Dienstag findet der Büchertausch statt.“", "„War der Büchertausch am Dienstag?“"],
				"„Komm“ und „tausch“ sprechen dich direkt an.",
			),
		],
	},
};

const medienwahl: StudioLesson = {
	id: "d5-medienwahl",
	scene: "picture",
	picture: livingRoom,
	explore: {
		kind: "choose",
		options: [
			{
				text: "Radio-Interview, 7 Minuten",
				say: "Eine Tierpflegerin erzählt. Mira hat ihre drei Fakten und noch drei Minuten übrig.",
			},
			{
				text: "Spielfilm, 65 Minuten",
				say: "Iggy sucht ein Zuhause. Schön! Aber bis der Film anfängt, ist es Abend.",
			},
			{
				text: "Zeitschrift, zwei Seiten",
				say: "Bilder und ein Quiz über Tiere. Ob auch Igel dabei sind, sagt die Übersicht nicht.",
			},
		],
	},
	finalLook: "1",
	again: "Die Programmübersicht noch einmal lesen",
	headline: "Sieben Minuten Igel",
	hook: "Mira braucht drei Fakten über Igel und hat zehn Minuten. Probier alles aus!",
	found:
		"Kein Angebot ist einfach das beste. Es kommt darauf an, was du suchst und wie viel Zeit du hast.",
	pieces: [
		{
			kind: "text",
			title: "Was suche ich?",
			text: "Willst du etwas wissen, dich unterhalten lassen oder beides? Das entscheidest du zuerst.",
			chips: [[c("subject", "Information"), c("genitive", "Unterhaltung"), c("dative", "beides")]],
		},
		{
			kind: "text",
			title: "Was sagt die Übersicht?",
			text: "Prüfe Thema, Länge, Uhrzeit und Altersangabe. Ist es für dich verständlich?",
			chips: [
				[c("time", "7 Minuten", "Länge"), c("dative", "ab 9 Jahren", "Alter"), c("subject", "Interview", "Art")],
			],
		},
		{
			kind: "text",
			title: "Musik und Titel locken",
			text: "Schnelle Musik oder ein spannender Titel wecken Erwartungen. Was wirklich drin ist, weißt du damit noch nicht.",
			look: "2",
		},
	],
	rounds: [
		place(
			"rows",
			"Wer nimmt was?",
			"Ordne jedem Wunsch das passende Angebot zu.",
			[
				["facts", "schnell etwas erfahren, ohne zu lesen", "subject"],
				["evening", "ein Abend mit der Familie", "genitive"],
				["quiz", "Bilder ansehen und rätseln", "accusative"],
			],
			[
				["Radio-Interview, 7 Minuten", "facts", "Was ist kurz und nur zum Hören?"],
				["Abenteuerfilm um 19 Uhr", "evening", "Was dauert länger und läuft abends?"],
				["Zeitschrift mit Quiz", "quiz", "Wo gibt es Seiten zum Umblättern?"],
			],
			"Drei Wünsche, drei verschiedene Lösungen.",
		),
		place(
			"boxes",
			"Hilft dir das beim Aussuchen?",
			"Welche Angaben sagen etwas über Zweck und Zeit?",
			[
				["use", "hilft beim Aussuchen", "dative"],
				["lure", "lockt nur", "verb"],
			],
			[
				["65 Minuten", "use", "Damit weißt du, ob die Zeit reicht."],
				["ab 6 Jahren", "use", "Damit weißt du, für wen es gedacht ist."],
				["Interview mit einer Tierpflegerin", "use", "Damit weißt du, wer etwas erklärt."],
				["Der Knaller des Jahres!", "lure", "Was erfährst du dadurch über den Inhalt?"],
				["laute, schnelle Musik im Trailer", "lure", "Sie macht Stimmung. Was sagt sie über den Inhalt?"],
			],
			"Du fällst auf Lockrufe nicht mehr herein.",
		),
		mixer(
			"Begründe deine Wahl",
			"Mira hält morgen ein Kurzreferat. Bau ihre Begründung.",
			["0", "0", "0", "1"],
			[
				[
					"Ich nehme",
					[
						["den Spielfilm,", "Der Film erfindet eine Geschichte. Fakten sind darin schwer zu finden."],
						["das Radio-Interview,", "Darin geht es um wirkliche Igel.", true],
					],
				],
				[
					"weil",
					[
						["eine Tierpflegerin Fragen beantwortet", "Eine Fachperson kennt sich aus.", true],
						["mir der Titel gefällt", "Der Titel hilft dem Referat nicht."],
					],
				],
				[
					"und",
					[
						["das Radio rot ist.", "Die Farbe ist für das Referat egal."],
						["es nur sieben Minuten dauert.", "Das passt in Miras Zeit.", true],
					],
				],
			],
			"Zwei gute Gründe. So überzeugt die Wahl.",
		),
	],
	tips: [
		"Schau auf beides: Was brauchst du und wie viel Zeit hast du?",
		"Jetzt geht es nicht um Fakten, sondern um einen schönen Abend.",
		"Denk daran, wie du dich bei schneller Musik fühlst.",
	],
	practice: {
		1: [
			tap(
				"criteria",
				"Welche zwei Angaben helfen dir, wenn du nur 20 Minuten Zeit hast?",
				["Dauer", "Farbe des Covers", "Beginn", "Name des Senders"],
				[0, 2],
				"Dauer und Beginn zeigen, ob das Angebot in deine Zeit passt.",
				"Es geht um die Zeit.",
			),
		],
		2: [
			choice(
				"trailer",
				"Ein Trailer zeigt nur Explosionen. Im Film geht es um eine Freundschaft. Was lernst du daraus?",
				"Ein Trailer zeigt ausgewählte Stellen und nicht den ganzen Film.",
				["Trailer zeigen immer das Ende.", "Filme über Freundschaft sind langweilig."],
				"Der Trailer soll Lust machen. Eine Inhaltsangabe sagt dir mehr.",
			),
			choice(
				"small",
				"Deine Schwester ist sechs und mag Tiere. Was schlägst du ihr vor?",
				"die Zeitschrift gemeinsam ansehen",
				["das Interview ab 9 Jahren allein hören", "ein Lexikon für Erwachsene"],
				"Bilder helfen ihr beim Verstehen, und du kannst ihr vorlesen.",
			),
			choice(
				"effect",
				"„Ich wollte nur kurz schauen, und plötzlich war eine Stunde um.“ Was nimmst du dir für morgen vor?",
				"Ich lege vorher fest, was ich ansehe und wann Schluss ist.",
				["Ich schaue morgen einfach schneller.", "Ich schalte den Ton ab."],
				"Mit einem Ziel und einem Ende entscheidest du selbst.",
			),
		],
	},
};

const recherche: StudioLesson = {
	id: "d5-recherche",
	scene: "picture",
	picture: searchHits,
	explore: {
		kind: "choose",
		options: [
			{
				text: "Seite der Bücherei",
				say: "„Samstag 10–13 Uhr.“ Aktuell und von der Bücherei selbst. Jona geht hinein.",
			},
			{
				text: "Blog von 2019",
				say: "„Samstags schließt sie um zwölf.“ Es ist halb eins, und Jona dreht um. Dabei ist offen!",
			},
			{
				text: "Foto ohne Datum",
				say: "Ein schönes Haus. Aber wann ist es offen? Das steht hier nicht.",
			},
		],
	},
	finalLook: "1",
	again: "Die Suchtreffer noch einmal lesen",
	headline: "Der alte Blog lag falsch",
	hook: "Samstag, halb eins. Hat die Bücherei offen? Jona hat drei Treffer.",
	found:
		"Nur ein Treffer beantwortet die Frage zuverlässig. Es zählt, wer etwas schreibt und wann.",
	pieces: [
		{
			kind: "text",
			title: "Erst die Frage",
			text: "Schreib auf, was du genau wissen willst. Dann wählst du Stichwörter für die Suche.",
			chips: [
				[c("genitive", "Wann ist die Stadtbücherei am Samstag offen?", "Frage")],
				[c("subject", "Stadtbücherei"), c("accusative", "Öffnungszeiten"), c("time", "Samstag")],
			],
		},
		{
			kind: "text",
			title: "Wo suchst du?",
			text: "Im Sachbuch, im Lexikon oder auf einer Seite, die ihr gemeinsam ausgesucht habt.",
			chips: [[c("place", "Sachbuch"), c("place", "Lexikon"), c("place", "ausgesuchte Seite")]],
		},
		{
			kind: "text",
			title: "Zwei Prüffragen",
			text: "Wer hat das veröffentlicht? Wann war das? Die Bücherei kennt ihre Zeiten besser als ein alter Blog.",
			chips: [
				[c("subject", "die Bücherei selbst", "Wer?"), c("time", "aktuell", "Wann?")],
				[c("plain", "ein Blog", "Wer?"), c("plain", "2019", "Wann?")],
			],
		},
		{
			kind: "text",
			title: "Halte die Fundstelle fest",
			text: "Schreib auf, wo du die Antwort gefunden hast. Dann können andere sie nachprüfen.",
			chips: [[c("fact", "Samstag 10–13 Uhr", "Antwort"), c("place", "Seite der Stadtbücherei", "Fundstelle")]],
		},
	],
	rounds: [
		mark(
			"text",
			"Gute Stichwörter",
			"„Welche Tiere leben im Schulteich?“ Markiere die zwei Wörter, mit denen du suchst.",
			[
				["Welche", "Das Fragewort hilft der Suche kaum."],
				["Tiere", "Ja. Darum geht es.", true],
				["leben", "Das passt zu fast allem. Such ein genaueres Wort."],
				["im", "Dieses kleine Wort steht auf jeder Seite."],
				["Schulteich?", "Ja. Das ist der Ort.", true],
			],
			"Zwei Wörter treffen den Kern der Frage.",
		),
		place(
			"boxes",
			"Verlässlich oder nicht?",
			"Du willst wissen, wann das Hallenbad heute öffnet. Welche Quellen taugen dafür?",
			[
				["good", "verlässlich", "dative"],
				["weak", "nicht verlässlich", "plain"],
			],
			[
				["aktuelle Seite des Hallenbads", "good", "Wer weiß am besten, wann offen ist?"],
				["Schild an der Eingangstür", "good", "Das hängt das Hallenbad selbst auf."],
				["Reisebericht aus dem Jahr 2018", "weak", "Wie alt ist die Angabe?"],
				["„Ich glaube, die haben immer offen.“", "weak", "Weiß die Person es oder vermutet sie es nur?"],
				["Foto vom Sprungturm", "weak", "Steht auf dem Foto eine Uhrzeit?"],
			],
			"Zuständig und aktuell: Darauf kommt es an.",
		),
		place(
			"steps",
			"Der Suchweg",
			"Bring die Schritte in eine gute Reihenfolge.",
			[
				["ask", "1", "start"],
				["key", "2", "middle"],
				["check", "3", "middle"],
				["note", "4", "end"],
			],
			[
				["eine genaue Frage aufschreiben", "ask", "Ohne Frage weißt du nicht, wonach du suchst."],
				["Stichwörter auswählen und suchen", "key", "Die Stichwörter holst du dir aus der Frage."],
				["prüfen, wer es wann geschrieben hat", "check", "Dafür brauchst du erst einen Treffer."],
				["Antwort und Fundstelle notieren", "note", "Das machst du, wenn du dem Treffer traust."],
			],
			"Mit diesem Weg findest du nicht irgendetwas, sondern eine Antwort.",
		),
	],
	tips: [
		"Wer legt die Öffnungszeiten fest?",
		"Gute Suchwörter stammen aus deiner Frage.",
		"An Feiertagen gilt oft etwas Besonderes. Wer weiß das zuerst?",
	],
	practice: {
		1: [
			tap(
				"date",
				"Welche zwei Angaben brauchst du, um einen Treffer zu prüfen?",
				["wer ihn geschrieben hat", "wie bunt die Seite ist", "von wann er ist", "wie lang er ist"],
				[0, 2],
				"Verfasser und Datum zeigen, ob du der Angabe trauen kannst.",
				"Denk an die beiden Prüffragen.",
			),
		],
		2: [
			choice(
				"conflict",
				"Zwei Seiten nennen verschiedene Zeiten für das Schulfest: der Elternbrief von gestern und ein Beitrag aus dem letzten Jahr. Was gilt?",
				"der Elternbrief, denn er ist aktuell und kommt von der Schule",
				["der ältere Beitrag, denn er stand zuerst da", "die Zeit genau in der Mitte"],
				"Neuer und zuständig: Beides spricht für den Elternbrief.",
			),
			choice(
				"igel",
				"„Welche Igelart lebt bei uns?“ Wo fängst du in der Bücherei an?",
				"im Tierlexikon unter „Igel“",
				["in einem Märchenbuch mit einem Igel", "in der Zeitung von heute"],
				"Ein Lexikon informiert über wirkliche Tiere und ist nach Stichwörtern geordnet.",
			),
			tap(
				"keywords",
				"„Wie alt kann eine Schildkröte werden?“ Welche zwei Suchwörter nimmst du?",
				["Schildkröte", "kann", "Alter", "eine"],
				[0, 2],
				"Tier und Thema reichen. „kann“ und „eine“ stehen in fast jedem Text.",
			),
		],
	},
};

const film: StudioLesson = {
	id: "d5-film",
	scene: "picture",
	picture: filmSet,
	explore: {
		kind: "words",
		slots: [
			["Totale", "Nahaufnahme", "Detailaufnahme"],
			["helles Licht", "wenig Licht"],
			["Vogelstimmen", "lautes Knarren"],
		],
		goal: "a2 b1 c1",
		say: "Uh, unheimlich! Man sieht nur die zitternde Hand, es ist dunkel, und dann knarrt es laut.",
	},
	finalLook: "a2 b1 c1",
	again: "Die zwei Einstellungen noch einmal ansehen",
	headline: "Eine Ente stiehlt allen die Schau",
	hook: "Du führst die Kamera! Zeig nur die zitternde Hand am Türgriff und mach die Szene unheimlich.",
	found:
		"Es ist immer dieselbe Szene am Schuppen. Bild, Licht und Ton entscheiden, wie sie sich anfühlt.",
	pieces: [
		{
			kind: "text",
			title: "Totale: Wo sind wir?",
			text: "Die Totale zeigt viel Umgebung. Du siehst, wo jemand steht und was ringsum ist.",
			look: "a0 b0 c0",
		},
		{
			kind: "text",
			title: "Näher heran",
			text: "Die Nahaufnahme zeigt zum Beispiel ein Gesicht. Die Detailaufnahme zeigt nur einen kleinen Ausschnitt, etwa eine Hand am Griff.",
			look: "a1 b0 c0",
			chips: [[c("subject", "Gesicht", "Nahaufnahme"), c("accusative", "Hand am Griff", "Detailaufnahme")]],
		},
		{
			kind: "text",
			title: "Licht und Ton",
			text: "Helles Licht und Vogelstimmen wirken oft friedlich. Wenig Licht und plötzliches Knarren können unheimlich wirken. Auch Musik und Stille verändern die Stimmung.",
			look: "a0 b1 c1",
		},
		{
			kind: "text",
			title: "Schnitte geben das Tempo vor",
			text: "Bei einem Schnitt springt der Film zum nächsten Bild. Viele schnelle Schnitte wirken hektisch, wenige lassen dir Zeit.",
			chips: [
				[c("verb", "Tür"), c("verb", "Hand"), c("verb", "Auge"), c("verb", "Tür")],
				[c("dative", "der ganze Hof, lange und ruhig")],
			],
		},
		{
			kind: "text",
			title: "So erklärst du eine Wirkung",
			text: "Nenne zuerst das Mittel und die Stelle. Sag dann, wie es wirkt.",
			chips: [[c("place", "Das laute Knarren an der Tür", "Mittel und Stelle"), c("genitive", "lässt mich erschrecken.", "Wirkung")]],
		},
	],
	rounds: [
		place(
			"boxes",
			"Sehen oder hören?",
			"Welches Mittel gehört in welchen Koffer?",
			[
				["shot", "Bildausschnitt", "subject"],
				["light", "Licht", "accusative"],
				["sound", "Ton", "verb"],
			],
			[
				["Detailaufnahme", "shot", "Es geht darum, wie viel du siehst."],
				["Totale", "shot", "Es geht darum, wie viel du siehst."],
				["heller Sonnenschein", "light", "Wie hell ist es im Bild?"],
				["nur eine Taschenlampe leuchtet", "light", "Wie hell ist es im Bild?"],
				["leise Klaviermusik", "sound", "Mach die Augen zu. Was bleibt?"],
				["plötzliche Stille", "sound", "Auch wenn nichts zu hören ist, geht es ums Hören."],
			],
			"Alle Koffer gepackt. Du kannst die Mittel auseinanderhalten.",
		),
		place(
			"rows",
			"Welche Einstellung passt?",
			"Was soll das Publikum sehen? Wähle den Bildausschnitt.",
			[
				["where", "Das Kind steht ganz allein auf einem großen Hof.", "place"],
				["face", "Man sieht dem Gesicht die Freude an.", "genitive"],
				["small", "Ein Schlüssel dreht sich im Schloss.", "accusative"],
			],
			[
				["Totale", "where", "Für den ganzen Hof brauchst du viel Umgebung."],
				["Nahaufnahme", "face", "Ein Gesicht soll das Bild füllen."],
				["Detailaufnahme", "small", "Ein winziger Gegenstand soll ganz groß werden."],
			],
			"Dreimal die passende Einstellung. Kamera läuft!",
		),
		mixer(
			"Jetzt wird es lustig",
			"Plane eine Türszene, über die alle lachen.",
			["1", "2", "3", "4"],
			[
				[
					"Zuerst:",
					[
						["Totale: Mira geht feierlich zur Tür.", "Alle sehen den Hof und warten: Was kommt jetzt?", true],
						["Detailaufnahme: ein Grashalm", "Hier erfährt niemand, wo Mira ist und was sie vorhat."],
					],
				],
				[
					"Dann:",
					[
						["Alles bleibt dunkel.", "So wird die Szene eher unheimlich als lustig."],
						["Die Tür geht auf: eine Ente!", "Damit rechnet niemand.", true],
					],
				],
				[
					"Ton:",
					[
						["Stille, dann ein lautes „Quak!“", "Die Stille macht den Quaker erst richtig lustig.", true],
						["durchgehend lautes Rauschen", "Dann geht der Quaker unter."],
					],
				],
			],
			"Klappe zu! Erst Ruhe, dann die Überraschung: So kann ein Witz im Film funktionieren.",
		),
	],
	tips: [
		"Welche Einstellung zeigt nur einen kleinen Ausschnitt?",
		"Mach die Augen zu. Was bleibt von Einstellung B übrig?",
		"Die Totale zeigt viel Umgebung.",
	],
	practice: {
		1: [
			tap(
				"calm",
				"Welche zwei Mittel lassen eine Szene eher friedlich wirken?",
				["Vogelstimmen", "lautes Knarren", "helles Licht", "viele schnelle Schnitte"],
				[0, 2],
				"Vogelstimmen und helles Licht wirken oft ruhig. Knarren und schnelle Schnitte machen eher unruhig.",
				"Denk an einen sonnigen Morgen im Garten.",
			),
		],
		2: [
			choice(
				"explain",
				"Welche Erklärung nennt Mittel, Stelle und Wirkung?",
				"„Als die Tür aufgeht, wird es ganz still. Das macht mich gespannt.“",
				["„Der Film war spannend.“", "„In dem Film gibt es eine Tür und Stille.“"],
				"Das Mittel ist die Stille, die Stelle ist die Tür, die Wirkung ist Spannung.",
			),
			choice(
				"music",
				"Ein Hund läuft über eine Wiese. Einmal hörst du fröhliche Musik, einmal ein tiefes Brummen. Was ändert sich?",
				"meine Erwartung, was gleich passiert",
				["die Rasse des Hundes", "die Länge der Wiese"],
				"Das Bild ist gleich. Der Ton lässt dich etwas Schönes oder etwas Schlimmes erwarten.",
			),
			choice(
				"race",
				"Ein Wettlauf soll hektisch wirken. Welcher Plan passt?",
				"viele kurze Bilder: Füße, Gesicht, Ziellinie",
				["eine lange Totale von einer leeren Laufbahn", "ein einziges ruhiges Bild von einer Bank"],
				"Schnelle Schnitte zwischen Füßen, Gesicht und Ziel geben der Szene Tempo.",
			),
		],
	},
};

export const LESEN = [
	lesespuren,
	textsorten,
	klang,
	lesetagebuch,
	sachtext,
	medienwahl,
	recherche,
	film,
];
