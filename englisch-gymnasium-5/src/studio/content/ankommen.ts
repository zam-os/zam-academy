// First stop, York: greetings, classroom talk, numbers and dates, the clock,
// and English as a world language.
import {
	arrivals,
	calendar,
	classroom,
	clockFace,
	dial,
	HALL,
	meeting,
	ORDINALS,
	TEAROOM,
} from "../scenes/york";
import type { Control, StudioLesson } from "../types";
import { c, choice, mark, mixer, place, spot, talk, tap, tune, type } from "./make";

const hello: StudioLesson = {
	id: "e5-hello",
	topic: "Begrüßen und höflich antworten",
	picture: meeting,
	explore: {
		kind: "choose",
		options: [
			{ text: "Mrs Taylor", say: "*Hello, Mrs Taylor.* Sie ist erwachsen, also sagst du ihren Namen dazu.", at: [TEAROOM.taylor[0], TEAROOM.taylor[1], 72] },
			{ text: "Sam", say: "*Hi, Sam!* Unter Freunden reicht das kurze *Hi*.", at: [TEAROOM.sam[0], TEAROOM.sam[1], 72] },
			{ text: "~die Kekse", say: "Sam bietet etwas an. Mia sagt nicht nur ja, sondern *Yes, please*.", at: [TEAROOM.biscuits[0], TEAROOM.biscuits[1] - 14, 52] },
			{ text: "~die Uhr", say: "Zeit zu gehen: *Goodbye!* Zu Sam passt auch das kurze *Bye!*", at: [TEAROOM.clock[0], TEAROOM.clock[1], 48] },
		],
	},
	finalLook: "2",
	hook: "Mia kommt in die Teestube. Tipp die Personen und die Dinge an. Was sagt sie?",
	found: "*Hello* mit Namen für Erwachsene, *Hi* für Freunde. Zum Angebot gehört *please* oder *thank you*.",
	pieces: [
		{
			kind: "text",
			title: "Mit wem sprichst du?",
			look: "1",
			text: "*Hello* passt immer. Bei Erwachsenen nennst du den Namen dazu. *Hi* ist locker und gehört zu Freunden.",
			chips: [[c("subject", "Hello, Mrs Taylor.", "erwachsen")], [c("object", "Hi, Sam!", "befreundet")]],
		},
		{
			kind: "text",
			title: "Sich vorstellen",
			text: "Erst dein Name, dann ein freundlicher Satz. Auf *How are you?* antwortest du und fragst zurück.",
			chips: [
				[c("subject", "I am Mia."), c("plain", "Nice to meet you.")],
				[c("helper", "How are you?"), c("plain", "I am fine, thanks. And you?")],
			],
		},
		{
			kind: "text",
			title: "Ein ganzes Ja, ein ganzes Nein",
			look: "3",
			text: "Auf ein Angebot antwortest du mit einer festen Formel. Ein bloßes *Yes* oder *No* klingt schnell unhöflich.",
			chips: [[c("object", "Yes, please."), c("owner", "No, thank you.")]],
		},
		{
			kind: "text",
			title: "Tschüss sagen",
			look: "4",
			text: "*Goodbye* passt immer. Unter Freunden sagst du kurz *Bye*.",
			chips: [[c("subject", "Goodbye, Mrs Taylor."), c("object", "Bye, Sam!")]],
		},
	],
	rounds: [
		place(
			"boxes",
			"Wann sagst du das?",
			"Sortiere die Karten.",
			[
				["hi", "Begrüßung", "subject"],
				["bye", "Abschied", "time"],
				["offer", "Antwort auf ein Angebot", "object"],
			],
			[
				["Hello!", "hi", "Damit beginnt ein Gespräch."],
				["Good morning!", "hi", "So grüßt du am Morgen, wenn du ankommst."],
				["Hi!", "hi", "So begrüßt du Freunde."],
				["Goodbye!", "bye", "Das steckt schon im Wort *bye*."],
				["Bye!", "bye", "Das kurze Tschüss unter Freunden."],
				["Yes, please.", "offer", "So nimmst du den Keks."],
				["No, thank you.", "offer", "So lehnst du den Keks freundlich ab."],
			],
			"Sieben Formeln, alle am richtigen Platz.",
		),
		talk(
			"Tee mit Mrs Taylor",
			"Du bist Mia. Wähle die passende Antwort.",
			"taylor",
			"mia",
			[
				["Good morning!", [
					["Hello, Mrs Taylor. I am Mia.", "Name und Vorstellung: ein guter Anfang.", true],
					["Hi, Taylor! Bye!", "Ohne *Mrs* klingt es frech, und *Bye* ist schon der Abschied."],
				]],
				["Nice to meet you, Mia. How are you?", [
					["I am fine, thanks. And you?", "Du antwortest und fragst zurück.", true],
					["I am Mia, thanks.", "Sie fragt, wie es dir geht. Deinen Namen kennt sie schon."],
				]],
				["I am fine too. Would you like a biscuit?", [
					["Yes, please. Thank you.", "So nimmst du höflich an.", true],
					["Yes, goodbye.", "*Goodbye* sagst du erst beim Gehen."],
				]],
			],
			"Here you are, Mia!",
			"Höflich begrüßt, höflich geantwortet, Keks bekommen!",
		),
		mark(
			"chat",
			"Was klingt schief?",
			"In zwei Gesprächen passt etwas nicht zusammen. Tipp sie an.",
			[
				["Would you like a biscuit? – No, thank you.", "Ein freundliches Nein. Das passt."],
				["Hello, Mrs Taylor. – Goodbye, Mia. How are you?", "*Goodbye* beendet das Gespräch. Eine Begrüßung klingt anders.", true],
				["How are you? – I am fine, thanks. And you?", "Antwort und Gegenfrage: Das passt."],
				["Would you like a biscuit? – Hi, please.", "*Hi* ist ein Gruß. Hier fehlt *Yes*.", true],
				["Hi, Sam! – Hi, Mia!", "Zwei Freunde begrüßen sich. Das passt."],
			],
			"Dein Ohr erkennt, was zusammenpasst.",
		),
	],
	tips: [
		"Sie ist erwachsen und du triffst sie gerade erst.",
		"Damit beginnst du ein Gespräch. Das Wort fängt mit H an.",
		"Es ist das Gegenteil von *yes*.",
	],
	slips: [
		"Hier stecken Begrüßung und Abschied in einem Satz.",
		"So lehnst du ein Angebot ab. Außerdem steht Mrs Taylor vor dir.",
	],
	transfer: [
		choice(
			"t1",
			"Deine Gastmutter fragt: *Would you like some tea?* Du magst keinen Tee. Was sagst du?",
			"No, thank you.",
			[
				["No!", "Das klingt schroff. Hier fehlt der höfliche Teil."],
				["Yes, please.", "Dann bekommst du Tee."],
			],
			"*No, thank you* lehnt freundlich ab.",
		),
		tap(
			"t2",
			"Tom stellt sich vor. Welcher Teil passt nicht?",
			["Goodbye,", "Mrs Taylor.", "I am Tom.", "Nice to meet you."],
			[0],
			"Am Anfang steht *Hello*. *Goodbye* ist ein Abschied.",
		),
		type(
			"t3",
			"Sam fragt: *How are you?* Ergänze: *I am ___, thanks. And you?*",
			["fine", "good", "well", "very well"],
			"*I am fine, thanks* ist die übliche Antwort.",
		),
		choice(
			"t4",
			"Wer spricht hier wohl? *Hi, Tom! – Hi, Anna! – Bye, Tom!*",
			"~zwei Freunde",
			[
				["~ein Kind und seine Lehrerin", "Zur Lehrerin passt *Hello* mit *Mrs* und Namen."],
				["~zwei fremde Erwachsene", "*Hi* und *Bye* mit Vornamen klingen vertraut."],
			],
			"*Hi*, *Bye* und Vornamen: So sprechen Freunde.",
		),
	],
	again: "Die Gespräche noch einmal lesen",
	jobs: [
		"Mia trifft Mrs Taylor: Schreib Begrüßung, Vorstellung und Abschied.",
		"Begrüße erst Sam, dann Mrs Taylor. Erkläre auf Deutsch den Unterschied.",
	],
	starts: ["Hello, …", "I am …", "Nice to …", "Goodbye, …"],
	card: "Tea and biscuits in York! Yes, please!",
};

const classroomTalk: StudioLesson = {
	id: "e5-classroom",
	topic: "Anweisungen im Unterricht",
	picture: classroom,
	explore: {
		kind: "beats",
		calls: ["Sam bremsen", "Sam setzt sich", "Buch auf", "Alle zusammen", "Sam fragt nach"],
		captions: [
			"Sam saust ins Klassenzimmer. Was sagt Mrs Taylor wohl?",
			"*Don’t run!* Mit *Don’t* verbietest du etwas.",
			"*Sit down, please.* Das Verb steht ganz vorn, ohne Person.",
			"*Open your book.* Wieder nur die Grundform.",
			"*Let’s read.* Jetzt machen alle mit, auch Mrs Taylor.",
			"*Sorry?* Sam hat etwas nicht verstanden und fragt höflich nach.",
		],
	},
	finalLook: "4",
	hook: "Sam ist zu spät! Tipp weiter und schau, was er auf jede Anweisung hin tut.",
	found: "Bitten und Verbote brauchen keine Person: *Open …*, *Don’t run*. *Let’s* lädt alle ein.",
	pieces: [
		{
			kind: "text",
			title: "Der Imperativ",
			look: "3",
			text: "Für eine Bitte nimmst du die Grundform, ganz ohne *you*. *Please* steht am Anfang oder am Ende.",
			chips: [[c("plain", "Please"), c("verb", "open"), c("object", "your book.")], [c("verb", "Sit down,"), c("plain", "please.")]],
		},
		{
			kind: "text",
			title: "Etwas verbieten",
			look: "1",
			text: "*Don’t* kommt vor die Grundform. Mehr ändert sich nicht.",
			chips: [[c("helper", "Don’t"), c("verb", "run.")], [c("helper", "Don’t"), c("verb", "talk.")]],
		},
		{
			kind: "text",
			title: "Ein Vorschlag für alle",
			look: "4",
			text: "*Let’s* heißt „lass uns“ oder „lasst uns“. Danach steht wieder die Grundform.",
			chips: [[c("owner", "Let’s"), c("verb", "read"), c("object", "the dialogue.")]],
		},
		{
			kind: "text",
			title: "Nicht verstanden?",
			look: "5",
			text: "Kein Problem, das passiert allen. Mit diesen zwei Sätzen bekommst du Hilfe.",
			chips: [[c("plain", "Sorry, I don’t understand.")], [c("plain", "Can you say that again, please?")]],
		},
	],
	rounds: [
		spot(
			"Mrs Taylor sagt …",
			"Lies die Anweisung und tipp dorthin, wo du hinsiehst oder hingreifst.",
			"room",
			[
				["board", 406, 84, "~Tafel", 58, 200],
				["window", 735, 90, "~Fenster", 58, 50],
				["book", 590, 262, "~Buch", 44, 74],
				["table", 700, 312, "~Tisch", 34, 56],
				["taylor", 104, 270, "~Mrs Taylor", 76],
			],
			[
				["Look at the board, please.", "board", "*Board* ist hier die Tafel."],
				["Open your book.", "book", "*Book* ist das Buch auf dem Tisch."],
				["Listen to Mrs Taylor.", "taylor", "*Listen to* heißt: Hör jemandem zu. Wem?"],
				["Let’s open the window.", "window", "*Window* ist das Fenster rechts oben."],
				["Don’t sit on the table!", "table", "Worauf darfst du nicht sitzen?"],
			],
			"Fünf Anweisungen verstanden.",
		),
		place(
			"boxes",
			"Bitte, Verbot oder Vorschlag?",
			"Sortiere die Sätze.",
			[
				["ask", "Bitte", "subject"],
				["ban", "Verbot", "verb"],
				["all", "Vorschlag für alle", "owner"],
			],
			[
				["Please listen.", "ask", "*Please* verrät es."],
				["Sit down, please.", "ask", "*Please* steht hier am Ende."],
				["Don’t talk.", "ban", "*Don’t* heißt: Tu das nicht."],
				["Don’t eat in class.", "ban", "*Don’t* heißt: Tu das nicht."],
				["Let’s read the text.", "all", "*Let’s* meint alle zusammen."],
				["Let’s play a game.", "all", "*Let’s* meint alle zusammen."],
			],
			"Du verstehst sofort, was gemeint ist.",
		),
		mixer(
			"Baue die Anweisung",
			"Wähle jeweils die richtige Form.",
			null,
			[
				["Please", [
					["open", "Nach *Please* steht die Grundform.", true],
					["opening", "Die ing-Form ist hier falsch. Nimm die Grundform."],
					["opens", "Das s gehört zu he, she und it, nicht in eine Bitte."],
				], "your book."],
				["", [
					["Don’t", "So verbietest du etwas.", true],
					["Not", "*Not* allein reicht nicht. Es braucht *do* davor."],
					["No", "*No* steht nicht vor einem Verb."],
				], "run."],
				["Sorry, I", [
					["don’t understand.", "Damit bekommst du Hilfe.", true],
					["understand not.", "Das ist deutsche Reihenfolge. Es fehlt *don’t*."],
				]],
			],
			"Drei Sätze, die du jeden Tag brauchst.",
		),
	],
	tips: [
		"Das Buch soll aufgehen. Welcher Satz beginnt höflich und nimmt die Grundform?",
		"Das höfliche Wort heißt „bitte“.",
		"Zwei Wörter, meist kurz geschrieben, mit Apostroph.",
	],
	slips: [
		"*Don’t* verbietet es. Dann bliebe das Buch zu.",
		"Eine Bitte braucht die Grundform *open*, nicht *opening*.",
	],
	transfer: [
		choice(
			"t1",
			"Mrs Taylor sagt: *Let’s play a game.* Wer spielt mit?",
			"~alle zusammen",
			[
				["~nur Mrs Taylor", "*Let’s* schließt alle ein, die zuhören."],
				["~niemand", "Ein Verbot wäre *Don’t play*."],
			],
			"*Let’s* heißt „lasst uns“.",
		),
		type(
			"t2",
			"In der Bücherei soll niemand telefonieren. Ergänze: *___ use your phone.*",
			["Don’t", "Don't", "Do not"],
			"Ein Verbot beginnt mit *Don’t*.",
		),
		tap(
			"t3",
			"Ein Wort hat die falsche Form. Tipp es an.",
			["Please", "listening", "to the dialogue."],
			[1],
			"Richtig ist die Grundform: *Please listen to the dialogue.*",
		),
		choice(
			"t4",
			"Du hast die Hausaufgabe nicht verstanden. Was sagst du?",
			"Sorry, can you say that again, please?",
			[
				["Don’t say that again.", "Damit verbietest du die Wiederholung."],
				["Let’s say goodbye.", "Damit verabschiedest du dich."],
			],
			"*Sorry* und *please* machen die Frage höflich.",
		),
	],
	again: "Die Sätze aus dem Unterricht noch einmal lesen",
	jobs: [
		"Schreib vier Anweisungen: Buch öffnen, zuhören, nicht rennen, gemeinsam lesen.",
		"Ein neues Kind versteht nichts. Schreib seinen Satz. Welches Wort bittet um Hilfe?",
	],
	starts: ["Please open …", "Don’t …", "Let’s …", "Sorry, …"],
	card: "Don’t run, Sam! Let’s read!",
};

const DAY: Control[] = [
	{
		id: "d",
		label: "Tag im Mai",
		stops: ORDINALS.map((_, i) => `${i + 1}`),
		slider: true,
	},
];
const dayIs = (day: number) => ([d]: number[]) => d + 1 === day;
const numbers: StudioLesson = {
	id: "e5-numbers",
	topic: "Ordnungszahlen und Datum",
	picture: calendar,
	explore: {
		kind: "tune",
		controls: DAY,
		start: [0],
		look: ([d]) => `d${d + 1}`,
		read: ([d]) => `Gesprochen: *the ${ORDINALS[d]} of May*`,
		goal: dayIs(22),
	},
	finalLook: "d22",
	hook: "Sam hat am 22. Mai Geburtstag. Schieb den Kalender dorthin. Welche Endung leuchtet?",
	found: "*22nd!* Die Farben zeigen es: Nur wenige Tage haben *st*, *nd* oder *rd*. Alle anderen haben *th*.",
	pieces: [
		{
			kind: "text",
			title: "Zählen oder ordnen?",
			look: "d13",
			text: "Eine Grundzahl sagt, wie viele es sind. Eine Ordnungszahl sagt, an welcher Stelle etwas steht.",
			chips: [[c("object", "thirteen books", "Wie viele?")], [c("time", "the thirteenth of May", "Der wievielte?")]],
		},
		{
			kind: "text",
			title: "Drei Sonderformen",
			look: "d3",
			text: "Bei 1, 2 und 3 gibt es eigene Wörter. Die Endung besteht aus ihren letzten zwei Buchstaben.",
			chips: [[c("subject", "fir**st**", "1st"), c("place", "seco**nd**", "2nd"), c("helper", "thi**rd**", "3rd")]],
		},
		{
			kind: "text",
			title: "Die Ausnahme in der Mitte",
			look: "d12",
			text: "11, 12 und 13 bleiben bei *th*. Ab 21 geht es wieder von vorn los.",
			chips: [[c("plain", "11th"), c("plain", "12th"), c("plain", "13th")], [c("subject", "21st"), c("place", "22nd"), c("helper", "23rd")]],
		},
		{
			kind: "text",
			title: "Ein Datum sagen",
			look: "d1",
			text: "Beides ist richtig. Beim Sprechen gehören *the* und *of* dazu, auch wenn du nur 1 May schreibst.",
			chips: [[c("time", "the first of May")], [c("time", "May the first")]],
		},
	],
	rounds: [
		place(
			"boxes",
			"st, nd, rd oder th?",
			"Lege jede Zahl zu ihrer Endung.",
			[
				["st", "*st*", "subject"],
				["nd", "*nd*", "place"],
				["rd", "*rd*", "helper"],
				["th", "*th*", "plain"],
			],
			[
				["1", "st", "*First* endet auf st."],
				["31", "st", "31 endet wie 1."],
				["2", "nd", "*Second* endet auf nd."],
				["22", "nd", "22 endet wie 2."],
				["23", "rd", "23 endet wie 3: *twenty-third*."],
				["11", "th", "11, 12 und 13 sind die Ausnahme."],
				["12", "th", "11, 12 und 13 sind die Ausnahme."],
				["30", "th", "*Thirtieth* endet auf th."],
			],
			"Auch die Ausnahmen sitzen.",
		),
		tune(
			"Termine im Mai",
			"Lies das Datum und stell den Kalender ein.",
			DAY,
			[0],
			([d]) => `Eingestellt: ${d + 1}. Mai`,
			[
				["the third of May", dayIs(3), "*Third* ist der dritte."],
				["the twelfth of May", dayIs(12), "*Twelfth* kommt von *twelve*."],
				["the twenty-first of May", dayIs(21), "*Twenty* ist 20, *first* ist der erste."],
				["May the thirtieth", dayIs(30), "*Thirtieth* kommt von *thirty*, nicht von *thirteen*."],
				["May the thirteenth", dayIs(13), "*-teen* gehört zu 13 bis 19."],
			],
			"Alle fünf Termine stehen richtig im Kalender.",
			{ look: ([d]) => `d${d + 1} quiz` },
		),
		place(
			"rows",
			"Klingt fast gleich",
			"Lege das Zahlwort neben die Zahl.",
			[
				["a", "13", "object"],
				["b", "30", "object"],
				["c", "14", "object"],
				["d", "40", "object"],
				["e", "100", "object"],
			],
			[
				["thirteen", "a", "*-teen* gehört zu 13 bis 19."],
				["thirty", "b", "*-ty* gehört zu den Zehnern."],
				["fourteen", "c", "*-teen* gehört zu 13 bis 19."],
				["forty", "d", "*-ty* gehört zu den Zehnern. Achtung: *forty* schreibt man ohne u."],
				["one hundred", "e", "Das ist die größte Zahl hier."],
			],
			"Du hörst und siehst den Unterschied.",
		),
	],
	tips: [
		"22 liegt nicht zwischen 11 und 13. Schau nur auf die letzte Ziffer.",
		"Die Endung besteht aus den letzten zwei Buchstaben von *third*.",
		"11 gehört zur Ausnahme in der Mitte.",
	],
	slips: [
		"*st* gehört zur 1. Die 22 endet auf 2.",
		"*th* bleibt nur bei 11, 12 und 13. Die 22 endet auf 2.",
	],
	transfer: [
		choice(
			"t1",
			"Auf dem Ticket steht *the thirteenth of June*. Wann ist das Konzert?",
			"~am 13. Juni",
			[
				["~am 30. Juni", "Das wäre *the thirtieth*."],
				["~am 3. Juni", "Das wäre *the third*."],
			],
			"*Thirteenth* kommt von *thirteen*, also 13.",
		),
		type(
			"t2",
			"Schreib kurz mit Ziffern und Endung: *twenty-third*",
			["23rd"],
			"*Third* endet auf rd, also *23rd*.",
		),
		tap(
			"t3",
			"Eine Endung ist falsch. Tipp sie an.",
			["1st", "12nd", "20th", "31st"],
			[1],
			"Richtig ist *12th*. 11, 12 und 13 behalten *th*.",
		),
		type(
			"t4",
			"Schreib die Zahl 40 als englisches Wort.",
			["forty"],
			"*forty* schreibt man ohne u.",
		),
	],
	again: "Zahlen und Daten noch einmal lesen",
	jobs: [
		"Schreib die Ordnungszahlen für 1, 2, 3, 11 und 22 und das Datum 22 May.",
		"Erkläre auf Deutsch, warum 13 und 23 verschiedene Endungen haben.",
	],
	starts: ["1st, …", "the twenty-second of …", "~13 gehört zu …"],
	card: "Happy birthday, Sam! It is the twenty-second of May.",
};

const CLOCK: Control[] = [
	{ id: "h", label: "Stunde", stops: Array.from({ length: 12 }, (_, i) => `${i + 1}`), slider: true },
	{ id: "m", label: "Minuten", stops: ["00", "15", "30", "45"] },
];
const at = (hour: number, quarter: number) => ([h, m]: number[]) =>
	h + 1 === hour && m === quarter;
const time: StudioLesson = {
	id: "e5-time",
	topic: "Die Uhrzeit sagen",
	picture: clockFace,
	explore: {
		kind: "slide",
		from: "7 Uhr",
		to: "8 Uhr",
		label: "Uhrzeit",
		stops: [
			"Volle Stunde: *seven o’clock*.",
			"Viertel nach sieben: *quarter past seven*.",
			"Halb acht: *half past seven*. Englisch sagt „halb nach sieben“!",
			"Viertel vor acht: *quarter to eight*. Jetzt zählt die nächste Stunde.",
			"Acht Uhr: *eight o’clock*.",
		],
		goal: 4,
	},
	finalLook: "2",
	hook: "Schieb den Zeiger von sieben bis acht. Wann springt *past* zu *to*?",
	found: "Bis halb heißt es *past*, danach *to*. Halb acht ist *half past seven*.",
	pieces: [
		{
			kind: "text",
			title: "Zwei Hälften der Uhr",
			look: "1",
			text: "Rechts sagst du *past*, also nach. Links sagst du *to*, also vor. *O’clock* gibt es nur bei vollen Stunden.",
			chips: [[c("time", "quarter past"), c("place", "seven", "7:15")], [c("time", "quarter to"), c("place", "eight", "7:45")]],
		},
		{
			kind: "text",
			title: "Die Falle mit halb",
			look: "2",
			text: "„Halb acht“ zeigt auf die nächste Stunde. Englisch bleibt bei der alten: *half past seven*. Auch *seven thirty* ist richtig.",
		},
		{
			kind: "text",
			title: "at, in, on",
			look: "0",
			text: "Vor der Uhrzeit steht *at*, vor der Tageszeit *in the* und vor dem Wochentag *on*.",
			chips: [[c("time", "at seven o’clock")], [c("time", "in the morning")], [c("time", "on Monday")]],
		},
		{
			kind: "text",
			title: "Zweimal zwölf",
			text: "12:00 liest du als *twelve o’clock*. Für 0:00 gibt es ein eigenes Wort.",
			chips: [[c("place", "twelve o’clock", "12:00"), c("helper", "midnight", "0:00")]],
		},
	],
	rounds: [
		tune(
			"Stell die Bahnhofsuhr",
			"Lies die Uhrzeit und stell beide Zeiger.",
			CLOCK,
			[11, 0],
			([h, m]) => `Eingestellt: ${h + 1}:${["00", "15", "30", "45"][m]} Uhr`,
			[
				["It is half past seven.", at(7, 2), "*Half past seven* heißt: 30 Minuten nach sieben."],
				["The bus is at quarter to eight.", at(7, 3), "*Quarter to eight*: Es fehlt noch eine Viertelstunde bis acht."],
				["Tea is at four o’clock.", at(4, 0), "*O’clock* steht für die volle Stunde."],
				["We meet at quarter past ten.", at(10, 1), "*Past* heißt nach: 15 Minuten nach zehn."],
				["The train is at quarter to one.", at(12, 3), "Vor ein Uhr zeigt der kurze Zeiger noch kurz vor die Eins."],
			],
			"Fünfmal pünktlich: Du liest jede Uhr.",
			{ picture: dial },
		),
		place(
			"rows",
			"Ziffern und Wörter",
			"Lege die Wörter neben die Uhrzeit.",
			[
				["a", "3:00", "time"],
				["b", "3:15", "time"],
				["c", "3:30", "time"],
				["d", "3:45", "time"],
				["e", "0:00", "time"],
			],
			[
				["three o’clock", "a", "*O’clock* steht nur bei vollen Stunden."],
				["quarter past three", "b", "Ein Viertel nach drei."],
				["half past three", "c", "Halb nach drei, auf Deutsch halb vier."],
				["quarter to four", "d", "Ein Viertel vor vier."],
				["midnight", "e", "Das ist die Mitte der Nacht."],
			],
			"Fünf Uhrzeiten, alle richtig.",
		),
		place(
			"boxes",
			"at, in oder on?",
			"Lege jede Zeitangabe zum passenden Wort.",
			[
				["at", "*at*", "time"],
				["in", "*in*", "place"],
				["on", "*on*", "owner"],
			],
			[
				["seven o’clock", "at", "Vor einer Uhrzeit steht *at*."],
				["half past ten", "at", "Vor einer Uhrzeit steht *at*."],
				["the morning", "in", "Vor einer Tageszeit steht *in*."],
				["the evening", "in", "Vor einer Tageszeit steht *in*."],
				["Monday", "on", "Vor einem Wochentag steht *on*."],
				["Friday", "on", "Vor einem Wochentag steht *on*."],
			],
			"Drei kleine Wörter, sicher sortiert.",
		),
	],
	tips: [
		"7:30 liegt eine halbe Stunde nach sieben.",
		"Der Zeiger ist gerade erst durch die rechte Hälfte gelaufen.",
		"Bis acht fehlt noch eine Viertelstunde.",
	],
	slips: [
		"*Quarter past seven* ist 7:15.",
		"*Half to* gibt es nicht. Bei halb steht immer *past*.",
	],
	transfer: [
		choice(
			"t1",
			"Der Film beginnt *at half past six*. Wann musst du da sein?",
			"~um halb sieben",
			[
				["~um halb sechs", "*Half past six* heißt: eine halbe Stunde nach sechs."],
				["~um Viertel nach sechs", "Das wäre *quarter past six*."],
			],
			"*Half past six* ist 6:30, also halb sieben.",
		),
		type(
			"t2",
			"Schreib das fehlende Wort: 10:45 ist *quarter to ___*.",
			["eleven", "11"],
			"*To* zählt zur nächsten Stunde: *eleven*.",
		),
		tap(
			"t3",
			"Ein Wort ist falsch. Tipp es an.",
			["On", "Monday", "I get up", "in", "seven o’clock."],
			[3],
			"Vor der Uhrzeit steht *at*: *at seven o’clock*.",
		),
		choice(
			"t4",
			"Es ist *quarter to nine*. Der Bus fährt um neun. Wie lange hast du noch?",
			"~15 Minuten",
			[
				["~45 Minuten", "*Quarter to nine* ist 8:45."],
				["~30 Minuten", "Dann wäre es *half past eight*."],
			],
			"*Quarter to nine* ist 8:45. Es bleiben 15 Minuten.",
		),
	],
	again: "Die Uhrzeiten noch einmal lesen",
	jobs: [
		"Schreib 7:00, 7:15, 7:30 und 7:45 in Worten und einen Satz mit *at*.",
		"Schreib halb acht in englischen Worten. Erkläre: Punkt oder Doppelpunkt, beides meint dieselbe Uhrzeit.",
	],
	starts: ["It is seven …", "It is quarter …", "I get up at …"],
	card: "It is half past seven in York. Time for breakfast!",
};

const world: StudioLesson = {
	id: "e5-world",
	topic: "Englisch als Weltsprache",
	picture: arrivals,
	explore: {
		kind: "choose",
		options: [
			{ text: "New York", say: "Nora kommt aus den USA. Dort ist Englisch die wichtigste Alltagssprache.", at: [HALL.newyork[0], HALL.newyork[1], 80] },
			{ text: "Toronto", say: "Owen kommt aus Kanada. Dort gelten Englisch und Französisch.", at: [HALL.toronto[0], HALL.toronto[1], 80] },
			{ text: "Dublin", say: "Conor kommt aus Irland. Dort gelten Irisch und Englisch.", at: [HALL.dublin[0], HALL.dublin[1], 80] },
			{ text: "Mia + Kenji", say: "Mia spricht Deutsch, Kenji Japanisch. Mit Englisch verstehen sich beide!", at: [HALL.tokyo[0] + 6, HALL.tokyo[1], 92] },
		],
	},
	finalLook: "4",
	hook: "Am Flughafen kommen Kinder aus aller Welt an. Tipp sie an: Wer spricht wo Englisch?",
	found: "Für manche ist Englisch die Sprache zu Hause. Andere nutzen es, um sich überhaupt zu verstehen.",
	pieces: [
		{
			kind: "text",
			title: "Was heißt Weltsprache?",
			look: "4",
			text: "Viele Menschen nutzen Englisch miteinander, auch wenn es nicht ihre erste Sprache ist. Andere Sprachen verschwinden dadurch nicht.",
		},
		{
			kind: "text",
			title: "Zwei Sprachen in einem Land",
			look: "2",
			text: "In Kanada gilt Englisch neben Französisch, in Irland neben Irisch.",
			chips: [[c("place", "Canada"), c("subject", "English and French")], [c("place", "Ireland"), c("subject", "Irish and English")]],
		},
		{
			kind: "text",
			title: "British oder American?",
			text: "Beides ist richtiges Englisch. Bleib in einem Text bei einer Variante.",
			chips: [[c("subject", "favourite, trousers", "britisch")], [c("object", "favorite, pants", "amerikanisch")]],
		},
		{
			kind: "text",
			title: "Zahlen nur mit Quelle",
			look: "0",
			text: "Wie viele Menschen sprechen Englisch? Das ändert sich ständig. Öffne eine gute Quelle und schreib nur, was dort steht.",
		},
	],
	rounds: [
		place(
			"rows",
			"Wo spricht man was?",
			"Lege die Sprachen neben den Ort.",
			[
				["us", "New York", "place"],
				["ca", "Toronto", "place"],
				["ie", "Dublin", "place"],
				["un", "Mia trifft Kenji", "place"],
			],
			[
				["the USA: English", "us", "New York liegt in den USA."],
				["Canada: English and French", "ca", "Toronto liegt in Kanada."],
				["Ireland: Irish and English", "ie", "Dublin ist die Hauptstadt der Republik Irland."],
				["English between two countries", "un", "Beide lernen Englisch und treffen sich in der Mitte."],
			],
			"Vier Treffen, viermal Englisch.",
		),
		mark(
			"chat",
			"Zu viel behauptet!",
			"Zwei Sätze übertreiben. Tipp sie an.",
			[
				["Many people use English between countries.", "Stimmt: *many people*, also viele."],
				["Everybody in the world speaks English.", "*Everybody* heißt alle. Das stimmt nicht.", true],
				["In Canada people also speak French.", "Stimmt, dort gelten beide Sprachen."],
				["There is only one correct accent.", "Man spricht Englisch auf viele Arten richtig.", true],
				["English is a world language.", "Stimmt, darum geht es hier."],
			],
			"Du liest genau und glaubst nicht alles.",
		),
		mixer(
			"Bleib bei einer Variante",
			"Der Text beginnt britisch: *My favourite colour is blue.* Führe ihn passend weiter.",
			null,
			[
				["My", [
					["favourite", "Mit u: So schreibt man es britisch.", true],
					["favorite", "Ohne u schreibt man es amerikanisch."],
				], "day is Friday."],
				["My jeans are the same", [
					["colour.", "Britisch mit u, wie im ersten Satz.", true],
					["color.", "Ohne u schreibt man es amerikanisch."],
				]],
				["I’ve got black", [
					["trousers.", "So heißt die Hose im Vereinigten Königreich.", true],
					["pants.", "So heißt die Hose in den USA. Britisch ist *pants* die Unterhose!"],
				]],
			],
			"Ein Text, eine Variante. Das klingt rund.",
		),
	],
	tips: [
		"Denk an Mia und Kenji: Wozu brauchen sie Englisch?",
		"Gesucht ist das Wort für „zwischen“.",
		"Die kleinste Zahl zum Zählen.",
	],
	slips: [
		"Es gibt viele richtige Aussprachen, zum Beispiel in London, Dublin und New York.",
		"Mia spricht weiter Deutsch und Kenji weiter Japanisch.",
	],
	transfer: [
		choice(
			"t1",
			"Du schreibst einem Kind in Kanada. Welche zwei Sprachen gelten dort im ganzen Land?",
			"~Englisch und Französisch",
			[
				["~Englisch und Irisch", "Irisch gehört zu Irland."],
				["~Englisch und Deutsch", "Deutsch ist in Kanada keine Amtssprache."],
			],
			"In Kanada gelten Englisch und Französisch.",
		),
		type(
			"t2",
			"Ein Kind aus Spanien und eines aus Polen spielen zusammen online. Ergänze: *They use ___ in the game.* (Weltsprache)",
			["English"],
			"Sprachen schreibst du groß: *English*.",
		),
		tap(
			"t3",
			"Welcher Teil behauptet zu viel?",
			["English is a world language,", "many people learn it", "and everybody speaks it."],
			[2],
			"*Everybody* meint alle Menschen. *Many people* wäre richtig.",
		),
		choice(
			"t4",
			"Du brauchst für ein Plakat eine aktuelle Zahl. Was machst du?",
			"~Ich öffne eine gute Quelle und notiere sie dazu.",
			[
				["~Ich schätze eine möglichst große Zahl.", "Geschätzte Zahlen sind erfunden."],
				["~Ich nehme die Zahl, die am besten klingt.", "Eine Zahl braucht einen Beleg."],
			],
			"Erst öffnen, dann lesen, dann mit Quelle aufschreiben.",
		),
	],
	again: "Den Text über Englisch noch einmal lesen",
	jobs: [
		"Nenne drei Orte mit Englisch und schreib einen Satz mit *between countries*.",
		"Such ein aktuelles Ereignis. Notiere die Quelle und einen englischen Satz daraus.",
	],
	starts: ["People use English in …", "People also use English …", "~Quelle: …"],
	card: "Hello from the airport! We all speak English here.",
};

export const ANKOMMEN: StudioLesson[] = [hello, classroomTalk, numbers, time, world];
