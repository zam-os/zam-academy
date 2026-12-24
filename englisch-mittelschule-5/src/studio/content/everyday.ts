// Second stop, Bristol: Hannah's family, Tom's garden, a day with Sophie,
// numbers and prices, the market and the fridge.
import {
	FRIDGE,
	fridge,
	GOODS,
	market,
	numberMachine,
	ONES,
	openHouse,
	ROOMS,
	STALL,
	schoolShop,
	sophiesDay,
	TENS,
	TOM,
	tomsGarden,
} from "../scenes/bristol";
import type { Control, StudioLesson } from "../types";
import { c, choice, mark, mixer, place, spot, talk, tap, tune, type } from "./make";

const family: StudioLesson = {
	id: "e5m-family-listening",
	topic: "Familie und Nachbarn",
	picture: openHouse,
	explore: {
		kind: "finds",
		spots: [
			{ id: "hannah", x: ROOMS.hannah[0], y: ROOMS.hannah[1], r: 50, label: "~Zimmer oben links", ask: "Oben links:", answer: "Das ist *Hannah*. Sie hat uns eine Nachricht geschickt." },
			{ id: "lucy", x: ROOMS.lucy[0], y: ROOMS.lucy[1], r: 50, label: "~Zimmer oben in der Mitte", ask: "Oben in der Mitte:", answer: "*Lucy* ist Hannahs *twin sister*, ihre Zwillingsschwester." },
			{ id: "tim", x: ROOMS.tim[0], y: ROOMS.tim[1], r: 50, label: "~Zimmer oben rechts", ask: "Oben rechts:", answer: "*Tim* ist ihr *little brother*. Er ist acht." },
			{ id: "sarah", x: ROOMS.sarah[0], y: ROOMS.sarah[1], r: 56, label: "~Wohnzimmer", ask: "Im Wohnzimmer:", answer: "*Sarah* ist Hannahs *mother*." },
			{ id: "paul", x: ROOMS.paul[0], y: ROOMS.paul[1], r: 56, label: "~Küche", ask: "In der Küche:", answer: "*Paul* ist Hannahs *father*. Sarah und Paul sind ihre *parents*." },
			{ id: "green", x: ROOMS.green[0], y: ROOMS.green[1], r: 56, label: "~Haustür nebenan", ask: "Nebenan:", answer: "*Mr Green* ist der *neighbour*. Er hat einen alten Hund." },
		],
	},
	finalLook: "hannah lucy tim sarah paul green",
	hook: "Hannahs Haus ist noch dunkel. Tipp auf die Zimmer und mach Licht. Wer wohnt hier?",
	found: "Fünf Leute wohnen im Haus, dazu ein Nachbar mit Hund. Gleich hörst du Hannahs Nachricht.",
	pieces: [
		{ kind: "listen", title: "Hannahs Nachricht", text: "Hör zu und achte auf drei Dinge: Namen, Verwandtschaft und das Alter von Tim." },
		{
			kind: "text",
			title: "Wörter im Paar lernen",
			text: "Familienwörter merkst du dir am besten zu zweit.",
			chips: [
				[c("subject", "mother"), c("object", "father"), c("owner", "= parents")],
				[c("subject", "sister"), c("object", "brother")],
				[c("subject", "aunt"), c("object", "uncle")],
				[c("subject", "grandmother"), c("object", "grandfather")],
			],
		},
		{
			kind: "text",
			title: "Nicht alles gehört zur Familie",
			look: "green",
			text: "Hör genau hin: Ist jemand aus der *family*, ein *best friend* oder ein *neighbour*?",
			chips: [[c("owner", "our neighbour"), c("subject", "Mr Green"), c("verb", "lives"), c("place", "next door.")]],
		},
	],
	rounds: [
		spot(
			"Wen meint Hannah?",
			"Lies den Satz und tipp auf die richtige Person.",
			"hannah lucy tim sarah paul green",
			[
				["hannah", ...ROOMS.hannah, "~Kind oben links", 46],
				["lucy", ...ROOMS.lucy, "~Kind oben in der Mitte", 46],
				["tim", ...ROOMS.tim, "~Kind oben rechts", 46],
				["sarah", ...ROOMS.sarah, "~Person im Wohnzimmer", 52],
				["paul", ...ROOMS.paul, "~Person in der Küche", 52],
				["green", ...ROOMS.green, "~Person an der Tür nebenan", 52],
			],
			[
				["He is eight years old.", "tim", "Acht Jahre alt ist der kleine Bruder."],
				["She is Hannah’s twin sister.", "lucy", "Eine Zwillingsschwester ist so alt wie Hannah. Sie wohnt neben ihr."],
				["He lives next door.", "green", "*Next door* heißt nebenan."],
				["She is Hannah’s mother.", "sarah", "Such die Frau im Wohnzimmer."],
				["He is Tim’s father.", "paul", "Hannah und Tim haben denselben Vater."],
			],
			"Du kennst jetzt die ganze Familie!",
		),
		place(
			"boxes",
			"Familie oder nicht?",
			"Sortiere die Personen.",
			[
				["fam", "*family*", "subject"],
				["other", "nicht verwandt", "object"],
			],
			[
				["grandmother", "fam", "*Grandmother* ist die Oma."],
				["uncle", "fam", "*Uncle* ist der Onkel."],
				["twin brother", "fam", "*Twin* heißt Zwilling."],
				["aunt", "fam", "*Aunt* ist die Tante."],
				["neighbour", "other", "Mr Green wohnt nur nebenan."],
				["best friend", "other", "Freunde sucht man sich aus."],
				["teacher", "other", "*Teacher* heißt Lehrerin oder Lehrer."],
			],
			"Alle am richtigen Platz.",
		),
		mark(
			"notes",
			"Wer hat falsch notiert?",
			"Leo hat mitgeschrieben. Zwei Notizen stimmen nicht mit der Nachricht überein. Tipp sie an.",
			[
				["parents: Sarah and Paul", "Stimmt, so nennt Hannah ihre Eltern."],
				["brother: Tim, eight", "Stimmt, Tim ist acht."],
				["sister: Lucy, seven", "Lucy ist Hannahs Zwilling. Von sieben sagt Hannah nichts.", true],
				["neighbour: Mr Green", "Stimmt, er wohnt nebenan."],
				["Mr Green: a young cat", "Er hat einen alten Hund.", true],
				["see you on Sunday", "Stimmt, das sagt Hannah am Ende."],
			],
			"Beide Fehler gefunden. Gut zugehört!",
		),
	],
	tips: [
		"Gesucht ist der Name, den Hannah mit *little brother* nennt.",
		"Hör auf den Anfang: *My parents are …*",
		"Das Wort für „Nachbar“ beginnt mit n und hat ein stummes *gh*.",
	],
	slips: [
		"Lucy ist Hannahs Zwilling. Ihr Alter sagt Hannah nicht.",
		"Mr Green ist ein erwachsener Mann von nebenan.",
	],
	transfer: [
		choice(
			"t1",
			"*My father’s sister is Karin.* Wer ist Karin für dich?",
			"my aunt",
			[
				["my grandmother", "Oma ist die Mutter deines Vaters."],
				["my sister", "Sie ist die Schwester deines Vaters, nicht deine."],
			],
			"Die Schwester deines Vaters ist deine Tante: *aunt*.",
		),
		tap(
			"t2",
			"Welche zwei Personen sind *grandparents*?",
			["mother", "grandfather", "uncle", "grandmother", "neighbour"],
			[1, 3],
			"*Grandfather* und *grandmother* sind zusammen die *grandparents*.",
		),
		type(
			"t3",
			"Ergänze: *My mother and my father are my ___.*",
			["parents"],
			"*Parents* heißt Eltern.",
		),
		choice(
			"t4",
			"Jemand sagt sehr schnell: *… my best friend Max plays football …* Was hast du sicher verstanden?",
			"~Es geht um einen Freund namens Max.",
			[
				["~Es geht um den Bruder Max.", "Das Schlüsselwort ist *friend*, nicht *brother*."],
				["~Es geht um den Nachbarn.", "Das Wort *neighbour* kommt nicht vor."],
			],
			"*Best friend* und *Max* sind die Schlüsselwörter.",
		),
	],
	again: "Hannahs Nachricht noch einmal lesen",
	jobs: [
		"Schreib drei Sätze über deine Familie, einen Freund oder deine Nachbarn.",
		"Antworte Hannah: Stell dich und zwei Personen vor.",
	],
	starts: ["My mother is …", "I have got …", "My best friend …", "… lives next door."],
	card: "Hannah’s house is full: five people and a dog next door!",
};

const garden: StudioLesson = {
	id: "e5m-pets-home-scene",
	topic: "Wo ist was? Präpositionen",
	picture: tomsGarden,
	explore: {
		kind: "choose",
		options: [
			{ text: "on", say: "*on the sofa*: Die Katze sitzt auf dem Sofa.", at: [338, 262, 40] },
			{ text: "under", say: "*under the sofa*: Jetzt liegt sie unter dem Sofa.", at: [338, 348, 34] },
			{ text: "behind", say: "*behind the tree*: Sie versteckt sich hinter dem Baum.", at: [612, 140, 60] },
			{ text: "next to", say: "*next to the box*: Sie sitzt neben dem Karton.", at: [644, 366, 34] },
			{ text: "into", say: "*into the box*: Und hopp, sie springt in den Karton hinein!", at: [724, 346, 40] },
		],
	},
	finalLook: "5",
	hook: "Toms Katze versteckt sich gern. Wähle ein Wort: Wo taucht sie auf?",
	found: "Ein kleines Wort, und die Katze sitzt woanders. Solche Wörter heißen Präpositionen.",
	pieces: [
		{
			kind: "text",
			title: "Genau sagen, wo",
			look: "1",
			text: "Die Präposition steht vor dem Ding. Beide zusammen sagen, wo etwas ist.",
			chips: [
				[c("place", "on"), c("object", "the sofa")],
				[c("place", "under"), c("object", "the sofa")],
				[c("place", "behind"), c("object", "the tree")],
			],
		},
		{
			kind: "text",
			title: "Zwei und drei Wörter",
			look: "4",
			text: "Manche Präpositionen bestehen aus mehreren Wörtern. *Between* braucht immer zwei Dinge.",
			chips: [
				[c("place", "in front of"), c("object", "the house", "vor")],
				[c("place", "next to"), c("object", "the tree", "neben")],
				[c("place", "between"), c("object", "the tree and the sofa", "zwischen")],
			],
		},
		{
			kind: "text",
			title: "in oder into?",
			text: "*In* sagt, wo jemand ist. *Into* zeigt eine Bewegung hinein.",
			chips: [
				[c("subject", "The cat"), c("verb", "is"), c("place", "in"), c("object", "the box.")],
				[c("subject", "The cat"), c("verb", "jumps"), c("place", "into"), c("object", "the box.")],
			],
		},
	],
	rounds: [
		spot(
			"Tipp es an!",
			"Lies den Satz. Was ist gemeint?",
			"4 quiz",
			[
				["house", ...TOM.house, "~Haus", 60],
				["dog", ...TOM.dog, "~Hund", 60],
				["sofa", ...TOM.sofa, "~Sofa", 50],
				["bike", ...TOM.bike, "~Fahrrad", 54],
				["tree", ...TOM.tree, "~Baum", 66],
				["box", ...TOM.box, "~Karton", 50],
			],
			[
				["It is in front of the house.", "dog", "*In front of* heißt vor. Was ist vor dem Haus?"],
				["It is between the sofa and the tree.", "bike", "*Between* heißt zwischen."],
				["It is behind the fence.", "house", "*Behind* heißt hinter, *fence* ist der Zaun."],
				["The cat is next to it.", "box", "Schau, neben welchem Ding die Katze sitzt."],
				["It is big and next to the bike.", "tree", "Neben dem Fahrrad steht etwas sehr Großes."],
			],
			"Du findest in Toms Garten alles.",
		),
		mixer(
			"Beschreibe den Garten",
			"Wähle die passende Präposition.",
			null,
			[
				["The dog sits", [
					["in front of", "Der Hund sitzt vor dem Haus.", true],
					["behind", "*Behind* heißt hinter. Dann sähst du ihn kaum."],
				], "the house."],
				["The bike stands", [
					["next to", "Das Fahrrad steht neben dem Baum.", true],
					["under", "*Under* heißt unter."],
				], "the tree."],
				["The cat jumps", [
					["into", "Sie springt in den Karton hinein.", true],
					["between", "*Between* braucht zwei Dinge."],
				], "the box."],
			],
			"So genau findet jeder den Weg durch Toms Garten.",
		),
		place(
			"rows",
			"Gegensätze und Partner",
			"Lege das englische Wort zur deutschen Bedeutung.",
			[
				["a", "auf", "subject"],
				["b", "unter", "object"],
				["c", "hinter", "owner"],
				["d", "zwischen", "time"],
				["e", "hinein", "verb"],
			],
			[
				["on", "a", "*On the sofa* war die Katze gut zu sehen."],
				["under", "b", "*Under the sofa* war sie fast versteckt."],
				["behind", "c", "*Behind the tree* sah man nur den Schwanz."],
				["between", "d", "Links etwas, rechts etwas, und du bist mittendrin."],
				["into", "e", "*Into* zeigt eine Bewegung."],
			],
			"Fünf Präpositionen sicher im Kopf!",
		),
	],
	tips: [
		"Links vom Fahrrad steht ein Sofa. Und rechts?",
		"„Vor“ besteht aus drei Wörtern: *in … of*.",
		"„Neben“ hat zwei Wörter. Das zweite ist *to*.",
	],
	slips: [
		"*Under* heißt unter. Schau, was neben dem Fahrrad steht.",
		"Vor dem Hund ist nur Wiese.",
	],
	transfer: [
		choice(
			"t1",
			"Dein Heft liegt zwischen zwei Büchern. Was sagst du?",
			"It is between the books.",
			[
				["It is next to the books.", "*Next to* heißt nur neben. Es liegt aber in der Mitte."],
				["It is into the books.", "*Into* passt nur zu einer Bewegung."],
			],
			"Zwei Bücher, eins links und eins rechts: *between*.",
		),
		tap(
			"t2",
			"Welche zwei Sätze zeigen eine Bewegung?",
			["Luna runs into the kitchen.", "The ball is under the bed.", "The dog jumps into the car.", "A photo is on the wall."],
			[0, 2],
			"*Into* zeigt: Jemand geht oder springt hinein.",
		),
		type(
			"t3",
			"Das Buch liegt auf dem Tisch: *The book is ___ the desk.*",
			["on"],
			"Auf einer Fläche heißt es *on*.",
		),
	],
	again: "Die Beschreibung von Toms Garten noch einmal lesen",
	jobs: [
		"Beschreibe Toms Garten oder dein Zimmer mit drei Präpositionen.",
		"Ein Tier ist weg! Erzähle: Wo sucht ihr und wo ist es am Ende?",
	],
	starts: ["The dog is in front of …", "My desk is next to …", "We look under …", "It runs into …"],
	card: "Where is the cat? Look into the box!",
};

const daily: StudioLesson = {
	id: "e5m-meals-daily-routine",
	topic: "Tagesablauf und Mahlzeiten",
	picture: sophiesDay,
	explore: {
		kind: "beats",
		calls: ["Frühstück", "Mittag in der Schule", "Nachmittag", "Abend"],
		captions: [
			"Sieben Uhr in York: *I get up.*",
			"*I have breakfast.* Es gibt Toast mit Honig.",
			"Halb eins: *I have lunch at school.* Käsebrot, Obst und Wasser.",
			"*I do my homework.* Der Hund wartet schon.",
			"Sechs Uhr: *We have dinner.* Jetzt gibt es warmes Essen.",
		],
	},
	finalLook: "4",
	hook: "Begleite Sophie durch ihren Tag. Welche Wörter stehen oben im Bild?",
	found: "Fünf feste Wendungen für einen ganzen Tag: *get up, have breakfast, have lunch, do my homework, have dinner*.",
	pieces: [
		{
			kind: "text",
			title: "Feste Paare",
			text: "Diese Verben und Nomen gehören zusammen. Lerne sie als ein Stück.",
			chips: [
				[c("verb", "have"), c("object", "breakfast / lunch / dinner")],
				[c("verb", "do"), c("object", "my homework")],
				[c("verb", "go"), c("place", "to bed")],
			],
		},
		{
			kind: "text",
			title: "Vorsicht, Hausaufgaben!",
			text: "Auf Deutsch machst du Hausaufgaben. Auf Englisch heißt es immer *do*, nie *make*.",
			look: "3",
		},
		{
			kind: "text",
			title: "Zwei Länder, zwei Gewohnheiten",
			text: "In Großbritannien nehmen viele Kinder mittags ein *packed lunch* mit und essen abends warm. In Deutschland essen viele Familien mittags warm. Beides ist normal.",
			look: "2",
		},
	],
	rounds: [
		place(
			"steps",
			"Sophies Tag",
			"Bringe die Sätze in die richtige Reihenfolge.",
			[
				["s1", "7 Uhr", "time"],
				["s2", "danach", "time"],
				["s3", "halb eins", "time"],
				["s4", "am Nachmittag", "time"],
				["s5", "6 Uhr abends", "time"],
			],
			[
				["I get up.", "s1", "Zuerst muss Sophie aus dem Bett."],
				["I have toast for breakfast.", "s2", "*Breakfast* ist das Frühstück."],
				["I have lunch at school.", "s3", "*Lunch* ist das Mittagessen."],
				["I do my homework.", "s4", "Hausaufgaben kommen nach der Schule."],
				["We have dinner together.", "s5", "*Dinner* ist das Abendessen."],
			],
			"Ein ganzer Tag in der richtigen Ordnung!",
		),
		place(
			"boxes",
			"have, do oder go?",
			"Welches Verb gehört dazu?",
			[
				["have", "*have*", "object"],
				["do", "*do*", "verb"],
				["go", "*go*", "place"],
			],
			[
				["breakfast", "have", "Mahlzeiten stehen mit *have*."],
				["lunch", "have", "Mahlzeiten stehen mit *have*."],
				["dinner", "have", "Mahlzeiten stehen mit *have*."],
				["my homework", "do", "Für Aufgaben nimmst du *do*."],
				["to bed", "go", "Ins Bett geht man, auch auf Englisch."],
				["to school", "go", "Zur Schule geht man, auch auf Englisch."],
			],
			"Jedes Paar sitzt.",
		),
		talk(
			"Interview mit Sophie",
			"Sophie fragt nach deinem Tag. Antworte passend.",
			"sophie",
			"mia",
			[
				["What time do you get up?", [
					["I get up at half past six.", "Uhrzeit genannt, Frage beantwortet.", true],
					["I go to bed at nine.", "Das ist der Abend. Sophie fragt nach dem Aufstehen."],
				]],
				["What do you have for breakfast?", [
					["I have bread and milk.", "Das passt zum Frühstück.", true],
					["I do bread and milk.", "Bei Mahlzeiten heißt es *have*."],
				]],
				["What do you do in the afternoon?", [
					["I do my homework.", "Richtig mit *do*.", true],
					["I make my homework.", "So denkt man auf Deutsch. Englisch nimmt *do*."],
				]],
			],
			"Me too! And then I walk our dog.",
			"Ein echtes Gespräch über deinen Tag!",
		),
	],
	tips: [
		"Welches Verb stand im Bild mit dem Heft?",
		"„Aufstehen“ heißt *… up*.",
		"Schau auf den Tisch im Bild: Käsebrot und noch etwas Gesundes oder etwas zu trinken.",
	],
	slips: [
		"„Machen“ heißt hier nicht *make*.",
		"*Take* heißt nehmen.",
	],
	transfer: [
		choice(
			"t1",
			"Deine Familie isst mittags warm, Sophies Familie abends. Welcher Satz passt?",
			"We have a hot lunch, but Sophie has a hot dinner.",
			[
				["Sophie’s lunch is wrong.", "Falsch ist keine der Gewohnheiten. Vergleiche nur."],
				["We make a hot lunch at six.", "Mittags ist nicht sechs Uhr, und bei Mahlzeiten steht *have*."],
			],
			"So vergleichst du freundlich: *We …, but Sophie …*",
		),
		type(
			"t2",
			"Ergänze das Verb: *At six we ___ dinner.*",
			["have", "eat"],
			"Bei Mahlzeiten steht meist *have*.",
		),
		tap(
			"t3",
			"Ein Teil ist falsch. Tipp ihn an.",
			["In the evening", "I make", "my homework."],
			[1],
			"Es heißt *I do my homework*.",
		),
	],
	again: "Sophies Tag noch einmal lesen",
	jobs: [
		"Erzähle laut von deinem Tag mit drei Uhrzeiten. Schreib Stichpunkte auf.",
		"Vergleiche in vier Sätzen: Was isst Sophie, was isst du?",
	],
	starts: ["I get up at …", "I have … for breakfast.", "Sophie has …, but I …"],
	card: "Toast with honey, then school. What a good day!",
};

const MACHINE: Control[] = [
	{ id: "t", label: "Zehner", stops: ["20", "30", "40", "50", "60", "70", "80", "90"], slider: true },
	{ id: "o", label: "Einer", stops: ["0", "1", "2", "3", "4", "5", "6", "7", "8", "9"], slider: true },
];
const spoken = ([t, o]: number[]): string => (o ? `${TENS[t]}-${ONES[o]}` : TENS[t]);
const is =
	(value: number) =>
	([t, o]: number[]): boolean =>
		(t + 2) * 10 + o === value;
const numbers: StudioLesson = {
	id: "e5m-numbers-prices",
	topic: "Zahlen bis 100 und Preise",
	picture: numberMachine,
	explore: {
		kind: "tune",
		controls: MACHINE,
		start: [0, 1],
		read: (setting) => `Gesprochen: *${spoken(setting)}*`,
		goal: is(48),
	},
	finalLook: "t2 o8",
	hook: "Dreh an der Zahlenmaschine und stell 48 ein. Wie schreibt man das auf Englisch?",
	found: "*forty-eight*: erst der Zehner, dann ein Bindestrich, dann der Einer.",
	pieces: [
		{
			kind: "text",
			title: "Erst der Zehner",
			text: "Auf Deutsch sagst du achtundvierzig. Englisch geht andersherum: erst vierzig, dann acht.",
			chips: [[c("subject", "forty"), c("plain", "-"), c("object", "eight")]],
		},
		{
			kind: "text",
			title: "Drei Stolpersteine",
			look: "t2 o0",
			text: "Pass beim Schreiben auf: *forty* hat kein u, *fifty* hat ein f und *eighty* nur ein t.",
			chips: [[c("subject", "**for**ty"), c("subject", "fi**f**ty"), c("subject", "eigh**t**y")]],
		},
		{
			kind: "text",
			title: "13 oder 30?",
			look: "t1 o0",
			text: "*-teen* gehört zu 13 bis 19, *-ty* zu den Zehnern.",
			chips: [
				[c("object", "thirteen", "13"), c("subject", "thirty", "30")],
				[c("object", "fourteen", "14"), c("subject", "forty", "40")],
			],
		},
		{
			kind: "text",
			title: "Pfund und Pence",
			look: "t5 o5",
			text: "In Großbritannien zahlst du mit *pounds* (£) und *pence* (p). £1 hat 100 p.",
			chips: [[c("owner", "four pounds seventy-five", "£4 und 75 p")]],
		},
	],
	rounds: [
		tune(
			"Zahlen-Diktat",
			"Lies die Zahl und stell sie ein.",
			MACHINE,
			[0, 0],
			([t, o]) => `Eingestellt: ${(t + 2) * 10 + o}`,
			[
				["seventy-six", is(76), "*Seventy* ist 70, *six* ist 6."],
				["fifty-nine", is(59), "*Fifty* ist 50. Der Einer kommt danach."],
				["ninety-four", is(94), "*Ninety* ist 90, *four* ist 4."],
				["eighty-three", is(83), "Nicht verdrehen: *eighty* ist der Zehner."],
				["~Rucksack £28 und Wörterbuch £12: Wie viele Pfund zusammen?", is(40), "Rechne 28 + 12."],
			],
			"Fünf Zahlen richtig eingestellt. Die Maschine läuft!",
			{ look: ([t, o]) => `t${t} o${o} quiz` },
		),
		spot(
			"Im Schulladen",
			"Lies den Preis und tipp auf die Ware.",
			"0",
			[
				["exercise", GOODS.exercise[0], GOODS.exercise[1] - 8, "~grünes Heft", 80, 104],
				["pencilcase", GOODS.pencilcase[0], GOODS.pencilcase[1] - 8, "~rotes Federmäppchen", 80, 104],
				["ruler", GOODS.ruler[0], GOODS.ruler[1] - 8, "~Lineal", 80, 104],
				["pencils", GOODS.pencils[0], GOODS.pencils[1] - 8, "~Buntstifte", 80, 104],
				["backpack", GOODS.backpack[0], GOODS.backpack[1] - 8, "~Rucksack", 80, 104],
				["dictionary", GOODS.dictionary[0], GOODS.dictionary[1] - 8, "~Wörterbuch", 80, 104],
			],
			[
				["It is ninety pence.", "ruler", "*Ninety pence* sind 90 p."],
				["It is twenty-eight pounds.", "backpack", "*Twenty-eight* ist 28."],
				["It is eighty-five pence.", "exercise", "*Eighty-five* ist 85, erst die 80, dann die 5."],
				["They are four pounds fifty.", "pencils", "Vier Pfund und 50 Pence."],
				["It is twelve pounds.", "dictionary", "*Twelve* ist 12."],
			],
			"Eingekauft! Du kannst englische Preise lesen.",
			schoolShop,
		),
		mark(
			"text",
			"Rechtschreib-Kontrolle",
			"Drei Zahlwörter sind falsch geschrieben. Tipp sie an.",
			[
				["forty-two", "Richtig: ohne u und mit Bindestrich."],
				["fourty-one", "*Forty* schreibt man ohne u.", true],
				["ninety-six", "Richtig geschrieben."],
				["fivety-three", "Aus *five* wird *fifty* mit f.", true],
				["eighty-eight", "Richtig, mit einem t."],
				["sixty five", "Hier fehlt der Bindestrich.", true],
				["one hundred", "Richtig: 100."],
			],
			"Drei Fehler, alle erwischt!",
		),
	],
	tips: [
		"Beginne mit dem Zehner, und zwar ohne u.",
		"60 ist *sixty*, 5 ist *five*. Dazwischen gehört ein Strich.",
		"Rechne 28 + 12.",
	],
	slips: [
		"Bei 40 fällt das u weg: *forty*.",
		"Das ist 84. Zehner und Einer sind verdreht.",
	],
	transfer: [
		choice(
			"t1",
			"Jemand ruft: *Thirteen pounds, please!* Was legst du hin?",
			"£13",
			[
				["£30", "30 heißt *thirty*. Hier hörst du *-teen*."],
				["£3", "3 heißt *three*."],
			],
			"*Thirteen* ist 13, *thirty* ist 30.",
		),
		type(
			"t2",
			"Schreib 73 als englisches Wort.",
			["seventy-three"],
			"*seventy-three*, mit Bindestrich.",
		),
		tap(
			"t3",
			"Du hast £10. Welche zwei Dinge kannst du dir einzeln leisten?",
			["backpack: £28", "pencil case: £6", "dictionary: £12", "ruler: 90 p"],
			[1, 3],
			"£6 und 90 p sind weniger als £10.",
		),
		choice(
			"t4",
			"Du kaufst ein Heft (85 p) und zahlst mit £1. Wie viel bekommst du zurück?",
			"fifteen pence",
			[
				["fifty pence", "*Fifty* ist 50. Rechne 100 − 85."],
				["five pence", "Rechne noch einmal: 100 − 85."],
			],
			"100 − 85 = 15: *fifteen pence*.",
		),
	],
	again: "Die Preisliste noch einmal lesen",
	jobs: [
		"Schreib 15, 42, 79, 86 und 100 als Wörter und nenne drei Preise.",
		"Du hast £35 und kaufst drei Dinge. Reicht das Geld? Rechne auf Englisch vor.",
	],
	starts: ["15 = …", "A ruler is … pence.", "I buy …", "Together that is …"],
	card: "A new pencil case: six pounds. Forty-eight stickers: free!",
};

const shopping: StudioLesson = {
	id: "e5m-shopping-quantities",
	topic: "Einkaufen: much und many",
	picture: market,
	explore: {
		kind: "finds",
		spots: [
			{ id: "apples", x: STALL.apples[0], y: STALL.apples[1], r: 54, label: "~Äpfel", ask: "apples:", answer: "Eins, zwei, drei … Äpfel kannst du zählen: *how many apples?*" },
			{ id: "milk", x: STALL.milk[0], y: STALL.milk[1], r: 54, label: "~Milch", ask: "milk:", answer: "Milch kannst du nicht einzeln zählen: *how much milk?*" },
			{ id: "eggs", x: STALL.eggs[0], y: STALL.eggs[1], r: 54, label: "~Eier", ask: "eggs:", answer: "Ein Ei, zwei Eier: *how many eggs?*" },
			{ id: "cheese", x: STALL.cheese[0], y: STALL.cheese[1], r: 54, label: "~Käse", ask: "cheese:", answer: "Käse schneidest du ab, du zählst ihn nicht: *how much cheese?*" },
			{ id: "bread", x: STALL.bread[0], y: STALL.bread[1], r: 54, label: "~Brot", ask: "bread:", answer: "*Bread* ist im Englischen nicht zählbar: *how much bread?*" },
		],
	},
	finalLook: "apples milk eggs cheese bread",
	hook: "Tipp auf die Waren am Marktstand. Wann heißt es *many*, wann *much*?",
	found: "Zählbar oder nicht? Das entscheidet: *many* für Äpfel und Eier, *much* für Milch und Käse.",
	pieces: [
		{
			kind: "text",
			title: "many oder much",
			text: "*Many* steht vor Dingen, die du zählen kannst. *Much* steht vor allem, was du nicht einzeln zählst.",
			chips: [[c("subject", "How many"), c("object", "apples?")], [c("owner", "How much"), c("object", "milk?")]],
		},
		{
			kind: "text",
			title: "a lot of passt immer",
			look: "apples milk",
			text: "In einer Aussage kannst du für beides *a lot of* oder *lots of* sagen.",
			chips: [[c("verb", "a lot of"), c("object", "apples")], [c("verb", "lots of"), c("object", "milk")]],
		},
		{
			kind: "text",
			title: "Höflich einkaufen",
			text: "Mit *I’d like* bestellst du höflich. Nach dem Preis fragst du mit *much*.",
			chips: [
				[c("subject", "I’d like"), c("object", "six apples,"), c("plain", "please.")],
				[c("owner", "How much"), c("verb", "is that?")],
			],
		},
	],
	rounds: [
		place(
			"boxes",
			"much oder many?",
			"Lege jede Ware in den richtigen Korb.",
			[
				["many", "*how many …?*", "subject"],
				["much", "*how much …?*", "owner"],
			],
			[
				["bananas", "many", "Eine Banane, zwei Bananen: zählbar."],
				["bottles", "many", "Eine Flasche, zwei Flaschen: zählbar."],
				["sandwiches", "many", "Ein Sandwich, zwei Sandwiches: zählbar."],
				["water", "much", "Wasser zählst du nicht. Du zählst nur Flaschen."],
				["money", "much", "*Money* ist nicht zählbar, nur Münzen sind es."],
				["orange juice", "much", "Saft zählst du nicht. Du zählst nur Gläser."],
			],
			"Zwei volle Körbe, kein Fehler!",
		),
		talk(
			"Mia am Marktstand",
			"Du bist Mia. Kaufe höflich ein.",
			"grace",
			"mia",
			[
				["Hello! Can I help you?", [
					["Yes, I’d like six apples, please.", "Höflich mit *I’d like* und *please*.", true],
					["Give me six apples!", "Das klingt unhöflich. Nimm *I’d like* und *please*."],
				]],
				["Here you are. Anything else?", [
					["Have you got orange juice?", "So fragst du, ob es etwas gibt.", true],
					["Goodbye, Mia!", "Mia bist du selbst, und du bist noch nicht fertig."],
				]],
				["Yes, but only two small bottles.", [
					["Two bottles, please. How much is that?", "Nach dem Preis fragst du mit *How much*.", true],
					["Two bottles, please. How many is that?", "Bei Preisen heißt es *How much*."],
				]],
				["Five pounds, please.", [
					["Here you are. Thank you!", "Bezahlt und bedankt.", true],
					["Not at all!", "Das sagst du, wenn dir jemand dankt."],
				]],
			],
			"Thank you! Have a nice day!",
			"Höflich bestellt, nach dem Preis gefragt, bezahlt. Prima!",
		),
		mixer(
			"Der Einkaufszettel",
			"Welches Wort passt in den Satz?",
			null,
			[
				["We haven’t got", [
					["much", "Milch ist nicht zählbar.", true],
					["many", "*Many* passt nur zu zählbaren Dingen."],
				], "milk."],
				["How", [
					["many", "Eier kannst du zählen.", true],
					["much", "*Much* passt nicht zu zählbaren Dingen."],
				], "eggs do we need?"],
				["I’d like", [
					["a lot of", "*A lot of* passt in Aussagen immer.", true],
					["much", "Bananen kannst du zählen."],
				], "bananas, please."],
			],
			"Der Zettel ist fertig, der Korb kann kommen.",
		),
	],
	tips: [
		"Milch ist nicht zählbar, Äpfel sind zählbar.",
		"Nach dem Preis fragst du immer mit demselben Wort.",
		"Flaschen kannst du zählen: eins, zwei …",
	],
	slips: [
		"Hier sind die beiden Wörter vertauscht.",
		"*Money* ist nicht zählbar.",
	],
	transfer: [
		choice(
			"t1",
			"Ihr plant eine Klassenparty. Wie fragst du nach der Zahl der Kinder?",
			"How many children are there?",
			[
				["How much children are there?", "Kinder kannst du zählen."],
				["How many money is there?", "Du fragst nach Kindern, nicht nach Geld."],
			],
			"*Children* ist zählbar: *How many*.",
		),
		tap(
			"t2",
			"Welche zwei Wörter passen zu *much*?",
			["apples", "food", "books", "water", "tickets"],
			[1, 3],
			"*Food* und *water* sind nicht zählbar.",
		),
		type(
			"t3",
			"Ergänze: *Excuse me, how ___ is this T-shirt?*",
			["much"],
			"Du fragst nach dem Preis: *How much*.",
		),
		type(
			"t4",
			"Ergänze ein Wort: *We need a lot ___ apples.*",
			["of"],
			"*A lot of* besteht aus drei Wörtern.",
		),
	],
	again: "Das Gespräch am Marktstand noch einmal lesen",
	jobs: [
		"Spiel einen kleinen Einkauf laut vor und schreib deinen Dialog auf.",
		"Kaufe für eine Klassenparty ein. Benutze *much, many* und *a lot of*.",
	],
	starts: ["Hello! Can I help you?", "I’d like …, please.", "How much is …?", "Here you are."],
	card: "I’d like six apples, please. How much is that?",
};

const amounts: StudioLesson = {
	id: "e5m-some-any-no-this-that",
	topic: "some, any, no, this, that",
	picture: fridge,
	explore: {
		kind: "finds",
		spots: [
			{ id: "juice", x: FRIDGE.juice[0], y: FRIDGE.juice[1], r: 50, label: "~Orangensaft im Kühlschrank", ask: "Saft?", answer: "*There is some orange juice.* Es ist welcher da." },
			{ id: "eggs", x: FRIDGE.eggs[0], y: FRIDGE.eggs[1], r: 50, label: "~Eier im Kühlschrank", ask: "Eier?", answer: "*There are some eggs.* Es sind ein paar da." },
			{ id: "cheese", x: FRIDGE.cheese[0], y: FRIDGE.cheese[1], r: 50, label: "~leerer Teller im Kühlschrank", ask: "Käse?", answer: "*There isn’t any cheese.* Nur ein paar Krümel." },
			{ id: "chocolate", x: FRIDGE.chocolate[0], y: FRIDGE.chocolate[1], r: 50, label: "~leerer Platz im Kühlschrank", ask: "Schokolade?", answer: "*There is no chocolate!* Ganz weg." },
			{ id: "apple", x: FRIDGE.apple[0], y: FRIDGE.apple[1], r: 46, label: "~Apfel auf Mias Teller", ask: "Nah bei Mia:", answer: "*This apple is red.* Er liegt direkt vor ihr." },
			{ id: "melon", x: FRIDGE.melon[0], y: FRIDGE.melon[1], r: 52, label: "~Melone auf dem Tisch hinten", ask: "Weiter weg:", answer: "*That melon is big.* Sie liegt dort drüben." },
		],
	},
	finalLook: "juice eggs cheese chocolate apple melon",
	hook: "Was ist noch im Kühlschrank? Tipp alles an und lies die kleinen Wörter.",
	found: "Etwas ist da: *some*. Nichts ist da: *not any* oder *no*.",
	pieces: [
		{
			kind: "text",
			title: "some: Es ist etwas da",
			look: "juice eggs",
			text: "*Some* steht in Aussagen ohne *not*. Auch wenn du etwas anbietest, sagst du *some*.",
			chips: [[c("subject", "There are"), c("place", "some"), c("object", "eggs.")], [c("subject", "Would you like"), c("place", "some"), c("object", "tea?")]],
		},
		{
			kind: "text",
			title: "any: Fragen und not",
			look: "cheese",
			text: "*Any* steht in Fragen und nach *not*.",
			chips: [[c("subject", "Are there"), c("time", "any"), c("object", "eggs?")], [c("subject", "There isn’t"), c("time", "any"), c("object", "cheese.")]],
		},
		{
			kind: "text",
			title: "no: kürzer verneint",
			look: "chocolate",
			text: "*No* verneint ganz allein. Ein *not* daneben wäre doppelt.",
			chips: [[c("subject", "There is"), c("verb", "no"), c("object", "chocolate.")]],
		},
		{
			kind: "text",
			title: "Hier und dort",
			look: "apple melon",
			text: "*This* zeigt auf ein Ding ganz nah bei dir, *that* auf eins weiter weg.",
			chips: [[c("owner", "this"), c("object", "apple", "nah")], [c("owner", "that"), c("object", "melon", "weiter weg")]],
		},
	],
	rounds: [
		place(
			"boxes",
			"some oder any?",
			"Was gehört in die Lücke?",
			[
				["some", "*some*", "place"],
				["any", "*any*", "time"],
			],
			[
				["I have got … apples.", "some", "Eine Aussage ohne *not*."],
				["There is … juice.", "some", "Es ist welcher da."],
				["Would you like … cake?", "some", "Du bietest etwas an."],
				["Is there … milk?", "any", "Eine Frage nach etwas Unbekanntem."],
				["There aren’t … pens.", "any", "Hier steckt ein *not* in *aren’t*."],
				["I haven’t got … paper.", "any", "Hier steckt ein *not* in *haven’t*."],
			],
			"Sechs Lücken richtig gefüllt.",
		),
		mark(
			"text",
			"Doppelt verneint",
			"Zwei Sätze sind falsch. Tipp sie an.",
			[
				["There is no butter.", "Richtig: *no* verneint allein."],
				["There isn’t no milk.", "*Isn’t* und *no* verneinen doppelt.", true],
				["Are there any eggs?", "Richtig: Frage mit *any*."],
				["We haven’t got some tea.", "Nach *not* steht *any*.", true],
				["There isn’t any cheese.", "Richtig: *not* mit *any*."],
			],
			"Gut geprüft! Einmal verneinen genügt.",
		),
		mixer(
			"In der Küche",
			"Stell die Sätze richtig zusammen.",
			null,
			[
				["Look at", [
					["this", "Der Apfel liegt in Mias Hand, also ganz nah.", true],
					["that", "*That* zeigt auf etwas weiter weg."],
				], "apple here in my hand."],
				["Can you see", [
					["that", "Die Melone liegt dort drüben.", true],
					["this", "*Over there* heißt dort drüben, also nicht nah."],
				], "melon over there?"],
				["Oh dear, there is", [
					["no", "*No* verneint allein.", true],
					["any", "*Any* braucht ein *not* oder eine Frage."],
				], "chocolate!"],
			],
			"Alles richtig. Zeit für den Einkaufszettel!",
		),
	],
	tips: [
		"Es sind mehrere Bananen: *Are there*. Welches Wort steht in Fragen?",
		"Nach *isn’t* steht dasselbe Wort wie in Fragen.",
		"Der Apfel ist in deiner Hand, also ganz nah.",
	],
	slips: [
		"*Bananas* ist Mehrzahl, also *Are there*.",
		"*Aren’t* und *no* verneinen doppelt.",
	],
	transfer: [
		choice(
			"t1",
			"Du bietest deinem Gast Tee an. Was sagst du?",
			"Would you like some tea?",
			[
				["There is no tea.", "Damit sagst du, dass kein Tee da ist."],
				["Look at that tea!", "Damit zeigst du nur auf Tee."],
			],
			"Bei einem Angebot steht *some*, auch in der Frage.",
		),
		type(
			"t2",
			"Sag es mit einem Wort: *There isn’t any bread* bedeutet *There is ___ bread.*",
			["no"],
			"*No* ersetzt *not … any*.",
		),
		tap(
			"t3",
			"In welchen zwei Sätzen ist das Ding weit weg?",
			["This pen is blue.", "Look at that bus over there.", "I like this book in my bag.", "That shop across the street is new."],
			[1, 3],
			"*That* zeigt auf etwas weiter weg.",
		),
		choice(
			"t4",
			"Was fehlt? *Have you got ___ pets?*",
			"any",
			[
				["no", "*No* verneint. Du möchtest aber fragen."],
				["this", "*This* zeigt auf ein einziges Ding."],
			],
			"In Fragen steht *any*.",
		),
	],
	again: "Den Blick in den Kühlschrank noch einmal lesen",
	jobs: [
		"Schreib drei Sätze über deine Schultasche mit *some, any* und *no*.",
		"Ihr wollt kochen und prüft den Vorrat. Schreib den Dialog dazu.",
	],
	starts: ["I have got some …", "I haven’t got any …", "There is no …", "Look at that …"],
	card: "There is no chocolate! But I have got some apples.",
};

export const EVERYDAY = [family, garden, daily, numbers, shopping, amounts];
