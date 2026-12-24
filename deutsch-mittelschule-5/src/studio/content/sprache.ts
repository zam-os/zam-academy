// Korrektorat, first half: Sprachgebrauch und Sprache untersuchen.
import {
	catBasket,
	fourCases,
	puddle,
	signpost,
	threeDogs,
	threeTimes,
	whoseBook,
	wordMachine,
} from "../scenes/korrektorat";
import type { StudioLesson } from "../types";
import { c, choice, mark, mixer, place, tap } from "./make";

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
			title: "Fachwörter sind genau",
			text: "In Sachfächern sagst du „verdunsten“: Eine Flüssigkeit wird nach und nach gasförmig. „Wasser geht weg“ ist zu ungenau.",
			chips: [[c("plain", "Wasser geht weg", "ungenau"), c("dative", "Wasser verdunstet", "genau")]],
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
			"Fachwort gesucht",
			"Welches Fachwort gehört zu welcher Erklärung?",
			[
				["dry", "Eine Flüssigkeit wird nach und nach gasförmig.", "dative"],
				["ice", "Eis wird flüssig.", "subject"],
				["cold", "Eine Flüssigkeit wird fest, weil es kalt ist.", "time"],
			],
			[
				["verdunsten", "dry", "Das macht eine Pfütze an einem sonnigen Tag."],
				["schmelzen", "ice", "Das macht ein Eiswürfel in der Hand."],
				["gefrieren", "cold", "Das macht ein See im Winter."],
			],
			"Mit Fachwörtern wissen alle ganz genau, was du meinst.",
		),
	],
	tips: [
		"Wer kommt alles zum Schuleingang?",
		"Was muss man wissen, um hinzufinden?",
		"Schließ die Augen. Was siehst du bei diesem Satz?",
	],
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
				"Im Sachbuch steht: „Die Pfütze verdunstet in der Sonne.“ Du kennst das Wort nicht. Was tust du?",
				"Ich schaue auf den Satz und schlage das Wort nach.",
				["Ich lasse das Wort einfach weg.", "Ich denke mir eine Bedeutung aus."],
				"Die Sonne ist schon ein Hinweis. Das Nachschlagewerk gibt dir Sicherheit.",
			),
		],
	},
};

const wortarten: StudioLesson = {
	id: "d5-wortarten",
	scene: "picture",
	picture: catBasket,
	explore: {
		kind: "finds",
		spots: [
			{
				id: "noun",
				x: 400,
				y: 260,
				r: 52,
				label: "Die Katze antippen",
				ask: "das Tier",
				answer: "„Katze“ und „Korb“ sind Nomen. „Die“ ist ein Artikel.",
			},
			{
				id: "verb",
				x: 582,
				y: 226,
				r: 48,
				label: "Die Z-Zeichen über der Katze antippen",
				ask: "was sie tut",
				answer: "„Schläft“ und „liegt“ sind Verben.",
			},
			{
				id: "adj",
				x: 150,
				y: 290,
				r: 52,
				label: "Das Größenmaß neben der Katze antippen",
				ask: "wie sie ist",
				answer: "„Kleine“ ist ein Adjektiv. Es beschreibt die Katze.",
			},
			{
				id: "poss",
				x: 400,
				y: 356,
				r: 44,
				label: "Das Namensschild am Korb antippen",
				ask: "wem der Korb gehört",
				answer: "„Meinem“ ist ein Possessivpronomen: Der Korb gehört mir.",
			},
		],
	},
	finalLook: "0 noun verb adj poss",
	again: "Die Beispielsätze noch einmal lesen",
	headline: "Katze enttarnt sechs Wortarten",
	hook: "Tippe im Bild an, was du siehst. Dann leuchten oben die passenden Wörter auf.",
	found:
		"Jedes Wort hat im Satz eine Aufgabe: benennen, begleiten, beschreiben oder sagen, was geschieht.",
	pieces: [
		{
			kind: "text",
			title: "Nomen und Artikel",
			text: "Nomen benennen Personen, Tiere, Dinge oder Gedanken. Der Artikel begleitet sie und zeigt das Geschlecht: männlich, weiblich oder sächlich.",
			chips: [[c("subject", "der Hund"), c("subject", "die Katze"), c("subject", "das Tor")]],
		},
		{
			kind: "text",
			title: "Verben und Adjektive",
			text: "Verben sagen zum Beispiel, was jemand tut. Adjektive beschreiben, wie jemand oder etwas ist.",
			chips: [
				[c("subject", "Die"), c("accusative", "kleine", "Adjektiv"), c("subject", "Katze"), c("verb", "schläft.", "Verb")],
			],
		},
		{
			kind: "text",
			title: "Zwei Arten Pronomen",
			text: "Personalpronomen stehen für jemanden oder etwas: „sie“ statt „die Katze“. Possessivpronomen zeigen, wem etwas gehört: „mein Korb“.",
			chips: [
				[c("dative", "Sie", "Personal"), c("verb", "liegt"), c("plain", "in"), c("genitive", "meinem", "Possessiv"), c("subject", "Korb.")],
			],
		},
		{
			kind: "text",
			title: "Wörter passen sich an",
			text: "Nomen und ihre Begleiter ändern ihre Form nach Zahl und Fall. Artikel, Adjektiv und Nomen passen immer zusammen.",
			chips: [
				[c("subject", "die kleine Katze", "eine")],
				[c("subject", "die kleinen Katzen", "viele")],
				[c("subject", "mit der kleinen Katze", "Dativ")],
			],
		},
	],
	rounds: [
		place(
			"boxes",
			"Sortiere die Wörter",
			"In welche Schublade gehört jedes Wort?",
			[
				["noun", "Nomen", "subject"],
				["verb", "Verb", "verb"],
				["adj", "Adjektiv", "accusative"],
			],
			[
				["Napf", "noun", "Du kannst „der“ davorsetzen."],
				["Freude", "noun", "Auch ein Gefühl hat einen Namen: „die Freude“."],
				["bellen", "verb", "Das kann ein Hund tun."],
				["springt", "verb", "Das tut gerade jemand."],
				["weich", "adj", "So kann ein Fell sein."],
				["frech", "adj", "So kann eine Katze sein."],
			],
			"Alle Schubladen stimmen. Aufgeräumt!",
		),
		mark(
			"text",
			"Wer steckt hinter dem Wort?",
			"Markiere die vier Pronomen.",
			[
				["Mein", "Ja, Possessivpronomen: Der Hund gehört mir.", true],
				["Hund", "Das ist ein Nomen."],
				["bellt.", "Das ist ein Verb."],
				["Er", "Ja, Personalpronomen: „er“ steht für den Hund.", true],
				["sucht", "Das ist ein Verb."],
				["seinen", "Ja, Possessivpronomen: Es geht um den Ball des Hundes.", true],
				["roten", "Das ist ein Adjektiv."],
				["Ball.", "Das ist ein Nomen."],
				["Ich", "Ja, Personalpronomen: So nenne ich mich selbst.", true],
				["lache.", "Das ist ein Verb."],
			],
			"Zwei Personalpronomen, zwei Possessivpronomen. Alle erwischt!",
		),
		mixer(
			"Bau den Satz fertig",
			"Setze die gesuchte Wortart ein.",
			["0", "0 adj", "0 adj verb", "0 adj verb poss"],
			[
				[
					"Die",
					[
						["schläfrig", "Fast! Vor „Katze“ braucht das Adjektiv eine Endung."],
						["schläfrige", "Ein Adjektiv, und die Endung passt.", true],
					],
					"Katze",
				],
				[
					"Verb:",
					[
						["gähnt", "Ein Verb: Das tut die Katze.", true],
						["müde", "Das ist ein Adjektiv. Gesucht ist, was sie tut."],
					],
				],
				[
					"in",
					[
						["ihrem", "Ein Possessivpronomen: Der Korb gehört der Katze.", true],
						["schnell", "Das ist ein Adjektiv. Gesucht ist, wem der Korb gehört."],
					],
					"Korb.",
				],
			],
			"„Die schläfrige Katze gähnt in ihrem Korb.“ Miau!",
		),
	],
	tips: [
		"Frag: Wie ist die Katze?",
		"Frag: Was macht die Katze?",
		"Such das Wort, das du durch „die Katze“ ersetzen kannst.",
	],
	practice: {
		1: [
			tap(
				"nouns",
				"Tippe die beiden Nomen an.",
				["Der", "Hund", "holt", "den", "nassen", "Ball."],
				[1, 5],
				"„Hund“ und „Ball“ haben einen Artikel: „der Hund“, „der Ball“.",
				"Vor welche Wörter passt „der“, „die“ oder „das“?",
			),
		],
		2: [
			choice(
				"sort",
				"„Unser alter Hund schnarcht.“ Welche Reihenfolge stimmt?",
				"Possessivpronomen, Adjektiv, Nomen, Verb",
				["Personalpronomen, Adjektiv, Nomen, Verb", "Artikel, Verb, Nomen, Adjektiv"],
				"„Unser“ zeigt, wem der Hund gehört. „Alter“ beschreibt ihn, „schnarcht“ sagt, was er tut.",
			),
			choice(
				"idea",
				"Warum ist „Mut“ ein Nomen, obwohl man Mut nicht anfassen kann?",
				"Es benennt einen Gedanken oder ein Gefühl: „der Mut“.",
				["Es beschreibt, wie jemand ist.", "Es sagt, was jemand tut."],
				"Auch Gedanken und Gefühle bekommen Namen. Das Adjektiv dazu heißt „mutig“.",
			),
			tap(
				"wordkind",
				"Tippe das Adjektiv und das Verb an.",
				["Meine", "wilde", "Katze", "jagt", "sie."],
				[1, 3],
				"„Wilde“ beschreibt die Katze, „jagt“ sagt, was sie tut.",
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
	picture: whoseBook,
	explore: {
		kind: "choose",
		options: [
			{ text: "ihr", say: "„Ihr Heft“ ist Miras Heft. „Ihr“ zeigt, wem es gehört." },
			{ text: "Sie", say: "„Sie“ steht für Mira. So muss man den Namen nicht wiederholen." },
			{ text: "du", say: "Mira spricht mit Jo. Mit „du“ ist also Jo gemeint." },
			{ text: "mir", say: "Mira spricht von sich selbst: „mir“ ist Mira. Und Jo hat das Heft!" },
		],
	},
	finalLook: "4",
	again: "Die vier Sätze noch einmal lesen",
	headline: "Heft wieder da: Jo hilft Mira",
	hook: "Wer ist mit den kleinen Wörtern gemeint? Tippe sie an und folge der Spur.",
	found:
		"Pronomen zeigen auf jemanden. Du verstehst sie nur, wenn die Spur eindeutig ist.",
	pieces: [
		{
			kind: "text",
			title: "Personalpronomen",
			text: "Sie stehen für Personen oder Dinge. Ihre Form hängt von der Aufgabe im Satz ab.",
			chips: [
				[c("subject", "Sie", "Wer?"), c("verb", "winkt.")],
				[c("plain", "Ich sehe"), c("accusative", "sie.", "Wen?")],
				[c("plain", "Ich helfe"), c("dative", "ihr.", "Wem?")],
			],
		},
		{
			kind: "text",
			title: "Possessivpronomen",
			text: "Sie zeigen, zu wem etwas gehört. Sie stehen meist direkt vor dem Nomen.",
			chips: [[c("genitive", "mein", "ich"), c("genitive", "dein", "du"), c("genitive", "ihr", "sie"), c("genitive", "unser", "wir")]],
		},
		{
			kind: "text",
			title: "Zwei besondere Pronomen",
			text: "Demonstrativpronomen zeigen auf etwas: „Dieses Heft meine ich.“ Relativpronomen knüpfen einen Nebensatz an: „das Heft, das hier liegt“.",
			chips: [[c("accusative", "dieses Heft", "hinweisen"), c("time", "das Heft, das …", "anknüpfen")]],
		},
		{
			kind: "text",
			title: "Unklar? Dann nimm den Namen",
			text: "„Mira gibt Lea ihr Heft.“ Wessen Heft ist das? Man weiß es nicht. Mit dem Namen wird es klar.",
			chips: [[c("plain", "ihr Heft", "Mira? Lea?")], [c("dative", "Leas Heft", "eindeutig")]],
		},
	],
	rounds: [
		place(
			"boxes",
			"Wer gehört wohin?",
			"Steht das Pronomen für jemanden, oder zeigt es, wem etwas gehört?",
			[
				["person", "Personalpronomen", "dative"],
				["own", "Possessivpronomen", "genitive"],
			],
			[
				["wir", "person", "„Wir lachen.“ Es steht für Personen."],
				["ihm", "person", "„Ich helfe ihm.“ Es steht für eine Person."],
				["mich", "person", "„Siehst du mich?“ Es steht für eine Person."],
				["unser", "own", "„Unser Ball“: Wem gehört er?"],
				["deine", "own", "„Deine Tasche“: Wem gehört sie?"],
				["seine", "own", "„Seine Mütze“: Wem gehört sie?"],
			],
			"Alle Pronomen richtig sortiert.",
		),
		place(
			"line",
			"Tom statt Mira",
			"Jetzt sucht ein Junge sein Heft. Setze die passenden Pronomen ein.",
			[
				["his", "Tom sucht ", "genitive"],
				["he", " Heft. ", "subject"],
				["me", " fragt Jo: „Hilfst du ", "dative"],
				["him", "?“ Jo hilft ", "dative"],
			],
			[
				["sein", "his", "Es geht um Toms Heft."],
				["Er", "he", "Ein Satzanfang. Wer fragt?"],
				["mir", "me", "Tom spricht von sich selbst. Wem soll Jo helfen?"],
				["ihm", "him", "Wem hilft Jo? Dem Jungen."],
			],
			"Aus „ihr“ wird „sein“, aus „sie“ wird „er“. Die Geschichte stimmt.",
			{ tail: "." },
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
		"Setz „Heft“ dahinter: … Heft.",
		"Es geht um Miras eigenes Heft.",
		"Wem hilft Jo? Wen sieht Jo? Hier brauchst du „Wem?“.",
	],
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
				"„Nuri leiht Tom sein Lineal.“ Das Lineal gehört Nuri. Welche Fassung ist eindeutig?",
				"„Nuri leiht Tom das eigene Lineal.“",
				["„Er leiht ihm sein Lineal.“", "„Nuri leiht ihm seins.“"],
				"„Das eigene“ bezieht sich auf Nuri. In den anderen Sätzen bleibt offen, wem das Lineal gehört.",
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
				"Welches Wort zeigt auf etwas Bestimmtes?",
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
	picture: threeTimes,
	explore: {
		kind: "choose",
		options: [
			{ text: "Jetzt gerade", say: "„Ich finde das Heft!“ Es passiert in diesem Moment: Präsens." },
			{ text: "Im Geschichtenbuch", say: "„Gestern fand ich das Heft.“ So steht es in Erzählungen: Präteritum." },
			{ text: "Beim Weitererzählen", say: "„Ich habe das Heft gefunden!“ So erzählst du es Jo: Perfekt." },
		],
	},
	finalLook: "3",
	again: "Die Zeitlinie noch einmal lesen",
	headline: "Gefunden! Ein Heft in drei Zeiten",
	hook: "Mira sucht ihr Heft. Schau dir denselben Fund in drei Zeiten an.",
	found:
		"Dreimal dasselbe Ereignis. Das Verb verrät, ob es jetzt geschieht oder ob davon erzählt wird.",
	pieces: [
		{
			kind: "text",
			title: "Das finite Verb",
			text: "Eine finite Verbform passt zu Person und Zahl. Ändert sich die Person, ändert sich auch das Verb.",
			chips: [[c("subject", "ich"), c("verb", "finde")], [c("subject", "du"), c("verb", "findest")], [c("subject", "wir"), c("verb", "finden")]],
		},
		{
			kind: "text",
			title: "Präsens und Präteritum",
			text: "Präsens: Es geschieht jetzt oder gilt immer. Präteritum: Du liest es oft in geschriebenen Erzählungen.",
			chips: [[c("start", "ich finde", "Präsens"), c("middle", "ich fand", "Präteritum")]],
		},
		{
			kind: "text",
			title: "Perfekt: zwei Teile",
			text: "Das Perfekt brauchst du oft beim mündlichen Erzählen. Es besteht aus „haben“ oder „sein“ und dem Partizip.",
			chips: [
				[c("subject", "Ich"), c("verb", "habe", "finit"), c("accusative", "das Heft"), c("verb", "gefunden.", "Partizip")],
				[c("subject", "Wir"), c("verb", "sind", "finit"), c("verb", "gelaufen.", "Partizip")],
			],
		},
		{
			kind: "text",
			title: "Bleib in deiner Zeit",
			text: "Beginnst du eine Erzählung im Präteritum, dann erzähl auch so weiter. Springen verwirrt.",
			chips: [
				[c("dative", "Ich lief los und fand es.", "passt")],
				[c("plain", "Ich lief los und finde es.", "springt")],
			],
		},
	],
	rounds: [
		place(
			"boxes",
			"Zeitsortierer",
			"Welche Zeitform ist das?",
			[
				["now", "Präsens", "start"],
				["then", "Präteritum", "middle"],
				["told", "Perfekt", "end"],
			],
			[
				["wir laufen", "now", "Das geschieht jetzt."],
				["sie liest", "now", "Das geschieht jetzt."],
				["wir liefen", "then", "Ein Wort, und es war gestern."],
				["er rief", "then", "Ein Wort, und es war gestern."],
				["wir sind gelaufen", "told", "Zähl die Verbteile: Es sind zwei."],
				["sie hat gelesen", "told", "Zähl die Verbteile: Es sind zwei."],
			],
			"Alles in der richtigen Zeit gelandet.",
		),
		place(
			"line",
			"Mal mit „haben“, mal mit „sein“",
			"Mira erzählt Jo von gestern. Setze die fehlenden Teile ein.",
			[
				["am", "Ich ", "verb"],
				["have", " zum Tor gelaufen. Dort ", "verb"],
				["found", " ich mein Heft ", "accusative"],
				["read", ". Dann haben wir darin ", "accusative"],
			],
			[
				["bin", "am", "Bei „gelaufen“ steht eine Form von „sein“."],
				["habe", "have", "Hier fehlt eine Form von „haben“."],
				["gefunden", "found", "Das Partizip von „finden“ gehört hierher."],
				["gelesen", "read", "Das Partizip von „lesen“ gehört hierher."],
			],
			"Bei Bewegungen heißt es oft „sein“, sonst meist „haben“.",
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
		"Welches Wort ändert sich bei „ich“ und „er“?",
		"„Laufen“ gehört zu den Verben, die sich stark ändern.",
		"Das Partizip von „lesen“ beginnt mit „ge-“.",
	],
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
			tap(
				"parts",
				"Tippe die beiden Teile des Prädikats an.",
				["Wir", "haben", "gestern", "ein Eis", "gegessen."],
				[1, 4],
				"„Haben“ ist finit, „gegessen“ ist das Partizip. Zusammen bilden sie das Perfekt.",
			),
			choice(
				"tense",
				"Du schreibst für die Pausenpost eine Gruselgeschichte. Welcher Satz passt am besten?",
				"„Die Tür knarrte, und das Licht ging aus.“",
				["„Die Tür hat geknarrt, und das Licht geht aus.“", "„Die Tür knarrt, und das Licht ging aus.“"],
				"Beide Verben stehen im Präteritum. In den anderen Sätzen springt die Zeit.",
			),
			choice(
				"three",
				"Welche Reihe zeigt Präsens, Präteritum und Perfekt von „kommen“?",
				"wir kommen – wir kamen – wir sind gekommen",
				["wir kommen – wir kommten – wir haben gekommen", "wir kamen – wir kommen – wir sind gekommen"],
				"„Kommen“ bildet das Perfekt mit „sein“, und das Präteritum heißt „kamen“.",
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
			title: "Familie oder Feld?",
			text: "Eine Wortfamilie teilt den Stamm. In den Stammformen kann der Vokal wechseln: lesen, las, gelesen. Ein Wortfeld teilt die Bedeutung.",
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
				"relative",
				"Welcher Satz schiebt die Information „Der Weg war steil“ richtig ein?",
				"„Der Weg, der steil war, führte zum See.“",
				["„Der Weg der steil war führte zum See.“", "„Der Weg, war steil, führte zum See.“"],
				"Der Relativsatz beginnt mit „der“, endet mit dem Verb und steht zwischen zwei Kommas.",
			),
			tap(
				"kinds",
				"Welche zwei Sätze sind Satzreihen?",
				["Mira paddelt, Jo steuert.", "Als es dunkel wurde, kehrten wir um.", "Es war kalt, doch keiner fror.", "Wir sangen, während wir liefen."],
				[0, 2],
				"In beiden stehen zwei Hauptsätze nebeneinander. Bei „als“ und „während“ beginnt ein Nebensatz.",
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
];
