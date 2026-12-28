// Stop 1, Nice: greetings, introductions, sounds, classroom commands & numbers.
import {
	blocksLook,
	classroom,
	greetings,
	introduction,
	mouths,
	numberBlocks,
	PEOPLE,
} from "../scenes/nice";
import { numberParts, numberWord } from "../tools";
import type { Control, StudioLesson } from "../types";
import {
	bonusChoice,
	bonusTap,
	bonusType,
	c,
	mark,
	mixer,
	place,
	reqChoice,
	reqType,
	shunt,
	talk,
	tune,
} from "./make";

const bonjour: StudioLesson = {
	id: "f6-2-bonjour",
	topic: "Begrüßen und verabschieden",
	picture: greetings,
	explore: {
		kind: "choose",
		options: [
			{ text: "Bonjour, Madame !", say: "Madame Petit ist erwachsen. *Bonjour, Madame* klingt höflich.", at: [...PEOPLE.petit, 62] },
			{ text: "Salut, Zoé !", say: "Zoé ist deine Freundin. Da passt *Salut*.", at: [...PEOPLE.zoe, 56] },
			{ text: "Bonjour, Monsieur !", say: "Zu einem Mann sagst du höflich *Monsieur*.", at: [...PEOPLE.morel, 56] },
			{ text: "Merci ! Au revoir !", say: "Léa bedankt sich und verabschiedet sich mit *Au revoir*." },
		],
	},
	finalLook: "1",
	hook: "Drei Menschen an der Promenade in Nizza. Tipp eine Person oder einen Gruß an!",
	found: "Erwachsene grüßt du mit *Bonjour* und Anrede, Freunde mit *Salut*.",
	pieces: [
		{
			kind: "text",
			title: "Höflich oder unter Freunden",
			text: "Zu Erwachsenen sagst du *Bonjour, Madame* oder *Bonjour, Monsieur*. *Salut* passt unter Freunden beim Kommen und beim Gehen.",
			look: "3",
			chips: [
				[c("subject", "Bonjour, Madame !", "Erwachsene"), c("subject", "Bonjour, Monsieur !")],
				[c("place", "Salut, Zoé !", "Freunde")],
			],
		},
		{
			kind: "text",
			title: "Du oder Sie?",
			text: "*Tu* heißt „du“. *Vous* nutzt du höflich zu einer erwachsenen Person oder zu mehreren Personen.",
			look: "2",
			chips: [
				[c("place", "tu", "du")],
				[c("subject", "vous", "Sie · ihr")],
			],
		},
		{
			kind: "text",
			title: "Bitte, danke, auf Wiedersehen",
			text: "*S’il vous plaît* heißt höflich „bitte“, *merci* „danke“ und *au revoir* „auf Wiedersehen“.",
			look: "4",
			chips: [
				[c("object", "Une baguette,"), c("helper", "s’il vous plaît.", "bitte")],
				[c("verb", "Merci !", "danke"), c("time", "Au revoir !", "auf Wiedersehen")],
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
				["Une baguette, s’il vous plaît.", "adult", "*S’il vous plaît* nutzt *vous* für Erwachsene."],
				["Au revoir, Madame !", "adult", "Schau auf die höfliche Anrede am Ende."],
				["Salut, Zoé !", "friend", "*Salut* sagst du zu einer Freundin."],
				["Et toi ?", "friend", "*Toi* gehört zu *tu* unter Freunden."],
				["Tu t’appelles comment ?", "friend", "Im Satz steht *tu*, also „du“."],
			],
			"Genau: *vous* und *Madame* für Erwachsene, *tu* und *Salut* für Freunde.",
		),
		talk(
			"In der Bäckerei",
			"Madame Petit bedient dich. Wähle die passende Antwort.",
			"petit",
			"lea",
			[
				["Bonjour !", [
					["Bonjour, Madame !", "Höflich gegrüßt, mit Anrede.", true],
					["Salut, ma copine !", "Das sagst du zu einer Freundin, nicht zu Madame Petit."],
				]],
				["Vous désirez ?", [
					["Une baguette, s’il vous plaît.", "Wunsch und höfliches „bitte“ passen.", true],
					["Une baguette, merci, au revoir !", "Hier fehlt noch das höfliche „bitte“."],
				]],
				["Voilà la baguette.", [
					["Merci, Madame. Au revoir !", "Bedankt und verabschiedet: klasse!", true],
					["Bonjour, Madame !", "Damit grüßt du beim Kommen. Jetzt gehst du."],
				]],
			],
			"Au revoir et bonne journée !",
			"Dein erster Einkauf auf Französisch ist geschafft!",
		),
		mark(
			"chat",
			"Höfliche Wörter finden",
			"Im Laden: Tippe die drei höflichen Stellen an.",
			[
				["Bonjour, Madame !", "Gruß und Anrede gehören zusammen.", true],
				["Une baguette,", "Das ist die Ware. Suche das „bitte“."],
				["s’il vous plaît.", "Das ist das höfliche „bitte“.", true],
				["C’est un euro.", "Das nennt nur den Preis."],
				["Merci !", "Damit bedankst du dich.", true],
			],
			"*Bonjour*, *s’il vous plaît*, *merci*: diese drei brauchst du jeden Tag.",
		),
	],
	tips: [
		"Im Laden steht eine erwachsene Frau.",
		"Du gehst weg. Die Wendung hat zwei Wörter.",
		"Das Wort beginnt mit M und heißt „danke“.",
	],
	slips: [
		"*Salut* sagst du zu Freunden, nicht zu einer Erwachsenen im Laden.",
		"*Au revoir* sagst du beim Verabschieden, nicht zur Begrüßung.",
	],
	extra: reqChoice(
		"p3",
		"Du begegnest deinem Lehrer Monsieur Morel auf dem Schulhof. Wie grüßt du?",
		"Bonjour, Monsieur !",
		[
			["Salut, Morel !", "Zu Lehrkräften passt weder *Salut* noch der bloße Nachname."],
			["Merci, Monsieur !", "Mit *Merci* bedankst du dich, statt zu grüßen."],
		],
		"Zu einem erwachsenen Mann sagst du höflich *Bonjour, Monsieur !*.",
		"Ein Lehrer ist erwachsen – denk an Gruß und männliche Anrede.",
	),
	bonus: [
		bonusType(
			"b1",
			"Du bittest in einer Bäckerei höflich um ein Baguette. Ergänze: *Une baguette, ___.*",
			["s’il vous plaît", "s'il vous plaît"],
			"Die höfliche Bitte an Erwachsene lautet *s’il vous plaît* (*Une baguette, s’il vous plaît.*).",
			"Die höfliche Bitte aus vier Teilen enthält *vous*.",
		),
		bonusChoice(
			"b2",
			"Wann passt *Salut !* im französischen Alltag?",
			"~unter Freunden beim Begrüßen und beim Verabschieden",
			[
				["~nur beim Begrüßen von Freunden, nie beim Gehen", "*Salut !* passt unter Freunden nicht nur am Anfang."],
				["~bei Freunden und fremden Erwachsenen im Geschäft", "Zu fremden Erwachsenen im Geschäft gehört die höfliche Anrede."],
			],
			"Unter Freunden nutzt man *Salut !* sowohl beim Kommen als auch beim Gehen; zu Erwachsenen sagt man *Bonjour, Madame/Monsieur* und *Au revoir*.",
		),
	],
	again: "Dialog und Text noch einmal lesen",
	jobs: [
		"Schreibe einen kurzen Einkauf: grüßen, um ein Baguette bitten, verabschieden.",
		"Grüße eine Freundin und ihren Vater. Erkläre auf Deutsch deine Wahl.",
	],
	starts: ["Bonjour, …", "Une baguette, …", "Merci. …"],
	card: "Bonjour, Madame ! Salut, Zoé !",
};

const moi: StudioLesson = {
	id: "f6-2-moi",
	topic: "Name, Alter und Wohnort",
	picture: introduction,
	explore: {
		kind: "words",
		slots: [
			"Je m’appelle",
			["Lina", "Sam"],
			". J’ai",
			["dix", "douze"],
			"ans. J’habite à",
			["Lyon", "Paris"],
			".",
		],
		goal: "a1 b1 c1",
		say: "Das ist Sam! *J’ai douze ans* heißt: Ich bin zwölf Jahre alt.",
		also: {
			"a0 b0 c0": "Das ist Lina: zehn Jahre alt, aus Lyon.",
			"a1 b0 c0": "Der Name stimmt. Ändere noch Alter und Stadt für Sam.",
			"a1 b1 c0": "Fast! Wähle noch *Paris* als Stadt.",
			"a1 b0 c1": "Fast! Wähle noch *douze* für zwölf Jahre.",
			"a0 b1 c1": "Alter und Stadt passen schon. Jetzt noch der Name *Sam*.",
			"a0 b1 c0": "Das Alter passt. Ändere noch Name und Stadt.",
			"a0 b0 c1": "Die Stadt passt. Ändere noch Name und Alter.",
		},
	},
	finalLook: "a1 b1 c1",
	hook: "Lina stellt sich im Zug vor. Tausche die Wörter, bis Sam (12, Paris) spricht!",
	found: "Drei Muster reichen zum Vorstellen: *Je m’appelle …*, *J’ai … ans.*, *J’habite à …*.",
	pieces: [
		{
			kind: "text",
			title: "Name und Wohnort",
			text: "*Je m’appelle* lernst du als ganze Wendung. Vor einem Stadtnamen steht *à*.",
			look: "a0 b0 c0",
			chips: [
				[c("subject", "Je m’appelle Lina.", "Name")],
				[c("place", "J’habite à Lyon.", "Wohnort")],
			],
		},
		{
			kind: "text",
			title: "Das Alter steht mit avoir",
			text: "Auf Französisch „hat“ man sein Alter: *J’ai dix ans.* Vor Vokal oder stummem *h* wird *je* zu *j’*.",
			look: "a0 b0 c0",
			chips: [[c("subject", "J’"), c("verb", "ai", "habe"), c("object", "dix ans.", "zehn Jahre")]],
		},
		{
			kind: "text",
			title: "Drei Fragen zurück",
			text: "Mit diesen drei Fragen lernst du neue Mitschülerinnen und Mitschüler kennen.",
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
			"Lege jede Antwort zur passenden Frage.",
			[
				["name", "*Tu t’appelles comment ?*", "subject"],
				["age", "*Tu as quel âge ?*", "object"],
				["home", "*Tu habites où ?*", "place"],
				["mood", "*Ça va ?*", "verb"],
			],
			[
				["Je m’appelle Sam.", "name", "Hier wird der Name genannt."],
				["J’ai douze ans.", "age", "*Ans* sind Jahre. Welche Frage zielt auf das Alter?"],
				["J’habite à Nice.", "home", "Nizza ist ein Wohnort. *Où* heißt „wo“."],
				["Oui, ça va, merci.", "mood", "So antwortest du auf „Wie geht’s?“."],
			],
			"Vier Fragen, vier Antworten. Damit klappt jedes erste Gespräch!",
		),
		shunt(
			"Der Satz-Zug",
			"Kupple die Wagen zur richtigen Altersangabe.",
			[
				["s", "subject", "j’", "J’"],
				["v", "verb", "ai"],
				["o", "object", "dix ans"],
			],
			["s", "v", "o"],
			["o", "s", "v"],
			1,
			"*J’ai dix ans.* Subjekt, Verb, Objekt – genau wie im Englischen.",
		),
		talk(
			"Neu in der Klasse",
			"Sam fragt dich nach dir. Du spielst Lina.",
			"sam",
			"lina",
			[
				["Salut ! Tu t’appelles comment ?", [
					["Je m’appelle Lina. Et toi ?", "Name genannt und freundlich zurückgefragt.", true],
					["J’ai Lina. Et toi ?", "*J’ai* heißt „ich habe“. Für deinen Namen sagst du *Je m’appelle*."],
				]],
				["Moi, c’est Sam. Tu as quel âge ?", [
					["Je suis dix ans.", "Das Alter steht im Französischen mit *avoir*: *J’ai …*"],
					["J’ai dix ans.", "Richtig, das Alter steht mit *avoir*.", true],
				]],
				["Et tu habites où ?", [
					["J’habite à Lyon.", "Vor dem Stadtnamen steht *à*.", true],
					["J’habite Lyon.", "Vor der Stadt fehlt noch das kleine Wort *à*."],
				]],
			],
			"Super ! À bientôt, Lina !",
			"Ihr kennt euch jetzt. *À bientôt* heißt „Bis bald“.",
		),
	],
	tips: [
		"Schau im Material nach dem Satz mit *ans*.",
		"Gesucht ist die *je*-Form von *avoir* mit zwei Buchstaben.",
		"Vor einer Stadt steht ein Buchstabe mit Akzent.",
	],
	slips: [
		"*Deux* heißt zwei. Im Text steht *dix* (zehn).",
		"*Elle habite à Paris* nennt einen Wohnort, nicht das Alter.",
	],
	extra: reqChoice(
		"p3",
		"Wie fragst du eine neue Mitschülerin nach ihrem Namen?",
		"Tu t’appelles comment ?",
		[
			["Tu habites où ?", "Damit fragst du nach dem Wohnort, nicht nach dem Namen."],
			["Tu as quel âge ?", "Damit fragst du nach dem Alter, nicht nach dem Namen."],
		],
		"Mit *Tu t’appelles comment ?* fragst du nach dem Namen.",
		"Suche die Frage mit dem Verb für „heißen“.",
	),
	bonus: [
		bonusTap(
			"b1",
			"In Milas Vorstellung steckt ein grammatischer Fehler. Tipp den falschen Satz an.",
			["Je m’appelle Mila.", "Je suis onze ans.", "J’habite à Paris."],
			[1],
			"*Je suis onze ans.* ist falsch: Das Alter steht im Französischen immer mit *avoir* (*J’ai onze ans.*).",
			"Prüfe das Verb beim Alter: „sein“ oder „haben“?",
		),
		bonusChoice(
			"b2",
			"Warum steht in *J’ai onze ans* und *J’habite à Lyon* ein *J’*, aber in *Je m’appelle Lina* ein *Je*?",
			"~Vor Vokal oder stummem h wird je zu j’, vor dem Konsonanten m bleibt je.",
			[
				["~Vor kurzen Verben kürzt man je ab, vor langen bleibt es stehen.", "Die Wortlänge zählt nicht – entscheidend ist der Anfangslaut danach."],
				["~Man darf je vor jedem beliebigen Verb im Französischen kürzen.", "Vor dem Konsonanten *m* in *m’appelle* ist *j’* falsch."],
			],
			"Vor einem Vokal (*ai*) oder stummem *h* (*habite*) wird *je* zu *j’* verkürzt; vor einem Konsonanten (*m’appelle*) bleibt *je*.",
		),
	],
	again: "Vorstellung und Text noch einmal lesen",
	jobs: [
		"Stelle Mila vor: elf Jahre alt, aus Paris. Schreibe aus Milas Sicht.",
		"Erfinde einen kurzen Dialog: Zwei Kinder fragen nach Name und Alter.",
	],
	starts: ["Je m’appelle …", "J’ai … ans.", "J’habite à …"],
	card: "Je m’appelle Léa. J’habite à Nantes.",
};

const sons: StudioLesson = {
	id: "f6-2-sons",
	topic: "Laute und Lautschrift",
	picture: mouths,
	explore: {
		kind: "choose",
		options: [
			{ text: "tu", say: "Lippen spitz und rund: /y/ klingt ähnlich wie ü in „Tür“." },
			{ text: "vous", say: "*ou* klingt /u/ wie u in „Hut“. Das s am Ende bleibt stumm." },
			{ text: "été", say: "*é* klingt geschlossen /e/, wie ee in „See“." },
			{ text: "père", say: "*è* klingt offen /ɛ/, wie ä in „Bär“." },
			{ text: "bon", say: "*on* klingt /ɔ̃/ durch die Nase, ohne angehängtes n." },
		],
	},
	finalLook: "1",
	hook: "Schau auf den Mund im Hörstudio! Tipp ein Wort an und sprich es nach.",
	found: "Mundform und Akzent verraten den Laut – und viele Endbuchstaben schweigen.",
	pieces: [
		{
			kind: "text",
			title: "u und ou unterscheiden",
			text: "Allein stehendes *u* klingt /y/ wie ü. Erst *ou* zusammen klingt /u/ wie deutsches u.",
			look: "2",
			chips: [
				[c("subject", "tu", "/y/")],
				[c("verb", "vous", "/u/")],
			],
		},
		{
			kind: "text",
			title: "é, è und Nasallaute",
			text: "*é* klingt geschlossen /e/ (*été*), *è* offen /ɛ/ (*père*). Bei *bon* (/ɔ̃/), *pain* (/ɛ̃/) und *sans* (/ɑ̃/) hängst du kein n an.",
			look: "5",
			chips: [
				[c("object", "été", "/e/"), c("place", "père", "/ɛ/")],
				[c("time", "bon", "/ɔ̃/"), c("time", "pain", "/ɛ̃/"), c("time", "sans", "/ɑ̃/")],
			],
		},
		{
			kind: "listen",
			title: "Zuerst hören, dann nachsprechen",
			text: "Höre die Wörter zweimal ohne Mitlesen an und sprich langsam nach.",
		},
	],
	rounds: [
		place(
			"boxes",
			"/y/ oder /u/?",
			"Sortiere jedes Wort nach seinem Vokal-Laut.",
			[
				["y", "/y/ wie ü", "subject"],
				["u", "/u/ wie u", "verb"],
			],
			[
				["tu", "y", "Hier steht nur *u*, ohne *o* davor."],
				["une", "y", "Hier steht nur *u*, also /y/."],
				["salut", "y", "*u* allein klingt /y/; das t am Ende ist stumm."],
				["vous", "u", "*ou* zusammen klingt /u/."],
				["bonjour", "u", "In *-our* steht *ou*, also /u/."],
				["nous", "u", "*ou* zusammen klingt /u/."],
			],
			"*u* = /y/, *ou* = /u/. Damit liest du viele neue Wörter sicher!",
		),
		mark(
			"text",
			"Nasallaute erkennen",
			"Tippe die drei Wörter mit einem Nasallaut an.",
			[
				["bon", "*on* klingt /ɔ̃/ ohne eigenes n.", true],
				["tu", "Hier hörst du /y/, keinen Nasallaut."],
				["pain", "*ain* klingt /ɛ̃/ durch die Nase.", true],
				["père", "*è* klingt offen /ɛ/, nicht nasal."],
				["sans", "*an* klingt /ɑ̃/; das s bleibt stumm.", true],
				["été", "Beide *é* klingen geschlossen /e/."],
			],
			"*bon*, *pain*, *sans*: drei Nasallaute, kein angehängtes n.",
		),
		mark(
			"letters",
			"Stumme Endbuchstaben",
			"Welche vier Endbuchstaben sprichst du hier nicht? Tippe sie an.",
			[
				["v", "Das v am Anfang hörst du."],
				["ou", "Das ist der Laut /u/."],
				["s ", "Das s am Ende von *vous* bleibt stumm.", true],
				["s", "Das s am Anfang hörst du."],
				["a", "Das a hörst du."],
				["l", "Das l hörst du."],
				["u", "Das ist der Laut /y/."],
				["t ", "Das t am Ende von *salut* bleibt stumm.", true],
				["s", "Das s am Anfang hörst du."],
				["an", "Das ist der Nasallaut /ɑ̃/."],
				["s ", "Das s am Ende von *sans* bleibt stumm.", true],
				["ch", "Das klingt wie sch."],
				["a", "Das a hörst du."],
				["t ", "Das t am Ende von *chat* bleibt stumm.", true],
			],
			"*vous*, *salut*, *sans*, *chat*: Der letzte Buchstabe schweigt.",
		),
	],
	tips: [
		"Für /y/ (wie ü) steht im Wort nur ein *u*, kein *ou*.",
		"Für /u/ (wie in „Hut“) suchst du die Verbindung *ou*.",
		"Der Nasallaut /ɔ̃/ wird mit *on* geschrieben.",
	],
	slips: [
		"In *vous* steht *ou*, das klingt wie deutsches u (/u/).",
		"*bon* enthält den Nasallaut /ɔ̃/, kein /y/.",
	],
	extra: reqChoice(
		"p3",
		"Welcher Laut gehört zum *é* im Wort *été*?",
		"~/e/ – geschlossen wie ee in See",
		[
			["~/ɛ/ – offen wie ä in Bär", "Das offene /ɛ/ gehört zu *è* wie in *père*, nicht zu *é*."],
			["~/ɔ̃/ – durch die Nase wie in bon", "In *été* gibt es keinen Nasallaut."],
		],
		"*é* in *été* steht für das geschlossene /e/, ähnlich wie ee in „See“.",
		"Schau auf die Richtung des Akzents in *été*.",
	),
	bonus: [
		bonusTap(
			"b1",
			"Tippe alle Wörter mit dem Nasallaut /ɔ̃/ an.",
			["bon", "pain", "bonjour", "bonne"],
			[0, 2],
			"In *bon* und *bonjour* steht *on* vor Wortende oder Konsonant und klingt nasal /ɔ̃/. In *bonne* folgt ein zweites n – dort klingt kein Nasallaut.",
			"Suche *on* ohne direkt folgenden Vokal oder doppeltes n.",
		),
		bonusChoice(
			"b2",
			"In welchem Wortpaar hörst du zuerst das geschlossene /e/ und dann das offene /ɛ/?",
			"été – père",
			[
				["père – été", "Hier steht das offene /ɛ/ zuerst und das geschlossene /e/ dahinter."],
				["été – pain", "Das zweite Wort hat den Nasallaut /ɛ̃/ (*ain*), kein offenes /ɛ/."],
			],
			"*Été* hat geschlossenes /e/ (*é*), *père* offenes /ɛ/ (*è*) – genau in dieser Reihenfolge.",
		),
	],
	again: "Hörtext und Erklärung noch einmal öffnen",
	jobs: [
		"Sprich *tu/vous* und *été/père* laut nach. Notiere zwei Laut-Unterschiede.",
		"Lass dir *tu, vous, bon, pain* gemischt vorlesen und notiere deine Hörliste.",
	],
	starts: ["Tu klingt …", "Vous klingt …", "Été und père …"],
	card: "Tu (/y/), vous (/u/), été (/e/).",
};

const classe: StudioLesson = {
	id: "f6-2-classe",
	topic: "Im Unterricht und Imperativ",
	picture: classroom,
	explore: {
		kind: "beats",
		calls: ["Stunde starten", "Nächster Satz", "Nächster Satz", "Nächster Satz", "Abschluss"],
		captions: [
			"Madame Martin steht an der Tafel im Klassenzimmer.",
			"*Écoutez !* – „Hört zu!“ Alle spitzen die Ohren.",
			"*Regardez !* – „Schaut hin!“ Die Tafel leuchtet auf.",
			"*Complétez !* – „Ergänzt!“ Léas Name füllt die Lücke.",
			"*Cochez !* – „Kreuzt an!“ Im Kästchen erscheint ein Haken.",
			"*Merci !* Vier Anweisungen, vier Handlungen im Unterricht.",
		],
	},
	finalLook: "4",
	hook: "Madame Martin eröffnet die Stunde. Starte und schau auf die Tafel!",
	found: "Beim Imperativ fällt das Subjekt weg; *-ez* richtet sich an mehrere oder höflich an eine Person.",
	pieces: [
		{
			kind: "text",
			title: "Regelmäßiger Imperativ",
			text: "Ohne Subjektpronomen: *parle, parlons, parlez*. In der *tu*-Form regelmäßiger *-er*-Verben fällt das *-s* weg!",
			look: "1",
			chips: [
				[c("verb", "Parle !", "tu (ohne s)")],
				[c("verb", "Parlons !", "nous")],
				[c("verb", "Parlez !", "vous")],
			],
		},
		{
			kind: "text",
			title: "Nachfragen im Unterricht",
			text: "Wenn etwas zu schnell geht, helfen diese beiden höflichen Sätze sofort.",
			look: "2",
			chips: [
				[c("plain", "Je ne comprends pas.", "Ich verstehe nicht.")],
				[c("verb", "Répétez,"), c("helper", "s’il vous plaît.", "Wiederholen Sie bitte")],
			],
		},
		{
			kind: "text",
			title: "Wörter für Aufgaben und Klasse",
			text: "*Cochez* (kreuzt an), *complétez* (ergänzt), *reliez* (verbindet); *le livre, le cahier, le stylo* sowie *sujet, verbe, nom*.",
			look: "3",
			chips: [
				[c("subject", "le sujet", "Subjekt"), c("verb", "le verbe", "Verb"), c("object", "le nom", "Nomen")],
				[c("place", "le livre · le cahier · le stylo")],
			],
		},
	],
	rounds: [
		place(
			"rows",
			"Was bedeutet die Anweisung?",
			"Ordne jede Arbeitsanweisung ihrer Bedeutung zu.",
			[
				["ecoutez", "*Écoutez !*", "verb"],
				["completez", "*Complétez !*", "verb"],
				["cochez", "*Cochez !*", "verb"],
				["reliez", "*Reliez !*", "verb"],
				["repetez", "*Répétez !*", "verb"],
			],
			[
				["~zuhören", "ecoutez", "Dafür brauchst du die Ohren."],
				["~ergänzen", "completez", "Denk an „komplett“ – eine Lücke füllen."],
				["~ankreuzen", "cochez", "An der Tafel bekam ein Kästchen einen Haken."],
				["~verbinden", "reliez", "Zwei passende Teile mit einer Linie verknüpfen."],
				["~wiederholen", "repetez", "Noch einmal sprechen – wie „Repetition“."],
			],
			"Fünf Arbeitsanweisungen sitzen – inklusive *reliez*!",
		),
		mixer(
			"Wer ist gemeint?",
			"Wähle jeweils die richtige Imperativform.",
			null,
			[
				["~Zu deinem Freund Sam:", [
					["Parle !", "Einzelne Person (*tu*): kein Subjekt und kein *-s*.", true],
					["Parles !", "Bei regelmäßigen *-er*-Verben fällt das *-s* im *tu*-Imperativ weg."],
					["Parlez !", "*-ez* richtet sich an mehrere oder höflich an Erwachsene."],
				]],
				["~Zur ganzen Klasse:", [
					["Écoute !", "Das spricht nur eine Person mit *tu* an."],
					["Écoutez !", "Mehrere Personen: *-ez* ohne *vous*.", true],
					["Vous écoutez !", "Im Imperativ fällt *vous* weg."],
				]],
				["~Du machst selbst mit (wir):", [
					["Parlez !", "Da sprichst du nur die anderen an."],
					["Parle !", "Das gilt nur für eine einzelne Person."],
					["Parlons !", "*-ons* heißt: Lasst uns sprechen!", true],
				]],
			],
			"*-e*, *-ons*, *-ez*: die Endung zeigt genau, wen du ansprichst.",
		),
		place(
			"steps",
			"Eine Stunde in Reihenfolge",
			"Ordne die vier Schritte vom Anfang bis zum Ende.",
			[
				["1", "1. Gruß", "time"],
				["2", "2. Schauen", "time"],
				["3", "3. Ergänzen", "time"],
				["4", "4. Schluss", "time"],
			],
			[
				["Bonjour !", "1", "Womit beginnt der Unterricht?"],
				["Regardez le tableau.", "2", "*Le tableau* ist die Tafel."],
				["Complétez la phrase.", "3", "*Complétez* heißt „ergänzt“."],
				["Merci ! Au revoir !", "4", "So verabschiedest du dich am Ende."],
			],
			"Eine ganze Unterrichtssequenz auf Französisch!",
		),
	],
	tips: [
		"An der Tafel wurde bei *Cochez* ein Kästchen markiert.",
		"Bei *tu parles* fallen *tu* und das *-s* weg.",
		"Bei *vous* bleibt die Endung *-ez*, nur *vous* fällt weg.",
	],
	slips: [
		"*Fermer le livre* heißt „das Buch schließen“, nicht ankreuzen.",
		"*Quitter la salle* heißt „den Raum verlassen“.",
	],
	extra: reqChoice(
		"p3",
		"Du hast eine Erklärung nicht verstanden. Wie bittest du deine Lehrerin höflich um Wiederholung?",
		"Répétez, s’il vous plaît.",
		[
			["Répète !", "Das ist die *tu*-Form ohne *s’il vous plaît* – zu direkt für eine Lehrerin."],
			["Reliez, s’il vous plaît.", "*Reliez* heißt „verbindet“, nicht „wiederholen Sie“."],
		],
		"Mit *Répétez, s’il vous plaît.* bittest du höflich um Wiederholung.",
		"Du brauchst die *vous*-Form von *répéter* und das höfliche „bitte“.",
	),
	bonus: [
		bonusTap(
			"b1",
			"Welche Aufforderungen richten sich an mehrere Personen? Tippe alle an.",
			["Regardez !", "Écoute !", "Reliez !", "Complète !"],
			[0, 2],
			"*Regardez !* und *Reliez !* enden auf *-ez* und richten sich an mehrere Personen (oder höflich an eine Person).",
			"Achte auf die Imperativ-Endung der *vous*-Form.",
		),
		bonusChoice(
			"b2",
			"Léa bittet ihren Freund Sam, einen Satz zu ergänzen (*compléter*). Welcher Imperativ stimmt?",
			"Complète la phrase !",
			[
				["Complètes la phrase !", "Im *tu*-Imperativ regelmäßiger *-er*-Verben fällt das Schluss-s weg."],
				["Tu complète la phrase !", "Im Imperativ steht kein Subjektpronomen vor dem Verb."],
			],
			"Im *tu*-Imperativ regelmäßiger *-er*-Verben fallen *tu* und *-s* weg: *Complète la phrase !*",
		),
	],
	again: "Anweisungen und Text noch einmal lesen",
	jobs: [
		"Gib einer Freundin drei Anweisungen und bitte höflich um Wiederholung.",
		"Leite eine Gruppe an: zuhören, ein Wort ergänzen und eine Antwort ankreuzen.",
	],
	starts: ["Regarde …", "Écoute …", "Répétez, …"],
	card: "Écoutez ! Complétez ! Reliez !",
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
	id: "f6-2-nombres",
	topic: "Zahlen bis 100 bauen",
	picture: numberBlocks,
	explore: {
		kind: "tune",
		controls: NUMBER,
		start: [14],
		look: numberLook,
		read: readNumber,
		goal: ([n]) => n >= 80,
	},
	finalLook: blocksLook(81),
	hook: "Schiebe den Regler bis über 80 und beobachte, wie sich die Türme verändern!",
	found: "Ab 70 rechnet Frankreich anders: 60 + 10, ab 80 dann 4 · 20.",
	pieces: [
		{
			kind: "text",
			title: "Bis 69 mit et bei der Eins",
			text: "Zehner und Einer stehen mit Bindestrich. Nur vor der Eins kommt *et* dazwischen: *vingt et un*.",
			look: blocksLook(21),
			chips: [
				[c("subject", "vingt", "20"), c("helper", "et"), c("object", "un", "1")],
				[c("subject", "vingt-", "20"), c("object", "deux", "2")],
			],
		},
		{
			kind: "text",
			title: "70 bis 79: 60 + 10 bis 19",
			text: "Für 70 zählst du ab 60 weiter: *soixante-dix* (60 + 10), *soixante et onze* (60 + 11), *soixante-douze* (60 + 12).",
			look: blocksLook(71),
			chips: [[c("subject", "soixante", "60"), c("helper", "et"), c("object", "onze", "11")]],
		},
		{
			kind: "text",
			title: "80 bis 100: 4 · 20",
			text: "Genau 80 trägt ein *-s*: *quatre-vingts*. Folgt noch eine Zahl, fällt das *-s* weg: *quatre-vingt-un* (81), *quatre-vingt-dix* (90), *cent* (100).",
			look: blocksLook(92),
			chips: [[c("subject", "quatre-vingt-", "4 · 20"), c("object", "douze", "12")]],
		},
	],
	rounds: [
		tune(
			"Losnummern einstellen",
			"Lies das Zahlwort und stelle genau diese Zahl am Regler ein.",
			NUMBER,
			[0],
			([n]) => `Eingestellt: ${n}`,
			[
				["vingt-deux", ([n]) => n === 22, "*vingt* ist 20 und *deux* ist 2."],
				["soixante-quinze", ([n]) => n === 75, "*soixante* ist 60 und *quinze* ist 15."],
				["quatre-vingt-un", ([n]) => n === 81, "4 · 20 und noch *un* (1) dazu."],
				["quatre-vingt-seize", ([n]) => n === 96, "4 · 20 und *seize* (16) dazu."],
			],
			"Vier Losnummern perfekt getroffen – bis zur 96!",
			{ look: numberLook },
		),
		place(
			"rows",
			"Zahlwörter zerlegen",
			"Ordne jedes französische Zahlwort seiner Rechnung zu.",
			[
				["70", "60 + 10", "subject"],
				["72", "60 + 12", "subject"],
				["80", "4 · 20", "verb"],
				["90", "4 · 20 + 10", "verb"],
				["100", "10 · 10", "time"],
			],
			[
				["soixante-dix", "70", "*soixante* = 60, *dix* = 10."],
				["soixante-douze", "72", "*douze* = 12."],
				["quatre-vingts", "80", "*quatre* = 4, *vingt* = 20."],
				["quatre-vingt-dix", "90", "4 · 20 plus *dix* (10)."],
				["cent", "100", "Wie „Cent“: 100 ergeben einen Euro."],
			],
			"Mit diesen fünf Stützpunkten baust du jede Zahl bis 100.",
		),
		mixer(
			"Rechtschreibung prüfen",
			"Wähle jeweils die richtig geschriebene Form.",
			null,
			[
				["21:", [
					["vingt et un", "Vor *un* steht bei 21 das Wort *et*.", true],
					["vingt-un", "Zwischen *vingt* und *un* fehlt *et*."],
				]],
				["80:", [
					["quatre-vingt", "Genau 80 trägt am Ende ein *-s*."],
					["quatre-vingts", "Genau 80: mit *-s*.", true],
				]],
				["81:", [
					["quatre-vingts et un", "Ab 81 stehen weder *-s* noch *et*."],
					["quatre-vingt-un", "Ohne *-s* und ohne *et*: richtig!", true],
				]],
			],
			"21 mit *et*, 80 mit *-s*, 81 ohne beides.",
		),
	],
	tips: [
		"4 · 20 = 80. Addiere *douze* (12).",
		"71 ist 60 + 11 – mit *et* vor *onze*.",
		"Genau 80 ist 4 · 20 und endet auf *-s*.",
	],
	slips: [
		"82 wäre *quatre-vingt-deux*. Hier steht *douze* (12).",
		"72 beginnt mit *soixante*, nicht mit *quatre-vingt*.",
	],
	extra: reqType(
		"p3",
		"Schreibe 81 als französisches Zahlwort.",
		["quatre-vingt-un"],
		"81 schreibt man *quatre-vingt-un*: ohne *-s* an *vingt* und ohne *et*.",
		"Nimm 4 · 20 ohne *-s* und hänge mit Bindestrich *un* an.",
	),
	bonus: [
		bonusChoice(
			"b1",
			"Auf deinem Los steht *soixante-dix-huit*. Welche Nummer gewinnt?",
			"78",
			[
				["68", "68 wäre *soixante-huit*. Hier steckt noch *dix* dazwischen."],
				["88", "88 beginnt mit *quatre-vingt*, nicht mit *soixante*."],
			],
			"*Soixante-dix-huit* rechnet 60 + 10 + 8 und ergibt 78.",
		),
		bonusTap(
			"b2",
			"Welche Zahlen beginnen auf Französisch mit *quatre-vingt*? Tippe alle an.",
			["71", "84", "69", "95"],
			[1, 3],
			"84 (*quatre-vingt-quatre*) und 95 (*quatre-vingt-quinze*) liegen zwischen 80 und 99 und beginnen mit *quatre-vingt*.",
			"Überlege, ab welcher Zahl in Frankreich mit 4 · 20 gezählt wird.",
		),
	],
	again: "Zahlenreihe und Text noch einmal lesen",
	jobs: [
		"Schreibe 12, 21 und 96 als Wörter. Erkläre auf Deutsch den Aufbau von 96.",
		"Erfinde drei Losnummern zwischen 70 und 100 in Ziffern und Wörtern.",
	],
	starts: ["12 : …", "21 : …", "96 besteht aus …"],
	card: "Quatre-vingt-un : 4 · 20 + 1 !",
};

export const RENCONTRES: StudioLesson[] = [
	bonjour,
	moi,
	sons,
	classe,
	nombres,
];
