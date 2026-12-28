// Lesedeck: Mit Texten und Medien umgehen.
import {
	chatTone,
	darkHallway,
	emptyHall,
	filmYard,
	giantRock,
	lending,
	mediaDay,
	museumTrip,
	shadeYard,
	suitcaseBook,
	twoSides,
	waterJugs,
} from "../scenes/lesedeck";
import type { StudioLesson } from "../types";
import {
	c,
	choice,
	mark,
	mixer,
	order,
	place,
	spot,
	talk,
	tap,
	tune,
	write,
} from "./make";

/* ---------- Lesespuren legen ---------- */
const lesespuren: StudioLesson = {
	id: "d6-lesespuren",
	picture: waterJugs,
	explore: {
		kind: "beats",
		calls: ["Die Pause beginnt", "Zeit vergeht", "Nach zehn Minuten", "Das Team hilft"],
		captions: [
			"Zwei volle Kannen. Und ein Wort, das du vielleicht nur von müden Menschen kennst.",
			"Alle haben Durst. Eine Kanne ist schon halb leer.",
			"Jetzt ist nur noch ein kleiner Rest da.",
			"Der Vorrat ist erschöpft. Müde ist hier niemand.",
			"Erschöpft heißt hier: aufgebraucht. Nun wird nachgefüllt.",
		],
	},
	finalLook: "4",
	again: "Den Text „Die Trinkstation“ noch einmal lesen",
	headline: "Können Kannen müde sein?",
	hook: "„Der Vorrat war erschöpft.“ Was ist da passiert? Lass die Pause laufen.",
	found:
		"Du hast das Wort aus dem Zusammenhang geklärt. Leere Kannen verraten, was „erschöpft“ hier bedeutet.",
	pieces: [
		{
			kind: "text",
			title: "Schau auf die Nachbarn",
			text: "Lies den Satz davor und den Satz danach. Oft steht dort in einfachen Worten, was gemeint ist.",
			chips: [
				[c("guess", "Der Vorrat war erschöpft:", "unklar")],
				[c("fact", "Aus der letzten Kanne kam kein Wasser mehr.", "Hilfe daneben")],
			],
		},
		{
			kind: "text",
			title: "Einsetzen und prüfen",
			text: "Setze deine Vermutung in den Satz ein. Passt sie zum Rest? Wenn du unsicher bleibst, schlag nach.",
			chips: [
				[c("guess", "Der Vorrat war müde.", "passt nicht")],
				[c("fact", "Der Vorrat war aufgebraucht.", "passt")],
			],
		},
		{
			kind: "text",
			title: "Was steht da, was bleibt offen?",
			text: "Der Text sagt, was das Team beschließt. Ob dann mehr Kinder trinken, sagt er nicht. Trenne beides.",
			look: "4",
		},
	],
	rounds: [
		place(
			"boxes",
			"Steht es im Text?",
			"Lies den Text noch einmal und sortiere die Aussagen.",
			[
				["yes", "steht im Text", "fact"],
				["open", "bleibt offen", "plain"],
				["no", "steht anders da", "guess"],
			],
			[
				["Es gab zwei Kannen.", "yes", "Lies den ersten Satz."],
				["Das Team füllte beide Kannen nach.", "yes", "Das kommt gleich nach der leeren Kanne."],
				["Künftig trinken mehr Kinder.", "open", "Dazu heißt es: „blieb offen“."],
				["Wie viele Kinder tranken?", "open", "Eine Zahl der Kinder nennt der Text nicht."],
				["Das Wasser reichte die ganze Pause.", "no", "Nach zehn Minuten war Schluss."],
			],
			"So findest du schnell, was ein Text wirklich sagt.",
		),
		mark(
			"text",
			"Wo steckt die Erklärung?",
			"Drei Stellen helfen dir, „erschöpft“ zu verstehen. Tippe sie an.",
			[
				["Vor der Pause", "Das sagt nur, wann es losging."],
				["stellte die Klasse zwei gefüllte Kannen auf den Tisch.", "Ja: Am Anfang war genug Wasser da.", true],
				["Nach zehn Minuten war der Vorrat erschöpft:", "Hier steht das Wort selbst. Gesucht sind die Hilfen drumherum."],
				["Auch aus der letzten Kanne kam kein Wasser mehr.", "Ja: Kein Wasser mehr, das ist die Erklärung.", true],
				["Das Team füllte beide nach.", "Ja: Nachfüllen muss man nur, was leer ist.", true],
				["Ob dann mehr Kinder trinken würden, blieb offen.", "Das betrifft später. Zum Wort sagt es nichts."],
			],
			"Der Zusammenhang hat das Wort erklärt, ganz ohne Wörterbuch.",
		),
		mixer(
			"Drei neue Wörter",
			"Wähle jeweils die Bedeutung, die zum Nachbarsatz passt.",
			["2", "2", "3", "4"],
			[
				[
					"„Der Himmel klarte auf. Endlich sahen wir die Sterne.“ Aufklaren heißt",
					[
						["die Wolken verschwinden.", "Sterne sieht man nur ohne Wolken.", true],
						["jemand erklärt etwas.", "Das wäre „aufklären“. Der Himmel erklärt nichts."],
					],
				],
				[
					"„Die Leitung war besetzt. Ich hörte nur ein Tuten.“ Besetzt heißt",
					[
						["Jemand sitzt darauf.", "Auf einer Telefonleitung kann niemand sitzen."],
						["Jemand telefoniert gerade.", "Das Tuten verrät es.", true],
					],
				],
				[
					"„Der Akku gab den Geist auf. Das Display blieb schwarz.“ Das heißt",
					[
						["Er funktioniert nicht mehr.", "Das schwarze Display ist der Beweis.", true],
						["Es spukt im Handy.", "Ein Geist macht das Display nicht schwarz, ein leerer Akku schon."],
					],
				],
			],
			"Drei Wörter geklärt, und jedes Mal half der Satz daneben.",
		),
	],
	tips: [
		"Lies weiter: Was ist mit der letzten Kanne?",
		"Setz jedes Wort in den Satz ein und lies ihn laut.",
		"Ein Satz im Text beginnt mit „Es beschloss“.",
	],
	slips: [
		"Ein Vorrat hat keinen Körper. Er kann nicht müde werden.",
		"Dann käme aus der letzten Kanne noch Wasser.",
	],
	jobs: [
		"Fasse Problem und Lösung zusammen und erkläre „erschöpft“.",
		"Schreibe eine Kernaussage, eine Einzelheit und eine offene Frage auf.",
	],
	starts: ["Das Wasser …", "Deshalb …", "Erschöpft bedeutet hier …, denn …"],
	own: choice(
		"core",
		"Welcher Satz sagt am besten, worum es im ganzen Text geht?",
		"Ein leerer Vorrat bringt das Team auf eine bessere Idee.",
		["Zwei Kannen standen auf dem Tisch.", "In der Pause ist es immer heiß, und alle haben großen Durst."],
		"Der Satz fasst Problem und Lösung zusammen. Die zwei Kannen sind nur eine Einzelheit, und von Hitze steht nichts da.",
		"Such den Satz, in dem das Problem und die Lösung vorkommen.",
	),
	bonus: [
		choice(
			"second",
			"„Die Batterie der Lampe war schwach. Nur ein matter Schein fiel auf die Stufen. Lina tastete sich nach unten.“\nWas bedeutet „matt“ hier?",
			"wenig hell",
			["ohne Glanz im Haar", "besiegt wie im Schach"],
			"Die Batterie ist schwach, und Lina muss tasten. Also gibt die Lampe wenig Licht. Haare und Schach kommen in dem Text nicht vor.",
			"Warum muss Lina sich nach unten tasten?",
		),
		tap(
			"proof",
			"Behauptung: „Der Hausmeister rechnet mit Schnee.“\nWelche zwei Textstellen belegen das?",
			[
				"Er stellt die Schaufel neben die Tür.",
				"Er trinkt einen Tee.",
				"Er füllt den Eimer mit Streusalz.",
				"Er grüßt die Klasse 6b.",
			],
			[0, 2],
			"Schaufel und Streusalz braucht man bei Schnee und Eis. Tee trinken und grüßen kann er bei jedem Wetter.",
			"Welche zwei Dinge würdest du im Sommer im Keller lassen?",
		),
	],
};

/* ---------- Klang und Bilder in Gedichten ---------- */
const klang: StudioLesson = {
	id: "d6-klang",
	picture: emptyHall,
	explore: {
		kind: "words",
		slots: [
			"Die Uhr",
			["tickt wie ein kleiner Hammer", "klingt wie ein leises Lied"],
			".",
			["Ich zähle die langen Schatten", "Ein Freund steht vor mir"],
			".",
		],
		goal: "a1 b1",
		say: "Jetzt klingt derselbe Saal warm und freundlich. Zwei Bilder haben das geschafft.",
		also: {
			"a0 b0": "Hart, dunkel, leer: So beginnt das Gedicht.",
			"a1 b0": "Die Uhr klingt weich. Die Schatten machen den Saal trotzdem einsam.",
			"a0 b1": "Der Hammer schlägt noch. Aber jetzt ist jemand da.",
		},
	},
	finalLook: "a0 b1",
	again: "Das Gedicht „Im leeren Saal“ noch einmal lesen",
	headline: "Eine Uhr schlägt wie ein Hammer",
	hook: "Dieser Saal wirkt einsam. Tausche zwei Bilder aus, bis er freundlich klingt.",
	found:
		"Die Uhr ist immer dieselbe. Erst der Vergleich macht ihr Ticken hart oder sanft. So lenkt ein Gedicht dein Gefühl.",
	pieces: [
		{
			kind: "text",
			title: "Was wird verglichen?",
			text: "Das Wort „wie“ verbindet zwei Dinge. Such, was beide gemeinsam haben. Dort steckt die Wirkung.",
			leads: true,
			chips: [
				[c("subject", "Uhr"), c("plain", "wie"), c("dative", "kleiner Hammer")],
				[c("end", "hart, kurz, immer wieder", "gemeinsam")],
			],
		},
		{
			kind: "text",
			title: "Erst die Stelle, dann die Wirkung",
			text: "Ein Hammer klingt hart. Allein beweist das noch keine Angst. Schau, was im ganzen Gedicht passiert.",
			leads: true,
			chips: [
				[c("fact", "kein Schritt, lange Schatten")],
				[c("end", "Das Warten wirkt einsam.")],
			],
		},
		{
			kind: "text",
			title: "Der letzte Vers dreht alles",
			text: "„Dann steht ein Freund vor mir.“ Mach davor eine kleine Pause. Danach darf deine Stimme heller werden.",
			look: "a0 b1",
		},
	],
	rounds: [
		place(
			"rows",
			"Was haben beide gemeinsam?",
			"Lege zu jedem Vergleich die gemeinsame Eigenschaft.",
			[
				["clock", "Uhr wie ein Hammer", "subject"],
				["snow", "Schnee wie eine Decke", "dative"],
				["bus", "Bus wie ein Bär", "accusative"],
				["news", "Nachricht wie Feuer", "time"],
			],
			[
				["harte, gleichmäßige Schläge", "clock", "Was hört man, wenn jemand mit dem Hammer klopft?"],
				["bedeckt alles", "snow", "Was macht eine Decke mit dem, was darunterliegt?"],
				["tiefer, rauer Ton", "bus", "Wie klingt ein Bär?"],
				["breitet sich schnell aus", "news", "Was passiert bei einem Feuer, wenn niemand löscht?"],
			],
			"Wer die Gemeinsamkeit findet, versteht das Bild.",
		),
		mark(
			"text",
			"Einsame Stellen",
			"Drei Stellen lassen den Saal leer und einsam wirken. Finde sie.",
			[
				["Die Uhr tickt wie ein kleiner Hammer,", "Ja: So laut hört man eine Uhr nur, wenn sonst nichts zu hören ist.", true],
				["kein Schritt erreicht die Tür.", "Ja: Niemand kommt.", true],
				["Ich zähle", "Zählen allein ist noch nicht einsam. Lies weiter."],
				["stumm die langen Schatten,", "Ja: Stumm und dunkel, niemand zum Reden.", true],
				["dann steht ein Freund", "Hier kippt die Stimmung: Jemand ist da."],
				["vor mir.", "Das gehört schon zum guten Ende."],
			],
			"Drei Verse Einsamkeit, dann ein Freund. Das nennt man eine Wendung.",
		),
		tune(
			"So klingt das Gedicht",
			"Stell deine Stimme für drei Stellen ein.",
			[
				{ id: "a", label: "Vers 1 klingt", stops: ["hart und gleichmäßig", "weich"] },
				{ id: "b", label: "Stimme am Ende", stops: ["dunkel", "hell"] },
			],
			[1, 0],
			([a, b]) => `${a ? "Der Anfang klingt weich" : "Der Anfang tickt hart"}, das Ende ${b ? "hellt sich auf" : "bleibt dunkel"}.`,
			[
				["Lies das Gedicht so, wie es dasteht.", ([a, b]) => a === 0 && b === 1, "Am Anfang schlägt ein Hammer, am Ende kommt ein Freund."],
				["Stell dir vor, der Freund kommt nicht. Die Uhr tickt weiter.", ([a, b]) => a === 0 && b === 0, "Ohne den Freund wird nichts heller."],
				["Neue Fassung: „Die Uhr klingt wie ein leises Lied“, und der Freund kommt.", ([a, b]) => a === 1 && b === 1, "Ein Lied klingt nicht hart, und der Freund ist auch da."],
			],
			"Deine Stimme folgt den Bildern im Text.",
		),
	],
	tips: [
		"Welches kleine Wort verbindet die Uhr mit dem Hammer?",
		"Ein echter Hammer kommt im Saal nicht vor.",
		"Was ist im letzten Vers anders als vorher?",
	],
	slips: [
		"Im Saal arbeitet niemand. Der Hammer ist nur ein Bild.",
		"Wie spät es ist, verrät dieser Vers nicht.",
	],
	jobs: [
		"Erkläre den Vergleich und plane eine Pause.",
		"Ändere zwei Verse, damit das Warten friedlich wirkt.",
	],
	starts: ["Der Vergleich „wie …“ lässt das Ticken … klingen.", "Vor dem letzten Vers …"],
	own: choice(
		"personify",
		"„Der Wind klopft ans Fenster.“ Was macht dieses Bild mit dem Wind?",
		"Er handelt wie ein Mensch, der hineinwill.",
		["Er wird mit dem Wort „wie“ mit etwas verglichen.", "Er wird genau gemessen."],
		"Klopfen tun Menschen. Der Wind wird zur Person, ganz ohne das Wort „wie“. Eine Messung wäre „Windstärke 6“.",
		"Wer klopft sonst an ein Fenster?",
	),
	bonus: [
		choice(
			"swap",
			"„Der Regen fällt wie tausend Nadeln.“\nDer Regen soll angenehm wirken. Welcher Vergleich passt?",
			"wie ein leises Streicheln",
			["wie harte Körner", "wie ein nasser Schlag"],
			"Streicheln ist sanft. Körner und ein Schlag tun fast so weh wie Nadeln.",
			"Stell dir jedes Bild auf deiner Haut vor. Welches fühlt sich gut an?",
		),
		order(
			"interpret",
			"„Die Straße schläft.“\nBring die Teile dieser Deutung in eine sinnvolle Reihenfolge.",
			[
				"Im Vers steht: „Die Straße schläft.“",
				"Schlafen können sonst nur Menschen und Tiere.",
				"Beide sind dann still und bewegen sich kaum.",
				"Deshalb wirkt die Straße ruhig und leer.",
			],
			"Zuerst steht die Textstelle, dann die Bedeutung des Bildes, dann die Gemeinsamkeit. Die Wirkung kommt zum Schluss.",
			"„Beide“ braucht etwas, worauf es sich bezieht. „Deshalb“ zieht den Schluss.",
		),
	],
};

/* ---------- Ein Buch auswählen und vorstellen ---------- */
const lesetagebuch: StudioLesson = {
	id: "d6-lesetagebuch",
	picture: suitcaseBook,
	explore: {
		kind: "beats",
		calls: ["Kapitel 2 aufschlagen", "Mina öffnet ihn", "Neu überlegen"],
		captions: [
			"„Der verschlossene Koffer“: Das klingt nach einem Diebstahl.",
			"„Ich habe ihn nicht geöffnet“, sagt Jo und gibt den Koffer ab.",
			"Minas Kostüm ist noch da. Jo hat nichts genommen.",
			"Neue Vermutung: Vielleicht geht es in dem Buch um Vertrauen.",
		],
	},
	finalLook: "3",
	again: "Den Ausschnitt aus dem Buch noch einmal lesen",
	headline: "Der Koffer war gar nicht geklaut",
	hook: "Was erwartest du von diesem Titel? Blättere weiter und prüfe deine Vermutung.",
	found:
		"Deine erste Vermutung war kein Fehler. Eine Textstelle hat sie verändert, und genau das hält ein Lesetagebuch fest.",
	pieces: [
		{
			kind: "text",
			title: "Drei Zeilen pro Eintrag",
			text: "Schreib auf, wo du liest, was dort steht und was du dazu denkst. Halte die drei Dinge auseinander.",
			leads: true,
			chips: [
				[c("place", "Kapitel 2", "Fundstelle")],
				[c("fact", "Jo gibt den Koffer ungeöffnet ab.", "Textstelle")],
				[c("guess", "Es geht wohl um Vertrauen.", "meine Deutung")],
			],
		},
		{
			kind: "text",
			title: "Vorher und jetzt",
			text: "Vergleiche deine erste Erwartung mit der neuen Stelle. So siehst du, wie sich dein Verstehen verändert.",
			leads: true,
			chips: [
				[c("start", "Der Finder behält den Inhalt.", "vorher")],
				[c("end", "Jo ist ehrlich.", "jetzt")],
			],
		},
		{
			kind: "text",
			title: "Aus Minas Sicht",
			text: "Mina kennt ihre eigenen Gedanken. Was Jo denkt, kann sie nur vermuten. Das gilt auch, wenn du aus ihrer Sicht schreibst.",
			look: "2",
		},
	],
	rounds: [
		place(
			"boxes",
			"Textstelle oder Deutung?",
			"Was steht im Ausschnitt, was denkt sich jemand beim Lesen dazu?",
			[
				["text", "steht im Buch", "fact"],
				["idea", "meine Deutung", "guess"],
			],
			[
				["Jo legt den Koffer vor Mina ab.", "text", "Das tut Jo im ersten Satz."],
				["Mina zieht den Reißverschluss auf.", "text", "Diese Handlung wird genau so erzählt."],
				["Jo blickt zur Tür.", "text", "Das steht im letzten Satz."],
				["Jo wollte Mina eine Freude machen.", "idea", "Das könnte sein. Gesagt wird es nicht."],
				["Die beiden werden Freunde.", "idea", "Das weiß man erst, wenn man weiterliest."],
				["In dem Buch geht es um Vertrauen.", "idea", "Ein guter Gedanke. Er steht aber nirgends so da."],
			],
			"Mit zwei getrennten Spalten verwechselst du sie nicht mehr.",
		),
		mark(
			"notes",
			"Was darf in die Vorstellung?",
			"Du stellst das Buch vor und willst neugierig machen. Drei Zettel lässt du besser weg.",
			[
				["Titel und Autorin", "Das braucht jeder, der das Buch suchen will."],
				["Am Ende stellt sich heraus, wem der Koffer gehört.", "Weg damit: Du verrätst den Schluss.", true],
				["Jo findet einen Koffer und gibt ihn ungeöffnet ab.", "Das ist der Anfang. Es macht neugierig."],
				["Ich habe 14 Tage gelesen, meistens abends.", "Weg damit: Das sagt nichts über das Buch.", true],
				["Mir gefällt Kapitel 2, weil Jo dort ehrlich ist.", "Eine Empfehlung mit Grund. Sie bleibt."],
				["Das Buch ist gut.", "Weg damit: Ohne Grund hilft das niemandem.", true],
			],
			"Neugierig machen, begründen und das Ende für dich behalten.",
		),
		mixer(
			"Mina schreibt",
			"Erzähle die Szene aus Minas Sicht. Was kann sie wirklich wissen?",
			["0", "1", "2", "3"],
			[
				[
					"",
					[
						["Jo stellte den Koffer vor mich hin.", "Das hat Mina gesehen.", true],
						["Jo dachte an seinen Hund.", "Jos Gedanken kann Mina nicht hören."],
					],
				],
				[
					"",
					[
						["Jo hatte lange mit sich gekämpft.", "Woher sollte Mina das wissen?"],
						["Mir fiel ein Stein vom Herzen: Mein Kostüm war da.", "Minas eigenes Gefühl.", true],
					],
				],
				[
					"",
					[
						["Jo wirkte erleichtert. Vielleicht hatte er Angst, dass ich schimpfe.", "„Vielleicht“ zeigt, dass Mina nur vermutet.", true],
						["Jo hatte Angst, dass ich schimpfe.", "So klingt es sicher. Mina kann es aber nur vermuten."],
					],
				],
			],
			"Eigene Gedanken sicher, fremde mit „vielleicht“.",
		),
	],
	tips: [
		"Was braucht man für einen Vergleich? Etwas von früher und etwas von jetzt.",
		"Die Erwartung war: Der Finder behält den Inhalt.",
		"Wessen Gedanken kennt Mina ganz bestimmt?",
	],
	slips: [
		"Seitenzahlen zeigen nur, wie weit du bist.",
		"Vermutungen dürfen sich ändern. Sonst bräuchte man kein Tagebuch.",
	],
	jobs: [
		"Schreibe einen Eintrag mit Erwartung, Textstelle und neuer Deutung.",
		"Plane drei Einträge und eine Vorstellung zu einem ganzen Buch.",
	],
	starts: ["Zuerst erwartete ich …", "In Kapitel … steht …", "Jetzt vermute ich …"],
	own: choice(
		"recommend",
		"Welche Empfehlung hat den besten Grund?",
		"Lies es, wenn du Rätsel magst: Schon auf Seite 3 fehlt ein Schlüssel.",
		["Lies es, denn ich fand es richtig gut und alle anderen fanden es auch gut.", "Lies es, der Umschlag ist blau."],
		"Diese Empfehlung sagt, für wen das Buch passt, und nennt eine Stelle. Bei „fand es gut“ fehlt der Grund, und der Umschlag erzählt nichts vom Inhalt.",
		"Welche Empfehlung nennt etwas aus dem Buch?",
	),
	bonus: [
		tap(
			"change",
			"Erste Vermutung: „Der alte Nachbar ist böse.“ Welche zwei Stellen sprechen dagegen?",
			[
				"Er stellt jeden Abend eine Schale Milch vor die Tür.",
				"Er redet nicht viel.",
				"Er repariert heimlich Linas Fahrrad.",
				"Sein Haus ist dunkel.",
			],
			[0, 2],
			"Milch hinstellen und heimlich ein Rad reparieren sind freundliche Taten. Wer wenig redet oder im Dunkeln wohnt, kann nett oder böse sein.",
			"Such nach Taten, die jemandem helfen.",
		),
		choice(
			"unsure",
			"Im Buch steht: „Tom klappte das Heft zu, als Lea hereinkam.“\nWelcher Tagebucheintrag trennt Textstelle und Deutung?",
			"Tom klappt das Heft zu. Vielleicht verbirgt er etwas vor Lea.",
			["Tom verbirgt etwas vor Lea, das steht im Buch.", "Tom ist endlich fertig mit allen Hausaufgaben und freut sich auf Lea."],
			"Im Buch steht nur das zugeklappte Heft. „Vielleicht“ macht klar, dass der Rest eine Vermutung ist. Von Hausaufgaben steht dort nichts.",
			"In welchem Eintrag merkt man, was sicher ist und was nicht?",
		),
	],
};

/* ---------- Sachtexte, Tabellen und Absichten ---------- */
const sachtext: StudioLesson = {
	id: "d6-sachtext",
	picture: lending,
	explore: {
		kind: "finds",
		spots: [
			{ id: "mo", x: 200, y: 200, r: 92, w: 134, label: "Stapel vom Montag", ask: "Montag:", answer: "18 Spiele" },
			{ id: "tu", x: 600, y: 246, r: 50, w: 134, label: "Stapel vom Dienstag", ask: "Dienstag:", answer: "12 Spiele" },
			{ id: "diff", x: 597, y: 160, r: 30, w: 126, label: "Lücke über dem Stapel vom Dienstag", ask: "Unterschied:", answer: "6 weniger" },
			{ id: "why", x: 400, y: 180, r: 56, label: "Platz zwischen den Stapeln", ask: "Warum?", answer: "Das verraten die Zahlen nicht." },
		],
	},
	finalLook: "mo tu diff why",
	again: "Den Aushang zur Ausleihe noch einmal lesen",
	headline: "Sechs Spiele weniger, aber warum?",
	hook: "Zwei Tage, zwei Stapel. Tippe an, was du ablesen kannst, und auch den Platz dazwischen.",
	found:
		"Drei Dinge konntest du ablesen. Beim Warum hören die Zahlen auf. Hier hilft nur der Text oder eine neue Frage.",
	pieces: [
		{
			kind: "text",
			title: "Zeile und Spalte treffen sich",
			text: "Such zuerst den Tag, dann die Zahl daneben. Lies auch die Überschrift: Gezählt sind Ausleihen, keine Kinder.",
			chips: [
				[c("time", "Montag", "Zeile"), c("fact", "18", "Ausleihen")],
				[c("time", "Dienstag", "Zeile"), c("fact", "12", "Ausleihen")],
			],
		},
		{
			kind: "text",
			title: "Der Text ergänzt die Tabelle",
			text: "Am Dienstag war die Ausgabe kurz unterbrochen. Ob das der Grund war, wurde nicht untersucht. Schreib es auch so.",
			chips: [
				[c("fact", "sechs Ausleihen weniger", "sicher")],
				[c("guess", "wegen der Unterbrechung", "möglich")],
			],
		},
		{
			kind: "text",
			title: "Was will der Satz von dir?",
			text: "Manche Sätze informieren, andere fordern dich auf. Am Verb merkst du es oft sofort.",
			chips: [
				[c("fact", "18 Spiele wurden ausgeliehen.", "informiert")],
				[c("verb", "Gib dein Spiel pünktlich zurück!", "fordert auf")],
			],
		},
	],
	rounds: [
		place(
			"boxes",
			"Was sagen Text und Tabelle?",
			"Prüfe jede Aussage am Aushang.",
			[
				["yes", "stimmt sicher", "fact"],
				["maybe", "nicht geklärt", "guess"],
				["no", "stimmt nicht", "plain"],
			],
			[
				["Zusammen waren es 30 Ausleihen.", "yes", "Rechne: 18 und 12."],
				["Am Dienstag fehlte ein Formular.", "yes", "Das steht im Text, nicht in der Tabelle."],
				["Wegen des Formulars wurde weniger ausgeliehen.", "maybe", "Das wurde nicht untersucht."],
				["Am Dienstag kamen sechs Kinder weniger.", "maybe", "Gezählt wurden Spiele. Ein Kind kann zwei ausleihen."],
				["Die Ausleihe war nur am Montag offen.", "no", "„Beide Tage“, heißt es im Text."],
			],
			"Sicher, möglich, falsch: So liest man Zahlen richtig.",
		),
		place(
			"boxes",
			"Welche Absicht steckt dahinter?",
			"Vier Absichten, sechs Sätze: Was gehört wohin?",
			[
				["inform", "informieren", "fact"],
				["call", "auffordern", "verb"],
				["blame", "kritisieren", "guess"],
				["fun", "unterhalten", "time"],
			],
			[
				["Die Ausleihe öffnet um 9:30 Uhr.", "inform", "Hier bekommst du nur eine Uhrzeit."],
				["Bringt alle Karten vollständig zurück!", "call", "Du sollst etwas tun."],
				["Drei Spiele kamen am Montag zurück.", "inform", "Der Satz nennt eine Zahl und einen Tag."],
				["Es ist unfair, dass immer Teile fehlen.", "blame", "Hier findet jemand etwas nicht in Ordnung."],
				["Unser Würfel ist so faul, er zeigt nur Einser.", "fun", "Darüber sollst du schmunzeln."],
				["Spielt mit und meldet euch an!", "call", "Zwei Verben sagen dir, was du tun sollst."],
			],
			"Wer die Absicht kennt, versteht den ganzen Aushang besser.",
		),
		mixer(
			"Die Meldung für die Pausenpost",
			"Schreibe nur, was Text und Tabelle hergeben.",
			["mo", "mo tu", "mo tu diff", "mo tu diff why"],
			[
				[
					"Am Dienstag",
					[
						["wurden sechs Spiele weniger ausgeliehen als am Montag.", "18 minus 12, das stimmt.", true],
						["wollten sechs Kinder nicht mehr spielen.", "Von Kindern und Wünschen steht nichts da."],
					],
				],
				[
					"Die Ausgabe",
					[
						["war den ganzen Tag geschlossen.", "Sie war offen und nur kurz unterbrochen."],
						["war kurz unterbrochen.", "So steht es im Text.", true],
					],
				],
				[
					"Ob das der Grund war,",
					[
						["ist nicht geklärt.", "Ehrlich und genau.", true],
						["ist ja wohl klar.", "Untersucht hat es niemand."],
					],
				],
			],
			"Diese Meldung kann jeder nachprüfen.",
		),
	],
	tips: [
		"Lies die Überschrift: Was genau wurde gezählt?",
		"Achte auf den Satz, der mit „Ob die Unterbrechung“ beginnt.",
		"Lies den Satz laut. Klingt er nach Zahl oder nach Bitte?",
	],
	slips: [
		"Ein Kind kann mehrere Spiele leihen. Gezählt wurden Spiele.",
		"Zahlen zeigen einen Unterschied. Den Grund zeigen sie nicht.",
	],
	jobs: [
		"Fasse den Aushang in zwei Sätzen zusammen.",
		"Schreibe eine Mitteilung, einen Aufruf und eine offene Frage.",
	],
	starts: ["Am Montag wurden …", "Am Dienstag …", "Ob …, ist nicht geklärt."],
	own: choice(
		"question",
		"Welche Frage kann die Tabelle beantworten?",
		"An welchem Tag wurden mehr Spiele ausgeliehen?",
		["Welches Spiel war am beliebtesten?", "Wie lange war die Pause?"],
		"In der Tabelle stehen Tage und Ausleihen. Namen der Spiele und Pausenzeiten fehlen dort.",
		"Welche Wörter aus der Frage findest du in der Tabelle wieder?",
	),
	bonus: [
		write(
			"wednesday",
			"Am Mittwoch wurden doppelt so viele Spiele ausgeliehen wie am Dienstag.\nWelche Zahl gehört in die Tabelle? Schreib sie als Zahl.",
			["24", "24 Spiele"],
			"Am Dienstag waren es 12 Spiele. Zweimal 12 ergibt 24.",
			"Lies zuerst die Zeile vom Dienstag ab.",
		),
		tap(
			"compare",
			"Neue Tabelle, Ausleihen pro Woche:\nWoche 1: 40, davon Ballspiele 25\nWoche 2: 40, davon Ballspiele 10\nWelche zwei Aussagen stimmen sicher?",
			[
				"Insgesamt wurde in beiden Wochen gleich viel ausgeliehen.",
				"In Woche 2 hat es geregnet.",
				"In Woche 2 wurden weniger Ballspiele ausgeliehen.",
				"Ballspiele sind jetzt langweilig.",
			],
			[0, 2],
			"Beide Male steht 40 in der Tabelle, und 10 ist weniger als 25. Regen oder Langeweile wären mögliche Gründe, sie stehen aber nicht da.",
			"Prüfe jeden Satz: Zeigst du mit dem Finger auf eine Zahl, oder überlegst du dir einen Grund?",
		),
	],
};

/* ---------- Medien passend auswählen ---------- */
const medienwahl: StudioLesson = {
	id: "d6-medienwahl",
	picture: shadeYard,
	explore: {
		kind: "choose",
		options: [
			{ text: "A: Interview hören", say: "Sechs Minuten. Die Gärtnerin erklärt, was Schatten und Sitzplätze verändern." },
			{ text: "B: Trailer ansehen", say: "90 Sekunden Spannung um einen Ball. Zum Schatten sagt er nichts." },
			{ text: "C: Bauplan lesen", say: "Zwei Seiten mit genauen Maßen. Warum Schatten hilft, steht nicht dabei." },
		],
	},
	finalLook: "1",
	again: "Auftrag und Angebote noch einmal lesen",
	headline: "Trailer verliert gegen Gärtnerin",
	hook: "Du sollst erklären, warum Schattenplätze wichtig sind. Probiere alle drei Angebote aus.",
	found:
		"Der Trailer ist am spannendsten, der Bauplan am genauesten. Deine Frage beantwortet aber nur das Interview.",
	pieces: [
		{
			kind: "text",
			title: "Zuerst die Frage",
			text: "Schreib auf, was du herausfinden willst. Dann prüfst du, ob das Medium genau davon handelt.",
			leads: true,
			chips: [
				[c("start", "Warum helfen Schattenplätze?", "Frage")],
				[c("fact", "Schatten und Sitzplätze", "Inhalt von A")],
				[c("end", "passt")],
			],
		},
		{
			kind: "text",
			title: "Spannend heißt nicht passend",
			text: "Ein Trailer soll neugierig machen. Das ist für einen Filmabend prima, für ein Referat zu wenig.",
			look: "2",
		},
		{
			kind: "text",
			title: "Manchmal braucht man zwei",
			text: "Erst erklärt das Interview das Warum. Danach hilft der Bauplan beim Wo und Wie groß.",
			chips: [
				[c("fact", "Interview", "Warum?"), c("place", "Bauplan", "Wo?")],
			],
		},
	],
	rounds: [
		place(
			"rows",
			"Was passt wozu?",
			"Lege zu jedem Vorhaben das beste Medium.",
			[
				["why", "Erklären, warum Schatten guttut", "start"],
				["plan", "Ausmessen, wo die Bank hinpasst", "place"],
				["film", "Einen Film für den Filmabend aussuchen", "time"],
				["now", "Nachsehen, ob es heute regnet", "fact"],
			],
			[
				["Interview mit einer Gärtnerin", "why", "Hier erklärt eine Fachfrau einen Grund."],
				["Bauplan mit Maßen", "plan", "Zum Messen brauchst du Zahlen."],
				["Trailer", "film", "Er zeigt dir, ob dich die Geschichte reizt."],
				["Wetterbericht von heute", "now", "Für heute brauchst du eine aktuelle Angabe."],
			],
			"Jedes Medium kann etwas gut. Man muss nur wissen, wozu.",
		),
		mark(
			"notes",
			"Welche Gründe zählen?",
			"Drei Gründe taugen für die Wahl eines Mediums zu einer Sachfrage. Finde sie.",
			[
				["Es behandelt genau meine Frage.", "Das ist der wichtigste Grund.", true],
				["Das Titelbild ist lustig.", "Ein Bild sagt noch nichts über den Inhalt."],
				["Eine Fachperson erklärt es, und ihr Name steht dabei.", "So weißt du, wer das sagt.", true],
				["Meine Freunde finden es cool.", "Schön für die Freizeit. Deine Frage beantwortet es nicht."],
				["Ich verstehe die Sprache.", "Nur was du verstehst, kannst du weitererklären.", true],
				["Es hat die meisten Klicks.", "Viele Klicks heißen nicht, dass es stimmt oder passt."],
			],
			"Inhalt, Fachperson, Verständlichkeit: Damit wählst du gut aus.",
		),
		mixer(
			"Deine Begründung",
			"Baue eine Begründung, die auch die Lehrerin überzeugt.",
			["0", "1", "1", "1"],
			[
				[
					"Ich nehme das Interview,",
					[
						["weil es die Wirkung von Schatten erklärt.", "Der Inhalt passt zur Frage.", true],
						["weil Hören bequemer ist als Lesen.", "Bequem ist kein Grund für ein Referat."],
					],
				],
				[
					"Sechs Minuten",
					[
						["sind mir eigentlich zu lang.", "Dann müsstest du anders wählen."],
						["kann ich zweimal hören und dabei mitschreiben.", "So nutzt du die Länge gut aus.", true],
					],
				],
				[
					"Es fehlt noch,",
					[
						["wo genau die Bäume stehen sollen.", "Du kennst die Grenze. Hier hilft der Bauplan.", true],
						["dass etwas Aufregendes passiert.", "Spannung brauchst du für diese Aufgabe nicht."],
					],
				],
			],
			"Inhalt, Länge, Grenze: Deine Wahl ist begründet.",
		),
	],
	tips: [
		"Was nützt der spannendste Beitrag, wenn er von etwas anderem handelt?",
		"Lies den Auftrag. Welches Wort daraus kommt in einem Angebot vor?",
		"Auf dem Plan stehen Maße. Wobei braucht man die?",
	],
	slips: [
		"Spannung ist nett. Beantwortet sie deine Frage?",
		"Das Gerät sagt nichts über den Inhalt.",
	],
	jobs: [
		"Wähle ein Angebot und begründe es. Nenne auch eine Grenze.",
		"Plane einmal für ein Referat und einmal für einen Filmnachmittag.",
	],
	starts: ["Ich wähle …, weil …", "Es passt zur Frage, denn …", "Nicht klären kann es …"],
	own: choice(
		"party",
		"Am Freitag ist Filmnachmittag für die 6. Klassen. Was prüfst du bei B noch?",
		"die Altersempfehlung und die Länge des ganzen Films",
		["die Maße des Schulhofs", "die Erklärung zum Schatten"],
		"Der Trailer verrät weder das empfohlene Alter noch die ganze Länge. Maße und Schatten spielen beim Filmnachmittag keine Rolle.",
		"Was muss man wissen, bevor viele Kinder zusammen einen Film sehen?",
	),
	bonus: [
		choice(
			"museum",
			"Du hast 10 Minuten für die Frage: „Wie baut ein Specht seine Höhle?“\nWelches Angebot nimmst du?",
			"Video, 4 Minuten, Vogelkundlerin zeigt eine Spechthöhle",
			["Spielfilm, 95 Minuten, ein Specht rettet den Wald", "Lied, 3 Minuten, „Klopf, klopf, kleiner Specht“"],
			"Das Video passt zur Frage und in die Zeit, und eine Fachfrau spricht. Der Film ist viel zu lang und erfunden, das Lied erklärt nichts.",
			"Prüfe zwei Dinge: Geht es wirklich um den Höhlenbau? Und reichen 10 Minuten?",
		),
		tap(
			"title",
			"Ein Beitrag heißt „Der geheimnisvolle Garten“.\nWelche zwei Angaben zeigen dir, dass es ein Sachbeitrag ist?",
			[
				"Dauer: 12 Minuten",
				"Mit der Biologin Dr. Seidl",
				"Musik: Orchester",
				"Thema: Wie Bienen Blüten finden",
			],
			[1, 3],
			"Eine Fachperson und ein klares Sachthema sprechen für einen Sachbeitrag. Länge und Musik gibt es auch bei Spielfilmen.",
			"Welche Angaben könnten nicht zu einem Abenteuerfilm gehören?",
		),
	],
};

/* ---------- Eine Information finden und prüfen ---------- */
const recherche: StudioLesson = {
	id: "d6-recherche",
	picture: museumTrip,
	explore: {
		kind: "choose",
		options: [
			{ text: "Museumsseite", say: "Abschnitt „Gruppen“: Workshops nur nach Anmeldung. Das ist genau unsere Frage.", at: [124, 236, 100, 112] },
			{ text: "Werbeflyer", say: "„Jederzeit spontan!“ Gemeint ist aber die Ausstellung. Workshops kommen nicht vor.", at: [672, 236, 100, 116] },
			{ text: "Buch", say: "Das Inhaltsverzeichnis hilft beim Suchen: Workshops stehen auf Seite 15.", at: [400, 280, 90, 130] },
		],
	},
	finalLook: "1",
	again: "Die drei Quellen noch einmal lesen",
	headline: "Spontan ins Museum? Nicht zum Workshop!",
	hook: "Darf eure Klasse ohne Anmeldung zum Workshop? Prüfe Museumsseite, Flyer und Buch.",
	found:
		"Flyer und Museumsseite widersprechen sich gar nicht. Der eine meint die Ausstellung, die andere den Workshop.",
	pieces: [
		{
			kind: "text",
			title: "Meinen beide dasselbe?",
			text: "Bevor du „Widerspruch!“ rufst, vergleiche genau. Worüber spricht jede Quelle?",
			leads: true,
			chips: [
				[c("place", "Workshop", "Museumsseite"), c("time", "Ausstellung", "Flyer")],
				[c("end", "zwei verschiedene Dinge")],
			],
		},
		{
			kind: "text",
			title: "Wer sagt das, und wozu?",
			text: "Das Museum macht die Regeln selbst und kennt sie genau. Der Flyer will Reisen verkaufen. Prüfe auch das Datum.",
			look: "2",
		},
		{
			kind: "text",
			title: "Die Fundstelle gehört dazu",
			text: "Schreib auf, wo du es gelesen hast. Dann können andere nachsehen, ob es stimmt.",
			chips: [
				[c("fact", "Workshop nur mit Anmeldung", "Antwort")],
				[c("place", "Museumsseite, Abschnitt „Gruppen“", "Fundstelle")],
			],
		},
	],
	rounds: [
		spot(
			"Wo steht die Antwort?",
			"Tippe jeweils auf die Quelle, die am besten hilft.",
			"3",
			[
				["site", 124, 236, "Museumsseite, Abschnitt Gruppen", 100, 112],
				["page8", 288, 326, "Buch, Seite 8", 56, 106],
				["page15", 512, 326, "Buch, Seite 15", 56, 104],
				["flyer", 690, 216, "Werbeflyer", 82, 96],
			],
			[
				["Welche Regel gilt aktuell für Gruppen?", "site", "Wer legt die Regeln fest und hält sie aktuell?"],
				["Wo liest du im Buch über Workshops?", "page15", "Im Buch steht das Wort „Workshops“ auf einer Seite."],
				["Wer will dich vor allem zum Kommen überreden?", "flyer", "Achte auf das Ausrufezeichen."],
				["Wo liest du im Buch über die Ausstellung?", "page8", "Such im Inhaltsverzeichnis nach der Ausstellung."],
			],
			"Jede Quelle taugt für etwas anderes.",
		),
		place(
			"boxes",
			"Gute Suche, schlechte Suche",
			"Welche Suchwörter bringen dich zur Antwort?",
			[
				["good", "führt zum Ziel", "fact"],
				["bad", "führt in die Irre", "guess"],
			],
			[
				["Stadtmuseum Workshop Anmeldung", "good", "Ort, Sache und Frage: Besser geht es kaum."],
				["Stadtmuseum Gruppen Regeln", "good", "Auch damit landest du beim richtigen Abschnitt."],
				["Museum", "bad", "Davon gibt es Tausende."],
				["was machen wir am Freitag", "bad", "Das weiß keine Suchmaschine."],
				["schönstes Museum der Welt", "bad", "Das sind Meinungen. Deine Regel findest du dort nicht."],
			],
			"Zwei bis vier genaue Wörter reichen.",
		),
		mark(
			"notes",
			"Prüfzettel",
			"Drei Fragen prüfen eine Quelle wirklich. Tippe sie an.",
			[
				["Wer hat das geschrieben?", "Das zeigt dir, wer zuständig ist.", true],
				["Wie viele Bilder gibt es?", "Bilder machen eine Angabe nicht richtiger."],
				["Von wann ist die Angabe?", "Regeln ändern sich. Das Datum zählt.", true],
				["Ist die Schrift schön?", "Schön gedruckt kann auch falsch sein."],
				["Geht es um genau meine Frage?", "Workshop oder Ausstellung, das war der Knackpunkt.", true],
				["Steht es ganz oben?", "Oben steht manchmal nur Werbung."],
			],
			"Wer, wann, worum: Drei Fragen, und du weißt, ob du dich darauf verlassen kannst.",
		),
	],
	tips: [
		"Achte auf die Wörter „Workshop“ und „Ausstellung“.",
		"Lies nur Quelle A und nur das Wort „Workshops“.",
		"Auf welcher Seite steht dein Suchwort?",
	],
	slips: [
		"Erst prüfen, ob beide vom Gleichen sprechen.",
		"Der Flyer erwähnt Workshops überhaupt nicht.",
	],
	jobs: [
		"Beantworte die Frage und notiere die Fundstelle.",
		"Plane die Suche für einen echten Ausflug.",
	],
	starts: ["Für den Workshop …", "Fundstelle: …", "Der Flyer reicht nicht, weil …"],
	own: choice(
		"newer",
		"Zwei Seiten des Museums nennen verschiedene Preise: eine vom letzten Jahr, eine von heute. Was tust du?",
		"Ich nehme die neue Angabe und notiere das Datum.",
		["Ich nehme den niedrigeren Preis, weil er uns besser gefällt.", "Ich rechne den Mittelwert aus."],
		"Preise ändern sich, also zählt die neueste Angabe. Der niedrigere Preis oder ein Mittelwert stimmt dadurch nicht.",
		"Was unterscheidet die beiden Seiten außer dem Preis?",
	),
	bonus: [
		choice(
			"interest",
			"Frage: „Ist der Rucksack Alpin wirklich wasserdicht?“\nWelche Quelle hat am wenigsten davon, etwas zu verkaufen?",
			"Test einer Verbraucherzeitschrift, 20 Rucksäcke im Regen",
			["Werbefilm des Herstellers, „Trocken bei jedem Wetter!“", "Seite eines Ladens, „Jetzt 20 % sparen!“"],
			"Die Zeitschrift hat selbst getestet und verkauft keinen Rucksack. Hersteller und Laden wollen, dass du kaufst.",
			"Wer verdient Geld, wenn du dir den Rucksack holst?",
		),
		order(
			"search",
			"Bring Ellas Recherche in eine sinnvolle Reihenfolge.",
			[
				"Ella schreibt ihre Frage auf: Wie alt werden Igel?",
				"Sie sucht mit „Igel Alter Lebensdauer“.",
				"Sie prüft, wer die gefundene Seite schreibt.",
				"Sie notiert Antwort, Seite und Datum.",
			],
			"Ohne Frage gibt es keine guten Suchwörter, und prüfen kann Ella erst, was sie gefunden hat. Notiert wird am Schluss.",
			"Was musst du haben, bevor du den nächsten Schritt tun kannst?",
		),
	],
};

/* ---------- Wie ein Film Gefühle weckt ---------- */
const filmControls = [
	{ id: "a", label: "Ausschnitt", stops: ["Totale", "Detail"] },
	{ id: "l", label: "Licht", stops: ["hell", "dunkel"] },
	{ id: "s", label: "Ton", stops: ["Vogelstimmen", "Knarren"] },
];
const film: StudioLesson = {
	id: "d6-film",
	picture: filmYard,
	explore: {
		kind: "tune",
		controls: filmControls,
		start: [0, 0, 0],
		read: ([a, l, s]) => {
			const n = a + l + s;
			if (n === 0) return "Ein heller Hof, ein Kind, Vögel. Ganz alltäglich.";
			if (n === 3) return "Die Hand am Griff, Dunkelheit, Knarren: Jetzt hält man den Atem an.";
			if (n === 2) return a ? (l ? "Dunkel und nah dran. Nur die Vögel zwitschern noch fröhlich." : "Es knarrt, und man sieht nur die Hand. Das Licht ist noch freundlich.") : "Nacht und Knarren. Das Kind ist aber noch weit weg.";
			return l ? "Der Hof liegt im Dunkeln. Die Vögel nehmen ihm den Schrecken." : s ? "Es knarrt am helllichten Tag. Etwas stimmt nicht." : "Nur die Hand am Griff. Was hat das Kind vor?";
		},
		goal: ([a, l, s]) => a + l + s === 3,
	},
	finalLook: "a1 l1 s1",
	again: "Die beiden Einstellungen noch einmal lesen",
	headline: "So wird ein Schuppen gruselig",
	hook: "Ein Kind geht zum Schuppen. Mach daraus mit drei Reglern eine unheimliche Szene.",
	found:
		"Das Kind tut immer dasselbe. Ausschnitt, Licht und Ton haben die Stimmung gemacht.",
	pieces: [
		{
			kind: "text",
			title: "Wie nah ist die Kamera?",
			text: "Die Totale zeigt den ganzen Ort. Die Nahaufnahme zeigt ein Gesicht. Das Detail zeigt nur ein Stück, etwa eine Hand.",
			leads: true,
			chips: [
				[c("place", "ganzer Hof", "Totale")],
				[c("subject", "Gesicht", "Nahaufnahme")],
				[c("accusative", "Hand am Griff", "Detail")],
			],
		},
		{
			kind: "text",
			title: "Licht und Ton stimmen dich ein",
			text: "Wenig Licht und ein plötzliches Knarren machen angespannt. Vogelstimmen beruhigen. Der Film sagt es nicht, du spürst es.",
			look: "a0 l1 s1",
		},
		{
			kind: "text",
			title: "Echt aussehen heißt nicht echt sein",
			text: "Den Schuppen gibt es vielleicht wirklich. Eine Katze, die darin spricht, ist trotzdem erfunden. Prüfe jedes Teil einzeln.",
			chips: [
				[c("fact", "ein Hof in Bayern", "kann echt sein"), c("guess", "sprechende Katze", "erfunden")],
			],
		},
	],
	rounds: [
		place(
			"rows",
			"Welche Einstellung brauchst du?",
			"Was willst du zeigen? Lege die passende Einstellung dazu.",
			[
				["where", "Wo steht das Kind?", "place"],
				["feel", "Wie schaut das Kind?", "subject"],
				["shake", "Zittern die Finger?", "accusative"],
			],
			[
				["Totale: der ganze Hof", "where", "Für den Standort braucht man viel Umgebung."],
				["Nahaufnahme: das Gesicht", "feel", "Gefühle liest man im Gesicht."],
				["Detail: die Hand am Griff", "shake", "So kleine Bewegungen sieht man nur ganz nah."],
			],
			"Drei Fragen, drei Einstellungen.",
		),
		tune(
			"Du führst Regie",
			"Stell die Kamera für jede Anweisung richtig ein.",
			filmControls,
			[0, 0, 0],
			([a, l, s]) => `${a ? "Detail" : "Totale"}, ${l ? "dunkel" : "hell"}, ${s ? "Knarren" : "Vogelstimmen"}`,
			[
				["Man soll sehen, wie allein das Kind nachts im Hof ist. Es knarrt.", ([a, l, s]) => a === 0 && l === 1 && s === 1, "Allein wirkt jemand, wenn man viel leeren Platz drumherum sieht."],
				["Am Nachmittag sieht man nur, wie die Hand den Griff fasst. Alles ist friedlich.", ([a, l, s]) => a === 1 && l === 0 && s === 0, "Nachmittag und friedlich: Welches Licht, welcher Ton? Und wie nah ist die Kamera?"],
				["Die Spannung ist am höchsten: Gleich geht die Tür auf!", ([a, l, s]) => a === 1 && l === 1 && s === 1, "Nah dran, wenig Licht, unheimlicher Ton."],
			],
			"Die Klappe fällt. Drei Einstellungen sind im Kasten.",
		),
		place(
			"boxes",
			"Auge oder Ohr?",
			"Was siehst du, was hörst du? Und was hat sich jemand ausgedacht?",
			[
				["see", "sehe ich", "place"],
				["hear", "höre ich", "time"],
				["made", "erfunden", "guess"],
			],
			[
				["schwaches Licht", "see", "Licht nehmen die Augen wahr."],
				["eine Hand am Türgriff", "see", "Das zeigt die Detailaufnahme."],
				["plötzliches Knarren", "hear", "Knarren kommt aus dem Lautsprecher."],
				["Stille vor dem Schreck", "hear", "Auch Stille gehört zum Ton."],
				["Die Katze liest Gedanken.", "made", "Das kann keine Katze, so echt es auch aussieht."],
			],
			"Bild und Ton arbeiten zusammen. Prüfen kannst du sie einzeln.",
		),
	],
	tips: [
		"Wie nah muss die Kamera an die Finger heran?",
		"Schließ in Gedanken die Augen. Was bemerkst du noch?",
		"In der Totalen ist das Kind klein und der Hof groß.",
	],
	slips: [
		"In der Totalen ist eine Hand nur ein Pünktchen.",
		"Im Gesicht siehst du Gefühle, aber nicht die Finger.",
	],
	jobs: [
		"Erkläre, wie A und B wirken.",
		"Plane zwei Einstellungen für eine lustige Türszene.",
	],
	starts: ["Einstellung A zeigt …", "Dadurch wirkt …", "Das Knarren …"],
	own: choice(
		"cut",
		"Eine Verfolgungsjagd soll schnell wirken. Was hilft am meisten?",
		"viele kurze Einstellungen hintereinander",
		["eine lange Totale ohne Schnitt", "ruhige Klaviermusik und ganz langsame Bilder"],
		"Schnelle Schnitte machen Tempo. Eine lange Einstellung und ruhige Musik bremsen die Szene.",
		"Was macht dein Auge mehr Arbeit: ein Bild oder viele?",
	),
	bonus: [
		choice(
			"silence",
			"Szene: Ein Kind öffnet einen Brief. Man sieht nur das Gesicht. Die Musik hört plötzlich auf.\nWas bewirkt die Stille am ehesten?",
			"Man spürt: Jetzt kommt etwas Wichtiges.",
			["Man merkt, dass der Film gleich zu Ende ist.", "Man sieht den Brief besser."],
			"Wenn Musik plötzlich fehlt, horcht man auf. Besser sehen kann man den Brief dadurch nicht, und die Szene geht ja weiter.",
			"Was tust du, wenn es in einem lauten Raum plötzlich still wird?",
		),
		order(
			"scene",
			"Ein Film führt die Zuschauer Schritt für Schritt an ein Geheimnis heran. Ordne von ganz weit weg bis ganz nah.",
			[
				"Das Dorf im Nebel",
				"Ein Haus mit einem hellen Fenster",
				"Eine Frau am Tisch",
				"Ihre Finger auf einem alten Schlüssel",
			],
			"Von der Totalen des Dorfs geht es über Haus und Frau bis zum Detail. Der Ausschnitt wird jedes Mal kleiner.",
			"Auf welchem Bild ist am meisten Umgebung zu sehen?",
		),
	],
};

/* ---------- Medienzeit bewusst gestalten ---------- */
const medienzeit: StudioLesson = {
	id: "d6-medienzeit",
	picture: mediaDay,
	explore: {
		kind: "slide",
		from: "später",
		to: "früher",
		label: "Wann die Musik läuft",
		stops: [
			"Erst Spiel, dann Musik: Nach 45 Minuten ist Schluss.",
			"Die Musik läuft während der zweiten Hälfte des Spiels: Nach 30 Minuten ist Schluss.",
			"Die Musik läuft gleich zu Beginn mit. Es bleiben 30 Minuten.",
		],
		goal: 2,
	},
	finalLook: "1",
	again: "Sams Protokoll noch einmal lesen",
	headline: "Warum 30 plus 15 hier 30 ist",
	hook: "Sam spielt 30 Minuten und hört 15 Minuten Musik. Schieb die Musik unter das Spiel.",
	found:
		"Laufen zwei Dinge gleichzeitig, vergeht die Zeit nur einmal. Zusammenzählen darfst du nur, was nacheinander kommt.",
	pieces: [
		{
			kind: "text",
			title: "Gleichzeitig oder nacheinander?",
			text: "Frag zuerst: Läuft das gleichzeitig? Dann zählt nur die längere Zeit. Nacheinander rechnest du zusammen.",
			chips: [
				[c("time", "30 Minuten Spiel mit Musik"), c("end", "30 Minuten")],
				[c("time", "30 Minuten Spiel, dann 15 Musik"), c("end", "45 Minuten")],
			],
		},
		{
			kind: "text",
			title: "Was ist das wirkliche Problem?",
			text: "Sam fühlt sich gehetzt, weil die Hausaufgaben noch warten. Andere Musik ändert daran nichts. Die Reihenfolge schon.",
			chips: [
				[c("guess", "andere Musik", "hilft nicht")],
				[c("fact", "erst Hausaufgaben, dann Medien", "hilft")],
			],
		},
		{
			kind: "text",
			title: "Ausprobieren und nachsehen",
			text: "Teste eine Regel ein paar Tage. Schreib auf, was wirklich passiert ist. Dann entscheidest du, ob sie bleibt.",
			chips: [
				[c("start", "Regel"), c("middle", "zwei Tage testen"), c("end", "vergleichen")],
			],
		},
	],
	rounds: [
		tune(
			"Wie lange dauert das?",
			"Stell die Musik so ein, dass die Zeit stimmt.",
			[{ id: "m", label: "Die Musik läuft", stops: ["nach dem Spiel", "in der 2. Hälfte", "in der 1. Hälfte"] }],
			[0],
			([m]) => (m === 0 ? "Zusammen vergehen 45 Minuten." : "Zusammen vergehen 30 Minuten."),
			[
				["Um 15 Uhr beginnt das Spiel. Um 15:15 Uhr kommt Musik dazu.", ([m]) => m === 1, "Nach 15 Minuten ist das halbe Spiel vorbei."],
				["Um 15:45 Uhr ist erst alles vorbei.", ([m]) => m === 0, "Von 15 Uhr bis 15:45 Uhr sind es 45 Minuten."],
				["Die Musik startet zusammen mit dem Spiel.", ([m]) => m === 2, "Beide Balken fangen dann bei 0 an."],
			],
			"Der Zeitstrahl zeigt, was beim Rechnen leicht schiefgeht.",
			{ look: ([m]) => String(m) },
		),
		place(
			"rows",
			"Welche Regel löst welches Problem?",
			"Lege zu jedem Problem die Regel, die wirklich hilft.",
			[
				["homework", "Aufgaben bleiben liegen", "start"],
				["sleep", "Einschlafen klappt nicht", "time"],
				["friends", "Handys am Esstisch", "place"],
				["endless", "kein Ende finden", "verb"],
			],
			[
				["Erst Aufgaben, dann Bildschirm", "homework", "Hier geht es um die Reihenfolge."],
				["Eine Stunde vor dem Schlafen ist Schluss.", "sleep", "Hier geht es um den Abend."],
				["Handys liegen beim Essen im Flur.", "friends", "Hier geht es um den Ort."],
				["Der Wecker klingelt nach 30 Minuten.", "endless", "Hier fehlt ein klares Signal zum Aufhören."],
			],
			"Eine gute Regel passt genau zu ihrem Problem.",
		),
		mark(
			"notes",
			"Was ist beobachtet?",
			"Drei Notizen sagen, was wirklich passiert ist. Finde sie.",
			[
				["Donnerstag: erst Hausaufgaben, dann 25 Minuten Hörgeschichte", "So lief es. Genau das gehört ins Protokoll.", true],
				["Morgen schaffe ich bestimmt alles.", "Das ist eine Hoffnung, noch keine Beobachtung."],
				["Danach war ich entspannt.", "Ein Gefühl danach darfst du notieren.", true],
				["Mittwoch: Hausaufgaben um 18 Uhr noch nicht begonnen", "Uhrzeit und Stand, das kann man nachprüfen.", true],
				["Musik ist schuld an allem.", "Das ist ein Urteil. Im Protokoll steht, was war."],
				["Mein Bruder darf immer länger.", "Das gehört nicht in dein Protokoll."],
			],
			"Mit drei ehrlichen Notizen kannst du die nächste Woche planen.",
		),
	],
	tips: [
		"Stell dir eine Uhr vor. Läuft sie beim Musikhören schneller?",
		"Lies im Protokoll nach, womit jeder der beiden Tage beginnt.",
		"Was hat Sam gehetzt gemacht? Kommt das in der Regel vor?",
	],
	slips: [
		"Du hast addiert. Die Lieder liefen aber gleichzeitig.",
		"Das ist nur die Musik. Wie lange dauerte das ganze Spiel?",
	],
	jobs: [
		"Werte Sams Protokoll aus und schlage eine Änderung vor.",
		"Plane eine eigene Regel und teste sie an zwei Tagen.",
	],
	starts: ["Am Mittwoch vergingen …", "Die Folge war …", "Ich würde zuerst …"],
	own: choice(
		"parallel",
		"Mia hört 20 Minuten ein Hörspiel. Danach spielt sie 20 Minuten, dabei läuft 10 Minuten Musik. Wie viel Zeit vergeht?",
		"40 Minuten",
		["50 Minuten", "30 Minuten"],
		"Hörspiel und Spiel kommen nacheinander: 20 und 20 sind 40. Die 10 Minuten Musik laufen im Spiel mit.",
		"Zähle nur, was nacheinander passiert.",
	),
	bonus: [
		choice(
			"clock",
			"Ben startet um 16:10 Uhr einen Film von 50 Minuten. Nebenbei chattet er 25 Minuten. Danach hört er 15 Minuten Musik.\nWann ist er fertig?",
			"um 17:15 Uhr",
			["um 17:40 Uhr", "um 17:00 Uhr"],
			"50 und 15 Minuten kommen nacheinander, das sind 65 Minuten. Von 16:10 Uhr an ist das 17:15 Uhr. Das Chatten läuft während des Films.",
			"Rechne erst aus, wann der Film zu Ende ist. Was kommt danach noch dazu?",
		),
		tap(
			"result",
			"Leas Regel: „Vor dem Schlafen kein Handy.“ Ihr Ziel: schneller einschlafen.\nWelche zwei Notizen zeigen, ob die Regel wirkt?",
			[
				"Montag ohne Handy: nach 10 Minuten eingeschlafen",
				"Mein Handy ist rot.",
				"Dienstag mit Handy: nach 40 Minuten eingeschlafen",
				"Am Mittwoch gab es Pizza.",
			],
			[0, 2],
			"Beide Notizen nennen die Zeit bis zum Einschlafen, einmal mit und einmal ohne Handy. Erst so kann Lea vergleichen.",
			"Leas Ziel ist das Einschlafen. In welchen Notizen kommt es vor?",
		),
	],
};

/* ---------- Respektvoll und sicher schreiben ---------- */
const chat: StudioLesson = {
	id: "d6-chat",
	picture: chatTone,
	explore: {
		kind: "beats",
		calls: ["Was Jo denkt", "Jo fragt nach", "Alex antwortet"],
		captions: [
			"„Ganz toll gemacht!“ Lob oder Spott? Das sieht man der Nachricht nicht an.",
			"Jo liest Spott. Sicher ist das nicht.",
			"„Meinst du die Lösung?“ Eine kurze Frage reicht.",
			"Alex hat es ehrlich gemeint. Fast hätte es Streit gegeben.",
		],
	},
	finalLook: "3",
	again: "Den Fall im Klassenchat noch einmal lesen",
	headline: "War das jetzt Lob oder Spott?",
	hook: "Alex schreibt drei Wörter, und Jo wird unsicher. Schau, was eine Frage ausmacht.",
	found:
		"Ohne Stimme und Gesicht fehlt die Hälfte. Hier war es ein Lob. Kommen aber weiter gemeine Nachrichten, brauchst du Hilfe.",
	pieces: [
		{
			kind: "text",
			title: "Fragen, bevor du urteilst",
			text: "Schreib, worauf du dich beziehst, und frag nach. Das kostet zehn Sekunden und verhindert oft einen Streit.",
			leads: true,
			chips: [
				[c("guess", "Du bist so gemein!", "Vorwurf")],
				[c("fact", "Meinst du die Lösung oder die Präsentation?", "Frage")],
			],
		},
		{
			kind: "text",
			title: "Stopp heißt Stopp",
			text: "Jo möchte nicht, dass der Screenshot weitergeht. Dann bleibt er, wo er ist. Das gilt auch für Fotos und Namen.",
			leads: true,
			chips: [
				[c("place", "Bitte schick das nicht weiter.", "Jo sagt")],
				[c("end", "Nicht teilen, nicht liken")],
			],
		},
		{
			kind: "text",
			title: "Hilfe holen ist kein Petzen",
			text: "Kommen immer wieder gemeine Nachrichten, sprich mit einem Erwachsenen, dem du vertraust. Erzähle, was passiert ist und was du brauchst.",
			look: "1",
		},
	],
	rounds: [
		talk(
			"Der Gruppenchat brennt",
			"Du bist Jo. Antworte Alex so, dass kein Streit entsteht.",
			"alex",
			"jo",
			[
				[
					"Ganz toll gemacht!",
					[
						["Sehr witzig. Du bist so fies!", "Du unterstellst Spott. Vielleicht war es Lob."],
						["Meinst du die Lösung? War das ein Lob?", "Du fragst nach, statt zu raten.", true],
					],
				],
				[
					"Ja klar, die Lösung war super! Dachtest du, ich mache mich lustig?",
					[
						["Kurz schon. Ohne Smiley war ich unsicher.", "Ehrlich und ohne Vorwurf.", true],
						["Selbst schuld, wenn du so schreibst.", "Damit beginnt der Streit doch noch."],
					],
				],
				[
					"Ups. Zwei aus der Klasse wollen das jetzt als Screenshot herumschicken.",
					[
						["Dann schicke ich eben etwas Peinliches über sie.", "So wächst der Streit nur weiter."],
						["Bitte nicht. Da steht mein Name, und ich will das nicht.", "Klar gesagt. Das muss reichen.", true],
					],
				],
			],
			"Okay, ich sage ihnen Bescheid, dass sie es lassen sollen.",
			"Nachfragen, ehrlich sein, Grenze setzen: Das hast du alles in drei Nachrichten geschafft.",
		),
		place(
			"boxes",
			"Was darf raus?",
			"Was kannst du in den Klassenchat schreiben, was nicht ohne Erlaubnis?",
			[
				["ok", "kann ich schreiben", "fact"],
				["ask", "nur mit Erlaubnis", "time"],
				["no", "gar nicht", "guess"],
			],
			[
				["Morgen brauchen wir Kleber.", "ok", "Das hilft allen und verrät nichts Privates."],
				["Mein eigenes Referat ist fertig!", "ok", "Es geht nur um dich."],
				["das Foto von Mina beim Turnen", "ask", "Auf dem Foto ist Mina. Sie entscheidet."],
				["Sams neue Handynummer", "ask", "Die Nummer gehört Sam. Frag vorher."],
				["ein gemeiner Spitzname für Jo", "no", "Das verletzt. Dafür gibt es keine Erlaubnis."],
			],
			"Kurz überlegen, dann senden. So einfach ist Respekt.",
		),
		place(
			"steps",
			"Mail an Frau Kaya",
			"Jo bittet um Hilfe. Bringe die Mail in die richtige Reihenfolge.",
			[
				["hello", "Anrede", "start"],
				["what", "Was ist passiert?", "middle"],
				["ask", "Bitte", "middle"],
				["bye", "Gruß", "end"],
			],
			[
				["Guten Tag, Frau Kaya,", "hello", "So beginnt eine höfliche Mail."],
				["seit Montag bekomme ich gemeine Nachrichten.", "what", "Erst der Verlauf, dann die Bitte."],
				["Können wir morgen darüber sprechen?", "ask", "Die Bitte kommt, wenn klar ist, worum es geht."],
				["Viele Grüße Jo", "bye", "Der Name steht am Schluss."],
			],
			"Kurz, sachlich, klar. Frau Kaya weiß sofort, was Jo braucht.",
		),
	],
	tips: [
		"Was fehlt im Chat, das du im Gespräch hörst und siehst?",
		"Weißt du schon sicher, wie Alex es gemeint hat?",
		"Wer soll den Screenshot noch sehen? Was hat Jo gesagt?",
	],
	slips: [
		"Gerade bei Nachrichten sind oft zwei Lesarten möglich.",
		"Ein Ausrufezeichen kann auch Freude zeigen.",
	],
	jobs: [
		"Schreibe eine Frage an Alex und einen Satz gegen das Weiterleiten.",
		"Schreibe eine sachliche Mail an eine Lehrkraft.",
	],
	starts: ["Alex, meinst du …?", "Bitte schickt …", "Ich möchte nicht, dass …"],
	own: choice(
		"smiley",
		"Ari will schreiben, dass der neue Haarschnitt wirklich gut aussieht. Welche Nachricht versteht man am sichersten?",
		"Der Haarschnitt steht dir richtig gut, ehrlich!",
		["Na, der Haarschnitt ist ja was …", "Interessanter Haarschnitt!"],
		"„Steht dir richtig gut, ehrlich“ lässt keinen Zweifel. Bei „ja was“ und „interessant“ könnte man Spott heraushören.",
		"Welche Nachricht kann man nicht falsch verstehen?",
	),
	bonus: [
		tap(
			"facts",
			"Lies den Entwurf an die Lehrkraft. Welche zwei Sätze sind nicht sachlich?",
			[
				"Seit gestern kommen im Gruppenchat abwertende Nachrichten.",
				"Alle in der Klasse sind total gemein und blöd.",
				"Jo hat zweimal geschrieben, dass das aufhören soll.",
				"Die gehören alle von der Schule geworfen!",
			],
			[1, 3],
			"„Alle sind total gemein“ übertreibt, und die Forderung nach dem Rauswurf ist Wut. Die beiden anderen Sätze sagen, was wann passiert ist.",
			"Welche Sätze könnte Frau Kaya nachprüfen, welche nicht?",
		),
		choice(
			"forward",
			"Mina schickt dir ein Foto von Ben und schreibt: „Nur für dich!“ Tom will es auch haben. Von Ben weißt du nichts.\nWas ist richtig?",
			"Nicht weiterschicken, denn Ben und Mina haben nicht zugestimmt.",
			["Weiterschicken, denn Tom ist mit Ben befreundet und verrät es keinem.", "Weiterschicken, aber ohne Text dazu."],
			"Auf dem Foto ist Ben, und Mina hat es nur dir geschickt. Eine Freundschaft ist keine Erlaubnis, und ohne Text bleibt es dasselbe Foto.",
			"Wer ist auf dem Foto? Und was hat Mina dazugeschrieben?",
		),
	],
};

/* ---------- Sage und Erzählung unterscheiden ---------- */
const legend = [
	{ id: "d", label: "Zeit", stops: ["heute Mittag", "einst, bei Nacht"] },
	{ id: "w", label: "Wer kommt vor?", stops: ["Mina mit Mütze", "ein Riese"] },
];
const sage: StudioLesson = {
	id: "d6-sage",
	picture: giantRock,
	explore: {
		kind: "tune",
		controls: legend,
		start: [0, 0],
		read: ([d, w]) =>
			d
				? w
					? "„Einst schloss ein Riese hier den Damm. Nachts soll man ihn noch brummen hören.“ Eine Sage!"
					: "Nacht am See, und Mina findet eine Mütze. Spannend, aber ganz ohne Wunder."
				: w
					? "Ein Riese! Fehlt noch die alte Zeit, von der die Leute erzählen."
					: "„Mina fand am Steinsee eine Mütze.“ So etwas kann jeden Tag passieren.",
		goal: ([d, w]) => d + w === 2,
	},
	finalLook: "d1 w1",
	again: "Beide Texte vom Steinsee noch einmal lesen",
	headline: "Der Riese vom Steinsee",
	hook: "Am Steinsee liegt ein Felsen wie eine Faust. Mach aus dem Ort eine Sage.",
	found:
		"Ein Ort mit Namen, eine alte Zeit, ein Wesen mit Zauberkraft: Daraus werden Sagen. Den Felsen gibt es, den Riesen nicht.",
	pieces: [
		{
			kind: "text",
			title: "Drei Zeichen einer Sage",
			text: "Sie spielt an einem bestimmten Ort. Die Leute haben sie weitererzählt. Etwas Übernatürliches geschieht.",
			chips: [
				[c("place", "am Steinsee", "Ort")],
				[c("time", "Die Leute erzählten …", "überliefert")],
				[c("guess", "ein Riese", "übernatürlich")],
			],
		},
		{
			kind: "text",
			title: "Eine Sage erklärt gern etwas",
			text: "Warum sieht der Felsen wie eine Faust aus? Die Sage antwortet mit dem Riesen. Beweisen kann sie es nicht.",
			look: "d1 w1",
		},
		{
			kind: "text",
			title: "Alltag braucht kein Wunder",
			text: "Mina bringt eine Mütze zum Kiosk. Auch das spielt am Steinsee. Trotzdem ist es keine Sage, denn alles könnte wirklich passieren.",
			look: "d0 w0",
		},
	],
	rounds: [
		place(
			"boxes",
			"Sage oder Alltag?",
			"Aus welcher Art von Text könnten diese Sätze stammen?",
			[
				["legend", "Sage", "guess"],
				["daily", "Alltagserzählung", "fact"],
			],
			[
				["Seither heißt der Berg „Teufelstisch“.", "legend", "Der Satz erklärt einen Namen. Das machen Sagen gern."],
				["In der Quelle soll eine Wasserfrau wohnen.", "legend", "Eine Wasserfrau gibt es im Alltag nicht."],
				["Man erzählt, der Turm sei in einer Nacht gewachsen.", "legend", "„Man erzählt“ und ein Wunder: zwei Zeichen."],
				["Lukas verpasste den Bus zum Schloss.", "daily", "Ein Schloss allein macht noch keine Sage."],
				["Am Dorfteich verlor Mia ihren Ring.", "daily", "Das kann jedem passieren."],
				["Früher fuhr hier eine Straßenbahn.", "daily", "„Früher“ reicht nicht. Eine Straßenbahn ist kein Wunder."],
			],
			"Nicht ein Wort entscheidet. Mehrere Zeichen zusammen zählen.",
		),
		mark(
			"text",
			"Zeichen im Text",
			"Drei Stellen machen den Text zur Sage. Tippe sie an.",
			[
				["Am Steinsee liegt ein Felsen wie eine Faust.", "Ja: ein bestimmter Ort, der auffällt.", true],
				["Die Leute erzählten,", "Ja: Es wurde weitererzählt.", true],
				["ein Riese habe damit einst den Damm geschlossen.", "Ja: Ein Riese ist übernatürlich.", true],
				["Mina", "Mina kommt aus dem anderen Text."],
				["trug die Mütze zum Kiosk zurück.", "Das könnte wirklich passieren. Es ist Alltag."],
			],
			"Ort, Überlieferung, Übernatürliches: alle drei gefunden.",
		),
		mixer(
			"Eine neue Ortssage",
			"Im Dorf steht eine krumme Eiche. Baue daraus eine Sage.",
			["d0 w0", "d1 w0", "d0 w1", "d1 w1"],
			[
				[
					"",
					[
						["Am Rand von Birkenau steht eine krumme Eiche.", "Ein bestimmter Ort mit einem Namen.", true],
						["Irgendwo steht irgendein Baum.", "Eine Sage braucht einen Ort, den man zeigen kann."],
					],
				],
				[
					"",
					[
						["Im Internet steht,", "Sagen sind viel älter als das Internet."],
						["Die Alten erzählten,", "So wird die Geschichte zur Überlieferung.", true],
					],
				],
				[
					"",
					[
						["ein Windgeist habe sie beim Tanzen gebogen.", "Übernatürlich, und es erklärt die krumme Form.", true],
						["ein Sturm habe sie im März gebogen.", "Das wäre eine ganz natürliche Erklärung."],
					],
				],
			],
			"Fertig ist die Sage von der krummen Eiche. Erfunden hast du sie!",
		),
	],
	tips: [
		"Gesucht sind zwei Zeichen zusammen: eines für den Ort, eines für das Wunder.",
		"In welchem Text kommt ein Wesen vor, das es nicht gibt?",
		"Achte auf „Die Leute erzählten“. Hat es jemand gesehen?",
	],
	slips: [
		"Öffnungszeiten stehen auf einem Schild. Wunder kommen darin nicht vor.",
		"Eine Ich-Figur gibt es in vielen Texten.",
	],
	jobs: [
		"Vergleiche die beiden Texte vom Steinsee.",
		"Erfinde eine Sage zu einem auffälligen Baum.",
	],
	starts: ["Beide Texte …", "Text A erzählt …", "Text B dagegen …"],
	own: tap(
		"signals",
		"Welche zwei Satzanfänge klingen nach einer Sage?",
		["Seit alter Zeit erzählt man sich am Rabenstein, …", "Gestern um halb vier …", "Noch heute soll in der Klamm …"],
		[0, 2],
		"„Seit alter Zeit erzählt man sich“ und „noch heute soll“ zeigen Überlieferung an einem Ort. „Gestern um halb vier“ klingt nach einem Bericht.",
		"Wo merkt man, dass etwas schon lange weitererzählt wird?",
	),
	bonus: [
		choice(
			"fairy",
			"Text 1: „Es war einmal in einem fernen Land ein goldener Vogel.“\nText 2: „Auf der Burg Falkenstein soll ein goldener Vogel den Schatz bewachen.“\nWarum ist nur Text 2 eine Sage?",
			"Er nennt einen bestimmten Ort.",
			["Er erzählt von einem goldenen Vogel.", "Er ist länger als Text 1."],
			"Den goldenen Vogel gibt es in beiden Texten. Text 1 spielt irgendwo, wie im Märchen. Text 2 nennt die Burg Falkenstein.",
			"Was kannst du auf einer Karte suchen?",
		),
		choice(
			"explain",
			"„Als die Hexe wütend mit dem Fuß aufstampfte, brach der Boden ein. Seitdem ist dort der Hexensee.“\nWas erklärt diese Sage?",
			"wie der See entstand und woher sein Name kommt",
			["warum Hexen gern schwimmen", "wie tief der See heute ist"],
			"Der eingebrochene Boden erklärt den See, die Hexe erklärt den Namen. Vom Schwimmen und von der Tiefe steht nichts da.",
			"Was gab es vor dem Aufstampfen noch nicht?",
		),
	],
};

/* ---------- Figuren und Räume mit Textstellen deuten ---------- */
const belege: StudioLesson = {
	id: "d6-belege",
	picture: darkHallway,
	explore: {
		kind: "finds",
		spots: [
			{ id: "dark", x: 660, y: 180, r: 86, w: 110, label: "Dunkle Wand des Flurs", ask: "Raum:", answer: "eng und dunkel" },
			{ id: "q", x: 270, y: 224, r: 44, label: "Minas Gesicht", ask: "Minas Worte:", answer: "„Warte, ich komme mit!“" },
			{ id: "hand", x: 386, y: 306, r: 40, label: "Minas Hand", ask: "Minas Hand:", answer: "Sie greift nach Jos Hand." },
		],
	},
	finalLook: "q hand",
	again: "Die Szene im Flur noch einmal lesen",
	headline: "Was Minas Hand verrät",
	hook: "Mina sagt nicht, wie sie sich fühlt. Finde drei Stellen, die es zeigen.",
	found:
		"Raum, Worte und Hand erzählen etwas über Mina. Zusammen stützen sie eine Deutung: Sie will nicht allein gehen.",
	pieces: [
		{
			kind: "text",
			title: "Erst zeigen, dann deuten",
			text: "Nenne zuerst die Stelle im Text. Danach sagst du, was sie bedeuten könnte. Das Wort „denn“ verbindet beides.",
			leads: true,
			chips: [
				[c("fact", "Sie griff nach seiner Hand.", "Textstelle")],
				[c("guess", "Sie will nicht allein gehen.", "Deutung")],
			],
		},
		{
			kind: "text",
			title: "Der Raum spielt mit",
			text: "Ein enger, dunkler Flur macht unsicher. In einem hellen Flur voller Kinder hieße derselbe Griff etwas anderes.",
			look: "r1",
		},
		{
			kind: "text",
			title: "Nicht zu weit springen",
			text: "Eine Szene zeigt einen Moment. „Mina hat immer Angst“ behauptet viel mehr, als dasteht. Sag lieber „hier“ oder „vielleicht“.",
			chips: [
				[c("end", "Hier wirkt Mina unsicher.", "gestützt")],
				[c("guess", "Mina hat immer Angst.", "zu weit")],
			],
		},
	],
	rounds: [
		place(
			"boxes",
			"Wie sicher ist das?",
			"Prüfe die Aussagen am Text.",
			[
				["text", "steht da", "fact"],
				["fits", "gut gestützt", "start"],
				["far", "zu weit gesprungen", "guess"],
			],
			[
				["Der Flur war eng und dunkel.", "text", "Das ist der erste Satz der Szene."],
				["Draußen ließ sie wieder los.", "text", "Lies den letzten Satz."],
				["Mina sucht im Flur Nähe zu Jo.", "fits", "Ruf und Handgriff sprechen dafür."],
				["Draußen fühlt sich Mina wohler.", "fits", "Sie lässt los und lacht. Das passt."],
				["Mina hat vor jedem Raum Angst.", "far", "Wir kennen nur diesen einen Flur."],
				["Jo ist Minas bester Freund.", "far", "Vielleicht. Die Szene sagt es nicht."],
			],
			"Text, Deutung, Sprung: Du kannst sie jetzt auseinanderhalten.",
		),
		mark(
			"text",
			"Belege für „Sie fühlt sich draußen wohler“",
			"Welche zwei Stellen stützen das? Tippe sie an.",
			[
				["Der Flur war eng und dunkel.", "Das beschreibt drinnen. Gesucht ist, was sich draußen ändert."],
				["Mina blieb an der Tür stehen.", "Noch ist sie nicht draußen."],
				["Als Jo nach draußen ging, rief sie: „Warte, ich komme mit!“", "Hier will sie nicht allein bleiben."],
				["Dann griff sie nach seiner Hand.", "Das zeigt, wie es ihr im Flur geht."],
				["Draußen ließ sie wieder los", "Ja: Sie braucht den Halt nicht mehr.", true],
				["und lachte.", "Ja: Lachen zeigt, dass die Anspannung weg ist.", true],
			],
			"Zwei kleine Stellen im letzten Satz tragen die ganze Deutung.",
		),
		mixer(
			"Derselbe Griff im hellen Flur",
			"Jetzt ist der Flur hell und voller Kinder. Wie deutest du Minas Griff nun?",
			["r1", "r1 hand", "r1 q", "r1 q hand"],
			[
				[
					"Der Raum wirkt",
					[
						["fröhlich und lebendig.", "Hell und voller Lachen.", true],
						["eng und bedrohlich.", "Das war der alte Flur."],
					],
				],
				[
					"Mina greift nach Jos Hand,",
					[
						["wohl weil sie Angst hat.", "Im hellen Flur gibt es dafür keinen Hinweis mehr."],
						["wohl weil sie mit ihm spielen will.", "Das passt zu Licht und Lachen.", true],
					],
				],
				[
					"Als Beleg nenne ich",
					[
						["die lachenden Kinder und das helle Licht.", "Beides steht in der neuen Fassung.", true],
						["mein Gefühl.", "Ein Gefühl kann niemand im Text nachlesen."],
					],
				],
			],
			"Gleiche Handlung, anderer Raum, neue Deutung.",
		),
	],
	tips: [
		"Mina ruft und greift nach einer Hand. Was will sie wohl?",
		"Welcher Raum passt überhaupt zum Text?",
		"Achte auf das Wort „jedem“. Wie viele Räume kennst du aus der Szene?",
	],
	slips: [
		"Vom Stehlen gibt es keine Spur. Sie ruft: „Ich komme mit!“",
		"Am Ende lacht Mina sogar. Hass sieht anders aus.",
	],
	jobs: [
		"Deute Minas Verhalten mit einem Beleg.",
		"Schreibe die Szene für einen hellen Flur um.",
	],
	starts: ["Mina scheint …, denn …", "Der dunkle Flur …", "Vielleicht …"],
	own: choice(
		"proof",
		"Deutung: „Jo ist geduldig.“ Welche erfundene Stelle wäre ein guter Beleg?",
		"Jo blieb stehen und wartete, bis Mina ihre Schuhe gebunden hatte.",
		["Jo trug eine grüne Mütze.", "Jo war elf Jahre alt."],
		"Warten ist eine Handlung, die Geduld zeigt. Mütze und Alter sagen darüber nichts.",
		"Was tut jemand, der geduldig ist?",
	),
	bonus: [
		tap(
			"room",
			"Der Raum soll zeigen, dass Tarek sich willkommen fühlt.\nWelche zwei Angaben helfen?",
			[
				"Auf seinem Platz stand ein Schild mit seinem Namen.",
				"Die Stühle waren aus Holz.",
				"Es roch nach frischen Waffeln, und jemand winkte ihm.",
				"Der Raum hatte zwei Türen.",
			],
			[0, 2],
			"Ein Namensschild und ein Winken sagen: Wir haben auf dich gewartet. Holzstühle und zwei Türen gibt es überall.",
			"Woran würdest du merken, dass man sich auf dich freut?",
		),
		choice(
			"two",
			"„Oma schob ihren Teller weg und sah aus dem Fenster.“\nLea meint: „Oma ist traurig.“ Emil meint: „Oma ist einfach satt.“ Was gilt?",
			"Beides ist möglich. Man muss weiterlesen.",
			["Nur Lea hat recht, denn Oma ist alt.", "Nur Emil hat recht, denn der Teller war leer."],
			"Die Stelle passt zu beiden Deutungen. Dass Oma alt ist, beweist keine Trauer, und ob der Teller leer war, steht nicht da.",
			"Prüfe beide Gründe: Stehen sie wirklich im Satz?",
		),
	],
};

/* ---------- Wer erzählt und wer weiß was? ---------- */
const perspektive: StudioLesson = {
	id: "d6-perspektive",
	picture: twoSides,
	explore: {
		kind: "choose",
		options: [
			{ text: "Das Ich im Flur", say: "„Er lächelt. Aber warum?“ Das Ich sieht Jo, kennt seine Gedanken aber nicht.", at: [226, 280, 110, 80] },
			{ text: "Jo vor der Tür", say: "„Endlich Pause, mein Brot!“ Jo kennt den Grund. Verraten hat er ihn nicht.", at: [560, 280, 110, 80] },
		],
	},
	finalLook: "2",
	again: "Die Szene an der Tür noch einmal lesen",
	headline: "Zwei Köpfe, eine Tür",
	hook: "Eine Tür geht auf, zwei Kinder sehen sich. Tippe beide an und lies ihre Gedanken.",
	found:
		"Jede Figur kennt nur ihre eigenen Gedanken. Wer erzählt, bestimmt also, was du beim Lesen erfährst.",
	pieces: [
		{
			kind: "text",
			title: "Das Ich ist eine Figur",
			text: "Wer „ich“ sagt, gehört zur Geschichte. Die Person, die das Buch geschrieben hat, ist jemand anderes.",
			chips: [
				[c("subject", "„Ich drückte die Tür auf.“", "Ich-Figur")],
				[c("plain", "Name auf dem Umschlag", "Autorin oder Autor")],
			],
		},
		{
			kind: "text",
			title: "Was das Ich wissen kann",
			text: "Es sieht, hört und denkt. Fremde Gedanken kennt es nicht. Deshalb steht da: „wusste ich nicht“.",
			chips: [
				[c("fact", "Jo lächelte.", "gesehen"), c("fact", "„Endlich!“", "gehört")],
				[c("guess", "Suchte er mich?", "unbekannt")],
			],
		},
		{
			kind: "text",
			title: "Die Seite wechseln",
			text: "Erzählt Jo, darf er seine Gedanken verraten. Dafür weiß er nicht, was hinter der Tür passiert ist.",
			look: "2",
		},
	],
	rounds: [
		place(
			"boxes",
			"Wer kann das sicher erzählen?",
			"Lege jeden Satz zu der Figur, die das weiß.",
			[
				["me", "nur das Ich im Flur", "subject"],
				["jo", "nur Jo", "dative"],
				["both", "beide", "middle"],
			],
			[
				["Ob er mich suchte, wusste ich nicht.", "me", "Diese Unsicherheit hat das Ich."],
				["Ich legte meine Hand auf die Klinke im Flur.", "me", "Die Innenseite der Tür sieht Jo nicht."],
				["Ich dachte an mein Pausenbrot.", "jo", "Das ging Jo durch den Kopf."],
				["Ich stand draußen und wartete.", "jo", "Draußen stand nur einer von beiden."],
				["„Endlich!“ war laut und deutlich zu hören.", "both", "Jo sagt es, das Ich hört es."],
			],
			"Gleiche Tür, verschiedenes Wissen.",
		),
		mark(
			"notes",
			"Drei Wissensfehler",
			"Das Ich im Flur erzählt. Drei Sätze kann es unmöglich so sagen.",
			[
				["Jo stand draußen und lächelte.", "Das sieht das Ich."],
				["Jo dachte an sein Pausenbrot.", "Genau: In Jos Kopf kann das Ich nicht schauen.", true],
				["„Endlich!“, sagte er.", "Das hört das Ich."],
				["Jo hatte Angst, dass ich nicht komme.", "Genau: Jos Angst kann das Ich höchstens vermuten.", true],
				["Hinter der Turnhalle, wo ich nicht hinsah, kam Tom um die Ecke.", "Genau: Was es nicht sieht, kann es nicht erzählen.", true],
				["Vielleicht wartete er auf mich.", "„Vielleicht“ macht daraus eine erlaubte Vermutung."],
			],
			"Jetzt erzählt das Ich nur, was es wirklich wissen kann.",
		),
		mixer(
			"Jo erzählt",
			"Schreibe die Szene aus Jos Sicht.",
			["0", "0", "1", "2"],
			[
				[
					"",
					[
						["Ich wartete vor der Tür und hatte Hunger.", "Ort und Gefühl aus Jos Sicht.", true],
						["Ich drückte die Tür auf.", "Das war die andere Figur. Jo steht draußen."],
					],
				],
				[
					"",
					[
						["Ich hörte, was drinnen gedacht wurde.", "Gedanken kann man nicht hören."],
						["Da ging die Tür auf.", "Genau das erlebt Jo.", true],
					],
				],
				[
					"",
					[
						["„Endlich!“, sagte ich. Jetzt war Pause.", "Sein Satz und sein Grund.", true],
						["„Endlich!“, sagte er und meinte bestimmt mich.", "Jo erzählt, also muss da „ich“ stehen."],
					],
				],
			],
			"Neue Sicht, neues Wissen. Das Rätsel um „Endlich!“ ist gelöst.",
		),
	],
	tips: [
		"Welches kleine Wort zeigt, wer erzählt? Und was weiß diese Figur nicht?",
		"Lies den zweiten Satz der Szene noch einmal.",
		"In wessen Kopf darf Jo hineinschauen?",
	],
	slips: [
		"Ein Sachbericht kennt keine Gedanken. Und bewiesen ist hier nichts.",
		"Hier wird niemand angesprochen. Jemand erzählt von sich.",
	],
	jobs: [
		"Nenne eine Beobachtung und eine Wissenslücke des Ichs.",
		"Schreibe die Szene aus Jos Sicht.",
	],
	starts: ["Das Ich sieht …", "Es hört …", "Es weiß aber nicht, ob …"],
	own: choice(
		"author",
		"In einem Buch steht: „Ich bin ein Hund und heiße Bello.“ Wer erzählt?",
		"eine erfundene Figur, der Hund Bello",
		["die Person, die das Buch geschrieben hat", "der Hund der Autorin"],
		"Bello ist die Ich-Figur. Geschrieben hat das Buch natürlich ein Mensch. Ob er einen Hund hat, verrät der Satz nicht.",
		"Wer sagt hier „ich“? Und wer hat das Buch geschrieben?",
	),
	bonus: [
		choice(
			"close",
			"„Lina rannte. Ihr Herz klopfte. Warum schaute der Mann sie so an? Sie konnte es sich nicht erklären.“\nBei wem bleibt diese Sie-Erzählung?",
			"bei Lina, denn man kennt nur ihre Gedanken",
			["bei dem Mann, denn er schaut", "bei beiden, denn beide kommen in dem Text vor"],
			"Man erfährt Linas Herzklopfen und ihre Frage. Was der Mann denkt, bleibt offen. Auch eine Sie-Erzählung kann also bei einer Figur bleiben.",
			"Wessen Gefühle stehen im Text?",
		),
		write(
			"switch",
			"Mira erzählt: „Ben sah mich an und lachte.“\nJetzt erzählt Ben dieselbe Szene. Schreib seinen ganzen Satz. Beginne mit „Ich“.",
			["Ich sah Mira an und lachte.", "Ich sah Mira an und ich lachte.", "Ich schaute Mira an und lachte."],
			"Aus „Ben“ wird „ich“. Aus „mich“ wird „Mira“, denn sie hat vorher erzählt.",
			"Wer war „mich“, als Mira erzählt hat?",
		),
	],
};

export const LESEN: StudioLesson[] = [
	lesespuren,
	klang,
	lesetagebuch,
	sachtext,
	medienwahl,
	recherche,
	film,
	medienzeit,
	chat,
	sage,
	belege,
	perspektive,
];
