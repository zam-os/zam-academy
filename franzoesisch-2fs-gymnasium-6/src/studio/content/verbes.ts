// Stop 3, Bayonne: être & avoir, regular -er verbs, -er spelling changes,
// regular -re verbs, and irregular aller & faire.
import {
	boats,
	erBoard,
	erSpelling,
	parkActions,
	rePlatform,
} from "../scenes/bayonne";
import type { StudioLesson } from "../types";
import {
	bonusChoice,
	bonusTap,
	c,
	mark,
	mixer,
	place,
	reqChoice,
	reqType,
} from "./make";

const etreAvoir: StudioLesson = {
	id: "f6-2-etre-avoir",
	topic: "Die Verben être und avoir",
	picture: boats,
	explore: {
		kind: "choose",
		options: [
			{ text: "nous sommes · vous êtes", say: "Das blaue Boot gehört zu *être* (sein): *nous sommes, vous êtes*." },
			{ text: "nous avons · vous avez", say: "Das rote Boot gehört zu *avoir* (haben): *nous avons, vous avez*." },
			{ text: "ils sont · on est", say: "Nach *on* steht immer die 3. Person Singular (*on est*), im Plural *ils sont*." },
			{ text: "ils ont · j’ai dix ans", say: "*avoir* brauchst du auch für das Alter: *j’ai dix ans, ils ont deux jeux*." },
		],
	},
	finalLook: "1",
	hook: "Zwei Boote in Bayonne: *être* (sein) und *avoir* (haben). Tipp an, wer wohin gehört!",
	found: "*être* und *avoir* sind unregelmäßig – *on* nimmt immer die *il/elle*-Form.",
	pieces: [
		{
			kind: "text",
			title: "être (sein)",
			text: "*je suis, tu es, il/elle/on est, nous sommes, vous êtes, ils/elles sont*. Nach *on* steht dieselbe Form wie nach *il/elle*.",
			look: "1",
			chips: [
				[c("subject", "je suis · tu es · on est")],
				[c("subject", "nous sommes · vous êtes · ils sont")],
			],
		},
		{
			kind: "text",
			title: "avoir (haben)",
			text: "*j’ai, tu as, il/elle/on a, nous avons, vous avez, ils/elles ont*. Vergiss nicht: das Alter steht mit *avoir*!",
			look: "2",
			chips: [
				[c("verb", "j’ai · tu as · on a")],
				[c("verb", "nous avons · vous avez · ils ont")],
			],
		},
		{
			kind: "text",
			title: "Verwechslungsgefahr: sont vs. ont",
			text: "*ils sont* (sie sind) beginnt mit s, *ils ont* (sie haben) ohne s. Das *s* aus *ils* bindet beim Sprechen hörbar!",
			look: "4",
			chips: [
				[c("subject", "ils sont amis", "sie sind")],
				[c("verb", "ils ont un chat", "sie haben")],
			],
		},
	],
	rounds: [
		place(
			"boxes",
			"Welches Boot passt?",
			"Sortiere die sechs Pluralformen zu *être* oder *avoir*.",
			[
				["etre", "*être* (sein)", "subject"],
				["avoir", "*avoir* (haben)", "verb"],
			],
			[
				["sommes", "etre", "*nous sommes* gehört zu *être*."],
				["êtes", "etre", "*vous êtes* gehört zu *être*."],
				["sont", "etre", "*ils/elles sont* gehört zu *être*."],
				["avons", "avoir", "*nous avons* gehört zu *avoir*."],
				["avez", "avoir", "*vous avez* gehört zu *avoir*."],
				["ont", "avoir", "*ils/elles ont* gehört zu *avoir*."],
			],
			"Beide Boote sind voll besetzt – *être* und *avoir* klar getrennt!",
		),
		mixer(
			"Sein oder haben?",
			"Wähle die passende Verbform für jeden Satz.",
			null,
			[
				["On", [
					["est en classe.", "Nach *on* steht die 3. Person Singular: *on est*.", true],
					["sommes en classe.", "*sommes* gehört nur zu *nous*, nicht zu *on*."],
					["sont en classe.", "*sont* ist Plural; *on* nimmt Singular."],
				]],
				["Vous", [
					["êtes à Bayonne.", "*vous êtes* (ihr seid): richtig!", true],
					["avez à Bayonne.", "Für einen Ort brauchst du *être*, nicht *avoir*."],
					["sommes à Bayonne.", "*sommes* gehört zu *nous*."],
				]],
				["Ils", [
					["ont douze ans.", "Das Alter steht mit *avoir*: *ils ont*.", true],
					["sont douze ans.", "Im Französischen „hat“ man sein Alter (*avoir*)."],
					["avons douze ans.", "*avons* gehört zu *nous*."],
				]],
			],
			"Kein *être* und *avoir* mehr verwechselt!",
		),
		place(
			"rows",
			"Subjekt und Verb verbinden",
			"Ordne jede Verbform dem richtigen Pronomen zu.",
			[
				["nous_e", "*nous* + *être*", "subject"],
				["vous_a", "*vous* + *avoir*", "verb"],
				["on_a", "*on* + *avoir*", "helper"],
				["elles_e", "*elles* + *être*", "subject"],
			],
			[
				["sommes", "nous_e", "*nous sommes*."],
				["avez", "vous_a", "*vous avez*."],
				["a", "on_a", "*on* nimmt die 3. Person Singular: *on a*."],
				["sont", "elles_e", "*elles sont*."],
			],
			"Alle vier Verbindungen stimmen!",
		),
	],
	tips: [
		"*un chat* besitzt man – du brauchst die *nous*-Form von *avoir*.",
		"Für *vous* bei *être* brauchst du den Akzent auf dem ersten *e*.",
		"Für *ils* bei *avoir* gibt es eine kurze Form mit drei Buchstaben.",
	],
	slips: [
		"*sommes* bedeutet „wir sind“, nicht „wir haben“.",
		"*ont* gehört zu *ils/elles*, nicht zu *nous*.",
	],
	extra: reqChoice(
		"p3",
		"Welche Verbform steht nach dem Pronomen *on*?",
		"~die Form der 3. Person Singular (wie bei il und elle)",
		[
			["~die Form der 1. Person Plural (wie bei nous)", "Obwohl *on* oft „wir“ bedeutet, nimmt es grammatisch die *il/elle*-Form."],
			["~die Form der 3. Person Plural (wie bei ils und elles)", "*on* steht immer mit der Singular-Form."],
		],
		"Nach *on* steht immer die 3. Person Singular: *on est*, *on a*, *on parle*.",
		"Denk an *On est amis.* und *On a un chat.*",
	),
	bonus: [
		bonusTap(
			"b1",
			"Welche zwei Sätze enthalten einen Fehler? Tippe beide an.",
			["Nous êtes amis.", "Elle a un livre.", "Ils sont dix ans.", "Vous avez deux jeux."],
			[0, 2],
			"*Nous êtes* mischt *nous* mit *vous* (richtig: *Nous sommes*), und das Alter steht mit *avoir* (*Ils ont dix ans.*).",
			"Prüfe einmal die Endung nach *nous* und einmal das Verb beim Alter.",
		),
		bonusChoice(
			"b2",
			"Was bedeutet *Nous sommes à Bayonne* auf Deutsch?",
			"~Wir sind in Bayonne.",
			[
				["~Wir haben in Bayonne ein Haus.", "*sommes* kommt von *être* (sein), nicht von *avoir*."],
				["~Ihr seid in Bayonne.", "*nous* heißt „wir“, nicht „ihr“."],
			],
			"*Nous sommes* ist die *nous*-Form von *être*: „Wir sind in Bayonne.“",
		),
	],
	again: "Material und Erklärung noch einmal lesen",
	jobs: [
		"Schreibe vier Sätze über dich und deine Gruppe mit *être* und *avoir*.",
		"Erkläre auf Deutsch den Unterschied zwischen *ils sont* und *ils ont* mit zwei Beispielen.",
	],
	starts: ["Je suis …", "Nous avons …", "On est …"],
	card: "Nous sommes amis, nous avons deux jeux !",
};

const er: StudioLesson = {
	id: "f6-2-er",
	topic: "Regelmäßige -er-Verben",
	picture: erBoard,
	explore: {
		kind: "choose",
		options: [
			{ text: "je parle", say: "Stamm *parl-* + *-e*. Die Endung ist stumm." },
			{ text: "tu parles", say: "Stamm *parl-* + *-es*. Auch *-es* hörst du nicht!" },
			{ text: "nous parlons", say: "Stamm *parl-* + *-ons*. Diese Endung ist hörbar!" },
			{ text: "vous parlez", say: "Stamm *parl-* + *-ez*. Auch *-ez* hörst du deutlich!" },
			{ text: "ils parlent", say: "Stamm *parl-* + *-ent*. Vorsicht: *-ent* bleibt ganz stumm!" },
		],
	},
	finalLook: "3",
	hook: "Tipp die Endungen an der Verbtafel an und achte darauf, welche man hört!",
	found: "Sechs Endungen: *-e, -es, -e, -ons, -ez, -ent* – nur *-ons* und *-ez* klingen.",
	pieces: [
		{
			kind: "text",
			title: "Stamm plus sechs Endungen",
			text: "Nimm *-er* weg (*parl-*) und hänge an: *-e, -es, -e, -ons, -ez, -ent*. Genau so gehen *aimer* und *habiter*.",
			look: "1",
			chips: [
				[c("subject", "je parl**e**"), c("subject", "tu parl**es**"), c("subject", "il/elle parl**e**")],
				[c("verb", "nous parl**ons**"), c("verb", "vous parl**ez**"), c("object", "ils/elles parl**ent**")],
			],
		},
		{
			kind: "text",
			title: "Vier Endungen bleiben stumm",
			text: "*parle, parles, parle* und *parlent* klingen genau gleich! Erst das Subjekt zeigt dir beim Schreiben die Endung.",
			look: "5",
			chips: [
				[c("helper", "stumm: -e, -es, -ent")],
				[c("verb", "hörbar: -ons, -ez")],
			],
		},
		{
			kind: "text",
			title: "Achtung Ausnahme: aller",
			text: "Obwohl *aller* auf *-er* endet, ist es unregelmäßig (*je vais, nous allons, ils vont*) und folgt diesem Muster nicht.",
			look: "3",
			chips: [[c("verb", "aller ≠ -er-Muster!")]],
		},
	],
	rounds: [
		place(
			"rows",
			"Endung anbauen",
			"Lege jede Endung von *aimer* zum richtigen Pronomen.",
			[
				["tu", "*tu aim…*", "subject"],
				["elle", "*elle aim…*", "subject"],
				["nous", "*nous aim…*", "verb"],
				["vous", "*vous aim…*", "verb"],
				["ils", "*ils aim…*", "object"],
			],
			[
				["-es", "tu", "Nach *tu* steht *-es*."],
				["-e", "elle", "Nach *il/elle/on* steht *-e*."],
				["-ons", "nous", "Nach *nous* steht *-ons*."],
				["-ez", "vous", "Nach *vous* steht *-ez*."],
				["-ent", "ils", "Nach *ils/elles* steht *-ent*."],
			],
			"Alle fünf Endungen sitzen!",
		),
		place(
			"boxes",
			"Hörbar oder stumm?",
			"Hörst du die Verbendung beim Sprechen oder bleibt sie stumm?",
			[
				["loud", "Endung hörbar", "verb"],
				["mute", "Endung stumm", "helper"],
			],
			[
				["nous parlons", "loud", "*-ons* klingt deutlich nasal."],
				["vous parlez", "loud", "*-ez* klingt deutlich wie /e/."],
				["je parle", "mute", "*-e* am Ende ist stumm."],
				["tu parles", "mute", "*-es* am Ende bleibt stumm."],
				["elle aime", "mute", "*-e* bleibt stumm."],
				["ils parlent", "mute", "*-ent* beim Verb ist immer stumm!"],
			],
			"Du hörst sofort den Unterschied zwischen *-ons/-ez* und den stummen Endungen!",
		),
		mixer(
			"Subjekt prüft Endung",
			"Wähle die richtige Form von *habiter* und *jouer*.",
			null,
			[
				["Léa et Sam", [
					["habitent en France.", "Zwei Personen (*ils*) → *-ent*.", true],
					["habite en France.", "Es sind zwei Personen, also Plural."],
					["habitez en France.", "*-ez* gehört nur zu *vous*."],
				]],
				["Nous", [
					["jouons au parc.", "*nous* → *-ons*.", true],
					["jouent au parc.", "*-ent* gehört zu *ils/elles*."],
					["jouez au parc.", "*-ez* gehört zu *vous*."],
				]],
				["Tu", [
					["parles français.", "*tu* → *-es*.", true],
					["parle français.", "Bei *tu* fehlt das *-s*."],
					["parlons français.", "*-ons* gehört zu *nous*."],
				]],
			],
			"Alle drei Sätze perfekt gebeugt!",
		),
	],
	tips: [
		"Nach *vous* endet jedes regelmäßige *-er*-Verb auf *-ez*.",
		"Stamm *aim-* plus die *nous*-Endung.",
		"Stamm *parl-* plus die Pluralendung für *elles*.",
	],
	slips: [
		"*-ons* ist die Endung für *nous*, nicht für *vous*.",
		"*-ent* ist die Endung für *ils/elles*, nicht für *vous*.",
	],
	extra: reqChoice(
		"p3",
		"Warum gehört *aller* nicht zum regelmäßigen *-er*-Muster?",
		"~Aller bildet trotz der -er-Endung eigene, unregelmäßige Formen.",
		[
			["~Aller hat im Französischen gar keine Formen für nous und vous.", "*aller* hat alle Formen (*nous allons, vous allez*), nur eben unregelmäßig."],
			["~Aller gehört zur Gruppe der Verben auf -re.", "*aller* endet auf *-er*, ist aber unregelmäßig."],
		],
		"*Aller* ist trotz *-er*-Endung unregelmäßig (*je vais, tu vas, il va, ils vont*).",
		"Vergleiche *je parle* mit *je vais*.",
	),
	bonus: [
		bonusTap(
			"b1",
			"Bei welchen drei Formen bleibt die Verbendung beim Sprechen stumm? Tippe alle drei an.",
			["je parle", "nous parlons", "tu aimes", "vous aimez", "ils habitent"],
			[0, 2, 4],
			"Bei *-e* (*je parle*), *-es* (*tu aimes*) und *-ent* (*ils habitent*) bleibt die Endung stumm; *-ons* und *-ez* hört man.",
			"Überlege, welche zwei Endungen bei *-er*-Verben hörbar sind.",
		),
		bonusChoice(
			"b2",
			"Du sprichst über zwei Mädchen (Lina und Zoé), die Gitarre spielen (*jouer*). Was stimmt?",
			"Elles jouent de la guitare.",
			[
				["Elles joue de la guitare.", "Nach dem Plural *elles* braucht das Verb die Endung *-ent*."],
				["Ils jouent de la guitare.", "Lina und Zoé sind zwei Mädchen → *elles*, nicht *ils*."],
			],
			"Zwei Mädchen = *elles*, regelmäßiges *-er*-Verb im Plural = *-ent*: *Elles jouent de la guitare.*",
		),
	],
	again: "Material und Erklärung noch einmal lesen",
	jobs: [
		"Schreibe vier Sätze mit *parler, aimer* oder *habiter* für verschiedene Personen.",
		"Erkläre auf Deutsch, warum man beim Schreiben von *il parle* und *ils parlent* genau auf das Subjekt achten muss.",
	],
	starts: ["Je parle …", "Nous aimons …", "Elles habitent …"],
	card: "Je parle, nous parlons, ils parlent !",
};

const erEcriture: StudioLesson = {
	id: "f6-2-er-ecriture",
	topic: "Besondere -er-Verben",
	picture: erSpelling,
	explore: {
		kind: "choose",
		options: [
			{ text: "manger", say: "*nous mangeons* bekommt ein stummes *e*, damit das *g* weich bleibt." },
			{ text: "commencer", say: "*nous commençons* trägt eine *ç* (cédille), damit das *c* weich /s/ bleibt." },
			{ text: "acheter", say: "*j’achète* mit *è* vor stummer Endung – aber *nous achetons* ohne Akzent!" },
			{ text: "préférer", say: "*je préfère* mit *è* – aber *vous préférez* behält *é*!" },
		],
	},
	finalLook: "1",
	hook: "Vier *-er*-Verben passen ihre Schrift dem Laut an. Tipp jedes Verb an!",
	found: "*mangeons* (e), *commençons* (ç) und der *è*-Wechsel bewahren genau den Klang.",
	pieces: [
		{
			kind: "text",
			title: "Weiches g und c vor o",
			text: "Vor *o* würden *g* und *c* hart klingen. Deshalb schreibt man *nous mangeons* (mit *e*) und *nous commençons* (mit *ç*).",
			look: "1",
			chips: [
				[c("verb", "nous mang**e**ons", "weiches g")],
				[c("subject", "nous commen**ç**ons", "weiches s")],
			],
		},
		{
			kind: "text",
			title: "acheter: è vor stummer Endung",
			text: "*j’achète, tu achètes, il achète, ils achètent* bekommen ein *è*. Vor hörbarem *-ons/-ez* bleibt es ohne Akzent: *nous achetons*.",
			look: "3",
			chips: [
				[c("object", "j’ach**è**te · ils ach**è**tent")],
				[c("helper", "nous ach**e**tons · vous ach**e**tez")],
			],
		},
		{
			kind: "text",
			title: "préférer: Wechsel zwischen è und é",
			text: "*je préfère, tu préfères, il préfère, ils préfèrent* tragen *è*. Bei *nous préférons* und *vous préférez* bleibt *é*.",
			look: "4",
			chips: [
				[c("object", "je préf**è**re · ils préf**è**rent")],
				[c("helper", "nous préf**é**rons · vous préf**é**rez")],
			],
		},
	],
	rounds: [
		place(
			"boxes",
			"Mit è oder wie im Infinitiv?",
			"Sortiere die Formen von *acheter* und *préférer*.",
			[
				["grave", "mit è", "verb"],
				["inf", "wie im Infinitiv", "helper"],
			],
			[
				["j’achète", "grave", "Vor stummem *-e* steht *è*."],
				["ils achètent", "grave", "Vor stummem *-ent* steht *è*."],
				["tu préfères", "grave", "Vor stummem *-es* steht *è*."],
				["nous achetons", "inf", "Vor hörbarem *-ons* bleibt *e* ohne Akzent."],
				["vous achetez", "inf", "Vor hörbarem *-ez* bleibt *e* ohne Akzent."],
				["vous préférez", "inf", "Vor hörbarem *-ez* bleibt *é*."],
			],
			"Du siehst genau, wo der Akzent wechselt und wo nicht!",
		),
		mixer(
			"Laut bewahren bei nous",
			"Wähle die richtige Form.",
			null,
			[
				["Nous", [
					["mangeons une pomme.", "Das *e* erhält das weiche *g* vor *o*.", true],
					["mangons une pomme.", "Ohne *e* klänge *go* hart wie in „Golf“."],
					["mangez une pomme.", "*-ez* passt zu *vous*, nicht zu *nous*."],
				]],
				["Nous", [
					["commençons le jeu.", "Die *ç* erhält den weichen /s/-Laut vor *o*.", true],
					["commencons le jeu.", "Ohne *ç* klänge *co* wie /k/."],
					["commencions le jeu.", "Im Präsens heißt die *nous*-Endung *-ons*."],
				]],
				["Vous", [
					["préférez le tennis.", "Vor hörbarem *-ez* bleibt *é*.", true],
					["préfèrez le tennis.", "Vor *-ez* wechselt *é* nicht zu *è*."],
					["préférons le tennis.", "*-ons* gehört zu *nous*."],
				]],
			],
			"*mangeons*, *commençons*, *préférez* – fehlerfrei geschrieben!",
		),
		mark(
			"letters",
			"Das Schutzzeichen finden",
			"Tippe die beiden Buchstaben an, die den weichen Laut vor *o* schützen.",
			[
				["m", "Normaler Anfangsbuchstabe."],
				["a", "Vokal im Stamm."],
				["n", "Gehört zum Nasallaut."],
				["g", "Dieser Laut soll weich bleiben."],
				["e", "Genau! Das *e* schützt das weiche *g* vor *o*.", true],
				["o", "Gehört zur Endung *-ons*."],
				["n", "Gehört zur Endung *-ons*."],
				["s ", "Endbuchstabe von *-ons*."],
				["c", "Anfangsbuchstabe."],
				["o", "Stammvokal."],
				["m", "Stammkonsonant."],
				["m", "Stammkonsonant."],
				["e", "Stammvokal."],
				["n", "Gehört zum Nasallaut."],
				["ç", "Genau! Die *ç* schützt den weichen /s/-Laut vor *o*.", true],
				["o", "Gehört zur Endung *-ons*."],
				["n", "Gehört zur Endung *-ons*."],
				["s ", "Endbuchstabe von *-ons*."],
			],
			"Das *e* in *mangeons* und die *ç* in *commençons* – genial einfach!",
		),
	],
	tips: [
		"Nach *g* kommt vor *o* ein kleines *e*, damit der Laut weich bleibt.",
		"Bei *commencer* braucht das *c* vor *o* ein Häkchen darunter (*ç*).",
		"Vor der stummen Endung *-e* trägt das erste *e* von *acheter* einen Accent grave (*è*).",
	],
	slips: [
		"Ohne *e* klänge *mangons* mit hartem g wie „Gans“.",
		"*mangent* gehört zu *ils/elles*, nicht zu *nous*.",
	],
	extra: reqChoice(
		"p3",
		"Wie lautet *préférer* mit *vous*?",
		"vous préférez",
		[
			["vous préfèrez", "Bei *nous* und *vous* bleibt der Akzent wie im Infinitiv: *é*."],
			["vous préférons", "*-ons* gehört zu *nous*, bei *vous* steht *-ez*."],
		],
		"Vor hörbarer Endung (*-ons, -ez*) bleibt der Infinitiv-Akzent: *vous préférez*.",
		"Vergleiche *tu préfères* (stummes *-es*) mit *vous* (hörbares *-ez*).",
	),
	bonus: [
		bonusChoice(
			"b1",
			"Wende die *-cer*-Regel auf *lancer* (werfen) an. Wie lautet die *nous*-Form?",
			"nous lançons",
			[
				["nous lancons", "Ohne *ç* klänge *co* wie /k/ statt weich /s/."],
				["nous lanceons", "Bei *-cer*-Verben nutzt man *ç*, kein zusätzliches *e*."],
			],
			"Wie *commencer → nous commençons* erhält auch *lancer* vor *o* die *ç*: *nous lançons*.",
		),
		bonusTap(
			"b2",
			"Bei welchen zwei Formen steht ein *è* (Accent grave)? Tippe beide an.",
			["tu achètes", "nous achetons", "elle préfère", "vous préférez"],
			[0, 2],
			"In *tu achètes* und *elle préfère* folgt eine stumme Endung → *è*. Vor *-ons* und *-ez* bleibt die Infinitiv-Schreibung.",
			"Prüfe, welche Formen auf eine stumme Endung ausgehen.",
		),
	],
	again: "Material und Erklärung noch einmal lesen",
	jobs: [
		"Schreibe drei Sätze mit *nous mangeons*, *nous commençons* und *j’achète* oder *je préfère*.",
		"Erkläre auf Deutsch den Unterschied zwischen *j’achète* und *nous achetons*.",
	],
	starts: ["Nous mangeons …", "Nous commençons …", "Je préfère …"],
	card: "Nous mangeons, nous commençons !",
};

const re: StudioLesson = {
	id: "f6-2-re",
	topic: "Regelmäßige -re-Verben",
	picture: rePlatform,
	explore: {
		kind: "choose",
		options: [
			{ text: "je / tu attends", say: "Im Singular steht *-s*: *j’attends, tu attends* (s bleibt stumm)." },
			{ text: "il / elle attend", say: "In der 3. Person Singular steht **keine Endung** hinter dem *d*: *il attend*!" },
			{ text: "nous attendons · vous attendez", say: "Im Plural wie bei *-er*: *-ons* und *-ez*." },
			{ text: "ils / elles attendent", say: "Im Plural steht *-ent* – das *d* hört man jetzt, *-ent* bleibt stumm!" },
		],
	},
	finalLook: "2",
	hook: "Léa und Sam warten am Bahnsteig auf den Zug (*attendre*). Tipp die Formen an!",
	found: "Endungen regelmäßiger *-re*-Verben: *-s, -s, keine Endung, -ons, -ez, -ent*.",
	pieces: [
		{
			kind: "text",
			title: "Singular: -s, -s, nichts",
			text: "Nimm *-re* weg (*attend-, vend-*) und hänge *-s, -s* an. Bei *il/elle/on* bleibt der Stamm pur ohne Endung!",
			look: "1",
			chips: [
				[c("subject", "j’attend**s**"), c("subject", "tu attend**s**"), c("verb", "il/elle attend", "keine Endung!")],
			],
		},
		{
			kind: "text",
			title: "Plural: -ons, -ez, -ent",
			text: "Im Plural stehen dieselben Endungen wie bei *-er*: *nous attendons, vous attendez, ils attendent*.",
			look: "3",
			chips: [
				[c("verb", "nous attend**ons**"), c("verb", "vous attend**ez**"), c("object", "ils attend**ent**")],
			],
		},
		{
			kind: "text",
			title: "vendre und entendre gehen gleich",
			text: "Dasselbe Muster gilt für *vendre* (verkaufen) und *entendre* (hören): *elle vend*, *nous vendons*, *j’entends*.",
			look: "4",
			chips: [
				[c("object", "elle vend", "sie verkauft"), c("object", "nous vendons", "wir verkaufen")],
			],
		},
	],
	rounds: [
		place(
			"rows",
			"vendre richtig beugen",
			"Ordne jede Form von *vendre* dem richtigen Subjekt zu.",
			[
				["je", "*je …*", "subject"],
				["elle", "*elle …*", "verb"],
				["nous", "*nous …*", "helper"],
				["vous", "*vous …*", "helper"],
				["ils", "*ils …*", "object"],
			],
			[
				["vends", "je", "1. Person Singular: Stamm + *-s*."],
				["vend", "elle", "3. Person Singular: keine Endung!"],
				["vendons", "nous", "1. Person Plural: *-ons*."],
				["vendez", "vous", "2. Person Plural: *-ez*."],
				["vendent", "ils", "3. Person Plural: *-ent*."],
			],
			"*vends, vend, vendons, vendez, vendent* – perfekt!",
		),
		mixer(
			"Am Bahnhof Bayonne",
			"Wähle die richtige Form von *attendre* oder *entendre*.",
			null,
			[
				["Léa", [
					["attend le train.", "3. Person Singular ohne Endung hinter *d*.", true],
					["attends le train.", "*-s* steht nur bei *je* und *tu*."],
					["attendent le train.", "Léa ist eine Person (Singular)."],
				]],
				["Nous", [
					["attendons Sam.", "*nous* → *-ons*.", true],
					["attendez Sam.", "*-ez* gehört zu *vous*."],
					["attends Sam.", "*-s* gehört zu *je/tu*."],
				]],
				["Tu", [
					["entends le train ?", "*tu* → *-s*.", true],
					["entend le train ?", "Bei *tu* fehlt das *-s*."],
					["entendez le train ?", "*-ez* gehört zu *vous*."],
				]],
			],
			"Du wartest und hörst auf Französisch ganz fehlerfrei!",
		),
		mark(
			"text",
			"Welche Formen haben KEINE Endung hinter dem d?",
			"Tippe die beiden Formen der 3. Person Singular an.",
			[
				["elle attend", "3. Person Singular: Stamm ohne Endung.", true],
				["tu attends", "Hier steht ein *-s*."],
				["on vend", "Nach *on* steht die 3. Person Singular ohne Endung.", true],
				["nous vendons", "Plural mit *-ons*."],
				["ils attendent", "Plural mit *-ent*."],
			],
			"Bei *il/elle/on* endet *attendre/vendre* direkt auf *d*!",
		),
	],
	tips: [
		"In der 3. Person Singular steht nach *d* keine Endung.",
		"Stamm *attend-* plus die *nous*-Endung *-ons*.",
		"Stamm *vend-* allein – bei *elle* gibt es keine Endung.",
	],
	slips: [
		"*attends* mit *-s* gehört zu *je* oder *tu*, nicht zu *il*.",
		"*attendons* gehört zu *nous*, nicht zu *il*.",
	],
	extra: reqType(
		"p3",
		"Übersetze ins Französische: wir verkaufen (*vendre*).",
		["nous vendons"],
		"Stamm *vend-* + *nous*-Endung *-ons* ergibt *nous vendons*.",
		"Streiche *-re* bei *vendre* und hänge *-ons* an.",
	),
	bonus: [
		bonusChoice(
			"b1",
			"Welcher Satz heißt „Wir warten auf Noé“? (Achte auf Verbform und Objekt!)",
			"Nous attendons Noé.",
			[
				["Nous attendons à Noé.", "*attendre* schließt ohne *à* direkt an das Objekt an."],
				["Nous attendez Noé.", "Nach *nous* steht *-ons*, nicht *-ez*."],
			],
			"*Attendre* steht ohne Präposition (*attendre quelqu’un*), und *nous* verlangt *-ons*: *Nous attendons Noé.*",
		),
		bonusTap(
			"b2",
			"Nach welchen zwei Pronomen endet *attendre* auf *-s*? Tippe beide an.",
			["je", "il", "tu", "nous", "elles"],
			[0, 2],
			"Nur *je* (*j’attends*) und *tu* (*tu attends*) bekommen die Endung *-s*.",
			"Erinnere dich an die drei Singular-Endungen der *-re*-Verben.",
		),
	],
	again: "Material und Erklärung noch einmal lesen",
	jobs: [
		"Schreibe drei Sätze mit *attendre* und *vendre* über eine Bahnhofsszene.",
		"Vergleiche auf Deutsch die Singular-Endungen von *parler* (-er) und *attendre* (-re).",
	],
	starts: ["J’attends …", "Elle vend …", "Nous attendons …"],
	card: "Elle attend le train, nous vendons un jeu.",
};

const allerFaire: StudioLesson = {
	id: "f6-2-aller-faire",
	topic: "Die Verben aller und faire",
	picture: parkActions,
	explore: {
		kind: "choose",
		options: [
			{ text: "je vais · on va", say: "*aller* (gehen/fahren) ist unregelmäßig: *je vais, tu vas, il/elle/on va*." },
			{ text: "nous allons · ils vont", say: "Im Plural: *nous allons, vous allez, ils/elles vont*." },
			{ text: "je fais · nous faisons", say: "*faire* (machen/tun): *je fais, tu fais, il fait, nous faisons*." },
			{ text: "vous faites · ils font", say: "Merke dir besonders *vous faites* (nicht faisez!) und *ils font*." },
		],
	},
	finalLook: "1",
	hook: "Im Park von Bayonne: Tipp *aller* und *faire* an und schau dir die unregelmäßigen Formen an!",
	found: "*aller* (*vais, allons, vont*) und *faire* (*faisons, faites, font*) lernst du als ganze Reihe.",
	pieces: [
		{
			kind: "text",
			title: "aller (gehen, fahren)",
			text: "*je vais, tu vas, il/elle/on va, nous allons, vous allez, ils/elles vont*. Nach *on* steht *va*.",
			look: "1",
			chips: [
				[c("subject", "je vais · tu vas · on va")],
				[c("subject", "nous allons · vous allez · ils vont")],
			],
		},
		{
			kind: "text",
			title: "faire (machen, tun)",
			text: "*je fais, tu fais, il/elle/on fait, nous faisons, vous faites, ils/elles font*.",
			look: "3",
			chips: [
				[c("verb", "je fais · il fait · nous faisons")],
				[c("verb", "vous faites ! · ils font")],
			],
		},
		{
			kind: "text",
			title: "Feste Wendungen im Alltag",
			text: "*aller au parc / à l’école* (wohin gehen) und *faire du sport / du vélo* (Sport machen / Rad fahren).",
			look: "4",
			chips: [
				[c("place", "On va au parc.")],
				[c("object", "Vous faites du sport.")],
			],
		},
	],
	rounds: [
		place(
			"boxes",
			"aller oder faire?",
			"Sortiere die sechs Formen zum richtigen Verb.",
			[
				["aller", "*aller*", "subject"],
				["faire", "*faire*", "verb"],
			],
			[
				["vais", "aller", "*je vais* kommt von *aller*."],
				["allons", "aller", "*nous allons* kommt von *aller*."],
				["vont", "aller", "*ils vont* kommt von *aller*."],
				["fait", "faire", "*il/elle fait* kommt von *faire*."],
				["faites", "faire", "*vous faites* kommt von *faire*."],
				["font", "faire", "*ils font* kommt von *faire*."],
			],
			"Beide unregelmäßigen Verben sauber sortiert!",
		),
		mixer(
			"Im Park verabredet",
			"Wähle die richtige Form von *aller* oder *faire*.",
			null,
			[
				["On", [
					["va au parc.", "Nach *on* steht die 3. Person Singular: *on va*.", true],
					["allons au parc.", "*allons* gehört nur zu *nous*, nicht zu *on*."],
					["vont au parc.", "*vont* ist Plural (*ils/elles*)."],
				]],
				["Vous", [
					["faites du vélo.", "Achtung: *vous faites* (nicht faisez!).", true],
					["faisez du vélo.", "*faisez* gibt es im Französischen nicht!"],
					["font du vélo.", "*font* gehört zu *ils/elles*."],
				]],
				["Ils", [
					["vont à l’école.", "*ils vont* kommt von *aller*.", true],
					["font à l’école.", "Mit einem Ziel (*à l’école*) steht *aller*, nicht *faire*."],
					["allons à l’école.", "*allons* gehört zu *nous*."],
				]],
			],
			"Keine Falle erwischt – *on va* und *vous faites* sitzen!",
		),
		place(
			"rows",
			"Form und Person verbinden",
			"Ordne jede Form der passenden Person zu.",
			[
				["je", "*je* + *aller*", "subject"],
				["nous", "*nous* + *faire*", "verb"],
				["vous", "*vous* + *faire*", "verb"],
				["ils", "*ils* + *aller*", "subject"],
			],
			[
				["vais", "je", "Bei *je* lautet *aller* unregelmäßig *je vais*."],
				["faisons", "nous", "Bei *nous* lautet *faire* *nous faisons*."],
				["faites", "vous", "Bei *vous* heißt es *vous faites* (ohne *-ez*)."],
				["vont", "ils", "Bei *ils/elles* heißt *aller* *ils vont*."],
			],
			"Alle vier Schlüsselformen auf Anhieb getroffen!",
		),
	],
	tips: [
		"*faire* hat bei *vous* eine besondere Form ohne *-ez*.",
		"Die *ils*-Form von *aller* beginnt mit *v*.",
		"Bei *nous* lautet die Form von *faire* *fais-* plus *-ons*.",
	],
	slips: [
		"*faisez* gibt es nicht – *faire* bildet *vous faites*.",
		"*font* gehört zu *ils/elles*, nicht zu *vous*.",
	],
	extra: reqChoice(
		"p3",
		"Wie lautet *faire* mit *ils/elles*?",
		"ils font",
		[
			["ils faites", "*faites* gehört zu *vous*, nicht zu *ils/elles*."],
			["ils faient", "*faire* bildet im Plural die kurze Form *font*."],
		],
		"Die 3. Person Plural von *faire* ist unregelmäßig: *ils/elles font*.",
		"Vergleiche mit *ils sont* und *ils ont* – auch *faire* endet auf *-ont*!",
	),
	bonus: [
		bonusTap(
			"b1",
			"Welche Sätze enthalten eine Form von *faire*? Tippe alle an.",
			["Nous faisons du sport.", "Ils vont au parc.", "Vous faites du vélo.", "On va à l’école."],
			[0, 2],
			"*faisons* und *faites* sind Formen von *faire*; *vont* und *va* gehören zu *aller*.",
			"Unterscheide die Stämme *fai-/fo-* (*faire*) und *v-/all-* (*aller*).",
		),
		bonusChoice(
			"b2",
			"Wie sagst du „Wir (on) machen zusammen Sport und gehen dann in den Park“?",
			"On fait du sport et on va au parc.",
			[
				["On faisons du sport et on allons au parc.", "Nach *on* steht immer die 3. Person Singular, nie *-ons*."],
				["On font du sport et on vont au parc.", "*font* und *vont* gehören zu *ils/elles*, nicht zu *on*."],
			],
			"Nach *on* stehen beide Verben in der 3. Person Singular: *On fait du sport et on va au parc.*",
		),
	],
	again: "Material und Erklärung noch einmal lesen",
	jobs: [
		"Schreibe vier Sätze darüber, wohin du gehst (*aller*) und was du machst (*faire*).",
		"Erkläre auf Deutsch, warum *vous faites* eine besondere Lernform ist.",
	],
	starts: ["Je vais …", "Nous faisons …", "On va …"],
	card: "On va au parc et vous faites du sport !",
};

export const VERBES: StudioLesson[] = [
	etreAvoir,
	er,
	erEcriture,
	re,
	allerFaire,
];
