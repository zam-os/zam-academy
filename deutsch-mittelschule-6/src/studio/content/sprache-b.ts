// Wortwerkstatt, zweite Hälfte: Grammatik, Rechtschreiben und Sprachvergleich.
import {
	bagBook,
	dayBowl,
	hyphenCut,
	keyTimes,
	probeLamp,
	readingWeather,
	spotlight,
	threeMedia,
	wordClamp,
	wordPedestal,
} from "../scenes/wortwerkstatt";
import type { StudioLesson } from "../types";
import { c, choice, cuts, mark, mixer, order, place, tap, write } from "./make";

/* ---------- Präpositionen und Fälle ---------- */
const praepositionen: StudioLesson = {
	id: "d6-praepositionen",
	picture: bagBook,
	explore: {
		kind: "words",
		slots: [
			["Mina legt das Buch", "Das Buch liegt"],
			["in", "auf", "neben"],
			["die Tasche", "der Tasche"],
			".",
		],
		goal: "a1 b0 c1",
		say: "Gelegt hat Mina es in die Tasche. Jetzt liegt es in der Tasche.",
		also: {
			"a1 b0 c0": "Fast! Das Buch bewegt sich nicht mehr. Frag jetzt: Wo?",
			"a0 b0 c1": "Hier passt etwas nicht. Wohin legt Mina das Buch?",
			"a1 b1 c1": "Stimmt, aber wenn Mina losläuft, fällt es herunter.",
			"a1 b2 c1": "Stimmt auch. Nur vergisst Mina es dann bestimmt.",
		},
	},
	finalLook: "a1 b0 c1",
	again: "Die fünf Beispielsätze noch einmal lesen",
	headline: "Buch springt in die Tasche und bleibt",
	hook: "Mina legt das Buch in die Tasche. Und danach? Bau den Satz so um, dass das Buch drinliegt.",
	found:
		"Aus „die Tasche“ wurde „der Tasche“. Beim Hinlegen fragst du: Wohin? Beim Liegen fragst du: Wo?",
	pieces: [
		{
			kind: "text",
			title: "Manche sind sich immer sicher",
			text: "„Mit“ verlangt immer den Dativ, „für“ immer den Akkusativ. Solche Präpositionen kannst du einfach lernen.",
			chips: [
				[c("dative", "mit dem kleinen Hund", "mit, bei, von, zu, aus")],
				[c("accusative", "für den kleinen Hund", "für, ohne, durch, gegen, um")],
			],
		},
		{
			kind: "text",
			title: "Manche wechseln",
			text: "„In“, „auf“, „neben“ und „unter“ können beides. Frag nach: Wo? Dativ. Wohin? Akkusativ.",
			chips: [
				[c("dative", "Es liegt auf dem Tisch.", "Wo?")],
				[c("accusative", "Ich lege es auf den Tisch.", "Wohin?")],
			],
		},
		{
			kind: "text",
			title: "Laufen heißt nicht „wohin“",
			text: "„Ich laufe im Park“: Du bist schon dort, also Dativ. „Ich laufe in den Park“: Der Park ist dein Ziel.",
			chips: [
				[c("dative", "im Park", "Wo? Runde für Runde")],
				[c("accusative", "in den Park", "Wohin? von draußen hinein")],
			],
		},
	],
	rounds: [
		place(
			"line",
			"Mina räumt auf",
			"Setze die passende Form ein. Frag jedes Mal: Wo oder wohin?",
			[
				["hang", "Mina hängt die Jacke an ", "accusative"],
				["hung", ". Nun hängt sie an ", "dative"],
				["with", ". Danach geht Mina mit ", "dative"],
				["into", " in ", "accusative"],
			],
			[
				["den Haken", "hang", "Wohin hängt Mina die Jacke?"],
				["dem Haken", "hung", "Wo hängt die Jacke jetzt?"],
				["dem Hund", "with", "„Mit“ hat einen festen Fall: mit wem?"],
				["den Garten", "into", "Wohin geht Mina?"],
			],
			"Aufgeräumt, und jeder Fall hängt am richtigen Haken.",
			{ tail: "." },
		),
		place(
			"boxes",
			"Welcher Fall kommt danach?",
			"Setze zur Probe „der Hund“ dahinter ein.",
			[
				["dat", "immer Dativ", "dative"],
				["acc", "immer Akkusativ", "accusative"],
				["both", "mal so, mal so", "time"],
			],
			[
				["mit", "dat", "Probiere: … dem Hund, … den Hund. Was klingt richtig?"],
				["von", "dat", "Probiere: Das Halsband ist … Hund."],
				["ohne", "acc", "Probiere: Ich gehe … Hund spazieren."],
				["für", "acc", "Probiere: Das Futter ist … Hund."],
				["unter", "both", "Probiere beides: Es liegt …, es kriecht …"],
				["neben", "both", "Probiere beides: Ich sitze …, ich setze mich …"],
			],
			"Die festen kannst du auswendig, bei den anderen fragst du.",
		),
		mark(
			"text",
			"Fünf Präpositionen im Park",
			"Tippe die fünf Präpositionen an. Achtung, Konjunktionen sind keine!",
			[
				["Nach", "Ja: „nach der Schule“.", true],
				["der Schule rennt Mina", "Hier steht keine Präposition."],
				["mit", "Ja: „mit dem Hund“.", true],
				["dem Hund", "Artikel und Nomen."],
				["durch", "Ja: „durch den Park“.", true],
				["den Park,", "Artikel und Nomen."],
				["weil", "Das ist eine Konjunktion. Sie leitet einen Nebensatz ein."],
				["er zappelig ist.", "Pronomen, Adjektiv und Verb."],
				["Unter", "Ja: „unter der Bank“.", true],
				["der Bank liegt ein Ball", "Hier steht keine Präposition."],
				["und", "Das ist eine Konjunktion. Sie verbindet zwei Sätze."],
				["der Hund bellt", "Artikel, Nomen und Verb."],
				["vor", "Ja: „vor Freude“.", true],
				["Freude.", "Das ist ein Nomen."],
			],
			"Fünf gefunden. „Weil“ und „und“ haben dich nicht hereingelegt.",
		),
	],
	tips: [
		"Frag: Mit wem? Nur eine Form gibt darauf eine Antwort.",
		"In welchem Satz bewegt sich das Buch nicht?",
		"Steht hinter „weil“ ein ganzer Satz oder nur eine Wortgruppe?",
	],
	slips: [
		"So hieße es nach „für“ oder wenn es mehrere Hunde wären.",
		"Hinter „mit“ kann nie der Nominativ stehen.",
	],
	jobs: [
		"Schreibe zwei Sätze über den kleinen Hund: mit „mit“ und mit „für“.",
		"Erkläre beide Park-Sätze und ergänze ein Adjektiv.",
	],
	starts: ["Ich spiele mit …", "Ich kaufe … für …", "Im Park: Wo? …"],
	own: write(
		"table",
		"Ergänze den Artikel: „Die Lampe steht auf … Tisch.“ Schreib nur den Artikel.",
		["dem", "dem Tisch", "Die Lampe steht auf dem Tisch."],
		"Wo steht die Lampe? Das ist der Ort, also Dativ: auf dem Tisch.",
		"Bewegt sich die Lampe? Frag: Wo oder wohin?",
	),
	bonus: [
		choice(
			"cat",
			"Satz 1: „Die Katze springt auf dem Bett.“\nSatz 2: „Die Katze springt auf das Bett.“\nWas ist der Unterschied?",
			"In Satz 1 hüpft sie schon oben herum.",
			[
				"In Satz 2 hüpft sie schon oben herum.",
				"Es gibt keinen Unterschied.",
			],
			"„Auf dem Bett“ ist Dativ und nennt den Ort: Dort hüpft die Katze. „Auf das Bett“ ist Akkusativ und nennt das Ziel: Sie springt vom Boden hinauf.",
			"Frag bei jedem Satz: Wo springt sie? Wohin springt sie?",
		),
		write(
			"wall",
			"Setze die Wortgruppe „der hohe Schrank“ richtig ein:\n„Tom schiebt die Kiste unter …“ Schreib die drei Wörter.",
			["den hohen Schrank", "Tom schiebt die Kiste unter den hohen Schrank."],
			"Wohin schiebt Tom die Kiste? Das ist ein Ziel, also Akkusativ: unter den hohen Schrank.",
			"Steht die Kiste schon dort, oder kommt sie erst dorthin?",
		),
	],
};

/* ---------- Vorher und nachher mit Zeitformen ---------- */
const zeitenfolge: StudioLesson = {
	id: "d6-zeitenfolge",
	picture: keyTimes,
	explore: {
		kind: "slide",
		from: "ganz früher",
		to: "morgen",
		label: "Punkt auf dem Zeitstrahl",
		stops: [
			"Ganz zuerst: Ben hatte den Schlüssel verloren.",
			"Danach: Ben fand ihn am Tor.",
			"Heute: Ben erzählt Mina davon.",
			"Morgen: Ben wird ein Namensschild anhängen.",
		],
		goal: 3,
	},
	finalLook: "3",
	again: "Die vier Stationen des Schlüssels noch einmal lesen",
	headline: "Schlüssel reist durch vier Zeiten",
	hook: "Bens Schlüssel war weg! Schieb den Punkt durch die Geschichte und achte auf die Verben.",
	found:
		"Ein Schlüssel, vier Zeitformen: hatte verloren, fand, erzählt, wird anhängen. Das Verb verrät, wo auf dem Zeitstrahl du bist.",
	pieces: [
		{
			kind: "text",
			title: "Die Zeit vor der Vergangenheit",
			text: "Erzählst du im Präteritum und war etwas noch früher, nimmst du das Plusquamperfekt: hatte oder war und Partizip.",
			chips: [
				[c("start", "hatte verloren", "zuerst"), c("middle", "fand", "danach")],
				[c("start", "war gegangen", "zuerst"), c("middle", "klingelte", "danach")],
			],
		},
		{
			kind: "text",
			title: "Der Satz darf falsch herum stehen",
			text: "„Ben fand den Schlüssel, den er verloren hatte.“ Das Finden steht vorne, passiert ist das Verlieren zuerst.",
			chips: [
				[c("middle", "fand", "steht vorne"), c("start", "verloren hatte", "war früher")],
			],
		},
		{
			kind: "text",
			title: "Nach vorne schauen: Futur I",
			text: "Eine Form von „werden“ und die Grundform: „Ich werde kommen.“ Das kann ein Plan sein. Sicher ist es nicht.",
			chips: [
				[c("verb", "wird"), c("end", "anhängen", "Grundform")],
			],
		},
	],
	rounds: [
		place(
			"rows",
			"Welche Zeitform ist das?",
			"Lege die passende Zeitform zu jedem Verb.",
			[
				["pluperfect", "sie hatte gerufen", "start"],
				["past", "sie rief", "middle"],
				["perfect", "sie hat gerufen", "plain"],
				["future", "sie wird rufen", "end"],
			],
			[
				["Plusquamperfekt", "pluperfect", "„Hatte“ und Partizip."],
				["Präteritum", "past", "Ein einziges Wort, vergangen."],
				["Perfekt", "perfect", "„Hat“ und Partizip."],
				["Futur I", "future", "„Wird“ und Grundform."],
			],
			"Vier Formen von „rufen“. Schau immer zuerst auf das kleine Hilfsverb.",
		),
		place(
			"steps",
			"Was war zuerst?",
			"„Als Lea kam, war der Zug schon abgefahren, weil der Schaffner gepfiffen hatte. Lea wird ein Taxi nehmen.“ Ordne nach der Zeit.",
			[
				["a", "zuerst", "start"],
				["b", "dann", "middle"],
				["c", "danach", "middle"],
				["d", "zuletzt", "end"],
			],
			[
				["Der Schaffner pfeift.", "a", "Er pfeift, damit der Zug losfahren kann."],
				["Der Zug fährt ab.", "b", "„War abgefahren“ liegt vor Leas Ankunft."],
				["Lea kommt an.", "c", "Der Zug ist schon weg."],
				["Lea nimmt ein Taxi.", "d", "„Wird nehmen“: Das kommt erst noch."],
			],
			"Im Satz steht Lea ganz vorne, in der Wirklichkeit kam erst der Pfiff.",
		),
		mixer(
			"Bens Nachricht",
			"Wähle die Zeitform, die zur Reihenfolge passt.",
			["0", "1", "2", "3"],
			[
				[
					"Ben fand den Schlüssel am Tor. Vorher",
					[
						["hatte er lange gesucht.", "Das Suchen war früher als das Finden.", true],
						["wird er lange suchen.", "„Vorher“ und Zukunft passen nicht zusammen."],
					],
				],
				[
					"Heute",
					[
						["hatte er Mina davon erzählt.", "Vor welchem Ereignis denn? Es ist heute."],
						["erzählt er Mina davon.", "Präsens für heute.", true],
					],
				],
				[
					"Morgen",
					[
						["wird er ein Schild anhängen.", "„Wird“ und Grundform: Futur I.", true],
						["wurde er ein Schild.", "Armer Ben! Er will es anhängen, nicht sein."],
					],
				],
			],
			"Drei Sätze, drei Zeiten. Und der Schlüssel hat bald ein Schild.",
		),
	],
	tips: [
		"Welches Verb steht im Plusquamperfekt? Das war früher.",
		"Achte auf das Hilfsverb: hat oder hatte?",
		"Futur I braucht eine Grundform. Wo steht eine?",
	],
	slips: [
		"Ben steht im Satz vorne. Aber ist Ben auch zuerst da?",
		"„Hatte gefunden“ zeigt, dass eins früher war.",
	],
	jobs: [
		"Schreibe über Verlust und Fund mit Rückblick.",
		"Schreibe eine Rückblende und einen Plan für morgen.",
	],
	starts: ["Ben fand …", "Vorher hatte …", "Morgen wird …"],
	own: write(
		"form",
		"Setze „essen“ ins Plusquamperfekt: „Bevor wir gingen, … wir Suppe … .“ Schreib die zwei Wörter.",
		["hatten gegessen", "hatten … gegessen", "hatten, gegessen", "Bevor wir gingen, hatten wir Suppe gegessen."],
		"Plusquamperfekt: „hatten“ und das Partizip „gegessen“. Das Essen war vor dem Gehen.",
		"Zuerst das Hilfsverb in der Vergangenheit, dann das Partizip.",
	),
	bonus: [
		choice(
			"scene",
			"A: „Als die Eltern kamen, räumten wir auf.“\nB: „Als die Eltern kamen, hatten wir aufgeräumt.“\nBei welchem Satz sehen die Eltern noch die Unordnung?",
			"bei A",
			["bei B", "bei beiden"],
			"In A geschieht beides gleichzeitig: Ihr räumt gerade erst auf. In B war das Aufräumen schon fertig, bevor die Eltern kamen.",
			"Was war fertig, bevor die Tür aufging?",
		),
		tap(
			"future",
			"In zwei Sätzen steht wirklich Futur I. Welche sind es?",
			[
				"Mila wird Ärztin.",
				"Mila wird morgen schwimmen.",
				"Die Suppe wird kalt.",
				"Wir werden dich besuchen.",
			],
			[1, 3],
			"Futur I braucht „werden“ und eine Grundform: „schwimmen“ und „besuchen“. Bei „Ärztin“ und „kalt“ steht „werden“ allein.",
			"Such neben „werden“ ein Verb in der Grundform.",
		),
	],
};

/* ---------- Aktiv und Passiv ---------- */
const aktivPassiv: StudioLesson = {
	id: "d6-aktiv-passiv",
	picture: spotlight,
	explore: {
		kind: "choose",
		options: [
			{ text: "Zwei Kinder sortieren die Bücher.", say: "Das Licht steht auf den Kindern. Sie tun etwas: Aktiv." },
			{ text: "Die Bücher werden von zwei Kindern sortiert.", say: "Jetzt stehen die Bücher im Licht. Die Kinder ahnst du noch." },
			{ text: "Die Bücher werden sortiert.", say: "Wer hat sortiert? Das bleibt im Dunkeln." },
		],
	},
	finalLook: "2",
	again: "Die drei Sätze über die Bücher noch einmal lesen",
	headline: "Zwei Kinder verschwinden im Dunkeln",
	hook: "Ein Bücherdienst, drei Sätze. Wähle einen aus und schau, wohin der Scheinwerfer leuchtet.",
	found:
		"Es passiert immer dasselbe. Der Satz bestimmt, wer im Licht steht, und ob du die Handelnden überhaupt siehst.",
	pieces: [
		{
			kind: "text",
			title: "So baust du das Passiv",
			text: "Eine Form von „werden“ und das Partizip. Was vorher Akkusativobjekt war, wird jetzt zum Subjekt.",
			leads: true,
			chips: [
				[c("subject", "Mina"), c("verb", "öffnet"), c("accusative", "die Tür.")],
				[c("subject", "Die Tür"), c("verb", "wird"), c("dative", "von Mina"), c("verb", "geöffnet.")],
			],
		},
		{
			kind: "text",
			title: "Nicht mit der Zukunft verwechseln",
			text: "„Werden“ kann beides. Steht am Ende ein Partizip, ist es Passiv. Steht dort die Grundform, ist es Futur I.",
			chips: [
				[c("verb", "werden"), c("fact", "sortiert", "Passiv")],
				[c("verb", "werden"), c("end", "sortieren", "Futur I")],
			],
		},
		{
			kind: "text",
			title: "Wer war's?",
			text: "Bei einer Anleitung ist es egal, wer rührt. Bei einer zerbrochenen Scheibe nicht. Dann nenn die Person.",
			chips: [
				[c("plain", "Der Teig wird gerührt.", "passt")],
				[c("guess", "Die Scheibe wurde eingeworfen.", "von wem?")],
			],
		},
	],
	rounds: [
		place(
			"boxes",
			"Aktiv, Passiv oder Zukunft?",
			"Schau bei „werden“ genau ans Satzende.",
			[
				["active", "Aktiv, jetzt", "subject"],
				["passive", "Passiv", "accusative"],
				["future", "Futur I", "end"],
			],
			[
				["Der Bäcker knetet den Teig.", "active", "Jemand tut etwas, und „werden“ kommt nicht vor."],
				["Tom gießt die Blumen.", "active", "Tom handelt selbst."],
				["Der Teig wird geknetet.", "passive", "„Wird“ und Partizip."],
				["Die Blumen werden gegossen.", "passive", "„Werden“ und Partizip."],
				["Der Bäcker wird Brot backen.", "future", "Am Ende steht die Grundform."],
				["Wir werden dich anrufen.", "future", "Am Ende steht die Grundform."],
			],
			"Das letzte Wort im Satz verrät es.",
		),
		mark(
			"notes",
			"Wer bleibt im Dunkeln?",
			"In drei Meldungen erfährst du nicht, wer gehandelt hat. Finde sie.",
			[
				["Das Fenster wurde eingeworfen.", "Genau: Wer war es?", true],
				["Die Torte wird von Opa geschnitten.", "Hier steht „von Opa“."],
				["Der Ausflug wurde abgesagt.", "Genau: Wer hat das entschieden?", true],
				["Frau Aydin sperrt den Raum auf.", "Die Handelnde ist das Subjekt."],
				["Mein Heft wurde bemalt.", "Genau: Von wem denn?", true],
				["Das Tor wird vom Hausmeister geöffnet.", "Hier steht „vom Hausmeister“."],
			],
			"Drei Täter gesucht! Das Passiv kann ganz schön verschwiegen sein.",
		),
		mixer(
			"Schild und Danke",
			"Wähle, wer im Licht stehen soll.",
			["0", "2", "1", "1"],
			[
				[
					"Aushang zum Ablauf:",
					[
						["Die Bücher werden am Freitag ausgegeben.", "Hier zählt der Vorgang.", true],
						["Die Bücher werden am Freitag ausgeben.", "Die Bücher geben nichts aus. Hier fehlt das Partizip."],
					],
				],
				[
					"Dankeskarte:",
					[
						["Die Kisten wurden geschleppt.", "Und wem dankst du jetzt?"],
						["Elif und Sam haben die Kisten geschleppt.", "Die beiden stehen verdient im Licht.", true],
					],
				],
				[
					"Entschuldigung:",
					[
						["Ich habe die Vase umgestoßen.", "Du sagst, wer es war.", true],
						["Die Vase wurde umgestoßen.", "Das klingt, als wärst du nicht dabei gewesen."],
					],
				],
			],
			"Ablauf: Passiv. Dank und Entschuldigung: Namen nennen.",
		),
	],
	tips: [
		"Such „werden“ mit einem Partizip.",
		"Wer oder was steht im Passivsatz ganz vorne?",
		"Achte auf das kleine Wort „von“.",
	],
	slips: [
		"Am Ende steht die Grundform. Das passiert erst später.",
		"Hier handeln die Kinder selbst. „Werden“ fehlt ganz.",
	],
	jobs: [
		"Forme „Mina öffnet die Tür“ um und nenne das neue Subjekt.",
		"Schreibe einen Aktiv- und einen Passivsatz zur Buchausgabe.",
	],
	starts: ["Die Tür wird …", "Das Subjekt ist jetzt …", "Im Aktiv …"],
	own: write(
		"soup",
		"Forme um, ohne die Person zu nennen: „Lina kocht die Suppe.“",
		["Die Suppe wird gekocht.", "Die Suppe wird gekocht"],
		"„Die Suppe“ wird zum Subjekt, dazu kommen „wird“ und das Partizip „gekocht“. „Von Lina“ darfst du weglassen.",
		"Beginne mit „Die Suppe“ und nimm „wird“.",
	),
	bonus: [
		write(
			"past",
			"Setze ins Präteritum: „Der Schatz wird von Tauchern gefunden.“\nSchreib den ganzen Satz.",
			["Der Schatz wurde von Tauchern gefunden.", "Der Schatz wurde von Tauchern gefunden"],
			"Nur „werden“ ändert sich: Aus „wird“ wird „wurde“. Das Partizip „gefunden“ bleibt.",
			"Welches der zwei Verben zeigt die Zeit an?",
		),
		choice(
			"news",
			"Aus der Schülerzeitung: „Beim Fest wurden 200 Euro verloren.“\nWelche Nachfrage ist hier am wichtigsten?",
			"Wer hatte das Geld bei sich?",
			["Wie sieht ein Euro aus?", "Wie schreibt man „verloren“?"],
			"Das Passiv lässt offen, wer gehandelt hat. Geht es um Verantwortung, gehört diese Information in den Artikel.",
			"Was verschweigt der Passivsatz?",
		),
	],
};

/* ---------- Sätze verknüpfen ---------- */
const satzverknuepfung: StudioLesson = {
	id: "d6-satzverknuepfung",
	picture: readingWeather,
	explore: {
		kind: "choose",
		options: [
			{ text: "Weil es regnet, bleiben wir drinnen.", say: "„Weil“ nennt den Grund." },
			{ text: "Als die Pause begann, holten wir Bücher.", say: "„Als“ nennt einen Zeitpunkt, der schon vorbei ist." },
			{ text: "Wenn es trocken bleibt, lesen wir draußen.", say: "„Wenn“ nennt hier eine Bedingung. Noch ist alles offen." },
		],
	},
	finalLook: "3",
	again: "Die drei Satzpaare noch einmal lesen",
	headline: "Drei kleine Wörter machen das Wetter",
	hook: "Lesen, drinnen oder draußen? Wähle einen Satz und schau, was sich vor dem Fenster ändert.",
	found:
		"Das erste Wort stellt die Weichen: Grund, Zeitpunkt oder Bedingung. Danach steht das Verb am Ende des Nebensatzes.",
	pieces: [
		{
			kind: "text",
			title: "„Als“ oder „wenn“?",
			text: "„Als“ nimmst du für einmal und vorbei. Passiert etwas jedes Mal oder vielleicht erst später, nimmst du „wenn“.",
			chips: [
				[c("time", "Als ich sechs war", "einmal, vorbei")],
				[c("time", "Wenn ich Zeit habe", "immer oder vielleicht")],
			],
		},
		{
			kind: "text",
			title: "Das Verb wandert nach hinten",
			text: "Im Nebensatz steht das gebeugte Verb am Ende. Ein Komma trennt ihn vom Hauptsatz ab.",
			leads: true,
			chips: [
				[c("subject", "Es"), c("verb", "regnet.")],
				[c("plain", "weil"), c("subject", "es"), c("verb", "regnet")],
			],
		},
		{
			kind: "text",
			title: "Was willst du erreichen?",
			text: "Informieren, fragen, auffordern: Dafür gibt es drei Satzarten. Ein „bitte“ macht die Aufforderung freundlich.",
			chips: [
				[c("fact", "Das Buch liegt dort.", "Aussage")],
				[c("time", "Wo liegt das Buch?", "Frage")],
				[c("verb", "Gib mir bitte das Buch!", "Aufforderung")],
			],
		},
	],
	rounds: [
		place(
			"line",
			"Drei Lücken, drei Wörter",
			"Setze „weil“, „als“ und „wenn“ ein.",
			[
				["when", "Gestern erschrak Sam, ", "time"],
				["because", " der Wecker klingelte. Sam ist müde, ", "verb"],
				["if", " das Buch so spannend war. Sam liest heute nur, ", "end"],
			],
			[
				["als", "when", "Das war einmal und ist vorbei."],
				["weil", "because", "Hier kommt der Grund für die Müdigkeit."],
				["wenn", "if", "Das ist eine Bedingung."],
			],
			"Na dann, gute Nacht, Sam!",
			{ tail: " alle Aufgaben fertig sind." },
		),
		place(
			"rows",
			"Was willst du erreichen?",
			"Lege zu jeder Absicht den Satz, der dazu passt.",
			[
				["ask", "Du willst etwas wissen.", "time"],
				["tell", "Du informierst alle.", "fact"],
				["please", "Du bittest höflich.", "dative"],
				["warn", "Du warnst jemanden.", "verb"],
			],
			[
				["Wann fängt die Lesung an?", "ask", "Darauf erwartet man eine Antwort."],
				["Die Lesung beginnt um 10 Uhr.", "tell", "Der Satz stellt etwas fest."],
				["Bring bitte dein Buch mit.", "please", "Achte auf das kleine freundliche Wort."],
				["Halt, die Stufe ist nass!", "warn", "Da muss es schnell gehen."],
			],
			"Vier Absichten, vier Sätze. Keiner lässt sich einfach vertauschen.",
		),
		place(
			"boxes",
			"Grund, Zeit oder Bedingung?",
			"Was sagt der Nebensatz?",
			[
				["reason", "Grund", "genitive"],
				["time", "Zeit", "time"],
				["condition", "Bedingung", "end"],
			],
			[
				["Ich lache, weil du so guckst.", "reason", "Warum lache ich?"],
				["Weil der Bus fehlt, laufen wir.", "reason", "Warum laufen wir?"],
				["Als ich klein war, hatte ich Locken.", "time", "Wann war das?"],
				["Es donnerte, als wir ankamen.", "time", "Wann donnerte es?"],
				["Wenn du hilfst, werden wir fertig.", "condition", "Unter welcher Bedingung?"],
				["Du gewinnst, wenn du triffst.", "condition", "Unter welcher Bedingung?"],
			],
			"Warum? Wann? Unter welcher Bedingung? Drei Fragen genügen.",
		),
	],
	tips: [
		"Welcher Satz lässt offen, ob es überhaupt klappt?",
		"Warum bleiben wir drinnen? Setze jedes Wort einmal ein.",
		"Bei welchem Satz soll jemand etwas tun?",
	],
	slips: [
		"Dieser Satz nennt den Grund. Es regnet ja schon.",
		"Das ist eine Aufforderung, sie knüpft nichts an eine Voraussetzung.",
	],
	jobs: [
		"Verbinde die drei Satzpaare mit „weil“, „als“ und „wenn“.",
		"Schreibe zur Leseaktion Information, Bitte und Bedingung.",
	],
	starts: ["Weil es …", "Als die Pause …", "Wenn es …"],
	own: write(
		"join",
		"Verbinde mit „weil“: „Mia jubelt. Ihr Team gewinnt.“ Beginne mit „Mia jubelt“.",
		["Mia jubelt, weil ihr Team gewinnt.", "Mia jubelt, weil ihr Team gewinnt"],
		"Vor „weil“ steht ein Komma, und das Verb „gewinnt“ rückt ans Ende.",
		"Denk an das Komma und daran, wohin das Verb gehört.",
	),
	bonus: [
		choice(
			"dog",
			"A: „Wenn der Hund bellte, öffnete Opa die Tür.“\nB: „Als der Hund bellte, öffnete Opa die Tür.“\nWas erfährst du nur aus A?",
			"Opa öffnete jedes Mal, wenn der Hund bellte.",
			["Opa öffnete die Tür genau einmal, und der Hund lief hinaus.", "Opa hat gar keinen Hund."],
			"„Wenn“ kann in der Vergangenheit „jedes Mal“ bedeuten. „Als“ erzählt von einem einzigen Mal.",
			"Wie oft geht die Tür in jedem Satz auf?",
		),
		write(
			"turn",
			"Stelle den Nebensatz nach vorne: „Wir grillen, wenn die Sonne scheint.“\nSchreib den ganzen Satz.",
			["Wenn die Sonne scheint, grillen wir.", "Wenn die Sonne scheint, grillen wir"],
			"Der Nebensatz mit „wenn“ steht auf Platz eins. Nach dem Komma folgt sofort das Verb „grillen“, dann „wir“.",
			"Was kommt direkt nach dem Komma: „wir“ oder „grillen“?",
		),
	],
};

/* ---------- Nominalisierung und Höflichkeitsanrede ---------- */
const nominalisierung: StudioLesson = {
	id: "d6-nominalisierung",
	picture: wordPedestal,
	explore: {
		kind: "beats",
		calls: ["„das“ davorstellen", "„leise“ dazwischenschieben", "„etwas neu“ ausprobieren"],
		captions: [
			"„Wir lesen“: Leila tut etwas. Das ist ein Verb, also klein.",
			"„das Lesen“: Mit Begleiter steht das Wort auf dem Podest. Jetzt ist es ein Nomen.",
			"„das leise Lesen“: Das Adjektiv drängt sich dazwischen und bleibt klein.",
			"„etwas Neues“: Auch ein Adjektiv kann zum Nomen werden.",
		],
	},
	finalLook: "2",
	again: "Die drei fehlerhaften Zeilen noch einmal lesen",
	headline: "Verb klettert aufs Podest",
	hook: "„Lesen“, mal klein, mal groß? Stell Begleiter davor und beobachte das Podest.",
	found:
		"Das Wort blieb dasselbe, seine Aufgabe nicht. Mit einem Begleiter wird aus dem Tun ein Nomen.",
	pieces: [
		{
			kind: "text",
			title: "Achte auf die Begleiter",
			text: "„Das“, „beim“, „zum“ und „vom“ enthalten einen Artikel. „Etwas“, „nichts“ und „viel“ wirken genauso.",
			chips: [
				[c("subject", "beim"), c("verb", "Laufen"), c("plain", "bei dem Laufen")],
				[c("subject", "nichts"), c("verb", "Süßes")],
			],
		},
		{
			kind: "text",
			title: "Der Zwischenrufer bleibt klein",
			text: "Steht ein Adjektiv dazwischen, schau weiter nach rechts. Groß wird nur das Wort, zu dem der Begleiter gehört.",
			chips: [
				[c("subject", "beim"), c("plain", "schnellen"), c("verb", "Laufen")],
			],
		},
		{
			kind: "text",
			title: "Sie, Ihnen, Ihr",
			text: "Sprichst du jemanden höflich an, schreibst du „Sie“, „Ihnen“ und „Ihr“ groß. Redest du über andere, bleiben sie klein.",
			chips: [
				[c("fact", "Können Sie mir helfen?", "Anrede")],
				[c("plain", "Lea und Tom sagen, sie kommen.", "über andere")],
			],
		},
	],
	rounds: [
		mark(
			"text",
			"Wer darf aufs Podest?",
			"Markiere die vier Wörter, die groß geschrieben werden müssen.",
			[
				["Nach dem", "Hier steckt nur der Begleiter."],
				["essen", "Ja: „nach dem Essen“ hat einen Artikel.", true],
				["wollen wir", "Verb und Pronomen."],
				["spielen.", "Hier ist „spielen“ ein Verb: Was wollen wir tun?"],
				["Beim", "Hier steckt nur der Begleiter."],
				["lauten", "Das Adjektiv steht dazwischen und bleibt klein."],
				["singen", "Ja: „beim lauten Singen“.", true],
				["bellt der Hund.", "„Bellt“ ist das Verb."],
				["Opa bringt etwas", "Hier steckt nur der Begleiter."],
				["leckeres", "Ja: „etwas Leckeres“.", true],
				["zum", "Hier steckt nur der Begleiter: zu dem."],
				["naschen.", "Ja: „zum Naschen“, also „zu dem Naschen“.", true],
			],
			"Vier Wörter auf dem Podest, und der Hund singt mit.",
		),
		place(
			"boxes",
			"Groß oder klein?",
			"Wie schreibst du das Wort an der Stelle der drei Punkte?",
			[
				["big", "GROSS", "subject"],
				["small", "klein", "plain"],
			],
			[
				["Das … (WARTEN) nervt.", "big", "Davor steht ein Artikel."],
				["Ich mag nichts … (SAURES).", "big", "„Nichts“ ist ein Begleiter."],
				["Vom … (LACHEN) tut mir der Bauch weh.", "big", "„Vom“ heißt „von dem“."],
				["Wir … (WARTEN) auf dich.", "small", "Was tun wir? Das ist ein Verb."],
				["Der Apfel ist … (SAUER).", "small", "Wie ist der Apfel? Ein Adjektiv."],
				["Sie … (LACHEN) laut.", "small", "Was tun sie? Ein Verb."],
			],
			"Dieselben Wörter, einmal mit und einmal ohne Begleiter.",
		),
		mixer(
			"Post an Frau Kaya",
			"Wähle die richtige Schreibung für eine höfliche Mail.",
			["0", "1", "3", "2"],
			[
				[
					"Guten Tag, Frau Kaya, ich möchte",
					[
						["Sie etwas fragen.", "Höfliche Anrede: groß.", true],
						["sie etwas fragen.", "Klein wären andere Leute gemeint."],
					],
				],
				[
					"Beim",
					[
						["lesen habe ich etwas neues entdeckt.", "„Beim“ und „etwas“ sind Begleiter. Was folgt daraus?"],
						["Lesen habe ich etwas Neues entdeckt.", "Beide Wörter stehen auf dem Podest.", true],
					],
				],
				[
					"Darf ich",
					[
						["Ihr Buch ausleihen?", "Das Buch gehört Frau Kaya: groß.", true],
						["ihr Buch ausleihen?", "Klein hieße das: ein Buch von jemand anderem."],
					],
				],
			],
			"So antwortet Frau Kaya bestimmt gern.",
		),
	],
	tips: [
		"Such die zwei Begleiter: „beim“ und „etwas“. Was gehört dazu?",
		"In welchem Satz tut jemand etwas?",
		"Du sprichst Frau Kaya direkt an. Wie schreibst du dann?",
	],
	slips: [
		"„Beim“ und „etwas“ brauchen je ein Nomen.",
		"„Leisen“ beschreibt nur, und „ich“ steht mitten im Satz.",
	],
	jobs: [
		"Verbessere die drei Zeilen und begründe zwei Großschreibungen.",
		"Schreibe eine höfliche Mail mit zwei Nominalisierungen.",
	],
	starts: ["Das Lesen …", "Ich entdecke …", "Können Sie …"],
	own: choice(
		"swim",
		"Welcher Satz ist richtig geschrieben?",
		"Zum Schwimmen brauche ich eine Brille.",
		["Zum schwimmen brauche ich eine Brille.", "Das schwimmen macht mich immer müde."],
		"„Zum“ heißt „zu dem“ und macht „Schwimmen“ zum Nomen. Auch nach dem Artikel „das“ steht es groß. Klein bleibt es in „Wir schwimmen“.",
		"Wo versteckt sich ein Artikel?",
	),
	bonus: [
		choice(
			"polite",
			"Der Trainer schreibt: „Liebe Eltern, bitte holen Sie die Kinder ab, wenn sie fertig sind.“\nWer soll fertig sein?",
			"die Kinder",
			["die Eltern", "der Trainer"],
			"Das große „Sie“ spricht die Eltern an. Das kleine „sie“ steht für die Kinder. Der Anfangsbuchstabe entscheidet hier über den Sinn.",
			"Vergleiche die beiden „sie“ im Satz genau.",
		),
		write(
			"nouns",
			"Schreib richtig ab: „ALLES GUTE UND VIEL SPASS BEIM FEIERN!“",
			["Alles Gute und viel Spaß beim Feiern!", "Alles Gute und viel Spaß beim Feiern"],
			"„Alles“ steht am Satzanfang und begleitet „Gute“. „Spaß“ ist ein Nomen, „Feiern“ wird durch „beim“ dazu. „Viel“ bleibt klein.",
			"Drei Wörter brauchen außer dem Satzanfang einen großen Buchstaben.",
		),
	],
};

/* ---------- das oder dass ---------- */
const dasDass: StudioLesson = {
	id: "d6-das-dass",
	picture: probeLamp,
	explore: {
		kind: "choose",
		options: [
			{ text: "Da_ Heft ist neu.", say: "„Dieses Heft“ passt. Grünes Licht für „das“ mit einem s." },
			{ text: "Ich hoffe, da_ du kommst.", say: "„Dieses du kommst“? Rotes Licht! Also „dass“ mit ss." },
			{ text: "Das Heft, da_ dort liegt, …", say: "„Welches dort liegt“ passt. Grünes Licht, trotz Komma." },
		],
	},
	finalLook: "2",
	again: "Die drei Sätze mit Lücken noch einmal lesen",
	headline: "Maschine sagt Nein zu „dieses du“",
	hook: "Ein s oder zwei? Schick jeden Satz durch die Prüfmaschine und achte auf die Lampe.",
	found:
		"Passt „dieses“, „jenes“ oder „welches“, schreibst du „das“. Passt keins davon, brauchst du „dass“.",
	pieces: [
		{
			kind: "text",
			title: "„dass“ hängt an einem Verb",
			text: "Oft steht davor: ich glaube, hoffe, weiß, sage. Danach kommt „dass“ und ein ganzer Nebensatz.",
			chips: [
				[c("verb", "Ich glaube"), c("plain", ","), c("end", "dass"), c("plain", "es klappt.")],
			],
		},
		{
			kind: "text",
			title: "„das“ hängt an einem Ding",
			text: "Es begleitet ein Nomen oder steht für eines. „Das Heft, das dort liegt“: Beide Male geht es um das Heft.",
			chips: [
				[c("subject", "das"), c("subject", "Heft"), c("plain", ","), c("fact", "das", "welches"), c("plain", "dort liegt")],
			],
		},
		{
			kind: "text",
			title: "Das Komma hilft dir nicht",
			text: "Vor beiden kann ein Komma stehen. Verlass dich nur auf die Ersatzprobe.",
			chips: [
				[c("plain", "…"), c("guess", ", dass"), c("plain", "er lacht")],
				[c("plain", "…"), c("guess", ", das"), c("plain", "lacht")],
			],
		},
	],
	rounds: [
		place(
			"boxes",
			"Bediene die Prüfmaschine",
			"Setze in Gedanken „dieses“ oder „welches“ ein.",
			[
				["das", "das", "fact"],
				["dass", "dass", "end"],
			],
			[
				["… Pferd frisst Heu.", "das", "„Dieses Pferd“?"],
				["Das Lied, … ich mag, ist kurz.", "das", "„Welches ich mag“?"],
				["Kennst du … Spiel?", "das", "„Dieses Spiel“?"],
				["Schön, … du da bist!", "dass", "„Dieses du da bist“?"],
				["Er sagt, … er kommt.", "dass", "„Welches er kommt“?"],
				["Mich freut, … es schneit.", "dass", "„Dieses es schneit“?"],
			],
			"Dreimal grün, dreimal rot. Die Maschine irrt sich nie.",
		),
		place(
			"line",
			"Beide in einem Satz",
			"Fülle die vier Lücken mit „das“ und „dass“.",
			[
				["one", "Ich weiß, ", "end"],
				["two", " ", "fact"],
				["three", " Heft neu ist. Das Fahrrad, ", "fact"],
				["four", " im Hof steht, ist so laut, ", "end"],
			],
			[
				["dass", "one", "Was weiß ich? Hier beginnt der Nebensatz."],
				["das", "two", "„Dieses Heft“ passt."],
				["das", "three", "„Welches im Hof steht“ passt."],
				["dass", "four", "„Welches alle hinschauen“ passt nicht."],
			],
			"Vier Lücken, null Zufall.",
			{ tail: " alle hinschauen." },
		),
		mark(
			"notes",
			"Drei falsche Zettel",
			"Prüfe jeden Zettel. Auf dreien stimmt die Schreibung nicht.",
			[
				["Ich merke, dass du müde bist.", "„Dieses“ passt nicht, also ss. Richtig."],
				["Dass Eis schmilzt schon.", "Genau: „Dieses Eis“ passt, also „Das Eis“.", true],
				["Das Kind, das winkt, ist Ari.", "„Welches winkt“ passt. Richtig."],
				["Schade, das du gehst.", "Genau: „Dieses du gehst“ geht nicht, also „dass“.", true],
				["Das glaube ich dir.", "„Dieses glaube ich dir“ passt. Richtig."],
				["Ein Haus, dass quietscht, ist unheimlich.", "Genau: „Welches quietscht“ passt, also „das“.", true],
			],
			"Alle drei gefunden. Auch das quietschende Haus.",
		),
	],
	tips: [
		"Mach die Probe: Ich hoffe, dieses du kommst?",
		"Setze „dieses“ vor das Heft.",
		"Schau auf die Stelle nach dem Komma. Was steht dort?",
	],
	slips: [
		"Probier es aus: „Ich hoffe, dieses du kommst.“ Klingt das gut?",
		"Nein, nur eine Schreibung besteht die Probe.",
	],
	jobs: [
		"Ergänze alle Lücken und erkläre die letzte Zeile.",
		"Schreibe einen Satz, in dem „dass das“ vorkommt.",
	],
	starts: ["Ich hoffe, …", "Das Heft, …", "„Dass“ leitet hier …"],
	own: write(
		"fill",
		"„Das Tier, … dort schläft, ist ein Igel.“ Welches Wort fehlt? Schreib nur das Wort.",
		["das"],
		"„Das Tier, welches dort schläft“: Die Probe klappt, also „das“ mit einem s. Das Komma ändert daran nichts.",
		"Setze „welches“ ein. Klingt der Satz noch richtig?",
	),
	bonus: [
		write(
			"both",
			"Ergänze die zwei fehlenden Wörter in der richtigen Reihenfolge:\n„Oma findet, … … Bild schief hängt.“",
			["dass das", "Oma findet, dass das Bild schief hängt."],
			"Zuerst „dass“: Es leitet ein, was Oma findet. Dann „das“: „dieses Bild“ passt.",
			"Eins leitet den Nebensatz ein, das andere gehört zum Bild.",
		),
		choice(
			"meaning",
			"A: „Ich glaube das.“\nB: „Ich glaube, dass es klappt.“\nWarum steht in A nur ein s, obwohl auch dort „glaube“ davorsteht?",
			"„Das“ steht für eine Sache, die man glaubt.",
			["Nach „glaube“ steht immer „das“.", "A ist kürzer, darum reicht ein s."],
			"In A kannst du „dieses“ einsetzen: „Ich glaube dieses.“ In B leitet „dass“ einen Nebensatz ein. Das Verb davor allein entscheidet nicht.",
			"Mach in beiden Sätzen die Ersatzprobe.",
		),
	],
};

/* ---------- Getrennt oder zusammen ---------- */
const getrenntZusammen: StudioLesson = {
	id: "d6-getrennt-zusammen",
	picture: wordClamp,
	explore: {
		kind: "choose",
		options: [
			{ text: "Haus + Tür", say: "Klick! Zwei Nomen werden ein neues Ding: die Haustür." },
			{ text: "Rad + fahren", say: "Hier bleibt eine Lücke. „Rad“ ist ein eigenes Nomen, „fahren“ das Verb." },
			{ text: "Fußball + Spiel", say: "Klick! Das Fußballspiel ist wieder ein einziges Ding." },
		],
	},
	finalLook: "2",
	again: "Die vier Sätze mit Rad, Buch, Haustür und Fußball noch einmal lesen",
	headline: "Rad und fahren halten Abstand",
	hook: "Zusammen oder mit Lücke? Schieb die Wortklötze zusammen und schau, ob sie einrasten.",
	found:
		"Nomen und Nomen rasten zu einem neuen Nomen ein. Nomen und Verb behalten meistens ihre Lücke.",
	pieces: [
		{
			kind: "text",
			title: "Erweitern: Passt etwas dazwischen?",
			text: "„Mit dem roten Rad fahren“: Du kannst „Rad“ beschreiben, also ist es ein eigenes Wort. In „Haustür“ passt nichts hinein.",
			chips: [
				[c("subject", "ein"), c("plain", "spannendes"), c("subject", "Buch"), c("verb", "lesen")],
			],
		},
		{
			kind: "text",
			title: "Umstellen: Laufen die Teile auseinander?",
			text: "„Ich fahre gern Rad.“ Verb vorne, Nomen hinten: Die beiden sind zwei Wörter.",
			chips: [
				[c("subject", "Wir"), c("verb", "spielen"), c("plain", "heute"), c("accusative", "Fußball.")],
			],
		},
		{
			kind: "text",
			title: "Aus zwei wird ein Ding",
			text: "Steht ein Artikel vor dem Ganzen, wird es ein Nomen, zusammen und groß: „das Fußballspiel“. Unsicher? Schlag nach.",
			look: "3",
		},
	],
	rounds: [
		place(
			"boxes",
			"Lücke oder keine?",
			"Mach die Probe: Kannst du ein Adjektiv dazwischenschieben?",
			[
				["apart", "zwei Wörter", "verb"],
				["together", "ein Wort", "subject"],
			],
			[
				["Klavier + spielen", "apart", "Probiere: auf dem alten Klavier spielen."],
				["Ball + spielen", "apart", "Probiere: mit dem roten Ball spielen."],
				["Eis + essen", "apart", "Probiere: kaltes Eis essen."],
				["Klavier + Stunde", "together", "Die … dauert lang. Ein Ding?"],
				["Ball + Kleid", "together", "Das … glitzert. Ein Ding?"],
				["Eis + Becher", "together", "Der … schmilzt. Ein Ding?"],
			],
			"Mit Verb: Lücke. Mit Nomen: ein neues Ding.",
		),
		place(
			"line",
			"Ein sportlicher Samstag",
			"Setze die richtige Schreibung ein.",
			[
				["verb", "Mia will heute ", "verb"],
				["noun", ". Danach beginnt das ", "subject"],
				["bike", ". Sam kann schon ", "verb"],
				["path", ", aber nur auf dem ", "subject"],
			],
			[
				["Fußball spielen", "verb", "Was will Mia tun?"],
				["Fußballspiel", "noun", "Davor steht ein Artikel."],
				["Rad fahren", "bike", "Was kann Sam?"],
				["Radweg", "path", "Hier ist ein Ding gemeint, ein Weg."],
			],
			"Mal tun, mal Ding. Alle vier sitzen.",
			{ tail: "." },
		),
		mark(
			"notes",
			"Drei Zettel mit falschen Lücken",
			"Auf drei Zetteln ist die Lücke falsch gesetzt. Finde sie.",
			[
				["Wir wollen Tee trinken.", "Nomen und Verb: Lücke. Richtig."],
				["Die Haus Tür quietscht.", "Genau: Ein Ding, also „Haustür“.", true],
				["Opa liest Zeitung.", "Zwei Wörter, richtig."],
				["Ich möchte buchlesen.", "Genau: „ein Buch lesen“, das sind einzelne Wörter.", true],
				["Der Teebeutel ist nass.", "Ein Ding, richtig zusammen."],
				["Wo ist mein Regen Schirm?", "Genau: Ein Ding, also „Regenschirm“.", true],
			],
			"Drei Lücken in Ordnung gebracht.",
		),
	],
	tips: [
		"Mach die Probe: mit dem roten Rad … Ist „Rad“ ein eigenes Wort?",
		"Bei welcher Verbindung kommt ein einziges Ding heraus?",
		"Proben helfen oft, aber nicht immer. Wo findest du Sicherheit?",
	],
	slips: [
		"Du kannst „mit dem roten Rad fahren“ sagen. Also gehört eine Lücke hinein.",
		"Die Lücke stimmt. Aber „fahren“ ist hier das Verb.",
	],
	jobs: [
		"Erweitere „Rad fahren“ und bestimme das Grundwort von „Haustür“.",
		"Vergleiche „Fußball spielen“ und „Fußballspiel“ in zwei Sätzen.",
	],
	starts: ["Ich fahre mit …", "In „Haustür“ ist das Grundwort …", "Wir spielen …"],
	own: write(
		"song",
		"Schreib richtig: „Beim Fest wollen wir (LIEDERSINGEN).“ Nur das, was in der Klammer steht.",
		["Lieder singen"],
		"„Schöne Lieder singen“: Du kannst „Lieder“ beschreiben. Nomen groß, Verb klein, dazwischen eine Lücke.",
		"Kannst du „schöne“ davorsetzen? Dann ist es ein eigenes Nomen.",
	),
	bonus: [
		choice(
			"noun",
			"„Das Radfahren macht Spaß.“\nWarum schreibt man hier zusammen, aber in „Ich will Rad fahren“ getrennt?",
			"Der Artikel macht die ganze Verbindung zum Nomen.",
			["Am Satzanfang schreibt man immer zusammen.", "Beides ist falsch, richtig ist nur klein: „radfahren“."],
			"„Das“ begleitet die ganze Tätigkeit. So wird aus „Rad fahren“ ein einziges Nomen: „das Radfahren“. Ohne Artikel bleiben es Nomen und Verb.",
			"Welches kleine Wort steht nur im ersten Satz davor?",
		),
		tap(
			"check",
			"Bei zwei Wörtern reichen die Proben nicht, du musst nachschlagen, denn das Nomen ist verblasst. Welche könnte man nicht mit einem Adjektiv erweitern?",
			["teilnehmen", "Tee trinken", "stattfinden", "Karten spielen"],
			[0, 2],
			"„Großen Teil nehmen“ und „große Statt finden“ ergeben keinen Sinn. Hier ist das Nomen verblasst, man schreibt klein und zusammen. „Heißen Tee trinken“ und „neue Karten spielen“ gehen.",
			"Schiebe bei jedem Wort ein Adjektiv ein und lies laut.",
		),
	],
};

/* ---------- Worttrennung ---------- */
const worttrennung: StudioLesson = {
	id: "d6-worttrennung",
	picture: hyphenCut,
	explore: {
		kind: "slide",
		from: "links",
		to: "rechts",
		label: "Platz der Schere",
		stops: [
			"H-äuser: Nein, „H“ allein kann niemand sprechen.",
			"Hä-user: Nein, du zerreißt das äu.",
			"Häu-ser: Schnipp! Das äu bleibt heil, und jede Silbe lässt sich sprechen.",
			"Häus-er: Klatsch einmal mit. Das s gehört zur zweiten Silbe.",
		],
		goal: 2,
	},
	finalLook: "2",
	again: "Die sechs Wörter an der Trennwand noch einmal lesen",
	headline: "Häuser sauber in zwei Teile zerlegt",
	hook: "Wo darf die Schere das Wort „Häuser“ trennen? Schieb sie an die richtige Stelle.",
	found:
		"Vier Stellen, nur ein guter Schnitt. Sprich langsam und klatsche, dann hörst du die Grenze.",
	pieces: [
		{
			kind: "text",
			title: "Diese Teams bleiben zusammen",
			text: "ei, au, eu, äu, ch, sch und ck gehören fest zusammen. Auch am Zeilenende darfst du sie nicht zerschneiden.",
			chips: [
				[c("genitive", "ba-cken"), c("genitive", "wa-schen"), c("genitive", "Häu-ser")],
			],
		},
		{
			kind: "text",
			title: "Kein Buchstabe allein",
			text: "Ein einzelner Vokal darf nicht allein in einer Zeile stehen. „Abend“ und „Ofen“ trennst du deshalb gar nicht.",
			chips: [
				[c("guess", "A-bend", "nein"), c("guess", "O-fen", "nein")],
			],
		},
		{
			kind: "text",
			title: "See und Seen",
			text: "„See“ hat eine Silbe, da gibt es nichts zu trennen. „Seen“ sprichst du mit zwei: Se-en.",
			chips: [
				[c("start", "See", "1 Silbe"), c("end", "Se-en", "2 Silben")],
			],
		},
	],
	rounds: [
		mark(
			"cut",
			"Schneide an der richtigen Stelle",
			"Tippe auf den Buchstaben, nach dem du trennst. Jedes Wort hat eine Trennstelle.",
			cuts([
				["We-cker", "We-cker: ck bleibt zusammen.", "Das ck darf nicht zerrissen werden und kommt in die neue Zeile."],
				["Freu-de", "Freu-de: eu bleibt zusammen.", "Klatsch das Wort: Freu … de."],
				["Ta-sche", "Ta-sche: sch bleibt zusammen.", "Das sch darf nicht zerrissen werden und kommt in die neue Zeile."],
			]),
			"Drei Schnitte, und kein Team wurde zerrissen.",
		),
		place(
			"boxes",
			"Trennbar oder nicht?",
			"Klatsche das Wort und achte auf einzelne Vokale.",
			[
				["yes", "trennbar", "fact"],
				["no", "nicht trennbar", "guess"],
			],
			[
				["Leiter", "yes", "Lei … ter: zwei Silben, kein Buchstabe allein."],
				["Feen", "yes", "Fe … en: wie bei „Seen“."],
				["Zucker", "yes", "Zu … cker: Das ck bleibt zusammen."],
				["Esel", "no", "Vorne stünde nur ein E."],
				["Schnee", "no", "Wie viele Silben hörst du?"],
				["Igel", "no", "Vorne stünde nur ein I."],
			],
			"Esel und Igel bleiben ganz. Tierschutz am Zeilenende!",
		),
		mark(
			"notes",
			"Kaputte Zeilenenden",
			"Drei Trennungen sind falsch. Finde sie.",
			[
				["Mäu-se", "Das äu bleibt heil. Richtig."],
				["Kuc-hen", "Genau: ch gehört zusammen, also „Ku-chen“.", true],
				["Win-ter", "Zwischen n und t: richtig."],
				["Sc-hule", "Genau: sch gehört zusammen, also „Schu-le“.", true],
				["Ide-en", "Zwei gleiche Vokale, aber eine echte Silbengrenze. Richtig."],
				["U-hu", "Genau: Das U stünde allein. „Uhu“ trennt man nicht.", true],
			],
			"Der Uhu ist wieder in einem Stück.",
		),
	],
	tips: [
		"Klatsche „Seen“ und „See“. Welches hat zwei Silben?",
		"Stell dir vor, am Zeilenende steht nur ein einziges A.",
		"Welche zwei Buchstaben stehen für einen einzigen Laut?",
	],
	slips: [
		"„See“ hat nur eine Silbe, und das e stünde allein.",
		"Dann steht ein A ganz allein am Zeilenende.",
	],
	jobs: [
		"Notiere für alle sechs Wörter, ob und wo du trennst.",
		"Berichtige drei falsche Trennungen und nenne die Gründe.",
	],
	starts: ["Abend: …", "Häuser: …", "„See“ trennt man nicht, weil …"],
	own: write(
		"kitchen",
		"Trenne das Wort „Küche“ mit einem Bindestrich.",
		["Kü-che", "die Kü-che"],
		"Das ch steht für einen Laut und bleibt zusammen: Kü-che.",
		"Welche zwei Buchstaben dürfen nicht getrennt werden?",
	),
	bonus: [
		write(
			"long",
			"Trenne das Wort „Abendessen“ an allen erlaubten Stellen.\nBenutze Bindestriche.",
			["Abend-es-sen"],
			"Zuerst zwischen den beiden Wörtern: Abend-essen. „Essen“ wird Es-sen. Das A am Anfang darf nicht allein stehen, deshalb bleibt „Abend“ ganz.",
			"Zerlege zuerst in zwei Wörter. Welches davon darfst du noch trennen?",
		),
		choice(
			"funny",
			"In einer Zeitung steht am Zeilenende „Blumento-“ und in der nächsten Zeile „pferde“.\nWelche Trennung wäre richtig gewesen?",
			"Blumentopf-erde",
			["Blumentop-ferde", "Blumentopfe-rde"],
			"Das Wort besteht aus „Blumentopf“ und „Erde“. Zusammengesetzte Wörter trennst du an der Naht. Von Pferden war nie die Rede.",
			"Aus welchen zwei Wörtern ist das lange Wort gebaut?",
		),
	],
};

/* ---------- Medien vergleichen ---------- */
const medienvergleich: StudioLesson = {
	id: "d6-medienvergleich",
	picture: threeMedia,
	explore: {
		kind: "choose",
		options: [
			{ text: "Hörbeitrag A", say: "Zwei schwere Nomen, und niemand tut etwas. Tom muss zweimal hinhören." },
			{ text: "Film B", say: "Du siehst die Schritte und hörst sie. „Zuerst“ und „danach“ ordnen sie." },
			{ text: "Flyer C", say: "Kein Erklären, nur ein Aufruf. Tom holt gleich sein Buch." },
		],
	},
	finalLook: "2",
	again: "Hörbeitrag, Drehbuch und Flyer noch einmal lesen",
	headline: "Tom versteht im Radio nur Bahnhof",
	hook: "Dreimal geht es um dieselbe Büchersammlung. Wähle ein Medium und beobachte Tom.",
	found:
		"Gleiche Aktion, dreimal andere Sprache. Es kommt darauf an, ob man hört, sieht oder mitmachen soll.",
	pieces: [
		{
			kind: "text",
			title: "Nomen drücken, Verben tragen",
			text: "„Nach der Sammlung erfolgt die Sortierung“ hat viele Nomen. „Wir sammeln und sortieren“ zeigt, wer was tut.",
			leads: true,
			chips: [
				[c("guess", "die Sortierung erfolgt", "schwer")],
				[c("fact", "wir sortieren", "leicht")],
			],
		},
		{
			kind: "text",
			title: "Ohren haben keine Augen",
			text: "Im Hörbeitrag muss die Sprache alles leisten. Im Film zeigt das Bild einen Teil, dann darf der Text kürzer sein.",
			look: "2",
		},
		{
			kind: "text",
			title: "Frag nach der Absicht",
			text: "Will der Beitrag informieren, unterhalten oder dich zu etwas bewegen? Aufforderungen verraten es schnell.",
			chips: [
				[c("fact", "Danach ordnen wir sie.", "informieren")],
				[c("verb", "Mach mit!", "bewegen")],
			],
		},
	],
	rounds: [
		place(
			"boxes",
			"Hören, sehen oder mitmachen?",
			"Zu welchem Medium passt der Satz am besten?",
			[
				["radio", "Hörbeitrag", "time"],
				["film", "Film", "place"],
				["flyer", "Flyer", "verb"],
			],
			[
				["Stellt euch einen Raum vor, groß wie eine Turnhalle.", "radio", "Wer muss sich etwas vorstellen, weil es kein Bild gibt?"],
				["Hört ihr das Rascheln? Das sind die Bücherkisten.", "radio", "Hier hilft ein Geräusch."],
				["So wie hier im Bild legt ihr die Bücher ab.", "film", "Hier wird etwas gezeigt."],
				["Achtet auf die rote Kiste links.", "film", "Man muss sie sehen können."],
				["Komm am Freitag in die Aula!", "flyer", "Eine kurze Aufforderung mit Zeit und Ort."],
				["Bring ein Buch, nimm ein Buch!", "flyer", "Kurz, knackig, zum Mitmachen."],
			],
			"Jedes Medium hat seine eigene Stärke.",
		),
		place(
			"rows",
			"Aus schwer mach leicht",
			"Lege zu jedem steifen Wortpaar den Satz fürs Radio.",
			[
				["arrive", "Anlieferung am Montag", "guess"],
				["check", "Prüfung der Bücher", "guess"],
				["open", "Öffnung um 8 Uhr", "guess"],
				["thanks", "Beachtung der Regeln", "guess"],
			],
			[
				["Am Montag bringen wir die Kisten.", "arrive", "Welches Verb steckt in „Anlieferung“?"],
				["Wir sehen uns jedes Buch an.", "check", "Was tut man bei einer Prüfung?"],
				["Um 8 Uhr machen wir auf.", "open", "Welches Verb steckt in „Öffnung“?"],
				["Haltet euch bitte an die Regeln.", "thanks", "Wer soll etwas beachten?"],
			],
			"Viermal ein Nomen aufgeweckt und in ein Verb verwandelt.",
		),
		mixer(
			"Dein Hörbeitrag",
			"Mach aus A einen Beitrag, den Tom sofort versteht.",
			["1", "0", "2", "3"],
			[
				[
					"Einstieg:",
					[
						["Wir sammeln Bücher in der Aula.", "Wer, was, wo: alles klar.", true],
						["Die Durchführung der Sammlung erfolgt.", "Wer sammelt was? Das hört man nicht."],
					],
				],
				[
					"Schritte:",
					[
						["Wie ihr seht, sortieren wir jetzt.", "Im Radio sieht niemand etwas."],
						["Danach sortieren wir sie nach Themen.", "„Danach“ zeigt die Reihenfolge.", true],
					],
				],
				[
					"Schluss:",
					[
						["Macht mit und bringt ein Buch!", "Ein klarer Aufruf.", true],
						["Um Mitwirkung wird gebeten.", "Fühlst du dich da angesprochen?"],
					],
				],
			],
			"Tom hat verstanden und ist schon unterwegs.",
		),
	],
	tips: [
		"Bei welchem Satz erfährst du, wer etwas tut?",
		"Such die Sätze mit Ausrufezeichen.",
		"Was kann ein Bild vom Sortiertisch zeigen?",
	],
	slips: [
		"Zähl die Nomen in Hörbeitrag A. Hat Tom ihn leicht verstanden?",
		"Um Beweise geht es hier nicht. Vergleiche die Sprache.",
	],
	jobs: [
		"Vergleiche A und B mit je einem Sprachmerkmal.",
		"Schreibe einen Hörtext und zwei Ideen für Bild und Ton.",
	],
	starts: ["A verwendet …", "B sagt „wir“ und …", "Zuerst zeigt das Bild …"],
	own: choice(
		"noun",
		"Welcher Satz ist beim Zuhören am leichtesten?",
		"Wir backen den Kuchen und verkaufen ihn.",
		["Das Backen und der Verkauf des Kuchens werden durchgeführt.", "Nach Herstellung erfolgt der Kuchenverkauf."],
		"Zwei Verben, und du weißt, wer etwas tut. Die anderen Sätze verstecken die Handlung in Nomen.",
		"Welcher Satz sagt, wer backt?",
	),
	bonus: [
		choice(
			"mix",
			"Ein Video zeigt gesunde Snacks und erklärt sie. Am Ende heißt es: „Kauft jetzt den Knusperriegel von Mampf!“\nWelche Absicht steckt dahinter?",
			"Es will auch verkaufen, nicht nur informieren.",
			["Es will nur informieren, denn es erklärt etwas.", "Es will nur unterhalten, denn es ist ein Video."],
			"Der Aufruf am Schluss verrät die Werbung. Ein Beitrag kann mehrere Absichten haben, deshalb lohnt sich der Blick bis zum Ende.",
			"Was sollst du am Ende tun?",
		),
		write(
			"verb",
			"Mach den Satz lebendig: „Die Reinigung des Raumes erfolgt durch uns.“\nBeginne mit „Wir“ und nimm das passende Verb.",
			["Wir reinigen den Raum.", "Wir reinigen den Raum"],
			"In „Reinigung“ steckt „reinigen“. „Durch uns“ wird zum Subjekt „wir“, „des Raumes“ wird zum Akkusativobjekt.",
			"Welches Verb steckt in „Reinigung“?",
		),
	],
};

/* ---------- Fachbegriffe und Grußformeln ---------- */
const sprachen: StudioLesson = {
	id: "d6-sprachen",
	picture: dayBowl,
	explore: {
		kind: "slide",
		from: "Morgen",
		to: "Abend",
		label: "Tageszeit",
		stops: [
			"Morgens: „Guten Morgen“ und „Good morning“. Die Schale ist voll.",
			"Mittags: Im Deutschen „Guten Tag“, im Englischen „Good afternoon“. Das Wasser verdunstet.",
			"Abends: „Guten Abend“ und „Good evening“. Die Schale ist leer.",
		],
		goal: 2,
	},
	finalLook: "2",
	again: "Die Beispiele aus Sachfach, Deutsch und Englisch noch einmal lesen",
	headline: "Wasser weg, Gruß gewechselt",
	hook: "Eine Schale Wasser am Fenster. Schieb den Tag voran und achte auf Wasser und Grüße.",
	found:
		"Das Wasser ist nicht weggelaufen, es ist verdunstet. Und zu jeder Tageszeit passte ein anderer Gruß.",
	pieces: [
		{
			kind: "text",
			title: "Ein Fachwort ist genau",
			text: "„Verdunsten“ heißt: Eine Flüssigkeit wird nach und nach gasförmig. „Weggehen“ sagt nicht, was mit dem Wasser passiert.",
			leads: true,
			chips: [
				[c("guess", "Das Wasser geht weg.", "ungenau")],
				[c("fact", "Das Wasser verdunstet.", "Fachwort")],
			],
		},
		{
			kind: "text",
			title: "Gleiche Aufgabe, anderes Wort",
			text: "„Guten Morgen“ und „Good morning“ begrüßen beide am Morgen. Klang und Schreibung sind verschieden.",
			chips: [
				[c("subject", "Guten Morgen", "Deutsch"), c("time", "Good morning", "Englisch")],
			],
		},
		{
			kind: "text",
			title: "Nicht Wort für Wort",
			text: "Mittags sagt man im Deutschen „Guten Tag“, im Englischen „Good afternoon“. Frag nach, statt Wörter einzeln zu tauschen.",
			look: "1",
		},
	],
	rounds: [
		place(
			"rows",
			"Fachwort und Erklärung",
			"Lege zu jedem Fachwort die passende Erklärung.",
			[
				["evaporate", "verdunsten", "place"],
				["melt", "schmelzen", "time"],
				["freeze", "gefrieren", "subject"],
				["dissolve", "sich lösen", "accusative"],
			],
			[
				["Eine Flüssigkeit wird langsam gasförmig.", "evaporate", "Denk an die Schale am Fenster."],
				["Etwas Festes wird flüssig.", "melt", "Denk an Eis in der Sonne."],
				["Eine Flüssigkeit wird fest.", "freeze", "Denk an eine Pfütze im Winter."],
				["Zucker verteilt sich im Tee.", "dissolve", "Denk ans Umrühren."],
			],
			"Vier genaue Wörter statt viermal „weg“.",
		),
		place(
			"boxes",
			"Wer bekommt welchen Gruß?",
			"Sortiere nach Person und Situation.",
			[
				["friend", "zu Freunden", "subject"],
				["formal", "zur neuen Lehrerin", "place"],
			],
			[
				["Hi, Jo!", "friend", "Kurz und locker."],
				["Na, alles klar?", "friend", "So redest du mit Leuten, die du gut kennst."],
				["Hey, ihr zwei!", "friend", "Locker, für die Clique."],
				["Guten Morgen, Frau Kaya.", "formal", "Mit Anrede und Namen."],
				["Good morning, Ms Brown.", "formal", "Auch im Englischen höflich."],
				["Auf Wiedersehen, Frau Kaya.", "formal", "Ein höflicher Abschied."],
			],
			"Höflich geht in jeder Sprache.",
		),
		mark(
			"notes",
			"Vorschnelle Schlüsse",
			"Drei Aussagen über Sprachen gehen zu weit. Finde sie.",
			[
				["„Good evening“ sagt man am Abend.", "Das stimmt."],
				["Alle Sprachen haben gleich viele Grüße.", "Genau: Das müsste man erst prüfen.", true],
				["„Hi“ passt besser zu Freunden als zu Fremden.", "Das passt meistens so."],
				["Wer zwei Sprachen spricht, kennt jeden Gruß.", "Genau: Niemand muss alles wissen.", true],
				["Man kann nachfragen, was ein Gruß bedeutet.", "Eine gute Idee."],
				["Jeden Gruß kann man Wort für Wort übersetzen.", "Genau: Denk an „Good afternoon“.", true],
			],
			"Fragen ist besser als raten.",
		),
	],
	tips: [
		"Wo ist das Wasser geblieben? Denk an die Schale am Fenster.",
		"Du kennst die Lehrkraft noch nicht. Was klingt höflich?",
		"Wann benutzt man die beiden Grüße?",
	],
	slips: [
		"Dafür müsste es sehr kalt sein. Dann heißt es „gefrieren“.",
		"Einfach verschwunden ist es nicht. Was wurde aus dem Wasser?",
	],
	jobs: [
		"Erkläre „verdunsten“ und vergleiche zwei Grüße.",
		"Plane eine Sammlung von Begrüßungen mit einer Prüffrage.",
	],
	starts: ["Beim Verdunsten …", "Beide Grüße …", "Sprache: … Situation: …"],
	own: choice(
		"laundry",
		"Nasse Wäsche hängt in der Sonne und trocknet. Welches Fachwort erklärt das?",
		"verdunsten",
		["schmelzen", "gefrieren"],
		"Das Wasser im Stoff wird nach und nach gasförmig. Schmelzen würde Eis, gefrieren würde Wasser bei Kälte.",
		"Was geschieht mit dem Wasser im Stoff?",
	),
	bonus: [
		choice(
			"friend",
			"„Handy“ heißt auf Englisch „mobile phone“. Das englische Wort „handy“ bedeutet „praktisch“.\nWas zeigt das Beispiel?",
			"Gleich aussehende Wörter können Verschiedenes bedeuten.",
			["Englische Wörter bedeuten immer dasselbe wie deutsche.", "Im Englischen gibt es kein Wort für Handy."],
			"Solche Wörter heißen „falsche Freunde“. Sie sehen gleich aus, meinen aber etwas anderes. Deshalb lohnt sich das Nachschlagen.",
			"Vergleiche Aussehen und Bedeutung getrennt.",
		),
		order(
			"explain",
			"Erkläre ein Fachwort. Bringe die Schritte in eine sinnvolle Reihenfolge.",
			[
				"Das Wort im Text finden",
				"Den Satz darum herum lesen",
				"Die Bedeutung nachschlagen",
				"Mit eigenen Worten erklären",
			],
			"Zuerst Wort und Umgebung, dann das Nachschlagen. Erst wenn du die passende Bedeutung kennst, kannst du sie selbst erklären.",
			"Was brauchst du, bevor du nachschlägst? Und was kommt ganz am Schluss?",
		),
	],
};

export const SPRACHE_B: StudioLesson[] = [
	praepositionen,
	zeitenfolge,
	aktivPassiv,
	satzverknuepfung,
	nominalisierung,
	dasDass,
	getrenntZusammen,
	worttrennung,
	medienvergleich,
	sprachen,
];
