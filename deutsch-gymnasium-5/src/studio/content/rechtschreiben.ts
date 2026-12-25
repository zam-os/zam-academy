// Korrektorat, second half: Richtig schreiben und Satzzeichen.
import {
	beeOrSnake,
	dictionary,
	eatOpa,
	hiddenLetter,
	hutOrHats,
	lineEnd,
	longSounds,
	signalWords,
	soundAlikes,
	speechMarks,
} from "../scenes/korrektorat";
import type { StudioLesson } from "../types";
import { c, choice, cuts, mark, mixer, place, tap } from "./make";

const dehnung: StudioLesson = {
	id: "d5-dehnung",
	scene: "picture",
	picture: longSounds,
	explore: {
		kind: "choose",
		options: [
			{ text: "ein Ort zwischen Bergen", say: "Das Tal: Das lange a steht ganz allein." },
			{ text: "ein Raum für viele", say: "Der Saal: Hier steht das a doppelt." },
			{ text: "abstimmen", say: "Die Wahl: Hier hilft ein stummes h." },
		],
	},
	finalLook: "2",
	again: "Die Wörter noch einmal vergleichen",
	headline: "Ein langes a und drei Schreibweisen",
	hook: "Emre singt „aaaa“. Such drei Wörter mit diesem langen a. Klingen sie gleich?",
	found:
		"Dein Ohr hört dreimal dasselbe lange a. Das Auge sieht drei Schreibweisen: a, aa und ah.",
	pieces: [
		{
			kind: "text",
			title: "Oft genügt ein Buchstabe",
			text: "Ein langer Vokal braucht nicht immer ein besonderes Zeichen. „Tal“, „Hut“ und „Ton“ schreibst du ganz einfach.",
			chips: [[c("subject", "Tal"), c("subject", "Hut"), c("subject", "Ton")]],
		},
		{
			kind: "text",
			title: "Langes i: meist ie",
			text: "In vielen Wörtern wird das lange i zu „ie“. Einige haben nur ein i. Die merkst du dir.",
			chips: [
				[c("dative", "Brief"), c("dative", "Lied"), c("dative", "viel")],
				[c("accusative", "Tiger", "merken"), c("accusative", "Igel", "merken")],
			],
		},
		{
			kind: "text",
			title: "Das stumme h",
			text: "Ein Dehnungs-h kann vor l, m, n oder r stehen. Es muss aber nicht: „Tal“ und „Ton“ haben keins.",
			chips: [[c("verb", "Wahl"), c("verb", "nehmen"), c("verb", "Zahn"), c("verb", "Ohr")]],
		},
		{
			kind: "text",
			title: "Doppelt gemoppelt",
			text: "Wenige Wörter haben einen doppelten Vokal: aa, ee oder oo. Auch diese Wörter lernst du am besten auswendig.",
			look: "2",
		},
	],
	rounds: [
		place(
			"boxes",
			"Wie wird es lang?",
			"Schau genau hin und sortiere.",
			[
				["h", "mit h", "verb"],
				["two", "doppelt", "genitive"],
				["ie", "ie", "dative"],
				["one", "ohne Zeichen", "subject"],
			],
			[
				["Wahl", "h", "Hinter dem a steht noch etwas Stummes."],
				["Zahn", "h", "Hinter dem a steht noch etwas Stummes."],
				["See", "two", "Zähl die Buchstaben e."],
				["Boot", "two", "Zähl die Buchstaben o."],
				["Lied", "ie", "Schau, was hinter dem i steht."],
				["Tal", "one", "Hier steht nur ein a."],
				["Brot", "one", "Hier steht nur ein o."],
			],
			"Vier Wege zum langen Laut. Du erkennst sie alle.",
		),
		place(
			"line",
			"Lücken im Reisebericht",
			"Welche Schreibung passt?",
			[
				["boat", "Wir fuhren mit dem ", "genitive"],
				["lake", " über den ", "genitive"],
				["many", ". Dort lebten ", "dative"],
				["ear", " Fische. Mir lief Wasser ins ", "verb"],
			],
			[
				["Boot", "boat", "Damit fährt man auf dem Wasser."],
				["See", "lake", "Das ist ein großes Gewässer."],
				["viele", "many", "Es waren nicht nur zwei Fische."],
				["Ohr", "ear", "Damit hörst du."],
			],
			"Alle Wörter sitzen. Und das Ohr ist auch wieder trocken.",
			{ tail: "." },
		),
		mark(
			"text",
			"Vier Fehler im Zoo",
			"Markiere die vier Wörter, die falsch geschrieben sind.",
			[
				["Der", "Das Wort stimmt."],
				["Tieger", "Richtig entdeckt: „Tiger“ hat nur ein i.", true],
				["hat scharfe", "Hier stimmt alles."],
				["Zäne.", "Richtig entdeckt: „Zähne“ kommt von „Zahn“ mit h.", true],
				["Er liegt am", "Hier stimmt alles."],
				["Seh", "Richtig entdeckt: „See“ hat zwei e.", true],
				["und hört auf jeden", "Hier stimmt alles."],
				["Tohn.", "Richtig entdeckt: „Ton“ kommt ohne h aus.", true],
			],
			"„Der Tiger hat scharfe Zähne. Er liegt am See und hört auf jeden Ton.“",
		),
	],
	tips: [
		"Denk an Wahl, nehmen, Zahn und Ohr. Was steht hinter dem h?",
		"Sprich die Wörter laut. In welchen hörst du ein langes i?",
		"Der große Raum hat ein doppeltes a.",
	],
	slips: [
		"Vor b, d, g und p steht kein Dehnungs-h. Denk an „Zahl“ und „Uhr“.",
		"Das t gehört nicht dazu. Denk an „Sohn“ und „Bohne“.",
	],
	jobs: [
		"Sortier vier Wörter: Wie zeigt sich der lange Vokal?",
		"„Ton“ und „Sohn“: Warum hilft Hören allein nicht?",
	],
	starts: ["Mit Dehnungs-h: …", "Mit doppeltem Vokal: …"],
	practice: {
		1: [
			tap(
				"withh",
				"In welchen zwei Wörtern steckt ein Dehnungs-h?",
				["Zahl", "Schal", "Stuhl", "Haus"],
				[0, 2],
				"In „Zahl“ und „Stuhl“ steht das stumme h vor dem l. Das h in „Haus“ hörst du.",
				"Such ein h, das man nicht hört.",
			),
		],
		2: [
			choice(
				"why",
				"„Ton“ und „Sohn“ klingen gleich lang. Woher weißt du, welches Wort ein h hat?",
				"Ich habe es mir gemerkt oder schlage nach.",
				["Ich höre das h, wenn ich langsam spreche.", "Vor n steht immer ein h."],
				"Das Dehnungs-h ist stumm. Aus dem Klang allein kannst du es nicht vorhersagen.",
			),
			choice(
				"meaning",
				"„Der Müller … das Korn.“ und „Die Künstlerin … ein Bild.“ Was passt?",
				"mahlt – malt",
				["malt – mahlt", "mahlt – mahlt"],
				"Der Müller mahlt mit h, die Künstlerin malt ohne h. Die Bedeutung entscheidet.",
			),
			choice(
				"row",
				"Welche Reihe ist ganz richtig geschrieben?",
				"Igel, Brief, Zoo, Uhr",
				["Iegel, Brief, Zoo, Uhr", "Igel, Brif, Zo, Uhr"],
				"„Igel“ hat nur ein i, „Brief“ hat ie, „Zoo“ hat zwei o und „Uhr“ ein Dehnungs-h.",
			),
		],
	},
};

const schaerfung: StudioLesson = {
	id: "d5-schaerfung",
	scene: "picture",
	picture: hutOrHats,
	explore: {
		kind: "words",
		slots: ["Vor den Bergen:", ["Hüte", "Hütte"], "und", ["Rate", "Ratte"]],
		goal: "a1 b1",
		say: "Eine Hütte und eine Ratte! Der doppelte Buchstabe macht den Vokal kurz.",
	},
	finalLook: "a1 b1",
	again: "Die Wortpaare noch einmal hören",
	headline: "Aus Hüten wird eine Hütte",
	hook: "Hier fehlt etwas! Tausche die Wörter, bis eine Hütte und eine Ratte zu sehen sind.",
	found:
		"Ein t mehr, und schon sprichst du den Vokal davor kurz. Das ändert das ganze Wort.",
	pieces: [
		{
			kind: "text",
			title: "Kurz oder lang?",
			text: "Sprich das Wort laut. Bei „Rate“ kannst du das a lange halten, bei „Ratte“ nicht.",
			chips: [
				[c("subject", "Rate", "langes a"), c("verb", "Ratte", "kurzes a")],
				[c("subject", "kam", "langes a"), c("verb", "Kamm", "kurzes a")],
			],
		},
		{
			kind: "text",
			title: "Nur ein Laut danach? Verdoppeln!",
			text: "Hörst du nach dem kurzen, betonten Vokal nur einen Konsonanten, schreibst du ihn meist doppelt.",
			chips: [[c("verb", "rennen"), c("verb", "Kamm"), c("verb", "Hütte")]],
		},
		{
			kind: "text",
			title: "ck und tz",
			text: "Statt „kk“ schreibst du „ck“, statt „zz“ schreibst du „tz“. In Fremdwörtern gibt es Ausnahmen, zum Beispiel „Pizza“.",
			chips: [[c("genitive", "backen"), c("genitive", "Katze"), c("plain", "Pizza", "Ausnahme")]],
		},
		{
			kind: "text",
			title: "Zwei verschiedene Laute danach",
			text: "Folgen schon verschiedene Konsonanten, brauchst du nichts zu verdoppeln. Bist du unsicher, hilft das Wörterbuch.",
			chips: [[c("dative", "Kan-te", "n und t"), c("dative", "Win-ter", "n und t")]],
		},
	],
	rounds: [
		place(
			"boxes",
			"Ohren auf!",
			"Sprich jedes Wort laut. Ist der betonte Vokal kurz oder lang?",
			[
				["short", "kurz", "verb"],
				["long", "lang", "subject"],
			],
			[
				["Kamm", "short", "Kannst du das a lange halten? Hier nicht."],
				["Katze", "short", "Kannst du das a lange halten? Hier nicht."],
				["Suppe", "short", "Kannst du das u lange halten? Hier nicht."],
				["kam", "long", "Hier kannst du das a lange halten: kaaam."],
				["Haken", "long", "Hier kannst du das a lange halten: Haaaken."],
				["Hupe", "long", "Hier kannst du das u lange halten: Huuupe."],
			],
			"Dein Ohr unterscheidet kurz und lang.",
		),
		place(
			"line",
			"In der Küche",
			"Setze die fehlenden Buchstaben ein.",
			[
				["back", "Heute ba", "genitive"],
				["cat", "en wir Plätzchen. Die Ka", "genitive"],
				["corner", "e sitzt an der Tischka", "dative"],
				["run", "e. Plötzlich ren", "verb"],
			],
			[
				["ck", "back", "Kurzes a und ein k-Laut: Statt „kk“ schreibst du …"],
				["tz", "cat", "Kurzes a und ein z-Laut: Statt „zz“ schreibst du …"],
				["nt", "corner", "Hier folgen zwei verschiedene Laute."],
				["n", "run", "Nach dem kurzen e hörst du nur einen Laut. Also doppelt."],
			],
			"Alle Lücken sind gefüllt. Nur die Plätzchen sind verschwunden.",
			{ tail: "t sie davon!" },
		),
		mark(
			"text",
			"Fehlerjagd auf der Hütte",
			"Markiere die vier Wörter, die falsch geschrieben sind.",
			[
				["Im", "Das Wort stimmt."],
				["Wintter", "Richtig entdeckt: Nach dem i stehen schon n und t.", true],
				["sitzen wir in der", "Hier stimmt alles."],
				["Hüte.", "Richtig entdeckt: Gemeint ist die „Hütte“ mit kurzem ü.", true],
				["Es gibt heiße", "Hier stimmt alles."],
				["Supe.", "Richtig entdeckt: „Suppe“ hat ein kurzes u.", true],
				["Die", "Das Wort stimmt."],
				["Kazze", "Richtig entdeckt: Statt „zz“ schreibst du „tz“.", true],
				["schnurrt.", "Hier stimmt alles."],
			],
			"Winter, Hütte, Suppe, Katze: Jetzt ist es richtig gemütlich.",
		),
	],
	tips: [
		"Denk an „backen“ und „Katze“.",
		"Das Tier hat ein kurzes a.",
		"Kurzes a, danach ein k-Laut.",
	],
	slips: [
		"Einzeln stehen k und z nach einem langen Vokal oder einem Konsonanten.",
		"ch und ss gehören zu anderen Lauten.",
	],
	jobs: [
		"Erklär „Kamm“, „Katze“ und „Kante“.",
		"„Kam“ und „Kamm“: Schreib zwei Sätze und erklär den Unterschied.",
	],
	starts: ["In „Kamm“ ist das a …", "Bei „Katze“ steht tz, weil …"],
	practice: {
		1: [
			choice(
				"bed",
				"„Ich liege im Be?.“ Wie schreibst du das Wort?",
				"Bett",
				["Bet", "Beet"],
				"Das e ist kurz, danach kommt nur ein Laut. Im „Beet“ mit langem e wachsen Blumen.",
				"Sprich das Wort. Ist das e kurz oder lang?",
			),
		],
		2: [
			choice(
				"explain",
				"Warum schreibt man „Kante“ nicht mit „nn“?",
				"Nach dem kurzen a folgen schon zwei verschiedene Laute: n und t.",
				["Das a in „Kante“ ist lang.", "Vor t steht nie ein doppelter Buchstabe, das ist überall so."],
				"Bei verschiedenen Konsonanten nach dem kurzen Vokal musst du nichts verdoppeln.",
			),
			tap(
				"wrong",
				"Welche zwei Wörter sind falsch geschrieben?",
				["Decke", "Sakk", "Mütze", "Blizz"],
				[1, 3],
				"Richtig sind „Sack“ mit ck und „Blitz“ mit tz.",
			),
			choice(
				"comb",
				"In welchem Satz stimmt beides?",
				"„Tom kam mit einem Kamm ins Bad.“",
				["„Tom kamm mit einem Kam ins Bad.“", "„Tom kamm mit einem Kamm ins Bad.“"],
				"„Kam“ hat ein langes a, „Kamm“ ein kurzes. Deshalb hat nur „Kamm“ zwei m.",
			),
		],
	},
};

const verlaengern: StudioLesson = {
	id: "d5-verlaengern",
	scene: "picture",
	picture: hiddenLetter,
	explore: {
		kind: "finds",
		spots: [
			{ id: "dog", x: 104, y: 230, r: 64, label: "Den Hund verdoppeln", ask: "Hun?", answer: "Hun-de! Jetzt hörst du das d." },
			{ id: "korb", x: 302, y: 230, r: 64, label: "Den Korb verdoppeln", ask: "Kor?", answer: "Kör-be! Jetzt hörst du das b." },
			{ id: "berg", x: 500, y: 230, r: 64, label: "Den Berg verdoppeln", ask: "Ber?", answer: "Ber-ge! Jetzt hörst du das g." },
			{ id: "baum", x: 698, y: 230, r: 64, label: "Aus vielen Bäumen einen machen", ask: "B?me", answer: "Baum! Aus au wird äu." },
		],
	},
	finalLook: "0 dog korb berg baum",
	again: "Die Wortpaare noch einmal prüfen",
	headline: "Zwei Hunde lösen den d-Fall",
	hook: "Unter jedem Bild fehlt etwas. Tippe es an. Was hilft dir beim Schreiben?",
	found:
		"Aus einem Hund werden zwei Hunde, und schon hörst du das d. Bei „Bäume“ hilft dir „Baum“.",
	pieces: [
		{
			kind: "text",
			title: "Am Ende klingt es hart",
			text: "„Hund“ klingt wie „Hunt“, „Korb“ wie „Korp“, „Berg“ oft wie „Berk“. Dein Ohr allein genügt hier nicht.",
			chips: [[c("verb", "d klingt wie t"), c("verb", "b klingt wie p"), c("verb", "g klingt wie k")]],
		},
		{
			kind: "text",
			title: "Mach das Wort länger",
			text: "Häng etwas an, sodass ein Vokal folgt. Dann hörst du den richtigen Buchstaben.",
			chips: [
				[c("subject", "Korb"), c("dative", "Kör-be", "Mehrzahl")],
				[c("subject", "gelb"), c("dative", "das gel-be Blatt", "Adjektiv")],
			],
		},
		{
			kind: "text",
			title: "Bei Verben: die Grundform",
			text: "„Er schreibt“: b oder p? „Schreiben“ verrät es dir.",
			chips: [
				[c("verb", "schreibt"), c("dative", "schrei-ben")],
				[c("verb", "fliegt"), c("dative", "flie-gen")],
			],
		},
		{
			kind: "text",
			title: "ä oder e, äu oder eu?",
			text: "Such ein verwandtes Wort mit a oder au. Gibt es eins, schreibst du ä oder äu. Der Wortstamm bleibt erkennbar.",
			chips: [
				[c("subject", "Bäume"), c("accusative", "Baum")],
				[c("subject", "Äpfel"), c("accusative", "Apfel")],
			],
		},
	],
	rounds: [
		place(
			"rows",
			"Finde das Beweiswort",
			"Welche Form macht den Buchstaben hörbar?",
			[
				["hun", "Hun? (d/t)", "subject", "Hund"],
				["gel", "gel? (b/p)", "accusative", "gelb"],
				["fli", "flie?t (g/k)", "verb", "fliegt"],
				["mau", "M?se (äu/eu)", "genitive", "Mäuse"],
			],
			[
				["Hunde", "hun", "Such die Mehrzahl des Tieres."],
				["das gelbe Blatt", "gel", "Such das Adjektiv vor einem Nomen."],
				["fliegen", "fli", "Such die Grundform des Verbs."],
				["Maus", "mau", "Such die Einzahl des Tieres."],
			],
			"Vier Beweise, vier richtige Wörter.",
		),
		place(
			"boxes",
			"Welcher Trick hilft?",
			"Sortiere die Wörter nach der passenden Strategie.",
			[
				["long", "verlängern", "dative"],
				["kin", "verwandtes Wort mit a/au", "accusative"],
			],
			[
				["Wal? (d/t)", "long", "Ein Wal…, viele Wäl… Was hörst du?"],
				["lie? (b/p)", "long", "Ein lie…er Hund. Was hörst du?"],
				["Zwer? (g/k)", "long", "Sieben Zwer…e. Was hörst du?"],
				["H?ser (äu/eu)", "kin", "Es gibt ein Haus und viele davon."],
				["K?lte (ä/e)", "kin", "Es ist kalt."],
			],
			"Wald, lieb, Zwerg, Häuser, Kälte: Du kennst den richtigen Trick.",
		),
		mixer(
			"Am Berg",
			"Wähle die richtige Schreibung und den richtigen Grund.",
			["0", "0 berg", "0 berg baum", "0 dog korb berg baum"],
			[
				[
					"Der",
					[
						["Berk", "Verlängere: viele Ber-ge."],
						["Berg", "Die Berge: Du hörst das g.", true],
					],
					"ist steil.",
				],
				[
					"Oben stehen viele",
					[
						["Bäume,", "Der Baum: Aus au wird äu.", true],
						["Beume,", "Gibt es ein verwandtes Wort mit au?"],
					],
				],
				[
					"und ein Hund",
					[
						["bellt.", "Bellen: Hier gibt es kein verwandtes Wort mit a.", true],
						["bällt.", "Gibt es ein verwandtes Wort mit a? Hier nicht."],
					],
				],
			],
			"Verlängern, ableiten, prüfen. So kommst du sicher oben an.",
		),
	],
	tips: [
		"Häng etwas an das Wort an.",
		"Wie heißt die Mehrzahl von „Korb“?",
		"Such ein verwandtes Wort mit au.",
	],
	slips: [
		"Am Ende klingt d wie t. Du brauchst eine längere Form.",
		"Ein anderes Wort hilft nicht. Bleib bei „Hund“ und mach es länger.",
	],
	jobs: [
		"Welcher Buchstabe fehlt? Nenne jeweils eine Prüfform.",
		"„Ber?“ und „B?me“: Erklär zwei Strategien.",
	],
	starts: ["Hun? → …", "gel? → …", "flie?t → …"],
	practice: {
		1: [
			choice(
				"path",
				"„Der We? ist lang.“ g oder k? Welche Form beweist es?",
				"Wege",
				["Straße", "weit"],
				"„We-ge“: Zwischen den Vokalen hörst du das g.",
				"Bilde die Mehrzahl.",
			),
		],
		2: [
			tap(
				"two",
				"Welche zwei Wörter sind falsch geschrieben?",
				["Kint", "Bild", "Träume", "Leute", "Reuber"],
				[0, 4],
				"„Kin-der“ zeigt das d, „rauben“ zeigt das äu. „Leute“ hat kein verwandtes Wort mit au.",
			),
			choice(
				"verb",
				"„Sie le?t ihr Buch auf den Tisch.“ Was prüfst du?",
				"„legen“, also: legt",
				["„lecken“, also: leckt", "„Leck“, also: lekt"],
				"Die Grundform „le-gen“ macht das g hörbar.",
			),
			choice(
				"both",
				"Welches Wort brauchst du für „die Räder“ und warum?",
				"„Rad“, denn dort steht ein a, und „Rä-der“ zeigt das d",
				["„Rede“, denn das klingt ähnlich", "„Rat“, denn dort hört man ein t"],
				"„Rad“ und „Räder“ helfen sich gegenseitig: Das eine zeigt das a, das andere das d.",
			),
		],
	},
};

const grossUndS: StudioLesson = {
	id: "d5-gross-und-s",
	scene: "picture",
	picture: beeOrSnake,
	explore: {
		kind: "choose",
		options: [
			{
				text: "Häuser",
				say: "Häu-ser: Das s summt weich wie eine Biene. Also schreibst du auch „Haus“ mit s.",
			},
			{
				text: "Füße",
				say: "Fü-ße: Das zischt scharf, und das ü davor ist lang. Also schreibst du „Fuß“ mit ß.",
			},
			{
				text: "müssen",
				say: "müs-sen: Das zischt auch scharf, aber das ü ist kurz. Also schreibst du „muss“ mit ss.",
			},
		],
	},
	finalLook: "2",
	again: "Die Sätze mit Lücken noch einmal lesen",
	headline: "Summt es oder zischt es?",
	hook: "Drei Wörter sind nicht fertig. Mach sie länger und sprich laut mit: Summt es oder zischt es?",
	found:
		"Die längere Form hilft: Summt das s weich, schreibst du s. Zischt es scharf, zählt der Vokal davor.",
	pieces: [
		{
			kind: "text",
			title: "Nomen mit der Artikelprobe finden",
			text: "Satzanfänge und Nomen schreibst du groß. Auch eine Tätigkeit kann ein Nomen sein. Der Artikel verrät es.",
			chips: [
				[c("plain", "Wir laufen schnell.", "Verb")],
				[c("subject", "Das schnelle Laufen", "Nomen"), c("plain", "macht Spaß.")],
			],
		},
		{
			kind: "text",
			title: "Höflich heißt groß",
			text: "„Sie“, „Ihnen“ und „Ihr“ schreibst du in der höflichen Anrede groß. In Briefen darfst du auch „Du“ und „Dein“ großschreiben.",
			chips: [
				[c("dative", "Können Sie uns helfen, Frau Kaya?", "Anrede")],
				[c("plain", "Mira und Lea sind da. Können sie helfen?", "keine Anrede")],
			],
		},
		{
			kind: "text",
			title: "Weich? Dann s",
			text: "Verlängere das Wort und sprich deutlich. Klingt das s weich, bleibt es ein einfaches s. Hörst du keinen Unterschied, hilft das Wörterbuch.",
			look: "1",
		},
		{
			kind: "text",
			title: "Scharf? Schau auf den Vokal",
			text: "Bleibt der Laut scharf und folgt im Stamm kein Mitlaut, zählt der betonte Vokal davor: kurz meist ss, lang oder Doppellaut ß.",
			chips: [
				[c("verb", "muss, Fluss", "kurz")],
				[c("accusative", "Fuß, Straße", "lang"), c("accusative", "heiß, draußen", "Doppellaut")],
			],
		},
		{
			kind: "text",
			title: "Versteckte Artikel",
			text: "In „beim“ steckt „bei dem“, in „zum“ steckt „zu dem“. Der Artikel macht die Tätigkeit zum Nomen.",
			chips: [[c("time", "beim", "bei dem"), c("subject", "Lesen", "Nomen")], [c("plain", "Wir lesen.", "Verb")]],
		},
		{
			kind: "text",
			title: "Merken und nachschlagen",
			text: "Manches musst du dir merken: „aus“ hat ein einfaches s. Fremdwörter schlägst du nach.",
			chips: [[c("time", "aus", "Merkwort"), c("genitive", "Team", "Fremdwort"), c("genitive", "Interview", "Fremdwort")]],
		},
	],
	rounds: [
		place(
			"boxes",
			"s, ss oder ß?",
			"Verlängere jedes Wort in Gedanken. Was gehört in die Lücke?",
			[
				["soft", "s", "accusative"],
				["double", "ss", "verb"],
				["sharp", "ß", "genitive"],
			],
			[
				["das Gra…", "soft", "Die Gräser: Das s summt weich."],
				["das Gla…", "soft", "Die Gläser: Das s summt weich."],
				["der Flu…", "double", "Die Flüsse: Es zischt, und der Vokal ist kurz."],
				["das Schlo…", "double", "Die Schlösser: Es zischt, und der Vokal ist kurz."],
				["der Gru…", "sharp", "Die Grüße: Es zischt, und der Vokal ist lang."],
				["hei…", "sharp", "Ein heißer Tag: Es zischt, und davor steht ein Doppellaut."],
			],
			"Sechs Lücken gefüllt. Deine Ohren haben gut gearbeitet!",
		),
		place(
			"boxes",
			"Groß oder klein?",
			"Alle Karten sind kleingeschrieben. Auf welchen steht ein Nomen?",
			[
				["big", "mit Nomen: groß", "subject"],
				["small", "ohne Nomen: klein", "plain"],
			],
			[
				["beim lesen", "big", "„Beim“ heißt „bei dem“: bei dem Lesen."],
				["das schnelle laufen", "big", "Der Artikel „das“ gehört zu „Laufen“."],
				["das team", "big", "Der Artikel passt: das Team."],
				["wir lesen laut", "small", "Wer tut hier etwas? „Lesen“ ist ein Verb."],
				["sie laufen schnell", "small", "Wer tut hier etwas? „Laufen“ ist ein Verb."],
			],
			"Beim Lesen, das schnelle Laufen, das Team: Der Artikel verrät das Nomen.",
		),
		mixer(
			"Post an Frau Kaya",
			"Such in jeder Zeile die richtige Schreibung.",
			null,
			[
				[
					"Liebe Frau Kaya, können",
					[
						["sie", "Du sprichst Frau Kaya höflich an. Wie schreibst du die Anrede?"],
						["Sie", "Höfliche Anrede: groß.", true],
					],
					"uns helfen?",
				],
				[
					"Wir üben das schnelle",
					[
						["Laufen", "„Das schnelle Laufen“: Der Artikel zeigt das Nomen.", true],
						["laufen", "Davor steht „das schnelle“. Welche Wortart folgt dann?"],
					],
					"auf dem Hof.",
				],
				[
					"Unser",
					[
						["team", "„Das Team“: Der Artikel passt. Also?"],
						["Tiem", "Das i hörst du, aber es ist ein englisches Wort. Schlag nach!"],
						["Team", "Nomen, groß und richtig nachgeschlagen.", true],
					],
					"freut sich auf Ihren Besuch.",
				],
			],
			"Der Brief kann in den Umschlag.",
		),
	],
	tips: [
		"Sprich beide Wörter langsam. Wie lang ist das u?",
		"Frau Kaya wird höflich angesprochen.",
		"Prüfe drei Stellen: das Nomen, „Häuser“ und das kurze u.",
	],
	slips: [
		"Sprich langsam: muss, Fuuuß. Klingt das u gleich?",
		"Schau auf „Straße“ und „Kuss“. Die Stelle im Wort entscheidet nicht.",
	],
	jobs: [
		"Verbessere drei Zeilen und begründe.",
		"Schreib Frau Kaya zwei höfliche Sätze.",
	],
	starts: ["Das Team …", "„Haus“ schreibt man …", "„muss“ schreibt man …"],
	practice: {
		1: [
			tap(
				"nouns",
				"Zwei Nomen sind hier noch kleingeschrieben. Tippe sie an.",
				["Das", "laute", "rufen", "stört", "uns", "beim", "lesen."],
				[2, 6],
				"„Das laute Rufen“ und „beim Lesen“: Beide Tätigkeiten sind hier Nomen.",
				"Such die Artikel. „Beim“ heißt „bei dem“.",
			),
		],
		2: [
			choice(
				"both",
				"Welcher Satz ist richtig geschrieben?",
				"Beim Lesen ist es im Haus heiß.",
				["Beim lesen ist es im Haus heiß.", "Beim Lesen ist es im Hauß heiss."],
				"„Beim Lesen“ heißt „bei dem Lesen“. „Häuser“ zeigt das s, und nach dem Doppellaut in „heiß“ steht ß.",
			),
			tap(
				"polite",
				"Der Brief geht an Frau Kaya. Welche zwei Wörter musst du großschreiben?",
				["Können", "sie", "kommen?", "Wir", "bringen", "ihnen", "Kuchen", "mit."],
				[1, 5],
				"„Sie“ und „Ihnen“ sprechen Frau Kaya höflich an.",
			),
			choice(
				"long",
				"„Wir gie_en die Blumen und schlie_en das Tor.“ Was fehlt in beiden Lücken?",
				"ß, denn das i ist lang",
				["ss, denn der Laut ist scharf", "s, denn der Laut ist weich"],
				"„Gießen“ und „schließen“: Der Laut ist scharf, und das lange i schreibst du hier mit ie.",
			),
		],
	},
};

const woertlicheRede: StudioLesson = {
	id: "d5-woertliche-rede",
	scene: "picture",
	picture: speechMarks,
	explore: {
		kind: "choose",
		options: [
			{ text: "Begleitsatz vorne", say: "Doppelpunkt! Dann kommt die Rede in Anführungszeichen." },
			{ text: "Begleitsatz hinten", say: "Der Punkt der Rede fällt weg. Hinter dem Schlusszeichen steht ein Komma." },
			{ text: "Begleitsatz mittendrin", say: "Zwei Kommas halten ihn fest. Die Rede geht klein weiter." },
		],
	},
	finalLook: "3",
	again: "Die Rohfassung noch einmal lesen",
	headline: "„Ich hole dich ab“, sagte Tim",
	hook: "Tim sagt etwas. Wo fängt seine Rede an, wo hört sie auf? Setz den Begleitsatz.",
	found:
		"Blau ist, was Tim sagt. Rot ist der Begleitsatz. Wandert er, wandern auch die Satzzeichen.",
	pieces: [
		{
			kind: "text",
			title: "Vorne: Doppelpunkt",
			text: "Der Doppelpunkt kündigt an: Gleich spricht jemand. Die Rede beginnt mit einem Großbuchstaben.",
			chips: [[c("verb", "Tim fragte:"), c("subject", "„Kommst du mit?“")]],
		},
		{
			kind: "text",
			title: "Hinten: Komma",
			text: "Nach dem Schlusszeichen steht ein Komma. Frage- und Ausrufezeichen bleiben in der Rede. Der Punkt einer Aussage fällt weg.",
			chips: [
				[c("subject", "„Kommst du mit?“"), c("verb", ", fragte Tim.")],
				[c("subject", "„Ich hole dich ab“"), c("verb", ", sagte Tim.")],
			],
		},
		{
			kind: "text",
			title: "Mitten im Satz: zwei Kommas",
			text: "Der Begleitsatz unterbricht die Rede. Danach geht derselbe Satz weiter, also klein.",
			chips: [[c("subject", "„Morgen“"), c("verb", ", sagte Tim, "), c("subject", "„hole ich dich ab.“")]],
		},
	],
	rounds: [
		place(
			"line",
			"Zeichen für Mia und Sami",
			"Setze die fehlenden Satzzeichen ein.",
			[
				["colon", "Mia fragte", "verb"],
				["ask", " „Wo liegt mein Heft", "subject"],
				["end", "", "subject"],
				["comma", " „Es liegt im Regal“", "verb"],
			],
			[
				[":", "colon", "Der Begleitsatz steht vorne. Was kündigt die Rede an?"],
				["?", "ask", "Mia stellt eine Frage."],
				["“", "end", "Hier hört auf, was Mia sagt."],
				[",", "comma", "Der Begleitsatz steht hinten. Er wird abgetrennt."],
			],
			"Jetzt weiß jeder, wer was gesagt hat.",
			{ tail: " sagte Sami.", fresh: ["comma"] },
		),
		mark(
			"text",
			"Welche Sätze stimmen?",
			"Markiere die drei Sätze mit richtigen Zeichen.",
			[
				["Jo rief: „Komm her!“", "Ja: Begleitsatz, Doppelpunkt, Rede.", true],
				["„Komm her“, rief Jo!", "Das Ausrufezeichen gehört in die Rede."],
				["„Komm her!“, rief Jo.", "Ja: Das Ausrufezeichen bleibt in der Rede.", true],
				["„Ich komme.“, sagte Mia.", "Der Punkt der Rede fällt vor dem Komma weg."],
				["„Ich komme“, sagte Mia.", "Ja: kein Punkt, aber ein Komma.", true],
				["Mia sagte, „Ich komme.“", "Vor der Rede steht ein Doppelpunkt."],
			],
			"Du hast ein Auge für Satzzeichen.",
		),
		mixer(
			"Mias letzter Satz",
			"Mia flüstert: Morgen bringe ich es zurück. Der Begleitsatz soll in die Mitte.",
			["0", "2", "2", "3"],
			[
				[
					"Anfang:",
					[
						["„Morgen,“", "Das Komma steht außerhalb der Anführungszeichen."],
						["„Morgen“,", "Erst das Schlusszeichen, dann das Komma.", true],
					],
				],
				[
					"Mitte:",
					[
						["flüsterte Mia,", "Auch hinter dem Begleitsatz steht ein Komma.", true],
						["flüsterte Mia.", "Die Rede ist noch nicht zu Ende. Kein Punkt!"],
					],
				],
				[
					"Ende:",
					[
						["„Bringe ich es zurück.“", "Der Satz geht weiter. Groß oder klein?"],
						["„bringe ich es zurück.“", "Derselbe Satz geht klein weiter.", true],
					],
				],
			],
			"„Morgen“, flüsterte Mia, „bringe ich es zurück.“ Das war die schwerste Form!",
		),
	],
	tips: [
		"Es kündigt an, dass gleich jemand spricht.",
		"Bei einer Aussage fällt der Schlusspunkt der Rede weg.",
		"Wer fragt etwas: Mia oder der Begleitsatz?",
	],
	slips: [
		"Das Komma steht, wenn der Begleitsatz hinten folgt.",
		"Gesucht ist das Zeichen mit zwei Punkten.",
	],
	jobs: [
		"Setz die Zeichen in den ersten beiden Zeilen.",
		"Schieb den Begleitsatz in die Mitte und schreib einen Ausruf.",
	],
	starts: ["Mia fragt: …", "„…“, sagt …"],
	practice: {
		1: [
			choice(
				"colon",
				"Der Begleitsatz steht vorne. Welche Fassung stimmt?",
				"Sami sagte: „Das ist mein Stift.“",
				["Sami sagte, „das ist mein Stift.“", "Sami sagte: Das ist mein Stift."],
				"Doppelpunkt, Anführungszeichen, Großbuchstabe: Alles ist da.",
				"Such den Doppelpunkt und beide Anführungszeichen.",
			),
		],
		2: [
			tap(
				"spoken",
				"Welche Teile spricht Nuri wirklich?",
				["„Wenn es regnet“,", "erklärte Nuri,", "„spielen wir drinnen.“", "Dann ging er los."],
				[0, 2],
				"Die Rede steht in Anführungszeichen. „Erklärte Nuri“ ist der eingeschobene Begleitsatz.",
			),
			choice(
				"shout",
				"„Achtung“ soll ein Ausruf sein, der Begleitsatz steht hinten. Was ist richtig?",
				"„Achtung!“, rief Lina.",
				["„Achtung“!, rief Lina.", "„Achtung!“ Rief Lina."],
				"Das Ausrufezeichen steht in der Rede. Danach folgen Schlusszeichen und Komma.",
			),
			choice(
				"middle",
				"Welche Fassung hat einen richtig eingeschobenen Begleitsatz?",
				"„Vielleicht“, meinte Ari, „kommt er später.“",
				["„Vielleicht, meinte Ari, kommt er später.“", "„Vielleicht“ meinte Ari „kommt er später.“"],
				"Ari sagt nicht „meinte Ari“. Deshalb steht der Begleitsatz außerhalb und zwischen zwei Kommas.",
			),
		],
	},
};

const kommas: StudioLesson = {
	id: "d5-kommas",
	scene: "picture",
	picture: eatOpa,
	explore: {
		kind: "choose",
		options: [
			{ text: "Wir essen Opa!", say: "Hilfe! Ohne Komma landet Opa im Topf." },
			{ text: "Wir essen, Opa!", say: "Puh. Das Komma zeigt: Opa wird angesprochen. Er isst mit." },
			{ text: "Opa, wir essen!", say: "Steht die Anrede vorne, kommt das Komma direkt dahinter." },
		],
	},
	finalLook: "2",
	again: "Die Zeilen ohne Kommas noch einmal lesen",
	headline: "Komma rettet Opa",
	hook: "Zwei Kinder haben Hunger. Probier die drei Sätze und pass gut auf Opa auf!",
	found:
		"Ein kleiner Strich, und Opa ist gerettet. Kommas zeigen, was zusammengehört.",
	pieces: [
		{
			kind: "text",
			title: "Anrede",
			text: "Sprichst du jemanden an, trennst du die Anrede mit einem Komma ab.",
			look: "3",
		},
		{
			kind: "text",
			title: "Aufzählung",
			text: "Zwischen gleichen Teilen steht ein Komma. Vor „und“ oder „oder“ steht in einer einfachen Aufzählung keins.",
			chips: [[c("accusative", "Papier,"), c("accusative", "Stifte"), c("time", "und"), c("accusative", "Kleber")]],
		},
		{
			kind: "text",
			title: "Nebensatz",
			text: "Ein Nebensatz wird immer mit Komma abgetrennt, egal ob er vorne oder hinten steht.",
			chips: [
				[c("subject", "Mira bleibt,"), c("genitive", "weil sie hilft.")],
				[c("genitive", "Weil sie hilft,"), c("subject", "bleibt Mira.")],
			],
		},
		{
			kind: "text",
			title: "Hier kommt keins hin",
			text: "Zwischen ein Verb und seine Ergänzung setzt du kein Komma. Such zuerst die finiten Verben und die Satzgrenze.",
			chips: [
				[c("subject", "Mira"), c("verb", "holt"), c("accusative", "das Papier.", "kein Komma davor")],
			],
		},
	],
	rounds: [
		mark(
			"text",
			"Hier fehlt ein Komma",
			"Tippe jedes Wort an, nach dem ein Komma stehen muss. Es sind drei.",
			[
				["Mira", "Ja: Mira wird angesprochen.", true],
				["hol bitte", "Der Satz läuft hier einfach weiter."],
				["Papier", "Ja: Die Aufzählung geht weiter.", true],
				["Stifte", "Danach kommt „und“. Da steht hier kein Komma."],
				["und Kleber.", "Hier endet der Satz mit einem Punkt."],
				["Sami bastelt", "Der Hauptsatz ist hier noch nicht zu Ende."],
				["ein Schild", "Ja: Danach beginnt der Nebensatz mit „weil“.", true],
				["weil", "Das Komma steht vor „weil“, nicht dahinter."],
				["Besuch kommt.", "Hier endet der Satz mit einem Punkt."],
			],
			"„Mira, hol bitte Papier, Stifte und Kleber. Sami bastelt ein Schild, weil Besuch kommt.“",
		),
		place(
			"boxes",
			"Warum steht da ein Komma?",
			"Ordne jeden Satz dem Grund zu.",
			[
				["call", "Anrede", "subject"],
				["list", "Aufzählung", "accusative"],
				["sub", "Nebensatz", "genitive"],
			],
			[
				["Nuri, komm bitte!", "call", "Wer wird hier gerufen?"],
				["Ich mag Äpfel, Birnen und Nüsse.", "list", "Hier stehen gleiche Teile hintereinander."],
				["Wenn du magst, gehen wir.", "sub", "Schau, wo „magst“ steht."],
				["Ich weiß, dass du kommst.", "sub", "Schau, wo „kommst“ steht."],
				["Bitte hilf mir, Lina!", "call", "Wer soll hier helfen?"],
			],
			"Zu jedem Komma kennst du jetzt einen Grund.",
		),
		mixer(
			"Rettet Opa!",
			"Wähle immer die Fassung mit den richtigen Kommas.",
			["1", "0", "3", "2"],
			[
				[
					"Lina ruft:",
					[
						["Komm Opa das Essen ist fertig!", "Opa wird angesprochen. Wie zeigst du das?"],
						["Komm, Opa, das Essen ist fertig!", "Die Anrede steht mitten im Satz, zwischen zwei Kommas.", true],
					],
				],
				[
					"Es gibt",
					[
						["Suppe, Brot und Salat.", "Komma ja, aber nicht vor „und“.", true],
						["Suppe, Brot, und Salat.", "Vor „und“ steht hier kein Komma."],
					],
				],
				[
					"Opa",
					[
						["freut sich weil, er Hunger hat.", "Der Nebensatz beginnt schon mit „weil“."],
						["freut sich, weil er Hunger hat.", "Das Komma steht vor „weil“.", true],
					],
				],
			],
			"Opa sitzt am Tisch und lässt es sich schmecken.",
		),
	],
	tips: [
		"Wer wird angesprochen?",
		"Vor „und“ steht in der Aufzählung kein Komma.",
		"Such das finite Verb im Weil-Satz. Dahinter endet er.",
	],
	slips: [
		"Dort läuft der Satz weiter. Wer wird angesprochen?",
		"Vor „Tür“ gehört kein Komma. Wer wird angesprochen?",
	],
	jobs: [
		"Setz alle Kommas in den ersten beiden Zeilen.",
		"Schreib eine Anrede mit Liste und einen Satz mit „Weil“ am Anfang.",
	],
	starts: ["Mira, …", "Sami schneidet …"],
	practice: {
		1: [
			choice(
				"list",
				"Du brauchst vier Dinge. Welche Zeile stimmt?",
				"Schere, Kleber, Papier und Stifte",
				["Schere, Kleber, Papier, und Stifte", "Schere Kleber, Papier und Stifte"],
				"Zwischen die Teile kommt ein Komma, vor „und“ nicht.",
				"Zähl die Lücken. Nur vor „und“ bleibt es leer.",
			),
		],
		2: [
			choice(
				"front",
				"„Weil der Kleber leer ist hört Sami auf.“ Wo fehlt das Komma?",
				"nach „ist“",
				["nach „Weil“", "nach „Sami“"],
				"„Weil der Kleber leer ist“ ist der Nebensatz. Er endet mit dem Verb „ist“.",
			),
			tap(
				"right",
				"Welche zwei Sätze sind richtig?",
				["Ari, hilfst du mir?", "Wir spielen weil es schneit.", "Wir spielen, weil es schneit.", "Ari hilfst, du mir?"],
				[0, 2],
				"Die Anrede wird abgetrennt, und vor „weil“ steht ein Komma.",
			),
			tap(
				"extra",
				"In welchen zwei Zeilen steht ein Komma zu viel?",
				["Mira holt, das Papier.", "Mira, hol das Papier!", "Sami trägt, die Kiste.", "Sami hilft, weil Mia ruft."],
				[0, 2],
				"Zwischen Verb und Ergänzung steht kein Komma: „Mira holt das Papier.“",
			),
		],
	},
};

const woerterbuch: StudioLesson = {
	id: "d5-woerterbuch",
	scene: "picture",
	picture: dictionary,
	explore: {
		kind: "slide",
		from: "A",
		to: "M",
		label: "Durch das Wörterbuch blättern",
		goal: 2,
		stops: [
			"A wie Aula. Bis „gefunden“ ist es noch ein Stück.",
			"B wie Buch. Hier steht auch gleich die Mehrzahl: Bücher.",
			"F wie finden. Da ist es! „Gefunden“ steht im Artikel zu „finden“.",
			"G wie Garten und Geld. „Gefunden“ hat hier keinen eigenen Eintrag.",
			"I wie Interview. Zu weit geblättert!",
			"M wie Mannschaft. Viel zu weit!",
		],
	},
	finalLook: "2",
	again: "Die Wörterbucheinträge noch einmal lesen",
	headline: "„Gefunden“ war bei F versteckt",
	hook: "Emre sucht „gefunden“ im Wörterbuch. Blättere, bis du es entdeckst.",
	found:
		"Unter G war nichts! Verben stehen in der Grundform im Wörterbuch: „finden“.",
	pieces: [
		{
			kind: "text",
			title: "Buchstabe für Buchstabe",
			text: "Ein Wörterbuch folgt dem Alphabet. Ist der erste Buchstabe gleich, vergleichst du den zweiten, dann den dritten.",
			chips: [[c("start", "falten", "fa"), c("middle", "finden", "fi"), c("end", "Fund", "fu")]],
		},
		{
			kind: "text",
			title: "Such die Grundform",
			text: "Verben findest du im Infinitiv, Nomen meist im Singular.",
			chips: [
				[c("verb", "gefunden"), c("dative", "finden")],
				[c("subject", "Bücher"), c("dative", "Buch")],
			],
		},
		{
			kind: "text",
			title: "Was steht im Artikel?",
			text: "Zuerst kommt das Stichwort. Dann folgen Angaben, zum Beispiel „das“ für den Artikel und „Pl.“ für den Plural.",
			chips: [[c("verb", "Interview,", "Stichwort"), c("subject", "das.", "Artikel"), c("time", "Pl.: Interviews", "Mehrzahl")]],
		},
		{
			kind: "text",
			title: "Passt es zu deinem Satz?",
			text: "Lies auch die Bedeutung. Manche Wörter haben mehrere. Nimm die, die zu deinem Satz passt.",
			chips: [[c("accusative", "Bank", "zum Sitzen"), c("accusative", "Bank", "für Geld")]],
		},
	],
	rounds: [
		place(
			"steps",
			"Nach dem Alphabet",
			"Bring die Wörter in die richtige Reihenfolge.",
			[
				["one", "1", "start"],
				["two", "2", "middle"],
				["three", "3", "middle"],
				["four", "4", "middle"],
				["five", "5", "end"],
			],
			[
				["Fahne", "one", "Vergleiche den zweiten Buchstaben: a."],
				["Feder", "two", "Vergleiche den zweiten Buchstaben: e."],
				["finden", "three", "Vergleiche den zweiten und dritten Buchstaben: i, n."],
				["Fisch", "four", "Vergleiche den dritten Buchstaben: s kommt nach n."],
				["Fund", "five", "Vergleiche den zweiten Buchstaben: u."],
			],
			"Sogar „finden“ und „Fisch“ stehen richtig.",
		),
		place(
			"rows",
			"Unter welchem Stichwort?",
			"Welchen Eintrag schlägst du auf?",
			[
				["ran", "sie lief", "verb"],
				["houses", "Häuser", "subject"],
				["better", "am schönsten", "accusative"],
				["seen", "gesehen", "verb"],
			],
			[
				["laufen", "ran", "Such den Infinitiv zu „lief“."],
				["Haus", "houses", "Such die Einzahl."],
				["schön", "better", "Such die Grundstufe des Adjektivs."],
				["sehen", "seen", "Such den Infinitiv ohne „ge-“."],
			],
			"Du findest auch Wörter, die sich gut verstecken.",
		),
		mixer(
			"Korrigiere mit dem Wörterbuch",
			"„Wir haben die Büher gefonden und zwei Interwievs geführt.“",
			["0", "1", "2", "4"],
			[
				[
					"Wir haben die",
					[
						["Büher", "Schau unter „Buch“ nach. Wie heißt die Mehrzahl?"],
						["Bücher", "So steht es unter „Buch“: Pl.: Bücher.", true],
					],
				],
				[
					"",
					[
						["gefunden", "So steht es unter „finden“: Part. II.", true],
						["gefonden", "Schau unter „finden“ nach: Part. II."],
					],
				],
				[
					"und zwei",
					[
						["Interviews", "So steht es unter „Interview“: Pl.: Interviews.", true],
						["Interwievs", "Schau genau: erst v, dann iew."],
					],
					"geführt.",
				],
			],
			"Drei Stichwörter, drei Fehler weniger.",
		),
	],
	tips: [
		"Das Wörterbuch kennt nur die Grundform.",
		"Alle beginnen mit F. Vergleiche den zweiten Buchstaben.",
		"Was kommt im Alphabet früher: B oder I?",
	],
	slips: [
		"„Fand“ ist eine gebeugte Form. Such die Grundform.",
		"„Fund“ ist ein Nomen. Gesucht ist die Grundform des Verbs.",
	],
	jobs: [
		"Zwei Fehler stecken im Satz. Finde sie mit den Einträgen.",
		"„Interwievs“? Schlag nach und schreib einen neuen Satz.",
	],
	starts: ["Ich schlage nach unter …", "Richtig heißt es …"],
	practice: {
		1: [
			tap(
				"between",
				"Welche zwei Wörter stehen im Wörterbuch zwischen „Buch“ und „finden“?",
				["Dach", "Apfel", "Ente", "Garten"],
				[0, 2],
				"D und E liegen zwischen B und F. „Apfel“ kommt davor, „Garten“ danach.",
				"Sag das Alphabet auf: B, C, D, E, F.",
			),
		],
		2: [
			choice(
				"entry",
				"„Mannschaft, die. Pl.: Mannschaften.“ Was sagt „die“ in diesem Eintrag?",
				"Das Wort ist weiblich: die Mannschaft.",
				["Es gibt nur die Mehrzahl.", "Man schreibt das Wort klein."],
				"„Die“ ist hier der Artikel im Singular. Die Mehrzahl steht hinter „Pl.“.",
			),
			choice(
				"sense",
				"„Nach dem Spiel saßen wir auf der Bank.“ Welche Bedeutung schlägst du nach?",
				"Bank: Sitzgelegenheit für mehrere Personen",
				["Bank: Unternehmen, das Geld verwaltet", "Bank: Fluss in Asien"],
				"„Saßen“ zeigt dir, welche Bedeutung zu deinem Satz passt.",
			),
			choice(
				"third",
				"Welche Reihenfolge stimmt?",
				"Kamel – Kamin – Kamm – Kanne",
				["Kamm – Kamel – Kamin – Kanne", "Kanne – Kamel – Kamin – Kamm"],
				"Bei „Kam…“ entscheidet der vierte Buchstabe: e, i, m. „Kan…“ kommt danach.",
			),
		],
	},
};

const aehnlicheWoerter: StudioLesson = {
	id: "d5-aehnliche-woerter",
	scene: "picture",
	picture: soundAlikes,
	explore: {
		kind: "choose",
		options: [
			{ text: "seit oder seid?", say: "„Seit“ nennt eine Zeit. „Seid“ ist ein Verb und gehört zu „ihr“." },
			{ text: "viel oder fiel?", say: "„Viel“ ist eine Menge. „Fiel“ kommt vom Verb „fallen“." },
			{ text: "wieder oder wider?", say: "„Wieder“ heißt noch einmal. „Wider“ heißt gegen." },
			{ text: "Seite oder Saite?", say: "Die „Seite“ blätterst du um, die „Saite“ zupfst du." },
		],
	},
	finalLook: "1",
	again: "Die vier Prüfsätze noch einmal lesen",
	headline: "Vier Paare, ein Klang",
	hook: "Diese Wörter klingen gleich und bedeuten Verschiedenes. Tippe die Paare an!",
	found: "Hören allein hilft hier nicht. Du fragst: Was bedeutet das Wort, und welche Wortart ist es?",
	pieces: [
		{
			kind: "text",
			title: "seid oder seit?",
			text: "Gehört das Wort zu „ihr“, ist es die Verbform „seid“ mit d. Geht es um Zeit, schreibst du t.",
			chips: [[c("subject", "Ihr"), c("verb", "seid", "Verb"), c("plain", "bereit.")], [c("time", "seit gestern", "Zeit")]],
		},
		{
			kind: "text",
			title: "fiel oder viel?",
			text: "„Fiel“ gehört zu fallen, fiel, gefallen. „Viel“ ist das Gegenteil von „wenig“.",
			chips: [[c("verb", "Der Apfel fiel.", "Verb")], [c("accusative", "viel Obst", "Menge")]],
		},
		{
			kind: "text",
			title: "wieder oder wider?",
			text: "„Wieder“ mit ie heißt noch einmal oder zurück. „Wider“ mit i heißt gegen.",
			chips: [[c("time", "wieder lesen", "noch einmal")], [c("verb", "widersprechen", "gegen")]],
		},
		{
			kind: "text",
			title: "ei oder ai?",
			text: "Hier hilft die Bedeutung. Eine Waise hat ihre Eltern verloren. Eine Weise ist eine Art, etwas zu tun.",
			chips: [
				[c("place", "Seite", "im Buch"), c("genitive", "Saite", "der Geige")],
				[c("place", "Weise", "Art"), c("genitive", "Waise", "Kind ohne Eltern")],
			],
		},
	],
	rounds: [
		place(
			"line",
			"Vier Lücken",
			"Setz die Wörter ein. Frag jedes Mal: Verb, Zeit oder Menge?",
			[
				["are", "Ihr ", "verb"],
				["since", " ja neu hier! Ich wohne ", "time"],
				["fell", " Mai in Fürth. Gestern ", "verb"],
				["much", " der Strom aus, und es gab ", "accusative"],
			],
			[
				["seid", "are", "Zu „ihr“ gehört eine Verbform."],
				["seit", "since", "„Mai“ ist eine Zeitangabe."],
				["fiel", "fell", "Der Strom ist ausgefallen: ein Verb."],
				["viel", "much", "Hier geht es um eine Menge."],
			],
			"Seid, seit, fiel, viel: Jedes Wort steht am richtigen Platz.",
			{ tail: " Aufregung." },
		),
		place(
			"boxes",
			"wieder oder wider?",
			"Was bedeutet das Wort in der Lücke?",
			[
				["back", "wieder: noch einmal, zurück", "time"],
				["against", "wider: gegen", "verb"],
			],
			[
				["Komm bald … !", "back", "Jemand soll zurückkommen."],
				["Das …sehen war schön.", "back", "Man sieht sich noch einmal."],
				["…hol den Satz bitte!", "back", "Du sagst ihn noch einmal."],
				["Lina …spricht ihm.", "against", "Lina sagt etwas dagegen."],
				["Der …stand war groß.", "against", "Jemand stellt sich dagegen."],
			],
			"Noch einmal oder gegen: Mehr musst du nicht fragen.",
		),
		mark(
			"text",
			"Fehler ohne Alarm",
			"Die Rechtschreibhilfe schweigt. Finde drei falsche Wörter.",
			[
				["Ihr", "Das stimmt. Schau auf das Wort danach."],
				["seit", "Ja: „Ihr seid“ mit d.", true],
				["ja schon da!", "Hier stimmt alles."],
				["Auf", "Hier stimmt alles."],
				["Saite", "Ja: Im Heft ist es eine „Seite“.", true],
				["zwölf steht", "Hier stimmt alles."],
				["viel", "Das stimmt: eine Menge."],
				["über Igel.", "Hier stimmt alles."],
				["Mir", "Hier stimmt alles."],
				["viel", "Ja: „Mir fiel nichts auf“ kommt von „auffallen“.", true],
				["nichts auf.", "Hier stimmt alles."],
			],
			"„Ihr seid ja schon da! Auf Seite zwölf steht viel über Igel. Mir fiel nichts auf.“",
		),
	],
	tips: [
		"Welches Wort steht direkt davor: ich, du oder ihr?",
		"Das erste Wort gehört zu „Ihr“, das zweite zu „gestern“.",
		"Eins der beiden Wörter kommt von „auffallen“.",
	],
	slips: [
		"Das wäre „seit“ mit t: seit gestern.",
		"Eine Menge nennt „viel“. Hier geht es um das Verb.",
	],
	jobs: [
		"Schreib die vier Sätze richtig und erklär deine Probe.",
		"Erfinde drei Trainingssätze mit Lösungshilfe.",
	],
	starts: ["Ihr seid …", "Meine Probe: …"],
	practice: {
		1: [
			choice(
				"since",
				"„Wir kennen uns … der ersten Klasse.“ Was passt?",
				"„seit“, denn es geht um eine Zeit",
				["„seid“, denn es ist ein Verb", "„seid“, denn es geht um mehrere Kinder"],
				"Ab wann kennen wir uns? Seit der ersten Klasse. Das Verb „kennen“ steht schon da.",
				"Frag: Ab wann?",
			),
		],
		2: [
			choice(
				"against",
				"Welches Wort schreibst du mit einfachem i?",
				"W…derstand",
				["W…derholung", "W…dersehen"],
				"Beim Widerstand stellt sich jemand gegen etwas. Die anderen Wörter bedeuten: noch einmal.",
			),
			choice(
				"fell",
				"In welchen Satz gehört „fiel“?",
				"„Mir … kein Name ein.“",
				["„Das war … zu laut.“", "„Wir haben … gelacht.“"],
				"„Fiel … ein“ kommt vom Verb „einfallen“. In den anderen Sätzen geht es um eine Menge.",
			),
			choice(
				"orphan",
				"„Das Kätzchen ist eine …, denn es hat keine Eltern mehr.“",
				"Waise",
				["Weise", "Weiße"],
				"Mit ai schreibst du das Wort für ein Kind oder Tier ohne Eltern.",
			),
		],
	},
};

const nominalisierung: StudioLesson = {
	id: "d5-nominalisierung",
	scene: "picture",
	picture: signalWords,
	explore: {
		kind: "choose",
		options: [
			{ text: "wir …", say: "„Wir lesen“: Jemand tut etwas. Das ist ein Verb, also klein." },
			{ text: "beim …", say: "In „beim“ steckt „bei dem“. Der Artikel macht „Lesen“ zum Nomen: groß!" },
			{ text: "das laute …", say: "„Das“ gehört zu „Lesen“. Das Adjektiv „laute“ dazwischen bleibt klein." },
			{ text: "etwas …", say: "Nach „etwas“ kommt kein anderes Nomen. Also wird „Neues“ selbst zum Nomen: groß!" },
		],
	},
	finalLook: "2",
	again: "Die drei Sätze noch einmal lesen",
	headline: "Beim Lesen wird das L groß",
	hook: "Groß oder klein? Setz verschiedene Wörter davor und beobachte den ersten Buchstaben.",
	found: "Das Wort davor entscheidet. Ein Signalwort kann aus einem Verb oder Adjektiv ein Nomen machen.",
	pieces: [
		{
			kind: "text",
			title: "Ein offener Artikel",
			text: "„Das“ oder „ein“ kann ein Verb zum Nomen machen. Ein Adjektiv dazwischen bleibt klein.",
			chips: [[c("time", "das", "Artikel"), c("accusative", "laute", "klein"), c("subject", "Vorlesen", "Nomen")]],
		},
		{
			kind: "text",
			title: "Ein versteckter Artikel",
			text: "In diesen kurzen Wörtern steckt „dem“. Das Verb dahinter schreibst du groß.",
			chips: [
				[c("time", "beim", "bei dem"), c("subject", "Lesen")],
				[c("time", "zum", "zu dem"), c("subject", "Üben")],
				[c("time", "im", "in dem"), c("subject", "Gehen")],
			],
		},
		{
			kind: "text",
			title: "Ein Mengenwort",
			text: "Nach „etwas“, „nichts“, „viel“, „wenig“ und „alles“ kann ein Adjektiv zum Nomen werden.",
			chips: [[c("time", "etwas"), c("subject", "Neues")], [c("time", "nichts"), c("subject", "Gutes")]],
		},
		{
			kind: "text",
			title: "Kommt noch ein Nomen?",
			text: "Dann beschreibt das Adjektiv nur dieses Nomen und bleibt klein.",
			chips: [[c("time", "viel"), c("accusative", "gutes", "klein"), c("subject", "Essen", "Nomen")]],
		},
	],
	rounds: [
		place(
			"boxes",
			"Groß oder klein?",
			"Alles ist kleingeschrieben. Wird das letzte Wort groß?",
			[
				["big", "groß: Nomen", "subject"],
				["small", "klein", "plain"],
			],
			[
				["zum lachen", "big", "„Zum“ heißt „zu dem“: zu dem Lachen."],
				["etwas schönes", "big", "Nach „etwas“ kommt kein weiteres Nomen."],
				["nichts schlimmes", "big", "Nach „nichts“ kommt kein weiteres Nomen."],
				["das laute rufen", "big", "Der Artikel „das“ gehört zu „Rufen“."],
				["wir lachen", "small", "Jemand tut etwas: ein Verb."],
				["das klingt schön", "small", "„Das“ ist hier kein Begleiter von „schön“. Wie klingt es?"],
			],
			"Viermal hat ein Signalwort den Buchstaben groß gemacht.",
		),
		mark(
			"text",
			"Vier Wörter werden groß",
			"Finde die Verben und Adjektive, die hier Nomen sind.",
			[
				["Beim", "Das ist das Signalwort. Schau dahinter."],
				["aufräumen", "Ja: bei dem Aufräumen.", true],
				["fand Nuri", "„Fand“ ist das Verb des Satzes."],
				["etwas", "Das ist das Signalwort. Schau dahinter."],
				["glänzendes.", "Ja: etwas Glänzendes.", true],
				["Zum", "Das ist das Signalwort. Schau dahinter."],
				["staunen", "Ja: zu dem Staunen.", true],
				["war auch das", "Hier steht der Artikel. Zu welchem Wort gehört er?"],
				["leise", "Das Adjektiv steht dazwischen und bleibt klein."],
				["ticken", "Ja: das Ticken.", true],
				["der alten Uhr.", "Hier stimmt alles."],
			],
			"„Beim Aufräumen fand Nuri etwas Glänzendes. Zum Staunen war auch das leise Ticken der alten Uhr.“",
		),
		mixer(
			"Kommt noch ein Nomen?",
			"Wähle die richtige Schreibung.",
			null,
			[
				[
					"Auf dem Fest gab es viel",
					[
						["Gutes.", "Danach kommt kein Nomen. „Gutes“ ist selbst eins.", true],
						["gutes.", "Kommt nach „gutes“ noch ein Nomen?"],
					],
				],
				[
					"Es gab auch viel",
					[
						["Gutes Essen.", "„Essen“ ist das Nomen. „Gutes“ beschreibt es nur."],
						["gutes Essen.", "Das Adjektiv begleitet „Essen“ und bleibt klein.", true],
					],
				],
				[
					"Jo lernt lieber",
					[
						["im sitzen.", "„Im“ heißt „in dem“. Da steckt ein Artikel."],
						["im Sitzen.", "In dem Sitzen: Artikel und Nomen.", true],
					],
				],
			],
			"Du schaust vor das Wort und dahinter. Genau so geht es.",
		),
	],
	tips: [
		"Welches Wort steht davor? Und folgt noch ein Nomen, das es beschreibt?",
		"Welches Wort nennt die Tätigkeit? Nur das wird groß.",
		"Prüfe zwei Stellen: nach „zum“ und nach „etwas“.",
	],
	slips: [
		"„Ein spannendes Buch“ endet auch auf -es und bleibt klein.",
		"„Spannendes“ ist kein Verb. Schau auf das Wort davor.",
	],
	jobs: [
		"Finde drei Nominalisierungen und nenne ihr Signalwort.",
		"Schreib zwei Sätze über die Schulbücherei, mit Signalwort.",
	],
	starts: ["In „beim …“ steckt …", "Nach „etwas“ …"],
	practice: {
		1: [
			choice(
				"hidden",
				"Was steckt in „zum“, zum Beispiel in „zum Üben“?",
				"zu dem",
				["zu den", "zu der"],
				"„Zu dem Üben“: Der Artikel „dem“ macht das Verb zum Nomen.",
				"Sprich es langsam und mit zwei Wörtern.",
			),
		],
		2: [
			choice(
				"both",
				"Welche Zeile ist richtig?",
				"„Im Heft steht wenig Neues, aber viel guter Rat.“",
				["„Im Heft steht wenig neues, aber viel guter Rat.“", "„Im Heft steht wenig Neues, aber viel Guter Rat.“"],
				"Nach „wenig Neues“ kommt kein Nomen. „Guter“ begleitet dagegen das Nomen „Rat“.",
			),
			tap(
				"nouns",
				"Welche zwei Wörter sind hier Nominalisierungen und müssen groß werden?",
				["Mia", "mag", "das", "schnelle", "drehen", "und", "alles", "bunte."],
				[4, 7],
				"„Das Drehen“ und „alles Bunte“. „Schnelle“ steht dazwischen und bleibt klein.",
			),
			choice(
				"verb",
				"„Zum Glück können alle schwimmen.“ Warum bleibt „schwimmen“ klein?",
				"Es gehört als Verb zu „können“.",
				["Es steht am Satzende.", "Nach „alle“ schreibt man immer klein."],
				"„Zum“ gehört zu „Glück“. „Können … schwimmen“ ist das Prädikat.",
			),
		],
	},
};

const silbentrennung: StudioLesson = {
	id: "d5-silbentrennung",
	scene: "picture",
	picture: lineEnd,
	explore: {
		kind: "slide",
		from: "breite Spalte",
		to: "schmale Spalte",
		label: "Die Zeitungsspalte schmaler schieben",
		goal: 2,
		stops: [
			"In der breiten Spalte passt der ganze Satz in eine Zeile.",
			"Jetzt wird es eng: ba-cken. Das ck rutscht gemeinsam nach unten.",
			"Noch schmaler: Kat-ze. Getrennt wird zwischen t und z.",
		],
	},
	finalLook: "2",
	again: "Die fünf Wörter noch einmal ansehen",
	headline: "Kat-ze will ba-cken",
	hook: "Die Zeitungsspalte wird schmaler. Schieb den Regler: Wo werden die Wörter getrennt?",
	found: "Wörter brechen nicht irgendwo auseinander. Sie werden zwischen den Silben getrennt.",
	pieces: [
		{
			kind: "text",
			title: "Nach Sprechsilben",
			text: "Sprich langsam und klatsche. Zwischen zwei Silben darfst du meist trennen.",
			chips: [[c("start", "Blu-"), c("end", "me")]],
		},
		{
			kind: "text",
			title: "Nur der letzte geht mit",
			text: "Stehen mehrere Konsonanten zwischen den Vokalen, kommt gewöhnlich nur der letzte in die neue Zeile.",
			chips: [[c("start", "Kat-"), c("end", "ze")], [c("start", "Fens-"), c("end", "ter")]],
		},
		{
			kind: "text",
			title: "ck, ch und sch halten zusammen",
			text: "Diese Buchstaben trennst du nie. Sie wandern gemeinsam in die neue Zeile.",
			chips: [
				[c("start", "ba-"), c("verb", "ck", "zusammen"), c("end", "en")],
				[c("start", "la-"), c("verb", "ch", "zusammen"), c("end", "en")],
				[c("start", "wa-"), c("verb", "sch", "zusammen"), c("end", "en")],
			],
		},
		{
			kind: "text",
			title: "Kein Vokal allein",
			text: "Ein einzelner Vokalbuchstabe bleibt nie allein am Zeilenrand. Darum trennst du „Abend“ gar nicht.",
			chips: [[c("dative", "Abend", "bleibt ganz")]],
		},
		{
			kind: "text",
			title: "An der Wortgrenze",
			text: "Zusammengesetzte Wörter trennst du dort, wo das zweite Wort beginnt. Unsicher? Das Wörterbuch zeigt die Trennstellen.",
			chips: [[c("accusative", "Schul-"), c("accusative", "hof")]],
		},
	],
	rounds: [
		mark(
			"cut",
			"Schneide richtig",
			"Tippe zwischen die Buchstaben, wo du trennen darfst.",
			cuts([
				["Kis-te", "Kis-te: Nur das t geht mit.", "Klatsch das Wort: Kis … te."],
				["Fens-ter", "Fens-ter: Nur das t geht mit.", "Drei Konsonanten: n, s, t. Nur der letzte geht mit."],
				["ren-nen", "ren-nen: Ein n bleibt, ein n geht mit.", "Klatsch das Wort: ren … nen."],
			]),
			"Drei Wörter, drei saubere Schnitte.",
		),
		mark(
			"cut",
			"Achtung, sie halten zusammen!",
			"Trenne auch diese drei Wörter.",
			cuts([
				["Zu-cker", "Zu-cker: ck bleibt zusammen.", "Das ck darf nicht zerrissen werden und kommt in die neue Zeile."],
				["Fla-sche", "Fla-sche: sch bleibt zusammen.", "Das sch darf nicht zerrissen werden und kommt in die neue Zeile."],
				["la-chen", "la-chen: ch bleibt zusammen.", "Das ch darf nicht zerrissen werden und kommt in die neue Zeile."],
			]),
			"ck, sch und ch sind heil geblieben.",
		),
		place(
			"boxes",
			"Richtig oder falsch getrennt?",
			"Prüfe die Zeilenenden der Pausenpost.",
			[
				["yes", "richtig", "dative"],
				["no", "falsch", "verb"],
			],
			[
				["Win-ter", "yes", "n bleibt oben, t geht mit."],
				["Haus-tür", "yes", "Hier treffen sich zwei Wörter."],
				["Brü-cke", "yes", "ck bleibt zusammen."],
				["Jac-ke", "no", "Hier wurde das ck zerrissen."],
				["O-fen", "no", "Hier steht ein Vokal ganz allein."],
				["Tas-che", "no", "Hier wurde das sch zerrissen."],
			],
			"Die Zeitung kann gedruckt werden.",
		),
	],
	tips: [
		"c und k stehen für einen Laut. Dürfen sie auseinander?",
		"Beim Trennen kommen keine neuen Buchstaben dazu.",
		"Darf ein A allein am Zeilenende stehen?",
	],
	slips: [
		"ck wird nicht zu kk. Es bleibt zusammen.",
		"c und k gehören zusammen. Wohin wandern beide?",
	],
	jobs: [
		"Trenn vier Wörter und erklär die beiden letzten.",
		"Drei Trennungen sind falsch. Verbessere und erklär sie.",
	],
	starts: ["Blu- …", "Bei „waschen“ …", "Bei „backen“ …"],
	practice: {
		1: [
			choice(
				"lamp",
				"Wie trennst du „Lampe“?",
				"Lam-pe",
				["La-mpe", "Lamp-e"],
				"Zwischen den Vokalen stehen m und p. Nur das p geht mit.",
				"Klatsch das Wort langsam.",
			),
		],
		2: [
			choice(
				"fix",
				"Jemand trennt „Schnec-ke“. Was sagst du?",
				"„Es heißt Schne-cke, denn ck bleibt zusammen.“",
				["„Stimmt, zwischen c und k ist die Mitte.“", "„Es heißt Schneck-e, denn e steht allein.“"],
				"Das ck wandert als Ganzes in die neue Zeile.",
			),
			tap(
				"wrongcuts",
				"Welche zwei Wörter sind falsch getrennt?",
				["Mut-ter", "Wä-sche", "Ga-rten", "Tisc-he"],
				[2, 3],
				"Richtig sind „Gar-ten“ und „Ti-sche“.",
			),
			choice(
				"long",
				"In welche Teile darfst du „Taschenlampe“ zerlegen?",
				"Ta-schen-lam-pe",
				["Tas-chen-lam-pe", "Tasch-en-la-mpe"],
				"sch bleibt zusammen, und bei „mp“ geht nur das p mit.",
			),
		],
	},
};

export const RECHTSCHREIBEN = [
	dehnung,
	schaerfung,
	verlaengern,
	grossUndS,
	woertlicheRede,
	kommas,
	woerterbuch,
	aehnlicheWoerter,
	nominalisierung,
	silbentrennung,
];
