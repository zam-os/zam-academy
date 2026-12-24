// Second stop, Bristol: life with a host family, in the garden, at the
// market, in the shop and in the first-aid room.
import {
	BODY,
	COLUMNS,
	dayRound,
	firstAid,
	GARDEN,
	garden,
	greenChart,
	market,
	openHouse,
	ROOMS,
	SHOP,
	STALL,
	shop,
	yearRound,
} from "../scenes/bristol";
import type { StudioLesson } from "../types";
import { c, choice, mixer, place, spot, talk, tap, type } from "./make";

const greetings: StudioLesson = {
	id: "e5-greetings-politeness",
	topic: "Höflich sein, grüßen",
	picture: dayRound,
	explore: {
		kind: "slide",
		from: "Morgen",
		to: "Nacht",
		label: "Tageszeit",
		stops: [
			"Viertel vor acht: *Good morning!* Das sagst du bis etwa zwölf Uhr.",
			"Halb drei: *Good afternoon!* Das passt bis gegen sechs Uhr abends.",
			"Halb sieben: *Good evening!* So grüßt du am Abend.",
			"Neun Uhr: *Good night!* Das sagst du nur, wenn jemand schlafen geht.",
		],
		goal: 3,
	},
	finalLook: "0",
	hook: "Ein Tag bei Mrs Taylor. Schieb die Uhr weiter! Wie grüßt Leo?",
	found: "*Good night* ist kein Gruß, sondern ein Abschied vor dem Schlafen.",
	pieces: [
		{
			kind: "text",
			title: "Excuse me: Du möchtest etwas",
			text: "So sprichst du jemanden an oder bittest darum, vorbeizudürfen.",
			chips: [[c("verb", "Excuse me, is this seat free?")], [c("verb", "Excuse me, can I get past?")]],
		},
		{
			kind: "text",
			title: "Sorry: Etwas ist passiert",
			text: "Mit *Sorry* entschuldigst du dich. Es passt auch, wenn du etwas nicht gehört hast.",
			chips: [[c("object", "Oops, sorry! That was my bag.")], [c("object", "Sorry, can you say that again, please?")]],
		},
		{
			kind: "text",
			title: "Bitte ist nicht gleich bitte",
			text: "Wenn du etwas möchtest, sagst du *please*. Wenn du etwas gibst, sagst du *Here you are*.",
			chips: [[c("subject", "Could I have some toast, please?")], [c("owner", "Here you are!"), c("subject", "Thanks a lot!")]],
		},
		{
			kind: "text",
			title: "Mr, Mrs oder Ms?",
			text: "Lehrkräfte sprichst du meist mit Nachnamen an: *Mr* für Männer, *Mrs* oder *Ms* für Frauen.",
			chips: [[c("plain", "Good morning, Ms Clarke!")]],
		},
	],
	rounds: [
		talk(
			"Frühstück bei Mrs Taylor",
			"Du bist Leo. Wähle die höfliche Antwort.",
			"taylor",
			"leo",
			[
				["Good morning, Leo! Did you sleep well?", [
					["Good morning! Yes, thank you.", "Du grüßt und bedankst dich.", true],
					["Good night! Yes.", "*Good night* sagst du vor dem Schlafen."],
				]],
				["Would you like some toast?", [
					["Yes, please.", "Mit *please* klingt es freundlich.", true],
					["Yes, I want.", "Das klingt fordernd. Welches kleine Wort fehlt?"],
				]],
				["Here you are!", [
					["Thanks a lot!", "Perfekt, du bedankst dich.", true],
					["Please!", "Das deutsche „Bitte“ passt hier nicht. Du bekommst gerade etwas."],
				]],
			],
			"You’re welcome, Leo!",
			"Mrs Taylor freut sich über so einen höflichen Gast.",
		),
		place(
			"boxes",
			"Excuse me oder Sorry?",
			"Was sagst du in dieser Lage?",
			[
				["excuse", "*Excuse me, …*", "verb"],
				["sorry", "*Sorry!*", "object"],
			],
			[
				["~Du willst nach dem Weg fragen.", "excuse", "Du möchtest jemanden ansprechen."],
				["~Du willst im Bus vorbei.", "excuse", "Es ist noch nichts passiert. Du bittest um Platz."],
				["~Du trittst jemandem auf den Fuß.", "sorry", "Das tat weh! Du entschuldigst dich."],
				["~Du kommst zu spät.", "sorry", "Du entschuldigst dich für die Verspätung."],
				["~Du suchst einen freien Platz.", "excuse", "Du sprichst jemanden an und fragst."],
				["~Dir fällt ein Glas herunter.", "sorry", "Ein Missgeschick: Du entschuldigst dich."],
			],
			"Damit kommst du in jedem Bus gut an.",
		),
		place(
			"rows",
			"Wie spät ist es?",
			"Lege zu jeder Uhrzeit den passenden Gruß.",
			[
				["t1", "9.15 a.m.", "time"],
				["t2", "2.30 p.m.", "time"],
				["t3", "7.00 p.m.", "time"],
				["t4", "9.00 p.m., im Bett", "time"],
			],
			[
				["Good morning!", "t1", "*a.m.* heißt vormittags."],
				["Good afternoon!", "t2", "*p.m.* beginnt um zwölf Uhr mittags. Halb drei ist Nachmittag."],
				["Good evening!", "t3", "Sieben Uhr abends: Du kommst gerade an."],
				["Good night!", "t4", "Das Licht geht aus."],
			],
			"Zu jeder Tageszeit der richtige Gruß.",
		),
	],
	tips: [
		"Du willst jemanden höflich ansprechen.",
		"Mrs Taylor gibt Leo den Toast: *Here you …*",
		"Leo entschuldigt sich. Welches Wort passt?",
		"2.30 p.m. ist halb drei am Nachmittag.",
	],
	transfer: [
		choice(
			"t1",
			"Um 18.30 Uhr kommst du in den Sportverein. Wie grüßt du den Trainer?",
			"Good evening, Coach!",
			[
				["Good night, Coach!", "Will der Trainer jetzt schlafen gehen?"],
				["Good morning, Coach!", "Das passt nur bis zum Mittag."],
			],
			"Am Abend grüßt du mit *Good evening*.",
		),
		choice(
			"t2",
			"Du hast einen Mann im Laden nicht verstanden. Was sagst du?",
			"Sorry, can you say that again, please?",
			[
				["Excuse me, here you are.", "*Here you are* sagst du, wenn du etwas gibst."],
				["What?", "Das ist kurz, aber unhöflich."],
			],
			"*Sorry* und *please* machen die Bitte höflich.",
		),
		tap(
			"t3",
			"Leo möchte Wasser. Tipp das Wort an, das seine Frage höflich macht.",
			["Could", "I", "have", "some", "water,", "please?"],
			[5],
			"*Please* gehört zu jeder Bitte.",
		),
		type(
			"t4",
			"Du reichst Mia das Brot. Ergänze: *Here ___ are!*",
			["you"],
			"*Here you are!* sagst du beim Überreichen.",
		),
	],
	again: "Die drei Szenen noch einmal lesen",
	jobs: [
		"Sieben Uhr abends, Essen in der Gastfamilie: Schreib ein höfliches Gespräch.",
		"Wann *Excuse me*, wann *Sorry*? Erkläre es mit Beispielen.",
	],
	starts: ["Good evening, …", "Could I have …", "Here you are!", "Thank you …"],
	card: "Good morning from Bristol! The toast is great.",
};

const family: StudioLesson = {
	id: "e5-family-listening",
	topic: "Familie und Zuhause, Hörtext",
	picture: openHouse,
	explore: {
		kind: "finds",
		spots: [
			{ id: "helen", x: ROOMS.kitchen[0], y: ROOMS.kitchen[1], r: 56, label: "~dunkles Zimmer unten rechts", ask: "Kitchen:", answer: "*This is my mum Helen.*" },
			{ id: "paul", x: ROOMS.living[0], y: ROOMS.living[1], label: "~dunkles Zimmer unten in der Mitte", ask: "Living room:", answer: "*This is my stepdad Paul.*" },
			{ id: "chloe", x: ROOMS.bedroom[0], y: ROOMS.bedroom[1], r: 44, label: "~dunkles Zimmer oben links", ask: "Bedroom 1:", answer: "*My older sister Chloe is fourteen.*" },
			{ id: "sam", x: ROOMS.small[0], y: ROOMS.small[1], r: 44, label: "~dunkles Zimmer oben in der Mitte", ask: "Bedroom 2:", answer: "*That’s me, Sam!*" },
			{ id: "ruby", x: ROOMS.big[0], y: ROOMS.big[1], r: 44, label: "~dunkles Zimmer oben rechts", ask: "Bedroom 3:", answer: "*My little sister Ruby is seven.*" },
		],
	},
	finalLook: "helen paul chloe sam ruby bathroom hall living kitchen name",
	hook: "Alle Lichter sind aus. Mach sie an: Wer wohnt bei Sam in Leeds?",
	found: "Fünf Menschen, drei Schlafzimmer und nur ein Bad. Kein Wunder, dass es morgens laut ist!",
	pieces: [
		{
			kind: "text",
			title: "Eine Familie, viele Wörter",
			text: "*Parents* sind die Eltern, *grandparents* die Großeltern. *Step-* heißt Stief-.",
			chips: [
				[c("subject", "mum + dad", "parents")],
				[c("object", "aunt", "Tante"), c("object", "uncle", "Onkel"), c("object", "cousin")],
				[c("owner", "stepfather", "Stiefvater"), c("owner", "twins", "Zwillinge")],
			],
		},
		{
			kind: "text",
			title: "So wohnt man",
			text: "Sams Haus teilt sich eine Wand mit dem Nachbarhaus. Das nennt man *semi-detached house*.",
			look: "helen paul chloe sam ruby bathroom hall living kitchen name",
		},
		{
			kind: "text",
			title: "Wie fühlt es sich an?",
			text: "Beim Hören verraten kleine Wörter die Stimmung. Achte außerdem auf Zahlen: Alter, Zimmer, Minuten.",
			chips: [[c("time", "cosy", "gemütlich"), c("time", "noisy", "laut"), c("time", "excited", "aufgeregt")]],
		},
		{
			kind: "listen",
			title: "Sams Sprachnachricht",
			text: "Sam führt dich durchs Haus. Wer kommt jeden Sonntag zu Besuch?",
		},
	],
	rounds: [
		spot(
			"Hausführung",
			"Folge Sam: Tipp auf den richtigen Raum.",
			"helen paul chloe sam ruby",
			[
				["hall", ...ROOMS.hall, "~kleiner Raum mit Haustür", 38],
				["living", ...ROOMS.living, "~Raum mit Sessel und Fernseher", 54],
				["kitchen", ...ROOMS.kitchen, "~Raum mit Herd und Tisch", 58],
				["bathroom", ...ROOMS.bathroom, "~Raum mit Badewanne", 42],
				["garden", ...ROOMS.garden, "~Garten mit Apfelbaum", 62],
			],
			[
				["Come in! This is our small hall.", "hall", "Du kommst gerade zur Haustür herein."],
				["This is the living room.", "living", "Dort stehen ein Sessel und ein Fernseher."],
				["Go to our big kitchen.", "kitchen", "Dort wird gekocht."],
				["Go upstairs. Where’s the bathroom?", "bathroom", "*Upstairs* heißt oben. Such die Badewanne."],
				["Now go to the garden with the apple tree.", "garden", "Der Baum steht draußen."],
			],
			"Du findest dich in Sams Haus zurecht.",
		),
		place(
			"rows",
			"Wer ist wer?",
			"Lege zu jeder Beschreibung das englische Wort.",
			[
				["parents", "Mutter und Vater", "subject"],
				["grandma", "Mutter deiner Mutter", "subject"],
				["aunt", "Schwester deines Vaters", "object"],
				["cousin", "Kind deiner Tante", "object"],
				["twins", "Mia und Leo", "owner"],
			],
			[
				["parents", "parents", "*Parents* sind beide Eltern zusammen."],
				["grandmother", "grandma", "*Grand-* steht vor den Großeltern."],
				["aunt", "aunt", "Sarah ist Sams *aunt*."],
				["cousin", "cousin", "Toby ist Sams *cousin*."],
				["twins", "twins", "Sie haben am selben Tag Geburtstag."],
			],
			"Die Familie ist komplett.",
		),
		place(
			"rows",
			"Welches Haus?",
			"Was passt zusammen?",
			[
				["row", "Reihenhaus", "place"],
				["semi", "Doppelhaushälfte", "place"],
				["free", "frei stehendes Haus", "place"],
				["flat", "Wohnung", "place"],
			],
			[
				["terraced house", "row", "Viele gleiche Häuser stehen in einer Reihe."],
				["semi-detached house", "semi", "*Semi* heißt halb. Eine Wand gehört beiden."],
				["detached house", "free", "*Detached* heißt frei stehend."],
				["flat", "flat", "Sams Großeltern haben eine kleine beim Park."],
			],
			"Vier Wohnformen, alle erkannt.",
		),
	],
	tips: [
		"Sams Haus ist mit genau einem Nachbarhaus verbunden.",
		"Sam sagt: *Upstairs there are … bedrooms.*",
		"Chloe ist die ältere Schwester. Ihr Alter kommt vor Rubys Alter.",
		"Es ist der Tag nach Samstag.",
	],
	transfer: [
		choice(
			"t1",
			"*My mum has got a new husband. His name is Paul.* Wer ist Paul für dich?",
			"my stepfather",
			[
				["my uncle", "Ein *uncle* ist der Bruder von Mutter oder Vater."],
				["my cousin", "Ein *cousin* ist das Kind von Tante oder Onkel."],
			],
			"Der neue Mann deiner Mutter ist dein *stepfather*.",
		),
		choice(
			"t2",
			"*Our house stands alone in a big garden.* Welches Haus ist das?",
			"a detached house",
			[
				["a terraced house", "Das steht in einer Reihe mit anderen."],
				["a flat", "Das ist eine Wohnung in einem größeren Haus."],
			],
			"*Detached* bedeutet frei stehend.",
		),
		tap(
			"t3",
			"Tipp das Wort an, das ein Gefühl für das Zimmer verrät.",
			["My", "bedroom", "is", "small", "but", "very", "cosy."],
			[6],
			"*Cosy* heißt gemütlich.",
		),
		type(
			"t4",
			"Wie heißt der Bruder deiner Mutter auf Englisch?",
			["uncle", "my uncle", "an uncle"],
			"Tante und Onkel sind *aunt* und *uncle*.",
		),
	],
	again: "Sams Nachricht noch einmal lesen",
	jobs: [
		"Antworte Sam: Wer wohnt bei dir, Haus oder Wohnung, dein Lieblingszimmer?",
		"Vergleiche Sams Zuhause mit deinem. Nutze *and*, *but* und *because*.",
	],
	starts: ["Hi Sam! …", "I live in …", "We have got …", "My favourite room is …"],
	card: "Five people and one bathroom! Greetings from Leeds.",
};

const pets: StudioLesson = {
	id: "e5-pets-animals",
	topic: "Ein Bild beschreiben",
	picture: garden,
	explore: {
		kind: "finds",
		spots: [
			{ id: "shed", x: GARDEN.shed[0], y: GARDEN.shed[1], r: 56, label: "~Holzschuppen", ask: "The shed", answer: "is *in the background on the left*." },
			{ id: "ben", x: GARDEN.ben[0], y: GARDEN.ben[1], r: 50, label: "~Junge mit Ball", ask: "Ben", answer: "is *in the middle*." },
			{ id: "rabbits", x: GARDEN.rabbits[0], y: GARDEN.rabbits[1], r: 56, label: "~zwei Kaninchen", ask: "The rabbits", answer: "are *in the foreground*." },
			{ id: "luna", x: GARDEN.luna[0], y: GARDEN.luna[1], r: 56, label: "~schlafende Katze", ask: "Luna", answer: "is *in the foreground on the right*." },
		],
	},
	finalLook: "ben",
	hook: "Willkommen bei den Parkers! Tipp auf vier Dinge: Wo sind sie?",
	found: "Hinten, in der Mitte, vorn, links oder rechts: Mit fünf Wendungen beschreibst du jedes Bild.",
	pieces: [
		{
			kind: "text",
			title: "Von hinten nach vorn",
			text: "Beginne mit *In the picture I can see …* Geh dann geordnet vor.",
			chips: [
				[c("place", "in the background", "hinten")],
				[c("place", "in the middle", "Mitte"), c("place", "in the foreground", "vorn")],
			],
		},
		{
			kind: "text",
			title: "Links und rechts",
			text: "Vor *left* und *right* steht *on the*.",
			chips: [[c("place", "on the left"), c("place", "on the right")]],
		},
		{
			kind: "text",
			title: "There is, there are",
			text: "Ein Ding: *there is*. Mehrere: *there are*.",
			chips: [
				[c("verb", "There is"), c("subject", "a rabbit hutch.")],
				[c("verb", "There are"), c("subject", "two white rabbits.")],
			],
		},
		{
			kind: "text",
			title: "Was passiert gerade?",
			text: "Sag, was jemand auf dem Bild tut. Dafür nimmst du *is* und die ing-Form.",
			chips: [[c("subject", "Ben"), c("helper", "is"), c("verb", "holding"), c("object", "a red ball.")]],
		},
	],
	rounds: [
		spot(
			"Suchbild",
			"Lies genau und tipp auf das Richtige.",
			"0",
			(["shed", "tree", "ben", "dog", "hutch", "rabbits", "luna"] as const).map((id) => [
				id,
				...GARDEN[id],
				{ shed: "~Holzschuppen", tree: "~Baum", ben: "~Junge mit Ball", dog: "~Hund", hutch: "~Kaninchenstall", rabbits: "~zwei Kaninchen", luna: "~Katze" }[id],
				id === "ben" || id === "dog" ? 46 : 56,
			]),
			[
				["Find the animals eating grass in the foreground.", "rabbits", "*Foreground* ist vorn. Wer frisst dort Gras?"],
				["Find the apple tree in the background on the right.", "tree", "*Background* ist hinten, *right* ist rechts."],
				["Find the brown dog next to Ben.", "dog", "Der Hund heißt Barnaby und schaut zu Ben."],
				["Find the rabbit hutch in the foreground on the left.", "hutch", "Vorn links steht ein Zuhause für Kaninchen."],
				["Find the black cat. She is sleeping.", "luna", "Luna liegt vorn rechts in der Sonne."],
			],
			"Fünfmal richtig gelesen und gefunden!",
		),
		place(
			"boxes",
			"Wo ist das?",
			"Sortiere nach vorn, Mitte und hinten.",
			[
				["back", "*in the background*", "place"],
				["mid", "*in the middle*", "time"],
				["front", "*in the foreground*", "owner"],
			],
			[
				["the wooden shed", "back", "Der Schuppen steht hinten am Zaun."],
				["the apple tree", "back", "Der Baum steht hinten rechts."],
				["Ben with a red ball", "mid", "Ben steht mitten im Garten."],
				["two white rabbits", "front", "Die Kaninchen sitzen ganz vorn."],
				["the black cat Luna", "front", "Luna schläft vorn rechts."],
			],
			"Dein Bild ist sauber geordnet.",
		),
		mixer(
			"Baue Sätze zum Bild",
			"Wähle, was grammatisch passt.",
			["0", "0", "ben", "ben"],
			[
				["On the left there", [
					["is", "Ein Stall: *there is*.", true],
					["are", "Es ist nur ein Stall. Was passt zu einem Ding?"],
				], "a rabbit hutch."],
				["In the foreground there", [
					["are", "Zwei Kaninchen: *there are*.", true],
					["is", "Es sind zwei Tiere. Was passt zu mehreren?"],
				], "two white rabbits."],
				["In the middle Ben", [
					["is holding", "Genau das tut er gerade.", true],
					["holding", "Es fehlt das kleine *is*."],
				], "a red ball."],
			],
			"Drei Sätze, und das Bild ist beschrieben.",
		),
	],
	tips: [
		"Vorn heißt *fore-*. Denk an „vor“.",
		"Schau ins Bild: Auf welcher Seite steht der Schuppen?",
		"Zähl die weißen Tiere im Gras.",
		"Der Name der Katze klingt wie das Wort für Mond.",
	],
	transfer: [
		choice(
			"t1",
			"Auf einem Foto stehen vorn drei Hunde. Welcher Satz stimmt?",
			"In the foreground there are three dogs.",
			[
				["In the foreground there is three dogs.", "Drei Hunde sind mehrere."],
				["In the background there are three dogs.", "*Background* ist hinten."],
			],
			"Mehrere Tiere vorn: *in the foreground there are*.",
		),
		tap(
			"t2",
			"Tipp die Ortsangabe an.",
			["The cat", "is sleeping", "on the right", "and she looks happy."],
			[2],
			"*On the right* heißt rechts.",
		),
		type(
			"t3",
			"Ergänze: *Behind the house there ___ two old trees.*",
			["are"],
			"Zwei Bäume: *there are*.",
		),
		choice(
			"t4",
			"Womit beginnst du eine Bildbeschreibung am besten?",
			"In the picture I can see a garden.",
			[
				["Luna is black.", "Das ist eine Einzelheit. Beginne mit dem Überblick."],
				["Goodbye!", "So endet ein Gespräch."],
			],
			"Erst der Überblick, dann die Einzelheiten.",
		),
	],
	again: "Die Bildbeschreibung noch einmal lesen",
	jobs: [
		"Beschreibe den Garten in vier Sätzen: hinten, Mitte, vorn, links oder rechts.",
		"Dein Haustier oder dein Wunschtier: Wie kümmerst du dich darum?",
	],
	starts: ["In the background …", "In the middle …", "In the foreground …", "On the right …"],
	card: "Luna is sleeping in the sun. I want to do that, too!",
};

const festivals: StudioLesson = {
	id: "e5-holidays-festivals",
	topic: "Feste im Jahreslauf, in und on",
	picture: yearRound,
	explore: {
		kind: "slide",
		from: "Frühling",
		to: "Winter",
		label: "Zeit im Jahr",
		stops: [
			"Februar oder März: Beim *pancake race* laufen alle mit der Pfanne.",
			"5. November: *Bonfire Night* mit Feuer, Feuerwerk und heißen Kartoffeln.",
			"24. Dezember: Kinder hängen ihre *stockings* auf. Geschenke gibt es noch nicht.",
			"25. Dezember: Am Morgen werden die Geschenke geöffnet. Beim Essen knallen *crackers*.",
		],
		goal: 3,
	},
	finalLook: "1",
	hook: "Ein Jahr in vier Bildern. Schieb dich durch die Feste!",
	found: "Geschenke am Morgen des 25. Dezember, das ist anders als bei uns.",
	pieces: [
		{
			kind: "text",
			title: "Pancake Day",
			text: "Vor der Fastenzeit gibt es dünne Pfannkuchen. Beim Rennen werfen die Kinder sie in die Luft.",
			look: "0",
		},
		{
			kind: "text",
			title: "Bonfire Night",
			text: "Am 5. November erinnern Feuer und Feuerwerk an das Jahr 1605. Damals wollte Guy Fawkes mit anderen das Parlament sprengen. Es misslang.",
			look: "1",
		},
		{
			kind: "text",
			title: "Weihnachten",
			text: "In den *Christmas crackers* stecken Papierkrone und Witz. Der 26. Dezember heißt *Boxing Day* und ist frei.",
			look: "3",
		},
		{
			kind: "text",
			title: "in oder on?",
			text: "Monate und Jahreszeiten stehen mit *in*. Einzelne Tage stehen mit *on*.",
			chips: [
				[c("time", "in November"), c("time", "in winter")],
				[c("place", "on 5th November"), c("place", "on Christmas Day")],
			],
		},
	],
	rounds: [
		place(
			"boxes",
			"in oder on?",
			"Welches kleine Wort steht davor?",
			[
				["in", "*in …*", "time"],
				["on", "*on …*", "place"],
			],
			[
				["November", "in", "Das ist ein ganzer Monat."],
				["winter", "in", "Das ist eine Jahreszeit."],
				["March", "in", "Das ist ein ganzer Monat."],
				["5th November", "on", "Hier steht ein genaues Datum."],
				["Christmas Day", "on", "Das ist ein einzelner Tag."],
				["Boxing Day", "on", "Das ist ein einzelner Tag, der 26. Dezember."],
			],
			"Lange Zeit: *in*. Ein Tag: *on*.",
		),
		place(
			"steps",
			"Einmal durchs Jahr",
			"Ordne die Feste. Der Kalender beginnt im Januar.",
			[
				["s1", "1", "time"],
				["s2", "2", "time"],
				["s3", "3", "time"],
				["s4", "4", "time"],
				["s5", "5", "time"],
			],
			[
				["Pancake Day", "s1", "Er liegt im Februar oder März."],
				["Bonfire Night", "s2", "Das ist im Herbst, am 5. November."],
				["Christmas Eve", "s3", "Der Abend davor: 24. Dezember."],
				["Christmas Day", "s4", "Geschenke am Morgen: 25. Dezember."],
				["Boxing Day", "s5", "Der Tag danach: 26. Dezember."],
			],
			"Das Festjahr läuft rund.",
		),
		place(
			"rows",
			"Was gehört dazu?",
			"Lege jedes Ding zu seinem Fest.",
			[
				["pan", "*Pancake Day*", "object"],
				["fire", "*Bonfire Night*", "object"],
				["eve", "*Christmas Eve*", "object"],
				["day", "*Christmas Day*", "object"],
			],
			[
				["a frying pan", "pan", "Darin backst du Pfannkuchen."],
				["fireworks", "fire", "Sie leuchten am dunklen Himmel."],
				["hang up a stocking", "eve", "Der Strumpf muss vor der Nacht hängen."],
				["pull a cracker", "day", "Es knallt beim Mittagessen am 25."],
			],
			"Alles bereit zum Feiern!",
		),
	],
	tips: [
		"Am 24. hängen die Strümpfe noch leer da.",
		"Der Monat kommt vor Dezember.",
		"Es knallt, wenn zwei daran ziehen.",
		"Der Name klingt nach einer Schachtel, *box*.",
	],
	transfer: [
		choice(
			"t1",
			"Welche Angabe ist richtig?",
			"on 5th November",
			[
				["in 5th November", "Ein genaues Datum steht nicht mit *in*."],
				["on November", "Ein ganzer Monat steht nicht mit *on*."],
			],
			"Ein genauer Tag steht mit *on*.",
		),
		type(
			"t2",
			"Ergänze: *My birthday is ___ summer.*",
			["in"],
			"Jahreszeiten stehen mit *in*.",
		),
		tap(
			"t3",
			"Was ist in Großbritannien anders als bei vielen Familien hier? Tipp den Satz an.",
			["Families have a festive meal.", "Children open presents on the morning of 25th December.", "There is a Christmas tree."],
			[1],
			"Bei uns gibt es Geschenke oft schon am Abend des 24. Dezember.",
		),
		choice(
			"t4",
			"Dein Freund schreibt: *It’s dark. We’re watching the fireworks in our scarves.* Welches Fest ist es?",
			"Bonfire Night",
			[
				["Pancake Day", "Das Rennen findet am Tag statt, ohne Feuerwerk."],
				["Christmas Eve", "An diesem Abend hängen die Strümpfe am Kamin."],
			],
			"Feuerwerk und Schal passen zum 5. November.",
		),
	],
	again: "Den Zeitungsartikel noch einmal lesen",
	jobs: [
		"Stell ein britisches Fest vor: Wann ist es, und was tun die Leute?",
		"Weihnachten dort und hier: Vergleiche in vier Sätzen.",
	],
	starts: ["In Britain people celebrate …", "It is on …", "Families …", "They eat …"],
	card: "Fireworks and hot potatoes! Happy Bonfire Night.",
};

const food: StudioLesson = {
	id: "e5-food-shopping",
	topic: "Einkaufen, how much und how many",
	picture: market,
	explore: {
		kind: "finds",
		spots: [
			{ id: "apples", x: STALL.apples[0], y: STALL.apples[1] - 20, label: "~Äpfel", ask: "Apples?", answer: "*One, two, three …* Die kann man zählen." },
			{ id: "eggs", x: STALL.eggs[0], y: STALL.eggs[1] - 6, label: "~Eier", ask: "Eggs?", answer: "*Three eggs.* Zählbar." },
			{ id: "milk", x: STALL.milk[0], y: STALL.milk[1] - 6, label: "~Milch", ask: "Milk?", answer: "Eine Milch, zwei Milchs? Das geht nicht." },
			{ id: "cheese", x: STALL.cheese[0], y: STALL.cheese[1] - 10, label: "~Käse", ask: "Cheese?", answer: "Auch Käse zählt man nicht einzeln." },
			{ id: "bread", x: STALL.bread[0], y: STALL.bread[1] - 6, label: "~Brot", ask: "Bread?", answer: "Vorsicht: *Bread* ist im Englischen nicht zählbar." },
		],
	},
	finalLook: "apples eggs milk cheese bread",
	hook: "Was kannst du zählen: eins, zwei, drei? Tipp alles am Stand an.",
	found: "Zählbar oder nicht? Danach entscheidest du: *how many* oder *how much*.",
	pieces: [
		{
			kind: "text",
			title: "Zählbar: how many",
			text: "Kannst du „eins, zwei, drei“ sagen? Dann frag mit *how many*. Das Nomen steht im Plural.",
			chips: [[c("helper", "How many"), c("subject", "apples"), c("plain", "do we need?")]],
		},
		{
			kind: "text",
			title: "Nicht zählbar: how much",
			text: "Milch, Brot, Käse, Wasser, Obst und Geld haben im Englischen keinen Plural.",
			chips: [
				[c("helper", "How much"), c("object", "milk"), c("plain", "do we need?")],
				[c("object", "bread"), c("object", "cheese"), c("object", "fruit"), c("object", "money")],
			],
		},
		{
			kind: "text",
			title: "Nach dem Preis fragen",
			text: "Beim Preis heißt es *how much*. Bei mehreren Dingen nimmst du *are*.",
			chips: [
				[c("helper", "How much is"), c("object", "the bread?")],
				[c("helper", "How much are"), c("subject", "the apples?")],
			],
		},
		{
			kind: "text",
			title: "Der Trick mit der Packung",
			text: "Willst du Wasser oder Brot doch zählen? Zähle Flaschen, Laibe oder Stücke.",
			chips: [
				[c("subject", "a bottle of"), c("object", "water")],
				[c("subject", "two pieces of"), c("object", "cheese")],
			],
		},
	],
	rounds: [
		place(
			"boxes",
			"Welche Frage passt?",
			"Sortiere die Lebensmittel.",
			[
				["many", "*How many …?*", "subject"],
				["much", "*How much …?*", "object"],
			],
			[
				["eggs", "many", "Eier kannst du einzeln zählen."],
				["bananas", "many", "Das *-s* am Ende zeigt den Plural."],
				["apples", "many", "Sechs Äpfel liegen in der Tüte."],
				["milk", "much", "Milch ist flüssig. Zählen kannst du nur Flaschen."],
				["bread", "much", "Im Englischen zählt man *loaves of bread*."],
				["money", "much", "Münzen kann man zählen, *money* nicht."],
				["fruit", "much", "*Fruit* heißt Obst. Das hat auch im Deutschen keinen Plural."],
			],
			"Perfekt sortiert. Der Einkauf kann beginnen.",
		),
		talk(
			"Einkaufen am Marktstand",
			"Du bist Mia. Du brauchst Käse und Äpfel.",
			"arthur",
			"mia",
			[
				["Good morning! Can I help you?", [
					["Yes, please. How much is the cheese?", "So fragst du nach dem Preis.", true],
					["Yes. How many is the cheese?", "Nach dem Preis fragst du mit *how much*."],
				]],
				["It’s £3.20 for a big piece.", [
					["I’d like one piece, please.", "*I’d like* ist höflicher als *I want*.", true],
					["I’d like one cheese, please.", "Käse zählt man in Stücken: *a piece of …*"],
				]],
				["Here you are. Anything else?", [
					["How many apples are in the bag?", "Äpfel kannst du zählen.", true],
					["How much apples are in the bag?", "Äpfel sind zählbar. Welche Frage passt?"],
				]],
			],
			"Six apples! That’s £5.20 altogether.",
			"Käse 3,20 Pfund und Äpfel 2 Pfund: Dein Picknick ist gerettet.",
		),
		place(
			"rows",
			"Richtig verpackt",
			"Was gehört in welche Menge?",
			[
				["bottle", "*a bottle of*", "subject"],
				["loaf", "*a loaf of*", "subject"],
				["piece", "*a piece of*", "subject"],
				["bag", "*a bag of*", "subject"],
			],
			[
				["water", "bottle", "*Bottle* heißt Flasche."],
				["bread", "loaf", "*A loaf* ist ein Laib."],
				["cheese", "piece", "*A piece* ist ein Stück."],
				["apples", "bag", "*A bag* ist hier eine Tüte."],
			],
			"So kannst du auch Brot und Wasser zählen.",
		),
	],
	tips: [
		"Diese Dinge kannst du nicht einzeln zählen.",
		"Der Händler sagt: *There are … apples in the bag.*",
		"*Bread* ist nicht zählbar.",
		"Such im letzten Satz nach *altogether*.",
	],
	transfer: [
		type(
			"t1",
			"Ergänze: *How ___ eggs do we need for the cake?*",
			["many"],
			"Eier sind zählbar.",
		),
		type(
			"t2",
			"Ergänze: *How ___ money have you got?*",
			["much"],
			"*Money* ist nicht zählbar.",
		),
		choice(
			"t3",
			"Du möchtest zwei Brote kaufen. Was sagst du?",
			"Two loaves of bread, please.",
			[
				["Two breads, please.", "*Bread* hat keinen Plural."],
				["Two bread, please.", "Zähle die Laibe, nicht das Brot."],
			],
			"*A loaf, two loaves of bread.*",
		),
		choice(
			"t4",
			"Ein Käse kostet £3.20, die Äpfel kosten £2.00. Wie viel zahlst du?",
			"£5.20",
			[
				["£5.02", "Rechne nach: 3,20 plus 2,00."],
				["£1.20", "Hier wird zusammengezählt, nicht abgezogen."],
			],
			"3,20 + 2,00 = 5,20.",
		),
	],
	again: "Das Gespräch auf dem Markt noch einmal lesen",
	jobs: [
		"Schreib ein kurzes Verkaufsgespräch mit *How many*, *How much* und Preis.",
		"Party in der Küche: Was habt ihr, was fehlt noch? Vier Sätze.",
	],
	starts: ["Good morning! …", "How many …", "How much …", "I’d like …"],
	card: "Picnic time! Six apples and a big piece of cheese.",
};

const clothes: StudioLesson = {
	id: "e5-clothes-shopping",
	topic: "Kleidung, this, that, these, those",
	picture: shop,
	explore: {
		kind: "words",
		slots: ["~Leo zeigt auf etwas", ["~hier", "~da drüben"], "~, nämlich", ["~ein Teil", "~ein Paar"]],
		goal: "a1 b1",
		say: "*Those* jeans: weit weg und im Englischen immer Plural.",
	},
	finalLook: "a0 b0",
	hook: "Bring Leo dazu, *those* zu sagen! Stell beide Schalter um.",
	found: "Nah oder fern, eins oder mehrere: Daraus werden vier kleine Wörter.",
	pieces: [
		{
			kind: "text",
			title: "Hier bei dir",
			text: "Für ein Teil in deiner Nähe sagst du *this*, für mehrere *these*.",
			chips: [
				[c("subject", "this"), c("plain", "hoodie here")],
				[c("subject", "these"), c("plain", "trainers here")],
			],
		},
		{
			kind: "text",
			title: "Da drüben",
			text: "Für ein Teil weiter weg sagst du *that*, für mehrere *those*.",
			chips: [
				[c("object", "that"), c("plain", "raincoat over there")],
				[c("object", "those"), c("plain", "jeans over there")],
			],
		},
		{
			kind: "text",
			title: "Zwei Beine, zwei Schuhe",
			text: "Eine Hose hat zwei Beine. Deshalb steht sie im Englischen immer im Plural, genau wie Schuhe.",
			chips: [[c("subject", "jeans"), c("subject", "trousers"), c("subject", "shorts")], [c("subject", "trainers"), c("subject", "boots")]],
		},
		{
			kind: "text",
			title: "Im Laden",
			text: "Frag nach Größe und Preis. Auch hier zählt: eins oder mehrere?",
			chips: [
				[c("helper", "How much is"), c("subject", "this hoodie?")],
				[c("helper", "How much are"), c("object", "those jeans?")],
			],
		},
	],
	rounds: [
		spot(
			"Was meint Leo?",
			"Lies genau und tipp auf das Kleidungsstück.",
			"a0",
			[
				["hoodie", ...SHOP.hoodie, "~grüner Pulli auf dem Tisch", 62],
				["trainers", ...SHOP.trainers, "~weiße Schuhe auf dem Tisch", 58],
				["raincoat", ...SHOP.raincoat, "~gelber Mantel an der Stange", 64],
				["jeans", ...SHOP.jeans, "~blaue Hose an der Stange", 64],
			],
			[
				["I like those over there. They’re blue.", "jeans", "*Those* ist Plural und weit weg."],
				["Look at these! They’re white.", "trainers", "*These* ist Plural und ganz nah."],
				["Is that size M?", "raincoat", "*That* ist ein einzelnes Teil weiter weg."],
				["This is my size.", "hoodie", "*This* ist ein einzelnes Teil ganz nah."],
			],
			"Du hörst schon am kleinen Wort, was Leo meint.",
		),
		place(
			"boxes",
			"Vier kleine Wörter",
			"Welches Wort passt davor?",
			[
				["this", "*this*", "subject"],
				["these", "*these*", "owner"],
				["that", "*that*", "object"],
				["those", "*those*", "place"],
			],
			[
				["T-shirt in my hand", "this", "Ein Teil, und es ist in der Hand."],
				["shoes on my feet", "these", "Zwei Schuhe, und sie sind ganz nah."],
				["coat over there", "that", "Ein Teil, aber weiter weg."],
				["boots over there", "those", "Mehrere, und sie stehen weiter weg."],
				["jumper here", "this", "*Here* heißt nah. Es ist ein Teil."],
				["shorts by the window", "those", "Eine Hose steht im Plural. Das Fenster ist weiter weg."],
			],
			"Nah, fern, eins, viele: alles im Griff.",
		),
		talk(
			"Beratung im Laden",
			"Du bist Leo. Frag nach Größe und Preis.",
			"holly",
			"leo",
			[
				["Hello! Can I help you?", [
					["Yes, please. Is this hoodie size S?", "Du fragst nach der Größe.", true],
					["Yes, please. Is these hoodie size S?", "Ein Pulli ist ein einzelnes Teil."],
				]],
				["Yes, it is. It’s £8.", [
					["And how much are those jeans?", "Jeans stehen im Plural: *are those*.", true],
					["And how much is that jeans?", "Eine Hose hat zwei Beine. Eins oder mehrere?"],
				]],
				["Those jeans are £10.", [
					["I’ll take the hoodie, please.", "So sagst du, was du nimmst.", true],
					["I become the hoodie, please.", "*Become* heißt werden. Willst du ein Pulli werden?"],
				]],
			],
			"Great choice! Here you are.",
			"Ein guter Kauf und ein gutes Gespräch.",
		),
	],
	tips: [
		"Jeans sind Plural, und das Fenster ist weit weg.",
		"Such den grünen Kapuzenpulli im Gespräch.",
		"Ein Mantel, und er hängt weiter weg.",
		"Mehrere Schuhe, und sie sind ganz nah.",
	],
	transfer: [
		choice(
			"t1",
			"Du hältst zwei Handschuhe in der Hand. Was sagst du?",
			"I like these gloves.",
			[
				["I like this gloves.", "Es sind zwei Handschuhe."],
				["I like those gloves.", "Sie sind in deiner Hand, also nah."],
			],
			"Nah und mehrere: *these*.",
		),
		type(
			"t2",
			"Ergänze: *Can you see ___ bird over there on the roof?*",
			["that"],
			"Ein Vogel, weit weg: *that*.",
		),
		tap(
			"t3",
			"Ein Wort passt nicht zum Rest. Tipp es an.",
			["How", "much", "is", "those", "trousers?"],
			[2],
			"*Trousers* sind Plural: *How much are those trousers?*",
		),
		type(
			"t4",
			"Ergänze: *___ shoes here are too small.*",
			["these"],
			"*Here* zeigt nah, *shoes* sind mehrere.",
		),
	],
	again: "Das Gespräch im Laden noch einmal lesen",
	jobs: [
		"Vier Sätze im Kleiderladen: *this*, *that*, *these* und *those*.",
		"Was trägst du im Winter, und was trägst du gerade?",
	],
	starts: ["I like this …", "Look at that …", "These trainers …", "How much are those …"],
	card: "My new green hoodie was only £8. Do you like it?",
};

const health: StudioLesson = {
	id: "e5-health-illness",
	topic: "Krank sein, Rat geben mit should",
	picture: firstAid,
	explore: {
		kind: "choose",
		options: [
			{ text: "a headache", say: "*I’ve got a headache.* Der Kopf tut ihm weh." },
			{ text: "a sore throat", say: "*I’ve got a sore throat.* Der Hals ist rau und schmerzt." },
			{ text: "a stomach ache", say: "*I’ve got a stomach ache.* Der Bauch zwickt." },
			{ text: "a temperature", say: "*I’ve got a temperature.* Jonas hat Fieber." },
		],
	},
	finalLook: "5",
	hook: "Jonas geht es nicht gut. *What’s the matter?* Probier die Wörter aus.",
	found: "Fast alles sagst du mit *I’ve got a …* Mrs Patel weiß jetzt Bescheid.",
	pieces: [
		{
			kind: "text",
			title: "Nachfragen und antworten",
			text: "Mit *What’s the matter?* fragst du, was los ist. Tut ein Körperteil weh, hilft *hurts*.",
			chips: [
				[c("verb", "What’s the matter?")],
				[c("subject", "I’ve got a cough.", "Husten"), c("subject", "My knee hurts.")],
			],
		},
		{
			kind: "text",
			title: "Ein guter Rat: should",
			text: "*Should* heißt „sollte“. Danach kommt das Verb in der Grundform.",
			chips: [[c("subject", "You"), c("helper", "should"), c("verb", "drink"), c("object", "some water.")]],
		},
		{
			kind: "text",
			title: "Lieber nicht: shouldn’t",
			text: "Rätst du von etwas ab, nimmst du *shouldn’t*.",
			chips: [[c("subject", "He"), c("helper", "shouldn’t"), c("verb", "play"), c("object", "football.")]],
		},
		{
			kind: "text",
			title: "Kein -s, kein to",
			text: "Auch bei *he* und *she* bleibt das Verb unverändert.",
			chips: [[c("subject", "She"), c("helper", "should"), c("verb", "stay"), c("place", "in bed.")]],
		},
	],
	rounds: [
		spot(
			"Wo tut es weh?",
			"Lies, was Jonas sagt, und tipp auf die Stelle.",
			"0",
			[
				["head", ...BODY.head, "~Kopf", 38],
				["throat", BODY.throat[0], BODY.throat[1], "~Hals", 24],
				["stomach", ...BODY.stomach, "~Bauch", 40],
				["knee", ...BODY.knee, "~Knie", 34],
			],
			[
				["I’ve got a headache.", "head", "*Head* heißt Kopf."],
				["My knee hurts.", "knee", "*Knee* sieht fast aus wie „Knie“. Das k bleibt stumm."],
				["I’ve got a stomach ache.", "stomach", "*Stomach* heißt Bauch oder Magen."],
				["I’ve got a sore throat.", "throat", "*Throat* ist der Hals von innen."],
			],
			"Gut hingehört. Jetzt kann Mrs Patel helfen.",
		),
		place(
			"boxes",
			"Guter Rat?",
			"Jonas hat Fieber. Was sollte er tun und was nicht?",
			[
				["yes", "*He should …*", "owner"],
				["no", "*He shouldn’t …*", "verb"],
			],
			[
				["drink some water", "yes", "Trinken tut ihm gut."],
				["rest on the couch", "yes", "*Rest* heißt sich ausruhen."],
				["stay in bed", "yes", "Mit Fieber gehört man ins Bett."],
				["play football", "no", "Mit Fieber macht man keinen Sport."],
				["go back to sports class", "no", "Das hat Mrs Patel ausdrücklich gesagt."],
				["stay up late", "no", "*Stay up late* heißt lange aufbleiben."],
			],
			"Mit diesem Rat kann Jonas sich gut erholen.",
		),
		mixer(
			"Schreib den Rat richtig",
			"Achte auf das Verb hinter *should*.",
			null,
			[
				["You should", [
					["drink", "Die Grundform passt.", true],
					["to drink", "Nach *should* steht kein *to*."],
					["drinking", "Nach *should* folgt die Grundform."],
				], "warm tea."],
				["She should", [
					["stay", "Auch bei *she* kein -s.", true],
					["stays", "*Should* hat das schon erledigt: kein -s."],
				], "at home."],
				["He", [
					["shouldn’t run", "Von etwas abraten: *shouldn’t* plus Grundform.", true],
					["doesn’t should run", "*Should* braucht kein *does*."],
				], "today."],
			],
			"Drei gute Ratschläge ohne Fehler.",
		),
	],
	tips: [
		"Nach *should* steht das Verb ganz ohne Endung.",
		"Such im Dialog nach *sore*.",
		"Jonas soll es nicht tun. Welche Form ist verneint?",
		"Such nach einer Uhrzeit mit *a.m.*",
	],
	transfer: [
		type(
			"t1",
			"Ergänze: *Your room is a mess. You ___ tidy it up.*",
			["should"],
			"Ein Rat steht mit *should*.",
		),
		choice(
			"t2",
			"Emma hat Husten. Welcher Rat ist richtig geschrieben?",
			"She should drink warm tea.",
			[
				["She should drinks warm tea.", "Nach *should* steht kein -s."],
				["She shoulds drink warm tea.", "*Should* bekommt nie eine Endung."],
			],
			"*Should* und Grundform, immer gleich.",
		),
		tap(
			"t3",
			"Was ist hier überflüssig? Tipp das Wort an.",
			["You", "should", "to", "go", "to", "bed", "early."],
			[2],
			"Nach *should* folgt direkt das Verb.",
		),
		choice(
			"t4",
			"Mrs Patel sagt: *He shouldn’t go back to sports class today.* Was sagst du Jonas?",
			"~Du sollst heute nicht mehr in den Sportunterricht.",
			[
				["~Du musst jetzt sofort zum Sport.", "Achte auf *shouldn’t*."],
				["~Du solltest morgen Sport machen.", "*Today* heißt heute."],
			],
			"Du gibst den Rat sinngemäß weiter.",
		),
	],
	again: "Das Gespräch im Sanitätsraum noch einmal lesen",
	jobs: ["Erkläre Jonas auf Deutsch, was Mrs Patel ihm rät.", "Emma ist krank. Tröste sie und gib ihr vier Tipps."],
	starts: ["~Mrs Patel sagt, dass …", "~Du sollst heute …", "~Deine Gastmutter …"],
	card: "Get well soon, Jonas! You should rest today.",
};

const consumer: StudioLesson = {
	id: "e5-smart-consumer",
	topic: "Diagramm lesen, klug einkaufen",
	picture: greenChart,
	explore: {
		kind: "choose",
		options: [
			{ text: "a refillable bottle", say: "85 von 100 Kindern füllen ihre Flasche immer wieder auf." },
			{ text: "a cloth bag", say: "70 von 100 nehmen einen Stoffbeutel mit." },
			{ text: "swap books and games", say: "55 von 100 reparieren oder tauschen." },
			{ text: "fruit without plastic", say: "40 von 100 kaufen Obst ohne Plastik." },
		],
	},
	finalLook: "all",
	hook: "Wie viele Kinder aus Bristol tun das? Tipp und lass den Balken wachsen.",
	found: "Der höchste Balken gehört der Flasche, der niedrigste dem Obst ohne Plastik.",
	pieces: [
		{
			kind: "text",
			title: "Erst die Überschrift",
			text: "Lies zuerst, worum es geht und was gezählt wird. Hier sind es Prozent von 100 Kindern.",
			chips: [[c("subject", "The chart shows"), c("object", "green habits.")]],
		},
		{
			kind: "text",
			title: "Dann hoch und niedrig",
			text: "Nenne den höchsten und den niedrigsten Wert. Mit *while* stellst du sie gegenüber.",
			look: "all",
			chips: [[c("subject", "85 percent use a bottle,"), c("time", "while"), c("object", "40 percent buy loose fruit.")]],
		},
		{
			kind: "text",
			title: "Sag, warum",
			text: "Mit *because* begründest du, mit *should* gibst du einen Rat.",
			chips: [
				[c("subject", "We should use a cloth bag"), c("time", "because")],
				[c("object", "plastic is bad for nature.")],
			],
		},
		{
			kind: "text",
			title: "Clever mit Taschengeld",
			text: "*Pocket money* ist Taschengeld. Frag dich vor dem Kauf: Brauche ich das, oder kann ich es leihen oder tauschen?",
			chips: [[c("verb", "borrow", "leihen"), c("verb", "swap", "tauschen"), c("verb", "repair", "reparieren")]],
		},
	],
	rounds: [
		spot(
			"Lies das Diagramm",
			"Tipp auf den passenden Balken.",
			"all",
			[
				["b1", COLUMNS[0], 210, "~Balken 85 Prozent", 58],
				["b2", COLUMNS[1], 230, "~Balken 70 Prozent", 58],
				["b3", COLUMNS[2], 256, "~Balken 55 Prozent", 58],
				["b4", COLUMNS[3], 276, "~Balken 40 Prozent", 54],
			],
			[
				["Which habit has the highest percentage?", "b1", "*Highest* heißt am höchsten."],
				["Which bar shows 55 percent?", "b3", "55 heißt *fifty-five*."],
				["Which habit has the lowest percentage?", "b4", "*Lowest* heißt am niedrigsten."],
				["How many pupils take a cloth bag?", "b2", "*A cloth bag* ist ein Stoffbeutel."],
			],
			"Du liest Diagramme wie ein Profi.",
		),
		place(
			"boxes",
			"Klug oder nicht?",
			"Was sollten wir tun?",
			[
				["yes", "*We should …*", "owner"],
				["no", "*We shouldn’t …*", "verb"],
			],
			[
				["take a cloth bag", "yes", "Der Beutel hält viele Jahre."],
				["repair broken toys", "yes", "*Repair* heißt reparieren."],
				["swap old games", "yes", "Tauschen kostet nichts und macht Spaß."],
				["buy new things every week", "no", "Brauchst du wirklich jede Woche etwas Neues?"],
				["throw away a good bottle", "no", "*Throw away* heißt wegwerfen."],
			],
			"Gut für die Umwelt und fürs Taschengeld.",
		),
		mixer(
			"Schreib über das Diagramm",
			"Welche Wörter stimmen mit dem Bild überein?",
			["1", "all", "all", "all"],
			[
				["85 percent bring", [
					["a refillable bottle", "Das ist der höchste Balken.", true],
					["a plastic bottle", "Es geht um Flaschen, die man wieder auffüllt."],
				], "to school."],
				["Only", [
					["40 percent", "Das ist der niedrigste Wert.", true],
					["70 percent", "Das ist der Wert für den Stoffbeutel."],
				], "buy fruit without plastic."],
				["We should swap games", [
					["because", "Jetzt folgt eine Begründung.", true],
					["but", "Hier folgt kein Gegensatz, sondern ein Grund."],
				], "it saves money."],
			],
			"Ein kurzer Bericht, und jede Zahl stimmt.",
		),
	],
	tips: [
		"Welcher Balken ist am höchsten?",
		"Such den Balken mit dem Stoffbeutel.",
		"Such den Balken mit dem Tauschen.",
		"Das Geld steckt in der Hosentasche, *pocket*.",
	],
	transfer: [
		choice(
			"t1",
			"In einer anderen Klasse fahren 60 % mit dem Rad und 25 % mit dem Bus. Welcher Satz stimmt?",
			"60 percent cycle, while 25 percent take the bus.",
			[
				["25 percent cycle, while 60 percent take the bus.", "Vergleiche die Zahlen noch einmal."],
				["All pupils take the bus.", "*All* heißt alle, also 100 Prozent."],
			],
			"*While* stellt die beiden Werte gegenüber.",
		),
		tap(
			"t2",
			"Tipp die Begründung an.",
			["I take a cloth bag", "to the supermarket", "because it reduces waste."],
			[2],
			"Nach *because* steht der Grund.",
		),
		type(
			"t3",
			"Ergänze das Gegenteil: *the highest value and the ___ value*",
			["lowest"],
			"*Highest* und *lowest* sind Gegensätze.",
		),
		choice(
			"t4",
			"Dein Fahrradlicht ist kaputt. Was tut ein *smart consumer* zuerst?",
			"I try to repair it.",
			[
				["I buy a new bike.", "Muss wirklich das ganze Rad neu sein?"],
				["I throw the bike away.", "Das kostet viel und macht Müll."],
			],
			"Erst reparieren, dann leihen oder tauschen, dann kaufen.",
		),
	],
	again: "Den Bericht noch einmal lesen",
	jobs: [
		"Beschreibe das Diagramm: Thema, höchster Wert, niedrigster Wert, und du?",
		"Schreib ein Plakat mit *should*, *shouldn’t* und *because*.",
	],
	starts: ["The bar chart shows …", "85 percent …", "Only 40 percent …", "I always …"],
	card: "My old bottle is my best friend. No plastic today!",
};

export const EVERYDAY: StudioLesson[] = [
	greetings,
	family,
	pets,
	festivals,
	food,
	clothes,
	health,
	consumer,
];
