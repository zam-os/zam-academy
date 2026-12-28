// Stop 4: Reims (Passé composé mit avoir, mit être, Wochenend-Erzählung).
import { avoirPasse, etrePasse, weekend } from "../scenes/reims";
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
	tune,
} from "./make";

const AVOIR_AUX = ["J’ai", "Elle a", "Nous avons", "Elles ont"];
const AVOIR_PARTS = ["joué", "fini", "mis", "ouvert", "lu"];
const ETRE_SUBJS = [
	{ aux: "Malik est", end: "" },
	{ aux: "Lina est", end: "e" },
	{ aux: "Ils sont", end: "s" },
	{ aux: "Elles sont", end: "es" },
];
const ETRE_STEMS = ["arrivé", "parti", "allé", "sorti"];

export const PASSE: StudioLesson[] = [
	{
		id: "f6-1-avoir-passe",
		picture: avoirPasse,
		explore: {
			kind: "tune",
			controls: [
				{ id: "s", label: "Subjekt + avoir", stops: ["J’ai", "Elle a", "Nous avons", "Elles ont"] },
				{ id: "v", label: "Verb", stops: ["jouer", "finir", "mettre", "ouvrir", "lire"] },
			],
			start: [0, 0],
			read: ([s, v]) =>
				`*Hier, ${AVOIR_AUX[s].toLowerCase()} ${AVOIR_PARTS[v]}.*`,
			goal: ([s, v]) => s === 3 && v === 3,
		},
		finalLook: "s0 v0",
		hook: "Bau im Baukasten von Reims *Elles ont ouvert* zusammen und achte darauf, ob sich das Partizip verändert!",
		found: "Mit *avoir* besteht das *passé composé* aus *avoir* im Präsens + Partizip – das Partizip bleibt in diesen Sätzen unverändert.",
		pieces: [
			{
				kind: "text",
				title: "Zwei Bausteine für die Vergangenheit",
				look: "s0 v0",
				text: "Für abgeschlossene Handlungen nutzt du das *passé composé*: Hilfsverb *avoir* im Präsens (*j’ai, tu as, elle a, nous avons, vous avez, elles ont*) + Partizip. Vor *ai* wird *je* zu *j’*: *Hier, j’ai joué au tennis.*",
				chips: [
					[c("time", "Hier,"), c("subject", "j’"), c("helper", "ai", "avoir"), c("verb", "joué", "Partizip")],
					[c("subject", "Nous"), c("helper", "avons"), c("verb", "fini.")],
				],
			},
			{
				kind: "text",
				title: "Regelmäßige und besondere Partizipien",
				look: "s1 v3",
				text: "*Jouer → joué*, *finir → fini*, *vendre → vendu*. Einige häufige Formen merkst du einzeln: *mettre → mis*, *prendre → pris*, *faire → fait*, *lire → lu*, *ouvrir → ouvert* (*Elle a ouvert la porte.*).",
				chips: [
					[c("verb", "joué"), c("verb", "fini"), c("verb", "vendu")],
					[c("object", "mis"), c("object", "pris"), c("object", "fait"), c("object", "lu"), c("object", "ouvert")],
				],
			},
			{
				kind: "text",
				title: "Bei avoir keine Angleichung ans Subjekt",
				look: "s3 v1",
				text: "*Elle a fini* und *Ils ont fini* haben dasselbe Partizip. Mit *avoir* hängst du in diesen Sätzen kein *-e* und kein *-s* an das Partizip.",
				chips: [
					[c("subject", "Elle"), c("helper", "a"), c("verb", "fini.")],
					[c("subject", "Elles"), c("helper", "ont"), c("verb", "ouvert.")],
				],
			},
		],
		rounds: [
			tune(
				"Vergangenheit bauen",
				"Stell die drei Sätze im *passé composé* mit *avoir* ein.",
				[
					{ id: "s", label: "Subjekt + avoir", stops: ["J’ai", "Elle a", "Nous avons", "Elles ont"] },
					{ id: "v", label: "Verb", stops: ["jouer", "finir", "mettre", "ouvrir", "lire"] },
				],
				[0, 0],
				([s, v]) => `*${AVOIR_AUX[s]} ${AVOIR_PARTS[v]}.*`,
				[
					["Nous avons fini.", ([s, v]) => s === 2 && v === 1, "Wähle *Nous avons* und *finir*."],
					["Elle a ouvert.", ([s, v]) => s === 1 && v === 3, "Wähle *Elle a* und *ouvrir*."],
					["Elles ont lu.", ([s, v]) => s === 3 && v === 4, "Wähle *Elles ont* und *lire*."],
				],
				"Hilfsverb und Partizip sitzen fehlerfrei!",
			),
			place(
				"rows",
				"Infinitiv trifft Partizip",
				"Ordne jedem Infinitiv das richtige Partizip zu.",
				[
					["met", "mettre", "verb"],
					["pre", "prendre", "verb"],
					["lir", "lire", "verb"],
					["ouv", "ouvrir", "verb"],
				],
				[
					["mis", "met", "*Mettre* → *mis*."],
					["pris", "pre", "*Prendre* → *pris*."],
					["lu", "lir", "*Lire* → *lu*."],
					["ouvert", "ouv", "*Ouvrir* → *ouvert*."],
				],
				"Die wichtigsten besonderen Partizipien sitzen!",
			),
			mixer(
				"Was gestern passiert ist",
				"Wähle jeweils die richtige Form im *passé composé*.",
				null,
				[
					[
						"Hier, ",
						[
							["j’ai joué", "Genau: *je* + *ai* wird zu *j’ai*.", true],
							["je joue", "Für *hier* (gestern) brauchst du das *passé composé*."],
						],
						" au tennis.",
					],
					[
						"Ensuite, Lina ",
						[
							["a mis", "Richtig: *mettre* bildet das Partizip *mis*.", true],
							["a metté", "Das Partizip von *mettre* lautet *mis*."],
						],
						" le ballon dans son sac.",
					],
					[
						"Le soir, ma sœur ",
						[
							["a lu", "Genau: *lire* → *lu*, ohne Angleichung bei *avoir*.", true],
							["a lue", "Bei *avoir* kein weibliches *-e* ans Partizip."],
						],
						" un livre.",
					],
				],
				"Dein Bericht über gestern stimmt bis ins Detail!",
			),
		],
		tips: [
			"Welche Form besteht aus *avoir* im Präsens + Partizip?",
			"Wie lautet *avoir* bei *tu*?",
			"Wie heißt das besondere Partizip von *ouvrir*?",
		],
		slips: [
			"*Nous finissons* ist Präsens (jetzt).",
			"*Nous allons finir* drückt die nahe Zukunft aus.",
		],
		extra: reqChoice(
			"p3",
			"Welche Form von *mettre* steht im *passé composé* richtig?",
			"Lina a mis le ballon.",
			[
				["Lina a metté le ballon.", "*Mettre* hat das besondere Partizip *mis*."],
				["Lina a met le ballon.", "*Met* ist Präsens, kein Partizip."],
			],
			"Das Partizip von *mettre* heißt *mis* (*Lina a mis*).",
			"Denk an die Merkreihe: *mis, pris, fait, lu, ouvert*.",
		),
		bonus: [
			bonusType(
				"b1",
				"Setze ins *passé composé*: *Ma sœur lit un livre.*",
				["Ma sœur a lu un livre.", "Ma sœur a lu un livre"],
				"*Avoir* bei *ma sœur* ist *a*, das Partizip von *lire* lautet *lu*.",
				"Nutze das Hilfsverb *a* und das Partizip *lu* (von *lire*).",
			),
			bonusChoice(
				"b2",
				"Welche Form ist im *passé composé* mit *avoir* korrekt?",
				"Elles ont fini le jeu.",
				[
					["Elles ont finies le jeu.", "Bei *avoir* wird das Partizip hier nicht an *elles* angeglichen."],
					["Elles sont fini le jeu.", "*Finir* steht mit *avoir*, nicht mit *être*."],
				],
				"Mit *avoir* bleibt *fini* auch bei *elles* unverändert.",
			),
		],
		again: "Text über gestern (*Hier, j’ai joué*) lesen",
		jobs: [
			"Berichte in drei Sätzen über gestern mit *jouer*, *finir* und *lire* im *passé composé*.",
			"Extra: Nachricht über euren Nachmittag mit *nous* und *elles* in drei Schritten.",
		],
		starts: [
			"Hier, j’ai joué",
			"Ensuite, nous avons fini",
			"Le soir, j’ai lu",
		],
		topic: "Passé composé mit avoir",
		card: "Hier, j’ai joué au tennis.",
	},

	{
		id: "f6-1-etre-passe",
		picture: etrePasse,
		explore: {
			kind: "tune",
			controls: [
				{ id: "s", label: "Subjekt", stops: ["Malik (il)", "Lina (elle)", "Ils", "Elles"] },
				{ id: "v", label: "Verb", stops: ["arriver", "partir", "aller", "sortir"] },
			],
			start: [0, 0],
			read: ([s, v]) =>
				`*${ETRE_SUBJS[s].aux} ${ETRE_STEMS[v]}${ETRE_SUBJS[s].end}.*`,
			goal: ([s, v]) => s === 3 && v === 0,
		},
		finalLook: "s3 v0",
		hook: "Am Bahnhof von Reims triffst du *aller, arriver, partir, sortir*. Stell *Elles sont arrivées* ein!",
		found: "Mit *être* passt sich das Partizip an das Subjekt an: weiblich + *e*, Plural + *s*, weiblich Plural + *es*.",
		pieces: [
			{
				kind: "text",
				title: "Bewegungsverben mit être",
				look: "s0 v1",
				text: "Einige Verben bilden das *passé composé* mit *être*: *aller, arriver, partir* und *sortir* (hinausgehen). Beispiele: *Malik est parti.* *Lina est allée au musée.*",
				chips: [
					[c("subject", "Malik"), c("helper", "est", "être"), c("verb", "parti.")],
					[c("subject", "Lina"), c("helper", "est"), c("verb", "allée", "+e"), c("place", "au musée.")],
				],
			},
			{
				kind: "text",
				title: "Endungen beim Schreiben prüfen",
				look: "s3 v0",
				text: "*Il est arrivé, elle est arrivée, ils sont arrivés, elles sont arrivées.* Beim Sprechen hörst du die Endung oft nicht – beim Schreiben entscheidet das Subjekt: *Lina et Zoé sont sorties du musée.*",
				chips: [
					[c("verb", "arrivé", "m. Sg."), c("verb", "arrivée", "f. Sg."), c("verb", "arrivés", "m. Pl."), c("verb", "arrivées", "f. Pl.")],
				],
			},
			{
				kind: "text",
				title: "Achtung bei sortir mit Objekt",
				look: "s1 v3",
				text: "Ohne direktes Objekt (hinausgehen) steht *être*: *Elles sont sorties du musée.* Mit direktem Objekt (herausholen) steht *avoir*: *Elle a sorti son livre.*",
				chips: [
					[c("subject", "Elles"), c("helper", "sont"), c("verb", "sorties"), c("place", "du musée.")],
					[c("subject", "Elle"), c("helper", "a"), c("verb", "sorti"), c("object", "son livre.")],
				],
			},
		],
		rounds: [
			tune(
				"Partizip angleichen",
				"Stell die drei Sätze am Bahnhof von Reims passend zum Subjekt ein.",
				[
					{ id: "s", label: "Subjekt", stops: ["Malik (il)", "Lina (elle)", "Ils", "Elles"] },
					{ id: "v", label: "Verb", stops: ["arriver", "partir", "aller", "sortir"] },
				],
				[0, 0],
				([s, v]) => `*${ETRE_SUBJS[s].aux} ${ETRE_STEMS[v]}${ETRE_SUBJS[s].end}.*`,
				[
					["Lina est allée.", ([s, v]) => s === 1 && v === 2, "Wähle *Lina (elle)* und *aller*."],
					["Ils sont partis.", ([s, v]) => s === 2 && v === 1, "Wähle *Ils* und *partir*."],
					["Elles sont sorties.", ([s, v]) => s === 3 && v === 3, "Wähle *Elles* und *sortir*."],
				],
				"Jede Endung passt exakt zum Subjekt!",
			),
			place(
				"rows",
				"Endung zum Subjekt",
				"Ordne jedes Partizip dem richtigen Subjekt zu.",
				[
					["il", "Malik est …", "subject"],
					["elle", "Lina est …", "subject"],
					["ils", "Malik et Lina sont …", "subject"],
					["elles", "Lina et Zoé sont …", "subject"],
				],
				[
					["arrivé", "il", "Männlich Singular: kein Zusatz."],
					["arrivée", "elle", "Weiblich Singular: *+ e*."],
					["arrivés", "ils", "Gemischter Plural zählt als maskulin Plural: *+ s*."],
					["arrivées", "elles", "Weiblicher Plural: *+ es*."],
				],
				"Alle vier Angleichungen sicher getroffen!",
			),
			mark(
				"text",
				"Finde die drei Fehler bei der Angleichung",
				"Tippe genau auf die drei falschen Partizipformen im Tagebuch.",
				[
					["Samedi,", "Das ist nur die Zeitangabe am Anfang."],
					["Lina et Zoé", "Das ist das Subjekt im weiblichen Plural."],
					["sont", "Das Hilfsverb *être* stimmt hier."],
					["arrivé", "Gefunden! Bei *Lina et Zoé* fehlt *-es* (*arrivées*).", true],
					["à la gare.", "Die Ortsangabe ist ganz richtig."],
					["Malik", "Das ist das männliche Subjekt im Singular."],
					["est", "Das Hilfsverb *être* stimmt hier."],
					["parti", "Hier stimmt *parti* ohne Zusatz."],
					["tôt.", "Die Zeitangabe *tôt* stimmt hier."],
					["Lina", "Das ist das weibliche Subjekt im Singular."],
					["est", "Das Hilfsverb *être* stimmt hier."],
					["allé", "Gefunden! Bei *Lina* fehlt *-e* (*allée*).", true],
					["au musée.", "Die Ortsangabe ist ganz richtig."],
					["Plus tard,", "Das ist eine richtige Zeitangabe."],
					["elles", "Das Subjekt im weiblichen Plural stimmt."],
					["sont", "Das Hilfsverb *être* stimmt hier."],
					["sorti", "Gefunden! Bei *elles* fehlt *-es* (*sorties*).", true],
					["du musée.", "Die Ortsangabe ist ganz richtig."],
				],
				"Adlerauge! Du hörst nicht nur, du prüfst die Endung auch beim Schreiben.",
			),
		],
		tips: [
			"*Lina et Zoé* sind weiblicher Plural – welche Endung fehlt bei *arrivé*?",
			"Zwei Mädchen (*Lina et Zoé*): welche zwei Buchstaben hängen an *arrivé*?",
			"*Malik* ist männlich Singular – braucht *parti* einen Zusatz?",
		],
		slips: [
			"Bei *être* fehlt hinter *arrivé* die Endung *-es* für *elles*.",
			"*Arriver* bildet das *passé composé* mit *être* (*sont*), nicht *avoir*.",
		],
		extra: reqChoice(
			"p3",
			"Setze *Lina et Zoé sortent du musée* ins *passé composé*.",
			"Lina et Zoé sont sorties du musée.",
			[
				["Lina et Zoé sont sorti du musée.", "Bei *être* fehlt die weibliche Pluralendung *-es*."],
				["Lina et Zoé ont sorties du musée.", "Hinausgehen (*sortir du musée*) steht mit *être*."],
			],
			"*Sortir du musée* steht mit *être*, und *Lina et Zoé* verlangen *-es*.",
			"Prüfe Hilfsverb (*être*) und weiblichen Plural (*-es*).",
		),
		bonus: [
			bonusType(
				"b1",
				"Setze ins *passé composé*: *Lina va au musée.*",
				["Lina est allée au musée.", "Lina est allée au musée"],
				"*Aller* steht mit *être*, und *Lina* verlangt das weibliche *-e*: *est allée*.",
				"Hilfsverb *est* + *allé* mit weiblichem *-e* für Lina.",
			),
			bonusChoice(
				"b2",
				"Achtung direktes Objekt! Wie heißt „Sie hat ihr Buch herausgeholt“?",
				"Elle a sorti son livre.",
				[
					["Elle est sortie son livre.", "Mit einem direkten Objekt (*son livre*) nutzt *sortir* das Hilfsverb *avoir*."],
					["Elle est sorti son livre.", "Hier steht *son livre* als direktes Objekt → Hilfsverb *avoir*."],
				],
				"Bei *sortir* + direktem Objekt (*son livre*) steht *avoir*, nicht *être*.",
			),
		],
		again: "Text vom Bahnhof (*Elles sont arrivées*) lesen",
		jobs: [
			"Schreib je einen Satz über Linas und Maliks Ankunft und einen gemeinsamen über ihre Abfahrt.",
			"Extra: Berichte in der 3. Person über zwei Schwestern (ankommen, ins Museum gehen, hinausgehen).",
		],
		starts: [
			"Lina est arrivée à",
			"Malik est arrivé à",
			"Ils sont partis à",
		],
		topic: "Passé composé mit être und Angleichung",
		card: "Elles sont arrivées à la gare.",
	},

	{
		id: "f6-1-weekend",
		picture: weekend,
		explore: {
			kind: "beats",
			calls: [
				"1. Bild aufdecken",
				"2. Bild aufdecken",
				"3. Bild aufdecken",
			],
			captions: [
				"Jades Samstag in Reims hat drei Schritte. Decke das erste Bild auf!",
				"*D’abord, je suis allée au marché avec ma sœur.*",
				"*Puis, nous avons acheté des pommes.*",
				"*Ensuite, nous avons préparé une tarte. Délicieuse !*",
			],
		},
		finalLook: "3",
		hook: "Decke Jades Wochenende Bild für Bild auf. Welche Wörter verbinden die drei Schritte?",
		found: "*D’abord, puis, ensuite, enfin* ordnen die Schritte – und jedes Verb behält sein eigenes Hilfsverb (*être* oder *avoir*).",
		pieces: [
			{
				kind: "text",
				title: "Geschichte in vier Verbindern",
				look: "3",
				text: "*D’abord* startet den ersten Schritt, *puis* und *ensuite* führen weiter, *enfin* schließt ab. Ordne erst die Bilder, dann schreibe die Sätze.",
				chips: [
					[c("time", "D’abord,", "1. Schritt"), c("time", "puis,", "danach"), c("time", "ensuite,", "dann"), c("time", "enfin.", "schließlich")],
				],
			},
			{
				kind: "text",
				title: "Être und avoir sauber trennen",
				look: "2",
				text: "In einer Geschichte wechseln die Hilfsverben je nach Verb: *nous sommes allés* / *nous sommes partis* (*être*), aber *nous avons acheté* / *nous avons pris le train* (*avoir*).",
				chips: [
					[c("subject", "Nous"), c("helper", "sommes"), c("verb", "partis.")],
					[c("time", "Puis,"), c("subject", "nous"), c("helper", "avons"), c("verb", "pris"), c("object", "le train.")],
				],
			},
			{
				kind: "text",
				title: "Rahmen einer kurzen E-Mail",
				look: "1",
				text: "Eine freundliche Mail an Freunde beginnt mit *Salut, Emma !* und schließt mit *À bientôt !* und deinem Namen ab.",
				chips: [
					[c("helper", "Salut, Emma !", "Anfang"), c("helper", "À bientôt !", "Schluss")],
				],
			},
		],
		rounds: [
			place(
				"steps",
				"Drei Bilder ordnen",
				"Bring Jades E-Mail in die richtige zeitliche Reihenfolge.",
				[
					["s1", "Anrede", "helper"],
					["s2", "1 · Markt", "time"],
					["s3", "2 · Äpfel", "time"],
					["s4", "3 · Kuchen + Gruß", "time"],
				],
				[
					["Salut, Emma !", "s1", "Die Anrede eröffnet die E-Mail."],
					["D’abord, je suis allée au marché.", "s2", "*D’abord* nennt den ersten Schritt."],
					["Puis, nous avons acheté des pommes.", "s3", "Auf dem Markt kauft ihr Äpfel."],
					["Ensuite, nous avons préparé une tarte. À bientôt !", "s4", "Zuletzt wird der Kuchen gebacken und verabschiedet."],
				],
				"E-Mail-Rahmen und Reihenfolge stimmen perfekt!",
				{ look: "cards" },
			),
			mixer(
				"Être oder avoir im Wechsel",
				"Wähle in jedem Schritt das passende Hilfsverb.",
				["0", "1", "2", "3"],
				[
					[
						"D’abord, je ",
						[
							["suis allée", "Genau: *aller* steht mit *être* (+ *-e* für Jade).", true],
							["ai allé", "*Aller* verwendet *être*, nicht *avoir*."],
						],
						" au marché.",
					],
					[
						"Puis, nous ",
						[
							["avons acheté", "Richtig: *acheter* steht mit *avoir*.", true],
							["sommes acheté", "*Acheter* verwendet *avoir*."],
						],
						" des pommes.",
					],
					[
						"Ensuite, nous ",
						[
							["avons préparé", "Genau: *préparer* steht mit *avoir*.", true],
							["sommes préparés", "*Préparer* verwendet *avoir*."],
						],
						" une tarte.",
					],
				],
				"Hilfsverben und Reihenfolge greifen perfekt ineinander!",
			),
			talk(
				"Rückfrage von Emma",
				"Erzähle Emma kurz von deinem Samstag in Reims.",
				"emma",
				"jade",
				[
					[
						"Salut Jade ! Qu’est-ce que tu as fait samedi ?",
						[
							["D’abord, je suis allée au marché. Puis, nous avons acheté des pommes.", "Klasse: *d’abord* und *puis* mit den richtigen Hilfsverben!", true],
							["À bientôt ! Je vais au marché demain.", "Emma fragt nach dem vergangenen Samstag."],
							["D’abord, j’ai allée au marché.", "*Aller* braucht *être* (*je suis allée*)."],
						],
					],
					[
						"Et ensuite, vous avez préparé un gâteau ?",
						[
							["Oui, nous avons préparé une tarte. Délicieuse ! À bientôt !", "Tolle Antwort mit Meinung und passendem Abschied!", true],
							["Oui, nous sommes préparé une tarte.", "*Préparer* steht mit *avoir* (*nous avons préparé*)."],
							["Salut, Emma !", "*Salut* ist der Anfang, nicht der Schluss."],
						],
					],
				],
				"Miam ! À bientôt, Jade !",
				"Deine Wochenend-Geschichte ist rund!",
				{ look: "3" },
			),
		],
		tips: [
			"Welcher Satz folgt direkt hinter *je suis allée au marché*?",
			"Welches Wort verbindet zwei Schritte als „danach“?",
			"Steht *préparer* mit *avoir* oder mit *être*?",
		],
		slips: [
			"Der Kuchen kam erst danach mit *ensuite*.",
			"Das Schreiben an Emma ist die E-Mail selbst, nicht der Schritt nach dem Markt.",
		],
		extra: reqChoice(
			"p3",
			"Wie schließt du eine freundliche E-Mail mit „Bis bald“ ab?",
			"À bientôt !",
			[
				["D’abord !", "*D’abord* bedeutet „zuerst“ und startet eine Reihe."],
				["Ensuite !", "*Ensuite* bedeutet „danach“, kein Abschiedsgruß."],
			],
			"*À bientôt !* ist ein freundlicher E-Mail-Abschluss.",
			"Schau auf das Ende von Jades Mail an Emma.",
		),
		bonus: [
			bonusType(
				"b1",
				"Welches französische Wort kennzeichnet den allerersten Schritt einer Geschichte?",
				["d’abord", "D’abord"],
				"*D’abord* („zuerst“) eröffnet eine geordnete Erzählung.",
				"Es beginnt mit *d’…* und heißt wörtlich „zuerst“.",
			),
			bonusChoice(
				"b2",
				"In welcher Kombination stimmen beide Hilfsverben und Partizipien?",
				"D’abord, nous sommes partis. Puis, nous avons pris le train.",
				[
					["D’abord, nous avons partis. Puis, nous sommes pris le train.", "*Partir* braucht *être*, *prendre* braucht *avoir*."],
					["D’abord, nous sommes parti. Puis, nous avons prend le train.", "Bei *nous sommes* fehlt *-s* (*partis*), und das Partizip von *prendre* ist *pris*."],
				],
				"*Partir* steht mit *être* + Plural-*-s* (*sommes partis*), *prendre* mit *avoir* + *pris*.",
			),
		],
		again: "E-Mail an Emma (*Un week-end en trois images*) lesen",
		jobs: [
			"Schreib eine kurze E-Mail über einen Montag mit drei Schritten (*d’abord*, *puis*, *À bientôt*).",
			"Extra: Erzähle vier Schritte eines Ausflugs und schließe mit deiner Meinung.",
		],
		starts: [
			"Salut, Emma ! D’abord, je suis",
			"Puis, j’ai",
			"Enfin, nous avons … À bientôt !",
		],
		topic: "Wochenende geordnet erzählen",
		card: "D’abord, nous sommes partis. Puis, nous avons pris le train.",
	},
];
