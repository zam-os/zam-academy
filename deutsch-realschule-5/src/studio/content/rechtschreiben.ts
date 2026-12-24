// Korrektorat, second half: Richtig schreiben und Satzzeichen.
import {
	beeOrSnake,
	dictionary,
	eatOpa,
	hiddenLetter,
	hutOrHats,
	longSounds,
	speechMarks,
} from "../scenes/korrektorat";
import type { StudioLesson } from "../types";
import { c, choice, mark, mixer, place, tap } from "./make";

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
			title: "das oder dass?",
			text: "Passt „dieses“, „jenes“ oder „welches“? Dann schreibst du „das“. Passt nichts davon, leitet „dass“ einen Nebensatz ein.",
			chips: [
				[c("plain", "Das Bild,"), c("subject", "das", "welches"), c("plain", "hier hängt, ist neu.")],
				[c("plain", "Ich hoffe,"), c("verb", "dass", "Konjunktion"), c("plain", "du kommst.")],
			],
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
			"Die Ersatzprobe",
			"Setz „dieses“ oder „welches“ in die Lücke. Klappt es?",
			[
				["that", "klappt: das", "subject"],
				["conj", "klappt nicht: dass", "verb"],
			],
			[
				["Ich sehe … Tor.", "that", "„Ich sehe dieses Tor.“ Das klappt."],
				["Das Rad, … dort steht, ist neu.", "that", "„Das Rad, welches dort steht …“ Das klappt."],
				["Ich weiß, … es regnet.", "conj", "„Ich weiß, welches es regnet“? Das klappt nicht."],
				["Schön, … du da bist!", "conj", "„Schön, dieses du da bist“? Das klappt nicht."],
				["Er sagt, … er kommt.", "conj", "„Er sagt, welches er kommt“? Das klappt nicht."],
			],
			"Diese Probe hilft dir auch bei deinen eigenen Texten.",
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
		"Passt „dieses“ oder „welches“ in die Lücke?",
		"Frau Kaya wird höflich angesprochen.",
		"Prüfe drei Stellen: das Nomen, „Häuser“ und das kurze u.",
	],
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
				"Ich weiß, dass das Haus groß ist.",
				["Ich weiß, das das Haus groß ist.", "Ich weis, dass das Haus groß ist."],
				"„Weiß“ hat einen Doppellaut, also ß. Nach dem Komma passt kein „welches“, also „dass“.",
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
			title: "Zwei Hauptsätze",
			text: "Ohne „und“ oder „oder“ brauchst du ein Komma, auch vor „aber“. Vor „und“ darfst du eins setzen, damit man den Aufbau besser sieht.",
			chips: [
				[c("subject", "Mira holt Papier,"), c("dative", "Sami schneidet es.")],
				[c("subject", "Jo ist müde,"), c("dative", "aber er hilft.")],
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
				["main", "zwei Hauptsätze", "dative"],
			],
			[
				["Nuri, komm bitte!", "call", "Wer wird hier gerufen?"],
				["Ich mag Äpfel, Birnen und Nüsse.", "list", "Hier stehen gleiche Teile hintereinander."],
				["Wenn du magst, gehen wir.", "sub", "Schau, wo „magst“ steht."],
				["Ich weiß, dass du kommst.", "sub", "Schau, wo „kommst“ steht."],
				["Mia trägt die Kiste, Sami öffnet die Tür.", "main", "Beide Teile können allein stehen."],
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
		"Such die Stelle, an der der zweite Satz beginnt.",
	],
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
				["Ari, hilfst du mir?", "Es war spät aber wir spielten weiter.", "Es war spät, aber wir spielten weiter.", "Ari hilfst, du mir?"],
				[0, 2],
				"Die Anrede wird abgetrennt, und vor „aber“ steht ein Komma.",
			),
			choice(
				"meaning",
				"„Der Lehrer sagt Jo sei schlau.“ Was ändert sich mit Kommas: „Der Lehrer, sagt Jo, sei schlau“?",
				"Jetzt spricht Jo, und schlau ist der Lehrer.",
				["Nichts, beides bedeutet dasselbe.", "Jetzt spricht der Lehrer mit sich selbst."],
				"Die Kommas machen „sagt Jo“ zum Einschub. So dreht sich der Sinn um.",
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

export const RECHTSCHREIBEN = [
	dehnung,
	schaerfung,
	verlaengern,
	grossUndS,
	woertlicheRede,
	kommas,
	woerterbuch,
];
