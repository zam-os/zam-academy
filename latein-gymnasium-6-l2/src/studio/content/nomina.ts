// Stage 2 (Nomina, Kasus & Zahlen — Forum Rōmānum): 5 studio lessons.
// All nominal forms generated directly from forms.ts.
import {
	CASES,
	NOUNS,
	NUMERALS_12,
	declineBonus,
	declineFortis,
	declineIs,
	declineNoun6,
	toRoman,
} from "../forms";
import {
	aoDeclScene,
	decl3Scene,
	kngScene,
	numeraliaL2Scene,
	pronominaScene,
} from "../scenes/nomina";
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

const { serva, amīcus, templum, rēx, nōmen, urbs, mare } = NOUNS;
const AO_LIST = [serva, amīcus, templum] as const;
const AO_CASES = [0, 1, 3, 4] as const;
const D3_LIST = [rēx, nōmen, urbs, mare] as const;
const D3_CASES: readonly [number, number][] = [[0, 4], [1, 0], [1, 1]];

export const NOMINA: StudioLesson[] = [
	/* ---------- 6. l6-a-o-deklination ---------- */
	{
		id: "l6-a-o-deklination",
		picture: aoDeclScene,
		finalLook: "d2 c2 n1",
		hook: "Stelle auf *templum* (n.) und Plural – entdecke die Neutrum-Regel bei Nominativ und Akkusativ!",
		found: "Genitiv *-ae* = a-Dekl., *-ī* = o-Dekl. Bei jedem Neutrum sind Nominativ und Akkusativ gleich und enden im Plural auf *-a* (*templa*).",
		explore: {
			kind: "tune",
			controls: [
				{ id: "d", label: "Wort", stops: ["serva (a)", "amīcus (o, m.)", "templum (o, n.)"] },
				{ id: "c", label: "Kasus", stops: ["~Nom.", "~Gen.", "~Akk.", "~Abl."] },
				{ id: "n", label: "Numerus", stops: ["~Sg.", "~Pl."] },
			],
			start: [0, 0, 0],
			read: ([d, ci, n]) => {
				const noun = AO_LIST[d];
				const kase = AO_CASES[ci];
				return `*${declineNoun6(noun, n, kase)}* (${CASES[kase]} ${n === 0 ? "Sg." : "Pl."} von *${noun.nom}*)`;
			},
			goal: ([d, ci, n]) => d === 2 && (ci === 0 || ci === 2) && n === 1,
		},
		pieces: [
			{
				kind: "text",
				title: "a-Deklination (Genitiv -ae) und o-Deklination (Genitiv -ī)",
				look: "d0 c2 n1",
				text: "Der Genitiv Singular verrät sofort die Klasse: *-ae* gehört zur a-Deklination (*serva, servae f.* → Akk. Pl. *servās*, Gen. Pl. *servārum*); *-ī* gehört zur o-Deklination (*amīcus, amīcī m.* → Gen. Pl. *amīcōrum*, Dat./Abl. Pl. *amīcīs*).",
				chips: [
					[c("acc", declineNoun6(serva, 1, 3), "Akk. Pl. f."), c("gen", declineNoun6(amīcus, 1, 1), "Gen. Pl. m.")],
				],
			},
			{
				kind: "text",
				title: "Die eiserne Neutrum-Regel",
				look: "d2 c0 n1",
				text: "Bei jedem lateinischen Neutrum (wie *templum, templī n.* oder *dōnum, dōnī n.*) sind Nominativ und Akkusativ immer gleich — und im Plural enden sie auf -a (*templa*, *dōna*)!",
				chips: [
					[c("nom", declineNoun6(templum, 0, 0), "Nom./Akk. Sg."), c("acc", declineNoun6(templum, 1, 0), "Nom./Akk. Pl. -a")],
				],
			},
			{
				kind: "text",
				title: "Achtung Verwechslungsgefahr bei -a!",
				look: "d2 c2 n1",
				text: "Im Satz *Puerī templa spectant* steht *templa* nicht im Singular der a-Deklination, sondern ist Akkusativ Plural von *templum* (Neutrum)! Prüfe immer das Grundwort (*templum, -ī n.*).",
				chips: [
					[c("nom", "serva", "a-Dekl. Nom. Sg. f."), c("acc", "templa", "o-Dekl. Nom./Akk. Pl. n.")],
				],
			},
		],
		rounds: [
			stones(
				"Endungssteine der 1. & 2. Deklination",
				"Setze die richtige Endung an jeden Stamm. Eine Endung bleibt übrig.",
				[
					["Gen. Pl. von *amīcus*", "amīc", "-ōrum", declineNoun6(amīcus, 1, 1), "gen", "o-Deklination Gen. Pl. → *-ōrum*."],
					["Akk. Pl. von *serva*", "serv", "-ās", declineNoun6(serva, 1, 3), "acc", "a-Deklination Akk. Pl. → *-ās*."],
					["Nom./Akk. Pl. von *templum*", "templ", "-a", declineNoun6(templum, 1, 0), "nom", "Neutrum Plural endet immer auf *-a*."],
					["Dat./Abl. Pl. von *servus*", "serv", "-īs", "servīs", "dat", "Dat./Abl. Pl. in a- und o-Deklination → *-īs*."],
				],
				"Alle vier Endungen richtig gesetzt!",
				[["-um", "*-um* gehört im Gen. Pl. zur 3. Deklination."]],
			),
			place(
				"boxes",
				"Singular oder Plural?",
				"Sortiere die sechs Formen der a- und o-Deklination nach dem Numerus.",
				[
					["sg", "Singular (Einzahl)", "nom"],
					["pl", "Plural (Mehrzahl)", "verb"],
				],
				[
					["dominam", "sg", "Akkusativ Singular (a-Dekl.)."],
					["templō", "sg", "Dativ/Ablativ Singular (o-Dekl.)."],
					["dōnum", "sg", "Nominativ/Akkusativ Singular (o-Dekl. n.)."],
					["servās", "pl", "Akkusativ Plural (a-Dekl.)."],
					["deōrum", "pl", "Genitiv Plural (o-Dekl.)."],
					["templa", "pl", "Nominativ/Akkusativ Plural von *templum* (n.)!"],
				],
				"Singular und Plural sicher getrennt!",
			),
			mixer(
				"Kasus-Check am Satz",
				"Bestimme dreimal genau die Form.",
				["d0 c0 n0", "d1 c1 n1", "d2 c2 n1", "d0 c2 n1"],
				[
					[
						"Welcher Kasus ist *amīcōrum*?",
						[
							["~Genitiv Plural (der Freunde)", "Genau: *-ōrum* ist Genitiv Plural der o-Deklination.", true],
							["~Dativ Plural (den Freunden)", "Dativ Plural wäre *amīcīs*."],
						],
					],
					[
						"Was ist *templa* in *Puerī templa spectant*?",
						[
							["~Akkusativ Plural Neutrum (die Tempel)", "Richtig: *templum* ist Neutrum, Plural auf *-a*.", true],
							["~Nominativ Singular Femininum", "Es gibt kein *templa, templae*; Grundwort ist *templum, -ī n.*"],
						],
					],
					[
						"Woran erkennst du die a-Deklination im Wörterbuch?",
						[
							["~Am Genitiv Singular auf -ae", "Treffer: *serva, servae f.*", true],
							["~Am Genitiv Singular auf -ī", "*-ī* kennzeichnet die o-Deklination."],
						],
					],
				],
				"1. und 2. Deklination sitzen sicher!",
			),
		],
		tips: [
			"*-ōrum* ist eine typische Plural-Endung der o-Deklination.",
			"a-Deklination Akkusativ Plural endet auf *-ās*.",
			"Neutrum-Regel: Plural endet immer auf *-a*.",
		],
		slips: [
			"Akkusativ Singular wäre *amīcum*, nicht *amīcōrum*.",
			"Dativ Plural endet auf *-īs* (*amīcīs*).",
		],
		extra: reqChoice(
			"p3",
			"Welche Regel gilt ausnahmslos für jedes lateinische Neutrum?",
			"~Nom. = Akk.; Plural endet auf -a",
			[
				["~Alle Neutra gehören ausschließlich zur weiblichen a-Deklination", "Neutra stehen in der o- und 3. Deklination, nie in der a-Deklination."],
				["~Im Plural enden Neutra immer auf -ōs wie männliche o-Stämme", "*-ōs* ist Akk. Pl. Maskulinum; Neutra enden im Nom./Akk. Pl. auf *-a*."],
			],
			"Genau: Bei jedem Neutrum sind Nominativ und Akkusativ gleich und enden im Plural auf *-a*.",
			"Vergleiche *templum / templa*.",
		),
		bonus: [
			bonusType(
				"b1",
				"Wie heißt „der Sklavinnen“ (Genitiv Plural von *serva*, a-Deklination)? Tippe die lateinische Form:",
				[declineNoun6(serva, 1, 1), "servarum"],
				"Richtig: *servārum* (a-Deklination Genitiv Plural auf *-ārum*).",
				"Stamm *serv-* + Gen.-Pl.-Endung der a-Deklination.",
			),
			bonusChoice(
				"b2",
				"Woran erkennst du in *Puerī templa spectant*, dass *templa* Akkusativ Plural Neutrum (und kein Nom. Sg. f.) ist?",
				"~Grundwort templum (n.) + Subjekt Puerī (Pl.)",
				[
					["~Weil jedes Wort auf -a im Lateinischen automatisch ein Plural ist", "Nein! *serva* (a-Dekl.) ist Nominativ Singular."],
					["~Weil spectant nur im Singular steht und kein Objekt zulässt", "*spectant* ist 3. Plural und verlangt ein Akkusativobjekt."],
				],
				"Genau: Das Grundwort lautet *templum, templī n.* (Neutrum Plural *-a*), und *Puerī* ist bereits Subjekt (3. Pl.).",
			),
		],
		again: "Deklinations-Sätze noch einmal öffnen",
		jobs: [
			"Bestimme *dominam*, *servīs*, *deōrum* und übersetze Satz 1 und 2",
			"Erkläre, warum *templa* im letzten Satz Akkusativ Plural ist",
		],
		starts: [
			"~dominam: Akk. Sg. f. (a-Dekl.)",
			"~servīs: Dat. Pl. …",
		],
		topic: "1. und 2. Deklination (a- & o-Dekl.)",
		card: ["Puerī templa deōrum spectant.", "Die Jungen betrachten die Tempel der Götter."],
	},

	/* ---------- 7. l6-dritte-deklination ---------- */
	{
		id: "l6-dritte-deklination",
		picture: decl3Scene,
		finalLook: "w3 k1",
		hook: "Schalte auf *mare* (i-Stamm) und vergleiche Abl. Sg., Nom. Pl. und Gen. Pl. mit *nōmen*!",
		found: "Stamm = Genitiv ohne *-is*. Konsonantisch: *-e, -um, -a* (*rēge, nōmina*). i-Stämme: *urbs → urbium*; Neutra auf *-e/-al/-ar* (*mare*): *marī, maria, marium*!",
		explore: {
			kind: "tune",
			controls: [
				{ id: "w", label: "Wort", stops: ["rēx (kons. m.)", "nōmen (kons. n.)", "urbs (i-Stamm f.)", "mare (i-Stamm n.)"] },
				{ id: "k", label: "Form", stops: ["~Abl. Sg.", "~Nom. Pl.", "~Gen. Pl."] },
			],
			start: [0, 0],
			read: ([w, k]) => {
				const noun = D3_LIST[w];
				const [num, kase] = D3_CASES[k];
				return `*${declineNoun6(noun, num, kase)}* (${["Abl. Sg.", "Nom. Pl.", "Gen. Pl."][k]} von *${noun.nom}*)`;
			},
			goal: ([w, k]) => w === 3 && k === 1,
		},
		pieces: [
			{
				kind: "text",
				title: "Der Stamm steckt im Genitiv Singular",
				look: "w0 k0",
				text: "Bei der 3. Deklination verrät erst der Genitiv Singular ohne -is den echten Stamm: *rēx, rēgis* → Stamm *rēg-* (*rēge, rēgēs, rēgum*); *nōmen, nōminis* → Stamm *nōmin-* (*nōmine, nōmina, nōminum*).",
				chips: [
					[c("nom", "rēx → rēg-"), c("abl", declineNoun6(rēx, 0, 4), "Abl. Sg. -e"), c("nom", declineNoun6(nōmen, 1, 0), "Ntr. Pl. -a")],
				],
			},
			{
				kind: "text",
				title: "Genitiv Plural -ium bei i-Stämmen",
				look: "w2 k2",
				text: "Zwei Gruppen der 3. Deklination bilden den Genitiv Plural auf *-ium* (statt *-um*): 1. Gleichsilbige auf *-is/-ēs* (*nāvis → nāvium*, *cīvis → cīvium*) und 2. Wörter mit zwei Konsonanten vor -is (*urbs, urbis → urbium*).",
				chips: [
					[c("gen", declineNoun6(urbs, 1, 1), "2 Kons. vor -is"), c("gen", "nāvium", "gleichsilbig")],
				],
			},
			{
				kind: "text",
				title: "Reine i-Stämme: Neutra auf -e, -al, -ar (mare)",
				look: "w3 k1",
				text: "Neutra auf *-e, -al, -ar* wie *mare, maris n.* (Meer) zeigen das *-i-* gleich dreimal: Ablativ Singular marī (nicht *-e*!), Nominativ/Akkusativ Plural maria (nicht *-a*!) und Genitiv Plural *marium*.",
				chips: [
					[c("abl", declineNoun6(mare, 0, 4), "Abl. Sg. -ī"), c("nom", declineNoun6(mare, 1, 0), "Nom./Akk. Pl. -ia"), c("gen", declineNoun6(mare, 1, 1), "Gen. Pl. -ium")],
				],
			},
		],
		rounds: [
			tune(
				"Formenmaschine der 3. Deklination",
				"Stelle dreimal genau die verlangte Form ein.",
				[
					{ id: "w", label: "Wort", stops: ["rēx (kons. m.)", "nōmen (kons. n.)", "urbs (i-Stamm f.)", "mare (i-Stamm n.)"] },
					{ id: "k", label: "Form", stops: ["~Abl. Sg.", "~Nom. Pl.", "~Gen. Pl."] },
				],
				[0, 0],
				([w, k]) => {
					const [num, kase] = D3_CASES[k];
					return `*${declineNoun6(D3_LIST[w], num, kase)}*`;
				},
				[
					["Genitiv Plural von *urbs* (*urbium*).", ([w, k]) => w === 2 && k === 2, "Zwei Konsonanten vor *-is* → *urbium*."],
					["Ablativ Singular von *mare* (*marī*).", ([w, k]) => w === 3 && k === 0, "Neutrum auf *-e* → Abl. Sg. *marī*."],
					["Nominativ Plural von *nōmen* (*nōmina*).", ([w, k]) => w === 1 && k === 1, "Konsonantisches Neutrum → *nōmina*."],
				],
				"Konsonantische Stämme und i-Stämme sitzen!",
			),
			stones(
				"Endungssteine der 3. Deklination",
				"Setze die richtige Endung an den Stamm. Eine Endung bleibt übrig.",
				[
					["Abl. Sg. von *rēx* (kons.)", "rēg", "-e", declineNoun6(rēx, 0, 4), "abl", "Konsonantisch: Abl. Sg. *-e*."],
					["Gen. Pl. von *urbs* (i-Stamm)", "urb", "-ium", declineNoun6(urbs, 1, 1), "gen", "Zwei Konsonanten vor *-is* → *-ium*."],
					["Nom./Akk. Pl. von *mare* (-e)", "mar", "-ia", declineNoun6(mare, 1, 0), "nom", "Neutrum auf *-e* → *-ia*."],
					["Abl. Sg. von *mare* (-e)", "mar", "-ī", declineNoun6(mare, 0, 4), "verb", "Neutrum auf *-e* → Abl. Sg. *-ī*."],
				],
				"Alle vier Endungen richtig gesetzt!",
				[["-ōrum", "*-ōrum* gehört zur o-Deklination, nicht zur 3. Deklination."]],
			),
			place(
				"boxes",
				"Genitiv Plural: -um oder -ium?",
				"Sortiere die sechs Substantive nach ihrem Genitiv Plural.",
				[
					["um", "Genitiv Plural auf -um", "nom"],
					["ium", "Genitiv Plural auf -ium", "verb"],
				],
				[
					["rēx, rēgis", "um", "Ungleichsilbig, 1 Konsonant vor *-is* → *rēgum*."],
					["nōmen, nōminis", "um", "Ungleichsilbig, 1 Konsonant vor *-is* → *nōminum*."],
					["mīles, mīlitis", "um", "Ungleichsilbig, 1 Konsonant vor *-is* → *mīlitum*."],
					["urbs, urbis", "ium", "Zwei Konsonanten vor *-is* (*rb*) → *urbium*."],
					["nāvis, nāvis", "ium", "Gleichsilbig auf *-is* → *nāvium*."],
					["mare, maris", "ium", "Neutrum auf *-e* (i-Stamm) → *marium*."],
				],
				"Alle sechs Substantive richtig zugeordnet!",
			),
		],
		tips: [
			"Zähle die Konsonanten vor *-is* in *urb-is*: *r* und *b* → i-Stamm!",
			"Stamm *rēg-* + konsonantische Ablativ-Endung.",
			"*mare* ist ein Neutrum auf *-e*: Plural mit *-i-*!",
		],
		slips: [
			"*urbis* hat zwei Konsonanten vor *-is*, daher nicht *-um*.",
			"*-ōrum* gibt es nur in der o-Deklination.",
		],
		extra: reqChoice(
			"p3",
			"Wann bildet ein Substantiv der 3. Deklination den Genitiv Plural auf *-ium*?",
			"~Gleichsilbige auf -is/-ēs und 2 Kons. vor -is",
			[
				["~Alle Wörter der 3. Deklination ohne Ausnahme, auch rēx und mīles", "*rēx → rēgum* und *mīles → mīlitum* sind konsonantisch (*-um*)."],
				["~Ausschließlich Wörter der weiblichen a-Deklination", "Die a-Deklination hat *-ārum*, nicht *-ium*."],
			],
			"Genau: Gleichsilbige auf *-is/-ēs* (*nāvis → nāvium*) und Wörter mit zwei Konsonanten vor *-is* (*urbs → urbium*) sowie Neutra auf *-e/-al/-ar*.",
			"Denke an *nāvis* und *urbs*.",
		),
		bonus: [
			bonusType(
				"b1",
				"Nach *ex* („aus dem Meer“) braucht *mare* wegen der i-Stamm-Regel einen besonderen Ablativ — tippe die Form:",
				[declineNoun6(mare, 0, 4), "mari"],
				"Richtig: *ex marī* (Neutrum auf *-e* hat Ablativ Singular *-ī*!).",
				"Welchen Vokal zeigt der reine i-Stamm *mare* im Ablativ Singular?",
			),
			bonusChoice(
				"b2",
				"Welches Formenpaar unterscheidet *nōmen* (kons.) und *mare* (i-Stamm) im Nominativ Plural genau?",
				`${declineNoun6(nōmen, 1, 0)} – ${declineNoun6(mare, 1, 0)}`,
				[
					["nōminia – mara", "Genau vertauscht: *nōmen* ist konsonantisch (*-a*), *mare* ein i-Stamm (*-ia*)."],
					["nōminēs – marēs", "Beide Wörter sind Neutra – der Plural endet nie auf *-ēs*."],
				],
				"Genau: *nōmina* (konsonantisch *-a*) vs. *maria* (i-Stamm *-ia*).",
			),
		],
		again: "Text zur 3. Deklination öffnen",
		jobs: [
			"Nenne Grundform und Kasus zu *rēx*, *nōmina* und *urbium*",
			"Vergleiche *nōmen* und *mare* in Abl. Sg., Nom. Pl. und Gen. Pl.",
		],
		starts: [
			"~rēx: rēx, rēgis m. (Nom. Sg.)",
			"~nōmina: nōmen, …",
		],
		topic: "3. Deklination: konsonantisch & i-Stämme",
		card: ["Multae nāvēs ex marī ad urbem veniunt.", "Viele Schiffe kommen vom Meer zur Stadt."],
	},

	/* ---------- 8. l6-adjektive-kng ---------- */
	{
		id: "l6-adjektive-kng",
		picture: kngScene,
		finalLook: "1",
		hook: "Klick alle vier KNG-Paare an – warum reimen sich *poēta clārus* und *in urbe magnā* nicht?",
		found: "KNG heißt gleicher Kasus, gleicher Numerus, gleiches Genus – die Endungen können verschieden sein (*poēta bonus*, *in urbe magnā*).",
		explore: {
			kind: "choose",
			options: [
				{
					text: "poēta clārus",
					say: "*poēta* steht zwar in der a-Deklination, ist aber männlich (m.) → *clārus* (o-Dekl. m.)!",
				},
				{
					text: "in urbe magnā",
					say: "*urbs* ist Femininum (3. Dekl., Abl. *-e*), *magnus* geht nach a-Dekl. (Abl. *-ā*)!",
				},
				{
					text: "mīlitēs fortēs",
					say: "*fortis, forte* ist ein Adjektiv der 3. Deklination (i-Stamm) → Nom./Akk. Pl. m./f. *fortēs*!",
				},
				{
					text: "nōmina clāra",
					say: "*nōmen* (3. Dekl. n.) + *clārus* (o-Dekl. n.) → beide im Nom./Akk. Pl. Neutrum auf *-a*!",
				},
			],
		},
		pieces: [
			{
				kind: "text",
				title: "KNG statt Reimzwang!",
				look: "1",
				text: "Ein Adjektiv passt sich seinem Bezugswort immer in Kasus, Numerus und Genus an – nicht blind an den letzten Buchstaben! *poēta* (m.) braucht *bonus/clārus*, *in urbe* (f.) braucht *magnā*.",
				chips: [
					[c("nom", "poēta clārus", "m. (a- + o-Dekl.)"), c("abl", "in urbe magnā", "f. (3. + a-Dekl.)")],
				],
			},
			{
				kind: "text",
				title: "Adjektive der a-/o-Deklination",
				look: "4",
				text: "Adjektive wie *bonus, bona, bonum* oder *magnus, -a, -um* nehmen fürs Femininum die a-Deklination, für Maskulinum und Neutrum die o-Deklination: *rēgīna bona*, *dōna magna*, *nōmina clāra*.",
				chips: [
					[c("nom", declineBonus(0, 0, 1), "f."), c("nom", declineBonus(0, 0, 0), "m."), c("nom", declineBonus(1, 0, 2), "n. Pl.")],
				],
			},
			{
				kind: "text",
				title: "Adjektive der 3. Deklination: i-Stämme",
				look: "3",
				text: "Adjektive der 3. Deklination wie *fortis, forte* oder *fēlīx, fēlīcis* beugen nach den i-Stämmen: Abl. Sg. -ī (*fortī*), Gen. Pl. -ium (*fortium*), Ntr. Pl. -ia (*fortia*), m./f. Pl. -ēs (*mīlitēs fortēs*).",
				chips: [
					[c("abl", declineFortis(0, 4), "Abl. Sg. -ī"), c("gen", declineFortis(1, 1), "Gen. Pl. -ium"), c("nom", declineFortis(1, 0, true), "Ntr. Pl. -ia")],
				],
			},
		],
		rounds: [
			stones(
				"Adjektive in KNG angleichen",
				"Setze die KNG-richtige Endung an jedes Adjektiv. Ein Stein bleibt übrig.",
				[
					["*poēta* (Nom. Sg. m.)", "clār", "-us", "poēta clārus", "nom", "*poēta* ist Maskulinum → *-us*."],
					["*in urbe* (Abl. Sg. f.)", "magn", "-ā", "in urbe magnā", "abl", "*urbs* ist Femininum → Abl. Sg. *-ā*."],
					["*mīlitēs* (Akk. Pl. m.)", "fort", "-ēs", "mīlitēs fortēs", "acc", "3. Dekl. Akk. Pl. m. → *-ēs*."],
					["*carmina* (Akk. Pl. n.)", "pulchr", "-a", "carmina pulchra", "gen", "*carmen* ist Neutrum Pl. → *-a*."],
				],
				"Alle vier KNG-Paare stimmen!",
				[["-um", "*-um* ist Neutrum/Akk. Sg., hier passt es nirgends."]],
			),
			place(
				"boxes",
				"KNG richtig oder falsch?",
				"Prüfe jede Wortgruppe genau auf Kasus, Numerus und Genus.",
				[
					["ok", "KNG stimmt", "gen"],
					["no", "KNG-Fehler", "verb"],
				],
				[
					["poēta bonus", "ok", "*poēta* ist Maskulinum Singular → *bonus*."],
					["in urbe magnā", "ok", "Beide stehen im Abl. Sg. Femininum."],
					["cīvēs fēlīcēs", "ok", "Beide stehen im Nom./Akk. Pl. m./f."],
					["poēta bona", "no", "*poēta* ist männlich, nicht weiblich!"],
					["in urbe magne", "no", "a-Dekl. Abl. Sg. lautet *magnā*, nicht *magne*!"],
					["carmina pulchrōs", "no", "*carmina* ist Neutrum Plural (*pulchra*), nicht Maskulinum!"],
				],
				"Du fällst auf keine Reimfalle mehr herein!",
			),
			mixer(
				"Adjektive der 3. Deklination",
				"Wähle dreimal die genaue Form von *fortis, forte*.",
				["0", "1", "3", "4"],
				[
					[
						"Ablativ Singular zu *cum mīlite* („mit einem tapferen Soldaten“):",
						[
							[declineFortis(0, 4), "Richtig: Adjektive der 3. Deklination haben Abl. Sg. *-ī*.", true],
							["forte", "*forte* ist Nom./Akk. Sg. Neutrum, nicht Ablativ."],
						],
					],
					[
						"Genitiv Plural zu *mīlitum* („tapferer Soldaten“):",
						[
							[declineFortis(1, 1), "Genau: Adjektive der 3. Deklination sind i-Stämme (*-ium*).", true],
							["fortum", "Adjektive der 3. Deklination enden im Gen. Pl. auf *-ium*."],
						],
					],
					[
						"Nominativ Plural Neutrum zu *verba* („tapfere Worte“):",
						[
							[declineFortis(1, 0, true), "Treffer: Neutrum Plural bei i-Stämmen lautet *-ia*.", true],
							["forta", "Bei i-Stämmen steht *-ia*, nicht *-a*."],
						],
					],
				],
				"Adjektive der 3. Deklination sitzen!",
			),
		],
		tips: [
			"Achte auf das Geschlecht von *poēta*: Es ist männlich (*m.*), obwohl es auf *-a* endet.",
			"*mīlitēs* ist Plural – wie endet *fortis* im Akkusativ Plural m.?",
			"*urbs, urbis* ist weiblich (*f.*) – Ablativ Singular von *magnus* im Femininum.",
		],
		slips: [
			"Reimfalle! *poēta* ist trotz *-a* ein Maskulinum.",
			"*-um* wäre Neutrum oder Akkusativ; *poēta* ist Nom. Sg. m.",
		],
		extra: reqChoice(
			"p3",
			"Warum heißt es korrekt *poēta bonus* statt *poēta bona*?",
			"~poēta ist trotz a-Deklination männlich (m.)",
			[
				["~Weil bonus bei jedem lateinischen Substantiv unverändert bleibt", "*bonus, -a, -um* richtet sich stets nach dem Genus des Bezugsworts."],
				["~Weil poēta immer im Neutrum Plural steht", "*poēta* ist Nominativ Singular Maskulinum."],
			],
			"Genau: *poēta* gehört zwar zur a-Deklination, hat aber maskulines Genus → *poēta bonus*.",
			"Prüfe das natürliche Geschlecht von „der Dichter“.",
		),
		bonus: [
			bonusType(
				"b1",
				"Ergänze *clārus, -a, -um* im Nominativ Plural zu *nōmina* (*nōmen, nōminis n.*): *nōmina ___*",
				["clāra", "clara"],
				"Richtig: *nōmina clāra* (beide Nominativ Plural Neutrum).",
				"Welches Geschlecht und welchen Numerus hat *nōmina*?",
			),
			bonusChoice(
				"b2",
				"Wie lautet *nōmen clārum* im Ablativ Singular („mit einem berühmten Namen“)?",
				"nōmine clārō",
				[
					["nōmine clāre", "*clārus* gehört zur o-Deklination → Ablativ Singular *-ō*, nicht *-e*!"],
					["nōminī clārā", "*nōmen* ist konsonantisch (*nōmine*) und Neutrum (*clārō*), nicht Femininum."],
				],
				"Genau: *nōmine* (3. Dekl. Abl. Sg.) + *clārō* (o-Dekl. Abl. Sg. n.) — ungleiche Endungen, gleiches KNG!",
			),
		],
		again: "KNG-Beispiele noch einmal öffnen",
		jobs: [
			"Suche drei Substantiv-Adjektiv-Paare im Material, bestimme KNG und übersetze",
			"Dekliniere *nōmen clārum* in Nom. Pl. und Abl. Sg. und erkläre die ungleichen Endungen",
		],
		starts: [
			"~poēta clārus: Nom. Sg. m.",
			"~carmina pulchra: Akk. Pl. …",
		],
		topic: "Adjektive (1.–3. Dekl.) & KNG",
		card: ["Poēta clārus carmina pulchra scrībit.", "Der berühmte Dichter schreibt schöne Lieder."],
	},

	/* ---------- 9. l6-pronomina ---------- */
	{
		id: "l6-pronomina",
		picture: pronominaScene,
		finalLook: "2",
		hook: "Klick alle drei Pronomen-Fälle an und trenne *suus/sē* sauber von *eius/eōs*!",
		found: "*sē* und *suus* verweisen aufs eigene Satzsubjekt zurück; *is, ea, id* (*eius, eōs*) verweist auf eine andere Person.",
		explore: {
			kind: "choose",
			options: [
				{
					text: "cum amīcō suō",
					say: "*suō* (reflexiv) zeigt zurück aufs Subjekt *Mārcus*: „mit seinem eigenen Freund“.",
				},
				{
					text: "librum eius legit",
					say: "*eius* (Genitiv von *is/ea/id*) meint eine andere Person: „Iulia liest sein/dessen Buch“!",
				},
				{
					text: "ego · tū · nōs · vōs",
					say: "Personalpronomina: *ego* (ich), *tū* (du), *nōs* (wir), *vōs* (ihr); *mēcum* = mit mir.",
				},
			],
		},
		pieces: [
			{
				kind: "text",
				title: "Personalpronomina: ego, tū, nōs, vōs",
				look: "3",
				text: "Im Lateinischen steckt die Person meist schon in der Verbendung. Personalpronomina (*ego, tū, nōs, vōs*) stehen zur Betonung oder als Objekt: *Ego tē salūtō, tū mē audīs* („Ich grüße dich, du hörst mich“).",
				chips: [
					[c("nom", "ego / nōs", "ich / wir"), c("acc", "tū / vōs", "du / ihr")],
				],
			},
			{
				kind: "text",
				title: "Reflexiv: sē und suus zeigen zurück aufs Subjekt",
				look: "1",
				text: "Verweist „sich“ (*sē, sibi*) oder „sein/ihr“ (*suus, -a, -um*) auf das eigene Satzsubjekt, wählst du das Reflexivpronomen: *Mārcus cum amīcō suō ambulat* = Marcus geht mit seinem eigenen Freund.",
				chips: [
					[c("nom", "Mārcus", "Subjekt"), c("abl", "cum amīcō suō", "sein eigener Freund")],
				],
			},
			{
				kind: "text",
				title: "Nicht-reflexiv: is, ea, id (eius, eōs)",
				look: "2",
				text: "Geht es um eine andere Person als das Subjekt, steht *is, ea, id*: im Genitiv eius („sein/ihr“ im Sg.) oder eōrum/eārum („ihr“ im Pl.), als Akkusativobjekt z. B. eōs („sie“, Akk. Pl. m.): *Iūlia librum eius legit*.",
				chips: [
					[c("gen", declineIs(0, 1, 0), "sein/ihr (andere Pers.)"), c("acc", declineIs(1, 3, 0), "sie (Akk. Pl. m.)")],
				],
			},
		],
		rounds: [
			place(
				"boxes",
				"Eigenes Subjekt oder andere Person?",
				"Sortiere die sechs Ausdrücke nach Reflexiv (*sē/suus*) vs. Nicht-Reflexiv (*is/eius/eōs*).",
				[
					["refl", "Rückbezug aufs Subjekt (sē / suus)", "nom"],
					["other", "Andere Person (is / eius / eōs)", "verb"],
				],
				[
					["cum amīcō suō", "refl", "*suō* zeigt auf das Subjekt zurück."],
					["fīliam suam laudat", "refl", "Die Mutter lobt ihre eigene Tochter."],
					["sē dēfendit", "refl", "*sē* = sich selbst."],
					["librum eius legit", "other", "*eius* = das Buch einer anderen Person."],
					["fīliam eius laudat", "other", "Sie lobt die Tochter einer anderen Person."],
					["eōs vidēmus", "other", "*eōs* = Akk. Pl. m. von *is* („sie“)."],
				],
				"Rückbezug und Fremdbezug sicher getrennt!",
			),
			place(
				"rows",
				"Personalpronomina zuordnen",
				"Verbinde jede Form mit der passenden deutschen Bedeutung.",
				[
					["wir", "wir (Nom. Pl.)", "nom"],
					["dich", "dich (Akk. Sg.)", "acc"],
					["mich", "mich (Akk. Sg.)", "verb"],
					["sie", "sie (Akk. Pl. m.)", "dat"],
				],
				[
					["nōs", "wir", "*nōs* = wir (Nom./Akk. Pl.)."],
					["tē", "dich", "*tē* = dich (Akk. Sg. von *tū*)."],
					["mē", "mich", "*mē* = mich (Akk. Sg. von *ego*)."],
					["eōs", "sie", "*eōs* = sie (Akk. Pl. m. von *is*)."],
				],
				"Alle vier Pronomenformen richtig getroffen!",
			),
			talk(
				"Wessen Buch ist das?",
				"Quintus und Iulia klären *suus* gegen *eius*. Wähle dreimal genau richtig.",
				"quintus",
				"iulia",
				[
					[
						"~Was bedeutet „Māter fīliam suam laudat“?",
						[
							["~Die Mutter lobt ihre eigene Tochter.", "Genau: *suam* verweist aufs Subjekt *Māter*.", true],
							["~Die Mutter lobt die Tochter ihrer Nachbarin.", "Für eine andere Person stünde *eius*, nicht *suam*."],
						],
					],
					[
						"~Und was ändert sich bei „Māter fīliam eius laudat“?",
						[
							["~Jetzt lobt sie die Tochter einer anderen Person.", "Richtig: *eius* zeigt weg vom Subjekt.", true],
							["~Jetzt lobt die Tochter ihre eigene Mutter.", "*Māter* bleibt Nominativ (Subjekt)."],
						],
					],
					[
						"~Wann nutzt du *eōs* statt *suōs*?",
						[
							["~Für Personen außerhalb des Rückbezugs (Akk. Pl. m. von is).", "Genau: *Eōs vidēmus* = Wir sehen sie.", true],
							["~Immer wenn jemand über seine eigenen Freunde spricht.", "Für eigene Freunde steht *suōs*."],
						],
					],
				],
				"~Jetzt gibt es keine Verwechslung mehr bei Besitz und Rückbezug.",
				"Alle drei Fragen gelöst!",
			),
		],
		tips: [
			"*suus* zeigt immer zurück auf das eigene Subjekt des Satzes.",
			"Welche Form gehört zu *is, ea, id* im Genitiv Singular?",
			"1. Person Plural Nominativ (3 Buchstaben).",
		],
		slips: [
			"Für eine andere Person stünde *eius*, nicht *suō*.",
			"Im Satz *Mārcus cum amīcō suō ambulat* ist *Mārcus* das Subjekt.",
		],
		extra: reqChoice(
			"p3",
			"Wann verwendest du im Lateinischen *eōs* statt *suōs*?",
			"~für andere Personen (Akk. Pl. m. von is)",
			[
				["~Immer dann, wenn das Subjekt seine eigenen Freunde meint", "Für eigene Freunde des Subjekts steht reflexives *suōs*."],
				["~Nur im Nominativ Singular als Ersatz für ego", "*eōs* ist Akkusativ Plural Maskulinum, nicht Nominativ Singular."],
			],
			"Richtig: *eōs* (Akk. Pl. m. von *is*) verweist auf Personen außerhalb des Rückbezugs (*Eōs vidēmus* = Wir sehen sie).",
			"Denke an die Familie *is, ea, id*.",
		),
		bonus: [
			bonusChoice(
				"b1",
				"Wie unterscheidet sich *Māter fīliam suam laudat* von *Māter fīliam eius laudat*?",
				"~suam = eigene Tochter; eius = Tochter einer anderen Person",
				[
					["~suam steht nur im Plural, während eius immer den Singular anzeigt", "Beide Sätze stehen im Singular; der Unterschied ist Reflexiv vs. Nicht-Reflexiv."],
					["~suam bedeutet „seine“, eius bedeutet ausschließlich „meine“", "Für „meine“ steht *meam*; *eius* heißt „sein/ihr (einer anderen Person)“."],
				],
				"Genau: *suam* verweist zurück auf *Māter*, *eius* auf eine andere Person.",
			),
			bonusType(
				"b2",
				"Ergänze den Akkusativ Plural Maskulinum von *is, ea, id* („Wir sehen sie“): *___ vidēmus.*",
				[declineIs(1, 3, 0), "eos"],
				"Richtig: *Eōs vidēmus* (*eōs* = Akk. Pl. m. von *is*).",
				"Stamm *e-* + Akk.-Pl.-Endung der o-Deklination (*-ōs*).",
			),
		],
		again: "Pronomen-Sätze noch einmal öffnen",
		jobs: [
			"Übersetze das Material und erkläre bei *suō* und *eius*, wessen Freund/Buch gemeint ist",
			"Erkläre den Unterschied zwischen *Māter fīliam suam laudat* und *Māter fīliam eius laudat*",
		],
		starts: [
			"~Ich grüße dich, …",
			"~suō bezieht sich auf …",
		],
		topic: "Personal-, Reflexivpronomen & is, ea, id",
		card: ["Mārcus cum amīcō suō ambulat.", "Marcus spaziert mit seinem eigenen Freund."],
	},

	/* ---------- 10. l6-numeralia ---------- */
	{
		id: "l6-numeralia",
		picture: numeraliaL2Scene,
		finalLook: "8",
		hook: "Zieh den Zahlen-Schieber von I (1) bis XII (12) – welche Zahlen werden dekliniert, und wo wird subtrahiert?",
		found: "Dekliniert werden nur *ūnus* (1), *duo* (2) und *trēs/tria* (3); ab *quattuor* (4) unveränderlich. Bei IV (5 − 1) und IX (10 − 1) wird subtrahiert.",
		explore: {
			kind: "slide",
			from: "I (1)",
			to: "XII (12)",
			label: "Römische Zahl (1–12)",
			stops: NUMERALS_12.map(
				(n) => `${n.roman} = ${n.n}: *${n.card}* · *${n.ord}*${n.declined ? " (dekliniert!)" : ""}`,
			),
			goal: 8,
		},
		pieces: [
			{
				kind: "text",
				title: "Kardinalzahlen 1–12: Nur 1, 2 und 3 deklinieren!",
				look: "2",
				text: "Von 1 bis 12 werden nur die ersten drei Grundzahlen in Kasus und Genus gebeugt: ūnus, ūna, ūnum (1), duo, duae, duo (2) und trēs, tria (3). Ab quattuor (4) bis duodecim (12) bleiben sie unveränderlich (*septem collēs*, *duodecim deī*).",
				chips: [
					[c("verb", "ūnus · duo · trēs", "dekliniert"), c("nom", "quattuor … duodecim", "unveränderlich")],
				],
			},
			{
				kind: "text",
				title: "Ordinalzahlen 1.–12. richten sich nach KNG",
				look: "0",
				text: "Ordnungszahlen wie *prīmus* (1.), *secundus* (2.), *tertius* (3.) bis *duodecimus* (12.) sind Adjektive der a-/o-Deklination und richten sich nach KNG: *tertia hōra* (f.), *tertius diēs* (m.).",
				chips: [
					[c("nom", "tertia hōra", "f. Sg."), c("abl", "tertius diēs", "m. Sg.")],
				],
			},
			{
				kind: "text",
				title: "Römische Zahlzeichen & Subtraktion (IV, IX)",
				look: "8",
				text: "Steht ein kleineres Zeichen rechts, wird addiert (*VI = 6, XI = 11, XII = 12, CL = 150*). Steht I links vor V oder X, wird subtrahiert: IV = 5 − 1 = 4, IX = 10 − 1 = 9. Größere Zeichen: L = 50, C = 100, D = 500, M = 1000.",
				chips: [
					[c("verb", "IV = 4 · IX = 9", "Subtraktion"), c("gen", "L=50 · C=100 · M=1000")],
				],
			},
		],
		rounds: [
			place(
				"boxes",
				"Dekliniert oder unveränderlich?",
				"Sortiere die sechs Grundzahlen (1–12) richtig ein.",
				[
					["dek", "Wird dekliniert (1–3)", "verb"],
					["unv", "Bleibt unveränderlich (4–12)", "nom"],
				],
				[
					["ūnus, ūna, ūnum (1)", "dek", "1 wird dekliniert."],
					["duo, duae, duo (2)", "dek", "2 wird dekliniert (*duae deae*)."],
					["trēs, tria (3)", "dek", "3 wird dekliniert (*trēs fīliī*)."],
					["quattuor (4)", "unv", "Ab 4 unveränderlich (*quattuor rēgēs*)."],
					["septem (7)", "unv", "Unveränderlich (*septem collēs*)."],
					["duodecim (12)", "unv", "Unveränderlich (*duodecim deī*)."],
				],
				"Die Deklinationsgrenze bei 1–3 sitzt!",
			),
			place(
				"rows",
				"Römische Zeichen entschlüsseln",
				"Verbinde jede römische Zahl mit dem passenden Wert.",
				[
					["n4", "4 (quattuor)", "verb"],
					["n9", "9 (novem)", "dat"],
					["n12", "12 (duodecim)", "nom"],
					["n150", "150 (C + L)", "gen"],
				],
				[
					[toRoman(4), "n4", "IV = 5 − 1 = 4."],
					[toRoman(9), "n9", "IX = 10 − 1 = 9."],
					[toRoman(12), "n12", "XII = 10 + 2 = 12."],
					[toRoman(150), "n150", "CL = 100 + 50 = 150."],
				],
				"Alle vier römischen Zahlen richtig gelesen!",
			),
			mixer(
				"Kardinalzahl oder Ordinalzahl?",
				"Wähle dreimal genau die passende Form.",
				["2", "3", "6", "11"],
				[
					[
						"„sieben Hügel Roms“ (Grundzahl 7):",
						[
							["septem collēs", "Genau: *septem* = sieben (Kardinalzahl).", true],
							["septimī collēs", "*septimus* heißt „der siebte“ (Ordinalzahl)."],
						],
					],
					[
						"„die dritte Stunde“ (*hōra, -ae f.*):",
						[
							["tertia hōra", "Richtig: Ordinalzahl im Femininum nach KNG.", true],
							["tertius hōra", "*hōra* ist weiblich, nicht männlich!"],
						],
					],
					[
						"„zwölf olympische Götter“:",
						[
							["duodecim deī", "Treffer: *duodecim* = 12 (unveränderlich).", true],
							["duodecimī deī", "*duodecimus* heißt „der zwölfte“."],
						],
					],
				],
				"Grundzahlen und Ordnungszahlen sicher getrennt!",
			),
		],
		tips: [
			"X = 10; links davon zieht I eins ab.",
			"Grundzahl = „sieben“, Ordnungszahl = „der siebte“.",
			"X (10) + I (1) + I (1) = …",
		],
		slips: [
			"Steht I rechts neben X (*XI*), wird addiert (11), nicht subtrahiert.",
			"Für 9 nutzt die klassische Schreibweise die Subtraktion (*IX*), nicht vier Striche.",
		],
		extra: reqChoice(
			"p3",
			"Welche Kardinalzahlen zwischen 1 und 12 werden im Lateinischen dekliniert?",
			"~nur ūnus (1), duo (2) und trēs/tria (3)",
			[
				["~Alle zwölf Grundzahlen von ūnus bis duodecim werden voll dekliniert", "Ab *quattuor* (4) bis *duodecim* (12) bleiben die Grundzahlen unveränderlich."],
				["~Keine einzige Grundzahl wird im Lateinischen jemals verändert", "1, 2 und 3 richten sich nach Kasus und Genus (*duae deae, trēs fīliī*)."],
			],
			"Genau: Nur *ūnus* (1), *duo* (2) und *trēs/tria* (3) werden dekliniert.",
			"Denke an *duae deae* vs. *septem collēs*.",
		),
		bonus: [
			bonusType(
				"b1",
				"Schreibe die Zahl 4 in klassischer römischer Subtraktionsschreibweise: ___",
				[toRoman(4)],
				"Richtig: *IV* (5 − 1 = 4).",
				"Setze das kleinere Zeichen links vor V (5).",
			),
			bonusChoice(
				"b2",
				"Warum heißt es *tertia hōra*, aber *tertius diēs*?",
				"~Ordinalzahlen richten sich in KNG nach dem Genus",
				[
					["~Weil tertia immer für Zahlen unter fünf und tertius ab fünf steht", "Beide bedeuten „dritte/r“; die Endung richtet sich nach dem Genus."],
					["~Weil alle Zahlen im Lateinischen immer unveränderlich sind", "Gerade Ordinalzahlen (*prīmus, -a, -um*) werden voll dekliniert."],
				],
				"Genau: *hōra* ist Femininum (*tertia*), *diēs* ist Maskulinum (*tertius*).",
			),
		],
		again: "Zahlen-Beispiele noch einmal öffnen",
		jobs: [
			"Übersetze *duae deae*, *septem collēs*, *duodecim deī* und erkläre *IV* und *IX*",
			"Erkläre *tertia hōra* vs. *tertius diēs* und lies *M* und *CL*",
		],
		starts: [
			"~duae deae = zwei …",
			"~Bei IV wird …",
		],
		topic: "Zahlen 1–12 & römische Zahlzeichen",
		card: ["Septem collēs Rōmae, duodecim deī Olympiī", "Sieben Hügel Roms, zwölf olympische Götter"],
	},
];
