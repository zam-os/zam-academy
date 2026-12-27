// First stop, Strasbourg: greeting, a first introduction, sounds, the
// classroom and numbers up to 100.
import {
	blocksLook,
	classroom,
	greetings,
	introduction,
	mouths,
	numberBlocks,
	PEOPLE,
} from "../scenes/strasbourg";
import { numberParts, numberWord } from "../tools";
import type { Control, StudioLesson } from "../types";
import { c, choice, mark, mixer, place, shunt, talk, tap, tune, type } from "./make";

const bonjour: StudioLesson = {
	id: "f5-bonjour",
	topic: "Begrüßen und verabschieden",
	picture: greetings,
	explore: {
		kind: "choose",
		options: [
			{ text: "Bonjour, Madame !", say: "Madame Petit ist erwachsen. *Bonjour, Madame* klingt höflich.", at: [...PEOPLE.petit, 62] },
			{ text: "Salut, Zoé !", say: "Zoé ist deine Freundin. Da passt *Salut*.", at: [...PEOPLE.zoe, 56] },
			{ text: "Bonjour, Monsieur !", say: "Bei einem Mann sagst du *Monsieur*.", at: [...PEOPLE.morel, 56] },
			{ text: "Merci ! Au revoir !", say: "Lina bedankt sich und verabschiedet sich: *Au revoir* heißt „Auf Wiedersehen“." },
		],
	},
	finalLook: "1",
	hook: "Drei Menschen, drei Grüße. Tipp eine Person oder einen Gruß an!",
	found: "Erwachsene grüßt du mit *Bonjour* und Anrede, Freunde mit *Salut*.",
	pieces: [
		{
			kind: "text",
			title: "Höflich oder unter Freunden",
			text: "Zu Erwachsenen gehört die Anrede *Madame* oder *Monsieur*. *Salut* sagst du zu Freunden, beim Kommen und beim Gehen.",
			look: "3",
			chips: [
				[c("subject", "Bonjour, Madame !", "Erwachsene"), c("subject", "Bonjour, Monsieur !")],
				[c("place", "Salut, Zoé !", "Freunde")],
			],
		},
		{
			kind: "text",
			title: "Du oder Sie?",
			text: "*Tu* heißt „du“. *Vous* sagst du höflich zu einer Person oder zu mehreren Personen.",
			look: "2",
			chips: [
				[c("place", "tu", "du")],
				[c("subject", "vous", "Sie · ihr")],
			],
		},
		{
			kind: "text",
			title: "Bitte und danke",
			text: "*S’il vous plaît* heißt „bitte“, *merci* heißt „danke“. Ein Begrüßungskuss ist keine Pflicht. Achte darauf, was andere möchten.",
			look: "4",
			chips: [
				[c("object", "Une baguette,"), c("helper", "s’il vous plaît.", "bitte")],
				[c("verb", "Merci !", "danke"), c("time", "Au revoir !", "Tschüss")],
			],
		},
	],
	rounds: [
		place(
			"boxes",
			"Wem sagst du das?",
			"Lege jeden Satz zur richtigen Person.",
			[
				["adult", "Madame Petit", "subject"],
				["friend", "Zoé", "place"],
			],
			[
				["Bonjour, Madame !", "adult", "*Madame* ist die höfliche Anrede für eine Frau."],
				["Une baguette, s’il vous plaît.", "adult", "*S’il vous plaît* enthält *vous*. Das ist die höfliche Form."],
				["Au revoir, Madame !", "adult", "Schau auf die Anrede am Ende."],
				["Salut, Zoé !", "friend", "*Salut* passt zu Freunden."],
				["Et toi ?", "friend", "*Toi* gehört zu *tu*. So fragst du eine Freundin zurück."],
				["Tu t’appelles comment ?", "friend", "Im Satz steht *tu*, also „du“."],
			],
			"Genau: *vous* und *Madame* für Erwachsene, *tu* und *Salut* für Freunde.",
		),
		talk(
			"In der Bäckerei",
			"Madame Petit bedient dich. Wähle, was du sagst.",
			"petit",
			"lina",
			[
				["Bonjour !", [
					["Bonjour, Madame !", "Höflich gegrüßt, mit Anrede.", true],
					["Salut, ma copine !", "So grüßt du eine Freundin. Madame Petit ist erwachsen."],
				]],
				["Vous désirez ?", [
					["Une baguette, s’il vous plaît.", "Du sagst, was du möchtest, und bittest höflich.", true],
					["Une baguette, merci, au revoir !", "Hier fehlt noch das „bitte“: *s’il vous plaît*."],
				]],
				["Voilà la baguette.", [
					["Merci, Madame. Au revoir !", "Danke und Verabschiedung: perfekt.", true],
					["Bonjour, Madame !", "Damit grüßt du beim Kommen. Jetzt gehst du."],
				]],
			],
			"Au revoir et bonne journée !",
			"Dein erster Einkauf auf Französisch ist geschafft!",
		),
		mark(
			"chat",
			"Finde die höflichen Wörter",
			"Im Laden: Tippe die drei höflichen Stellen an.",
			[
				["Bonjour, Madame !", "Gruß und Anrede gehören zusammen.", true],
				["Une baguette,", "Das ist die Ware. Suche das „bitte“."],
				["s’il vous plaît.", "Das ist das höfliche „bitte“.", true],
				["C’est un euro.", "Das ist der Preis."],
				["Merci !", "Damit bedankst du dich.", true],
			],
			"*Bonjour*, *s’il vous plaît*, *merci*: Diese drei brauchst du jeden Tag.",
		),
	],
	tips: [
		"Im Laden steht eine erwachsene Frau.",
		"Du gehst weg. Die Wendung besteht aus zwei Wörtern.",
		"Das Wort beginnt mit M und heißt „danke“.",
	],
	slips: [
		"*Salut* sagst du zu Freunden, nicht zu einer Erwachsenen im Laden.",
		"*Au revoir* sagst du beim Gehen.",
	],
	bonus: [
		type(
			"t3",
			"Du möchtest höflich um ein Baguette bitten. Ergänze: Une baguette, ___.",
			["s’il vous plaît"],
			"*S’il vous plaît* ist das höfliche „bitte“ für Erwachsene (*Une baguette, s’il vous plaît.*).",
		),
		choice(
			"b1",
			"Wann passt *Salut !* im Französischen?",
			"~unter Freunden – sowohl beim Begrüßen als auch beim Verabschieden",
			[
				["~nur beim Begrüßen unter Freunden, nie beim Verabschieden", "Überlege: Welche Wendung aus der Lektion gilt beim Kommen und beim Gehen?"],
				["~beim Begrüßen von Freunden und fremden Erwachsenen im Laden", "Bei fremden Erwachsenen im Laden gehört die höfliche Begrüßung mit Anrede dazu."],
			],
			"Unter Freunden nutzt man *Salut !* sowohl beim Kommen als auch beim Gehen; zu Erwachsenen sagt man *Bonjour, Madame/Monsieur* und *Au revoir*.",
		),
	],
	again: "Dialog noch einmal lesen",
	jobs: [
		"Schreibe einen kleinen Einkauf: grüßen, um ein Baguette bitten, verabschieden.",
		"Grüße eine Freundin und ihren Vater. Erkläre auf Deutsch deine Wahl.",
	],
	starts: ["Bonjour, …", "Une baguette, …", "Merci. …"],
	card: "Bonjour, Madame ! Salut, Zoé !",
};

const moi: StudioLesson = {
	id: "f5-moi",
	topic: "Name, Alter, Wohnort",
	picture: introduction,
	explore: {
		kind: "words",
		slots: [
			"Je m’appelle",
			["Lina", "Noé"],
			". J’ai",
			["dix", "onze"],
			"ans. J’habite à",
			["Lyon", "Paris"],
			".",
		],
		goal: "a1 b1 c1",
		say: "Das ist Noé! *J’ai onze ans* heißt: Ich bin elf Jahre alt.",
		also: {
			"a0 b0 c0": "Das ist Lina: zehn Jahre alt, aus Lyon.",
			"a1 b0 c0": "Der Name stimmt schon. Noé ist elf und wohnt in Paris.",
			"a1 b1 c0": "Fast! Noé wohnt in Paris.",
			"a1 b0 c1": "Fast! Noé ist elf Jahre alt.",
			"a0 b1 c1": "Alter und Stadt stimmen. Jetzt noch der Name.",
			"a0 b1 c0": "Das Alter stimmt. Ändere auch Name und Stadt.",
			"a0 b0 c1": "Die Stadt stimmt. Ändere auch Name und Alter.",
		},
	},
	finalLook: "a1 b1 c1",
	hook: "Ich bin Lina. Tausche die Wörter, bis Noé sich vorstellt!",
	found: "Drei Sätze, drei Angaben: *Je m’appelle* … *J’ai* … *ans.* *J’habite à* …",
	pieces: [
		{
			kind: "text",
			title: "Name und Wohnort",
			text: "*Je m’appelle* lernst du als ganze Wendung. Vor dem Namen einer Stadt steht *à*.",
			look: "a0 b0 c0",
			chips: [
				[c("subject", "Je m’appelle Lina.", "Name")],
				[c("place", "J’habite à Lyon.", "Wohnort")],
			],
		},
		{
			kind: "text",
			title: "Alter mit avoir",
			text: "Franzosen „haben“ ihr Alter: *J’ai dix ans*. Vor einem Vokal wird *je* zu *j’*.",
			look: "a0 b0 c0",
			chips: [[c("subject", "J’"), c("verb", "ai", "habe"), c("object", "dix ans.", "zehn Jahre")]],
		},
		{
			kind: "text",
			title: "Zurückfragen",
			text: "Mit diesen drei Fragen lernst du jemanden kennen.",
			look: "a1 b1 c1",
			chips: [
				[c("subject", "Tu t’appelles comment ?", "Name")],
				[c("object", "Tu as quel âge ?", "Alter")],
				[c("place", "Tu habites où ?", "Wohnort")],
			],
		},
	],
	rounds: [
		place(
			"rows",
			"Frage und Antwort",
			"Lege jede Antwort zu ihrer Frage.",
			[
				["name", "*Tu t’appelles comment ?*", "subject"],
				["age", "*Tu as quel âge ?*", "object"],
				["home", "*Tu habites où ?*", "place"],
				["mood", "*Ça va ?*", "verb"],
			],
			[
				["Je m’appelle Noé.", "name", "Hier steht ein Name."],
				["J’ai onze ans.", "age", "*Ans* sind Jahre. Welche Frage will das Alter wissen?"],
				["J’habite à Paris.", "home", "Paris ist ein Ort. *Où* heißt „wo“."],
				["Oui, ça va, merci.", "mood", "So antwortest du auf „Wie geht’s?“."],
			],
			"Vier Fragen, vier Antworten. Jetzt kannst du jemanden kennenlernen.",
		),
		shunt(
			"Der Satz-Zug",
			"Kupple die Wagen in der richtigen Reihenfolge.",
			[
				["s", "subject", "j’", "J’"],
				["v", "verb", "ai"],
				["o", "object", "dix ans"],
			],
			["s", "v", "o"],
			["o", "s", "v"],
			1,
			"*J’ai dix ans.* Wörtlich: „Ich habe zehn Jahre.“",
		),
		talk(
			"Neu in der Klasse",
			"Noé spricht dich an. Du spielst Lina.",
			"noe",
			"lina",
			[
				["Salut ! Tu t’appelles comment ?", [
					["Je m’appelle Lina. Et toi ?", "Name gesagt und zurückgefragt.", true],
					["J’ai Lina. Et toi ?", "*J’ai* heißt „ich habe“. Für den Namen brauchst du *Je m’appelle*."],
				]],
				["Moi, c’est Noé. Tu as quel âge ?", [
					["Je suis dix ans.", "Das Alter steht mit *avoir*: *J’ai* …"],
					["J’ai dix ans.", "Richtig, das Alter steht mit *avoir*.", true],
				]],
				["Et tu habites où ?", [
					["J’habite à Lyon.", "Vor der Stadt steht *à*.", true],
					["J’habite dix Lyon.", "Hier fehlt *à*, und *dix* ist eine Zahl."],
				]],
			],
			"Super ! À bientôt, Lina !",
			"Ihr kennt euch jetzt. *À bientôt* heißt „Bis bald“.",
		),
	],
	tips: [
		"Suche im Text den Satz mit *ans*.",
		"Es ist eine Form von *avoir* mit zwei Buchstaben.",
		"Das kleine Wort trägt einen Akzent.",
	],
	slips: [
		"*Deux* ist zwei. Im Text steht *dix*.",
		"Das ist ein Wohnort. Gefragt ist das Alter.",
	],
	bonus: [
		tap(
			"t2",
			"In Milas Vorstellung ist ein Satz falsch gebaut. Tipp ihn an.",
			["Je m’appelle Mila.", "Je suis onze ans.", "J’habite à Paris."],
			[1],
			"*Je suis onze ans.* ist falsch: Im Französischen steht das Alter immer mit *avoir* (*J’ai onze ans.*).",
		),
		choice(
			"b1",
			"Warum schreibt man *J’ai dix ans* und *J’habite à Lyon*, aber *Je m’appelle Lina*?",
			"~Vor Vokal oder stummem h wird je zu j’, vor dem Konsonanten m bleibt je.",
			[
				["~Nur beim Alter kürzt man je ab, bei allen anderen Verben nie.", "Schau auf den Anfang von *J’habite à Lyon*: Auch dort wird *je* verkürzt."],
				["~Vor jedem Verb im Französischen darf man je beliebig zu j’ verkürzen.", "Bei *m’appelle* beginnt das nächste Wort mit *m* – dort ist *j’* falsch."],
			],
			"*Je* wird vor Vokal (*ai*) und stummem *h* (*habite*) zu *j’* verkürzt; vor einem Konsonanten (*m’appelle*) bleibt *je* voll erhalten.",
		),
	],
	again: "Vorstellung noch einmal lesen",
	jobs: [
		"Stelle Mila vor: elf Jahre, Paris. Schreibe, als wärst du Mila.",
		"Erfinde ein Gespräch: Zwei Kinder fragen nach Name und Alter.",
	],
	starts: ["Je m’appelle …", "J’ai … ans.", "J’habite à …"],
	card: "Je m’appelle Noé. J’ai onze ans.",
};

const sons: StudioLesson = {
	id: "f5-sons",
	topic: "Laute hören und formen",
	picture: mouths,
	explore: {
		kind: "choose",
		options: [
			{ text: "tu", say: "Lippen ganz rund und spitz: /y/ wie das ü in „Tür“." },
			{ text: "vous", say: "*ou* klingt /u/ wie in „Hut“. Das s am Ende bleibt stumm." },
			{ text: "été", say: "*é* klingt /e/: Der Mund ist fast zu und breit." },
			{ text: "père", say: "*è* klingt /ɛ/: Der Mund geht weiter auf." },
			{ text: "bon", say: "*on* klingt /ɔ̃/: Luft strömt durch die Nase, ganz ohne n." },
		],
	},
	finalLook: "1",
	hook: "Schau auf den Mund! Tipp ein Wort an, hör zu und mach es nach.",
	found: "Der Mund verrät den Laut: rund, breit, offen oder durch die Nase.",
	pieces: [
		{
			kind: "text",
			title: "u und ou",
			text: "Ein *u* allein klingt wie ü. Erst *ou* zusammen klingt wie unser u.",
			look: "2",
			chips: [
				[c("subject", "tu", "/y/")],
				[c("verb", "vous", "/u/")],
			],
		},
		{
			kind: "text",
			title: "Akzente und Nasenlaute",
			text: "*é* klingt geschlossen, *è* offen. Bei *an*, *on* und *ain* sprichst du kein n. Buchstaben am Wortende bleiben oft stumm.",
			look: "5",
			chips: [
				[c("object", "été", "/e/"), c("place", "père", "/ɛ/")],
				[c("time", "sans", "/ɑ̃/"), c("time", "bon", "/ɔ̃/"), c("time", "pain", "/ɛ̃/")],
			],
		},
		{
			kind: "listen",
			title: "Jetzt hörst du",
			text: "Höre zweimal zu, ohne mitzulesen. Sprich dann nach.",
		},
	],
	rounds: [
		place(
			"boxes",
			"Höre genau",
			"Welcher Laut steckt im Wort? Sprich es dir vor.",
			[
				["y", "/y/ wie ü", "subject"],
				["u", "/u/ wie u", "verb"],
			],
			[
				["tu", "y", "Hier steht nur *u*, ohne *o* davor."],
				["une", "y", "Hier steht nur *u*, ohne *o* davor."],
				["salut", "y", "Hier steht nur *u*. Das t am Ende ist stumm."],
				["vous", "u", "*ou* gehört zusammen."],
				["bonjour", "u", "Schau auf das Ende: *-our*."],
				["nous", "u", "*ou* gehört zusammen."],
			],
			"*u* klingt wie ü, *ou* wie u. Das hilft dir bei jedem neuen Wort.",
		),
		mark(
			"text",
			"Nasenlaute finden",
			"Tippe die drei Wörter mit einem Nasenlaut an.",
			[
				["bon", "*on* klingt /ɔ̃/.", true],
				["tu", "Hier klingt /y/, ganz ohne Nase."],
				["pain", "*ain* klingt /ɛ̃/.", true],
				["père", "Das *è* klingt offen, nicht durch die Nase."],
				["sans", "*an* klingt /ɑ̃/. Das s ist stumm.", true],
				["été", "Beide *é* klingen /e/."],
			],
			"*bon*, *pain*, *sans*: drei Nasenlaute, kein hörbares n.",
		),
		mark(
			"letters",
			"Stumme Buchstaben",
			"Welche Buchstaben hörst du nicht? Tippe alle vier an.",
			[
				["v", "Das v hörst du am Anfang."],
				["ou", "Das ist der Laut /u/."],
				["s ", "Das s am Ende von *vous* ist stumm.", true],
				["s", "Das s am Anfang hörst du."],
				["a", "Das a hörst du."],
				["l", "Das l hörst du."],
				["u", "Das ist der Laut /y/."],
				["t ", "Das t am Ende von *salut* ist stumm.", true],
				["s", "Das s am Anfang hörst du."],
				["an", "Das ist ein Nasenlaut."],
				["s ", "Das s am Ende von *sans* ist hier stumm.", true],
				["ch", "Das klingt wie sch."],
				["a", "Das a hörst du."],
				["t ", "Das t am Ende von *chat* ist stumm.", true],
			],
			"*vous*, *salut*, *sans*, *chat*: Der letzte Buchstabe schweigt.",
		),
	],
	tips: [
		"Lippen spitz wie bei „Tür“. In welchem Wort steht nur *u*?",
		"/u/ klingt wie in „Hut“. Suche *ou*.",
		"Der Laut wird mit *on* geschrieben.",
	],
	slips: [
		"In *vous* steht *ou*. Das klingt /u/.",
		"*bon* hat einen Nasenlaut.",
	],
	bonus: [
		tap(
			"t2",
			"Tippe alle Wörter mit /ɔ̃/ an.",
			["bon", "pain", "bonjour", "père"],
			[0, 2],
			"In *bon* und *bonjour* steht *on* – beides spricht man mit dem Nasallaut /ɔ̃/ (ohne angehängtes n).",
		),
		choice(
			"b1",
			"In welchem Wortpaar hörst du zuerst das geschlossene /e/ und dann das offene /ɛ/?",
			"été – père",
			[
				["père – été", "Hier steht das offene /ɛ/ zuerst und das geschlossene /e/ danach."],
				["été – pain", "Das zweite Wort enthält einen Nasallaut (*ain* = /ɛ̃/), keinen offenen e-Laut."],
			],
			"*Été* klingt mit *é* geschlossen (/e/), *père* mit *è* offen (/ɛ/) – also zuerst /e/ und dann /ɛ/.",
		),
	],
	again: "Hörtext noch einmal öffnen",
	jobs: [
		"Sprich *tu* und *vous*, *été* und *père* nach. Notiere zwei Unterschiede.",
		"Lass dir *tu, vous, bon, pain* gemischt vorlesen. Notiere, was du hörst.",
	],
	starts: ["Tu hat …", "Vous hat …", "Été hat …"],
	card: "Tu, vous, bon, pain.",
};

const classe: StudioLesson = {
	id: "f5-classe",
	topic: "Anweisungen im Unterricht",
	picture: classroom,
	explore: {
		kind: "beats",
		calls: ["Unterricht beginnen", "Nächste Anweisung", "Nächste Anweisung", "Nächste Anweisung", "Letzte Anweisung"],
		captions: [
			"Madame Martin wartet, bis alle da sind.",
			"*Écoutez !* heißt „Hört zu!“. Alle spitzen die Ohren.",
			"*Regardez !* heißt „Schaut hin!“. Alle sehen zur Tafel.",
			"*Complétez !* heißt „Ergänzt!“. Das fehlende Wort steht jetzt da.",
			"*Cochez !* heißt „Kreuzt an!“. Ein Kästchen hat jetzt einen Haken.",
			"*Merci !* Geschafft. Vier Anweisungen, vier Aufgaben.",
		],
	},
	finalLook: "4",
	hook: "Was sagt Madame Martin? Starte den Unterricht und schau zur Tafel!",
	found: "Endet das Verb auf *-ez*, sind mehrere Personen gemeint.",
	pieces: [
		{
			kind: "text",
			title: "Eine Person oder mehrere",
			text: "Bei Aufforderungen fällt das Subjekt weg. Bei *-er*-Verben hat die *tu*-Form kein s.",
			look: "1",
			chips: [
				[c("verb", "Écoute !", "zu einer Freundin")],
				[c("verb", "Écoutons !", "wir gemeinsam")],
				[c("verb", "Écoutez !", "zu mehreren · höflich")],
			],
		},
		{
			kind: "text",
			title: "Wenn du etwas nicht verstehst",
			text: "Diese beiden Sätze helfen dir in jeder Stunde.",
			look: "2",
			chips: [
				[c("plain", "Je ne comprends pas.", "Ich verstehe nicht.")],
				[c("verb", "Répétez,"), c("helper", "s’il vous plaît.", "bitte")],
			],
		},
		{
			kind: "text",
			title: "Wörter im Klassenzimmer",
			text: "*Le livre* ist das Buch, *le cahier* das Heft, *le stylo* der Stift und *le tableau* die Tafel.",
			look: "3",
			chips: [
				[c("subject", "le sujet", "Subjekt"), c("verb", "le verbe", "Verb"), c("object", "le nom", "Nomen")],
			],
		},
	],
	rounds: [
		place(
			"rows",
			"Was sollst du tun?",
			"Lege die Bedeutung zur Anweisung.",
			[
				["ecoutez", "*Écoutez !*", "verb"],
				["regardez", "*Regardez !*", "verb"],
				["completez", "*Complétez !*", "verb"],
				["cochez", "*Cochez !*", "verb"],
				["repetez", "*Répétez !*", "verb"],
			],
			[
				["~zuhören", "ecoutez", "Dafür brauchst du die Ohren."],
				["~hinschauen", "regardez", "Dafür brauchst du die Augen."],
				["~etwas ergänzen", "completez", "Denk an „komplett“."],
				["~ankreuzen", "cochez", "Im Bild bekam ein Kästchen einen Haken."],
				["~wiederholen", "repetez", "Denk an „Repetition“: noch einmal."],
			],
			"Fünf Anweisungen verstanden. Jetzt kommst du im Unterricht mit.",
		),
		mixer(
			"Zu wem sprichst du?",
			"Wähle die passende Form.",
			null,
			[
				["~Zu Zoé:", [
					["Parle !", "Eine Freundin: *Parle*, ohne s.", true],
					["Parles !", "Bei der Aufforderung fällt das s weg."],
					["Parlez !", "Das passt zu mehreren oder zur höflichen Anrede."],
				]],
				["~Zur ganzen Klasse:", [
					["Écoute !", "So sprichst du nur mit einer Person."],
					["Écoutez !", "Mehrere Personen: *-ez*.", true],
					["Vous écoutez !", "Bei der Aufforderung fällt *vous* weg."],
				]],
				["~Alle zusammen, du auch:", [
					["Parlez !", "Dann bist du selbst nicht dabei."],
					["Parle !", "So sprichst du nur mit einer Person."],
					["Parlons !", "*-ons* heißt: Lasst uns sprechen!", true],
				]],
			],
			"*-e*, *-ons*, *-ez*: Die Endung zeigt, wer gemeint ist.",
		),
		place(
			"steps",
			"Madame Martins Plan",
			"Bringe die Stunde in eine sinnvolle Reihenfolge.",
			[
				["1", "1. Gruß", "time"],
				["2", "2. Zur Tafel", "time"],
				["3", "3. Lücke", "time"],
				["4", "4. Dank", "time"],
			],
			[
				["Bonjour !", "1", "Womit beginnt jede Begegnung?"],
				["Regardez le tableau.", "2", "*Le tableau* ist die Tafel."],
				["Complétez le mot.", "3", "*Complétez* heißt „ergänzt“."],
				["Merci ! Au revoir !", "4", "Das sagt man am Ende."],
			],
			"Eine ganze Unterrichtsstunde auf Französisch!",
		),
	],
	tips: [
		"Im Bild erschien ein Haken in einem Kästchen.",
		"Lass bei *tu parles* das Subjekt und das s weg.",
		"Die *vous*-Form behält ihre Endung.",
	],
	slips: [
		"*Fermer* heißt „schließen“. Davon war keine Rede.",
		"*Quitter la salle* heißt „den Raum verlassen“.",
	],
	bonus: [
		tap(
			"t3",
			"Welche Aufforderungen gehen an mehrere? Tippe alle an.",
			["Regardez !", "Écoute !", "Cochez !", "Complète !"],
			[0, 2],
			"*Regardez !* und *Cochez !* enden auf *-ez* – sie richten sich an mehrere Personen (oder höflich an jemanden).",
		),
		choice(
			"b1",
			"Lina bittet ihren Freund Noé, den Satz zu ergänzen (*compléter*). Welcher Imperativ stimmt?",
			"Complète la phrase !",
			[
				["Complètes la phrase !", "Im Imperativ der *tu*-Form verliert ein regelmäßiges *-er*-Verb einen Buchstaben am Ende."],
				["Tu complète la phrase !", "Im Imperativ steht kein Subjektpronomen vor dem Verb."],
			],
			"Im Imperativ der *tu*-Form fällt bei regelmäßigen *-er*-Verben das Subjektpronomen (*tu*) und das *-s* weg: *Complète la phrase !*",
		),
	],
	again: "Anweisungen noch einmal lesen",
	jobs: [
		"Gib einer Freundin drei Anweisungen. Bitte dann höflich um Wiederholung.",
		"Leite eine Gruppe an: zuhören, ein Wort ergänzen, eine Antwort ankreuzen.",
	],
	starts: ["Regarde …", "Écoute …", "Complète …"],
	card: "Écoutez ! Regardez ! Cochez !",
};

const NUMBER: Control[] = [
	{
		id: "n",
		label: "Zahl",
		stops: Array.from({ length: 101 }, (_, i) => String(i)),
		slider: true,
	},
];
const readNumber = ([n]: number[]): string => {
	const parts = numberParts(n);
	const sum = parts.length > 1 ? ` = ${parts.join(" + ")}` : "";
	return `${n}${sum}: *${numberWord(n)}*`;
};
const numberLook = ([n]: number[]): string => blocksLook(n);
const nombres: StudioLesson = {
	id: "f5-nombres",
	topic: "Zahlen bis 100 bauen",
	picture: numberBlocks,
	explore: {
		kind: "tune",
		controls: NUMBER,
		start: [12],
		look: numberLook,
		read: readNumber,
		goal: ([n]) => n >= 80,
	},
	finalLook: blocksLook(81),
	hook: "Schieb die Zahl langsam hoch, bis über 80. Achte auf die blauen Türme!",
	found: "Ab 70 baut man in Frankreich um: 60 + 10, dann 4 · 20.",
	pieces: [
		{
			kind: "text",
			title: "Bis 69 geht es glatt",
			text: "Zehner und Einer stehen nebeneinander. Nur bei der Eins kommt *et* dazu.",
			look: blocksLook(21),
			chips: [
				[c("subject", "vingt", "20"), c("helper", "et"), c("object", "un", "1")],
				[c("subject", "vingt-", "20"), c("object", "deux", "2")],
			],
		},
		{
			kind: "text",
			title: "70 ist 60 + 10",
			text: "Für 70 gibt es keinen eigenen Zehner. Du zählst einfach weiter: 60 + 10, 60 + 11, 60 + 12.",
			look: blocksLook(71),
			chips: [[c("subject", "soixante", "60"), c("helper", "et"), c("object", "onze", "11")]],
		},
		{
			kind: "text",
			title: "80 ist 4 · 20",
			text: "Genau 80 hat ein s: *quatre-vingts*. Kommt etwas dazu, fällt es weg: *quatre-vingt-un*. 90 ist 80 + 10.",
			look: blocksLook(92),
			chips: [[c("subject", "quatre-vingt-", "4 · 20"), c("object", "douze", "12")]],
		},
	],
	rounds: [
		tune(
			"Losnummern einstellen",
			"Lies das Zahlwort und stelle die Zahl ein.",
			NUMBER,
			[0],
			([n]) => `Eingestellt: ${n}`,
			[
				["vingt-deux", ([n]) => n === 22, "*vingt* ist 20, *deux* ist 2."],
				["soixante-quinze", ([n]) => n === 75, "*soixante* ist 60, *quinze* ist 15. Zähle zusammen."],
				["quatre-vingt-un", ([n]) => n === 81, "4 · 20 und noch *un* dazu."],
				["quatre-vingt-seize", ([n]) => n === 96, "4 · 20 und *seize*, also 16, dazu."],
			],
			"Vier Losnummern richtig gelesen. Sogar 96!",
			{ look: numberLook },
		),
		place(
			"rows",
			"Zerlege die Zahl",
			"Welches Wort gehört zu welcher Rechnung?",
			[
				["70", "60 + 10", "subject"],
				["72", "60 + 12", "subject"],
				["80", "4 · 20", "verb"],
				["90", "4 · 20 + 10", "verb"],
				["100", "10 · 10", "time"],
			],
			[
				["soixante-dix", "70", "*soixante* ist 60, *dix* ist 10."],
				["soixante-douze", "72", "*douze* ist 12."],
				["quatre-vingts", "80", "*quatre* ist 4, *vingt* ist 20."],
				["quatre-vingt-dix", "90", "Zu 4 · 20 kommt noch *dix* dazu."],
				["cent", "100", "Denk an „Cent“: 100 davon sind ein Euro."],
			],
			"Mit diesen fünf Bausteinen kommst du bis 100.",
		),
		mixer(
			"Schreibe die Lose",
			"Wähle das richtig geschriebene Zahlwort.",
			null,
			[
				["21:", [
					["vingt et un", "Bei der Eins steht *et*.", true],
					["vingt-un", "Bei der Eins steht *et* dazwischen."],
				]],
				["80:", [
					["quatre-vingt", "Genau 80 hat am Ende ein s."],
					["quatre-vingts", "Genau 80: mit s.", true],
				]],
				["81:", [
					["quatre-vingts et un", "Ab 81 stehen kein s und kein *et*."],
					["quatre-vingt-un", "Ohne s und ohne *et*.", true],
				]],
			],
			"21 mit *et*, 80 mit s, 81 ohne beides.",
		),
	],
	tips: [
		"4 · 20 = 80. Dazu kommt *douze*, also 12.",
		"71 = 60 + 11. Bei 11 steht *et* davor.",
		"4 · 20, und am Ende steht ein s.",
	],
	slips: [
		"82 wäre *quatre-vingt-deux*. Hier steht *douze*, also 12.",
		"72 beginnt mit *soixante*.",
	],
	bonus: [
		choice(
			"t1",
			"Dein Los heißt *soixante-dix-huit*. Welche Nummer wird gezogen?",
			"78",
			[
				["68", "68 wäre *soixante-huit*. Hier kommt noch *dix* dazu."],
				["88", "88 beginnt mit *quatre-vingt*."],
			],
			"*Soixante-dix-huit* setzt sich aus 60 + 10 + 8 zusammen und ergibt 78.",
		),
		tap(
			"t2",
			"Welche Zahlen beginnen mit *quatre-vingt*? Tippe alle an.",
			["71", "84", "69", "95"],
			[1, 3],
			"84 (*quatre-vingt-quatre*) und 95 (*quatre-vingt-quinze*) liegen zwischen 80 und 99 und beginnen mit *quatre-vingt* (4 · 20).",
		),
	],
	again: "Zahlenreihe noch einmal lesen",
	jobs: [
		"Schreibe 12, 21 und 96 als Wörter. Erkläre auf Deutsch, wie 96 gebaut ist.",
		"Erfinde drei Losnummern zwischen 70 und 100. Schreibe Ziffern und Wörter.",
	],
	starts: ["12 : …", "21 : …", "96 besteht aus …"],
	card: "Quatre-vingt-un : 4 · 20 + 1 !",
};

export const RENCONTRES = [bonjour, moi, sons, classe, nombres];
