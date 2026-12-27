// Fifth stop, Bordeaux: school life, free time, the clock, plans for
// tomorrow and an invitation.
import {
	afternoon,
	dayClock,
	invitationCard,
	LINES,
	nowAndTomorrow,
	openSchool,
	ROOMS,
} from "../scenes/bordeaux";
import { clockLabel, spokenTime } from "../tools";
import type { Control, StudioLesson } from "../types";
import { c, choice, mixer, place, shunt, spot, talk, tap, tune, type } from "./make";

const ecole: StudioLesson = {
	id: "f5-ecole",
	topic: "Schule: lesen, sagen, schreiben",
	picture: openSchool,
	explore: {
		kind: "finds",
		spots: [
			{ id: "salle", x: ROOMS.salle[0], y: ROOMS.salle[1], r: 60, label: "~Klassenzimmer", ask: "Klassenzimmer:", answer: "*La salle de classe*: Lina schreibt. *Elle écrit*." },
			{ id: "biblio", x: ROOMS.biblio[0], y: ROOMS.biblio[1], r: 60, label: "~Bücherei", ask: "Bücherei:", answer: "*La bibliothèque*: Noé liest. *Il lit*." },
			{ id: "cantine", x: ROOMS.cantine[0], y: ROOMS.cantine[1], r: 60, label: "~Mensa", ask: "Mensa:", answer: "*La cantine*: Zoé isst. *Elle mange*." },
			{ id: "cour", x: ROOMS.cour[0], y: ROOMS.cour[1], r: 60, label: "~Schulhof", ask: "Schulhof:", answer: "*La cour*: Léo spielt. *Il joue*." },
		],
	},
	finalLook: "biblio",
	hook: "Unsere Schule zum Hineinschauen! Tipp in jeden Raum: Wer macht was?",
	found: "Vier Orte, vier Tätigkeiten. *Lire* und *écrire* sind neu und unregelmäßig.",
	pieces: [
		{
			kind: "text",
			title: "Lire und écrire",
			text: "Bei einer Person hörst du den Stamm kurz. In der Mehrzahl kommt ein Laut dazu: s bei *lire*, v bei *écrire*.",
			look: "salle biblio",
			chips: [
				[c("verb", "je lis"), c("verb", "elle lit"), c("verb", "nous lisons"), c("verb", "ils lisent")],
				[c("object", "j’écris"), c("object", "elle écrit"), c("object", "nous écrivons"), c("object", "ils écrivent")],
			],
		},
		{
			kind: "text",
			title: "Dire: sagen",
			text: "*Dire* funktioniert fast wie *lire*. Aber Achtung: *vous dites*! Das ist wie bei *vous faites* und *vous êtes*.",
			look: "salle",
			chips: [
				[c("verb", "je dis"), c("verb", "elle dit"), c("verb", "nous disons")],
				[c("helper", "vous dites", "Ausnahme"), c("verb", "ils disent")],
			],
		},
	],
	rounds: [
		spot(
			"Führung durch die Schule",
			"Lies den Satz und tipp in den richtigen Raum.",
			"0",
			[
				["salle", ...ROOMS.salle, "~Klassenzimmer", 64],
				["biblio", ...ROOMS.biblio, "~Bücherei", 64],
				["cantine", ...ROOMS.cantine, "~Mensa", 64],
				["cour", ...ROOMS.cour, "~Schulhof", 64],
			],
			[
				["Ici, on lit un livre.", "biblio", "*Lire* heißt „lesen“. Wo stehen viele Bücher?"],
				["Ici, on joue au foot.", "cour", "*Jouer* heißt „spielen“. Wo ist Platz dafür?"],
				["Ici, nous écrivons une phrase.", "salle", "*Écrire* heißt „schreiben“. Wo hängt eine Tafel?"],
				["À midi, nous mangeons ici.", "cantine", "*Manger* heißt „essen“."],
			],
			"Du findest dich in der Schule zurecht.",
		),
		place(
			"boxes",
			"Lesen, sagen, schreiben",
			"Welche Form gehört zu welchem Verb?",
			[
				["lire", "*lire*", "verb"],
				["dire", "*dire*", "owner"],
				["ecrire", "*écrire*", "object"],
			],
			[
				["nous lisons", "lire", "Am Anfang steht ein l."],
				["ils lisent", "lire", "Am Anfang steht ein l."],
				["vous dites", "dire", "Am Anfang steht ein d."],
				["elle dit", "dire", "Am Anfang steht ein d."],
				["j’écris", "ecrire", "Am Anfang steht *écri-*."],
				["nous écrivons", "ecrire", "In der Mehrzahl steckt ein v."],
			],
			"Sechs Formen, drei Verben: sauber sortiert.",
		),
		mixer(
			"Ein Vormittag",
			"Wähle die passende Form.",
			null,
			[
				["Vous", [
					["disez", "Klingt logisch, gibt es aber nicht."],
					["dites", "*Vous dites*: die Ausnahme.", true],
					["disent", "*Disent* gehört zu *ils*."],
				], "bonjour."],
				["Nous", [
					["lisons", "*-ons* gehört zu *nous*.", true],
					["lit", "*Lit* gehört zu *il* und *elle*."],
					["lisez", "*Lisez* gehört zu *vous*."],
				], "un texte."],
				["Ils", [
					["écrivez", "*Écrivez* gehört zu *vous*."],
					["écrit", "*Écrit* gehört zu *il* und *elle*."],
					["écrivent", "Mehrere: *-ent*, mit v.", true],
				], "une carte."],
			],
			"Auch *vous dites* sitzt.",
		),
	],
	tips: [
		"Es ist eine Ausnahme, die auf *-tes* endet.",
		"Im Stamm steckt ein v.",
		"Kurzer Stamm und ein t am Ende.",
	],
	slips: [
		"Das klingt logisch, aber diese Form gibt es nicht.",
		"*Disent* gehört zu *ils* und *elles*.",
	],
	bonus: [
		tap(
			"b1",
			"Bei welchen drei Verben endet die *vous*-Form nicht auf *-ez*? Tippe alle drei an.",
			["lire", "dire", "écrire", "faire", "être"],
			[1, 3, 4],
			"Bei *dire* (*vous dites*), *faire* (*vous faites*) und *être* (*vous êtes*) endet die *vous*-Form auf *-tes* statt auf *-ez*; *lire* (*vous lisez*) und *écrire* (*vous écrivez*) enden auf *-ez*.",
		),
		choice(
			"t3",
			"Du möchtest ein Buch ausleihen. Wohin gehst du?",
			"à la bibliothèque",
			[
				["à la cantine", "Dort isst man."],
				["dans la cour", "Das ist der Schulhof."],
			],
			"*La bibliothèque* ist die Schulbücherei (*la cantine* ist die Mensa, *la cour* der Schulhof).",
		),
	],
	again: "Text über die Schule lesen",
	jobs: [
		"Beschreibe drei Tätigkeiten in der Schule: mit *lire*, *dire* und *écrire*.",
		"Beschreibe eine Gruppe und ein Kind: Sätze mit *ils* und *tu*.",
	],
	starts: ["Nous lisons …", "Vous dites …", "J’écris …"],
	card: "À la bibliothèque, on lit !",
};

const loisirs: StudioLesson = {
	id: "f5-loisirs",
	topic: "Freizeit und prendre",
	picture: afternoon,
	explore: {
		kind: "words",
		slots: [["Je prends", "Nous prenons", "Ils prennent"], ["le ballon", "le bus", "une tablette"], "."],
		goal: "a2 b1",
		say: "*Ils prennent le bus.* Bei *ils* stehen zwei n.",
		also: {
			"a0 b0": "Lina nimmt den Ball.",
			"a0 b1": "Lina fährt mit dem Bus: auch das ist *prendre*!",
			"a0 b2": "Lina nimmt ein Tablet.",
			"a1 b0": "Lina und Noé nehmen den Ball.",
			"a1 b1": "Lina und Noé fahren mit dem Bus. Und Zoé und Léo?",
			"a1 b2": "Lina und Noé nehmen ein Tablet.",
			"a2 b0": "Zoé und Léo nehmen den Ball. Sie wollen aber Bus fahren.",
			"a2 b2": "Zoé und Léo nehmen ein Tablet. Sie wollen aber Bus fahren.",
		},
	},
	finalLook: "a2 b1",
	hook: "Schule aus! Zoé und Léo fahren mit dem Bus. Tausche die Wörter, bis der Satz das sagt.",
	found: "*Prendre* heißt „nehmen“, und beim Bus heißt es „fahren mit“.",
	pieces: [
		{
			kind: "text",
			title: "Prendre hat drei Stämme",
			text: "Einzahl mit d, Mehrzahl ohne d. Bei *ils* und *elles* verdoppelt sich das n.",
			look: "a1 b1",
			chips: [
				[c("verb", "je prends"), c("verb", "tu prends"), c("verb", "elle prend")],
				[c("object", "nous prenons"), c("object", "vous prenez")],
				[c("helper", "ils prennent", "zwei n")],
			],
		},
		{
			kind: "text",
			title: "Spielen oder machen",
			text: "Mannschaftsspiele: *jouer au*. Viele andere Sportarten: *faire du*. Am Tablet spielst du *sur une tablette*.",
			look: "a0 b2",
			chips: [
				[c("verb", "je joue"), c("object", "au foot")],
				[c("verb", "je fais"), c("object", "du vélo")],
				[c("verb", "je joue"), c("object", "sur une tablette")],
			],
		},
	],
	rounds: [
		mixer(
			"Los geht’s nach der Schule",
			"Wähle die passende Form.",
			["a0 b0", "a0 b0", "a1 b1", "a2 b2"],
			[
				["Je", [
					["prends", "*Je* und *tu*: mit d und s.", true],
					["prend", "*Prend* gehört zu *il* und *elle*."],
				], "le ballon."],
				["Nous", [
					["prendons", "In der Mehrzahl fällt das d weg."],
					["prennons", "Zwei n stehen nur bei *ils* und *elles*."],
					["prenons", "Ohne d, mit einem n.", true],
				], "le bus."],
				["Ils", [
					["prenent", "Bei *ils* brauchst du zwei n."],
					["prennent", "Zwei n bei *ils* und *elles*.", true],
				], "une tablette."],
			],
			"d, n oder nn: Du hast alle drei Stämme erkannt.",
		),
		place(
			"boxes",
			"Was passt zusammen?",
			"Welches Verb gehört zum Hobby?",
			[
				["prendre", "*prendre*", "verb"],
				["jouer", "*jouer*", "object"],
				["faire", "*faire*", "place"],
			],
			[
				["le bus", "prendre", "Ein Verkehrsmittel „nimmt“ man."],
				["le ballon", "prendre", "Den Ball nimmst du in die Hand."],
				["au foot", "jouer", "*Jouer* steht mit *à*: *au foot*."],
				["au tennis", "jouer", "*Jouer* steht mit *à*: *au tennis*."],
				["du vélo", "faire", "*Faire* steht mit *de*: *du vélo*."],
				["du sport", "faire", "*Faire* steht mit *de*: *du sport*."],
			],
			"*Jouer au*, *faire du*: Das kleine Wort verrät das Verb.",
		),
		shunt(
			"Der Freizeit-Zug",
			"Kupple zwei verschiedene Züge.",
			[
				["s", "subject", "nous", "Nous"],
				["v", "verb", "prenons"],
				["o", "object", "le bus"],
				["t", "time", "après l’école", "Après l’école,"],
			],
			["s", "v", "o"],
			["v", "t", "o", "s"],
			2,
			"*Après l’école* darf vorne oder hinten stehen.",
		),
	],
	tips: [
		"Bei *ils* verdoppelt sich ein Buchstabe.",
		"Ohne d, mit nur einem n.",
		"Einzahl mit d, und am Ende steht ein s.",
	],
	slips: [
		"*Prenons* gehört zu *nous*.",
		"*Prend* gehört zu *il* und *elle*.",
	],
	bonus: [
		type(
			"t1",
			"*Apprendre* heißt „lernen“ und geht wie *prendre*. Ergänze: *Ils ___ le français.*",
			["apprennent"],
			"Wie bei *prendre* verdoppelt sich bei *ils* das *n*: *Ils apprennent le français.*",
		),
		tap(
			"b1",
			"In fünf Sätzen über Freizeit und Sport stecken zwei Fehler bei *jouer*, *faire* und *prendre*. Tippe beide falschen Sätze an.",
			[
				"Nous faisons au foot.",
				"Tu prends le bus pour aller au parc.",
				"Elle fait du vélo après l’école.",
				"Ils jouent sur une tablette.",
				"Je joue du sport le samedi.",
			],
			[0, 4],
			"*Nous faisons au foot.* (richtig: *Nous jouons au foot.*) und *Je joue du sport le samedi.* (richtig: *Je fais du sport le samedi.*) sind falsch: Mannschaftssport steht mit *jouer au*, *sport* und *vélo* mit *faire du*.",
		),
	],
	again: "Text über den Nachmittag lesen",
	jobs: [
		"Beschreibe zwei Hobbys und ein Verkehrsmittel mit *prendre* und *jouer*.",
		"Plane einen Nachmittag für eine Gruppe: Bildschirm und eine Pause draußen.",
	],
	starts: ["Je joue …", "Nous prenons …", "Après l’école, …"],
	card: "Nous prenons le bus !",
};

const TIME: Control[] = [
	{ id: "h", label: "Stunde", stops: Array.from({ length: 24 }, (_, i) => String(i)), slider: true },
	{ id: "m", label: "Minuten", stops: ["00", "15", "30", "45"] },
];
const readTime = ([h, m]: number[]): string => {
	const timetable = clockLabel(h, m * 15);
	const spoken = spokenTime(h, m * 15);
	return timetable === spoken ? `*Il est ${spoken}.*` : `*Il est ${spoken}.* Fahrplan: *${timetable}*`;
};
const at15 = (h: number, m: number) => ([a, b]: number[]) => a % 12 === h && b === m;
const heures: StudioLesson = {
	id: "f5-heures",
	topic: "Die Uhrzeit",
	picture: dayClock,
	explore: {
		kind: "tune",
		controls: TIME,
		start: [8, 0],
		read: readTime,
		goal: ([h, m]) => h === 15 && m === 3,
	},
	finalLook: "h15 m2",
	hook: "Unser Tag läuft! Stelle 15:45 Uhr ein. Was passiert mit der Stunde?",
	found: "15:45 ist *quatre heures moins le quart*: vier Uhr minus ein Viertel.",
	pieces: [
		{
			kind: "text",
			title: "Volle, halbe und Viertelstunden",
			text: "*Et demie* heißt „und eine halbe“. Zähle also weiter: *trois heures et demie* ist halb vier, nicht halb drei!",
			look: "h15 m2",
			chips: [
				[c("time", "trois heures", "3:00")],
				[c("time", "trois heures"), c("helper", "et quart", "3:15")],
				[c("time", "trois heures"), c("helper", "et demie", "3:30")],
			],
		},
		{
			kind: "text",
			title: "Viertel vor",
			text: "Ab der halben Stunde schaust du nach vorn: vier Uhr *moins le quart*. *Moins* heißt „minus“.",
			look: "h15 m3",
			chips: [[c("time", "quatre heures"), c("helper", "moins le quart", "3:45")]],
		},
		{
			kind: "text",
			title: "Mittag, Mitternacht und Termine",
			text: "12 Uhr ist *midi*, 0 Uhr *minuit*. Auf Fahrplänen zählt man bis 24. Bei Terminen steht *à*.",
			look: "h12 m0",
			chips: [
				[c("time", "à midi"), c("time", "à huit heures")],
				[c("time", "quinze heures trente", "15:30")],
			],
		},
	],
	rounds: [
		tune(
			"Stell die Uhr",
			"Lies die Uhrzeit und stelle sie ein. Tag oder Nacht ist egal.",
			TIME,
			[8, 0],
			([h, m]) => `Eingestellt: ${h}:${m ? m * 15 : "00"} Uhr`,
			[
				["Il est sept heures et quart.", at15(7, 1), "*Et quart*: ein Viertel danach."],
				["Il est neuf heures et demie.", at15(9, 2), "*Et demie*: Die halbe Stunde kommt nach neun."],
				["Il est onze heures moins le quart.", at15(10, 3), "*Moins*: Es ist noch nicht elf."],
				["Il est vingt et une heures.", ([h, m]) => h === 21 && m === 0, "So steht es auf dem Fahrplan: 21 Uhr."],
			],
			"Vier Uhrzeiten, alle pünktlich!",
		),
		place(
			"rows",
			"Linas Tag",
			"Was passt zur Uhrzeit?",
			[
				["7", "*sept heures*", "time"],
				["8", "*huit heures*", "time"],
				["12", "*midi*", "time"],
				["1530", "*quinze heures trente*", "time"],
				["0", "*minuit*", "time"],
			],
			[
				["~Lina packt ihre Tasche.", "7", "Das ist vor Schulbeginn."],
				["~Der Unterricht beginnt.", "8", "*Huit* ist 8."],
				["~Alle essen in der Mensa.", "12", "Das ist mitten am Tag."],
				["~Der Club beginnt um 15:30 Uhr.", "1530", "*Quinze* ist 15, *trente* ist 30."],
				["~Alle schlafen längst.", "0", "Das ist mitten in der Nacht."],
			],
			"Der ganze Tag ist geplant.",
		),
		mixer(
			"Zwei Arten, eine Zeit",
			"Ergänze die fehlende Angabe.",
			["h15 m2", "h15 m2", "h15 m3", "h16 m1"],
			[
				["15:30 : quinze heures", [
					["trente", "Fahrplan: Die Minuten stehen als Zahl.", true],
					["et demie", "*Et demie* gehört zur Zählung bis zwölf."],
				], "."],
				["15:45 : quatre heures", [
					["et quart", "Das wäre 16:15 Uhr."],
					["moins le quart", "Es fehlt ein Viertel bis vier.", true],
				], "."],
				["16:15 : quatre heures", [
					["et quart", "Ein Viertel nach vier.", true],
					["et demie", "Das wäre 16:30 Uhr."],
				], "."],
			],
			"Du kannst Fahrplan und Gespräch.",
		),
	],
	tips: [
		"*Et demie*: Zähle die halbe Stunde dazu.",
		"30 als Zahlwort.",
		"Das Wort heißt „minus“.",
	],
	slips: [
		"3 h 15 ist *trois heures et quart*.",
		"Vorsicht: *Et demie* kommt nach drei, nicht davor.",
	],
	bonus: [
		choice(
			"t1",
			"Noé sagt: *On joue à cinq heures et demie.* Wann musst du da sein?",
			"~um halb sechs",
			[
				["~um halb fünf", "Im Deutschen zählt „halb“ zur nächsten Stunde."],
				["~um Viertel nach fünf", "Das wäre *cinq heures et quart*."],
			],
			"*Cinq heures et demie* heißt 5 Uhr plus eine halbe Stunde (5:30 Uhr), auf Deutsch also um halb sechs.",
		),
		tap(
			"t3",
			"Welche Angaben meinen 12 Uhr oder 0 Uhr? Tippe alle an.",
			["midi", "deux heures", "minuit", "dix heures"],
			[0, 2],
			"*Midi* meint 12 Uhr mittags und *minuit* 0 Uhr (Mitternacht).",
		),
	],
	again: "Linas Tag noch einmal lesen",
	jobs: [
		"Schreibe drei Termine eines erfundenen Tages. Einer ist um 15:30 Uhr.",
		"Der Club beginnt um 15:45 Uhr. Sag es auf zwei Arten und erkläre *moins*.",
	],
	starts: ["Le cours commence à …", "À midi, je …", "Le club commence à …"],
	card: "Il est trois heures et demie !",
};

const FUTURE: Control[] = [
	{ id: "a", label: "Was?", stops: ["jouer", "lire", "prendre le bus"] },
	{ id: "t", label: "Wann?", stops: ["maintenant", "demain"] },
];
const futur: StudioLesson = {
	id: "f5-futur",
	topic: "Pläne für morgen",
	picture: nowAndTomorrow,
	explore: {
		kind: "tune",
		controls: FUTURE,
		start: [0, 0],
		read: ([a, t]) =>
			t
				? `*Demain, je vais ${FUTURE[0].stops[a]}.*`
				: `*Maintenant, je ${["joue", "lis", "prends le bus"][a]}.*`,
		goal: ([a, t]) => a === 1 && t === 1,
	},
	finalLook: "a0 t1",
	hook: "Jetzt spiele ich. Aber morgen will ich lesen. Stelle das ein!",
	found: "Für morgen brauchst du nur *vais* und das Verb, wie es im Wörterbuch steht.",
	pieces: [
		{
			kind: "text",
			title: "Aller und Infinitiv",
			text: "Nur *aller* ändert sich mit der Person. Das zweite Verb bleibt im Infinitiv. Das heißt *futur proche*.",
			look: "a0 t1",
			chips: [
				[c("time", "Demain,"), c("subject", "je"), c("helper", "vais"), c("verb", "jouer.")],
				[c("time", "Demain,"), c("subject", "nous"), c("helper", "allons"), c("verb", "jouer.")],
				[c("time", "Demain,"), c("subject", "ils"), c("helper", "vont"), c("verb", "jouer.")],
			],
		},
		{
			kind: "text",
			title: "Plan oder Ziel?",
			text: "Steht hinter *aller* ein Verb, ist es ein Plan. Steht dort ein Ort, ist es ein Ziel.",
			look: "a2 t1",
			chips: [
				[c("helper", "Je vais"), c("verb", "lire.", "Plan")],
				[c("verb", "Je vais"), c("place", "au parc.", "Ziel")],
			],
		},
		{
			kind: "text",
			title: "Doch nicht!",
			text: "*Ne … pas* klammert *aller* ein, nicht den Infinitiv.",
			look: "a0 t1",
			chips: [[c("subject", "Je"), c("helper", "ne vais pas"), c("verb", "jouer.")]],
		},
	],
	rounds: [
		shunt(
			"Der Zug nach morgen",
			"Kupple zwei verschiedene Züge.",
			[
				["s", "subject", "nous", "Nous"],
				["h", "helper", "allons"],
				["v", "verb", "jouer"],
				["t", "time", "demain", "Demain,"],
			],
			["s", "h", "v"],
			["v", "t", "s", "h"],
			2,
			"*Allons* und *jouer* bleiben zusammen. *Demain* darf vorne oder hinten stehen.",
		),
		place(
			"boxes",
			"Heute oder morgen?",
			"Beschreibt der Satz jetzt etwas oder einen Plan?",
			[
				["now", "*maintenant*", "verb"],
				["plan", "*demain*", "time"],
			],
			[
				["Je joue au tennis.", "now", "Hier steht nur ein Verb."],
				["Lina lit un livre.", "now", "Hier steht nur ein Verb."],
				["Je vais au parc.", "now", "Hinter *vais* steht ein Ort, kein Verb."],
				["Je vais jouer.", "plan", "*Vais* und ein Infinitiv: ein Plan."],
				["Lina va lire.", "plan", "*Va* und ein Infinitiv: ein Plan."],
				["Ils vont écrire.", "plan", "*Vont* und ein Infinitiv: ein Plan."],
			],
			"Auch *Je vais au parc* hast du durchschaut.",
		),
		mixer(
			"Plan für das Wochenende",
			"Baue die Sätze fertig.",
			["a1 t1", "a1 t1", "a2 t1", "a0 t1"],
			[
				["Lina", [
					["va lire", "*Va* und Infinitiv.", true],
					["va lit", "Das zweite Verb bleibt im Infinitiv."],
				], "un livre."],
				["Nous", [
					["allons prenons", "Nur das erste Verb richtet sich nach *nous*."],
					["allons prendre", "*Allons* und Infinitiv.", true],
				], "le bus."],
				["Je", [
					["vais ne pas jouer", "Die Klammer gehört um *vais*."],
					["ne vais pas jouer", "Die Klammer sitzt um *vais*.", true],
				], "."],
			],
			"Das Wochenende steht!",
		),
	],
	tips: [
		"*Aller* passend zu *nous*, dann ein Infinitiv.",
		"*Aller* passend zu *elle*: zwei Buchstaben.",
		"Das zweite Verb bleibt, wie es im Wörterbuch steht.",
	],
	slips: [
		"Nur das erste Verb richtet sich nach *nous*.",
		"Zuerst kommt *allons*, dann der Infinitiv.",
	],
	bonus: [
		tap(
			"t2",
			"Welche Sätze sind Pläne? Tippe alle an.",
			["Tu vas chanter.", "Tu vas à Lyon.", "Vous allez manger.", "Elle va à l’école."],
			[0, 2],
			"*Tu vas chanter.* und *Vous allez manger.* sind Pläne (*aller* + Infinitiv); *à Lyon* und *à l’école* nennen nur ein Ortsziel.",
		),
		choice(
			"t3",
			"Ihr spielt morgen doch nicht. Welcher Satz stimmt?",
			"Nous n’allons pas jouer.",
			[
				["Nous allons ne jouer pas.", "Die Klammer gehört um *allons*."],
				["Nous ne jouons pas demain jouer.", "Hier steht das Verb doppelt."],
			],
			"Im *futur proche* umklammert *ne … pas* die Form von *aller* (*n’* vor Vokal), der Infinitiv steht dahinter: *Nous n’allons pas jouer.*",
		),
	],
	again: "Pläne noch einmal lesen",
	jobs: [
		"Schreibe drei Pläne für das Wochenende: mit *je*, *nous* und *ils*.",
		"Der Plan ändert sich! Schreibe einen Satz mit Nein und zwei neue Pläne.",
	],
	starts: ["Demain, je vais …", "Nous allons …", "Ils vont …"],
	card: "Demain, je vais jouer !",
};

const invitation: StudioLesson = {
	id: "f5-invitation",
	topic: "Einladen und begründen",
	picture: invitationCard,
	explore: {
		kind: "finds",
		spots: [
			{ id: "qui", x: LINES.qui[0], y: LINES.qui[1], r: 32, label: "~erste Zeile", ask: "Wen?", answer: "*Salut, Lina !* Noé spricht Lina direkt an." },
			{ id: "quoi", x: LINES.quoi[0], y: LINES.quoi[1], r: 32, label: "~zweite Zeile", ask: "Was?", answer: "*jouer au tennis*: Tennis spielen." },
			{ id: "quand", x: LINES.quand[0], y: LINES.quand[1], r: 32, label: "~dritte Zeile", ask: "Wann?", answer: "*samedi à quinze heures*: am Samstag um 15 Uhr." },
			{ id: "ou", x: LINES.ou[0], y: LINES.ou[1], r: 32, label: "~vierte Zeile", ask: "Wo?", answer: "*au parc*: im Park." },
			{ id: "pourquoi", x: LINES.pourquoi[0], y: LINES.pourquoi[1], r: 32, label: "~fünfte Zeile", ask: "Warum?", answer: "*Parce que c’est amusant !* Weil es Spaß macht." },
		],
	},
	finalLook: "quand",
	hook: "Noé hat mir geschrieben. Tipp jede Zeile an: Was verrät sie?",
	found: "Wen, was, wann, wo: Fehlt eins davon, muss Lina nachfragen.",
	pieces: [
		{
			kind: "text",
			title: "Vier Angaben, ein Gruß",
			text: "Beginne mit *Salut* und dem Namen. Nenne was, wann und wo. Am Ende steht *À bientôt !* und dein Name.",
			look: "quand",
			chips: [
				[c("plain", "Salut, Lina !"), c("verb", "Tu veux jouer", "was?")],
				[c("time", "samedi à quinze heures", "wann?"), c("place", "au parc ?", "wo?")],
			],
		},
		{
			kind: "text",
			title: "Weil und wenn",
			text: "*Parce que* nennt den Grund. *Quand* verbindet eine Handlung mit der passenden Zeit.",
			look: "pourquoi",
			chips: [
				[c("verb", "J’aime le tennis"), c("helper", "parce que", "weil"), c("plain", "c’est amusant.")],
				[c("verb", "Je joue"), c("helper", "quand", "wenn"), c("plain", "j’ai le temps.")],
			],
		},
	],
	rounds: [
		place(
			"steps",
			"Baue eine Einladung",
			"Bringe die Teile in eine gute Reihenfolge.",
			[
				["1", "1. Gruß", "plain"],
				["2", "2. Was?", "verb"],
				["3", "3. Wann und wo?", "time"],
				["4", "4. Warum?", "helper"],
				["5", "5. Abschied", "plain"],
			],
			[
				["Salut, Zoé !", "1", "Womit beginnt jede Nachricht?"],
				["Tu veux faire du vélo", "2", "Hier steht die Tätigkeit."],
				["dimanche à dix heures au parc ?", "3", "Hier stehen Tag, Uhrzeit und Ort."],
				["J’aime le vélo parce que c’est amusant.", "4", "*Parce que* nennt den Grund."],
				["À bientôt, Noé", "5", "So endet eine Nachricht an Freunde."],
			],
			"Zoé weiß alles, was sie braucht.",
		),
		mixer(
			"Weil, wenn oder wo?",
			"Verbinde die Sätze.",
			null,
			[
				["J’aime le foot", [
					["parce que", "Dahinter steht der Grund.", true],
					["quand", "*Quand* nennt eine Zeit. Hier steht ein Grund."],
				], "c’est amusant."],
				["Je joue", [
					["où", "*Où* fragt nach einem Ort."],
					["quand", "*Quand* nennt den Zeitpunkt.", true],
				], "j’ai le temps."],
				["", [
					["Quand", "Die Antwort ist eine Zeit.", true],
					["Pourquoi", "Darauf müsste *parce que* folgen."],
				], "est-ce que tu joues ? – Samedi."],
			],
			"*Quand* kann „wann“ und „wenn“ heißen.",
		),
		talk(
			"Lina ruft an",
			"Du bist Noé. Beantworte Linas Fragen.",
			"lina",
			"noe",
			[
				["Salut, Noé ! On joue où ?", [
					["Au parc.", "*Où* fragt nach dem Ort.", true],
					["Samedi.", "Das ist eine Zeit. *Où* heißt „wo“."],
				]],
				["Et quand ?", [
					["Parce que c’est amusant.", "Das ist ein Grund. *Quand* heißt „wann“."],
					["Samedi à quinze heures.", "Tag und Uhrzeit, perfekt.", true],
				]],
				["Pourquoi le tennis ?", [
					["Parce que j’aime le sport.", "Ein Grund mit *parce que*.", true],
					["Oui, au tennis.", "*Pourquoi* fragt nach dem Grund."],
				]],
			],
			"D’accord, à samedi !",
			"Die Verabredung steht. *D’accord* heißt „einverstanden“.",
		),
	],
	tips: [
		"Lies noch einmal die letzte Zeile im Bild.",
		"Die zwei Wörter heißen zusammen „weil“.",
		"Das Wort heißt hier „wenn“.",
	],
	slips: [
		"Montag wird gar nicht erwähnt.",
		"Von Noés Wohnort steht nichts in der Einladung.",
	],
	bonus: [
		tap(
			"t1",
			"*Salut, Léo ! Tu veux jouer au foot samedi au parc ?* Welche Angabe fehlt?",
			["~was", "~Uhrzeit", "~Ort", "~Tag"],
			[1],
			"Die Uhrzeit fehlt: *jouer au foot* (was), *samedi* (Tag) und *au parc* (Ort) stehen schon da, aber Léo weiß nicht, wann genau er da sein soll.",
		),
		choice(
			"b1",
			"Lina fragt Noé: *___ est-ce que tu joues au parc ? – Samedi. Et pourquoi ? – ___ c’est amusant !* Welche beiden Wörter passen in die Lücken?",
			"Quand … Parce que",
			[
				["Parce que … Quand", "*Parce que* leitet keine Frage nach der Zeit ein, und *quand* nennt keinen Grund."],
				["Où … Parce que", "Die Antwort *Samedi* nennt einen Zeitpunkt, keinen Ort."],
			],
			"*Quand* fragt nach dem Zeitpunkt (*Samedi*), und *Parce que* beantwortet *pourquoi* mit dem Grund (*Parce que c’est amusant !*).",
		),
	],
	again: "Einladung noch einmal lesen",
	jobs: [
		"Antworte Noé: Sag zu und wiederhole Tag, Uhrzeit und Ort.",
		"Lade jemanden zu einem anderen Hobby ein: Termin, Ort, Grund und ein Satz mit *quand*.",
	],
	starts: ["Salut, Noé !", "Oui, je veux …", "À bientôt, …"],
	card: "Tu viens samedi ? Oui, à quinze heures !",
	ownText: true,
};

export const JOURNEE = [ecole, loisirs, heures, futur, invitation];
