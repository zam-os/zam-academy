// Stage 2 (Nomina, Pronomina & Zahlen — Mīliārium Aureum): 5 studio lessons.
// All Latin paradigm forms are derived directly from forms.ts!
import {
	ADJ3,
	conjugateIre,
	declineAdj3,
	declinePronoun,
	toRoman,
} from "../forms";
import {
	IRE_PERSONS,
	IRE_TENSES,
	NUM_HUNDREDS,
	NUM_REST,
	adj3Scene,
	demoScene,
	idemIpseScene,
	ireScene,
	numeralsScene,
} from "../scenes/miliarium";
import type { StudioLesson } from "../types";
import {
	bonusChoice,
	bonusType,
	c,
	mark,
	mixer,
	place,
	reqChoice,
	spot,
	stones,
	talk,
	tune,
} from "./make";

const ADJ_LIST = [ADJ3.vetus, ADJ3.gravis, ADJ3.pauper, ADJ3.dives] as const;

export const MILIARIUM: StudioLesson[] = [
	/* ---------- 6. l6-dritte-deklination-adjektive ---------- */
	{
		id: "l6-dritte-deklination-adjektive",
		picture: adj3Scene,
		finalLook: "a0 k1",
		hook: "Stell *vetus* (alt) auf den Genitiv Plural und vergleiche es mit dem i-Stamm *gravis*!",
		found: "*dīves*, *pauper* und *vetus* sind konsonantisch: Ablativ Singular *-e*, Genitiv Plural *-um* – und bei *vetus* Neutrum Plural *vetera*.",
		explore: {
			kind: "tune",
			controls: [
				{ id: "a", label: "Adjektiv", stops: ["vetus", "gravis", "pauper", "dīves"] },
				{ id: "k", label: "Kasus", stops: ["~Ablativ Sg.", "~Genitiv Pl."] },
			],
			start: [1, 0],
			read: ([a, k]) => {
				const adj = ADJ_LIST[a];
				const form = declineAdj3(adj, k === 1 ? 1 : 0, k === 1 ? 1 : 4);
				return adj.kind === "cons"
					? `*${form}* (konsonantisch: Abl. *-e*, Gen. Pl. *-um*)`
					: `*${form}* (i-Stamm: Abl. *-ī*, Gen. Pl. *-ium*)`;
			},
			goal: ([a, k]) => a === 0 && k === 1,
		},
		pieces: [
			{
				kind: "text",
				title: "Substantive der 3. Deklination mit Stammwechsel",
				look: "a0 k0",
				text: "Lerne bei Substantiven der 3. Deklination immer den Genitiv Singular mit – er zeigt den echten Stamm: *rēx, rēgis*, *iter, itineris n.* (Weg), *cinis, cineris m.* (Asche), *scelus, sceleris n.* (Verbrechen).",
				chips: [
					[c("nom", "iter", "Nom. Sg."), c("gen", "itineris", "Gen. Sg."), c("acc", "itinera", "Nom./Akk. Pl.")],
					[c("nom", "cinis"), c("gen", "cineris", "Asche")],
				],
			},
			{
				kind: "text",
				title: "Normale Adjektive der 3. Deklination: i-Stämme",
				look: "a1 k0",
				text: "Drei-, zwei- und einendige Adjektive wie *ācer, ācris, ācre*, *fortis, forte* oder *gravis, grave* beugen fast alle wie i-Stämme: Ablativ Singular *-ī*, Genitiv Plural *-ium*, Neutrum Plural *-ia*.",
				chips: [
					[c("abl", declineAdj3(ADJ3.gravis, 0, 4), "Abl. Sg. -ī"), c("gen", declineAdj3(ADJ3.gravis, 1, 1), "Gen. Pl. -ium"), c("nom", declineAdj3(ADJ3.gravis, 1, 0, true), "Ntr. Pl. -ia")],
				],
			},
			{
				kind: "text",
				title: "Die drei Ausnahmen: dīves, pauper, vetus",
				look: "a0 k1",
				text: "Nur drei wichtige einendige Adjektive bleiben rein konsonantisch: *dīves, dīvitis* (reich), *pauper, pauperis* (arm) und *vetus, veteris* (alt) – mit Ablativ Singular *-e* und Genitiv Plural *-um*; *vetus* bildet zudem im Neutrum Plural *vetera*.",
				chips: [
					[c("abl", declineAdj3(ADJ3.pauper, 0, 4), "cum amīcō …"), c("gen", declineAdj3(ADJ3.vetus, 1, 1), "exempla …"), c("nom", declineAdj3(ADJ3.vetus, 1, 0, true), "Ntr. Pl.")],
				],
			},
		],
		rounds: [
			stones(
				"Endungssteine setzen",
				"Setze die genaue Endung an jeden Stamm. Eine Endung bleibt übrig.",
				[
					["mit einem armen Freund (Abl. Sg.)", "pauper", "-e", `${declineAdj3(ADJ3.pauper, 0, 4)} (kons.)`, "abl", "*pauper* ist konsonantisch → Abl. Sg. *-e*."],
					["der Vorfahren (Gen. Pl.)", "veter", "-um", `${declineAdj3(ADJ3.vetus, 1, 1)} (kons.)`, "gen", "*vetus* ist konsonantisch → Gen. Pl. *-um*."],
					["im schweren Krieg (Abl. Sg.)", "grav", "-ī", `${declineAdj3(ADJ3.gravis, 0, 4)} (i-Stamm)`, "abl", "*gravis* ist ein i-Stamm → Abl. Sg. *-ī*."],
					["schwerer Kriege (Gen. Pl.)", "grav", "-ium", `${declineAdj3(ADJ3.gravis, 1, 1)} (i-Stamm)`, "gen", "*gravis* ist ein i-Stamm → Gen. Pl. *-ium*."],
				],
				"Konsonantisch und i-Stamm sauber getrennt!",
				[["-ia", "*-ia* gehört zum Neutrum Plural der i-Stämme (*gravia*)."]],
			),
			tune(
				"Formenmaschine: 3. Deklination",
				"Stelle dreimal das gesuchte Adjektiv im verlangten Kasus ein.",
				[
					{ id: "a", label: "Adjektiv", stops: ["vetus", "gravis", "pauper", "dīves"] },
					{ id: "k", label: "Kasus", stops: ["~Ablativ Sg.", "~Genitiv Pl."] },
				],
				[0, 0],
				([a, k]) => {
					const adj = ADJ_LIST[a];
					return `*${declineAdj3(adj, k === 1 ? 1 : 0, k === 1 ? 1 : 4)}*`;
				},
				[
					["Bilde den Ablativ Singular von *pauper* („arm“).", ([a, k]) => a === 2 && k === 0, "Wähle *pauper* und *Ablativ Sg.* → *paupere*."],
					["Bilde den Genitiv Plural von *gravis* („schwer“).", ([a, k]) => a === 1 && k === 1, "Wähle *gravis* und *Genitiv Pl.* → *gravium*."],
					["Bilde den Genitiv Plural von *dīves* („reich“).", ([a, k]) => a === 3 && k === 1, "Wähle *dīves* und *Genitiv Pl.* → *dīvitum*."],
				],
				"Alle drei Formen auf Anhieb getroffen!",
			),
			place(
				"boxes",
				"Konsonantisch oder i-Stamm?",
				"Ordne die sechs gebeugten Formen der richtigen Klasse zu.",
				[
					["cons", "Konsonantisch (*dīves, pauper, vetus*)", "verb"],
					["i", "i-Stamm (*gravis, fortis*)", "nom"],
				],
				[
					[declineAdj3(ADJ3.pauper, 0, 4), "cons", "Abl. Sg. auf *-e* → konsonantisch."],
					[declineAdj3(ADJ3.vetus, 1, 1), "cons", "Gen. Pl. auf *-um* → konsonantisch."],
					[declineAdj3(ADJ3.vetus, 1, 0, true), "cons", "Ntr. Pl. auf *-a* (*vetera*) → konsonantisch."],
					[declineAdj3(ADJ3.gravis, 0, 4), "i", "Abl. Sg. auf *-ī* → i-Stamm."],
					[declineAdj3(ADJ3.gravis, 1, 1), "i", "Gen. Pl. auf *-ium* → i-Stamm."],
					[declineAdj3(ADJ3.gravis, 1, 0, true), "i", "Ntr. Pl. auf *-ia* (*gravia*) → i-Stamm."],
				],
				"Keine Falle mehr bei den Adjektiven der 3. Deklination!",
			),
		],
		tips: [
			"*vetus* gehört zu den drei konsonantischen Ausnahmen – wie endet der Genitiv Plural?",
			"*pauper* ist konsonantisch: Ablativ Singular auf *-e*, nicht auf *-ī*.",
			"Der Stamm von *iter* erweitert sich ab dem Genitiv zu *itiner-*.",
		],
		slips: [
			"*-ium* gehört zu i-Stämmen (*gravium*), nicht zum konsonantischen *vetus*.",
			"*vetus* gehört zur 3. Deklination, nicht zur o-Deklination (*-ōrum*).",
		],
		extra: reqChoice(
			"p3",
			"Welche drei Adjektive der 3. Deklination beugen rein konsonantisch (Abl. Sg. *-e*, Gen. Pl. *-um*)?",
			"dīves, pauper, vetus",
			[
				["fortis, gravis, ācer", "*fortis*, *gravis* und *ācer* sind normale i-Stämme (*fortī, fortium*)."],
				["bonus, magnus, altus", "Diese drei gehören zur a-/o-Deklination, nicht zur 3. Deklination."],
			],
			"Genau: *dīves (dīvitis)*, *pauper (pauperis)* und *vetus (veteris)* sind die drei konsonantischen Ausnahmen.",
			"Es geht um „reich“, „arm“ und „alt“.",
		),
		bonus: [
			bonusType(
				"b1",
				"Setze *gravis* („schwer“, i-Stamm!) im Ablativ Singular ein: *in bellō ___*",
				[declineAdj3(ADJ3.gravis, 0, 4), "gravi"],
				"Richtig: *gravis* ist ein i-Stamm → Ablativ Singular *gravī* (anders als *vetere* / *paupere*!).",
				"*gravis* gehört nicht zu den drei konsonantischen Ausnahmen – welche Ablativ-Endung hat ein i-Stamm?",
			),
			bonusChoice(
				"b2",
				"Welches Formenpaar stellt *vetus* (konsonantisch) und *gravis* (i-Stamm) im Neutrum Plural richtig gegenüber?",
				`${declineAdj3(ADJ3.vetus, 1, 0, true)} – ${declineAdj3(ADJ3.gravis, 1, 0, true)}`,
				[
					["veteria – grava", "Genau verkehrt herum: *vetus* hat kein *-i-*, *gravis* dagegen schon."],
					["veterum – gravium", "Das sind die Genitive Plural, nicht das Neutrum Plural."],
				],
				"Treffer: *vetus* bildet konsonantisch *vetera*, der i-Stamm *gravis* dagegen *gravia*.",
			),
		],
		again: "Übersicht zur 3. Deklination öffnen",
		jobs: [
			"Stelle *fortis* und *vetus* in Abl. Sg., Gen. Pl. und Ntr. Pl. gegenüber",
			"Übersetze den Satz über die alte Stadt und bestimme die KNG-Formen",
		],
		starts: [
			"~fortis (i-Stamm): Abl. Sg. …",
			"~vetus (konsonantisch): Abl. Sg. …",
		],
		topic: "3. Deklination: dīves, pauper, vetus",
		card: ["cum amīcō paupere · mōrēs veterum", "konsonantisch: -e im Abl., -um im Gen. Pl."],
	},

	/* ---------- 7. l6-demonstrativa-hic-ille-iste ---------- */
	{
		id: "l6-demonstrativa-hic-ille-iste",
		picture: demoScene,
		finalLook: "1",
		hook: "Nah bei mir, drüben bei dir oder berühmt in der Ferne? Tippe *hic*, *iste* und *ille* auf dem Forum an!",
		found: "*hic* zeigt auf das Nächste, *iste* oft kritisch auf das Gegenüber und *ille* auf Entferntes oder Berühmtes.",
		explore: {
			kind: "choose",
			options: [
				{
					text: "hic",
					say: "*hic, haec, hoc* („dieser hier“): nah beim Sprecher. Gen. *huius*, Dat. *huic*!",
					at: [150, 220, 74],
				},
				{
					text: "iste",
					say: "*iste, ista, istud* („dieser da bei dir“): oft kritisch oder spöttisch. Gen. *istīus*, Dat. *istī*.",
					at: [396, 220, 74],
				},
				{
					text: "ille",
					say: "*ille, illa, illud* („jener dort“): fern oder berühmt (*ille Homērus*). Gen. *illīus*, Dat. *illī*.",
					at: [650, 215, 74],
				},
			],
		},
		pieces: [
			{
				kind: "text",
				title: "Drei Zeigeperspektiven",
				look: "3",
				text: "*hic* zeigt auf das Nächste beim Ich (*in hāc terrā* = hier in diesem Land). *ille* verweist auf Fernes oder Berühmtes (*ille Homērus*). *iste* zielt auf das Gegenüber, oft abwertend („dieser da“).",
				chips: [
					[c("nom", "hic", "dieser hier"), c("verb", "iste", "dieser da"), c("dat", "ille", "jener berühmte")],
				],
			},
			{
				kind: "text",
				title: "Genitiv und Dativ Singular genau unterscheiden",
				look: "1",
				text: "Alle drei haben eigene pronominale Formen für alle Geschlechter, aber *hic* geht anders als *ille* und *iste*: *hic* bildet *huius / huic* (nicht *-īus*!), *ille* bildet *illīus / illī* und *iste* bildet *istīus / istī*.",
				chips: [
					[c("gen", declinePronoun("hic", 0, 1, 0), "Gen. hic"), c("dat", declinePronoun("hic", 0, 2, 0), "Dat. hic")],
					[c("gen", declinePronoun("ille", 0, 1, 0), "Gen. ille"), c("gen", declinePronoun("iste", 0, 1, 0), "Gen. iste")],
				],
			},
			{
				kind: "text",
				title: "Lautwechsel -n- und doppeltes haec",
				look: "2",
				text: "Vor *-c* wird *-m* zu *-n-*: *hunc* (Akk. m.), *hanc* (Akk. f.). Achte bei *haec* besonders auf die Doppelrolle: Es ist sowohl Nom. Sg. fem. (*haec fēmina*) als auch Nom./Akk. Pl. neutr. (*haec verba*)!",
				chips: [
					[c("acc", declinePronoun("hic", 0, 3, 0), "Akk. Sg. m."), c("acc", declinePronoun("hic", 0, 3, 1), "Akk. Sg. f.")],
					[c("nom", declinePronoun("hic", 0, 0, 1), "Sg. f. oder Pl. n.")],
				],
			},
		],
		rounds: [
			spot(
				"Zeigen auf dem Forum",
				"Tippe im Bild genau die Figur an, auf die der lateinische Ausdruck zeigt.",
				"0",
				[
					["hic", 150, 220, "hic", 74],
					["iste", 396, 220, "iste", 74],
					["ille", 650, 215, "ille", 74],
				],
				[
					[`${declinePronoun("hic", 0, 3, 0)} librum`, "hic", "*hunc* gehört zu *hic* – ganz nah bei Lucia."],
					[`${declinePronoun("iste", 0, 3, 1)} tabulam`, "iste", "*istam* gehört zu *iste* – in der Mitte bei Marcus."],
					[`${declinePronoun("ille", 0, 0, 0)} Homērus`, "ille", "*ille* zeigt nach hinten zum berühmten Dichter."],
				],
				"Alle drei Zeigeperspektiven sitzen!",
			),
			stones(
				"Genitiv und Dativ zusammenbauen",
				"Setze die richtige Genitiv- oder Dativform an die richtige Stelle. Ein Stein bleibt übrig.",
				[
					["Gen. Sg. von *hic*", "", declinePronoun("hic", 0, 1, 0), "Genitiv von *hic*", "gen", "*hic* hat im Genitiv *huius*, nicht *-īus*!"],
					["Dat. Sg. von *hic*", "", declinePronoun("hic", 0, 2, 0), "Dativ von *hic*", "dat", "*hic* bildet im Dativ Singular *huic*."],
					["Gen. Sg. von *ille*", "ill", "-īus", `${declinePronoun("ille", 0, 1, 0)} (alle Genera)`, "gen", "*ille* hat im Genitiv *-īus* → *illīus*."],
					["Dat. Sg. von *iste*", "ist", "-ī", `${declinePronoun("iste", 0, 2, 0)} (alle Genera)`, "dat", "*iste* hat im Dativ *-ī* → *istī*."],
				],
				"Keine Verwechslung mehr bei *huius* und *illīus*!",
				[["-ōrum", "*-ōrum* ist der Genitiv Plural (*hōrum, illōrum*)."]],
			),
			mixer(
				"Forum-Sätze vollenden",
				"Wähle in jeder Zeile das Pronomen, das zum Sinn passt.",
				["0", "1", "2", "3"],
				[
					[
						"Hier in unserer eigenen Stadt: *in*",
						[
							[declinePronoun("hic", 0, 4, 1), "Richtig: *in hāc urbe* = hier in dieser Stadt.", true],
							[declinePronoun("ille", 0, 4, 1), "*illā* würde in die Ferne zeigen („in jener“)."],
						],
						"*urbe.*",
					],
					[
						"Diesen unangenehmen Kerl da mag ich nicht:",
						[
							[declinePronoun("iste", 0, 3, 0), "Genau: *istum* drückt kritische Distanz zum Gegenüber aus.", true],
							[declinePronoun("hic", 0, 3, 0), "*hunc* meint etwas Nahes beim Sprecher."],
						],
						"*hominem nōn amō.*",
					],
					[
						"Jener berühmte Dichter Homer:",
						[
							[declinePronoun("ille", 0, 0, 0), "Treffer: *ille Homērus* hebt Berühmtes hervor.", true],
							[declinePronoun("iste", 0, 0, 0), "*iste* klänge abwertend statt anerkennend."],
						],
						"*Homērus.*",
					],
				],
				"Stark formuliert!",
			),
		],
		tips: [
			"Denke an *ille Homērus* (anerkennend) vs. *iste homō* vor Gericht (kritisch).",
			"Vor *-c* wird *-m* zu *-n-*: aus *hum-c* wird …",
			"Pronominaler Dativ Singular endet bei *ille* und *iste* auf *-ī*.",
		],
		slips: [
			"Beide Pronomina kommen in allen Kasus, Numeri und Genera vor.",
			"Beide können sich sowohl auf Menschen als auch auf Dinge beziehen.",
		],
		extra: reqChoice(
			"p3",
			"Wie lauten Genitiv und Dativ Singular (alle Genera) von *hic, haec, hoc*?",
			`${declinePronoun("hic", 0, 1, 0)} / ${declinePronoun("hic", 0, 2, 0)}`,
			[
				["hīus / hī", "Achtung: Nur *ille* (*illīus/illī*) und *iste* (*istīus/istī*) zeigen *-īus / -ī* – *hic* hat *huius / huic*!"],
				["hōrum / hīs", "*hōrum* und *hīs* sind Pluralformen (Gen. Pl. und Dat./Abl. Pl.)."],
			],
			"Richtig: *hic* bildet im Singular *huius* (Gen.) und *huic* (Dat.), während *ille* (*illīus/illī*) und *iste* (*istīus/istī*) auf *-īus / -ī* enden.",
			"Achte genau darauf: *hic* hat kein *-īus*!",
		),
		bonus: [
			bonusChoice(
				"b1",
				"Welche KNG-Form hat *haec* im Satz *Haec verba mē dēlectant*?",
				"~Nominativ Plural Neutrum („diese Worte“)",
				[
					["~Nominativ Singular Femininum („diese Frau“)", "Prüfe Nomen und Verb: *verba* ist Neutrum Plural und *dēlectant* steht im Plural!"],
					["~Ablativ Singular Femininum („durch diese“)", "Der Ablativ Singular Femininum lautet *hāc*."],
				],
				"Genau: *haec* passt zu *verba* (Nom. Pl. n.) und dem Pluralverb *dēlectant*.",
			),
			bonusType(
				"b2",
				"Wie lautet der Genitiv Singular von *iste* („dieser da“)?",
				[declinePronoun("iste", 0, 1, 0), "istius"],
				"Richtig: *istīus* (für alle drei Geschlechter).",
				"Bilde den pronominalen Genitiv auf *-īus* wie bei *illīus*.",
			),
		],
		again: "Pronomentafeln noch einmal öffnen",
		jobs: [
			"Bestimme KNG und Bedeutung von *haec* in beiden Sätzen",
			"Übersetze die Gerichtsrede und erkläre *hanc*, *ille* und *iste*",
		],
		starts: [
			"~In Satz a ist haec …",
			"~In Satz b ist haec …",
		],
		topic: "Demonstrativpronomina hic, ille, iste",
		card: ["in hāc urbe · ille Homērus", "hier in dieser Stadt · jener berühmte Homer"],
	},

	/* ---------- 8. l6-idem-ipse ---------- */
	{
		id: "l6-idem-ipse",
		picture: idemIpseScene,
		finalLook: "2",
		hook: "Dieselbe Rolle, der Konsul persönlich oder sein Spiegelbild? Klick die drei Wörter an und schau genau hin.",
		found: "*īdem* heißt „derselbe“, *ipse* hebt hervor („selbst / persönlich“), und nur *sē* ist reflexiv („sich“).",
		explore: {
			kind: "choose",
			options: [
				{
					text: "īdem",
					say: "*īdem, eadem, idem* („derselbe“) verbindet *is, ea, id* mit *-dem* (Akk. *eundem, eandem*).",
				},
				{
					text: "ipse",
					say: "*ipse, ipsa, ipsum* („selbst / persönlich“) steht neben einem Nomen und betont es: *Cōnsul ipse*.",
				},
				{
					text: "sē",
					say: "*sē* zeigt zurück aufs Subjekt („sich“): *Cōnsul sē laudat* = Der Konsul lobt sich selbst.",
				},
			],
		},
		pieces: [
			{
				kind: "text",
				title: "īdem, eadem, idem = derselbe",
				look: "1",
				text: "An *is, ea, id* hängt einfach *-dem*. Zwei kleine Lautregeln: *is + dem* wird zu langem *īdem*, *id + dem* zu kurzem *idem*, und vor *-d-* wird aus *-m* ein *-n-* (*eundem, eandem, eōrundem*).",
				chips: [
					[c("nom", declinePronoun("idem", 0, 0, 0), "m."), c("nom", declinePronoun("idem", 0, 0, 1), "f."), c("nom", declinePronoun("idem", 0, 0, 2), "n. kurz")],
					[c("acc", declinePronoun("idem", 0, 3, 0), "Akk. m."), c("acc", declinePronoun("idem", 0, 3, 1), "Akk. f.")],
				],
			},
			{
				kind: "text",
				title: "ipse, ipsa, ipsum = selbst / persönlich",
				look: "2",
				text: "*ipse* hebt eine Person oder Sache hervor („persönlich / gerade eben“). Im Genitiv und Dativ Singular gelten die pronominalen Endungen *ipsīus* und *ipsī*; alle anderen Formen folgen *bonus, -a, -um*.",
				chips: [
					[c("nom", `dea ${declinePronoun("ipse", 0, 0, 1)}`, "die Göttin selbst"), c("gen", declinePronoun("ipse", 0, 1, 0), "Gen. Sg."), c("dat", declinePronoun("ipse", 0, 2, 0), "Dat. Sg.")],
				],
			},
			{
				kind: "text",
				title: "Nie verwechseln: ipse vs. sē",
				look: "3",
				text: "Merk dir den Unterschied am Satz: *Cōnsul ipse cīvēs laudat* („Der Konsul selbst lobt die Bürger“ – niemand anderes!), aber *Cōnsul sē laudat* („Der Konsul lobt sich selbst“ – reflexiv!).",
				chips: [
					[c("verb", "Cōnsul ipse laudat", "persönlich"), c("dat", "Cōnsul sē laudat", "sich selbst")],
				],
			},
		],
		rounds: [
			place(
				"boxes",
				"īdem oder ipse?",
				"Sortiere jede Form in den passenden Kasten.",
				[
					["idem", "*īdem* („derselbe“)", "nom"],
					["ipse", "*ipse* („selbst / persönlich“)", "verb"],
				],
				[
					[declinePronoun("idem", 0, 3, 0), "idem", "*eum + dem → eundem* (Akk. Sg. m.)."],
					[declinePronoun("idem", 0, 4, 1), "idem", "*eā + dem → eādem* (z. B. *eādem hōrā*)."],
					[declinePronoun("idem", 0, 4, 0), "idem", "*eō + dem → eōdem* (z. B. *eōdem diē*)."],
					[declinePronoun("ipse", 0, 1, 0), "ipse", "*ipsīus* ist Genitiv Singular von *ipse*."],
					[declinePronoun("ipse", 0, 0, 1), "ipse", "*ipsa* heißt „selbst“ (fem. Sg.)."],
					[declinePronoun("ipse", 0, 3, 2), "ipse", "*ipsum* gehört zu *ipse* (Akk. m. oder Nom./Akk. n.)."],
				],
				"Alle sechs Formen sicher erkannt!",
			),
			mark(
				"text",
				"Finde nur das betonte ipse",
				"Tippe in der kleinen Geschichte genau die drei Formen von *ipse* („selbst / persönlich“) an – lass *īdem* und *sē* stehen!",
				[
					["Eādem", "*eādem* kommt von *īdem* („zur selben Stunde“)."],
					["hōrā", "Substantiv „Stunde“."],
					["dea", "Substantiv „Göttin“."],
					["ipsa", "Treffer: „die Göttin selbst“.", true],
					["templum", "Substantiv „Tempel“."],
					["intrāvit.", "Verb."],
					["Rēx", "Substantiv „König“."],
					["ipse", "Treffer: „der König persönlich“.", true],
					["in", "Präposition."],
					["eōdem", "*eōdem* kommt von *īdem* („in demselben“)."],
					["templō", "Substantiv."],
					["sē", "*sē* ist das Reflexivpronomen („sich“), nicht *ipse*."],
					["cōnsōlāvit", "Verb."],
					["et", "Konjunktion."],
					["ipsīus", "Treffer: Genitiv Singular von *ipse*.", true],
					["deae", "Substantiv."],
					["vōcem", "Substantiv."],
					["audīvit.", "Verb."],
				],
				"Alle drei *ipse*-Formen treffsicher von *īdem* und *sē* getrennt!",
			),
			talk(
				"Wer war es wirklich?",
				"Tullius fragt Marcus nach dem Tempelbesuch. Wähle dreimal den passenden lateinischen Satz.",
				"pater",
				"marcus",
				[
					[
						"~Kam der Konsul höchstpersönlich auf das Forum?",
						[
							["Cōnsul ipse in forum vēnit.", "Genau: *ipse* betont „höchstpersönlich“.", true],
							["Īdem cōnsul in forum vēnit.", "*īdem* hieße „derselbe Konsul“."],
							["Cōnsul sē in forum vēnit.", "*sē* ist ein Akkusativ-Reflexiv und passt hier gar nicht."],
						],
					],
					[
						"~Wann geschah das? Zur selben Stunde?",
						[
							["Eādem hōrā dea ipsa templum intrāvit.", "Richtig: *eādem hōrā* (Abl. f.) + *dea ipsa*.", true],
							["Eōdem hōrā dea ipsa templum intrāvit.", "*hōra* ist Femininum → *eādem*, nicht *eōdem*."],
						],
					],
					[
						"~Und wen lobte der König am Ende?",
						[
							["Rēx sē laudāvit.", "Treffer: „lobte sich selbst“ braucht das Reflexiv *sē*.", true],
							["Rēx ipse laudāvit.", "Hier fehlt das Objekt – *ipse* ersetzt kein *sē*!"],
						],
					],
				],
				"~Optimē! Du verwechselst *īdem*, *ipse* und *sē* nie mehr.",
				"Gespräch fehlerfrei gelöst!",
				{ look: "2" },
			),
		],
		tips: [
			"*ipse* steht neben *Magister* und betont „höchstpersönlich“.",
			"Aus *eum + dem* wird vor *-d-* ein *-n-*.",
			"Ablativ Singular Maskulinum/Neutrum von *is* (*eō*) plus *-dem*.",
		],
		slips: [
			"„Derselbe“ wäre *īdem*, nicht *ipse*.",
			"„Zu sich selbst“ bräuchte das Reflexivpronomen *sē*.",
		],
		extra: reqChoice(
			"p3",
			"Wie übersetzt du *Cōnsul sē laudat* im Unterschied zu *Cōnsul ipse cīvēs laudat*?",
			"~Der Konsul lobt sich selbst.",
			[
				["~Der Konsul selbst lobt die Bürger.", "Das wäre *Cōnsul ipse cīvēs laudat* – hier steht aber *sē* ohne *cīvēs*."],
				["~Derselbe Konsul lobt den Senat.", "„Derselbe“ wäre *īdem*, nicht *sē*."],
			],
			"Richtig: *sē* ist das Reflexivpronomen („sich selbst“), während *ipse* nur ein Nomen hervorhebt („persönlich“).",
			"Achte darauf, welches Wort im Satz Objekt zu *laudat* ist: *sē*.",
		),
		bonus: [
			bonusType(
				"b1",
				"Bilde den Akkusativ Singular Femininum von *īdem* (*eam* + *-dem*): ___",
				[declinePronoun("idem", 0, 3, 1)],
				"Genau: Vor *-d-* wandelt sich *-m* zu *-n-* → *eandem* (wie *eundem* im Maskulinum).",
				"Setze *eam* vor *-dem* und wandle das *-m* vor *-d-* um.",
			),
			bonusChoice(
				"b2",
				"Wie übersetzt du „Zur selben Stunde betrat die Göttin selbst den Tempel“ korrekt ins Lateinische?",
				"Eādem hōrā dea ipsa templum intrāvit.",
				[
					["Eōdem hōrā dea sē templum intrāvit.", "*hōra* ist Femininum (*eādem*), und „die Göttin selbst“ braucht *ipsa*, nicht *sē*."],
					["Ipsā hōrā eadem dea templum intrāvit.", "Hier wurden „dieselbe“ (*eādem*) und „selbst“ (*ipsa*) vertauscht!"],
				],
				"Richtig: *Eādem hōrā* (Abl. Sg. f. „zur selben Stunde“) + *dea ipsa* („die Göttin selbst“) + *templum intrāvit*.",
			),
		],
		again: "Kontrasttafel īdem / ipse öffnen",
		jobs: [
			"Übersetze beide Sätze mit *ipse*, *eōdem* und *sē* und erkläre den Unterschied",
			"Erkläre das Zusammenwachsen von *is, ea, id* + *-dem* an drei Formen",
		],
		starts: [
			"~Satz a: Der König selbst …",
			"~Satz b: In demselben Tempel …",
		],
		topic: "īdem (derselbe) und ipse (selbst)",
		card: ["Eādem hōrā dea ipsa intrāvit.", "Zur selben Stunde trat die Göttin selbst ein."],
	},

	/* ---------- 9. l6-numeralia-1000 ---------- */
	{
		id: "l6-numeralia-1000",
		picture: numeralsScene,
		finalLook: "h4 r2",
		hook: "Dreh am Goldenen Meilenstein die Hunderter und Restzahl ein, bis das Gründungsjahr Roms (753) erscheint!",
		found: "Mit *I, V, X, L, C, D, M* und der Subtraktionsregel (*XL, XC, CD, CM*) liest du jede Zahl bis 1000.",
		explore: {
			kind: "tune",
			controls: [
				{ id: "h", label: "Hunderter", stops: ["~0", "~200 (CC)", "~400 (CD)", "~500 (D)", "~700 (DCC)"] },
				{ id: "r", label: "Zehner & Einer", stops: ["~9 (IX)", "~18 (XVIII)", "~53 (LIII)", "~79 (LXXIX)", "~90 (XC)"] },
			],
			start: [0, 0],
			read: ([h, r]) => {
				const n = NUM_HUNDREDS[h] + NUM_REST[r];
				return `*${toRoman(n)}* = ${n}${n === 753 ? " (Gründung Roms nach der Sage!)" : n === 79 ? " (Vesuvausbruch 79 n. Chr.!)" : n === 490 ? " (Subtraktion CD + XC!)" : ""}`;
			},
			goal: ([h, r]) => h === 4 && r === 2,
		},
		pieces: [
			{
				kind: "text",
				title: "Sieben Zeichen und die Subtraktionsregel",
				look: "h2 r4",
				text: "Alle Zahlen bis 1000 bestehen aus sieben Zeichen: *I* (1), *V* (5), *X* (10), *L* (50), *C* (100), *D* (500) und *M* (1000). Steht *I*, *X* oder *C* links vor einem größeren Zeichen, ziehst du ab: *IV* (4), *IX* (9), *XL* (40), *XC* (90), *CD* (400), *CM* (900).",
				chips: [
					[c("nom", "CD", "400"), c("acc", "XC", "90"), c("verb", toRoman(490), "490")],
				],
			},
			{
				kind: "text",
				title: "Berühmte Jahreszahlen und Ordinalia",
				look: "h0 r3",
				text: "Präge dir drei historische Daten ein: *79* = *LXXIX* (Vesuvausbruch), *218* = *CCXVIII* (Hannibals Alpenzug) und *509* = *DIX* (Beginn der Republik). Wichtige Ordnungszahlen: *vīcēsimus* (20.), *centēsimus* (100.), *mīllēsimus* (1000.).",
				chips: [
					[c("verb", toRoman(79), "79 n. Chr."), c("abl", toRoman(218), "218 v. Chr."), c("nom", toRoman(509), "509 v. Chr.")],
				],
			},
			{
				kind: "text",
				title: "mīlle vs. mīlia + Genitiv",
				look: "h4 r2",
				text: "Achte bei 1000 auf Einzahl und Mehrzahl: *mīlle* im Singular ist unveränderlich (*mīlle mīlitēs* = 1000 Soldaten). Im Plural ist *mīlia, mīlium n.* ein deklinierbares Nomen und verlangt den Genitiv Plural: *duo mīlia mīlitum*!",
				chips: [
					[c("nom", "mīlle mīlitēs", "gleicher Kasus"), c("gen", "duo mīlia mīlitum", "+ Genitiv Pl.")],
				],
			},
		],
		rounds: [
			tune(
				"Jahreszahlen am Meilenstein",
				"Stelle dreimal die historische Jahreszahl auf dem Meilenstein ein.",
				[
					{ id: "h", label: "Hunderter", stops: ["~0", "~200 (CC)", "~400 (CD)", "~500 (D)", "~700 (DCC)"] },
					{ id: "r", label: "Zehner & Einer", stops: ["~9 (IX)", "~18 (XVIII)", "~53 (LIII)", "~79 (LXXIX)", "~90 (XC)"] },
				],
				[0, 0],
				([h, r]) => {
					const n = NUM_HUNDREDS[h] + NUM_REST[r];
					return `*${toRoman(n)}* = ${n}`;
				},
				[
					["Stelle 79 n. Chr. (Vesuvausbruch) ein.", ([h, r]) => h === 0 && r === 3, "0 Hunderter + 79 (*LXXIX*)."],
					["Stelle 218 v. Chr. (Alpenzug Hannibals) ein.", ([h, r]) => h === 1 && r === 1, "200 (*CC*) + 18 (*XVIII*) = *CCXVIII*."],
					["Stelle 490 (doppelte Subtraktion!) ein.", ([h, r]) => h === 2 && r === 4, "400 (*CD*) + 90 (*XC*) = *CDXC*."],
				],
				"Du beherrschst alle sieben römischen Zahlzeichen!",
			),
			place(
				"rows",
				"Römisch in Arabisch",
				"Ordne jedes römische Zahlzeichen seinem genauen Wert zu.",
				[
					["490", "490", "verb"],
					["509", "509", "nom"],
					["218", "218", "abl"],
					["900", "900", "dat"],
				],
				[
					[toRoman(490), "490", "*CD* (400) + *XC* (90) = 490."],
					[toRoman(509), "509", "*D* (500) + *IX* (9) = 509."],
					[toRoman(218), "218", "*CC* (200) + *X* (10) + *VIII* (8) = 218."],
					[toRoman(900), "900", "*C* (100) links vor *M* (1000) = 900."],
				],
				"Addition und Subtraktion fehlerfrei gelesen!",
			),
			mixer(
				"mīlle oder mīlia?",
				"Wähle in jedem Ausdruck die grammatisch richtige Form.",
				["h0 r0", "h0 r3", "h1 r1", "h4 r2"],
				[
					[
						"Eintausend Soldaten:",
						[
							["mīlle mīlitēs", "Richtig: *mīlle* im Singular steht im selben Kasus wie *mīlitēs*.", true],
							["mīlle mīlitum", "Den Genitiv braucht erst der Plural *mīlia*."],
						],
					],
					[
						"Zweitausend Soldaten:",
						[
							["duo mīlia mīlitum", "Genau: *mīlia* regiert den Genitiv Plural *mīlitum*.", true],
							["duo mīlle mīlitēs", "Ab zweitausend heißt es *mīlia* + Genitiv Plural!"],
						],
					],
					[
						"Dreitausend Schiffe:",
						[
							["tria mīlia nāvium", "Treffer: *mīlia* (Neutrum Plural) + Genitiv Plural *nāvium*.", true],
							["trēs mīlia nāvēs", "*mīlia* ist Neutrum (*tria*) und verlangt den Genitiv *nāvium*."],
						],
					],
				],
				"Den Unterschied zwischen *mīlle* und *mīlia* hast du sicher im Griff!",
			),
		],
		tips: [
			"Zerlege von links nach rechts: *D* (500) + *CC* (200) + *L* (50) + *III* (3).",
			"50 (*L*) + 20 (*XX*) + 9 (*IX*).",
			"Nach dem Plural *mīlia* steht das Gezählte im Genitiv Plural (*mīles → …*).",
		],
		slips: [
			"*CC* sind zweimal 100 (= 200), nicht nur 100.",
			"*C* steht hier rechts neben *D*, wird also addiert (500 + 200), nicht abgezogen.",
		],
		extra: reqChoice(
			"p3",
			"Wie schreibst du die Zahl 490 richtig nach der Subtraktionsregel?",
			toRoman(490),
			[
				["CCCCLXXXX", "Vier gleiche Zeichen nebeneinander vermeidet die Subtraktionsregel (*CD* und *XC*)."],
				["XD", "*X* (10) darf nur vor *L* (50) oder *C* (100) abgezogen werden, nicht vor *D* (500)."],
			],
			"Richtig: 400 = *CD* (500 − 100) und 90 = *XC* (100 − 10) → *CDXC*.",
			"Zerlege 490 in 400 und 90 und wende bei beiden die Subtraktionsregel an.",
		),
		bonus: [
			bonusType(
				"b1",
				"Schreibe das Gründungsjahr der Republik 509 (v. Chr.) in römischen Zahlzeichen: ___",
				[toRoman(509), "dix"],
				"Genau: *D* (500) + *IX* (9) = *DIX*.",
				"Kombiniere das Zeichen für 500 mit der Subtraktionszahl für 9.",
			),
			bonusChoice(
				"b2",
				"Wie unterscheidet sich „eintausend Soldaten“ grammatisch von „zweitausend Soldaten“?",
				"~mīlle mīlitēs (gleicher Kasus), aber duo mīlia mīlitum (+ Gen. Pl.)",
				[
					[
						"~mīlle steht immer mit Genitiv Plural, mīlia immer mit Akkusativ Singular",
						"Genau umgekehrt: Erst der Plural *mīlia* ist ein Substantiv mit Genitiv Plural.",
					],
					[
						"~Beide Zahlwörter sind völlig unveränderlich und verlangen keinen Genitiv",
						"*mīlia* wird gebeugt (*mīlia, mīlium, mīlibus*) und verlangt den Genitiv Plural.",
					],
				],
				"Richtig: *mīlle* ist unveränderlich (*mīlle mīlitēs*), der Plural *mīlia* dagegen deklinierbar mit Genitiv Plural (*duo mīlia mīlitum*).",
			),
		],
		again: "Zahlentafel noch einmal öffnen",
		jobs: [
			"Übertrage *CCXVIII*, *CDXLIV* und *CMXCIX* in arabische Zahlen",
			"Erkläre *mīlle nāvēs* vs. *tria mīlia nāvium* und übersetze den Satz",
		],
		starts: [
			"~CCXVIII = …",
			"~CDXLIV = …",
			"~CMXCIX = …",
		],
		topic: "Römische Zahlen bis 1000 & mīlia",
		card: ["LXXIX · CCXVIII · DCCLIII", "79 · 218 · 753"],
	},

	/* ---------- 10. l6-stammformen-ire ---------- */
	{
		id: "l6-stammformen-ire",
		picture: ireScene,
		finalLook: "t0 p3",
		hook: "Stell bei *īre* (gehen) im Präsens auf „sie (3. Pl.)“ und beobachte, wie sich der Stamm *ī-* plötzlich verwandelt!",
		found: "Vor *a, o, u* wechselt *īre* zu *e-* (*eō, eunt, euntēs*). Im Perfekt heißt es *iī, īstī, iit, iērunt*.",
		explore: {
			kind: "tune",
			controls: [
				{ id: "t", label: "Tempus", stops: ["~Präsens", "~Imperfekt", "~Futur I", "~Perfekt"] },
				{ id: "p", label: "Person", stops: ["~ich (1. Sg.)", "~er / sie (3. Sg.)", "~wir (1. Pl.)", "~sie (3. Pl.)"] },
			],
			start: [0, 1],
			read: ([t, p]) => {
				const form = conjugateIre(IRE_TENSES[t], IRE_PERSONS[p]);
				return `*${form}*${form.startsWith("e") ? " — Achtung: Stamm *e-* vor *o/u*!" : ""}`;
			},
			goal: ([t, p]) => t === 0 && p === 3,
		},
		pieces: [
			{
				kind: "text",
				title: "Wann ī- zu e- wechselt",
				look: "t0 p3",
				text: "Im Präsens von *īre* (gehen) wechselt der kurze/lange Stamm *ī-* vor dunklen Vokalen (*a, o, u*) zu *e-*: *eō, īs, it, īmus, ītis, eunt* – genauso im PPA *iēns, euntis* (*euntēs*) und in *exeunt, redeunt*.",
				chips: [
					[c("verb", conjugateIre(0, 0), "ich"), c("abl", conjugateIre(0, 2), "er/sie"), c("verb", conjugateIre(0, 5), "sie (e-!)")],
				],
			},
			{
				kind: "text",
				title: "Imperfekt, Futur I und Perfekt von īre",
				look: "t3 p3",
				text: "Imperfekt (*ībam, ībat*) und Futur I (*ībō, ībit*) hängen *-ba-* und *-bō* direkt an *ī-*. Im Perfekt fällt meist das *-v-* aus: *iī, īstī, iit, iimus, īstis, iērunt* (z. B. *adībat* / *adiit*).",
				chips: [
					[c("abl", conjugateIre(1, 2), "Impf. 3. Sg."), c("nom", conjugateIre(2, 0), "Fut. I 1. Sg."), c("gen", conjugateIre(3, 5), "Perf. 3. Pl.")],
				],
			},
			{
				kind: "text",
				title: "Komposita und vier Stammformen",
				look: "t1 p1",
				text: "Mit Vorsilben bildet *īre* wichtige Verben: *adīre* (hingehen), *exīre* (hinausgehen), *redīre* (zurückkehren), *trānsīre* (überqueren), *perīre* (umkommen). Bei neuen Verben lernst du alle vier Stammformen mit, z. B. *scrībere, scrībō, scrīpsī, scrīptum*.",
				chips: [
					[c("nom", "scrībere", "Inf."), c("verb", "scrībō", "Präs."), c("dat", "scrīpsī", "Perf."), c("acc", "scrīptum", "PPP")],
				],
			},
		],
		rounds: [
			tune(
				"Formenmaschine: īre",
				"Stelle dreimal die verlangte Form von *īre* ein.",
				[
					{ id: "t", label: "Tempus", stops: ["~Präsens", "~Imperfekt", "~Futur I", "~Perfekt"] },
					{ id: "p", label: "Person", stops: ["~ich (1. Sg.)", "~er / sie (3. Sg.)", "~wir (1. Pl.)", "~sie (3. Pl.)"] },
				],
				[0, 0],
				([t, p]) => `*${conjugateIre(IRE_TENSES[t], IRE_PERSONS[p])}*`,
				[
					["Stelle „sie gehen“ (3. Pl. Präsens) ein.", ([t, p]) => t === 0 && p === 3, "Präsens + 3. Pl. → *eunt*."],
					["Stelle „er ging“ (3. Sg. Imperfekt) ein.", ([t, p]) => t === 1 && p === 1, "Imperfekt + 3. Sg. → *ībat*."],
					["Stelle „sie gingen / sind gegangen“ (3. Pl. Perfekt) ein.", ([t, p]) => t === 3 && p === 3, "Perfekt + 3. Pl. → *iērunt*."],
				],
				"Alle drei *īre*-Formen sitzen!",
			),
			place(
				"rows",
				"Komposita von īre",
				"Ordne jedes zusammengesetzte Verb seiner Bedeutung zu.",
				[
					["ad", "hingehen / aufsuchen", "nom"],
					["ex", "hinausgehen", "abl"],
					["red", "zurückkehren", "gen"],
					["trans", "überqueren", "dat"],
				],
				[
					["adīre", "ad", "*ad-* (heran) + *īre* = hingehen / aufsuchen."],
					["exīre", "ex", "*ex-* (hinaus) + *īre* = hinausgehen."],
					["redīre", "red", "*red-* (zurück) + *īre* = zurückkehren."],
					["trānsīre", "trans", "*trāns-* (hinüber) + *īre* = überqueren."],
				],
				"Die wichtigsten *īre*-Verben erkennst du sofort!",
			),
			stones(
				"Komposita bauen",
				"Setze die passende gebeugte *īre*-Form an das Präfix. Ein Stein bleibt übrig.",
				[
					["er ging hin (3. Sg. Impf.)", "ad", conjugateIre(1, 2), conjugateIre(1, 2, "ad"), "abl", "3. Sg. Imperfekt von *īre* ist *ībat* → *adībat*."],
					["er ging hin (3. Sg. Perf.)", "ad", conjugateIre(3, 2), conjugateIre(3, 2, "ad"), "gen", "3. Sg. Perfekt von *īre* ist *iit* → *adiit*."],
					["sie kehren zurück (3. Pl. Präs.)", "red", conjugateIre(0, 5), conjugateIre(0, 5, "red"), "verb", "Vor *-unt* wird *ī-* zu *e-* → *redeunt*."],
					["wir werden hinausgehen (1. Pl. Fut. I)", "ex", conjugateIre(2, 3), conjugateIre(2, 3, "ex"), "nom", "1. Pl. Futur I von *īre* ist *ībimus* → *exībimus*."],
				],
				"Alle vier Komposita sauber gebeugt!",
				[["īunt", "Vor *-unt* wechselt *ī-* immer zu *e-* (*eunt*), nie *īunt*!"]],
			),
		],
		tips: [
			"Vor *-unt* wechselt der Stamm *ī-* zu *e-*.",
			"Perfekt von *īre*: *iī, īstī, iit* – hänge *per-* davor!",
			"Denke an *rēs gestae*: *gerō, gessī, …*",
		],
		slips: [
			"Vor *o* und *u* bleibt *ī-* nicht stehen, sondern wechselt zu *e-* (*redeunt*).",
			"Bei *redīre* geht der Stammvokal *e* vor *-unt* nicht verloren.",
		],
		extra: reqChoice(
			"p3",
			"Wie lauten 3. Sg. Imperfekt und 3. Sg. Perfekt Aktiv von *adīre* („hingehen“)?",
			`${conjugateIre(1, 2, "ad")} / ${conjugateIre(3, 2, "ad")}`,
			[
				["adēbat / adīvit", "Imperfekt von *īre* hat kein *-ēbā-*, sondern *ībat* → *adībat*."],
				["adībit / adeunt", "*adībit* ist Futur I und *adeunt* ist 3. Pl. Präsens."],
			],
			"Genau: Imperfekt *adībat* („er ging hin“) und Perfekt *adiit* („er ist hingegangen / ging hin“).",
			"Imperfekt von *īre* ist *ībat*, Perfekt 3. Sg. ist *iit*.",
		),
		bonus: [
			bonusType(
				"b1",
				"Bilde die 3. Person Plural Perfekt Aktiv von *trānsīre* („sie überquerten“): ___",
				[conjugateIre(3, 5, "trāns"), "transierunt", "trānsīvērunt", "transiverunt"],
				"Richtig: *trāns-* + *iērunt* → *trānsiērunt* (auch *trānsīvērunt*).",
				"Verbinde *trāns-* mit der 3. Pl. Perfekt von *īre* (*iērunt*).",
			),
			bonusChoice(
				"b2",
				"Welche Reihe nennt alle vier Stammformen von *scrībere* (Infinitiv, 1. Sg. Präs., 1. Sg. Perf., PPP) richtig?",
				"scrībere, scrībō, scrīpsī, scrīptum",
				[
					["scrībere, scrībō, scrībāvī, scrībātum", "*scrībere* gehört zur konsonantischen Konjugation, nicht zur a-Konjugation."],
					["scrībere, scrībeō, scrīpuī, scrīpum", "Präsens ist *scrībō*, Perfekt *scrīpsī* und PPP *scrīptum*."],
				],
				"Genau: *scrībere, scrībō, scrīpsī, scrīptum* – damit kennst du Präsens-, Perfekt- und Partizipialstamm.",
			),
		],
		again: "Formenreihe von īre noch einmal öffnen",
		jobs: [
			"Bestimme Zeit und Person von *ībant*, *trānsiērunt*, *redeunt*, *exībimus*",
			"Übersetze den kurzen Text über die Bürger und erkläre *exiērunt* / *rediērunt*",
		],
		starts: [
			"~ībant: 3. Pl. …",
			"~trānsiērunt: 3. Pl. …",
			"~redeunt: 3. Pl. …",
		],
		topic: "Das unregelmäßige Verb īre & Stammformen",
		card: ["Hannibal Alpēs trānsiit.", "Hannibal überquerte die Alpen."],
	},
];
