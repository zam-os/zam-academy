// Stage 5 (AcI & Übersetzungsmethodik — Bibliothēca): 5 studio lessons.
// Strictly Grade 6 L2: active AcI only (no passive infinitives, no participles, no subjunctive).
import { VERBS, infinitivePerfActive6, type Verb6L2 } from "../forms";
import {
	aciGrundbauScene,
	aciZeitScene,
	fehlerScene,
	technikScene,
	textarbeitScene,
} from "../scenes/aci";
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

const SERVARE: Verb6L2 = {
	inf: "servāre",
	pres: "serv",
	perf: "servāv",
	cls: "a",
	perfKind: "v-Perfekt",
	meaning: "retten",
};

const ACI_VERBS: [
	verb: Verb6L2,
	dePres: string,
	dePast: string,
	dePart: string,
][] = [
	[SERVARE, "rettet", "rettete", "gerettet"],
	[VERBS.ducere, "führt", "führte", "geführt"],
	[VERBS.audire, "hört", "hörte", "gehört"],
];

export const ACI: StudioLesson[] = [
	/* ---------- 21. l6-aci-grundbau ---------- */
	{
		id: "l6-aci-grundbau",
		picture: aciGrundbauScene,
		finalLook: "3",
		hook: "Im AcI steht kein *dass* im Lateinischen — klick alle drei Bausteine durch und sieh, wie der deutsche Satz entsteht!",
		found: "Nach einem Kopfverb (Sagen, Wahrnehmen, Denken/Wissen, Fühlen) wird der Subjektsakkusativ im Deutschen zum Subjekt nach „dass“, der Infinitiv zum gebeugten Verb.",
		explore: {
			kind: "choose",
			options: [
				{
					text: "~1. Kopfverb: *videt*",
					say: "*videt* (Wahrnehmung) löst den AcI aus — im Deutschen schiebst du danach ein „dass“ ein!",
				},
				{
					text: "~2. *amīcum venīre*",
					say: "*amīcum* (Subjektsakkusativ) wird im dass-Satz zum Subjekt im Nominativ: „dass der Freund kommt“.",
				},
				{
					text: "~3. *rēgem urbem dēfendere*",
					say: "Bei zwei Akkusativen prüfst du den Sinn: *rēgem* handelt (Subjekt), *urbem* wird verteidigt (Objekt)!",
				},
			],
		},
		pieces: [
			{
				kind: "text",
				title: "Kopfverben lösen den AcI aus",
				look: "1",
				text: "Ein AcI (Accūsātīvus cum īnfīnītīvō) hängt von einem Kopfverb ab: Verben des Sagens (*dīcere, nārrāre*), Wahrnehmens (*vidēre, audīre*), Denkens/Wissens (*scīre, putāre*) und Fühlens (*gaudēre*).",
				chips: [
					[
						c("verb", "dīcit", "Sagen"),
						c("verb", "videt / audit", "Wahrnehmen"),
						c("verb", "scit / putat", "Denken/Wissen"),
					],
				],
			},
			{
				kind: "text",
				title: "Akkusativ wird Subjekt, Infinitiv wird Verb",
				look: "2",
				text: "Im Deutschen übersetzt du den AcI mit „dass“: Der Subjektsakkusativ wird zum Nominativ-Subjekt, der Infinitiv zum gebeugten Verb: *Mārcus videt amīcum venīre* = Marcus sieht, dass der Freund kommt. *Pater dīcit fīliōs labōrāre* = Der Vater sagt, dass die Söhne arbeiten.",
				chips: [
					[
						c("verb", "videt", "Kopfverb"),
						c("acc", "amīcum", "Subjektsakk."),
						c("nom", "venīre", "Infinitiv"),
					],
				],
			},
			{
				kind: "text",
				title: "Zwei Akkusative sauber unterscheiden",
				look: "3",
				text: "Stehen zwei Akkusative im AcI, ist der erste meist der Handelnde (Subjektsakkusativ), der zweite das Akkusativobjekt: *Cīvēs audiunt rēgem urbem dēfendere* = Die Bürger hören, dass der König die Stadt verteidigt. Ohne Infinitiv ist *Pater fīlium videt* kein AcI, sondern ein normales Akkusativobjekt!",
				chips: [
					[
						c("nom", "rēgem", "Subjektsakk."),
						c("acc", "urbem", "Akk.-Objekt"),
						c("verb", "dēfendere", "Infinitiv"),
					],
				],
			},
		],
		rounds: [
			place(
				"boxes",
				"AcI oder normales Objekt?",
				"Sortiere die vier Sätze: Enthält der Satz einen AcI (mit Infinitiv) oder nur ein normales Akkusativobjekt?",
				[
					["aci", "Echter AcI", "verb"],
					["obj", "Nur Akkusativobjekt", "nom"],
				],
				[
					["Mārcus videt amīcum venīre.", "aci", "Kopfverb + Akkusativ + Infinitiv = AcI."],
					["Pater fīlium videt.", "obj", "Hier fehlt ein Infinitiv — fīlium ist direktes Objekt."],
					["Pater dīcit fīliōs labōrāre.", "aci", "dīcit + fīliōs + labōrāre = AcI."],
					["Cīvēs rēgem salūtant.", "obj", "Kein Infinitiv, nur ein einfaches Akkusativobjekt."],
				],
				"Entscheidend ist der Infinitiv zusammen mit dem Akkusativ nach dem Kopfverb!",
			),
			mark(
				"text",
				"Finde den Subjektsakkusativ",
				"Tippe in den zwei AcI-Sätzen jeweils nur den Subjektsakkusativ an (also wer im dass-Satz handelt).",
				[
					["Cīvēs", "cīvēs ist Subjekt des Hauptsatzes."],
					["audiunt", "audiunt ist das Kopfverb."],
					["rēgem", "Genau: der König handelt → Subjektsakkusativ!", true],
					["urbem", "urbem ist das Akkusativobjekt zu dēfendere."],
					["dēfendere.", "dēfendere ist der Infinitiv."],
					["Pater", "Pater ist Subjekt des Hauptsatzes."],
					["dīcit", "dīcit ist das Kopfverb."],
					["fīliōs", "Genau: die Söhne arbeiten → Subjektsakkusativ!", true],
					["in forō", "in forō ist Ortsangabe."],
					["labōrāre.", "labōrāre ist der Infinitiv."],
				],
				"Beide Subjektsakkusative gefunden: rēgem und fīliōs!",
			),
			mixer(
				"Satz-Baukasten: AcI auflösen",
				"Setze die deutsche Übersetzung von *Cīvēs audiunt rēgem urbem dēfendere* zusammen.",
				null,
				[
					[
						"Die Bürger hören, ",
						[
							["~dass", "Nach dem Kopfverb folgt die Konjunktion „dass“.", true],
							["~weil", "„weil“ wäre ein Kausalsatz (quod), kein AcI."],
							["~obwohl", "„obwohl“ wäre quamquam."],
						],
						" ",
					],
					[
						"",
						[
							["~der König", "rēgem wird zum Nominativ-Subjekt!", true],
							["~den König", "Der Subjektsakkusativ wird im Deutschen zum Subjekt im Nominativ."],
							["~dem König", "Kein Dativ — rēgem handelt."],
						],
						" ",
					],
					[
						"die Stadt ",
						[
							["~verteidigt.", "Der Infinitiv dēfendere wird zum gebeugten Verb.", true],
							["~zu verteidigen.", "Im dass-Satz steht ein gebeugtes Verb, kein Infinitiv."],
							["~verteidigen.", "Das Subjekt „der König“ ist Singular."],
						],
						"",
					],
				],
				"Der ganze AcI sitzt: Die Bürger hören, dass der König die Stadt verteidigt.",
			),
		],
		tips: [
			"Übersetze den ganzen Satz mit „dass“ und prüfe, wer im Nebensatz handelt.",
			"Wer verteidigt wen? Der Handelnde ist der Subjektsakkusativ.",
			"Welches deutsche Bindewort eröffnet einen AcI nach dem Kopfverb?",
		],
		slips: [
			"Im deutschen dass-Satz wird der Subjektsakkusativ zum Subjekt im Nominativ.",
			"Dativobjekt passt nicht: *amīcum* ist Subjektsakkusativ im AcI.",
		],
		extra: reqChoice(
			"p3",
			"Welche vier Verbgruppen lösen typischerweise einen AcI aus?",
			"~Verben des Sagens, Wahrnehmens, Denkens/Wissens und Fühlens",
			[
				["~Nur Verben der Bewegung wie ire und currere", "Bewegungsverben lösen keinen AcI aus."],
				["~Nur Präpositionen mit Ablativ", "Präpositionen steuern Kasus, keinen AcI."],
			],
			"Kopfverben (Sagen, Wahrnehmen, Denken/Wissen, Fühlen) eröffnen einen AcI.",
			"Denke an Tätigkeiten im Kopf: sehen, hören, sagen, wissen, sich freuen.",
		),
		bonus: [
			bonusChoice(
				"b1",
				"Welcher Satz enthält KEINEN AcI?",
				"Pater fīlium in forō videt.",
				[
					["Pater videt fīlium in forō currere.", "videt + fīlium + Infinitiv currere = AcI."],
					["Mārcus audit amīcum cantāre.", "audit + amīcum + Infinitiv cantāre = AcI."],
				],
				"In *Pater fīlium in forō videt* fehlt ein Infinitiv — *fīlium* ist ein einfaches Akkusativobjekt.",
			),
			bonusTap(
				"b2",
				"Tippe im Satz genau die zwei Bestandteile des AcI an (Subjektsakkusativ und Infinitiv) — ohne Kopfverb und Ortsangabe:",
				["Mārcus", "scit", "servōs", "in", "agrō", "labōrāre."],
				[2, 5],
				"*servōs* (Subjektsakkusativ) + *labōrāre* (Infinitiv) bilden den AcI („dass die Sklaven auf dem Feld arbeiten“).",
				"Suche den Akkusativ der handelnden Personen und den Infinitiv auf -re.",
			),
		],
		again: "AcI-Sätze noch einmal lesen",
		jobs: [
			"Markiere Kopfverb, Subjektsakkusativ und Infinitiv und übersetze alle drei Sätze mit „dass“",
			"Erkläre an *Pater fīlium videt* vs. *Pater videt fīlium currere*, woran du einen AcI erkennst",
		],
		starts: [
			"~Marcus sieht, dass …",
			"~Im zweiten Satz steht zusätzlich der Infinitiv …",
		],
		topic: "Der AcI: Grundbau",
		card: ["Mārcus videt amīcum venīre.", "Marcus sieht, dass der Freund kommt."],
	},

	/* ---------- 22. l6-aci-zeitverhaeltnisse ---------- */
	{
		id: "l6-aci-zeitverhaeltnisse",
		picture: aciZeitScene,
		finalLook: "4",
		hook: "Vergleiche alle vier Felder: Wann übersetzt du mit Präteritum und wann mit Plusquamperfekt?",
		found: "Infinitiv Präsens = gleichzeitig zum Kopfverb (Präs. → Präs., Verg. → Prät.). Infinitiv Perfekt Aktiv (-isse) = vorzeitig (Präs. → Perfekt, Verg. → Plusquamperfekt).",
		explore: {
			kind: "choose",
			options: [
				{
					text: "sciunt + servāre",
					say: "Gleichzeitig zur Gegenwart → Präsens: „Die Bürger wissen, dass der König die Stadt rettet.“",
				},
				{
					text: "scīvērunt + servāre",
					say: "Gleichzeitig zur Vergangenheit → Präteritum: „Die Bürger wussten, dass der König die Stadt rettete.“",
				},
				{
					text: "sciunt + servāvisse",
					say: "Vorzeitig zur Gegenwart (-isse) → Perfekt: „Die Bürger wissen, dass der König die Stadt gerettet hat.“",
				},
				{
					text: "scīvērunt + servāvisse",
					say: "Vorzeitig zur Vergangenheit (-isse) → Plusquamperfekt: „Die Bürger wussten, dass der König die Stadt gerettet hatte.“",
				},
			],
		},
		pieces: [
			{
				kind: "text",
				title: "Infinitiv Perfekt Aktiv auf -isse",
				look: "3",
				text: "Den Infinitiv Perfekt Aktiv bildest du aus dem Perfektstamm plus *-isse*: *servāv- + -isse = servāvisse*, *dūx- + -isse = dūxisse*, *vēn- + -isse = vēnisse*. Er drückt immer Vorzeitigkeit aus!",
				chips: [
					[
						c("verb", "servāvisse", "gerettet zu haben"),
						c("verb", "dūxisse", "geführt zu haben"),
						c("verb", "vēnisse", "gekommen zu sein"),
					],
				],
			},
			{
				kind: "text",
				title: "Gleichzeitigkeit (Infinitiv Präsens)",
				look: "2",
				text: "Der Infinitiv Präsens (*servāre*) läuft gleichzeitig zum Kopfverb: Nach Präsens (*sciunt*) übersetzt du im Präsens („dass er rettet“). Nach vergangenem Kopfverb (*scīvērunt*) übersetzt du im deutschen Präteritum („dass er rettete“ — nicht „rettet“!).",
				chips: [
					[
						c("nom", "sciunt + servāre", "rettet (Präs.)"),
						c("abl", "scīvērunt + servāre", "rettete (Prät.)"),
					],
				],
			},
			{
				kind: "text",
				title: "Vorzeitigkeit (Infinitiv Perfekt)",
				look: "4",
				text: "Der Infinitiv Perfekt Aktiv (*servāvisse, vēnisse*) liegt zeitlich vor dem Kopfverb: Nach Präsens (*sciunt*) steht im Deutschen Perfekt („gerettet hat“). Nach Vergangenheit (*scīvērunt, vīdit*) steht Plusquamperfekt: *Mārcus vīdit amīcum vēnisse* = Marcus sah, dass der Freund gekommen war.",
				chips: [
					[
						c("dat", "sciunt + -isse", "gerettet hat (Perf.)"),
						c("verb", "scīvērunt + -isse", "gerettet hatte (Pqp.)"),
					],
				],
			},
		],
		rounds: [
			tune(
				"AcI-Zeitmaschine (Aktiv)",
				"Stelle Kopfverb, Verb und Infinitiv passend zur Aufgabe ein.",
				[
					{ id: "h", label: "Kopfverb", stops: ["~*sciunt* (Präs.)", "~*scīvērunt* (Perf.)"] },
					{ id: "v", label: "Verb", stops: ["servāre", "dūcere", "audīre"] },
					{ id: "i", label: "Infinitiv", stops: ["~Präsens (glz.)", "~Perfekt *-isse* (vz.)"] },
				],
				[0, 0, 0],
				([head, v, inf]) => {
					const [verb, dePr, dePast, dePart] = ACI_VERBS[v];
					const latHead = head === 0 ? "Cīvēs sciunt" : "Cīvēs scīvērunt";
					const latInf = inf === 0 ? verb.inf : infinitivePerfActive6(verb);
					const deHead = head === 0 ? "Die Bürger wissen" : "Die Bürger wussten";
					const deSub =
						inf === 0
							? head === 0
								? dePr
								: dePast
							: head === 0
								? `${dePart} hat`
								: `${dePart} hatte`;
					return `*${latHead} rēgem ${latInf}.* → ${deHead}, dass der König ${deSub}.`;
				},
				[
					[
						"Stelle „Die Bürger wussten, dass der König rettete“ ein (gleichzeitig zur Vergangenheit).",
						([h, v, i]) => h === 1 && v === 0 && i === 0,
						"Kopfverb Perfekt (scīvērunt) + servāre + Infinitiv Präsens.",
					],
					[
						"Stelle „Die Bürger wussten, dass der König geführt hatte“ ein (vorzeitig zur Vergangenheit).",
						([h, v, i]) => h === 1 && v === 1 && i === 1,
						"Kopfverb Perfekt + dūcere + Infinitiv Perfekt (dūxisse).",
					],
					[
						"Stelle „Die Bürger wissen, dass der König gehört hat“ ein (vorzeitig zur Gegenwart).",
						([h, v, i]) => h === 0 && v === 2 && i === 1,
						"Kopfverb Präsens (sciunt) + audīre + Infinitiv Perfekt (audīvisse).",
					],
				],
				"Alle vier aktiven AcI-Zeitstufen beherrscht!",
				{ look: ([h, , i]) => String(i * 2 + h + 1) },
			),
			place(
				"boxes",
				"Gleichzeitig oder vorzeitig?",
				"Sortiere die vier Infinitive nach ihrem Zeitverhältnis im AcI.",
				[
					["glz", "Gleichzeitig (Inf. Präs.)", "nom"],
					["vz", "Vorzeitig (Inf. Perf. -isse)", "verb"],
				],
				[
					["servāre", "glz", "Infinitiv Präsens → gleichzeitig zum Kopfverb."],
					["servāvisse", "vz", "Perfektstamm + -isse → vorzeitig."],
					["venīre", "glz", "Infinitiv Präsens → gleichzeitig."],
					["vēnisse", "vz", "Perfektstamm vēn- + -isse → vorzeitig."],
				],
				"An -isse erkennst du den vorzeitigen Infinitiv Perfekt Aktiv sofort!",
			),
			talk(
				"Übersetzungs-Check mit Iulia",
				"Wähle zweimal die zeitlich genaue Übersetzung.",
				"iulia",
				"quintus",
				[
					[
						"Schau mal: *Cīvēs scīvērunt rēgem urbem servāre.* Warum ist „dass der König rettet“ ungenau?",
						[
							[
								"~Weil das Kopfverb in der Vergangenheit steht — richtig ist: „rettete“!",
								"Genau! Gleichzeitig zur Vergangenheit steht im Deutschen im Präteritum.",
								true,
							],
							[
								"~Weil *servāre* ein Infinitiv Perfekt ist.",
								"servāre ist Infinitiv Präsens, nicht Perfekt.",
							],
							[
								"~Weil *scīvērunt* im Präsens steht.",
								"scīvērunt ist 3. Pl. Perfekt („wussten“).",
							],
						],
					],
					[
						"Und was ergibt *Cīvēs scīvērunt rēgem urbem servāvisse*?",
						[
							[
								"~Die Bürger wussten, dass der König die Stadt gerettet hatte.",
								"Vorzeitig zur Vergangenheit → Plusquamperfekt!",
								true,
							],
							[
								"~Die Bürger wussten, dass der König die Stadt rettet.",
								"Hier fehlt sowohl die Vergangenheit als auch die Vorzeitigkeit.",
							],
							[
								"~Die Bürger wissen, dass der König die Stadt rettete.",
								"scīvērunt ist Vergangenheit und servāvisse vorzeitig.",
							],
						],
					],
				],
				"Stimmt genau — jetzt sitzt jede Zeitstufe im aktiven AcI!",
				"Die vier Zeitverhältnisse sitzen!",
			),
		],
		tips: [
			"Bestimme erst das Tempus von *vīdit* (Vergangenheit), dann die Vorzeitigkeit von *vēnisse*.",
			"Hänge an den Perfektstamm *dūx-* die Endung *-isse* an.",
			"Infinitive auf *-isse* liegen zeitlich immer vor dem Kopfverb.",
		],
		slips: [
			"„kommt“ ignoriert sowohl die Vergangenheit von *vīdit* als auch das *-isse*.",
			"*vīdit* ist Vergangenheit („sah“), nicht Gegenwart („sieht“).",
		],
		extra: reqChoice(
			"p3",
			"Wie übersetzt man den Infinitiv Präsens im AcI nach einem vergangenen Kopfverb (z. B. *scīvērunt ... servāre*)?",
			"~Im deutschen Präteritum (gleichzeitig zur Vergangenheit)",
			[
				["~Immer im Plusquamperfekt", "Plusquamperfekt brauchst du erst beim Infinitiv Perfekt (-isse)."],
				["~Immer im Futur I", "Infinitiv Präsens bezeichnet Gleichzeitigkeit, keine Zukunft."],
			],
			"Nach vergangenem Kopfverb steht der gleichzeitige Infinitiv Präsens im Präteritum.",
			"Frage dich: Läuft es gleichzeitig zu „wussten“ ab?",
		),
		bonus: [
			bonusType(
				"b1",
				"Wie heißt die vorzeitige Form zu *vidēre* („gesehen zu haben“, Stamm *vīd-*)?",
				["vidisse", "vīdisse"],
				"Perfektstamm *vīd-* + *-isse* = *vīdisse* (gesehen zu haben).",
				"Hänge an den Perfektstamm vīd- die Endung -isse an.",
			),
			bonusChoice(
				"b2",
				"Welcher lateinische Satz bedeutet „Iulia weiß, dass der Freund die Stadt gerettet hat“?",
				"Iūlia scit amīcum urbem servāvisse.",
				[
					["Iūlia scīvit amīcum urbem servāvisse.", "scīvit ist Vergangenheit („wusste ... gerettet hatte“)."],
					["Iūlia scit amīcum urbem servāre.", "servāre ist gleichzeitig („dass er rettet“)."],
				],
				"Gegenwart im Kopfverb (*scit*) + Vorzeitigkeit (*servāvisse*) → „weiß, dass ... gerettet hat“.",
			),
		],
		again: "Die vier AcI-Beispielsätze öffnen",
		jobs: [
			"Übersetze alle vier Beispielsätze mit dem genau passenden deutschen Tempus",
			"Erkläre den Zeitfehler in „Die Bürger wussten, dass der König die Stadt rettet“ und verbessere ihn",
		],
		starts: [
			"~1. Die Bürger wissen, dass …",
			"~2. Die Bürger wussten, dass …",
		],
		topic: "AcI: Zeitverhältnisse (Aktiv)",
		card: ["Cīvēs scīvērunt rēgem urbem servāvisse.", "Die Bürger wussten, dass der König die Stadt gerettet hatte."],
	},

	/* ---------- 23. l6-uebersetzungstechniken ---------- */
	{
		id: "l6-uebersetzungstechniken",
		picture: technikScene,
		finalLook: "3",
		hook: "Ein langer Satz mit drei Verben! Klick die drei Schritte durch und zerlege ihn planvoll.",
		found: "Bei einem langen Satzgefüge trennst du zuerst die Teilsätze, bestimmst in jedem Teilsatz das Prädikat und fragst dann Subjekt und Objekte gezielt ab.",
		explore: {
			kind: "choose",
			options: [
				{
					text: "~1. Teilsätze trennen",
					say: "Kommas und Einleiter (*Quamquam ... quī ...*) teilen den langen Satz in drei überschaubare Stücke!",
				},
				{
					text: "~2. Prädikate suchen",
					say: "Die Konstruktionsmethode startet immer beim Prädikat: *clāmant*, *sunt* (Relativsatz) und *pārent / dēfendunt*!",
				},
				{
					text: "~3. Satzglieder abfragen",
					say: "Wer gehorcht? *cīvēs* (Nom. Pl.). Wem gehorchen sie? *cōnsulī* (Dat. Sg. zu *pārent*)!",
				},
			],
		},
		pieces: [
			{
				kind: "text",
				title: "Schritt 1: Teilsätze sauber trennen",
				look: "1",
				text: "Vor der Detailübersetzung eines Satzgefüges markierst du die Grenzen durch Klammern oder Striche: *[Quamquam hostēs ad portās urbis clāmant,] cīvēs tamen, (quī in forō sunt,) cōnsulī pārent et mūrōs dēfendunt.*",
				chips: [
					[
						c("abl", "Quamquam ...", "Konzessivsatz"),
						c("nom", "quī in forō sunt", "Relativsatz"),
						c("verb", "cīvēs ... pārent", "Hauptsatz"),
					],
				],
			},
			{
				kind: "text",
				title: "Schritt 2: Zuerst immer das Prädikat!",
				look: "2",
				text: "Die Konstruktionsmethode beginnt in jedem Teilsatz mit dem Prädikat: Es verrät Person, Numerus und Tempus. Im eingeschobenen Relativsatz *quī in forō sunt* ist *sunt* das Prädikat; im Hauptsatz sind es *pārent* und *dēfendunt*.",
				chips: [
					[
						c("verb", "clāmant", "3. Pl. Präs."),
						c("nom", "sunt", "Prädikat im Rel.-Satz"),
						c("verb", "pārent / dēfendunt", "3. Pl. Präs."),
					],
				],
			},
			{
				kind: "text",
				title: "Schritt 3: Abfragen & in gutes Deutsch bringen",
				look: "3",
				text: "Vom Prädikat fragst du die Satzglieder ab: Wer? *cīvēs* (Subjekt). Wem gehorchen sie? *cōnsulī* (Dativ zu *pārēre*). Wen/was verteidigen sie? *mūrōs* (Akkusativ). Vorerschließungsfragen („Wer handelt? Wie reagieren die Bürger?“) helfen beim Verstehen des Zusammenhangs.",
				chips: [
					[
						c("nom", "cīvēs", "Wer? (Nom.)"),
						c("dat", "cōnsulī", "Wem? (Dat.)"),
						c("acc", "mūrōs", "Was? (Akk.)"),
					],
				],
			},
		],
		rounds: [
			place(
				"boxes",
				"Konstruktions-Reihenfolge ordnen",
				"Ordne die vier Arbeitsschritte der Konstruktionsmethode in die passende Phase.",
				[
					["s1", "1. Zuerst (Struktur)", "verb"],
					["s2", "2. Danach (Satzglieder & Deutsch)", "nom"],
				],
				[
					["~Teilsätze abgrenzen", "s1", "Erst Grenzen mit Klammern oder Strichen setzen."],
					["~Prädikate bestimmen", "s1", "Das Prädikat ist immer der Startpunkt."],
					["~Subjekt & Objekte abfragen", "s2", "Vom Prädikat aus Kasus erfragen."],
					["~In gutes Deutsch glätten", "s2", "Am Ende verständliches Deutsch formulieren."],
				],
				"Genau in dieser Reihenfolge knackst du auch lange Sätze!",
			),
			mark(
				"text",
				"Markiere alle drei Prädikate",
				"Tippe im Satz genau die drei gebeugten Verben (Prädikate) an.",
				[
					["Quamquam", "Subjunktion, kein Verb."],
					["hostēs", "Subjekt des Nebensatzes."],
					["clāmant,", "1. Prädikat (Konzessivsatz)!", true],
					["cīvēs,", "Subjekt des Hauptsatzes."],
					["quī", "Relativpronomen."],
					["in forō", "Ortsangabe."],
					["sunt,", "2. Prädikat (eingeschobener Relativsatz)!", true],
					["cōnsulī", "Dativobjekt zu pārent."],
					["pārent.", "3. Prädikat (Hauptsatz)!", true],
				],
				"Alle drei Prädikate erkannt: clāmant, sunt und pārent!",
			),
			talk(
				"Satz-Detektiv mit Quintus",
				"Antworte auf beide Erschließungsfragen zum Satz *Cīvēs, quī in forō sunt, cōnsulī pārent et mūrōs dēfendunt*.",
				"quintus",
				"iulia",
				[
					[
						"In welchem Kasus steht *cōnsulī* neben *pārent* („sie gehorchen“)?",
						[
							["~Dativ Singular (Wem gehorchen sie?)", "pārēre steht mit Dativ: dem Konsul.", true],
							["~Nominativ Plural", "cōnsul gehört zur 3. Deklination — Nom. Pl. wäre cōnsulēs."],
							["~Genitiv Singular", "Gen. Sg. der 3. Deklination endet auf -is (cōnsulis)."],
						],
					],
					[
						"Und was bringt das Vorerschließen vor der Wort-für-Wort-Übersetzung?",
						[
							[
								"~Du erfasst Thema, Handelnde und Satzbau, bevor du Details übersetzt.",
								"So vermeidest du sinnlose Wort-für-Wort-Fehler!",
								true,
							],
							[
								"~Du musst die Endungen gar nicht mehr bestimmen.",
								"Die Endungen bleiben entscheidend für Kasus und Tempus.",
							],
							[
								"~Du übersetzt jedes Wort strikt von links nach rechts.",
								"Wegen der freien Wortstellung führt das oft in die Irre.",
							],
						],
					],
				],
				"Mit Struktur, Prädikat und Abfragen behältst du immer die Übersicht!",
				"Konstruktions- und Abfragemethode sitzen!",
			),
		],
		tips: [
			"Welches Satzglied hält im Lateinischen Person, Numerus und Tempus fest?",
			"Schau in den Einschub zwischen den Kommas: *quī in forō ___*.",
			"Frage nach *pārent*: Wem gehorchen die Bürger?",
		],
		slips: [
			"Im Lateinischen ist die Wortstellung frei — das erste Wort links ist oft nicht das Subjekt.",
			"Adjektive zu zählen verrät weder Handelnde noch Satzbau.",
		],
		extra: reqChoice(
			"p3",
			"Wie gehst du bei einem langen lateinischen Satzgefüge vor der Detailübersetzung vor?",
			"~Teilsätze durch Klammern/Striche trennen und je Teilsatz das Prädikat bestimmen",
			[
				["~Wörter alphabetisch sortieren und nachschlagen", "Die Reihenfolge und Teilsatzstruktur gehen dabei verloren."],
				["~Sofort mit dem ersten Wort ganz links beginnen", "Das erste Wort ist oft nicht einmal das Subjekt."],
			],
			"Erst Teilsätze trennen, dann je Teilsatz das Prädikat bestimmen.",
			"Schau auf Schritt 1 und 2 in der Konstruktionsmethode.",
		),
		bonus: [
			bonusChoice(
				"b1",
				"Welche Aufgabe hat der Einschub *quī in forō sunt* im Satz *Cīvēs, quī in forō sunt, cōnsulī pārent*?",
				"~Er ist ein Relativsatz, der das Subjekt *cīvēs* näher beschreibt",
				[
					["~Er ist der Hauptsatz mit dem Hauptprädikat", "Das Hauptprädikat ist pārent."],
					["~Er ist ein AcI ohne Kopfverb", "Ein AcI braucht ein Kopfverb, einen Akkusativ und einen Infinitiv."],
				],
				"*quī* leitet den eingeschobenen Relativsatz zu *cīvēs* ein („die Bürger, die auf dem Forum sind“).",
			),
			bonusType(
				"b2",
				"Welches Wort ist im Satz *Cīvēs cōnsulī pārent et mūrōs dēfendunt* das Akkusativobjekt zu *dēfendunt*?",
				["muros", "mūrōs"],
				"*mūrōs* (Akk. Pl. von *mūrus*) ist das Akkusativobjekt: „und verteidigen die Mauern“.",
				"Frage: Wen oder was verteidigen die Bürger?",
			),
		],
		again: "Das Satzgefüge noch einmal öffnen",
		jobs: [
			"Gliedere den Satz in seine drei Teilsätze, nenne die Prädikate und übersetze ihn ganz",
			"Formuliere zwei Erschließungsfragen zum Inhalt und begründe den Nutzen des Vorerschließens",
		],
		starts: [
			"~Teilsatz 1 (Konzessivsatz): …",
			"~Gesamtübersetzung: Obwohl die Feinde …",
		],
		topic: "Konstruktions- & Abfragemethode",
		card: ["Cīvēs cōnsulī pārent et mūrōs dēfendunt.", "Die Bürger gehorchen dem Konsul und verteidigen die Mauern."],
	},

	/* ---------- 24. l6-fehleranalyse ---------- */
	{
		id: "l6-fehleranalyse",
		picture: fehlerScene,
		finalLook: "3",
		hook: "In einer Schülerübersetzung stecken gleich mehrere typische Fehler — klick alle drei Prüfpunkte durch!",
		found: "Prüfe nach jeder Übersetzung drei Punkte: 1. Formen/Numerus/KNG, 2. Tempus/Satzbau (-ba-, -era-, -bi-) und 3. Subjekt-Objekt-Rollen sowie gutes Deutsch.",
		explore: {
			kind: "choose",
			options: [
				{
					text: "~1. Numerus & KNG",
					say: "*Mīlitēs fortēs* ist Plural („die tapferen Soldaten“), nicht Singular („der tapfere Soldat“)!",
				},
				{
					text: "~2. Tempuszeichen",
					say: "*dūx-era-nt* trägt das Plusquamperfekt-Zeichen *-era-* („hatten geführt“), nicht Präsens („führt“)!",
				},
				{
					text: "~3. Subjekt vs. Objekt",
					say: "*cēpērunt* ist 3. Plural → *hostēs* muss Nominativ Plural (Subjekt) sein, *urbem* ist Akkusativobjekt!",
				},
			],
		},
		pieces: [
			{
				kind: "text",
				title: "Prüfpunkt 1: Formen, Numerus und KNG",
				look: "1",
				text: "Vergleiche jedes übersetzte Nomen und Adjektiv mit seiner Endung: *Mīlitēs fortēs* ist Nominativ Plural → „die tapferen Soldaten“. Wer „der tapfere Soldat“ schreibt, macht einen Numerusfehler (Plural statt Singular).",
				chips: [
					[
						c("nom", "mīlitēs fortēs", "Nom. Pl."),
						c("verb", "~Fehler: Singular", "Numerusfehler"),
					],
				],
			},
			{
				kind: "text",
				title: "Prüfpunkt 2: Tempuszeichen und Satzbau",
				look: "2",
				text: "Prüfe bei jedem Verb Stamm und Tempuszeichen: *-ba-* = Imperfekt, *-era-* = Plusquamperfekt (*dūxerant* = sie hatten geführt), *-bi-* / *-ē-* = Futur I, Perfektstamm + *-ērunt* = Perfekt (*cēpērunt* von *capere, cēpī* = sie nahmen ein).",
				chips: [
					[
						c("verb", "dūx-era-nt", "Plusquamperfekt"),
						c("verb", "cēp-ērunt", "Perfekt Aktiv"),
					],
				],
			},
			{
				kind: "text",
				title: "Prüfpunkt 3: Kasusrollen und gutes Deutsch",
				look: "3",
				text: "In *hostēs urbem nōn cēpērunt* entscheidet die 3. Plural *cēpērunt*: *hostēs* ist das Subjekt (Nominativ Plural), *urbem* das Akkusativobjekt („aber die Feinde nahmen die Stadt nicht ein“). Prüfe am Schluss immer Sinn und gutes Deutsch!",
				chips: [
					[
						c("nom", "hostēs", "Nom. Pl. = Subjekt"),
						c("acc", "urbem", "Akk. Sg. = Objekt"),
						c("verb", "cēpērunt", "3. Pl. Perf."),
					],
				],
			},
		],
		rounds: [
			place(
				"boxes",
				"Fehlerarten diagnostizieren",
				"Ordne jeden Übersetzungsfehler der passenden Fehlerkategorie zu.",
				[
					["num", "Numerus / Kasus", "nom"],
					["temp", "Tempusfehler", "verb"],
				],
				[
					["~*mīlitēs fortēs* → der tapfere Soldat", "num", "Plural wurde als Singular übersetzt."],
					["~*dūxerant* → sie führen", "temp", "Plusquamperfekt (-era-) statt Präsens."],
					["~*hostēs* → den Feinden", "num", "hostēs ist Nominativ Plural (Subjekt), kein Dativ."],
					["~*cēpērunt* → sie werden einnehmen", "temp", "cēpērunt ist Perfekt, kein Futur."],
				],
				"Wer Fehler genau benennt, erkennt sie beim nächsten Text sofort!",
			),
			mark(
				"text",
				"Finde die vier Fehler im Entwurf",
				"Tippe im fehlerhaften Schülerentwurf zu *Mīlitēs fortēs dūxerant rēgem, sed hostēs urbem nōn cēpērunt* die vier falschen Stellen an.",
				[
					["~Der tapfere Soldat", "Numerusfehler: mīlitēs fortēs ist Plural!", true],
					["~führt", "Tempus- und Numerusfehler: dūxerant = hatten geführt!", true],
					["~den König,", "rēgem ist richtig als Akkusativobjekt übersetzt."],
					["~aber", "sed = aber ist richtig."],
					["~den Feinden", "Kasusfehler: hostēs ist Subjekt (die Feinde)!", true],
					["~nahm", "Numerusfehler: cēpērunt ist 3. Pl. (nahmen)!", true],
					["~die Stadt", "urbem = die Stadt ist richtig."],
					["~nicht ein.", "nōn + cēpērunt (einnehmen) passt."],
				],
				"Alle vier Fehler aufgespürt!",
			),
			mixer(
				"Korrigiere den Satz vollständig",
				"Setze die fehlerfreie Übersetzung von *Mīlitēs fortēs dūxerant rēgem, sed hostēs urbem nōn cēpērunt* zusammen.",
				null,
				[
					[
						"",
						[
							["~Die tapferen Soldaten", "mīlitēs fortēs = Nom. Pl.", true],
							["~Der tapfere Soldat", "mīlitēs ist Plural."],
							["~Den tapferen Soldaten", "Hier steht das Subjekt im Nominativ."],
						],
						" ",
					],
					[
						"",
						[
							["~hatten den König geführt,", "dūxerant = 3. Pl. Plusquamperfekt.", true],
							["~führen den König,", "Präsens ignoriert das -era-."],
							["~werden den König führen,", "Futur wäre dūcent."],
						],
						" ",
					],
					[
						"aber ",
						[
							["~die Feinde nahmen die Stadt nicht ein.", "hostēs (Subj.) + cēpērunt (3. Pl. Perf.).", true],
							["~die Stadt nahm die Feinde nicht ein.", "urbem ist Akkusativ und Singular, cēpērunt Plural."],
							["~den Feinden nahm die Stadt nicht ein.", "Das ergibt weder grammatisch noch inhaltlich Sinn."],
						],
						"",
					],
				],
				"Fehlerfrei korrigiert: Die tapferen Soldaten hatten den König geführt, aber die Feinde nahmen die Stadt nicht ein.",
			),
		],
		tips: [
			"Vergleiche die Zahl bei *mīlitēs fortēs* und das Zeichen *-era-* in *dūxerant*.",
			"Das Verb *cēpērunt* ist 3. Plural — wer ist also das Subjekt?",
			"Erkenne die Endung *-ērunt* am Perfektstamm *cēp-*.",
		],
		slips: [
			"Hier kommt weder ein AcI noch ein Genusfehler vor.",
			"Im Satz stehen weder Präpositionen noch ein Imperativ.",
		],
		extra: reqChoice(
			"p3",
			"Welche drei Prüfpunkte gehören zur Kontrolle jeder fertigen Übersetzung?",
			"~1. Formen/Numerus/KNG, 2. Tempus/Satzbau, 3. Sinn und gutes Deutsch",
			[
				["~1. Schriftfarbe, 2. Wortlänge, 3. Alphabet", "Die äußere Form prüft keine lateinische Grammatik."],
				["~1. Nur das erste Wort, 2. Nur Großbuchstaben, 3. Seitenzahl", "So bleiben Tempus- und Kasusfehler unentdeckt."],
			],
			"Formen/Numerus/KNG, Tempus/Satzbau sowie Sinn und gutes Deutsch decken fast alle Fehlerquellen ab.",
			"Denke an die 3-Punkte-Checkliste aus der Werkstatt.",
		),
		bonus: [
			bonusChoice(
				"b1",
				"Ein Schüler übersetzt *Nāvēs ad īnsulam nāvigābant* mit „Das Schiff segelte zur Insel“. Welcher Fehler liegt vor?",
				"~Numerusfehler (Plural *nāvēs / nāvigābant* als Singular übersetzt)",
				[
					["~Tempusfehler (Futur statt Imperfekt)", "„segelte“ trifft das Imperfekt nāvigābant bereits."],
					["~Präpositionsfehler bei ad", "ad + Akkusativ = „zu / an ... heran“ passt."],
				],
				"*nāvēs* und *nāvigābant* sind Plural → richtig: „Die Schiffe segelten zur Insel“.",
			),
			bonusType(
				"b2",
				"Welches Tempus hat die Verbform *vīcerant* (von *vincere, vīcī*)?",
				["plusquamperfekt", "plusquamperfekt aktiv"],
				"Perfektstamm *vīc-* + *-era-* + *-nt* = 3. Pl. Plusquamperfekt Aktiv („sie hatten gesiegt“).",
				"Achte auf das Tempuszeichen -era- nach dem Perfektstamm.",
			),
		],
		again: "Schülerentwurf noch einmal ansehen",
		jobs: [
			"Benenne alle vier Fehler im Entwurf mit Fachbegriffen und schreibe die richtige Übersetzung",
			"Entwirf deine persönliche 3-Punkte-Checkliste für die nächste Übersetzung",
		],
		starts: [
			"~Fehler 1: mīlitēs fortēs ist Plural …",
			"~Richtige Übersetzung: Die tapferen Soldaten …",
		],
		topic: "Übersetzungen prüfen",
		card: ["Mīlitēs fortēs rēgem dūxerant.", "Die tapferen Soldaten hatten den König geführt."],
	},

	/* ---------- 25. l6-textarbeit-lernen ---------- */
	{
		id: "l6-textarbeit-lernen",
		picture: textarbeitScene,
		finalLook: "3",
		hook: "Drei kleine Signalwörter teilen einen ganzen Text in klare Abschnitte — klick sie der Reihe nach an!",
		found: "Gliederungswörter (*Prīmō*, *Deinde*, *Dēnique*) zeigen Einleitung, Fortgang und Abschluss; kurze tägliche 15-Minuten-Einheiten verankern Vokabeln dauerhafter als spätes Pauken.",
		explore: {
			kind: "choose",
			options: [
				{
					text: "~1. *Prīmō* (Einleitung)",
					say: "*Prīmō cīvēs in forō clāmābant.* — „Zuerst schrien die Bürger auf dem Forum“ (Ausgangslage).",
				},
				{
					text: "~2. *Deinde* (Fortgang)",
					say: "*Deinde cōnsul verba fēcit et cōnsilium dedit.* — „Dann sprach der Konsul und gab einen Rat“ (Wendepunkt).",
				},
				{
					text: "~3. *Dēnique* (Abschluss)",
					say: "*Dēnique omnēs pācem laudāvērunt.* — „Schließlich lobten alle den Frieden“ (Ergebnis).",
				},
			],
		},
		pieces: [
			{
				kind: "text",
				title: "Textaufbau über Gliederungswörter erfassen",
				look: "1",
				text: "Signale am Satzanfang zeigen den Aufbau eines Textes auf einen Blick: *Prīmō* (zuerst → Einleitung), *Deinde* (dann / daraufhin → Fortgang / Wendepunkt) und *Dēnique* (schließlich → Ergebnis / Abschluss).",
				chips: [
					[
						c("nom", "Prīmō", "zuerst"),
						c("dat", "Deinde", "dann / daraufhin"),
						c("gen", "Dēnique", "schließlich"),
					],
				],
			},
			{
				kind: "text",
				title: "Hilfsmittel gezielt statt blind nutzen",
				look: "2",
				text: "Ein Vokabelverzeichnis oder eine Formentabelle hilft dir erst dann wirklich, wenn du zuvor die Wortart und Endung bestimmst — sonst schlägst du das falsche Stichwort nach. Halte eigene Fundstellen und Merkkästen knapp und übersichtlich.",
				chips: [
					[
						c("nom", "~Wortart prüfen"),
						c("verb", "~Endung bestimmen"),
						c("abl", "~Kontext prüfen"),
					],
				],
			},
			{
				kind: "text",
				title: "Lernorganisation: regelmäßig statt Marathon",
				look: "3",
				text: "Für dauerhaftes Behalten schlagen tägliche 15-Minuten-Blöcke (mit verteilten Wiederholungen) jeden 5-Stunden-Marathon am Abend vor der Schulaufgabe. In der Gruppenarbeit hilft faires Feedback: Erst nennen, was gelungen ist, dann einen konkreten Verbesserungstipp geben.",
				chips: [
					[
						c("gen", "~15 Min. täglich", "nachhaltig"),
						c("verb", "~5-Std.-Marathon", "schnell vergessen"),
					],
				],
			},
		],
		rounds: [
			place(
				"boxes",
				"Sinnabschnitte zuordnen",
				"Ordne jeden lateinischen Satz dem passenden Abschnitt des Textaufbaus zu.",
				[
					["s1", "Einleitung (Prīmō)", "nom"],
					["s2", "Wendepunkt (Deinde)", "dat"],
					["s3", "Ergebnis (Dēnique)", "gen"],
				],
				[
					["Prīmō cīvēs in forō clāmābant.", "s1", "Prīmō = zuerst (Ausgangslage)."],
					["Deinde cōnsul verba fēcit.", "s2", "Deinde = daraufhin (Wendepunkt)."],
					["Dēnique omnēs pācem laudāvērunt.", "s3", "Dēnique = schließlich (Abschluss)."],
				],
				"Prīmō → Deinde → Dēnique: Der rote Faden ist sofort sichtbar!",
			),
			talk(
				"Lernplan-Check mit Iulia",
				"Wähle zweimal die wirksamere Lern- und Teamstrategie.",
				"iulia",
				"quintus",
				[
					[
						"In vier Tagen schreiben wir eine Schulaufgabe über Vokabeln, Tempora und den AcI. Wie teilst du die Zeit ein?",
						[
							[
								"~Jeden Tag 15 Minuten: erst Vokabeln, dann Formen, dann AcI, dann Probeübersetzung.",
								"Verteiltes Üben in kurzen Blöcken bleibt viel sicherer im Gedächtnis!",
								true,
							],
							[
								"~Drei Tage Pause und am letzten Abend fünf Stunden am Stück lernen.",
								"Beim Marathon ermüdet der Kopf schnell und das Wissen hält kaum an.",
							],
							[
								"~Alle Seiten nur einmal leise durchlesen, ohne selbst etwas zu übersetzen.",
								"Aktives Abrufen und eigenes Übersetzen wirken deutlich stärker.",
							],
						],
					],
					[
						"Und wie gibst du in der Partnerarbeit faires Feedback zu einer Übersetzung?",
						[
							[
								"~Erst bestätigen, was stimmt, und dann konkret auf Endung oder Tempus hinweisen.",
								"Konstruktives Feedback zeigt den nächsten Schritt ohne abzuwerten.",
								true,
							],
							[
								"~Nur „falsch“ darunter schreiben, ohne Stelle oder Grund zu nennen.",
								"Ohne konkrete Stelle weiß niemand, was verbessert werden soll.",
							],
							[
								"~Den Satz kommentarlos selbst neu schreiben.",
								"Dann versteht die andere Person nicht, woran der Fehler lag.",
							],
						],
					],
				],
				"Mit klarem Plan und fairem Feedback kommt man entspannt durchs Schuljahr!",
				"Lern- und Teamstrategie stehen!",
			),
			mixer(
				"Text zusammenfassen",
				"Bilde eine treffende 3-Schritt-Gliederung für den Materialtext.",
				null,
				[
					[
						"1. Prīmō: ",
						[
							["~Unruhe der Bürger auf dem Forum", "clāmābant = sie schrien auf dem Forum.", true],
							["~Siegesfeier im Circus Maximus", "Vom Circus ist im Text keine Rede."],
							["~Reise über das Meer", "Es geht um das Forum, nicht ums Meer."],
						],
						" → ",
					],
					[
						"2. Deinde: ",
						[
							["~Rede und Rat des Konsuls", "cōnsul verba fēcit et cōnsilium dedit.", true],
							["~Flucht der Soldaten", "Soldaten kommen hier nicht vor."],
							["~Bau eines Tempels", "Der Konsul hält eine Rede."],
						],
						" → ",
					],
					[
						"3. Dēnique: ",
						[
							["~Zustimmung aller zum Frieden", "omnēs pācem laudāvērunt.", true],
							["~Beginn eines neuen Krieges", "pācem bedeutet Frieden, nicht Krieg."],
							["~Abbruch der Versammlung", "Alle loben den Frieden."],
						],
						"",
					],
				],
				"Knapp, genau und am Text belegt!",
			),
		],
		tips: [
			"Achte auf das jeweils erste Wort der drei Sätze im Materialtext.",
			"Es steht als zweites Gliederungswort nach *Prīmō*.",
			"Verteilte kurze Einheiten schlagen spätes Auswendigpauken.",
		],
		slips: [
			"*cīvēs, cōnsul, omnēs* sind handelnde Personen, keine Gliederungssignale.",
			"*forō, verba, pācem* sind Sachbegriffe im Satzinneren.",
		],
		extra: reqChoice(
			"p3",
			"Welche Funktion haben Signale wie *Prīmō ... Deinde ... Dēnique* in einem lateinischen Text?",
			"~Sie gliedern den Textaufbau in Einleitung, Fortgang und Abschluss",
			[
				["~Sie verändern das Genus aller folgenden Nomen", "Adverbien beeinflussen das Genus nicht."],
				["~Sie zeigen an, dass alle Verben im Futur stehen", "Im Materialtext stehen Imperfekt und Perfekt."],
			],
			"Gliederungswörter markieren die Sinnabschnitte eines Textes.",
			"Denke an die drei Abschnitte Einleitung → Wendepunkt → Ergebnis.",
		),
		bonus: [
			bonusChoice(
				"b1",
				"Du findest im Text die Verbform *laudāvērunt* und willst sie im Wörterbuch nachschlagen. Nach welchem Stichwort suchst du?",
				"~laudāre (bzw. laudō)",
				[
					["laudāvērunt", "Wörterbücher führen Verben nicht unter gebeugten Perfektformen."],
					["laudābant", "Imperfektformen stehen nicht als Stichwort im Wörterbuch."],
				],
				"Bestimme zuerst Stamm und Endung (-ērunt = 3. Pl. Perf.) und schlage die Grundform *laudō / laudāre* nach.",
			),
			bonusType(
				"b2",
				"Am Schluss des Textes leitet ein Signalwort das Ergebnis („schließlich“) ein — tippe es ein:",
				["denique", "dēnique"],
				"*Dēnique* („schließlich“) leitet den Abschlussabschnitt ein (*Dēnique omnēs pācem laudāvērunt*).",
				"Es ist das dritte Signalwort nach Prīmō und Deinde.",
			),
		],
		again: "Textauszug noch einmal lesen",
		jobs: [
			"Übersetze alle drei Sätze und gib jedem Sinnabschnitt eine knappe Überschrift",
			"Entwirf einen 4-Tage-Lernplan für die nächste Schulaufgabe und nenne ein faires Team-Feedback",
		],
		starts: [
			"~1. Zuerst (Prīmō): …",
			"~Tag 1 (15 Min.): …",
		],
		topic: "Textaufbau & Lernorganisation",
		card: ["Prīmō … Deinde … Dēnique …", "Zuerst … Dann … Schließlich …"],
	},
];
