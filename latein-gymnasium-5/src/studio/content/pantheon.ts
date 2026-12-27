// Second site, the Pantheon: nouns, adjectives, pronouns and numbers.
import { CASES, nameNoun, NOUNS } from "../forms";
import {
	ADJECTIVE,
	agreement,
	counting,
	DOG_SPOTS,
	friend,
	friendMachine,
	handMachine,
	hands,
	king,
	kingMachine,
	lock,
	numeralBench,
	owner,
	valueOf,
} from "../scenes/pantheon";
import type { Control, StudioLesson } from "../types";
import { c, choice, mixer, place, spot, stones, tap, tune, type } from "./make";

const nounControls = (words: string[]): Control[] => [
	{ id: "w", label: "Wort", stops: words },
	{ id: "n", label: "Zahl", stops: ["~Singular", "~Plural"] },
	{ id: "k", label: "Fall", stops: CASES.map((name) => `~${name}`) },
];
const is =
	(...wanted: number[]) =>
	(setting: number[]): boolean =>
		wanted.every((value, i) => setting[i] === value);

const firstTwo: StudioLesson = {
	id: "l5-a-o-deklination",
	topic: "Endungen auf -a, -us und -um",
	picture: friend,
	explore: {
		kind: "choose",
		options: [
			{ text: "amīcus", say: "*Amīcus venit.* Der Freund kommt. Die Endung *-us* zeigt: Er tut etwas." },
			{ text: "amīcī", say: "*Equus amīcī.* Das Pferd des Freundes. Die Endung *-ī* zeigt den Besitzer." },
			{ text: "amīcō", say: "*Amīcō dōnum dō.* Dem Freund gebe ich ein Geschenk." },
			{ text: "amīcum", say: "*Amīcum videō.* Ich sehe den Freund. Die Endung *-um* zeigt das Ziel." },
			{ text: "cum amīcō", say: "*Cum amīcō ambulō.* Ich gehe mit dem Freund spazieren." },
		],
	},
	finalLook: "3",
	hook: "Der Stein *amīc-* wartet auf seine Endung. Tipp sie an und sieh, was mit dem Freund passiert.",
	found: "Latein braucht kein „der, des, dem, den“. Die Endung allein sagt, welche Aufgabe das Wort hat.",
	pieces: [
		{
			kind: "text",
			title: "Der Stamm bleibt, die Endung wechselt",
			look: "4",
			text: "Jede Endung steht für einen Fall. Wörter auf *-a* haben andere Endungen als Wörter auf *-us*.",
			chips: [
				[c("stem", "domin"), c("acc", "am", "Wen?")],
				[c("stem", "amīc"), c("acc", "um", "Wen?")],
			],
		},
		{
			kind: "text",
			title: "Männer mit a, Jungen ohne -us",
			look: "1",
			text: "*Nauta* und *agricola* sind männlich, trotz *-a*. *Puer* und *ager* haben im Nominativ kein *-us*.",
			chips: [[c("nom", "ager"), c("gen", "agr-ī", "das e fällt weg")]],
		},
		{
			kind: "text",
			title: "Die Regel für alles Sächliche",
			look: "n",
			text: "Bei Neutra sind Nominativ und Akkusativ immer gleich. Im Plural enden beide auf *-a*.",
		},
	],
	rounds: [
		stones(
			"Die Herrin",
			"Lass die passende Endung einrasten.",
			[
				["Die Herrin kommt.", "domin", "a", "Nominativ", "nom", "Wer kommt? Das ist der Nominativ mit kurzem *-a*."],
				["das Haus der Herrin", "domin", "ae", "Genitiv", "gen", "Wessen Haus? Das ist der Genitiv."],
				["Ich danke der Herrin.", "domin", "ae", "Dativ", "dat", "Wem danke ich? Der Dativ klingt wie der Genitiv."],
				["Ich sehe die Herrin.", "domin", "am", "Akkusativ", "acc", "Wen sehe ich? Im Akkusativ steht ein m am Ende."],
				["mit der Herrin", "domin", "ā", "Ablativ", "abl", "Mit wem? Das *-ā* ist hier lang."],
			],
			"Fünf Fälle, ein Wortstein.",
			[["um", "*-um* gehört zu Wörtern wie *amīcus* oder *templum*."]],
		),
		stones(
			"Jetzt sind es viele",
			"Setz die Endungen im Plural ein.",
			[
				["Die Sklaven arbeiten.", "serv", "ī", "Nominativ", "nom", "Wer arbeitet? Mehrere: *-ī*."],
				["die Arbeit der Sklaven", "serv", "ōrum", "Genitiv", "gen", "Wessen Arbeit? Die längste Endung passt."],
				["Ich rufe die Sklaven.", "serv", "ōs", "Akkusativ", "acc", "Wen rufe ich? Im Plural endet der Akkusativ hier auf s."],
				["Die Tempel sind groß.", "templ", "a", "Nominativ", "nom", "*Templum* ist sächlich: im Plural *-a*."],
				["Ich sehe die Tempel.", "templ", "a", "Akkusativ", "acc", "Sächlich: Der Akkusativ ist gleich wie der Nominativ."],
			],
			"Auch die Neutra-Regel sitzt.",
			[["ās", "*-ās* gehört zu Wörtern wie *domina*."]],
		),
		tune(
			"Die Formenmaschine",
			"Stell Wort, Zahl und Fall ein.",
			nounControls(["amīca", "amīcus", "dōnum"]),
			[1, 0, 0],
			nameNoun([NOUNS.amica, NOUNS.amicus, NOUNS.donum]),
			[
				["Du rufst mehrere Freunde: *Vocō …*", is(1, 1, 3), "Wen rufst du? Mehrere Freunde. Also *amīcus*, Plural, Akkusativ."],
				["„Das Haus der Freundinnen“: *vīlla …*", is(0, 1, 1), "Wessen Haus? Mehrerer Freundinnen. Also Genitiv Plural."],
				["Du siehst viele Geschenke: *Videō …*", is(2, 1, 3), "Wen oder was siehst du? *Dōnum* im Plural, Akkusativ."],
			],
			"Die Maschine gehorcht dir.",
			{ picture: friendMachine },
		),
	],
	tips: [
		"Denk an die Regel für alles Sächliche.",
		"Wessen? Mehrere Herrinnen. Die Endung ist lang.",
		"Wen? Mehrere Freunde. Am Ende steht ein s.",
	],
	slips: [
		"So enden männliche Wörter wie *amīcus*. *Templum* ist sächlich.",
		"Das a am Ende täuscht. *Templa* kommt von *templum*.",
	],
	bonus: [
		choice(
			"t1",
			"*Puerī agricolam vident.* Wer sieht wen?",
			"~Die Jungen sehen den Bauern.",
			[
				["~Der Bauer sieht die Jungen.", "*Agricolam* steht im Akkusativ: Er wird gesehen."],
				["~Die Jungen sehen die Bauern.", "*Agricolam* ist Singular: ein Bauer."],
			],
			"*Puerī* (*-ī*) ist Nominativ Plural („die Jungen“), *agricolam* (*-am*) Akkusativ Singular („den Bauern“): Die Jungen sehen den Bauern.",
		),
		type(
			"t2",
			"Ergänze *ager* im Akkusativ Singular: *Agricola ___ videt.*",
			["agrum"],
			"Bei *ager, agrī* fällt das *e* im Stamm weg (*agr-*); mit *-um* entsteht der Akkusativ Singular *agrum*.",
		),
	],
	again: "Beispielsätze noch einmal lesen",
	jobs: [
		"Bestimme *servōrum*, *vīllā* und *agrī*. Warum heißt der Stamm nicht *ager-*?",
		"Dekliniere *nauta* im Singular. Übersetze dann den Satz mit den Seeleuten.",
	],
	starts: ["*Servōrum* ist Genitiv …", "Das lange *ā* zeigt …", "Der Stamm von *ager* …"],
	card: ["Amīcō dōnum dō.", "Dem Freund gebe ich ein Geschenk."],
};

const third: StudioLesson = {
	id: "l5-dritte-deklination",
	topic: "Die 3. Deklination",
	picture: king,
	explore: {
		kind: "beats",
		calls: ["Genitiv dazu", "Endung abtrennen", "Neue Endung", "Noch eine"],
		captions: [
			"*Rēx* heißt „der König“. Sein Stamm steckt darin, aber versteckt.",
			"*Rēgis*: „des Königs“. Jetzt taucht ein g auf.",
			"Trenn *-is* ab. Übrig bleibt der Stamm *rēg-*.",
			"*Rēgem*: „den König“. Der Stamm trägt jede Endung.",
			"*Rēgēs*: „die Könige“. So geht es immer weiter.",
		],
	},
	finalLook: "4",
	hook: "König *rēx* versteckt seinen Wortstamm. Findest du ihn?",
	found: "Der Genitiv verrät den Stamm. Trenn *-is* ab, dann kannst du alle Formen bauen.",
	pieces: [
		{
			kind: "text",
			title: "Der Trick mit dem Genitiv",
			look: "2",
			text: "Der Nominativ sieht jedes Mal anders aus. Darum lernst du den Genitiv mit.",
			chips: [
				[c("nom", "mīles"), c("stem", "mīlit"), c("gen", "is")],
				[c("nom", "corpus"), c("stem", "corpor"), c("gen", "is")],
			],
		},
		{
			kind: "text",
			title: "Zwei Gruppen",
			look: "3",
			text: "Die meisten Wörter haben im Genitiv Plural *-um*. Wörter wie *cīvis* und *urbs* haben *-ium*.",
			chips: [[c("stem", "mīlit"), c("gen", "um")], [c("stem", "cīv"), c("gen", "ium")]],
		},
		{
			kind: "text",
			title: "Sächliche Wörter",
			look: "0",
			text: "Auch hier gilt: Nominativ und Akkusativ sind gleich, im Plural mit *-a*. *Mare* hat *-ia*.",
			chips: [[c("stem", "nōmin"), c("acc", "a")], [c("stem", "mar"), c("acc", "ia")]],
		},
	],
	rounds: [
		place(
			"rows",
			"Finde den Stamm",
			"Leg den Stamm neben den Nominativ.",
			[
				["mil", "*mīles, mīlitis*", "nom"],
				["cor", "*corpus, corporis*", "nom"],
				["nom", "*nōmen, nōminis*", "nom"],
				["vox", "*vōx, vōcis*", "nom"],
				["pat", "*pater, patris*", "nom"],
			],
			[
				["mīlit-", "mil", "Trenn vom Genitiv *mīlitis* das *-is* ab."],
				["corpor-", "cor", "Trenn vom Genitiv *corporis* das *-is* ab."],
				["nōmin-", "nom", "Trenn vom Genitiv *nōminis* das *-is* ab."],
				["vōc-", "vox", "Aus c und s wurde im Nominativ ein x."],
				["patr-", "pat", "Im Genitiv *patris* fehlt das e."],
			],
			"Fünf Verstecke geknackt.",
		),
		stones(
			"Endungen einrasten",
			"Welche Endung braucht der Stamm hier?",
			[
				["Ich höre den Senator.", "senātōr", "em", "Akkusativ", "acc", "Wen höre ich? Der Akkusativ endet auf m."],
				["die Stimme des Königs", "rēg", "is", "Genitiv", "gen", "Wessen Stimme? Das ist die Endung, die du abgetrennt hast."],
				["mit dem Vater", "patr", "e", "Ablativ", "abl", "Mit wem? Der Ablativ hat hier ein kurzes *-e*."],
				["die Rechte der Bürger", "cīv", "ium", "Genitiv Plural", "gen", "Wessen Rechte? *Cīvis* hat im Genitiv Plural ein i dabei."],
				["Ich lese die Namen.", "nōmin", "a", "Akkusativ Plural", "acc", "*Nōmen* ist sächlich: Plural mit *-a*."],
			],
			"Alle Stämme tragen die richtige Endung.",
			[["ōs", "*-ōs* gehört zu Wörtern wie *amīcus*."]],
		),
		tune(
			"Königliche Formen",
			"Stell die gesuchte Form ein.",
			nounControls(["rēx", "cīvis", "nōmen"]),
			[0, 0, 0],
			nameNoun([NOUNS.rex, NOUNS.civis, NOUNS.nomen]),
			[
				["„Das Schwert des Königs“: *gladius …*", is(0, 0, 1), "Wessen Schwert? Ein König, Genitiv."],
				["Du gibst den Bürgern Brot. Wem?", is(1, 1, 2), "Wem gibst du es? Mehreren Bürgern: Dativ Plural."],
				["Du liest viele Namen: *Legō …*", is(2, 1, 3), "Wen oder was liest du? *Nōmen* im Akkusativ Plural."],
			],
			"Du beherrschst die größte Deklination.",
			{ picture: kingMachine },
		),
	],
	tips: [
		"Der Stamm heißt *corpor-*, und das Wort ist sächlich.",
		"Stamm *mīlit-* und die Frage „Wem?“.",
		"Vor dem *-is* stehen zwei Konsonanten. Also gehört ein i in die Endung.",
	],
	slips: [
		"Hänge die Endung an den Stamm, nicht an den Nominativ. Und *corpus* ist sächlich.",
		"*-ōs* gehört zu Wörtern wie *amīcus*.",
	],
	bonus: [
		choice(
			"t2",
			"*Nautae ___ amant.* (das Meer)",
			"mare",
			[
				["marem", "*Mare* ist sächlich. Akkusativ und Nominativ sind gleich."],
				["marī", "Das ist Dativ oder Ablativ."],
			],
			"*Mare, maris* ist sächlich (i-Stamm): Nominativ und Akkusativ Singular lauten gleich (*mare*, nicht *marem*).",
		),
		tap(
			"b1",
			"In fünf Sätzen mit Wörtern der 3. Deklination stecken zwei Formenfehler. Tipp beide Sätze an.",
			[
				"Mīlitēs urbem dēfendunt.",
				"Cīvēs rēxem salūtant.",
				"Nāvēs in marī nāvigant.",
				"Vōx patris clāra est.",
				"Vōx cīvum in forō clāra est.",
			],
			[1, 4],
			"Bei *rēx, rēgis* lautet der Stamm *rēg-* (*rēgem*, nicht *rēxem*), und *cīvis, cīvis* ist ein i-Stamm mit Genitiv Plural *-ium* (*cīvium*, nicht *cīvum*).",
		),
	],
	again: "Beispiele noch einmal lesen",
	jobs: [
		"Bestimme *senātōribus*, *nāvem* und *nōmina*. Nenne jedes Mal den Stamm.",
		"Vergleiche *pater* und *mare* im Ablativ und im Plural. Übersetze den Satz.",
	],
	starts: ["Der Stamm heißt …", "*Nāvem* ist Akkusativ, weil …", "Bei *nōmina* sehe ich …"],
	card: ["Rēgem vidēmus.", "Wir sehen den König."],
};

const fourthFifth: StudioLesson = {
	id: "l5-u-e-deklination",
	topic: "manus, diēs und rēs",
	picture: hands,
	explore: {
		kind: "choose",
		options: [
			{ text: "manus", say: "*Manus*: eine Hand. Das u ist kurz." },
			{ text: "manūs", say: "*Manūs*: viele Hände. Nur der Strich über dem ū ist neu." },
			{ text: "manū", say: "*Manū scrībit.* Er schreibt mit der Hand." },
			{ text: "in manibus", say: "*In manibus*: in den Händen. Hier wird das u zum i." },
		],
	},
	finalLook: "2",
	hook: "Eine Hand oder viele? Tipp an und achte auf den kleinen Strich.",
	found: "Ein Strich macht den Unterschied: *manus* ist eine Hand, *manūs* sind viele.",
	pieces: [
		{
			kind: "text",
			title: "Wörter mit u",
			look: "1",
			text: "Die meisten sind männlich, wie *senātus* und *exercitus*. Weiblich sind *manus* (Hand) und *domus* (Haus).",
			chips: [[c("nom", "senātus"), c("gen", "senātūs"), c("plain", "m.")], [c("nom", "manus"), c("gen", "manūs"), c("plain", "f.")]],
		},
		{
			kind: "text",
			title: "Das lange -ūs",
			look: "2",
			text: "Es steht an drei Stellen: im Genitiv Singular und im Nominativ und Akkusativ Plural. Der Satz hilft dir weiter.",
		},
		{
			kind: "text",
			title: "Wörter mit e",
			look: "d",
			text: "*Rēs* ist weiblich, *diēs* meist männlich. *Diēs* heißt „der Tag“ und auch „die Tage“.",
			chips: [[c("nom", "rēs"), c("acc", "rem"), c("abl", "rēbus")]],
		},
	],
	rounds: [
		place(
			"boxes",
			"Gleich am Anfang, dann verschieden",
			"Der Genitiv verrät, zu wem das Wort gehört.",
			[
				["o", "wie *amīcus, amīcī*", "nom"],
				["u", "wie *manus, manūs*", "abl"],
			],
			[
				["senātus, senātūs", "u", "Schau auf den Genitiv: *-ūs*."],
				["exercitus, exercitūs", "u", "Der Genitiv endet auf *-ūs*."],
				["magistrātus, magistrātūs", "u", "Der Genitiv endet auf *-ūs*."],
				["dominus, dominī", "o", "Der Genitiv endet auf *-ī*."],
				["gladius, gladiī", "o", "Der Genitiv endet auf *-ī*."],
				["populus, populī", "o", "Der Genitiv endet auf *-ī*."],
			],
			"Der Genitiv hat dich nie belogen.",
		),
		stones(
			"Senat, Tag und Sache",
			"Lass die Endung einrasten.",
			[
				["Er dankt dem Senat.", "senāt", "uī", "Dativ", "dat", "Wem dankt er? Das u bleibt und ein ī kommt dazu."],
				["die Macht des Senats", "senāt", "ūs", "Genitiv", "gen", "Wessen Macht? Gesucht ist das lange *-ūs*."],
				["Ich lobe den Tag.", "di", "em", "Akkusativ", "acc", "Wen oder was lobe ich? Der Akkusativ endet auf m."],
				["die Zahl der Tage", "di", "ērum", "Genitiv Plural", "gen", "Wessen Zahl? Mehrere Tage: die längste Endung."],
				["über die Sache (*dē* …)", "r", "ē", "Ablativ", "abl", "Nach *dē* steht der Ablativ, hier ein langes *-ē*."],
			],
			"Kleine Klassen, sicher gebaut.",
		),
		tune(
			"Hände und Tage",
			"Stell die gesuchte Form ein.",
			nounControls(["manus", "diēs"]),
			[0, 0, 0],
			nameNoun([NOUNS.manus, NOUNS.dies]),
			[
				["Viele Hände winken. Wer oder was winkt?", is(0, 1, 0), "Mehrere Hände, Nominativ."],
				["Du hältst etwas in den Händen: *in …*", is(0, 1, 4), "Wo? *In* steht hier mit dem Ablativ, dazu Plural."],
				["Einen Tag lang wartest du: *ūnum …*", is(1, 0, 3), "Wie lange? Dafür steht der Akkusativ Singular."],
			],
			"Auch die seltenen Endungen sitzen.",
			{ picture: handMachine },
		),
	],
	tips: [
		"Denk an die vielen Hände. Und an „die Macht des Senats“.",
		"Womit schreibt Marcus? Mit einem langen Vokal am Ende.",
		"*Diēs* hat dort *diēbus*. Mach es bei *rēs* genauso.",
	],
	slips: [
		"Der Dativ Singular endet auf *-uī*, der Genitiv Plural auf *-uum*.",
		"Im Nominativ Singular ist das u kurz. Und nur der Akkusativ endet auf *-um*.",
	],
	bonus: [
		choice(
			"b1",
			"Im Satz *Dux exercitūs in campō videt.* steht *exercitūs* mit langem *-ūs*. Welcher Fall passt zum Verb *videt* (Singular)?",
			"~Akkusativ Plural („er sieht die Heere“)",
			[
				["~Nominativ Plural („die Heere sehen“)", "Das Verb *videt* steht im Singular – Subjekt ist *dux*, nicht mehrere Heere."],
				["~Genitiv Singular („des Heeres“)", "Dann würde *videt* ein Akkusativobjekt fehlen – wen sieht der Anführer?"],
			],
			"Da *dux* das Subjekt im Singular zu *videt* ist, kann *exercitūs* hier nur Akkusativ Plural sein („Der Anführer sieht die Heere“).",
		),
		choice(
			"t4",
			"Welches Wort ist weiblich?",
			"manus",
			[
				["senātus", "*Senātus* ist männlich, wie fast alle Wörter mit u."],
				["exercitus", "*Exercitus* ist männlich."],
			],
			"Fast alle Wörter der u-Deklination sind männlich, *manus* („die Hand“, z. B. *manus dextra*) ist eine wichtige weibliche Ausnahme.",
		),
	],
	again: "Beispiele noch einmal lesen",
	jobs: [
		"Bestimme *exercitūs*, *reī* und *diēbus*. Nenne auch das Geschlecht.",
		"Erkläre, was *senātus* und *servus* unterscheidet. Übersetze dann den Satz.",
	],
	starts: ["*Exercitūs* kann … sein.", "*Reī* kommt von …", "*Diēbus* ist …"],
	card: ["Manū scrībō.", "Ich schreibe mit der Hand."],
};

const match: StudioLesson = {
	id: "l5-adjektive-kng",
	topic: "Adjektive passend machen",
	picture: agreement,
	explore: {
		kind: "words",
		slots: [
			["nauta", "fēmina", "dōnum"],
			["bona", "bonus", "bonum"],
		],
		goal: "a0 b1",
		say: "*Nauta bonus*: Der Seemann ist männlich, also *-us*. Gleich klingen müssen die Endungen nicht!",
		also: {
			"a0 b0": "*Nauta bona* klingt gleich, passt aber nicht. Der Seemann ist ein Mann.",
			"a0 b2": "*Bonum* ist sächlich. Ein Seemann ist keine Sache.",
			"a1 b0": "*Fēmina bona* passt. Und jetzt der Seemann!",
			"a1 b1": "*Bonus* ist männlich. Das passt nicht zu *fēmina*.",
			"a1 b2": "*Bonum* ist sächlich. Das passt nicht zu *fēmina*.",
			"a2 b0": "*Bona* ist hier weiblich. *Dōnum* ist sächlich.",
			"a2 b1": "*Bonus* ist männlich. *Dōnum* ist sächlich.",
			"a2 b2": "*Dōnum bonum* passt. Und jetzt der Seemann!",
		},
	},
	finalLook: "a0 b1",
	hook: "Welches „gut“ passt zum Seemann? Achtung, eine Falle!",
	found: "Das Adjektiv richtet sich nach dem Nomen: gleicher Fall, gleiche Zahl, gleiches Geschlecht. Gleich klingen muss es nicht.",
	pieces: [
		{
			kind: "text",
			title: "K, N und G",
			look: "a1 b0",
			text: "Kasus, Numerus und Genus müssen übereinstimmen. Frag das Nomen, dann such die Endung des Adjektivs.",
			chips: [[c("nom", "nauta"), c("nom", "bonus", "männlich")], [c("nom", "manus"), c("nom", "magna", "weiblich")]],
		},
		{
			kind: "text",
			title: "Zwei Sorten Adjektive",
			look: "a2 b2",
			text: "*Bonus, bona, bonum* geht wie *amīcus, amīca, dōnum*. *Fortis* geht nach der 3. Deklination.",
			chips: [[c("nom", "mīles fortis"), c("nom", "bellum ācre")]],
		},
		{
			kind: "text",
			title: "Ablativ mit langem -ī",
			look: "a0 b0",
			text: "Adjektive wie *fortis* haben im Ablativ *-ī* und im Genitiv Plural *-ium*. Das Nomen kann anders enden.",
			chips: [[c("plain", "cum"), c("abl", "patre"), c("abl", "fortī")]],
		},
	],
	rounds: [
		mixer(
			"Nicht auf den Klang hören",
			"Welches Adjektiv passt zum Nomen?",
			null,
			[
				["*Nautam*", [
					["bonum", "Akkusativ, Singular, männlich.", true],
					["bonam", "*Nauta* ist männlich, auch wenn es auf *-am* endet."],
				], "*videō.*"],
				["*Manus*", [
					["dextra", "*Manus* ist weiblich: die rechte Hand.", true],
					["dexter", "*Manus* sieht männlich aus, ist aber weiblich."],
				], "*magna est.*"],
				["*Mīlitēs*", [
					["fortēs", "Nominativ, Plural, männlich.", true],
					["fortī", "Das ist Singular. Hier sind es mehrere."],
				], "*pugnant.*"],
				["*Templa*", [
					["antīqua", "Sächlich, Plural: *-a*.", true],
					["antīquae", "*Templa* ist nicht weiblich, sondern sächlich im Plural."],
				], "*sunt.*"],
			],
			"Du fragst nach dem Geschlecht, nicht nach dem Klang.",
		),
		place(
			"rows",
			"Paare finden",
			"Leg zu jedem Nomen sein Adjektiv.",
			[
				["pue", "*puellae* (viele)", "nom"],
				["reg", "*rēgem*", "acc"],
				["urb", "*in urbe*", "abl"],
				["don", "*dōna*", "acc"],
				["ami", "*cum amīcō*", "abl"],
			],
			[
				["pulchrae", "pue", "Weiblich, Plural, Nominativ."],
				["iūstum", "reg", "Männlich, Singular, Akkusativ."],
				["magnā", "urb", "*Urbs* ist weiblich. Nach *in* steht hier der Ablativ."],
				["grāta", "don", "*Dōna* ist sächlich im Plural."],
				["bonō", "ami", "*Cum* steht mit dem Ablativ, und *amīcus* ist männlich."],
			],
			"Fünf Paare, die wirklich zusammengehören.",
		),
		tune(
			"Das Schloss mit drei Ringen",
			"Stell *magn-* so ein, dass es zum Nomen passt.",
			[
				{ id: "k", label: "Kasus", stops: ["~Nominativ", "~Akkusativ", "~Ablativ"] },
				{ id: "n", label: "Numerus", stops: ["~Singular", "~Plural"] },
				{ id: "g", label: "Genus", stops: ["~männlich", "~weiblich", "~sächlich"] },
			],
			[0, 0, 0],
			([k, n, g]) => `Das Adjektiv heißt jetzt *magn${ADJECTIVE[k][n][g]}*.`,
			[
				["Öffne das Schloss für *mīlitem*.", is(1, 0, 0), "*Mīlitem*: Wen? Ein Soldat, männlich."],
				["Öffne das Schloss für *urbēs*: Viele Städte leuchten.", is(0, 1, 1), "Wer oder was leuchtet? Viele Städte. *Urbs* ist weiblich."],
				["Öffne das Schloss für *cum rēge*.", is(2, 0, 0), "*Cum* steht mit dem Ablativ. Ein König, männlich."],
			],
			"Alle drei Ringe im Griff.",
			{ picture: lock },
		),
	],
	tips: [
		"„Dem“ Dichter: Dativ. Und ein Dichter ist ein Mann.",
		"Ein Bauer ist männlich, auch mit *-a*.",
		"Nach *cum* steht der Ablativ. *Fortis* hat dort ein langes *-ī*.",
	],
	slips: [
		"Hier hast du auf den gleichen Klang gehört. *Poēta* ist aber männlich.",
		"Das Adjektiv stimmt. Aber *poēta* dekliniert man wie *domina*.",
	],
	bonus: [
		tap(
			"b1",
			"In fünf Verbindungen aus Nomen und Adjektiv stecken zwei KNG-Fehler. Tipp beide an.",
			[
				"nauta bonus",
				"cum mīlitibus fortibus",
				"manus dexter",
				"fēminārum prūdentum",
				"in templīs antīquīs",
			],
			[2, 3],
			"*Manus* ist weiblich (*manus dextra*, nicht *dexter*), und Adjektive der 3. Deklination bilden den Genitiv Plural auf *-ium* (*fēminārum prūdentium*, nicht *prūdentum*).",
		),
		choice(
			"b2",
			"Im Satz *Fēmina fīliōs prūdentēs ad templum dūcit.* gehört *prūdentēs* nach KNG zu einem Nomen. Zu welchem?",
			"~zu *fīliōs* (beide Akkusativ Plural maskulin)",
			[
				["~zu *fēmina* (beide stehen im Nominativ)", "*Fēmina* ist Singular, aber *prūdentēs* steht im Plural."],
				["~zu *templum* (beide enden nicht auf *-ōs*)", "*Templum* ist Neutrum Singular; *prūdentēs* ist Plural (m./f.)."],
			],
			"*Fīliōs* (o-Dekl.) und *prūdentēs* (3. Dekl.) haben verschiedene Endungen, stimmen aber in Kasus, Numerus und Genus überein (Akkusativ Plural maskulin).",
		),
	],
	again: "Beispiele noch einmal lesen",
	jobs: [
		"Erkläre an *poēta clārus* und *manū fortī*: Gleiches KNG heißt nicht gleiche Endung.",
		"Setz die Adjektive im Satz in die richtige Form und übersetze ihn.",
	],
	starts: ["*Poēta* ist …, also …", "*Manū fortī* steht im …", "Gleich sind Kasus, …"],
	card: ["Nauta bonus est.", "Der Seemann ist gut."],
};

const pronouns: StudioLesson = {
	id: "l5-pronomina",
	topic: "suus, eius, sē und quī",
	picture: owner,
	explore: {
		kind: "choose",
		options: [
			{ text: "canem suum", say: "*Suum* zeigt zurück auf Marcus. Er ruft seinen eigenen Hund." },
			{ text: "canem eius", say: "*Eius* zeigt auf den anderen. Er ruft den Hund von Quintus." },
			{ text: "sē", say: "*Sē* heißt „sich“. Marcus sieht sich selbst im Spiegel." },
			{ text: "eum", say: "*Eum* heißt „ihn“. Marcus sieht Quintus." },
		],
	},
	finalLook: "1",
	hook: "„Marcus ruft seinen Hund.“ Aber welchen? Tipp an und folge dem Pfeil.",
	found: "*Suus* und *sē* zeigen zurück auf den, der etwas tut. *Eius* und *eum* zeigen auf jemand anderen.",
	pieces: [
		{
			kind: "text",
			title: "Zurück oder zum anderen?",
			look: "2",
			text: "Auf Deutsch sagst du beide Male „sein Hund“. Latein ist genauer.",
			chips: [[c("acc", "canem suum", "seinen eigenen")], [c("acc", "canem eius", "dessen Hund")]],
		},
		{
			kind: "text",
			title: "Ich und du sind schon im Verb",
			look: "4",
			text: "*Videō* heißt schon „ich sehe“. Steht *ego* dabei, wird das Ich betont.",
			chips: [[c("nom", "ego", "ich"), c("dat", "mihi", "mir"), c("acc", "mē", "mich")], [c("nom", "tū", "du"), c("dat", "tibi", "dir"), c("acc", "tē", "dich")]],
		},
		{
			kind: "text",
			title: "Quī, quae, quod",
			look: "3",
			text: "Geschlecht und Zahl kommen vom Bezugswort, der Fall aus dem Relativsatz.",
			chips: [[c("nom", "Mīles,"), c("acc", "quem", "den"), c("verb", "vidēmus,"), c("nom", "fortis est.")]],
		},
	],
	rounds: [
		spot(
			"Wer ist gemeint?",
			"Lies genau: Wer oder was wird gerufen oder gesehen?",
			"0",
			[
				["m", ...DOG_SPOTS.marcus, "~Marcus", 74],
				["brown", ...DOG_SPOTS.brown, "~der braune Hund von Marcus", 66],
				["grey", ...DOG_SPOTS.grey, "~der graue Hund von Quintus", 66],
				["q", ...DOG_SPOTS.quintus, "~Quintus", 74],
			],
			[
				["Mārcus canem suum vocat.", "brown", "*Suum* zeigt zurück auf Marcus."],
				["Mārcus canem eius vocat.", "grey", "*Eius* meint den anderen Jungen."],
				["Quīntus canem suum vocat.", "grey", "Jetzt ruft Quintus. *Suum* zeigt auf ihn zurück."],
				["Mārcus sē videt.", "m", "*Sē* heißt „sich“."],
				["Quīntus canem eius vocat.", "brown", "Quintus ruft den Hund des anderen."],
			],
			"Kein Hund wurde verwechselt.",
		),
		mixer(
			"Der, die, das im Nebensatz",
			"Wähle das passende Relativpronomen.",
			null,
			[
				["*Puella,*", [
					["quae", "Weiblich, und sie ist selbst das Subjekt.", true],
					["quī", "*Quī* ist männlich. Das Bezugswort ist *puella*."],
				], "*in forō stat, soror mea est.*"],
				["*Mīles,*", [
					["quem", "Wen sehen wir? Den Soldaten: Akkusativ.", true],
					["quī", "Im Nebensatz ist er das Objekt: Wen sehen wir?"],
				], "*vidēmus, fortis est.*"],
				["*Puer,*", [
					["quī", "Er selbst ruft, also Nominativ.", true],
					["quem", "Er ruft selbst. Niemand ruft ihn."],
				], "*clāmat, frāter meus est.*"],
				["*Amīcī,*", [
					["quōs", "Wen erwarte ich? Mehrere: Akkusativ Plural.", true],
					["quem", "*Quem* ist Singular. Es sind aber mehrere Freunde."],
				], "*exspectō, veniunt.*"],
			],
			"Vier Nebensätze richtig angehängt.",
		),
		place(
			"rows",
			"Kleine Wörter",
			"Leg das Pronomen zur Übersetzung.",
			[
				["tu", "du", "nom"],
				["te", "dich", "acc"],
				["nos", "wir und uns", "nom"],
				["mec", "mit mir", "abl"],
				["is", "er, dieser", "nom"],
			],
			[
				["tū", "tu", "Klingt fast wie auf Deutsch."],
				["tē", "te", "Wen? Wie *mē*, nur mit t."],
				["nōs", "nos", "*Nōs* gilt für „wir“ und für „uns“ (wen?)."],
				["mēcum", "mec", "*Cum* hängt sich hinten an: *mē* und *cum*."],
				["is", "is", "Weiblich *ea*, sächlich *id*."],
			],
			"Klein, aber wichtig.",
		),
	],
	tips: [
		"Denk an die zwei Hunde. Auf wen zeigt der Pfeil?",
		"*Tibi* heißt „dir“. Was heißt dann „mir“?",
		"*Templum* ist sächlich, und es steht selbst da.",
	],
	slips: [
		"Mit Singular und Plural hat das nichts zu tun. Folge dem Pfeil.",
		"*Eius* gilt für Männer und Frauen. Folge dem Pfeil.",
	],
	bonus: [
		tap(
			"t3",
			"Welches Wort ist das Bezugswort von *quae*?",
			["In", "forō", "fēmina", "stat,", "quae", "cantat."],
			[2],
			"*Quae* steht im Nominativ Singular feminin und übernimmt Genus und Numerus vom Bezugswort *fēmina*.",
		),
		choice(
			"t4",
			"*Pater sibi vīllam aedificat.* Für wen baut er?",
			"~für sich selbst",
			[
				["~für einen anderen", "Das wäre *eī*. *Sibi* zeigt zurück."],
				["~für uns", "Das wäre *nōbīs*."],
			],
			"*Sibi* ist der Dativ des Reflexivpronomens und zeigt zurück aufs Subjekt *pater*: für sich selbst (*eī* wäre „für einen anderen“).",
		),
	],
	again: "Beispielsätze noch einmal lesen",
	jobs: [
		"Bestimme *quem* im Satz über den Senator und übersetze ihn.",
		"Übersetze die drei Sätze und begründe jedes Mal das Pronomen.",
	],
	starts: ["*Quem* bezieht sich auf …", "Im Relativsatz ist es …", "Auf Deutsch heißt der Satz …"],
	card: ["Mārcus canem suum vocat.", "Marcus ruft seinen eigenen Hund."],
};

const SIGN_LEFT = ["", "I"];
const numerals: StudioLesson = {
	id: "l5-numeralia",
	topic: "Zahlen von I bis XII",
	picture: counting,
	explore: {
		kind: "slide",
		from: "I",
		to: "XII",
		label: "Zahl von 1 bis 12",
		stops: [
			"Eins: *ūnus, ūna, ūnum*. Die Zahl richtet sich nach dem Nomen.",
			"Zwei: *duo, duae, duo*. Daher kommt unser Wort Duo.",
			"Drei: *trēs*, sächlich *tria*.",
			"Vier: I steht links von V, also eins weniger als fünf.",
			"Fünf: V sieht aus wie eine offene Hand.",
			"Sechs: I steht rechts von V, also eins mehr.",
			"Sieben: Vom Wort *septem* kommt der September.",
			"Acht: Von *octō* kommt der Oktober.",
			"Neun: I steht links von X, also eins weniger als zehn.",
			"Zehn: X sieht aus wie zwei V, eins davon auf dem Kopf.",
			"Elf: In *ūndecim* stecken *ūnus* und *decem*.",
			"Zwölf: In *duodecim* stecken *duo* und *decem*.",
		],
		goal: 11,
	},
	finalLook: "11",
	hook: "Stell eine Säule nach der anderen auf, bis XII. Was machen die Zeichen bei IV und IX?",
	found: "Rechts heißt dazu, links heißt weg. Mit I, V und X schreibst du jede Zahl bis zwölf.",
	pieces: [
		{
			kind: "text",
			title: "Wie viele?",
			look: "2",
			text: "Nur eins, zwei und drei verändern sich. Ab *quattuor* bleibt jede Zahl gleich.",
			chips: [[c("nom", "duo puerī"), c("nom", "duae puellae"), c("nom", "tria dōna")]],
		},
		{
			kind: "text",
			title: "Der Wievielte?",
			look: "9",
			text: "*Prīmus* bis *duodecimus* sind Adjektive. Sie enden wie *bonus, bona, bonum*.",
			chips: [[c("nom", "liber prīmus"), c("nom", "hōra decima")]],
		},
		{
			kind: "text",
			title: "Zählen im Kalender",
			look: "7",
			text: "Früher begann das römische Jahr im März. Darum heißt der zehnte Monat bei uns Oktober, der „achte“.",
		},
	],
	rounds: [
		tune(
			"Zahlen bauen",
			"Links wird abgezogen, rechts wird dazugezählt.",
			[
				{ id: "l", label: "Links", stops: ["~nichts", "I"] },
				{ id: "m", label: "Mitte", stops: ["V", "X"] },
				{ id: "r", label: "Rechts", stops: ["~nichts", "I", "II", "III"] },
			],
			[0, 0, 0],
			(setting) => {
				const value = valueOf(setting);
				const [l, m, r] = setting;
				return value
					? `*${SIGN_LEFT[l]}${"VX"[m]}${"I".repeat(r)}* bedeutet ${value}.`
					: "Links und rechts zugleich: So schrieb das niemand.";
			},
			[
				["Baue die 4.", (s) => valueOf(s) === 4, "Vier ist eins weniger als fünf. Wohin gehört das I?"],
				["Baue die 9.", (s) => valueOf(s) === 9, "Neun ist eins weniger als zehn."],
				["Baue die 8.", (s) => valueOf(s) === 8, "Acht ist fünf und drei."],
				["Baue die 12.", (s) => valueOf(s) === 12, "Zwölf ist zehn und zwei."],
			],
			"Du baust Zahlen wie ein Steinmetz.",
			{ picture: numeralBench },
		),
		mixer(
			"Eins, zwei, drei",
			"Die ersten drei Zahlen passen sich an.",
			null,
			[
				["", [
					["Duo", "Männlich: *duo puerī*.", true],
					["Duae", "*Duae* ist weiblich. *Puerī* sind Jungen."],
				], "*puerī lūdunt.*"],
				["*In forō sunt*", [
					["tria", "Sächlich: *tria templa*.", true],
					["trēs", "*Templa* ist sächlich."],
				], "*templa.*"],
				["*Cum*", [
					["ūnō", "Nach *cum* steht der Ablativ.", true],
					["ūnum", "Das ist der Akkusativ. *Cum* braucht den Ablativ."],
				], "*amīcō veniō.*"],
				["", [
					["Quattuor", "Ab vier ändert sich nichts mehr.", true],
					["Quattuōrēs", "Diese Form gibt es nicht. Ab vier bleibt die Zahl gleich."],
				], "*mātrēs adsunt.*"],
			],
			"Nur drei Zahlen machen Arbeit.",
		),
		place(
			"rows",
			"Der Wievielte?",
			"Leg die Ordnungszahl daneben.",
			[
				["1", "der Erste", "nom"],
				["3", "der Dritte", "nom"],
				["5", "der Fünfte", "nom"],
				["8", "der Achte", "nom"],
				["10", "der Zehnte", "nom"],
			],
			[
				["prīmus", "1", "Denk an das Wort „prima“."],
				["tertius", "3", "Eine Terz ist der dritte Ton."],
				["quīntus", "5", "Eine Quinte ist der fünfte Ton. Und Quintus heißt so."],
				["octāvus", "8", "Eine Oktave geht bis zum achten Ton."],
				["decimus", "10", "Darin steckt *decem*."],
			],
			"Von *prīmus* bis *decimus*.",
		),
	],
	tips: [
		"Erinnere dich an *duo, duae* und an *quattuor*.",
		"*Puellae* sind weiblich. Welche Endung hat dann „zwei“?",
		"„Sechs“ heißt *sex*. Häng eine Endung wie bei *quīntus* an.",
	],
	slips: [
		"Das gilt für die Ordnungszahlen wie *prīmus*, nicht für die Grundzahlen.",
		"*Quīnque* und *decem* bleiben immer gleich.",
	],
	bonus: [
		choice(
			"t4",
			"Was heißt „im zweiten Buch“?",
			"in librō secundō",
			[
				["in librō duo", "*Duo* heißt „zwei“, nicht „der zweite“."],
				["in librō secundum", "Nach *in* steht hier der Ablativ, auch beim Zahlwort."],
			],
			"„Der zweite“ ist die Ordnungszahl *secundus* (nicht die Grundzahl *duo*) und passt sich im Ablativ Singular an *librō* an: *in librō secundō*.",
		),
		choice(
			"b1",
			"Im alten römischen Kalender war der März der erste Monat (*prīmus*). Der wievielte Monat war dann der *November* (zu *novem*)?",
			"~der neunte Monat (*nōnus*)",
			[
				["~der elfte Monat (*ūndecimus*)", "Der elfte Monat ist der November ab Januar – zähle ab März!"],
				["~der zehnte Monat (*decimus*)", "Der zehnte Monat ab März ist der *December* (zu *decem*), nicht der *November*."],
			],
			"Zählt man ab März (*prīmus*), war der *November* (zu *novem* = 9) der neunte Monat (*nōnus*).",
		),
	],
	again: "Zahlen noch einmal lesen",
	jobs: [
		"Übersetze den Satz mit den drei Zahlen. Warum ändern sich zwei davon nicht?",
		"Warum heißt der zehnte Monat Oktober? Erkläre es mit der römischen Jahreszählung.",
	],
	starts: ["Drei Jungen, …", "*Quattuor* bleibt gleich, weil …", "Das römische Jahr begann …"],
	card: ["Rōma septem collēs habet.", "Rom hat sieben Hügel."],
};

export const PANTHEON: StudioLesson[] = [firstTwo, third, fourthFifth, match, pronouns, numerals];
