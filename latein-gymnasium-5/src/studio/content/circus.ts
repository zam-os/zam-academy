// Third site, the Circus Maximus: persons, tenses and how a story uses them.
import { nameVerb, PERSONS, TENSES, VERBS as V } from "../forms";
import {
	callers,
	forge,
	lateTimes,
	letter,
	nightWatch,
	perfectMachine,
	presentMachine,
	threeTimes,
	track3,
	wishing,
} from "../scenes/circus";
import type { Control, StudioLesson } from "../types";
import { c, choice, mark, mixer, place, stones, talk, tap, tune, type } from "./make";

const verbControls = (words: string[], tenses: number[] = []): Control[] => [
	{ id: "v", label: "Verb", stops: words },
	{ id: "p", label: "Person", stops: PERSONS.map((name) => `~${name}`) },
	...(tenses.length
		? [{ id: "t", label: "Zeit", stops: tenses.map((t) => `~${TENSES[t]}`) }]
		: []),
];
const is =
	(...wanted: number[]) =>
	(setting: number[]): boolean =>
		wanted.every((value, i) => setting[i] === value);

const present: StudioLesson = {
	id: "l5-praesens-konjugationen",
	topic: "Präsens und Befehle",
	picture: callers,
	explore: {
		kind: "choose",
		options: [
			{ text: "vocō", say: "*Vocō*: Ich rufe. Das *-ō* bin immer ich." },
			{ text: "vocās", say: "*Vocās*: Du rufst. Das *-s* meint dich, wie im Deutschen „du rufst“." },
			{ text: "vocat", say: "*Vocat*: Er, sie oder es ruft. Endung *-t*." },
			{ text: "vocāmus", say: "*Vocāmus*: Wir rufen. Endung *-mus*." },
			{ text: "vocātis", say: "*Vocātis*: Ihr ruft. Endung *-tis*." },
			{ text: "vocant", say: "*Vocant*: Sie rufen. Endung *-nt*." },
		],
	},
	finalLook: "4",
	hook: "Wer ruft hier? Tipp ein Verb an und such den roten Kreis.",
	found: "Die Endung verrät die Person. Darum braucht Latein kein „ich“ und kein „du“ davor.",
	pieces: [
		{
			kind: "text",
			title: "Sechs Endungen für alle",
			look: "2",
			text: "Fast alle Verben haben dieselben Personalendungen. Sing sie wie einen Vers.",
			chips: [[c("verb", "-ō"), c("verb", "-s"), c("verb", "-t"), c("verb", "-mus"), c("verb", "-tis"), c("verb", "-nt")]],
		},
		{
			kind: "text",
			title: "Fünf Gruppen",
			look: "6",
			text: "Der Unterschied liegt vor der Endung. Am deutlichsten hörst du ihn bei „sie“ in der Mehrzahl.",
			chips: [
				[c("verb", "voc-ant"), c("verb", "vid-ent"), c("verb", "aud-iunt")],
				[c("verb", "mitt-unt"), c("verb", "cap-iunt")],
			],
		},
		{
			kind: "text",
			title: "Befehle",
			look: "5",
			text: "An einen: nur der Stamm. An mehrere: Stamm und *-te*. Ganz kurz sind *dīc*, *dūc* und *fac*.",
			chips: [[c("verb", "Vocā!", "Ruf!"), c("verb", "Vocāte!", "Ruft!")], [c("verb", "Mitte!", "Schick!"), c("verb", "Mittite!", "Schickt!")]],
		},
	],
	rounds: [
		stones(
			"Sie alle tun etwas",
			"Setz die Endung für „sie“ in der Mehrzahl ein.",
			[
				["sie tragen", "port", "ant", "wie *vocāre*", "verb", "*Portāre* hat ein a: *-ant*."],
				["sie haben", "hab", "ent", "wie *vidēre*", "verb", "*Habēre* hat ein e: *-ent*."],
				["sie lesen", "leg", "unt", "wie *mittere*", "verb", "*Legere* geht wie *mittere*: *-unt*."],
				["sie kommen", "ven", "iunt", "wie *audīre*", "verb", "*Venīre* hat ein i: *-iunt*."],
				["sie machen", "fac", "iunt", "wie *capere*", "verb", "*Facere, faciō* hat ein verstecktes i: *-iunt*."],
			],
			"Du hörst die fünf Gruppen heraus.",
		),
		mixer(
			"Befehl!",
			"An einen oder an mehrere? Achte auf die Anrede.",
			null,
			[
				["", [
					["Audī,", "Ein Junge: nur der Stamm.", true],
					["Audīte,", "*Audīte* ruft man mehreren zu."],
				], "*puer!*"],
				["", [
					["Tacēte,", "Mehrere Schüler: Stamm und *-te*.", true],
					["Tacē,", "*Tacē* gilt nur für einen."],
				], "*discipulī!*"],
				["", [
					["Dīc", "Kurz und richtig: *dīc*.", true],
					["Dīce", "Hier fällt das e weg: *dīc, dūc, fac*."],
				], "*vērum, Mārce!*"],
				["", [
					["Mittite", "Mehrere Freunde: *mittite*.", true],
					["Mitte", "*Mitte* gilt nur für einen."],
				], "*epistulam, amīcī!*"],
			],
			"Alle haben dich verstanden.",
		),
		tune(
			"Die Verbmaschine",
			"Stell Verb und Person ein.",
			verbControls(["vocāre", "vidēre", "audīre", "mittere", "capere"]),
			[0, 0],
			nameVerb([V.vocare, V.videre, V.audire, V.mittere, V.capere], [0]),
			[
				["„Wir sehen“", is(1, 3), "*Vidēre* heißt „sehen“. „Wir“ hat die Endung *-mus*."],
				["„Ihr hört“", is(2, 4), "*Audīre* heißt „hören“. „Ihr“ hat die Endung *-tis*."],
				["„Er schickt“", is(3, 2), "*Mittere* heißt „schicken“. Die Endung ist *-t*."],
				["„Sie fangen“, und es sind mehrere", is(4, 5), "*Capere* heißt „fangen“. Hör auf das i vor *-unt*."],
			],
			"Fünf Verben, alle Personen.",
			{ picture: presentMachine },
		),
	],
	tips: [
		"*Legere* geht genauso: *legunt*.",
		"*Venīre* geht genauso: *veniunt*.",
		"Der Singular heißt *dīc*. Im Plural kommt ein i vor *-te* dazu.",
	],
	slips: [
		"Ein i steht in *mittit* und *mittimus*. Bei „sie“ wechselt der Vokal.",
		"So enden Verben wie *vocāre*. *Mittere* gehört zu einer anderen Gruppe.",
	],
	transfer: [
		choice(
			"t1",
			"*Capitis.* Wer fängt etwas?",
			"~ihr",
			[
				["~du", "Das wäre *capis*."],
				["~sie (mehrere)", "Das wäre *capiunt*."],
			],
			"*-tis* heißt immer „ihr“.",
		),
		type("t2", "Bilde „wir schreiben“ von *scrībere*.", ["scrībimus"], "Wie *mittimus*: ein i vor der Endung."),
		tap("t3", "Welches Wort ist ein Befehl?", ["Mārcus", "venit.", "Venī,", "Lūcia!"], [2], "*Venī!* heißt „Komm!“."),
		choice(
			"t4",
			"Du willst, dass deine Freunde still sind. Was rufst du?",
			"Tacēte!",
			[
				["Tacē!", "So sprichst du nur mit einem."],
				["Tacent!", "Das heißt „Sie schweigen“."],
			],
			"Mehrere: Stamm und *-te*.",
		),
	],
	again: "Formen noch einmal lesen",
	jobs: [
		"Ordne die fünf Infinitive ihren Gruppen zu. Nenne jedes Mal die Form für „sie“ (Plural).",
		"Übersetze die beiden Aufforderungen. Erkläre, wie *audīte*, *mitte* und *fac* gebildet sind.",
	],
	starts: ["*Vidēre* geht wie …", "Bei „sie“ heißt es …", "*Facere* hat ein i, weil …"],
	card: ["Vocāmus et audīmus.", "Wir rufen und hören."],
};

const willing: StudioLesson = {
	id: "l5-esse-posse-velle",
	topic: "sein, können, wollen",
	picture: wishing,
	explore: {
		kind: "choose",
		options: [
			{ text: "Volō.", say: "*Volō*: Ich will. Marcus träumt vom Honigkuchen." },
			{ text: "Nōn possum.", say: "*Nōn possum*: Ich kann nicht. Das Brett ist zu hoch." },
			{ text: "Possum!", say: "*Possum*: Ich kann es! Der Hocker hilft." },
			{ text: "Mālō mālum.", say: "*Mālō mālum*: Ich will lieber einen Apfel. Zwei Wörter, fast ein Klang." },
		],
	},
	finalLook: "3",
	hook: "Marcus entdeckt einen Kuchen. Will er? Kann er? Tipp dich durch.",
	found: "Wollen, können, lieber wollen: Drei kleine Verben erzählen eine ganze Geschichte.",
	pieces: [
		{
			kind: "text",
			title: "Esse: sein",
			look: "0",
			text: "Das wichtigste Verb ist unregelmäßig. Lerne es wie einen Vers.",
			chips: [[c("verb", "sum"), c("verb", "es"), c("verb", "est")], [c("verb", "sumus"), c("verb", "estis"), c("verb", "sunt")]],
		},
		{
			kind: "text",
			title: "Posse: können",
			look: "2",
			text: "Stell *pot-* vor die Formen von *esse*. Vor s wird daraus *pos-*.",
			chips: [[c("stem", "pos"), c("verb", "sum")], [c("stem", "pot"), c("verb", "est")]],
		},
		{
			kind: "text",
			title: "Velle, nōlle, mālle",
			look: "4",
			text: "Wollen, nicht wollen, lieber wollen. Mit *nōlī* oder *nōlīte* und Infinitiv verbietest du etwas.",
			chips: [[c("verb", "volō"), c("verb", "vīs"), c("verb", "vult")], [c("verb", "Nōlī clāmāre!", "Schrei nicht!")]],
		},
	],
	rounds: [
		stones(
			"Können heißt pot + sein",
			"Setz die Form von *esse* an.",
			[
				["ich kann", "pos", "sum", "ich", "verb", "„Ich bin“ heißt *sum*."],
				["du kannst", "pot", "es", "du", "verb", "„Du bist“ heißt *es*."],
				["er kann", "pot", "est", "er, sie, es", "verb", "„Er ist“ heißt *est*."],
				["ihr könnt", "pot", "estis", "ihr", "verb", "„Ihr seid“ heißt *estis*."],
				["sie können", "pos", "sunt", "sie", "verb", "„Sie sind“ heißt *sunt*."],
			],
			"Wer „sein“ kann, kann „können“.",
		),
		mixer(
			"Verbote",
			"Wie verbietest du es höflich?",
			null,
			[
				["", [
					["Nōlī", "Eine Person: *nōlī*.", true],
					["Nōlīte", "*Nōlīte* gilt für mehrere."],
				], "*timēre, Lūcia!*"],
				["", [
					["Nōlīte", "Mehrere Jungen: *nōlīte*.", true],
					["Nōlī", "*Nōlī* gilt nur für einen."],
				], "*currere, puerī!*"],
				["*Nōlī epistulam*", [
					["legere!", "Nach *nōlī* steht der Infinitiv.", true],
					["lege!", "*Lege!* ist selbst ein Befehl. Hier braucht es den Infinitiv."],
				]],
			],
			"Klar und höflich.",
		),
		talk(
			"Was willst du?",
			"Der Lehrer fragt, Marcus antwortet.",
			"magister",
			"marcus",
			[
				["Salvē, Mārce! Quid vīs?", [
					["Legere volō.", "*Volō* heißt „ich will“.", true],
					["Legere vult.", "*Vult* heißt „er will“. Du sprichst über dich."],
				]],
				["Potesne hīc legere?", [
					["Nōn possum. Amīcī clāmant.", "*Possum* heißt „ich kann“.", true],
					["Nōn potest. Amīcī clāmant.", "*Potest* heißt „er kann“. Die Frage ging an dich."],
				]],
				["Quid amīcīs dīcis?", [
					["Nōlīte clāmāre!", "Mehrere Freunde: *nōlīte*.", true],
					["Nōlī clāmāre!", "*Nōlī* gilt nur für einen. Hier schreien mehrere."],
				]],
				["Vīsne nunc lūdere?", [
					["Discere mālō.", "„Ich will lieber lernen.“", true],
					["Discere māvult.", "*Māvult* heißt „er will lieber“."],
				]],
			],
			"Optimē, Mārce!",
			"Du hast ein ganzes Gespräch auf Latein geführt.",
		),
	],
	tips: [
		"Denk an *Nōlī clāmāre!* Was sagt man damit?",
		"„Wir sind“ heißt *sumus*. Vor s steht *pos-*.",
		"„Du willst“ heißt *vīs*. Setz *mā-* davor.",
	],
	slips: [
		"„Du willst nicht“ heißt *nōn vīs*. *Nōlī* ist ein Befehl.",
		"Von „niemand“ steht nichts da, und es ist auch keine Vergangenheit.",
	],
	transfer: [
		choice(
			"t1",
			"*Pater dormīre vult.* Was tust du am besten?",
			"~Leise sein",
			[
				["~Mit ihm spielen", "*Dormīre* heißt „schlafen“."],
				["~Ihm Essen bringen", "*Vult* heißt „er will“, *dormīre* „schlafen“."],
			],
			"Der Vater will schlafen.",
		),
		type("t2", "Ergänze „sie können“: *Puerī venīre ___*", ["possunt"], "*Pos-* und *sunt*."),
		tap("t3", "Welches Wort heißt „ihr wollt“?", ["Nōs", "manēre", "volumus,", "vōs", "lūdere", "vultis."], [5], "*Vultis* mit *-tis* heißt „ihr wollt“."),
		choice(
			"t4",
			"Welche Form heißt „er wird sein“?",
			"erit",
			[
				["erat", "Das heißt „er war“."],
				["est", "Das heißt „er ist“."],
			],
			"*Erō, eris, erit*: So heißt die Zukunft von *esse*.",
		),
	],
	again: "Beispielsätze noch einmal lesen",
	jobs: [
		"Schreib *posse* und *velle* in allen sechs Personen auf. Dazu je eine Form im Imperfekt und Perfekt.",
		"Übersetze die Sätze über Marcus und den Lehrer. Erkläre *Nōlīte turbāre*.",
	],
	starts: ["*possum, potes,* …", "*volō, vīs,* …", "Im Imperfekt heißt es …"],
	card: ["Possum, quia volō.", "Ich kann es, weil ich will."],
};

const past: StudioLesson = {
	id: "l5-imperfekt-futur1",
	topic: "Imperfekt und Futur I",
	picture: track3,
	explore: {
		kind: "slide",
		from: "gestern",
		to: "morgen",
		label: "Zeit von gestern bis morgen",
		stops: [
			"*Vocābat*: Er rief. Das *-ba-* zeigt das Imperfekt.",
			"*Vocat*: Er ruft. Im Präsens steht kein Zeichen dazwischen.",
			"*Vocābit*: Er wird rufen. Das *-bi-* zeigt das Futur.",
		],
		goal: 2,
	},
	finalLook: "2",
	hook: "Schieb den Rennwagen von gestern nach morgen. Was ändert sich am Verb?",
	found: "Zwischen Stamm und Endung steckt ein Zeichen für die Zeit: *-ba-* für früher, *-bi-* für morgen.",
	pieces: [
		{
			kind: "text",
			title: "Imperfekt: immer mit -ba-",
			look: "0",
			text: "*Mittere*, *audīre* und *capere* haben ein e davor: *-ēba-*.",
			chips: [[c("stem", "vocā"), c("acc", "ba", "Zeit"), c("verb", "t", "Person")], [c("stem", "mitt"), c("acc", "ēba"), c("verb", "t")]],
		},
		{
			kind: "text",
			title: "Futur mit b",
			look: "2",
			text: "So bilden es Verben mit a und e: *-bō, -bis, -bit, -bimus, -bitis, -bunt*.",
			chips: [[c("stem", "vocā"), c("acc", "bi"), c("verb", "t")], [c("stem", "vidē"), c("acc", "bu"), c("verb", "nt")]],
		},
		{
			kind: "text",
			title: "Futur ohne b",
			look: "1",
			text: "*Mittere*, *audīre* und *capere* haben *-am, -ēs, -et*. Vorsicht: Nur ein Buchstabe trennt heute und morgen!",
			chips: [[c("verb", "mittit", "er schickt")], [c("acc", "mittet", "er wird schicken")]],
		},
	],
	rounds: [
		place(
			"boxes",
			"Gestern, heute, morgen",
			"In welche Zeit gehört die Form?",
			[
				["imp", "Imperfekt", "stem"],
				["pra", "Präsens", "verb"],
				["fut", "Futur I", "abl"],
			],
			[
				["portābat", "imp", "Such das *-ba-*."],
				["mittēbant", "imp", "Such das *-ēba-*."],
				["audit", "pra", "Kein Zeichen zwischen Stamm und Endung."],
				["mittit", "pra", "Ein i vor dem t: Das ist heute."],
				["portābunt", "fut", "Such das *-bu-*."],
				["mittet", "fut", "Ein e vor dem t: Bei *mittere* ist das morgen."],
			],
			"Du liest die Zeit am kleinen Zeichen ab.",
		),
		stones(
			"Zeichen und Endung",
			"Lass die Zeit einrasten.",
			[
				["sie trugen", "portā", "bant", "Imperfekt", "verb", "Früher: Du brauchst *-ba-* und *-nt*."],
				["sie werden tragen", "portā", "bunt", "Futur I", "verb", "Morgen, Verb mit a: *-bu-* und *-nt*."],
				["er schickte", "mitt", "ēbat", "Imperfekt", "verb", "Früher, mit *mittere*: *-ēba-*."],
				["er wird schicken", "mitt", "et", "Futur I", "verb", "Morgen, mit *mittere*: ohne b."],
				["ich werde hören", "audi", "am", "Futur I", "verb", "Morgen, „ich“: Die Endung ist kurz und hat ein m."],
			],
			"Fünf Formen punktgenau gebaut.",
			[["bit", "*Bit* passt nur zu Verben mit a oder e, wie *vocābit*."]],
		),
		tune(
			"Rennbahn der Zeiten",
			"Stell Verb, Person und Zeit ein.",
			verbControls(["vocāre", "mittere", "audīre"], [1, 0, 2]),
			[0, 0, 1],
			nameVerb([V.vocare, V.mittere, V.audire], [1, 0, 2]),
			[
				["„Du hörtest“", is(2, 1, 0), "*Audīre*, „du“, und es war früher."],
				["„Wir werden rufen“", is(0, 3, 2), "*Vocāre*, „wir“, und es kommt erst."],
				["„Sie werden schicken“", is(1, 5, 2), "*Mittere*, „sie“ in der Mehrzahl, Zukunft."],
			],
			"Der Wagen fährt, wohin du willst.",
			{ picture: threeTimes },
		),
	],
	tips: [
		"*Audīre* geht wie *mittere*. Was zeigt das e vor dem t?",
		"Verb mit e: *vidē-*, dann das Zeichen für früher.",
		"*Scrībere* geht wie *mittere*. „Ich“ endet dort auf *-am*.",
	],
	slips: [
		"„Er hört“ heißt *audit*, mit i.",
		"„Er hörte“ heißt *audiēbat*, mit *-ēba-*.",
	],
	transfer: [
		choice(
			"t1",
			"*Crās magister librum leget.* Wann liest der Lehrer?",
			"~morgen",
			[
				["~gerade jetzt", "Das wäre *legit*. Und *crās* heißt „morgen“."],
				["~gestern", "Das wäre *legēbat*."],
			],
			"*Leget* mit e ist Futur I.",
		),
		type("t2", "Bilde „ich werde rufen“ von *vocāre*.", ["vocābō"], "Verb mit a: *-bō*."),
		tap("t3", "Welche Form steht im Futur?", ["Heri", "clāmābat,", "hodiē", "tacet,", "crās", "clāmābit."], [5], "*-bi-* zeigt das Futur. *Tacet* ist Präsens: *tacēre* ist ein Verb mit e."),
		choice(
			"t4",
			"Warum ist *dīcet* Futur, *videt* aber Präsens?",
			"~Vidēre hat das e schon im Stamm.",
			[
				["~Weil vidēre unregelmäßig ist.", "*Vidēre* ist ganz regelmäßig, ein Verb mit e."],
				["~Weil „sagen“ immer in der Zukunft liegt.", "„Er sagt“ gibt es auch: *dīcit*."],
			],
			"Darum musst du wissen, zu welcher Gruppe ein Verb gehört.",
		),
	],
	again: "Formen noch einmal lesen",
	jobs: [
		"Unterscheide *mittit, mittet, mittēbat, mittunt*: Zeit, Person und Übersetzung.",
		"Erkläre die Futur-Regel an *audiam* und *dīcēs*. Übersetze dann den Satz.",
	],
	starts: ["*Mittit* ist Präsens, weil …", "Das e in *mittet* zeigt …", "*Mittēbat* heißt …"],
	card: ["Crās vocābō.", "Morgen werde ich rufen."],
};

const perfect: StudioLesson = {
	id: "l5-perfektbildung",
	topic: "Das Perfekt bilden",
	picture: forge,
	explore: {
		kind: "choose",
		options: [
			{ text: "vocāvī", say: "*Vocāvī*: Ich habe gerufen. Ein v zeigt das Perfekt." },
			{ text: "monuī", say: "*Monuī*: Ich habe gemahnt. Ein u zeigt das Perfekt." },
			{ text: "scrīpsī", say: "*Scrīpsī*: Ich habe geschrieben. Ein s kommt dazu, und b wird zu p." },
			{ text: "vēnī", say: "*Vēnī*: Ich bin gekommen. Der Vokal wird lang." },
			{ text: "cucurrī", say: "*Cucurrī*: Ich bin gelaufen. Der Anfang wird verdoppelt." },
			{ text: "dēfendī", say: "*Dēfendī*: Ich habe verteidigt. Hier ändert sich der Stamm nicht." },
		],
	},
	finalLook: "1",
	hook: "In der Verbschmiede wird aus heute gestern. Welches Stück ist neu?",
	found: "Sechs Wege führen ins Perfekt. Am Ende steht immer dieselbe Endung *-ī*.",
	pieces: [
		{
			kind: "text",
			title: "Eigene Endungen",
			look: "6",
			text: "Nur das Perfekt hat diese sechs Endungen. Trenn *-ī* ab, dann hast du den Perfektstamm.",
			chips: [[c("verb", "-ī"), c("verb", "-istī"), c("verb", "-it")], [c("verb", "-imus"), c("verb", "-istis"), c("verb", "-ērunt")]],
		},
		{
			kind: "text",
			title: "s und x",
			look: "3",
			text: "Beim s-Perfekt verschmelzen Laute: c und s werden zu x, tt und s zu s.",
			chips: [[c("verb", "dīcō"), c("acc", "dīxī")], [c("verb", "mittō"), c("acc", "mīsī")]],
		},
		{
			kind: "text",
			title: "Lang oder doppelt",
			look: "4",
			text: "Manchmal wird der Vokal lang, manchmal verdoppelt sich der Anfang.",
			chips: [[c("verb", "videō"), c("acc", "vīdī")], [c("verb", "faciō"), c("acc", "fēcī")], [c("verb", "dō"), c("acc", "dedī")]],
		},
	],
	rounds: [
		place(
			"boxes",
			"Welches Werkzeug war das?",
			"Woran erkennst du das Perfekt?",
			[
				["vu", "ein v oder u", "nom"],
				["sx", "ein s oder x", "verb"],
				["ld", "langer Vokal oder verdoppelt", "gen"],
			],
			[
				["laudāvī", "vu", "Vor dem *-ī* steht ein v."],
				["tacuī", "vu", "Vor dem *-ī* steht ein u."],
				["dīxī", "sx", "Im x stecken c und s."],
				["scrīpsī", "sx", "Vor dem *-ī* steht ein s."],
				["vīdī", "ld", "Aus dem kurzen i in *videō* wurde ein langes."],
				["cucurrī", "ld", "Der Anfang *cu-* steht zweimal da."],
			],
			"Du erkennst jede Schmiedearbeit.",
		),
		place(
			"rows",
			"Zurück zum Infinitiv",
			"Welches Perfekt gehört zu welchem Verb?",
			[
				["fac", "*facere* (machen)", "verb"],
				["mit", "*mittere* (schicken)", "verb"],
				["ven", "*venīre* (kommen)", "verb"],
				["hab", "*habēre* (haben)", "verb"],
				["sta", "*esse* (sein)", "verb"],
			],
			[
				["fēcī", "fac", "Aus dem a wurde ein langes ē."],
				["mīsī", "mit", "Aus tt und s wurde s."],
				["vēnī", "ven", "Nur der Vokal wurde lang."],
				["habuī", "hab", "Ein u-Perfekt."],
				["fuī", "sta", "*Esse* hat ein ganz eigenes Perfekt."],
			],
			"So findest du jedes Verb im Wörterbuch.",
		),
		tune(
			"Perfekt einstellen",
			"Stell Verb und Person ein.",
			verbControls(["vocāre", "vidēre", "mittere", "audīre"]),
			[0, 0],
			nameVerb([V.vocare, V.videre, V.mittere, V.audire], [3]),
			[
				["„Du hast gerufen“", is(0, 1), "„Du“ heißt im Perfekt *-istī*."],
				["„Sie haben gesehen“, und es sind mehrere", is(1, 5), "Die längste Endung: *-ērunt*."],
				["„Wir haben geschickt“", is(2, 3), "„Wir“ heißt *-imus*, am Stamm *mīs-*."],
			],
			"Perfekt, im doppelten Sinn.",
			{ picture: perfectMachine },
		),
	],
	tips: [
		"Welcher Buchstabe steht direkt vor dem *-ī*?",
		"Häng die längste Perfektendung an *vēn-*.",
		"Der Anfang wird verdoppelt: *d-* und noch einmal d.",
	],
	slips: [
		"Ein v ist nirgends ausgefallen. Schau auf den Buchstaben vor *-ī*.",
		"Bei einer Verdopplung stünde der Anfang zweimal da, wie bei *cucurrī*.",
	],
	transfer: [
		type("t1", "Bilde „er hat gerufen“ von *vocāre*.", ["vocāvit"], "Perfektstamm *vocāv-* und *-it*."),
		choice(
			"t2",
			"Welches Perfekt gehört zu *dūcere* (führen)?",
			"dūxī",
			[
				["dūcāvī", "*Dūcere* ist kein Verb wie *vocāre*."],
				["dūcēbam", "Das ist Imperfekt."],
			],
			"c und s werden zu x, wie bei *dīxī*.",
		),
		tap("t3", "Welche Form steht im Perfekt?", ["Puer", "currit", "et", "clāmat,", "tum", "cecidit."], [5], "*Cecidit* (er ist gefallen) hat den Anfang verdoppelt."),
		choice(
			"t4",
			"*Heri mīles urbem dēfendit.* Warum ist das Perfekt?",
			"~Heri heißt „gestern“.",
			[
				["~Weil ein v darin steht.", "Das v fehlt hier."],
				["~Weil urbem im Akkusativ steht.", "Der Fall des Objekts zeigt keine Zeit."],
			],
			"Bei *dēfendit* sehen Präsens und Perfekt gleich aus. Der Zusammenhang hilft.",
		),
	],
	again: "Formen noch einmal lesen",
	jobs: [
		"Ordne die sechs Perfektformen ihrer Bildungsart zu und nenne den Infinitiv.",
		"Warum kann *dēfendit* zwei Zeiten sein? Wie hilft dir der Text?",
	],
	starts: ["*Scrīpsī* ist ein …-Perfekt.", "Der Infinitiv heißt …", "Verdoppelt ist …"],
	card: ["Vēnī, vīdī, vīcī.", "Ich kam, sah und siegte."],
};

const late: StudioLesson = {
	id: "l5-plusquamperfekt-futur2",
	topic: "Plusquamperfekt und Futur II",
	picture: letter,
	explore: {
		kind: "slide",
		from: "vorher",
		to: "später",
		label: "Zeit vom Plusquamperfekt bis zum Futur",
		stops: [
			"*Mīserat*: Er hatte geschickt. Das war noch vor gestern.",
			"*Mīsit*: Er hat geschickt.",
			"*Mittit*: Er schickt, genau jetzt. Hier steht der Stern.",
			"*Mīserit*: Er wird geschickt haben. Bis morgen ist es erledigt.",
			"*Mittet*: Er wird schicken.",
		],
		goal: 4,
	},
	finalLook: "3",
	hook: "Begleite den Boten von Stein zu Stein. Wo steht *mīs-*, wo *mitt-*?",
	found: "*Mīs-* ist der Perfektstamm. Daran hängen Formen, die fast wie *erat* und *erit* aussehen.",
	pieces: [
		{
			kind: "text",
			title: "Plusquamperfekt: er hatte …",
			look: "0",
			text: "Nimm den Perfektstamm und häng „ich war“ an: *eram, erās, erat …*",
			chips: [[c("stem", "vocāv"), c("verb", "eram", "ich hatte gerufen")], [c("stem", "mīs"), c("verb", "erant", "sie hatten geschickt")]],
		},
		{
			kind: "text",
			title: "Futur II: er wird … haben",
			look: "3",
			text: "Nimm den Perfektstamm und *-erō, -eris, -erit*. Bei „sie“ heißt es *-erint*, nicht *-erunt*.",
			chips: [[c("stem", "vocāv"), c("verb", "erō", "ich werde gerufen haben")], [c("stem", "mīs"), c("verb", "erint")]],
		},
		{
			kind: "text",
			title: "Was war zuerst?",
			look: "1",
			text: "Das Plusquamperfekt liegt vor dem Perfekt. Das Futur II ist fertig, bevor etwas anderes kommt.",
		},
	],
	rounds: [
		stones(
			"Am Perfektstamm",
			"Lass die Endung einrasten.",
			[
				["ich hatte gerufen", "vocāv", "eram", "Plusquamperfekt", "verb", "„Hatte“, und zwar ich: wie „ich war“."],
				["du hattest gehört", "audīv", "erās", "Plusquamperfekt", "verb", "„Hattest“: wie „du warst“."],
				["sie hatten gesehen", "vīd", "erant", "Plusquamperfekt", "verb", "„Hatten“: wie „sie waren“."],
				["ich werde gerufen haben", "vocāv", "erō", "Futur II", "verb", "„Werde … haben“: wie „ich werde sein“."],
				["sie werden gesehen haben", "vīd", "erint", "Futur II", "verb", "„Werden … haben“, und zwar sie: mit i."],
			],
			"Zwei Zeiten, ein Stamm.",
			[["erunt", "*Erunt* heißt „sie werden sein“. Im Futur II steht ein i."]],
		),
		place(
			"steps",
			"In der richtigen Reihenfolge",
			"Was geschah zuerst, was kommt zuletzt?",
			[
				["1", "zuerst", "stem"],
				["2", "danach", "verb"],
				["3", "jetzt", "nom"],
				["4", "später", "abl"],
			],
			[
				["Hostēs fūgerant.", "1", "*Fūgerant* ist Plusquamperfekt: Das war vor allem anderen."],
				["Cīvēs vēnērunt.", "2", "*Vēnērunt* ist Perfekt."],
				["Nunc cantant.", "3", "*Nunc* heißt „jetzt“."],
				["Crās dormient.", "4", "*Crās* heißt „morgen“."],
			],
			"Die Zeitstufen stimmen.",
		),
		tune(
			"Vorher oder bis dahin?",
			"Stell Verb, Person und Zeit ein.",
			verbControls(["vocāre", "vidēre", "mittere"], [4, 3, 5]),
			[0, 0, 1],
			nameVerb([V.vocare, V.videre, V.mittere], [4, 3, 5]),
			[
				["„Du hattest geschickt“", is(2, 1, 0), "„Hattest“ ist Plusquamperfekt."],
				["„Wir hatten gerufen“", is(0, 3, 0), "Wieder „hatten“, diesmal „wir“."],
				["„Er wird gesehen haben“", is(1, 2, 2), "„Wird … haben“ ist Futur II."],
			],
			"Auch die seltenen Zeiten sitzen.",
			{ picture: lateTimes },
		),
	],
	tips: [
		"*Erant* heißt „sie waren“. Was heißt es am Perfektstamm?",
		"Häng „er war“ an *vēn-*.",
		"Stamm *audīv-*. Die Endung hat am Schluss ein i vor *-nt*.",
	],
	slips: [
		"„Sie schickten“ heißt *mittēbant* und steht am Präsensstamm.",
		"Dafür bräuchte es ein i: *mīserint*.",
	],
	transfer: [
		choice(
			"t1",
			"*Cōnsul verba fēcerat; tum senātōrēs discessērunt.* Was geschah zuerst?",
			"~Der Konsul sprach.",
			[
				["~Die Senatoren gingen.", "*Discessērunt* ist Perfekt, also später."],
				["~Beides zugleich.", "*Fēcerat* ist Plusquamperfekt und liegt davor."],
			],
			"Plusquamperfekt vor Perfekt.",
		),
		type("t2", "Bilde „ich hatte gesehen“ (Perfektstamm *vīd-*).", ["vīderam"], "*Vīd-* und *-eram*."),
		tap("t3", "Welche Form ist Futur II?", ["vocāverat", "vocāvit", "vocāverit", "vocābit"], [2], "*Vocāverit*: er wird gerufen haben."),
		choice(
			"t4",
			"Was heißt *fuerat*?",
			"~er war gewesen",
			[
				["~er wird sein", "Das ist *erit*."],
				["~er war", "Das ist *erat*."],
			],
			"Perfektstamm *fu-* und *-erat*.",
		),
	],
	again: "Formen noch einmal lesen",
	jobs: [
		"Übersetze *vīdit, vīderat, vidēbat, vīderint* genau und vergleiche.",
		"Übersetze die beiden Sätze. Was geschah vorher, was wird vorher fertig sein?",
	],
	starts: ["*Vīdit* heißt …", "Bei *vīderat* höre ich …", "Am Präsensstamm steht nur …"],
	card: ["Epistulam mīserat.", "Er hatte den Brief geschickt."],
};

const story: StudioLesson = {
	id: "l5-imperfekt-perfekt-gebrauch",
	topic: "Hintergrund oder Ereignis?",
	picture: nightWatch,
	explore: {
		kind: "beats",
		calls: ["Wie war es?", "Was war noch?", "Was passiert?", "Und dann?"],
		captions: [
			"Eine Villa vor Rom. Alles ist still.",
			"*Nox erat.* Es war Nacht. Das ist das Bühnenbild: Imperfekt.",
			"*Servī dormiēbant.* Die Sklaven schliefen. Das dauert an: Imperfekt.",
			"*Subitō canis lātrāvit.* Plötzlich bellte der Hund. Es passiert etwas: Perfekt!",
			"*Dominus surrēxit.* Der Herr stand auf. Das nächste Ereignis: Perfekt.",
		],
	},
	finalLook: "4",
	hook: "Eine stille Nacht in der Villa. Erzähl weiter! Wann passiert wirklich etwas?",
	found: "Das Imperfekt malt das Bild, das Perfekt lässt etwas geschehen. Auf Deutsch steht oft beide Male das Präteritum.",
	pieces: [
		{
			kind: "text",
			title: "Imperfekt: das Bühnenbild",
			look: "2",
			text: "So war es, so blieb es, so war es immer. Es passt zu *saepe* (oft) und *semper* (immer).",
			chips: [[c("nom", "Servī"), c("abl", "dormiēbant.")]],
		},
		{
			kind: "text",
			title: "Perfekt: die Handlung",
			look: "3",
			text: "Etwas geschieht, dann das Nächste. Es passt zu *subitō* (plötzlich) und *tum* (dann).",
			chips: [[c("nom", "Canis"), c("verb", "lātrāvit.")]],
		},
		{
			kind: "text",
			title: "Gutes Deutsch",
			look: "1",
			text: "Beim Erzählen nimmst du meist das Präteritum: „schlief“, „bellte“. In einem Gespräch passt „hat gebellt“.",
		},
	],
	rounds: [
		place(
			"boxes",
			"Bühnenbild oder Handlung?",
			"Malt der Satz ein Bild, oder geschieht etwas?",
			[
				["bild", "Bühnenbild: Imperfekt", "abl"],
				["tat", "Handlung: Perfekt", "verb"],
			],
			[
				["Sōl lūcēbat.", "bild", "Die Sonne schien, die ganze Zeit."],
				["Cīvēs in forō stābant.", "bild", "Sie standen da, das dauert."],
				["Puerī saepe lūdēbant.", "bild", "*Saepe* heißt „oft“: eine Gewohnheit."],
				["Subitō nūntius vēnit.", "tat", "*Subitō* heißt „plötzlich“."],
				["Cōnsul surrēxit.", "tat", "Er stand auf, einmal."],
				["Tum omnēs tacuērunt.", "tat", "*Tum* heißt „dann“: der nächste Schritt."],
			],
			"Du siehst die Bühne und das Stück.",
		),
		mixer(
			"Erzähl die Geschichte",
			"Welche Zeit passt?",
			null,
			[
				["*Cīvēs diū in forō*", [
					["exspectābant.", "*Diū* heißt „lange“. Das Warten dauert an.", true],
					["exspectāvērunt.", "Hier wird nur geschildert, wie es war. Es ist noch nichts geschehen."],
				]],
				["*Subitō nūntius*", [
					["vēnit.", "Plötzlich passiert etwas: Perfekt.", true],
					["veniēbat.", "Nach *subitō* kommt ein Ereignis, kein Bühnenbild."],
				]],
				["*Tum magnā vōce*", [
					["clāmāvit:", "Der nächste Schritt der Handlung.", true],
					["clāmābat:", "*Tum* bringt die Handlung voran."],
				], "*„Vīcimus!“*"],
			],
			"Eine Geschichte mit Hintergrund und Knall.",
		),
		mark(
			"text",
			"Die Kette der Ereignisse",
			"Tipp die drei Verben an, die die Handlung voranbringen.",
			[
				["Multī cīvēs", "Das ist das Subjekt. Gesucht sind Verben."],
				["in forō", "Das ist der Ort."],
				["stābant.", "*Stābant* malt den Hintergrund: Imperfekt."],
				["Subitō", "Das Signalwort. Das Verb kommt noch."],
				["cōnsul", "Das ist, wer handelt."],
				["vēnit,", "„Er kam“: das erste Ereignis.", true],
				["silentium", "Das ist das Objekt: „Stille“."],
				["fēcit,", "„Er schuf Ruhe“: das zweite Ereignis.", true],
				["verba clāra", "Das ist wieder ein Objekt."],
				["dīxit.", "„Er sprach“: das dritte Ereignis.", true],
			],
			"Kam, sorgte für Ruhe, sprach: eine Kette im Perfekt.",
		),
	],
	tips: [
		"Denk an die schlafenden Sklaven in der Nacht.",
		"Der Hund bellte plötzlich. Welche Zeit war das?",
		"Jeden Tag dasselbe: Das ist eine Gewohnheit.",
	],
	slips: [
		"Eine schnelle Kette von Ereignissen ist die Aufgabe der anderen Zeit.",
		"Mit der Zukunft hat das Imperfekt nichts zu tun.",
	],
	transfer: [
		choice(
			"t1",
			"*Pluēbat; subitō sōl appāruit.* Was ist das Ereignis?",
			"~Die Sonne kam heraus.",
			[
				["~Es regnete.", "*Pluēbat* ist Imperfekt: das Bühnenbild."],
				["~Beides.", "Nur ein Verb steht im Perfekt."],
			],
			"*Appāruit* ist Perfekt und folgt auf *subitō*.",
		),
		tap("t2", "Welches Verb beschreibt eine Gewohnheit?", ["Avus", "saepe", "fābulās", "nārrābat;", "heri", "tacuit."], [3], "*Saepe … nārrābat*: Er erzählte oft Geschichten."),
		type("t3", "Übersetze im Erzählton: *Canis lātrāvit.* Der Hund ___. (ein Wort)", ["bellte"], "In einer Erzählung steht auf Deutsch das Präteritum."),
		choice(
			"t4",
			"Welche Übersetzung passt zu *Puerī in viā lūdēbant*?",
			"~Die Jungen spielten gerade auf der Straße.",
			[
				["~Die Jungen haben plötzlich auf der Straße gespielt.", "„Plötzlich“ passt zum Perfekt."],
				["~Die Jungen werden auf der Straße spielen.", "Das wäre *lūdent*."],
			],
			"„Gerade“ macht das Andauern deutlich.",
		),
	],
	again: "Geschichte noch einmal lesen",
	jobs: [
		"Erkläre den Wechsel der Zeiten in der Nachtgeschichte und übersetze sie.",
		"Der Vater spricht heute mit dem Sohn. Warum passt hier das deutsche Perfekt?",
	],
	starts: ["*Erat* und *dormiēbant* zeigen …", "Nach *subitō* steht …", "Auf Deutsch schreibe ich …"],
	card: ["Subitō canis lātrāvit.", "Plötzlich bellte der Hund."],
};

export const CIRCUS: StudioLesson[] = [present, willing, past, perfect, late, story];
