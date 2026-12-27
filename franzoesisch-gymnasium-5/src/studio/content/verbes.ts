// Third stop, Marseille: être and avoir, verbs on -er with their spelling,
// verbs on -re, aller and faire.
import {
	beOrHave,
	harbourPeople,
	platform,
	spellingDeck,
	threeWays,
	verbCrane,
	WAITING,
} from "../scenes/marseille";
import type { Control, StudioLesson } from "../types";
import { c, choice, mark, mixer, place, shunt, tap, tune } from "./make";

const PEOPLE: Control[] = [
	{ id: "p", label: "Wer?", stops: ["je", "tu", "elle", "nous", "vous", "ils"] },
	{ id: "v", label: "Verb", stops: ["être", "avoir"] },
];
const say = (setting: number[]): string => {
	const text = beOrHave(setting);
	return `*${text[0].toUpperCase()}${text.slice(1)}.*`;
};
const etreAvoir: StudioLesson = {
	id: "f5-etre-avoir",
	topic: "sein und haben",
	picture: harbourPeople,
	explore: {
		kind: "tune",
		controls: PEOPLE,
		start: [0, 0],
		read: say,
		goal: ([who, verb]) => who === 5 && verb === 1,
	},
	finalLook: "p3 v0",
	hook: "Wer steht am Hafen? Stelle ein: Meine Eltern *haben* eine Katze.",
	found: "*Ils sont* heißt „sie sind“, *ils ont* heißt „sie haben“. Nur ein s Unterschied!",
	pieces: [
		{
			kind: "text",
			title: "Être: sein",
			text: "Mit *être* sagst du, wer oder wo jemand ist. *On* bekommt dieselbe Form wie *il* und *elle*.",
			look: "p3 v0",
			chips: [
				[c("verb", "je suis"), c("verb", "tu es"), c("verb", "elle est")],
				[c("verb", "nous sommes"), c("verb", "vous êtes"), c("verb", "ils sont")],
			],
		},
		{
			kind: "text",
			title: "Avoir: haben",
			text: "Mit *avoir* sagst du, was jemand hat. Auch das Alter „hat“ man: *Elle a onze ans*.",
			look: "p3 v1",
			chips: [
				[c("object", "j’ai"), c("object", "tu as"), c("object", "elle a")],
				[c("object", "nous avons"), c("object", "vous avez"), c("object", "ils ont")],
			],
		},
	],
	rounds: [
		tune(
			"Am Hafen",
			"Lies den Satz und stelle ihn im Bild ein.",
			PEOPLE,
			[0, 0],
			say,
			[
				["~Wir sind in Marseille.", ([p, v]) => p === 3 && v === 0, "„Wir“ heißt *nous*, „sein“ heißt *être*."],
				["~Du hast eine Katze.", ([p, v]) => p === 1 && v === 1, "„Du“ heißt *tu*, „haben“ heißt *avoir*."],
				["~Ihr seid in Marseille.", ([p, v]) => p === 4 && v === 0, "„Ihr“ heißt *vous*."],
				["~Sie haben eine Katze: Paul und Inès.", ([p, v]) => p === 5 && v === 1, "Zwei Personen, eine davon ein Mann: *ils*."],
			],
			"Vier Sätze, vier Formen: Du steuerst die Verben!",
		),
		place(
			"boxes",
			"Sein oder haben?",
			"Welche Form gehört zu welchem Verb?",
			[
				["etre", "*être*", "verb"],
				["avoir", "*avoir*", "object"],
			],
			[
				["sommes", "etre", "*Nous sommes*: wir sind."],
				["êtes", "etre", "*Vous êtes*: ihr seid."],
				["sont", "etre", "*Ils sont*: sie sind."],
				["avons", "avoir", "*Nous avons*: wir haben."],
				["avez", "avoir", "*Vous avez*: ihr habt."],
				["ont", "avoir", "*Ils ont*: sie haben."],
			],
			"*Sont* und *ont* hast du sauber getrennt.",
		),
		mixer(
			"Fülle die Lücken",
			"Wähle die passende Form.",
			null,
			[
				["Nous", [
					["sommes", "*Nous sommes*: wir sind.", true],
					["êtes", "*Êtes* gehört zu *vous*."],
					["avons", "Wir sind Freunde, wir „haben“ sie nicht."],
				], "amis."],
				["Lina", [
					["est", "Das Alter steht mit *avoir*."],
					["a", "Das Alter „hat“ man auf Französisch.", true],
					["as", "*As* gehört zu *tu*."],
				], "dix ans."],
				["Vous", [
					["ont", "*Ont* gehört zu *ils* und *elles*."],
					["êtes", "Hier geht es ums Haben, nicht ums Sein."],
					["avez", "*Vous avez*: ihr habt.", true],
				], "un chat."],
			],
			"Sein, Alter, Besitz: drei Sätze, drei richtige Formen.",
		),
	],
	tips: [
		"Besitz: Du brauchst *avoir*. Welche Form gehört zu *nous*?",
		"Eine Form von *être* mit Dach auf dem e.",
		"Eine Form von *avoir*, kurz und ohne s am Anfang.",
	],
	slips: [
		"*Nous sommes* heißt „wir sind“.",
		"*Ont* gehört zu *ils* oder *elles*.",
	],
	bonus: [
		tap(
			"t1",
			"Welche beiden Sätze sind falsch? Tippe sie an.",
			["Nous êtes amis.", "Tu es à Lyon.", "Ils sont dix ans.", "Elle a un chat."],
			[0, 2],
			"*Nous êtes amis.* (richtig: *Nous sommes amis.*) und *Ils sont dix ans.* (Alter mit *avoir*: *Ils ont dix ans.*) sind falsch.",
		),
		choice(
			"t3",
			"*On est à Marseille.* Was kann das heißen?",
			"~Wir sind in Marseille.",
			[
				["~Er hat Marseille.", "*Est* kommt von *être*, sein."],
				["~Ihr seid in Marseille.", "„Ihr seid“ heißt *vous êtes*."],
			],
			"*On* bedeutet im Gespräch oft „wir“ und steht mit der 3. Person Singular (*est*): „Wir sind in Marseille.“",
		),
	],
	again: "Beispielsätze noch einmal lesen",
	jobs: [
		"Schreibe vier Sätze über eine erfundene Gruppe: *je, nous, ils* mit *être* und *avoir*.",
		"Verbessere *Nous êtes amis. Ils sont dix ans.* Erkläre beide Änderungen.",
	],
	starts: ["Je suis …", "J’ai …", "Nous sommes …", "Ils ont …"],
	card: "Nous sommes à Marseille !",
};

const er: StudioLesson = {
	id: "f5-er",
	topic: "Verben auf -er",
	picture: verbCrane,
	explore: {
		kind: "slide",
		from: "je",
		to: "ils · elles",
		label: "Person einstellen",
		stops: [
			"*je parle*: Der Kran setzt *-e*. Du hörst die Endung nicht.",
			"*tu parles*: Jetzt kommt *-es*. Es klingt genauso.",
			"*elle parle*: wieder *-e*, wieder stumm.",
			"*nous parlons*: *-ons* hörst du deutlich.",
			"*vous parlez*: *-ez* klingt wie /e/.",
			"*ils parlent*: *-ent* schreibst du, aber du hörst es nicht!",
		],
		goal: 5,
	},
	finalLook: "3",
	hook: "Der Kran belädt unser Schiff. Schieb den Regler: Welche Endung kommt dazu?",
	found: "Der Stamm bleibt. Nur die Endung wechselt, und vier Endungen hört man nicht.",
	pieces: [
		{
			kind: "text",
			title: "Stamm und Endung",
			text: "Nimm *-er* weg, dann bleibt der Stamm. Daran hängst du die Endung der Person.",
			look: "3",
			chips: [
				[c("subject", "je"), c("verb", "parl"), c("object", "e")],
				[c("subject", "tu"), c("verb", "parl"), c("object", "es")],
				[c("subject", "nous"), c("verb", "parl"), c("object", "ons")],
				[c("subject", "vous"), c("verb", "parl"), c("object", "ez")],
				[c("subject", "ils"), c("verb", "parl"), c("object", "ent")],
			],
		},
		{
			kind: "text",
			title: "Gehört und geschrieben",
			text: "*Parle, parles, parlent* klingen gleich. Beim Schreiben hilft dir nur das Subjekt. Vor Vokal wird *je* zu *j’*: *j’aime*.",
			look: "5",
		},
		{
			kind: "text",
			title: "Eine Ausnahme",
			text: "*Aller* endet auch auf *-er*, macht aber nicht mit. Dieses Verb lernst du extra.",
			look: "0",
		},
	],
	rounds: [
		place(
			"rows",
			"Belade das Schiff",
			"Setze an jedes Subjekt die passende Endung: *aimer*.",
			[
				["tu", "*tu aim…*", "subject"],
				["elle", "*elle aim…*", "subject"],
				["nous", "*nous aim…*", "subject"],
				["vous", "*vous aim…*", "subject"],
				["ils", "*ils aim…*", "subject"],
			],
			[
				["-es", "tu", "Die Endung mit s gehört zum Du."],
				["-e", "elle", "Kurze Endung: *il, elle, on*."],
				["-ons", "nous", "*Nous* und *-ons* gehören fest zusammen."],
				["-ez", "vous", "*Vous* und *-ez* gehören fest zusammen."],
				["-ent", "ils", "Mehrere Personen, aber eine stumme Endung."],
			],
			"Fünf Endungen an Bord. Das Schiff kann ablegen!",
		),
		place(
			"boxes",
			"Was hörst du?",
			"Sprich die Wörter. Hörst du die Endung?",
			[
				["on", "hörbar", "place"],
				["off", "stumm", "time"],
			],
			[
				["nous parlons", "on", "Sprich es laut: Am Ende klingt /ɔ̃/."],
				["vous parlez", "on", "Sprich es laut: Am Ende klingt /e/."],
				["je parle", "off", "Nach dem l kommt nichts mehr."],
				["tu parles", "off", "Es klingt wie *parle*."],
				["ils parlent", "off", "*-ent* bleibt beim Verb stumm."],
				["elle aime", "off", "Nach dem m kommt nichts mehr."],
			],
			"Nur *-ons* und *-ez* hörst du. Bei den anderen musst du nachdenken.",
		),
		shunt(
			"Der Satz-Zug",
			"Kupple zwei verschiedene Züge. Womit fangen sie an?",
			[
				["s", "subject", "nous", "Nous"],
				["v", "verb", "parlons"],
				["o", "object", "français"],
				["p", "place", "en classe", "En classe,"],
			],
			["s", "v", "o"],
			["o", "p", "v", "s"],
			2,
			"Subjekt, Verb, Objekt bleiben zusammen. Der Ort darf vorne oder hinten stehen.",
		),
	],
	tips: [
		"Zu *vous* gehört die Endung mit z.",
		"Stamm *aim-* und die Endung für „wir“.",
		"Mehrere Personen: eine stumme Endung aus drei Buchstaben.",
	],
	slips: [
		"*-ons* gehört zu *nous*.",
		"*-ent* gehört zu *ils* und *elles*.",
	],
	bonus: [
		tap(
			"b1",
			"Bei welchen drei Formen bleibt die Verbendung stumm? Tippe alle drei an.",
			["tu aimes", "nous aimons", "elle aime", "ils aiment", "vous aimez"],
			[0, 2, 3],
			"Bei *tu aimes*, *elle aime* und *ils aiment* bleiben die Verbendungen *-es*, *-e* und *-ent* stumm (nur *-ons* und *-ez* spricht man hörbar).",
		),
		choice(
			"t3",
			"Du hörst „parl“ und siehst zwei Mädchen auf dem Bild. Wie schreibst du?",
			"elles parlent",
			[
				["elle parle", "Zwei Mädchen: Du brauchst die Mehrzahl."],
				["elles parle", "Das Subjekt stimmt, aber die Endung fehlt."],
			],
			"Für zwei Mädchen steht *elles*, und dazu gehört die stumme Mehrzahlendung *-ent*: *elles parlent*.",
		),
	],
	again: "Beispielsätze noch einmal lesen",
	jobs: [
		"Schreibe drei Sätze mit *je*, *nous* und *vous*. Benutze *parler* und *aimer*.",
		"Schreibe ein Gespräch über Hobbys mit einer *ils*-Form. Erkläre eine stumme Endung.",
	],
	starts: ["Je parle …", "Nous aimons …", "Vous …"],
	card: "Je parle, nous parlons, ils parlent.",
};

const erEcriture: StudioLesson = {
	id: "f5-er-ecriture",
	topic: "nous mangeons, j’achète",
	picture: spellingDeck,
	explore: {
		kind: "choose",
		options: [
			{ text: "manger", say: "Vor o klänge g hart wie in „Gong“. Das *e* hält es weich." },
			{ text: "commencer", say: "Vor o klänge c wie k. Der Haken unter dem *ç* macht daraus ein s." },
			{ text: "acheter", say: "Bei *j’achète* klingt das e offen, darum *è*. Bei *nous* bleibt es ohne Akzent." },
			{ text: "préférer", say: "*je préfère*: Aus dem zweiten *é* wird *è*. Bei *nous* bleibt *é*." },
		],
	},
	finalLook: "1",
	hook: "Hier leuchtet immer der Buchstabe, der den Klang rettet. Tipp ein Verb an!",
	found: "Die Endungen bleiben normal. Nur ein Buchstabe im Stamm passt sich an.",
	pieces: [
		{
			kind: "text",
			title: "Weich bleiben vor o",
			text: "Nur in der *nous*-Form steht nach g oder c ein o. Darum brauchst du *ge* und *ç*.",
			look: "1",
			chips: [
				[c("verb", "je mange"), c("plain", "→"), c("object", "nous mangeons")],
				[c("verb", "je commence"), c("plain", "→"), c("object", "nous commençons")],
			],
		},
		{
			kind: "text",
			title: "Der Akzent dreht sich",
			text: "Ist die Endung stumm, steht *è*. Hörst du die Endung, bleibt der Stamm wie im Infinitiv.",
			look: "3",
			chips: [
				[c("object", "j’achète"), c("object", "ils achètent"), c("verb", "nous achetons")],
				[c("object", "je préfère"), c("object", "ils préfèrent"), c("verb", "nous préférons")],
			],
		},
	],
	rounds: [
		mixer(
			"Rette den Klang",
			"Wähle die richtige Schreibweise.",
			["0", "1", "2", "4"],
			[
				["Nous", [
					["mangons", "Vor o klingt g hart. Es fehlt ein e."],
					["mangeons", "Das *e* hält das g weich.", true],
				], "une pomme."],
				["Nous", [
					["commençons", "*ç* klingt wie s.", true],
					["commencons", "Vor o klingt c wie k."],
				], "le jeu."],
				["Je", [
					["préfére", "Vor der stummen Endung steht *è*."],
					["préfère", "Zuerst *é*, dann *è*.", true],
				], "le pain."],
			],
			"Drei Klänge gerettet!",
		),
		place(
			"boxes",
			"Mit è oder ohne?",
			"Ordne die Formen von *acheter* und *préférer*.",
			[
				["e", "mit *è*", "object"],
				["o", "wie im Infinitiv", "verb"],
			],
			[
				["j’achète", "e", "Die Endung ist stumm."],
				["tu préfères", "e", "Die Endung ist stumm."],
				["ils achètent", "e", "*-ent* ist stumm."],
				["nous achetons", "o", "*-ons* hörst du."],
				["vous préférez", "o", "*-ez* hörst du."],
				["vous achetez", "o", "*-ez* hörst du."],
			],
			"Stumme Endung: *è*. Hörbare Endung: wie im Infinitiv.",
		),
		mark(
			"text",
			"Finde die besonderen Formen",
			"Tippe die vier Verben mit verändertem Stamm an.",
			[
				["Nous mangeons", "Hier steckt ein zusätzliches *e*.", true],
				["à la maison.", "Hier steht kein Verb."],
				["Nous commençons", "Hier steht *ç*.", true],
				["à midi.", "Das ist eine Zeitangabe."],
				["J’achète", "Hier steht *è*.", true],
				["une baguette,", "Hier steht kein Verb."],
				["mais nous achetons", "Diese Form sieht aus wie der Infinitiv."],
				["deux baguettes.", "Hier steht kein Verb."],
				["Je préfère", "Hier steht *è*.", true],
				["le pain.", "Hier steht kein Verb."],
			],
			"Vier besondere Formen gefunden.",
		),
	],
	tips: [
		"Vor o braucht g einen Helfer.",
		"Vor o bekommt das c einen kleinen Haken.",
		"Das mittlere e bekommt einen Akzent: è.",
	],
	slips: [
		"Ohne e klingt das g hart wie in „Gong“.",
		"*-ent* gehört zu *ils*, nicht zu *nous*.",
	],
	bonus: [
		choice(
			"t2",
			"*Lancer* heißt „werfen“. Welche *nous*-Form stimmt?",
			"nous lançons",
			[
				["nous lancons", "So klingt das c wie k."],
				["nous lanceons", "Bei c hilft kein e, sondern der Haken."],
			],
			"Wie bei *commencer* bleibt das *c* vor *o* mit Cédille weich: *nous lançons*.",
		),
		tap(
			"t3",
			"In welchen Lücken steht *è*? Tippe alle an.",
			["tu ach_tes", "nous ach_tons", "elle préf_re", "vous préf_rez"],
			[0, 2],
			"Bei *tu achètes* und *elle préfère* ist die Endung stumm, darum steht *è*; bei *nous achetons* und *vous préférez* hörst du die Endung.",
		),
	],
	again: "Beispielsätze noch einmal lesen",
	jobs: [
		"Schreibe mit *acheter* und *manger* je einen Satz für *je* und für *nous*.",
		"Erkläre auf Deutsch *nous commençons* und *nous mangeons*. Bilde zwei Formen von *préférer*.",
	],
	starts: ["J’achète …", "Nous achetons …", "Je mange …", "Nous mangeons …"],
	card: "Nous mangeons, j’achète !",
};

const re: StudioLesson = {
	id: "f5-re",
	topic: "Verben auf -re",
	picture: platform,
	explore: {
		kind: "choose",
		options: [
			{ text: "J’attends", say: "Ich warte: *-s*.", at: [...WAITING.lina, 50] },
			{ text: "Tu attends", say: "Du wartest: auch *-s*.", at: [...WAITING.noe, 50] },
			{ text: "Il attend", say: "Er wartet: Hier kommt gar nichts dazu!", at: [...WAITING.morel, 54] },
			{ text: "Nous attendons", say: "Wir warten: *-ons*. Jetzt hörst du auch das d.", at: [...WAITING.pair, 62] },
			{ text: "Vous attendez", say: "Ihr wartet: *-ez*. Und da kommt der Zug!", at: [...WAITING.group, 62] },
		],
	},
	finalLook: "4",
	hook: "Alle warten auf den Zug. Tipp die Leute an: Was steht auf der Tafel?",
	found: "Nach *il* und *elle* steht nur der Stamm: *attend*.",
	pieces: [
		{
			kind: "text",
			title: "Der Stamm behält sein d",
			text: "Nimm *-re* weg. An den Stamm *attend-* kommen diese Endungen.",
			look: "1",
			chips: [
				[c("verb", "j’attend"), c("object", "s"), c("verb", "tu attend"), c("object", "s")],
				[c("verb", "il attend", "ohne Endung")],
				[c("verb", "nous attend"), c("object", "ons"), c("verb", "vous attend"), c("object", "ez")],
				[c("verb", "ils attend"), c("object", "ent")],
			],
		},
		{
			kind: "text",
			title: "Warten ohne „auf“",
			text: "*J’attends le train* heißt „Ich warte auf den Zug“. Für „auf“ brauchst du kein eigenes Wort.",
			look: "5",
			chips: [[c("subject", "J’"), c("verb", "attends"), c("object", "le train.")]],
		},
		{
			kind: "text",
			title: "Genauso, aber nicht alle",
			text: "*Vendre*, „verkaufen“, geht genauso: *je vends, elle vend*. *Prendre* hat ein eigenes Muster.",
			look: "3",
		},
	],
	rounds: [
		place(
			"rows",
			"Wer verkauft was?",
			"*Vendre*: Lege die passende Form zum Subjekt.",
			[
				["je", "*je …*", "subject"],
				["elle", "*elle …*", "subject"],
				["nous", "*nous …*", "subject"],
				["vous", "*vous …*", "subject"],
				["ils", "*ils …*", "subject"],
			],
			[
				["vends", "je", "Die Form mit s passt zu *je* und *tu*."],
				["vend", "elle", "Nur der Stamm, ohne Endung."],
				["vendons", "nous", "*-ons* gehört zu *nous*."],
				["vendez", "vous", "*-ez* gehört zu *vous*."],
				["vendent", "ils", "*-ent* gehört zu *ils* und *elles*."],
			],
			"Der Flohmarkt kann öffnen!",
		),
		shunt(
			"Der Satz-Zug am Bahnhof",
			"Kupple zwei verschiedene Züge.",
			[
				["s", "subject", "Lina"],
				["v", "verb", "attend"],
				["o", "object", "le train"],
				["p", "place", "à la gare", "À la gare,"],
			],
			["s", "v", "o"],
			["v", "p", "o", "s"],
			2,
			"Beide Züge fahren. *Le train* steht direkt hinter dem Verb, ohne „auf“.",
		),
		mark(
			"text",
			"Prüfe die Durchsage",
			"Drei Verbformen sind falsch. Tippe sie an.",
			[
				["J’attends", "Diese Form stimmt: *je* mit *-s*."],
				["le train.", "Hier steht kein Verb."],
				["Il attendt", "Nach *il* kommt keine Endung: *il attend*.", true],
				["aussi.", "Das heißt „auch“."],
				["Nous attends", "Zu *nous* gehört *-ons*: *nous attendons*.", true],
				["à la gare.", "Das ist ein Ort."],
				["Vous attendent", "Zu *vous* gehört *-ez*: *vous attendez*.", true],
				["à droite.", "Das ist ein Ort."],
			],
			"Alle drei Fehler gefunden.",
		),
	],
	tips: [
		"Nach *il* steht nur der Stamm.",
		"Stamm *attend-* und die Endung für „wir“.",
		"Nach *elle* steht nur der Stamm.",
	],
	slips: [
		"Das s gehört zu *je* und *tu*.",
		"*-ons* gehört zu *nous*.",
	],
	bonus: [
		choice(
			"t2",
			"„Wir warten auf Noé.“ Welcher Satz stimmt?",
			"Nous attendons Noé.",
			[
				["Nous attendons sur Noé.", "Für „auf“ brauchst du hier kein Wort."],
				["Nous attends Noé.", "Zu *nous* gehört *-ons*."],
			],
			"*Attendre* schließt das Objekt direkt ohne Präposition an, und zu *nous* gehört *-ons*: *Nous attendons Noé.*",
		),
		tap(
			"t3",
			"Zu welchen Subjekten passt *vends*? Tippe alle an.",
			["je", "elle", "tu", "ils"],
			[0, 2],
			"*Vends* passt zu *je* und *tu* (beide auf *-s*); *elle* hat keine Endung (*vend*) und *ils* endet auf *-ent*.",
		),
	],
	again: "Bahnhofsszene noch einmal lesen",
	jobs: [
		"Schreibe drei Sätze mit *attendre*: für *je*, *il* und *nous*.",
		"Beschreibe einen kleinen Bücherverkauf mit *vendre*. Benutze vier Personen.",
	],
	starts: ["J’attends …", "Il attend …", "Nous attendons …"],
	card: "Nous attendons le train !",
};

const allerFaire: StudioLesson = {
	id: "f5-aller-faire",
	topic: "gehen und machen",
	picture: threeWays,
	explore: {
		kind: "words",
		slots: [
			["Je vais", "Nous allons", "Ils vont"],
			["à l’école", "au parc", "au stade"],
			".",
		],
		goal: "a2 b2",
		say: "*Ils vont au stade.* Aus *aller* wird *vont*: ganz unregelmäßig!",
		also: {
			"a0 b0": "Lina geht in die Schule.",
			"a0 b1": "Lina geht in den Park.",
			"a0 b2": "Lina geht ins Stadion. Das Ziel stimmt!",
			"a1 b0": "Lina und Noé gehen in die Schule.",
			"a1 b1": "Lina und Noé gehen in den Park.",
			"a1 b2": "Lina und Noé gehen ins Stadion. Das Ziel stimmt!",
			"a2 b0": "Paul und Léo gehen in die Schule. Sie wollen aber ins Stadion.",
			"a2 b1": "Paul und Léo gehen in den Park. Sie wollen aber ins Stadion.",
		},
	},
	finalLook: "a1 b1",
	hook: "Paul und Léo wollen ins Stadion. Tausche die Wörter, bis sie loslaufen!",
	found: "*Vais, allons, vont*: Alles gehört zu *aller*, „gehen“ oder „fahren“.",
	pieces: [
		{
			kind: "text",
			title: "Aller: gehen, fahren",
			text: "Diese Formen musst du auswendig lernen. *On va* heißt im Gespräch oft „wir gehen“.",
			look: "a2 b2",
			chips: [
				[c("verb", "je vais"), c("verb", "tu vas"), c("verb", "elle va")],
				[c("verb", "nous allons"), c("verb", "vous allez"), c("verb", "ils vont")],
			],
		},
		{
			kind: "text",
			title: "Faire: machen",
			text: "Achte auf *vous faites*: Hier gibt es kein *-ez*! Sport „macht“ man: *faire du sport*.",
			look: "a1 b1",
			chips: [
				[c("object", "je fais"), c("object", "tu fais"), c("object", "elle fait")],
				[c("object", "nous faisons"), c("object", "vous faites"), c("object", "ils font")],
			],
		},
	],
	rounds: [
		place(
			"boxes",
			"Gehen oder machen?",
			"Welche Form gehört zu welchem Verb?",
			[
				["aller", "*aller*", "verb"],
				["faire", "*faire*", "object"],
			],
			[
				["vais", "aller", "*Je vais*: ich gehe."],
				["allons", "aller", "*Nous allons*: wir gehen."],
				["vont", "aller", "*Ils vont*: sie gehen."],
				["fait", "faire", "*Elle fait*: sie macht."],
				["faites", "faire", "*Vous faites*: ihr macht."],
				["font", "faire", "*Ils font*: sie machen."],
			],
			"*Vont* und *font* klingen ähnlich, aber du hältst sie auseinander.",
		),
		mixer(
			"Der Plan für Samstag",
			"Wähle die passende Form.",
			["a0 b0", "a1 b1", "a2 b2", "a2 b2"],
			[
				["Nous", [
					["allons", "*Nous allons*: wir gehen.", true],
					["allez", "*Allez* gehört zu *vous*."],
					["vont", "*Vont* gehört zu *ils*."],
				], "au parc."],
				["Paul et Léo", [
					["allent", "Regelmäßig wäre schön, aber die Form heißt anders."],
					["va", "Es sind zwei Personen."],
					["vont", "*Ils vont*.", true],
				], "au stade."],
				["Vous", [
					["faisez", "Klingt logisch, gibt es aber nicht."],
					["faites", "*Vous faites*: die Ausnahme ohne *-ez*.", true],
					["font", "*Font* gehört zu *ils*."],
				], "du sport."],
			],
			"Der Samstag steht!",
		),
		shunt(
			"Der Satz-Zug zum Park",
			"Kupple zwei verschiedene Züge.",
			[
				["s", "subject", "on", "On"],
				["v", "verb", "fait"],
				["o", "object", "du sport"],
				["p", "place", "au parc", "Au parc,"],
			],
			["s", "v", "o"],
			["p", "o", "v", "s"],
			2,
			"*On fait du sport*: Mehrere sind gemeint, das Verb bleibt in der Einzahl.",
		),
	],
	tips: [
		"Die Form endet nicht auf *-ez*.",
		"Sie klingt wie *font*, beginnt aber mit v.",
		"Stamm *fais-* und die Endung für „wir“.",
	],
	slips: [
		"Das klingt logisch, aber *faire* ist unregelmäßig.",
		"*Font* gehört zu *ils*.",
	],
	bonus: [
		tap(
			"t2",
			"In welchen Sätzen macht jemand etwas (*faire*)? Tippe alle an.",
			["Ils font du tennis.", "Ils vont au parc.", "On fait un jeu.", "Tu vas à Lyon."],
			[0, 2],
			"In *Ils font du tennis.* (*font*) und *On fait un jeu.* (*fait*) steckt *faire* („machen“); *vont* und *vas* gehören zu *aller*.",
		),
		choice(
			"t3",
			"Du sagst für dich und deine Freunde: „Wir gehen ins Stadion.“ Was passt?",
			"On va au stade.",
			[
				["On allons au stade.", "Nach *on* steht die Form wie bei *il*."],
				["On vont au stade.", "*Vont* gehört zu *ils*."],
			],
			"*On* meint im Gespräch „wir“, das Verb steht aber immer in der 3. Person Singular wie bei *il/elle*: *On va au stade.*",
		),
	],
	again: "Beispielsätze noch einmal lesen",
	jobs: [
		"Schreibe einen Plan mit *aller* und *faire*: für *je*, *nous* und *vous*.",
		"Zwei Gruppen haben verschiedene Pläne. Schreibe vier Sätze: *tu, on, vous, ils*.",
	],
	starts: ["Je vais …", "Nous faisons …", "Vous allez …"],
	card: "On va au parc !",
};

export const VERBES = [etreAvoir, er, erEcriture, re, allerFaire];
