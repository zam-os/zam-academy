// Stop 4, La Rochelle: questions, quel & inversion, negation (ne … pas),
// extended negation (plus/jamais/rien), COD/COI objects, direct object pronouns
// (le/la/l’/les), and vouloir/pouvoir/je voudrais.
import {
	directPronouns,
	negationClamp,
	negationSuite,
	objectsScene,
	quelBoard,
	questionsScene,
	wishesScene,
} from "../scenes/larochelle";
import type { StudioLesson } from "../types";
import {
	bonusChoice,
	bonusTap,
	c,
	mixer,
	place,
	reqChoice,
	reqType,
	shunt,
	talk,
} from "./make";

const questions: StudioLesson = {
	id: "f6-2-questions",
	topic: "Fragen stellen",
	picture: questionsScene,
	explore: {
		kind: "choose",
		options: [
			{ text: "Intonation", say: "*Tu habites à Nice ?* – Satzstellung bleibt gleich, Stimme geht hoch!" },
			{ text: "Est-ce que", say: "*Est-ce que tu habites à Nice ?* – *Est-ce que* vor Subjekt und Verb." },
			{ text: "Où est-ce que", say: "*Où* (wo) steht ganz vorn vor *est-ce que*." },
			{ text: "Est-ce qu’il", say: "Vor Vokal wie *il* oder *elle* wird *que* zu *qu’* verkürzt." },
		],
	},
	finalLook: "3",
	hook: "Am Hafen von La Rochelle stellt Léa vier Fragen. Tipp jede Frageform an!",
	found: "Intonationsfrage oder *est-ce que* – und *que* wird vor Vokal zu *qu’*.",
	pieces: [
		{
			kind: "text",
			title: "Intonationsfrage",
			text: "Die Wortstellung bleibt wie im Aussagesatz. Beim Sprechen steigt die Stimme; ein Fragewort kann am Ende stehen: *Tu habites où ?*",
			look: "1",
			chips: [
				[c("subject", "Tu"), c("verb", "habites"), c("place", "à Nice ?")],
				[c("subject", "Tu"), c("verb", "habites"), c("helper", "où ?")],
			],
		},
		{
			kind: "text",
			title: "Fragen mit est-ce que",
			text: "*Est-ce que* steht vor Subjekt und Verb. Mit Fragewort steht dieses ganz vorn: *Où est-ce que tu habites ?*",
			look: "3",
			chips: [
				[c("helper", "Où", "Wo"), c("helper", "est-ce que"), c("subject", "tu"), c("verb", "habites ?")],
			],
		},
		{
			kind: "text",
			title: "Verkürzung vor Vokal: est-ce qu’",
			text: "Beginnt das nächste Wort mit Vokal (*il, elle, on*), wird *que* zu *qu’*: *Est-ce qu’il aime le tennis ?*",
			look: "4",
			chips: [[c("helper", "Est-ce qu’"), c("subject", "il"), c("verb", "aime"), c("object", "le tennis ?")]],
		},
	],
	rounds: [
		place(
			"train",
			"Fragezug mit est-ce que",
			"Baue die Frage *Où est-ce que tu habites ?* in der richtigen Reihenfolge.",
			[
				["w", "Fragewort", "time"],
				["e", "Frageformel", "helper"],
				["s", "Subjekt", "subject"],
				["v", "Verb", "verb"],
			],
			[
				["Où", "w", "Das Fragewort steht ganz vorn."],
				["est-ce que", "e", "*est-ce que* folgt direkt auf das Fragewort."],
				["tu", "s", "Subjekt vor Verb!"],
				["habites ?", "v", "Das Verb schließt die Frage ab."],
			],
			"*Où est-ce que tu habites ?* – der Zug fährt los!",
		),
		mixer(
			"que oder qu’?",
			"Wähle die richtige Form für jede Frage.",
			null,
			[
				["Est-ce", [
					["qu’il joue au foot ?", "Vor Vokal *i* wird *que* zu *qu’*.", true],
					["que il joue au foot ?", "Vor Vokal *il* muss *que* zu *qu’* werden."],
				]],
				["Est-ce", [
					["que tu habites à Lyon ?", "Vor Konsonant *t* bleibt *que*.", true],
					["qu’tu habites à Lyon ?", "*tu* beginnt mit Konsonant – hier bleibt *que*."],
				]],
				["Est-ce", [
					["qu’elle parle français ?", "Vor Vokal *e* wird *que* zu *qu’*.", true],
					["que elle parle français ?", "Vor Vokal *elle* wird *que* zu *qu’*."],
				]],
			],
			"Vor Vokal *qu’*, vor Konsonant *que* – sitzt!",
		),
		talk(
			"Gespräch am Hafen",
			"Sam fragt dich etwas. Antworte passend auf seine Fragen.",
			"sam",
			"lea",
			[
				["Où est-ce que tu habites ?", [
					["J’habite à Nantes.", "*Où* fragt nach dem Wohnort.", true],
					["Oui, j’ai un chat.", "Das ist eine Ja/Nein-Antwort, kein Ort."],
				]],
				["Est-ce que tu aimes le tennis ?", [
					["Oui, j’aime le tennis !", "Auf *Est-ce que …* ohne Fragewort passt *Oui*.", true],
					["À Nantes.", "Hier ist nach einer Ja/Nein-Antwort gefragt."],
				]],
				["Tu fais tes devoirs où ?", [
					["Dans ma chambre.", "*où* am Satzende fragt wieder nach dem Ort.", true],
					["J’ai onze ans.", "Das nennt dein Alter, keinen Ort."],
				]],
			],
			"Super, merci Léa !",
			"Du verstehst und beantwortest alle drei Fragearten!",
		),
	],
	tips: [
		"Für den Ort suchst du das Fragewort *où*.",
		"Das Fragewort für „wo“ hat zwei Buchstaben und einen Akzent auf *u*.",
		"*il* beginnt mit Vokal – kürze *que* ab.",
	],
	slips: [
		"*Est-ce que tu as un chat ?* ist eine Ja/Nein-Frage nach einem Haustier.",
		"*Tu as quel âge ?* fragt nach dem Alter, nicht nach dem Ort.",
	],
	extra: reqChoice(
		"p3",
		"Wie entsteht eine einfache Intonationsfrage aus *Tu joues au tennis.*?",
		"~Die Wortstellung bleibt gleich; beim Sprechen steigt am Ende die Stimme.",
		[
			["~Subjekt und Verb tauschen die Plätze: Joues tu au tennis ?", "Bei einer Intonationsfrage bleibt die Wortstellung unverändert."],
			["~Am Ende hängt man immer est-ce que an.", "*Est-ce que* steht am Satzanfang und ist ein eigenes Fragemuster."],
		],
		"Bei der Intonationsfrage bleibt die Satzstellung unverändert (*Tu joues au tennis ?*), nur die Stimmführung steigt an.",
		"Vergleiche *Tu habites à Nice.* und *Tu habites à Nice ?*",
	),
	bonus: [
		bonusTap(
			"b1",
			"Welche Fragen sind Ja/Nein-Fragen (ohne Fragewort)? Tippe alle an.",
			["Est-ce que tu as un chat ?", "Où est-ce que tu habites ?", "Tu aimes le sport ?", "Tu t’appelles comment ?"],
			[0, 2],
			"*Est-ce que tu as un chat ?* und *Tu aimes le sport ?* enthalten kein Fragewort und werden mit *Oui* oder *Non* beantwortet.",
			"Achte darauf, ob ein Fragewort wie *où* oder *comment* vorkommt.",
		),
		bonusChoice(
			"b2",
			"Du willst mit *est-ce que* fragen, wo Sam wohnt. Welcher Satz stimmt?",
			"Où est-ce que Sam habite ?",
			[
				["Où est-ce que habite Sam ?", "Nach *est-ce que* bleibt das Subjekt *Sam* vor dem Verb *habite*."],
				["Est-ce que où Sam habite ?", "Das Fragewort *Où* steht ganz vorn vor *est-ce que*."],
			],
			"Nach *Où est-ce que* bleibt die normale Reihenfolge Subjekt + Verb: *Où est-ce que Sam habite ?*",
		),
	],
	again: "Material und Erklärung noch einmal lesen",
	jobs: [
		"Schreibe drei Fragen an eine neue Mitschülerin: eine mit Intonation, zwei mit *est-ce que*.",
		"Erkläre auf Deutsch, wann aus *est-ce que* ein *est-ce qu’* wird.",
	],
	starts: ["Tu habites … ?", "Est-ce que … ?", "Où est-ce que … ?"],
	card: "Où est-ce que tu habites ?",
};

const quel: StudioLesson = {
	id: "f6-2-quel",
	topic: "Quel und Que fait Nathalie ?",
	picture: quelBoard,
	explore: {
		kind: "choose",
		options: [
			{ text: "Quel jour ?", say: "*le jour* (männlich Einzahl) → *Quel jour ?*" },
			{ text: "Quelle heure ?", say: "*l’heure* (weiblich Einzahl) → *Quelle heure ?*" },
			{ text: "Quels jeux ?", say: "*les jeux* (männlich Mehrzahl) → *Quels jeux ?*" },
			{ text: "Quelles langues ?", say: "*les langues* (weiblich Mehrzahl) → *Quelles langues ?*" },
			{ text: "Que fait Nathalie ?", say: "Mit einem Namen als Subjekt kannst du umstellen: *Que fait Nathalie ?*" },
		],
	},
	finalLook: "5",
	hook: "Fünf Fragekarten auf der Tafel in La Rochelle. Tipp alle fünf an!",
	found: "*quel, quelle, quels, quelles* passen zum Nomen; mit Namen geht *Que fait Nathalie ?*.",
	pieces: [
		{
			kind: "text",
			title: "Vier Formen von quel",
			text: "*quel* (m. Sg.), *quelle* (w. Sg.), *quels* (m. Pl.), *quelles* (w. Pl.) richten sich immer nach ihrem Nomen.",
			look: "1",
			chips: [
				[c("subject", "quel jour", "m. Sg."), c("verb", "quelle heure", "w. Sg.")],
				[c("object", "quels jeux", "m. Pl."), c("helper", "quelles langues", "w. Pl.")],
			],
		},
		{
			kind: "text",
			title: "Mit être: Quel est … / Quels sont …",
			text: "Auch mit *être* passt sich *quel* dem Nomen dahinter an: *Quel est ton prénom ?*, *Quels sont tes jeux ?*",
			look: "3",
			chips: [
				[c("subject", "Quel est ton prénom ?")],
				[c("object", "Quels sont tes jeux ?")],
			],
		},
		{
			kind: "text",
			title: "Inversion mit Namen als Subjekt",
			text: "Steht ein Name oder Nomen als Subjekt hinter einem Fragewort, steht das Verb davor: *Que fait Nathalie ?*, *Où habite Sam ?*",
			look: "5",
			chips: [
				[c("helper", "Que"), c("verb", "fait"), c("subject", "Nathalie ?")],
			],
		},
	],
	rounds: [
		place(
			"boxes",
			"Welche Form von quel passt?",
			"Lege jedes Nomen zur passenden Form von *quel*.",
			[
				["quel", "*quel*", "subject"],
				["quelle", "*quelle*", "verb"],
				["quels", "*quels*", "object"],
				["quelles", "*quelles*", "helper"],
			],
			[
				["jour", "quel", "*le jour* ist männlich Einzahl."],
				["prénom", "quel", "*le prénom* ist männlich Einzahl."],
				["heure", "quelle", "*une heure* ist weiblich Einzahl."],
				["classe", "quelle", "*la classe* ist weiblich Einzahl."],
				["jeux", "quels", "*les jeux* ist männlich Plural."],
				["langues", "quelles", "*les langues* ist weiblich Plural."],
			],
			"Alle vier Formen von *quel* treffsicher zugeordnet!",
		),
		mixer(
			"Fragen mit être und Namen",
			"Wähle jeweils die richtige Frage.",
			null,
			[
				["~Nach dem Lieblingsspiel (les jeux):", [
					["Quels sont tes jeux ?", "*jeux* ist männlich Plural → *Quels sont*.", true],
					["Quel sont tes jeux ?", "Im Plural braucht *quel* ein *-s*."],
					["Quelles sont tes jeux ?", "*le jeu* ist männlich, nicht weiblich."],
				]],
				["~Nach Nathalies Tätigkeit:", [
					["Que fait Nathalie ?", "Fragewort + Verb + Name: richtig!", true],
					["Que Nathalie fait ?", "Bei *Que* ohne *est-ce que* steht das Verb vor dem Namen."],
					["Que est-ce que fait Nathalie ?", "Mische *est-ce que* nicht mit der Umstellung!"],
				]],
				["~Nach der Uhrzeit:", [
					["Quelle heure est-il ?", "*l’heure* ist weiblich Einzahl → *Quelle*.", true],
					["Quel heure est-il ?", "*une heure* ist weiblich."],
					["Quelles heure est-il ?", "*heure* steht im Singular."],
				]],
			],
			"*Quels sont tes jeux ?* und *Que fait Nathalie ?* sitzen!",
		),
		place(
			"train",
			"Inversionsfrage bauen",
			"Baue *Que fait Nathalie ?* als Fragezug.",
			[
				["q", "Was?", "helper"],
				["v", "Verb", "verb"],
				["s", "Name", "subject"],
			],
			[
				["Que", "q", "Das Fragewort steht vorn."],
				["fait", "v", "Bei der Inversion steht das Verb direkt hinter *Que*."],
				["Nathalie ?", "s", "Der Name steht am Ende."],
			],
			"*Que fait Nathalie ?* – genau richtig gekuppelt!",
		),
	],
	tips: [
		"*une heure* ist weiblich Einzahl.",
		"*livres* ist männlich Plural – hänge *-s* an *quel*.",
		"Gesucht ist die 3. Person Singular von *faire*.",
	],
	slips: [
		"*Quel* ist männlich, *une heure* aber weiblich.",
		"*Quels* steht im Plural, *l’heure* im Singular.",
	],
	extra: reqType(
		"p3",
		"Frage mit *quels* und *être* nach den Spielen (*tes jeux*) einer Person.",
		["Quels sont tes jeux ?", "Quels sont tes jeux"],
		"*les jeux* ist männlich Plural → *Quels sont tes jeux ?*",
		"Beginne mit *Quels sont …* und dem Plural *tes jeux*.",
	),
	bonus: [
		bonusChoice(
			"b1",
			"Du fragst mit Umstellung nach Sams Wohnort. Welche Frage ist richtig?",
			"Où habite Sam ?",
			[
				["Où est-ce que habite Sam ?", "Nach *est-ce que* steht kein umgestelltes Verb vor dem Namen."],
				["Où habitent Sam ?", "Sam ist eine einzelne Person → *habite* (Singular)."],
			],
			"Bei einem Namen als Subjekt ist die Inversion hinter *Où* möglich: *Où habite Sam ?*",
		),
		bonusTap(
			"b2",
			"Welche Paare passen grammatisch zusammen? Tippe alle richtigen an.",
			["Quel jour ?", "Quelle prénom ?", "Quels livres ?", "Quelles langues ?"],
			[0, 2, 3],
			"*le jour* (m. Sg.), *les livres* (m. Pl.) und *les langues* (w. Pl.) passen. *le prénom* ist männlich (*Quel prénom ?*).",
			"Prüfe das Geschlecht von *le prénom*.",
		),
	],
	again: "Material und Erklärung noch einmal lesen",
	jobs: [
		"Schreibe vier Fragen mit *quel, quelle, quels* und *Que fait … ?*.",
		"Erkläre auf Deutsch, wonach sich die vier Formen von *quel* richten.",
	],
	starts: ["Quel … ?", "Quelle … ?", "Que fait … ?"],
	card: "Quels sont tes jeux ? Que fait Nathalie ?",
};

const negation: StudioLesson = {
	id: "f6-2-negation",
	topic: "Verneinung mit ne … pas",
	picture: negationClamp,
	explore: {
		kind: "choose",
		options: [
			{ text: "ne … pas", say: "*Je ne parle pas.* – *ne* vor dem Verb, *pas* dahinter." },
			{ text: "n’ … pas", say: "*Il n’aime pas le foot.* – Vor Vokal wird *ne* zu *n’*, *le* bleibt!" },
			{ text: "pas de", say: "*Je n’ai pas de chat.* – Aus *un / une / des* wird nach *pas* ein *de*!" },
		],
	},
	finalLook: "1",
	hook: "Klammer das Verb ein! Tipp an, wie *ne … pas* und *pas de* funktionieren.",
	found: "*ne … pas* (oder *n’ … pas*) umklammert das konjugierte Verb; *un/une/des* werden zu *de*.",
	pieces: [
		{
			kind: "text",
			title: "Zweiteilige Klammer um das Verb",
			text: "*ne* steht vor dem konjugierten Verb, *pas* dahinter. Vor Vokal oder stummem *h* wird *ne* zu *n’*.",
			look: "1",
			chips: [
				[c("subject", "Je"), c("helper", "ne"), c("verb", "parle"), c("helper", "pas.")],
				[c("subject", "Il"), c("helper", "n’"), c("verb", "aime"), c("helper", "pas"), c("object", "le foot.")],
			],
		},
		{
			kind: "text",
			title: "Verneinter Besitz: pas de",
			text: "Nach *ne … pas* werden die unbestimmten Artikel *un, une, des* zu *de* (vor Vokal *d’*): *J’ai un chat → Je n’ai pas de chat.*",
			look: "3",
			chips: [[c("subject", "Je"), c("helper", "n’"), c("verb", "ai"), c("helper", "pas de"), c("object", "chat.")]],
		},
		{
			kind: "text",
			title: "Aber: le, la, les bleiben bei aimer!",
			text: "Bei Vorlieben wie *aimer* bleibt der bestimmte Artikel *le, la, les* erhalten: *Je n’aime pas le tennis.*",
			look: "2",
			chips: [[c("subject", "Je"), c("helper", "n’"), c("verb", "aime"), c("helper", "pas"), c("object", "le tennis.")]],
		},
	],
	rounds: [
		place(
			"train",
			"Klammer um das Verb",
			"Kupple *Je ne parle pas.* richtig zusammen.",
			[
				["s", "Subjekt", "subject"],
				["n", "1. Teil", "helper"],
				["v", "Verb", "verb"],
				["p", "2. Teil", "helper"],
			],
			[
				["Je", "s", "Das Subjekt steht vorn."],
				["ne", "n", "*ne* steht direkt vor dem Verb."],
				["parle", "v", "Das Verb sitzt in der Mitte der Klammer."],
				["pas.", "p", "*pas* steht direkt hinter dem Verb."],
			],
			"*Je ne parle pas.* – die Klammer sitzt fest!",
		),
		place(
			"boxes",
			"pas de oder le / la / les?",
			"Welche Sätze brauchen *de* und welche behalten *le / la / les*?",
			[
				["de", "*de*", "verb"],
				["def", "*le · la · les*", "subject"],
			],
			[
				["Je n’ai pas … chat.", "de", "Verneintes *un chat* → *pas de chat*."],
				["Tu n’as pas … livre.", "de", "Verneintes *un livre* → *pas de livre*."],
				["Il n’a pas … cahier.", "de", "Verneintes *un cahier* → *pas de cahier*."],
				["Je n’aime pas … tennis.", "def", "Nach *aimer* bleibt der bestimmte Artikel *le*."],
				["Il n’aime pas … chats.", "def", "Nach *aimer* bleibt *les*."],
				["Elle n’aime pas … pluie.", "def", "Nach *aimer* bleibt *la*."],
			],
			"Du trennst *pas de* und *n’aime pas le/la/les* perfekt!",
		),
		mixer(
			"Verneinung prüfen",
			"Wähle den richtigen verneinten Satz.",
			null,
			[
				["~J’ai un chien →", [
					["Je n’ai pas de chien.", "*n’* vor *ai* und *un* wird zu *de*.", true],
					["Je ne ai pas un chien.", "Vor Vokal steht *n’*, und *un* wird zu *de*."],
					["Je n’ai pas un chien.", "Nach *pas* wird *un* zu *de*."],
				]],
				["~Il habite à Paris →", [
					["Il n’habite pas à Paris.", "Vor stummem *h* steht *n’*.", true],
					["Il ne habite pas à Paris.", "Vor stummem *h* kürzt man *ne* zu *n’*."],
				]],
				["~Elle aime le foot →", [
					["Elle n’aime pas le foot.", "Bei *aimer* bleibt *le* stehen.", true],
					["Elle n’aime pas de foot.", "Bei *aimer* bleibt der bestimmte Artikel *le*."],
				]],
			],
			"Alle drei Verneinungen fehlerfrei!",
		),
	],
	tips: [
		"*ne* steht vor dem Verb *parle*, *pas* direkt dahinter.",
		"*aime* beginnt mit Vokal *a* – kürze *ne* ab.",
		"Nach *ne … pas* wird *un* bei *avoir* zu einem kurzen Wort mit zwei Buchstaben.",
	],
	slips: [
		"*ne* muss vor dem Verb stehen, nicht hinter *parle*.",
		"*pas* gehört hinter das Verb, nicht zwischen *ne* und *parle*.",
	],
	extra: reqChoice(
		"p3",
		"Welcher Artikel bleibt in *Je n’aime pas ___ tennis* erhalten?",
		"le",
		[
			["de", "Nach *aimer* bleibt der bestimmte Artikel, er wird nicht zu *de*."],
			["un", "Vor Vorlieben nach *aimer* steht der bestimmte Artikel *le*."],
		],
		"Bei Verben der Vorliebe (*aimer*) bleibt der bestimmte Artikel auch in der Verneinung: *Je n’aime pas le tennis.*",
		"Unterscheide *avoir* (*pas de*) von *aimer* (bestimmter Artikel bleibt).",
	),
	bonus: [
		bonusTap(
			"b1",
			"In welchen zwei Sätzen steckt ein Verneinungsfehler? Tippe beide an.",
			["Je n’ai pas un stylo.", "Elle ne parle pas.", "Il ne aime pas le foot.", "Nous n’avons pas de chien."],
			[0, 2],
			"Bei *avoir* wird *un* zu *de* (*pas de stylo*), und vor Vokal *a* wird *ne* zu *n’* (*Il n’aime pas*).",
			"Prüfe einmal den Artikel nach *pas* und einmal *ne* vor Vokal.",
		),
		bonusChoice(
			"b2",
			"Wie sagst du „Ich mag keine Hunde“ (mit *aimer* und *les chiens*)?",
			"Je n’aime pas les chiens.",
			[
				["Je n’aime pas de chiens.", "Bei *aimer* bleibt der bestimmte Artikel *les* erhalten."],
				["Je ne aime pas les chiens.", "Vor dem Vokal *a* in *aime* wird *ne* zu *n’*."],
			],
			"Vor Vokal steht *n’*, und bei *aimer* bleibt der bestimmte Artikel: *Je n’aime pas les chiens.*",
		),
	],
	again: "Material und Erklärung noch einmal lesen",
	jobs: [
		"Schreibe drei verneinte Sätze über dich mit *ne … pas*, *n’ … pas* und *pas de*.",
		"Erkläre auf Deutsch, warum in *Je n’aime pas le tennis* der Artikel *le* bleibt.",
	],
	starts: ["Je ne … pas.", "Je n’ai pas de …", "Je n’aime pas le …"],
	card: "Je ne parle pas. Je n’ai pas de chat.",
};

const negationSuiteLesson: StudioLesson = {
	id: "f6-2-negation-suite",
	topic: "ne … plus, ne … jamais, ne … rien",
	picture: negationSuite,
	explore: {
		kind: "choose",
		options: [
			{ text: "ne … plus", say: "*Elle ne va plus au cinéma.* – Früher ja, jetzt **nicht mehr**." },
			{ text: "ne … jamais", say: "*Elle ne joue jamais seule.* – Zu keiner Zeit, also **nie**." },
			{ text: "ne … rien", say: "*Elle ne trouve rien.* – Gar kein Gegenstand, also **nichts**." },
		],
	},
	finalLook: "1",
	hook: "Kino, Tennis, Tasche: Tipp an, wie *plus*, *jamais* und *rien* die Bedeutung ändern!",
	found: "*plus* = nicht mehr, *jamais* = nie, *rien* = nichts – immer zusammen mit *ne / n’* und ohne *pas*!",
	pieces: [
		{
			kind: "text",
			title: "plus, jamais, rien ersetzen pas",
			text: "Du setzt *plus*, *jamais* oder *rien* an die Stelle von *pas* hinter das Verb – niemals zusätzlich zu *pas*!",
			look: "1",
			chips: [
				[c("helper", "ne … plus", "nicht mehr")],
				[c("helper", "ne … jamais", "nie")],
				[c("helper", "ne … rien", "nichts")],
			],
		},
		{
			kind: "text",
			title: "Früher ja, jetzt nicht mehr: ne … plus",
			text: "*Elle ne va plus au cinéma* sagt: Früher ging sie hin, heute nicht mehr. *Je ne joue plus au parc.*",
			look: "1",
			chips: [[c("subject", "Je"), c("helper", "ne"), c("verb", "joue"), c("helper", "plus"), c("place", "au parc.")]],
		},
		{
			kind: "text",
			title: "Nie und nichts: jamais und rien",
			text: "*Je ne voyage jamais seul* (nie). *Je ne trouve rien* / *Je n’entends rien* (nichts).",
			look: "3",
			chips: [
				[c("subject", "Je"), c("helper", "ne"), c("verb", "trouve"), c("helper", "rien.", "nichts")],
			],
		},
	],
	rounds: [
		place(
			"rows",
			"Welche Bedeutung passt?",
			"Ordne jede Verneinung dem richtigen deutschen Wort zu.",
			[
				["plus", "*ne … plus*", "verb"],
				["jamais", "*ne … jamais*", "subject"],
				["rien", "*ne … rien*", "time"],
			],
			[
				["~nicht mehr", "plus", "Früher ja, jetzt vorbei."],
				["~nie", "jamais", "Zu keinem einzigen Zeitpunkt."],
				["~nichts", "rien", "Kein einziger Gegenstand."],
			],
			"*plus* = nicht mehr, *jamais* = nie, *rien* = nichts!",
		),
		mixer(
			"Léas Woche verstehen",
			"Wähle das passende zweite Verneinungswort.",
			null,
			[
				["Avant, Léa va au cinéma. Maintenant, elle ne va", [
					["plus au cinéma.", "Früher ja, heute nicht mehr → *ne … plus*.", true],
					["rien au cinéma.", "*rien* heißt „nichts“, nicht „nicht mehr“."],
					["pas plus au cinéma.", "*plus* ersetzt *pas* – niemals beides zusammen!"],
				]],
				["Elle ne joue", [
					["jamais seule au tennis.", "Sie spielt nie allein → *ne … jamais*.", true],
					["rien seule au tennis.", "*rien* heißt „nichts“, nicht „nie“."],
					["pas jamais seule.", "*jamais* ersetzt *pas*."],
				]],
				["Dans son sac, elle ne trouve", [
					["rien.", "Die Tasche ist leer → *ne … rien*.", true],
					["jamais.", "Gesucht ist „nichts“, nicht „nie“."],
					["pas rien.", "*rien* ersetzt *pas*."],
				]],
			],
			"Du setzt *plus*, *jamais* und *rien* genau richtig – und immer ohne *pas*!",
		),
		place(
			"train",
			"Satz bauen: Ich spiele nicht mehr im Park",
			"Kupple *Je ne joue plus au parc.* richtig zusammen.",
			[
				["s", "Subjekt", "subject"],
				["n", "1. Teil", "helper"],
				["v", "Verb", "verb"],
				["p", "nicht mehr", "helper"],
				["l", "Ort", "place"],
			],
			[
				["Je", "s", "Subjekt am Anfang."],
				["ne", "n", "*ne* vor das Verb."],
				["joue", "v", "Konjugiertes Verb in die Klammer."],
				["plus", "p", "*plus* ersetzt *pas*."],
				["au parc.", "l", "Die Ortsangabe folgt dahinter."],
			],
			"*Je ne joue plus au parc.* – perfekt!",
		),
	],
	tips: [
		"Schau am Ende des Beispieltexts auf das Wort *rien*.",
		"„nie“ heißt *jamais*.",
		"„nichts“ heißt *rien*.",
	],
	slips: [
		"Im Text steht *rien* (nichts), nicht *jamais* (nie).",
		"Sie hat ihre Tasche noch, findet darin aber *rien* (nichts).",
	],
	extra: reqChoice(
		"p3",
		"Wie sagst du „Ich spiele nicht mehr im Park“?",
		"Je ne joue plus au parc.",
		[
			["Je ne joue pas plus au parc.", "*plus* ersetzt *pas* – beides zusammen steht nicht."],
			["Je ne joue jamais au parc.", "*jamais* heißt „nie“, nicht „nicht mehr“."],
		],
		"„nicht mehr“ heißt *ne … plus* ohne *pas*: *Je ne joue plus au parc.*",
		"Welches Wort ersetzt *pas* für „nicht mehr“?",
	),
	bonus: [
		bonusTap(
			"b1",
			"Welche zwei Sätze haben eine doppelte Verneinung mit *pas* zu viel? Tippe beide an.",
			["Je ne vais pas plus au cinéma.", "Elle ne trouve rien.", "Il ne joue pas jamais seul.", "Nous ne voyageons jamais."],
			[0, 2],
			"*plus* und *jamais* ersetzen *pas* vollständig: *Je ne vais plus au cinéma.* und *Il ne joue jamais seul.*",
			"Suche Sätze, in denen *pas* unnötig neben *plus* oder *jamais* steht.",
		),
		bonusChoice(
			"b2",
			"Sam hat früher oft im Park gespielt, heute aber nicht mehr. Welcher Satz passt genau?",
			"Sam ne joue plus au parc.",
			[
				["Sam ne joue jamais au parc.", "*jamais* bedeutet „nie“, auch nicht früher."],
				["Sam ne joue rien au parc.", "*rien* bedeutet „nichts“."],
			],
			"Für etwas, das früher war und jetzt endet, steht *ne … plus*: *Sam ne joue plus au parc.*",
		),
	],
	again: "Material und Text noch einmal lesen",
	jobs: [
		"Schreibe drei Sätze über dich mit *ne … plus*, *ne … jamais* und *ne … rien*.",
		"Erkläre auf Deutsch den Unterschied zwischen *ne … plus* und *ne … jamais*.",
	],
	starts: ["Je ne vais plus …", "Je ne joue jamais …", "Je ne trouve rien …"],
	card: "Ne … plus, ne … jamais, ne … rien !",
};

const objets: StudioLesson = {
	id: "f6-2-objets",
	topic: "COD und COI unterscheiden",
	picture: objectsScene,
	explore: {
		kind: "choose",
		options: [
			{ text: "COD (direkt)", say: "*Je lis un livre.* – *un livre* schließt ohne Präposition an das Verb an." },
			{ text: "COI (mit à)", say: "*Je parle à Lina.* – *à Lina* hängt mit der Präposition *à* am Verb." },
			{ text: "Beides + Englisch", say: "*Je donne un livre à Lina.* Wie im Englischen *I read a book*: erst Subjekt, Verb, Objekt!" },
		],
	},
	finalLook: "3",
	hook: "Sam reicht Lina ein Buch. Tipp an, welches Objekt direkt (COD) und welches mit *à* (COI) steht!",
	found: "COD schließt direkt ohne Präposition an, COI mit einer vom Verb geforderten Präposition (*à*).",
	pieces: [
		{
			kind: "text",
			title: "Direktes Objekt: COD",
			text: "Das *complément d’objet direct* (COD) steht ohne Präposition direkt nach dem Verb: *Je lis un livre.* (Wie englisch *I read a book.*)",
			look: "1",
			chips: [
				[c("subject", "Je"), c("verb", "lis"), c("object", "un livre.", "COD (ohne à)")],
			],
		},
		{
			kind: "text",
			title: "Indirektes Objekt: COI",
			text: "Das *complément d’objet indirect* (COI) steht mit einer vom Verb verlangten Präposition, oft *à*: *Je parle à Lina.*",
			look: "2",
			chips: [
				[c("subject", "Je"), c("verb", "parle"), c("helper", "à Lina.", "COI (mit à)")],
			],
		},
		{
			kind: "text",
			title: "Achtung bei attendre!",
			text: "Im Deutschen wartet man „auf“ jemanden – im Französischen hat *attendre* keine Präposition: *Nous attendons Lina.* (COD!)",
			look: "3",
			chips: [
				[c("subject", "Nous"), c("verb", "attendons"), c("object", "Lina.", "COD, ohne à!")],
			],
		},
	],
	rounds: [
		place(
			"boxes",
			"COD oder COI?",
			"Sortiere jeden Satz danach, ob das Objekt direkt (COD) oder mit *à* (COI) angeschlossen ist.",
			[
				["cod", "direkt: COD", "object"],
				["coi", "mit à: COI", "helper"],
			],
			[
				["Je lis un livre.", "cod", "*un livre* steht ohne Präposition nach *lis*."],
				["Elle écrit une carte.", "cod", "*une carte* steht ohne Präposition."],
				["Nous attendons Lina.", "cod", "*attendre* hat im Französischen kein *à* – also COD!"],
				["Je parle à Lina.", "coi", "*parler à* verlangt *à* → COI."],
				["Elle écrit à Sam.", "coi", "*écrire à* nennt den Empfänger mit *à* → COI."],
				["Nous écrivons à Zoé.", "coi", "*écrire à* nennt den Empfänger mit *à* → COI."],
			],
			"Du erkennst COD und COI auf den ersten Blick!",
		),
		shunt(
			"Satz-Zug wie im Englischen",
			"Bringe Subjekt, Verb und direktes Objekt in die richtige S-V-O-Reihenfolge.",
			[
				["s", "subject", "je", "Je"],
				["v", "verb", "donne"],
				["o", "object", "un livre"],
				["i", "place", "à Lina"],
			],
			["s", "v", "o", "i"],
			["o", "s", "v", "i"],
			1,
			"*Je donne un livre à Lina.* Erst Subjekt, Verb, COD – dann *à Lina*.",
		),
		mixer(
			"Die richtige Verb-Konstruktion",
			"Wähle den grammatisch richtigen französischen Satz.",
			null,
			[
				["~Wir warten auf Lina:", [
					["Nous attendons Lina.", "*attendre* verlangt ein direktes Objekt ohne Präposition.", true],
					["Nous attendons à Lina.", "Anders als „auf“ im Deutschen steht bei *attendre* kein *à*."],
				]],
				["~Ich spreche mit Lina:", [
					["Je parle à Lina.", "*parler à quelqu’un* verlangt *à* (COI).", true],
					["Je parle Lina.", "Bei *parler* zu einer Person fehlt *à*."],
				]],
				["~Ich gebe Sam ein Buch:", [
					["Je donne un livre à Sam.", "COD (*un livre*) + COI (*à Sam*): richtig!", true],
					["Je donne à un livre Sam.", "*à* gehört vor den Empfänger *Sam*, nicht vor *un livre*."],
				]],
			],
			"Perfekt – du lernst die Präposition immer gleich mit dem Verb!",
		),
	],
	tips: [
		"Vor *Lina* steht die Präposition *à* – direkt oder indirekt?",
		"Suche das Objekt ohne Präposition nach *Je lis*.",
		"Suche die Gruppe mit der Präposition *à* nach *donne un livre*.",
	],
	slips: [
		"Das Subjekt ist *Je*, nicht *à Lina*.",
		"Ein direktes Objekt (COD) hat keine Präposition vor sich.",
	],
	extra: reqType(
		"p3",
		"Übersetze ins Französische: Wir warten auf Lina (*attendre*).",
		["Nous attendons Lina", "Nous attendons Lina."],
		"*Attendre* schließt direkt ohne Präposition an: *Nous attendons Lina.*",
		"Lass „auf“ im Französischen weg – nur *Nous attendons* + Name.",
	),
	bonus: [
		bonusTap(
			"b1",
			"In welchen zwei Sätzen steht ein indirektes Objekt (COI)? Tippe beide an.",
			["Je lis un livre.", "Je parle à Sam.", "Il habite à Lyon.", "Tu donnes la carte à Zoé."],
			[1, 3],
			"*à Sam* (*parler à*) und *à Zoé* (*donner à*) sind indirekte Objekte. *à Lyon* nach *habiter* ist eine Ortsangabe, kein COI.",
			"Achtung: *à* vor einer Stadt nach *habiter* ist eine Ortsangabe, kein Objekt!",
		),
		bonusChoice(
			"b2",
			"Was unterscheidet *Je donne un livre à Lina* von *J’attends le bus*?",
			"~Bei donner stehen COD und COI, bei attendre nur COD.",
			[
				["~Bei beiden Verben steht ein indirektes Objekt mit à.", "In *J’attends le bus* steht keine Präposition."],
				["~Bei attendre ist le bus das Subjekt des Satzes.", "Das Subjekt ist *J’*; *le bus* ist das direkte Objekt (COD)."],
			],
			"*donner* nimmt COD (*un livre*) und COI (*à Lina*); *attendre* nimmt nur ein COD (*le bus* ohne Präposition).",
		),
	],
	again: "Material und Erklärung noch einmal lesen",
	jobs: [
		"Schreibe drei Sätze: einen mit COD, einen mit COI und einen mit beidem.",
		"Vergleiche auf Deutsch *J’attends Lina* mit dem deutschen „Ich warte auf Lina“.",
	],
	starts: ["Je lis …", "Je parle à …", "Je donne … à …"],
	card: "Je donne un livre à Lina.",
};

const objetsDirects: StudioLesson = {
	id: "f6-2-objets-directs",
	topic: "Direkte Objektpronomen le, la, l’, les",
	picture: directPronouns,
	explore: {
		kind: "choose",
		options: [
			{ text: "le (m. Sg.)", say: "*Elle trouve son vélo.* → *Elle **le** trouve.* Das Pronomen steht vor dem Verb!" },
			{ text: "les (Plural)", say: "*Elle montre les horaires.* → *Elle **les** montre.*" },
			{ text: "la vor Infinitiv", say: "*Elle va prendre la ligne 2.* → *Elle va **la** prendre.* Direkt vor den Infinitiv!" },
			{ text: "l’ vor Vokal", say: "*Je vais ouvrir le livre.* → *Je vais **l’**ouvrir.* Vor Vokal wird *le/la* zu *l’*." },
		],
	},
	finalLook: "3",
	hook: "Fahrrad, Fahrplan und Buslinie 2: Tipp an, wohin *le, la, l’, les* rutschen!",
	found: "Das direkte Objektpronomen steht immer unmittelbar vor dem Verb, zu dem es gehört – auch vor dem Infinitiv.",
	pieces: [
		{
			kind: "text",
			title: "Wiederholungen vermeiden",
			text: "*le* ersetzt männlich Singular (*son vélo*), *la* weiblich Singular (*la carte*), *l’* vor Vokal/stummem *h* und *les* jeden Plural.",
			look: "1",
			chips: [
				[c("subject", "le train → le"), c("verb", "la carte → la")],
				[c("helper", "l’hôtel → l’"), c("object", "les photos → les")],
			],
		},
		{
			kind: "text",
			title: "Stellung beim einzelnen Verb",
			text: "Anders als im Deutschen steht das Objektpronomen vor dem konjugierten Verb: *Je prends le train → Je le prends.*",
			look: "2",
			chips: [
				[c("subject", "Je"), c("helper", "le", "davor!"), c("verb", "prends.")],
				[c("subject", "Elle"), c("helper", "les", "davor!"), c("verb", "regarde.")],
			],
		},
		{
			kind: "text",
			title: "Stellung mit Infinitiv (futur proche / vouloir)",
			text: "Gehört das Objekt zu einem Infinitiv, steht das Pronomen direkt vor dem Infinitiv: *Je vais prendre la carte → Je vais la prendre.*",
			look: "3",
			chips: [
				[c("subject", "Je vais"), c("helper", "la", "vor Infinitiv!"), c("verb", "prendre.")],
			],
		},
	],
	rounds: [
		place(
			"boxes",
			"Welches Pronomen ersetzt das Objekt?",
			"Lege jedes direkte Objekt zum richtigen Pronomen.",
			[
				["le", "*le*", "subject"],
				["la", "*la*", "verb"],
				["les", "*les*", "object"],
			],
			[
				["le train", "le", "Männlich Einzahl → *le*."],
				["son vélo", "le", "*le vélo* ist männlich Einzahl."],
				["la carte", "la", "Weiblich Einzahl → *la*."],
				["la ligne 2", "la", "Weiblich Einzahl → *la*."],
				["les horaires", "les", "Mehrzahl → *les*."],
				["les photos", "les", "Mehrzahl → *les*."],
			],
			"*le, la, les* sitzen sicher!",
		),
		place(
			"train",
			"Pronomen vor den Infinitiv!",
			"Baue *Je vais la prendre.* (aus *Je vais prendre la carte.*).",
			[
				["s", "Subjekt", "subject"],
				["a", "aller", "verb"],
				["p", "Pronomen", "helper"],
				["i", "Infinitiv", "object"],
			],
			[
				["Je", "s", "Das Subjekt steht vorn."],
				["vais", "a", "Zuerst das konjugierte *aller*."],
				["la", "p", "Das Pronomen gehört zu *prendre* und steht direkt davor!"],
				["prendre.", "i", "Der Infinitiv steht ganz hinten."],
			],
			"*Je vais la prendre.* – genau vor dem Infinitiv!",
		),
		mixer(
			"Sätze ohne Wiederholung",
			"Wähle den richtig verkürzten Satz.",
			null,
			[
				["~Je prends le train →", [
					["Je le prends.", "*le* steht vor dem Verb *prends*.", true],
					["Je prends le.", "Im Französischen steht *le* vor dem Verb, nicht dahinter."],
					["Je la prends.", "*le train* ist männlich → *le*."],
				]],
				["~Elle regarde les photos →", [
					["Elle les regarde.", "*les* ersetzt Plural und steht vor *regarde*.", true],
					["Elle regarde les.", "Das Pronomen rutscht vor das Verb."],
					["Elle le regarde.", "*les photos* ist Plural → *les*."],
				]],
				["~Je vais ouvrir le livre →", [
					["Je vais l’ouvrir.", "Vor dem Vokal *o* in *ouvrir* wird *le* zu *l’*.", true],
					["Je le vais ouvrir.", "Das Pronomen steht direkt vor dem Infinitiv *ouvrir*."],
					["Je vais le ouvrir.", "Vor Vokal *o* wird *le* zu *l’* verkürzt."],
				]],
			],
			"Du setzt *le, la, l’, les* an jede Stelle perfekt!",
		),
	],
	tips: [
		"*les horaires* steht im Plural.",
		"*la carte* ist weiblich Einzahl → welches Pronomen passt?",
		"*ouvrir* beginnt mit dem Vokal *o* – verkürze *le*!",
	],
	slips: [
		"*la* steht für weiblich Einzahl; *les horaires* ist Plural.",
		"*le* steht für männlich Einzahl; *les horaires* ist Plural.",
	],
	extra: reqType(
		"p3",
		"Ersetze *la carte*: *Je vais prendre la carte.* → *Je vais ___.*",
		["la prendre", "Je vais la prendre"],
		"Das Pronomen *la* steht direkt vor dem Infinitiv *prendre*: *Je vais la prendre.*",
		"Stelle *la* unmittelbar vor *prendre*.",
	),
	bonus: [
		bonusTap(
			"b1",
			"In welchen zwei Sätzen steht das Objektpronomen an der FALSCHEN Stelle oder in der falschen Form? Tippe beide an.",
			["Je le prends.", "Je la vais prendre.", "Elle les regarde.", "Je vais le ouvrir."],
			[1, 3],
			"Bei einem Infinitiv steht das Pronomen davor (*Je vais la prendre.*), und vor Vokal *o* wird *le* zu *l’* (*Je vais l’ouvrir.*).",
			"Prüfe einmal die Stellung beim Infinitiv und einmal *le* vor einem Vokal.",
		),
		bonusChoice(
			"b2",
			"Lina will den Zug (*le train*) nehmen. Wie drückst du das mit Pronomen aus?",
			"Lina veut le prendre.",
			[
				["Lina le veut prendre.", "Das Pronomen gehört zum Infinitiv *prendre* und steht direkt davor."],
				["Lina veut prendre le.", "Das Objektpronomen steht nie hinter dem Infinitiv."],
			],
			"Auch nach *vouloir* steht das Objektpronomen direkt vor dem Infinitiv: *Lina veut le prendre.*",
		),
	],
	again: "Material und Erklärung noch einmal lesen",
	jobs: [
		"Ersetze in drei Sätzen ein direktes Objekt durch *le, la, l’* oder *les* (einmal vor Infinitiv).",
		"Erkläre auf Deutsch den Unterschied zwischen *Je le prends* und *Je vais le prendre*.",
	],
	starts: ["Je le …", "Je vais la …", "Elle les …"],
	card: "Je le prends ! Je vais la prendre !",
};

const vouloirPouvoir: StudioLesson = {
	id: "f6-2-vouloir-pouvoir",
	topic: "Wünsche, Vorschläge und pouvoir/vouloir",
	picture: wishesScene,
	explore: {
		kind: "choose",
		options: [
			{ text: "Je voudrais…", say: "*Je voudrais un livre, s’il vous plaît.* – sehr höflich für „Ich möchte…“!" },
			{ text: "J’aimerais…", say: "*J’aimerais jouer au tennis.* – ein freundlicher Wunsch." },
			{ text: "On pourrait…", say: "*On pourrait jouer !* – ein lockerer Vorschlag („Wir könnten…“)." },
			{ text: "Nous pouvons…", say: "Nach *vouloir* und *pouvoir* steht das zweite Verb im Infinitiv!" },
		],
	},
	finalLook: "1",
	hook: "Im Buchladen von La Rochelle: Tipp an, wie Sam höflich bittet und Vorschläge macht!",
	found: "Nach *vouloir*, *pouvoir*, *je voudrais*, *j’aimerais* und *on pourrait* folgt ein Infinitiv.",
	pieces: [
		{
			kind: "text",
			title: "vouloir (wollen) und pouvoir (können)",
			text: "*vouloir*: *je veux, tu veux, il veut, nous voulons, vous voulez, ils veulent*. *pouvoir*: *je peux, tu peux, il peut, nous pouvons, vous pouvez, ils peuvent*.",
			look: "4",
			chips: [
				[c("subject", "je veux · nous voulons · ils veulent")],
				[c("verb", "je peux · nous pouvons · ils peuvent")],
			],
		},
		{
			kind: "text",
			title: "Höfliche Wünsche und Vorschläge",
			text: "*Je voudrais…* (ich möchte), *j’aimerais…* (ich würde gern) und *on pourrait…* (wir könnten) lernst du als feste Wendungen.",
			look: "1",
			chips: [
				[c("helper", "Je voudrais un livre, s’il vous plaît.")],
				[c("place", "J’aimerais jouer."), c("time", "On pourrait jouer.")],
			],
		},
		{
			kind: "text",
			title: "Infinitiv dahinter + weil/wenn",
			text: "Das zweite Verb steht im Infinitiv: *Je veux jouer.* Gründe verbindest du mit *parce que*, Zeitpunkte mit *quand*.",
			look: "2",
			chips: [
				[c("verb", "Je peux"), c("object", "parler.", "Infinitiv")],
				[c("time", "quand (wenn)"), c("helper", "parce que (weil)")],
			],
		},
	],
	rounds: [
		place(
			"rows",
			"vouloir und pouvoir beugen",
			"Ordne jede Form der passenden Person zu.",
			[
				["jv", "*je* (wollen)", "subject"],
				["nv", "*nous* (wollen)", "subject"],
				["iv", "*ils* (wollen)", "subject"],
				["ip", "*il* (können)", "verb"],
				["np", "*nous* (können)", "verb"],
			],
			[
				["veux", "jv", "*je veux* (mit x)."],
				["voulons", "nv", "*nous voulons*."],
				["veulent", "iv", "*ils veulent*."],
				["peut", "ip", "*il/elle peut* (mit t)."],
				["pouvons", "np", "*nous pouvons*."],
			],
			"Alle fünf Formen sitzen!",
		),
		talk(
			"Im Buchladen",
			"Madame Petit fragt dich nach deinem Wunsch. Bleib höflich!",
			"petit",
			"sam",
			[
				["Bonjour ! Qu’est-ce que tu cherches ?", [
					["Je voudrais un livre, s’il vous plaît.", "Höflich und vollständig – super!", true],
					["Je veux un livre ! Donne !", "Das klingt sehr unhöflich; nutze *Je voudrais…*."],
				]],
				["Tu aimes lire ?", [
					["Oui, parce que c’est amusant !", "Schöne Begründung mit *parce que*!", true],
					["Non, quand c’est un livre.", "Hier passt eine Begründung mit *parce que*."],
				]],
				["Voilà ton livre !", [
					["Merci beaucoup, Madame !", "Freundlich bedankt.", true],
					["On pourrait un livre.", "Du hast das Buch schon in der Hand."],
				]],
			],
			"Bonne lecture, Sam !",
			"Dein Wunschgespräch war richtig höflich!",
		),
		mixer(
			"Wunsch, Vorschlag und Infinitiv",
			"Wähle jeweils den richtigen Satz.",
			null,
			[
				["~Vorschlag an Freunde:", [
					["On pourrait jouer au parc !", "*On pourrait* + Infinitiv macht einen freundlichen Vorschlag.", true],
					["On pourrait jouons au parc !", "Nach *on pourrait* steht der Infinitiv *jouer*."],
				]],
				["~Wunsch mit j’aimerais:", [
					["J’aimerais venir samedi.", "Nach *j’aimerais* steht der Infinitiv *venir*.", true],
					["J’aimerais viens samedi.", "Das zweite Verb bleibt im Infinitiv."],
				]],
				["~Können im Plural:", [
					["Vous pouvez répéter ?", "*vous pouvez* + Infinitiv: richtig!", true],
					["Vous peuvent répéter ?", "*peuvent* gehört zu *ils/elles*, nicht zu *vous*."],
				]],
			],
			"Zweites Verb immer im Infinitiv – klar erkannt!",
		),
	],
	tips: [
		"Welche Antwort beginnt mit *Je voudrais* und enthält *s’il vous plaît*?",
		"Die *nous*-Form von *pouvoir* endet auf *-ons*.",
		"Die *ils*-Form von *vouloir* hat den Stamm *veul-*.",
	],
	slips: [
		"*Je veux ! Donne !* ist viel zu barsch für eine höfliche Bitte.",
		"*Je suis un livre* heißt „Ich bin ein Buch“!",
	],
	extra: reqChoice(
		"p3",
		"Welche Verbform folgt direkt auf *Je veux* oder *Je peux*?",
		"~ein Infinitiv, zum Beispiel jouer",
		[
			["~noch einmal eine gebeugte je-Form wie joue", "Nur das erste Verb wird gebeugt; das zweite bleibt im Infinitiv."],
			["~immer eine Befehlsform mit Ausrufezeichen", "Auf *vouloir/pouvoir* folgt der normale Infinitiv."],
		],
		"Nach *vouloir* und *pouvoir* steht das zweite Verb immer im Infinitiv: *Je veux jouer.*, *Je peux venir.*",
		"Schau auf das zweite Wort nach *Je peux* in *Je peux parler.*",
	),
	bonus: [
		bonusTap(
			"b1",
			"In welchen zwei Sätzen ist das zweite Verb FALSCH gebeugt? Tippe beide an.",
			["Je veux joue au foot.", "Nous pouvons parler.", "Ils veulent viennent.", "On pourrait jouer."],
			[0, 2],
			"Nach *veux* und *veulent* muss der Infinitiv stehen: *Je veux jouer* und *Ils veulent venir*.",
			"Prüfe das zweite Verb in jedem Satz: Infinitiv oder gebeugt?",
		),
		bonusChoice(
			"b2",
			"Wie sagst du „Er will spielen, aber er kann nicht kommen“?",
			"Il veut jouer, mais il ne peut pas venir.",
			[
				["Il veux jouer, mais il ne peux pas venir.", "Bei *il* enden beide Verben auf *-t* (*veut, peut*), nicht auf *-x*."],
				["Il veut joue, mais il ne peut pas vient.", "Nach *veut* und *peut* steht der Infinitiv (*jouer, venir*)."],
			],
			"3. Person Singular *il veut / il peut* + Infinitiv *jouer / venir*: *Il veut jouer, mais il ne peut pas venir.*",
		),
	],
	again: "Material und Erklärung noch einmal lesen",
	jobs: [
		"Schreibe drei Sätze über deine Wünsche und Vorschläge mit *je voudrais*, *j’aimerais* und *on pourrait*.",
		"Erkläre auf Deutsch, warum *Je voudrais…* im Laden besser klingt als *Je veux…*.",
	],
	starts: ["Je voudrais …", "J’aimerais …", "On pourrait …"],
	card: "Je voudrais un livre · On pourrait jouer !",
};

export const ECHANGES: StudioLesson[] = [
	questions,
	quel,
	negation,
	negationSuiteLesson,
	objets,
	objetsDirects,
	vouloirPouvoir,
];
