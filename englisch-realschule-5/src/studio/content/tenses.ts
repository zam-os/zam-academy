// Fifth stop, York, second half: often or now, the past, modal verbs,
// questions, commands, the order of words and sounds.
import {
	askTheWay,
	climbing,
	commands,
	mouths,
	museum,
	nowOrOften,
	pastJumps,
	wordOrder,
} from "../scenes/york";
import type { StudioLesson } from "../types";
import {
	c,
	choice,
	mark,
	mixer,
	place,
	shunt,
	spell,
	talk,
	tap,
	type,
} from "./make";

const contrast: StudioLesson = {
	id: "e5-present-contrast",
	topic: "Oft oder gerade jetzt?",
	picture: nowOrOften,
	explore: {
		kind: "choose",
		options: [
			{ text: "~Owen, jeden Schultag", say: "Regelmäßig: *Owen usually wears his uniform.*" },
			{ text: "~Owen, heute", say: "Nur heute: *Today he is wearing a hoodie.*" },
			{ text: "~Zara, jeden Dienstag und Donnerstag", say: "Regelmäßig: *Zara practises the flute.*" },
			{ text: "~Zara, in diesem Moment", say: "Hör nur! *Zara is playing the flute.*" },
		],
	},
	finalLook: "2",
	hook: "Kalender oder Auge? Tipp dich durch und achte auf das Verb.",
	found: "Kalender heißt: Es passiert oft. Auge heißt: Es passiert jetzt.",
	pieces: [
		{
			kind: "text",
			title: "Der Kalender",
			text: "Was oft oder immer so ist, steht im *simple present*.",
			look: "1",
			chips: [[c("time", "every day"), c("time", "usually"), c("time", "on Mondays")]],
		},
		{
			kind: "text",
			title: "Das Auge",
			text: "Was du gerade siehst oder hörst, steht im *present progressive*.",
			look: "4",
			chips: [[c("time", "right now"), c("time", "at the moment"), c("time", "Look!")]],
		},
		{
			kind: "text",
			title: "Der Unterschied in einem Satz",
			text: "Mit *but today* triffst du beide Zeiten auf einmal.",
			chips: [
				[c("subject", "Ben"), c("time", "usually"), c("verb", "walks,")],
				[c("time", "but today"), c("subject", "he"), c("verb", "is taking"), c("object", "the bus.")],
			],
		},
		{
			kind: "text",
			title: "Mögen und wissen",
			text: "Diese Verben stehen fast nie mit *-ing*, auch nicht bei *now*.",
			chips: [[c("verb", "like"), c("verb", "love"), c("verb", "want"), c("verb", "know")]],
		},
	],
	rounds: [
		place(
			"boxes",
			"Signalwörter",
			"Kalender oder Auge?",
			[
				["often", "Kalender: oft", "subject"],
				["now", "Auge: jetzt", "verb"],
			],
			[
				["every Tuesday", "often", "Jeden Dienstag: Das wiederholt sich."],
				["always", "often", "*Always* heißt immer."],
				["on Mondays", "often", "Mit s am Ende: jeden Montag."],
				["Listen!", "now", "Du hörst es in diesem Moment."],
				["at the moment", "now", "Es geht um diesen Moment."],
				["right now", "now", "*Right now* heißt genau jetzt."],
			],
			"Die Signalwörter zeigen dir den Weg.",
		),
		mixer(
			"Heute ist alles anders",
			"Wähle die passende Zeit.",
			null,
			[
				["Owen usually", [
					["wears", "*Usually*: Das macht er regelmäßig.", true],
					["is wearing", "*Usually* gehört zum Kalender."],
				], "his uniform."],
				["Look! Today he", [
					["is wearing", "*Look!* und *today*: Du siehst es gerade.", true],
					["wears", "*Look!* zeigt auf etwas, das gerade passiert."],
				], "a hoodie."],
				["He", [
					["likes", "*Like* steht ohne *-ing*.", true],
					["is liking", "Mögen ist ein Zustand. Hier passt *-ing* nicht."],
				], "non-uniform days."],
			],
			"Drei Verben, drei gute Gründe.",
		),
		mark(
			"text",
			"Finde das Jetzt",
			"Tipp die drei Sätze an, die gerade in diesem Moment passieren.",
			[
				["Luna loves trees.", "Das ist immer so."],
				["Look! She is climbing up the apple tree.", "*Look!* und *is climbing*: jetzt.", true],
				["She sleeps in the kitchen every night.", "*Every night*: Das wiederholt sich."],
				["At the moment it is raining.", "*At the moment*: jetzt.", true],
				["She doesn’t like rain.", "Das ist immer so."],
				["Listen, she is calling us!", "*Listen* und *is calling*: jetzt.", true],
			],
			"Alles gefunden, was gerade passiert. Holt die Katze rein!",
		),
	],
	tips: [
		"*Usually* gehört zum Kalender, *today* zum Auge.",
		"*Listen!* gehört zum Auge: zwei Teile.",
		"*Every Tuesday* gehört zum Kalender. Zara ist *she*.",
		"*Like* steht ohne *-ing*. Verneine mit *doesn’t*.",
	],
	transfer: [
		type("t1", "Ergänze: *Be quiet! The baby ___ (sleep).*", ["is sleeping", "'s sleeping"], "Es passiert gerade: *is sleeping*."),
		type("t2", "Ergänze: *My mum ___ (drink) tea every morning.*", ["drinks"], "*Every morning* gehört zum Kalender: *drinks*."),
		choice(
			"t3",
			"Du rufst Leo an und fragst, was er in diesem Moment tut. Was sagst du?",
			"What are you doing?",
			[
				["What do you do?", "So fragst du nach dem, was er regelmäßig tut."],
				["What you doing?", "Da fehlt ein Teil."],
			],
			"In diesem Moment: *are you doing*.",
		),
		tap(
			"t4",
			"Ein Verb passt nicht. Tipp es an.",
			["I", "am knowing", "the answer", "now."],
			[1],
			"*Know* steht ohne *-ing*: *I know the answer.*",
		),
	],
	again: "Die Kontrast-Karten noch einmal lesen",
	jobs: [
		"Schreib zwei Satzpaare: Was tust du sonst, was tust du gerade?",
		"Beschreibe einen verrückten Schultag: *Usually … but today …*",
	],
	starts: ["I usually …", "but today I am …", "Look! …", "At the moment …"],
	card: "Leo usually sleeps on trains. Right now he is singing. Help!",
};

const was: StudioLesson = {
	id: "e5-simple-past-was-were",
	topic: "Gestern: was, were und -ed",
	picture: museum,
	explore: {
		kind: "choose",
		options: [
			{ text: "~Das Wetter", say: "*Was* ist die Vergangenheit von *is*." },
			{ text: "~Der Bus", say: "Aus *stop* wird *stopped*, mit doppeltem p." },
			{ text: "~Die Dinosaurier", say: "Mehrere: Hier heißt es *were*." },
			{ text: "~Der Rucksack", say: "Aus *carry* wird *carried*." },
		],
	},
	finalLook: "3",
	hook: "Letzten Donnerstag war die 7B im Museum. Schau dir die vier Bilder an.",
	found: "*Was*, *were* und die Endung *-ed* erzählen, was vorbei ist.",
	pieces: [
		{
			kind: "text",
			title: "was oder were?",
			text: "Zu *I*, *he*, *she*, *it* gehört *was*. Zu *you*, *we*, *they* gehört *were*.",
			chips: [
				[c("subject", "It"), c("helper", "was"), c("object", "cold.")],
				[c("subject", "They"), c("helper", "were"), c("object", "huge!")],
			],
		},
		{
			kind: "text",
			title: "Die Endung -ed",
			text: "Bei allen Personen gleich, kein s bei *he* und *she*.",
			chips: [[c("subject", "I"), c("verb", "walked."), c("subject", "She"), c("verb", "walked.")]],
		},
		{
			kind: "text",
			title: "Drei Schreibregeln",
			text: "Endet das Verb auf e, kommt nur ein d dazu. Aus Konsonant + y wird *-ied*. Nach kurzem Vokal wird verdoppelt.",
			chips: [[c("verb", "arrived"), c("verb", "tried"), c("verb", "stopped")]],
		},
		{
			kind: "text",
			title: "Fragen und verneinen",
			text: "Das geht wie bei *is* und *are*.",
			chips: [
				[c("helper", "Was"), c("subject", "the ticket"), c("object", "expensive?")],
				[c("object", "No,"), c("subject", "it"), c("helper", "wasn’t.")],
			],
		},
	],
	rounds: [
		place(
			"boxes",
			"was oder were?",
			"Ordne die Personen und Dinge zu.",
			[
				["was", "*was*", "subject"],
				["were", "*were*", "owner"],
			],
			[
				["I", "was", "*I* geht hier wie *he*."],
				["the weather", "was", "Das Wetter ist *it*."],
				["Maya", "was", "Maya ist *she*."],
				["we", "were", "*We* geht wie *they*."],
				["the dinosaurs", "were", "Das sind mehrere."],
				["you", "were", "*You* geht wie *they*."],
			],
			"Alle sind sicher in der Vergangenheit angekommen.",
		),
		place(
			"boxes",
			"Wie kommt -ed ans Verb?",
			"Sortiere nach der Schreibregel.",
			[
				["ed", "*-ed*", "subject"],
				["d", "nur *-d*", "time"],
				["ied", "*-y → -ied*", "owner"],
				["dbl", "verdoppeln", "verb"],
			],
			[
				["visit", "ed", "Das i am Ende ist unbetont. Nichts ändert sich."],
				["play", "ed", "Vor dem y steht ein Vokal. Das y bleibt."],
				["arrive", "d", "Das e ist schon da."],
				["try", "ied", "Vor dem y steht ein Konsonant."],
				["carry", "ied", "Vor dem y steht ein Konsonant."],
				["stop", "dbl", "Das o ist kurz und betont."],
			],
			"Sechs Verben, richtig in die Vergangenheit geschickt.",
		),
		mixer(
			"Dein Bericht vom Ausflug",
			"Alles ist schon vorbei. Wähle passend.",
			["1", "2", "3", "4"],
			[
				["Our bus", [
					["stopped", "Doppeltes p und *-ed*.", true],
					["stops", "Das klingt nach jedem Tag. Es war aber letzten Donnerstag."],
				], "at the museum."],
				["The dinosaurs", [
					["were", "Mehrere Dinosaurier: *were*.", true],
					["was", "Es sind mehrere."],
				], "huge."],
				["Callum", [
					["carried", "Aus y wird *-ied*.", true],
					["carryed", "Vor dem y steht ein Konsonant. Da ändert sich etwas."],
				], "the heavy bag."],
			],
			"Ein Bericht, fertig für die Schülerzeitung.",
		),
	],
	tips: [
		"Das Wetter ist *it*. Und *stop* hat einen kurzen Vokal.",
		"Es sind mehrere Dinosaurier.",
		"Aus dem y wird ein i, dann kommt *-ed*.",
		"Verneine *was* mit Apostroph.",
	],
	transfer: [
		type("t1", "Ergänze: *We ___ (plan) a party last week.*", ["planned"], "Kurzer Vokal, also doppeltes n: *planned*."),
		choice(
			"t2",
			"*Were you at home yesterday?* Welche Antwort passt?",
			"No, I wasn’t.",
			[
				["No, I weren’t.", "Zu *I* gehört eine andere Form."],
				["No, I’m not.", "Die Frage geht um gestern."],
			],
			"*Were you …?* – *I was* oder *I wasn’t*.",
		),
		tap(
			"t3",
			"Welches Zeitwort zeigt die Vergangenheit? Tipp es an.",
			["every week", "tomorrow", "two days ago", "right now"],
			[2],
			"*Ago* heißt vor: vor zwei Tagen.",
		),
		type("t4", "Ergänze: *The shops ___ closed on Sunday.* (*was* oder *were*)", ["were"], "Mehrere Läden: *were*."),
	],
	again: "Den Bericht vom Museum noch einmal lesen",
	jobs: [
		"Erzähl von einem Ausflug mit *was*, *were* und Verben auf *-ed*.",
		"Schreib ein Gespräch: *Were you …?* und *Was it …?* mit Antworten.",
	],
	starts: ["Last week we visited …", "The weather was …", "We walked …", "The … were huge."],
	card: "The dinosaurs were huge! I was a little scared. Leo was, too.",
};

const did: StudioLesson = {
	id: "e5-simple-past-irregular-did",
	topic: "went, saw, ate und das Wort did",
	picture: pastJumps,
	explore: {
		kind: "beats",
		calls: ["Verneine den Satz", "Mach eine Frage"],
		captions: [
			"Die Sanduhr springt auf *didn’t*. Aus *took* wird wieder *take*!",
			"Jetzt trägt *Did* die Sanduhr. *Take* bleibt, wie es ist.",
		],
	},
	finalLook: "1",
	hook: "Die goldene Sanduhr zeigt: vorbei. Es gibt nur eine. Wohin springt sie?",
	found: "*Did* trägt die Vergangenheit. Das Verb dahinter darf sich ausruhen.",
	pieces: [
		{
			kind: "text",
			title: "Eigene Formen",
			text: "Viele häufige Verben haben kein *-ed*. Lerne sie als Paar.",
			chips: [
				[c("verb", "go – went"), c("verb", "see – saw")],
				[c("verb", "eat – ate"), c("verb", "buy – bought")],
			],
		},
		{
			kind: "text",
			title: "Nicht",
			text: "Nach *didn’t* steht die Grundform. *Didn’t went* gibt es nicht!",
			chips: [[c("subject", "They"), c("helper", "didn’t"), c("verb", "go"), c("place", "to the zoo.")]],
		},
		{
			kind: "text",
			title: "Fragen",
			text: "*Did* steht vorn, auch bei *he* und *she*. Dann folgt die Grundform.",
			look: "2",
			chips: [[c("helper", "Did"), c("subject", "she"), c("verb", "see"), c("object", "the castle?")]],
		},
		{
			kind: "text",
			title: "Kurz antworten",
			text: "*Did* in der Frage, *did* in der Antwort.",
			chips: [[c("object", "Yes,"), c("subject", "she"), c("helper", "did.")], [c("object", "No,"), c("subject", "she"), c("helper", "didn’t.")]],
		},
	],
	rounds: [
		place(
			"rows",
			"Verben-Memo",
			"Leg die Vergangenheit zur Grundform.",
			[
				["go", "*go*", "verb"],
				["have", "*have*", "verb"],
				["buy", "*buy*", "verb"],
				["write", "*write*", "verb"],
				["take", "*take*", "verb"],
				["eat", "*eat*", "verb"],
			],
			[
				["went", "go", "Dieses Paar sieht ganz verschieden aus."],
				["had", "have", "Beide beginnen mit *ha-*."],
				["bought", "buy", "Beide beginnen mit b."],
				["wrote", "write", "Beide beginnen mit *wr-*."],
				["took", "take", "Beide beginnen mit t und enden auf k oder ke."],
				["ate", "eat", "Dieselben Buchstaben, neu gemischt."],
			],
			"Sechs Paare, die du ständig brauchst.",
		),
		place(
			"train",
			"Der Fragezug",
			"Baue die Frage: Was hast du auf dem Markt gegessen?",
			[
				["w1", "Fragewort", "time"],
				["w2", "Hilfswort", "helper"],
				["w3", "Wer?", "subject"],
				["w4", "Verb", "verb"],
				["w5", "Wo?", "place"],
			],
			[
				["What", "w1", "Das Fragewort zieht den Zug."],
				["did", "w2", "Hier sitzt die Sanduhr."],
				["you", "w3", "Nach dem Hilfswort kommt die Person."],
				["eat", "w4", "Nach *did* steht die Grundform."],
				["at the market?", "w5", "Der Ort steht hinten."],
				["ate", "", "Die Sanduhr sitzt schon auf *did*. Also nicht noch einmal Vergangenheit."],
			],
			"Der Fragezug rollt nach Cardiff.",
		),
		mixer(
			"Megans Samstag",
			"Achte auf die Sanduhr: Es gibt nur eine je Satz.",
			null,
			[
				["Megan", [
					["went", "*Went* trägt die Vergangenheit selbst.", true],
					["goed", "*Go* hat eine eigene Form."],
				], "to Cardiff by train."],
				["She didn’t", [
					["buy", "Nach *didn’t* steht die Grundform.", true],
					["bought", "Zwei Sanduhren sind eine zu viel."],
				], "any clothes."],
				["Did she", [
					["see", "Nach *did* steht die Grundform.", true],
					["saw", "*Did* trägt die Vergangenheit schon."],
				], "the castle?"],
			],
			"Jeder Satz hat genau eine Sanduhr.",
		),
	],
	tips: [
		"Nach *didn’t* und *did* steht die Grundform.",
		"Die Form endet auf *-ght*.",
		"Nach *didn’t* wird aus *took* wieder …",
		"Bei der Frage fehlt das Wort mit der Sanduhr.",
	],
	transfer: [
		type("t1", "Ergänze: *I ___ (see) a fox in our garden last night.*", ["saw"], "*See* wird zu *saw*."),
		tap(
			"t2",
			"Ein Wort ist falsch. Tipp es an.",
			["We", "didn’t", "found", "the key."],
			[2],
			"Nach *didn’t* steht *find*.",
		),
		choice(
			"t3",
			"Aus *He came home late* wird eine Frage. Welche stimmt?",
			"Did he come home late?",
			[
				["Did he came home late?", "Hier sind zwei Sanduhren im Satz."],
				["Came he home late?", "Ein Vollverb braucht *did* als Helfer."],
			],
			"*Did* + Person + Grundform.",
		),
		type("t4", "Antworte kurz: *Did you have fun?* – *Yes, we ___.*", ["did"], "*Did* in der Frage, *did* in der Antwort."),
	],
	again: "Megans Tagebuch noch einmal lesen",
	jobs: [
		"Erzähl von deinem Wochenende mit *went*, *saw*, *ate* und einem *didn’t*.",
		"Schreib ein Interview: *Did you …?* und *What did you …?*",
	],
	starts: ["Last Saturday I went …", "We saw …", "I didn’t …", "Then we ate …"],
	card: "We didn’t take a taxi. We walked, and I ate four Welsh cakes.",
};

const modals: StudioLesson = {
	id: "e5-modals-can-must-may",
	topic: "can, may, must in der Kletterhalle",
	picture: climbing,
	explore: {
		kind: "choose",
		options: [
			{ text: "can", say: "*I can climb!* Megan kann es." },
			{ text: "can’t", say: "*You can’t climb alone.* Das ist verboten." },
			{ text: "may", say: "*May I …?* So bittest du sehr höflich." },
			{ text: "must", say: "*You must wear a helmet.* Das ist Pflicht." },
		],
	},
	finalLook: "1",
	hook: "Megan will nach ganz oben. Welches Wort hilft ihr dabei? Probier alle vier.",
	found: "Vier kleine Wörter: können, nicht dürfen, höflich fragen, müssen.",
	pieces: [
		{
			kind: "text",
			title: "Können",
			text: "*Can* und *can’t* heute, *could* und *couldn’t* früher.",
			chips: [
				[c("subject", "She"), c("helper", "can"), c("verb", "swim.")],
				[c("time", "Last year"), c("subject", "I"), c("helper", "couldn’t"), c("verb", "swim.")],
			],
		},
		{
			kind: "text",
			title: "Höflich fragen",
			text: "*May I* bittet um Erlaubnis, *Could you* um Hilfe.",
			look: "3",
			chips: [[c("helper", "May"), c("subject", "I"), c("verb", "open"), c("object", "the window?")]],
		},
		{
			kind: "text",
			title: "Müssen",
			text: "*Must* sagt, was Pflicht ist.",
			chips: [[c("subject", "Every climber"), c("helper", "must"), c("verb", "wear"), c("object", "a helmet.")]],
		},
		{
			kind: "text",
			title: "Eine Regel für alle",
			text: "Kein s bei *he* und *she*, kein *to* dahinter, kein *do* in der Frage. *Cannot* schreibst du als ein Wort.",
			chips: [[c("subject", "He"), c("helper", "can"), c("verb", "climb.")], [c("helper", "Can"), c("subject", "he"), c("verb", "climb?")]],
		},
	],
	rounds: [
		place(
			"boxes",
			"Was meint der Satz?",
			"Können, höflich fragen oder müssen?",
			[
				["can", "können", "subject"],
				["ask", "höflich fragen", "time"],
				["must", "müssen", "verb"],
			],
			[
				["I can tie a knot.", "can", "Es geht um etwas, das jemand gelernt hat."],
				["Ben could swim at five.", "can", "Es geht um etwas, das jemand früher schon beherrschte."],
				["May I borrow a pen?", "ask", "Jemand bittet um Erlaubnis."],
				["Could you help me, please?", "ask", "*Please* verrät es: eine Bitte."],
				["You must be quiet.", "must", "Das ist eine feste Regel."],
				["We must wear helmets.", "must", "Das ist Pflicht."],
			],
			"Du hörst sofort, was gemeint ist.",
		),
		mixer(
			"Regeln an der Wand",
			"Wähle die richtige Form.",
			null,
			[
				["Megan", [
					["can climb", "Kein s, kein *to*.", true],
					["cans climb", "*Can* bekommt nie ein s."],
				], "very well."],
				["Every climber", [
					["must listen", "Nach *must* folgt die Grundform.", true],
					["must to listen", "Nach *must* steht kein *to*."],
				], "to Mr Evans."],
				["", [
					["Can you check", "*Can* steht vorn, ganz ohne *do*.", true],
					["Do you can check", "*Can* braucht keinen Helfer."],
				], "my rope?"],
			],
			"Die Regeln hängen. Jetzt darf geklettert werden!",
		),
		talk(
			"An der Ausleihe",
			"Du brauchst einen Helm. Bleib höflich!",
			"evans",
			"mia",
			[
				["Hello! How can I help you?", [
					["May I borrow a helmet, please?", "Sehr höflich gefragt.", true],
					["Give me a helmet!", "Das klingt wie ein Befehl."],
				]],
				["Of course. Can you climb?", [
					["Yes, I can. But I can’t tie the knot.", "Du sagst ehrlich, was du kannst.", true],
					["Yes, I do.", "Die Frage beginnt mit *can*."],
				]],
				["No problem. You must stay with a partner.", [
					["OK. My brother can help me.", "Regel verstanden!", true],
					["OK. I can climb alone.", "Hör noch einmal hin: *with a partner*."],
				]],
			],
			"Perfect! Have fun up there.",
			"Helm auf, Partner da, los geht’s!",
		),
	],
	tips: [
		"Es ist ein einziges Wort, und dahinter steht kein *to*.",
		"Es geht um früher, und du konntest es nicht.",
		"Ein höfliches Wort mit drei Buchstaben passt gut.",
		"Es ist Pflicht.",
	],
	transfer: [
		choice(
			"t1",
			"Auf dem Schild steht *You cannot swim here.* Was heißt das?",
			"~Schwimmen ist hier verboten.",
			[
				["~Du hast nicht schwimmen gelernt.", "Ein Schild kennt dich nicht. Es nennt eine Regel."],
				["~Du musst hier schwimmen.", "Das wäre *must*."],
			],
			"*Cannot* auf einem Schild ist ein Verbot.",
		),
		type("t2", "Ergänze: *When Grandma was young, she ___ run very fast.* (konnte)", ["could"], "*Could* ist die Vergangenheit von *can*."),
		tap(
			"t3",
			"Ein Wort ist zu viel. Tipp es an.",
			["You", "must", "to", "drink", "more water."],
			[2],
			"Nach *must* steht kein *to*.",
		),
		choice(
			"t4",
			"Du möchtest im Unterricht zur Toilette. Was sagst du?",
			"May I go to the toilet, please?",
			[
				["I must to the toilet go!", "Frag höflich und achte auf die Reihenfolge."],
				["Can you go to the toilet?", "So fragst du, ob die Lehrkraft gehen kann."],
			],
			"*May I …, please?* bittet um Erlaubnis.",
		),
	],
	again: "Die Regeln der Kletterhalle noch einmal lesen",
	jobs: [
		"Was kannst du? Was konntest du früher nicht? Was musst du jeden Tag?",
		"Schreib Regeln und Bitten für eine Kletterhalle oder ein Schwimmbad.",
	],
	starts: ["I can …", "When I was five, I couldn’t …", "Every day I must …", "May I …, please?"],
	card: "I can climb to the top! I couldn’t do it last week.",
};

const questions: StudioLesson = {
	id: "e5-questions-answers",
	topic: "Fragen bauen, kurz antworten",
	picture: askTheWay,
	explore: {
		kind: "beats",
		calls: ["Fragewort", "Hilfswort", "Person", "Verb"],
		captions: [
			"*Where* zieht den Zug. Es fragt nach dem Ort.",
			"*Does* ist der Helfer. Er trägt das s.",
			"Dann kommt die Person: *Callum*.",
			"Zuletzt die Grundform: *live*. Das Signal steht auf Grün!",
		],
	},
	finalLook: "4",
	hook: "Wo wohnt Callum? Häng vier Waggons an die Lok, dann fährt der Fragezug los.",
	found: "Fragewort, Helfer, Person, Verb: Diese Reihenfolge passt fast immer.",
	pieces: [
		{
			kind: "text",
			title: "Ist ein Helfer da?",
			text: "Steht im Satz schon *is*, *have* oder *can*? Dann fährt genau dieses Wort nach vorn.",
			chips: [[c("subject", "Owen"), c("helper", "can"), c("verb", "swim.")], [c("helper", "Can"), c("subject", "Owen"), c("verb", "swim?")]],
		},
		{
			kind: "text",
			title: "Kein Helfer da?",
			text: "Dann hol einen: *do* oder *does* für heute, *did* für früher.",
			chips: [
				[c("helper", "Do"), c("subject", "you"), c("verb", "play?")],
				[c("helper", "Did"), c("subject", "they"), c("verb", "win?")],
			],
		},
		{
			kind: "text",
			title: "Der Spiegel",
			text: "Die kurze Antwort wiederholt den Helfer aus der Frage.",
			chips: [
				[c("helper", "Does"), c("subject", "Ben"), c("verb", "walk?")],
				[c("object", "Yes,"), c("subject", "he"), c("helper", "does.")],
			],
		},
		{
			kind: "text",
			title: "Eine Ausnahme",
			text: "Fragt *who* oder *what* nach dem, der etwas tut? Dann brauchst du keinen Helfer.",
			chips: [[c("subject", "Who"), c("verb", "called"), c("object", "you?")]],
		},
	],
	rounds: [
		place(
			"rows",
			"Frage und Spiegel",
			"Welche Antwort gehört zur Frage?",
			[
				["q1", "*Is Mia here?*", "helper"],
				["q2", "*Has Mia got a pen?*", "helper"],
				["q3", "*Can Mia swim?*", "helper"],
				["q4", "*Does Mia walk?*", "helper"],
				["q5", "*Did Mia win?*", "helper"],
			],
			[
				["Yes, she is.", "q1", "Such denselben Helfer in der Frage: *is*."],
				["Yes, she has.", "q2", "Such denselben Helfer in der Frage: *has*."],
				["Yes, she can.", "q3", "Such denselben Helfer in der Frage: *can*."],
				["Yes, she does.", "q4", "Such denselben Helfer in der Frage: *does*."],
				["Yes, she did.", "q5", "Such denselben Helfer in der Frage: *did*."],
			],
			"Jede Antwort spiegelt ihre Frage.",
		),
		place(
			"train",
			"Bau die Frage",
			"Baue: Warum sind sie früh gegangen?",
			[
				["w1", "Fragewort", "time"],
				["w2", "Helfer", "helper"],
				["w3", "Wer?", "subject"],
				["w4", "Verb", "verb"],
				["w5", "Rest", "object"],
			],
			[
				["Why", "w1", "*Why* heißt warum und steht vorn."],
				["did", "w2", "Es ist vorbei: Der Helfer ist *did*."],
				["they", "w3", "Nach dem Helfer kommt die Person."],
				["leave", "w4", "Nach *did* steht die Grundform."],
				["early?", "w5", "*Early* heißt früh und steht hinten."],
				["left", "", "*Left* ist schon Vergangenheit. *Did* reicht."],
			],
			"Eine perfekte Frage auf Schienen.",
		),
		mixer(
			"Interview mit Callum",
			"Wähle den richtigen Helfer.",
			null,
			[
				["Where", [
					["do you live?", "*Live* ist ein Vollverb und braucht *do*.", true],
					["live you?", "Im Englischen fehlt hier ein Helfer."],
				]],
				["How old", [
					["are you?", "Beim Alter steht *to be*.", true],
					["have you?", "Im Englischen *bist* du elf Jahre."],
				]],
				["What", [
					["did you do yesterday?", "*Did* für gestern, dann *do*.", true],
					["do you did yesterday?", "Der Helfer trägt die Vergangenheit."],
				]],
			],
			"Callum erzählt gern. Dein Interview ist gelungen.",
		),
	],
	tips: [
		"Such in der Antwort denselben Helfer wie in der Frage.",
		"*The film* ist *it*, und *start* ist ein Vollverb.",
		"*Did* in der Frage. Die Antwort ist nein.",
		"*Sisters* sind mehrere. Beim Alter steht *to be*.",
	],
	transfer: [
		type("t1", "Ergänze: *When ___ the shop open?* – *It opens at nine.*", ["does"], "*The shop* ist *it*, *open* ist ein Vollverb: *does*."),
		choice(
			"t2",
			"*Were the shops open?* Welche Antwort passt?",
			"Yes, they were.",
			[
				["Yes, they did.", "Such den Helfer in der Frage."],
				["Yes, they are.", "Die Frage geht um früher."],
			],
			"*Were* in der Frage, *were* in der Antwort.",
		),
		tap(
			"t3",
			"Ein Wort ist falsch. Tipp es an.",
			["Does", "your brother", "plays", "chess?"],
			[2],
			"*Does* trägt das s: *Does your brother play chess?*",
		),
		choice(
			"t4",
			"Du willst wissen, wer die Tür geöffnet hat. Was fragst du?",
			"Who opened the door?",
			[
				["Who did open the door?", "Hier fragst du nach der Person selbst. Da braucht es keinen Helfer."],
				["Who opened did the door?", "Ein Wort ist zu viel."],
			],
			"*Who* ist hier das Subjekt.",
		),
	],
	again: "Die Frageformel noch einmal lesen",
	jobs: [
		"Schreib vier Ja-Nein-Fragen mit verschiedenen Helfern und die kurzen Antworten.",
		"Interviewe ein Gastkind: fünf Fragen mit *What*, *Where*, *Why* und *When*.",
	],
	starts: ["Can you …?", "Have you got …?", "Where do you …?", "Why did you …?"],
	card: "Where does Callum live? In Edinburgh. We’re on our way!",
};

const imperatives: StudioLesson = {
	id: "e5-imperatives",
	topic: "Open! Don’t! Let’s!",
	picture: commands,
	explore: {
		kind: "choose",
		options: [
			{ text: "Open the box!", say: "Das Verb steht vorn, und schon passiert etwas." },
			{ text: "Don’t press it!", say: "*Don’t* verbietet. Der Roboter hält still." },
			{ text: "Be quiet, please!", say: "Mit *please* wird es freundlich." },
			{ text: "Let’s dance!", say: "*Let’s* heißt: Wir alle zusammen!" },
		],
	},
	finalLook: "4",
	hook: "Dieser Roboter versteht nur Englisch. Gib ihm vier Befehle!",
	found: "Verb vorn: tun. *Don’t* vorn: lassen. *Let’s* vorn: zusammen.",
	pieces: [
		{
			kind: "text",
			title: "Tu das!",
			text: "Beginne mit der Grundform. Du brauchst kein *you*. Es gilt für einen und für viele.",
			chips: [[c("verb", "Open"), c("object", "your books!")], [c("verb", "Turn"), c("place", "left!")]],
		},
		{
			kind: "text",
			title: "Lass das!",
			text: "Ein Verbot beginnt immer mit *Don’t*. Auch bei *be*!",
			chips: [[c("helper", "Don’t"), c("verb", "run!")], [c("helper", "Don’t"), c("verb", "be"), c("time", "late!")]],
		},
		{
			kind: "text",
			title: "Machen wir es zusammen",
			text: "*Let’s* und die Grundform: Du machst einen Vorschlag für alle.",
			look: "4",
			chips: [[c("helper", "Let’s"), c("verb", "play"), c("object", "football!")]],
		},
		{
			kind: "text",
			title: "Das Zauberwort",
			text: "*Please* passt an den Anfang und an das Ende.",
			chips: [[c("verb", "Close"), c("object", "the door,"), c("time", "please.")]],
		},
	],
	rounds: [
		place(
			"boxes",
			"Tun, lassen oder zusammen?",
			"Womit beginnt der Satz?",
			[
				["do", "Tu das!", "verb"],
				["dont", "*Don’t …*", "object"],
				["lets", "*Let’s …*", "owner"],
			],
			[
				["Wash your hands.", "do", "Das ist schon ein fertiger Befehl mit dem Verb vorn."],
				["Put on your glasses.", "do", "Das ist schon ein fertiger Befehl mit dem Verb vorn."],
				["eat in the lab!", "dont", "Darf man im Labor essen?"],
				["be noisy!", "dont", "*Noisy* heißt laut. Will das jemand?"],
				["meet for lunch, you and me!", "lets", "*You and me*: Das macht ihr zusammen."],
				["clean our table together!", "lets", "*Together* heißt zusammen."],
			],
			"Der Roboter und alle anderen wissen Bescheid.",
		),
		place(
			"steps",
			"Der sichere Versuch",
			"Bring die Anweisungen in eine sinnvolle Reihenfolge.",
			[
				["s1", "1", "time"],
				["s2", "2", "time"],
				["s3", "3", "time"],
				["s4", "4", "time"],
			],
			[
				["First, read the instructions.", "s1", "*First* heißt zuerst."],
				["Then put on your safety glasses.", "s2", "Die Brille kommt auf, bevor es losgeht."],
				["Now do the experiment.", "s3", "*Now*: Jetzt sind alle geschützt."],
				["Finally, wash your hands.", "s4", "*Finally* heißt zum Schluss."],
			],
			"Sicher experimentiert, von Anfang bis Ende.",
		),
		mixer(
			"Freundlich, bitte!",
			"Wähle den richtigen und höflichen Satz.",
			null,
			[
				["", [
					["Don’t run,", "Ein Verbot mit *Don’t*.", true],
					["Not run,", "Ein Verbot beginnt mit einem anderen Wort."],
				], "please!"],
				["", [
					["Please close the door.", "Verb vorn und *please*: freundlich.", true],
					["You close the door!", "*You* brauchst du nicht, und *please* fehlt."],
				]],
				["", [
					["Let’s start!", "*Let’s* und Grundform.", true],
					["Let’s to start!", "Nach *Let’s* steht kein *to*."],
				]],
			],
			"So hört dir jeder gern zu.",
		),
	],
	tips: [
		"Das Verbot beginnt mit einem Wort mit Apostroph.",
		"Auch vor *be* steht das Wort für Verbote.",
		"Das Wort heißt „lasst uns“ und hat einen Apostroph.",
		"Such in Regel 1 das Verb vor *on*.",
	],
	transfer: [
		choice(
			"t1",
			"Deine Freundin will bei Rot über die Straße. Was rufst du?",
			"Stop! Don’t go!",
			[
				["Stop! Not go!", "Ein Verbot beginnt mit *Don’t*."],
				["Let’s go!", "Dann würdet ihr beide gehen."],
			],
			"*Don’t* und die Grundform.",
		),
		type("t2", "Ergänze den Vorschlag: *It’s sunny. ___ go to the beach!*", ["Let's", "Let us"], "*Let’s* macht einen Vorschlag für alle."),
		tap(
			"t3",
			"Welcher Satz ist ein Verbot? Tipp ihn an.",
			["Sit down, please.", "Don’t feed the ducks.", "Let’s sing."],
			[1],
			"*Don’t* verbietet etwas.",
		),
		type("t4", "Ergänze: *___ quiet, please! The baby is sleeping.* (*be*)", ["Be"], "Die Grundform steht vorn: *Be quiet!*"),
	],
	again: "Die Laborregeln noch einmal lesen",
	jobs: [
		"Schreib Regeln für dein Klassenzimmer: zwei Gebote, zwei Verbote, ein *Let’s*.",
		"Erkläre Schritt für Schritt ein Spiel oder ein Rezept.",
	],
	starts: ["Open …", "Don’t …", "Please …", "Let’s …"],
	card: "Don’t press the red button! Leo pressed it. We’re fine.",
};

const order: StudioLesson = {
	id: "e5-word-order-linking",
	topic: "Satzbau und Bindewörter",
	picture: wordOrder,
	explore: {
		kind: "beats",
		calls: ["Tausche zwei Waggons", "Schick *today* nach hinten"],
		captions: [
			"*I* steht jetzt vor *play*. Das Signal wird grün!",
			"Auch so stimmt es: erst der Ort, dann die Zeit.",
		],
	},
	finalLook: "1",
	hook: "Leo hat Wort für Wort übersetzt. Das Signal bleibt rot. Wer steht falsch?",
	found: "Im Englischen steht die Person immer vor dem Verb, auch nach *today*.",
	pieces: [
		{
			kind: "text",
			title: "Der feste Kern",
			text: "Wer, tut, was: Diese drei Waggons bleiben zusammen.",
			chips: [[c("subject", "Callum"), c("verb", "plays"), c("object", "rugby")]],
		},
		{
			kind: "text",
			title: "Ort vor Zeit",
			text: "Hinten steht erst der Ort, dann die Zeit.",
			chips: [[c("subject", "We"), c("verb", "meet"), c("place", "in the park"), c("time", "at four.")]],
		},
		{
			kind: "text",
			title: "Zeit ganz vorn",
			text: "Die Zeit darf den Zug auch anführen. Der Kern bleibt trotzdem gleich.",
			look: "1",
			chips: [[c("time", "On Fridays"), c("subject", "Callum"), c("verb", "plays"), c("object", "rugby.")]],
		},
		{
			kind: "text",
			title: "Sätze verbinden",
			text: "Nach *because* bleibt die Reihenfolge, anders als im Deutschen nach „weil“.",
			chips: [
				[c("helper", "and", "und"), c("helper", "but", "aber"), c("helper", "or", "oder")],
				[c("helper", "because", "weil"), c("subject", "it"), c("verb", "was"), c("object", "cold")],
			],
		},
	],
	rounds: [
		shunt(
			"Rangieren in York",
			"Schick zwei verschiedene Züge los: einmal führt die Person, einmal die Zeit.",
			[
				["v", "verb", "play", "Play"],
				["t", "time", "every Friday", "Every Friday"],
				["o", "object", "table tennis", "Table tennis"],
				["s", "subject", "we", "We"],
				["p", "place", "in the park", "In the park"],
			],
			["t", "v", "s", "p", "o"],
			2,
			"Zwei Züge, zwei richtige Sätze, freie Fahrt!",
		),
		place(
			"boxes",
			"Welches Bindewort?",
			"Lies den ganzen Satz. Was passt in die Lücke?",
			[
				["and", "*and*", "subject"],
				["but", "*but*", "object"],
				["because", "*because*", "time"],
				["or", "*or*", "owner"],
			],
			[
				["I like tea … milk in my tea.", "and", "Beides gehört zusammen."],
				["I like dogs, … I don’t like cats.", "but", "Zwei Gegensätze treffen sich."],
				["We’re wet … it’s raining.", "because", "Der zweite Teil nennt den Grund."],
				["Would you like an apple … a pear?", "or", "Du sollst wählen."],
				["It’s late, … I’m not tired.", "but", "Der zweite Teil überrascht."],
				["She’s happy … it’s her birthday.", "because", "Warum ist sie glücklich?"],
			],
			"Jetzt klingen deine Texte wie aus einem Guss.",
		),
		mark(
			"text",
			"Fahrdienstleiter gesucht",
			"Zwei Sätze stehen falsch auf dem Gleis. Tipp sie an.",
			[
				["We play football in the park.", "Wer, tut, was, wo: Das passt."],
				["In the afternoon do we our homework.", "Hier steht das Verb vor der Person.", true],
				["On Mondays Maya rides her bike.", "Zeit vorn, dann Person und Verb: Das passt."],
				["We meet at three o’clock at the bus stop.", "Hier steht die Zeit vor dem Ort.", true],
				["I’m happy because it’s sunny.", "Nach *because* bleibt die Reihenfolge: Das passt."],
			],
			"Beide Störungen behoben.",
		),
	],
	tips: [
		"Person und Verb zuerst, dann Objekt, Ort und Zeit.",
		"Erst der Ort, dann die Zeit.",
		"Es heißt weil und nennt den Grund.",
		"Auch nach der Zeit steht die Person vor dem Verb.",
	],
	transfer: [
		choice(
			"t1",
			"Wie sagst du „Morgens trinke ich Kakao“?",
			"In the morning I drink cocoa.",
			[
				["In the morning drink I cocoa.", "Die Person steht vor dem Verb."],
				["I drink in the morning cocoa.", "Verb und Objekt bleiben zusammen."],
			],
			"Zeit vorn, dann Person, Verb und Objekt.",
		),
		type("t2", "Ergänze: *I can’t come ___ I’m ill.*", ["because"], "Der zweite Teil nennt den Grund."),
		tap(
			"t3",
			"Welcher Teil gehört ganz ans Ende? Tipp ihn an.",
			["She", "reads", "at five o’clock", "a book", "in her room."],
			[2],
			"Die Zeit steht hinter dem Ort: *in her room at five o’clock*.",
		),
		choice(
			"t4",
			"Welcher Satz stimmt?",
			"He is tired because he got up early.",
			[
				["He is tired because he early up got.", "Nach *because* bleibt die Reihenfolge."],
				["He is tired because got he up early.", "Die Person steht vor dem Verb."],
			],
			"Auch nach *because*: Person vor Verb.",
		),
	],
	again: "Die Baukarte für Sätze noch einmal lesen",
	jobs: [
		"Schreib vier Sätze mit *and*, *but*, *because* und *or*.",
		"Verbessere drei Sätze mit falscher Reihenfolge und nenne die Regel.",
	],
	starts: ["Every Friday I …", "I like …, but …", "I’m … because …", "In the evening we …"],
	card: "Today I play golf in York. I lost six balls and one shoe.",
};

const sounds: StudioLesson = {
	id: "e5-pronunciation-ipa",
	topic: "Laute, Lautschrift, stumme Buchstaben",
	picture: mouths,
	explore: {
		kind: "choose",
		options: [
			{ text: "think", say: "Zungenspitze zwischen die Zähne und Luft pusten. Kein Summen!" },
			{ text: "this", say: "Zunge wie eben, aber jetzt summt es im Hals." },
			{ text: "water", say: "Mach die Lippen rund, als ob du pfeifen willst." },
			{ text: "very", say: "Die oberen Zähne berühren die Unterlippe." },
		],
	},
	finalLook: "1",
	hook: "Mach es dem Mund nach! Leg eine Hand an den Hals: Wann summt es?",
	found: "Vier Laute, drei Mundstellungen. Bei /θ/ und /ð/ macht nur das Summen den Unterschied.",
	pieces: [
		{
			kind: "text",
			title: "Zweimal th",
			text: "/θ/ zischt leise, /ð/ summt. Die Zunge liegt beide Male zwischen den Zähnen.",
			chips: [
				[c("subject", "think", "/θ/"), c("subject", "three", "/θ/")],
				[c("verb", "this", "/ð/"), c("verb", "mother", "/ð/")],
			],
		},
		{
			kind: "text",
			title: "w ist nicht v",
			text: "Bei /w/ sind die Lippen rund. Bei /v/ sitzen die Zähne auf der Lippe.",
			chips: [
				[c("owner", "water", "/w/"), c("owner", "window", "/w/")],
				[c("time", "very", "/v/"), c("time", "village", "/v/")],
			],
		},
		{
			kind: "text",
			title: "Stumme Buchstaben",
			text: "Manche Buchstaben schreibst du, aber niemand spricht sie.",
			chips: [[c("object", "know", "k stumm"), c("object", "write", "w stumm"), c("object", "hour", "h stumm")]],
		},
		{
			kind: "text",
			title: "Der kleine Strich",
			text: "In der Lautschrift steht ˈ direkt vor der Silbe, die du betonst.",
			chips: [[c("plain", "ˈmorning"), c("plain", "afterˈnoon")]],
		},
	],
	rounds: [
		mark(
			"letters",
			"Schlafende Buchstaben",
			"Tipp in jedem Wort den stummen Buchstaben an.",
			spell([
				["[k]nee", "Du sagst nur „nii“.", "Diesen Laut hörst du. Sprich das Wort leise."],
				["[w]rite", "Du hörst zuerst das r.", "Diesen Laut hörst du. Sprich das Wort leise."],
				["[h]our", "Es klingt wie *our*.", "Dieser Buchstabe gehört zum Klang."],
				["ans[w]er", "Das w schläft.", "Dieser Buchstabe ist nicht der stumme."],
			]),
			"Vier Schlafmützen entdeckt.",
		),
		place(
			"boxes",
			"Zischt es oder summt es?",
			"Sprich jedes Wort mit der Hand am Hals.",
			[
				["th", "/θ/ zischt", "subject"],
				["dh", "/ð/ summt", "verb"],
			],
			[
				["three", "th", "Nur Luft, der Hals bleibt ruhig."],
				["birthday", "th", "Nur Luft, der Hals bleibt ruhig."],
				["Thursday", "th", "Nur Luft, der Hals bleibt ruhig."],
				["that", "dh", "Der Hals summt, wie bei *this*."],
				["brother", "dh", "Der Hals summt, wie bei *mother*."],
				["weather", "dh", "Der Hals summt, wie bei *mother*."],
			],
			"Dein Hals hat dir alles verraten.",
		),
		place(
			"rows",
			"Geheimschrift knacken",
			"Welches Wort steckt in der Lautschrift?",
			[
				["r1", "/niː/", "subject"],
				["r2", "/raɪt/", "subject"],
				["r3", "/θɪŋk/", "subject"],
				["r4", "/ˈvɪzɪt/", "subject"],
				["r5", "/ˈwɔːtə/", "subject"],
			],
			[
				["knee", "r1", "Zu hören sind nur n und ein langes i."],
				["write", "r2", "Zu hören ist zuerst ein r."],
				["think", "r3", "Das Zeichen θ steht für das zischende th."],
				["visit", "r4", "Es beginnt mit v, und der Strich steht vor der ersten Silbe."],
				["water", "r5", "Es beginnt mit w."],
			],
			"Mit der Lautschrift kannst du jedes neue Wort richtig sprechen.",
		),
	],
	tips: [
		"Sprich beide Wörter laut. Was hörst du zuerst?",
		"Du tust es mit einem Stift.",
		"Sprich *an hour* laut. Welchen Buchstaben hörst du nicht?",
		"Leg die Hand an den Hals und sag *mother*.",
	],
	transfer: [
		choice(
			"t1",
			"In welchem Wort ist ein Buchstabe stumm?",
			"knife",
			[
				["kite", "Hier hörst du das k."],
				["kitchen", "Hier hörst du das k."],
			],
			"In *knife* ist das k stumm.",
		),
		choice(
			"t2",
			"Im Wörterbuch steht /ˈwɪndəʊ/. Welche Silbe betonst du?",
			"~die erste",
			[
				["~die zweite", "Schau, wo der kleine Strich steht."],
				["~beide gleich", "Der Strich zeigt genau eine Silbe."],
			],
			"Der Strich steht direkt vor der betonten Silbe.",
		),
		tap(
			"t3",
			"Tipp die zwei Wörter mit runden Lippen (/w/) an.",
			["five", "west", "village", "Wales"],
			[1, 3],
			"*West* und *Wales* beginnen mit /w/.",
		),
		type("t4", "Welches Wort ist das? /θriː/ Es ist eine Zahl.", ["three"], "/θ/, r und ein langes i: *three*."),
	],
	again: "Die Lautschrift-Übersicht noch einmal lesen",
	jobs: [
		"Sammle Wörter für /θ/, /ð/, /w/ und /v/ und schreib vier Sätze damit.",
		"Erkläre mit Beispielen: Wozu hilft dir die Lautschrift?",
	],
	starts: ["Words with /θ/: …", "Words with /ð/: …", "The w in … is silent.", "The stress is on …"],
	card: "I think this is the thirty-third th today. My tongue is tired!",
};

export const TENSES: StudioLesson[] = [contrast, was, did, modals, questions, imperatives, order, sounds];
