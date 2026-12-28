// Stage 3 (Verben: Passiv, Konjunktiv & Partizipien — Thermae): 6 studio lessons.
// Every Latin paradigm form is computed from forms.ts!
import {
	VERBS6,
	conjugateActive,
	conjugatePassive,
	conjugateSubjImpf,
	conjugateSubjImpfFromInf,
	conjugateSubjPlusq,
	declinePpa,
	declinePpaIre,
	declinePpp,
	infinitivePassivePerf,
	infinitivePassivePres,
} from "../forms";
import {
	konjImpfScene,
	konjPlusqScene,
	passivPerfScene,
	passivPresScene,
	ppaScene,
	pppScene,
} from "../scenes/thermae";
import type { StudioLesson } from "../types";
import {
	bonusChoice,
	bonusType,
	c,
	mark,
	mixer,
	place,
	reqChoice,
	stones,
	tune,
} from "./make";

const { vocare, servare, mittere, defendere, capere, audire } = VERBS6;

export const THERMAE: StudioLesson[] = [
	/* ---------- 11. l6-genus-verbi-passiv-praesens ---------- */
	{
		id: "l6-genus-verbi-passiv-praesens",
		picture: passivPresScene,
		finalLook: "v1 t0",
		hook: "Schalte von Aktiv auf Passiv um und beobachte, wie sich der Handlungspfeil zwischen Soldat und Stadt umdreht!",
		found: "Im Passiv erleidet das Subjekt die Handlung; der Präsensstamm nutzt *-r, -ris, -tur, -mur, -minī, -ntur*.",
		explore: {
			kind: "tune",
			controls: [
				{ id: "v", label: "Genus Verbi", stops: ["~Aktiv", "~Passiv"] },
				{ id: "t", label: "Tempus", stops: ["~Präsens", "~Imperfekt", "~Futur I"] },
			],
			start: [0, 0],
			read: ([v, t]) => {
				const form =
					v === 1
						? conjugatePassive(defendere, t, 2)
						: conjugateActive(defendere, t, 2);
				const de =
					v === 1
						? ["wird verteidigt", "wurde verteidigt", "wird verteidigt werden"][t]
						: ["verteidigt", "verteidigte", "wird verteidigen"][t];
				return v === 1
					? `*Urbs ā mīlite ${form}.* — Die Stadt ${de}.`
					: `*Mīles urbem ${form}.* — Der Soldat ${de} die Stadt.`;
			},
			goal: ([v, t]) => v === 1 && t === 0,
		},
		pieces: [
			{
				kind: "text",
				title: "Passiv-Personalendungen am Präsensstamm",
				look: "v1 t0",
				text: "Für Präsens, Imperfekt und Futur I tauscht du die Aktivendungen einfach gegen die sechs Passivendungen: *-r (-or), -ris, -tur, -mur, -minī, -ntur* (z. B. *dēfenduntur* = sie werden verteidigt).",
				chips: [
					[c("verb", conjugatePassive(vocare, 0, 0), "1. Sg."), c("verb", conjugatePassive(vocare, 0, 2), "3. Sg."), c("verb", conjugatePassive(defendere, 0, 5), "3. Pl.")],
				],
			},
			{
				kind: "text",
				title: "Zwei Fallen: 2. Sg. und Infinitiv Präsens Passiv",
				look: "v1 t2",
				text: "Achte auf *mitteris* (Präs., kurzes *-e-*) vs. *mittēris* (Fut. I, langes *-ē-*) und *vocāberis* (*-be-*, nie *-bi-*!). Der Infinitiv Präsens Passiv endet bei a-/e-/i-Verben auf *-rī* (*vocārī, audīrī*), bei konsonantischen und kurzvokalischen Verben aber nur auf *-ī* (*mittī, capī, dūcī*).",
				chips: [
					[c("nom", infinitivePassivePres(vocare), "a-Konj. -rī"), c("dat", infinitivePassivePres(mittere), "kons. nur -ī"), c("acc", infinitivePassivePres(capere), "kurz-i nur -ī")],
				],
			},
			{
				kind: "text",
				title: "Urheber (Person) vs. Mittel (Sache)",
				look: "v1 t1",
				text: "Wer handelt im Passivsatz? Eine handelnde Person steht mit *ā/ab* + Ablativ (*ā mīlitibus* = von den Soldaten), eine Sache oder ein Werkzeug im bloßen Ablātīvus īnstrūmentī (*gladiō*, *ignī* = durch das Schwert / durch Feuer).",
				chips: [
					[c("abl", "ā mīlitibus", "Person: ā/ab + Abl."), c("abl", "gladiō / ignī", "Sache: bloßer Abl.")],
				],
			},
		],
		rounds: [
			tune(
				"Passiv-Schalter an den Thermen",
				"Stelle dreimal die verlangte Verbform ein.",
				[
					{ id: "v", label: "Genus Verbi", stops: ["~Aktiv", "~Passiv"] },
					{ id: "t", label: "Tempus", stops: ["~Präsens", "~Imperfekt", "~Futur I"] },
				],
				[0, 0],
				([v, t]) =>
					`*${v === 1 ? conjugatePassive(defendere, t, 2) : conjugateActive(defendere, t, 2)}*`,
				[
					["Die Stadt wird verteidigt (Passiv Präsens).", ([v, t]) => v === 1 && t === 0, "Passiv + Präsens → *dēfenditur*."],
					["Die Stadt wurde verteidigt (Passiv Imperfekt).", ([v, t]) => v === 1 && t === 1, "Passiv + Imperfekt → *dēfendēbātur*."],
					["Die Stadt wird verteidigt werden (Passiv Futur I).", ([v, t]) => v === 1 && t === 2, "Passiv + Futur I → *dēfendētur*."],
				],
				"Präsens, Imperfekt und Futur I im Passiv sitzen!",
			),
			stones(
				"Passiv-Endungen einklicken",
				"Setze jede Endung an den richtigen Stamm. Ein Stein bleibt übrig.",
				[
					["sie werden verteidigt (3. Pl. Präs.)", "dēfend", "-untur", conjugatePassive(defendere, 0, 5), "verb", "Konsonantische 3. Pl. Passiv endet auf *-untur*."],
					["er wurde gerufen (3. Sg. Impf.)", "vocābā", "-tur", conjugatePassive(vocare, 1, 2), "abl", "3. Sg. Passiv endet auf *-tur*."],
					["geschickt werden (Inf. Präs. Pass., kons.)", "mitt", "-ī", infinitivePassivePres(mittere), "dat", "Konsonantische Verben bilden den Passivinfinitiv mit bloßem *-ī*."],
					["gerufen werden (Inf. Präs. Pass., a-Konj.)", "vocā", "-rī", infinitivePassivePres(vocare), "nom", "Die a-Konjugation bildet den Passivinfinitiv auf *-ārī*."],
				],
				"Alle Passiv-Endungen perfekt platziert!",
				[["-erī", "In der konsonantischen Konjugation fällt *-ere* ganz weg: *mittī*, nie *mitterī*!"]],
			),
			place(
				"boxes",
				"Person oder Sache im Passivsatz?",
				"Ordne die sechs Ablativ-Ausdrücke richtig zu.",
				[
					["person", "Handelnde Person (*ā/ab* + Abl.)", "verb"],
					["sache", "Sache / Mittel (bloßer Ablativ)", "abl"],
				],
				[
					["ā mīlitibus", "person", "*ā* + Ablativ benennt handelnde Personen."],
					["ā cōnsule", "person", "Der Konsul ist eine Person → *ā cōnsule*."],
					["ab hostibus", "person", "Vor *h-* steht *ab* + handelnde Personen."],
					["gladiō", "sache", "Das Schwert ist ein Werkzeug → bloßer Ablativ."],
					["ignī", "sache", "Feuer ist eine Sache → bloßer Ablativ."],
					["ferrō", "sache", "Eisen / Waffe ist ein Mittel → bloßer Ablativ."],
				],
				"Urheber und Werkzeug trennst du jetzt blitzschnell!",
			),
		],
		tips: [
			"*dūcere* ist konsonantisch – beim Passivinfinitiv fällt das ganze *-ere* weg!",
			"Imperfekt von *vocāre* hat *-bā-* + Passivendung 3. Pl. (*-ntur*).",
			"*capere* (kurzvok. i-Konj.) bildet den Infinitiv Präsens Passiv wie *mittere* auf bloßes *-ī*.",
		],
		slips: [
			"Bei konsonantischen Verben verschwindet *-ere* komplett: *dūcī*, nicht *dūcerī*.",
			"*-īrī* gehört nur zur echten i-Konjugation (*audīrī*), nicht zu *dūcere*.",
		],
		extra: reqChoice(
			"p3",
			"Wie unterscheidest du im Passivsatz eine handelnde Person von einer Sache?",
			"~Person: ā/ab + Ablativ; Sache: bloßer Ablativ",
			[
				["~Person im bloßen Ablativ, Sache immer mit ā/ab + Akkusativ", "Genau umgekehrt: *ā/ab* steht bei der Person und regiert den Ablativ, nicht den Akkusativ."],
				["~Beide stehen immer mit der Präposition cum + Dativ", "*cum* regiert den Ablativ und drückt Begleitung aus, nicht den Urheber im Passiv."],
			],
			"Richtig: Die handelnde Person steht mit *ā/ab* + Ablativ (*ā mīlitibus*), die Sache im bloßen Ablātīvus īnstrūmentī (*gladiō / ignī*).",
			"Denke an *Urbs ā mīlite dēfenditur* vs. *ferrō*.",
		),
		bonus: [
			bonusType(
				"b1",
				"Bilde die 3. Person Plural Präsens Passiv von *dēfendere* („sie werden verteidigt“): ___",
				[conjugatePassive(defendere, 0, 5), "defenduntur"],
				"Genau: *dēfend-* + *-untur* → *dēfenduntur*.",
				"Setze die Passivendung der 3. Pl. (*-ntur*) an den Stamm von *dēfendere* (*dēfendunt → …*).",
			),
			bonusChoice(
				"b2",
				"Woran unterscheidest du die beiden Formen *mitteris* und *mittēris*?",
				"~mitteris (-e-) = Präsens; mittēris (-ē-) = Futur I",
				[
					["~mitteris ist Perfekt Passiv, mittēris ist Imperfekt Passiv.", "Das Imperfekt hat *-bā-* (*mittēbāris*) und das Perfekt Passiv steht mit PPP + *es* (*missus es*)."],
					["~Beide sind Infinitiv Präsens Passiv von mittere.", "Der Infinitiv Präsens Passiv heißt *mittī*."],
				],
				"Genau: In der 2. Sg. kons. Passiv zeigt kurzes *-e-* (*mitteris*) das Präsens und langes *-ē-* (*mittēris*) das Futur I.",
			),
		],
		again: "Passiv-Übersicht noch einmal öffnen",
		jobs: [
			"Verwandle beide Aktivsätze ins Passiv und übersetze das Ergebnis",
			"Bestimme *monēberis*, *mittēris* und *mitteris* nach Konjugation, Tempus und Person",
		],
		starts: [
			"~a) Epistula ā senātōre …",
			"~b) Oppidum ab hostibus …",
		],
		topic: "Passiv am Präsensstamm & Infinitiv Präsens Passiv",
		card: ["Urbs ā mīlite dēfenditur.", "Die Stadt wird vom Soldaten verteidigt."],
	},

	/* ---------- 12. l6-passiv-perfektstamm ---------- */
	{
		id: "l6-passiv-perfektstamm",
		picture: passivPerfScene,
		finalLook: "g1 t1",
		hook: "Stelle das Subjekt auf *Fēminae* (f. Pl.) und das Tempus auf Plusquamperfekt Passiv – sieh, wie sich beide Steine anpassen!",
		found: "Perfekt-, Plusquamperfekt- und Futur-II-Passiv bestehen aus KNG-angepasstem PPP + einer Form von *esse*.",
		explore: {
			kind: "tune",
			controls: [
				{ id: "g", label: "Subjekt", stops: ["Cīvis (m. Sg.)", "Fēminae (f. Pl.)", "Templum (n. Sg.)"] },
				{ id: "t", label: "Tempus", stops: ["~Perfekt", "~Plusquamperfekt", "~Futur II"] },
			],
			start: [0, 0],
			read: ([g, t]) => {
				const subj = ["Cīvis", "Fēminae", "Templum"][g];
				const form = conjugatePassive(servare, t + 3, g === 1 ? 5 : 2, g);
				const de = [
					["Der Bürger wurde gerettet", "Der Bürger war gerettet worden", "Der Bürger wird gerettet worden sein"],
					["Die Frauen wurden gerettet", "Die Frauen waren gerettet worden", "Die Frauen werden gerettet worden sein"],
					["Der Tempel wurde gerettet", "Der Tempel war gerettet worden", "Der Tempel wird gerettet worden sein"],
				][g][t];
				return `*${subj} ${form}.* — ${de}.`;
			},
			goal: ([g, t]) => g === 1 && t === 1,
		},
		pieces: [
			{
				kind: "text",
				title: "Der Baukasten: PPP + esse",
				look: "g0 t0",
				text: "Alle drei Tempora am Perfektstamm bildet das Passiv zusammengesetzt aus dem PPP (3. Stammform) und einer Form von *esse*: *sum/est* = Perfekt, *eram/erat* = Plusquamperfekt, *erō/erit* = Futur II.",
				chips: [
					[c("verb", conjugatePassive(servare, 3, 2, 0), "wurde gerettet"), c("dat", conjugatePassive(servare, 4, 2, 0), "war gerettet worden"), c("abl", conjugatePassive(servare, 5, 2, 0), "wird gerettet worden sein")],
				],
			},
			{
				kind: "text",
				title: "KNG-Kongruenz mit dem Subjekt",
				look: "g1 t0",
				text: "Das PPP richtet sich wie *bonus, -a, -um* in Kasus, Numerus und Genus genau nach dem Subjekt: *Mārcus laudātus est*, *Fēminae servātae sunt*, *Oppidum captum est*, *Lēgēs datae sunt*.",
				chips: [
					[c("nom", "Lēgēs", "f. Pl."), c("verb", "datae sunt", "PPP f. Pl. + sunt")],
				],
			},
			{
				kind: "text",
				title: "Zeitfalle bei est – und Infinitiv Perfekt Passiv",
				look: "g2 t1",
				text: "Lass dich von *est* nie täuschen! *Epistula missa est* ist Vergangenheit („wurde / ist geschickt worden“), nicht Gegenwart (das wäre *mittitur*!). *Epistula missa erat* ist Vorvergangenheit („war geschickt worden“). Der Infinitiv Perfekt Passiv lautet *PPP + esse* (z. B. *servātus, -a, -um esse*).",
				chips: [
					[c("verb", "missa est", "wurde geschickt"), c("dat", "missa erat", "war geschickt worden")],
					[c("nom", infinitivePassivePerf(servare), "Inf. Perf. Pass.")],
				],
			},
		],
		rounds: [
			tune(
				"Perfektstamm-Passiv einstellen",
				"Stelle dreimal das verlangte Subjekt und Tempus ein.",
				[
					{ id: "g", label: "Subjekt", stops: ["Cīvis (m. Sg.)", "Fēminae (f. Pl.)", "Templum (n. Sg.)"] },
					{ id: "t", label: "Tempus", stops: ["~Perfekt", "~Plusquamperfekt", "~Futur II"] },
				],
				[0, 0],
				([g, t]) =>
					`*${["Cīvis", "Fēminae", "Templum"][g]} ${conjugatePassive(servare, t + 3, g === 1 ? 5 : 2, g)}*`,
				[
					["Die Frauen wurden gerettet (f. Pl., Perfekt).", ([g, t]) => g === 1 && t === 0, "*Fēminae* + Perfekt → *servātae sunt*."],
					["Der Tempel war gerettet worden (n. Sg., Plusq.).", ([g, t]) => g === 2 && t === 1, "*Templum* + Plusquamperfekt → *servātum erat*."],
					["Der Bürger wird gerettet worden sein (m. Sg., Futur II).", ([g, t]) => g === 0 && t === 2, "*Cīvis* + Futur II → *servātus erit*."],
				],
				"Alle drei Perfektstamm-Tempora im Passiv beherrschst du sicher!",
			),
			stones(
				"KNG am PPP anpassen",
				"Setze die passende PPP-Endung an jeden Stamm. Eine Endung bleibt übrig.",
				[
					["*Cīvis* (m. Sg.) … *est*", "servāt", "-us", "servātus est (m. Sg.)", "nom", "*Cīvis* ist Maskulinum Singular → *-us*."],
					["*Urbs* (f. Sg.) … *est*", "capt", "-a", "capta est (f. Sg.)", "verb", "*Urbs* ist Femininum Singular → *-a*."],
					["*Oppidum* (n. Sg.) … *erat*", "capt", "-um", "captum erat (n. Sg.)", "abl", "*Oppidum* ist Neutrum Singular → *-um*."],
					["*Lēgēs* (f. Pl.) … *sunt*", "dat", "-ae", "datae sunt (f. Pl.)", "dat", "*Lēgēs* ist Femininum Plural → *-ae*."],
				],
				"KNG-Kongruenz fehlerfrei!",
				[["-ōs", "*-ōs* ist Akkusativ Plural Maskulinum, nicht Nominativ."]],
			),
			mixer(
				"Die Zeitstufe exakt treffen",
				"Wähle zu jedem lateinischen Passivsatz die zeitlich genaue Übersetzung.",
				["g0 t0", "g1 t0", "g2 t1", "g1 t1"],
				[
					[
						"*Epistula missa est:* Der Brief",
						[
							["~wurde geschickt / ist geschickt worden", "Richtig: PPP + *est* ist Perfekt Passiv (Vergangenheit).", true],
							["~wird gerade geschickt", "Präsens Passiv hieße *mittitur*, nicht *missa est*!"],
						],
					],
					[
						"*Epistula missa erat:* Der Brief",
						[
							["~war geschickt worden", "Genau: PPP + *erat* ist Plusquamperfekt Passiv.", true],
							["~wurde geschickt", "Das wäre *missa est*, hier steht aber *erat*."],
						],
					],
					[
						"*Urbs dēlētur:* Die Stadt",
						[
							["~wird zerstört", "Treffer: *-tur* am Präsensstamm ist Präsens Passiv.", true],
							["~ist zerstört worden", "Perfekt Passiv wäre *dēlēta est*."],
						],
					],
				],
				"Die *est*-Falle kann dich nicht mehr reinlegen!",
			),
		],
		tips: [
			"Achtung: *capta est* ist Perfekt Passiv (Vergangenheit!), kein Präsens.",
			"*Fēminae* ist Nominativ Plural Femininum – welche Endung bekommt *servāt-*?",
			"Für Plusquamperfekt Passiv („war erbaut worden“) brauchst du das Imperfekt von *esse*.",
		],
		slips: [
			"„wird eingenommen“ wäre Präsens Passiv (*capitur*), nicht *capta est*.",
			"„war eingenommen worden“ wäre Plusquamperfekt Passiv (*capta erat*).",
		],
		extra: reqChoice(
			"p3",
			"Wie unterscheidest du zeitlich *Epistula missa est* und *Epistula missa erat*?",
			"~missa est = Perfekt (wurde); missa erat = Plusq. (war worden)",
			[
				["~missa est = Präsens Passiv (wird geschickt); missa erat = Perfekt Passiv (wurde geschickt)", "Falle! *est* bildet mit dem PPP schon das Perfekt Passiv, niemals das Präsens!"],
				["~missa est = Aktiv Perfekt; missa erat = Futur II Passiv", "Beide Formen sind Passiv; Futur II wäre *missa erit*."],
			],
			"Richtig: *missa est* = Perfekt Passiv („wurde / ist geschickt worden“), *missa erat* = Plusquamperfekt Passiv („war geschickt worden“).",
			"Prüfe das Hilfsverb: Präsens *est* → Perfekt Passiv; Imperfekt *erat* → Plusquamperfekt Passiv.",
		),
		bonus: [
			bonusType(
				"b1",
				"Ergänze das KNG-passende PPP von *dare* (*datus*) im Perfekt Passiv: *Lēgēs ā senātū ___ sunt.*",
				["datae"],
				"Genau: *Lēgēs* ist Nominativ Plural Femininum → *datae sunt* („Die Gesetze wurden vom Senat gegeben“).",
				"Welches Geschlecht und welchen Numerus hat *lēgēs* (*lēx, lēgis f.*)?",
			),
			bonusChoice(
				"b2",
				"Welche Form ist der Infinitiv Perfekt Passiv von *servāre* („gerettet worden sein“)?",
				`${infinitivePassivePerf(servare)} (-a, -um)`,
				[
					[infinitivePassivePres(servare), "*servārī* ist der Infinitiv Präsens Passiv („gerettet werden“)."],
					["servāvisse", "*servāvisse* ist der Infinitiv Perfekt Aktiv („gerettet haben“)."],
				],
				"Richtig: Der Infinitiv Perfekt Passiv besteht immer aus dem PPP + *esse* (*servātus, -a, -um esse*).",
			),
		],
		again: "Übersicht Perfektstamm-Passiv öffnen",
		jobs: [
			"Ergänze die drei KNG-richtigen PPP-Formen und übersetze die Sätze",
			"Erkläre den Unterschied zwischen *urbs dēlētur* und *urbs dēlēta est*",
		],
		starts: [
			"~a) Oppidum captum …",
			"~b) Līberī vocātī …",
			"~c) Lēgēs scrīptae …",
		],
		topic: "Passiv am Perfektstamm (PPP + esse)",
		card: ["Lēgēs ā senātū datae sunt.", "Die Gesetze wurden vom Senat gegeben."],
	},

	/* ---------- 13. l6-konjunktiv-imperfekt ---------- */
	{
		id: "l6-konjunktiv-imperfekt",
		picture: konjImpfScene,
		finalLook: "v2 p2",
		hook: "Wähle das unregelmäßige Verb *posse* und „3. Pl. (-nt)“ – du wirst sehen: Auch hier gilt genau ein einziges Rezept!",
		found: "Konjunktiv Imperfekt = vollständiger Infinitiv Präsens Aktiv + Personalendung – ohne jede Ausnahme!",
		explore: {
			kind: "tune",
			controls: [
				{ id: "v", label: "Infinitiv", stops: ["vocāre", "capere", "posse", "īre"] },
				{ id: "p", label: "Endung", stops: ["~1. Sg. (-m)", "~3. Sg. (-t)", "~3. Pl. (-nt)"] },
			],
			start: [0, 0],
			read: ([v, p]) => {
				const inf = ["vocāre", "capere", "posse", "īre"][v];
				const pIdx = [0, 2, 5][p];
				return `*${inf}* + *${["-m", "-t", "-nt"][p]}* → *${conjugateSubjImpfFromInf(inf, pIdx, false)}*`;
			},
			goal: ([v, p]) => v === 2 && p === 2,
		},
		pieces: [
			{
				kind: "text",
				title: "Die drei Modi: Indikativ, Imperativ, Konjunktiv",
				look: "v0 p1",
				text: "Der Indikativ nennt Tatsachen (*pugnat*), der Imperativ gibt Befehle (*Pugnā!*). Der Konjunktiv drückt Vorgestelltes, Unwirkliches, Absichten oder Folgen aus.",
				chips: [
					[c("nom", "dīcēbat", "Indikativ"), c("verb", "dīceret", "Konjunktiv Impf.")],
				],
			},
			{
				kind: "text",
				title: "Eine Grundformel ohne Ausnahme",
				look: "v2 p1",
				text: "Nimm immer den vollständigen Infinitiv Präsens Aktiv und hänge die Personalendung an: Aktiv *-m, -s, -t, -mus, -tis, -nt*, Passiv *-r, -ris, -tur, -mur, -minī, -ntur*. Das gilt sogar für *essem, possem, vellem, nōllem, māllem* und *īrem*!",
				chips: [
					[c("verb", conjugateSubjImpf(vocare, 2, false), "vocāre + -t"), c("dat", conjugateSubjImpf(capere, 5, false), "capere + -nt")],
					[c("abl", conjugateSubjImpfFromInf("posse", 2, false), "posse + -t"), c("gen", conjugateSubjImpfFromInf("īre", 0, false), "īre + -m")],
				],
			},
			{
				kind: "text",
				title: "Passiv und typischer Irrealis-Klang",
				look: "v1 p2",
				text: "Auch im Passiv klebst du die Passivendung direkt an den Infinitiv Präsens Aktiv: *vocārer, vocārēris, vocārētur*, *caperentur*. Im Bedingungssatz heißt *Sī tū ab amīcō vocārēris, quid responderēs?* „Wenn du von dem Freund gerufen würdest, was würdest du antworten?“",
				chips: [
					[c("verb", conjugateSubjImpf(vocare, 1, true), "du gerufen würdest"), c("nom", "responderēs", "du würdest antworten")],
				],
			},
		],
		rounds: [
			tune(
				"Konjunktiv-Imperfekt-Maschine",
				"Stelle dreimal die verlangte Form im Konjunktiv Imperfekt ein.",
				[
					{ id: "v", label: "Infinitiv", stops: ["vocāre", "capere", "posse", "īre"] },
					{ id: "p", label: "Endung", stops: ["~1. Sg. (-m)", "~3. Sg. (-t)", "~3. Pl. (-nt)"] },
				],
				[0, 0],
				([v, p]) =>
					`*${conjugateSubjImpfFromInf(["vocāre", "capere", "posse", "īre"][v], [0, 2, 5][p], false)}*`,
				[
					["3. Pl. Konj. Impf. Aktiv von *capere*.", ([v, p]) => v === 1 && p === 2, "*capere* + *-nt* → *caperent*."],
					["3. Sg. Konj. Impf. Aktiv von *posse*.", ([v, p]) => v === 2 && p === 1, "*posse* + *-t* → *posset*."],
					["3. Sg. Konj. Impf. Aktiv von *īre*.", ([v, p]) => v === 3 && p === 1, "*īre* + *-t* → *īret*."],
				],
				"Infinitiv + Endung klappt bei jedem Verb!",
			),
			stones(
				"Aktiv und Passiv an den Infinitiv klicken",
				"Klicke jede Endung an den passenden Infinitiv. Eine Endung bleibt übrig.",
				[
					["3. Sg. Aktiv (*vocāre*)", "vocāre", "-t", conjugateSubjImpf(vocare, 2, false), "nom", "*vocāre* + *-t* = *vocāret*."],
					["3. Pl. Aktiv (*capere*)", "capere", "-nt", conjugateSubjImpf(capere, 5, false), "dat", "*capere* + *-nt* = *caperent*."],
					["3. Sg. Passiv (*servāre*)", "servārē", "-tur", conjugateSubjImpf(servare, 2, true), "verb", "*servāre* + *-tur* = *servārētur*."],
					["3. Pl. Passiv (*audīre*)", "audīre", "-ntur", conjugateSubjImpf(audire, 5, true), "abl", "*audīre* + *-ntur* = *audīrentur*."],
				],
				"Aktiv und Passiv im Konjunktiv Imperfekt sitzen!",
				[["-bat", "*-bat* ist Indikativ Imperfekt, kein Konjunktiv!"]],
			),
			place(
				"boxes",
				"Indikativ oder Konjunktiv Imperfekt?",
				"Sortiere die sechs Formen genau nach dem Modus.",
				[
					["ind", "Indikativ Imperfekt (*-ba-*)", "nom"],
					["konj", "Konjunktiv Imperfekt (Infinitiv + Endung)", "verb"],
				],
				[
					["dīcēbat", "ind", "Das Zeichen *-bā-* verrät den Indikativ Imperfekt."],
					["ībat", "ind", "*-ba-* = Indikativ Imperfekt von *īre*."],
					["capiēbantur", "ind", "*-ba-* + *-ntur* = Indikativ Imperfekt Passiv."],
					["dīceret", "konj", "Infinitiv *dīcere* + *-t* = Konjunktiv Imperfekt."],
					["īret", "konj", "Infinitiv *īre* + *-t* = Konjunktiv Imperfekt."],
					["caperentur", "konj", "Infinitiv *capere* + *-ntur* = Konjunktiv Imperfekt Passiv."],
				],
				"Indikativ und Konjunktiv unterscheidest du jetzt auf einen Blick!",
			),
		],
		tips: [
			"Nimm den ganzen Infinitiv *posse* und hänge *-nt* an.",
			"Infinitiv *mittere* + Personalendung 3. Sg. Aktiv (*-t*).",
			"Infinitiv *īre* + Personalendung 1. Sg. Aktiv (*-m*).",
		],
		slips: [
			"*poterant* ist Indikativ Imperfekt („sie konnten“).",
			"*potuissent* ist Konjunktiv Plusquamperfekt (mit *-isse-*).",
		],
		extra: reqChoice(
			"p3",
			"Nach welcher einfachen Grundformel bildest du den Konjunktiv Imperfekt?",
			"~Infinitiv Präsens + Personalendung",
			[
				["~Perfektstamm + -isse- + Personalendung", "Das ist die Formel für den Konjunktiv Plusquamperfekt, nicht für Imperfekt."],
				["~Präsensstamm + -bā- + Personalendung", "Mit *-bā-* bildest du den Indikativ Imperfekt (*vocābat*), nicht den Konjunktiv."],
			],
			"Genau: Vollständiger Infinitiv Präsens Aktiv + Personalendung (z. B. *vocāre* + *-t* = *vocāret*).",
			"Denke an *posse → posset* und *vocāre → vocāret*.",
		),
		bonus: [
			bonusType(
				"b1",
				"Verwandle ins Passiv (3. Pl. Konjunktiv Imperfekt von *capere* = „sie würden gefangen“): ___",
				[conjugateSubjImpf(capere, 5, true)],
				"Richtig: Infinitiv *capere* (mit kurzem *-e-* vor *r*!) + Passivendung *-ntur* → *caperentur*.",
				"Nimm den Infinitiv *capere* und hänge die Passivendung der 3. Pl. (*-ntur*) an.",
			),
			bonusChoice(
				"b2",
				"Wie übersetzt du *Sī tū ab amīcō vocārēris, quid responderēs?* richtig?",
				"~Wenn du vom Freund gerufen würdest, was würdest du antworten?",
				[
					["~Wenn du den Freund gerufen hättest, was hast du ihm geantwortet?", "*vocārēris* ist Passiv und Konjunktiv Imperfekt (Gegenwart, nicht Vergangenheit!)."],
					["~Wenn du vom Freund gerufen wirst, was antwortest du ihm dann?", "Hier stehen Konjunktive (*vocārēris, responderēs*), keine Indikative."],
				],
				"Genau: *vocārēris* (2. Sg. Konj. Impf. Passiv = „gerufen würdest“) und *responderēs* („würdest antworten“).",
			),
		],
		again: "Bauplan Konjunktiv Imperfekt öffnen",
		jobs: [
			"Bilde die vier gesuchten Formen im Konjunktiv Imperfekt nach dem Rezept",
			"Vergleiche Indikativ und Konjunktiv bei den drei Verbpaaren",
		],
		starts: [
			"~a) capere → …",
			"~b) servāre → …",
			"~c) esse → …",
		],
		topic: "Konjunktiv Imperfekt Aktiv und Passiv",
		card: ["vocāret · caperent · posset", "Infinitiv Präsens Aktiv + Endung"],
	},

	/* ---------- 14. l6-konjunktiv-plusquamperfekt ---------- */
	{
		id: "l6-konjunktiv-plusquamperfekt",
		picture: konjPlusqScene,
		finalLook: "m3 p2",
		hook: "Schalte vom Aktiv (*vocāvissem*) aufs Passiv (*mittere f.*) und „sie (3. Pl.)“ um – sieh die beiden Baupläne im Vergleich!",
		found: "Aktiv: Infinitiv Perfekt Aktiv (*-isse*) + Endung; Passiv: KNG-angepasstes PPP + *essem / essēs / esset / essēmus / essētis / essent*.",
		explore: {
			kind: "tune",
			controls: [
				{ id: "m", label: "Verb & Genus Verbi", stops: ["~Aktiv vocāre", "~Aktiv mittere", "~Passiv vocāre (m.)", "~Passiv mittere (f.)"] },
				{ id: "p", label: "Person", stops: ["~ich (1. Sg.)", "~er / sie (3. Sg.)", "~sie (3. Pl.)"] },
			],
			start: [0, 0],
			read: ([m, p]) => {
				const v = m === 0 || m === 2 ? vocare : mittere;
				const pass = m >= 2;
				const g = m === 3 ? 1 : 0;
				const form = conjugateSubjPlusq(v, [0, 2, 5][p], pass, g);
				return `*${form}* (${pass ? "Passiv: PPP + Konj. Impf. von esse" : "Aktiv: Perfektstamm + -isse + Endung"})`;
			},
			goal: ([m, p]) => m === 3 && p === 2,
		},
		pieces: [
			{
				kind: "text",
				title: "Aktiv: das Signalzeichen -isse-",
				look: "m1 p1",
				text: "Im Aktiv erkennst du den Konjunktiv Plusquamperfekt sofort an *-isse-* (also dem Infinitiv Perfekt Aktiv!) + Endung *-m, -s, -t, -mus, -tis, -nt*: *vocāvissem*, *mīsisset*, *vēnisset*, *fuisset*, *potuissēmus*.",
				chips: [
					[c("nom", conjugateSubjPlusq(vocare, 0, false), "1. Sg."), c("verb", conjugateSubjPlusq(mittere, 2, false), "3. Sg."), c("dat", "vēnisset", "zu venīre")],
				],
			},
			{
				kind: "text",
				title: "Passiv: PPP (KNG!) + essem … essent",
				look: "m3 p2",
				text: "Im Passiv nimmt das PPP wie immer die KNG-Endung des Subjekts an; dahinter steht der Konjunktiv Imperfekt von *esse* (*essem, essēs, esset, essēmus, essētis, essent*): *Epistulae missae essent*, *Templa servāta essent*.",
				chips: [
					[c("nom", "Templa", "n. Pl."), c("verb", "servāta essent", "PPP n. Pl. + essent")],
				],
			},
			{
				kind: "text",
				title: "Im Satz: cum-Nebensatz und Irrealis",
				look: "m2 p1",
				text: "In Texten steht der Konjunktiv Plusquamperfekt nach *cum* (vorzeitig: *Cum templa servāta essent* = „Als / Nachdem die Tempel gerettet worden waren“) oder im Irrealis der Vergangenheit (*Sī iuvāre potuissēmus* = „Wenn wir hätten helfen können“).",
				chips: [
					[c("abl", "Cum templa servāta essent", "Als / Nachdem …"), c("dat", "Sī iuvāre potuissēmus", "Wenn wir hätten …")],
				],
			},
		],
		rounds: [
			tune(
				"Konjunktiv-Plusquamperfekt-Werkbank",
				"Stelle dreimal die verlangte Form ein.",
				[
					{ id: "m", label: "Verb & Genus Verbi", stops: ["~Aktiv vocāre", "~Aktiv mittere", "~Passiv vocāre (m.)", "~Passiv mittere (f.)"] },
					{ id: "p", label: "Person", stops: ["~ich (1. Sg.)", "~er / sie (3. Sg.)", "~sie (3. Pl.)"] },
				],
				[0, 0],
				([m, p]) => {
					const v = m === 0 || m === 2 ? vocare : mittere;
					return `*${conjugateSubjPlusq(v, [0, 2, 5][p], m >= 2, m === 3 ? 1 : 0)}*`;
				},
				[
					["3. Sg. Aktiv von *mittere* (*mīsisset*).", ([m, p]) => m === 1 && p === 1, "Aktiv *mittere* + 3. Sg. → *mīsisset*."],
					["3. Sg. Passiv (m.) von *vocāre* (*vocātus esset*).", ([m, p]) => m === 2 && p === 1, "Passiv *vocāre* + 3. Sg. → *vocātus esset*."],
					["3. Pl. Passiv (f.) von *mittere* (*missae essent*).", ([m, p]) => m === 3 && p === 2, "Passiv *mittere* (f.) + 3. Pl. → *missae essent*."],
				],
				"Aktiv und Passiv im Konjunktiv Plusquamperfekt sitzen!",
			),
			stones(
				"Bausteine zusammensetzen",
				"Klicke den richtigen Schlussstein an jede Form. Ein Stein bleibt übrig.",
				[
					["3. Sg. Aktiv (*venīre*)", "vēn", "-isset", "vēnisset", "nom", "Infinitiv Perfekt *vēnisse* + *-t* = *vēnisset*."],
					["1. Pl. Aktiv (*posse*)", "potu", "-issēmus", "potuissēmus", "dat", "Perfektstamm *potu-* + *-issēmus*."],
					["3. Sg. Passiv (*oppidum captum …*)", "captum ", "esset", "captum esset", "verb", "Singular Passiv braucht *esset*."],
					["3. Pl. Passiv (*templa servāta …*)", "servāta ", "essent", "servāta essent", "abl", "Plural Passiv braucht *essent*."],
				],
				"Alle vier Formen perfekt zusammengesetzt!",
				[["erant", "*erant* ist Indikativ Plusquamperfekt, kein Konjunktiv!"]],
			),
			place(
				"boxes",
				"Indikativ oder Konjunktiv Plusquamperfekt?",
				"Trenne die sechs Plusquamperfekt-Formen sauber nach Modus.",
				[
					["ind", "Indikativ Plusquamperfekt (*-era-* / *erat*)", "nom"],
					["konj", "Konjunktiv Plusquamperfekt (*-isse-* / *esset*)", "verb"],
				],
				[
					["vocāverat", "ind", "*-era-* ist das Zeichen des Indikativs Plusquamperfekt."],
					["mīserant", "ind", "*-era-* + *-nt* = Indikativ."],
					["urbs capta erat", "ind", "PPP + *erat* = Indikativ Plusquamperfekt Passiv."],
					["vocāvisset", "konj", "*-isse-* + *-t* = Konjunktiv Plusquamperfekt."],
					["mīsissent", "konj", "*-isse-* + *-nt* = Konjunktiv Plusquamperfekt."],
					["urbs capta esset", "konj", "PPP + *esset* = Konjunktiv Plusquamperfekt Passiv."],
				],
				"Du trennst *-era-* und *-isse-* sowie *erat* und *esset* sicher!",
			),
		],
		tips: [
			"Im Passiv steht das PPP in KNG zu *epistulae* (f. Pl.) plus Konjunktiv Imperfekt von *esse*.",
			"Perfektstamm von *esse* ist *fu-*: hänge *-isse-* + *-t* an.",
			"*cōnsilium* ist Neutrum Singular – wie endet das PPP von *capere*?",
		],
		slips: [
			"*erant* bildet den Indikativ Plusquamperfekt, nicht den Konjunktiv.",
			"*mīsissent* steht im Aktiv, gefragt ist aber das Passiv.",
		],
		extra: reqChoice(
			"p3",
			"Woran erkennst du *vēnisset* sicher als Konjunktiv Plusquamperfekt Aktiv?",
			"~Infinitiv Perfekt vēnisse + -t",
			[
				["~Infinitiv Präsens venīre + -t (wie bei venīret)", "Infinitiv Präsens + Personalendung bildet den Konjunktiv Imperfekt (*venīret*)."],
				["~Perfektstamm vēn- + -era- + -t (wie bei vēnerat)", "*-era-* ist das Signal des Indikativs Plusquamperfekt (*vēnerat*)."],
			],
			"Genau: Infinitiv Perfekt Aktiv *vēnisse* + *-t* → *vēnisset*.",
			"Prüfe das Signal vor *-t*: *-isse-* steht im Konjunktiv Plusquamperfekt.",
		),
		bonus: [
			bonusType(
				"b1",
				"Ergänze den Konjunktiv Plusquamperfekt Aktiv (1. Pl. von *posse*): *Sī iuvāre ___* („Wenn wir hätten helfen können“).",
				["potuissēmus", "potuissemus"],
				"Richtig: Perfektstamm *potu-* + *-issēmus* → *potuissēmus*.",
				"Perfektstamm von *posse* ist *potu-* – füge *-isse-* und die Endung für „wir“ an.",
			),
			bonusChoice(
				"b2",
				"Wie übersetzt du *Cum templa servāta essent* genau?",
				"~Nachdem die Tempel gerettet worden waren",
				[
					["~Als die Tempel gerade von den Bürgern gerettet wurden", "Das wäre Konjunktiv Imperfekt (*servārentur*); *servāta essent* ist vorzeitig (Plusquamperfekt)!"],
					["~Nachdem die Tempel alle Bürger gerettet hatten", "*servāta essent* ist Passiv (PPP + *essent*), nicht Aktiv!"],
				],
				"Genau: *servāta essent* ist Konjunktiv Plusquamperfekt Passiv (vorzeitig, passiv) → „Als / Nachdem die Tempel gerettet worden waren“.",
			),
		],
		again: "Bauplan Konjunktiv Plusquamperfekt öffnen",
		jobs: [
			"Verwandle alle vier Indikativformen in den Konjunktiv Plusquamperfekt",
			"Vergleiche *oppugnārent* und *oppugnāssent* nach Zeitstufe und Bildung",
		],
		starts: [
			"~a) vocāverat → …",
			"~b) mīserant → …",
			"~c) templum aedificātum …",
		],
		topic: "Konjunktiv Plusquamperfekt Aktiv & Passiv",
		card: ["Cum templa servāta essent", "Als / Nachdem die Tempel gerettet worden waren"],
	},

	/* ---------- 15. l6-partizip-praesens-aktiv ---------- */
	{
		id: "l6-partizip-praesens-aktiv",
		picture: ppaScene,
		finalLook: "v2 k2",
		hook: "Schalte auf *īre* und „Nom./Akk. Pl.“ – entdecke, wie sich der Stamm von *iēns* ab dem Genitiv plötzlich ändert!",
		found: "Das PPA (*-ns, -ntis*) ist gleichzeitig und aktiv; bei *īre* springt der Stamm von *iēns* zu *eunt-* (*euntis, euntēs, euntibus*).",
		explore: {
			kind: "tune",
			controls: [
				{ id: "v", label: "Verb", stops: ["vocāre", "capere", "īre"] },
				{ id: "k", label: "Kasus", stops: ["~Nom. Sg.", "~Akk. Sg. m./f.", "~Nom./Akk. Pl.", "~Gen. Pl."] },
			],
			start: [0, 0],
			read: ([v, k]) => {
				const cases: [number, number][] = [[0, 0], [0, 3], [1, 0], [1, 1]];
				const [num, kase] = cases[k];
				const form =
					v === 0
						? declinePpa(vocare, num, kase)
						: v === 1
							? declinePpa(capere, num, kase)
							: declinePpaIre(num, kase);
				return `*${form}*${v === 2 && k > 0 ? " — Stammwechsel zu *eunt-*!" : ""}`;
			},
			goal: ([v, k]) => v === 2 && k === 2,
		},
		pieces: [
			{
				kind: "text",
				title: "Was das PPA ausdrückt",
				look: "v0 k0",
				text: "Ein Partizip ist ein Mittelwort zwischen Verb und Adjektiv. Das Partizip Präsens Aktiv (PPA) drückt immer Gleichzeitigkeit und Aktiv aus: Das Bezugswort führt die Handlung gerade selbst aus (*Mīles pugnāns clāmat* = Der kämpfende Soldat schreit).",
				chips: [
					[c("nom", "Mīles pugnāns", "gleichzeitig + aktiv"), c("acc", "fīliam flentem", "die weinende Tochter")],
				],
			},
			{
				kind: "text",
				title: "Bildung mit -ns / -ntis und -iēns / -ientis",
				look: "v1 k2",
				text: "Präsensstamm + *-ns / -ntis* (*vocāns, vocantis*; *flēre → flēns, flentem*). Bei der i- und kurzvokalischen i-Konjugation steht ein *-iē-* / *-ie-*: *audiēns, audientis*; *capiēns, capientis*; *fugere → fugientēs*.",
				chips: [
					[c("nom", declinePpa(vocare, 0, 0), "a-Konj."), c("dat", declinePpa(capere, 0, 0), "kurz-i"), c("acc", "fugientēs", "fliehend (Pl.)")],
				],
			},
			{
				kind: "text",
				title: "3. Deklination und der Sonderfall īre",
				look: "v2 k3",
				text: "Das PPA dekliniert wie ein einendiges Adjektiv der 3. Deklination (Gen. Pl. *-ntium*, Ntr. Pl. *-ntia*, Abl. Sg. *-nte* in Satzkonstruktionen). Bei *īre* lautet der Nominativ *iēns*, ab dem Genitiv wechselt der Stamm zu *eunt-*: *euntis, euntēs, euntibus* (Dat. Pl.).",
				chips: [
					[c("nom", declinePpaIre(0, 0), "Nom. Sg."), c("gen", declinePpaIre(0, 1), "Gen. Sg."), c("dat", declinePpaIre(1, 2), "Dat. Pl.")],
				],
			},
		],
		rounds: [
			tune(
				"PPA-Formenmaschine",
				"Stelle dreimal das gesuchte PPA im verlangten Kasus ein.",
				[
					{ id: "v", label: "Verb", stops: ["vocāre", "capere", "īre"] },
					{ id: "k", label: "Kasus", stops: ["~Nom. Sg.", "~Akk. Sg. m./f.", "~Nom./Akk. Pl.", "~Gen. Pl."] },
				],
				[0, 0],
				([v, k]) => {
					const cases: [number, number][] = [[0, 0], [0, 3], [1, 0], [1, 1]];
					const [num, kase] = cases[k];
					return `*${v === 0 ? declinePpa(vocare, num, kase) : v === 1 ? declinePpa(capere, num, kase) : declinePpaIre(num, kase)}*`;
				},
				[
					["Nominativ Singular PPA von *capere* (*capiēns*).", ([v, k]) => v === 1 && k === 0, "*capere* + Nom. Sg. → *capiēns*."],
					["Nom./Akk. Plural PPA von *vocāre* (*vocantēs*).", ([v, k]) => v === 0 && k === 2, "*vocāre* + Nom./Akk. Pl. → *vocantēs*."],
					["Genitiv Plural PPA von *īre* (*euntium*).", ([v, k]) => v === 2 && k === 3, "*īre* + Gen. Pl. → *euntium*."],
				],
				"Du deklinierst jedes PPA sicher durch die 3. Deklination!",
			),
			stones(
				"PPA-Endungen in KNG setzen",
				"Klicke die passende PPA-Endung an den Stamm. Eine Endung bleibt übrig.",
				[
					["*fīliam* (Akk. Sg. f.) von *flēre*", "flent", "-em", "flentem", "acc", "Akk. Sg. m./f. der 3. Deklination endet auf *-em*."],
					["*cīvēs* (Nom. Pl. m.) von *fugere*", "fugient", "-ēs", "fugientēs", "nom", "Nom./Akk. Pl. m./f. endet auf *-ēs*."],
					["Dativ Plural von *īre*", "eunt", "-ibus", declinePpaIre(1, 2), "dat", "Dat./Abl. Plural der 3. Deklination endet auf *-ibus*."],
					["Genitiv Plural von *vocāre*", "vocant", "-ium", declinePpa(vocare, 1, 1), "gen", "Das PPA bildet den Genitiv Plural wie ein i-Stamm auf *-ium*."],
				],
				"Alle vier PPA-Formen sitzen!",
				[["-us", "*-us* gehört zum PPP, nicht zum PPA!"]],
			),
			mark(
				"text",
				"PPA im Satz aufspüren",
				"Tippe genau die drei Partizipien Präsens Aktiv (PPA) im kurzen Bericht an.",
				[
					["Mīles", "Substantiv (Bezugswort)."],
					["pugnāns", "Treffer: Nom. Sg. PPA zu *pugnāre*.", true],
					["clāmat.", "Finites Hauptverb."],
					["Māter", "Substantiv."],
					["fīliam", "Akkusativobjekt (Bezugswort)."],
					["flentem", "Treffer: Akk. Sg. PPA zu *flēre*.", true],
					["vīdit", "Finites Hauptverb."],
					["et", "Konjunktion."],
					["puerōs", "Akkusativobjekt."],
					["lūdentēs", "Treffer: Akk. Pl. PPA zu *lūdere*.", true],
					["vocāvit.", "Finites Hauptverb."],
				],
				"Alle drei PPA-Formen sofort am *-ns / -nt-* erkannt!",
			),
		],
		tips: [
			"Prüfe das Bezugswort *puerōs* (Akk. Pl. m.): Dazu passt *lūdentēs* in KNG!",
			"Die i-Konjugation (*audīre*) schiebt ein *-ē-* vor *-ns* ein.",
			"Ab dem Genitiv wechselt *īre* vom Nominativ *iēns* zum Stamm *eunt-*.",
		],
		slips: [
			"*lūdentēs* endet auf *-ēs* (Plural) und passt zu *puerōs*, nicht zu einem Femininum Singular.",
			"*-nt-* kennzeichnet das PPA (gleichzeitig aktiv), niemals Perfekt Passiv.",
		],
		extra: reqChoice(
			"p3",
			"Welches Zeit- und Handlungsverhältnis drückt das Partizip Präsens Aktiv (PPA) immer aus?",
			"~Gleichzeitigkeit und Aktiv",
			[
				["~Vorzeitigkeit und Passiv (Handlung ist erlitten)", "Das ist das Partizip Perfekt Passiv (PPP), nicht das PPA!"],
				["~Zukunft und Befehl (Bezugswort soll erst handeln)", "Befehle stehen im Imperativ, das PPA drückt gleichzeitiges aktives Handeln aus."],
			],
			"Genau: Das PPA bezeichnet immer Gleichzeitigkeit und Aktiv (das Bezugswort handelt gerade selbst).",
			"Lies die beiden Wörter im Namen: **Präsens** (= gleichzeitig) und **Aktiv**.",
		),
		bonus: [
			bonusType(
				"b1",
				"Bilde das PPA von *flēre* („weinen“) passend in KNG zu *fīliam* (Akk. Sg. f.): *Māter fīliam ___ vīdit.*",
				["flentem"],
				"Richtig: *flēre → flēns, flentis* → Akk. Sg. *flentem* („die weinende Tochter“).",
				"Stamm *flent-* + Akkusativ-Singular-Endung der 3. Deklination.",
			),
			bonusChoice(
				"b2",
				"Welche beiden Formen zeigen die Stammbesonderheiten von *fugere* (kurzvok. i-Konj.) und *īre* im PPA richtig?",
				`fugientēs · ${declinePpaIre(1, 2)}`,
				[
					["fugentēs · īntibus", "Beide Besonderheiten fehlen: *fugere* braucht *-ie-* (*fugientēs*), *īre* wechselt zu *eunt-* (*euntibus*)."],
					["fugiēns · iēntis", "Der Genitiv von *īre* heißt *euntis*, nicht *iēntis*."],
				],
				"Genau: i-Verben zeigen *-iēns, -ientēs* (*fugientēs*) und *īre* wechselt von *iēns* zu *eunt-* (*euntibus*).",
			),
		],
		again: "PPA-Übersicht noch einmal öffnen",
		jobs: [
			"Bilde Nom. Sg., Akk. Sg. m. und Gen. Pl. des PPA zu *flēre*, *fugere* und *redīre*",
			"Übersetze den Satz über Mutter und Sohn und erkläre *petentem*",
		],
		starts: [
			"~a) flēre: flēns, …",
			"~b) fugere: fugiēns, …",
			"~c) redīre: rediēns, …",
		],
		topic: "Partizip Präsens Aktiv (PPA)",
		card: ["Māter fīliam flentem vīdit.", "Die Mutter sah die weinende Tochter."],
	},

	/* ---------- 16. l6-partizip-perfekt-passiv ---------- */
	{
		id: "l6-partizip-perfekt-passiv",
		picture: pppScene,
		finalLook: "contrast",
		hook: "Wähle Femininum (*urbs*) und Plural (*urbēs*) – sieh, wie das PPP genau wie *bonus, -a, -um* mitgeht!",
		found: "Das PPP (3. Stammform, *-us, -a, -um*) drückt Vorzeitigkeit und Passiv aus und beugt nach der a-/o-Deklination.",
		explore: {
			kind: "tune",
			controls: [
				{ id: "g", label: "Bezugswort", stops: ["mīles (m.)", "urbs (f.)", "oppidum (n.)"] },
				{ id: "n", label: "Numerus", stops: ["~Singular", "~Plural"] },
			],
			start: [0, 0],
			read: ([g, n]) => {
				const noun = [["mīles", "mīlitēs"], ["urbs", "urbēs"], ["oppidum", "oppida"]][g][n];
				const form = declinePpp(capere, n, 0, g);
				return `*${noun} ${form}* — „${[["der gefangene Soldat", "die gefangenen Soldaten"], ["die eroberte Stadt", "die eroberten Städte"], ["die eroberte Festung", "die eroberten Festungen"]][g][n]}“.`;
			},
			goal: ([g, n]) => g === 1 && n === 1,
		},
		pieces: [
			{
				kind: "text",
				title: "Vorzeitig und passiv: PPA vs. PPP",
				look: "contrast",
				text: "Das Partizip Perfekt Passiv (PPP) ist die 3. Stammform (*captus, missus, scrīptus, victus*) und zeigt immer Vorzeitigkeit und Passiv. Vergleiche: *rēx vincēns* (PPA) = der siegende König (aktiv), *rēx victus* (PPP) = der besiegte König (passiv)!",
				chips: [
					[c("nom", "rēx vincēns", "siegend (aktiv)"), c("verb", "rēx victus", "besiegt (passiv)")],
				],
			},
			{
				kind: "text",
				title: "Deklination genau wie bonus, -a, -um",
				look: "g1 n1",
				text: "Jedes PPP beugt nach der a- und o-Deklination in KNG nach seinem Bezugswort: *epistula lēcta* (Nom. Sg. f.), *verba dicta* (Nom./Akk. Pl. n.), *epistulās scrīptās* (Akk. Pl. f.).",
				chips: [
					[c("nom", "epistula lēcta", "f. Sg."), c("abl", "verba dicta", "n. Pl."), c("acc", "epistulās scrīptās", "Akk. Pl. f.")],
				],
			},
			{
				kind: "text",
				title: "Mit esse oder ohne esse?",
				look: "g2 n0",
				text: "Prüfe im Satz sofort, ob *esse* dabeisteht: Mit *esse* bildet das PPP ein ganzes Passivprädikat (*Urbs capta est* = wurde eingenommen). Ohne *esse* steht es als Attribut (*Urbs capta ardēbat* = die eingenommene Stadt brannte) oder als Participium Coniunctum.",
				chips: [
					[c("verb", "Urbs capta est", "Prädikat (+ esse)"), c("dat", "Urbs capta ardēbat", "Attribut (ohne esse)")],
				],
			},
		],
		rounds: [
			tune(
				"PPP in KNG anpassen",
				"Stelle dreimal das passende Bezugswort mit PPP ein.",
				[
					{ id: "g", label: "Bezugswort", stops: ["mīles (m.)", "urbs (f.)", "oppidum (n.)"] },
					{ id: "n", label: "Numerus", stops: ["~Singular", "~Plural"] },
				],
				[0, 0],
				([g, n]) =>
					`*${[["mīles", "mīlitēs"], ["urbs", "urbēs"], ["oppidum", "oppida"]][g][n]} ${declinePpp(capere, n, 0, g)}*`,
				[
					["die eroberte Stadt (*urbs*, Sg.).", ([g, n]) => g === 1 && n === 0, "*urbs* (f.) + Singular → *urbs capta*."],
					["die eroberte Festung (*oppidum*, Sg.).", ([g, n]) => g === 2 && n === 0, "*oppidum* (n.) + Singular → *oppidum captum*."],
					["die gefangenen Soldaten (*mīlitēs*, Pl.).", ([g, n]) => g === 0 && n === 1, "*mīles* (m.) + Plural → *mīlitēs captī*."],
				],
				"KNG-Anpassung beim PPP klappt mühelos!",
			),
			place(
				"boxes",
				"PPA oder PPP?",
				"Sortiere die sechs Wortgruppen nach Partizip-Art.",
				[
					["ppa", "PPA (gleichzeitig aktiv, *-ns/-nt-*)", "nom"],
					["ppp", "PPP (vorzeitig passiv, *-us/-a/-um*)", "verb"],
				],
				[
					["rēx vincēns", "ppa", "*-ns* = PPA: der siegende König (aktiv)."],
					["mīles pugnāns", "ppa", "*-ns* = PPA: der kämpfende Soldat (aktiv)."],
					["fīlia flēns", "ppa", "*-ns* = PPA: die weinende Tochter (aktiv)."],
					["rēx victus", "ppp", "*-us* (3. Stammform) = PPP: der besiegte König (passiv)."],
					["urbs capta", "ppp", "*-a* = PPP: die eroberte Stadt (passiv)."],
					["epistula lēcta", "ppp", "*-a* = PPP: der gelesene Brief (passiv)."],
				],
				"PPA und PPP verwechselst du nie mehr!",
			),
			mixer(
				"Die Rolle im Satz erkennen",
				"Wähle in jeder Zeile die genaue Übersetzung.",
				["g0 n0", "g1 n0", "g2 n0", "contrast"],
				[
					[
						"*rēx victus* bedeutet:",
						[
							["~der besiegte König (passiv)", "Genau: *victus* ist PPP (passiv, vorzeitig).", true],
							["~der siegende König (aktiv)", "Das wäre das PPA *rēx vincēns*!"],
						],
					],
					[
						"*Urbs capta ardēbat* (ohne *esse*):",
						[
							["~Die eingenommene Stadt brannte.", "Richtig: *capta* steht attributiv bei *urbs*, das Prädikat ist *ardēbat*.", true],
							["~Die Stadt wurde eingenommen.", "Für „wurde eingenommen“ bräuchte es *capta est* ohne *ardēbat*."],
						],
					],
					[
						"*Pompēiī cinere opertī* (*opertus* = bedeckt):",
						[
							["~Pompeji, von Asche bedeckt", "Treffer: *opertī* ist Nom. Pl. m. PPP zu *Pompēiī*.", true],
							["~Pompeji bedeckt gerade die Asche", "Aktiv und gleichzeitig wäre ein PPA, nicht *opertī*."],
						],
					],
				],
				"Stark gelöst!",
			),
		],
		tips: [
			"Achte auf den Namen: **Perfekt** (= vorzeitig) und **Passiv**.",
			"*mūrus* ist Maskulinum Singular; die 3. Stammform von *dēlēre* lautet *dēlētum*.",
			"Stammformen von *vincere*: *vincō, vīcī, …*",
		],
		slips: [
			"Gleichzeitigkeit und Aktiv gehören zum PPA (*scrībēns*), nicht zum PPP.",
			"Einen Wunsch drückt der Konjunktiv aus, kein Partizip.",
		],
		extra: reqChoice(
			"p3",
			"Wie unterscheidet sich *rēx vincēns* (PPA) von *rēx victus* (PPP)?",
			"~rēx vincēns = der siegende König (aktiv); rēx victus = der besiegte König (passiv)",
			[
				["~rēx vincēns = der besiegte König (passiv); rēx victus = der siegende König (aktiv)", "Genau andersherum: *-ns* ist immer aktiv, das PPP *victus* immer passiv!"],
				["~Beide bedeuten „der siegreiche König“, nur einmal Singular und einmal Plural", "Beide stehen im Singular – der Unterschied ist Aktiv vs. Passiv."],
			],
			"Richtig: *rēx vincēns* (PPA) = der siegende König (aktiv), *rēx victus* (PPP) = der besiegte König (passiv).",
			"Prüfe *-ns* (aktiv) gegen die 3. Stammform *victus* (passiv).",
		),
		bonus: [
			bonusType(
				"b1",
				"Setze das PPP von *scrībere* (*scrīptus*) passend zu *epistulās* (Akk. Pl. f.) ein: *epistulās ___*",
				["scrīptās", "scriptas"],
				"Genau: Nach der a-Deklination lautet der Akkusativ Plural Femininum *scrīptās*.",
				"Beuge *scrīptus, -a, -um* im Akkusativ Plural Femininum genau wie *bonās*.",
			),
			bonusChoice(
				"b2",
				"Nach welcher Deklination richtet sich jedes PPP (z. B. *lēctus, -a, -um*)?",
				"~a- und o-Deklination (wie bonus, -a, -um)",
				[
					["~Nach der 3. Deklination (wie fortis, forte oder vocāns, vocantis)", "Nach der 3. Deklination beugt das PPA (*vocāns*), das PPP aber nach der a-/o-Deklination!"],
					["~Das PPP bleibt in jedem Kasus immer unverändert auf -um", "Das PPP passt sich stets in Kasus, Numerus und Genus an (*epistula lēcta, verba dicta*)."],
				],
				"Genau: Alle PPP beugen wie *bonus, -a, -um* nach der a- und o-Deklination in KNG zum Bezugswort.",
			),
		],
		again: "PPP-Übersicht noch einmal öffnen",
		jobs: [
			"Setze die drei KNG-richtigen PPP-Formen ein und übersetze sie",
			"Vergleiche *oppidum captum incendērunt* und *oppidum captum est*",
		],
		starts: [
			"~a) carmina …",
			"~b) urbem …",
			"~c) fīliī ā patre …",
		],
		topic: "Partizip Perfekt Passiv (PPP)",
		card: ["rēx vincēns · rēx victus", "der siegende König (PPA) · der besiegte König (PPP)"],
	},
];
