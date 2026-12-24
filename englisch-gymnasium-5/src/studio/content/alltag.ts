// Sixth stop, Cardiff: a school day, a snack bar, clothes, Mia's day and
// festivals that not every family celebrates in the same way.
import { cell, dressUp, miasDay, snackBar, subjects, timetable, tray, yearRound } from "../scenes/cardiff";
import type { Control, StudioLesson } from "../types";
import { c, choice, mark, mixer, place, spot, talk, tap, tune, type } from "./make";

const school: StudioLesson = {
	id: "e5-school",
	topic: "Fächer und Stundenplan",
	picture: subjects,
	explore: {
		kind: "choose",
		options: [
			{ text: "English", say: "*On Monday I have English.* Sprachen schreibst du groß." },
			{ text: "maths", say: "*Maths* endet auf s, ist aber nur ein Fach." },
			{ text: "science", say: "*Science* umfasst Biologie, Chemie und Physik." },
			{ text: "art", say: "*Art* ist Kunst. Eine Falle: Es heißt nicht „Art“." },
			{ text: "music", say: "*Music* mit c am Ende." },
			{ text: "PE", say: "*PE* ist der Sportunterricht. Du sprichst beide Buchstaben einzeln." },
		],
	},
	finalLook: "6",
	hook: "Sam hat einen vollen Montag. Tipp die Fächer an. Welches ist wohl *PE*?",
	found: "Der Stundenplan ist geknackt. *PE* bedeutet Sport, *art* bedeutet Kunst.",
	pieces: [
		{
			kind: "text",
			title: "Tag und Fach",
			look: "2",
			text: "Vor dem Wochentag steht *on*, vor dem Fach steht nichts.",
			chips: [[c("time", "On Monday"), c("subject", "I"), c("verb", "have"), c("object", "maths.")]],
		},
		{
			kind: "text",
			title: "Pause und Hausaufgaben",
			look: "4",
			text: "*At break* heißt „in der Pause“. *Homework* bleibt immer ohne s, und du „tust“ sie: *do*.",
			chips: [[c("time", "At break"), c("subject", "I"), c("verb", "talk"), c("object", "to Sam.")], [c("subject", "I"), c("verb", "do"), c("object", "my homework.")]],
		},
		{
			kind: "text",
			title: "Year ist nicht Klasse",
			look: "5",
			text: "In England heißen die Jahrgänge *Year 1, Year 2* und so weiter. Die Zahlen passen nicht zu deinen Klassen. *Year 5* ist also nicht Klasse 5.",
		},
	],
	rounds: [
		spot(
			"Sams Stundenplan",
			"Lies den Satz und tipp auf das richtige Feld.",
			"plan",
			[
				["mo1", ...cell(0, 0), "~Montag, 9 Uhr", 27, 142],
				["mo2", ...cell(0, 1), "~Montag, 10 Uhr", 27, 142],
				["mo4", ...cell(0, 3), "~Montag, halb 12", 27, 142],
				["mo5", ...cell(0, 4), "~Montag, halb 2", 27, 142],
				["tu1", cell(1, 0)[0] - 6, cell(1, 0)[1], "~Dienstag, 9 Uhr", 27, 138],
				["tu2", cell(1, 1)[0] - 6, cell(1, 1)[1], "~Dienstag, 10 Uhr", 27, 138],
				["tu4", cell(1, 3)[0] - 6, cell(1, 3)[1], "~Dienstag, halb 12", 27, 138],
				["tu5", cell(1, 4)[0] - 6, cell(1, 4)[1], "~Dienstag, halb 2", 27, 138],
			],
			[
				["On Monday Sam has English at nine o’clock.", "mo1", "*On Monday* ist die linke Spalte, *nine* die erste Zeile."],
				["On Tuesday he has art at ten.", "tu2", "*On Tuesday* ist die rechte Spalte."],
				["After break on Monday he has PE.", "mo4", "*After break* heißt „nach der Pause“."],
				["At half past one on Tuesday he has English.", "tu5", "*Half past one* ist 1:30."],
				["On Monday the last lesson is music.", "mo5", "*Last lesson* ist die letzte Stunde."],
			],
			"Du kannst Sams Plan lesen.",
			timetable,
		),
		place(
			"rows",
			"Fächer zuordnen",
			"Lege das englische Fach neben das deutsche.",
			[
				["pe", "Sport", "object"],
				["art", "Kunst", "object"],
				["his", "Geschichte", "object"],
				["geo", "Erdkunde", "object"],
				["sci", "Naturwissenschaften", "object"],
			],
			[
				["PE", "pe", "Zwei Buchstaben. Das P steht für *physical*, also „körperlich“."],
				["art", "art", "Hier wird gemalt."],
				["history", "his", "Es klingt nach alten Geschichten."],
				["geography", "geo", "Das Wort kennst du fast aus dem Deutschen: Geografie."],
				["science", "sci", "Hier blubbert es im Glas."],
			],
			"Fünf Fächer, fünf Treffer.",
		),
		mixer(
			"Sam erzählt",
			"Wähle das passende Wort.",
			null,
			[
				["", [
					["On", "Vor dem Wochentag steht *on*.", true],
					["At", "*At* steht vor der Uhrzeit."],
				], "Tuesday we have art."],
				["", [
					["At", "„In der Pause“ heißt *at break*.", true],
					["On", "*On* steht vor dem Wochentag."],
				], "break I play football."],
				["After school I", [
					["do", "Hausaufgaben „tust“ du: *do*.", true],
					["make", "Auf Deutsch „machst“ du sie. Englisch sagt *do*."],
				], "my homework."],
				["My favourite", [
					["subject", "*Subject* ist das Schulfach.", true],
					["homework", "*Homework* sind die Hausaufgaben."],
				], "is music."],
			],
			"So klingt ein Schultag auf Englisch.",
		),
	],
	tips: [
		"Sam trägt dazu Sportkleidung. Im Plan stehen zwei Großbuchstaben.",
		"„Montags habe ich …“: ein ganz einfaches Verb.",
		"Das Wort bekommt nie ein s.",
	],
	slips: [
		"Das steht so nicht auf dem Stundenplan. Gesucht ist die Abkürzung.",
		"Das sind die Hausaufgaben.",
	],
	transfer: [
		choice(
			"t1",
			"Ein Mädchen aus England sagt: *I am in Year 5.* Was weißt du?",
			"~Sie nennt ihren englischen Jahrgang.",
			[
				["~Sie geht in dieselbe Klasse wie du.", "Die Zahlen passen nicht zusammen."],
				["~Sie ist fünf Jahre alt.", "*Year 5* ist ein Jahrgang, kein Alter."],
			],
			"*Year 5* ist nicht dasselbe wie Klasse 5.",
		),
		type(
			"t2",
			"Ergänze: *___ Friday we have science and PE.*",
			["On"],
			"Vor dem Wochentag steht *on*.",
		),
		tap(
			"t3",
			"Welches Wort ist falsch?",
			["I do", "my homeworks", "after dinner."],
			[1],
			"*Homework* hat keine Mehrzahl: *my homework*.",
		),
		choice(
			"t4",
			"Welcher Satz passt zu Kunst und Musik am Donnerstag?",
			"On Thursday I have art and music.",
			[
				["At Thursday I have art and music.", "Vor dem Wochentag steht *on*."],
				["On Thursday have I art and music.", "Die Person steht vor dem Verb."],
			],
			"*On* und dann Person, Verb, Fächer.",
		),
	],
	again: "Den Schultag noch einmal lesen",
	jobs: [
		"Schreib einen Montagsplan mit drei Fächern und einen Satz über die Pause.",
		"Warum ist Klasse 5 nicht *Year 5*? Schreib danach einen Satz über dein Lieblingsfach.",
	],
	starts: ["On Monday I have …", "At break I …", "My favourite subject is …"],
	card: "On Tuesday we have art. My favourite subject is break!",
};

const TRAY: Control[] = [
	{ id: "s", label: "sandwiches", stops: ["0", "1", "2", "3"] },
	{ id: "a", label: "apples", stops: ["0", "1", "2", "3", "4"] },
	{ id: "j", label: "juice", stops: ["0", "1", "2", "3"] },
];
const onTray = (s: number, a: number, j: number) => (v: number[]) =>
	v[0] === s && v[1] === a && v[2] === j;
const food: StudioLesson = {
	id: "e5-food",
	topic: "Essen und Einkaufen",
	picture: snackBar,
	explore: {
		kind: "beats",
		calls: ["Bestellen", "Nach dem Preis fragen", "Preis hören", "Bezahlen und gehen"],
		captions: [
			"*Can I help you?* So fragt dich fast jeder Verkäufer.",
			"*A sandwich, please.* Noch höflicher ist *I’d like a sandwich, please.*",
			"*How much is that?* Damit fragst du nach dem Preis.",
			"*It’s three pounds.* *Pounds* sind Pfund, das Geld im Vereinigten Königreich.",
			"*Thank you. Bye!* Danke und Tschüss, dann schmeckt es doppelt gut.",
		],
	},
	finalLook: "4",
	hook: "Mia hat Hunger. Tipp dich durch das Gespräch an der Imbisstheke.",
	found: "Begrüßen, bestellen, Preis fragen, danken: Mit vier Schritten kaufst du überall ein.",
	pieces: [
		{
			kind: "text",
			title: "Bestellen",
			look: "1",
			text: "*I’d like* heißt „Ich möchte“. *I like* heißt „Ich mag“. Damit bekommst du nichts!",
			chips: [[c("subject", "I’d like"), c("object", "two apples,"), c("plain", "please.")]],
		},
		{
			kind: "text",
			title: "Preis oder Anzahl",
			look: "2",
			text: "*How much* fragt nach dem Preis oder nach einer Menge. *How many* fragt nach Stück.",
			chips: [[c("helper", "How much"), c("object", "is the juice?")], [c("subject", "How many"), c("object", "apples would you like?")]],
		},
		{
			kind: "text",
			title: "Die Mahlzeiten",
			look: "4",
			text: "Du „hast“ eine Mahlzeit: *have breakfast*. *Tea* ist ein Getränk, für manche Familien aber auch das Abendessen.",
			chips: [[c("time", "breakfast", "morgens"), c("time", "lunch", "mittags"), c("time", "dinner", "abends")]],
		},
		{
			kind: "text",
			title: "Auf dem Teller",
			look: "0",
			text: "Diese Wörter brauchst du oft.",
			chips: [[c("object", "bread"), c("object", "cheese"), c("object", "chicken"), c("object", "fish")], [c("object", "vegetables"), c("object", "milk"), c("object", "water")]],
		},
	],
	rounds: [
		tune(
			"Füll das Tablett",
			"Lies die Bestellung und stell die Mengen ein.",
			TRAY,
			[0, 0, 0],
			([s, a, j]) => `Auf dem Tablett: ${s} belegte Brote, ${a} Äpfel, ${j} Saft`,
			[
				["I’d like a sandwich and two apples, please.", onTray(1, 2, 0), "*A sandwich* ist eins. Saft ist nicht dabei."],
				["Two sandwiches and three bottles of juice, please.", onTray(2, 0, 3), "Von Äpfeln ist keine Rede."],
				["Four apples and some juice, please. Just one bottle.", onTray(0, 4, 1), "*Just one bottle* heißt „nur eine Flasche“."],
				["We’d like three sandwiches, one apple and two bottles of juice.", onTray(3, 1, 2), "Lies die drei Zahlwörter genau."],
			],
			"Alle vier Bestellungen stimmen.",
			{ picture: tray },
		),
		talk(
			"Du bist dran",
			"Jack bedient. Antworte für Mia.",
			"jack",
			"mia",
			[
				["Hello. Can I help you?", [
					["Yes, please. I’d like some juice.", "Höflich bestellt mit *I’d like*.", true],
					["Yes. I like juice.", "Damit sagst du nur, dass du Saft magst."],
				]],
				["Here you are. Anything else?", [
					["How much is the cheese sandwich?", "So fragst du nach dem Preis.", true],
					["How many is the cheese sandwich?", "Nach dem Preis fragst du mit *how much*."],
				]],
				["It’s three pounds fifty.", [
					["OK, one sandwich, please.", "Klar und höflich.", true],
					["OK, I become one sandwich.", "*Become* heißt „werden“. Denk an Sam und die Pizza!"],
				]],
			],
			"Thank you. Enjoy your lunch!",
			"Lecker! Du hast auf Englisch eingekauft.",
		),
		place(
			"boxes",
			"How much oder How many?",
			"Sortiere die Fragen.",
			[
				["much", "*How much …?*", "helper"],
				["many", "*How many …?*", "subject"],
			],
			[
				["… is the juice?", "much", "Hier geht es um den Preis."],
				["… milk would you like?", "much", "Milch kannst du nicht in Stück zählen."],
				["… are the apples?", "much", "Hier geht es um den Preis: Was kosten die Äpfel?"],
				["… apples would you like?", "many", "Hier geht es um Stück."],
				["… sandwiches are there?", "many", "Hier geht es um Stück."],
				["… eggs have we got?", "many", "Eier kannst du zählen."],
			],
			"Preis, Menge, Stück: Du fragst richtig.",
		),
	],
	tips: [
		"Zwei Teile: eine höfliche Bitte und die Frage nach dem Preis.",
		"Es liegt auf der Theke: zwei Scheiben Brot mit etwas dazwischen.",
		"Äpfel kannst du zählen.",
	],
	slips: [
		"*I like* heißt nur „Ich mag“.",
		"Nach dem Preis fragst du mit *how much*.",
	],
	transfer: [
		choice(
			"t1",
			"Deine Gastfamilie sagt: *Tea is at six.* Du bist unsicher. Was fragst du?",
			"Do you mean the drink or the meal?",
			[
				["How many tea is it?", "Das fragt nach einer Stückzahl und passt nicht."],
				["Do you become tea?", "*Become* heißt „werden“."],
			],
			"*Tea* kann ein Getränk oder eine Mahlzeit sein. Frag einfach nach.",
		),
		type(
			"t2",
			"Ergänze: *We ___ breakfast at half past seven.*",
			["have", "eat"],
			"*Have breakfast* ist die feste Verbindung.",
		),
		tap(
			"t3",
			"Welcher Teil passt nicht zur Bestellung?",
			["Hello.", "I like", "a sandwich,", "please."],
			[1],
			"Zum Bestellen brauchst du *I’d like*.",
		),
		choice(
			"t4",
			"Tom sagt: *I don’t like fish.* Du magst auch keinen Fisch.",
			"I don’t either.",
			[
				["Me, too.", "Toms Satz ist verneint."],
				["I’d like fish.", "Dann bestellst du Fisch!"],
			],
			"Zu einem verneinten Satz passt *I don’t either*.",
		),
	],
	again: "Das Gespräch im Laden noch einmal lesen",
	jobs: [
		"Schreib einen Einkauf: Begrüßung, Bestellung, Preisfrage, Dank und Abschied.",
		"Frag höflich, ob mit *tea* das Getränk oder das Essen gemeint ist. Warum ist das unklar?",
	],
	starts: ["Hello. I’d like …", "How much is …?", "Thank you. …"],
	card: "I’d like two sandwiches, please. One is for Snow!",
};

const OUTFIT: Control[] = [
	{ id: "j", label: "Oben", stops: ["T-shirt", "jacket"] },
	{ id: "t", label: "Unten", stops: ["jeans", "black trousers"] },
	{ id: "c", label: "Kopf", stops: ["no cap", "red cap"] },
];
const wearing = (j: number, t: number, cap: number) => (v: number[]) =>
	v[0] === j && v[1] === t && v[2] === cap;
const clothes: StudioLesson = {
	id: "e5-clothes",
	topic: "Kleidung: put on, take off",
	picture: dressUp,
	explore: {
		kind: "tune",
		controls: OUTFIT,
		start: [0, 0, 0],
		read: ([j, t, cap]) =>
			`Sam sagt: *I am wearing a ${j ? "jacket" : "T-shirt"}${cap ? "," : " and"} ${t ? "black trousers" : "jeans"}${cap ? " and a red cap" : ""}.*`,
		goal: wearing(1, 0, 1),
	},
	finalLook: "j1 t0 c1",
	hook: "Draußen ist es kalt! Zieh Sam eine Jacke und eine Kappe an. Die Jeans bleibt.",
	found: "*He puts on a jacket and a red cap.* Anziehen heißt *put on*, ausziehen *take off*.",
	pieces: [
		{
			kind: "text",
			title: "Zwei Wörter, ein Verb",
			look: "j1 t0 c1",
			text: "*Put on* heißt „anziehen“, *take off* „ausziehen“. Das kleine Wort darf auch hinter das Kleidungsstück.",
			chips: [[c("verb", "put on"), c("object", "my jacket")], [c("verb", "put"), c("object", "my jacket"), c("verb", "on")], [c("helper", "take off"), c("object", "my cap")]],
		},
		{
			kind: "text",
			title: "Immer Mehrzahl",
			look: "j0 t1 c0",
			text: "Eine Hose hat zwei Beine. Darum steht *trousers* immer in der Mehrzahl, genau wie *jeans*.",
			chips: [[c("subject", "These trousers"), c("verb", "are"), c("object", "black.")], [c("subject", "a pair of"), c("object", "trousers, shoes")]],
		},
		{
			kind: "text",
			title: "Was trägst du gerade?",
			look: "j0 t0 c1",
			text: "Gerade jetzt? Dann brauchst du *am, is* oder *are* und *-ing*.",
			chips: [[c("subject", "I"), c("helper", "am"), c("verb", "wearing"), c("object", "a T-shirt.")], [c("object", "dress"), c("object", "shirt"), c("object", "shoes")]],
		},
	],
	rounds: [
		tune(
			"Hilf Sam beim Anziehen",
			"Lies, was Sam sagt, und zieh ihn passend an.",
			OUTFIT,
			[0, 0, 0],
			([j, t, cap]) => `Sam trägt: ${j ? "Jacke" : "T-Shirt"}, ${t ? "schwarze Hose" : "Jeans"}, ${cap ? "rote Kappe" : "keine Kappe"}`,
			[
				["I am wearing a T-shirt, jeans and a red cap.", wearing(0, 0, 1), "Drei Teile: T-Shirt, Jeans und Kappe."],
				["It’s cold. I put on my jacket.", wearing(1, 0, 1), "Nur oben ändert sich etwas."],
				["In class I take off my cap.", wearing(1, 0, 0), "*Take off* heißt „ausziehen“."],
				["I take off my jacket and put on black trousers.", wearing(0, 1, 0), "Zwei Änderungen: Jacke aus, schwarze Hose an."],
			],
			"Sam ist für jedes Wetter bereit.",
		),
		place(
			"boxes",
			"is oder are?",
			"Lege jedes Kleidungsstück zum passenden Verb.",
			[
				["is", "*This … is new.*", "subject"],
				["are", "*These … are new.*", "verb"],
			],
			[
				["jacket", "is", "Eine Jacke ist ein Ding."],
				["dress", "is", "Ein Kleid ist ein Ding."],
				["cap", "is", "Eine Kappe ist ein Ding."],
				["trousers", "are", "Zwei Beine: immer Mehrzahl."],
				["jeans", "are", "Zwei Beine: immer Mehrzahl."],
				["shoes", "are", "Zwei Schuhe sind mehrere."],
			],
			"Bei Hosen fällst du nicht mehr herein.",
		),
		mixer(
			"Im Kleiderladen",
			"Wähle das passende Wort.",
			null,
			[
				["I’d like these", [
					["trousers,", "Immer Mehrzahl.", true],
					["trouser,", "*Trousers* gibt es nur mit s."],
				], "please."],
				["How much", [
					["is this jacket?", "Eine Jacke: *is*.", true],
					["are this jacket?", "*This jacket* ist nur eine."],
				]],
				["Can I", [
					["put on", "Anziehen heißt *put on*.", true],
					["take off", "Dann würdest du sie ausziehen."],
				], "the blue shoes?"],
				["It’s warm. I", [
					["take my cap off.", "Das kleine Wort darf hinten stehen.", true],
					["take my cap.", "*Take* allein heißt „nehmen“. Es fehlt *off*."],
				]],
			],
			"Bezahlt und angezogen!",
		),
	],
	tips: [
		"Wie bestellst du höflich? Genau wie an der Imbisstheke.",
		"Anziehen: zwei Wörter. Das zweite heißt *on*.",
		"Das Wort steht immer in der Mehrzahl und endet auf s.",
	],
	slips: [
		"*I like* heißt nur „Ich mag“.",
		"Hier fehlt *on*. Außerdem ist das keine Bitte.",
	],
	transfer: [
		choice(
			"t1",
			"Du kommst bei Regen nach Hause. Was machst du mit den nassen Schuhen?",
			"I take off my shoes.",
			[
				["I put on my shoes.", "Dann ziehst du sie an."],
				["I look after my shoes.", "Damit kümmerst du dich um sie."],
			],
			"Ausziehen heißt *take off*.",
		),
		type(
			"t2",
			"Ergänze: *Look, Anna ___ wearing a red dress today.*",
			["is"],
			"Anna ist *she*, also *is wearing*.",
		),
		tap(
			"t3",
			"Welcher Teil ist falsch?",
			["My new trousers", "is", "too long."],
			[1],
			"*Trousers* ist Mehrzahl: *are*.",
		),
		choice(
			"t4",
			"Welcher Satz heißt dasselbe wie *Put on your cap*?",
			"Put your cap on.",
			[
				["Take your cap off.", "Das ist das Gegenteil."],
				["On put your cap.", "*On* steht nicht vor dem Verb."],
			],
			"*On* darf auch hinter dem Kleidungsstück stehen.",
		),
	],
	again: "Die Sätze über Kleidung noch einmal lesen",
	jobs: [
		"Beschreibe ein Outfit mit drei Teilen. Nutze *put on* und *take off*.",
		"Erkläre auf Deutsch, was an *a trouser* falsch ist. Schreib einen Einkaufssatz.",
	],
	starts: ["I am wearing …", "I put on …", "I’d like these …"],
	card: "It is cold in Cardiff. Put on your jacket!",
};

const routine: StudioLesson = {
	id: "e5-routine",
	topic: "Mein Tag: usually, never",
	picture: miasDay,
	explore: {
		kind: "slide",
		from: "morgens",
		to: "abends",
		label: "Tageszeit",
		stops: [
			"*I get up at seven.* Aufstehen heißt *get up*.",
			"*I have breakfast.* Frühstücken: Du „hast“ das Frühstück.",
			"*I go to school at eight.* Ohne *the*!",
			"*I do my homework at four.* Snow schaut zu.",
			"*I go to bed at nine.* Gute Nacht, Mia!",
		],
		goal: 4,
	},
	finalLook: "4",
	hook: "Schieb Mia durch ihren Tag, von morgens bis abends. Fünf Wendungen warten auf dich.",
	found: "Fünf feste Verbindungen. Wer sie als Ganzes lernt, muss nicht Wort für Wort übersetzen.",
	pieces: [
		{
			kind: "text",
			title: "Als Ganzes merken",
			look: "1",
			text: "Wort für Wort übersetzt klingt es falsch. Lerne beide Teile zusammen.",
			chips: [[c("verb", "have"), c("object", "breakfast")], [c("verb", "do"), c("object", "homework")], [c("verb", "go"), c("place", "to school, to bed")]],
		},
		{
			kind: "text",
			title: "Wie oft?",
			look: "0",
			text: "Von immer bis nie: Diese fünf Wörter machen deinen Tag genauer.",
			chips: [[c("time", "always", "immer"), c("time", "usually", "meistens"), c("time", "often", "oft")], [c("time", "sometimes", "manchmal"), c("time", "never", "nie")]],
		},
		{
			kind: "text",
			title: "Der richtige Platz",
			look: "3",
			text: "Vor dem Verb, aber nach *am, is, are*.",
			chips: [[c("subject", "I"), c("time", "usually"), c("verb", "get up"), c("time", "at seven.")], [c("subject", "I"), c("helper", "am"), c("time", "often"), c("object", "tired.")]],
		},
	],
	rounds: [
		place(
			"steps",
			"Mias Tag",
			"Bring die Sätze in die richtige Reihenfolge.",
			[
				["a", "zuerst", "time"],
				["b", "dann", "time"],
				["c", "danach", "time"],
				["d", "später", "time"],
				["e", "zuletzt", "time"],
			],
			[
				["I get up at seven.", "a", "So beginnt der Tag."],
				["I have breakfast.", "b", "Das passiert vor der Schule."],
				["I go to school at eight.", "c", "Nach dem Frühstück geht es los."],
				["I do my homework at four.", "d", "Das ist am Nachmittag."],
				["I go to bed at nine.", "e", "So endet der Tag."],
			],
			"Ein ganzer Tag, gut sortiert.",
		),
		mixer(
			"Welches Verb gehört dazu?",
			"Wähle die feste Verbindung.",
			null,
			[
				["I", [
					["have", "Du „hast“ Frühstück.", true],
					["make", "*Make breakfast* heißt, dass du es zubereitest."],
				], "breakfast with my dad."],
				["Then I", [
					["go to school.", "Fest und ohne *the*.", true],
					["go in school.", "Es heißt *go to*."],
				]],
				["I", [
					["always do", "Erst das Häufigkeitswort, dann das Verb.", true],
					["do always", "Das Häufigkeitswort steht vor dem Verb."],
				], "my homework."],
				["I", [
					["am never", "Nach *am* steht das Häufigkeitswort.", true],
					["never am", "Bei *am* steht es dahinter."],
				], "late!"],
			],
			"Alles sitzt am richtigen Platz.",
		),
		place(
			"boxes",
			"Vor das Verb oder dahinter?",
			"Wo steht *often* in diesem Satz?",
			[
				["before", "vor dem Verb", "verb"],
				["after", "nach *am, is, are*", "helper"],
			],
			[
				["I read in bed.", "before", "*I often read in bed.*"],
				["She plays chess.", "before", "*She often plays chess.*"],
				["We go to the park.", "before", "*We often go to the park.*"],
				["He is hungry.", "after", "*He is often hungry.*"],
				["They are late.", "after", "*They are often late.*"],
				["I am tired.", "after", "*I am often tired.*"],
			],
			"*Often* findet jetzt immer seinen Platz.",
		),
	],
	tips: [
		"Denk an *I often read*. Wo steht *often*?",
		"Mia streckt sich um sieben. Das zweite Wort ist *up*.",
		"Hausaufgaben „tust“ du.",
	],
	slips: [
		"*Get up* gehört zusammen. Dazwischen passt *usually* nicht.",
		"Ganz vorn steht die Person, dann das Häufigkeitswort.",
	],
	transfer: [
		choice(
			"t1",
			"Wie heißt das? Mein Bruder ist manchmal laut.",
			"My brother is sometimes loud.",
			[
				["My brother sometimes is loud.", "Nach *is* steht das Häufigkeitswort."],
				["Sometimes is my brother loud.", "Vor dem Verb muss die Person stehen."],
			],
			"Bei *is* steht *sometimes* dahinter.",
		),
		type(
			"t2",
			"Ergänze: *My parents ___ up at six.* (aufstehen)",
			["get"],
			"*Get up* heißt aufstehen.",
		),
		tap(
			"t3",
			"Welches Wort steht falsch?",
			["Tom", "eats", "never", "fish."],
			[2],
			"Richtig ist *Tom never eats fish.*",
		),
		choice(
			"t4",
			"*I never go to bed before nine.* Was stimmt?",
			"~Vor neun ist das Kind wach.",
			[
				["~Um acht liegt das Kind im Bett.", "*Never before nine* heißt „nie vor neun“."],
				["~Das Kind schläft nie.", "*Never* bezieht sich nur auf die Zeit vor neun."],
			],
			"*Never before nine* heißt „nie vor neun“.",
		),
	],
	again: "Mias Tag noch einmal lesen",
	jobs: [
		"Schreib fünf Sätze über deinen Tag. Nutze *get up, have breakfast* und *usually*.",
		"Bilde *I am often tired* und *I often read*. Erkläre, wo *often* steht.",
	],
	starts: ["I usually get up …", "I have …", "I never …"],
	card: "I usually get up at seven. Today I got up at ten!",
};

const festivals: StudioLesson = {
	id: "e5-festivals",
	topic: "Feste im Jahr",
	picture: yearRound,
	explore: {
		kind: "beats",
		calls: ["Im Mai", "Im Oktober", "Am 5. November", "Im Dezember"],
		captions: [
			"*Easter*: Im Frühling suchen viele Kinder Ostereier. Snow sucht mit.",
			"*Happy birthday, Sam!* Sein Geburtstag ist am 22. Mai.",
			"*Halloween* am 31. Oktober: *Many children wear costumes.*",
			"*Bonfire Night*: *Many people watch fireworks.*",
			"*Christmas*: *Many families give presents.* Der Knallbonbon heißt *cracker*.",
		],
	},
	finalLook: "3",
	hook: "Reise durch das Jahr! Welches Fest im November kennst du noch nicht?",
	found: "*Bonfire Night* mit Feuer und Feuerwerk gibt es bei uns nicht. Manche Feste teilen wir.",
	pieces: [
		{
			kind: "text",
			title: "Viele, nicht alle",
			look: "4",
			text: "Nicht jede Familie feiert jedes Fest. Darum sagst du *many families* oder *many people*, nicht *everybody*.",
			chips: [[c("time", "At Christmas"), c("subject", "many families"), c("verb", "give"), c("object", "presents.")]],
		},
		{
			kind: "text",
			title: "Was ist Bonfire Night?",
			look: "3",
			text: "Am 5. November brennen große Feuer. Die Nacht erinnert an Guy Fawkes: Er wollte 1605 das Parlament in London sprengen, aber der Plan flog auf.",
		},
		{
			kind: "text",
			title: "Höflich vergleichen",
			look: "1",
			text: "Erzähl von deiner Familie, ohne zu werten.",
			chips: [[c("subject", "We also"), c("verb", "have"), c("object", "a special meal.")], [c("subject", "We"), c("helper", "don’t"), c("verb", "do"), c("object", "that at home.")]],
		},
		{
			kind: "text",
			title: "At, on oder in?",
			look: "0",
			text: "*At* passt zum Fest, *on* zu einem Tag oder zu *Bonfire Night*, *in* zum Monat.",
			chips: [[c("time", "at Easter"), c("time", "on 5 November"), c("time", "in May")]],
		},
	],
	rounds: [
		place(
			"rows",
			"Welches Fest?",
			"Lege den Satz neben das Fest.",
			[
				["b", "*birthday*", "object"],
				["e", "*Easter*", "object"],
				["h", "*Halloween*", "object"],
				["n", "*Bonfire Night*", "object"],
				["c", "*Christmas*", "object"],
			],
			[
				["Sam gets a cake with candles.", "b", "*Candles* sind Kerzen."],
				["Many children look for eggs.", "e", "*Eggs* sind Eier."],
				["Many children wear costumes.", "h", "Kostüme, Kürbisse, Gespenster."],
				["Many people watch a big fire.", "n", "*Fire* ist das Feuer am 5. November."],
				["Many families have a tree.", "c", "*Tree* ist der Baum mit dem Stern."],
			],
			"Fünf Feste erkannt.",
		),
		mark(
			"chat",
			"Zu viel behauptet",
			"Drei Sätze gelten nicht für alle. Tipp sie an.",
			[
				["Many families have a special meal.", "*Many* lässt Unterschiede zu."],
				["Everybody in the UK loves Halloween.", "*Everybody* meint alle. Das stimmt nicht.", true],
				["Some people don’t celebrate Christmas.", "Stimmt. *Some people* sind manche."],
				["All children get presents at Easter.", "*All* meint alle Kinder. Das stimmt nicht.", true],
				["We don’t do that at home.", "So sprichst du nur über deine Familie."],
				["You must celebrate Bonfire Night.", "Niemand muss feiern.", true],
			],
			"Du sprichst genau und höflich.",
		),
		mixer(
			"Karte an die Familie",
			"Wähle das passende Wort.",
			null,
			[
				["Happy", [
					["birthday,", "Der Geburtstagsgruß.", true],
					["present,", "*Present* ist das Geschenk."],
				], "Sam!"],
				["", [
					["On", "*On Bonfire Night*: ein bestimmter Tag.", true],
					["In", "*In* steht vor dem Monat."],
				], "Bonfire Night we watched fireworks."],
				["", [
					["Many", "So behauptest du nicht zu viel.", true],
					["All", "*All* meint wirklich alle."],
				], "families have a big meal at Christmas."],
				["My birthday is", [
					["in", "Vor dem Monat steht *in*.", true],
					["on", "*On* bräuchte einen Tag: *on 3 June*."],
				], "June."],
			],
			"Deine Karte kann in die Post.",
		),
	],
	tips: [
		"Welcher Satz gilt für viele, aber nicht für alle?",
		"Gesucht ist das Wort für „viele“.",
		"Sam hat Kerzen auf der Torte.",
	],
	slips: [
		"*Everybody* heißt „alle“. Das ist zu viel behauptet.",
		"Niemand muss feiern.",
	],
	transfer: [
		choice(
			"t1",
			"Eine Austauschpartnerin fragt nach Silvester bei euch. Was klingt genau und höflich?",
			"Many people here watch fireworks.",
			[
				["Everybody here watches fireworks.", "Nicht alle tun das."],
				["You must watch fireworks.", "Niemand muss das."],
			],
			"*Many people* lässt Unterschiede zu.",
		),
		type(
			"t2",
			"Ergänze: *My birthday is ___ 22 May.*",
			["on"],
			"Vor einem Datum steht *on*.",
		),
		tap(
			"t3",
			"Welches Wort behauptet zu viel?",
			["At Easter", "all", "children", "look for eggs."],
			[1],
			"*Many children* wäre richtig.",
		),
		choice(
			"t4",
			"Ihr feiert ein Fest aus England nicht. Wie sagst du das freundlich?",
			"We don’t do that at home, but it sounds nice.",
			[
				["That is stupid.", "Das verletzt andere."],
				["Nobody does that.", "Viele Menschen tun es aber."],
			],
			"Erzähl von dir und bleib freundlich.",
		),
	],
	again: "Die Sätze über Feste noch einmal lesen",
	jobs: [
		"Schreib drei Sätze über Weihnachten oder einen Geburtstag. Nutze *many families* oder *my family*.",
		"Vergleiche ein Fest deiner Familie mit *Bonfire Night*. Warum sagst du nicht *everybody*?",
	],
	starts: ["At Christmas many …", "My family …", "On Bonfire Night …"],
	card: "On Bonfire Night we watched fireworks. Snow didn’t like them.",
};

export const ALLTAG: StudioLesson[] = [school, food, clothes, routine, festivals];
