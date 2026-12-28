// Stage 4 (Satzlehre & Konstruktionen — Basilica): 7 studio lessons.
import { VERBS6, infinitivePassivePres } from "../forms";
import {
	aciScene,
	cumScene,
	irrealisScene,
	kasusScene,
	pcScene,
	praedikativumScene,
	utScene,
} from "../scenes/basilica";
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
	stones,
	talk,
	tune,
} from "./make";

export const BASILICA: StudioLesson[] = [
	/* ---------- 17. l6-praedikativum-doppelter-kasus ---------- */
	{
		id: "l6-praedikativum-doppelter-kasus",
		picture: praedikativumScene,
		finalLook: "3",
		hook: "Prädikativum, doppelter Akkusativ oder doppelter Nominativ? Klick die drei Muster in der Basilika an!",
		found: "Ein Prädikativum wird im Deutschen Adverb oder „als …“; beim Passiv wird ein doppelter Akkusativ zum doppelten Nominativ.",
		explore: {
			kind: "choose",
			options: [
				{
					text: "~Prädikativum",
					say: "*Eurōpa puella flōrēs lēgit* = „Als (junges) Mädchen pflückte Europa Blumen“.",
				},
				{
					text: "~Doppelter Akkusativ",
					say: "Aktiv bei *creāre, appellāre, docēre*: *Populus eum tribūnum creāvit* („wählte ihn zum Tribunen“).",
				},
				{
					text: "~Doppelter Nominativ",
					say: "Im Passiv rücken beide Glieder in den Nominativ: *Scīpiō cōnsul creātus est*.",
				},
			],
		},
		pieces: [
			{
				kind: "text",
				title: "Das Prädikativum: Zustand oder Rolle während der Handlung",
				look: "1",
				text: "Adjektive und Nomen wie *laetus, sōlus, prīmus, invītus, puer, puella* beschreiben oft die Haltung oder das Alter während der Handlung. Im Deutschen übersetzt du sie meist als Adverb oder mit „als …“: *Eurōpa puella flōrēs lēgit* („Als Mädchen …“).",
				chips: [
					[c("nom", "Puer prīmus vēnit", "als Erster"), c("nom", "Soror invīta discessit", "ungern")],
				],
			},
			{
				kind: "text",
				title: "Doppelter Akkusativ im Aktiv",
				look: "2",
				text: "Verben des Wählens, Nennens und Lehrens (*creāre, appellāre, vocāre, facere, habēre, docēre*) tragen zwei Akkusative: Objekt + Gleichsetzung (*Populus eum tribūnum creāvit* = „wählte ihn zum Tribunen“).",
				chips: [
					[c("acc", "eum", "Objekt"), c("acc", "tribūnum", "Prädikatsakkusativ"), c("verb", "creāvit")],
				],
			},
			{
				kind: "text",
				title: "Im Passiv: doppelter Nominativ!",
				look: "3",
				text: "Setzt du denselben Satz ins Passiv, werden beide Akkusative zu Nominativen: *Scīpiō cōnsul creātus est* („wurde zum Konsul gewählt“), *Hannibal hostis appellābātur* („wurde Feind genannt“).",
				chips: [
					[c("nom", "Hannibal", "Subjekt"), c("nom", "hostis", "Prädikatsnominativ"), c("verb", "appellābātur")],
				],
			},
		],
		rounds: [
			place(
				"boxes",
				"Welcher Satzbau liegt vor?",
				"Sortiere die sechs Sätze in die drei passenden Kästen.",
				[
					["praed", "Prädikativum", "abl"],
					["akk", "Doppelter Akkusativ (Aktiv)", "acc"],
					["nom", "Doppelter Nominativ (Passiv)", "nom"],
				],
				[
					["Puer prīmus advenit.", "praed", "*prīmus* beschreibt die Reihenfolge („als Erster“)."],
					["Eurōpa puella flōrēs lēgit.", "praed", "*puella* nennt das Alter („als Mädchen“)."],
					["Populus eum tribūnum creāvit.", "akk", "*eum* + *tribūnum* sind zwei Akkusative."],
					["Magister puerōs litterās docet.", "akk", "*docēre* regiert Person + Sache im Akkusativ."],
					["Scīpiō cōnsul creātus est.", "nom", "Passiv *creātus est* + zwei Nominative."],
					["Hannibal hostis appellābātur.", "nom", "Passiv *appellābātur* + zwei Nominative."],
				],
				"Alle drei Muster erkennst du sofort!",
			),
			mixer(
				"Vom Aktiv ins Passiv drehen",
				"Wähle dreimal die passende Passiv-Umformung mit doppeltem Nominativ.",
				["0", "1", "2", "3"],
				[
					[
						"*Populus Scīpiōnem cōnsulem creāvit* → Passiv: *Scīpiō*",
						[
							["cōnsul creātus est.", "Richtig: doppelter Nominativ *Scīpiō cōnsul*!", true],
							["cōnsulem creātus est.", "Im Passiv verschwindet der Akkusativ *cōnsulem* → *cōnsul*!"],
						],
					],
					[
						"*Rōmānī Hannibalem hostem appellābant* → Passiv: *Hannibal*",
						[
							["hostis appellābātur.", "Genau: *Hannibal hostis* im doppelten Nominativ.", true],
							["hostem appellābātur.", "Nach Passiv *appellābātur* steht der Nominativ *hostis*."],
						],
					],
					[
						"*Rōma caput mundī appellātur* heißt auf Deutsch:",
						[
							["~Rom wird Haupt der Welt genannt.", "Treffer: *Rōma* und *caput* stehen im doppelten Nominativ.", true],
							["~Rom nennt das Haupt der Welt.", "*appellātur* ist Passiv („wird genannt“), nicht Aktiv."],
						],
					],
				],
				"Aktiv ↔ Passiv bei doppeltem Kasus sicher gelöst!",
			),
			mark(
				"text",
				"Prädikativa aufspüren",
				"Tippe genau die drei prädikativen Wörter („als …“ / Haltung) in den drei kurzen Sätzen an.",
				[
					["Hannibal", "Subjekt."],
					["puer", "Treffer: „als kleiner Junge“.", true],
					["odium", "Akkusativobjekt."],
					["iūrāvit.", "Verb."],
					["Mīlitēs", "Subjekt."],
					["laetī", "Treffer: „froh / voller Freude“.", true],
					["domum", "Richtung."],
					["rediērunt.", "Verb."],
					["Fīlia", "Subjekt."],
					["invīta", "Treffer: „ungern / widerwillig“.", true],
					["discessit.", "Verb."],
				],
				"Alle drei Prädikativa gefunden!",
			),
		],
		tips: [
			"*invītus* drückt die innere Haltung aus: „gegen den eigenen Willen / ungern“.",
			"Im Passiv (*creātus est*) rückt auch die Amtsbezeichnung in den Nominativ.",
			"*nauta* ist trotz *-a* Maskulinum Singular!",
		],
		slips: [
			"*invītus* heißt nicht „uneingeladen“, sondern „ungern / widerwillig“.",
			"*discessit* ist Aktiv („ging fort“), nicht Passiv.",
		],
		extra: reqChoice(
			"p3",
			"Welcher Kasus steht doppelt im Satz *Populus eum tribūnum creāvit*?",
			"~Zwei Akkusative (eum + tribūnum)",
			[
				["~Zwei Nominative (Subjekt + Prädikatsnomen im Passiv)", "*Populus* ist allein im Nominativ; *eum* und *tribūnum* stehen im Akkusativ."],
				["~Zwei Ablative (Mittel und begleitender Ort)", "*eum* und *tribūnum* enden auf *-um* (Akkusativ Singular)."],
			],
			"Genau: Aktiv *creāre* regiert den doppelten Akkusativ (*eum tribūnum* = „wählte ihn zum Tribunen“).",
			"Schau auf die Endungen von *eum* und *tribūnum*.",
		),
		bonus: [
			bonusChoice(
				"b1",
				"Welche Funktion hat *puella* in *Eurōpa puella flōrēs lēgit*, und wie übersetzt du es?",
				"~Prädikativum: „Als Mädchen pflückte Europa Blumen.“",
				[
					["~Akkusativobjekt: „Europa pflückte das Mädchen und Blumen.“", "*puella* steht im Nominativ Singular, nicht im Akkusativ (*puellam*)."],
					["~Doppelter Akkusativ im Aktiv nach einem Verb des Wählens", "Hier steht kein Verb des Wählens oder Nennens, sondern ein Prädikativum im Nominativ."],
				],
				"Richtig: *puella* steht als Prädikativum bei *Eurōpa* und bezeichnet das Alter („als junges Mädchen“).",
			),
			bonusType(
				"b2",
				"Ergänze beim Passiv (doppelter Nominativ): *Hannibal ___ appellābātur* („wurde Feind genannt“, zu *hostis, hostis*).",
				["hostis"],
				"Genau: Im Passiv wird aus dem doppelten Akkusativ (*Hannibalem hostem*) ein doppelter Nominativ (*Hannibal hostis*).",
				"Welcher Kasus steht bei *appellābātur* (Passiv!) statt *hostem*?",
			),
		],
		again: "Beispiele zum doppelten Kasus öffnen",
		jobs: [
			"Bestimme bei den drei Sätzen die Satzbau-Besonderheit und übersetze sie",
			"Forme die beiden Aktivsätze ins Passiv um und erkläre den doppelten Nominativ",
		],
		starts: [
			"~a) Doppelter Akkusativ: Die römischen Bürger …",
			"~b) Prädikativum: Die Jungen …",
		],
		topic: "Prädikativum, doppelter Nominativ & Akkusativ",
		card: ["Scīpiō cōnsul creātus est.", "Scipio wurde zum Konsul gewählt."],
	},

	/* ---------- 18. l6-kasusfunktionen-gen-dat-abl ---------- */
	{
		id: "l6-kasusfunktionen-gen-dat-abl",
		picture: kasusScene,
		finalLook: "3",
		hook: "Genitiv, Dativ, Ablativ können mehr als Besitz und Werkzeug: Klick die drei neuen Gruppen in der Basilika an!",
		found: "Gen. subiectīvus/obiectīvus, Gen./Abl. quālitātis (stets mit Adjektiv) und Dat. commodī/fīnālis erschließen feine Satzbeziehungen.",
		explore: {
			kind: "choose",
			options: [
				{
					text: "~Gen. sub. / obj.",
					say: "*amor mātris* (Täter: Liebe der Mutter) vs. *amor patriae* (Ziel: Liebe zur Heimat).",
				},
				{
					text: "~Gen. / Abl. quālitātis",
					say: "Immer mit Adjektivattribut: *vir summī ingeniī* = ein Mann von höchstem Verstand.",
				},
				{
					text: "~Dat. commodī & fīnālis",
					say: "*sociīs* (für wen? Vorteil) + *auxiliō* (wozu? Zweck: zur Hilfe) *mīsit*.",
				},
			],
		},
		pieces: [
			{
				kind: "text",
				title: "Genitivus subiectīvus vs. obiectīvus",
				look: "1",
				text: "Prüfe bei Handlungssubstantiven den Sinn: Ist der Genitiv der Handelnde (*genitīvus subiectīvus*: *timor hostium* = die Furcht, die die Feinde empfinden) oder das Ziel (*genitīvus obiectīvus*: *timor hostium* = die Furcht vor den Feinden; *dēsīderium patriae* = Sehnsucht nach der Heimat)?",
				chips: [
					[c("gen", "amor mātris", "subiectīvus"), c("verb", "amor lībertātis", "obiectīvus"), c("verb", "dēsīderium patriae", "nach der Heimat")],
				],
			},
			{
				kind: "text",
				title: "Genitiv und Ablativ der Beschaffenheit (quālitātis)",
				look: "2",
				text: "Ein Substantiv mit Adjektivattribut im Genitiv oder Ablativ beschreibt eine Eigenschaft („von …“): *vir summī ingeniī* (ein Mann von höchstem Verstand), *vir magnā cōnstantiā* (von großer Standhaftigkeit).",
				chips: [
					[c("gen", "vir summī ingeniī", "Gen. quālitātis"), c("abl", "vir magnā cōnstantiā", "Abl. quālitātis")],
				],
			},
			{
				kind: "text",
				title: "Dativ des Vorteils (commodī) und des Zwecks (fīnālis)",
				look: "3",
				text: "Beide Dativarten treten oft zusammen auf: *Cōnsul legiōnem sociīs auxiliō mīsit* — *sociīs* (Dat. commodī: „für wen?“) + *auxiliō* (Dat. fīnālis: „wozu? zur Hilfe“). Ebenso *praesidiō esse* („zum Schutz dienen“).",
				chips: [
					[c("dat", "sociīs", "für wen? (commodī)"), c("verb", "auxiliō", "wozu? (fīnālis)")],
				],
			},
		],
		rounds: [
			place(
				"boxes",
				"Kasusfunktionen ordnen",
				"Ordne jeden lateinischen Ausdruck seiner Funktion zu.",
				[
					["obj", "Gen. obiectīvus", "verb"],
					["qual", "Gen./Abl. quālitātis", "abl"],
					["fin", "Datīvus fīnālis (Zweck)", "dat"],
				],
				[
					["amor patriae", "obj", "Man liebt das Vaterland (Ziel → obiectīvus)."],
					["metus mortis", "obj", "Man fürchtet den Tod (Furcht vor → obiectīvus)."],
					["vir summī ingeniī", "qual", "Nomen + Adjektiv im Genitiv = Beschaffenheit."],
					["vir magnā cōnstantiā", "qual", "Nomen + Adjektiv im Ablativ = Beschaffenheit."],
					["auxiliō venīre", "fin", "*auxiliō* beantwortet „Wozu?“ (zu Hilfe)."],
					["praesidiō esse", "fin", "*praesidiō* beantwortet „Wozu?“ (zum Schutz)."],
				],
				"Alle drei neuen Kasusfunktionen sitzen!",
			),
			mixer(
				"Präzise übersetzen",
				"Wähle jeweils die genaue deutsche Wiedergabe.",
				["0", "1", "2", "3"],
				[
					[
						"*dēsīderium patriae* (Gen. obiectīvus):",
						[
							["~Sehnsucht nach der Heimat", "Genau: *patriae* ist das Ziel der Sehnsucht.", true],
							["~die Heimat hat Sehnsucht", "Das wäre subiectīvus – hier sehnen sich Menschen nach der Heimat."],
						],
					],
					[
						"*vir summī ingeniī* (Gen. quālitātis):",
						[
							["~ein Mann von höchstem Verstand", "Richtig: Beschaffenheit übersetzt man mit „von …“.", true],
							["~ein Mann für den Verstand", "„für“ wäre ein Datīvus commodī, kein Genitiv."],
						],
					],
					[
						"*Cōnsul legiōnem sociīs auxiliō mīsit*:",
						[
							["~Der Konsul schickte den Bundesgenossen eine Legion zu Hilfe.", "Treffer: *sociīs* (Dat. commodī) + *auxiliō* (Dat. fīnālis).", true],
							["~Die Bundesgenossen schickten dem Konsul Hilfe.", "*Cōnsul* ist Subjekt (Nom.), *sociīs* ist Dativ!"],
						],
					],
				],
				"Sehr sauber übersetzt!",
			),
			talk(
				"Bericht in der Basilika",
				"Ein Senator prüft Lucia zu den neuen Kasusfunktionen. Wähle dreimal genau richtig.",
				"senator",
				"lucia",
				[
					[
						"~Woran erkennst du einen Genitīvus oder Ablātīvus quālitātis?",
						[
							["~An einem Substantiv mit Adjektivattribut, das eine Eigenschaft beschreibt.", "Genau: ohne Adjektiv geht *quālitātis* nicht!", true],
							["~An der Präposition cum vor einem Verb im Konjunktiv.", "Das wäre ein *cum*-Nebensatz, kein Kasus der Beschaffenheit."],
						],
					],
					[
						"~Welche beiden Dativarten stecken in „sociīs auxiliō“?",
						[
							["~sociīs = Datīvus commodī (für wen?), auxiliō = Datīvus fīnālis (wozu?).", "Perfekt erkannt!", true],
							["~Beide sind Datīvus possessīvus (Besitzer).", "Ein *datīvus possessīvus* steht nur bei *esse* („jemandem gehört“)."],
						],
					],
					[
						"~Und was bedeuten beide Deutungen von „timor hostium“?",
						[
							["~subiectīvus: Furcht der Feinde; obiectīvus: Furcht vor den Feinden.", "Genau – der Kontext entscheidet!", true],
							["~Beide bedeuten ausschließlich „Furcht durch die Feinde“.", "Das wäre ein Ablativ, kein Genitiv."],
						],
					],
				],
				"~Optimē! Du beherrschst alle neuen Kasusfunktionen.",
				"Gespräch fehlerfrei gemeistert!",
				{ look: "3" },
			),
		],
		tips: [
			"Fürchtet sich der Tod selbst, oder fürchten Menschen DEN Tod?",
			"Dativ des Zwecks: *auxilium* = Hilfe → *auxiliō venīre* = zu … kommen.",
			"Man liebt das Vaterland (Objekt des Liebens) → *genitīvus …*",
		],
		slips: [
			"Der Tod selbst fürchtet sich nicht – er ist das Ziel der Furcht (*obiectīvus*).",
			"*mortis* ist Genitiv Singular, kein Dativ.",
		],
		extra: reqChoice(
			"p3",
			"Welchen Zweck drückt der Dativ *auxiliō* in *Cōnsul legiōnem sociīs auxiliō mīsit* aus?",
			"~Datīvus fīnālis („zur Hilfe“)",
			[
				["~Genitīvus obiectīvus („die Hilfe für die Legion“)", "*auxiliō* ist Dativ Singular, kein Genitiv."],
				["~Ablātīvus quālitātis („eine hilfreiche Legion“)", "Für *quālitātis* bräuchte *auxiliō* ein Adjektivattribut; hier steht der Dativ des Zwecks."],
			],
			"Genau: *auxiliō* ist Datīvus fīnālis (Zweck: „zur Hilfe“) neben *sociīs* (Datīvus commodī).",
			"Frage „Wozu schickte er die Legion?“",
		),
		bonus: [
			bonusTap(
				"b1",
				"Tippe genau die zwei Ausdrücke an, die einen Genitīvus oder Ablātīvus quālitātis (Eigenschaft mit Adjektiv!) zeigen.",
				["vir summī ingeniī", "amor patriae", "mīles magnā cōnstantiā", "nōbīs auxiliō"],
				[0, 2],
				"Genau: *vir summī ingeniī* (Gen. quālitātis) und *mīles magnā cōnstantiā* (Abl. quālitātis) beschreiben jeweils mit Adjektiv eine Eigenschaft.",
				"Suche die beiden Wortgruppen aus Substantiv + Adjektiv, die sich mit „von …“ übersetzen lassen.",
			),
			bonusChoice(
				"b2",
				"Wie unterscheidest du *timor hostium* als Genitīvus subiectīvus und als Genitīvus obiectīvus?",
				"~subiectīvus = die Furcht, die die Feinde empfinden; obiectīvus = die Furcht vor den Feinden",
				[
					["~subiectīvus = die Furcht vor den Feinden; obiectīvus = die Furcht, die die Feinde empfinden", "Genau andersherum: Beim *subiectīvus* sind die Feinde selbst das Subjekt der Furcht!"],
					["~subiectīvus steht nur im Singular, obiectīvus nur im Plural", "Der Unterschied liegt allein in der Sinnrolle (Täter vs. Ziel), nicht im Numerus."],
				],
				"Richtig: *subiectīvus* = die Feinde fürchten sich; *obiectīvus* = man hat Furcht vor den Feinden (wie *dēsīderium patriae* = Sehnsucht nach der Heimat).",
			),
		],
		again: "Kasus-Übersicht noch einmal öffnen",
		jobs: [
			"Bestimme die Kasusfunktion der vier Ausdrücke und übersetze sie",
			"Übersetze den Satz über den Feldherrn und ordne alle Kasusformen ein",
		],
		starts: [
			"~a) odium tyrannī: Genitīvus …",
			"~b) vir magnā cōnstantiā: …",
		],
		topic: "Neue Kasusfunktionen (Gen., Dat., Abl.)",
		card: ["Cōnsul legiōnem sociīs auxiliō mīsit.", "Der Konsul schickte den Bundesgenossen eine Legion zu Hilfe."],
	},

	/* ---------- 19. l6-konjunktiv-irrealis ---------- */
	{
		id: "l6-konjunktiv-irrealis",
		picture: irrealisScene,
		finalLook: "z1 p1",
		hook: "Stelle „Vergangenheit“ und „ohne sī-Satz“ ein!",
		found: "Konjunktiv Imperfekt = Irrealis der Gegenwart („wäre / würde“); Konjunktiv Plusquamperfekt = Irrealis der Vergangenheit („wäre gewesen / hätte gemacht“).",
		explore: {
			kind: "tune",
			controls: [
				{ id: "z", label: "Zeitstufe", stops: ["~Gegenwart (Konj. Impf.)", "~Vergangenheit (Konj. Plusq.)"] },
				{ id: "p", label: "Satzform", stops: ["~mit sī-Satz", "~ohne sī-Satz"] },
			],
			start: [0, 0],
			read: ([z, p]) =>
				[
					"*Sī hīc essēs, mē iuvārēs.* (Wenn du jetzt hier wärst, würdest du mir helfen.)",
					"*Sine tē perīrem.* (Ohne dich würde ich jetzt umkommen.)",
					"*Sī hīc fuissēs, mē iūvissēs.* (Wenn du damals hier gewesen wärst, hättest du mir geholfen.)",
					"*Sine vōbīs ego periissem.* (Ohne euch wäre ich damals zugrunde gegangen.)",
				][z * 2 + p],
			goal: ([z, p]) => z === 1 && p === 1,
		},
		pieces: [
			{
				kind: "text",
				title: "Irrealis der Gegenwart = Konjunktiv Imperfekt",
				look: "z0 p0",
				text: "Für etwas, das JETZT nicht zutrifft, steht im Lateinischen der Konjunktiv Imperfekt: *Sī Rōma portum nōn habēret* = „Wenn Rom (jetzt!) keinen Hafen hätte …“.",
				chips: [
					[c("nom", "Sī hīc essēs", "wenn du jetzt wärst"), c("verb", "mē iuvārēs", "würdest du mir helfen")],
				],
			},
			{
				kind: "text",
				title: "Irrealis der Vergangenheit = Konjunktiv Plusquamperfekt",
				look: "z1 p0",
				text: "Für etwas, das DAMALS nicht geschah, steht der Konjunktiv Plusquamperfekt (Aktiv *-isse-* oder Passiv PPP + *esset*): *Hannibal nōn victus esset* = „Hannibal wäre nicht besiegt worden“.",
				chips: [
					[c("verb", "Hannibal nōn victus esset", "wäre nicht besiegt worden")],
				],
			},
			{
				kind: "text",
				title: "Irrealis auch ohne sī-Satz",
				look: "z1 p1",
				text: "Oft steckt die Bedingung in einem kurzen Ausdruck wie *sine* („ohne“): *Sine vōbīs ego periissem* = „Ohne euch wäre ich zugrunde gegangen“. Auch *Vellem hoc scīre!* („Ich möchte das gern wissen!“) ist ein Konjunktiv im Hauptsatz.",
				chips: [
					[c("abl", "Sine vōbīs", "Bedingung"), c("dat", "ego periissem", "wäre ich zugrunde gegangen")],
				],
			},
		],
		rounds: [
			tune(
				"Irrealis-Zeitmaschine",
				"Stelle dreimal die passende Kombination aus Zeitstufe und Satzform ein.",
				[
					{ id: "z", label: "Zeitstufe", stops: ["~Gegenwart (Konj. Impf.)", "~Vergangenheit (Konj. Plusq.)"] },
					{ id: "p", label: "Satzform", stops: ["~mit sī-Satz", "~ohne sī-Satz"] },
				],
				[0, 0],
				([z, p]) =>
					[
						"*Sī hīc essēs, mē iuvārēs.*",
						"*Sine tē perīrem.*",
						"*Sī hīc fuissēs, mē iūvissēs.*",
						"*Sine vōbīs ego periissem.*",
					][z * 2 + p],
				[
					["Irrealis der Vergangenheit mit *sī*-Satz.", ([z, p]) => z === 1 && p === 0, "Vergangenheit + mit *sī*-Satz."],
					["Irrealis der Gegenwart ohne *sī*-Satz.", ([z, p]) => z === 0 && p === 1, "Gegenwart + ohne *sī*-Satz (*Sine tē perīrem*)."],
					["Irrealis der Vergangenheit ohne *sī*-Satz.", ([z, p]) => z === 1 && p === 1, "Vergangenheit + ohne *sī*-Satz (*Sine vōbīs ego periissem*)."],
				],
				"Gegenwart und Vergangenheit im Irrealis trennst du sicher!",
			),
			place(
				"boxes",
				"Gegenwart oder Vergangenheit?",
				"Sortiere die sechs Irrealis-Sätze nach ihrer realen Zeitstufe.",
				[
					["geg", "Gegenwart (Konj. Imperfekt)", "nom"],
					["verg", "Vergangenheit (Konj. Plusquamperfekt)", "verb"],
				],
				[
					["Sī Rōma portum nōn habēret", "geg", "*habēret* (Infinitiv + *-t*) → Gegenwart."],
					["Sī hīc essēs, mē iuvārēs", "geg", "*essēs / iuvārēs* → Gegenwart."],
					["Sine tē perīrem", "geg", "*perīrem* (Konj. Impf.) → Gegenwart."],
					["Sī hīc fuissēs, mē iūvissēs", "verg", "*-isse-* → Vergangenheit."],
					["Hannibal nōn victus esset", "verg", "PPP + *esset* → Vergangenheit Passiv."],
					["Sine vōbīs ego periissem", "verg", "*-isse-* → Vergangenheit ohne *sī*."],
				],
				"Alle sechs Irrealis-Zeiten sauber zugeordnet!",
			),
			mixer(
				"Den deutschen Konjunktiv II treffen",
				"Wähle dreimal die zeitlich genaue Übersetzung.",
				["z0 p0", "z0 p1", "z1 p0", "z1 p1"],
				[
					[
						"*Sī Rōma portum nōn habēret*:",
						[
							["~Wenn Rom keinen Hafen hätte", "Genau: Konj. Imperfekt = Irrealis der Gegenwart.", true],
							["~Wenn Rom keinen Hafen gehabt hätte", "Das wäre Konj. Plusquamperfekt (*habuisset*)."],
						],
					],
					[
						"*Hannibal nōn victus esset*:",
						[
							["~Hannibal wäre nicht besiegt worden", "Richtig: Konj. Plusq. Passiv = Irrealis der Vergangenheit.", true],
							["~Hannibal würde jetzt nicht besiegt", "Das wäre Konj. Imperfekt Passiv (*vincerētur*)."],
						],
					],
					[
						"*Sine vōbīs ego periissem*:",
						[
							["~Ohne euch wäre ich zugrunde gegangen", "Treffer: *periissem* ist Vergangenheit.", true],
							["~Ohne euch würde ich jetzt umkommen", "Das wäre *perīrem* (Gegenwart)."],
						],
					],
				],
				"Gegenwart und Vergangenheit im Irrealis sitzen sicher!",
			),
		],
		tips: [
			"Achte auf *-isse-* in *vēnisset* und *servāvisset*: welches Konjunktiv-Tempus ist das?",
			"*essēs* ist Konjunktiv Imperfekt von *esse* → Gegenwart: „Wenn du hier …“.",
			"Konjunktiv Plusquamperfekt (3. Pl.) von *vincere* (Perfektstamm *vīc-*).",
		],
		slips: [
			"Irrealis der Gegenwart hätte den Konjunktiv Imperfekt (*venīret, servāret*).",
			"Ein Realis der Zukunft stünde im Indikativ Futur I, nicht im Konjunktiv Plusquamperfekt.",
		],
		extra: reqChoice(
			"p3",
			"Welches Tempus im Konjunktiv drückt die Nichtwirklichkeit (Irrealis) der Gegenwart aus?",
			"~Konjunktiv Imperfekt",
			[
				["~Konjunktiv Plusquamperfekt (z. B. Sī habuisset)", "Der Konjunktiv Plusquamperfekt drückt immer den Irrealis der Vergangenheit aus!"],
				["~Indikativ Präsens (z. B. Sī habet)", "Der Indikativ bezeichnet Wirklichkeit (Realis), keinen Irrealis."],
			],
			"Genau: Konjunktiv Imperfekt = Irrealis der Gegenwart (z. B. *Sī Rōma portum nōn habēret* = „Wenn Rom keinen Hafen hätte“).",
			"Imperfekt im Konjunktiv entspricht unserem „wäre / hätte / würde“ in der Gegenwart.",
		),
		bonus: [
			bonusChoice(
				"b1",
				"Übersetze den Irrealis ohne *sī*-Satz: *Sine vōbīs ego periissem.*",
				"~Ohne euch wäre ich umgekommen.",
				[
					["~Ohne euch gehe ich jetzt sofort zugrunde.", "*periissem* ist Konjunktiv Plusquamperfekt (Irrealis der Vergangenheit), kein Indikativ Präsens."],
					["~Ohne euch würde ich jetzt umkommen.", "Für die Gegenwart stünde Konjunktiv Imperfekt *perīrem*, nicht *periissem*."],
				],
				"Richtig: Die Bedingung steckt in *sine vōbīs*, und *periissem* versetzt den Irrealis in die Vergangenheit („wäre zugrunde gegangen“).",
			),
			bonusType(
				"b2",
				"Ergänze den passiven Irrealis der Vergangenheit: *Hannibal nōn ___ esset* („wäre nicht besiegt worden“, zu *vincere*).",
				["victus"],
				"Genau: PPP *victus* (m. Sg. zu *Hannibal*) + *esset* = Konjunktiv Plusquamperfekt Passiv.",
				"Welche 3. Stammform (PPP Nom. Sg. m.) gehört zu *vincō, vīcī, …*?",
			),
		],
		again: "Irrealis-Übersicht noch einmal öffnen",
		jobs: [
			"Übersetze beide *pecūnia*-Sätze und erkläre ihren zeitlichen Unterschied",
			"Forme die beiden realen Aussagen in einen Irrealis um und übersetze sie",
		],
		starts: [
			"~a) Wenn wir Geld hätten, …",
			"~b) Wenn wir Geld gehabt hätten, …",
		],
		topic: "Der Irrealis im Hauptsatz",
		card: ["Sine vōbīs ego periissem.", "Ohne euch wäre ich zugrunde gegangen."],
	},

	/* ---------- 20. l6-final-konsekutiv-ut ---------- */
	{
		id: "l6-final-konsekutiv-ut",
		picture: utScene,
		finalLook: "4",
		hook: "Absicht („damit“) oder Folge („sodass“)? Klick die vier *ut*-Muster an und schau, wo *nē* und wo *ut nōn* steht!",
		found: "Finalsatz (Absicht): *ut / nē* („damit [nicht]“); Konsekutivsatz (Folge): *tam/tantus/ita … ut / ut nōn* („sodass [nicht]“).",
		explore: {
			kind: "choose",
			options: [
				{
					text: "~ut (Absicht)",
					say: "*Librum lēgī, ut multa discerem* = „Ich las ein Buch, damit ich viel lernte / um viel zu lernen“.",
				},
				{
					text: "~nē (damit nicht)",
					say: "Verneinte Absicht steht immer mit *nē*: *… nē urbs caperētur* („damit die Stadt nicht erobert wurde“).",
				},
				{
					text: "~tantus … ut (Folge)",
					say: "Signalwort *tantus / tam / ita* + *ut* kündigt eine Folge an: „so groß …, sodass alle flohen“.",
				},
				{
					text: "~tam … ut nōn",
					say: "Verneinte Folge steht immer mit *ut nōn* (nie *nē*!): „so hoch …, sodass er nicht sah“.",
				},
			],
		},
		pieces: [
			{
				kind: "text",
				title: "Finalsatz (Absicht): ut und nē",
				look: "1",
				text: "Ein Finalsatz fragt „Wozu?“. Bejaht beginnt er mit *ut* („damit / um … zu“), verneint immer mit *nē* („damit nicht“, nie *ut nōn*!): *Librum lēgī, ut multa discerem*; *Mūrum fēcērunt, nē hostēs intrārent*.",
				chips: [
					[c("nom", "Librum lēgī", "Hauptsatz"), c("verb", "ut multa discerem", "damit ich lernte")],
					[c("verb", "nē hostēs intrārent", "damit nicht …")],
				],
			},
			{
				kind: "text",
				title: "Konsekutivsatz (Folge): Korrelat + ut / ut nōn",
				look: "4",
				text: "Ein Konsekutivsatz fragt „Mit welcher Folge?“ und hat fast immer ein Signalwort (Korrelat) im Hauptsatz: *tam, tantus, ita, sīc, adeō*. Verneint lautet er immer *ut nōn* („sodass … nicht“).",
				chips: [
					[c("acc", "tam · tantus · ita · sīc · adeō", "Signalwörter"), c("verb", "ut nōn", "sodass nicht")],
				],
			},
			{
				kind: "text",
				title: "Modus im Lateinischen vs. Deutschen",
				look: "3",
				text: "Wichtiger Sprachvergleich: Latein verlangt bei finalem und konsekutivem *ut* stets den Konjunktiv (*fugerent, vidēret*). Im Deutschen übersetzen wir beide fast immer im ganz normalen Indikativ („sodass alle flohen“)!",
				chips: [
					[c("verb", "LA: Konjunktiv", "ut fugerent"), c("gen", "~DE: Indikativ", "sodass sie flohen")],
				],
			},
		],
		rounds: [
			place(
				"boxes",
				"Final oder konsekutiv?",
				"Sortiere die sechs Sätze in die richtige Schublade.",
				[
					["fin", "Finalsatz (Absicht: *damit*)", "nom"],
					["kons", "Konsekutivsatz (Folge: *sodass*)", "verb"],
				],
				[
					["Librum lēgī, ut multa discerem.", "fin", "Kein Korrelat, klares Ziel → Finalsatz."],
					["Mūrum fēcērunt, nē hostēs intrārent.", "fin", "*nē* leitet immer einen verneinten Finalsatz ein."],
					["Nāvem parāvit, ut amīcōs servāret.", "fin", "Wozu bereitete er das Schiff vor? → Finalsatz."],
					["Tantus erat metus, ut omnēs fugerent.", "kons", "Korrelat *tantus* + *ut* → Konsekutivsatz."],
					["Tam altus erat, ut mare nōn vidēret.", "kons", "*tam … ut nōn* → verneinter Konsekutivsatz."],
					["Ita clāmāvit, ut omnēs audīrent.", "kons", "Korrelat *ita* + *ut* → Konsekutivsatz."],
				],
				"Absicht und Folge trennst du auf den ersten Blick!",
			),
			mark(
				"text",
				"Signalwörter im Text markieren",
				"Tippe genau die drei Wörter an, die den Satz als verneinten Konsekutivsatz verraten.",
				[
					["Mōns", "Subjekt."],
					["tam", "Treffer: Korrelat „so (sehr)“.", true],
					["altus", "Adjektiv."],
					["erat,", "Verb."],
					["ut", "Treffer: leitet den Folgesatz ein.", true],
					["Icarus", "Subjekt."],
					["mare", "Objekt."],
					["nōn", "Treffer: *ut nōn* = verneinter Konsekutivsatz!", true],
					["vidēret.", "Konjunktiv Imperfekt."],
				],
				"Alle drei Signale für *tam … ut nōn* markiert!",
			),
			mixer(
				"nē oder ut nōn?",
				"Wähle dreimal die richtige Konjunktion oder Übersetzung.",
				["0", "1", "2", "4"],
				[
					[
						"Verneinte Absicht („damit die Stadt nicht erobert wurde“):",
						[
							["nē urbs caperētur", "Richtig: verneinter Finalsatz steht immer mit *nē*!", true],
							["ut nōn urbs caperētur", "*ut nōn* gehört nur zum Konsekutivsatz (Folge)."],
						],
					],
					[
						"Verneinte Folge („so viel Rauch, sodass man die Sonne nicht sah“):",
						[
							["ut sōl nōn vidērētur", "Genau: nach *tantus* steht verneintes *ut nōn*.", true],
							["nē sōl vidērētur", "*nē* wäre eine Absicht („damit nicht“), keine Folge."],
						],
					],
					[
						"*Tantus erat metus, ut omnēs fugerent* (deutsches Verb!):",
						[
							["~sodass alle flohen", "Treffer: Im Deutschen steht im Konsekutivsatz der Indikativ.", true],
							["~damit alle flöhen", "Wegen *tantus* ist es eine Folge („sodass“ + Indikativ)."],
						],
					],
				],
				"Keine Verwechslung mehr zwischen *nē* und *ut nōn*!",
			),
		],
		tips: [
			"Vergleiche die Verneinungen: Absicht = *nē*, Folge = *ut nōn* (plus Signalwort!).",
			"Verneinter Finalsatz („damit nicht“) = zwei Buchstaben.",
			"Konsekutiv + verneint lautet immer *ut …* (nicht *nē*!).",
		],
		slips: [
			"*nē* kennzeichnet gerade den Finalsatz („damit nicht“), nicht den Konsekutivsatz.",
			"Jeder Hauptsatz hat ein Verb – erkennbar ist der Konsekutivsatz an *ut nōn* und Korrelaten.",
		],
		extra: reqChoice(
			"p3",
			"Welche Signalwörter (Korrelate) im Hauptsatz kündigen meist einen Konsekutivsatz (*ut / ut nōn*) an?",
			"tam, tantus, ita, sīc, adeō",
			[
				["tamen, sed, autem", "*tamen* („dennoch“) gehört zum konzessiven *cum*-Satz („obwohl“)."],
				["cur, quis, ubi", "Das sind Fragewörter, keine Konsekutiv-Korrelate."],
			],
			"Genau: *tam, tantus, ita, sīc, adeō* kündigen eine Folge an („so …, sodass [nicht]“).",
			"Alle fünf Wörter enthalten im Deutschen das Wort „so“.",
		),
		bonus: [
			bonusChoice(
				"b1",
				"Wie unterscheidet sich der Modus im *ut*-Satz zwischen Latein und deutscher Übersetzung?",
				"~Latein: Konjunktiv; Deutsch: meist Indikativ",
				[
					["~Latein nutzt immer den Indikativ, Deutsch zwingend den Konjunktiv I.", "Genau umgekehrt: Im Lateinischen steht der Konjunktiv, im Deutschen der Indikativ."],
					["~Beide Sprachen verwenden in jedem Finalsatz den Imperativ.", "In Nebensätzen steht niemals ein Imperativ."],
				],
				"Richtig: Latein verlangt bei finalem und konsekutivem *ut* stets den Konjunktiv (*dēfenderent, fugerent*), im Deutschen übersetzen wir meist im Indikativ.",
			),
			bonusType(
				"b2",
				"Ergänze den Finalsatz mit dem passenden Konjunktiv Imperfekt (1. Sg. von *discere*): *Librum lēgī, ut multa ___.*",
				["discerem"],
				"Genau: *Librum lēgī, ut multa discerem* („Ich las ein Buch, damit ich viel lernte“) – vergangenes Hauptverb + Konj. Impf.!",
				"Infinitiv Präsens Aktiv *discere* + Endung der 1. Sg. Aktiv (*-m*).",
			),
		],
		again: "Übersicht Final- & Konsekutivsatz öffnen",
		jobs: [
			"Bestimme jeweils final vs. konsekutiv und übersetze beide Sätze",
			"Erkläre die drei Bedeutungen von *ut* jeweils mit einem eigenen Beispiel",
		],
		starts: [
			"~a) Finalsatz (nē): Die Soldaten …",
			"~b) Konsekutivsatz (tantus … ut nōn): …",
		],
		topic: "Finalsätze (ut/nē) & Konsekutivsätze (ut nōn)",
		card: ["Librum lēgī, ut multa discerem.", "Ich las ein Buch, damit ich viel lernte."],
	},

	/* ---------- 21. l6-cum-nebensaetze ---------- */
	{
		id: "l6-cum-nebensaetze",
		picture: cumScene,
		finalLook: "4",
		hook: "Ein kleines Wort, vier verschiedene Bedeutungen: Klick die vier *cum*-Muster an und finde das entscheidende Signal!",
		found: "*cum* + Ablativ = „mit“; + Indikativ = „wenn / sooft“; + Konjunktiv = „als / nachdem / weil“ – und mit *tamen* „obwohl“!",
		explore: {
			kind: "choose",
			options: [
				{
					text: "cum mīlitibus",
					say: "Folgt ein Ablativ ohne finites Verb, ist *cum* die Präposition „mit“.",
				},
				{
					text: "cum pugnant",
					say: "Folgt ein Verb im Indikativ, heißt *cum* rein zeitlich „als / wenn / sooft“.",
				},
				{
					text: "cum cēpissent",
					say: "Mit Konjunktiv Impf. (gleichzeitig) oder Plusq. (vorzeitig): *nārrātīvum* („als / nachdem“) oder *causāle* („da / weil“).",
				},
				{
					text: "cum … tamen",
					say: "Steht im Hauptsatz *tamen* („dennoch“), heißt *cum* mit Konjunktiv „obwohl“ (*cum concessīvum*)!",
				},
			],
		},
		pieces: [
			{
				kind: "text",
				title: "Blitz-Check: Präposition oder Nebensatz?",
				look: "1",
				text: "Prüfe sofort, was nach *cum* folgt: Steht dort nur ein Nomen/Pronomen im Ablativ ohne finites Verb (*cum multīs mīlitibus*), heißt es „mit“. Schließt ein konjugiertes Verb den Block ab, ist *cum* eine Subjunktion!",
				chips: [
					[c("abl", "cum multīs mīlitibus", "kein Verb → „mit“"), c("nom", "cum Rōmānī pugnant", "Indikativ → „wenn/sooft“")],
				],
			},
			{
				kind: "text",
				title: "cum nārrātīvum und causāle mit Konjunktiv",
				look: "3",
				text: "Mit Konjunktiv zeigt das Tempus das Zeitverhältnis: Konjunktiv Imperfekt = gleichzeitig („als / weil“), Konjunktiv Plusquamperfekt = vorzeitig („als / nachdem / weil“).",
				chips: [
					[c("verb", "Cum nox ātra esset", "gleichzeitig: da / weil"), c("verb", "Cum urbem cēpissent", "vorzeitig: nachdem / als")],
				],
			},
			{
				kind: "text",
				title: "cum concessīvum: das Signalwort tamen",
				look: "4",
				text: "Erscheint im Hauptsatz das Wort *tamen* („dennoch / trotzdem“), steht der *cum*-Satz im Gegensatz dazu und heißt zuverlässig „obwohl“: *Cum hostēs multī essent, Rōmānī tamen nōn fūgērunt.*",
				chips: [
					[c("dat", "Cum … essent", "Obwohl …"), c("dat", "tamen", "dennoch (Signal!)")],
				],
			},
		],
		rounds: [
			place(
				"boxes",
				"Welches cum steckt im Satz?",
				"Ordne die sechs Ausdrücke richtig ein.",
				[
					["praep", "Präposition „mit“ (+ Abl.)", "abl"],
					["narr", "*nārrātīvum / causāle* (als / nachdem / weil)", "verb"],
					["konz", "*concessīvum* (obwohl … *tamen*)", "dat"],
				],
				[
					["cum multīs mīlitibus", "praep", "Ablativ ohne finites Verb → „mit“."],
					["cum amīcīs", "praep", "Ablativ ohne finites Verb → „mit“."],
					["Cum mīlitēs urbem cēpissent, gaudēbant.", "narr", "Vorzeitiges Erzählen: „Als / Nachdem …“."],
					["Cum nox ātra esset, viam nōn vīdimus.", "narr", "Begründung: „Da / Weil die Nacht schwarz war …“."],
					["Cum hostēs multī essent, tamen nōn fūgērunt.", "konz", "*tamen* im Hauptsatz → „obwohl“."],
					["Cum urbs dēlēta esset, cīvēs tamen spem servāvērunt.", "konz", "*tamen* zeigt den Gegensatz → „obwohl“."],
				],
				"Du entschlüsselst jedes *cum* im ersten Anlauf!",
			),
			mark(
				"text",
				"Signale im cum-Satz finden",
				"Tippe genau die drei Wörter an, die dir die Art und Zeitstufe der beiden *cum*-Stellen verraten.",
				[
					["Cum", "Subjunktion – prüfe ihr Verb und den Hauptsatz!"],
					["amīcīs", "Treffer: Ablativ direkt nach *cum* (ohne Verb → „mit Freunden“).", true],
					["īvit.", "Verb des Hauptsatzes."],
					["Cum", "Hier folgt ein ganzer Nebensatz."],
					["dux", "Subjekt."],
					["vēnisset,", "Treffer: Konjunktiv Plusquamperfekt (vorzeitig!).", true],
					["hostēs", "Subjekt."],
					["tamen", "Treffer: Signalwort im Hauptsatz für „obwohl“!", true],
					["pugnāvērunt.", "Hauptverb."],
				],
				"Alle drei Signale treffsicher erkannt!",
			),
			mixer(
				"Passend übersetzen",
				"Wähle in jedem Satz das treffende deutsche Einleitungswort.",
				["0", "1", "3", "4"],
				[
					[
						"*Cum amīcīs in oppidum īvit:*",
						[
							["~Mit den Freunden", "Richtig: *cum* + Ablativ ohne Verb im Block = „mit“.", true],
							["~Obwohl die Freunde", "Hier steht gar kein Nebensatzverb und kein *tamen*."],
						],
						"ging er in die Stadt.",
					],
					[
						"*Cum Hannibal Alpēs trānsīsset, Rōmānōs vīcit:*",
						[
							["~Nachdem / Als", "Genau: Konj. Plusq. *trānsīsset* = vorzeitig (*cum nārrātīvum*).", true],
							["~Mit", "*trānsīsset* ist ein konjugiertes Verb → Subjunktion!"],
						],
						"Hannibal die Alpen überquert hatte, besiegte er die Römer.",
					],
					[
						"*Cum perīculum magnum esset, tamen nōn fūgit:*",
						[
							["~Obwohl", "Treffer: *tamen* im Hauptsatz verlangt *cum concessīvum*.", true],
							["~Weil", "Bei „weil“ würde der Gegensatz *tamen* („dennoch“) nicht passen!"],
						],
						"die Gefahr groß war, floh er dennoch nicht.",
					],
				],
				"Jedes *cum* auf den Punkt übersetzt!",
			),
		],
		tips: [
			"Welches lateinische Wort heißt „dennoch / trotzdem“?",
			"*-isse-* in *vēnisset* zeigt welches Konjunktiv-Tempus?",
			"Schau in den Hauptsatz: dort steht das Signalwort *tamen* („dennoch“)!",
		],
		slips: [
			"*ita* („so“) gehört als Korrelat zum Konsekutivsatz (*ita … ut*), nicht zu *cum*.",
			"*statim* („sofort“) drückt Tempo aus, keinen Gegensatz.",
		],
		extra: reqChoice(
			"p3",
			"Woran unterscheidest du auf den ersten Blick die Präposition *cum* von der Subjunktion *cum*?",
			"~Präposition: nur Ablativ ohne Verb; Subjunktion: mit finitem Verb",
			[
				["~Die Präposition cum steht immer am Satzende, die Subjunktion nur vor einem Dativ.", "Die Präposition *cum* steht vor ihrem Ablativ (*cum amīcō*), nie mit Dativ."],
				["~Die Präposition hat immer das Wort tamen dabei, die Subjunktion nie.", "*tamen* steht gerade bei der Subjunktion *cum* (*concessīvum*), nicht bei der Präposition."],
			],
			"Genau: Der Präposition *cum* (+ Ablativ, „mit“) folgt kein finites Verb; bei der Subjunktion schließt ein konjugiertes Verb den Nebensatz.",
			"Prüfe einfach, ob ein gebeugtes Verb zum *cum*-Block gehört.",
		),
		bonus: [
			bonusChoice(
				"b1",
				"Wie hängen Konjunktiv-Tempus und Sinn bei *cum nārrātīvum / causāle* zusammen?",
				"~Konj. Impf. = gleichzeitig; Konj. Plusq. = vorzeitig",
				[
					["~Konj. Imperfekt = vorzeitig („nachdem“); Konj. Plusquamperfekt = gleichzeitig („während“).", "Genau andersherum: Das Plusquamperfekt drückt Vorzeitigkeit aus!"],
					["~Beide Tempora übersetzt man immer mit „damit“.", "„damit“ gehört zu finalem *ut*, niemals zu *cum*."],
				],
				"Richtig: Konjunktiv Imperfekt zeigt Gleichzeitigkeit („als / weil“), Konjunktiv Plusquamperfekt Vorzeitigkeit („als / nachdem / weil“).",
			),
			bonusType(
				"b2",
				"Übersetze das kausale *cum* in *Cum nox ātra esset, viam nōn vīdimus*: ___ die Nacht schwarz war, sahen wir den Weg nicht.",
				["da", "weil"],
				"Genau: *cum causāle* begründet, warum man den Weg nicht sah → „Da / Weil die Nacht schwarz war …“.",
				"Welches deutsche Begründungswort (2 oder 4 Buchstaben) passt zu Ursache und Wirkung?",
			),
		],
		again: "Übersicht zu cum noch einmal öffnen",
		jobs: [
			"Übersetze die drei *cum*-Sätze und benenne jeweils exakt die Funktion",
			"Verwandle das deutsche Satzpaar in einen lateinischen *cum*-Satz",
		],
		starts: [
			"~a) Präposition: Mit den Freunden …",
			"~b) cum nārrātīvum: Nachdem Plinius …",
			"~c) cum concessīvum: Obwohl …",
		],
		topic: "Das vielseitige cum (Präp., Ind., Konj.)",
		card: ["Cum nox ātra esset, viam nōn vīdimus.", "Da die Nacht schwarz war, sahen wir den Weg nicht."],
	},

	/* ---------- 22. l6-passiver-aci ---------- */
	{
		id: "l6-passiver-aci",
		picture: aciScene,
		finalLook: "k1 i1",
		hook: "Stelle *Scīvī* und *captam esse* ein – lies das deutsche Tempus ab!",
		found: "Im passiven AcI bestimmt der Infinitiv das Zeitverhältnis: Inf. Präs. Passiv = gleichzeitig („wird / wurde“), PPP im Akk. + *esse* = vorzeitig („worden ist / worden war“).",
		explore: {
			kind: "tune",
			controls: [
				{ id: "k", label: "Kopfverb", stops: ["Sciō (Präs.)", "Scīvī (Perf.)"] },
				{ id: "i", label: "Passiv-Infinitiv", stops: ["dēfendī (gleichz.)", "captam esse (vorz.)"] },
			],
			start: [0, 0],
			read: ([k, i]) =>
				[
					"*Sciō urbem dēfendī* = Ich weiß, dass die Stadt verteidigt **wird**.",
					"*Sciō urbem captam esse* = Ich weiß, dass die Stadt eingenommen **worden ist**.",
					"*Scīvī urbem dēfendī* = Ich wusste, dass die Stadt verteidigt **wurde**.",
					"*Scīvī urbem captam esse* = Ich wusste, dass die Stadt eingenommen **worden war**.",
				][k * 2 + i],
			goal: ([k, i]) => k === 1 && i === 1,
		},
		pieces: [
			{
				kind: "text",
				title: "Dieselben drei AcI-Schritte – nur im Passiv",
				look: "k0 i0",
				text: "1. Kopfverb + „, dass“ · 2. Subjektsakkusativ wird deutsches Subjekt · 3. Passiv-Infinitiv wird deutsches Passivprädikat: *Audiō urbem dēfendī* = „Ich höre, dass die Stadt verteidigt wird.“",
				chips: [
					[c("verb", "Audiō", "Ich höre, dass"), c("acc", "urbem", "die Stadt"), c("verb", infinitivePassivePres(VERBS6.defendere), "verteidigt wird")],
				],
			},
			{
				kind: "text",
				title: "Gleichzeitig: Infinitiv Präsens Passiv (-ārī / -ī)",
				look: "k1 i0",
				text: "Steht im AcI ein Infinitiv Präsens Passiv (*servārī, claudī, dēfendī*), läuft die Handlung gleichzeitig zum Kopfverb ab: *Custōs videt portam claudī* („sieht, dass das Tor geschlossen wird“), *Audīvī urbem dēfendī* („hörte, dass … verteidigt wurde“).",
				chips: [
					[c("nom", "Custōs videt", "Präs."), c("acc", "portam claudī", "geschlossen wird")],
				],
			},
			{
				kind: "text",
				title: "Vorzeitig: PPP im Akkusativ + esse!",
				look: "k1 i1",
				text: "Weil das Subjekt des AcI im Akkusativ steht, kongruiert das PPP im vorzeitigen AcI ebenfalls im Akkusativ: *fēminās servātās esse*, *Scīvī Rōmam incendiō dēlētam esse* („Ich wusste, dass Rom durch ein Feuer zerstört worden war“).",
				chips: [
					[c("acc", "fēminās", "Akk. Pl. f."), c("verb", "servātās esse", "PPP Akk. Pl. f. + esse")],
				],
			},
		],
		rounds: [
			tune(
				"2×2-Zeittafel des passiven AcI",
				"Stelle dreimal genau die verlangte deutsche Übersetzung ein.",
				[
					{ id: "k", label: "Kopfverb", stops: ["Sciō (Präs.)", "Scīvī (Perf.)"] },
					{ id: "i", label: "Passiv-Infinitiv", stops: ["dēfendī (gleichz.)", "captam esse (vorz.)"] },
				],
				[0, 0],
				([k, i]) =>
					[
						"*Sciō urbem dēfendī.* (… verteidigt wird)",
						"*Sciō urbem captam esse.* (… eingenommen worden ist)",
						"*Scīvī urbem dēfendī.* (… verteidigt wurde)",
						"*Scīvī urbem captam esse.* (… eingenommen worden war)",
					][k * 2 + i],
				[
					["„Ich wusste, dass die Stadt verteidigt wurde.“", ([k, i]) => k === 1 && i === 0, "Vergangenheit *Scīvī* + gleichzeitig *dēfendī*."],
					["„Ich weiß, dass die Stadt eingenommen worden ist.“", ([k, i]) => k === 0 && i === 1, "Präsens *Sciō* + vorzeitig *captam esse*."],
					["„Ich wusste, dass die Stadt eingenommen worden war.“", ([k, i]) => k === 1 && i === 1, "Vergangenheit *Scīvī* + vorzeitig *captam esse*."],
				],
				"Die 2×2-Zeittafel des passiven AcI beherrschst du aus dem Effeff!",
			),
			stones(
				"PPP im Akkusativ angleichen",
				"Setze im vorzeitigen passiven AcI die genaue Akkusativ-Endung ans PPP. Eine Endung bleibt übrig.",
				[
					["*urbem* (Akk. Sg. f.) … *esse*", "dēlēt", "-am", "urbem dēlētam esse", "acc", "*urbem* ist Akkusativ Singular Femininum → *-am*."],
					["*fēminās* (Akk. Pl. f.) … *esse*", "servāt", "-ās", "fēminās servātās esse", "verb", "*fēminās* ist Akkusativ Plural Femininum → *-ās*."],
					["*mīlitēs* (Akk. Pl. m.) … *esse*", "capt", "-ōs", "mīlitēs captōs esse", "nom", "*mīlitēs* ist Akkusativ Plural Maskulinum → *-ōs*."],
					["*templa* (Akk. Pl. n.) … *esse*", "servāt", "-a", "templa servāta esse", "abl", "*templa* ist Akkusativ Plural Neutrum → *-a*."],
				],
				"Perfekte KNG-Kongruenz im AcI!",
				[["-us", "Im AcI steht das Subjekt im Akkusativ, nie im Nominativ *-us*!"]],
			),
			mixer(
				"Meldungen im passiven AcI übersetzen",
				"Wähle in jeder Zeile das genau passende deutsche Tempus.",
				["k0 i0", "k1 i0", "k0 i1", "k1 i1"],
				[
					[
						"*Custōs videt portam claudī:* Der Wächter sieht, dass das Tor",
						[
							["~geschlossen wird.", "Richtig: Präsens *videt* + Inf. Präs. Passiv *claudī*.", true],
							["~geschlossen worden war.", "Vorvergangenheit bräuchte *vīdit* + *clausam esse*."],
						],
					],
					[
						"*Scīvī Rōmam incendiō dēlētam esse:* Ich wusste, dass Rom durch ein Feuer",
						[
							["~zerstört worden war.", "Genau: Vergangenheit *Scīvī* + vorzeitig *dēlētam esse*.", true],
							["~zerstört wird.", "Beide Verbformen stehen in der Vergangenheit!"],
						],
					],
					[
						"*Puerī audīvērunt lēgēs servātās esse:* Die Jungen hörten, dass die Gesetze",
						[
							["~bewahrt worden waren.", "Treffer: *audīvērunt* + vorzeitiger Passiv-Infinitiv.", true],
							["~die Bürger bewahrten.", "Aktiv wäre *servāvisse*, hier steht Passiv *servātās esse*!"],
						],
					],
				],
				"Jede passive AcI-Zeitstufe sitzt!",
			),
		],
		tips: [
			"*dīxit* (Vergangenheit) + *capta esse* (vorzeitig Passiv) → welche deutsche Zeitstufe?",
			"*urbem* ist Akkusativ Singular Femininum – passe *dēlēt-* in KNG an!",
			"*audīvit* (Vergangenheit) + Infinitiv Präsens Passiv *dēlērī* (gleichzeitig!).",
		],
		slips: [
			"„eingenommen werde“ wäre gleichzeitig (*capī*), nicht vorzeitig (*capta esse*).",
			"*ab hostibus* zeigt das Passiv („von den Feinden“), nicht dass die Feinde Subjekt des *dass*-Satzes wären.",
		],
		extra: reqChoice(
			"p3",
			"Welche Infinitivform passt in den gleichzeitigen passiven AcI *Custōs videt portam ___* („geschlossen / gerettet werden“)?",
			"claudī / servārī",
			[
				["claudere / servāre", "Das sind aktive Infinitive („schließen / retten“), keine passiven!"],
				["clausam esse / servātam esse", "Das sind Infinitive Perfekt Passiv (vorzeitig), gefragt ist Gleichzeitigkeit."],
			],
			"Genau: Für den gleichzeitigen passiven AcI steht der Infinitiv Präsens Passiv (*claudī* / *servārī*).",
			"Suche den Infinitiv **Präsens Passiv**.",
		),
		bonus: [
			bonusChoice(
				"b1",
				"Übersetze bei Vergangenheit des Kopfverbs genau: *Scīvī Rōmam incendiō dēlētam esse.*",
				"~Ich wusste, dass Rom durch ein Feuer zerstört worden war.",
				[
					["~Ich wusste, dass Rom durch ein Feuer zerstört wurde.", "*dēlētam esse* ist vorzeitig (Infinitiv Perfekt Passiv), nicht gleichzeitig (*dēlērī*)!"],
					["~Ich weiß, dass Rom ein Feuer zerstört hat.", "*Scīvī* ist Vergangenheit und *dēlētam esse* ist Passiv."],
				],
				"Richtig: Vergangenheit *Scīvī* + vorzeitiges Passiv *dēlētam esse* ergibt Vorvergangenheit Passiv („zerstört worden war“).",
			),
			bonusType(
				"b2",
				"Ergänze das KNG-passende PPP im Akkusativ: *Nūntius dīxit fēminās ___ esse* („dass die Frauen gerettet worden waren“, zu *servāre*).",
				["servātās", "servatas"],
				"Genau: Das PPP kongruiert mit dem AcI-Akkusativsubjekt *fēminās* (Akk. Pl. f.) → *servātās esse*.",
				"Beuge *servātus, -a, -um* im Akkusativ Plural Femininum passend zu *fēminās*.",
			),
		],
		again: "Zeittafel zum passiven AcI öffnen",
		jobs: [
			"Übersetze die vier passiven AcI-Sätze jeweils mit genauem Tempus",
			"Vergleiche den aktiven und passiven AcI am Beispiel *epistulam scrībere / scrībī*",
		],
		starts: [
			"~a) Die Bürger wissen, dass …",
			"~b) Die Bürger wussten, dass …",
		],
		topic: "Der passive AcI (gleichzeitig & vorzeitig)",
		card: ["Scīvī Rōmam dēlētam esse.", "Ich wusste, dass Rom zerstört worden war."],
	},

	/* ---------- 23. l6-participium-coniunctum ---------- */
	{
		id: "l6-participium-coniunctum",
		picture: pcScene,
		finalLook: "2",
		hook: "Eine KNG-Klammer, vier elegante deutsche Übersetzungen: Klick alle vier Wege für *Urbs [ab hostibus capta] ardēbat* durch!",
		found: "Ein PC grenzt du über die KNG-Brücke ab und übersetzt es als Relativsatz, Adverbialsatz, Beiordnung oder Präpositionalausdruck.",
		explore: {
			kind: "choose",
			options: [
				{
					text: "~Relativsatz",
					say: "„Die Stadt, die von den Feinden eingenommen worden war, brannte.“ – immer sicher!",
				},
				{
					text: "~Adverbialsatz",
					say: "„Nachdem die Stadt … eingenommen worden war, brannte sie.“ – zeitlich, kausal oder konzessiv.",
				},
				{
					text: "~Beiordnung",
					say: "„Die Stadt wurde von den Feinden eingenommen und brannte.“ – flüssiges Deutsch mit „und“.",
				},
				{
					text: "~Präpositional",
					say: "„Nach der Einnahme durch die Feinde brannte die Stadt.“ – kurz wie *post urbem captam*.",
				},
			],
		},
		pieces: [
			{
				kind: "text",
				title: "Die PC-Klammer über KNG finden",
				look: "0",
				text: "Ein Participium Coniunctum (PC) bildet eine Satzklammer durch KNG-Übereinstimmung zwischen einem Bezugswort (*dux, urbs*) und einem Partizip (PPA oder PPP). Alles dazwischen (*ab hostibus*) gehört zur Partizipialgruppe!",
				chips: [
					[c("nom", "Hannibal", "Bezugswort"), c("abl", "[ā Scīpiōne", "im PC-Block"), c("verb", "victus]", "PPP in KNG"), c("nom", "rediit")],
				],
			},
			{
				kind: "text",
				title: "Vier Übersetzungswege fürs PC",
				look: "2",
				text: "Du hast vier bewährte Standardwege: 1. Attribut / Relativsatz · 2. Adverbialsatz (*als / nachdem / während / weil / obwohl*) · 3. Beiordnung mit „und“ · 4. Präpositionalausdruck (besonders *post urbem captam* = „nach der Einnahme der Stadt“).",
				chips: [
					[c("nom", "~Relativsatz"), c("verb", "~Adverbialsatz"), c("gen", "~Beiordnung"), c("dat", "~Präpositional")],
				],
			},
			{
				kind: "text",
				title: "Zeitverhältnis und Signalwort tamen",
				look: "3",
				text: "PPA im PC ist gleichzeitig aktiv (*während*), PPP vorzeitig passiv (*nachdem*). Steht *tamen* („dennoch“) im Satz, wählst du konzessives „obwohl“: *Cōnsul vulnerātus tamen diū pugnāvit* („Obwohl der Konsul verwundet worden war, kämpfte er dennoch lange“).",
				chips: [
					[c("nom", "Cōnsul vulnerātus", "Obwohl verwundet"), c("dat", "tamen diū pugnāvit", "kämpfte er dennoch lange")],
				],
			},
		],
		rounds: [
			mark(
				"text",
				"PC-Klammern abgrenzen",
				"Tippe im Satz genau die drei Wörter der PC-Gruppe *[ab hostibus victus]* an (ohne das Hauptverb und Objekt!).",
				[
					["Dux", "Bezugswort (Nom. Sg. m.) – jetzt markiere den eingeschobenen Block samt Partizip!"],
					["ab", "Treffer: Beginn der Erweiterung im PC.", true],
					["hostibus", "Treffer: Urheber im PC.", true],
					["victus", "Treffer: PPP in KNG zu *Dux* schließt den PC-Block!", true],
					["pācem", "Objekt des Hauptsatzes."],
					["petīvit.", "Hauptprädikat."],
				],
				"PC-Block sauber eingeklammert!",
			),
			place(
				"rows",
				"Die vier Auflösungswege zuordnen",
				"Verbinde jede deutsche Übersetzung von *Urbs [ab hostibus capta] ardēbat* mit ihrer Methode.",
				[
					["rel", "Relativsatz", "nom"],
					["adv", "Adverbialsatz", "verb"],
					["bei", "Beiordnung mit „und“", "gen"],
					["praep", "Präpositionalausdruck", "dat"],
				],
				[
					["~Die Stadt, die von den Feinden eingenommen worden war, brannte.", "rel", "Eingeleitet mit Relativpronomen „die“."],
					["~Nachdem die Stadt von den Feinden eingenommen worden war, brannte sie.", "adv", "Eingeleitet mit Subjunktion „nachdem“."],
					["~Die Stadt wurde von den Feinden eingenommen und brannte.", "bei", "Zwei Hauptsätze verbunden durch „und“."],
					["~Nach der Einnahme durch die Feinde brannte die Stadt.", "praep", "Präposition „Nach“ + Nomen „Einnahme“."],
				],
				"Alle vier Standardwege fürs PC beherrschst du sicher!",
			),
			mixer(
				"Sinnrichtung treffen",
				"Wähle dreimal die treffende PC-Übersetzung.",
				["0", "1", "2", "4"],
				[
					[
						"*Mīles [patriam dēfendēns] cecidit* (PPA):",
						[
							["~Während der Soldat das Vaterland verteidigte, fiel er.", "Genau: PPA *dēfendēns* ist gleichzeitig und aktiv.", true],
							["~Nachdem der Soldat verteidigt worden war, fiel er.", "Das wäre ein PPP (vorzeitig passiv), nicht das PPA *dēfendēns*!"],
						],
					],
					[
						"*Cōnsul vulnerātus tamen diū pugnāvit*:",
						[
							["~Obwohl der Konsul verwundet war, kämpfte er dennoch lange.", "Richtig: *tamen* verlangt die konzessive Auflösung „obwohl“.", true],
							["~Weil der Konsul verwundet war, floh er sofort.", "Weder Sinn noch Verb (*pugnāvit* = kämpfte!) passen zu „weil“."],
						],
					],
					[
						"*post urbem captam*:",
						[
							["~nach der Einnahme der Stadt", "Treffer: feste Präpositionalauflösung mit Verbalnomen.", true],
							["~hinter der Stadt, die erobert hatte", "*post* ist hier zeitlich („nach“) und *captam* ist passiv."],
						],
					],
				],
				"Stark! Du löst jedes PC flüssig und sinnvoll auf.",
			),
		],
		tips: [
			"Präposition *post* (zeitlich „nach“) + Nomen + PPP übersetzt man mit Verbalnomen.",
			"*vocātī* ist ein PPP (3. Stammform): vorzeitig und …?",
			"Das Signalwort *tamen* („dennoch“) weist auf welche einräumende Subjunktion?",
		],
		slips: [
			"*post* meint hier Zeit („nach“), und *captam* ist passiv, nicht aktiv.",
			"*post* heißt „nach“, nicht „bevor“ (*ante*).",
		],
		extra: reqChoice(
			"p3",
			"Welche vier Standardmöglichkeiten hast du, ein Participium Coniunctum ins Deutsche zu übersetzen?",
			"~Relativsatz, Adverbialsatz, Beiordnung („und“), Präpositional",
			[
				["~Nur Wort-für-Wort, Imperativ, Frage und Ausruf im Hauptsatz", "Imperativ und Frage sind Satzarten, keine PC-Auflösungen."],
				["~Infinitiv mit „zu“, dass-Satz, doppelter Akkusativ und Vokativ", "Ein *dass*-Satz löst einen AcI auf, kein Participium Coniunctum!"],
			],
			"Genau: 1. Attribut/Relativsatz · 2. Adverbialsatz (*als/nachdem/während/weil/obwohl*) · 3. Beiordnung mit „und“ · 4. Präpositionalausdruck.",
			"Denke an die vier Tafeln aus Schritt 1.",
		),
		bonus: [
			bonusChoice(
				"b1",
				"Übersetze mit der richtigen Sinnrichtung (*tamen*): *Cōnsul vulnerātus tamen diū pugnāvit.*",
				"~Obwohl er verwundet war, kämpfte der Konsul lange.",
				[
					["~Nachdem der Konsul jemanden verwundet hatte, ruhte er lange.", "*vulnerātus* ist PPP (passiv!), und *pugnāvit* heißt „kämpfte“."],
					["~Weil der Konsul verwundet war, kämpfte er dennoch lange.", "„Weil“ und „dennoch“ widersprechen einander – *tamen* zeigt „obwohl“!"],
				],
				"Genau: Das Signalwort *tamen* („dennoch“) führt zur konzessiven PC-Auflösung „Obwohl der Konsul verwundet worden war, kämpfte er dennoch lange“.",
			),
			bonusTap(
				"b2",
				"Tippe im Satz genau die zwei Wörter an, die über KNG die PC-Klammer spannen (Bezugswort und Partizip).",
				["Dux", "ab", "hostibus", "victus", "pācem", "petīvit."],
				[0, 3],
				"Richtig: *Dux* (Nom. Sg. m.) und *victus* (Nom. Sg. m.) rahmen *ab hostibus* als PC-Klammer ein.",
				"Suche das Subjekt im Nominativ Singular Maskulinum und das KNG-gleiche PPP.",
			),
		],
		again: "PC-Leitfaden noch einmal öffnen",
		jobs: [
			"Setze die PC-Klammer, bestimme Bezugswort + Partizip und gib zwei Übersetzungen an",
			"Übersetze den Satz über die Karthager in zwei verschiedenen PC-Varianten",
		],
		starts: [
			"~Bezugswort: nautae ↔ Partizip: …",
			"~Relativsatz: Die Seeleute, die …",
			"~Adverbialsatz: Weil die Seeleute …",
		],
		topic: "Das Participium Coniunctum (PC)",
		card: ["Cōnsul vulnerātus tamen pugnāvit.", "Obwohl verwundet, kämpfte der Konsul dennoch."],
	},
];
