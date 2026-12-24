// Archiv: Lesen – mit Texten und weiteren Medien umgehen.
import {
	brookAtNight,
	divingBird,
	dogAtTheShed,
	fourTexts,
	groupChat,
	libraryAtNight,
	livingRoom,
	oldDoor,
	searchHits,
	superPen,
	threeSheets,
	twoAfternoons,
} from "../scenes/archiv";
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

const medienzeit: StudioLesson = {
	id: "d5-medienzeit",
	scene: "picture",
	picture: twoAfternoons,
	explore: {
		kind: "slide",
		from: "Montag",
		to: "Dienstag",
		label: "Durch Emres Nachmittage schieben",
		goal: 4,
		stops: [
			"Montag: Emre hört 20 Minuten eine Geschichte.",
			"Danach spielt er 30 Minuten.",
			"Draußen ist es dunkel, und das Heft ist noch leer.",
			"Dienstag: Emre macht zuerst seine Hausaufgaben.",
			"Dann hört er 20 Minuten seine Geschichte. Er ist zufrieden.",
		],
	},
	finalLook: "4",
	again: "Emres Protokoll noch einmal lesen",
	headline: "Erst das Heft, dann die Hörgeschichte",
	hook: "Schieb dich durch Emres Montag und Dienstag. Was ist am Dienstag anders?",
	found:
		"Die Hörgeschichte ist an beiden Tagen gleich lang. Trotzdem fühlt sich der Dienstag besser an.",
	pieces: [
		{
			kind: "text",
			title: "Ein Medienprotokoll",
			text: "Schreib auf, was du nutzt, wofür und wie lange. Notiere auch, wie es dir danach geht.",
			chips: [
				[c("subject", "Hörgeschichte", "Was?"), c("genitive", "ausruhen", "Wofür?")],
				[c("time", "20 Minuten", "Wie lange?"), c("dative", "zufrieden", "Und danach?")],
			],
		},
		{
			kind: "text",
			title: "Zeiten zusammenzählen",
			text: "Eins nach dem anderen zählst du zusammen. Läuft beides gleichzeitig, zählst du die Zeit nur einmal.",
			chips: [
				[c("time", "20 min hören, dann 30 min spielen"), c("fact", "50 min", "zusammen")],
				[c("time", "30 min spielen und dabei hören"), c("fact", "30 min", "zusammen")],
			],
		},
		{
			kind: "text",
			title: "Etwas verändern",
			text: "Du schiebst etwas auf oder wirst müde? Plane eine Pause und ein klares Ende.",
			chips: [[c("verb", "Um 17 Uhr ist Schluss.", "Ende"), c("place", "erst Heft, dann hören", "Reihenfolge")]],
		},
		{
			kind: "text",
			title: "Keine Noten!",
			text: "Ein Protokoll sagt nicht, ob jemand gut oder schlecht ist. Es hilft dir nur beim Entscheiden.",
			look: "4",
		},
	],
	rounds: [
		place(
			"boxes",
			"Emres Protokoll",
			"Sortiere Emres Notizen in die Spalten.",
			[
				["what", "Was?", "subject"],
				["why", "Wofür?", "genitive"],
				["long", "Wie lange?", "time"],
				["after", "Und danach?", "dative"],
			],
			[
				["Hörgeschichte", "what", "Das ist das Medium selbst."],
				["Spiel", "what", "Das ist eine Tätigkeit mit einem Gerät."],
				["ausruhen", "why", "Das ist ein Zweck."],
				["30 Minuten", "long", "Schau auf die Zahl."],
				["müde, Heft leer", "after", "So sieht es hinterher aus."],
			],
			"Vier Spalten, und du siehst den ganzen Nachmittag vor dir.",
		),
		place(
			"rows",
			"Wie viel Zeit ist vergangen?",
			"Rechne genau. Achtung bei „gleichzeitig“!",
			[
				["a", "20 min lesen, dann 30 min spielen", "time"],
				["b", "40 min spielen, dabei Musik", "time"],
				["c", "zweimal 15 min Videos", "time"],
				["d", "10 min Chat, dann 25 min Film", "time"],
			],
			[
				["50 Minuten", "a", "Zähl zusammen, was nacheinander passiert."],
				["40 Minuten", "b", "Die Musik läuft in derselben Zeit mit."],
				["30 Minuten", "c", "Rechne 15 und noch einmal 15."],
				["35 Minuten", "d", "Zähl beide Zeiten zusammen."],
			],
			"Alle Zeiten stimmen, auch die gleichzeitige.",
		),
		mixer(
			"Ein Plan für Mittwoch",
			"Hilf Emre, seinen Nachmittag zu planen.",
			["2", "3", "3", "4"],
			[
				[
					"Zuerst",
					[
						["das Spiel starten.", "Am Montag blieb das Heft danach leer."],
						["die Hausaufgaben machen.", "Dann ist der Kopf frei.", true],
					],
				],
				[
					"Danach",
					[
						["20 Minuten Geschichte hören.", "Eine Pause mit klarer Länge.", true],
						["so lange hören, wie es geht.", "Ohne Ende wird schnell der ganze Abend daraus."],
					],
				],
				[
					"Am Abend",
					[
						["nicht mehr daran denken.", "Dann weiß Emre nicht, ob sein Plan geklappt hat."],
						["kurz aufschreiben, wie es war.", "So merkt er, was ihm guttut.", true],
					],
				],
			],
			"Ein Plan, den Emre am Abend prüfen kann.",
		),
	],
	tips: [
		"Die Zahl der Geräte sagt nicht, wie es dir geht.",
		"„Nacheinander“ heißt: Du zählst zusammen.",
		"Was war am Montag das Problem? Schau auf das Heft.",
	],
	practice: {
		1: [
			choice(
				"same",
				"Mira hört 30 Minuten Musik und malt dabei. Wie viel Zeit ist vergangen?",
				"30 Minuten",
				["60 Minuten", "15 Minuten"],
				"Beides passiert gleichzeitig. Du zählst die Zeit nur einmal.",
				"Achte auf das Wort „dabei“.",
			),
		],
		2: [
			tap(
				"rule",
				"Welche zwei Regeln kannst du am Abend prüfen?",
				["Ich höre um 18 Uhr auf.", "Ich nutze weniger.", "Nach jedem Video mache ich eine Pause.", "Ich passe irgendwie auf."],
				[0, 2],
				"Uhrzeit und Pause kann man nachprüfen. „Weniger“ und „irgendwie“ sind zu ungenau.",
			),
			choice(
				"purpose",
				"Jo schaut 20 Minuten ein Video, um Origami zu falten. Lina schaut 20 Minuten, weil ihr langweilig ist. Was vergleichst du?",
				"den Zweck und wie es beiden danach geht",
				["nur die Minuten, denn die sind gleich", "welches Kind besser ist"],
				"Gleiche Zeit, anderer Zweck. Ein Protokoll bewertet keine Kinder.",
			),
			choice(
				"tired",
				"Im Protokoll steht dreimal: „Film bis 21:30 Uhr, morgens müde.“ Welche Änderung passt?",
				"früher anfangen und um 20 Uhr aufhören",
				["am Morgen einen Film schauen", "den Film ohne Ton ansehen"],
				"Das Problem ist die späte Uhrzeit. Genau dort setzt die Änderung an.",
			),
		],
	},
};

const chat: StudioLesson = {
	id: "d5-chat",
	scene: "picture",
	picture: groupChat,
	explore: {
		kind: "choose",
		options: [
			{
				text: "Foto weiterschicken",
				say: "Jetzt ist es überall. Niemand kann es mehr zurückholen.",
			},
			{
				text: "Mitlachen",
				say: "Jo liest jedes „Haha“ und fühlt sich ganz allein.",
			},
			{
				text: "„Stopp! Jo will das nicht.“",
				say: "Ein Satz, und Jo ist nicht mehr allein.",
			},
		],
	},
	finalLook: "3",
	again: "Den Chat noch einmal lesen",
	headline: "Ein Satz stoppt den Spaß auf Jos Kosten",
	hook: "„Schick das Foto an alle!“ Jo hat Nein gesagt. Was bewirkt deine Antwort?",
	found:
		"Im Chat siehst du kein Gesicht. Trotzdem sitzt am anderen Ende ein Mensch.",
	pieces: [
		{
			kind: "text",
			title: "Ohne Stimme und Gesicht",
			text: "Eine Kurznachricht kann man falsch verstehen. War das ehrlich oder spöttisch? Frag nach, bevor du dich ärgerst.",
			chips: [
				[c("plain", "Das war ja toll!", "ehrlich oder spöttisch?")],
				[c("dative", "Meinst du den Vortrag?", "nachfragen")],
			],
		},
		{
			kind: "text",
			title: "Was anderen gehört",
			text: "Fotos, Namen, private Nachrichten und Telefonnummern von anderen teilst du nur, wenn sie es erlauben.",
			chips: [[c("verb", "Foto"), c("verb", "Name"), c("verb", "Nachricht"), c("verb", "Nummer")]],
		},
		{
			kind: "text",
			title: "Wenn es nicht aufhört",
			text: "Wird jemand immer wieder angegriffen? Mach nicht mit. Hol Hilfe bei einer erwachsenen Person, der du vertraust.",
			look: "3",
		},
		{
			kind: "text",
			title: "An eine Lehrkraft schreiben",
			text: "Hier brauchst du eine Anrede, ein klares Anliegen und einen Gruß.",
			chips: [
				[c("start", "Liebe Frau Aydin,", "Anrede")],
				[c("middle", "in unserem Chat wird Jo geärgert. Können Sie helfen?", "Anliegen")],
				[c("end", "Viele Grüße von Mira", "Gruß")],
			],
		},
	],
	rounds: [
		mark(
			"chat",
			"Wer hilft Jo?",
			"Markiere die drei Nachrichten, die Jo unterstützen.",
			[
				["Schick das Foto an alle!", "Das macht es für Jo schlimmer."],
				["Jo hat Nein gesagt.", "Ja. Hier nimmt jemand Jos Wunsch ernst.", true],
				["War doch nur Spaß.", "Für Jo ist es kein Spaß. Das Nein gilt."],
				["Lösch es bitte wieder.", "Ja. Das Foto soll verschwinden.", true],
				["Haha, stell dich nicht so an.", "Das verletzt Jo noch einmal."],
				["Jo, sollen wir zusammen zu Frau Aydin gehen?", "Ja. Gemeinsam Hilfe holen macht es leichter.", true],
			],
			"Drei Nachrichten, und Jo steht nicht mehr allein da.",
		),
		place(
			"boxes",
			"Darf das weiter?",
			"Was darfst du teilen, ohne zu fragen?",
			[
				["ok", "darf ich teilen", "dative"],
				["ask", "erst fragen!", "verb"],
			],
			[
				["mein selbst gemaltes Bild", "ok", "Es gehört dir."],
				["Schulbeginn: 8 Uhr", "ok", "Das darf jeder wissen."],
				["ein Foto von Jo", "ask", "Wer ist auf dem Foto zu sehen?"],
				["Linas Telefonnummer", "ask", "Wem gehört die Nummer?"],
				["was Emre mir heimlich erzählt hat", "ask", "Emre hat es nur dir anvertraut."],
			],
			"Was andere betrifft, entscheiden die anderen.",
		),
		place(
			"steps",
			"Eine Bitte um Hilfe",
			"Baue Miras Nachricht an Frau Aydin.",
			[
				["hi", "Anrede", "start"],
				["what", "Was ist los?", "middle"],
				["wish", "Bitte", "middle"],
				["bye", "Gruß", "end"],
			],
			[
				["Liebe Frau Aydin,", "hi", "So beginnt eine Nachricht."],
				["in unserem Chat wird Jo seit Tagen beleidigt.", "what", "Damit versteht Frau Aydin, worum es geht."],
				["Können wir morgen mit Ihnen sprechen?", "wish", "Das möchte Mira erreichen."],
				["Viele Grüße von Mira", "bye", "So endet eine Nachricht."],
			],
			"Klar und höflich. Frau Aydin weiß sofort, was los ist.",
		),
	],
	tips: [
		"Jo hat Nein gesagt. Das genügt.",
		"Welche Antwort würde dir an Jos Stelle helfen?",
		"Mehrdeutig heißt: Man kann es verschieden verstehen.",
	],
	practice: {
		1: [
			choice(
				"clear",
				"Emre schreibt: „Na super.“ Du weißt nicht, wie er das meint. Was schreibst du?",
				"„Freust du dich oder ärgerst du dich?“",
				["„Dann lass es halt!“", "„Du bist immer so gemein.“"],
				"Die Frage klärt, was gemeint ist. Die anderen Antworten machen gleich einen Streit daraus.",
				"Frag nach, statt zu raten.",
			),
		],
		2: [
			choice(
				"witness",
				"In der Gruppe wird Lina jeden Tag ausgelacht. Was hilft ihr am meisten?",
				"nicht mitmachen, ihr schreiben und eine erwachsene Person einweihen",
				["die Gruppe stumm schalten und nichts sagen", "genauso gemein zurückschreiben"],
				"Lina braucht Unterstützung. Hilfe holen ist kein Petzen.",
			),
			tap(
				"teacher",
				"„Hey, wann ist die Probe, brauch das schnell.“ Was fehlt in der Nachricht an die Lehrerin?",
				["eine Anrede mit Namen", "ein lustiges Bild", "ein Gruß am Ende", "drei Ausrufezeichen"],
				[0, 2],
				"Anrede und Gruß gehören dazu. Dann klingt auch die Frage freundlich.",
			),
			choice(
				"group",
				"Vom Klassenfest gibt es ein Gruppenfoto mit acht Kindern. Du willst es in den Chat stellen. Was machst du zuerst?",
				"alle fragen, die darauf zu sehen sind",
				["die Kinder fragen, die ich mag", "es posten und abwarten, ob sich jemand beschwert"],
				"Jedes Kind auf dem Foto entscheidet für sich selbst.",
			),
		],
	},
};

const werbung: StudioLesson = {
	id: "d5-werbung",
	scene: "picture",
	picture: superPen,
	explore: {
		kind: "finds",
		spots: [
			{
				id: "star",
				x: 236,
				y: 210,
				r: 104,
				label: "Den Stern antippen",
				ask: "Der Stern",
				answer: "zieht deinen Blick an.",
			},
			{
				id: "word",
				x: 560,
				y: 84,
				r: 62,
				label: "Das Wort genial antippen",
				ask: "„Genial“",
				answer: "soll ein gutes Gefühl machen.",
			},
			{
				id: "ink",
				x: 482,
				y: 318,
				r: 52,
				label: "Blaue Tinte antippen",
				ask: "Blaue Tinte",
				answer: "kannst du nachprüfen.",
			},
			{
				id: "price",
				x: 676,
				y: 318,
				r: 54,
				label: "Den Preis antippen",
				ask: "3 Euro",
				answer: "kannst du auch nachprüfen.",
			},
		],
	},
	finalLook: "0 star word ink price",
	again: "Die Anzeige noch einmal lesen",
	headline: "Ein Stift macht noch kein Genie",
	hook: "Was glitzert denn da? Tippe an, womit dich die Anzeige einfangen will.",
	found:
		"Vier Fundstücke, aber nur zwei sagen etwas über den Stift. Der Rest soll dich beeindrucken.",
	pieces: [
		{
			kind: "text",
			title: "Was Werbung will",
			text: "Du sollst etwas kaufen, ausprobieren oder gut finden. Große Schrift, Bild und Spruch lenken deine Aufmerksamkeit.",
			chips: [[c("verb", "Schrift"), c("accusative", "Bild"), c("genitive", "Spruch")]],
		},
		{
			kind: "text",
			title: "Wörter, die aufwerten",
			text: "Adjektive wie „einzigartig“ oder „genial“ lassen den Stift toll klingen. Sie beweisen nichts.",
			chips: [
				[c("genitive", "der einzigartige Superstift", "Versprechen")],
				[c("fact", "ein blauer Stift", "Beschreibung")],
			],
		},
		{
			kind: "text",
			title: "Die Prüffrage",
			text: "Kann ich das nachprüfen? Tinte und Preis: ja. „Damit wirst du ein Genie“: nein.",
			chips: [
				[c("fact", "blaue Tinte", "prüfbar"), c("fact", "3 Euro", "prüfbar")],
				[c("guess", "für echte Genies", "nur ein Gefühl")],
			],
		},
	],
	rounds: [
		place(
			"boxes",
			"Glitzer oder Tatsache?",
			"Welche Aussagen kannst du nachprüfen?",
			[
				["fact", "prüfbar", "fact"],
				["glitter", "Glitzer", "guess"],
			],
			[
				["48 Seiten", "fact", "Das kannst du nachzählen."],
				["kostet 2 Euro", "fact", "Das steht auf dem Preisschild."],
				["wasserfester Umschlag", "fact", "Ein Tropfen Wasser zeigt es dir."],
				["das coolste Heft der Welt", "glitter", "Wer hat das gemessen?"],
				["macht Schule zum Abenteuer", "glitter", "Wie willst du das nachprüfen?"],
				["für echte Champions", "glitter", "Was sagt das über das Heft?"],
			],
			"Drei Tatsachen, dreimal Glitzer.",
		),
		place(
			"rows",
			"Welches Mittel ist das?",
			"Ordne die Teile der Anzeige zu.",
			[
				["eye", "zieht den Blick an", "accusative"],
				["rhyme", "bleibt im Ohr", "genitive"],
				["adj", "wertet auf", "verb"],
				["info", "informiert", "fact"],
			],
			[
				["leuchtender Stern", "eye", "Den siehst du als Erstes."],
				["„Superstift, der immer trifft!“", "rhyme", "Sprich es laut. Hörst du den Reim?"],
				["„einzigartig“", "adj", "Dieses Adjektiv lässt den Stift besonders klingen."],
				["„blaue Tinte“", "info", "Das beschreibt den Stift wirklich."],
			],
			"Du kennst jetzt die Tricks.",
		),
		mark(
			"text",
			"Die ehrliche Anzeige",
			"Markiere die drei Teile, die in einer ehrlichen Anzeige bleiben dürfen.",
			[
				["Trinkflasche aus Metall", "Ja. Das kann man sehen.", true],
				["Der Durstlöscher deines Lebens!", "Das ist Glitzer. Was erfährst du über die Flasche?"],
				["Fasst einen halben Liter", "Ja. Das kann man nachmessen.", true],
				["Damit gewinnst du jedes Spiel!", "Das kann keine Flasche."],
				["In Rot und Grün", "Ja. Das kann man sehen.", true],
				["Alle werden dich beneiden!", "Hier soll ein Gefühl verkaufen."],
			],
			"Kurz, klar und ehrlich.",
		),
	],
	tips: [
		"Welche Angabe könntest du mit einem Blatt Papier testen?",
		"Aufwerten heißt: etwas besser klingen lassen.",
		"Was siehst du als Erstes, wenn du die Anzeige anschaust?",
	],
	practice: {
		1: [
			tap(
				"adj",
				"„Der weltbeste Rucksack: 20 Liter, zwei Fächer, einfach magisch!“ Welche zwei Teile sind Glitzer?",
				["weltbeste", "20 Liter", "zwei Fächer", "einfach magisch"],
				[0, 3],
				"Liter und Fächer kannst du nachprüfen. „Weltbeste“ und „magisch“ nicht.",
				"Was kannst du messen oder zählen? Das ist kein Glitzer.",
			),
		],
		2: [
			choice(
				"star",
				"In einer Anzeige trinkt eine berühmte Sportlerin Saft. Was soll das bewirken?",
				"Du sollst den Saft mit ihrem Erfolg verbinden.",
				["Es beweist, dass der Saft schnell macht.", "Es zeigt, wie viel Obst im Saft ist."],
				"Das Gefühl springt vom Star auf das Produkt über. Ein Beweis ist das nicht.",
			),
			choice(
				"honest",
				"Du wirbst ehrlich für ein Heft. Welcher Satz enthält ein Adjektiv und eine prüfbare Angabe?",
				"„Ein praktisches Heft mit 32 linierten Seiten.“",
				["„Das Heft, das dein Leben verändert.“", "„Kauf es, kauf es, kauf es!“"],
				"„Praktisch“ wirbt, und die 32 Seiten kann jeder nachzählen.",
			),
			choice(
				"free",
				"„Nur noch heute!“ steht über einem Angebot. Was ist der Trick?",
				"Du sollst dich schnell entscheiden, ohne nachzudenken.",
				["Du sollst dir viel Zeit lassen.", "Du sollst den Preis vergleichen."],
				"Zeitdruck verhindert, dass du in Ruhe prüfst.",
			),
		],
	},
};

const realitaet: StudioLesson = {
	id: "d5-realitaet",
	scene: "picture",
	picture: libraryAtNight,
	explore: {
		kind: "slide",
		from: "Tag",
		to: "Nacht",
		label: "Vom Tag in die Nacht schieben",
		goal: 3,
		stops: [
			"Am Tag leiht Mira in der Stadtbücherei ein Buch aus.",
			"Am Abend ist niemand mehr da.",
			"Nachts springt ein Drache aus seinem Buch.",
			"Er liest Gedanken und räumt die Regale mit Zauberei auf.",
		],
	},
	finalLook: "3",
	again: "Die Serienidee noch einmal lesen",
	headline: "Der Drache aus Regal vier",
	hook: "Schieb die Bücherei langsam in die Nacht. Ab wann kann das nicht mehr wirklich sein?",
	found:
		"Der Ort bleibt derselbe. Nur was dort passiert, wird unmöglich.",
	pieces: [
		{
			kind: "text",
			title: "Echter Ort, erfundene Handlung",
			text: "Eine erfundene Geschichte kann an einem wirklichen Ort spielen. Deshalb ist noch nicht alles darin wahr.",
			look: "2",
		},
		{
			kind: "text",
			title: "Prüfe jeden Teil einzeln",
			text: "Frag dich bei jedem Satz: Ist das möglich, ist es erfunden, oder weiß ich es noch nicht?",
			chips: [
				[c("fact", "Ein Zug fährt nach München.", "möglich")],
				[c("guess", "Der Zug spricht mit den Kindern.", "erfunden")],
				[c("plain", "Er kommt um 8 Uhr an.", "nachprüfen")],
			],
		},
		{
			kind: "text",
			title: "Echt aussehende Bilder",
			text: "Filme können Drachen zeigen, die ganz echt aussehen. Eine Tatsache wird daraus nicht.",
			look: "3",
		},
	],
	rounds: [
		place(
			"boxes",
			"Möglich, erfunden oder nachprüfen?",
			"Sortiere die Sätze aus der Serie.",
			[
				["real", "möglich", "fact"],
				["magic", "erfunden", "guess"],
				["check", "nachprüfen", "plain"],
			],
			[
				["Ein Kind geht in die Bücherei.", "real", "Das hast du vielleicht selbst schon getan."],
				["Jemand liest am Fenster.", "real", "Das könnte heute noch passieren."],
				["Ein Drache springt aus dem Buch.", "magic", "Buchfiguren bleiben in Wirklichkeit im Buch."],
				["Die Regale räumen sich selbst auf.", "magic", "Dafür bräuchte es Zauberei."],
				["Die Bücherei hat samstags offen.", "check", "Das kann stimmen oder nicht. Wer weiß es?"],
			],
			"Drei Fächer statt nur „wahr“ und „falsch“.",
		),
		mark(
			"text",
			"Finde die Grenze",
			"Markiere die drei Stellen, die nicht wirklich passieren können.",
			[
				["Lina wartet an der Haltestelle.", "Das ist möglich. Lies weiter."],
				["Es regnet.", "Das ist möglich. Lies weiter."],
				["Der Bus gähnt laut", "Ja. Busse werden nicht müde.", true],
				["und klappt seine Flügel aus.", "Ja. Kein Linienbus hat Flügel.", true],
				["Lina steigt ein und setzt sich.", "Das ist möglich. Lies weiter."],
				["„Zum Mond, bitte“, sagt sie.", "Das kann man wirklich sagen, auch wenn es seltsam klingt."],
				["Drei Minuten später landen sie dort.", "Ja. So schnell kommt niemand zum Mond.", true],
			],
			"Möglich und unmöglich stehen direkt nebeneinander.",
		),
		mixer(
			"Schreib die nächste Folge",
			"Ein echter Ort und dann etwas Unmögliches. Wähle passend.",
			["0", "1", "2", "3"],
			[
				[
					"Echter Ort:",
					[
						["im Schloss unter dem Meer", "Den gibt es nur im Märchen. Gesucht ist ein wirklicher Ort."],
						["in der Turnhalle", "Turnhallen gibt es wirklich.", true],
					],
				],
				[
					"Möglicher Anfang:",
					[
						["Emre sucht seinen Schuh.", "Das kann jeden Tag passieren.", true],
						["Emre fliegt durch die Wand.", "Das kommt zu früh. Am Anfang soll alles möglich sein."],
					],
				],
				[
					"Unmögliches Ereignis:",
					[
						["Der Schuh liegt im Regal.", "Das ist leider sehr möglich."],
						["Der Schuh antwortet ihm.", "Jetzt beginnt die Fantasie.", true],
					],
				],
			],
			"Eine gute Mischung: echt genug zum Vorstellen, erfunden genug zum Staunen.",
		),
	],
	tips: [
		"Was davon könntest du morgen wirklich sehen?",
		"Möglich heißt: Es könnte so geschehen.",
		"Eine Serie erzählt etwas. Wer gibt dir eine sichere Auskunft?",
	],
	practice: {
		1: [
			tap(
				"fiction",
				"Welche zwei Teile sind erfunden?",
				["ein Zirkus in der Stadt", "ein Elefant, der rechnen und reden kann", "Popcorn am Eingang", "ein Zelt, das nachts davonläuft"],
				[1, 3],
				"Zirkus und Popcorn gibt es wirklich. Reden kann kein Elefant, und Zelte laufen nicht.",
				"Such, was in Wirklichkeit niemand tun kann.",
			),
		],
		2: [
			choice(
				"photo",
				"Du siehst ein Bild: Ein Hai schwimmt durch eine Einkaufsstraße. Es sieht echt aus. Was denkst du?",
				"Das Bild kann gemacht sein. Ich prüfe, woher es kommt.",
				["Es sieht echt aus, also stimmt es.", "Haie gibt es gar nicht."],
				"Bilder lassen sich verändern. Haie gibt es, aber die Quelle musst du prüfen.",
			),
			choice(
				"mix",
				"„In München steht ein Turm. Um Mitternacht steigt er von seinem Sockel und tanzt.“ Was stimmt?",
				"Der Ort ist möglich, das Tanzen ist erfunden.",
				["Alles ist erfunden, auch München.", "Alles ist möglich, denn München gibt es."],
				"Prüfe jeden Teil einzeln: Stadt und Turm können echt sein, das Tanzen nicht.",
			),
			choice(
				"unknown",
				"„In dieser Bücherei stehen 40 000 Bücher.“ In welches Fach gehört der Satz?",
				"nachprüfen, denn die Zahl könnte stimmen",
				["erfunden, denn die Zahl ist groß", "möglich, also ist sie wahr"],
				"Möglich heißt noch nicht wahr. Die Bücherei kennt die richtige Zahl.",
			),
		],
	},
};

const hoerspiel: StudioLesson = {
	id: "d5-hoerspiel",
	scene: "picture",
	picture: oldDoor,
	explore: {
		kind: "words",
		slots: [
			"Schritte:",
			["langsam …", "schnell!"],
			"Dann:",
			["Knarr …", "Haha!"],
			"Zum Schluss:",
			["leises Miau", "fröhliches Miau"],
		],
		goal: "a1 b1 c1",
		say: "Dieselbe Tür, dieselbe Katze. Aber jetzt ist es zum Lachen!",
	},
	finalLook: "a0 b0 c0",
	again: "Die beiden Tonpläne noch einmal lesen",
	headline: "Knarr … Miau!",
	hook: "Die Szene klingt unheimlich. Tausche die Geräusche aus, bis sie komisch wird.",
	found:
		"Die Handlung ist gleich geblieben. Nur der Ton hat aus Grusel Spaß gemacht.",
	pieces: [
		{
			kind: "text",
			title: "Vier Werkzeuge",
			text: "Ein Hörspiel erzählt mit Stimmen, Geräuschen, Musik und Pausen. Bilder gibt es nur im Kopf.",
			chips: [
				[c("subject", "Stimme"), c("accusative", "Geräusch"), c("genitive", "Musik"), c("time", "Pause")],
			],
		},
		{
			kind: "text",
			title: "Geräusche zeigen den Ort",
			text: "Knarrt es, sehen alle eine alte Tür. Überleg: Was müssen die anderen unbedingt hören?",
			chips: [
				[c("accusative", "Knarr …", "alte Tür"), c("accusative", "Platsch!", "Schwimmbad"), c("accusative", "Ding-dong", "Haustür")],
			],
		},
		{
			kind: "text",
			title: "Zweimal dieselbe Tür",
			text: "Langsame Schritte und eine Pause machen Spannung. Schnelle Schritte und ein Lachen machen Spaß.",
			look: "a0 b0 c0",
		},
		{
			kind: "text",
			title: "Und im Buch?",
			text: "Auf Papier hört niemand etwas knarren. Dort brauchst du Wörter, die Ort und Stimmung beschreiben.",
			chips: [
				[c("accusative", "Knarr …", "Hörspiel")],
				[c("place", "Die alte Tür öffnete sich nur langsam.", "Buch")],
			],
		},
	],
	rounds: [
		place(
			"boxes",
			"Zwei Tonpläne",
			"Welche Töne passen zu welcher Stimmung?",
			[
				["dark", "unheimlich", "genitive"],
				["fun", "komisch", "accusative"],
			],
			[
				["langsame Schritte", "dark", "So geht jemand, der sich fürchtet."],
				["eine lange Pause", "dark", "In der Stille wartet man auf etwas."],
				["leises „Wer ist da?“", "dark", "So flüstert jemand im Dunkeln."],
				["helles Lachen", "fun", "Danach fürchtet sich niemand mehr."],
				["hüpfende Schritte", "fun", "So geht jemand mit guter Laune."],
				["eine Tröte", "fun", "Stell dir vor, wie das in der Szene klingt."],
			],
			"Zwei Stimmungen, sauber getrennt.",
		),
		place(
			"rows",
			"Was hört man da?",
			"Welches Geräusch macht welchen Ort hörbar?",
			[
				["pool", "im Schwimmbad", "subject"],
				["wood", "im Wald", "dative"],
				["school", "im Klassenzimmer", "accusative"],
				["street", "an der Straße", "place"],
			],
			[
				["Platschen und Hall", "pool", "Hier ist Wasser im Spiel."],
				["Rascheln und Vogelrufe", "wood", "Hier liegen Blätter am Boden."],
				["Stühlerücken und Gong", "school", "Hier beginnt gleich eine Stunde."],
				["Motoren und eine Klingel", "street", "Hier fahren Autos und Räder."],
			],
			"Augen zu, und trotzdem weiß jeder, wo man ist.",
		),
		mixer(
			"Regie für die Gruselfassung",
			"Gib Nuri drei genaue Anweisungen.",
			["a1 b1 c1", "a0 b1 c1", "a0 b0 c1", "a0 b0 c0"],
			[
				[
					"Schritte:",
					[
						["irgendwie gehen", "Wie denn? Nuri braucht eine genaue Anweisung."],
						["langsam, immer leiser", "Das kann Nuri sofort ausprobieren.", true],
					],
				],
				[
					"Tür:",
					[
						["knarren, dann drei Sekunden still", "Die Pause macht die Spannung.", true],
						["zuknallen und loslachen", "Das passt besser zur komischen Fassung."],
					],
				],
				[
					"Katze:",
					[
						["laut wie ein Löwe", "Dann merkt niemand mehr, dass es eine Katze ist."],
						["ein ganz leises Miauen", "Erst Gänsehaut, dann Erleichterung.", true],
					],
				],
			],
			"Man hört die Gänsehaut. Nimm die Szene doch einmal auf.",
		),
	],
	tips: [
		"Beim Hören gibt es kein Bild. Was bleibt?",
		"Lies dir beide Tonpläne leise vor.",
		"Konkret heißt: Man weiß, welche Stelle gemeint ist.",
	],
	practice: {
		1: [
			tap(
				"tension",
				"Welche zwei Mittel machen eine Kellerszene spannender?",
				["ein tropfender Wasserhahn", "ein fröhliches Lied", "eine Pause vor dem Lichtschalter", "lautes Kichern"],
				[0, 2],
				"Einzelne Tropfen und eine Pause lassen die Zuhörenden lauschen.",
				"Was macht die Szene leise und unsicher?",
			),
		],
		2: [
			choice(
				"print",
				"Im Hörspiel hört man: „Hui, platsch, brrr!“ Wie sagst du es in einem Buch?",
				"„Lina sprang vom Steg ins eiskalte Wasser.“",
				["„Lina machte ein Geräusch.“", "„Hui, platsch, brrr!“ genügt."],
				"Im Buch müssen Wörter den Ort und die Handlung zeigen.",
			),
			choice(
				"voice",
				"Der Satz „Du bist ja schon da“ soll enttäuscht klingen. Welche Anweisung passt?",
				"langsam sprechen und am Ende leiser werden",
				["hoch und schnell sprechen", "den Satz singen"],
				"Eine Stimme, die absinkt, klingt nicht nach Freude.",
			),
			choice(
				"order",
				"Schritte – ? – „Miau“. Womit wird die Szene komisch statt unheimlich?",
				"mit einem lauten Niesen",
				["mit langer Stille", "mit leisem Knarren"],
				"Das Niesen überrascht und passt nicht zum Schleichen. Darüber lacht man.",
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
	medienzeit,
	chat,
	werbung,
	realitaet,
	hoerspiel,
];
