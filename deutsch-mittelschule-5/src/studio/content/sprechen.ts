// Hörstudio: Sprechen und Zuhören.
import {
	announcement,
	caretakerInterview,
	learningPath,
	shedAtDusk,
	tornPoster,
	wayThroughSchool,
	windowQuarrel,
} from "../scenes/hoerstudio";
import type { StudioLesson } from "../types";
import { c, choice, mark, mixer, place, tap } from "./make";

const zuhoeren: StudioLesson = {
	id: "d5-zuhoeren",
	scene: "picture",
	picture: announcement,
	explore: {
		kind: "beats",
		calls: ["Durchsage starten", "Genauer hinhören", "Noch genauer hinhören"],
		captions: [
			"„Krrk … Bücherei … krrk.“ Lina weiß jetzt, worum es geht.",
			"„Am Mi… krrk.“ War das Mittwoch?",
			"„… geschlossen!“ Aber wann genau? Und wohin mit dem Buch?",
		],
	},
	finalLook: "3",
	again: "Durchsage noch einmal hören oder nachlesen",
	headline: "Bücherei zu – wohin mit dem Buch?",
	hook: "Im Flur knackt der Lautsprecher. Was bekommt Lina trotzdem mit?",
	found:
		"Zuerst hörst du nur das Thema heraus, danach die Einzelheiten. Was fehlt, kannst du erfragen.",
	pieces: [
		{
			kind: "listen",
			picture: false,
			title: "Erstes Hören: Worum geht es?",
			text: "Hör die Durchsage einmal ganz an. Schreib noch nichts auf. Es reicht, wenn du das Thema nennen kannst.",
		},
		{
			kind: "listen",
			picture: true,
			title: "Zweites Hören: Was muss ich wissen?",
			text: "Jetzt notierst du wichtige Stichwörter: Wann? Wo? Bei wem?",
		},
		{
			kind: "text",
			title: "Kurz notieren",
			text: "Ein Stichwort hält die Hauptaussage fest. Den ganzen Satz brauchst du nicht.",
			chips: [
				[
					c(
						"plain",
						"Das Treffen wurde von Dienstag auf Donnerstag verlegt.",
						"gehört",
					),
				],
				[c("time", "Treffen neu: Donnerstag", "notiert")],
			],
			leads: true,
		},
		{
			kind: "text",
			title: "Wiederholen und nachfragen",
			text: "Sag die Nachricht mit eigenen Worten. Dann merkst du, was dir fehlt, und fragst genau danach.",
			chips: [
				[c("time", "Am Donnerstag ist das Treffen.", "wiederholt")],
				[c("place", "In welchem Raum?", "nachgefragt")],
			],
			leads: true,
		},
	],
	rounds: [
		place(
			"boxes",
			"Drei Fächer für drei Nachrichten",
			"Wohin gehört jede Angabe aus der Durchsage?",
			[
				["closed", "Bücherei zu", "time"],
				["back", "Buch zurückgeben", "place"],
				["longer", "Buch verlängern", "subject"],
			],
			[
				["Mittwoch", "closed", "An diesem Tag kannst du nicht in die Bücherei."],
				["große Pause", "closed", "In dieser Zeit ist die Bücherei zu."],
				["Donnerstag", "back", "Das ist der Tag, an dem du ein Buch abgeben kannst."],
				["Raum 12", "back", "Dieser Raum ist der Ort für die Rückgabe."],
				["Frau Aydin", "longer", "Sie hilft, wenn du ein Buch länger behalten willst."],
			],
			"Alles sortiert. Jetzt weißt du, wann, wo und bei wem.",
		),
		mark(
			"notes",
			"Zu viel auf dem Zettel",
			"Streiche die drei Zeilen, die dir nicht weiterhelfen.",
			[
				["Bücherei: Mi zu", "Diese Zeile brauchst du. Sie nennt die Hauptaussage."],
				["Der Lautsprecher hat geknackt.", "Richtig: Das Knacken gehört nicht zur Nachricht.", true],
				["Rückgabe: Do, Raum 12", "Diese Zeile brauchst du. Sie nennt Tag und Ort."],
				["Ich mag Bücher über Pferde.", "Richtig: Davon war in der Durchsage keine Rede.", true],
				["verlängern: Fr. Aydin", "Diese Zeile brauchst du. Sie nennt, wer hilft."],
				["Die Stimme klang nett.", "Richtig: Die Stimme sagt dir nicht, was du tun sollst.", true],
			],
			"Jetzt steht nur noch das Wichtige da.",
		),
		place(
			"rows",
			"Die passende Nachfrage",
			"Etwas war zu leise. Welche Frage holt genau diese Angabe zurück?",
			[
				["day", "Tag verpasst", "time"],
				["room", "Raum verpasst", "place"],
				["name", "Name verpasst", "subject"],
				["sure", "Alles gehört, aber unsicher", "fact"],
			],
			[
				["An welchem Tag ist die Rückgabe?", "day", "Diese Frage bringt dir einen Wochentag."],
				["Wo gebe ich das Buch ab?", "room", "Mit „Wo“ fragst du nach einem Ort."],
				["Wer kann mein Buch verlängern?", "name", "Mit „Wer“ fragst du nach einer Person."],
				["Also Mittwoch zu, Donnerstag Rückgabe. Stimmt das?", "sure", "Hier wiederholt jemand alles mit eigenen Worten."],
			],
			"Jede Frage trifft genau die Lücke.",
		),
	],
	tips: [
		"Die Uhrzeit fehlt. Welche Frage bringt sie dir?",
		"Achte darauf, ob die Notiz stimmt: Wie lange ist die Bücherei zu?",
		"Eine gute Nachfrage nennt genau die Angabe, die fehlt.",
	],
	own: tap(
		"main",
		"Tippe auf die Hauptaussage der Durchsage.",
		[
			"Am Mittwoch ist die Bücherei in der großen Pause zu.",
			"Die Bücherei hat neue Regale.",
			"Raum 12 liegt neben dem Fenster.",
		],
		[0],
		"Um die Schließung geht es in der ganzen Durchsage. Regale und Fenster kommen nicht vor.",
		"Welcher Satz sagt, warum es die Durchsage gibt?",
	),
	bonus: [
		tap(
			"wrongnotes",
			"Durchsage: „Der Ausflug am Freitag beginnt um acht Uhr. Treffpunkt ist der Haupteingang, nicht die Turnhalle. Bringt Regenjacken mit.“\nWelche zwei Stichwörter hat Ben falsch notiert?",
			["Freitag", "9 Uhr", "Turnhalle", "Regenjacke"],
			[1, 2],
			"Der Ausflug beginnt um acht Uhr, und der Treffpunkt ist der Haupteingang. „Freitag“ und „Regenjacke“ stimmen.",
			"Vergleiche jedes Stichwort mit der Durchsage. Achte auf das Wort „nicht“.",
		),
		choice(
			"shortest",
			"„Die Lesegruppe trifft sich diese Woche nicht am Dienstag, sondern am Donnerstag zur selben Zeit in Raum 8.“\nWelche Notiz ist kurz und enthält trotzdem alles Wichtige?",
			"Lesegruppe neu: Donnerstag, gleiche Zeit, Raum 8",
			[
				"Lesegruppe: Dienstag fällt aus, dafür anderer Tag",
				"Neu: Donnerstag, zur gleichen Zeit wie immer, Raum 8",
			],
			"Hier steht, wer sich wann und wo trifft. „Anderer Tag“ nennt keinen neuen Termin, und in der Notiz mit „wie immer“ fehlt, wer sich trifft.",
			"Prüfe jede Notiz: Wer? Wann? Wo?",
		),
	],
};

const vortrag: StudioLesson = {
	id: "d5-vortrag",
	scene: "picture",
	picture: wayThroughSchool,
	explore: {
		kind: "beats",
		calls: ["Einstieg sagen", "Treppe erklären", "Richtung zeigen", "Ziel nennen"],
		captions: [
			"„Ich zeige dir den Weg von der Aula zur Bücherei.“",
			"„Geh die Treppe hoch.“ Kurze Pause.",
			"„Oben gehst du nach links.“ Kurze Pause.",
			"„Tür 12, gleich neben dem Fenster. Geschafft!“",
		],
	},
	finalLook: "4",
	again: "Stichwortzettel noch einmal lesen",
	headline: "In drei Schritten zur Bücherei",
	hook: "Lina ist neu an der Schule. Führe sie Satz für Satz zur Bücherei.",
	found:
		"Vier kurze Sätze und zwei Pausen haben gereicht. Der Weg auf dem Plan hat dabei geholfen.",
	pieces: [
		{
			kind: "text",
			title: "Was sollen sie danach wissen?",
			text: "Entscheide das zuerst. Dann ordnest du deine Stichwörter: Einstieg, Hauptteil, Abschluss.",
			chips: [
				[
					c("start", "Von der Aula zur Bücherei", "Einstieg"),
					c("middle", "Treppe – links – Tür 12", "Hauptteil"),
					c("end", "Habt ihr Fragen?", "Abschluss"),
				],
			],
		},
		{
			kind: "text",
			title: "Ein Bild für die schwierige Stelle",
			text: "Plan, Bild oder Plakat: Zeig damit, was man beim Zuhören leicht verpasst. Hier ist das die Treppe mit dem Pfeil.",
			look: "2",
		},
		{
			kind: "text",
			title: "Pausen helfen beim Mitdenken",
			text: "Mach nach jedem Richtungswechsel eine kurze Pause. Schau in dieser Zeit zu deinen Zuhörenden.",
			chips: [
				[c("place", "Treppe hoch"), c("plain", "Pause"), c("place", "oben links"), c("plain", "Pause")],
			],
		},
	],
	rounds: [
		place(
			"steps",
			"Dein Vortrag in fünf Karten",
			"Lege die Karten in die richtige Reihenfolge.",
			[
				["intro", "Einstieg", "start"],
				["one", "Schritt 1", "middle"],
				["two", "Schritt 2", "middle"],
				["three", "Schritt 3", "middle"],
				["close", "Abschluss", "end"],
			],
			[
				["Ich zeige euch den Weg zur Bücherei.", "intro", "Dieser Satz sagt, worum es geht. Wann brauchen das die anderen?"],
				["von der Aula die Treppe hoch", "one", "In der Aula geht der Weg los."],
				["oben links", "two", "Dafür musst du schon oben sein, aber noch nicht an der Tür."],
				["Tür 12 neben dem Fenster", "three", "Die Tür ist das Ziel des Weges."],
				["Habt ihr noch Fragen?", "close", "Das fragst du, wenn alles erklärt ist."],
			],
			"So findet auch ein neues Kind den Weg.",
		),
		mark(
			"notes",
			"Vom Text zum Stichwort",
			"Drei Zeilen sind ganze Sätze zum Ablesen. Streiche sie.",
			[
				["Start: Aula", "Das ist ein gutes Stichwort. Es bleibt."],
				["Als Nächstes müsst ihr jetzt die ganze Treppe hochgehen.", "Genau: „Treppe hoch“ reicht.", true],
				["oben links", "Kurz und klar. Das bleibt."],
				["Dort oben ist es übrigens manchmal ziemlich laut.", "Genau: Das hilft niemandem auf dem Weg.", true],
				["Tür 12, Fenster", "Ein paar Wörter, und du weißt weiter. Das bleibt."],
				["Und nun möchte ich euch gerne die Tür beschreiben.", "Genau: Sprich lieber frei, statt so etwas abzulesen.", true],
			],
			"Jetzt kannst du frei sprechen und trotzdem nichts vergessen.",
		),
		mixer(
			"Besser vortragen",
			"Wähle, was den Zuhörenden hilft. Lina geht mit.",
			["1", "2", "3", "4"],
			[
				[
					"Mein Bild:",
					[
						["ein Foto vom Pausenhof", "Schön, aber der Weg ist darauf nicht zu sehen."],
						["ein Plan mit Pfeilen", "Auf dem Plan kannst du jeden Schritt zeigen.", true],
					],
				],
				[
					"An der Treppe:",
					[
						["kurz warten und auf den Pfeil zeigen", "So kommen alle mit.", true],
						["schnell weiterreden", "Dann verpassen viele die Richtung."],
					],
				],
				[
					"Mein Blick:",
					[
						["die ganze Zeit auf den Zettel", "So merkst du nicht, ob dich alle verstehen."],
						["zu den Zuhörenden", "Du siehst, wer noch eine Frage hat.", true],
					],
				],
			],
			"Lina steht vor Tür 12. Dein Vortrag hat funktioniert.",
		),
	],
	tips: [
		"Was soll man am Ende können? Den Weg finden.",
		"Ein neues Kind weiß noch nichts über den Weg.",
		"Wer nicht mitkommt, braucht Zeit und etwas zum Hinschauen.",
	],
	own: tap(
		"words",
		"Welche zwei Einträge passen auf einen Stichwortzettel?",
		[
			"Treppe hoch",
			"Danach geht ihr ganz langsam weiter, bis ihr oben seid.",
			"Tür 12",
		],
		[0, 2],
		"Stichwörter sind kurz. Den ganzen Satz bildest du erst beim Sprechen.",
		"Such die beiden kürzesten Einträge.",
	),
	bonus: [
		tap(
			"pause",
			"Nach welchen zwei Sätzen ist eine Pause besonders wichtig?",
			[
				"„Hallo, ich bin Emre.“",
				"„Geht an der Turnhalle rechts.“",
				"„Dann nehmt ihr die zweite Tür links.“",
				"„Danke fürs Zuhören.“",
			],
			[1, 2],
			"„Geht an der Turnhalle rechts“ und „Dann nehmt ihr die zweite Tür links“ nennen eine Richtung. Die Zuhörenden stellen sich den Weg erst vor.",
			"Wo müssen die Zuhörenden sich etwas merken oder vorstellen?",
		),
		choice(
			"keyword",
			"Im Vortrag sagst du: „Die Bücherei hat montags und mittwochs in der zweiten Pause geöffnet.“ Welcher Eintrag hilft dir auf dem Stichwortzettel am meisten?",
			"offen: Mo + Mi, 2. Pause",
			[
				"Öffnungszeiten der Bücherei",
				"Die Bücherei hat montags und mittwochs in der zweiten Pause geöffnet.",
			],
			"„Offen: Mo + Mi, 2. Pause“ enthält alle Angaben, ist aber kein Satz zum Ablesen. „Öffnungszeiten“ allein sagt dir nicht, wann.",
			"Der Eintrag soll kurz sein und dir trotzdem jede Angabe verraten.",
		),
	],
};

const vorlesen: StudioLesson = {
	id: "d5-vorlesen",
	scene: "picture",
	picture: shedAtDusk,
	explore: {
		kind: "beats",
		calls: ["Weiterlesen", "Warten …", "Weiterlesen", "Unter den Korb schauen"],
		captions: [
			"„Beim Aufschließen raschelte es.“",
			"„Sie wartete.“",
			"„Dann klopfte es. Dreimal.“",
			"„Unter dem Korb saß ein Spatz.“",
		],
	},
	finalLook: "3",
	again: "Den Erzähltext noch einmal lesen",
	headline: "Dreimal klopft es im Schuppen",
	hook: "„Mira holte ihr Rad aus dem Schuppen.“ Lies laut weiter und nimm dir Zeit.",
	found:
		"Beim Warten wird es spannend. Genau so wirkt beim Vorlesen eine Pause.",
	pieces: [
		{
			kind: "text",
			title: "Der rote Faden",
			text: "Erzähl zuerst die Ausgangslage. Dann folgen die Schritte bis zur Überraschung. Zum Schluss kommt der Ausgang.",
			chips: [
				[
					c("start", "Mira holt ihr Rad.", "Ausgangslage"),
					c("middle", "Es raschelt und klopft.", "Schritte"),
					c("end", "Ein Spatz!", "Ausgang"),
				],
			],
		},
		{
			kind: "text",
			title: "Der Text zeigt dir die Pausen",
			text: "Satzzeichen, Absätze und Sinnabschnitte sind Haltestellen. Nach „Dann klopfte es.“ wirkt eine Pause besonders stark.",
			look: "2",
		},
		{
			kind: "text",
			title: "Betonung und Tempo",
			text: "Mach wichtige Wörter hörbar. „Dreimal“ kannst du langsamer lesen als den Rest.",
			chips: [
				[c("plain", "Dann klopfte es."), c("accusative", "Drei – mal.", "langsam")],
			],
		},
		{
			kind: "text",
			title: "Gedichte: Lies nach dem Sinn",
			text: "Manchmal läuft ein Satz über zwei Verse. Dann liest du am Ende der Zeile weiter, statt anzuhalten.",
			chips: [
				[c("place", "Der Regen klopft ans Fensterbrett"), c("plain", "ohne Pause")],
				[c("place", "und weckt den kleinen Spatz im Bett.")],
			],
			leads: true,
		},
	],
	rounds: [
		place(
			"steps",
			"Erzähl der Reihe nach",
			"Ordne die Karten zu einem roten Faden.",
			[
				["where", "Ausgangslage", "start"],
				["first", "erstes Zeichen", "middle"],
				["peak", "Spannung", "middle"],
				["end", "Ausgang", "end"],
			],
			[
				["Mira holt ihr Rad aus dem Schuppen.", "where", "Hier erfährst du, wer wo ist. Das müssen alle zuerst wissen."],
				["Beim Aufschließen raschelt es.", "first", "Das ist der erste Hinweis, dass etwas nicht stimmt."],
				["Sie wartet. Es klopft dreimal.", "peak", "Hier ist es am spannendsten."],
				["Unter dem Korb sitzt ein Spatz.", "end", "Damit ist das Rätsel gelöst."],
			],
			"Wer dir zuhört, bleibt bis zum Spatz gespannt.",
		),
		mark(
			"text",
			"Wo hältst du an?",
			"Tippe drei Sätze an, nach denen eine Pause spannend wirkt.",
			[
				["Mira holte ihr Rad aus dem Schuppen.", "Hier ist noch alles ruhig. Such eine Stelle, an der man wissen will, was kommt."],
				["Beim Aufschließen raschelte es.", "Ja. In der Pause fragt man sich: Was war das?", true],
				["Sie wartete.", "Ja. Mira wartet, und die Zuhörenden warten mit.", true],
				["Dann klopfte es.", "Ja. Das Klopfen darf nachklingen.", true],
				["Dreimal.", "Ja. Nach diesem Wort will jeder wissen, wer da klopft.", true],
				["Unter dem Korb saß ein Spatz.", "Jetzt ist das Rätsel gelöst. Die Spannung liegt davor."],
			],
			"Drei gute Haltestellen. Probier sie laut aus.",
			3,
		),
		mixer(
			"Dein Vorleseplan",
			"Wähle zu jeder Stelle, wie du sie liest.",
			["1", "2", "3", "4"],
			[
				[
					"„Sie wartete.“",
					[
						["sofort weiterlesen", "Dann ist die Spannung weg, bevor sie da ist."],
						["danach still sein", "Eine kurze Stille, und alle lauschen.", true],
					],
				],
				[
					"„Dreimal.“",
					[
						["langsam und deutlich", "So hört man das Klopfen fast mit.", true],
						["so schnell es geht", "Dann überhört man das wichtige Wort."],
					],
				],
				[
					"„Unter dem Korb saß ein Spatz.“",
					[
						["in Wortgruppen", "Der Satz bleibt verständlich, und die Überraschung kommt an.", true],
						["Silbe für Silbe", "Dabei geht der Sinn verloren."],
					],
				],
			],
			"Dein Plan steht. Lies den Text jetzt einmal laut.",
		),
	],
	tips: [
		"Die Pause soll den Sinn nicht zerreißen.",
		"Wer zuhört, braucht zuerst einen Ort und eine Figur.",
		"Lies den Satz probeweise laut. Was klingt natürlich?",
	],
	own: choice(
		"tempo",
		"„Langsam, ganz langsam öffnete sich die Tür.“\nWie liest du den Satz?",
		"ruhig und mit wenig Tempo",
		["so schnell wie möglich", "alle Wörter gleich laut gerufen"],
		"Das Tempo passt zum Inhalt: Die Tür geht langsam auf.",
		"Lies nach, wie sich die Tür bewegt.",
	),
	bonus: [
		choice(
			"verse",
			"„Der Wind erzählt den alten Bäumen / von Schiffen, Meer und Möwenträumen.“\nWas machst du beim Schrägstrich?",
			"ohne Pause weiterlesen, denn der Satz geht weiter",
			[
				"eine lange Pause machen, denn die Zeile ist zu Ende",
				"die Stimme ganz senken wie bei einem Punkt",
			],
			"„Erzählt … von Schiffen“ gehört zusammen. Der Sinn zählt mehr als das Zeilenende.",
			"Lies beide Zeilen laut. Wo ist der Satz wirklich zu Ende?",
		),
		choice(
			"mira",
			"Du erzählst die Szene aus Miras Sicht. Welcher Satz passt?",
			"„Ich hielt die Luft an, denn es klopfte schon wieder.“",
			[
				"„Mira hielt die Luft an, denn es klopfte schon wieder.“",
				"„Ich wartete, und der Spatz freute sich schon sehr auf mich.“",
			],
			"Mira sagt „ich“ und erzählt nur, was sie selbst merkt. Was der Spatz fühlt, kann sie nicht wissen.",
			"Stell dir vor, du bist Mira. Welches Wort benutzt du für dich selbst?",
		),
	],
};

const gespraech: StudioLesson = {
	id: "d5-gespraech",
	scene: "picture",
	picture: windowQuarrel,
	explore: {
		kind: "choose",
		options: [
			{
				text: "Fenster ganz auf",
				say: "Frische Luft für Ari! Aber Jo friert, und die Blätter fliegen davon.",
			},
			{
				text: "Fenster bleibt zu",
				say: "Jo hat es warm. Ari kann in der stickigen Luft nicht denken.",
			},
			{
				text: "Kurz lüften, Jo rückt weg",
				say: "Zwei Minuten frische Luft, und Jo sitzt nicht im Zug. Das passt für beide.",
			},
		],
	},
	finalLook: "3",
	again: "Den Streit noch einmal nachlesen",
	headline: "Zwei Minuten Frischluft beenden den Streit",
	hook: "Ari ist es zu stickig, Jo ist es zu kalt. Probier alle drei Lösungen aus.",
	found:
		"Nur eine Lösung hilft beiden. Man findet sie, wenn man weiß, was der andere braucht.",
	pieces: [
		{
			kind: "text",
			title: "Erst zuhören",
			text: "Lass die andere Person ausreden. Sag dann mit eigenen Worten, was du verstanden hast.",
			chips: [[c("subject", "Du brauchst den Stift fürs Plakat.", "verstanden")]],
		},
		{
			kind: "text",
			title: "Dann ein Ich-Satz mit Grund",
			text: "Sag, was du brauchst und warum. Ein Vorwurf macht den Streit nur größer.",
			chips: [
				[
					c("verb", "Ich brauche ihn auch,", "Wunsch"),
					c("time", "weil meine Überschrift fehlt.", "Grund"),
				],
			],
		},
		{
			kind: "text",
			title: "Und jetzt ein Vorschlag",
			text: "Such eine Lösung, die für beide passt. Eine Frage lässt der anderen Person die Wahl.",
			chips: [[c("dative", "Darf ich ihn zwei Minuten nutzen?", "Vorschlag")]],
		},
		{
			kind: "text",
			title: "Mit wem sprichst du?",
			text: "Unter Freunden darf es locker klingen. Mit einer neuen Lehrkraft sprichst du höflich und in Standardsprache.",
			chips: [
				[c("place", "Leihst du ihn mir kurz?", "Freundin")],
				[c("genitive", "Dürfte ich mir bitte den Stift ausleihen?", "Lehrkraft")],
			],
		},
	],
	rounds: [
		place(
			"boxes",
			"Wer braucht was?",
			"Ordne die Sätze zu. Einer passt zu beiden.",
			[
				["ari", "Ari", "verb"],
				["both", "beide", "dative"],
				["jo", "Jo", "subject"],
			],
			[
				["Hier ist es stickig.", "ari", "Wen stört die schlechte Luft?"],
				["Ich möchte das Fenster öffnen.", "ari", "Wer will lüften?"],
				["Ich friere.", "jo", "Wem ist kalt?"],
				["Ich sitze direkt am Fenster.", "jo", "Lies nach, wer am Fenster sitzt."],
				["Ich will konzentriert arbeiten.", "both", "Das wünscht sich nicht nur einer von ihnen."],
			],
			"Beide wollen dasselbe: in Ruhe arbeiten. Damit lässt sich etwas anfangen.",
		),
		place(
			"steps",
			"Ari sucht die richtigen Worte",
			"Bring Aris Sätze in eine Reihenfolge, die den Streit löst.",
			[
				["heard", "verstanden", "subject"],
				["wish", "Ich-Satz", "verb"],
				["why", "Grund", "time"],
				["idea", "Vorschlag", "dative"],
			],
			[
				["„Du frierst hier am Fenster.“", "heard", "Hier wiederholt Ari, was er von Jo gehört hat."],
				["„Ich möchte gern lüften,", "wish", "Hier sagt Ari, was er selbst möchte."],
				["weil es so stickig ist.“", "why", "Das Wort „weil“ verrät es."],
				["„Lüften wir kurz, und du setzt dich so lange zu mir?“", "idea", "Hier fragt Ari nach einer Lösung für beide."],
			],
			"Jo fühlt sich verstanden und kann Ja sagen.",
		),
		mixer(
			"Der passende Ton",
			"Zu wem sprichst du? Wähle den Satz, der passt.",
			["0", "0", "0", "3"],
			[
				[
					"Zu deiner Freundin:",
					[
						["Sehr geehrte Mira, würden Sie rutschen?", "Das klingt unter Freundinnen seltsam steif."],
						["Rutschst du ein Stück?", "Kurz, freundlich und passend.", true],
					],
				],
				[
					"Zur neuen Lehrerin:",
					[
						["Entschuldigung, darf ich Sie etwas fragen?", "Höflich und in Standardsprache.", true],
						["Hey, warte mal!", "Das klingt unhöflich, wenn ihr euch kaum kennt."],
					],
				],
				[
					"Wenn dich jemand unterbricht:",
					[
						["Du redest immer dazwischen!", "Das ist ein Vorwurf. Er macht den Streit größer."],
						["Ich möchte bitte zu Ende sprechen.", "Ein Ich-Satz, ruhig und klar.", true],
					],
				],
			],
			"Der Ton stimmt. So hört man dir gern zu.",
		),
	],
	tips: [
		"Prüfe jede Lösung zweimal: einmal für Ari, einmal für Jo.",
		"Wer unterbrochen wird, möchte zu Ende sprechen.",
		"Wie sprichst du mit Erwachsenen, die du siezt?",
	],
	own: tap(
		"isentence",
		"Welche zwei Sätze sind Ich-Sätze ohne Vorwurf?",
		[
			"Ich kann mich so nicht konzentrieren.",
			"Du nervst!",
			"Ich hätte gern fünf Minuten Ruhe.",
			"Immer bist du so laut!",
		],
		[0, 2],
		"Beide sagen, wie es dir geht oder was du brauchst. Die anderen greifen jemanden an.",
		"Schau auf das erste Wort und auf den Ton.",
	),
	bonus: [
		choice(
			"hidden",
			"Du möchtest den Vorwurf „Nie hilfst du beim Aufräumen!“ anders sagen. Welcher Satz ist ein Ich-Satz ohne versteckten Vorwurf?",
			"„Ich schaffe es nicht allein, weil so viel herumliegt.“",
			[
				"„Ich finde, dass du nie hilfst.“",
				"„Ich räume hier alles alleine auf, und du sitzt nur herum.“",
			],
			"„Ich schaffe es nicht allein“ sagt, was du brauchst, und „weil“ nennt den Grund. Die anderen Sätze beginnen auch mit „Ich“, enden aber mit einem Vorwurf.",
			"Alle drei Sätze beginnen mit „Ich“. In welchem wird niemand beschuldigt?",
		),
		choice(
			"repeat",
			"Mira sagt: „Ich will nicht mitspielen, weil ihr immer so hart werft.“ Wie zeigst du, dass du zugehört hast?",
			"„Du hättest Lust, aber die Bälle sind dir zu fest.“",
			[
				"„So hart werfen wir gar nicht.“",
				"„Dann spielen wir eben etwas anderes, vielleicht Karten.“",
			],
			"Du gibst Miras Grund mit eigenen Worten wieder: Die Bälle sind zu fest. Ein Vorschlag kommt erst danach.",
			"Zuerst sagst du mit eigenen Worten, was du verstanden hast.",
		),
	],
};

const interview: StudioLesson = {
	id: "d5-interview",
	scene: "picture",
	picture: caretakerInterview,
	explore: {
		kind: "choose",
		options: [
			{
				text: "„Ist mein Heft hier?“",
				say: "„Nein.“ Mehr erfährt Jona nicht.",
			},
			{
				text: "„Wo liegen verlorene Sportsachen?“",
				say: "„Im Regal neben der Turnhalle.“ Jetzt kennt Jona den Ort.",
			},
			{
				text: "„Bis wann liegen sie dort?“",
				say: "„Bis Freitag.“ Jetzt kennt Jona auch die Frist.",
			},
		],
	},
	finalLook: "3",
	again: "Aus dem Interview nachlesen",
	headline: "Was im Fundregal wirklich liegt",
	hook: "Jona fragt die Hausmeisterin aus. Welche Frage bringt am meisten?",
	found:
		"Auf manche Fragen kommt nur Ja oder Nein. Fragen mit „wo“ oder „bis wann“ holen mehr heraus.",
	pieces: [
		{
			kind: "text",
			title: "Was willst du erfahren?",
			text: "Überleg dir das vor dem Interview. Schreib dir zwei oder drei Fragen auf.",
			chips: [[c("place", "Ort"), c("time", "Frist"), c("subject", "Person")]],
		},
		{
			kind: "text",
			title: "Offene Fragen",
			text: "„Wie“, „wo“ und „was“ holen Einzelheiten. Darauf kann niemand nur mit Ja oder Nein antworten.",
			chips: [
				[c("plain", "Gibt es ein Fundregal?", "Ja. Nein.")],
				[c("dative", "Wo steht das Fundregal?", "offen")],
			],
		},
		{
			kind: "text",
			title: "Nachhaken",
			text: "Ist die Antwort ungenau, frag gleich weiter.",
			chips: [
				[c("subject", "Wo melde ich ein verlorenes Heft?")],
				[c("plain", "Beim Fundregal.", "ungenau")],
				[c("subject", "Und wo steht es?", "nachgehakt")],
			],
			leads: true,
		},
		{
			kind: "text",
			title: "Nur zeigen, was du weißt",
			text: "Schreib nur auf, was du wirklich gehört hast. Auf dem Plakat ordnest du es, zum Beispiel nach Ort und Zeit.",
			chips: [
				[c("place", "neben der Turnhalle", "Wo?"), c("time", "bis Freitag", "Bis wann?")],
			],
		},
	],
	rounds: [
		place(
			"boxes",
			"Offen oder nicht?",
			"Welche Fragen holen Einzelheiten, welche nur Ja oder Nein?",
			[
				["open", "offene Frage", "dative"],
				["closed", "Ja oder Nein", "plain"],
			],
			[
				["Wo steht das Regal?", "open", "Kann man darauf nur mit Ja antworten?"],
				["Was passiert mit Wertsachen?", "open", "Darauf muss jemand etwas erzählen."],
				["Wie finde ich meine Jacke?", "open", "„Wie“ verlangt eine Erklärung."],
				["Ist das Regal groß?", "closed", "Hier reicht ein einziges Wort als Antwort."],
				["Haben Sie Handschuhe gefunden?", "closed", "Darauf passt „Ja“ oder „Nein“."],
			],
			"Mit offenen Fragen erfährst du mehr.",
		),
		mark(
			"notes",
			"Was wurde wirklich gesagt?",
			"Jonas Zettel enthält drei erfundene Zeilen. Lies das Interview nach und streiche sie.",
			[
				["Sportsachen: Regal neben Turnhalle", "Das steht im Interview. Es bleibt."],
				["Regal ist immer voll", "Genau: Davon hat niemand gesprochen.", true],
				["liegen dort bis Freitag", "Das steht im Interview. Es bleibt."],
				["Montag wird alles verschenkt", "Genau: Das hat Jona sich ausgedacht.", true],
				["Wertsachen: Sekretariat", "Das steht im Interview. Es bleibt."],
				["Handys gibt es nie zurück", "Genau: Über Handys steht nichts im Interview.", true],
			],
			"Jetzt kann Jona jede Zeile belegen.",
		),
		place(
			"rows",
			"Das Plakat ordnen",
			"Lege jede Angabe in die passende Zeile. Eine Frage ist noch offen.",
			[
				["sport", "Sportsachen: Wo?", "place"],
				["until", "Sportsachen: Bis wann?", "time"],
				["value", "Wertsachen: Wo?", "genitive"],
				["ask", "Das frage ich noch", "guess"],
			],
			[
				["im Regal neben der Turnhalle", "sport", "Dort liegen Turnbeutel und Schuhe."],
				["bis Freitag", "until", "Das ist eine Frist, kein Ort."],
				["im Sekretariat", "value", "Dorthin bringt die Hausmeisterin Uhren und Geldbeutel."],
				["Wann hat das Sekretariat offen?", "ask", "Das hat Jona noch nicht erfahren."],
			],
			"Ort, Frist und offene Frage: Das Plakat ist übersichtlich.",
		),
	],
	tips: [
		"Du willst einen Ort wissen. Welches Fragewort passt?",
		"Lies nach: Wo liegen Sportsachen, wo Wertsachen?",
		"Du möchtest nicht vor verschlossener Tür stehen.",
	],
	own: choice(
		"turn",
		"Mach aus „Ist die Bücherei schön?“ eine offene Frage.",
		"Was gefällt dir an der Bücherei?",
		["Ist die Bücherei sehr schön?", "Die Bücherei ist schön, oder?"],
		"„Was“ lässt die andere Person erzählen. Auf die beiden anderen reicht ein Ja.",
		"Offene Fragen beginnen oft mit einem W-Wort.",
	),
	bonus: [
		tap(
			"proof",
			"„Montags lesen wir den Kleinen vor. Es kommen meistens zwölf Kinder.“\nWelche zwei Notizen sind belegt?",
			[
				"Vorlesen: montags",
				"Vorlesen macht allen Spaß",
				"meistens 12 Kinder",
				"immer 12 Kinder",
			],
			[0, 2],
			"„Montags“ und „meistens 12 Kinder“ stehen genau so in der Antwort. Von Spaß war keine Rede, und „meistens“ ist nicht dasselbe wie „immer“.",
			"Lies die Antwort Wort für Wort nach. Was wurde wirklich gesagt?",
		),
		tap(
			"gaps",
			"„Unser Chor probt jede Woche. Zwanzig Kinder singen mit. Das Konzert ist im Mai.“\nWelche zwei Fragen musst du noch stellen?",
			[
				"Wie viele Kinder singen mit?",
				"An welchem Tag probt der Chor?",
				"In welchem Monat ist das Konzert?",
				"Wo findet das Konzert statt?",
			],
			[1, 3],
			"„Jede Woche“ nennt keinen Tag, und der Ort des Konzerts fehlt. Zwanzig Kinder und der Mai stehen schon in der Antwort.",
			"Such zu jeder Frage die Antwort im Text. Bei zweien findest du keine.",
		),
	],
};

const rolle: StudioLesson = {
	id: "d5-rolle",
	scene: "picture",
	picture: tornPoster,
	explore: {
		kind: "choose",
		options: [
			{
				text: "Hand auf den Riss, ganz leise",
				say: "„Es ist nichts.“ Sam merkt trotzdem: Hier stimmt etwas nicht.",
			},
			{
				text: "Laut lachen und ablenken",
				say: "„Schau mal, wie das Wetter ist!“ Sam versteht gar nichts mehr.",
			},
			{
				text: "Sam ansehen und es sagen",
				say: "„Der Riss ist von mir. Hilfst du mir beim Kleben?“ Sam hilft.",
			},
		],
	},
	finalLook: "1",
	again: "Die Szene noch einmal lesen",
	headline: "Ein Riss, zwei Fassungen",
	hook: "Im Plakat ist ein Riss, und Sam fragt nach. Spiel drei Fassungen durch.",
	found:
		"Der Riss ist jedes Mal derselbe. Aber Stimme, Blick und Hände erzählen drei verschiedene Geschichten.",
	pieces: [
		{
			kind: "text",
			title: "Was will die Figur?",
			text: "Überleg zuerst, was deine Figur möchte und warum. Das ist ihr Motiv.",
			chips: [
				[
					c("subject", "Nuri will den Riss verbergen,", "Wunsch"),
					c("time", "weil Nuri Ärger fürchtet.", "Grund"),
				],
			],
		},
		{
			kind: "text",
			title: "Zeig es mit Stimme und Körper",
			text: "Such dir ein Zeichen aus: eine leise Stimme, einen Blick zur Seite, eine feste Hand auf dem Papier.",
			look: "1",
		},
		{
			kind: "text",
			title: "Spiel eine zweite Lösung",
			text: "Was wäre, wenn die Figur mutiger ist? Schau Sam an und erklär den Fehler. Vergleicht danach beide Fassungen.",
			look: "3",
		},
		{
			kind: "text",
			title: "Rückmeldung, die hilft",
			text: "Nenn eine Stelle, die du beobachtet hast. Sag dann, wie sie auf dich gewirkt hat.",
			chips: [
				[
					c("fact", "Du hast weggeschaut.", "Beobachtung"),
					c("guess", "Das wirkte unsicher.", "Wirkung"),
				],
			],
		},
	],
	rounds: [
		place(
			"boxes",
			"Zwei Fassungen",
			"Welche Zeichen passen zu welcher Fassung?",
			[
				["hide", "Nuri verbirgt etwas", "genitive"],
				["tell", "Nuri gibt es zu", "dative"],
			],
			[
				["ganz leise sprechen", "hide", "Wer etwas versteckt, will nicht auffallen."],
				["zur Seite schauen", "hide", "Wer ein Geheimnis hat, weicht Blicken aus."],
				["das Papier umdrehen", "hide", "So sieht Sam den Riss nicht."],
				["Sam in die Augen sehen", "tell", "Das braucht Mut und zeigt Offenheit."],
				["auf den Riss zeigen", "tell", "So kann Sam ihn sehen."],
				["Klebeband anbieten", "tell", "Damit übernimmt Nuri Verantwortung."],
			],
			"Aus denselben Personen werden zwei verschiedene Szenen.",
		),
		place(
			"rows",
			"Vom Motiv zum Spiel",
			"Welche Handlung macht das Motiv sichtbar?",
			[
				["fear", "Nuri fürchtet Ärger.", "genitive"],
				["peace", "Nuri will sich vertragen.", "dative"],
				["doubt", "Sam glaubt Nuri nicht.", "subject"],
				["care", "Sam will helfen.", "time"],
			],
			[
				["hält das Plakat fest an sich", "fear", "So klammert sich jemand an ein Geheimnis."],
				["geht auf Sam zu und entschuldigt sich", "peace", "Hier macht Nuri den ersten Schritt."],
				["hebt die Augenbrauen und fragt noch einmal", "doubt", "So schaut jemand, der zweifelt."],
				["holt Klebeband aus der Tasche", "care", "Diese Hand packt mit an."],
			],
			"Man versteht die Figuren, ohne dass sie ihr Motiv aussprechen.",
		),
		mixer(
			"Eine faire Rückmeldung",
			"Bau eine Rückmeldung, mit der Nuri etwas anfangen kann.",
			["0", "1", "1", "3"],
			[
				[
					"Beobachtung:",
					[
						["Du warst komisch.", "Was genau war komisch? Nenn eine Stelle."],
						["Bei „nichts“ wurdest du leise.", "Eine genaue Stelle, die alle gehört haben.", true],
					],
				],
				[
					"Wirkung:",
					[
						["Ich dachte: Nuri hat Angst.", "Du sagst, was es bei dir ausgelöst hat.", true],
						["Das war richtig schlecht.", "Das ist ein Urteil. Es hilft Nuri nicht weiter."],
					],
				],
				[
					"Tipp:",
					[
						["Spiel halt besser.", "Und wie? Ein Tipp braucht etwas zum Ausprobieren."],
						["Schau dabei noch zur Tür.", "Das kann Nuri gleich ausprobieren.", true],
					],
				],
			],
			"Beobachtung, Wirkung, Tipp. So macht Üben Spaß.",
		),
	],
	tips: [
		"Such die Antwort, die eine genaue Stelle nennt.",
		"Verbergen heißt: Sam soll den Riss nicht sehen.",
		"Fair ist, was beiden hilft und ehrlich ist.",
	],
	own: tap(
		"signs",
		"Eine Figur freut sich heimlich. Welche zwei Zeichen passen?",
		["ein kleines Lächeln", "ein lautes Schimpfen", "die Hand vor dem Mund", "hängende Schultern"],
		[0, 2],
		"Lächeln zeigt Freude. Die Hand vor dem Mund versteckt sie.",
		"Achte auf beide Wörter: heimlich und freuen.",
	),
	bonus: [
		tap(
			"brave",
			"Nuri soll mutiger wirken. Welche zwei Anweisungen helfen beim Spielen?",
			[
				"Steh aufrecht.",
				"Sei halt mutig.",
				"Sprich deutlich und sieh Sam an.",
				"Dreh dich zur Wand.",
			],
			[0, 2],
			"„Steh aufrecht“ und „Sprich deutlich und sieh Sam an“ kann man sofort ausführen, und beides wirkt mutig. „Sei halt mutig“ sagt nicht, wie.",
			"Was kannst du sofort mit Körper oder Stimme tun?",
		),
		choice(
			"betray",
			"Nuri sagt: „Es ist nichts.“ Das Publikum soll merken, dass das nicht stimmt. Welche Regieanweisung passt?",
			"Nuri antwortet viel zu schnell und schaut auf den Boden.",
			[
				"Nuri lächelt Sam ruhig und freundlich an und malt dann weiter.",
				"Nuri zeigt Sam das ganze Plakat mit dem Riss.",
			],
			"Die schnelle Antwort und der Blick auf den Boden passen nicht zu den Worten. Ruhiges Lächeln wirkt ehrlich, und wer den Riss zeigt, verbirgt nichts.",
			"Worte und Körper sollen sich widersprechen.",
		),
	],
};

const lernziel: StudioLesson = {
	id: "d5-lernziel",
	scene: "picture",
	picture: learningPath,
	explore: {
		kind: "choose",
		options: [
			{
				text: "„Ich werde besser in Deutsch.“",
				say: "Wo geht es lang? Im Nebel ist kein Ziel zu sehen.",
			},
			{
				text: "„Morgen kann ich alles.“",
				say: "Die Fahne hängt über den Wolken. Da kommt Emre bis morgen nicht hin.",
			},
			{
				text: "„Ich ändere heute zwei Satzanfänge.“",
				say: "Eine Fahne, die Emre heute erreicht. Und er kann prüfen, ob es geklappt hat.",
			},
		],
	},
	finalLook: "3",
	again: "Den Rückblick noch einmal lesen",
	headline: "Zwei Satzanfänge bis Freitag",
	hook: "Emre will weiterkommen. Welches Ziel bringt ihn wirklich voran?",
	found:
		"Ein gutes Ziel ist klein, nah und genau. Dann siehst du, wann du es erreicht hast.",
	pieces: [
		{
			kind: "text",
			title: "Fang mit einem Beispiel an",
			text: "Nimm einen eigenen Text mit ins Lerngespräch. Zeig zuerst, was schon gelingt.",
			chips: [[c("dative", "Meine Geschichte hat Anfang und Ende.", "gelingt schon")]],
		},
		{
			kind: "text",
			title: "Zeig die Stelle, die hakt",
			text: "Sag nicht „Ich kann das nicht“. Zeig genau die Stelle, an der du Hilfe brauchst.",
			chips: [[c("accusative", "In der Mitte fehlen Gedanken der Figur.", "hier hakt es")]],
		},
		{
			kind: "text",
			title: "Ein kleines Ziel, das man prüfen kann",
			text: "Was machst du, wie viel davon und bis wann? Dann weißt du später, ob es geklappt hat.",
			chips: [
				[
					c("verb", "Ich ergänze", "was?"),
					c("subject", "zwei Gedanken", "wie viel?"),
					c("time", "bis morgen", "wann?"),
				],
			],
		},
		{
			kind: "text",
			title: "Schau zurück",
			text: "Zeig die neue Fassung jemandem und frag nach. Merkt man die Angst der Figur jetzt?",
			chips: [[c("genitive", "Woran erkennst du, dass Mira Angst hat?", "Prüffrage")]],
		},
	],
	rounds: [
		place(
			"boxes",
			"Fahne oder Nebel?",
			"Welche Ziele kannst du später prüfen?",
			[
				["clear", "prüfbar", "dative"],
				["fog", "zu ungenau", "plain"],
			],
			[
				["zwei Sätze anders beginnen", "clear", "Das kannst du zählen."],
				["bis Freitag eine Seite lesen", "clear", "Umfang und Tag stehen fest."],
				["fünf Nomen auf Großschreibung prüfen", "clear", "Eine Zahl und eine klare Aufgabe."],
				["schöner schreiben", "fog", "Woran merkst du, dass es schöner ist?"],
				["mehr üben", "fog", "Wie viel ist „mehr“?"],
				["irgendwann alles können", "fog", "Wann ist „irgendwann“, und was ist „alles“?"],
			],
			"Drei klare Fahnen. Und den Nebel erkennst du jetzt auch.",
		),
		place(
			"steps",
			"Dein Lerngespräch",
			"Ordne die Karten: Was sagst du zuerst, was zuletzt?",
			[
				["good", "Das gelingt", "dative"],
				["gap", "Hier hakt es", "accusative"],
				["goal", "Mein Ziel", "verb"],
				["back", "Rückblick", "genitive"],
			],
			[
				["Ich habe drei Sätze überarbeitet.", "good", "Das ist schon geschafft."],
				["Zwei Sätze beginnen noch mit „Dann“.", "gap", "Diese Stelle ist noch nicht gut."],
				["Heute finde ich zwei neue Anfänge.", "goal", "Das will Emre erst noch tun."],
				["Am Freitag lese ich Mira den Text vor.", "back", "Dann zeigt sich, ob es geklappt hat."],
			],
			"Vier Karten, und das Gespräch führt zu einem Plan.",
		),
		mixer(
			"Bau dir ein Ziel",
			"Vertreib den Nebel: Wähle immer das Genauere.",
			["1", "1", "1", "3"],
			[
				[
					"Ich ändere",
					[
						["alles Schlechte", "Was genau ist damit gemeint?"],
						["zwei Satzanfänge", "Eine Zahl und eine Stelle. Das ist genau.", true],
					],
				],
				[
					"und zwar",
					[
						["heute nach dem Essen.", "Jetzt steht ein Zeitpunkt fest.", true],
						["bald einmal.", "„Bald“ rutscht leicht weg."],
					],
				],
				[
					"Zum Prüfen",
					[
						["hoffe ich einfach.", "Hoffen zeigt dir nicht, ob es geklappt hat."],
						["unterstreiche ich alle Anfänge.", "So siehst du sofort, ob sich noch etwas wiederholt.", true],
					],
				],
			],
			"Der Nebel ist weg, und die Fahne steht.",
		),
	],
	tips: [
		"Such das Ziel mit einer Zahl oder einer genauen Stelle.",
		"Beim Rückblick geht es um deinen Text, nicht um andere Kinder.",
		"Nach einer Rückmeldung solltest du wissen, was du als Nächstes tust.",
	],
	own: choice(
		"strength",
		"Womit beginnst du ein Lerngespräch am besten?",
		"mit einer Stelle, die schon gut gelingt",
		["mit einer Entschuldigung", "mit dem Text eines anderen Kindes"],
		"Eine gelungene Stelle zeigt, worauf du aufbauen kannst.",
		"Denk an das Lerngespräch aus der Werkstatt: Was kam dort zuerst?",
	),
	bonus: [
		choice(
			"next",
			"Dein Ziel war: „Bis Freitag übe ich zehn schwierige Wörter.“ Am Freitag hast du sechs geschafft. Welcher nächste Schritt passt am besten?",
			"Ich nehme mir die vier fehlenden Wörter bis Dienstag vor.",
			[
				"Ich nehme mir bis Dienstag zwanzig neue schwierige Wörter vor.",
				"Ich übe ab jetzt einfach mehr.",
			],
			"Vier Wörter bis Dienstag sind ein kleines Ziel, das du prüfen kannst. Zwanzig wären noch schwerer zu schaffen, und „einfach mehr“ kann niemand prüfen.",
			"Das neue Ziel soll klein und prüfbar sein.",
		),
		choice(
			"check",
			"Dein Ziel war: „Ich verlängere zehn Wörter, bevor ich sie schreibe.“ Welche Prüffrage passt?",
			"Wie viele Wörter habe ich vorher verlängert?",
			[
				"Sind meine Texte jetzt besser als vor einer Woche?",
				"Habe ich wirklich jeden Tag geübt, auch am Wochenende?",
			],
			"Die Frage zählt genau das, was du dir vorgenommen hast: verlängerte Wörter. Bessere Texte und tägliches Üben standen nicht im Ziel.",
			"Lies das Ziel noch einmal. Was genau kann man dort zählen?",
		),
	],
};

export const SPRECHEN = [
	zuhoeren,
	vortrag,
	vorlesen,
	gespraech,
	interview,
	rolle,
	lernziel,
];
