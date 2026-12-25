// Fifth stop, Liverpool: habit, right now, rules, wishes and yesterday.
import { album, likes, nowOrOften, pastJumps, PHOTOS, pool, POOL, sJumps, YARD, yard } from "../scenes/liverpool";
import type { StudioLesson } from "../types";
import { c, choice, mark, mixer, place, spot, talk, tap, type } from "./make";

const present: StudioLesson = {
	id: "e5-simple-present",
	topic: "Gewohnheiten: she plays",
	picture: sJumps,
	explore: {
		kind: "beats",
		calls: ["Und Anna?", "Heute nicht", "Frag nach", "Kurz antworten"],
		captions: [
			"Peter sagt: *I play tennis.* Das goldene s wartet noch.",
			"*She plays tennis.* Bei *he*, *she* und *it* springt das s auf das Verb.",
			"*She doesn’t play tennis.* Das s sitzt jetzt in *doesn’t*. *Play* gibt es ab!",
			"*Does she play tennis?* Auch bei der Frage trägt *Does* das s.",
			"*Yes, she does.* Die Antwort nimmt *does* noch einmal.",
		],
	},
	finalLook: "3",
	hook: "Ein goldenes s sucht seinen Platz. Tipp weiter: Auf welches Wort springt es?",
	found: "Es gibt nur ein s pro Satz. Entweder trägt es das Verb oder *does*.",
	pieces: [
		{
			kind: "text",
			title: "Was man immer wieder tut",
			look: "1",
			text: "Das *simple present* nennt Gewohnheiten und Tatsachen. Bei *he, she, it* bekommt das Verb ein s.",
			chips: [[c("subject", "I"), c("verb", "read.")], [c("subject", "She"), c("verb", "read**s**.")], [c("subject", "It"), c("verb", "rain**s**.")]],
		},
		{
			kind: "text",
			title: "Mal es, mal ies",
			text: "Nach einem Zischlaut kommt *es*, nach o meistens auch. *Goes* gehört zur o-Regel. Aus y nach einem Konsonanten wird *ies*.",
			chips: [[c("verb", "watch**es**", "Zischlaut"), c("verb", "go**es**", "o-Regel")], [c("verb", "stud**ies**"), c("verb", "play**s**", "Vokal vor y")]],
		},
		{
			kind: "text",
			title: "Nein und Frage",
			look: "2",
			text: "Mit *don’t* oder *doesn’t* verneinst du, mit *Do* oder *Does* fragst du. Das Verb bleibt in der Grundform.",
			chips: [[c("subject", "He"), c("helper", "doesn’t"), c("verb", "eat"), c("object", "meat.")], [c("helper", "Does"), c("subject", "he"), c("verb", "eat"), c("object", "fish?")]],
		},
		{
			kind: "text",
			title: "Wie oft?",
			look: "4",
			text: "Wörter wie *always, usually, often, sometimes, never* stehen vor dem Verb, aber nach *am, is, are*.",
			chips: [[c("subject", "She"), c("time", "often"), c("verb", "reads.")], [c("subject", "She"), c("helper", "is"), c("time", "usually"), c("object", "tired.")]],
		},
	],
	rounds: [
		place(
			"boxes",
			"Welche Endung passt zu she?",
			"Sortiere die Verben.",
			[
				["s", "*-s*", "subject"],
				["es", "*-es*", "verb"],
				["ies", "*-ies*", "place"],
			],
			[
				["walk", "s", "Ein ganz normales Verb: *she walks*."],
				["play", "s", "Vor dem y steht ein Vokal: *she plays*."],
				["watch", "es", "Nach dem Zischlaut: *she watches*."],
				["go", "es", "Die o-Regel: *she goes*."],
				["do", "es", "Die o-Regel: *she does*."],
				["study", "ies", "Vor dem y steht ein Konsonant: *she studies*."],
			],
			"Jedes Verb hat seine Endung.",
		),
		mixer(
			"Sarahs Abend",
			"Wähle die richtige Form.",
			null,
			[
				["Sarah", [
					["often reads", "Das Häufigkeitswort steht vor dem Verb.", true],
					["reads often", "Hier gehört *often* vor das Verb."],
				], "in the evening."],
				["She", [
					["doesn’t watch", "Das s steckt in *doesn’t*.", true],
					["doesn’t watches", "Zweimal s ist eins zu viel."],
				], "TV."],
				["Her brother", [
					["watches", "*Her brother* ist *he*.", true],
					["watch", "Bei *he* fehlt die Endung."],
				], "football."],
				["He", [
					["is always", "Nach *is* kommt das Häufigkeitswort.", true],
					["always is", "Bei *is* steht das Häufigkeitswort dahinter."],
				], "loud!"],
			],
			"Vier Sätze aus Sarahs Alltag.",
		),
		mark(
			"text",
			"Zu viel s, zu wenig s",
			"Drei Sätze sind falsch. Tipp sie an.",
			[
				["My dad drives to work.", "Richtig: *My dad* ist *he*."],
				["Tom like dogs.", "Tom ist *he*: *Tom likes dogs.*", true],
				["Does Peter speaks English?", "Das s steckt in *Does*: *Does Peter speak …?*", true],
				["We often play football.", "Richtig: Bei *we* gibt es kein s."],
				["She goes home at four.", "Richtig nach der o-Regel."],
				["My friends doesn’t eat meat.", "Mehrere Freunde sind *they*: *don’t eat*.", true],
			],
			"Alle s sitzen dort, wo sie hingehören.",
		),
	],
	tips: [
		"Bei *he, she, it* trägt das Hilfswort das s.",
		"*She* und ein ganz normales Verb. Eine Endung fehlt.",
		"Die Antwort nimmt das Hilfswort der Frage noch einmal.",
	],
	slips: [
		"*Do* passt zu *I, you, we, they*.",
		"*Is* fragt nach „sein“. *Play* braucht ein anderes Hilfswort.",
	],
	transfer: [
		choice(
			"t1",
			"Wie heißt das? Spielt deine Schwester Tennis?",
			"Does your sister play tennis?",
			[
				["Does your sister plays tennis?", "Das s steckt schon in *Does*."],
				["Plays your sister tennis?", "Englisch braucht hier *Does* am Anfang."],
			],
			"*Your sister* ist *she*: *Does … play*.",
		),
		type(
			"t2",
			"Ergänze: *My dog ___ home at six.* (go)",
			["goes"],
			"Der Hund ist *it*. Nach o kommt *es*.",
		),
		tap(
			"t3",
			"Welches Wort steht am falschen Platz?",
			["She", "reads", "usually", "a book."],
			[2],
			"*Usually* steht vor dem Verb: *She usually reads a book.*",
		),
		choice(
			"t4",
			"Frag nach: *Does Tom like milk?* Tom mag keine Milch.",
			"No, he doesn’t.",
			[
				["No, he don’t.", "Zu *he* gehört *doesn’t*."],
				["No, he likes not.", "Die Kurzantwort nimmt *does* noch einmal."],
			],
			"*Does* in der Frage, *doesn’t* in der Antwort.",
		),
	],
	again: "Die Sätze über Gewohnheiten noch einmal lesen",
	jobs: [
		"Schreib je einen Satz mit *she plays, she watches, she goes* und einen mit *doesn’t*.",
		"Übersetze: Sarah liest jeden Abend. Spielen deine Freunde Fußball? Ja. Wo steckt das s bei *doesn’t*?",
	],
	starts: ["She plays …", "She doesn’t …", "Do your friends …?"],
	card: "Anna plays tennis every day. Does she sleep? Yes, she does!",
};

const progressive: StudioLesson = {
	id: "e5-progressive",
	topic: "Gerade jetzt: is reading",
	picture: nowOrOften,
	explore: {
		kind: "choose",
		options: [
			{ text: "~Peter, jede Woche", say: "*He plays football.* Der Wochenplan zeigt: Das ist eine Gewohnheit." },
			{ text: "~Peter, gerade jetzt", say: "*He is reading.* Das Auge zeigt: Genau jetzt sitzt er am Buch, nicht am Ball." },
			{ text: "~Anna, jeden Tag", say: "*She walks to school.* Wieder eine Gewohnheit, mit s." },
			{ text: "~Anna, gerade jetzt", say: "*She is making a cake.* Zwei Teile gehören dazu: *is* und *-ing*." },
		],
	},
	finalLook: "2",
	hook: "Was macht Peter immer wieder, was gerade jetzt? Vergleiche Wochenplan und Auge.",
	found: "Der Wochenplan braucht *plays*, das Auge *is reading*. Deutsch macht diesen Unterschied nicht!",
	pieces: [
		{
			kind: "text",
			title: "Zwei Teile",
			look: "4",
			text: "*Am, is* oder *are* und dazu das Verb mit *-ing*. Fehlt ein Teil, ist der Satz kaputt.",
			chips: [[c("subject", "I"), c("helper", "am"), c("verb", "reading.")], [c("subject", "She"), c("helper", "is"), c("verb", "reading.")], [c("subject", "They"), c("helper", "are"), c("verb", "reading.")]],
		},
		{
			kind: "text",
			title: "So schreibst du -ing",
			text: "Ein stummes e fällt weg. Nach kurzem, betontem Vokal verdoppelst du den letzten Konsonanten.",
			chips: [[c("verb", "make"), c("verb", "ma**king**")], [c("verb", "sit"), c("verb", "si**tt**ing")], [c("verb", "play"), c("verb", "playing")]],
		},
		{
			kind: "text",
			title: "Jetzt oder immer wieder?",
			look: "3",
			text: "Achte auf die Zeitangabe. *Now* und *at the moment* zeigen auf jetzt, *every day* auf eine Gewohnheit.",
			chips: [[c("verb", "is walking"), c("time", "now")], [c("verb", "walks"), c("time", "every day")]],
		},
		{
			kind: "text",
			title: "Nein und Frage",
			look: "2",
			text: "Du brauchst kein *do*. *Is* und *are* erledigen das selbst.",
			chips: [[c("subject", "She"), c("helper", "isn’t"), c("verb", "reading.")], [c("helper", "Are"), c("subject", "they"), c("verb", "playing?"), c("plain", "Yes, they are.")]],
		},
	],
	rounds: [
		spot(
			"Live vom Schulhof",
			"Lies den Satz und tipp die richtige Person an.",
			"",
			[
				["tom", YARD.tom[0], YARD.tom[1], "~Kind mit Tischtennisschläger", 66],
				["jack", YARD.jack[0], YARD.jack[1], "~rennendes Kind", 64],
				["lucy", YARD.lucy[0], YARD.lucy[1], "~Kind auf der Bank", 66],
				["taylor", YARD.taylor[0], YARD.taylor[1], "~Person an der Tafel", 84],
			],
			[
				["Mrs Taylor is writing on the board.", "taylor", "*Board* ist die Tafel."],
				["Lucy is sitting on a bench.", "lucy", "*Bench* ist die Bank. *Sit* bekommt ein zweites t."],
				["Tom is playing table tennis.", "tom", "*Table tennis* heißt Tischtennis."],
				["Jack is running after the ball.", "jack", "*Run* bekommt ein zweites n: *running*."],
				["Lucy is eating an apple, too.", "lucy", "Wer hat einen Apfel in der Hand?"],
			],
			"Live-Bericht verstanden!",
			yard,
		),
		place(
			"boxes",
			"Wie wird -ing angehängt?",
			"Sortiere die Verben.",
			[
				["plain", "einfach *-ing*", "subject"],
				["drop", "e fällt weg", "helper"],
				["double", "Buchstabe doppelt", "verb"],
			],
			[
				["read", "plain", "*Reading*: Der Vokal ist lang."],
				["play", "plain", "*Playing*: Das y bleibt."],
				["make", "drop", "*Making*: Das stumme e fällt weg."],
				["write", "drop", "*Writing*: Das stumme e fällt weg."],
				["sit", "double", "*Sitting*: kurzer Vokal, ein Konsonant."],
				["run", "double", "*Running*: kurzer Vokal, ein Konsonant."],
			],
			"Alle ing-Formen richtig gebaut.",
		),
		mixer(
			"Anruf aus Liverpool",
			"Achte auf die Zeitangabe und wähle.",
			null,
			[
				["Hi! I", [
					["am standing", "*At the moment* zeigt auf jetzt.", true],
					["stand", "Das wäre eine Gewohnheit."],
				], "at the harbour at the moment."],
				["Mia", [
					["is feeding", "*Now* zeigt auf jetzt.", true],
					["feeds", "*Now* braucht *is* und *-ing*."],
				], "her rabbit now."],
				["She", [
					["feeds", "*Every day* zeigt eine Gewohnheit.", true],
					["is feeding", "*Every day* zeigt eine Gewohnheit, nicht jetzt."],
				], "it every day."],
				["Sam", [
					["isn’t listening.", "Jetzt gerade, verneint mit *isn’t*.", true],
					["doesn’t listening.", "*Doesn’t* und *-ing* passen nicht zusammen."],
				]],
			],
			"Jetzt oder immer: Du hörst den Unterschied.",
		),
	],
	tips: [
		"Zwei Teile gehören dazu. Einer davon ist *am, is* oder *are*.",
		"Gesucht ist die Form von *be* für *she*.",
		"Kurzer Vokal, ein Konsonant: Einer kommt doppelt.",
	],
	slips: [
		"*Do* und *does* gehören zum *simple present*.",
		"*Did* gehört in die Vergangenheit.",
	],
	transfer: [
		choice(
			"t1",
			"Am Telefon fragt Oma, was du gerade machst. Du liest.",
			"I’m reading a book.",
			[
				["I read a book.", "Das klingt nach einer Gewohnheit."],
				["I reading a book.", "Es fehlt *am*."],
			],
			"Gerade jetzt: *am* und *-ing*.",
		),
		type(
			"t2",
			"Ergänze: *Look! Sam is ___ a pizza.* (make)",
			["making"],
			"Das stumme e fällt weg: *making*.",
		),
		tap(
			"t3",
			"Welcher Teil passt nicht zu *every day*?",
			["Every day", "Tom", "is walking", "to school."],
			[2],
			"Eine Gewohnheit: *Every day Tom walks to school.*",
		),
		choice(
			"t4",
			"*Peter plays the piano, but now he is eating.* Was hörst du gerade?",
			"~kein Klavier",
			[
				["~Peter am Klavier", "*Plays* nennt nur, was er immer wieder tut."],
				["~Peter beim Singen", "Vom Singen ist keine Rede."],
			],
			"Jetzt isst Peter. Klavier spielt er sonst.",
		),
	],
	again: "Die Sätze zu jetzt und immer noch einmal lesen",
	jobs: [
		"Schreib über eine Person einen Satz mit *every day* und einen mit *now*. Nutze *making* oder *sitting*.",
		"Erkläre auf Deutsch den Unterschied: *She is walking now. She walks every day.*",
	],
	starts: ["Every day she …", "She is … now.", "~is walking zeigt …"],
	card: "Anna is making a cake and Sam is eating it. Right now!",
};

const modals: StudioLesson = {
	id: "e5-modals",
	topic: "can, must, mustn’t, needn’t",
	picture: pool,
	explore: {
		kind: "choose",
		options: [
			{ text: "can", say: "*Peter can swim.* Er kann es." },
			{ text: "must", say: "*You must have a shower.* Du musst vorher duschen, Sam!" },
			{ text: "mustn’t", say: "*You mustn’t run.* Vorsicht: Das heißt nicht „du musst nicht“, sondern „du darfst nicht“!" },
			{ text: "needn’t", say: "*You needn’t bring a towel.* Handtücher liegen bereit. Du musst nicht, darfst aber." },
		],
	},
	finalLook: "3",
	hook: "Ab ins Schwimmbad! Tipp die vier Wörter an. Welches ist ein Verbot?",
	found: "*Mustn’t* ist ein Verbot, *needn’t* heißt „nicht nötig“. Das ist die größte Falle!",
	pieces: [
		{
			kind: "text",
			title: "Können und müssen",
			look: "1",
			text: "*Can* sagt, was jemand kann. *Must* sagt, was nötig ist. Danach folgt die Grundform, ohne *to* und ohne s.",
			chips: [[c("subject", "She"), c("helper", "can"), c("verb", "swim.")], [c("subject", "Sam"), c("helper", "must"), c("verb", "go.")]],
		},
		{
			kind: "text",
			title: "Verboten",
			look: "3",
			text: "*Mustn’t* bedeutet „nicht dürfen“. Denk an das rote Schild.",
			chips: [[c("subject", "You"), c("verb", "mustn’t"), c("plain", "eat here.")]],
		},
		{
			kind: "text",
			title: "Nicht nötig",
			look: "4",
			text: "*Needn’t* bedeutet „nicht müssen“. Du darfst trotzdem.",
			chips: [[c("subject", "You"), c("owner", "needn’t"), c("plain", "shout. I can hear you.")]],
		},
		{
			kind: "text",
			title: "Fragen mit can",
			look: "2",
			text: "*Can* tauscht einfach den Platz mit der Person. Kein *do*!",
			chips: [[c("helper", "Can"), c("subject", "you"), c("verb", "help me?")], [c("owner", "Yes, I can."), c("verb", "No, I can’t.")]],
		},
	],
	rounds: [
		spot(
			"Regeln im Schwimmbad",
			"Lies den Satz. Zu welcher Stelle im Bild gehört er?",
			"0",
			[
				["pool", 400, 312, "~Becken", 52, 340],
				["shower", POOL.shower[0], 60, "~Dusche", 50, 66],
				["sign", 400, 74, "~rotes Schild", 58],
				["towels", POOL.towels[0], 114, "~Handtücher", 66, 88],
			],
			[
				["You mustn’t run.", "sign", "*Mustn’t* ist ein Verbot. Welches Schild verbietet etwas?"],
				["You needn’t bring a towel.", "towels", "*Towel* heißt Handtuch. Hier liegen genug."],
				["You can swim here.", "pool", "*Swim* heißt schwimmen."],
				["You must wash first.", "shower", "*Wash first* heißt: zuerst waschen."],
			],
			"Du kennst alle Regeln. Ab ins Wasser!",
		),
		place(
			"rows",
			"Was ist gemeint?",
			"Lege den englischen Satz zur deutschen Bedeutung.",
			[
				["can", "Ich kann das.", "subject"],
				["cant", "Ich kann das nicht.", "subject"],
				["must", "Du musst das tun.", "helper"],
				["mustnt", "Du darfst das nicht.", "verb"],
				["neednt", "Du musst das nicht tun.", "owner"],
			],
			[
				["I can fly a kite.", "can", "*Kite* ist ein Drachen."],
				["I can’t fly.", "cant", "Ohne Flügel geht das nicht."],
				["You must be quiet.", "must", "*Quiet* heißt leise. Das ist Pflicht."],
				["You mustn’t eat in here.", "mustnt", "Essen ist verboten."],
				["You needn’t help me.", "neednt", "Hilfe ist nicht nötig."],
			],
			"Auch *mustn’t* und *needn’t* sind klar getrennt.",
		),
		mixer(
			"Schilder schreiben",
			"Wähle passend zum Ort.",
			null,
			[
				["Library: You", [
					["mustn’t", "In der Bibliothek ist Rufen verboten.", true],
					["needn’t", "Dann wäre Rufen erlaubt, nur nicht nötig."],
				], "shout."],
				["Zoo: You", [
					["mustn’t", "Tiere füttern ist im Zoo verboten.", true],
					["can’t to", "Nach *can’t* steht nie *to*."],
				], "feed the lions."],
				["Free museum: You", [
					["needn’t", "Der Eintritt ist frei, also nicht nötig.", true],
					["mustn’t", "Dann wäre Bezahlen verboten."],
				], "pay."],
				["Lucy", [
					["can swim", "Ohne s, ohne *to*.", true],
					["cans swim", "*Can* bekommt nie ein s."],
				], "very well."],
			],
			"Vier Schilder, die jeder versteht.",
		),
	],
	tips: [
		"Gesucht ist das Verbot, nicht „nicht nötig“.",
		"Es geht darum, was jemand kann.",
		"„Du darfst nicht“: Denk an das rote Schild.",
	],
	slips: [
		"*Needn’t* sagt nur, dass es nicht nötig ist.",
		"Nach *must* steht nie *to*. Außerdem wäre das eine Pflicht zum Rufen.",
	],
	transfer: [
		choice(
			"t1",
			"Deine Freundin sagt: *You needn’t wait for me.* Was heißt das?",
			"~Du musst nicht warten.",
			[
				["~Du darfst nicht warten.", "Das wäre *mustn’t*."],
				["~Du kannst nicht warten.", "Das wäre *can’t*."],
			],
			"*Needn’t* heißt „nicht nötig“.",
		),
		type(
			"t2",
			"An der Ampel ist Rot. Ergänze das Verbot: *You ___ go now.*",
			["mustn’t", "mustn't", "must not"],
			"Bei Rot darfst du nicht gehen: *mustn’t*.",
		),
		tap(
			"t3",
			"Welcher Teil ist zu viel?",
			["You must", "to", "do your homework."],
			[1],
			"Nach *must* steht die Grundform ohne *to*.",
		),
		choice(
			"t4",
			"Was ist richtig?",
			"My brother can ride a bike.",
			[
				["My brother cans ride a bike.", "*Can* bekommt nie ein s."],
				["My brother can rides a bike.", "Nach *can* steht die Grundform."],
			],
			"Nach *can* steht die Grundform, ohne s.",
		),
	],
	again: "Die Regeln vom Schwimmbad noch einmal lesen",
	jobs: [
		"Schreib je einen Satz mit *can, can’t, must, mustn’t* und *needn’t*.",
		"Erkläre auf Deutsch *You mustn’t shout* und *You needn’t shout*. Wo passt welcher Satz?",
	],
	starts: ["I can …", "You mustn’t …", "You needn’t …"],
	card: "You must see the pool! But you mustn’t run.",
};

const liking: StudioLesson = {
	id: "e5-like",
	topic: "Mögen, wünschen, zustimmen",
	picture: likes,
	explore: {
		kind: "choose",
		options: [
			{ text: "I like …", say: "*I like reading.* Mia liest gern, eigentlich immer." },
			{ text: "I’d like to …", say: "*I’d like to read.* Mia spült ab und wünscht sich ein Buch. Das ist ein Wunsch für jetzt." },
			{ text: "I’d like you to …", say: "*I’d like you to read.* Jetzt soll Sam lesen!" },
			{ text: "I don’t either.", say: "Tom mag keinen Spinat, Lucy auch nicht: *I don’t either.*" },
		],
	},
	finalLook: "2",
	hook: "Dreimal lesen, dreimal anders. Tipp an: Wer mag es, wer möchte es, wer soll es?",
	found: "*Like* mit *-ing* zeigt, was du magst. *I’d like to* zeigt, was du dir gerade wünschst.",
	pieces: [
		{
			kind: "text",
			title: "Was ich gern tue",
			look: "1",
			text: "Nach *like* steht hier das Verb mit *-ing*.",
			chips: [[c("subject", "I"), c("helper", "like"), c("verb", "reading.")], [c("subject", "Sam"), c("helper", "likes"), c("verb", "playing"), c("object", "football.")]],
		},
		{
			kind: "text",
			title: "Was ich gern hätte",
			look: "2",
			text: "*I’d like to* ist höflich, *I want to* sehr direkt. Danach steht die Grundform.",
			chips: [[c("subject", "I"), c("helper", "’d like to"), c("verb", "read.")], [c("subject", "I"), c("helper", "want to"), c("verb", "play.")]],
		},
		{
			kind: "text",
			title: "Was jemand anderes tun soll",
			look: "3",
			text: "Auf Deutsch sagst du „Ich möchte, dass du …“. Auf Englisch schiebst du nur die Person dazwischen.",
			chips: [[c("subject", "I’d like"), c("object", "you"), c("helper", "to"), c("verb", "listen.")], [c("subject", "I want"), c("object", "him"), c("helper", "to"), c("verb", "help.")]],
		},
		{
			kind: "text",
			title: "Ich auch, ich auch nicht",
			look: "4",
			text: "Zu einem bejahten Satz sagst du *Me, too*. Zu einem verneinten passt *I don’t either*.",
			chips: [[c("plain", "I like pizza."), c("owner", "Me, too.")], [c("plain", "I don’t like spinach."), c("verb", "I don’t either.")]],
		},
	],
	rounds: [
		talk(
			"Was machen wir heute?",
			"Mia schlägt etwas vor. Antworte für Sam.",
			"mia",
			"sam",
			[
				["I like swimming. And you?", [
					["Me, too!", "Zustimmung zu einem bejahten Satz.", true],
					["I don’t either.", "Das passt nur zu einem verneinten Satz."],
				]],
				["But I don’t like cold water.", [
					["I don’t either.", "Zustimmung zu einem verneinten Satz.", true],
					["Me, too.", "Mias Satz ist verneint. Dann passt *either*."],
				]],
				["So what would you like to do?", [
					["I’d like to play table tennis.", "Ein Wunsch für jetzt: *I’d like to*.", true],
					["I’d like playing table tennis.", "Nach *I’d like* steht *to* und die Grundform."],
				]],
			],
			"Great idea! Let’s go.",
			"Einig geworden, ganz höflich.",
		),
		place(
			"boxes",
			"Mögen oder möchten?",
			"Was tut jemand gern, was wünscht er sich gerade?",
			[
				["like", "mag das immer", "subject"],
				["wish", "wünscht sich das jetzt", "verb"],
			],
			[
				["I like cooking.", "like", "*Like* mit *-ing*."],
				["Tom likes riding his bike.", "like", "*Likes* mit *-ing*."],
				["They like singing.", "like", "*Like* mit *-ing*."],
				["I’d like to go home.", "wish", "*’d like to* zeigt den Wunsch."],
				["She’d like to see the lions.", "wish", "*’d like to* zeigt den Wunsch."],
				["We want to play.", "wish", "*Want to* ist ein direkter Wunsch."],
			],
			"Mögen und möchten sauber getrennt.",
		),
		place(
			"line",
			"Mrs Taylor bittet",
			"Setz die Teile in den Text ein.",
			[
				["g1", "I like", "verb"],
				["g2", "with you. Today I’d like", "helper"],
				["g3", "a story. I’d like", "object"],
				["g4", "to listen. Tom doesn’t like long stories. Lucy", "owner"],
			],
			[
				["reading", "g1", "Nach *like* steht die ing-Form."],
				["to read", "g2", "Nach *I’d like* steht *to* und die Grundform."],
				["you", "g3", "Wer soll zuhören? Die Person steht vor *to*."],
				["doesn’t either", "g4", "Lucy stimmt einem verneinten Satz zu."],
			],
			"Alle hören zu. Fast alle.",
			{ tail: "." },
		),
	],
	tips: [
		"„Allgemein mögen“: *like* und dann welche Form?",
		"Nach *like* steht das Verb mit der Endung *-ing*.",
		"Der erste Satz ist verneint. *Too* passt dann nicht.",
	],
	slips: [
		"Das ist ein Wunsch für jetzt.",
		"Hier soll jemand anderes lesen.",
	],
	transfer: [
		choice(
			"t1",
			"Wie heißt das? Ich möchte, dass du mir hilfst.",
			"I’d like you to help me.",
			[
				["I’d like that you help me.", "Hier steht kein *that*. Die Person kommt vor *to*."],
				["I’d like to help you.", "Dann hilfst du selbst."],
			],
			"Erst die Person, dann *to* und das Verb.",
		),
		type(
			"t2",
			"Ergänze: *My mum likes ___ in the garden.* (work)",
			["working"],
			"Nach *likes* steht hier die ing-Form.",
		),
		tap(
			"t3",
			"Welche Antwort passt nicht?",
			["I don’t like rain.", "Me, too.", "Let’s stay at home."],
			[1],
			"Der erste Satz ist verneint: *I don’t either.*",
		),
		choice(
			"t4",
			"Du sitzt im Café. Was klingt höflich?",
			"I’d like to have some tea, please.",
			[
				["I want tea.", "Das klingt sehr direkt, fast fordernd."],
				["I like having tea.", "Damit sagst du nur, dass du Tee magst."],
			],
			"*I’d like to* ist der höfliche Wunsch.",
		),
	],
	again: "Die Sätze zu *like* noch einmal lesen",
	jobs: [
		"Schreib *I like reading*, *I’d like to read* und *I’d like you to listen* mit eigenen Tätigkeiten.",
		"Deine Freundin mag keinen Spinat, du auch nicht. Antworte und erkläre *Me, too*.",
	],
	starts: ["I like …ing", "I’d like to …", "I don’t either."],
	card: "I like travelling. I’d like you to come with us!",
};

const past: StudioLesson = {
	id: "e5-past",
	topic: "Gestern: was, went, did",
	picture: pastJumps,
	explore: {
		kind: "beats",
		calls: ["Nein sagen", "Nachfragen"],
		captions: [
			"*They went home.* Die goldene Sanduhr zeigt: Das ist vorbei.",
			"*They didn’t go home.* Die Sanduhr springt auf *didn’t*, und *went* wird wieder *go*.",
			"*Did they go home?* Auch hier trägt nur *Did* die Vergangenheit.",
		],
	},
	finalLook: "2",
	hook: "Anna und Tom sind gestern nach Hause gegangen. Oder doch nicht? Folge der Sanduhr.",
	found: "Die Vergangenheit steht nur einmal im Satz. Trägt sie *did*, bleibt das Verb in der Grundform.",
	pieces: [
		{
			kind: "text",
			title: "was und were",
			text: "*To be* hat in der Vergangenheit zwei Formen. Bei Frage und Verneinung braucht es kein *did*.",
			chips: [[c("subject", "I, he, she, it"), c("helper", "was")], [c("subject", "you, we, they"), c("helper", "were")], [c("helper", "Was"), c("subject", "she"), c("plain", "at home?"), c("owner", "No, she wasn’t.")]],
		},
		{
			kind: "text",
			title: "Regelmäßig: -ed",
			text: "Die meisten Verben bekommen *-ed*, für alle Personen gleich. Endet das Verb auf e, kommt nur ein d dazu.",
			chips: [[c("verb", "play**ed**"), c("verb", "watch**ed**")], [c("verb", "like**d**"), c("verb", "sto**pp**ed", "p doppelt")]],
		},
		{
			kind: "text",
			title: "Zum Merken",
			look: "0",
			text: "Fünf häufige Verben haben eine eigene Form. Lerne sie als Paar.",
			chips: [
				[c("verb", "go"), c("time", "went"), c("verb", "see"), c("time", "saw")],
				[c("verb", "have"), c("time", "had"), c("verb", "do"), c("time", "did")],
				[c("verb", "eat"), c("time", "ate")],
			],
		},
		{
			kind: "text",
			title: "did trägt die Vergangenheit",
			look: "1",
			text: "Bei Frage und Verneinung steht *did*, dahinter die Grundform. Das passt zu *yesterday, last Monday, two days ago*.",
			chips: [[c("helper", "Did"), c("subject", "she"), c("verb", "play?"), c("owner", "Yes, she did.")], [c("subject", "She"), c("helper", "didn’t"), c("verb", "eat"), c("object", "pizza.")]],
		},
	],
	rounds: [
		spot(
			"Mias Fotoalbum",
			"Mia erzählt von letztem Samstag. Tipp auf das passende Foto.",
			"photos",
			[
				["home", PHOTOS.home[0], PHOTOS.home[1], "~Foto: Mia auf dem Sofa", 80, 106],
				["park", PHOTOS.park[0], PHOTOS.park[1], "~Foto: zwei Kinder unter einem Baum", 80, 106],
				["dog", PHOTOS.dog[0], PHOTOS.dog[1], "~Foto: Hund", 80, 106],
				["pizza", PHOTOS.pizza[0], PHOTOS.pizza[1], "~Foto: Pizza", 80, 106],
				["film", PHOTOS.film[0], PHOTOS.film[1], "~Foto: Fernseher", 80, 106],
				["rain", PHOTOS.rain[0], PHOTOS.rain[1], "~Foto: Regen", 80, 106],
			],
			[
				["In the morning I was at home.", "home", "*Was* kommt von *be*. Mia war zu Hause."],
				["Then Sam and I went to the park.", "park", "*Went* kommt von *go*."],
				["We saw a big brown dog.", "dog", "*Saw* kommt von *see*."],
				["It rained!", "rain", "*Rain* mit *-ed*."],
				["So we ate a pizza …", "pizza", "*Ate* kommt von *eat*."],
				["… and watched a film.", "film", "*Watch* mit *-ed*."],
			],
			"Du hast Mias Samstag nacherlebt.",
			album,
		),
		place(
			"rows",
			"Heute und gestern",
			"Lege die Vergangenheit neben das Verb.",
			[
				["go", "*go*", "verb"],
				["see", "*see*", "verb"],
				["have", "*have*", "verb"],
				["eat", "*eat*", "verb"],
				["stop", "*stop*", "verb"],
				["like", "*like*", "verb"],
			],
			[
				["went", "go", "Hier ändert sich das ganze Wort."],
				["saw", "see", "Der erste Buchstabe bleibt gleich."],
				["had", "have", "Es klingt fast wie „hat“."],
				["ate", "eat", "Dieselben Buchstaben, neu gemischt."],
				["stopped", "stop", "Kurzer Vokal: Das p kommt doppelt."],
				["liked", "like", "Endet auf e, also kommt nur ein d dazu."],
			],
			"Sechs Paare für deine Geschichten.",
		),
		mark(
			"text",
			"Doppelt vergangen",
			"Drei Sätze sind falsch. Tipp sie an.",
			[
				["Yesterday we were in Liverpool.", "Richtig: Zu *we* gehört *were*."],
				["Did she played football?", "*Did* trägt die Vergangenheit schon: *Did she play …?*", true],
				["Tom was tired.", "Richtig: Zu Tom gehört *was*."],
				["I didn’t saw the film.", "Nach *didn’t* steht die Grundform: *see*.", true],
				["They goed to the park.", "*Go* ist unregelmäßig: *went*.", true],
				["He had a cold two days ago.", "Richtig: *Had* kommt von *have*."],
			],
			"Die Vergangenheit steht jetzt überall nur einmal.",
		),
	],
	tips: [
		"Dieses Verb ist unregelmäßig. Du hast es am Bahnhof gesehen.",
		"*She* und *to be*, aber gestern.",
		"Die Antwort nimmt das Hilfswort der Frage noch einmal.",
	],
	slips: [
		"Dieses Verb bekommt kein *-ed*.",
		"Das ist die Gegenwart für *he, she, it*.",
	],
	transfer: [
		choice(
			"t1",
			"Wie fragst du: Hast du gestern den Hund gesehen?",
			"Did you see the dog yesterday?",
			[
				["Did you saw the dog yesterday?", "Nach *did* steht die Grundform *see*."],
				["Saw you the dog yesterday?", "Die Frage braucht *Did* am Anfang."],
			],
			"*Did* vorn, dann die Grundform.",
		),
		type(
			"t2",
			"Ergänze: *Last Sunday my parents ___ in York.* (be)",
			["were"],
			"*My parents* sind *they*, also *were*.",
		),
		tap(
			"t3",
			"Welcher Teil passt nicht zu *yesterday*?",
			["Yesterday", "we", "go", "to the pool."],
			[2],
			"*Yesterday* braucht die Vergangenheit: *went*.",
		),
		choice(
			"t4",
			"Was ist richtig verneint?",
			"She didn’t eat the cake.",
			[
				["She didn’t ate the cake.", "Nach *didn’t* steht die Grundform."],
				["She ate not the cake.", "Englisch verneint hier mit *didn’t*."],
			],
			"*Didn’t* trägt die Vergangenheit, *eat* bleibt.",
		),
	],
	again: "Die Sätze über gestern noch einmal lesen",
	jobs: [
		"Schreib einen kleinen Bericht über gestern mit *was, went, saw* und *didn’t eat*.",
		"Erkläre auf Deutsch, was an *Did she played?* falsch ist. Schreib Frage und Antwort richtig.",
	],
	starts: ["Yesterday I was …", "Then I went …", "I saw …", "I didn’t eat …"],
	card: "Yesterday we went to Liverpool. We saw the sea and ate fish!",
};

export const ZEITEN: StudioLesson[] = [present, progressive, modals, liking, past];
