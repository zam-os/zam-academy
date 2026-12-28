// Korrektorat, first half: Sprachgebrauch und Sprache untersuchen.
import {
	fourCases,
	puddle,
	signpost,
	threeDogs,
	timeTravel,
	twoBooks,
	twoDogs,
	wordMachine,
} from "../scenes/korrektorat";
import type { StudioLesson } from "../types";
import { c, choice, mark, mixer, order, place, tap, write } from "./make";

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
	own: tap(
		"fillers",
		"„Also, ähm, die Bücher liegen, halt, im Regal.“ Welche Teile lässt du beim Schreiben weg?",
		["Also, ähm,", "die Bücher", "liegen,", "halt,", "im Regal."],
		[0, 3],
		"„Also, ähm“ und „halt“ sind Füllwörter. Übrig bleibt: „Die Bücher liegen im Regal.“",
		"Such die Wörter, die nur eine Pause füllen.",
	),
	bonus: [
		choice(
			"head",
			"Du schreibst der Schulleitung wegen des Windes am Fenster. Welcher Satz passt?",
			"„Bei starkem Wind schlägt das Fenster in Raum 12 zu.“",
			[
				"„In Raum 12 ist irgendwas mit dem Fenster, und das nervt.“",
				"„Der Wind heulte wie ein hungriger Wolf am Fenster.“",
			],
			"Die Schulleitung braucht eine klare Mitteilung mit Ort und Problem. „Irgendwas“ ist zu ungenau, und der Vergleich passt in eine Erzählung.",
			"Was muss die Schulleitung wissen, um zu helfen?",
		),
		tap(
			"invite",
			"Die Klasse lädt den Bürgermeister ein. Welche zwei Wörter passen nicht in den Brief?",
			["Boah,", "am Samstag", "wird es", "mega", "spannend,", "weil unser Team", "im Finale", "spielt."],
			[0, 3],
			"„Boah“ und „mega“ sagst du unter Freunden. „Team“ und „Finale“ kommen aus anderen Sprachen, sind im Deutschen aber üblich und dürfen bleiben.",
			"Welche Wörter würdest du nur unter Freunden sagen? Nicht jedes fremde Wort stört.",
		),
	],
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
			text: "Das Genus ist das grammatische Geschlecht. Du liest es am Artikel der Einzahl ab.",
			chips: [[c("subject", "der Hund", "maskulin"), c("genitive", "die Katze", "feminin"), c("dative", "das Tor", "Neutrum")]],
		},
		{
			kind: "text",
			title: "Falle: „die“ in der Mehrzahl",
			text: "„Die Hunde“ ist Mehrzahl und nicht feminin. Schau auf die Einzahl: „der Hund“. Das Genus bleibt maskulin.",
			chips: [[c("subject", "die Hunde", "Plural"), c("subject", "der Hund", "Singular: maskulin")]],
		},
		{
			kind: "text",
			title: "Die Gruppe passt sich an",
			text: "Artikel, Adjektiv und Nomen ändern ihre Form nach Zahl (Numerus) und Fall (Kasus).",
			chips: [
				[c("subject", "der braune Hund", "Singular")],
				[c("subject", "die braunen Hunde", "Plural")],
				[c("dative", "mit dem braunen Hund", "Dativ")],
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
			leads: true,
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
	own: tap(
		"nouns",
		"Tippe die beiden Nomen an.",
		["Der", "Hund", "holt", "schnell", "den", "nassen", "Ball."],
		[1, 6],
		"„Hund“ und „Ball“ haben einen Artikel: „der Hund“, „der Ball“.",
		"Vor welche Wörter passt „der“, „die“ oder „das“?",
	),
	bonus: [
		choice(
			"sort",
			"„Drei freche Katzen warten draußen.“\nWelche Reihenfolge stimmt?",
			"Numerale, Adjektiv, Nomen, Verb, Adverb",
			["Artikel, Adjektiv, Nomen, Verb, Adverb", "Numerale, Adjektiv, Nomen, Verb, Adjektiv"],
			"„Drei“ zählt und ist deshalb ein Numerale. „Draußen“ nennt den Ort und verändert sich nie, also ist es ein Adverb.",
			"Prüfe das Wort ganz vorne und das Wort ganz hinten.",
		),
		write(
			"single",
			"„Zwei braune Hunde schlafen dort.“\nSetz den Satz in die Einzahl. Beginne mit „Ein“.",
			["Ein brauner Hund schläft dort."],
			"Adjektiv, Nomen und Verb ändern sich: „Ein brauner Hund schläft dort.“ Nur „dort“ bleibt, wie es ist, denn es ist ein Adverb.",
			"Sprich den Satz laut. Nach „Ein“ ändern sich noch drei Wörter, auch das Verb.",
		),
	],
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
			leads: true,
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
	own: choice(
		"help",
		"„Lina hilft dem Bruder.“\nMit welcher Frage findest du „dem Bruder“?",
		"Wem hilft Lina?",
		["Wen hilft Lina?", "Wessen hilft Lina?"],
		"„Helfen“ verlangt den Dativ: Wem hilft Lina? Dem Bruder.",
		"Achte auf den Artikel „dem“.",
	),
	bonus: [
		tap(
			"dative",
			"„Die Lehrerin leiht der Schülerin das Buch der Freundin.“\nTippe die Gruppe im Dativ an.",
			["Die Lehrerin", "leiht", "der Schülerin", "das Buch", "der Freundin."],
			[2],
			"Wem leiht sie es? Der Schülerin (dem Schüler). „Der Freundin“ ist ein Genitiv: Wessen Buch?",
			"Frag im ganzen Satz: Wem leiht die Lehrerin das Buch?",
		),
		write(
			"dogtrick",
			"„Die Katze folgt der Maus.“\nMach den Hunde-Trick: Ersetze „der Maus“ durch den Hund und schreib den Satz auf.",
			["Die Katze folgt dem Hund."],
			"Es heißt „dem Hund“. An „dem“ erkennst du den Dativ, also steht auch „der Maus“ im Dativ: Wem folgt sie?",
			"Sprich den Satz laut. Heißt es „der“, „des“, „dem“ oder „den Hund“?",
		),
	],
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
			{ text: "das", say: "„Das“ knüpft einen Nebensatz an. Es meint das Wort davor: „Heft“." },
		],
	},
	finalLook: "4",
	again: "Die vier Sätze noch einmal lesen",
	headline: "Zwei Hefte, eine klare Antwort",
	hook: "Wen oder was meinen die kleinen Wörter? Tippe sie an und folge der Spur.",
	found:
		"Alle vier sind Pronomen, aber sie tun Verschiedenes: vertreten, zuordnen, hinzeigen und anknüpfen.",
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
			title: "Relativpronomen",
			text: "Sie leiten einen Nebensatz ein und beziehen sich auf ein Wort davor. Davor steht ein Komma.",
			chips: [
				[c("subject", "das Heft,"), c("time", "das"), c("plain", "hier liegt")],
				[c("subject", "die Tasche,"), c("time", "die"), c("plain", "hier liegt")],
			],
		},
		{
			kind: "text",
			title: "Unklar? Dann nimm den Namen",
			text: "„Mira winkt Lina, weil sie das Heft gefunden hat.“ Wer hat es gefunden? Mit dem Namen wird es klar.",
			chips: [[c("plain", "weil sie …", "Mira? Lina?")], [c("dative", "weil Lina …", "eindeutig")]],
			leads: true,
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
			"Sätze verknüpfen",
			"Setze die Relativpronomen ein. Schau auf das Wort vor dem Komma.",
			[
				["pen", "Der Stift, ", "subject"],
				["bag", " hier liegt, gehört Jo. Die Tasche, ", "genitive"],
				["book", " am Haken hängt, gehört Mira. Das Heft, ", "dative"],
			],
			[
				["der", "pen", "Es bezieht sich auf „der Stift“."],
				["die", "bag", "Es bezieht sich auf „die Tasche“."],
				["das", "book", "Es bezieht sich auf „das Heft“."],
			],
			"Der Stift, der … Die Tasche, die … Das Heft, das … Alles gut verknüpft.",
			{ tail: " offen daliegt, gehört Lina." },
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
	own: tap(
		"both",
		"Tippe die zwei Personalpronomen an.",
		["Wir", "suchen", "deinen", "Hund.", "Hast", "du", "Leckerli?"],
		[0, 5],
		"„Wir“ und „du“ stehen für Personen. „Deinen“ zeigt, wem der Hund gehört.",
		"Welche Wörter stehen für jemanden?",
	),
	bonus: [
		write(
			"relative",
			"„Mira findet einen Schlüssel. Der Schlüssel ist rostig.“\nMach daraus einen Satz mit einem Relativpronomen. Beginne mit „Mira findet einen Schlüssel“.",
			[
				"Mira findet einen Schlüssel, der rostig ist.",
				"Mira findet einen Schlüssel, welcher rostig ist.",
			],
			"Das Relativpronomen richtet sich nach „der Schlüssel“: „Mira findet einen Schlüssel, der rostig ist.“ Davor steht ein Komma, und das Verb steht am Ende.",
			"Es heißt „der Schlüssel“. Welches kleine Wort knüpft daran an? Denk auch an das Komma.",
		),
		tap(
			"four",
			"In diesem Satz stehen vier Pronomen. Tippe das Demonstrativpronomen und das Relativpronomen an.",
			["Dieses", "Buch,", "das", "auf", "meinem", "Tisch", "liegt,", "gehört", "dir."],
			[0, 2],
			"„Dieses“ weist auf ein bestimmtes Buch hin, und „das“ knüpft an „Buch“ an. „Meinem“ ist ein Possessivpronomen, „dir“ ein Personalpronomen.",
			"Ein Wort zeigt auf etwas. Das andere leitet den Nebensatz ein.",
		),
	],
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
	own: choice(
		"comp",
		"Wie heißt der Komparativ von „warm“?",
		"wärmer",
		["warmer", "am wärmsten"],
		"Aus a wird ä. „Am wärmsten“ ist schon die Höchststufe.",
		"Setz ein: Heute ist es … als gestern.",
	),
	bonus: [
		write(
			"compare",
			"Milo ist 38 cm hoch, Keks 31 cm. Vergleiche die beiden mit dem Adjektiv „klein“. Beginne mit „Keks ist …“.",
			["Keks ist kleiner als Milo."],
			"Es gibt einen Unterschied, also brauchst du den Komparativ und „als“: „Keks ist kleiner als Milo.“",
			"Bei einem Unterschied steht der Komparativ. Welches Wort folgt darauf?",
		),
		choice(
			"order",
			"Ari springt 3,10 m, Mira 3,40 m, Tom 3,10 m. Welche Beschreibung stimmt?",
			"Mira springt am weitesten, Tom springt so weit wie Ari.",
			[
				"Tom springt weiter als Ari, aber Mira springt am weitesten.",
				"Ari springt am weitesten, Mira so weit wie Tom.",
			],
			"3,40 m ist der größte Wert. Tom und Ari haben beide 3,10 m.",
			"Schreib die drei Weiten der Größe nach auf. Welche sind gleich?",
		),
	],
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
	headline: "Heft reist durch fünf Zeiten",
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
			text: "Das Futur I bildest du mit „werden“ und dem Infinitiv.",
			chips: [[c("subject", "Ich"), c("verb", "werde", "finit"), c("plain", "meinen Namen"), c("verb", "schreiben.", "Infinitiv")]],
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
			],
			[
				["wir waren gelaufen", "past", "„Waren“ und Partizip: noch weiter zurück."],
				["sie hatte gelesen", "past", "„Hatte“ und Partizip: noch weiter zurück."],
				["er rief", "then", "Ein einziges Verbwort, und es war gestern."],
				["wir sind gelaufen", "told", "„Sind“ steht im Präsens, dahinter ein Partizip."],
				["sie hat gelesen", "told", "„Hat“ steht im Präsens, dahinter ein Partizip."],
				["du wirst staunen", "next", "Eine Form von „werden“ und ein Infinitiv."],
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
	own: choice(
		"write",
		"Wie heißt das Präteritum von „ich schreibe“?",
		"ich schrieb",
		["ich schreibte", "ich habe geschrieben"],
		"Aus ei wird ie. „Ich habe geschrieben“ ist Perfekt.",
		"Stell „Gestern“ davor, und nimm nur ein Verbwort.",
	),
	bonus: [
		write(
			"before",
			"„Tim kam zu spät, weil er den Bus …“\nErgänze das Verb „verpassen“ im Plusquamperfekt.",
			["verpasst hatte", "Tim kam zu spät, weil er den Bus verpasst hatte."],
			"Es heißt „verpasst hatte“. Erst fuhr der Bus ab, dann kam Tim zu spät. Das Frühere steht im Plusquamperfekt.",
			"Du brauchst das Partizip und „hatte“ oder „war“. Im weil-Satz steht das finite Verb am Ende.",
		),
		order(
			"timeline",
			"Ordne die Sätze nach der Zeit. Was am längsten her ist, kommt zuerst.",
			[
				"Wir hatten Plakate aufgehängt.",
				"Viele Kinder kamen zum Büchertausch.",
				"Wir zählen die übrigen Bücher.",
				"Wir werden sie verschenken.",
			],
			"„Hatten aufgehängt“ steht im Plusquamperfekt und liegt vor „kamen“ im Präteritum. „Zählen“ ist Präsens, und „werden verschenken“ ist Futur I.",
			"Bestimme in jedem Satz die Zeitform. Welche liegt am weitesten zurück?",
		),
	],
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
			text: "Hinten steht das Grundwort. Es bestimmt Bedeutung und Artikel. Vorne grenzt das Bestimmungswort ein.",
			chips: [[c("accusative", "Schul", "Bestimmungswort"), c("dative", "tür", "Grundwort")]],
		},
		{
			kind: "text",
			title: "Auch Adjektive entstehen so",
			text: "„Eis“ und „kalt“ ergeben „eiskalt“. Das Grundwort ist ein Adjektiv, also schreibst du das neue Wort klein.",
			chips: [[c("accusative", "Eis"), c("dative", "kalt"), c("verb", "eiskalt")]],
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
	own: tap(
		"lead",
		"Welche zwei Wörter gehören zur Wortfamilie „fahren“?",
		["Fahrer", "Reise", "Abfahrt", "rasen"],
		[0, 2],
		"Beide enthalten den Stamm „fahr“. „Reise“ und „rasen“ haben nur eine ähnliche Bedeutung.",
		"Such den Stamm „fahr“.",
	),
	bonus: [
		choice(
			"article",
			"Welcher Artikel passt zu „Apfelbaumblatt“?",
			"das, denn hinten steht „Blatt“",
			["der, denn am Anfang steht „Apfel“", "der, denn in der Mitte steht „Baum“"],
			"Auch bei drei Teilen entscheidet der letzte: das Blatt, also das Apfelbaumblatt.",
			"Das Grundwort steht immer an derselben Stelle. An welcher?",
		),
		write(
			"forms",
			"„singen – sang – gesungen“\nBilde genauso die zwei Stammformen, die auf „schwimmen“ folgen. Schreib sie mit einem Komma dazwischen.",
			[
				"schwamm, geschwommen",
				"schwamm – geschwommen",
				"schwamm geschwommen",
				"schwimmen, schwamm, geschwommen",
				"schwimmen – schwamm – geschwommen",
			],
			"„Schwimmen – schwamm – geschwommen“: Der Stammvokal wechselt von i zu a zu o. Das doppelte m bleibt, denn alle drei Vokale sind kurz.",
			"Gestern … ich. Ich bin …",
		),
	],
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
		"Ein einziges Wort ändert die ganze Geschichte. Solche Verbindungswörter heißen Konjunktionen.",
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
			title: "Satzreihe",
			text: "Zwei Hauptsätze nebeneinander. Beide könnten allein stehen. Nach „denn“ bleibt das Verb an seinem Platz.",
			chips: [
				[c("subject", "Lina"), c("verb", "bleibt"), c("plain", "hier,")],
				[c("time", "denn"), c("subject", "es"), c("verb", "regnet.")],
			],
		},
		{
			kind: "text",
			title: "Satzgefüge",
			text: "Ein Hauptsatz mit einem Nebensatz. Im Nebensatz wandert das finite Verb ans Ende. Ein Komma trennt beide.",
			chips: [
				[c("subject", "Lina"), c("verb", "bleibt"), c("plain", "hier,")],
				[c("time", "weil"), c("subject", "es"), c("verb", "regnet.")],
			],
		},
		{
			kind: "text",
			title: "Vorn, hinten, mittendrin",
			text: "Ein Nebensatz kann auch vorne stehen oder eingeschoben sein. Dann steht auf beiden Seiten ein Komma.",
			chips: [
				[c("time", "Weil es regnet,"), c("verb", "bleibt"), c("subject", "Lina hier.")],
				[c("subject", "Lina,"), c("time", "die keinen Schirm hat,"), c("verb", "bleibt"), c("plain", "hier.")],
			],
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
			"Reihe oder Gefüge?",
			"Zwei Hauptsätze oder ein Hauptsatz mit Nebensatz?",
			[
				["row", "Satzreihe", "subject"],
				["web", "Satzgefüge", "genitive"],
			],
			[
				["Es regnet, aber Jo tanzt.", "row", "Beide Teile können allein stehen."],
				["Jo lacht, denn er ist nass.", "row", "Das Verb „ist“ steht nicht am Ende."],
				["Jo lacht, weil er nass ist.", "web", "Das Verb „ist“ steht ganz am Ende."],
				["Wenn es blitzt, gehen wir rein.", "web", "„Wenn es blitzt“ kann nicht allein stehen."],
				["Jo, der nass ist, friert.", "web", "Im Satz steckt ein eingeschobener Nebensatz."],
			],
			"Das Verb am Ende verrät den Nebensatz.",
		),
		mixer(
			"Welche Konjunktion passt?",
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
		"Der Nebensatz steckt mitten im Hauptsatz.",
	],
	own: tap(
		"finite",
		"Tippe die beiden finiten Verben an.",
		["Sami", "friert,", "weil", "er", "keine Jacke", "hat."],
		[1, 5],
		"„Friert“ steht an zweiter Stelle im Hauptsatz, „hat“ am Ende des Nebensatzes.",
		"Eins steht im Hauptsatz, eins ganz am Ende.",
	),
	bonus: [
		write(
			"join",
			"Verbinde die Sätze mit „weil“: „Wir bleiben im Zelt. Es donnert laut.“",
			[
				"Wir bleiben im Zelt, weil es laut donnert.",
				"Weil es laut donnert, bleiben wir im Zelt.",
			],
			"Im Nebensatz steht das finite Verb am Ende: „Wir bleiben im Zelt, weil es laut donnert.“ Ein Komma trennt die beiden Teile.",
			"Prüfe zwei Dinge: Steht das Verb im weil-Satz am Ende? Hast du an das Komma gedacht?",
		),
		choice(
			"relative",
			"Welcher Satz schiebt die Information „Der Weg war steil“ richtig ein?",
			"„Der Weg, der steil war, führte zum See.“",
			[
				"„Der Weg der steil war, führte zum See.“",
				"„Der Weg, der war steil, führte zum See.“",
			],
			"Der Relativsatz endet mit dem Verb und steht zwischen zwei Kommas. Bei „Der Weg der steil war“ fehlt nach „Weg“ das Komma, und bei „der war steil“ steht das Verb nicht am Ende.",
			"Zähle die Kommas. Such danach das Verb im eingeschobenen Satz.",
		),
	],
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
];
