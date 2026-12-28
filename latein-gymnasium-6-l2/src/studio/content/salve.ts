// Stage 1 (Salve! Lautung, Wortschatz & Brücken — Porta Rōmāna): 5 studio lessons.
import {
	ausspracheScene,
	brueckenL2Scene,
	kontextL2Scene,
	wortbildungL2Scene,
	wortschatzScene,
} from "../scenes/salve";
import type { StudioLesson } from "../types";
import {
	bonusChoice,
	bonusTap,
	bonusType,
	c,
	mixer,
	place,
	reqChoice,
	stones,
	talk,
} from "./make";

export const SALVE: StudioLesson[] = [
	/* ---------- 1. l6-aussprache [ALOUD] ---------- */
	{
		id: "l6-aussprache",
		picture: ausspracheScene,
		finalLook: "2",
		hook: "Klick alle vier Wörter durch und höre, warum die Betonung bei *dominus* nach vorn springt!",
		found: "Zweisilbige Wörter betonen immer vorn (*rosa*); ab drei Silben entscheidet die vorletzte Silbe (Pänultima): lang = vorletzte (*a·mī·cus*), kurz = drittletzte (*do·mi·nus*).",
		explore: {
			kind: "choose",
			options: [
				{
					text: "a·mī·cus",
					say: "Vorletzte Silbe *-mī-* ist lang → du betonst die vorletzte Silbe: *a·MĪ·cus*!",
				},
				{
					text: "do·mi·nus",
					say: "Vorletzte Silbe *-mi-* ist kurz → der Ton springt auf die drittletzte Silbe: *DO·mi·nus*!",
				},
				{
					text: "rē·gī·na",
					say: "Vorletzte Silbe *-gī-* ist lang → betont auf *-gī-*: *rē·GĪ·na*!",
				},
				{
					text: "īn·su·la",
					say: "Vorletzte Silbe *-su-* ist kurz → betont auf der drittletzten Silbe: *ĪN·su·la*!",
				},
			],
		},
		pieces: [
			{
				kind: "text",
				title: "Vokallänge und Zweisilber",
				look: "1",
				text: "Im Lateinischen unterscheidet der Strich über dem Vokal (Makron) lange von kurzen Silben: *ā, ē, ī, ō, ū*. Bei zweisilbigen Wörtern (z. B. *rosa*, *pācem*) liegt die Betonung immer auf der ersten Silbe!",
				chips: [
					[c("nom", "ro·sa", "1. Silbe betont"), c("acc", "pā·cem", "langes ā")],
				],
			},
			{
				kind: "text",
				title: "Die Pänultima-Regel ab drei Silben",
				look: "2",
				text: "Ab drei Silben schaust du auf die vorletzte Silbe (*Pänultima*): Ist sie lang (durch Makron oder zwei Konsonanten), trägt sie den Ton (*a·mī·cus*, *rē·gī·na*, *im·pe·rā·tor*). Ist sie kurz, rutscht der Ton auf die drittletzte Silbe (*do·mi·nus*, *īn·su·la*).",
				chips: [
					[c("verb", "a·mī·cus", "vorletzte betont"), c("nom", "do·mi·nus", "drittletzte betont")],
				],
			},
			{
				kind: "text",
				title: "Klassische Aussprache von c, v und ae",
				look: "3",
				text: "Drei Grundregeln helfen beim Lautlesen: *c* spricht man klassisch immer wie *k* (*Cicerō* ≈ Kikero), *v* weich wie deutsches *w* (*vīlla* = Willa) und *ae* zusammen wie *ai* (*caelum*).",
				chips: [
					[c("nom", "c → k", "Cicerō"), c("abl", "v → w", "vīlla"), c("dat", "ae → ai", "caelum")],
				],
			},
			{
				kind: "recite",
				title: "Laut lesen",
				text: "Hör dir die Sätze vom Forum an und lies sie danach laut vor.",
			},
		],
		rounds: [
			place(
				"boxes",
				"Vorletzte oder drittletzte Silbe?",
				"Sortiere die sechs dreisilbigen Wörter nach der Pänultima-Regel.",
				[
					["vor", "Vorletzte Silbe betont (lang)", "verb"],
					["dritt", "Drittletzte Silbe betont (kurz)", "nom"],
				],
				[
					["a·mī·cus", "vor", "*-mī-* ist lang → vorletzte Silbe."],
					["rē·gī·na", "vor", "*-gī-* ist lang → vorletzte Silbe."],
					["im·pe·rā·tor", "vor", "*-rā-* ist lang → vorletzte Silbe."],
					["do·mi·nus", "dritt", "*-mi-* ist kurz → drittletzte Silbe."],
					["īn·su·la", "dritt", "*-su-* ist kurz → drittletzte Silbe."],
					["po·pu·lus", "dritt", "*-pu-* ist kurz → drittletzte Silbe."],
				],
				"Die Pänultima-Regel sitzt sicher!",
			),
			mixer(
				"Klassisch richtig aussprechen",
				"Wähle dreimal die klassische Aussprache.",
				["0", "1", "2", "3"],
				[
					[
						"Wie spricht man *v* in *vīlla* klassisch aus?",
						[
							["~wie w (Willa)", "Richtig: klassisches *v* klingt wie deutsches *w*.", true],
							["~wie f (Filla)", "Das wäre deutsches *v* in „Vogel“; im Lateinischen klingt *v* wie *w*."],
						],
					],
					[
						"Wie klingt *c* in *amīce* klassisch?",
						[
							["~wie k (amīke)", "Genau: klassisches *c* klingt vor jedem Vokal wie *k*.", true],
							["~wie z (amīze)", "Klassisch wird *c* auch vor *e* und *i* wie *k* gesprochen."],
						],
					],
					[
						"Wo liegt der Ton im zweisilbigen Wort *salvē*?",
						[
							["~auf der ersten Silbe (sal-)", "Richtig: jeder Zweisilber betont die erste Silbe.", true],
							["~auf der letzten Silbe (-vē)", "Im Lateinischen trägt die Endsilbe bei Zweisilbern nie den Hauptton."],
						],
					],
				],
				"Aussprache und Betonung sicher getroffen!",
			),
			talk(
				"Begrüßung am Stadttor",
				"Iulia und Quintus üben die Aussprache. Wähle dreimal richtig.",
				"iulia",
				"quintus",
				[
					[
						"~Wie entscheidest du bei einem dreisilbigen Wort, welche Silbe betont wird?",
						[
							["~Ich prüfe die vorletzte Silbe: lang = vorletzte, kurz = drittletzte.", "Genau das ist die Pänultima-Regel.", true],
							["~Ich betone immer die allerletzte Silbe.", "Die letzte Silbe trägt im Lateinischen bei Mehrsilbern nicht den Ton."],
						],
					],
					[
						"~Warum betonen wir *īn·su·la* auf der ersten Silbe?",
						[
							["~Weil das u in der vorletzten Silbe -su- kurz ist.", "Richtig: kurze Pänultima schiebt den Ton nach vorn.", true],
							["~Weil das Wort mit dem Buchstaben i beginnt.", "Entscheidend ist allein die Länge der vorletzten Silbe."],
						],
					],
					[
						"~Und wie sprechen wir „ae“ in *Rōmae* klassisch aus?",
						[
							["~Zusammen als Doppellaut ai.", "Richtig – genau wie in *caelum*.", true],
							["~Getrennt als a und e.", "*ae* verschmilzt klassisch zum Doppellaut *ai*."],
						],
					],
				],
				"~Jetzt können wir den Text klar und sicher vorlesen.",
				"Alle drei Fragen gelöst!",
			),
		],
		tips: [
			"Prüfe das *i* in *do·mi·nus*: Es ist kurz.",
			"Die vorletzte Silbe trägt ein Makron (*-mī-*).",
			"Sprich *vīlla* wie das deutsche Wort „Villa“.",
		],
		slips: [
			"*-mi-* ist kurz, daher wandert die Betonung eine Silbe nach vorn.",
			"Die Endsilbe *-nus* wird bei dreisilbigen Wörtern nicht betont.",
		],
		extra: reqChoice(
			"p3",
			"Wie lauten *c*, *v* und *ae* in der klassischen Aussprache (z. B. *Cicerō, vīlla, caelum*)?",
			"~c wie k, v wie w, ae wie ai",
			[
				["~c wie z, v wie f und ae wie ä", "Das entspricht späterer Aussprache, nicht der klassischen Lautung."],
				["~c wie sch, v stumm und ae getrennt als a-e", "Klassisch spricht man *c* immer als *k*, *v* als *w* und *ae* als *ai*."],
			],
			"Genau: Klassisch erklingen *c* als *k* (*Kikero*), *v* als *w* (*Willa*) und *ae* als *ai* (*kailum*).",
			"Denke an *Cicerō, vīlla, caelum* aus Schritt 2.",
		),
		bonus: [
			bonusChoice(
				"b1",
				"Warum wird *im·pe·rā·tor* anders betont als *īn·su·la*?",
				"~-rā- ist lang (vorletzte); -su- ist kurz (drittletzte).",
				[
					["~im·pe·rā·tor hat vier Silben und betont deshalb immer ganz hinten.", "Auch bei vier Silben gilt die Pänultima-Regel (vorletzte vs. drittletzte Silbe)."],
					["~īn·su·la endet auf -a und betont deshalb automatisch immer die mittlere Silbe.", "Nicht die Endung -a, sondern das kurze -su- schiebt den Ton auf *īn-*."],
				],
				"Genau: Bei *im·pe·rā·tor* ist die vorletzte Silbe *-rā-* lang, bei *īn·su·la* ist *-su-* kurz → *ĪN·su·la*.",
			),
			bonusType(
				"b2",
				"Bei *rē·gī·na* (langes *ī*) fällt der Ton genau auf eine Silbe — tippe diese zwei Buchstaben ein:",
				["gi", "gī", "-gi-", "-gī-"],
				"Richtig: *-gī-* ist als vorletzte Silbe lang und trägt daher den Ton (*rē·GĪ·na*).",
				"Schau auf die vorletzte Silbe mit Makron.",
			),
		],
		again: "Vorlesetext noch einmal öffnen",
		jobs: [
			"Lies den Text laut und begründe die Betonung von *amīce*, *dominus* und *rēgīna*",
			"Erkläre *īn·su·la* vs. *im·pe·rā·tor* und gib zwei Tipps zu *c* und *ae*",
		],
		starts: [
			"~amīce: vorletzte Silbe (-mī-), weil …",
			"~dominus: drittletzte Silbe (do-), weil …",
		],
		topic: "Pänultima-Regel & Aussprache",
		card: ["Salvē, amīce!", "Sei gegrüßt, Freund!"],
	},

	/* ---------- 2. l6-wortschatz-system ---------- */
	{
		id: "l6-wortschatz-system",
		picture: wortschatzScene,
		finalLook: "am duc stadt rel",
		hook: "Tippe alle vier Gruppen auf den zwei Steintafeln an – was trennt eine Wortfamilie von einem Sachfeld?",
		found: "Eine Wortfamilie teilt dieselbe Wortwurzel (*am-*: *amāre, amor, amīcus*); ein Sachfeld sammelt Wörter zu einem Thema (*templum, deus, ōrāre*).",
		explore: {
			kind: "finds",
			spots: [
				{ id: "am", x: 204, y: 158, r: 92, label: "am-", ask: "Wortfamilie am-", answer: "*amāre, amor, amīcus, amīcitia*" },
				{ id: "duc", x: 204, y: 298, r: 92, label: "dūc-", ask: "Wortfamilie dūc-", answer: "*dūcere* (führen) → *dux* (Anführer)" },
				{ id: "stadt", x: 596, y: 158, r: 92, label: "Stadt", ask: "Sachfeld Forum & Stadt", answer: "*urbs, forum, cīvis, clāmāre*" },
				{ id: "rel", x: 596, y: 298, r: 92, label: "Religion", ask: "Sachfeld Religion", answer: "*templum, deus, ōrāre*" },
			],
		},
		pieces: [
			{
				kind: "text",
				title: "Drei Angaben zu jedem Substantiv",
				look: "stadt",
				text: "Lerne jedes lateinische Substantiv von Anfang an als Dreierpack: Nominativ Singular, Genitiv Singular und Genus (z. B. *urbs, urbis f.* oder *forum, forī n.*). Der Genitiv zeigt die Deklination und den Stamm.",
				chips: [
					[c("nom", "urbs", "Nom. Sg."), c("gen", "urbis", "Gen. Sg."), c("dat", "f.", "Genus")],
				],
			},
			{
				kind: "text",
				title: "Wortfamilie: gleiche Wortwurzel",
				look: "am duc",
				text: "Alle Wörter mit derselben lateinischen Wurzel bilden eine Wortfamilie – auch über verschiedene Wortarten hinweg: *amāre* (Verb), *amor* (Substantiv), *amīcus*, *amīcitia*; oder *dūcere* → *dux*.",
				chips: [
					[c("verb", "amāre", "Verb"), c("nom", "amor", "Subst."), c("acc", "amīcus", "Freund")],
				],
			},
			{
				kind: "text",
				title: "Sachfeld: gleiches Thema",
				look: "rel",
				text: "Wörter mit ganz verschiedenen Wurzeln, die aber zu einem gemeinsamen Thema gehören, bilden ein Sachfeld: *templum, deus, ōrāre* (Religion) oder *urbs, forum, cīvis* (Stadt).",
				chips: [
					[c("nom", "templum"), c("gen", "deus"), c("verb", "ōrāre", "Sachfeld Religion")],
				],
			},
		],
		rounds: [
			place(
				"boxes",
				"Substantiv oder Verb?",
				"Ordne die sechs Vokabeln aus dem Material ihrer Wortart zu.",
				[
					["nomen", "Substantiv (Nomen)", "nom"],
					["verb", "Verb (Tätigkeitswort)", "verb"],
				],
				[
					["urbs, urbis f.", "nomen", "Substantiv (die Stadt)."],
					["forum, forī n.", "nomen", "Substantiv (der Marktplatz)."],
					["amor, amōris m.", "nomen", "Substantiv (die Liebe)."],
					["clāmāre", "verb", "Verb auf *-āre* (rufen/schreien)."],
					["vidēre", "verb", "Verb auf *-ēre* (sehen)."],
					["ōrāre", "verb", "Verb auf *-āre* (bitten/beten)."],
				],
				"Wortarten sicher unterschieden!",
			),
			place(
				"boxes",
				"Wortfamilie oder Sachfeld?",
				"Entscheide bei jedem Paar: gleiche Wurzel oder gemeinsames Thema?",
				[
					["fam", "Wortfamilie (gleiche Wurzel)", "nom"],
					["sach", "Sachfeld (gleiches Thema)", "verb"],
				],
				[
					["amāre · amor · amīcus", "fam", "Alle teilen die Wurzel *am-*."],
					["dūcere · dux", "fam", "Beide teilen die Wurzel *dūc-*."],
					["lēx · lēgāre", "fam", "Gleiche Wurzel *lēg-*."],
					["templum · deus · ōrāre", "sach", "Verschiedene Wurzeln, Thema Religion."],
					["urbs · forum · cīvis", "sach", "Verschiedene Wurzeln, Thema Stadt."],
					["gladius · bellum · mīles", "sach", "Verschiedene Wurzeln, Thema Krieg."],
				],
				"Wortfamilie und Sachfeld sauber getrennt!",
			),
			mixer(
				"Vokabeleinträge richtig lesen",
				"Prüfe dreimal, was im Vokabelverzeichnis steht.",
				["0", "stadt", "am", "rel"],
				[
					[
						"Was steht im Eintrag *templum, templī n.* an zweiter Stelle?",
						[
							["~der Genitiv Singular (templī)", "Genau: Er zeigt die o-Deklination.", true],
							["~der Nominativ Plural", "Die zweite Angabe ist immer der Genitiv Singular."],
						],
					],
					[
						"Welches Substantiv gehört zur Wortfamilie *am-*?",
						[
							["amīcitia", "Richtig: *amīcitia* (Freundschaft) hat die Wurzel *am-*.", true],
							["forum", "*forum* hat eine ganz andere Wurzel."],
						],
					],
					[
						"Warum reicht es nicht, nur *urbs = Stadt* zu lernen?",
						[
							["~Ohne Genitiv urbis und Genus f. fehlen Stamm und Deklination.", "Genau: Nur der Dreierpack macht dich sicher.", true],
							["~Weil man im Lateinischen keine Substantive dekliniert.", "Gerade weil Substantive dekliniert werden, brauchst du Genitiv und Genus."],
						],
					],
				],
				"Du lernst Vokabeln jetzt systematisch!",
			),
		],
		tips: [
			"Ohne Genitiv und Geschlecht kannst du kein Substantiv sicher deklinieren.",
			"Woran denkst du bei *templum* (Tempel), *deus* (Gott) und *ōrāre* (beten)?",
			"Achte auf den gleichen Wortanfang wie bei *dūcere*.",
		],
		slips: [
			"Ohne Genitiv und Genus weißt du weder Stamm noch Deklination.",
			"Substantive haben keine Konjugation – das gibt es nur bei Verben.",
		],
		extra: reqChoice(
			"p3",
			"Was verbindet alle Wörter einer lateinischen Wortfamilie (z. B. *amāre, amor, amīcus*)?",
			"~dieselbe Wortwurzel",
			[
				["~dass sie alle immer zur selben Wortart und Deklination gehören", "Eine Wortfamilie umfasst Verben, Substantive und Adjektive zugleich."],
				["~dass sie alle denselben Endbuchstaben im Nominativ tragen", "Entscheidend ist der gemeinsame Wortstamm (Wurzel), nicht die Endung."],
			],
			"Richtig: Alle Wörter einer Wortfamilie teilen dieselbe Wortwurzel (z. B. *am-*).",
			"Schau auf die ersten Buchstaben von *amāre, amor, amīcus*.",
		),
		bonus: [
			bonusTap(
				"b1",
				"Tippe genau die drei Wörter an, die zur Wortfamilie von *amāre* (Wurzel *am-*) gehören.",
				["amor", "templum", "amīcus", "cīvis", "amīcitia"],
				[0, 2, 4],
				"Richtig: *amor*, *amīcus* und *amīcitia* teilen alle die Wurzel *am-*.",
				"Suche die drei Wörter mit derselben Anfangswurzel wie *amāre*.",
			),
			bonusChoice(
				"b2",
				"Welches der folgenden Wörter gehört nicht zur Wortfamilie *cīvis* (Bürger), sondern nur ins Sachfeld „Stadt“?",
				"forum",
				[
					["cīvitās (Bürgerschaft)", "*cīvitās* stammt direkt von *cīvis* ab."],
					["cīvīlis (bürgerlich)", "*cīvīlis* gehört ebenfalls zur Wurzel *cīv-*."],
				],
				"Genau: *forum* teilt das Thema „Stadt“ (Sachfeld), hat aber eine andere Wurzel als *cīvis*.",
			),
		],
		again: "Wortschatz-Material noch einmal öffnen",
		jobs: [
			"Ordne die sechs Vokabeln nach Wortart und erkläre die Wortfamilie *am-*",
			"Erstelle eine eigene Mini-Wortfamilie zu *bellum* oder *lēx* mit Lernstrategie",
		],
		starts: [
			"~Substantive: urbs, …",
			"~Verben: clāmāre, …",
		],
		topic: "Wortarten, Wortfamilie & Sachfeld",
		card: ["Amīcus amōrem et amīcitiam colit.", "Der Freund pflegt Liebe und Freundschaft."],
	},

	/* ---------- 3. l6-kontext-wendungen ---------- */
	{
		id: "l6-kontext-wendungen",
		picture: kontextL2Scene,
		finalLook: "3",
		hook: "Klick alle vier Sätze am Tempel an – wie wechselt die Bedeutung von *petere* und festen Wendungen?",
		found: "Subjekt und Objekt bestimmen den Sinn: *Cīvēs urbem petunt* = suchen auf; *Hostēs urbem petunt* = greifen an; *grātiās agere* = danken; *in animō habēre* = vorhaben.",
		explore: {
			kind: "choose",
			options: [
				{
					text: "Cīvēs templum petunt.",
					say: "Friedliche Bürger + Tempel → „Die Bürger suchen den Tempel auf.“",
				},
				{
					text: "Hostēs urbem petunt.",
					say: "Feinde (*hostēs*) + Stadt → „Die Feinde greifen die Stadt an.“",
				},
				{
					text: "deīs grātiās agunt",
					say: "Feste Wendung: *grātiās agere* heißt nicht „Dank treiben“, sondern „danken“!",
				},
				{
					text: "in animō habent",
					say: "Übertragene Wendung: *in animō habēre* = „vorhaben / beabsichtigen“!",
				},
			],
		},
		pieces: [
			{
				kind: "text",
				title: "Ein Verb, mehrere Bedeutungen: petere",
				look: "2",
				text: "Viele lateinische Wörter sind mehrdeutig. Bei *petere* (Kern: „auf etwas losgehen“) zeigt erst der Kontext aus Subjekt und Objekt das richtige deutsche Wort: *Cīvēs urbem petunt* = die Bürger suchen die Stadt auf; *Hostēs urbem petunt* = die Feinde greifen die Stadt an.",
				chips: [
					[c("nom", "Cīvēs … petunt", "aufsuchen"), c("verb", "Hostēs … petunt", "angreifen")],
				],
			},
			{
				kind: "text",
				title: "Feste Wendungen flüssig übersetzen",
				look: "3",
				text: "Feste Wortgruppen übersetzt du nie hölzern Wort für Wort, sondern als ganzes deutsches Verb: *grātiās agere* = „danken“, *in animō habēre* = „vorhaben / beabsichtigen“.",
				chips: [
					[c("gen", "grātiās agere", "danken"), c("dat", "in animō habēre", "vorhaben")],
				],
			},
			{
				kind: "text",
				title: "Weitere wichtige Wendungen",
				look: "4",
				text: "Dasselbe gilt für *iter facere* (nicht „einen Weg machen“, sondern „marschieren / reisen“) und *rēs pūblica* (nicht „öffentliche Sache“, sondern „Staat / Republik“).",
				chips: [
					[c("abl", "iter facere", "reisen / marschieren"), c("nom", "rēs pūblica", "Staat / Republik")],
				],
			},
		],
		rounds: [
			place(
				"rows",
				"Wendung und gutes Deutsch verbinden",
				"Ordne jeder lateinischen Wendung die passende deutsche Übersetzung zu.",
				[
					["dank", "danken", "gen"],
					["plan", "vorhaben / beabsichtigen", "dat"],
					["reise", "marschieren / reisen", "abl"],
					["staat", "Staat / Republik", "nom"],
				],
				[
					["grātiās agere", "dank", "*grātiās agere* heißt im Deutschen einfach „danken“."],
					["in animō habēre", "plan", "Wörtlich „im Sinn haben“ → „vorhaben“."],
					["iter facere", "reise", "Wörtlich „einen Weg machen“ → „reisen / marschieren“."],
					["rēs pūblica", "staat", "Fester politischer Begriff: „Staat / Republik“."],
				],
				"Alle vier Wendungen natürlich übertragen!",
			),
			mixer(
				"Kontextweiche bei petere",
				"Entscheide dreimal nach Subjekt und Situation.",
				["0", "1", "2", "3"],
				[
					[
						"*Cīvēs templum petunt.* (Friedensfest):",
						[
							["~Die Bürger suchen den Tempel auf.", "Richtig: Bürger gehen friedlich zum Tempel.", true],
							["~Die Bürger greifen den Tempel an.", "Im friedlichen Kontext suchen Bürger den Tempel auf."],
						],
					],
					[
						"*Hostēs urbem petunt.* (Kriegszug):",
						[
							["~Die Feinde greifen die Stadt an.", "Genau: Mit *hostēs* heißt *petere* „angreifen“.", true],
							["~Die Feinde bitten die Stadt um Rat.", "Feinde greifen eine Stadt an."],
						],
					],
					[
						"*Senātōrēs in animō habent pācem servāre.*",
						[
							["~Die Senatoren haben vor, den Frieden zu bewahren.", "Treffer: *in animō habēre* = vorhaben.", true],
							["~Die Senatoren tragen den Frieden im Herzen.", "Als feste Wendung heißt *in animō habēre* „vorhaben“."],
						],
					],
				],
				"Kontext sicher gedeutet!",
			),
			talk(
				"Übersetzungs-Check am Forum",
				"Iulia prüft Quintus’ Übersetzungen. Wähle dreimal gutes Deutsch.",
				"iulia",
				"quintus",
				[
					[
						"~Wie übersetzt du „Rōmānī deīs grātiās agunt“ ohne hölzernes Deutsch?",
						[
							["~Die Römer danken den Göttern.", "Genau so klingt es natürlich.", true],
							["~Die Römer treiben den Göttern Dänke.", "Wort-für-Wort ergibt kein gutes Deutsch."],
						],
					],
					[
						"~Woran erkennst du bei *petunt*, ob „aufsuchen“ oder „angreifen“ passt?",
						[
							["~Am Subjekt (cīvēs vs. hostēs) und am Zusammenhang.", "Genau: Erst der Kontext entscheidet.", true],
							["~An der Endung -unt am Verb.", "Die Endung zeigt nur 3. Pl. Präsens, nicht die Bedeutung."],
						],
					],
					[
						"~Und was bedeutet „rēs pūblica“ im Satz?",
						[
							["~Der Staat oder die Republik.", "Richtig!", true],
							["~Ein privates Haus auf dem Land.", "Das Gegenteil: *pūblica* heißt öffentlich/staatlich."],
						],
					],
				],
				"~Gutes Deutsch liest sich sofort klarer.",
				"Alle drei Fragen gelöst!",
			),
		],
		tips: [
			"Achte auf die handelnden Personen: *cīvēs* (friedliche Bürger).",
			"*grātiae* = Dank; als ein deutsches Verb: …",
			"Wörtlich „im Sinn haben“ – welches deutsche Verb passt?",
		],
		slips: [
			"Bürger greifen in einer friedlichen Szene nicht ihren eigenen Tempel an.",
			"*petere* heißt niemals „abbauen“.",
		],
		extra: reqChoice(
			"p3",
			"Wie unterscheidet sich *Cīvēs urbem petunt* von *Hostēs urbem petunt*?",
			"~Bürger suchen die Stadt auf; Feinde greifen sie an.",
			[
				["~Bürger greifen die Stadt an; Feinde bauen sie friedlich wieder auf.", "Genau andersherum: *hostēs* sind Feinde."],
				["~Beide Sätze bedeuten genau dasselbe, weil das Verb petunt identisch ist.", "Mehrdeutige Verben wechseln ihre Bedeutung je nach Subjekt und Kontext."],
			],
			"Genau: *Cīvēs urbem petunt* = suchen die Stadt auf; *Hostēs urbem petunt* = greifen die Stadt an.",
			"Vergleiche die Subjekte *cīvēs* und *hostēs*.",
		),
		bonus: [
			bonusChoice(
				"b1",
				"Welche Übersetzung trifft *Mīlitēs iter faciunt* am natürlichsten?",
				"~Die Soldaten marschieren.",
				[
					["~Die Soldaten bauen eine lange gepflasterte Straße aus Stein.", "*iter facere* ist eine feste Wendung („reisen / marschieren“), kein Straßenbau."],
					["~Die Soldaten beenden sofort den Krieg vor den Stadttoren.", "*iter* heißt Weg/Marsch, nicht Krieg."],
				],
				"Richtig: *iter facere* bedeutet als feste Wendung „marschieren / reisen“.",
			),
			bonusType(
				"b2",
				"Wie übersetzt man die feste Wortgruppe *rēs pūblica* mit einem deutschen Wort?",
				["staat", "republik", "der staat", "die republik"],
				"Richtig: *rēs pūblica* = Staat / Republik.",
				"Aus *rēs pūblica* stammt auch unser deutsches Lehnwort für eine Staatsform ohne König.",
			),
		],
		again: "Kontext-Sätze noch einmal öffnen",
		jobs: [
			"Übersetze die drei Sätze und erkläre die beiden Bedeutungen von *petunt*",
			"Vergleiche wörtliche und gute Übersetzung bei *iter facere* und *rēs pūblica*",
		],
		starts: [
			"~1. Die Bürger suchen …, die Feinde …",
			"~2. Die Römer danken …",
		],
		topic: "Kontext & feste Wendungen",
		card: ["Rōmānī deīs grātiās agunt.", "Die Römer danken den Göttern."],
	},

	/* ---------- 4. l6-wortbildung ---------- */
	{
		id: "l6-wortbildung",
		picture: wortbildungL2Scene,
		finalLook: "w3",
		hook: "Wähle das Suffix *-tās* hinter *līber* und sieh, wie aus einem Adjektiv ein neues Nomen entsteht!",
		found: "Präfixe steuern die Richtung (*re-* zurück, *ē-* heraus, *in-* hinein); Suffixe zeigen die Wortart (*-tās* Eigenschaftsnomen, *-or* handelnde Person).",
		explore: {
			kind: "tune",
			controls: [
				{ id: "w", label: "Baustein", stops: ["re- + dūcere", "ē- + dūcere", "in- + dūcere", "līber + -tās", "vict- + -or"] },
			],
			start: [0],
			read: ([w]) =>
				[
					"*redūcere* = *re-* (zurück) + *dūcere* (führen) → zurückführen.",
					"*ēdūcere* = *ē-* (heraus) + *dūcere* (führen) → herausführen.",
					"*indūcere* = *in-* (hinein) + *dūcere* (führen) → hineinführen.",
					"*lībertās* = *līber* (frei) + *-tās* (-heit) → Freiheit (Substantiv, f.).",
					"*victor* = *vict-* (siegen) + *-or* (-er) → Sieger (Person, m.).",
				][w],
			goal: ([w]) => w === 3,
		},
		pieces: [
			{
				kind: "text",
				title: "Präfixe geben die Richtung an",
				look: "w0",
				text: "Ein Präfix (Vorsilbe) vor einem Verb ändert die Richtung: *re-* = zurück/wieder (*redūcere* = zurückführen), *ē-/ex-* = heraus (*ēdūcere* = herausführen), *in-* = hinein/be- (*indūcere*, *incolere* = bewohnen).",
				chips: [
					[c("nom", "re-", "zurück"), c("abl", "ē- / ex-", "heraus"), c("dat", "in-", "hinein / be-")],
				],
			},
			{
				kind: "text",
				title: "Suffixe bestimmen die Wortart",
				look: "w3",
				text: "Ein Suffix (Nachsilbe) macht aus bekannten Stämmen neue Substantive: *-tās, -tātis f.* entspricht „-heit/-keit“ (*līber* → *lībertās* = Freiheit, *cīvis* → *cīvitās* = Bürgerschaft/Staat); *-or, -ōris m.* nennt die handelnde Person (*vincere* → *victor* = Sieger).",
				chips: [
					[c("gen", "lībertās", "Freiheit"), c("verb", "victor", "Sieger")],
				],
			},
			{
				kind: "text",
				title: "Unbekannte Wörter im Satz knacken",
				look: "w2",
				text: "Im Satz hilft die Kombination aus Wortbildung + Kontext: *Graecī multās īnsulās incolunt* → *in-* (in/be-) + *colere* (pflegen/bebauen) + Inseln → „bewohnen“!",
				chips: [
					[c("dat", "in- + colere", "incolunt = bewohnen")],
				],
			},
		],
		rounds: [
			stones(
				"Wörter aus Bausteinen zusammensetzen",
				"Setze das passende Präfix oder Suffix an. Ein Stein bleibt übrig.",
				[
					["zurückführen (*dūcere*)", "re", "dūcere", "redūcere", "nom", "*re-* = zurück."],
					["herausführen (*dūcere*)", "ē", "dūcere", "ēdūcere", "abl", "*ē-* = heraus."],
					["Freiheit (*līber*)", "līber", "-tās", "lībertās", "gen", "*-tās* entspricht „-heit“."],
					["Sieger (*vict-*)", "vict", "-or", "victor", "verb", "*-or* nennt die handelnde Person."],
				],
				"Alle vier Wortbildungen richtig gebaut!",
				[["-um", "*-um* ist eine Kasusendung, kein Wortbildungs-Suffix."]],
			),
			place(
				"rows",
				"Komposita erschließen",
				"Verbinde jedes neue Wort mit seiner erschlossenen Bedeutung.",
				[
					["zurueck", "zurückführen", "nom"],
					["heraus", "herausführen", "abl"],
					["bewohn", "bewohnen", "dat"],
					["staat", "Bürgerschaft / Staat", "gen"],
				],
				[
					["redūcere", "zurueck", "*re-* (zurück) + *dūcere* (führen)."],
					["ēdūcere", "heraus", "*ē-* (heraus) + *dūcere* (führen)."],
					["incolere", "bewohn", "*in-* + *colere* (bebauen) → bewohnen."],
					["cīvitās", "staat", "*cīvis* (Bürger) + *-tās* → Bürgerschaft/Staat."],
				],
				"Alle vier Wörter treffend erschlossen!",
			),
			mixer(
				"Präfix oder Suffix?",
				"Entscheide dreimal genau nach der Bauweise.",
				["w0", "w1", "w3", "w4"],
				[
					[
						"Was bewirkt *re-* vor einem Verb wie *redūcere*?",
						[
							["~Es gibt die Richtung „zurück / wieder“ an.", "Genau!", true],
							["~Es macht das Verb zu einem weiblichen Nomen.", "Die Wortart ändert ein Suffix wie *-tās*, nicht das Präfix *re-*."],
						],
					],
					[
						"Welche Wortart entsteht durch das Suffix *-tās* (*lībertās*)?",
						[
							["~ein weibliches Substantiv (Eigenschaft)", "Richtig: *-tās, -tātis f.* entspricht „-heit/-keit“.", true],
							["~ein Verb im Infinitiv", "Verben enden im Infinitiv auf *-re*, nicht auf *-tās*."],
						],
					],
					[
						"Wofür steht *-or* in *victor* (zu *vincere*)?",
						[
							["~für die handelnde Person (Sieger)", "Treffer: genau wie *scrīptor* (Schreiber).", true],
							["~für die Richtung „heraus“", "„heraus“ ist das Präfix *ē-/ex-*."],
						],
					],
				],
				"Präfixe und Suffixe sicher unterschieden!",
			),
		],
		tips: [
			"*re-* = zurück, *dūcere* = führen.",
			"*līber* (frei) + *-tās* (-heit) = …",
			"*ē-* / *ex-* bedeutet „heraus“.",
		],
		slips: [
			"„wegführen“ wäre *abdūcere*, nicht *re-dūcere*.",
			"*dūcere* bedeutet „führen“, nicht „laufen“.",
		],
		extra: reqChoice(
			"p3",
			"Was bewirkt das Präfix *re-* vor einem lateinischen Verb wie *redūcere*?",
			"~„zurück“ oder „wieder“ (zurückführen)",
			[
				["~Es wandelt das Verb immer in eine weibliche Eigenschaft um.", "Wortarten wechseln Suffixe wie *-tās*, nicht Präfixe."],
				["~Es bedeutet immer „aus dem Haus hinaus“ wie das Präfix ex-.", "„heraus“ ist *ē-/ex-*; *re-* heißt „zurück / wieder“."],
			],
			"Richtig: *re-* bedeutet „zurück“ oder „wieder“ (*redūcere* = zurückführen).",
			"Denke an deutsche Fremdwörter wie „rekonstruieren“ oder „Retour“.",
		),
		bonus: [
			bonusChoice(
				"b1",
				"Erschließe *incolunt* in *Graecī multās īnsulās incolunt* (*in-* + *colere* = pflegen/bebauen):",
				"~bewohnen",
				[
					["~verlassen eilig über das Meer", "*in-* zeigt hinein/auf etwas, nicht weg."],
					["~zerstören durch Feuer", "*colere* bedeutet pflegen/bebauen, nicht zerstören."],
				],
				"Genau: *in-* + *colere* (bebauen) + Inseln → „Die Griechen bewohnen viele Inseln“.",
			),
			bonusType(
				"b2",
				"Welches lateinische Substantiv entsteht aus *cīvis* (Bürger) + Suffix *-tās* („Bürgerschaft / Staat“)?",
				["cīvitās", "civitas"],
				"Richtig: *cīvitās, cīvitātis f.* (Bürgerschaft / Staat).",
				"Stamm *cīvi-* + Suffix *-tās*.",
			),
		],
		again: "Wortbildungs-Beispiele noch einmal öffnen",
		jobs: [
			"Zerlege *redūcere*, *lībertās* und *victor* in ihre Bestandteile",
			"Erschließe *incolere* im Satz *Graecī multās īnsulās incolunt*",
		],
		starts: [
			"~redūcere = re- (zurück) + …",
			"~lībertās = līber + …",
		],
		topic: "Präfixe, Suffixe & Erschließen",
		card: ["Lībertās et cīvitās", "Freiheit und Bürgerschaft (Staat)"],
	},

	/* ---------- 5. l6-sprachbruecken ---------- */
	{
		id: "l6-sprachbruecken",
		picture: brueckenL2Scene,
		finalLook: "3",
		hook: "Klick alle vier Brückensteine an und verfolge, wie Latein im Deutschen, Englischen und Romanischen weiterlebt!",
		found: "Lateinische Wörter leben in deutschen Fremdwörtern (*Aquarium*), im Englischen (*liberty, navy*) und in den romanischen Sprachen (*père, acqua, agua*) weiter.",
		explore: {
			kind: "choose",
			options: [
				{
					text: "pater",
					say: "*pater* → dt. *Pater*, engl. *paternal*, frz. *père*, it./sp. *padre*.",
				},
				{
					text: "nāvis",
					say: "*nāvis* → dt. *Navigation*, engl. *navy*, frz. *navire*, it. *nave*.",
				},
				{
					text: "aqua",
					say: "*aqua* → dt. *Aquädukt/Aquarium*, engl. *aquatic*, frz. *eau*, it. *acqua*, sp. *agua*.",
				},
				{
					text: "lībertās",
					say: "*lībertās* → engl. *liberty*, frz. *liberté* (dt. Freiheit).",
				},
			],
		},
		pieces: [
			{
				kind: "text",
				title: "Latein als Muttersprache der romanischen Sprachen",
				look: "3",
				text: "Französisch, Italienisch und Spanisch entstanden aus dem gesprochenen Latein. Darum erkennst du ganze Wortfamilien wieder: *aqua* → dt. *Aquädukt / Aquarium*, engl. *aquatic*, frz. *eau*, it. *acqua*, sp. *agua*!",
				chips: [
					[c("nom", "aqua"), c("verb", "~Aquarium / aquatic"), c("dat", "~eau · acqua · agua")],
				],
			},
			{
				kind: "text",
				title: "Brücke ins Englische und Deutsche",
				look: "2",
				text: "Auch über die Hälfte des englischen Wortschatzes trägt lateinische Wurzeln: *nāvis* → *Navigation / navy / navire*, *pater* → *Pater / paternal / père / padre*, *lībertās* → *liberty / liberté*.",
				chips: [
					[c("nom", "nāvis"), c("abl", "~Navigation · navy · navire")],
				],
			},
			{
				kind: "text",
				title: "Lateinische Abkürzungen im Alltag",
				look: "0",
				text: "Bis heute begegnen dir lateinische Kürzel: *S.P.Q.R.* (*Senātus Populusque Rōmānus* = Senat und Volk von Rom), etc. (*et cētera* = und das Übrige), a. Chr. n. (*ante Chrīstum nātum* = vor Christus) und p. Chr. n. (*post Chrīstum nātum* = nach Christus).",
				chips: [
					[c("nom", "S.P.Q.R.", "Senat & Volk Roms"), c("gen", "etc.", "et cētera"), c("abl", "a./p. Chr. n.", "vor/nach Chr.")],
				],
			},
		],
		rounds: [
			place(
				"rows",
				"Lateinische Wurzeln wiederfinden",
				"Ordne jeder europäischen Wortgruppe ihr lateinisches Ursprungswort zu.",
				[
					["pater", "pater (Vater)", "nom"],
					["navis", "nāvis (Schiff)", "abl"],
					["aqua", "aqua (Wasser)", "gen"],
					["libertas", "lībertās (Freiheit)", "dat"],
				],
				[
					["~Pater · paternal · père · padre", "pater", "Alle stammen von *pater*."],
					["~Navigation · navy · navire", "navis", "Alle stammen von *nāvis*."],
					["~Aquarium · aquatic · acqua · agua", "aqua", "Alle stammen von *aqua*."],
					["~liberty · liberté", "libertas", "Beide stammen von *lībertās*."],
				],
				"Alle vier Sprachbrücken sicher verknüpft!",
			),
			place(
				"boxes",
				"Abkürzungen richtig auflösen",
				"Sortiere die vier Kürzel zur passenden Bedeutungsgruppe.",
				[
					["staat", "Staat & Aufzählung", "nom"],
					["zeit", "Zeitrechnung", "verb"],
				],
				[
					["~*S.P.Q.R.* (Senat und Volk von Rom)", "staat", "Hoheitszeichen der römischen Republik."],
					["~*etc.* (*et cētera* = und das Übrige)", "staat", "Kürzt Aufzählungen ab."],
					["~*a. Chr. n.* (vor Christus)", "zeit", "*ante Chrīstum nātum*."],
					["~*p. Chr. n.* (nach Christus)", "zeit", "*post Chrīstum nātum*."],
				],
				"Alle vier Kürzel klar eingeordnet!",
			),
			talk(
				"Inschriften und Fremdwörter entdecken",
				"Quintus staunt über lateinische Spuren im Alltag. Wähle dreimal genau passend.",
				"quintus",
				"iulia",
				[
					[
						"~Wofür steht eigentlich das Kürzel S.P.Q.R. auf römischen Gebäuden?",
						[
							["~Für Senātus Populusque Rōmānus – Senat und Volk von Rom.", "Genau das!", true],
							["~Für Salvē, Pater Quīnte Rōmāne.", "Das wäre nur ein erfundener Gruß."],
						],
					],
					[
						"~Welche Sprachen gehören alle zur Brücke von lat. *aqua*?",
						[
							["~Deutsch (Aquarium), Englisch (aquatic) und Romanisch (eau, acqua, agua).", "Richtig – fünf Sprachen an einer Wurzel!", true],
							["~Nur Deutsch, weil Englisch keine lateinischen Wörter kennt.", "Gerade das Englische hat sehr viele lateinische Lehnwörter."],
						],
					],
					[
						"~Und was heißt p. Chr. n. auf einer Jahreszahl?",
						[
							["~post Chrīstum nātum – nach Christi Geburt.", "Genau: *ante* = vor, *post* = nach.", true],
							["~prīmō Chrīstī nōmine – im ersten Monat.", "*post* heißt nach, *nātum* geboren."],
						],
					],
				],
				"~Latein öffnet wirklich Türen in viele Sprachen.",
				"Alle drei Fragen gelöst!",
			),
		],
		tips: [
			"*Senātus* = Senat, *Populus* = Volk.",
			"Das lateinische Nomen für „Freiheit“ beginnt mit *līber-*.",
			"*et cētera* = „und das …“.",
		],
		slips: [
			"*Salvē* ist ein Gruß, kein römisches Staatskürzel.",
			"*Rēgnum* heißt Königreich – S.P.Q.R. steht gerade für die Republik (Senat und Volk).",
		],
		extra: reqChoice(
			"p3",
			"Welche Wortbrücken führen von lateinisch *aqua* in andere europäische Sprachen?",
			"~Aquädukt/Aquarium, aquatic, eau, acqua, agua",
			[
				["~Nur die beiden deutschen Fachwörter Wasser und Welle ohne fremdsprachige Verwandte", "„Wasser“ ist germanisch; *aqua* lebt in Fremdwörtern, Englisch und Romanisch weiter."],
				["~Ausschließlich der Name der Stadt Rom und das Kürzel S.P.Q.R.", "Weder Rom noch S.P.Q.R. haben etwas mit *aqua* zu tun."],
			],
			"Genau: Deutsch (*Aquädukt/Aquarium*), Englisch (*aquatic*) und Romanisch (frz. *eau*, it. *acqua*, sp. *agua*).",
			"Suche die Reihe, in der Deutsch, Englisch und Romanisch zusammen vorkommen.",
		),
		bonus: [
			bonusChoice(
				"b1",
				"Wie unterscheidest du die beiden historischen Zeitkürzel *a. Chr. n.* und *p. Chr. n.*?",
				"~a. = ante (vor Chr.); p. = post (nach Chr.)",
				[
					["~a. steht für annus (Jahr) und p. für populus (Volk von Rom).", "Beide stehen für lateinische Präpositionen der Zeit: *ante* und *post*."],
					["~a. Chr. n. bedeutet nach Christus, p. Chr. n. vor Christus.", "Genau umgekehrt: *ante* = vor, *post* = nach."],
				],
				"Richtig: *ante Chrīstum nātum* (vor Christus) und *post Chrīstum nātum* (nach Christus).",
			),
			bonusType(
				"b2",
				"Welches lateinische Wort für „Schiff“ steckt in *Navigation*, engl. *navy* und frz. *navire*?",
				["nāvis", "navis"],
				"Richtig: *nāvis, nāvis f.* (das Schiff).",
				"Es beginnt mit *nāv-* und endet auf *-is*.",
			),
		],
		again: "Sprachbrücken-Beispiele noch einmal öffnen",
		jobs: [
			"Ordne *aqua*, *porta* und *clārus* je einem deutschen und einem englischen oder romanischen Wort zu",
			"Erkläre an einem Beispiel den Nutzen von Latein fürs Englische und löse *a. Chr. n.* / *p. Chr. n.* auf",
		],
		starts: [
			"~aqua → dt. Aquarium, engl. …",
			"~porta → dt. Portal, engl. …",
		],
		topic: "Fremdwörter, Europa & Abkürzungen",
		card: ["Senātus Populusque Rōmānus (S.P.Q.R.)", "Senat und Volk von Rom"],
	},
];
