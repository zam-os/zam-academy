// Seventh stop, Rennes: listening, reading a poster, passing information on
// and writing a message that fits its reader.
import {
	clubPoster,
	passItOn,
	POSTER,
	shoppingList,
	twoReaders,
	voiceMessage,
} from "../scenes/rennes";
import type { StudioLesson } from "../types";
import { c, choice, mark, mixer, place, spot, talk, tap, type } from "./make";

const ecouterMoi: StudioLesson = {
	id: "f5-ecouter-moi",
	topic: "Hören: Wer spricht?",
	picture: voiceMessage,
	explore: {
		kind: "beats",
		calls: ["Erstes Hören", "Zweites Hören", "Drittes Hören"],
		captions: [
			"Eine Sprachnachricht! Was willst du zuerst wissen?",
			"*Salut ! Je m’appelle Léo.* Aha, ein Kind stellt sich vor. Mehr brauchst du noch nicht.",
			"*J’ai neuf ans. J’habite à Toulouse.* Jetzt notierst du Name, Alter und Ort.",
			"Noch einmal hören und vergleichen: Stimmt jede Notiz?",
		],
	},
	finalLook: "3",
	hook: "Psst, eine Sprachnachricht! Drück auf „Erstes Hören“ und achte nur darauf: Wer spricht?",
	found: "Dreimal hören, dreimal ein anderer Auftrag. So musst du nie alles auf einmal verstehen.",
	pieces: [
		{
			kind: "text",
			title: "Dreimal hören",
			text: "Beim ersten Mal: Wer spricht, worum geht es? Beim zweiten Mal: Einzelheiten. Beim dritten Mal: Notizen prüfen.",
			look: "2",
			chips: [
				[c("time", "1."), c("plain", "Qui ?", "wer?")],
				[c("time", "2."), c("plain", "Quel âge ? Où ?", "Einzelheiten")],
				[c("time", "3."), c("plain", "~vergleichen")],
			],
		},
		{
			kind: "text",
			title: "Notieren, nicht mitschreiben",
			text: "Stichwörter reichen: Name, Zahl, Ort. Unbekannte Wörter lässt du einfach vorbeiziehen.",
			look: "3",
			chips: [[c("subject", "Léo"), c("time", "9"), c("place", "Toulouse")]],
		},
		{
			kind: "listen",
			title: "Jetzt hörst du",
			text: "Lina und Noé kommen vor. Höre erst zu, ohne mitzulesen. Notiere beim zweiten Mal Name, Alter und Ort.",
		},
	],
	rounds: [
		place(
			"steps",
			"Dein Hörplan",
			"Was machst du beim ersten, zweiten und dritten Hören?",
			[
				["1", "1. Hören", "time"],
				["2", "2. Hören", "time"],
				["3", "3. Hören", "time"],
			],
			[
				["~Wer spricht mit wem?", "1", "Damit fängst du an: ein Überblick."],
				["~Alter und Wohnort notieren", "2", "Einzelheiten kommen nach dem Überblick."],
				["~Notizen vergleichen", "3", "Prüfen kannst du erst, wenn etwas dasteht."],
			],
			"Mit diesem Plan verstehst du jede Vorstellung.",
		),
		place(
			"rows",
			"Notizzettel zuordnen",
			"Léo sagt vier Sätze. Welche Notiz gehört dazu?",
			[
				["nom", "*Je m’appelle Léo.*", "subject"],
				["age", "*J’ai neuf ans.*", "time"],
				["ort", "*J’habite à Toulouse.*", "place"],
				["tier", "*J’ai un chien.*", "object"],
			],
			[
				["~Name", "nom", "*Je m’appelle* heißt „ich heiße“."],
				["~Alter", "age", "*Ans* sind die Jahre."],
				["~Wohnort", "ort", "*J’habite* heißt „ich wohne“."],
				["~Haustier", "tier", "*Un chien* ist ein Hund."],
			],
			"Aus vier Sätzen werden vier kurze Notizen.",
		),
		mark(
			"text",
			"Nur das Wichtige",
			"Tippe die vier Wörter an, die auf den Notizzettel gehören.",
			[
				["Bonjour !", "Ein Gruß ist keine Angabe zur Person."],
				["Je m’appelle", "Das leitet den Namen nur ein."],
				["Zoé.", "Der Name gehört auf den Zettel.", true],
				["J’ai", "Das leitet das Alter nur ein."],
				["dix", "Die Zahl verrät das Alter.", true],
				["ans.", "Das Wort „Jahre“ musst du nicht notieren."],
				["J’habite à", "Das leitet den Wohnort nur ein."],
				["Lille.", "Der Wohnort gehört dazu.", true],
				["J’aime", "Das leitet das Hobby nur ein."],
				["le tennis.", "Das Hobby ist eine Angabe.", true],
			],
			"Vier Wörter statt vier Sätze: So geht Notieren.",
		),
	],
	tips: [
		"Lina nennt ihre Stadt. Noé wohnt woanders.",
		"Schreibe die Zahl als Wort. Sie steht vor *ans*.",
		"Der Name beginnt mit M.",
	],
	slips: [
		"Dort wohnt Noé, nicht Lina.",
		"Diese Stadt kommt im Text nicht vor.",
	],
	transfer: [
		choice(
			"t1",
			"Du verstehst beim ersten Hören ein Wort nicht. Was tust du?",
			"~weiter zuhören und auf das Thema achten",
			[
				["~sofort im Wörterbuch suchen", "Dann verpasst du den Rest."],
				["~aufhören", "Der Rest hilft dir oft, das Wort zu erraten."],
			],
			"Der Überblick kommt zuerst. Einzelheiten holst du beim zweiten Hören.",
		),
		tap(
			"t2",
			"*Elle s’appelle Emma. Elle a onze ans. Elle habite à Nice.* Welche Notiz passt?",
			["~Emma, 12, Nice", "~Emma, 11, Nice", "~Emma, 11, Lyon"],
			[1],
			"*Onze* ist 11, und sie wohnt in Nizza: *Nice*.",
		),
		type(
			"t3",
			"Du hörst: *Mon ami a douze ans.* Notiere das Alter als Ziffer.",
			["12"],
			"*Douze* ist 12.",
		),
	],
	again: "Vorstellung noch einmal hören",
	jobs: [
		"Höre ohne Text. Notiere drei Angaben zu Lina und sprich sie laut.",
		"Lass jemanden eine erfundene Person vorstellen. Notiere drei Angaben und erkläre, wie du zugehört hast.",
	],
	starts: ["Lina a …", "Elle habite …", "Elle a un …"],
	card: "Qui parle ? C’est Léo !",
};

const ecouterCourses: StudioLesson = {
	id: "f5-ecouter-courses",
	topic: "Hören: Einkaufsliste",
	picture: shoppingList,
	explore: {
		kind: "words",
		slots: ["Pour les courses :", ["deux", "trois", "quatre"], ["pommes", "bananes", "oranges"], "et une baguette."],
		goal: "a1 b1",
		say: "*Trois bananes et une baguette.* Zahl und Ware stehen nebeneinander, im Satz und auf der Liste.",
		also: {
			"a0 b0": "Zwei Äpfel und ein Baguette. Gesucht sind Bananen.",
			"a1 b0": "Drei stimmt! Aber auf der Liste stehen Äpfel.",
			"a2 b0": "Vier Äpfel und ein Baguette. Gesucht sind Bananen.",
			"a0 b1": "Bananen, gut! Aber es sind nur zwei.",
			"a2 b1": "Bananen, gut! Aber es sind schon vier.",
			"a0 b2": "Zwei Orangen und ein Baguette. Gesucht sind Bananen.",
			"a1 b2": "Drei stimmt! Aber auf der Liste stehen Orangen.",
			"a2 b2": "Vier Orangen und ein Baguette. Gesucht sind Bananen.",
		},
	},
	finalLook: "a1 b1",
	hook: "Ich brauche drei Bananen und ein Baguette. Tausche Zahl und Ware, bis die Liste stimmt!",
	found: "Die Zahl allein nützt nichts. Notiere immer Ware und Menge zusammen.",
	pieces: [
		{
			kind: "text",
			title: "Zwei Spalten",
			text: "Lege vor dem Hören eine Liste an: links *le produit*, rechts *la quantité*, die Menge. Dann vertauschst du nichts.",
			look: "a0 b0",
			chips: [
				[c("object", "pommes"), c("time", "2")],
				[c("object", "baguette"), c("time", "1")],
			],
		},
		{
			kind: "text",
			title: "Der Nachtrag",
			text: "*Aussi* heißt „auch“. Hörst du *aussi* oder *et*, kommt noch etwas dazu. Schreibe es in eine neue Zeile.",
			look: "a2 b2",
			chips: [[c("verb", "Je voudrais"), c("helper", "aussi", "auch"), c("object", "un peu de pain.")]],
		},
		{
			kind: "listen",
			title: "Jetzt hörst du",
			text: "Zeichne zwei Spalten auf Papier. Höre erst zu, ohne mitzulesen, und fülle die Liste.",
		},
	],
	rounds: [
		place(
			"rows",
			"Korb eins, zwei, drei",
			"Lies die Bestellung und lege die Menge an die Ware: *Je voudrais quatre oranges, deux baguettes et une banane.*",
			[
				["o", "*les oranges*", "object"],
				["b", "*les baguettes*", "object"],
				["n", "*la banane*", "object"],
			],
			[
				["4", "o", "*Quatre* steht vor *oranges*."],
				["2", "b", "*Deux* steht vor *baguettes*."],
				["1", "n", "*Une* steht vor *banane*."],
			],
			"Jede Zahl liegt bei ihrer Ware.",
		),
		mark(
			"text",
			"Finde den Nachtrag",
			"Zwei Teile kommen nachträglich dazu. Tippe sie an.",
			[
				["Bonjour, Noé.", "Das ist der Gruß."],
				["Deux pommes", "Das gehört zur ersten Liste."],
				["et trois bananes.", "Das gehört noch zur ersten Liste."],
				["Je voudrais aussi", "Dieses Signal kündigt etwas Neues an, ist aber keine Ware."],
				["un peu de pain", "Nach *aussi*: etwas Brot kommt dazu.", true],
				["et un jus d’orange.", "Nach *aussi*: ein Orangensaft kommt dazu.", true],
				["Merci !", "Das ist der Dank."],
			],
			"*Aussi* ist dein Signal: Achtung, da kommt noch etwas!",
		),
		mixer(
			"Schreib die Liste ins Reine",
			"Der Zettel sagt: 3 Äpfel, 1 Baguette, etwas Brot.",
			null,
			[
				["Je voudrais", [
					["trois pommes", "Drei Äpfel, wie auf dem Zettel.", true],
					["trois livres", "*Livres* sind Bücher."],
				], ","],
				["", [
					["deux baguettes", "Auf dem Zettel steht 1."],
					["une baguette", "Ein Baguette, genau.", true],
				], ""],
				["et", [
					["un peu de pain", "*Un peu de* heißt „etwas“.", true],
					["beaucoup de pain", "*Beaucoup de* heißt „viel“."],
				], "."],
			],
			"Bitte einpacken: Die Bestellung ist komplett.",
		),
	],
	tips: [
		"Achte auf die Zahl direkt vor *bananes*.",
		"Die Zahl steht direkt vor *pommes*.",
		"Es ist nur ein Stück, und das Wort ist weiblich.",
	],
	slips: [
		"Diese Zahl gehört zu *pommes*.",
		"*Une* gehört zu *baguette*.",
	],
	transfer: [
		type(
			"t1",
			"Du hörst: *Six œufs, deux baguettes et cinq pommes.* Wie viele Äpfel? Schreibe die Ziffer.",
			["5"],
			"*Cinq pommes*: fünf Äpfel. Die Zahl steht direkt vor der Ware.",
		),
		choice(
			"t2",
			"Am Ende hörst du: *Et aussi trois bananes !* Was machst du mit deiner Liste?",
			"~eine neue Zeile ergänzen",
			[
				["~alles durchstreichen", "Die anderen Waren bleiben auf der Liste."],
				["~nichts, die Liste ist fertig", "*Aussi* heißt „auch“: Es kommt etwas dazu."],
			],
			"Nach *aussi* wird die Liste länger.",
		),
		tap(
			"t3",
			"Welche Wörter nennen eine Menge? Tippe alle an.",
			["trois", "pommes", "un peu de", "merci", "beaucoup de"],
			[0, 2, 4],
			"Zahlen, *un peu de* und *beaucoup de* sagen, wie viel.",
		),
	],
	again: "Einkaufsliste noch einmal hören",
	jobs: [
		"Höre ohne Text. Schreibe die Liste mit den drei gezählten Waren.",
		"Lass dir eine neue Liste mit Nachtrag vorlesen. Notiere sie und erkläre dein Vorgehen.",
	],
	starts: ["Deux …", "Trois …", "Une …"],
	card: "Trois bananes et une baguette !",
};

const affiche: StudioLesson = {
	id: "f5-affiche",
	topic: "Ein Plakat lesen",
	picture: clubPoster,
	explore: {
		kind: "finds",
		spots: [
			{ id: "quoi", x: POSTER.quoi[0], y: POSTER.quoi[1], r: 62, label: "~Schläger und Ball", ask: "Was?", answer: "Schläger, Ball und *club de tennis*: Es geht um Sport." },
			{ id: "jour", x: POSTER.jour[0], y: POSTER.jour[1], r: 32, label: "~Kalenderblatt", ask: "Welcher Tag?", answer: "*Samedi 6 juin*: Samstag, 6. Juni." },
			{ id: "heure", x: POSTER.heure[0], y: POSTER.heure[1], r: 32, label: "~Uhr", ask: "Wie lange?", answer: "*De 15 h à 16 h*: von 15 bis 16 Uhr." },
			{ id: "lieu", x: POSTER.lieu[0], y: POSTER.lieu[1], r: 32, label: "~Baum", ask: "Wo?", answer: "*Au parc*: im Park." },
			{ id: "prix", x: POSTER.prix[0], y: POSTER.prix[1], r: 52, label: "~Münze", ask: "Preis?", answer: "*Prix : 2 €*." },
		],
	},
	finalLook: "quoi",
	hook: "Schau, ein Plakat! Du verstehst mehr, als du denkst. Tipp die Bilder an.",
	found: "Bilder und Zahlen verraten fast alles, noch bevor du einen Satz liest.",
	pieces: [
		{
			kind: "text",
			title: "Erst Bild und Titel, dann Zahlen",
			text: "Das Bild nennt das Thema. Danach suchst du Tag, Uhrzeit, Ort und Preis. *De … à …* heißt „von … bis …“.",
			look: "heure",
			chips: [
				[c("helper", "de"), c("time", "15 h"), c("helper", "à"), c("time", "16 h")],
				[c("plain", "Prix :", "Preis"), c("time", "2 €")],
			],
		},
		{
			kind: "text",
			title: "Wörter erraten",
			text: "Manche Wörter kennst du schon aus dem Deutschen oder Englischen. Prüfe am Bild, ob deine Vermutung passt.",
			look: "quoi",
			chips: [[c("object", "le tennis"), c("object", "l’orange"), c("object", "le club"), c("object", "la pause")]],
		},
	],
	rounds: [
		spot(
			"Antworten finden",
			"Léo fragt dich etwas. Tipp die Stelle auf dem Plakat an.",
			"0",
			[
				["quoi", POSTER.quoi[0], POSTER.quoi[1], "~Schläger und Ball", 62],
				["jour", POSTER.jour[0], POSTER.jour[1], "~Kalenderblatt", 32],
				["heure", POSTER.heure[0], POSTER.heure[1], "~Uhr", 32],
				["lieu", POSTER.lieu[0], POSTER.lieu[1], "~Baum", 32],
				["prix", POSTER.prix[0], POSTER.prix[1], "~Münze", 52],
			],
			[
				["C’est où ?", "lieu", "*Où* fragt nach dem Ort."],
				["C’est combien ?", "prix", "*Combien* fragt hier nach dem Preis."],
				["C’est à quelle heure ?", "heure", "*Heure* ist die Uhrzeit."],
				["C’est quel jour ?", "jour", "*Jour* ist der Tag."],
				["C’est quel sport ?", "quoi", "*Sport* kennst du schon. Welches Bild zeigt es?"],
			],
			"Fünf Fragen, fünf Treffer. Léo kommt mit!",
		),
		place(
			"boxes",
			"Steht das auf dem Plakat?",
			"Was weißt du sicher, was nicht?",
			[
				["ja", "steht da", "place"],
				["nein", "steht nicht da", "time"],
			],
			[
				["~Der Club ist im Juni.", "ja", "Schau auf das Datum."],
				["~Es dauert eine Stunde.", "ja", "Von 15 bis 16 Uhr: Rechne nach."],
				["~Es kostet zwei Euro.", "ja", "Schau auf die Münze."],
				["~Es gibt einen Pokal.", "nein", "Von einem Preis zum Gewinnen steht nichts da."],
				["~Du brauchst einen eigenen Schläger.", "nein", "Der Schläger auf dem Bild zeigt nur das Thema."],
				["~Der Club ist jeden Samstag.", "nein", "Es steht nur ein einziger Tag da."],
			],
			"Du trennst sauber, was dasteht und was man nur vermutet.",
		),
		mixer(
			"Mach ein neues Plakat",
			"Für den Zeichenclub: Sonntag, 10 bis 11 Uhr, Schule, 1 €.",
			null,
			[
				["Club de dessin,", [
					["dimanche", "*Dimanche* ist Sonntag.", true],
					["samedi", "*Samedi* ist Samstag."],
				], "7 juin"],
				["de 10 h", [
					["de", "*De* steht am Anfang der Zeitspanne."],
					["à", "*De … à …*: von … bis …", true],
				], "11 h"],
				["", [
					["à l’école", "In der Schule.", true],
					["au parc", "Das wäre im Park."],
				], ", prix : 1 €"],
			],
			"*Dessin* heißt „Zeichnen“. Dein Plakat kann hängen!",
		),
	],
	tips: [
		"Suche den Baum auf dem Plakat.",
		"Schau auf die Münze.",
		"Der Tag steht vor dem Datum.",
	],
	slips: [
		"Ein Bahnhof kommt nicht vor.",
		"Ein Hotel kommt nicht vor.",
	],
	transfer: [
		choice(
			"t1",
			"Auf einem Plakat siehst du ein Bild mit Noten und *CONCERT, vendredi, 18 h*. Worum geht es?",
			"~um Musik am Freitagabend",
			[
				["~um Sport am Freitag", "Noten und *concert* zeigen ein anderes Thema."],
				["~um Musik am Samstag", "*Vendredi* ist Freitag."],
			],
			"*Concert* und die Noten passen zusammen. *Vendredi* ist Freitag.",
		),
		type(
			"t2",
			"*De 14 h à 17 h*: Wie viele Stunden dauert das? Schreibe die Ziffer.",
			["3"],
			"Von 14 bis 17 Uhr sind es drei Stunden.",
		),
		tap(
			"t3",
			"Welche Angaben fehlen auf diesem Plakat? *Club de foot, samedi, au stade*",
			["~Tag", "~Uhrzeit", "~Ort", "~Preis"],
			[1, 3],
			"Wann genau es losgeht und was es kostet, steht nicht da.",
		),
	],
	again: "Plakat noch einmal lesen",
	jobs: [
		"Notiere Thema, Tag, Uhrzeit und Ort des Plakats auf Französisch.",
		"Gestalte auf Papier ein eigenes Plakat. Schreibe den Text hier und erkläre, was dein Bild verrät.",
	],
	starts: ["Club de …", "Samedi …", "Au …"],
	card: "Club de tennis, samedi, au parc !",
};

const mediation: StudioLesson = {
	id: "f5-mediation",
	topic: "Vermitteln",
	picture: passItOn,
	explore: {
		kind: "choose",
		options: [
			{ text: "~Wann ist das Fest?", say: "*Samedi, 15 h*: Lina sagt nur „Samstag, 15 Uhr“." },
			{ text: "~Wo ist das Fest?", say: "*Au parc*: im Park. Mehr will Ben nicht wissen." },
			{ text: "~Was kostet der Eintritt?", say: "*Entrée : 2 €*. *Entrée* ist hier der Eintritt." },
			{ text: "~Was kostet ein Baguette?", say: "Eine andere Tafel, ein anderer Preis: 1,50 €." },
			{ text: "~Wo ist der Ausgang?", say: "*À droite*: rechts." },
		],
	},
	finalLook: "3",
	hook: "Mein Freund Ben kann kein Französisch. Tipp seine Fragen an, ich helfe ihm!",
	found: "Lina übersetzt nie alles. Sie sagt genau das, wonach Ben fragt.",
	pieces: [
		{
			kind: "text",
			title: "Für wen? Wozu?",
			text: "Überlege zuerst: Was braucht die andere Person? Dann suchst du nur diese Angabe und sagst sie in ihrer Sprache.",
			look: "3",
			chips: [[c("object", "Entrée : 2 €"), c("helper", "→"), c("plain", "~Der Eintritt kostet 2 Euro.")]],
		},
		{
			kind: "text",
			title: "Nichts erfinden",
			text: "Steht eine Angabe nicht da, sagst du das ehrlich. Oder du fragst nach: *C’est combien, s’il vous plaît ?*",
			look: "4",
		},
	],
	rounds: [
		place(
			"boxes",
			"Weitersagen oder weglassen?",
			"Ben fragt: „Wann und wo ist das Fest?“ Was braucht er?",
			[
				["ja", "weitersagen", "place"],
				["nein", "weglassen", "time"],
			],
			[
				["samedi", "ja", "Ben fragt nach dem Wann."],
				["à quinze heures", "ja", "Ben fragt nach dem Wann."],
				["au parc", "ja", "Ben fragt nach dem Wo."],
				["une baguette, 1,50 €", "nein", "Danach hat er nicht gefragt."],
				["la sortie est à droite", "nein", "Danach hat er nicht gefragt."],
				["merci et à bientôt", "nein", "Die Grußformel braucht er nicht."],
			],
			"Drei Angaben reichen: Samstag, 15 Uhr, im Park.",
		),
		talk(
			"In der Bäckerei",
			"Du bist Lina. Mal sprichst du mit Madame Petit, mal mit Ben.",
			"petit",
			"lina",
			[
				["Bonjour ! Vous désirez ?", [
					["Une baguette pour mon ami, s’il vous plaît.", "Bens Wunsch, höflich auf Französisch.", true],
					["~Ein Baguette für meinen Freund, bitte.", "Madame Petit spricht Französisch."],
				]],
				["Un euro cinquante.", [
					["~Ben, es kostet fünfzehn Euro.", "*Un euro cinquante* sind 1,50 €."],
					["~Ben, es kostet 1,50 €.", "Der Preis, auf Deutsch.", true],
				]],
				["Merci ! La sortie est à droite.", [
					["~Ben, der Ausgang ist rechts.", "*À droite* heißt „rechts“.", true],
					["~Ben, der Ausgang ist geradeaus.", "*À droite* ist eine Seite."],
				]],
			],
			"Au revoir et bonne journée !",
			"Ben hat sein Baguette, und beide haben dich verstanden.",
		),
		mixer(
			"Sag es Ben",
			"Ben fragt nach dem Eintritt und dem Beginn. Wähle, was du sagst.",
			null,
			[
				["~Der Eintritt kostet", [
					["~zwei Euro", "*Entrée : 2 €*.", true],
					["~1,50 €", "Das ist der Preis für das Baguette."],
				], "~."],
				["~Das Fest beginnt um", [
					["~5 Uhr", "*Quinze* ist nicht *cinq*."],
					["~15 Uhr", "*Quinze heures*.", true],
				], "~."],
				["~Ob es Musik gibt,", [
					["~weiß ich nicht: Das steht nicht da", "Ehrlich ist besser als geraten.", true],
					["~klar, es gibt immer Musik", "Davon steht nichts in der Einladung."],
				], "~."],
			],
			"Genau, knapp und ehrlich: So vermittelt man.",
		),
	],
	tips: [
		"Er fragt nach dem Fest, nicht nach dem Baguette.",
		"Schreibe Euro und Cent mit Komma.",
		"Das Wort heißt „rechts“.",
	],
	slips: [
		"So viel kostet das Baguette.",
		"*Quinze* ist die Uhrzeit, nicht der Preis.",
	],
	transfer: [
		choice(
			"t1",
			"Deine Oma fragt: „Wo müssen wir hin?“ Du liest: *Le train pour Lille, quai trois, 10 h.* Was sagst du?",
			"~Zu Bahnsteig 3.",
			[
				["~Um 10 Uhr.", "Das ist die Zeit. Sie fragt nach dem Ort."],
				["~Der Zug nach Lille, Bahnsteig drei, zehn Uhr, sagt das Schild.", "Das ist mehr, als sie wissen will."],
			],
			"Sie fragt nach dem Ort: *quai trois*.",
		),
		type(
			"t2",
			"Ben sagt: „Frag bitte, was das kostet.“ Ergänze: C’est ___ ?",
			["combien"],
			"*C’est combien ?* fragt nach dem Preis.",
		),
		tap(
			"t3",
			"*Club de foot, mercredi, 16 h, au stade, 3 €.* Ben will wissen, an welchem Tag. Was sagst du?",
			["~Fußball", "~Mittwoch", "~16 Uhr", "~3 Euro"],
			[1],
			"*Mercredi* ist Mittwoch. Der Rest war nicht gefragt.",
		),
	],
	again: "Hinweise noch einmal lesen",
	jobs: [
		"Ben fragt nach Tag, Uhrzeit, Ort und Eintritt des Festes. Antworte ihm auf Deutsch.",
		"Spielt zu dritt einen Kauf: Ben, die Verkäuferin und du. Schreibe auf, was du in beide Richtungen sagst.",
	],
	starts: ["Das Fest ist …", "Der Eintritt …", "Je voudrais …"],
	card: "Pour Ben : samedi, au parc, 2 €.",
};

const message: StudioLesson = {
	id: "f5-message",
	topic: "Eine Nachricht schreiben",
	picture: twoReaders,
	explore: {
		kind: "words",
		slots: [["Salut, Zoé !", "Bonjour, Madame."], "Le club commence à seize heures.", ["À bientôt !", "Merci et au revoir."]],
		goal: "a1 b1",
		say: "*Bonjour, Madame. … Merci et au revoir.* Anfang und Ende passen zusammen.",
		also: {
			"a0 b0": "So schreibst du an eine Freundin. Jetzt an Madame Martin!",
			"a0 b1": "Locker am Anfang, förmlich am Ende: Das passt nicht zusammen.",
			"a1 b0": "Höflich am Anfang, locker am Ende. Fast!",
		},
	},
	finalLook: "a1 b1",
	hook: "Der Club beginnt später! Schreibe es höflich an Madame Martin. Tausche die Teile.",
	found: "Die Neuigkeit bleibt gleich. Nur Gruß und Abschied richten sich nach der Person.",
	pieces: [
		{
			kind: "text",
			title: "Drei Teile",
			text: "Anrede, klare Information, Abschied. Ein Termin braucht Tag, Uhrzeit und Ort.",
			look: "a0 b0",
			chips: [
				[c("subject", "Salut, Lina !", "Anrede")],
				[c("plain", "Le club commence"), c("time", "samedi à quinze heures"), c("place", "au parc.")],
				[c("subject", "À bientôt, Noé", "Abschied")],
			],
		},
		{
			kind: "text",
			title: "Freundin oder Lehrerin?",
			text: "Bei Freunden: *Salut*, *tu* und *s’il te plaît*. Bei Erwachsenen: *Bonjour, Madame*, *vous* und *s’il vous plaît*.",
			look: "a1 b1",
			chips: [
				[c("verb", "Tu veux venir ?", "zu Zoé")],
				[c("object", "Vous voulez venir ?", "zu Mme Martin")],
			],
		},
		{
			kind: "text",
			title: "Vor dem Abschicken",
			text: "Prüfe Name, Uhrzeit und Akzente. Echte Adressen und Telefonnummern gehören nicht hierher.",
			look: "a0 b0",
		},
	],
	rounds: [
		place(
			"boxes",
			"Für wen passt das?",
			"Sortiere die Sätze nach der Person.",
			[
				["zoe", "an Zoé", "verb"],
				["martin", "an Madame Martin", "object"],
			],
			[
				["Salut !", "zoe", "*Salut* sagst du zu Freunden."],
				["Tu veux venir ?", "zoe", "*Tu* ist das Du."],
				["s’il te plaît", "zoe", "*Te* gehört zu *tu*."],
				["Bonjour, Madame.", "martin", "So grüßt du Erwachsene höflich."],
				["Vous voulez venir ?", "martin", "*Vous* ist hier das Sie."],
				["s’il vous plaît", "martin", "*Vous* ist die höfliche Form."],
			],
			"Zwei Töne, beide sicher getroffen.",
		),
		place(
			"steps",
			"Noés Nachricht",
			"Bringe die Nachricht in Ordnung.",
			[
				["1", "1.", "subject"],
				["2", "2.", "plain"],
				["3", "3.", "verb"],
				["4", "4.", "subject"],
			],
			[
				["Salut, Lina !", "1", "Womit beginnt jede Nachricht?"],
				["Le club commence samedi à quinze heures.", "2", "Die Neuigkeit kommt nach dem Gruß."],
				["Tu veux venir ?", "3", "Die Frage kommt nach der Neuigkeit."],
				["À bientôt, Noé", "4", "So hört eine Nachricht auf."],
			],
			"Lina versteht sofort, worum es geht.",
		),
		mixer(
			"Schreib an Madame Martin",
			"Der Club beginnt um 16 Uhr. Baue eine höfliche Nachricht.",
			["a0 b0", "a1 b0", "a1 b0", "a1 b1"],
			[
				["", [
					["Salut !", "Zu einer Lehrerin sagst du das nicht."],
					["Bonjour, Madame.", "Höflich und richtig.", true],
				], ""],
				["Le club commence à", [
					["seize heures", "*Seize* ist 16.", true],
					["seize ans", "*Ans* sind Lebensjahre."],
				], "."],
				["", [
					["Merci et au revoir.", "Passt zum höflichen Anfang.", true],
					["À plus !", "Das ist sehr locker, etwa „Bis dann!“."],
				], ""],
			],
			"So kann die Nachricht raus. In der App bleibt sie nur bei dir.",
		),
	],
	tips: [
		"Lies die Anrede: Wer wird begrüßt?",
		"Suche nach *au* in Noés Nachricht.",
		"Der Name steht ganz am Ende.",
	],
	slips: [
		"Noé schreibt die Nachricht.",
		"Sie kommt in dieser Nachricht nicht vor.",
	],
	transfer: [
		tap(
			"t1",
			"*Salut, Léo ! Le club commence à seize heures. À bientôt !* Was fehlt noch?",
			["~Uhrzeit", "~Tag", "~Gruß", "~Ort"],
			[1, 3],
			"Léo weiß nicht, an welchem Tag und wo der Club ist.",
		),
		choice(
			"t2",
			"Du bittest eine Lehrerin, etwas zu wiederholen. Welcher Satz passt?",
			"Vous pouvez répéter, s’il vous plaît ?",
			[
				["Tu peux répéter, s’il te plaît ?", "Das ist die Form für Freunde."],
				["Répète !", "Das ist ein Befehl und klingt unhöflich."],
			],
			"*Vous* und *s’il vous plaît* gehören zusammen.",
		),
		type(
			"t3",
			"Beende die Nachricht an Zoé: À ___ !",
			["bientôt", "bientot"],
			"*À bientôt !* heißt „Bis bald!“ und hat ein Dach auf dem o.",
		),
	],
	again: "Noés Nachricht noch einmal lesen",
	jobs: [
		"Antworte Noé: Sag zu und bestätige Tag, Uhrzeit und Ort.",
		"Der Club beginnt um 16 Uhr. Schreibe es einmal an Zoé und einmal an Madame Martin.",
	],
	starts: ["Salut, Noé !", "Je vais venir …", "À bientôt, …"],
	card: "Bonjour, Madame. Merci et au revoir.",
	ownText: true,
};

export const COMPRENDRE = [ecouterMoi, ecouterCourses, affiche, mediation, message];
