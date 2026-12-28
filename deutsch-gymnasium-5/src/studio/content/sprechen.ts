// Hörstudio: Sprechen und Zuhören.
import {
	announcement,
	classCouncil,
	shedAtDusk,
	tornPoster,
	wayThroughSchool,
	windowQuarrel,
} from "../scenes/hoerstudio";
import type { StudioLesson } from "../types";
import { c, choice, mark, mixer, order, place, talk, tap } from "./make";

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
	slips: [
		"Das Thema kennst du schon: ein Treffen. Dir fehlt eine andere Angabe.",
		"Den Tag fragst du damit. Gesucht ist die Uhrzeit.",
	],
	jobs: [
		"Gib die Durchsage mit eigenen Worten weiter.",
		"Dein Partner hat etwas falsch verstanden. Kläre es und frag nach.",
	],
	starts: ["Am Mittwoch …", "Die Rückgabe ist …", "Zum Verlängern …"],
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
	slips: [
		"Ein Foto ohne den Weg zeigt nicht, wohin es geht.",
		"Die Liste nennt Räume, aber keinen Weg dorthin.",
	],
	jobs: [
		"Plane eine kurze Wegbeschreibung und sprich sie frei.",
		"Erkläre jüngeren Kindern, wie man ein Buch ausleiht.",
	],
	starts: ["Ich zeige dir den Weg zu …", "Zuerst gehst du …", "Danach …"],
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
	slips: [
		"Diese Stelle liegt mitten im Satz. Such den Punkt direkt nach dem Klopfen.",
		"So reißt du „dem Korb“ auseinander. Such ein Satzende.",
	],
	jobs: [
		"Wo machst du beim Vorlesen eine Pause? Notiere zwei Stellen.",
		"Erzähl die Szene, als wärst du Mira.",
	],
	starts: ["Ich mache eine Pause nach …", "Dort wirkt die Stille …"],
	own: choice(
		"tempo",
		"„Langsam, ganz langsam öffnete sich die Tür.“ Wie liest du den Satz?",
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
	slips: [
		"Wer zuerst spricht, hat nicht automatisch recht. Und Jo friert weiter.",
		"Damit löst nur Jo etwas. Such einen Weg, bei dem beide etwas tun.",
	],
	jobs: [
		"Sag Jos Sicht und finde einen Ich-Satz für Ari.",
		"Zwei Gruppen, ein Tisch: Entschuldige dich und schlag eine Lösung vor.",
	],
	starts: ["Jo möchte …", "Ich wünsche mir, dass …"],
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
		"Such beides: Was wurde beobachtet, und wie hat es gewirkt?",
		"Verbergen heißt: Sam soll den Riss nicht sehen.",
		"Fair ist, was beiden hilft und ehrlich ist.",
	],
	slips: [
		"Hier steht zweimal dieselbe Beobachtung. Wie hat es gewirkt?",
		"Das ist ein Tipp für später. Die Wirkung fehlt noch.",
	],
	jobs: [
		"Was will deine Figur? Zeig es mit Stimme und Körper.",
		"Spiel den Satz auf zwei Arten und gib eine Rückmeldung.",
	],
	starts: ["Meine Figur möchte …", "Das sieht man an …", "Das hört man an …"],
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

const meinung: StudioLesson = {
	id: "d5-meinung",
	scene: "picture",
	picture: classCouncil,
	explore: {
		kind: "choose",
		options: [
			{ text: "Ich will das halt!", say: "Alle schauen fragend. Warum Ari das will, weiß niemand." },
			{ text: "Ich will sie, weil ich sie will.", say: "Das dreht sich im Kreis. Ein Grund fehlt immer noch." },
			{ text: "Dort können wir in Ruhe lesen.", say: "Jetzt verstehen es alle. Sogar Jo nickt." },
		],
	},
	finalLook: "3",
	again: "Noch einmal lesen, worum es im Klassenrat geht",
	headline: "Klassenrat: erst lesen, dann spielen",
	hook: "Ari wünscht sich eine Leseecke. Welcher Satz überzeugt die Klasse? Probier alle drei.",
	found: "Ein Wunsch allein überzeugt noch nicht. Erst ein passender Grund zeigt, was alle davon haben.",
	pieces: [
		{
			kind: "text",
			title: "Erst der Standpunkt",
			text: "Sag klar, was du möchtest oder wie du etwas findest. Dann wissen alle, worum es geht.",
			chips: [[c("subject", "Ich wünsche mir eine Leseecke.", "Standpunkt")]],
		},
		{
			kind: "text",
			title: "Dann ein Grund",
			text: "Der Grund erklärt, warum. Er muss genau zu deinem Wunsch passen. „Weil ich es eben will“ erklärt nichts.",
			chips: [[c("time", "weil", "Warum?"), c("verb", "wir dort ruhig lesen können", "Grund")]],
		},
		{
			kind: "text",
			title: "Ein Beispiel dazu",
			text: "Erzähl kurz, was du erlebt hast. Dann können sich alle deinen Grund besser vorstellen.",
			chips: [[c("fact", "Im Flur werde ich oft abgelenkt.", "Beispiel")]],
		},
		{
			kind: "text",
			title: "Jo will etwas anderes",
			text: "Eine andere Meinung ist kein Angriff. Lass Jo ausreden, greif den Wunsch auf und such einen gemeinsamen Weg.",
			chips: [
				[c("dative", "Du möchtest spielen.", "aufgreifen")],
				[c("verb", "Können wir uns abwechseln?", "Vorschlag")],
			],
			leads: true,
		},
	],
	rounds: [
		place(
			"boxes",
			"Standpunkt, Grund, Beispiel",
			"Was leistet jeder Satz?",
			[
				["point", "Standpunkt", "subject"],
				["why", "Grund", "verb"],
				["case", "Beispiel", "fact"],
			],
			[
				["Ich bin für den Spieltisch.", "point", "Hier sagt jemand, was die Klasse tun soll."],
				["Ich finde die Leseecke besser.", "point", "Hier sagt jemand die eigene Meinung."],
				["Dort können mehrere zusammen spielen.", "why", "Das erklärt, wozu der Tisch gut ist."],
				["Dort stört uns beim Lesen niemand.", "why", "Das erklärt, wozu die Ecke gut ist."],
				["Gestern mussten vier Kinder zuschauen.", "case", "Das ist einmal wirklich passiert."],
				["Heute war es im Flur sehr laut.", "case", "Das hat jemand gerade erlebt."],
			],
			"Aus diesen drei Teilen wird eine Meinung, die andere verstehen.",
		),
		talk(
			"Im Klassenrat mit Jo",
			"Jo möchte den Spieltisch. Antworte so, dass ihr weiterkommt.",
			"jo",
			"ari",
			[
				[
					"Ich will aber den Spieltisch!",
					[
						["Du möchtest mit anderen spielen. Das verstehe ich.", "Damit greifst du Jos Wunsch auf.", true],
						["Spielen ist nur etwas für Babys.", "Das verletzt. Danach hört Jo dir nicht mehr zu."],
						["Egal. Ich will die Leseecke.", "So redet ihr aneinander vorbei."],
					],
				],
				[
					"Und wozu brauchst du die Leseecke?",
					[
						["Weil ich sie eben brauche.", "Das dreht sich im Kreis. Wozu ist die Ecke gut?"],
						["Weil wir dort in Ruhe lesen können.", "Diesen Grund kann Jo verstehen.", true],
						["Frag nicht so viel!", "Jo will deinen Grund wissen. Nenn ihn."],
					],
				],
				[
					"Aber wann sollen wir dann spielen?",
					[
						["Gar nicht. Pech gehabt.", "So ist nur dir geholfen."],
						["Das ist mir egal.", "Jo braucht auch eine Lösung."],
						["Wir könnten uns tageweise abwechseln.", "Damit kommen beide Wünsche vor.", true],
					],
				],
			],
			"Zwei Tage spielen, drei Tage lesen? Einverstanden!",
			"Aufgegriffen, begründet, vorgeschlagen: So entsteht eine faire Vereinbarung.",
		),
		mixer(
			"Bau Aris Beitrag",
			"Wähle in jeder Zeile den Teil, der die Klasse überzeugt.",
			["0", "0", "0", "3"],
			[
				[
					"Ich wünsche mir",
					[
						["irgendetwas Neues,", "Was genau? Der Standpunkt muss klar sein."],
						["eine Leseecke,", "Alle wissen, was du möchtest.", true],
					],
				],
				[
					"weil wir dort",
					[
						["in der Pause ruhig lesen können.", "Der Grund passt zum Wunsch.", true],
						["viele bunte Kissen haben.", "Kissen sind schön. Aber wozu braucht ihr die Ecke?"],
					],
				],
				[
					"Zum Beispiel",
					[
						["mag ich Bücher mit Drachen.", "Das passt nicht zum Grund. Wo fehlt dir die Ruhe?"],
						["lenken mich im Flur Gespräche ab.", "Das Beispiel zeigt, warum Ruhe fehlt.", true],
					],
				],
			],
			"Wunsch, Grund und Beispiel gehören zusammen. Das überzeugt!",
		),
	],
	tips: [
		"Welcher Satz sagt, wozu die Leseecke gut ist?",
		"Worum geht es in Jos Grund? Such den Satz, der davon erzählt.",
		"Welche Antwort nimmt Jos Wunsch ernst?",
	],
	slips: [
		"Das dreht sich im Kreis: Der Wunsch steht zweimal da, ein Grund fehlt.",
		"Spielen passt nicht zur Leseecke. Und ob es allen gefällt, weiß niemand.",
	],
	jobs: [
		"Schreib deinen Wunsch für den Klassenrat, mit Grund und Beispiel.",
		"Leseecke oder Spieltisch? Begründe und mach einen fairen Vorschlag.",
	],
	starts: ["Ich wünsche mir …", "weil …", "Zum Beispiel …"],
	own: tap(
		"reasons",
		"Du wünschst dir einen Schulhund. Welche zwei Sätze sind Gründe?",
		["Hunde sind toll, fertig.", "Ein ruhiger Hund kann uns trösten.", "Ich will einen!", "Beim Gassigehen bewegen wir uns."],
		[1, 3],
		"Beide Sätze sagen, was die Klasse davon hat.",
		"Welche Sätze erklären einen Nutzen?",
	),
	bonus: [
		choice(
			"counter",
			"Lina sagt: „Wir sollten im Wald feiern, weil dort viel Platz ist.“\nWelcher Einwand trifft genau diesen Grund?",
			"„In der Turnhalle haben wir genauso viel Platz.“",
			[
				"„Im Wald gibt es keine Toiletten, und vielleicht regnet es.“",
				"„Ich war erst letzte Woche mit meiner Familie im Wald.“",
			],
			"Linas Grund ist der Platz, und um den geht es auch beim Einwand mit der Turnhalle. Toiletten und Regen sind neue Gründe gegen den Wald. Linas Grund bleibt dabei stehen.",
			"Wie heißt Linas Grund? Such die Antwort, in der es um dasselbe geht.",
		),
		order(
			"buildup",
			"Baue eine Wortmeldung für den Klassenrat. Tippe die Sätze so an: Standpunkt, Grund, Beispiel, Vorschlag.",
			[
				"Ich bin für einen zweiten Basketballkorb.",
				"An einem einzigen Korb wartet man zu lange.",
				"Gestern standen zwölf Kinder an, und sechs kamen gar nicht dran.",
				"Wir könnten beim Schulfest Geld dafür sammeln.",
			],
			"Der Standpunkt sagt, wofür du bist. Der Grund erklärt es, und das Beispiel von gestern zeigt es an einem Fall. Am Ende sagst du, wie es weitergehen kann.",
			"Womit sagst du, wofür du bist? Das Beispiel erkennst du an „gestern“.",
		),
	],
};

export const SPRECHEN = [
	zuhoeren,
	vortrag,
	vorlesen,
	gespraech,
	meinung,
	rolle,
];
