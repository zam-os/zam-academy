// Stop 2: Brest (Adjektive, Demonstrativa, Verneinung, Relativsätze, -ir-Verben, savoir/mettre/ouvrir).
import {
	accord,
	demonstratifs,
	negation,
	relatifs,
	verbesIr,
	verbesUtiles,
} from "../scenes/brest";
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
	talk,
	tune,
} from "./make";

const ACCORD_PHRASES = [
	["un vélo vert", "un vélo rouge"],
	["une petite rue verte", "une petite rue blanche"],
	["deux petites maisons vertes", "deux petites maisons blanches"],
	["deux grandes places vertes", "deux grandes places rouges"],
];

const IR_READ: [string[], string[]] = [
	[
		"*je finis* (Singular, kein *-iss-*)",
		"*il finit* (Singular, kein *-iss-*)",
		"*nous finissons* (Plural mit *-iss-*)",
		"*vous finissez* (Plural mit *-iss-*)",
		"*ils finissent* (Plural mit *-iss-*)",
	],
	[
		"*je sors* (Muster *sortir*)",
		"*il sort* (Muster *sortir*)",
		"*nous sortons* (Plural ohne *-iss-*)",
		"*vous sortez* (Plural ohne *-iss-*)",
		"*ils sortent* (Plural ohne *-iss-*)",
	],
];

export const GRAMMAIRE: StudioLesson[] = [
	{
		id: "f6-1-accord",
		picture: accord,
		explore: {
			kind: "tune",
			controls: [
				{
					id: "n",
					label: "Nomen",
					stops: ["un vélo", "une petite rue", "deux petites maisons", "deux grandes places"],
				},
				{ id: "c", label: "Farbe", stops: ["vert…", "blanc / rouge"] },
			],
			start: [0, 0],
			read: ([n, col]) =>
				`Richtig angepasst: *${ACCORD_PHRASES[n][col]}*.`,
			goal: ([n, col]) => n === 3 && col === 1,
		},
		finalLook: "n2 c1",
		hook: "Stell auf dem Platz in Brest *deux grandes places rouges* ein und beobachte die Endungen!",
		found: "Kurze Adjektive wie *petit* und *grand* stehen davor, Farben dahinter – und beide richten sich nach dem Nomen.",
		pieces: [
			{
				kind: "text",
				title: "Geschlecht und Zahl anpassen",
				look: "n0 c0",
				text: "Prüfe beim Nomen Geschlecht und Zahl. Oft kommt im Femininum *-e* und im Plural *-s* dazu: *un vélo vert*, *une veste verte*, *des vestes vertes*. *Blanc* wird *blanche(s)*, *beau* → *belle / beaux / belles*.",
				chips: [
					[c("object", "un vélo vert"), c("object", "une veste verte"), c("object", "des vestes vertes")],
					[c("object", "beau"), c("object", "belle"), c("object", "beaux"), c("object", "belles")],
				],
			},
			{
				kind: "text",
				title: "Davor oder dahinter?",
				look: "n1 c1",
				text: "Farben stehen hinter dem Nomen. Kurze häufige Adjektive wie *petit*, *grand* und *beau* stehen meist davor: *une petite rue*, *un grand parc*, *une belle place*.",
				chips: [
					[c("helper", "une"), c("verb", "petite", "davor"), c("object", "rue")],
					[c("helper", "un"), c("verb", "grand", "davor"), c("object", "parc")],
				],
			},
			{
				kind: "text",
				title: "Zwei Adjektive zusammen",
				look: "n3 c1",
				text: "Stehen beide bei einem weiblichen Plural, passen sich beide an: *deux petites maisons blanches* und *deux grandes places rouges*.",
				chips: [
					[
						c("helper", "deux"),
						c("verb", "grandes", "f. Pl. vorn"),
						c("object", "places"),
						c("place", "rouges", "f. Pl. hinten"),
					],
				],
			},
		],
		rounds: [
			tune(
				"Den Platz nachbauen",
				"Stell genau die Wortgruppen ein, die Lina für Brest beschreibt.",
				[
					{
						id: "n",
						label: "Nomen",
						stops: ["un vélo", "une petite rue", "deux petites maisons", "deux grandes places"],
					},
					{ id: "c", label: "Farbe", stops: ["vert…", "blanc / rouge"] },
				],
				[0, 0],
				([n, col]) => `*${ACCORD_PHRASES[n][col]}*`,
				[
					[
						"deux petites maisons blanches",
						([n, col]) => n === 2 && col === 1,
						"Wähle *deux petites maisons* und die zweite Farbe.",
					],
					[
						"une petite rue verte",
						([n, col]) => n === 1 && col === 0,
						"Stell *une petite rue* und *vert…* ein.",
					],
					[
						"deux grandes places rouges",
						([n, col]) => n === 3 && col === 1,
						"Stell *deux grandes places* und die zweite Farbe ein.",
					],
				],
				"Alle drei Kombinationen passen in Form und Stellung!",
			),
			place(
				"boxes",
				"Vor oder hinter das Nomen?",
				"Sortiere die vier Adjektive an ihre übliche Stelle.",
				[
					["before", "Meist vor dem Nomen", "verb"],
					["after", "Meist hinter dem Nomen", "place"],
				],
				[
					["petit / petite", "before", "Kurze Adjektive wie *petit* stehen meist davor."],
					["grand / grande", "before", "*Grand* steht meist vor dem Nomen."],
					["beau / belle", "before", "*Beau / belle* steht meist davor."],
					["vert / verte", "after", "Farben stehen hinter dem Nomen."],
					["blanc / blanche", "after", "Farben stehen hinter dem Nomen."],
				],
				"Stellung der Adjektive sicher erkannt!",
			),
			mixer(
				"Endungen abgleichen",
				"Wähle zu jedem Nomen die exakt angepasste Adjektivform.",
				["n0 c0", "n3 c1", "n2 c1", "n2 c1"],
				[
					[
						"Sur la photo, il y a une ",
						[
							["grande", "Genau: *place* ist weiblich Singular.", true],
							["grand", "*Place* ist weiblich, deshalb braucht *grand* ein *-e*."],
						],
						" place.",
					],
					[
						"Voici deux maisons ",
						[
							["blanches", "Richtig: weiblicher Plural → *blanches*.", true],
							["blancs", "*Maisons* ist weiblich, also *blanches* statt *blancs*."],
						],
						".",
					],
					[
						"Au fond, il y a un ",
						[
							["beau", "Genau: *parc* ist männlich Singular.", true],
							["belle", "*Parc* ist männlich, nicht weiblich."],
						],
						" parc.",
					],
				],
				"Alle Adjektivformen sind sauber angepasst!",
			),
		],
		tips: [
			"Prüfe erst: Ist *maisons* weiblich oder männlich? Einzahl oder Mehrzahl?",
			"Ist *des vélos* männlich oder weiblich, Einzahl oder Mehrzahl?",
			"*Rue* ist weiblich Singular – welcher Buchstabe kommt an *petit*?",
		],
		slips: [
			"*Maisons* ist weiblich, deshalb *petites* und *blanches*.",
			"*Petites* steht vor *maisons*, und *blanches* braucht das Plural-*-s*.",
		],
		extra: reqChoice(
			"p3",
			"Welche Form von *beau* passt zu *une ___ place*?",
			"belle",
			[
				["beau", "*Place* ist weiblich, *beau* ist männlich Singular."],
				["beaux", "*Beaux* ist männlicher Plural."],
			],
			"Die weibliche Singularform von *beau* lautet *belle* (*une belle place*).",
			"*Une place* ist weiblich Singular.",
		),
		bonus: [
			bonusType(
				"b1",
				"Schreibe „zwei große rote Plätze“ auf Französisch.",
				["deux grandes places rouges"],
				"*Grandes* steht vor dem weiblichen Plural *places*, die Farbe *rouges* dahinter.",
				"Beide Adjektive bekommen weiblichen Plural (*-es*); *grandes* vorn, *rouges* hinten.",
			),
			bonusChoice(
				"b2",
				"In welcher Wortgruppe stimmen Stellung und Angleichung beider Adjektive?",
				"une belle veste verte",
				[
					["une verte veste belle", "Farben stehen hinter dem Nomen, *belle* davor."],
					["un belle veste vert", "*Veste* ist weiblich: *une*, *belle* und *verte*."],
				],
				"*Belle* steht vor dem weiblichen Nomen *veste*, die Farbe *verte* dahinter.",
			),
		],
		again: "Text zu *Une grande place* lesen",
		jobs: [
			"Beschreibe einen Platz mit einem kleinen Park und zwei weißen Häusern.",
			"Extra: Beschreibe einen Fantasieplatz mit drei Adjektiven (zwei im Plural).",
		],
		starts: [
			"Sur la place, il y a un",
			"À droite, deux petites maisons",
			"Au fond, il y a des",
		],
		topic: "Adjektive anpassen und platzieren",
		card: "Deux grandes places rouges.",
	},

	{
		id: "f6-1-demonstratifs",
		picture: demonstratifs,
		explore: {
			kind: "choose",
			options: [
				{
					text: "ce sac",
					say: "Männlich vor Konsonant: *ce sac* (wie *ce vélo*).",
					at: [130, 210, 56],
				},
				{
					text: "cet hôtel",
					say: "Männlich vor stummem *h* oder Vokal: *cet hôtel*, *cet arbre*.",
					at: [646, 224, 72],
				},
				{
					text: "cette veste",
					say: "Weiblich Singular immer *cette*: *cette veste*, *cette adresse*.",
					at: [266, 206, 56],
				},
				{
					text: "ces chaussures",
					say: "Plural für beide Geschlechter: *ces chaussures*, *ces vélos*, *ces rues*.",
					at: [392, 224, 54],
				},
			],
		},
		finalLook: "2",
		hook: "Zeig auf dem Markt in Brest auf Tasche, Jacke, Schuhe und Hotel. Wann steht *cet*?",
		found: "*Ce* (m. Kons.), *cet* (m. Vokal / stummes *h*), *cette* (f.) und *ces* (Plural).",
		pieces: [
			{
				kind: "text",
				title: "Männlich: ce oder cet",
				look: "2",
				text: "Vor männlichen Nomen steht *ce* vor Konsonant (*ce sac*, *ce vélo*), aber *cet* vor Vokal oder stummem *h* (*cet hôtel*, *cet arbre*).",
				chips: [
					[c("helper", "ce", "m. Kons."), c("object", "sac")],
					[c("helper", "cet", "m. Vokal / h"), c("object", "hôtel"), c("object", "cet arbre")],
				],
			},
			{
				kind: "text",
				title: "Weiblich und Plural",
				look: "4",
				text: "Vor jedem weiblichen Nomen im Singular steht *cette* – auch vor Vokal (*cette veste*, *cette adresse*, *cette place*). Im Plural steht immer *ces* (*ces chaussures*, *ces rues*).",
				chips: [
					[c("helper", "cette", "f. Sg."), c("object", "adresse"), c("object", "cette veste")],
					[c("helper", "ces", "Plural"), c("object", "chaussures"), c("object", "ces vélos")],
				],
			},
			{
				kind: "text",
				title: "Gezielt zeigen beim Einkaufen",
				look: "1",
				text: "*Tu veux ce sac ?* zeigt auf eine bestimmte Tasche – genauer als *Tu veux un sac ?*",
				chips: [
					[c("subject", "Tu"), c("verb", "veux"), c("helper", "ce"), c("object", "sac ?")],
				],
			},
		],
		rounds: [
			place(
				"boxes",
				"ce, cet, cette oder ces?",
				"Lege jedes Nomen zum passenden Begleiter.",
				[
					["ce", "ce (m. Kons.)", "subject"],
					["cet", "cet (m. Vokal/h)", "helper"],
					["cette", "cette (f. Sg.)", "verb"],
					["ces", "ces (Plural)", "object"],
				],
				[
					["vélo", "ce", "*Vélo* ist männlich und beginnt mit *v*."],
					["hôtel", "cet", "*Hôtel* ist männlich und beginnt mit stummem *h*."],
					["arbre", "cet", "*Arbre* ist männlich und beginnt mit Vokal *a*."],
					["adresse", "cette", "*Adresse* ist weiblich Singular."],
					["chaussures", "ces", "*Chaussures* steht im Plural."],
				],
				"Alle vier Demonstrativbegleiter sauber getrennt!",
			),
			mixer(
				"Auf dem Markt von Brest",
				"Ergänze im Gespräch den passenden Begleiter.",
				["0", "1", "3", "4"],
				[
					[
						"",
						[
							["Ce", "Richtig: *sac* ist männlich vor Konsonant.", true],
							["Cet", "*Sac* beginnt mit einem Konsonanten (*s*), also *ce*."],
						],
						" sac est joli.",
					],
					[
						"Mais ",
						[
							["cette", "Genau: *veste* ist weiblich Singular.", true],
							["cet", "*Veste* ist weiblich – hier steht *cette*."],
						],
						" veste est trop grande.",
					],
					[
						"On visite ",
						[
							["cet", "Richtig: *hôtel* ist männlich mit stummem *h*.", true],
							["cette", "*Hôtel* ist männlich, deshalb *cet*."],
						],
						" hôtel près de la gare.",
					],
				],
				"Sicher gezeigt am Stand und vor dem Hotel!",
			),
			talk(
				"Am Marktstand",
				"Zeige gezielt auf die Dinge, die du meinst.",
				"petit",
				"lina",
				[
					[
						"Bonjour ! Tu cherches un sac ou une veste ?",
						[
							["Ce sac est joli ! Il coûte combien ?", "Genau: mit *ce sac* zeigst du auf eine bestimmte Tasche.", true],
							["Cet sac est joli !", "*Sac* beginnt mit Konsonant *s*, also *ce sac*."],
							["Ces sac est joli !", "*Sac* steht im Singular, nicht im Plural."],
						],
					],
					[
						"Il coûte quinze euros. Et les chaussures bleues ?",
						[
							["Oui, j’aime ces chaussures !", "Richtig: im Plural steht *ces*.", true],
							["Oui, j’aime cette chaussures !", "*Chaussures* steht im Plural → *ces*."],
							["Oui, j’aime cet chaussures !", "Im Plural brauchst du *ces*."],
						],
					],
				],
				"Très bien, je les prépare !",
				"Du zeigst sicher auf Dinge und Orte!",
				{ look: "4" },
			),
		],
		tips: [
			"*Hôtel* ist männlich und das *h* ist stumm.",
			"*Arbre* ist männlich und beginnt gesprochen mit einem Vokal.",
			"Steht *chaussures* im Singular oder im Plural?",
		],
		slips: [
			"*Hôtel* ist männlich, nicht weiblich.",
			"Im Text geht es um ein Hotel im Singular, nicht mehrere.",
		],
		extra: reqChoice(
			"p3",
			"Was passt vor dem weiblichen Nomen *adresse*?",
			"cette adresse",
			[
				["cet adresse", "*Cet* steht nur vor männlichen Nomen, nie vor weiblichen."],
				["ce adresse", "*Adresse* ist weiblich und beginnt mit Vokal → *cette*."],
			],
			"Vor weiblichen Nomen im Singular steht immer *cette*, auch vor Vokal.",
			"Merke: *cet* gibt es nur für männliche Nomen.",
		),
		bonus: [
			bonusTap(
				"b1",
				"Tippe genau die zwei Nomen an, vor denen *cet* steht.",
				["sac", "hôtel", "adresse", "arbre", "veste"],
				[1, 3],
				"*Hôtel* (m. stummes *h*) und *arbre* (m. Vokal) stehen mit *cet*.",
				"Suche die beiden männlichen Nomen mit Vokal oder stummem *h* am Anfang.",
			),
			bonusType(
				"b2",
				"Schreibe „diese Jacke“ auf Französisch.",
				["cette veste"],
				"*Veste* ist weiblich Singular, deshalb *cette veste*.",
				"Jacke heißt *une veste* (weiblich Singular).",
			),
		],
		again: "Marktszene zu *Ce lieu, cette rue* lesen",
		jobs: [
			"Wähle am Stand einen Pullover und eine Jacke und frage mit *ce* und *cette* nach dem Preis.",
			"Extra: Zeige Besuch in deiner Straße ein Hotel, eine Bäckerei und mehrere Häuser.",
		],
		starts: [
			"Ce pull coûte",
			"Et cette veste, elle",
			"Regarde cet hôtel et ces",
		],
		topic: "Demonstrativbegleiter ce, cet, cette, ces",
		card: "Cet hôtel près de la gare.",
	},

	{
		id: "f6-1-negation",
		picture: negation,
		explore: {
			kind: "choose",
			options: [
				{
					text: "ne … plus",
					say: "*Léa ne va plus au cinéma le mardi* – nicht mehr.",
				},
				{
					text: "ne … jamais",
					say: "*Elle ne joue jamais seule au tennis* – nie.",
				},
				{
					text: "ne … rien",
					say: "*Elle ne trouve rien dans son sac* – nichts.",
				},
			],
		},
		finalLook: "3",
		hook: "Was gilt heute für Léa in Brest? Klick die drei Verneinungen durch!",
		found: "*Plus* = nicht mehr, *jamais* = nie, *rien* = nichts – immer als Klammer um das Verb.",
		pieces: [
			{
				kind: "text",
				title: "Drei genaue Bedeutungen",
				look: "1",
				text: "Unterscheide zuerst die Bedeutung: *ne … plus* = nicht mehr, *ne … jamais* = nie, *ne … rien* = nichts. Im einfachen Satz umrahmen sie das gebeugte Verb; vor Vokal wird *ne* zu *n’*.",
				chips: [
					[c("helper", "ne … plus", "nicht mehr"), c("helper", "ne … jamais", "nie"), c("helper", "ne … rien", "nichts")],
				],
			},
			{
				kind: "text",
				title: "Rien ersetzt das Objekt",
				look: "3",
				text: "Vergleiche *Je lis un livre* und *Je ne lis rien* oder *Je ne trouve rien*: *Rien* steht anstelle dessen, was gelesen oder gesucht wird. *Je ne joue plus au parc.*",
				chips: [
					[c("subject", "Je"), c("helper", "ne"), c("verb", "trouve"), c("helper", "rien.")],
					[c("subject", "Je"), c("helper", "ne"), c("verb", "joue"), c("helper", "plus"), c("place", "au parc.")],
				],
			},
			{
				kind: "text",
				title: "Klammer im passé composé",
				look: "4",
				text: "In einer zusammengesetzten Zeit umrahmen *ne* und der zweite Teil das Hilfsverb: *Je n’ai jamais visité Nantes.* Beim Schreiben lässt du *ne / n’* nie weg.",
				chips: [
					[c("subject", "Je"), c("helper", "n’"), c("verb", "ai", "Hilfsverb"), c("helper", "jamais"), c("verb", "visité"), c("place", "Nantes.")],
				],
			},
		],
		rounds: [
			place(
				"rows",
				"Bedeutung zuordnen",
				"Ordne jede Verneinung ihrer genauen Bedeutung zu.",
				[
					["plus", "nicht mehr", "helper"],
					["jamais", "nie", "helper"],
					["rien", "nichts", "helper"],
				],
				[
					["ne … plus", "plus", "*Plus* drückt aus, dass etwas früher war und jetzt nicht mehr."],
					["ne … jamais", "jamais", "*Jamais* bedeutet „nie“."],
					["ne … rien", "rien", "*Rien* bedeutet „nichts“."],
				],
				"Die drei Bedeutungen sitzen glasklar!",
			),
			mixer(
				"Léas Sätze verneinen",
				"Wähle in jedem Satz die Verneinung, die zum Sinn passt.",
				["0", "1", "2", "3"],
				[
					[
						"Maintenant, Léa ne va ",
						[
							["plus", "Genau: früher ja, jetzt nicht mehr.", true],
							["rien", "Mit *aller au cinéma* passt *plus* (nicht mehr)."],
						],
						" au cinéma le mardi.",
					],
					[
						"Elle ne joue ",
						[
							["jamais", "Richtig: sie spielt nie allein.", true],
							["rien", "*Rien* hieße „nichts“; hier geht es um „nie“."],
						],
						" seule au tennis.",
					],
					[
						"Dans son sac, elle ne trouve ",
						[
							["rien", "Genau: die Tasche ist leer, sie findet nichts.", true],
							["plus", "Für „nichts“ steht *rien*."],
						],
						".",
					],
				],
				"Jede Verneinung trifft exakt die Situation!",
			),
			mark(
				"text",
				"Wo sitzt die Klammer?",
				"Tippe in jedem Satz auf die beiden Teile der Verneinungsklammer (insgesamt 4 Stellen).",
				[
					["Je", "Das ist das Subjekt, nicht die Verneinung."],
					["n’", "Teil 1 der Klammer vor Vokal!", true],
					["ai", "Das Hilfsverb steht innerhalb der Klammer."],
					["jamais", "Teil 2 der Klammer hinter dem Hilfsverb!", true],
					["visité", "Das Partizip folgt hinter der Klammer."],
					["Nantes.", "Das ist die Ortsangabe am Ende."],
					["Je", "Das ist das Subjekt, nicht die Verneinung."],
					["ne", "Teil 1 der Klammer!", true],
					["trouve", "Das gebeugte Verb steht innerhalb der Klammer."],
					["rien.", "Teil 2 der Klammer!", true],
				],
				"Du siehst genau, welches Verb die Klammer umschließt!",
			),
		],
		tips: [
			"Achte im Text auf die Stelle mit *rien* über die Tasche.",
			"Welches Wort bedeutet „nie“?",
			"Welches Wort ersetzt in der Verneinung „etwas“ durch „nichts“?",
		],
		slips: [
			"*Nie* wäre *jamais*; bei der Tasche steht *rien*.",
			"*Keine … mehr* wäre *ne … plus*; im Text steht *ne trouve rien*.",
		],
		extra: reqChoice(
			"p3",
			"Wie sagst du „Ich spiele nicht mehr im Park“?",
			"Je ne joue plus au parc.",
			[
				["Je ne joue jamais au parc.", "*Jamais* bedeutet „nie“, nicht „nicht mehr“."],
				["Je ne joue rien au parc.", "*Rien* bedeutet „nichts“."],
			],
			"*Ne … plus* zeigt an, dass eine frühere Gewohnheit beendet ist.",
			"„Nicht mehr“ heißt *ne … plus*.",
		),
		bonus: [
			bonusChoice(
				"b1",
				"Wie steht die Verneinung im *passé composé* richtig?",
				"Je n’ai jamais visité Nantes.",
				[
					["Je ne visité jamais Nantes.", "Hier fehlt das Hilfsverb *ai*."],
					["J’ai ne jamais visité Nantes.", "*Ne / n’* steht vor dem Hilfsverb *ai*."],
				],
				"Im *passé composé* umschließen *n’* und *jamais* das Hilfsverb *ai*.",
			),
			bonusType(
				"b2",
				"Verneine *Je trouve un billet.* zu „Ich finde nichts.“",
				["Je ne trouve rien.", "Je ne trouve rien"],
				"*Rien* ersetzt *un billet* und schließt die Klammer nach *trouve*.",
				"Setze *ne … rien* um *trouve* und lass *un billet* weg.",
			),
		],
		again: "Text über Léa zu *Plus, jamais, rien* lesen",
		jobs: [
			"Schreibe drei Sätze über eine erfundene Person: nicht mehr, nie und nichts hören.",
			"Extra: Nachricht aus einer lauten Halle mit *ne … plus*, *ne … jamais* und *ne … rien*.",
		],
		starts: [
			"Lina ne joue plus",
			"Elle ne voyage jamais",
			"Elle n’entend rien",
		],
		topic: "Verneinungen ne … plus, jamais, rien",
		card: "Je n’ai jamais visité Nantes.",
	},

	{
		id: "f6-1-relatifs",
		picture: relatifs,
		explore: {
			kind: "choose",
			options: [
				{
					text: "qui (Subjekt)",
					say: "*La fille qui fait du skate* – das Mädchen fährt selbst.",
					at: [210, 260, 64],
				},
				{
					text: "que (Objekt)",
					say: "*Le casque que son frère porte* – *son frère* trägt, der Helm ist direktes Objekt.",
					at: [425, 280, 56],
				},
				{
					text: "où (Ort)",
					say: "*Le parc où je joue* – *où* verbindet den Satz mit einem Ort.",
					at: [612, 200, 62],
				},
			],
		},
		finalLook: "3",
		hook: "Tippe im Skatepark in Brest auf Zoé, den Helm und das Parkschild. Welche Rolle hat das Nomen im Nebensatz?",
		found: "*Qui* ist Subjekt (auch bei Sachen!), *que / qu’* ist direktes Objekt und *où* nennt den Ort.",
		pieces: [
			{
				kind: "text",
				title: "Qui handelt selbst",
				look: "1",
				text: "*Qui* übernimmt im Relativsatz die Rolle des Subjekts – für Personen wie für Gegenstände: *La fille qui parle est Zoé.* *Le train qui arrive.*",
				chips: [
					[c("object", "La fille"), c("helper", "qui", "Subjekt"), c("verb", "parle"), c("plain", "est Zoé.")],
					[c("object", "Le bus"), c("helper", "qui", "Subjekt"), c("verb", "arrive"), c("plain", "est plein.")],
				],
			},
			{
				kind: "text",
				title: "Que ist direktes Objekt",
				look: "2",
				text: "Hat der Relativsatz schon ein eigenes Subjekt (*Zoé*, *elle*), brauchst du *que* (vor Vokal *qu’*): *C’est le livre que Zoé lit.* *Le film qu’elle regarde.*",
				chips: [
					[c("object", "le livre"), c("helper", "que", "Objekt"), c("subject", "Zoé"), c("verb", "lit")],
					[c("object", "le film"), c("helper", "qu’", "vor Vokal"), c("subject", "elle"), c("verb", "regarde")],
				],
			},
			{
				kind: "text",
				title: "Où nennt den Ort",
				look: "3",
				text: "Mit *où* verknüpfst du ein Nomen mit dem Ort der Handlung: *Voilà le parc où je joue.* *La rue où j’habite est calme.*",
				chips: [
					[c("place", "Voilà le parc"), c("helper", "où", "Ort"), c("subject", "je"), c("verb", "joue.")],
				],
			},
		],
		rounds: [
			place(
				"boxes",
				"Welche Rolle im zweiten Satz?",
				"Sortiere die vier Relativsätze nach *qui*, *que / qu’* und *où*.",
				[
					["qui", "qui (handelt)", "subject"],
					["que", "que / qu’ (Objekt)", "object"],
					["ou", "où (Ort)", "place"],
				],
				[
					["Le bus qui arrive est plein.", "qui", "Der Bus kommt selbst an → Subjekt."],
					["La fille qui parle est Zoé.", "qui", "Das Mädchen spricht selbst → Subjekt."],
					["Le livre que Zoé lit est drôle.", "que", "*Zoé* ist Subjekt; das Buch ist direktes Objekt."],
					["Le film qu’elle regarde.", "que", "*Elle* ist Subjekt; vor Vokal wird *que* zu *qu’*."],
					["Voilà le parc où je joue.", "ou", "Im Park wird gespielt → Ort."],
				],
				"Subjekt, Objekt und Ort perfekt unterschieden!",
			),
			mixer(
				"Zwei Sätze verbinden",
				"Setze *qui*, *que*, *qu’* oder *où* passend ein.",
				["0", "1", "2", "3"],
				[
					[
						"Je te présente la fille ",
						[
							["qui", "Genau: nach *qui* folgt sofort das Verb *fait*.", true],
							["que", "Hier fehlt noch das Subjekt – also *qui*."],
						],
						" fait du skate.",
					],
					[
						"Elle montre le casque ",
						[
							["que", "Richtig: *son frère* ist das Subjekt, *que* das Objekt.", true],
							["qui", "*Son frère* ist schon das Subjekt von *porte*."],
						],
						" son frère porte.",
					],
					[
						"C’est le parc ",
						[
							["où", "Genau: hier geht es um den Ort des Sports.", true],
							["que", "Im Park machen sie Sport → Ortsangabe *où*."],
						],
						" les jeunes font du sport.",
					],
				],
				"Alle drei Relativsätze sauber verknüpft!",
			),
			mark(
				"text",
				"Finde das handelnde Subjekt",
				"Tippe in jedem Relativsatz auf das Wort, das die Handlung ausführt (insgesamt 3).",
				[
					["C’est", "Das ist nur die Einleitung vor dem Bezugswort."],
					["le livre", "Das Buch wird gelesen – es ist das Objekt."],
					["que", "*Que* verbindet das direkte Objekt mit dem Verb."],
					["Zoé", "Richtig! *Zoé* liest das Buch.", true],
					["lit.", "Das ist das Verb, nicht das Subjekt."],
					["Voici", "Das ist nur die Einleitung vor dem Bezugswort."],
					["le train", "Richtig! Der Zug selbst fährt ab.", true],
					["qui", "*Qui* vertritt das Subjekt *le train*."],
					["part.", "Das ist das Verb, nicht das Subjekt."],
					["Le casque", "Der Helm wird getragen – er ist Objekt."],
					["que", "*Que* verbindet das direkte Objekt."],
					["son frère", "Richtig! *Son frère* trägt den Helm.", true],
					["porte.", "Das ist das Verb, nicht das Subjekt."],
				],
				"Wenn du das Subjekt siehst, fällt die Wahl zwischen *qui* und *que* leicht!",
			),
		],
		tips: [
			"Frage: Wer führt die Handlung *porte* aus?",
			"Folgt direkt ein Verb (*arrive*) ohne eigenes Subjekt?",
			"Geht es bei *la rue* um einen Ort?",
		],
		slips: [
			"*Le casque* wird getragen – es ist Objekt, nicht Subjekt.",
			"*Que* vertritt hier den Helm als Objekt, nicht den Träger.",
		],
		extra: reqChoice(
			"p3",
			"Welche Verbindung passt vor dem Vokal *elle*?",
			"le film qu’elle regarde",
			[
				["le film qui elle regarde", "*Elle* ist bereits Subjekt; hier steht Objekt *qu’*."],
				["le film où elle regarde", "*Le film* ist kein Ort, sondern das direkte Objekt."],
			],
			"Vor Vokal verkürzt sich das direkte Objektpronomen *que* zu *qu’*.",
			"Wer schaut? *Elle* – also fehlt das direkte Objekt vor einem Vokal.",
		),
		bonus: [
			bonusType(
				"b1",
				"Verbinde *Voilà le parc.* und *Je joue dans le parc.* zu einem Satz.",
				["Voilà le parc où je joue.", "Voilà le parc où je joue"],
				"*Où* ersetzt *dans le parc* und verbindet die beiden Aussagen.",
				"Starte mit *Voilà le parc*, setze *où* und dann *je joue*.",
			),
			bonusChoice(
				"b2",
				"Ergänze (Achtung: Sache als Subjekt!): *Le train ___ part à neuf heures va à Lyon.*",
				"qui",
				[
					["que", "Auch eine Sache kann Subjekt sein: Der Zug fährt selbst ab."],
					["où", "Hier folgt direkt das Verb *part* ohne neues Subjekt."],
				],
				"Entscheide nach der Satzrolle, nicht nach Person oder Sache: *le train* handelt selbst → *qui*.",
			),
		],
		again: "Text zum Skatepark (*Le parc où je joue*) lesen",
		jobs: [
			"Verbinde die drei Paare zu Bus, Park und Zoé mit *qui* und *où*.",
			"Extra: Beschreibe einen Ort, ein Buch und eine Person mit *qui*, *que* und *où*.",
		],
		starts: [
			"Je prends le bus qui",
			"Voici le parc où",
			"C’est le livre que",
		],
		topic: "Relativsätze mit qui, que und où",
		card: "Voilà le parc où je joue.",
	},

	{
		id: "f6-1-verbes-ir",
		picture: verbesIr,
		explore: {
			kind: "tune",
			controls: [
				{ id: "v", label: "Verb", stops: ["finir", "sortir"] },
				{ id: "p", label: "Subjekt", stops: ["je", "il / elle", "nous", "vous", "ils / elles"] },
			],
			start: [0, 0],
			read: ([v, p]) => IR_READ[v][p],
			goal: ([v, p]) => v === 0 && p === 2,
		},
		finalLook: "v0 p2",
		hook: "Vergleiche *finir* und *sortir* im Präsens. Schalte auf *nous finissons* und prüfe den Unterschied!",
		found: "*Finir* schiebt im Plural *-iss-* ein (*nous finissons*), *sortir* hat kein *-iss-* (*nous sortons*).",
		pieces: [
			{
				kind: "text",
				title: "Muster finir (mit -iss- im Plural)",
				look: "v0 p2",
				text: "*Je finis, tu finis, il finit* – und im Plural hörst und siehst du *-iss-*: *nous finissons, vous finissez, ils finissent*.",
				chips: [
					[c("verb", "je finis"), c("verb", "tu finis"), c("verb", "il finit")],
					[c("helper", "nous finissons", "-iss-"), c("helper", "vous finissez"), c("helper", "ils finissent")],
				],
			},
			{
				kind: "text",
				title: "Muster sortir (ohne -iss-)",
				look: "v1 p2",
				text: "*Sortir* endet auch auf *-ir*, geht aber anders: *je sors, tu sors, il sort, nous sortons, vous sortez, ils sortent* – ganz ohne *-iss-*.",
				chips: [
					[c("verb", "je sors"), c("verb", "tu sors"), c("verb", "il sort")],
					[c("object", "nous sortons", "ohne -iss-"), c("object", "vous sortez"), c("object", "ils sortent")],
				],
			},
			{
				kind: "text",
				title: "Im Paar merken",
				look: "v1 p0",
				text: "Merke jedes *-ir*-Verb mit Singular und Plural: *je finis / nous finissons* gegen *je sors / nous sortons*.",
				chips: [
					[c("subject", "Nous"), c("helper", "finissons"), c("object", "les devoirs.")],
					[c("subject", "Nous"), c("object", "sortons"), c("place", "du collège.")],
				],
			},
		],
		rounds: [
			tune(
				"Die beiden -ir-Muster",
				"Stell die drei geforderten Formen exakt ein.",
				[
					{ id: "v", label: "Verb", stops: ["finir", "sortir"] },
					{ id: "p", label: "Subjekt", stops: ["je", "il / elle", "nous", "vous", "ils / elles"] },
				],
				[0, 0],
				([v, p]) => IR_READ[v][p],
				[
					["nous finissons", ([v, p]) => v === 0 && p === 2, "Wähle *finir* und *nous*."],
					["je sors", ([v, p]) => v === 1 && p === 0, "Wähle *sortir* und *je*."],
					["ils sortent", ([v, p]) => v === 1 && p === 4, "Wähle *sortir* und *ils / elles*."],
				],
				"Du triffst beide *-ir*-Muster zielsicher!",
			),
			place(
				"boxes",
				"Mit -iss- oder ohne -iss-?",
				"Ordne die Formen nach ihrem Muster.",
				[
					["finir", "Muster *finir*", "helper"],
					["sortir", "Muster *sortir*", "object"],
				],
				[
					["nous finissons", "finir", "Plural mit *-iss-* gehört zu *finir*."],
					["vous finissez", "finir", "*-iss-* vor *-ez* gehört zu *finir*."],
					["ils finissent", "finir", "*-iss-* vor *-ent* gehört zu *finir*."],
					["je sors", "sortir", "*Sors* ist die *je*-Form von *sortir*."],
					["nous sortons", "sortir", "Kein *-iss-*: *nous sortons*."],
				],
				"Kein Verwechseln mehr zwischen *finir* und *sortir*!",
			),
			mixer(
				"Nach Schulschluss",
				"Wähle zu jedem Subjekt die richtige Verbform.",
				null,
				[
					[
						"À seize heures, nous ",
						[
							["finissons", "Genau: *finir* hat im Plural *-iss-*.", true],
							["finons", "Bei *finir* darf *-iss-* im Plural nicht fehlen."],
						],
						" les cours.",
					],
					[
						"Puis, nous ",
						[
							["sortons", "Richtig: *sortir* hat kein *-iss-*.", true],
							["sortissons", "Achtung Falle: *sortir* kennt kein *-iss-*!"],
						],
						" du collège.",
					],
					[
						"Deux élèves ",
						[
							["finissent", "Genau: *ils / elles* + *finir* → *finissent*.", true],
							["finissont", "Bei *ils* endet das Verb auf *-ent*."],
						],
						" un projet.",
					],
				],
				"Alle Verbformen im Text stimmen!",
			),
		],
		tips: [
			"Schau im Text genau auf das Subjekt vor *finissons les cours*.",
			"Denk an das *-iss-* im Plural von *finir*!",
			"Wie lautet die *je*-Form von *sortir*?",
		],
		slips: [
			"Léa beendet ihre Aufgabe (*son exercice*), den Unterricht beenden *nous*.",
			"Die zwei Schüler beenden noch ein Projekt (*un projet*).",
		],
		extra: reqChoice(
			"p3",
			"Wie lautet die *nous*-Form von *sortir*?",
			"nous sortons",
			[
				["nous sortissons", "*Sortir* bildet seinen Plural ohne *-iss-*."],
				["nous sortez", "*-ez* ist die *vous*-Form, nicht *nous*."],
			],
			"*Sortir* gehört nicht zur *-iss-*-Gruppe: *nous sortons*.",
			"Merke: *finir → nous finissons*, aber *sortir → …*",
		),
		bonus: [
			bonusType(
				"b1",
				"Ergänze mit *finir*: *Les élèves ___ un projet.*",
				["finissent"],
				"Im Plural von *finir* steht *-iss-* vor der Endung *-ent*: *finissent*.",
				"*Les élèves* entspricht *ils/elles*; bei *finir* kommt *-iss-* vor *-ent*.",
			),
			bonusChoice(
				"b2",
				"In welchem Satz sind beide Pluralformen fehlerfrei?",
				"Nous finissons les cours et nous sortons.",
				[
					["Nous finissons les cours et nous sortissons.", "*Sortir* hat kein *-iss-*."],
					["Nous finons les cours et nous sortons.", "Bei *finir* braucht *nous* das *-iss-*."],
				],
				"Nur *nous finissons* trägt *-iss-*, *nous sortons* bleibt ohne *-iss-*.",
			),
		],
		again: "Text zu *Nous finissons, nous sortons* lesen",
		jobs: [
			"Schreib, wann du eine Aufgabe beendest (*finir*) und wann ihr das Haus verlasst (*sortir*).",
			"Extra: Berichte über zwei Gruppen nach Schulschluss mit *finir* und *sortir* im Plural.",
		],
		starts: [
			"Je finis mon travail à",
			"Nous sortons de la maison à",
			"Deux élèves finissent",
		],
		topic: "Verbmuster finir und sortir",
		card: "Nous finissons, nous sortons.",
	},

	{
		id: "f6-1-verbes-utiles",
		picture: verbesUtiles,
		explore: {
			kind: "choose",
			options: [
				{
					text: "savoir (können)",
					say: "*Jade sait faire des crêpes* – *savoir* + Infinitiv drückt Können aus.",
					at: [610, 250, 62],
				},
				{
					text: "ouvrir (öffnen)",
					say: "*Nous ouvrons le placard* – *ouvrir* hat Endungen wie *-er*-Verben.",
					at: [154, 212, 68],
				},
				{
					text: "mettre (hineingeben)",
					say: "*Les élèves mettent la farine dans un bol* – *nous mettons*.",
					at: [445, 250, 60],
				},
			],
		},
		finalLook: "1",
		hook: "Schau dich in der Koch-AG in Brest um: Tippe auf Crêpe, Schrank und Schüssel!",
		found: "Über die drei *nous*-Formen *nous savons*, *nous mettons* und *nous ouvrons* hältst du die Muster auseinander.",
		pieces: [
			{
				kind: "text",
				title: "Savoir: wissen oder können",
				look: "1",
				text: "*Je sais, tu sais, elle sait, nous savons, vous savez, elles savent.* Mit Infinitiv heißt es „können“: *Je sais nager.* *Jade sait faire des crêpes.*",
				chips: [
					[c("verb", "je sais"), c("verb", "nous savons"), c("verb", "elles savent")],
					[c("subject", "Je"), c("verb", "sais"), c("object", "nager.")],
				],
			},
			{
				kind: "text",
				title: "Mettre: stellen, legen, anziehen",
				look: "3",
				text: "*Je mets, tu mets, il met* – im Plural mit doppeltem *t*: *nous mettons, vous mettez, ils mettent*.",
				chips: [
					[c("verb", "je mets"), c("verb", "il met"), c("helper", "nous mettons"), c("helper", "ils mettent")],
				],
			},
			{
				kind: "text",
				title: "Ouvrir: Endungen wie -er",
				look: "2",
				text: "*Ouvrir* endet auf *-ir*, trägt aber Endungen wie *parler*: *j’ouvre, tu ouvres, elle ouvre, nous ouvrons, vous ouvrez, elles ouvrent*. Beispiel: *Tu ouvres la porte.*",
				chips: [
					[c("verb", "j’ouvre"), c("verb", "tu ouvres"), c("verb", "nous ouvrons"), c("verb", "elles ouvrent")],
				],
			},
		],
		rounds: [
			place(
				"boxes",
				"Drei Muster auseinanderhalten",
				"Ordne jede Verbform ihrem Infinitiv zu.",
				[
					["savoir", "savoir", "subject"],
					["mettre", "mettre", "verb"],
					["ouvrir", "ouvrir", "object"],
				],
				[
					["nous savons", "savoir", "*Savons* gehört zu *savoir*."],
					["je sais", "savoir", "*Je sais* gehört zu *savoir*."],
					["nous mettons", "mettre", "*Mettons* mit doppeltem *t* gehört zu *mettre*."],
					["ils mettent", "mettre", "*Ils mettent* gehört zu *mettre*."],
					["tu ouvres", "ouvrir", "*Ouvres* hat die *-er*-Endung *-es*."],
					["nous ouvrons", "ouvrir", "*Ouvrons* gehört zu *ouvrir*."],
				],
				"Alle drei Muster sicher zugeordnet!",
			),
			mixer(
				"In der Koch-AG",
				"Setze die passende Form von *savoir*, *ouvrir* und *mettre* ein.",
				["0", "1", "2", "3"],
				[
					[
						"Jade ",
						[
							["sait", "Richtig: *elle sait* + Infinitiv = sie kann.", true],
							["savent", "*Jade* ist Singular (*elle sait*), nicht Plural."],
						],
						" faire des crêpes.",
					],
					[
						"Nous ",
						[
							["ouvrons", "Genau: *ouvrir* bekommt *-ons* wie *parler*.", true],
							["ouvrissons", "*Ouvrir* hat kein *-iss-*!"],
						],
						" le placard.",
					],
					[
						"Les élèves ",
						[
							["mettent", "Richtig: Plural von *mettre* mit doppeltem *t*.", true],
							["mets", "*Mets* ist Singular (*je/tu*), nicht *ils/elles*."],
						],
						" la farine dans un bol.",
					],
				],
				"Der Crêpe-Teig kann starten!",
			),
			talk(
				"Vorbereitung für die Crêpes",
				"Hilf Jade in der Küche mit den richtigen Formen.",
				"jade",
				"noe",
				[
					[
						"Tu sais faire des crêpes ?",
						[
							["Oui, je sais faire des crêpes !", "Super: *je sais* + Infinitiv!", true],
							["Oui, je mets faire des crêpes !", "Für „können“ brauchst du *savoir*, nicht *mettre*."],
							["Oui, j’ouvre faire des crêpes !", "*Ouvrir* heißt „öffnen“."],
						],
					],
					[
						"Super ! Tu peux ouvrir le placard et mettre la farine dans le bol ?",
						[
							["J’ouvre le placard et je mets la farine dans le bol.", "Beide Formen *j’ouvre* und *je mets* stimmen!", true],
							["J’ouvris le placard et je mettons la farine.", "Bei *je* heißt es *j’ouvre* und *je mets*."],
							["Je sais le placard et j’ouvre la farine.", "Den Schrank öffnest du (*j’ouvre*), das Mehl tust du hinein (*je mets*)."],
						],
					],
				],
				"Merci, maintenant on commence !",
				"Alle drei Verben souverän im Gespräch genutzt!",
				{ look: "3" },
			),
		],
		tips: [
			"Achte auf *sait faire* – was drückt *savoir* vor einem Infinitiv aus?",
			"Wie viele *t* hat *mettre* bei *nous*?",
			"Denk daran: *ouvrir* trägt bei *tu* die Endung *-es* wie *parler*.",
		],
		slips: [
			"„Öffnen“ wäre *ouvrir*, nicht *savoir*.",
			"„Legen“ wäre *mettre*, nicht *savoir*.",
		],
		extra: reqChoice(
			"p3",
			"Wie sagst du „Ich kann schwimmen“ mit *savoir*?",
			"Je sais nager.",
			[
				["Je mets nager.", "*Mettre* heißt stellen/legen/anziehen, nicht können."],
				["J’ouvre nager.", "*Ouvrir* heißt öffnen, nicht können."],
			],
			"*Savoir* + Infinitiv drückt eine erlernte Fähigkeit aus (*Je sais nager.*).",
			"Welche Verbform bedeutet „ich kann“ vor einem Infinitiv?",
		),
		bonus: [
			bonusType(
				"b1",
				"Ergänze mit *ouvrir*: *Les filles ___ le placard.*",
				["ouvrent"],
				"*Ouvrir* folgt bei den Endungen den *-er*-Verben: *elles ouvrent*.",
				"Setze die *-er*-Endung für *elles* (*-ent*) an den Stamm *ouvr-*.",
			),
			bonusChoice(
				"b2",
				"Welche Dreierreihe der *nous*-Formen stimmt vollständig?",
				"nous savons, nous mettons, nous ouvrons",
				[
					["nous savons, nous metons, nous ouvrissons", "*Mettons* hat zwei *t*, und *ouvrir* hat kein *-iss-*."],
					["nous saissons, nous mettons, nous ouvrons", "Die *nous*-Form von *savoir* heißt *nous savons*."],
				],
				"Die drei Ankerformen lauten *nous savons*, *nous mettons* und *nous ouvrons*.",
			),
		],
		again: "Text aus dem *club de cuisine* lesen",
		jobs: [
			"Beschreibe zwei Küchenschritte im Präsens und sag mit *savoir*, was ihr könnt.",
			"Extra: Nachricht für einen Ausflug mit drei verschiedenen Subjekten (*savoir*, *ouvrir*, *mettre*).",
		],
		starts: [
			"Nous savons faire",
			"Nous ouvrons le placard et",
			"Les élèves mettent",
		],
		topic: "Präsens von savoir, mettre und ouvrir",
		card: "Nous savons, nous mettons, nous ouvrons.",
	},
];
