// Schreibtisch: Schreiben.
import {
	draftPage,
	ideaStar,
	letter,
	lostDog,
	redString,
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

export const SCHREIBEN = [
	schreibplan,
	weiterschreiben,
	tierbeschreibung,
	brief,
	ueberarbeiten,
];
