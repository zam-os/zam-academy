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
import { c, choice, mark, mixer, place, tap, write } from "./make";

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
			leads: true,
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
			leads: true,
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
	own: tap(
		"where",
		"Welche Stelle beantwortet die Frage „Wo gebe ich mein Buch ab?“",
		["Dienstag:", "Bücher", "in der Aula", "abgeben."],
		[2],
		"„Wo“ fragt nach dem Ort. Der Ort ist die Aula.",
		"Such einen Ort, keinen Tag.",
	),
	bonus: [
		choice(
			"dry",
			"„Der Bach war versiegt. Der Boden darin war staubig und rissig.“\nWas heißt „versiegt“?",
			"Er führte kein Wasser mehr.",
			["Er war zugefroren.", "Er war schmutziger als sonst."],
			"Staubig und rissig wird der Boden nur ohne Wasser. Bei Frost wäre dort Eis, und schmutziges Wasser wäre immer noch nass.",
			"Lies den zweiten Satz genau. Wie fühlt sich der Boden an?",
		),
		tap(
			"open",
			"„Am Freitag zeigt die Klasse 5b ihr Theaterstück.“\nWelche zwei Fragen bleiben offen?",
			[
				"Welche Klasse spielt?",
				"Um wie viel Uhr geht es los?",
				"An welchem Tag ist es?",
				"Was kostet der Eintritt?",
			],
			[1, 3],
			"Uhrzeit und Eintritt fehlen. Klasse und Tag stehen im Satz: die 5b, am Freitag.",
			"Leg den Finger auf die Stelle, die antwortet. Bei zwei Fragen gibt es keine.",
		),
	],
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
	own: choice(
		"lesson",
		"Die Krähe prahlt und verliert ihr Futter. Welche Lehre passt?",
		"Wer nur mit sich angibt, übersieht leicht etwas Wichtiges.",
		["Krähen fressen gern Nüsse.", "Füchse können nicht fliegen."],
		"Eine Lehre gilt auch für Menschen. Die beiden anderen Sätze sind Sachinformationen.",
		"Welcher Satz könnte auch einem Menschen helfen?",
	),
	bonus: [
		tap(
			"strays",
			"In einen Sachtext über Füchse sind zwei Sätze aus einer Fabel geraten. Welche?",
			[
				"Füchse fressen Mäuse und Beeren.",
				"„Ich bin klüger als ihr alle“, sagte der Fuchs.",
				"Ihre Jungen kommen im Frühjahr zur Welt.",
				"Da schämte sich der Fuchs und teilte seine Beute.",
			],
			[1, 3],
			"Ein Fuchs, der prahlt oder sich schämt, verhält sich wie ein Mensch. Das gehört in eine Fabel. Nahrung und Junge beschreiben wirkliche Füchse.",
			"Wo benimmt sich der Fuchs wie ein Mensch?",
		),
		choice(
			"stag",
			"„Ein sprechender Hirsch gab der Müllerstochter drei Aufgaben. Als sie alle gelöst hatte, wurde er ein Prinz.“\nWarum ist das eher ein Märchen als eine Fabel?",
			"Es gibt Prüfungen und eine Verwandlung.",
			[
				"Ein Tier spricht, und das gibt es nur im Märchen.",
				"In einer Fabel kommen nie Menschen vor.",
			],
			"Prüfungen und Wunder wie die Verwandlung sind typisch für Märchen. Auch in Fabeln sprechen Tiere, und Menschen können dort ebenfalls vorkommen.",
			"Welche Merkmale von Märchen kennst du? Such zwei davon im Text.",
		),
	],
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
			leads: true,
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
	own: tap(
		"verse",
		"„Klack! Ein Kiesel springt und lacht,\ndann wird es still in dieser Nacht.“\nTippe die zwei Reimwörter an.",
		["Klack", "lacht", "still", "Nacht"],
		[1, 3],
		"„lacht“ und „Nacht“ klingen vom a an gleich.",
		"Schau auf die letzten Wörter der beiden Verse.",
	),
	bonus: [
		write(
			"rhyme",
			"„Der Regen trommelt auf das Dach.\nKein Kind schläft ein, sie sind noch …“\nWelches Reimwort fehlt?",
			["wach"],
			"„Wach“ reimt sich auf „Dach“ und passt zum Sinn: Wer nicht schläft, ist wach.",
			"Das Wort reimt sich auf „Dach“ und ist das Gegenteil von „schlafend“.",
		),
		choice(
			"effect",
			"„Alles schläft.\nRumms!\nAlles wach.“\nWie wirkt das Wort „Rumms“?",
			"Es schreckt auf, weil es zuvor ganz ruhig war.",
			[
				"Es beruhigt, weil es allein in einer Zeile steht.",
				"Es macht die Strophe rund, weil es sich reimt.",
			],
			"Der Gegensatz macht die Wirkung: erst Stille, dann ein lautes Geräusch. „Rumms“ reimt sich hier auf kein anderes Wort.",
			"Lies die drei Zeilen laut. Was passiert bei „Rumms“?",
		),
	],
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
			leads: true,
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
	own: tap(
		"own",
		"Tippe die zwei Sätze an, die einen Eindruck zeigen.",
		["Ich musste laut lachen.", "Der Hund bellt.", "Das Kapitel war mir zu lang.", "Amira geht in den Garten."],
		[0, 2],
		"Lachen und „zu lang“ sagen etwas über dich als Leserin oder Leser.",
		"In welchen Sätzen geht es um dich?",
	),
	bonus: [
		choice(
			"recommend",
			"Welche Empfehlung ist gut begründet?",
			"„Lies es, wenn du Tiere magst. Im ersten Kapitel wartet Amira eine Stunde neben dem Hund.“",
			[
				"„Lies es, wenn du Tiere magst. Ich finde das Buch einfach super, und meine Schwester auch.“",
				"„Lies es, denn am Ende bleibt der Hund für immer bei Amira.“",
			],
			"Das Beispiel aus dem ersten Kapitel zeigt, warum das Buch zu Tierfreunden passt. „Einfach super“ ist kein Beispiel, und das Ende verrätst du nicht.",
			"Eine gute Empfehlung nennt ein Beispiel und verrät nicht das Ende.",
		),
		choice(
			"event",
			"„Kapitel 3: Ich war richtig aufgeregt, weil es so spannend war.“\nWas fehlt diesem Eintrag?",
			"das Ereignis, das spannend war",
			["die Fundstelle, also das Kapitel", "der eigene Eindruck beim Lesen"],
			"Ohne das Ereignis weißt du später nicht mehr, was dich gefesselt hat. Die Fundstelle „Kapitel 3“ und dein Eindruck stehen schon da.",
			"Such im Eintrag: Fundstelle, Ereignis, Eindruck. Was findest du nicht?",
		),
	],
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
	own: choice(
		"fun",
		"„Wenigstens spare ich mir damit die Hanteln.“\nWozu steht der Satz in der Schülerzeitung?",
		"Er soll zum Schmunzeln bringen.",
		["Er soll Hanteln verkaufen.", "Er soll den Termin ändern."],
		"Ein Buch mit 400 Seiten ist schwer. Aus dieser Übertreibung entsteht der Witz.",
		"Stell dir vor, wie jemand mit dem dicken Buch turnt.",
	),
	bonus: [
		tap(
			"rows",
			"Montag – Chor – Raum\u00a03 – 14\u00a0Uhr\nMittwoch – Theater – Aula – 15\u00a0Uhr\nDonnerstag – Schach – Raum\u00a03 – 15\u00a0Uhr\nWelche zwei Aussagen stimmen?",
			[
				"Raum 3 wird an zwei Tagen gebraucht.",
				"Chor und Schach beginnen zur gleichen Zeit.",
				"Theater und Schach beginnen zur gleichen Zeit.",
				"Am Donnerstag ist die Aula belegt.",
			],
			[0, 2],
			"Raum 3 steht bei Montag und bei Donnerstag. Theater und Schach beginnen beide um 15 Uhr, der Chor schon um 14 Uhr. Die Aula ist am Mittwoch belegt.",
			"Vergleiche die Zeilen miteinander: zuerst die Räume, dann die Uhrzeiten.",
		),
		choice(
			"purpose",
			"„Unser Pausenhof hat nur eine einzige Bank. Das reicht nicht für 300 Kinder.“\nWelche Absicht hat der Text?",
			"Er kritisiert etwas und nennt einen Grund.",
			[
				"Er informiert nur darüber, wie viele Bänke es gibt.",
				"Er fordert alle auf, eine Bank zu bauen.",
			],
			"„Das reicht nicht“ zeigt die Kritik, und die Zahlen begründen sie. Eine Aufforderung wie „Baut mit!“ steht nicht da.",
			"Achte auf „nur“ und „reicht nicht“.",
		),
	],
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
	own: tap(
		"criteria",
		"Welche zwei Angaben helfen dir, wenn du nur 20 Minuten Zeit hast?",
		["Dauer", "Farbe des Covers", "Beginn", "Name des Senders"],
		[0, 2],
		"Dauer und Beginn zeigen, ob das Angebot in deine Zeit passt.",
		"Es geht um die Zeit.",
	),
	bonus: [
		choice(
			"bedtime",
			"Deine Schwester ist sechs, mag Tiere und geht um halb acht ins Bett. Was schlägst du für heute Abend vor?",
			"die Zeitschrift mit Bildern und Quiz",
			[
				"den Film ab 6 Jahren, Beginn 19 Uhr, Dauer 65 Minuten",
				"das Interview ab 9 Jahren, Dauer 7 Minuten",
			],
			"Die Zeitschrift könnt ihr vor dem Schlafen ansehen. Der Film endet erst um 20:05 Uhr, und das Interview ist für ältere Kinder gemacht.",
			"Prüfe bei jedem Angebot zwei Dinge: das Alter und das Ende.",
		),
		choice(
			"trailer",
			"Ein Trailer zeigt nur Explosionen. Im Film geht es um eine Freundschaft. Was lernst du daraus?",
			"Ein Trailer zeigt ausgewählte Stellen und nicht den ganzen Film.",
			[
				"Ein Trailer fasst immer die ganze Handlung vom Anfang bis zum Ende zusammen.",
				"Ein Film mit Explosionen kann nicht von Freundschaft handeln.",
			],
			"Der Trailer soll Lust machen und zeigt nur ausgesuchte Stellen. Worum es geht, sagt dir eher eine Inhaltsangabe.",
			"Wozu wird ein Trailer gemacht?",
		),
	],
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
			leads: true,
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
		"Woher soll die Suchmaschine wissen, welche Bücherei du meinst?",
	],
	own: tap(
		"date",
		"Welche zwei Angaben brauchst du, um einen Treffer zu prüfen?",
		["wer ihn geschrieben hat", "wie bunt die Seite ist", "von wann er ist", "wie lang er ist"],
		[0, 2],
		"Verfasser und Datum zeigen, ob du der Angabe trauen kannst.",
		"Denk an die beiden Prüffragen.",
	),
	bonus: [
		choice(
			"three",
			"Wann beginnt das Schulfest? Du findest drei Angaben. Worauf verlässt du dich?",
			"Elternbrief der Schule von gestern: 15 Uhr",
			[
				"Internetseite der Schule vom letzten Jahr: 14 Uhr",
				"Klassenchat von heute: „Ich glaube, um 16 Uhr.“",
			],
			"Der Elternbrief ist neu und kommt von der Schule. Die Internetseite ist veraltet, und im Chat vermutet nur jemand etwas.",
			"Stell beide Prüffragen: Wer sagt das? Und von wann ist es?",
		),
		choice(
			"trace",
			"Du hast im Lexikon etwas über Igel gefunden. Mit welcher Notiz können andere die Stelle nachprüfen?",
			"„Das große Tierlexikon“, Seite 42, Stichwort „Igel“",
			[
				"ein dickes Buch über Tiere, Stadtbücherei, zweites Regal",
				"Tierlexikon, hat viele Fotos",
			],
			"Mit Titel, Seite und Stichwort findet jeder die Stelle wieder. In einem Regal stehen viele dicke Bücher, und Lexika mit Fotos gibt es viele.",
			"Stell dir vor, du sollst die Stelle in fünf Minuten wiederfinden.",
		),
	],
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
	own: choice(
		"same",
		"Mira hört 30 Minuten Musik und malt dabei. Wie viel Zeit ist vergangen?",
		"30 Minuten",
		["60 Minuten", "15 Minuten"],
		"Beides passiert gleichzeitig. Du zählst die Zeit nur einmal.",
		"Achte auf das Wort „dabei“.",
	),
	bonus: [
		write(
			"minutes",
			"Lina hört 15 Minuten eine Geschichte.\nDanach spielt sie 40 Minuten am Tablet.\nBeim Spielen läuft 20 Minuten Musik.\nWie viele Minuten sind insgesamt vergangen?",
			["55", "55 Minuten", "55 min", "55 Min"],
			"15 + 40 = 55 Minuten. Die Musik läuft während des Spielens und kommt nicht dazu.",
			"Was geschieht nacheinander, was gleichzeitig? Gleichzeitiges zählst du nur einmal.",
		),
		tap(
			"rule",
			"Welche zwei Regeln kannst du am Abend prüfen?",
			[
				"Ich höre um 18 Uhr auf.",
				"Ich nutze weniger.",
				"Nach jedem Video mache ich eine Pause.",
				"Ich passe besser auf.",
			],
			[0, 2],
			"18 Uhr und die Pause nach jedem Video kann man nachprüfen. „Weniger“ und „besser“ sind zu ungenau.",
			"Bei welcher Regel kann jemand klar „ja“ oder „nein“ sagen?",
		),
	],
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
			leads: true,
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
			leads: true,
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
		"Klingt es höflich? Und weiß Frau Aydin sofort, was Emre braucht?",
		"Mehrdeutig heißt: Man kann es verschieden verstehen.",
	],
	own: choice(
		"clear",
		"Emre schreibt: „Na super.“ Du weißt nicht, wie er das meint. Was schreibst du?",
		"„Freust du dich oder ärgerst du dich?“",
		["„Dann lass es halt!“", "„Du bist immer so gemein.“"],
		"Die Frage klärt, was gemeint ist. Die anderen Antworten machen gleich einen Streit daraus.",
		"Frag nach, statt zu raten.",
	),
	bonus: [
		choice(
			"witness",
			"In der Gruppe wird Lina jeden Tag ausgelacht. Was hilft ihr am meisten?",
			"ihr beistehen und eine erwachsene Person einweihen",
			[
				"die Gruppe verlassen und niemandem davon erzählen",
				"den anderen genauso gemein antworten",
			],
			"Lina braucht Unterstützung, und Hilfe holen ist kein Petzen. Wer schweigt oder gemein antwortet, beendet den Angriff nicht.",
			"Lina soll nicht allein bleiben. Wer kann den Angriff beenden?",
		),
		choice(
			"seven",
			"Du willst ein Gruppenfoto mit acht Kindern in den Chat stellen. Sieben sind einverstanden, Lina nicht. Was machst du?",
			"Ich stelle dieses Foto nicht in den Chat.",
			[
				"Ich stelle es hinein, denn die Mehrheit ist dafür.",
				"Ich stelle es hinein und nenne Linas Namen nicht.",
			],
			"Jedes Kind entscheidet selbst über sein Bild. Eine Mehrheit kann das nicht für Lina tun, und auch ohne Namen erkennt man sie.",
			"Wer entscheidet über Linas Bild?",
		),
	],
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
	own: tap(
		"adj",
		"„Der weltbeste Rucksack: 20 Liter, zwei Fächer, einfach magisch!“\nWelche zwei Teile sind Glitzer?",
		["weltbeste", "20 Liter", "zwei Fächer", "einfach magisch"],
		[0, 3],
		"Liter und Fächer kannst du nachprüfen. „Weltbeste“ und „magisch“ nicht.",
		"Was kannst du messen oder zählen? Das ist kein Glitzer.",
	),
	bonus: [
		choice(
			"star",
			"In einer Anzeige trinkt eine berühmte Sportlerin Saft. Was soll das bewirken?",
			"Du sollst den Saft mit ihrem Erfolg verbinden.",
			[
				"Es beweist, dass der Saft beim Sport schnell macht.",
				"Es zeigt, wie viel Obst im Saft ist.",
			],
			"Das gute Gefühl springt vom Star auf das Produkt über. Ein Beweis ist das nicht, und über das Obst erfährst du nichts.",
			"Was weißt du nach dem Bild wirklich über den Saft? Und was fühlst du?",
		),
		choice(
			"honest",
			"Du wirbst ehrlich für ein Heft. Welcher Satz enthält ein lobendes Adjektiv und eine prüfbare Angabe?",
			"„Ein praktisches Heft mit 32 Seiten.“",
			["„Ein tolles Heft, einfach einzigartig.“", "„Ein Heft mit 32 Seiten und Rand.“"],
			"„Praktisch“ lobt das Heft, und die 32 Seiten kann jeder nachzählen. Den anderen Sätzen fehlt entweder die prüfbare Angabe oder das Adjektiv.",
			"Such in jedem Satz beides: ein Lob und etwas zum Nachzählen.",
		),
	],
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
	own: tap(
		"fiction",
		"Welche zwei Teile sind erfunden?",
		["ein Zirkus in der Stadt", "ein Elefant, der rechnen und reden kann", "Popcorn am Eingang", "ein Zelt, das nachts davonläuft"],
		[1, 3],
		"Zirkus und Popcorn gibt es wirklich. Reden kann kein Elefant, und Zelte laufen nicht.",
		"Such, was in Wirklichkeit niemand tun kann.",
	),
	bonus: [
		choice(
			"photo",
			"Du siehst ein Bild: Ein Hai schwimmt durch eine Einkaufsstraße. Es sieht echt aus. Was denkst du?",
			"Das Bild kann gemacht sein. Ich prüfe, woher es kommt.",
			[
				"Es sieht echt aus, also ist es so passiert.",
				"Haie gibt es wirklich, also stimmt bestimmt auch das Bild.",
			],
			"Bilder lassen sich verändern. Dass es Haie gibt, beweist noch nicht, dass dieser Hai dort war.",
			"Was beweist ein Bild, das echt aussieht?",
		),
		choice(
			"unknown",
			"„In dieser Bücherei stehen 40 000 Bücher.“\nIn welches Fach gehört der Satz?",
			"nachprüfen, denn die Zahl könnte stimmen",
			[
				"erfunden, denn die Zahl ist viel zu groß",
				"wahr, denn so viele Bücher sind möglich",
			],
			"Möglich heißt noch nicht wahr, und groß heißt nicht erfunden. Die Bücherei kennt die richtige Zahl.",
			"Ist etwas schon wahr, nur weil es möglich ist?",
		),
	],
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
		"Schließ die Augen und stell dir jedes Geräusch vor.",
		"Konkret heißt: Man weiß, welche Stelle gemeint ist.",
	],
	own: tap(
		"tension",
		"Welche zwei Mittel machen eine Kellerszene spannender?",
		["ein tropfender Wasserhahn", "ein fröhliches Lied", "eine Pause vor dem Lichtschalter", "lautes Kichern"],
		[0, 2],
		"Einzelne Tropfen und eine Pause lassen die Zuhörenden lauschen.",
		"Was macht die Szene leise und unsicher?",
	),
	bonus: [
		choice(
			"print",
			"Im Hörspiel hört man: „Hui, platsch, brrr!“ Wie sagst du es in einem Buch?",
			"„Lina sprang vom Steg ins eiskalte Wasser.“",
			[
				"„Lina machte drei laute Geräusche.“",
				"„Lina war mit ihrer Familie am See, und es war schön.“",
			],
			"Im Buch müssen Wörter zeigen, was man im Hörspiel hört: den Sprung, das Wasser und die Kälte.",
			"Was passiert bei „hui“, was bei „platsch“ und was bei „brrr“?",
		),
		choice(
			"voice",
			"Der Satz „Du bist ja schon da“ soll enttäuscht klingen. Welche Anweisung passt?",
			"langsam sprechen und am Ende leiser werden",
			["hoch und schnell sprechen und dabei lächeln", "das Wort „schon“ jubeln"],
			"Eine Stimme, die langsamer und leiser wird, klingt nicht nach Freude. Hoch, schnell oder jubelnd klingt sie begeistert.",
			"Sprich den Satz laut, als hättest du dich auf jemand anderen gefreut.",
		),
	],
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
