// Third stop, Oakfield School: the day, the rooms, times and numbers, the way
// to school and how to learn words.
import { COLUMNS } from "../scenes/bristol";
import {
	catRoom,
	clockFace,
	HIDDEN,
	LINES,
	mindMap,
	schoolDay,
	timetable,
	wayChart,
} from "../scenes/oakfield";
import type { StudioLesson } from "../types";
import { c, choice, mixer, place, spot, talk, tap, type } from "./make";

const day: StudioLesson = {
	id: "e5-school-life",
	topic: "Schulalltag und Anmeldeformular",
	picture: schoolDay,
	explore: {
		kind: "slide",
		from: "Morgen",
		to: "Nachmittag",
		label: "Uhrzeit",
		stops: [
			"8.45 Uhr: *registration*. Mr Evans schaut, ob alle da sind.",
			"10.30 Uhr: *morning break*. Zwanzig Minuten Pause im Hof.",
			"12.20 Uhr: *lunch break*. Essen gibt es in der *canteen*.",
			"14.50 Uhr: *after-school club*. Hier wird ein Roboter gebaut.",
		],
		goal: 3,
	},
	finalLook: "3",
	hook: "Ein Tag an der Oakfield School. Was ist anders als bei dir?",
	found: "Uniform, Mittagessen in der Schule und danach ein Club: So sieht dort ein normaler Tag aus.",
	pieces: [
		{
			kind: "text",
			title: "Ab Year 7",
			text: "In England und Wales wechseln Kinder mit elf Jahren an die *secondary school*. Dort beginnt *Year 7*.",
			chips: [[c("subject", "primary school"), c("time", "→"), c("object", "secondary school")]],
		},
		{
			kind: "text",
			title: "School uniform",
			text: "Fast alle tragen Schuluniform: Blazer oder Poloshirt, oft mit Krawatte.",
			look: "0",
		},
		{
			kind: "text",
			title: "Ein Formular ausfüllen",
			text: "Für einen Club meldest du dich mit einem Formular an. Diese Wörter stehen fast immer darauf.",
			chips: [
				[c("subject", "First name", "Vorname"), c("subject", "Surname", "Nachname")],
				[c("object", "Form", "Klasse"), c("object", "Emergency contact", "Notfallnummer")],
			],
		},
		{
			kind: "text",
			title: "Clubs am Nachmittag",
			text: "Nach dem Unterricht darfst du wählen: Theater, Robotik oder Fußball.",
			chips: [[c("verb", "Drama Club"), c("verb", "Robotics Club"), c("verb", "Football Club")]],
		},
	],
	rounds: [
		place(
			"steps",
			"Der Tag in Oakfield",
			"Ordne den Tag vom Morgen bis zum Nachmittag.",
			[
				["s1", "1", "time"],
				["s2", "2", "time"],
				["s3", "3", "time"],
				["s4", "4", "time"],
				["s5", "5", "time"],
			],
			[
				["registration", "s1", "Zuerst wird geschaut, ob alle da sind."],
				["morning lessons", "s2", "Der Unterricht am Vormittag beginnt um neun."],
				["lunch break", "s3", "Gegessen wird um 12.20 Uhr."],
				["afternoon lessons", "s4", "Nach dem Essen geht der Unterricht weiter."],
				["after-school clubs", "s5", "*After school* heißt nach der Schule."],
			],
			"Ein ganzer Schultag, richtig sortiert.",
		),
		place(
			"rows",
			"Olivers Anmeldung",
			"Fülle das Formular für Oliver Bennett aus.",
			[
				["first", "*First name:*", "subject"],
				["sur", "*Surname:*", "subject"],
				["age", "*Age:*", "time"],
				["form", "*Form:*", "object"],
				["club", "*Chosen club:*", "verb"],
			],
			[
				["Oliver", "first", "Der Vorname steht ganz vorn."],
				["Bennett", "sur", "*Surname* ist der Familienname."],
				["11", "age", "*Age* heißt Alter."],
				["7B", "form", "*Form* ist hier die Klasse."],
				["Robotics Club", "club", "*Chosen* heißt gewählt."],
			],
			"Das Formular ist vollständig. Oliver ist angemeldet!",
		),
		talk(
			"Du willst in den Club",
			"Mr Evans füllt das Formular für dich aus.",
			"evans",
			"leo",
			[
				["What’s your surname, please?", [
					["It’s Miller.", "Genau, das ist der Familienname.", true],
					["It’s Leo.", "Leo ist dein Vorname, also *first name*."],
				]],
				["Which form are you in?", [
					["I’m in Form 7B.", "*Form* heißt Klasse.", true],
					["I’m in the form.", "Mr Evans will wissen, in welche Klasse du gehst."],
				]],
				["Which club would you like to join?", [
					["The Robotics Club, please.", "Du nennst deinen Club und sagst *please*.", true],
					["On Wednesday.", "Das ist der Tag. Gefragt ist der Club."],
				]],
			],
			"Great! We meet on Wednesday at ten to three.",
			"Du bist dabei. Viel Spaß beim Bauen!",
		),
	],
	tips: [
		"Es ist der Name, den oft die ganze Familie trägt.",
		"Such auf der Karte nach *Surname*.",
		"Das Wort klingt ein wenig wie „Kantine“.",
		"Such im Text nach *Robotics Club*.",
	],
	transfer: [
		choice(
			"t1",
			"Auf einem Formular steht *Emergency contact*. Was trägst du ein?",
			"~die Telefonnummer deiner Eltern",
			[
				["~dein Lieblingsfach", "*Emergency* heißt Notfall."],
				["~deinen Vornamen", "Dafür gibt es das Feld *First name*."],
			],
			"Im Notfall ruft die Schule dort an.",
		),
		choice(
			"t2",
			"Der Club dauert von 14.50 bis 15.50 Uhr. Wie lange ist das?",
			"one hour",
			[
				["two hours", "Zähle von 14.50 bis 15.50 Uhr."],
				["half an hour", "Das wäre um 15.20 Uhr zu Ende."],
			],
			"Von 14.50 bis 15.50 Uhr ist es eine Stunde.",
		),
		tap(
			"t3",
			"Was gibt es an Olivers Schule, an vielen bayerischen Schulen aber nicht? Tipp es an.",
			["Pupils have maths lessons.", "Pupils wear a blazer and a tie.", "There is a break in the morning."],
			[1],
			"Die Schuluniform ist der große Unterschied.",
		),
		type(
			"t4",
			"Wie heißt der Vorname auf dem Formular? Ergänze: *___ name*",
			["First", "first name"],
			"*First name* ist der Vorname.",
		),
	],
	again: "Tagesplan und Anmeldekarte noch einmal lesen",
	jobs: [
		"Melde dich für einen Club an: Name, Alter, Klasse, Club und Grund.",
		"Vergleiche einen Tag in Oakfield mit deinem Schultag.",
	],
	starts: ["My first name is …", "I am in Form …", "I would like to join …", "I like it because …"],
	card: "We built a robot today! Greetings from Oakfield School.",
};

const places: StudioLesson = {
	id: "e5-classroom-places",
	topic: "Wo ist was? under, behind, between",
	picture: catRoom,
	explore: {
		kind: "choose",
		options: [
			{ text: "on the desk", say: "Luna sitzt auf dem Tisch." },
			{ text: "under the desk", say: "Luna sitzt unter dem Tisch." },
			{ text: "behind the box", say: "Luna sitzt hinter der Kiste." },
			{ text: "between the desk and the box", say: "Luna sitzt zwischen Tisch und Kiste." },
			{ text: "next to the bag", say: "Luna sitzt neben der Tasche." },
			{ text: "in front of the shelf", say: "Luna sitzt vor dem Regal." },
		],
	},
	finalLook: "3",
	hook: "Die Katze Luna ist mit in die Schule gekommen! Wohin soll sie springen?",
	found: "Ein kleines Wort, und Luna sitzt woanders. Diese Wörter heißen Präpositionen.",
	pieces: [
		{
			kind: "text",
			title: "Wo ist Luna?",
			text: "Stell das kleine Wort direkt vor den Ort.",
			chips: [
				[c("place", "in", "in"), c("place", "on", "auf"), c("place", "under", "unter")],
				[c("place", "next to", "neben"), c("place", "between", "zwischen")],
				[c("place", "in front of", "vor"), c("place", "behind", "hinter")],
			],
		},
		{
			kind: "text",
			title: "Im Schulhaus",
			text: "Zwischen zwei Räumen sagst du *between* und *and*.",
			chips: [[c("subject", "Room 7B is"), c("place", "between the computer room and the music room.")]],
		},
		{
			kind: "text",
			title: "Feste Wendungen",
			text: "Manche Ausdrücke lernst du am besten als Ganzes. Übersetze sie nicht Wort für Wort.",
			chips: [
				[c("object", "at school"), c("object", "at home")],
				[c("object", "on the bus"), c("object", "on the first floor")],
			],
		},
		{
			kind: "text",
			title: "on time, in time",
			text: "*On time* heißt pünktlich nach Plan. *In time for* heißt früh genug, bevor etwas beginnt.",
			chips: [[c("time", "The bus is on time.")], [c("time", "We are in time for the bell.")]],
		},
	],
	rounds: [
		spot(
			"Suchbild",
			"Lies genau: Was liegt oder steht dort?",
			"0",
			[
				["ball", HIDDEN.ball[0], HIDDEN.ball[1] + 14, "~Ball", 34],
				["apple", ...HIDDEN.apple, "~Apfel", 34],
				["umbrella", ...HIDDEN.umbrella, "~Regenschirm", 50],
				["bag", ...HIDDEN.bag, "~Schultasche", 46],
				["plant", HIDDEN.plant[0], HIDDEN.plant[1], "~Pflanze", 46],
			],
			[
				["What’s under the desk?", "ball", "*Under* heißt unter."],
				["What’s on the desk?", "apple", "*On* heißt auf."],
				["What’s next to the door?", "umbrella", "*Next to* heißt neben. Such zuerst die Tür."],
				["What’s between the umbrella and the desk?", "bag", "*Between* heißt zwischen."],
				["What’s on the small shelf on the wall?", "plant", "An der Wand hängt ein kleines Brett."],
			],
			"Adleraugen! Dir entgeht nichts.",
		),
		place(
			"boxes",
			"Welches Wort gehört davor?",
			"Sortiere die festen Wendungen.",
			[
				["at", "*at*", "object"],
				["on", "*on*", "place"],
				["in", "*in*", "time"],
			],
			[
				["school", "at", "Du bist gerade dort: *… school*, ohne Artikel."],
				["home", "at", "Zu Hause heißt … Es ist dasselbe Wort wie vor *school*."],
				["the bus", "on", "Im Bus sagt man nicht mit *in*."],
				["the first floor", "on", "Beim Stockwerk steht dasselbe Wort wie bei „auf“."],
				["time, two minutes early", "in", "Früh genug heißt rechtzeitig. *On time* wäre genau pünktlich."],
			],
			"Fünf feste Wendungen sitzen.",
		),
		place(
			"line",
			"Der Weg zum Klassenzimmer",
			"Setz die richtigen Wörter in den Text.",
			[
				["g1", "The canteen is", "place"],
				["g2", "the assembly hall. Room 7B is", "place"],
				["g3", "the computer room and the music room. The teacher’s desk is", "place"],
				["g4", "the whiteboard. The books are", "place"],
			],
			[
				["behind", "g1", "Die Mensa liegt hinter der Aula."],
				["between", "g2", "Lies weiter: Es folgen zwei Räume mit *and*."],
				["in front of", "g3", "Das Pult steht vor der Tafel."],
				["on", "g4", "Bücher stehen auf dem Regal."],
			],
			"Mit diesem Text findet jedes neue Kind den Weg.",
			{ tail: "the shelf." },
		),
	],
	tips: [
		"Der Raum liegt in der Mitte von zwei anderen.",
		"Such im Text nach *canteen* und *assembly hall*.",
		"Such im Text nach *dictionaries*.",
		"Du bist früh genug da, bevor etwas beginnt.",
	],
	transfer: [
		choice(
			"t1",
			"Vor dir steht ein großer Baum. Dein Freund versteckt sich, du siehst nur seinen Fuß. Wo ist er?",
			"behind the tree",
			[
				["in front of the tree", "Dann würdest du ihn ganz sehen."],
				["on the tree", "Dann säße er oben."],
			],
			"*Behind* heißt hinter.",
		),
		type(
			"t2",
			"Ergänze: *The train leaves at 8.00, and it’s 8.00 now. The train is ___ time.*",
			["on"],
			"Pünktlich nach Plan heißt *on time*.",
		),
		tap(
			"t3",
			"Tipp die Ortsangabe an.",
			["My brother", "is sitting", "next to the window", "and reading."],
			[2],
			"*Next to* heißt neben.",
		),
		choice(
			"t4",
			"Was ist richtig?",
			"I’m on the bus.",
			[
				["I’m in the bus school.", "Lies den Satz noch einmal: Ergibt er Sinn?"],
				["I’m at the bus floor.", "Die Wendung für „im Bus“ ist kürzer."],
			],
			"Im Bus heißt *on the bus*.",
		),
	],
	again: "Den Wegweiser noch einmal lesen",
	jobs: [
		"Beschreibe dein Klassenzimmer. Nutze vier verschiedene Ortswörter.",
		"Hilf einem Gastkind: Wie findet es Klassenzimmer, Büro und Turnhalle?",
	],
	starts: ["In our classroom …", "My bag is under …", "The board is …", "I sit next to …"],
	card: "Where’s Luna? She’s hiding behind the box!",
};

const numbers: StudioLesson = {
	id: "e5-timetable-numbers",
	topic: "Uhrzeiten, Zahlen, Stundenplan",
	picture: clockFace,
	explore: {
		kind: "slide",
		from: "9.00",
		to: "10.00",
		label: "Uhrzeit",
		stops: [
			"Volle Stunde: *nine o’clock*.",
			"Viertel nach neun: *quarter past nine*.",
			"9.30 Uhr heißt *half past nine*. Wir sagen dazu halb zehn!",
			"Viertel vor zehn: *quarter to ten*.",
			"Volle Stunde: *ten o’clock*.",
		],
		goal: 2,
	},
	finalLook: "2",
	hook: "Stell die Uhr auf *half past nine*. Vorsicht, das ist eine Falle!",
	found: "Engländer sagen „halb nach neun“. Das ist unser „halb zehn“.",
	pieces: [
		{
			kind: "text",
			title: "past und to",
			text: "Rechte Hälfte der Uhr: *past*, nach. Linke Hälfte: *to*, vor. Erst kommen die Minuten, dann die Stunde.",
			chips: [
				[c("subject", "ten past eight", "8.10"), c("subject", "half past ten", "10.30")],
				[c("object", "twenty to eleven", "10.40")],
			],
		},
		{
			kind: "text",
			title: "teen oder ty?",
			text: "Hör auf das Ende. *Forty* schreibt man ohne u!",
			chips: [
				[c("subject", "fourteen", "14"), c("object", "forty", "40")],
				[c("subject", "fifteen", "15"), c("object", "fifty", "50")],
			],
		},
		{
			kind: "text",
			title: "Der Erste, die Zweite",
			text: "Drei Ordnungszahlen sind besonders. Fast alle anderen enden auf *-th*.",
			chips: [
				[c("verb", "first", "1st"), c("verb", "second", "2nd"), c("verb", "third", "3rd")],
				[c("owner", "fourth", "4th"), c("owner", "fifth", "5th"), c("owner", "twelfth", "12th")],
			],
		},
		{
			kind: "text",
			title: "Wozu Ordnungszahlen?",
			text: "Du brauchst sie für Stunden, Stockwerke und das Datum.",
			chips: [[c("time", "the 3rd lesson"), c("place", "the 1st floor")], [c("time", "21st October")]],
		},
	],
	rounds: [
		spot(
			"Der Stundenplan",
			"Tipp auf die richtige Zeile.",
			"0",
			LINES.map(([x, y], i) => [`l${i}`, x, y, `~Zeile ${i + 1}`, 32]),
			[
				["Which subject is the third lesson?", "l2", "*Third* gehört zu 3, *3rd*."],
				["Which lesson starts at quarter to ten?", "l1", "*Quarter to ten* ist eine Viertelstunde vor zehn."],
				["Find the first lesson.", "l0", "*First* gehört zu 1, *1st*."],
				["Which lesson starts at quarter past one?", "l4", "Viertel nach eins am Nachmittag ist 13.15 Uhr."],
				["The class is in the science lab. Which lesson is it?", "l3", "Such das Fach *Science*."],
			],
			"Du liest den Stundenplan wie ein Kind aus der 7B.",
			timetable,
		),
		place(
			"rows",
			"Wie spät ist es?",
			"Lege die passenden Worte zur Uhrzeit.",
			[
				["t1", "7.10", "time"],
				["t2", "7.30", "time"],
				["t3", "7.45", "time"],
				["t4", "8.15", "time"],
				["t5", "8.30", "time"],
			],
			[
				["ten past seven", "t1", "*Ten past* heißt zehn nach."],
				["half past seven", "t2", "*Half past seven* ist eine halbe Stunde nach sieben."],
				["quarter to eight", "t3", "*Quarter to* heißt Viertel vor."],
				["quarter past eight", "t4", "*Quarter past* heißt Viertel nach."],
				["half past eight", "t5", "Eine halbe Stunde nach acht."],
			],
			"Keine Falle hat zugeschnappt.",
		),
		place(
			"rows",
			"Kurz und lang",
			"Welches Wort gehört zur Zahl?",
			[
				["n1", "1st", "subject"],
				["n2", "2nd", "subject"],
				["n3", "3rd", "subject"],
				["n5", "5th", "object"],
				["n12", "12th", "object"],
			],
			[
				["first", "n1", "Schau auf die letzten zwei Buchstaben: *-st*."],
				["second", "n2", "Schau auf die letzten zwei Buchstaben: *-nd*."],
				["third", "n3", "Schau auf die letzten zwei Buchstaben: *-rd*."],
				["fifth", "n5", "Aus *five* wird *fif-*."],
				["twelfth", "n12", "Aus *twelve* wird *twelf-*."],
			],
			"Die schwierigsten Ordnungszahlen hast du geknackt.",
		),
	],
	tips: [
		"*Past* heißt nach. Eine halbe Stunde nach neun ist …",
		"Such im Stundenplan die Zeile *3rd lesson*.",
		"Anders als *four*: Hier fehlt ein Buchstabe.",
		"Nach *first* kommt …",
	],
	transfer: [
		choice(
			"t1",
			"Der Film beginnt um *half past six*. Wann musst du da sein?",
			"18.30",
			[
				["17.30", "Vorsicht, Falle: *half past six* ist nicht halb sechs."],
				["18.15", "Das wäre *quarter past six*."],
			],
			"*Half past six* ist eine halbe Stunde nach sechs.",
		),
		type(
			"t2",
			"Schreib die Zahl 30 als englisches Wort.",
			["thirty"],
			"30 heißt *thirty*, 13 heißt *thirteen*.",
		),
		type(
			"t3",
			"Ergänze das Wort: *December is the ___ month of the year.* (12th)",
			["twelfth"],
			"*Twelve* wird zu *twelfth*.",
		),
		choice(
			"t4",
			"Es ist 10.40 Uhr. Was sagst du?",
			"twenty to eleven",
			[
				["twenty past eleven", "Nach der halben Stunde zählst du zur nächsten Stunde hin."],
				["forty to ten", "Wie viele Minuten fehlen bis elf Uhr?"],
			],
			"Es fehlen zwanzig Minuten bis elf.",
		),
	],
	again: "Den Stundenplan noch einmal lesen",
	jobs: ["", "Stell deinen Lieblingstag vor: Stunden mit *first*, *second* und zwei Uhrzeiten."],
	starts: ["~In der ersten Stunde …", "~Danach …", "~Die Mittagspause ist …"],
	card: "Half past nine is not „halb neun“. I was an hour early!",
};

const way: StudioLesson = {
	id: "e5-way-to-school",
	topic: "Schulweg, by bus und on foot",
	picture: wayChart,
	explore: {
		kind: "choose",
		options: [
			{ text: "on foot", say: "Elf Kinder kommen zu Fuß. Nur hier heißt es *on*!" },
			{ text: "by bus", say: "Neun Kinder kommen mit dem Doppeldeckerbus." },
			{ text: "by bike", say: "Sechs Kinder fahren Rad, mit Helm." },
			{ text: "by car", say: "Nur vier Kinder werden mit dem Auto gebracht." },
		],
	},
	finalLook: "2",
	hook: "Wie kommen die 30 Kinder der 7B zur Schule? Tipp alle vier Wege an.",
	found: "Zusammen sind es 30 Kinder. Drei Wege beginnen mit *by*, nur einer nicht.",
	pieces: [
		{
			kind: "text",
			title: "by ohne Artikel",
			text: "Vor Fahrzeugen steht *by*. Ein *the* brauchst du nicht.",
			chips: [[c("place", "by bus"), c("place", "by bike")], [c("place", "by train"), c("place", "by car")]],
		},
		{
			kind: "text",
			title: "Die Ausnahme",
			text: "Zu Fuß heißt *on foot*. Du kannst auch *I walk* sagen.",
			chips: [[c("subject", "I go to school"), c("object", "on foot.")], [c("subject", "I walk"), c("place", "to school.")]],
		},
		{
			kind: "text",
			title: "Wie lange dauert es?",
			text: "Dafür gibt es ein festes Muster. Du setzt nur die Zahl ein.",
			chips: [[c("verb", "It takes me"), c("time", "ten minutes"), c("place", "to get to school.")]],
		},
		{
			kind: "text",
			title: "Sprich über das Diagramm",
			text: "Nenne zuerst die größte Gruppe und dann die kleinste.",
			look: "all",
			chips: [[c("subject", "Eleven pupils"), c("verb", "walk,"), c("subject", "only four"), c("verb", "come by car.")]],
		},
	],
	rounds: [
		spot(
			"Lies das Diagramm",
			"Tipp auf den passenden Balken.",
			"all",
			[
				["b1", COLUMNS[0], 230, "~Balken mit 11", 56],
				["b2", COLUMNS[1], 244, "~Balken mit 9", 56],
				["b3", COLUMNS[2], 270, "~Balken mit 6", 54],
				["b4", COLUMNS[3], 288, "~Balken mit 4", 44],
			],
			[
				["How many pupils walk to school?", "b1", "*Walk* heißt zu Fuß gehen."],
				["Which group wears cycle helmets?", "b3", "Einen Helm trägst du auf dem Rad."],
				["Nine pupils come this way.", "b2", "*Nine* ist die Zahl 9."],
				["Which is the smallest group?", "b4", "*Smallest* heißt am kleinsten."],
			],
			"Jede Zahl gefunden.",
		),
		place(
			"boxes",
			"by oder on?",
			"Was steht vor dem Wort?",
			[
				["by", "*by …*", "place"],
				["on", "*on …*", "object"],
			],
			[
				["bus", "by", "Ein Fahrzeug: *by* ohne Artikel."],
				["train", "by", "Ein Fahrzeug: *by* ohne Artikel."],
				["bike", "by", "Auch das Rad ist ein Fahrzeug."],
				["underground", "by", "Die U-Bahn ist ein Fahrzeug."],
				["foot", "on", "Zu Fuß ist die Ausnahme."],
			],
			"Eine Regel, eine Ausnahme. Gemerkt!",
		),
		mixer(
			"Mein Schulweg",
			"Wähle die richtigen Bausteine.",
			null,
			[
				["In summer I go to school", [
					["by bike", "Fahrzeug mit *by*, ohne Artikel.", true],
					["with the bike", "So sagt man es auf Deutsch. Auf Englisch steht *by*."],
				]],
				["In winter I go", [
					["on foot", "Die Ausnahme, gut gemerkt.", true],
					["by foot", "Das ist die Ausnahme: nicht mit *by*."],
				]],
				["It", [
					["takes me", "Das feste Muster für die Dauer.", true],
					["needs me", "Das Muster heißt *It takes me …*"],
				], "fifteen minutes."],
			],
			"Dein Schulweg in drei fehlerfreien Sätzen.",
		),
	],
	tips: [
		"Zu Fuß ist die Ausnahme ohne *by*.",
		"Schau auf den höchsten Balken.",
		"Such den Balken mit dem Fahrrad.",
		"Ein Bus ist ein Fahrzeug.",
	],
	transfer: [
		type(
			"t1",
			"Ergänze: *We go to London ___ train.*",
			["by"],
			"Vor Fahrzeugen steht *by*.",
		),
		choice(
			"t2",
			"In einer Klasse kommen 12 Kinder mit dem Bus und 7 zu Fuß. Welcher Satz stimmt?",
			"Twelve pupils come by bus, seven walk.",
			[
				["Seven pupils come by bus, twelve walk.", "Vergleiche die Zahlen noch einmal."],
				["Twelve pupils come by foot.", "Zu Fuß heißt anders, und die Zahl passt nicht."],
			],
			"12 mit dem Bus, 7 zu Fuß.",
		),
		tap(
			"t3",
			"Ein Wort ist zu viel. Tipp es an.",
			["My", "sister", "goes", "to", "work", "by", "the", "car."],
			[6],
			"Nach *by* steht kein Artikel: *by car*.",
		),
		choice(
			"t4",
			"Jemand fragt: *How long does it take you to get to school?* Was antwortest du?",
			"It takes me ten minutes.",
			[
				["I go by bus.", "Gefragt ist nach der Dauer, nicht nach dem Fahrzeug."],
				["At eight o’clock.", "Das ist eine Uhrzeit, keine Dauer."],
			],
			"*How long* fragt nach der Dauer.",
		),
	],
	again: "Die Umfrage noch einmal lesen",
	jobs: [
		"Beschreibe das Diagramm der 7B: zu Fuß, Bus, Rad und Auto.",
		"Dein Schulweg im Sommer und im Winter: Womit, mit wem, wie lange?",
	],
	starts: ["There are thirty pupils …", "Eleven pupils …", "Nine pupils …", "Only four …"],
	card: "We went by double-decker bus and sat right at the top!",
};

const study: StudioLesson = {
	id: "e5-study-methods",
	topic: "Wörter lernen mit Mindmap und Karte",
	picture: mindMap,
	explore: {
		kind: "beats",
		calls: ["Ast 1: *subjects*", "Ast 2: *people*", "Ast 3: *places*"],
		captions: [
			"*Subjects* sind Fächer: *Maths* und *Art*.",
			"*People* sind Menschen: *tutor* und *classmate*.",
			"*Places* sind Orte: *canteen* und *library*.",
		],
	},
	finalLook: "3",
	hook: "Mein Wortnetz ist noch leer. Lass drei Äste wachsen!",
	found: "Verbundene Wörter merkst du dir leichter als eine lange Liste.",
	pieces: [
		{
			kind: "text",
			title: "Wortnetz und Gegensätze",
			text: "Ordne neue Wörter nach Themen oder lerne sie als Paar.",
			chips: [
				[c("subject", "noisy"), c("object", "quiet")],
				[c("subject", "early"), c("object", "late")],
				[c("subject", "cheap"), c("object", "expensive")],
			],
		},
		{
			kind: "text",
			title: "Wörter mit festem Partner",
			text: "Auf Deutsch „machst“ du beides. Im Englischen gibt es zwei Verben.",
			chips: [
				[c("verb", "do"), c("object", "your homework")],
				[c("verb", "make"), c("object", "a mistake")],
			],
		},
		{
			kind: "text",
			title: "Kleine Wörter, große Wirkung",
			text: "Das Wörtchen hinter dem Verb ändert die Bedeutung.",
			chips: [
				[c("verb", "get up", "aufstehen")],
				[c("verb", "put on", "anziehen"), c("verb", "look for", "suchen")],
			],
		},
		{
			kind: "text",
			title: "Die gute Karteikarte",
			text: "Schreib immer den ganzen Ausdruck auf die Karte, dazu einen kurzen Beispielsatz.",
			chips: [[c("verb", "to look for", "vorn")], [c("plain", "Liam is looking for his ruler.", "hinten")]],
		},
	],
	rounds: [
		place(
			"boxes",
			"Bau das Wortnetz aus",
			"An welchen Ast gehört das Wort?",
			[
				["sub", "*subjects*", "subject"],
				["peo", "*people*", "verb"],
				["pla", "*places*", "owner"],
			],
			[
				["History", "sub", "Das ist ein Schulfach: Geschichte."],
				["Science", "sub", "Das ist ein Schulfach."],
				["headteacher", "peo", "Diese Person leitet die Schule."],
				["classmate", "peo", "So heißt jemand aus deiner Klasse."],
				["gym", "pla", "Dort hast du Sport."],
				["playground", "pla", "Dort verbringst du die Pause."],
			],
			"Dein Netz wächst. So bleiben Wörter hängen.",
		),
		place(
			"boxes",
			"Welcher Partner passt?",
			"Verbinde Verb und Nomen.",
			[
				["do", "*do*", "verb"],
				["make", "*make*", "object"],
				["have", "*have*", "subject"],
				["take", "*take*", "time"],
			],
			[
				["your homework", "do", "Hausaufgaben „tut“ man im Englischen."],
				["a mistake", "make", "Einen Fehler „macht“ man wirklich."],
				["breakfast", "have", "Frühstück „hat“ man."],
				["the bus", "take", "Den Bus „nimmt“ man, wie im Deutschen."],
			],
			"Vier feste Paare für deine Karteikarten.",
		),
		mixer(
			"Welches Wörtchen fehlt?",
			"Ergänze das kleine Wort.",
			null,
			[
				["I get", [
					["up", "*Get up* heißt aufstehen.", true],
					["on", "*Get on* heißt einsteigen."],
				], "at half past six."],
				["It’s cold. Put", [
					["on", "*Put on* heißt anziehen.", true],
					["for", "*Put for* gibt es so nicht."],
				], "your jacket!"],
				["Liam is looking", [
					["for", "*Look for* heißt suchen.", true],
					["up", "Er schaut nicht nach oben. Er sucht etwas."],
				], "his ruler."],
			],
			"Drei Verben mit ihren kleinen Begleitern.",
		),
	],
	tips: [
		"Hausaufgaben „tut“ man im Englischen.",
		"Einen Fehler *…* man, wie im Deutschen.",
		"Such auf der Karte *Opposites*.",
		"Aufstehen besteht aus zwei Wörtern. Das zweite steht schon da.",
	],
	transfer: [
		choice(
			"t1",
			"Du lernst das Wort *late*. Was schreibst du am besten dazu?",
			"early – late: I’m late for school.",
			[
				["late, late, late, late", "Abschreiben allein vernetzt nichts."],
				["late = spät", "Das hilft ein wenig. Es geht noch besser."],
			],
			"Gegenteil und Beispielsatz geben dem Wort Halt.",
		),
		type(
			"t2",
			"Ergänze: *I can’t find my keys. I’m looking ___ them.*",
			["for"],
			"*Look for* heißt suchen.",
		),
		tap(
			"t3",
			"Ein Wort passt nicht ins Netz *furniture* (Möbel). Tipp es an.",
			["desk", "chair", "homework", "shelf"],
			[2],
			"*Homework* ist kein Möbelstück.",
		),
		type(
			"t4",
			"Ergänze: *We ___ lunch at half past twelve.*",
			["have"],
			"*Have lunch* ist eine feste Verbindung.",
		),
	],
	again: "Mias Lernblatt noch einmal lesen",
	jobs: [
		"Bau ein Wortnetz zur Freizeit: drei Gruppen, je drei Wörter, zwei Sätze.",
		"Vierzig Wörter in fünf Minuten? Gib deinem Freund bessere Tipps.",
	],
	starts: ["Sports: …", "Places: …", "On Saturdays I get up …", "I put on …"],
	card: "One word is lonely. Three words are friends!",
};

export const SCHOOL: StudioLesson[] = [day, places, numbers, way, study];
