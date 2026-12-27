// Last stop, Lille: celebrating, a poem on stage, the vocabulary book,
// accents, and a small project.
import {
	accentTiles,
	birthday,
	ENTRY,
	feastTable,
	ownPoster,
	poemStage,
	wordPage,
} from "../scenes/lille";
import type { Control, StudioLesson } from "../types";
import { c, choice, mark, mixer, place, shunt, spell, tap, tune, type } from "./make";

const CAKE: Control[] = [
	{ id: "k", label: "Kerzen", stops: Array.from({ length: 13 }, (_, i) => String(i)), slider: true },
	{ id: "g", label: "Geschenke", stops: ["0", "1", "2", "3"] },
];
const fetes: StudioLesson = {
	id: "f5-fetes",
	topic: "Feste und Bräuche",
	picture: feastTable,
	explore: {
		kind: "choose",
		options: [
			{ text: "Joyeux anniversaire !", say: "Kerzen, *un gâteau* und *des cadeaux*: Lina hat Geburtstag." },
			{ text: "Joyeux Noël !", say: "*Dans la famille de Lina, on mange ensemble à Noël.* Sie essen zusammen." },
			{ text: "Tu aimes les fêtes ?", say: "Nicht jede Familie feiert dasselbe. Zoé fragt einfach nach." },
		],
	},
	finalLook: "1",
	hook: "Heute wird gefeiert! Tipp einen Satz an. Zu welchem Fest gehört er?",
	found: "Zwei Glückwünsche und eine Frage, mit der du mehr über andere erfährst.",
	pieces: [
		{
			kind: "text",
			title: "Rund um den Geburtstag",
			text: "Auf dem Kuchen brennen Kerzen. *Apporter* heißt „mitbringen“: Noé bringt ein Spiel mit.",
			look: "1",
			chips: [
				[c("object", "un gâteau", "Kuchen"), c("object", "des bougies", "Kerzen")],
				[c("object", "des cadeaux", "Geschenke")],
				[c("subject", "Noé"), c("verb", "apporte"), c("object", "un jeu.")],
			],
		},
		{
			kind: "text",
			title: "Jede Familie ist anders",
			text: "Sprich über eine bestimmte Familie, nicht über alle. *Chaque famille a ses habitudes*: Jede Familie hat ihre Gewohnheiten.",
			look: "2",
			chips: [
				[c("place", "Dans la famille de Lina,"), c("plain", "on mange ensemble.")],
				[c("place", "Dans ma famille,"), c("plain", "nous …")],
			],
		},
	],
	rounds: [
		tune(
			"Decke den Geburtstagstisch",
			"Lies den Satz. Stelle Kerzen und Geschenke passend ein.",
			CAKE,
			[5, 0],
			([k, g]) => `Kerzen: ${k} · Geschenke: ${g}`,
			[
				["Noé a onze ans.", ([k]) => k === 11, "*Onze* ist 11. Für jedes Jahr eine Kerze."],
				["Léo a neuf ans et deux cadeaux.", ([k, g]) => k === 9 && g === 2, "*Neuf* ist 9, *deux* ist 2. Was gehört wozu?"],
				["Il y a douze bougies.", ([k]) => k === 12, "*Bougies* sind Kerzen, *douze* ist 12."],
				["Il y a un cadeau et dix bougies.", ([k, g]) => k === 10 && g === 1, "*Un cadeau*: ein Geschenk. *Dix* ist 10."],
			],
			"Vier Tische gedeckt. *Joyeux anniversaire !*",
			{ picture: birthday },
		),
		place(
			"boxes",
			"Welches Fest?",
			"Lege jede Karte zum passenden Fest.",
			[
				["a", "*l’anniversaire*", "object"],
				["n", "*Noël*", "place"],
			],
			[
				["Joyeux anniversaire !", "a", "Das ist der Geburtstagswunsch."],
				["Lina a onze ans !", "a", "Ein Jahr älter wird man am Geburtstag."],
				["onze bougies sur le gâteau", "a", "Die Zahl der Kerzen zeigt das Alter."],
				["Joyeux Noël !", "n", "Das ist der Weihnachtswunsch."],
				["le 25 décembre", "n", "An diesem Tag ist Weihnachten."],
			],
			"Die Glückwünsche sitzen.",
		),
		mixer(
			"Fair vergleichen",
			"Wähle, was du wirklich weißt.",
			["0", "2", "1", "3"],
			[
				["", [
					["Toutes les familles mangent", "*Toutes les familles* sind alle. Das weißt du nicht."],
					["La famille de Lina mange", "Eine bestimmte Familie: Das stimmt.", true],
				], "ensemble à Noël."],
				["Noé", [
					["apporte", "Er bringt etwas mit.", true],
					["apportes", "Das *-es* gehört zu *tu*."],
				], "un jeu."],
				["Et toi, tu", [
					["fêtes toujours Noël", "Damit setzt du voraus, dass alle Weihnachten feiern."],
					["aimes les fêtes", "Eine offene Frage für alle.", true],
				], "?"],
			],
			"Du fragst neugierig, statt über alle zu urteilen.",
		),
	],
	tips: [
		"Suche das Wort für „Geburtstag“.",
		"Das Fest am 25. Dezember, mit zwei Punkten auf dem e.",
		"Die Geschenke: ein Wort mit *-eaux* am Ende.",
	],
	slips: [
		"Das wünschst du zu Weihnachten.",
		"Das heißt „Gute Nacht“.",
	],
	bonus: [
		choice(
			"b1",
			"Ein neues Kind in der Klasse erzählt, dass seine Familie kein Weihnachten feiert. Welche Reaktion passt zu *Chaque famille a ses habitudes*?",
			"~Interessiert fragen, welche Feste es feiert – jede Familie hat eigene Bräuche.",
			[
				["~Erklären, dass alle Familien in Frankreich gleich feiern.", "In der Lektion hast du gelernt: *Chaque famille a ses habitudes* – Bräuche unterscheiden sich von Familie zu Familie."],
				["~Das Thema sofort wechseln, weil man über Feste nicht sprechen darf.", "Über Feste darf man respektvoll sprechen – das Thema sofort abzubrechen zeigt kein Interesse."],
			],
			"*Chaque famille a ses habitudes* bedeutet „Jede Familie hat ihre Gewohnheiten“: Interessiertes Nachfragen respektiert Unterschiede, statt von einem Beispiel auf alle zu schließen.",
		),
		tap(
			"b2",
			"Lina schreibt Einladungen und Karten für zwei Feste. In zwei Zeilen steckt ein Fehler. Tippe beide an.",
			[
				"Pour son anniversaire, il a deux gâteaus.",
				"Noé apporte un jeu pour la fête.",
				"Joyeux Noël, Madame Martin !",
				"Pour Noël, je dis : Joyeux anniversaire !",
				"Sur le gâteau, il y a dix bougies.",
			],
			[0, 3],
			"*Pour son anniversaire, il a deux gâteaus.* (richtig: *deux gâteaux* mit *-x*) und *Pour Noël, je dis : Joyeux anniversaire !* (zu Weihnachten wünscht man *Joyeux Noël !*) sind falsch.",
		),
	],
	again: "Text über Feste lesen",
	jobs: [
		"Schreibe zwei Festwünsche auf Französisch. Vergleiche auf Deutsch einen Brauch mit Linas Beispiel.",
		"Erfinde ein Gespräch über eine andere Feier. Erkläre, warum du nicht von allen Familien sprichst.",
	],
	starts: ["Joyeux …", "Dans la famille de Lina, …", "Tu aimes … ?"],
	card: "Joyeux anniversaire !",
};

const comptine: StudioLesson = {
	id: "f5-comptine",
	topic: "Ein Reim auf der Bühne",
	picture: poemStage,
	explore: {
		kind: "beats",
		calls: ["Vorhang auf", "Zeile 2", "Zeile 3", "Zeile 4", "Zeile 5", "Zeile 6"],
		captions: [
			"Die Bühne ist bereit. Sprich gleich jede Zeile mit!",
			"*Bonjour, le chat.* Lina winkt der Katze.",
			"*Le chat est là.* Sie zeigt auf die Katze.",
			"*Bonjour, les amis.* Die Freunde kommen dazu.",
			"*On joue ici.* Alle spielen.",
			"*Au revoir, le chat.* Die Katze geht.",
			"*À bientôt, les amis.* Jetzt du: Sprich den ganzen Reim!",
		],
	},
	finalLook: "3",
	hook: "Vorhang auf für unseren Reim! Sprich jede Zeile mit und mach die Bewegung dazu.",
	found: "Sechs kurze Zeilen. Stimme und Bewegung helfen dir, sie zu behalten.",
	pieces: [
		{
			kind: "text",
			title: "Une comptine",
			text: "So heißt ein kurzer Kinderreim. Lies zuerst: Wer ist wo? Dann sprich langsam und im Takt.",
			look: "2",
			chips: [
				[c("subject", "Le chat"), c("verb", "est"), c("place", "là.", "da")],
				[c("subject", "On"), c("verb", "joue"), c("place", "ici.", "hier")],
			],
		},
		{
			kind: "text",
			title: "Ein Wort tauschen",
			text: "Der Bau bleibt, ein Wort wird neu. Schon hast du deinen eigenen Reim.",
			look: "1",
			chips: [
				[c("plain", "Bonjour,"), c("subject", "le chat.")],
				[c("plain", "Bonjour,"), c("object", "le chien.", "getauscht")],
			],
		},
	],
	rounds: [
		place(
			"rows",
			"Zeile und Bewegung",
			"Welche Bewegung passt zu welcher Zeile?",
			[
				["1", "*Bonjour, le chat.*", "subject"],
				["2", "*Le chat est là.*", "place"],
				["3", "*On joue ici.*", "verb"],
				["4", "*Au revoir, le chat.*", "time"],
			],
			[
				["~zur Begrüßung winken", "1", "*Bonjour* ist ein Gruß."],
				["~mit dem Finger auf die Katze zeigen", "2", "*Là* heißt „da“."],
				["~einen Ball rollen", "3", "*On joue* heißt „wir spielen“."],
				["~zum Abschied winken", "4", "*Au revoir* sagt man am Ende."],
			],
			"Jede Zeile hat ihre Bewegung.",
		),
		mixer(
			"Dein Reim mit Hund",
			"Tausche die Katze gegen einen Hund.",
			null,
			[
				["Bonjour, le", [
					["chien", "*Le chien* ist der Hund.", true],
					["cheval", "*Le cheval* ist das Pferd."],
				], "."],
				["Le chien", [
					["es", "*Es* gehört zu *tu*."],
					["est", "*Le chien est*: Er ist.", true],
				], "ici."],
				["On", [
					["joue", "*On* steht mit der Form von *il*.", true],
					["jouons", "*Jouons* gehört zu *nous*."],
				], "là."],
			],
			"Fertig ist dein eigener Dreizeiler!",
		),
		place(
			"steps",
			"Der Reim ist durcheinander",
			"Bringe die Geschichte in Ordnung: erst kommen, dann spielen, dann gehen.",
			[
				["1", "1.", "time"],
				["2", "2.", "time"],
				["3", "3.", "time"],
				["4", "4.", "time"],
			],
			[
				["Bonjour, le chat.", "1", "Die Geschichte beginnt mit einem Gruß an die Katze."],
				["On joue ici.", "2", "Gespielt wird nach dem Gruß."],
				["Au revoir, le chat.", "3", "Zuerst verabschieden sie sich von der Katze."],
				["À bientôt, les amis.", "4", "Die Freunde kommen ganz am Schluss."],
			],
			"Jetzt kannst du den Reim im Kopf mitsprechen.",
		),
	],
	tips: [
		"Schau noch einmal auf die Bühne: Wer tritt auf?",
		"Zwei Buchstaben, mit Akzent: „da“.",
		"Drei Buchstaben: „hier“.",
	],
	slips: [
		"Ein Zug und ein Flugzeug kommen im Reim nicht vor.",
		"Ein Lehrer und ein Hotel kommen im Reim nicht vor.",
	],
	bonus: [
		tap(
			"t1",
			"Welche Zeile passt in den Reim und ist richtig gebaut?",
			["Bonjour, la amie.", "Bonjour, les amis.", "Bonjour, le amis."],
			[1],
			"*Bonjour, les amis.* stimmt: In der Mehrzahl steht *les* (*la amie* müsste *l’amie* heißen, *le amis* passt nicht zur Mehrzahl).",
		),
		choice(
			"b1",
			"Im Reim folgen die Zeilen *Bonjour, le chat. / Le chat est là.* Warum reimen sich *chat* und *là* beim Vorlesen?",
			"~Das -t am Ende von chat ist stumm – beide Wörter enden hörbar auf /a/.",
			[
				["~Sie reimen sich nur auf dem Papier wegen des a – das -t spricht man mit.", "Im Französischen sind Konsonanten wie *-t* am Wortende oft stumm; sprich *chat* laut."],
				["~Das -t in chat lässt man nur im Reim ausnahmsweise weg, sonst spricht man es.", "Auch außerhalb eines Reims bleibt das *-t* am Ende von *chat* immer stumm."],
			],
			"Das *-t* am Ende von *chat* bleibt stumm; darum klingen *chat* und *là* am Zeilenende beide auf /a/ aus und bilden einen Reim.",
		),
	],
	again: "Reim noch einmal lesen",
	jobs: [
		"Trage vier Zeilen vor. Notiere zwei passende Bewegungen auf Deutsch.",
		"Schreibe einen eigenen Vierzeiler mit *chien*, *amis* und *ici*. Trage ihn vor und notiere eine Rückmeldung.",
	],
	starts: ["Bonjour, le …", "Le … est ici.", "On joue …"],
	card: "Bonjour, le chat ! Le chat est là.",
};

const lexique: StudioLesson = {
	id: "f5-lexique",
	topic: "Wörter, die bleiben",
	picture: wordPage,
	explore: {
		kind: "finds",
		spots: [
			{ id: "article", x: ENTRY.article[0], y: ENTRY.article[1], r: 38, label: "~erste Zeile", ask: "Erste Zeile:", answer: "*un livre*: Der Artikel verrät, dass es männlich ist." },
			{ id: "pluriel", x: ENTRY.pluriel[0], y: ENTRY.pluriel[1], r: 38, label: "~zweite Zeile", ask: "Zweite Zeile:", answer: "*des livres*: die Mehrzahl." },
			{ id: "phrase", x: ENTRY.phrase[0], y: ENTRY.phrase[1], r: 38, label: "~dritte Zeile", ask: "Dritte Zeile:", answer: "*Je lis un livre.* Das Wort in einem Satz." },
			{ id: "dessin", x: ENTRY.dessin[0], y: ENTRY.dessin[1], r: 72, label: "~Zeichnung", ask: "Rechts:", answer: "Ein kleines Bild. Dein Kopf merkt sich beides." },
		],
	},
	finalLook: "article pluriel phrase dessin",
	hook: "Mein Trick gegen das Vergessen! Tipp an: Was steht alles in meinem Vokabelheft?",
	found: "Vier Teile: Artikel, Mehrzahl, Beispielsatz und Bild. Nur „livre“ wäre zu wenig.",
	pieces: [
		{
			kind: "text",
			title: "So sieht ein guter Eintrag aus",
			text: "Nomen mit Artikel und Mehrzahl, Verben mit einer Musterform, Wendungen mit einem Beispiel.",
			look: "article pluriel",
			chips: [
				[c("object", "un jeu"), c("object", "des jeux", "Nomen")],
				[c("verb", "écrire"), c("verb", "nous écrivons", "Verb")],
				[c("plain", "À bientôt !", "Wendung")],
			],
		},
		{
			kind: "text",
			title: "Abdecken, erinnern, prüfen",
			text: "Decke das Französische ab und hole es aus dem Gedächtnis. Prüfe danach. Wiederhole später, vor allem die Fehler.",
			look: "phrase",
			chips: [
				[c("time", "Je cache", "abdecken"), c("time", "je cherche", "erinnern"), c("time", "je vérifie", "prüfen")],
			],
		},
	],
	rounds: [
		place(
			"boxes",
			"Eintrag prüfen",
			"Welche Einträge sind vollständig?",
			[
				["gut", "vollständig", "place"],
				["fehlt", "da fehlt etwas", "time"],
			],
			[
				["une pomme – des pommes", "gut", "Artikel und Mehrzahl sind da."],
				["un jeu – des jeux", "gut", "Artikel und Mehrzahl sind da."],
				["prendre – nous prenons", "gut", "Verb mit Musterform."],
				["cahier", "fehlt", "Wo sind Artikel und Mehrzahl?"],
				["table – tables", "fehlt", "Männlich oder weiblich? Der Artikel fehlt."],
				["~nur „spielen“", "fehlt", "Das französische Wort fehlt."],
			],
			"Dein Blick für gute Einträge ist geschärft.",
		),
		place(
			"steps",
			"Übe wie ein Profi",
			"Bringe die Schritte in die Reihenfolge.",
			[
				["1", "1.", "time"],
				["2", "2.", "time"],
				["3", "3.", "time"],
				["4", "4.", "time"],
			],
			[
				["~Französisch abdecken", "1", "Sonst liest du nur ab."],
				["~aus dem Gedächtnis sagen", "2", "Das geht erst, wenn das Wort abgedeckt ist."],
				["~aufdecken und prüfen", "3", "Prüfen kommt nach dem Erinnern."],
				["~an einem anderen Tag wiederholen", "4", "Der Abstand macht das Wort haltbar."],
			],
			"Mit diesem Ablauf bleiben die Wörter.",
		),
		mixer(
			"Fülle dein Heft",
			"Ergänze die Einträge.",
			null,
			[
				["un cahier –", [
					["des cahiers", "Mehrzahl mit *des* und s.", true],
					["les cahier", "Es fehlt das s."],
				], ""],
				["écrire – nous", [
					["écrions", "In der Mehrzahl steckt ein v."],
					["écrivons", "Mit v im Stamm.", true],
				], ""],
				["un jeu –", [
					["des jeux", "*-eu* bekommt ein x.", true],
					["des jeus", "Dieses Wort bildet die Mehrzahl mit x."],
				], ""],
			],
			"Drei Einträge, die etwas taugen.",
		),
	],
	tips: [
		"Was verrät dir männlich und weiblich, eins und viele?",
		"Hänge den Buchstaben für die Mehrzahl an.",
		"Im Stamm steckt ein v.",
	],
	slips: [
		"Dann weißt du nicht, ob *un* oder *une* dazugehört.",
		"Eine Farbe allein sagt nichts über das Wort.",
	],
	bonus: [
		choice(
			"t1",
			"Du hast zwanzig Wörter dreimal durchgelesen. Morgen ist ein Test. Was hilft jetzt am meisten?",
			"~abdecken und aus dem Kopf aufsagen",
			[
				["~ein viertes Mal durchlesen", "Lesen fühlt sich leicht an, prüft aber nichts."],
				["~die Wörter bunt anmalen", "Das sieht schön aus, holt aber nichts aus dem Gedächtnis."],
			],
			"Abdecken und aus dem Kopf erinnern (*Je cache, je cherche, je vérifie*) zeigt sofort, welche Wörter wirklich sitzen.",
		),
		tap(
			"t3",
			"Welche Wörter gehören in die Gruppe „Schule“? Tippe alle an.",
			["un cahier", "un avion", "un stylo", "une banane", "la classe"],
			[0, 2, 4],
			"*Un cahier*, *un stylo* und *la classe* gehören zur Gruppe „Schule“ (*un avion* ist ein Flugzeug, *une banane* eine Banane).",
		),
	],
	again: "Heftseite noch einmal lesen",
	jobs: [
		"Schreibe drei Einträge: ein Nomen, ein Verb und eine Wendung.",
		"Plane fünf Minuten Üben für drei eigene Wörter. Beschreibe die Schritte und schreibe einen Beispielsatz.",
	],
	starts: ["un … – des …", "Nous …", "Je …"],
	card: "Je cache, je cherche, je vérifie !",
};

const E = ["e", "é", "è", "ê"];
const ACCENTS: Control[] = [
	{ id: "a", label: "Schule", stops: E.map((e) => `${e}cole`) },
	{ id: "b", label: "Vater", stops: E.map((e) => `p${e}re`) },
	{ id: "c", label: "Fest", stops: E.map((e) => `f${e}te`) },
];
const accents: StudioLesson = {
	id: "f5-accents",
	topic: "Akzente und Satzbau",
	picture: accentTiles,
	explore: {
		kind: "tune",
		controls: ACCENTS,
		start: [0, 0, 0],
		read: (s) => {
			const right = s.filter((stop, i) => stop === i + 1).length;
			return right === 3
				? "*école, père, fête*: alle drei richtig!"
				: `${right} von 3 Wörtern richtig geschrieben`;
		},
		goal: (s) => s.every((stop, i) => stop === i + 1),
	},
	finalLook: "a1 b2 c3",
	hook: "Der Drucker hat die Akzente verschluckt! Welches e gehört in welches Wort?",
	found: "Drei Wörter, drei verschiedene e. Das Bild taucht erst auf, wenn der Akzent stimmt.",
	pieces: [
		{
			kind: "text",
			title: "Drei Akzente und ein Häkchen",
			text: "Der Akzent gehört zum Wort wie jeder andere Buchstabe. Das ç klingt wie ein scharfes s.",
			look: "a1 b2 c3",
			chips: [
				[c("object", "école", "é"), c("object", "père", "è"), c("object", "fête", "ê")],
				[c("verb", "Noël", "ë"), c("verb", "français", "ç")],
			],
		},
		{
			kind: "text",
			title: "Ein Strich ändert den Sinn",
			text: "*A* kommt von *avoir*, *à* ist ein Ort oder eine Richtung. *Ou* heißt „oder“, *où* heißt „wo“.",
			look: "a1 b2 c3",
			chips: [
				[c("subject", "Il"), c("verb", "a", "hat"), c("object", "un livre.")],
				[c("subject", "Il"), c("verb", "habite"), c("helper", "à", "in"), c("place", "Lyon.")],
				[c("object", "du pain"), c("helper", "ou", "oder"), c("object", "une pomme")],
			],
		},
		{
			kind: "text",
			title: "Morgen lese ich",
			text: "Im Deutschen rutscht „ich“ hinter das Verb. Im Französischen bleibt *je* vorn.",
			look: "a1 b2 c3",
			chips: [
				[c("time", "Demain,"), c("subject", "je"), c("verb", "lis"), c("object", "un livre.")],
				[c("time", "~Morgen"), c("verb", "~lese"), c("subject", "~ich"), c("object", "~ein Buch.")],
			],
		},
	],
	rounds: [
		mark(
			"letters",
			"Finde alle Akzente",
			"Tippe jeden Buchstaben mit einem Zeichen an.",
			spell([
				["[é]cole", "Das é in *école*.", "Hier ist kein Zeichen."],
				["p[è]re", "Das è in *père*.", "Hier ist kein Zeichen."],
				["No[ë]l", "Das ë mit zwei Punkten.", "Hier ist kein Zeichen."],
				["fran[ç]ais", "Das ç mit dem Häkchen.", "Hier ist kein Zeichen."],
				["o[ù]", "Das ù: Es unterscheidet „wo“ von „oder“.", "Hier ist kein Zeichen."],
			]),
			"Fünf Zeichen gefunden. Keins davon ist Schmuck.",
		),
		mixer(
			"Mit oder ohne?",
			"Entscheide nach dem Sinn.",
			null,
			[
				["Zoé", [
					["à", "Mit Akzent heißt es „in“ oder „nach“."],
					["a", "Von *avoir*: Sie hat.", true],
				], "un chien."],
				["Tu habites", [
					["où", "„Wo?“ mit Akzent.", true],
					["ou", "Ohne Akzent heißt es „oder“."],
				], "?"],
				["Une pomme", [
					["où", "Mit Akzent heißt es „wo“."],
					["ou", "„Oder“ ohne Akzent.", true],
				], "une orange ?"],
			],
			"Kleiner Strich, große Wirkung.",
		),
		shunt(
			"Der Morgen-Zug",
			"Kupple zwei verschiedene Züge. Vorsicht, hier gilt nicht der deutsche Satzbau!",
			[
				["s", "subject", "je", "Je"],
				["v", "verb", "lis"],
				["o", "object", "un livre"],
				["t", "time", "demain", "Demain,"],
			],
			["s", "v", "o"],
			["v", "s", "o", "t"],
			2,
			"*Demain* steht vorne oder hinten, aber *je lis* bleibt zusammen.",
		),
	],
	tips: [
		"Bleibt *je* vor dem Verb, auch nach *demain*?",
		"„Er hat“: eine Form von *avoir*.",
		"„In Lyon“: das kleine Wort mit Akzent.",
	],
	slips: [
		"So baust du den Satz im Deutschen.",
		"Hier fehlt das Verb.",
	],
	bonus: [
		type(
			"t1",
			"Schreibe das Wort mit dem richtigen Zeichen: *Je parle fran_ais.*",
			["français"],
			"In *français* sorgt das *ç* (Cédille) vor *a* für ein scharfes s.",
		),
		tap(
			"t3",
			"In welchen Sätzen fehlt ein Akzent? Tippe alle an.",
			["Il habite a Paris.", "Elle a un chat.", "Ou est la gare ?", "Du pain ou une pomme ?"],
			[0, 2],
			"In *Il habite a Paris.* (richtig: *à Paris*) und *Ou est la gare ?* (richtig: *Où est la gare ?*) fehlt jeweils der Gravis-Akzent; *a* („hat“) und *ou* („oder“) stehen richtig ohne Akzent.",
		),
	],
	again: "Sätze mit Akzenten lesen",
	jobs: [
		"Tippe *école, père, Noël, français*. Schreibe einen Satz mit *a* und einen mit *à*.",
		"Vergleiche „Morgen lese ich ein Buch“ mit dem Französischen. Schreibe einen neuen Satz mit *demain*.",
	],
	starts: ["Il a …", "Il habite à …", "Demain, …"],
	card: "École, père, fête, Noël !",
};

const projet: StudioLesson = {
	id: "f5-projet",
	topic: "Dein eigenes Projekt",
	picture: ownPoster,
	explore: {
		kind: "beats",
		calls: ["Titel", "Bild", "Satz", "Plan", "Quelle"],
		captions: [
			"Ein leeres Plakat. Was kommt zuerst?",
			"*Bonjour de Paris !* Ein Titel macht neugierig.",
			"Ein Bild, das zum Thema passt: *la tour Eiffel*.",
			"*Paris est sur la Seine.* Ein kurzer Satz, den du sicher kannst.",
			"*Nous allons voir la tour.* Hier hilft dir das *futur proche*.",
			"Und das Wichtigste: Woher weißt du das? Von wann ist es?",
		],
	},
	finalLook: "5",
	hook: "Letzte Station! Wir bauen ein Plakat über Paris. Drück auf „Titel“.",
	found: "Titel, Bild, kurze Sätze und eine Quelle: Mehr braucht ein gutes Plakat nicht.",
	pieces: [
		{
			kind: "text",
			title: "Kurz und sicher",
			text: "Nimm Sätze, die du schon kannst. Drei richtige Sätze sind besser als zehn abgeschriebene.",
			look: "3",
			chips: [
				[c("place", "Paris"), c("verb", "est"), c("place", "en France.")],
				[c("subject", "Nous"), c("helper", "allons"), c("verb", "voir"), c("object", "la tour Eiffel.")],
			],
		},
		{
			kind: "text",
			title: "Prüfe die Quelle",
			text: "Wer hat das geschrieben und wann? Suche mit einer erwachsenen Person. Fotos von anderen zeigst du nur, wenn sie zustimmen.",
			look: "5",
			chips: [[c("plain", "le titre"), c("place", "le lieu", "Ort"), c("time", "la date"), c("helper", "la source", "Quelle")]],
		},
		{
			kind: "text",
			title: "Schau zurück",
			text: "Was ist dir gut gelungen? Was übst du als Nächstes? Zwei ehrliche Sätze reichen.",
			look: "5",
		},
	],
	rounds: [
		place(
			"steps",
			"Dein Projektplan",
			"Bringe die Schritte in eine gute Reihenfolge.",
			[
				["1", "1.", "time"],
				["2", "2.", "time"],
				["3", "3.", "time"],
				["4", "4.", "time"],
			],
			[
				["~ein Thema wählen", "1", "Ohne Thema weißt du nicht, was du suchst."],
				["~Quellen suchen und prüfen", "2", "Erst sicher wissen, dann schreiben."],
				["~Sätze und Bild gestalten", "3", "Dafür brauchst du geprüfte Angaben."],
				["~zeigen und nachfragen, was gut war", "4", "Das geht erst, wenn das Plakat fertig ist."],
			],
			"Ein Plan, der auch in anderen Fächern hilft.",
		),
		place(
			"boxes",
			"Kann ich das glauben?",
			"Welche Angaben darfst du auf dein Plakat schreiben?",
			[
				["ja", "geprüft", "place"],
				["nein", "erst nachsehen", "time"],
			],
			[
				["Paris est sur la Seine.", "ja", "Das zeigt jede Landkarte."],
				["La tour Eiffel est à Paris.", "ja", "Das hast du in dieser App gelernt und kannst es nachschlagen."],
				["~auf der Seite des Museums, Stand dieses Jahr", "ja", "Herausgeber und Datum sind bekannt."],
				["~Irgendwer hat das im Chat geschrieben.", "nein", "Wer ist „irgendwer“?"],
				["~ein Foto ohne Datum und Namen", "nein", "Von wann und von wem ist es?"],
				["~ein geratener Termin", "nein", "Ein Termin muss aus einer Quelle stammen."],
			],
			"Du prüfst erst und schreibst dann. Stark!",
		),
		mixer(
			"Texte für das Plakat",
			"Baue drei Sätze, die stimmen.",
			["1", "2", "3", "4"],
			[
				["Paris est", [
					["à France", "Bei *la France* heißt es *en*."],
					["en France", "*En* bei weiblichen Ländern.", true],
				], "."],
				["Paris est sur", [
					["la Seine", "Der Fluss durch Paris.", true],
					["le Rhône", "Dieser Fluss fließt durch Lyon."],
				], "."],
				["Nous allons", [
					["voyons", "Nach *allons* steht der Infinitiv."],
					["voir", "*Allons* und Infinitiv.", true],
				], "la tour Eiffel."],
			],
			"Drei Sätze, die auf jedes Paris-Plakat passen.",
		),
	],
	tips: [
		"Woher kommt die Angabe, und von wann ist sie?",
		"Schau auf den Titel des Plakats.",
		"Der Fluss steht im ersten Satz des Plakats.",
	],
	slips: [
		"Die Farbe sagt nichts darüber, ob etwas stimmt.",
		"Erfundene Termine führen andere in die Irre.",
	],
	bonus: [
		choice(
			"t1",
			"Du findest ein tolles Foto von einem fremden Kind in Paris. Darf es auf dein Plakat im Internet?",
			"~Nein, nicht ohne Erlaubnis.",
			[
				["~Ja, es ist ja ein schönes Foto.", "Jeder Mensch darf mitentscheiden, wo sein Bild erscheint."],
				["~Ja, wenn ich es kleiner mache.", "Die Größe ändert daran nichts."],
			],
			"Fotos von anderen Personen darfst du nur mit ihrer Erlaubnis zeigen – eine eigene Zeichnung ist die einfachste Lösung.",
		),
		choice(
			"b1",
			"Für dein Frankreich-Plakat findest du im Internet einen langen französischen Text mit vielen unbekannten Wörtern. Wie gehst du vor?",
			"~Du prüfst Quelle und Datum mit einem Erwachsenen und schreibst wenige eigene, sichere Sätze.",
			[
				["~Du übernimmst zehn schwierige Sätze wörtlich aus dem Text, damit das Plakat länger wirkt.", "Drei eigene, sichere Sätze sind besser als zehn abgeschriebene, die du nicht verstehst."],
				["~Du lässt Quelle und Datum ganz weg, weil der lange Text ja öffentlich im Internet steht.", "Gerade bei aktuellen Angaben im Internet musst du Quelle und Datum prüfen und nennen."],
			],
			"Ein gutes Projekt verbindet geprüfte Angaben (Ort, Datum, Quelle mit einem Erwachsenen) mit kurzen, eigenen Sätzen, die du selbst sicher beherrschst.",
		),
	],
	again: "Projekttext noch einmal lesen",
	jobs: [
		"Gestalte auf Papier ein kleines Paris-Plakat. Schreibe hier drei Sätze und eine Bildunterschrift.",
		"Wähle mit einer erwachsenen Person ein aktuelles Ereignis in Frankreich. Notiere Quelle, Datum und Ort und schreibe zwei Sätze.",
	],
	starts: ["Paris est …", "Nous allons voir …", "Source : …"],
	card: "Bonjour de Paris ! Merci et à bientôt !",
};

export const OUTILS = [fetes, comptine, lexique, accents, projet];
