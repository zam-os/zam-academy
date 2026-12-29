// Stage 3 (Verben & alle 6 Aktiv-Tempora — Circus Maximus): 5 studio lessons.
// Strictly ACTIVE indicative + Imperative I; forms generated from forms.ts.
import {
	PERSONS,
	VERBS,
	conjugateActive6,
	conjugateIrreg6,
	imperativeActive6,
	type IrregId,
} from "../forms";
import {
	imperfektScene,
	irregScene,
	perfektScene,
	plusqFutScene,
	praesensScene,
} from "../scenes/verba";
import type { StudioLesson } from "../types";
import {
	bonusChoice,
	bonusType,
	c,
	mixer,
	place,
	reqChoice,
	stones,
	talk,
	tune,
} from "./make";

const { vocare, monere, ducere, capere, audire } = VERBS;
const V5 = [vocare, monere, ducere, capere, audire] as const;
const IMPF_PERS = [0, 2, 3, 5] as const;
const PF_VERBS = [vocare, ducere, audire] as const;
const PF_TENSES = [3, 4, 5] as const;
const IRREGS: readonly IrregId[] = ["esse", "posse", "velle", "nolle", "malle", "ire"];
const IR_TENSES: readonly [number, number][] = [[0, 2], [0, 3], [4, 0], [4, 5]];

export const VERBA: StudioLesson[] = [
	/* ---------- 11. l6-praesens-imperativ ---------- */
	{
		id: "l6-praesens-imperativ",
		picture: praesensScene,
		finalLook: "v3 m0",
		hook: "Stelle auf *capere* (gemischte Konjugation) und „3. Pl. Präsens“ – entdecke das *-i-* in *capiunt*!",
		found: "Präsens Aktiv: Stamm + *-ō, -s, -t, -mus, -tis, -nt* (*capiunt, dūcunt, audiunt*). Imperativ Pl. der kons./gem. Konjugation: *-ite* (*dūcite*), kurz ohne *-e*: *dūc, dīc, fac*!",
		explore: {
			kind: "tune",
			controls: [
				{ id: "v", label: "Verb", stops: ["vocāre (a)", "monēre (e)", "dūcere (kons.)", "capere (gem.)", "audīre (i)"] },
				{ id: "m", label: "Form", stops: ["~3. Pl. Präsens", "~Imp. I Sg.", "~Imp. I Pl."] },
			],
			start: [0, 0],
			read: ([v, m]) => {
				const verb = V5[v];
				const form = m === 0 ? conjugateActive6(verb, 0, 5) : imperativeActive6(verb, m === 2);
				return `*${form}* (${["3. Pl. Präsens", "Imperativ Sg.", "Imperativ Pl."][m]} von *${verb.inf}*)`;
			},
			goal: ([v, m]) => v === 3 && m === 0,
		},
		pieces: [
			{
				kind: "text",
				title: "Die fünf Konjugationen im Präsens Aktiv",
				look: "v3 m0",
				text: "Alle fünf Klassen teilen dieselben sechs Personalendungen *-ō, -s, -t, -mus, -tis, -nt*. Achte auf die 3. Plural: a-Konj. *vocant*, e-Konj. *monent*, kons. dūcunt, gem. *capiunt* (wie *cupiunt*), i-Konj. *audiunt*!",
				chips: [
					[c("nom", conjugateActive6(ducere, 0, 5), "kons.: -unt"), c("verb", conjugateActive6(capere, 0, 5), "gem.: -iunt"), c("abl", conjugateActive6(audire, 0, 5), "i: -iunt")],
				],
			},
			{
				kind: "text",
				title: "Imperativ I: Befehle im Singular und Plural",
				look: "v4 m2",
				text: "Den Imperativ I Singular bildet der reine Stamm (*vocā, monē, audī*, kons. *cape*). Im Plural hängt man *-te* an (*vocāte, monēte, audīte*) — bei der konsonantischen und gemischten Konjugation mit Bindevokal -i-: dūcite, capite!",
				chips: [
					[c("verb", imperativeActive6(audire, true), "Hört! (i-Konj.)"), c("nom", imperativeActive6(ducere, true), "Führt! (kons. -ite)")],
				],
			},
			{
				kind: "text",
				title: "Drei kurze Imperative ohne -e: dūc, dīc, fac!",
				look: "v2 m1",
				text: "Drei häufige Verben verlieren im Imperativ Singular ihr *-e*: *dūcere* → dūc! (Führe!), *dīcere* → dīc! (Sag!), *facere* → fac! (Mach!). Im Plural sind sie wieder regelmäßig: *dūcite, dīcite, facite*.",
				chips: [
					[c("verb", "dūc · dīc · fac", "kurz im Sg."), c("abl", "dūcite · dīcite", "Pl. auf -ite")],
				],
			},
		],
		rounds: [
			tune(
				"Konjugations-Werkbank",
				"Stelle dreimal genau die gesuchte Präsens- oder Imperativform ein.",
				[
					{ id: "v", label: "Verb", stops: ["vocāre (a)", "monēre (e)", "dūcere (kons.)", "capere (gem.)", "audīre (i)"] },
					{ id: "m", label: "Form", stops: ["~3. Pl. Präsens", "~Imp. I Sg.", "~Imp. I Pl."] },
				],
				[0, 0],
				([v, m]) => `*${m === 0 ? conjugateActive6(V5[v], 0, 5) : imperativeActive6(V5[v], m === 2)}*`,
				[
					["Imperativ Plural von *dūcere* (*dūcite*).", ([v, m]) => v === 2 && m === 2, "Konsonantische Konjugation mit *-i-*: *dūcite*."],
					["3. Plural Präsens von *capere* (*capiunt*).", ([v, m]) => v === 3 && m === 0, "Gemischte Konjugation (*capiō*) → *capiunt*."],
					["Imperativ Plural von *audīre* (*audīte*).", ([v, m]) => v === 4 && m === 2, "i-Konjugation: *audīte*."],
				],
				"Alle drei Formen sicher eingestellt!",
			),
			stones(
				"Präsens- und Imperativ-Steine",
				"Setze die genaue Endung an jeden Stamm. Eine Endung bleibt übrig.",
				[
					["3. Pl. Präsens (*capere*)", "cap", "-iunt", conjugateActive6(capere, 0, 5), "verb", "Gemischte Konjugation: *-iunt*."],
					["3. Pl. Präsens (*dūcere*)", "dūc", "-unt", conjugateActive6(ducere, 0, 5), "nom", "Konsonantische Konjugation: *-unt*."],
					["Imperativ Pl. (*dūcere*)", "dūc", "-ite", imperativeActive6(ducere, true), "abl", "Kons. Imperativ Plural: *-ite*."],
					["Imperativ Pl. (*audīre*)", "aud", "-īte", imperativeActive6(audire, true), "dat", "i-Konjugation Imperativ Plural: *-īte*."],
				],
				"Alle vier Endungen richtig gesetzt!",
				[["-ant", "*-ant* gehört zur a-Konjugation (*vocant*)."]],
			),
			place(
				"boxes",
				"Präsens oder Imperativ I?",
				"Sortiere die sechs Verbformen aus dem Unterrichtstext.",
				[
					["pres", "Indikativ Präsens Aktiv", "nom"],
					["imp", "Imperativ I (Aufforderung)", "verb"],
				],
				[
					["vocat (er ruft)", "pres", "3. Sg. Präsens Aktiv."],
					["cupiunt (sie wünschen)", "pres", "3. Pl. Präsens (gem. Konj.)."],
					["laudant (sie loben)", "pres", "3. Pl. Präsens (a-Konj.)."],
					["audīte! (hört!)", "imp", "Imperativ Plural (i-Konj.)."],
					["dīc! (sag!)", "imp", "Kurzer Imperativ Singular von *dīcere*."],
					["dūcite! (führt!)", "imp", "Imperativ Plural der kons. Konjugation."],
				],
				"Präsens und Imperativ sicher getrennt!",
			),
		],
		tips: [
			"Achte auf die 1. Sg. *capiō*: Das *-i-* bleibt in der 3. Plural erhalten!",
			"i-Konjugation Imperativ Plural = Stamm *audī-* + *-te*.",
			"Konsonantische Konjugation: 3. Pl. hat den Bindevokal *-u-*.",
		],
		slips: [
			"*capere* ist gemischte Konjugation (*capiō*), darum fehlt bei *capunt* das *-i-*.",
			"*-ent* gehört zur e-Konjugation (*monent*).",
		],
		extra: reqChoice(
			"p3",
			"Wie lautet der Imperativ I Plural der konsonantischen Konjugation (z. B. von *dūcere*)?",
			`~*${imperativeActive6(ducere, true)}* (-i- vor -te)`,
			[
				["~*dūcete* (mit -e- genau wie im Infinitiv *dūcere*)", "Vor *-te* wird der Bindevokal *-e-* im Plural zu *-i-* (*dūcite*)."],
				["~*dūcunt* (identisch mit der 3. Person Plural Präsens)", "*dūcunt* ist Indikativ („sie führen“), kein Imperativ."],
			],
			"Genau: *dūcite* (mit Bindevokal *-i-* vor *-te*).",
			"Denke an den Wechsel von *-e-* zu *-i-* im Plural.",
		),
		bonus: [
			bonusType(
				"b1",
				"Bilde den kurzen Imperativ I Singular von *dīcere* („Sag die Wahrheit!“: *___ vērum!*):",
				["dīc", "dic"],
				"Richtig: *Dīc vērum!* (*dūc, dīc, fac* stehen im Singular ohne *-e*).",
				"Eines der drei kurzen Imperativ-Verben ohne *-e*.",
			),
			bonusChoice(
				"b2",
				"Warum enden *dūcunt*, *capiunt* und *audiunt* zwar alle auf *-unt*, gehören aber zu drei verschiedenen Klassen?",
				"~dūcere (kons.), capere/-iō (gem.), audīre (i)",
				[
					["~Alle drei sind Formen derselben a-Konjugation mit unterschiedlichem Stamm", "Die a-Konjugation endet in der 3. Pl. auf *-ant*, nicht *-unt*."],
					["~Sie unterscheiden sich nur durch das Tempus (Präsens vs. Imperfekt vs. Perfekt)", "Alle drei Formen stehen im Präsens Aktiv."],
				],
				"Genau: *dūcunt* (kons., ohne *-i-*), *capiunt* (gem. auf *-ere, -iō*), *audiunt* (i-Konj. auf *-īre*).",
			),
		],
		again: "Text zu Präsens & Imperativ öffnen",
		jobs: [
			"Bestimme alle fünf Verben im Material nach Person, Numerus, Modus und übersetze",
			"Erkläre die verschiedenen Infinitive hinter *dūcunt*, *capiunt* und *audiunt*",
		],
		starts: [
			"~vocat: 3. Sg. Präs. Akt.",
			"~audīte: Imperativ …",
		],
		topic: "Präsens Aktiv & Imperativ I",
		card: ["Audīte, puerī! Dīc vērum!", "Hört zu, Jungen! Sag die Wahrheit!"],
	},

	/* ---------- 12. l6-imperfekt ---------- */
	{
		id: "l6-imperfekt",
		picture: imperfektScene,
		finalLook: "v4 p2",
		hook: "Stelle auf *audīre* und „1. Pl.“ – prüfe den Bindevokal vor *-bāmus*!",
		found: "Imperfekt Aktiv = Präsensstamm (+ *-ē-* / *-iē-*) + *-ba-/-bā-* + *-m, -s, -t, -mus, -tis, -nt*. Es schildert Zustände, Gewohnheiten und Erzählhintergrund.",
		explore: {
			kind: "tune",
			controls: [
				{ id: "v", label: "Verb", stops: ["vocāre", "monēre", "dūcere", "capere", "audīre"] },
				{ id: "p", label: "Person", stops: ["~1. Sg.", "~3. Sg.", "~1. Pl.", "~3. Pl."] },
			],
			start: [0, 0],
			read: ([v, p]) => `*${conjugateActive6(V5[v], 1, IMPF_PERS[p])}* (${PERSONS[IMPF_PERS[p]]} Imperfekt Aktiv von *${V5[v].inf}*)`,
			goal: ([v, p]) => v === 4 && p === 2,
		},
		pieces: [
			{
				kind: "text",
				title: "Das Erkennungszeichen: -ba- / -bā-",
				look: "v1 p1",
				text: "Jedes reguläre Imperfekt Aktiv trägt das Tempuszeichen *-ba-/-bā-* vor den Personalendungen *-m, -s, -t, -mus, -tis, -nt* (1. Sg. immer *-m*, nie *-ō*!): *vocābam*, *monēbat*, *colēbant*.",
				chips: [
					[c("nom", conjugateActive6(vocare, 1, 0), "1. Sg. -m"), c("verb", conjugateActive6(monere, 1, 2), "3. Sg. -bat")],
				],
			},
			{
				kind: "text",
				title: "Bindevokal -ā-, -ē- und -iē-",
				look: "v4 p2",
				text: "Vor *-ba-* steht in der a-Konjugation -ā- (*vocābam*), in der e- und konsonantischen Konjugation -ē- (*monēbat, dūcēbam, colēbant*) und in der gemischten sowie i-Konjugation -iē- (*capiēbam, audiēbāmus*).",
				chips: [
					[c("nom", conjugateActive6(ducere, 1, 0), "kons. -ēba-"), c("dat", conjugateActive6(audire, 1, 3), "i-Konj. -iēba-")],
				],
			},
			{
				kind: "text",
				title: "Hintergrund (Imperfekt) vs. Ereignis (Perfekt)",
				look: "v2 p3",
				text: "In Erzähltexten schildert das Imperfekt dauerhafte Zustände, Gewohnheiten oder den Hintergrund (*Dum puerī lūdēbant* = Während die Jungen spielten); das Perfekt setzt das plötzlich eintretende Ereignis (*pater vocāvit* = rief der Vater).",
				chips: [
					[c("abl", "habitābant · lūdēbant", "Hintergrund / Dauer"), c("verb", "vocāvit", "Ereignis (Perfekt)")],
				],
			},
		],
		rounds: [
			tune(
				"Imperfekt-Maschine einstellen",
				"Stelle dreimal die verlangte Imperfektform ein.",
				[
					{ id: "v", label: "Verb", stops: ["vocāre", "monēre", "dūcere", "capere", "audīre"] },
					{ id: "p", label: "Person", stops: ["~1. Sg.", "~3. Sg.", "~1. Pl.", "~3. Pl."] },
				],
				[0, 0],
				([v, p]) => `*${conjugateActive6(V5[v], 1, IMPF_PERS[p])}*`,
				[
					["3. Sg. Imperfekt von *monēre* (*monēbat*).", ([v, p]) => v === 1 && p === 1, "*monē-* + *-bat* → *monēbat*."],
					["1. Pl. Imperfekt von *audīre* (*audiēbāmus*).", ([v, p]) => v === 4 && p === 2, "i-Konj. mit *-iē-*: *audiēbāmus*."],
					["3. Pl. Imperfekt von *capere* (*capiēbant*).", ([v, p]) => v === 3 && p === 3, "Gemischte Konj. mit *-iē-*: *capiēbant*."],
				],
				"Alle drei Imperfektformen sitzen!",
			),
			stones(
				"Imperfekt-Steine bauen",
				"Setze den passenden Imperfekt-Baustein an. Ein Stein bleibt übrig.",
				[
					["1. Sg. (*vocāre*)", "voc", "-ābam", conjugateActive6(vocare, 1, 0), "nom", "a-Konj. + *-ābam*."],
					["3. Sg. (*monēre*)", "mon", "-ēbat", conjugateActive6(monere, 1, 2), "verb", "e-Konj. + *-ēbat*."],
					["3. Pl. (*dūcere*)", "dūc", "-ēbant", conjugateActive6(ducere, 1, 5), "abl", "kons. Konj. + *-ēbant*."],
					["1. Pl. (*audīre*)", "aud", "-iēbāmus", conjugateActive6(audire, 1, 3), "dat", "i-Konj. + *-iēbāmus*."],
				],
				"Alle vier Formen richtig gebaut!",
				[["-ērunt", "*-ērunt* ist 3. Pl. Perfekt, kein Imperfekt."]],
			),
			place(
				"boxes",
				"Hintergrund (Imperfekt) oder Ereignis (Perfekt)?",
				"Ordne die sechs Verbformen nach ihrer Erzählfunktion.",
				[
					["impf", "Imperfekt: Zustand / Dauer / Hintergrund", "nom"],
					["perf", "Perfekt: einmaliges Ereignis", "verb"],
				],
				[
					["habitābant (sie wohnten früher)", "impf", "*-ba-* schildert eine Gewohnheit in der Vergangenheit."],
					["colēbant (sie bestellten regelmäßig)", "impf", "*-ēba-* schildert dauerhafte Arbeit."],
					["lūdēbant (sie spielten gerade)", "impf", "Hintergrundhandlung während eines Ereignisses."],
					["vocāvit (plötzlich rief er)", "perf", "Perfekt setzt den Handlungsfortschritt."],
					["vēnit (da kam er)", "perf", "Einmaliges Ereignis im Vordergrund."],
					["vīdit (er erblickte)", "perf", "Punktuelle Handlung im Perfekt."],
				],
				"Imperfekt und Perfekt im Text sicher getrennt!",
			),
		],
		tips: [
			"Suche das charakteristische zweibuchstabige Tempuszeichen vor *-nt*.",
			"*monē-* + *-ba-* + Endung der 3. Singular.",
			"i-Konjugation braucht *-iē-* vor *-bāmus*.",
		],
		slips: [
			"*-ērunt* ist das Zeichen des Perfekts, nicht des Imperfekts.",
			"Die Vorsilbe *re-* ändert die Bedeutung, nicht das Tempus.",
		],
		extra: reqChoice(
			"p3",
			"Welche Aufgabe übernimmt das Imperfekt in lateinischen Erzähltexten?",
			"~Zustände, Gewohnheiten und Erzählhintergrund",
			[
				["~Es kündigt immer zukünftige Ereignisse nach dem heutigen Tag an", "Zukünftiges steht im Futur I, nicht im Imperfekt."],
				["~Es drückt ausschließlich direkte Befehle an mehrere Personen aus", "Direkte Befehle stehen im Imperativ I (*audīte!*)."],
			],
			"Genau: Das Imperfekt schildert Zustände, Gewohnheiten und den Hintergrund der Handlung.",
			"Denke an *Dum puerī lūdēbant, pater vocāvit*.",
		),
		bonus: [
			bonusType(
				"b1",
				"*capere* gehört zur gemischten Konjugation (mit *-iē-* vor *-ba-*): Wie heißt „ich ergriff“?",
				[conjugateActive6(capere, 1, 0), "capiebam"],
				"Richtig: *capiēbam* (gemischte Konjugation mit *-iē-* + *-bam*).",
				"Stamm *cap-* + *-iē-* + *-bam*.",
			),
			bonusChoice(
				"b2",
				"Warum heißt es *vocābam* mit *-ā-*, aber *dūcēbam* und *audiēbam* mit *-ē-*?",
				"~a-Konj. behält -ā-; kons./gem./i-Konj. nutzen -ē-/-iē-",
				[
					["~Weil vocābam in der Gegenwart und dūcēbam in der Zukunft steht", "Alle drei Formen sind Imperfekt Aktiv."],
					["~Weil nur a-Verben im Imperfekt die Endung -m tragen dürfen", "Jedes Imperfekt endet in der 1. Sg. auf *-m*."],
				],
				"Genau: *vocāre* hat den Stammvokal *-ā-*, während kons., gem. und i-Konjugation im Imperfekt *-ē-* bzw. *-iē-* vor *-ba-* einschieben.",
			),
		],
		again: "Imperfekt-Text noch einmal öffnen",
		jobs: [
			"Übersetze das Material und begründe Imperfekt vs. Perfekt bei *habitābant*, *lūdēbant*, *vocāvit*",
			"Erkläre *vocābam* vs. *dūcēbam*/*audiēbam* und konjugiere *capere* (1. Sg., 3. Pl.)",
		],
		starts: [
			"~Einst wohnten die Römer …",
			"~habitābant steht im Imperfekt, weil …",
		],
		topic: "Imperfekt Aktiv (-ba-) & Erzählhintergrund",
		card: ["Dum puerī lūdēbant, pater vocāvit.", "Während die Jungen spielten, rief der Vater."],
	},

	/* ---------- 13. l6-perfekt ---------- */
	{
		id: "l6-perfekt",
		picture: perfektScene,
		finalLook: "3",
		hook: "Zieh den Schieber durch alle sechs Perfektarten – erkennst du *cēpī* und *cucurrī* sofort?",
		found: "Perfekt Aktiv = Perfektstamm (3. Stammform) + *-ī, -istī, -it, -imus, -istis, -ērunt* in sechs Bildungsarten (v-, u-, s-, Dehnungs-, Reduplikations-, Stammperfekt).",
		explore: {
			kind: "slide",
			from: "1. v-Perfekt",
			to: "6. Stammperfekt",
			label: "Die sechs Perfektarten",
			stops: [
				"1. v-Perfekt: *vocāre → vocāvī* (ebenso *audīre → audīvī*).",
				"2. u-Perfekt: *monēre → monuī* (typisch für viele e-Verben).",
				"3. s-Perfekt: *dūcere → dūxī*, *dīcere → dīxī*, *scrībere → scrīpsī*, *mittere → mīsī*.",
				"4. Dehnungsperfekt (oft mit Ablaut): *vidēre → vīdī*, *capere → cēpī*!",
				"5. Reduplikationsperfekt (Vorsilben-Doppelung): *currere → cucurrī*, *dare → dedī*.",
				"6. Stammperfekt (unveränderter Stamm): *dēfendere → dēfendī* (3. Sg. *dēfendit* = Präs. oder Perf.!).",
			],
			goal: 3,
		},
		pieces: [
			{
				kind: "text",
				title: "Ein einziger Endungssatz für alle Verben",
				look: "0",
				text: "Im Perfekt Aktiv teilen alle Konjugationen dieselben sechs Endungen am Perfektstamm (3. Stammform): -ī, -istī, -it, -imus, -istis, -ērunt (*vīdī, vīdistī, vīdit, vīdimus, vīdistis, vīdērunt*).",
				chips: [
					[c("nom", "-ī · -istī · -it", "Singular"), c("verb", "-imus · -istis · -ērunt", "Plural")],
				],
			},
			{
				kind: "text",
				title: "Die sechs Perfektarten im Überblick",
				look: "2",
				text: "Lerne immer die 3. Stammform mit: v-Perfekt (*vocāvī*), u-Perfekt (*monuī*), s-Perfekt (*scrīpsī, mīsī, dīxī*), Dehnungsperfekt (*vīdī, cēpī*), Reduplikationsperfekt (*cucurrī*) und Stammperfekt (*dēfendī*).",
				chips: [
					[c("dat", "scrīpsī · dīxī", "s-Perfekt"), c("verb", "cēpī · vīdī", "Dehnung"), c("acc", "cucurrī", "Reduplikation")],
				],
			},
			{
				kind: "text",
				title: "Verwechslungsfalle beim Stammperfekt (dēfendit)",
				look: "5",
				text: "Beim Stammperfekt sieht die 3. Singular genauso aus wie das Präsens: *dēfendit* kann „er verteidigt“ (Präsens) oder „er verteidigte“ (Perfekt) sein. Erst das Erzähltempus der Umgebung im Text entscheidet!",
				chips: [
					[c("gen", "dēfendit", "Präs. ODER Perf. → Kontext prüfen!")],
				],
			},
		],
		rounds: [
			place(
				"rows",
				"Die Perfektarten erkennen",
				"Ordne jede Perfektform aus dem Material ihrer Bildungsart zu.",
				[
					["s", "s-Perfekt (-s-/-x-)", "dat"],
					["dehn", "Dehnungsperfekt (mit Ablaut)", "verb"],
					["red", "Reduplikationsperfekt", "acc"],
					["stamm", "Stammperfekt (unverändert)", "gen"],
				],
				[
					["scrīpsit · dīxit · mīsit", "s", "*c/g + s = x*, *b + s = ps* → s-Perfekt."],
					["cēpī · vīdit", "dehn", "Langer Stammvokal (*a→ē*, *i→ī*)."],
					["cucurrērunt", "red", "Doppelter Anlaut *cu-curr-*."],
					["dēfendī", "stamm", "Präsens- und Perfektstamm identisch."],
				],
				"Alle vier Perfektarten sicher bestimmt!",
			),
			stones(
				"Perfektformen zusammensetzen",
				"Setze die passende Perfektendung an den Stamm. Eine Endung bleibt übrig.",
				[
					["3. Pl. (*vidēre*, Stamm *vīd-*)", "vīd", "-ērunt", "vīdērunt", "verb", "3. Pl. Perfekt endet immer auf *-ērunt*."],
					["3. Sg. (*scrībere*, Stamm *scrīps-*)", "scrīps", "-it", "scrīpsit", "nom", "3. Sg. Perfekt → *-it*."],
					["2. Sg. (*vocāre*, Stamm *vocāv-*)", "vocāv", "-istī", conjugateActive6(vocare, 2, 1), "abl", "2. Sg. Perfekt → *-istī*."],
					["1. Pl. (*capere*, Stamm *cēp-*)", "cēp", "-imus", conjugateActive6(capere, 2, 3), "dat", "1. Pl. Perfekt → *-imus*."],
				],
				"Alle vier Perfektformen richtig gebildet!",
				[["-bant", "*-bant* ist Imperfekt, kein Perfekt."]],
			),
			mixer(
				"Vom Perfekt zurück zum Infinitiv",
				"Finde dreimal den genauen Infinitiv zur Perfektform.",
				["2", "3", "4", "5"],
				[
					[
						"Zu welchem Infinitiv gehört *dīxī*?",
						[
							["dīcere", "Richtig: *dīcere, dīcō, dīxī* (sagen).", true],
							["dūcere", "*dūcere* bildet *dūxī* (mit *ū*), nicht *dīxī*."],
						],
					],
					[
						"Zu welchem Infinitiv gehört *cēpī*?",
						[
							["capere", "Genau: *capere, capiō, cēpī* (ergreifen).", true],
							["currere", "*currere* bildet *cucurrī*."],
						],
					],
					[
						"Zu welchem Infinitiv gehört *mīsit*?",
						[
							["mittere", "Treffer: *mittere, mittō, mīsī* (schicken).", true],
							["monēre", "*monēre* bildet *monuī* (u-Perfekt)."],
						],
					],
				],
				"Stammformen sicher zugeordnet!",
			),
		],
		tips: [
			"Aus *cap-* wird gedehntes *cēp-* (Vokalwechsel + Dehnung).",
			"Perfektstamm *vīd-* + Endung der 3. Plural Perfekt.",
			"*c + s = x*: Welches Verb für „sagen“ steckt in *dīxī*?",
		],
		slips: [
			"Im v-Perfekt stünde ein *-v-* wie bei *vocāvī*.",
			"Reduplikation verdoppelt den Wortanfang wie *cucurrī*.",
		],
		extra: reqChoice(
			"p3",
			"Welche Endungen bilden am Perfektstamm (3. Stammform) das gesamte Perfekt Aktiv?",
			"-ī, -istī, -it, -imus, -istis, -ērunt",
			[
				["-bam, -bās, -bat, -bāmus, -bātis, -bant", "Das sind die Imperfektendungen am Präsensstamm."],
				["-ō, -s, -t, -mus, -tis, -nt", "Das sind die Präsensendungen, nicht die besonderen Perfektendungen."],
			],
			"Genau: Perfektstamm + *-ī, -istī, -it, -imus, -istis, -ērunt*.",
			"Denke an *vīdī … vīdērunt*.",
		),
		bonus: [
			bonusType(
				"b1",
				"Setze an den Stamm *cēp-* die Endung für „ihr habt ergriffen“ (2. Pl. Perfekt):",
				[conjugateActive6(capere, 2, 4), "cepistis"],
				"Richtig: *cēpistis* (*cēp-* + *-istis*).",
				"Perfektstamm *cēp-* + Perfektendung der 2. Plural.",
			),
			bonusChoice(
				"b2",
				"Wie entscheidest du bei *Mīles urbem dēfendit*, ob *dēfendit* Präsens oder Stammperfekt ist?",
				"~Am Tempus der umgebenden Sätze im Text",
				[
					["~An der Endung -it, denn sie kommt im Lateinischen nur im Perfekt vor", "In der konsonantischen Konjugation endet auch die 3. Sg. Präsens auf *-it*."],
					["~Am Subjekt mīles, weil Soldaten nur in der Vergangenheit handeln", "Das Subjekt legt kein Tempus fest; entscheidend ist der Textkontext."],
				],
				"Genau: Bei Stammperfekten (*dēfendit*) sind 3. Sg. Präsens und Perfekt schriftgleich — der Kontext im Text entscheidet.",
			),
		],
		again: "Perfekt-Text noch einmal öffnen",
		jobs: [
			"Ordne *scrīpsit*, *mīsit*, *vīdit*, *cucurrērunt* ihrer Perfektart zu, nenne Infinitive und übersetze",
			"Erkläre die Doppeldeutigkeit von *dēfendit* (Präsens vs. Stammperfekt) und wie man sie löst",
		],
		starts: [
			"~scrīpsit: s-Perfekt von …",
			"~vīdit: Dehnungsperfekt von …",
		],
		topic: "Perfekt Aktiv & sechs Perfektarten",
		card: ["Mārcus epistulam scrīpsit et mīsit.", "Marcus schrieb einen Brief und schickte ihn."],
	},

	/* ---------- 14. l6-plusquamperfekt-futur ---------- */
	{
		id: "l6-plusquamperfekt-futur",
		picture: plusqFutScene,
		finalLook: "v1 t1",
		hook: "Stelle auf *dūcere* und „Futur I“ – warum steht dort *dūcet* statt *dūcebit*?",
		found: "Präsensstamm: Futur I (*-bō/-bi-* bei a-/e-Konj., *-am/-ēs/-et* bei kons./gem./i-Konj.). Perfektstamm: Plusquamperfekt (*-era-*) und Futur II (*-erō/-eri-*).",
		explore: {
			kind: "tune",
			controls: [
				{ id: "v", label: "Verb", stops: ["vocāre (a)", "dūcere (kons.)", "audīre (i)"] },
				{ id: "t", label: "Tempus", stops: ["~Plusquamperfekt", "~Futur I", "~Futur II"] },
			],
			start: [0, 0],
			read: ([v, t]) => {
				const verb = PF_VERBS[v];
				const p = t === 1 && v === 2 ? 0 : 2;
				return `*${conjugateActive6(verb, PF_TENSES[t], p)}* (${["Plusquamperfekt", "Futur I", "Futur II"][t]} von *${verb.inf}*)`;
			},
			goal: ([v, t]) => v === 1 && t === 1,
		},
		pieces: [
			{
				kind: "text",
				title: "Plusquamperfekt Aktiv: Perfektstamm + -era-",
				look: "v0 t0",
				text: "Für die Vorvergangenheit („hatte gerufen“) hängst du das Imperfekt von *esse* (*eram, erās, erat, erāmus, erātis, erant*) an den Perfektstamm: *vocāverat*, *parāverant*, *vēnerat*.",
				chips: [
					[c("dat", conjugateActive6(vocare, 3, 2), "er hatte gerufen"), c("dat", "parāverant", "sie hatten vorbereitet")],
				],
			},
			{
				kind: "text",
				title: "Zwei Futur-I-Gruppen: bō-Futur vs. a/ē-Futur!",
				look: "v1 t1",
				text: "Im Futur I teilen sich die Konjugationen: a- und e-Konjugation bilden das b-Futur (*vocābō, vidēbimus, intrābimus*); konsonantische, gemischte und i-Konjugation bilden das a/ē-Futur (*dūcam, dūcēs, dūcet*; *audiam, audiēs, audiet*)!",
				chips: [
					[c("nom", conjugateActive6(vocare, 4, 2), "a-/e-: -bit"), c("verb", conjugateActive6(ducere, 4, 2), "kons.: -et"), c("verb", conjugateActive6(audire, 4, 0), "i: -iam")],
				],
			},
			{
				kind: "text",
				title: "Futur II Aktiv: Perfektstamm + -erō / -eri-",
				look: "v0 t2",
				text: "Das Futur II („wird gerufen haben“) drückt Vorzeitigkeit in der Zukunft aus und hängt *-erō, -eris, -erit, -erimus, -eritis, -erint* an den Perfektstamm: *vocāverō*, *vocāverit*, *redierimus*.",
				chips: [
					[c("abl", conjugateActive6(vocare, 5, 0), "1. Sg. -erō"), c("abl", conjugateActive6(vocare, 5, 2), "3. Sg. -erit")],
				],
			},
		],
		rounds: [
			tune(
				"Zeitstrahl-Maschine einstellen",
				"Stelle dreimal genau die verlangte Tempusform ein.",
				[
					{ id: "v", label: "Verb", stops: ["vocāre (a)", "dūcere (kons.)", "audīre (i)"] },
					{ id: "t", label: "Tempus", stops: ["~Plusquamperfekt", "~Futur I", "~Futur II"] },
				],
				[0, 0],
				([v, t]) => `*${conjugateActive6(PF_VERBS[v], PF_TENSES[t], t === 1 && v === 2 ? 0 : 2)}*`,
				[
					["Futur I von *dūcere* (*dūcet*).", ([v, t]) => v === 1 && t === 1, "kons. Konj. nutzt das a/ē-Futur → *dūcet*."],
					["Futur I (1. Sg.) von *audīre* (*audiam*).", ([v, t]) => v === 2 && t === 1, "i-Konj. 1. Sg. Futur I → *audiam*."],
					["Futur II von *vocāre* (*vocāverit*).", ([v, t]) => v === 0 && t === 2, "Perfektstamm *vocāv-* + *-erit*."],
				],
				"Plusquamperfekt, Futur I und Futur II sitzen!",
			),
			place(
				"boxes",
				"Plusquamperfekt, Futur I oder Futur II?",
				"Sortiere die sechs Formen genau in das richtige Tempus.",
				[
					["plusq", "Plusquamperfekt (-era-)", "dat"],
					["fut1", "Futur I (Zukunft)", "verb"],
					["fut2", "Futur II (-erō/-eri-)", "abl"],
				],
				[
					["parāverant", "plusq", "Perfektstamm + *-erant* → Plusquamperfekt."],
					["dūxerās", "plusq", "Perfektstamm + *-erās* → Plusquamperfekt."],
					["vidēbimus", "fut1", "e-Konj. b-Futur → Futur I."],
					["dūcet", "fut1", "kons. Konj. a/ē-Futur → Futur I."],
					["redierimus", "fut2", "Perfektstamm *redi-* + *-erimus* → Futur II."],
					["dūxeris", "fut2", "Perfektstamm *dūx-* + *-eris* → Futur II."],
				],
				"Alle sechs Formen sicher einsortiert!",
			),
			mixer(
				"Ähnliche Formen genau unterscheiden",
				"Achte auf den entscheidenden Vokal! Wähle dreimal richtig.",
				["v1 t0", "v1 t1", "v1 t2", "v0 t1"],
				[
					[
						"*dūcis* vs. *dūcēs*:",
						[
							["~dūcis = Präsens (du führst); dūcēs = Futur I (du wirst führen)", "Genau: *-ē-* kennzeichnet das konsonantische Futur I!", true],
							["~Beide Formen stehen im Präsens Aktiv", "Nur *dūcis* ist Präsens; *dūcēs* ist Futur I."],
						],
					],
					[
						"*dūxerās* vs. *dūxeris*:",
						[
							["~dūxerās = Plusquamperfekt; dūxeris = Futur II", "Richtig: *-erā-* = Plusquamperfekt, *-eri-* = Futur II.", true],
							["~dūxerās = Futur I; dūxeris = Imperfekt", "Beide sitzen am Perfektstamm *dūx-*."],
						],
					],
					[
						"Welches Zeichen bildet das Futur II am Perfektstamm?",
						[
							["-erō / -eri-", "Treffer: *vocāverō, vocāverit*!", true],
							["-bō / -bi-", "*-bō/-bi-* bildet das Futur I der a-/e-Konjugation am Präsensstamm."],
						],
					],
				],
				"Alle Vokal-Signale sauber unterschieden!",
			),
		],
		tips: [
			"*dūcere* ist konsonantisch: Kein *-b-*, sondern a/ē-Futur!",
			"Perfektstamm *vocāv-* + *-erat*.",
			"1. Singular im a/ē-Futur der i-Konjugation: *aud-* + *-iam*.",
		],
		slips: [
			"Das b-Futur gilt nur für a- und e-Konjugation, nicht für konsonantisches *dūcere*.",
			"3. Singular im a/ē-Futur hat *-e-* (*dūcet*), nicht *-a-*.",
		],
		extra: reqChoice(
			"p3",
			"Welches Zeichen zwischen Perfektstamm und Endung bildet das Futur II Aktiv?",
			"-erō / -eri- (z. B. vocāverō, vocāverit)",
			[
				["-era- (z. B. vocāverat, vocāverant)", "*-era-* bildet das Plusquamperfekt, nicht das Futur II."],
				["-bō / -bi- (z. B. vocābō, vocābit)", "*-bō/-bi-* sitzt am Präsensstamm und bildet das Futur I."],
			],
			"Genau: Perfektstamm + *-erō, -eris, -erit, -erimus, -eritis, -erint*.",
			"Vergleiche *vocāverat* (Plusq.) und *vocāverit* (Fut. II).",
		),
		bonus: [
			bonusType(
				"b1",
				"Im a/ē-Futur zeigt *dūcere* ein langes *-ē-* — wie heißt „du wirst führen“?",
				[conjugateActive6(ducere, 4, 1), "duces"],
				"Richtig: *dūcēs* (kons. Konj. a/ē-Futur; Präsens wäre *dūcis*).",
				"Konsonantisches Futur I nutzt *-ē-* in der 2. Singular.",
			),
			bonusChoice(
				"b2",
				"Worin unterscheiden sich *dūxerās* und *dūxeris*?",
				"~dūxerās = Plusquamperfekt; dūxeris = Futur II",
				[
					["~dūxerās = Imperfekt am Präsensstamm; dūxeris = Präsens Aktiv", "Beide Formen stehen am Perfektstamm *dūx-*."],
					["~dūxerās = Futur II; dūxeris = Plusquamperfekt", "Genau umgekehrt: *-erā-* ist Plusquamperfekt, *-eri-* ist Futur II."],
				],
				"Genau: *dūxerās* („du hattest geführt“, Plusquamperfekt) vs. *dūxeris* („du wirst geführt haben“, Futur II).",
			),
		],
		again: "Sätze zu allen 6 Tempora öffnen",
		jobs: [
			"Bestimme *parāverant*, *vidēbimus*, *redierimus* und übersetze alle drei Sätze",
			"Erkläre *dūcēs* vs. *dūcis* sowie *dūxerās* vs. *dūxeris*",
		],
		starts: [
			"~parāverant: 3. Pl. Plusquamperfekt …",
			"~vidēbimus: 1. Pl. …",
		],
		topic: "Plusquamperfekt, Futur I & Futur II",
		card: ["Crās urbem vidēbimus et templum intrābimus.", "Morgen werden wir die Stadt sehen und den Tempel betreten."],
	},

	/* ---------- 15. l6-unregelmaessige-verben ---------- */
	{
		id: "l6-unregelmaessige-verben",
		picture: irregScene,
		finalLook: "v5 t3",
		hook: "Schalte auf *īre* und „Futur I (3. Pl.)“ – entdecke, wie *īre* sein Futur I bildet!",
		found: "*possum* (*pot-* vor Vokal), *volō/vīs/vult*, *nōlō/nōn vult*, *mālō/māvult* und *īre* (*eō, īs, it, eunt*; Futur I *ībō … ībunt*!).",
		explore: {
			kind: "tune",
			controls: [
				{ id: "v", label: "Verb", stops: ["esse", "posse", "velle", "nōlle", "mālle", "īre"] },
				{ id: "t", label: "Form", stops: ["~Präs. 3. Sg.", "~Präs. 1. Pl.", "~Fut. I 1. Sg.", "~Fut. I 3. Pl."] },
			],
			start: [0, 0],
			read: ([v, t]) => {
				const id = IRREGS[v];
				const [tense, p] = IR_TENSES[t];
				return `*${conjugateIrreg6(id, tense, p)}* (${["Präs. 3. Sg.", "Präs. 1. Pl.", "Futur I 1. Sg.", "Futur I 3. Pl."][t]} von *${["esse", "posse", "velle", "nōlle", "mālle", "īre"][v]}*)`;
			},
			goal: ([v, t]) => v === 5 && t === 3,
		},
		pieces: [
			{
				kind: "text",
				title: "esse und posse: pos- vor s, pot- vor Vokal!",
				look: "v1 t1",
				text: "*posse* setzt sich aus *pot-* + *esse* zusammen: Vor *s* verschmilzt *t* zu *s* (possum, possumus, possunt), vor einem Vokal bleibt pot- stehen (potes, potest, poteram, poterō). Perfektstamm: *fu-* / *potu-*.",
				chips: [
					[c("nom", conjugateIrreg6("posse", 0, 3), "vor s → poss-"), c("verb", conjugateIrreg6("posse", 0, 2), "vor Vokal → pot-")],
				],
			},
			{
				kind: "text",
				title: "Die drei Willensverben: velle, nōlle, mālle",
				look: "v4 t0",
				text: "Merke dir den Unterschied in der 2. und 3. Singular Präsens: volō, vīs, vult (wollen), nōlō, nōn vīs, nōn vult (nicht wollen), mālō, māvīs, māvult (lieber wollen). Für Verbote dient *nōlī / nōlīte* + Infinitiv („Lass es!“).",
				chips: [
					[c("nom", "vult", "will"), c("verb", "nōn vult", "will nicht"), c("dat", "māvult", "will lieber")],
				],
			},
			{
				kind: "text",
				title: "īre (gehen): eō/eunt im Präsens, ībō/ībunt im Futur I!",
				look: "v5 t3",
				text: "Im Präsens wechselt *īre* vor *o/u* zu *e-*: eō, īs, it, īmus, ītis, eunt. Achtung im Futur I: *īre* bildet das b-Futur (*ībō, ībis, ībit, ībimus, ībitis, ībunt*)! Perfekt: *iī, īstī, iit … iērunt*.",
				chips: [
					[c("nom", "eō · it · eunt", "Präsens"), c("verb", `${conjugateIrreg6("ire", 4, 0)} · ${conjugateIrreg6("ire", 4, 5)}`, "Futur I auf -b-!")],
				],
			},
		],
		rounds: [
			tune(
				"Sonderverb-Werkbank",
				"Stelle dreimal genau die verlangte Form ein.",
				[
					{ id: "v", label: "Verb", stops: ["esse", "posse", "velle", "nōlle", "mālle", "īre"] },
					{ id: "t", label: "Form", stops: ["~Präs. 3. Sg.", "~Präs. 1. Pl.", "~Fut. I 1. Sg.", "~Fut. I 3. Pl."] },
				],
				[0, 0],
				([v, t]) => `*${conjugateIrreg6(IRREGS[v], IR_TENSES[t][0], IR_TENSES[t][1])}*`,
				[
					["3. Sg. Präsens von *mālle* (*māvult*).", ([v, t]) => v === 4 && t === 0, "*mālle* („lieber wollen“) → *māvult*."],
					["1. Pl. Präsens von *posse* (*possumus*).", ([v, t]) => v === 1 && t === 1, "Vor *s* steht *pos-* → *possumus*."],
					["1. Sg. Futur I von *īre* (*ībō*).", ([v, t]) => v === 5 && t === 2, "*īre* bildet das b-Futur → *ībō*."],
				],
				"Alle drei Sonderverbformen sicher eingestellt!",
			),
			place(
				"rows",
				"Bedeutung der sechs Sonderverben",
				"Ordne jeder Form die genaue deutsche Übersetzung zu.",
				[
					["kann", "er/sie kann", "nom"],
					["willnicht", "ich will nicht", "verb"],
					["lieber", "er/sie will lieber", "dat"],
					["gehen", "wir werden gehen", "abl"],
				],
				[
					[conjugateIrreg6("posse", 0, 2), "kann", "*potest* = er/sie kann."],
					[conjugateIrreg6("nolle", 0, 0), "willnicht", "*nōlō* = ich will nicht."],
					[conjugateIrreg6("malle", 0, 2), "lieber", "*māvult* = er/sie will lieber."],
					[conjugateIrreg6("ire", 4, 3), "gehen", "*ībimus* = wir werden gehen."],
				],
				"Alle vier Sonderverben treffend übersetzt!",
			),
			talk(
				"Auf dem Weg zum Forum",
				"Quintus und Iulia sprechen über ihre Pläne. Wähle dreimal die richtige Form.",
				"quintus",
				"iulia",
				[
					[
						"~Wie heißt „wir werden morgen nach Hause gehen“ mit *īre*?",
						[
							["Crās domum ībimus.", "Genau: *īre* nutzt das b-Futur (*ībō … ībimus*).", true],
							["Crās domum eēmus.", "*īre* bildet kein e-Futur, sondern *ībō, ībimus*."],
						],
					],
					[
						"~Warum steht in *possum* ein doppeltes s, in *poterō* aber ein t?",
						[
							["~Vor s wird pot- zu pos-; vor einem Vokal bleibt pot- erhalten.", "Richtig erkannt!", true],
							["~Weil poterō gar nicht zu posse gehört.", "*poterō* ist die 1. Sg. Futur I von *posse*."],
						],
					],
					[
						"~Wie bildest du ein höfliches Verbot an mehrere Personen („Fürchtet euch nicht!“)?",
						[
							["Nōlīte timēre!", "Genau: Imperativ Plural *nōlīte* + Infinitiv.", true],
							["Nōn vultis timēre!", "Das wäre eine Aussage („ihr wollt nicht“), kein Verbot."],
						],
					],
				],
				"~Jetzt beherrschst du alle sechs Sonderverben sicher.",
				"Alle drei Fragen gelöst!",
			),
		],
		tips: [
			"*mā-* steckt in *magis* („mehr / lieber“) + *vult*.",
			"*pos-* + *sumus* („wir sind“) = …",
			"*īre* bildet das Futur I mit *-b-* (*ībō, ībis …*).",
		],
		slips: [
			"„will nicht“ wäre *nōn vult* (*nōlle*).",
			"„kann nicht“ wäre *nōn potest* (*posse*).",
		],
		extra: reqChoice(
			"p3",
			"Welche Bildungsregel gilt ausnahmsweise für *īre* (gehen) im Futur I (1. Sg. und 3. Pl.)?",
			`~b-Futur: *${conjugateIrreg6("ire", 4, 0)}* – *${conjugateIrreg6("ire", 4, 5)}*`,
			[
				["~a/ē-Futur: *iam* – *ient* (wie *audīre*)", "Ausnahme! *īre* nutzt das b-Futur, nicht das a/ē-Futur."],
				["~identisch mit dem Präsens: *eō* – *eunt*", "*eō* und *eunt* stehen im Präsens („ich gehe / sie gehen“)."],
			],
			"Genau: *īre* bildet das b-Futur (*ībō* = ich werde gehen, *ībunt* = sie werden gehen).",
			"Denke an *crās domum ībimus* aus dem Text.",
		),
		bonus: [
			bonusType(
				"b1",
				"Ergänze das Verbot im Plural („Habt keine Angst!“): *___ timēre!*",
				["nōlīte", "nolite"],
				"Richtig: *Nōlīte timēre!* (Imperativ Plural von *nōlle* + Infinitiv).",
				"Imperativ Plural von *nōlle* (beginnt mit *nōl-*).",
			),
			bonusChoice(
				"b2",
				"Welche Erklärung stimmt für den Wechsel von *possum* zu *potest* und *poterō*?",
				"~pot- + s → poss-; vor Vokal bleibt pot-",
				[
					["~possum steht im Singular, potest und poterō stehen nur im Plural", "*possum*, *potest* und *poterō* stehen alle drei im Singular."],
					["~pot- steht nur in der Vergangenheit, pos- immer in der Zukunft", "*potest* ist Präsens und *poterō* ist Futur I."],
				],
				"Genau: *pot-* + *sum* wird vor *s* zu *possum*, während vor Vokal (*es, est, eram, erō*) das *t* bleibt.",
			),
		],
		again: "Text mit Sonderverben noch einmal öffnen",
		jobs: [
			"Bestimme alle Sonderverbformen im Material und übersetze beide Sätze",
			"Erkläre *possum* vs. *potest*/*poterō* und nenne das Verbot *nōlīte* + Infinitiv",
		],
		starts: [
			"~volō: 1. Sg. Präs. von velle …",
			"~possum hat ss, weil …",
		],
		topic: "Sonderverben: esse, posse, velle, nōlle, mālle, īre",
		card: ["Ad forum īre volō, nōlō domī manēre.", "Ich will zum Forum gehen, nicht zu Hause bleiben."],
	},
];
