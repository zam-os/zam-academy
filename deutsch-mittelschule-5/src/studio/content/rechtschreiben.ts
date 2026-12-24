// Korrektorat, second half: Richtig schreiben und Satzzeichen.
import {
	cardBox,
	crownWord,
	dictionary,
	eatOpa,
	hiddenLetter,
	hutOrHats,
	lineEnd,
	longSounds,
	soundBoard,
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

const fehlerkartei: StudioLesson = {
	id: "d5-fehlerkartei",
	scene: "picture",
	picture: cardBox,
	explore: {
		kind: "beats",
		calls: ["Fehler finden", "Probe machen", "Karte schreiben", "Später testen"],
		captions: [
			"„Hunt“? Da stimmt etwas nicht.",
			"Hun-de! Jetzt hört Ari das d.",
			"Das richtige Wort und der Trick kommen auf eine Karte.",
			"Eine Woche später, ohne Vorlage: Es klappt!",
		],
	},
	finalLook: "4",
	again: "Die Fehleranalyse noch einmal lesen",
	headline: "Ari besiegt seinen Lieblingsfehler",
	hook: "Ari schreibt immer wieder „Hunt“. Begleite den Fehler bis zur Lösung.",
	found:
		"Ein Fehler zeigt dir, was du üben kannst. Mit dem passenden Trick wirst du ihn los.",
	pieces: [
		{
			kind: "text",
			title: "Welche Art Fehler?",
			text: "Finde zuerst heraus, was schiefging. Jede Fehlerart braucht eine andere Hilfe.",
			chips: [
				[c("verb", "Wortstamm"), c("time", "Silbe"), c("subject", "Großschreibung")],
				[c("accusative", "Merkwort"), c("genitive", "Satzzeichen")],
			],
		},
		{
			kind: "text",
			title: "Was steht auf der Karte?",
			text: "Das richtige Wort, ein Beispielsatz und die Prüfhilfe. Das falsche Wort schreibst du nicht darauf.",
			chips: [
				[c("dative", "Hund", "richtig")],
				[c("plain", "Der Hund bellt.", "Beispiel")],
				[c("verb", "Hun-de", "Prüfhilfe")],
			],
		},
		{
			kind: "text",
			title: "Häufige Fehler zuerst",
			text: "Was dir mehrmals passiert, übst du zuerst. Ein einziger Ausrutscher kann warten.",
			chips: [[c("verb", "Hund", "mehrmals"), c("verb", "Tiger", "mehrmals")], [c("plain", "Bücher", "einmal")]],
		},
		{
			kind: "text",
			title: "Später noch einmal",
			text: "Schreib das Wort nach ein paar Tagen ohne Vorlage. Kannst du es auch begründen? Dann hat der Trick geholfen.",
			look: "4",
		},
	],
	rounds: [
		place(
			"rows",
			"Welcher Trick hilft?",
			"Ordne jedem Fehler die passende Hilfe zu.",
			[
				["end", "Hunt", "verb", "Hund"],
				["big", "die bücher", "subject", "die Bücher"],
				["keep", "Tieger", "accusative", "Tiger"],
				["say", "„Komm!“ rief er.", "genitive", "„Komm!“, rief er."],
			],
			[
				["verlängern: Hunde", "end", "Hier geht es um den letzten Laut."],
				["Artikelprobe: das Buch", "big", "Hier geht es um groß oder klein."],
				["Merkwort: nur ein i", "keep", "Hier hilft kein Hören. Man muss es wissen."],
				["Zeichen nach der Rede prüfen", "say", "Hier fehlt ein Satzzeichen."],
			],
			"Zu jedem Fehler gibt es ein Werkzeug.",
		),
		place(
			"steps",
			"Von Montag bis Sonntag",
			"Wie sieht eine gute Übungswoche aus?",
			[
				["mon", "Montag", "start"],
				["tue", "Dienstag", "middle"],
				["thu", "Donnerstag", "middle"],
				["sun", "Sonntag", "end"],
			],
			[
				["Fehler sortieren und Karten schreiben", "mon", "Ohne Karten kannst du noch nicht üben."],
				["mit der Karte üben, Trick laut sagen", "tue", "Zuerst darfst du noch auf die Karte schauen."],
				["ohne Karte schreiben, dann vergleichen", "thu", "Jetzt klappt es schon ohne Vorlage."],
				["neuen Text schreiben und das Wort begründen", "sun", "Das ist die schwerste Prüfung."],
			],
			"Erst mit Hilfe, dann ohne. So bleibt es im Kopf.",
		),
		mark(
			"notes",
			"Räum die Karte auf",
			"Auf der Karte zu „Tiger“ steht zu viel. Streiche, was nicht hilft.",
			[
				["Tiger", "Das richtige Wort muss bleiben."],
				["Tieger Tieger Tieger", "Genau. Das prägt nur den Fehler ein.", true],
				["Der Tiger schläft.", "Ein Beispielsatz hilft beim Merken."],
				["Merkwort: nur ein i, wie Igel", "Das ist deine Prüfhilfe."],
				["Ich bin so schlecht!", "Genau. Das stimmt nicht und hilft auch nicht.", true],
				["noch einmal am 12. Mai", "Ein Termin erinnert dich an die Prüfung."],
			],
			"Kurz, richtig und freundlich: So hilft dir die Karte.",
		),
	],
	tips: [
		"Mach den letzten Laut hörbar.",
		"Such die Fehler, die mehrmals vorkamen.",
		"Erst wenn du nicht nachschauen kannst, zeigt sich, was du kannst.",
	],
	practice: {
		1: [
			choice(
				"kind",
				"Du schreibst „fart“ statt „fahrt“. Was ist das für ein Wort?",
				"ein Merkwort mit Dehnungs-h",
				["ein Nomen, das man großschreibt", "ein Satzzeichenfehler"],
				"Das h hörst du nicht. „Fahren“ und „fahrt“ gehören zusammen auf eine Karte.",
				"Fehlt ein Buchstabe, den man nicht hört?",
			),
		],
		2: [
			tap(
				"first",
				"Fehlerliste: Berk (4-mal), Schuhle (3-mal), mama (1-mal), Zwergg (1-mal). Welche zwei Wörter übst du zuerst?",
				["Berg", "Schule", "Mama", "Zwerg"],
				[0, 1],
				"Sie kamen mehrmals vor. Bei „Berg“ hilft „Berge“, „Schule“ ist ein Merkwort ohne h.",
			),
			choice(
				"proof",
				"Woran merkst du, dass dir die Karte zu „Hund“ wirklich geholfen hat?",
				"Ich schreibe „Hund“ in einem neuen Text richtig und kann es erklären.",
				["Ich habe die Karte schön angemalt.", "Ich habe das Wort zehnmal abgeschrieben."],
				"Es zählt, was du später ohne Vorlage kannst.",
			),
			choice(
				"card",
				"Welche Prüfhilfe gehört auf die Karte zu „Träume“?",
				"verwandtes Wort: Traum",
				["Mehrzahl: Träumes", "Alphabet: T, r, ä"],
				"„Traum“ hat au, deshalb schreibst du „Träume“ mit äu.",
			),
		],
	},
};

const wortbausteine: StudioLesson = {
	id: "d5-wortbausteine",
	scene: "picture",
	picture: soundBoard,
	explore: {
		kind: "choose",
		options: [
			{ text: "Buchstaben zählen", say: "S, c, h, u, l, e: Du siehst sechs Buchstaben." },
			{ text: "Laute hören", say: "sch, u, l, e: Du hörst vier Laute. „Sch“ klingt wie einer." },
			{ text: "Silben klatschen", say: "Schu-le: Du klatschst zweimal." },
		],
	},
	finalLook: "3",
	again: "Die Beispiele noch einmal ansehen",
	headline: "Die Schule hat sechs, vier und zwei",
	hook: "Wie viele Teile hat das Wort „Schule“? Zähle auf drei verschiedene Arten.",
	found:
		"Sechs, vier, zwei: Alles stimmt! Es kommt darauf an, ob du siehst, hörst oder klatschst.",
	pieces: [
		{
			kind: "text",
			title: "Laut oder Buchstabe?",
			text: "Einen Laut hörst oder sprichst du. Einen Buchstaben siehst du. Die drei Buchstaben „sch“ stehen für einen einzigen Laut.",
			look: "2",
		},
		{
			kind: "text",
			title: "Silben sind zum Klatschen",
			text: "Sprich ein Wort langsam in Schritten. Jeder Schritt ist eine Silbe.",
			chips: [[c("start", "Schu"), c("end", "le")], [c("start", "Kat"), c("end", "ze")], [c("start", "ge"), c("end", "hen")]],
		},
		{
			kind: "text",
			title: "Offen oder geschlossen",
			text: "Endet die Silbe auf einen Vokal, ist sie offen. Endet sie auf einen Konsonanten, ist sie geschlossen.",
			chips: [[c("dative", "Schu-", "offen"), c("dative", "ge-", "offen")], [c("verb", "Kat-", "geschlossen")]],
		},
	],
	rounds: [
		place(
			"boxes",
			"Offen oder geschlossen?",
			"Schau auf den letzten Buchstaben der ersten Silbe.",
			[
				["open", "offen", "dative"],
				["shut", "geschlossen", "verb"],
			],
			[
				["Schu-le", "open", "Die erste Silbe endet auf u. Das ist ein Vokal."],
				["ge-hen", "open", "Die erste Silbe endet auf e. Das ist ein Vokal."],
				["Ha-se", "open", "Die erste Silbe endet auf a. Das ist ein Vokal."],
				["Kat-ze", "shut", "Die erste Silbe endet auf t. Das ist ein Konsonant."],
				["Win-ter", "shut", "Die erste Silbe endet auf n. Das ist ein Konsonant."],
				["Son-ne", "shut", "Die erste Silbe endet auf n. Das ist ein Konsonant."],
			],
			"In betonten offenen Silben klingt der Vokal lang, in geschlossenen meist kurz.",
		),
		place(
			"rows",
			"Wie viele Laute hörst du?",
			"Zähle mit den Ohren, nicht mit den Augen.",
			[
				["fish", "Fisch", "subject"],
				["milk", "Milch", "genitive"],
				["egg", "Ei", "time"],
				["schools", "Schulen", "accusative"],
			],
			[
				["3 Laute, 5 Buchstaben", "fish", "f – i – sch: Zähle „sch“ als einen Laut."],
				["4 Laute, 5 Buchstaben", "milk", "m – i – l – ch: Zähle „ch“ als einen Laut."],
				["1 Laut, 2 Buchstaben", "egg", "„Ei“ sprichst du in einem Zug."],
				["5 Laute, 7 Buchstaben", "schools", "sch – u – l – e – n"],
			],
			"Dein Ohr zählt anders als dein Auge.",
		),
		mark(
			"cut",
			"Silben schneiden",
			"Klatsche die Wörter und tippe dorthin, wo eine neue Silbe beginnt.",
			cuts([
				["Schu-le", "Schu-le: zwei Silben.", "Klatsch das Wort noch einmal: Schu … le."],
				["Kat-ze", "Kat-ze: zwei Silben.", "Klatsch das Wort noch einmal: Kat … ze."],
				["To-ma-te", "To-ma-te: drei Silben.", "Klatsch das Wort noch einmal: To … ma … te."],
			]),
			"Schu-le, Kat-ze, To-ma-te: insgesamt siebenmal geklatscht.",
		),
	],
	tips: [
		"Zähl mit den Augen: s, c, h.",
		"Such die Silbe, die auf einen Vokal endet.",
		"Klatsch „gehen“. Wie oft klatschst du?",
	],
	practice: {
		1: [
			tap(
				"oneclap",
				"Bei welchen zwei Wörtern klatschst du nur einmal?",
				["Tisch", "Lampe", "Buch", "Fenster"],
				[0, 2],
				"„Tisch“ und „Buch“ haben eine Silbe. „Lam-pe“ und „Fens-ter“ haben zwei.",
				"Sprich die Wörter langsam und klatsche mit.",
			),
		],
		2: [
			choice(
				"tell",
				"Ein Kind sagt: „Schule hat sechs Buchstaben, also klatsche ich sechsmal.“ Was antwortest du?",
				"„Klatschen kannst du die Silben: Schu-le. Das sind zwei.“",
				["„Stimmt, für jeden Buchstaben einmal.“", "„Nein, du klatschst viermal, für jeden Laut.“"],
				"Buchstaben zählst du mit den Augen, Silben beim Sprechen.",
			),
			choice(
				"count",
				"Wie viele Buchstaben und wie viele Silben hat „Schokolade“?",
				"zehn Buchstaben, vier Silben",
				["vier Buchstaben, zehn Silben", "zehn Buchstaben, drei Silben"],
				"S-c-h-o-k-o-l-a-d-e sind zehn Buchstaben. Scho-ko-la-de sind vier Silben.",
			),
			choice(
				"pair",
				"Welches Paar zeigt erst eine offene und dann eine geschlossene erste Silbe?",
				"Ha-se und Har-fe",
				["Har-fe und Ha-se", "Ha-se und Ho-se"],
				"„Ha-“ endet auf einen Vokal, „Har-“ auf einen Konsonanten.",
			),
		],
	},
};

const nomenGross: StudioLesson = {
	id: "d5-nomen-gross",
	scene: "picture",
	picture: crownWord,
	explore: {
		kind: "beats",
		calls: ["Begleiter suchen", "Wort einschieben", "Endung prüfen", "Krone aufsetzen"],
		captions: [
			"„meine wohnung“: Ein Begleiter passt davor.",
			"„meine kleine wohnung“: Dazwischen passt ein Adjektiv.",
			"Und am Ende steht „-ung“, eine typische Nomenendung.",
			"Drei Proben bestanden! „Wohnung“ ist ein Nomen und wird groß.",
		],
	},
	finalLook: "4",
	again: "Die Wortgruppen noch einmal lesen",
	headline: "Wohnung bekommt eine Krone",
	hook: "Schreibt man „wohnung“ groß oder klein? Schick das Wort durch drei Proben.",
	found:
		"Begleiter davor, Adjektiv dazwischen, Endung hinten: So erkennst du Nomen sicher.",
	pieces: [
		{
			kind: "text",
			title: "Probe 1: der Begleiter",
			text: "Passt ein Artikel oder ein Possessivpronomen davor? Das ist ein gutes Zeichen für ein Nomen.",
			chips: [[c("time", "das"), c("subject", "Haus")], [c("time", "mein"), c("subject", "Haus")]],
		},
		{
			kind: "text",
			title: "Probe 2: der Einschub",
			text: "Schieb ein Adjektiv dazwischen. Das Nomen ganz hinten bleibt groß, das Adjektiv bleibt klein.",
			chips: [[c("time", "mein"), c("accusative", "kleines", "klein"), c("subject", "Haus", "groß")]],
		},
		{
			kind: "text",
			title: "Probe 3: die Endung",
			text: "Diese Endungen verraten viele Nomen.",
			chips: [
				[c("subject", "Hoffnung", "-ung"), c("subject", "Freiheit", "-heit"), c("subject", "Fröhlichkeit", "-keit")],
				[c("subject", "Freundschaft", "-schaft"), c("subject", "Ergebnis", "-nis"), c("subject", "Reichtum", "-tum")],
			],
		},
		{
			kind: "text",
			title: "Man muss es nicht anfassen können",
			text: "Auch „Freude“, „Angst“ und „Idee“ sind Nomen. Nutze immer mehrere Proben zusammen.",
			chips: [[c("time", "eine"), c("accusative", "gute"), c("subject", "Idee")]],
		},
	],
	rounds: [
		place(
			"boxes",
			"Endungen sammeln",
			"Welche Wörter bekommen wegen ihrer Endung einen Großbuchstaben?",
			[
				["big", "groß: Nomen", "subject"],
				["small", "klein", "plain"],
			],
			[
				["freundschaft", "big", "Achte auf die Endung „-schaft“."],
				["ergebnis", "big", "Achte auf die Endung „-nis“."],
				["freiheit", "big", "Achte auf die Endung „-heit“."],
				["freundlich", "small", "So kann jemand sein: ein Adjektiv."],
				["frei", "small", "So kann jemand sein: ein Adjektiv."],
				["hoffen", "small", "Das kann man tun: ein Verb."],
			],
			"Freundschaft, Ergebnis, Freiheit: Sie alle tragen eine Krone.",
		),
		mark(
			"text",
			"Kronen verteilen",
			"Hier ist alles kleingeschrieben. Markiere die vier Nomen.",
			[
				["meine", "Das ist ein Begleiter. Er bleibt klein."],
				["kleine", "Das ist ein Adjektiv. Es bleibt klein."],
				["wohnung", "Ja: meine Wohnung, Endung „-ung“.", true],
				["hat", "Das ist ein Verb. Es bleibt klein."],
				["ein", "Das ist ein Begleiter. Er bleibt klein."],
				["neues", "Das ist ein Adjektiv. Es bleibt klein."],
				["fenster", "Ja: ein Fenster.", true],
				["und", "Das ist eine Konjunktion. Sie bleibt klein."],
				["viel", "Das ist ein Begleiter. Er bleibt klein."],
				["helligkeit.", "Ja: viel Helligkeit, Endung „-keit“.", true],
				["welche", "Das ist ein Begleiter. Er bleibt klein."],
				["freude!", "Ja: die Freude. Auch Gefühle sind Nomen.", true],
			],
			"„Meine kleine Wohnung hat ein neues Fenster und viel Helligkeit. Welche Freude!“",
		),
		mixer(
			"Groß oder klein?",
			"Wähle die richtige Schreibung.",
			["0", "1", "2", "4"],
			[
				[
					"ein",
					[
						["Neues ergebnis", "Was ist hier das Nomen: „neues“ oder „ergebnis“?"],
						["neues Ergebnis", "„Neues“ ist ein Adjektiv, „Ergebnis“ das Nomen.", true],
					],
				],
				[
					"die",
					[
						["große Freiheit", "Endung „-heit“: Freiheit ist das Nomen.", true],
						["Große freiheit", "Schieb in Gedanken: die große …"],
					],
				],
				[
					"eine",
					[
						["enge freundschaft", "Mach die Endungsprobe: „-schaft“."],
						["enge Freundschaft", "Begleiter, Adjektiv, Nomen.", true],
					],
				],
			],
			"Die Krone sitzt jedes Mal auf dem richtigen Wort.",
		),
	],
	tips: [
		"Welches Wort könntest du nicht weglassen?",
		"Schieb in Gedanken: ein neues … Was kommt dann?",
		"Probier: eine enge Freundschaft.",
	],
	practice: {
		1: [
			choice(
				"courage",
				"„Du brauchst viel mut.“ Warum schreibst du „Mut“ groß?",
				"Man kann sagen: der Mut, dein großer Mut.",
				["Weil es am Satzende steht.", "Weil das Wort so kurz ist."],
				"Begleiter und Einschub klappen beide. Also ist „Mut“ ein Nomen.",
				"Mach die Begleiterprobe und die Einschubprobe.",
			),
		],
		2: [
			tap(
				"endings",
				"Tippe alle drei Nomen an.",
				["die", "schnelle", "lösung", "bringt", "große", "zufriedenheit", "und", "verständnis"],
				[2, 5, 7],
				"„-ung“, „-heit“ und „-nis“ verraten dir: Lösung, Zufriedenheit, Verständnis.",
			),
			choice(
				"trap",
				"„Der schnelle läufer gewinnt.“ Was wird groß?",
				"nur „Läufer“ (und der Satzanfang)",
				["„Schnelle“ und „Läufer“", "nur „Schnelle“"],
				"„Der“ begleitet „Läufer“. „Schnelle“ steht als Adjektiv dazwischen und bleibt klein.",
			),
			choice(
				"notall",
				"„Er singt“ und „sie ist jung“: Warum ist „jung“ kein Nomen, obwohl es auf „ung“ endet?",
				"Man kann nicht „die Jung“ sagen. Es beschreibt, wie jemand ist.",
				["Es ist ein Nomen und wird großgeschrieben.", "Es hat zu wenige Buchstaben."],
				"Die Endung allein genügt nicht. Prüfe immer auch Begleiter und Zusammenhang.",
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
	found:
		"Wörter brechen nicht irgendwo auseinander. Sie werden zwischen den Silben getrennt.",
	pieces: [
		{
			kind: "text",
			title: "Nach Sprechsilben",
			text: "Sprich langsam und klatsche. Zwischen zwei Silben darfst du trennen.",
			chips: [[c("start", "ge-"), c("end", "hen")]],
		},
		{
			kind: "text",
			title: "Nur der letzte geht mit",
			text: "Stehen mehrere Konsonanten zwischen den Vokalen, kommt meist nur der letzte in die neue Zeile.",
			chips: [[c("start", "Kat-"), c("end", "ze")], [c("start", "Fens-"), c("end", "ter")]],
		},
		{
			kind: "text",
			title: "ck und sch halten zusammen",
			text: "Diese Buchstaben trennst du nie. Sie wandern gemeinsam in die neue Zeile.",
			chips: [[c("start", "ba-"), c("verb", "ck", "zusammen"), c("end", "en")], [c("start", "wa-"), c("verb", "sch", "zusammen"), c("end", "en")]],
		},
		{
			kind: "text",
			title: "Unsicher? Nachschlagen!",
			text: "Nicht jede Stelle ist erlaubt. Im Wörterbuch sind die Trennstellen eingezeichnet.",
			chips: [[c("dative", "Fens|ter", "Trennstelle")]],
		},
	],
	rounds: [
		mark(
			"cut",
			"Schneide richtig",
			"Tippe zwischen die Buchstaben, wo du trennen darfst.",
			cuts([
				["Kat-ze", "Kat-ze: Nur das z geht mit.", "Klatsch das Wort: Kat … ze."],
				["Fens-ter", "Fens-ter: Nur das t geht mit.", "Drei Konsonanten: n, s, t. Nur der letzte geht mit."],
				["ge-hen", "ge-hen: Beim Trennen hörst du das h.", "Klatsch das Wort: ge … hen."],
			]),
			"Drei Wörter, drei saubere Schnitte.",
		),
		mark(
			"cut",
			"Achtung, sie halten zusammen!",
			"Trenne auch diese drei Wörter.",
			cuts([
				["ba-cken", "ba-cken: ck bleibt zusammen.", "Das ck darf nicht zerrissen werden und kommt in die neue Zeile."],
				["wa-schen", "wa-schen: sch bleibt zusammen.", "Das sch darf nicht zerrissen werden und kommt in die neue Zeile."],
				["Zu-cker", "Zu-cker: ck bleibt zusammen.", "Das ck darf nicht zerrissen werden und kommt in die neue Zeile."],
			]),
			"ck und sch sind heil geblieben.",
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
				["Ta-sche", "yes", "sch bleibt zusammen."],
				["Brü-cke", "yes", "ck bleibt zusammen."],
				["bac-ken", "no", "Hier wurde das ck zerrissen."],
				["was-chen", "no", "Hier wurde das sch zerrissen."],
				["Fe-nster", "no", "Kann eine Silbe mit „nst“ beginnen?"],
			],
			"Die Zeitung kann gedruckt werden.",
		),
	],
	tips: [
		"Das ck bleibt zusammen und kommt in die neue Zeile.",
		"Drei Konsonanten stehen in der Mitte: Nur der letzte geht mit.",
		"Such drei Buchstaben, die für einen Laut stehen.",
	],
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
				["Mut-ter", "Fla-sche", "Ga-rten", "Tisc-he"],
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
	woertlicheRede,
	kommas,
	woerterbuch,
	fehlerkartei,
	wortbausteine,
	nomenGross,
	silbentrennung,
];
