// Stop 3: Caen (Direkte, indirekte und betonte Pronomen).
import { disjoints, objetsDirects, objetsIndirects } from "../scenes/caen";
import type { StudioLesson } from "../types";
import {
	bonusChoice,
	bonusType,
	c,
	mark,
	mixer,
	place,
	reqChoice,
	talk,
} from "./make";

export const PRONOMS: StudioLesson[] = [
	{
		id: "f6-1-objets-directs",
		picture: objetsDirects,
		explore: {
			kind: "choose",
			options: [
				{
					text: "le vélo → le",
					say: "*Lina cherche son vélo. Elle le trouve devant la gare.*",
					at: [162, 306, 68],
				},
				{
					text: "les horaires → les",
					say: "*Elle regarde les horaires, puis elle les montre à Jade.*",
					at: [390, 202, 72],
				},
				{
					text: "la ligne 2 → la",
					say: "Bei zwei Verben vor den Infinitiv: *Elle va la prendre.*",
					at: [636, 306, 72],
				},
				{
					text: "le livre → l’",
					say: "Vor Vokal wird *le / la* zu *l’*: *Je vais l’ouvrir.*",
				},
			],
		},
		finalLook: "1",
		hook: "Vor dem Bahnhof in Caen ersetzt Lina Wiederholungen. Tippe auf Fahrrad, Fahrplan, Bus und *l’*!",
		found: "Das direkte Objektpronomen (*le, la, l’, les*) steht direkt vor dem Verb, zu dem es gehört.",
		pieces: [
			{
				kind: "text",
				title: "le, la, l’, les statt Wiederholung",
				look: "1",
				text: "Ein direktes Objekt steht ohne *à*: *Je prends le train → Je le prends.* *Elle regarde les photos → Elle les regarde.* Vor Vokal oder stummem *h* werden *le* und *la* zu *l’* (*Je l’écoute*).",
				chips: [
					[c("subject", "Je"), c("object", "le", "le train"), c("verb", "prends.")],
					[c("subject", "Elle"), c("object", "les", "les photos"), c("verb", "regarde.")],
				],
			},
			{
				kind: "text",
				title: "Auch für Personen: me, te, nous, vous",
				look: "2",
				text: "Für „mich, dich, uns, euch/Sie“ nutzt du *me, te, nous, vous* (vor Vokal *m’, t’*): *Tu me vois ? – Oui, je te vois.*",
				chips: [
					[c("subject", "Tu"), c("object", "me"), c("verb", "vois ?")],
					[c("subject", "Je"), c("object", "te"), c("verb", "vois.")],
				],
			},
			{
				kind: "text",
				title: "Vor dem Infinitiv und in der Verneinung",
				look: "3",
				text: "Gehört das Objekt zum Infinitiv, steht das Pronomen davor: *Je vais prendre la carte → Je vais la prendre.* *Je vais l’ouvrir.* Bei *ne … pas* bleiben Pronomen und Verb zusammen: *Je ne le prends pas.*",
				chips: [
					[c("subject", "Je"), c("verb", "vais"), c("object", "la", "vor Infinitiv"), c("verb", "prendre.")],
					[c("subject", "Je"), c("helper", "ne"), c("object", "le"), c("verb", "prends"), c("helper", "pas.")],
				],
			},
		],
		rounds: [
			place(
				"boxes",
				"Welches Pronomen ersetzt das Nomen?",
				"Ordne jedes direkte Objekt dem passenden Pronomen zu.",
				[
					["le", "le (m. Sg.)", "subject"],
					["la", "la (f. Sg.)", "verb"],
					["l", "l’ (vor Vokal)", "helper"],
					["les", "les (Plural)", "object"],
				],
				[
					["le train (prendre)", "le", "*Le train* ist männlich Singular → *le*."],
					["la carte (prendre)", "la", "*La carte* ist weiblich Singular → *la*."],
					["le livre (ouvrir)", "l", "*Ouvrir* beginnt mit Vokal → *l’*."],
					["la radio (écouter)", "l", "*Écouter* beginnt mit Vokal → *l’*."],
					["les horaires (montrer)", "les", "*Les horaires* steht im Plural → *les*."],
				],
				"Alle direkten Objektpronomen sicher gewählt!",
			),
			mixer(
				"An die richtige Stelle setzen",
				"Wähle jeweils die passende Stellung und Form.",
				["0", "1", "2", "3"],
				[
					[
						"Lina cherche son vélo. Elle ",
						[
							["le trouve", "Genau: *le* steht direkt vor dem gebeugten Verb.", true],
							["trouve le", "Das Objektpronomen steht im Französischen vor dem Verb."],
						],
						" devant la gare.",
					],
					[
						"Jade veut prendre la ligne 2. Elle ",
						[
							["va la prendre", "Richtig: *la* gehört zu *prendre* und steht vor dem Infinitiv.", true],
							["la va prendre", "Bei *aller + Infinitiv* steht das Pronomen vor dem Infinitiv."],
						],
						".",
					],
					[
						"Je ",
						[
							["ne le prends pas", "Genau: *ne … pas* umrahmt Pronomen + Verb gemeinsam.", true],
							["le ne prends pas", "*Ne* steht vor dem Pronomen *le*."],
						],
						".",
					],
				],
				"Stellung vor dem Verb, vor dem Infinitiv und in der Verneinung sitzen!",
			),
			talk(
				"Vor dem Bahnhof in Caen",
				"Antworte Jade kurz ohne die Nomen zu wiederholen.",
				"jade",
				"lina",
				[
					[
						"Tu prends le bus ?",
						[
							["Oui, je le prends.", "Genau: *le* ersetzt *le bus*.", true],
							["Oui, je la prends.", "*Le bus* ist männlich → *le*."],
							["Oui, je prends le.", "Das Pronomen steht vor *prends*."],
						],
					],
					[
						"Tu vas regarder les photos dans le bus ?",
						[
							["Oui, je vais les regarder.", "Richtig: *les* steht vor dem Infinitiv *regarder*!", true],
							["Oui, je les vais regarder.", "Setze *les* vor den Infinitiv *regarder*."],
							["Oui, je vais le regarder.", "*Les photos* steht im Plural → *les*."],
						],
					],
				],
				"Génial, je monte avec toi !",
				"Flüssig geantwortet ganz ohne Wiederholungen!",
				{ look: "3" },
			),
		],
		tips: [
			"Ist *les horaires* Einzahl oder Mehrzahl?",
			"Ist *la carte* weiblich oder männlich, und womit beginnt *prends*?",
			"Womit beginnt der Infinitiv *ouvrir*?",
		],
		slips: [
			"*La* wäre weiblicher Singular, *les horaires* steht im Plural.",
			"*Le* wäre männlicher Singular, *les horaires* steht im Plural.",
		],
		extra: reqChoice(
			"p3",
			"Ersetze *le train* in der Verneinung: *Je ne prends pas le train.*",
			"Je ne le prends pas.",
			[
				["Je le ne prends pas.", "*Ne* steht vor Pronomen und Verb."],
				["Je ne prends le pas.", "Das Pronomen steht vor *prends*, nicht dahinter."],
			],
			"*Ne … pas* hält Pronomen und gebeugtes Verb zusammen: *Je ne le prends pas.*",
			"Pronomen + Verb bleiben als Paar innerhalb der Verneinung.",
		),
		bonus: [
			bonusType(
				"b1",
				"Ersetze *les photos* und schreibe den ganzen Satz: *Elle regarde les photos.*",
				["Elle les regarde.", "Elle les regarde"],
				"*Les* ersetzt das weibliche Pluralobjekt *les photos* und steht vor *regarde*.",
				"Beginne mit *Elle*, setze das Pluralpronomen *les* und dann *regarde*.",
			),
			bonusChoice(
				"b2",
				"Ersetze *la radio*: *Je vais écouter la radio.*",
				"Je vais l’écouter.",
				[
					["Je l’vais écouter.", "Das Objekt gehört zu *écouter* und steht direkt vor dem Infinitiv."],
					["Je vais la écouter.", "Vor dem Vokal *é* wird *la* zu *l’*."],
				],
				"Vor dem Infinitiv mit Vokal wird *la* zu *l’*: *Je vais l’écouter.*",
			),
		],
		again: "Text vom Bahnhof (*Je le prends*) lesen",
		jobs: [
			"Antworte ohne Wiederholung auf *Tu prends le bus ?* und *Tu regardes les photos ?* (einmal mit *je vais*).",
			"Extra: Gepäckdialog mit drei Dingen (weiblich, Plural und Frage mit *tu* + *me*).",
		],
		starts: [
			"Oui, je le",
			"Oui, je vais les",
			"Tu me vois",
		],
		topic: "Direkte Objektpronomen le, la, l’, les",
		card: "Je vais la prendre.",
	},

	{
		id: "f6-1-objets-indirects",
		picture: objetsIndirects,
		explore: {
			kind: "choose",
			options: [
				{
					text: "voir → la",
					say: "*Voir quelqu’un* hat kein *à*: *Elle voit Lina → Elle la voit.*",
				},
				{
					text: "téléphoner à → lui",
					say: "*Téléphoner à* verbindet mit *à*: *Elle lui téléphone* (für sie oder ihn).",
				},
				{
					text: "donner à → leur",
					say: "Für mehrere Empfänger steht *leur*: *Elle leur donne les billets.*",
				},
			],
		},
		finalLook: "2",
		hook: "Achte in Caen auf das kleine *à* nach dem Verb: Wann steht *la / les*, wann *lui / leur*?",
		found: "*Voir* ohne *à* braucht *le/la/les*; *parler à*, *téléphoner à* und *donner à* brauchen *lui/leur*.",
		pieces: [
			{
				kind: "text",
				title: "Die Gegenprobe mit à qui",
				look: "1",
				text: "Prüfe das Verb: *voir quelqu’un* (ohne *à*) → *Je le/la/les vois.* *Parler à*, *téléphoner à*, *donner à* (Frage: *à qui ?*) → *lui* für eine Person (m./f.), *leur* für mehrere.",
				chips: [
					[c("verb", "voir"), c("object", "le / la / les", "ohne à")],
					[c("verb", "parler à"), c("helper", "lui / leur", "mit à")],
				],
			},
			{
				kind: "text",
				title: "Me, te, nous, vous und Infinitiv",
				look: "2",
				text: "Auch indirekt gelten *me, te, nous, vous* (vor Vokal *m’*): *Elle me téléphone.* *Elle m’écrit.* Vor dem Infinitiv: *Je vais parler à mes amis → Je vais leur parler.*",
				chips: [
					[c("subject", "Je"), c("verb", "vais"), c("helper", "leur", "vor Infinitiv"), c("verb", "parler.")],
					[c("subject", "Elle"), c("helper", "m’"), c("verb", "écrit.")],
				],
			},
			{
				kind: "text",
				title: "Pronomen leur ≠ Begleiter leur",
				look: "3",
				text: "Verwechsle nicht *Elle leur donne les billets* (Pronomen „ihnen“ vor dem Verb) mit *leur vélo* (Begleiter „ihr Fahrrad“ vor dem Nomen).",
				chips: [
					[c("subject", "Elle"), c("helper", "leur", "Pronomen"), c("verb", "donne"), c("object", "les billets.")],
					[c("owner", "leur", "Begleiter"), c("object", "vélo")],
				],
			},
		],
		rounds: [
			place(
				"boxes",
				"Direkt (ohne à) oder indirekt (mit à)?",
				"Sortiere die vier Sätze nach ihrer Verbverbindung.",
				[
					["cod", "Ohne *à* (le/la/les)", "object"],
					["coi", "Mit *à* (lui/leur)", "helper"],
				],
				[
					["Je vois les filles.", "cod", "*Voir* steht ohne *à* → *Je les vois.*"],
					["Je regarde mon ami.", "cod", "*Regarder* steht ohne *à* → *Je le regarde.*"],
					["Je téléphone à Léa.", "coi", "*Téléphoner à* verlangt *lui* → *Je lui téléphone.*"],
					["Je parle à mes amis.", "coi", "*Parler à* verlangt *leur* → *Je leur parle.*"],
				],
				"Direkte und indirekte Verben sauber getrennt!",
			),
			mixer(
				"Vor der Abfahrt",
				"Setze *la*, *les*, *lui* oder *leur* richtig ein.",
				["0", "1", "2", "3"],
				[
					[
						"Jade téléphone à Lina. Elle ",
						[
							["lui", "Genau: *téléphoner à* eine Person → *lui* (auch weiblich!).", true],
							["la", "*Téléphoner* verbindet mit *à*, deshalb *lui* statt *la*."],
						],
						" demande l’heure du train.",
					],
					[
						"Elle voit ses cousins à la gare. Elle ",
						[
							["les", "Richtig: *voir* steht ohne *à* → *les*.", true],
							["leur", "*Voir* ist direkt (ohne *à*), also *les*."],
						],
						" voit devant le quai.",
					],
					[
						"Puis, elle ",
						[
							["leur", "Genau: *donner à* mehrere Personen → *leur*.", true],
							["lui", "Es sind mehrere Cousins, deshalb *leur*."],
						],
						" donne les billets.",
					],
				],
				"Direkt und indirekt sicher kombiniert!",
			),
			mark(
				"text",
				"Finde alle indirekten Objektpronomen",
				"Tippe auf die drei indirekten Objektpronomen (nicht auf direkte Pronomen und nicht auf den Begleiter *leur*!).",
				[
					["Je", "Das ist das Subjekt, kein Objektpronomen."],
					["la", "Das ist ein direktes Objektpronomen bei *voir*."],
					["vois,", "*Vois* ist das Verb ohne *à*."],
					["puis", "*Puis* verbindet nur zwei Handlungen."],
					["je", "Das ist das Subjekt, kein Objektpronomen."],
					["lui", "Genau: indirekt bei *téléphoner à*!", true],
					["téléphone.", "*Téléphone* ist das gebeugte Verb."],
					["Elle", "Das ist das Subjekt, kein Objektpronomen."],
					["m’", "Genau: indirekt bei *écrire à*!", true],
					["écrit.", "*Écrit* ist das gebeugte Verb."],
					["Leur", "Hier ist *leur* Begleiter vor *train*, kein Pronomen."],
					["train", "*Train* ist ein Nomen, kein Pronomen."],
					["arrive :", "*Arrive* ist das Verb."],
					["je", "Das ist das Subjekt, kein Objektpronomen."],
					["leur", "Genau: indirektes Pronomen vor *donne*!", true],
					["donne", "*Donne* ist das gebeugte Verb."],
					["les billets.", "*Les billets* ist das direkte Objekt."],
				],
				"Alle drei indirekten Pronomen treffsicher erkannt!",
			),
		],
		tips: [
			"Auf wen bezieht sich *leur* in *elle leur donne les billets*?",
			"*Téléphoner à* verlangt das indirekte Pronomen für eine Person.",
			"Mehrere Personen nach *parler à* – welches Pronomen steht vor *parler*?",
		],
		slips: [
			"Lina wurde zuvor angerufen; die Tickets erhalten die Personen danach.",
			"*Le train* kann keine Tickets entgegennehmen.",
		],
		extra: reqChoice(
			"p3",
			"Wie ersetzt du *Lina* in *Je vois Lina*?",
			"Je la vois.",
			[
				["Je lui vois.", "*Voir* hat kein *à* – deshalb direkt *la*, nicht *lui*."],
				["Je leur vois.", "*Voir* ist direkt und Lina ist eine Person."],
			],
			"*Voir quelqu’un* verlangt das direkte Objektpronomen: *Je la vois.*",
			"Hat *voir* ein *à* danach? Nein – also direktes Objekt!",
		),
		bonus: [
			bonusChoice(
				"b1",
				"In welchem Satz ist *leur* ein indirektes Objektpronomen („ihnen“)?",
				"Elle leur donne les billets.",
				[
					["Leur vélo est devant la gare.", "Vor einem Nomen (*vélo*) ist *leur* der Besitzbegleiter."],
					["C’est leur billet de train.", "Vor *billet* zeigt *leur* den Besitz („ihr Ticket“)."],
				],
				"Vor dem Verb *donne* steht *leur* als indirektes Objektpronomen für mehrere Personen.",
			),
			bonusType(
				"b2",
				"Ersetze *aux filles* und schreibe den Satz: *Je donne les billets aux filles.*",
				["Je leur donne les billets.", "Je leur donne les billets"],
				"*Aux filles* (mehrere Personen mit *à*) wird zu *leur* vor *donne*.",
				"Setze *leur* vor *donne* und lass *aux filles* weg.",
			),
		],
		again: "Text von Jade am Bahnhof (*Je lui parle*) lesen",
		jobs: [
			"Schreib über Lina: Erst siehst du sie (*la*), dann rufst du sie an (*lui*).",
			"Extra: Plane einen Ausflug mit zwei Freunden und nutze *les* und *leur* ohne Namenswiederholung.",
		],
		starts: [
			"Je vois Lina au collège. Je la",
			"Après les cours, je lui",
			"Je vais leur donner",
		],
		topic: "Direkte und indirekte Objektpronomen",
		card: "Je la vois, puis je lui téléphone.",
	},

	{
		id: "f6-1-disjoints",
		picture: disjoints,
		explore: {
			kind: "choose",
			options: [
				{
					text: "Moi !",
					say: "Als kurze Antwort auf *Qui va au cinéma ?* steht das betonte *Moi !*",
					at: [165, 250, 58],
				},
				{
					text: "avec elle",
					say: "Nach *avec* für Zoé: *Je vais avec elle.*",
					at: [355, 260, 58],
				},
				{
					text: "avec eux",
					say: "Für Malik und Tom (maskulin / gemischt Plural): *avec eux*.",
					at: [596, 260, 74],
				},
				{
					text: "Et toi ?",
					say: "*Moi, j’aime le tennis. Et toi ? Tu viens avec nous ?*",
				},
			],
		},
		finalLook: "2",
		hook: "Vor dem Kino in Caen wird geplant. Wann brauchst du *moi, toi, lui, elle, eux, elles*?",
		found: "Als Kurzantwort und nach *avec* stehen betonte Pronomen: *moi, toi, lui, elle, nous, vous, eux, elles*.",
		pieces: [
			{
				kind: "text",
				title: "Nach avec und als Kurzantwort",
				look: "1",
				text: "*Je* und *tu* können nicht allein oder nach *avec* stehen. Dort nutzt du die betonten Pronomen: *moi, toi, lui, elle, nous, vous, eux, elles*. Beispiel: *Qui veut venir ? – Moi !*",
				chips: [
					[c("subject", "moi"), c("subject", "toi"), c("subject", "lui"), c("subject", "elle")],
					[c("object", "nous"), c("object", "vous"), c("object", "eux"), c("object", "elles")],
				],
			},
			{
				kind: "text",
				title: "Zweimal lui unterscheiden",
				look: "2",
				text: "Vor dem Verb (*Je lui parle*) meint *lui* eine Person beider Geschlechter. Nach *avec* (*Je vais avec lui*) meint *lui* einen Jungen oder Mann (weiblich: *avec elle*).",
				chips: [
					[c("subject", "Je"), c("verb", "vais"), c("helper", "avec lui", "m. nach avec")],
					[c("subject", "Je"), c("verb", "vais"), c("helper", "avec elle", "f. nach avec")],
				],
			},
			{
				kind: "text",
				title: "Plural: eux oder elles",
				look: "3",
				text: "Für Jungen oder eine gemischte Gruppe steht *eux* (*avec eux*). Für nur Mädchen oder Frauen steht *elles* (*Je viens avec Sarah et Lina → Je viens avec elles.*). Betonung: *Moi, j’aime le tennis. Et toi ?*",
				chips: [
					[c("helper", "avec eux", "m. / gemischt Pl."), c("helper", "avec elles", "nur f. Pl.")],
				],
			},
		],
		rounds: [
			place(
				"rows",
				"Personen nach avec ersetzen",
				"Ordne jeder Person oder Gruppe das betonte Pronomen nach *avec* zu.",
				[
					["tom", "mit dir (Tom)", "subject"],
					["zoe", "avec Zoé", "verb"],
					["boys", "avec Malik et Tom", "object"],
					["girls", "avec Sarah et Lina", "place"],
				],
				[
					["toi", "tom", "Für „mit dir“ steht nach *avec* immer *toi*."],
					["elle", "zoe", "Zoé ist weiblich Singular → *avec elle*."],
					["eux", "boys", "Zwei Jungen → *avec eux*."],
					["elles", "girls", "Zwei Mädchen → *avec elles*."],
				],
				"Alle betonten Pronomen nach *avec* sitzen!",
			),
			mixer(
				"Im Kinofoyer",
				"Wähle in jedem Satz das passende betonte Pronomen.",
				["0", "1", "2", "3"],
				[
					[
						"— Qui va au cinéma ? — ",
						[
							["Moi !", "Genau: allein steht das betonte *Moi !*", true],
							["Je !", "*Je* kann nie allein stehen."],
						],
						"",
					],
					[
						"Je vais au cinéma avec Zoé. Avec ",
						[
							["elle", "Richtig: nach *avec* für Zoé steht *elle*.", true],
							["lui", "Nach *avec* ist *lui* nur männlich."],
						],
						", je regarde une comédie.",
					],
					[
						"Malik et Tom arrivent. On joue avec ",
						[
							["eux", "Genau: maskuliner Plural → *eux*.", true],
							["ils", "*Ils* steht nur als Subjekt, nie nach *avec*."],
						],
						".",
					],
				],
				"Das Kino-Gespräch klingt natürlich und fehlerfrei!",
			),
			talk(
				"Wer kommt mit?",
				"Antworte Malik mit betonten Pronomen.",
				"malik",
				"lina",
				[
					[
						"Qui veut venir au cinéma ce soir ?",
						[
							["Moi ! Je viens avec Zoé.", "Perfekt: *Moi !* als Kurzantwort!", true],
							["Je ! Je viens avec Zoé.", "Allein steht *Moi !*, nicht *Je !*"],
							["Me ! Je viens avec Zoé.", "Betonte Kurzantwort ist *Moi !*"],
						],
					],
					[
						"Super ! Et Sarah et Emma, tu viens aussi avec elles ?",
						[
							["Oui, je viens avec elles. Et toi, tu viens avec nous ?", "Genau: *avec elles*, *Et toi* und *avec nous*!", true],
							["Oui, je viens avec eux. Et tu ?", "Sarah und Emma sind weiblich (*elles*), und allein steht *toi*."],
							["Oui, je viens avec la. Et moi ?", "Nach *avec* steht *elles*, nicht *la*."],
						],
					],
				],
				"Oui, avec vous c’est super !",
				"Betonte Pronomen sicher im Gespräch eingesetzt!",
				{ look: "4" },
			),
		],
		tips: [
			"Steht nach *avec* ein direktes Objektpronomen oder ein betontes Pronomen?",
			"Wie lautet die betonte Form von *tu* nach *avec*?",
			"Wie heißt das betonte Pronomen für männlichen Plural nach *avec*?",
		],
		slips: [
			"*La* steht nur vor dem Verb, nie nach *avec*.",
			"*Lui* nach *avec* wäre männlich, Zoé ist weiblich.",
		],
		extra: reqChoice(
			"p3",
			"Was antwortest du betont als „ich“ auf *Qui veut venir ?*",
			"Moi !",
			[
				["Je !", "*Je* braucht immer ein Verb dahinter."],
				["Me !", "*Me* steht nur direkt vor einem Verb."],
			],
			"Für eine kurze allein stehende Antwort nutzt du *Moi !*",
			"Welches betonte Pronomen kann ganz allein stehen?",
		),
		bonus: [
			bonusType(
				"b1",
				"Ersetze *Sarah et Lina* und schreibe das passende Pronomen: *Je viens avec ___.*",
				["elles"],
				"Für mehrere weibliche Personen steht nach *avec* das betonte *elles*.",
				"Sarah und Lina sind zwei Mädchen: maskulin wäre *eux*, weiblich ist …",
			),
			bonusChoice(
				"b2",
				"Worin unterscheidet sich *lui* in *Je vais avec lui* von *Je lui parle*?",
				"~Nach avec nur männlich, vor parle für sie oder ihn.",
				[
					["~In beiden Sätzen meint lui mehrere Personen.", "*Lui* steht in beiden Fällen im Singular."],
					["~Nach avec nur weiblich, vor parle nur männlich.", "Es ist umgekehrt: *avec lui* ist männlich, *avec elle* weiblich."],
				],
				"Nach *avec* unterscheidet Französisch *lui* (m.) und *elle* (f.); vor dem Verb gilt *lui* für beide.",
			),
		],
		again: "Kino-Dialog (*Et toi ? Avec elle !*) lesen",
		jobs: [
			"Schreib einen Zweizeiler: Frag, wer kommt, und antworte mit *Moi* und *avec elle*.",
			"Extra: Gespräch über Kino und Sport mit *moi*, *toi* und einer Pluralform (*eux/elles/nous*).",
		],
		starts: [
			"Qui vient ?",
			"Moi, je viens avec Zoé. Je viens avec",
			"Et toi, tu viens avec",
		],
		topic: "Betonte Pronomen moi, toi, lui, elle, eux, elles",
		card: "Moi ! Je viens avec elle.",
	},
];
