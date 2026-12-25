// Korrektorat, first half: Sprachgebrauch und Sprache untersuchen.
import {
	fourCases,
	gardenReader,
	puddle,
	signpost,
	threeDogs,
	timeTravel,
	twoBanks,
	twoBooks,
	twoDogs,
	wordClamp,
	wordMachine,
} from "../scenes/korrektorat";
import type { StudioLesson } from "../types";
import { c, choice, mark, mixer, place, shunt, tap } from "./make";

const sprachwahl: StudioLesson = {
	id: "d5-sprachwahl",
	scene: "picture",
	picture: signpost,
	explore: {
		kind: "choose",
		options: [
			{
				text: "Wie im Gespräch",
				say: "„Check-in da lang!“ Der Besucher kennt das Wort nicht und bleibt stehen.",
			},
			{
				text: "Wie auf einem Schild",
				say: "„Anmeldung am Eingang“: Das versteht er sofort. Los geht’s!",
			},
			{
				text: "Wie in einer Geschichte",
				say: "Ein schönes Bild im Kopf. Aber wo ist jetzt der Eingang?",
			},
		],
	},
	finalLook: "2",
	again: "Die zwei Fassungen noch einmal lesen",
	headline: "Neues Schild hilft allen Gästen",
	hook: "Ein Gast sucht den Eingang. Welche Worte helfen ihm? Probier alle drei Schilder.",
	found:
		"Kein Satz ist falsch. Aber jeder passt woandershin: ins Gespräch, aufs Schild oder in die Geschichte.",
	pieces: [
		{
			kind: "text",
			title: "Für wen sprichst du?",
			text: "Mit Freunden darfst du Dialekt oder Umgangssprache sprechen. Kennt dein Publikum diese Wörter nicht, hilft Standardsprache.",
			chips: [
				[c("genitive", "Servus, geht’s da lang?", "Gespräch")],
				[c("subject", "Guten Tag, ist dort der Eingang?", "Standard")],
			],
		},
		{
			kind: "text",
			title: "Gesprochen und geschrieben",
			text: "Beim Sprechen gibt es Pausen und Füllwörter wie „ähm“. Ein geschriebener Text braucht klare Sätze, denn niemand kann gleich nachfragen.",
			chips: [
				[c("genitive", "Ähm, der Check-in ist da drüben.", "gesprochen")],
				[c("subject", "Anmeldung am Eingang", "geschrieben")],
			],
		},
		{
			kind: "text",
			title: "Vergleiche malen Bilder",
			text: "„Das Papier flatterte wie ein Segel.“ So sieht man die Bewegung vor sich. Das passt gut in Erzählungen.",
			look: "3",
		},
		{
			kind: "text",
			title: "Wörter aus dem Englischen",
			text: "Viele Wörter kommen aus dem Englischen. „Team“ kennen fast alle, „Check-in“ nicht. Frag dich: Versteht mein Publikum das Wort?",
			chips: [
				[c("genitive", "Check-in", "englisch"), c("dative", "Anmeldung", "deutsch")],
				[c("genitive", "Team", "englisch"), c("dative", "Mannschaft", "deutsch")],
			],
		},
	],
	rounds: [
		place(
			"boxes",
			"Wo sagt man das?",
			"Sortiere die Sätze nach der Situation.",
			[
				["talk", "Gespräch", "genitive"],
				["sign", "Schild", "subject"],
				["tale", "Erzählung", "accusative"],
			],
			[
				["Ähm, geht’s da lang?", "talk", "„Ähm“ ist eine hörbare Denkpause."],
				["Hey, kommste mit?", "talk", "So reden Freunde miteinander."],
				["Eingang links", "sign", "Zwei Wörter, und alle wissen Bescheid."],
				["Bitte Ruhe!", "sign", "Kurz und klar für alle."],
				["Die Blätter wirbelten wie kleine Tänzer.", "tale", "Achte auf den Vergleich mit „wie“."],
			],
			"Du triffst für jede Situation den richtigen Ton.",
		),
		mixer(
			"Mach ein Schild daraus",
			"Alle Gäste sollen es verstehen, auch wenn sie kein Englisch können.",
			["1", "1", "2", "2"],
			[
				[
					"Oben:",
					[
						["Check-in", "Das versteht nur, wer das englische Wort kennt."],
						["Anmeldung", "Das deutsche Wort verstehen hier mehr Menschen.", true],
					],
				],
				[
					"Ort:",
					[
						["am Eingang zur Aula", "Ein genauer Ort. Da findet jeder hin.", true],
						["da drüben irgendwo", "Wo ist „da drüben“, wenn man allein vor dem Schild steht?"],
					],
				],
				[
					"Zeit:",
					[
						["ab 9 Uhr", "Kurz und genau.", true],
						["so gegen neun, ähm, halb zehn", "Füllwörter gehören ins Gespräch."],
					],
				],
			],
			"Dieses Schild kann an die Tür.",
		),
		place(
			"rows",
			"Sag es auf Deutsch",
			"Omas Freundin kann kein Englisch. Welches Wort hilft ihr?",
			[
				["event", "Das Event beginnt um drei.", "dative"],
				["ticket", "Die Tickets gibt es am Eingang.", "subject"],
				["snack", "Danach gibt es einen Snack.", "time"],
			],
			[
				["Veranstaltung", "event", "Etwas, das stattfindet, zum Beispiel ein Fest."],
				["Eintrittskarten", "ticket", "Die zeigst du am Eingang vor."],
				["kleine Mahlzeit", "snack", "Das isst du zwischendurch."],
			],
			"Jetzt können wirklich alle kommen.",
		),
	],
	tips: [
		"Wer kommt alles zum Schuleingang?",
		"Was muss man wissen, um hinzufinden?",
		"Schließ die Augen. Was siehst du bei diesem Satz?",
	],
	slips: [
		"Unhöflich ist das Wort nicht. Überleg, wer es nicht versteht.",
		"Nicht jedes deutsche Wort ist genauer. Es geht um die Menschen, die es lesen.",
	],
	jobs: [
		"Mach aus dem Gesprochenen eine klare schriftliche Anweisung.",
		"Derselbe Wind, zwei Texte: Nachricht und Erzählung.",
	],
	starts: ["Bitte …", "„Check-in“ bedeutet …"],
	practice: {
		1: [
			tap(
				"fillers",
				"„Also, ähm, die Bücher liegen, halt, im Regal.“ Welche Teile lässt du beim Schreiben weg?",
				["Also, ähm,", "die Bücher", "liegen,", "halt,", "im Regal."],
				[0, 3],
				"„Also, ähm“ und „halt“ sind Füllwörter. Übrig bleibt: „Die Bücher liegen im Regal.“",
				"Such die Wörter, die nur eine Pause füllen.",
			),
		],
		2: [
			choice(
				"head",
				"Du schreibst der Schulleitung wegen des Windes am Fenster. Welcher Satz passt?",
				"„Bei starkem Wind schlägt das Fenster in Raum 12 zu.“",
				["„Boah, das Fenster knallt voll!“", "„Der Wind heulte wie ein hungriger Wolf.“"],
				"Die Schulleitung braucht eine klare Mitteilung mit Ort und Problem.",
			),
			choice(
				"compare",
				"Welcher Vergleich macht den Wind in einer Erzählung am anschaulichsten?",
				"„Der Wind zerrte am Vorhang wie ein ungeduldiger Hund an der Leine.“",
				["„Der Wind war wie Wind.“", "„Der Wind war sehr stark.“"],
				"Man spürt das Ziehen und Zerren. Die anderen Sätze zeigen kein Bild.",
			),
			choice(
				"word",
				"„Unser Team sucht noch zwei Kinder!“ steht auf einem Plakat für die 5. Klassen. Muss „Team“ weg?",
				"Nein, das Wort kennen in der Klasse fast alle.",
				["Ja, englische Wörter sind immer falsch.", "Ja, auf einem Plakat versteht das niemand."],
				"Es kommt auf das Publikum an. „Team“ ist auch im Deutschen üblich und steht im Wörterbuch.",
			),
		],
	},
};

const wortarten: StudioLesson = {
	id: "d5-wortarten",
	scene: "picture",
	picture: twoDogs,
	explore: {
		kind: "finds",
		spots: [
			{
				id: "num",
				x: 92,
				y: 252,
				r: 52,
				label: "Das Schild mit der Zwei antippen",
				ask: "wie viele es sind",
				answer: "„Zwei“ ist ein Numerale, ein Zahlwort. Es nennt die Anzahl.",
			},
			{
				id: "noun",
				x: 496,
				y: 316,
				r: 54,
				label: "Einen Hund antippen",
				ask: "die Tiere",
				answer: "„Hunde“ ist ein Nomen. Der Artikel „die“ begleitet es.",
			},
			{
				id: "verb",
				x: 300,
				y: 322,
				r: 50,
				label: "Den rennenden Hund antippen",
				ask: "was sie tun",
				answer: "„Laufen“ ist ein Verb. Es sagt, was die Hunde tun.",
			},
			{
				id: "adj",
				x: 640,
				y: 316,
				r: 48,
				label: "Das Größenmaß neben den Hunden antippen",
				ask: "wie sie sind",
				answer: "„Kleinen“ ist ein Adjektiv. Es beschreibt die Hunde.",
			},
			{
				id: "adv",
				x: 716,
				y: 196,
				r: 50,
				label: "Die Sonne antippen",
				ask: "wann und wo",
				answer: "„Heute“ und „draußen“ sind Adverbien. Sie geben Zeit und Ort an.",
			},
		],
	},
	finalLook: "0 num noun verb adj adv",
	again: "Die Beispielsätze noch einmal lesen",
	headline: "Zwei kleine Hunde, sechs Wortarten",
	hook: "Tippe im Bild an, was du siehst. Dann leuchten oben die passenden Wörter auf.",
	found:
		"Jedes Wort hat im Satz eine Aufgabe: benennen, begleiten, zählen, beschreiben oder sagen, was geschieht.",
	pieces: [
		{
			kind: "text",
			title: "Nomen haben ein Genus",
			text: "Du liest das grammatische Geschlecht am Artikel der Einzahl ab. „Die Hunde“ ist Mehrzahl und nicht feminin. „Hund“ bleibt maskulin.",
			chips: [[c("subject", "der Hund", "maskulin"), c("genitive", "die Katze", "feminin"), c("dative", "das Tor", "Neutrum")], [c("subject", "die Hunde", "Plural"), c("subject", "der Hund", "maskulin")]],
		},
		{
			kind: "text",
			title: "Die Gruppe passt sich an",
			text: "Artikel, Adjektiv und Nomen beugst du nach Zahl (Numerus) und Fall (Kasus). Das heißt Deklination. Verben konjugierst du, Adjektive kannst du steigern: Komparation.",
			chips: [
				[c("subject", "der braune Hund", "Singular")],
				[c("subject", "die braunen Hunde", "Plural")],
				[c("verb", "ich laufe, er läuft", "Konjugation"), c("accusative", "klein, kleiner", "Komparation")],
			],
		},
		{
			kind: "text",
			title: "Numerale und Adverb",
			text: "Ein Numerale nennt eine Anzahl oder Reihenfolge. Ein Adverb gibt zum Beispiel Zeit oder Ort an und bleibt immer gleich.",
			chips: [
				[c("genitive", "zwei", "Anzahl"), c("genitive", "am ersten Tor", "Reihenfolge")],
				[c("time", "heute", "Wann?"), c("place", "draußen", "Wo?")],
			],
		},
		{
			kind: "text",
			title: "Pronomen vertreten",
			text: "Ein Pronomen kann eine ganze Wortgruppe vertreten. Dann musst du nichts wiederholen.",
			chips: [
				[c("subject", "Die zwei kleinen Hunde"), c("verb", "laufen.")],
				[c("subject", "Sie", "Pronomen"), c("verb", "laufen.")],
			],
		},
		{
			kind: "text",
			title: "Drei Wortarten, die verbinden",
			text: "Eine Präposition verlangt einen Fall. Die Konjunktion „und“ verbindet Gleiches. Die Subjunktion „weil“ leitet einen Nebensatz ein.",
			chips: [
				[c("place", "mit", "Präposition"), c("dative", "dem Hund", "Dativ")],
				[c("place", "für", "Präposition"), c("accusative", "den Hund", "Akkusativ")],
				[c("time", "und", "Konjunktion"), c("time", "weil", "Subjunktion")],
			],
		},
	],
	rounds: [
		place(
			"boxes",
			"Sortiere die Wörter",
			"In welche Schublade gehört jedes Wort?",
			[
				["num", "Numerale", "genitive"],
				["adj", "Adjektiv", "accusative"],
				["adv", "Adverb", "place"],
			],
			[
				["drei", "num", "Damit kannst du zählen."],
				["zweite", "num", "Es nennt einen Platz in der Reihenfolge."],
				["braun", "adj", "So kann ein Fell sein: ein braunes Fell."],
				["frech", "adj", "So kann eine Katze sein: eine freche Katze."],
				["dort", "adv", "Wo? Dort. Das Wort bleibt immer gleich."],
				["gestern", "adv", "Wann? Gestern. Das Wort bleibt immer gleich."],
			],
			"Alle Schubladen stimmen. Aufgeräumt!",
		),
		place(
			"boxes",
			"Welches Genus?",
			"Alle Wörter stehen in der Mehrzahl. Denk an die Einzahl!",
			[
				["m", "maskulin: der", "subject"],
				["f", "feminin: die", "genitive"],
				["n", "Neutrum: das", "dative"],
			],
			[
				["die Bälle", "m", "Einzahl: der Ball."],
				["die Näpfe", "m", "Einzahl: der Napf."],
				["die Leinen", "f", "Einzahl: die Leine."],
				["die Pfoten", "f", "Einzahl: die Pfote."],
				["die Tore", "n", "Einzahl: das Tor."],
				["die Körbe", "m", "Einzahl: der Korb."],
				["die Felle", "n", "Einzahl: das Fell."],
			],
			"Auf „die“ in der Mehrzahl fällst du nicht herein.",
		),
		mixer(
			"Aus eins mach zwei",
			"„Der kleine Hund läuft heute draußen.“ Setze den Satz in die Mehrzahl.",
			["0 noun", "0 noun adj", "0 noun adj verb", "0 noun adj verb adv"],
			[
				[
					"Die",
					[
						["kleine Hunde", "Fast! Nach „die“ bekommt das Adjektiv in der Mehrzahl eine andere Endung."],
						["kleinen Hunde", "Artikel, Adjektiv und Nomen passen zusammen.", true],
					],
				],
				[
					"Verb:",
					[
						["laufen", "Mehrere Hunde: Das Verb richtet sich nach dem Subjekt.", true],
						["läuft", "„Läuft“ passt zu einem Hund. Jetzt sind es mehrere."],
					],
				],
				[
					"Adverb:",
					[
						["heuten", "Ein Adverb bekommt keine Endung für die Mehrzahl."],
						["heute", "Das Adverb bleibt, wie es ist.", true],
					],
					"draußen.",
				],
			],
			"„Die kleinen Hunde laufen heute draußen.“ Vier Wörter ändern sich, die Adverbien nicht.",
		),
	],
	tips: [
		"Welche Aufgabe hat „zwei“: zählen oder Zeit und Ort nennen?",
		"Vergleiche Wort für Wort: der – die, braune – braunen …",
		"Setz das Wort in die Einzahl.",
	],
	slips: [
		"Ein Adverb wäre zum Beispiel „heute“. „Zwei“ nennt eine Anzahl.",
		"Der Artikel im Satz heißt „die“.",
	],
	jobs: [
		"Bestimme die Wortarten in „die zwei kleinen Hunde“.",
		"Mach „Der Hund läuft“ länger und bestimme die neuen Wörter.",
	],
	starts: ["„die“ ist …", "„zwei“ ist …", "Das Nomen steht im …"],
	practice: {
		1: [
			tap(
				"nouns",
				"Tippe die beiden Nomen an.",
				["Der", "Hund", "holt", "schnell", "den", "nassen", "Ball."],
				[1, 6],
				"„Hund“ und „Ball“ haben einen Artikel: „der Hund“, „der Ball“.",
				"Vor welche Wörter passt „der“, „die“ oder „das“?",
			),
		],
		2: [
			choice(
				"sort",
				"„Drei freche Katzen warten draußen.“ Welche Reihenfolge stimmt?",
				"Numerale, Adjektiv, Nomen, Verb, Adverb",
				["Artikel, Adjektiv, Nomen, Verb, Adjektiv", "Numerale, Adverb, Nomen, Verb, Adjektiv"],
				"„Drei“ zählt, „freche“ beschreibt, „Katzen“ benennt. „Warten“ sagt, was sie tun, „draußen“ nennt den Ort.",
			),
			choice(
				"idea",
				"Warum ist „Mut“ ein Nomen, obwohl man Mut nicht anfassen kann?",
				"Es benennt einen Gedanken oder ein Gefühl: „der Mut“.",
				["Es beschreibt, wie jemand ist.", "Es sagt, was jemand tut."],
				"Auch Gedanken und Gefühle bekommen Namen. Das Adjektiv dazu heißt „mutig“.",
			),
			tap(
				"fixed",
				"„Der Hund bellt dort. Die Hunde bellen dort.“ Welches Wort bleibt gleich?",
				["Der", "Hund", "bellt", "dort."],
				[3],
				"„Dort“ ist ein Adverb. Artikel, Nomen und Verb ändern sich in der Mehrzahl.",
			),
			tap(
				"linking",
				"Tippe die Präposition und die Subjunktion an.",
				["Die", "Katze", "schläft", "auf", "dem", "Sofa,", "weil", "es", "regnet."],
				[3, 6],
				"„Auf“ steht vor „dem Sofa“ und verlangt hier den Dativ. „Weil“ leitet den Nebensatz ein.",
			),
		],
	},
};

const faelle: StudioLesson = {
	id: "d5-faelle",
	scene: "picture",
	picture: fourCases,
	explore: {
		kind: "choose",
		options: [
			{ text: "Wer gibt den Napf?", say: "Die Trainerin. Das ist der Nominativ." },
			{ text: "Wem gibt sie ihn?", say: "Der Katze. Das ist der Dativ." },
			{ text: "Wen oder was gibt sie?", say: "Den Napf. Das ist der Akkusativ." },
			{ text: "Wessen Napf ist das?", say: "Des Hundes! Das ist der Genitiv. Kein Wunder, dass er so schaut." },
		],
	},
	finalLook: "4",
	again: "Die Sätze zum Untersuchen noch einmal lesen",
	headline: "Napf-Fall gelöst: Vier Fragen reichen",
	hook: "Moment, wessen Napf ist das? Stell dem Bild alle vier Fragen.",
	found: "Ein Satz, vier Fragen, vier Fälle. Auf jede Frage antwortet eine andere Wortgruppe.",
	pieces: [
		{
			kind: "text",
			title: "Vier Fragen, vier Fälle",
			text: "Der Fall heißt auch Kasus. Er zeigt, welche Rolle eine Nomengruppe im Satz spielt.",
			chips: [
				[c("subject", "Nominativ", "Wer oder was?"), c("genitive", "Genitiv", "Wessen?")],
				[c("dative", "Dativ", "Wem?"), c("accusative", "Akkusativ", "Wen oder was?")],
			],
		},
		{
			kind: "text",
			title: "Frag im ganzen Satz",
			text: "Nimm das Verb mit in die Frage: „Wem gibt die Trainerin den Napf?“ Dann passt genau eine Antwort.",
			look: "2",
		},
		{
			kind: "text",
			title: "Der Hunde-Trick",
			text: "„Der Katze“ sieht nicht nach Dativ aus? Setz den Hund ein. Bei ihm hat jeder Fall einen eigenen Artikel.",
			chips: [
				[c("subject", "der Hund"), c("genitive", "des Hundes")],
				[c("dative", "dem Hund"), c("accusative", "den Hund")],
			],
		},
		{
			kind: "text",
			title: "So geht die Ersatzprobe",
			text: "Tausche nur eine Gruppe aus und hör genau hin: Es heißt „dem Hund“. Also steht auch „der Katze“ im Dativ.",
			chips: [
				[c("plain", "Sie gibt"), c("dative", "der Katze"), c("plain", "den Napf.")],
				[c("plain", "Sie gibt"), c("dative", "dem Hund"), c("plain", "den Napf.")],
			],
		},
	],
	rounds: [
		place(
			"boxes",
			"Hunde-Trick",
			"In welchem Fall steht der Hund?",
			[
				["nom", "Nominativ", "subject"],
				["gen", "Genitiv", "genitive"],
				["dat", "Dativ", "dative"],
				["acc", "Akkusativ", "accusative"],
			],
			[
				["Der Hund schläft.", "nom", "Wer schläft?"],
				["Das Halsband des Hundes ist rot.", "gen", "Wessen Halsband ist rot?"],
				["Ich helfe dem Hund.", "dat", "Wem helfe ich?"],
				["Ich suche den Hund.", "acc", "Wen suche ich?"],
			],
			"Vier Sätze, vier Fälle. Der Artikel hat dir alles verraten.",
		),
		place(
			"rows",
			"Welche Frage passt?",
			"„Das Kind zeigt der Oma das Foto der Katze.“ Ordne zu.",
			[
				["nom", "Wer zeigt etwas?", "subject", "Nominativ"],
				["dat", "Wem zeigt es etwas?", "dative", "Dativ"],
				["acc", "Was zeigt es?", "accusative", "Akkusativ"],
				["gen", "Wessen Foto ist es?", "genitive", "Genitiv"],
			],
			[
				["das Kind", "nom", "Wer hält das Foto hin?"],
				["der Oma", "dat", "Ersetze: dem Opa."],
				["das Foto", "acc", "Ersetze: den Brief."],
				["der Katze", "gen", "Ersetze: des Hundes."],
			],
			"„Der Oma“ und „der Katze“ sehen gleich aus. Erst die Frage zeigt den Unterschied.",
		),
		mixer(
			"Setz den richtigen Artikel",
			"Achte auf die Frage.",
			["0", "1", "2", "3"],
			[
				[
					"Wer?",
					[
						["Den Trainer", "So fragt man mit „Wen?“."],
						["Der Trainer", "Wer? Der Trainer: Nominativ.", true],
					],
					"wirft",
				],
				[
					"Wem?",
					[
						["dem Hund", "Wem? Dem Hund: Dativ.", true],
						["den Hund", "So antwortest du auf „Wen?“."],
					],
				],
				[
					"Was?",
					[
						["dem Ball", "So antwortest du auf „Wem?“."],
						["den Ball", "Was? Den Ball: Akkusativ.", true],
					],
					"zu.",
				],
			],
			"„Der Trainer wirft dem Hund den Ball zu.“ Fang!",
		),
	],
	tips: [
		"Setz „der Trainerin“ ein: Sie gibt es … der Trainerin.",
		"Frag nach dem Besitzer: … Napf?",
		"Frag: Was füllt das Kind?",
	],
	slips: [
		"So fragst du nach dem Akkusativ.",
		"So fragst du nach dem Genitiv.",
	],
	jobs: [
		"Bestimme die drei Fälle und schreib deine Fragen dazu.",
		"Setz „der Hund“ ein und prüfe so die Fälle.",
	],
	starts: ["Wer oder was …?", "Wem …?", "Wen oder was …?"],
	practice: {
		1: [
			choice(
				"help",
				"„Lina hilft dem Bruder.“ Mit welcher Frage findest du „dem Bruder“?",
				"Wem hilft Lina?",
				["Wen hilft Lina?", "Wessen hilft Lina?"],
				"„Helfen“ verlangt den Dativ: Wem hilft Lina? Dem Bruder.",
				"Achte auf den Artikel „dem“.",
			),
		],
		2: [
			tap(
				"dative",
				"„Die Lehrerin leiht der Schülerin das Buch der Freundin.“ Tippe die Gruppe im Dativ an.",
				["Die Lehrerin", "leiht", "der Schülerin", "das Buch", "der Freundin."],
				[2],
				"Wem leiht sie es? Der Schülerin (dem Schüler). „Der Freundin“ ist ein Genitiv: Wessen Buch?",
			),
			choice(
				"bag",
				"„Das Kind trägt die Tasche.“ Mit dem Hunde-Trick heißt es: „Das Kind trägt …“",
				"den Hund, also Akkusativ",
				["dem Hund, also Dativ", "der Hund, also Nominativ"],
				"Wen oder was trägt das Kind? Den Hund. Also steht „die Tasche“ im Akkusativ.",
			),
			choice(
				"follow",
				"„Die Katze folgt der Maus.“ In welchem Fall steht „der Maus“?",
				"Dativ, denn: Wem folgt sie?",
				["Nominativ, denn: Wer folgt?", "Genitiv, denn: Wessen folgt sie?"],
				"Ersatzprobe: „Die Katze folgt dem Hund.“ An „dem“ erkennst du den Dativ.",
			),
		],
	},
};

const pronomen: StudioLesson = {
	id: "d5-pronomen",
	scene: "picture",
	picture: twoBooks,
	explore: {
		kind: "choose",
		options: [
			{ text: "ihr", say: "„Ihr Heft“ ist Miras Heft. „Ihr“ zeigt, wem es gehört." },
			{ text: "Sie", say: "„Sie“ steht für Mira. So muss man den Namen nicht wiederholen." },
			{ text: "Dieses", say: "„Dieses“ zeigt genau auf eines: das rote Heft am Rand." },
			{ text: "es", say: "„Es“ steht für das Heft. Auch Dinge bekommen ein Pronomen." },
		],
	},
	finalLook: "4",
	again: "Die vier Sätze noch einmal lesen",
	headline: "Zwei Hefte, eine klare Antwort",
	hook: "Wen oder was meinen die kleinen Wörter? Tippe sie an und folge der Spur.",
	found:
		"Alle vier sind Pronomen, aber sie tun Verschiedenes: vertreten, zuordnen oder hinzeigen.",
	pieces: [
		{
			kind: "text",
			title: "Personalpronomen",
			text: "Sie vertreten Personen oder Dinge. Ihre Form hängt von der Aufgabe im Satz ab.",
			chips: [
				[c("subject", "Sie", "Wer?"), c("verb", "winkt.")],
				[c("plain", "Ich sehe"), c("accusative", "sie.", "Wen?")],
				[c("plain", "Ich helfe"), c("dative", "ihr.", "Wem?")],
			],
		},
		{
			kind: "text",
			title: "Possessivpronomen",
			text: "Sie zeigen, zu wem etwas gehört.",
			chips: [[c("genitive", "mein", "ich"), c("genitive", "dein", "du"), c("genitive", "ihr", "sie"), c("genitive", "unser", "wir")]],
		},
		{
			kind: "text",
			title: "Demonstrativpronomen",
			text: "Sie weisen gezielt auf etwas hin, wie ein ausgestreckter Finger.",
			look: "3",
			chips: [[c("accusative", "Dieses hier passt."), c("accusative", "Jenes dort nicht.")]],
		},
		{
			kind: "text",
			title: "Unklar? Dann nimm den Namen",
			text: "„Mira winkt Lina, weil sie das Heft gefunden hat.“ Wer hat es gefunden? Mit dem Namen wird es klar.",
			chips: [[c("plain", "weil sie …", "Mira? Lina?")], [c("dative", "weil Lina …", "eindeutig")]],
		},
	],
	rounds: [
		place(
			"boxes",
			"Drei Aufgaben",
			"Schau auf das Wort am Satzanfang. Was tut dieses Pronomen?",
			[
				["person", "vertritt jemanden", "dative"],
				["own", "zeigt, wem etwas gehört", "genitive"],
				["point", "zeigt auf etwas", "accusative"],
			],
			[
				["Wir lachen.", "person", "„Wir“ steht für Personen."],
				["Ihm ist kalt.", "person", "„Ihm“ steht für eine Person."],
				["Unser Ball ist weg.", "own", "Wem gehört der Ball?"],
				["Deine Tasche ist offen.", "own", "Wem gehört die Tasche?"],
				["Dieser Stift schreibt gut.", "point", "Welcher Stift? Genau der hier."],
				["Jene Bank dort ist frei.", "point", "Welche Bank? Die dort hinten."],
			],
			"Personal-, Possessiv- und Demonstrativpronomen: alle erkannt.",
		),
		place(
			"line",
			"Die passende Form",
			"Setze die Pronomen ein. Frag: Wen? Wem? Wessen?",
			[
				["whom", "Lina sucht Jo. Sie ruft ", "accusative"],
				["to", " und winkt ", "dative"],
				["own", " zu. Jo findet ", "genitive"],
			],
			[
				["ihn", "whom", "Wen ruft Lina? Jo, also „ihn“."],
				["ihm", "to", "Wem winkt Lina zu? Jo, also „ihm“."],
				["seine", "own", "Wessen Mütze ist es? Jos Mütze."],
			],
			"„Sie ruft ihn und winkt ihm zu.“ Jede Form passt zu ihrer Aufgabe.",
			{ tail: " Mütze und freut sich." },
		),
		mark(
			"text",
			"Hier weiß man es nicht",
			"In zwei Sätzen ist unklar, wer gemeint ist. Finde sie.",
			[
				["Jo ruft. Er winkt.", "Klar: „Er“ kann nur Jo sein."],
				["Mira trifft Lea. Sie ist müde.", "Ja: „Sie“ kann Mira oder Lea sein.", true],
				["Der Hund frisst. Er schmatzt.", "Klar: „Er“ ist der Hund."],
				["Tom gibt Ben seine Mütze.", "Ja: Es kann Toms oder Bens Mütze sein.", true],
				["Lina holt ihr Rad.", "Klar: Nur Lina kommt vor."],
			],
			"Sobald zwei Personen infrage kommen, hilft der Name.",
		),
	],
	tips: [
		"Mein Heft, dein Heft, unser Heft: Was sagen diese Wörter über das Heft?",
		"Wer zeigt auf die zwei Hefte?",
		"In welcher Fassung steht statt „sie“ ein Name?",
	],
	slips: [
		"Demonstrativpronomen zeigen auf etwas: „dieses“, „jene“.",
		"Personalpronomen stehen für Personen: „ich“, „du“, „sie“.",
	],
	jobs: [
		"Was tun „ihr“, „Sie“ und „Dieses“? Nenne die Fachwörter.",
		"Zwei Mädchen, zwei Hefte: Schreib so, dass alles klar ist.",
	],
	starts: ["„ihr“ zeigt …", "„Sie“ steht für …", "„Dieses“ weist auf …"],
	practice: {
		1: [
			tap(
				"both",
				"Tippe die zwei Personalpronomen an.",
				["Wir", "suchen", "deinen", "Hund.", "Hast", "du", "Leckerli?"],
				[0, 5],
				"„Wir“ und „du“ stehen für Personen. „Deinen“ zeigt, wem der Hund gehört.",
				"Welche Wörter stehen für jemanden?",
			),
		],
		2: [
			choice(
				"clear",
				"„Nuri hilft Sami, weil er müde ist.“ Sami ist müde. Wie schreibst du es eindeutig?",
				"„Nuri hilft Sami, weil Sami müde ist.“",
				["„Nuri hilft ihm, weil er müde ist.“", "„Er hilft Sami, weil er müde ist.“"],
				"Bei „er“ kommen beide infrage. Der Name sagt, wer müde ist.",
			),
			choice(
				"case",
				"„Amira ist krank. Ich besuche … und bringe … Suppe.“",
				"sie – ihr",
				["ihr – sie", "sie – sie"],
				"Wen besuche ich? Sie. Wem bringe ich Suppe? Ihr.",
			),
			choice(
				"form",
				"Welches Wort weist gezielt auf etwas hin?",
				"„Dieses Buch suche ich.“ → dieses",
				["„Mein Buch ist weg.“ → mein", "„Ich lese gern.“ → ich"],
				"„Dieses“ ist ein Demonstrativpronomen. „Mein“ zeigt Zugehörigkeit, „ich“ steht für eine Person.",
			),
		],
	},
};

const adjektive: StudioLesson = {
	id: "d5-adjektive",
	scene: "picture",
	picture: threeDogs,
	explore: {
		kind: "slide",
		from: "groß",
		to: "am größten",
		label: "Von groß bis am größten schieben",
		goal: 2,
		stops: [
			"Keks sagt: „Ich bin groß!“ Mit wem vergleicht er sich denn?",
			"Milo ist größer als Keks. Zwei Hunde, ein Unterschied.",
			"Luna ist am größten. Mehr geht hier nicht.",
		],
	},
	finalLook: "3",
	again: "Die Messkarte noch einmal lesen",
	headline: "Luna ist am größten, Keks am lautesten",
	hook: "Keks findet sich riesig. Schieb den Regler und schau, wer noch dazukommt.",
	found:
		"Groß, größer, am größten: Mit drei Formen eines Adjektivs kannst du alles vergleichen.",
	pieces: [
		{
			kind: "text",
			title: "Drei Stufen",
			text: "Die Grundstufe heißt Positiv, die Höherstufe Komparativ und die Höchststufe Superlativ.",
			chips: [[c("start", "schnell", "Positiv"), c("middle", "schneller", "Komparativ"), c("end", "am schnellsten", "Superlativ")]],
		},
		{
			kind: "text",
			title: "Größer als",
			text: "Gibt es einen Unterschied, nimmst du den Komparativ und „als“.",
			chips: [[c("subject", "Milo ist"), c("verb", "größer als"), c("subject", "Keks.")]],
		},
		{
			kind: "text",
			title: "So alt wie",
			text: "Ist etwas gleich, sagst du „so … wie“. Milo und Luna sind beide fünf Jahre alt.",
			look: "3",
		},
		{
			kind: "text",
			title: "Manche tanzen aus der Reihe",
			text: "Einige Adjektive verändern sich stärker. Diese Formen musst du dir merken.",
			chips: [
				[c("start", "gut"), c("middle", "besser"), c("end", "am besten")],
				[c("start", "viel"), c("middle", "mehr"), c("end", "am meisten")],
			],
		},
	],
	rounds: [
		place(
			"line",
			"Als oder wie?",
			"Schau auf die Messkarte und setze „als“ oder „wie“ ein.",
			[
				["a", "Luna ist größer ", "verb"],
				["b", " Milo. Milo ist so alt ", "dative"],
				["c", " Luna. Keks ist jünger ", "verb"],
			],
			[
				["als", "a", "„Größer“ zeigt einen Unterschied."],
				["wie", "b", "Beide sind fünf Jahre alt. Das ist gleich."],
				["als", "c", "„Jünger“ zeigt einen Unterschied."],
			],
			"Unterschied: „als“. Gleich: „so … wie“.",
			{ tail: " Milo." },
		),
		place(
			"rows",
			"Vollende die Reihe",
			"Welche Höchststufe gehört dazu?",
			[
				["small", "klein, kleiner, …", "end"],
				["good", "gut, besser, …", "end"],
				["much", "viel, mehr, …", "end"],
				["old", "alt, älter, …", "end"],
			],
			[
				["am kleinsten", "small", "Du hörst das Wort „klein“ noch."],
				["am besten", "good", "Diese Reihe ändert sich stark."],
				["am meisten", "much", "Diese Reihe ändert sich stark."],
				["am ältesten", "old", "Aus a wird ä."],
			],
			"Alle vier Reihen sind komplett.",
		),
		mixer(
			"Hunde beschreiben",
			"Wähle die Fassung, die zur Messkarte passt.",
			["0", "1", "2", "3"],
			[
				[
					"Milo ist",
					[
						["größer als Keks.", "38 cm sind mehr als 31 cm.", true],
						["größer wie Keks.", "Beim Unterschied heißt es „als“."],
					],
				],
				[
					"Luna ist",
					[
						["am großesten.", "Die Form heißt anders: Aus o wird ö."],
						["am größten.", "45 cm: Das ist der größte Wert.", true],
					],
				],
				[
					"Milo ist",
					[
						["so alt wie Luna.", "Beide sind fünf Jahre alt.", true],
						["so alt als Luna.", "Bei Gleichem heißt es „wie“."],
					],
				],
			],
			"Jetzt kennt jeder die drei Hunde auseinander.",
		),
	],
	tips: [
		"„Größer“ zeigt einen Unterschied.",
		"Such auf der Messkarte das Alter von Milo und Luna.",
		"Welche Zentimeterzahl ist die kleinste?",
	],
	slips: [
		"„Wie“ passt bei gleich: „so groß wie“. Hier ist Luna größer.",
		"„So“ steht vor dem Adjektiv: „so groß wie“.",
	],
	jobs: [
		"Vergleich zweimal: mit „als“ und mit „so … wie“.",
		"Beschreib die drei Hunde. Sortieren und Alter müssen klar sein.",
	],
	starts: ["Luna ist größer …", "Milo ist so …"],
	practice: {
		1: [
			choice(
				"comp",
				"Wie heißt der Komparativ von „warm“?",
				"wärmer",
				["warmer", "am wärmsten"],
				"Aus a wird ä. „Am wärmsten“ ist schon die Höchststufe.",
				"Setz ein: Heute ist es … als gestern.",
			),
		],
		2: [
			tap(
				"right",
				"Welche zwei Sätze sind richtig?",
				["Mein Rad ist schneller als deins.", "Mein Rad ist schneller wie deins.", "Ich bin so müde wie du.", "Ich bin so müde als du."],
				[0, 2],
				"Unterschied: „schneller als“. Gleich: „so müde wie“.",
			),
			choice(
				"order",
				"Ari springt 3,10 m, Mira 3,40 m, Tom 3,10 m. Welche Beschreibung stimmt?",
				"Mira springt am weitesten, Tom springt so weit wie Ari.",
				["Tom springt weiter als Ari, Mira am weitesten.", "Ari springt am weitesten, Mira so weit wie Tom."],
				"3,40 m ist der größte Wert. Tom und Ari haben beide 3,10 m.",
			),
			choice(
				"none",
				"Welches Adjektiv kann man nicht sinnvoll steigern?",
				"viereckig",
				["mutig", "leise"],
				"Etwas ist viereckig oder nicht. „Viereckiger“ gibt es nicht.",
			),
		],
	},
};

const zeitformen: StudioLesson = {
	id: "d5-zeitformen",
	scene: "picture",
	picture: timeTravel,
	explore: {
		kind: "slide",
		from: "früher",
		to: "später",
		label: "Zeitreise mit Miras Heft",
		stops: [
			"Im Zug: „Ich hatte das Heft verloren.“ Das war vor allem anderen: Plusquamperfekt.",
			"Im Fundbüro: „Ich fand das Heft.“ So erzählst du es in einer Geschichte: Präteritum.",
			"Heute: „Ich zeige das Heft.“ Das geschieht jetzt: Präsens.",
			"Morgen: „Ich werde meinen Namen hineinschreiben.“ Das kommt noch: Futur I.",
		],
		goal: 3,
	},
	finalLook: "4",
	again: "Die Zeitlinie noch einmal lesen",
	headline: "Heft reist durch sechs Zeiten",
	hook: "Mira hat ihr Heft im Zug vergessen. Schieb den Regler und reise mit dem Heft bis morgen.",
	found:
		"Das Verb verrät, wann etwas geschieht: vorher, damals, jetzt oder erst morgen.",
	pieces: [
		{
			kind: "text",
			title: "Das finite Verb",
			text: "Eine finite Verbform passt zu Person und Zahl. Infinitiv und Partizip sind infinit: Sie ändern sich dabei nicht.",
			chips: [
				[c("subject", "ich"), c("verb", "laufe", "finit")],
				[c("subject", "wir"), c("verb", "laufen", "finit")],
				[c("plain", "laufen", "Infinitiv"), c("plain", "gelaufen", "Partizip")],
			],
		},
		{
			kind: "text",
			title: "Präsens und Präteritum",
			text: "Präsens: Es geschieht jetzt oder gilt immer. Präteritum: Du liest es oft in geschriebenen Erzählungen.",
			chips: [[c("start", "ich finde", "Präsens"), c("middle", "ich fand", "Präteritum")]],
		},
		{
			kind: "text",
			title: "Perfekt: mündlich erzählen",
			text: "Jo hört es so: „Ich habe es gefunden!“ Das Perfekt hat zwei Teile: „haben“ oder „sein“ im Präsens und das Partizip.",
			look: "4",
		},
		{
			kind: "text",
			title: "Plusquamperfekt: noch früher",
			text: "Du erzählst im Präteritum und blickst weiter zurück? Dann nimmst du „hatte“ oder „war“ und das Partizip.",
			chips: [[c("end", "hatte verloren", "zuerst"), c("middle", "fand", "danach")]],
		},
		{
			kind: "text",
			title: "Futur I: Es kommt noch",
			text: "Das Futur I bildest du mit „werden“ und dem Infinitiv. Auch das Präsens kann die Zukunft meinen: „Morgen finde ich es.“",
			chips: [[c("subject", "Ich"), c("verb", "werde", "finit"), c("plain", "meinen Namen"), c("verb", "schreiben.", "Infinitiv")]],
		},
		{
			kind: "text",
			title: "Futur II: Bis dahin ist es fertig",
			text: "Etwas wird bis zu einem Zeitpunkt abgeschlossen sein. Du brauchst „werden“, das Partizip und „haben“ oder „sein“.",
			chips: [[c("time", "Bis morgen"), c("verb", "werde", "finit"), c("plain", "ich das Heft")], [c("verb", "gefunden haben.", "Partizip + haben")]],
		},
	],
	rounds: [
		place(
			"boxes",
			"Zeitsortierer",
			"Welche Zeitform ist das?",
			[
				["past", "Plusquamperfekt", "end"],
				["then", "Präteritum", "middle"],
				["told", "Perfekt", "start"],
				["next", "Futur I", "fact"],
				["done", "Futur II", "genitive"],
			],
			[
				["wir waren gelaufen", "past", "„Waren“ und Partizip: noch weiter zurück."],
				["er rief", "then", "Ein einziges Verbwort, und es war gestern."],
				["wir sind gelaufen", "told", "„Sind“ steht im Präsens, dahinter ein Partizip."],
				["sie hat gelesen", "told", "„Hat“ steht im Präsens, dahinter ein Partizip."],
				["du wirst staunen", "next", "Eine Form von „werden“ und ein Infinitiv."],
				["sie wird gewonnen haben", "done", "„Wird“, ein Partizip und „haben“: Dann ist es schon geschafft."],
			],
			"Alles in der richtigen Zeit gelandet.",
		),
		place(
			"line",
			"Die ganze Geschichte",
			"Mira schreibt für die Pausenpost. Setze die fehlenden Verbteile ein.",
			[
				["found", "Ich ", "verb"],
				["had", " mein Heft im Fundbüro. Am Morgen ", "verb"],
				["lost", " ich es im Zug ", "accusative"],
				["will", ". Morgen ", "verb"],
				["write", " ich meinen Namen ", "accusative"],
			],
			[
				["fand", "found", "Das Präteritum von „finden“ erzählt den Fund."],
				["hatte", "had", "Das geschah vor dem Fund: Plusquamperfekt."],
				["verloren", "lost", "Zu „hatte“ gehört ein Partizip."],
				["werde", "will", "„Morgen“: Hier beginnt das Futur I."],
				["hineinschreiben", "write", "Zu „werde“ gehört ein Infinitiv."],
			],
			"Fund, Verlust davor und Plan für morgen: Alle Zeiten sitzen.",
			{ tail: "." },
		),
		mark(
			"text",
			"Zeitsprung!",
			"Diese Erzählung steht im Präteritum. Zwei Sätze springen heraus. Welche?",
			[
				["Mira suchte überall.", "Präteritum. Das passt."],
				["Sie schaute unter die Bank.", "Präteritum. Das passt."],
				["Da liegt das Heft.", "Ja: „liegt“ ist Präsens. Richtig wäre „lag“.", true],
				["Sie hob es auf.", "Präteritum. Das passt."],
				["Jo lacht laut.", "Ja: „lacht“ ist Präsens. Richtig wäre „lachte“.", true],
				["Beide gingen heim.", "Präteritum. Das passt."],
			],
			"Mit „lag“ und „lachte“ bleibt die Geschichte in einer Zeit.",
		),
	],
	tips: [
		"Ersetze „wir“ durch „ich“. Welches Wort ändert sich?",
		"Das Futur I braucht eine Form von „werden“.",
		"Beim Perfekt steht „haben“ oder „sein“ im Präsens.",
	],
	slips: [
		"„Gelaufen“ bleibt bei jeder Person gleich. Welcher Teil ändert sich?",
		"„Laufen“ steht gar nicht im Satz. Es ist die Grundform.",
	],
	jobs: [
		"Setz „ich finde das Heft“ in alle sechs Zeitformen.",
		"Erzähl vom Fund und vom Verlust davor. Plane dann bis morgen.",
	],
	starts: ["Präsens: ich finde …", "Präteritum: ich …", "Perfekt: ich habe …"],
	practice: {
		1: [
			choice(
				"write",
				"Wie heißt das Präteritum von „ich schreibe“?",
				"ich schrieb",
				["ich schreibte", "ich habe geschrieben"],
				"Aus ei wird ie. „Ich habe geschrieben“ ist Perfekt.",
				"Stell „Gestern“ davor, und nimm nur ein Verbwort.",
			),
		],
		2: [
			choice(
				"before",
				"„Tim kam zu spät, weil er den Bus … .“ Was passt?",
				"verpasst hatte",
				["verpassen wird", "verpasst"],
				"Erst fuhr der Bus ab, dann kam Tim zu spät. Das Frühere steht im Plusquamperfekt.",
			),
			tap(
				"parts",
				"Tippe die beiden Teile des Prädikats an.",
				["Wir", "werden", "morgen", "ein Eis", "essen."],
				[1, 4],
				"„Werden“ ist finit, „essen“ ist der Infinitiv. Zusammen bilden sie das Futur I.",
			),
			choice(
				"tense",
				"Du schreibst für die Pausenpost eine Gruselgeschichte. Welcher Satz passt am besten?",
				"„Die Tür knarrte, und das Licht ging aus.“",
				["„Die Tür hat geknarrt, und das Licht geht aus.“", "„Die Tür knarrt, und das Licht ging aus.“"],
				"Beide Verben stehen im Präteritum. In den anderen Sätzen springt die Zeit.",
			),
			choice(
				"until",
				"Am Freitag bist du mit dem Buch fertig. Welcher Satz sagt das im Futur II?",
				"„Bis Freitag werde ich das Buch gelesen haben.“",
				["„Bis Freitag werde ich das Buch lesen.“", "„Am Freitag habe ich das Buch gelesen.“"],
				"„Werde“, „gelesen“ und „haben“: Bis dahin ist das Lesen abgeschlossen.",
			),
		],
	},
};

const wortbildung: StudioLesson = {
	id: "d5-wortbildung",
	scene: "picture",
	picture: wordMachine,
	explore: {
		kind: "words",
		slots: [["Hof", "Schul"], ["schild", "tür"]],
		goal: "a1 b1",
		say: "Die Schultür! Der hintere Teil macht daraus eine Tür, der vordere sagt, welche.",
	},
	finalLook: "a1 b1",
	again: "Die Wörterwerkstatt noch einmal lesen",
	headline: "Wortmaschine baut Tür und Schild",
	hook: "Stell die Wortmaschine ein, bis eine Schultür im Bild steht. Achte auf „der, die, das“.",
	found:
		"Nur der hintere Teil hat den Artikel verändert: das Schild, die Tür.",
	pieces: [
		{
			kind: "text",
			title: "Zwei Wörter, ein neues",
			text: "Hinten steht das Grundwort. Es bestimmt Bedeutung und Artikel. Vorne grenzt das Bestimmungswort ein. Steht hinten ein Adjektiv, schreibst du klein: „eiskalt“.",
			chips: [
				[c("accusative", "Schul", "Bestimmungswort"), c("dative", "tür", "Grundwort")],
				[c("accusative", "eis"), c("dative", "kalt", "Adjektiv")],
			],
		},
		{
			kind: "text",
			title: "Vorsilbe, Stamm, Nachsilbe",
			text: "Ein Präfix steht vor dem Stamm, ein Suffix dahinter. So leitest du neue Wörter ab.",
			chips: [
				[c("time", "vor", "Präfix"), c("verb", "les", "Stamm"), c("plain", "en")],
				[c("verb", "les", "Stamm"), c("genitive", "bar", "Suffix")],
				[c("verb", "freund", "Stamm"), c("genitive", "lich", "Suffix")],
			],
		},
		{
			kind: "text",
			title: "Silbe oder Baustein?",
			text: "Silben teilen den Klang, Bausteine die Bedeutung. Die Grenzen sind nicht immer gleich. Und „sch“ sind drei Buchstaben für einen Laut.",
			chips: [
				[c("time", "Schu-", "Sprechsilbe"), c("time", "le", "Sprechsilbe")],
				[c("verb", "les", "Stamm"), c("genitive", "bar", "Suffix")],
			],
		},
		{
			kind: "text",
			title: "Bausteine helfen beim Schreiben",
			text: "„Vor-“ in „vorlesen“ und „ver-“ in „verkaufen“ schreibst du mit v. „Forscher“ hat gar kein Präfix, sondern den Stamm „forsch“.",
			chips: [[c("time", "vor"), c("verb", "lesen")], [c("time", "ver"), c("verb", "kaufen")], [c("verb", "forsch"), c("genitive", "er")]],
		},
		{
			kind: "text",
			title: "Drei Stammformen",
			text: "Infinitiv, Präteritum und Partizip Perfekt heißen Stammformen. Bei manchen Verben wechselt der Stammvokal: e – a – e.",
			chips: [[c("start", "lesen", "Infinitiv"), c("middle", "las", "Präteritum"), c("end", "gelesen", "Partizip")]],
		},
		{
			kind: "text",
			title: "Familie oder Feld?",
			text: "Wörter einer Wortfamilie haben denselben Stamm. Wörter eines Wortfelds haben eine ähnliche Bedeutung.",
			chips: [
				[c("verb", "lesen, Leser, lesbar", "Familie")],
				[c("subject", "sagen, flüstern, rufen", "Feld")],
			],
		},
	],
	rounds: [
		place(
			"rows",
			"Zerlege die Wörter",
			"Welchen Namen hat jeder Baustein?",
			[
				["pre", "vor- in „vorlesen“", "time"],
				["suf", "-bar in „lesbar“", "genitive"],
				["det", "Schul- in „Schulhof“", "accusative"],
				["base", "-hof in „Schulhof“", "dative"],
			],
			[
				["Präfix (Vorsilbe)", "pre", "Es steht vor dem Stamm „les“."],
				["Suffix (Nachsilbe)", "suf", "Es steht hinter dem Stamm „les“."],
				["Bestimmungswort", "det", "Es sagt, welcher Hof gemeint ist."],
				["Grundwort", "base", "Es bestimmt, dass es ein Hof ist."],
			],
			"Du kannst Wörter in ihre Bausteine zerlegen.",
		),
		place(
			"boxes",
			"Familie oder Feld?",
			"Gehört das Wort zur Familie von „sprechen“ oder nur zum Wortfeld?",
			[
				["family", "Familie: sprech", "verb"],
				["field", "nur Wortfeld „sagen“", "subject"],
			],
			[
				["Sprecher", "family", "Du siehst den Stamm „sprech“."],
				["gesprochen", "family", "Der Vokal wechselt, der Stamm bleibt."],
				["Sprache", "family", "Der Vokal wechselt, der Stamm bleibt."],
				["flüstern", "field", "Es bedeutet: ganz leise sprechen."],
				["murmeln", "field", "Es bedeutet: undeutlich sprechen."],
				["rufen", "field", "Es bedeutet: laut sprechen."],
			],
			"Gleicher Stamm: Familie. Ähnliche Bedeutung: Wortfeld.",
		),
		mixer(
			"Bessere Wörter",
			"Verbessere die Szene mit einem Wort aus dem Wortfeld und zwei Zusammensetzungen.",
			["a0 b0", "a1 b0", "a0 b1", "a1 b1"],
			[
				[
					"Lina",
					[
						["sagte", "Das ist richtig, aber blass. Wie klang es?"],
						["flüsterte", "Man hört sofort, wie leise es ist.", true],
					],
					": „Horch!“",
				],
				[
					"Der Griff war",
					[
						["eiskalt.", "Eis + kalt: Das Grundwort ist ein Adjektiv.", true],
						["Eiskalt.", "Das Grundwort „kalt“ ist ein Adjektiv. Wie schreibst du das?"],
					],
				],
				[
					"Langsam ging",
					[
						["die Schultür", "Das Grundwort „Tür“ bestimmt den Artikel.", true],
						["der Schultür", "Es heißt „die Tür“. Und dann?"],
					],
					"auf.",
				],
			],
			"Spannend! Drei passende Wörter machen die Szene lebendig.",
		),
	],
	tips: [
		"Ein Türschild ist eine Art …",
		"Wo steht „-bar“: vor oder hinter „les“?",
		"Es heißt „der Hof“, aber „die Tür“.",
	],
	slips: [
		"„Tür“ macht das Wort nur genauer. Das Grundwort steht hinten.",
		"Das ist das ganze Wort. Gesucht ist nur ein Teil.",
	],
	jobs: [
		"Zerleg drei Wörter und nenne die Formen von „lesen“.",
		"Ersetze „sagte“ und bau zwei neue Wörter.",
	],
	starts: ["vor + …", "les + …", "lesen, …"],
	practice: {
		1: [
			tap(
				"lead",
				"Welche zwei Wörter gehören zur Wortfamilie „fahren“?",
				["Fahrer", "Reise", "Abfahrt", "rasen"],
				[0, 2],
				"Beide enthalten den Stamm „fahr“. „Reise“ und „rasen“ haben nur eine ähnliche Bedeutung.",
				"Such den Stamm „fahr“.",
			),
		],
		2: [
			choice(
				"swap",
				"Was ist der Unterschied zwischen „Hausschuh“ und „Schuhhaus“?",
				"Das eine ist ein Schuh, das andere ein Haus.",
				["Beide bedeuten dasselbe.", "Das eine ist ein Nomen, das andere ein Adjektiv."],
				"Das Grundwort steht hinten. Es bestimmt, worum es geht.",
			),
			choice(
				"article",
				"Welcher Artikel passt zu „Apfelbaumblatt“?",
				"das, denn das Grundwort ist „Blatt“",
				["der, denn am Anfang steht „Apfel“", "der, denn in der Mitte steht „Baum“"],
				"Bei drei Teilen gilt dasselbe: Der letzte Teil entscheidet.",
			),
			choice(
				"spell",
				"Warum schreibt man „verlaufen“ mit v?",
				"Weil „ver-“ ein Präfix vor „laufen“ ist.",
				["Weil jedes Wort mit f am Anfang v bekommt.", "Weil „laufen“ ein Verb ist."],
				"Nimm „ver-“ weg: „laufen“ bleibt übrig. Das Präfix schreibst du immer mit v.",
			),
			choice(
				"forms",
				"Welche Reihe zeigt die drei Stammformen von „sprechen“?",
				"sprechen – sprach – gesprochen",
				["sprechen – spreche – sprichst", "Sprecher – Sprache – Gespräch"],
				"Infinitiv, Präteritum, Partizip Perfekt: Der Stammvokal wechselt von e zu a zu o.",
			),
		],
	},
};

const satzbau: StudioLesson = {
	id: "d5-satzbau",
	scene: "picture",
	picture: puddle,
	explore: {
		kind: "choose",
		options: [
			{ text: "weil", say: "Der Regen ist der Grund. Lina liebt Pfützen!" },
			{ text: "obwohl", say: "Der Regen hält sie nicht auf. Begeistert ist sie aber nicht." },
			{ text: "bevor", say: "Noch scheint die Sonne. Lina ist schneller als die Wolke." },
		],
	},
	finalLook: "1",
	again: "Die drei Fassungen noch einmal lesen",
	headline: "Lina geht hinaus, weil es regnet",
	hook: "„Lina geht hinaus, … es regnet.“ Welches Wort soll in die Lücke? Probier alle drei.",
	found:
		"Ein einziges Wort ändert die ganze Geschichte. Wörter wie „weil“ leiten einen Nebensatz ein und heißen Subjunktionen.",
	pieces: [
		{
			kind: "text",
			title: "Wo steht das Verb?",
			text: "In der Aussage steht das finite Verb meist an zweiter Stelle, in der Ja-Nein-Frage an erster.",
			chips: [
				[c("subject", "Lina"), c("verb", "bleibt"), c("plain", "hier.")],
				[c("verb", "Bleibt"), c("subject", "Lina"), c("plain", "hier?")],
				[c("verb", "Bleib"), c("plain", "hier!", "Aufforderung")],
				[c("plain", "Wie laut das"), c("verb", "knallt!", "Ausruf")],
			],
		},
		{
			kind: "text",
			title: "Zwei Hauptsätze",
			text: "Beide könnten auch allein stehen. Nach „denn“ bleibt das Verb an seinem Platz.",
			chips: [
				[c("subject", "Lina"), c("verb", "bleibt"), c("plain", "hier,")],
				[c("time", "denn"), c("subject", "es"), c("verb", "regnet.")],
			],
		},
		{
			kind: "text",
			title: "Hauptsatz und Nebensatz",
			text: "Ein Nebensatz braucht einen Hauptsatz. Im Nebensatz wandert das finite Verb ans Ende. Ein Komma trennt beide.",
			chips: [
				[c("subject", "Lina"), c("verb", "bleibt"), c("plain", "hier,")],
				[c("time", "weil"), c("subject", "es"), c("verb", "regnet.")],
			],
		},
		{
			kind: "text",
			title: "Vorn oder hinten",
			text: "Ein Nebensatz kann auch vorne stehen. Nach dem Komma folgt dann gleich das finite Verb des Hauptsatzes.",
			chips: [[c("time", "Weil es regnet,"), c("verb", "bleibt"), c("subject", "Lina hier.")]],
		},
		{
			kind: "text",
			title: "„Und“ verbindet vieles",
			text: "Mit „und“ verbindest du Sätze, Wortgruppen oder einzelne Wörter.",
			chips: [[c("accusative", "ein Schirm"), c("time", "und"), c("accusative", "zwei Jacken")]],
		},
	],
	rounds: [
		place(
			"line",
			"Der Weil-Satz zieht um",
			"„Lina nimmt den Schirm mit, weil es regnet.“ Stell den Nebensatz nach vorne.",
			[
				["one", "Weil es ", "verb"],
				["two", ", ", "verb"],
				["three", " ", "subject"],
			],
			[
				["regnet", "one", "Im Nebensatz steht das finite Verb am Ende."],
				["nimmt", "two", "Nach dem Komma kommt gleich das finite Verb des Hauptsatzes."],
				["Lina", "three", "Wer nimmt den Schirm mit?"],
			],
			"Die zwei finiten Verben treffen sich am Komma: „regnet, nimmt“.",
			{ tail: " den Schirm mit." },
		),
		place(
			"boxes",
			"Mit oder ohne Nebensatz?",
			"Zwei Hauptsätze oder ein Hauptsatz mit Nebensatz?",
			[
				["row", "zwei Hauptsätze", "subject"],
				["web", "Hauptsatz und Nebensatz", "genitive"],
			],
			[
				["Es regnet, aber Jo tanzt.", "row", "Beide Teile können allein stehen."],
				["Jo lacht, denn er ist nass.", "row", "Das Verb „ist“ steht nicht am Ende."],
				["Jo lacht, weil er nass ist.", "web", "Das Verb „ist“ steht ganz am Ende."],
				["Wenn es blitzt, gehen wir rein.", "web", "„Wenn es blitzt“ kann nicht allein stehen."],
				["Wir warten, bis es aufhört.", "web", "„Bis es aufhört“ kann nicht allein stehen."],
			],
			"Das Verb am Ende verrät den Nebensatz.",
		),
		mixer(
			"Welche Subjunktion passt?",
			"Verbinde die Sätze so, dass sie einen Sinn ergeben.",
			["0", "3", "2", "1"],
			[
				[
					"Wir packen ein,",
					[
						["bevor", "Erst packen, dann abfahren. Die Reihenfolge ist klar.", true],
						["obwohl", "Das hieße: Die Abfahrt spricht gegen das Packen."],
					],
					"der Bus abfährt.",
				],
				[
					"Wir wandern,",
					[
						["weil", "Ist Regen wirklich der Grund zum Wandern?"],
						["obwohl", "Der Regen spricht dagegen. Ihr geht trotzdem.", true],
					],
					"es regnet und kalt ist.",
				],
				[
					"Alle jubeln,",
					[
						["weil", "Die Sonne ist der Grund für den Jubel.", true],
						["obwohl", "Das hieße: Alle jubeln trotz der Sonne."],
					],
					"die Sonne herauskommt.",
				],
			],
			"Der Ausflug ist gerettet, und jeder Satz stimmt.",
		),
	],
	tips: [
		"Lies den Nebensatz laut. Welches Wort kommt zuletzt?",
		"Bei einer Aufforderung steht das Verb vorne, und es gibt kein „du“.",
		"Schau auf das erste Wort. Welcher Satz fängt mit „weil“ an?",
	],
	slips: [
		"Nach „weil“ kommt erst „es“. Lies den Satz bis zum Schluss.",
		"So steht das Verb im Hauptsatz. Im Weil-Satz wandert es.",
	],
	jobs: [
		"Stell den Weil-Satz nach vorn. Wo stehen die Verben?",
		"Verbinde zwei Sätze mit „weil“ und tausch dann die Reihenfolge.",
	],
	starts: ["Weil es …", "Das finite Verb …"],
	practice: {
		1: [
			tap(
				"finite",
				"Tippe die beiden finiten Verben an.",
				["Sami", "friert,", "weil", "er", "keine Jacke", "hat."],
				[1, 5],
				"„Friert“ steht an zweiter Stelle im Hauptsatz, „hat“ am Ende des Nebensatzes.",
				"Eins steht im Hauptsatz, eins ganz am Ende.",
			),
		],
		2: [
			choice(
				"because",
				"Wie heißt der Satz mit „weil“? „Wir bleiben im Zelt, denn es donnert laut.“",
				"„Wir bleiben im Zelt, weil es laut donnert.“",
				["„Wir bleiben im Zelt, weil es donnert laut.“", "„Wir bleiben im Zelt weil, es laut donnert.“"],
				"Nach „weil“ kommt ein Nebensatz. Das finite Verb steht am Ende, das Komma vor „weil“.",
			),
			choice(
				"front",
				"„Jo lacht, weil die Sonne scheint.“ Der Nebensatz soll nach vorne. Was stimmt?",
				"„Weil die Sonne scheint, lacht Jo.“",
				["„Weil die Sonne scheint, Jo lacht.“", "„Weil scheint die Sonne, lacht Jo.“"],
				"„Scheint“ steht am Ende des Nebensatzes. Nach dem Komma folgt gleich „lacht“.",
			),
			tap(
				"kinds",
				"Welche zwei Zeilen bestehen aus zwei Hauptsätzen?",
				["Mira paddelt, Jo steuert.", "Als es dunkel wurde, kehrten wir um.", "Es war kalt, doch keiner fror.", "Wir sangen, während wir liefen."],
				[0, 2],
				"Beide Teile könnten allein stehen. Mit „als“ und „während“ beginnt dagegen ein Nebensatz.",
			),
		],
	},
};

const wortbedeutung: StudioLesson = {
	id: "d5-wortbedeutung",
	scene: "picture",
	picture: twoBanks,
	explore: {
		kind: "choose",
		options: [
			{ text: "Lea sitzt auf der Bank.", say: "Diese Bank ist ein Möbelstück. „Sitzt“ verrät es." },
			{ text: "Lea bringt Geld zur Bank.", say: "Diese Bank ist ein Geldinstitut. „Geld“ verrät es." },
			{ text: "Lea wartet an der Bank.", say: "Beides ist möglich! In diesem Satz fehlt ein Hinweis." },
		],
	},
	finalLook: "3",
	again: "Die Beispielsätze noch einmal lesen",
	headline: "Lea und die zwei Bänke",
	hook: "Welche Bank ist gemeint? Probier die drei Sätze und schau, wo Lea landet.",
	found: "Ein Wort, zwei Bedeutungen. Erst der ganze Satz verrät, welche gemeint ist.",
	pieces: [
		{
			kind: "text",
			title: "Homonyme",
			text: "Sie klingen gleich, werden gleich geschrieben und bedeuten doch Verschiedenes.",
			chips: [[c("subject", "Bank", "zum Sitzen"), c("genitive", "Bank", "für Geld")]],
		},
		{
			kind: "text",
			title: "Synonyme",
			text: "Sie haben eine ähnliche Bedeutung. Trotzdem passen sie nicht in jedem Satz gleich gut.",
			chips: [[c("dative", "beginnen"), c("dative", "anfangen")]],
		},
		{
			kind: "text",
			title: "Antonyme",
			text: "Sie bezeichnen Gegensätze.",
			chips: [[c("time", "hell"), c("fact", "dunkel")]],
		},
		{
			kind: "text",
			title: "Das Wortfeld",
			text: "Wörter mit verwandter Bedeutung bilden ein Wortfeld. Jedes hat seine eigene Feinheit.",
			chips: [[c("verb", "gehen"), c("verb", "schleichen", "leise"), c("verb", "stapfen", "schwer")]],
		},
	],
	rounds: [
		place(
			"boxes",
			"Drei Fachwörter",
			"Was verbindet die beiden Wörter?",
			[
				["syn", "Synonyme: ähnlich", "dative"],
				["ant", "Antonyme: Gegensatz", "verb"],
				["hom", "Homonyme: ein Wort, zwei Bedeutungen", "subject"],
			],
			[
				["schnell – rasch", "syn", "Kannst du eins durch das andere ersetzen?"],
				["Samstag – Sonnabend", "syn", "Das ist derselbe Tag."],
				["laut – leise", "ant", "Eins ist das Gegenteil vom anderen."],
				["öffnen – schließen", "ant", "Eins ist das Gegenteil vom anderen."],
				["Schloss (Tür) – Schloss (Burg)", "hom", "Das Wort ist gleich, gemeint ist Verschiedenes."],
				["Ball (Spiel) – Ball (Tanz)", "hom", "Das Wort ist gleich, gemeint ist Verschiedenes."],
			],
			"Ähnlich, gegensätzlich oder doppeldeutig: Du kennst die Fachwörter.",
		),
		mixer(
			"Wie geht Lea?",
			"Wähle aus dem Wortfeld das Verb, das zur Szene passt.",
			null,
			[
				[
					"Das Baby schläft. Lea",
					[
						["stapft", "Das ist laut und schwer. Wacht das Baby da nicht auf?"],
						["schleicht", "Leise und vorsichtig, genau richtig.", true],
					],
					"durch das Zimmer.",
				],
				[
					"Der Schnee ist tief. Lea",
					[
						["stapft", "Schwere Schritte im tiefen Schnee.", true],
						["huscht", "Das ist leicht und schnell. Geht das im tiefen Schnee?"],
					],
					"den Weg entlang.",
				],
				[
					"Der Bus fährt gleich ab. Lea",
					[
						["schlendert", "Das ist langsam. Reicht dann die Zeit?"],
						["rennt", "So klappt es vielleicht noch.", true],
					],
					"zur Haltestelle.",
				],
			],
			"Dreimal gehen, dreimal anders. Man sieht Lea vor sich.",
		),
		place(
			"rows",
			"Welche Bedeutung passt?",
			"Der Satz verrät, was gemeint ist.",
			[
				["vase", "Der Strauß steht in der Vase.", "dative"],
				["bird", "Der Strauß rennt davon.", "accusative"],
				["lamp", "Die Birne leuchtet.", "time"],
				["fruit", "Die Birne schmeckt süß.", "verb"],
			],
			[
				["Blumen", "vase", "Was stellt man in eine Vase?"],
				["ein großer Vogel", "bird", "Wer kann rennen?"],
				["eine Lampe", "lamp", "Was kann leuchten?"],
				["Obst", "fruit", "Was kann man essen?"],
			],
			"Vier Sätze, vier klare Bedeutungen.",
		),
	],
	tips: [
		"„Anti“ heißt „gegen“. Welches Fachwort klingt so ähnlich?",
		"Kannst du „hell“ durch „dunkel“ ersetzen, ohne den Sinn zu ändern?",
		"Woran hast du erkannt, wo Lea landet?",
	],
	slips: [
		"Synonyme bedeuten fast dasselbe. „Hell“ und „dunkel“?",
		"Homonyme klingen gleich und bedeuten Verschiedenes, wie „Bank“.",
	],
	jobs: [
		"Zweimal „Bank“: Erklär beide und finde ein Synonym und ein Antonym.",
		"Wie geht Lea? Einmal heimlich, einmal laut.",
	],
	starts: ["Auf der Bank …", "Ein anderes Wort für „beginnt“ …", "Das Gegenteil von „hell“ …"],
	practice: {
		1: [
			tap(
				"opposites",
				"Tippe die zwei Wörter an, die einen Gegensatz bilden.",
				["kalt", "nass", "heiß", "windig"],
				[0, 2],
				"„Kalt“ und „heiß“ sind Antonyme.",
				"Stell dir ein Thermometer vor.",
			),
		],
		2: [
			choice(
				"fit",
				"„Die Vorstellung beginnt.“ Welches Wort kann „beginnt“ hier ersetzen?",
				"startet",
				["endet", "wartet"],
				"„Startet“ bedeutet hier fast dasselbe. „Endet“ wäre das Gegenteil.",
			),
			choice(
				"homonym",
				"Welches Wort ist ein Homonym?",
				"Schimmel: ein weißes Pferd oder ein Belag auf altem Brot",
				["Pferd: ein Tier oder ein Reittier", "Brot: ein ganzes oder ein halbes"],
				"Nur „Schimmel“ hat zwei Bedeutungen, die nichts miteinander zu tun haben.",
			),
			choice(
				"clear",
				"„Ich suche den Flügel.“ Welcher Zusatz klärt, dass ein Instrument gemeint ist?",
				"„Ich will darauf üben.“",
				["„Er ist ziemlich groß.“", "„Er ist weiß.“"],
				"Groß und weiß kann auch der Flügel eines Vogels sein. Üben kannst du nur auf dem Instrument.",
			),
		],
	},
};

const satzklammer: StudioLesson = {
	id: "d5-satzklammer",
	scene: "picture",
	picture: wordClamp,
	explore: {
		kind: "choose",
		options: [
			{ text: "schreibt", say: "Ein einziges Verb an zweiter Stelle. Jonas schreibt etwas Eigenes." },
			{ text: "schreibt … ab", say: "„Ab“ steht ganz am Ende. Jetzt überträgt Jonas eine fertige Liste." },
			{ text: "hat … abgeschrieben", say: "„Hat“ steht links, das Partizip rechts. Jonas ist fertig." },
			{ text: "will … vorlesen", say: "„Will“ steht links, der Infinitiv rechts. Das hat Jonas morgen vor." },
		],
	},
	finalLook: "3",
	again: "Die vier Sätze noch einmal lesen",
	headline: "Eine Klammer hält den Satz",
	hook: "Welche Verbteile passen in die Lücken? Probier alle vier und beobachte die rote Klammer.",
	found: "Besteht das Prädikat aus zwei Teilen, halten sie den Satz zusammen wie eine Klammer.",
	pieces: [
		{
			kind: "text",
			title: "Links: der finite Teil",
			text: "Im Aussagesatz steht die gebeugte Verbform an zweiter Stelle. Sie ist die linke Klammer.",
			chips: [[c("time", "Heute"), c("verb", "hat", "linke Klammer"), c("plain", "Jonas …")]],
		},
		{
			kind: "text",
			title: "Rechts: der zweite Teil",
			text: "Am Satzende steht ein Verbzusatz, ein Partizip oder ein Infinitiv. Das ist die rechte Klammer.",
			chips: [
				[c("plain", "schreibt …"), c("verb", "ab.", "Verbzusatz")],
				[c("plain", "hat …"), c("verb", "abgeschrieben.", "Partizip")],
				[c("plain", "will …"), c("verb", "vorlesen.", "Infinitiv")],
			],
		},
		{
			kind: "text",
			title: "Dazwischen: das Mittelfeld",
			text: "Hier stehen zum Beispiel das Subjekt, Objekte und adverbiale Bestimmungen.",
			look: "3",
		},
		{
			kind: "text",
			title: "Davor: das Vorfeld",
			text: "Vor der linken Klammer steht ein Satzglied. Du kannst es austauschen. Die Klammern bleiben, wo sie sind.",
			chips: [
				[c("time", "Heute", "Vorfeld"), c("verb", "hat"), c("subject", "Jonas"), c("verb", "abgeschrieben.")],
				[c("subject", "Jonas", "Vorfeld"), c("verb", "hat"), c("time", "heute"), c("verb", "abgeschrieben.")],
			],
		},
	],
	rounds: [
		place(
			"line",
			"Klammern schließen",
			"Setz die rechte Klammer an jedes Satzende.",
			[
				["off", "Lina räumt den Tisch ", "verb"],
				["read", ". Danach hat sie lange ", "verb"],
				["play", ". Morgen will sie Tennis ", "verb"],
			],
			[
				["ab", "off", "„Abräumen“: Der Verbzusatz steht am Ende."],
				["gelesen", "read", "Zu „hat“ gehört ein Partizip."],
				["spielen", "play", "Zu „will“ gehört ein Infinitiv."],
			],
			"Verbzusatz, Partizip, Infinitiv: Drei Klammern sind geschlossen.",
			{ tail: "." },
		),
		mark(
			"text",
			"Beide Teile finden",
			"Markiere in beiden Sätzen alle Teile des Prädikats. Es sind vier.",
			[
				["Nach der Schule", "Das steht vor dem Verb, im Vorfeld."],
				["ruft", "Ja: die linke Klammer, gebeugt.", true],
				["Mia", "Das ist das Subjekt. Es steht im Mittelfeld."],
				["ihre Oma", "Das ist ein Objekt. Es steht im Mittelfeld."],
				["an.", "Ja: der Verbzusatz von „anrufen“.", true],
				["Sie", "Das Subjekt steht hier im Vorfeld."],
				["möchte", "Ja: die linke Klammer, gebeugt.", true],
				["von der Probe", "Das steht im Mittelfeld."],
				["erzählen.", "Ja: der Infinitiv zu „möchte“.", true],
			],
			"„Ruft … an“ und „möchte … erzählen“: Beide Klammern sind komplett.",
		),
		place(
			"boxes",
			"Den Satz zerlegen",
			"„Gestern hat Tom im Garten einen Igel gesehen.“ Wohin gehört jeder Teil?",
			[
				["front", "Vorfeld", "time"],
				["left", "linke Klammer", "verb"],
				["mid", "Mittelfeld", "accusative"],
				["right", "rechte Klammer", "verb"],
			],
			[
				["Gestern", "front", "Das steht ganz vorne, vor dem finiten Verb."],
				["hat", "left", "Das ist die gebeugte Verbform."],
				["Tom", "mid", "Das steht zwischen „hat“ und „gesehen“."],
				["im Garten", "mid", "Das steht zwischen „hat“ und „gesehen“."],
				["einen Igel", "mid", "Das steht zwischen „hat“ und „gesehen“."],
				["gesehen", "right", "Das ist das Partizip am Satzende."],
			],
			"Vorfeld, Klammer, Mittelfeld, Klammer: So ist der Satz gebaut.",
		),
	],
	tips: [
		"Das Prädikat hat hier zwei Teile. Einer steht ganz am Ende.",
		"Lies den Satz bis zum allerletzten Wort.",
		"Was vor „hat“ steht, liegt im Vorfeld und zählt nicht mit.",
	],
	slips: [
		"„Will“ allein sagt nicht, was Mia tut. Ein Teil steht am Ende.",
		"„Morgen“ sagt nur, wann. Such die zwei Verbformen.",
	],
	jobs: [
		"Finde in drei Sätzen die linke und die rechte Klammer.",
		"Bau „Leila räumt das Regal“ zweimal um.",
	],
	starts: ["Satz B: links …, rechts …", "Im Mittelfeld stehen …"],
	practice: {
		1: [
			choice(
				"infinitive",
				"„Der Zug fährt pünktlich ab.“ Wie heißt der Infinitiv dieses Verbs?",
				"abfahren",
				["fahren", "pünktlich fahren"],
				"Der Verbzusatz „ab“ gehört zum Verb. Im Infinitiv steht er vorne.",
				"Setz das letzte Wort des Satzes vorne an das Verb.",
			),
		],
		2: [
			choice(
				"perfect",
				"Setz ins Perfekt: „Emre hört die Aufnahme an.“",
				"„Emre hat die Aufnahme angehört.“",
				["„Emre hat angehört die Aufnahme.“", "„Emre hört die Aufnahme angehört.“"],
				"„Hat“ ist die linke, „angehört“ die rechte Klammer. Das Objekt steht dazwischen.",
			),
			choice(
				"front",
				"„Juna will am Montag die Zeitung drucken.“ Stell „am Montag“ ins Vorfeld.",
				"„Am Montag will Juna die Zeitung drucken.“",
				["„Am Montag Juna will die Zeitung drucken.“", "„Am Montag will drucken Juna die Zeitung.“"],
				"„Will“ bleibt an zweiter Stelle, „drucken“ am Ende.",
			),
			tap(
				"clamp",
				"Tippe beide Teile der Satzklammer an.",
				["Am Freitag", "muss", "Leila", "den Schlüssel", "zurückgeben."],
				[1, 4],
				"„Muss“ ist finit, „zurückgeben“ ist der Infinitiv.",
			),
		],
	},
};

const adverbiale: StudioLesson = {
	id: "d5-adverbiale",
	scene: "picture",
	picture: gardenReader,
	explore: {
		kind: "finds",
		spots: [
			{
				id: "when",
				x: 92,
				y: 256,
				r: 56,
				label: "Das Kalenderblatt antippen",
				ask: "wann Nuri liest",
				answer: "„Heute“: Diese Bestimmung nennt die Zeit und heißt Temporaladverbiale.",
			},
			{
				id: "where",
				x: 716,
				y: 236,
				r: 66,
				label: "Den Baum im Garten antippen",
				ask: "wo Nuri liest",
				answer: "„Im Garten“: Diese Bestimmung nennt den Ort und heißt Lokaladverbiale.",
			},
			{
				id: "how",
				x: 318,
				y: 236,
				r: 48,
				label: "Nuris Kopf antippen",
				ask: "wie Nuri liest",
				answer: "„Leise“: Diese Bestimmung nennt die Art und Weise und heißt Modaladverbiale.",
			},
			{
				id: "why",
				x: 494,
				y: 354,
				r: 46,
				w: 92,
				label: "Die schlafende Katze antippen",
				ask: "warum Nuri leise ist",
				answer: "„Aus Rücksicht“: Diese Bestimmung nennt den Grund und heißt Kausaladverbiale.",
			},
		],
	},
	finalLook: "0 when where how why",
	again: "Die beiden Sätze noch einmal lesen",
	headline: "Pst, die Katze schläft!",
	hook: "Wann, wo, wie und warum liest Nuri? Tippe die Antworten im Bild an.",
	found: "Vier Fragen, vier Antworten: Solche Angaben heißen adverbiale Bestimmungen.",
	pieces: [
		{
			kind: "text",
			title: "Temporal: die Zeit",
			text: "Frag: Wann? Wie lange?",
			chips: [[c("time", "heute"), c("time", "nach der Pause"), c("time", "zwei Stunden")]],
		},
		{
			kind: "text",
			title: "Lokal: der Ort",
			text: "Frag: Wo? Wohin? Woher?",
			chips: [[c("place", "im Garten", "Wo?"), c("place", "in die Aula", "Wohin?"), c("place", "aus der Stadt", "Woher?")]],
		},
		{
			kind: "text",
			title: "Modal: die Art und Weise",
			text: "Frag: Wie? Auf welche Weise?",
			chips: [[c("genitive", "leise"), c("genitive", "mit großer Mühe")]],
		},
		{
			kind: "text",
			title: "Kausal: der Grund",
			text: "Frag: Warum? Aus welchem Grund?",
			chips: [[c("verb", "aus Rücksicht"), c("verb", "wegen des Regens")]],
		},
		{
			kind: "text",
			title: "Die Frage entscheidet",
			text: "„Im Garten“ beginnt mit einer Präposition und ist trotzdem kein Objekt. Frag am ganzen Satz: Wo liest Nuri?",
			chips: [[c("dative", "dem Kind helfen", "Wem? Objekt")], [c("place", "im Garten lesen", "Wo? Lokaladverbiale")]],
		},
	],
	rounds: [
		place(
			"boxes",
			"Vier Fragen",
			"Welche Frage beantwortet jede Wortgruppe?",
			[
				["t", "Wann? Wie lange?", "time"],
				["l", "Wo? Wohin?", "place"],
				["m", "Wie?", "genitive"],
				["k", "Warum?", "verb"],
			],
			[
				["am Abend", "t", "Das nennt eine Tageszeit."],
				["drei Wochen lang", "t", "Das nennt eine Dauer."],
				["hinter dem Haus", "l", "Das nennt einen Ort."],
				["nach München", "l", "Das nennt ein Ziel."],
				["mit viel Geduld", "m", "So kann man etwas tun."],
				["blitzschnell", "m", "So kann man etwas tun."],
				["aus Angst", "k", "Das ist ein Grund."],
				["wegen der Kälte", "k", "Das ist ein Grund."],
			],
			"Temporal, lokal, modal, kausal: Alle acht sitzen.",
		),
		shunt(
			"Der Zug der Umstände",
			"Lass den Zug dreimal abfahren. Jedes Mal soll eine andere Wortgruppe vorne stehen.",
			[
				["time", "time", "am Montag", "Am Montag"],
				["verb", "verb", "kauft"],
				["subject", "subject", "Emre"],
				["reason", "genitive", "aus Hunger", "Aus Hunger"],
				["place", "place", "am Kiosk", "Am Kiosk"],
				["accusative", "accusative", "ein Brot", "Ein Brot"],
			],
			["subject", "verb", "time", "reason", "place", "accusative"],
			3,
			"Dreimal umgestellt, und der Sinn ist geblieben. Nur ganze Wortgruppen dürfen wandern.",
		),
		mark(
			"text",
			"Nur die Umstände",
			"Markiere die drei adverbialen Bestimmungen.",
			[
				["Nach dem Essen", "Ja: Wann? Temporaladverbiale.", true],
				["spült", "Das ist das Prädikat."],
				["Lea", "Wer spült? Das ist das Subjekt."],
				["in der Küche", "Ja: Wo? Lokaladverbiale.", true],
				["sorgfältig", "Ja: Wie? Modaladverbiale.", true],
				["die Teller.", "Wen oder was spült Lea? Das ist ein Objekt."],
			],
			"Zeit, Ort und Art gefunden. Subjekt und Objekt bleiben übrig.",
		),
	],
	tips: [
		"„Kausal“ hat mit Ursache und Grund zu tun.",
		"Was erfährst du aus „aus Rücksicht“: eine Person oder einen Grund?",
		"Welche Frage beantwortet das Wort „leise“?",
	],
	slips: [
		"„Wem“ fragt nach dem Dativobjekt.",
		"„Wann“ fragt nach der Zeit, nicht nach dem Grund.",
	],
	jobs: [
		"Finde die vier Adverbialien und schreib Fragen dazu.",
		"Schreib einen Satz mit Zeit, Ort, Art und Grund.",
	],
	starts: ["Wann? …", "Wo? …", "Wie? …", "Warum? …"],
	practice: {
		1: [
			choice(
				"where",
				"„Mia fährt nach der Schule zum Training.“ Was ist „zum Training“?",
				"ein Lokaladverbiale",
				["ein Temporaladverbiale", "ein Dativobjekt"],
				"Wohin fährt Mia? Zum Training. „Nach der Schule“ nennt die Zeit.",
				"Welche Frage passt: Wann, wohin oder wem?",
			),
		],
		2: [
			choice(
				"cause",
				"Welcher Satz enthält ein Kausaladverbiale?",
				"„Wegen des Sturms fällt der Ausflug aus.“",
				["„Nach dem Sturm liegt ein Ast im Hof.“", "„Im Sturm fliegt ein Hut davon.“"],
				"Warum fällt der Ausflug aus? Wegen des Sturms.",
			),
			tap(
				"modal",
				"Tippe die zwei Modaladverbialien an.",
				["Jo", "trägt", "vorsichtig", "die Torte,", "Ari", "öffnet", "leise", "die Tür."],
				[2, 6],
				"Wie trägt Jo die Torte? Vorsichtig. Wie öffnet Ari die Tür? Leise.",
			),
			choice(
				"object",
				"„Nuri hilft dem Kind im Garten.“ Welche Bestimmung stimmt?",
				"„dem Kind“ ist ein Dativobjekt, „im Garten“ ein Lokaladverbiale.",
				["„dem Kind“ ist ein Lokaladverbiale, „im Garten“ ein Dativobjekt.", "Beide sind Dativobjekte."],
				"Wem hilft Nuri? Dem Kind. Wo? Im Garten. Die Frage entscheidet.",
			),
		],
	},
};

export const SPRACHE = [
	sprachwahl,
	wortarten,
	faelle,
	pronomen,
	adjektive,
	zeitformen,
	wortbildung,
	satzbau,
	wortbedeutung,
	satzklammer,
	adverbiale,
];
