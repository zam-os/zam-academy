// Flaschenpost-Kajüte: Schreiben.
import {
	aulaMonday,
	foldedCard,
	ideaWall,
	quietCorner,
	screenDraft,
	stoppedClock,
	textLens,
	windyYard,
} from "../scenes/flaschenpost";
import type { StudioLesson } from "../types";
import { c, choice, mark, mixer, order, place, spot, talk, tap, write } from "./make";

/* ---------- Schreibplan ---------- */
const schreibplan: StudioLesson = {
	id: "d6-schreibplan",
	picture: ideaWall,
	explore: {
		kind: "beats",
		calls: ["Einfälle sammeln", "Unpassendes streichen", "In eine Reihe bringen"],
		captions: [
			"Ein Wort in der Mitte, sonst nichts. Was fällt dir zum Tauschtisch ein?",
			"Sechs Zettel hängen kreuz und quer. Beim Sammeln ist alles erlaubt.",
			"Juna schreibt eine Anleitung. Wer tauschen will, braucht weder Blau noch einen Traum.",
			"Jetzt hat jeder Zettel seinen Platz. Juna kann losschreiben.",
		],
	},
	finalLook: "3",
	again: "Die Ideenwand noch einmal ansehen",
	headline: "Sechs Zettel, ein Plan",
	hook: "Juna will erklären, wie der Tauschtisch funktioniert. An der Wand hängt bisher ein einziges Wort. Hilf ihr!",
	found:
		"Erst durfte alles an die Wand. Dann hat das Ziel entschieden, was bleibt und in welcher Reihenfolge.",
	pieces: [
		{
			kind: "text",
			title: "Der Cluster: alles darf hinein",
			text: "Schreib dein Thema in die Mitte und verbinde jeden Einfall damit. Gestrichen wird noch nichts.",
			look: "1",
		},
		{
			kind: "text",
			title: "Zwei Fragen an jeden Zettel",
			text: "Für wen schreibst du, und wozu? Ein Zettel, der darauf keine Antwort hat, bleibt an der Wand.",
			chips: [
				[c("fact", "Marke abholen", "hilft beim Tauschen")],
				[c("guess", "Lieblingsfarbe Blau", "hilft niemandem")],
			],
		},
		{
			kind: "text",
			title: "Der Schreibplan: eine Reihe",
			text: "Eine Anleitung folgt den Handgriffen. Eine Erzählung bräuchte einen anderen Plan, nämlich Anfang, Ereignis und Schluss.",
			leads: true,
			chips: [
				[c("start", "gutes Buch mitbringen", "vorbereiten")],
				[c("middle", "Marke abholen", "durchführen")],
				[c("end", "neues Buch wählen", "Ergebnis")],
			],
		},
	],
	rounds: [
		place(
			"boxes",
			"Eine Sammlung, drei Texte",
			"Alle Zettel handeln vom Drachensteigen. In welchen Text gehören sie?",
			[
				["guide", "Anleitung", "fact"],
				["story", "Erzählung", "subject"],
				["invite", "Einladung", "time"],
			],
			[
				["Schnur am Drachen festknoten", "guide", "Das ist ein Handgriff, den man nachmachen kann."],
				["gegen den Wind loslaufen", "guide", "So kommt der Drachen in die Luft."],
				["Plötzlich reißt die Schnur!", "story", "Hier geschieht etwas Unerwartetes."],
				["Mir rutscht das Herz in die Hose.", "story", "Ein Gefühl gehört zu einer Figur."],
				["Samstag, 15 Uhr, große Wiese", "invite", "Wer kommen soll, braucht Zeit und Ort."],
				["Sag uns bis Freitag Bescheid.", "invite", "Das ist eine Bitte an Gäste."],
			],
			"Ein Thema, drei Ziele. Darum entstehen aus einer Sammlung ganz verschiedene Pläne.",
		),
		mark(
			"notes",
			"Drei Zettel zu viel",
			"Juna plant eine Einladung zum Spieleabend. Drei Zettel helfen den Gästen nicht. Finde sie.",
			[
				["Freitag, 18 Uhr", "Ohne diese Angabe kommt niemand pünktlich."],
				["Meine Lieblingsfarbe ist Grün.", "Genau: Das hat mit dem Abend nichts zu tun.", true],
				["Wir spielen in Raum 12.", "Den Ort brauchen alle."],
				["Gestern habe ich von Keksen geträumt.", "Genau: Ein netter Traum, aber keine Auskunft.", true],
				["Bring ein Spiel mit, das du erklären kannst.", "Das müssen die Gäste vorher wissen."],
				["Würfel sind sehr alt.", "Genau: Interessant, aber für die Einladung unwichtig.", true],
			],
			"Drei Zettel bleiben übrig: wann, wo und was man mitbringt.",
		),
		place(
			"steps",
			"Dieselbe Marke, eine Erzählung",
			"Jetzt soll aus dem Tauschtisch eine Geschichte werden. Ordne den Erzählplan.",
			[
				["one", "1", "start"],
				["two", "2", "middle"],
				["three", "3", "middle"],
				["four", "4", "end"],
			],
			[
				["Ich komme mit meinem Lieblingsbuch zum Tauschtisch.", "one", "Womit beginnt der Tag?"],
				["Als ich an der Reihe bin, ist die Marke weg.", "two", "Dafür muss die Figur schon am Tisch sein."],
				["Ich durchsuche Ranzen, Jacke und Schuhe.", "three", "Gesucht wird erst, wenn etwas fehlt."],
				["Die Marke steckt als Lesezeichen im Buch!", "four", "Nach diesem Fund ist die Suche vorbei."],
			],
			"Ein Erzählplan braucht etwas, das schiefgeht. In der Anleitung wäre das ein Fehler.",
		),
	],
	tips: [
		"Was ist mit „Blau“ passiert, als aus den Zetteln ein Plan wurde?",
		"Was muss jemand tun, der zum ersten Mal tauscht?",
		"In einer Geschichte geht etwas schief oder etwas Neues beginnt.",
	],
	slips: [
		"Dann stünden Blau und der Traum noch darin.",
		"Ein Titel sagt dir noch nicht, womit du weitermachst.",
	],
	jobs: [
		"Wähle fünf Zettel für eine Anleitung aus und ordne sie.",
		"Plane dasselbe Thema einmal als Erzählung und einmal als Information.",
	],
	starts: ["Mitbringen muss man …", "Danach …", "Nicht gebraucht wird …"],
	own: choice(
		"aquarium",
		"Du schreibst eine Pflegeanleitung für das Klassenaquarium. Welcher Zettel kommt hinein?",
		"Morgens eine Prise Futter",
		["Fische kommen in vielen Filmen vor", "Der größte Fisch schaut immer so grimmig"],
		"Das muss jemand tun, der die Fische versorgt. Filme und grimmige Blicke helfen beim Füttern nicht.",
		"Stell dir vor, du bist krank und jemand vertritt dich.",
	),
	bonus: [
		choice(
			"kickoff",
			"Toms Zettel: Regeln erklären, Sieg in letzter Sekunde, Mannschaften bilden, Feld abkreiden, mein neues Trikot.\nEr will Zweitklässlern Völkerball beibringen. Welcher Plan passt?",
			"Feld abkreiden → Mannschaften bilden → Regeln erklären",
			[
				"Mannschaften bilden → Sieg in letzter Sekunde → mein neues Trikot",
				"Regeln erklären → Sieg in letzter Sekunde → Feld abkreiden",
				"mein neues Trikot → Feld abkreiden → Mannschaften bilden",
			],
			"Trikot und Sieg gehören in eine Erzählung. Übrig bleiben drei Handgriffe: Erst wenn Feld und Mannschaften stehen, können die Kinder die Regeln gleich ausprobieren.",
			"Streiche zuerst, was nur zu einer Geschichte passt.",
		),
		tap(
			"beach",
			"Lina plant eine Erzählung. Zwei Stationen gehören in einen anderen Text. Welche?",
			[
				"Im Sand liegt ein rostiger Schlüssel.",
				"Öffnungszeiten der Strandbücherei",
				"Er passt in eine alte Truhe.",
				"Material: Schaufel, Eimer, Handschuhe",
				"In der Truhe liegt ein Brief mit meinem Namen.",
			],
			[1, 3],
			"Öffnungszeiten gehören in eine Information, eine Materialliste gehört in eine Anleitung. Die anderen drei Stationen bilden einen Handlungsbogen.",
			"Lies nur die Stationen, in denen etwas geschieht.",
		),
	],
};

/* ---------- Schreibziele ---------- */
const schreibziele: StudioLesson = {
	id: "d6-schreibziele",
	picture: windyYard,
	explore: {
		kind: "choose",
		options: [
			{ text: "Ich will erzählen.", say: "„Der Wind rüttelte wütend an den Schildern.“ Man sieht ihn beinahe vor sich." },
			{ text: "Ich will informieren.", say: "„Um elf Uhr brachte der Pausendienst zwei Schilder in die Aula.“ Jetzt weiß man, was geschah." },
			{ text: "Ich will überzeugen.", say: "„Nehmt Holz, weil Pappe davonfliegt!“ Nuri möchte, dass sich etwas ändert." },
		],
	},
	finalLook: "3",
	again: "Den windigen Schulhof noch einmal ansehen",
	headline: "Dreimal derselbe Wind",
	hook: "Wind auf dem Schulhof! Nuri will darüber schreiben. Aber mit welchem Ziel? Probier alle drei aus.",
	found:
		"Beim Erzählen bekommt der Wind Gefühle. Beim Informieren zählt die Uhrzeit, beim Überzeugen der Grund.",
	pieces: [
		{
			kind: "text",
			title: "Erzählen: Der Wind hat Launen",
			text: "Wütend sein können nur Lebewesen. Lässt du Dinge oder das Wetter wie Menschen handeln, heißt das Personifikation.",
			chips: [
				[c("subject", "Der Wind", "Naturkraft"), c("verb", "rüttelte wütend", "wie ein Mensch"), c("plain", "am Tor.")],
			],
		},
		{
			kind: "text",
			title: "Informieren: kurz und genau",
			text: "Ein Oberbegriff fasst vieles zusammen, Unterbegriffe werden genau. So kommst du ohne „Dings“ und „Zeug“ aus.",
			chips: [
				[c("fact", "wetterfestes Material", "Oberbegriff")],
				[c("plain", "Holz", "Unterbegriff"), c("plain", "Metall", "Unterbegriff")],
			],
		},
		{
			kind: "text",
			title: "Argumentieren: Wunsch mit Grund",
			text: "Ein Wunsch allein überzeugt selten. Der Grund zeigt den anderen, was sie davon haben.",
			chips: [
				[c("start", "Wir sollten Holz nehmen,", "Meinung"), c("end", "weil Pappe davonfliegt.", "Grund")],
			],
		},
	],
	rounds: [
		place(
			"boxes",
			"Der Igel am Kompost",
			"Sechs Sätze über Igel. Mit welchem Ziel sind sie geschrieben?",
			[
				["tell", "erzählen", "subject"],
				["inform", "informieren", "fact"],
				["convince", "überzeugen", "start"],
			],
			[
				["Beleidigt rollte sich der Igel ein.", "tell", "Beleidigt? Das ist ein Gefühl wie bei Menschen."],
				["Im Laub wisperte es, und Lea hielt den Atem an.", "tell", "Du stehst mit Lea mitten in der Szene."],
				["Igel fressen gern Käfer und Raupen.", "inform", "Eine Angabe, die man nachschlagen kann."],
				["Am Dienstag fanden zwei Kinder einen Igel am Kompost.", "inform", "Wann, wer, was, wo: lauter Angaben."],
				["Lasst das Laub liegen, denn Igel brauchen ein Versteck.", "convince", "Eine Bitte mit einem Grund."],
				["Wir sollten nachts nicht mähen, weil Igel dann unterwegs sind.", "convince", "„Wir sollten“ und „weil“ gehören hier zusammen."],
			],
			"Sechs Sätze, ein Igel. Am Ziel erkennst du, welche Sprache passt.",
		),
		mixer(
			"Alles lebt!",
			"Nuri erzählt vom Sturm. Wähle in jeder Zeile, was sonst nur Menschen tun.",
			null,
			[
				[
					"Das Schild",
					[
						["stand am Zaun", "Das tun Schilder wirklich. Es bleibt ein Ding."],
						["klammerte sich an den Zaun", "Als hätte es Hände und Angst.", true],
						["war aus dünner Pappe", "Eine Sachangabe über das Material."],
					],
					".",
				],
				[
					"Die Wolken",
					[
						["schoben sich schmollend vor die Sonne", "Schmollen kann nur, wer beleidigt ist.", true],
						["zogen nach Osten", "Eine Richtung passt in den Wetterbericht."],
						["waren grau", "Eine Farbe macht aus Wolken noch keine Menschen."],
					],
					".",
				],
				[
					"Die alte Tür",
					[
						["ging zweimal auf", "Das kann jede Tür."],
						["ist zwei Meter hoch", "Gemessen, nicht erzählt."],
						["stöhnte bei jedem Windstoß", "Stöhnen klingt nach Schmerz und Mühe.", true],
					],
					".",
				],
			],
			"Klammern, schmollen, stöhnen: Drei Verben, und der Schulhof hat Gefühle.",
		),
		place(
			"rows",
			"Ein Grund für jeden Wunsch",
			"Welcher Grund stützt welchen Vorschlag?",
			[
				["few", "Wir malen nur drei Schilder,", "accusative"],
				["wood", "Wir nehmen Holz,", "subject"],
				["early", "Wir hängen sie morgens auf,", "time"],
				["big", "Wir schreiben groß,", "place"],
			],
			[
				["weil der Wind Pappe wegträgt.", "wood", "Dieser Grund handelt vom Material."],
				["damit alle vor der ersten Pause Bescheid wissen.", "early", "Dieser Grund handelt von der Zeit."],
				["denn mehr liest im Vorbeigehen niemand.", "few", "Dieser Grund handelt von der Anzahl."],
				["damit man es vom Tor aus lesen kann.", "big", "Dieser Grund handelt von der Entfernung."],
			],
			"Jeder Grund passt nur zu seinem Vorschlag. Ein vertauschter Grund überzeugt niemanden.",
		),
	],
	tips: [
		"„Wütend“ rüttelte der Wind. Wie nennt man das, wenn das Wetter Gefühle bekommt?",
		"Schilder können nicht tanzen. In welchem Text dürfen sie es trotzdem?",
		"Welcher Satz enthält einen Vorschlag und einen Grund?",
	],
	slips: [
		"Eine Zeitangabe sagt, wann etwas geschah. Der Wind bleibt dabei bloß Wind.",
		"Ein Oberbegriff fasst Dinge zusammen. Gefühle verleiht er keine.",
	],
	jobs: [
		"Schreib zum Wind auf dem Hof einen Erzählsatz und einen Informationssatz.",
		"Schreib einen begründeten Vorschlag für die Schilder beim nächsten Fest.",
	],
	starts: ["Der Wind packte …", "Um elf Uhr …", "Das Sprachbild steckt in …"],
	own: tap(
		"lantern",
		"Was kann eine Laterne eigentlich gar nicht? Tippe zwei Teile an.",
		["Im Nebel", "blinzelte", "die Laterne", "verschlafen", "auf den", "leeren Parkplatz."],
		[1, 3],
		"Blinzeln und verschlafen sein: Dafür braucht man Augen und ein Bett. Hier wird die Laterne wie ein Mensch dargestellt.",
		"Wozu bräuchte sie Augenlider?",
	),
	bonus: [
		choice(
			"cups",
			"Nuri möchte erreichen, dass nach dem nächsten Fest kein Becher liegen bleibt. Welcher Satz hilft am meisten?",
			"Nehmt eure Becher mit, dann können wir am Montag wieder barfuß spielen.",
			[
				"Traurig kullerten die vergessenen Becher über den mondhellen, leeren Rasen.",
				"Auf dem Rasen lagen am Abend vierzig Becher, zwölf Teller und drei Flaschen.",
				"Müll ist einfach blöd.",
			],
			"Nuri will etwas verändern. Dafür braucht es eine Bitte und einen Nutzen für alle. Das Sprachbild erzählt, die Zahlen informieren, und „blöd“ nennt keinen Grund.",
			"Welcher Satz sagt, was zu tun ist und wozu?",
		),
		tap(
			"slip",
			"Dieser Bericht rutscht zweimal ins Erzählen. An welchen Stellen?",
			[
				"Gierig fiel der Wind über den Hof her.",
				"Um 10 Uhr kippten vier Schilder um.",
				"Der Pausendienst trug sie in die Aula.",
				"Das Tor seufzte erleichtert.",
				"Um 10:20 Uhr ging das Fest weiter.",
			],
			[0, 3],
			"Ein gieriger Wind und ein seufzendes Tor sind Personifikationen. Die anderen Sätze nennen Zeiten und Handlungen, die man überprüfen kann.",
			"Wer kann gierig sein, wer kann seufzen?",
		),
	],
};

/* ---------- Erzählung ---------- */
const erzaehlung: StudioLesson = {
	id: "d6-erzaehlung",
	picture: stoppedClock,
	explore: {
		kind: "words",
		slots: [
			"Ich",
			["ging den Flur entlang", "jagte den Flur entlang"],
			". Mein Herz",
			["klopfte schnell", "schlug wie eine Trommel"],
			".",
		],
		goal: "a1 b1",
		say: "Jetzt rennst du mit. Zwei Stellen haben dafür gereicht.",
		also: {
			"a0 b0": "Alles verständlich. Aber spürst du etwas?",
			"a1 b0": "Juna rennt! Nur ihr Herz klingt noch nach Arztbesuch.",
			"a0 b1": "Das Herz trommelt, die Füße trödeln.",
		},
	},
	finalLook: "a1 b1",
	again: "Den Flur mit der alten Uhr noch einmal ansehen",
	headline: "Wo die Zeiger stillstehen",
	hook: "Im Büchereibuch steckt ein Brief: „Komm dorthin, wo die Uhr stehen geblieben ist.“ Lass Juna lebendig erzählen!",
	found:
		"Ein treffendes Verb und ein Vergleich, und schon klopft auch dein Herz. Überall brauchst du solche Mittel nicht.",
	pieces: [
		{
			kind: "text",
			title: "Der Bogen",
			text: "Wer ist wo? Was bringt den Tag durcheinander? Und wie löst sich das Rätsel?",
			leads: true,
			chips: [
				[c("start", "Juna bringt ein Buch zurück.", "Situation")],
				[c("middle", "Ein Brief fällt heraus.", "Ereignis")],
				[c("end", "Hinter der Uhr wartet die Lösung.", "Ausgang")],
			],
		},
		{
			kind: "text",
			title: "Bleib in einem Kopf",
			text: "Wer „ich“ sagt, kennt nur die eigenen Gedanken. Bei allen anderen muss Juna raten.",
			chips: [
				[c("fact", "Ich bekam Gänsehaut.", "das weiß sie")],
				[c("guess", "Vielleicht hatte ihn jemand vergessen.", "das vermutet sie")],
			],
		},
		{
			kind: "text",
			title: "Langsam, wo es spannend wird",
			text: "Der Weg zur Schule passt in einen halben Satz. Der Moment mit dem Brief darf dauern.",
			chips: [
				[c("plain", "Am nächsten Morgen", "knapp")],
				[c("subject", "Ich hielt das Papier ans Licht. Da! Eine gezeichnete Uhr.", "ausführlich")],
			],
		},
	],
	rounds: [
		place(
			"steps",
			"Etwas kratzt im Keller",
			"Bring Samis Geschichte in Ordnung.",
			[
				["one", "1", "start"],
				["two", "2", "middle"],
				["three", "3", "middle"],
				["four", "4", "middle"],
				["five", "5", "end"],
			],
			[
				["Sami soll im Keller Kartoffeln holen.", "one", "Hier erfährst du, wer wo ist und warum."],
				["Hinter dem Regal kratzt etwas.", "two", "Damit beginnt das Ungewöhnliche."],
				["Mit zitternder Hand leuchtet er in die Ecke.", "three", "Er sucht nach dem, was gekratzt hat."],
				["Zwei grüne Augen blitzen im Lichtkegel auf.", "four", "Dafür muss die Lampe schon leuchten."],
				["Die Nachbarskatze flitzt an ihm vorbei nach draußen.", "five", "Jetzt weiß man, wem die Augen gehören."],
			],
			"Situation, Ereignis, Ausgang. Und das Kratzen wird am Ende erklärt.",
		),
		mark(
			"text",
			"Zu viel gewusst",
			"Juna erzählt als „ich“. Zwei Sätze kann sie gar nicht wissen. Finde sie.",
			[
				["Ich klopfte am Sekretariat.", "Das hat sie selbst getan."],
				["Die Sekretärin blickte auf.", "Das kann Juna sehen."],
				["Sie dachte gerade an ihren Urlaub.", "Genau: In fremde Köpfe kann Juna nicht schauen.", true],
				["„Ein Brief?“, fragte sie.", "Das kann Juna hören."],
				["Meine Ohren wurden heiß.", "Das spürt sie selbst."],
				["Zur selben Zeit suchte im Keller jemand danach.", "Genau: Juna steht oben im Sekretariat.", true],
				["Vielleicht war ich zu spät dran.", "Eine Vermutung ist erlaubt."],
			],
			"Sehen, hören, spüren, vermuten: Das alles darf eine Ich-Figur. Allwissend ist sie nicht.",
		),
		place(
			"rows",
			"Hinweis und Auflösung",
			"Welcher Hinweis verrät welche Auflösung?",
			[
				["seed", "Am Brief klebt Vogelfutter.", "subject"],
				["lemon", "Das Papier riecht nach Zitrone.", "time"],
				["edge", "Eine Ecke ist abgerissen.", "accusative"],
				["anchor", "Unter dem Gruß ist ein Anker.", "place"],
			],
			[
				["Er lag jahrelang im Taubenschlag.", "seed", "Wo liegen Körner herum?"],
				["Unter der warmen Lampe erscheint Geheimschrift.", "lemon", "Mit Saft kann man unsichtbar schreiben."],
				["Das fehlende Stück klemmt hinter der Uhr.", "edge", "Was hier fehlt, muss irgendwo sein."],
				["Geschrieben hat ihn ein Matrose.", "anchor", "Wer malt so etwas gern unter seinen Namen?"],
			],
			"Wer früh etwas versteckt, kann es am Ende hervorholen.",
		),
	],
	tips: [
		"Bei welchem Satz läuft in deinem Kopf ein Film?",
		"Kann Juna anderen in den Kopf schauen?",
		"Wann sagst du am Ende eines Buches „Ach, deshalb!“?",
	],
	slips: [
		"„Irgendetwas“ und „sehr toll“: Was siehst du dabei vor dir?",
		"Der Satz stimmt. Aber geschieht darin etwas?",
	],
	jobs: [
		"Schreib den Anfang mit einem treffenden Verb und wörtlicher Rede.",
		"Erzähl die ganze Geschichte. Ein früher Hinweis hilft bei der Auflösung.",
	],
	starts: ["Eigentlich wollte ich nur …", "Da rutschte …", "„…“, murmelte ich."],
	own: write(
		"shout",
		"„Halt!“, sagte ich sehr laut.\nErsetze „sagte sehr laut“ durch ein einziges treffendes Verb. Schreib nur das Verb.",
		["brüllte", "schrie", "kreischte", "rief", "donnerte", "plärrte", "grölte", "dröhnte", "bellte"],
		"„Brüllte“ oder „schrie“ sagt in einem Wort, wofür vorher drei nötig waren. Auch „rief“ passt.",
		"Löwen tun es auch.",
	),
	bonus: [
		choice(
			"silence",
			"Juna steht allein im dunklen Keller und fürchtet sich. Welcher Vergleich passt zu dieser Stelle?",
			"Die Stille lag auf mir wie ein nasser Mantel.",
			[
				"Die Stille war wie ein warmes Sommerfest am See mit allen meinen Freunden.",
				"Die Stille war so still wie sonst nur ganz stille Stille.",
				"Es war so still wie immer.",
			],
			"Ein nasser Mantel ist schwer und kalt, das passt zur Furcht. Ein Sommerfest weckt das Gegenteil, und die anderen Vergleiche zeigen gar kein Bild.",
			"Wie fühlt sich das Ding an, mit dem verglichen wird?",
		),
		tap(
			"grandma",
			"Am Schluss kommt heraus: Den Brief hat Junas Oma geschrieben. Welche beiden Sätze haben das vorbereitet?",
			[
				"Draußen regnete es.",
				"Ich blätterte um.",
				"Das Papier roch nach Lavendel wie Omas Schrank.",
				"Im Flur schlug eine Tür zu.",
				"Das große J war geschwungen wie auf meinen Geburtstagskarten.",
			],
			[2, 4],
			"Geruch und Handschrift führen beide zu Oma. Wer sie gelesen hat, ist am Ende überrascht und nickt trotzdem. Regen, Blättern und Tür sagen nichts über die Schreiberin.",
			"Was hat mit der Person zu tun, was nur mit dem Ort?",
		),
	],
};

/* ---------- Ereignisbericht ---------- */
const ereignisbericht: StudioLesson = {
	id: "d6-ereignisbericht",
	picture: aulaMonday,
	explore: {
		kind: "finds",
		spots: [
			{ id: "who", x: 255, y: 286, r: 104, w: 130, label: "Zwei Kinder mit einem Schild", ask: "Wer?", answer: "die Klasse 6b" },
			{ id: "what", x: 412, y: 72, r: 42, w: 210, label: "Banner an der Wand", ask: "Was?", answer: "ein Büchertauschtisch wird eröffnet" },
			{ id: "when", x: 94, y: 120, r: 62, w: 86, label: "Kalenderblatt", ask: "Wann?", answer: "am Montag" },
			{ id: "where", x: 714, y: 120, r: 42, w: 78, label: "Raumschild", ask: "Wo?", answer: "in der Aula" },
		],
	},
	finalLook: "who what when where",
	again: "Die Aula noch einmal ansehen",
	headline: "Dreißig Bücher an einem Tag",
	hook: "Die Zeitung braucht einen Bericht. Vier Fragen beantwortest du gleich am Anfang. Such die Antworten in der Aula!",
	found:
		"Wer, was, wann, wo: Daraus wird dein Einstieg. Der genaue Ablauf kommt danach.",
	pieces: [
		{
			kind: "text",
			title: "Ein Satz, vier Antworten",
			text: "Wer nur diesen einen Satz liest, weiß schon das Wichtigste.",
			chips: [
				[c("time", "Am Montag", "wann"), c("verb", "eröffnete"), c("subject", "die Klasse 6b", "wer")],
				[c("place", "in der Aula", "wo"), c("accusative", "einen Büchertauschtisch.", "was")],
			],
		},
		{
			kind: "text",
			title: "Und was war davor?",
			text: "Ein Bericht steht meist im Präteritum. Was noch früher geschah, rückt ins Plusquamperfekt.",
			chips: [
				[c("start", "Zuvor hatte sie alles sortiert.", "Plusquamperfekt")],
				[c("middle", "Danach erklärte sie die Regeln.", "Präteritum")],
			],
		},
		{
			kind: "text",
			title: "Nur, was sicher ist",
			text: "Die Zahl kommt von der Klassenleitung, also sagst du das dazu. Warum so viele mitmachten, weiß niemand. Also lässt du es weg.",
			chips: [
				[c("fact", "Laut Klassenleitung", "Quelle"), c("plain", "wurden dreißig Bücher getauscht.")],
				[c("guess", "Bestimmt lag es am Regen.", "nur vermutet")],
			],
		},
	],
	rounds: [
		place(
			"steps",
			"Die Uhr aus der Turnhalle",
			"Ordne den Bericht so, wie alles geschah.",
			[
				["one", "1", "start"],
				["two", "2", "middle"],
				["three", "3", "middle"],
				["four", "4", "end"],
			],
			[
				["Am Mittwoch fand Ali in der Turnhalle eine Armbanduhr.", "one", "Hier stehen wer, was, wann und wo."],
				["Er brachte sie sofort zum Hausmeister.", "two", "„Er“ und „sie“ müssen vorher genannt sein."],
				["Dieser hängte einen Zettel an die Hallentür.", "three", "„Dieser“ meint den Hausmeister."],
				["Noch am selben Tag meldete sich die Besitzerin.", "four", "Sie hat den Zettel gelesen."],
			],
			"Einstieg, Ablauf, Ergebnis. Fürwörter wie „er“ und „dieser“ halten die Sätze zusammen.",
		),
		mark(
			"text",
			"Rotstift, bitte!",
			"In diesem Bericht über einen Stromausfall haben drei Sätze nichts verloren. Markiere sie.",
			[
				["Am Freitag fiel in der Turnhalle das Licht aus.", "Ein sachlicher Einstieg mit wann, wo und was."],
				["Es war so herrlich gruselig!", "Genau: Das ist eine Wertung.", true],
				["Frau Kaya führte alle ins Freie.", "Eine Handlung, die viele gesehen haben."],
				["Sicher hatte jemand am Schalter gespielt.", "Genau: Das ist nur vermutet.", true],
				["Nach zehn Minuten brannte das Licht wieder.", "Eine überprüfbare Angabe."],
				["Alle dachten dabei an Gespenster.", "Genau: Niemand hat alle gefragt.", true],
				["Laut Hausmeister war eine Sicherung defekt.", "Hier steht sogar, von wem die Auskunft stammt."],
			],
			"Wertung, Vermutung, erfundene Gedanken: alles gestrichen. Der Rest hält jeder Nachfrage stand.",
		),
		mixer(
			"Die Zeiten im Griff",
			"Ein Bericht über den Schullauf. Wähle in jeder Zeile die Verbform, die passt.",
			null,
			[
				[
					"Nachdem es",
					[
						["klingelt", "So springst du in die Gegenwart."],
						["geklingelt hatte", "Erst das Klingeln, dann der Start.", true],
						["klingeln wird", "Das läge in der Zukunft."],
					],
					", begann der Lauf.",
				],
				[
					"In der Kurve",
					[
						["stolperten zwei Kinder", "Das Präteritum trägt den Bericht.", true],
						["stolpern zwei Kinder", "Alles andere steht in der Vergangenheit."],
						["werden zwei Kinder stolpern", "Das wäre eine Vorhersage."],
					],
					".",
				],
				[
					"Die Trainerin",
					[
						["warnt alle", "Dieser Satz schaut zurück, nicht auf jetzt."],
						["wird alle warnen", "Dafür ist es längst zu spät."],
						["hatte alle gewarnt", "Die Warnung kam noch vor dem Lauf.", true],
					],
					", bevor es losging.",
				],
			],
			"Präteritum für den Lauf, Plusquamperfekt für alles davor.",
		),
	],
	tips: [
		"Schau dir „eröffnete“ und „erklärte“ an. Wie heißt diese Zeit?",
		"Welcher Satz kommt ohne Jubel aus?",
		"Zwei Dinge geschehen nacheinander. Welches ist beim Start schon fertig?",
	],
	slips: [
		"Das wäre eine Form der Zukunft. Der Tausch ist aber schon vorbei.",
		"Dann wüsste niemand mehr, was wann geschah.",
	],
	jobs: [
		"Schreib einen Einstieg mit vier W-Angaben und zwei Sätze zum Ablauf.",
		"Schreib den ganzen Bericht und prüfe eine Behauptung über einen Preis.",
	],
	starts: ["Am Montag eröffnete …", "Zuvor hatte …", "Anschließend …"],
	own: choice(
		"open",
		"„In der Bücherei las eine Autorin aus ihrem neuen Krimi vor.“\nWelche W-Frage bleibt offen?",
		"Wann?",
		["Wer?", "Wo?", "Was?"],
		"Eine Autorin las in der Bücherei aus einem Krimi vor: Wer, wo und was sind geklärt. Einen Tag nennt der Satz nicht.",
		"Hake im Satz ab, was du schon weißt.",
	),
	bonus: [
		choice(
			"alarm",
			"Notizen: Donnerstag, 3. Stunde. Feueralarm. Alle verlassen das Haus. Feuerwehr findet kein Feuer. Ursache wird geprüft.\nWelcher Satz darf in den Bericht?",
			"Ein Feuer fand die Feuerwehr nicht, die Ursache des Alarms wird geprüft.",
			[
				"Da es nicht brannte, hatte sich offenbar jemand einen dummen Scherz erlaubt.",
				"Zum Glück war alles nur halb so wild, und alle konnten aufatmen.",
				"Ein Kind löste in der 3. Stunde Alarm aus.",
			],
			"In den Notizen ist die Ursache offen. Ein Scherz oder ein Kind sind erfunden, und „zum Glück“ wertet.",
			"Such zu jedem Teil des Satzes die passende Notiz.",
		),
		write(
			"crates",
			"Zuerst packte Leila die Kisten aus. Dann kam der Regen.\nVerbinde beides zu einem Satz. Beginne mit „Nachdem Leila …“.",
			[
				"Nachdem Leila die Kisten ausgepackt hatte, kam der Regen.",
				"Nachdem Leila die Kisten ausgepackt hatte, begann der Regen.",
				"Nachdem Leila die Kisten ausgepackt hatte, fing der Regen an.",
				"Nachdem Leila die Kisten ausgepackt hatte, begann es zu regnen.",
				"Nachdem Leila die Kisten ausgepackt hatte, fing es an zu regnen.",
				"Nachdem Leila die Kisten ausgepackt hatte, regnete es.",
			],
			"„Nachdem Leila die Kisten ausgepackt hatte, kam der Regen.“ Das Auspacken war schon fertig, also Plusquamperfekt. Nach dem Nebensatz steht ein Komma.",
			"Bilde das Auspacken mit „hatte“ und vergiss das Satzzeichen in der Mitte nicht.",
		),
	],
};

/* ---------- Vorgangsbeschreibung ---------- */
const vorgang: StudioLesson = {
	id: "d6-vorgang",
	picture: foldedCard,
	explore: {
		kind: "beats",
		calls: ["Leg das Blatt quer hin.", "Leg links auf rechts.", "Zieh den Falz nach.", "Klapp auf und schreib."],
		captions: [
			"Da liegt es, schief und stumm. Was soll es tun?",
			"Gut, jetzt weiß man, was links und was rechts ist.",
			"Die linke kurze Kante wandert genau auf die rechte.",
			"Der Finger fährt den Knick entlang. Nun bleibt er scharf.",
			"Innen ist Platz für einen Gruß. Fertig ist die Klappkarte!",
		],
	},
	finalLook: "4",
	again: "Der Klappkarte noch einmal beim Entstehen zusehen",
	headline: "Eine Karte in vier Sätzen",
	hook: "Aus einem Blatt soll eine Karte für Oma werden. Es tut nur, was du ansagst. Los!",
	found:
		"Vier Ansagen, eine Karte. Vertausche zwei davon, und es klappt nicht mehr.",
	pieces: [
		{
			kind: "text",
			title: "Erst bereitlegen",
			text: "Was brauchst du, und wie liegt es vor dir? Fehlt das, geht schon der nächste Schritt schief.",
			look: "1",
		},
		{
			kind: "text",
			title: "Teil, Richtung, Ziel",
			text: "Stell dir jemanden vor, der das noch nie gemacht hat. Was könnte er falsch verstehen?",
			chips: [
				[c("guess", "Mach die Dose zu.", "lässt vieles offen")],
				[c("fact", "Drehe den Deckel nach rechts, bis er fest sitzt.", "eindeutig")],
			],
		},
		{
			kind: "text",
			title: "Heute, morgen, immer wieder",
			text: "Der Ablauf gilt jedes Mal, darum steht er im Präsens. Such dir eine Form aus und bleib dabei.",
			chips: [
				[c("subject", "Du klappst die Karte auf.", "du-Form")],
				[c("time", "Man klappt die Karte auf.", "man-Form")],
				[c("dative", "Die Karte wird aufgeklappt.", "Passiv")],
			],
		},
	],
	rounds: [
		spot(
			"Welche Stelle ist gemeint?",
			"Lies die Ansage und tippe auf das Papier.",
			"1",
			[
				["left", 156, 200, "linke kurze Kante", 110, 26],
				["right", 646, 200, "rechte kurze Kante", 110, 26],
				["top", 400, 60, "obere lange Kante", 26, 190],
				["middle", 400, 210, "Mitte des Blattes", 100, 40],
			],
			[
				["Diese Kante hebst du an und legst sie hinüber.", "left", "Schau im Vorgang nach: Welche Kante wandert?"],
				["Hier muss sie genau ankommen.", "right", "Sie wandert auf die gegenüberliegende kurze Seite."],
				["Entlang dieser Linie entsteht der Falz.", "middle", "Wo knickt das Blatt, wenn beide kurzen Kanten aufeinanderliegen?"],
				["Diese Kante ist lang und zeigt von dir weg.", "top", "Lang sind nur zwei Kanten: oben und unten."],
			],
			"Mit „links“, „kurz“ und „oben“ findet jeder die richtige Stelle.",
		),
		place(
			"steps",
			"Neue Batterie, neues Licht",
			"Die Taschenlampe bleibt dunkel. Ordne die Schritte.",
			[
				["one", "1", "start"],
				["two", "2", "middle"],
				["three", "3", "middle"],
				["four", "4", "middle"],
				["five", "5", "end"],
			],
			[
				["Schraube den Deckel der Taschenlampe ab.", "one", "Ohne diesen Schritt kommst du nicht an die Batterie."],
				["Nimm die leere Batterie heraus.", "two", "Vorher muss die Lampe offen sein."],
				["Lege die volle Batterie an ihre Stelle.", "three", "Der Platz muss schon frei sein."],
				["Schraube den Deckel wieder fest.", "four", "Dann ist alles drin, was hineingehört."],
				["Schalte die Lampe zur Probe ein.", "five", "Geprüft wird erst, wenn alles zu ist."],
			],
			"Zum Schluss die Probe: So merkst du, ob deine Anleitung vollständig ist.",
		),
		mark(
			"text",
			"Wer spricht hier wen an?",
			"Die Anleitung zum Blumengießen steht in der du-Form. Drei Sätze tanzen aus der Reihe. Markiere sie.",
			[
				["Du füllst die Kanne halb voll.", "Hier wird jemand mit „du“ angesprochen."],
				["Dann gießen Sie langsam.", "Genau: Plötzlich höfliche Anrede.", true],
				["Du achtest auf trockene Erde.", "Das bleibt bei der du-Form."],
				["Man zupft welke Blätter ab.", "Genau: „Man“ ist eine andere Form.", true],
				["Du wischst den Untersetzer trocken.", "Auch dieser Satz passt."],
				["Die Kanne wird weggestellt.", "Genau: Das ist Passiv.", true],
			],
			"Jede Form für sich wäre richtig. Nur der Wechsel verwirrt.",
		),
	],
	tips: [
		"„Du klappst die Karte auf.“ In welcher Zeit steht das Verb?",
		"Welche Fassung nennt Kante und Ziel?",
		"Achte auf die Anrede: Wird überall dieselbe Person angesprochen?",
	],
	slips: [
		"Damit berichtest du von etwas, das vor einem anderen Ereignis schon vorbei war.",
		"Das ist eine Zukunftsform. Der Ablauf gilt aber auch jetzt.",
	],
	jobs: [
		"Schreib die Anleitung für die Klappkarte in der du-Form.",
		"Schreib denselben Ablauf im Passiv und erkläre, wann das gut passt.",
	],
	starts: ["Du legst …", "Zuerst faltest du …", "Anschließend …"],
	own: choice(
		"cocoa",
		"„Gieße warme Milch in die Tasse. Rühre um. Fertig ist der Kakao!“\nWas fehlt in dieser Anleitung?",
		"Das Kakaopulver",
		["Ein lustiger Schluss", "Die Farbe der Tasse"],
		"Wer die Schritte genau so ausführt, trinkt warme Milch. Eine Zutat fehlt.",
		"Führe die Sätze in Gedanken aus. Was schmeckst du?",
	),
	bonus: [
		write(
			"passive",
			"„Du ziehst den Falz mit dem Finger nach.“\nSchreib den Satz im Passiv. Beginne mit „Der Falz“.",
			["Der Falz wird mit dem Finger nachgezogen."],
			"„Der Falz wird mit dem Finger nachgezogen.“ Das „du“ fällt weg, und aus „ziehst nach“ wird „wird nachgezogen“.",
			"Du brauchst eine Form von „werden“, und das andere Verb rückt ans Ende.",
		),
		tap(
			"bean",
			"Aus einer Bohne soll eine Pflanze werden. Bei zwei Schritten weiß man nicht, was zu tun ist. Bei welchen?",
			[
				"Gib etwas davon hinein.",
				"Drücke die Bohne zwei Zentimeter tief in die Erde.",
				"Stelle den Topf ans Fenster.",
				"Drehe ihn jeden Tag ein kleines Stück.",
				"Mach das so lange, bis es passt.",
			],
			[0, 4],
			"„Etwas davon“, „hinein“, „das“, „bis es passt“: Niemand weiß, was gemeint ist. Die übrigen Schritte nennen Sache und Ort oder Menge.",
			"Ersetze die Fürwörter. Bei welchen Schritten gelingt es dir nicht?",
		),
	],
};

/* ---------- Anliegen ---------- */
const anliegen: StudioLesson = {
	id: "d6-anliegen",
	picture: quietCorner,
	explore: {
		kind: "choose",
		options: [
			{ text: "Ein Brief an die Schulleitung", say: "Datum, Anrede, Absätze, Gruß: Hier ist Platz für Wunsch und Gründe." },
			{ text: "Eine E-Mail an die Schulleitung", say: "Der Betreff verrät sofort, worum es geht. Höflich bleibt es trotzdem." },
			{ text: "Eine Nachricht an Jo", say: "Ein „Hallo“ genügt. Der Ort steht trotzdem drin, sonst rätselt Jo." },
		],
	},
	finalLook: "2",
	again: "Emre auf dem Schulhof noch einmal besuchen",
	headline: "Eine ruhige Ecke, bitte!",
	hook: "Schon wieder ein Ball! Emre möchte in der Pause in Ruhe lesen. Wem kann er schreiben, und wie?",
	found:
		"Der Wunsch blieb gleich. Form und Ton haben sich danach gerichtet, wer ihn liest.",
	pieces: [
		{
			kind: "text",
			title: "Drei Dinge gehören hinein",
			text: "Sag, was du willst, warum es gut wäre und wie es gehen könnte.",
			chips: [
				[c("start", "Wir wünschen uns eine Ruhezone.", "Wunsch")],
				[c("middle", "Viele von uns lesen in der Pause gern.", "Grund")],
				[c("end", "Eine Ecke am Zaun würde reichen.", "Vorschlag")],
			],
		},
		{
			kind: "text",
			title: "Schreib dorthin, wo entschieden wird",
			text: "Jo kann beim Planen helfen. Eine Ruhezone erlauben kann nur die Schulleitung. Für sie schreibst du förmlich.",
			look: "1",
		},
		{
			kind: "text",
			title: "Und die anderen?",
			text: "Auf dem Hof wird auch gespielt. Zeigst du, dass dafür Platz bleibt, wirkt dein Wunsch fair.",
			chips: [
				[c("fact", "Der übrige Hof bleibt zum Spielen frei.", "an andere gedacht")],
				[c("guess", "Ballspielen gehört verboten!", "nur an sich gedacht")],
			],
		},
	],
	rounds: [
		place(
			"rows",
			"Ein Brief in Einzelteilen",
			"Die Klasse 6b wünscht sich einen Fahrradständer. Welcher Zettel ist welcher Teil des Briefs?",
			[
				["date", "Ort und Datum", "time"],
				["hello", "Anrede", "subject"],
				["wish", "Wunsch", "start"],
				["reason", "Grund", "fact"],
				["bye", "Schlussformel", "end"],
			],
			[
				["Neustadt, 12. Mai", "date", "Damit beginnt ein Brief ganz oben."],
				["Sehr geehrte Frau Aydin,", "hello", "Hier wird die Empfängerin angesprochen."],
				["Wir bitten um einen Fahrradständer am Hintereingang.", "wish", "Das soll die Schule tun."],
				["Dort versperren jeden Morgen zwanzig Räder den Weg.", "reason", "Das erklärt, warum es nötig ist."],
				["Mit freundlichen Grüßen", "bye", "Danach kommt nur noch der Name."],
			],
			"Fünf Teile, und die Schulleitung findet alles, was sie zum Entscheiden braucht.",
		),
		talk(
			"Im Büro der Schulleitung",
			"Du bist Emre. Frau Aydin leitet die Schule und hört dir zu. Wähle, was dein Anliegen voranbringt.",
			"aydin",
			"emre",
			[
				[
					"Du wolltest mich sprechen, Emre?",
					[
						["Die Ballkinder nerven. Machen Sie was!", "Das ist eine Beschwerde. Was wünschst du dir stattdessen?"],
						["Ja. Ich wünsche mir eine ruhige Ecke zum Lesen.", "Klar und höflich. Jetzt weiß sie, worum es geht.", true],
						["Ach, so wichtig ist es nicht.", "Dann ist das Gespräch schon vorbei."],
					],
				],
				[
					"Aha. Und warum ist dir das wichtig?",
					[
						["Letzte Woche landete dreimal ein Ball auf meinem Buch.", "Das kann sie sich vorstellen und sogar nachprüfen.", true],
						["Weil Lesen besser ist als Fußball.", "Damit machst du die anderen klein."],
						["Weil ich es eben will.", "Das hilft ihr nicht bei der Entscheidung."],
					],
				],
				[
					"Und wo sollen die anderen dann spielen?",
					[
						["Das ist nicht mein Problem.", "Für die Schulleitung ist es sehr wohl eines."],
						["Sie könnten ja drinnen bleiben.", "Dann wären sie die Verlierer."],
						["Mir reicht die Ecke am Zaun. Der Rest bleibt Spielfeld.", "Ein Vorschlag, mit dem alle leben können.", true],
					],
				],
			],
			"Das klingt machbar. Schreib es mir bitte noch als kurzen Brief.",
			"Wunsch, Grund, Vorschlag: Genau diese drei gehören auch in den Brief.",
		),
		place(
			"boxes",
			"Förmlich oder vertraut?",
			"Wohin gehört welcher Satz?",
			[
				["formal", "Brief an die Schulleitung", "fact"],
				["friend", "Nachricht an Jo", "dative"],
			],
			[
				["Vielen Dank, dass Sie unseren Vorschlag prüfen.", "formal", "„Sie“ schreibt man Erwachsenen, die man nicht duzt."],
				["Für ein Gespräch stehen wir gern bereit.", "formal", "So förmlich redet niemand mit Jo."],
				["Wir schlagen vor, den Bereich am Zaun zu markieren.", "formal", "Ein ganzer, sachlicher Satz für die Entscheidung."],
				["Hilfst du mir morgen beim Ausmessen?", "friend", "Hier wird jemand geduzt."],
				["Bring dein Maßband mit!", "friend", "Eine kurze Aufforderung unter Freunden."],
				["Bis gleich am Zaun!", "friend", "Ein vertrauter Gruß."],
			],
			"Beide Texte wollen dieselbe Leseecke. Der Ton macht den Unterschied.",
		),
	],
	tips: [
		"Such den Satz, der erklärt, was die Kinder davon hätten.",
		"Stell dir ein volles Postfach vor. Welche Zeile sagt, worum es geht?",
		"Wie redest du mit jemandem, den du seit Jahren kennst?",
	],
	slips: [
		"Ein Befehl ist kein Grund. Was hätten die Kinder davon?",
		"Damit nimmst du anderen ihren Wunsch weg. Warum deiner gut ist, steht nicht da.",
	],
	jobs: [
		"Schreib den Brief an die Schulleitung mit Wunsch, Grund und Vorschlag.",
		"Mach daraus eine E-Mail und eine Nachricht an Jo. Erkläre zwei Unterschiede.",
	],
	starts: ["Sehr geehrte …", "Wir wünschen uns …", "Wir schlagen vor, …"],
	own: choice(
		"goal",
		"Am Bolzplatz im Stadtpark ist das Tornetz zerrissen. An wen schreibt ihr?",
		"An das Gartenamt der Stadt",
		["An die Mannschaft aus dem Nachbarort", "An alle, die dort gerade spielen"],
		"Der Stadtpark gehört der Stadt. Nur dort kann jemand ein neues Netz bestellen.",
		"Wer kümmert sich um den Park und hat das Geld für ein Netz?",
	),
	bonus: [
		choice(
			"counter",
			"Die Schulleitung antwortet: „Für eine Ruhezone fehlt uns eine Aufsicht.“ Welche Antwort bringt Emre weiter?",
			"Ginge es, wenn die Ecke direkt neben der Pausenaufsicht liegt?",
			[
				"Wir wünschen uns trotzdem eine Ruhezone und bitten Sie noch einmal sehr herzlich darum.",
				"Andere Schulen haben so eine Ecke aber schon lange.",
				"Dann lese ich eben im Unterricht.",
			],
			"Der Einwand heißt „keine Aufsicht“. Nur ein Vorschlag, der genau dieses Hindernis löst, hilft weiter. Den Wunsch zu wiederholen ändert daran nichts.",
			"Was genau fehlt der Schule? Such die Antwort, die darauf eingeht.",
		),
		tap(
			"fair",
			"In dieser E-Mail an die Schulleitung passen zwei Zeilen nicht. Welche?",
			[
				"Betreff: Flohmarkt in der Aula am 8. Mai",
				"Hey Chefin,",
				"unsere Klasse möchte einen Flohmarkt veranstalten.",
				"Dürfen wir dafür die Aula benutzen?",
				"Sag mal schnell Bescheid!",
				"Mit freundlichen Grüßen, Klasse 6b",
			],
			[1, 4],
			"„Hey Chefin“ und „Sag mal schnell Bescheid“ sind viel zu vertraut. Betreff, Bitte und Schlussformel sind genau richtig.",
			"Lies laut und stell dir vor, die Schulleiterin steht vor dir.",
		),
	],
};

/* ---------- Überarbeiten ---------- */
const ueberarbeiten: StudioLesson = {
	id: "d6-ueberarbeiten",
	picture: textLens,
	explore: {
		kind: "beats",
		calls: ["Lupe auf den Inhalt", "Lupe auf den Ausdruck", "Lupe auf die Rechtschreibung"],
		captions: [
			"Ein Entwurf für den Bericht über den Tauschtisch. Wo fängst du an?",
			"„Alle finden es toll“: Wer hat alle gefragt? Das ist nicht belegt.",
			"„Tut sie“ und „da hin“: Was genau tut sie, und wohin damit?",
			"„montag“ und „klasse“ sind Nomen. Sie brauchen einen großen Anfang.",
		],
	},
	finalLook: "3",
	again: "Den Entwurf noch einmal unter die Lupe nehmen",
	headline: "Eine Lupe, drei Durchgänge",
	hook: "Dieser Entwurf hat mehrere Baustellen. Schau nicht auf alles zugleich, sondern nimm die Textlupe!",
	found:
		"Jeder Durchgang hat andere Stellen gefunden. Wer nur Rechtschreibfehler sucht, übersieht den Rest.",
	pieces: [
		{
			kind: "text",
			title: "Warum der Inhalt zuerst kommt",
			text: "Einen Satz, den du später streichst, musst du nicht mühsam verbessern. Darum geht es vom Großen zum Kleinen.",
			leads: true,
			chips: [
				[c("start", "Inhalt")],
				[c("middle", "Aufbau und Ausdruck")],
				[c("end", "Rechtschreibung und Zeichen")],
			],
		},
		{
			kind: "text",
			title: "Zu dritt siehst du mehr",
			text: "In der Schreibkonferenz bekommt jede Person eine eigene Lupe. Hilfreich ist, wer die Stelle nennt und einen Vorschlag macht.",
			chips: [
				[c("fact", "Zeile 3: Schreib doch, wohin die Bücher kommen.", "hilft")],
				[c("guess", "Irgendwie komisch.", "hilft nicht")],
			],
		},
		{
			kind: "text",
			title: "Dein Fehlerprofil",
			text: "Stolperst du immer wieder über dasselbe? Leg eine Karte dafür an und schau vor der nächsten Abgabe hinein.",
			chips: [
				[c("start", "montag → Montag", "Fund und Korrektur")],
				[c("middle", "Wochentage sind Nomen.", "Regel")],
				[c("end", "Der Dienstag war warm.", "neues Beispiel")],
			],
		},
	],
	rounds: [
		place(
			"boxes",
			"Welche Lupe findet das?",
			"Sortiere die Randnotizen.",
			[
				["content", "Inhalt", "start"],
				["style", "Ausdruck", "middle"],
				["spelling", "Rechtschreibung und Zeichen", "end"],
			],
			[
				["Der Tag fehlt.", "content", "Eine Angabe fehlt. Das betrifft, was im Text steht."],
				["Diese Zahl kommt in keiner Notiz vor.", "content", "Hier geht es darum, ob etwas belegt ist."],
				["„Machen“ steht in fünf Sätzen.", "style", "Alles richtig geschrieben, aber eintönig."],
				["„Das Ding“: Was ist gemeint?", "style", "Ein genaueres Wort würde helfen."],
				["„Fahrad“ braucht noch ein r.", "spelling", "Ein Buchstabe fehlt."],
				["Vor „weil“ fehlt das Komma.", "spelling", "Hier geht es um ein Satzzeichen."],
			],
			"Sechs Notizen, drei Lupen. So weiß jede Person in der Konferenz, wonach sie sucht.",
		),
		mixer(
			"Genauer, bitte!",
			"Der Text ist richtig, aber schwammig. Wähle in jeder Zeile die genaueste Fassung.",
			null,
			[
				[
					"Die Klasse",
					[
						["tat die Stühle weg", "„Weg“ kann überall sein."],
						["stapelte die Stühle an der Wand", "Verb und Ort sind genau.", true],
						["machte das mit den Stühlen", "Was denn? Das bleibt offen."],
					],
					".",
				],
				[
					"Danach",
					[
						["fegte Leila den Boden", "Ein Verb, und man sieht den Besen.", true],
						["machte Leila den Boden", "Hat sie ihn gebaut oder geputzt?"],
						["war der Boden dran", "Wer tat was? Das erfährt man nicht."],
					],
					".",
				],
				[
					"Zum Schluss",
					[
						["kam das Zeug herein", "Welches Zeug, und wer brachte es?"],
						["war es irgendwie fertig", "„Irgendwie“ ist das Gegenteil von genau."],
						["trugen zwei Kinder den Bücherkorb herein", "Wer, was, wohin: alles da.", true],
					],
					".",
				],
			],
			"Stapeln, fegen, tragen: Drei Verben haben „tun“ und „machen“ abgelöst.",
		),
		mark(
			"text",
			"Die letzte Lupe",
			"Jetzt geht es um die Rechtschreibung. Vier Wörter sind falsch geschrieben. Finde sie.",
			[
				["Am", "Am Satzanfang groß, das stimmt."],
				["dienstag", "Genau: „der Dienstag“ ist ein Nomen.", true],
				["fuhr die Klasse", "Alles richtig geschrieben."],
				["mit dem", "Zwei kleine Wörter, beide richtig."],
				["bus", "Genau: „der Bus“ ist ein Nomen.", true],
				["ins Museum.", "Das stimmt so."],
				["Beim", "Neuer Satz, großer Anfang."],
				["warten", "Genau: „Beim“ macht das Verb zum Nomen.", true],
				["aß Tom ein Brot.", "Auch „aß“ mit ß ist richtig."],
				["Dan", "Genau: „Dann“ hat zwei n.", true],
				["ging es los.", "Hier ist nichts zu tun."],
			],
			"Dreimal ging es um große Anfänge. Das wäre ein Eintrag für Toms Fehlerprofil.",
		),
	],
	tips: [
		"Schau dir die Karte zu „montag“ an. Was steht alles darauf?",
		"Welche Fassung sagt, was mit den Büchern geschieht und wohin sie kommen?",
		"Aufbau heißt: Steht alles am richtigen Platz?",
	],
	slips: [
		"Es geht um deine eigenen Texte und darum, was du daraus lernst.",
		"Gezählt ist noch nichts gelernt. Was hilft dir beim nächsten Text?",
	],
	jobs: [
		"Überarbeite den Entwurf und erkläre zwei Änderungen.",
		"Plane eine Schreibkonferenz und leg eine Karte für dein Fehlerprofil an.",
	],
	starts: ["Am Montag eröffnete …", "Geändert habe ich …, weil …", "Gestrichen habe ich …"],
	own: write(
		"shelf",
		"„Nuri tut das Buch ins Regal.“\nErsetze „tut“ durch ein genaueres Verb und schreib den ganzen Satz.",
		[
			"Nuri stellt das Buch ins Regal.",
			"Nuri legt das Buch ins Regal.",
			"Nuri schiebt das Buch ins Regal.",
			"Nuri räumt das Buch ins Regal.",
			"Nuri steckt das Buch ins Regal.",
			"Nuri sortiert das Buch ins Regal.",
			"Nuri bringt das Buch ins Regal.",
			"Nuri packt das Buch ins Regal.",
			"Nuri setzt das Buch ins Regal.",
			"Nuri räumt das Buch ins Regal ein.",
			"Nuri sortiert das Buch ins Regal ein.",
			"Nuri ordnet das Buch ins Regal ein.",
			"Nuri stellt das Buch ins Regal zurück.",
			"Nuri legt das Buch ins Regal zurück.",
		],
		"„Nuri stellt das Buch ins Regal“ zeigt, wie das Buch dort landet. Auch „legt“, „schiebt“ oder „räumt“ sind genauer als „tut“.",
		"Mach die Bewegung mit der Hand nach. Wie heißt sie?",
	),
	bonus: [
		choice(
			"pattern",
			"In Alis Texten steht „beim lesen“, „das schwimmen“ und „zum essen“. Welche Regel gehört auf seine Karte?",
			"Nach „beim“, „das“ und „zum“ kann ein Verb zum Nomen werden.",
			[
				"Verben schreibt man am Ende eines Satzes immer groß.",
				"Lesen, Schwimmen und Essen sind in jedem Satz Nomen.",
				"Nach kurzen Wörtern schreibt man groß.",
			],
			"Alle drei Fehler haben denselben Grund: Ein Begleiter oder „beim“ und „zum“ machen das Verb zum Nomen. In „Wir lesen“ bleibt es klein.",
			"Was steht in allen drei Fällen direkt vor dem Verb?",
		),
		order(
			"passes",
			"Leila überarbeitet ihren Bericht und will keine Arbeit doppelt machen. Ordne.",
			[
				"Die unbelegte Behauptung streichen",
				"Die übrigen Sätze in die richtige Reihenfolge bringen",
				"Im geordneten Text ungenaue Verben ersetzen",
				"Alle Wörter und Kommas prüfen",
				"Die geprüfte Fassung ins Reine schreiben",
			],
			"Gestrichene Sätze muss Leila nicht mehr ordnen, und neue Verben prüft sie erst, wenn sie dastehen. Ins Reine kommt nur, was geprüft ist.",
			"Welcher Schritt kann einen anderen überflüssig machen? Der kommt früh.",
		),
	],
};

/* ---------- Textverarbeitung ---------- */
const textverarbeitung: StudioLesson = {
	id: "d6-textverarbeitung",
	picture: screenDraft,
	explore: {
		kind: "beats",
		calls: ["Überschrift abheben", "Absätze setzen", "Selbst noch einmal lesen"],
		captions: [
			"Alles steht da. Trotzdem weiß niemand, was los ist.",
			"„Büchertausch“ steht groß darüber. Jetzt ist das Thema klar.",
			"Tag und Ort bekommen einen eigenen Absatz, die Bitte auch.",
			"„Seit“ gibt es wirklich, darum blieb es unbemerkt. Hier heißt es aber „Seid“.",
		],
	},
	finalLook: "3",
	again: "Die Einladung am Bildschirm noch einmal ansehen",
	headline: "Drei Klicks bis zur Einladung",
	hook: "Diese Einladung hat jemand in großer Eile getippt. Bring Ordnung auf den Bildschirm!",
	found:
		"Überschrift, Absätze, eigener Blick: Die Wörter waren fast alle da. Gefehlt hat die Ordnung.",
	pieces: [
		{
			kind: "text",
			title: "Neuer Gedanke, neuer Absatz",
			text: "Was zusammengehört, bleibt beieinander. Beginnt etwas Neues, drückst du die Eingabetaste.",
			chips: [
				[c("start", "Büchertausch", "Überschrift")],
				[c("middle", "Kommt am Donnerstag in die Aula!", "Tag und Ort")],
				[c("end", "Seid bitte leise.", "Bitte")],
			],
		},
		{
			kind: "text",
			title: "Verschoben ist schnell",
			text: "Ein Satz wandert mit einem Griff nach oben oder unten. Lies danach auch seine Nachbarn. Passt der Anschluss noch?",
			chips: [
				[c("subject", "Die Tische", "worum es geht"), c("plain", "stehen am Fenster.")],
				[c("subject", "Sie", "greift es auf"), c("plain", "tragen Nummern.")],
			],
		},
		{
			kind: "text",
			title: "Was die rote Linie nicht weiß",
			text: "Viele Rechtschreibhilfen prüfen vor allem, ob es ein Wort gibt. Ob es hier passt, merkst oft nur du.",
			chips: [
				[c("guess", "Aylin", "rot markiert, trotzdem richtig")],
				[c("fact", "Seit bitte leise.", "nicht markiert, trotzdem falsch")],
			],
		},
	],
	rounds: [
		place(
			"boxes",
			"Vier Absätze für die 6b",
			"Eine neue Einladung! Lege jeden Satz in seinen Absatz.",
			[
				["title", "Überschrift", "start"],
				["when", "Zeit und Ort", "time"],
				["bring", "Mitbringen", "accusative"],
				["end", "Schluss", "end"],
			],
			[
				["Spielenachmittag", "title", "Kurz, und es nennt das Thema."],
				["Los geht es am Freitag um 14 Uhr.", "when", "Such nach Tag und Uhrzeit."],
				["Wir treffen uns in Raum 12.", "when", "Ort und Zeit gehören zusammen."],
				["Pack dein liebstes Spiel ein.", "bring", "Das soll in die Tasche."],
				["Etwas zu trinken brauchst du auch.", "bring", "Auch das muss mit."],
				["Wir freuen uns auf dich!", "end", "So verabschiedet man sich."],
			],
			"Vier Absätze, und jede Angabe ist mit einem Blick zu finden.",
		),
		place(
			"line",
			"Klingt gleich, passt aber nicht",
			"Die Rechtschreibhilfe kennt alle sechs Wörter. Wähle die vier, die in den Text gehören.",
			[
				["since", "Das Plakat hängt ", "time"],
				["are", " gestern am Tor. Kinder, ", "verb"],
				["was", " ihr dabei? Letztes Jahr ", "verb"],
				["because", " es voll, ", "middle"],
			],
			[
				["seit", "since", "Hier geht es um eine Zeit."],
				["seid", "are", "Zu „ihr“ gehört eine Form von „sein“."],
				["war", "was", "Hier fehlt ein Verb in der Vergangenheit."],
				["denn", "because", "Gesucht ist ein Wort, das einen Grund einleitet."],
				["wahr", "", "„Wahr“ heißt „nicht gelogen“. Das passt nirgends."],
				["den", "", "„Den“ ist ein Artikel. Es fehlt aber ein Bindewort."],
			],
			"Keines dieser Wörter bekäme eine rote Linie. Deine Augen haben den Unterschied gemerkt.",
			{ tail: " es gab Kuchen." },
		),
		mark(
			"text",
			"Suchen und Ersetzen",
			"In Alis Geschichte heißt Ben jetzt Mila. Darum hat das Programm überall „er“ durch „sie“ ersetzt, auch mitten im Wort. Finde die vier kaputten Wörter.",
			[
				["Mila geht zum", "Hier kam kein „er“ vor."],
				["Hausmeistsie.", "Genau: Das war „Hausmeister“.", true],
				["Darf sie", "Hier passt das Ersetzen: „sie“ ist Mila."],
				["wiedsie", "Genau: Das war „wieder“.", true],
				["das Licht", "Kein „er“, kein Schaden."],
				["im Kellsie", "Genau: Das war „Keller“.", true],
				["anmachen?", "Dieses Wort ist unversehrt."],
				["Klar, sagt", "Auch hier ist nichts passiert."],
				["dsie Mann.", "Genau: Das war einmal „der“.", true],
			],
			"Das Werkzeug tut genau, was man ihm sagt. Mitdenken musst du selbst.",
		),
	],
	tips: [
		"Warum hat niemand vor dem „Seit“ in der Einladung gewarnt?",
		"Wo würdest du auf einem Blatt nach Tag und Ort suchen?",
		"„Dort“ zeigt auf etwas, das kurz vorher genannt wurde.",
	],
	slips: [
		"Sie erkennt Wörter. Was du sagen willst, weiß sie nicht.",
		"Denk an den Namen „Aylin“ mit der roten Linie.",
	],
	jobs: [
		"Überarbeite die Einladung mit Überschrift und zwei Absätzen.",
		"Lade zu einem eigenen Ereignis ein, verschiebe eine Angabe und begründe es.",
	],
	starts: ["Kommt am …", "Dort …", "Seid bitte …"],
	own: choice(
		"name",
		"Unter „Büchertauschtisch“ erscheint eine rote Linie. Was tust du?",
		"Ich schlage nach und lasse das Wort stehen, wenn es stimmt.",
		["Ich ändere so lange Buchstaben, bis die Linie verschwindet.", "Ich lösche den Satz und schreibe über etwas anderes."],
		"Lange Zusammensetzungen kennt das Programm oft nicht. Die Linie ist eine Frage an dich, kein Urteil.",
		"Hat die Hilfe jedes deutsche Wort schon einmal gesehen?",
	),
	bonus: [
		choice(
			"everywhere",
			"Jona verlegt ein Treffen und ersetzt im ganzen Text „Montag“ durch „Dienstag“. Im Text steht auch: „Der Flohmarkt am letzten Montag war gut besucht.“ Was ist das Problem?",
			"Auch der vergangene Flohmarkt rutscht nun auf einen falschen Tag.",
			[
				"Das Programm kennt keine Wochentage und markiert sie alle rot.",
				"Nach dem Ersetzen muss man „dienstag“ im Satz kleinschreiben, weil es kein Nomen ist.",
				"Der Text wird zu lang.",
			],
			"Nur das neue Treffen sollte wandern. Beim Ersetzen im ganzen Text ändert sich aber jede Stelle, auch der Rückblick. Darum prüft man jede einzeln.",
			"Welche Montage kommen im Text vor? Sollten sich alle ändern?",
		),
		order(
			"cocoa",
			"Beim Verschieben ist diese Einladung durcheinandergeraten. Achte auf die kleinen Wörter und ordne sie.",
			[
				"Lesenacht der 6b",
				"Am Freitag öffnen wir für euch die Bücherei.",
				"Dort lesen wir bis 22 Uhr.",
				"Danach gibt es heißen Kakao.",
				"Wer ihn nicht mag, bekommt Tee.",
			],
			"„Dort“ braucht die Bücherei, „danach“ braucht das Lesen, „ihn“ braucht den Kakao. So zeigt jedes kleine Wort auf den Satz davor.",
			"Worauf zeigen „dort“, „danach“ und „ihn“?",
		),
	],
};

export const SCHREIBEN: StudioLesson[] = [
	schreibplan,
	schreibziele,
	erzaehlung,
	ereignisbericht,
	vorgang,
	anliegen,
	ueberarbeiten,
	textverarbeitung,
];
