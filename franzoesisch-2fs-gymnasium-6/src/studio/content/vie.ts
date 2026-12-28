// Stop 2, Montpellier: articles & plurals, family & possessives, animals &
// irregular plurals, adjectives (accord & position), demonstratives,
// neighbourhood prepositions (+ il y a / there is), and imaginary profile form.
import {
	accordSquare,
	animals,
	DEMO_SPOTS,
	demonstratives,
	desk,
	FAMILY,
	family,
	neighbourhood,
	PLACES,
	profileCard,
} from "../scenes/montpellier";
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
	reqType,
	spot,
} from "./make";

const articles: StudioLesson = {
	id: "f6-2-articles",
	topic: "Artikel und Mehrzahl",
	picture: desk,
	explore: {
		kind: "choose",
		options: [
			{ text: "un livre · le livre", say: "Männliche Einzahl: *un livre* (ein Buch), *le livre* (das Buch)." },
			{ text: "des livres · les livres", say: "Mehrzahl: *des livres*, *les livres*. Das *-s* am Ende bleibt stumm." },
			{ text: "une trousse · la trousse", say: "Weibliche Einzahl: *une trousse*, *la trousse*." },
			{ text: "l’école", say: "Vor Vokal oder stummem h werden *le* und *la* zu *l’*." },
		],
	},
	finalLook: "2",
	hook: "Auf dem Tisch liegen Schulsachen. Tipp an, wie Artikel und Mehrzahl funktionieren!",
	found: "Lerne jedes Nomen direkt mit Artikel – das Geschlecht weicht oft vom Deutschen ab.",
	pieces: [
		{
			kind: "text",
			title: "Unbestimmte Artikel: un, une, des",
			text: "*Un* steht vor männlichen, *une* vor weiblichen Nomen. Im Plural steht *des* und meist ein stummes *-s*.",
			look: "1",
			chips: [
				[c("subject", "un livre", "männlich"), c("verb", "une table", "weiblich")],
				[c("object", "des livres", "Plural"), c("object", "des tables", "Plural")],
			],
		},
		{
			kind: "text",
			title: "Bestimmte Artikel: le, la, l’, les",
			text: "Vor Vokal oder stummem *h* werden *le* und *la* zu *l’* (*l’école*). Im Plural steht immer *les*.",
			look: "4",
			chips: [
				[c("subject", "le stylo"), c("verb", "la trousse"), c("helper", "l’école", "vor Vokal"), c("object", "les cahiers", "Plural")],
			],
		},
		{
			kind: "text",
			title: "Warum immer mit Artikel lernen?",
			text: "Das Genus kann anders sein als im Deutschen: *le livre* (das Buch), *la table* (der Tisch). Der Artikel zeigt es dir sofort.",
			look: "3",
			chips: [
				[c("subject", "le livre", "männlich"), c("verb", "la table", "weiblich")],
			],
		},
	],
	rounds: [
		place(
			"boxes",
			"Bestimmter Artikel gesucht",
			"Lege jedes Nomen zum passenden bestimmten Artikel.",
			[
				["le", "*le*", "subject"],
				["la", "*la*", "verb"],
				["l", "*l’*", "helper"],
				["les", "*les*", "object"],
			],
			[
				["livre", "le", "*un livre* ist männlich Einzahl."],
				["stylo", "le", "*un stylo* ist männlich Einzahl."],
				["table", "la", "*une table* ist weiblich Einzahl."],
				["trousse", "la", "*une trousse* ist weiblich Einzahl."],
				["école", "l", "*école* beginnt mit Vokal *é*."],
				["cahiers", "les", "Schau auf das *-s* am Wortende: Plural!"],
			],
			"*le*, *la*, *l’*, *les* – jedes Nomen sitzt an seinem Platz!",
		),
		mixer(
			"Einzahl oder Mehrzahl?",
			"Wähle die richtige Form für den Schultisch.",
			null,
			[
				["~Ein Buch:", [
					["un livre", "Männliche Einzahl ohne *-s*.", true],
					["une livre", "*livre* (Buch) ist männlich."],
					["des livres", "*des* ist schon die Mehrzahl."],
				]],
				["~Mehrere Hefte:", [
					["un cahiers", "*un* passt nur zur Einzahl."],
					["des cahiers", "*des* + *-s* am Nomen: richtig!", true],
					["des cahier", "Im Plural fehlt das *-s* am Nomen."],
				]],
				["~Die Schule:", [
					["la école", "Vor Vokal *é* wird *la* zu *l’* verkürzt."],
					["l’école", "Vor Vokal steht *l’*.", true],
					["les école", "*les* verlangt ein Nomen im Plural."],
				]],
			],
			"Artikel und Endung passen zusammen!",
		),
		mark(
			"text",
			"Pluralformen aufspüren",
			"Tippe die drei Ausdrücke im Plural an.",
			[
				["des livres", "*des* + *-s*: Plural!", true],
				["un stylo", "*un* zeigt Einzahl."],
				["les tables", "*les* + *-s*: Plural!", true],
				["l’école", "*l’* steht nur im Singular."],
				["des cahiers", "*des* + *-s*: Plural!", true],
				["la trousse", "*la* zeigt weibliche Einzahl."],
			],
			"Drei Pluralformen sicher erkannt!",
		),
	],
	tips: [
		"Aus *un* wird im Plural *des*, ans Nomen kommt ein *-s*.",
		"*école* beginnt mit dem Vokal *é*.",
		"Hänge an *table* die regelmäßige Pluralendung an.",
	],
	slips: [
		"*une* ist weibliche Einzahl – im Plural steht *des*.",
		"*le livre* ist die bestimmte Einzahl, nicht der Plural.",
	],
	extra: reqChoice(
		"p3",
		"Warum lohnt es sich, französische Nomen immer mit Artikel zu lernen?",
		"~Der Artikel zeigt das grammatische Geschlecht, das vom Deutschen abweichen kann.",
		[
			["~Ohne Artikel kann man kein stummes -s im Plural aussprechen.", "Das *-s* im Plural ist stumm – der Artikel verrät vor allem das Genus."],
			["~Im Französischen gibt es wie im Deutschen drei Geschlechter.", "Französisch kennt nur männlich und weiblich, kein Neutrum."],
		],
		"Der Artikel zeigt sofort, ob ein Nomen männlich (*le/un*) oder weiblich (*la/une*) ist – oft anders als im Deutschen.",
		"Vergleiche *la table* (der Tisch) und *le livre* (das Buch).",
	),
	bonus: [
		bonusTap(
			"b1",
			"Vor welchen Nomen steht der bestimmte Artikel *l’*? Tippe alle an.",
			["école", "table", "hôtel", "stylo", "ami"],
			[0, 2, 4],
			"*école*, *hôtel* (stummes h) und *ami* beginnen mit Vokal oder stummem h und verlangen *l’*.",
			"Prüfe den Anfangslaut jedes Nomens: Vokal oder stummes h?",
		),
		bonusChoice(
			"b2",
			"Du hast schon über eine bestimmte Katze gesprochen. Welcher Satz passt beim zweiten Erwähnen?",
			"Le chat est noir.",
			[
				["Un chat est noir.", "*Un* nutzt man meist beim ersten Nennen einer unbekannten Katze."],
				["Des chat est noir.", "*Des* ist Plural und passt nicht zu *chat* und *est*."],
			],
			"Bei einer bereits bekannten Sache oder einem bekannten Tier steht der bestimmte Artikel: *Le chat est noir.*",
		),
	],
	again: "Material und Erklärung noch einmal lesen",
	jobs: [
		"Nenne vier Dinge in deiner Schultasche im Singular und im Plural.",
		"Erkläre auf Deutsch mit zwei Beispielen, warum man Nomen mit Artikel lernt.",
	],
	starts: ["Un livre, des …", "Une trousse, des …", "L’école …"],
	card: "Un livre, des livres ; l’école !",
};

const famille: StudioLesson = {
	id: "f6-2-famille",
	topic: "Familie und Possessivbegleiter",
	picture: family,
	explore: {
		kind: "choose",
		options: [
			{ text: "mon père", say: "*père* ist männlich → *mon père*.", at: [...FAMILY.pere, 58] },
			{ text: "ma mère", say: "*mère* ist weiblich → *ma mère*.", at: [...FAMILY.mere, 58] },
			{ text: "mes parents", say: "Mehrzahl: immer *mes* → *mes parents*.", at: [...FAMILY.parents, 56] },
			{ text: "mon amie", say: "Achtung! *amie* ist weiblich, beginnt aber mit Vokal → *mon amie*.", at: [...FAMILY.amie, 58] },
		],
	},
	finalLook: "4",
	hook: "Lina zeigt dir ihre Familie und Zoé. Tipp eine Person oder einen Begriff an!",
	found: "*mon, ma, mes* richten sich nach dem Besitzwort – vor Vokal wird *ma* zu *mon*.",
	pieces: [
		{
			kind: "text",
			title: "Das Besitzwort entscheidet",
			text: "*mon / ton / son* stehen bei männlichen Nomen, *ma / ta / sa* bei weiblichen, *mes / tes / ses* im Plural.",
			look: "1",
			chips: [
				[c("subject", "mon père", "m."), c("verb", "ma mère", "w."), c("object", "mes parents", "Pl.")],
				[c("owner", "ton frère · ta sœur · tes amis")],
			],
		},
		{
			kind: "text",
			title: "Ausnahme vor Vokal: mon amie",
			text: "Beginnt ein weibliches Nomen mit Vokal oder stummem *h*, nimmst du *mon / ton / son* statt *ma / ta / sa*.",
			look: "4",
			chips: [[c("helper", "mon", "vor Vokal"), c("verb", "amie", "weiblich")]],
		},
		{
			kind: "text",
			title: "Subjektpronomen ersetzen Namen",
			text: "*Lina et Zoé* → *elles* (nur weiblich). Sobald ein Junge dabei ist, steht *ils*: *Lina et Paul* → *ils*.",
			look: "3",
			chips: [
				[c("verb", "Lina et Zoé → elles")],
				[c("subject", "Lina et Paul → ils")],
			],
		},
	],
	rounds: [
		place(
			"boxes",
			"mon, ma oder mes?",
			"Lege jedes Nomen zum passenden Possessivbegleiter.",
			[
				["mon", "*mon*", "subject"],
				["ma", "*ma*", "verb"],
				["mes", "*mes*", "object"],
			],
			[
				["père", "mon", "*le père* ist männlich."],
				["frère", "mon", "*le frère* ist männlich."],
				["amie", "mon", "*amie* beginnt mit Vokal – deshalb *mon* statt *ma*!"],
				["mère", "ma", "*la mère* ist weiblich und beginnt mit Konsonant."],
				["famille", "ma", "*la famille* ist weiblich und beginnt mit Konsonant."],
				["parents", "mes", "*parents* ist Mehrzahl."],
			],
			"*mon amie* hast du dir gemerkt – super!",
		),
		mixer(
			"Namen durch Pronomen ersetzen",
			"Wähle das passende Subjektpronomen.",
			null,
			[
				["~Lina et Zoé:", [
					["Elles", "Zwei Mädchen → *elles*.", true],
					["Ils", "*Ils* steht nur, wenn mindestens ein Junge dabei ist."],
					["Elle", "Es sind zwei Personen, also Plural."],
				]],
				["~Paul et Lina:", [
					["Elles", "Paul ist dabei – bei gemischten Gruppen steht *ils*."],
					["Ils", "Gemischte Gruppe → *ils*.", true],
					["Il", "Es sind zwei Personen, also Plural."],
				]],
				["~Sam et moi:", [
					["Nous", "Jemand und ich = wir (*nous*).", true],
					["Vous", "*Vous* wäre „ihr“, ohne dich selbst."],
					["Ils", "Du gehörst selbst dazu, also *nous*."],
				]],
			],
			"Alle Subjektpronomen sitzen!",
		),
		place(
			"rows",
			"Wem gehört was?",
			"Verbinde jede Person mit dem passenden Begleiter für *père* (m.), *mère* (w.) und *amis* (Pl.).",
			[
				["je", "mein Vater (*je*)", "subject"],
				["tu", "deine Mutter (*tu*)", "verb"],
				["elle", "ihre Freunde (*elle*)", "object"],
			],
			[
				["mon père", "je", "*je* → *mon* vor männlichem Nomen."],
				["ta mère", "tu", "*tu* → *ta* vor weiblichem Nomen."],
				["ses amis", "elle", "*il/elle* → *ses* im Plural."],
			],
			"*mon / ton / son*, *ma / ta / sa*, *mes / tes / ses* klar getrennt!",
		),
	],
	tips: [
		"Lina spricht über sich selbst; *mère* ist weiblich Einzahl.",
		"Es sind zwei Mädchen – wähle das weibliche Pluralpronomen.",
		"*amie* beginnt mit dem Vokal *a*.",
	],
	slips: [
		"*mère* ist weiblich und beginnt mit Konsonant, nicht mit Vokal.",
		"*mes* steht im Plural; es ist nur eine Mutter gemeint.",
	],
	extra: reqChoice(
		"p3",
		"Wie sagst du „seine Eltern“ (Plural) auf Französisch?",
		"ses parents",
		[
			["son parents", "*son* steht nur im Singular; *parents* ist Mehrzahl."],
			["sa parents", "*sa* steht nur bei weiblichem Singular."],
		],
		"Im Plural steht für männliche und weibliche Nomen dieselbe Form: *ses parents*.",
		"Achte darauf, dass *parents* in der Mehrzahl steht.",
	),
	bonus: [
		bonusChoice(
			"b1",
			"Was kann *son père* auf Deutsch bedeuten?",
			"~sein Vater oder ihr Vater",
			[
				["~nur sein Vater, nie ihr Vater", "Im Französischen richtet sich *son* nach *père*, nicht nach dem Besitzer."],
				["~nur ihr Vater, weil son weiblich ist", "*son* richtet sich nach dem männlichen Nomen *père*."],
			],
			"*Son* richtet sich nach dem männlichen Besitzwort *père* – egal ob ein Junge oder ein Mädchen gemeint ist: „sein Vater“ oder „ihr Vater“.",
		),
		bonusTap(
			"b2",
			"Welche Paare ersetzt du mit *elles*? Tippe alle an.",
			["Lina et Inès", "Lina et Sam", "Zoé et Nathalie", "Paul et Noé"],
			[0, 2],
			"*Lina et Inès* sowie *Zoé et Nathalie* sind rein weibliche Gruppen → *elles*. Gemischte und männliche Gruppen nehmen *ils*.",
			"*Elles* steht nur für rein weibliche Gruppen.",
		),
	],
	again: "Material und Erklärung noch einmal lesen",
	jobs: [
		"Stelle eine Fantasiefamilie in vier Sätzen mit *mon, ma, mes* und *il/elle* vor.",
		"Erkläre auf Deutsch den Unterschied zwischen *mon amie* und *ma mère*.",
	],
	starts: ["Voici ma …", "Mon père s’appelle …", "Ils habitent …"],
	card: "Voici ma mère et mon amie Zoé.",
};

const animaux: StudioLesson = {
	id: "f6-2-animaux",
	topic: "Tiere und Plural auf -x",
	picture: animals,
	explore: {
		kind: "choose",
		options: [
			{ text: "un chat → des chats", say: "Regelmäßig: einfach *-s* anhängen (*des chats*)." },
			{ text: "un animal → des animaux", say: "Aus *-al* wird *-aux*: *un animal → des animaux*." },
			{ text: "un cadeau → des cadeaux", say: "Nach *-eau* steht *-x*: *un cadeau → des cadeaux*." },
			{ text: "un jeu → des jeux", say: "Nach *-eu* steht *-x*: *un jeu → des jeux*." },
		],
	},
	finalLook: "1",
	hook: "Im Innenhof verdoppeln sich Tiere und Geschenke. Tipp die Paare an!",
	found: "Neben dem normalen *-s* bilden *animal/animaux*, *cadeau/cadeaux* und *jeu/jeux* den Plural mit *-x*.",
	pieces: [
		{
			kind: "text",
			title: "Meistens ein stummes -s",
			text: "Die meisten Nomen hängen im Plural einfach *-s* an: *un chat → des chats*, *un chien → des chiens*.",
			look: "0",
			chips: [[c("subject", "un chat"), c("object", "des chat**s**")]],
		},
		{
			kind: "text",
			title: "Aus -al wird -aux",
			text: "Bei *un animal* ändert sich das Ende hörbar: *des animaux* (auch *un cheval → des chevaux*).",
			look: "1",
			chips: [[c("subject", "un anim**al**"), c("verb", "des anim**aux**")]],
		},
		{
			kind: "text",
			title: "Nach -eau und -eu steht -x",
			text: "Merke dir als feste Paare: *un cadeau → des cadeaux* und *un jeu → des jeux*.",
			look: "2",
			chips: [
				[c("object", "un cadeau → des cadeau**x**")],
				[c("time", "un jeu → des jeu**x**")],
			],
		},
	],
	rounds: [
		place(
			"boxes",
			"Plural mit -s oder -x?",
			"Sortiere jedes Nomen in die richtige Plural-Kiste.",
			[
				["s", "Plural mit -s", "subject"],
				["x", "Plural mit -x", "verb"],
			],
			[
				["chat", "s", "*un chat → des chats*."],
				["chien", "s", "*un chien → des chiens*."],
				["livre", "s", "*un livre → des livres*."],
				["animal", "x", "*un animal → des animaux*."],
				["cadeau", "x", "*un cadeau → des cadeaux*."],
				["jeu", "x", "*un jeu → des jeux*."],
			],
			"Alle sechs Pluralformen sicher getrennt!",
		),
		mixer(
			"Im Tier- und Geschenkeladen",
			"Wähle die richtige Mehrzahl.",
			null,
			[
				["~Zwei Tiere: deux", [
					["animaux", "Aus *-al* wird *-aux*.", true],
					["animals", "*animal* hat einen unregelmäßigen Plural auf *-aux*."],
					["animalx", "*-al* verwandelt sich ganz zu *-aux*."],
				]],
				["~Drei Geschenke: trois", [
					["cadeaus", "Nach *-eau* steht ein *-x*, kein *-s*."],
					["cadeaux", "Nach *-eau* steht *-x*: richtig!", true],
					["cadeau", "Bei *trois* brauchst du den Plural."],
				]],
				["~Zwei Spiele: deux", [
					["jeus", "Nach *-eu* steht ein *-x*, kein *-s*."],
					["jeux", "Nach *-eu* steht *-x*: richtig!", true],
					["jeu", "Bei *deux* brauchst du den Plural."],
				]],
			],
			"*animaux*, *cadeaux*, *jeux* – perfekt!",
		),
		mark(
			"text",
			"Unregelmäßige Pluralformen finden",
			"Tippe die drei Nomen mit *-x*-Plural an.",
			[
				["animaux", "Unregelmäßiger Plural von *animal*.", true],
				["chats", "Regelmäßiger Plural mit *-s*."],
				["cadeaux", "Plural auf *-x* nach *-eau*.", true],
				["chiens", "Regelmäßiger Plural mit *-s*."],
				["jeux", "Plural auf *-x* nach *-eu*.", true],
				["livres", "Regelmäßiger Plural mit *-s*."],
			],
			"Drei *-x*-Plurale auf einen Blick erkannt!",
		),
	],
	tips: [
		"Bei *animal* verwandelt sich *-al* im Plural zu *-aux*.",
		"Wörter auf *-eau* erhalten im Plural ein *-x*.",
		"Auch *jeu* bekommt im Plural ein *-x*.",
	],
	slips: [
		"*animals* überträgt das Englische – im Französischen heißt es *animaux*.",
		"*deux* verlangt den Plural, nicht den Singular *animal*.",
	],
	extra: reqChoice(
		"p3",
		"Welcher Plural ist richtig gebildet?",
		"des gâteaux",
		[
			["des gâteaus", "Wörter auf *-eau* bilden den Plural mit *-x*, nicht mit *-s*."],
			["des chateauxs", "Auf *-x* folgt kein zusätzliches *-s*."],
		],
		"Wie *cadeau → cadeaux* endet auch *gâteau* auf *-eau* und bildet den Plural *des gâteaux*.",
		"Schau auf die Endung *-eau* wie bei *cadeau*.",
	),
	bonus: [
		bonusTap(
			"b1",
			"In der Liste stehen zwei falsche Pluralformen. Tippe beide an.",
			["des chats", "des animals", "des jeux", "des cadeaus"],
			[1, 3],
			"*des animals* (richtig: *des animaux*) und *des cadeaus* (richtig: *des cadeaux*) bilden ihren Plural mit *-aux* bzw. *-x*.",
			"Prüfe die Wörter auf *-al* und *-eau*.",
		),
		bonusType(
			"b2",
			"Wende das Muster *animal → animaux* an: *un cheval* (ein Pferd) → *deux ___*.",
			["chevaux"],
			"Genau wie *animal → animaux* wird *un cheval* im Plural zu *deux chevaux*.",
			"Ersetze die Endung *-al* durch *-aux*.",
		),
	],
	again: "Material und Erklärung noch einmal lesen",
	jobs: [
		"Schreibe vier Sätze über Haustiere oder Lieblingsspiele mit *animaux*, *cadeaux* oder *jeux*.",
		"Erstelle eine kleine Merkliste mit vier Nomen auf *-s* und drei auf *-x*.",
	],
	starts: ["J’aime les …", "J’ai deux …", "Voici des …"],
	card: "Deux animaux, trois cadeaux, des jeux !",
};

const accord: StudioLesson = {
	id: "f6-2-accord",
	topic: "Adjektive: Form und Stellung",
	picture: accordSquare,
	explore: {
		kind: "words",
		slots: [
			["deux petites maisons blanches", "deux grandes places rouges", "des vélos verts au parc"],
		],
		goal: "a1",
		say: "Beides passt zusammen: *grandes* steht vor *places*, die Farbe *rouges* dahinter!",
		also: {
			a0: "*petites* (vorne) und *blanches* (hinten) passen beide zu weiblich Plural *maisons*.",
			a2: "*verts* steht hinter *vélos* und trägt *-s* für männlich Plural.",
		},
	},
	finalLook: "a0",
	hook: "Schau auf den Platz in Montpellier! Wähle die roten Plätze und achte auf die Adjektive.",
	found: "*petit* und *grand* stehen meist vor dem Nomen, Farben dahinter – und die Endung passt sich dem Nomen an.",
	pieces: [
		{
			kind: "text",
			title: "Angleichung an das Nomen",
			text: "Weiblich bekommt meist *-e*, Plural *-s*: *vert → verte → verts → vertes*. Bei *blanc* heißt weiblich *blanche(s)*.",
			look: "a0",
			chips: [
				[c("subject", "un vélo vert"), c("object", "des vélos vert**s**")],
				[c("verb", "une petite maison blanch**e**"), c("object", "deux petites maisons blanch**es**")],
			],
		},
		{
			kind: "text",
			title: "Davor oder dahinter?",
			text: "Kurze häufige Adjektive wie *petit, grand, beau* stehen meist vor dem Nomen; Farben wie *blanc, rouge, vert* stehen dahinter.",
			look: "a1",
			chips: [
				[c("helper", "deux grandes", "davor"), c("subject", "places", "Nomen"), c("verb", "rouges", "Farbe dahinter")],
			],
		},
		{
			kind: "text",
			title: "Beide Endungen prüfen",
			text: "Stehen zwei Adjektive beim selben Nomen, passen sich beide an: *deux petites maisons blanches*, *deux grandes places rouges*.",
			look: "a2",
			chips: [
				[c("subject", "une petite rue", "w. Sg."), c("object", "deux grandes places rouges", "w. Pl.")],
			],
		},
	],
	rounds: [
		place(
			"boxes",
			"Vor oder hinter das Nomen?",
			"Sortiere die Adjektive nach ihrer üblichen Stellung.",
			[
				["before", "meist vor dem Nomen", "helper"],
				["after", "meist hinter dem Nomen", "verb"],
			],
			[
				["petit / petite", "before", "Kurze Größenwörter stehen meist davor."],
				["grand / grande", "before", "*grand* steht wie *petit* meist vor dem Nomen."],
				["beau / belle", "before", "*un beau parc*: *beau* steht davor."],
				["blanc / blanche", "after", "Farben stehen im Französischen dahinter."],
				["rouge", "after", "Farben stehen hinter dem Nomen."],
				["vert / verte", "after", "Farben stehen hinter dem Nomen."],
			],
			"Größe und *beau* davor, Farben dahinter!",
		),
		mixer(
			"Adjektiv genau anpassen",
			"Wähle jeweils die passende Form.",
			null,
			[
				["une maison", [
					["blanche", "*maison* ist weiblich Einzahl → *blanche*.", true],
					["blanc", "*blanc* ist männlich."],
					["blanches", "Es ist nur *une* maison (Einzahl)."],
				]],
				["des vélos", [
					["vert", "*vélos* ist Plural – das *-s* fehlt."],
					["verts", "Männlich Plural → *verts*.", true],
					["vertes", "*le vélo* ist männlich, nicht weiblich."],
				]],
				["deux", [
					["grandes places rouges", "*places* ist weiblich Plural, Größe davor, Farbe dahinter.", true],
					["places grandes rouges", "*grandes* steht vor *places*."],
					["grands places rouges", "*la place* ist weiblich → *grandes*."],
				]],
			],
			"Form und Stellung stimmen perfekt!",
		),
		place(
			"train",
			"Satzgruppe bauen",
			"Baue *deux grandes places rouges* in der richtigen Reihenfolge.",
			[
				["n", "Zahl", "time"],
				["a1", "Größe", "helper"],
				["noun", "Nomen", "subject"],
				["a2", "Farbe", "verb"],
			],
			[
				["deux", "n", "Die Zahl steht ganz vorn."],
				["grandes", "a1", "*grandes* steht vor dem Nomen."],
				["places", "noun", "Das Nomen steht zwischen Größe und Farbe."],
				["rouges", "a2", "Die Farbe steht hinter dem Nomen."],
			],
			"*deux grandes places rouges* – genau wie im Französischen üblich!",
		),
	],
	tips: [
		"*maisons* ist weiblich Plural – *petites* davor, *blanches* dahinter.",
		"*vélos* ist männlich Plural: hänge *-s* an *vert*.",
		"*rue* ist weiblich Einzahl: hänge *-e* an *petit*.",
	],
	slips: [
		"*maison* ist weiblich → *petites* und *blanches*, nicht männlich.",
		"*petite* steht vor *maisons*, und im Plural fehlt bei *blanche* das *-s*.",
	],
	extra: reqType(
		"p3",
		"Übersetze ins Französische: zwei große rote Plätze (*la place*).",
		["deux grandes places rouges"],
		"*la place* ist weiblich: *deux grandes places rouges* (*grandes* davor, *rouges* dahinter, beides mit *-es*).",
		"Setze *grandes* vor *places* und *rouges* dahinter.",
	),
	bonus: [
		bonusTap(
			"b1",
			"In welchen zwei Ausdrücken stimmt die Adjektivform oder Stellung NICHT? Tippe beide an.",
			["un parc vert", "une maison blanc", "des places grandes", "deux petites rues"],
			[1, 2],
			"*une maison blanc* muss *blanche* heißen (weiblich), und *grandes* steht vor dem Nomen (*de grandes places*).",
			"Prüfe Geschlecht bei *maison* und die Stellung von *grandes*.",
		),
		bonusChoice(
			"b2",
			"Welcher Satz beschreibt eine kleine grüne Tasche (*un sac*) richtig?",
			"Voici un petit sac vert.",
			[
				["Voici un sac petit vert.", "*petit* steht vor dem Nomen *sac*."],
				["Voici un petite sac verte.", "*le sac* ist männlich – ohne weibliches *-e*."],
			],
			"*un sac* ist männlich Einzahl, *petit* steht davor und die Farbe *vert* dahinter: *Voici un petit sac vert.*",
		),
	],
	again: "Material und Erklärung noch einmal lesen",
	jobs: [
		"Beschreibe einen Platz in drei Sätzen mit Größe und Farbe.",
		"Beschreibe drei Dinge im Zimmer mit jeweils zwei passenden Adjektiven.",
	],
	starts: ["Voici une grande …", "À droite, il y a …", "À gauche, …"],
	card: "Deux petites maisons blanches.",
};

const demonstratifs: StudioLesson = {
	id: "f6-2-demonstratifs",
	topic: "Demonstrativbegleiter ce, cet, cette, ces",
	picture: demonstratives,
	explore: {
		kind: "choose",
		options: [
			{ text: "ce sac", say: "*le sac* (männlich, Konsonant) → *ce sac*.", at: [...DEMO_SPOTS.sac, 56] },
			{ text: "cette veste", say: "*la veste* (weiblich) → *cette veste*.", at: [...DEMO_SPOTS.veste, 56] },
			{ text: "ces chaussures", say: "Plural (immer *ces*) → *ces chaussures*.", at: [...DEMO_SPOTS.chaussures, 58] },
			{ text: "cet hôtel", say: "*l’hôtel* (männlich, stummes h) → *cet hôtel*!", at: [...DEMO_SPOTS.hotel, 62] },
		],
	},
	finalLook: "4",
	hook: "Nina zeigt auf Dinge am Markt und das Hotel. Tipp an, welches Zeigewort passt!",
	found: "*ce* (m. Konsonant), *cet* (m. Vokal/stummes h), *cette* (w.), *ces* (Plural).",
	pieces: [
		{
			kind: "text",
			title: "ce und cet bei männlichen Nomen",
			text: "Vor Konsonant steht *ce* (*ce sac*). Vor Vokal oder stummem *h* steht *cet*: *cet hôtel*, *cet arbre*.",
			look: "4",
			chips: [
				[c("subject", "ce sac", "m. + Konsonant")],
				[c("helper", "cet hôtel", "m. + stummes h"), c("helper", "cet arbre", "m. + Vokal")],
			],
		},
		{
			kind: "text",
			title: "cette bei weiblichen Nomen",
			text: "Bei weiblichen Nomen im Singular steht immer *cette* – auch vor Vokal: *cette veste*, *cette rue*, *cette école*.",
			look: "2",
			chips: [[c("verb", "cette veste"), c("verb", "cette rue"), c("verb", "cette école")]],
		},
		{
			kind: "text",
			title: "ces im Plural",
			text: "Für alle Nomen im Plural (männlich und weiblich) gibt es nur eine Form: *ces* (*ces chaussures*, *ces livres*).",
			look: "3",
			chips: [[c("object", "ces chaussures", "w. Pl."), c("object", "ces sacs", "m. Pl.")]],
		},
	],
	rounds: [
		place(
			"boxes",
			"ce, cet, cette oder ces?",
			"Sortiere jedes Nomen zum passenden Demonstrativbegleiter.",
			[
				["ce", "*ce*", "subject"],
				["cet", "*cet*", "helper"],
				["cette", "*cette*", "verb"],
				["ces", "*ces*", "object"],
			],
			[
				["sac", "ce", "*le sac* ist männlich und beginnt mit Konsonant."],
				["lieu", "ce", "*le lieu* ist männlich und beginnt mit Konsonant."],
				["hôtel", "cet", "*l’hôtel* ist männlich mit stummem *h*."],
				["arbre", "cet", "*un arbre* ist männlich und beginnt mit Vokal *a*."],
				["veste", "cette", "*la veste* ist weiblich Einzahl."],
				["rue", "cette", "*la rue* ist weiblich Einzahl."],
				["chaussures", "ces", "*chaussures* ist Mehrzahl."],
			],
			"Alle vier Demonstrativbegleiter klar unterschieden!",
		),
		mixer(
			"Auf dem Markt mit Nina",
			"Wähle den richtigen Begleiter vor jedem Nomen.",
			null,
			[
				["Regarde", [
					["cet arbre !", "*un arbre* ist männlich mit Vokal → *cet*.", true],
					["ce arbre !", "Vor Vokal *a* wird *ce* zu *cet*."],
					["cette arbre !", "*arbre* ist männlich, nicht weiblich."],
				]],
				["J’aime", [
					["ce veste.", "*la veste* ist weiblich → *cette*."],
					["cette veste.", "Weiblich Einzahl → *cette*.", true],
					["ces veste.", "*veste* steht im Singular."],
				]],
				["Tu prends", [
					["ces chaussures ?", "Plural → immer *ces*.", true],
					["cette chaussures ?", "*chaussures* ist Plural."],
					["cet chaussures ?", "*cet* steht nur vor männlichem Singular mit Vokal/h."],
				]],
			],
			"Nina kauft sicher ein – kein Zeigewort mehr verwechselt!",
		),
		mark(
			"text",
			"Wo steht cet?",
			"Tippe die beiden Nomen an, die *cet* verlangen.",
			[
				["hôtel (m.)", "Männlich mit stummem *h* → *cet hôtel*.", true],
				["sac (m.)", "Beginnt mit Konsonant *s* → *ce sac*."],
				["arbre (m.)", "Männlich mit Vokal *a* → *cet arbre*.", true],
				["école (w.)", "Weiblich → *cette école* (nicht *cet*!)."],
				["livres (Pl.)", "Plural → *ces livres*."],
			],
			"Nur männlich Singular mit Vokal oder stummem h braucht *cet*!",
		),
	],
	tips: [
		"*hôtel* ist männlich und beginnt mit stummem *h*.",
		"*arbre* ist männlich und beginnt mit dem Vokal *a*.",
		"*chaussures* steht im Plural.",
	],
	slips: [
		"*cette* steht bei weiblichen Nomen; *un hôtel* ist männlich.",
		"*ces* ist Plural; in der Szene geht es um ein einzelnes Hotel.",
	],
	extra: reqChoice(
		"p3",
		"Welcher Begleiter passt vor *école* (weiblich, Einzahl)?",
		"cette école",
		[
			["cet école", "*cet* steht nur bei männlichen Nomen; *école* ist weiblich."],
			["ces école", "*école* steht hier im Singular, nicht im Plural."],
		],
		"Bei weiblichen Nomen im Singular steht immer *cette*, auch vor einem Vokal: *cette école*.",
		"Überlege zuerst, ob *école* männlich oder weiblich ist.",
	),
	bonus: [
		bonusTap(
			"b1",
			"Welche zwei Kombinationen sind FALSCH? Tippe beide an.",
			["cet ami", "ce hôtel", "cette amie", "cet rue"],
			[1, 3],
			"*hôtel* ist männlich mit stummem h (*cet hôtel*), und *rue* ist weiblich mit Konsonant (*cette rue*).",
			"Prüfe Genus und Anfangslaut bei *hôtel* und *rue*.",
		),
		bonusType(
			"b2",
			"Setze den ganzen Satz in den Plural: *Cet hôtel est grand.*",
			["Ces hôtels sont grands.", "Ces hôtels sont grands"],
			"Im Plural werden Demonstrativbegleiter, Nomen, Verb und Adjektiv angepasst: *Ces hôtels sont grands.*",
			"Denke an *Ces*, Plural-*-s* bei *hôtels* und *grands* sowie *sont* statt *est*.",
		),
	],
	again: "Marktszene und Text noch einmal lesen",
	jobs: [
		"Schreibe vier Sätze über Dinge auf dem Markt mit *ce, cet, cette* und *ces*.",
		"Erkläre auf Deutsch den Unterschied zwischen *ce sac* und *cet hôtel*.",
	],
	starts: ["Ce sac est …", "Cette veste …", "Cet hôtel …"],
	card: "Ce sac, cet hôtel, cette veste, ces chaussures !",
};

const maison: StudioLesson = {
	id: "f6-2-maison",
	topic: "Ortsangaben, il y a und au/du",
	picture: neighbourhood,
	explore: {
		kind: "choose",
		options: [
			{ text: "À gauche", say: "*À gauche, il y a une maison.* – Links steht ein Haus.", at: [...PLACES.maison, 64] },
			{ text: "devant la maison", say: "*Le chat est devant la maison.* – Die Katze sitzt vor dem Haus.", at: [...PLACES.chat, 54] },
			{ text: "au parc", say: "*À droite, je vais au parc.* (*à + le = au*!)", at: [...PLACES.parc, 64] },
			{ text: "Il y a", say: "*Il y a* entspricht englisch *there is / there are* – bleibt aber immer gleich!", at: [...PLACES.velo, 58] },
		],
	},
	finalLook: "3",
	hook: "Beschreibe das Viertel! Tipp Haus, Katze, Fahrrad oder Park an.",
	found: "*à gauche / à droite* beschreiben das Bild; *à + le = au*, *de + le = du*, und *il y a* bleibt im Plural gleich.",
	pieces: [
		{
			kind: "text",
			title: "Bild beschreiben und il y a",
			text: "*À gauche* (links), *à droite* (rechts), *devant* (vor), *derrière* (hinter), *dans* (in), *sur* (auf). *Il y a* entspricht englisch *there is / there are* und bleibt immer gleich.",
			look: "4",
			chips: [
				[c("place", "à gauche", "links"), c("place", "à droite", "rechts"), c("place", "devant · derrière")],
				[c("helper", "Il y a", "there is / there are")],
			],
		},
		{
			kind: "text",
			title: "Verschmelzung mit à und de",
			text: "*à + le = au*, *à + les = aux*; *de + le = du*, *de + les = des*. Mit *la* und *l’* bleibt alles getrennt!",
			look: "3",
			chips: [
				[c("verb", "à + le = au"), c("verb", "à + les = aux")],
				[c("object", "de + le = du"), c("object", "de + les = des")],
			],
		},
		{
			kind: "text",
			title: "Getrennt vor la und l’",
			text: "Vor *la* und *l’* verschmilzt nichts: *à la maison*, *à l’école*, *de la maison*.",
			look: "1",
			chips: [
				[c("place", "à la maison"), c("place", "à l’école"), c("place", "de la maison")],
			],
		},
	],
	rounds: [
		spot(
			"Finde es im Bild!",
			"Lies den Satz und tippe die richtige Stelle im Bild an.",
			"0",
			[
				["maison", ...PLACES.maison, "das Haus links", 66],
				["chat", ...PLACES.chat, "die Katze vor dem Haus", 52],
				["velo", ...PLACES.velo, "das Fahrrad in der Mitte", 58],
				["parc", ...PLACES.parc, "der Park rechts", 68],
			],
			[
				["À gauche, il y a une maison.", "maison", "*à gauche* bedeutet links."],
				["Le chat est devant la maison.", "chat", "*devant* heißt vor – suche das Tier."],
				["À droite, il y a un parc.", "parc", "*à droite* bedeutet rechts."],
			],
			"Links, rechts und davor sicher im Bild gefunden!",
		),
		place(
			"rows",
			"Zusammenziehen oder getrennt?",
			"Lege das richtige Ergebnis in jede Zeile.",
			[
				["au", "*à + le parc*", "verb"],
				["aux", "*à + les enfants*", "verb"],
				["ala", "*à + la maison*", "place"],
				["du", "*de + le jardin*", "object"],
			],
			[
				["au parc", "au", "*à + le* wird zu *au*."],
				["aux enfants", "aux", "*à + les* wird zu *aux*."],
				["à la maison", "ala", "Mit *la* bleibt es getrennt."],
				["du jardin", "du", "*de + le* wird zu *du*."],
			],
			"*au*, *aux*, *du* und getrenntes *à la* sitzen!",
		),
		mixer(
			"Englisch vergleichen und Sätze bauen",
			"Wähle jeweils die richtige französische Form.",
			null,
			[
				["~There are two trees →", [
					["Il y a deux arbres.", "*Il y a* ändert sich im Plural nicht.", true],
					["Ils y ont deux arbres.", "*Il y a* bleibt im Plural unverändert."],
				]],
				["~Ich gehe in die Schule:", [
					["Je vais à l’école.", "Vor *l’* bleibt *à* getrennt.", true],
					["Je vais au école.", "Vor *l’école* verschmilzt *à* nicht."],
				]],
				["~Die Tür des Gartens:", [
					["la porte du jardin", "*de + le jardin = du jardin*.", true],
					["la porte de le jardin", "*de + le* muss zu *du* verschmelzen."],
				]],
			],
			"Verschmelzungen und *il y a* beherrschst du jetzt sicher!",
		),
	],
	tips: [
		"*à + le* wird immer zu einem kurzen Wort mit zwei Buchstaben.",
		"*de + le* verschmilzt zu einem kurzen Wort mit d.",
		"*à + les* wird zu einem Wort mit x am Ende.",
	],
	slips: [
		"*à le* gibt es im Französischen nicht – es verschmilzt zu *au*.",
		"*aux* steht nur im Plural (*à + les*), *le parc* ist Einzahl.",
	],
	extra: reqChoice(
		"p3",
		"Wie heißt „links“ auf Französisch?",
		"à gauche",
		[
			["à droite", "*à droite* heißt „rechts“, nicht „links“."],
			["derrière", "*derrière* heißt „hinter“, nicht „links“."],
		],
		"*à gauche* heißt „links“, *à droite* heißt „rechts“.",
		"Denk an das Haus links im Viertel-Bild.",
	),
	bonus: [
		bonusChoice(
			"b1",
			"Sam geht ins Hotel (*l’hôtel*). Welcher Satz ist richtig?",
			"Sam va à l’hôtel.",
			[
				["Sam va au hôtel.", "Vor *l’* verschmilzt *à* nicht zu *au*."],
				["Sam va à le hôtel.", "Vor stummem *h* steht *l’*, nicht *le*."],
			],
			"Vor *l’* bleibt *à* getrennt stehen: *Sam va à l’hôtel.*",
		),
		bonusChoice(
			"b2",
			"Welcher Ausdruck passt vor *la maison* in *la porte ___ maison*?",
			"de la",
			[
				["du", "*du* entsteht nur aus *de + le* (männlich)."],
				["des", "*des* entsteht aus *de + les* (Plural)."],
			],
			"Vor weiblichem *la* verschmilzt *de* nicht: *la porte de la maison*.",
		),
	],
	again: "Material und Erklärung noch einmal lesen",
	jobs: [
		"Beschreibe ein Zimmer oder eine Straße in vier Sätzen mit *à gauche, à droite, devant* und *au/du*.",
		"Erkläre auf Deutsch, was *il y a* von englisch *there is/there are* unterscheidet.",
	],
	starts: ["À gauche, il y a …", "À droite, …", "Devant la maison, …"],
	card: "À gauche, la maison ; à droite, le parc !",
};

const fiche: StudioLesson = {
	id: "f6-2-fiche",
	topic: "Formular und Daten",
	picture: profileCard,
	explore: {
		kind: "choose",
		options: [
			{ text: "le 1er juin", say: "Nur der erste Tag eines Monats heißt *le 1er* (*le premier*)." },
			{ text: "le 12 mai", say: "Ab dem 2. Tag stehen normale Grundzahlen ohne *-er*." },
			{ text: "le 14 juillet", say: "Tag vor Monat – ohne Punkt nach der Zahl!" },
			{ text: "Datenschutz", say: "Im Übungsformular nutzt du Fantasiedaten statt deiner echten Adresse." },
		],
	},
	finalLook: "1",
	hook: "Schau auf die Klubkarte und den Kalender. Tipp an, wie französische Daten aussehen!",
	found: "Im französischen Datum steht der Tag vor dem Monat; nur der 1. heißt *le 1er*.",
	pieces: [
		{
			kind: "text",
			title: "Angaben im Formular",
			text: "*Prénom* ist der Vorname, *nom* der Nachname, *date de naissance* das Geburtsdatum und *adresse* die Adresse.",
			look: "0",
			chips: [
				[c("subject", "prénom", "Vorname"), c("object", "nom", "Nachname")],
				[c("time", "date de naissance", "Geburtsdatum")],
			],
		},
		{
			kind: "text",
			title: "Datum: Tag vor Monat",
			text: "Nur der Erste heißt *le 1er* (*le premier*). Ab dem 2. stehen normale Zahlen: *le 5 avril*, *le 12 mai*. Monate schreibt man klein!",
			look: "1",
			chips: [
				[c("helper", "le 1er juin", "1. Juni")],
				[c("time", "mai · juin · juillet", "Mai · Juni · Juli")],
			],
		},
		{
			kind: "text",
			title: "Fantasiedaten im Internet",
			text: "In offenen Online-Formularen schützt du deine Privatsphäre: gib dort keine echte Adresse und kein echtes Geburtsdatum an.",
			look: "4",
			chips: [[c("verb", "~Fantasiedaten zum Üben!")]],
		},
	],
	rounds: [
		place(
			"rows",
			"Was fragt das Formular?",
			"Ordne jede Zeile des Formulars ihrer Bedeutung zu.",
			[
				["prenom", "*Prénom*", "subject"],
				["nom", "*Nom*", "object"],
				["date", "*Date de naissance*", "time"],
				["ville", "*Ville*", "place"],
			],
			[
				["~Vorname", "prenom", "*pré-* heißt „vor“."],
				["~Nachname", "nom", "*Nom* allein ist im Formular der Familienname."],
				["~Geburtsdatum", "date", "*naissance* bedeutet Geburt."],
				["~Stadt / Wohnort", "ville", "*la ville* ist die Stadt."],
			],
			"Jetzt füllst du jedes französische Formular sicher aus!",
		),
		mixer(
			"Daten richtig schreiben",
			"Wähle jeweils die richtige französische Schreibweise.",
			null,
			[
				["~Der 1. Juni:", [
					["le 1er juin", "Nur der Erste trägt *1er* (*le premier*).", true],
					["le 1 juin", "Am Ersten des Monats steht *1er*."],
					["le 1er Juin", "Monatsnamen schreibt man klein."],
				]],
				["~Der 12. Mai:", [
					["le 12er mai", "Ab dem 2. Tag steht kein *-er* mehr."],
					["le 12 mai", "Normale Zahl, kein Punkt, Monat klein.", true],
					["le 12. mai", "Im Französischen steht kein Punkt hinter dem Tag."],
				]],
				["~Die Reihenfolge:", [
					["~Tag vor Monat", "Genau: erst der Tag, dann der Monat.", true],
					["~Monat vor Tag", "Im Französischen steht der Tag immer vorn."],
				]],
			],
			"*le 1er juin*, *le 12 mai* – alle Datumsregeln sitzen!",
		),
		place(
			"steps",
			"Monate der Reihe nach",
			"Ordne die fünf Monate von Frühling bis Sommer.",
			[
				["1", "1.", "time"],
				["2", "2.", "time"],
				["3", "3.", "time"],
				["4", "4.", "time"],
				["5", "5.", "time"],
			],
			[
				["avril", "1", "Welcher Monat kommt zuerst?"],
				["mai", "2", "Nach *avril* folgt der Mai."],
				["juin", "3", "Nach *mai* kommt der Juni."],
				["juillet", "4", "Nach *juin* kommt der Juli."],
				["août", "5", "Der August steht hier am Schluss."],
			],
			"*avril, mai, juin, juillet, août* – in perfekter Ordnung!",
		),
	],
	tips: [
		"*Prénom* ist der Vorname, nicht der Nachname oder die Stadt.",
		"Welcher Monat folgt direkt auf den Mai (*mai*)?",
		"Der Erste eines Monats bekommt die Abkürzung mit Zahl und zwei Buchstaben.",
	],
	slips: [
		"Martin ist hier der Nachname (*nom*), nicht der Vorname.",
		"Lyon ist die Stadt (*ville*), nicht der Vorname.",
	],
	extra: reqChoice(
		"p3",
		"Wie heißen die drei Monate Mai, Juni und Juli auf Französisch?",
		"mai, juin, juillet",
		[
			["mars, juin, juillet", "*mars* ist der März, nicht der Mai."],
			["mai, juillet, août", "*août* ist der August; der Juni (*juin*) fehlt."],
		],
		"Mai, Juni und Juli heißen *mai, juin, juillet* (kleingeschrieben).",
		"Achte darauf, dass alle drei direkt aufeinander folgen.",
	),
	bonus: [
		bonusTap(
			"b1",
			"Welche zwei Angaben solltest du in einem öffentlichen Online-Formular NICHT echt eintragen? Tippe beide an.",
			["mon prénom fictif", "ma vraie date de naissance", "mon hobby", "ma vraie adresse"],
			[1, 3],
			"Echtes Geburtsdatum (*ma vraie date de naissance*) und echte Adresse (*ma vraie adresse*) gehören nicht in öffentliche Formulare.",
			"Welche Angaben verraten genau, wer und wo du wohnst?",
		),
		bonusType(
			"b2",
			"Schreibe das Datum für den 5. April auf Französisch (mit Artikel *le* und Ziffer).",
			["le 5 avril"],
			"Ab dem 2. Tag steht die normale Grundzahl ohne Punkt und ohne *-er*, der Monat klein: *le 5 avril*.",
			"Schema: *le* + Zahl ohne Punkt + kleingeschriebener Monat.",
		),
	],
	again: "Steckbrief und Text noch einmal lesen",
	jobs: [
		"Erstelle einen Fantasie-Steckbrief mit Name, Alter, Geburtsdatum und Stadt.",
		"Schreibe zwei Gründe auf Deutsch auf, warum man online sparsam mit persönlichen Daten umgeht.",
	],
	starts: ["Prénom : …", "Date de naissance : le …", "Ville : …"],
	card: "Le 1er juin · ma fiche imaginaire !",
};

export const VIE: StudioLesson[] = [
	articles,
	famille,
	animaux,
	accord,
	demonstratifs,
	maison,
	fiche,
];
