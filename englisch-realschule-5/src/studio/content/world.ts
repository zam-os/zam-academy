// First stop, London: the British Isles, English around us, the classroom
// and the dictionary.
import {
	CAPITALS,
	classroom,
	DESK,
	factMap,
	fourFriends,
	giftBox,
	lightWord,
	SYMBOLS,
} from "../scenes/london";
import type { StudioLesson } from "../types";
import { c, choice, mark, mixer, place, spot, talk, tap, type } from "./make";

const hello: StudioLesson = {
	id: "e5-hello-uk",
	topic: "Begrüßen, vorstellen, Landkarte",
	picture: fourFriends,
	explore: {
		kind: "finds",
		spots: [
			{ id: "maya", x: CAPITALS.london[0], y: CAPITALS.london[1], r: 38, label: "~London", ask: "London:", answer: "Maya sagt *Hello!* Hier ist *England*." },
			{ id: "callum", x: CAPITALS.edinburgh[0], y: CAPITALS.edinburgh[1], r: 38, label: "~Edinburgh", ask: "Edinburgh:", answer: "Callum sagt *Hi everyone!* Hier ist *Scotland*." },
			{ id: "megan", x: CAPITALS.cardiff[0], y: CAPITALS.cardiff[1], r: 38, label: "~Cardiff", ask: "Cardiff:", answer: "Megan sagt *Good morning!* Hier ist *Wales*." },
			{ id: "conor", x: CAPITALS.belfast[0], y: CAPITALS.belfast[1], r: 38, label: "~Belfast", ask: "Belfast:", answer: "Conor sagt *Hi!* Hier ist *Northern Ireland*." },
		],
	},
	finalLook: "maya callum megan conor",
	hook: "Vier Kinder warten auf uns. Tipp auf ihre Städte!",
	found: "Vier Landesteile, vier Hauptstädte. Zusammen sind sie das *United Kingdom*, kurz *UK*.",
	pieces: [
		{
			kind: "text",
			title: "So stellst du dich vor",
			text: "Sag Hallo, deinen Namen, dein Alter und deinen Wohnort. Frag dann zurück: *And you?*",
			chips: [
				[c("plain", "Hello!"), c("subject", "My name is Leo.", "Name")],
				[c("subject", "I’m eleven years old.", "Alter")],
				[c("place", "I live in Munich.", "Wohnort")],
			],
		},
		{
			kind: "text",
			title: "Wie geht’s?",
			text: "Auf *How are you?* antwortest du kurz und fragst gleich zurück. Das ist höflich.",
			chips: [
				[c("verb", "How are you?", "Frage")],
				[c("subject", "I’m fine, thanks. And you?", "Antwort")],
			],
		},
		{
			kind: "text",
			title: "Eine Insel, drei Länder",
			text: "*Great Britain* ist die größte Insel. Auf ihr liegen *England*, *Scotland* und *Wales*.",
			look: "gb",
		},
		{
			kind: "text",
			title: "Das United Kingdom",
			text: "Kommt *Northern Ireland* dazu, heißt der Staat *United Kingdom*. Die *Republic of Ireland* ist ein eigener Staat. Ihre Hauptstadt ist Dublin.",
			look: "uk",
		},
	],
	rounds: [
		talk(
			"Lern Maya kennen",
			"Maya spricht dich an. Wähle die passende Antwort.",
			"maya",
			"leo",
			[
				["Hello! I’m Maya. What’s your name?", [
					["Hi Maya! My name is Leo.", "Genau, Maya fragt nach deinem Namen.", true],
					["I’m fine, thanks.", "Das passt zu *How are you?* Maya fragt nach deinem Namen."],
				]],
				["How are you?", [
					["I’m fine, thanks. And you?", "Höflich: Du antwortest und fragst zurück.", true],
					["I’m eleven years old.", "Das ist dein Alter. Maya fragt, wie es dir geht."],
				]],
				["I’m great! Where are you from?", [
					["I’m from Munich in Germany.", "Jetzt weiß Maya, woher du kommst.", true],
					["I’m from eleven.", "*Where* heißt „wo“. Maya will einen Ort hören."],
				]],
			],
			"Nice to meet you, Leo!",
			"Dein erstes Gespräch auf Englisch: geschafft!",
		),
		place(
			"boxes",
			"Was gehört wohin?",
			"Lege jede Stadt in ihr Land.",
			[
				["gb", "*Great Britain*", "subject"],
				["ni", "*Northern Ireland*", "time"],
				["ie", "*Republic of Ireland*", "owner"],
			],
			[
				["London", "gb", "London ist die Hauptstadt von *England*."],
				["Edinburgh", "gb", "Edinburgh liegt in *Scotland*, im Norden der großen Insel."],
				["Cardiff", "gb", "Cardiff ist die Hauptstadt von *Wales*."],
				["Belfast", "ni", "Conor wohnt in Belfast. Schau auf seine Insel."],
				["Dublin", "ie", "Dublin gehört nicht zum *UK*. Es ist die Hauptstadt des Nachbarstaats."],
			],
			"Alles richtig sortiert. *Great Britain* und *Northern Ireland* bilden das *UK*.",
		),
		spot(
			"Fahr mit dem Finger",
			"Lies den Auftrag und tipp auf die richtige Stadt.",
			"0",
			[
				["london", ...CAPITALS.london, "London", 40],
				["edinburgh", ...CAPITALS.edinburgh, "Edinburgh", 40],
				["cardiff", ...CAPITALS.cardiff, "Cardiff", 34],
				["belfast", ...CAPITALS.belfast, "Belfast", 28],
				["dublin", ...CAPITALS.dublin, "Dublin", 28],
			],
			[
				["Go to the capital of Scotland.", "edinburgh", "Schottland liegt ganz im Norden der großen Insel."],
				["Go to the capital of Wales.", "cardiff", "Wales liegt im Westen, links von England."],
				["Go to Belfast in Northern Ireland.", "belfast", "*Northern Ireland* ist der Nordosten der linken Insel."],
				["Go to the capital of the Republic of Ireland.", "dublin", "Die Republik Irland liegt auf der linken Insel, im Süden."],
				["Go to the capital of England.", "london", "England liegt im Südosten der großen Insel."],
			],
			"Fünf Hauptstädte gefunden. Du kennst dich aus!",
		),
	],
	tips: [
		"Welcher Teil der irischen Insel gehört zum *UK*?",
		"Callum wohnt dort. Seine Stadt beginnt mit E.",
		"Megan wohnt dort. Ihre Stadt beginnt mit C.",
		"Das Wort heißt auf Deutsch „Königreich“.",
	],
	transfer: [
		choice(
			"t1",
			"Ein Kind sagt: *I live in Dublin.* In welchem Staat wohnt es?",
			"the Republic of Ireland",
			[
				["the United Kingdom", "Dublin liegt südlich der Grenze auf der irischen Insel."],
				["Northern Ireland", "Dort ist Belfast die Hauptstadt, nicht Dublin."],
			],
			"Dublin ist die Hauptstadt der *Republic of Ireland*.",
		),
		tap(
			"t2",
			"In dieser Vorstellung stimmt ein Satz nicht. Tipp ihn an.",
			["Hi! I’m Megan.", "I live in Cardiff.", "Cardiff is the capital of Scotland.", "We speak English and Welsh."],
			[2],
			"Cardiff ist die Hauptstadt von *Wales*.",
		),
		type(
			"t3",
			"Ergänze die höfliche Gegenfrage: *I’m fine, thanks. And ___?*",
			["you", "and you"],
			"Mit *And you?* fragst du zurück.",
		),
		choice(
			"t4",
			"Was ist größer: *Great Britain* oder das *United Kingdom*?",
			"the United Kingdom",
			[
				["Great Britain", "Zum *UK* kommt noch *Northern Ireland* dazu."],
				["~Beides ist gleich.", "Zähle nach: drei Landesteile oder vier?"],
			],
			"Das *UK* hat einen Landesteil mehr: *Northern Ireland*.",
		),
	],
	again: "Die vier Vorstellungen noch einmal lesen",
	jobs: [
		"Stell dich Maya und Callum vor: Name, Alter, Wohnort und Reiseziel.",
		"Dublin und Belfast in England? Berichtige das höflich in drei Sätzen.",
	],
	starts: ["Hello …", "My name is …", "I live in …", "I would like to visit …"],
	card: "Hello from London! We’ve got four new friends.",
};

const facts: StudioLesson = {
	id: "e5-uk-ireland-map",
	topic: "Sachtexte gezielt durchsuchen",
	picture: factMap,
	explore: {
		kind: "choose",
		options: [
			{ text: "river", say: "Ein Fluss? Zeile 1: London liegt an der Themse, *the River Thames*." },
			{ text: "lochs", say: "Zeile 2: *Lochs* sind Seen. Schottland ist berühmt dafür." },
			{ text: "dragon", say: "Zeile 3: Der rote Drache ist auf der Flagge von Wales." },
			{ text: "pound", say: "Zeile 4: In Nordirland zahlt man mit dem Pfund, £." },
			{ text: "euro", say: "Zeile 5: In der Republik Irland zahlt man mit dem Euro, €." },
		],
	},
	finalLook: "3",
	hook: "Such dir ein Wort aus. Wo im Steckbrief steht etwas dazu?",
	found: "Du hast nicht alles gelesen und doch alles gefunden. Das heißt *scanning*.",
	pieces: [
		{
			kind: "text",
			title: "Erst überfliegen",
			text: "Lies zuerst Überschrift und Zeilenanfänge. Dann weißt du, worum es geht. Unbekannte Wörter dürfen stehen bleiben.",
			chips: [[c("subject", "skimming", "überfliegen")], [c("plain", "Fact file: Around the British Isles")]],
		},
		{
			kind: "text",
			title: "Dann gezielt suchen",
			text: "Du brauchst eine bestimmte Information? Lass die Augen nach Namen, Zahlen und Zeichen suchen.",
			chips: [[c("verb", "scanning", "gezielt suchen")], [c("time", "57 million", "Zahl"), c("place", "River Thames", "Name"), c("object", "£", "Zeichen")]],
		},
		{
			kind: "text",
			title: "Zwei Währungen",
			text: "Im ganzen *UK* zahlt man mit Pfund, auch in Nordirland. In der Republik Irland zahlt man wie bei uns mit dem Euro.",
			chips: [[c("object", "pound (£)", "UK"), c("owner", "euro (€)", "Republic of Ireland")]],
		},
		{
			kind: "text",
			title: "Berühmte Zeichen",
			text: "Wales hat den roten Drachen, Irland das Kleeblatt (*shamrock*). Schottland ist bekannt für die *Highlands* und seine Seen.",
			look: "3",
		},
	],
	rounds: [
		spot(
			"Finde die Zeichen",
			"Lies den Auftrag und tipp in die Karte.",
			"0",
			(["river", "lochs", "dragon", "pound", "shamrock"] as const).map((id) => [
				id,
				SYMBOLS[id][0] - 260,
				SYMBOLS[id][1],
				{ river: "~Brücke am Fluss", lochs: "~See in den Bergen", dragon: "~roter Drache", pound: "~Münze mit £", shamrock: "~Kleeblatt" }[id],
				40,
			]),
			[
				["Find the red dragon.", "dragon", "*Dragon* klingt fast wie „Drache“."],
				["Find the famous river in London.", "river", "London liegt im Südosten. Such die Brücke."],
				["Find the green shamrock.", "shamrock", "*Green* ist die Farbe. Das Kleeblatt wächst in Irland."],
				["Find a Scottish loch.", "lochs", "Ein *loch* ist ein See. Schau nach Schottland."],
				["Find the coin with the pound sign.", "pound", "Das Zeichen für Pfund ist £."],
			],
			"Alle Zeichen gefunden. Dein Blick ist geschult!",
		),
		place(
			"boxes",
			"£ oder €?",
			"Womit bezahlst du in diesen Städten?",
			[
				["pound", "*pound* (£)", "object"],
				["euro", "*euro* (€)", "owner"],
			],
			[
				["London", "pound", "London ist die Hauptstadt von England, also im *UK*."],
				["Cardiff", "pound", "Wales gehört zum *UK*."],
				["Belfast", "pound", "Nordirland gehört zum *UK*, auch wenn es auf der irischen Insel liegt."],
				["Glasgow", "pound", "Glasgow ist die größte Stadt Schottlands."],
				["Dublin", "euro", "Die Republik Irland ist in der EU und zahlt mit dem Euro."],
				["Munich", "euro", "München liegt in Deutschland. Womit bezahlst du zu Hause?"],
			],
			"Dein Geldbeutel ist gepackt: Pfund fürs *UK*, Euro für Dublin.",
		),
		mark(
			"text",
			"Scanne den Text",
			"Tipp nur auf die vier Hauptstädte.",
			[
				["England:", "Das ist der Name des Landesteils, keine Stadt."],
				["Capital", "*Capital* heißt Hauptstadt. Der Name folgt gleich."],
				["London", "Hauptstadt von England.", true],
				["on the River Thames.", "Das ist ein Fluss."],
				["Scotland: Capital", "Der Name der Stadt steht gleich dahinter."],
				["Edinburgh;", "Hauptstadt von Schottland.", true],
				["largest city Glasgow.", "*Largest city* heißt größte Stadt. Die Hauptstadt ist sie nicht."],
				["Wales: Capital", "Der Name der Stadt steht gleich dahinter."],
				["Cardiff.", "Hauptstadt von Wales.", true],
				["Republic of Ireland: Capital", "Der Name der Stadt steht gleich dahinter."],
				["Dublin.", "Hauptstadt der Republik Irland.", true],
			],
			"Vier Treffer. Das Wort *capital* hat dich hingeführt.",
		),
	],
	tips: [
		"Such in der letzten Zeile das Zeichen für das Geld.",
		"Such in der Zeile England nach *River*.",
		"Such in der Zeile Wales nach *flag*.",
		"Such in der Zeile Scotland nach *largest city*.",
	],
	transfer: [
		choice(
			"t1",
			"Du kaufst in Belfast ein Eis. Womit bezahlst du?",
			"pounds",
			[
				["euros", "Belfast liegt in Nordirland, und das gehört zum *UK*."],
				["dollars", "Dollar gibt es in den USA."],
			],
			"Nordirland gehört zum *UK*. Dort gilt das Pfund.",
		),
		tap(
			"t2",
			"Welche zwei Stellen helfen bei der Frage: *How many people live in England?* Tipp sie an.",
			["England:", "Capital London", "on the River Thames.", "About 57 million people", "live in England."],
			[0, 3],
			"Der Name führt dich zur Zeile, die Zahl gibt die Antwort.",
		),
		choice(
			"t3",
			"Auf einem Straßenschild stehen zwei Sprachen. In welchem Landesteil bist du wahrscheinlich?",
			"Wales",
			[
				["England", "Im Steckbrief steht das bei einem anderen Landesteil."],
				["Germany", "Wir suchen auf den Britischen Inseln."],
			],
			"In Wales sind die Schilder auf Walisisch und Englisch.",
		),
		type(
			"t4",
			"Im Text steht *lochs (lakes)*. Was ist ein *loch* auf Deutsch?",
			["See", "ein See", "der See", "Seen"],
			"Die Klammer erklärt es: *lakes* sind Seen.",
		),
	],
	again: "Den Steckbrief noch einmal lesen",
	jobs: [
		"Schreib eine Quizkarte: je eine Tatsache zu England, Wales und Irland.",
		"Von Cardiff nach Dublin: Welche Länder, welches Geld? Schreib drei bis vier Sätze.",
	],
	starts: ["London is …", "The Welsh flag shows …", "The Republic of Ireland has …"],
	card: "Look, a red dragon! Greetings from Wales.",
};

const around: StudioLesson = {
	id: "e5-world-language",
	topic: "Englisch im Alltag, falsche Freunde",
	picture: giftBox,
	explore: {
		kind: "choose",
		options: [
			{ text: "~Gift", say: "Hilfe! Zum Glück nicht: Das deutsche „Gift“ heißt auf Englisch *poison*." },
			{ text: "~ein Geschenk", say: "Ja! Eine Trinkflasche und etwas Gesundes. *Gift* heißt Geschenk." },
			{ text: "~eine Eintrittskarte", say: "Nein. *Free* heißt hier kostenlos, bezahlen musst du nichts." },
		],
	},
	finalLook: "2",
	hook: "Meine Tante erschrickt: *A free gift?* Was ist wohl in dem Paket?",
	found: "*Gift* sieht aus wie ein deutsches Wort und bedeutet etwas anderes. So ein Wort heißt *false friend*.",
	pieces: [
		{
			kind: "text",
			title: "Englisch ist überall",
			text: "Viele deutsche Wörter kommen aus dem Englischen. Du kennst also schon mehr, als du denkst.",
			chips: [[c("object", "skateboard"), c("object", "team")], [c("object", "snack"), c("object", "ticket")]],
		},
		{
			kind: "text",
			title: "Eine Weltsprache",
			text: "Im Club treffen sich Kinder aus Deutschland, Spanien und Polen. Sie verstehen sich, weil alle Englisch sprechen.",
			chips: [[c("subject", "world language", "Weltsprache")]],
		},
		{
			kind: "text",
			title: "Falsche Freunde",
			text: "Manche Wörter täuschen. Prüfe, ob die Bedeutung in den Satz passt.",
			chips: [
				[c("object", "gift"), c("plain", "~Geschenk", "nicht Gift")],
				[c("object", "become"), c("plain", "~werden", "nicht bekommen")],
			],
		},
		{
			kind: "text",
			title: "Weitersagen statt übersetzen",
			text: "Erklär deiner Tante nur, was sie wissen muss: wann, wo, was und wer. Sag es in normalem Deutsch. Das heißt Mediation.",
			chips: [
				[c("time", "9.30 a.m.", "wann?"), c("place", "front desk", "wo?")],
				[c("subject", "student guides", "wer?")],
			],
		},
	],
	rounds: [
		place(
			"rows",
			"Wahre Bedeutung",
			"Welches deutsche Wort passt wirklich?",
			[
				["gift", "*gift*", "object"],
				["poison", "*poison*", "object"],
				["become", "*become*", "verb"],
				["get", "*get*", "verb"],
			],
			[
				["~Geschenk", "gift", "Denk an das Paket im Club."],
				["~Gift", "poison", "Das deutsche „Gift“ steckt im anderen Wort mit P."],
				["~werden", "become", "*I want to become a vet.* Ich will Tierärztin werden."],
				["~bekommen", "get", "*Every visitor gets a gift.* Was passiert da?"],
			],
			"Die falschen Freunde sind entlarvt.",
		),
		mark(
			"notes",
			"Was muss sie wissen?",
			"Deine Tante fragt: Wann, wo, was ist kostenlos und wer hilft? Tipp vier Stellen an.",
			[
				["Welcome to our International Exchange Day!", "Schön, aber es beantwortet keine Frage deiner Tante."],
				["Name badge at the front desk", "Da steht, wo.", true],
				["between 9.30 a.m. and 10.00 a.m.", "Da steht, wann.", true],
				["Our guests come from Germany, Spain and Poland.", "Interessant, aber danach hat sie nicht gefragt."],
				["Free gift: a water bottle and a healthy snack", "Da steht, was kostenlos ist.", true],
				["Ask our student guides in the blue T-shirts!", "Da steht, wer hilft.", true],
			],
			"Vier Fragen, vier Antworten. Den Rest darfst du weglassen.",
		),
		mixer(
			"Sag es auf Deutsch",
			"Wähle, was deine Tante sofort versteht.",
			null,
			[
				["Pick up your name badge at the front desk.", [
					["~Hol dein Namensschild vorne am Empfang.", "Klar und natürlich gesagt.", true],
					["~Picke auf deinen Namen an der Fronttheke.", "Wort für Wort klingt es seltsam. Was soll sie tun?"],
				]],
				["Every visitor gets a free gift.", [
					["~Jeder bekommt ein Geschenk.", "Genau, und es kostet nichts.", true],
					["~Jeder wird vergiftet.", "Hier hat dich ein falscher Freund erwischt."],
				]],
				["Ask our student guides!", [
					["~Frag die Helfer in den blauen T-Shirts.", "So findet sie die richtigen Leute.", true],
					["~Frage unsere studierenden Reiseführer.", "Es sind Jugendliche, die im Club helfen."],
				]],
			],
			"Deine Tante weiß Bescheid. Das war Mediation!",
		),
	],
	tips: [
		"Denk an das Paket im Bild.",
		"Such im Aushang nach *badge*. Wie heißt der Tisch?",
		"Lies die letzte Zeile: Welche T-Shirts tragen die Helfer?",
		"Such nach *free water …*",
	],
	transfer: [
		choice(
			"t1",
			"*My sister wants to become a vet.* Was möchte sie?",
			"~Sie möchte Tierärztin werden.",
			[
				["~Sie möchte ein Tier bekommen.", "*Become* ist ein falscher Freund. Es heißt nicht bekommen."],
				["~Sie möchte zum Tierarzt gehen.", "*Go to* steht nicht im Satz."],
			],
			"*Become* heißt werden.",
		),
		tap(
			"t2",
			"Tipp das englische Wort an, das hier *bekommen* heißt.",
			["Every", "visitor", "gets", "a", "free", "water", "bottle."],
			[2],
			"*Get* heißt bekommen.",
		),
		choice(
			"t3",
			"Dein Opa fragt: „Kostet das Essen etwas?“ Auf dem Schild steht: *free snack at lunchtime.* Was sagst du?",
			"~Nein, mittags gibt es kostenlos eine Kleinigkeit.",
			[
				["~Ja, der freie Snack ist zur Mittagszeit.", "Beantworte seine Frage: Was bedeutet *free* hier?"],
				["~Du musst selbst etwas mitbringen.", "Das steht nicht auf dem Schild."],
			],
			"Du beantwortest seine Frage und sagst das Wichtigste.",
		),
		type(
			"t4",
			"Wie heißt „Geschenk“ auf Englisch? Schreib ein Wort.",
			["gift", "present", "a gift", "a present"],
			"*Gift* und *present* passen beide.",
		),
	],
	again: "Den Aushang noch einmal lesen",
	jobs: ["", "Wo begegnet dir Englisch? Schreib drei bis vier Sätze."],
	starts: ["~Wir holen …", "~Mittags bekommt …", "~Bei Fragen …"],
	card: "A free gift in Manchester! Don’t worry, it isn’t poison.",
};

const phrases: StudioLesson = {
	id: "e5-classroom-phrases",
	topic: "Hören und sprechen im Unterricht",
	picture: classroom,
	explore: {
		kind: "finds",
		spots: [
			{ id: "ruler", x: DESK.ruler[0], y: DESK.ruler[1], label: "~langes gelbes Ding", ask: "What’s this?", answer: "*It’s a ruler.*" },
			{ id: "sharpener", x: DESK.sharpener[0], y: DESK.sharpener[1], label: "~kleines graues Ding", ask: "And this?", answer: "*It’s a sharpener.*" },
			{ id: "pen", x: DESK.pen[0], y: DESK.pen[1] + 6, label: "~grüner Stift", ask: "And this?", answer: "*It’s a green pen.*" },
			{ id: "book", x: DESK.book[0], y: DESK.book[1], label: "~rotes Buch", ask: "And this?", answer: "*It’s a book.*" },
			{ id: "bag", x: DESK.bag[0], y: DESK.bag[1], label: "~blaue Tasche", ask: "And this?", answer: "*It’s a bag.*" },
		],
	},
	finalLook: "sharpener",
	hook: "Wie heißt das auf Englisch? Tipp die Dinge an und frag Mr Evans.",
	found: "Mit einer Frage kommst du immer weiter: *What’s this in English, please?*",
	pieces: [
		{
			kind: "text",
			title: "Sätze, die dich retten",
			text: "Du kennst ein Wort nicht? Bleib beim Englischen und frag nach.",
			chips: [
				[c("verb", "What’s this in English, please?")],
				[c("verb", "How do you spell that?", "Schreibweise")],
			],
		},
		{
			kind: "text",
			title: "Zu schnell, zu leise?",
			text: "Bitte um Wiederholung. Das darfst du jederzeit, auch bei der Lehrkraft.",
			chips: [
				[c("verb", "Can you repeat that, please?")],
				[c("verb", "Can you speak more slowly, please?")],
			],
		},
		{
			kind: "text",
			title: "Zweimal hören",
			text: "Beim ersten Mal: Wer spricht, und worum geht es? Beim zweiten Mal: Welche Seite, welches Wort, welche Hausaufgabe?",
			chips: [[c("subject", "gist", "Hauptaussage"), c("time", "details", "Einzelheiten")]],
		},
		{
			kind: "listen",
			title: "Hör in die Klasse hinein",
			text: "Mr Evans, Jonas und Lena sind im Klassenzimmer. Welches Wort lernt Jonas?",
		},
	],
	rounds: [
		spot(
			"Mr Evans sagt …",
			"Was brauchst du? Tipp es an.",
			"0",
			[
				["ruler", ...DESK.ruler, "~langes gelbes Ding", 50],
				["sharpener", ...DESK.sharpener, "~kleines graues Ding", 46],
				["pen", DESK.pen[0], DESK.pen[1] + 6, "~grüner Stift", 50],
				["book", ...DESK.book, "~rotes Buch", 50],
				["bag", ...DESK.bag, "~blaue Tasche", 56],
			],
			[
				["Open your English book, please.", "book", "*Book* klingt fast wie „Buch“."],
				["Put your bag under the desk.", "bag", "Eine *bag* ist eine Tasche."],
				["Take your green pen.", "pen", "*Pen* ist der Stift, *green* die Farbe."],
				["Draw a line with your ruler.", "ruler", "Womit ziehst du eine gerade Linie?"],
				["Your pencil is broken. Use the sharpener.", "sharpener", "Der Bleistift ist abgebrochen. Was hilft?"],
			],
			"Du verstehst jede Ansage. Mr Evans staunt!",
		),
		place(
			"rows",
			"Welcher Satz hilft?",
			"Lege zu jeder Lage den passenden Satz.",
			[
				["word", "Du kennst das Wort nicht.", "object"],
				["spell", "Du weißt nicht, wie man es schreibt.", "object"],
				["again", "Du hast es nicht gehört.", "object"],
				["slow", "Es geht dir zu schnell.", "object"],
			],
			[
				["What’s this in English, please?", "word", "Du zeigst auf etwas und fragst nach dem englischen Wort."],
				["How do you spell that?", "spell", "*Spell* heißt buchstabieren."],
				["Can you repeat that, please?", "again", "*Repeat* heißt wiederholen."],
				["Can you speak more slowly, please?", "slow", "In *slowly* steckt *slow*, langsam."],
			],
			"Vier Rettungssätze sind einsatzbereit.",
		),
		talk(
			"Vierzehn oder vierzig?",
			"Du bist Lena. Frag nach!",
			"evans",
			"lena",
			[
				["Open your books at page fourteen, please.", [
					["Can you repeat the page number, please?", "So fragst du höflich nach.", true],
					["Was? Noch mal!", "Bleib beim Englischen und sag *please*."],
				]],
				["It’s page fourteen – one, four.", [
					["Thank you, Mr Evans!", "Genau, jetzt ist alles klar.", true],
					["Here you are!", "Das sagst du, wenn du jemandem etwas gibst."],
				]],
				["Look at the picture. Any questions?", [
					["What’s this in English, please?", "Mit diesem Satz lernst du neue Wörter.", true],
					["How old is this, please?", "*How old* fragt nach dem Alter."],
				]],
			],
			"That’s a sharpener. Good question, Lena!",
			"Du hast den ganzen Dialog auf Englisch geschafft.",
		),
	],
	tips: [
		"Du zeigst auf ein Ding und willst sein englisches Wort wissen.",
		"Mr Evans sagt: *one, four*.",
		"Damit spitzt du einen Bleistift.",
		"Das Wort heißt „wiederholen“ und beginnt mit R.",
	],
	transfer: [
		choice(
			"t1",
			"Du hast deinen Stift vergessen. Wie fragst du Jonas?",
			"Can I borrow your pen, please?",
			[
				["Can you spell your pen, please?", "*Spell* heißt buchstabieren."],
				["Give me pen!", "Das klingt unhöflich. Es fehlt eine Bitte."],
			],
			"*Borrow* heißt ausleihen, und *please* macht es höflich.",
		),
		choice(
			"t2",
			"Du kommst zu spät. Was sagst du zuerst?",
			"Excuse me. Sorry I’m late.",
			[
				["Here you are!", "Das passt, wenn du etwas überreichst."],
				["Good night, Mr Evans!", "*Good night* sagst du vor dem Schlafen."],
			],
			"So macht es auch Jonas im Dialog.",
		),
		tap(
			"t3",
			"Mr Evans gibt Hausaufgaben auf. Tipp die beiden Aufgaben an.",
			["For homework,", "please learn the classroom phrases", "on page fifteen", "and finish exercise four."],
			[1, 3],
			"Die Tätigkeiten stecken in *learn* und *finish*.",
		),
		type(
			"t4",
			"Mr Evans buchstabiert: *R-U-L-E-R.* Schreib das Wort.",
			["ruler", "a ruler"],
			"*A ruler* ist ein Lineal.",
		),
	],
	again: "Den Dialog noch einmal lesen",
	jobs: [
		"Schreib ein kurzes Klassengespräch mit vier Zeilen.",
		"Ein neues Kind traut sich nicht. Gib vier Tipps auf Englisch.",
	],
	starts: ["Excuse me, …", "What’s this in English, please?", "How do you spell …", "Here you are!"],
	card: "New word today: sharpener. S-H-A-R-P-E-N-E-R!",
};

const dictionary: StudioLesson = {
	id: "e5-dictionary-skills",
	topic: "Wörterbuch richtig benutzen",
	picture: lightWord,
	explore: {
		kind: "choose",
		options: [
			{ text: "Turn on the light.", say: "Hier ist *light* ein Nomen: die Lampe, das Licht." },
			{ text: "a light blue jacket", say: "Vor einer Farbe heißt *light* „hell“: eine hellblaue Jacke." },
			{ text: "This bag is light.", say: "Und hier ist die Tasche „leicht“. Leo hebt sie mit einer Hand." },
		],
	},
	finalLook: "3",
	hook: "Ein Wort, drei Bedeutungen? Probier alle drei Sätze aus.",
	found: "Dreimal *light*, dreimal etwas anderes. Erst der ganze Satz verrät dir die richtige Bedeutung.",
	pieces: [
		{
			kind: "text",
			title: "Das Alphabet hilft",
			text: "Ist der erste Buchstabe gleich, zählt der zweite. Ist auch der gleich, zählt der dritte.",
			chips: [[c("subject", "bat"), c("subject", "beach"), c("subject", "bear")]],
		},
		{
			kind: "text",
			title: "Such die Grundform",
			text: "Verben stehen in der Grundform im Wörterbuch. Lass die Endung weg.",
			chips: [[c("verb", "watches", "im Text"), c("verb", "watch", "im Wörterbuch")]],
		},
		{
			kind: "text",
			title: "Kleine Kürzel",
			text: "Hinter dem Wort steht die Lautschrift. Danach zeigt ein Kürzel die Wortart.",
			chips: [
				[c("subject", "n", "noun, Nomen"), c("verb", "v", "verb, Verb")],
				[c("owner", "adj", "adjective, Adjektiv")],
			],
		},
		{
			kind: "text",
			title: "Noch ein Doppelwort",
			text: "Auch *watch* kann zweierlei sein: ein Ding, das du trägst, oder etwas, das du tust.",
			look: "4",
		},
	],
	rounds: [
		place(
			"steps",
			"Wer steht zuerst?",
			"Ordne die Wörter wie im Wörterbuch.",
			[
				["w1", "1", "subject"],
				["w2", "2", "subject"],
				["w3", "3", "subject"],
				["w4", "4", "subject"],
				["w5", "5", "subject"],
			],
			[
				["bat", "w1", "B-a kommt vor allen Wörtern mit b-e und b-i."],
				["beach", "w2", "Vergleiche *beach* und *bear*: c kommt vor r."],
				["bear", "w3", "B-e-a kommt vor b-e-d."],
				["bed", "w4", "B-e kommt vor b-i, aber d kommt nach a."],
				["bike", "w5", "Der zweite Buchstabe ist ein i."],
			],
			"Perfekte Reihenfolge! So findest du jedes Wort.",
		),
		place(
			"boxes",
			"Welche Wortart?",
			"Schau auf *watch* und *light*. Wohin gehört der Satz?",
			[
				["n", "Nomen (*n*)", "subject"],
				["v", "Verb (*v*)", "verb"],
				["adj", "Adjektiv (*adj*)", "owner"],
			],
			[
				["My new watch is waterproof.", "n", "*My new …* Da folgt ein Ding, das du tragen kannst."],
				["Watch the birds!", "v", "Hier sollst du etwas tun."],
				["We watch a film on Friday.", "v", "Was tun wir am Freitag?"],
				["Turn off the light.", "n", "*The* steht vor einem Nomen."],
				["This bag is very light.", "adj", "Wie ist die Tasche?"],
				["a light blue jacket", "adj", "Wie blau ist die Jacke?"],
			],
			"Die Wortart stimmt. Jetzt findest du den richtigen Eintrag.",
		),
		mixer(
			"Übersetze mit Köpfchen",
			"Welche Bedeutung passt in den Satz?",
			null,
			[
				["Please turn on the light.", [
					["~Licht", "Man kann es einschalten.", true],
					["~leicht", "Kann man „leicht“ einschalten?"],
					["~hell", "Nach *the* folgt hier ein Nomen."],
				]],
				["She’s wearing a light green T-shirt.", [
					["~hell", "Vor einer Farbe heißt es hell.", true],
					["~Lampe", "Eine Lampe grünes T-Shirt? Das ergibt keinen Sinn."],
					["~leicht", "Achte auf das Wort dahinter: eine Farbe."],
				]],
				["I can carry this box. It’s light.", [
					["~leicht", "Deshalb kannst du sie tragen.", true],
					["~hell", "Kannst du sie tragen, weil sie hell ist?"],
					["~Licht", "Hier wird beschrieben, wie die Kiste ist."],
				]],
			],
			"Dreimal richtig nachgedacht statt blind abgeschrieben.",
		),
	],
	tips: [
		"Es beschreibt, wie etwas ist.",
		"Vergleiche den zweiten Buchstaben: a oder e?",
		"Vor dem Wort steht *my new*. Welche Wortart folgt darauf?",
		"Die Kiste lässt sich mit einer Hand tragen. Wie ist sie also?",
	],
	transfer: [
		choice(
			"t1",
			"Im Text steht *He watches TV.* Welches Wort schlägst du nach?",
			"watch",
			[
				["watches", "Im Wörterbuch steht die Grundform ohne Endung."],
				["he", "Das kennst du schon. Welches Wort ist das Verb?"],
			],
			"Verben stehen in der Grundform im Wörterbuch.",
		),
		type(
			"t2",
			"Welches Wort steht zuerst: *home*, *hobby* oder *horse*?",
			["hobby"],
			"h-o-b kommt vor h-o-m und h-o-r.",
		),
		tap(
			"t3",
			"Tipp das Wort an, das hier ein Verb ist.",
			["My", "watch", "is", "broken,", "but", "we", "can", "watch", "the", "clock."],
			[7],
			"Hinter *can* steht ein Verb. Das erste *watch* ist die Uhr.",
		),
		choice(
			"t4",
			"Wie heißt *a light blue bag* auf Deutsch?",
			"~eine hellblaue Tasche",
			[
				["~eine Lampe blaue Tasche", "Prüfe die Wortart: *light* steht vor einer Farbe."],
				["~eine leichte blaue Tasche", "Direkt vor einer Farbe heißt *light* „hell“."],
			],
			"*Light* vor einer Farbe heißt hell.",
		),
	],
	again: "Die Einträge noch einmal lesen",
	jobs: [
		"Schreib vier Sätze: *watch* und *light*, je zweimal verschieden.",
		"„Eine Lampe blaue Tasche“? Erkläre den Fehler in drei Sätzen.",
	],
	starts: ["My watch …", "I watch …", "The light …", "This bag is …"],
	card: "One little word, three meanings. My bag is so light!",
};

export const WORLD: StudioLesson[] = [hello, facts, around, phrases, dictionary];
