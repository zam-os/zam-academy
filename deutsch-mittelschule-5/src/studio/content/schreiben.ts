// Schreibtisch: Schreiben.
import {
	draftPage,
	foldedBookmark,
	handwriting,
	ideaStar,
	letter,
	lostDog,
	noticePage,
	redString,
	signUp,
	spilledCrate,
} from "../scenes/schreibtisch";
import type { StudioLesson } from "../types";
import { c, choice, mark, mixer, place, tap } from "./make";

const schreibplan: StudioLesson = {
	id: "d5-schreibplan",
	scene: "picture",
	picture: ideaStar,
	explore: {
		kind: "choose",
		options: [
			{
				text: "Ich will erzählen",
				say: "Ein nasses Buch vor der Aulatür: So beginnt eine Geschichte.",
			},
			{
				text: "Ich will informieren",
				say: "Tag und Ort, klar geordnet. Daraus wird ein Aushang.",
			},
			{
				text: "Ich will überzeugen",
				say: "Eine Meinung und ein Grund mit „weil“. Daraus wird eine Stellungnahme.",
			},
		],
	},
	finalLook: "2",
	again: "Den Ideenstern noch einmal lesen",
	headline: "Ein Stern, drei Texte",
	hook: "Juna hat lauter Ideen zum Büchertausch. Was soll daraus werden?",
	found:
		"Derselbe Ideenstern, drei ganz verschiedene Texte. Entscheidend ist, was dein Text tun soll.",
	pieces: [
		{
			kind: "text",
			title: "Zuerst das Ziel",
			text: "Willst du etwas erzählen, über etwas informieren oder eine Meinung begründen? Davon hängt alles andere ab.",
			chips: [
				[c("genitive", "erzählen", "Geschichte"), c("subject", "informieren", "Aushang"), c("verb", "begründen", "Meinung")],
			],
		},
		{
			kind: "text",
			title: "Dann sammeln",
			text: "Schreib das Thema in die Mitte. Jede Idee bekommt einen Ast. Noch musst du nichts aussortieren.",
			look: "0",
		},
		{
			kind: "text",
			title: "Streichen und ordnen",
			text: "Was hilft deinem Ziel nicht? Streich es. Den Rest bringst du in eine sinnvolle Reihenfolge.",
			chips: [
				[c("time", "Dienstag"), c("place", "Aula"), c("subject", "Abgabe")],
				[c("plain", "Lieblingsbuch ist grün", "gestrichen")],
			],
		},
		{
			kind: "text",
			title: "Überschrift, Absätze, Rand",
			text: "Die Überschrift nennt das Thema. Jeder Absatz bekommt eine Aufgabe. Schreibst du von Hand, lass einen Rand frei.",
			look: "2",
		},
	],
	rounds: [
		mark(
			"notes",
			"Räum den Ideenstern auf",
			"Du schreibst einen Aushang für die Klassen 5. Streiche, was nicht hilft.",
			[
				["Dienstag: Abgabe", "Das müssen alle wissen."],
				["Farbe meines Lieblingsbuchs", "Genau. Das hilft niemandem beim Tauschen.", true],
				["Aula", "Ohne Ort findet niemand hin."],
				["Mir war gestern langweilig.", "Genau. Das gehört nicht auf den Aushang.", true],
				["Donnerstag: Auswahl", "Das müssen alle wissen."],
				["In der Aula ist der Boden braun.", "Genau. Damit kann man nichts anfangen.", true],
				["Einladung an die Klassen 5", "So wissen alle, wer gemeint ist."],
			],
			"Übrig bleibt nur, was wirklich hilft.",
		),
		place(
			"steps",
			"Der Bauplan für den Aushang",
			"Wo steht welche Angabe?",
			[
				["head", "Überschrift", "start"],
				["one", "Absatz 1: abgeben", "middle"],
				["two", "Absatz 2: aussuchen", "middle"],
				["end", "Schluss", "end"],
			],
			[
				["Büchertausch für die Klassen 5", "head", "Das Thema steht ganz oben."],
				["am Dienstag in der Aula", "one", "An diesem Tag bringst du dein Buch."],
				["am Donnerstag in der Bücherei", "two", "An diesem Tag nimmst du dir ein Buch mit."],
				["Wir freuen uns auf euch!", "end", "So verabschiedet sich ein Text."],
			],
			"Der Plan steht. Jetzt schreibt sich der Aushang fast von selbst.",
		),
		place(
			"boxes",
			"Welcher Satz gehört wohin?",
			"Sortiere die Anfänge nach dem Ziel des Textes.",
			[
				["tell", "erzählen", "genitive"],
				["inform", "informieren", "subject"],
				["argue", "begründen", "verb"],
			],
			[
				["Als Lina die Tür öffnete, war die Kiste leer.", "tell", "Hier passiert etwas, und man will wissen, wie es weitergeht."],
				["Der Tausch dauert zwei Tage.", "inform", "Diese Angabe kann man nachprüfen."],
				["Tauschen lohnt sich, weil es nichts kostet.", "argue", "Achte auf das Wort „weil“."],
				["Plötzlich raschelte es unter den Büchern.", "tell", "„Plötzlich“ kennst du aus Geschichten."],
				["Jedes Kind darf ein Buch mitnehmen.", "inform", "Das ist eine Regel, die alle kennen sollen."],
			],
			"Am ersten Satz merkt man schon, was für ein Text es wird.",
		),
	],
	tips: [
		"Was braucht jemand, der sein Buch abgeben will?",
		"Eine Erzählung beginnt mit einer Figur und einem Geschehen.",
		"Wer eine Meinung begründet, nennt einen Grund.",
	],
	practice: {
		1: [
			tap(
				"needed",
				"Du informierst über ein Spielefest. Welche zwei Ideen brauchst du?",
				["Samstag, 14 Uhr", "Meine Schwester mag Karten.", "Turnhalle", "Der Himmel ist blau."],
				[0, 2],
				"Zeit und Ort braucht jeder, der kommen möchte.",
				"Frag dich: Wann und wo?",
			),
		],
		2: [
			choice(
				"goal",
				"Du möchtest, dass es mehr Bänke im Pausenhof gibt. Welcher Einstieg passt?",
				"„Wir brauchen mehr Bänke, denn viele Kinder sitzen auf dem Boden.“",
				["„Eines Nachts begann die Bank zu sprechen.“", "„Eine Bank besteht aus Holz und Metall.“"],
				"Du willst überzeugen. Dafür brauchst du eine Meinung und einen Grund.",
			),
			choice(
				"order",
				"Ideen: „mitbringen: Schwimmsachen“, „Klassenausflug ins Freibad“, „Rückkehr 15 Uhr“, „Abfahrt 9 Uhr“. Womit beginnt der Elternbrief?",
				"Klassenausflug ins Freibad",
				["Rückkehr 15 Uhr", "mitbringen: Schwimmsachen"],
				"Zuerst müssen die Eltern wissen, worum es geht. Danach folgen Zeiten und Sachen.",
			),
			tap(
				"cut",
				"Du erzählst von einem Gewitter beim Zelten. Welche zwei Ideen streichst du?",
				["Der Donner krachte.", "Zelte gibt es ab 40 Euro.", "Lina hielt die Lampe fest.", "Mein Lieblingsessen ist Pizza."],
				[1, 3],
				"Preis und Lieblingsessen bringen die Geschichte nicht voran.",
			),
		],
	},
};

const weiterschreiben: StudioLesson = {
	id: "d5-weiterschreiben",
	scene: "picture",
	picture: redString,
	explore: {
		kind: "choose",
		options: [
			{
				text: "Ich zog an der Schnur.",
				say: "Eine Ente auf Rädern! Sie piepst. Jetzt passen Schnur und Geräusch zusammen.",
			},
			{
				text: "Da landete ein Raumschiff.",
				say: "Und die Schnur? Und das Piepsen? Die Hinweise hängen in der Luft.",
			},
			{
				text: "Ich lauschte am Regal.",
				say: "Das Piepsen wird wichtig. Hier kann die Geschichte gut weitergehen.",
			},
		],
	},
	finalLook: "0",
	again: "Den Anfang der Geschichte noch einmal lesen",
	headline: "Was piepst da hinter dem Regal?",
	hook: "Nasse Schuhe, ein Piepsen, eine rote Schnur. Wie geht es weiter? Probier drei Sätze.",
	found:
		"Eine gute Fortsetzung hebt auf, was am Anfang liegen geblieben ist: hier die Schnur und das Piepsen.",
	pieces: [
		{
			kind: "text",
			title: "Was steht schon fest?",
			text: "Sammle aus dem Anfang: Wer erzählt? Wo sind wir? Welches Rätsel ist offen?",
			chips: [
				[c("subject", "Ich", "Wer?"), c("place", "Bücherei", "Wo?"), c("genitive", "Was piepst?", "Rätsel")],
			],
		},
		{
			kind: "text",
			title: "Bleib in der Zeitform",
			text: "Der Anfang steht im Präteritum: „Ich stand“. Dann geht es auch so weiter.",
			chips: [
				[c("verb", "Ich zog an der Schnur.", "passt")],
				[c("plain", "Ich ziehe an der Schnur.", "passt nicht")],
			],
		},
		{
			kind: "text",
			title: "Bleib beim Ich",
			text: "Dein Ich weiß nur, was es selbst sieht, hört und denkt. Fremde Gedanken kennt es nicht.",
			chips: [
				[c("subject", "Vielleicht war es ein Vogel, dachte ich.", "passt")],
				[c("plain", "Er ging zum Regal.", "passt nicht")],
			],
		},
		{
			kind: "text",
			title: "Greif einen Hinweis auf",
			text: "Du darfst Neues erfinden. Es muss nur zu dem passen, was schon da ist.",
			look: "1",
		},
	],
	rounds: [
		place(
			"boxes",
			"Spuren im Anfang",
			"Was legt der Anfang fest?",
			[
				["who", "Wer erzählt?", "subject"],
				["where", "Wo?", "place"],
				["clue", "Hinweis", "genitive"],
			],
			[
				["ein Ich mit nassen Schuhen", "who", "Diese Figur sagt „Ich stand …“."],
				["in der Bücherei", "where", "Das ist ein Ort."],
				["hinter dem Regal", "where", "Auch das ist eine Stelle im Raum."],
				["Etwas piepst.", "clue", "Man weiß noch nicht, was es ist."],
				["Eine rote Schnur verschwindet.", "clue", "Das macht neugierig."],
			],
			"Jetzt weißt du, womit du weiterarbeiten musst.",
		),
		mark(
			"text",
			"Drei Ausrutscher",
			"So hat jemand weitergeschrieben. Markiere, was nicht zum Anfang passt.",
			[
				["Ich kniete mich auf den Teppich.", "Das passt: Ich und Präteritum."],
				["Er schaut unter das Regal.", "Genau: „Er“ statt „ich“ und Präsens statt Präteritum.", true],
				["Die Schnur war feucht.", "Das passt: Der Hinweis kommt wieder vor."],
				["Ich ziehe daran.", "Genau: „ziehe“ ist Präsens. Hier muss „zog“ stehen.", true],
				["Dahinter saß ein kleiner Vogel.", "Das passt: So löst sich das Piepsen auf."],
				["Der Vogel dachte an seinen Geburtstag.", "Genau: Das kann das Ich nicht wissen.", true],
			],
			"Zeitform, Perspektive, Wissen: Du hast alle drei Fehler entdeckt.",
		),
		mixer(
			"Schreib weiter",
			"Wähle jeweils den Satz, der zum Anfang passt.",
			["0", "0", "3", "1"],
			[
				[
					"Zuerst:",
					[
						["Jona hält die Luft an.", "Wer ist Jona? Hier erzählt ein Ich."],
						["Ich hielt die Luft an.", "Ich und Präteritum: Das passt.", true],
					],
				],
				[
					"Dann:",
					[
						["Das Piepsen kam näher.", "Du greifst einen Hinweis auf.", true],
						["Draußen fuhr ein Bus.", "Der Bus hat mit dem Rätsel nichts zu tun."],
					],
				],
				[
					"Am Ende:",
					[
						["Dann ging ich eben heim.", "So bleibt das Rätsel offen. Schade!"],
						["An der Schnur hing eine Spielzeugente.", "Schnur und Piepsen sind erklärt.", true],
					],
				],
			],
			"Die Geschichte klingt, als hätte sie eine einzige Person geschrieben.",
		),
	],
	tips: [
		"Wer erzählt? Achte auf das erste Wort.",
		"Es gibt zwei Hinweise: die Schnur und das Piepsen.",
		"Der Anfang heißt „Ich stand“. In welcher Zeit steht das?",
	],
	practice: {
		1: [
			tap(
				"tense",
				"Welche zwei Verben passen zu einer Geschichte im Präteritum?",
				["ich lief", "ich laufe", "ich rief", "ich rufe"],
				[0, 2],
				"„lief“ und „rief“ stehen im Präteritum. Die anderen stehen im Präsens.",
				"Denk dir „gestern“ davor.",
			),
		],
		2: [
			choice(
				"view",
				"Anfang: „Wir schlichen über den Dachboden. Eine Kiste wackelte.“ Welcher Satz passt?",
				"„Wir hielten uns an den Händen und gingen näher.“",
				["„Sie halten sich an den Händen und gehen näher.“", "„Die Kiste überlegte, wen sie erschrecken sollte.“"],
				"„Wir“ und das Präteritum bleiben. Was eine Kiste denkt, kann niemand wissen.",
			),
			choice(
				"solve",
				"Welcher Schluss löst Schnur und Piepsen auf?",
				"„Die Schnur gehörte zu einem Wecker, der noch piepste.“",
				["„Die Schnur war rot, und das war schön.“", "„Am nächsten Tag schien die Sonne.“"],
				"Nur dieser Satz erklärt beide Hinweise auf einmal.",
			),
			choice(
				"new",
				"Du möchtest eine neue Figur einführen. Was passt zum Anfang in der Bücherei?",
				"eine Bibliothekarin, die ihr Wollknäuel sucht",
				["ein König, der ein Schloss kauft", "ein Taucher im Meer"],
				"Sie gehört an diesen Ort, und das Wollknäuel erklärt die rote Schnur.",
			),
		],
	},
};

const tierbeschreibung: StudioLesson = {
	id: "d5-tierbeschreibung",
	scene: "picture",
	picture: lostDog,
	explore: {
		kind: "words",
		slots: [
			"Der Hund hat",
			["schwarzes", "braunes"],
			"Fell,",
			["spitze", "hängende"],
			"Ohren und einen",
			["langen", "kurzen"],
			"Schwanz.",
		],
		goal: "a1 b1 c1",
		say: "Gefunden! Drei genaue Wörter, und der Hund sieht aus wie auf dem Plakat.",
	},
	finalLook: "a1 b1 c1",
	again: "Die Beobachtungskarte noch einmal lesen",
	headline: "Wer hat diesen Hund gesehen?",
	hook: "Tausche die Wörter, bis der Hund links aussieht wie der auf dem Plakat.",
	found:
		"Mit „süß“ oder „toll“ hätte das nicht geklappt. Genaue Wörter machen den Hund erkennbar.",
	pieces: [
		{
			kind: "text",
			title: "Erst der Überblick",
			text: "Beginne mit Größe und Fell. Dann gehst du der Reihe nach vor, zum Beispiel vom Kopf bis zum Schwanz.",
			chips: [
				[c("start", "Größe, Fell"), c("middle", "Kopf"), c("middle", "Brust"), c("end", "Schwanz")],
			],
		},
		{
			kind: "text",
			title: "Beschreib, was man sieht",
			text: "Formen, Farben, Größen und Bewegungen kann jeder erkennen. Deine Meinung hilft beim Suchen nicht.",
			chips: [
				[c("fact", "ein weißer Fleck auf der Brust", "sichtbar")],
				[c("plain", "Der Hund ist toll.", "Meinung")],
			],
		},
		{
			kind: "text",
			title: "Vergleiche machen es genauer",
			text: "Wie lang sind die Ohren? Vergleich sie mit etwas, das man auch sieht.",
			chips: [[c("subject", "Die Ohren sind länger"), c("accusative", "als seine Schnauze.")]],
		},
		{
			kind: "text",
			title: "Schreib im Präsens",
			text: "Der Hund sieht heute so aus und morgen auch noch. Deshalb steht die Beschreibung meist im Präsens.",
			chips: [[c("verb", "Er hat"), c("plain", "kurzes, braunes Fell.")], [c("verb", "Er läuft"), c("plain", "mit schnellen Schritten.")]],
		},
	],
	rounds: [
		place(
			"boxes",
			"Hilft das beim Suchen?",
			"Was kann man am Hund sehen, was ist nur eine Meinung?",
			[
				["see", "sichtbar", "fact"],
				["view", "Meinung", "guess"],
			],
			[
				["weißer Fleck an der Brust", "see", "Schau auf das Plakat."],
				["kurzer Schwanz", "see", "Schau auf das Plakat."],
				["läuft mit kleinen Schritten", "see", "Auch eine Bewegung kann man beobachten."],
				["der süßeste Hund der Welt", "view", "Finden das alle?"],
				["bestimmt sehr lieb", "view", "„Bestimmt“ heißt: Du vermutest es."],
			],
			"Mit drei Merkmalen kann man einen Hund finden.",
		),
		place(
			"steps",
			"Von vorn nach hinten",
			"Bring die Merkmale in eine klare Reihenfolge.",
			[
				["all", "Überblick", "start"],
				["head", "Kopf", "middle"],
				["chest", "Brust", "middle"],
				["tail", "hinten", "end"],
			],
			[
				["klein, kurzes braunes Fell", "all", "Das sieht man schon von Weitem."],
				["dunkle Schnauze, hängende Ohren", "head", "Wo sitzen Schnauze und Ohren?"],
				["ein weißer Fleck", "chest", "Schau auf dem Plakat nach, wo er sitzt."],
				["kurzer Schwanz", "tail", "Der kommt ganz zum Schluss."],
			],
			"Wer das liest, sieht den Hund vor sich.",
		),
		mixer(
			"Genauer, bitte!",
			"Ersetze die ungenauen Wörter.",
			["a0 b0 c0", "a1 b0 c0", "a1 b1 c0", "a1 b1 c1"],
			[
				[
					"Das Fell ist",
					[
						["schön.", "Wie sieht es denn aus?"],
						["kurz und braun.", "Länge und Farbe: Das erkennt jeder.", true],
					],
				],
				[
					"Die Ohren",
					[
						["hängen neben dem Kopf herunter.", "Man weiß genau, wie sie aussehen.", true],
						["sind da, wo sie hingehören.", "Das gilt für alle Hunde."],
					],
				],
				[
					"Der Hund",
					[
						["bewegt sich irgendwie.", "Wie denn? Such ein genaues Verb."],
						["trippelt mit kleinen Schritten.", "„Trippelt“ zeigt die Bewegung.", true],
					],
				],
			],
			"Aus einem Hund ist genau dieser Hund geworden.",
		),
	],
	tips: [
		"Womit könntest du den Hund unter zehn anderen finden?",
		"Belegen heißt: Es steht auf der Karte.",
		"Such eine Ordnung, der man mit den Augen folgen kann.",
	],
	practice: {
		1: [
			tap(
				"visible",
				"Welche zwei Angaben helfen, eine Katze wiederzuerkennen?",
				["weiße Pfoten", "sehr niedlich", "ein Knick im linken Ohr", "mag bestimmt Fisch"],
				[0, 2],
				"Pfoten und Ohr kann man sehen. „Niedlich“ findet jeder etwas anderes.",
				"Was würdest du auf einem Foto erkennen?",
			),
		],
		2: [
			choice(
				"compare",
				"Gesucht wird ein großer, schwarzer Hund mit weißem Fleck am Hals. Gefunden wurde ein kleiner, brauner mit Fleck an der Brust. Was sagst du?",
				"„Das ist ein anderer Hund. Größe, Farbe und Fleck passen nicht.“",
				["„Das ist er, denn er hat einen weißen Fleck.“", "„Hunde sehen doch alle gleich aus.“"],
				"Ein Merkmal allein reicht nicht. Vergleiche alle Angaben.",
			),
			choice(
				"verb",
				"Der Igel hat kurze Beine und macht viele kleine Schritte. Welches Verb beschreibt das am genauesten?",
				"trippeln",
				["gehen", "rasen"],
				"„Trippeln“ heißt: mit vielen kleinen Schritten. „Gehen“ ist ungenau, „rasen“ falsch.",
			),
			tap(
				"present",
				"Welche zwei Sätze passen in eine Tierbeschreibung?",
				["Der Papagei hat einen gebogenen Schnabel.", "Der Papagei hatte gestern Hunger.", "Seine Flügel sind an den Spitzen blau.", "Papageien sind besser als Hunde."],
				[0, 2],
				"Beide Sätze stehen im Präsens und nennen ein sichtbares Merkmal.",
			),
		],
	},
};

const brief: StudioLesson = {
	id: "d5-brief",
	scene: "picture",
	picture: letter,
	explore: {
		kind: "beats",
		calls: ["Datum und Anrede", "Text schreiben", "Gruß und Name", "Brief abschicken"],
		captions: [
			"„Liebe Mina,“ steht da, mit einem Komma.",
			"„vielen Dank …“ beginnt klein, denn davor steht das Komma.",
			"„Viele Grüße“ ohne Satzzeichen. Darunter der Name.",
			"Der Brief ist unterwegs, mit allem, was er braucht.",
		],
	},
	finalLook: "3",
	again: "Minas Nachricht noch einmal lesen",
	headline: "Post für Mina",
	hook: "Lea schreibt an Mina. Bau den Brief Stück für Stück zusammen.",
	found:
		"Ein Brief hat einen festen Rahmen. In die Mitte kommt, was nur für Mina bestimmt ist.",
	pieces: [
		{
			kind: "text",
			title: "Der Rahmen",
			text: "Ort und Datum, Anrede, Text, Gruß, Name: Daran erkennt man einen persönlichen Brief.",
			look: "3",
		},
		{
			kind: "text",
			title: "Nach der Anrede klein weiter",
			text: "Nach „Liebe Mina“ steht ein Komma. Deshalb geht es klein weiter. Nomen bleiben natürlich groß.",
			chips: [
				[c("start", "Liebe Mina,", "Komma")],
				[c("middle", "vielen Dank für deine Karte.", "klein")],
			],
		},
		{
			kind: "text",
			title: "Geh auf die andere Person ein",
			text: "Antworte zuerst auf ihre Nachricht. Danach erzählst du, was du möchtest.",
			chips: [
				[c("subject", "Schade, dass du nicht kommen kannst.", "Antwort")],
				[c("verb", "Ich erzähle dir, wie es war.", "dein Anliegen")],
			],
		},
		{
			kind: "text",
			title: "Und eine E-Mail?",
			text: "Datum und Ort brauchst du dort nicht. Dafür gibt es den Betreff. Er sagt mit wenigen Wörtern, worum es geht.",
			chips: [[c("accusative", "Zweiter Büchertausch im Mai?", "Betreff")]],
		},
	],
	rounds: [
		place(
			"steps",
			"Leas Brief",
			"Bring die Teile in die richtige Reihenfolge.",
			[
				["date", "1", "start"],
				["hi", "2", "start"],
				["text", "3", "middle"],
				["bye", "4", "end"],
				["name", "5", "end"],
			],
			[
				["Würzburg, 5. März", "date", "Ort und Datum stehen ganz oben."],
				["Liebe Mina,", "hi", "Damit sprichst du Mina an."],
				["schade, dass du krank warst!", "text", "Hier beginnt der eigentliche Brief."],
				["Viele Grüße", "bye", "Damit verabschiedest du dich."],
				["Lea", "name", "Der Name steht in der letzten Zeile."],
			],
			"Alles an seinem Platz.",
		),
		mixer(
			"Komma, klein, kein Punkt",
			"Wähle die richtige Schreibweise.",
			["0", "1", "2", "3"],
			[
				[
					"Anrede:",
					[
						["Liebe Mina.", "Ein Punkt beendet einen Satz. Hier geht es weiter."],
						["Liebe Mina,", "Nach der Anrede steht ein Komma.", true],
					],
				],
				[
					"Erste Zeile:",
					[
						["danke für deine Nachricht.", "Nach dem Komma geht es klein weiter.", true],
						["Danke für deine Nachricht.", "Vor dem Wort steht ein Komma, kein Punkt."],
					],
				],
				[
					"Gruß:",
					[
						["Viele Grüße,", "Im Deutschen steht hier üblicherweise kein Komma."],
						["Viele Grüße", "Ohne Satzzeichen, und darunter der Name.", true],
					],
				],
			],
			"So sieht der Brief richtig gut aus.",
		),
		place(
			"boxes",
			"Passt das zu Mina?",
			"Mina konnte nicht kommen und will wissen, wie es war. Was schreibst du ihr?",
			[
				["yes", "in den Brief", "dative"],
				["no", "lieber nicht", "plain"],
			],
			[
				["Schade, dass du nicht da warst.", "yes", "Damit gehst du auf ihre Nachricht ein."],
				["Ich habe ein Buch über Wale bekommen.", "yes", "Sie wollte wissen, wie es war."],
				["Soll ich dir eins mitbringen?", "yes", "Damit denkst du an Mina."],
				["Mein Fahrrad hat 21 Gänge.", "no", "Hat Mina danach gefragt?"],
				["Wer nicht kommt, ist selbst schuld.", "no", "Wie würde sich Mina dabei fühlen?"],
			],
			"Mina merkt: Dieser Brief ist wirklich für sie.",
		),
	],
	tips: [
		"Schau auf das Satzzeichen nach der Anrede.",
		"Mina hat geschrieben, dass sie am Donnerstag nicht kann.",
		"In Deutschland steht nach „Viele Grüße“ üblicherweise nichts.",
	],
	practice: {
		1: [
			choice(
				"subject",
				"Du schreibst eine E-Mail wegen eines vergessenen Hefts. Welcher Betreff passt?",
				"Heft im Klassenzimmer vergessen",
				["Hallo", "Wichtig!!!"],
				"Der Betreff sagt schon vor dem Öffnen, worum es geht.",
				"Welcher Betreff verrät das Thema?",
			),
		],
		2: [
			tap(
				"errors",
				"„Lieber Opa, / Danke für das Paket. / Viele Grüße, / Ben“ An welchen zwei Stellen stimmt etwas nicht?",
				["Lieber Opa,", "Danke für das Paket.", "Viele Grüße,", "Ben"],
				[1, 2],
				"Nach dem Komma schreibst du „danke“ klein. Nach „Viele Grüße“ steht kein Komma.",
			),
			choice(
				"propose",
				"Du schlägst Frau Aydin per E-Mail einen zweiten Büchertausch vor. Welcher Satz begründet das am besten?",
				"„Viele Kinder haben kein Buch mehr bekommen, deshalb wäre ein zweiter Termin schön.“",
				["„Machen Sie das bitte.“", "„Bücher sind aus Papier.“"],
				"Du nennst einen Grund, den Frau Aydin nachvollziehen kann.",
			),
			choice(
				"noun",
				"Welche Zeile ist nach „Liebe Mina,“ richtig?",
				"Büchertausch war super, und du hast gefehlt!",
				["büchertausch war super, und du hast gefehlt!", "Und Der Büchertausch war super!"],
				"„Büchertausch“ ist ein Nomen. Deshalb bleibt es auch nach dem Komma groß.",
			),
		],
	},
};

const ueberarbeiten: StudioLesson = {
	id: "d5-ueberarbeiten",
	scene: "picture",
	picture: draftPage,
	explore: {
		kind: "slide",
		from: "Entwurf",
		to: "fertig",
		label: "Durch die Runden der Überarbeitung schieben",
		goal: 3,
		stops: [
			"Der erste Entwurf. Weißt du jetzt, wann und wo?",
			"Runde 1, Inhalt: Uhrzeit und Ort kommen dazu.",
			"Runde 2, Aufbau: Aus einem langen Satz werden zwei.",
			"Runde 3, Schreibung: Großbuchstaben und „suchen“ stimmen jetzt.",
		],
	},
	finalLook: "3",
	again: "Den Entwurf noch einmal lesen",
	headline: "Dreimal lesen, einmal strahlen",
	hook: "Schieb Junas Entwurf durch drei Runden. Was wird jedes Mal besser?",
	found:
		"In jeder Runde achtet Juna nur auf eine Sache. So übersieht sie viel weniger.",
	pieces: [
		{
			kind: "text",
			title: "Runde 1: der Inhalt",
			text: "Lies wie jemand, der nichts weiß. Fehlt etwas? Versteht man alles? Rückmeldungen von anderen helfen dir dabei.",
			look: "1",
		},
		{
			kind: "text",
			title: "Runde 2: Aufbau und Sprache",
			text: "Stimmt die Reihenfolge? Ist ein Satz zu lang? Lies laut. Wo du stolperst, stolpern auch andere.",
			look: "2",
		},
		{
			kind: "text",
			title: "Runde 3: die Schreibung",
			text: "Jetzt gehst du Satz für Satz durch: Grammatik, Satzzeichen, Rechtschreibung.",
			look: "3",
		},
		{
			kind: "text",
			title: "Zweifel? Dann prüfen!",
			text: "Sprich ein Wort deutlich mit oder schlag es nach. So findest du auch verlorene Buchstaben.",
			chips: [[c("plain", "wir treffn uns", "Entwurf"), c("dative", "wir tref-fen uns", "mitgesprochen")]],
		},
	],
	rounds: [
		place(
			"boxes",
			"Welche Runde ist das?",
			"Ordne die Fragen den drei Runden zu.",
			[
				["one", "1: Inhalt", "dative"],
				["two", "2: Aufbau", "accusative"],
				["three", "3: Schreibung", "verb"],
			],
			[
				["Fehlt die Uhrzeit?", "one", "Es geht darum, was drinsteht."],
				["Wissen alle, welches Tor?", "one", "Es geht darum, ob etwas fehlt."],
				["Kommt das Wichtige zuerst?", "two", "Es geht um die Reihenfolge."],
				["Ist der Satz zu lang?", "two", "Es geht darum, wie der Text gebaut ist."],
				["Sind alle Nomen groß?", "three", "Es geht um einzelne Buchstaben."],
			],
			"Eine Frage nach der anderen. So behältst du den Überblick.",
		),
		mark(
			"text",
			"Runde 3: Fehlerjagd",
			"Markiere die vier Wörter, die falsch geschrieben sind.",
			[
				["Morgen", "Der Satzanfang ist groß. Das stimmt."],
				["treffn", "Richtig entdeckt: tref-fen.", true],
				["wir uns am", "Hier stimmt alles."],
				["tor.", "Richtig entdeckt: „das Tor“ ist ein Nomen.", true],
				["bitte", "Richtig entdeckt: Nach dem Punkt geht es groß weiter.", true],
				["bringt eure", "Hier stimmt alles."],
				["bücher", "Richtig entdeckt: „die Bücher“ ist ein Nomen.", true],
				["mit.", "Hier stimmt alles."],
			],
			"„Morgen treffen wir uns am Tor. Bitte bringt eure Bücher mit.“ Perfekt!",
		),
		place(
			"rows",
			"Rückmeldung und Lösung",
			"Welche Änderung beantwortet welche Rückmeldung?",
			[
				["when", "„Wann genau?“", "time"],
				["where", "„Welches Tor?“", "place"],
				["long", "„Der Satz ist so lang.“", "accusative"],
				["again", "„Dreimal ‚dann‘!“", "verb"],
			],
			[
				["„um zehn Uhr“ ergänzen", "when", "Gefragt ist eine Uhrzeit."],
				["„am Tor zur Straße“ schreiben", "where", "Gefragt ist eine genaue Stelle."],
				["einen Punkt setzen und neu anfangen", "long", "Aus einem Satz sollen zwei werden."],
				["„danach“ und „zum Schluss“ benutzen", "again", "Gesucht sind andere Satzanfänge."],
			],
			"Jede Rückmeldung hat zu einer Verbesserung geführt.",
		),
	],
	tips: [
		"Womit fängst du an: mit dem Ganzen oder mit einzelnen Buchstaben?",
		"Die Rückmeldung fragt nach Ort und Zeit.",
		"Such die Fassung mit einem Punkt zwischen den beiden Schritten.",
	],
	practice: {
		1: [
			choice(
				"first",
				"Mira bemerkt einen Tippfehler und dass der Treffpunkt fehlt. Was verbessert sie zuerst?",
				"den fehlenden Treffpunkt",
				["den Tippfehler", "die Farbe der Schrift"],
				"Der Inhalt kommt zuerst. Vielleicht schreibt Mira den Satz danach sowieso neu.",
				"Denk an die Reihenfolge der drei Runden.",
			),
		],
		2: [
			choice(
				"verb",
				"„Dann sucht wir uns ein Buch aus.“ Was stimmt hier nicht?",
				"Das Verb passt nicht zu „wir“.",
				["Der Satz ist zu lang.", "Der Ort ist falsch."],
				"Es heißt „wir suchen“. „Sucht“ passt zu „ihr“ oder „er“.",
			),
			choice(
				"feedback",
				"Welche Rückmeldung hilft beim Überarbeiten?",
				"„Im zweiten Satz weiß ich nicht, wer mit ‚er‘ gemeint ist.“",
				["„Ist ganz okay.“", "„Mir gefällt so etwas nicht.“"],
				"Sie nennt eine genaue Stelle und sagt, was unklar ist.",
			),
			tap(
				"stumble",
				"In welchen zwei Sätzen steckt noch ein Fehler?",
				["Wir geben die Bücher ab.", "Danach gehen wir in die bücherei.", "Dort suchen wir uns eins aus.", "Frau Aydin helft uns dabei."],
				[1, 3],
				"„Bücherei“ ist ein Nomen, und es heißt „Frau Aydin hilft“.",
			),
		],
	},
};

const handschrift: StudioLesson = {
	id: "d5-handschrift",
	scene: "picture",
	picture: handwriting,
	explore: {
		kind: "words",
		slots: [
			"Buchstaben:",
			["winzig", "gut sichtbar"],
			"Abstand:",
			["keiner", "eine Lücke"],
		],
		goal: "a1 b1",
		say: "Sam liest vor, ohne zu raten: „Der Büchertausch beginnt am Donnerstag.“",
	},
	finalLook: "a1 b1",
	again: "Die Vorlagen für dein Heft",
	headline: "Endlich lesbar!",
	hook: "Sam kann die Zeile nicht lesen. Stell Größe und Abstand richtig ein.",
	found:
		"Zwei Kleinigkeiten, große Wirkung. Schön muss deine Schrift nicht sein, aber lesbar.",
	pieces: [
		{
			kind: "text",
			title: "Was macht Schrift lesbar?",
			text: "Erkennbare Buchstaben, Lücken zwischen den Wörtern, eine passende Größe und eine ruhige Zeile.",
			look: "a1 b1",
		},
		{
			kind: "text",
			title: "Locker bleiben",
			text: "Halte den Stift locker und lass die Schultern sinken. Rück das Heft bequem hin. Drück nicht fest auf.",
			chips: [[c("dative", "Stift locker"), c("dative", "Schultern unten"), c("dative", "wenig Druck")]],
		},
		{
			kind: "text",
			title: "Heft oder Plakat?",
			text: "Im Heft schreibst du kleiner als auf dem Plakat. Zum Beschriften einer Skizze nimmst du am besten Druckbuchstaben.",
			chips: [[c("subject", "klein", "Heft"), c("verb", "GROSS", "Plakat"), c("accusative", "Druckschrift", "Skizze")]],
		},
		{
			kind: "text",
			title: "Ändere eins nach dem anderen",
			text: "Schreib die Zeile zweimal. Verändere nur einen Punkt, zum Beispiel den Abstand. Frag dann jemanden, ob es besser ist.",
			chips: [[c("plain", "DerTausch"), c("dative", "Der Tausch")]],
		},
	],
	rounds: [
		place(
			"boxes",
			"Was hilft der Hand?",
			"Sortiere: Was macht das Schreiben leicht, was macht es schwer?",
			[
				["easy", "macht es leicht", "dative"],
				["hard", "macht es schwer", "verb"],
			],
			[
				["Stift locker halten", "easy", "So wird die Hand nicht müde."],
				["kurze Pause machen", "easy", "So erholt sich die Hand."],
				["Heft gerade vor sich hinlegen und Platz haben", "easy", "So kann sich der Arm bewegen."],
				["fest aufdrücken", "hard", "Davon verkrampft die Hand."],
				["Schultern hochziehen", "hard", "Das macht den Nacken steif."],
			],
			"Locker schreibt es sich länger und schöner.",
		),
		place(
			"rows",
			"Welche Schrift wofür?",
			"Was passt zu welchem Zweck?",
			[
				["poster", "Plakat im Flur", "verb"],
				["book", "Eintrag im Heft", "subject"],
				["sketch", "Skizze beschriften", "accusative"],
				["note", "Zettel nur für dich", "time"],
			],
			[
				["sehr große Buchstaben", "poster", "Das liest man aus fünf Metern Entfernung."],
				["ruhige Schrift auf der Zeile", "book", "Das liest du aus der Nähe und auch später noch."],
				["kurze Wörter in Druckschrift", "sketch", "Neben einem Bild ist wenig Platz."],
				["schnelle Stichwörter", "note", "Die musst nur du lesen können."],
			],
			"Du passt deine Schrift dem Zweck an.",
		),
		mark(
			"text",
			"Schriftdetektiv",
			"Sam gibt Rückmeldungen zu einer Seite. Markiere die drei, die wirklich weiterhelfen.",
			[
				["Zwischen „der“ und „Bus“ fehlt eine Lücke.", "Ja. Das kann man sofort verbessern.", true],
				["Hässlich!", "Das tut weh und hilft nicht."],
				["Dein a sieht aus wie ein o.", "Ja. Du weißt, welchen Buchstaben du üben kannst.", true],
				["Schreib halt schöner.", "Und wie? Das ist zu ungenau."],
				["Die Zeile rutscht am Ende nach unten.", "Ja. Darauf kannst du achten.", true],
			],
			"Mit solchen Hinweisen kann man üben. Jetzt bist du auf Papier dran!",
		),
	],
	tips: [
		"Wer prüft am besten, ob man etwas lesen kann?",
		"Eine Plakatüberschrift liest man von Weitem.",
		"Verkrampft heißt: zu viel Druck.",
	],
	practice: {
		1: [
			choice(
				"one",
				"Deine Wörter kleben aneinander. Was änderst du zuerst?",
				"den Abstand zwischen den Wörtern",
				["die Farbe des Stifts", "das Schreibtempo auf doppelt so schnell"],
				"Nur eine Sache auf einmal, und zwar die, die stört.",
				"Was genau stört beim Lesen?",
			),
		],
		2: [
			tap(
				"check",
				"Mit welchen zwei Fragen prüfst du deine Seite?",
				["Kann Mira jedes Wort lesen, ohne zu raten?", "Bin ich als Erste fertig?", "Sitzen die Buchstaben auf der Zeile?", "Ist mein Stift teuer?"],
				[0, 2],
				"Beide Fragen betreffen die Lesbarkeit. Tempo und Preis tun das nicht.",
			),
			choice(
				"label",
				"Du zeichnest eine Blume und beschriftest Blüte, Stängel und Blatt. Wie schreibst du?",
				"in Druckbuchstaben neben das passende Teil",
				["in einem langen Satz unter das Bild", "so klein wie möglich in die Blüte"],
				"So sieht man sofort, welches Wort zu welchem Teil gehört.",
			),
			choice(
				"time",
				"Du schreibst von der Tafel ab und wirst immer unleserlicher. Was probierst du?",
				"Hand ausschütteln, lockerer halten und etwas langsamer schreiben",
				["fester drücken und durchhalten", "Buchstaben weglassen"],
				"Die Hand ist verkrampft. Weniger Druck und eine kurze Pause helfen.",
			),
		],
	},
};

const dokument: StudioLesson = {
	id: "d5-dokument",
	scene: "picture",
	picture: noticePage,
	explore: {
		kind: "words",
		slots: [
			"Überschrift:",
			["klein", "groß"],
			"Text:",
			["am Stück", "zwei Abschnitte"],
			"Bild:",
			["Hund", "Lageplan"],
		],
		goal: "a1 b1 c1",
		say: "Lina weiß auf einen Blick: Dienstag, Aula, und der Weg ist auch klar.",
	},
	finalLook: "a1 b1 c1",
	again: "Die Angaben für den Aushang",
	headline: "Ein Aushang, den man versteht",
	hook: "Lina wird aus dem Aushang nicht schlau. Gestalte ihn um, bis sie lächelt.",
	found:
		"Du hast kein Wort dazugeschrieben, nur geordnet. Gutes Gestalten hilft beim Verstehen.",
	pieces: [
		{
			kind: "text",
			title: "Überschrift und Absätze",
			text: "Die Überschrift nennt das Thema. Für jeden Gedanken gibt es einen eigenen Absatz.",
			look: "a1 b1 c0",
		},
		{
			kind: "text",
			title: "Wenig hervorheben",
			text: "Fett, groß oder farbig wird nur das Wichtigste. Leuchtet alles, dann fällt nichts mehr auf.",
			chips: [[c("verb", "Dienstag, Aula", "hervorgehoben"), c("plain", "Bring ein Buch mit.", "normal")]],
		},
		{
			kind: "text",
			title: "Bilder mit Aufgabe",
			text: "Ein Bild soll etwas erklären. Der Lageplan zeigt den Weg. Der Hund ist lieb, hilft hier aber nicht.",
			look: "a1 b1 c1",
		},
		{
			kind: "text",
			title: "Am Computer",
			text: "Für einen neuen Absatz drückst du die Eingabetaste. Viele Leerzeichen verrutschen beim nächsten Ändern.",
			chips: [[c("dative", "Eingabetaste ⏎", "Absatz"), c("plain", "␣␣␣␣␣␣␣", "verrutscht")]],
		},
	],
	rounds: [
		place(
			"steps",
			"Bau die Seite",
			"Was steht wo auf dem Aushang?",
			[
				["top", "oben", "start"],
				["left", "Abschnitt 1", "middle"],
				["right", "Abschnitt 2", "middle"],
				["low", "unten", "end"],
			],
			[
				["BÜCHERTAUSCH", "top", "Das Thema soll man zuerst sehen."],
				["Abgeben: Dienstag, Aula", "left", "Das kommt zeitlich zuerst."],
				["Auswählen: Donnerstag, Bücherei", "right", "Das kommt zeitlich danach."],
				["Lageplan mit markierter Aula", "low", "Das Bild ergänzt die Angaben."],
			],
			"Klar gegliedert, vom Thema bis zum Plan.",
		),
		place(
			"rows",
			"Welches Bild erklärt was?",
			"Such zu jedem Text das passende Bild.",
			[
				["way", "So kommst du zur Turnhalle", "place"],
				["fold", "So faltest du ein Boot", "accusative"],
				["time", "Unser Stundenplan", "time"],
				["animal", "Merkmale der Hauskatze", "dative"],
			],
			[
				["Plan mit Pfeilen", "way", "Hier geht es um einen Weg."],
				["vier nummerierte Schritte", "fold", "Hier geht es um eine Anleitung."],
				["Tabelle mit Tagen und Stunden", "time", "Hier geht es um Zeiten."],
				["Zeichnung mit Beschriftung", "animal", "Hier geht es um Körperteile."],
			],
			"Jedes Bild hat eine Aufgabe.",
		),
		mark(
			"text",
			"Zu bunt!",
			"Du darfst nur zwei Stellen hervorheben. Welche?",
			[
				["Liebe Kinder,", "Das ist die Anrede. Sie muss nicht auffallen."],
				["am Freitag um 14 Uhr", "Ja. Wer das übersieht, kommt zu spät.", true],
				["ist es so weit.", "Das ist nicht das Wichtigste."],
				["Wir treffen uns", "Das Wichtige kommt gleich danach."],
				["am Schultor.", "Ja. Den Ort müssen alle kennen.", true],
				["Wir freuen uns sehr.", "Nett, aber das muss nicht leuchten."],
			],
			"Zeit und Ort springen ins Auge. Mehr braucht es nicht.",
		),
	],
	tips: [
		"Das Kind sucht einen Weg.",
		"Was bleibt an seinem Platz, auch wenn du oben etwas änderst?",
		"Was muss man wissen, um rechtzeitig da zu sein?",
	],
	practice: {
		1: [
			choice(
				"caption",
				"Unter dem Lageplan steht noch nichts. Welche Beschriftung hilft?",
				"Aula: Abgabe am Dienstag",
				["Ein Plan", "Bild 1"],
				"Die Beschriftung sagt, was man auf dem Plan findet und warum es wichtig ist.",
				"Welche Beschriftung erklärt, wozu der Plan da ist?",
			),
		],
		2: [
			tap(
				"mistakes",
				"Welche zwei Entscheidungen machen eine Seite schwer lesbar?",
				["jede Zeile in einer anderen Farbe", "eine Überschrift", "sehr kleine Schrift für ein Plakat", "ein Rand"],
				[0, 2],
				"Zu viele Farben lenken ab, und kleine Schrift liest im Flur niemand.",
			),
			choice(
				"section",
				"Ein Text über das Schulfest nennt Essen, Spiele und Musik. Wie gliederst du ihn?",
				"drei Absätze mit je einer Zwischenüberschrift",
				["ein langer Absatz ohne Pause", "nach jedem Wort eine neue Zeile"],
				"Drei Themen, drei Absätze. So findet jeder schnell, was er sucht.",
			),
			choice(
				"font",
				"Eine Einladung für jüngere Kinder: Was ist am wichtigsten?",
				"eine gut lesbare Schrift in passender Größe",
				["eine verschnörkelte Schrift, weil sie edel aussieht", "alles in Großbuchstaben, ohne Absätze"],
				"Wer gerade erst flüssig lesen lernt, braucht klare Buchstaben.",
			),
		],
	},
};

const formular: StudioLesson = {
	id: "d5-formular",
	scene: "picture",
	picture: signUp,
	explore: {
		kind: "finds",
		spots: [
			{
				id: "last",
				x: 400,
				y: 116,
				r: 44,
				label: "Das Feld Nachname antippen",
				ask: "Nachname",
				answer: "Yilmaz. Der Familienname steht allein.",
			},
			{
				id: "first",
				x: 520,
				y: 188,
				r: 44,
				label: "Das Feld Vorname antippen",
				ask: "Vorname",
				answer: "Deniz. So wird man gerufen.",
			},
			{
				id: "form",
				x: 354,
				y: 260,
				r: 44,
				label: "Das Feld Klasse antippen",
				ask: "Klasse",
				answer: "5a. Kurz und genau.",
			},
			{
				id: "date",
				x: 456,
				y: 332,
				r: 44,
				label: "Das Feld Datum antippen",
				ask: "Datum",
				answer: "Welches? Hier muss Mira nachfragen.",
			},
		],
	},
	finalLook: "0 last first form date",
	again: "Das Übungsformular noch einmal lesen",
	headline: "Deniz bekommt einen Ausweis",
	hook: "Mira füllt für die erfundene Figur Deniz Yilmaz ein Formular aus. Tippe die Felder an.",
	found:
		"Jedes Feld will genau eine Angabe. Und wenn du etwas nicht weißt, fragst du nach.",
	pieces: [
		{
			kind: "text",
			title: "Wofür ist das Formular?",
			text: "Lies zuerst die Überschrift und alle Felder. Achte darauf, wie du schreiben sollst, zum Beispiel in Druckbuchstaben.",
			chips: [[c("subject", "Anmeldung Schulbücherei", "wofür?"), c("accusative", "in Druckbuchstaben", "wie?")]],
		},
		{
			kind: "text",
			title: "Ein Feld, eine Angabe",
			text: "Der Vorname steht nicht im Feld für den Nachnamen. Für jede Angabe gibt es einen Platz.",
			look: "0 last first form",
		},
		{
			kind: "text",
			title: "Nichts erfinden",
			text: "Du weißt etwas nicht? Lass das Feld frei und frag nach. Bei einer echten Anmeldung hilft dir eine erwachsene Person.",
			look: "0 last first form date",
		},
		{
			kind: "text",
			title: "Unterschrift",
			text: "Eine Unterschrift schreibst du selbst mit der Hand. Ein getippter Name ist nicht dasselbe.",
			chips: [[c("plain", "Deniz Yilmaz", "getippt"), c("genitive", "✎ Deniz Yilmaz", "unterschrieben")]],
		},
	],
	rounds: [
		place(
			"rows",
			"Anmeldung zum Lesekreis",
			"Die Übungsfigur heißt Lara Sommer, geht in die 5c und kommt mittwochs. Fülle aus!",
			[
				["last", "Nachname", "subject"],
				["first", "Vorname", "subject"],
				["form", "Klasse", "accusative"],
				["day", "Wochentag", "time"],
			],
			[
				["Sommer", "last", "Das klingt wie eine Jahreszeit, ist hier aber der Familienname."],
				["Lara", "first", "So wird das Kind gerufen."],
				["5c", "form", "Zahl und Buchstabe gehören zusammen."],
				["Mittwoch", "day", "Das ist ein Tag."],
			],
			"Alle Felder stimmen. Der Lesekreis kann kommen.",
		),
		mark(
			"text",
			"Fehler im Formular",
			"Drei Felder sind falsch ausgefüllt. Finde sie.",
			[
				["Nachname: Emil", "Richtig entdeckt: Emil ist der Vorname.", true],
				["Vorname: Emil", "Das passt: Emil ist ein Vorname."],
				["Klasse: 5b", "Das passt: eine Zahl und ein Buchstabe."],
				["Geburtsjahr: Mai", "Richtig entdeckt: Ein Jahr ist eine Zahl wie 2016.", true],
				["Ort: Augsburg", "Das passt: Augsburg ist eine Stadt."],
				["Postleitzahl: Augsburg", "Richtig entdeckt: Hier gehören fünf Ziffern hin.", true],
			],
			"Gut kontrolliert! Vor dem Abgeben lohnt sich ein letzter Blick.",
		),
		place(
			"boxes",
			"Eintragen, fragen oder für sich behalten?",
			"Du meldest dich bei einem Malwettbewerb der Schule an. Was tust du?",
			[
				["write", "eintragen", "dative"],
				["ask", "erst fragen", "accusative"],
				["keep", "nicht eintragen", "verb"],
			],
			[
				["mein Name", "write", "Den braucht der Wettbewerb."],
				["meine Klasse", "write", "Damit findet dich die Jury in der Schule."],
				["Telefonnummer der Eltern", "ask", "Das müssen deine Eltern erlauben."],
				["Unterschrift der Eltern", "ask", "Die darfst du nicht selbst schreiben."],
				["mein Passwort", "keep", "Das braucht niemand außer dir."],
			],
			"Du gibst nur heraus, was wirklich gebraucht wird.",
		),
	],
	tips: [
		"Deniz ist der Vorname. Und wie heißt die Familie?",
		"Eine Klasse besteht aus einer Zahl und einem Buchstaben.",
		"Erfundene Angaben richten bei echten Anmeldungen Schaden an.",
	],
	practice: {
		1: [
			tap(
				"fields",
				"Welche zwei Angaben gehören in das Feld „Straße und Hausnummer“?",
				["Gartenweg", "5a", "12", "Nürnberg"],
				[0, 2],
				"„Gartenweg 12“ ist die Straße mit der Hausnummer. Nürnberg ist der Ort.",
				"Eine Hausnummer ist nur eine Zahl.",
			),
		],
		2: [
			choice(
				"block",
				"Im Formular steht: „Bitte in Druckbuchstaben ausfüllen.“ Warum?",
				"damit andere jede Angabe sicher lesen können",
				["damit es länger dauert", "weil Schreibschrift verboten ist"],
				"Ein falsch gelesener Name führt zu Fehlern. Druckbuchstaben sind eindeutig.",
			),
			choice(
				"design",
				"Du entwirfst ein Formular für die Ausleihe von Spielen. Welche Felder brauchst du?",
				"Name, Klasse, Spiel, Rückgabetag",
				["Lieblingsfarbe, Haustier, Schuhgröße", "nur ein Feld: Alles"],
				"Man muss wissen, wer welches Spiel hat und wann es zurückkommt.",
			),
			choice(
				"date",
				"Im Feld „Datum“ steht nichts weiter. Deniz füllt das Formular am 7. Mai aus. Was klärt eine Nachfrage?",
				"ob das heutige Datum oder der Tag der Ausleihe gemeint ist",
				["ob Deniz ein schöner Name ist", "ob der Mai ein Monat ist"],
				"Das Feld ist ungenau. Wer nachfragt, muss nicht raten.",
			),
		],
	},
};

const bericht: StudioLesson = {
	id: "d5-bericht",
	scene: "picture",
	picture: spilledCrate,
	explore: {
		kind: "choose",
		options: [
			{
				text: "„Die schlimmste Katastrophe!“",
				say: "Bücher überall, alles bebt? So war das gar nicht. Das ist übertrieben.",
			},
			{
				text: "„Ari war schuld!“",
				say: "Weiß das jemand? Nein. Ari wird beschuldigt, ohne dass es einen Beleg gibt.",
			},
			{
				text: "„Drei Bücher fielen heraus.“",
				say: "Genau das ist passiert. Und zwei Kinder haben geholfen.",
			},
		],
	},
	finalLook: "3",
	again: "Die Notizen noch einmal lesen",
	headline: "Drei Bücher fielen aus der Kiste",
	hook: "In der Aula ist eine Kiste umgekippt. Welche Schlagzeile stimmt? Probier alle drei.",
	found:
		"Jeder Satz malt ein anderes Bild im Kopf. Ein Bericht zeigt nur das, was wirklich geschehen ist.",
	pieces: [
		{
			kind: "text",
			title: "Die W-Fragen",
			text: "Wer? Was? Wann? Wo? Wie? Und wenn du es sicher weißt: Warum?",
			chips: [
				[c("time", "Dienstag, erste Pause", "Wann?"), c("place", "Aula", "Wo?")],
				[c("subject", "zwei Kinder", "Wer?"), c("verb", "Kiste kippte um", "Was?")],
			],
		},
		{
			kind: "text",
			title: "Der Reihe nach",
			text: "Berichte, was zuerst geschah, was danach und was am Schluss. Meist steht ein Bericht im Präteritum.",
			chips: [
				[c("start", "Eine Kiste kippte um."), c("middle", "Drei Bücher fielen heraus."), c("end", "Zwei Kinder sammelten sie auf.")],
			],
		},
		{
			kind: "text",
			title: "Nichts dazuerfinden",
			text: "Du kennst den Grund nicht? Dann schreib genau das. Beschuldige niemanden, wenn du keinen Beleg hast.",
			chips: [[c("fact", "Warum die Kiste kippte, ist nicht bekannt.")]],
		},
		{
			kind: "text",
			title: "Sachlich bleiben",
			text: "Spannung und eigene Gefühle gehören in eine Erzählung. Ein Bericht informiert.",
			chips: [
				[c("genitive", "Plötzlich krachte es fürchterlich!", "Erzählung")],
				[c("subject", "Die Kiste fiel zu Boden.", "Bericht")],
			],
		},
	],
	rounds: [
		place(
			"boxes",
			"Fülle die W-Fragen",
			"Lies die Notizen und lege die Karten ab.",
			[
				["when", "Wann?", "time"],
				["where", "Wo?", "place"],
				["what", "Was?", "verb"],
				["why", "Warum?", "guess"],
			],
			[
				["am Dienstag in der ersten Pause", "when", "Das ist eine Zeitangabe."],
				["in der Aula", "where", "Das ist ein Ort."],
				["Eine Bücherkiste kippte um.", "what", "Das ist das Geschehen."],
				["Drei Bücher fielen heraus.", "what", "Auch das ist geschehen."],
				["nicht bekannt", "why", "Lies den letzten Satz der Notizen."],
			],
			"Eine Antwort heißt „nicht bekannt“. Auch das gehört in den Bericht.",
		),
		mark(
			"text",
			"Raus damit!",
			"In diesen Bericht haben sich drei unsachliche Stellen geschlichen. Markiere sie.",
			[
				["Am Dienstag kippte in der Aula eine Bücherkiste um.", "Zeit, Ort, Geschehen: Das ist sachlich."],
				["Es war einfach unfassbar!", "Ja. Das ist ein Gefühl, keine Information.", true],
				["Drei Bücher fielen heraus.", "Das steht in den Notizen."],
				["Bestimmt hat jemand getobt.", "Ja. Das ist nur eine Vermutung.", true],
				["Zwei Kinder sammelten die Bücher auf.", "Das steht in den Notizen."],
				["Mein Herz klopfte wie wild.", "Ja. Das passt in eine Erzählung.", true],
				["Schäden wurden nicht bemerkt.", "Das steht in den Notizen."],
			],
			"Übrig bleibt ein sauberer Bericht.",
		),
		mixer(
			"Vom Gerücht zum Bericht",
			"Wähle die sachliche Fassung.",
			["1", "2", "0", "3"],
			[
				[
					"Einleitung:",
					[
						["Ihr werdet es nicht glauben!", "Wer, wann, wo? Hier erfährt man nichts."],
						["Am Dienstag kippte in der Aula eine Kiste.", "Wann, wo und was: alles da.", true],
					],
				],
				[
					"Ursache:",
					[
						["Warum, ist nicht bekannt.", "Ehrlich und sachlich.", true],
						["Ari war sicher unvorsichtig.", "Dafür gibt es keinen Beleg."],
					],
				],
				[
					"Schluss:",
					[
						["Zum Glück lebt die Welt noch!", "Das ist übertrieben."],
						["Zwei Kinder sammelten die Bücher auf.", "Das steht in den Notizen.", true],
					],
				],
			],
			"Fertig zum Druck in der Pausenpost.",
		),
	],
	tips: [
		"Was weiß man, und was vermutet man nur?",
		"Such die Einleitung, die zwei W-Fragen beantwortet.",
		"Vergleiche jede Angabe mit den Notizen.",
	],
	practice: {
		1: [
			tap(
				"wh",
				"„Am Montag brach im Musikraum ein Notenständer.“ Welche zwei W-Fragen beantworten die Wörter „Am Montag“ und „im Musikraum“?",
				["Wann?", "Warum?", "Wo?", "Wer?"],
				[0, 2],
				"„Am Montag“ nennt die Zeit, „im Musikraum“ den Ort.",
				"Eine Zeit und ein Ort. Welche Fragewörter passen?",
			),
		],
		2: [
			choice(
				"accident",
				"Zwei Radfahrer sind zusammengestoßen. Einer sagt: „Der andere fuhr viel zu schnell.“ Wie berichtest du das?",
				"„Nach Angaben eines Radfahrers fuhr der andere zu schnell.“",
				["„Der andere Radfahrer war schuld.“", "„Radfahrer fahren immer zu schnell.“"],
				"Du sagst, von wem die Angabe stammt. Bewiesen ist sie damit noch nicht.",
			),
			choice(
				"order",
				"Welche Reihenfolge passt für einen Bericht?",
				"Feueralarm – alle verlassen das Haus – Entwarnung nach zehn Minuten",
				["Entwarnung – Feueralarm – alle verlassen das Haus", "alle verlassen das Haus – Entwarnung – Feueralarm"],
				"Ein Bericht folgt der Zeit: erst der Alarm, zuletzt die Entwarnung.",
			),
			choice(
				"kind",
				"„Da! Ein Rumpeln! Mira erstarrte.“ Woran merkst du, dass das kein Bericht ist?",
				"Der Text baut Spannung auf, statt zu informieren.",
				["Der Text steht im Präteritum.", "Es kommt ein Name vor."],
				"Auch Berichte stehen im Präteritum und nennen Namen. Die Ausrufe machen den Unterschied.",
			),
		],
	},
};

const vorgang: StudioLesson = {
	id: "d5-vorgang",
	scene: "picture",
	picture: foldedBookmark,
	explore: {
		kind: "beats",
		calls: ["Falten", "Wieder öffnen", "Zusammenlegen", "Namen schreiben"],
		captions: [
			"„Falte das Blatt längs in der Mitte.“",
			"„Öffne es wieder.“ Jetzt siehst du die Faltlinie.",
			"„Leg es an der Linie noch einmal zusammen und drück es flach.“",
			"„Schreib zum Schluss deinen Namen auf die Vorderseite.“",
		],
	},
	finalLook: "4",
	again: "Die Stichwörter noch einmal lesen",
	headline: "Vier Schritte, ein Lesezeichen",
	hook: "Ein Blatt, ein Stift, vier Schritte. Hol dir Papier und mach mit!",
	found:
		"Du konntest mitfalten, weil jeder Satz genau einen Schritt genannt hat.",
	pieces: [
		{
			kind: "text",
			title: "Erst das Material",
			text: "Nenn zuerst alles, was man braucht. Sonst sucht jemand mittendrin nach einem Stift.",
			chips: [[c("start", "ein Blatt Papier"), c("start", "ein Stift")]],
		},
		{
			kind: "text",
			title: "Dann Schritt für Schritt",
			text: "Bring die Schritte in die richtige Reihenfolge. Wörter wie „zuerst“, „danach“ und „zum Schluss“ zeigen sie an.",
			chips: [[c("time", "Zuerst"), c("time", "Danach"), c("time", "Dann"), c("time", "Zum Schluss")]],
		},
		{
			kind: "text",
			title: "Genaue Verben",
			text: "„Mach das Papier irgendwie“ hilft niemandem. „Falte“, „öffne“ und „drücke“ sagen, was die Hände tun.",
			look: "1",
		},
		{
			kind: "text",
			title: "Bleib bei einer Ansprache",
			text: "Entscheide dich für „Falte …“ oder „Man faltet …“ und wechsle nicht. Meist passt das Präsens.",
			chips: [[c("verb", "Falte das Blatt. Öffne es wieder.")], [c("verb", "Man faltet das Blatt. Man öffnet es wieder.")]],
		},
	],
	rounds: [
		place(
			"steps",
			"Die Anleitung ordnen",
			"In welcher Reihenfolge klappt es?",
			[
				["mat", "Material", "start"],
				["one", "Zuerst", "middle"],
				["two", "Danach", "middle"],
				["three", "Dann", "middle"],
				["end", "Zum Schluss", "end"],
			],
			[
				["ein Blatt und ein Stift", "mat", "Das legst du dir vorher bereit."],
				["Falte das Blatt längs.", "one", "Noch ist das Blatt glatt."],
				["Öffne es wieder.", "two", "Öffnen kann man nur, was gefaltet ist."],
				["Leg es zusammen und drück es flach.", "three", "Dafür brauchst du die Faltlinie."],
				["Schreib deinen Namen darauf.", "end", "Das machst du auf dem fertigen Lesezeichen."],
			],
			"Mit dieser Anleitung schafft es jeder.",
		),
		mixer(
			"Genauer sagen",
			"Welcher Satz sagt den Händen, was sie tun sollen?",
			["0", "1", "3", "4"],
			[
				[
					"Zuerst:",
					[
						["Mach das Blatt kleiner.", "Schneiden, reißen, falten? Das bleibt offen."],
						["Falte das Blatt längs in der Mitte.", "Das Verb und die Stelle sind klar.", true],
					],
				],
				[
					"Danach:",
					[
						["Streiche mit dem Daumen über die Kante.", "Man sieht die Bewegung vor sich.", true],
						["Kümmere dich um die Kante.", "Wie denn? Such ein genaues Verb."],
					],
				],
				[
					"Zum Schluss:",
					[
						["Mach es noch schön.", "Was heißt „schön“ hier?"],
						["Schreib deinen Namen auf die Vorderseite.", "Was und wo: Beides ist klar.", true],
					],
				],
			],
			"Klare Verben, klare Schritte.",
		),
		mark(
			"text",
			"Hier wechselt jemand",
			"Zwei Sätze passen nicht zur Ansprache „Falte …“. Markiere sie.",
			[
				["Nimm ein Blatt Papier.", "„Nimm“ spricht dich direkt an. Das passt."],
				["Falte es längs.", "„Falte“ spricht dich direkt an. Das passt."],
				["Dann öffnet man es wieder.", "Ja. Plötzlich heißt es „man“.", true],
				["Drück die Kante flach.", "„Drück“ spricht dich direkt an. Das passt."],
				["Ich habe meinen Namen daraufgeschrieben.", "Ja. Das erzählt von gestern, statt anzuleiten.", true],
				["Leg das Lesezeichen in dein Buch.", "„Leg“ spricht dich direkt an. Das passt."],
			],
			"Jetzt klingt die Anleitung wie aus einem Guss.",
		),
	],
	tips: [
		"Stell dir vor, du hast so etwas noch nie gemacht. Was brauchst du?",
		"Bei welchem Satz wissen deine Hände sofort, was sie tun?",
		"Am besten merkst du es, wenn jemand die Anleitung ausprobiert.",
	],
	practice: {
		1: [
			choice(
				"tea",
				"Anleitung für einen Obstsalat. Was kommt zuerst?",
				"Obst waschen",
				["Obst in die Schüssel geben", "Salat umrühren"],
				"Gewaschen wird vor dem Schneiden, umgerührt erst ganz am Ende.",
				"Was musst du tun, bevor du schneidest?",
			),
		],
		2: [
			choice(
				"missing",
				"„Pumpe den Reifen auf. Schraube das Ventil zu. Fahr los.“ Ein Kind fragt: „Womit?“ Was fehlt der Anleitung?",
				"die Angabe, dass man eine Luftpumpe braucht",
				["ein lustiger Schluss", "die Farbe des Fahrrads"],
				"Das Material gehört an den Anfang.",
			),
			tap(
				"verbs",
				"Welche zwei Verben sind für eine Bastelanleitung genau genug?",
				["machen", "ausschneiden", "tun", "aufkleben"],
				[1, 3],
				"„Ausschneiden“ und „aufkleben“ zeigen eine bestimmte Bewegung.",
			),
			choice(
				"test",
				"Wie findest du am besten heraus, ob deine Anleitung verständlich ist?",
				"Jemand macht sie nach, und ich schaue still zu.",
				["Ich lese sie mir selbst dreimal vor.", "Ich zähle die Wörter."],
				"Wo die andere Person stockt, fehlt noch etwas. Du selbst kennst die Schritte ja schon.",
			),
		],
	},
};

export const SCHREIBEN = [
	schreibplan,
	weiterschreiben,
	tierbeschreibung,
	brief,
	ueberarbeiten,
	handschrift,
	dokument,
	formular,
	bericht,
	vorgang,
];
