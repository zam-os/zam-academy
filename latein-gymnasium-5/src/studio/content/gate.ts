// First site, the city gate: sound, meaning, word families, word building,
// famous sayings and what has become of Latin words in other languages.
import {
	petere,
	prefixes,
	SHORTCUT_SPOTS,
	shortcuts,
	stress,
	travels,
	wordTree,
} from "../scenes/gate";
import type { StudioLesson } from "../types";
import { c, choice, mark, mixer, place, stones, tap, tune, type } from "./make";

const sound: StudioLesson = {
	id: "l5-aussprache-betonung",
	topic: "Laute und Betonung",
	picture: stress,
	explore: {
		kind: "choose",
		options: [
			{ text: "fēmina", say: "*FĒ-mi-na*: Das i in der Mitte ist kurz. Der Ton springt nach vorn." },
			{ text: "amīcus", say: "*a-MĪ-cus*: Das ī ist lang. Der Ton bleibt auf der vorletzten Silbe." },
			{ text: "magister", say: "*ma-GIS-ter*: Hinter dem i stehen zwei Konsonanten. Das reicht für den Ton." },
			{ text: "dēfēnsor", say: "*dē-FĒN-sor*: langes ē und dahinter zwei Konsonanten. Der Ton bleibt." },
		],
	},
	finalLook: "2",
	hook: "Lucia klatscht Wörter. Tipp sie an: Auf welchem Stein landet der Ton?",
	found: "Die vorletzte Silbe entscheidet. Ist sie schwer, trägt sie den Ton. Ist sie leicht, springt er nach vorn.",
	pieces: [
		{
			kind: "text",
			title: "Jeder Buchstabe klingt",
			look: "0",
			text: "Es gibt keine stummen Buchstaben. *C* klingt immer wie k, *v* wie das deutsche w und *qu* wie kw.",
			chips: [[c("nom", "Cicerō", "Kikero"), c("acc", "vīlla", "Willa"), c("gen", "aqua", "Akwa")]],
		},
		{
			kind: "text",
			title: "Schau auf die vorletzte Silbe",
			look: "3",
			text: "Sie ist schwer, wenn ihr Vokal lang ist oder zwei Konsonanten folgen. Dann trägt sie den Ton, sonst die Silbe davor.",
		},
		{
			kind: "text",
			title: "Nur zwei Silben?",
			look: "4",
			text: "Dann ist es einfach: Der Ton liegt immer auf der ersten.",
			chips: [[c("verb", "RŌ-ma"), c("verb", "PA-ter"), c("verb", "PU-er")]],
		},
		{
			kind: "recite",
			title: "Lies laut",
			text: "Lies den Text laut. Klopfe bei jedem langen Wort die betonte Silbe mit.",
		},
	],
	rounds: [
		place(
			"boxes",
			"Wo liegt der Ton?",
			"Leg jedes Wort zu seiner betonten Silbe.",
			[
				["pen", "vorletzte Silbe", "verb"],
				["ante", "drittletzte Silbe", "nom"],
			],
			[
				["a-mī-cus", "pen", "Das ī ist lang. Also ist die vorletzte Silbe schwer."],
				["se-nā-tor", "pen", "Das ā ist lang. Der Ton bleibt darauf."],
				["fe-nes-tra", "pen", "Hinter dem e stehen s und t, zwei Konsonanten."],
				["do-mi-nus", "ante", "Das i ist kurz, dahinter steht nur ein n."],
				["ta-bu-la", "ante", "Das u ist kurz, dahinter steht nur ein l."],
				["fā-bu-la", "ante", "Schau nur auf *bu*: kurz und offen."],
			],
			"Du findest den Ton sicher.",
		),
		mixer(
			"So klang es in Rom",
			"Wähle, wie das Wort klassisch klingt.",
			null,
			[
				["*Cicerō:*", [
					["~Kikero", "*C* klingt immer wie k.", true],
					["~Zizero", "So klingt es auf Deutsch. In Rom klang c wie k."],
				]],
				["*vīnum:*", [
					["~winum", "*V* klingt wie das deutsche w.", true],
					["~finum", "*V* ist kein f. Denk an das Wort „Wein“."],
				]],
				["*aqua:*", [
					["~akwa", "*Qu* klingt wie kw.", true],
					["~aka", "Das u hinter q hörst du als w."],
				]],
				["*Caesar:*", [
					["~Kaesar", "Wieder k. Daher kommt unser Wort „Kaiser“.", true],
					["~Zäsar", "Das c bleibt ein k, auch vor *ae*."],
				]],
			],
			"Jetzt würde dich ein Römer verstehen.",
		),
		tune(
			"Die Tonmaschine",
			"Baue die vorletzte Silbe und prüfe.",
			[
				{ id: "v", label: "Vokal der vorletzten Silbe", stops: ["~kurz", "~lang"] },
				{ id: "k", label: "Dahinter", stops: ["~ein Konsonant", "~zwei Konsonanten"] },
			],
			[1, 1],
			([v, k]) =>
				v || k
					? "Schwere Silbe: Der Ton bleibt auf der vorletzten."
					: "Leichte Silbe: Der Ton springt auf die drittletzte.",
			[
				["Der Ton soll nach vorn springen.", ([v, k]) => !v && !k, "Die vorletzte Silbe muss dafür leicht sein: kurz und offen."],
				["Der Vokal ist kurz, trotzdem bleibt der Ton.", ([v, k]) => !v && k === 1, "Dann müssen zwei Konsonanten helfen, wie bei *magister*."],
				["Der Ton bleibt allein wegen des langen Vokals.", ([v, k]) => v === 1 && !k, "Langer Vokal, aber nur ein Konsonant, wie bei *amīcus*."],
			],
			"Du kennst alle Fälle der Regel.",
			{ look: ([v, k]) => String(1 + v + 2 * k) },
		),
	],
	tips: [
		"Prüfe *mi*: Ist das i lang? Folgen zwei Konsonanten?",
		"Schau auf den Strich über dem i.",
		"Das u ist kurz. Also geht es eine Silbe weiter nach vorn.",
	],
	slips: [
		"Ob ein a dahinter steht, ist egal. Entscheidend ist, ob *mi* lang oder kurz ist.",
		"Auf die letzte Silbe fällt der Ton bei längeren Wörtern nie.",
	],
	transfer: [
		tap("t1", "Tipp die betonte Silbe an: *imperātor*.", ["im", "pe", "rā", "tor"], [2], "Das ā der vorletzten Silbe ist lang."),
		choice(
			"t2",
			"Warum wird *fenestra* auf *nes* betont?",
			"~Hinter dem kurzen e stehen zwei Konsonanten.",
			[
				["~Das e in der Mitte ist lang.", "Über dem e fehlt der Strich. Es ist kurz."],
				["~Lange Wörter betont man immer in der Mitte.", "*Fēmina* ist auch dreisilbig und klingt anders."],
			],
			"*S* und *t* machen die Silbe schwer.",
		),
		tap("t3", "Tipp die betonte Silbe an: *gladiātor*.", ["gla", "di", "ā", "tor"], [2], "Das ā ist lang und steht in der vorletzten Silbe."),
		choice(
			"t4",
			"Welches Wort wird vorn betont?",
			"populus",
			[
				["Augustus", "Hinter dem u stehen s und t."],
				["Rōmānus", "Das ā ist lang."],
			],
			"*PO-pu-lus*: Das zweite u ist kurz, dahinter steht nur ein l.",
		),
	],
	again: "Text noch einmal lesen",
	jobs: [
		"Erkläre in drei Sätzen, wie du bei *amīcus* und *dominus* den Ton findest.",
		"Begründe den Ton von *fenestra*, *imperātor* und *gladiātor*. Wie klingen *Cicerō* und *vīlla*?",
	],
	starts: ["Bei *amīcus* schaue ich auf …", "Die vorletzte Silbe ist …", "Bei *dominus* springt der Ton …"],
	card: ["Salvē, amīce!", "Sei gegrüßt, Freund!"],
};

const meaning: StudioLesson = {
	id: "l5-grundwortschatz-lernen",
	topic: "Vokabeln im Zusammenhang",
	picture: petere,
	explore: {
		kind: "choose",
		options: [
			{ text: "hostem", say: "*Hostem* heißt „den Feind“. Hier passt: Der Soldat greift ihn an." },
			{ text: "īnsulam", say: "*Īnsulam* heißt „die Insel“. Hier passt: Der Seemann steuert sie an." },
			{ text: "auxilium", say: "*Auxilium* heißt „Hilfe“. Hier passt: Das Mädchen bittet darum." },
		],
	},
	finalLook: "2",
	hook: "Dreimal dasselbe Wort: *petit*. Tipp an, was dazukommt. Was tut der Mensch?",
	found: "*Petit* bleibt gleich, die Übersetzung nicht. Das Objekt verrät dir, was gemeint ist.",
	pieces: [
		{
			kind: "text",
			title: "Ein Wort, viele Aufgaben",
			look: "1",
			text: "*Petere* heißt „hinwollen“: angreifen, aufsuchen oder bitten um. Frag immer: Wer? Und wen oder was?",
			chips: [[c("acc", "hostem", "greift an"), c("acc", "īnsulam", "steuert an"), c("acc", "auxilium", "bittet um")]],
		},
		{
			kind: "text",
			title: "Nomen: immer zu dritt",
			look: "3",
			text: "Lerne den Nominativ, den Genitiv und das Geschlecht. Der Genitiv zeigt dir den Wortstamm.",
			chips: [[c("nom", "senātor"), c("gen", "senātōris"), c("plain", "m."), c("plain", "~Senator")]],
		},
		{
			kind: "text",
			title: "Verben: mit Stammformen",
			look: "0",
			text: "Die dritte Form gehört zum Perfekt. Lerne sie von Anfang an mit.",
			chips: [[c("verb", "vocāre"), c("verb", "vocō"), c("verb", "vocāvī"), c("plain", "~rufen")]],
		},
	],
	rounds: [
		place(
			"boxes",
			"Was heißt petere hier?",
			"Lies das Objekt und leg den Satz ab.",
			[
				["angr", "greift an", "verb"],
				["auf", "steuert an, sucht auf", "stem"],
				["bitt", "bittet um", "dat"],
			],
			[
				["Mīles hostem petit.", "angr", "*Hostis* ist der Feind."],
				["Leō gladiātōrem petit.", "angr", "Ein Löwe bittet niemanden."],
				["Nauta īnsulam petit.", "auf", "Eine Insel ist ein Ziel."],
				["Mercātor forum petit.", "auf", "Das Forum ist ein Ort."],
				["Cīvis auxilium petit.", "bitt", "*Auxilium* heißt „Hilfe“. Die wünscht man sich."],
				["Senātor pācem petit.", "bitt", "*Pāx* ist der Frieden, also etwas Gutes."],
			],
			"Das Objekt hat dich jedes Mal geführt.",
		),
		mixer(
			"Vokabelkarten füllen",
			"Welche Form gehört in die Lücke?",
			null,
			[
				["*senātor,*", [
					["senātōris", "Das ist der Genitiv: „des Senators“.", true],
					["senātōrem", "Das ist der Akkusativ. Auf die Karte gehört der Genitiv."],
				], "m. = Senator"],
				["*templum,*", [
					["templī", "Der Genitiv eines Neutrums auf *-um* endet auf *-ī*.", true],
					["templae", "*-ae* gehört zu Wörtern auf *-a*."],
				], "n. = Tempel"],
				["*bonus, bona,*", [
					["bonum", "Männlich, weiblich, sächlich: drei Endungen.", true],
					["bonīs", "Das ist ein Plural. Gesucht ist die sächliche Form."],
				], "= gut"],
				["*vocāre, vocō,*", [
					["vocāvī", "„Ich habe gerufen“: Das ist die Perfektform.", true],
					["vocābō", "„Ich werde rufen“ ist Futur, keine Stammform."],
				], "= rufen"],
			],
			"Vier Karten, die dir später wirklich helfen.",
		),
		place(
			"rows",
			"Und jetzt agere",
			"Auch *agere* wechselt. Leg den Satz zur passenden Übersetzung.",
			[
				["tut", "Er tut viel.", "verb"],
				["treibt", "Er treibt Pferde an.", "verb"],
				["lebt", "Er führt ein gutes Leben.", "verb"],
				["redet", "Er verhandelt über den Frieden.", "verb"],
			],
			[
				["Multa agit.", "tut", "*Multa* heißt „vieles“."],
				["Equōs agit.", "treibt", "*Equī* sind Pferde."],
				["Vītam bonam agit.", "lebt", "*Vīta* ist das Leben."],
				["Dē pāce agit.", "redet", "*Dē pāce* heißt „über den Frieden“."],
			],
			"Ein Verb, vier gute deutsche Sätze.",
		),
	],
	tips: [
		"*Pāx* ist etwas Gutes. Was tut man, um es zu bekommen?",
		"Du brauchst den Stamm *rēg-* und die Endung *-is*.",
		"*Hostis* ist der Feind. Was tut ein Soldat mit ihm?",
	],
	slips: [
		"Frieden ist kein Gegner. Kampf passt nur zu einem Feind.",
		"Von einem Verkauf steht da nichts. *Petere* heißt nie „verkaufen“.",
	],
	transfer: [
		choice(
			"t1",
			"*Puer silvam petit.* Welche Übersetzung passt?",
			"~Der Junge läuft in den Wald.",
			[
				["~Der Junge bittet um einen Wald.", "Ein Wald ist ein Ort, also ein Ziel."],
				["~Der Junge greift den Wald an.", "Ein Wald ist kein Gegner."],
			],
			"Bei Orten heißt *petere* „aufsuchen“ oder „hingehen“.",
		),
		type("t2", "*Servus aquam petit.* Der Sklave ___ Wasser. (ein Verb: Er macht sich auf den Weg und bringt es.)", ["holt"], "„Holt“ ist hier gutes Deutsch für *petit*."),
		tap("t3", "Welches Wort verrät dir, was *petit* bedeutet?", ["Rōmānus", "cum amīcīs", "urbem", "petit."], [2], "Das Objekt *urbem* („die Stadt“) entscheidet."),
		choice(
			"t4",
			"Warum steht *rēgis* auf der Vokabelkarte von *rēx*?",
			"~Der Genitiv zeigt den Stamm *rēg-*.",
			[
				["~*Rēgis* ist die Mehrzahl.", "Die Mehrzahl heißt *rēgēs*."],
				["~*Rēgis* ist das deutsche Wort.", "Das deutsche Wort ist „König“."],
			],
			"Mit dem Stamm bildest du alle anderen Formen.",
		),
	],
	again: "Beispielsätze noch einmal lesen",
	jobs: [
		"Schreib eine Lernkarte für *corpus*. Zeig dann an zwei Sätzen, dass *agere* wechselt.",
		"Warum reicht „petere = bitten“ nicht? Nenne drei Beispiele: Ort, Sache, Feind.",
	],
	starts: ["*corpus*, …, n. = …", "Im ersten Satz heißt *agere* …", "Das Objekt zeigt, dass …"],
	card: ["Nauta īnsulam petit.", "Der Seemann steuert die Insel an."],
};

const families: StudioLesson = {
	id: "l5-wortarten-wortfelder",
	topic: "Wortfamilie und Wortfeld",
	picture: wordTree,
	explore: {
		kind: "beats",
		calls: ["Gießen", "Weiter gießen", "Noch mehr", "Ganz hinauf"],
		captions: [
			"Die Wurzel heißt *am-*. Darin steckt „lieben“.",
			"*Amāre* heißt „lieben“. Das erste Wort ist da.",
			"*Amīcus* ist der Freund: jemand, den du gern hast.",
			"*Amīcitia* ist die Freundschaft.",
			"*Inimīcus* ist der Feind: *in-* heißt „nicht“, also kein Freund.",
		],
	},
	finalLook: "4",
	hook: "Aus einer Wurzel wächst ein ganzer Baum. Hilf Lucia beim Gießen!",
	found: "Vier Wörter, eine Wurzel: Das ist eine Wortfamilie. Kennst du eins, ahnst du die anderen.",
	pieces: [
		{
			kind: "text",
			title: "Familie oder Feld?",
			look: "3",
			text: "Eine Wortfamilie teilt den Stamm. Ein Wortfeld teilt nur das Thema.",
			chips: [
				[c("stem", "amāre", "Familie"), c("stem", "amīcus"), c("stem", "amīcitia")],
				[c("verb", "bellum", "Feld Krieg"), c("verb", "gladius"), c("verb", "pugnāre")],
			],
		},
		{
			kind: "text",
			title: "Wörter, die sich verändern",
			look: "1",
			text: "Nomen, Adjektive und Pronomen bekommen Fälle. Verben bekommen Personen und Zeiten.",
			chips: [[c("nom", "forum", "Nomen"), c("gen", "magnus", "Adjektiv"), c("verb", "clāmāre", "Verb")]],
		},
		{
			kind: "text",
			title: "Wörter, die immer gleich bleiben",
			look: "0",
			text: "Adverbien, Präpositionen und Bindewörter verändern sich nie.",
			chips: [[c("plain", "hodiē", "heute"), c("plain", "ad", "zu"), c("plain", "sed", "aber")]],
		},
	],
	rounds: [
		place(
			"boxes",
			"Familie oder Feld?",
			"Welche Wörter teilen die Wurzel, welche nur das Thema?",
			[
				["fam", "Familie *am-*", "stem"],
				["feld", "Feld „Krieg und Frieden“", "verb"],
			],
			[
				["amāre", "fam", "Such vorn die Wurzel *am-*."],
				["amīca", "fam", "Die Freundin gehört zu *amāre*."],
				["amīcitia", "fam", "Auch die Freundschaft beginnt mit *am-*."],
				["bellum", "feld", "*Bellum* ist der Krieg."],
				["pāx", "feld", "*Pāx* ist der Frieden. Der Stamm ist ein anderer."],
				["gladius", "feld", "*Gladius* ist das Schwert."],
			],
			"Stamm oder Thema: Du kennst den Unterschied.",
		),
		place(
			"boxes",
			"Drei Regale",
			"Ordne die Wörter nach ihrer Wortart.",
			[
				["nom", "Nomen", "nom"],
				["verb", "Verb", "verb"],
				["fix", "ändert sich nie", "plain"],
			],
			[
				["forum", "nom", "*Forum* ist ein Ort, also ein Nomen."],
				["lēx", "nom", "*Lēx* heißt „das Gesetz“."],
				["clāmāre", "verb", "*-āre* ist die Endung eines Infinitivs: „rufen“."],
				["audīre", "verb", "*Audīre* heißt „hören“."],
				["sed", "fix", "*Sed* heißt „aber“. Es hat keine Endungen."],
				["ad", "fix", "*Ad* ist eine Präposition: „zu, an“."],
			],
			"Die Wortart sagt dir, welche Endungen möglich sind.",
		),
		mark(
			"notes",
			"Die Königsfamilie",
			"Finde alle Wörter mit dem Stamm *rēg-* („lenken, König“).",
			[
				["rēgīna", "Die Königin gehört dazu.", true],
				["rēs", "*Rēs* heißt „Sache“. Der Stamm ist *r-*, nicht *rēg-*."],
				["rēgnum", "Das Königreich gehört dazu.", true],
				["rīdēre", "*Rīdēre* heißt „lachen“. Es fängt nur ähnlich an."],
				["rēgius", "Das Adjektiv „königlich“ gehört dazu.", true],
				["rosa", "Eine Blume hat mit dem König nichts zu tun."],
				["rēgēs", "Das sind mehrere Könige.", true],
			],
			"Eine echte Königsfamilie!",
		),
	],
	tips: [
		"Denk an den Baum: Was haben alle seine Wörter gemeinsam?",
		"Drei davon liegen auf deinem Schreibtisch. Eins ist eine Waffe.",
		"Der Baum hat es dir gezeigt: *amīc-* und dann *-itia*.",
	],
	slips: [
		"Mit der Wortart hat das nichts zu tun. *Amāre* ist ein Verb, *amīcus* ein Nomen.",
		"Es sind zwei verschiedene Ideen: gleicher Stamm oder gleiches Thema.",
	],
	transfer: [
		choice(
			"t1",
			"*Clāmāre* heißt „rufen“. Was ist wohl *clāmor*?",
			"~das Geschrei",
			[
				["~das Schwert", "Achte auf den Stamm *clām-*."],
				["~der Freund", "Das wäre *amīcus*."],
			],
			"Gleicher Stamm, verwandte Bedeutung.",
		),
		tap("t2", "Welches Wort ist unveränderlich?", ["Senātor", "in Cūriā", "saepe", "clāmat."], [2], "*Saepe* heißt „oft“ und ist ein Adverb."),
		choice(
			"t3",
			"Welche Reihe ist ein Wortfeld?",
			"pater, māter, frāter",
			[
				["amāre, amīcus, amīcitia", "Diese Wörter teilen den Stamm. Das ist eine Familie."],
				["rēx, rēgīna, rēgnum", "Auch hier steckt überall *rēg-* drin."],
			],
			"Alle drei gehören zum Thema Familie, haben aber verschiedene Stämme.",
		),
		type("t4", "*Labōrāre* heißt „arbeiten“. *Labor* heißt „die ___“.", ["Arbeit"], "Beide Wörter haben den Stamm *labōr-*."),
	],
	again: "Beispiele noch einmal lesen",
	jobs: [
		"Ordne *clāmāre, clāmor, sed, forum, lēx* nach Wortart. Welche zwei sind verwandt?",
		"Zeichne ein Netz zum Forum: fünf Wörter aus drei Wortarten. Wozu hilft es dir?",
	],
	starts: ["*Clāmāre* ist ein …", "Verwandt sind …, weil …", "*Sed* verändert sich nie, also …"],
	card: ["Amīcitia bona est.", "Freundschaft ist gut."],
};

const building: StudioLesson = {
	id: "l5-wortbildung-kontext",
	topic: "Vorsilben und Nachsilben",
	picture: prefixes,
	explore: {
		kind: "choose",
		options: [
			{ text: "importāre", say: "*In-* heißt „hinein“. Vor p wird daraus *im-*: hineintragen." },
			{ text: "exportāre", say: "*Ex-* heißt „heraus“: hinaustragen. Daher kommt „exportieren“." },
			{ text: "reportāre", say: "*Re-* heißt „zurück“: zurücktragen." },
			{ text: "apportāre", say: "*Ad-* heißt „herbei“. Vor p wird daraus *ap-*: herbeitragen." },
		],
	},
	finalLook: "1",
	hook: "Marcus trägt eine Kiste: *portāre*. Tipp eine Vorsilbe an. Wohin geht er?",
	found: "Die Vorsilbe gibt die Richtung an, der Stamm bleibt gleich. So verstehst du Wörter, die du nie gelernt hast.",
	pieces: [
		{
			kind: "text",
			title: "Vorsilben zeigen die Richtung",
			look: "3",
			text: "Vor Verben heißt *in-* „hinein“. Vor Adjektiven heißt es oft „un-“.",
			chips: [
				[c("verb", "re-", "zurück"), c("verb", "ex-, ē-", "heraus"), c("verb", "prō-", "nach vorn")],
				[c("verb", "in-", "un-"), c("stem", "iūstus", "gerecht")],
			],
		},
		{
			kind: "text",
			title: "Nachsilben verraten die Art",
			look: "2",
			text: "*-tor* ist ein Mensch, der etwas tut. *-tās* ist eine Eigenschaft, *-tiō* ein Vorgang, *-ōsus* heißt „reich an“.",
			chips: [[c("stem", "imperā"), c("nom", "tor", "Mensch")], [c("stem", "līber"), c("gen", "tās", "Eigenschaft")]],
		},
		{
			kind: "text",
			title: "Dann hilft der Satz",
			look: "4",
			text: "Zerlege das Wort, rate die Bedeutung und prüfe, ob sie in den Satz passt.",
		},
	],
	rounds: [
		stones(
			"Nachsilben rasten ein",
			"Welche Nachsilbe macht das gesuchte Wort daraus?",
			[
				["Feldherr", "imperā", "tor", "ein Mensch, der etwas tut", "nom", "Gesucht ist ein Mensch. Welche Nachsilbe macht Menschen?"],
				["Freiheit", "līber", "tās", "eine Eigenschaft", "gen", "Freiheit ist eine Eigenschaft."],
				["Schifffahrt", "nāvigā", "tiō", "ein Vorgang", "dat", "Eine Fahrt ist ein Vorgang."],
				["gefährlich", "perīcul", "ōsus", "reich an Gefahr", "acc", "Das Wort heißt „reich an Gefahr“."],
			],
			"Vier Wörter gebaut wie ein Steinmetz.",
		),
		place(
			"rows",
			"Vorsilben mit Richtung",
			"Leg das Verb zu seiner Bedeutung.",
			[
				["zur", "zurückrufen", "verb"],
				["her", "herbeirufen", "verb"],
				["vor", "vorrücken", "verb"],
				["hin", "hinausgehen", "verb"],
			],
			[
				["revocāre", "zur", "*Re-* heißt „zurück“."],
				["advocāre", "her", "*Ad-* heißt „herbei“. *Vocāre* heißt „rufen“."],
				["prōcēdere", "vor", "*Prō-* heißt „nach vorn“. *Cēdere* heißt „gehen“."],
				["excēdere", "hin", "*Ex-* heißt „heraus“."],
			],
			"Vorsilbe plus Stamm: Schon steht die Bedeutung da.",
		),
		mixer(
			"Das Gegenteil",
			"Verneine das Adjektiv mit der richtigen Vorsilbe.",
			null,
			[
				["*iūstus* (gerecht), ungerecht:", [
					["iniūstus", "*In-* heißt hier „un-“.", true],
					["reiūstus", "*Re-* heißt „zurück“ und verneint nicht."],
				]],
				["*ūtilis* (nützlich), nutzlos:", [
					["inūtilis", "Genau: *in-* und *ūtilis*.", true],
					["exūtilis", "*Ex-* heißt „heraus“."],
				]],
				["*mortālis* (sterblich), unsterblich:", [
					["immortālis", "Vor m wird *in-* zu *im-*.", true],
					["admortālis", "*Ad-* heißt „herbei“."],
				]],
			],
			"*In-* vor Adjektiven ist wie das deutsche „un-“.",
		),
	],
	tips: [
		"Die Nachsilbe *-sor* arbeitet wie *-tor*. Was bezeichnet sie?",
		"Wer etwas aus Versehen wegschickt, der … es.",
		"Vor Adjektiven heißt *in-* oft „un-“.",
	],
	slips: [
		"Der Vorgang würde auf *-iō* enden. Schau dir die Nachsilbe genau an.",
		"Das *dē-* gehört schon zum Verb. Es verneint hier nichts.",
	],
	transfer: [
		choice(
			"t1",
			"*Narrāre* heißt „erzählen“. Wer ist der *nārrātor*?",
			"~der Erzähler",
			[
				["~die Erzählung", "Das wäre *nārrātiō* mit *-tiō*."],
				["~unerzählt", "Da fehlt die Vorsilbe *in-*."],
			],
			"*-tor* bezeichnet einen Menschen, der etwas tut.",
		),
		type("t2", "*Celer* heißt „schnell“. Was heißt *celeritās*? (ein deutsches Nomen)", ["Schnelligkeit", "die Schnelligkeit", "Geschwindigkeit", "die Geschwindigkeit"], "*-tās* macht aus dem Adjektiv eine Eigenschaft."),
		tap("t3", "Wo steckt in *revocāvit* die Richtung?", ["re", "vocā", "vit"], [0], "*Re-* heißt „zurück“: Er hat zurückgerufen."),
		choice(
			"t4",
			"*Studium* heißt „Eifer“. Was bedeutet *studiōsus*?",
			"~eifrig",
			[
				["~ohne Eifer", "*-ōsus* heißt „reich an“, nicht „ohne“."],
				["~der Lehrer", "Ein Mensch, der etwas tut, endet auf *-tor*."],
			],
			"Reich an Eifer, also eifrig.",
		),
	],
	again: "Bausteine noch einmal ansehen",
	jobs: [
		"Zerlege *prōcēdere, amīcitia, glōriōsus* und leite die Bedeutung ab.",
		"Erschließe *prūdentia* (zu *prūdēns*, klug) und *inūtilēs* (zu *ūtilis*, nützlich) im Satz.",
	],
	starts: ["*Prōcēdere* besteht aus …", "Die Nachsilbe … zeigt …", "Also bedeutet das Wort …"],
	card: ["Marcus aquam apportat.", "Marcus bringt Wasser herbei."],
};

const sayings: StudioLesson = {
	id: "l5-wendungen-sentenzen",
	topic: "Inschriften und Sprüche",
	picture: shortcuts,
	explore: {
		kind: "choose",
		options: [
			{ text: "S. P. Q. R.", say: "Das Zeichen des römischen Staates. Du findest es noch heute auf Gullydeckeln in Rom.", at: [...SHORTCUT_SPOTS[0]] },
			{ text: "A. D.", say: "*Annō Dominī* steht auf alten Häusern vor der Jahreszahl.", at: [...SHORTCUT_SPOTS[1]] },
			{ text: "P. S.", say: "*Post scrīptum* steht unter einem Brief, wenn dir noch etwas einfällt.", at: [...SHORTCUT_SPOTS[2]] },
			{ text: "etc.", say: "*Et cētera* beendet eine Aufzählung. Gesprochen wird es ganz.", at: [...SHORTCUT_SPOTS[3]] },
		],
	},
	finalLook: "1",
	hook: "Vier Rätsel aus Buchstaben. Tipp sie an! Welches kennst du schon?",
	found: "Vier Abkürzungen, vier lateinische Wendungen. Latein steht bis heute auf Mauern, in Briefen und auf Zetteln.",
	pieces: [
		{
			kind: "text",
			title: "Zuerst wörtlich, dann gut",
			look: "2",
			text: "Übersetze eine Wendung zuerst Wort für Wort. Such danach einen Satz, den man auf Deutsch wirklich sagt.",
			chips: [[c("verb", "cōnsilium capere"), c("plain", "~wörtlich: einen Plan ergreifen")]],
		},
		{
			kind: "text",
			title: "Nutze den Tag",
			look: "4",
			text: "Der Dichter Horaz schrieb *carpe diem*. Wörtlich heißt das „Pflücke den Tag“, gemeint ist „Nutze den Tag“.",
		},
		{
			kind: "text",
			title: "Ein umgedrehter Spruch",
			look: "3",
			text: "Seneca klagte: *Nōn vītae, sed scholae discimus.* Wir lernen für die Schule statt für das Leben. Heute dreht man den Satz um.",
		},
	],
	rounds: [
		place(
			"rows",
			"Abkürzungen auflösen",
			"Leg die lateinischen Wörter neben die Abkürzung.",
			[
				["etc", "etc.", "plain"],
				["ps", "P. S.", "plain"],
				["ad", "A. D.", "plain"],
				["rip", "R. I. P.", "plain"],
			],
			[
				["et cētera", "etc", "Es heißt „und so weiter“."],
				["post scrīptum", "ps", "*Post* heißt „nach“. Es ist ein Nachtrag."],
				["annō Dominī", "ad", "Es steht vor einer Jahreszahl."],
				["requiēscat in pāce", "rip", "Es steht auf Grabsteinen: „Er oder sie ruhe in Frieden.“"],
			],
			"Alle vier entziffert.",
		),
		mixer(
			"Gutes Deutsch",
			"Wähle, was man auf Deutsch wirklich sagt.",
			null,
			[
				["*grātiās agere:*", [
					["~danken", "Kurz und richtig.", true],
					["~Dank treiben", "So klingt es Wort für Wort. Das sagt niemand."],
				]],
				["*ad rem:*", [
					["~Zur Sache!", "Komm auf den Punkt!", true],
					["~An das Ding!", "Zu wörtlich. *Rēs* ist hier das Thema."],
				]],
				["*Errāre hūmānum est:*", [
					["~Irren ist menschlich.", "Das Sprichwort gibt es auch auf Deutsch.", true],
					["~Der Mensch läuft herum.", "*Errāre* heißt hier „sich irren“."],
				]],
				["*Carpe diem!*", [
					["~Nutze den Tag!", "Das ist der gemeinte Sinn.", true],
					["~Zähle die Tage!", "Vom Zählen ist keine Rede."],
				]],
			],
			"So klingt es nicht mehr nach Wörterbuch.",
		),
		place(
			"line",
			"Seneca oder Spruch?",
			"Setz *vītae* und *scholae* richtig ein.",
			[
				["a", "Seneca klagt über die Schule: *Nōn*", "dat"],
				["b", ", *sed*", "dat"],
				["c", "*discimus.* Heute hängt an der Wand: *Nōn*", "dat"],
				["d", ", *sed*", "dat"],
			],
			[
				["vītae", "a", "Seneca klagt: „nicht für das Leben“."],
				["scholae", "b", "„… sondern für die Schule“: So klagt er."],
				["scholae", "c", "Heute dreht man es um: „nicht für die Schule“."],
				["vītae", "d", "„… sondern für das Leben lernen wir.“"],
			],
			"Zwei Wörter vertauscht, und der Sinn dreht sich um.",
			{ tail: "*discimus.*", fresh: ["c"] },
		),
	],
	tips: [
		"Es geht um zwei Gruppen, die Rom gemeinsam regierten.",
		"„Nach“ und „das Geschriebene“: zwei Wörter.",
		"Auf Deutsch „ergreift“ man keinen Plan. Man … ihn.",
	],
	slips: [
		"Hier ist kein einzelner Mensch gemeint. Q. ist nur ein angehängtes „und“.",
		"Das ist erfunden. Eine Begrüßung meißelt niemand auf jedes Gebäude.",
	],
	transfer: [
		choice(
			"t1",
			"Auf einem Haus steht: *A. D. 1750*. Was erfährst du?",
			"~Das Jahr 1750 nach Christus",
			[
				["~Die Hausnummer 1750", "*Annō* heißt „im Jahr“."],
				["~Das Jahr 1750 vor Christus", "*Annō Dominī* zählt ab Christi Geburt."],
			],
			"Meist wurde das Haus in diesem Jahr gebaut.",
		),
		type("t2", "Schreib die Abkürzung für *et cētera*.", ["etc.", "etc"], "Sie steht am Ende einer Aufzählung."),
		tap("t3", "Welches Wort heißt „für das Leben“?", ["Nōn", "scholae,", "sed", "vītae", "discimus."], [3], "*Vītae* ist der Dativ von *vīta*."),
		choice(
			"t4",
			"Dein Freund redet lange um etwas herum. Was sagst du?",
			"Ad rem!",
			[
				["Carpe diem!", "Das heißt „Nutze den Tag!“."],
				["Requiēscat in pāce!", "Das steht auf Grabsteinen."],
			],
			"*Ad rem!* heißt „Zur Sache!“.",
		),
	],
	again: "Sprüche noch einmal lesen",
	jobs: [
		"Erkläre *Errāre hūmānum est* erst wörtlich, dann als deutsches Sprichwort.",
		"Erkläre *A. D.* und *S. P. Q. R.* auf der Inschrift. Löse auch *etc.* und *P. S.* auf.",
	],
	starts: ["Wörtlich heißt der Satz …", "Auf Deutsch sagt man …", "*A. D.* bedeutet …"],
	card: ["Carpe diem!", "Nutze den Tag!"],
};

const europe: StudioLesson = {
	id: "l5-europa-sprachen",
	topic: "Latein in Europa",
	picture: travels,
	explore: {
		kind: "choose",
		options: [
			{ text: "porta", say: "Aus *porta* („Tor, Tür“) wurde auf Deutsch die Pforte." },
			{ text: "schola", say: "*Schola* erkennst du überall. Auch das englische school kommt daher." },
			{ text: "mūrus", say: "Die Germanen lernten Steinmauern von den Römern kennen und das Wort dazu." },
			{ text: "aqua", say: "Aquarium klingt noch ganz lateinisch. Es ist ein Fremdwort." },
		],
	},
	finalLook: "2",
	hook: "Schick ein lateinisches Wort auf die Reise. Erkennst du es in den Nachbarsprachen wieder?",
	found: "Italienisch, Spanisch und Französisch sind Töchter des Lateinischen. Das Deutsche hat sich viele Wörter geholt.",
	pieces: [
		{
			kind: "text",
			title: "Fünf Töchter",
			look: "4",
			text: "Italienisch, Französisch, Spanisch, Portugiesisch und Rumänisch sind aus gesprochenem Latein entstanden. Sie heißen romanische Sprachen.",
		},
		{
			kind: "text",
			title: "Lehnwort: ganz deutsch geworden",
			look: "3",
			text: "Manche Wörter sind schon so lange hier, dass man ihnen nichts mehr ansieht.",
			chips: [
				[c("stem", "mūrus"), c("nom", "~Mauer")],
				[c("stem", "fenestra"), c("nom", "~Fenster")],
				[c("stem", "vīnum"), c("nom", "~Wein")],
			],
		},
		{
			kind: "text",
			title: "Fremdwort: noch lateinisch",
			look: "1",
			text: "Andere behalten ihr lateinisches Kleid, zum Beispiel die Endung.",
			chips: [
				[c("stem", "aqua"), c("acc", "~Aquarium")],
				[c("stem", "audīre"), c("acc", "~Audienz")],
			],
		},
	],
	rounds: [
		place(
			"boxes",
			"Lehnwort oder Fremdwort?",
			"Sieht man dem Wort das Latein noch an?",
			[
				["lehn", "Lehnwort", "nom"],
				["fremd", "Fremdwort", "acc"],
			],
			[
				["~Fenster", "lehn", "Von *fenestra*, aber es klingt ganz deutsch."],
				["~Wein", "lehn", "Von *vīnum*, seit der Römerzeit im Deutschen."],
				["~Schule", "lehn", "Von *schola*, längst eingedeutscht."],
				["~Gladiator", "fremd", "*Gladiātor* sieht noch fast genauso aus."],
				["~Publikum", "fremd", "Die Endung *-um* verrät es."],
				["~Deklination", "fremd", "Die Endung kommt von *-tiō*."],
			],
			"Du siehst jetzt, wie alt ein Wort im Deutschen ist.",
		),
		place(
			"rows",
			"Latein im Englischen",
			"Welches lateinische Wort steckt dahinter?",
			[
				["lib", "library (Bücherei)", "stem"],
				["fam", "family (Familie)", "stem"],
				["cit", "city (Stadt)", "stem"],
				["voi", "voice (Stimme)", "stem"],
			],
			[
				["liber", "lib", "*Liber* ist das Buch."],
				["familia", "fam", "Der Anfang ist gleich geblieben."],
				["cīvitās", "cit", "*Cīvitās* ist die Bürgerschaft."],
				["vōx", "voi", "*Vōx* ist die Stimme."],
			],
			"Vier englische Wörter, die du nun halb kennst.",
		),
		mark(
			"notes",
			"Wer ist eine Tochter?",
			"Tipp die fünf romanischen Sprachen an.",
			[
				["~Italienisch", "Direkt aus dem Latein entstanden.", true],
				["~Deutsch", "Deutsch ist eine germanische Sprache mit lateinischen Gästen."],
				["~Spanisch", "*Agua, puerta, escuela*: eine Tochter.", true],
				["~Rumänisch", "Der Name erinnert sogar an Rom.", true],
				["~Englisch", "Es hat viele lateinische Wörter, ist aber germanisch."],
				["~Französisch", "Eine Tochter, die sich stark verändert hat.", true],
				["~Polnisch", "Das ist eine slawische Sprache."],
				["~Portugiesisch", "Eine nahe Verwandte des Spanischen.", true],
			],
			"Alle fünf Töchter gefunden.",
		),
	],
	tips: [
		"Welches der beiden Wörter sieht noch lateinisch aus?",
		"Darauf fahren heute Autos. Das Wort beginnt mit „Str…“.",
		"Das Publikum hört zu. Wie heißt „hören“?",
	],
	slips: [
		"Beide Wörter kommen aus dem Lateinischen. Mit Griechisch hat das nichts zu tun.",
		"Benutzen darfst du beide überall. Achte darauf, wie das Wort klingt und aussieht.",
	],
	transfer: [
		choice(
			"t1",
			"Spanisch *libro*, italienisch *libro*, französisch *livre*. Welches lateinische Wort steckt dahinter?",
			"liber",
			[
				["līber", "Mit langem ī heißt es „frei“."],
				["līberī", "Das sind die Kinder."],
			],
			"*Liber* ist das Buch.",
		),
		type("t2", "Welches deutsche Wort kommt von *tabula*? Man schreibt in der Klasse darauf.", ["Tafel", "die Tafel"], "Aus b wurde f, wie bei vielen alten Lehnwörtern."),
		choice(
			"t3",
			"Woran erkennst du, dass „Stadium“ ein Fremdwort ist?",
			"~an der Endung *-ium*",
			[
				["~an dem großen Anfangsbuchstaben", "Den haben alle deutschen Nomen."],
				["~an der Zahl der Silben", "Auch deutsche Wörter haben drei Silben."],
			],
			"Lateinische Endungen wie *-ium* sind typisch für Fremdwörter.",
		),
		tap("t4", "Welches Wort ist nicht mit *pater* verwandt?", ["~Vater", "~father", "~padre", "~Papier"], [3], "Papier kommt von *papȳrus*. Die anderen heißen alle „Vater“."),
	],
	again: "Wortreihen noch einmal lesen",
	jobs: [
		"Ordne Fenster, Aquarium, Wein, Publikum. Nenne jeweils das lateinische Wort.",
		"Erkläre an *aqua*, *porta* und *liber*, warum Latein bei anderen Sprachen hilft.",
	],
	starts: ["Lehnwörter sind …", "Das Wort … kommt von …", "Fremdwörter erkenne ich an …"],
	card: ["Lingua Latīna vīvit.", "Die lateinische Sprache lebt."],
};

export const GATE: StudioLesson[] = [sound, meaning, families, building, sayings, europe];
