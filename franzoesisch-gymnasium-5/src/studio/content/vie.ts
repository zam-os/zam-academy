// Second stop, Lyon: nouns with their articles, the family, plurals, the
// house and an invented form.
import {
	articleStage,
	birthdayTable,
	CAT,
	FAMILY,
	familyRoom,
	formAndCalendar,
	houseAndCat,
} from "../scenes/lyon";
import { dateLabel, MONTHS } from "../tools";
import type { Control, StudioLesson } from "../types";
import { c, choice, mark, mixer, place, spot, tap, tune, type } from "./make";

const STAGE: Control[] = [
	{ id: "c", label: "Was?", stops: ["livre", "table", "école"] },
	{ id: "a", label: "Wie viele?", stops: ["~eins", "~mehrere"] },
	{ id: "b", label: "Welches?", stops: ["~irgendeins", "~genau dieses"] },
];
const NOUNS = ["livre", "table", "école"];
export const nounPhrase = ([thing, many, exact]: number[]): string => {
	const noun = `${NOUNS[thing]}${many ? "s" : ""}`;
	if (many) return `${exact ? "les" : "des"} ${noun}`;
	if (exact) return ["le livre", "la table", "l’école"][thing];
	return `${thing === 0 ? "un" : "une"} ${noun}`;
};
const articles: StudioLesson = {
	id: "f5-articles",
	topic: "Artikel und Mehrzahl",
	picture: articleStage,
	explore: {
		kind: "tune",
		controls: STAGE,
		start: [0, 0, 0],
		read: (setting) => `*${nounPhrase(setting)}*`,
		goal: ([thing, many, exact]) => thing === 2 && many === 1 && exact === 1,
	},
	finalLook: "c0 a1 b1",
	hook: "Hier ist unsere Artikel-Bühne. Stelle *les écoles* ein: mehrere, genau diese!",
	found: "Der Artikel zeigt Geschlecht, Anzahl und ob etwas Bestimmtes gemeint ist.",
	pieces: [
		{
			kind: "text",
			title: "Irgendein Ding",
			text: "*Un* steht vor männlichen, *une* vor weiblichen Nomen. In der Mehrzahl heißt es *des*. Dafür gibt es im Deutschen kein Wort.",
			look: "c0 a1 b0",
			chips: [
				[c("subject", "un livre"), c("plain", "→"), c("subject", "des livres")],
				[c("place", "une table"), c("plain", "→"), c("place", "des tables")],
			],
		},
		{
			kind: "text",
			title: "Genau dieses Ding",
			text: "Für Bestimmtes stehen *le*, *la* und *les*. Vor einem Vokal werden *le* und *la* zu *l’*.",
			look: "c2 a0 b1",
			chips: [
				[c("subject", "le livre"), c("place", "la table"), c("object", "l’école")],
				[c("plain", "les livres"), c("plain", "les tables"), c("plain", "les écoles")],
			],
		},
		{
			kind: "text",
			title: "Das s, das keiner hört",
			text: "Die Mehrzahl hat meist ein s am Ende. Du schreibst es, aber du hörst es nicht. Darum ist der Artikel so wichtig.",
			look: "c1 a1 b1",
		},
	],
	rounds: [
		tune(
			"Bühne frei!",
			"Lies die Wörter und stelle die Bühne passend ein.",
			STAGE,
			[1, 0, 1],
			(setting) => `Eingestellt: *${nounPhrase(setting)}*`,
			[
				["un livre", ([t, m, e]) => t === 0 && !m && !e, "*Un* heißt: ein Ding, irgendeins."],
				["les tables", ([t, m, e]) => t === 1 && m === 1 && e === 1, "*Les* heißt: mehrere, und genau diese."],
				["l’école", ([t, m, e]) => t === 2 && !m && e === 1, "*L’* ist ein verkürztes *la*: eine, und genau diese."],
				["des livres", ([t, m, e]) => t === 0 && m === 1 && !e, "*Des* heißt: mehrere, irgendwelche."],
			],
			"Vier Vorstellungen, alle richtig besetzt!",
		),
		place(
			"boxes",
			"Welcher Artikel passt?",
			"Ordne die Wörter ihrem bestimmten Artikel zu.",
			[
				["le", "*le*", "subject"],
				["la", "*la*", "place"],
				["l", "*l’*", "object"],
				["les", "*les*", "time"],
			],
			[
				["livre", "le", "*Un livre* ist männlich."],
				["stylo", "le", "*Un stylo* ist männlich."],
				["table", "la", "*Une table* ist weiblich, anders als im Deutschen."],
				["trousse", "la", "*Une trousse*, das Mäppchen, ist weiblich."],
				["école", "l", "Achte auf den ersten Buchstaben: ein Vokal."],
				["cahiers", "les", "Achte auf das s am Ende."],
			],
			"Lerne jedes Nomen gleich mit seinem Artikel.",
		),
		mark(
			"text",
			"Finde die Artikel",
			"Tippe alle fünf Artikel an.",
			[
				["Dans", "*Dans* heißt „in“."],
				["la", "*La* begleitet *classe*.", true],
				["classe, il y a", "*Il y a* heißt „es gibt“."],
				["une", "*Une* begleitet *table*.", true],
				["table et", "Das sind ein Nomen und „und“."],
				["des", "*Des* begleitet *cahiers*.", true],
				["cahiers.", "Das ist ein Nomen."],
				["Les", "*Les* begleitet *cahiers*.", true],
				["cahiers sont sur", "Hier stehen Nomen, Verb und „auf“."],
				["la", "*La* begleitet *table*.", true],
				["table.", "Das ist ein Nomen."],
			],
			"Zuerst *des cahiers*, dann *les cahiers*: Beim zweiten Mal kennt man sie.",
		),
	],
	tips: [
		"Mehrere, irgendwelche: Aus *un* wird …",
		"*École* beginnt mit einem Vokal.",
		"Es kommt ein stummer Buchstabe dazu.",
	],
	slips: [
		"*Une* steht nur vor einem einzelnen, weiblichen Nomen.",
		"*Le livre* ist immer noch nur ein Buch.",
	],
	transfer: [
		choice(
			"t1",
			"Zuerst: *Il y a un chat.* Danach sprichst du über denselben Kater. Wie?",
			"Le chat est noir.",
			[
				["Un chat est noir.", "*Un* führt etwas Neues ein. Den Kater kennt man schon."],
				["Les chat est noir.", "*Les* steht vor der Mehrzahl."],
			],
			"Bekanntes bekommt den bestimmten Artikel.",
		),
		type(
			"t2",
			"Aus *une trousse* werden mehrere, irgendwelche. Schreibe Artikel und Nomen.",
			["des trousses"],
			"*Une* wird zu *des*, *trousse* bekommt ein s.",
		),
		tap(
			"t3",
			"Vor welchen Wörtern steht *l’*? Tippe alle an.",
			["école", "table", "ami", "livre"],
			[0, 2],
			"Beide Wörter beginnen mit einem Vokal.",
		),
	],
	again: "Text über das Klassenzimmer lesen",
	jobs: [
		"Beschreibe einen erfundenen Schultisch. Nenne mindestens drei Dinge mit *un, une, des*.",
		"Neues Material ist da! Schreibe erst mit *un/une*, dann mit *le/la* weiter.",
	],
	starts: ["Sur la table, il y a …", "Il y a aussi …"],
	card: "Un livre, des livres, les livres !",
};

const famille: StudioLesson = {
	id: "f5-famille",
	topic: "Familie und mein, dein, sein",
	picture: familyRoom,
	explore: {
		kind: "choose",
		options: [
			{ text: "mon père", say: "Paul ist Linas Vater. *Père* ist männlich: *mon*.", at: [...FAMILY.paul, 52] },
			{ text: "ma mère", say: "Inès ist Linas Mutter. *Mère* ist weiblich: *ma*.", at: [...FAMILY.ines, 52] },
			{ text: "mes parents", say: "Beide zusammen sind die Eltern: Mehrzahl, also *mes*." },
			{ text: "mon frère", say: "Léo ist Linas Bruder: *mon frère*.", at: [...FAMILY.leo, 46] },
			{ text: "notre chat", say: "Minou gehört der ganzen Familie: *notre chat*, unsere Katze.", at: [...FAMILY.minou, 46] },
			{ text: "mon amie", say: "Zoé ist ein Mädchen. Trotzdem *mon*: *Amie* beginnt mit einem Vokal.", at: [...FAMILY.zoe, 50] },
		],
	},
	finalLook: "3",
	hook: "Das ist meine Familie! Tipp alle an, dann stelle ich sie dir vor.",
	found: "*Mon*, *ma* oder *mes*? Das entscheidet das Wort dahinter.",
	pieces: [
		{
			kind: "text",
			title: "Mein, dein, sein oder ihr",
			text: "Das Wort dahinter bestimmt die Form. Vor weiblichen Wörtern mit Vokal steht *mon*: *mon amie*.",
			look: "2",
			chips: [
				[c("owner", "mon", "mein"), c("owner", "ma"), c("owner", "mes")],
				[c("owner", "ton", "dein"), c("owner", "ta"), c("owner", "tes")],
				[c("owner", "son", "sein · ihr"), c("owner", "sa"), c("owner", "ses")],
			],
		},
		{
			kind: "text",
			title: "Unser, euer, ihr",
			text: "Hier gibt es nur zwei Formen: eine für eins, eine für mehrere.",
			look: "5",
			chips: [
				[c("owner", "notre chat", "unsere Katze"), c("owner", "nos chats")],
				[c("owner", "votre chat", "eure · Ihre"), c("owner", "vos chats")],
				[c("owner", "leur chat", "ihre Katze"), c("owner", "leurs chats")],
			],
		},
		{
			kind: "text",
			title: "Kurze Wörter für Personen",
			text: "Gruppen nur aus Mädchen oder Frauen heißen *elles*. Ist ein Junge oder Mann dabei, heißt es *ils*.",
			look: "6",
			chips: [
				[c("subject", "Lina → elle"), c("subject", "Léo → il")],
				[c("subject", "Lina et Zoé → elles"), c("subject", "Lina et Léo → ils")],
			],
		},
	],
	rounds: [
		place(
			"boxes",
			"Linas Fotoalbum",
			"Lina spricht. Lege jedes Wort zu *mon*, *ma* oder *mes*.",
			[
				["mon", "*mon*", "subject"],
				["ma", "*ma*", "place"],
				["mes", "*mes*", "time"],
			],
			[
				["père", "mon", "*Père* ist männlich."],
				["frère", "mon", "*Frère* ist männlich."],
				["amie", "mon", "Weiblich, aber mit Vokal am Anfang."],
				["mère", "ma", "*Mère* ist weiblich und beginnt mit m."],
				["famille", "ma", "*Une famille* ist weiblich."],
				["parents", "mes", "*Parents* steht in der Mehrzahl."],
			],
			"Auch *mon amie* sitzt. Das ist die schwierigste Karte!",
		),
		spot(
			"Wer ist gemeint?",
			"Lies den Satz und tipp die richtige Person an.",
			"0",
			[
				["paul", ...FAMILY.paul, "~Mann im grünen Pullover", 52],
				["ines", ...FAMILY.ines, "~Frau im lila Pullover", 52],
				["leo", ...FAMILY.leo, "~kleiner Junge", 48],
				["minou", ...FAMILY.minou, "~Katze", 46],
				["zoe", ...FAMILY.zoe, "~Mädchen mit roten Haaren", 50],
			],
			[
				["C’est le père de Lina.", "paul", "*Le père* ist der Vater."],
				["C’est la mère de Lina.", "ines", "*La mère* ist die Mutter."],
				["C’est son amie.", "zoe", "*Son amie* ist hier Linas Freundin."],
				["C’est son frère.", "leo", "*Son frère* ist ihr Bruder. Er ist jünger als Lina."],
				["Il s’appelle Minou.", "minou", "Diesen Namen trägt das Haustier."],
			],
			"Du kennst jetzt die ganze Familie.",
		),
		mixer(
			"Wer steckt dahinter?",
			"Ersetze die Namen durch das passende kurze Wort.",
			null,
			[
				["Inès aime Minou. →", [
					["Elle", "Inès ist eine Frau.", true],
					["Il", "*Il* steht für einen Jungen oder Mann."],
					["Elles", "*Elles* steht für mehrere."],
				], "aime Minou."],
				["Lina et Zoé aiment Minou. →", [
					["Ils", "Es sind nur Mädchen."],
					["Elles", "Zwei Mädchen: *elles*.", true],
					["Elle", "Es sind zwei Personen."],
				], "aiment Minou."],
				["Paul et Inès aiment Minou. →", [
					["Elles", "Paul ist ein Mann."],
					["Nous", "*Nous* heißt „wir“."],
					["Ils", "Gemischte Gruppe: *ils*.", true],
				], "aiment Minou."],
			],
			"*Elle*, *elles*, *ils*: Jetzt musst du keine Namen wiederholen.",
		),
	],
	tips: [
		"*Mère* ist weiblich und steht in der Einzahl.",
		"Zwei Mädchen: weiblich und Mehrzahl.",
		"*Amie* beginnt mit einem Vokal.",
	],
	slips: [
		"*Mon* steht vor männlichen Wörtern oder vor einem Vokal.",
		"*Mes* steht vor der Mehrzahl.",
	],
	transfer: [
		choice(
			"t1",
			"*Son père habite à Lyon.* Wessen Vater kann das sein?",
			"~sein Vater oder ihr Vater",
			[
				["~nur sein Vater", "*Son* richtet sich nach *père*, nicht nach dem Kind."],
				["~nur ihr Vater", "*Son* kann auch zu einem Jungen gehören."],
			],
			"*Son* verrät nur: *Père* ist männlich.",
		),
		type(
			"t2",
			"Du und deine Schwester sprecht: „unsere Eltern“ heißt ___ parents.",
			["nos"],
			"Wir und Mehrzahl: *nos*.",
		),
		tap(
			"t3",
			"Bei welchen Gruppen sagst du *elles*? Tippe alle an.",
			["Lina et Inès", "Lina et Paul", "Zoé et Nathalie", "Noé et Léo"],
			[0, 2],
			"*Elles* steht nur für rein weibliche Gruppen.",
		),
	],
	again: "Text über die Familie lesen",
	jobs: [
		"Erfinde eine Familie und stelle sie mit *mon, ma, mes* vor. Ersetze dann zwei Namen.",
		"Erkläre auf Deutsch, wem *son père* gehören kann. Schreibe zwei Sätze mit *notre* und *nos*.",
	],
	starts: ["Mon père s’appelle …", "Ma mère s’appelle …", "Ils aiment …"],
	card: "Voici ma famille !",
};

const animaux: StudioLesson = {
	id: "f5-animaux",
	topic: "Tiere, Geschenke, Mehrzahl mit x",
	picture: birthdayTable,
	explore: {
		kind: "words",
		slots: ["J’ai", ["un animal", "deux animaux"], "et", ["un cadeau", "des cadeaux"], "."],
		goal: "a1 b1",
		say: "*animal → animaux*, *cadeau → cadeaux*: Hier hilft kein s!",
		also: {
			"a0 b0": "Ein Tier und ein Geschenk: noch alles in der Einzahl.",
			"a1 b0": "Zwei Tiere: *-al* wird zu *-aux*. Jetzt die Geschenke!",
			"a0 b1": "Mehrere Geschenke: *-eau* bekommt ein x. Jetzt die Tiere!",
		},
	},
	finalLook: "a1 b1",
	hook: "Ich habe Geburtstag! Mach aus einem Tier zwei und aus einem Geschenk viele.",
	found: "Manche Wörter bilden die Mehrzahl mit x statt mit s.",
	pieces: [
		{
			kind: "text",
			title: "Mehrzahl mit x",
			text: "Lerne diese Wörter als Paare. Das x hörst du nicht, genau wie das s.",
			look: "a1 b1",
			chips: [
				[c("subject", "un animal"), c("plain", "→"), c("subject", "des animaux")],
				[c("object", "un cadeau"), c("plain", "→"), c("object", "des cadeaux")],
				[c("place", "un jeu"), c("plain", "→"), c("place", "des jeux")],
			],
		},
		{
			kind: "text",
			title: "Die meisten bleiben beim s",
			text: "Hund und Katze sind ganz normal. Bei neuen Wörtern schaust du im Wörterbuch nach.",
			look: "a1 b0",
			chips: [
				[c("plain", "un chat → des chats")],
				[c("plain", "un chien → des chiens")],
			],
		},
	],
	rounds: [
		place(
			"boxes",
			"s oder x?",
			"Womit endet die Mehrzahl? Lege jedes Wort ab.",
			[
				["s", "*-s*", "subject"],
				["x", "*-x*", "object"],
			],
			[
				["chat", "s", "Mehrzahl: *des chats*, ganz regelmäßig."],
				["chien", "s", "Mehrzahl: *des chiens*, ganz regelmäßig."],
				["livre", "s", "Mehrzahl: *des livres*, ganz regelmäßig."],
				["animal", "x", "*-al* wird hier zu *-aux*."],
				["cadeau", "x", "Wörter auf *-eau* bekommen meist ein x."],
				["jeu", "x", "Die Mehrzahl heißt *jeux*."],
			],
			"Drei mit s, drei mit x: alles richtig verteilt.",
		),
		mixer(
			"Linas Wunschzettel",
			"Ergänze die Mehrzahl.",
			null,
			[
				["deux", [
					["animals", "Das wäre Englisch. Aus *-al* wird *-aux*."],
					["animaux", "*un animal, deux animaux*.", true],
					["animal", "Zwei Tiere: Hier brauchst du die Mehrzahl."],
				]],
				["trois", [
					["jeux", "*un jeu, trois jeux*.", true],
					["jeus", "Hier steht x statt s."],
					["jeu", "Drei Spiele: Hier brauchst du die Mehrzahl."],
				]],
				["des", [
					["cadeaus", "Wörter auf *-eau* bekommen hier ein x."],
					["cadeau", "*Des* verlangt die Mehrzahl."],
					["cadeaux", "*un cadeau, des cadeaux*.", true],
				]],
			],
			"Der Wunschzettel ist fehlerfrei.",
		),
		mark(
			"text",
			"Finde die Mehrzahl mit x",
			"Tippe die drei Wörter mit x-Mehrzahl an.",
			[
				["Lina a", "Hier steht nur Lina mit ihrem Verb."],
				["deux chiens,", "*Chiens* hat ein normales s."],
				["trois animaux", "*Animaux* kommt von *animal*.", true],
				["et des livres.", "*Livres* hat ein normales s."],
				["Elle aime les jeux", "*Jeux* kommt von *jeu*.", true],
				["et ses cadeaux.", "*Cadeaux* kommt von *cadeau*.", true],
			],
			"*Animaux*, *jeux*, *cadeaux*: Diese drei behältst du.",
		),
	],
	tips: [
		"Denk an das Bild mit Hund und Katze: *-al* wird zu …",
		"Es ist kein s, sondern ein anderer Buchstabe.",
		"Auch hier kommt derselbe Buchstabe dazu.",
	],
	slips: [
		"So heißt es auf Englisch.",
		"*Deux* verlangt die Mehrzahl.",
	],
	transfer: [
		tap(
			"t1",
			"Auf dem Zettel sind zwei Fehler. Tippe sie an.",
			["des animals", "des chats", "des jeus", "des livres"],
			[0, 2],
			"Richtig heißt es *des animaux* und *des jeux*.",
		),
		type(
			"t2",
			"Das neue Wort *un journal* (Zeitung) funktioniert wie *animal*. Schreibe: des ___.",
			["journaux"],
			"Aus *-al* wird *-aux*: *journaux*.",
		),
		choice(
			"t3",
			"Du kennst *un cadeau, des cadeaux*. Wie heißt die Mehrzahl von *un gâteau* (Kuchen)?",
			"des gâteaux",
			[
				["des gâteaus", "Auch *gâteau* endet auf *-eau*."],
				["des gâtaux", "*-eau* bleibt erhalten."],
			],
			"*Gâteau* endet wie *cadeau* auf *-eau* und bekommt ein x.",
		),
	],
	again: "Text über den Geburtstag lesen",
	jobs: [
		"Schreibe über zwei Tiere und zwei Geschenke. Benutze *animaux* und *cadeaux*.",
		"Berichtige den Zettel: *des animals, des jeus, des chats*. Erkläre auf Deutsch.",
	],
	starts: ["J’ai deux …", "Pour mon anniversaire, j’ai …"],
	card: "Deux animaux et des cadeaux !",
};

const maison: StudioLesson = {
	id: "f5-maison",
	topic: "Orte beschreiben: links, vor, auf",
	picture: houseAndCat,
	explore: {
		kind: "choose",
		options: [
			{ text: "devant la maison", say: "*devant*: Minou sitzt vor dem Haus.", at: [...CAT.devant, 40] },
			{ text: "derrière la maison", say: "*derrière*: Minou schaut hinter dem Haus hervor.", at: [...CAT.derriere, 38] },
			{ text: "sur la maison", say: "*sur*: Minou ist auf das Dach geklettert!", at: [...CAT.sur, 38] },
			{ text: "dans la maison", say: "*dans*: Minou sitzt innen am Fenster.", at: [...CAT.dans, 38] },
			{ text: "au parc", say: "Minou ist im Park. *à + le parc* wird zu *au parc*.", at: [...CAT.droite, 44] },
		],
	},
	finalLook: "6",
	hook: "Unsere Katze Minou ist überall. Wo soll sie hin? Tipp ein Ziel an!",
	found: "*Devant, derrière, sur, dans*: Vier kleine Wörter zeigen den Platz.",
	pieces: [
		{
			kind: "text",
			title: "Links und rechts im Bild",
			text: "*Il y a* heißt „es gibt“. Links und rechts beschreibst du so, wie du das Bild siehst.",
			look: "6",
			chips: [
				[c("place", "À gauche,", "links"), c("verb", "il y a"), c("object", "une maison.")],
				[c("place", "À droite,", "rechts"), c("verb", "il y a"), c("object", "un parc.")],
			],
		},
		{
			kind: "text",
			title: "Wörter, die zusammenwachsen",
			text: "*À* und *de* verschmelzen mit *le* und *les*. Vor *la* und *l’* bleiben sie getrennt.",
			look: "7",
			chips: [
				[c("place", "à + le → au"), c("place", "à + les → aux")],
				[c("owner", "de + le → du"), c("owner", "de + les → des")],
				[c("plain", "à la maison"), c("plain", "à l’école")],
			],
		},
	],
	rounds: [
		spot(
			"Wo ist Minou?",
			"Lies den Satz und tipp auf die richtige Stelle.",
			"9",
			[
				["devant", ...CAT.devant, "~vor dem Haus", 42],
				["derriere", ...CAT.derriere, "~hinter dem Haus", 40],
				["sur", ...CAT.sur, "~auf dem Dach", 40],
				["dans", ...CAT.dans, "~am Fenster", 40],
				["droite", ...CAT.droite, "~rechts im Park", 46],
			],
			[
				["Le chat est sur la maison.", "sur", "*Sur* heißt „auf“."],
				["Le chat est à droite, au parc.", "droite", "*À droite* heißt „rechts“."],
				["Le chat est derrière la maison.", "derriere", "*Derrière* heißt „hinter“."],
				["Le chat est dans la maison.", "dans", "*Dans* heißt „in“."],
				["Le chat est devant la maison.", "devant", "*Devant* heißt „vor“."],
			],
			"Minou gefunden, fünf Mal hintereinander!",
		),
		place(
			"rows",
			"Was wächst zusammen?",
			"Lege das passende Ziel an.",
			[
				["aule", "*à + le parc*", "place"],
				["ales", "*à + les enfants*", "place"],
				["ala", "*à + la maison*", "place"],
				["dele", "*de + le jardin*", "owner"],
			],
			[
				["au parc", "aule", "*À* und *le* verschmelzen zu einem Wort mit zwei Buchstaben."],
				["aux enfants", "ales", "*À* und *les* verschmelzen: am Ende steht x."],
				["à la maison", "ala", "Vor *la* bleibt *à* getrennt."],
				["du jardin", "dele", "*De* und *le* verschmelzen zu einem Wort mit u."],
			],
			"Nur mit *la* und *l’* bleibt alles getrennt.",
		),
		mixer(
			"Beschreibe das Bild",
			"Wähle, was zum Bild passt.",
			["9", "9", "6", "6"],
			[
				["", [
					["À gauche,", "Das Haus steht links.", true],
					["À droite,", "Rechts ist der Park."],
				], "il y a une maison."],
				["Je vais", [
					["à le parc.", "*À* und *le* verschmelzen."],
					["au parc.", "*à + le = au*.", true],
				]],
				["La porte", [
					["du jardin", "*de + le = du*.", true],
					["de le jardin", "*De* und *le* verschmelzen."],
				], "est devant la maison."],
			],
			"Eine vollständige Bildbeschreibung!",
		),
	],
	tips: [
		"Zwei Wörter verschmelzen zu einem mit zwei Buchstaben.",
		"Das neue Wort beginnt mit d und hat zwei Buchstaben.",
		"Wie *au*, aber für die Mehrzahl mit x.",
	],
	slips: [
		"*À* und *le* stehen nie nebeneinander.",
		"*Aux* ist *à + les*, also Mehrzahl.",
	],
	transfer: [
		choice(
			"t1",
			"Du gehst zur Schule: *l’école*. Welcher Satz stimmt?",
			"Je vais à l’école.",
			[
				["Je vais au école.", "*Au* ist *à + le*. Hier steht *l’*."],
				["Je vais du école.", "*Du* kommt von *de + le*."],
			],
			"Vor *l’* bleibt *à* getrennt.",
		),
		tap(
			"t2",
			"Im Bild steht das Haus links, der Park rechts. Welcher Satz ist falsch?",
			["À gauche, il y a une maison.", "Le parc est à gauche.", "À droite, il y a un parc."],
			[1],
			"Der Park ist rechts: *à droite*.",
		),
		type(
			"t3",
			"„die Tür des Hauses“ heißt: la porte ___ maison.",
			["de la"],
			"Vor *la* bleibt *de* getrennt.",
		),
	],
	again: "Beschreibung des Viertels lesen",
	jobs: [
		"Zeichne ein Haus links und einen Park rechts. Schreibe drei Sätze, einen mit *au*.",
		"Zeichne einen anderen Plan mit drei Orten. Erkläre *au parc* und *à la maison*.",
	],
	starts: ["À gauche, il y a …", "À droite, …", "Je vais au …"],
	card: "Où est Minou ? Sur la maison !",
};

const DATE: Control[] = [
	{ id: "d", label: "Tag", stops: Array.from({ length: 31 }, (_, i) => String(i + 1)), slider: true },
	{ id: "m", label: "Monat", stops: MONTHS, slider: true },
];
const readDate = ([d, m]: number[]): string => {
	const date = dateLabel(d + 1, m);
	return date ? `*${date}*` : "Diesen Tag gibt es im Kalender nicht.";
};
const fiche: StudioLesson = {
	id: "f5-fiche",
	topic: "Datum, Monate, Formular",
	picture: formAndCalendar,
	explore: {
		kind: "tune",
		controls: DATE,
		start: [11, 4],
		read: readDate,
		goal: ([d, m]) => d === 0 && m === 5,
	},
	finalLook: "d0 m5",
	hook: "Füll mein Formular aus! Ich habe am 1. Juni Geburtstag. Stell das Datum ein.",
	found: "Nur der erste Tag ist besonders: *le 1er juin*, sonst einfach *le 2 juin*.",
	pieces: [
		{
			kind: "text",
			title: "Der Tag steht vor dem Monat",
			text: "Vor dem Datum steht *le*. Der Erste heißt *le premier*, geschrieben *1er*. Alle anderen Tage sind normale Zahlen.",
			look: "d0 m5",
			chips: [
				[c("time", "le 1er juin", "Noés Geburtstag")],
				[c("time", "le 12 mai", "Linas Geburtstag")],
			],
		},
		{
			kind: "text",
			title: "Was will das Formular wissen?",
			text: "Benutze hier ausgedachte Angaben. Deine echte Adresse gehört nicht in öffentliche Nachrichten.",
			look: "d0 m5",
			chips: [
				[c("subject", "prénom", "Vorname"), c("subject", "nom", "Nachname")],
				[c("time", "date de naissance", "Geburtsdatum")],
				[c("place", "adresse", "Adresse")],
			],
		},
		{
			kind: "text",
			title: "Die Woche",
			text: "Die Woche beginnt mit *lundi*. Wochentage und Monate schreibst du klein.",
			look: "d11 m4",
			chips: [
				[c("time", "lundi", "Mo"), c("time", "mardi", "Di"), c("time", "mercredi", "Mi"), c("time", "jeudi", "Do")],
				[c("time", "vendredi", "Fr"), c("time", "samedi", "Sa"), c("time", "dimanche", "So")],
			],
		},
	],
	rounds: [
		tune(
			"Geburtstagskalender",
			"Lies das Datum und stelle es ein.",
			DATE,
			[0, 0],
			readDate,
			[
				["le 12 mai", ([d, m]) => d === 11 && m === 4, "*Mai* heißt wie im Deutschen."],
				["le premier août", ([d, m]) => d === 0 && m === 7, "*Le premier* ist der Erste, *août* ist der August."],
				["le vingt-quatre décembre", ([d, m]) => d === 23 && m === 11, "*Vingt-quatre* ist 24."],
				["le six février", ([d, m]) => d === 5 && m === 1, "*Février* ist der zweite Monat."],
			],
			"Vier Termine richtig eingetragen!",
		),
		place(
			"rows",
			"Das Formular",
			"Lege jede Angabe in das richtige Feld.",
			[
				["prenom", "*Prénom :*", "subject"],
				["nom", "*Nom :*", "subject"],
				["date", "*Date de naissance :*", "time"],
				["adresse", "*Adresse :*", "place"],
				["jour", "*Jour du club :*", "time"],
			],
			[
				["Lina", "prenom", "*Prénom* ist der Vorname."],
				["Martin", "nom", "*Nom* ist der Nachname. In Frankreich ist Martin ein häufiger."],
				["le 12 mai", "date", "Das ist ein Datum."],
				["8, rue des Lilas", "adresse", "*Rue* heißt „Straße“."],
				["mercredi", "jour", "*Jour* heißt „Tag“. Das ist der Mittwoch."],
			],
			"Das Formular ist vollständig, mit erfundenen Angaben.",
		),
		place(
			"steps",
			"Eine halbe Jahreskette",
			"Ordne die Monate. Beginne im Frühling.",
			[
				["1", "1.", "time"],
				["2", "2.", "time"],
				["3", "3.", "time"],
				["4", "4.", "time"],
				["5", "5.", "time"],
			],
			[
				["avril", "1", "Er klingt fast wie im Deutschen."],
				["mai", "2", "Er kommt direkt nach *avril*."],
				["juin", "3", "Kurzes Wort: Juni. *Juillet* ist Juli."],
				["juillet", "4", "Langes Wort: Juli."],
				["août", "5", "Das ist der August."],
			],
			"*Juin* ist Juni, *juillet* ist Juli: gut aufgepasst!",
		),
	],
	tips: [
		"*Prénom* ist der Vorname.",
		"Der Juni ist das kürzere Wort.",
		"Zahl und zwei kleine Buchstaben von *premier*.",
	],
	slips: [
		"Martin steht hinter *Nom*, das ist der Nachname.",
		"Lyon ist die Stadt in der Adresse.",
	],
	transfer: [
		tap(
			"t1",
			"Eine öffentliche Einladung zum Club: Welche zwei Angaben lässt du besser weg?",
			["le 6 juin", "ma date de naissance", "au parc", "mon adresse"],
			[1, 3],
			"Geburtsdatum und eigene Adresse sind privat.",
		),
		type(
			"t2",
			"Schreibe „am 3. April“ auf Französisch, mit Ziffer.",
			["le 3 avril", "le trois avril"],
			"Nach *le* steht die normale Zahl, dann der Monat.",
		),
		choice(
			"t3",
			"Das Fest ist *le 1er juillet*. Wann ist das?",
			"~am 1. Juli",
			[
				["~am 1. Juni", "Juni heißt *juin*."],
				["~am 11. Juli", "*1er* ist die Abkürzung für *premier*."],
			],
			"*Juillet* ist der Juli.",
		),
	],
	again: "Ausgefülltes Formular lesen",
	jobs: [
		"Fülle ein erfundenes Formular aus: Vorname, Nachname, Geburtstag, Adresse.",
		"Schreibe Tag, Uhrzeit und Ort für eine Einladung. Was lässt du weg? Warum?",
	],
	starts: ["Prénom : …", "Nom : …", "Date de naissance : le …"],
	card: "Mon anniversaire : le 1er juin !",
};

export const VIE = [articles, famille, animaux, maison, fiche];
