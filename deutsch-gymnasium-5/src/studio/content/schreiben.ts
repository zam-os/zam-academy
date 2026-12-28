// Schreibtisch: Schreiben.
import {
	bookSwapNews,
	bookmark,
	draftPage,
	ideaStar,
	letter,
	redString,
	screenText,
} from "../scenes/schreibtisch";
import type { StudioLesson } from "../types";
import { c, choice, mark, mixer, place, tap, write } from "./make";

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
	slips: [
		"Dein Lieblingsbuch hilft niemandem bei der Abgabe.",
		"Das klingt nach einem Rückblick. Gesucht sind Ort und Tag.",
	],
	jobs: [
		"Plane einen Aushang mit Überschrift und zwei Absätzen.",
		"Schreib drei Einstiege: Einer erzählt, einer informiert, einer begründet.",
	],
	starts: ["Büchertausch …", "Bring …", "Abgabe ist …"],
	own: tap(
		"needed",
		"Du informierst über ein Spielefest. Welche zwei Ideen brauchst du?",
		["Samstag, 14 Uhr", "Meine Schwester mag Karten.", "Turnhalle", "Der Himmel ist blau."],
		[0, 2],
		"Zeit und Ort braucht jeder, der kommen möchte.",
		"Frag dich: Wann und wo?",
	),
	bonus: [
		choice(
			"persuade",
			"Du willst überzeugen: Die Schule soll eine dritte Tischtennisplatte kaufen. Welcher Einstieg passt?",
			"„Wir brauchen eine dritte Platte, denn viele Kinder warten die ganze Pause.“",
			[
				"„An unserer Schule stehen zwei Tischtennisplatten aus Beton.“",
				"„Plötzlich krachte es, und die zweite Platte brach mitten im Spiel zusammen.“",
			],
			"Zum Überzeugen brauchst du eine Meinung und einen Grund. „Plötzlich krachte es“ beginnt eine Erzählung, und der Satz über die Platten aus Beton informiert nur.",
			"Such den Satz mit einer Forderung und einem Grund.",
		),
		tap(
			"cut",
			"Du erzählst von einem Gewitter beim Zelten. Welche zwei Ideen streichst du?",
			[
				"Der Donner krachte.",
				"Zelte gibt es ab 40 Euro.",
				"Lina hielt die Lampe fest.",
				"Blitze entstehen in hohen Wolken.",
				"Regen tropfte auf meinen Schlafsack.",
			],
			[1, 3],
			"Der Preis und die Erklärung über Blitze informieren nur. In deiner Geschichte zählt, was ihr seht, hört und tut.",
			"Was erlebt ihr im Zelt? Alles andere kann weg.",
		),
	],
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
	slips: [
		"Jetzt erzählt jemand über Mira. Wer hat vorher erzählt?",
		"„Er“ ist eine andere Person. Bleib bei „ich“.",
	],
	jobs: [
		"Schreib zwei Sätze weiter. Bleib beim Ich.",
		"Erfinde ein anderes Ende. Beide Hinweise kommen vor.",
	],
	starts: ["Ich folgte …", "Hinter dem Regal …"],
	own: tap(
		"tense",
		"Welche zwei Verben passen zu einer Geschichte im Präteritum?",
		["ich lief", "ich laufe", "ich rief", "ich rufe"],
		[0, 2],
		"„lief“ und „rief“ stehen im Präteritum. Die anderen stehen im Präsens.",
		"Denk dir „gestern“ davor.",
	),
	bonus: [
		choice(
			"view",
			"Anfang: „Wir schlichen über den Dachboden. Eine Kiste wackelte.“ Welcher Satz passt?",
			"„Wir hielten uns an den Händen und gingen näher.“",
			[
				"„Sie halten sich an den Händen und gehen näher.“",
				"„Die Kiste überlegte, wen sie erschrecken sollte.“",
			],
			"„Wir“ und das Präteritum bleiben. Was eine Kiste denkt, können die Kinder nicht wissen.",
			"Prüfe zwei Dinge: Wer erzählt? In welcher Zeitform?",
		),
		choice(
			"solve",
			"Welcher Schluss löst Schnur und Piepsen auf?",
			"„Die Schnur gehörte zu einem Wecker, der noch piepste.“",
			[
				"„Hinter dem Regal piepste ein kleiner Vogel und flog davon.“",
				"„Die Schnur gehörte zu einem Wollknäuel.“",
			],
			"Der Wecker erklärt beide Hinweise auf einmal. Der Vogel erklärt nur das Piepsen, das Wollknäuel nur die Schnur.",
			"Es gibt zwei Hinweise. Der Schluss muss beide erklären.",
		),
	],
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
			leads: true,
		},
		{
			kind: "text",
			title: "Geh auf die andere Person ein",
			text: "Antworte zuerst auf ihre Nachricht. Danach erzählst du, was du möchtest.",
			chips: [
				[c("subject", "Schade, dass du nicht kommen kannst.", "Antwort")],
				[c("verb", "Ich erzähle dir, wie es war.", "dein Anliegen")],
			],
			leads: true,
		},
		{
			kind: "text",
			title: "Und eine E-Mail?",
			text: "Datum und Ort brauchst du dort nicht. Dafür gibt es den Betreff. Er sagt mit wenigen Wörtern, worum es geht.",
			chips: [[c("accusative", "Zweiter Büchertausch im Mai?", "Betreff")]],
		},
		{
			kind: "text",
			title: "Eine Bitte begründen",
			text: "Nenne Anlass, Wunsch und Grund. Dann versteht die andere Person, warum dir das wichtig ist.",
			chips: [
				[c("verb", "Können wir die Bücherei in der Pause öffnen?", "Wunsch")],
				[c("time", "Nach dem Unterricht fährt mein Bus.", "Grund")],
			],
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
			"Eine Bitte an Frau Aydin",
			"Die Bücherei soll öfter öffnen. Was ist Wunsch, was ist Grund, und was hilft nicht?",
			[
				["wish", "Wunsch", "verb"],
				["why", "Grund", "time"],
				["no", "hilft der Bitte nicht", "plain"],
			],
			[
				["Können wir auch am Dienstag kommen?", "wish", "Hier möchte jemand etwas haben."],
				["Dürfen wir in der Pause Bücher ausleihen?", "wish", "Hier möchte jemand etwas haben."],
				["Nach dem Unterricht fährt sofort mein Bus.", "why", "Das erklärt, warum die Pause besser passt."],
				["Viele Kinder haben mittags keine Zeit.", "why", "Das erklärt, warum die Bitte wichtig ist."],
				["Sonst bin ich beleidigt.", "no", "Das setzt unter Druck, erklärt aber nichts."],
			],
			"Wunsch und Grund zusammen: So eine Bitte nimmt man ernst.",
		),
	],
	tips: [
		"Schau auf das Satzzeichen nach der Anrede.",
		"Mina hat geschrieben, dass sie am Donnerstag nicht kann.",
		"In Deutschland steht nach „Viele Grüße“ üblicherweise nichts.",
	],
	slips: [
		"Nach dem Komma der Anrede geht der Satz weiter. Also kein großes V.",
		"Das Komma steht schon in der ersten Zeile.",
	],
	jobs: [
		"Antworte Mina auf ihre Nachricht.",
		"Bitte Frau Aydin per E-Mail um eine zusätzliche Öffnungszeit.",
	],
	starts: ["Liebe Mina,", "vielen Dank für …", "Viele Grüße"],
	own: choice(
		"subject",
		"Du schreibst eine E-Mail wegen eines vergessenen Hefts. Welcher Betreff passt?",
		"Heft im Klassenzimmer vergessen",
		["Hallo", "Wichtig!!!"],
		"Der Betreff sagt schon vor dem Öffnen, worum es geht.",
		"Welcher Betreff verrät das Thema?",
	),
	bonus: [
		tap(
			"errors",
			"„Lieber Opa,\nDanke für das Paket.\nViele Grüße,\nBen“\nAn welchen zwei Stellen stimmt etwas nicht?",
			["Lieber Opa,", "Danke für das Paket.", "Viele Grüße,", "Ben"],
			[1, 2],
			"Nach der Anrede mit Komma schreibst du „danke“ klein. Nach „Viele Grüße“ steht kein Komma.",
			"Prüfe den Buchstaben nach der Anrede und das Satzzeichen beim Gruß.",
		),
		choice(
			"replyboth",
			"Mina schreibt: „Ich war krank und habe den Tausch verpasst. Welches Buch hast du genommen?“ Wie schreibst du nach „Liebe Mina,“ weiter, damit du auf beides eingehst?",
			"„schade, dass du krank warst. Ich habe ein Buch über Eisvögel genommen.“",
			[
				"„ich habe ein Buch über Eisvögel genommen. Es hat viele Bilder.“",
				"„gute Besserung! Der Tausch war richtig schön, und es kamen viele Kinder.“",
			],
			"Du gehst auf Minas Krankheit ein und beantwortest die Frage nach dem Buch. In den anderen Anfängen fehlt eines davon.",
			"Minas Nachricht hat zwei Teile. Such zu jedem eine Antwort.",
		),
	],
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
	slips: [
		"Einzelne Wörter prüfst du zuletzt. Erst muss der Inhalt stimmen.",
		"Das Aussehen kommt ganz am Ende.",
	],
	jobs: [
		"Verbessere den Entwurf: Überschrift, Uhrzeit und Ort.",
		"Gib zu deinem Entwurf zwei Rückmeldungen und überarbeite ihn.",
	],
	starts: ["Lesenacht …", "Wir treffen uns …"],
	own: choice(
		"first",
		"Mira bemerkt einen Tippfehler und dass der Treffpunkt fehlt. Was verbessert sie zuerst?",
		"den fehlenden Treffpunkt",
		["den Tippfehler", "die Farbe der Schrift"],
		"Der Inhalt kommt zuerst. Vielleicht schreibt Mira den Satz danach sowieso neu.",
		"Denk an die Reihenfolge der drei Runden.",
	),
	bonus: [
		tap(
			"stumble",
			"In welchen zwei Sätzen steckt noch ein Fehler?",
			[
				"Wir geben die Bücher ab.",
				"Danach gehen wir in die bücherei.",
				"Dort suchen wir uns eins aus.",
				"Frau Aydin helft uns dabei.",
			],
			[1, 3],
			"„Bücherei“ ist ein Nomen und wird großgeschrieben. Und es heißt „Frau Aydin hilft“.",
			"Prüfe in jedem Satz die Nomen und die Verben.",
		),
		write(
			"repair",
			"„Am Mittwoch sortiert wir die bücher.“\nSchreib den Satz ohne Fehler auf.",
			["Am Mittwoch sortieren wir die Bücher."],
			"Zu „wir“ gehört „sortieren“, und „Bücher“ ist ein Nomen. Richtig ist: „Am Mittwoch sortieren wir die Bücher.“",
			"Es sind zwei Fehler: einer beim Verb, einer bei der Großschreibung.",
		),
	],
};

const ereignis: StudioLesson = {
	id: "d5-ereignis",
	scene: "picture",
	picture: bookSwapNews,
	explore: {
		kind: "choose",
		options: [
			{ text: "Sensation! Hunderte Bücher!", say: "Hunderte? Gezählt wurden dreißig. Opa bekommt ein falsches Bild." },
			{ text: "Das war der beste Tag!", say: "Das ist Junas Gefühl. Was geschehen ist, erfährt Opa nicht." },
			{ text: "30 Bücher getauscht", say: "Gezählt und belegt. Jetzt weiß Opa, was passiert ist." },
		],
	},
	finalLook: "3",
	again: "Die Notizen noch einmal lesen",
	headline: "30 Bücher wechseln die Besitzer",
	hook: "Juna schreibt über den Büchertausch. Opa war nicht dabei. Welche Meldung hilft ihm? Probier alle drei.",
	found: "Nur eine Meldung sagt, was wirklich geschehen ist. Das braucht man, wenn man nicht dabei war.",
	pieces: [
		{
			kind: "text",
			title: "Zuerst die W-Fragen",
			text: "Wer, was, wann, wo? Mit diesen Angaben versteht jeder, worum es geht.",
			chips: [
				[c("subject", "die Klasse 5a", "Wer?"), c("verb", "tauscht Bücher", "Was?")],
				[c("time", "am Donnerstag", "Wann?"), c("place", "in der Aula", "Wo?")],
			],
		},
		{
			kind: "text",
			title: "Dann der Ablauf",
			text: "Schreib in der Reihenfolge, in der alles geschah. Am Ende nennst du das Ergebnis.",
			chips: [
				[c("start", "Abgabe", "zuerst"), c("middle", "Sortieren", "danach"), c("end", "Auswahl", "zum Schluss")],
			],
		},
		{
			kind: "text",
			title: "Nur, was sicher ist",
			text: "Schreib auf, was jemand gesehen oder gezählt hat. Was du nur vermutest, lässt du weg.",
			chips: [
				[c("fact", "30 Bücher wechselten die Besitzer.", "gezählt")],
				[c("guess", "Bestimmt waren alle glücklich.", "vermutet")],
			],
		},
		{
			kind: "text",
			title: "Ohne Wertung",
			text: "„Super“ oder „der beste Tag“ zeigen dein Gefühl. In eine sachliche Information gehört das nicht.",
			chips: [
				[c("verb", "Das war ein Riesenspaß!", "Wertung")],
				[c("fact", "Das Team sortierte nach Themen.", "Information")],
			],
		},
	],
	rounds: [
		place(
			"rows",
			"Notizen zuordnen",
			"Welche Notiz beantwortet welche Frage?",
			[
				["who", "Wer?", "subject"],
				["what", "Was?", "verb"],
				["when", "Wann?", "time"],
				["where", "Wo?", "place"],
				["end", "Mit welchem Ergebnis?", "fact"],
			],
			[
				["Klasse 5a", "who", "Das sind die Kinder, die alles organisieren."],
				["Büchertausch", "what", "So heißt das Ereignis."],
				["Donnerstag, zweite Pause", "when", "Das ist eine Zeitangabe."],
				["Aula", "where", "Das ist ein Raum in der Schule."],
				["30 Bücher haben neue Besitzer", "end", "Das steht erst fest, wenn alles vorbei ist."],
			],
			"Fünf Fragen, fünf Antworten: Die Meldung kann beginnen.",
		),
		mark(
			"text",
			"Raus aus der Meldung!",
			"Drei Sätze sind nicht sachlich. Markiere sie.",
			[
				["In der Aula fand ein Büchertausch statt.", "Das ist geschehen und lässt sich prüfen."],
				["Das war einfach genial!", "Ja: Das ist eine Wertung.", true],
				["Zuerst gaben die Kinder ihre Bücher ab.", "Das ist der erste Schritt des Ablaufs."],
				["Bestimmt waren alle aufgeregt.", "Ja: „Bestimmt“ zeigt eine Vermutung.", true],
				["Danach wurden die Bücher sortiert.", "Das ist der zweite Schritt des Ablaufs."],
				["Es waren ungefähr eine Million.", "Ja: Das ist übertrieben.", true],
				["Übrige Bücher kamen in die Schulbücherei.", "Das ist ein Ergebnis aus den Notizen."],
			],
			"Wertung, Vermutung und Übertreibung sind draußen.",
		),
		mixer(
			"Sachlich formulieren",
			"Wähle, was in die Zeitung darf.",
			["0", "0", "0", "3"],
			[
				[
					"In der zweiten Pause",
					[
						["ging es in der Aula richtig ab.", "Was ist denn geschehen? Das bleibt offen."],
						["tauschten Kinder in der Aula Bücher.", "Wer, was, wann und wo: Alles ist da.", true],
					],
				],
				[
					"Insgesamt",
					[
						["wechselten 30 Bücher die Besitzer.", "Diese Zahl steht in den Notizen.", true],
						["waren es unfassbar viele Bücher.", "„Unfassbar viele“ kann niemand nachprüfen."],
					],
				],
				[
					"Der Rest",
					[
						["war wohl niemandem gut genug.", "„Wohl“ zeigt eine Vermutung."],
						["ging in die Schulbücherei.", "Auch das steht in den Notizen.", true],
					],
				],
			],
			"Klar, geprüft und ohne Übertreibung. So kommt es in die Pausenpost.",
		),
	],
	tips: [
		"Welchen Satz könnte jemand nachzählen?",
		"Geh die Fragen der Reihe nach durch und such zu jeder die Antwort im Satz.",
		"Lies nach, was in den Notizen auf „erst Abgabe“ folgt.",
	],
	slips: [
		"„Bestimmt“ und „alle“ sind Vermutungen. Hat jemand nachgefragt?",
		"„Muss gewesen sein“ ist geraten. Gesucht ist etwas Nachprüfbares.",
	],
	jobs: [
		"Schreib aus den Notizen eine Meldung mit vier Sätzen.",
		"„Hunderte Bücher, alle jubelten“? Stell die Meldung richtig.",
	],
	starts: ["Am Donnerstag …", "Die Klasse 5a …", "Insgesamt …"],
	own: tap(
		"facts",
		"Welche zwei Angaben sind sachlich?",
		["um zehn Uhr", "viel zu früh", "in der Turnhalle", "leider ziemlich voll"],
		[0, 2],
		"Uhrzeit und Ort kann jemand nachprüfen. „Viel zu früh“ und „leider“ werten.",
		"Was könnte jemand nachprüfen?",
	),
	bonus: [
		tap(
			"judging",
			"Welche zwei Wörter werten und müssen aus der Meldung?",
			["Leider", "kamen", "am Freitag", "nur", "40 Gäste", "in die Aula."],
			[0, 3],
			"„Leider“ und „nur“ verraten, was du davon hältst. Sachlich heißt es: „Am Freitag kamen 40 Gäste in die Aula.“",
			"Welche Wörter kannst du streichen, ohne dass eine Angabe fehlt?",
		),
		choice(
			"tickets",
			"Mira sagt: „Bestimmt waren 100 Leute da.“ Ari schätzt 50. An der Kasse wurden 62 Karten verkauft.\nWas schreibst du in deine Meldung?",
			"„An der Kasse wurden 62 Karten verkauft.“",
			[
				"„Es kamen ungefähr 75 Gäste zum Konzert.“",
				"„Zwischen 50 und 100 Gäste besuchten das Konzert.“",
			],
			"Die 62 Karten hat jemand gezählt, das kannst du nachprüfen. 100 und 50 sind nur geschätzt, und aus zwei Schätzungen wird keine gesicherte Angabe.",
			"Welche Zahl hat jemand gezählt, welche nur geschätzt?",
		),
	],
};

const textverarbeitung: StudioLesson = {
	id: "d5-textverarbeitung",
	scene: "picture",
	picture: screenText,
	explore: {
		kind: "beats",
		calls: ["Überschrift absetzen", "Absätze machen", "Tag und Ort verschieben", "Selbst noch einmal lesen"],
		captions: [
			"„Büchertausch“ steht jetzt allein. Man sieht sofort, worum es geht.",
			"Satzzeichen, große Anfänge und ein Absatz: Jeder Gedanke hat seinen Platz.",
			"Tag und Ort stehen jetzt oben. Die Rechtschreibhilfe meldet null Fehler. Stimmt das?",
			"Nein! „Seit“ gibt es, aber hier muss es „Seid“ heißen. Das hast nur du gemerkt.",
		],
	},
	finalLook: "4",
	again: "Die ungeordnete Einladung noch einmal lesen",
	headline: "Null Fehler? Von wegen!",
	hook: "Auf Samis Bildschirm herrscht Durcheinander. Räum die Einladung Schritt für Schritt auf.",
	found: "Umstellen geht am Bildschirm schnell. Den letzten Fehler findet trotzdem nur ein Mensch.",
	pieces: [
		{
			kind: "text",
			title: "Ein Absatz für jeden Gedanken",
			text: "Beginnt ein neuer Gedanke oder Schritt, machst du einen Absatz. So findet man alles schneller.",
			look: "2",
		},
		{
			kind: "text",
			title: "Drei Werkzeuge",
			text: "Markiere eine Stelle. Dann kannst du sie ersetzen, löschen oder an einen besseren Platz verschieben.",
			chips: [[c("verb", "ersetzen"), c("verb", "löschen"), c("verb", "verschieben")]],
		},
		{
			kind: "text",
			title: "Danach neu lesen",
			text: "Ein verschobener Satz passt vielleicht nicht mehr zum Satz davor. Lies nach jeder Änderung noch einmal.",
			chips: [[c("guess", "Dort gibt es Kuchen.", "Wo denn?"), c("place", "Kommt in die Aula.")]],
		},
		{
			kind: "text",
			title: "Was die Hilfe nicht sieht",
			text: "Die Rechtschreibhilfe prüft, ob es ein Wort gibt. Ob es in deinen Satz passt, prüfst du selbst.",
			chips: [
				[c("guess", "Seit bitte leise.", "kein Alarm")],
				[c("dative", "Seid bitte leise.", "richtig")],
			],
			leads: true,
		},
	],
	rounds: [
		place(
			"steps",
			"Eine neue Einladung",
			"Verschiebe die Sätze an ihren Platz.",
			[
				["title", "Überschrift", "start"],
				["when", "Wann und wo?", "time"],
				["what", "Was machen wir?", "middle"],
				["do", "Was ist noch zu tun?", "end"],
			],
			[
				["Spielenachmittag", "title", "Ein einziges Wort sagt, worum es geht."],
				["Am Freitag treffen wir uns in Raum 4.", "when", "Hier stehen Tag und Ort."],
				["Wir probieren neue Brettspiele aus.", "what", "Hier erfährst du, was geschieht."],
				["Meldet euch bitte bis Mittwoch an.", "do", "Darum bittet die Einladung am Schluss."],
			],
			"Übersichtlich! Jeder findet sofort, was wichtig ist.",
		),
		mark(
			"text",
			"Was die Hilfe übersieht",
			"Null Fehler gemeldet? Drei Wörter passen trotzdem nicht. Finde sie.",
			[
				["Ihr", "„Ihr“ stimmt. Schau auf das Wort dahinter."],
				["seit", "Ja: „Ihr seid“, eine Form von „sein“.", true],
				["alle eingeladen!", "Hier stimmt alles."],
				["Es gibt", "Hier stimmt alles."],
				["fiel", "Ja: Gemeint ist eine Menge, also „viel“.", true],
				["zu essen.", "Hier stimmt alles."],
				["Wir", "Hier stimmt alles."],
				["mahlen", "Ja: Bilder „malt“ man. „Mahlen“ tut die Mühle.", true],
				["bunte Plakate.", "Hier stimmt alles."],
			],
			"Seid, viel, malen: Alle drei gibt es doppelt, und du hast sie erkannt.",
		),
		place(
			"rows",
			"Welcher Griff hilft?",
			"Ordne jedem Problem den passenden Arbeitsschritt zu.",
			[
				["twice", "doppelter Satz", "verb"],
				["late", "Ort ganz unten", "place"],
				["glued", "zwei Themen am Stück", "time"],
				["same", "dreimal „toll“", "accusative"],
			],
			[
				["löschen", "twice", "Einer der beiden Sätze ist zu viel."],
				["verschieben", "late", "Die Angabe ist gut, nur der Platz nicht."],
				["Absatz einfügen", "glued", "Zwischen zwei Gedanken gehört Luft."],
				["ersetzen", "same", "Such zwei andere Wörter dafür."],
			],
			"Vier Probleme, vier Handgriffe. Das geht schnell.",
		),
	],
	tips: [
		"Warum blieb die Rechtschreibhilfe bei „Seit“ still?",
		"Wo findest du Ort und Termin auf einen Blick?",
		"Ihr sollt leise sein. Welche Verbform passt zu „ihr“?",
	],
	slips: [
		"Die Hilfe prüft Wörter. Was der Satz bedeutet, liest nur du.",
		"Auch Namen werden rot markiert, obwohl sie stimmen.",
	],
	jobs: [
		"Verbessere die Einladung: Überschrift, Absätze, Fehler.",
		"Schreib deine eigene Einladung und verschieb eine Angabe.",
	],
	starts: ["Büchertausch", "Kommt alle …", "Seid bitte …"],
	own: choice(
		"paragraph",
		"Wo setzt du einen Absatz?",
		"wenn ein neuer Gedanke beginnt",
		["nach jedem Komma", "immer nach zehn Wörtern"],
		"Der Absatz zeigt: Jetzt kommt etwas Neues.",
		"Denk an die zwei Teile von Samis Einladung.",
	),
	bonus: [
		write(
			"unmarked",
			"„Wir wahren gestern in der Aula.“\nDie Rechtschreibhilfe markiert nichts. Trotzdem ist ein Wort falsch. Schreib den Satz richtig auf.",
			["Wir waren gestern in der Aula."],
			"„Wir waren gestern in der Aula.“ Das Wort „wahren“ gibt es auch, zum Beispiel in „ein Geheimnis wahren“. Deshalb meldet die Hilfe keinen Fehler.",
			"Ein Wort gibt es zwar, aber es bedeutet etwas anderes. Welche Form von „sein“ gehört hierher?",
		),
		tap(
			"newparts",
			"Die Einladung soll drei Absätze bekommen. Mit welchen zwei Sätzen beginnt ein neuer Absatz?",
			[
				"Am Freitag ist Büchertausch in der Aula.",
				"Er beginnt um 14 Uhr.",
				"Bring höchstens drei Bücher mit.",
				"Sie sollen sauber und vollständig sein.",
				"Fragen beantwortet Frau Aydin.",
			],
			[2, 4],
			"Zuerst geht es um Zeit und Ort. „Bring höchstens drei Bücher mit“ beginnt das Mitbringen, und mit „Fragen beantwortet Frau Aydin“ kommt der dritte Gedanke.",
			"Schreib neben jeden Satz ein Stichwort. Wo wechselt das Thema?",
		),
	],
};

const vorgang: StudioLesson = {
	id: "d5-vorgang",
	scene: "picture",
	picture: bookmark,
	explore: {
		kind: "beats",
		calls: ["Verzieren", "Lochen", "Einfädeln", "Verknoten"],
		captions: [
			"„Verziere den Papierstreifen mit Buntstiften.“",
			"„Stanze oben ein Loch.“",
			"„Zieh das Band durch das Loch.“",
			"„Verknote das Band.“ Fertig ist das Lesezeichen!",
		],
	},
	finalLook: "4",
	again: "Die Stichwörter noch einmal lesen",
	headline: "Vier Schritte, ein Lesezeichen",
	hook: "Papier, Stifte, Locher, Band: Bau das Lesezeichen Schritt für Schritt.",
	found: "So klappt es nur in dieser Reihenfolge. Ohne Loch hätte das Band keinen Halt.",
	pieces: [
		{
			kind: "text",
			title: "Ziel und Material",
			text: "Sag zuerst, was entsteht und was man braucht. Sonst sucht jemand mittendrin nach dem Locher.",
			chips: [[c("start", "Papierstreifen"), c("start", "Buntstifte"), c("start", "Locher"), c("start", "Band")]],
		},
		{
			kind: "text",
			title: "Dann Schritt für Schritt",
			text: "Bring die Schritte in die richtige Reihenfolge. Kleine Wörter zeigen sie an.",
			chips: [[c("time", "Zuerst"), c("time", "Danach"), c("time", "Dann"), c("time", "Zum Schluss")]],
		},
		{
			kind: "text",
			title: "Genaue Verben",
			text: "„Mach das Ding da rein“ hilft niemandem. „Stanze“, „zieh“ und „verknote“ sagen, was die Hände tun.",
			look: "3",
		},
		{
			kind: "text",
			title: "Bleib bei einer Form",
			text: "Entscheide dich zum Beispiel für die Du-Form und wechsle nicht. Die Zeitform ist das Präsens.",
			chips: [[c("verb", "Du stanzt ein Loch. Du ziehst das Band hindurch.")]],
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
				["Papierstreifen, Buntstifte, Locher, Band", "mat", "Das legst du dir vorher bereit."],
				["Verziere den Streifen.", "one", "Solange der Streifen glatt daliegt, malt es sich am besten."],
				["Stanze oben ein Loch.", "two", "Das Loch brauchst du, bevor das Band kommt."],
				["Zieh das Band hindurch.", "three", "Dafür muss es schon ein Loch geben."],
				["Verknote das Band.", "end", "Das hält alles zusammen, wenn das Band drin ist."],
			],
			"Mit dieser Anleitung gelingt das Lesezeichen.",
		),
		mixer(
			"Genauer sagen",
			"Welcher Satz sagt den Händen, was sie tun sollen?",
			["0", "1", "2", "4"],
			[
				[
					"Zuerst:",
					[
						["Mach den Streifen schön.", "Womit denn? Such ein genaues Verb."],
						["Bemale den Streifen mit Buntstiften.", "Verb und Werkzeug sind klar.", true],
					],
				],
				[
					"Danach:",
					[
						["Stanze oben in der Mitte ein Loch.", "Was und wo: Beides ist klar.", true],
						["Da muss noch ein Loch hin.", "Wo genau? Und wie kommt es dorthin?"],
					],
				],
				[
					"Zum Schluss:",
					[
						["Mach das Band irgendwie fest.", "„Irgendwie“ lässt alles offen."],
						["Zieh das Band hindurch und verknote es.", "Zwei genaue Handgriffe hintereinander.", true],
					],
				],
			],
			"Klare Verben, klare Schritte.",
		),
		mark(
			"text",
			"Hier wechselt jemand",
			"Zwei Sätze passen nicht zur Form „Nimm …“. Markiere sie.",
			[
				["Nimm einen Papierstreifen.", "„Nimm“ spricht dich direkt an. Das passt."],
				["Bemale ihn bunt.", "„Bemale“ spricht dich direkt an. Das passt."],
				["Dann stanzt man ein Loch.", "Ja: Plötzlich heißt es „man“.", true],
				["Zieh das Band hindurch.", "„Zieh“ spricht dich direkt an. Das passt."],
				["Ich habe es verknotet.", "Ja: Das erzählt etwas, statt anzuleiten.", true],
				["Leg das Lesezeichen in dein Buch.", "„Leg“ spricht dich direkt an. Das passt."],
			],
			"Jetzt klingt die Anleitung wie aus einem Guss.",
		),
	],
	tips: [
		"Stell dir vor, du hältst das Band in der Hand. Wo soll es hin?",
		"Das Band steckt schon im Loch. Was hält es dort fest?",
		"Bei welchem Satz wissen deine Hände sofort, was sie tun?",
	],
	slips: [
		"Wo soll das Band hindurch? Das Loch gibt es noch nicht.",
		"Probier es in Gedanken: Ohne Loch lässt sich nichts einfädeln.",
	],
	jobs: [
		"Schreib die Anleitung in vier Sätzen.",
		"Erklär einem jüngeren Kind, wie es eine Buchstelle wiederfindet.",
	],
	starts: ["Du brauchst …", "Zuerst …", "Danach …", "Zum Schluss …"],
	own: choice(
		"salad",
		"Anleitung für einen Obstsalat. Was kommt zuerst?",
		"das Obst waschen",
		["das Obst in die Schüssel geben", "den Salat umrühren"],
		"Gewaschen wird vor dem Schneiden, umgerührt erst ganz am Ende.",
		"Was musst du tun, bevor du schneidest?",
	),
	bonus: [
		write(
			"address",
			"Deine Anleitung sagt „Falte …“ und „Drücke …“. Nur ein Satz passt nicht: „Man schneidet den Rand ab.“ Schreib ihn passend auf.",
			["Schneide den Rand ab."],
			"„Schneide den Rand ab“ hat dieselbe Ansprache wie „Falte“ und „Drücke“. Mit „man“ würdest du wechseln.",
			"Beginne mit dem Verb, so wie bei „Falte …“.",
		),
		choice(
			"search",
			"Jemand bastelt nach deiner Anleitung. Mitten in Schritt 3 springt die Person auf und sucht eine Schere. Was verbesserst du?",
			"Ich nenne die Schere ganz oben beim Material.",
			[
				"Ich nummeriere die Schritte und schreibe mehr Abstand dazwischen.",
				"Ich schreibe in Schritt 3 ein genaueres Verb.",
			],
			"Was man braucht, steht vor dem ersten Schritt. Nummern und genaue Verben sind gut, aber die Schere fehlt dann immer noch.",
			"Wann hätte die Person die Schere schon holen sollen?",
		),
	],
};

export const SCHREIBEN = [
	schreibplan,
	weiterschreiben,
	brief,
	ueberarbeiten,
	ereignis,
	textverarbeitung,
	vorgang,
];
