// Wortwerft, erste Hälfte: Sprachformen, Wortarten, Satzglieder und Sätze.
import {
	bottleShip,
	changingWords,
	duckPier,
	flyingTowel,
	freshPaint,
	frontLight,
	harbourHelp,
	stampMachine,
	threeGreetings,
	timeBoat,
	towedSentence,
	treeField,
	twinWords,
	verbCaptain,
} from "../scenes/wortwerft-a";
import type { StudioLesson } from "../types";
import { c, choice, mark, mixer, order, place, shunt, spot, talk, tap, tune, write } from "./make";

/* ---------- Sprachebenen ---------- */
const sprachebenen: StudioLesson = {
	id: "d6-sprachebenen",
	picture: threeGreetings,
	explore: {
		kind: "choose",
		options: [
			{ text: "Kim", at: [350, 224, 108, 56], say: "Kim und Sami kennen sich gut. Kurz und locker ist hier genau richtig." },
			{ text: "Frau Kaya", at: [530, 224, 108, 56], say: "Frau Kaya ist zu Besuch. Sami sagt „Sie“ und bittet höflich." },
			{ text: "Opa", at: [710, 224, 108, 56], say: "„Scherzl“ kennt Sami nicht, also fragt er nach. Opa meint das Endstück vom Brot." },
		],
	},
	finalLook: "3",
	again: "Sami noch einmal beim Reden zuhören",
	headline: "Ein Sami, dreimal anders",
	hook: "Sami schleppt eine Kiste und trifft drei Leute. Tippe sie an: Wie redet er mit ihnen?",
	found:
		"Sami hat jedes Mal anders gesprochen, und jedes Mal hat es gepasst. Es kommt darauf an, wer vor dir steht und wo.",
	pieces: [
		{
			kind: "text",
			title: "Drei Sprachformen",
			text: "Standardsprache verstehen Menschen aus allen Gegenden. Umgangssprache ist locker. Dialekt gehört zu einer Region und folgt eigenen Regeln.",
			chips: [
				[c("fact", "Guten Tag, könnten Sie uns helfen?", "Standardsprache")],
				[c("middle", "Servus, pack mal an!", "Umgangssprache")],
				[c("place", "Magst a Scherzl?", "Dialekt")],
			],
		},
		{
			kind: "text",
			title: "Wen hast du vor dir?",
			text: "In vertrauter Runde darfst du locker sein. Bei Unbekannten und feierlichen Anlässen wählst du Wörter, die alle verstehen.",
			chips: [
				[c("dative", "deine Freundin"), c("middle", "Kannst du mal kurz …?")],
				[c("dative", "die Besucherin"), c("fact", "Könnten Sie mir bitte …?")],
			],
		},
		{
			kind: "text",
			title: "Dialekt in Geschichten",
			text: "Spricht eine Figur Dialekt, spürst du, woher sie kommt oder wie nah sich zwei sind. Die Form wechselt oft von Ort zu Ort.",
			chips: [[c("place", "I geh hoam.", "bayerisch gefärbt"), c("fact", "Ich gehe heim.", "Standardsprache")]],
		},
	],
	rounds: [
		talk(
			"Besuch aus Hamburg",
			"Du bist Sami. Frau Kaya sieht dich zum ersten Mal. Antworte so, dass es zu ihr passt.",
			"kaya",
			"sami",
			[
				[
					"Guten Tag! Bin ich hier richtig bei der Ausstellung?",
					[
						["Jo, passt scho, hock di hi!", "So lädst du Opa ein. Frau Kaya kennst du noch nicht."],
						["Guten Tag! Ja, kommen Sie bitte herein.", "Gruß, „Sie“ und eine klare Auskunft.", true],
						["Ja. Tür zu!", "Das klingt wie ein Befehl."],
					],
				],
				[
					"Auf dem Zettel steht „Brotzeit um elf“. Was ist das?",
					[
						["Das weiß doch jeder!", "Wer fragt, möchte es wissen. Das beschämt nur."],
						["Na, Brotzeit halt!", "Dasselbe Wort noch einmal erklärt nichts."],
						["So heißt hier eine kleine Mahlzeit mit Brot.", "Du erklärst das Wort freundlich und klar.", true],
					],
				],
				[
					"Danke! Und wo finde ich deinen Großvater?",
					[
						["Er steht am Steg. Ich bringe Sie gern hin.", "Eine genaue Auskunft und ein Angebot.", true],
						["Keine Ahnung, such halt!", "Damit duzt du sie und hilfst ihr nicht."],
						["Irgendwo hinten, Digga.", "„Digga“ passt unter Freunden, nicht zu Frau Kaya."],
					],
				],
			],
			"Wie freundlich! Und „Brotzeit“ merke ich mir.",
			"Höflich, verständlich, hilfsbereit. Und ein Wort aus der Gegend hast du auch noch erklärt.",
		),
		place(
			"boxes",
			"Wo fällt dieser Satz?",
			"Sechs Sätze, drei Gelegenheiten. Ordne zu.",
			[
				["friend", "Nachricht an Kim", "middle"],
				["parents", "Rede vor allen Eltern", "fact"],
				["opa", "Bei Opa am Steg", "place"],
			],
			[
				["Hey, kommst du noch vorbei?", "friend", "Kurz und locker, wie unter Freunden."],
				["Hab deinen Stift, sorry!", "friend", "Halbe Sätze reichen, wenn man sich gut kennt."],
				["Wir freuen uns, dass Sie da sind.", "parents", "„Sie“ spricht viele Erwachsene höflich an."],
				["Bitte nehmen Sie Platz.", "parents", "Eine höfliche Bitte an Gäste."],
				["Mogst a Brezn?", "opa", "„Mogst“ ist die Dialektform von „magst du“."],
				["Do hock di her!", "opa", "Im Dialekt heißt das: Setz dich hierher."],
			],
			"Kein Satz ist besser als der andere. Jeder hat seinen Ort.",
		),
		mixer(
			"Post an die Bürgermeisterin",
			"Sami hat schon locker an Kim geschrieben. Jetzt geht dieselbe Bitte an Frau Berger im Rathaus.",
			null,
			[
				[
					"",
					[
						["Hi du,", "So beginnst du bei Kim."],
						["Sehr geehrte Frau Berger,", "Die förmliche Anrede für einen Brief ans Rathaus.", true],
						["Na, alles klar?", "Das ist ein Gruß für den Pausenhof."],
					],
				],
				[
					"für unser Hafenfest",
					[
						["fehlen uns zwei Tische", "Klar gesagt, was gebraucht wird.", true],
						["hängen wir voll in der Luft", "Ein lockeres Bild. Was fehlt denn genau?"],
						["bräuchten wir da mal so was", "Das kann niemand erfüllen, weil es niemand versteht."],
					],
					".",
				],
				[
					"",
					[
						["Rücken Sie die Dinger raus!", "Mit „Sie“ allein wird ein Befehl nicht höflich."],
						["Wäre halt cool, ne?", "Das ist weder eine Bitte noch förmlich."],
						["Könnten Sie uns welche leihen?", "Eine Frage lässt ihr die Wahl.", true],
					],
				],
			],
			"Die Bitte ist dieselbe geblieben. Nur der Ton hat sich umgezogen.",
		),
	],
	tips: [
		"Denk an Opas „Scherzl“: Hat er sich versprochen, oder sagt man das in seiner Gegend so?",
		"Was hat Sami bei Opa getan?",
		"Unter den Gästen sitzen Leute, die eure Gruppe nicht kennen.",
	],
	slips: [
		"Opas Satz folgt festen Regeln. Anders ist nicht dasselbe wie falsch.",
		"Bei Frau Kaya hat sie Sami gerade geholfen.",
	],
	jobs: [
		"Schreib einen lockeren Gruß mit Bitte und einen höflichen für eine Unbekannte.",
		"Antworte sachlich auf ein Vorurteil über Dialekt.",
	],
	starts: ["Servus, kannst du …?", "Guten Tag, könnten Sie mir bitte …?"],
	own: tap(
		"museum",
		"Ihr schreibt an das Schifffahrtsmuseum.\nWelche zwei Sätze passen in den Brief?",
		[
			"Schickt halt mal was rüber!",
			"Könnten Sie uns zwei Plakate schicken?",
			"Wäre mega nice von euch.",
			"Vielen Dank für Ihre Mühe.",
		],
		[1, 3],
		"„Könnten Sie“ und „für Ihre Mühe“ sprechen das Museum höflich an. „Halt mal“ und „mega nice“ klingen nach einer Nachricht an Freunde.",
		"Im Museum kennt dich niemand. Achte auf die Anrede.",
	),
	bonus: [
		choice(
			"grin",
			"„Auf dem Fest redeten alle vornehm. Nur Vroni rief: ‚Geh weida, kimm!‘ Toni grinste und lief ihr nach.“\nWas bewirkt Vronis Satz in der Geschichte?",
			"Er lässt spüren, dass die zwei sich vertraut sind.",
			[
				"Er macht die Szene für Leser in ganz Deutschland leichter verständlich.",
				"Er zeigt, dass Vroni besonders förmlich sein will.",
				"Er verrät, dass Vroni nichts gelernt hat.",
			],
			"Alle anderen reden vornehm, Vroni nicht, und Toni grinst. Der Dialekt zeigt Nähe. Über ihr Wissen sagt er nichts.",
			"Achte darauf, wie Toni auf den Satz reagiert.",
		),
		write(
			"plan",
			"„Gib mir mal den Plan!“\nSchreib die Bitte höflich an eine fremde Person. Beginne mit „Könnten Sie“ und verwende auch „bitte“.",
			[
				"Könnten Sie mir bitte den Plan geben?",
				"Könnten Sie mir den Plan bitte geben?",
				"Könnten Sie mir den Plan geben, bitte?",
				"Könnten Sie mir bitte mal den Plan geben?",
				"Könnten Sie mir bitte einmal den Plan geben?",
			],
			"„Könnten Sie mir bitte den Plan geben?“ Aus dem Befehl ist eine Frage geworden, darum steht am Ende ein Fragezeichen.",
			"Aus dem Befehl wird eine Frage. Welches Zeichen gehört ans Ende?",
		),
	],
};

/* ---------- Redensarten ---------- */
const redensarten: StudioLesson = {
	id: "d6-redensarten",
	picture: flyingTowel,
	explore: {
		kind: "choose",
		options: [
			{ text: "Im Boxring", say: "Hier fliegt das Handtuch wirklich. Es ist ein Zeichen: Der Kampf ist zu Ende." },
			{ text: "An der Werkbank", say: "Zum dritten Mal schief! Kim wirft das Handtuch, und nichts fliegt durch die Luft." },
			{ text: "Am Wäschekorb", say: "Wieder fliegt ein echtes Handtuch. Diesmal ist es einfach nur nass." },
		],
	},
	finalLook: "2",
	again: "Dem Handtuch noch einmal hinterherschauen",
	headline: "Fliegt da wirklich ein Handtuch?",
	hook: "Dreimal wirft jemand das Handtuch. Schau nach, was dabei jedes Mal geschieht.",
	found:
		"Zweimal flog ein echtes Handtuch. An der Werkbank ist nur das Bild aus dem Boxring übrig geblieben.",
	pieces: [
		{
			kind: "text",
			title: "Redensart: ein festes Bild",
			text: "Die Wörter bleiben fast immer gleich, gemeint ist etwas anderes. Erst der Satz drumherum verrät dir, ob es wörtlich ist.",
			chips: [
				[c("plain", "Mitten im Vortrag"), c("guess", "verlor Jo den Faden.", "nur ein Bild")],
				[c("plain", "Beim Nähen"), c("fact", "verlor Jo den Faden.", "wirklich")],
			],
		},
		{
			kind: "text",
			title: "Sprichwort: ein ganzer Satz",
			text: "Ein Sprichwort gibt eine Erfahrung weiter, oft übertrieben. Reden zu viele mit, geht leicht etwas schief. Das kann stimmen, muss es aber nicht.",
			chips: [
				[c("fact", "Viele Köche verderben den Brei.", "Sprichwort")],
				[c("guess", "den Faden verlieren", "Redensart, erst im Satz vollständig")],
			],
		},
		{
			kind: "text",
			title: "Woher kommt das Bild?",
			text: "Beim Boxen bedeutet das geworfene Handtuch: Wir geben auf. Diese Herkunft ist gesichert. Zu anderen Wendungen kursieren erfundene Geschichten, darum prüfst du die Quelle.",
			look: "1",
		},
	],
	rounds: [
		place(
			"rows",
			"Was ist gemeint?",
			"Leg zu jeder Redensart die Bedeutung.",
			[
				["nail", "den Nagel auf den Kopf treffen", "guess"],
				["ears", "die Ohren spitzen", "guess"],
				["hose", "auf dem Schlauch stehen", "guess"],
				["boat", "im selben Boot sitzen", "guess"],
			],
			[
				["genau das Richtige sagen", "nail", "Wer den Nagel trifft, haut nicht daneben."],
				["aufmerksam zuhören", "ears", "Eine Katze stellt die Ohren auf, wenn es raschelt."],
				["etwas gerade nicht verstehen", "hose", "Aus dem Schlauch kommt nichts mehr, im Kopf stockt es auch."],
				["in derselben Lage sein", "boat", "Sinkt das Boot, werden alle nass."],
			],
			"Vier Bilder entschlüsselt, und niemand musste einen Nagel einschlagen.",
		),
		mark(
			"text",
			"Samis Bordtagebuch",
			"Drei Sätze sind nicht wörtlich gemeint. Markiere sie.",
			[
				["Heute haben wir den Mast gestrichen.", "Farbe, Pinsel, Mast: Das ist wirklich geschehen."],
				["Beim Erklären stand ich auf dem Schlauch.", "Genau: Sami hat etwas nicht verstanden.", true],
				["Elif holte zwei Eimer aus dem Lager.", "Eimer kann man wirklich holen."],
				["Dann nahm sie mich auf den Arm: Die Farbe sei aus Schokolade.", "Genau: Sie hat ihn veralbert.", true],
				["Opa ließ sich denselben Bären aufbinden.", "Genau: Auch Opa ist darauf hereingefallen.", true],
				["Am Abend klebte Farbe an meinen Ohren.", "Das lässt sich mit Seife beweisen."],
			],
			"Schlauch, Arm, Bär: alles nur Bilder. Die Farbe an den Ohren war echt.",
		),
		mixer(
			"Welches Bild passt?",
			"Setz in jede Szene die Redensart, die dazugehört.",
			null,
			[
				[
					"Mitten im Gedicht wusste Nuri nicht weiter. Nuri hatte",
					[
						["die Nase vorn", "Das sagt man, wenn jemand führt."],
						["den Faden verloren", "Der Zusammenhang war plötzlich weg.", true],
						["ein dickes Fell", "Das hat, wer sich nicht ärgern lässt."],
					],
					".",
				],
				[
					"Morgen hat Elif Prüfung. Alle",
					[
						["drücken ihr die Daumen", "So wünscht man jemandem Glück.", true],
						["stehen auf dem Schlauch", "Dann hätten sie etwas nicht verstanden."],
						["spitzen die Ohren", "Zu hören gibt es noch nichts."],
					],
					".",
				],
				[
					"Leila sagt immer offen, was sie denkt. Sie",
					[
						["wirft das Handtuch", "Aufgegeben hat sie nichts."],
						["lässt sich einen Bären aufbinden", "Dann hätte sie eine Lüge geglaubt."],
						["nimmt kein Blatt vor den Mund", "Nichts verdeckt ihre Worte.", true],
					],
					".",
				],
			],
			"Faden, Daumen, Blatt: Jedes Bild sitzt.",
		),
	],
	tips: [
		"Was hat Kim nach dem dritten schiefen Modell getan?",
		"Was von beiden könntest du mit einem Netz wieder herausfischen?",
		"Ein Sprichwort warnt. Kann es auch in die Zukunft sehen?",
	],
	slips: [
		"Gewaschen wird höchstens am Wäschekorb. Das Bild meint etwas anderes.",
		"Umgekehrt: Kim hat nicht weitergemacht.",
	],
	jobs: [
		"Erkläre die Sätze A und B und sag, woher die Redensart kommt.",
		"Schreib zwei Szenen zum Sprichwort mit den Köchen und zieh einen vorsichtigen Schluss.",
	],
	starts: ["In A bedeutet …", "In B dagegen …", "Die Wendung stammt aus …"],
	own: choice(
		"snow",
		"Im August fragt Lio nach dem alten Streit. Opa winkt ab: „Das ist Schnee von gestern.“\nWas meint Opa?",
		"Das ist vorbei und spielt keine Rolle mehr.",
		["In der letzten Nacht hat es geschneit.", "Darüber muss man heute noch streiten."],
		"Im August liegt kein Schnee. Was geschmolzen ist, beschäftigt niemanden mehr.",
		"Schau auf den Monat und auf Opas Handbewegung.",
	),
	bonus: [
		choice(
			"pig",
			"Auf einer Internetseite steht: „‚Schwein haben‘ sagt man, weil ein König jedem Glückspilz ein Ferkel schenkte.“ Eine Quelle fehlt.\nWas notierst du?",
			"Herkunft ungeprüft, im Wörterbuch nachsehen",
			[
				"Herkunft falsch, denn Könige hatten keine Schweine",
				"Herkunft gesichert, denn die Geschichte ist ausführlich",
				"Herkunft unwichtig, also schreibe ich die Geschichte ab",
			],
			"Ohne Quelle weißt du weder, ob es stimmt, noch, ob es falsch ist. Ein Herkunftswörterbuch hilft weiter.",
			"Eine nette Geschichte ist noch kein Beleg. Ein fehlender Beleg ist aber auch kein Gegenbeweis.",
		),
		tap(
			"slow",
			"Welche zwei Sprichwörter raten dir, dir Zeit zu lassen?",
			[
				"Eile mit Weile.",
				"Wer zuerst kommt, mahlt zuerst.",
				"Gut Ding will Weile haben.",
				"Morgenstund hat Gold im Mund.",
				"Was du heute kannst besorgen, das verschiebe nicht auf morgen.",
			],
			[0, 2],
			"„Weile“ bedeutet Zeit. „Eile mit Weile“ und „Gut Ding will Weile haben“ bremsen dich. Die übrigen treiben dich an, früh oder schnell zu sein.",
			"Schlag „Weile“ nach. Und frag bei jedem Satz: Bremst er oder treibt er an?",
		),
	],
};

/* ---------- Wortarten ---------- */
const wortarten: StudioLesson = {
	id: "d6-wortarten",
	picture: changingWords,
	explore: {
		kind: "tune",
		controls: [
			{ id: "a", label: "Wer lacht?", stops: ["eine Leserin", "drei Leserinnen"] },
			{ id: "b", label: "Wann?", stops: ["jetzt", "früher"] },
		],
		start: [0, 0],
		read: ([a, b]) =>
			!a && !b
				? "So steht der Satz am Anfang da."
				: !b
					? "„Jungen“, „Leserinnen“, „lachen“: Drei Wörter haben sich umgezogen."
					: !a
						? "Nur „lachte“ hat sich verändert."
						: "Drei Wörter sehen anders aus. „Dort“ hängt immer noch fest an seinen Nägeln.",
		goal: ([a, b]) => a === 1 && b === 1,
	},
	finalLook: "a1 b1",
	again: "Die Wörter noch einmal umziehen lassen",
	headline: "Ein Wort ist festgenagelt",
	hook: "Aus einer Leserin sollen drei werden, und das Ganze ist lange her. Welche Wörter machen mit?",
	found:
		"„Dort“ ändert sich nie. „Die“ sieht hier nur zufällig gleich aus: Beim Läufer hieße es „der“, beim Buch „das“.",
	pieces: [
		{
			kind: "text",
			title: "Fünf, die sich umziehen",
			text: "Nomen, Artikel, Adjektive und Pronomen werden dekliniert, Verben werden konjugiert. Beides zusammen heißt Flexion: Diese Wortarten sind flektierbar.",
			chips: [
				[c("subject", "das alte Boot"), c("subject", "die alten Boote", "dekliniert")],
				[c("verb", "ich lache"), c("verb", "ihr lachtet", "konjugiert")],
			],
		},
		{
			kind: "text",
			title: "Vier, die starr bleiben",
			text: "Diese Wörter sehen in jedem Satz gleich aus. Du erkennst sie an dem, was sie leisten.",
			chips: [
				[c("place", "dort", "Adverb: nennt Umstände"), c("dative", "neben", "Präposition: bestimmt den Fall")],
				[c("middle", "und", "Konjunktion: verbindet"), c("end", "weil", "auch eine Konjunktion: leitet Nebensatz ein")],
			],
		},
		{
			kind: "text",
			title: "Wortart ist nicht Satzglied",
			text: "„Schnell“ ist immer ein Adjektiv, auch wenn es sagt, wie jemand läuft. Seine Aufgabe bekommt ein Wort erst im Satz.",
			chips: [
				[c("subject", "Der schnelle Läufer"), c("verb", "gewinnt.")],
				[c("subject", "Der Läufer"), c("verb", "startet"), c("middle", "schnell.", "auch ein Adjektiv")],
			],
		},
	],
	rounds: [
		place(
			"boxes",
			"Ein Satz wird sortiert",
			"„Dort lesen wir Sagen neben der Tür, weil es regnet.“ In welche Kiste gehören diese Wörter?",
			[
				["noun", "Nomen", "subject"],
				["verb", "Verben", "verb"],
				["pronoun", "Pronomen", "dative"],
				["fixed", "ändern sich nie", "plain"],
			],
			[
				["Sagen", "noun", "Eine Sage, viele Sagen: Hier sind Geschichten gemeint."],
				["Tür", "noun", "Eine Tür kannst du anfassen und in die Mehrzahl setzen."],
				["lesen", "verb", "Ich lese, wir lasen: Das Wort lässt sich konjugieren."],
				["regnet", "verb", "Es regnet, es regnete: Auch das ist ein Verb."],
				["wir", "pronoun", "„Wir“ steht für Personen, wird zu „uns“."],
				["dort", "fixed", "„Dort“ ist ein Adverb."],
				["neben", "fixed", "„Neben“ ist eine Präposition."],
				["weil", "fixed", "„Weil“ ist eine Konjunktion."],
			],
			"Fünf Wörter können sich umziehen, drei bleiben, wie sie sind.",
		),
		mark(
			"text",
			"Fünf Adjektive gesucht",
			"Lies den Satz und markiere alle Adjektive.",
			[
				["Der", "Ein Artikel."],
				["alte", "Genau: alt, älter, am ältesten.", true],
				["Kran", "Ein Nomen, großgeschrieben."],
				["quietscht", "Ein Verb: quietschen, quietschte."],
				["laut,", "Genau: Es sagt, wie er quietscht, und bleibt ein Adjektiv.", true],
				["aber", "Eine Konjunktion."],
				["der", "Wieder ein Artikel. Das Nomen „Kran“ ist weggelassen."],
				["neue", "Genau: Gemeint ist der neue Kran.", true],
				["hebt", "Ein Verb: heben, hob."],
				["leise", "Genau: leise, leiser, am leisesten.", true],
				["schwere", "Genau: Es beschreibt die Kisten.", true],
				["Kisten.", "Ein Nomen in der Mehrzahl."],
			],
			"Alt, laut, neu, leise, schwer: Alle fünf lassen sich steigern.",
		),
		place(
			"line",
			"Die passende Form",
			"Füll die Lücken. Zwei Karten bleiben übrig.",
			[
				["verb", "Gestern ", "verb"],
				["whom", " Juna ", "dative"],
				["what", " Bruder zwei ", "accusative"],
			],
			[
				["schenkte", "verb", "„Gestern“ verlangt eine Vergangenheit."],
				["ihrem", "whom", "Wem? Ihrem Bruder: Dativ."],
				["spannende", "what", "Die Form richtet sich nach „zwei Bücher“."],
				["schenkst", "", "Diese Form gehört zu „du“."],
				["spannendes", "", "Das passt nur zu einem einzigen Buch."],
			],
			"Verb, Pronomen, Adjektiv: Alle drei haben sich nach ihrem Satz gerichtet.",
			{ tail: " Bücher." },
		),
	],
	tips: [
		"Es klingt ein bisschen wie „flexibel“.",
		"Welche Frage beantwortet das Wort: wer, wessen oder wann?",
		"Einmal steht „sie“ davor, einmal „wir“.",
	],
	slips: [
		"Adverbien wie „dort“ hängen gerade fest an ihren Nägeln.",
		"Punkt und Fragezeichen sind überhaupt keine Wörter.",
	],
	jobs: [
		"Bestimme die Wortarten in einem Satz und erkläre eine Veränderung.",
		"Vergleiche „das schnelle Kind“ und „das Kind läuft schnell“.",
	],
	starts: ["„Die“ ist ein …", "„Schenkt“ wird zu …, weil …"],
	own: tap(
		"stiff",
		"„Nuri ruft laut, denn hinter dem Steg schwimmt eine Flasche.“\nWelche zwei Wörter sehen in jedem Satz gleich aus?",
		["ruft", "laut", "denn", "hinter", "Steg"],
		[2, 3],
		"„Denn“ ist eine Konjunktion, „hinter“ eine Präposition. Die übrigen kannst du verändern: rief, lauter, Stege.",
		"Versuch es mit Mehrzahl, Vergangenheit oder Steigerung.",
	),
	bonus: [
		choice(
			"while",
			"A: „Während der Pause liest Mila.“\nB: „Mila liest, während Ben malt.“\nWelche Wortart hat „während“?",
			"In A Präposition, in B Konjunktion",
			[
				"In A Konjunktion, in B Präposition",
				"In beiden Sätzen Adverb",
				"In beiden Sätzen Konjunktion",
			],
			"In A steht „während“ vor einer Wortgruppe und bestimmt ihren Fall: der Pause. In B leitet es einen Nebensatz ein, darum steht „malt“ am Ende.",
			"Was folgt auf „während“: eine Wortgruppe oder ein Satz mit eigenem Verb?",
		),
		write(
			"plural",
			"„Das alte Boot schaukelt dort.“\nSetz den ganzen Satz in die Mehrzahl.",
			["Die alten Boote schaukeln dort."],
			"„Die alten Boote schaukeln dort.“ Artikel, Adjektiv, Nomen und Verb richten sich nach der Zahl. Nur „dort“ bleibt.",
			"Vier Wörter ändern sich, eines bleibt stehen.",
		),
	],
};

/* ---------- Zeitformen ---------- */
const TENSES = ["Plusquamperfekt", "Präteritum", "Perfekt", "Präsens", "Futur I", "Futur II"];
const zeitformen: StudioLesson = {
	id: "d6-zeitformen",
	picture: timeBoat,
	explore: {
		kind: "slide",
		from: "früher",
		to: "später",
		label: "Boot auf dem Zeitfluss",
		stops: [
			"Das liegt noch vor etwas anderem, das auch schon vorbei ist.",
			"Vorbei. So erzählst du es in einem Buch.",
			"Auch vorbei. So erzählst du es am Telefon.",
			"Jetzt gerade.",
			"Das kommt erst noch.",
			"Da ist die Stelle: Später wird das Lesen schon fertig sein.",
		],
		goal: 5,
	},
	finalLook: "5",
	again: "Den Zeitfluss noch einmal befahren",
	headline: "Sechs Bojen im Zeitfluss",
	hook: "Fahr mit Leila den Zeitfluss hinunter. Halte dort, wo das Lesen in der Zukunft schon fertig ist.",
	found:
		"Sechs Bojen, sechs Zeitformen. Präteritum und Perfekt liegen gleich weit zurück: Das eine schreibst du eher, das andere sagst du.",
	pieces: [
		{
			kind: "text",
			title: "Wer braucht Hilfe?",
			text: "Präsens und Präteritum kommen mit einem Wort aus. Die anderen vier holen sich „haben“, „sein“ oder „werden“ dazu.",
			chips: [
				[c("verb", "er ist gerannt", "Perfekt"), c("verb", "er war gerannt", "Plusquamperfekt")],
				[c("verb", "er wird rennen", "Futur I"), c("verb", "er wird gerannt sein", "Futur II")],
			],
		},
		{
			kind: "text",
			title: "Was war davor?",
			text: "Du erzählst im Präteritum? Dann rückt alles noch Frühere ins Plusquamperfekt. „Nachdem“ ist ein gutes Signal.",
			leads: true,
			chips: [
				[c("start", "Nachdem der Regen aufgehört hatte,", "zuvor")],
				[c("middle", "liefen wir zum Steg.", "danach")],
			],
		},
		{
			kind: "text",
			title: "Morgen schon erledigt",
			text: "Mit dem Futur II stellst du dich in Gedanken an einen späteren Tag und schaust zurück.",
			chips: [
				[c("time", "Bis Freitag", "kommt noch"), c("verb", "werden wir das Boot gebaut haben.", "dann fertig")],
			],
		},
	],
	rounds: [
		tune(
			"Zur richtigen Boje",
			"Jeder Auftrag beschreibt, wann Leila liest. Steuere das Boot zu der Zeitform, die genau das ausdrückt.",
			[{ id: "t", label: "Boje", stops: TENSES, slider: true }],
			[3],
			([t]) => `${TENSES[t]}: ${["sie hatte gelesen", "sie las", "sie hat gelesen", "sie liest", "sie wird lesen", "sie wird gelesen haben"][t]}`,
			[
				["Der Bus kam gestern. Mit dem Buch war Leila da schon fertig.", ([t]) => t === 0, "Zwei Dinge sind vorbei. Das Lesen war noch früher dran als der Bus."],
				["Mit dem Lesen fängt Leila morgen um acht an.", ([t]) => t === 4, "Morgen fängt es erst an. Fertig ist da noch nichts."],
				["Das Buch liegt noch ungelesen da. Am Sonntag soll das Lesen schon hinter Leila liegen.", ([t]) => t === 5, "Sonntag kommt noch, aber dann ist alles gelesen."],
			],
			"Dreimal richtig angelegt, von ganz früher bis ganz später.",
			{ look: ([t]) => String(t), picture: timeBoat },
		),
		place(
			"rows",
			"Ein Verb, sechs Kostüme",
			"„Springen“ gibt es in allen sechs Zeitformen. Leg jede Form an ihren Platz.",
			[
				["pqp", "Plusquamperfekt", "start"],
				["prt", "Präteritum", "start"],
				["prf", "Perfekt", "start"],
				["prs", "Präsens", "middle"],
				["fu1", "Futur I", "end"],
				["fu2", "Futur II", "end"],
			],
			[
				["ich war gesprungen", "pqp", "„War“ und Partizip II."],
				["ich sprang", "prt", "Ein Wort genügt, und es ist vorbei."],
				["ich bin gesprungen", "prf", "„Bin“ und Partizip II."],
				["ich springe", "prs", "Das geschieht jetzt."],
				["ich werde springen", "fu1", "„Werde“ und Infinitiv."],
				["ich werde gesprungen sein", "fu2", "„Werde“, Partizip II und „sein“."],
			],
			"Bei „springen“ hilft „sein“, bei „lesen“ hilft „haben“. Der Bauplan ist derselbe.",
		),
		mixer(
			"Die Flasche im Schilf",
			"Wähle in jeder Zeile die Form, die zur Geschichte passt.",
			null,
			[
				[
					"Nachdem Leila die Flasche",
					[
						["öffnet", "Die Geschichte ist vergangen, nicht jetzt."],
						["öffnen wird", "Das läge in der Zukunft."],
						["geöffnet hatte", "Erst das Öffnen, dann der Zettel.", true],
					],
					", fiel ein Zettel heraus.",
				],
				[
					"Sie las ihn und",
					[
						["lachte", "Eins folgt aufs andere, beides im Präteritum.", true],
						["hatte gelacht", "Dann hätte sie schon vor dem Lesen gelacht."],
						["wird lachen", "Mitten in der Geschichte springst du in die Zukunft."],
					],
					"laut.",
				],
				[
					"„Bis heute Abend“, sagte sie,",
					[
						["wussten es alle", "Der Abend kommt aber erst noch."],
						["werden es alle gehört haben", "Der Abend kommt noch, dann ist es herum.", true],
						["hatten es alle gehört", "Damit schaust du weit zurück."],
					],
					".",
				],
			],
			"Davor, danach, bis später: Jede Form sitzt an ihrer Boje.",
		),
	],
	tips: [
		"„Er war gerannt“: Welcher Name stand über dieser Form?",
		"Such die Form mit „hatte“. Sie liegt weiter zurück.",
		"In einer der beiden Formen ist man schon da.",
	],
	slips: [
		"Das Futur I braucht „werden“, nicht „hatte“.",
		"Das Präsens kommt ganz ohne Hilfsverb aus.",
	],
	jobs: [
		"Bilde „sie liest“ in allen sechs Zeitformen und erkläre die Reihenfolge im Beispielsatz.",
		"Schreib zwei Sätze über eine Rückgabe und einen über etwas, das bis Freitag fertig ist.",
	],
	starts: ["Präsens: sie liest. Präteritum: …", "Zuerst …, danach …"],
	own: choice(
		"ship",
		"Als wir am Steg ankamen, war das Schiff schon weg.\nWelcher Satz sagt dasselbe?",
		"Das Schiff war vor unserer Ankunft abgefahren.",
		["Das Schiff fuhr nach unserer Ankunft ab.", "Das Schiff wird bald abgefahren sein."],
		"Die Abfahrt lag vor der Ankunft, und beides ist vorbei: Plusquamperfekt.",
		"Was geschah früher: Abfahrt oder Ankunft?",
	),
	bonus: [
		order(
			"door",
			"„Juna öffnete die Tür. Sie hatte zuvor geklopft, und davor hatte sie lange gelauscht. Bald darauf wachte Opa auf.“\nOrdne, was nacheinander geschah.",
			["Juna lauscht.", "Juna klopft.", "Juna öffnet die Tür.", "Opa wacht auf."],
			"Lauschen und Klopfen stehen im Plusquamperfekt und liegen vor dem Öffnen. „Davor“ setzt das Lauschen noch weiter zurück.",
			"Achte auf „zuvor“, „davor“ und „bald darauf“. Der Text erzählt nicht der Reihe nach.",
		),
		write(
			"letter",
			"„Bis Montag schreibt Sami den Brief.“\nSetz den Satz ins Futur II.",
			[
				"Bis Montag wird Sami den Brief geschrieben haben.",
				"Sami wird den Brief bis Montag geschrieben haben.",
				"Sami wird bis Montag den Brief geschrieben haben.",
			],
			"„Bis Montag wird Sami den Brief geschrieben haben.“ Du brauchst „wird“, das Partizip II und am Ende „haben“.",
			"Drei Bausteine: eine Form von „werden“, das Partizip II und ein Hilfsverb am Satzende.",
		),
	],
};

/* ---------- Aktiv und Passiv ---------- */
const aktivPassiv: StudioLesson = {
	id: "d6-aktiv-passiv",
	picture: freshPaint,
	explore: {
		kind: "choose",
		options: [
			{ text: "„Jonas streicht das Boot.“", say: "Das Licht fällt auf Jonas. Du siehst sofort, wer arbeitet." },
			{ text: "„Das Boot wird gestrichen.“", say: "Jetzt steht das Boot im Licht. Wer den Pinsel hält, verschwindet im Dunkeln." },
			{ text: "„Das Boot ist gestrichen.“", say: "Kein Pinsel mehr, alles trocken. Du siehst nur noch das Ergebnis." },
		],
	},
	finalLook: "2",
	again: "Den Scheinwerfer noch einmal schwenken",
	headline: "Licht auf das Boot!",
	hook: "Ein Scheinwerfer, drei Sätze. Probiere sie aus: Wen oder was rückt jeder ins Licht?",
	found:
		"Gearbeitet hat immer Jonas. Der Satz entscheidet, ob du ihn siehst, den Vorgang oder nur das Ergebnis.",
	pieces: [
		{
			kind: "text",
			title: "Das Objekt rückt nach vorn",
			text: "Aus dem Akkusativobjekt wird das Subjekt. Wer etwas tut, darfst du mit „von“ ergänzen oder weglassen.",
			chips: [
				[c("subject", "Jonas"), c("verb", "streicht"), c("accusative", "das Boot.", "Objekt")],
				[c("subject", "Das Boot", "Subjekt"), c("verb", "wird"), c("plain", "von Jonas"), c("verb", "gestrichen.")],
			],
		},
		{
			kind: "text",
			title: "werden + Partizip II",
			text: "Die Zeit steckt im Hilfsverb. Vorsicht: Steht nach „wird“ ein Infinitiv, ist es Futur I. Und mit „ist“ beschreibst du einen Zustand.",
			chips: [
				[c("verb", "wird gestrichen", "Passiv, Präsens"), c("verb", "wurde gestrichen", "Passiv, Präteritum")],
				[c("plain", "wird streichen", "Futur I"), c("plain", "ist gestrichen", "Zustand")],
			],
		},
		{
			kind: "text",
			title: "Was soll im Licht stehen?",
			text: "In einer Anleitung zählt der Schritt, also passt das Passiv. Willst du zeigen, wer etwas geleistet hat, nimmst du das Aktiv.",
			chips: [
				[c("middle", "Der Leim wird dünn aufgetragen.", "Anleitung")],
				[c("subject", "Elif rettete das Segel.", "Lob")],
			],
		},
	],
	rounds: [
		mark(
			"text",
			"Passiv im Werftbuch",
			"Drei Einträge stehen im Vorgangspassiv. Markiere sie.",
			[
				["Um neun wird das Tor geöffnet.", "Genau: „wird“ und Partizip II.", true],
				["Elif wird die Schrauben zählen.", "„Wird“ und Infinitiv: Das ist Futur I."],
				["Das Deck wurde gestern geschrubbt.", "Genau: „wurde“ und Partizip II.", true],
				["Der Mast ist repariert.", "Das Ergebnis ist fertig: ein Zustand."],
				["Die Seile werden von Sami geprüft.", "Genau: Hier steht sogar, wer es tut.", true],
				["Abends wird es still.", "„Wird“ steht hier allein. Ein Partizip fehlt."],
			],
			"Dreimal „werden“ mit Partizip II. Die anderen „wird“ haben dich nicht getäuscht.",
		),
		place(
			"rows",
			"Aktiv wird Passiv",
			"Such den Passivsatz in derselben Zeitform.",
			[
				["now", "Nuri angelt einen Schuh.", "subject"],
				["past", "Nuri angelte einen Schuh.", "subject"],
				["many", "Alle bestaunen die Schuhe.", "subject"],
				["then", "Alle bestaunten die Schuhe.", "subject"],
			],
			[
				["Ein Schuh wird geangelt.", "now", "„Angelt“ ist Präsens, darum „wird“."],
				["Ein Schuh wurde geangelt.", "past", "„Angelte“ ist Präteritum, darum „wurde“."],
				["Die Schuhe werden bestaunt.", "many", "Mehrere Schuhe im Präsens: „werden“."],
				["Die Schuhe wurden bestaunt.", "then", "Mehrere Schuhe im Präteritum: „wurden“."],
			],
			"Der Schuh ist jetzt Subjekt. Die Zeit hast du mitgenommen.",
		),
		mixer(
			"Wer gehört ins Licht?",
			"Welcher Satz passt zu dem, was du sagen willst?",
			null,
			[
				[
					"Der Pokal soll zeigen, wer gewonnen hat:",
					[
						["„Das Rennen wurde gewonnen.“", "Von wem? Das fehlt auf dem Pokal."],
						["„Lina gewann das Rennen.“", "Lina steht im Licht.", true],
						["„Es gab ein Rennen.“", "Den Namen sucht man vergeblich."],
					],
				],
				[
					"In der Bastelanleitung zählt nur der Schritt:",
					[
						["„Das Papier wird gefaltet.“", "Wer faltet, ist hier egal.", true],
						["„Frau Kaya faltete Papier.“", "Das erzählt von Frau Kaya, statt anzuleiten."],
						["„Das Papier wird falten.“", "Dann würde das Papier selbst falten."],
					],
				],
				[
					"Niemand weiß, wer es war:",
					[
						["„Jonas schlug das Fenster ein.“", "Das weiß niemand. So beschuldigst du Jonas."],
						["„Das Fenster schlug ein.“", "Das klingt nach einem Blitz."],
						["„Das Fenster wurde eingeschlagen.“", "Der Vorgang steht fest, die Person bleibt offen.", true],
					],
				],
			],
			"Pokal, Anleitung, Rätsel: Du hast das Licht jedes Mal richtig gedreht.",
		),
	],
	tips: [
		"Such eine Form von „werden“ und dazu ein Partizip wie „gestrichen“.",
		"Frag im neuen Satz: Wer oder was wird sortiert?",
		"Denk an die Bastelanleitung: Willst du wissen, wer faltet?",
	],
	slips: [
		"Nach „wird“ steht ein Infinitiv. Das ist Zukunft, und die Klasse handelt selbst.",
		"Hier handelt die Klasse, und vorbei ist es auch schon.",
	],
	jobs: [
		"Setz „Die Klasse öffnet den Raum“ ins Passiv, im Präsens und im Präteritum.",
		"Schreib je einen Passivsatz für eine Anleitung und einen Bericht und begründe deine Wahl.",
	],
	starts: ["Der Raum wird …", "Der Raum wurde …"],
	own: tap(
		"kettle",
		"In welchen zwei Sätzen erfährst du nicht, wer etwas getan hat?",
		["Mila füllt die Kanne.", "Die Kanne wurde gefüllt.", "Ben vergisst den Deckel.", "Der Deckel wird gesucht."],
		[1, 3],
		"„Wurde gefüllt“ und „wird gesucht“ sind Passiv. In den anderen Sätzen stehen Mila und Ben als Subjekt da.",
		"Such in jedem Satz nach einer Person.",
	),
	bonus: [
		write(
			"storm",
			"„Der Sturm zerriss das Segel.“\nSetz den Satz ins Passiv. Sag dabei auch, wer oder was es getan hat.",
			[
				"Das Segel wurde vom Sturm zerrissen.",
				"Das Segel wurde von dem Sturm zerrissen.",
				"Das Segel wurde durch den Sturm zerrissen.",
				"Vom Sturm wurde das Segel zerrissen.", "Von dem Sturm wurde das Segel zerrissen.", "Durch den Sturm wurde das Segel zerrissen.",
			],
			"„Das Segel wurde vom Sturm zerrissen.“ „Zerriss“ ist Präteritum, darum „wurde“. Mit „vom“ nennst du den Sturm.",
			"Das Segel rückt nach vorn, die Zeit bleibt dieselbe.",
		),
		choice(
			"vase",
			"In der Schulzeitung steht: „Beim Fest wurde eine Vase zerbrochen.“ Geschrieben hat das Tom. Zerbrochen hat sie auch Tom.\nWas leistet das Passiv hier?",
			"Es lässt weg, wer die Vase zerbrochen hat.",
			[
				"Es behauptet, die Vase sei von allein zersprungen.",
				"Es verlegt den Unfall in die Zukunft.",
				"Es entschuldigt sich bei allen Gästen.",
			],
			"Der Satz ist nicht gelogen, aber Tom fehlt darin. Wenn du Passiv liest, darfst du nachfragen: Wer war es eigentlich?",
			"Lies nur den Satz aus der Zeitung. Welche Frage bleibt offen?",
		),
	],
};

/* ---------- Objekte ---------- */
const objekte: StudioLesson = {
	id: "d6-objekte",
	picture: harbourHelp,
	explore: {
		kind: "finds",
		spots: [
			{ id: "what", x: 214, y: 218, r: 40, w: 92, label: "Ein Tau", ask: "Was reicht Elif?", answer: "das Tau" },
			{ id: "whom", x: 350, y: 204, r: 112, w: 58, label: "Der Kapitän", ask: "Wem reicht sie es?", answer: "dem Kapitän" },
			{ id: "ferry", x: 700, y: 216, r: 58, w: 92, label: "Eine Fähre", ask: "Worauf wartet Sami?", answer: "auf die Fähre" },
			{ id: "where", x: 560, y: 352, r: 42, w: 122, label: "Der Steg unter Sami", ask: "Wo sitzt er dabei?", answer: "am Steg" },
		],
	},
	finalLook: "what whom ferry where",
	again: "Den Hafen noch einmal absuchen",
	headline: "Was, wem und worauf?",
	hook: "Elif reicht etwas weiter, Sami wartet auf etwas. Such im Hafen die vier Antworten.",
	found:
		"Ohne die ersten drei Antworten wären die Sätze halb fertig. „Am Steg“ kannst du weglassen: Es sagt nur, wo Sami sitzt.",
	pieces: [
		{
			kind: "text",
			title: "Das Verb bestellt",
			text: "Jedes Verb hat Wünsche. „Reichen“ braucht etwas, das wandert, und jemanden, der es bekommt.",
			chips: [
				[c("subject", "Elif"), c("verb", "reicht")],
				[c("dative", "dem Kapitän", "wem? Dativobjekt"), c("accusative", "das Tau.", "was? Akkusativobjekt")],
			],
		},
		{
			kind: "text",
			title: "Selten und feierlich",
			text: "Nur wenige Verben wünschen sich ein Genitivobjekt, zum Beispiel „bedürfen“ und „gedenken“.",
			chips: [[c("subject", "Wir"), c("verb", "gedenken"), c("genitive", "der Seeleute.", "wessen? Genitivobjekt")]],
		},
		{
			kind: "text",
			title: "Fest am Verb",
			text: "„Warten auf“, „denken an“, „lachen über“: Gehört die Präposition fest zum Verb, ist es ein Präpositionalobjekt. Eine Ortsangabe kannst du frei austauschen.",
			chips: [
				[c("subject", "Sami"), c("verb", "wartet")],
				[c("place", "am Steg", "wo? Ortsangabe"), c("middle", "auf die Fähre.", "worauf? Präpositionalobjekt")],
			],
		},
	],
	rounds: [
		place(
			"boxes",
			"Welches Objekt steckt darin?",
			"In jedem Satz steht genau ein Objekt. Ordne nach der Frage.",
			[
				["acc", "wen oder was?", "accusative", "Akkusativobjekt"],
				["dat", "wem?", "dative", "Dativobjekt"],
				["gen", "wessen?", "genitive", "Genitivobjekt"],
				["prep", "woran? worüber?", "middle", "Präpositionalobjekt"],
			],
			[
				["Ben angelt einen Stiefel.", "acc", "Wen oder was angelt Ben?"],
				["Nuri sucht den Anker.", "acc", "Wen oder was sucht Nuri?"],
				["Leila hilft dem Koch.", "dat", "Wem hilft Leila?"],
				["Das Segel gehört Opa.", "dat", "Wem gehört das Segel?"],
				["Das Boot bedarf der Pflege.", "gen", "Wessen bedarf das Boot?"],
				["Mila denkt an Eis.", "prep", "Woran denkt Mila?"],
				["Jo lacht über den Witz.", "prep", "Worüber lacht Jo?"],
			],
			"Vier Fragen, vier Arten. Das Verb hat dir jedes Mal den Weg gezeigt.",
		),
		mixer(
			"Was wünscht sich das Verb?",
			"Wähle die Ergänzung im richtigen Fall.",
			null,
			[
				[
					"Sami hilft",
					[
						["den Kapitän", "„Helfen“ fragt „wem?“, nicht „wen?“."],
						["dem Kapitän", "Wem? Dem Kapitän.", true],
						["des Kapitäns", "Das wäre „wessen?“."],
					],
					".",
				],
				[
					"Das Segel bedarf",
					[
						["einer Naht", "Wessen? Einer Naht.", true],
						["eine Naht", "„Bedürfen“ verlangt den Genitiv."],
						["auf eine Naht", "Hier braucht das Verb keine Präposition."],
					],
					".",
				],
				[
					"Elif wartet",
					[
						["an günstigen Wind", "Man denkt an etwas, aber man wartet anders."],
						["günstigem Wind", "Ohne Präposition fehlt etwas."],
						["auf günstigen Wind", "„Warten auf“ gehört fest zusammen.", true],
					],
					".",
				],
			],
			"Dativ, Genitiv, Präposition: Drei Verben haben bekommen, was sie wollten.",
		),
		mark(
			"text",
			"Nur Ortsangaben",
			"Drei Wortgruppen sagen bloß, wo etwas geschieht. Markiere sie.",
			[
				["Jo steht", "Subjekt und Verb."],
				["am Fenster", "Genau: Wo steht Jo?", true],
				["und denkt", "Ein Verb, das sich ein Objekt wünscht."],
				["an die Ferien.", "„Denken an“ gehört zusammen: Präpositionalobjekt."],
				["Auf dem Dach", "Genau: Wo sitzt sie?", true],
				["wartet eine Möwe", "Verb und Subjekt."],
				["auf Krümel.", "„Warten auf“ gehört zusammen: Präpositionalobjekt."],
				["Im Hof", "Genau: Wo wird gelacht?", true],
				["lacht Lio", "Verb und Subjekt."],
				["über sie.", "„Lachen über“ gehört zusammen: Präpositionalobjekt."],
			],
			"Fenster, Dach, Hof: Orte kannst du tauschen. „An die Ferien“ hängt am Verb.",
		),
	],
	tips: [
		"Wer bekommt das Buch? Frag nach dieser Person.",
		"„Bedürfen“ gehört zu den seltenen, feierlichen Verben.",
		"Könntest du den Bahnhof gegen jeden anderen Ort tauschen?",
	],
	slips: [
		"Mit „wo“ suchst du einen Ort. Der Bruder ist aber eine Person.",
		"Mit „wann“ suchst du eine Zeit. Davon steht nichts im Satz.",
	],
	jobs: [
		"Bestimme die vier Objektarten in den Beispielsätzen und notiere die Fragen.",
		"Erkläre „auf den Bus“ und „am Bahnhof“ und bau einen neuen Wartesatz.",
	],
	starts: ["„Ein Buch“ ist ein …", "Ich frage: Wessen …?"],
	own: choice(
		"oma",
		"„Jonas denkt an Oma.“\nMit welcher Frage findest du das Objekt?",
		"An wen denkt Jonas?",
		["Wo denkt Jonas?", "Wem denkt Jonas?", "Warum denkt Jonas?"],
		"„Denken an“ gehört fest zusammen. Darum steckt das „an“ auch in der Frage.",
		"Welche Präposition gehört zu „denken“?",
	),
	bonus: [
		tap(
			"photo",
			"„Aylin schickt am Abend ihrer Tante ein Foto vom Hafen.“\nWelche zwei Teile sind Objekte?",
			["Aylin", "schickt", "am Abend", "ihrer Tante", "ein Foto vom Hafen"],
			[3, 4],
			"Wem? Ihrer Tante. Was? Ein Foto vom Hafen. „Vom Hafen“ gehört zum Foto, „am Abend“ nennt nur die Zeit.",
			"Frag vom Verb aus: Was braucht „schicken“ unbedingt?",
		),
		choice(
			"ship",
			"„Elif wartet auf dem Schiff auf das Schiff.“\nWas ist „auf dem Schiff“?",
			"Eine Ortsangabe: Dort steht Elif.",
			[
				"Ein Präpositionalobjekt: Das will Elif sehen.",
				"Ein Dativobjekt: Wem wartet Elif?",
				"Ein Akkusativobjekt: Was wartet Elif?",
			],
			"„Auf dem Schiff“ antwortet auf „wo?“. „Auf das Schiff“ antwortet auf „worauf?“ und ist das Objekt. Dieselbe Präposition, zwei Aufgaben.",
			"Vergleich „dem“ und „das“. Welche Gruppe antwortet auf „wo?“?",
		),
	],
};

/* ---------- Adverbiale ---------- */
const adverbiale: StudioLesson = {
	id: "d6-adverbiale",
	picture: bottleShip,
	explore: {
		kind: "words",
		slots: [["Am Morgen", "In der Nacht"], "trägt Amira", ["über den Steg", "unter Deck"], ["hastig", "vorsichtig"], "ein Schiff in der Flasche."],
		goal: "a1 b1 c1",
		say: "Dunkel, eng, und trotzdem steht der Mast gerade. Geschafft!",
		also: {
			"a0 b0 c0": "Sonne, Steg und Eile: Die Flasche kippt schon.",
			"a1 b0 c0": "Jetzt ist es Nacht. Aber Amira rennt noch über den Steg.",
			"a0 b1 c0": "Unter Deck ist es eng. Und Amira rennt!",
			"a0 b0 c1": "Das Schiff steht gerade. Zeit und Ort fehlen noch.",
			"a1 b1 c0": "Nacht und Deck stimmen. Nur die Eile ist gefährlich.",
			"a1 b0 c1": "Fast. Amira muss noch unter Deck.",
			"a0 b1 c1": "Fast. Draußen scheint noch die Sonne.",
		},
	},
	finalLook: "a1 b1 c1",
	again: "Amira noch einmal losschicken",
	headline: "Das Schiff in der Flasche",
	hook: "Amira soll nachts unter Deck gehen, ohne dass etwas zerbricht. Stell den Satz danach ein.",
	found:
		"Wann, wohin, wie: Drei Angaben haben die ganze Szene verändert. Amira und die Flasche sind dieselben geblieben.",
	pieces: [
		{
			kind: "text",
			title: "Vier Fragen, vier Arten",
			text: "Adverbiale nennen die Umstände einer Handlung. An der Frage erkennst du die Art.",
			chips: [
				[c("time", "in der Nacht", "wann? temporal"), c("place", "unter Deck", "wo, wohin? lokal")],
				[c("middle", "vorsichtig", "wie? modal"), c("guess", "wegen der Wellen", "warum? kausal")],
			],
		},
		{
			kind: "text",
			title: "Kurz oder lang",
			text: "Manchmal genügt ein Wort, manchmal sind es fünf. Die Aufgabe im Satz bleibt dieselbe.",
			chips: [
				[c("time", "Heute"), c("plain", "miaut die Katze.")],
				[c("time", "Kurz vor dem ersten Hahnenschrei"), c("plain", "miaut die Katze.")],
			],
		},
		{
			kind: "text",
			title: "Adverb oder Adverbiale?",
			text: "Adverb heißt eine Wortart, Adverbiale heißt die Aufgabe im Satz. „Vorsichtig“ ist ein Adjektiv und hier trotzdem ein Adverbiale.",
			chips: [
				[c("plain", "vorsichtig", "Wortart: Adjektiv")],
				[c("plain", "Sie geht"), c("middle", "vorsichtig.", "Aufgabe: Modaladverbiale")],
			],
		},
	],
	rounds: [
		shunt(
			"Amiras Satz wird umgebaut",
			"Stell den Satz um. Drei verschiedene Satzglieder sollen einmal vorne stehen.",
			[
				["amira", "subject", "Amira"],
				["carries", "verb", "trägt"],
				["when", "time", "am Abend", "Am Abend"],
				["how", "middle", "vorsichtig", "Vorsichtig"],
				["what", "accusative", "die Flasche", "Die Flasche"],
			],
			["amira", "carries", "when", "how", "what"],
			3,
			"Mal führt die Zeit den Zug an, mal die Art und Weise. Das Verb bleibt immer der zweite Wagen.",
		),
		place(
			"boxes",
			"Wann, wo, wie, warum?",
			"Stell die Frage und ordne die Angaben zu.",
			[
				["when", "Wann?", "time", "temporal"],
				["where", "Wo?", "place", "lokal"],
				["how", "Wie?", "middle", "modal"],
				["why", "Warum?", "guess", "kausal"],
			],
			[
				["nach dem Essen", "when", "Das kannst du auf der Uhr ablesen."],
				["seit drei Tagen", "when", "Das nennt eine Dauer."],
				["neben dem Anker", "where", "Dort könntest du hinzeigen."],
				["hinter der Tür", "where", "Das ist ein Ort."],
				["mit zitternden Händen", "how", "So wird etwas getan."],
				["ganz leise", "how", "Auf welche Weise? Ganz leise."],
				["aus Neugier", "why", "Die Neugier ist der Grund."],
				["wegen der Kälte", "why", "„Wegen“ kündigt einen Grund an."],
			],
			"Acht Angaben, vier Fragen, alles an seinem Platz.",
		),
		mark(
			"text",
			"Nachts im Laderaum",
			"Fünf Adverbiale erzählen dir, wann, wo, wie und warum. Markiere sie.",
			[
				["Kurz nach Mitternacht", "Genau: Wann geschah es?", true],
				["knarrte", "Das Prädikat."],
				["im Laderaum", "Genau: Wo knarrte es?", true],
				["eine Kiste.", "Wer oder was knarrte? Das Subjekt."],
				["Amira", "Wieder ein Subjekt."],
				["öffnete sie", "Prädikat und Objekt."],
				["mit einem Löffel.", "Genau: Wie, womit öffnete sie die Kiste?", true],
				["Wegen der Dunkelheit", "Genau: Warum sah sie so wenig?", true],
				["sah sie", "Prädikat und Subjekt."],
				["nur zwei Augen.", "Wen oder was sah sie? Ein Objekt."],
				["Ganz sanft", "Genau: Wie miaute sie?", true],
				["miaute Tinka.", "Prädikat und Subjekt. Tinka ist die Schiffskatze."],
			],
			"Nimm die fünf Adverbiale weg, und die Gruselgeschichte ist nur noch halb so gruselig.",
		),
	],
	tips: [
		"Welche Frage passt: wann, warum oder worauf?",
		"Was davon könntest du in einen Kalender eintragen?",
		"Denk an den Hahnenschrei: Wie viele Wörter waren das?",
	],
	slips: [
		"Auf „wann?“ gibt der Regen keine Antwort.",
		"Verschenkt wird in diesem Satz nichts. Frag nach dem Umstand.",
	],
	jobs: [
		"Schreib einen Satz mit allen vier Arten und frag nach jeder Angabe.",
		"Tausche zwei Angaben aus und erkläre, warum ihre Aufgabe gleich bleibt.",
	],
	starts: ["Am Montag arbeitet …", "Wann? …", "Warum? …"],
	own: choice(
		"gull",
		"„Aus Angst vor der Möwe isst Opa sein Eis im Auto.“\nWas sagt dir „aus Angst vor der Möwe“?",
		"warum Opa im Auto isst",
		["wo Opa sein Eis isst", "wie lange Opa isst"],
		"Die Angst ist der Grund, also ein Kausaladverbiale. Den Ort nennt „im Auto“.",
		"Ersetze die Wortgruppe einmal durch „deshalb“ und einmal durch „dort“.",
	),
	bonus: [
		tap(
			"tinka",
			"„Aus der Kiste kletterte am Morgen völlig lautlos die kleine Tinka.“\nWelche drei Teile sind Adverbiale?",
			["Aus der Kiste", "kletterte", "am Morgen", "völlig lautlos", "die kleine Tinka"],
			[0, 2, 3],
			"Woher? Aus der Kiste. Wann? Am Morgen. Wie? Völlig lautlos. „Die kleine Tinka“ ist das Subjekt, auch wenn es hinten steht.",
			"Such zuerst das Subjekt. Es steht nicht immer am Satzanfang.",
		),
		order(
			"fog",
			"Baue einen Satz in dieser Reihenfolge: Grund, Prädikat, Subjekt, Zeitpunkt, Dauer, Ort.",
			["Wegen des Nebels", "fuhr", "die Fähre", "gestern", "drei Stunden lang", "im Kreis."],
			"Warum? Wegen des Nebels. Wer fuhr? Die Fähre. Wann? Gestern. Wie lange? Drei Stunden lang. Wo? Im Kreis.",
			"„Gestern“ nennt den Zeitpunkt. Welche Angabe nennt eine Dauer?",
		),
	],
};

/* ---------- Satzverknüpfung ---------- */
const satzverknuepfung: StudioLesson = {
	id: "d6-satzverknuepfung",
	picture: towedSentence,
	explore: {
		kind: "choose",
		options: [
			{ text: "denn", say: "Zwei Schiffe, Bug an Heck. „Stürmt“ steht noch an seinem alten Platz." },
			{ text: "weil", say: "Der zweite Satz hängt im Schlepptau. „Stürmt“ ist ganz nach hinten gerutscht." },
			{ text: "aber", say: "Trotz Sturm legen sie ab. „Aber“ dreht die Erwartung um." },
		],
	},
	finalLook: "2",
	again: "Die Schiffe noch einmal verbinden",
	headline: "Ein Satz im Schlepptau",
	hook: "Zwei Sätze liegen lose im Hafen. Verbinde sie und behalte das gelbe Verb im Auge.",
	found:
		"„Denn“ und „weil“ nennen beide den Grund. Aber nur „weil“ schiebt das Verb ans Ende.",
	pieces: [
		{
			kind: "text",
			title: "Satzreihe",
			text: "Zwei Hauptsätze stehen gleichberechtigt nebeneinander. Konjunktionen wie „und“, „aber“ oder „denn“ verbinden sie. Das Verb bleibt an zweiter Stelle.",
			chips: [[c("start", "Es stürmt,", "Hauptsatz"), c("plain", "aber"), c("start", "wir fahren los.", "Hauptsatz")]],
		},
		{
			kind: "text",
			title: "Satzgefüge",
			text: "Ein Nebensatz hängt am Hauptsatz. Vorn steht eine unterordnende Konjunktion wie „weil“, „obwohl“ oder „dass“, ganz hinten das finite Verb.",
			chips: [[c("start", "Wir warten,", "Hauptsatz"), c("end", "weil es heute stürmt.", "Nebensatz")]],
		},
		{
			kind: "text",
			title: "Der Nebensatz zuerst",
			text: "Steht der Nebensatz vorn, besetzt er den ersten Platz. Darum folgt gleich nach dem Komma das Verb.",
			chips: [[c("end", "Weil es stürmt,", "Platz 1"), c("verb", "warten", "Platz 2"), c("subject", "wir.")]],
		},
	],
	rounds: [
		place(
			"boxes",
			"Nebeneinander oder geschleppt?",
			"Fährt jeder Satz allein, oder hängt einer am anderen?",
			[
				["row", "Satzreihe", "start"],
				["tow", "Satzgefüge", "end"],
			],
			[
				["Die Möwe schreit, denn sie hat Hunger.", "row", "Nach „denn“ steht „hat“ an zweiter Stelle."],
				["Opa schnarcht, und Tinka hört zu.", "row", "Beide Sätze könnten allein stehen."],
				["Ben taucht, aber er findet nichts.", "row", "„Aber“ verbindet zwei Hauptsätze."],
				["Lea lacht, weil Jo niest.", "tow", "„Weil Jo niest“ kann nicht allein fahren."],
				["Als die Glocke schlug, erschrak Nuri.", "tow", "„Als“ leitet einen Nebensatz ein."],
				["Ich weiß, dass du kommst.", "tow", "„Dass du kommst“ hängt am Hauptsatz."],
			],
			"Drei Reihen, drei Gefüge. Das Verb am Ende hat die Nebensätze verraten.",
		),
		mixer(
			"Das passende Seil",
			"Welches Bindewort passt zum Sinn und zur Stellung des Verbs?",
			null,
			[
				[
					"Wir ziehen Jacken an,",
					[
						["denn", "Nach „denn“ hieße es: der Wind ist kalt."],
						["aber", "Jacke und Kälte sind kein Gegensatz."],
						["weil", "Ein Grund, und „ist“ steht am Ende.", true],
					],
					"der Wind kalt ist.",
				],
				[
					"Die Suppe dampft,",
					[
						["aber", "Erwartet hättest du hungrige Leute.", true],
						["weil", "Nach „weil“ stünde „hat“ am Ende."],
						["dass", "„Dass“ leitet einen Nebensatz ein. Hier folgt ein Hauptsatz."],
					],
					"niemand hat Hunger.",
				],
				[
					"",
					[
						["Denn", "„Denn“ leitet keinen Nebensatz ein."],
						["Obwohl", "Ohne Licht hört man meist auf. Elif nicht!", true],
						["Weil", "Singt jemand, weil es dunkel ist? Eher trotzdem."],
					],
					"das Licht ausging, sang Elif weiter.",
				],
			],
			"Grund, Gegensatz, Trotzdem: Jedes Seil hält.",
		),
		mark(
			"text",
			"Drei Verben auf Abwegen",
			"In drei Sätzen steht ein Verb am falschen Platz. Markiere diese Sätze.",
			[
				["Weil der Motor streikt, wir rudern.", "Genau: Nach dem Komma muss „rudern“ kommen.", true],
				["Weil der Motor streikt, rudern wir.", "Der Nebensatz ist Platz 1, „rudern“ ist Platz 2."],
				["Lio lacht, denn er ist kitzlig.", "Nach „denn“ folgt ein Hauptsatz."],
				["Mila bleibt hier, weil sie ist müde.", "Genau: „Ist“ gehört ans Ende. Beim Reden hörst du das oft, im Text schreibst du es nicht.", true],
				["Als die Fähre kam, alle winkten.", "Genau: Nach dem Komma muss „winkten“ kommen.", true],
				["Ich hoffe, dass sie bald kommt.", "Das finite Verb steht am Ende des Nebensatzes."],
			],
			"Alle Ausreißer gefunden. Nach vorangestelltem Nebensatz kommt sofort das Verb.",
		),
	],
	tips: [
		"Such das kleine Wort, das einen Nebensatz einleitet.",
		"Welcher Nebensatz erklärt, warum? Und welcher nennt etwas, das nicht aufhält?",
		"Der Nebensatz hat den ersten Platz. Was kommt auf den zweiten?",
	],
	slips: [
		"„Aber“ verbindet zwei Hauptsätze. Jeder könnte allein fahren.",
		"Da steht ein Punkt. Verbunden ist hier noch nichts.",
	],
	jobs: [
		"Verbinde zwei Sätze mit „denn“ und mit „weil“ und benenne, was entsteht.",
		"Schreib zwei Texte: Einmal hält der Regen dich auf, einmal nicht.",
	],
	starts: ["Wir bleiben drinnen, denn …", "Wir bleiben drinnen, weil …", "Obwohl …"],
	own: choice(
		"motor",
		"„Der Motor brummt, … das Boot bewegt sich nicht.“\nWas passt in die Lücke?",
		"aber",
		["weil", "damit", "als"],
		"Ein brummender Motor lässt Fahrt erwarten. „Aber“ sagt dir: Es kommt anders. Bei den übrigen Wörtern müsste „bewegt“ ans Ende.",
		"Hättest du nach dem Brummen erwartet, dass das Boot liegen bleibt?",
	),
	bonus: [
		write(
			"cold",
			"„Das Wasser ist eiskalt. Mila springt hinein.“\nVerbinde die Sätze mit „obwohl“. Beginne mit dem Nebensatz.",
			["Obwohl das Wasser eiskalt ist, springt Mila hinein."],
			"„Obwohl das Wasser eiskalt ist, springt Mila hinein.“ Im Nebensatz rückt „ist“ ans Ende. Nach dem Komma folgt gleich „springt“.",
			"Zwei Verben, ein Komma: Wo treffen sie aufeinander?",
		),
		order(
			"turn",
			"Baue einen Satz. Er beginnt mit dem Zeitpunkt und endet mit dem Grund.",
			["Als der Nebel kam,", "drehten", "wir", "um,", "weil niemand etwas sah."],
			"„Als der Nebel kam“ ist Platz 1, darum folgt sofort „drehten“. „Um“ gehört zum Verb „umdrehen“ und schließt den Hauptsatz ab.",
			"Der Hauptsatz steckt in der Mitte. Sein Verb hat zwei Teile.",
		),
	],
};

/* ---------- Verbformen ---------- */
const verbformen: StudioLesson = {
	id: "d6-verbformen",
	picture: stampMachine,
	explore: {
		kind: "choose",
		options: [
			{ text: "lachen", say: "„Lachte“ passt. Hier genügt die Endung -te." },
			{ text: "singen", say: "„Singte“ sagen nur kleine Kinder. Richtig ist „sang“, ganz ohne -te." },
			{ text: "bringen", say: "Auch „bringte“ ist falsch. Es heißt „brachte“: -te ist da, aber der Vokal hat gewechselt." },
		],
	},
	finalLook: "3",
	again: "Die sechs Reihen mit Stammformen noch einmal lesen",
	headline: "Maschine scheitert an „singen“",
	hook: "Samis Maschine hängt an jedes Verb -te an. Gibt das immer ein richtiges Präteritum? Wirf drei Verben hinein.",
	found: "Eins von drei Verben kam heil heraus. Die anderen haben ihren eigenen Kopf, und den muss man kennen.",
	pieces: [
		{
			kind: "text",
			title: "Schwache Verben",
			text: "Schwache Verben bekommen im Präteritum -te und im Partizip II meist -t. Ihr Stamm bleibt, wie er ist.",
			chips: [[c("verb", "lachen", "Infinitiv"), c("verb", "lachte", "Präteritum"), c("verb", "gelacht", "Partizip II")]],
		},
		{
			kind: "text",
			title: "Starke und gemischte Verben",
			text: "Starke Verben wechseln oft den Vokal, und ihr Partizip II endet auf -en. Einige Verben mischen: neuer Vokal und trotzdem -te. Lerne alle drei Formen zusammen.",
			chips: [
				[c("subject", "singen – sang – gesungen", "stark")],
				[c("place", "bringen – brachte – gebracht", "gemischt")],
			],
		},
		{
			kind: "text",
			title: "Was vor dem Partizip passiert",
			text: "Das ge- steht nicht immer am Anfang, und manchmal fehlt es ganz. Im Perfekt kommt „haben“ oder „sein“ dazu.",
			chips: [
				[c("verb", "einkaufen – eingekauft", "ge- in der Mitte"), c("verb", "verkaufen – verkauft", "ohne ge-")],
				[c("fact", "Sie hat gesungen.", "haben"), c("fact", "Er ist geschwommen.", "sein")],
			],
		},
	],
	rounds: [
		place(
			"boxes",
			"Drei Kisten für Verben",
			"Schau dir jede Reihe an: Bleibt der Vokal? Und wie endet das Partizip II?",
			[
				["weak", "schwach", "verb"],
				["strong", "stark", "subject"],
				["mixed", "gemischt", "place"],
			],
			[
				["kochen – kochte – gekocht", "weak", "Der Vokal bleibt o, und am Ende steht -t."],
				["spielen – spielte – gespielt", "weak", "An „spiel“ ändert sich nichts."],
				["finden – fand – gefunden", "strong", "Drei verschiedene Vokale, und am Ende -en."],
				["helfen – half – geholfen", "strong", "Im Präteritum fehlt -te."],
				["rennen – rannte – gerannt", "mixed", "Neuer Vokal, aber die Endung -te ist da."],
				["kennen – kannte – gekannt", "mixed", "Vergleiche mit „bringen – brachte“."],
			],
			"Vokal und Endung verraten dir, zu welcher Gruppe ein Verb gehört.",
		),
		mixer(
			"Jonas erzählt vom Vormittag",
			"Er redet im Perfekt. Welche Form passt?",
			null,
			[
				[
					"Jonas",
					[
						["hat das Segel geflickt.", "Flicken ist schwach und braucht „haben“.", true],
						["ist das Segel geflickt.", "Wer etwas tut, das ein Objekt hat, braucht „haben“."],
						["hat das Segel geflicken.", "Das Partizip von „flicken“ endet auf -t."],
					],
				],
				[
					"Dabei",
					[
						["hat ihm die Nadel gebrecht.", "„Brechen“ ist ein starkes Verb."],
						["ist ihm die Nadel gebrochen.", "Brechen – brach – gebrochen. Sie ist jetzt kaputt.", true],
						["ist ihm die Nadel gebrecht.", "Das Hilfsverb stimmt. Das Partizip noch nicht."],
					],
				],
				[
					"Zum Glück",
					[
						["ist er eine zweite gefunden.", "„Finden“ hat ein Objekt. Welches Hilfsverb passt?"],
						["hat er eine zweite gefindet.", "Finden – fand – …? Das Partizip endet auf -en."],
						["hat er eine zweite gefunden.", "Finden – fand – gefunden: stark und mit „haben“.", true],
					],
				],
			],
			"Geflickt, gebrochen, gefunden: Jonas kann weiternähen.",
		),
		mark(
			"text",
			"Seltsames im Logbuch",
			"In drei Sätzen steckt eine Verbform, die es nicht gibt. Tippe die Sätze an.",
			[
				["Früh am Morgen fuhren wir los.", "„Fuhren“ stimmt: fahren – fuhr – gefahren."],
				["Ein Delfin schwimmte neben uns her.", "Genau: Es heißt „schwamm“.", true],
				["Opa Lorenz lachte laut.", "„Lachte“ stimmt. Das Verb ist schwach."],
				["„Schaut mal!“, rufte ich.", "Genau: Es heißt „rief“.", true],
				["Dann tauchte er wieder unter.", "„Tauchte“ stimmt: tauchen – tauchte – getaucht."],
				["Leider habe ich kein Foto gemachen.", "Genau: „Machen“ ist schwach, also „gemacht“.", true],
			],
			"Schwamm, rief, gemacht: Jetzt darf das Logbuch in die Zeitung.",
		),
	],
	tips: [
		"Sprich die drei Reihen laut. „Schreiben“ ist ein starkes Verb.",
		"„Fahren“ ist stark. Wie endet dann das Partizip II?",
		"Mach es wie bei „verkaufen“.",
	],
	slips: [
		"So ginge es bei einem schwachen Verb. „Schreiben“ wechselt aber den Vokal.",
		"„Schriebte“ mischt zwei Muster, und das Partizip gehört an die dritte Stelle.",
	],
	jobs: ["Bilde Sätze mit machen, schreiben und fahren.", "Korrigiere den Satz und erkläre, wie Stammformen helfen."],
	starts: ["Gestern machte …", "Sie hat …", "Er ist …"],
	own: write(
		"pull",
		"„Mit letzter Kraft … wir das Boot an Land.“\nSetze „ziehen“ im Präteritum ein.",
		["zogen"],
		"Ziehen – zog – gezogen: ein starkes Verb. Zu „wir“ gehört die Form „zogen“.",
		"Der Vokal wechselt, und aus dem h wird ein anderer Buchstabe.",
	),
	bonus: [
		choice(
			"hang",
			"„Hängen“ hat zwei Präteritumformen.\n„Lina … das Ruder an die Wand. Dort … es drei Jahre lang.“\nWas passt?",
			"hängte … hing",
			["hing … hängte", "hängte … hängte", "hing … hing"],
			"Wer etwas aufhängt, „hängte“ es auf: Das Verb hat ein Objekt und ist schwach. Was selbst an der Wand hängt, „hing“ dort: Dieses Verb ist stark.",
			"Im ersten Satz tut Lina etwas mit dem Ruder. Im zweiten tut niemand etwas.",
		),
		tap(
			"withoutge",
			"Bilde im Kopf das Partizip II.\nWelche drei Verben kommen ohne ge- aus?",
			["verlieren", "anfangen", "telefonieren", "einladen", "entdecken"],
			[0, 2, 4],
			"Verloren, telefoniert, entdeckt: Verben mit ver- und ent- und solche auf -ieren bekommen kein ge-. Bei „angefangen“ und „eingeladen“ steckt es in der Mitte.",
			"Sprich: Ich habe … Hörst du irgendwo ein ge?",
		),
	],
};

/* ---------- Präpositionen und Kasus ---------- */
const CASES = ["dem", "den"];
const praepositionen: StudioLesson = {
	id: "d6-praepositionen",
	picture: duckPier,
	explore: {
		kind: "tune",
		controls: [
			{ id: "a", label: "Präposition", stops: ["auf", "unter", "neben"] },
			{ id: "b", label: "Frage", stops: ["Wo ist sie?", "Wohin will sie?"] },
		],
		start: [0, 0],
		read: ([a, b]) =>
			`Die Ente ${["ist", "will"][b]} ${["auf", "unter", "neben"][a]} ${CASES[b]} Steg.`,
		goal: ([a, b]) => a === 1 && b === 1,
	},
	finalLook: "a1 b1",
	again: "Die Beispielsätze mit Präpositionen noch einmal lesen",
	headline: "Ente wechselt den Kasus",
	hook: "Schick die Ente unter den Steg. Achte dabei auf das kleine Wort vor „Steg“.",
	found: "Der Steg ist derselbe geblieben. Aber auf „Wo?“ antwortest du mit „dem“ und auf „Wohin?“ mit „den“.",
	pieces: [
		{
			kind: "text",
			title: "Präpositionen bestimmen den Kasus",
			text: "Viele Präpositionen verlangen immer denselben Kasus. Merk sie dir am besten zusammen mit einem Nomen.",
			chips: [
				[c("dative", "mit dem Kapitän", "Dativ"), c("accusative", "für den Kapitän", "Akkusativ")],
				[c("genitive", "wegen des Sturms", "Genitiv")],
			],
		},
		{
			kind: "text",
			title: "Wo oder wohin?",
			text: "An, auf, in, unter und andere können wechseln: Auf „Wo?“ folgt der Dativ, auf „Wohin?“ der Akkusativ. Bewegung allein genügt nicht. Es muss ein neues Ziel geben.",
			chips: [
				[c("dative", "Sie schwimmt im Hafen herum.", "Wo? Sie bleibt dort.")],
				[c("accusative", "Sie schwimmt in den Hafen.", "Wohin? Sie kommt erst.")],
			],
		},
		{
			kind: "text",
			title: "Feste Paare",
			text: "Manche Verben und Nomen haben eine feste Präposition. Hier hilft keine Frage nach dem Ort. Lerne das Paar mit seinem Kasus.",
			chips: [
				[c("accusative", "warten auf den Wind", "Akkusativ")],
				[c("dative", "teilnehmen an dem Rennen", "Dativ")],
				[c("dative", "Angst vor dem Sturm", "Dativ")],
			],
		},
	],
	rounds: [
		place(
			"boxes",
			"Welchen Kasus verlangt sie?",
			"Schau auf das Wort hinter der Präposition und ordne zu.",
			[
				["dat", "Dativ", "dative"],
				["acc", "Akkusativ", "accusative"],
				["gen", "Genitiv", "genitive"],
			],
			[
				["mit dem Ruder", "dat", "Mit wem oder was? „Dem“ zeigt dir den Kasus."],
				["bei dem Leuchtturm", "dat", "„Bei“ steht immer mit demselben Kasus wie „mit“."],
				["für den Koch", "acc", "Für wen? „Den“ zeigt dir den Kasus."],
				["ohne den Anker", "acc", "Ohne wen oder was? Vergleiche mit „für den“."],
				["wegen des Nebels", "gen", "„Des“ und das s am Nomen gehören zusammen."],
				["trotz des Regens", "gen", "„Trotz“ steht wie „wegen“ mit „des“."],
			],
			"Mit und bei, für und ohne, wegen und trotz: drei Paare, drei Kasus.",
		),
		mixer(
			"Lina räumt das Deck auf",
			"Achte darauf, ob nach einem Ziel oder nach einem Ort gefragt ist.",
			null,
			[
				[
					"Wohin kommt der Eimer? Lina stellt ihn",
					[
						["hinter dem Mast.", "So antwortest du auf „Wo?“. Gefragt ist das Ziel."],
						["hinter den Mast.", "Wohin? Der Eimer bekommt einen neuen Platz.", true],
						["hinter des Mastes.", "„Hinter“ steht nie mit dem Genitiv."],
					],
				],
				[
					"Wo steht er jetzt? Er steht",
					[
						["zwischen dem Seil und dem Netz.", "Wo? Er bewegt sich nicht mehr.", true],
						["zwischen das Seil und das Netz.", "Das passt zu „Wohin?“. Der Eimer ist aber schon da."],
						["zwischen dem Seil und das Netz.", "Beide Nomen brauchen denselben Kasus."],
					],
				],
				[
					"Fertig! Lina tanzt vor Freude",
					[
						["auf das Deck herum.", "Sie ist längst dort. Es gibt kein neues Ziel."],
						["auf den Deck herum.", "Es heißt „das Deck“. „Den“ passt hier gar nicht."],
						["auf dem Deck herum.", "Sie bewegt sich, bleibt aber auf dem Deck.", true],
					],
				],
			],
			"Hinter den Mast, zwischen dem Seil, auf dem Deck: Ziel oder Ort, das entscheidet.",
		),
		mark(
			"notes",
			"Falsch verbunden",
			"Auf drei Zetteln passt die Präposition nicht zum Verb. Welche sind es?",
			[
				["Ich warte seit einer Stunde an den Bus.", "Genau: Es heißt „warten auf“.", true],
				["Wir freuen uns auf das Hafenfest.", "„Sich freuen auf“ stimmt. Das Fest kommt noch."],
				["Opa Lorenz kümmert sich über das Boot.", "Genau: Es heißt „sich kümmern um“.", true],
				["Leila hat Lust auf ein Eis.", "„Lust auf“ stimmt."],
				["Jonas erinnert sich von den Sturm.", "Genau: Es heißt „sich erinnern an“.", true],
				["Kim träumt von einer Weltreise.", "„Träumen von“ stimmt."],
			],
			"Warten auf, sich kümmern um, sich erinnern an: Solche Paare lernst du als Ganzes.",
		),
	],
	tips: [
		"Wird das Buch gerade hingelegt, oder ist es schon da? Denk an die Ente.",
		"Sprich beide Fassungen laut. Welche hast du schon einmal gehört?",
		"Ist die Person am Ende in einem anderen Raum?",
	],
	slips: [
		"Das wäre die Antwort auf „Wohin?“. „Liegt“ fragt aber nach dem Ort.",
		"„Mit“ sagt nicht, wo etwas ist. Und danach stünde „dem“.",
	],
	jobs: ["Ergänze die Wortgruppen und erkläre Ort und Ziel.", "Schreib eine Szene mit Ort, Ziel und zwei festen Paaren."],
	starts: ["mit dem …", "wegen des …", "„Auf dem Tisch“ sagt …"],
	own: write(
		"hat",
		"„Vorsicht! Gleich setzt sich die Möwe auf … Hut!“\nWelcher bestimmte Artikel fehlt?",
		["den"],
		"Wohin setzt sie sich? Auf den Hut. Er ist ihr Ziel, also folgt der Akkusativ. Sitzt sie erst einmal, dann sitzt sie auf dem Hut.",
		"Die Möwe ist noch in der Luft. Fragst du „Wo?“ oder „Wohin?“?",
	),
	bonus: [
		choice(
			"twice",
			"„Leila wartet auf dem Steg auf den Kapitän.“\nWarum folgt auf „auf“ einmal „dem“ und einmal „den“?",
			"Das erste „auf“ nennt den Ort, das zweite gehört fest zu „warten“.",
			[
				"Beim zweiten „auf“ bewegt sich Leila auf den Kapitän zu.",
				"Nach dem zweiten „auf“ im Satz steht immer der Akkusativ.",
				"Einer der beiden Artikel ist falsch, denn „auf“ hat nur einen Kasus.",
			],
			"Wo wartet sie? Auf dem Steg: Dativ. Auf wen wartet sie? „Warten auf“ ist ein festes Paar mit Akkusativ. Leila bewegt sich dabei überhaupt nicht.",
			"Streiche einmal die eine und einmal die andere Wortgruppe. Was sagt der Satz dann noch?",
		),
		choice(
			"interest",
			"„Tom interessiert sich … Schiffe. Sein Interesse … Schiffen ist riesig.“\nWelche Präpositionen fehlen?",
			"für … an",
			["für … für", "an … für", "an … an"],
			"Es heißt „sich interessieren für“, aber „Interesse an“. Verb und Nomen gehören zur selben Familie und haben trotzdem verschiedene Präpositionen.",
			"Setz beides ein und lies laut. Verb und Nomen müssen nicht gleich funktionieren.",
		),
	],
};

/* ---------- Wortschatz ---------- */
const wortschatz: StudioLesson = {
	id: "d6-wortschatz",
	picture: treeField,
	explore: {
		kind: "choose",
		options: [
			{ text: "Spielplatz", say: "In diesem Wort steckt „spiel“. Es wächst am Baum." },
			{ text: "toben", say: "Toben ist auch eine Art zu spielen. Aber „spiel“ steckt nicht darin. Es wächst auf dem Feld." },
			{ text: "verspielt", say: "Vorn steht ver-, in der Mitte „spiel“. Also gehört es an den Baum." },
			{ text: "herumtollen", say: "Das bedeutet fast dasselbe wie toben. Auf dem Feld steht es richtig." },
		],
	},
	finalLook: "5",
	again: "Die Wörterlisten noch einmal lesen",
	headline: "Tom pflanzt Wörter",
	hook: "Manche Wörter wachsen am Baum, manche auf dem Feld. Warum? Pflanze alle vier.",
	found: "Am Baum haben alle denselben Stamm. Auf dem Feld sehen alle verschieden aus und bedeuten doch Ähnliches.",
	pieces: [
		{
			kind: "text",
			title: "Familie oder Feld",
			text: "Eine Wortfamilie hat einen gemeinsamen Wortstamm. Ein Wortfeld sammelt Wörter mit verwandter Bedeutung.",
			look: "5",
		},
		{
			kind: "text",
			title: "Ähnlich, gegensätzlich, doppelt",
			text: "Synonyme bedeuten Ähnliches, Antonyme das Gegenteil. Homonyme klingen oder schreiben sich gleich, meinen aber Verschiedenes. Was gemeint ist, verrät der Satz.",
			chips: [
				[c("subject", "anfangen, beginnen", "Synonyme"), c("time", "laut, leise", "Antonyme")],
				[c("place", "Schloss am Berg, Schloss am Rad", "Homonyme")],
			],
		},
		{
			kind: "text",
			title: "Das treffende Wort",
			text: "Das stärkste Wort ist nicht immer das beste. In einem Bericht schreibst du nur, was du weißt. In einer Geschichte darfst du die Stimme erfinden.",
			chips: [
				[c("fact", "Sie erklärte den Weg.", "Bericht")],
				[c("guess", "„Da lang“, zischte sie.", "Geschichte")],
			],
		},
	],
	rounds: [
		spot(
			"Welches Ding ist gemeint?",
			"Zwei Wörter, vier Dinge. Tippe im Bild auf das, was der Satz meint.",
			"0",
			[
				["castle", 200, 100, "die Burg auf dem Hügel", 88, 180],
				["lock", 600, 100, "das Vorhängeschloss", 88, 180],
				["cock", 200, 300, "der Hahn mit den Federn", 88, 180],
				["tap", 600, 300, "der Wasserhahn", 88, 180],
			],
			[
				["Das Schloss klemmt. Hat jemand Öl?", "lock", "Was kann klemmen und braucht Öl?"],
				["Der Hahn hat die ganze Nacht getropft.", "tap", "Ein Tier tropft nicht."],
				["Im Schloss wohnte früher ein Herzog.", "castle", "In diesem Schloss braucht man viele Zimmer."],
				["Der Hahn hat uns um fünf geweckt.", "cock", "Wer macht morgens so viel Lärm?"],
			],
			"„Klemmt“, „getropft“, „wohnte“, „geweckt“: Die Nachbarwörter verraten, was gemeint ist.",
			twinWords,
		),
		place(
			"boxes",
			"Zwei Körbe für „sehen“",
			"Teilt das Wort den Stamm mit „sehen“, oder bedeutet es nur Ähnliches?",
			[
				["family", "Wortfamilie", "subject"],
				["field", "Wortfeld", "time"],
			],
			[
				["übersehen", "family", "Streich das „über“. Was bleibt übrig?"],
				["Fernseher", "family", "In der Mitte steckt „seh“."],
				["sichtbar", "family", "Sehen und Sicht sind verwandt, auch wenn der Vokal wechselt."],
				["starren", "field", "Kein „seh“ und kein „sicht“ darin. Was bedeutet es?"],
				["spähen", "field", "Eine heimliche Art zu schauen."],
				["blinzeln", "field", "So schaut man in die Sonne. Und der Stamm?"],
			],
			"Übersehen gehört zur Familie, spähen zum Feld. Frag nach dem Stamm.",
		),
		mixer(
			"Welches Wort sitzt?",
			"Achte darauf, wer hier schreibt und was wirklich bekannt ist.",
			null,
			[
				[
					"Polizeibericht. Die Zeugin",
					[
						["jammerte: „Das Boot war leer.“", "Damit behauptest du, dass es ihr schlecht ging."],
						["sagte: „Das Boot war leer.“", "Sachlich und ohne Vermutung.", true],
						["plapperte: „Das Boot war leer.“", "Das klingt abwertend."],
					],
				],
				[
					"Krimi. Nika hielt die Luft an und",
					[
						["hauchte: „Da ist jemand.“", "Das passt zur Angst und zur Stille.", true],
						["brüllte: „Da ist jemand.“", "Dann wäre der Dieb gewarnt."],
						["verkündete: „Da ist jemand.“", "Verkünden klingt nach einer Bühne."],
					],
				],
				[
					"Wetterbericht. Am Abend fallen nur wenige feine Tropfen:",
					[
						["Es gießt.", "Dabei wird man in Sekunden nass."],
						["Es schüttet.", "Das ist noch mehr Regen."],
						["Es nieselt.", "Ein eigenes Wort für feinen Regen.", true],
					],
				],
			],
			"Sagte, hauchte, nieselt: Treffend ist, was zum Text und zur Sache passt.",
		),
	],
	tips: [
		"In welcher Reihe steckt überall derselbe Stamm? Ein a darf zu ä werden.",
		"Bedeuten die beiden Wörter Ähnliches oder das Gegenteil?",
		"Woher weißt du, wie sie gesprochen hat?",
	],
	slips: [
		"Diese drei bedeuten Verwandtes. Einen gemeinsamen Stamm haben sie nicht.",
		"Zwei Gegensätze und ein Wort fürs Ohr: Da fehlt der gemeinsame Stamm.",
	],
	jobs: ["Sammle ein Wortfeld und eine Wortfamilie und erkläre „Bank“.", "Schreib den Satz zweimal: für einen Bericht und für eine Szene."],
	starts: ["Wortfeld: …", "Wortfamilie: …", "Auf der Bank …"],
	own: write(
		"twin",
		"„Der Vogel hat eine … verloren.“ – „In meinem Kugelschreiber ist die … gebrochen.“\nWelches Wort passt in beide Sätze?",
		["Feder"],
		"Eine Feder wächst am Vogel, eine andere steckt im Kugelschreiber. Gleiches Wort, zwei Bedeutungen: ein Homonym.",
		"Sie ist leicht, und im Stift springt sie.",
	),
	bonus: [
		choice(
			"stem",
			"Nur drei dieser Wörter gehören zur Familie von „Land“.\nWelches gehört nicht dazu?",
			"Girlande",
			["Gelände", "Landung", "ländlich"],
			"In „Girlande“ kommen die Buchstaben l-a-n-d nur zufällig vor. Eine Girlande hat mit Land nichts zu tun. Bei „Gelände“ und „ländlich“ ist a zu ä geworden.",
			"Prüfe die Bedeutung. Gleiche Buchstaben reichen für eine Familie nicht.",
		),
		choice(
			"fresh",
			"Das Gegenteil von „frisch“ hängt davon ab, was frisch ist.\nWas ist das Gegenteil von „frische Luft“?",
			"stickige Luft",
			["altbackene Luft", "getragene Luft", "welke Luft"],
			"Frisches Brot wird altbacken, frische Wäsche wird getragen, frische Blumen werden welk. Bei Luft sagt man „stickig“. Ein Antonym muss zum Zusammenhang passen.",
			"Sprich jede Verbindung laut. Drei Adjektive passen eher zu Brot, Wäsche und Blumen.",
		),
	],
};

/* ---------- Vom Verb zum Satz ---------- */
const satzkern: StudioLesson = {
	id: "d6-satzkern",
	picture: verbCaptain,
	explore: {
		kind: "choose",
		options: [
			{ text: "gähnt", say: "Wer gähnt? Kim. Mehr braucht dieser Kapitän nicht. Leinen los!" },
			{ text: "fängt", say: "Wer? Kim. Was? Den Ball. Zwei müssen an Bord sein." },
			{ text: "stellt", say: "Wer? Was? Und wohin? Erst mit dreien legt das Boot ab." },
		],
	},
	finalLook: "3",
	again: "Die Mustersätze noch einmal lesen",
	headline: "Kapitän Verb zählt die Plätze",
	hook: "Das Verb ist der Kapitän. Es bestimmt, wer unbedingt mitfahren muss. Ruf drei Verben an Bord.",
	found: "Einer, zwei, drei: Jedes Verb braucht andere Begleiter. Fehlt einer, fragt jeder sofort nach.",
	pieces: [
		{
			kind: "text",
			title: "Was das Verb verlangt",
			text: "Manche Verben brauchen nur ein Subjekt. Andere verlangen dazu ein Objekt oder eine Angabe des Ortes.",
			chips: [
				[c("subject", "Kim"), c("verb", "gähnt.")],
				[c("subject", "Kim"), c("verb", "stellt"), c("accusative", "die Kiste"), c("place", "aufs Deck.")],
			],
		},
		{
			kind: "text",
			title: "Subjekt und Verb passen zusammen",
			text: "Steht das Subjekt in der Einzahl, steht auch das gebeugte Verb in der Einzahl. Wird das Subjekt zur Mehrzahl, ändert sich das Verb mit.",
			chips: [
				[c("subject", "Der Matrose"), c("verb", "singt.")],
				[c("subject", "Die Matrosen"), c("verb", "singen.")],
			],
		},
		{
			kind: "text",
			title: "Was wegbleiben darf",
			text: "Manche Angaben machen den Satz nur genauer. Streich sie: Klingt der Rest noch vollständig? Dann waren sie freiwillig an Bord.",
			chips: [
				[c("time", "gestern", "darf fehlen")],
				[c("place", "aufs Deck", "wird bei „stellt“ gebraucht")],
			],
		},
	],
	rounds: [
		place(
			"boxes",
			"Wer muss mit?",
			"Stell dir zu jedem Verb einen kurzen Satz vor. Welche Plätze müssen besetzt sein?",
			[
				["one", "nur: Wer?", "subject"],
				["two", "Wer? Was?", "accusative"],
				["three", "Wer? Wem? Was?", "dative"],
			],
			[
				["niesen", "one", "„Tom niest.“ Fehlt dir etwas?"],
				["blühen", "one", "„Die Rose blüht.“ Fehlt dir etwas?"],
				["reparieren", "two", "„Jonas repariert …“ Da willst du noch etwas wissen."],
				["verlieren", "two", "„Lina verliert …“ Was denn?"],
				["überreichen", "three", "„Opa überreicht …“ Wem? Und was?"],
				["schenken", "three", "Einer gibt, einer bekommt, und etwas wechselt den Besitzer."],
			],
			"Niesen kann man allein. Zum Schenken braucht es zwei Menschen und ein Ding.",
		),
		mark(
			"text",
			"Halbe Sätze im Hafen",
			"Drei Sätze brechen zu früh ab. Tippe sie an.",
			[
				["Die Flut kommt.", "Kommen braucht hier nur ein Subjekt."],
				["Jonas begegnet.", "Genau: Wem begegnet er?", true],
				["Alle Möwen schlafen.", "Schlafen kommt ohne Objekt aus."],
				["Opa Lorenz besitzt.", "Genau: Was besitzt er?", true],
				["Der Motor brummt.", "Hier fehlt nichts."],
				["Leila legt den Schlüssel.", "Genau: Wohin legt sie ihn?", true],
			],
			"Wem? Was? Wohin? Deine Nachfrage zeigt, was fehlt.",
		),
		mixer(
			"Der freche Fischdieb",
			"Achte darauf, ob einer oder mehrere etwas tun und ob alle Plätze besetzt sind.",
			null,
			[
				[
					"Die Möwen",
					[
						["klaut dem Koch einen Fisch.", "Es sind mehrere Möwen."],
						["klauen dem Koch einen Fisch.", "Mehrzahl passt zu Mehrzahl, und nichts fehlt.", true],
						["klauen dem Koch.", "Was klauen sie?"],
					],
				],
				[
					"Der Koch und Lina",
					[
						["rennen hinterher.", "Zwei Leute, also Mehrzahl.", true],
						["rennt hinterher.", "Lina rennt auch mit."],
						["rennst hinterher.", "Diese Form gehört zu „du“."],
					],
				],
				[
					"Eine der Möwen",
					[
						["legen den Fisch aufs Dach.", "Es ist nur eine von ihnen."],
						["legt den Fisch.", "Wohin legt sie ihn?"],
						["legt den Fisch aufs Dach.", "Eine Möwe, und alle drei Plätze sind besetzt.", true],
					],
				],
			],
			"Der Fisch ist weg, aber die Sätze sind vollständig.",
		),
	],
	tips: [
		"Zähl nach: „Legen“ fragt nach wer, was und wohin.",
		"Wie viele Kinder sind es? Danach richtet sich die Form.",
		"Streich es probeweise und lies den Rest laut.",
	],
	slips: [
		"Was denn? Und wohin? Hier sind noch zwei Plätze leer.",
		"Alle sind an Bord, nur der Kapitän fehlt: Wo ist das Verb?",
	],
	jobs: ["Baue vollständige Sätze mit schlafen, schenken und legen.", "Repariere den Satz auf zwei verschiedene Arten."],
	starts: ["Das Kind …", "Mina schenkt …", "Jo legt …"],
	own: tap(
		"free",
		"Welche zwei Angaben kannst du streichen?\nDer Satz muss danach noch vollständig sein.",
		["Jonas", "lehnt", "gleich nach dem Essen", "die Leiter", "trotz des Regens", "an den Mast."],
		[2, 4],
		"„Jonas lehnt die Leiter an den Mast.“ Das ist vollständig. Wann er es tut und bei welchem Wetter, ist zusätzlich gesagt. Ohne „an den Mast“ fragt jeder: Wohin?",
		"„Lehnen“ fragt nach wer, was und wohin.",
	),
	bonus: [
		choice(
			"halten",
			"Bei einem dieser Sätze fehlt etwas.\nBei welchem?",
			"Kim hält mit beiden Händen.",
			["Der Bus hält am Hafen.", "Das alte Seil hält noch.", "Lina hält die Lampe."],
			"„Halten“ hat mehrere Bedeutungen. Ein Bus hält an, ein Seil hält stand: Da genügt das Subjekt. Wer etwas in den Händen hält, braucht ein Objekt.",
			"Was bedeutet „hält“ jeweils? Frag dann nach den Plätzen.",
		),
		choice(
			"crate",
			"„Eine Kiste voller Äpfel … am Steg.“\nWas fehlt, und warum?",
			"„steht“, denn das Subjekt ist die eine Kiste.",
			[
				"„stehen“, denn es sind viele Äpfel.",
				"„steht“, denn es gibt nur einen Steg.",
				"„stehen“, denn direkt davor steht ein Plural.",
			],
			"Wer oder was steht am Steg? Eine Kiste voller Äpfel. Der Kern dieser Gruppe ist „Kiste“, also Einzahl. Die Äpfel beschreiben nur, was darin ist. Der Steg hat damit nichts zu tun.",
			"Streiche „voller Äpfel“ und lies noch einmal.",
		),
	],
};

/* ---------- Umstellen, weglassen, erweitern ---------- */
const umstellen: StudioLesson = {
	id: "d6-umstellen",
	picture: frontLight,
	explore: {
		kind: "choose",
		options: [
			{ text: "Opa Lorenz", say: "Jetzt geht es zuerst um ihn: Er ist es, der angelt." },
			{ text: "Jeden Morgen", say: "Nun fällt auf, wie oft das passiert. Jeden Morgen!" },
			{ text: "Einen alten Stiefel", say: "Keinen Fisch, einen Stiefel! So wird der Satz komisch." },
		],
	},
	finalLook: "3",
	again: "Minas vier Sätze noch einmal lesen",
	headline: "Stiefel drängelt sich nach vorn",
	hook: "Opa Lorenz angelt jeden Morgen einen alten Stiefel. Wer soll vorn im Satz stehen? Probiere alle drei aus.",
	found: "Dreimal dieselbe Nachricht, dreimal fällt etwas anderes auf. Nur „angelt“ blieb stets an zweiter Stelle.",
	pieces: [
		{
			kind: "text",
			title: "Ganze Gruppen wandern",
			text: "Was beim Umstellen zusammenbleibt, ist ein Satzglied. Im Aussagesatz steht genau eines davon vor dem gebeugten Verb.",
			chips: [
				[c("accusative", "Einen alten Stiefel"), c("verb", "angelt"), c("subject", "Opa Lorenz")],
				[c("time", "Jeden Morgen"), c("verb", "angelt"), c("subject", "Opa Lorenz")],
			],
		},
		{
			kind: "text",
			title: "Der Anfang knüpft an",
			text: "Am Satzanfang steht oft etwas, das schon bekannt ist. So hängen deine Sätze aneinander, und nicht jeder beginnt mit demselben Namen.",
			leads: true,
			chips: [
				[c("fact", "Am Steg liegt ein Boot.")],
				[c("start", "In dem Boot", "knüpft an"), c("fact", "schläft ein Kater.")],
			],
		},
		{
			kind: "text",
			title: "Kürzen und erweitern",
			text: "Mit „er“ oder „es“ wird ein Satz kürzer. Das klappt nur, wenn klar ist, wer gemeint ist. Mit einem Zusatz wird ein Nomen genauer.",
			chips: [
				[c("fact", "Er angelt ihn.", "kurz")],
				[c("fact", "einen löchrigen, grünen Stiefel", "genauer")],
			],
		},
	],
	rounds: [
		mark(
			"notes",
			"Schiffbruch beim Umstellen",
			"„Das Boot verlor im Sturm sein Segel.“ Dieser Satz wurde fünfmal umgebaut. Drei Fassungen sind zerbrochen. Welche?",
			[
				["Im verlor Sturm das Boot sein Segel.", "Genau: „Im Sturm“ wurde auseinandergerissen.", true],
				["Im Sturm verlor das Boot sein Segel.", "Heil geblieben: ein Satzglied, dann das Verb."],
				["Sein Segel das Boot verlor im Sturm.", "Genau: Vor dem Verb stehen zwei Satzglieder.", true],
				["Sein Segel verlor das Boot im Sturm.", "Heil geblieben: Das Segel fällt jetzt besonders auf."],
				["Das Boot im Sturm sein Segel verlor.", "Genau: Das Verb ist ans Ende gerutscht.", true],
			],
			"Gruppen nicht zerreißen, Verb an die zweite Stelle: Dann übersteht der Satz jeden Umbau.",
		),
		place(
			"rows",
			"Sätze an der Angel",
			"Welcher Satz knüpft woran an?",
			[
				["tower", "Dort steht ein alter Turm.", "place"],
				["bus", "Der Bus hatte eine Panne.", "guess"],
				["rain", "Um acht Uhr regnete es.", "time"],
				["chest", "Im Keller lag eine Truhe.", "subject"],
			],
			[
				["Auf seinem Dach nisten Störche.", "tower", "Ein Dach mit Nestern: Was wurde vorher genannt?"],
				["Deshalb kam Jonas zu spät.", "bus", "„Deshalb“ verlangt einen Grund."],
				["Kurz danach stand das Zelt unter Wasser.", "rain", "„Kurz danach“ verlangt einen Zeitpunkt."],
				["In ihr raschelte etwas.", "chest", "„Ihr“ steht für ein Wort mit „die“ oder „eine“."],
			],
			"Dach, Grund, Zeitpunkt, „ihr“: Jeder Anfang greift etwas auf.",
		),
		mixer(
			"Umgebaut, aber gleich gemeint?",
			"Welche Fassung sagt noch dasselbe wie das Original?",
			null,
			[
				[
					"„Opa Lorenz verkauft am Sonntag keine Fische.“",
					[
						["Opa Lorenz verkauft keine Fische.", "Ohne den Sonntag gilt das für jeden Tag."],
						["Am Sonntag verkauft Opa Lorenz keine Fische.", "Umgestellt, sonst nichts.", true],
						["Am Sonntag verkauft Opa Lorenz Fische.", "„Keine“ ist weg. Jetzt stimmt das Gegenteil."],
					],
				],
				[
					"„Nur Leila darf das Segel hissen.“",
					[
						["Leila darf nur das Segel hissen.", "Jetzt darf Leila sonst gar nichts."],
						["Leila darf das Segel hissen.", "Und die anderen? Das steht hier nicht mehr."],
						["Das Segel darf nur Leila hissen.", "„Nur“ gehört weiterhin zu Leila.", true],
					],
				],
				[
					"„Kim ruft Lina an. Lina ist krank.“",
					[
						["Lina ist krank. Lina ruft Kim an.", "Wer ruft hier wen an? Das wurde vertauscht."],
						["Kim ruft an und ist krank.", "Jetzt ist die falsche Person krank."],
						["Lina ist krank. Kim ruft sie an.", "Umgestellt, und „sie“ ist eindeutig.", true],
					],
				],
			],
			"Wer umbaut, liest nach: Steht da noch dasselbe?",
		),
	],
	tips: [
		"Such das Verb „bringt“. Steht es an zweiter Stelle, und ist jede Gruppe heil?",
		"Welche Wörter wandern nur gemeinsam?",
		"Stell dir vor, jemand hört nur diesen einen Satz. Was fragt er?",
	],
	slips: [
		"Hier sind „am Montag“ und „das Buch“ auseinandergerissen.",
		"Mina, der Tag und das Buch sind da. Aber was tut Mina?",
	],
	jobs: ["Stell den Satz zweimal um und erweitere „das Buch“.", "Überarbeite einen Text, in dem jeder Satz mit „Mina“ beginnt."],
	starts: ["Am Montag …", "Das Buch …", "Mina bringt das … Buch …"],
	own: write(
		"today",
		"„Die Fähre kommt heute später.“\nStell den Satz um. Beginne mit „Heute“.",
		["Heute kommt die Fähre später.", "Heute kommt die Fähre später"],
		"„Heute kommt die Fähre später.“ Das Verb „kommt“ bleibt an zweiter Stelle, und „die Fähre“ rückt dahinter.",
		"Was steht im Aussagesatz immer an der zweiten Stelle?",
	),
	bonus: [
		choice(
			"suitcase",
			"„Am Kai wartet die Frau mit dem gelben Koffer.“\nWelche Gruppe kannst du als Ganzes nach vorn stellen, ohne dass sich der Sinn ändert?",
			"die Frau mit dem gelben Koffer",
			["die Frau", "mit dem gelben Koffer", "dem gelben Koffer"],
			"„Die Frau mit dem gelben Koffer wartet am Kai.“ Der Koffer sagt, welche Frau gemeint ist. Er gehört zu ihr und wandert mit.",
			"Welche Frau ist gemeint? Alles, was sie beschreibt, muss mitkommen.",
		),
		order(
			"chain",
			"Jeder Satz greift etwas aus dem vorigen auf. Bring sie in die richtige Folge.",
			[
				"Hinter dem Hafen steht eine Werft.",
				"Dort baut Jonas an einem Segelboot.",
				"Es soll im Mai ins Wasser.",
				"Bis dahin fehlt nur noch der Mast.",
			],
			"„Dort“ meint die Werft, „es“ das Segelboot und „bis dahin“ den Mai.",
			"Worauf zeigen „dort“, „es“ und „bis dahin“?",
		),
	],
};

export const SPRACHE_A: StudioLesson[] = [
	redensarten,
	sprachebenen,
	wortarten,
	verbformen,
	zeitformen,
	aktivPassiv,
	praepositionen,
	wortschatz,
	satzkern,
	objekte,
	adverbiale,
	satzverknuepfung,
	umstellen,
];
