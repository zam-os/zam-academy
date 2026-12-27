// Schreibabteil: Schreiben.
import {
	beforeAfter,
	classCouncil,
	flyerWall,
	fuzzyNote,
	literalFold,
	lockedRoom,
	musicRoom,
	oneChild,
	pageForBen,
	pressTest,
	quietLibrary,
	tableTennis,
	yardCat,
} from "../scenes/schreibabteil";
import type { StudioLesson } from "../types";
import { c, choice, mark, mixer, order, place, spot, talk, tap, tune, write } from "./make";

/* ---------- Mit einem Schreibplan starten ---------- */
const schreibplan: StudioLesson = {
	id: "d6-schreibplan",
	picture: beforeAfter,
	explore: {
		kind: "choose",
		options: [
			{ text: "Einladung schreiben", say: "Vor dem Fest: Wer kommen soll, braucht Termin, Ort und Mitmachregeln." },
			{ text: "Bericht schreiben", say: "Nach dem Fest: Jetzt zählt, was wirklich passiert ist." },
		],
	},
	finalLook: "1",
	again: "Die Mindmap zum Lesefest noch einmal lesen",
	headline: "Ein Fest, zwei ganz verschiedene Texte",
	hook: "Lauter Zettel zu einem Lesefest! Welche brauchst du für welchen Text? Probiere beide aus.",
	found:
		"Dieselben Ideen, zwei Auswahlen. Dein Ziel entscheidet, welcher Zettel mitdarf und welcher im Kasten bleibt.",
	pieces: [
		{
			kind: "text",
			title: "Zuerst das Ziel",
			text: "Was soll dein Text schaffen, und wer liest ihn? Schreib das oben auf deinen Plan.",
			leads: true,
			chips: [
				[c("start", "Klasse 5 soll kommen.", "Ziel")],
				[c("fact", "Termin, Ort, Ablauf", "dafür nötig")],
			],
		},
		{
			kind: "text",
			title: "Streichen gehört dazu",
			text: "Die Farbe des Vorhangs ist eine nette Idee. Zum Kommen braucht sie niemand. Und das Ende der Geschichte? Pst!",
			chips: [
				[c("guess", "Vorhang: rot", "streichen"), c("guess", "Auflösung", "verrät zu viel")],
			],
		},
		{
			kind: "text",
			title: "Ordnen in Abschnitte",
			text: "Lege die übrigen Zettel in eine Reihe. Was gehört zusammen, wird ein Abschnitt. Fertig ist der Plan.",
			chips: [
				[c("start", "Anlass"), c("middle", "Termin und Ort"), c("end", "Ablauf")],
			],
		},
	],
	rounds: [
		place(
			"boxes",
			"Wohin mit den Zetteln?",
			"Sortiere die Ideen für das Lesefest.",
			[
				["invite", "Einladung", "start"],
				["report", "Bericht", "end"],
				["away", "weglassen", "plain"],
			],
			[
				["Wir treffen uns im Innenhof, bei Regen in der Aula.", "invite", "Das müssen die Gäste vorher wissen."],
				["Buchspende ist freiwillig.", "invite", "Das hilft beim Vorbereiten."],
				["Es kamen 40 Kinder.", "report", "Das weiß man erst nach dem Fest."],
				["Den Gästen gefiel die zweite Lesung am besten.", "report", "Eine Rückmeldung gibt es erst hinterher."],
				["Der Vorhang ist rot.", "away", "Wem hilft das beim Kommen oder beim Verstehen?"],
				["Am Ende war der Gärtner der Dieb.", "away", "Das verdirbt allen die Spannung."],
			],
			"Der Zeitpunkt hilft: Was weiß man vorher, was erst nachher?",
		),
		place(
			"steps",
			"Was kommt zuerst in die Einladung?",
			"Bringe die Abschnitte in eine Reihenfolge, der man leicht folgt.",
			[
				["why", "Anlass", "start"],
				["when", "Orientierung", "middle"],
				["how", "Ablauf", "middle"],
				["end", "Schluss", "end"],
			],
			[
				["Klasse 6 lädt zum Lesefest ein.", "why", "Zuerst muss klar sein, worum es geht."],
				["Freitag, große Pause, Innenhof", "when", "Wann und wo, das kommt gleich nach dem Anlass."],
				["Ihr hört zwei kurze Lesungen.", "how", "Das beschreibt, was beim Fest passiert."],
				["Wir freuen uns auf euch!", "end", "Mit diesem Satz verabschiedet man sich."],
			],
			"Mit diesem Plan schreibt sich die Einladung fast von selbst.",
		),
		mark(
			"notes",
			"Drei Zettel zu viel",
			"Du planst einen Aushang zum Fußballturnier. Welche drei Zettel lässt du weg?",
			[
				["Samstag, 10 Uhr", "Ohne Termin kommt niemand."],
				["Mein Bruder spielt auch Fußball.", "Genau: Das hilft keinem Team weiter.", true],
				["Sportplatz hinter der Schule", "Den Ort brauchen alle."],
				["Fußball wurde früher anders gespielt.", "Genau: Das wäre etwas für ein Referat.", true],
				["Sieben Kinder pro Team", "Das muss man vor dem Anmelden wissen."],
				["Im Finale stand es 3 zu 2.", "Genau: Das Turnier kommt erst noch.", true],
			],
			"Drei gestrichen, drei behalten. Kurz ist hier besser.",
		),
	],
	tips: [
		"Was müssen die Gäste wissen, damit sie zur richtigen Zeit am richtigen Ort sind?",
		"Wie redest du mit Kindern, die ein Jahr jünger sind?",
		"Stell dir vor, du bekommst die Einladung. Was willst du zuerst wissen?",
	],
	slips: [
		"Kennt man das Ende schon, braucht man zur Lesung nicht mehr zu kommen.",
		"Ohne Auswahl findet niemand den Termin.",
	],
	jobs: [
		"Plane die Einladung in drei Abschnitten.",
		"Vergleiche die Pläne für Einladung und Bericht.",
	],
	starts: ["Abschnitt 1: Anlass …", "Abschnitt 2: …", "Weglassen kann ich …"],
	own: choice(
		"goal",
		"Lea notiert: „Handy, Hülle blau, verloren am Dienstag, Turnhalle“. Welcher Text soll daraus werden?",
		"eine Suchmeldung",
		["eine Fantasiegeschichte", "eine Spielanleitung"],
		"Gegenstand, Merkmal, Zeit und Ort braucht man, um etwas wiederzufinden. Eine Anleitung hätte Schritte, eine Geschichte bräuchte Figuren.",
		"Wobei helfen Farbe, Tag und Ort?",
	),
	bonus: [
		tap(
			"later",
			"Welche zwei Angaben kannst du für einen Bericht erst nach dem Schulfest aufschreiben?",
			[
				"Datum des Festes",
				"Zahl der verkauften Waffeln",
				"Name der Schule",
				"Wer das Quiz gewonnen hat",
			],
			[1, 3],
			"Verkaufte Waffeln und Quizsieger stehen erst am Ende fest. Datum und Schule kennt man schon beim Planen.",
			"Was ist am Tag vor dem Fest noch offen?",
		),
		choice(
			"split",
			"Tims Plan hat drei Abschnitte: 1. Abgabe der Kuchen, 2. Preise, 3. Wo gebe ich meinen Kuchen ab?\nWas verbesserst du?",
			"1 und 3 zusammenlegen, denn beide handeln von der Abgabe",
			["2 streichen, denn Preise will niemand wissen", "3 ans Ende einer neuen Seite stellen"],
			"Abschnitt 1 und Abschnitt 3 behandeln dasselbe. Zusammen ergeben sie einen klaren Abschnitt. Die Preise sind wichtig, und eine neue Seite löst das Problem nicht.",
			"Welche beiden Abschnitte beantworten dieselbe Frage?",
		),
	],
};

/* ---------- Ein Erlebnis spannend erzählen ---------- */
const erzaehlen: StudioLesson = {
	id: "d6-erzaehlen",
	picture: musicRoom,
	explore: {
		kind: "words",
		slots: [
			"Unter der Schranktür",
			["war ein Licht", "flackerte ein dünner Lichtstreifen"],
			".",
			["Man hörte ein Geräusch", "Etwas schabte über das Holz"],
			".",
		],
		goal: "a1 b1",
		say: "Jetzt sieht und hört man den Schrank. Kein einziges Mal steht da „spannend“.",
		also: {
			"a0 b0": "Alles gesagt, nichts gespürt. So klingt eine Notiz.",
			"a1 b0": "Das Licht flackert! Aber was für ein Geräusch ist es?",
			"a0 b1": "Das Schaben hört man. Das Licht bleibt noch blass.",
		},
	},
	finalLook: "z",
	again: "Den Erzählkern aus dem Musikraum noch einmal lesen",
	headline: "Es schabte im Schrank",
	hook: "Lea räumt den alten Musikraum auf. Tausche zwei Stellen aus, bis es unheimlich wird.",
	found:
		"Passiert ist beide Male dasselbe. Genaue Verben, Licht und Geräusch lassen es uns miterleben.",
	pieces: [
		{
			kind: "text",
			title: "Zeigen statt behaupten",
			text: "„Es war gruselig“ muss man dir glauben. „Etwas schabte über das Holz“ hört man selbst.",
			leads: true,
			chips: [
				[c("guess", "Es war sehr unheimlich.", "behauptet")],
				[c("fact", "Unter der Tür zuckte ein Lichtstreifen.", "gezeigt")],
			],
		},
		{
			kind: "text",
			title: "Im wichtigsten Moment langsam werden",
			text: "Kurz vor der Auflösung machst du kleine Schritte: Atem, Hand, Griff. So wächst die Spannung.",
			leads: true,
			chips: [
				[c("start", "Lea hielt den Atem an.")],
				[c("middle", "Sie legte die Hand an den kühlen Griff.")],
				[c("end", "Dann zog sie.")],
			],
		},
		{
			kind: "text",
			title: "Die Auflösung passt zu den Spuren",
			text: "Licht und Schaben brauchen am Ende einen Grund. Hier war es ein kleiner Spielzeugzug, der gegen die Wand stieß.",
			look: "z",
		},
	],
	rounds: [
		place(
			"rows",
			"Welches Verb trifft es?",
			"Lege zu jedem lahmen Satz die lebendige Fassung.",
			[
				["door", "Die Tür ging auf.", "start"],
				["steps", "Jemand ging im Flur.", "middle"],
				["light", "Das Licht war an und aus.", "place"],
				["lea", "Lea sagte leise etwas.", "end"],
			],
			[
				["Quietschend schwang die Tür zurück.", "door", "Achte auf das Ding, das sich bewegt."],
				["Schritte schlurften über den Flur.", "steps", "Hier geht es ums Gehen."],
				["Die Lampe flackerte.", "light", "Welches Wort meint an und aus?"],
				["„Ist da wer?“, flüsterte Lea.", "lea", "Leise sagen, das geht auch in einem Wort."],
			],
			"Schwingen, schlurfen, flackern, flüstern: vier Verben, vier Bilder im Kopf.",
		),
		place(
			"steps",
			"Die Szene in Zeitlupe",
			"Ordne den spannendsten Moment.",
			[
				["one", "Lea hört", "start"],
				["two", "Lea denkt", "middle"],
				["three", "Lea handelt", "middle"],
				["four", "Auflösung", "end"],
			],
			[
				["Hinter der Schranktür schabte es.", "one", "Ohne ein Geräusch gibt es nichts zu befürchten."],
				["War dort jemand eingeschlossen?", "two", "Die Frage kommt, nachdem sie etwas gehört hat."],
				["Zögernd zog sie am kühlen Griff.", "three", "Erst nachdenken, dann die Tür öffnen."],
				["Ein kleiner Zug surrte gegen die Rückwand.", "four", "Das sieht man erst, wenn die Tür offen ist."],
			],
			"Hören, denken, handeln, aufatmen.",
		),
		mark(
			"text",
			"Leere Spannungswörter",
			"Drei Stellen behaupten nur, dass es spannend ist. Finde sie.",
			[
				["Lea stapelte die Hefte.", "Das ist eine Handlung. Sie darf bleiben."],
				["Es war mega spannend.", "Genau: Man merkt davon beim Lesen nichts.", true],
				["Der Boden knarrte unter ihren Füßen.", "Das hört man. Es darf bleiben."],
				["Alles war irgendwie gruselig.", "Genau: „Irgendwie“ zeigt, dass ein Bild fehlt.", true],
				["Ein kühler Luftzug strich über ihre Hand.", "Das spürt man auf der Haut."],
				["Dann passierte etwas total Unglaubliches.", "Genau: Was denn? Zeig es!", true],
			],
			"Diese drei Sätze ersetzt du durch etwas, das man hört, sieht oder fühlt.",
		),
	],
	tips: [
		"Welche Fassung könntest du nachspielen, mit Lampe und Geräuschen?",
		"Lies von jeder Fassung nur den Anfang.",
		"Bleib bei Lea. Was tut sie direkt vor dem Öffnen?",
	],
	slips: [
		"Hier wird Spannung nur behauptet. Zu sehen und zu hören ist nichts.",
		"Anfang und Ende hat jede Geschichte. Stimmung macht das noch nicht.",
	],
	jobs: [
		"Schreibe Leas nüchternen Anfang um.",
		"Erzähle die ganze Szene bis zur Auflösung.",
	],
	starts: ["Lea schob …", "Unter der Schranktür …", "War dort …?"],
	own: choice(
		"sense",
		"Welcher Satz spricht den Tastsinn an?",
		"Der Griff lag eiskalt in ihrer Hand.",
		["Der Griff glänzte im Licht ihrer Taschenlampe.", "Der Griff klapperte leise."],
		"Kälte spürt man mit der Haut. Glänzen sieht man, klappern hört man.",
		"Schließ die Augen und halte dir die Ohren zu. Was merkst du noch?",
	),
	bonus: [
		choice(
			"clue",
			"Eine Geschichte beginnt so: „Aus dem Keller roch es nach Rauch. Leises Zischen drang nach oben.“\nWelche Auflösung passt zu beiden Spuren?",
			"Opa probierte unten seine alte Dampfmaschine aus.",
			["Eine Katze schlief auf der Kellertreppe.", "Im Keller lief seit dem Morgen ein Radio mit Orgelmusik."],
			"Eine Dampfmaschine qualmt und zischt. Die Katze macht keinen Rauch, und ein Radio riecht nicht.",
			"Prüfe jede Auflösung zweimal: einmal mit der Nase, einmal mit den Ohren.",
		),
		order(
			"slow",
			"Der Fund am Strand soll immer spannender werden. Ordne die Sätze.",
			[
				"Mein Fuß stieß an etwas Hartes.",
				"Ich ging in die Knie und schob den Sand beiseite.",
				"Ein rostiger Deckel kam zum Vorschein.",
				"Mit beiden Händen klappte ich ihn auf.",
			],
			"Erst stößt der Fuß an, dann wird gegraben. Danach sieht man den Deckel, und „ihn“ im letzten Satz meint genau diesen Deckel.",
			"Worauf bezieht sich das Wort „ihn“?",
		),
	],
};

/* ---------- Eine Geschichte weiterschreiben ---------- */
const weiterschreiben: StudioLesson = {
	id: "d6-weiterschreiben",
	picture: lockedRoom,
	explore: {
		kind: "choose",
		options: [
			{ text: "Ich sah den Schlüssel hinter der Tür.", say: "Durch eine geschlossene Tür? Das kann nur ein Röntgenblick." },
			{ text: "Vielleicht lag dort ein Schlüssel.", say: "Gut geraten! „Vielleicht“ zeigt, dass das Ich nur vermutet." },
			{ text: "Da ging die Tür auf.", say: "Schlüssel und roter Faden gehören zusammen. Das Rätsel löst sich." },
		],
	},
	finalLook: "3",
	again: "Den Anfang der Geschichte noch einmal lesen",
	headline: "Was klirrt hinter der blauen Tür?",
	hook: "Hinter der Tür klirrt etwas. Wie könnte die Geschichte weitergehen? Probiere drei Sätze.",
	found:
		"Die Tür ist zu, also darf das Ich nur hören und vermuten. Erst wenn sie aufgeht, weiß es mehr.",
	pieces: [
		{
			kind: "text",
			title: "Sammle, was schon feststeht",
			text: "Der Anfang legt vieles fest: Wer erzählt? In welcher Zeitform? Welche Spuren liegen herum?",
			chips: [
				[c("subject", "ich", "wer?"), c("time", "blieb, klirrte", "Präteritum")],
				[c("place", "roter Faden, Klirren, Stimme", "Spuren")],
			],
		},
		{
			kind: "text",
			title: "Vermuten ist erlaubt",
			text: "Mit „vielleicht“, „wohl“ oder einer Frage bleibt dein Ich ehrlich. Später darf sich die Vermutung als falsch herausstellen.",
			look: "2",
		},
		{
			kind: "text",
			title: "Keine Spur vergessen",
			text: "Wer liest, wartet auf eine Erklärung für Faden und Klirren. Ein Schlüsselbund am roten Band erklärt beides auf einmal.",
			look: "3",
		},
	],
	rounds: [
		mark(
			"notes",
			"Drei Sätze passen nicht",
			"Das Ich steht noch vor der geschlossenen Tür. Welche drei Sätze stören?",
			[
				["Ich legte mein Ohr an das Holz.", "Das kann das Ich tun."],
				["Die Kinder drinnen dachten an ihre Kostüme.", "Genau: Fremde Gedanken kann das Ich nicht kennen.", true],
				["Ich stehe da und warte.", "Genau: Plötzlich Präsens. Der Anfang steht im Präteritum.", true],
				["„Wer ist da?“, fragte ich.", "Eine Frage passt gut."],
				["Auf dem Mond war es ganz still.", "Genau: Der Ort springt ohne Grund.", true],
				["Der Faden bewegte sich ein Stück.", "Den Faden sieht das Ich vor der Tür."],
			],
			"Gleiche Figur, gleiche Zeitform, gleicher Ort: Jetzt passt alles zusammen.",
		),
		place(
			"boxes",
			"Weiß es das Ich schon?",
			"Die Tür ist noch zu. Was weiß das Ich, was kann es nur vermuten?",
			[
				["know", "weiß es", "fact"],
				["guess", "vermutet es", "guess"],
			],
			[
				["Unter der Schwelle liegt ein roter Faden.", "know", "Den sieht das Ich mit eigenen Augen."],
				["Jemand rief: „Bitte nicht aufmachen!“", "know", "Das hat das Ich gehört."],
				["Die Tür ist verschlossen.", "know", "Das steht im ersten Satz."],
				["Dort drinnen wird geprobt.", "guess", "Das erfährt man erst, wenn die Tür aufgeht."],
				["Das Klirren kommt von einem Schlüssel.", "guess", "Es könnte auch ein Löffel sein."],
			],
			"Hier endet das Wissen, und dort beginnt das „Vielleicht“.",
		),
		mixer(
			"So geht es weiter",
			"Setze die Geschichte fort, ohne die Perspektive zu verlieren.",
			["0", "0", "2", "3"],
			[
				[
					"",
					[
						["Ich klopfe dreimal.", "Der Anfang steht im Präteritum."],
						["Ich klopfte dreimal.", "Gleiche Zeitform wie am Anfang.", true],
					],
				],
				[
					"",
					[
						["War dort jemand eingesperrt?", "Eine Frage zeigt die Vermutung.", true],
						["Drinnen freuten sich alle auf die Aufführung.", "Woher sollte das Ich das wissen?"],
					],
				],
				[
					"",
					[
						["Da sprang die Tür auf, und ein Schlüsselbund am roten Band fiel zu Boden.", "Klirren und Faden sind erklärt.", true],
						["Da fuhr ich nach Hause und aß eine Suppe.", "Und das Klirren? Alle Spuren bleiben offen."],
					],
				],
			],
			"Eine Fortsetzung wie aus einem Guss.",
		),
	],
	tips: [
		"Was kann man durch eine geschlossene Tür wahrnehmen?",
		"Wofür ist ein Probenraum da? Bleib an diesem Ort.",
		"Zwei Spuren gibt es: ein Geräusch und einen Faden. Welche Fassung nutzt beide?",
	],
	slips: [
		"Hören ja, sehen nein: Die Tür ist zu.",
		"In fremde Köpfe kann das Ich nicht schauen.",
	],
	jobs: [
		"Schreibe drei Sätze weiter, einen davon mit „vielleicht“.",
		"Löse das Rätsel. Erzähle den Moment dann von drinnen.",
	],
	starts: ["Vielleicht war …", "Ich fragte …", "Da hörte ich …"],
	own: write(
		"tense",
		"Der Anfang lautet: „Ich lief zum See.“ Setze das Verb in derselben Zeitform ein: „Dort … (sehen) ich ein Boot.“",
		["sah", "Dort sah ich ein Boot.", "Dort sah ich ein Boot"],
		"„Lief“ ist Präteritum. Von „sehen“ heißt das Präteritum „sah“.",
		"„Ich laufe“ wird zu „ich lief“. Und „ich sehe“?",
	),
	bonus: [
		choice(
			"trace",
			"Anfang: „Auf dem Küchentisch lag ein Zettel. Es waren nur drei Zahlen darauf: 4, 7, 1.“\nWelche Fortsetzung macht etwas aus der Spur?",
			"Vier, sieben, eins. So viele Stellen hatte auch das Schloss an Omas Truhe.",
			["Der Tisch war aus Holz und hatte vier Beine, wie fast alle Tische.", "Am nächsten Tag regnete es, und ich zog auf dem Schulweg meine gelben Stiefel an."],
			"Drei Zahlen und ein Schloss mit drei Stellen passen zusammen. Tischbeine und Regenstiefel lassen den Zettel einfach liegen.",
			"In welcher Fortsetzung kommen die Zahlen noch einmal vor?",
		),
		tap(
			"inside",
			"Jetzt erzählt ein Kind im Probenraum. Welche zwei Sätze kann nur dieses Kind sagen?",
			[
				"Ich hatte Angst, dass jemand unsere Kostüme sieht.",
				"Unter der Tür ragte draußen der Faden hervor.",
				"Mir war der Schlüsselbund aus der Hand gerutscht.",
				"Jemand klopfte an die Tür.",
			],
			[0, 2],
			"Die eigene Angst und der Schlüsselbund in der Hand gehören zu dem Kind drinnen. Den Faden vor der Tür sieht man nur von draußen, das Klopfen hören beide.",
			"Was fühlt und tut nur jemand, der drinnen ist?",
		),
	],
};

/* ---------- Ein Tier genau beschreiben ---------- */
const tierbeschreibung: StudioLesson = {
	id: "d6-tierbeschreibung",
	picture: yardCat,
	explore: {
		kind: "finds",
		spots: [
			{ id: "paw", x: 342, y: 334, r: 34, w: 74, label: "Vorderpfoten der Katze", ask: "Pfoten:", answer: "vorne weiß" },
			{ id: "ear", x: 392, y: 112, r: 42, label: "Ohr der Katze mit einer Lücke", ask: "Linkes Ohr:", answer: "Ein kleines Dreieck fehlt am Rand." },
			{ id: "tail", x: 614, y: 254, r: 66, label: "Schwanz der Katze", ask: "Schwanz:", answer: "dunkel" },
			{ id: "mood", x: 460, y: 200, r: 44, label: "Geduckter Rücken der Katze", ask: "Will sie angreifen?", answer: "Das sieht man nicht. Man sieht nur: Sie duckt sich." },
		],
	},
	finalLook: "paw ear tail",
	again: "Die Beobachtung im Hof noch einmal lesen",
	headline: "Graue Katze mit Kerbe im Ohr",
	hook: "Diese Katze sitzt im Hof. Woran würdest du sie wiedererkennen? Tippe die Stellen an.",
	found:
		"Pfoten, Ohr und Schwanz kann jeder nachprüfen. Was die Katze vorhat, bleibt eine Vermutung.",
	pieces: [
		{
			kind: "text",
			title: "Sehen oder deuten?",
			text: "„Sie duckt sich“ kann man fotografieren. „Sie plant einen Angriff“ kann man nicht. In die Beschreibung gehört das Foto.",
			chips: [
				[c("fact", "Sie duckt sich hinter den Eimer.", "gesehen")],
				[c("guess", "Sie will angreifen.", "gedeutet")],
			],
		},
		{
			kind: "text",
			title: "Vom Ganzen zum Kleinen",
			text: "Beginne mit Größe und Fellfarbe. Dann gehst du vom Kopf bis zum Schwanz. Die Besonderheit hebst du hervor.",
			leads: true,
			chips: [
				[c("start", "mittelgroß, grau", "Überblick")],
				[c("middle", "Kopf, Ohr, Pfoten", "Reihe")],
				[c("end", "Kerbe im Ohr", "besonders")],
			],
		},
		{
			kind: "text",
			title: "Achtung, links!",
			text: "Schaut die Katze dich an, ist ihr linkes Ohr für dich rechts. Schreib deshalb: „das linke Ohr der Katze“.",
			look: "ear",
		},
	],
	rounds: [
		place(
			"boxes",
			"Gesehen oder vermutet?",
			"Was würde eine Kamera festhalten?",
			[
				["photo", "zu sehen", "fact"],
				["idea", "nur vermutet", "guess"],
				["taste", "Meinung", "time"],
			],
			[
				["dunkler Schwanz", "photo", "Die Farbe sieht man sofort."],
				["weiße Vorderpfoten", "photo", "Auch das zeigt jedes Foto."],
				["Sie hat bestimmt Hunger.", "idea", "Hunger sieht man einer Katze nicht sicher an."],
				["Sie gehört wohl niemandem.", "idea", "Ob sie ein Zuhause hat, sieht man nicht."],
				["Sie ist wunderschön.", "taste", "Das findet nicht jeder."],
			],
			"Für eine Beschreibung nimmst du nur, was auch ein Foto zeigt.",
		),
		spot(
			"Welche Stelle ist gemeint?",
			"Lies die Beschreibung und tippe die Stelle an.",
			"0",
			[
				["left", 392, 112, "Ohr rechts im Bild", 40],
				["right", 274, 122, "Ohr links im Bild", 40],
				["paws", 342, 334, "Vorderpfoten", 34, 74],
				["tail", 614, 254, "Schwanz", 60],
			],
			[
				["Am linken Ohr der Katze fehlt ein Stück.", "left", "Die Katze schaut dich an. Ihr Links ist dein Rechts."],
				["Hier ist das Fell weiß.", "paws", "Such die helle Stelle unten."],
				["Dieses Körperteil ist viel dunkler als das übrige Fell.", "tail", "Such die dunkelste Stelle."],
				["Das rechte Ohr der Katze ist unverletzt.", "right", "Denk dich in die Katze hinein: Wo ist ihr Rechts?"],
			],
			"Auch links und rechts sitzen jetzt richtig.",
		),
		mixer(
			"Suchtext für den Hausmeister",
			"Mach aus dem schwammigen Entwurf eine genaue Beschreibung.",
			["0", "0", "paw tail", "paw ear tail"],
			[
				[
					"Die Katze ist",
					[
						["irgendwie grau.", "„Irgendwie“ hilft niemandem beim Suchen."],
						["mittelgroß und grau.", "Größe und Farbe, kurz und klar.", true],
					],
				],
				[
					"Ihre Vorderpfoten sind weiß,",
					[
						["ihr Schwanz ist dunkel.", "Noch ein Merkmal, das man sieht.", true],
						["ihr Schwanz ist süß.", "Süß ist eine Meinung, kein Merkmal."],
					],
				],
				[
					"Besonders:",
					[
						["Sie schaut gefährlich.", "Der Blick ändert sich ständig."],
						["Am linken Ohr fehlt ein kleines Dreieck.", "Das hat kaum eine andere Katze.", true],
					],
				],
			],
			"Mit diesem Text findet man genau diese Katze.",
		),
	],
	tips: [
		"Stell dir ein Foto vor. Was wäre darauf zu sehen?",
		"Welche Angabe trifft auf wenige Katzen zu?",
		"Woher will der Entwurf wissen, was die Katze vorhat?",
	],
	slips: [
		"„Plant“ und „bestimmt“ verraten: Hier wird geraten.",
		"Was die Katze will, sieht man nicht.",
	],
	jobs: [
		"Beschreibe die Katze in drei sachlichen Sätzen.",
		"Schreibe eine Fundmeldung und kläre: linkes oder rechtes Ohr?",
	],
	starts: ["Die mittelgroße Katze hat …", "Ihr Schwanz …", "Am linken Ohr …"],
	own: choice(
		"special",
		"Zehn braune Dackel sind im Park. Welche Angabe hilft dir, Waldi zu finden?",
		"Er hat einen weißen Fleck über dem rechten Auge.",
		["Er hat kurze Beine und lange Ohren.", "Er ist der liebste Hund der Welt."],
		"Kurze Beine haben alle Dackel, und „der liebste“ ist eine Meinung. Der weiße Fleck unterscheidet Waldi von den anderen.",
		"Was haben die anderen neun nicht?",
	),
	bonus: [
		tap(
			"precise",
			"„Das Pferd ist groß. Es ist braun. Es hat eine Blesse, das ist ein weißer Streifen auf der Stirn. Es guckt klug. Sein linkes Hinterbein ist unten weiß.“\nWelche zwei Angaben helfen beim Wiedererkennen am meisten?",
			[
				"Es ist braun.",
				"weißer Streifen auf der Stirn",
				"Es guckt klug.",
				"linkes Hinterbein unten weiß",
			],
			[1, 3],
			"Braune Pferde gibt es viele, und „klug“ ist eine Deutung. Der Streifen und das weiße Bein sind besondere Merkmale.",
			"Stell dir eine Weide mit fünf braunen Pferden vor.",
		),
		choice(
			"clear",
			"Mia notiert „Fleck am rechten Ohr“, Jo notiert „Fleck am linken Ohr“. Beide haben dieselbe Katze von vorn gesehen.\nWas ist wahrscheinlich passiert?",
			"Ein Kind meint die Seite der Katze, das andere seine eigene.",
			["Die Katze hat sich zwischendurch gedreht, und der Fleck ist gewandert.", "Ein Kind hat sich den Fleck nur ausgedacht."],
			"Von vorn sind die Seiten vertauscht. Mit „rechts von mir aus“ oder „das rechte Ohr der Katze“ wäre es klar gewesen.",
			"Stell dich vor jemanden und zeig auf sein rechtes Ohr. Wo ist das für dich?",
		),
	],
};

/* ---------- Einen persönlichen Brief schreiben ---------- */
const brief: StudioLesson = {
	id: "d6-brief",
	picture: quietLibrary,
	explore: {
		kind: "choose",
		options: [
			{ text: "„Unser Plan ist super!“", say: "Schön. Aber was ist mit dem Lärm? Die Leiterin ist genauso besorgt wie vorher." },
			{ text: "„Wir lesen in zwei Gruppen nacheinander.“", say: "Die eine Gruppe liest, die andere wartet leise nebenan. Das beantwortet ihre Sorge." },
		],
	},
	finalLook: "2",
	again: "Die Nachricht der Büchereileitung noch einmal lesen",
	headline: "Zwei Gruppen retten die Pausenlesung",
	hook: "Die Büchereileitung fürchtet Lärm. Welche Antwort hilft ihr weiter? Probiere beide.",
	found:
		"Die erste Antwort lobt nur den eigenen Plan. Die zweite nimmt die Sorge ernst und macht einen Vorschlag.",
	pieces: [
		{
			kind: "text",
			title: "Erst zuhören, dann antworten",
			text: "Greif auf, was in der Nachricht steht. Danach kommt dein Vorschlag mit Grund. So fühlt sich niemand übergangen.",
			leads: true,
			chips: [
				[c("start", "Sie befürchten zu viel Lärm.", "aufgreifen")],
				[c("end", "Deshalb teilen wir die Gruppe.", "Vorschlag")],
			],
		},
		{
			kind: "text",
			title: "Wem schreibst du?",
			text: "Bei Jo reicht „Hallo Jo“. Der Büchereileitung schreibst du mit „Sie“, mit Betreff und mit einer höflichen Anrede.",
			chips: [
				[c("place", "Hallo Jo, wir lesen in zwei Gruppen.", "an Jo")],
				[c("time", "Sehr geehrte Frau Kaya, vielen Dank für …", "an die Leitung")],
			],
		},
		{
			kind: "text",
			title: "Zwei kleine Zeichen",
			text: "Nach der Anrede steht ein Komma, dann geht es klein weiter. Nach dem Gruß steht gar kein Zeichen.",
			chips: [
				[c("start", "Liebe Mina,"), c("middle", "vielen Dank …")],
				[c("end", "Viele Grüße"), c("end", "Klasse 6a")],
			],
		},
	],
	rounds: [
		place(
			"steps",
			"Die Antwort-Mail",
			"Bringe die Teile an die richtige Stelle.",
			[
				["subject", "Betreff", "start"],
				["hello", "Anrede", "start"],
				["worry", "Sorge aufgreifen", "middle"],
				["plan", "Vorschlag", "middle"],
				["bye", "Gruß", "end"],
			],
			[
				["Ablauf der Pausenlesung", "subject", "Das steht in der Betreffzeile, damit man das Thema gleich sieht."],
				["Sehr geehrte Frau Kaya,", "hello", "Damit sprichst du die Empfängerin an."],
				["vielen Dank für Ihre Nachricht. Andere Kinder sollen nicht gestört werden.", "worry", "Der Satz antwortet auf das, was sie geschrieben hat."],
				["Deshalb lesen wir in zwei kleinen Gruppen.", "plan", "„Deshalb“ braucht vorher einen Grund."],
				["Viele Grüße Klasse 6a", "bye", "Damit endet die Mail."],
			],
			"Betreff, Anrede, Sorge, Vorschlag, Gruß: So sieht eine gute Antwort aus.",
		),
		talk(
			"Frau Kaya ruft an",
			"Du bist Mira. Überzeuge Frau Kaya, ohne ihre Sorge wegzuwischen.",
			"aydin",
			"mira",
			[
				[
					"Hier ist die Bücherei. Fünfundzwanzig Kinder auf einmal? Das wird zu laut!",
					[
						["Ach, das ist doch kein Problem.", "Damit übergehst du ihre Sorge."],
						["Das verstehe ich. Wir könnten zwei Gruppen bilden.", "Du nimmst die Sorge auf und schlägst etwas vor.", true],
					],
				],
				[
					"Und was macht die zweite Gruppe in der Zeit?",
					[
						["Sie wartet leise im Nebenraum und tauscht dann.", "Eine klare Antwort auf ihre Frage.", true],
						["Das sehen wir dann schon.", "Damit bleibt die Frage offen."],
					],
				],
				[
					"Gut. Schreiben Sie mir das bitte noch kurz auf?",
					[
						["Hey, klar, mach ich, bis denne!", "Zu Jo passt das. Zu Frau Kaya nicht."],
						["Gern. Sie bekommen heute noch eine E-Mail von uns.", "Höflich und genau.", true],
					],
				],
			],
			"Prima, dann freue ich mich auf die Lesung!",
			"Du hast zugehört, geantwortet und den Ton getroffen.",
		),
		mark(
			"notes",
			"Zeichen-Polizei",
			"In drei Zeilen stimmt ein Zeichen oder ein großer Buchstabe nicht. Finde sie.",
			[
				["Liebe Mina,", "Richtig: Komma nach der Anrede."],
				["Vielen Dank für deinen Brief.", "Genau: Nach dem Komma der Anrede geht es klein weiter.", true],
				["Wir kommen am Freitag.", "Der Satz ist in Ordnung."],
				["Kommst du am Samstag mit.", "Genau: Das ist eine Frage. Es fehlt das Fragezeichen.", true],
				["Viele Grüße,", "Genau: Nach dem Gruß steht kein Komma.", true],
				["Lea", "Der Name steht richtig in einer eigenen Zeile."],
			],
			"Drei Kleinigkeiten, und der Brief ist sauber.",
		),
	],
	tips: [
		"Sie hat Angst vor Lärm. Welche Antwort macht es leiser?",
		"Welche Anrede klingt höflich, auch ohne Namen?",
		"Sieh dir die Zeichen hinter dem Gruß an.",
	],
	slips: [
		"„Unwichtig“ kränkt. So sagt niemand gern Ja.",
		"Der Termin war gar nicht die Frage.",
	],
	jobs: [
		"Beantworte die Nachricht mit Betreff, Anrede und Vorschlag.",
		"Schreibe denselben Plan an Jo und an die Leitung.",
	],
	starts: ["Betreff: …", "vielen Dank für …", "Damit …, schlagen wir vor, …"],
	own: choice(
		"subject",
		"Du schreibst deiner Klassenlehrerin, dass du am Montag beim Zahnarzt bist. Welcher Betreff passt?",
		"Zahnarzttermin am Montag, Klasse 6b",
		["Hallo, ich bin es!", "Wichtig!!!"],
		"Der Betreff nennt Thema und Tag. „Hallo“ und „Wichtig“ verraten nicht, worum es geht.",
		"Was muss die Lehrerin schon vor dem Öffnen wissen?",
	),
	bonus: [
		choice(
			"counter",
			"Der Trainer schreibt: „Ein Turnier geht nur, wenn die Halle danach sauber ist.“\nWelche Antwort greift das auf?",
			"Vier von uns bleiben eine halbe Stunde länger und fegen.",
			["Wir freuen uns schon sehr auf das Turnier und haben viel geübt!", "Die Halle ist doch sowieso nie richtig sauber."],
			"Die Bedingung ist eine saubere Halle, und das Fegen erfüllt sie. Vorfreude übergeht die Bedingung, und „nie richtig sauber“ ist ein Vorwurf.",
			"Welche Bedingung nennt der Trainer? Welche Antwort erfüllt sie?",
		),
		write(
			"formal",
			"Du schreibst an die Bürgermeisterin. Ändere den Satz in die höfliche Form: „Kannst du uns helfen?“",
			["Können Sie uns helfen?", "Könnten Sie uns helfen?", "Können Sie uns bitte helfen?", "Könnten Sie uns bitte helfen?"],
			"Aus „du“ wird „Sie“, groß geschrieben. Das Verb ändert sich mit: „Können Sie“ oder noch höflicher „Könnten Sie“.",
			"Welches Fürwort benutzt du für fremde Erwachsene? Schreib es groß.",
		),
	],
};

/* ---------- Einen Entwurf gezielt überarbeiten ---------- */
const ueberarbeiten: StudioLesson = {
	id: "d6-ueberarbeiten",
	picture: fuzzyNote,
	explore: {
		kind: "beats",
		calls: ["Thema nennen", "Reihenfolge klären", "Wörter prüfen"],
		captions: [
			"Elif liest den Zettel und versteht: nichts. Was ist „das“, was ist „es“?",
			"Mit der Überschrift weiß Elif, worum es geht. Nur der Ablauf fehlt noch.",
			"Erst zurückgeben, dann neue holen: Jetzt hat sie den Ablauf im Kopf.",
			"Zum Schluss noch „ausleihen“ und das große A der Aula. Fertig!",
		],
	},
	finalLook: "3",
	again: "Notizen, Entwurf und Feedback noch einmal lesen",
	headline: "Was, bitte, machen wir am Freitag?",
	hook: "Elif soll zur Spieleaktion kommen. Hilf dem Zettel in drei Schritten, bis Elif ihn versteht.",
	found:
		"Wichtig war die Reihenfolge: erst der Sinn, dann der Ablauf, ganz zuletzt die Schreibung.",
	pieces: [
		{
			kind: "text",
			title: "Drei Ebenen",
			text: "Schau zuerst auf den ganzen Text, dann auf die Sätze, dann auf einzelne Wörter. Sonst verbesserst du Sätze, die du später streichst.",
			chips: [
				[c("start", "Fehlt etwas?", "Text"), c("middle", "Stimmt der Satz?", "Satz"), c("end", "Passt das Wort?", "Wort")],
			],
		},
		{
			kind: "text",
			title: "Weg mit „machen“ und „es“",
			text: "Solche Wörter passen immer und sagen wenig. Frag dich: Was genau tun wir? Womit?",
			leads: true,
			chips: [
				[c("guess", "Dann machen wir es.", "ungenau")],
				[c("fact", "Danach leihen wir neue Spiele aus.", "genau")],
			],
		},
		{
			kind: "text",
			title: "Rückmeldung nutzen",
			text: "„Was passiert zuerst?“ ist keine Kritik an dir. Die Frage zeigt dir genau die Stelle, an der etwas fehlt.",
			leads: true,
			chips: [
				[c("start", "Was passiert zuerst?", "Frage")],
				[c("end", "Zuerst geben wir die Spiele zurück.", "Ergänzung")],
			],
		},
	],
	rounds: [
		place(
			"boxes",
			"Welche Ebene ist das?",
			"Wo setzt die Verbesserung an?",
			[
				["text", "ganzer Text", "start"],
				["sentence", "Satz", "middle"],
				["word", "Wort", "end"],
			],
			[
				["Eine Überschrift ergänzen", "text", "Sie gilt für alles, was darunter steht."],
				["Den Ablauf in die richtige Folge bringen", "text", "Dafür musst du mehrere Sätze umstellen."],
				["Einen halben Satz vollständig machen", "sentence", "Hier fehlt etwas in einem Satz."],
				["Zwei Sätze mit „weil“ verbinden", "sentence", "Das ändert den Bau der Sätze."],
				["„machen“ durch „ausleihen“ ersetzen", "word", "Nur ein Wort wird getauscht."],
				["„aula“ großschreiben", "word", "Das betrifft ein Wort und seinen Anfang."],
			],
			"Vom Großen zum Kleinen: So geht keine Verbesserung verloren.",
		),
		mark(
			"text",
			"Unklare Wörter",
			"Drei Stellen lassen Elif ratlos zurück. Tippe sie an.",
			[
				["Freitag", "Der Tag ist klar."],
				["machen wir das.", "Genau: Was ist „das“?", true],
				["Dann machen wir es dann", "Genau: Zweimal „dann“ und kein Tun.", true],
				["in der aula,", "Der Ort ist klar. Nur das große A fehlt."],
				["weil die Spiele zurückkommen,", "Das ist verständlich: Spiele kommen zurück."],
				["dann sucht man neu.", "Genau: Was sucht man, und wozu?", true],
			],
			"Drei Fragen gefunden. Jede zeigt dir, was du ergänzen musst.",
		),
		mixer(
			"Der neue Zettel",
			"Schreibe den Zettel so um, dass Elif alles versteht.",
			["0", "1", "2", "3"],
			[
				[
					"Überschrift:",
					[
						["Spieleaktion am Freitag", "Thema und Tag auf einen Blick.", true],
						["Wichtig, bitte alle lesen", "Worum geht es denn?"],
					],
				],
				[
					"In der großen Pause",
					[
						["machen wir es dann in der aula.", "„Es“ ist immer noch ein Rätsel."],
						["geben wir zuerst die Spiele zurück.", "Ein Tun und ein Zeitwort: klar.", true],
					],
				],
				[
					"Anschließend",
					[
						["können wir in der Aula neue Spiele ausleihen.", "Vollständiger Satz, genaues Verb.", true],
						["dann neu suchen und so.", "Das ist nur ein halber Satz."],
					],
				],
			],
			"Elif kommt am Freitag, und zwar mit dem Spiel in der Hand.",
		),
	],
	tips: [
		"Lies den Satz jemandem vor. Welche Frage kommt sofort?",
		"Welche Änderung betrifft mehr als einen Satz?",
		"Welche Fassung ist ein vollständiger Satz mit Verb?",
	],
	slips: [
		"Mit schöner Tinte weiß man immer noch nicht, was gemacht wird.",
		"Jedes Wort ist richtig geschrieben, und trotzdem versteht man nichts.",
	],
	jobs: [
		"Schreibe den Zettel neu und erkläre zwei Änderungen.",
		"Gib eine freundliche Rückmeldung und mache einen Plan in drei Schritten.",
	],
	starts: ["Spieleaktion am …", "In der großen Pause …", "Anschließend …"],
	own: choice(
		"first",
		"In Toms Bericht fehlt der Ort, und „Farrad“ ist falsch geschrieben. Was verbessert Tom sinnvollerweise zuerst?",
		"den fehlenden Ort ergänzen",
		["alle Buchstaben nachzählen", "das Wort „Farrad“ berichtigen"],
		"Zuerst muss der Inhalt vollständig sein. Vielleicht schreibt Tom den Satz mit dem Fahrrad ja noch um. Die Schreibung kommt am Schluss.",
		"Was braucht jemand, der den Bericht verstehen will?",
	),
	bonus: [
		write(
			"verb",
			"„Wir machen am Samstag einen Kuchen im Ofen.“\nErsetze „machen“ durch ein genaueres Verb. Schreib den ganzen Satz.",
			["Wir backen am Samstag einen Kuchen im Ofen.", "Wir backen am Samstag einen Kuchen im Ofen", "Wir backen am Samstag einen Kuchen."],
			"Im Ofen wird ein Kuchen gebacken. „Backen“ sagt genau, was passiert.",
			"Was tut man mit einem Kuchen im Ofen?",
		),
		choice(
			"meaning",
			"„Lea gab Mina ihr Buch. Sie freute sich.“\nWas ist hier unklar?",
			"Wer sich freut und wem das Buch gehört",
			["Ob Lea und Mina sich treffen", "Ob man ein Buch verschenken darf"],
			"„Sie“ und „ihr“ können Lea oder Mina meinen. Klar wäre: „Lea gab Mina das geliehene Buch zurück. Mina freute sich.“",
			"Setze für „sie“ und „ihr“ einmal Lea und einmal Mina ein.",
		),
	],
};

/* ---------- Lesbar und entspannt schreiben ---------- */
const handControls = [
	{ id: "t", label: "Tempo", stops: ["sehr schnell", "zügig", "sehr langsam"] },
	{ id: "d", label: "Druck", stops: ["fest", "locker"] },
];
const handschrift: StudioLesson = {
	id: "d6-handschrift",
	picture: pressTest,
	explore: {
		kind: "tune",
		controls: handControls,
		start: [0, 0],
		read: ([t, d]) =>
			(t === 0
				? "Schnell fertig, aber wer soll das lesen? "
				: t === 1
					? "Gut lesbar und schnell genug für das Heft. "
					: "Schön lesbar, nur kommst du so im Unterricht nicht mit. ") +
			(d ? "Die Rückseite ist glatt." : "Die Rückseite ist voller Dellen."),
		goal: ([t, d]) => t === 1 && d === 1,
	},
	finalLook: "t1 d1",
	again: "Die beiden Schreibproben noch einmal lesen",
	headline: "Die Rückseite verrät alles",
	hook: "Lesbar, zügig und ohne Krampf in der Hand: Stell Tempo und Druck passend ein.",
	found:
		"Zwei Regler, zwei Beobachtungen: Vorn siehst du, ob es lesbar ist. Hinten siehst du, wie fest du drückst.",
	pieces: [
		{
			kind: "text",
			title: "Dreh das Blatt um",
			text: "Fährst du hinten mit dem Finger über tiefe Rillen, drückst du zu fest. Dann wird die Hand schnell müde.",
			look: "t2 d0",
		},
		{
			kind: "text",
			title: "Immer nur eine Sache ändern",
			text: "Schreib denselben Satz noch einmal und ändere nur den Druck. Sonst weißt du nicht, was geholfen hat.",
			chips: [
				[c("start", "Probe 1: fest"), c("end", "Probe 2: locker")],
				[c("plain", "gleicher Satz, gleiches Papier")],
			],
		},
		{
			kind: "text",
			title: "Wofür schreibst du?",
			text: "Eine Notiz darf schnell und klein sein. Ein Plakat liest man aus drei Metern Entfernung. Der Zweck bestimmt Größe und Tempo.",
			chips: [
				[c("place", "Heft", "klein, zügig"), c("time", "Plakat", "groß, Druckschrift")],
			],
		},
	],
	rounds: [
		tune(
			"Drei Schreibaufträge",
			"Stell die Hand für jede Lage passend ein.",
			handControls,
			[0, 0],
			([t, d]) => `${["Sehr schnell", "Zügig", "Sehr langsam"][t]}, ${d ? "mit lockerer Hand" : "mit festem Druck"}`,
			[
				["Du schreibst im Unterricht mit und willst es abends noch lesen können. Die Hand soll nicht wehtun.", ([t, d]) => t === 1 && d === 1, "Mitkommen und lesbar bleiben: Dafür gibt es ein mittleres Tempo."],
				["Du gestaltest die Überschrift für eine Urkunde und hast viel Zeit.", ([t, d]) => t === 2 && d === 1, "Hier zählt Schönheit, nicht Tempo. Und der Druck?"],
				["Zeig, wie Probe B entstanden ist: langsam und mit tiefen Spuren.", ([t, d]) => t === 2 && d === 0, "Lies noch einmal nach, was bei Probe B steht."],
			],
			"Du kannst deine Hand auf die Aufgabe einstellen.",
		),
		place(
			"rows",
			"Beobachtung und Abhilfe",
			"Was hilft wobei?",
			[
				["dents", "Rillen auf der Rückseite", "start"],
				["gap", "Wörter kleben zusammen", "middle"],
				["neck", "Schultern sind hochgezogen", "place"],
				["dance", "Buchstaben tanzen auf und ab", "end"],
			],
			[
				["Stift lockerer halten", "dents", "Rillen kommen vom Drücken."],
				["Zwischen den Wörtern Platz lassen", "gap", "Hier fehlt der Abstand."],
				["Aufrecht hinsetzen und ausatmen", "neck", "Das betrifft den ganzen Körper."],
				["Auf der Zeile bleiben", "dance", "Eine Linie gibt Halt."],
			],
			"Zu jeder Beobachtung gibt es einen kleinen Handgriff.",
		),
		mark(
			"notes",
			"Was ist eine echte Prüfung?",
			"Drei Zettel beschreiben, wie du deine Schrift wirklich prüfst.",
			[
				["Ich verspreche, ab morgen schön zu schreiben.", "Ein Versprechen zeigt noch nichts."],
				["Ich schreibe denselben Satz zweimal und vergleiche.", "Genau: So sieht man den Unterschied.", true],
				["Ich lasse jemanden meine Zeile laut lesen.", "Genau: Wo die Person stockt, ist es unleserlich.", true],
				["Ich kaufe einen teuren Füller.", "Der Füller allein ändert die Hand nicht."],
				["Ich fühle auf der Rückseite nach Rillen.", "Genau: Das zeigt den Druck.", true],
				["Ich vergleiche mit der Schrift meiner Freundin.", "Jede Hand schreibt anders. Vergleiche dich mit dir selbst."],
			],
			"Mit diesen drei Proben merkst du selbst, was hilft.",
		),
	],
	tips: [
		"Lesbar ist die Probe schon. Wo tut es weh?",
		"Lies die Notiz zu Probe A noch einmal. Was fehlt dort?",
		"Für einen Vergleich brauchst du zwei Proben vom selben Satz.",
	],
	slips: [
		"An der Überschrift liegt der Krampf nicht.",
		"Aufhören löst das Problem nicht. Eine kleine Änderung reicht oft.",
	],
	jobs: [
		"Schreibe den Satz zweimal auf Papier und vergleiche.",
		"Gestalte die Nachricht fürs Heft und für ein Plakat.",
	],
	starts: ["Bei Probe 1 …", "Geändert habe ich …", "Auf der Rückseite …"],
	own: choice(
		"poster",
		"Ein Plakat hängt in der Aula. Welche Schrift nimmst du?",
		"große Druckbuchstaben mit viel Abstand",
		["kleine, schnelle Schreibschrift", "dünner Bleistift, damit man noch radieren kann"],
		"Aus der Entfernung braucht man große, klare Buchstaben. Kleine Schrift und blasser Bleistift verschwinden schon nach zwei Metern.",
		"Stell dich ans andere Ende des Raums. Was könntest du noch lesen?",
	),
	bonus: [
		choice(
			"fair",
			"Probe 1: ein kurzer Satz, locker geschrieben, morgens.\nProbe 2: eine ganze Seite, fest gedrückt, abends.\nWarum taugt der Vergleich wenig?",
			"Es hat sich mehr als eine Sache geändert.",
			["Die Proben sind nicht vom selben Kind.", "Morgens schreibt jedes Kind schöner als am Abend."],
			"Länge, Druck und Tageszeit sind verschieden. Wenn die Hand schmerzt, weiß man nicht, woran es lag. Ob es zwei Kinder waren, steht nirgends.",
			"Zähle, was in Probe 2 anders ist.",
		),
		order(
			"plan",
			"Bring Jonas' Schreibtraining in die richtige Reihenfolge.",
			[
				"Jonas schreibt einen Satz wie immer.",
				"Er entdeckt auf der Rückseite tiefe Rillen.",
				"Er schreibt denselben Satz mit lockerem Griff.",
				"Er vergleicht beide Rückseiten.",
			],
			"Erst kommt die normale Probe, dann die Beobachtung. Daraus folgt die Änderung, und verglichen wird, wenn es zwei Proben gibt.",
			"Woher weiß Jonas, dass er den Griff lockern soll?",
		),
	],
};

/* ---------- Eine Seite übersichtlich gestalten ---------- */
const dokument: StudioLesson = {
	id: "d6-dokument",
	picture: pageForBen,
	explore: {
		kind: "choose",
		options: [
			{ text: "Ablaufskizze einsetzen", say: "Ben schaut kurz hin und weiß, was zuerst kommt." },
			{ text: "Urlaubsfoto einsetzen", say: "Hübsch! Ben weiß jetzt aber noch weniger als vorher." },
		],
	},
	finalLook: "1",
	again: "Den Seitenauftrag noch einmal lesen",
	headline: "Palme fliegt raus, Skizze kommt rein",
	hook: "Ben ist neu und will ein Spiel ausleihen. Welches Bild gehört auf die Seite? Teste beide.",
	found:
		"Ein Bild muss etwas erklären, das im Text steht. Schön allein reicht nicht.",
	pieces: [
		{
			kind: "text",
			title: "Das Bild hat einen Auftrag",
			text: "Frag: Welchen Schritt erklärt dieses Bild? Fällt dir keiner ein, dann lass es weg.",
			chips: [
				[c("fact", "Skizze: Kiste, Pfeil, Tisch", "erklärt den Ablauf")],
				[c("guess", "Palme", "erklärt nichts")],
			],
		},
		{
			kind: "text",
			title: "Eine Zeile unter dem Bild",
			text: "Die Bildunterschrift sagt, was zu sehen ist und worauf man achten soll. Benutze dieselben Wörter wie im Text.",
			leads: true,
			chips: [
				[c("plain", "Hier irgendwie weiter.", "unklar")],
				[c("fact", "Erst zurückgeben, danach neu ausleihen.", "klar")],
			],
		},
		{
			kind: "text",
			title: "Mit fremden Augen prüfen",
			text: "Gib die Seite jemandem, der den Ablauf nicht kennt. Findet die Person alles in zehn Sekunden, ist die Seite gut.",
			look: "1",
		},
	],
	rounds: [
		place(
			"rows",
			"Womit erklärst du es?",
			"Lege zu jeder Seite die Abbildung, die wirklich hilft.",
			[
				["way", "Weg zur Aula", "place"],
				["knot", "Knoten binden", "verb"],
				["bird", "Amsel erkennen", "fact"],
				["bin", "Müll trennen", "time"],
			],
			[
				["Lageplan mit einem Pfeil", "way", "Für einen Weg braucht man eine Karte."],
				["vier Zeichnungen einer Schnur", "knot", "Hier sieht man Schritt für Schritt eine Bewegung."],
				["Foto mit beschriftetem Schnabel", "bird", "Zum Erkennen braucht man Merkmale."],
				["Tonnen in Blau, Gelb und Braun", "bin", "Hier helfen die Farben beim Zuordnen."],
			],
			"Karte, Schritte, Merkmale, Farben: Jedes Bild hat einen Auftrag.",
		),
		mark(
			"notes",
			"Drei Fehler im Entwurf",
			"Was stört auf einer Informationsseite? Finde drei Zettel.",
			[
				["Die Überschrift nennt das Thema.", "Gut so. Sie bleibt."],
				["Jeder Satz hat eine andere Farbe.", "Genau: Wenn alles leuchtet, fällt nichts mehr auf.", true],
				["Der Termin ist fett gedruckt.", "Eine gezielte Hervorhebung ist gut."],
				["Der Text ist ein einziger langer Block.", "Genau: Absätze fehlen.", true],
				["Neben dem Ablauf steht eine Skizze davon.", "Text und Bild gehören zusammen. Gut!"],
				["Die Schrift ist so klein wie ein Reiskorn.", "Genau: Das liest im Vorbeigehen niemand.", true],
			],
			"Farbe sparen, Absätze machen, Schrift vergrößern. Schon wirkt die Seite ruhig.",
		),
		mixer(
			"Die Seite für Ben",
			"Gestalte die Seite so, dass Ben sich allein zurechtfindet.",
			["0", "0", "1", "1"],
			[
				[
					"Ganz oben steht",
					[
						["Spieleausleihe in der Aula.", "Thema und Ort sind sofort klar.", true],
						["Hallo und herzlich willkommen.", "Nett. Worum es geht, erfährt Ben nicht."],
					],
				],
				[
					"Neben dem Text",
					[
						["ist die Palme, weil sie gute Laune macht.", "Ben sucht den Ablauf, keinen Strand."],
						["zeigt eine Skizze Kiste und Tisch.", "Das Bild erklärt den Text.", true],
					],
				],
				[
					"Darunter steht:",
					[
						["Rückgabekiste, dann Ausgabetisch.", "Die Reihenfolge ist eindeutig.", true],
						["Abbildung 1.", "Eine Nummer erklärt den Ablauf nicht."],
					],
				],
			],
			"Ben gibt sein Spiel zurück und sucht sich ein neues aus. Ganz ohne Fragen.",
		),
	],
	tips: [
		"Wofür braucht man bei einer Anleitung überhaupt ein Bild?",
		"Auf welchem Bild sieht man Rückgabe und Ausleihe?",
		"Welche Beschriftung könnte Ben nachmachen?",
	],
	slips: [
		"Groß ist nicht dasselbe wie hilfreich.",
		"Widersprechen sich Bild und Text, weiß niemand mehr Bescheid.",
	],
	jobs: [
		"Entwirf Überschrift, zwei Abschnitte und eine Bildunterschrift.",
		"Gestalte die Seite am Computer und verbessere sie nach einer Rückmeldung.",
	],
	starts: ["Überschrift: …", "In der großen Pause …", "Bildunterschrift: …"],
	own: choice(
		"bold",
		"Auf einem Aushang darfst du nur eine Sache fett drucken. Was nimmst du für „Das Training fällt am Montag aus“?",
		"„fällt am Montag aus“",
		["„Das Training“", "den ganzen Text samt Unterschrift"],
		"Neu und wichtig ist, dass etwas ausfällt und wann. „Das Training“ allein klingt, als wäre alles wie immer. Ist alles fett, fällt nichts auf.",
		"Was darf auf keinen Fall jemand übersehen?",
	),
	bonus: [
		choice(
			"caption",
			"Neben einem Text über Bienen steht ein Foto: Eine Biene sitzt auf einer Blüte, an ihren Beinen kleben gelbe Klumpen.\nWelche Bildunterschrift hilft am meisten?",
			"Biene mit gesammeltem Blütenstaub an den Hinterbeinen",
			["Ein sehr schönes Foto, das wir im letzten Sommer gemacht haben", "Biene, Blüte, Himmel und Wiese"],
			"Die Unterschrift lenkt den Blick auf die gelben Klumpen und erklärt sie. Eine Bewertung oder eine Aufzählung erklärt nichts.",
			"Was fragt man sich, wenn man das Foto ansieht?",
		),
		tap(
			"space",
			"In einem Textprogramm hat Mia vor jedem Absatz 30 Leerzeichen getippt. Am Handy steht jetzt alles schief.\nWelche zwei Mittel hätten es besser gemacht?",
			["Absätze einfügen", "noch mehr Leerzeichen", "Einzug einstellen", "kleinere Schrift"],
			[0, 2],
			"Absatz und Einzug passen sich dem Bildschirm an. Leerzeichen verrutschen, sobald die Zeile kürzer wird, und kleine Schrift macht es nur schwerer lesbar.",
			"Welche Mittel sind fest eingebaut und müssen nicht getippt werden?",
		),
	],
};

/* ---------- Ein Formular sorgfältig ausfüllen ---------- */
const formular: StudioLesson = {
	id: "d6-formular",
	picture: tableTennis,
	explore: {
		kind: "words",
		slots: [
			"Gewünschte Gruppe:",
			["Yilmaz", "Tischtennis"],
			"Erfahrung:",
			["Weltmeister", "Anfänger/in"],
		],
		goal: "a1 b1",
		say: "Richtige Gruppe, ehrliche Erfahrung. So macht das erste Training Spaß.",
		also: {
			"a0 b0": "Eine Gruppe „Yilmaz“? Die Trainerin sucht vergeblich.",
			"a1 b0": "Die Trainerin schmettert los. Sie glaubt ja, Deniz sei ein Profi.",
			"a0 b1": "Anfänger/in, gut. Aber in welcher Gruppe?",
		},
	},
	finalLook: "a1 b1",
	again: "Das Übungsformular noch einmal lesen",
	headline: "Neu im Verein und kein Weltmeister",
	hook: "Deniz möchte Tischtennis lernen und hat noch nie trainiert. Ändere zwei Felder im Formular.",
	found:
		"Ein Feld versteht nur, was hineingehört. Und wer ehrlich „Anfänger/in“ ankreuzt, bekommt das passende Training.",
	pieces: [
		{
			kind: "text",
			title: "Lies den Feldnamen, nicht nur die Linie",
			text: "„Gewünschte Gruppe“ fragt nach dem Sport. „Nachname“ fragt nach dem Familiennamen. Lies jedes Feld ganz.",
			chips: [
				[c("subject", "Nachname:"), c("subject", "Yilmaz")],
				[c("place", "Gewünschte Gruppe:"), c("place", "Tischtennis")],
			],
		},
		{
			kind: "text",
			title: "Hinweise stehen oft klein darunter",
			text: "Hier steht: Eine echte Anmeldung braucht die Zustimmung eines Erwachsenen. Ausgefüllt ist also noch nicht angemeldet.",
			chips: [
				[c("start", "Felder ausfüllen"), c("middle", "Zustimmung holen"), c("end", "angemeldet")],
			],
		},
		{
			kind: "text",
			title: "Nichts erfinden, nichts verraten",
			text: "Fehlt dir eine Angabe, frag nach. Zum Üben nimmst du immer eine erfundene Person wie Deniz.",
			chips: [
				[c("fact", "nachfragen", "gut"), c("guess", "irgendetwas eintragen", "schlecht")],
			],
		},
	],
	rounds: [
		place(
			"rows",
			"Deniz meldet sich an",
			"Lege jede Angabe in ihr Feld.",
			[
				["last", "Nachname", "subject"],
				["first", "Vorname", "subject"],
				["group", "Gewünschte Gruppe", "place"],
				["level", "Erfahrung", "time"],
			],
			[
				["Yilmaz", "last", "So heißt die ganze Familie."],
				["Deniz", "first", "So wird die Figur gerufen."],
				["Tischtennis", "group", "Das ist ein Sport."],
				["Anfänger/in", "level", "Hat Deniz schon trainiert?"],
			],
			"Vier Felder, vier passende Angaben.",
		),
		place(
			"boxes",
			"Kann Deniz das allein?",
			"Was trägt Deniz selbst ein, wofür braucht es einen Erwachsenen?",
			[
				["self", "Deniz selbst", "fact"],
				["adult", "mit einem Erwachsenen", "time"],
				["never", "gehört nicht ins Formular", "guess"],
			],
			[
				["den Vornamen eintragen", "self", "Das weiß Deniz ganz sicher."],
				["die Sportgruppe auswählen", "self", "Das ist Deniz' eigener Wunsch."],
				["der Anmeldung zustimmen", "adult", "Lies den Hinweis unter den Feldern."],
				["das Passwort vom Handy", "never", "Danach darf kein Verein fragen."],
				["die Noten in Mathe", "never", "Fürs Tischtennis spielt das keine Rolle."],
			],
			"Du weißt jetzt, was hineingehört und wo du Hilfe holst.",
		),
		mark(
			"notes",
			"Schlechte Feldnamen",
			"Bei drei Feldern weiß man nicht, was man eintragen soll. Finde sie.",
			[
				["Vorname", "Klar und eindeutig."],
				["Wunsch", "Genau: Welcher Wunsch? Eine Gruppe, ein Tag, ein Trikot?", true],
				["Klasse", "In einer Schule weiß jeder, was gemeint ist."],
				["Name", "Genau: Vorname, Nachname oder beides?", true],
				["Gewünschter Trainingstag", "Hier kann man nur einen Tag eintragen."],
				["Sonstiges, falls nötig", "Genau: Wofür denn? Hier trägt jeder etwas anderes ein.", true],
			],
			"Gute Feldnamen sparen viele Rückfragen.",
		),
	],
	tips: [
		"Lies den Feldnamen laut: Gewünschte … was?",
		"Jemand muss dein Formular später lesen können.",
		"Lies den letzten Satz über Deniz.",
	],
	slips: [
		"„Yilmaz“ ist der Nachname. Dafür gibt es ein eigenes Feld.",
		"Nach einer Telefonnummer wird hier nicht gefragt.",
	],
	jobs: [
		"Fülle das Formular für Deniz aus und erkläre den Hinweis.",
		"Entwirf ein Formular für eine Schul-AG.",
	],
	starts: ["Nachname: …", "Gewünschte Gruppe: …", "Der Hinweis bedeutet, dass …"],
	own: choice(
		"town",
		"Im Formular steht das Feld „PLZ und Ort“. Was trägst du für die Übungsfigur ein?",
		"80331 München",
		["München, Bayern", "Musterstraße 5"],
		"PLZ ist die Abkürzung für Postleitzahl, das sind fünf Ziffern vor dem Ort. Straße und Hausnummer haben ein eigenes Feld, und nach dem Bundesland wird nicht gefragt.",
		"Sprich die drei Buchstaben P, L und Z als Wörter aus.",
	),
	bonus: [
		choice(
			"star",
			"Auf einem Formular steht unten: „Mit * markierte Felder sind Pflichtfelder.“ Markiert sind „Vorname*“ und „Klasse*“, nicht markiert ist „Lieblingsfarbe“.\nWas gilt?",
			"Die Lieblingsfarbe darfst du frei lassen.",
			["Die Lieblingsfarbe musst du zuerst ausfüllen.", "Vorname und Klasse sind freiwillig."],
			"Das Sternchen steht bei Vorname und Klasse, also sind sie Pflicht. Das Feld ohne Sternchen ist freiwillig.",
			"Such das Zeichen hinter den Feldnamen.",
		),
		tap(
			"needless",
			"Anmeldung zur Koch-AG. Welche zwei Felder sind unnötig?",
			[
				"Vorname und Nachname",
				"Lebensmittelallergien",
				"Beruf der Eltern",
				"Klasse",
				"Lieblingsverein",
			],
			[2, 4],
			"Zum Kochen muss man Namen, Klasse und Allergien kennen. Der Beruf der Eltern und der Lieblingsverein helfen dabei nicht, also fragt man auch nicht danach.",
			"Überlege bei jedem Feld: Was macht die Koch-AG mit dieser Angabe?",
		),
	],
};

/* ---------- Eine Meinung nachvollziehbar begründen ---------- */
const argumentieren: StudioLesson = {
	id: "d6-argumentieren",
	picture: classCouncil,
	explore: {
		kind: "words",
		slots: [
			"Die Bücherei soll in der Pause öffnen,",
			["weil ich es will", "weil Buskinder sonst keine Zeit haben"],
			". Den Dienst",
			["machen immer dieselben", "übernehmen wir abwechselnd"],
			".",
		],
		goal: "a1 b1",
		say: "Drei Kinder sind dafür. Ein guter Grund und eine faire Lösung haben sie überzeugt.",
		also: {
			"a0 b0": "Niemand hebt die Karte. „Ich will“ ist kein Grund für andere.",
			"a1 b0": "Der Grund zieht! Nur Jo hätte dann keine Pause mehr.",
			"a0 b1": "Jo ist zufrieden. Warum die Bücherei öffnen soll, weiß aber noch keiner.",
		},
	},
	finalLook: "a1 b1",
	again: "Den Vorschlag zur Bücherei noch einmal lesen",
	headline: "Drei grüne Karten im Klassenrat",
	hook: "Aylin will den Klassenrat überzeugen. Tausche zwei Stellen, bis alle drei Karten grün sind.",
	found:
		"Mia und Nuri brauchten einen Grund. Jo brauchte eine Antwort auf den Einwand. Mehr war nicht nötig.",
	pieces: [
		{
			kind: "text",
			title: "Behauptung, Grund, Beispiel",
			text: "Erst sagst du, was du meinst. Dann, warum. Dann zeigst du es an einem Fall, den sich jeder vorstellen kann.",
			leads: true,
			chips: [
				[c("start", "Die Bücherei soll öffnen,", "Behauptung")],
				[c("middle", "weil Kinder dann Bücher tauschen können.", "Grund")],
				[c("end", "Wer Bus fährt, kommt sonst nicht hin.", "Beispiel")],
			],
		},
		{
			kind: "text",
			title: "Vorsicht, Kreisverkehr!",
			text: "„Es ist gut, weil es gut ist“ dreht sich im Kreis. Ein Grund muss etwas Neues sagen.",
			leads: true,
			chips: [
				[c("guess", "gut, weil gut", "dreht sich")],
				[c("fact", "gut, weil alle Zugang haben", "sagt Neues")],
			],
		},
		{
			kind: "text",
			title: "Ein Einwand ist ein Geschenk",
			text: "Jo fragt: „Und meine Pause?“ Wer darauf eine Antwort hat, überzeugt am Ende mehr Leute.",
			look: "a1 b1",
		},
	],
	rounds: [
		place(
			"boxes",
			"Drei Teile, zwei Themen",
			"Was ist Behauptung, was Grund, was Beispiel?",
			[
				["claim", "Behauptung", "start"],
				["reason", "Grund", "middle"],
				["case", "Beispiel", "end"],
			],
			[
				["Wir brauchen mehr Bänke im Hof.", "claim", "Das sagt, was jemand will."],
				["Im Klassenzimmer soll eine Uhr hängen.", "claim", "Hier fehlt noch das Warum."],
				["Viele müssen in der Pause stehen.", "reason", "Das erklärt, warum Bänke nötig sind."],
				["Man kann sich die Zeit dann besser einteilen.", "reason", "Das erklärt, wozu die Uhr gut ist."],
				["Gestern saßen acht Kinder auf der nassen Treppe.", "case", "Ein einzelner Fall mit Tag und Zahl."],
				["Bei der letzten Probe fragte Tom dreimal nach der Zeit.", "case", "Das ist wirklich einmal passiert."],
			],
			"Zwei vollständige Begründungen, sauber zerlegt.",
		),
		talk(
			"Jo hat einen Einwand",
			"Du bist Aylin. Nimm Jos Einwand ernst und finde eine Lösung.",
			"jo",
			"aylin",
			[
				[
					"Klingt gut, aber dann stehe ich jede Pause hinter der Theke.",
					[
						["Das ist halt dein Pech.", "So verlierst du Jos Stimme."],
						["Stimmt, der Dienst braucht auch Pause.", "Du nimmst den Einwand ernst.", true],
					],
				],
				[
					"Und wie soll das dann gehen?",
					[
						["Wir öffnen nur mittwochs, und vier Leute wechseln sich ab.", "Eine Lösung, die man umsetzen kann.", true],
						["Irgendwie wird das schon.", "Das überzeugt niemanden."],
					],
				],
				[
					"Dann wäre ich nur einmal im Monat dran?",
					[
						["Rechne es dir doch selber aus.", "Unfreundlich, gerade jetzt, wo Jo fast zustimmt."],
						["Ja, zum Beispiel immer am ersten Mittwoch.", "Ein Beispiel macht es greifbar.", true],
					],
				],
			],
			"Okay, da mache ich mit. Meine Stimme hast du!",
			"Aus einem Einwand ist eine bessere Lösung geworden.",
		),
		mark(
			"notes",
			"Scheingründe",
			"Drei Zettel tun nur so, als wären sie Gründe. Finde sie.",
			[
				["… weil dann auch Buskinder ausleihen können.", "Ein echter Grund mit neuem Inhalt."],
				["… weil das einfach besser ist.", "Genau: „Besser“ wiederholt nur die Meinung.", true],
				["… weil alle, die dagegen sind, keine Ahnung haben.", "Genau: Das greift Menschen an und begründet nichts.", true],
				["… weil es in der Pause oft regnet und die Bücherei trocken ist.", "Ein nachvollziehbarer Vorteil."],
				["… weil ich das eben finde.", "Genau: Du findest es. Aber warum?", true],
				["… weil die Bücher sonst nur im Regal stehen.", "Auch das ist ein Grund, über den man reden kann."],
			],
			"„Weil“ allein macht noch keinen Grund. Auf den Inhalt kommt es an.",
		),
	],
	tips: [
		"Welche Aussage würde auch jemanden überzeugen, der dagegen ist?",
		"Such das Wort, nach dem ein Grund kommt.",
		"Welche Antwort würde sich Jo gern anhören?",
	],
	slips: [
		"Gut, weil gut: Das dreht sich im Kreis.",
		"Das beleidigt nur. Ein Grund ist es nicht.",
	],
	jobs: [
		"Schreibe Behauptung, Grund und Beispiel zur Pausenöffnung.",
		"Schreibe an den Klassenrat und gehe auf den Einwand ein.",
	],
	starts: ["Ich bin für …, weil …", "Zum Beispiel …", "Der Dienst …, deshalb …"],
	own: tap(
		"example",
		"„Wir sollten Trinkflaschen im Unterricht erlauben, denn wer genug trinkt, kann sich besser konzentrieren. Neulich hatte Ben in der sechsten Stunde Kopfweh und durfte nichts trinken.“\nTippe das Beispiel an.",
		[
			"Wir sollten Trinkflaschen im Unterricht erlauben,",
			"denn wer genug trinkt, kann sich besser konzentrieren.",
			"Neulich hatte Ben in der sechsten Stunde Kopfweh und durfte nichts trinken.",
		],
		[2],
		"Der Satz mit Ben erzählt einen einzelnen Fall. Davor stehen die Behauptung und der Grund mit „denn“.",
		"Wo kommt ein bestimmtes Kind vor?",
	),
	bonus: [
		choice(
			"match",
			"Behauptung: „Der Schulhof braucht mehr Schatten.“\nGrund: „In der Sonne ist es im Sommer zu heiß zum Spielen.“\nWelches Beispiel passt zu diesem Grund?",
			"Im Juli blieb der Fußballplatz mittags leer, obwohl Pause war.",
			["Im Winter bauten wir auf dem Platz einen Schneemann.", "Der Hausmeister hat letzte Woche zwei neue Basketballkörbe aufgehängt."],
			"Der leere Platz im Juli zeigt, dass es mittags zu heiß war. Schneemann und Körbe haben mit Hitze nichts zu tun.",
			"Das Beispiel muss zeigen, dass Hitze das Spielen verhindert.",
		),
		order(
			"chain",
			"Baue eine Begründung, die auch einen Einwand beantwortet.",
			[
				"Wir sollten einmal im Monat klassenweise frühstücken.",
				"So lernen wir uns nämlich besser kennen.",
				"Zwar geht dadurch Unterrichtszeit verloren,",
				"aber wir könnten schon vor der ersten Stunde anfangen.",
			],
			"Zuerst kommt die Behauptung, „nämlich“ liefert den Grund. „Zwar … aber“ nennt den Einwand und gleich die Lösung.",
			"Zu „zwar“ gehört immer ein zweites Wort.",
		),
	],
};

/* ---------- Mit einem Aufruf zum Mitmachen einladen ---------- */
const aufruf: StudioLesson = {
	id: "d6-aufruf",
	picture: flyerWall,
	explore: {
		kind: "beats",
		calls: ["Überschrift dazu", "Termin und Ort dazu", "Grund dazu"],
		captions: [
			"Viel Text, winzige Schrift. Alle gehen vorbei.",
			"Tom bleibt stehen. „Tausch dein Buch!“ versteht man sofort. Aber wann?",
			"Donnerstag, Aula, große Pause: Jetzt kann Mira planen. Und warum mitmachen?",
			"Neues zum Lesen, ganz ohne Kaufen. Auch Sam ist dabei!",
		],
	},
	finalLook: "3",
	again: "Die Angaben zum Büchertausch noch einmal lesen",
	headline: "Flyer stoppt drei Kinder im Flur",
	hook: "An diesem Flyer gehen alle vorbei. Baue ihn um und zähle, wer stehen bleibt.",
	found:
		"Was tun, wann und wo, warum: Mit jeder Antwort bleibt ein Kind mehr stehen.",
	pieces: [
		{
			kind: "text",
			title: "Sag, was man tun soll",
			text: "Ein Aufruf beginnt mit einem Verb in der Befehlsform: bring, tausch, komm. So fühlt sich jeder angesprochen.",
			leads: true,
			chips: [
				[c("plain", "Es gibt Bücher.", "nur Info")],
				[c("verb", "Bring", "Verb"), c("accusative", "ein Buch mit!")],
			],
		},
		{
			kind: "text",
			title: "Vier Fragen, vier Antworten",
			text: "Was soll ich tun? Wann? Wo? Warum lohnt es sich? Fehlt eine Antwort, kommen weniger Leute.",
			chips: [
				[c("verb", "Buch tauschen", "was?"), c("time", "Donnerstag", "wann?")],
				[c("place", "Aula", "wo?"), c("end", "neue Geschichten", "warum?")],
			],
		},
		{
			kind: "text",
			title: "Flyer oder E-Mail?",
			text: "Einen Flyer liest man im Gehen: wenig Text, große Schrift. Eine E-Mail bekommt Betreff, Anrede, ganze Sätze und Gruß.",
			look: "3",
		},
	],
	rounds: [
		place(
			"rows",
			"Welche Frage wird beantwortet?",
			"Lege die Angaben vom Flyer zu ihrer Frage.",
			[
				["what", "Was soll ich tun?", "verb"],
				["when", "Wann?", "time"],
				["where", "Wo?", "place"],
				["why", "Warum lohnt es sich?", "end"],
			],
			[
				["ein gut erhaltenes Buch mitbringen", "what", "Das ist eine Handlung."],
				["Donnerstag, große Pause", "when", "Ein Tag und eine Tageszeit."],
				["in der Aula", "where", "Das ist ein Ort."],
				["neue Geschichten entdecken, ohne zu kaufen", "why", "Das ist der Vorteil für dich."],
			],
			"Alle vier Fragen sind beantwortet. Der Aufruf ist vollständig.",
		),
		place(
			"boxes",
			"Flyer oder E-Mail?",
			"Was passt besser wohin?",
			[
				["flyer", "Flyer", "verb"],
				["mail", "E-Mail", "place"],
			],
			[
				["Tausch dein Buch!", "flyer", "Kurz und groß, das wirkt im Vorbeigehen."],
				["eine Zeichnung mit zwei Büchern", "flyer", "Ein Bild fällt an der Wand sofort auf."],
				["ganz große Schrift für den Termin", "flyer", "Das muss man aus der Entfernung lesen."],
				["Betreff: Einladung zum Büchertausch", "mail", "Ein Betreff steht im Postfach."],
				["Liebe Klasse 6b,", "mail", "Mit einer Anrede beginnt ein Brief."],
				["Viele Grüße Klasse 6a", "mail", "Ein Gruß gehört an das Ende eines Briefs."],
			],
			"Gleicher Aufruf, zwei Formen.",
		),
		mixer(
			"Dein Aufruf",
			"Baue einen Aufruf, bei dem alle stehen bleiben.",
			["0", "1", "2", "3"],
			[
				[
					"",
					[
						["Tausch dein Buch, entdecke Neues!", "Zwei Verben, sofort klar.", true],
						["Informationen über Bücher", "Klingt nach Unterricht. Niemand soll etwas tun."],
					],
				],
				[
					"",
					[
						["Demnächst in der Schule.", "Wann und wo genau?"],
						["Donnerstag, große Pause, Aula.", "Jetzt kann man planen.", true],
					],
				],
				[
					"",
					[
						["Wer nicht kommt, ist selbst schuld.", "Drohen schreckt ab."],
						["So kommst du ohne Kaufen an neue Geschichten.", "Ein guter Grund für jeden.", true],
					],
				],
			],
			"Handlung, Termin, Grund. Tom, Mira und Sam kommen!",
		),
	],
	tips: [
		"Welcher Satz sagt dir genau, was du am Donnerstag tun sollst?",
		"Welche Überschrift enthält ein Verb?",
		"Was muss man auch im Vorbeigehen erkennen?",
	],
	slips: [
		"Das stimmt, aber niemand soll dabei etwas tun.",
		"„Irgendwo“ und „irgendetwas“: Damit kann keiner planen.",
	],
	jobs: [
		"Schreibe einen kurzen Flyertext mit Überschrift.",
		"Schreibe den Aufruf als E-Mail und erkläre zwei Unterschiede.",
	],
	starts: ["Tausch …!", "Bring am …", "So …"],
	own: choice(
		"photo",
		"Du willst ein Foto von Ben mit einem Buch auf den Flyer setzen. Was tust du zuerst?",
		"Ben und seine Eltern um Erlaubnis fragen",
		["den Namen von Ben groß dazuschreiben", "Ben mit Sonnenbrille überraschen"],
		"Auf einem Flyer sehen alle das Foto. Darüber entscheiden Ben und seine Eltern. Eine gezeichnete Buchskizze geht immer.",
		"Wem gehört das Gesicht auf dem Foto?",
	),
	bonus: [
		write(
			"command",
			"Mach aus dem Satz einen Aufruf an eine Person: „Du sollst am Montag deinen Helm mitbringen.“ Beginne mit „Bring“.",
			[
				"Bring am Montag deinen Helm mit!",
				"Bring am Montag deinen Helm mit.",
				"Bring deinen Helm am Montag mit!",
				"Bring deinen Helm am Montag mit.",
				"Bring am Montag deinen Helm mit",
			],
			"In der Befehlsform fallen „du“ und „sollst“ weg. Das kleine Wort „mit“ rutscht ans Ende.",
			"Mitbringen teilt sich: „Bring …“ Und was kommt ganz hinten?",
		),
		choice(
			"audience",
			"Die Klasse 6a sucht Großeltern, die im Unterricht vom Spielen früher erzählen.\nWelcher Anfang passt zu dieser Zielgruppe?",
			"Liebe Großeltern, wissen Sie noch, wie man Kreisel schlägt?",
			["Hey Leute, checkt mal unsere coole Aktion!", "An alle Kinder: Bringt morgen euer Spielzeug mit!"],
			"Die Großeltern werden höflich angesprochen und an etwas von früher erinnert. „Hey Leute“ passt nicht zum Ton, und „An alle Kinder“ ruft die Falschen.",
			"Wer soll kommen? Wie redest du diese Menschen an?",
		),
	],
};

/* ---------- Ein Geschehen sachlich berichten ---------- */
const bericht: StudioLesson = {
	id: "d6-bericht",
	picture: oneChild,
	explore: {
		kind: "beats",
		calls: ["Mia gibt ein Spiel ab", "Noch ein Spiel", "Mia leiht eins aus", "Und wie viele Kinder?"],
		captions: [
			"Beide Zähler stehen auf 0. Mia hat zwei Spiele dabei.",
			"Eine Rückgabe.",
			"Zwei Rückgaben. Immer noch Mia.",
			"Dazu eine Ausleihe. Das Protokoll hat jetzt drei Einträge.",
			"Drei Einträge, ein Kind! Die Zähler zählen Spiele, keine Menschen.",
		],
	},
	finalLook: "4",
	again: "Protokoll, Notiz und Gerücht noch einmal lesen",
	headline: "24 Rückgaben sind keine 24 Kinder",
	hook: "Mia kommt zur Spieleausleihe. Beobachte die beiden Zähler ganz genau.",
	found:
		"Rückgaben und Ausleihen sind Vorgänge. Wie viele Kinder da waren, hat niemand gezählt. Das gehört so in den Bericht.",
	pieces: [
		{
			kind: "text",
			title: "Was wurde gezählt?",
			text: "Lies das Wort hinter der Zahl. „24 Rückgaben“ schreibst du genau so ab. „24 Kinder“ wäre erfunden.",
			chips: [
				[c("fact", "24 Rückgaben", "Protokoll")],
				[c("guess", "24 Kinder", "nicht belegt")],
			],
		},
		{
			kind: "text",
			title: "W-Fragen der Reihe nach",
			text: "Wann, wo, was und mit welchem Ergebnis? Ordne die Antworten zeitlich. Bleibt eine Frage offen, sagst du das.",
			leads: true,
			chips: [
				[c("time", "Freitag, große Pause", "wann?"), c("place", "Aula", "wo?")],
				[c("fact", "erst Rückgabe, dann Ausleihe", "was?")],
			],
		},
		{
			kind: "text",
			title: "Gerüchte bleiben draußen",
			text: "„Bestimmt war die halbe Schule dort“ klingt toll. Belegt ist es nicht. Gefühle und Übertreibungen haben im Bericht keinen Platz.",
			leads: true,
			chips: [
				[c("guess", "die halbe Schule", "Gerücht")],
				[c("fact", "Zahl der Kinder nicht erfasst", "ehrlich")],
			],
		},
	],
	rounds: [
		place(
			"boxes",
			"Darf das in den Bericht?",
			"Prüfe an den Quellen, was gesichert ist.",
			[
				["yes", "belegt", "fact"],
				["open", "ungeklärt", "time"],
				["no", "gehört nicht hinein", "guess"],
			],
			[
				["Nach den Rückgaben gab es 19 neue Ausleihen.", "yes", "Die Zahl steht im Protokoll."],
				["Zuerst war die Schlange lang.", "yes", "Das steht in der Beobachtungsnotiz."],
				["Wie viele Kinder kamen?", "open", "Lies den letzten Satz der Notiz."],
				["Warum wurde die Schlange kürzer?", "open", "Die Notiz nennt keinen Grund."],
				["Es war der tollste Tag des Jahres!", "no", "Das ist ein Gefühl und eine Übertreibung."],
			],
			"Belegt, ungeklärt, überflüssig: So arbeitet eine Redaktion.",
		),
		place(
			"steps",
			"Der Bericht entsteht",
			"Ordne die Sätze zu einem Bericht.",
			[
				["when", "Wann, wo, was?", "start"],
				["first", "Zuerst", "middle"],
				["then", "Danach", "middle"],
				["open", "Offen", "end"],
			],
			[
				["Am Freitag fand in der Aula eine Spieleaktion statt.", "when", "So beginnt der Bericht: Tag, Ort, Ereignis."],
				["Vor der Rückgabe bildete sich eine lange Schlange.", "first", "Die Schlange war schon vor der Rückgabe da."],
				["Nach 24 Rückgaben wurden 19 Spiele neu ausgeliehen.", "then", "Ausgeliehen wurde nach der Rückgabe."],
				["Die Zahl der Kinder wurde nicht erfasst.", "open", "Was man nicht weiß, sagt man am Schluss."],
			],
			"Vier Sätze, und nichts davon ist erfunden.",
		),
		mark(
			"text",
			"Zu viel Gefühl",
			"Drei Stellen passen nicht in einen sachlichen Bericht.",
			[
				["Am Freitag wurden in der Aula Spiele getauscht.", "Zeit, Ort, Ereignis. Gut."],
				["Es war der absolute Wahnsinn!", "Genau: Das ist Begeisterung, keine Information.", true],
				["Es gab 24 Rückgaben.", "Diese Zahl ist belegt."],
				["Bestimmt kam die halbe Schule.", "Genau: „Bestimmt“ verrät das Gerücht.", true],
				["Danach wurden 19 Spiele ausgeliehen.", "Auch das steht im Protokoll."],
				["Mir hat das Herz geklopft.", "Genau: Das gehört in eine Erzählung.", true],
			],
			"Ohne diese drei Stellen ist es ein richtiger Bericht.",
		),
	],
	tips: [
		"Kann ein Kind zwei Spiele zurückgeben?",
		"Welche Überschrift sagt nüchtern, was wann und wo war?",
		"Wer hat das gezählt? Niemand?",
	],
	slips: [
		"24 und 19 wurden zusammengezählt. Mia käme so dreimal vor.",
		"19 Ausleihen kann es auch mit weniger Kindern geben.",
	],
	jobs: [
		"Schreibe aus den Quellen einen kurzen Bericht.",
		"Schreibe für die Schülerzeitung und nenne, was noch fehlt.",
	],
	starts: ["Am Freitag fand …", "Nach 24 Rückgaben …", "Nicht erfasst wurde …"],
	own: choice(
		"tense",
		"Welcher Satz passt in einen Bericht über den gestrigen Wandertag?",
		"Um 11 Uhr erreichte die Klasse den Gipfel.",
		["Boah, war das ein steiler Berg, echt der Hammer!", "Morgen erreichen wir den Gipfel."],
		"Der Satz nennt sachlich Zeit und Ereignis und steht im Präteritum. „Boah“ ist ein Gefühl, und „morgen“ liegt noch in der Zukunft.",
		"Gestern ist vorbei. Welcher Satz sagt nüchtern, was war?",
	),
	bonus: [
		choice(
			"visitors",
			"Ein Schwimmbad meldet: „Im Juli gab es 3000 Eintritte.“ Eine Zeitung schreibt: „3000 Menschen besuchten im Juli das Bad.“\nWas stimmt daran nicht?",
			"Wer zehnmal schwimmen ging, wurde zehnmal gezählt.",
			["Im Juli regnet es zu oft zum Schwimmen.", "Kinder zahlen keinen Eintritt und zählen nicht als Menschen."],
			"Eintritte sind Vorgänge. Dieselbe Person kann viele davon haben, also waren es vermutlich weniger als 3000 Menschen. Von Regen und Preisen steht nichts da.",
			"Denk an Mia mit ihren drei Einträgen.",
		),
		tap(
			"quote",
			"Für einen Bericht über einen Fahrradunfall hat Ella vier Sätze gesammelt. Welche zwei sind sachlich und belegt?",
			[
				"Laut Schulsanitäterin hatte Tom eine Schürfwunde am Knie.",
				"Tom fährt sowieso immer wie ein Verrückter.",
				"Der Unfall geschah um 7:40 Uhr am Schultor.",
				"Sicher war das nasse Laub schuld.",
			],
			[0, 2],
			"Bei der Schürfwunde ist die Quelle genannt, beim Unfall stehen Zeit und Ort. „Wie ein Verrückter“ wertet, und „sicher“ macht aus einer Vermutung eine Ursache.",
			"Welche Sätze könnte Ella vor dem Direktor vertreten?",
		),
	],
};

/* ---------- Einen Vorgang verständlich beschreiben ---------- */
const vorgang: StudioLesson = {
	id: "d6-vorgang",
	picture: literalFold,
	explore: {
		kind: "choose",
		options: [
			{ text: "„Mach das Blatt kleiner.“", say: "Ben hat genau getan, was da steht. Ein Bücherstreifen ist es nicht." },
			{ text: "„Falte das Blatt.“", say: "Gefaltet ist es. Aber die kurzen Seiten liegen aufeinander, und es ist zu breit." },
			{ text: "„Lege die langen Seiten aufeinander.“", say: "Jetzt kann Ben nichts falsch machen. Der Streifen passt ins Buch." },
		],
	},
	finalLook: "3",
	again: "Den Entwurf der Anleitung noch einmal lesen",
	headline: "Ben faltet genau das, was dasteht",
	hook: "Ben soll einen Bücherstreifen falten und tut immer genau, was du sagst. Teste drei Anweisungen.",
	found:
		"Ben hat dreimal alles richtig gemacht. Schuld waren die ungenauen Anweisungen, nicht Ben.",
	pieces: [
		{
			kind: "text",
			title: "Womit fängst du an?",
			text: "Zuerst schreibst du auf, was man braucht. Dann kommen die Schritte, jeder mit einem genauen Verb.",
			leads: true,
			chips: [
				[c("start", "ein Blatt, ein Stift", "Material")],
				[c("verb", "falten, streichen, schreiben, legen", "Schritte")],
			],
		},
		{
			kind: "text",
			title: "„Es“ und „rein“ brauchen Hilfe",
			text: "„Lege es rein“ versteht nur, wer es schon weiß. Sag, was wohin soll.",
			leads: true,
			chips: [
				[c("guess", "Lege es rein.", "unklar")],
				[c("accusative", "Lege den Streifen"), c("place", "zwischen zwei Buchseiten.")],
			],
		},
		{
			kind: "text",
			title: "Lass es jemanden ausprobieren",
			text: "Schau zu und hilf nicht. Wo die Person stockt, fehlt etwas in deiner Anleitung. Genau diese Stelle verbesserst du.",
			look: "2",
		},
	],
	rounds: [
		place(
			"steps",
			"Der Bücherstreifen",
			"Bringe Material und Schritte in die richtige Reihenfolge.",
			[
				["need", "Material", "start"],
				["fold", "Schritt 1", "middle"],
				["press", "Schritt 2", "middle"],
				["write", "Schritt 3", "middle"],
				["lay", "Schritt 4", "end"],
			],
			[
				["ein rechteckiges Blatt und ein Stift", "need", "Das legst du dir vorher bereit."],
				["Lege die beiden langen Seiten aufeinander.", "fold", "So beginnt das Falten."],
				["Streiche die Faltlinie flach.", "press", "Dafür muss die Falte schon da sein."],
				["Schreibe den Buchtitel auf die Vorderseite.", "write", "Beschriftet wird der fertige Streifen."],
				["Lege den Streifen zwischen zwei Buchseiten.", "lay", "Das kommt ganz am Schluss."],
			],
			"Nach dieser Anleitung kann jeder einen Bücherstreifen basteln. Auch du!",
		),
		place(
			"rows",
			"Fachwörter erklären",
			"Lege zu jedem Ausdruck die Erklärung, die auch Ben versteht.",
			[
				["long", "längs falten", "verb"],
				["cross", "quer falten", "dative"],
				["edge", "die Faltkante", "place"],
				["front", "die Vorderseite", "subject"],
			],
			[
				["die langen Seiten aufeinanderlegen", "long", "Dabei wird das Blatt schmal."],
				["die kurzen Seiten aufeinanderlegen", "cross", "Dabei bleibt das Blatt breit und wird kurz."],
				["die Linie, an der das Papier geknickt ist", "edge", "Sie entsteht beim Falten."],
				["die Seite, die man zuerst sieht", "front", "Hier steht später der Titel."],
			],
			"Wer ein Fachwort erklärt, spart sich viele Rückfragen.",
		),
		mark(
			"text",
			"Wo bleibt Ben hängen?",
			"In dieser Anleitung für Apfelschnitze fehlen an drei Stellen genaue Angaben.",
			[
				["Wasche den Apfel.", "Das ist klar."],
				["Mach ihn irgendwie klein.", "Genau: Schneiden, reiben, in wie viele Teile?", true],
				["Entferne das Kerngehäuse.", "Ein genaues Verb und ein genaues Ding."],
				["Tu etwas davon drauf.", "Genau: Wovon, und worauf?", true],
				["Lege die Schnitze auf einen Teller.", "Was und wohin, beides steht da."],
				["Warte, bis es passt.", "Genau: Wie lange, und was soll passen?", true],
			],
			"„Irgendwie“, „etwas“, „es“: An solchen Wörtern bleiben Anleitungen hängen.",
		),
	],
	tips: [
		"Was erfährst du im neuen Satz, das vorher fehlte?",
		"Welche Seiten berühren sich beim Längsfalten?",
		"Was machst du selbst, damit gefaltetes Papier flach bleibt?",
	],
	slips: [
		"Die Reihenfolge hat sich nicht geändert, nur die Genauigkeit.",
		"Gerade der vollständige Satz macht es klar.",
	],
	jobs: [
		"Schreibe die Anleitung mit Material und vier Schritten neu.",
		"Lass jemanden danach basteln und verbessere eine Stelle.",
	],
	starts: ["Material: …", "Lege zuerst …", "Streiche dann …"],
	own: choice(
		"voice",
		"Eine Anleitung beginnt so: „Schneide das Brot auf.“ Welcher Satz passt in derselben Ansprache dahinter?",
		"Bestreiche beide Hälften mit Butter.",
		["Man bestreicht beide Hälften mit Butter.", "Ich bestrich beide Hälften mit Butter."],
		"„Schneide“ spricht dich direkt an, also geht es mit „Bestreiche“ weiter. „Man“ wechselt die Ansprache, und „Ich bestrich“ erzählt von früher.",
		"Wie spricht der erste Satz dich an?",
	),
	bonus: [
		order(
			"tea",
			"Diese Anleitung für Pfefferminztee ist durcheinandergeraten. Ordne sie.",
			[
				"Bring einen halben Liter Wasser zum Kochen.",
				"Gieß es über die Blätter in der Kanne.",
				"Lass den Tee acht Minuten ziehen.",
				"Fische danach die Blätter heraus.",
			],
			"„Es“ meint das kochende Wasser, also muss es vorher genannt sein. Ziehen kann der Tee erst nach dem Aufgießen, und die Blätter kommen zuletzt heraus.",
			"Worauf bezieht sich „es“? Und worauf „danach“?",
		),
		choice(
			"stuck",
			"Beim Ausprobieren deiner Anleitung schreibt Mia den Titel auf die Innenseite des Streifens.\nWelche Änderung hilft genau dabei?",
			"„Schreibe den Titel außen auf den gefalteten Streifen.“",
			["„Schreibe den Titel schön ordentlich, groß und mit einem Filzstift.“", "„Schreibe den Titel und lass dir dabei Zeit.“"],
			"Mia wusste nicht, welche Seite gemeint ist. „Außen“ beantwortet genau das. Ordentlich und langsam hatte Mia ja vielleicht geschrieben.",
			"Was ist schiefgegangen: das Wie, das Wann oder das Wo?",
		),
	],
};

export const SCHREIBEN: StudioLesson[] = [
	schreibplan,
	erzaehlen,
	weiterschreiben,
	tierbeschreibung,
	brief,
	ueberarbeiten,
	handschrift,
	dokument,
	formular,
	argumentieren,
	aufruf,
	bericht,
	vorgang,
];
