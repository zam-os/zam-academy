// Fourth stop, Toulouse: asking, quel, saying no, two kinds of objects and
// polite wishes.
import {
	negationClamp,
	politeShop,
	quelForms,
	questionMelody,
	twoObjects,
} from "../scenes/toulouse";
import type { StudioLesson } from "../types";
import { c, choice, mark, mixer, place, shunt, talk, tap } from "./make";

const questions: StudioLesson = {
	id: "f5-questions",
	topic: "Fragen stellen",
	picture: questionMelody,
	explore: {
		kind: "choose",
		options: [
			{ text: "Tu habites à Lyon.", say: "Eine Aussage: Die Stimme sinkt. Noé antwortet nicht, denn du hast nichts gefragt." },
			{ text: "Tu habites à Lyon ?", say: "Dieselben Wörter, aber die Stimme steigt. Jetzt ist es eine Frage!" },
			{ text: "Est-ce que tu habites à Lyon ?", say: "*Est-ce que* kündigt eine Frage an. Der Satz dahinter bleibt gleich." },
			{ text: "Où est-ce que tu habites ?", say: "*Où* fragt nach dem Ort. Jetzt reicht kein *Oui*." },
		],
	},
	finalLook: "2",
	hook: "Aussage oder Frage? Probiere die Sätze und achte auf die Linie!",
	found: "Eine Frage hörst du an der Stimme oder erkennst sie an *est-ce que*.",
	pieces: [
		{
			kind: "text",
			title: "Einfach die Stimme heben",
			text: "Die Wörter bleiben, wo sie sind. Das Fragewort darf im Gespräch am Ende stehen.",
			look: "2",
			chips: [
				[c("subject", "Tu"), c("verb", "habites"), c("place", "à Lyon ?")],
				[c("subject", "Tu"), c("verb", "habites"), c("time", "où ?", "wo?")],
			],
		},
		{
			kind: "text",
			title: "Mit est-ce que",
			text: "*Est-ce que* steht vor Subjekt und Verb. Das Fragewort kommt davor. Vor einem Vokal wird *que* zu *qu’*.",
			look: "4",
			chips: [
				[c("helper", "Est-ce que"), c("subject", "tu"), c("verb", "habites"), c("place", "à Lyon ?")],
				[c("time", "Où"), c("helper", "est-ce que"), c("subject", "tu"), c("verb", "habites ?")],
				[c("helper", "Est-ce qu’"), c("subject", "il"), c("verb", "habite"), c("place", "ici ?")],
			],
		},
	],
	rounds: [
		talk(
			"Du bist dran mit Fragen",
			"Lies Noés Antwort und wähle die Frage, die dazu passt.",
			"noe",
			"zoe",
			[
				["J’habite à Paris.", [
					["Tu habites où ?", "Er nennt einen Ort, also hast du nach dem Ort gefragt.", true],
					["Tu as quel âge ?", "Damit fragst du nach dem Alter."],
				]],
				["Non, j’ai un chien.", [
					["Où est-ce que tu habites ?", "Auf *où* antwortet niemand mit *non*."],
					["Est-ce que tu as un chat ?", "Eine Ja-Nein-Frage: Darauf passt *non*.", true],
				]],
				["Oui, j’aime le tennis !", [
					["Est-ce que tu aimes le sport ?", "Eine Ja-Nein-Frage: Darauf passt *oui*.", true],
					["Où est le tennis ?", "Darauf müsste ein Ort folgen."],
				]],
			],
			"Super, on joue ensemble !",
			"Deine Fragen passen genau zu den Antworten.",
		),
		shunt(
			"Der Frage-Zug",
			"Baue eine Frage mit *est-ce que*.",
			[
				["q", "helper", "est-ce que", "Est-ce que"],
				["s", "subject", "tu"],
				["v", "verb", "as"],
				["o", "object", "un chat"],
			],
			["q", "s", "v", "o"],
			["v", "o", "q", "s"],
			1,
			"Erst das Signal *est-ce que*, dann Subjekt, Verb, Objekt.",
		),
		mixer(
			"Repariere die Fragen",
			"Wähle, was in die Lücke passt.",
			null,
			[
				["Est-ce", [
					["qu’", "Vor *il* verliert *que* sein e.", true],
					["que", "Vor einem Vokal wird *que* verkürzt."],
				], "il habite à Lyon ?"],
				["", [
					["Où", "Du suchst einen Ort: *où*, mit Akzent.", true],
					["Est-ce que", "*Est-ce que* steht schon da. Es fehlt das Fragewort."],
				], "est-ce que Lina habite ?"],
				["Est-ce que", [
					["as tu", "Hinter *est-ce que* bleibt das Subjekt vorn."],
					["tu as", "Subjekt vor Verb, wie im Aussagesatz.", true],
				], "un chat ?"],
			],
			"Drei Fragen, alle startklar.",
		),
	],
	tips: [
		"Welches Fragewort heißt „wo“?",
		"Es hat zwei Buchstaben und einen Akzent.",
		"*Que* verliert vor einem Vokal sein e.",
	],
	slips: [
		"Diese Frage will wissen, ob du eine Katze hast.",
		"*Quel âge* fragt nach dem Alter.",
	],
	bonus: [
		tap(
			"t3",
			"Auf welche Fragen kannst du mit *oui* antworten? Tippe alle an.",
			["Tu parles français ?", "Tu habites où ?", "Est-ce que tu joues ?", "Tu t’appelles comment ?"],
			[0, 2],
			"*Tu parles français ?* und *Est-ce que tu joues ?* sind Ja-Nein-Fragen ohne Fragewort; *où* und *comment* verlangen eine eigene Angabe.",
		),
		choice(
			"b1",
			"Du willst mit *est-ce que* fragen, wo Noé wohnt. Welche Frage ist richtig gebaut?",
			"Où est-ce que Noé habite ?",
			[
				["Où est-ce que habite Noé ?", "Nach *est-ce que* bleibt das Subjekt vor dem Verb – nicht wie im Deutschen umgedreht."],
				["Est-ce que où Noé habite ?", "Das Fragewort *où* steht ganz vorn vor *est-ce que*."],
			],
			"Bei Fragen mit *est-ce que* steht das Fragewort zuerst (*Où*), danach *est-ce que*, und dann Subjekt vor Verb (*Noé habite*).",
		),
	],
	again: "Fragen und Antworten noch einmal lesen",
	jobs: [
		"Frage nach Wohnort und Haustier: einmal mit der Stimme, einmal mit *est-ce que*.",
		"Frage auf drei Arten nach dem Wohnort. Welche Frage prüft nur eine Vermutung?",
	],
	starts: ["Tu habites … ?", "Est-ce que tu as … ?", "Oui, …"],
	card: "Tu habites où ? À Lyon !",
};

const quel: StudioLesson = {
	id: "f5-quel",
	topic: "welcher, welche, welches",
	picture: quelForms,
	explore: {
		kind: "choose",
		options: [
			{ text: "jour", say: "*un jour*: männlich, einer. *Quel jour ?* – Welcher Tag?" },
			{ text: "heure", say: "*une heure*: weiblich, eine. *Quelle heure ?* – Welche Uhrzeit?" },
			{ text: "livres", say: "*des livres*: männlich, mehrere. *Quels livres ?*" },
			{ text: "langues", say: "*des langues*: weiblich, mehrere. *Quelles langues ?* – Welche Sprachen?" },
		],
	},
	finalLook: "2",
	hook: "Steck zusammen, was passt! Tipp ein Wort an und schau auf den Anfang.",
	found: "Vier Schreibweisen, ein Klang: *quel, quelle, quels, quelles*.",
	pieces: [
		{
			kind: "text",
			title: "Quel passt sich an",
			text: "Schau auf das Nomen: männlich oder weiblich, eins oder mehrere?",
			look: "4",
			chips: [
				[c("subject", "quel jour", "männlich"), c("place", "quelle heure", "weiblich")],
				[c("subject", "quels livres", "mehrere"), c("place", "quelles langues", "mehrere")],
			],
		},
		{
			kind: "text",
			title: "Mit être dazwischen",
			text: "*Quel* kann auch weiter weg stehen. Es richtet sich trotzdem nach dem Nomen.",
			look: "1",
			chips: [
				[c("helper", "Quel"), c("verb", "est"), c("subject", "ton prénom ?")],
				[c("helper", "Quels"), c("verb", "sont"), c("subject", "tes jeux ?")],
			],
		},
		{
			kind: "text",
			title: "Das Verb vor dem Namen",
			text: "Nach *que* und *où* darf das Verb vor dem Namen stehen, ganz ohne *est-ce que*.",
			look: "2",
			chips: [
				[c("helper", "Que"), c("verb", "fait"), c("subject", "Nathalie ?")],
				[c("helper", "Où"), c("verb", "habite"), c("subject", "Lina ?")],
			],
		},
	],
	rounds: [
		place(
			"boxes",
			"Wähle die Schreibweise",
			"Lege jedes Nomen zu seinem *quel*.",
			[
				["m", "*quel*", "subject"],
				["f", "*quelle*", "place"],
				["mp", "*quels*", "subject"],
				["fp", "*quelles*", "place"],
			],
			[
				["jour", "m", "*Un jour*: männlich, Einzahl."],
				["prénom", "m", "*Un prénom*: männlich, Einzahl."],
				["heure", "f", "*Une heure*: weiblich, Einzahl."],
				["classe", "f", "*Une classe*: weiblich, Einzahl."],
				["jeux", "mp", "*Un jeu, des jeux*: männlich, Mehrzahl."],
				["langues", "fp", "*Une langue*: weiblich, hier Mehrzahl."],
			],
			"Alle vier Formen sind richtig verteilt.",
		),
		place(
			"rows",
			"Frage und Antwort",
			"Lege die passende Antwort an.",
			[
				["prenom", "*Quel est ton prénom ?*", "subject"],
				["heure", "*Quelle heure est-il ?*", "time"],
				["fait", "*Que fait Nathalie ?*", "verb"],
				["ou", "*Où habite Lina ?*", "place"],
			],
			[
				["Lina.", "prenom", "Das ist ein Vorname."],
				["Il est dix heures.", "heure", "Das ist eine Uhrzeit."],
				["Elle fait ses devoirs.", "fait", "Das ist eine Tätigkeit: Hausaufgaben machen."],
				["À Lyon.", "ou", "Das ist ein Ort."],
			],
			"Jede Frage hat ihre Antwort.",
		),
		shunt(
			"Frage ohne est-ce que",
			"Baue eine Frage nach Nathalie.",
			[
				["q", "helper", "que", "Que"],
				["v", "verb", "fait"],
				["s", "subject", "Nathalie"],
			],
			["q", "v", "s"],
			["s", "q", "v"],
			1,
			"*Que fait Nathalie ?* Hier steht das Verb vor dem Namen.",
		),
	],
	tips: [
		"*Une heure* ist weiblich und steht in der Einzahl.",
		"Männlich und mehrere: ein s, aber kein e.",
		"Eine Form von *faire* für eine Person.",
	],
	slips: [
		"*Quel* steht vor männlichen Nomen.",
		"*Quels* steht vor der männlichen Mehrzahl.",
	],
	bonus: [
		choice(
			"t2",
			"Auf dem Foto fehlt Noé. Du fragst nach seinem Wohnort. Welcher Satz stimmt?",
			"Où habite Noé ?",
			[
				["Où est-ce que habite Noé ?", "Hier sind zwei Baupläne vermischt."],
				["Que habite Noé ?", "*Que* fragt nach einer Sache, nicht nach einem Ort."],
			],
			"Bei einem nominalen Subjekt darf das Verb nach *où* direkt vor dem Namen stehen, ohne *est-ce que*: *Où habite Noé ?*",
		),
		tap(
			"t3",
			"Welche Fragen sind richtig geschrieben? Tippe alle an.",
			["Quel jour ?", "Quel heure ?", "Quelles langues ?", "Quelle livres ?"],
			[0, 2],
			"*Quel jour ?* (männlich Einzahl) und *Quelles langues ?* (weiblich Mehrzahl) stimmen; bei den anderen müsste es *Quelle heure ?* und *Quels livres ?* heißen.",
		),
	],
	again: "Fragen und Antworten noch einmal lesen",
	jobs: [
		"Schreibe je eine Frage mit *quel*, *quelle* und *quels*.",
		"Frage ohne *est-ce que*, wo Lina wohnt und was Nathalie tut. Antworte auch.",
	],
	starts: ["Quel est … ?", "Quelle heure … ?", "Quels sont … ?"],
	card: "Quelle heure est-il ?",
};

const negation: StudioLesson = {
	id: "f5-negation",
	topic: "Nein sagen mit ne … pas",
	picture: negationClamp,
	explore: {
		kind: "tune",
		controls: [
			{ id: "v", label: "Satz", stops: ["parler", "aimer", "avoir"] },
			{ id: "n", label: "Ja oder nein?", stops: ["~ja", "~nein"] },
		],
		start: [0, 0],
		read: ([v, n]) =>
			[
				["*Je parle.*", "*Je ne parle pas.*"],
				["*J’aime le foot.*", "*Je n’aime pas le foot.*"],
				["*J’ai un chat.*", "*Je n’ai pas de chat.*"],
			][v][n],
		goal: ([v, n]) => v === 2 && n === 1,
	},
	finalLook: "v1 n1",
	hook: "Pass auf die rote Klammer auf! Stelle ein: Noé hat *keine* Katze.",
	found: "*Ne* und *pas* nehmen das Verb in die Zange.",
	pieces: [
		{
			kind: "text",
			title: "Zwei Teile, ein Nein",
			text: "Das Verb steht in der Mitte. Vor einem Vokal wird *ne* zu *n’*.",
			look: "v0 n1",
			chips: [
				[c("subject", "Je"), c("helper", "ne"), c("verb", "parle"), c("helper", "pas.")],
				[c("subject", "Il"), c("helper", "n’"), c("verb", "aime"), c("helper", "pas"), c("object", "le foot.")],
			],
		},
		{
			kind: "text",
			title: "Kein: aus un wird de",
			text: "Hast du etwas nicht, wird aus *un*, *une* oder *des* einfach *de*.",
			look: "v2 n1",
			chips: [
				[c("subject", "J’"), c("verb", "ai"), c("object", "un chat.")],
				[c("subject", "Je"), c("helper", "n’"), c("verb", "ai"), c("helper", "pas"), c("object", "de chat.")],
			],
		},
		{
			kind: "text",
			title: "Mögen ist anders",
			text: "Bei Vorlieben bleiben *le, la, les* stehen: *Je n’aime pas le tennis*.",
			look: "v1 n1",
		},
	],
	rounds: [
		shunt(
			"Der Nein-Zug",
			"Kupple *ne* und *pas* an die richtige Stelle.",
			[
				["s", "subject", "Lina"],
				["n", "helper", "ne"],
				["v", "verb", "parle"],
				["p", "helper", "pas"],
			],
			["s", "n", "v", "p"],
			["n", "p", "s", "v"],
			1,
			"*Lina ne parle pas.* Die Klammer sitzt.",
		),
		mixer(
			"Schließe die Klammer",
			"Ergänze die Verneinung.",
			["v0 n0", "v0 n1", "v1 n1", "v2 n1"],
			[
				["Je", [
					["ne parle pas", "*Ne* davor, *pas* dahinter.", true],
					["parle ne pas", "*Ne* muss vor dem Verb stehen."],
					["ne pas parle", "*Pas* muss hinter dem Verb stehen."],
				], "."],
				["Je", [
					["ne aime pas", "Vor einem Vokal wird *ne* verkürzt."],
					["n’aime pas", "Vor dem a wird *ne* zu *n’*.", true],
				], "le foot."],
				["Je n’ai pas", [
					["un", "Nach dem Nein beim Haben ändert sich der Artikel."],
					["le", "Es geht um keine bestimmte Katze."],
					["de", "„Kein“: Aus *un* wird *de*.", true],
				], "chat."],
			],
			"Dreimal nein, dreimal richtig.",
		),
		place(
			"boxes",
			"de oder le, la, les?",
			"Was steht in der Lücke?",
			[
				["de", "*de*", "helper"],
				["les", "*le · la · les*", "object"],
			],
			[
				["Je n’ai pas … chien.", "de", "Hier fehlt etwas: Verb *avoir*."],
				["Tu n’as pas … livre.", "de", "Hier fehlt etwas: Verb *avoir*."],
				["Il n’a pas … cahier.", "de", "Hier fehlt etwas: Verb *avoir*."],
				["Je n’aime pas … tennis.", "les", "Hier geht es ums Mögen."],
				["Il n’aime pas … chats.", "les", "Hier geht es ums Mögen."],
				["Elle n’aime pas … pluie.", "les", "*La pluie* ist der Regen. Es geht ums Mögen."],
			],
			"Nicht haben: *de*. Nicht mögen: Der Artikel bleibt.",
		),
	],
	tips: [
		"Das Verb steht zwischen den beiden Teilen.",
		"Vor *aime* wird *ne* verkürzt.",
		"„Kein“: Aus *un* wird ein kurzes Wort mit d.",
	],
	slips: [
		"*Ne* muss vor dem Verb stehen.",
		"*Pas* steht erst hinter dem Verb.",
	],
	bonus: [
		tap(
			"t2",
			"Welche zwei Sätze sind falsch?",
			["Je n’ai pas de chat.", "Je n’ai pas un chien.", "Tu ne es pas là.", "Il n’aime pas le foot."],
			[1, 2],
			"*Je n’ai pas un chien.* (richtig: *pas de chien*) und *Tu ne es pas là.* (richtig: *tu n’es pas là*) sind falsch.",
		),
		choice(
			"t3",
			"„Ich mag keine Hunde.“ Welcher Satz stimmt?",
			"Je n’aime pas les chiens.",
			[
				["Je n’aime pas de chiens.", "Beim Mögen bleibt der Artikel."],
				["Je n’ai pas de chiens.", "Das heißt: Ich habe keine Hunde."],
			],
			"Bei Vorlieben (*aimer*) bleibt der bestimmte Artikel auch in der Verneinung erhalten: *Je n’aime pas les chiens.*",
		),
	],
	again: "Beispielsätze noch einmal lesen",
	jobs: [
		"Schreibe drei Sätze mit Nein: mit *parler*, *aimer* und *avoir*.",
		"Vergleiche *Je n’ai pas de jeu* und *Je n’aime pas les jeux*. Erfinde ein neues Paar.",
	],
	starts: ["Je ne …", "Je n’aime pas …", "Je n’ai pas …"],
	card: "Je n’aime pas le foot !",
};

const objets: StudioLesson = {
	id: "f5-objets",
	topic: "Wen oder was? Wem?",
	picture: twoObjects,
	explore: {
		kind: "beats",
		calls: ["Noé liest", "Noé spricht", "Noé verschenkt"],
		captions: [
			"Noé hat ein Buch. Lina steht daneben.",
			"*Je lis un livre.* Das Buch hängt direkt am Verb.",
			"*Je parle à Lina.* Zu Lina führt eine Brücke: *à*.",
			"*Je donne un livre à Lina.* Beides zusammen, und das Buch wandert!",
		],
	},
	finalLook: "3",
	hook: "Was macht Noé mit dem Buch? Drücke weiter und achte auf die Brücke!",
	found: "Ohne Brücke: direktes Objekt. Mit *à*: indirektes Objekt.",
	pieces: [
		{
			kind: "text",
			title: "Direkt am Verb",
			text: "Das direkte Objekt steht ohne Verbindungswort hinter dem Verb. Es heißt kurz *COD*.",
			look: "1",
			chips: [[c("subject", "Je"), c("verb", "lis"), c("object", "un livre.", "was?")]],
		},
		{
			kind: "text",
			title: "Mit der Brücke à",
			text: "Das indirekte Objekt beginnt hier mit *à*. Es heißt kurz *COI*. Das Verb entscheidet, ob es die Brücke braucht.",
			look: "2",
			chips: [[c("subject", "Je"), c("verb", "parle"), c("owner", "à Lina.", "mit wem?")]],
		},
		{
			kind: "text",
			title: "Nicht wie im Deutschen",
			text: "„Auf Lina warten“ heißt *attendre Lina*, ohne Brücke. Lerne darum immer Verb und Verbindung zusammen.",
			look: "3",
			chips: [
				[c("verb", "attendre"), c("object", "Lina")],
				[c("verb", "parler"), c("owner", "à Lina")],
				[c("verb", "donner"), c("object", "un livre"), c("owner", "à Lina")],
			],
		},
	],
	rounds: [
		place(
			"boxes",
			"Direkt oder mit Brücke?",
			"Schau, wie der fette Teil angeschlossen ist. Lege den Satz ab.",
			[
				["cod", "direkt: COD", "object"],
				["coi", "mit *à*: COI", "owner"],
			],
			[
				["Je lis **un livre**.", "cod", "Zwischen *lis* und *un livre* steht nichts."],
				["Nous attendons **Noé**.", "cod", "Zwischen *attendons* und *Noé* steht nichts."],
				["Elle écrit **une carte**.", "cod", "Zwischen *écrit* und *une carte* steht nichts."],
				["Je parle **à Lina**.", "coi", "Suche die Brücke *à*."],
				["Elle écrit **à Noé**.", "coi", "Suche die Brücke *à*."],
				["Tu donnes le livre **à Zoé**.", "coi", "Suche die Brücke *à*."],
			],
			"Dreimal direkt, dreimal mit Brücke.",
		),
		shunt(
			"Der lange Satz-Zug",
			"Bringe alle vier Wagen in die richtige Reihenfolge.",
			[
				["s", "subject", "Noé"],
				["v", "verb", "donne"],
				["o", "object", "un livre"],
				["i", "owner", "à Lina"],
			],
			["s", "v", "o", "i"],
			["i", "v", "s", "o"],
			1,
			"*Noé donne un livre à Lina.* Erst die Sache, dann die Person.",
		),
		mixer(
			"Brücke bauen oder nicht?",
			"Wähle den richtigen Anschluss.",
			["0", "1", "2", "3"],
			[
				["Nous attendons", [
					["Lina", "*Attendre* braucht keine Brücke.", true],
					["à Lina", "Im Deutschen steht „auf“, im Französischen nichts."],
				], "."],
				["Tu parles", [
					["Lina", "*Parler* braucht vor der Person *à*."],
					["à Lina", "*Parler à* jemandem.", true],
				], "."],
				["Je donne la carte", [
					["Noé", "Der Empfänger braucht die Brücke."],
					["à Noé", "Die Sache direkt, die Person mit *à*.", true],
				], "."],
			],
			"Du weißt, wann die Brücke gebraucht wird.",
		),
	],
	tips: [
		"Welches kleine Wort steht vor *Lina*?",
		"Was liest die Person? Schreibe Artikel und Nomen.",
		"Wem wird das Buch gegeben? Die Brücke gehört dazu.",
	],
	slips: [
		"Das Subjekt ist *Je*.",
		"Ein direktes Objekt hätte kein *à*.",
	],
	bonus: [
		choice(
			"t1",
			"„Ich warte auf den Bus.“ Welcher Satz stimmt?",
			"J’attends le bus.",
			[
				["J’attends au bus.", "*Attendre* braucht keine Brücke."],
				["J’attends sur le bus.", "Das hieße: Ich warte oben auf dem Bus."],
			],
			"*Attendre* steht mit einem direkten Objekt (*COD*) ohne Präposition: *J’attends le bus.*",
		),
		tap(
			"b1",
			"In welchen zwei Sätzen steht ein indirektes Objekt (*COI*)? Tippe beide Sätze an.",
			[
				"Je lis un livre.",
				"Tu parles à Lina.",
				"Nous attendons Noé.",
				"Elle écrit une carte à Zoé.",
				"Il habite à Lyon.",
			],
			[1, 3],
			"In *Tu parles à Lina.* (*à Lina*) und *Elle écrit une carte à Zoé.* (*à Zoé*) steht ein indirektes Objekt (*COI*, Empfänger mit *à*); *un livre* und *Noé* sind direkte Objekte (*COD*), und *à Lyon* ist eine Ortsangabe, kein *COI*.",
		),
	],
	again: "Beispielsätze noch einmal lesen",
	jobs: [
		"Schreibe einen Satz mit *donner*. Benenne auf Deutsch alle vier Teile.",
		"Schreibe auf Französisch: „Wir warten auf Lina“ und „Wir sprechen mit Lina“. Erkläre.",
	],
	starts: ["Je donne …", "Je : Subjekt", "donne : …"],
	card: "Je donne un livre à Lina.",
};

const vouloir: StudioLesson = {
	id: "f5-vouloir-pouvoir",
	topic: "Wünschen, wollen, können",
	picture: politeShop,
	explore: {
		kind: "words",
		slots: [["Je veux", "Je voudrais"], "un livre", ["!", ", s’il vous plaît."]],
		goal: "a1 b1",
		say: "*Je voudrais …, s’il vous plaît.* So bekommst du dein Buch und ein Lächeln.",
		also: {
			"a0 b0": "*Je veux !* heißt „Ich will!“. Das klingt nach Befehl.",
			"a1 b0": "*Je voudrais* heißt „Ich möchte“. Schon besser!",
			"a0 b1": "Das „bitte“ hilft, aber „Ich will“ klingt noch hart.",
		},
	},
	finalLook: "a1 b1",
	hook: "Ich möchte ein Buch. Tausche die Wörter und beobachte das Gesicht!",
	found: "*Je voudrais* lernst du als feste, höfliche Wendung.",
	pieces: [
		{
			kind: "text",
			title: "Wollen und können",
			text: "Beide Verben funktionieren gleich. Danach steht oft ein Verb im Infinitiv: *Je veux jouer*.",
			look: "a0 b0",
			chips: [
				[c("verb", "je veux"), c("verb", "il veut"), c("verb", "nous voulons"), c("verb", "ils veulent")],
				[c("object", "je peux"), c("object", "il peut"), c("object", "nous pouvons"), c("object", "ils peuvent")],
			],
		},
		{
			kind: "text",
			title: "Du und ihr",
			text: "*Tu* hat dieselbe Form wie *je*. Bei *vous* steht wie immer *-ez*.",
			look: "a1 b1",
			chips: [
				[c("verb", "tu veux"), c("verb", "vous voulez")],
				[c("object", "tu peux"), c("object", "vous pouvez")],
			],
		},
		{
			kind: "text",
			title: "Sag, was du magst",
			text: "Mit *j’aime* und *je préfère* nennst du Vorlieben, mit *parce que* den Grund.",
			look: "a1 b1",
			chips: [[c("verb", "J’aime"), c("object", "le tennis"), c("helper", "parce que", "weil"), c("plain", "c’est amusant.")]],
		},
	],
	rounds: [
		place(
			"rows",
			"Wer kann, wer will?",
			"Lege die Form zu ihrem Subjekt.",
			[
				["jeV", "*je …* (wollen)", "verb"],
				["nousV", "*nous …* (wollen)", "verb"],
				["ilsV", "*ils …* (wollen)", "verb"],
				["ilP", "*il …* (können)", "object"],
				["nousP", "*nous …* (können)", "object"],
			],
			[
				["veux", "jeV", "Die Form mit x passt zu *je* und *tu*."],
				["voulons", "nousV", "*-ons* gehört zu *nous*, v zu *vouloir*."],
				["veulent", "ilsV", "*-ent* gehört zu *ils*."],
				["peut", "ilP", "Die Form mit t passt zu *il, elle, on*."],
				["pouvons", "nousP", "*-ons* gehört zu *nous*, p zu *pouvoir*."],
			],
			"v für *vouloir*, p für *pouvoir*: gut unterschieden.",
		),
		talk(
			"Im Buchladen",
			"Du spielst Lina. Bleib höflich!",
			"petit",
			"lina",
			[
				["Bonjour ! Vous désirez ?", [
					["Je voudrais un livre, s’il vous plaît.", "Höflicher geht es kaum.", true],
					["Je veux un livre !", "Das klingt wie ein Befehl."],
				]],
				["Vous préférez les animaux ou le sport ?", [
					["Je préfère le sport parce que j’aime le foot.", "Vorliebe und Grund, sehr gut!", true],
					["Je peux le sport.", "*Je peux* heißt „ich kann“. Hier geht es um eine Vorliebe."],
				]],
				["Voilà ! Vous voulez un sac ?", [
					["Non, merci. Au revoir, Madame !", "Freundlich abgelehnt.", true],
					["Je ne veux pas !", "Das klingt trotzig. *Non, merci* ist höflich."],
				]],
			],
			"Merci et à bientôt !",
			"Du hast dein Buch, und alle sind zufrieden.",
		),
		mark(
			"text",
			"Finde die Infinitive",
			"Nach *vouloir* und *pouvoir* steht der Infinitiv. Tippe alle vier an.",
			[
				["Tu veux", "Das ist die gebeugte Form von *vouloir*."],
				["jouer ?", "Der Infinitiv endet auf *-er*.", true],
				["Nous pouvons", "Das ist die gebeugte Form von *pouvoir*."],
				["aller", "Auch *aller* ist ein Infinitiv.", true],
				["au parc.", "Das ist ein Ort."],
				["Ils peuvent", "Das ist die gebeugte Form von *pouvoir*."],
				["venir", "Der Infinitiv endet hier auf *-ir*.", true],
				["à quinze heures.", "Das ist eine Zeitangabe."],
				["Je veux", "Das ist die gebeugte Form von *vouloir*."],
				["lire.", "Der Infinitiv endet hier auf *-re*.", true],
			],
			"*Jouer, aller, venir, lire*: Das zweite Verb bleibt, wie es ist.",
		),
	],
	tips: [
		"Welche Wendung heißt „Ich möchte“?",
		"*Pouvoir* mit der Endung für „wir“.",
		"*Vouloir* mit der stummen Endung *-ent*.",
	],
	slips: [
		"„Ich will! Gib her!“ ist nicht höflich.",
		"Das heißt: „Ich bin ein Buch.“",
	],
	bonus: [
		tap(
			"t3",
			"Welcher Satz ist falsch gebaut?",
			["Je veux jouer.", "Nous pouvons parlons.", "Ils veulent venir."],
			[1],
			"*Nous pouvons parlons.* ist falsch: Nach dem konjugierten *pouvons* steht der Infinitiv (*Nous pouvons parler.*).",
		),
		choice(
			"b1",
			"Welcher Satz drückt genau aus: „Er will spielen, aber er kann nicht kommen“?",
			"Il veut jouer, mais il ne peut pas venir.",
			[
				["Il veux jouer, mais il ne peux pas venir.", "Bei *il* enden *vouloir* und *pouvoir* auf *-t*, nicht auf *-x*."],
				["Il peut jouer, mais il ne veut pas venir.", "Hier sind „wollen“ (*vouloir*) und „können“ (*pouvoir*) vertauscht."],
			],
			"„Er will“ heißt *il veut* (mit *-t*), „er kann nicht“ *il ne peut pas* (ebenfalls *-t*), jeweils gefolgt vom Infinitiv (*jouer*, *venir*).",
		),
	],
	again: "Beispielsätze noch einmal lesen",
	jobs: [
		"Bitte höflich um einen Stift. Sage dann, was du spielen möchtest.",
		"Plane ein Treffen: Was wollen und können die anderen? Nenne einen Grund.",
	],
	starts: ["Je voudrais …", "Je veux jouer …", "Je préfère … parce que …"],
	card: "Je voudrais un livre, s’il vous plaît.",
};

export const ECHANGES = [questions, quel, negation, objets, vouloir];
