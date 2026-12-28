// Stop 5 — Saint-Malo: school verbs (lire/dire/écrire), leisure & prendre,
// harbour clock (heures), futur proche (+ pour + infinitif), and invitations.
import {
	CLOCK_HOURS,
	CLOCK_MINS,
	clockTower,
	futurTimeline,
	INVITE_SPOTS,
	invitationCard,
	leisureScene,
	schoolScene,
} from "../scenes/saintmalo";
import { clockLabel, spokenTime } from "../tools";
import type { StudioLesson } from "../types";
import {
	bonusChoice,
	bonusTap,
	bonusType,
	c,
	mark,
	mixer,
	place,
	reqChoice,
	shunt,
	talk,
	tune,
} from "./make";

function readClock([hi, mi]: number[]): string {
	const h = CLOCK_HOURS[hi] ?? 7;
	const m = CLOCK_MINS[mi] ?? 0;
	const phrase = h >= 13 ? clockLabel(h, m) : spokenTime(h, m);
	return `*Il est ${phrase}.* (${String(h).padStart(2, "0")}:${String(m).padStart(2, "0")}\u00a0Uhr)`;
}

/* ---------- 5.1 f6-2-ecole ---------- */
const ecole: StudioLesson = {
	id: "f6-2-ecole",
	topic: "Schulverben: lire, dire, écrire",
	picture: schoolScene,
	explore: {
		kind: "choose",
		options: [
			{
				text: "lire (lesen)",
				say: "*je lis, il lit, nous lisons, ils lisent* – im Plural kommt ein *-s-* dazu.",
				at: [184, 240, 74],
			},
			{
				text: "dire (sagen)",
				say: "*je dis, il dit, nous disons*, aber Achtung: *vous dites* (nie *disez*!).",
				at: [402, 232, 74],
			},
			{
				text: "écrire (schreiben)",
				say: "*j’écris, il écrit*, und im Plural kommt *-v-*: *nous écrivons, ils écrivent*.",
				at: [616, 240, 74],
			},
		],
	},
	finalLook: "2",
	hook: "Im Collège in Saint-Malo gibt es drei wichtige Verben. Tipp sie der Reihe nach an!",
	found: "*lire*, *dire* und *écrire* wechseln im Plural den Stamm – und *vous dites* ist eine echte Ausnahme.",
	pieces: [
		{
			kind: "text",
			title: "lire: im Plural mit -s-",
			text: "Im Singular steht *-s/-t*: *je lis, tu lis, il lit*. Im Plural hörst du das *-s-*: *nous lisons, vous lisez, ils lisent*.",
			look: "1",
			chips: [
				[c("subject", "il"), c("verb", "lit")],
				[c("subject", "ils"), c("verb", "li**s**ent")],
			],
		},
		{
			kind: "text",
			title: "dire: Achtung bei vous dites!",
			text: "*je dis, tu dis, il dit, nous disons, ils disent* – aber bei *vous* heißt es immer *vous dites*!",
			look: "2",
			chips: [[c("subject", "vous"), c("verb", "**dites**")]],
		},
		{
			kind: "text",
			title: "écrire: im Plural mit -v-",
			text: "*j’écris, tu écris, il écrit*, dann mit *-v-*: *nous écrivons, vous écrivez, ils écrivent*. Orte: *la bibliothèque, la cantine, la cour*.",
			look: "3",
			chips: [
				[c("subject", "j’"), c("verb", "écris")],
				[c("subject", "nous"), c("verb", "écri**v**ons")],
			],
		},
	],
	rounds: [
		place(
			"boxes",
			"Welches Verb ist das?",
			"Ordne jede Form dem passenden Infinitiv zu.",
			[
				["lire", "lire", "subject"],
				["dire", "dire", "verb"],
				["ecrire", "écrire", "object"],
			],
			[
				["il lit", "lire", "*lit* gehört zu *lire* (lesen)."],
				["ils lisent", "lire", "*lisent* gehört zu *lire*."],
				["vous dites", "dire", "*vous dites* ist die Sonderform von *dire*."],
				["nous disons", "dire", "*disons* gehört zu *dire* (sagen)."],
				["j’écris", "ecrire", "*j’écris* gehört zu *écrire* (schreiben)."],
				["nous écrivons", "ecrire", "Das *-v-* verrät *écrire*."],
			],
			"Alle sechs Formen sitzen bei ihrem Verb!",
		),
		mixer(
			"Ein Vormittag im Collège",
			"Setze die richtige Verbform ein.",
			null,
			[
				["Dans la salle de classe, nous", [
					["lisons", "Bei *nous* bekommt *lire* ein *-s-*: *nous lisons*.", true],
					["lions", "Nicht das *-s-* im Stamm vergessen!"],
					["lit", "*lit* passt nur zu *il/elle/on*."],
				], "un texte."],
				["Vous", [
					["disez", "Achtung Falle: bei *vous* gibt es kein *disez*!"],
					["dites", "Richtig: *vous dites* ist die Sonderform!", true],
					["disent", "*disent* gehört zu *ils/elles*."],
				], "bonjour au professeur."],
				["À la bibliothèque, ils", [
					["écrivent", "Im Plural steht *-v-*: *ils écrivent*.", true],
					["écris", "*écris* passt nur zu *je* oder *tu*."],
					["écrisons", "Bei *écrire* steht *-v-*, kein *-s-*."],
				], "une carte."],
			],
			"*nous lisons*, *vous dites*, *ils écrivent* – perfekt!",
		),
		mark(
			"text",
			"Finde die drei Pluralformen!",
			"Tippe alle drei Verbformen an, die im Plural stehen.",
			[
				["Je lis", "Das ist Singular (*je*)."],
				["un texte.", "Ein Nomen, keine Verbform."],
				["Nous écrivons", "Richtig: *nous écrivons* ist Plural!", true],
				["dans le cahier.", "Ein Ort, keine Verbform."],
				["Il dit", "Das ist Singular (*il*)."],
				["bonjour,", "Das ist ein Gruß, keine Verbform."],
				["vous dites", "Richtig: *vous dites* ist Plural!", true],
				["salut,", "Das ist ein Gruß, keine Verbform."],
				["ils lisent", "Richtig: *ils lisent* ist Plural!", true],
				["à la bibliothèque.", "Ein Schulort."],
			],
			"Du erkennst Singular und Plural auf einen Blick!",
		),
	],
	tips: [
		"Achte bei *dire* und *vous* auf die besondere kurze Form ohne *-ez*.",
		"*écrire* bekommt im Plural ein *-v-* im Stamm.",
		"*lire* endet bei *il/elle/on* auf *-t*.",
	],
	slips: [
		"*disez* existiert im Französischen nicht – *dire* hat eine Sonderform bei *vous*.",
		"*disent* passt zu *ils/elles*, nicht zu *vous*.",
	],
	extra: reqChoice(
		"p3",
		"Wie lautet *lire* mit *ils*?",
		"ils lisent",
		[
			["ils lit", "*lit* ist Singular (*il lit*)."],
			["ils lisons", "*lisons* gehört zu *nous*, nicht zu *ils*."],
		],
		"Im Plural bekommt *lire* ein *-s-*: *ils lisent*.",
		"Denke an das hörbare *-s-* im Plural von *lire*.",
	),
	bonus: [
		bonusTap(
			"b1",
			"Welche zwei Formen sind korrekt gebildet? Tippe beide an.",
			["nous écrivons", "vous disez", "ils écrivent", "ils lisons"],
			[0, 2],
			"*nous écrivons* und *ils écrivent* nutzen den *-v-*-Stamm richtig; *vous disez* und *ils lisons* sind falsch.",
			"Prüfe genau, welche Personalpronomen und Stämme zusammenpassen.",
		),
		bonusType(
			"b2",
			"Übersetze ins Französische: *Sie (Plural) schreiben eine Karte.* (mit *Ils* oder *Elles*)",
			[
				"Ils écrivent une carte.",
				"Ils écrivent une carte",
				"Elles écrivent une carte.",
				"Elles écrivent une carte",
			],
			"*écrire* hat im Plural den Stamm *écriv-*: *Ils/Elles écrivent une carte.*",
			"Im Plural von *écrire* steht vor *-ent* ein *-v-*.",
		),
	],
	again: "Schultext und Verbformen noch einmal lesen",
	jobs: [
		"Beschreibe drei Tätigkeiten in der Schule mit *lire*, *dire* und *écrire*.",
		"Schreibe zwei Sätze mit *ils* und *tu* für *lire* und *écrire*.",
	],
	starts: ["Dans la salle de classe, nous lisons…", "Vous dites…", "J’écris…"],
	card: "Nous lisons, vous dites, j’écris !",
};

/* ---------- 5.2 f6-2-loisirs ---------- */
const loisirs: StudioLesson = {
	id: "f6-2-loisirs",
	topic: "Freizeit und prendre",
	picture: leisureScene,
	explore: {
		kind: "choose",
		options: [
			{
				text: "prendre le bus",
				say: "*je prends, il prend*, im Plural ohne *-d*: *nous prenons, vous prenez, ils prennent* (2× *n*!).",
				at: [176, 294, 96],
			},
			{
				text: "jouer au foot",
				say: "Für Ballspiele steht *jouer au*: *je joue au foot, au tennis*.",
				at: [418, 302, 80],
			},
			{
				text: "faire du vélo",
				say: "Für Sportarten wie Radfahren steht *faire du*: *je fais du vélo, du sport*.",
				at: [624, 300, 92],
			},
		],
	},
	finalLook: "1",
	hook: "Nach der Schule geht es an den Strandpark. Tipp Bus, Bälle und Fahrrad an!",
	found: "*prendre* verliert im Plural das *-d* (*ils prennent* mit zwei *n*); Hobbys stehen mit *jouer au* oder *faire du*.",
	pieces: [
		{
			kind: "text",
			title: "prendre im Singular und Plural",
			text: "Singular mit *-d*: *je prends, tu prends, il prend*. Plural ohne *-d*: *nous prenons, vous prenez, ils/elles prennent* (2× *n*).",
			look: "1",
			chips: [
				[c("subject", "il"), c("verb", "prend")],
				[c("subject", "nous"), c("verb", "prenons")],
				[c("subject", "ils"), c("verb", "pre**nn**ent")],
			],
		},
		{
			kind: "text",
			title: "jouer au und faire du",
			text: "Ballspiele: *je joue au foot, au tennis*. Weitere Sportarten: *je fais du vélo, du sport*.",
			look: "2",
			chips: [
				[c("verb", "jouer"), c("object", "au foot")],
				[c("verb", "faire"), c("object", "du vélo")],
			],
		},
		{
			kind: "text",
			title: "Bildschirmzeit und Pausen",
			text: "*une tablette*, *un téléphone portable*, *un ordinateur*. Plane Pausen ein und frage, bevor du andere fotografierst.",
			look: "3",
			chips: [[c("object", "une tablette"), c("time", "une pause")]],
		},
	],
	rounds: [
		place(
			"rows",
			"Die sechs Formen von prendre",
			"Verbinde jedes Pronomen mit der passenden Form von *prendre*.",
			[
				["je", "je", "subject"],
				["il", "il / elle", "subject"],
				["nous", "nous", "subject"],
				["vous", "vous", "subject"],
				["ils", "ils / elles", "subject"],
			],
			[
				["prends", "je", "Bei *je* und *tu* steht *-ds*."],
				["prend", "il", "Bei *il/elle/on* fällt das *-s* weg: *il prend*."],
				["prenons", "nous", "Im Plural kein *-d-*: *nous prenons*."],
				["prenez", "vous", "Bei *vous* steht *prenez*."],
				["prennent", "ils", "Bei *ils/elles* verdoppelt sich das *n*: *prennent*."],
			],
			"Alle Formen von *prendre* richtig zugeordnet!",
		),
		mixer(
			"Nachmittagspläne",
			"Wähle Verb und Artikel passend zur Aktivität.",
			null,
			[
				["Après l’école, il", [
					["prend", "Bei *il* steht *prend* ohne *-s*.", true],
					["prends", "*-ds* steht nur bei *je* und *tu*."],
					["prennent", "*prennent* ist Plural (*ils/elles*)."],
				], "le bus."],
				["Au parc, je joue", [
					["au foot.", "Ballspiele stehen mit *jouer au*!", true],
					["du foot.", "Bei *jouer* für Sport steht *au*, nicht *du*."],
					["le foot.", "Zwischen *jouer* und *foot* braucht es *au*."],
				]],
				["Puis, on fait", [
					["au vélo.", "Bei *faire* steht *du*, nicht *au*."],
					["du vélo.", "Richtig: *faire du vélo*!", true],
					["le vélo.", "Vor Sportarten nach *faire* steht *du*."],
				]],
			],
			"*Il prend le bus*, *je joue au foot*, *on fait du vélo*!",
		),
		talk(
			"Treffen nach der Schule",
			"Antworte Léa auf ihre Freizeitfragen.",
			"lea",
			"sam",
			[
				["Tu prends le bus pour aller au parc ?", [
					["Oui, nous prenons le bus !", "Super: *nous prenons* ohne *-d-*!", true],
					["Oui, nous prendons le bus !", "Im Plural fällt das *-d-* von *prendre* weg."],
				]],
				["On joue au foot ou on fait du vélo ?", [
					["Je joue au foot, puis je fais une pause !", "Sport und Pause – genau richtig!", true],
					["Je joue du foot.", "Bei Ballspielen heißt es *jouer au foot*."],
				]],
			],
			"Super ! Rendez-vous au parc !",
			"Du kannst dich klar über Bus und Hobbys absprechen!",
		),
	],
	tips: [
		"Im Plural hat *prendre* kein *-d-*, und bei *ils/elles* stehen zwei *n*.",
		"Bei *nous* endet *prendre* ohne *-d-* auf *-ons*.",
		"Bei *tu* bleibt das *-d-* und es kommt ein *-s-* dazu.",
	],
	slips: [
		"*prenons* gehört zu *nous*, nicht zu *ils*.",
		"*prend* ist Singular (*il/elle/on*), nicht *ils*.",
	],
	extra: reqChoice(
		"p3",
		"Wie heißt „Ich spiele Fußball“ auf Französisch?",
		"Je joue au foot.",
		[
			["Je joue du foot.", "Bei Ballspielen steht nach *jouer* immer *au*, nicht *du*."],
			["Je fais au foot.", "Mit *faire* steht *du*, aber für Fußball nutzt du *jouer au*."],
		],
		"Für Ballspiele gilt *jouer au*: *Je joue au foot.*",
		"Welcher kleine Begleiter steht bei Ballspielen nach *jouer*?",
	),
	bonus: [
		bonusType(
			"b1",
			"Übersetze ins Französische: *Er nimmt den Bus.*",
			["Il prend le bus.", "Il prend le bus"],
			"Bei *il* endet *prendre* auf *-d* ohne *-s*: *Il prend le bus.*",
			"Achte bei *il* darauf, ob ein *-s* ans Ende kommt oder nicht.",
		),
		bonusTap(
			"b2",
			"Tippe die zwei fehlerfreien Sätze an.",
			[
				"Je joue au tennis.",
				"Ils prenent le bus.",
				"Nous faisons du vélo.",
				"Il prends le ballon.",
			],
			[0, 2],
			"*Je joue au tennis.* und *Nous faisons du vélo.* sind richtig; falsch sind *prenent* (2× *n*!) und *il prends* (ohne *-s*!).",
			"Prüfe die Doppelbuchstaben bei *ils* und die Endung bei *il*.",
		),
	],
	again: "Freizeittext und prendre-Formen noch einmal lesen",
	jobs: [
		"Beschreibe zwei Hobbys und ein Verkehrsmittel mit *prendre* und *jouer*.",
		"Plane einen Nachmittag mit Bildschirmzeit und Pause draußen in vier kurzen Sätzen.",
	],
	starts: ["Après l’école, je prends…", "Je joue au…", "Puis, on fait…"],
	card: "Nous prenons le bus · je joue au foot !",
};

/* ---------- 5.3 f6-2-heures ---------- */
const heures: StudioLesson = {
	id: "f6-2-heures",
	topic: "Die Uhrzeit (Il est quelle heure ?)",
	picture: clockTower,
	explore: {
		kind: "tune",
		controls: [
			{
				id: "h",
				label: "Stunde",
				stops: CLOCK_HOURS.map((h) => `${h}\u00a0h`),
			},
			{
				id: "m",
				label: "Minuten",
				stops: CLOCK_MINS.map((m) => String(m).padStart(2, "0")),
			},
		],
		start: [2, 0],
		read: readClock,
		goal: ([hi, mi]) => hi === 1 && mi === 3,
	},
	finalLook: "h1 m3",
	hook: "Stell die Hafenuhr von Saint-Malo auf 3:45\u00a0Uhr (*quatre heures moins le quart*)!",
	found: "*et quart* ist Viertel nach, *et demie* halb, *moins le quart* Viertel vor der nächsten Stunde.",
	pieces: [
		{
			kind: "text",
			title: "Volle Stunden, midi und minuit",
			text: "*Il est une heure* (Einzahl), ab zwei mit *-s*: *Il est sept heures*. 12:00\u00a0Uhr mittags = *midi*, 00:00\u00a0Uhr = *minuit*.",
			look: "h4 m0",
			chips: [
				[c("time", "Il est midi.")],
				[c("time", "Il est sept heures.")],
			],
		},
		{
			kind: "text",
			title: "Viertel nach, halb, Viertel vor",
			text: "*et quart* (:15), *et demie* (:30), *moins le quart* (:45 vor der nächsten Stunde): *quatre heures moins le quart* = 3:45\u00a0Uhr.",
			look: "h1 m2",
			chips: [
				[c("time", "trois heures **et demie**", "3:30\u00a0Uhr")],
				[c("helper", "quatre heures **moins le quart**", "3:45\u00a0Uhr")],
			],
		},
		{
			kind: "text",
			title: "Termine mit à und 24-Stunden-Uhr",
			text: "Vor einem Termin steht *à*: *Le cours commence à huit heures.* Auf Fahrplänen zählt man weiter: *quinze heures trente* (15:30\u00a0Uhr).",
			look: "h5 m2",
			chips: [
				[c("helper", "**à** huit heures")],
				[c("time", "quinze heures trente", "15:30\u00a0Uhr")],
			],
		},
	],
	rounds: [
		tune(
			"Hafenuhr einstellen",
			"Stell die Uhr nacheinander auf alle drei Zeiten ein.",
			[
				{
					id: "h",
					label: "Stunde",
					stops: CLOCK_HOURS.map((h) => `${h}\u00a0h`),
				},
				{
					id: "m",
					label: "Minuten",
					stops: CLOCK_MINS.map((m) => String(m).padStart(2, "0")),
				},
			],
			[2, 0],
			readClock,
			[
				[
					"Il est trois heures et demie.",
					([hi, mi]) => hi === 1 && mi === 2,
					"*trois heures et demie* ist 3:30\u00a0Uhr.",
				],
				[
					"Il est quinze heures trente.",
					([hi, mi]) => hi === 5 && mi === 2,
					"*quinze heures trente* ist 15:30\u00a0Uhr.",
				],
				[
					"Il est midi.",
					([hi, mi]) => hi === 4 && mi === 0,
					"*midi* ist 12:00\u00a0Uhr mittags.",
				],
			],
			"Du liest die französische Uhr wie ein Hafenmeister!",
		),
		place(
			"rows",
			"Ziffern und Wörter verbinden",
			"Ordne jede französische Zeit der passenden Uhrzeit zu.",
			[
				["t1", "3:30\u00a0Uhr", "time"],
				["t2", "3:45\u00a0Uhr", "time"],
				["t3", "12:00\u00a0Uhr", "time"],
				["t4", "15:30\u00a0Uhr", "time"],
			],
			[
				["trois heures et demie", "t1", "*et demie* heißt halb – nach drei Uhr."],
				["quatre heures moins le quart", "t2", "*moins le quart* zieht 15\u00a0Minuten von 4\u00a0Uhr ab."],
				["midi", "t3", "*midi* ist 12:00\u00a0Uhr mittags."],
				["quinze heures trente", "t4", "15\u00a0Uhr\u00a030 im 24-Stunden-Format."],
			],
			"Alle vier Uhrzeiten stimmen!",
		),
		mixer(
			"Linas Tagesplan",
			"Ergänze die fehlenden Wörter rund um Uhrzeiten.",
			null,
			[
				["Le cours commence", [
					["à", "Vor einer Termin-Uhrzeit steht immer *à*.", true],
					["en", "Vor Uhrzeiten steht *à*, nicht *en*."],
					["de", "Für *um 8 Uhr* steht *à*, nicht *de*."],
				], "huit heures."],
				["15:30\u00a0Uhr: Il est quinze heures", [
					["trente.", "Im 24-Stunden-Format sagt man *trente*.", true],
					["moins le quart.", "*moins le quart* gehört zu :45, nicht zu :30."],
					["et quart.", "*et quart* ist :15, nicht :30."],
				]],
				["00:00\u00a0Uhr: Il est", [
					["midi.", "*midi* ist 12:00\u00a0Uhr mittags."],
					["minuit.", "Genau: *minuit* ist Mitternacht!", true],
					["une heure.", "*une heure* ist 1:00\u00a0Uhr."],
				]],
			],
			"Termine mit *à*, *midi*, *minuit* und 24-Stunden-Zeit sitzen!",
		),
	],
	tips: [
		"*et demie* heißt „und halb“ – 30\u00a0Minuten nach der genannten Stunde.",
		"Im 24-Stunden-Format nennt man 30 als Zahlwort (*trente*).",
		"„Viertel vor vier“ zieht eine Viertelstunde ab: welches Wort heißt „minus“?",
	],
	slips: [
		"3\u00a0h\u00a015 wäre *et quart*, nicht *et demie*.",
		"Im Französischen zählt *trois heures et demie* nach 3\u00a0Uhr (3:30), nicht vor 3\u00a0Uhr.",
	],
	extra: reqChoice(
		"p3",
		"Welche Präposition steht vor einer Termin-Uhrzeit? *Le cours commence ___ huit heures.*",
		"à",
		[
			["en", "Vor einer Uhrzeit steht nicht *en*."],
			["sur", "*sur* heißt „auf“ und passt nicht vor Uhrzeiten."],
		],
		"Vor Termin-Uhrzeiten steht immer *à*: *à huit heures*.",
		"Es ist derselbe kleine Buchstabe mit Accent grave wie vor Städten.",
	),
	bonus: [
		bonusType(
			"b1",
			"Schreibe 3:30\u00a0Uhr als ganzen französischen Satz (mit *Il est*).",
			["Il est trois heures et demie.", "Il est trois heures et demie"],
			"3:30\u00a0Uhr heißt *Il est trois heures et demie.* (Achte auf *heures* mit *-s* und *demie* mit *-e*.)",
			"Schema: *Il est* + Stunde + *heures* + *et demie*.",
		),
		bonusChoice(
			"b2",
			"Welche beiden Angaben meinen dieselbe Nachmittagszeit?",
			"~15\u00a0h\u00a045 und quatre heures moins le quart",
			[
				["~15\u00a0h\u00a015 und quatre heures moins le quart", "*moins le quart* ist Viertel vor (:45), nicht :15."],
				["~15\u00a0h\u00a045 und trois heures moins le quart", "*trois heures moins le quart* wäre 2:45 / 14:45\u00a0Uhr."],
			],
			"15:45\u00a0Uhr ist Viertel vor vier nachmittags: *quatre heures moins le quart*.",
		),
	],
	again: "Tagesablauf und Uhrzeitregeln noch einmal lesen",
	jobs: [
		"Schreibe drei erfundene Termine deines Tages mit *à*, darunter einen um 15:30\u00a0Uhr.",
		"Gib 15:45\u00a0Uhr auf zwei französische Arten an und erkläre kurz auf Deutsch den Bezug zur nächsten Stunde.",
	],
	starts: ["Le cours commence à…", "À quinze heures trente, je…", "À seize heures, …"],
	card: "Il est trois heures et demie !",
};

/* ---------- 5.4 f6-2-futur ---------- */
const futur: StudioLesson = {
	id: "f6-2-futur",
	topic: "Zukunftspläne (futur proche)",
	picture: futurTimeline,
	explore: {
		kind: "slide",
		from: "Jetzt",
		to: "Plan + Zweck",
		label: "Zeitstufe wählen",
		stops: [
			"Jetzt (Präsens): *Maintenant, je joue.*",
			"Plan (*futur proche*): *Demain, je vais jouer.* (*aller* + Infinitiv)",
			"Verneinter Plan: *Je ne vais pas jouer.* (*ne … pas* um *aller*)",
			"Plan mit Zweck: *Je vais prendre le bus pour aller au collège.*",
		],
		goal: 3,
	},
	finalLook: "1",
	hook: "Schiebe den Regler von heute nach morgen und entdecke den Zukunftsplan!",
	found: "*aller* im Präsens + Infinitiv drückt einen Plan aus; *ne … pas* umklammert *aller*; *pour + Infinitiv* nennt den Zweck.",
	pieces: [
		{
			kind: "text",
			title: "aller + Infinitiv",
			text: "Die Person steckt in *aller*, das zweite Verb bleibt im Infinitiv: *je vais jouer, tu vas lire, nous allons jouer, ils vont écrire*.",
			look: "1",
			chips: [
				[c("subject", "Nous"), c("helper", "allons"), c("verb", "jouer.")],
				[c("subject", "Elle"), c("helper", "va"), c("verb", "lire.")],
			],
		},
		{
			kind: "text",
			title: "Verneinung umklammert aller",
			text: "*ne … pas* steht immer rund um die konjugierte Form von *aller*: *Je ne vais pas jouer.* Der Infinitiv folgt danach.",
			look: "2",
			chips: [
				[c("subject", "Je"), c("helper", "ne vais pas"), c("verb", "jouer.")],
			],
		},
		{
			kind: "text",
			title: "Ziel vs. Plan – und pour + Infinitiv",
			text: "*Je vais au parc* nennt nur ein Ziel. Mit *pour + Infinitiv* ergänzt du den Zweck: *Je vais prendre le bus pour aller au collège.*",
			look: "3",
			chips: [
				[c("helper", "Je vais"), c("verb", "prendre"), c("object", "le bus"), c("time", "**pour** aller")],
			],
		},
	],
	rounds: [
		place(
			"train",
			"Zukunfts-Zug zusammenstellen",
			"Stelle den Plan in die richtige Reihenfolge: *Demain, nous allons jouer au tennis.*",
			[
				["t", "Wann?", "time"],
				["s", "Wer?", "subject"],
				["h", "aller", "helper"],
				["v", "Infinitiv", "verb"],
				["o", "Was?", "object"],
			],
			[
				["Demain,", "t", "Die Zeitangabe eröffnet den Plan."],
				["nous", "s", "Nach *Demain,* steht direkt das Subjekt."],
				["allons", "h", "Konjugiertes *aller* vor dem Infinitiv."],
				["jouer", "v", "Das Hauptverb bleibt im Infinitiv."],
				["au tennis.", "o", "Die Ergänzung steht am Ende."],
			],
			"*Demain, nous allons jouer au tennis.* – fahrbereit!",
		),
		mixer(
			"Pläne fürs Wochenende",
			"Wähle jeweils die richtige Form im *futur proche*.",
			null,
			[
				["Demain, Lina", [
					["va lire", "Richtig: *aller* bei *Lina* + Infinitiv *lire*.", true],
					["va lit", "Nach *va* steht der Infinitiv *lire*, nicht *lit*."],
					["aller lire", "*aller* muss zu *Lina* konjugiert werden: *va*."],
				], "un livre."],
				["Ce week-end, je", [
					["ne vais pas travailler.", "*ne … pas* umklammert *vais*, dann Infinitiv.", true],
					["vais ne pas travailler.", "*ne* muss vor *vais* stehen."],
					["ne travaille pas aller.", "Im *futur proche* wird *aller* verneint."],
				]],
				["Je vais prendre le bus", [
					["pour aller", "*pour + Infinitiv* drückt den Zweck (*um zu*) aus.", true],
					["pour vais", "Nach *pour* steht immer der Infinitiv."],
					["parce aller", "Für *um zu* nutzt man *pour*, nicht *parce*."],
				], "au collège."],
			],
			"Bejahte Pläne, Verneinung und *pour + Infinitiv* sitzen!",
		),
		shunt(
			"Satz-Zug: Zeit vorn oder hinten",
			"Fahre zwei richtige Zukunftssätze ab – einmal mit *Demain* vorn, einmal mit *Nous* vorn.",
			[
				["t", "time", "demain", "Demain,"],
				["s", "subject", "nous", "Nous"],
				["h", "helper", "allons"],
				["v", "verb", "jouer"],
				["p", "place", "au parc", "Au parc,"],
			],
			["s", "h", "v"],
			["s", "h", "v", "p", "t"],
			2,
			"Der Kern *nous allons jouer* bleibt immer zusammen!",
			["t", "s"],
		),
	],
	tips: [
		"Bei *nous* heißt *aller* *allons*; das zweite Verb bleibt im Infinitiv.",
		"Wie lautet *aller* bei *il/elle/on*?",
		"Nach *je vais* steht der unveränderte Infinitiv (*schreiben*).",
	],
	slips: [
		"Das zweite Verb wird nicht konjugiert: es bleibt im Infinitiv *jouer*.",
		"*aller* steht vor dem Infinitiv, nicht dahinter.",
	],
	extra: reqChoice(
		"p3",
		"Wie verneinst du *Je vais jouer* richtig?",
		"Je ne vais pas jouer.",
		[
			["Je vais ne pas jouer.", "*ne* steht vor *vais*, nicht dahinter."],
			["Je ne joue pas vais.", "*ne … pas* umklammert die Form von *aller* (*vais*)."],
		],
		"Die Verneinungsklammer *ne … pas* umrahmt *aller*: *Je ne vais pas jouer.*",
		"Welches Verb ist konjugiert und kommt in die *ne … pas*-Klammer?",
	),
	bonus: [
		bonusType(
			"b1",
			"Verneine den Satz im *futur proche*: *Nous allons travailler.*",
			[
				"Nous n’allons pas travailler.",
				"Nous n’allons pas travailler",
				"Nous n'allons pas travailler.",
				"Nous n'allons pas travailler",
			],
			"*ne* wird vor dem Vokal von *allons* zu *n’*: *Nous n’allons pas travailler.*",
			"Setze *n’* vor *allons* und *pas* direkt dahinter; *travailler* bleibt im Infinitiv.",
		),
		bonusChoice(
			"b2",
			"Welcher Satz nennt einen Zukunftsplan mit Zweck (*um zu*)?",
			"Je vais prendre le bus pour aller au parc.",
			[
				["Demain, je vais jouer au tennis au parc.", "Hier steht ein Plan, aber kein Zweck mit *pour + Infinitiv*."],
				["Je vais au parc avec mon ami Sam demain.", "Hier steht nur ein Ortsziel, kein *futur proche* und kein *pour*."],
			],
			"*Je vais prendre le bus pour aller au parc.* verbindet *futur proche* mit dem Zweck *pour aller*.",
		),
	],
	again: "Zukunftspläne und Regeln noch einmal lesen",
	jobs: [
		"Schreibe drei Wochenendpläne mit *je*, *nous* und *ils* im *futur proche*.",
		"Ein Plan ändert sich: Schreibt einen verneinten und zwei bejahte Pläne für morgen.",
	],
	starts: ["Demain, je vais…", "Nous allons…", "Ce week-end, je ne vais pas…"],
	card: "Demain, nous allons jouer !",
};

/* ---------- 5.5 f6-2-invitation ---------- */
const invitation: StudioLesson = {
	id: "f6-2-invitation",
	topic: "Einladen mit parce que und quand",
	picture: invitationCard,
	explore: {
		kind: "finds",
		spots: [
			{
				id: "qui",
				x: INVITE_SPOTS.qui[0],
				y: INVITE_SPOTS.qui[1],
				r: 56,
				label: "Salut, Noé !",
				ask: "Wen lädt die Karte ein?",
				answer: "*Salut, Noé !* – Anrede nennt die Person (Wen?).",
			},
			{
				id: "quoi",
				x: INVITE_SPOTS.quoi[0],
				y: INVITE_SPOTS.quoi[1],
				r: 56,
				label: "On joue au tennis ?",
				ask: "Was wird geplant?",
				answer: "*On joue au tennis ?* – die Aktivität (Was?).",
			},
			{
				id: "quand",
				x: INVITE_SPOTS.quand[0],
				y: INVITE_SPOTS.quand[1],
				r: 56,
				label: "Samedi, 15 h",
				ask: "Wann findet es statt?",
				answer: "*Samedi, 15 h* – Tag und Uhrzeit (Wann?).",
			},
			{
				id: "ou",
				x: INVITE_SPOTS.ou[0],
				y: INVITE_SPOTS.ou[1],
				r: 56,
				label: "Au parc",
				ask: "Wo treffen sich alle?",
				answer: "*Au parc* – der Treffpunkt (Wo?).",
			},
		],
	},
	finalLook: "qui",
	hook: "Auf der Pinnwand hängt eine Einladung. Finde alle vier W-Angaben!",
	found: "Eine klare Einladung nennt Wen, Was, Wann und Wo; *parce que* begründet und *quand* nennt die Zeit.",
	pieces: [
		{
			kind: "text",
			title: "Vier Angaben in jeder Einladung",
			text: "Nenne immer Wen (*Salut, Lina !*), Was (*jouer au tennis*), Wann (*samedi à quinze heures*) und Wo (*au parc*) plus Gruß (*À bientôt !*).",
			look: "quand",
			chips: [
				[c("subject", "Wen"), c("verb", "Was"), c("time", "Wann"), c("place", "Wo")],
			],
		},
		{
			kind: "text",
			title: "Begründen mit parce que",
			text: "Auf *Pourquoi ?* antwortest du mit *parce que* (weil): *J’aime le tennis parce que c’est amusant.* Vor Vokal: *parce qu’il…*",
			chips: [
				[c("subject", "J’aime le tennis"), c("helper", "**parce que**"), c("object", "c’est amusant.")],
			],
		},
		{
			kind: "text",
			title: "Zeit verbinden mit quand",
			text: "*Quand* heißt in Fragen „wann“ (*Quand est-ce que tu joues ?*) und als Verbinder „wenn“: *Je joue quand j’ai le temps.*",
			chips: [
				[c("verb", "Je joue"), c("time", "**quand**"), c("object", "j’ai le temps.")],
			],
		},
	],
	rounds: [
		place(
			"rows",
			"Die vier Bausteine der Einladung",
			"Ordne jede Zeile der passenden Frage zu.",
			[
				["wen", "Wen?", "subject"],
				["was", "Was?", "verb"],
				["wann", "Wann?", "time"],
				["wo", "Wo?", "place"],
			],
			[
				["Salut, Lina !", "wen", "Die Anrede nennt die eingeladene Person."],
				["Tu veux jouer au tennis ?", "was", "Hier steht, was ihr machen wollt."],
				["samedi à quinze heures", "wann", "Tag und Uhrzeit beantworten *Wann?*."],
				["au parc", "wo", "Der Treffpunkt beantwortet *Wo?*."],
			],
			"Alle vier Angaben sind vollständig!",
			{ look: "0" },
		),
		mixer(
			"parce que oder quand?",
			"Wähle den passenden Satzverbinder.",
			null,
			[
				["J’aime le tennis", [
					["parce que", "Hier folgt ein Grund (*weil*): *parce que*!", true],
					["quand", "Es geht um den Grund (*warum*), nicht um eine Zeit."],
					["où", "*où* fragt nach einem Ort."],
				], "c’est amusant."],
				["Je joue au parc", [
					["parce que", "Hier steht die Bedingung/Zeit (*wenn ich Zeit habe*)."],
					["quand", "Richtig: *quand* heißt hier *wenn*!", true],
					["qui", "*qui* fragt nach Personen."],
				], "j’ai le temps."],
				["Il aime le vélo", [
					["parce qu’il", "Vor dem Vokal *il* wird *que* zu *qu’*!", true],
					["parce que il", "Vor Vokal wird *que* zu *qu’* verkürzt."],
					["quand il", "Gefragt ist der Grund, nicht der Zeitpunkt."],
				], "habite près du parc."],
			],
			"*parce que*, *parce qu’* und *quand* sicher unterschieden!",
		),
		talk(
			"Antwort auf Noés Einladung",
			"Sage freundlich zu und bestätige den Termin.",
			"sam",
			"lea",
			[
				["Salut ! Tu veux jouer au tennis samedi à 15 h au parc ?", [
					["Oui, super ! À samedi, 15 h au parc !", "Perfekt: Zusage und Termin wiederholt!", true],
					["Non, merci, c’est lundi.", "Der Termin ist Samstag, 15 Uhr – prüfe genau!"],
				]],
				["Pourquoi tu aimes le tennis ?", [
					["Parce que c’est amusant !", "Klarer Grund mit *parce que*!", true],
					["Au parc, samedi.", "Auf *Pourquoi ?* antwortet man mit *parce que*."],
				]],
			],
			"Génial ! À bientôt !",
			"Du kannst einladen, zusagen und begründen!",
		),
	],
	tips: [
		"*Pourquoi ?* fragt nach einem Grund – welche Antwort erklärt, warum Noé Tennis mag?",
		"Welcher Verbinder aus zwei Wörtern heißt „weil“?",
		"Welches Wort heißt „wenn“ und verbindet Zeit und Handlung?",
	],
	slips: [
		"Montag (*lundi*) ist ein Wochentag, kein Grund für ein Hobby.",
		"Der Wohnort Paris erklärt noch nicht, warum Noé Tennis mag.",
	],
	extra: reqChoice(
		"p3",
		"Welche vier Angaben braucht eine kurze Einladung?",
		"~Wen, was, wann und wo",
		[
			["~Nur Alter, Note und Hausnummer", "Damit weiß niemand, was wann und wo stattfindet."],
			["~Wetter, Preis und Lieblingsfarbe", "Für ein Treffen fehlen Person, Aktivität, Zeit und Ort."],
		],
		"Eine klare Einladung nennt wen, was, wann und wo.",
		"Überlege, was ein Freund unbedingt wissen muss, um pünktlich da zu sein.",
	),
	bonus: [
		bonusChoice(
			"b1",
			"Was bedeutet *quand* im Satz *Je joue quand j’ai le temps*?",
			"~wenn (verbindet Zeit und Handlung)",
			[
				["~weil (nennt einen direkten Grund)", "„Weil“ heißt *parce que*, nicht *quand*."],
				["~wo (fragt nach dem genauen Ort)", "„Wo“ heißt *où*, nicht *quand*."],
			],
			"Im Aussagesatz verbindet *quand* zwei Teilsätze mit der Bedeutung „wenn“.",
		),
		bonusTap(
			"b2",
			"In der Einladung *« Salut, Sam ! On joue au tennis ? À bientôt, Léa. »* fehlen zwei Angaben. Tippe beide an.",
			["~Wen?", "~Was?", "~Wann?", "~Wo?"],
			[2, 3],
			"Person (*Sam*) und Aktivität (*tennis*) stehen da – es fehlen Wann? (Tag/Uhrzeit) und Wo? (Treffpunkt).",
			"Prüfe alle vier W-Fragen: Wen, Was, Wann und Wo.",
		),
	],
	again: "Einladung und Regeln noch einmal lesen",
	jobs: [
		"Antworte Noé: Sage zu und bestätige Samstag, 15\u00a0Uhr und den Park.",
		"Lade jemand anderen zu einem neuen Hobby ein – mit Termin, Ort, *parce que* und einem Satz mit *quand*.",
	],
	starts: ["Salut, Noé ! Oui, je…", "J’aime… parce que…", "À bientôt !"],
	card: "Tu viens samedi ? Parce que c’est amusant !",
};

export const JOURNEE: StudioLesson[] = [
	ecole,
	loisirs,
	heures,
	futur,
	invitation,
];
