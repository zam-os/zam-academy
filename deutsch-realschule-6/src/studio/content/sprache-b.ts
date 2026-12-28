// Wortwerft, zweite Hälfte: genauer sagen, richtig schreiben, Zeichen setzen.
import {
	letterCrane,
	testHatches,
	toolWall,
	whichBoat,
	whoSnores,
	wordMachine,
} from "../scenes/wortwerft-b";
import type { StudioLesson } from "../types";
import { c, choice, mark, mixer, place, talk, tap, write } from "./make";

/* ---------- Relativsätze ---------- */
const relativsaetze: StudioLesson = {
	id: "d6-relativsaetze",
	picture: whichBoat,
	explore: {
		kind: "beats",
		calls: ["Sag „kleine“ dazu", "Sag „mit dem roten Segel“ dazu", "Häng „das Ben gebaut hat“ an"],
		captions: [
			"„Hol das Boot!“ Aber welches? Fünf liegen da.",
			"Die beiden großen sind raus. Drei bleiben.",
			"Das blaue Segel fällt auch weg. Zwei bleiben.",
			"Eins! Am Segel steht ein B für Ben.",
		],
	},
	finalLook: "3",
	again: "Das richtige Boot noch einmal suchen",
	headline: "Welches Boot meinst du?",
	hook: "„Hol das Boot!“, ruft Elif. Fünf liegen da. Mach den Auftrag genauer, bis nur eins übrig bleibt.",
	found:
		"Ein Adjektiv, eine Wortgruppe, ein ganzer Satz: Jeder Zusatz hat Boote aussortiert. Solche Zusätze heißen Attribute.",
	pieces: [
		{
			kind: "text",
			title: "Attribute gehören zum Nomen",
			text: "Ein Attribut beschreibt ein Nomen näher. Stellst du den Satz um, wandert es mit seinem Nomen mit.",
			chips: [
				[c("plain", "das"), c("middle", "kleine", "Adjektivattribut"), c("subject", "Boot")],
				[c("subject", "das Boot"), c("genitive", "der Schule", "Genitivattribut")],
				[c("subject", "das Boot"), c("place", "mit dem Loch", "Präpositionalattribut")],
			],
		},
		{
			kind: "text",
			title: "Auch ein Satz kann Attribut sein",
			text: "Der Relativsatz steht hinter seinem Nomen. Sein finites Verb steht am Ende, und Kommas zäunen ihn ein.",
			chips: [[c("subject", "Das Boot,"), c("end", "das Ben gebaut hat,", "Relativsatz"), c("verb", "schaukelt.")]],
		},
		{
			kind: "text",
			title: "Den oder dem?",
			text: "Geschlecht und Zahl übernimmt das Pronomen vom Nomen davor. Den Fall bekommt es im Relativsatz selbst.",
			chips: [
				[c("subject", "der Hund,"), c("accusative", "den ich rufe", "wen rufe ich?")],
				[c("subject", "der Hund,"), c("dative", "dem ich winke", "wem winke ich?")],
			],
		},
	],
	rounds: [
		place(
			"boxes",
			"Vier Sorten Zusätze",
			"Womit wird das Nomen genauer? Sortiere.",
			[
				["adj", "Adjektiv", "middle"],
				["gen", "Genitiv", "genitive"],
				["prep", "mit Präposition", "place"],
				["rel", "Relativsatz", "end"],
			],
			[
				["der rostige Anker", "adj", "„Rostige“ steht vor dem Nomen."],
				["ein lauter Knall", "adj", "„Lauter“ steht vor dem Nomen."],
				["der Hut des Kapitäns", "gen", "Wessen Hut? Des Kapitäns."],
				["die Kiste der Köchin", "gen", "Wessen Kiste? Der Köchin."],
				["der Schlüssel unter der Matte", "prep", "„Unter“ ist eine Präposition."],
				["die Suppe ohne Salz", "prep", "„Ohne“ ist eine Präposition."],
				["die Tür, die klemmt", "rel", "„Klemmt“ ist ein Verb: ein ganzer Nebensatz."],
				["ein Lied, das im Kopf bleibt", "rel", "„Bleibt“ steht am Ende: ein Nebensatz."],
			],
			"Acht Nomen, und keines ist mehr zu verwechseln.",
		),
		mixer(
			"Das fehlende Pronomen",
			"Frag im Relativsatz nach dem Fall. Dann wähle.",
			null,
			[
				[
					"Der Matrose,",
					[
						["den", "Wen gehört der Hut? Diese Frage klappt nicht."],
						["dem", "Wem gehört der Hut? Dem Matrosen.", true],
						["der", "„Der Hut“ ist schon das Subjekt."],
					],
					"der Hut gehört, sucht ihn.",
				],
				[
					"Die Möwen,",
					[
						["die", "Wen füttert Opa? Die Möwen.", true],
						["denen", "„Füttern“ fragt nicht nach „wem?“."],
						["der", "Es sind mehrere Möwen."],
					],
					"Opa füttert, werden frech.",
				],
				[
					"Das Seil, an",
					[
						["das", "Woran hängt alles? An wem oder was: Dativ."],
						["den", "„Seil“ ist sächlich, nicht männlich."],
						["dem", "Alles hängt an dem Seil.", true],
					],
					"alles hängt, knarrt.",
				],
			],
			"Dem, die, dem: Der Relativsatz hat jedes Mal den Fall bestimmt.",
		),
		mark(
			"text",
			"Zaun mit Lücken",
			"Bei drei Relativsätzen fehlt ein Komma. Markiere die Sätze.",
			[
				["Der Koch, der singt rührt die Suppe.", "Genau: Nach „singt“ muss der Zaun zu.", true],
				["Die Suppe, die er rührt, duftet.", "Links und rechts ein Komma: dicht."],
				["Das Brot das Opa bäckt, ist warm.", "Genau: Vor „das Opa bäckt“ fehlt das Komma.", true],
				["Ich mag die Kruste, die knackt.", "Der Relativsatz steht am Ende, ein Komma genügt."],
				["Der Rest den niemand will, ist für Tinka.", "Genau: Vor „den niemand will“ fehlt das Komma.", true],
				["Leila, die nie frühstückt, greift zu.", "Links und rechts ein Komma: dicht."],
			],
			"Alle Lücken im Zaun gefunden.",
		),
	],
	tips: [
		"Frag im Relativsatz: Wem helfe ich?",
		"Ein Zaun braucht eine linke und eine rechte Seite.",
		"In welchem Satz wandert „in der Bücherei“ beim Umstellen mit dem Roman mit?",
	],
	slips: [
		"Zum Kind würde es passen, zu „helfen“ aber nicht. Achte auf den Fall.",
		"So sähe der Akkusativ bei „der Hund“ aus. Hier hilfst du aber einem Kind.",
	],
	jobs: [
		"Verbinde die beiden Satzpaare mit Relativsätzen und erkläre „dem“.",
		"Bilde zwei Relativsätze und nenne die Attribute zu „Bücher“.",
	],
	starts: ["Das Buch, das …", "Das Kind, dem …"],
	own: write(
		"captain",
		"„Der Kapitän lacht. Mila winkt ihm.“\nVerbinde beides mit einem Relativsatz. Beginne mit „Der Kapitän“.",
		["Der Kapitän, dem Mila winkt, lacht."],
		"„Der Kapitän, dem Mila winkt, lacht.“ Wem winkt Mila? Dem Kapitän. Zwei Kommas zäunen den Relativsatz ein.",
		"Aus „ihm“ wird das Relativpronomen im selben Fall.",
	),
	bonus: [
		choice(
			"glass",
			"„Elif winkt der Köchin mit dem Fernglas.“ Man weiß nicht, wer das Fernglas hat. Gemeint ist: Es gehört der Köchin.\nWelcher Satz ist eindeutig?",
			"Elif winkt der Köchin, die ein Fernglas hat.",
			[
				"Mit dem Fernglas winkt Elif der Köchin.",
				"Elif, die ein Fernglas hat, winkt der Köchin.",
				"Elif winkt mit dem Fernglas der Köchin zu.",
			],
			"Der Relativsatz steht direkt hinter „Köchin“ und kann nur sie meinen. In den anderen Sätzen hält Elif das Fernglas.",
			"Stell den Zusatz direkt hinter das Nomen, das er beschreibt.",
		),
		tap(
			"gull",
			"„Der Kapitän, dem ich gestern half, jagte die Möwe mit dem Fischkopf.“\nWelche zwei Teile sind Attribute?",
			["Der Kapitän,", "dem ich gestern half,", "jagte", "die Möwe", "mit dem Fischkopf."],
			[1, 4],
			"„Dem ich gestern half“ beschreibt den Kapitän. „Mit dem Fischkopf“ beschreibt die Möwe: Sie hat ihn geklaut.",
			"Such die beiden Nomen. Was wird über jedes zusätzlich gesagt?",
		),
	],
};

/* ---------- das und dass ---------- */
const dasDass: StudioLesson = {
	id: "d6-das-dass",
	picture: testHatches,
	explore: {
		kind: "finds",
		spots: [
			{ id: "one", x: 440, y: 110, r: 36, w: 64, label: "Luke hinter „Ich hoffe“", ask: "„Ich hoffe, dieses du …“?", answer: "klingt falsch, also ss" },
			{ id: "two", x: 330, y: 208, r: 36, w: 64, label: "Luke vor „Buch“", ask: "„dieses Buch“?", answer: "klingt richtig, also s" },
			{ id: "three", x: 158, y: 306, r: 36, w: 64, label: "Luke vor „dort liegt“", ask: "„welches dort liegt“?", answer: "klingt richtig, also s" },
		],
	},
	finalLook: "one two three",
	again: "Die drei Luken noch einmal öffnen",
	headline: "Drei Luken, zwei Wörter",
	hook: "Hinter jeder Luke fehlt „das“ oder „dass“. Öffne sie und probier ein Ersatzwort aus.",
	found:
		"Zweimal hat das Ersatzwort gepasst. Einmal klang es schief, und genau dort steht das doppelte s.",
	pieces: [
		{
			kind: "text",
			title: "Ein s: Ersatz möglich",
			text: "„Das“ ist Artikel oder Pronomen. Der Satz bleibt richtig, wenn du „dieses“, „jenes“ oder „welches“ einsetzt.",
			chips: [
				[c("fact", "das Boot"), c("fact", "dieses Boot", "Artikel")],
				[c("fact", "ein Boot, das leckt"), c("fact", "welches leckt", "Relativpronomen")],
			],
		},
		{
			kind: "text",
			title: "Zwei s: kein Ersatz",
			text: "„Dass“ ist eine Subjunktion. Es leitet einen Nebensatz ein, und kein Ersatzwort passt.",
			chips: [
				[c("guess", "Ich merke, dass es leckt.", "Subjunktion")],
				[c("plain", "Ich merke, welches es leckt.", "ergibt keinen Sinn")],
			],
		},
		{
			kind: "text",
			title: "Das Komma verrät nichts",
			text: "Vor beiden Wörtern kann ein Komma stehen. Darum machst du die Probe immer im ganzen Satz.",
			chips: [
				[c("fact", "Das Seil, das knarrt, …", "welches knarrt")],
				[c("guess", "Ich fürchte, dass es reißt.", "kein Ersatz")],
			],
		},
	],
	rounds: [
		place(
			"boxes",
			"Passt ein Ersatzwort?",
			"In jedem Satz fehlt „das“ oder „dass“. Mach die Probe.",
			[
				["one", "dieses, welches: ein s", "fact"],
				["two", "kein Ersatz: zwei s", "guess"],
			],
			[
				["Kennst du … Lied?", "one", "„Kennst du dieses Lied?“ klingt richtig."],
				["Ein Eis, … schmilzt, tropft.", "one", "„Ein Eis, welches schmilzt“ klingt richtig."],
				["Es ist … schönste Schiff.", "one", "„Es ist jenes schönste“ klingt steif, aber es bleibt ein Artikel vor „Schiff“."],
				["Schön, … du da bist!", "two", "„Schön, welches du da bist“ ergibt keinen Sinn."],
				["Es stimmt, … sie singt.", "two", "Hier geht es nicht um ein Lied, sondern um die Tatsache."],
				["Sag mir, … alles gut ist.", "two", "Für dieses Wort gibt es keinen Ersatz."],
			],
			"Dreimal ersetzt, dreimal nicht. Mehr Regel brauchst du nicht.",
		),
		mark(
			"text",
			"Einladung mit Leck",
			"In drei Sätzen steht das falsche Wort. Markiere sie.",
			[
				["Ich hoffe, das du kommst.", "Genau: Hier passt kein Ersatzwort, also dass.", true],
				["Das Fest, das wir planen, beginnt um vier.", "„Dieses Fest, welches wir planen“: alles richtig."],
				["Es gibt ein Spiel, dass alle kennen.", "Genau: „welches alle kennen“, also das.", true],
				["Ich verspreche, dass es Kuchen gibt.", "Kein Ersatz möglich: richtig."],
				["Dass Zelt steht schon.", "Genau: „dieses Zelt“, also das.", true],
				["Wie gut, dass Kim hilft!", "Kein Ersatz möglich: richtig."],
			],
			"Drei Lecks gestopft. Die Einladung kann raus.",
		),
		talk(
			"Bens falsche Regel",
			"Du bist Juna. Ben hat etwas gehört, das nicht stimmt. Hilf ihm mit guten Gründen.",
			"ben",
			"juna",
			[
				[
					"Nach jedem Komma kommt „dass“, oder?",
					[
						["Ja, so habe ich es auch gelernt.", "Dann wäre „Das Boot, das leckt“ falsch. Ist es aber nicht."],
						["Nein: „Das Boot, das leckt, ist alt.“", "Ein einziges Gegenbeispiel genügt.", true],
						["Nein, danach kommt immer „das“.", "Auch das stimmt nicht: „Ich merke, dass es leckt.“"],
					],
				],
				[
					"Und warum steht da nur ein s?",
					[
						["Weil „welches leckt“ auch passt.", "Die Ersatzprobe erklärt es.", true],
						["Weil „Boot“ kurz ist.", "Die Länge des Nomens spielt keine Rolle."],
						["Weil es schneller geht.", "Das ist keine Begründung."],
					],
				],
				[
					"Und bei „Ich merke, … es leckt“?",
					[
						["Ein s, denn davor steht ein Komma.", "Das Komma verrät nichts."],
						["Beides ist erlaubt.", "Nur eines von beiden ist richtig."],
						["Zwei s, denn kein Ersatzwort passt.", "Genau so klärst du jeden Zweifel.", true],
					],
				],
			],
			"Dann probiere ich ab jetzt immer ein Ersatzwort aus. Danke!",
			"Gegenbeispiel, Probe, Begründung: Bens Regel ist über Bord.",
		),
	],
	tips: [
		"Was hast du an den drei Luken eingesetzt?",
		"Probier es: „Ich weiß, dieses du kommst.“ Klingt das?",
		"Setz an die Lücke dasselbe Ersatzwort wie bei der Luke vor „dort liegt“.",
	],
	slips: [
		"Diese Wörter leiten Nebensätze ein. Als Ersatz für „das“ taugen sie nicht.",
		"„Gestern Buch“ ergibt keinen Sinn. Adverbien helfen hier nicht.",
	],
	jobs: [
		"Setz dreimal „das“ oder „dass“ ein und begründe jede Stelle.",
		"Widerlege die Regel „Nach jedem Komma steht dass“ mit Beispielen.",
	],
	starts: ["Ich hoffe, …", "Hier passt „welches“, also …"],
	own: tap(
		"rain",
		"In welche zwei Sätze gehört „dass“?",
		["Das Dach, … undicht ist, tropft.", "Ich höre, … es regnet.", "Nimm … Handtuch dort!", "Schade, … du gehst."],
		[1, 3],
		"„Ich höre, welches es regnet“ und „Schade, dieses du gehst“ ergeben keinen Sinn. „Welches undicht ist“ und „dieses Handtuch“ passen dagegen.",
		"Lies jeden Satz einmal mit „dieses“ und einmal mit „welches“.",
	),
	bonus: [
		choice(
			"triple",
			"Ben hat dreimal hintereinander denselben Laut im Satz.\nWelche Schreibung stimmt?",
			"Ich weiß, dass das das falsche Seil ist.",
			[
				"Ich weiß, das dass das falsche Seil ist.",
				"Ich weiß, dass das dass falsche Seil ist.",
				"Ich weiß, das das dass falsche Seil ist.",
			],
			"Mit Ersatzwörtern klingt es so: Ich weiß, dass dieses jenes falsche Seil ist. Nur für das Wort nach dem Komma gibt es keinen Ersatz.",
			"Ersetze alle drei der Reihe nach. Bei welchem klappt es nicht?",
		),
		write(
			"song",
			"„Das Lied das du summst zeigt das du froh bist.“\nSchreib den Satz richtig auf. Es fehlen drei Kommas und ein s.",
			["Das Lied, das du summst, zeigt, dass du froh bist."],
			"„Das Lied, das du summst, zeigt, dass du froh bist.“ Zwei Kommas zäunen den Relativsatz ein, eins steht vor dem dass-Satz.",
			"„Welches du summst“ klappt. Und „welches du froh bist“?",
		),
	],
};

/* ---------- Nominalisierung ---------- */
const nominalisierung: StudioLesson = {
	id: "d6-nominalisierung",
	picture: letterCrane,
	explore: {
		kind: "choose",
		options: [
			{ text: "das", say: "Ein Artikel! Der Haken fährt herunter und zieht ein großes A nach oben." },
			{ text: "beim", say: "In „beim“ versteckt sich „bei dem“. Auch das zieht den Buchstaben groß." },
			{ text: "wir", say: "„Wir“ wartet auf ein Verb. Der Haken bleibt oben, das a bleibt klein." },
		],
	},
	finalLook: "1",
	again: "Den Buchstabenkran noch einmal bedienen",
	headline: "Der Kran, der Buchstaben hebt",
	hook: "Stell ein Wort vor „angeln“. Wann zieht der Kran ein großes A hoch?",
	found:
		"Dasselbe Wort, einmal groß, einmal klein. Groß wird es, wenn es im Satz wie ein Nomen gebraucht wird.",
	pieces: [
		{
			kind: "text",
			title: "Aus Verben werden Nomen",
			text: "Steht ein Artikel oder „beim“, „zum“, „vom“ vor dem Verb, wird es wie ein Nomen gebraucht. Dann schreibst du es groß.",
			chips: [
				[c("subject", "das Tauchen"), c("subject", "vom Rudern"), c("subject", "zum Lachen")],
				[c("verb", "wir tauchen", "bleibt ein Verb")],
			],
		},
		{
			kind: "text",
			title: "Aus Adjektiven auch",
			text: "„Etwas“, „nichts“, „viel“ und „alles“ sind starke Signale für ein nominalisiertes Adjektiv.",
			chips: [[c("subject", "etwas Süßes"), c("subject", "nichts Genaues"), c("subject", "alles Gute")]],
		},
		{
			kind: "text",
			title: "Kommt noch ein Nomen?",
			text: "Dann beschreibt das Adjektiv dieses Nomen und bleibt klein, auch wenn ein Artikel davorsteht.",
			chips: [
				[c("plain", "das"), c("middle", "tiefe", "bleibt klein"), c("subject", "Wasser")],
				[c("plain", "das"), c("subject", "Tiefe", "kein Nomen danach"), c("verb", "macht ihm Angst.")],
			],
		},
	],
	rounds: [
		place(
			"boxes",
			"Groß oder klein?",
			"Schau auf das Wort in Großbuchstaben. Wie schreibst du es in diesem Zusammenhang?",
			[
				["big", "groß", "subject"],
				["small", "klein", "verb"],
			],
			[
				["das SCHWIMMEN", "big", "Der Artikel macht es zum Nomen."],
				["wir SCHWIMMEN weit", "small", "Nach „wir“ steht ein gewöhnliches Verb."],
				["vom KLETTERN", "big", "In „vom“ steckt „von dem“."],
				["sie KLETTERN hoch", "small", "Nach „sie“ steht ein gewöhnliches Verb."],
				["etwas WARMES", "big", "„Etwas“ ist ein Signal, und kein Nomen folgt."],
				["ein WARMES Bad", "small", "Es beschreibt das Bad."],
				["alles LIEBE", "big", "„Alles“ ist ein Signal, und kein Nomen folgt."],
				["der LIEBE Hund", "small", "Es beschreibt den Hund."],
			],
			"Vier Paare, vier verschiedene Aufgaben im Satz.",
		),
		mixer(
			"Opa am Wasser",
			"Welche Schreibung stimmt?",
			null,
			[
				[
					"Opa ist beim",
					[
						["angeln eingeschlafen", "„Beim“ macht aus dem Verb ein Nomen."],
						["Angeln eingeschlafen", "Nur das Wort nach „beim“ wird groß.", true],
						["Angeln Eingeschlafen", "„Ist eingeschlafen“ ist ein Verb."],
					],
					".",
				],
				[
					"Im Eimer liegt",
					[
						["nichts besonderes", "„Nichts“ ist ein Signal für ein großes Wort."],
						["Nichts besonderes", "Das falsche Wort ist groß."],
						["nichts Besonderes", "Das Adjektiv wird hier zum Nomen.", true],
					],
					".",
				],
				[
					"Zum Glück gibt es noch",
					[
						["das übliche Käsebrot", "Das Adjektiv beschreibt das Brot.", true],
						["das Übliche Käsebrot", "Nach dem Adjektiv kommt noch ein Nomen."],
						["das übliche käsebrot", "„Käsebrot“ ist immer ein Nomen."],
					],
					".",
				],
			],
			"Angeln, Besonderes, übliche: Der Zusammenhang hat entschieden.",
		),
		mark(
			"text",
			"In Elifs Werkstatt",
			"Drei Wörter sind hier erst im Satz zu Nomen geworden. Markiere die Stellen.",
			[
				["Elif liebt", "Ein Name und ein Verb."],
				["das Basteln.", "Genau: „basteln“ mit Artikel.", true],
				["Beim Sägen", "Genau: „sägen“ mit „bei dem“.", true],
				["singt sie laut.", "Verb, Pronomen, Adjektiv: alles klein."],
				["Heute baut sie", "Adverb, Verb, Pronomen."],
				["etwas Rundes", "Genau: „rund“ nach „etwas“.", true],
				["mit vielen Löchern.", "„Loch“ ist von Anfang an ein Nomen."],
				["Es muss noch", "Kein Nomen weit und breit."],
				["trocknen.", "Nach „muss“ bleibt es ein Verb."],
			],
			"Basteln, Sägen, Rundes: Drei Wörter haben die Seite gewechselt.",
		),
	],
	tips: [
		"Welches versteckte Wort steckt in „beim“?",
		"Was macht „etwas“ mit dem Adjektiv, das danach kommt?",
		"Welches Wort folgt noch auf „neue“?",
	],
	slips: [
		"In „beim“ steckt ein Artikel. Was macht er mit dem Verb?",
		"Hier folgt noch ein Nomen. Das Adjektiv beschreibt nur dieses Nomen.",
	],
	jobs: [
		"Korrigiere „beim lesen lerne ich etwas neues über das neue buch“ und begründe.",
		"Schreib drei Satzpaare: erst gewöhnlich, dann als Nomen gebraucht.",
	],
	starts: ["„Lesen“ ist groß, weil …", "Wir schreiben gern. Das …"],
	own: write(
		"wait",
		"„Das lange warten macht müde.“\nEin Wort ist falsch geschrieben. Schreib nur dieses Wort richtig auf.",
		["Warten", "das Warten", "Das Warten"],
		"Es heißt „das lange Warten“. „Lange“ bleibt klein, denn es beschreibt das Warten.",
		"„Das“ gehört nicht zu „lange“. Zu welchem Wort gehört es?",
	),
	bonus: [
		tap(
			"good",
			"In welchen zwei Sätzen ist die Groß- und Kleinschreibung richtig?",
			[
				"Das Gute daran: Es regnet nicht.",
				"Das Gute Essen wird kalt.",
				"Hier gibt es nichts gutes.",
				"Wir haben ein Gutes Gefühl.",
				"Ich wünsche dir alles Gute.",
			],
			[0, 4],
			"Nach „Gute“ kommt in „Das Gute daran“ und „alles Gute“ kein Nomen mehr. Richtig wäre außerdem: das gute Essen, nichts Gutes, ein gutes Gefühl.",
			"Folgt auf „gut“ noch ein Nomen, das es beschreibt?",
		),
		write(
			"swim",
			"„nach dem schwimmen gibt es etwas warmes zu trinken.“\nSchreib den Satz richtig auf.",
			["Nach dem Schwimmen gibt es etwas Warmes zu trinken."],
			"„Nach dem Schwimmen gibt es etwas Warmes zu trinken.“ „Dem“ und „etwas“ sind Signale. Nach „zu“ bleibt „trinken“ ein Verb.",
			"Drei Buchstaben müssen groß werden. Bei „trinken“ überlegst du zweimal.",
		),
	],
};

/* ---------- Fremdwörter ---------- */
const fremdwoerter: StudioLesson = {
	id: "d6-fremdwoerter",
	picture: wordMachine,
	explore: {
		kind: "tune",
		controls: [
			{ id: "a", label: "Vorderer Baustein", stops: ["Tele", "Mikro"] },
			{ id: "b", label: "Hinterer Baustein", stops: ["fon", "skop"] },
		],
		start: [0, 0],
		read: ([a, b]) =>
			!a && !b
				? "Eine Stimme aus der Ferne."
				: !b
					? "Auch leise Stimmen kommen jetzt gut an."
					: !a
						? "Damit schaut man in die Ferne, bis zu den Sternen."
						: "Damit schaut man Kleines an. Im Tropfen wimmelt es!",
		goal: ([a, b]) => a === 1 && b === 1,
	},
	finalLook: "a1 b1",
	again: "Die Wortmaschine noch einmal einschalten",
	headline: "Vier Geräte aus vier Bausteinen",
	hook: "Amira möchte einen Wassertropfen riesengroß sehen. Bau das passende Gerät aus zwei Wortbausteinen.",
	found:
		"Vier Bausteine ergeben vier Geräte. Die Teile kommen aus dem Griechischen und verraten schon die halbe Bedeutung.",
	pieces: [
		{
			kind: "text",
			title: "Bausteine wiedererkennen",
			text: "Viele Fremdwörter haben griechische oder lateinische Teile. Kennst du einen, verstehst du gleich mehrere Wörter.",
			chips: [
				[c("subject", "tele", "fern"), c("subject", "mikro", "klein"), c("subject", "bio", "Leben")],
				[c("verb", "fon", "Stimme"), c("verb", "skop", "schauen"), c("verb", "video", "ich sehe")],
			],
		},
		{
			kind: "text",
			title: "f oder ph?",
			text: "Fremdwörter behalten manchmal ihre alte Schreibung, manchmal nicht. Das hörst du nicht. Eine Wortliste hilft.",
			chips: [
				[c("fact", "Telefon, Foto", "f"), c("fact", "Physik, Strophe", "ph")],
				[c("plain", "Theater, Rhythmus", "auch das sind Merkwörter")],
			],
		},
		{
			kind: "text",
			title: "Passt es zum Publikum?",
			text: "Ein Fremdwort ist gut, wenn es genau trifft und alle es verstehen. Sonst erkläre es, oder nimm ein anderes Wort.",
			chips: [
				[c("guess", "Wir präferieren eine Extension der Pause.", "aufgeblasen")],
				[c("fact", "Wir möchten eine längere Pause.", "klar")],
			],
		},
	],
	rounds: [
		place(
			"rows",
			"Vier Wörter knacken",
			"bio: Leben, thermo: Wärme, auto: selbst, gramm: Geschriebenes. Was bedeuten diese Wörter?",
			[
				["bio", "Biologie", "subject"],
				["thermo", "Thermometer", "subject"],
				["auto", "Autogramm", "subject"],
				["tele", "Telegramm", "subject"],
			],
			[
				["die Wissenschaft vom Leben", "bio", "„Bio“ heißt Leben."],
				["ein Gerät, das zeigt, wie warm es ist", "thermo", "„Thermo“ heißt Wärme."],
				["eine selbst geschriebene Unterschrift", "auto", "„Auto“ heißt selbst."],
				["eine Nachricht aus der Ferne", "tele", "„Tele“ heißt fern."],
			],
			"Vier Wörter geknackt, und das Wörterbuch blieb zu. Bei Zweifeln schlägst du trotzdem nach.",
		),
		mixer(
			"Fast dasselbe Wort",
			"Diese Fremdwörter sehen sich ähnlich. Nur eines passt.",
			null,
			[
				[
					"Die Band nimmt ihr Lied im",
					[
						["Stadion", "Dort wird Fußball gespielt."],
						["Stadium", "Das ist ein Abschnitt in einer Entwicklung."],
						["Studio", "Ein Raum für Aufnahmen.", true],
					],
					"auf.",
				],
				[
					"Nach dem Auftritt jubelt das",
					[
						["Publikum", "Die Leute, die zuhören.", true],
						["Podium", "Das ist die Bühne. Sie jubelt selten."],
						["Pendel", "Das schwingt nur hin und her."],
					],
					".",
				],
				[
					"Über alte Schiffe spricht im Museum",
					[
						["ein Export", "So heißt der Verkauf ins Ausland."],
						["ein Experte", "Jemand, der sich besonders gut auskennt.", true],
						["ein Experiment", "Das ist ein Versuch."],
					],
					".",
				],
			],
			"Studio, Publikum, Experte: genau getroffen statt nur ähnlich.",
		),
		mark(
			"text",
			"Nuri gibt an",
			"Nuri mag Fremdwörter, aber drei Sätze sind Unsinn. Markiere sie.",
			[
				["Ich telefoniere mit Oma.", "Eine Stimme aus der Ferne: stimmt."],
				["Mit dem Teleskop zähle ich die Beine der Laus auf meiner Hand.", "Genau: Für Kleines direkt vor dir brauchst du ein Mikroskop.", true],
				["Mein Thermometer zeigt drei Grad.", "Es misst Wärme: stimmt."],
				["In der Audiodatei sah man den Wal springen.", "Genau: „Audio“ kannst du nur hören.", true],
				["Das Video zeigt unsere Abfahrt.", "Bewegte Bilder: stimmt."],
				["Ich spreche laut ins Autogramm.", "Genau: Das ist eine Unterschrift. Gemeint war das Mikrofon.", true],
			],
			"Ein Fremdwort macht nur Eindruck, wenn es stimmt.",
		),
	],
	tips: [
		"Nimmt ein Mikrofon den Schall auf, oder macht es ihn hörbar?",
		"Schau auf den Baustein für „klein“.",
		"Würden dir noch mehr schwierige Wörter helfen?",
	],
	slips: [
		"Laut wird es erst aus dem Lautsprecher.",
		"Lang und schwierig heißt noch nicht genau.",
	],
	jobs: [
		"Schreib je einen Satz mit „Telefon“, „Mikrofon“ und „Video“ und erkläre einen Baustein.",
		"Mach aus einem aufgeblasenen Satz einen verständlichen und berichtige ihn.",
	],
	starts: ["Mit dem Telefon …", "„Video“ heißt auf Latein …"],
	own: choice(
		"bio",
		"„Bio“ heißt Leben, „graf“ kommt von „schreiben“.\nWas ist eine Biografie?",
		"die Lebensgeschichte eines Menschen",
		["ein Schreibheft aus Altpapier", "eine Karte mit allen Tierarten"],
		"Wörtlich steckt „Leben beschreiben“ darin. Eine Biografie erzählt, wie jemand gelebt hat.",
		"Setz die Bedeutungen der beiden Bausteine zusammen.",
	),
	bonus: [
		choice(
			"peri",
			"„Peri“ heißt ringsherum. Den zweiten Baustein kennst du.\nWozu dient das Periskop auf einem U-Boot?",
			"Man schaut damit rundum über das Wasser.",
			[
				"Man spricht damit mit anderen Schiffen.",
				"Man misst damit, wie warm das Wasser ist.",
				"Man schreibt damit die Route auf.",
			],
			"„Skop“ gehört zum Schauen, „peri“ heißt ringsherum. Das U-Boot bleibt unten, nur das Sehrohr ragt heraus.",
			"Denk an die Maschine: Was taten Teleskop und Mikroskop gemeinsam?",
		),
		write(
			"heart",
			"„Die Ärztin hört mein Herz mit dem Teleskop ab.“ Das Gerät heißt anders. Sein vorderer Baustein „Stetho“ bedeutet Brust.\nWie heißt das Gerät?",
			["Stethoskop", "das Stethoskop", "ein Stethoskop"],
			"Es ist ein Stethoskop. „Skop“ blieb im Namen, obwohl man damit hört. Bausteine helfen also, erklären aber nicht alles.",
			"Der hintere Baustein ist derselbe wie bei Nuris falschem Gerät.",
		),
	],
};

/* ---------- Zeichensetzung ---------- */
const zeichensetzung: StudioLesson = {
	id: "d6-zeichensetzung",
	picture: whoSnores,
	explore: {
		kind: "choose",
		options: [
			{ text: "Doppelpunkt nach „sagt“", say: "Jetzt redet der Koch. Also liegt der Kapitän in der Hängematte." },
			{ text: "Kommas um „sagt der Kapitän“", say: "Jetzt redet der Kapitän. Und der Koch schläft samt Mütze." },
		],
	},
	finalLook: "2",
	again: "Den Schläfer noch einmal austauschen",
	headline: "Wer schnarcht denn da?",
	hook: "Unter Deck schnarcht jemand. Wer es ist, entscheiden nur die Satzzeichen. Probiere beide Möglichkeiten!",
	found:
		"Kein Wort ist dazugekommen, keins ist weg. Die Zeichen allein haben den Schläfer ausgetauscht.",
	pieces: [
		{
			kind: "text",
			title: "Wer redet, und wo steht das?",
			text: "Der Begleitsatz steht vorn, hinten oder in der Mitte. Frage- und Ausrufezeichen bleiben in der Rede. Nur der Punkt fällt vor dem Begleitsatz weg.",
			chips: [
				[c("start", "Elif sagt: „Wir legen ab.“", "vorn")],
				[c("middle", "„Wir legen ab“, sagt Elif.", "hinten, ohne Punkt"), c("middle", "„Leinen los!“, ruft Elif.", "hinten, mit !")],
				[c("end", "„Morgen“, sagt Elif, „legen wir ab.“", "in der Mitte")],
			],
		},
		{
			kind: "text",
			title: "Nebensätze einzäunen",
			text: "Ein Nebensatz wird mit Komma abgetrennt. Steckt er mitten im Satz, braucht er links und rechts eins.",
			chips: [
				[c("start", "Ich winke,"), c("end", "weil Oma kommt.", "am Ende")],
				[c("start", "Die Fähre,"), c("end", "die so laut hupt,", "mittendrin"), c("start", "legt ab.")],
			],
		},
		{
			kind: "text",
			title: "Aufzählen und verbinden",
			text: "Teile einer Aufzählung trennst du mit Komma, aber nicht vor „und“ oder „oder“. Vor „aber“ und „denn“ steht zwischen Hauptsätzen ein Komma.",
			chips: [
				[c("accusative", "Seile, Haken und Farbe", "kein Komma vor und")],
				[c("start", "Es regnet,"), c("plain", "aber"), c("start", "wir bleiben.")],
			],
		},
	],
	rounds: [
		mixer(
			"Lea wartet auf Ben",
			"In jeder Zeile ist nur eine Fassung richtig.",
			null,
			[
				[
					"",
					[
						["„Kommst du mit“, fragt Lea.", "Das Fragezeichen gehört in die Rede."],
						["„Kommst du mit?“, fragt Lea.", "Fragezeichen und Komma: vollständig.", true],
						["„Kommst du mit?“ fragt Lea.", "Vor dem Begleitsatz fehlt das Komma."],
					],
				],
				[
					"",
					[
						["Ben ruft: „Ich hole die Jacke!“", "Begleitsatz vorn, dann ein Doppelpunkt.", true],
						["Ben ruft, „Ich hole die Jacke!“", "Nach dem Begleitsatz vorn steht kein Komma."],
						["Ben ruft „Ich hole die Jacke!“", "Der Doppelpunkt fehlt."],
					],
				],
				[
					"",
					[
						["„Gut, sagt Lea, ich warte.“", "So klingt „sagt Lea“ wie ein Teil der Rede."],
						["„Gut“ sagt Lea „ich warte.“", "Um den Begleitsatz fehlen zwei Kommas."],
						["„Gut“, sagt Lea, „ich warte.“", "Der Begleitsatz ist auf beiden Seiten abgetrennt.", true],
					],
				],
			],
			"Hinten, vorn, in der Mitte: Alle drei Begleitsätze sitzen.",
		),
		mark(
			"text",
			"Einkauf ohne Kommas",
			"Vier Kommas fehlen. Markiere jedes Wort, nach dem eins stehen muss.",
			[
				["Der Koch", "Genau: Danach beginnt der Relativsatz.", true],
				["der", "Das ist schon das erste Wort im Relativsatz."],
				["immer", "Mitten im Relativsatz steht kein Komma."],
				["singt", "Genau: Hier endet der Relativsatz.", true],
				["kauft", "Verb und Objekt trennst du nicht."],
				["Mehl", "Genau: Die Aufzählung geht weiter.", true],
				["Eier", "Danach kommt „und“, also kein Komma."],
				["und", "Nach „und“ geht es ohne Komma weiter."],
				["Milch", "Genau: Danach kommt „aber“.", true],
				["aber", "Das Komma steht davor, nicht dahinter."],
				["Zucker", "Der Satz geht ohne Pause weiter."],
				["vergisst er.", "Hier ist der Satz schon zu Ende."],
			],
			"Der Koch, der immer singt, kauft Mehl, Eier und Milch, aber Zucker vergisst er.",
		),
		place(
			"boxes",
			"Warum steht hier ein Komma?",
			"Finde zu jedem Satz den Grund.",
			[
				["list", "Aufzählung", "accusative"],
				["clause", "Nebensatz", "end"],
				["speech", "wörtliche Rede", "middle"],
				["main", "zwei Hauptsätze", "start"],
			],
			[
				["Wir laden Fässer, Taue und Kisten.", "list", "Drei Dinge werden geladen."],
				["Rote, gelbe und blaue Segel leuchten.", "list", "Drei Farben stehen nebeneinander."],
				["Ich friere, weil es zieht.", "clause", "„Weil“ leitet einen Nebensatz ein."],
				["Tinka, die alles hört, gähnt.", "clause", "Der Relativsatz ist eingeschoben."],
				["„Halt“, rief Opa.", "speech", "Danach folgt ein Begleitsatz."],
				["„Wer war das?“, fragte Kim.", "speech", "Danach folgt ein Begleitsatz."],
				["Mila rudert, aber Ben schläft.", "main", "„Aber“ verbindet zwei Hauptsätze."],
				["Es donnert, denn ein Gewitter zieht auf.", "main", "„Denn“ verbindet zwei Hauptsätze."],
			],
			"Acht Kommas, vier Gründe. Kein einziges stand da, nur weil jemand Luft geholt hat.",
		),
	],
	tips: [
		"„das ich lese“ steckt mitten im Satz. Wie viele Kommas braucht es?",
		"Der Begleitsatz steht hinten. Was geschieht mit dem Punkt?",
		"Such das kleine Wort, das ein Komma überflüssig macht.",
	],
	slips: [
		"Hinter „lese“ ist der Zaun noch offen.",
		"Vor „das ich lese“ ist der Zaun noch offen.",
	],
	jobs: [
		"Setz die Zeichen in zwei Sätzen. In einem davon redet Jo.",
		"Setz alle Zeichen in die kleine Szene mit Nuri und Mira.",
	],
	starts: ["Das Buch, …", "„Kommst du …"],
	own: write(
		"soap",
		"„Bring bitte Seife Schwämme und Lappen mit.“\nSchreib den Satz mit dem fehlenden Komma auf.",
		["Bring bitte Seife, Schwämme und Lappen mit."],
		"„Bring bitte Seife, Schwämme und Lappen mit.“ In der Aufzählung steht das Komma zwischen „Seife“ und „Schwämme“, vor „und“ steht keins.",
		"Nur eine Stelle in der Aufzählung braucht das Zeichen.",
	),
	bonus: [
		write(
			"goat",
			"„Der Dampfer der gestern ankam bringt Briefe Pakete und eine Ziege aber niemand erwartet sie.“\nSchreib den Satz ab und setz die vier fehlenden Kommas.",
			["Der Dampfer, der gestern ankam, bringt Briefe, Pakete und eine Ziege, aber niemand erwartet sie."],
			"„Der Dampfer, der gestern ankam, bringt Briefe, Pakete und eine Ziege, aber niemand erwartet sie.“ Zwei für den Relativsatz, eins für die Aufzählung, eins vor „aber“.",
			"Such nacheinander den Relativsatz, die Aufzählung und das Wort „aber“.",
		),
		choice(
			"wants",
			"A: „Er will sie nicht.“\nB: „Er will, sie nicht.“\nWas sagt Satz B?",
			"Er möchte etwas, sie möchte es nicht.",
			["Er kann sie nicht leiden.", "Sie möchte etwas, er möchte es nicht.", "Beide möchten es nicht."],
			"Das Komma trennt zwei verkürzte Hauptsätze: Er will. Sie will nicht. Ohne Komma ist „sie“ das Objekt.",
			"Lies B laut und ergänze nach „sie“ das fehlende Verb.",
		),
	],
};

/* ---------- Schreibstrategien ---------- */
const schreibstrategien: StudioLesson = {
	id: "d6-schreibstrategien",
	picture: toolWall,
	explore: {
		kind: "choose",
		options: [
			{ text: "Seil: verlängern", say: "Ein Korb, zwei Körbe: Plötzlich hörst du das b." },
			{ text: "Lupe: verwandtes Wort suchen", say: "Bäume kommen vom Baum. Aus au wird äu." },
			{ text: "Buch: nachschlagen", say: "Für „Moos“ gibt es keine Probe. Nachschlagen, merken, fertig." },
		],
	},
	finalLook: "2",
	again: "Die Werkzeuge noch einmal ausprobieren",
	headline: "Drei Werkzeuge, drei Lücken",
	hook: "Drei Wörter haben ein Loch. Nimm ein Werkzeug von der Wand und schau, welches Wort es flickt.",
	found:
		"Für jedes Loch gab es ein anderes Werkzeug. Frag dich also zuerst, was genau unklar ist.",
	pieces: [
		{
			kind: "text",
			title: "Verlängern",
			text: "Am Wortende klingen b und p gleich, ebenso d und t, g und k. Häng etwas an, dann hörst du den Unterschied.",
			chips: [
				[c("start", "Ber_"), c("end", "Berge", "also g")],
				[c("start", "gel_"), c("end", "gelbe", "also b")],
				[c("start", "bun_"), c("end", "bunte", "also t")],
			],
		},
		{
			kind: "text",
			title: "Ableiten",
			text: "Ein ä oder äu kommt oft von a oder au. Such ein verwandtes Wort, das du sicher schreiben kannst.",
			chips: [
				[c("start", "Räume"), c("end", "Raum")],
				[c("start", "er fällt"), c("end", "fallen")],
			],
		},
		{
			kind: "text",
			title: "Hinhören, merken, nachschlagen",
			text: "Nach kurzem Vokal steht oft ein doppelter Konsonant. Ein langer Vokal hat viele Schreibungen. Hilft keine Probe, nimmst du das Wörterbuch.",
			chips: [
				[c("middle", "Schiff", "kurzes i"), c("middle", "schief", "langes i")],
				[c("plain", "Gras"), c("plain", "Zahn"), c("plain", "Klee", "lang, dreimal anders")],
			],
		},
	],
	rounds: [
		place(
			"boxes",
			"Welches Werkzeug?",
			"Welche Strategie klärt die Lücke? Ordne zu.",
			[
				["longer", "verlängern", "time"],
				["family", "ableiten", "end"],
				["book", "nachschlagen", "plain"],
			],
			[
				["d oder t: der Hun_", "longer", "Viele Hunde: Das d wird hörbar."],
				["g oder k: der Kru_", "longer", "Viele Krüge: Das g wird hörbar."],
				["b oder p: der Sta_", "longer", "Viele Stäbe: Das b wird hörbar."],
				["äu oder eu: die Tr_me", "family", "Verwandt mit „Traum“."],
				["ä oder e: die Z_hne", "family", "Verwandt mit „Zahn“."],
				["v oder f: der _ogel", "book", "Den Unterschied kannst du nicht hören."],
				["ai oder ei: der K_ser", "book", "Ein verwandtes Wort hilft hier nicht."],
			],
			"Sieben Lücken, drei Werkzeuge. Das Wörterbuch kommt dran, wenn nichts anderes hilft.",
		),
		mixer(
			"Beweise es!",
			"Welches Wort beweist die Schreibung?",
			null,
			[
				[
					"„Zwerg“ mit g, denn es heißt",
					[
						["„Zwergnase“", "Länger ist es, aber das g klingt immer noch wie k."],
						["„der Zwerg“", "Das ist dasselbe Wort noch einmal."],
						["„Zwerge“", "Vor dem e hörst du das g.", true],
					],
					".",
				],
				[
					"„Verkäufer“ mit äu, denn es kommt von",
					[
						["„kaufen“", "Aus au wird äu.", true],
						["„keuchen“", "Das hat mit Kaufen nichts zu tun."],
						["„Verkäuferin“", "Da steckt dieselbe Unsicherheit drin."],
					],
					".",
				],
				[
					"„Rad“ am Wagen mit d, denn es heißt",
					[
						["„raten“", "Das gehört zu „der Rat“, einem Tipp."],
						["„Räder“", "Vor dem e hörst du das d.", true],
						["„Radweg“", "Am Silbenende klingt es wieder wie t."],
					],
					".",
				],
			],
			"Drei Beweise. Länger allein genügt nicht: Nach dem Buchstaben muss ein Vokal kommen.",
		),
		mark(
			"text",
			"Strandgut",
			"Drei Wörter sind falsch geschrieben. Markiere sie und denk dir gleich die Probe dazu.",
			[
				["Am", "Hier gibt es nichts zu prüfen."],
				["Strant", "Genau: viele Strände, also Strand.", true],
				["liegen", "Richtig: langes i mit ie."],
				["Muscheln und ein", "Alles richtig."],
				["Rat", "Genau: viele Räder, also Rad.", true],
				["vom Wagen.", "Richtig: langes a ohne Zeichen."],
				["Dahinter stehen", "Alles richtig."],
				["alte", "Richtig: Nach dem a folgen l und t."],
				["Beume.", "Genau: von Baum, also Bäume.", true],
			],
			"Strände, Räder, Baum: Drei Proben, drei Treffer.",
		),
	],
	tips: [
		"Wie heißen mehrere davon?",
		"Woher kommt das äu?",
		"Schau dir „Gras“, „Zahn“ und „Klee“ an.",
	],
	slips: [
		"Am Ende hörst du ein k. Genau darum täuscht dich das Ohr.",
		"„Tagg“ gibt es nicht. Verdoppelt wird nur nach kurzem Vokal.",
	],
	jobs: [
		"Begründe „Tag“, „Häuser“ und „offen“ mit einer passenden Strategie.",
		"Schreib dir einen Prüfplan für deine eigenen Texte.",
	],
	starts: ["„Tag“ verlängere ich zu …", "„Häuser“ kommt von …"],
	own: choice(
		"gives",
		"Schreibst du „er gibt“ mit b oder p?\nWelches Wort beweist es?",
		"geben",
		["gibst", "Gips", "Angebot"],
		"In „geben“ folgt auf das b ein Vokal, darum hörst du es. In „gibst“ klingt es wieder wie p, und „Angebot“ gehört zu „bieten“.",
		"Such eine Form desselben Verbs, in der nach dem Buchstaben ein Vokal kommt.",
	),
	bonus: [
		tap(
			"pea",
			"Überall fehlt b oder p.\nBei welchen zwei Wörtern hilft Verlängern nicht?",
			["der Die_", "die Er_se", "hal_ voll", "a_ und zu", "gro_ gemahlen"],
			[1, 3],
			"Diebe, halbe und grobe beweisen das b. Zu „Erbse“ und „ab“ gibt es keine Form, in der man es deutlich hört. Das sind Merkwörter.",
			"Bilde zu jedem Wort eine längere Form, in der nach der Lücke ein Vokal kommt.",
		),
		write(
			"bone",
			"„Der Hunt treumt von einem Berk Knochen.“\nSchreib den Satz richtig auf.",
			["Der Hund träumt von einem Berg Knochen."],
			"„Der Hund träumt von einem Berg Knochen.“ Die Proben: viele Hunde, der Traum, viele Berge.",
			"Drei Wörter sind falsch: zweimal verlängern, einmal ableiten.",
		),
	],
};

export const SPRACHE_B: StudioLesson[] = [
	relativsaetze,
	dasDass,
	nominalisierung,
	fremdwoerter,
	zeichensetzung,
	schreibstrategien,
];
